/*! For license information please see hvkwon.127.48ac1d1f.chunk.js.LICENSE.txt */
export const id = 127;
export const ids = [127];
export const modules = {
  7289: (NN, nN, eN) => {
    var tN;
    ! function() {
      var ON = function() {
        this.init()
      };
      ON.prototype = {
        init: function() {
          var NN = this || VN;
          return NN._counter = 1e3, NN._html5AudioPool = [], NN.html5PoolSize = 10, NN._codecs = {}, NN._howls = [], NN._muted = !1, NN._volume = 1, NN._canPlayEvent = "canplaythrough", NN._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, NN.masterGain = null, NN.noAudio = !1, NN.usingWebAudio = !0, NN.autoSuspend = !0, NN.ctx = null, NN.autoUnlock = !0, NN._setup(), NN
        },
        volume: function(NN) {
          var nN = this || VN;
          if (NN = parseFloat(NN), nN.ctx || LN(), "undefined" !== typeof NN && NN >= 0 && NN <= 1) {
            if (nN._volume = NN, nN._muted) return nN;
            nN.usingWebAudio && nN.masterGain.gain.setValueAtTime(NN, VN.ctx.currentTime);
            for (var eN = 0; eN < nN._howls.length; eN++)
              if (!nN._howls[eN]._webAudio)
                for (var tN = nN._howls[eN]._getSoundIds(), ON = 0; ON < tN.length; ON++) {
                  var uN = nN._howls[eN]._soundById(tN[ON]);
                  uN && uN._node && (uN._node.volume = uN._volume * NN)
                }
            return nN
          }
          return nN._volume
        },
        mute: function(NN) {
          var nN = this || VN;
          nN.ctx || LN(), nN._muted = NN, nN.usingWebAudio && nN.masterGain.gain.setValueAtTime(NN ? 0 : nN._volume, VN.ctx.currentTime);
          for (var eN = 0; eN < nN._howls.length; eN++)
            if (!nN._howls[eN]._webAudio)
              for (var tN = nN._howls[eN]._getSoundIds(), ON = 0; ON < tN.length; ON++) {
                var uN = nN._howls[eN]._soundById(tN[ON]);
                uN && uN._node && (uN._node.muted = !!NN || uN._muted)
              }
          return nN
        },
        stop: function() {
          for (var NN = this || VN, nN = 0; nN < NN._howls.length; nN++) NN._howls[nN].stop();
          return NN
        },
        unload: function() {
          for (var NN = this || VN, nN = NN._howls.length - 1; nN >= 0; nN--) NN._howls[nN].unload();
          return NN.usingWebAudio && NN.ctx && "undefined" !== typeof NN.ctx.close && (NN.ctx.close(), NN.ctx = null, LN()), NN
        },
        codecs: function(NN) {
          return (this || VN)._codecs[NN.replace(/^x-/, "")]
        },
        _setup: function() {
          var NN = this || VN;
          if (NN.state = NN.ctx && NN.ctx.state || "suspended", NN._autoSuspend(), !NN.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (NN._canPlayEvent = "canplay")
            } catch (nN) {
              NN.noAudio = !0
            } else NN.noAudio = !0;
          try {
            (new Audio).muted && (NN.noAudio = !0)
          } catch (nN) {}
          return NN.noAudio || NN._setupCodecs(), NN
        },
        _setupCodecs: function() {
          var NN = this || VN,
            nN = null;
          try {
            nN = "undefined" !== typeof Audio ? new Audio : null
          } catch (fN) {
            return NN
          }
          if (!nN || "function" !== typeof nN.canPlayType) return NN;
          var eN = nN.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            tN = NN._navigator ? NN._navigator.userAgent : "",
            ON = tN.match(/OPR\/([0-6].)/g),
            uN = ON && parseInt(ON[0].split("/")[1], 10) < 33,
            KN = -1 !== tN.indexOf("Safari") && -1 === tN.indexOf("Chrome"),
            HN = tN.match(/Version\/(.*?) /),
            FN = KN && HN && parseInt(HN[1], 10) < 15;
          return NN._codecs = {
            mp3: !(uN || !eN && !nN.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!eN,
            opus: !!nN.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!nN.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!nN.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(nN.canPlayType('audio/wav; codecs="1"') || nN.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!nN.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!nN.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(nN.canPlayType("audio/x-m4a;") || nN.canPlayType("audio/m4a;") || nN.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(nN.canPlayType("audio/x-m4b;") || nN.canPlayType("audio/m4b;") || nN.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(nN.canPlayType("audio/x-mp4;") || nN.canPlayType("audio/mp4;") || nN.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(FN || !nN.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(FN || !nN.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!nN.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(nN.canPlayType("audio/x-flac;") || nN.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, NN
        },
        _unlockAudio: function() {
          var NN = this || VN;
          if (!NN._audioUnlocked && NN.ctx) {
            NN._audioUnlocked = !1, NN.autoUnlock = !1, NN._mobileUnloaded || 44100 === NN.ctx.sampleRate || (NN._mobileUnloaded = !0, NN.unload()), NN._scratchBuffer = NN.ctx.createBuffer(1, 1, 22050);
            var nN = function(eN) {
              for (; NN._html5AudioPool.length < NN.html5PoolSize;) try {
                var tN = new Audio;
                tN._unlocked = !0, NN._releaseHtml5Audio(tN)
              } catch (eN) {
                NN.noAudio = !0;
                break
              }
              for (var ON = 0; ON < NN._howls.length; ON++)
                if (!NN._howls[ON]._webAudio)
                  for (var VN = NN._howls[ON]._getSoundIds(), uN = 0; uN < VN.length; uN++) {
                    var KN = NN._howls[ON]._soundById(VN[uN]);
                    KN && KN._node && !KN._node._unlocked && (KN._node._unlocked = !0, KN._node.load())
                  }
              NN._autoResume();
              var HN = NN.ctx.createBufferSource();
              HN.buffer = NN._scratchBuffer, HN.connect(NN.ctx.destination), "undefined" === typeof HN.start ? HN.noteOn(0) : HN.start(0), "function" === typeof NN.ctx.resume && NN.ctx.resume(), HN.onended = function() {
                HN.disconnect(0), NN._audioUnlocked = !0, document.removeEventListener("touchstart", nN, !0), document.removeEventListener("touchend", nN, !0), document.removeEventListener("click", nN, !0), document.removeEventListener("keydown", nN, !0);
                for (var eN = 0; eN < NN._howls.length; eN++) NN._howls[eN]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", nN, !0), document.addEventListener("touchend", nN, !0), document.addEventListener("click", nN, !0), document.addEventListener("keydown", nN, !0), NN
          }
        },
        _obtainHtml5Audio: function() {
          var NN = this || VN;
          if (NN._html5AudioPool.length) return NN._html5AudioPool.pop();
          var nN = (new Audio).play();
          return nN && "undefined" !== typeof Promise && (nN instanceof Promise || "function" === typeof nN.then) && nN.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(NN) {
          var nN = this || VN;
          return NN._unlocked && nN._html5AudioPool.push(NN), nN
        },
        _autoSuspend: function() {
          var NN = this;
          if (NN.autoSuspend && NN.ctx && "undefined" !== typeof NN.ctx.suspend && VN.usingWebAudio) {
            for (var nN = 0; nN < NN._howls.length; nN++)
              if (NN._howls[nN]._webAudio)
                for (var eN = 0; eN < NN._howls[nN]._sounds.length; eN++)
                  if (!NN._howls[nN]._sounds[eN].Sr) return NN;
            return NN._suspendTimer && clearTimeout(NN._suspendTimer), NN._suspendTimer = setTimeout((function() {
              if (NN.autoSuspend) {
                NN._suspendTimer = null, NN.state = "suspending";
                var nN = function() {
                  NN.state = "suspended", NN._resumeAfterSuspend && (delete NN._resumeAfterSuspend, NN._autoResume())
                };
                NN.ctx.suspend().then(nN, nN)
              }
            }), 3e4), NN
          }
        },
        _autoResume: function() {
          var NN = this;
          if (NN.ctx && "undefined" !== typeof NN.ctx.resume && VN.usingWebAudio) return "running" === NN.state && "interrupted" !== NN.ctx.state && NN._suspendTimer ? (clearTimeout(NN._suspendTimer), NN._suspendTimer = null) : "suspended" === NN.state || "running" === NN.state && "interrupted" === NN.ctx.state ? (NN.ctx.resume().then((function() {
            NN.state = "running";
            for (var nN = 0; nN < NN._howls.length; nN++) NN._howls[nN]._emit("resume")
          })), NN._suspendTimer && (clearTimeout(NN._suspendTimer), NN._suspendTimer = null)) : "suspending" === NN.state && (NN._resumeAfterSuspend = !0), NN
        }
      };
      var VN = new ON,
        uN = function(NN) {
          NN.src && 0 !== NN.src.length ? this.init(NN) : console.error("An array of source files must be passed with any new Howl.")
        };
      uN.prototype = {
        init: function(NN) {
          var nN = this;
          return VN.ctx || LN(), nN._autoplay = NN.autoplay || !1, nN._format = "string" !== typeof NN.format ? NN.format : [NN.format], nN._html5 = NN.html5 || !1, nN._muted = NN.mute || !1, nN._loop = NN.loop || !1, nN._pool = NN.pool || 5, nN._preload = "boolean" !== typeof NN.preload && "metadata" !== NN.preload || NN.preload, nN._rate = NN.rate || 1, nN._sprite = NN.sprite || {}, nN._src = "string" !== typeof NN.src ? NN.src : [NN.src], nN._volume = void 0 !== NN.volume ? NN.volume : 1, nN._xhr = {
            method: NN.xhr && NN.xhr.method ? NN.xhr.method : "GET",
            headers: NN.xhr && NN.xhr.headers ? NN.xhr.headers : null,
            withCredentials: !(!NN.xhr || !NN.xhr.withCredentials) && NN.xhr.withCredentials
          }, nN._duration = 0, nN._state = "unloaded", nN._sounds = [], nN._endTimers = {}, nN._queue = [], nN._playLock = !1, nN._onend = NN.onend ? [{
            Xr: NN.onend
          }] : [], nN._onfade = NN.onfade ? [{
            Xr: NN.onfade
          }] : [], nN._onload = NN.onload ? [{
            Xr: NN.onload
          }] : [], nN._onloaderror = NN.onloaderror ? [{
            Xr: NN.onloaderror
          }] : [], nN._onplayerror = NN.onplayerror ? [{
            Xr: NN.onplayerror
          }] : [], nN._onpause = NN.onpause ? [{
            Xr: NN.onpause
          }] : [], nN._onplay = NN.onplay ? [{
            Xr: NN.onplay
          }] : [], nN._onstop = NN.onstop ? [{
            Xr: NN.onstop
          }] : [], nN._onmute = NN.onmute ? [{
            Xr: NN.onmute
          }] : [], nN._onvolume = NN.onvolume ? [{
            Xr: NN.onvolume
          }] : [], nN._onrate = NN.onrate ? [{
            Xr: NN.onrate
          }] : [], nN._onseek = NN.onseek ? [{
            Xr: NN.onseek
          }] : [], nN._onunlock = NN.onunlock ? [{
            Xr: NN.onunlock
          }] : [], nN._onresume = [], nN._webAudio = VN.usingWebAudio && !nN._html5, "undefined" !== typeof VN.ctx && VN.ctx && VN.autoUnlock && VN._unlockAudio(), VN._howls.push(nN), nN._autoplay && nN._queue.push({
            event: "play",
            action: function() {
              nN.play()
            }
          }), nN._preload && "none" !== nN._preload && nN.load(), nN
        },
        load: function() {
          var NN = this,
            nN = null;
          if (VN.noAudio) NN._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof NN._src && (NN._src = [NN._src]);
            for (var eN = 0; eN < NN._src.length; eN++) {
              var tN, ON;
              if (NN._format && NN._format[eN]) tN = NN._format[eN];
              else {
                if ("string" !== typeof(ON = NN._src[eN])) {
                  NN._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(tN = /^data:audio\/([^;,]+);/i.exec(ON)) || (tN = /\.([^.]+)$/.exec(ON.split("?", 1)[0])), tN && (tN = tN[1].toLowerCase())
              }
              if (tN || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), tN && VN.codecs(tN)) {
                nN = NN._src[eN];
                break
              }
            }
            if (nN) return NN._src = nN, NN._state = "loading", "https:" === window.location.protocol && "http:" === nN.slice(0, 5) && (NN._html5 = !0, NN._webAudio = !1), new KN(NN), NN._webAudio && FN(NN), NN;
            NN._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(NN, nN) {
          var eN = this,
            tN = null;
          if ("number" === typeof NN) tN = NN, NN = null;
          else {
            if ("string" === typeof NN && "loaded" === eN._state && !eN._sprite[NN]) return null;
            if ("undefined" === typeof NN && (NN = "__default", !eN._playLock)) {
              for (var ON = 0, uN = 0; uN < eN._sounds.length; uN++) eN._sounds[uN].Sr && !eN._sounds[uN]._ended && (ON++, tN = eN._sounds[uN]._id);
              1 === ON ? NN = null : tN = null
            }
          }
          var KN = tN ? eN._soundById(tN) : eN._inactiveSound();
          if (!KN) return null;
          if (tN && !NN && (NN = KN._sprite || "__default"), "loaded" !== eN._state) {
            KN._sprite = NN, KN._ended = !1;
            var HN = KN._id;
            return eN._queue.push({
              event: "play",
              action: function() {
                eN.play(HN)
              }
            }), HN
          }
          if (tN && !KN.Sr) return nN || eN._loadQueue("play"), KN._id;
          eN._webAudio && VN._autoResume();
          var FN = Math.max(0, KN._seek > 0 ? KN._seek : eN._sprite[NN][0] / 1e3),
            fN = Math.max(0, (eN._sprite[NN][0] + eN._sprite[NN][1]) / 1e3 - FN),
            rN = 1e3 * fN / Math.abs(KN._rate),
            dN = eN._sprite[NN][0] / 1e3,
            LN = (eN._sprite[NN][0] + eN._sprite[NN][1]) / 1e3;
          KN._sprite = NN, KN._ended = !1;
          var BN = function() {
            KN.Sr = !1, KN._seek = FN, KN._start = dN, KN._stop = LN, KN._loop = !(!KN._loop && !eN._sprite[NN][2])
          };
          if (!(FN >= LN)) {
            var jN = KN._node;
            if (eN._webAudio) {
              var TN = function() {
                eN._playLock = !1, BN(), eN._refreshBuffer(KN);
                var NN = KN._muted || eN._muted ? 0 : KN._volume;
                jN.gain.setValueAtTime(NN, VN.ctx.currentTime), KN._playStart = VN.ctx.currentTime, "undefined" === typeof jN.bufferSource.start ? KN._loop ? jN.bufferSource.noteGrainOn(0, FN, 86400) : jN.bufferSource.noteGrainOn(0, FN, fN) : KN._loop ? jN.bufferSource.start(0, FN, 86400) : jN.bufferSource.start(0, FN, fN), rN !== 1 / 0 && (eN._endTimers[KN._id] = setTimeout(eN._ended.bind(eN, KN), rN)), nN || setTimeout((function() {
                  eN._emit("play", KN._id), eN._loadQueue()
                }), 0)
              };
              "running" === VN.state && "interrupted" !== VN.ctx.state ? TN() : (eN._playLock = !0, eN.once("resume", TN), eN._clearTimer(KN._id))
            } else {
              var hN = function() {
                jN.currentTime = FN, jN.muted = KN._muted || eN._muted || VN._muted || jN.muted, jN.volume = KN._volume * VN.volume(), jN.playbackRate = KN._rate;
                try {
                  var tN = jN.play();
                  if (tN && "undefined" !== typeof Promise && (tN instanceof Promise || "function" === typeof tN.then) ? (eN._playLock = !0, BN(), tN.then((function() {
                      eN._playLock = !1, jN._unlocked = !0, nN ? eN._loadQueue() : eN._emit("play", KN._id)
                    })).catch((function() {
                      eN._playLock = !1, eN._emit("playerror", KN._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), KN._ended = !0, KN.Sr = !0
                    }))) : nN || (eN._playLock = !1, BN(), eN._emit("play", KN._id)), jN.playbackRate = KN._rate, jN.paused) return void eN._emit("playerror", KN._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== NN || KN._loop ? eN._endTimers[KN._id] = setTimeout(eN._ended.bind(eN, KN), rN) : (eN._endTimers[KN._id] = function() {
                    eN._ended(KN), jN.removeEventListener("ended", eN._endTimers[KN._id], !1)
                  }, jN.addEventListener("ended", eN._endTimers[KN._id], !1))
                } catch (ON) {
                  eN._emit("playerror", KN._id, ON)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === jN.src && (jN.src = eN._src, jN.load());
              var RN = window && window.ejecta || !jN.readyState && VN._navigator.isCocoonJS;
              if (jN.readyState >= 3 || RN) hN();
              else {
                eN._playLock = !0, eN._state = "loading";
                var XN = function() {
                  eN._state = "loaded", hN(), jN.removeEventListener(VN._canPlayEvent, XN, !1)
                };
                jN.addEventListener(VN._canPlayEvent, XN, !1), eN._clearTimer(KN._id)
              }
            }
            return KN._id
          }
          eN._ended(KN)
        },
        pause: function(NN) {
          var nN = this;
          if ("loaded" !== nN._state || nN._playLock) return nN._queue.push({
            event: "pause",
            action: function() {
              nN.pause(NN)
            }
          }), nN;
          for (var eN = nN._getSoundIds(NN), tN = 0; tN < eN.length; tN++) {
            nN._clearTimer(eN[tN]);
            var ON = nN._soundById(eN[tN]);
            if (ON && !ON.Sr && (ON._seek = nN.seek(eN[tN]), ON._rateSeek = 0, ON.Sr = !0, nN._stopFade(eN[tN]), ON._node))
              if (nN._webAudio) {
                if (!ON._node.bufferSource) continue;
                "undefined" === typeof ON._node.bufferSource.stop ? ON._node.bufferSource.noteOff(0) : ON._node.bufferSource.stop(0), nN._cleanBuffer(ON._node)
              } else isNaN(ON._node.duration) && ON._node.duration !== 1 / 0 || ON._node.pause();
            arguments[1] || nN._emit("pause", ON ? ON._id : null)
          }
          return nN
        },
        stop: function(NN, nN) {
          var eN = this;
          if ("loaded" !== eN._state || eN._playLock) return eN._queue.push({
            event: "stop",
            action: function() {
              eN.stop(NN)
            }
          }), eN;
          for (var tN = eN._getSoundIds(NN), ON = 0; ON < tN.length; ON++) {
            eN._clearTimer(tN[ON]);
            var VN = eN._soundById(tN[ON]);
            VN && (VN._seek = VN._start || 0, VN._rateSeek = 0, VN.Sr = !0, VN._ended = !0, eN._stopFade(tN[ON]), VN._node && (eN._webAudio ? VN._node.bufferSource && ("undefined" === typeof VN._node.bufferSource.stop ? VN._node.bufferSource.noteOff(0) : VN._node.bufferSource.stop(0), eN._cleanBuffer(VN._node)) : isNaN(VN._node.duration) && VN._node.duration !== 1 / 0 || (VN._node.currentTime = VN._start || 0, VN._node.pause(), VN._node.duration === 1 / 0 && eN._clearSound(VN._node))), nN || eN._emit("stop", VN._id))
          }
          return eN
        },
        mute: function(NN, nN) {
          var eN = this;
          if ("loaded" !== eN._state || eN._playLock) return eN._queue.push({
            event: "mute",
            action: function() {
              eN.mute(NN, nN)
            }
          }), eN;
          if ("undefined" === typeof nN) {
            if ("boolean" !== typeof NN) return eN._muted;
            eN._muted = NN
          }
          for (var tN = eN._getSoundIds(nN), ON = 0; ON < tN.length; ON++) {
            var uN = eN._soundById(tN[ON]);
            uN && (uN._muted = NN, uN._interval && eN._stopFade(uN._id), eN._webAudio && uN._node ? uN._node.gain.setValueAtTime(NN ? 0 : uN._volume, VN.ctx.currentTime) : uN._node && (uN._node.muted = !!VN._muted || NN), eN._emit("mute", uN._id))
          }
          return eN
        },
        volume: function() {
          var NN, nN, eN, tN = this,
            ON = arguments;
          if (0 === ON.length) return tN._volume;
          if (1 === ON.length || 2 === ON.length && "undefined" === typeof ON[1] ? tN._getSoundIds().indexOf(ON[0]) >= 0 ? nN = parseInt(ON[0], 10) : NN = parseFloat(ON[0]) : ON.length >= 2 && (NN = parseFloat(ON[0]), nN = parseInt(ON[1], 10)), !("undefined" !== typeof NN && NN >= 0 && NN <= 1)) return (eN = nN ? tN._soundById(nN) : tN._sounds[0]) ? eN._volume : 0;
          if ("loaded" !== tN._state || tN._playLock) return tN._queue.push({
            event: "volume",
            action: function() {
              tN.volume.apply(tN, ON)
            }
          }), tN;
          "undefined" === typeof nN && (tN._volume = NN), nN = tN._getSoundIds(nN);
          for (var uN = 0; uN < nN.length; uN++)(eN = tN._soundById(nN[uN])) && (eN._volume = NN, ON[2] || tN._stopFade(nN[uN]), tN._webAudio && eN._node && !eN._muted ? eN._node.gain.setValueAtTime(NN, VN.ctx.currentTime) : eN._node && !eN._muted && (eN._node.volume = NN * VN.volume()), tN._emit("volume", eN._id));
          return tN
        },
        fade: function(NN, nN, eN, tN) {
          var ON = this;
          if ("loaded" !== ON._state || ON._playLock) return ON._queue.push({
            event: "fade",
            action: function() {
              ON.fade(NN, nN, eN, tN)
            }
          }), ON;
          NN = Math.min(Math.max(0, parseFloat(NN)), 1), nN = Math.min(Math.max(0, parseFloat(nN)), 1), eN = parseFloat(eN), ON.volume(NN, tN);
          for (var uN = ON._getSoundIds(tN), KN = 0; KN < uN.length; KN++) {
            var HN = ON._soundById(uN[KN]);
            if (HN) {
              if (tN || ON._stopFade(uN[KN]), ON._webAudio && !HN._muted) {
                var FN = VN.ctx.currentTime,
                  fN = FN + eN / 1e3;
                HN._volume = NN, HN._node.gain.setValueAtTime(NN, FN), HN._node.gain.linearRampToValueAtTime(nN, fN)
              }
              ON._startFadeInterval(HN, NN, nN, eN, uN[KN], "undefined" === typeof tN)
            }
          }
          return ON
        },
        _startFadeInterval: function(NN, nN, eN, tN, ON, VN) {
          var uN = this,
            KN = nN,
            HN = eN - nN,
            FN = Math.abs(HN / .01),
            fN = Math.max(4, FN > 0 ? tN / FN : tN),
            rN = Date.now();
          NN._fadeTo = eN, NN._interval = setInterval((function() {
            var ON = (Date.now() - rN) / tN;
            rN = Date.now(), KN += HN * ON, KN = Math.round(100 * KN) / 100, KN = HN < 0 ? Math.max(eN, KN) : Math.min(eN, KN), uN._webAudio ? NN._volume = KN : uN.volume(KN, NN._id, !0), VN && (uN._volume = KN), (eN < nN && KN <= eN || eN > nN && KN >= eN) && (clearInterval(NN._interval), NN._interval = null, NN._fadeTo = null, uN.volume(eN, NN._id), uN._emit("fade", NN._id))
          }), fN)
        },
        _stopFade: function(NN) {
          var nN = this,
            eN = nN._soundById(NN);
          return eN && eN._interval && (nN._webAudio && eN._node.gain.cancelScheduledValues(VN.ctx.currentTime), clearInterval(eN._interval), eN._interval = null, nN.volume(eN._fadeTo, NN), eN._fadeTo = null, nN._emit("fade", NN)), nN
        },
        loop: function() {
          var NN, nN, eN, tN = this,
            ON = arguments;
          if (0 === ON.length) return tN._loop;
          if (1 === ON.length) {
            if ("boolean" !== typeof ON[0]) return !!(eN = tN._soundById(parseInt(ON[0], 10))) && eN._loop;
            NN = ON[0], tN._loop = NN
          } else 2 === ON.length && (NN = ON[0], nN = parseInt(ON[1], 10));
          for (var VN = tN._getSoundIds(nN), uN = 0; uN < VN.length; uN++)(eN = tN._soundById(VN[uN])) && (eN._loop = NN, tN._webAudio && eN._node && eN._node.bufferSource && (eN._node.bufferSource.loop = NN, NN && (eN._node.bufferSource.loopStart = eN._start || 0, eN._node.bufferSource.loopEnd = eN._stop, tN.playing(VN[uN]) && (tN.pause(VN[uN], !0), tN.play(VN[uN], !0)))));
          return tN
        },
        rate: function() {
          var NN, nN, eN, tN = this,
            ON = arguments;
          if (0 === ON.length) nN = tN._sounds[0]._id;
          else if (1 === ON.length) {
            tN._getSoundIds().indexOf(ON[0]) >= 0 ? nN = parseInt(ON[0], 10) : NN = parseFloat(ON[0])
          } else 2 === ON.length && (NN = parseFloat(ON[0]), nN = parseInt(ON[1], 10));
          if ("number" !== typeof NN) return (eN = tN._soundById(nN)) ? eN._rate : tN._rate;
          if ("loaded" !== tN._state || tN._playLock) return tN._queue.push({
            event: "rate",
            action: function() {
              tN.rate.apply(tN, ON)
            }
          }), tN;
          "undefined" === typeof nN && (tN._rate = NN), nN = tN._getSoundIds(nN);
          for (var uN = 0; uN < nN.length; uN++)
            if (eN = tN._soundById(nN[uN])) {
              tN.playing(nN[uN]) && (eN._rateSeek = tN.seek(nN[uN]), eN._playStart = tN._webAudio ? VN.ctx.currentTime : eN._playStart), eN._rate = NN, tN._webAudio && eN._node && eN._node.bufferSource ? eN._node.bufferSource.playbackRate.setValueAtTime(NN, VN.ctx.currentTime) : eN._node && (eN._node.playbackRate = NN);
              var KN = tN.seek(nN[uN]),
                HN = 1e3 * ((tN._sprite[eN._sprite][0] + tN._sprite[eN._sprite][1]) / 1e3 - KN) / Math.abs(eN._rate);
              !tN._endTimers[nN[uN]] && eN.Sr || (tN._clearTimer(nN[uN]), tN._endTimers[nN[uN]] = setTimeout(tN._ended.bind(tN, eN), HN)), tN._emit("rate", eN._id)
            } return tN
        },
        seek: function() {
          var NN, nN, eN = this,
            tN = arguments;
          if (0 === tN.length) eN._sounds.length && (nN = eN._sounds[0]._id);
          else if (1 === tN.length) {
            eN._getSoundIds().indexOf(tN[0]) >= 0 ? nN = parseInt(tN[0], 10) : eN._sounds.length && (nN = eN._sounds[0]._id, NN = parseFloat(tN[0]))
          } else 2 === tN.length && (NN = parseFloat(tN[0]), nN = parseInt(tN[1], 10));
          if ("undefined" === typeof nN) return 0;
          if ("number" === typeof NN && ("loaded" !== eN._state || eN._playLock)) return eN._queue.push({
            event: "seek",
            action: function() {
              eN.seek.apply(eN, tN)
            }
          }), eN;
          var ON = eN._soundById(nN);
          if (ON) {
            if (!("number" === typeof NN && NN >= 0)) {
              if (eN._webAudio) {
                var uN = eN.playing(nN) ? VN.ctx.currentTime - ON._playStart : 0,
                  KN = ON._rateSeek ? ON._rateSeek - ON._seek : 0;
                return ON._seek + (KN + uN * Math.abs(ON._rate))
              }
              return ON._node.currentTime
            }
            var HN = eN.playing(nN);
            HN && eN.pause(nN, !0), ON._seek = NN, ON._ended = !1, eN._clearTimer(nN), eN._webAudio || !ON._node || isNaN(ON._node.duration) || (ON._node.currentTime = NN);
            var FN = function() {
              HN && eN.play(nN, !0), eN._emit("seek", nN)
            };
            if (HN && !eN._webAudio) {
              var fN = function() {
                eN._playLock ? setTimeout(fN, 0) : FN()
              };
              setTimeout(fN, 0)
            } else FN()
          }
          return eN
        },
        playing: function(NN) {
          var nN = this;
          if ("number" === typeof NN) {
            var eN = nN._soundById(NN);
            return !!eN && !eN.Sr
          }
          for (var tN = 0; tN < nN._sounds.length; tN++)
            if (!nN._sounds[tN].Sr) return !0;
          return !1
        },
        duration: function(NN) {
          var nN = this,
            eN = nN._duration,
            tN = nN._soundById(NN);
          return tN && (eN = nN._sprite[tN._sprite][1] / 1e3), eN
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var NN = this, nN = NN._sounds, eN = 0; eN < nN.length; eN++) nN[eN].Sr || NN.stop(nN[eN]._id), NN._webAudio || (NN._clearSound(nN[eN]._node), nN[eN]._node.removeEventListener("error", nN[eN]._errorFn, !1), nN[eN]._node.removeEventListener(VN._canPlayEvent, nN[eN]._loadFn, !1), nN[eN]._node.removeEventListener("ended", nN[eN]._endFn, !1), VN._releaseHtml5Audio(nN[eN]._node)), delete nN[eN]._node, NN._clearTimer(nN[eN]._id);
          var tN = VN._howls.indexOf(NN);
          tN >= 0 && VN._howls.splice(tN, 1);
          var ON = !0;
          for (eN = 0; eN < VN._howls.length; eN++)
            if (VN._howls[eN]._src === NN._src || NN._src.indexOf(VN._howls[eN]._src) >= 0) {
              ON = !1;
              break
            } return HN && ON && delete HN[NN._src], VN.noAudio = !1, NN._state = "unloaded", NN._sounds = [], NN = null, null
        },
        on: function(NN, nN, eN, tN) {
          var ON = this["_on" + NN];
          return "function" === typeof nN && ON.push(tN ? {
            id: eN,
            Xr: nN,
            once: tN
          } : {
            id: eN,
            Xr: nN
          }), this
        },
        off: function(NN, nN, eN) {
          var tN = this,
            ON = tN["_on" + NN],
            VN = 0;
          if ("number" === typeof nN && (eN = nN, nN = null), nN || eN)
            for (VN = 0; VN < ON.length; VN++) {
              var uN = eN === ON[VN].id;
              if (nN === ON[VN].Xr && uN || !nN && uN) {
                ON.splice(VN, 1);
                break
              }
            } else if (NN) tN["_on" + NN] = [];
            else {
              var KN = Object.keys(tN);
              for (VN = 0; VN < KN.length; VN++) 0 === KN[VN].indexOf("_on") && Array.isArray(tN[KN[VN]]) && (tN[KN[VN]] = [])
            } return tN
        },
        once: function(NN, nN, eN) {
          return this.on(NN, nN, eN, 1), this
        },
        _emit: function(NN, nN, eN) {
          for (var tN = this, ON = tN["_on" + NN], VN = ON.length - 1; VN >= 0; VN--) ON[VN].id && ON[VN].id !== nN && "load" !== NN || (setTimeout(function(NN) {
            NN.call(this, nN, eN)
          }.bind(tN, ON[VN].Xr), 0), ON[VN].once && tN.off(NN, ON[VN].Xr, ON[VN].id));
          return tN._loadQueue(NN), tN
        },
        _loadQueue: function(NN) {
          var nN = this;
          if (nN._queue.length > 0) {
            var eN = nN._queue[0];
            eN.event === NN && (nN._queue.shift(), nN._loadQueue()), NN || eN.action()
          }
          return nN
        },
        _ended: function(NN) {
          var nN = this,
            eN = NN._sprite;
          if (!nN._webAudio && NN._node && !NN._node.paused && !NN._node.ended && NN._node.currentTime < NN._stop) return setTimeout(nN._ended.bind(nN, NN), 100), nN;
          var tN = !(!NN._loop && !nN._sprite[eN][2]);
          if (nN._emit("end", NN._id), !nN._webAudio && tN && nN.stop(NN._id, !0).play(NN._id), nN._webAudio && tN) {
            nN._emit("play", NN._id), NN._seek = NN._start || 0, NN._rateSeek = 0, NN._playStart = VN.ctx.currentTime;
            var ON = 1e3 * (NN._stop - NN._start) / Math.abs(NN._rate);
            nN._endTimers[NN._id] = setTimeout(nN._ended.bind(nN, NN), ON)
          }
          return nN._webAudio && !tN && (NN.Sr = !0, NN._ended = !0, NN._seek = NN._start || 0, NN._rateSeek = 0, nN._clearTimer(NN._id), nN._cleanBuffer(NN._node), VN._autoSuspend()), nN._webAudio || tN || nN.stop(NN._id, !0), nN
        },
        _clearTimer: function(NN) {
          var nN = this;
          if (nN._endTimers[NN]) {
            if ("function" !== typeof nN._endTimers[NN]) clearTimeout(nN._endTimers[NN]);
            else {
              var eN = nN._soundById(NN);
              eN && eN._node && eN._node.removeEventListener("ended", nN._endTimers[NN], !1)
            }
            delete nN._endTimers[NN]
          }
          return nN
        },
        _soundById: function(NN) {
          for (var nN = this, eN = 0; eN < nN._sounds.length; eN++)
            if (NN === nN._sounds[eN]._id) return nN._sounds[eN];
          return null
        },
        _inactiveSound: function() {
          var NN = this;
          NN._drain();
          for (var nN = 0; nN < NN._sounds.length; nN++)
            if (NN._sounds[nN]._ended) return NN._sounds[nN].reset();
          return new KN(NN)
        },
        _drain: function() {
          var NN = this,
            nN = NN._pool,
            eN = 0,
            tN = 0;
          if (!(NN._sounds.length < nN)) {
            for (tN = 0; tN < NN._sounds.length; tN++) NN._sounds[tN]._ended && eN++;
            for (tN = NN._sounds.length - 1; tN >= 0; tN--) {
              if (eN <= nN) return;
              NN._sounds[tN]._ended && (NN._webAudio && NN._sounds[tN]._node && NN._sounds[tN]._node.disconnect(0), NN._sounds.splice(tN, 1), eN--)
            }
          }
        },
        _getSoundIds: function(NN) {
          if ("undefined" === typeof NN) {
            for (var nN = [], eN = 0; eN < this._sounds.length; eN++) nN.push(this._sounds[eN]._id);
            return nN
          }
          return [NN]
        },
        _refreshBuffer: function(NN) {
          return NN._node.bufferSource = VN.ctx.createBufferSource(), NN._node.bufferSource.buffer = HN[this._src], NN._panner ? NN._node.bufferSource.connect(NN._panner) : NN._node.bufferSource.connect(NN._node), NN._node.bufferSource.loop = NN._loop, NN._loop && (NN._node.bufferSource.loopStart = NN._start || 0, NN._node.bufferSource.loopEnd = NN._stop || 0), NN._node.bufferSource.playbackRate.setValueAtTime(NN._rate, VN.ctx.currentTime), this
        },
        _cleanBuffer: function(NN) {
          var nN = VN._navigator && VN._navigator.vendor.indexOf("Apple") >= 0;
          if (VN._scratchBuffer && NN.bufferSource && (NN.bufferSource.onended = null, NN.bufferSource.disconnect(0), nN)) try {
            NN.bufferSource.buffer = VN._scratchBuffer
          } catch (eN) {}
          return NN.bufferSource = null, this
        },
        _clearSound: function(NN) {
          /MSIE |Trident\//.test(VN._navigator && VN._navigator.userAgent) || (NN.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var KN = function(NN) {
        this._parent = NN, this.init()
      };
      KN.prototype = {
        init: function() {
          var NN = this,
            nN = NN._parent;
          return NN._muted = nN._muted, NN._loop = nN._loop, NN._volume = nN._volume, NN._rate = nN._rate, NN._seek = 0, NN.Sr = !0, NN._ended = !0, NN._sprite = "__default", NN._id = ++VN._counter, nN._sounds.push(NN), NN.create(), NN
        },
        create: function() {
          var NN = this,
            nN = NN._parent,
            eN = VN._muted || NN._muted || NN._parent._muted ? 0 : NN._volume;
          return nN._webAudio ? (NN._node = "undefined" === typeof VN.ctx.createGain ? VN.ctx.createGainNode() : VN.ctx.createGain(), NN._node.gain.setValueAtTime(eN, VN.ctx.currentTime), NN._node.paused = !0, NN._node.connect(VN.masterGain)) : VN.noAudio || (NN._node = VN._obtainHtml5Audio(), NN._errorFn = NN._errorListener.bind(NN), NN._node.addEventListener("error", NN._errorFn, !1), NN._loadFn = NN._loadListener.bind(NN), NN._node.addEventListener(VN._canPlayEvent, NN._loadFn, !1), NN._endFn = NN._endListener.bind(NN), NN._node.addEventListener("ended", NN._endFn, !1), NN._node.src = nN._src, NN._node.preload = !0 === nN._preload ? "auto" : nN._preload, NN._node.volume = eN * VN.volume(), NN._node.load()), NN
        },
        reset: function() {
          var NN = this,
            nN = NN._parent;
          return NN._muted = nN._muted, NN._loop = nN._loop, NN._volume = nN._volume, NN._rate = nN._rate, NN._seek = 0, NN._rateSeek = 0, NN.Sr = !0, NN._ended = !0, NN._sprite = "__default", NN._id = ++VN._counter, NN
        },
        _errorListener: function() {
          var NN = this;
          NN._parent._emit("loaderror", NN._id, NN._node.error ? NN._node.error.code : 0), NN._node.removeEventListener("error", NN._errorFn, !1)
        },
        _loadListener: function() {
          var NN = this,
            nN = NN._parent;
          nN._duration = Math.ceil(10 * NN._node.duration) / 10, 0 === Object.keys(nN._sprite).length && (nN._sprite = {
            __default: [0, 1e3 * nN._duration]
          }), "loaded" !== nN._state && (nN._state = "loaded", nN._emit("load"), nN._loadQueue()), NN._node.removeEventListener(VN._canPlayEvent, NN._loadFn, !1)
        },
        _endListener: function() {
          var NN = this,
            nN = NN._parent;
          nN._duration === 1 / 0 && (nN._duration = Math.ceil(10 * NN._node.duration) / 10, nN._sprite.__default[1] === 1 / 0 && (nN._sprite.__default[1] = 1e3 * nN._duration), nN._ended(NN)), NN._node.removeEventListener("ended", NN._endFn, !1)
        }
      };
      var HN = {},
        FN = function(NN) {
          var nN = NN._src;
          if (HN[nN]) return NN._duration = HN[nN].duration, void dN(NN);
          if (/^data:[^;]+;base64,/.test(nN)) {
            for (var eN = atob(nN.split(",")[1]), tN = new Uint8Array(eN.length), ON = 0; ON < eN.length; ++ON) tN[ON] = eN.charCodeAt(ON);
            rN(tN.buffer, NN)
          } else {
            var VN = new XMLHttpRequest;
            VN.open(NN._xhr.method, nN, !0), VN.withCredentials = NN._xhr.withCredentials, VN.responseType = "arraybuffer", NN._xhr.headers && Object.keys(NN._xhr.headers).forEach((function(nN) {
              VN.setRequestHeader(nN, NN._xhr.headers[nN])
            })), VN.onload = function() {
              var nN = (VN.status + "")[0];
              "0" === nN || "2" === nN || "3" === nN ? rN(VN.response, NN) : NN._emit("loaderror", null, "Failed loading audio file with status: " + VN.status + ".")
            }, VN.onerror = function() {
              NN._webAudio && (NN._html5 = !0, NN._webAudio = !1, NN._sounds = [], delete HN[nN], NN.load())
            }, fN(VN)
          }
        },
        fN = function(NN) {
          try {
            NN.send()
          } catch (nN) {
            NN.onerror()
          }
        },
        rN = function(NN, nN) {
          var eN = function() {
              nN._emit("loaderror", null, "Decoding audio data failed.")
            },
            tN = function(NN) {
              NN && nN._sounds.length > 0 ? (HN[nN._src] = NN, dN(nN, NN)) : eN()
            };
          "undefined" !== typeof Promise && 1 === VN.ctx.decodeAudioData.length ? VN.ctx.decodeAudioData(NN).then(tN).catch(eN) : VN.ctx.decodeAudioData(NN, tN, eN)
        },
        dN = function(NN, nN) {
          nN && !NN._duration && (NN._duration = nN.duration), 0 === Object.keys(NN._sprite).length && (NN._sprite = {
            __default: [0, 1e3 * NN._duration]
          }), "loaded" !== NN._state && (NN._state = "loaded", NN._emit("load"), NN._loadQueue())
        },
        LN = function() {
          if (VN.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? VN.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? VN.ctx = new webkitAudioContext : VN.usingWebAudio = !1
            } catch (ON) {
              VN.usingWebAudio = !1
            }
            VN.ctx || (VN.usingWebAudio = !1);
            var NN = /iP(hone|od|ad)/.test(VN._navigator && VN._navigator.platform),
              nN = VN._navigator && VN._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              eN = nN ? parseInt(nN[1], 10) : null;
            if (NN && eN && eN < 9) {
              var tN = /safari/.test(VN._navigator && VN._navigator.userAgent.toLowerCase());
              VN._navigator && !tN && (VN.usingWebAudio = !1)
            }
            VN.usingWebAudio && (VN.masterGain = "undefined" === typeof VN.ctx.createGain ? VN.ctx.createGainNode() : VN.ctx.createGain(), VN.masterGain.gain.setValueAtTime(VN._muted ? 0 : VN._volume, VN.ctx.currentTime), VN.masterGain.connect(VN.ctx.destination)), VN._setup()
          }
        };
      void 0 === (tN = function() {
        return {
          Howler: VN,
          Howl: uN
        }
      }.apply(nN, [])) || (NN.exports = tN), nN.Howler = VN, nN.Howl = uN, "undefined" !== typeof eN.g ? (eN.g.HowlerGlobal = ON, eN.g.Howler = VN, eN.g.Howl = uN, eN.g.Sound = KN) : "undefined" !== typeof window && (window.HowlerGlobal = ON, window.Howler = VN, window.Howl = uN, window.Sound = KN)
    }(),
    function() {
      var NN;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(NN) {
        var nN = this;
        if (!nN.ctx || !nN.ctx.listener) return nN;
        for (var eN = nN._howls.length - 1; eN >= 0; eN--) nN._howls[eN].stereo(NN);
        return nN
      }, HowlerGlobal.prototype.pos = function(NN, nN, eN) {
        var tN = this;
        return tN.ctx && tN.ctx.listener ? (nN = "number" !== typeof nN ? tN._pos[1] : nN, eN = "number" !== typeof eN ? tN._pos[2] : eN, "number" !== typeof NN ? tN._pos : (tN._pos = [NN, nN, eN], "undefined" !== typeof tN.ctx.listener.positionX ? (tN.ctx.listener.positionX.setTargetAtTime(tN._pos[0], Howler.ctx.currentTime, .1), tN.ctx.listener.positionY.setTargetAtTime(tN._pos[1], Howler.ctx.currentTime, .1), tN.ctx.listener.positionZ.setTargetAtTime(tN._pos[2], Howler.ctx.currentTime, .1)) : tN.ctx.listener.setPosition(tN._pos[0], tN._pos[1], tN._pos[2]), tN)) : tN
      }, HowlerGlobal.prototype.orientation = function(NN, nN, eN, tN, ON, VN) {
        var uN = this;
        if (!uN.ctx || !uN.ctx.listener) return uN;
        var KN = uN._orientation;
        return nN = "number" !== typeof nN ? KN[1] : nN, eN = "number" !== typeof eN ? KN[2] : eN, tN = "number" !== typeof tN ? KN[3] : tN, ON = "number" !== typeof ON ? KN[4] : ON, VN = "number" !== typeof VN ? KN[5] : VN, "number" !== typeof NN ? KN : (uN._orientation = [NN, nN, eN, tN, ON, VN], "undefined" !== typeof uN.ctx.listener.forwardX ? (uN.ctx.listener.forwardX.setTargetAtTime(NN, Howler.ctx.currentTime, .1), uN.ctx.listener.forwardY.setTargetAtTime(nN, Howler.ctx.currentTime, .1), uN.ctx.listener.forwardZ.setTargetAtTime(eN, Howler.ctx.currentTime, .1), uN.ctx.listener.upX.setTargetAtTime(tN, Howler.ctx.currentTime, .1), uN.ctx.listener.upY.setTargetAtTime(ON, Howler.ctx.currentTime, .1), uN.ctx.listener.upZ.setTargetAtTime(VN, Howler.ctx.currentTime, .1)) : uN.ctx.listener.setOrientation(NN, nN, eN, tN, ON, VN), uN)
      }, Howl.prototype.init = (NN = Howl.prototype.init, function(nN) {
        var eN = this;
        return eN._orientation = nN.orientation || [1, 0, 0], eN._stereo = nN.stereo || null, eN._pos = nN.pos || null, eN._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof nN.coneInnerAngle ? nN.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof nN.coneOuterAngle ? nN.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof nN.coneOuterGain ? nN.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof nN.distanceModel ? nN.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof nN.maxDistance ? nN.maxDistance : 1e4,
          panningModel: "undefined" !== typeof nN.panningModel ? nN.panningModel : "HRTF",
          refDistance: "undefined" !== typeof nN.refDistance ? nN.refDistance : 1,
          rolloffFactor: "undefined" !== typeof nN.rolloffFactor ? nN.rolloffFactor : 1
        }, eN._onstereo = nN.onstereo ? [{
          Xr: nN.onstereo
        }] : [], eN._onpos = nN.onpos ? [{
          Xr: nN.onpos
        }] : [], eN._onorientation = nN.onorientation ? [{
          Xr: nN.onorientation
        }] : [], NN.call(this, nN)
      }), Howl.prototype.stereo = function(NN, eN) {
        var tN = this;
        if (!tN._webAudio) return tN;
        if ("loaded" !== tN._state) return tN._queue.push({
          event: "stereo",
          action: function() {
            tN.stereo(NN, eN)
          }
        }), tN;
        var ON = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof eN) {
          if ("number" !== typeof NN) return tN._stereo;
          tN._stereo = NN, tN._pos = [NN, 0, 0]
        }
        for (var VN = tN._getSoundIds(eN), uN = 0; uN < VN.length; uN++) {
          var KN = tN._soundById(VN[uN]);
          if (KN) {
            if ("number" !== typeof NN) return KN._stereo;
            KN._stereo = NN, KN._pos = [NN, 0, 0], KN._node && (KN._pannerAttr.panningModel = "equalpower", KN._panner && KN._panner.pan || nN(KN, ON), "spatial" === ON ? "undefined" !== typeof KN._panner.positionX ? (KN._panner.positionX.setValueAtTime(NN, Howler.ctx.currentTime), KN._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), KN._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : KN._panner.setPosition(NN, 0, 0) : KN._panner.pan.setValueAtTime(NN, Howler.ctx.currentTime)), tN._emit("stereo", KN._id)
          }
        }
        return tN
      }, Howl.prototype.pos = function(NN, eN, tN, ON) {
        var VN = this;
        if (!VN._webAudio) return VN;
        if ("loaded" !== VN._state) return VN._queue.push({
          event: "pos",
          action: function() {
            VN.pos(NN, eN, tN, ON)
          }
        }), VN;
        if (eN = "number" !== typeof eN ? 0 : eN, tN = "number" !== typeof tN ? -.5 : tN, "undefined" === typeof ON) {
          if ("number" !== typeof NN) return VN._pos;
          VN._pos = [NN, eN, tN]
        }
        for (var uN = VN._getSoundIds(ON), KN = 0; KN < uN.length; KN++) {
          var HN = VN._soundById(uN[KN]);
          if (HN) {
            if ("number" !== typeof NN) return HN._pos;
            HN._pos = [NN, eN, tN], HN._node && (HN._panner && !HN._panner.pan || nN(HN, "spatial"), "undefined" !== typeof HN._panner.positionX ? (HN._panner.positionX.setValueAtTime(NN, Howler.ctx.currentTime), HN._panner.positionY.setValueAtTime(eN, Howler.ctx.currentTime), HN._panner.positionZ.setValueAtTime(tN, Howler.ctx.currentTime)) : HN._panner.setPosition(NN, eN, tN)), VN._emit("pos", HN._id)
          }
        }
        return VN
      }, Howl.prototype.orientation = function(NN, eN, tN, ON) {
        var VN = this;
        if (!VN._webAudio) return VN;
        if ("loaded" !== VN._state) return VN._queue.push({
          event: "orientation",
          action: function() {
            VN.orientation(NN, eN, tN, ON)
          }
        }), VN;
        if (eN = "number" !== typeof eN ? VN._orientation[1] : eN, tN = "number" !== typeof tN ? VN._orientation[2] : tN, "undefined" === typeof ON) {
          if ("number" !== typeof NN) return VN._orientation;
          VN._orientation = [NN, eN, tN]
        }
        for (var uN = VN._getSoundIds(ON), KN = 0; KN < uN.length; KN++) {
          var HN = VN._soundById(uN[KN]);
          if (HN) {
            if ("number" !== typeof NN) return HN._orientation;
            HN._orientation = [NN, eN, tN], HN._node && (HN._panner || (HN._pos || (HN._pos = VN._pos || [0, 0, -.5]), nN(HN, "spatial")), "undefined" !== typeof HN._panner.orientationX ? (HN._panner.orientationX.setValueAtTime(NN, Howler.ctx.currentTime), HN._panner.orientationY.setValueAtTime(eN, Howler.ctx.currentTime), HN._panner.orientationZ.setValueAtTime(tN, Howler.ctx.currentTime)) : HN._panner.setOrientation(NN, eN, tN)), VN._emit("orientation", HN._id)
          }
        }
        return VN
      }, Howl.prototype.pannerAttr = function() {
        var NN, eN, tN, ON = this,
          VN = arguments;
        if (!ON._webAudio) return ON;
        if (0 === VN.length) return ON._pannerAttr;
        if (1 === VN.length) {
          if ("object" !== typeof VN[0]) return (tN = ON._soundById(parseInt(VN[0], 10))) ? tN._pannerAttr : ON._pannerAttr;
          NN = VN[0], "undefined" === typeof eN && (NN.pannerAttr || (NN.pannerAttr = {
            coneInnerAngle: NN.coneInnerAngle,
            coneOuterAngle: NN.coneOuterAngle,
            coneOuterGain: NN.coneOuterGain,
            distanceModel: NN.distanceModel,
            maxDistance: NN.maxDistance,
            refDistance: NN.refDistance,
            rolloffFactor: NN.rolloffFactor,
            panningModel: NN.panningModel
          }), ON._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof NN.pannerAttr.coneInnerAngle ? NN.pannerAttr.coneInnerAngle : ON._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof NN.pannerAttr.coneOuterAngle ? NN.pannerAttr.coneOuterAngle : ON._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof NN.pannerAttr.coneOuterGain ? NN.pannerAttr.coneOuterGain : ON._coneOuterGain,
            distanceModel: "undefined" !== typeof NN.pannerAttr.distanceModel ? NN.pannerAttr.distanceModel : ON._distanceModel,
            maxDistance: "undefined" !== typeof NN.pannerAttr.maxDistance ? NN.pannerAttr.maxDistance : ON._maxDistance,
            refDistance: "undefined" !== typeof NN.pannerAttr.refDistance ? NN.pannerAttr.refDistance : ON._refDistance,
            rolloffFactor: "undefined" !== typeof NN.pannerAttr.rolloffFactor ? NN.pannerAttr.rolloffFactor : ON._rolloffFactor,
            panningModel: "undefined" !== typeof NN.pannerAttr.panningModel ? NN.pannerAttr.panningModel : ON._panningModel
          })
        } else 2 === VN.length && (NN = VN[0], eN = parseInt(VN[1], 10));
        for (var uN = ON._getSoundIds(eN), KN = 0; KN < uN.length; KN++)
          if (tN = ON._soundById(uN[KN])) {
            var HN = tN._pannerAttr;
            HN = {
              coneInnerAngle: "undefined" !== typeof NN.coneInnerAngle ? NN.coneInnerAngle : HN.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof NN.coneOuterAngle ? NN.coneOuterAngle : HN.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof NN.coneOuterGain ? NN.coneOuterGain : HN.coneOuterGain,
              distanceModel: "undefined" !== typeof NN.distanceModel ? NN.distanceModel : HN.distanceModel,
              maxDistance: "undefined" !== typeof NN.maxDistance ? NN.maxDistance : HN.maxDistance,
              refDistance: "undefined" !== typeof NN.refDistance ? NN.refDistance : HN.refDistance,
              rolloffFactor: "undefined" !== typeof NN.rolloffFactor ? NN.rolloffFactor : HN.rolloffFactor,
              panningModel: "undefined" !== typeof NN.panningModel ? NN.panningModel : HN.panningModel
            };
            var FN = tN._panner;
            FN ? (FN.coneInnerAngle = HN.coneInnerAngle, FN.coneOuterAngle = HN.coneOuterAngle, FN.coneOuterGain = HN.coneOuterGain, FN.distanceModel = HN.distanceModel, FN.maxDistance = HN.maxDistance, FN.refDistance = HN.refDistance, FN.rolloffFactor = HN.rolloffFactor, FN.panningModel = HN.panningModel) : (tN._pos || (tN._pos = ON._pos || [0, 0, -.5]), nN(tN, "spatial"))
          } return ON
      }, Sound.prototype.init = function(NN) {
        return function() {
          var nN = this,
            eN = nN._parent;
          nN._orientation = eN._orientation, nN._stereo = eN._stereo, nN._pos = eN._pos, nN._pannerAttr = eN._pannerAttr, NN.call(this), nN._stereo ? eN.stereo(nN._stereo) : nN._pos && eN.pos(nN._pos[0], nN._pos[1], nN._pos[2], nN._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(NN) {
        return function() {
          var nN = this,
            eN = nN._parent;
          return nN._orientation = eN._orientation, nN._stereo = eN._stereo, nN._pos = eN._pos, nN._pannerAttr = eN._pannerAttr, nN._stereo ? eN.stereo(nN._stereo) : nN._pos ? eN.pos(nN._pos[0], nN._pos[1], nN._pos[2], nN._id) : nN._panner && (nN._panner.disconnect(0), nN._panner = void 0, eN._refreshBuffer(nN)), NN.call(this)
        }
      }(Sound.prototype.reset);
      var nN = function(NN, nN) {
        "spatial" === (nN = nN || "spatial") ? (NN._panner = Howler.ctx.createPanner(), NN._panner.coneInnerAngle = NN._pannerAttr.coneInnerAngle, NN._panner.coneOuterAngle = NN._pannerAttr.coneOuterAngle, NN._panner.coneOuterGain = NN._pannerAttr.coneOuterGain, NN._panner.distanceModel = NN._pannerAttr.distanceModel, NN._panner.maxDistance = NN._pannerAttr.maxDistance, NN._panner.refDistance = NN._pannerAttr.refDistance, NN._panner.rolloffFactor = NN._pannerAttr.rolloffFactor, NN._panner.panningModel = NN._pannerAttr.panningModel, "undefined" !== typeof NN._panner.positionX ? (NN._panner.positionX.setValueAtTime(NN._pos[0], Howler.ctx.currentTime), NN._panner.positionY.setValueAtTime(NN._pos[1], Howler.ctx.currentTime), NN._panner.positionZ.setValueAtTime(NN._pos[2], Howler.ctx.currentTime)) : NN._panner.setPosition(NN._pos[0], NN._pos[1], NN._pos[2]), "undefined" !== typeof NN._panner.orientationX ? (NN._panner.orientationX.setValueAtTime(NN._orientation[0], Howler.ctx.currentTime), NN._panner.orientationY.setValueAtTime(NN._orientation[1], Howler.ctx.currentTime), NN._panner.orientationZ.setValueAtTime(NN._orientation[2], Howler.ctx.currentTime)) : NN._panner.setOrientation(NN._orientation[0], NN._orientation[1], NN._orientation[2])) : (NN._panner = Howler.ctx.createStereoPanner(), NN._panner.pan.setValueAtTime(NN._stereo, Howler.ctx.currentTime)), NN._panner.connect(NN._node), NN.Sr || NN._parent.pause(NN._id, !0).play(NN._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);