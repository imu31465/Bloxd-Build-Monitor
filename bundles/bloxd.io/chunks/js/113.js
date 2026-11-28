/*! For license information please see 75ii39.113.c1671940.chunk.js.LICENSE.txt */
export const id = 113;
export const ids = [113];
export const modules = {
  5734: (JJ, ZJ, cJ) => {
    var eJ;
    ! function() {
      var sJ = function() {
        this.init()
      };
      sJ.prototype = {
        init: function() {
          var JJ = this || nJ;
          return JJ._counter = 1e3, JJ._html5AudioPool = [], JJ.html5PoolSize = 10, JJ._codecs = {}, JJ._howls = [], JJ._muted = !1, JJ._volume = 1, JJ._canPlayEvent = "canplaythrough", JJ._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, JJ.masterGain = null, JJ.noAudio = !1, JJ.usingWebAudio = !0, JJ.autoSuspend = !0, JJ.ctx = null, JJ.autoUnlock = !0, JJ._setup(), JJ
        },
        volume: function(JJ) {
          var ZJ = this || nJ;
          if (JJ = parseFloat(JJ), ZJ.ctx || RJ(), "undefined" !== typeof JJ && JJ >= 0 && JJ <= 1) {
            if (ZJ._volume = JJ, ZJ._muted) return ZJ;
            ZJ.usingWebAudio && ZJ.masterGain.gain.setValueAtTime(JJ, nJ.ctx.currentTime);
            for (var cJ = 0; cJ < ZJ._howls.length; cJ++)
              if (!ZJ._howls[cJ]._webAudio)
                for (var eJ = ZJ._howls[cJ]._getSoundIds(), sJ = 0; sJ < eJ.length; sJ++) {
                  var WJ = ZJ._howls[cJ]._soundById(eJ[sJ]);
                  WJ && WJ._node && (WJ._node.volume = WJ._volume * JJ)
                }
            return ZJ
          }
          return ZJ._volume
        },
        mute: function(JJ) {
          var ZJ = this || nJ;
          ZJ.ctx || RJ(), ZJ._muted = JJ, ZJ.usingWebAudio && ZJ.masterGain.gain.setValueAtTime(JJ ? 0 : ZJ._volume, nJ.ctx.currentTime);
          for (var cJ = 0; cJ < ZJ._howls.length; cJ++)
            if (!ZJ._howls[cJ]._webAudio)
              for (var eJ = ZJ._howls[cJ]._getSoundIds(), sJ = 0; sJ < eJ.length; sJ++) {
                var WJ = ZJ._howls[cJ]._soundById(eJ[sJ]);
                WJ && WJ._node && (WJ._node.muted = !!JJ || WJ._muted)
              }
          return ZJ
        },
        stop: function() {
          for (var JJ = this || nJ, ZJ = 0; ZJ < JJ._howls.length; ZJ++) JJ._howls[ZJ].stop();
          return JJ
        },
        unload: function() {
          for (var JJ = this || nJ, ZJ = JJ._howls.length - 1; ZJ >= 0; ZJ--) JJ._howls[ZJ].unload();
          return JJ.usingWebAudio && JJ.ctx && "undefined" !== typeof JJ.ctx.close && (JJ.ctx.close(), JJ.ctx = null, RJ()), JJ
        },
        codecs: function(JJ) {
          return (this || nJ)._codecs[JJ.replace(/^x-/, "")]
        },
        _setup: function() {
          var JJ = this || nJ;
          if (JJ.state = JJ.ctx && JJ.ctx.state || "suspended", JJ._autoSuspend(), !JJ.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (JJ._canPlayEvent = "canplay")
            } catch (ZJ) {
              JJ.noAudio = !0
            } else JJ.noAudio = !0;
          try {
            (new Audio).muted && (JJ.noAudio = !0)
          } catch (ZJ) {}
          return JJ.noAudio || JJ._setupCodecs(), JJ
        },
        _setupCodecs: function() {
          var JJ = this || nJ,
            ZJ = null;
          try {
            ZJ = "undefined" !== typeof Audio ? new Audio : null
          } catch (iJ) {
            return JJ
          }
          if (!ZJ || "function" !== typeof ZJ.canPlayType) return JJ;
          var cJ = ZJ.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            eJ = JJ._navigator ? JJ._navigator.userAgent : "",
            sJ = eJ.match(/OPR\/([0-6].)/g),
            WJ = sJ && parseInt(sJ[0].split("/")[1], 10) < 33,
            PJ = -1 !== eJ.indexOf("Safari") && -1 === eJ.indexOf("Chrome"),
            xJ = eJ.match(/Version\/(.*?) /),
            FJ = PJ && xJ && parseInt(xJ[1], 10) < 15;
          return JJ._codecs = {
            mp3: !(WJ || !cJ && !ZJ.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!cJ,
            opus: !!ZJ.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!ZJ.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!ZJ.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(ZJ.canPlayType('audio/wav; codecs="1"') || ZJ.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!ZJ.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!ZJ.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(ZJ.canPlayType("audio/x-m4a;") || ZJ.canPlayType("audio/m4a;") || ZJ.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(ZJ.canPlayType("audio/x-m4b;") || ZJ.canPlayType("audio/m4b;") || ZJ.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(ZJ.canPlayType("audio/x-mp4;") || ZJ.canPlayType("audio/mp4;") || ZJ.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(FJ || !ZJ.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(FJ || !ZJ.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!ZJ.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(ZJ.canPlayType("audio/x-flac;") || ZJ.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, JJ
        },
        _unlockAudio: function() {
          var JJ = this || nJ;
          if (!JJ._audioUnlocked && JJ.ctx) {
            JJ._audioUnlocked = !1, JJ.autoUnlock = !1, JJ._mobileUnloaded || 44100 === JJ.ctx.sampleRate || (JJ._mobileUnloaded = !0, JJ.unload()), JJ._scratchBuffer = JJ.ctx.createBuffer(1, 1, 22050);
            var ZJ = function(cJ) {
              for (; JJ._html5AudioPool.length < JJ.html5PoolSize;) try {
                var eJ = new Audio;
                eJ._unlocked = !0, JJ._releaseHtml5Audio(eJ)
              } catch (cJ) {
                JJ.noAudio = !0;
                break
              }
              for (var sJ = 0; sJ < JJ._howls.length; sJ++)
                if (!JJ._howls[sJ]._webAudio)
                  for (var nJ = JJ._howls[sJ]._getSoundIds(), WJ = 0; WJ < nJ.length; WJ++) {
                    var PJ = JJ._howls[sJ]._soundById(nJ[WJ]);
                    PJ && PJ._node && !PJ._node._unlocked && (PJ._node._unlocked = !0, PJ._node.load())
                  }
              JJ._autoResume();
              var xJ = JJ.ctx.createBufferSource();
              xJ.buffer = JJ._scratchBuffer, xJ.connect(JJ.ctx.destination), "undefined" === typeof xJ.start ? xJ.noteOn(0) : xJ.start(0), "function" === typeof JJ.ctx.resume && JJ.ctx.resume(), xJ.onended = function() {
                xJ.disconnect(0), JJ._audioUnlocked = !0, document.removeEventListener("touchstart", ZJ, !0), document.removeEventListener("touchend", ZJ, !0), document.removeEventListener("click", ZJ, !0), document.removeEventListener("keydown", ZJ, !0);
                for (var cJ = 0; cJ < JJ._howls.length; cJ++) JJ._howls[cJ]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", ZJ, !0), document.addEventListener("touchend", ZJ, !0), document.addEventListener("click", ZJ, !0), document.addEventListener("keydown", ZJ, !0), JJ
          }
        },
        _obtainHtml5Audio: function() {
          var JJ = this || nJ;
          if (JJ._html5AudioPool.length) return JJ._html5AudioPool.pop();
          var ZJ = (new Audio).play();
          return ZJ && "undefined" !== typeof Promise && (ZJ instanceof Promise || "function" === typeof ZJ.then) && ZJ.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(JJ) {
          var ZJ = this || nJ;
          return JJ._unlocked && ZJ._html5AudioPool.push(JJ), ZJ
        },
        _autoSuspend: function() {
          var JJ = this;
          if (JJ.autoSuspend && JJ.ctx && "undefined" !== typeof JJ.ctx.suspend && nJ.usingWebAudio) {
            for (var ZJ = 0; ZJ < JJ._howls.length; ZJ++)
              if (JJ._howls[ZJ]._webAudio)
                for (var cJ = 0; cJ < JJ._howls[ZJ]._sounds.length; cJ++)
                  if (!JJ._howls[ZJ]._sounds[cJ].Bh) return JJ;
            return JJ._suspendTimer && clearTimeout(JJ._suspendTimer), JJ._suspendTimer = setTimeout((function() {
              if (JJ.autoSuspend) {
                JJ._suspendTimer = null, JJ.state = "suspending";
                var ZJ = function() {
                  JJ.state = "suspended", JJ._resumeAfterSuspend && (delete JJ._resumeAfterSuspend, JJ._autoResume())
                };
                JJ.ctx.suspend().then(ZJ, ZJ)
              }
            }), 3e4), JJ
          }
        },
        _autoResume: function() {
          var JJ = this;
          if (JJ.ctx && "undefined" !== typeof JJ.ctx.resume && nJ.usingWebAudio) return "running" === JJ.state && "interrupted" !== JJ.ctx.state && JJ._suspendTimer ? (clearTimeout(JJ._suspendTimer), JJ._suspendTimer = null) : "suspended" === JJ.state || "running" === JJ.state && "interrupted" === JJ.ctx.state ? (JJ.ctx.resume().then((function() {
            JJ.state = "running";
            for (var ZJ = 0; ZJ < JJ._howls.length; ZJ++) JJ._howls[ZJ]._emit("resume")
          })), JJ._suspendTimer && (clearTimeout(JJ._suspendTimer), JJ._suspendTimer = null)) : "suspending" === JJ.state && (JJ._resumeAfterSuspend = !0), JJ
        }
      };
      var nJ = new sJ,
        WJ = function(JJ) {
          JJ.src && 0 !== JJ.src.length ? this.init(JJ) : console.error("An array of source files must be passed with any new Howl.")
        };
      WJ.prototype = {
        init: function(JJ) {
          var ZJ = this;
          return nJ.ctx || RJ(), ZJ._autoplay = JJ.autoplay || !1, ZJ._format = "string" !== typeof JJ.format ? JJ.format : [JJ.format], ZJ._html5 = JJ.html5 || !1, ZJ._muted = JJ.mute || !1, ZJ._loop = JJ.loop || !1, ZJ._pool = JJ.pool || 5, ZJ._preload = "boolean" !== typeof JJ.preload && "metadata" !== JJ.preload || JJ.preload, ZJ._rate = JJ.rate || 1, ZJ._sprite = JJ.sprite || {}, ZJ._src = "string" !== typeof JJ.src ? JJ.src : [JJ.src], ZJ._volume = void 0 !== JJ.volume ? JJ.volume : 1, ZJ._xhr = {
            method: JJ.xhr && JJ.xhr.method ? JJ.xhr.method : "GET",
            headers: JJ.xhr && JJ.xhr.headers ? JJ.xhr.headers : null,
            withCredentials: !(!JJ.xhr || !JJ.xhr.withCredentials) && JJ.xhr.withCredentials
          }, ZJ._duration = 0, ZJ._state = "unloaded", ZJ._sounds = [], ZJ._endTimers = {}, ZJ._queue = [], ZJ._playLock = !1, ZJ._onend = JJ.onend ? [{
            bh: JJ.onend
          }] : [], ZJ._onfade = JJ.onfade ? [{
            bh: JJ.onfade
          }] : [], ZJ._onload = JJ.onload ? [{
            bh: JJ.onload
          }] : [], ZJ._onloaderror = JJ.onloaderror ? [{
            bh: JJ.onloaderror
          }] : [], ZJ._onplayerror = JJ.onplayerror ? [{
            bh: JJ.onplayerror
          }] : [], ZJ._onpause = JJ.onpause ? [{
            bh: JJ.onpause
          }] : [], ZJ._onplay = JJ.onplay ? [{
            bh: JJ.onplay
          }] : [], ZJ._onstop = JJ.onstop ? [{
            bh: JJ.onstop
          }] : [], ZJ._onmute = JJ.onmute ? [{
            bh: JJ.onmute
          }] : [], ZJ._onvolume = JJ.onvolume ? [{
            bh: JJ.onvolume
          }] : [], ZJ._onrate = JJ.onrate ? [{
            bh: JJ.onrate
          }] : [], ZJ._onseek = JJ.onseek ? [{
            bh: JJ.onseek
          }] : [], ZJ._onunlock = JJ.onunlock ? [{
            bh: JJ.onunlock
          }] : [], ZJ._onresume = [], ZJ._webAudio = nJ.usingWebAudio && !ZJ._html5, "undefined" !== typeof nJ.ctx && nJ.ctx && nJ.autoUnlock && nJ._unlockAudio(), nJ._howls.push(ZJ), ZJ._autoplay && ZJ._queue.push({
            event: "play",
            action: function() {
              ZJ.play()
            }
          }), ZJ._preload && "none" !== ZJ._preload && ZJ.load(), ZJ
        },
        load: function() {
          var JJ = this,
            ZJ = null;
          if (nJ.noAudio) JJ._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof JJ._src && (JJ._src = [JJ._src]);
            for (var cJ = 0; cJ < JJ._src.length; cJ++) {
              var eJ, sJ;
              if (JJ._format && JJ._format[cJ]) eJ = JJ._format[cJ];
              else {
                if ("string" !== typeof(sJ = JJ._src[cJ])) {
                  JJ._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(eJ = /^data:audio\/([^;,]+);/i.exec(sJ)) || (eJ = /\.([^.]+)$/.exec(sJ.split("?", 1)[0])), eJ && (eJ = eJ[1].toLowerCase())
              }
              if (eJ || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), eJ && nJ.codecs(eJ)) {
                ZJ = JJ._src[cJ];
                break
              }
            }
            if (ZJ) return JJ._src = ZJ, JJ._state = "loading", "https:" === window.location.protocol && "http:" === ZJ.slice(0, 5) && (JJ._html5 = !0, JJ._webAudio = !1), new PJ(JJ), JJ._webAudio && FJ(JJ), JJ;
            JJ._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(JJ, ZJ) {
          var cJ = this,
            eJ = null;
          if ("number" === typeof JJ) eJ = JJ, JJ = null;
          else {
            if ("string" === typeof JJ && "loaded" === cJ._state && !cJ._sprite[JJ]) return null;
            if ("undefined" === typeof JJ && (JJ = "__default", !cJ._playLock)) {
              for (var sJ = 0, WJ = 0; WJ < cJ._sounds.length; WJ++) cJ._sounds[WJ].Bh && !cJ._sounds[WJ]._ended && (sJ++, eJ = cJ._sounds[WJ]._id);
              1 === sJ ? JJ = null : eJ = null
            }
          }
          var PJ = eJ ? cJ._soundById(eJ) : cJ._inactiveSound();
          if (!PJ) return null;
          if (eJ && !JJ && (JJ = PJ._sprite || "__default"), "loaded" !== cJ._state) {
            PJ._sprite = JJ, PJ._ended = !1;
            var xJ = PJ._id;
            return cJ._queue.push({
              event: "play",
              action: function() {
                cJ.play(xJ)
              }
            }), xJ
          }
          if (eJ && !PJ.Bh) return ZJ || cJ._loadQueue("play"), PJ._id;
          cJ._webAudio && nJ._autoResume();
          var FJ = Math.max(0, PJ._seek > 0 ? PJ._seek : cJ._sprite[JJ][0] / 1e3),
            iJ = Math.max(0, (cJ._sprite[JJ][0] + cJ._sprite[JJ][1]) / 1e3 - FJ),
            hJ = 1e3 * iJ / Math.abs(PJ._rate),
            SJ = cJ._sprite[JJ][0] / 1e3,
            RJ = (cJ._sprite[JJ][0] + cJ._sprite[JJ][1]) / 1e3;
          PJ._sprite = JJ, PJ._ended = !1;
          var CJ = function() {
            PJ.Bh = !1, PJ._seek = FJ, PJ._start = SJ, PJ._stop = RJ, PJ._loop = !(!PJ._loop && !cJ._sprite[JJ][2])
          };
          if (!(FJ >= RJ)) {
            var tJ = PJ._node;
            if (cJ._webAudio) {
              var gJ = function() {
                cJ._playLock = !1, CJ(), cJ._refreshBuffer(PJ);
                var JJ = PJ._muted || cJ._muted ? 0 : PJ._volume;
                tJ.gain.setValueAtTime(JJ, nJ.ctx.currentTime), PJ._playStart = nJ.ctx.currentTime, "undefined" === typeof tJ.bufferSource.start ? PJ._loop ? tJ.bufferSource.noteGrainOn(0, FJ, 86400) : tJ.bufferSource.noteGrainOn(0, FJ, iJ) : PJ._loop ? tJ.bufferSource.start(0, FJ, 86400) : tJ.bufferSource.start(0, FJ, iJ), hJ !== 1 / 0 && (cJ._endTimers[PJ._id] = setTimeout(cJ._ended.bind(cJ, PJ), hJ)), ZJ || setTimeout((function() {
                  cJ._emit("play", PJ._id), cJ._loadQueue()
                }), 0)
              };
              "running" === nJ.state && "interrupted" !== nJ.ctx.state ? gJ() : (cJ._playLock = !0, cJ.once("resume", gJ), cJ._clearTimer(PJ._id))
            } else {
              var pJ = function() {
                tJ.currentTime = FJ, tJ.muted = PJ._muted || cJ._muted || nJ._muted || tJ.muted, tJ.volume = PJ._volume * nJ.volume(), tJ.playbackRate = PJ._rate;
                try {
                  var eJ = tJ.play();
                  if (eJ && "undefined" !== typeof Promise && (eJ instanceof Promise || "function" === typeof eJ.then) ? (cJ._playLock = !0, CJ(), eJ.then((function() {
                      cJ._playLock = !1, tJ._unlocked = !0, ZJ ? cJ._loadQueue() : cJ._emit("play", PJ._id)
                    })).catch((function() {
                      cJ._playLock = !1, cJ._emit("playerror", PJ._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), PJ._ended = !0, PJ.Bh = !0
                    }))) : ZJ || (cJ._playLock = !1, CJ(), cJ._emit("play", PJ._id)), tJ.playbackRate = PJ._rate, tJ.paused) return void cJ._emit("playerror", PJ._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== JJ || PJ._loop ? cJ._endTimers[PJ._id] = setTimeout(cJ._ended.bind(cJ, PJ), hJ) : (cJ._endTimers[PJ._id] = function() {
                    cJ._ended(PJ), tJ.removeEventListener("ended", cJ._endTimers[PJ._id], !1)
                  }, tJ.addEventListener("ended", cJ._endTimers[PJ._id], !1))
                } catch (sJ) {
                  cJ._emit("playerror", PJ._id, sJ)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === tJ.src && (tJ.src = cJ._src, tJ.load());
              var qJ = window && window.ejecta || !tJ.readyState && nJ._navigator.isCocoonJS;
              if (tJ.readyState >= 3 || qJ) pJ();
              else {
                cJ._playLock = !0, cJ._state = "loading";
                var jJ = function() {
                  cJ._state = "loaded", pJ(), tJ.removeEventListener(nJ._canPlayEvent, jJ, !1)
                };
                tJ.addEventListener(nJ._canPlayEvent, jJ, !1), cJ._clearTimer(PJ._id)
              }
            }
            return PJ._id
          }
          cJ._ended(PJ)
        },
        pause: function(JJ) {
          var ZJ = this;
          if ("loaded" !== ZJ._state || ZJ._playLock) return ZJ._queue.push({
            event: "pause",
            action: function() {
              ZJ.pause(JJ)
            }
          }), ZJ;
          for (var cJ = ZJ._getSoundIds(JJ), eJ = 0; eJ < cJ.length; eJ++) {
            ZJ._clearTimer(cJ[eJ]);
            var sJ = ZJ._soundById(cJ[eJ]);
            if (sJ && !sJ.Bh && (sJ._seek = ZJ.seek(cJ[eJ]), sJ._rateSeek = 0, sJ.Bh = !0, ZJ._stopFade(cJ[eJ]), sJ._node))
              if (ZJ._webAudio) {
                if (!sJ._node.bufferSource) continue;
                "undefined" === typeof sJ._node.bufferSource.stop ? sJ._node.bufferSource.noteOff(0) : sJ._node.bufferSource.stop(0), ZJ._cleanBuffer(sJ._node)
              } else isNaN(sJ._node.duration) && sJ._node.duration !== 1 / 0 || sJ._node.pause();
            arguments[1] || ZJ._emit("pause", sJ ? sJ._id : null)
          }
          return ZJ
        },
        stop: function(JJ, ZJ) {
          var cJ = this;
          if ("loaded" !== cJ._state || cJ._playLock) return cJ._queue.push({
            event: "stop",
            action: function() {
              cJ.stop(JJ)
            }
          }), cJ;
          for (var eJ = cJ._getSoundIds(JJ), sJ = 0; sJ < eJ.length; sJ++) {
            cJ._clearTimer(eJ[sJ]);
            var nJ = cJ._soundById(eJ[sJ]);
            nJ && (nJ._seek = nJ._start || 0, nJ._rateSeek = 0, nJ.Bh = !0, nJ._ended = !0, cJ._stopFade(eJ[sJ]), nJ._node && (cJ._webAudio ? nJ._node.bufferSource && ("undefined" === typeof nJ._node.bufferSource.stop ? nJ._node.bufferSource.noteOff(0) : nJ._node.bufferSource.stop(0), cJ._cleanBuffer(nJ._node)) : isNaN(nJ._node.duration) && nJ._node.duration !== 1 / 0 || (nJ._node.currentTime = nJ._start || 0, nJ._node.pause(), nJ._node.duration === 1 / 0 && cJ._clearSound(nJ._node))), ZJ || cJ._emit("stop", nJ._id))
          }
          return cJ
        },
        mute: function(JJ, ZJ) {
          var cJ = this;
          if ("loaded" !== cJ._state || cJ._playLock) return cJ._queue.push({
            event: "mute",
            action: function() {
              cJ.mute(JJ, ZJ)
            }
          }), cJ;
          if ("undefined" === typeof ZJ) {
            if ("boolean" !== typeof JJ) return cJ._muted;
            cJ._muted = JJ
          }
          for (var eJ = cJ._getSoundIds(ZJ), sJ = 0; sJ < eJ.length; sJ++) {
            var WJ = cJ._soundById(eJ[sJ]);
            WJ && (WJ._muted = JJ, WJ._interval && cJ._stopFade(WJ._id), cJ._webAudio && WJ._node ? WJ._node.gain.setValueAtTime(JJ ? 0 : WJ._volume, nJ.ctx.currentTime) : WJ._node && (WJ._node.muted = !!nJ._muted || JJ), cJ._emit("mute", WJ._id))
          }
          return cJ
        },
        volume: function() {
          var JJ, ZJ, cJ, eJ = this,
            sJ = arguments;
          if (0 === sJ.length) return eJ._volume;
          if (1 === sJ.length || 2 === sJ.length && "undefined" === typeof sJ[1] ? eJ._getSoundIds().indexOf(sJ[0]) >= 0 ? ZJ = parseInt(sJ[0], 10) : JJ = parseFloat(sJ[0]) : sJ.length >= 2 && (JJ = parseFloat(sJ[0]), ZJ = parseInt(sJ[1], 10)), !("undefined" !== typeof JJ && JJ >= 0 && JJ <= 1)) return (cJ = ZJ ? eJ._soundById(ZJ) : eJ._sounds[0]) ? cJ._volume : 0;
          if ("loaded" !== eJ._state || eJ._playLock) return eJ._queue.push({
            event: "volume",
            action: function() {
              eJ.volume.apply(eJ, sJ)
            }
          }), eJ;
          "undefined" === typeof ZJ && (eJ._volume = JJ), ZJ = eJ._getSoundIds(ZJ);
          for (var WJ = 0; WJ < ZJ.length; WJ++)(cJ = eJ._soundById(ZJ[WJ])) && (cJ._volume = JJ, sJ[2] || eJ._stopFade(ZJ[WJ]), eJ._webAudio && cJ._node && !cJ._muted ? cJ._node.gain.setValueAtTime(JJ, nJ.ctx.currentTime) : cJ._node && !cJ._muted && (cJ._node.volume = JJ * nJ.volume()), eJ._emit("volume", cJ._id));
          return eJ
        },
        fade: function(JJ, ZJ, cJ, eJ) {
          var sJ = this;
          if ("loaded" !== sJ._state || sJ._playLock) return sJ._queue.push({
            event: "fade",
            action: function() {
              sJ.fade(JJ, ZJ, cJ, eJ)
            }
          }), sJ;
          JJ = Math.min(Math.max(0, parseFloat(JJ)), 1), ZJ = Math.min(Math.max(0, parseFloat(ZJ)), 1), cJ = parseFloat(cJ), sJ.volume(JJ, eJ);
          for (var WJ = sJ._getSoundIds(eJ), PJ = 0; PJ < WJ.length; PJ++) {
            var xJ = sJ._soundById(WJ[PJ]);
            if (xJ) {
              if (eJ || sJ._stopFade(WJ[PJ]), sJ._webAudio && !xJ._muted) {
                var FJ = nJ.ctx.currentTime,
                  iJ = FJ + cJ / 1e3;
                xJ._volume = JJ, xJ._node.gain.setValueAtTime(JJ, FJ), xJ._node.gain.linearRampToValueAtTime(ZJ, iJ)
              }
              sJ._startFadeInterval(xJ, JJ, ZJ, cJ, WJ[PJ], "undefined" === typeof eJ)
            }
          }
          return sJ
        },
        _startFadeInterval: function(JJ, ZJ, cJ, eJ, sJ, nJ) {
          var WJ = this,
            PJ = ZJ,
            xJ = cJ - ZJ,
            FJ = Math.abs(xJ / .01),
            iJ = Math.max(4, FJ > 0 ? eJ / FJ : eJ),
            hJ = Date.now();
          JJ._fadeTo = cJ, JJ._interval = setInterval((function() {
            var sJ = (Date.now() - hJ) / eJ;
            hJ = Date.now(), PJ += xJ * sJ, PJ = Math.round(100 * PJ) / 100, PJ = xJ < 0 ? Math.max(cJ, PJ) : Math.min(cJ, PJ), WJ._webAudio ? JJ._volume = PJ : WJ.volume(PJ, JJ._id, !0), nJ && (WJ._volume = PJ), (cJ < ZJ && PJ <= cJ || cJ > ZJ && PJ >= cJ) && (clearInterval(JJ._interval), JJ._interval = null, JJ._fadeTo = null, WJ.volume(cJ, JJ._id), WJ._emit("fade", JJ._id))
          }), iJ)
        },
        _stopFade: function(JJ) {
          var ZJ = this,
            cJ = ZJ._soundById(JJ);
          return cJ && cJ._interval && (ZJ._webAudio && cJ._node.gain.cancelScheduledValues(nJ.ctx.currentTime), clearInterval(cJ._interval), cJ._interval = null, ZJ.volume(cJ._fadeTo, JJ), cJ._fadeTo = null, ZJ._emit("fade", JJ)), ZJ
        },
        loop: function() {
          var JJ, ZJ, cJ, eJ = this,
            sJ = arguments;
          if (0 === sJ.length) return eJ._loop;
          if (1 === sJ.length) {
            if ("boolean" !== typeof sJ[0]) return !!(cJ = eJ._soundById(parseInt(sJ[0], 10))) && cJ._loop;
            JJ = sJ[0], eJ._loop = JJ
          } else 2 === sJ.length && (JJ = sJ[0], ZJ = parseInt(sJ[1], 10));
          for (var nJ = eJ._getSoundIds(ZJ), WJ = 0; WJ < nJ.length; WJ++)(cJ = eJ._soundById(nJ[WJ])) && (cJ._loop = JJ, eJ._webAudio && cJ._node && cJ._node.bufferSource && (cJ._node.bufferSource.loop = JJ, JJ && (cJ._node.bufferSource.loopStart = cJ._start || 0, cJ._node.bufferSource.loopEnd = cJ._stop, eJ.playing(nJ[WJ]) && (eJ.pause(nJ[WJ], !0), eJ.play(nJ[WJ], !0)))));
          return eJ
        },
        rate: function() {
          var JJ, ZJ, cJ, eJ = this,
            sJ = arguments;
          if (0 === sJ.length) ZJ = eJ._sounds[0]._id;
          else if (1 === sJ.length) {
            eJ._getSoundIds().indexOf(sJ[0]) >= 0 ? ZJ = parseInt(sJ[0], 10) : JJ = parseFloat(sJ[0])
          } else 2 === sJ.length && (JJ = parseFloat(sJ[0]), ZJ = parseInt(sJ[1], 10));
          if ("number" !== typeof JJ) return (cJ = eJ._soundById(ZJ)) ? cJ._rate : eJ._rate;
          if ("loaded" !== eJ._state || eJ._playLock) return eJ._queue.push({
            event: "rate",
            action: function() {
              eJ.rate.apply(eJ, sJ)
            }
          }), eJ;
          "undefined" === typeof ZJ && (eJ._rate = JJ), ZJ = eJ._getSoundIds(ZJ);
          for (var WJ = 0; WJ < ZJ.length; WJ++)
            if (cJ = eJ._soundById(ZJ[WJ])) {
              eJ.playing(ZJ[WJ]) && (cJ._rateSeek = eJ.seek(ZJ[WJ]), cJ._playStart = eJ._webAudio ? nJ.ctx.currentTime : cJ._playStart), cJ._rate = JJ, eJ._webAudio && cJ._node && cJ._node.bufferSource ? cJ._node.bufferSource.playbackRate.setValueAtTime(JJ, nJ.ctx.currentTime) : cJ._node && (cJ._node.playbackRate = JJ);
              var PJ = eJ.seek(ZJ[WJ]),
                xJ = 1e3 * ((eJ._sprite[cJ._sprite][0] + eJ._sprite[cJ._sprite][1]) / 1e3 - PJ) / Math.abs(cJ._rate);
              !eJ._endTimers[ZJ[WJ]] && cJ.Bh || (eJ._clearTimer(ZJ[WJ]), eJ._endTimers[ZJ[WJ]] = setTimeout(eJ._ended.bind(eJ, cJ), xJ)), eJ._emit("rate", cJ._id)
            } return eJ
        },
        seek: function() {
          var JJ, ZJ, cJ = this,
            eJ = arguments;
          if (0 === eJ.length) cJ._sounds.length && (ZJ = cJ._sounds[0]._id);
          else if (1 === eJ.length) {
            cJ._getSoundIds().indexOf(eJ[0]) >= 0 ? ZJ = parseInt(eJ[0], 10) : cJ._sounds.length && (ZJ = cJ._sounds[0]._id, JJ = parseFloat(eJ[0]))
          } else 2 === eJ.length && (JJ = parseFloat(eJ[0]), ZJ = parseInt(eJ[1], 10));
          if ("undefined" === typeof ZJ) return 0;
          if ("number" === typeof JJ && ("loaded" !== cJ._state || cJ._playLock)) return cJ._queue.push({
            event: "seek",
            action: function() {
              cJ.seek.apply(cJ, eJ)
            }
          }), cJ;
          var sJ = cJ._soundById(ZJ);
          if (sJ) {
            if (!("number" === typeof JJ && JJ >= 0)) {
              if (cJ._webAudio) {
                var WJ = cJ.playing(ZJ) ? nJ.ctx.currentTime - sJ._playStart : 0,
                  PJ = sJ._rateSeek ? sJ._rateSeek - sJ._seek : 0;
                return sJ._seek + (PJ + WJ * Math.abs(sJ._rate))
              }
              return sJ._node.currentTime
            }
            var xJ = cJ.playing(ZJ);
            xJ && cJ.pause(ZJ, !0), sJ._seek = JJ, sJ._ended = !1, cJ._clearTimer(ZJ), cJ._webAudio || !sJ._node || isNaN(sJ._node.duration) || (sJ._node.currentTime = JJ);
            var FJ = function() {
              xJ && cJ.play(ZJ, !0), cJ._emit("seek", ZJ)
            };
            if (xJ && !cJ._webAudio) {
              var iJ = function() {
                cJ._playLock ? setTimeout(iJ, 0) : FJ()
              };
              setTimeout(iJ, 0)
            } else FJ()
          }
          return cJ
        },
        playing: function(JJ) {
          var ZJ = this;
          if ("number" === typeof JJ) {
            var cJ = ZJ._soundById(JJ);
            return !!cJ && !cJ.Bh
          }
          for (var eJ = 0; eJ < ZJ._sounds.length; eJ++)
            if (!ZJ._sounds[eJ].Bh) return !0;
          return !1
        },
        duration: function(JJ) {
          var ZJ = this,
            cJ = ZJ._duration,
            eJ = ZJ._soundById(JJ);
          return eJ && (cJ = ZJ._sprite[eJ._sprite][1] / 1e3), cJ
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var JJ = this, ZJ = JJ._sounds, cJ = 0; cJ < ZJ.length; cJ++) ZJ[cJ].Bh || JJ.stop(ZJ[cJ]._id), JJ._webAudio || (JJ._clearSound(ZJ[cJ]._node), ZJ[cJ]._node.removeEventListener("error", ZJ[cJ]._errorFn, !1), ZJ[cJ]._node.removeEventListener(nJ._canPlayEvent, ZJ[cJ]._loadFn, !1), ZJ[cJ]._node.removeEventListener("ended", ZJ[cJ]._endFn, !1), nJ._releaseHtml5Audio(ZJ[cJ]._node)), delete ZJ[cJ]._node, JJ._clearTimer(ZJ[cJ]._id);
          var eJ = nJ._howls.indexOf(JJ);
          eJ >= 0 && nJ._howls.splice(eJ, 1);
          var sJ = !0;
          for (cJ = 0; cJ < nJ._howls.length; cJ++)
            if (nJ._howls[cJ]._src === JJ._src || JJ._src.indexOf(nJ._howls[cJ]._src) >= 0) {
              sJ = !1;
              break
            } return xJ && sJ && delete xJ[JJ._src], nJ.noAudio = !1, JJ._state = "unloaded", JJ._sounds = [], JJ = null, null
        },
        on: function(JJ, ZJ, cJ, eJ) {
          var sJ = this["_on" + JJ];
          return "function" === typeof ZJ && sJ.push(eJ ? {
            id: cJ,
            bh: ZJ,
            once: eJ
          } : {
            id: cJ,
            bh: ZJ
          }), this
        },
        off: function(JJ, ZJ, cJ) {
          var eJ = this,
            sJ = eJ["_on" + JJ],
            nJ = 0;
          if ("number" === typeof ZJ && (cJ = ZJ, ZJ = null), ZJ || cJ)
            for (nJ = 0; nJ < sJ.length; nJ++) {
              var WJ = cJ === sJ[nJ].id;
              if (ZJ === sJ[nJ].bh && WJ || !ZJ && WJ) {
                sJ.splice(nJ, 1);
                break
              }
            } else if (JJ) eJ["_on" + JJ] = [];
            else {
              var PJ = Object.keys(eJ);
              for (nJ = 0; nJ < PJ.length; nJ++) 0 === PJ[nJ].indexOf("_on") && Array.isArray(eJ[PJ[nJ]]) && (eJ[PJ[nJ]] = [])
            } return eJ
        },
        once: function(JJ, ZJ, cJ) {
          return this.on(JJ, ZJ, cJ, 1), this
        },
        _emit: function(JJ, ZJ, cJ) {
          for (var eJ = this, sJ = eJ["_on" + JJ], nJ = sJ.length - 1; nJ >= 0; nJ--) sJ[nJ].id && sJ[nJ].id !== ZJ && "load" !== JJ || (setTimeout(function(JJ) {
            JJ.call(this, ZJ, cJ)
          }.bind(eJ, sJ[nJ].bh), 0), sJ[nJ].once && eJ.off(JJ, sJ[nJ].bh, sJ[nJ].id));
          return eJ._loadQueue(JJ), eJ
        },
        _loadQueue: function(JJ) {
          var ZJ = this;
          if (ZJ._queue.length > 0) {
            var cJ = ZJ._queue[0];
            cJ.event === JJ && (ZJ._queue.shift(), ZJ._loadQueue()), JJ || cJ.action()
          }
          return ZJ
        },
        _ended: function(JJ) {
          var ZJ = this,
            cJ = JJ._sprite;
          if (!ZJ._webAudio && JJ._node && !JJ._node.paused && !JJ._node.ended && JJ._node.currentTime < JJ._stop) return setTimeout(ZJ._ended.bind(ZJ, JJ), 100), ZJ;
          var eJ = !(!JJ._loop && !ZJ._sprite[cJ][2]);
          if (ZJ._emit("end", JJ._id), !ZJ._webAudio && eJ && ZJ.stop(JJ._id, !0).play(JJ._id), ZJ._webAudio && eJ) {
            ZJ._emit("play", JJ._id), JJ._seek = JJ._start || 0, JJ._rateSeek = 0, JJ._playStart = nJ.ctx.currentTime;
            var sJ = 1e3 * (JJ._stop - JJ._start) / Math.abs(JJ._rate);
            ZJ._endTimers[JJ._id] = setTimeout(ZJ._ended.bind(ZJ, JJ), sJ)
          }
          return ZJ._webAudio && !eJ && (JJ.Bh = !0, JJ._ended = !0, JJ._seek = JJ._start || 0, JJ._rateSeek = 0, ZJ._clearTimer(JJ._id), ZJ._cleanBuffer(JJ._node), nJ._autoSuspend()), ZJ._webAudio || eJ || ZJ.stop(JJ._id, !0), ZJ
        },
        _clearTimer: function(JJ) {
          var ZJ = this;
          if (ZJ._endTimers[JJ]) {
            if ("function" !== typeof ZJ._endTimers[JJ]) clearTimeout(ZJ._endTimers[JJ]);
            else {
              var cJ = ZJ._soundById(JJ);
              cJ && cJ._node && cJ._node.removeEventListener("ended", ZJ._endTimers[JJ], !1)
            }
            delete ZJ._endTimers[JJ]
          }
          return ZJ
        },
        _soundById: function(JJ) {
          for (var ZJ = this, cJ = 0; cJ < ZJ._sounds.length; cJ++)
            if (JJ === ZJ._sounds[cJ]._id) return ZJ._sounds[cJ];
          return null
        },
        _inactiveSound: function() {
          var JJ = this;
          JJ._drain();
          for (var ZJ = 0; ZJ < JJ._sounds.length; ZJ++)
            if (JJ._sounds[ZJ]._ended) return JJ._sounds[ZJ].reset();
          return new PJ(JJ)
        },
        _drain: function() {
          var JJ = this,
            ZJ = JJ._pool,
            cJ = 0,
            eJ = 0;
          if (!(JJ._sounds.length < ZJ)) {
            for (eJ = 0; eJ < JJ._sounds.length; eJ++) JJ._sounds[eJ]._ended && cJ++;
            for (eJ = JJ._sounds.length - 1; eJ >= 0; eJ--) {
              if (cJ <= ZJ) return;
              JJ._sounds[eJ]._ended && (JJ._webAudio && JJ._sounds[eJ]._node && JJ._sounds[eJ]._node.disconnect(0), JJ._sounds.splice(eJ, 1), cJ--)
            }
          }
        },
        _getSoundIds: function(JJ) {
          if ("undefined" === typeof JJ) {
            for (var ZJ = [], cJ = 0; cJ < this._sounds.length; cJ++) ZJ.push(this._sounds[cJ]._id);
            return ZJ
          }
          return [JJ]
        },
        _refreshBuffer: function(JJ) {
          return JJ._node.bufferSource = nJ.ctx.createBufferSource(), JJ._node.bufferSource.buffer = xJ[this._src], JJ._panner ? JJ._node.bufferSource.connect(JJ._panner) : JJ._node.bufferSource.connect(JJ._node), JJ._node.bufferSource.loop = JJ._loop, JJ._loop && (JJ._node.bufferSource.loopStart = JJ._start || 0, JJ._node.bufferSource.loopEnd = JJ._stop || 0), JJ._node.bufferSource.playbackRate.setValueAtTime(JJ._rate, nJ.ctx.currentTime), this
        },
        _cleanBuffer: function(JJ) {
          var ZJ = nJ._navigator && nJ._navigator.vendor.indexOf("Apple") >= 0;
          if (nJ._scratchBuffer && JJ.bufferSource && (JJ.bufferSource.onended = null, JJ.bufferSource.disconnect(0), ZJ)) try {
            JJ.bufferSource.buffer = nJ._scratchBuffer
          } catch (cJ) {}
          return JJ.bufferSource = null, this
        },
        _clearSound: function(JJ) {
          /MSIE |Trident\//.test(nJ._navigator && nJ._navigator.userAgent) || (JJ.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var PJ = function(JJ) {
        this._parent = JJ, this.init()
      };
      PJ.prototype = {
        init: function() {
          var JJ = this,
            ZJ = JJ._parent;
          return JJ._muted = ZJ._muted, JJ._loop = ZJ._loop, JJ._volume = ZJ._volume, JJ._rate = ZJ._rate, JJ._seek = 0, JJ.Bh = !0, JJ._ended = !0, JJ._sprite = "__default", JJ._id = ++nJ._counter, ZJ._sounds.push(JJ), JJ.create(), JJ
        },
        create: function() {
          var JJ = this,
            ZJ = JJ._parent,
            cJ = nJ._muted || JJ._muted || JJ._parent._muted ? 0 : JJ._volume;
          return ZJ._webAudio ? (JJ._node = "undefined" === typeof nJ.ctx.createGain ? nJ.ctx.createGainNode() : nJ.ctx.createGain(), JJ._node.gain.setValueAtTime(cJ, nJ.ctx.currentTime), JJ._node.paused = !0, JJ._node.connect(nJ.masterGain)) : nJ.noAudio || (JJ._node = nJ._obtainHtml5Audio(), JJ._errorFn = JJ._errorListener.bind(JJ), JJ._node.addEventListener("error", JJ._errorFn, !1), JJ._loadFn = JJ._loadListener.bind(JJ), JJ._node.addEventListener(nJ._canPlayEvent, JJ._loadFn, !1), JJ._endFn = JJ._endListener.bind(JJ), JJ._node.addEventListener("ended", JJ._endFn, !1), JJ._node.src = ZJ._src, JJ._node.preload = !0 === ZJ._preload ? "auto" : ZJ._preload, JJ._node.volume = cJ * nJ.volume(), JJ._node.load()), JJ
        },
        reset: function() {
          var JJ = this,
            ZJ = JJ._parent;
          return JJ._muted = ZJ._muted, JJ._loop = ZJ._loop, JJ._volume = ZJ._volume, JJ._rate = ZJ._rate, JJ._seek = 0, JJ._rateSeek = 0, JJ.Bh = !0, JJ._ended = !0, JJ._sprite = "__default", JJ._id = ++nJ._counter, JJ
        },
        _errorListener: function() {
          var JJ = this;
          JJ._parent._emit("loaderror", JJ._id, JJ._node.error ? JJ._node.error.code : 0), JJ._node.removeEventListener("error", JJ._errorFn, !1)
        },
        _loadListener: function() {
          var JJ = this,
            ZJ = JJ._parent;
          ZJ._duration = Math.ceil(10 * JJ._node.duration) / 10, 0 === Object.keys(ZJ._sprite).length && (ZJ._sprite = {
            __default: [0, 1e3 * ZJ._duration]
          }), "loaded" !== ZJ._state && (ZJ._state = "loaded", ZJ._emit("load"), ZJ._loadQueue()), JJ._node.removeEventListener(nJ._canPlayEvent, JJ._loadFn, !1)
        },
        _endListener: function() {
          var JJ = this,
            ZJ = JJ._parent;
          ZJ._duration === 1 / 0 && (ZJ._duration = Math.ceil(10 * JJ._node.duration) / 10, ZJ._sprite.__default[1] === 1 / 0 && (ZJ._sprite.__default[1] = 1e3 * ZJ._duration), ZJ._ended(JJ)), JJ._node.removeEventListener("ended", JJ._endFn, !1)
        }
      };
      var xJ = {},
        FJ = function(JJ) {
          var ZJ = JJ._src;
          if (xJ[ZJ]) return JJ._duration = xJ[ZJ].duration, void SJ(JJ);
          if (/^data:[^;]+;base64,/.test(ZJ)) {
            for (var cJ = atob(ZJ.split(",")[1]), eJ = new Uint8Array(cJ.length), sJ = 0; sJ < cJ.length; ++sJ) eJ[sJ] = cJ.charCodeAt(sJ);
            hJ(eJ.buffer, JJ)
          } else {
            var nJ = new XMLHttpRequest;
            nJ.open(JJ._xhr.method, ZJ, !0), nJ.withCredentials = JJ._xhr.withCredentials, nJ.responseType = "arraybuffer", JJ._xhr.headers && Object.keys(JJ._xhr.headers).forEach((function(ZJ) {
              nJ.setRequestHeader(ZJ, JJ._xhr.headers[ZJ])
            })), nJ.onload = function() {
              var ZJ = (nJ.status + "")[0];
              "0" === ZJ || "2" === ZJ || "3" === ZJ ? hJ(nJ.response, JJ) : JJ._emit("loaderror", null, "Failed loading audio file with status: " + nJ.status + ".")
            }, nJ.onerror = function() {
              JJ._webAudio && (JJ._html5 = !0, JJ._webAudio = !1, JJ._sounds = [], delete xJ[ZJ], JJ.load())
            }, iJ(nJ)
          }
        },
        iJ = function(JJ) {
          try {
            JJ.send()
          } catch (ZJ) {
            JJ.onerror()
          }
        },
        hJ = function(JJ, ZJ) {
          var cJ = function() {
              ZJ._emit("loaderror", null, "Decoding audio data failed.")
            },
            eJ = function(JJ) {
              JJ && ZJ._sounds.length > 0 ? (xJ[ZJ._src] = JJ, SJ(ZJ, JJ)) : cJ()
            };
          "undefined" !== typeof Promise && 1 === nJ.ctx.decodeAudioData.length ? nJ.ctx.decodeAudioData(JJ).then(eJ).catch(cJ) : nJ.ctx.decodeAudioData(JJ, eJ, cJ)
        },
        SJ = function(JJ, ZJ) {
          ZJ && !JJ._duration && (JJ._duration = ZJ.duration), 0 === Object.keys(JJ._sprite).length && (JJ._sprite = {
            __default: [0, 1e3 * JJ._duration]
          }), "loaded" !== JJ._state && (JJ._state = "loaded", JJ._emit("load"), JJ._loadQueue())
        },
        RJ = function() {
          if (nJ.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? nJ.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? nJ.ctx = new webkitAudioContext : nJ.usingWebAudio = !1
            } catch (sJ) {
              nJ.usingWebAudio = !1
            }
            nJ.ctx || (nJ.usingWebAudio = !1);
            var JJ = /iP(hone|od|ad)/.test(nJ._navigator && nJ._navigator.platform),
              ZJ = nJ._navigator && nJ._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              cJ = ZJ ? parseInt(ZJ[1], 10) : null;
            if (JJ && cJ && cJ < 9) {
              var eJ = /safari/.test(nJ._navigator && nJ._navigator.userAgent.toLowerCase());
              nJ._navigator && !eJ && (nJ.usingWebAudio = !1)
            }
            nJ.usingWebAudio && (nJ.masterGain = "undefined" === typeof nJ.ctx.createGain ? nJ.ctx.createGainNode() : nJ.ctx.createGain(), nJ.masterGain.gain.setValueAtTime(nJ._muted ? 0 : nJ._volume, nJ.ctx.currentTime), nJ.masterGain.connect(nJ.ctx.destination)), nJ._setup()
          }
        };
      void 0 === (eJ = function() {
        return {
          Howler: nJ,
          Howl: WJ
        }
      }.apply(ZJ, [])) || (JJ.exports = eJ), ZJ.Howler = nJ, ZJ.Howl = WJ, "undefined" !== typeof cJ.g ? (cJ.g.HowlerGlobal = sJ, cJ.g.Howler = nJ, cJ.g.Howl = WJ, cJ.g.Sound = PJ) : "undefined" !== typeof window && (window.HowlerGlobal = sJ, window.Howler = nJ, window.Howl = WJ, window.Sound = PJ)
    }(),
    function() {
      var JJ;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(JJ) {
        var ZJ = this;
        if (!ZJ.ctx || !ZJ.ctx.listener) return ZJ;
        for (var cJ = ZJ._howls.length - 1; cJ >= 0; cJ--) ZJ._howls[cJ].stereo(JJ);
        return ZJ
      }, HowlerGlobal.prototype.pos = function(JJ, ZJ, cJ) {
        var eJ = this;
        return eJ.ctx && eJ.ctx.listener ? (ZJ = "number" !== typeof ZJ ? eJ._pos[1] : ZJ, cJ = "number" !== typeof cJ ? eJ._pos[2] : cJ, "number" !== typeof JJ ? eJ._pos : (eJ._pos = [JJ, ZJ, cJ], "undefined" !== typeof eJ.ctx.listener.positionX ? (eJ.ctx.listener.positionX.setTargetAtTime(eJ._pos[0], Howler.ctx.currentTime, .1), eJ.ctx.listener.positionY.setTargetAtTime(eJ._pos[1], Howler.ctx.currentTime, .1), eJ.ctx.listener.positionZ.setTargetAtTime(eJ._pos[2], Howler.ctx.currentTime, .1)) : eJ.ctx.listener.setPosition(eJ._pos[0], eJ._pos[1], eJ._pos[2]), eJ)) : eJ
      }, HowlerGlobal.prototype.orientation = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
        var WJ = this;
        if (!WJ.ctx || !WJ.ctx.listener) return WJ;
        var PJ = WJ._orientation;
        return ZJ = "number" !== typeof ZJ ? PJ[1] : ZJ, cJ = "number" !== typeof cJ ? PJ[2] : cJ, eJ = "number" !== typeof eJ ? PJ[3] : eJ, sJ = "number" !== typeof sJ ? PJ[4] : sJ, nJ = "number" !== typeof nJ ? PJ[5] : nJ, "number" !== typeof JJ ? PJ : (WJ._orientation = [JJ, ZJ, cJ, eJ, sJ, nJ], "undefined" !== typeof WJ.ctx.listener.forwardX ? (WJ.ctx.listener.forwardX.setTargetAtTime(JJ, Howler.ctx.currentTime, .1), WJ.ctx.listener.forwardY.setTargetAtTime(ZJ, Howler.ctx.currentTime, .1), WJ.ctx.listener.forwardZ.setTargetAtTime(cJ, Howler.ctx.currentTime, .1), WJ.ctx.listener.upX.setTargetAtTime(eJ, Howler.ctx.currentTime, .1), WJ.ctx.listener.upY.setTargetAtTime(sJ, Howler.ctx.currentTime, .1), WJ.ctx.listener.upZ.setTargetAtTime(nJ, Howler.ctx.currentTime, .1)) : WJ.ctx.listener.setOrientation(JJ, ZJ, cJ, eJ, sJ, nJ), WJ)
      }, Howl.prototype.init = (JJ = Howl.prototype.init, function(ZJ) {
        var cJ = this;
        return cJ._orientation = ZJ.orientation || [1, 0, 0], cJ._stereo = ZJ.stereo || null, cJ._pos = ZJ.pos || null, cJ._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof ZJ.coneInnerAngle ? ZJ.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof ZJ.coneOuterAngle ? ZJ.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof ZJ.coneOuterGain ? ZJ.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof ZJ.distanceModel ? ZJ.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof ZJ.maxDistance ? ZJ.maxDistance : 1e4,
          panningModel: "undefined" !== typeof ZJ.panningModel ? ZJ.panningModel : "HRTF",
          refDistance: "undefined" !== typeof ZJ.refDistance ? ZJ.refDistance : 1,
          rolloffFactor: "undefined" !== typeof ZJ.rolloffFactor ? ZJ.rolloffFactor : 1
        }, cJ._onstereo = ZJ.onstereo ? [{
          bh: ZJ.onstereo
        }] : [], cJ._onpos = ZJ.onpos ? [{
          bh: ZJ.onpos
        }] : [], cJ._onorientation = ZJ.onorientation ? [{
          bh: ZJ.onorientation
        }] : [], JJ.call(this, ZJ)
      }), Howl.prototype.stereo = function(JJ, cJ) {
        var eJ = this;
        if (!eJ._webAudio) return eJ;
        if ("loaded" !== eJ._state) return eJ._queue.push({
          event: "stereo",
          action: function() {
            eJ.stereo(JJ, cJ)
          }
        }), eJ;
        var sJ = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof cJ) {
          if ("number" !== typeof JJ) return eJ._stereo;
          eJ._stereo = JJ, eJ._pos = [JJ, 0, 0]
        }
        for (var nJ = eJ._getSoundIds(cJ), WJ = 0; WJ < nJ.length; WJ++) {
          var PJ = eJ._soundById(nJ[WJ]);
          if (PJ) {
            if ("number" !== typeof JJ) return PJ._stereo;
            PJ._stereo = JJ, PJ._pos = [JJ, 0, 0], PJ._node && (PJ._pannerAttr.panningModel = "equalpower", PJ._panner && PJ._panner.pan || ZJ(PJ, sJ), "spatial" === sJ ? "undefined" !== typeof PJ._panner.positionX ? (PJ._panner.positionX.setValueAtTime(JJ, Howler.ctx.currentTime), PJ._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), PJ._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : PJ._panner.setPosition(JJ, 0, 0) : PJ._panner.pan.setValueAtTime(JJ, Howler.ctx.currentTime)), eJ._emit("stereo", PJ._id)
          }
        }
        return eJ
      }, Howl.prototype.pos = function(JJ, cJ, eJ, sJ) {
        var nJ = this;
        if (!nJ._webAudio) return nJ;
        if ("loaded" !== nJ._state) return nJ._queue.push({
          event: "pos",
          action: function() {
            nJ.pos(JJ, cJ, eJ, sJ)
          }
        }), nJ;
        if (cJ = "number" !== typeof cJ ? 0 : cJ, eJ = "number" !== typeof eJ ? -.5 : eJ, "undefined" === typeof sJ) {
          if ("number" !== typeof JJ) return nJ._pos;
          nJ._pos = [JJ, cJ, eJ]
        }
        for (var WJ = nJ._getSoundIds(sJ), PJ = 0; PJ < WJ.length; PJ++) {
          var xJ = nJ._soundById(WJ[PJ]);
          if (xJ) {
            if ("number" !== typeof JJ) return xJ._pos;
            xJ._pos = [JJ, cJ, eJ], xJ._node && (xJ._panner && !xJ._panner.pan || ZJ(xJ, "spatial"), "undefined" !== typeof xJ._panner.positionX ? (xJ._panner.positionX.setValueAtTime(JJ, Howler.ctx.currentTime), xJ._panner.positionY.setValueAtTime(cJ, Howler.ctx.currentTime), xJ._panner.positionZ.setValueAtTime(eJ, Howler.ctx.currentTime)) : xJ._panner.setPosition(JJ, cJ, eJ)), nJ._emit("pos", xJ._id)
          }
        }
        return nJ
      }, Howl.prototype.orientation = function(JJ, cJ, eJ, sJ) {
        var nJ = this;
        if (!nJ._webAudio) return nJ;
        if ("loaded" !== nJ._state) return nJ._queue.push({
          event: "orientation",
          action: function() {
            nJ.orientation(JJ, cJ, eJ, sJ)
          }
        }), nJ;
        if (cJ = "number" !== typeof cJ ? nJ._orientation[1] : cJ, eJ = "number" !== typeof eJ ? nJ._orientation[2] : eJ, "undefined" === typeof sJ) {
          if ("number" !== typeof JJ) return nJ._orientation;
          nJ._orientation = [JJ, cJ, eJ]
        }
        for (var WJ = nJ._getSoundIds(sJ), PJ = 0; PJ < WJ.length; PJ++) {
          var xJ = nJ._soundById(WJ[PJ]);
          if (xJ) {
            if ("number" !== typeof JJ) return xJ._orientation;
            xJ._orientation = [JJ, cJ, eJ], xJ._node && (xJ._panner || (xJ._pos || (xJ._pos = nJ._pos || [0, 0, -.5]), ZJ(xJ, "spatial")), "undefined" !== typeof xJ._panner.orientationX ? (xJ._panner.orientationX.setValueAtTime(JJ, Howler.ctx.currentTime), xJ._panner.orientationY.setValueAtTime(cJ, Howler.ctx.currentTime), xJ._panner.orientationZ.setValueAtTime(eJ, Howler.ctx.currentTime)) : xJ._panner.setOrientation(JJ, cJ, eJ)), nJ._emit("orientation", xJ._id)
          }
        }
        return nJ
      }, Howl.prototype.pannerAttr = function() {
        var JJ, cJ, eJ, sJ = this,
          nJ = arguments;
        if (!sJ._webAudio) return sJ;
        if (0 === nJ.length) return sJ._pannerAttr;
        if (1 === nJ.length) {
          if ("object" !== typeof nJ[0]) return (eJ = sJ._soundById(parseInt(nJ[0], 10))) ? eJ._pannerAttr : sJ._pannerAttr;
          JJ = nJ[0], "undefined" === typeof cJ && (JJ.pannerAttr || (JJ.pannerAttr = {
            coneInnerAngle: JJ.coneInnerAngle,
            coneOuterAngle: JJ.coneOuterAngle,
            coneOuterGain: JJ.coneOuterGain,
            distanceModel: JJ.distanceModel,
            maxDistance: JJ.maxDistance,
            refDistance: JJ.refDistance,
            rolloffFactor: JJ.rolloffFactor,
            panningModel: JJ.panningModel
          }), sJ._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof JJ.pannerAttr.coneInnerAngle ? JJ.pannerAttr.coneInnerAngle : sJ._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof JJ.pannerAttr.coneOuterAngle ? JJ.pannerAttr.coneOuterAngle : sJ._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof JJ.pannerAttr.coneOuterGain ? JJ.pannerAttr.coneOuterGain : sJ._coneOuterGain,
            distanceModel: "undefined" !== typeof JJ.pannerAttr.distanceModel ? JJ.pannerAttr.distanceModel : sJ._distanceModel,
            maxDistance: "undefined" !== typeof JJ.pannerAttr.maxDistance ? JJ.pannerAttr.maxDistance : sJ._maxDistance,
            refDistance: "undefined" !== typeof JJ.pannerAttr.refDistance ? JJ.pannerAttr.refDistance : sJ._refDistance,
            rolloffFactor: "undefined" !== typeof JJ.pannerAttr.rolloffFactor ? JJ.pannerAttr.rolloffFactor : sJ._rolloffFactor,
            panningModel: "undefined" !== typeof JJ.pannerAttr.panningModel ? JJ.pannerAttr.panningModel : sJ._panningModel
          })
        } else 2 === nJ.length && (JJ = nJ[0], cJ = parseInt(nJ[1], 10));
        for (var WJ = sJ._getSoundIds(cJ), PJ = 0; PJ < WJ.length; PJ++)
          if (eJ = sJ._soundById(WJ[PJ])) {
            var xJ = eJ._pannerAttr;
            xJ = {
              coneInnerAngle: "undefined" !== typeof JJ.coneInnerAngle ? JJ.coneInnerAngle : xJ.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof JJ.coneOuterAngle ? JJ.coneOuterAngle : xJ.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof JJ.coneOuterGain ? JJ.coneOuterGain : xJ.coneOuterGain,
              distanceModel: "undefined" !== typeof JJ.distanceModel ? JJ.distanceModel : xJ.distanceModel,
              maxDistance: "undefined" !== typeof JJ.maxDistance ? JJ.maxDistance : xJ.maxDistance,
              refDistance: "undefined" !== typeof JJ.refDistance ? JJ.refDistance : xJ.refDistance,
              rolloffFactor: "undefined" !== typeof JJ.rolloffFactor ? JJ.rolloffFactor : xJ.rolloffFactor,
              panningModel: "undefined" !== typeof JJ.panningModel ? JJ.panningModel : xJ.panningModel
            };
            var FJ = eJ._panner;
            FJ ? (FJ.coneInnerAngle = xJ.coneInnerAngle, FJ.coneOuterAngle = xJ.coneOuterAngle, FJ.coneOuterGain = xJ.coneOuterGain, FJ.distanceModel = xJ.distanceModel, FJ.maxDistance = xJ.maxDistance, FJ.refDistance = xJ.refDistance, FJ.rolloffFactor = xJ.rolloffFactor, FJ.panningModel = xJ.panningModel) : (eJ._pos || (eJ._pos = sJ._pos || [0, 0, -.5]), ZJ(eJ, "spatial"))
          } return sJ
      }, Sound.prototype.init = function(JJ) {
        return function() {
          var ZJ = this,
            cJ = ZJ._parent;
          ZJ._orientation = cJ._orientation, ZJ._stereo = cJ._stereo, ZJ._pos = cJ._pos, ZJ._pannerAttr = cJ._pannerAttr, JJ.call(this), ZJ._stereo ? cJ.stereo(ZJ._stereo) : ZJ._pos && cJ.pos(ZJ._pos[0], ZJ._pos[1], ZJ._pos[2], ZJ._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(JJ) {
        return function() {
          var ZJ = this,
            cJ = ZJ._parent;
          return ZJ._orientation = cJ._orientation, ZJ._stereo = cJ._stereo, ZJ._pos = cJ._pos, ZJ._pannerAttr = cJ._pannerAttr, ZJ._stereo ? cJ.stereo(ZJ._stereo) : ZJ._pos ? cJ.pos(ZJ._pos[0], ZJ._pos[1], ZJ._pos[2], ZJ._id) : ZJ._panner && (ZJ._panner.disconnect(0), ZJ._panner = void 0, cJ._refreshBuffer(ZJ)), JJ.call(this)
        }
      }(Sound.prototype.reset);
      var ZJ = function(JJ, ZJ) {
        "spatial" === (ZJ = ZJ || "spatial") ? (JJ._panner = Howler.ctx.createPanner(), JJ._panner.coneInnerAngle = JJ._pannerAttr.coneInnerAngle, JJ._panner.coneOuterAngle = JJ._pannerAttr.coneOuterAngle, JJ._panner.coneOuterGain = JJ._pannerAttr.coneOuterGain, JJ._panner.distanceModel = JJ._pannerAttr.distanceModel, JJ._panner.maxDistance = JJ._pannerAttr.maxDistance, JJ._panner.refDistance = JJ._pannerAttr.refDistance, JJ._panner.rolloffFactor = JJ._pannerAttr.rolloffFactor, JJ._panner.panningModel = JJ._pannerAttr.panningModel, "undefined" !== typeof JJ._panner.positionX ? (JJ._panner.positionX.setValueAtTime(JJ._pos[0], Howler.ctx.currentTime), JJ._panner.positionY.setValueAtTime(JJ._pos[1], Howler.ctx.currentTime), JJ._panner.positionZ.setValueAtTime(JJ._pos[2], Howler.ctx.currentTime)) : JJ._panner.setPosition(JJ._pos[0], JJ._pos[1], JJ._pos[2]), "undefined" !== typeof JJ._panner.orientationX ? (JJ._panner.orientationX.setValueAtTime(JJ._orientation[0], Howler.ctx.currentTime), JJ._panner.orientationY.setValueAtTime(JJ._orientation[1], Howler.ctx.currentTime), JJ._panner.orientationZ.setValueAtTime(JJ._orientation[2], Howler.ctx.currentTime)) : JJ._panner.setOrientation(JJ._orientation[0], JJ._orientation[1], JJ._orientation[2])) : (JJ._panner = Howler.ctx.createStereoPanner(), JJ._panner.pan.setValueAtTime(JJ._stereo, Howler.ctx.currentTime)), JJ._panner.connect(JJ._node), JJ.Bh || JJ._parent.pause(JJ._id, !0).play(JJ._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);