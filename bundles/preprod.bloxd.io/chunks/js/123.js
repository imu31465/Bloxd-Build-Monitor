/*! For license information please see 0vgmun.123.3a9be79a.chunk.js.LICENSE.txt */
export const id = 123;
export const ids = [123];
export const modules = {
  6517: (II, RI, sI) => {
    var WI;
    ! function() {
      var QI = function() {
        this.init()
      };
      QI.prototype = {
        init: function() {
          var II = this || TI;
          return II._counter = 1e3, II._html5AudioPool = [], II.html5PoolSize = 10, II._codecs = {}, II._howls = [], II._muted = !1, II._volume = 1, II._canPlayEvent = "canplaythrough", II._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, II.masterGain = null, II.noAudio = !1, II.usingWebAudio = !0, II.autoSuspend = !0, II.ctx = null, II.autoUnlock = !0, II._setup(), II
        },
        volume: function(II) {
          var RI = this || TI;
          if (II = parseFloat(II), RI.ctx || zI(), "undefined" !== typeof II && II >= 0 && II <= 1) {
            if (RI._volume = II, RI._muted) return RI;
            RI.usingWebAudio && RI.masterGain.gain.setValueAtTime(II, TI.ctx.currentTime);
            for (var sI = 0; sI < RI._howls.length; sI++)
              if (!RI._howls[sI]._webAudio)
                for (var WI = RI._howls[sI]._getSoundIds(), QI = 0; QI < WI.length; QI++) {
                  var eI = RI._howls[sI]._soundById(WI[QI]);
                  eI && eI._node && (eI._node.volume = eI._volume * II)
                }
            return RI
          }
          return RI._volume
        },
        mute: function(II) {
          var RI = this || TI;
          RI.ctx || zI(), RI._muted = II, RI.usingWebAudio && RI.masterGain.gain.setValueAtTime(II ? 0 : RI._volume, TI.ctx.currentTime);
          for (var sI = 0; sI < RI._howls.length; sI++)
            if (!RI._howls[sI]._webAudio)
              for (var WI = RI._howls[sI]._getSoundIds(), QI = 0; QI < WI.length; QI++) {
                var eI = RI._howls[sI]._soundById(WI[QI]);
                eI && eI._node && (eI._node.muted = !!II || eI._muted)
              }
          return RI
        },
        stop: function() {
          for (var II = this || TI, RI = 0; RI < II._howls.length; RI++) II._howls[RI].stop();
          return II
        },
        unload: function() {
          for (var II = this || TI, RI = II._howls.length - 1; RI >= 0; RI--) II._howls[RI].unload();
          return II.usingWebAudio && II.ctx && "undefined" !== typeof II.ctx.close && (II.ctx.close(), II.ctx = null, zI()), II
        },
        codecs: function(II) {
          return (this || TI)._codecs[II.replace(/^x-/, "")]
        },
        _setup: function() {
          var II = this || TI;
          if (II.state = II.ctx && II.ctx.state || "suspended", II._autoSuspend(), !II.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (II._canPlayEvent = "canplay")
            } catch (RI) {
              II.noAudio = !0
            } else II.noAudio = !0;
          try {
            (new Audio).muted && (II.noAudio = !0)
          } catch (RI) {}
          return II.noAudio || II._setupCodecs(), II
        },
        _setupCodecs: function() {
          var II = this || TI,
            RI = null;
          try {
            RI = "undefined" !== typeof Audio ? new Audio : null
          } catch (lI) {
            return II
          }
          if (!RI || "function" !== typeof RI.canPlayType) return II;
          var sI = RI.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            WI = II._navigator ? II._navigator.userAgent : "",
            QI = WI.match(/OPR\/([0-6].)/g),
            eI = QI && parseInt(QI[0].split("/")[1], 10) < 33,
            gI = -1 !== WI.indexOf("Safari") && -1 === WI.indexOf("Chrome"),
            MI = WI.match(/Version\/(.*?) /),
            OI = gI && MI && parseInt(MI[1], 10) < 15;
          return II._codecs = {
            mp3: !(eI || !sI && !RI.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!sI,
            opus: !!RI.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!RI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!RI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(RI.canPlayType('audio/wav; codecs="1"') || RI.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!RI.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!RI.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(RI.canPlayType("audio/x-m4a;") || RI.canPlayType("audio/m4a;") || RI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(RI.canPlayType("audio/x-m4b;") || RI.canPlayType("audio/m4b;") || RI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(RI.canPlayType("audio/x-mp4;") || RI.canPlayType("audio/mp4;") || RI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(OI || !RI.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(OI || !RI.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!RI.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(RI.canPlayType("audio/x-flac;") || RI.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, II
        },
        _unlockAudio: function() {
          var II = this || TI;
          if (!II._audioUnlocked && II.ctx) {
            II._audioUnlocked = !1, II.autoUnlock = !1, II._mobileUnloaded || 44100 === II.ctx.sampleRate || (II._mobileUnloaded = !0, II.unload()), II._scratchBuffer = II.ctx.createBuffer(1, 1, 22050);
            var RI = function(sI) {
              for (; II._html5AudioPool.length < II.html5PoolSize;) try {
                var WI = new Audio;
                WI._unlocked = !0, II._releaseHtml5Audio(WI)
              } catch (sI) {
                II.noAudio = !0;
                break
              }
              for (var QI = 0; QI < II._howls.length; QI++)
                if (!II._howls[QI]._webAudio)
                  for (var TI = II._howls[QI]._getSoundIds(), eI = 0; eI < TI.length; eI++) {
                    var gI = II._howls[QI]._soundById(TI[eI]);
                    gI && gI._node && !gI._node._unlocked && (gI._node._unlocked = !0, gI._node.load())
                  }
              II._autoResume();
              var MI = II.ctx.createBufferSource();
              MI.buffer = II._scratchBuffer, MI.connect(II.ctx.destination), "undefined" === typeof MI.start ? MI.noteOn(0) : MI.start(0), "function" === typeof II.ctx.resume && II.ctx.resume(), MI.onended = function() {
                MI.disconnect(0), II._audioUnlocked = !0, document.removeEventListener("touchstart", RI, !0), document.removeEventListener("touchend", RI, !0), document.removeEventListener("click", RI, !0), document.removeEventListener("keydown", RI, !0);
                for (var sI = 0; sI < II._howls.length; sI++) II._howls[sI]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", RI, !0), document.addEventListener("touchend", RI, !0), document.addEventListener("click", RI, !0), document.addEventListener("keydown", RI, !0), II
          }
        },
        _obtainHtml5Audio: function() {
          var II = this || TI;
          if (II._html5AudioPool.length) return II._html5AudioPool.pop();
          var RI = (new Audio).play();
          return RI && "undefined" !== typeof Promise && (RI instanceof Promise || "function" === typeof RI.then) && RI.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(II) {
          var RI = this || TI;
          return II._unlocked && RI._html5AudioPool.push(II), RI
        },
        _autoSuspend: function() {
          var II = this;
          if (II.autoSuspend && II.ctx && "undefined" !== typeof II.ctx.suspend && TI.usingWebAudio) {
            for (var RI = 0; RI < II._howls.length; RI++)
              if (II._howls[RI]._webAudio)
                for (var sI = 0; sI < II._howls[RI]._sounds.length; sI++)
                  if (!II._howls[RI]._sounds[sI].jA) return II;
            return II._suspendTimer && clearTimeout(II._suspendTimer), II._suspendTimer = setTimeout((function() {
              if (II.autoSuspend) {
                II._suspendTimer = null, II.state = "suspending";
                var RI = function() {
                  II.state = "suspended", II._resumeAfterSuspend && (delete II._resumeAfterSuspend, II._autoResume())
                };
                II.ctx.suspend().then(RI, RI)
              }
            }), 3e4), II
          }
        },
        _autoResume: function() {
          var II = this;
          if (II.ctx && "undefined" !== typeof II.ctx.resume && TI.usingWebAudio) return "running" === II.state && "interrupted" !== II.ctx.state && II._suspendTimer ? (clearTimeout(II._suspendTimer), II._suspendTimer = null) : "suspended" === II.state || "running" === II.state && "interrupted" === II.ctx.state ? (II.ctx.resume().then((function() {
            II.state = "running";
            for (var RI = 0; RI < II._howls.length; RI++) II._howls[RI]._emit("resume")
          })), II._suspendTimer && (clearTimeout(II._suspendTimer), II._suspendTimer = null)) : "suspending" === II.state && (II._resumeAfterSuspend = !0), II
        }
      };
      var TI = new QI,
        eI = function(II) {
          II.src && 0 !== II.src.length ? this.init(II) : console.error("An array of source files must be passed with any new Howl.")
        };
      eI.prototype = {
        init: function(II) {
          var RI = this;
          return TI.ctx || zI(), RI._autoplay = II.autoplay || !1, RI._format = "string" !== typeof II.format ? II.format : [II.format], RI._html5 = II.html5 || !1, RI._muted = II.mute || !1, RI._loop = II.loop || !1, RI._pool = II.pool || 5, RI._preload = "boolean" !== typeof II.preload && "metadata" !== II.preload || II.preload, RI._rate = II.rate || 1, RI._sprite = II.sprite || {}, RI._src = "string" !== typeof II.src ? II.src : [II.src], RI._volume = void 0 !== II.volume ? II.volume : 1, RI._xhr = {
            method: II.xhr && II.xhr.method ? II.xhr.method : "GET",
            headers: II.xhr && II.xhr.headers ? II.xhr.headers : null,
            withCredentials: !(!II.xhr || !II.xhr.withCredentials) && II.xhr.withCredentials
          }, RI._duration = 0, RI._state = "unloaded", RI._sounds = [], RI._endTimers = {}, RI._queue = [], RI._playLock = !1, RI._onend = II.onend ? [{
            AA: II.onend
          }] : [], RI._onfade = II.onfade ? [{
            AA: II.onfade
          }] : [], RI._onload = II.onload ? [{
            AA: II.onload
          }] : [], RI._onloaderror = II.onloaderror ? [{
            AA: II.onloaderror
          }] : [], RI._onplayerror = II.onplayerror ? [{
            AA: II.onplayerror
          }] : [], RI._onpause = II.onpause ? [{
            AA: II.onpause
          }] : [], RI._onplay = II.onplay ? [{
            AA: II.onplay
          }] : [], RI._onstop = II.onstop ? [{
            AA: II.onstop
          }] : [], RI._onmute = II.onmute ? [{
            AA: II.onmute
          }] : [], RI._onvolume = II.onvolume ? [{
            AA: II.onvolume
          }] : [], RI._onrate = II.onrate ? [{
            AA: II.onrate
          }] : [], RI._onseek = II.onseek ? [{
            AA: II.onseek
          }] : [], RI._onunlock = II.onunlock ? [{
            AA: II.onunlock
          }] : [], RI._onresume = [], RI._webAudio = TI.usingWebAudio && !RI._html5, "undefined" !== typeof TI.ctx && TI.ctx && TI.autoUnlock && TI._unlockAudio(), TI._howls.push(RI), RI._autoplay && RI._queue.push({
            event: "play",
            action: function() {
              RI.play()
            }
          }), RI._preload && "none" !== RI._preload && RI.load(), RI
        },
        load: function() {
          var II = this,
            RI = null;
          if (TI.noAudio) II._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof II._src && (II._src = [II._src]);
            for (var sI = 0; sI < II._src.length; sI++) {
              var WI, QI;
              if (II._format && II._format[sI]) WI = II._format[sI];
              else {
                if ("string" !== typeof(QI = II._src[sI])) {
                  II._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(WI = /^data:audio\/([^;,]+);/i.exec(QI)) || (WI = /\.([^.]+)$/.exec(QI.split("?", 1)[0])), WI && (WI = WI[1].toLowerCase())
              }
              if (WI || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), WI && TI.codecs(WI)) {
                RI = II._src[sI];
                break
              }
            }
            if (RI) return II._src = RI, II._state = "loading", "https:" === window.location.protocol && "http:" === RI.slice(0, 5) && (II._html5 = !0, II._webAudio = !1), new gI(II), II._webAudio && OI(II), II;
            II._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(II, RI) {
          var sI = this,
            WI = null;
          if ("number" === typeof II) WI = II, II = null;
          else {
            if ("string" === typeof II && "loaded" === sI._state && !sI._sprite[II]) return null;
            if ("undefined" === typeof II && (II = "__default", !sI._playLock)) {
              for (var QI = 0, eI = 0; eI < sI._sounds.length; eI++) sI._sounds[eI].jA && !sI._sounds[eI]._ended && (QI++, WI = sI._sounds[eI]._id);
              1 === QI ? II = null : WI = null
            }
          }
          var gI = WI ? sI._soundById(WI) : sI._inactiveSound();
          if (!gI) return null;
          if (WI && !II && (II = gI._sprite || "__default"), "loaded" !== sI._state) {
            gI._sprite = II, gI._ended = !1;
            var MI = gI._id;
            return sI._queue.push({
              event: "play",
              action: function() {
                sI.play(MI)
              }
            }), MI
          }
          if (WI && !gI.jA) return RI || sI._loadQueue("play"), gI._id;
          sI._webAudio && TI._autoResume();
          var OI = Math.max(0, gI._seek > 0 ? gI._seek : sI._sprite[II][0] / 1e3),
            lI = Math.max(0, (sI._sprite[II][0] + sI._sprite[II][1]) / 1e3 - OI),
            AI = 1e3 * lI / Math.abs(gI._rate),
            cI = sI._sprite[II][0] / 1e3,
            zI = (sI._sprite[II][0] + sI._sprite[II][1]) / 1e3;
          gI._sprite = II, gI._ended = !1;
          var JI = function() {
            gI.jA = !1, gI._seek = OI, gI._start = cI, gI._stop = zI, gI._loop = !(!gI._loop && !sI._sprite[II][2])
          };
          if (!(OI >= zI)) {
            var qI = gI._node;
            if (sI._webAudio) {
              var XI = function() {
                sI._playLock = !1, JI(), sI._refreshBuffer(gI);
                var II = gI._muted || sI._muted ? 0 : gI._volume;
                qI.gain.setValueAtTime(II, TI.ctx.currentTime), gI._playStart = TI.ctx.currentTime, "undefined" === typeof qI.bufferSource.start ? gI._loop ? qI.bufferSource.noteGrainOn(0, OI, 86400) : qI.bufferSource.noteGrainOn(0, OI, lI) : gI._loop ? qI.bufferSource.start(0, OI, 86400) : qI.bufferSource.start(0, OI, lI), AI !== 1 / 0 && (sI._endTimers[gI._id] = setTimeout(sI._ended.bind(sI, gI), AI)), RI || setTimeout((function() {
                  sI._emit("play", gI._id), sI._loadQueue()
                }), 0)
              };
              "running" === TI.state && "interrupted" !== TI.ctx.state ? XI() : (sI._playLock = !0, sI.once("resume", XI), sI._clearTimer(gI._id))
            } else {
              var wI = function() {
                qI.currentTime = OI, qI.muted = gI._muted || sI._muted || TI._muted || qI.muted, qI.volume = gI._volume * TI.volume(), qI.playbackRate = gI._rate;
                try {
                  var WI = qI.play();
                  if (WI && "undefined" !== typeof Promise && (WI instanceof Promise || "function" === typeof WI.then) ? (sI._playLock = !0, JI(), WI.then((function() {
                      sI._playLock = !1, qI._unlocked = !0, RI ? sI._loadQueue() : sI._emit("play", gI._id)
                    })).catch((function() {
                      sI._playLock = !1, sI._emit("playerror", gI._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), gI._ended = !0, gI.jA = !0
                    }))) : RI || (sI._playLock = !1, JI(), sI._emit("play", gI._id)), qI.playbackRate = gI._rate, qI.paused) return void sI._emit("playerror", gI._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== II || gI._loop ? sI._endTimers[gI._id] = setTimeout(sI._ended.bind(sI, gI), AI) : (sI._endTimers[gI._id] = function() {
                    sI._ended(gI), qI.removeEventListener("ended", sI._endTimers[gI._id], !1)
                  }, qI.addEventListener("ended", sI._endTimers[gI._id], !1))
                } catch (QI) {
                  sI._emit("playerror", gI._id, QI)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === qI.src && (qI.src = sI._src, qI.load());
              var EI = window && window.ejecta || !qI.readyState && TI._navigator.isCocoonJS;
              if (qI.readyState >= 3 || EI) wI();
              else {
                sI._playLock = !0, sI._state = "loading";
                var kI = function() {
                  sI._state = "loaded", wI(), qI.removeEventListener(TI._canPlayEvent, kI, !1)
                };
                qI.addEventListener(TI._canPlayEvent, kI, !1), sI._clearTimer(gI._id)
              }
            }
            return gI._id
          }
          sI._ended(gI)
        },
        pause: function(II) {
          var RI = this;
          if ("loaded" !== RI._state || RI._playLock) return RI._queue.push({
            event: "pause",
            action: function() {
              RI.pause(II)
            }
          }), RI;
          for (var sI = RI._getSoundIds(II), WI = 0; WI < sI.length; WI++) {
            RI._clearTimer(sI[WI]);
            var QI = RI._soundById(sI[WI]);
            if (QI && !QI.jA && (QI._seek = RI.seek(sI[WI]), QI._rateSeek = 0, QI.jA = !0, RI._stopFade(sI[WI]), QI._node))
              if (RI._webAudio) {
                if (!QI._node.bufferSource) continue;
                "undefined" === typeof QI._node.bufferSource.stop ? QI._node.bufferSource.noteOff(0) : QI._node.bufferSource.stop(0), RI._cleanBuffer(QI._node)
              } else isNaN(QI._node.duration) && QI._node.duration !== 1 / 0 || QI._node.pause();
            arguments[1] || RI._emit("pause", QI ? QI._id : null)
          }
          return RI
        },
        stop: function(II, RI) {
          var sI = this;
          if ("loaded" !== sI._state || sI._playLock) return sI._queue.push({
            event: "stop",
            action: function() {
              sI.stop(II)
            }
          }), sI;
          for (var WI = sI._getSoundIds(II), QI = 0; QI < WI.length; QI++) {
            sI._clearTimer(WI[QI]);
            var TI = sI._soundById(WI[QI]);
            TI && (TI._seek = TI._start || 0, TI._rateSeek = 0, TI.jA = !0, TI._ended = !0, sI._stopFade(WI[QI]), TI._node && (sI._webAudio ? TI._node.bufferSource && ("undefined" === typeof TI._node.bufferSource.stop ? TI._node.bufferSource.noteOff(0) : TI._node.bufferSource.stop(0), sI._cleanBuffer(TI._node)) : isNaN(TI._node.duration) && TI._node.duration !== 1 / 0 || (TI._node.currentTime = TI._start || 0, TI._node.pause(), TI._node.duration === 1 / 0 && sI._clearSound(TI._node))), RI || sI._emit("stop", TI._id))
          }
          return sI
        },
        mute: function(II, RI) {
          var sI = this;
          if ("loaded" !== sI._state || sI._playLock) return sI._queue.push({
            event: "mute",
            action: function() {
              sI.mute(II, RI)
            }
          }), sI;
          if ("undefined" === typeof RI) {
            if ("boolean" !== typeof II) return sI._muted;
            sI._muted = II
          }
          for (var WI = sI._getSoundIds(RI), QI = 0; QI < WI.length; QI++) {
            var eI = sI._soundById(WI[QI]);
            eI && (eI._muted = II, eI._interval && sI._stopFade(eI._id), sI._webAudio && eI._node ? eI._node.gain.setValueAtTime(II ? 0 : eI._volume, TI.ctx.currentTime) : eI._node && (eI._node.muted = !!TI._muted || II), sI._emit("mute", eI._id))
          }
          return sI
        },
        volume: function() {
          var II, RI, sI, WI = this,
            QI = arguments;
          if (0 === QI.length) return WI._volume;
          if (1 === QI.length || 2 === QI.length && "undefined" === typeof QI[1] ? WI._getSoundIds().indexOf(QI[0]) >= 0 ? RI = parseInt(QI[0], 10) : II = parseFloat(QI[0]) : QI.length >= 2 && (II = parseFloat(QI[0]), RI = parseInt(QI[1], 10)), !("undefined" !== typeof II && II >= 0 && II <= 1)) return (sI = RI ? WI._soundById(RI) : WI._sounds[0]) ? sI._volume : 0;
          if ("loaded" !== WI._state || WI._playLock) return WI._queue.push({
            event: "volume",
            action: function() {
              WI.volume.apply(WI, QI)
            }
          }), WI;
          "undefined" === typeof RI && (WI._volume = II), RI = WI._getSoundIds(RI);
          for (var eI = 0; eI < RI.length; eI++)(sI = WI._soundById(RI[eI])) && (sI._volume = II, QI[2] || WI._stopFade(RI[eI]), WI._webAudio && sI._node && !sI._muted ? sI._node.gain.setValueAtTime(II, TI.ctx.currentTime) : sI._node && !sI._muted && (sI._node.volume = II * TI.volume()), WI._emit("volume", sI._id));
          return WI
        },
        fade: function(II, RI, sI, WI) {
          var QI = this;
          if ("loaded" !== QI._state || QI._playLock) return QI._queue.push({
            event: "fade",
            action: function() {
              QI.fade(II, RI, sI, WI)
            }
          }), QI;
          II = Math.min(Math.max(0, parseFloat(II)), 1), RI = Math.min(Math.max(0, parseFloat(RI)), 1), sI = parseFloat(sI), QI.volume(II, WI);
          for (var eI = QI._getSoundIds(WI), gI = 0; gI < eI.length; gI++) {
            var MI = QI._soundById(eI[gI]);
            if (MI) {
              if (WI || QI._stopFade(eI[gI]), QI._webAudio && !MI._muted) {
                var OI = TI.ctx.currentTime,
                  lI = OI + sI / 1e3;
                MI._volume = II, MI._node.gain.setValueAtTime(II, OI), MI._node.gain.linearRampToValueAtTime(RI, lI)
              }
              QI._startFadeInterval(MI, II, RI, sI, eI[gI], "undefined" === typeof WI)
            }
          }
          return QI
        },
        _startFadeInterval: function(II, RI, sI, WI, QI, TI) {
          var eI = this,
            gI = RI,
            MI = sI - RI,
            OI = Math.abs(MI / .01),
            lI = Math.max(4, OI > 0 ? WI / OI : WI),
            AI = Date.now();
          II._fadeTo = sI, II._interval = setInterval((function() {
            var QI = (Date.now() - AI) / WI;
            AI = Date.now(), gI += MI * QI, gI = Math.round(100 * gI) / 100, gI = MI < 0 ? Math.max(sI, gI) : Math.min(sI, gI), eI._webAudio ? II._volume = gI : eI.volume(gI, II._id, !0), TI && (eI._volume = gI), (sI < RI && gI <= sI || sI > RI && gI >= sI) && (clearInterval(II._interval), II._interval = null, II._fadeTo = null, eI.volume(sI, II._id), eI._emit("fade", II._id))
          }), lI)
        },
        _stopFade: function(II) {
          var RI = this,
            sI = RI._soundById(II);
          return sI && sI._interval && (RI._webAudio && sI._node.gain.cancelScheduledValues(TI.ctx.currentTime), clearInterval(sI._interval), sI._interval = null, RI.volume(sI._fadeTo, II), sI._fadeTo = null, RI._emit("fade", II)), RI
        },
        loop: function() {
          var II, RI, sI, WI = this,
            QI = arguments;
          if (0 === QI.length) return WI._loop;
          if (1 === QI.length) {
            if ("boolean" !== typeof QI[0]) return !!(sI = WI._soundById(parseInt(QI[0], 10))) && sI._loop;
            II = QI[0], WI._loop = II
          } else 2 === QI.length && (II = QI[0], RI = parseInt(QI[1], 10));
          for (var TI = WI._getSoundIds(RI), eI = 0; eI < TI.length; eI++)(sI = WI._soundById(TI[eI])) && (sI._loop = II, WI._webAudio && sI._node && sI._node.bufferSource && (sI._node.bufferSource.loop = II, II && (sI._node.bufferSource.loopStart = sI._start || 0, sI._node.bufferSource.loopEnd = sI._stop, WI.playing(TI[eI]) && (WI.pause(TI[eI], !0), WI.play(TI[eI], !0)))));
          return WI
        },
        rate: function() {
          var II, RI, sI, WI = this,
            QI = arguments;
          if (0 === QI.length) RI = WI._sounds[0]._id;
          else if (1 === QI.length) {
            WI._getSoundIds().indexOf(QI[0]) >= 0 ? RI = parseInt(QI[0], 10) : II = parseFloat(QI[0])
          } else 2 === QI.length && (II = parseFloat(QI[0]), RI = parseInt(QI[1], 10));
          if ("number" !== typeof II) return (sI = WI._soundById(RI)) ? sI._rate : WI._rate;
          if ("loaded" !== WI._state || WI._playLock) return WI._queue.push({
            event: "rate",
            action: function() {
              WI.rate.apply(WI, QI)
            }
          }), WI;
          "undefined" === typeof RI && (WI._rate = II), RI = WI._getSoundIds(RI);
          for (var eI = 0; eI < RI.length; eI++)
            if (sI = WI._soundById(RI[eI])) {
              WI.playing(RI[eI]) && (sI._rateSeek = WI.seek(RI[eI]), sI._playStart = WI._webAudio ? TI.ctx.currentTime : sI._playStart), sI._rate = II, WI._webAudio && sI._node && sI._node.bufferSource ? sI._node.bufferSource.playbackRate.setValueAtTime(II, TI.ctx.currentTime) : sI._node && (sI._node.playbackRate = II);
              var gI = WI.seek(RI[eI]),
                MI = 1e3 * ((WI._sprite[sI._sprite][0] + WI._sprite[sI._sprite][1]) / 1e3 - gI) / Math.abs(sI._rate);
              !WI._endTimers[RI[eI]] && sI.jA || (WI._clearTimer(RI[eI]), WI._endTimers[RI[eI]] = setTimeout(WI._ended.bind(WI, sI), MI)), WI._emit("rate", sI._id)
            } return WI
        },
        seek: function() {
          var II, RI, sI = this,
            WI = arguments;
          if (0 === WI.length) sI._sounds.length && (RI = sI._sounds[0]._id);
          else if (1 === WI.length) {
            sI._getSoundIds().indexOf(WI[0]) >= 0 ? RI = parseInt(WI[0], 10) : sI._sounds.length && (RI = sI._sounds[0]._id, II = parseFloat(WI[0]))
          } else 2 === WI.length && (II = parseFloat(WI[0]), RI = parseInt(WI[1], 10));
          if ("undefined" === typeof RI) return 0;
          if ("number" === typeof II && ("loaded" !== sI._state || sI._playLock)) return sI._queue.push({
            event: "seek",
            action: function() {
              sI.seek.apply(sI, WI)
            }
          }), sI;
          var QI = sI._soundById(RI);
          if (QI) {
            if (!("number" === typeof II && II >= 0)) {
              if (sI._webAudio) {
                var eI = sI.playing(RI) ? TI.ctx.currentTime - QI._playStart : 0,
                  gI = QI._rateSeek ? QI._rateSeek - QI._seek : 0;
                return QI._seek + (gI + eI * Math.abs(QI._rate))
              }
              return QI._node.currentTime
            }
            var MI = sI.playing(RI);
            MI && sI.pause(RI, !0), QI._seek = II, QI._ended = !1, sI._clearTimer(RI), sI._webAudio || !QI._node || isNaN(QI._node.duration) || (QI._node.currentTime = II);
            var OI = function() {
              MI && sI.play(RI, !0), sI._emit("seek", RI)
            };
            if (MI && !sI._webAudio) {
              var lI = function() {
                sI._playLock ? setTimeout(lI, 0) : OI()
              };
              setTimeout(lI, 0)
            } else OI()
          }
          return sI
        },
        playing: function(II) {
          var RI = this;
          if ("number" === typeof II) {
            var sI = RI._soundById(II);
            return !!sI && !sI.jA
          }
          for (var WI = 0; WI < RI._sounds.length; WI++)
            if (!RI._sounds[WI].jA) return !0;
          return !1
        },
        duration: function(II) {
          var RI = this,
            sI = RI._duration,
            WI = RI._soundById(II);
          return WI && (sI = RI._sprite[WI._sprite][1] / 1e3), sI
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var II = this, RI = II._sounds, sI = 0; sI < RI.length; sI++) RI[sI].jA || II.stop(RI[sI]._id), II._webAudio || (II._clearSound(RI[sI]._node), RI[sI]._node.removeEventListener("error", RI[sI]._errorFn, !1), RI[sI]._node.removeEventListener(TI._canPlayEvent, RI[sI]._loadFn, !1), RI[sI]._node.removeEventListener("ended", RI[sI]._endFn, !1), TI._releaseHtml5Audio(RI[sI]._node)), delete RI[sI]._node, II._clearTimer(RI[sI]._id);
          var WI = TI._howls.indexOf(II);
          WI >= 0 && TI._howls.splice(WI, 1);
          var QI = !0;
          for (sI = 0; sI < TI._howls.length; sI++)
            if (TI._howls[sI]._src === II._src || II._src.indexOf(TI._howls[sI]._src) >= 0) {
              QI = !1;
              break
            } return MI && QI && delete MI[II._src], TI.noAudio = !1, II._state = "unloaded", II._sounds = [], II = null, null
        },
        on: function(II, RI, sI, WI) {
          var QI = this["_on" + II];
          return "function" === typeof RI && QI.push(WI ? {
            id: sI,
            AA: RI,
            once: WI
          } : {
            id: sI,
            AA: RI
          }), this
        },
        off: function(II, RI, sI) {
          var WI = this,
            QI = WI["_on" + II],
            TI = 0;
          if ("number" === typeof RI && (sI = RI, RI = null), RI || sI)
            for (TI = 0; TI < QI.length; TI++) {
              var eI = sI === QI[TI].id;
              if (RI === QI[TI].AA && eI || !RI && eI) {
                QI.splice(TI, 1);
                break
              }
            } else if (II) WI["_on" + II] = [];
            else {
              var gI = Object.keys(WI);
              for (TI = 0; TI < gI.length; TI++) 0 === gI[TI].indexOf("_on") && Array.isArray(WI[gI[TI]]) && (WI[gI[TI]] = [])
            } return WI
        },
        once: function(II, RI, sI) {
          return this.on(II, RI, sI, 1), this
        },
        _emit: function(II, RI, sI) {
          for (var WI = this, QI = WI["_on" + II], TI = QI.length - 1; TI >= 0; TI--) QI[TI].id && QI[TI].id !== RI && "load" !== II || (setTimeout(function(II) {
            II.call(this, RI, sI)
          }.bind(WI, QI[TI].AA), 0), QI[TI].once && WI.off(II, QI[TI].AA, QI[TI].id));
          return WI._loadQueue(II), WI
        },
        _loadQueue: function(II) {
          var RI = this;
          if (RI._queue.length > 0) {
            var sI = RI._queue[0];
            sI.event === II && (RI._queue.shift(), RI._loadQueue()), II || sI.action()
          }
          return RI
        },
        _ended: function(II) {
          var RI = this,
            sI = II._sprite;
          if (!RI._webAudio && II._node && !II._node.paused && !II._node.ended && II._node.currentTime < II._stop) return setTimeout(RI._ended.bind(RI, II), 100), RI;
          var WI = !(!II._loop && !RI._sprite[sI][2]);
          if (RI._emit("end", II._id), !RI._webAudio && WI && RI.stop(II._id, !0).play(II._id), RI._webAudio && WI) {
            RI._emit("play", II._id), II._seek = II._start || 0, II._rateSeek = 0, II._playStart = TI.ctx.currentTime;
            var QI = 1e3 * (II._stop - II._start) / Math.abs(II._rate);
            RI._endTimers[II._id] = setTimeout(RI._ended.bind(RI, II), QI)
          }
          return RI._webAudio && !WI && (II.jA = !0, II._ended = !0, II._seek = II._start || 0, II._rateSeek = 0, RI._clearTimer(II._id), RI._cleanBuffer(II._node), TI._autoSuspend()), RI._webAudio || WI || RI.stop(II._id, !0), RI
        },
        _clearTimer: function(II) {
          var RI = this;
          if (RI._endTimers[II]) {
            if ("function" !== typeof RI._endTimers[II]) clearTimeout(RI._endTimers[II]);
            else {
              var sI = RI._soundById(II);
              sI && sI._node && sI._node.removeEventListener("ended", RI._endTimers[II], !1)
            }
            delete RI._endTimers[II]
          }
          return RI
        },
        _soundById: function(II) {
          for (var RI = this, sI = 0; sI < RI._sounds.length; sI++)
            if (II === RI._sounds[sI]._id) return RI._sounds[sI];
          return null
        },
        _inactiveSound: function() {
          var II = this;
          II._drain();
          for (var RI = 0; RI < II._sounds.length; RI++)
            if (II._sounds[RI]._ended) return II._sounds[RI].reset();
          return new gI(II)
        },
        _drain: function() {
          var II = this,
            RI = II._pool,
            sI = 0,
            WI = 0;
          if (!(II._sounds.length < RI)) {
            for (WI = 0; WI < II._sounds.length; WI++) II._sounds[WI]._ended && sI++;
            for (WI = II._sounds.length - 1; WI >= 0; WI--) {
              if (sI <= RI) return;
              II._sounds[WI]._ended && (II._webAudio && II._sounds[WI]._node && II._sounds[WI]._node.disconnect(0), II._sounds.splice(WI, 1), sI--)
            }
          }
        },
        _getSoundIds: function(II) {
          if ("undefined" === typeof II) {
            for (var RI = [], sI = 0; sI < this._sounds.length; sI++) RI.push(this._sounds[sI]._id);
            return RI
          }
          return [II]
        },
        _refreshBuffer: function(II) {
          return II._node.bufferSource = TI.ctx.createBufferSource(), II._node.bufferSource.buffer = MI[this._src], II._panner ? II._node.bufferSource.connect(II._panner) : II._node.bufferSource.connect(II._node), II._node.bufferSource.loop = II._loop, II._loop && (II._node.bufferSource.loopStart = II._start || 0, II._node.bufferSource.loopEnd = II._stop || 0), II._node.bufferSource.playbackRate.setValueAtTime(II._rate, TI.ctx.currentTime), this
        },
        _cleanBuffer: function(II) {
          var RI = TI._navigator && TI._navigator.vendor.indexOf("Apple") >= 0;
          if (TI._scratchBuffer && II.bufferSource && (II.bufferSource.onended = null, II.bufferSource.disconnect(0), RI)) try {
            II.bufferSource.buffer = TI._scratchBuffer
          } catch (sI) {}
          return II.bufferSource = null, this
        },
        _clearSound: function(II) {
          /MSIE |Trident\//.test(TI._navigator && TI._navigator.userAgent) || (II.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var gI = function(II) {
        this._parent = II, this.init()
      };
      gI.prototype = {
        init: function() {
          var II = this,
            RI = II._parent;
          return II._muted = RI._muted, II._loop = RI._loop, II._volume = RI._volume, II._rate = RI._rate, II._seek = 0, II.jA = !0, II._ended = !0, II._sprite = "__default", II._id = ++TI._counter, RI._sounds.push(II), II.create(), II
        },
        create: function() {
          var II = this,
            RI = II._parent,
            sI = TI._muted || II._muted || II._parent._muted ? 0 : II._volume;
          return RI._webAudio ? (II._node = "undefined" === typeof TI.ctx.createGain ? TI.ctx.createGainNode() : TI.ctx.createGain(), II._node.gain.setValueAtTime(sI, TI.ctx.currentTime), II._node.paused = !0, II._node.connect(TI.masterGain)) : TI.noAudio || (II._node = TI._obtainHtml5Audio(), II._errorFn = II._errorListener.bind(II), II._node.addEventListener("error", II._errorFn, !1), II._loadFn = II._loadListener.bind(II), II._node.addEventListener(TI._canPlayEvent, II._loadFn, !1), II._endFn = II._endListener.bind(II), II._node.addEventListener("ended", II._endFn, !1), II._node.src = RI._src, II._node.preload = !0 === RI._preload ? "auto" : RI._preload, II._node.volume = sI * TI.volume(), II._node.load()), II
        },
        reset: function() {
          var II = this,
            RI = II._parent;
          return II._muted = RI._muted, II._loop = RI._loop, II._volume = RI._volume, II._rate = RI._rate, II._seek = 0, II._rateSeek = 0, II.jA = !0, II._ended = !0, II._sprite = "__default", II._id = ++TI._counter, II
        },
        _errorListener: function() {
          var II = this;
          II._parent._emit("loaderror", II._id, II._node.error ? II._node.error.code : 0), II._node.removeEventListener("error", II._errorFn, !1)
        },
        _loadListener: function() {
          var II = this,
            RI = II._parent;
          RI._duration = Math.ceil(10 * II._node.duration) / 10, 0 === Object.keys(RI._sprite).length && (RI._sprite = {
            __default: [0, 1e3 * RI._duration]
          }), "loaded" !== RI._state && (RI._state = "loaded", RI._emit("load"), RI._loadQueue()), II._node.removeEventListener(TI._canPlayEvent, II._loadFn, !1)
        },
        _endListener: function() {
          var II = this,
            RI = II._parent;
          RI._duration === 1 / 0 && (RI._duration = Math.ceil(10 * II._node.duration) / 10, RI._sprite.__default[1] === 1 / 0 && (RI._sprite.__default[1] = 1e3 * RI._duration), RI._ended(II)), II._node.removeEventListener("ended", II._endFn, !1)
        }
      };
      var MI = {},
        OI = function(II) {
          var RI = II._src;
          if (MI[RI]) return II._duration = MI[RI].duration, void cI(II);
          if (/^data:[^;]+;base64,/.test(RI)) {
            for (var sI = atob(RI.split(",")[1]), WI = new Uint8Array(sI.length), QI = 0; QI < sI.length; ++QI) WI[QI] = sI.charCodeAt(QI);
            AI(WI.buffer, II)
          } else {
            var TI = new XMLHttpRequest;
            TI.open(II._xhr.method, RI, !0), TI.withCredentials = II._xhr.withCredentials, TI.responseType = "arraybuffer", II._xhr.headers && Object.keys(II._xhr.headers).forEach((function(RI) {
              TI.setRequestHeader(RI, II._xhr.headers[RI])
            })), TI.onload = function() {
              var RI = (TI.status + "")[0];
              "0" === RI || "2" === RI || "3" === RI ? AI(TI.response, II) : II._emit("loaderror", null, "Failed loading audio file with status: " + TI.status + ".")
            }, TI.onerror = function() {
              II._webAudio && (II._html5 = !0, II._webAudio = !1, II._sounds = [], delete MI[RI], II.load())
            }, lI(TI)
          }
        },
        lI = function(II) {
          try {
            II.send()
          } catch (RI) {
            II.onerror()
          }
        },
        AI = function(II, RI) {
          var sI = function() {
              RI._emit("loaderror", null, "Decoding audio data failed.")
            },
            WI = function(II) {
              II && RI._sounds.length > 0 ? (MI[RI._src] = II, cI(RI, II)) : sI()
            };
          "undefined" !== typeof Promise && 1 === TI.ctx.decodeAudioData.length ? TI.ctx.decodeAudioData(II).then(WI).catch(sI) : TI.ctx.decodeAudioData(II, WI, sI)
        },
        cI = function(II, RI) {
          RI && !II._duration && (II._duration = RI.duration), 0 === Object.keys(II._sprite).length && (II._sprite = {
            __default: [0, 1e3 * II._duration]
          }), "loaded" !== II._state && (II._state = "loaded", II._emit("load"), II._loadQueue())
        },
        zI = function() {
          if (TI.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? TI.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? TI.ctx = new webkitAudioContext : TI.usingWebAudio = !1
            } catch (QI) {
              TI.usingWebAudio = !1
            }
            TI.ctx || (TI.usingWebAudio = !1);
            var II = /iP(hone|od|ad)/.test(TI._navigator && TI._navigator.platform),
              RI = TI._navigator && TI._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              sI = RI ? parseInt(RI[1], 10) : null;
            if (II && sI && sI < 9) {
              var WI = /safari/.test(TI._navigator && TI._navigator.userAgent.toLowerCase());
              TI._navigator && !WI && (TI.usingWebAudio = !1)
            }
            TI.usingWebAudio && (TI.masterGain = "undefined" === typeof TI.ctx.createGain ? TI.ctx.createGainNode() : TI.ctx.createGain(), TI.masterGain.gain.setValueAtTime(TI._muted ? 0 : TI._volume, TI.ctx.currentTime), TI.masterGain.connect(TI.ctx.destination)), TI._setup()
          }
        };
      void 0 === (WI = function() {
        return {
          Howler: TI,
          Howl: eI
        }
      }.apply(RI, [])) || (II.exports = WI), RI.Howler = TI, RI.Howl = eI, "undefined" !== typeof sI.g ? (sI.g.HowlerGlobal = QI, sI.g.Howler = TI, sI.g.Howl = eI, sI.g.Sound = gI) : "undefined" !== typeof window && (window.HowlerGlobal = QI, window.Howler = TI, window.Howl = eI, window.Sound = gI)
    }(),
    function() {
      var II;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(II) {
        var RI = this;
        if (!RI.ctx || !RI.ctx.listener) return RI;
        for (var sI = RI._howls.length - 1; sI >= 0; sI--) RI._howls[sI].stereo(II);
        return RI
      }, HowlerGlobal.prototype.pos = function(II, RI, sI) {
        var WI = this;
        return WI.ctx && WI.ctx.listener ? (RI = "number" !== typeof RI ? WI._pos[1] : RI, sI = "number" !== typeof sI ? WI._pos[2] : sI, "number" !== typeof II ? WI._pos : (WI._pos = [II, RI, sI], "undefined" !== typeof WI.ctx.listener.positionX ? (WI.ctx.listener.positionX.setTargetAtTime(WI._pos[0], Howler.ctx.currentTime, .1), WI.ctx.listener.positionY.setTargetAtTime(WI._pos[1], Howler.ctx.currentTime, .1), WI.ctx.listener.positionZ.setTargetAtTime(WI._pos[2], Howler.ctx.currentTime, .1)) : WI.ctx.listener.setPosition(WI._pos[0], WI._pos[1], WI._pos[2]), WI)) : WI
      }, HowlerGlobal.prototype.orientation = function(II, RI, sI, WI, QI, TI) {
        var eI = this;
        if (!eI.ctx || !eI.ctx.listener) return eI;
        var gI = eI._orientation;
        return RI = "number" !== typeof RI ? gI[1] : RI, sI = "number" !== typeof sI ? gI[2] : sI, WI = "number" !== typeof WI ? gI[3] : WI, QI = "number" !== typeof QI ? gI[4] : QI, TI = "number" !== typeof TI ? gI[5] : TI, "number" !== typeof II ? gI : (eI._orientation = [II, RI, sI, WI, QI, TI], "undefined" !== typeof eI.ctx.listener.forwardX ? (eI.ctx.listener.forwardX.setTargetAtTime(II, Howler.ctx.currentTime, .1), eI.ctx.listener.forwardY.setTargetAtTime(RI, Howler.ctx.currentTime, .1), eI.ctx.listener.forwardZ.setTargetAtTime(sI, Howler.ctx.currentTime, .1), eI.ctx.listener.upX.setTargetAtTime(WI, Howler.ctx.currentTime, .1), eI.ctx.listener.upY.setTargetAtTime(QI, Howler.ctx.currentTime, .1), eI.ctx.listener.upZ.setTargetAtTime(TI, Howler.ctx.currentTime, .1)) : eI.ctx.listener.setOrientation(II, RI, sI, WI, QI, TI), eI)
      }, Howl.prototype.init = (II = Howl.prototype.init, function(RI) {
        var sI = this;
        return sI._orientation = RI.orientation || [1, 0, 0], sI._stereo = RI.stereo || null, sI._pos = RI.pos || null, sI._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof RI.coneInnerAngle ? RI.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof RI.coneOuterAngle ? RI.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof RI.coneOuterGain ? RI.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof RI.distanceModel ? RI.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof RI.maxDistance ? RI.maxDistance : 1e4,
          panningModel: "undefined" !== typeof RI.panningModel ? RI.panningModel : "HRTF",
          refDistance: "undefined" !== typeof RI.refDistance ? RI.refDistance : 1,
          rolloffFactor: "undefined" !== typeof RI.rolloffFactor ? RI.rolloffFactor : 1
        }, sI._onstereo = RI.onstereo ? [{
          AA: RI.onstereo
        }] : [], sI._onpos = RI.onpos ? [{
          AA: RI.onpos
        }] : [], sI._onorientation = RI.onorientation ? [{
          AA: RI.onorientation
        }] : [], II.call(this, RI)
      }), Howl.prototype.stereo = function(II, sI) {
        var WI = this;
        if (!WI._webAudio) return WI;
        if ("loaded" !== WI._state) return WI._queue.push({
          event: "stereo",
          action: function() {
            WI.stereo(II, sI)
          }
        }), WI;
        var QI = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof sI) {
          if ("number" !== typeof II) return WI._stereo;
          WI._stereo = II, WI._pos = [II, 0, 0]
        }
        for (var TI = WI._getSoundIds(sI), eI = 0; eI < TI.length; eI++) {
          var gI = WI._soundById(TI[eI]);
          if (gI) {
            if ("number" !== typeof II) return gI._stereo;
            gI._stereo = II, gI._pos = [II, 0, 0], gI._node && (gI._pannerAttr.panningModel = "equalpower", gI._panner && gI._panner.pan || RI(gI, QI), "spatial" === QI ? "undefined" !== typeof gI._panner.positionX ? (gI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime), gI._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), gI._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : gI._panner.setPosition(II, 0, 0) : gI._panner.pan.setValueAtTime(II, Howler.ctx.currentTime)), WI._emit("stereo", gI._id)
          }
        }
        return WI
      }, Howl.prototype.pos = function(II, sI, WI, QI) {
        var TI = this;
        if (!TI._webAudio) return TI;
        if ("loaded" !== TI._state) return TI._queue.push({
          event: "pos",
          action: function() {
            TI.pos(II, sI, WI, QI)
          }
        }), TI;
        if (sI = "number" !== typeof sI ? 0 : sI, WI = "number" !== typeof WI ? -.5 : WI, "undefined" === typeof QI) {
          if ("number" !== typeof II) return TI._pos;
          TI._pos = [II, sI, WI]
        }
        for (var eI = TI._getSoundIds(QI), gI = 0; gI < eI.length; gI++) {
          var MI = TI._soundById(eI[gI]);
          if (MI) {
            if ("number" !== typeof II) return MI._pos;
            MI._pos = [II, sI, WI], MI._node && (MI._panner && !MI._panner.pan || RI(MI, "spatial"), "undefined" !== typeof MI._panner.positionX ? (MI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime), MI._panner.positionY.setValueAtTime(sI, Howler.ctx.currentTime), MI._panner.positionZ.setValueAtTime(WI, Howler.ctx.currentTime)) : MI._panner.setPosition(II, sI, WI)), TI._emit("pos", MI._id)
          }
        }
        return TI
      }, Howl.prototype.orientation = function(II, sI, WI, QI) {
        var TI = this;
        if (!TI._webAudio) return TI;
        if ("loaded" !== TI._state) return TI._queue.push({
          event: "orientation",
          action: function() {
            TI.orientation(II, sI, WI, QI)
          }
        }), TI;
        if (sI = "number" !== typeof sI ? TI._orientation[1] : sI, WI = "number" !== typeof WI ? TI._orientation[2] : WI, "undefined" === typeof QI) {
          if ("number" !== typeof II) return TI._orientation;
          TI._orientation = [II, sI, WI]
        }
        for (var eI = TI._getSoundIds(QI), gI = 0; gI < eI.length; gI++) {
          var MI = TI._soundById(eI[gI]);
          if (MI) {
            if ("number" !== typeof II) return MI._orientation;
            MI._orientation = [II, sI, WI], MI._node && (MI._panner || (MI._pos || (MI._pos = TI._pos || [0, 0, -.5]), RI(MI, "spatial")), "undefined" !== typeof MI._panner.orientationX ? (MI._panner.orientationX.setValueAtTime(II, Howler.ctx.currentTime), MI._panner.orientationY.setValueAtTime(sI, Howler.ctx.currentTime), MI._panner.orientationZ.setValueAtTime(WI, Howler.ctx.currentTime)) : MI._panner.setOrientation(II, sI, WI)), TI._emit("orientation", MI._id)
          }
        }
        return TI
      }, Howl.prototype.pannerAttr = function() {
        var II, sI, WI, QI = this,
          TI = arguments;
        if (!QI._webAudio) return QI;
        if (0 === TI.length) return QI._pannerAttr;
        if (1 === TI.length) {
          if ("object" !== typeof TI[0]) return (WI = QI._soundById(parseInt(TI[0], 10))) ? WI._pannerAttr : QI._pannerAttr;
          II = TI[0], "undefined" === typeof sI && (II.pannerAttr || (II.pannerAttr = {
            coneInnerAngle: II.coneInnerAngle,
            coneOuterAngle: II.coneOuterAngle,
            coneOuterGain: II.coneOuterGain,
            distanceModel: II.distanceModel,
            maxDistance: II.maxDistance,
            refDistance: II.refDistance,
            rolloffFactor: II.rolloffFactor,
            panningModel: II.panningModel
          }), QI._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof II.pannerAttr.coneInnerAngle ? II.pannerAttr.coneInnerAngle : QI._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof II.pannerAttr.coneOuterAngle ? II.pannerAttr.coneOuterAngle : QI._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof II.pannerAttr.coneOuterGain ? II.pannerAttr.coneOuterGain : QI._coneOuterGain,
            distanceModel: "undefined" !== typeof II.pannerAttr.distanceModel ? II.pannerAttr.distanceModel : QI._distanceModel,
            maxDistance: "undefined" !== typeof II.pannerAttr.maxDistance ? II.pannerAttr.maxDistance : QI._maxDistance,
            refDistance: "undefined" !== typeof II.pannerAttr.refDistance ? II.pannerAttr.refDistance : QI._refDistance,
            rolloffFactor: "undefined" !== typeof II.pannerAttr.rolloffFactor ? II.pannerAttr.rolloffFactor : QI._rolloffFactor,
            panningModel: "undefined" !== typeof II.pannerAttr.panningModel ? II.pannerAttr.panningModel : QI._panningModel
          })
        } else 2 === TI.length && (II = TI[0], sI = parseInt(TI[1], 10));
        for (var eI = QI._getSoundIds(sI), gI = 0; gI < eI.length; gI++)
          if (WI = QI._soundById(eI[gI])) {
            var MI = WI._pannerAttr;
            MI = {
              coneInnerAngle: "undefined" !== typeof II.coneInnerAngle ? II.coneInnerAngle : MI.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof II.coneOuterAngle ? II.coneOuterAngle : MI.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof II.coneOuterGain ? II.coneOuterGain : MI.coneOuterGain,
              distanceModel: "undefined" !== typeof II.distanceModel ? II.distanceModel : MI.distanceModel,
              maxDistance: "undefined" !== typeof II.maxDistance ? II.maxDistance : MI.maxDistance,
              refDistance: "undefined" !== typeof II.refDistance ? II.refDistance : MI.refDistance,
              rolloffFactor: "undefined" !== typeof II.rolloffFactor ? II.rolloffFactor : MI.rolloffFactor,
              panningModel: "undefined" !== typeof II.panningModel ? II.panningModel : MI.panningModel
            };
            var OI = WI._panner;
            OI ? (OI.coneInnerAngle = MI.coneInnerAngle, OI.coneOuterAngle = MI.coneOuterAngle, OI.coneOuterGain = MI.coneOuterGain, OI.distanceModel = MI.distanceModel, OI.maxDistance = MI.maxDistance, OI.refDistance = MI.refDistance, OI.rolloffFactor = MI.rolloffFactor, OI.panningModel = MI.panningModel) : (WI._pos || (WI._pos = QI._pos || [0, 0, -.5]), RI(WI, "spatial"))
          } return QI
      }, Sound.prototype.init = function(II) {
        return function() {
          var RI = this,
            sI = RI._parent;
          RI._orientation = sI._orientation, RI._stereo = sI._stereo, RI._pos = sI._pos, RI._pannerAttr = sI._pannerAttr, II.call(this), RI._stereo ? sI.stereo(RI._stereo) : RI._pos && sI.pos(RI._pos[0], RI._pos[1], RI._pos[2], RI._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(II) {
        return function() {
          var RI = this,
            sI = RI._parent;
          return RI._orientation = sI._orientation, RI._stereo = sI._stereo, RI._pos = sI._pos, RI._pannerAttr = sI._pannerAttr, RI._stereo ? sI.stereo(RI._stereo) : RI._pos ? sI.pos(RI._pos[0], RI._pos[1], RI._pos[2], RI._id) : RI._panner && (RI._panner.disconnect(0), RI._panner = void 0, sI._refreshBuffer(RI)), II.call(this)
        }
      }(Sound.prototype.reset);
      var RI = function(II, RI) {
        "spatial" === (RI = RI || "spatial") ? (II._panner = Howler.ctx.createPanner(), II._panner.coneInnerAngle = II._pannerAttr.coneInnerAngle, II._panner.coneOuterAngle = II._pannerAttr.coneOuterAngle, II._panner.coneOuterGain = II._pannerAttr.coneOuterGain, II._panner.distanceModel = II._pannerAttr.distanceModel, II._panner.maxDistance = II._pannerAttr.maxDistance, II._panner.refDistance = II._pannerAttr.refDistance, II._panner.rolloffFactor = II._pannerAttr.rolloffFactor, II._panner.panningModel = II._pannerAttr.panningModel, "undefined" !== typeof II._panner.positionX ? (II._panner.positionX.setValueAtTime(II._pos[0], Howler.ctx.currentTime), II._panner.positionY.setValueAtTime(II._pos[1], Howler.ctx.currentTime), II._panner.positionZ.setValueAtTime(II._pos[2], Howler.ctx.currentTime)) : II._panner.setPosition(II._pos[0], II._pos[1], II._pos[2]), "undefined" !== typeof II._panner.orientationX ? (II._panner.orientationX.setValueAtTime(II._orientation[0], Howler.ctx.currentTime), II._panner.orientationY.setValueAtTime(II._orientation[1], Howler.ctx.currentTime), II._panner.orientationZ.setValueAtTime(II._orientation[2], Howler.ctx.currentTime)) : II._panner.setOrientation(II._orientation[0], II._orientation[1], II._orientation[2])) : (II._panner = Howler.ctx.createStereoPanner(), II._panner.pan.setValueAtTime(II._stereo, Howler.ctx.currentTime)), II._panner.connect(II._node), II.jA || II._parent.pause(II._id, !0).play(II._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);