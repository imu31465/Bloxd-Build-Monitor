/*! For license information please see f5x29.134.52c0e41a.chunk.js.LICENSE.txt */
export const id = 134;
export const ids = [134];
export const modules = {
  7620: (DD, JD, FD) => {
    var kD;
    ! function() {
      var sD = function() {
        this.init()
      };
      sD.prototype = {
        init: function() {
          var DD = this || UD;
          return DD._counter = 1e3, DD._html5AudioPool = [], DD.html5PoolSize = 10, DD._codecs = {}, DD._howls = [], DD._muted = !1, DD._volume = 1, DD._canPlayEvent = "canplaythrough", DD._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, DD.masterGain = null, DD.noAudio = !1, DD.usingWebAudio = !0, DD.autoSuspend = !0, DD.ctx = null, DD.autoUnlock = !0, DD._setup(), DD
        },
        volume: function(DD) {
          var JD = this || UD;
          if (DD = parseFloat(DD), JD.ctx || eD(), "undefined" !== typeof DD && DD >= 0 && DD <= 1) {
            if (JD._volume = DD, JD._muted) return JD;
            JD.usingWebAudio && JD.masterGain.gain.setValueAtTime(DD, UD.ctx.currentTime);
            for (var FD = 0; FD < JD._howls.length; FD++)
              if (!JD._howls[FD]._webAudio)
                for (var kD = JD._howls[FD]._getSoundIds(), sD = 0; sD < kD.length; sD++) {
                  var xD = JD._howls[FD]._soundById(kD[sD]);
                  xD && xD._node && (xD._node.volume = xD._volume * DD)
                }
            return JD
          }
          return JD._volume
        },
        mute: function(DD) {
          var JD = this || UD;
          JD.ctx || eD(), JD._muted = DD, JD.usingWebAudio && JD.masterGain.gain.setValueAtTime(DD ? 0 : JD._volume, UD.ctx.currentTime);
          for (var FD = 0; FD < JD._howls.length; FD++)
            if (!JD._howls[FD]._webAudio)
              for (var kD = JD._howls[FD]._getSoundIds(), sD = 0; sD < kD.length; sD++) {
                var xD = JD._howls[FD]._soundById(kD[sD]);
                xD && xD._node && (xD._node.muted = !!DD || xD._muted)
              }
          return JD
        },
        stop: function() {
          for (var DD = this || UD, JD = 0; JD < DD._howls.length; JD++) DD._howls[JD].stop();
          return DD
        },
        unload: function() {
          for (var DD = this || UD, JD = DD._howls.length - 1; JD >= 0; JD--) DD._howls[JD].unload();
          return DD.usingWebAudio && DD.ctx && "undefined" !== typeof DD.ctx.close && (DD.ctx.close(), DD.ctx = null, eD()), DD
        },
        codecs: function(DD) {
          return (this || UD)._codecs[DD.replace(/^x-/, "")]
        },
        _setup: function() {
          var DD = this || UD;
          if (DD.state = DD.ctx && DD.ctx.state || "suspended", DD._autoSuspend(), !DD.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (DD._canPlayEvent = "canplay")
            } catch (JD) {
              DD.noAudio = !0
            } else DD.noAudio = !0;
          try {
            (new Audio).muted && (DD.noAudio = !0)
          } catch (JD) {}
          return DD.noAudio || DD._setupCodecs(), DD
        },
        _setupCodecs: function() {
          var DD = this || UD,
            JD = null;
          try {
            JD = "undefined" !== typeof Audio ? new Audio : null
          } catch (zD) {
            return DD
          }
          if (!JD || "function" !== typeof JD.canPlayType) return DD;
          var FD = JD.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            kD = DD._navigator ? DD._navigator.userAgent : "",
            sD = kD.match(/OPR\/([0-6].)/g),
            xD = sD && parseInt(sD[0].split("/")[1], 10) < 33,
            dD = -1 !== kD.indexOf("Safari") && -1 === kD.indexOf("Chrome"),
            uD = kD.match(/Version\/(.*?) /),
            pD = dD && uD && parseInt(uD[1], 10) < 15;
          return DD._codecs = {
            mp3: !(xD || !FD && !JD.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!FD,
            opus: !!JD.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!JD.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!JD.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(JD.canPlayType('audio/wav; codecs="1"') || JD.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!JD.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!JD.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(JD.canPlayType("audio/x-m4a;") || JD.canPlayType("audio/m4a;") || JD.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(JD.canPlayType("audio/x-m4b;") || JD.canPlayType("audio/m4b;") || JD.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(JD.canPlayType("audio/x-mp4;") || JD.canPlayType("audio/mp4;") || JD.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(pD || !JD.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(pD || !JD.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!JD.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(JD.canPlayType("audio/x-flac;") || JD.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, DD
        },
        _unlockAudio: function() {
          var DD = this || UD;
          if (!DD._audioUnlocked && DD.ctx) {
            DD._audioUnlocked = !1, DD.autoUnlock = !1, DD._mobileUnloaded || 44100 === DD.ctx.sampleRate || (DD._mobileUnloaded = !0, DD.unload()), DD._scratchBuffer = DD.ctx.createBuffer(1, 1, 22050);
            var JD = function(FD) {
              for (; DD._html5AudioPool.length < DD.html5PoolSize;) try {
                var kD = new Audio;
                kD._unlocked = !0, DD._releaseHtml5Audio(kD)
              } catch (FD) {
                DD.noAudio = !0;
                break
              }
              for (var sD = 0; sD < DD._howls.length; sD++)
                if (!DD._howls[sD]._webAudio)
                  for (var UD = DD._howls[sD]._getSoundIds(), xD = 0; xD < UD.length; xD++) {
                    var dD = DD._howls[sD]._soundById(UD[xD]);
                    dD && dD._node && !dD._node._unlocked && (dD._node._unlocked = !0, dD._node.load())
                  }
              DD._autoResume();
              var uD = DD.ctx.createBufferSource();
              uD.buffer = DD._scratchBuffer, uD.connect(DD.ctx.destination), "undefined" === typeof uD.start ? uD.noteOn(0) : uD.start(0), "function" === typeof DD.ctx.resume && DD.ctx.resume(), uD.onended = function() {
                uD.disconnect(0), DD._audioUnlocked = !0, document.removeEventListener("touchstart", JD, !0), document.removeEventListener("touchend", JD, !0), document.removeEventListener("click", JD, !0), document.removeEventListener("keydown", JD, !0);
                for (var FD = 0; FD < DD._howls.length; FD++) DD._howls[FD]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", JD, !0), document.addEventListener("touchend", JD, !0), document.addEventListener("click", JD, !0), document.addEventListener("keydown", JD, !0), DD
          }
        },
        _obtainHtml5Audio: function() {
          var DD = this || UD;
          if (DD._html5AudioPool.length) return DD._html5AudioPool.pop();
          var JD = (new Audio).play();
          return JD && "undefined" !== typeof Promise && (JD instanceof Promise || "function" === typeof JD.then) && JD.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(DD) {
          var JD = this || UD;
          return DD._unlocked && JD._html5AudioPool.push(DD), JD
        },
        _autoSuspend: function() {
          var DD = this;
          if (DD.autoSuspend && DD.ctx && "undefined" !== typeof DD.ctx.suspend && UD.usingWebAudio) {
            for (var JD = 0; JD < DD._howls.length; JD++)
              if (DD._howls[JD]._webAudio)
                for (var FD = 0; FD < DD._howls[JD]._sounds.length; FD++)
                  if (!DD._howls[JD]._sounds[FD].Ej) return DD;
            return DD._suspendTimer && clearTimeout(DD._suspendTimer), DD._suspendTimer = setTimeout((function() {
              if (DD.autoSuspend) {
                DD._suspendTimer = null, DD.state = "suspending";
                var JD = function() {
                  DD.state = "suspended", DD._resumeAfterSuspend && (delete DD._resumeAfterSuspend, DD._autoResume())
                };
                DD.ctx.suspend().then(JD, JD)
              }
            }), 3e4), DD
          }
        },
        _autoResume: function() {
          var DD = this;
          if (DD.ctx && "undefined" !== typeof DD.ctx.resume && UD.usingWebAudio) return "running" === DD.state && "interrupted" !== DD.ctx.state && DD._suspendTimer ? (clearTimeout(DD._suspendTimer), DD._suspendTimer = null) : "suspended" === DD.state || "running" === DD.state && "interrupted" === DD.ctx.state ? (DD.ctx.resume().then((function() {
            DD.state = "running";
            for (var JD = 0; JD < DD._howls.length; JD++) DD._howls[JD]._emit("resume")
          })), DD._suspendTimer && (clearTimeout(DD._suspendTimer), DD._suspendTimer = null)) : "suspending" === DD.state && (DD._resumeAfterSuspend = !0), DD
        }
      };
      var UD = new sD,
        xD = function(DD) {
          DD.src && 0 !== DD.src.length ? this.init(DD) : console.error("An array of source files must be passed with any new Howl.")
        };
      xD.prototype = {
        init: function(DD) {
          var JD = this;
          return UD.ctx || eD(), JD._autoplay = DD.autoplay || !1, JD._format = "string" !== typeof DD.format ? DD.format : [DD.format], JD._html5 = DD.html5 || !1, JD._muted = DD.mute || !1, JD._loop = DD.loop || !1, JD._pool = DD.pool || 5, JD._preload = "boolean" !== typeof DD.preload && "metadata" !== DD.preload || DD.preload, JD._rate = DD.rate || 1, JD._sprite = DD.sprite || {}, JD._src = "string" !== typeof DD.src ? DD.src : [DD.src], JD._volume = void 0 !== DD.volume ? DD.volume : 1, JD._xhr = {
            method: DD.xhr && DD.xhr.method ? DD.xhr.method : "GET",
            headers: DD.xhr && DD.xhr.headers ? DD.xhr.headers : null,
            withCredentials: !(!DD.xhr || !DD.xhr.withCredentials) && DD.xhr.withCredentials
          }, JD._duration = 0, JD._state = "unloaded", JD._sounds = [], JD._endTimers = {}, JD._queue = [], JD._playLock = !1, JD._onend = DD.onend ? [{
            Gj: DD.onend
          }] : [], JD._onfade = DD.onfade ? [{
            Gj: DD.onfade
          }] : [], JD._onload = DD.onload ? [{
            Gj: DD.onload
          }] : [], JD._onloaderror = DD.onloaderror ? [{
            Gj: DD.onloaderror
          }] : [], JD._onplayerror = DD.onplayerror ? [{
            Gj: DD.onplayerror
          }] : [], JD._onpause = DD.onpause ? [{
            Gj: DD.onpause
          }] : [], JD._onplay = DD.onplay ? [{
            Gj: DD.onplay
          }] : [], JD._onstop = DD.onstop ? [{
            Gj: DD.onstop
          }] : [], JD._onmute = DD.onmute ? [{
            Gj: DD.onmute
          }] : [], JD._onvolume = DD.onvolume ? [{
            Gj: DD.onvolume
          }] : [], JD._onrate = DD.onrate ? [{
            Gj: DD.onrate
          }] : [], JD._onseek = DD.onseek ? [{
            Gj: DD.onseek
          }] : [], JD._onunlock = DD.onunlock ? [{
            Gj: DD.onunlock
          }] : [], JD._onresume = [], JD._webAudio = UD.usingWebAudio && !JD._html5, "undefined" !== typeof UD.ctx && UD.ctx && UD.autoUnlock && UD._unlockAudio(), UD._howls.push(JD), JD._autoplay && JD._queue.push({
            event: "play",
            action: function() {
              JD.play()
            }
          }), JD._preload && "none" !== JD._preload && JD.load(), JD
        },
        load: function() {
          var DD = this,
            JD = null;
          if (UD.noAudio) DD._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof DD._src && (DD._src = [DD._src]);
            for (var FD = 0; FD < DD._src.length; FD++) {
              var kD, sD;
              if (DD._format && DD._format[FD]) kD = DD._format[FD];
              else {
                if ("string" !== typeof(sD = DD._src[FD])) {
                  DD._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(kD = /^data:audio\/([^;,]+);/i.exec(sD)) || (kD = /\.([^.]+)$/.exec(sD.split("?", 1)[0])), kD && (kD = kD[1].toLowerCase())
              }
              if (kD || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), kD && UD.codecs(kD)) {
                JD = DD._src[FD];
                break
              }
            }
            if (JD) return DD._src = JD, DD._state = "loading", "https:" === window.location.protocol && "http:" === JD.slice(0, 5) && (DD._html5 = !0, DD._webAudio = !1), new dD(DD), DD._webAudio && pD(DD), DD;
            DD._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(DD, JD) {
          var FD = this,
            kD = null;
          if ("number" === typeof DD) kD = DD, DD = null;
          else {
            if ("string" === typeof DD && "loaded" === FD._state && !FD._sprite[DD]) return null;
            if ("undefined" === typeof DD && (DD = "__default", !FD._playLock)) {
              for (var sD = 0, xD = 0; xD < FD._sounds.length; xD++) FD._sounds[xD].Ej && !FD._sounds[xD]._ended && (sD++, kD = FD._sounds[xD]._id);
              1 === sD ? DD = null : kD = null
            }
          }
          var dD = kD ? FD._soundById(kD) : FD._inactiveSound();
          if (!dD) return null;
          if (kD && !DD && (DD = dD._sprite || "__default"), "loaded" !== FD._state) {
            dD._sprite = DD, dD._ended = !1;
            var uD = dD._id;
            return FD._queue.push({
              event: "play",
              action: function() {
                FD.play(uD)
              }
            }), uD
          }
          if (kD && !dD.Ej) return JD || FD._loadQueue("play"), dD._id;
          FD._webAudio && UD._autoResume();
          var pD = Math.max(0, dD._seek > 0 ? dD._seek : FD._sprite[DD][0] / 1e3),
            zD = Math.max(0, (FD._sprite[DD][0] + FD._sprite[DD][1]) / 1e3 - pD),
            jD = 1e3 * zD / Math.abs(dD._rate),
            tD = FD._sprite[DD][0] / 1e3,
            eD = (FD._sprite[DD][0] + FD._sprite[DD][1]) / 1e3;
          dD._sprite = DD, dD._ended = !1;
          var yD = function() {
            dD.Ej = !1, dD._seek = pD, dD._start = tD, dD._stop = eD, dD._loop = !(!dD._loop && !FD._sprite[DD][2])
          };
          if (!(pD >= eD)) {
            var hD = dD._node;
            if (FD._webAudio) {
              var rD = function() {
                FD._playLock = !1, yD(), FD._refreshBuffer(dD);
                var DD = dD._muted || FD._muted ? 0 : dD._volume;
                hD.gain.setValueAtTime(DD, UD.ctx.currentTime), dD._playStart = UD.ctx.currentTime, "undefined" === typeof hD.bufferSource.start ? dD._loop ? hD.bufferSource.noteGrainOn(0, pD, 86400) : hD.bufferSource.noteGrainOn(0, pD, zD) : dD._loop ? hD.bufferSource.start(0, pD, 86400) : hD.bufferSource.start(0, pD, zD), jD !== 1 / 0 && (FD._endTimers[dD._id] = setTimeout(FD._ended.bind(FD, dD), jD)), JD || setTimeout((function() {
                  FD._emit("play", dD._id), FD._loadQueue()
                }), 0)
              };
              "running" === UD.state && "interrupted" !== UD.ctx.state ? rD() : (FD._playLock = !0, FD.once("resume", rD), FD._clearTimer(dD._id))
            } else {
              var GD = function() {
                hD.currentTime = pD, hD.muted = dD._muted || FD._muted || UD._muted || hD.muted, hD.volume = dD._volume * UD.volume(), hD.playbackRate = dD._rate;
                try {
                  var kD = hD.play();
                  if (kD && "undefined" !== typeof Promise && (kD instanceof Promise || "function" === typeof kD.then) ? (FD._playLock = !0, yD(), kD.then((function() {
                      FD._playLock = !1, hD._unlocked = !0, JD ? FD._loadQueue() : FD._emit("play", dD._id)
                    })).catch((function() {
                      FD._playLock = !1, FD._emit("playerror", dD._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), dD._ended = !0, dD.Ej = !0
                    }))) : JD || (FD._playLock = !1, yD(), FD._emit("play", dD._id)), hD.playbackRate = dD._rate, hD.paused) return void FD._emit("playerror", dD._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== DD || dD._loop ? FD._endTimers[dD._id] = setTimeout(FD._ended.bind(FD, dD), jD) : (FD._endTimers[dD._id] = function() {
                    FD._ended(dD), hD.removeEventListener("ended", FD._endTimers[dD._id], !1)
                  }, hD.addEventListener("ended", FD._endTimers[dD._id], !1))
                } catch (sD) {
                  FD._emit("playerror", dD._id, sD)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === hD.src && (hD.src = FD._src, hD.load());
              var BD = window && window.ejecta || !hD.readyState && UD._navigator.isCocoonJS;
              if (hD.readyState >= 3 || BD) GD();
              else {
                FD._playLock = !0, FD._state = "loading";
                var LD = function() {
                  FD._state = "loaded", GD(), hD.removeEventListener(UD._canPlayEvent, LD, !1)
                };
                hD.addEventListener(UD._canPlayEvent, LD, !1), FD._clearTimer(dD._id)
              }
            }
            return dD._id
          }
          FD._ended(dD)
        },
        pause: function(DD) {
          var JD = this;
          if ("loaded" !== JD._state || JD._playLock) return JD._queue.push({
            event: "pause",
            action: function() {
              JD.pause(DD)
            }
          }), JD;
          for (var FD = JD._getSoundIds(DD), kD = 0; kD < FD.length; kD++) {
            JD._clearTimer(FD[kD]);
            var sD = JD._soundById(FD[kD]);
            if (sD && !sD.Ej && (sD._seek = JD.seek(FD[kD]), sD._rateSeek = 0, sD.Ej = !0, JD._stopFade(FD[kD]), sD._node))
              if (JD._webAudio) {
                if (!sD._node.bufferSource) continue;
                "undefined" === typeof sD._node.bufferSource.stop ? sD._node.bufferSource.noteOff(0) : sD._node.bufferSource.stop(0), JD._cleanBuffer(sD._node)
              } else isNaN(sD._node.duration) && sD._node.duration !== 1 / 0 || sD._node.pause();
            arguments[1] || JD._emit("pause", sD ? sD._id : null)
          }
          return JD
        },
        stop: function(DD, JD) {
          var FD = this;
          if ("loaded" !== FD._state || FD._playLock) return FD._queue.push({
            event: "stop",
            action: function() {
              FD.stop(DD)
            }
          }), FD;
          for (var kD = FD._getSoundIds(DD), sD = 0; sD < kD.length; sD++) {
            FD._clearTimer(kD[sD]);
            var UD = FD._soundById(kD[sD]);
            UD && (UD._seek = UD._start || 0, UD._rateSeek = 0, UD.Ej = !0, UD._ended = !0, FD._stopFade(kD[sD]), UD._node && (FD._webAudio ? UD._node.bufferSource && ("undefined" === typeof UD._node.bufferSource.stop ? UD._node.bufferSource.noteOff(0) : UD._node.bufferSource.stop(0), FD._cleanBuffer(UD._node)) : isNaN(UD._node.duration) && UD._node.duration !== 1 / 0 || (UD._node.currentTime = UD._start || 0, UD._node.pause(), UD._node.duration === 1 / 0 && FD._clearSound(UD._node))), JD || FD._emit("stop", UD._id))
          }
          return FD
        },
        mute: function(DD, JD) {
          var FD = this;
          if ("loaded" !== FD._state || FD._playLock) return FD._queue.push({
            event: "mute",
            action: function() {
              FD.mute(DD, JD)
            }
          }), FD;
          if ("undefined" === typeof JD) {
            if ("boolean" !== typeof DD) return FD._muted;
            FD._muted = DD
          }
          for (var kD = FD._getSoundIds(JD), sD = 0; sD < kD.length; sD++) {
            var xD = FD._soundById(kD[sD]);
            xD && (xD._muted = DD, xD._interval && FD._stopFade(xD._id), FD._webAudio && xD._node ? xD._node.gain.setValueAtTime(DD ? 0 : xD._volume, UD.ctx.currentTime) : xD._node && (xD._node.muted = !!UD._muted || DD), FD._emit("mute", xD._id))
          }
          return FD
        },
        volume: function() {
          var DD, JD, FD, kD = this,
            sD = arguments;
          if (0 === sD.length) return kD._volume;
          if (1 === sD.length || 2 === sD.length && "undefined" === typeof sD[1] ? kD._getSoundIds().indexOf(sD[0]) >= 0 ? JD = parseInt(sD[0], 10) : DD = parseFloat(sD[0]) : sD.length >= 2 && (DD = parseFloat(sD[0]), JD = parseInt(sD[1], 10)), !("undefined" !== typeof DD && DD >= 0 && DD <= 1)) return (FD = JD ? kD._soundById(JD) : kD._sounds[0]) ? FD._volume : 0;
          if ("loaded" !== kD._state || kD._playLock) return kD._queue.push({
            event: "volume",
            action: function() {
              kD.volume.apply(kD, sD)
            }
          }), kD;
          "undefined" === typeof JD && (kD._volume = DD), JD = kD._getSoundIds(JD);
          for (var xD = 0; xD < JD.length; xD++)(FD = kD._soundById(JD[xD])) && (FD._volume = DD, sD[2] || kD._stopFade(JD[xD]), kD._webAudio && FD._node && !FD._muted ? FD._node.gain.setValueAtTime(DD, UD.ctx.currentTime) : FD._node && !FD._muted && (FD._node.volume = DD * UD.volume()), kD._emit("volume", FD._id));
          return kD
        },
        fade: function(DD, JD, FD, kD) {
          var sD = this;
          if ("loaded" !== sD._state || sD._playLock) return sD._queue.push({
            event: "fade",
            action: function() {
              sD.fade(DD, JD, FD, kD)
            }
          }), sD;
          DD = Math.min(Math.max(0, parseFloat(DD)), 1), JD = Math.min(Math.max(0, parseFloat(JD)), 1), FD = parseFloat(FD), sD.volume(DD, kD);
          for (var xD = sD._getSoundIds(kD), dD = 0; dD < xD.length; dD++) {
            var uD = sD._soundById(xD[dD]);
            if (uD) {
              if (kD || sD._stopFade(xD[dD]), sD._webAudio && !uD._muted) {
                var pD = UD.ctx.currentTime,
                  zD = pD + FD / 1e3;
                uD._volume = DD, uD._node.gain.setValueAtTime(DD, pD), uD._node.gain.linearRampToValueAtTime(JD, zD)
              }
              sD._startFadeInterval(uD, DD, JD, FD, xD[dD], "undefined" === typeof kD)
            }
          }
          return sD
        },
        _startFadeInterval: function(DD, JD, FD, kD, sD, UD) {
          var xD = this,
            dD = JD,
            uD = FD - JD,
            pD = Math.abs(uD / .01),
            zD = Math.max(4, pD > 0 ? kD / pD : kD),
            jD = Date.now();
          DD._fadeTo = FD, DD._interval = setInterval((function() {
            var sD = (Date.now() - jD) / kD;
            jD = Date.now(), dD += uD * sD, dD = Math.round(100 * dD) / 100, dD = uD < 0 ? Math.max(FD, dD) : Math.min(FD, dD), xD._webAudio ? DD._volume = dD : xD.volume(dD, DD._id, !0), UD && (xD._volume = dD), (FD < JD && dD <= FD || FD > JD && dD >= FD) && (clearInterval(DD._interval), DD._interval = null, DD._fadeTo = null, xD.volume(FD, DD._id), xD._emit("fade", DD._id))
          }), zD)
        },
        _stopFade: function(DD) {
          var JD = this,
            FD = JD._soundById(DD);
          return FD && FD._interval && (JD._webAudio && FD._node.gain.cancelScheduledValues(UD.ctx.currentTime), clearInterval(FD._interval), FD._interval = null, JD.volume(FD._fadeTo, DD), FD._fadeTo = null, JD._emit("fade", DD)), JD
        },
        loop: function() {
          var DD, JD, FD, kD = this,
            sD = arguments;
          if (0 === sD.length) return kD._loop;
          if (1 === sD.length) {
            if ("boolean" !== typeof sD[0]) return !!(FD = kD._soundById(parseInt(sD[0], 10))) && FD._loop;
            DD = sD[0], kD._loop = DD
          } else 2 === sD.length && (DD = sD[0], JD = parseInt(sD[1], 10));
          for (var UD = kD._getSoundIds(JD), xD = 0; xD < UD.length; xD++)(FD = kD._soundById(UD[xD])) && (FD._loop = DD, kD._webAudio && FD._node && FD._node.bufferSource && (FD._node.bufferSource.loop = DD, DD && (FD._node.bufferSource.loopStart = FD._start || 0, FD._node.bufferSource.loopEnd = FD._stop, kD.playing(UD[xD]) && (kD.pause(UD[xD], !0), kD.play(UD[xD], !0)))));
          return kD
        },
        rate: function() {
          var DD, JD, FD, kD = this,
            sD = arguments;
          if (0 === sD.length) JD = kD._sounds[0]._id;
          else if (1 === sD.length) {
            kD._getSoundIds().indexOf(sD[0]) >= 0 ? JD = parseInt(sD[0], 10) : DD = parseFloat(sD[0])
          } else 2 === sD.length && (DD = parseFloat(sD[0]), JD = parseInt(sD[1], 10));
          if ("number" !== typeof DD) return (FD = kD._soundById(JD)) ? FD._rate : kD._rate;
          if ("loaded" !== kD._state || kD._playLock) return kD._queue.push({
            event: "rate",
            action: function() {
              kD.rate.apply(kD, sD)
            }
          }), kD;
          "undefined" === typeof JD && (kD._rate = DD), JD = kD._getSoundIds(JD);
          for (var xD = 0; xD < JD.length; xD++)
            if (FD = kD._soundById(JD[xD])) {
              kD.playing(JD[xD]) && (FD._rateSeek = kD.seek(JD[xD]), FD._playStart = kD._webAudio ? UD.ctx.currentTime : FD._playStart), FD._rate = DD, kD._webAudio && FD._node && FD._node.bufferSource ? FD._node.bufferSource.playbackRate.setValueAtTime(DD, UD.ctx.currentTime) : FD._node && (FD._node.playbackRate = DD);
              var dD = kD.seek(JD[xD]),
                uD = 1e3 * ((kD._sprite[FD._sprite][0] + kD._sprite[FD._sprite][1]) / 1e3 - dD) / Math.abs(FD._rate);
              !kD._endTimers[JD[xD]] && FD.Ej || (kD._clearTimer(JD[xD]), kD._endTimers[JD[xD]] = setTimeout(kD._ended.bind(kD, FD), uD)), kD._emit("rate", FD._id)
            } return kD
        },
        seek: function() {
          var DD, JD, FD = this,
            kD = arguments;
          if (0 === kD.length) FD._sounds.length && (JD = FD._sounds[0]._id);
          else if (1 === kD.length) {
            FD._getSoundIds().indexOf(kD[0]) >= 0 ? JD = parseInt(kD[0], 10) : FD._sounds.length && (JD = FD._sounds[0]._id, DD = parseFloat(kD[0]))
          } else 2 === kD.length && (DD = parseFloat(kD[0]), JD = parseInt(kD[1], 10));
          if ("undefined" === typeof JD) return 0;
          if ("number" === typeof DD && ("loaded" !== FD._state || FD._playLock)) return FD._queue.push({
            event: "seek",
            action: function() {
              FD.seek.apply(FD, kD)
            }
          }), FD;
          var sD = FD._soundById(JD);
          if (sD) {
            if (!("number" === typeof DD && DD >= 0)) {
              if (FD._webAudio) {
                var xD = FD.playing(JD) ? UD.ctx.currentTime - sD._playStart : 0,
                  dD = sD._rateSeek ? sD._rateSeek - sD._seek : 0;
                return sD._seek + (dD + xD * Math.abs(sD._rate))
              }
              return sD._node.currentTime
            }
            var uD = FD.playing(JD);
            uD && FD.pause(JD, !0), sD._seek = DD, sD._ended = !1, FD._clearTimer(JD), FD._webAudio || !sD._node || isNaN(sD._node.duration) || (sD._node.currentTime = DD);
            var pD = function() {
              uD && FD.play(JD, !0), FD._emit("seek", JD)
            };
            if (uD && !FD._webAudio) {
              var zD = function() {
                FD._playLock ? setTimeout(zD, 0) : pD()
              };
              setTimeout(zD, 0)
            } else pD()
          }
          return FD
        },
        playing: function(DD) {
          var JD = this;
          if ("number" === typeof DD) {
            var FD = JD._soundById(DD);
            return !!FD && !FD.Ej
          }
          for (var kD = 0; kD < JD._sounds.length; kD++)
            if (!JD._sounds[kD].Ej) return !0;
          return !1
        },
        duration: function(DD) {
          var JD = this,
            FD = JD._duration,
            kD = JD._soundById(DD);
          return kD && (FD = JD._sprite[kD._sprite][1] / 1e3), FD
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var DD = this, JD = DD._sounds, FD = 0; FD < JD.length; FD++) JD[FD].Ej || DD.stop(JD[FD]._id), DD._webAudio || (DD._clearSound(JD[FD]._node), JD[FD]._node.removeEventListener("error", JD[FD]._errorFn, !1), JD[FD]._node.removeEventListener(UD._canPlayEvent, JD[FD]._loadFn, !1), JD[FD]._node.removeEventListener("ended", JD[FD]._endFn, !1), UD._releaseHtml5Audio(JD[FD]._node)), delete JD[FD]._node, DD._clearTimer(JD[FD]._id);
          var kD = UD._howls.indexOf(DD);
          kD >= 0 && UD._howls.splice(kD, 1);
          var sD = !0;
          for (FD = 0; FD < UD._howls.length; FD++)
            if (UD._howls[FD]._src === DD._src || DD._src.indexOf(UD._howls[FD]._src) >= 0) {
              sD = !1;
              break
            } return uD && sD && delete uD[DD._src], UD.noAudio = !1, DD._state = "unloaded", DD._sounds = [], DD = null, null
        },
        on: function(DD, JD, FD, kD) {
          var sD = this["_on" + DD];
          return "function" === typeof JD && sD.push(kD ? {
            id: FD,
            Gj: JD,
            once: kD
          } : {
            id: FD,
            Gj: JD
          }), this
        },
        off: function(DD, JD, FD) {
          var kD = this,
            sD = kD["_on" + DD],
            UD = 0;
          if ("number" === typeof JD && (FD = JD, JD = null), JD || FD)
            for (UD = 0; UD < sD.length; UD++) {
              var xD = FD === sD[UD].id;
              if (JD === sD[UD].Gj && xD || !JD && xD) {
                sD.splice(UD, 1);
                break
              }
            } else if (DD) kD["_on" + DD] = [];
            else {
              var dD = Object.keys(kD);
              for (UD = 0; UD < dD.length; UD++) 0 === dD[UD].indexOf("_on") && Array.isArray(kD[dD[UD]]) && (kD[dD[UD]] = [])
            } return kD
        },
        once: function(DD, JD, FD) {
          return this.on(DD, JD, FD, 1), this
        },
        _emit: function(DD, JD, FD) {
          for (var kD = this, sD = kD["_on" + DD], UD = sD.length - 1; UD >= 0; UD--) sD[UD].id && sD[UD].id !== JD && "load" !== DD || (setTimeout(function(DD) {
            DD.call(this, JD, FD)
          }.bind(kD, sD[UD].Gj), 0), sD[UD].once && kD.off(DD, sD[UD].Gj, sD[UD].id));
          return kD._loadQueue(DD), kD
        },
        _loadQueue: function(DD) {
          var JD = this;
          if (JD._queue.length > 0) {
            var FD = JD._queue[0];
            FD.event === DD && (JD._queue.shift(), JD._loadQueue()), DD || FD.action()
          }
          return JD
        },
        _ended: function(DD) {
          var JD = this,
            FD = DD._sprite;
          if (!JD._webAudio && DD._node && !DD._node.paused && !DD._node.ended && DD._node.currentTime < DD._stop) return setTimeout(JD._ended.bind(JD, DD), 100), JD;
          var kD = !(!DD._loop && !JD._sprite[FD][2]);
          if (JD._emit("end", DD._id), !JD._webAudio && kD && JD.stop(DD._id, !0).play(DD._id), JD._webAudio && kD) {
            JD._emit("play", DD._id), DD._seek = DD._start || 0, DD._rateSeek = 0, DD._playStart = UD.ctx.currentTime;
            var sD = 1e3 * (DD._stop - DD._start) / Math.abs(DD._rate);
            JD._endTimers[DD._id] = setTimeout(JD._ended.bind(JD, DD), sD)
          }
          return JD._webAudio && !kD && (DD.Ej = !0, DD._ended = !0, DD._seek = DD._start || 0, DD._rateSeek = 0, JD._clearTimer(DD._id), JD._cleanBuffer(DD._node), UD._autoSuspend()), JD._webAudio || kD || JD.stop(DD._id, !0), JD
        },
        _clearTimer: function(DD) {
          var JD = this;
          if (JD._endTimers[DD]) {
            if ("function" !== typeof JD._endTimers[DD]) clearTimeout(JD._endTimers[DD]);
            else {
              var FD = JD._soundById(DD);
              FD && FD._node && FD._node.removeEventListener("ended", JD._endTimers[DD], !1)
            }
            delete JD._endTimers[DD]
          }
          return JD
        },
        _soundById: function(DD) {
          for (var JD = this, FD = 0; FD < JD._sounds.length; FD++)
            if (DD === JD._sounds[FD]._id) return JD._sounds[FD];
          return null
        },
        _inactiveSound: function() {
          var DD = this;
          DD._drain();
          for (var JD = 0; JD < DD._sounds.length; JD++)
            if (DD._sounds[JD]._ended) return DD._sounds[JD].reset();
          return new dD(DD)
        },
        _drain: function() {
          var DD = this,
            JD = DD._pool,
            FD = 0,
            kD = 0;
          if (!(DD._sounds.length < JD)) {
            for (kD = 0; kD < DD._sounds.length; kD++) DD._sounds[kD]._ended && FD++;
            for (kD = DD._sounds.length - 1; kD >= 0; kD--) {
              if (FD <= JD) return;
              DD._sounds[kD]._ended && (DD._webAudio && DD._sounds[kD]._node && DD._sounds[kD]._node.disconnect(0), DD._sounds.splice(kD, 1), FD--)
            }
          }
        },
        _getSoundIds: function(DD) {
          if ("undefined" === typeof DD) {
            for (var JD = [], FD = 0; FD < this._sounds.length; FD++) JD.push(this._sounds[FD]._id);
            return JD
          }
          return [DD]
        },
        _refreshBuffer: function(DD) {
          return DD._node.bufferSource = UD.ctx.createBufferSource(), DD._node.bufferSource.buffer = uD[this._src], DD._panner ? DD._node.bufferSource.connect(DD._panner) : DD._node.bufferSource.connect(DD._node), DD._node.bufferSource.loop = DD._loop, DD._loop && (DD._node.bufferSource.loopStart = DD._start || 0, DD._node.bufferSource.loopEnd = DD._stop || 0), DD._node.bufferSource.playbackRate.setValueAtTime(DD._rate, UD.ctx.currentTime), this
        },
        _cleanBuffer: function(DD) {
          var JD = UD._navigator && UD._navigator.vendor.indexOf("Apple") >= 0;
          if (UD._scratchBuffer && DD.bufferSource && (DD.bufferSource.onended = null, DD.bufferSource.disconnect(0), JD)) try {
            DD.bufferSource.buffer = UD._scratchBuffer
          } catch (FD) {}
          return DD.bufferSource = null, this
        },
        _clearSound: function(DD) {
          /MSIE |Trident\//.test(UD._navigator && UD._navigator.userAgent) || (DD.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var dD = function(DD) {
        this._parent = DD, this.init()
      };
      dD.prototype = {
        init: function() {
          var DD = this,
            JD = DD._parent;
          return DD._muted = JD._muted, DD._loop = JD._loop, DD._volume = JD._volume, DD._rate = JD._rate, DD._seek = 0, DD.Ej = !0, DD._ended = !0, DD._sprite = "__default", DD._id = ++UD._counter, JD._sounds.push(DD), DD.create(), DD
        },
        create: function() {
          var DD = this,
            JD = DD._parent,
            FD = UD._muted || DD._muted || DD._parent._muted ? 0 : DD._volume;
          return JD._webAudio ? (DD._node = "undefined" === typeof UD.ctx.createGain ? UD.ctx.createGainNode() : UD.ctx.createGain(), DD._node.gain.setValueAtTime(FD, UD.ctx.currentTime), DD._node.paused = !0, DD._node.connect(UD.masterGain)) : UD.noAudio || (DD._node = UD._obtainHtml5Audio(), DD._errorFn = DD._errorListener.bind(DD), DD._node.addEventListener("error", DD._errorFn, !1), DD._loadFn = DD._loadListener.bind(DD), DD._node.addEventListener(UD._canPlayEvent, DD._loadFn, !1), DD._endFn = DD._endListener.bind(DD), DD._node.addEventListener("ended", DD._endFn, !1), DD._node.src = JD._src, DD._node.preload = !0 === JD._preload ? "auto" : JD._preload, DD._node.volume = FD * UD.volume(), DD._node.load()), DD
        },
        reset: function() {
          var DD = this,
            JD = DD._parent;
          return DD._muted = JD._muted, DD._loop = JD._loop, DD._volume = JD._volume, DD._rate = JD._rate, DD._seek = 0, DD._rateSeek = 0, DD.Ej = !0, DD._ended = !0, DD._sprite = "__default", DD._id = ++UD._counter, DD
        },
        _errorListener: function() {
          var DD = this;
          DD._parent._emit("loaderror", DD._id, DD._node.error ? DD._node.error.code : 0), DD._node.removeEventListener("error", DD._errorFn, !1)
        },
        _loadListener: function() {
          var DD = this,
            JD = DD._parent;
          JD._duration = Math.ceil(10 * DD._node.duration) / 10, 0 === Object.keys(JD._sprite).length && (JD._sprite = {
            __default: [0, 1e3 * JD._duration]
          }), "loaded" !== JD._state && (JD._state = "loaded", JD._emit("load"), JD._loadQueue()), DD._node.removeEventListener(UD._canPlayEvent, DD._loadFn, !1)
        },
        _endListener: function() {
          var DD = this,
            JD = DD._parent;
          JD._duration === 1 / 0 && (JD._duration = Math.ceil(10 * DD._node.duration) / 10, JD._sprite.__default[1] === 1 / 0 && (JD._sprite.__default[1] = 1e3 * JD._duration), JD._ended(DD)), DD._node.removeEventListener("ended", DD._endFn, !1)
        }
      };
      var uD = {},
        pD = function(DD) {
          var JD = DD._src;
          if (uD[JD]) return DD._duration = uD[JD].duration, void tD(DD);
          if (/^data:[^;]+;base64,/.test(JD)) {
            for (var FD = atob(JD.split(",")[1]), kD = new Uint8Array(FD.length), sD = 0; sD < FD.length; ++sD) kD[sD] = FD.charCodeAt(sD);
            jD(kD.buffer, DD)
          } else {
            var UD = new XMLHttpRequest;
            UD.open(DD._xhr.method, JD, !0), UD.withCredentials = DD._xhr.withCredentials, UD.responseType = "arraybuffer", DD._xhr.headers && Object.keys(DD._xhr.headers).forEach((function(JD) {
              UD.setRequestHeader(JD, DD._xhr.headers[JD])
            })), UD.onload = function() {
              var JD = (UD.status + "")[0];
              "0" === JD || "2" === JD || "3" === JD ? jD(UD.response, DD) : DD._emit("loaderror", null, "Failed loading audio file with status: " + UD.status + ".")
            }, UD.onerror = function() {
              DD._webAudio && (DD._html5 = !0, DD._webAudio = !1, DD._sounds = [], delete uD[JD], DD.load())
            }, zD(UD)
          }
        },
        zD = function(DD) {
          try {
            DD.send()
          } catch (JD) {
            DD.onerror()
          }
        },
        jD = function(DD, JD) {
          var FD = function() {
              JD._emit("loaderror", null, "Decoding audio data failed.")
            },
            kD = function(DD) {
              DD && JD._sounds.length > 0 ? (uD[JD._src] = DD, tD(JD, DD)) : FD()
            };
          "undefined" !== typeof Promise && 1 === UD.ctx.decodeAudioData.length ? UD.ctx.decodeAudioData(DD).then(kD).catch(FD) : UD.ctx.decodeAudioData(DD, kD, FD)
        },
        tD = function(DD, JD) {
          JD && !DD._duration && (DD._duration = JD.duration), 0 === Object.keys(DD._sprite).length && (DD._sprite = {
            __default: [0, 1e3 * DD._duration]
          }), "loaded" !== DD._state && (DD._state = "loaded", DD._emit("load"), DD._loadQueue())
        },
        eD = function() {
          if (UD.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? UD.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? UD.ctx = new webkitAudioContext : UD.usingWebAudio = !1
            } catch (sD) {
              UD.usingWebAudio = !1
            }
            UD.ctx || (UD.usingWebAudio = !1);
            var DD = /iP(hone|od|ad)/.test(UD._navigator && UD._navigator.platform),
              JD = UD._navigator && UD._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              FD = JD ? parseInt(JD[1], 10) : null;
            if (DD && FD && FD < 9) {
              var kD = /safari/.test(UD._navigator && UD._navigator.userAgent.toLowerCase());
              UD._navigator && !kD && (UD.usingWebAudio = !1)
            }
            UD.usingWebAudio && (UD.masterGain = "undefined" === typeof UD.ctx.createGain ? UD.ctx.createGainNode() : UD.ctx.createGain(), UD.masterGain.gain.setValueAtTime(UD._muted ? 0 : UD._volume, UD.ctx.currentTime), UD.masterGain.connect(UD.ctx.destination)), UD._setup()
          }
        };
      void 0 === (kD = function() {
        return {
          Howler: UD,
          Howl: xD
        }
      }.apply(JD, [])) || (DD.exports = kD), JD.Howler = UD, JD.Howl = xD, "undefined" !== typeof FD.g ? (FD.g.HowlerGlobal = sD, FD.g.Howler = UD, FD.g.Howl = xD, FD.g.Sound = dD) : "undefined" !== typeof window && (window.HowlerGlobal = sD, window.Howler = UD, window.Howl = xD, window.Sound = dD)
    }(),
    function() {
      var DD;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(DD) {
        var JD = this;
        if (!JD.ctx || !JD.ctx.listener) return JD;
        for (var FD = JD._howls.length - 1; FD >= 0; FD--) JD._howls[FD].stereo(DD);
        return JD
      }, HowlerGlobal.prototype.pos = function(DD, JD, FD) {
        var kD = this;
        return kD.ctx && kD.ctx.listener ? (JD = "number" !== typeof JD ? kD._pos[1] : JD, FD = "number" !== typeof FD ? kD._pos[2] : FD, "number" !== typeof DD ? kD._pos : (kD._pos = [DD, JD, FD], "undefined" !== typeof kD.ctx.listener.positionX ? (kD.ctx.listener.positionX.setTargetAtTime(kD._pos[0], Howler.ctx.currentTime, .1), kD.ctx.listener.positionY.setTargetAtTime(kD._pos[1], Howler.ctx.currentTime, .1), kD.ctx.listener.positionZ.setTargetAtTime(kD._pos[2], Howler.ctx.currentTime, .1)) : kD.ctx.listener.setPosition(kD._pos[0], kD._pos[1], kD._pos[2]), kD)) : kD
      }, HowlerGlobal.prototype.orientation = function(DD, JD, FD, kD, sD, UD) {
        var xD = this;
        if (!xD.ctx || !xD.ctx.listener) return xD;
        var dD = xD._orientation;
        return JD = "number" !== typeof JD ? dD[1] : JD, FD = "number" !== typeof FD ? dD[2] : FD, kD = "number" !== typeof kD ? dD[3] : kD, sD = "number" !== typeof sD ? dD[4] : sD, UD = "number" !== typeof UD ? dD[5] : UD, "number" !== typeof DD ? dD : (xD._orientation = [DD, JD, FD, kD, sD, UD], "undefined" !== typeof xD.ctx.listener.forwardX ? (xD.ctx.listener.forwardX.setTargetAtTime(DD, Howler.ctx.currentTime, .1), xD.ctx.listener.forwardY.setTargetAtTime(JD, Howler.ctx.currentTime, .1), xD.ctx.listener.forwardZ.setTargetAtTime(FD, Howler.ctx.currentTime, .1), xD.ctx.listener.upX.setTargetAtTime(kD, Howler.ctx.currentTime, .1), xD.ctx.listener.upY.setTargetAtTime(sD, Howler.ctx.currentTime, .1), xD.ctx.listener.upZ.setTargetAtTime(UD, Howler.ctx.currentTime, .1)) : xD.ctx.listener.setOrientation(DD, JD, FD, kD, sD, UD), xD)
      }, Howl.prototype.init = (DD = Howl.prototype.init, function(JD) {
        var FD = this;
        return FD._orientation = JD.orientation || [1, 0, 0], FD._stereo = JD.stereo || null, FD._pos = JD.pos || null, FD._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof JD.coneInnerAngle ? JD.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof JD.coneOuterAngle ? JD.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof JD.coneOuterGain ? JD.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof JD.distanceModel ? JD.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof JD.maxDistance ? JD.maxDistance : 1e4,
          panningModel: "undefined" !== typeof JD.panningModel ? JD.panningModel : "HRTF",
          refDistance: "undefined" !== typeof JD.refDistance ? JD.refDistance : 1,
          rolloffFactor: "undefined" !== typeof JD.rolloffFactor ? JD.rolloffFactor : 1
        }, FD._onstereo = JD.onstereo ? [{
          Gj: JD.onstereo
        }] : [], FD._onpos = JD.onpos ? [{
          Gj: JD.onpos
        }] : [], FD._onorientation = JD.onorientation ? [{
          Gj: JD.onorientation
        }] : [], DD.call(this, JD)
      }), Howl.prototype.stereo = function(DD, FD) {
        var kD = this;
        if (!kD._webAudio) return kD;
        if ("loaded" !== kD._state) return kD._queue.push({
          event: "stereo",
          action: function() {
            kD.stereo(DD, FD)
          }
        }), kD;
        var sD = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof FD) {
          if ("number" !== typeof DD) return kD._stereo;
          kD._stereo = DD, kD._pos = [DD, 0, 0]
        }
        for (var UD = kD._getSoundIds(FD), xD = 0; xD < UD.length; xD++) {
          var dD = kD._soundById(UD[xD]);
          if (dD) {
            if ("number" !== typeof DD) return dD._stereo;
            dD._stereo = DD, dD._pos = [DD, 0, 0], dD._node && (dD._pannerAttr.panningModel = "equalpower", dD._panner && dD._panner.pan || JD(dD, sD), "spatial" === sD ? "undefined" !== typeof dD._panner.positionX ? (dD._panner.positionX.setValueAtTime(DD, Howler.ctx.currentTime), dD._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), dD._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : dD._panner.setPosition(DD, 0, 0) : dD._panner.pan.setValueAtTime(DD, Howler.ctx.currentTime)), kD._emit("stereo", dD._id)
          }
        }
        return kD
      }, Howl.prototype.pos = function(DD, FD, kD, sD) {
        var UD = this;
        if (!UD._webAudio) return UD;
        if ("loaded" !== UD._state) return UD._queue.push({
          event: "pos",
          action: function() {
            UD.pos(DD, FD, kD, sD)
          }
        }), UD;
        if (FD = "number" !== typeof FD ? 0 : FD, kD = "number" !== typeof kD ? -.5 : kD, "undefined" === typeof sD) {
          if ("number" !== typeof DD) return UD._pos;
          UD._pos = [DD, FD, kD]
        }
        for (var xD = UD._getSoundIds(sD), dD = 0; dD < xD.length; dD++) {
          var uD = UD._soundById(xD[dD]);
          if (uD) {
            if ("number" !== typeof DD) return uD._pos;
            uD._pos = [DD, FD, kD], uD._node && (uD._panner && !uD._panner.pan || JD(uD, "spatial"), "undefined" !== typeof uD._panner.positionX ? (uD._panner.positionX.setValueAtTime(DD, Howler.ctx.currentTime), uD._panner.positionY.setValueAtTime(FD, Howler.ctx.currentTime), uD._panner.positionZ.setValueAtTime(kD, Howler.ctx.currentTime)) : uD._panner.setPosition(DD, FD, kD)), UD._emit("pos", uD._id)
          }
        }
        return UD
      }, Howl.prototype.orientation = function(DD, FD, kD, sD) {
        var UD = this;
        if (!UD._webAudio) return UD;
        if ("loaded" !== UD._state) return UD._queue.push({
          event: "orientation",
          action: function() {
            UD.orientation(DD, FD, kD, sD)
          }
        }), UD;
        if (FD = "number" !== typeof FD ? UD._orientation[1] : FD, kD = "number" !== typeof kD ? UD._orientation[2] : kD, "undefined" === typeof sD) {
          if ("number" !== typeof DD) return UD._orientation;
          UD._orientation = [DD, FD, kD]
        }
        for (var xD = UD._getSoundIds(sD), dD = 0; dD < xD.length; dD++) {
          var uD = UD._soundById(xD[dD]);
          if (uD) {
            if ("number" !== typeof DD) return uD._orientation;
            uD._orientation = [DD, FD, kD], uD._node && (uD._panner || (uD._pos || (uD._pos = UD._pos || [0, 0, -.5]), JD(uD, "spatial")), "undefined" !== typeof uD._panner.orientationX ? (uD._panner.orientationX.setValueAtTime(DD, Howler.ctx.currentTime), uD._panner.orientationY.setValueAtTime(FD, Howler.ctx.currentTime), uD._panner.orientationZ.setValueAtTime(kD, Howler.ctx.currentTime)) : uD._panner.setOrientation(DD, FD, kD)), UD._emit("orientation", uD._id)
          }
        }
        return UD
      }, Howl.prototype.pannerAttr = function() {
        var DD, FD, kD, sD = this,
          UD = arguments;
        if (!sD._webAudio) return sD;
        if (0 === UD.length) return sD._pannerAttr;
        if (1 === UD.length) {
          if ("object" !== typeof UD[0]) return (kD = sD._soundById(parseInt(UD[0], 10))) ? kD._pannerAttr : sD._pannerAttr;
          DD = UD[0], "undefined" === typeof FD && (DD.pannerAttr || (DD.pannerAttr = {
            coneInnerAngle: DD.coneInnerAngle,
            coneOuterAngle: DD.coneOuterAngle,
            coneOuterGain: DD.coneOuterGain,
            distanceModel: DD.distanceModel,
            maxDistance: DD.maxDistance,
            refDistance: DD.refDistance,
            rolloffFactor: DD.rolloffFactor,
            panningModel: DD.panningModel
          }), sD._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof DD.pannerAttr.coneInnerAngle ? DD.pannerAttr.coneInnerAngle : sD._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof DD.pannerAttr.coneOuterAngle ? DD.pannerAttr.coneOuterAngle : sD._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof DD.pannerAttr.coneOuterGain ? DD.pannerAttr.coneOuterGain : sD._coneOuterGain,
            distanceModel: "undefined" !== typeof DD.pannerAttr.distanceModel ? DD.pannerAttr.distanceModel : sD._distanceModel,
            maxDistance: "undefined" !== typeof DD.pannerAttr.maxDistance ? DD.pannerAttr.maxDistance : sD._maxDistance,
            refDistance: "undefined" !== typeof DD.pannerAttr.refDistance ? DD.pannerAttr.refDistance : sD._refDistance,
            rolloffFactor: "undefined" !== typeof DD.pannerAttr.rolloffFactor ? DD.pannerAttr.rolloffFactor : sD._rolloffFactor,
            panningModel: "undefined" !== typeof DD.pannerAttr.panningModel ? DD.pannerAttr.panningModel : sD._panningModel
          })
        } else 2 === UD.length && (DD = UD[0], FD = parseInt(UD[1], 10));
        for (var xD = sD._getSoundIds(FD), dD = 0; dD < xD.length; dD++)
          if (kD = sD._soundById(xD[dD])) {
            var uD = kD._pannerAttr;
            uD = {
              coneInnerAngle: "undefined" !== typeof DD.coneInnerAngle ? DD.coneInnerAngle : uD.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof DD.coneOuterAngle ? DD.coneOuterAngle : uD.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof DD.coneOuterGain ? DD.coneOuterGain : uD.coneOuterGain,
              distanceModel: "undefined" !== typeof DD.distanceModel ? DD.distanceModel : uD.distanceModel,
              maxDistance: "undefined" !== typeof DD.maxDistance ? DD.maxDistance : uD.maxDistance,
              refDistance: "undefined" !== typeof DD.refDistance ? DD.refDistance : uD.refDistance,
              rolloffFactor: "undefined" !== typeof DD.rolloffFactor ? DD.rolloffFactor : uD.rolloffFactor,
              panningModel: "undefined" !== typeof DD.panningModel ? DD.panningModel : uD.panningModel
            };
            var pD = kD._panner;
            pD ? (pD.coneInnerAngle = uD.coneInnerAngle, pD.coneOuterAngle = uD.coneOuterAngle, pD.coneOuterGain = uD.coneOuterGain, pD.distanceModel = uD.distanceModel, pD.maxDistance = uD.maxDistance, pD.refDistance = uD.refDistance, pD.rolloffFactor = uD.rolloffFactor, pD.panningModel = uD.panningModel) : (kD._pos || (kD._pos = sD._pos || [0, 0, -.5]), JD(kD, "spatial"))
          } return sD
      }, Sound.prototype.init = function(DD) {
        return function() {
          var JD = this,
            FD = JD._parent;
          JD._orientation = FD._orientation, JD._stereo = FD._stereo, JD._pos = FD._pos, JD._pannerAttr = FD._pannerAttr, DD.call(this), JD._stereo ? FD.stereo(JD._stereo) : JD._pos && FD.pos(JD._pos[0], JD._pos[1], JD._pos[2], JD._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(DD) {
        return function() {
          var JD = this,
            FD = JD._parent;
          return JD._orientation = FD._orientation, JD._stereo = FD._stereo, JD._pos = FD._pos, JD._pannerAttr = FD._pannerAttr, JD._stereo ? FD.stereo(JD._stereo) : JD._pos ? FD.pos(JD._pos[0], JD._pos[1], JD._pos[2], JD._id) : JD._panner && (JD._panner.disconnect(0), JD._panner = void 0, FD._refreshBuffer(JD)), DD.call(this)
        }
      }(Sound.prototype.reset);
      var JD = function(DD, JD) {
        "spatial" === (JD = JD || "spatial") ? (DD._panner = Howler.ctx.createPanner(), DD._panner.coneInnerAngle = DD._pannerAttr.coneInnerAngle, DD._panner.coneOuterAngle = DD._pannerAttr.coneOuterAngle, DD._panner.coneOuterGain = DD._pannerAttr.coneOuterGain, DD._panner.distanceModel = DD._pannerAttr.distanceModel, DD._panner.maxDistance = DD._pannerAttr.maxDistance, DD._panner.refDistance = DD._pannerAttr.refDistance, DD._panner.rolloffFactor = DD._pannerAttr.rolloffFactor, DD._panner.panningModel = DD._pannerAttr.panningModel, "undefined" !== typeof DD._panner.positionX ? (DD._panner.positionX.setValueAtTime(DD._pos[0], Howler.ctx.currentTime), DD._panner.positionY.setValueAtTime(DD._pos[1], Howler.ctx.currentTime), DD._panner.positionZ.setValueAtTime(DD._pos[2], Howler.ctx.currentTime)) : DD._panner.setPosition(DD._pos[0], DD._pos[1], DD._pos[2]), "undefined" !== typeof DD._panner.orientationX ? (DD._panner.orientationX.setValueAtTime(DD._orientation[0], Howler.ctx.currentTime), DD._panner.orientationY.setValueAtTime(DD._orientation[1], Howler.ctx.currentTime), DD._panner.orientationZ.setValueAtTime(DD._orientation[2], Howler.ctx.currentTime)) : DD._panner.setOrientation(DD._orientation[0], DD._orientation[1], DD._orientation[2])) : (DD._panner = Howler.ctx.createStereoPanner(), DD._panner.pan.setValueAtTime(DD._stereo, Howler.ctx.currentTime)), DD._panner.connect(DD._node), DD.Ej || DD._parent.pause(DD._id, !0).play(DD._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);