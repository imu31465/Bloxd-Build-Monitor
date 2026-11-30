/*! For license information please see u1vbvt.114.899388aa.chunk.js.LICENSE.txt */
export const id = 114;
export const ids = [114];
export const modules = {
  5998: (CC, DC, lC) => {
    var oC;
    ! function() {
      var aC = function() {
        this.init()
      };
      aC.prototype = {
        init: function() {
          var CC = this || PC;
          return CC._counter = 1e3, CC._html5AudioPool = [], CC.html5PoolSize = 10, CC._codecs = {}, CC._howls = [], CC._muted = !1, CC._volume = 1, CC._canPlayEvent = "canplaythrough", CC._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, CC.masterGain = null, CC.noAudio = !1, CC.usingWebAudio = !0, CC.autoSuspend = !0, CC.ctx = null, CC.autoUnlock = !0, CC._setup(), CC
        },
        volume: function(CC) {
          var DC = this || PC;
          if (CC = parseFloat(CC), DC.ctx || kC(), "undefined" !== typeof CC && CC >= 0 && CC <= 1) {
            if (DC._volume = CC, DC._muted) return DC;
            DC.usingWebAudio && DC.masterGain.gain.setValueAtTime(CC, PC.ctx.currentTime);
            for (var lC = 0; lC < DC._howls.length; lC++)
              if (!DC._howls[lC]._webAudio)
                for (var oC = DC._howls[lC]._getSoundIds(), aC = 0; aC < oC.length; aC++) {
                  var AC = DC._howls[lC]._soundById(oC[aC]);
                  AC && AC._node && (AC._node.volume = AC._volume * CC)
                }
            return DC
          }
          return DC._volume
        },
        mute: function(CC) {
          var DC = this || PC;
          DC.ctx || kC(), DC._muted = CC, DC.usingWebAudio && DC.masterGain.gain.setValueAtTime(CC ? 0 : DC._volume, PC.ctx.currentTime);
          for (var lC = 0; lC < DC._howls.length; lC++)
            if (!DC._howls[lC]._webAudio)
              for (var oC = DC._howls[lC]._getSoundIds(), aC = 0; aC < oC.length; aC++) {
                var AC = DC._howls[lC]._soundById(oC[aC]);
                AC && AC._node && (AC._node.muted = !!CC || AC._muted)
              }
          return DC
        },
        stop: function() {
          for (var CC = this || PC, DC = 0; DC < CC._howls.length; DC++) CC._howls[DC].stop();
          return CC
        },
        unload: function() {
          for (var CC = this || PC, DC = CC._howls.length - 1; DC >= 0; DC--) CC._howls[DC].unload();
          return CC.usingWebAudio && CC.ctx && "undefined" !== typeof CC.ctx.close && (CC.ctx.close(), CC.ctx = null, kC()), CC
        },
        codecs: function(CC) {
          return (this || PC)._codecs[CC.replace(/^x-/, "")]
        },
        _setup: function() {
          var CC = this || PC;
          if (CC.state = CC.ctx && CC.ctx.state || "suspended", CC._autoSuspend(), !CC.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (CC._canPlayEvent = "canplay")
            } catch (DC) {
              CC.noAudio = !0
            } else CC.noAudio = !0;
          try {
            (new Audio).muted && (CC.noAudio = !0)
          } catch (DC) {}
          return CC.noAudio || CC._setupCodecs(), CC
        },
        _setupCodecs: function() {
          var CC = this || PC,
            DC = null;
          try {
            DC = "undefined" !== typeof Audio ? new Audio : null
          } catch (bC) {
            return CC
          }
          if (!DC || "function" !== typeof DC.canPlayType) return CC;
          var lC = DC.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            oC = CC._navigator ? CC._navigator.userAgent : "",
            aC = oC.match(/OPR\/([0-6].)/g),
            AC = aC && parseInt(aC[0].split("/")[1], 10) < 33,
            KC = -1 !== oC.indexOf("Safari") && -1 === oC.indexOf("Chrome"),
            LC = oC.match(/Version\/(.*?) /),
            vC = KC && LC && parseInt(LC[1], 10) < 15;
          return CC._codecs = {
            mp3: !(AC || !lC && !DC.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!lC,
            opus: !!DC.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!DC.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!DC.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(DC.canPlayType('audio/wav; codecs="1"') || DC.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!DC.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!DC.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(DC.canPlayType("audio/x-m4a;") || DC.canPlayType("audio/m4a;") || DC.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(DC.canPlayType("audio/x-m4b;") || DC.canPlayType("audio/m4b;") || DC.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(DC.canPlayType("audio/x-mp4;") || DC.canPlayType("audio/mp4;") || DC.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(vC || !DC.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(vC || !DC.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!DC.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(DC.canPlayType("audio/x-flac;") || DC.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, CC
        },
        _unlockAudio: function() {
          var CC = this || PC;
          if (!CC._audioUnlocked && CC.ctx) {
            CC._audioUnlocked = !1, CC.autoUnlock = !1, CC._mobileUnloaded || 44100 === CC.ctx.sampleRate || (CC._mobileUnloaded = !0, CC.unload()), CC._scratchBuffer = CC.ctx.createBuffer(1, 1, 22050);
            var DC = function(lC) {
              for (; CC._html5AudioPool.length < CC.html5PoolSize;) try {
                var oC = new Audio;
                oC._unlocked = !0, CC._releaseHtml5Audio(oC)
              } catch (lC) {
                CC.noAudio = !0;
                break
              }
              for (var aC = 0; aC < CC._howls.length; aC++)
                if (!CC._howls[aC]._webAudio)
                  for (var PC = CC._howls[aC]._getSoundIds(), AC = 0; AC < PC.length; AC++) {
                    var KC = CC._howls[aC]._soundById(PC[AC]);
                    KC && KC._node && !KC._node._unlocked && (KC._node._unlocked = !0, KC._node.load())
                  }
              CC._autoResume();
              var LC = CC.ctx.createBufferSource();
              LC.buffer = CC._scratchBuffer, LC.connect(CC.ctx.destination), "undefined" === typeof LC.start ? LC.noteOn(0) : LC.start(0), "function" === typeof CC.ctx.resume && CC.ctx.resume(), LC.onended = function() {
                LC.disconnect(0), CC._audioUnlocked = !0, document.removeEventListener("touchstart", DC, !0), document.removeEventListener("touchend", DC, !0), document.removeEventListener("click", DC, !0), document.removeEventListener("keydown", DC, !0);
                for (var lC = 0; lC < CC._howls.length; lC++) CC._howls[lC]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", DC, !0), document.addEventListener("touchend", DC, !0), document.addEventListener("click", DC, !0), document.addEventListener("keydown", DC, !0), CC
          }
        },
        _obtainHtml5Audio: function() {
          var CC = this || PC;
          if (CC._html5AudioPool.length) return CC._html5AudioPool.pop();
          var DC = (new Audio).play();
          return DC && "undefined" !== typeof Promise && (DC instanceof Promise || "function" === typeof DC.then) && DC.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(CC) {
          var DC = this || PC;
          return CC._unlocked && DC._html5AudioPool.push(CC), DC
        },
        _autoSuspend: function() {
          var CC = this;
          if (CC.autoSuspend && CC.ctx && "undefined" !== typeof CC.ctx.suspend && PC.usingWebAudio) {
            for (var DC = 0; DC < CC._howls.length; DC++)
              if (CC._howls[DC]._webAudio)
                for (var lC = 0; lC < CC._howls[DC]._sounds.length; lC++)
                  if (!CC._howls[DC]._sounds[lC].uc) return CC;
            return CC._suspendTimer && clearTimeout(CC._suspendTimer), CC._suspendTimer = setTimeout((function() {
              if (CC.autoSuspend) {
                CC._suspendTimer = null, CC.state = "suspending";
                var DC = function() {
                  CC.state = "suspended", CC._resumeAfterSuspend && (delete CC._resumeAfterSuspend, CC._autoResume())
                };
                CC.ctx.suspend().then(DC, DC)
              }
            }), 3e4), CC
          }
        },
        _autoResume: function() {
          var CC = this;
          if (CC.ctx && "undefined" !== typeof CC.ctx.resume && PC.usingWebAudio) return "running" === CC.state && "interrupted" !== CC.ctx.state && CC._suspendTimer ? (clearTimeout(CC._suspendTimer), CC._suspendTimer = null) : "suspended" === CC.state || "running" === CC.state && "interrupted" === CC.ctx.state ? (CC.ctx.resume().then((function() {
            CC.state = "running";
            for (var DC = 0; DC < CC._howls.length; DC++) CC._howls[DC]._emit("resume")
          })), CC._suspendTimer && (clearTimeout(CC._suspendTimer), CC._suspendTimer = null)) : "suspending" === CC.state && (CC._resumeAfterSuspend = !0), CC
        }
      };
      var PC = new aC,
        AC = function(CC) {
          CC.src && 0 !== CC.src.length ? this.init(CC) : console.error("An array of source files must be passed with any new Howl.")
        };
      AC.prototype = {
        init: function(CC) {
          var DC = this;
          return PC.ctx || kC(), DC._autoplay = CC.autoplay || !1, DC._format = "string" !== typeof CC.format ? CC.format : [CC.format], DC._html5 = CC.html5 || !1, DC._muted = CC.mute || !1, DC._loop = CC.loop || !1, DC._pool = CC.pool || 5, DC._preload = "boolean" !== typeof CC.preload && "metadata" !== CC.preload || CC.preload, DC._rate = CC.rate || 1, DC._sprite = CC.sprite || {}, DC._src = "string" !== typeof CC.src ? CC.src : [CC.src], DC._volume = void 0 !== CC.volume ? CC.volume : 1, DC._xhr = {
            method: CC.xhr && CC.xhr.method ? CC.xhr.method : "GET",
            headers: CC.xhr && CC.xhr.headers ? CC.xhr.headers : null,
            withCredentials: !(!CC.xhr || !CC.xhr.withCredentials) && CC.xhr.withCredentials
          }, DC._duration = 0, DC._state = "unloaded", DC._sounds = [], DC._endTimers = {}, DC._queue = [], DC._playLock = !1, DC._onend = CC.onend ? [{
            oc: CC.onend
          }] : [], DC._onfade = CC.onfade ? [{
            oc: CC.onfade
          }] : [], DC._onload = CC.onload ? [{
            oc: CC.onload
          }] : [], DC._onloaderror = CC.onloaderror ? [{
            oc: CC.onloaderror
          }] : [], DC._onplayerror = CC.onplayerror ? [{
            oc: CC.onplayerror
          }] : [], DC._onpause = CC.onpause ? [{
            oc: CC.onpause
          }] : [], DC._onplay = CC.onplay ? [{
            oc: CC.onplay
          }] : [], DC._onstop = CC.onstop ? [{
            oc: CC.onstop
          }] : [], DC._onmute = CC.onmute ? [{
            oc: CC.onmute
          }] : [], DC._onvolume = CC.onvolume ? [{
            oc: CC.onvolume
          }] : [], DC._onrate = CC.onrate ? [{
            oc: CC.onrate
          }] : [], DC._onseek = CC.onseek ? [{
            oc: CC.onseek
          }] : [], DC._onunlock = CC.onunlock ? [{
            oc: CC.onunlock
          }] : [], DC._onresume = [], DC._webAudio = PC.usingWebAudio && !DC._html5, "undefined" !== typeof PC.ctx && PC.ctx && PC.autoUnlock && PC._unlockAudio(), PC._howls.push(DC), DC._autoplay && DC._queue.push({
            event: "play",
            action: function() {
              DC.play()
            }
          }), DC._preload && "none" !== DC._preload && DC.load(), DC
        },
        load: function() {
          var CC = this,
            DC = null;
          if (PC.noAudio) CC._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof CC._src && (CC._src = [CC._src]);
            for (var lC = 0; lC < CC._src.length; lC++) {
              var oC, aC;
              if (CC._format && CC._format[lC]) oC = CC._format[lC];
              else {
                if ("string" !== typeof(aC = CC._src[lC])) {
                  CC._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(oC = /^data:audio\/([^;,]+);/i.exec(aC)) || (oC = /\.([^.]+)$/.exec(aC.split("?", 1)[0])), oC && (oC = oC[1].toLowerCase())
              }
              if (oC || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), oC && PC.codecs(oC)) {
                DC = CC._src[lC];
                break
              }
            }
            if (DC) return CC._src = DC, CC._state = "loading", "https:" === window.location.protocol && "http:" === DC.slice(0, 5) && (CC._html5 = !0, CC._webAudio = !1), new KC(CC), CC._webAudio && vC(CC), CC;
            CC._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(CC, DC) {
          var lC = this,
            oC = null;
          if ("number" === typeof CC) oC = CC, CC = null;
          else {
            if ("string" === typeof CC && "loaded" === lC._state && !lC._sprite[CC]) return null;
            if ("undefined" === typeof CC && (CC = "__default", !lC._playLock)) {
              for (var aC = 0, AC = 0; AC < lC._sounds.length; AC++) lC._sounds[AC].uc && !lC._sounds[AC]._ended && (aC++, oC = lC._sounds[AC]._id);
              1 === aC ? CC = null : oC = null
            }
          }
          var KC = oC ? lC._soundById(oC) : lC._inactiveSound();
          if (!KC) return null;
          if (oC && !CC && (CC = KC._sprite || "__default"), "loaded" !== lC._state) {
            KC._sprite = CC, KC._ended = !1;
            var LC = KC._id;
            return lC._queue.push({
              event: "play",
              action: function() {
                lC.play(LC)
              }
            }), LC
          }
          if (oC && !KC.uc) return DC || lC._loadQueue("play"), KC._id;
          lC._webAudio && PC._autoResume();
          var vC = Math.max(0, KC._seek > 0 ? KC._seek : lC._sprite[CC][0] / 1e3),
            bC = Math.max(0, (lC._sprite[CC][0] + lC._sprite[CC][1]) / 1e3 - vC),
            cC = 1e3 * bC / Math.abs(KC._rate),
            hC = lC._sprite[CC][0] / 1e3,
            kC = (lC._sprite[CC][0] + lC._sprite[CC][1]) / 1e3;
          KC._sprite = CC, KC._ended = !1;
          var QC = function() {
            KC.uc = !1, KC._seek = vC, KC._start = hC, KC._stop = kC, KC._loop = !(!KC._loop && !lC._sprite[CC][2])
          };
          if (!(vC >= kC)) {
            var rC = KC._node;
            if (lC._webAudio) {
              var yC = function() {
                lC._playLock = !1, QC(), lC._refreshBuffer(KC);
                var CC = KC._muted || lC._muted ? 0 : KC._volume;
                rC.gain.setValueAtTime(CC, PC.ctx.currentTime), KC._playStart = PC.ctx.currentTime, "undefined" === typeof rC.bufferSource.start ? KC._loop ? rC.bufferSource.noteGrainOn(0, vC, 86400) : rC.bufferSource.noteGrainOn(0, vC, bC) : KC._loop ? rC.bufferSource.start(0, vC, 86400) : rC.bufferSource.start(0, vC, bC), cC !== 1 / 0 && (lC._endTimers[KC._id] = setTimeout(lC._ended.bind(lC, KC), cC)), DC || setTimeout((function() {
                  lC._emit("play", KC._id), lC._loadQueue()
                }), 0)
              };
              "running" === PC.state && "interrupted" !== PC.ctx.state ? yC() : (lC._playLock = !0, lC.once("resume", yC), lC._clearTimer(KC._id))
            } else {
              var iC = function() {
                rC.currentTime = vC, rC.muted = KC._muted || lC._muted || PC._muted || rC.muted, rC.volume = KC._volume * PC.volume(), rC.playbackRate = KC._rate;
                try {
                  var oC = rC.play();
                  if (oC && "undefined" !== typeof Promise && (oC instanceof Promise || "function" === typeof oC.then) ? (lC._playLock = !0, QC(), oC.then((function() {
                      lC._playLock = !1, rC._unlocked = !0, DC ? lC._loadQueue() : lC._emit("play", KC._id)
                    })).catch((function() {
                      lC._playLock = !1, lC._emit("playerror", KC._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), KC._ended = !0, KC.uc = !0
                    }))) : DC || (lC._playLock = !1, QC(), lC._emit("play", KC._id)), rC.playbackRate = KC._rate, rC.paused) return void lC._emit("playerror", KC._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== CC || KC._loop ? lC._endTimers[KC._id] = setTimeout(lC._ended.bind(lC, KC), cC) : (lC._endTimers[KC._id] = function() {
                    lC._ended(KC), rC.removeEventListener("ended", lC._endTimers[KC._id], !1)
                  }, rC.addEventListener("ended", lC._endTimers[KC._id], !1))
                } catch (aC) {
                  lC._emit("playerror", KC._id, aC)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === rC.src && (rC.src = lC._src, rC.load());
              var XC = window && window.ejecta || !rC.readyState && PC._navigator.isCocoonJS;
              if (rC.readyState >= 3 || XC) iC();
              else {
                lC._playLock = !0, lC._state = "loading";
                var RC = function() {
                  lC._state = "loaded", iC(), rC.removeEventListener(PC._canPlayEvent, RC, !1)
                };
                rC.addEventListener(PC._canPlayEvent, RC, !1), lC._clearTimer(KC._id)
              }
            }
            return KC._id
          }
          lC._ended(KC)
        },
        pause: function(CC) {
          var DC = this;
          if ("loaded" !== DC._state || DC._playLock) return DC._queue.push({
            event: "pause",
            action: function() {
              DC.pause(CC)
            }
          }), DC;
          for (var lC = DC._getSoundIds(CC), oC = 0; oC < lC.length; oC++) {
            DC._clearTimer(lC[oC]);
            var aC = DC._soundById(lC[oC]);
            if (aC && !aC.uc && (aC._seek = DC.seek(lC[oC]), aC._rateSeek = 0, aC.uc = !0, DC._stopFade(lC[oC]), aC._node))
              if (DC._webAudio) {
                if (!aC._node.bufferSource) continue;
                "undefined" === typeof aC._node.bufferSource.stop ? aC._node.bufferSource.noteOff(0) : aC._node.bufferSource.stop(0), DC._cleanBuffer(aC._node)
              } else isNaN(aC._node.duration) && aC._node.duration !== 1 / 0 || aC._node.pause();
            arguments[1] || DC._emit("pause", aC ? aC._id : null)
          }
          return DC
        },
        stop: function(CC, DC) {
          var lC = this;
          if ("loaded" !== lC._state || lC._playLock) return lC._queue.push({
            event: "stop",
            action: function() {
              lC.stop(CC)
            }
          }), lC;
          for (var oC = lC._getSoundIds(CC), aC = 0; aC < oC.length; aC++) {
            lC._clearTimer(oC[aC]);
            var PC = lC._soundById(oC[aC]);
            PC && (PC._seek = PC._start || 0, PC._rateSeek = 0, PC.uc = !0, PC._ended = !0, lC._stopFade(oC[aC]), PC._node && (lC._webAudio ? PC._node.bufferSource && ("undefined" === typeof PC._node.bufferSource.stop ? PC._node.bufferSource.noteOff(0) : PC._node.bufferSource.stop(0), lC._cleanBuffer(PC._node)) : isNaN(PC._node.duration) && PC._node.duration !== 1 / 0 || (PC._node.currentTime = PC._start || 0, PC._node.pause(), PC._node.duration === 1 / 0 && lC._clearSound(PC._node))), DC || lC._emit("stop", PC._id))
          }
          return lC
        },
        mute: function(CC, DC) {
          var lC = this;
          if ("loaded" !== lC._state || lC._playLock) return lC._queue.push({
            event: "mute",
            action: function() {
              lC.mute(CC, DC)
            }
          }), lC;
          if ("undefined" === typeof DC) {
            if ("boolean" !== typeof CC) return lC._muted;
            lC._muted = CC
          }
          for (var oC = lC._getSoundIds(DC), aC = 0; aC < oC.length; aC++) {
            var AC = lC._soundById(oC[aC]);
            AC && (AC._muted = CC, AC._interval && lC._stopFade(AC._id), lC._webAudio && AC._node ? AC._node.gain.setValueAtTime(CC ? 0 : AC._volume, PC.ctx.currentTime) : AC._node && (AC._node.muted = !!PC._muted || CC), lC._emit("mute", AC._id))
          }
          return lC
        },
        volume: function() {
          var CC, DC, lC, oC = this,
            aC = arguments;
          if (0 === aC.length) return oC._volume;
          if (1 === aC.length || 2 === aC.length && "undefined" === typeof aC[1] ? oC._getSoundIds().indexOf(aC[0]) >= 0 ? DC = parseInt(aC[0], 10) : CC = parseFloat(aC[0]) : aC.length >= 2 && (CC = parseFloat(aC[0]), DC = parseInt(aC[1], 10)), !("undefined" !== typeof CC && CC >= 0 && CC <= 1)) return (lC = DC ? oC._soundById(DC) : oC._sounds[0]) ? lC._volume : 0;
          if ("loaded" !== oC._state || oC._playLock) return oC._queue.push({
            event: "volume",
            action: function() {
              oC.volume.apply(oC, aC)
            }
          }), oC;
          "undefined" === typeof DC && (oC._volume = CC), DC = oC._getSoundIds(DC);
          for (var AC = 0; AC < DC.length; AC++)(lC = oC._soundById(DC[AC])) && (lC._volume = CC, aC[2] || oC._stopFade(DC[AC]), oC._webAudio && lC._node && !lC._muted ? lC._node.gain.setValueAtTime(CC, PC.ctx.currentTime) : lC._node && !lC._muted && (lC._node.volume = CC * PC.volume()), oC._emit("volume", lC._id));
          return oC
        },
        fade: function(CC, DC, lC, oC) {
          var aC = this;
          if ("loaded" !== aC._state || aC._playLock) return aC._queue.push({
            event: "fade",
            action: function() {
              aC.fade(CC, DC, lC, oC)
            }
          }), aC;
          CC = Math.min(Math.max(0, parseFloat(CC)), 1), DC = Math.min(Math.max(0, parseFloat(DC)), 1), lC = parseFloat(lC), aC.volume(CC, oC);
          for (var AC = aC._getSoundIds(oC), KC = 0; KC < AC.length; KC++) {
            var LC = aC._soundById(AC[KC]);
            if (LC) {
              if (oC || aC._stopFade(AC[KC]), aC._webAudio && !LC._muted) {
                var vC = PC.ctx.currentTime,
                  bC = vC + lC / 1e3;
                LC._volume = CC, LC._node.gain.setValueAtTime(CC, vC), LC._node.gain.linearRampToValueAtTime(DC, bC)
              }
              aC._startFadeInterval(LC, CC, DC, lC, AC[KC], "undefined" === typeof oC)
            }
          }
          return aC
        },
        _startFadeInterval: function(CC, DC, lC, oC, aC, PC) {
          var AC = this,
            KC = DC,
            LC = lC - DC,
            vC = Math.abs(LC / .01),
            bC = Math.max(4, vC > 0 ? oC / vC : oC),
            cC = Date.now();
          CC._fadeTo = lC, CC._interval = setInterval((function() {
            var aC = (Date.now() - cC) / oC;
            cC = Date.now(), KC += LC * aC, KC = Math.round(100 * KC) / 100, KC = LC < 0 ? Math.max(lC, KC) : Math.min(lC, KC), AC._webAudio ? CC._volume = KC : AC.volume(KC, CC._id, !0), PC && (AC._volume = KC), (lC < DC && KC <= lC || lC > DC && KC >= lC) && (clearInterval(CC._interval), CC._interval = null, CC._fadeTo = null, AC.volume(lC, CC._id), AC._emit("fade", CC._id))
          }), bC)
        },
        _stopFade: function(CC) {
          var DC = this,
            lC = DC._soundById(CC);
          return lC && lC._interval && (DC._webAudio && lC._node.gain.cancelScheduledValues(PC.ctx.currentTime), clearInterval(lC._interval), lC._interval = null, DC.volume(lC._fadeTo, CC), lC._fadeTo = null, DC._emit("fade", CC)), DC
        },
        loop: function() {
          var CC, DC, lC, oC = this,
            aC = arguments;
          if (0 === aC.length) return oC._loop;
          if (1 === aC.length) {
            if ("boolean" !== typeof aC[0]) return !!(lC = oC._soundById(parseInt(aC[0], 10))) && lC._loop;
            CC = aC[0], oC._loop = CC
          } else 2 === aC.length && (CC = aC[0], DC = parseInt(aC[1], 10));
          for (var PC = oC._getSoundIds(DC), AC = 0; AC < PC.length; AC++)(lC = oC._soundById(PC[AC])) && (lC._loop = CC, oC._webAudio && lC._node && lC._node.bufferSource && (lC._node.bufferSource.loop = CC, CC && (lC._node.bufferSource.loopStart = lC._start || 0, lC._node.bufferSource.loopEnd = lC._stop, oC.playing(PC[AC]) && (oC.pause(PC[AC], !0), oC.play(PC[AC], !0)))));
          return oC
        },
        rate: function() {
          var CC, DC, lC, oC = this,
            aC = arguments;
          if (0 === aC.length) DC = oC._sounds[0]._id;
          else if (1 === aC.length) {
            oC._getSoundIds().indexOf(aC[0]) >= 0 ? DC = parseInt(aC[0], 10) : CC = parseFloat(aC[0])
          } else 2 === aC.length && (CC = parseFloat(aC[0]), DC = parseInt(aC[1], 10));
          if ("number" !== typeof CC) return (lC = oC._soundById(DC)) ? lC._rate : oC._rate;
          if ("loaded" !== oC._state || oC._playLock) return oC._queue.push({
            event: "rate",
            action: function() {
              oC.rate.apply(oC, aC)
            }
          }), oC;
          "undefined" === typeof DC && (oC._rate = CC), DC = oC._getSoundIds(DC);
          for (var AC = 0; AC < DC.length; AC++)
            if (lC = oC._soundById(DC[AC])) {
              oC.playing(DC[AC]) && (lC._rateSeek = oC.seek(DC[AC]), lC._playStart = oC._webAudio ? PC.ctx.currentTime : lC._playStart), lC._rate = CC, oC._webAudio && lC._node && lC._node.bufferSource ? lC._node.bufferSource.playbackRate.setValueAtTime(CC, PC.ctx.currentTime) : lC._node && (lC._node.playbackRate = CC);
              var KC = oC.seek(DC[AC]),
                LC = 1e3 * ((oC._sprite[lC._sprite][0] + oC._sprite[lC._sprite][1]) / 1e3 - KC) / Math.abs(lC._rate);
              !oC._endTimers[DC[AC]] && lC.uc || (oC._clearTimer(DC[AC]), oC._endTimers[DC[AC]] = setTimeout(oC._ended.bind(oC, lC), LC)), oC._emit("rate", lC._id)
            } return oC
        },
        seek: function() {
          var CC, DC, lC = this,
            oC = arguments;
          if (0 === oC.length) lC._sounds.length && (DC = lC._sounds[0]._id);
          else if (1 === oC.length) {
            lC._getSoundIds().indexOf(oC[0]) >= 0 ? DC = parseInt(oC[0], 10) : lC._sounds.length && (DC = lC._sounds[0]._id, CC = parseFloat(oC[0]))
          } else 2 === oC.length && (CC = parseFloat(oC[0]), DC = parseInt(oC[1], 10));
          if ("undefined" === typeof DC) return 0;
          if ("number" === typeof CC && ("loaded" !== lC._state || lC._playLock)) return lC._queue.push({
            event: "seek",
            action: function() {
              lC.seek.apply(lC, oC)
            }
          }), lC;
          var aC = lC._soundById(DC);
          if (aC) {
            if (!("number" === typeof CC && CC >= 0)) {
              if (lC._webAudio) {
                var AC = lC.playing(DC) ? PC.ctx.currentTime - aC._playStart : 0,
                  KC = aC._rateSeek ? aC._rateSeek - aC._seek : 0;
                return aC._seek + (KC + AC * Math.abs(aC._rate))
              }
              return aC._node.currentTime
            }
            var LC = lC.playing(DC);
            LC && lC.pause(DC, !0), aC._seek = CC, aC._ended = !1, lC._clearTimer(DC), lC._webAudio || !aC._node || isNaN(aC._node.duration) || (aC._node.currentTime = CC);
            var vC = function() {
              LC && lC.play(DC, !0), lC._emit("seek", DC)
            };
            if (LC && !lC._webAudio) {
              var bC = function() {
                lC._playLock ? setTimeout(bC, 0) : vC()
              };
              setTimeout(bC, 0)
            } else vC()
          }
          return lC
        },
        playing: function(CC) {
          var DC = this;
          if ("number" === typeof CC) {
            var lC = DC._soundById(CC);
            return !!lC && !lC.uc
          }
          for (var oC = 0; oC < DC._sounds.length; oC++)
            if (!DC._sounds[oC].uc) return !0;
          return !1
        },
        duration: function(CC) {
          var DC = this,
            lC = DC._duration,
            oC = DC._soundById(CC);
          return oC && (lC = DC._sprite[oC._sprite][1] / 1e3), lC
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var CC = this, DC = CC._sounds, lC = 0; lC < DC.length; lC++) DC[lC].uc || CC.stop(DC[lC]._id), CC._webAudio || (CC._clearSound(DC[lC]._node), DC[lC]._node.removeEventListener("error", DC[lC]._errorFn, !1), DC[lC]._node.removeEventListener(PC._canPlayEvent, DC[lC]._loadFn, !1), DC[lC]._node.removeEventListener("ended", DC[lC]._endFn, !1), PC._releaseHtml5Audio(DC[lC]._node)), delete DC[lC]._node, CC._clearTimer(DC[lC]._id);
          var oC = PC._howls.indexOf(CC);
          oC >= 0 && PC._howls.splice(oC, 1);
          var aC = !0;
          for (lC = 0; lC < PC._howls.length; lC++)
            if (PC._howls[lC]._src === CC._src || CC._src.indexOf(PC._howls[lC]._src) >= 0) {
              aC = !1;
              break
            } return LC && aC && delete LC[CC._src], PC.noAudio = !1, CC._state = "unloaded", CC._sounds = [], CC = null, null
        },
        on: function(CC, DC, lC, oC) {
          var aC = this["_on" + CC];
          return "function" === typeof DC && aC.push(oC ? {
            id: lC,
            oc: DC,
            once: oC
          } : {
            id: lC,
            oc: DC
          }), this
        },
        off: function(CC, DC, lC) {
          var oC = this,
            aC = oC["_on" + CC],
            PC = 0;
          if ("number" === typeof DC && (lC = DC, DC = null), DC || lC)
            for (PC = 0; PC < aC.length; PC++) {
              var AC = lC === aC[PC].id;
              if (DC === aC[PC].oc && AC || !DC && AC) {
                aC.splice(PC, 1);
                break
              }
            } else if (CC) oC["_on" + CC] = [];
            else {
              var KC = Object.keys(oC);
              for (PC = 0; PC < KC.length; PC++) 0 === KC[PC].indexOf("_on") && Array.isArray(oC[KC[PC]]) && (oC[KC[PC]] = [])
            } return oC
        },
        once: function(CC, DC, lC) {
          return this.on(CC, DC, lC, 1), this
        },
        _emit: function(CC, DC, lC) {
          for (var oC = this, aC = oC["_on" + CC], PC = aC.length - 1; PC >= 0; PC--) aC[PC].id && aC[PC].id !== DC && "load" !== CC || (setTimeout(function(CC) {
            CC.call(this, DC, lC)
          }.bind(oC, aC[PC].oc), 0), aC[PC].once && oC.off(CC, aC[PC].oc, aC[PC].id));
          return oC._loadQueue(CC), oC
        },
        _loadQueue: function(CC) {
          var DC = this;
          if (DC._queue.length > 0) {
            var lC = DC._queue[0];
            lC.event === CC && (DC._queue.shift(), DC._loadQueue()), CC || lC.action()
          }
          return DC
        },
        _ended: function(CC) {
          var DC = this,
            lC = CC._sprite;
          if (!DC._webAudio && CC._node && !CC._node.paused && !CC._node.ended && CC._node.currentTime < CC._stop) return setTimeout(DC._ended.bind(DC, CC), 100), DC;
          var oC = !(!CC._loop && !DC._sprite[lC][2]);
          if (DC._emit("end", CC._id), !DC._webAudio && oC && DC.stop(CC._id, !0).play(CC._id), DC._webAudio && oC) {
            DC._emit("play", CC._id), CC._seek = CC._start || 0, CC._rateSeek = 0, CC._playStart = PC.ctx.currentTime;
            var aC = 1e3 * (CC._stop - CC._start) / Math.abs(CC._rate);
            DC._endTimers[CC._id] = setTimeout(DC._ended.bind(DC, CC), aC)
          }
          return DC._webAudio && !oC && (CC.uc = !0, CC._ended = !0, CC._seek = CC._start || 0, CC._rateSeek = 0, DC._clearTimer(CC._id), DC._cleanBuffer(CC._node), PC._autoSuspend()), DC._webAudio || oC || DC.stop(CC._id, !0), DC
        },
        _clearTimer: function(CC) {
          var DC = this;
          if (DC._endTimers[CC]) {
            if ("function" !== typeof DC._endTimers[CC]) clearTimeout(DC._endTimers[CC]);
            else {
              var lC = DC._soundById(CC);
              lC && lC._node && lC._node.removeEventListener("ended", DC._endTimers[CC], !1)
            }
            delete DC._endTimers[CC]
          }
          return DC
        },
        _soundById: function(CC) {
          for (var DC = this, lC = 0; lC < DC._sounds.length; lC++)
            if (CC === DC._sounds[lC]._id) return DC._sounds[lC];
          return null
        },
        _inactiveSound: function() {
          var CC = this;
          CC._drain();
          for (var DC = 0; DC < CC._sounds.length; DC++)
            if (CC._sounds[DC]._ended) return CC._sounds[DC].reset();
          return new KC(CC)
        },
        _drain: function() {
          var CC = this,
            DC = CC._pool,
            lC = 0,
            oC = 0;
          if (!(CC._sounds.length < DC)) {
            for (oC = 0; oC < CC._sounds.length; oC++) CC._sounds[oC]._ended && lC++;
            for (oC = CC._sounds.length - 1; oC >= 0; oC--) {
              if (lC <= DC) return;
              CC._sounds[oC]._ended && (CC._webAudio && CC._sounds[oC]._node && CC._sounds[oC]._node.disconnect(0), CC._sounds.splice(oC, 1), lC--)
            }
          }
        },
        _getSoundIds: function(CC) {
          if ("undefined" === typeof CC) {
            for (var DC = [], lC = 0; lC < this._sounds.length; lC++) DC.push(this._sounds[lC]._id);
            return DC
          }
          return [CC]
        },
        _refreshBuffer: function(CC) {
          return CC._node.bufferSource = PC.ctx.createBufferSource(), CC._node.bufferSource.buffer = LC[this._src], CC._panner ? CC._node.bufferSource.connect(CC._panner) : CC._node.bufferSource.connect(CC._node), CC._node.bufferSource.loop = CC._loop, CC._loop && (CC._node.bufferSource.loopStart = CC._start || 0, CC._node.bufferSource.loopEnd = CC._stop || 0), CC._node.bufferSource.playbackRate.setValueAtTime(CC._rate, PC.ctx.currentTime), this
        },
        _cleanBuffer: function(CC) {
          var DC = PC._navigator && PC._navigator.vendor.indexOf("Apple") >= 0;
          if (PC._scratchBuffer && CC.bufferSource && (CC.bufferSource.onended = null, CC.bufferSource.disconnect(0), DC)) try {
            CC.bufferSource.buffer = PC._scratchBuffer
          } catch (lC) {}
          return CC.bufferSource = null, this
        },
        _clearSound: function(CC) {
          /MSIE |Trident\//.test(PC._navigator && PC._navigator.userAgent) || (CC.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var KC = function(CC) {
        this._parent = CC, this.init()
      };
      KC.prototype = {
        init: function() {
          var CC = this,
            DC = CC._parent;
          return CC._muted = DC._muted, CC._loop = DC._loop, CC._volume = DC._volume, CC._rate = DC._rate, CC._seek = 0, CC.uc = !0, CC._ended = !0, CC._sprite = "__default", CC._id = ++PC._counter, DC._sounds.push(CC), CC.create(), CC
        },
        create: function() {
          var CC = this,
            DC = CC._parent,
            lC = PC._muted || CC._muted || CC._parent._muted ? 0 : CC._volume;
          return DC._webAudio ? (CC._node = "undefined" === typeof PC.ctx.createGain ? PC.ctx.createGainNode() : PC.ctx.createGain(), CC._node.gain.setValueAtTime(lC, PC.ctx.currentTime), CC._node.paused = !0, CC._node.connect(PC.masterGain)) : PC.noAudio || (CC._node = PC._obtainHtml5Audio(), CC._errorFn = CC._errorListener.bind(CC), CC._node.addEventListener("error", CC._errorFn, !1), CC._loadFn = CC._loadListener.bind(CC), CC._node.addEventListener(PC._canPlayEvent, CC._loadFn, !1), CC._endFn = CC._endListener.bind(CC), CC._node.addEventListener("ended", CC._endFn, !1), CC._node.src = DC._src, CC._node.preload = !0 === DC._preload ? "auto" : DC._preload, CC._node.volume = lC * PC.volume(), CC._node.load()), CC
        },
        reset: function() {
          var CC = this,
            DC = CC._parent;
          return CC._muted = DC._muted, CC._loop = DC._loop, CC._volume = DC._volume, CC._rate = DC._rate, CC._seek = 0, CC._rateSeek = 0, CC.uc = !0, CC._ended = !0, CC._sprite = "__default", CC._id = ++PC._counter, CC
        },
        _errorListener: function() {
          var CC = this;
          CC._parent._emit("loaderror", CC._id, CC._node.error ? CC._node.error.code : 0), CC._node.removeEventListener("error", CC._errorFn, !1)
        },
        _loadListener: function() {
          var CC = this,
            DC = CC._parent;
          DC._duration = Math.ceil(10 * CC._node.duration) / 10, 0 === Object.keys(DC._sprite).length && (DC._sprite = {
            __default: [0, 1e3 * DC._duration]
          }), "loaded" !== DC._state && (DC._state = "loaded", DC._emit("load"), DC._loadQueue()), CC._node.removeEventListener(PC._canPlayEvent, CC._loadFn, !1)
        },
        _endListener: function() {
          var CC = this,
            DC = CC._parent;
          DC._duration === 1 / 0 && (DC._duration = Math.ceil(10 * CC._node.duration) / 10, DC._sprite.__default[1] === 1 / 0 && (DC._sprite.__default[1] = 1e3 * DC._duration), DC._ended(CC)), CC._node.removeEventListener("ended", CC._endFn, !1)
        }
      };
      var LC = {},
        vC = function(CC) {
          var DC = CC._src;
          if (LC[DC]) return CC._duration = LC[DC].duration, void hC(CC);
          if (/^data:[^;]+;base64,/.test(DC)) {
            for (var lC = atob(DC.split(",")[1]), oC = new Uint8Array(lC.length), aC = 0; aC < lC.length; ++aC) oC[aC] = lC.charCodeAt(aC);
            cC(oC.buffer, CC)
          } else {
            var PC = new XMLHttpRequest;
            PC.open(CC._xhr.method, DC, !0), PC.withCredentials = CC._xhr.withCredentials, PC.responseType = "arraybuffer", CC._xhr.headers && Object.keys(CC._xhr.headers).forEach((function(DC) {
              PC.setRequestHeader(DC, CC._xhr.headers[DC])
            })), PC.onload = function() {
              var DC = (PC.status + "")[0];
              "0" === DC || "2" === DC || "3" === DC ? cC(PC.response, CC) : CC._emit("loaderror", null, "Failed loading audio file with status: " + PC.status + ".")
            }, PC.onerror = function() {
              CC._webAudio && (CC._html5 = !0, CC._webAudio = !1, CC._sounds = [], delete LC[DC], CC.load())
            }, bC(PC)
          }
        },
        bC = function(CC) {
          try {
            CC.send()
          } catch (DC) {
            CC.onerror()
          }
        },
        cC = function(CC, DC) {
          var lC = function() {
              DC._emit("loaderror", null, "Decoding audio data failed.")
            },
            oC = function(CC) {
              CC && DC._sounds.length > 0 ? (LC[DC._src] = CC, hC(DC, CC)) : lC()
            };
          "undefined" !== typeof Promise && 1 === PC.ctx.decodeAudioData.length ? PC.ctx.decodeAudioData(CC).then(oC).catch(lC) : PC.ctx.decodeAudioData(CC, oC, lC)
        },
        hC = function(CC, DC) {
          DC && !CC._duration && (CC._duration = DC.duration), 0 === Object.keys(CC._sprite).length && (CC._sprite = {
            __default: [0, 1e3 * CC._duration]
          }), "loaded" !== CC._state && (CC._state = "loaded", CC._emit("load"), CC._loadQueue())
        },
        kC = function() {
          if (PC.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? PC.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? PC.ctx = new webkitAudioContext : PC.usingWebAudio = !1
            } catch (aC) {
              PC.usingWebAudio = !1
            }
            PC.ctx || (PC.usingWebAudio = !1);
            var CC = /iP(hone|od|ad)/.test(PC._navigator && PC._navigator.platform),
              DC = PC._navigator && PC._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              lC = DC ? parseInt(DC[1], 10) : null;
            if (CC && lC && lC < 9) {
              var oC = /safari/.test(PC._navigator && PC._navigator.userAgent.toLowerCase());
              PC._navigator && !oC && (PC.usingWebAudio = !1)
            }
            PC.usingWebAudio && (PC.masterGain = "undefined" === typeof PC.ctx.createGain ? PC.ctx.createGainNode() : PC.ctx.createGain(), PC.masterGain.gain.setValueAtTime(PC._muted ? 0 : PC._volume, PC.ctx.currentTime), PC.masterGain.connect(PC.ctx.destination)), PC._setup()
          }
        };
      void 0 === (oC = function() {
        return {
          Howler: PC,
          Howl: AC
        }
      }.apply(DC, [])) || (CC.exports = oC), DC.Howler = PC, DC.Howl = AC, "undefined" !== typeof lC.g ? (lC.g.HowlerGlobal = aC, lC.g.Howler = PC, lC.g.Howl = AC, lC.g.Sound = KC) : "undefined" !== typeof window && (window.HowlerGlobal = aC, window.Howler = PC, window.Howl = AC, window.Sound = KC)
    }(),
    function() {
      var CC;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(CC) {
        var DC = this;
        if (!DC.ctx || !DC.ctx.listener) return DC;
        for (var lC = DC._howls.length - 1; lC >= 0; lC--) DC._howls[lC].stereo(CC);
        return DC
      }, HowlerGlobal.prototype.pos = function(CC, DC, lC) {
        var oC = this;
        return oC.ctx && oC.ctx.listener ? (DC = "number" !== typeof DC ? oC._pos[1] : DC, lC = "number" !== typeof lC ? oC._pos[2] : lC, "number" !== typeof CC ? oC._pos : (oC._pos = [CC, DC, lC], "undefined" !== typeof oC.ctx.listener.positionX ? (oC.ctx.listener.positionX.setTargetAtTime(oC._pos[0], Howler.ctx.currentTime, .1), oC.ctx.listener.positionY.setTargetAtTime(oC._pos[1], Howler.ctx.currentTime, .1), oC.ctx.listener.positionZ.setTargetAtTime(oC._pos[2], Howler.ctx.currentTime, .1)) : oC.ctx.listener.setPosition(oC._pos[0], oC._pos[1], oC._pos[2]), oC)) : oC
      }, HowlerGlobal.prototype.orientation = function(CC, DC, lC, oC, aC, PC) {
        var AC = this;
        if (!AC.ctx || !AC.ctx.listener) return AC;
        var KC = AC._orientation;
        return DC = "number" !== typeof DC ? KC[1] : DC, lC = "number" !== typeof lC ? KC[2] : lC, oC = "number" !== typeof oC ? KC[3] : oC, aC = "number" !== typeof aC ? KC[4] : aC, PC = "number" !== typeof PC ? KC[5] : PC, "number" !== typeof CC ? KC : (AC._orientation = [CC, DC, lC, oC, aC, PC], "undefined" !== typeof AC.ctx.listener.forwardX ? (AC.ctx.listener.forwardX.setTargetAtTime(CC, Howler.ctx.currentTime, .1), AC.ctx.listener.forwardY.setTargetAtTime(DC, Howler.ctx.currentTime, .1), AC.ctx.listener.forwardZ.setTargetAtTime(lC, Howler.ctx.currentTime, .1), AC.ctx.listener.upX.setTargetAtTime(oC, Howler.ctx.currentTime, .1), AC.ctx.listener.upY.setTargetAtTime(aC, Howler.ctx.currentTime, .1), AC.ctx.listener.upZ.setTargetAtTime(PC, Howler.ctx.currentTime, .1)) : AC.ctx.listener.setOrientation(CC, DC, lC, oC, aC, PC), AC)
      }, Howl.prototype.init = (CC = Howl.prototype.init, function(DC) {
        var lC = this;
        return lC._orientation = DC.orientation || [1, 0, 0], lC._stereo = DC.stereo || null, lC._pos = DC.pos || null, lC._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof DC.coneInnerAngle ? DC.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof DC.coneOuterAngle ? DC.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof DC.coneOuterGain ? DC.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof DC.distanceModel ? DC.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof DC.maxDistance ? DC.maxDistance : 1e4,
          panningModel: "undefined" !== typeof DC.panningModel ? DC.panningModel : "HRTF",
          refDistance: "undefined" !== typeof DC.refDistance ? DC.refDistance : 1,
          rolloffFactor: "undefined" !== typeof DC.rolloffFactor ? DC.rolloffFactor : 1
        }, lC._onstereo = DC.onstereo ? [{
          oc: DC.onstereo
        }] : [], lC._onpos = DC.onpos ? [{
          oc: DC.onpos
        }] : [], lC._onorientation = DC.onorientation ? [{
          oc: DC.onorientation
        }] : [], CC.call(this, DC)
      }), Howl.prototype.stereo = function(CC, lC) {
        var oC = this;
        if (!oC._webAudio) return oC;
        if ("loaded" !== oC._state) return oC._queue.push({
          event: "stereo",
          action: function() {
            oC.stereo(CC, lC)
          }
        }), oC;
        var aC = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof lC) {
          if ("number" !== typeof CC) return oC._stereo;
          oC._stereo = CC, oC._pos = [CC, 0, 0]
        }
        for (var PC = oC._getSoundIds(lC), AC = 0; AC < PC.length; AC++) {
          var KC = oC._soundById(PC[AC]);
          if (KC) {
            if ("number" !== typeof CC) return KC._stereo;
            KC._stereo = CC, KC._pos = [CC, 0, 0], KC._node && (KC._pannerAttr.panningModel = "equalpower", KC._panner && KC._panner.pan || DC(KC, aC), "spatial" === aC ? "undefined" !== typeof KC._panner.positionX ? (KC._panner.positionX.setValueAtTime(CC, Howler.ctx.currentTime), KC._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), KC._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : KC._panner.setPosition(CC, 0, 0) : KC._panner.pan.setValueAtTime(CC, Howler.ctx.currentTime)), oC._emit("stereo", KC._id)
          }
        }
        return oC
      }, Howl.prototype.pos = function(CC, lC, oC, aC) {
        var PC = this;
        if (!PC._webAudio) return PC;
        if ("loaded" !== PC._state) return PC._queue.push({
          event: "pos",
          action: function() {
            PC.pos(CC, lC, oC, aC)
          }
        }), PC;
        if (lC = "number" !== typeof lC ? 0 : lC, oC = "number" !== typeof oC ? -.5 : oC, "undefined" === typeof aC) {
          if ("number" !== typeof CC) return PC._pos;
          PC._pos = [CC, lC, oC]
        }
        for (var AC = PC._getSoundIds(aC), KC = 0; KC < AC.length; KC++) {
          var LC = PC._soundById(AC[KC]);
          if (LC) {
            if ("number" !== typeof CC) return LC._pos;
            LC._pos = [CC, lC, oC], LC._node && (LC._panner && !LC._panner.pan || DC(LC, "spatial"), "undefined" !== typeof LC._panner.positionX ? (LC._panner.positionX.setValueAtTime(CC, Howler.ctx.currentTime), LC._panner.positionY.setValueAtTime(lC, Howler.ctx.currentTime), LC._panner.positionZ.setValueAtTime(oC, Howler.ctx.currentTime)) : LC._panner.setPosition(CC, lC, oC)), PC._emit("pos", LC._id)
          }
        }
        return PC
      }, Howl.prototype.orientation = function(CC, lC, oC, aC) {
        var PC = this;
        if (!PC._webAudio) return PC;
        if ("loaded" !== PC._state) return PC._queue.push({
          event: "orientation",
          action: function() {
            PC.orientation(CC, lC, oC, aC)
          }
        }), PC;
        if (lC = "number" !== typeof lC ? PC._orientation[1] : lC, oC = "number" !== typeof oC ? PC._orientation[2] : oC, "undefined" === typeof aC) {
          if ("number" !== typeof CC) return PC._orientation;
          PC._orientation = [CC, lC, oC]
        }
        for (var AC = PC._getSoundIds(aC), KC = 0; KC < AC.length; KC++) {
          var LC = PC._soundById(AC[KC]);
          if (LC) {
            if ("number" !== typeof CC) return LC._orientation;
            LC._orientation = [CC, lC, oC], LC._node && (LC._panner || (LC._pos || (LC._pos = PC._pos || [0, 0, -.5]), DC(LC, "spatial")), "undefined" !== typeof LC._panner.orientationX ? (LC._panner.orientationX.setValueAtTime(CC, Howler.ctx.currentTime), LC._panner.orientationY.setValueAtTime(lC, Howler.ctx.currentTime), LC._panner.orientationZ.setValueAtTime(oC, Howler.ctx.currentTime)) : LC._panner.setOrientation(CC, lC, oC)), PC._emit("orientation", LC._id)
          }
        }
        return PC
      }, Howl.prototype.pannerAttr = function() {
        var CC, lC, oC, aC = this,
          PC = arguments;
        if (!aC._webAudio) return aC;
        if (0 === PC.length) return aC._pannerAttr;
        if (1 === PC.length) {
          if ("object" !== typeof PC[0]) return (oC = aC._soundById(parseInt(PC[0], 10))) ? oC._pannerAttr : aC._pannerAttr;
          CC = PC[0], "undefined" === typeof lC && (CC.pannerAttr || (CC.pannerAttr = {
            coneInnerAngle: CC.coneInnerAngle,
            coneOuterAngle: CC.coneOuterAngle,
            coneOuterGain: CC.coneOuterGain,
            distanceModel: CC.distanceModel,
            maxDistance: CC.maxDistance,
            refDistance: CC.refDistance,
            rolloffFactor: CC.rolloffFactor,
            panningModel: CC.panningModel
          }), aC._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof CC.pannerAttr.coneInnerAngle ? CC.pannerAttr.coneInnerAngle : aC._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof CC.pannerAttr.coneOuterAngle ? CC.pannerAttr.coneOuterAngle : aC._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof CC.pannerAttr.coneOuterGain ? CC.pannerAttr.coneOuterGain : aC._coneOuterGain,
            distanceModel: "undefined" !== typeof CC.pannerAttr.distanceModel ? CC.pannerAttr.distanceModel : aC._distanceModel,
            maxDistance: "undefined" !== typeof CC.pannerAttr.maxDistance ? CC.pannerAttr.maxDistance : aC._maxDistance,
            refDistance: "undefined" !== typeof CC.pannerAttr.refDistance ? CC.pannerAttr.refDistance : aC._refDistance,
            rolloffFactor: "undefined" !== typeof CC.pannerAttr.rolloffFactor ? CC.pannerAttr.rolloffFactor : aC._rolloffFactor,
            panningModel: "undefined" !== typeof CC.pannerAttr.panningModel ? CC.pannerAttr.panningModel : aC._panningModel
          })
        } else 2 === PC.length && (CC = PC[0], lC = parseInt(PC[1], 10));
        for (var AC = aC._getSoundIds(lC), KC = 0; KC < AC.length; KC++)
          if (oC = aC._soundById(AC[KC])) {
            var LC = oC._pannerAttr;
            LC = {
              coneInnerAngle: "undefined" !== typeof CC.coneInnerAngle ? CC.coneInnerAngle : LC.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof CC.coneOuterAngle ? CC.coneOuterAngle : LC.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof CC.coneOuterGain ? CC.coneOuterGain : LC.coneOuterGain,
              distanceModel: "undefined" !== typeof CC.distanceModel ? CC.distanceModel : LC.distanceModel,
              maxDistance: "undefined" !== typeof CC.maxDistance ? CC.maxDistance : LC.maxDistance,
              refDistance: "undefined" !== typeof CC.refDistance ? CC.refDistance : LC.refDistance,
              rolloffFactor: "undefined" !== typeof CC.rolloffFactor ? CC.rolloffFactor : LC.rolloffFactor,
              panningModel: "undefined" !== typeof CC.panningModel ? CC.panningModel : LC.panningModel
            };
            var vC = oC._panner;
            vC ? (vC.coneInnerAngle = LC.coneInnerAngle, vC.coneOuterAngle = LC.coneOuterAngle, vC.coneOuterGain = LC.coneOuterGain, vC.distanceModel = LC.distanceModel, vC.maxDistance = LC.maxDistance, vC.refDistance = LC.refDistance, vC.rolloffFactor = LC.rolloffFactor, vC.panningModel = LC.panningModel) : (oC._pos || (oC._pos = aC._pos || [0, 0, -.5]), DC(oC, "spatial"))
          } return aC
      }, Sound.prototype.init = function(CC) {
        return function() {
          var DC = this,
            lC = DC._parent;
          DC._orientation = lC._orientation, DC._stereo = lC._stereo, DC._pos = lC._pos, DC._pannerAttr = lC._pannerAttr, CC.call(this), DC._stereo ? lC.stereo(DC._stereo) : DC._pos && lC.pos(DC._pos[0], DC._pos[1], DC._pos[2], DC._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(CC) {
        return function() {
          var DC = this,
            lC = DC._parent;
          return DC._orientation = lC._orientation, DC._stereo = lC._stereo, DC._pos = lC._pos, DC._pannerAttr = lC._pannerAttr, DC._stereo ? lC.stereo(DC._stereo) : DC._pos ? lC.pos(DC._pos[0], DC._pos[1], DC._pos[2], DC._id) : DC._panner && (DC._panner.disconnect(0), DC._panner = void 0, lC._refreshBuffer(DC)), CC.call(this)
        }
      }(Sound.prototype.reset);
      var DC = function(CC, DC) {
        "spatial" === (DC = DC || "spatial") ? (CC._panner = Howler.ctx.createPanner(), CC._panner.coneInnerAngle = CC._pannerAttr.coneInnerAngle, CC._panner.coneOuterAngle = CC._pannerAttr.coneOuterAngle, CC._panner.coneOuterGain = CC._pannerAttr.coneOuterGain, CC._panner.distanceModel = CC._pannerAttr.distanceModel, CC._panner.maxDistance = CC._pannerAttr.maxDistance, CC._panner.refDistance = CC._pannerAttr.refDistance, CC._panner.rolloffFactor = CC._pannerAttr.rolloffFactor, CC._panner.panningModel = CC._pannerAttr.panningModel, "undefined" !== typeof CC._panner.positionX ? (CC._panner.positionX.setValueAtTime(CC._pos[0], Howler.ctx.currentTime), CC._panner.positionY.setValueAtTime(CC._pos[1], Howler.ctx.currentTime), CC._panner.positionZ.setValueAtTime(CC._pos[2], Howler.ctx.currentTime)) : CC._panner.setPosition(CC._pos[0], CC._pos[1], CC._pos[2]), "undefined" !== typeof CC._panner.orientationX ? (CC._panner.orientationX.setValueAtTime(CC._orientation[0], Howler.ctx.currentTime), CC._panner.orientationY.setValueAtTime(CC._orientation[1], Howler.ctx.currentTime), CC._panner.orientationZ.setValueAtTime(CC._orientation[2], Howler.ctx.currentTime)) : CC._panner.setOrientation(CC._orientation[0], CC._orientation[1], CC._orientation[2])) : (CC._panner = Howler.ctx.createStereoPanner(), CC._panner.pan.setValueAtTime(CC._stereo, Howler.ctx.currentTime)), CC._panner.connect(CC._node), CC.uc || CC._parent.pause(CC._id, !0).play(CC._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);