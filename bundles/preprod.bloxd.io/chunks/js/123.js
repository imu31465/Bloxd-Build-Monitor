/*! For license information please see tjvbl.123.5c6a38b6.chunk.js.LICENSE.txt */
export const id = 123;
export const ids = [123];
export const modules = {
  6575: (FF, cF, IF) => {
    var KF;
    ! function() {
      var sF = function() {
        this.init()
      };
      sF.prototype = {
        init: function() {
          var FF = this || AF;
          return FF._counter = 1e3, FF._html5AudioPool = [], FF.html5PoolSize = 10, FF._codecs = {}, FF._howls = [], FF._muted = !1, FF._volume = 1, FF._canPlayEvent = "canplaythrough", FF._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, FF.masterGain = null, FF.noAudio = !1, FF.usingWebAudio = !0, FF.autoSuspend = !0, FF.ctx = null, FF.autoUnlock = !0, FF._setup(), FF
        },
        volume: function(FF) {
          var cF = this || AF;
          if (FF = parseFloat(FF), cF.ctx || QF(), "undefined" !== typeof FF && FF >= 0 && FF <= 1) {
            if (cF._volume = FF, cF._muted) return cF;
            cF.usingWebAudio && cF.masterGain.gain.setValueAtTime(FF, AF.ctx.currentTime);
            for (var IF = 0; IF < cF._howls.length; IF++)
              if (!cF._howls[IF]._webAudio)
                for (var KF = cF._howls[IF]._getSoundIds(), sF = 0; sF < KF.length; sF++) {
                  var uF = cF._howls[IF]._soundById(KF[sF]);
                  uF && uF._node && (uF._node.volume = uF._volume * FF)
                }
            return cF
          }
          return cF._volume
        },
        mute: function(FF) {
          var cF = this || AF;
          cF.ctx || QF(), cF._muted = FF, cF.usingWebAudio && cF.masterGain.gain.setValueAtTime(FF ? 0 : cF._volume, AF.ctx.currentTime);
          for (var IF = 0; IF < cF._howls.length; IF++)
            if (!cF._howls[IF]._webAudio)
              for (var KF = cF._howls[IF]._getSoundIds(), sF = 0; sF < KF.length; sF++) {
                var uF = cF._howls[IF]._soundById(KF[sF]);
                uF && uF._node && (uF._node.muted = !!FF || uF._muted)
              }
          return cF
        },
        stop: function() {
          for (var FF = this || AF, cF = 0; cF < FF._howls.length; cF++) FF._howls[cF].stop();
          return FF
        },
        unload: function() {
          for (var FF = this || AF, cF = FF._howls.length - 1; cF >= 0; cF--) FF._howls[cF].unload();
          return FF.usingWebAudio && FF.ctx && "undefined" !== typeof FF.ctx.close && (FF.ctx.close(), FF.ctx = null, QF()), FF
        },
        codecs: function(FF) {
          return (this || AF)._codecs[FF.replace(/^x-/, "")]
        },
        _setup: function() {
          var FF = this || AF;
          if (FF.state = FF.ctx && FF.ctx.state || "suspended", FF._autoSuspend(), !FF.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (FF._canPlayEvent = "canplay")
            } catch (cF) {
              FF.noAudio = !0
            } else FF.noAudio = !0;
          try {
            (new Audio).muted && (FF.noAudio = !0)
          } catch (cF) {}
          return FF.noAudio || FF._setupCodecs(), FF
        },
        _setupCodecs: function() {
          var FF = this || AF,
            cF = null;
          try {
            cF = "undefined" !== typeof Audio ? new Audio : null
          } catch (rF) {
            return FF
          }
          if (!cF || "function" !== typeof cF.canPlayType) return FF;
          var IF = cF.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            KF = FF._navigator ? FF._navigator.userAgent : "",
            sF = KF.match(/OPR\/([0-6].)/g),
            uF = sF && parseInt(sF[0].split("/")[1], 10) < 33,
            iF = -1 !== KF.indexOf("Safari") && -1 === KF.indexOf("Chrome"),
            bF = KF.match(/Version\/(.*?) /),
            oF = iF && bF && parseInt(bF[1], 10) < 15;
          return FF._codecs = {
            mp3: !(uF || !IF && !cF.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!IF,
            opus: !!cF.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!cF.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!cF.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(cF.canPlayType('audio/wav; codecs="1"') || cF.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!cF.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!cF.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(cF.canPlayType("audio/x-m4a;") || cF.canPlayType("audio/m4a;") || cF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(cF.canPlayType("audio/x-m4b;") || cF.canPlayType("audio/m4b;") || cF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(cF.canPlayType("audio/x-mp4;") || cF.canPlayType("audio/mp4;") || cF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(oF || !cF.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(oF || !cF.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!cF.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(cF.canPlayType("audio/x-flac;") || cF.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, FF
        },
        _unlockAudio: function() {
          var FF = this || AF;
          if (!FF._audioUnlocked && FF.ctx) {
            FF._audioUnlocked = !1, FF.autoUnlock = !1, FF._mobileUnloaded || 44100 === FF.ctx.sampleRate || (FF._mobileUnloaded = !0, FF.unload()), FF._scratchBuffer = FF.ctx.createBuffer(1, 1, 22050);
            var cF = function(IF) {
              for (; FF._html5AudioPool.length < FF.html5PoolSize;) try {
                var KF = new Audio;
                KF._unlocked = !0, FF._releaseHtml5Audio(KF)
              } catch (IF) {
                FF.noAudio = !0;
                break
              }
              for (var sF = 0; sF < FF._howls.length; sF++)
                if (!FF._howls[sF]._webAudio)
                  for (var AF = FF._howls[sF]._getSoundIds(), uF = 0; uF < AF.length; uF++) {
                    var iF = FF._howls[sF]._soundById(AF[uF]);
                    iF && iF._node && !iF._node._unlocked && (iF._node._unlocked = !0, iF._node.load())
                  }
              FF._autoResume();
              var bF = FF.ctx.createBufferSource();
              bF.buffer = FF._scratchBuffer, bF.connect(FF.ctx.destination), "undefined" === typeof bF.start ? bF.noteOn(0) : bF.start(0), "function" === typeof FF.ctx.resume && FF.ctx.resume(), bF.onended = function() {
                bF.disconnect(0), FF._audioUnlocked = !0, document.removeEventListener("touchstart", cF, !0), document.removeEventListener("touchend", cF, !0), document.removeEventListener("click", cF, !0), document.removeEventListener("keydown", cF, !0);
                for (var IF = 0; IF < FF._howls.length; IF++) FF._howls[IF]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", cF, !0), document.addEventListener("touchend", cF, !0), document.addEventListener("click", cF, !0), document.addEventListener("keydown", cF, !0), FF
          }
        },
        _obtainHtml5Audio: function() {
          var FF = this || AF;
          if (FF._html5AudioPool.length) return FF._html5AudioPool.pop();
          var cF = (new Audio).play();
          return cF && "undefined" !== typeof Promise && (cF instanceof Promise || "function" === typeof cF.then) && cF.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(FF) {
          var cF = this || AF;
          return FF._unlocked && cF._html5AudioPool.push(FF), cF
        },
        _autoSuspend: function() {
          var FF = this;
          if (FF.autoSuspend && FF.ctx && "undefined" !== typeof FF.ctx.suspend && AF.usingWebAudio) {
            for (var cF = 0; cF < FF._howls.length; cF++)
              if (FF._howls[cF]._webAudio)
                for (var IF = 0; IF < FF._howls[cF]._sounds.length; IF++)
                  if (!FF._howls[cF]._sounds[IF].hG) return FF;
            return FF._suspendTimer && clearTimeout(FF._suspendTimer), FF._suspendTimer = setTimeout((function() {
              if (FF.autoSuspend) {
                FF._suspendTimer = null, FF.state = "suspending";
                var cF = function() {
                  FF.state = "suspended", FF._resumeAfterSuspend && (delete FF._resumeAfterSuspend, FF._autoResume())
                };
                FF.ctx.suspend().then(cF, cF)
              }
            }), 3e4), FF
          }
        },
        _autoResume: function() {
          var FF = this;
          if (FF.ctx && "undefined" !== typeof FF.ctx.resume && AF.usingWebAudio) return "running" === FF.state && "interrupted" !== FF.ctx.state && FF._suspendTimer ? (clearTimeout(FF._suspendTimer), FF._suspendTimer = null) : "suspended" === FF.state || "running" === FF.state && "interrupted" === FF.ctx.state ? (FF.ctx.resume().then((function() {
            FF.state = "running";
            for (var cF = 0; cF < FF._howls.length; cF++) FF._howls[cF]._emit("resume")
          })), FF._suspendTimer && (clearTimeout(FF._suspendTimer), FF._suspendTimer = null)) : "suspending" === FF.state && (FF._resumeAfterSuspend = !0), FF
        }
      };
      var AF = new sF,
        uF = function(FF) {
          FF.src && 0 !== FF.src.length ? this.init(FF) : console.error("An array of source files must be passed with any new Howl.")
        };
      uF.prototype = {
        init: function(FF) {
          var cF = this;
          return AF.ctx || QF(), cF._autoplay = FF.autoplay || !1, cF._format = "string" !== typeof FF.format ? FF.format : [FF.format], cF._html5 = FF.html5 || !1, cF._muted = FF.mute || !1, cF._loop = FF.loop || !1, cF._pool = FF.pool || 5, cF._preload = "boolean" !== typeof FF.preload && "metadata" !== FF.preload || FF.preload, cF._rate = FF.rate || 1, cF._sprite = FF.sprite || {}, cF._src = "string" !== typeof FF.src ? FF.src : [FF.src], cF._volume = void 0 !== FF.volume ? FF.volume : 1, cF._xhr = {
            method: FF.xhr && FF.xhr.method ? FF.xhr.method : "GET",
            headers: FF.xhr && FF.xhr.headers ? FF.xhr.headers : null,
            withCredentials: !(!FF.xhr || !FF.xhr.withCredentials) && FF.xhr.withCredentials
          }, cF._duration = 0, cF._state = "unloaded", cF._sounds = [], cF._endTimers = {}, cF._queue = [], cF._playLock = !1, cF._onend = FF.onend ? [{
            fG: FF.onend
          }] : [], cF._onfade = FF.onfade ? [{
            fG: FF.onfade
          }] : [], cF._onload = FF.onload ? [{
            fG: FF.onload
          }] : [], cF._onloaderror = FF.onloaderror ? [{
            fG: FF.onloaderror
          }] : [], cF._onplayerror = FF.onplayerror ? [{
            fG: FF.onplayerror
          }] : [], cF._onpause = FF.onpause ? [{
            fG: FF.onpause
          }] : [], cF._onplay = FF.onplay ? [{
            fG: FF.onplay
          }] : [], cF._onstop = FF.onstop ? [{
            fG: FF.onstop
          }] : [], cF._onmute = FF.onmute ? [{
            fG: FF.onmute
          }] : [], cF._onvolume = FF.onvolume ? [{
            fG: FF.onvolume
          }] : [], cF._onrate = FF.onrate ? [{
            fG: FF.onrate
          }] : [], cF._onseek = FF.onseek ? [{
            fG: FF.onseek
          }] : [], cF._onunlock = FF.onunlock ? [{
            fG: FF.onunlock
          }] : [], cF._onresume = [], cF._webAudio = AF.usingWebAudio && !cF._html5, "undefined" !== typeof AF.ctx && AF.ctx && AF.autoUnlock && AF._unlockAudio(), AF._howls.push(cF), cF._autoplay && cF._queue.push({
            event: "play",
            action: function() {
              cF.play()
            }
          }), cF._preload && "none" !== cF._preload && cF.load(), cF
        },
        load: function() {
          var FF = this,
            cF = null;
          if (AF.noAudio) FF._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof FF._src && (FF._src = [FF._src]);
            for (var IF = 0; IF < FF._src.length; IF++) {
              var KF, sF;
              if (FF._format && FF._format[IF]) KF = FF._format[IF];
              else {
                if ("string" !== typeof(sF = FF._src[IF])) {
                  FF._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(KF = /^data:audio\/([^;,]+);/i.exec(sF)) || (KF = /\.([^.]+)$/.exec(sF.split("?", 1)[0])), KF && (KF = KF[1].toLowerCase())
              }
              if (KF || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), KF && AF.codecs(KF)) {
                cF = FF._src[IF];
                break
              }
            }
            if (cF) return FF._src = cF, FF._state = "loading", "https:" === window.location.protocol && "http:" === cF.slice(0, 5) && (FF._html5 = !0, FF._webAudio = !1), new iF(FF), FF._webAudio && oF(FF), FF;
            FF._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(FF, cF) {
          var IF = this,
            KF = null;
          if ("number" === typeof FF) KF = FF, FF = null;
          else {
            if ("string" === typeof FF && "loaded" === IF._state && !IF._sprite[FF]) return null;
            if ("undefined" === typeof FF && (FF = "__default", !IF._playLock)) {
              for (var sF = 0, uF = 0; uF < IF._sounds.length; uF++) IF._sounds[uF].hG && !IF._sounds[uF]._ended && (sF++, KF = IF._sounds[uF]._id);
              1 === sF ? FF = null : KF = null
            }
          }
          var iF = KF ? IF._soundById(KF) : IF._inactiveSound();
          if (!iF) return null;
          if (KF && !FF && (FF = iF._sprite || "__default"), "loaded" !== IF._state) {
            iF._sprite = FF, iF._ended = !1;
            var bF = iF._id;
            return IF._queue.push({
              event: "play",
              action: function() {
                IF.play(bF)
              }
            }), bF
          }
          if (KF && !iF.hG) return cF || IF._loadQueue("play"), iF._id;
          IF._webAudio && AF._autoResume();
          var oF = Math.max(0, iF._seek > 0 ? iF._seek : IF._sprite[FF][0] / 1e3),
            rF = Math.max(0, (IF._sprite[FF][0] + IF._sprite[FF][1]) / 1e3 - oF),
            GF = 1e3 * rF / Math.abs(iF._rate),
            kF = IF._sprite[FF][0] / 1e3,
            QF = (IF._sprite[FF][0] + IF._sprite[FF][1]) / 1e3;
          iF._sprite = FF, iF._ended = !1;
          var YF = function() {
            iF.hG = !1, iF._seek = oF, iF._start = kF, iF._stop = QF, iF._loop = !(!iF._loop && !IF._sprite[FF][2])
          };
          if (!(oF >= QF)) {
            var zF = iF._node;
            if (IF._webAudio) {
              var BF = function() {
                IF._playLock = !1, YF(), IF._refreshBuffer(iF);
                var FF = iF._muted || IF._muted ? 0 : iF._volume;
                zF.gain.setValueAtTime(FF, AF.ctx.currentTime), iF._playStart = AF.ctx.currentTime, "undefined" === typeof zF.bufferSource.start ? iF._loop ? zF.bufferSource.noteGrainOn(0, oF, 86400) : zF.bufferSource.noteGrainOn(0, oF, rF) : iF._loop ? zF.bufferSource.start(0, oF, 86400) : zF.bufferSource.start(0, oF, rF), GF !== 1 / 0 && (IF._endTimers[iF._id] = setTimeout(IF._ended.bind(IF, iF), GF)), cF || setTimeout((function() {
                  IF._emit("play", iF._id), IF._loadQueue()
                }), 0)
              };
              "running" === AF.state && "interrupted" !== AF.ctx.state ? BF() : (IF._playLock = !0, IF.once("resume", BF), IF._clearTimer(iF._id))
            } else {
              var JF = function() {
                zF.currentTime = oF, zF.muted = iF._muted || IF._muted || AF._muted || zF.muted, zF.volume = iF._volume * AF.volume(), zF.playbackRate = iF._rate;
                try {
                  var KF = zF.play();
                  if (KF && "undefined" !== typeof Promise && (KF instanceof Promise || "function" === typeof KF.then) ? (IF._playLock = !0, YF(), KF.then((function() {
                      IF._playLock = !1, zF._unlocked = !0, cF ? IF._loadQueue() : IF._emit("play", iF._id)
                    })).catch((function() {
                      IF._playLock = !1, IF._emit("playerror", iF._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), iF._ended = !0, iF.hG = !0
                    }))) : cF || (IF._playLock = !1, YF(), IF._emit("play", iF._id)), zF.playbackRate = iF._rate, zF.paused) return void IF._emit("playerror", iF._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== FF || iF._loop ? IF._endTimers[iF._id] = setTimeout(IF._ended.bind(IF, iF), GF) : (IF._endTimers[iF._id] = function() {
                    IF._ended(iF), zF.removeEventListener("ended", IF._endTimers[iF._id], !1)
                  }, zF.addEventListener("ended", IF._endTimers[iF._id], !1))
                } catch (sF) {
                  IF._emit("playerror", iF._id, sF)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === zF.src && (zF.src = IF._src, zF.load());
              var SF = window && window.ejecta || !zF.readyState && AF._navigator.isCocoonJS;
              if (zF.readyState >= 3 || SF) JF();
              else {
                IF._playLock = !0, IF._state = "loading";
                var VF = function() {
                  IF._state = "loaded", JF(), zF.removeEventListener(AF._canPlayEvent, VF, !1)
                };
                zF.addEventListener(AF._canPlayEvent, VF, !1), IF._clearTimer(iF._id)
              }
            }
            return iF._id
          }
          IF._ended(iF)
        },
        pause: function(FF) {
          var cF = this;
          if ("loaded" !== cF._state || cF._playLock) return cF._queue.push({
            event: "pause",
            action: function() {
              cF.pause(FF)
            }
          }), cF;
          for (var IF = cF._getSoundIds(FF), KF = 0; KF < IF.length; KF++) {
            cF._clearTimer(IF[KF]);
            var sF = cF._soundById(IF[KF]);
            if (sF && !sF.hG && (sF._seek = cF.seek(IF[KF]), sF._rateSeek = 0, sF.hG = !0, cF._stopFade(IF[KF]), sF._node))
              if (cF._webAudio) {
                if (!sF._node.bufferSource) continue;
                "undefined" === typeof sF._node.bufferSource.stop ? sF._node.bufferSource.noteOff(0) : sF._node.bufferSource.stop(0), cF._cleanBuffer(sF._node)
              } else isNaN(sF._node.duration) && sF._node.duration !== 1 / 0 || sF._node.pause();
            arguments[1] || cF._emit("pause", sF ? sF._id : null)
          }
          return cF
        },
        stop: function(FF, cF) {
          var IF = this;
          if ("loaded" !== IF._state || IF._playLock) return IF._queue.push({
            event: "stop",
            action: function() {
              IF.stop(FF)
            }
          }), IF;
          for (var KF = IF._getSoundIds(FF), sF = 0; sF < KF.length; sF++) {
            IF._clearTimer(KF[sF]);
            var AF = IF._soundById(KF[sF]);
            AF && (AF._seek = AF._start || 0, AF._rateSeek = 0, AF.hG = !0, AF._ended = !0, IF._stopFade(KF[sF]), AF._node && (IF._webAudio ? AF._node.bufferSource && ("undefined" === typeof AF._node.bufferSource.stop ? AF._node.bufferSource.noteOff(0) : AF._node.bufferSource.stop(0), IF._cleanBuffer(AF._node)) : isNaN(AF._node.duration) && AF._node.duration !== 1 / 0 || (AF._node.currentTime = AF._start || 0, AF._node.pause(), AF._node.duration === 1 / 0 && IF._clearSound(AF._node))), cF || IF._emit("stop", AF._id))
          }
          return IF
        },
        mute: function(FF, cF) {
          var IF = this;
          if ("loaded" !== IF._state || IF._playLock) return IF._queue.push({
            event: "mute",
            action: function() {
              IF.mute(FF, cF)
            }
          }), IF;
          if ("undefined" === typeof cF) {
            if ("boolean" !== typeof FF) return IF._muted;
            IF._muted = FF
          }
          for (var KF = IF._getSoundIds(cF), sF = 0; sF < KF.length; sF++) {
            var uF = IF._soundById(KF[sF]);
            uF && (uF._muted = FF, uF._interval && IF._stopFade(uF._id), IF._webAudio && uF._node ? uF._node.gain.setValueAtTime(FF ? 0 : uF._volume, AF.ctx.currentTime) : uF._node && (uF._node.muted = !!AF._muted || FF), IF._emit("mute", uF._id))
          }
          return IF
        },
        volume: function() {
          var FF, cF, IF, KF = this,
            sF = arguments;
          if (0 === sF.length) return KF._volume;
          if (1 === sF.length || 2 === sF.length && "undefined" === typeof sF[1] ? KF._getSoundIds().indexOf(sF[0]) >= 0 ? cF = parseInt(sF[0], 10) : FF = parseFloat(sF[0]) : sF.length >= 2 && (FF = parseFloat(sF[0]), cF = parseInt(sF[1], 10)), !("undefined" !== typeof FF && FF >= 0 && FF <= 1)) return (IF = cF ? KF._soundById(cF) : KF._sounds[0]) ? IF._volume : 0;
          if ("loaded" !== KF._state || KF._playLock) return KF._queue.push({
            event: "volume",
            action: function() {
              KF.volume.apply(KF, sF)
            }
          }), KF;
          "undefined" === typeof cF && (KF._volume = FF), cF = KF._getSoundIds(cF);
          for (var uF = 0; uF < cF.length; uF++)(IF = KF._soundById(cF[uF])) && (IF._volume = FF, sF[2] || KF._stopFade(cF[uF]), KF._webAudio && IF._node && !IF._muted ? IF._node.gain.setValueAtTime(FF, AF.ctx.currentTime) : IF._node && !IF._muted && (IF._node.volume = FF * AF.volume()), KF._emit("volume", IF._id));
          return KF
        },
        fade: function(FF, cF, IF, KF) {
          var sF = this;
          if ("loaded" !== sF._state || sF._playLock) return sF._queue.push({
            event: "fade",
            action: function() {
              sF.fade(FF, cF, IF, KF)
            }
          }), sF;
          FF = Math.min(Math.max(0, parseFloat(FF)), 1), cF = Math.min(Math.max(0, parseFloat(cF)), 1), IF = parseFloat(IF), sF.volume(FF, KF);
          for (var uF = sF._getSoundIds(KF), iF = 0; iF < uF.length; iF++) {
            var bF = sF._soundById(uF[iF]);
            if (bF) {
              if (KF || sF._stopFade(uF[iF]), sF._webAudio && !bF._muted) {
                var oF = AF.ctx.currentTime,
                  rF = oF + IF / 1e3;
                bF._volume = FF, bF._node.gain.setValueAtTime(FF, oF), bF._node.gain.linearRampToValueAtTime(cF, rF)
              }
              sF._startFadeInterval(bF, FF, cF, IF, uF[iF], "undefined" === typeof KF)
            }
          }
          return sF
        },
        _startFadeInterval: function(FF, cF, IF, KF, sF, AF) {
          var uF = this,
            iF = cF,
            bF = IF - cF,
            oF = Math.abs(bF / .01),
            rF = Math.max(4, oF > 0 ? KF / oF : KF),
            GF = Date.now();
          FF._fadeTo = IF, FF._interval = setInterval((function() {
            var sF = (Date.now() - GF) / KF;
            GF = Date.now(), iF += bF * sF, iF = Math.round(100 * iF) / 100, iF = bF < 0 ? Math.max(IF, iF) : Math.min(IF, iF), uF._webAudio ? FF._volume = iF : uF.volume(iF, FF._id, !0), AF && (uF._volume = iF), (IF < cF && iF <= IF || IF > cF && iF >= IF) && (clearInterval(FF._interval), FF._interval = null, FF._fadeTo = null, uF.volume(IF, FF._id), uF._emit("fade", FF._id))
          }), rF)
        },
        _stopFade: function(FF) {
          var cF = this,
            IF = cF._soundById(FF);
          return IF && IF._interval && (cF._webAudio && IF._node.gain.cancelScheduledValues(AF.ctx.currentTime), clearInterval(IF._interval), IF._interval = null, cF.volume(IF._fadeTo, FF), IF._fadeTo = null, cF._emit("fade", FF)), cF
        },
        loop: function() {
          var FF, cF, IF, KF = this,
            sF = arguments;
          if (0 === sF.length) return KF._loop;
          if (1 === sF.length) {
            if ("boolean" !== typeof sF[0]) return !!(IF = KF._soundById(parseInt(sF[0], 10))) && IF._loop;
            FF = sF[0], KF._loop = FF
          } else 2 === sF.length && (FF = sF[0], cF = parseInt(sF[1], 10));
          for (var AF = KF._getSoundIds(cF), uF = 0; uF < AF.length; uF++)(IF = KF._soundById(AF[uF])) && (IF._loop = FF, KF._webAudio && IF._node && IF._node.bufferSource && (IF._node.bufferSource.loop = FF, FF && (IF._node.bufferSource.loopStart = IF._start || 0, IF._node.bufferSource.loopEnd = IF._stop, KF.playing(AF[uF]) && (KF.pause(AF[uF], !0), KF.play(AF[uF], !0)))));
          return KF
        },
        rate: function() {
          var FF, cF, IF, KF = this,
            sF = arguments;
          if (0 === sF.length) cF = KF._sounds[0]._id;
          else if (1 === sF.length) {
            KF._getSoundIds().indexOf(sF[0]) >= 0 ? cF = parseInt(sF[0], 10) : FF = parseFloat(sF[0])
          } else 2 === sF.length && (FF = parseFloat(sF[0]), cF = parseInt(sF[1], 10));
          if ("number" !== typeof FF) return (IF = KF._soundById(cF)) ? IF._rate : KF._rate;
          if ("loaded" !== KF._state || KF._playLock) return KF._queue.push({
            event: "rate",
            action: function() {
              KF.rate.apply(KF, sF)
            }
          }), KF;
          "undefined" === typeof cF && (KF._rate = FF), cF = KF._getSoundIds(cF);
          for (var uF = 0; uF < cF.length; uF++)
            if (IF = KF._soundById(cF[uF])) {
              KF.playing(cF[uF]) && (IF._rateSeek = KF.seek(cF[uF]), IF._playStart = KF._webAudio ? AF.ctx.currentTime : IF._playStart), IF._rate = FF, KF._webAudio && IF._node && IF._node.bufferSource ? IF._node.bufferSource.playbackRate.setValueAtTime(FF, AF.ctx.currentTime) : IF._node && (IF._node.playbackRate = FF);
              var iF = KF.seek(cF[uF]),
                bF = 1e3 * ((KF._sprite[IF._sprite][0] + KF._sprite[IF._sprite][1]) / 1e3 - iF) / Math.abs(IF._rate);
              !KF._endTimers[cF[uF]] && IF.hG || (KF._clearTimer(cF[uF]), KF._endTimers[cF[uF]] = setTimeout(KF._ended.bind(KF, IF), bF)), KF._emit("rate", IF._id)
            } return KF
        },
        seek: function() {
          var FF, cF, IF = this,
            KF = arguments;
          if (0 === KF.length) IF._sounds.length && (cF = IF._sounds[0]._id);
          else if (1 === KF.length) {
            IF._getSoundIds().indexOf(KF[0]) >= 0 ? cF = parseInt(KF[0], 10) : IF._sounds.length && (cF = IF._sounds[0]._id, FF = parseFloat(KF[0]))
          } else 2 === KF.length && (FF = parseFloat(KF[0]), cF = parseInt(KF[1], 10));
          if ("undefined" === typeof cF) return 0;
          if ("number" === typeof FF && ("loaded" !== IF._state || IF._playLock)) return IF._queue.push({
            event: "seek",
            action: function() {
              IF.seek.apply(IF, KF)
            }
          }), IF;
          var sF = IF._soundById(cF);
          if (sF) {
            if (!("number" === typeof FF && FF >= 0)) {
              if (IF._webAudio) {
                var uF = IF.playing(cF) ? AF.ctx.currentTime - sF._playStart : 0,
                  iF = sF._rateSeek ? sF._rateSeek - sF._seek : 0;
                return sF._seek + (iF + uF * Math.abs(sF._rate))
              }
              return sF._node.currentTime
            }
            var bF = IF.playing(cF);
            bF && IF.pause(cF, !0), sF._seek = FF, sF._ended = !1, IF._clearTimer(cF), IF._webAudio || !sF._node || isNaN(sF._node.duration) || (sF._node.currentTime = FF);
            var oF = function() {
              bF && IF.play(cF, !0), IF._emit("seek", cF)
            };
            if (bF && !IF._webAudio) {
              var rF = function() {
                IF._playLock ? setTimeout(rF, 0) : oF()
              };
              setTimeout(rF, 0)
            } else oF()
          }
          return IF
        },
        playing: function(FF) {
          var cF = this;
          if ("number" === typeof FF) {
            var IF = cF._soundById(FF);
            return !!IF && !IF.hG
          }
          for (var KF = 0; KF < cF._sounds.length; KF++)
            if (!cF._sounds[KF].hG) return !0;
          return !1
        },
        duration: function(FF) {
          var cF = this,
            IF = cF._duration,
            KF = cF._soundById(FF);
          return KF && (IF = cF._sprite[KF._sprite][1] / 1e3), IF
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var FF = this, cF = FF._sounds, IF = 0; IF < cF.length; IF++) cF[IF].hG || FF.stop(cF[IF]._id), FF._webAudio || (FF._clearSound(cF[IF]._node), cF[IF]._node.removeEventListener("error", cF[IF]._errorFn, !1), cF[IF]._node.removeEventListener(AF._canPlayEvent, cF[IF]._loadFn, !1), cF[IF]._node.removeEventListener("ended", cF[IF]._endFn, !1), AF._releaseHtml5Audio(cF[IF]._node)), delete cF[IF]._node, FF._clearTimer(cF[IF]._id);
          var KF = AF._howls.indexOf(FF);
          KF >= 0 && AF._howls.splice(KF, 1);
          var sF = !0;
          for (IF = 0; IF < AF._howls.length; IF++)
            if (AF._howls[IF]._src === FF._src || FF._src.indexOf(AF._howls[IF]._src) >= 0) {
              sF = !1;
              break
            } return bF && sF && delete bF[FF._src], AF.noAudio = !1, FF._state = "unloaded", FF._sounds = [], FF = null, null
        },
        on: function(FF, cF, IF, KF) {
          var sF = this["_on" + FF];
          return "function" === typeof cF && sF.push(KF ? {
            id: IF,
            fG: cF,
            once: KF
          } : {
            id: IF,
            fG: cF
          }), this
        },
        off: function(FF, cF, IF) {
          var KF = this,
            sF = KF["_on" + FF],
            AF = 0;
          if ("number" === typeof cF && (IF = cF, cF = null), cF || IF)
            for (AF = 0; AF < sF.length; AF++) {
              var uF = IF === sF[AF].id;
              if (cF === sF[AF].fG && uF || !cF && uF) {
                sF.splice(AF, 1);
                break
              }
            } else if (FF) KF["_on" + FF] = [];
            else {
              var iF = Object.keys(KF);
              for (AF = 0; AF < iF.length; AF++) 0 === iF[AF].indexOf("_on") && Array.isArray(KF[iF[AF]]) && (KF[iF[AF]] = [])
            } return KF
        },
        once: function(FF, cF, IF) {
          return this.on(FF, cF, IF, 1), this
        },
        _emit: function(FF, cF, IF) {
          for (var KF = this, sF = KF["_on" + FF], AF = sF.length - 1; AF >= 0; AF--) sF[AF].id && sF[AF].id !== cF && "load" !== FF || (setTimeout(function(FF) {
            FF.call(this, cF, IF)
          }.bind(KF, sF[AF].fG), 0), sF[AF].once && KF.off(FF, sF[AF].fG, sF[AF].id));
          return KF._loadQueue(FF), KF
        },
        _loadQueue: function(FF) {
          var cF = this;
          if (cF._queue.length > 0) {
            var IF = cF._queue[0];
            IF.event === FF && (cF._queue.shift(), cF._loadQueue()), FF || IF.action()
          }
          return cF
        },
        _ended: function(FF) {
          var cF = this,
            IF = FF._sprite;
          if (!cF._webAudio && FF._node && !FF._node.paused && !FF._node.ended && FF._node.currentTime < FF._stop) return setTimeout(cF._ended.bind(cF, FF), 100), cF;
          var KF = !(!FF._loop && !cF._sprite[IF][2]);
          if (cF._emit("end", FF._id), !cF._webAudio && KF && cF.stop(FF._id, !0).play(FF._id), cF._webAudio && KF) {
            cF._emit("play", FF._id), FF._seek = FF._start || 0, FF._rateSeek = 0, FF._playStart = AF.ctx.currentTime;
            var sF = 1e3 * (FF._stop - FF._start) / Math.abs(FF._rate);
            cF._endTimers[FF._id] = setTimeout(cF._ended.bind(cF, FF), sF)
          }
          return cF._webAudio && !KF && (FF.hG = !0, FF._ended = !0, FF._seek = FF._start || 0, FF._rateSeek = 0, cF._clearTimer(FF._id), cF._cleanBuffer(FF._node), AF._autoSuspend()), cF._webAudio || KF || cF.stop(FF._id, !0), cF
        },
        _clearTimer: function(FF) {
          var cF = this;
          if (cF._endTimers[FF]) {
            if ("function" !== typeof cF._endTimers[FF]) clearTimeout(cF._endTimers[FF]);
            else {
              var IF = cF._soundById(FF);
              IF && IF._node && IF._node.removeEventListener("ended", cF._endTimers[FF], !1)
            }
            delete cF._endTimers[FF]
          }
          return cF
        },
        _soundById: function(FF) {
          for (var cF = this, IF = 0; IF < cF._sounds.length; IF++)
            if (FF === cF._sounds[IF]._id) return cF._sounds[IF];
          return null
        },
        _inactiveSound: function() {
          var FF = this;
          FF._drain();
          for (var cF = 0; cF < FF._sounds.length; cF++)
            if (FF._sounds[cF]._ended) return FF._sounds[cF].reset();
          return new iF(FF)
        },
        _drain: function() {
          var FF = this,
            cF = FF._pool,
            IF = 0,
            KF = 0;
          if (!(FF._sounds.length < cF)) {
            for (KF = 0; KF < FF._sounds.length; KF++) FF._sounds[KF]._ended && IF++;
            for (KF = FF._sounds.length - 1; KF >= 0; KF--) {
              if (IF <= cF) return;
              FF._sounds[KF]._ended && (FF._webAudio && FF._sounds[KF]._node && FF._sounds[KF]._node.disconnect(0), FF._sounds.splice(KF, 1), IF--)
            }
          }
        },
        _getSoundIds: function(FF) {
          if ("undefined" === typeof FF) {
            for (var cF = [], IF = 0; IF < this._sounds.length; IF++) cF.push(this._sounds[IF]._id);
            return cF
          }
          return [FF]
        },
        _refreshBuffer: function(FF) {
          return FF._node.bufferSource = AF.ctx.createBufferSource(), FF._node.bufferSource.buffer = bF[this._src], FF._panner ? FF._node.bufferSource.connect(FF._panner) : FF._node.bufferSource.connect(FF._node), FF._node.bufferSource.loop = FF._loop, FF._loop && (FF._node.bufferSource.loopStart = FF._start || 0, FF._node.bufferSource.loopEnd = FF._stop || 0), FF._node.bufferSource.playbackRate.setValueAtTime(FF._rate, AF.ctx.currentTime), this
        },
        _cleanBuffer: function(FF) {
          var cF = AF._navigator && AF._navigator.vendor.indexOf("Apple") >= 0;
          if (AF._scratchBuffer && FF.bufferSource && (FF.bufferSource.onended = null, FF.bufferSource.disconnect(0), cF)) try {
            FF.bufferSource.buffer = AF._scratchBuffer
          } catch (IF) {}
          return FF.bufferSource = null, this
        },
        _clearSound: function(FF) {
          /MSIE |Trident\//.test(AF._navigator && AF._navigator.userAgent) || (FF.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var iF = function(FF) {
        this._parent = FF, this.init()
      };
      iF.prototype = {
        init: function() {
          var FF = this,
            cF = FF._parent;
          return FF._muted = cF._muted, FF._loop = cF._loop, FF._volume = cF._volume, FF._rate = cF._rate, FF._seek = 0, FF.hG = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++AF._counter, cF._sounds.push(FF), FF.create(), FF
        },
        create: function() {
          var FF = this,
            cF = FF._parent,
            IF = AF._muted || FF._muted || FF._parent._muted ? 0 : FF._volume;
          return cF._webAudio ? (FF._node = "undefined" === typeof AF.ctx.createGain ? AF.ctx.createGainNode() : AF.ctx.createGain(), FF._node.gain.setValueAtTime(IF, AF.ctx.currentTime), FF._node.paused = !0, FF._node.connect(AF.masterGain)) : AF.noAudio || (FF._node = AF._obtainHtml5Audio(), FF._errorFn = FF._errorListener.bind(FF), FF._node.addEventListener("error", FF._errorFn, !1), FF._loadFn = FF._loadListener.bind(FF), FF._node.addEventListener(AF._canPlayEvent, FF._loadFn, !1), FF._endFn = FF._endListener.bind(FF), FF._node.addEventListener("ended", FF._endFn, !1), FF._node.src = cF._src, FF._node.preload = !0 === cF._preload ? "auto" : cF._preload, FF._node.volume = IF * AF.volume(), FF._node.load()), FF
        },
        reset: function() {
          var FF = this,
            cF = FF._parent;
          return FF._muted = cF._muted, FF._loop = cF._loop, FF._volume = cF._volume, FF._rate = cF._rate, FF._seek = 0, FF._rateSeek = 0, FF.hG = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++AF._counter, FF
        },
        _errorListener: function() {
          var FF = this;
          FF._parent._emit("loaderror", FF._id, FF._node.error ? FF._node.error.code : 0), FF._node.removeEventListener("error", FF._errorFn, !1)
        },
        _loadListener: function() {
          var FF = this,
            cF = FF._parent;
          cF._duration = Math.ceil(10 * FF._node.duration) / 10, 0 === Object.keys(cF._sprite).length && (cF._sprite = {
            __default: [0, 1e3 * cF._duration]
          }), "loaded" !== cF._state && (cF._state = "loaded", cF._emit("load"), cF._loadQueue()), FF._node.removeEventListener(AF._canPlayEvent, FF._loadFn, !1)
        },
        _endListener: function() {
          var FF = this,
            cF = FF._parent;
          cF._duration === 1 / 0 && (cF._duration = Math.ceil(10 * FF._node.duration) / 10, cF._sprite.__default[1] === 1 / 0 && (cF._sprite.__default[1] = 1e3 * cF._duration), cF._ended(FF)), FF._node.removeEventListener("ended", FF._endFn, !1)
        }
      };
      var bF = {},
        oF = function(FF) {
          var cF = FF._src;
          if (bF[cF]) return FF._duration = bF[cF].duration, void kF(FF);
          if (/^data:[^;]+;base64,/.test(cF)) {
            for (var IF = atob(cF.split(",")[1]), KF = new Uint8Array(IF.length), sF = 0; sF < IF.length; ++sF) KF[sF] = IF.charCodeAt(sF);
            GF(KF.buffer, FF)
          } else {
            var AF = new XMLHttpRequest;
            AF.open(FF._xhr.method, cF, !0), AF.withCredentials = FF._xhr.withCredentials, AF.responseType = "arraybuffer", FF._xhr.headers && Object.keys(FF._xhr.headers).forEach((function(cF) {
              AF.setRequestHeader(cF, FF._xhr.headers[cF])
            })), AF.onload = function() {
              var cF = (AF.status + "")[0];
              "0" === cF || "2" === cF || "3" === cF ? GF(AF.response, FF) : FF._emit("loaderror", null, "Failed loading audio file with status: " + AF.status + ".")
            }, AF.onerror = function() {
              FF._webAudio && (FF._html5 = !0, FF._webAudio = !1, FF._sounds = [], delete bF[cF], FF.load())
            }, rF(AF)
          }
        },
        rF = function(FF) {
          try {
            FF.send()
          } catch (cF) {
            FF.onerror()
          }
        },
        GF = function(FF, cF) {
          var IF = function() {
              cF._emit("loaderror", null, "Decoding audio data failed.")
            },
            KF = function(FF) {
              FF && cF._sounds.length > 0 ? (bF[cF._src] = FF, kF(cF, FF)) : IF()
            };
          "undefined" !== typeof Promise && 1 === AF.ctx.decodeAudioData.length ? AF.ctx.decodeAudioData(FF).then(KF).catch(IF) : AF.ctx.decodeAudioData(FF, KF, IF)
        },
        kF = function(FF, cF) {
          cF && !FF._duration && (FF._duration = cF.duration), 0 === Object.keys(FF._sprite).length && (FF._sprite = {
            __default: [0, 1e3 * FF._duration]
          }), "loaded" !== FF._state && (FF._state = "loaded", FF._emit("load"), FF._loadQueue())
        },
        QF = function() {
          if (AF.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? AF.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? AF.ctx = new webkitAudioContext : AF.usingWebAudio = !1
            } catch (sF) {
              AF.usingWebAudio = !1
            }
            AF.ctx || (AF.usingWebAudio = !1);
            var FF = /iP(hone|od|ad)/.test(AF._navigator && AF._navigator.platform),
              cF = AF._navigator && AF._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              IF = cF ? parseInt(cF[1], 10) : null;
            if (FF && IF && IF < 9) {
              var KF = /safari/.test(AF._navigator && AF._navigator.userAgent.toLowerCase());
              AF._navigator && !KF && (AF.usingWebAudio = !1)
            }
            AF.usingWebAudio && (AF.masterGain = "undefined" === typeof AF.ctx.createGain ? AF.ctx.createGainNode() : AF.ctx.createGain(), AF.masterGain.gain.setValueAtTime(AF._muted ? 0 : AF._volume, AF.ctx.currentTime), AF.masterGain.connect(AF.ctx.destination)), AF._setup()
          }
        };
      void 0 === (KF = function() {
        return {
          Howler: AF,
          Howl: uF
        }
      }.apply(cF, [])) || (FF.exports = KF), cF.Howler = AF, cF.Howl = uF, "undefined" !== typeof IF.g ? (IF.g.HowlerGlobal = sF, IF.g.Howler = AF, IF.g.Howl = uF, IF.g.Sound = iF) : "undefined" !== typeof window && (window.HowlerGlobal = sF, window.Howler = AF, window.Howl = uF, window.Sound = iF)
    }(),
    function() {
      var FF;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(FF) {
        var cF = this;
        if (!cF.ctx || !cF.ctx.listener) return cF;
        for (var IF = cF._howls.length - 1; IF >= 0; IF--) cF._howls[IF].stereo(FF);
        return cF
      }, HowlerGlobal.prototype.pos = function(FF, cF, IF) {
        var KF = this;
        return KF.ctx && KF.ctx.listener ? (cF = "number" !== typeof cF ? KF._pos[1] : cF, IF = "number" !== typeof IF ? KF._pos[2] : IF, "number" !== typeof FF ? KF._pos : (KF._pos = [FF, cF, IF], "undefined" !== typeof KF.ctx.listener.positionX ? (KF.ctx.listener.positionX.setTargetAtTime(KF._pos[0], Howler.ctx.currentTime, .1), KF.ctx.listener.positionY.setTargetAtTime(KF._pos[1], Howler.ctx.currentTime, .1), KF.ctx.listener.positionZ.setTargetAtTime(KF._pos[2], Howler.ctx.currentTime, .1)) : KF.ctx.listener.setPosition(KF._pos[0], KF._pos[1], KF._pos[2]), KF)) : KF
      }, HowlerGlobal.prototype.orientation = function(FF, cF, IF, KF, sF, AF) {
        var uF = this;
        if (!uF.ctx || !uF.ctx.listener) return uF;
        var iF = uF._orientation;
        return cF = "number" !== typeof cF ? iF[1] : cF, IF = "number" !== typeof IF ? iF[2] : IF, KF = "number" !== typeof KF ? iF[3] : KF, sF = "number" !== typeof sF ? iF[4] : sF, AF = "number" !== typeof AF ? iF[5] : AF, "number" !== typeof FF ? iF : (uF._orientation = [FF, cF, IF, KF, sF, AF], "undefined" !== typeof uF.ctx.listener.forwardX ? (uF.ctx.listener.forwardX.setTargetAtTime(FF, Howler.ctx.currentTime, .1), uF.ctx.listener.forwardY.setTargetAtTime(cF, Howler.ctx.currentTime, .1), uF.ctx.listener.forwardZ.setTargetAtTime(IF, Howler.ctx.currentTime, .1), uF.ctx.listener.upX.setTargetAtTime(KF, Howler.ctx.currentTime, .1), uF.ctx.listener.upY.setTargetAtTime(sF, Howler.ctx.currentTime, .1), uF.ctx.listener.upZ.setTargetAtTime(AF, Howler.ctx.currentTime, .1)) : uF.ctx.listener.setOrientation(FF, cF, IF, KF, sF, AF), uF)
      }, Howl.prototype.init = (FF = Howl.prototype.init, function(cF) {
        var IF = this;
        return IF._orientation = cF.orientation || [1, 0, 0], IF._stereo = cF.stereo || null, IF._pos = cF.pos || null, IF._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof cF.coneInnerAngle ? cF.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof cF.coneOuterAngle ? cF.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof cF.coneOuterGain ? cF.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof cF.distanceModel ? cF.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof cF.maxDistance ? cF.maxDistance : 1e4,
          panningModel: "undefined" !== typeof cF.panningModel ? cF.panningModel : "HRTF",
          refDistance: "undefined" !== typeof cF.refDistance ? cF.refDistance : 1,
          rolloffFactor: "undefined" !== typeof cF.rolloffFactor ? cF.rolloffFactor : 1
        }, IF._onstereo = cF.onstereo ? [{
          fG: cF.onstereo
        }] : [], IF._onpos = cF.onpos ? [{
          fG: cF.onpos
        }] : [], IF._onorientation = cF.onorientation ? [{
          fG: cF.onorientation
        }] : [], FF.call(this, cF)
      }), Howl.prototype.stereo = function(FF, IF) {
        var KF = this;
        if (!KF._webAudio) return KF;
        if ("loaded" !== KF._state) return KF._queue.push({
          event: "stereo",
          action: function() {
            KF.stereo(FF, IF)
          }
        }), KF;
        var sF = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof IF) {
          if ("number" !== typeof FF) return KF._stereo;
          KF._stereo = FF, KF._pos = [FF, 0, 0]
        }
        for (var AF = KF._getSoundIds(IF), uF = 0; uF < AF.length; uF++) {
          var iF = KF._soundById(AF[uF]);
          if (iF) {
            if ("number" !== typeof FF) return iF._stereo;
            iF._stereo = FF, iF._pos = [FF, 0, 0], iF._node && (iF._pannerAttr.panningModel = "equalpower", iF._panner && iF._panner.pan || cF(iF, sF), "spatial" === sF ? "undefined" !== typeof iF._panner.positionX ? (iF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime), iF._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), iF._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : iF._panner.setPosition(FF, 0, 0) : iF._panner.pan.setValueAtTime(FF, Howler.ctx.currentTime)), KF._emit("stereo", iF._id)
          }
        }
        return KF
      }, Howl.prototype.pos = function(FF, IF, KF, sF) {
        var AF = this;
        if (!AF._webAudio) return AF;
        if ("loaded" !== AF._state) return AF._queue.push({
          event: "pos",
          action: function() {
            AF.pos(FF, IF, KF, sF)
          }
        }), AF;
        if (IF = "number" !== typeof IF ? 0 : IF, KF = "number" !== typeof KF ? -.5 : KF, "undefined" === typeof sF) {
          if ("number" !== typeof FF) return AF._pos;
          AF._pos = [FF, IF, KF]
        }
        for (var uF = AF._getSoundIds(sF), iF = 0; iF < uF.length; iF++) {
          var bF = AF._soundById(uF[iF]);
          if (bF) {
            if ("number" !== typeof FF) return bF._pos;
            bF._pos = [FF, IF, KF], bF._node && (bF._panner && !bF._panner.pan || cF(bF, "spatial"), "undefined" !== typeof bF._panner.positionX ? (bF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime), bF._panner.positionY.setValueAtTime(IF, Howler.ctx.currentTime), bF._panner.positionZ.setValueAtTime(KF, Howler.ctx.currentTime)) : bF._panner.setPosition(FF, IF, KF)), AF._emit("pos", bF._id)
          }
        }
        return AF
      }, Howl.prototype.orientation = function(FF, IF, KF, sF) {
        var AF = this;
        if (!AF._webAudio) return AF;
        if ("loaded" !== AF._state) return AF._queue.push({
          event: "orientation",
          action: function() {
            AF.orientation(FF, IF, KF, sF)
          }
        }), AF;
        if (IF = "number" !== typeof IF ? AF._orientation[1] : IF, KF = "number" !== typeof KF ? AF._orientation[2] : KF, "undefined" === typeof sF) {
          if ("number" !== typeof FF) return AF._orientation;
          AF._orientation = [FF, IF, KF]
        }
        for (var uF = AF._getSoundIds(sF), iF = 0; iF < uF.length; iF++) {
          var bF = AF._soundById(uF[iF]);
          if (bF) {
            if ("number" !== typeof FF) return bF._orientation;
            bF._orientation = [FF, IF, KF], bF._node && (bF._panner || (bF._pos || (bF._pos = AF._pos || [0, 0, -.5]), cF(bF, "spatial")), "undefined" !== typeof bF._panner.orientationX ? (bF._panner.orientationX.setValueAtTime(FF, Howler.ctx.currentTime), bF._panner.orientationY.setValueAtTime(IF, Howler.ctx.currentTime), bF._panner.orientationZ.setValueAtTime(KF, Howler.ctx.currentTime)) : bF._panner.setOrientation(FF, IF, KF)), AF._emit("orientation", bF._id)
          }
        }
        return AF
      }, Howl.prototype.pannerAttr = function() {
        var FF, IF, KF, sF = this,
          AF = arguments;
        if (!sF._webAudio) return sF;
        if (0 === AF.length) return sF._pannerAttr;
        if (1 === AF.length) {
          if ("object" !== typeof AF[0]) return (KF = sF._soundById(parseInt(AF[0], 10))) ? KF._pannerAttr : sF._pannerAttr;
          FF = AF[0], "undefined" === typeof IF && (FF.pannerAttr || (FF.pannerAttr = {
            coneInnerAngle: FF.coneInnerAngle,
            coneOuterAngle: FF.coneOuterAngle,
            coneOuterGain: FF.coneOuterGain,
            distanceModel: FF.distanceModel,
            maxDistance: FF.maxDistance,
            refDistance: FF.refDistance,
            rolloffFactor: FF.rolloffFactor,
            panningModel: FF.panningModel
          }), sF._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof FF.pannerAttr.coneInnerAngle ? FF.pannerAttr.coneInnerAngle : sF._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof FF.pannerAttr.coneOuterAngle ? FF.pannerAttr.coneOuterAngle : sF._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof FF.pannerAttr.coneOuterGain ? FF.pannerAttr.coneOuterGain : sF._coneOuterGain,
            distanceModel: "undefined" !== typeof FF.pannerAttr.distanceModel ? FF.pannerAttr.distanceModel : sF._distanceModel,
            maxDistance: "undefined" !== typeof FF.pannerAttr.maxDistance ? FF.pannerAttr.maxDistance : sF._maxDistance,
            refDistance: "undefined" !== typeof FF.pannerAttr.refDistance ? FF.pannerAttr.refDistance : sF._refDistance,
            rolloffFactor: "undefined" !== typeof FF.pannerAttr.rolloffFactor ? FF.pannerAttr.rolloffFactor : sF._rolloffFactor,
            panningModel: "undefined" !== typeof FF.pannerAttr.panningModel ? FF.pannerAttr.panningModel : sF._panningModel
          })
        } else 2 === AF.length && (FF = AF[0], IF = parseInt(AF[1], 10));
        for (var uF = sF._getSoundIds(IF), iF = 0; iF < uF.length; iF++)
          if (KF = sF._soundById(uF[iF])) {
            var bF = KF._pannerAttr;
            bF = {
              coneInnerAngle: "undefined" !== typeof FF.coneInnerAngle ? FF.coneInnerAngle : bF.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof FF.coneOuterAngle ? FF.coneOuterAngle : bF.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof FF.coneOuterGain ? FF.coneOuterGain : bF.coneOuterGain,
              distanceModel: "undefined" !== typeof FF.distanceModel ? FF.distanceModel : bF.distanceModel,
              maxDistance: "undefined" !== typeof FF.maxDistance ? FF.maxDistance : bF.maxDistance,
              refDistance: "undefined" !== typeof FF.refDistance ? FF.refDistance : bF.refDistance,
              rolloffFactor: "undefined" !== typeof FF.rolloffFactor ? FF.rolloffFactor : bF.rolloffFactor,
              panningModel: "undefined" !== typeof FF.panningModel ? FF.panningModel : bF.panningModel
            };
            var oF = KF._panner;
            oF ? (oF.coneInnerAngle = bF.coneInnerAngle, oF.coneOuterAngle = bF.coneOuterAngle, oF.coneOuterGain = bF.coneOuterGain, oF.distanceModel = bF.distanceModel, oF.maxDistance = bF.maxDistance, oF.refDistance = bF.refDistance, oF.rolloffFactor = bF.rolloffFactor, oF.panningModel = bF.panningModel) : (KF._pos || (KF._pos = sF._pos || [0, 0, -.5]), cF(KF, "spatial"))
          } return sF
      }, Sound.prototype.init = function(FF) {
        return function() {
          var cF = this,
            IF = cF._parent;
          cF._orientation = IF._orientation, cF._stereo = IF._stereo, cF._pos = IF._pos, cF._pannerAttr = IF._pannerAttr, FF.call(this), cF._stereo ? IF.stereo(cF._stereo) : cF._pos && IF.pos(cF._pos[0], cF._pos[1], cF._pos[2], cF._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(FF) {
        return function() {
          var cF = this,
            IF = cF._parent;
          return cF._orientation = IF._orientation, cF._stereo = IF._stereo, cF._pos = IF._pos, cF._pannerAttr = IF._pannerAttr, cF._stereo ? IF.stereo(cF._stereo) : cF._pos ? IF.pos(cF._pos[0], cF._pos[1], cF._pos[2], cF._id) : cF._panner && (cF._panner.disconnect(0), cF._panner = void 0, IF._refreshBuffer(cF)), FF.call(this)
        }
      }(Sound.prototype.reset);
      var cF = function(FF, cF) {
        "spatial" === (cF = cF || "spatial") ? (FF._panner = Howler.ctx.createPanner(), FF._panner.coneInnerAngle = FF._pannerAttr.coneInnerAngle, FF._panner.coneOuterAngle = FF._pannerAttr.coneOuterAngle, FF._panner.coneOuterGain = FF._pannerAttr.coneOuterGain, FF._panner.distanceModel = FF._pannerAttr.distanceModel, FF._panner.maxDistance = FF._pannerAttr.maxDistance, FF._panner.refDistance = FF._pannerAttr.refDistance, FF._panner.rolloffFactor = FF._pannerAttr.rolloffFactor, FF._panner.panningModel = FF._pannerAttr.panningModel, "undefined" !== typeof FF._panner.positionX ? (FF._panner.positionX.setValueAtTime(FF._pos[0], Howler.ctx.currentTime), FF._panner.positionY.setValueAtTime(FF._pos[1], Howler.ctx.currentTime), FF._panner.positionZ.setValueAtTime(FF._pos[2], Howler.ctx.currentTime)) : FF._panner.setPosition(FF._pos[0], FF._pos[1], FF._pos[2]), "undefined" !== typeof FF._panner.orientationX ? (FF._panner.orientationX.setValueAtTime(FF._orientation[0], Howler.ctx.currentTime), FF._panner.orientationY.setValueAtTime(FF._orientation[1], Howler.ctx.currentTime), FF._panner.orientationZ.setValueAtTime(FF._orientation[2], Howler.ctx.currentTime)) : FF._panner.setOrientation(FF._orientation[0], FF._orientation[1], FF._orientation[2])) : (FF._panner = Howler.ctx.createStereoPanner(), FF._panner.pan.setValueAtTime(FF._stereo, Howler.ctx.currentTime)), FF._panner.connect(FF._node), FF.hG || FF._parent.pause(FF._id, !0).play(FF._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);