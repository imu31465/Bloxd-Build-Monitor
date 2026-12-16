/*! For license information please see kqlyxh.137.0e5cdd36.chunk.js.LICENSE.txt */
export const id = 137;
export const ids = [137];
export const modules = {
  7931: (II, JI, iI) => {
    var pI;
    ! function() {
      var rI = function() {
        this.init()
      };
      rI.prototype = {
        init: function() {
          var II = this || mI;
          return II._counter = 1e3, II._html5AudioPool = [], II.html5PoolSize = 10, II._codecs = {}, II._howls = [], II._muted = !1, II._volume = 1, II._canPlayEvent = "canplaythrough", II._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, II.masterGain = null, II.noAudio = !1, II.usingWebAudio = !0, II.autoSuspend = !0, II.ctx = null, II.autoUnlock = !0, II._setup(), II
        },
        volume: function(II) {
          var JI = this || mI;
          if (II = parseFloat(II), JI.ctx || eI(), "undefined" !== typeof II && II >= 0 && II <= 1) {
            if (JI._volume = II, JI._muted) return JI;
            JI.usingWebAudio && JI.masterGain.gain.setValueAtTime(II, mI.ctx.currentTime);
            for (var iI = 0; iI < JI._howls.length; iI++)
              if (!JI._howls[iI]._webAudio)
                for (var pI = JI._howls[iI]._getSoundIds(), rI = 0; rI < pI.length; rI++) {
                  var EI = JI._howls[iI]._soundById(pI[rI]);
                  EI && EI._node && (EI._node.volume = EI._volume * II)
                }
            return JI
          }
          return JI._volume
        },
        mute: function(II) {
          var JI = this || mI;
          JI.ctx || eI(), JI._muted = II, JI.usingWebAudio && JI.masterGain.gain.setValueAtTime(II ? 0 : JI._volume, mI.ctx.currentTime);
          for (var iI = 0; iI < JI._howls.length; iI++)
            if (!JI._howls[iI]._webAudio)
              for (var pI = JI._howls[iI]._getSoundIds(), rI = 0; rI < pI.length; rI++) {
                var EI = JI._howls[iI]._soundById(pI[rI]);
                EI && EI._node && (EI._node.muted = !!II || EI._muted)
              }
          return JI
        },
        stop: function() {
          for (var II = this || mI, JI = 0; JI < II._howls.length; JI++) II._howls[JI].stop();
          return II
        },
        unload: function() {
          for (var II = this || mI, JI = II._howls.length - 1; JI >= 0; JI--) II._howls[JI].unload();
          return II.usingWebAudio && II.ctx && "undefined" !== typeof II.ctx.close && (II.ctx.close(), II.ctx = null, eI()), II
        },
        codecs: function(II) {
          return (this || mI)._codecs[II.replace(/^x-/, "")]
        },
        _setup: function() {
          var II = this || mI;
          if (II.state = II.ctx && II.ctx.state || "suspended", II._autoSuspend(), !II.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (II._canPlayEvent = "canplay")
            } catch (JI) {
              II.noAudio = !0
            } else II.noAudio = !0;
          try {
            (new Audio).muted && (II.noAudio = !0)
          } catch (JI) {}
          return II.noAudio || II._setupCodecs(), II
        },
        _setupCodecs: function() {
          var II = this || mI,
            JI = null;
          try {
            JI = "undefined" !== typeof Audio ? new Audio : null
          } catch (uI) {
            return II
          }
          if (!JI || "function" !== typeof JI.canPlayType) return II;
          var iI = JI.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            pI = II._navigator ? II._navigator.userAgent : "",
            rI = pI.match(/OPR\/([0-6].)/g),
            EI = rI && parseInt(rI[0].split("/")[1], 10) < 33,
            gI = -1 !== pI.indexOf("Safari") && -1 === pI.indexOf("Chrome"),
            wI = pI.match(/Version\/(.*?) /),
            MI = gI && wI && parseInt(wI[1], 10) < 15;
          return II._codecs = {
            mp3: !(EI || !iI && !JI.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!iI,
            opus: !!JI.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!JI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!JI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(JI.canPlayType('audio/wav; codecs="1"') || JI.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!JI.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!JI.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(JI.canPlayType("audio/x-m4a;") || JI.canPlayType("audio/m4a;") || JI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(JI.canPlayType("audio/x-m4b;") || JI.canPlayType("audio/m4b;") || JI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(JI.canPlayType("audio/x-mp4;") || JI.canPlayType("audio/mp4;") || JI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(MI || !JI.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(MI || !JI.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!JI.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(JI.canPlayType("audio/x-flac;") || JI.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, II
        },
        _unlockAudio: function() {
          var II = this || mI;
          if (!II._audioUnlocked && II.ctx) {
            II._audioUnlocked = !1, II.autoUnlock = !1, II._mobileUnloaded || 44100 === II.ctx.sampleRate || (II._mobileUnloaded = !0, II.unload()), II._scratchBuffer = II.ctx.createBuffer(1, 1, 22050);
            var JI = function(iI) {
              for (; II._html5AudioPool.length < II.html5PoolSize;) try {
                var pI = new Audio;
                pI._unlocked = !0, II._releaseHtml5Audio(pI)
              } catch (iI) {
                II.noAudio = !0;
                break
              }
              for (var rI = 0; rI < II._howls.length; rI++)
                if (!II._howls[rI]._webAudio)
                  for (var mI = II._howls[rI]._getSoundIds(), EI = 0; EI < mI.length; EI++) {
                    var gI = II._howls[rI]._soundById(mI[EI]);
                    gI && gI._node && !gI._node._unlocked && (gI._node._unlocked = !0, gI._node.load())
                  }
              II._autoResume();
              var wI = II.ctx.createBufferSource();
              wI.buffer = II._scratchBuffer, wI.connect(II.ctx.destination), "undefined" === typeof wI.start ? wI.noteOn(0) : wI.start(0), "function" === typeof II.ctx.resume && II.ctx.resume(), wI.onended = function() {
                wI.disconnect(0), II._audioUnlocked = !0, document.removeEventListener("touchstart", JI, !0), document.removeEventListener("touchend", JI, !0), document.removeEventListener("click", JI, !0), document.removeEventListener("keydown", JI, !0);
                for (var iI = 0; iI < II._howls.length; iI++) II._howls[iI]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", JI, !0), document.addEventListener("touchend", JI, !0), document.addEventListener("click", JI, !0), document.addEventListener("keydown", JI, !0), II
          }
        },
        _obtainHtml5Audio: function() {
          var II = this || mI;
          if (II._html5AudioPool.length) return II._html5AudioPool.pop();
          var JI = (new Audio).play();
          return JI && "undefined" !== typeof Promise && (JI instanceof Promise || "function" === typeof JI.then) && JI.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(II) {
          var JI = this || mI;
          return II._unlocked && JI._html5AudioPool.push(II), JI
        },
        _autoSuspend: function() {
          var II = this;
          if (II.autoSuspend && II.ctx && "undefined" !== typeof II.ctx.suspend && mI.usingWebAudio) {
            for (var JI = 0; JI < II._howls.length; JI++)
              if (II._howls[JI]._webAudio)
                for (var iI = 0; iI < II._howls[JI]._sounds.length; iI++)
                  if (!II._howls[JI]._sounds[iI].Sx) return II;
            return II._suspendTimer && clearTimeout(II._suspendTimer), II._suspendTimer = setTimeout((function() {
              if (II.autoSuspend) {
                II._suspendTimer = null, II.state = "suspending";
                var JI = function() {
                  II.state = "suspended", II._resumeAfterSuspend && (delete II._resumeAfterSuspend, II._autoResume())
                };
                II.ctx.suspend().then(JI, JI)
              }
            }), 3e4), II
          }
        },
        _autoResume: function() {
          var II = this;
          if (II.ctx && "undefined" !== typeof II.ctx.resume && mI.usingWebAudio) return "running" === II.state && "interrupted" !== II.ctx.state && II._suspendTimer ? (clearTimeout(II._suspendTimer), II._suspendTimer = null) : "suspended" === II.state || "running" === II.state && "interrupted" === II.ctx.state ? (II.ctx.resume().then((function() {
            II.state = "running";
            for (var JI = 0; JI < II._howls.length; JI++) II._howls[JI]._emit("resume")
          })), II._suspendTimer && (clearTimeout(II._suspendTimer), II._suspendTimer = null)) : "suspending" === II.state && (II._resumeAfterSuspend = !0), II
        }
      };
      var mI = new rI,
        EI = function(II) {
          II.src && 0 !== II.src.length ? this.init(II) : console.error("An array of source files must be passed with any new Howl.")
        };
      EI.prototype = {
        init: function(II) {
          var JI = this;
          return mI.ctx || eI(), JI._autoplay = II.autoplay || !1, JI._format = "string" !== typeof II.format ? II.format : [II.format], JI._html5 = II.html5 || !1, JI._muted = II.mute || !1, JI._loop = II.loop || !1, JI._pool = II.pool || 5, JI._preload = "boolean" !== typeof II.preload && "metadata" !== II.preload || II.preload, JI._rate = II.rate || 1, JI._sprite = II.sprite || {}, JI._src = "string" !== typeof II.src ? II.src : [II.src], JI._volume = void 0 !== II.volume ? II.volume : 1, JI._xhr = {
            method: II.xhr && II.xhr.method ? II.xhr.method : "GET",
            headers: II.xhr && II.xhr.headers ? II.xhr.headers : null,
            withCredentials: !(!II.xhr || !II.xhr.withCredentials) && II.xhr.withCredentials
          }, JI._duration = 0, JI._state = "unloaded", JI._sounds = [], JI._endTimers = {}, JI._queue = [], JI._playLock = !1, JI._onend = II.onend ? [{
            Hx: II.onend
          }] : [], JI._onfade = II.onfade ? [{
            Hx: II.onfade
          }] : [], JI._onload = II.onload ? [{
            Hx: II.onload
          }] : [], JI._onloaderror = II.onloaderror ? [{
            Hx: II.onloaderror
          }] : [], JI._onplayerror = II.onplayerror ? [{
            Hx: II.onplayerror
          }] : [], JI._onpause = II.onpause ? [{
            Hx: II.onpause
          }] : [], JI._onplay = II.onplay ? [{
            Hx: II.onplay
          }] : [], JI._onstop = II.onstop ? [{
            Hx: II.onstop
          }] : [], JI._onmute = II.onmute ? [{
            Hx: II.onmute
          }] : [], JI._onvolume = II.onvolume ? [{
            Hx: II.onvolume
          }] : [], JI._onrate = II.onrate ? [{
            Hx: II.onrate
          }] : [], JI._onseek = II.onseek ? [{
            Hx: II.onseek
          }] : [], JI._onunlock = II.onunlock ? [{
            Hx: II.onunlock
          }] : [], JI._onresume = [], JI._webAudio = mI.usingWebAudio && !JI._html5, "undefined" !== typeof mI.ctx && mI.ctx && mI.autoUnlock && mI._unlockAudio(), mI._howls.push(JI), JI._autoplay && JI._queue.push({
            event: "play",
            action: function() {
              JI.play()
            }
          }), JI._preload && "none" !== JI._preload && JI.load(), JI
        },
        load: function() {
          var II = this,
            JI = null;
          if (mI.noAudio) II._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof II._src && (II._src = [II._src]);
            for (var iI = 0; iI < II._src.length; iI++) {
              var pI, rI;
              if (II._format && II._format[iI]) pI = II._format[iI];
              else {
                if ("string" !== typeof(rI = II._src[iI])) {
                  II._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(pI = /^data:audio\/([^;,]+);/i.exec(rI)) || (pI = /\.([^.]+)$/.exec(rI.split("?", 1)[0])), pI && (pI = pI[1].toLowerCase())
              }
              if (pI || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), pI && mI.codecs(pI)) {
                JI = II._src[iI];
                break
              }
            }
            if (JI) return II._src = JI, II._state = "loading", "https:" === window.location.protocol && "http:" === JI.slice(0, 5) && (II._html5 = !0, II._webAudio = !1), new gI(II), II._webAudio && MI(II), II;
            II._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(II, JI) {
          var iI = this,
            pI = null;
          if ("number" === typeof II) pI = II, II = null;
          else {
            if ("string" === typeof II && "loaded" === iI._state && !iI._sprite[II]) return null;
            if ("undefined" === typeof II && (II = "__default", !iI._playLock)) {
              for (var rI = 0, EI = 0; EI < iI._sounds.length; EI++) iI._sounds[EI].Sx && !iI._sounds[EI]._ended && (rI++, pI = iI._sounds[EI]._id);
              1 === rI ? II = null : pI = null
            }
          }
          var gI = pI ? iI._soundById(pI) : iI._inactiveSound();
          if (!gI) return null;
          if (pI && !II && (II = gI._sprite || "__default"), "loaded" !== iI._state) {
            gI._sprite = II, gI._ended = !1;
            var wI = gI._id;
            return iI._queue.push({
              event: "play",
              action: function() {
                iI.play(wI)
              }
            }), wI
          }
          if (pI && !gI.Sx) return JI || iI._loadQueue("play"), gI._id;
          iI._webAudio && mI._autoResume();
          var MI = Math.max(0, gI._seek > 0 ? gI._seek : iI._sprite[II][0] / 1e3),
            uI = Math.max(0, (iI._sprite[II][0] + iI._sprite[II][1]) / 1e3 - MI),
            xI = 1e3 * uI / Math.abs(gI._rate),
            kI = iI._sprite[II][0] / 1e3,
            eI = (iI._sprite[II][0] + iI._sprite[II][1]) / 1e3;
          gI._sprite = II, gI._ended = !1;
          var PI = function() {
            gI.Sx = !1, gI._seek = MI, gI._start = kI, gI._stop = eI, gI._loop = !(!gI._loop && !iI._sprite[II][2])
          };
          if (!(MI >= eI)) {
            var DI = gI._node;
            if (iI._webAudio) {
              var LI = function() {
                iI._playLock = !1, PI(), iI._refreshBuffer(gI);
                var II = gI._muted || iI._muted ? 0 : gI._volume;
                DI.gain.setValueAtTime(II, mI.ctx.currentTime), gI._playStart = mI.ctx.currentTime, "undefined" === typeof DI.bufferSource.start ? gI._loop ? DI.bufferSource.noteGrainOn(0, MI, 86400) : DI.bufferSource.noteGrainOn(0, MI, uI) : gI._loop ? DI.bufferSource.start(0, MI, 86400) : DI.bufferSource.start(0, MI, uI), xI !== 1 / 0 && (iI._endTimers[gI._id] = setTimeout(iI._ended.bind(iI, gI), xI)), JI || setTimeout((function() {
                  iI._emit("play", gI._id), iI._loadQueue()
                }), 0)
              };
              "running" === mI.state && "interrupted" !== mI.ctx.state ? LI() : (iI._playLock = !0, iI.once("resume", LI), iI._clearTimer(gI._id))
            } else {
              var XI = function() {
                DI.currentTime = MI, DI.muted = gI._muted || iI._muted || mI._muted || DI.muted, DI.volume = gI._volume * mI.volume(), DI.playbackRate = gI._rate;
                try {
                  var pI = DI.play();
                  if (pI && "undefined" !== typeof Promise && (pI instanceof Promise || "function" === typeof pI.then) ? (iI._playLock = !0, PI(), pI.then((function() {
                      iI._playLock = !1, DI._unlocked = !0, JI ? iI._loadQueue() : iI._emit("play", gI._id)
                    })).catch((function() {
                      iI._playLock = !1, iI._emit("playerror", gI._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), gI._ended = !0, gI.Sx = !0
                    }))) : JI || (iI._playLock = !1, PI(), iI._emit("play", gI._id)), DI.playbackRate = gI._rate, DI.paused) return void iI._emit("playerror", gI._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== II || gI._loop ? iI._endTimers[gI._id] = setTimeout(iI._ended.bind(iI, gI), xI) : (iI._endTimers[gI._id] = function() {
                    iI._ended(gI), DI.removeEventListener("ended", iI._endTimers[gI._id], !1)
                  }, DI.addEventListener("ended", iI._endTimers[gI._id], !1))
                } catch (rI) {
                  iI._emit("playerror", gI._id, rI)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === DI.src && (DI.src = iI._src, DI.load());
              var HI = window && window.ejecta || !DI.readyState && mI._navigator.isCocoonJS;
              if (DI.readyState >= 3 || HI) XI();
              else {
                iI._playLock = !0, iI._state = "loading";
                var qI = function() {
                  iI._state = "loaded", XI(), DI.removeEventListener(mI._canPlayEvent, qI, !1)
                };
                DI.addEventListener(mI._canPlayEvent, qI, !1), iI._clearTimer(gI._id)
              }
            }
            return gI._id
          }
          iI._ended(gI)
        },
        pause: function(II) {
          var JI = this;
          if ("loaded" !== JI._state || JI._playLock) return JI._queue.push({
            event: "pause",
            action: function() {
              JI.pause(II)
            }
          }), JI;
          for (var iI = JI._getSoundIds(II), pI = 0; pI < iI.length; pI++) {
            JI._clearTimer(iI[pI]);
            var rI = JI._soundById(iI[pI]);
            if (rI && !rI.Sx && (rI._seek = JI.seek(iI[pI]), rI._rateSeek = 0, rI.Sx = !0, JI._stopFade(iI[pI]), rI._node))
              if (JI._webAudio) {
                if (!rI._node.bufferSource) continue;
                "undefined" === typeof rI._node.bufferSource.stop ? rI._node.bufferSource.noteOff(0) : rI._node.bufferSource.stop(0), JI._cleanBuffer(rI._node)
              } else isNaN(rI._node.duration) && rI._node.duration !== 1 / 0 || rI._node.pause();
            arguments[1] || JI._emit("pause", rI ? rI._id : null)
          }
          return JI
        },
        stop: function(II, JI) {
          var iI = this;
          if ("loaded" !== iI._state || iI._playLock) return iI._queue.push({
            event: "stop",
            action: function() {
              iI.stop(II)
            }
          }), iI;
          for (var pI = iI._getSoundIds(II), rI = 0; rI < pI.length; rI++) {
            iI._clearTimer(pI[rI]);
            var mI = iI._soundById(pI[rI]);
            mI && (mI._seek = mI._start || 0, mI._rateSeek = 0, mI.Sx = !0, mI._ended = !0, iI._stopFade(pI[rI]), mI._node && (iI._webAudio ? mI._node.bufferSource && ("undefined" === typeof mI._node.bufferSource.stop ? mI._node.bufferSource.noteOff(0) : mI._node.bufferSource.stop(0), iI._cleanBuffer(mI._node)) : isNaN(mI._node.duration) && mI._node.duration !== 1 / 0 || (mI._node.currentTime = mI._start || 0, mI._node.pause(), mI._node.duration === 1 / 0 && iI._clearSound(mI._node))), JI || iI._emit("stop", mI._id))
          }
          return iI
        },
        mute: function(II, JI) {
          var iI = this;
          if ("loaded" !== iI._state || iI._playLock) return iI._queue.push({
            event: "mute",
            action: function() {
              iI.mute(II, JI)
            }
          }), iI;
          if ("undefined" === typeof JI) {
            if ("boolean" !== typeof II) return iI._muted;
            iI._muted = II
          }
          for (var pI = iI._getSoundIds(JI), rI = 0; rI < pI.length; rI++) {
            var EI = iI._soundById(pI[rI]);
            EI && (EI._muted = II, EI._interval && iI._stopFade(EI._id), iI._webAudio && EI._node ? EI._node.gain.setValueAtTime(II ? 0 : EI._volume, mI.ctx.currentTime) : EI._node && (EI._node.muted = !!mI._muted || II), iI._emit("mute", EI._id))
          }
          return iI
        },
        volume: function() {
          var II, JI, iI, pI = this,
            rI = arguments;
          if (0 === rI.length) return pI._volume;
          if (1 === rI.length || 2 === rI.length && "undefined" === typeof rI[1] ? pI._getSoundIds().indexOf(rI[0]) >= 0 ? JI = parseInt(rI[0], 10) : II = parseFloat(rI[0]) : rI.length >= 2 && (II = parseFloat(rI[0]), JI = parseInt(rI[1], 10)), !("undefined" !== typeof II && II >= 0 && II <= 1)) return (iI = JI ? pI._soundById(JI) : pI._sounds[0]) ? iI._volume : 0;
          if ("loaded" !== pI._state || pI._playLock) return pI._queue.push({
            event: "volume",
            action: function() {
              pI.volume.apply(pI, rI)
            }
          }), pI;
          "undefined" === typeof JI && (pI._volume = II), JI = pI._getSoundIds(JI);
          for (var EI = 0; EI < JI.length; EI++)(iI = pI._soundById(JI[EI])) && (iI._volume = II, rI[2] || pI._stopFade(JI[EI]), pI._webAudio && iI._node && !iI._muted ? iI._node.gain.setValueAtTime(II, mI.ctx.currentTime) : iI._node && !iI._muted && (iI._node.volume = II * mI.volume()), pI._emit("volume", iI._id));
          return pI
        },
        fade: function(II, JI, iI, pI) {
          var rI = this;
          if ("loaded" !== rI._state || rI._playLock) return rI._queue.push({
            event: "fade",
            action: function() {
              rI.fade(II, JI, iI, pI)
            }
          }), rI;
          II = Math.min(Math.max(0, parseFloat(II)), 1), JI = Math.min(Math.max(0, parseFloat(JI)), 1), iI = parseFloat(iI), rI.volume(II, pI);
          for (var EI = rI._getSoundIds(pI), gI = 0; gI < EI.length; gI++) {
            var wI = rI._soundById(EI[gI]);
            if (wI) {
              if (pI || rI._stopFade(EI[gI]), rI._webAudio && !wI._muted) {
                var MI = mI.ctx.currentTime,
                  uI = MI + iI / 1e3;
                wI._volume = II, wI._node.gain.setValueAtTime(II, MI), wI._node.gain.linearRampToValueAtTime(JI, uI)
              }
              rI._startFadeInterval(wI, II, JI, iI, EI[gI], "undefined" === typeof pI)
            }
          }
          return rI
        },
        _startFadeInterval: function(II, JI, iI, pI, rI, mI) {
          var EI = this,
            gI = JI,
            wI = iI - JI,
            MI = Math.abs(wI / .01),
            uI = Math.max(4, MI > 0 ? pI / MI : pI),
            xI = Date.now();
          II._fadeTo = iI, II._interval = setInterval((function() {
            var rI = (Date.now() - xI) / pI;
            xI = Date.now(), gI += wI * rI, gI = Math.round(100 * gI) / 100, gI = wI < 0 ? Math.max(iI, gI) : Math.min(iI, gI), EI._webAudio ? II._volume = gI : EI.volume(gI, II._id, !0), mI && (EI._volume = gI), (iI < JI && gI <= iI || iI > JI && gI >= iI) && (clearInterval(II._interval), II._interval = null, II._fadeTo = null, EI.volume(iI, II._id), EI._emit("fade", II._id))
          }), uI)
        },
        _stopFade: function(II) {
          var JI = this,
            iI = JI._soundById(II);
          return iI && iI._interval && (JI._webAudio && iI._node.gain.cancelScheduledValues(mI.ctx.currentTime), clearInterval(iI._interval), iI._interval = null, JI.volume(iI._fadeTo, II), iI._fadeTo = null, JI._emit("fade", II)), JI
        },
        loop: function() {
          var II, JI, iI, pI = this,
            rI = arguments;
          if (0 === rI.length) return pI._loop;
          if (1 === rI.length) {
            if ("boolean" !== typeof rI[0]) return !!(iI = pI._soundById(parseInt(rI[0], 10))) && iI._loop;
            II = rI[0], pI._loop = II
          } else 2 === rI.length && (II = rI[0], JI = parseInt(rI[1], 10));
          for (var mI = pI._getSoundIds(JI), EI = 0; EI < mI.length; EI++)(iI = pI._soundById(mI[EI])) && (iI._loop = II, pI._webAudio && iI._node && iI._node.bufferSource && (iI._node.bufferSource.loop = II, II && (iI._node.bufferSource.loopStart = iI._start || 0, iI._node.bufferSource.loopEnd = iI._stop, pI.playing(mI[EI]) && (pI.pause(mI[EI], !0), pI.play(mI[EI], !0)))));
          return pI
        },
        rate: function() {
          var II, JI, iI, pI = this,
            rI = arguments;
          if (0 === rI.length) JI = pI._sounds[0]._id;
          else if (1 === rI.length) {
            pI._getSoundIds().indexOf(rI[0]) >= 0 ? JI = parseInt(rI[0], 10) : II = parseFloat(rI[0])
          } else 2 === rI.length && (II = parseFloat(rI[0]), JI = parseInt(rI[1], 10));
          if ("number" !== typeof II) return (iI = pI._soundById(JI)) ? iI._rate : pI._rate;
          if ("loaded" !== pI._state || pI._playLock) return pI._queue.push({
            event: "rate",
            action: function() {
              pI.rate.apply(pI, rI)
            }
          }), pI;
          "undefined" === typeof JI && (pI._rate = II), JI = pI._getSoundIds(JI);
          for (var EI = 0; EI < JI.length; EI++)
            if (iI = pI._soundById(JI[EI])) {
              pI.playing(JI[EI]) && (iI._rateSeek = pI.seek(JI[EI]), iI._playStart = pI._webAudio ? mI.ctx.currentTime : iI._playStart), iI._rate = II, pI._webAudio && iI._node && iI._node.bufferSource ? iI._node.bufferSource.playbackRate.setValueAtTime(II, mI.ctx.currentTime) : iI._node && (iI._node.playbackRate = II);
              var gI = pI.seek(JI[EI]),
                wI = 1e3 * ((pI._sprite[iI._sprite][0] + pI._sprite[iI._sprite][1]) / 1e3 - gI) / Math.abs(iI._rate);
              !pI._endTimers[JI[EI]] && iI.Sx || (pI._clearTimer(JI[EI]), pI._endTimers[JI[EI]] = setTimeout(pI._ended.bind(pI, iI), wI)), pI._emit("rate", iI._id)
            } return pI
        },
        seek: function() {
          var II, JI, iI = this,
            pI = arguments;
          if (0 === pI.length) iI._sounds.length && (JI = iI._sounds[0]._id);
          else if (1 === pI.length) {
            iI._getSoundIds().indexOf(pI[0]) >= 0 ? JI = parseInt(pI[0], 10) : iI._sounds.length && (JI = iI._sounds[0]._id, II = parseFloat(pI[0]))
          } else 2 === pI.length && (II = parseFloat(pI[0]), JI = parseInt(pI[1], 10));
          if ("undefined" === typeof JI) return 0;
          if ("number" === typeof II && ("loaded" !== iI._state || iI._playLock)) return iI._queue.push({
            event: "seek",
            action: function() {
              iI.seek.apply(iI, pI)
            }
          }), iI;
          var rI = iI._soundById(JI);
          if (rI) {
            if (!("number" === typeof II && II >= 0)) {
              if (iI._webAudio) {
                var EI = iI.playing(JI) ? mI.ctx.currentTime - rI._playStart : 0,
                  gI = rI._rateSeek ? rI._rateSeek - rI._seek : 0;
                return rI._seek + (gI + EI * Math.abs(rI._rate))
              }
              return rI._node.currentTime
            }
            var wI = iI.playing(JI);
            wI && iI.pause(JI, !0), rI._seek = II, rI._ended = !1, iI._clearTimer(JI), iI._webAudio || !rI._node || isNaN(rI._node.duration) || (rI._node.currentTime = II);
            var MI = function() {
              wI && iI.play(JI, !0), iI._emit("seek", JI)
            };
            if (wI && !iI._webAudio) {
              var uI = function() {
                iI._playLock ? setTimeout(uI, 0) : MI()
              };
              setTimeout(uI, 0)
            } else MI()
          }
          return iI
        },
        playing: function(II) {
          var JI = this;
          if ("number" === typeof II) {
            var iI = JI._soundById(II);
            return !!iI && !iI.Sx
          }
          for (var pI = 0; pI < JI._sounds.length; pI++)
            if (!JI._sounds[pI].Sx) return !0;
          return !1
        },
        duration: function(II) {
          var JI = this,
            iI = JI._duration,
            pI = JI._soundById(II);
          return pI && (iI = JI._sprite[pI._sprite][1] / 1e3), iI
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var II = this, JI = II._sounds, iI = 0; iI < JI.length; iI++) JI[iI].Sx || II.stop(JI[iI]._id), II._webAudio || (II._clearSound(JI[iI]._node), JI[iI]._node.removeEventListener("error", JI[iI]._errorFn, !1), JI[iI]._node.removeEventListener(mI._canPlayEvent, JI[iI]._loadFn, !1), JI[iI]._node.removeEventListener("ended", JI[iI]._endFn, !1), mI._releaseHtml5Audio(JI[iI]._node)), delete JI[iI]._node, II._clearTimer(JI[iI]._id);
          var pI = mI._howls.indexOf(II);
          pI >= 0 && mI._howls.splice(pI, 1);
          var rI = !0;
          for (iI = 0; iI < mI._howls.length; iI++)
            if (mI._howls[iI]._src === II._src || II._src.indexOf(mI._howls[iI]._src) >= 0) {
              rI = !1;
              break
            } return wI && rI && delete wI[II._src], mI.noAudio = !1, II._state = "unloaded", II._sounds = [], II = null, null
        },
        on: function(II, JI, iI, pI) {
          var rI = this["_on" + II];
          return "function" === typeof JI && rI.push(pI ? {
            id: iI,
            Hx: JI,
            once: pI
          } : {
            id: iI,
            Hx: JI
          }), this
        },
        off: function(II, JI, iI) {
          var pI = this,
            rI = pI["_on" + II],
            mI = 0;
          if ("number" === typeof JI && (iI = JI, JI = null), JI || iI)
            for (mI = 0; mI < rI.length; mI++) {
              var EI = iI === rI[mI].id;
              if (JI === rI[mI].Hx && EI || !JI && EI) {
                rI.splice(mI, 1);
                break
              }
            } else if (II) pI["_on" + II] = [];
            else {
              var gI = Object.keys(pI);
              for (mI = 0; mI < gI.length; mI++) 0 === gI[mI].indexOf("_on") && Array.isArray(pI[gI[mI]]) && (pI[gI[mI]] = [])
            } return pI
        },
        once: function(II, JI, iI) {
          return this.on(II, JI, iI, 1), this
        },
        _emit: function(II, JI, iI) {
          for (var pI = this, rI = pI["_on" + II], mI = rI.length - 1; mI >= 0; mI--) rI[mI].id && rI[mI].id !== JI && "load" !== II || (setTimeout(function(II) {
            II.call(this, JI, iI)
          }.bind(pI, rI[mI].Hx), 0), rI[mI].once && pI.off(II, rI[mI].Hx, rI[mI].id));
          return pI._loadQueue(II), pI
        },
        _loadQueue: function(II) {
          var JI = this;
          if (JI._queue.length > 0) {
            var iI = JI._queue[0];
            iI.event === II && (JI._queue.shift(), JI._loadQueue()), II || iI.action()
          }
          return JI
        },
        _ended: function(II) {
          var JI = this,
            iI = II._sprite;
          if (!JI._webAudio && II._node && !II._node.paused && !II._node.ended && II._node.currentTime < II._stop) return setTimeout(JI._ended.bind(JI, II), 100), JI;
          var pI = !(!II._loop && !JI._sprite[iI][2]);
          if (JI._emit("end", II._id), !JI._webAudio && pI && JI.stop(II._id, !0).play(II._id), JI._webAudio && pI) {
            JI._emit("play", II._id), II._seek = II._start || 0, II._rateSeek = 0, II._playStart = mI.ctx.currentTime;
            var rI = 1e3 * (II._stop - II._start) / Math.abs(II._rate);
            JI._endTimers[II._id] = setTimeout(JI._ended.bind(JI, II), rI)
          }
          return JI._webAudio && !pI && (II.Sx = !0, II._ended = !0, II._seek = II._start || 0, II._rateSeek = 0, JI._clearTimer(II._id), JI._cleanBuffer(II._node), mI._autoSuspend()), JI._webAudio || pI || JI.stop(II._id, !0), JI
        },
        _clearTimer: function(II) {
          var JI = this;
          if (JI._endTimers[II]) {
            if ("function" !== typeof JI._endTimers[II]) clearTimeout(JI._endTimers[II]);
            else {
              var iI = JI._soundById(II);
              iI && iI._node && iI._node.removeEventListener("ended", JI._endTimers[II], !1)
            }
            delete JI._endTimers[II]
          }
          return JI
        },
        _soundById: function(II) {
          for (var JI = this, iI = 0; iI < JI._sounds.length; iI++)
            if (II === JI._sounds[iI]._id) return JI._sounds[iI];
          return null
        },
        _inactiveSound: function() {
          var II = this;
          II._drain();
          for (var JI = 0; JI < II._sounds.length; JI++)
            if (II._sounds[JI]._ended) return II._sounds[JI].reset();
          return new gI(II)
        },
        _drain: function() {
          var II = this,
            JI = II._pool,
            iI = 0,
            pI = 0;
          if (!(II._sounds.length < JI)) {
            for (pI = 0; pI < II._sounds.length; pI++) II._sounds[pI]._ended && iI++;
            for (pI = II._sounds.length - 1; pI >= 0; pI--) {
              if (iI <= JI) return;
              II._sounds[pI]._ended && (II._webAudio && II._sounds[pI]._node && II._sounds[pI]._node.disconnect(0), II._sounds.splice(pI, 1), iI--)
            }
          }
        },
        _getSoundIds: function(II) {
          if ("undefined" === typeof II) {
            for (var JI = [], iI = 0; iI < this._sounds.length; iI++) JI.push(this._sounds[iI]._id);
            return JI
          }
          return [II]
        },
        _refreshBuffer: function(II) {
          return II._node.bufferSource = mI.ctx.createBufferSource(), II._node.bufferSource.buffer = wI[this._src], II._panner ? II._node.bufferSource.connect(II._panner) : II._node.bufferSource.connect(II._node), II._node.bufferSource.loop = II._loop, II._loop && (II._node.bufferSource.loopStart = II._start || 0, II._node.bufferSource.loopEnd = II._stop || 0), II._node.bufferSource.playbackRate.setValueAtTime(II._rate, mI.ctx.currentTime), this
        },
        _cleanBuffer: function(II) {
          var JI = mI._navigator && mI._navigator.vendor.indexOf("Apple") >= 0;
          if (mI._scratchBuffer && II.bufferSource && (II.bufferSource.onended = null, II.bufferSource.disconnect(0), JI)) try {
            II.bufferSource.buffer = mI._scratchBuffer
          } catch (iI) {}
          return II.bufferSource = null, this
        },
        _clearSound: function(II) {
          /MSIE |Trident\//.test(mI._navigator && mI._navigator.userAgent) || (II.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var gI = function(II) {
        this._parent = II, this.init()
      };
      gI.prototype = {
        init: function() {
          var II = this,
            JI = II._parent;
          return II._muted = JI._muted, II._loop = JI._loop, II._volume = JI._volume, II._rate = JI._rate, II._seek = 0, II.Sx = !0, II._ended = !0, II._sprite = "__default", II._id = ++mI._counter, JI._sounds.push(II), II.create(), II
        },
        create: function() {
          var II = this,
            JI = II._parent,
            iI = mI._muted || II._muted || II._parent._muted ? 0 : II._volume;
          return JI._webAudio ? (II._node = "undefined" === typeof mI.ctx.createGain ? mI.ctx.createGainNode() : mI.ctx.createGain(), II._node.gain.setValueAtTime(iI, mI.ctx.currentTime), II._node.paused = !0, II._node.connect(mI.masterGain)) : mI.noAudio || (II._node = mI._obtainHtml5Audio(), II._errorFn = II._errorListener.bind(II), II._node.addEventListener("error", II._errorFn, !1), II._loadFn = II._loadListener.bind(II), II._node.addEventListener(mI._canPlayEvent, II._loadFn, !1), II._endFn = II._endListener.bind(II), II._node.addEventListener("ended", II._endFn, !1), II._node.src = JI._src, II._node.preload = !0 === JI._preload ? "auto" : JI._preload, II._node.volume = iI * mI.volume(), II._node.load()), II
        },
        reset: function() {
          var II = this,
            JI = II._parent;
          return II._muted = JI._muted, II._loop = JI._loop, II._volume = JI._volume, II._rate = JI._rate, II._seek = 0, II._rateSeek = 0, II.Sx = !0, II._ended = !0, II._sprite = "__default", II._id = ++mI._counter, II
        },
        _errorListener: function() {
          var II = this;
          II._parent._emit("loaderror", II._id, II._node.error ? II._node.error.code : 0), II._node.removeEventListener("error", II._errorFn, !1)
        },
        _loadListener: function() {
          var II = this,
            JI = II._parent;
          JI._duration = Math.ceil(10 * II._node.duration) / 10, 0 === Object.keys(JI._sprite).length && (JI._sprite = {
            __default: [0, 1e3 * JI._duration]
          }), "loaded" !== JI._state && (JI._state = "loaded", JI._emit("load"), JI._loadQueue()), II._node.removeEventListener(mI._canPlayEvent, II._loadFn, !1)
        },
        _endListener: function() {
          var II = this,
            JI = II._parent;
          JI._duration === 1 / 0 && (JI._duration = Math.ceil(10 * II._node.duration) / 10, JI._sprite.__default[1] === 1 / 0 && (JI._sprite.__default[1] = 1e3 * JI._duration), JI._ended(II)), II._node.removeEventListener("ended", II._endFn, !1)
        }
      };
      var wI = {},
        MI = function(II) {
          var JI = II._src;
          if (wI[JI]) return II._duration = wI[JI].duration, void kI(II);
          if (/^data:[^;]+;base64,/.test(JI)) {
            for (var iI = atob(JI.split(",")[1]), pI = new Uint8Array(iI.length), rI = 0; rI < iI.length; ++rI) pI[rI] = iI.charCodeAt(rI);
            xI(pI.buffer, II)
          } else {
            var mI = new XMLHttpRequest;
            mI.open(II._xhr.method, JI, !0), mI.withCredentials = II._xhr.withCredentials, mI.responseType = "arraybuffer", II._xhr.headers && Object.keys(II._xhr.headers).forEach((function(JI) {
              mI.setRequestHeader(JI, II._xhr.headers[JI])
            })), mI.onload = function() {
              var JI = (mI.status + "")[0];
              "0" === JI || "2" === JI || "3" === JI ? xI(mI.response, II) : II._emit("loaderror", null, "Failed loading audio file with status: " + mI.status + ".")
            }, mI.onerror = function() {
              II._webAudio && (II._html5 = !0, II._webAudio = !1, II._sounds = [], delete wI[JI], II.load())
            }, uI(mI)
          }
        },
        uI = function(II) {
          try {
            II.send()
          } catch (JI) {
            II.onerror()
          }
        },
        xI = function(II, JI) {
          var iI = function() {
              JI._emit("loaderror", null, "Decoding audio data failed.")
            },
            pI = function(II) {
              II && JI._sounds.length > 0 ? (wI[JI._src] = II, kI(JI, II)) : iI()
            };
          "undefined" !== typeof Promise && 1 === mI.ctx.decodeAudioData.length ? mI.ctx.decodeAudioData(II).then(pI).catch(iI) : mI.ctx.decodeAudioData(II, pI, iI)
        },
        kI = function(II, JI) {
          JI && !II._duration && (II._duration = JI.duration), 0 === Object.keys(II._sprite).length && (II._sprite = {
            __default: [0, 1e3 * II._duration]
          }), "loaded" !== II._state && (II._state = "loaded", II._emit("load"), II._loadQueue())
        },
        eI = function() {
          if (mI.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? mI.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? mI.ctx = new webkitAudioContext : mI.usingWebAudio = !1
            } catch (rI) {
              mI.usingWebAudio = !1
            }
            mI.ctx || (mI.usingWebAudio = !1);
            var II = /iP(hone|od|ad)/.test(mI._navigator && mI._navigator.platform),
              JI = mI._navigator && mI._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              iI = JI ? parseInt(JI[1], 10) : null;
            if (II && iI && iI < 9) {
              var pI = /safari/.test(mI._navigator && mI._navigator.userAgent.toLowerCase());
              mI._navigator && !pI && (mI.usingWebAudio = !1)
            }
            mI.usingWebAudio && (mI.masterGain = "undefined" === typeof mI.ctx.createGain ? mI.ctx.createGainNode() : mI.ctx.createGain(), mI.masterGain.gain.setValueAtTime(mI._muted ? 0 : mI._volume, mI.ctx.currentTime), mI.masterGain.connect(mI.ctx.destination)), mI._setup()
          }
        };
      void 0 === (pI = function() {
        return {
          Howler: mI,
          Howl: EI
        }
      }.apply(JI, [])) || (II.exports = pI), JI.Howler = mI, JI.Howl = EI, "undefined" !== typeof iI.g ? (iI.g.HowlerGlobal = rI, iI.g.Howler = mI, iI.g.Howl = EI, iI.g.Sound = gI) : "undefined" !== typeof window && (window.HowlerGlobal = rI, window.Howler = mI, window.Howl = EI, window.Sound = gI)
    }(),
    function() {
      var II;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(II) {
        var JI = this;
        if (!JI.ctx || !JI.ctx.listener) return JI;
        for (var iI = JI._howls.length - 1; iI >= 0; iI--) JI._howls[iI].stereo(II);
        return JI
      }, HowlerGlobal.prototype.pos = function(II, JI, iI) {
        var pI = this;
        return pI.ctx && pI.ctx.listener ? (JI = "number" !== typeof JI ? pI._pos[1] : JI, iI = "number" !== typeof iI ? pI._pos[2] : iI, "number" !== typeof II ? pI._pos : (pI._pos = [II, JI, iI], "undefined" !== typeof pI.ctx.listener.positionX ? (pI.ctx.listener.positionX.setTargetAtTime(pI._pos[0], Howler.ctx.currentTime, .1), pI.ctx.listener.positionY.setTargetAtTime(pI._pos[1], Howler.ctx.currentTime, .1), pI.ctx.listener.positionZ.setTargetAtTime(pI._pos[2], Howler.ctx.currentTime, .1)) : pI.ctx.listener.setPosition(pI._pos[0], pI._pos[1], pI._pos[2]), pI)) : pI
      }, HowlerGlobal.prototype.orientation = function(II, JI, iI, pI, rI, mI) {
        var EI = this;
        if (!EI.ctx || !EI.ctx.listener) return EI;
        var gI = EI._orientation;
        return JI = "number" !== typeof JI ? gI[1] : JI, iI = "number" !== typeof iI ? gI[2] : iI, pI = "number" !== typeof pI ? gI[3] : pI, rI = "number" !== typeof rI ? gI[4] : rI, mI = "number" !== typeof mI ? gI[5] : mI, "number" !== typeof II ? gI : (EI._orientation = [II, JI, iI, pI, rI, mI], "undefined" !== typeof EI.ctx.listener.forwardX ? (EI.ctx.listener.forwardX.setTargetAtTime(II, Howler.ctx.currentTime, .1), EI.ctx.listener.forwardY.setTargetAtTime(JI, Howler.ctx.currentTime, .1), EI.ctx.listener.forwardZ.setTargetAtTime(iI, Howler.ctx.currentTime, .1), EI.ctx.listener.upX.setTargetAtTime(pI, Howler.ctx.currentTime, .1), EI.ctx.listener.upY.setTargetAtTime(rI, Howler.ctx.currentTime, .1), EI.ctx.listener.upZ.setTargetAtTime(mI, Howler.ctx.currentTime, .1)) : EI.ctx.listener.setOrientation(II, JI, iI, pI, rI, mI), EI)
      }, Howl.prototype.init = (II = Howl.prototype.init, function(JI) {
        var iI = this;
        return iI._orientation = JI.orientation || [1, 0, 0], iI._stereo = JI.stereo || null, iI._pos = JI.pos || null, iI._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof JI.coneInnerAngle ? JI.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof JI.coneOuterAngle ? JI.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof JI.coneOuterGain ? JI.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof JI.distanceModel ? JI.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof JI.maxDistance ? JI.maxDistance : 1e4,
          panningModel: "undefined" !== typeof JI.panningModel ? JI.panningModel : "HRTF",
          refDistance: "undefined" !== typeof JI.refDistance ? JI.refDistance : 1,
          rolloffFactor: "undefined" !== typeof JI.rolloffFactor ? JI.rolloffFactor : 1
        }, iI._onstereo = JI.onstereo ? [{
          Hx: JI.onstereo
        }] : [], iI._onpos = JI.onpos ? [{
          Hx: JI.onpos
        }] : [], iI._onorientation = JI.onorientation ? [{
          Hx: JI.onorientation
        }] : [], II.call(this, JI)
      }), Howl.prototype.stereo = function(II, iI) {
        var pI = this;
        if (!pI._webAudio) return pI;
        if ("loaded" !== pI._state) return pI._queue.push({
          event: "stereo",
          action: function() {
            pI.stereo(II, iI)
          }
        }), pI;
        var rI = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof iI) {
          if ("number" !== typeof II) return pI._stereo;
          pI._stereo = II, pI._pos = [II, 0, 0]
        }
        for (var mI = pI._getSoundIds(iI), EI = 0; EI < mI.length; EI++) {
          var gI = pI._soundById(mI[EI]);
          if (gI) {
            if ("number" !== typeof II) return gI._stereo;
            gI._stereo = II, gI._pos = [II, 0, 0], gI._node && (gI._pannerAttr.panningModel = "equalpower", gI._panner && gI._panner.pan || JI(gI, rI), "spatial" === rI ? "undefined" !== typeof gI._panner.positionX ? (gI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime), gI._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), gI._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : gI._panner.setPosition(II, 0, 0) : gI._panner.pan.setValueAtTime(II, Howler.ctx.currentTime)), pI._emit("stereo", gI._id)
          }
        }
        return pI
      }, Howl.prototype.pos = function(II, iI, pI, rI) {
        var mI = this;
        if (!mI._webAudio) return mI;
        if ("loaded" !== mI._state) return mI._queue.push({
          event: "pos",
          action: function() {
            mI.pos(II, iI, pI, rI)
          }
        }), mI;
        if (iI = "number" !== typeof iI ? 0 : iI, pI = "number" !== typeof pI ? -.5 : pI, "undefined" === typeof rI) {
          if ("number" !== typeof II) return mI._pos;
          mI._pos = [II, iI, pI]
        }
        for (var EI = mI._getSoundIds(rI), gI = 0; gI < EI.length; gI++) {
          var wI = mI._soundById(EI[gI]);
          if (wI) {
            if ("number" !== typeof II) return wI._pos;
            wI._pos = [II, iI, pI], wI._node && (wI._panner && !wI._panner.pan || JI(wI, "spatial"), "undefined" !== typeof wI._panner.positionX ? (wI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime), wI._panner.positionY.setValueAtTime(iI, Howler.ctx.currentTime), wI._panner.positionZ.setValueAtTime(pI, Howler.ctx.currentTime)) : wI._panner.setPosition(II, iI, pI)), mI._emit("pos", wI._id)
          }
        }
        return mI
      }, Howl.prototype.orientation = function(II, iI, pI, rI) {
        var mI = this;
        if (!mI._webAudio) return mI;
        if ("loaded" !== mI._state) return mI._queue.push({
          event: "orientation",
          action: function() {
            mI.orientation(II, iI, pI, rI)
          }
        }), mI;
        if (iI = "number" !== typeof iI ? mI._orientation[1] : iI, pI = "number" !== typeof pI ? mI._orientation[2] : pI, "undefined" === typeof rI) {
          if ("number" !== typeof II) return mI._orientation;
          mI._orientation = [II, iI, pI]
        }
        for (var EI = mI._getSoundIds(rI), gI = 0; gI < EI.length; gI++) {
          var wI = mI._soundById(EI[gI]);
          if (wI) {
            if ("number" !== typeof II) return wI._orientation;
            wI._orientation = [II, iI, pI], wI._node && (wI._panner || (wI._pos || (wI._pos = mI._pos || [0, 0, -.5]), JI(wI, "spatial")), "undefined" !== typeof wI._panner.orientationX ? (wI._panner.orientationX.setValueAtTime(II, Howler.ctx.currentTime), wI._panner.orientationY.setValueAtTime(iI, Howler.ctx.currentTime), wI._panner.orientationZ.setValueAtTime(pI, Howler.ctx.currentTime)) : wI._panner.setOrientation(II, iI, pI)), mI._emit("orientation", wI._id)
          }
        }
        return mI
      }, Howl.prototype.pannerAttr = function() {
        var II, iI, pI, rI = this,
          mI = arguments;
        if (!rI._webAudio) return rI;
        if (0 === mI.length) return rI._pannerAttr;
        if (1 === mI.length) {
          if ("object" !== typeof mI[0]) return (pI = rI._soundById(parseInt(mI[0], 10))) ? pI._pannerAttr : rI._pannerAttr;
          II = mI[0], "undefined" === typeof iI && (II.pannerAttr || (II.pannerAttr = {
            coneInnerAngle: II.coneInnerAngle,
            coneOuterAngle: II.coneOuterAngle,
            coneOuterGain: II.coneOuterGain,
            distanceModel: II.distanceModel,
            maxDistance: II.maxDistance,
            refDistance: II.refDistance,
            rolloffFactor: II.rolloffFactor,
            panningModel: II.panningModel
          }), rI._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof II.pannerAttr.coneInnerAngle ? II.pannerAttr.coneInnerAngle : rI._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof II.pannerAttr.coneOuterAngle ? II.pannerAttr.coneOuterAngle : rI._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof II.pannerAttr.coneOuterGain ? II.pannerAttr.coneOuterGain : rI._coneOuterGain,
            distanceModel: "undefined" !== typeof II.pannerAttr.distanceModel ? II.pannerAttr.distanceModel : rI._distanceModel,
            maxDistance: "undefined" !== typeof II.pannerAttr.maxDistance ? II.pannerAttr.maxDistance : rI._maxDistance,
            refDistance: "undefined" !== typeof II.pannerAttr.refDistance ? II.pannerAttr.refDistance : rI._refDistance,
            rolloffFactor: "undefined" !== typeof II.pannerAttr.rolloffFactor ? II.pannerAttr.rolloffFactor : rI._rolloffFactor,
            panningModel: "undefined" !== typeof II.pannerAttr.panningModel ? II.pannerAttr.panningModel : rI._panningModel
          })
        } else 2 === mI.length && (II = mI[0], iI = parseInt(mI[1], 10));
        for (var EI = rI._getSoundIds(iI), gI = 0; gI < EI.length; gI++)
          if (pI = rI._soundById(EI[gI])) {
            var wI = pI._pannerAttr;
            wI = {
              coneInnerAngle: "undefined" !== typeof II.coneInnerAngle ? II.coneInnerAngle : wI.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof II.coneOuterAngle ? II.coneOuterAngle : wI.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof II.coneOuterGain ? II.coneOuterGain : wI.coneOuterGain,
              distanceModel: "undefined" !== typeof II.distanceModel ? II.distanceModel : wI.distanceModel,
              maxDistance: "undefined" !== typeof II.maxDistance ? II.maxDistance : wI.maxDistance,
              refDistance: "undefined" !== typeof II.refDistance ? II.refDistance : wI.refDistance,
              rolloffFactor: "undefined" !== typeof II.rolloffFactor ? II.rolloffFactor : wI.rolloffFactor,
              panningModel: "undefined" !== typeof II.panningModel ? II.panningModel : wI.panningModel
            };
            var MI = pI._panner;
            MI ? (MI.coneInnerAngle = wI.coneInnerAngle, MI.coneOuterAngle = wI.coneOuterAngle, MI.coneOuterGain = wI.coneOuterGain, MI.distanceModel = wI.distanceModel, MI.maxDistance = wI.maxDistance, MI.refDistance = wI.refDistance, MI.rolloffFactor = wI.rolloffFactor, MI.panningModel = wI.panningModel) : (pI._pos || (pI._pos = rI._pos || [0, 0, -.5]), JI(pI, "spatial"))
          } return rI
      }, Sound.prototype.init = function(II) {
        return function() {
          var JI = this,
            iI = JI._parent;
          JI._orientation = iI._orientation, JI._stereo = iI._stereo, JI._pos = iI._pos, JI._pannerAttr = iI._pannerAttr, II.call(this), JI._stereo ? iI.stereo(JI._stereo) : JI._pos && iI.pos(JI._pos[0], JI._pos[1], JI._pos[2], JI._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(II) {
        return function() {
          var JI = this,
            iI = JI._parent;
          return JI._orientation = iI._orientation, JI._stereo = iI._stereo, JI._pos = iI._pos, JI._pannerAttr = iI._pannerAttr, JI._stereo ? iI.stereo(JI._stereo) : JI._pos ? iI.pos(JI._pos[0], JI._pos[1], JI._pos[2], JI._id) : JI._panner && (JI._panner.disconnect(0), JI._panner = void 0, iI._refreshBuffer(JI)), II.call(this)
        }
      }(Sound.prototype.reset);
      var JI = function(II, JI) {
        "spatial" === (JI = JI || "spatial") ? (II._panner = Howler.ctx.createPanner(), II._panner.coneInnerAngle = II._pannerAttr.coneInnerAngle, II._panner.coneOuterAngle = II._pannerAttr.coneOuterAngle, II._panner.coneOuterGain = II._pannerAttr.coneOuterGain, II._panner.distanceModel = II._pannerAttr.distanceModel, II._panner.maxDistance = II._pannerAttr.maxDistance, II._panner.refDistance = II._pannerAttr.refDistance, II._panner.rolloffFactor = II._pannerAttr.rolloffFactor, II._panner.panningModel = II._pannerAttr.panningModel, "undefined" !== typeof II._panner.positionX ? (II._panner.positionX.setValueAtTime(II._pos[0], Howler.ctx.currentTime), II._panner.positionY.setValueAtTime(II._pos[1], Howler.ctx.currentTime), II._panner.positionZ.setValueAtTime(II._pos[2], Howler.ctx.currentTime)) : II._panner.setPosition(II._pos[0], II._pos[1], II._pos[2]), "undefined" !== typeof II._panner.orientationX ? (II._panner.orientationX.setValueAtTime(II._orientation[0], Howler.ctx.currentTime), II._panner.orientationY.setValueAtTime(II._orientation[1], Howler.ctx.currentTime), II._panner.orientationZ.setValueAtTime(II._orientation[2], Howler.ctx.currentTime)) : II._panner.setOrientation(II._orientation[0], II._orientation[1], II._orientation[2])) : (II._panner = Howler.ctx.createStereoPanner(), II._panner.pan.setValueAtTime(II._stereo, Howler.ctx.currentTime)), II._panner.connect(II._node), II.Sx || II._parent.pause(II._id, !0).play(II._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);