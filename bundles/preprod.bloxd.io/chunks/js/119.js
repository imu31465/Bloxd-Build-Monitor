/*! For license information please see pvr3rl.119.dcaa529c.chunk.js.LICENSE.txt */
export const id = 119;
export const ids = [119];
export const modules = {
  6140: (FF, jF, pF) => {
    var HF;
    ! function() {
      var oF = function() {
        this.init()
      };
      oF.prototype = {
        init: function() {
          var FF = this || vF;
          return FF._counter = 1e3, FF._html5AudioPool = [], FF.html5PoolSize = 10, FF._codecs = {}, FF._howls = [], FF._muted = !1, FF._volume = 1, FF._canPlayEvent = "canplaythrough", FF._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, FF.masterGain = null, FF.noAudio = !1, FF.usingWebAudio = !0, FF.autoSuspend = !0, FF.ctx = null, FF.autoUnlock = !0, FF._setup(), FF
        },
        volume: function(FF) {
          var jF = this || vF;
          if (FF = parseFloat(FF), jF.ctx || iF(), "undefined" !== typeof FF && FF >= 0 && FF <= 1) {
            if (jF._volume = FF, jF._muted) return jF;
            jF.usingWebAudio && jF.masterGain.gain.setValueAtTime(FF, vF.ctx.currentTime);
            for (var pF = 0; pF < jF._howls.length; pF++)
              if (!jF._howls[pF]._webAudio)
                for (var HF = jF._howls[pF]._getSoundIds(), oF = 0; oF < HF.length; oF++) {
                  var WF = jF._howls[pF]._soundById(HF[oF]);
                  WF && WF._node && (WF._node.volume = WF._volume * FF)
                }
            return jF
          }
          return jF._volume
        },
        mute: function(FF) {
          var jF = this || vF;
          jF.ctx || iF(), jF._muted = FF, jF.usingWebAudio && jF.masterGain.gain.setValueAtTime(FF ? 0 : jF._volume, vF.ctx.currentTime);
          for (var pF = 0; pF < jF._howls.length; pF++)
            if (!jF._howls[pF]._webAudio)
              for (var HF = jF._howls[pF]._getSoundIds(), oF = 0; oF < HF.length; oF++) {
                var WF = jF._howls[pF]._soundById(HF[oF]);
                WF && WF._node && (WF._node.muted = !!FF || WF._muted)
              }
          return jF
        },
        stop: function() {
          for (var FF = this || vF, jF = 0; jF < FF._howls.length; jF++) FF._howls[jF].stop();
          return FF
        },
        unload: function() {
          for (var FF = this || vF, jF = FF._howls.length - 1; jF >= 0; jF--) FF._howls[jF].unload();
          return FF.usingWebAudio && FF.ctx && "undefined" !== typeof FF.ctx.close && (FF.ctx.close(), FF.ctx = null, iF()), FF
        },
        codecs: function(FF) {
          return (this || vF)._codecs[FF.replace(/^x-/, "")]
        },
        _setup: function() {
          var FF = this || vF;
          if (FF.state = FF.ctx && FF.ctx.state || "suspended", FF._autoSuspend(), !FF.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (FF._canPlayEvent = "canplay")
            } catch (jF) {
              FF.noAudio = !0
            } else FF.noAudio = !0;
          try {
            (new Audio).muted && (FF.noAudio = !0)
          } catch (jF) {}
          return FF.noAudio || FF._setupCodecs(), FF
        },
        _setupCodecs: function() {
          var FF = this || vF,
            jF = null;
          try {
            jF = "undefined" !== typeof Audio ? new Audio : null
          } catch (CF) {
            return FF
          }
          if (!jF || "function" !== typeof jF.canPlayType) return FF;
          var pF = jF.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            HF = FF._navigator ? FF._navigator.userAgent : "",
            oF = HF.match(/OPR\/([0-6].)/g),
            WF = oF && parseInt(oF[0].split("/")[1], 10) < 33,
            tF = -1 !== HF.indexOf("Safari") && -1 === HF.indexOf("Chrome"),
            KF = HF.match(/Version\/(.*?) /),
            zF = tF && KF && parseInt(KF[1], 10) < 15;
          return FF._codecs = {
            mp3: !(WF || !pF && !jF.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!pF,
            opus: !!jF.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!jF.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!jF.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(jF.canPlayType('audio/wav; codecs="1"') || jF.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!jF.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!jF.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(jF.canPlayType("audio/x-m4a;") || jF.canPlayType("audio/m4a;") || jF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(jF.canPlayType("audio/x-m4b;") || jF.canPlayType("audio/m4b;") || jF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(jF.canPlayType("audio/x-mp4;") || jF.canPlayType("audio/mp4;") || jF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(zF || !jF.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(zF || !jF.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!jF.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(jF.canPlayType("audio/x-flac;") || jF.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, FF
        },
        _unlockAudio: function() {
          var FF = this || vF;
          if (!FF._audioUnlocked && FF.ctx) {
            FF._audioUnlocked = !1, FF.autoUnlock = !1, FF._mobileUnloaded || 44100 === FF.ctx.sampleRate || (FF._mobileUnloaded = !0, FF.unload()), FF._scratchBuffer = FF.ctx.createBuffer(1, 1, 22050);
            var jF = function(pF) {
              for (; FF._html5AudioPool.length < FF.html5PoolSize;) try {
                var HF = new Audio;
                HF._unlocked = !0, FF._releaseHtml5Audio(HF)
              } catch (pF) {
                FF.noAudio = !0;
                break
              }
              for (var oF = 0; oF < FF._howls.length; oF++)
                if (!FF._howls[oF]._webAudio)
                  for (var vF = FF._howls[oF]._getSoundIds(), WF = 0; WF < vF.length; WF++) {
                    var tF = FF._howls[oF]._soundById(vF[WF]);
                    tF && tF._node && !tF._node._unlocked && (tF._node._unlocked = !0, tF._node.load())
                  }
              FF._autoResume();
              var KF = FF.ctx.createBufferSource();
              KF.buffer = FF._scratchBuffer, KF.connect(FF.ctx.destination), "undefined" === typeof KF.start ? KF.noteOn(0) : KF.start(0), "function" === typeof FF.ctx.resume && FF.ctx.resume(), KF.onended = function() {
                KF.disconnect(0), FF._audioUnlocked = !0, document.removeEventListener("touchstart", jF, !0), document.removeEventListener("touchend", jF, !0), document.removeEventListener("click", jF, !0), document.removeEventListener("keydown", jF, !0);
                for (var pF = 0; pF < FF._howls.length; pF++) FF._howls[pF]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", jF, !0), document.addEventListener("touchend", jF, !0), document.addEventListener("click", jF, !0), document.addEventListener("keydown", jF, !0), FF
          }
        },
        _obtainHtml5Audio: function() {
          var FF = this || vF;
          if (FF._html5AudioPool.length) return FF._html5AudioPool.pop();
          var jF = (new Audio).play();
          return jF && "undefined" !== typeof Promise && (jF instanceof Promise || "function" === typeof jF.then) && jF.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(FF) {
          var jF = this || vF;
          return FF._unlocked && jF._html5AudioPool.push(FF), jF
        },
        _autoSuspend: function() {
          var FF = this;
          if (FF.autoSuspend && FF.ctx && "undefined" !== typeof FF.ctx.suspend && vF.usingWebAudio) {
            for (var jF = 0; jF < FF._howls.length; jF++)
              if (FF._howls[jF]._webAudio)
                for (var pF = 0; pF < FF._howls[jF]._sounds.length; pF++)
                  if (!FF._howls[jF]._sounds[pF].Iq) return FF;
            return FF._suspendTimer && clearTimeout(FF._suspendTimer), FF._suspendTimer = setTimeout((function() {
              if (FF.autoSuspend) {
                FF._suspendTimer = null, FF.state = "suspending";
                var jF = function() {
                  FF.state = "suspended", FF._resumeAfterSuspend && (delete FF._resumeAfterSuspend, FF._autoResume())
                };
                FF.ctx.suspend().then(jF, jF)
              }
            }), 3e4), FF
          }
        },
        _autoResume: function() {
          var FF = this;
          if (FF.ctx && "undefined" !== typeof FF.ctx.resume && vF.usingWebAudio) return "running" === FF.state && "interrupted" !== FF.ctx.state && FF._suspendTimer ? (clearTimeout(FF._suspendTimer), FF._suspendTimer = null) : "suspended" === FF.state || "running" === FF.state && "interrupted" === FF.ctx.state ? (FF.ctx.resume().then((function() {
            FF.state = "running";
            for (var jF = 0; jF < FF._howls.length; jF++) FF._howls[jF]._emit("resume")
          })), FF._suspendTimer && (clearTimeout(FF._suspendTimer), FF._suspendTimer = null)) : "suspending" === FF.state && (FF._resumeAfterSuspend = !0), FF
        }
      };
      var vF = new oF,
        WF = function(FF) {
          FF.src && 0 !== FF.src.length ? this.init(FF) : console.error("An array of source files must be passed with any new Howl.")
        };
      WF.prototype = {
        init: function(FF) {
          var jF = this;
          return vF.ctx || iF(), jF._autoplay = FF.autoplay || !1, jF._format = "string" !== typeof FF.format ? FF.format : [FF.format], jF._html5 = FF.html5 || !1, jF._muted = FF.mute || !1, jF._loop = FF.loop || !1, jF._pool = FF.pool || 5, jF._preload = "boolean" !== typeof FF.preload && "metadata" !== FF.preload || FF.preload, jF._rate = FF.rate || 1, jF._sprite = FF.sprite || {}, jF._src = "string" !== typeof FF.src ? FF.src : [FF.src], jF._volume = void 0 !== FF.volume ? FF.volume : 1, jF._xhr = {
            method: FF.xhr && FF.xhr.method ? FF.xhr.method : "GET",
            headers: FF.xhr && FF.xhr.headers ? FF.xhr.headers : null,
            withCredentials: !(!FF.xhr || !FF.xhr.withCredentials) && FF.xhr.withCredentials
          }, jF._duration = 0, jF._state = "unloaded", jF._sounds = [], jF._endTimers = {}, jF._queue = [], jF._playLock = !1, jF._onend = FF.onend ? [{
            Cq: FF.onend
          }] : [], jF._onfade = FF.onfade ? [{
            Cq: FF.onfade
          }] : [], jF._onload = FF.onload ? [{
            Cq: FF.onload
          }] : [], jF._onloaderror = FF.onloaderror ? [{
            Cq: FF.onloaderror
          }] : [], jF._onplayerror = FF.onplayerror ? [{
            Cq: FF.onplayerror
          }] : [], jF._onpause = FF.onpause ? [{
            Cq: FF.onpause
          }] : [], jF._onplay = FF.onplay ? [{
            Cq: FF.onplay
          }] : [], jF._onstop = FF.onstop ? [{
            Cq: FF.onstop
          }] : [], jF._onmute = FF.onmute ? [{
            Cq: FF.onmute
          }] : [], jF._onvolume = FF.onvolume ? [{
            Cq: FF.onvolume
          }] : [], jF._onrate = FF.onrate ? [{
            Cq: FF.onrate
          }] : [], jF._onseek = FF.onseek ? [{
            Cq: FF.onseek
          }] : [], jF._onunlock = FF.onunlock ? [{
            Cq: FF.onunlock
          }] : [], jF._onresume = [], jF._webAudio = vF.usingWebAudio && !jF._html5, "undefined" !== typeof vF.ctx && vF.ctx && vF.autoUnlock && vF._unlockAudio(), vF._howls.push(jF), jF._autoplay && jF._queue.push({
            event: "play",
            action: function() {
              jF.play()
            }
          }), jF._preload && "none" !== jF._preload && jF.load(), jF
        },
        load: function() {
          var FF = this,
            jF = null;
          if (vF.noAudio) FF._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof FF._src && (FF._src = [FF._src]);
            for (var pF = 0; pF < FF._src.length; pF++) {
              var HF, oF;
              if (FF._format && FF._format[pF]) HF = FF._format[pF];
              else {
                if ("string" !== typeof(oF = FF._src[pF])) {
                  FF._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(HF = /^data:audio\/([^;,]+);/i.exec(oF)) || (HF = /\.([^.]+)$/.exec(oF.split("?", 1)[0])), HF && (HF = HF[1].toLowerCase())
              }
              if (HF || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), HF && vF.codecs(HF)) {
                jF = FF._src[pF];
                break
              }
            }
            if (jF) return FF._src = jF, FF._state = "loading", "https:" === window.location.protocol && "http:" === jF.slice(0, 5) && (FF._html5 = !0, FF._webAudio = !1), new tF(FF), FF._webAudio && zF(FF), FF;
            FF._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(FF, jF) {
          var pF = this,
            HF = null;
          if ("number" === typeof FF) HF = FF, FF = null;
          else {
            if ("string" === typeof FF && "loaded" === pF._state && !pF._sprite[FF]) return null;
            if ("undefined" === typeof FF && (FF = "__default", !pF._playLock)) {
              for (var oF = 0, WF = 0; WF < pF._sounds.length; WF++) pF._sounds[WF].Iq && !pF._sounds[WF]._ended && (oF++, HF = pF._sounds[WF]._id);
              1 === oF ? FF = null : HF = null
            }
          }
          var tF = HF ? pF._soundById(HF) : pF._inactiveSound();
          if (!tF) return null;
          if (HF && !FF && (FF = tF._sprite || "__default"), "loaded" !== pF._state) {
            tF._sprite = FF, tF._ended = !1;
            var KF = tF._id;
            return pF._queue.push({
              event: "play",
              action: function() {
                pF.play(KF)
              }
            }), KF
          }
          if (HF && !tF.Iq) return jF || pF._loadQueue("play"), tF._id;
          pF._webAudio && vF._autoResume();
          var zF = Math.max(0, tF._seek > 0 ? tF._seek : pF._sprite[FF][0] / 1e3),
            CF = Math.max(0, (pF._sprite[FF][0] + pF._sprite[FF][1]) / 1e3 - zF),
            qF = 1e3 * CF / Math.abs(tF._rate),
            gF = pF._sprite[FF][0] / 1e3,
            iF = (pF._sprite[FF][0] + pF._sprite[FF][1]) / 1e3;
          tF._sprite = FF, tF._ended = !1;
          var lF = function() {
            tF.Iq = !1, tF._seek = zF, tF._start = gF, tF._stop = iF, tF._loop = !(!tF._loop && !pF._sprite[FF][2])
          };
          if (!(zF >= iF)) {
            var sF = tF._node;
            if (pF._webAudio) {
              var ZF = function() {
                pF._playLock = !1, lF(), pF._refreshBuffer(tF);
                var FF = tF._muted || pF._muted ? 0 : tF._volume;
                sF.gain.setValueAtTime(FF, vF.ctx.currentTime), tF._playStart = vF.ctx.currentTime, "undefined" === typeof sF.bufferSource.start ? tF._loop ? sF.bufferSource.noteGrainOn(0, zF, 86400) : sF.bufferSource.noteGrainOn(0, zF, CF) : tF._loop ? sF.bufferSource.start(0, zF, 86400) : sF.bufferSource.start(0, zF, CF), qF !== 1 / 0 && (pF._endTimers[tF._id] = setTimeout(pF._ended.bind(pF, tF), qF)), jF || setTimeout((function() {
                  pF._emit("play", tF._id), pF._loadQueue()
                }), 0)
              };
              "running" === vF.state && "interrupted" !== vF.ctx.state ? ZF() : (pF._playLock = !0, pF.once("resume", ZF), pF._clearTimer(tF._id))
            } else {
              var yF = function() {
                sF.currentTime = zF, sF.muted = tF._muted || pF._muted || vF._muted || sF.muted, sF.volume = tF._volume * vF.volume(), sF.playbackRate = tF._rate;
                try {
                  var HF = sF.play();
                  if (HF && "undefined" !== typeof Promise && (HF instanceof Promise || "function" === typeof HF.then) ? (pF._playLock = !0, lF(), HF.then((function() {
                      pF._playLock = !1, sF._unlocked = !0, jF ? pF._loadQueue() : pF._emit("play", tF._id)
                    })).catch((function() {
                      pF._playLock = !1, pF._emit("playerror", tF._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), tF._ended = !0, tF.Iq = !0
                    }))) : jF || (pF._playLock = !1, lF(), pF._emit("play", tF._id)), sF.playbackRate = tF._rate, sF.paused) return void pF._emit("playerror", tF._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== FF || tF._loop ? pF._endTimers[tF._id] = setTimeout(pF._ended.bind(pF, tF), qF) : (pF._endTimers[tF._id] = function() {
                    pF._ended(tF), sF.removeEventListener("ended", pF._endTimers[tF._id], !1)
                  }, sF.addEventListener("ended", pF._endTimers[tF._id], !1))
                } catch (oF) {
                  pF._emit("playerror", tF._id, oF)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === sF.src && (sF.src = pF._src, sF.load());
              var JF = window && window.ejecta || !sF.readyState && vF._navigator.isCocoonJS;
              if (sF.readyState >= 3 || JF) yF();
              else {
                pF._playLock = !0, pF._state = "loading";
                var RF = function() {
                  pF._state = "loaded", yF(), sF.removeEventListener(vF._canPlayEvent, RF, !1)
                };
                sF.addEventListener(vF._canPlayEvent, RF, !1), pF._clearTimer(tF._id)
              }
            }
            return tF._id
          }
          pF._ended(tF)
        },
        pause: function(FF) {
          var jF = this;
          if ("loaded" !== jF._state || jF._playLock) return jF._queue.push({
            event: "pause",
            action: function() {
              jF.pause(FF)
            }
          }), jF;
          for (var pF = jF._getSoundIds(FF), HF = 0; HF < pF.length; HF++) {
            jF._clearTimer(pF[HF]);
            var oF = jF._soundById(pF[HF]);
            if (oF && !oF.Iq && (oF._seek = jF.seek(pF[HF]), oF._rateSeek = 0, oF.Iq = !0, jF._stopFade(pF[HF]), oF._node))
              if (jF._webAudio) {
                if (!oF._node.bufferSource) continue;
                "undefined" === typeof oF._node.bufferSource.stop ? oF._node.bufferSource.noteOff(0) : oF._node.bufferSource.stop(0), jF._cleanBuffer(oF._node)
              } else isNaN(oF._node.duration) && oF._node.duration !== 1 / 0 || oF._node.pause();
            arguments[1] || jF._emit("pause", oF ? oF._id : null)
          }
          return jF
        },
        stop: function(FF, jF) {
          var pF = this;
          if ("loaded" !== pF._state || pF._playLock) return pF._queue.push({
            event: "stop",
            action: function() {
              pF.stop(FF)
            }
          }), pF;
          for (var HF = pF._getSoundIds(FF), oF = 0; oF < HF.length; oF++) {
            pF._clearTimer(HF[oF]);
            var vF = pF._soundById(HF[oF]);
            vF && (vF._seek = vF._start || 0, vF._rateSeek = 0, vF.Iq = !0, vF._ended = !0, pF._stopFade(HF[oF]), vF._node && (pF._webAudio ? vF._node.bufferSource && ("undefined" === typeof vF._node.bufferSource.stop ? vF._node.bufferSource.noteOff(0) : vF._node.bufferSource.stop(0), pF._cleanBuffer(vF._node)) : isNaN(vF._node.duration) && vF._node.duration !== 1 / 0 || (vF._node.currentTime = vF._start || 0, vF._node.pause(), vF._node.duration === 1 / 0 && pF._clearSound(vF._node))), jF || pF._emit("stop", vF._id))
          }
          return pF
        },
        mute: function(FF, jF) {
          var pF = this;
          if ("loaded" !== pF._state || pF._playLock) return pF._queue.push({
            event: "mute",
            action: function() {
              pF.mute(FF, jF)
            }
          }), pF;
          if ("undefined" === typeof jF) {
            if ("boolean" !== typeof FF) return pF._muted;
            pF._muted = FF
          }
          for (var HF = pF._getSoundIds(jF), oF = 0; oF < HF.length; oF++) {
            var WF = pF._soundById(HF[oF]);
            WF && (WF._muted = FF, WF._interval && pF._stopFade(WF._id), pF._webAudio && WF._node ? WF._node.gain.setValueAtTime(FF ? 0 : WF._volume, vF.ctx.currentTime) : WF._node && (WF._node.muted = !!vF._muted || FF), pF._emit("mute", WF._id))
          }
          return pF
        },
        volume: function() {
          var FF, jF, pF, HF = this,
            oF = arguments;
          if (0 === oF.length) return HF._volume;
          if (1 === oF.length || 2 === oF.length && "undefined" === typeof oF[1] ? HF._getSoundIds().indexOf(oF[0]) >= 0 ? jF = parseInt(oF[0], 10) : FF = parseFloat(oF[0]) : oF.length >= 2 && (FF = parseFloat(oF[0]), jF = parseInt(oF[1], 10)), !("undefined" !== typeof FF && FF >= 0 && FF <= 1)) return (pF = jF ? HF._soundById(jF) : HF._sounds[0]) ? pF._volume : 0;
          if ("loaded" !== HF._state || HF._playLock) return HF._queue.push({
            event: "volume",
            action: function() {
              HF.volume.apply(HF, oF)
            }
          }), HF;
          "undefined" === typeof jF && (HF._volume = FF), jF = HF._getSoundIds(jF);
          for (var WF = 0; WF < jF.length; WF++)(pF = HF._soundById(jF[WF])) && (pF._volume = FF, oF[2] || HF._stopFade(jF[WF]), HF._webAudio && pF._node && !pF._muted ? pF._node.gain.setValueAtTime(FF, vF.ctx.currentTime) : pF._node && !pF._muted && (pF._node.volume = FF * vF.volume()), HF._emit("volume", pF._id));
          return HF
        },
        fade: function(FF, jF, pF, HF) {
          var oF = this;
          if ("loaded" !== oF._state || oF._playLock) return oF._queue.push({
            event: "fade",
            action: function() {
              oF.fade(FF, jF, pF, HF)
            }
          }), oF;
          FF = Math.min(Math.max(0, parseFloat(FF)), 1), jF = Math.min(Math.max(0, parseFloat(jF)), 1), pF = parseFloat(pF), oF.volume(FF, HF);
          for (var WF = oF._getSoundIds(HF), tF = 0; tF < WF.length; tF++) {
            var KF = oF._soundById(WF[tF]);
            if (KF) {
              if (HF || oF._stopFade(WF[tF]), oF._webAudio && !KF._muted) {
                var zF = vF.ctx.currentTime,
                  CF = zF + pF / 1e3;
                KF._volume = FF, KF._node.gain.setValueAtTime(FF, zF), KF._node.gain.linearRampToValueAtTime(jF, CF)
              }
              oF._startFadeInterval(KF, FF, jF, pF, WF[tF], "undefined" === typeof HF)
            }
          }
          return oF
        },
        _startFadeInterval: function(FF, jF, pF, HF, oF, vF) {
          var WF = this,
            tF = jF,
            KF = pF - jF,
            zF = Math.abs(KF / .01),
            CF = Math.max(4, zF > 0 ? HF / zF : HF),
            qF = Date.now();
          FF._fadeTo = pF, FF._interval = setInterval((function() {
            var oF = (Date.now() - qF) / HF;
            qF = Date.now(), tF += KF * oF, tF = Math.round(100 * tF) / 100, tF = KF < 0 ? Math.max(pF, tF) : Math.min(pF, tF), WF._webAudio ? FF._volume = tF : WF.volume(tF, FF._id, !0), vF && (WF._volume = tF), (pF < jF && tF <= pF || pF > jF && tF >= pF) && (clearInterval(FF._interval), FF._interval = null, FF._fadeTo = null, WF.volume(pF, FF._id), WF._emit("fade", FF._id))
          }), CF)
        },
        _stopFade: function(FF) {
          var jF = this,
            pF = jF._soundById(FF);
          return pF && pF._interval && (jF._webAudio && pF._node.gain.cancelScheduledValues(vF.ctx.currentTime), clearInterval(pF._interval), pF._interval = null, jF.volume(pF._fadeTo, FF), pF._fadeTo = null, jF._emit("fade", FF)), jF
        },
        loop: function() {
          var FF, jF, pF, HF = this,
            oF = arguments;
          if (0 === oF.length) return HF._loop;
          if (1 === oF.length) {
            if ("boolean" !== typeof oF[0]) return !!(pF = HF._soundById(parseInt(oF[0], 10))) && pF._loop;
            FF = oF[0], HF._loop = FF
          } else 2 === oF.length && (FF = oF[0], jF = parseInt(oF[1], 10));
          for (var vF = HF._getSoundIds(jF), WF = 0; WF < vF.length; WF++)(pF = HF._soundById(vF[WF])) && (pF._loop = FF, HF._webAudio && pF._node && pF._node.bufferSource && (pF._node.bufferSource.loop = FF, FF && (pF._node.bufferSource.loopStart = pF._start || 0, pF._node.bufferSource.loopEnd = pF._stop, HF.playing(vF[WF]) && (HF.pause(vF[WF], !0), HF.play(vF[WF], !0)))));
          return HF
        },
        rate: function() {
          var FF, jF, pF, HF = this,
            oF = arguments;
          if (0 === oF.length) jF = HF._sounds[0]._id;
          else if (1 === oF.length) {
            HF._getSoundIds().indexOf(oF[0]) >= 0 ? jF = parseInt(oF[0], 10) : FF = parseFloat(oF[0])
          } else 2 === oF.length && (FF = parseFloat(oF[0]), jF = parseInt(oF[1], 10));
          if ("number" !== typeof FF) return (pF = HF._soundById(jF)) ? pF._rate : HF._rate;
          if ("loaded" !== HF._state || HF._playLock) return HF._queue.push({
            event: "rate",
            action: function() {
              HF.rate.apply(HF, oF)
            }
          }), HF;
          "undefined" === typeof jF && (HF._rate = FF), jF = HF._getSoundIds(jF);
          for (var WF = 0; WF < jF.length; WF++)
            if (pF = HF._soundById(jF[WF])) {
              HF.playing(jF[WF]) && (pF._rateSeek = HF.seek(jF[WF]), pF._playStart = HF._webAudio ? vF.ctx.currentTime : pF._playStart), pF._rate = FF, HF._webAudio && pF._node && pF._node.bufferSource ? pF._node.bufferSource.playbackRate.setValueAtTime(FF, vF.ctx.currentTime) : pF._node && (pF._node.playbackRate = FF);
              var tF = HF.seek(jF[WF]),
                KF = 1e3 * ((HF._sprite[pF._sprite][0] + HF._sprite[pF._sprite][1]) / 1e3 - tF) / Math.abs(pF._rate);
              !HF._endTimers[jF[WF]] && pF.Iq || (HF._clearTimer(jF[WF]), HF._endTimers[jF[WF]] = setTimeout(HF._ended.bind(HF, pF), KF)), HF._emit("rate", pF._id)
            } return HF
        },
        seek: function() {
          var FF, jF, pF = this,
            HF = arguments;
          if (0 === HF.length) pF._sounds.length && (jF = pF._sounds[0]._id);
          else if (1 === HF.length) {
            pF._getSoundIds().indexOf(HF[0]) >= 0 ? jF = parseInt(HF[0], 10) : pF._sounds.length && (jF = pF._sounds[0]._id, FF = parseFloat(HF[0]))
          } else 2 === HF.length && (FF = parseFloat(HF[0]), jF = parseInt(HF[1], 10));
          if ("undefined" === typeof jF) return 0;
          if ("number" === typeof FF && ("loaded" !== pF._state || pF._playLock)) return pF._queue.push({
            event: "seek",
            action: function() {
              pF.seek.apply(pF, HF)
            }
          }), pF;
          var oF = pF._soundById(jF);
          if (oF) {
            if (!("number" === typeof FF && FF >= 0)) {
              if (pF._webAudio) {
                var WF = pF.playing(jF) ? vF.ctx.currentTime - oF._playStart : 0,
                  tF = oF._rateSeek ? oF._rateSeek - oF._seek : 0;
                return oF._seek + (tF + WF * Math.abs(oF._rate))
              }
              return oF._node.currentTime
            }
            var KF = pF.playing(jF);
            KF && pF.pause(jF, !0), oF._seek = FF, oF._ended = !1, pF._clearTimer(jF), pF._webAudio || !oF._node || isNaN(oF._node.duration) || (oF._node.currentTime = FF);
            var zF = function() {
              KF && pF.play(jF, !0), pF._emit("seek", jF)
            };
            if (KF && !pF._webAudio) {
              var CF = function() {
                pF._playLock ? setTimeout(CF, 0) : zF()
              };
              setTimeout(CF, 0)
            } else zF()
          }
          return pF
        },
        playing: function(FF) {
          var jF = this;
          if ("number" === typeof FF) {
            var pF = jF._soundById(FF);
            return !!pF && !pF.Iq
          }
          for (var HF = 0; HF < jF._sounds.length; HF++)
            if (!jF._sounds[HF].Iq) return !0;
          return !1
        },
        duration: function(FF) {
          var jF = this,
            pF = jF._duration,
            HF = jF._soundById(FF);
          return HF && (pF = jF._sprite[HF._sprite][1] / 1e3), pF
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var FF = this, jF = FF._sounds, pF = 0; pF < jF.length; pF++) jF[pF].Iq || FF.stop(jF[pF]._id), FF._webAudio || (FF._clearSound(jF[pF]._node), jF[pF]._node.removeEventListener("error", jF[pF]._errorFn, !1), jF[pF]._node.removeEventListener(vF._canPlayEvent, jF[pF]._loadFn, !1), jF[pF]._node.removeEventListener("ended", jF[pF]._endFn, !1), vF._releaseHtml5Audio(jF[pF]._node)), delete jF[pF]._node, FF._clearTimer(jF[pF]._id);
          var HF = vF._howls.indexOf(FF);
          HF >= 0 && vF._howls.splice(HF, 1);
          var oF = !0;
          for (pF = 0; pF < vF._howls.length; pF++)
            if (vF._howls[pF]._src === FF._src || FF._src.indexOf(vF._howls[pF]._src) >= 0) {
              oF = !1;
              break
            } return KF && oF && delete KF[FF._src], vF.noAudio = !1, FF._state = "unloaded", FF._sounds = [], FF = null, null
        },
        on: function(FF, jF, pF, HF) {
          var oF = this["_on" + FF];
          return "function" === typeof jF && oF.push(HF ? {
            id: pF,
            Cq: jF,
            once: HF
          } : {
            id: pF,
            Cq: jF
          }), this
        },
        off: function(FF, jF, pF) {
          var HF = this,
            oF = HF["_on" + FF],
            vF = 0;
          if ("number" === typeof jF && (pF = jF, jF = null), jF || pF)
            for (vF = 0; vF < oF.length; vF++) {
              var WF = pF === oF[vF].id;
              if (jF === oF[vF].Cq && WF || !jF && WF) {
                oF.splice(vF, 1);
                break
              }
            } else if (FF) HF["_on" + FF] = [];
            else {
              var tF = Object.keys(HF);
              for (vF = 0; vF < tF.length; vF++) 0 === tF[vF].indexOf("_on") && Array.isArray(HF[tF[vF]]) && (HF[tF[vF]] = [])
            } return HF
        },
        once: function(FF, jF, pF) {
          return this.on(FF, jF, pF, 1), this
        },
        _emit: function(FF, jF, pF) {
          for (var HF = this, oF = HF["_on" + FF], vF = oF.length - 1; vF >= 0; vF--) oF[vF].id && oF[vF].id !== jF && "load" !== FF || (setTimeout(function(FF) {
            FF.call(this, jF, pF)
          }.bind(HF, oF[vF].Cq), 0), oF[vF].once && HF.off(FF, oF[vF].Cq, oF[vF].id));
          return HF._loadQueue(FF), HF
        },
        _loadQueue: function(FF) {
          var jF = this;
          if (jF._queue.length > 0) {
            var pF = jF._queue[0];
            pF.event === FF && (jF._queue.shift(), jF._loadQueue()), FF || pF.action()
          }
          return jF
        },
        _ended: function(FF) {
          var jF = this,
            pF = FF._sprite;
          if (!jF._webAudio && FF._node && !FF._node.paused && !FF._node.ended && FF._node.currentTime < FF._stop) return setTimeout(jF._ended.bind(jF, FF), 100), jF;
          var HF = !(!FF._loop && !jF._sprite[pF][2]);
          if (jF._emit("end", FF._id), !jF._webAudio && HF && jF.stop(FF._id, !0).play(FF._id), jF._webAudio && HF) {
            jF._emit("play", FF._id), FF._seek = FF._start || 0, FF._rateSeek = 0, FF._playStart = vF.ctx.currentTime;
            var oF = 1e3 * (FF._stop - FF._start) / Math.abs(FF._rate);
            jF._endTimers[FF._id] = setTimeout(jF._ended.bind(jF, FF), oF)
          }
          return jF._webAudio && !HF && (FF.Iq = !0, FF._ended = !0, FF._seek = FF._start || 0, FF._rateSeek = 0, jF._clearTimer(FF._id), jF._cleanBuffer(FF._node), vF._autoSuspend()), jF._webAudio || HF || jF.stop(FF._id, !0), jF
        },
        _clearTimer: function(FF) {
          var jF = this;
          if (jF._endTimers[FF]) {
            if ("function" !== typeof jF._endTimers[FF]) clearTimeout(jF._endTimers[FF]);
            else {
              var pF = jF._soundById(FF);
              pF && pF._node && pF._node.removeEventListener("ended", jF._endTimers[FF], !1)
            }
            delete jF._endTimers[FF]
          }
          return jF
        },
        _soundById: function(FF) {
          for (var jF = this, pF = 0; pF < jF._sounds.length; pF++)
            if (FF === jF._sounds[pF]._id) return jF._sounds[pF];
          return null
        },
        _inactiveSound: function() {
          var FF = this;
          FF._drain();
          for (var jF = 0; jF < FF._sounds.length; jF++)
            if (FF._sounds[jF]._ended) return FF._sounds[jF].reset();
          return new tF(FF)
        },
        _drain: function() {
          var FF = this,
            jF = FF._pool,
            pF = 0,
            HF = 0;
          if (!(FF._sounds.length < jF)) {
            for (HF = 0; HF < FF._sounds.length; HF++) FF._sounds[HF]._ended && pF++;
            for (HF = FF._sounds.length - 1; HF >= 0; HF--) {
              if (pF <= jF) return;
              FF._sounds[HF]._ended && (FF._webAudio && FF._sounds[HF]._node && FF._sounds[HF]._node.disconnect(0), FF._sounds.splice(HF, 1), pF--)
            }
          }
        },
        _getSoundIds: function(FF) {
          if ("undefined" === typeof FF) {
            for (var jF = [], pF = 0; pF < this._sounds.length; pF++) jF.push(this._sounds[pF]._id);
            return jF
          }
          return [FF]
        },
        _refreshBuffer: function(FF) {
          return FF._node.bufferSource = vF.ctx.createBufferSource(), FF._node.bufferSource.buffer = KF[this._src], FF._panner ? FF._node.bufferSource.connect(FF._panner) : FF._node.bufferSource.connect(FF._node), FF._node.bufferSource.loop = FF._loop, FF._loop && (FF._node.bufferSource.loopStart = FF._start || 0, FF._node.bufferSource.loopEnd = FF._stop || 0), FF._node.bufferSource.playbackRate.setValueAtTime(FF._rate, vF.ctx.currentTime), this
        },
        _cleanBuffer: function(FF) {
          var jF = vF._navigator && vF._navigator.vendor.indexOf("Apple") >= 0;
          if (vF._scratchBuffer && FF.bufferSource && (FF.bufferSource.onended = null, FF.bufferSource.disconnect(0), jF)) try {
            FF.bufferSource.buffer = vF._scratchBuffer
          } catch (pF) {}
          return FF.bufferSource = null, this
        },
        _clearSound: function(FF) {
          /MSIE |Trident\//.test(vF._navigator && vF._navigator.userAgent) || (FF.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var tF = function(FF) {
        this._parent = FF, this.init()
      };
      tF.prototype = {
        init: function() {
          var FF = this,
            jF = FF._parent;
          return FF._muted = jF._muted, FF._loop = jF._loop, FF._volume = jF._volume, FF._rate = jF._rate, FF._seek = 0, FF.Iq = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++vF._counter, jF._sounds.push(FF), FF.create(), FF
        },
        create: function() {
          var FF = this,
            jF = FF._parent,
            pF = vF._muted || FF._muted || FF._parent._muted ? 0 : FF._volume;
          return jF._webAudio ? (FF._node = "undefined" === typeof vF.ctx.createGain ? vF.ctx.createGainNode() : vF.ctx.createGain(), FF._node.gain.setValueAtTime(pF, vF.ctx.currentTime), FF._node.paused = !0, FF._node.connect(vF.masterGain)) : vF.noAudio || (FF._node = vF._obtainHtml5Audio(), FF._errorFn = FF._errorListener.bind(FF), FF._node.addEventListener("error", FF._errorFn, !1), FF._loadFn = FF._loadListener.bind(FF), FF._node.addEventListener(vF._canPlayEvent, FF._loadFn, !1), FF._endFn = FF._endListener.bind(FF), FF._node.addEventListener("ended", FF._endFn, !1), FF._node.src = jF._src, FF._node.preload = !0 === jF._preload ? "auto" : jF._preload, FF._node.volume = pF * vF.volume(), FF._node.load()), FF
        },
        reset: function() {
          var FF = this,
            jF = FF._parent;
          return FF._muted = jF._muted, FF._loop = jF._loop, FF._volume = jF._volume, FF._rate = jF._rate, FF._seek = 0, FF._rateSeek = 0, FF.Iq = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++vF._counter, FF
        },
        _errorListener: function() {
          var FF = this;
          FF._parent._emit("loaderror", FF._id, FF._node.error ? FF._node.error.code : 0), FF._node.removeEventListener("error", FF._errorFn, !1)
        },
        _loadListener: function() {
          var FF = this,
            jF = FF._parent;
          jF._duration = Math.ceil(10 * FF._node.duration) / 10, 0 === Object.keys(jF._sprite).length && (jF._sprite = {
            __default: [0, 1e3 * jF._duration]
          }), "loaded" !== jF._state && (jF._state = "loaded", jF._emit("load"), jF._loadQueue()), FF._node.removeEventListener(vF._canPlayEvent, FF._loadFn, !1)
        },
        _endListener: function() {
          var FF = this,
            jF = FF._parent;
          jF._duration === 1 / 0 && (jF._duration = Math.ceil(10 * FF._node.duration) / 10, jF._sprite.__default[1] === 1 / 0 && (jF._sprite.__default[1] = 1e3 * jF._duration), jF._ended(FF)), FF._node.removeEventListener("ended", FF._endFn, !1)
        }
      };
      var KF = {},
        zF = function(FF) {
          var jF = FF._src;
          if (KF[jF]) return FF._duration = KF[jF].duration, void gF(FF);
          if (/^data:[^;]+;base64,/.test(jF)) {
            for (var pF = atob(jF.split(",")[1]), HF = new Uint8Array(pF.length), oF = 0; oF < pF.length; ++oF) HF[oF] = pF.charCodeAt(oF);
            qF(HF.buffer, FF)
          } else {
            var vF = new XMLHttpRequest;
            vF.open(FF._xhr.method, jF, !0), vF.withCredentials = FF._xhr.withCredentials, vF.responseType = "arraybuffer", FF._xhr.headers && Object.keys(FF._xhr.headers).forEach((function(jF) {
              vF.setRequestHeader(jF, FF._xhr.headers[jF])
            })), vF.onload = function() {
              var jF = (vF.status + "")[0];
              "0" === jF || "2" === jF || "3" === jF ? qF(vF.response, FF) : FF._emit("loaderror", null, "Failed loading audio file with status: " + vF.status + ".")
            }, vF.onerror = function() {
              FF._webAudio && (FF._html5 = !0, FF._webAudio = !1, FF._sounds = [], delete KF[jF], FF.load())
            }, CF(vF)
          }
        },
        CF = function(FF) {
          try {
            FF.send()
          } catch (jF) {
            FF.onerror()
          }
        },
        qF = function(FF, jF) {
          var pF = function() {
              jF._emit("loaderror", null, "Decoding audio data failed.")
            },
            HF = function(FF) {
              FF && jF._sounds.length > 0 ? (KF[jF._src] = FF, gF(jF, FF)) : pF()
            };
          "undefined" !== typeof Promise && 1 === vF.ctx.decodeAudioData.length ? vF.ctx.decodeAudioData(FF).then(HF).catch(pF) : vF.ctx.decodeAudioData(FF, HF, pF)
        },
        gF = function(FF, jF) {
          jF && !FF._duration && (FF._duration = jF.duration), 0 === Object.keys(FF._sprite).length && (FF._sprite = {
            __default: [0, 1e3 * FF._duration]
          }), "loaded" !== FF._state && (FF._state = "loaded", FF._emit("load"), FF._loadQueue())
        },
        iF = function() {
          if (vF.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? vF.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? vF.ctx = new webkitAudioContext : vF.usingWebAudio = !1
            } catch (oF) {
              vF.usingWebAudio = !1
            }
            vF.ctx || (vF.usingWebAudio = !1);
            var FF = /iP(hone|od|ad)/.test(vF._navigator && vF._navigator.platform),
              jF = vF._navigator && vF._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              pF = jF ? parseInt(jF[1], 10) : null;
            if (FF && pF && pF < 9) {
              var HF = /safari/.test(vF._navigator && vF._navigator.userAgent.toLowerCase());
              vF._navigator && !HF && (vF.usingWebAudio = !1)
            }
            vF.usingWebAudio && (vF.masterGain = "undefined" === typeof vF.ctx.createGain ? vF.ctx.createGainNode() : vF.ctx.createGain(), vF.masterGain.gain.setValueAtTime(vF._muted ? 0 : vF._volume, vF.ctx.currentTime), vF.masterGain.connect(vF.ctx.destination)), vF._setup()
          }
        };
      void 0 === (HF = function() {
        return {
          Howler: vF,
          Howl: WF
        }
      }.apply(jF, [])) || (FF.exports = HF), jF.Howler = vF, jF.Howl = WF, "undefined" !== typeof pF.g ? (pF.g.HowlerGlobal = oF, pF.g.Howler = vF, pF.g.Howl = WF, pF.g.Sound = tF) : "undefined" !== typeof window && (window.HowlerGlobal = oF, window.Howler = vF, window.Howl = WF, window.Sound = tF)
    }(),
    function() {
      var FF;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(FF) {
        var jF = this;
        if (!jF.ctx || !jF.ctx.listener) return jF;
        for (var pF = jF._howls.length - 1; pF >= 0; pF--) jF._howls[pF].stereo(FF);
        return jF
      }, HowlerGlobal.prototype.pos = function(FF, jF, pF) {
        var HF = this;
        return HF.ctx && HF.ctx.listener ? (jF = "number" !== typeof jF ? HF._pos[1] : jF, pF = "number" !== typeof pF ? HF._pos[2] : pF, "number" !== typeof FF ? HF._pos : (HF._pos = [FF, jF, pF], "undefined" !== typeof HF.ctx.listener.positionX ? (HF.ctx.listener.positionX.setTargetAtTime(HF._pos[0], Howler.ctx.currentTime, .1), HF.ctx.listener.positionY.setTargetAtTime(HF._pos[1], Howler.ctx.currentTime, .1), HF.ctx.listener.positionZ.setTargetAtTime(HF._pos[2], Howler.ctx.currentTime, .1)) : HF.ctx.listener.setPosition(HF._pos[0], HF._pos[1], HF._pos[2]), HF)) : HF
      }, HowlerGlobal.prototype.orientation = function(FF, jF, pF, HF, oF, vF) {
        var WF = this;
        if (!WF.ctx || !WF.ctx.listener) return WF;
        var tF = WF._orientation;
        return jF = "number" !== typeof jF ? tF[1] : jF, pF = "number" !== typeof pF ? tF[2] : pF, HF = "number" !== typeof HF ? tF[3] : HF, oF = "number" !== typeof oF ? tF[4] : oF, vF = "number" !== typeof vF ? tF[5] : vF, "number" !== typeof FF ? tF : (WF._orientation = [FF, jF, pF, HF, oF, vF], "undefined" !== typeof WF.ctx.listener.forwardX ? (WF.ctx.listener.forwardX.setTargetAtTime(FF, Howler.ctx.currentTime, .1), WF.ctx.listener.forwardY.setTargetAtTime(jF, Howler.ctx.currentTime, .1), WF.ctx.listener.forwardZ.setTargetAtTime(pF, Howler.ctx.currentTime, .1), WF.ctx.listener.upX.setTargetAtTime(HF, Howler.ctx.currentTime, .1), WF.ctx.listener.upY.setTargetAtTime(oF, Howler.ctx.currentTime, .1), WF.ctx.listener.upZ.setTargetAtTime(vF, Howler.ctx.currentTime, .1)) : WF.ctx.listener.setOrientation(FF, jF, pF, HF, oF, vF), WF)
      }, Howl.prototype.init = (FF = Howl.prototype.init, function(jF) {
        var pF = this;
        return pF._orientation = jF.orientation || [1, 0, 0], pF._stereo = jF.stereo || null, pF._pos = jF.pos || null, pF._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof jF.coneInnerAngle ? jF.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof jF.coneOuterAngle ? jF.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof jF.coneOuterGain ? jF.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof jF.distanceModel ? jF.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof jF.maxDistance ? jF.maxDistance : 1e4,
          panningModel: "undefined" !== typeof jF.panningModel ? jF.panningModel : "HRTF",
          refDistance: "undefined" !== typeof jF.refDistance ? jF.refDistance : 1,
          rolloffFactor: "undefined" !== typeof jF.rolloffFactor ? jF.rolloffFactor : 1
        }, pF._onstereo = jF.onstereo ? [{
          Cq: jF.onstereo
        }] : [], pF._onpos = jF.onpos ? [{
          Cq: jF.onpos
        }] : [], pF._onorientation = jF.onorientation ? [{
          Cq: jF.onorientation
        }] : [], FF.call(this, jF)
      }), Howl.prototype.stereo = function(FF, pF) {
        var HF = this;
        if (!HF._webAudio) return HF;
        if ("loaded" !== HF._state) return HF._queue.push({
          event: "stereo",
          action: function() {
            HF.stereo(FF, pF)
          }
        }), HF;
        var oF = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof pF) {
          if ("number" !== typeof FF) return HF._stereo;
          HF._stereo = FF, HF._pos = [FF, 0, 0]
        }
        for (var vF = HF._getSoundIds(pF), WF = 0; WF < vF.length; WF++) {
          var tF = HF._soundById(vF[WF]);
          if (tF) {
            if ("number" !== typeof FF) return tF._stereo;
            tF._stereo = FF, tF._pos = [FF, 0, 0], tF._node && (tF._pannerAttr.panningModel = "equalpower", tF._panner && tF._panner.pan || jF(tF, oF), "spatial" === oF ? "undefined" !== typeof tF._panner.positionX ? (tF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime), tF._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), tF._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : tF._panner.setPosition(FF, 0, 0) : tF._panner.pan.setValueAtTime(FF, Howler.ctx.currentTime)), HF._emit("stereo", tF._id)
          }
        }
        return HF
      }, Howl.prototype.pos = function(FF, pF, HF, oF) {
        var vF = this;
        if (!vF._webAudio) return vF;
        if ("loaded" !== vF._state) return vF._queue.push({
          event: "pos",
          action: function() {
            vF.pos(FF, pF, HF, oF)
          }
        }), vF;
        if (pF = "number" !== typeof pF ? 0 : pF, HF = "number" !== typeof HF ? -.5 : HF, "undefined" === typeof oF) {
          if ("number" !== typeof FF) return vF._pos;
          vF._pos = [FF, pF, HF]
        }
        for (var WF = vF._getSoundIds(oF), tF = 0; tF < WF.length; tF++) {
          var KF = vF._soundById(WF[tF]);
          if (KF) {
            if ("number" !== typeof FF) return KF._pos;
            KF._pos = [FF, pF, HF], KF._node && (KF._panner && !KF._panner.pan || jF(KF, "spatial"), "undefined" !== typeof KF._panner.positionX ? (KF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime), KF._panner.positionY.setValueAtTime(pF, Howler.ctx.currentTime), KF._panner.positionZ.setValueAtTime(HF, Howler.ctx.currentTime)) : KF._panner.setPosition(FF, pF, HF)), vF._emit("pos", KF._id)
          }
        }
        return vF
      }, Howl.prototype.orientation = function(FF, pF, HF, oF) {
        var vF = this;
        if (!vF._webAudio) return vF;
        if ("loaded" !== vF._state) return vF._queue.push({
          event: "orientation",
          action: function() {
            vF.orientation(FF, pF, HF, oF)
          }
        }), vF;
        if (pF = "number" !== typeof pF ? vF._orientation[1] : pF, HF = "number" !== typeof HF ? vF._orientation[2] : HF, "undefined" === typeof oF) {
          if ("number" !== typeof FF) return vF._orientation;
          vF._orientation = [FF, pF, HF]
        }
        for (var WF = vF._getSoundIds(oF), tF = 0; tF < WF.length; tF++) {
          var KF = vF._soundById(WF[tF]);
          if (KF) {
            if ("number" !== typeof FF) return KF._orientation;
            KF._orientation = [FF, pF, HF], KF._node && (KF._panner || (KF._pos || (KF._pos = vF._pos || [0, 0, -.5]), jF(KF, "spatial")), "undefined" !== typeof KF._panner.orientationX ? (KF._panner.orientationX.setValueAtTime(FF, Howler.ctx.currentTime), KF._panner.orientationY.setValueAtTime(pF, Howler.ctx.currentTime), KF._panner.orientationZ.setValueAtTime(HF, Howler.ctx.currentTime)) : KF._panner.setOrientation(FF, pF, HF)), vF._emit("orientation", KF._id)
          }
        }
        return vF
      }, Howl.prototype.pannerAttr = function() {
        var FF, pF, HF, oF = this,
          vF = arguments;
        if (!oF._webAudio) return oF;
        if (0 === vF.length) return oF._pannerAttr;
        if (1 === vF.length) {
          if ("object" !== typeof vF[0]) return (HF = oF._soundById(parseInt(vF[0], 10))) ? HF._pannerAttr : oF._pannerAttr;
          FF = vF[0], "undefined" === typeof pF && (FF.pannerAttr || (FF.pannerAttr = {
            coneInnerAngle: FF.coneInnerAngle,
            coneOuterAngle: FF.coneOuterAngle,
            coneOuterGain: FF.coneOuterGain,
            distanceModel: FF.distanceModel,
            maxDistance: FF.maxDistance,
            refDistance: FF.refDistance,
            rolloffFactor: FF.rolloffFactor,
            panningModel: FF.panningModel
          }), oF._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof FF.pannerAttr.coneInnerAngle ? FF.pannerAttr.coneInnerAngle : oF._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof FF.pannerAttr.coneOuterAngle ? FF.pannerAttr.coneOuterAngle : oF._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof FF.pannerAttr.coneOuterGain ? FF.pannerAttr.coneOuterGain : oF._coneOuterGain,
            distanceModel: "undefined" !== typeof FF.pannerAttr.distanceModel ? FF.pannerAttr.distanceModel : oF._distanceModel,
            maxDistance: "undefined" !== typeof FF.pannerAttr.maxDistance ? FF.pannerAttr.maxDistance : oF._maxDistance,
            refDistance: "undefined" !== typeof FF.pannerAttr.refDistance ? FF.pannerAttr.refDistance : oF._refDistance,
            rolloffFactor: "undefined" !== typeof FF.pannerAttr.rolloffFactor ? FF.pannerAttr.rolloffFactor : oF._rolloffFactor,
            panningModel: "undefined" !== typeof FF.pannerAttr.panningModel ? FF.pannerAttr.panningModel : oF._panningModel
          })
        } else 2 === vF.length && (FF = vF[0], pF = parseInt(vF[1], 10));
        for (var WF = oF._getSoundIds(pF), tF = 0; tF < WF.length; tF++)
          if (HF = oF._soundById(WF[tF])) {
            var KF = HF._pannerAttr;
            KF = {
              coneInnerAngle: "undefined" !== typeof FF.coneInnerAngle ? FF.coneInnerAngle : KF.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof FF.coneOuterAngle ? FF.coneOuterAngle : KF.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof FF.coneOuterGain ? FF.coneOuterGain : KF.coneOuterGain,
              distanceModel: "undefined" !== typeof FF.distanceModel ? FF.distanceModel : KF.distanceModel,
              maxDistance: "undefined" !== typeof FF.maxDistance ? FF.maxDistance : KF.maxDistance,
              refDistance: "undefined" !== typeof FF.refDistance ? FF.refDistance : KF.refDistance,
              rolloffFactor: "undefined" !== typeof FF.rolloffFactor ? FF.rolloffFactor : KF.rolloffFactor,
              panningModel: "undefined" !== typeof FF.panningModel ? FF.panningModel : KF.panningModel
            };
            var zF = HF._panner;
            zF ? (zF.coneInnerAngle = KF.coneInnerAngle, zF.coneOuterAngle = KF.coneOuterAngle, zF.coneOuterGain = KF.coneOuterGain, zF.distanceModel = KF.distanceModel, zF.maxDistance = KF.maxDistance, zF.refDistance = KF.refDistance, zF.rolloffFactor = KF.rolloffFactor, zF.panningModel = KF.panningModel) : (HF._pos || (HF._pos = oF._pos || [0, 0, -.5]), jF(HF, "spatial"))
          } return oF
      }, Sound.prototype.init = function(FF) {
        return function() {
          var jF = this,
            pF = jF._parent;
          jF._orientation = pF._orientation, jF._stereo = pF._stereo, jF._pos = pF._pos, jF._pannerAttr = pF._pannerAttr, FF.call(this), jF._stereo ? pF.stereo(jF._stereo) : jF._pos && pF.pos(jF._pos[0], jF._pos[1], jF._pos[2], jF._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(FF) {
        return function() {
          var jF = this,
            pF = jF._parent;
          return jF._orientation = pF._orientation, jF._stereo = pF._stereo, jF._pos = pF._pos, jF._pannerAttr = pF._pannerAttr, jF._stereo ? pF.stereo(jF._stereo) : jF._pos ? pF.pos(jF._pos[0], jF._pos[1], jF._pos[2], jF._id) : jF._panner && (jF._panner.disconnect(0), jF._panner = void 0, pF._refreshBuffer(jF)), FF.call(this)
        }
      }(Sound.prototype.reset);
      var jF = function(FF, jF) {
        "spatial" === (jF = jF || "spatial") ? (FF._panner = Howler.ctx.createPanner(), FF._panner.coneInnerAngle = FF._pannerAttr.coneInnerAngle, FF._panner.coneOuterAngle = FF._pannerAttr.coneOuterAngle, FF._panner.coneOuterGain = FF._pannerAttr.coneOuterGain, FF._panner.distanceModel = FF._pannerAttr.distanceModel, FF._panner.maxDistance = FF._pannerAttr.maxDistance, FF._panner.refDistance = FF._pannerAttr.refDistance, FF._panner.rolloffFactor = FF._pannerAttr.rolloffFactor, FF._panner.panningModel = FF._pannerAttr.panningModel, "undefined" !== typeof FF._panner.positionX ? (FF._panner.positionX.setValueAtTime(FF._pos[0], Howler.ctx.currentTime), FF._panner.positionY.setValueAtTime(FF._pos[1], Howler.ctx.currentTime), FF._panner.positionZ.setValueAtTime(FF._pos[2], Howler.ctx.currentTime)) : FF._panner.setPosition(FF._pos[0], FF._pos[1], FF._pos[2]), "undefined" !== typeof FF._panner.orientationX ? (FF._panner.orientationX.setValueAtTime(FF._orientation[0], Howler.ctx.currentTime), FF._panner.orientationY.setValueAtTime(FF._orientation[1], Howler.ctx.currentTime), FF._panner.orientationZ.setValueAtTime(FF._orientation[2], Howler.ctx.currentTime)) : FF._panner.setOrientation(FF._orientation[0], FF._orientation[1], FF._orientation[2])) : (FF._panner = Howler.ctx.createStereoPanner(), FF._panner.pan.setValueAtTime(FF._stereo, Howler.ctx.currentTime)), FF._panner.connect(FF._node), FF.Iq || FF._parent.pause(FF._id, !0).play(FF._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);