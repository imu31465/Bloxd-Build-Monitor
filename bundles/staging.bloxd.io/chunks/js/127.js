/*! For license information please see i61msn.127.76f4afab.chunk.js.LICENSE.txt */
export const id = 127;
export const ids = [127];
export const modules = {
  6930: (PP, JP, RP) => {
    var AP;
    ! function() {
      var fP = function() {
        this.init()
      };
      fP.prototype = {
        init: function() {
          var PP = this || sP;
          return PP._counter = 1e3, PP._html5AudioPool = [], PP.html5PoolSize = 10, PP._codecs = {}, PP._howls = [], PP._muted = !1, PP._volume = 1, PP._canPlayEvent = "canplaythrough", PP._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, PP.masterGain = null, PP.noAudio = !1, PP.usingWebAudio = !0, PP.autoSuspend = !0, PP.ctx = null, PP.autoUnlock = !0, PP._setup(), PP
        },
        volume: function(PP) {
          var JP = this || sP;
          if (PP = parseFloat(PP), JP.ctx || vP(), "undefined" !== typeof PP && PP >= 0 && PP <= 1) {
            if (JP._volume = PP, JP._muted) return JP;
            JP.usingWebAudio && JP.masterGain.gain.setValueAtTime(PP, sP.ctx.currentTime);
            for (var RP = 0; RP < JP._howls.length; RP++)
              if (!JP._howls[RP]._webAudio)
                for (var AP = JP._howls[RP]._getSoundIds(), fP = 0; fP < AP.length; fP++) {
                  var SP = JP._howls[RP]._soundById(AP[fP]);
                  SP && SP._node && (SP._node.volume = SP._volume * PP)
                }
            return JP
          }
          return JP._volume
        },
        mute: function(PP) {
          var JP = this || sP;
          JP.ctx || vP(), JP._muted = PP, JP.usingWebAudio && JP.masterGain.gain.setValueAtTime(PP ? 0 : JP._volume, sP.ctx.currentTime);
          for (var RP = 0; RP < JP._howls.length; RP++)
            if (!JP._howls[RP]._webAudio)
              for (var AP = JP._howls[RP]._getSoundIds(), fP = 0; fP < AP.length; fP++) {
                var SP = JP._howls[RP]._soundById(AP[fP]);
                SP && SP._node && (SP._node.muted = !!PP || SP._muted)
              }
          return JP
        },
        stop: function() {
          for (var PP = this || sP, JP = 0; JP < PP._howls.length; JP++) PP._howls[JP].stop();
          return PP
        },
        unload: function() {
          for (var PP = this || sP, JP = PP._howls.length - 1; JP >= 0; JP--) PP._howls[JP].unload();
          return PP.usingWebAudio && PP.ctx && "undefined" !== typeof PP.ctx.close && (PP.ctx.close(), PP.ctx = null, vP()), PP
        },
        codecs: function(PP) {
          return (this || sP)._codecs[PP.replace(/^x-/, "")]
        },
        _setup: function() {
          var PP = this || sP;
          if (PP.state = PP.ctx && PP.ctx.state || "suspended", PP._autoSuspend(), !PP.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (PP._canPlayEvent = "canplay")
            } catch (JP) {
              PP.noAudio = !0
            } else PP.noAudio = !0;
          try {
            (new Audio).muted && (PP.noAudio = !0)
          } catch (JP) {}
          return PP.noAudio || PP._setupCodecs(), PP
        },
        _setupCodecs: function() {
          var PP = this || sP,
            JP = null;
          try {
            JP = "undefined" !== typeof Audio ? new Audio : null
          } catch (IP) {
            return PP
          }
          if (!JP || "function" !== typeof JP.canPlayType) return PP;
          var RP = JP.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            AP = PP._navigator ? PP._navigator.userAgent : "",
            fP = AP.match(/OPR\/([0-6].)/g),
            SP = fP && parseInt(fP[0].split("/")[1], 10) < 33,
            GP = -1 !== AP.indexOf("Safari") && -1 === AP.indexOf("Chrome"),
            lP = AP.match(/Version\/(.*?) /),
            wP = GP && lP && parseInt(lP[1], 10) < 15;
          return PP._codecs = {
            mp3: !(SP || !RP && !JP.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!RP,
            opus: !!JP.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!JP.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!JP.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(JP.canPlayType('audio/wav; codecs="1"') || JP.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!JP.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!JP.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(JP.canPlayType("audio/x-m4a;") || JP.canPlayType("audio/m4a;") || JP.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(JP.canPlayType("audio/x-m4b;") || JP.canPlayType("audio/m4b;") || JP.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(JP.canPlayType("audio/x-mp4;") || JP.canPlayType("audio/mp4;") || JP.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(wP || !JP.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(wP || !JP.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!JP.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(JP.canPlayType("audio/x-flac;") || JP.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, PP
        },
        _unlockAudio: function() {
          var PP = this || sP;
          if (!PP._audioUnlocked && PP.ctx) {
            PP._audioUnlocked = !1, PP.autoUnlock = !1, PP._mobileUnloaded || 44100 === PP.ctx.sampleRate || (PP._mobileUnloaded = !0, PP.unload()), PP._scratchBuffer = PP.ctx.createBuffer(1, 1, 22050);
            var JP = function(RP) {
              for (; PP._html5AudioPool.length < PP.html5PoolSize;) try {
                var AP = new Audio;
                AP._unlocked = !0, PP._releaseHtml5Audio(AP)
              } catch (RP) {
                PP.noAudio = !0;
                break
              }
              for (var fP = 0; fP < PP._howls.length; fP++)
                if (!PP._howls[fP]._webAudio)
                  for (var sP = PP._howls[fP]._getSoundIds(), SP = 0; SP < sP.length; SP++) {
                    var GP = PP._howls[fP]._soundById(sP[SP]);
                    GP && GP._node && !GP._node._unlocked && (GP._node._unlocked = !0, GP._node.load())
                  }
              PP._autoResume();
              var lP = PP.ctx.createBufferSource();
              lP.buffer = PP._scratchBuffer, lP.connect(PP.ctx.destination), "undefined" === typeof lP.start ? lP.noteOn(0) : lP.start(0), "function" === typeof PP.ctx.resume && PP.ctx.resume(), lP.onended = function() {
                lP.disconnect(0), PP._audioUnlocked = !0, document.removeEventListener("touchstart", JP, !0), document.removeEventListener("touchend", JP, !0), document.removeEventListener("click", JP, !0), document.removeEventListener("keydown", JP, !0);
                for (var RP = 0; RP < PP._howls.length; RP++) PP._howls[RP]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", JP, !0), document.addEventListener("touchend", JP, !0), document.addEventListener("click", JP, !0), document.addEventListener("keydown", JP, !0), PP
          }
        },
        _obtainHtml5Audio: function() {
          var PP = this || sP;
          if (PP._html5AudioPool.length) return PP._html5AudioPool.pop();
          var JP = (new Audio).play();
          return JP && "undefined" !== typeof Promise && (JP instanceof Promise || "function" === typeof JP.then) && JP.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(PP) {
          var JP = this || sP;
          return PP._unlocked && JP._html5AudioPool.push(PP), JP
        },
        _autoSuspend: function() {
          var PP = this;
          if (PP.autoSuspend && PP.ctx && "undefined" !== typeof PP.ctx.suspend && sP.usingWebAudio) {
            for (var JP = 0; JP < PP._howls.length; JP++)
              if (PP._howls[JP]._webAudio)
                for (var RP = 0; RP < PP._howls[JP]._sounds.length; RP++)
                  if (!PP._howls[JP]._sounds[RP].Ng) return PP;
            return PP._suspendTimer && clearTimeout(PP._suspendTimer), PP._suspendTimer = setTimeout((function() {
              if (PP.autoSuspend) {
                PP._suspendTimer = null, PP.state = "suspending";
                var JP = function() {
                  PP.state = "suspended", PP._resumeAfterSuspend && (delete PP._resumeAfterSuspend, PP._autoResume())
                };
                PP.ctx.suspend().then(JP, JP)
              }
            }), 3e4), PP
          }
        },
        _autoResume: function() {
          var PP = this;
          if (PP.ctx && "undefined" !== typeof PP.ctx.resume && sP.usingWebAudio) return "running" === PP.state && "interrupted" !== PP.ctx.state && PP._suspendTimer ? (clearTimeout(PP._suspendTimer), PP._suspendTimer = null) : "suspended" === PP.state || "running" === PP.state && "interrupted" === PP.ctx.state ? (PP.ctx.resume().then((function() {
            PP.state = "running";
            for (var JP = 0; JP < PP._howls.length; JP++) PP._howls[JP]._emit("resume")
          })), PP._suspendTimer && (clearTimeout(PP._suspendTimer), PP._suspendTimer = null)) : "suspending" === PP.state && (PP._resumeAfterSuspend = !0), PP
        }
      };
      var sP = new fP,
        SP = function(PP) {
          PP.src && 0 !== PP.src.length ? this.init(PP) : console.error("An array of source files must be passed with any new Howl.")
        };
      SP.prototype = {
        init: function(PP) {
          var JP = this;
          return sP.ctx || vP(), JP._autoplay = PP.autoplay || !1, JP._format = "string" !== typeof PP.format ? PP.format : [PP.format], JP._html5 = PP.html5 || !1, JP._muted = PP.mute || !1, JP._loop = PP.loop || !1, JP._pool = PP.pool || 5, JP._preload = "boolean" !== typeof PP.preload && "metadata" !== PP.preload || PP.preload, JP._rate = PP.rate || 1, JP._sprite = PP.sprite || {}, JP._src = "string" !== typeof PP.src ? PP.src : [PP.src], JP._volume = void 0 !== PP.volume ? PP.volume : 1, JP._xhr = {
            method: PP.xhr && PP.xhr.method ? PP.xhr.method : "GET",
            headers: PP.xhr && PP.xhr.headers ? PP.xhr.headers : null,
            withCredentials: !(!PP.xhr || !PP.xhr.withCredentials) && PP.xhr.withCredentials
          }, JP._duration = 0, JP._state = "unloaded", JP._sounds = [], JP._endTimers = {}, JP._queue = [], JP._playLock = !1, JP._onend = PP.onend ? [{
            pg: PP.onend
          }] : [], JP._onfade = PP.onfade ? [{
            pg: PP.onfade
          }] : [], JP._onload = PP.onload ? [{
            pg: PP.onload
          }] : [], JP._onloaderror = PP.onloaderror ? [{
            pg: PP.onloaderror
          }] : [], JP._onplayerror = PP.onplayerror ? [{
            pg: PP.onplayerror
          }] : [], JP._onpause = PP.onpause ? [{
            pg: PP.onpause
          }] : [], JP._onplay = PP.onplay ? [{
            pg: PP.onplay
          }] : [], JP._onstop = PP.onstop ? [{
            pg: PP.onstop
          }] : [], JP._onmute = PP.onmute ? [{
            pg: PP.onmute
          }] : [], JP._onvolume = PP.onvolume ? [{
            pg: PP.onvolume
          }] : [], JP._onrate = PP.onrate ? [{
            pg: PP.onrate
          }] : [], JP._onseek = PP.onseek ? [{
            pg: PP.onseek
          }] : [], JP._onunlock = PP.onunlock ? [{
            pg: PP.onunlock
          }] : [], JP._onresume = [], JP._webAudio = sP.usingWebAudio && !JP._html5, "undefined" !== typeof sP.ctx && sP.ctx && sP.autoUnlock && sP._unlockAudio(), sP._howls.push(JP), JP._autoplay && JP._queue.push({
            event: "play",
            action: function() {
              JP.play()
            }
          }), JP._preload && "none" !== JP._preload && JP.load(), JP
        },
        load: function() {
          var PP = this,
            JP = null;
          if (sP.noAudio) PP._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof PP._src && (PP._src = [PP._src]);
            for (var RP = 0; RP < PP._src.length; RP++) {
              var AP, fP;
              if (PP._format && PP._format[RP]) AP = PP._format[RP];
              else {
                if ("string" !== typeof(fP = PP._src[RP])) {
                  PP._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(AP = /^data:audio\/([^;,]+);/i.exec(fP)) || (AP = /\.([^.]+)$/.exec(fP.split("?", 1)[0])), AP && (AP = AP[1].toLowerCase())
              }
              if (AP || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), AP && sP.codecs(AP)) {
                JP = PP._src[RP];
                break
              }
            }
            if (JP) return PP._src = JP, PP._state = "loading", "https:" === window.location.protocol && "http:" === JP.slice(0, 5) && (PP._html5 = !0, PP._webAudio = !1), new GP(PP), PP._webAudio && wP(PP), PP;
            PP._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(PP, JP) {
          var RP = this,
            AP = null;
          if ("number" === typeof PP) AP = PP, PP = null;
          else {
            if ("string" === typeof PP && "loaded" === RP._state && !RP._sprite[PP]) return null;
            if ("undefined" === typeof PP && (PP = "__default", !RP._playLock)) {
              for (var fP = 0, SP = 0; SP < RP._sounds.length; SP++) RP._sounds[SP].Ng && !RP._sounds[SP]._ended && (fP++, AP = RP._sounds[SP]._id);
              1 === fP ? PP = null : AP = null
            }
          }
          var GP = AP ? RP._soundById(AP) : RP._inactiveSound();
          if (!GP) return null;
          if (AP && !PP && (PP = GP._sprite || "__default"), "loaded" !== RP._state) {
            GP._sprite = PP, GP._ended = !1;
            var lP = GP._id;
            return RP._queue.push({
              event: "play",
              action: function() {
                RP.play(lP)
              }
            }), lP
          }
          if (AP && !GP.Ng) return JP || RP._loadQueue("play"), GP._id;
          RP._webAudio && sP._autoResume();
          var wP = Math.max(0, GP._seek > 0 ? GP._seek : RP._sprite[PP][0] / 1e3),
            IP = Math.max(0, (RP._sprite[PP][0] + RP._sprite[PP][1]) / 1e3 - wP),
            gP = 1e3 * IP / Math.abs(GP._rate),
            jP = RP._sprite[PP][0] / 1e3,
            vP = (RP._sprite[PP][0] + RP._sprite[PP][1]) / 1e3;
          GP._sprite = PP, GP._ended = !1;
          var yP = function() {
            GP.Ng = !1, GP._seek = wP, GP._start = jP, GP._stop = vP, GP._loop = !(!GP._loop && !RP._sprite[PP][2])
          };
          if (!(wP >= vP)) {
            var zP = GP._node;
            if (RP._webAudio) {
              var pP = function() {
                RP._playLock = !1, yP(), RP._refreshBuffer(GP);
                var PP = GP._muted || RP._muted ? 0 : GP._volume;
                zP.gain.setValueAtTime(PP, sP.ctx.currentTime), GP._playStart = sP.ctx.currentTime, "undefined" === typeof zP.bufferSource.start ? GP._loop ? zP.bufferSource.noteGrainOn(0, wP, 86400) : zP.bufferSource.noteGrainOn(0, wP, IP) : GP._loop ? zP.bufferSource.start(0, wP, 86400) : zP.bufferSource.start(0, wP, IP), gP !== 1 / 0 && (RP._endTimers[GP._id] = setTimeout(RP._ended.bind(RP, GP), gP)), JP || setTimeout((function() {
                  RP._emit("play", GP._id), RP._loadQueue()
                }), 0)
              };
              "running" === sP.state && "interrupted" !== sP.ctx.state ? pP() : (RP._playLock = !0, RP.once("resume", pP), RP._clearTimer(GP._id))
            } else {
              var xP = function() {
                zP.currentTime = wP, zP.muted = GP._muted || RP._muted || sP._muted || zP.muted, zP.volume = GP._volume * sP.volume(), zP.playbackRate = GP._rate;
                try {
                  var AP = zP.play();
                  if (AP && "undefined" !== typeof Promise && (AP instanceof Promise || "function" === typeof AP.then) ? (RP._playLock = !0, yP(), AP.then((function() {
                      RP._playLock = !1, zP._unlocked = !0, JP ? RP._loadQueue() : RP._emit("play", GP._id)
                    })).catch((function() {
                      RP._playLock = !1, RP._emit("playerror", GP._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), GP._ended = !0, GP.Ng = !0
                    }))) : JP || (RP._playLock = !1, yP(), RP._emit("play", GP._id)), zP.playbackRate = GP._rate, zP.paused) return void RP._emit("playerror", GP._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== PP || GP._loop ? RP._endTimers[GP._id] = setTimeout(RP._ended.bind(RP, GP), gP) : (RP._endTimers[GP._id] = function() {
                    RP._ended(GP), zP.removeEventListener("ended", RP._endTimers[GP._id], !1)
                  }, zP.addEventListener("ended", RP._endTimers[GP._id], !1))
                } catch (fP) {
                  RP._emit("playerror", GP._id, fP)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === zP.src && (zP.src = RP._src, zP.load());
              var LP = window && window.ejecta || !zP.readyState && sP._navigator.isCocoonJS;
              if (zP.readyState >= 3 || LP) xP();
              else {
                RP._playLock = !0, RP._state = "loading";
                var HP = function() {
                  RP._state = "loaded", xP(), zP.removeEventListener(sP._canPlayEvent, HP, !1)
                };
                zP.addEventListener(sP._canPlayEvent, HP, !1), RP._clearTimer(GP._id)
              }
            }
            return GP._id
          }
          RP._ended(GP)
        },
        pause: function(PP) {
          var JP = this;
          if ("loaded" !== JP._state || JP._playLock) return JP._queue.push({
            event: "pause",
            action: function() {
              JP.pause(PP)
            }
          }), JP;
          for (var RP = JP._getSoundIds(PP), AP = 0; AP < RP.length; AP++) {
            JP._clearTimer(RP[AP]);
            var fP = JP._soundById(RP[AP]);
            if (fP && !fP.Ng && (fP._seek = JP.seek(RP[AP]), fP._rateSeek = 0, fP.Ng = !0, JP._stopFade(RP[AP]), fP._node))
              if (JP._webAudio) {
                if (!fP._node.bufferSource) continue;
                "undefined" === typeof fP._node.bufferSource.stop ? fP._node.bufferSource.noteOff(0) : fP._node.bufferSource.stop(0), JP._cleanBuffer(fP._node)
              } else isNaN(fP._node.duration) && fP._node.duration !== 1 / 0 || fP._node.pause();
            arguments[1] || JP._emit("pause", fP ? fP._id : null)
          }
          return JP
        },
        stop: function(PP, JP) {
          var RP = this;
          if ("loaded" !== RP._state || RP._playLock) return RP._queue.push({
            event: "stop",
            action: function() {
              RP.stop(PP)
            }
          }), RP;
          for (var AP = RP._getSoundIds(PP), fP = 0; fP < AP.length; fP++) {
            RP._clearTimer(AP[fP]);
            var sP = RP._soundById(AP[fP]);
            sP && (sP._seek = sP._start || 0, sP._rateSeek = 0, sP.Ng = !0, sP._ended = !0, RP._stopFade(AP[fP]), sP._node && (RP._webAudio ? sP._node.bufferSource && ("undefined" === typeof sP._node.bufferSource.stop ? sP._node.bufferSource.noteOff(0) : sP._node.bufferSource.stop(0), RP._cleanBuffer(sP._node)) : isNaN(sP._node.duration) && sP._node.duration !== 1 / 0 || (sP._node.currentTime = sP._start || 0, sP._node.pause(), sP._node.duration === 1 / 0 && RP._clearSound(sP._node))), JP || RP._emit("stop", sP._id))
          }
          return RP
        },
        mute: function(PP, JP) {
          var RP = this;
          if ("loaded" !== RP._state || RP._playLock) return RP._queue.push({
            event: "mute",
            action: function() {
              RP.mute(PP, JP)
            }
          }), RP;
          if ("undefined" === typeof JP) {
            if ("boolean" !== typeof PP) return RP._muted;
            RP._muted = PP
          }
          for (var AP = RP._getSoundIds(JP), fP = 0; fP < AP.length; fP++) {
            var SP = RP._soundById(AP[fP]);
            SP && (SP._muted = PP, SP._interval && RP._stopFade(SP._id), RP._webAudio && SP._node ? SP._node.gain.setValueAtTime(PP ? 0 : SP._volume, sP.ctx.currentTime) : SP._node && (SP._node.muted = !!sP._muted || PP), RP._emit("mute", SP._id))
          }
          return RP
        },
        volume: function() {
          var PP, JP, RP, AP = this,
            fP = arguments;
          if (0 === fP.length) return AP._volume;
          if (1 === fP.length || 2 === fP.length && "undefined" === typeof fP[1] ? AP._getSoundIds().indexOf(fP[0]) >= 0 ? JP = parseInt(fP[0], 10) : PP = parseFloat(fP[0]) : fP.length >= 2 && (PP = parseFloat(fP[0]), JP = parseInt(fP[1], 10)), !("undefined" !== typeof PP && PP >= 0 && PP <= 1)) return (RP = JP ? AP._soundById(JP) : AP._sounds[0]) ? RP._volume : 0;
          if ("loaded" !== AP._state || AP._playLock) return AP._queue.push({
            event: "volume",
            action: function() {
              AP.volume.apply(AP, fP)
            }
          }), AP;
          "undefined" === typeof JP && (AP._volume = PP), JP = AP._getSoundIds(JP);
          for (var SP = 0; SP < JP.length; SP++)(RP = AP._soundById(JP[SP])) && (RP._volume = PP, fP[2] || AP._stopFade(JP[SP]), AP._webAudio && RP._node && !RP._muted ? RP._node.gain.setValueAtTime(PP, sP.ctx.currentTime) : RP._node && !RP._muted && (RP._node.volume = PP * sP.volume()), AP._emit("volume", RP._id));
          return AP
        },
        fade: function(PP, JP, RP, AP) {
          var fP = this;
          if ("loaded" !== fP._state || fP._playLock) return fP._queue.push({
            event: "fade",
            action: function() {
              fP.fade(PP, JP, RP, AP)
            }
          }), fP;
          PP = Math.min(Math.max(0, parseFloat(PP)), 1), JP = Math.min(Math.max(0, parseFloat(JP)), 1), RP = parseFloat(RP), fP.volume(PP, AP);
          for (var SP = fP._getSoundIds(AP), GP = 0; GP < SP.length; GP++) {
            var lP = fP._soundById(SP[GP]);
            if (lP) {
              if (AP || fP._stopFade(SP[GP]), fP._webAudio && !lP._muted) {
                var wP = sP.ctx.currentTime,
                  IP = wP + RP / 1e3;
                lP._volume = PP, lP._node.gain.setValueAtTime(PP, wP), lP._node.gain.linearRampToValueAtTime(JP, IP)
              }
              fP._startFadeInterval(lP, PP, JP, RP, SP[GP], "undefined" === typeof AP)
            }
          }
          return fP
        },
        _startFadeInterval: function(PP, JP, RP, AP, fP, sP) {
          var SP = this,
            GP = JP,
            lP = RP - JP,
            wP = Math.abs(lP / .01),
            IP = Math.max(4, wP > 0 ? AP / wP : AP),
            gP = Date.now();
          PP._fadeTo = RP, PP._interval = setInterval((function() {
            var fP = (Date.now() - gP) / AP;
            gP = Date.now(), GP += lP * fP, GP = Math.round(100 * GP) / 100, GP = lP < 0 ? Math.max(RP, GP) : Math.min(RP, GP), SP._webAudio ? PP._volume = GP : SP.volume(GP, PP._id, !0), sP && (SP._volume = GP), (RP < JP && GP <= RP || RP > JP && GP >= RP) && (clearInterval(PP._interval), PP._interval = null, PP._fadeTo = null, SP.volume(RP, PP._id), SP._emit("fade", PP._id))
          }), IP)
        },
        _stopFade: function(PP) {
          var JP = this,
            RP = JP._soundById(PP);
          return RP && RP._interval && (JP._webAudio && RP._node.gain.cancelScheduledValues(sP.ctx.currentTime), clearInterval(RP._interval), RP._interval = null, JP.volume(RP._fadeTo, PP), RP._fadeTo = null, JP._emit("fade", PP)), JP
        },
        loop: function() {
          var PP, JP, RP, AP = this,
            fP = arguments;
          if (0 === fP.length) return AP._loop;
          if (1 === fP.length) {
            if ("boolean" !== typeof fP[0]) return !!(RP = AP._soundById(parseInt(fP[0], 10))) && RP._loop;
            PP = fP[0], AP._loop = PP
          } else 2 === fP.length && (PP = fP[0], JP = parseInt(fP[1], 10));
          for (var sP = AP._getSoundIds(JP), SP = 0; SP < sP.length; SP++)(RP = AP._soundById(sP[SP])) && (RP._loop = PP, AP._webAudio && RP._node && RP._node.bufferSource && (RP._node.bufferSource.loop = PP, PP && (RP._node.bufferSource.loopStart = RP._start || 0, RP._node.bufferSource.loopEnd = RP._stop, AP.playing(sP[SP]) && (AP.pause(sP[SP], !0), AP.play(sP[SP], !0)))));
          return AP
        },
        rate: function() {
          var PP, JP, RP, AP = this,
            fP = arguments;
          if (0 === fP.length) JP = AP._sounds[0]._id;
          else if (1 === fP.length) {
            AP._getSoundIds().indexOf(fP[0]) >= 0 ? JP = parseInt(fP[0], 10) : PP = parseFloat(fP[0])
          } else 2 === fP.length && (PP = parseFloat(fP[0]), JP = parseInt(fP[1], 10));
          if ("number" !== typeof PP) return (RP = AP._soundById(JP)) ? RP._rate : AP._rate;
          if ("loaded" !== AP._state || AP._playLock) return AP._queue.push({
            event: "rate",
            action: function() {
              AP.rate.apply(AP, fP)
            }
          }), AP;
          "undefined" === typeof JP && (AP._rate = PP), JP = AP._getSoundIds(JP);
          for (var SP = 0; SP < JP.length; SP++)
            if (RP = AP._soundById(JP[SP])) {
              AP.playing(JP[SP]) && (RP._rateSeek = AP.seek(JP[SP]), RP._playStart = AP._webAudio ? sP.ctx.currentTime : RP._playStart), RP._rate = PP, AP._webAudio && RP._node && RP._node.bufferSource ? RP._node.bufferSource.playbackRate.setValueAtTime(PP, sP.ctx.currentTime) : RP._node && (RP._node.playbackRate = PP);
              var GP = AP.seek(JP[SP]),
                lP = 1e3 * ((AP._sprite[RP._sprite][0] + AP._sprite[RP._sprite][1]) / 1e3 - GP) / Math.abs(RP._rate);
              !AP._endTimers[JP[SP]] && RP.Ng || (AP._clearTimer(JP[SP]), AP._endTimers[JP[SP]] = setTimeout(AP._ended.bind(AP, RP), lP)), AP._emit("rate", RP._id)
            } return AP
        },
        seek: function() {
          var PP, JP, RP = this,
            AP = arguments;
          if (0 === AP.length) RP._sounds.length && (JP = RP._sounds[0]._id);
          else if (1 === AP.length) {
            RP._getSoundIds().indexOf(AP[0]) >= 0 ? JP = parseInt(AP[0], 10) : RP._sounds.length && (JP = RP._sounds[0]._id, PP = parseFloat(AP[0]))
          } else 2 === AP.length && (PP = parseFloat(AP[0]), JP = parseInt(AP[1], 10));
          if ("undefined" === typeof JP) return 0;
          if ("number" === typeof PP && ("loaded" !== RP._state || RP._playLock)) return RP._queue.push({
            event: "seek",
            action: function() {
              RP.seek.apply(RP, AP)
            }
          }), RP;
          var fP = RP._soundById(JP);
          if (fP) {
            if (!("number" === typeof PP && PP >= 0)) {
              if (RP._webAudio) {
                var SP = RP.playing(JP) ? sP.ctx.currentTime - fP._playStart : 0,
                  GP = fP._rateSeek ? fP._rateSeek - fP._seek : 0;
                return fP._seek + (GP + SP * Math.abs(fP._rate))
              }
              return fP._node.currentTime
            }
            var lP = RP.playing(JP);
            lP && RP.pause(JP, !0), fP._seek = PP, fP._ended = !1, RP._clearTimer(JP), RP._webAudio || !fP._node || isNaN(fP._node.duration) || (fP._node.currentTime = PP);
            var wP = function() {
              lP && RP.play(JP, !0), RP._emit("seek", JP)
            };
            if (lP && !RP._webAudio) {
              var IP = function() {
                RP._playLock ? setTimeout(IP, 0) : wP()
              };
              setTimeout(IP, 0)
            } else wP()
          }
          return RP
        },
        playing: function(PP) {
          var JP = this;
          if ("number" === typeof PP) {
            var RP = JP._soundById(PP);
            return !!RP && !RP.Ng
          }
          for (var AP = 0; AP < JP._sounds.length; AP++)
            if (!JP._sounds[AP].Ng) return !0;
          return !1
        },
        duration: function(PP) {
          var JP = this,
            RP = JP._duration,
            AP = JP._soundById(PP);
          return AP && (RP = JP._sprite[AP._sprite][1] / 1e3), RP
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var PP = this, JP = PP._sounds, RP = 0; RP < JP.length; RP++) JP[RP].Ng || PP.stop(JP[RP]._id), PP._webAudio || (PP._clearSound(JP[RP]._node), JP[RP]._node.removeEventListener("error", JP[RP]._errorFn, !1), JP[RP]._node.removeEventListener(sP._canPlayEvent, JP[RP]._loadFn, !1), JP[RP]._node.removeEventListener("ended", JP[RP]._endFn, !1), sP._releaseHtml5Audio(JP[RP]._node)), delete JP[RP]._node, PP._clearTimer(JP[RP]._id);
          var AP = sP._howls.indexOf(PP);
          AP >= 0 && sP._howls.splice(AP, 1);
          var fP = !0;
          for (RP = 0; RP < sP._howls.length; RP++)
            if (sP._howls[RP]._src === PP._src || PP._src.indexOf(sP._howls[RP]._src) >= 0) {
              fP = !1;
              break
            } return lP && fP && delete lP[PP._src], sP.noAudio = !1, PP._state = "unloaded", PP._sounds = [], PP = null, null
        },
        on: function(PP, JP, RP, AP) {
          var fP = this["_on" + PP];
          return "function" === typeof JP && fP.push(AP ? {
            id: RP,
            pg: JP,
            once: AP
          } : {
            id: RP,
            pg: JP
          }), this
        },
        off: function(PP, JP, RP) {
          var AP = this,
            fP = AP["_on" + PP],
            sP = 0;
          if ("number" === typeof JP && (RP = JP, JP = null), JP || RP)
            for (sP = 0; sP < fP.length; sP++) {
              var SP = RP === fP[sP].id;
              if (JP === fP[sP].pg && SP || !JP && SP) {
                fP.splice(sP, 1);
                break
              }
            } else if (PP) AP["_on" + PP] = [];
            else {
              var GP = Object.keys(AP);
              for (sP = 0; sP < GP.length; sP++) 0 === GP[sP].indexOf("_on") && Array.isArray(AP[GP[sP]]) && (AP[GP[sP]] = [])
            } return AP
        },
        once: function(PP, JP, RP) {
          return this.on(PP, JP, RP, 1), this
        },
        _emit: function(PP, JP, RP) {
          for (var AP = this, fP = AP["_on" + PP], sP = fP.length - 1; sP >= 0; sP--) fP[sP].id && fP[sP].id !== JP && "load" !== PP || (setTimeout(function(PP) {
            PP.call(this, JP, RP)
          }.bind(AP, fP[sP].pg), 0), fP[sP].once && AP.off(PP, fP[sP].pg, fP[sP].id));
          return AP._loadQueue(PP), AP
        },
        _loadQueue: function(PP) {
          var JP = this;
          if (JP._queue.length > 0) {
            var RP = JP._queue[0];
            RP.event === PP && (JP._queue.shift(), JP._loadQueue()), PP || RP.action()
          }
          return JP
        },
        _ended: function(PP) {
          var JP = this,
            RP = PP._sprite;
          if (!JP._webAudio && PP._node && !PP._node.paused && !PP._node.ended && PP._node.currentTime < PP._stop) return setTimeout(JP._ended.bind(JP, PP), 100), JP;
          var AP = !(!PP._loop && !JP._sprite[RP][2]);
          if (JP._emit("end", PP._id), !JP._webAudio && AP && JP.stop(PP._id, !0).play(PP._id), JP._webAudio && AP) {
            JP._emit("play", PP._id), PP._seek = PP._start || 0, PP._rateSeek = 0, PP._playStart = sP.ctx.currentTime;
            var fP = 1e3 * (PP._stop - PP._start) / Math.abs(PP._rate);
            JP._endTimers[PP._id] = setTimeout(JP._ended.bind(JP, PP), fP)
          }
          return JP._webAudio && !AP && (PP.Ng = !0, PP._ended = !0, PP._seek = PP._start || 0, PP._rateSeek = 0, JP._clearTimer(PP._id), JP._cleanBuffer(PP._node), sP._autoSuspend()), JP._webAudio || AP || JP.stop(PP._id, !0), JP
        },
        _clearTimer: function(PP) {
          var JP = this;
          if (JP._endTimers[PP]) {
            if ("function" !== typeof JP._endTimers[PP]) clearTimeout(JP._endTimers[PP]);
            else {
              var RP = JP._soundById(PP);
              RP && RP._node && RP._node.removeEventListener("ended", JP._endTimers[PP], !1)
            }
            delete JP._endTimers[PP]
          }
          return JP
        },
        _soundById: function(PP) {
          for (var JP = this, RP = 0; RP < JP._sounds.length; RP++)
            if (PP === JP._sounds[RP]._id) return JP._sounds[RP];
          return null
        },
        _inactiveSound: function() {
          var PP = this;
          PP._drain();
          for (var JP = 0; JP < PP._sounds.length; JP++)
            if (PP._sounds[JP]._ended) return PP._sounds[JP].reset();
          return new GP(PP)
        },
        _drain: function() {
          var PP = this,
            JP = PP._pool,
            RP = 0,
            AP = 0;
          if (!(PP._sounds.length < JP)) {
            for (AP = 0; AP < PP._sounds.length; AP++) PP._sounds[AP]._ended && RP++;
            for (AP = PP._sounds.length - 1; AP >= 0; AP--) {
              if (RP <= JP) return;
              PP._sounds[AP]._ended && (PP._webAudio && PP._sounds[AP]._node && PP._sounds[AP]._node.disconnect(0), PP._sounds.splice(AP, 1), RP--)
            }
          }
        },
        _getSoundIds: function(PP) {
          if ("undefined" === typeof PP) {
            for (var JP = [], RP = 0; RP < this._sounds.length; RP++) JP.push(this._sounds[RP]._id);
            return JP
          }
          return [PP]
        },
        _refreshBuffer: function(PP) {
          return PP._node.bufferSource = sP.ctx.createBufferSource(), PP._node.bufferSource.buffer = lP[this._src], PP._panner ? PP._node.bufferSource.connect(PP._panner) : PP._node.bufferSource.connect(PP._node), PP._node.bufferSource.loop = PP._loop, PP._loop && (PP._node.bufferSource.loopStart = PP._start || 0, PP._node.bufferSource.loopEnd = PP._stop || 0), PP._node.bufferSource.playbackRate.setValueAtTime(PP._rate, sP.ctx.currentTime), this
        },
        _cleanBuffer: function(PP) {
          var JP = sP._navigator && sP._navigator.vendor.indexOf("Apple") >= 0;
          if (sP._scratchBuffer && PP.bufferSource && (PP.bufferSource.onended = null, PP.bufferSource.disconnect(0), JP)) try {
            PP.bufferSource.buffer = sP._scratchBuffer
          } catch (RP) {}
          return PP.bufferSource = null, this
        },
        _clearSound: function(PP) {
          /MSIE |Trident\//.test(sP._navigator && sP._navigator.userAgent) || (PP.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var GP = function(PP) {
        this._parent = PP, this.init()
      };
      GP.prototype = {
        init: function() {
          var PP = this,
            JP = PP._parent;
          return PP._muted = JP._muted, PP._loop = JP._loop, PP._volume = JP._volume, PP._rate = JP._rate, PP._seek = 0, PP.Ng = !0, PP._ended = !0, PP._sprite = "__default", PP._id = ++sP._counter, JP._sounds.push(PP), PP.create(), PP
        },
        create: function() {
          var PP = this,
            JP = PP._parent,
            RP = sP._muted || PP._muted || PP._parent._muted ? 0 : PP._volume;
          return JP._webAudio ? (PP._node = "undefined" === typeof sP.ctx.createGain ? sP.ctx.createGainNode() : sP.ctx.createGain(), PP._node.gain.setValueAtTime(RP, sP.ctx.currentTime), PP._node.paused = !0, PP._node.connect(sP.masterGain)) : sP.noAudio || (PP._node = sP._obtainHtml5Audio(), PP._errorFn = PP._errorListener.bind(PP), PP._node.addEventListener("error", PP._errorFn, !1), PP._loadFn = PP._loadListener.bind(PP), PP._node.addEventListener(sP._canPlayEvent, PP._loadFn, !1), PP._endFn = PP._endListener.bind(PP), PP._node.addEventListener("ended", PP._endFn, !1), PP._node.src = JP._src, PP._node.preload = !0 === JP._preload ? "auto" : JP._preload, PP._node.volume = RP * sP.volume(), PP._node.load()), PP
        },
        reset: function() {
          var PP = this,
            JP = PP._parent;
          return PP._muted = JP._muted, PP._loop = JP._loop, PP._volume = JP._volume, PP._rate = JP._rate, PP._seek = 0, PP._rateSeek = 0, PP.Ng = !0, PP._ended = !0, PP._sprite = "__default", PP._id = ++sP._counter, PP
        },
        _errorListener: function() {
          var PP = this;
          PP._parent._emit("loaderror", PP._id, PP._node.error ? PP._node.error.code : 0), PP._node.removeEventListener("error", PP._errorFn, !1)
        },
        _loadListener: function() {
          var PP = this,
            JP = PP._parent;
          JP._duration = Math.ceil(10 * PP._node.duration) / 10, 0 === Object.keys(JP._sprite).length && (JP._sprite = {
            __default: [0, 1e3 * JP._duration]
          }), "loaded" !== JP._state && (JP._state = "loaded", JP._emit("load"), JP._loadQueue()), PP._node.removeEventListener(sP._canPlayEvent, PP._loadFn, !1)
        },
        _endListener: function() {
          var PP = this,
            JP = PP._parent;
          JP._duration === 1 / 0 && (JP._duration = Math.ceil(10 * PP._node.duration) / 10, JP._sprite.__default[1] === 1 / 0 && (JP._sprite.__default[1] = 1e3 * JP._duration), JP._ended(PP)), PP._node.removeEventListener("ended", PP._endFn, !1)
        }
      };
      var lP = {},
        wP = function(PP) {
          var JP = PP._src;
          if (lP[JP]) return PP._duration = lP[JP].duration, void jP(PP);
          if (/^data:[^;]+;base64,/.test(JP)) {
            for (var RP = atob(JP.split(",")[1]), AP = new Uint8Array(RP.length), fP = 0; fP < RP.length; ++fP) AP[fP] = RP.charCodeAt(fP);
            gP(AP.buffer, PP)
          } else {
            var sP = new XMLHttpRequest;
            sP.open(PP._xhr.method, JP, !0), sP.withCredentials = PP._xhr.withCredentials, sP.responseType = "arraybuffer", PP._xhr.headers && Object.keys(PP._xhr.headers).forEach((function(JP) {
              sP.setRequestHeader(JP, PP._xhr.headers[JP])
            })), sP.onload = function() {
              var JP = (sP.status + "")[0];
              "0" === JP || "2" === JP || "3" === JP ? gP(sP.response, PP) : PP._emit("loaderror", null, "Failed loading audio file with status: " + sP.status + ".")
            }, sP.onerror = function() {
              PP._webAudio && (PP._html5 = !0, PP._webAudio = !1, PP._sounds = [], delete lP[JP], PP.load())
            }, IP(sP)
          }
        },
        IP = function(PP) {
          try {
            PP.send()
          } catch (JP) {
            PP.onerror()
          }
        },
        gP = function(PP, JP) {
          var RP = function() {
              JP._emit("loaderror", null, "Decoding audio data failed.")
            },
            AP = function(PP) {
              PP && JP._sounds.length > 0 ? (lP[JP._src] = PP, jP(JP, PP)) : RP()
            };
          "undefined" !== typeof Promise && 1 === sP.ctx.decodeAudioData.length ? sP.ctx.decodeAudioData(PP).then(AP).catch(RP) : sP.ctx.decodeAudioData(PP, AP, RP)
        },
        jP = function(PP, JP) {
          JP && !PP._duration && (PP._duration = JP.duration), 0 === Object.keys(PP._sprite).length && (PP._sprite = {
            __default: [0, 1e3 * PP._duration]
          }), "loaded" !== PP._state && (PP._state = "loaded", PP._emit("load"), PP._loadQueue())
        },
        vP = function() {
          if (sP.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? sP.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? sP.ctx = new webkitAudioContext : sP.usingWebAudio = !1
            } catch (fP) {
              sP.usingWebAudio = !1
            }
            sP.ctx || (sP.usingWebAudio = !1);
            var PP = /iP(hone|od|ad)/.test(sP._navigator && sP._navigator.platform),
              JP = sP._navigator && sP._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              RP = JP ? parseInt(JP[1], 10) : null;
            if (PP && RP && RP < 9) {
              var AP = /safari/.test(sP._navigator && sP._navigator.userAgent.toLowerCase());
              sP._navigator && !AP && (sP.usingWebAudio = !1)
            }
            sP.usingWebAudio && (sP.masterGain = "undefined" === typeof sP.ctx.createGain ? sP.ctx.createGainNode() : sP.ctx.createGain(), sP.masterGain.gain.setValueAtTime(sP._muted ? 0 : sP._volume, sP.ctx.currentTime), sP.masterGain.connect(sP.ctx.destination)), sP._setup()
          }
        };
      void 0 === (AP = function() {
        return {
          Howler: sP,
          Howl: SP
        }
      }.apply(JP, [])) || (PP.exports = AP), JP.Howler = sP, JP.Howl = SP, "undefined" !== typeof RP.g ? (RP.g.HowlerGlobal = fP, RP.g.Howler = sP, RP.g.Howl = SP, RP.g.Sound = GP) : "undefined" !== typeof window && (window.HowlerGlobal = fP, window.Howler = sP, window.Howl = SP, window.Sound = GP)
    }(),
    function() {
      var PP;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(PP) {
        var JP = this;
        if (!JP.ctx || !JP.ctx.listener) return JP;
        for (var RP = JP._howls.length - 1; RP >= 0; RP--) JP._howls[RP].stereo(PP);
        return JP
      }, HowlerGlobal.prototype.pos = function(PP, JP, RP) {
        var AP = this;
        return AP.ctx && AP.ctx.listener ? (JP = "number" !== typeof JP ? AP._pos[1] : JP, RP = "number" !== typeof RP ? AP._pos[2] : RP, "number" !== typeof PP ? AP._pos : (AP._pos = [PP, JP, RP], "undefined" !== typeof AP.ctx.listener.positionX ? (AP.ctx.listener.positionX.setTargetAtTime(AP._pos[0], Howler.ctx.currentTime, .1), AP.ctx.listener.positionY.setTargetAtTime(AP._pos[1], Howler.ctx.currentTime, .1), AP.ctx.listener.positionZ.setTargetAtTime(AP._pos[2], Howler.ctx.currentTime, .1)) : AP.ctx.listener.setPosition(AP._pos[0], AP._pos[1], AP._pos[2]), AP)) : AP
      }, HowlerGlobal.prototype.orientation = function(PP, JP, RP, AP, fP, sP) {
        var SP = this;
        if (!SP.ctx || !SP.ctx.listener) return SP;
        var GP = SP._orientation;
        return JP = "number" !== typeof JP ? GP[1] : JP, RP = "number" !== typeof RP ? GP[2] : RP, AP = "number" !== typeof AP ? GP[3] : AP, fP = "number" !== typeof fP ? GP[4] : fP, sP = "number" !== typeof sP ? GP[5] : sP, "number" !== typeof PP ? GP : (SP._orientation = [PP, JP, RP, AP, fP, sP], "undefined" !== typeof SP.ctx.listener.forwardX ? (SP.ctx.listener.forwardX.setTargetAtTime(PP, Howler.ctx.currentTime, .1), SP.ctx.listener.forwardY.setTargetAtTime(JP, Howler.ctx.currentTime, .1), SP.ctx.listener.forwardZ.setTargetAtTime(RP, Howler.ctx.currentTime, .1), SP.ctx.listener.upX.setTargetAtTime(AP, Howler.ctx.currentTime, .1), SP.ctx.listener.upY.setTargetAtTime(fP, Howler.ctx.currentTime, .1), SP.ctx.listener.upZ.setTargetAtTime(sP, Howler.ctx.currentTime, .1)) : SP.ctx.listener.setOrientation(PP, JP, RP, AP, fP, sP), SP)
      }, Howl.prototype.init = (PP = Howl.prototype.init, function(JP) {
        var RP = this;
        return RP._orientation = JP.orientation || [1, 0, 0], RP._stereo = JP.stereo || null, RP._pos = JP.pos || null, RP._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof JP.coneInnerAngle ? JP.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof JP.coneOuterAngle ? JP.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof JP.coneOuterGain ? JP.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof JP.distanceModel ? JP.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof JP.maxDistance ? JP.maxDistance : 1e4,
          panningModel: "undefined" !== typeof JP.panningModel ? JP.panningModel : "HRTF",
          refDistance: "undefined" !== typeof JP.refDistance ? JP.refDistance : 1,
          rolloffFactor: "undefined" !== typeof JP.rolloffFactor ? JP.rolloffFactor : 1
        }, RP._onstereo = JP.onstereo ? [{
          pg: JP.onstereo
        }] : [], RP._onpos = JP.onpos ? [{
          pg: JP.onpos
        }] : [], RP._onorientation = JP.onorientation ? [{
          pg: JP.onorientation
        }] : [], PP.call(this, JP)
      }), Howl.prototype.stereo = function(PP, RP) {
        var AP = this;
        if (!AP._webAudio) return AP;
        if ("loaded" !== AP._state) return AP._queue.push({
          event: "stereo",
          action: function() {
            AP.stereo(PP, RP)
          }
        }), AP;
        var fP = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof RP) {
          if ("number" !== typeof PP) return AP._stereo;
          AP._stereo = PP, AP._pos = [PP, 0, 0]
        }
        for (var sP = AP._getSoundIds(RP), SP = 0; SP < sP.length; SP++) {
          var GP = AP._soundById(sP[SP]);
          if (GP) {
            if ("number" !== typeof PP) return GP._stereo;
            GP._stereo = PP, GP._pos = [PP, 0, 0], GP._node && (GP._pannerAttr.panningModel = "equalpower", GP._panner && GP._panner.pan || JP(GP, fP), "spatial" === fP ? "undefined" !== typeof GP._panner.positionX ? (GP._panner.positionX.setValueAtTime(PP, Howler.ctx.currentTime), GP._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), GP._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : GP._panner.setPosition(PP, 0, 0) : GP._panner.pan.setValueAtTime(PP, Howler.ctx.currentTime)), AP._emit("stereo", GP._id)
          }
        }
        return AP
      }, Howl.prototype.pos = function(PP, RP, AP, fP) {
        var sP = this;
        if (!sP._webAudio) return sP;
        if ("loaded" !== sP._state) return sP._queue.push({
          event: "pos",
          action: function() {
            sP.pos(PP, RP, AP, fP)
          }
        }), sP;
        if (RP = "number" !== typeof RP ? 0 : RP, AP = "number" !== typeof AP ? -.5 : AP, "undefined" === typeof fP) {
          if ("number" !== typeof PP) return sP._pos;
          sP._pos = [PP, RP, AP]
        }
        for (var SP = sP._getSoundIds(fP), GP = 0; GP < SP.length; GP++) {
          var lP = sP._soundById(SP[GP]);
          if (lP) {
            if ("number" !== typeof PP) return lP._pos;
            lP._pos = [PP, RP, AP], lP._node && (lP._panner && !lP._panner.pan || JP(lP, "spatial"), "undefined" !== typeof lP._panner.positionX ? (lP._panner.positionX.setValueAtTime(PP, Howler.ctx.currentTime), lP._panner.positionY.setValueAtTime(RP, Howler.ctx.currentTime), lP._panner.positionZ.setValueAtTime(AP, Howler.ctx.currentTime)) : lP._panner.setPosition(PP, RP, AP)), sP._emit("pos", lP._id)
          }
        }
        return sP
      }, Howl.prototype.orientation = function(PP, RP, AP, fP) {
        var sP = this;
        if (!sP._webAudio) return sP;
        if ("loaded" !== sP._state) return sP._queue.push({
          event: "orientation",
          action: function() {
            sP.orientation(PP, RP, AP, fP)
          }
        }), sP;
        if (RP = "number" !== typeof RP ? sP._orientation[1] : RP, AP = "number" !== typeof AP ? sP._orientation[2] : AP, "undefined" === typeof fP) {
          if ("number" !== typeof PP) return sP._orientation;
          sP._orientation = [PP, RP, AP]
        }
        for (var SP = sP._getSoundIds(fP), GP = 0; GP < SP.length; GP++) {
          var lP = sP._soundById(SP[GP]);
          if (lP) {
            if ("number" !== typeof PP) return lP._orientation;
            lP._orientation = [PP, RP, AP], lP._node && (lP._panner || (lP._pos || (lP._pos = sP._pos || [0, 0, -.5]), JP(lP, "spatial")), "undefined" !== typeof lP._panner.orientationX ? (lP._panner.orientationX.setValueAtTime(PP, Howler.ctx.currentTime), lP._panner.orientationY.setValueAtTime(RP, Howler.ctx.currentTime), lP._panner.orientationZ.setValueAtTime(AP, Howler.ctx.currentTime)) : lP._panner.setOrientation(PP, RP, AP)), sP._emit("orientation", lP._id)
          }
        }
        return sP
      }, Howl.prototype.pannerAttr = function() {
        var PP, RP, AP, fP = this,
          sP = arguments;
        if (!fP._webAudio) return fP;
        if (0 === sP.length) return fP._pannerAttr;
        if (1 === sP.length) {
          if ("object" !== typeof sP[0]) return (AP = fP._soundById(parseInt(sP[0], 10))) ? AP._pannerAttr : fP._pannerAttr;
          PP = sP[0], "undefined" === typeof RP && (PP.pannerAttr || (PP.pannerAttr = {
            coneInnerAngle: PP.coneInnerAngle,
            coneOuterAngle: PP.coneOuterAngle,
            coneOuterGain: PP.coneOuterGain,
            distanceModel: PP.distanceModel,
            maxDistance: PP.maxDistance,
            refDistance: PP.refDistance,
            rolloffFactor: PP.rolloffFactor,
            panningModel: PP.panningModel
          }), fP._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof PP.pannerAttr.coneInnerAngle ? PP.pannerAttr.coneInnerAngle : fP._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof PP.pannerAttr.coneOuterAngle ? PP.pannerAttr.coneOuterAngle : fP._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof PP.pannerAttr.coneOuterGain ? PP.pannerAttr.coneOuterGain : fP._coneOuterGain,
            distanceModel: "undefined" !== typeof PP.pannerAttr.distanceModel ? PP.pannerAttr.distanceModel : fP._distanceModel,
            maxDistance: "undefined" !== typeof PP.pannerAttr.maxDistance ? PP.pannerAttr.maxDistance : fP._maxDistance,
            refDistance: "undefined" !== typeof PP.pannerAttr.refDistance ? PP.pannerAttr.refDistance : fP._refDistance,
            rolloffFactor: "undefined" !== typeof PP.pannerAttr.rolloffFactor ? PP.pannerAttr.rolloffFactor : fP._rolloffFactor,
            panningModel: "undefined" !== typeof PP.pannerAttr.panningModel ? PP.pannerAttr.panningModel : fP._panningModel
          })
        } else 2 === sP.length && (PP = sP[0], RP = parseInt(sP[1], 10));
        for (var SP = fP._getSoundIds(RP), GP = 0; GP < SP.length; GP++)
          if (AP = fP._soundById(SP[GP])) {
            var lP = AP._pannerAttr;
            lP = {
              coneInnerAngle: "undefined" !== typeof PP.coneInnerAngle ? PP.coneInnerAngle : lP.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof PP.coneOuterAngle ? PP.coneOuterAngle : lP.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof PP.coneOuterGain ? PP.coneOuterGain : lP.coneOuterGain,
              distanceModel: "undefined" !== typeof PP.distanceModel ? PP.distanceModel : lP.distanceModel,
              maxDistance: "undefined" !== typeof PP.maxDistance ? PP.maxDistance : lP.maxDistance,
              refDistance: "undefined" !== typeof PP.refDistance ? PP.refDistance : lP.refDistance,
              rolloffFactor: "undefined" !== typeof PP.rolloffFactor ? PP.rolloffFactor : lP.rolloffFactor,
              panningModel: "undefined" !== typeof PP.panningModel ? PP.panningModel : lP.panningModel
            };
            var wP = AP._panner;
            wP ? (wP.coneInnerAngle = lP.coneInnerAngle, wP.coneOuterAngle = lP.coneOuterAngle, wP.coneOuterGain = lP.coneOuterGain, wP.distanceModel = lP.distanceModel, wP.maxDistance = lP.maxDistance, wP.refDistance = lP.refDistance, wP.rolloffFactor = lP.rolloffFactor, wP.panningModel = lP.panningModel) : (AP._pos || (AP._pos = fP._pos || [0, 0, -.5]), JP(AP, "spatial"))
          } return fP
      }, Sound.prototype.init = function(PP) {
        return function() {
          var JP = this,
            RP = JP._parent;
          JP._orientation = RP._orientation, JP._stereo = RP._stereo, JP._pos = RP._pos, JP._pannerAttr = RP._pannerAttr, PP.call(this), JP._stereo ? RP.stereo(JP._stereo) : JP._pos && RP.pos(JP._pos[0], JP._pos[1], JP._pos[2], JP._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(PP) {
        return function() {
          var JP = this,
            RP = JP._parent;
          return JP._orientation = RP._orientation, JP._stereo = RP._stereo, JP._pos = RP._pos, JP._pannerAttr = RP._pannerAttr, JP._stereo ? RP.stereo(JP._stereo) : JP._pos ? RP.pos(JP._pos[0], JP._pos[1], JP._pos[2], JP._id) : JP._panner && (JP._panner.disconnect(0), JP._panner = void 0, RP._refreshBuffer(JP)), PP.call(this)
        }
      }(Sound.prototype.reset);
      var JP = function(PP, JP) {
        "spatial" === (JP = JP || "spatial") ? (PP._panner = Howler.ctx.createPanner(), PP._panner.coneInnerAngle = PP._pannerAttr.coneInnerAngle, PP._panner.coneOuterAngle = PP._pannerAttr.coneOuterAngle, PP._panner.coneOuterGain = PP._pannerAttr.coneOuterGain, PP._panner.distanceModel = PP._pannerAttr.distanceModel, PP._panner.maxDistance = PP._pannerAttr.maxDistance, PP._panner.refDistance = PP._pannerAttr.refDistance, PP._panner.rolloffFactor = PP._pannerAttr.rolloffFactor, PP._panner.panningModel = PP._pannerAttr.panningModel, "undefined" !== typeof PP._panner.positionX ? (PP._panner.positionX.setValueAtTime(PP._pos[0], Howler.ctx.currentTime), PP._panner.positionY.setValueAtTime(PP._pos[1], Howler.ctx.currentTime), PP._panner.positionZ.setValueAtTime(PP._pos[2], Howler.ctx.currentTime)) : PP._panner.setPosition(PP._pos[0], PP._pos[1], PP._pos[2]), "undefined" !== typeof PP._panner.orientationX ? (PP._panner.orientationX.setValueAtTime(PP._orientation[0], Howler.ctx.currentTime), PP._panner.orientationY.setValueAtTime(PP._orientation[1], Howler.ctx.currentTime), PP._panner.orientationZ.setValueAtTime(PP._orientation[2], Howler.ctx.currentTime)) : PP._panner.setOrientation(PP._orientation[0], PP._orientation[1], PP._orientation[2])) : (PP._panner = Howler.ctx.createStereoPanner(), PP._panner.pan.setValueAtTime(PP._stereo, Howler.ctx.currentTime)), PP._panner.connect(PP._node), PP.Ng || PP._parent.pause(PP._id, !0).play(PP._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);