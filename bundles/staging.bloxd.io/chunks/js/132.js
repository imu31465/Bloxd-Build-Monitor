/*! For license information please see v5qzeo.132.f3762e6b.chunk.js.LICENSE.txt */
export const id = 132;
export const ids = [132];
export const modules = {
  7550: (YY, QY, bY) => {
    var lY;
    ! function() {
      var HY = function() {
        this.init()
      };
      HY.prototype = {
        init: function() {
          var YY = this || vY;
          return YY._counter = 1e3, YY._html5AudioPool = [], YY.html5PoolSize = 10, YY._codecs = {}, YY._howls = [], YY._muted = !1, YY._volume = 1, YY._canPlayEvent = "canplaythrough", YY._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, YY.masterGain = null, YY.noAudio = !1, YY.usingWebAudio = !0, YY.autoSuspend = !0, YY.ctx = null, YY.autoUnlock = !0, YY._setup(), YY
        },
        volume: function(YY) {
          var QY = this || vY;
          if (YY = parseFloat(YY), QY.ctx || CY(), "undefined" !== typeof YY && YY >= 0 && YY <= 1) {
            if (QY._volume = YY, QY._muted) return QY;
            QY.usingWebAudio && QY.masterGain.gain.setValueAtTime(YY, vY.ctx.currentTime);
            for (var bY = 0; bY < QY._howls.length; bY++)
              if (!QY._howls[bY]._webAudio)
                for (var lY = QY._howls[bY]._getSoundIds(), HY = 0; HY < lY.length; HY++) {
                  var qY = QY._howls[bY]._soundById(lY[HY]);
                  qY && qY._node && (qY._node.volume = qY._volume * YY)
                }
            return QY
          }
          return QY._volume
        },
        mute: function(YY) {
          var QY = this || vY;
          QY.ctx || CY(), QY._muted = YY, QY.usingWebAudio && QY.masterGain.gain.setValueAtTime(YY ? 0 : QY._volume, vY.ctx.currentTime);
          for (var bY = 0; bY < QY._howls.length; bY++)
            if (!QY._howls[bY]._webAudio)
              for (var lY = QY._howls[bY]._getSoundIds(), HY = 0; HY < lY.length; HY++) {
                var qY = QY._howls[bY]._soundById(lY[HY]);
                qY && qY._node && (qY._node.muted = !!YY || qY._muted)
              }
          return QY
        },
        stop: function() {
          for (var YY = this || vY, QY = 0; QY < YY._howls.length; QY++) YY._howls[QY].stop();
          return YY
        },
        unload: function() {
          for (var YY = this || vY, QY = YY._howls.length - 1; QY >= 0; QY--) YY._howls[QY].unload();
          return YY.usingWebAudio && YY.ctx && "undefined" !== typeof YY.ctx.close && (YY.ctx.close(), YY.ctx = null, CY()), YY
        },
        codecs: function(YY) {
          return (this || vY)._codecs[YY.replace(/^x-/, "")]
        },
        _setup: function() {
          var YY = this || vY;
          if (YY.state = YY.ctx && YY.ctx.state || "suspended", YY._autoSuspend(), !YY.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (YY._canPlayEvent = "canplay")
            } catch (QY) {
              YY.noAudio = !0
            } else YY.noAudio = !0;
          try {
            (new Audio).muted && (YY.noAudio = !0)
          } catch (QY) {}
          return YY.noAudio || YY._setupCodecs(), YY
        },
        _setupCodecs: function() {
          var YY = this || vY,
            QY = null;
          try {
            QY = "undefined" !== typeof Audio ? new Audio : null
          } catch (pY) {
            return YY
          }
          if (!QY || "function" !== typeof QY.canPlayType) return YY;
          var bY = QY.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            lY = YY._navigator ? YY._navigator.userAgent : "",
            HY = lY.match(/OPR\/([0-6].)/g),
            qY = HY && parseInt(HY[0].split("/")[1], 10) < 33,
            BY = -1 !== lY.indexOf("Safari") && -1 === lY.indexOf("Chrome"),
            VY = lY.match(/Version\/(.*?) /),
            yY = BY && VY && parseInt(VY[1], 10) < 15;
          return YY._codecs = {
            mp3: !(qY || !bY && !QY.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!bY,
            opus: !!QY.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!QY.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!QY.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(QY.canPlayType('audio/wav; codecs="1"') || QY.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!QY.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!QY.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(QY.canPlayType("audio/x-m4a;") || QY.canPlayType("audio/m4a;") || QY.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(QY.canPlayType("audio/x-m4b;") || QY.canPlayType("audio/m4b;") || QY.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(QY.canPlayType("audio/x-mp4;") || QY.canPlayType("audio/mp4;") || QY.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(yY || !QY.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(yY || !QY.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!QY.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(QY.canPlayType("audio/x-flac;") || QY.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, YY
        },
        _unlockAudio: function() {
          var YY = this || vY;
          if (!YY._audioUnlocked && YY.ctx) {
            YY._audioUnlocked = !1, YY.autoUnlock = !1, YY._mobileUnloaded || 44100 === YY.ctx.sampleRate || (YY._mobileUnloaded = !0, YY.unload()), YY._scratchBuffer = YY.ctx.createBuffer(1, 1, 22050);
            var QY = function(bY) {
              for (; YY._html5AudioPool.length < YY.html5PoolSize;) try {
                var lY = new Audio;
                lY._unlocked = !0, YY._releaseHtml5Audio(lY)
              } catch (bY) {
                YY.noAudio = !0;
                break
              }
              for (var HY = 0; HY < YY._howls.length; HY++)
                if (!YY._howls[HY]._webAudio)
                  for (var vY = YY._howls[HY]._getSoundIds(), qY = 0; qY < vY.length; qY++) {
                    var BY = YY._howls[HY]._soundById(vY[qY]);
                    BY && BY._node && !BY._node._unlocked && (BY._node._unlocked = !0, BY._node.load())
                  }
              YY._autoResume();
              var VY = YY.ctx.createBufferSource();
              VY.buffer = YY._scratchBuffer, VY.connect(YY.ctx.destination), "undefined" === typeof VY.start ? VY.noteOn(0) : VY.start(0), "function" === typeof YY.ctx.resume && YY.ctx.resume(), VY.onended = function() {
                VY.disconnect(0), YY._audioUnlocked = !0, document.removeEventListener("touchstart", QY, !0), document.removeEventListener("touchend", QY, !0), document.removeEventListener("click", QY, !0), document.removeEventListener("keydown", QY, !0);
                for (var bY = 0; bY < YY._howls.length; bY++) YY._howls[bY]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", QY, !0), document.addEventListener("touchend", QY, !0), document.addEventListener("click", QY, !0), document.addEventListener("keydown", QY, !0), YY
          }
        },
        _obtainHtml5Audio: function() {
          var YY = this || vY;
          if (YY._html5AudioPool.length) return YY._html5AudioPool.pop();
          var QY = (new Audio).play();
          return QY && "undefined" !== typeof Promise && (QY instanceof Promise || "function" === typeof QY.then) && QY.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(YY) {
          var QY = this || vY;
          return YY._unlocked && QY._html5AudioPool.push(YY), QY
        },
        _autoSuspend: function() {
          var YY = this;
          if (YY.autoSuspend && YY.ctx && "undefined" !== typeof YY.ctx.suspend && vY.usingWebAudio) {
            for (var QY = 0; QY < YY._howls.length; QY++)
              if (YY._howls[QY]._webAudio)
                for (var bY = 0; bY < YY._howls[QY]._sounds.length; bY++)
                  if (!YY._howls[QY]._sounds[bY].GZ) return YY;
            return YY._suspendTimer && clearTimeout(YY._suspendTimer), YY._suspendTimer = setTimeout((function() {
              if (YY.autoSuspend) {
                YY._suspendTimer = null, YY.state = "suspending";
                var QY = function() {
                  YY.state = "suspended", YY._resumeAfterSuspend && (delete YY._resumeAfterSuspend, YY._autoResume())
                };
                YY.ctx.suspend().then(QY, QY)
              }
            }), 3e4), YY
          }
        },
        _autoResume: function() {
          var YY = this;
          if (YY.ctx && "undefined" !== typeof YY.ctx.resume && vY.usingWebAudio) return "running" === YY.state && "interrupted" !== YY.ctx.state && YY._suspendTimer ? (clearTimeout(YY._suspendTimer), YY._suspendTimer = null) : "suspended" === YY.state || "running" === YY.state && "interrupted" === YY.ctx.state ? (YY.ctx.resume().then((function() {
            YY.state = "running";
            for (var QY = 0; QY < YY._howls.length; QY++) YY._howls[QY]._emit("resume")
          })), YY._suspendTimer && (clearTimeout(YY._suspendTimer), YY._suspendTimer = null)) : "suspending" === YY.state && (YY._resumeAfterSuspend = !0), YY
        }
      };
      var vY = new HY,
        qY = function(YY) {
          YY.src && 0 !== YY.src.length ? this.init(YY) : console.error("An array of source files must be passed with any new Howl.")
        };
      qY.prototype = {
        init: function(YY) {
          var QY = this;
          return vY.ctx || CY(), QY._autoplay = YY.autoplay || !1, QY._format = "string" !== typeof YY.format ? YY.format : [YY.format], QY._html5 = YY.html5 || !1, QY._muted = YY.mute || !1, QY._loop = YY.loop || !1, QY._pool = YY.pool || 5, QY._preload = "boolean" !== typeof YY.preload && "metadata" !== YY.preload || YY.preload, QY._rate = YY.rate || 1, QY._sprite = YY.sprite || {}, QY._src = "string" !== typeof YY.src ? YY.src : [YY.src], QY._volume = void 0 !== YY.volume ? YY.volume : 1, QY._xhr = {
            method: YY.xhr && YY.xhr.method ? YY.xhr.method : "GET",
            headers: YY.xhr && YY.xhr.headers ? YY.xhr.headers : null,
            withCredentials: !(!YY.xhr || !YY.xhr.withCredentials) && YY.xhr.withCredentials
          }, QY._duration = 0, QY._state = "unloaded", QY._sounds = [], QY._endTimers = {}, QY._queue = [], QY._playLock = !1, QY._onend = YY.onend ? [{
            lZ: YY.onend
          }] : [], QY._onfade = YY.onfade ? [{
            lZ: YY.onfade
          }] : [], QY._onload = YY.onload ? [{
            lZ: YY.onload
          }] : [], QY._onloaderror = YY.onloaderror ? [{
            lZ: YY.onloaderror
          }] : [], QY._onplayerror = YY.onplayerror ? [{
            lZ: YY.onplayerror
          }] : [], QY._onpause = YY.onpause ? [{
            lZ: YY.onpause
          }] : [], QY._onplay = YY.onplay ? [{
            lZ: YY.onplay
          }] : [], QY._onstop = YY.onstop ? [{
            lZ: YY.onstop
          }] : [], QY._onmute = YY.onmute ? [{
            lZ: YY.onmute
          }] : [], QY._onvolume = YY.onvolume ? [{
            lZ: YY.onvolume
          }] : [], QY._onrate = YY.onrate ? [{
            lZ: YY.onrate
          }] : [], QY._onseek = YY.onseek ? [{
            lZ: YY.onseek
          }] : [], QY._onunlock = YY.onunlock ? [{
            lZ: YY.onunlock
          }] : [], QY._onresume = [], QY._webAudio = vY.usingWebAudio && !QY._html5, "undefined" !== typeof vY.ctx && vY.ctx && vY.autoUnlock && vY._unlockAudio(), vY._howls.push(QY), QY._autoplay && QY._queue.push({
            event: "play",
            action: function() {
              QY.play()
            }
          }), QY._preload && "none" !== QY._preload && QY.load(), QY
        },
        load: function() {
          var YY = this,
            QY = null;
          if (vY.noAudio) YY._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof YY._src && (YY._src = [YY._src]);
            for (var bY = 0; bY < YY._src.length; bY++) {
              var lY, HY;
              if (YY._format && YY._format[bY]) lY = YY._format[bY];
              else {
                if ("string" !== typeof(HY = YY._src[bY])) {
                  YY._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(lY = /^data:audio\/([^;,]+);/i.exec(HY)) || (lY = /\.([^.]+)$/.exec(HY.split("?", 1)[0])), lY && (lY = lY[1].toLowerCase())
              }
              if (lY || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), lY && vY.codecs(lY)) {
                QY = YY._src[bY];
                break
              }
            }
            if (QY) return YY._src = QY, YY._state = "loading", "https:" === window.location.protocol && "http:" === QY.slice(0, 5) && (YY._html5 = !0, YY._webAudio = !1), new BY(YY), YY._webAudio && yY(YY), YY;
            YY._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(YY, QY) {
          var bY = this,
            lY = null;
          if ("number" === typeof YY) lY = YY, YY = null;
          else {
            if ("string" === typeof YY && "loaded" === bY._state && !bY._sprite[YY]) return null;
            if ("undefined" === typeof YY && (YY = "__default", !bY._playLock)) {
              for (var HY = 0, qY = 0; qY < bY._sounds.length; qY++) bY._sounds[qY].GZ && !bY._sounds[qY]._ended && (HY++, lY = bY._sounds[qY]._id);
              1 === HY ? YY = null : lY = null
            }
          }
          var BY = lY ? bY._soundById(lY) : bY._inactiveSound();
          if (!BY) return null;
          if (lY && !YY && (YY = BY._sprite || "__default"), "loaded" !== bY._state) {
            BY._sprite = YY, BY._ended = !1;
            var VY = BY._id;
            return bY._queue.push({
              event: "play",
              action: function() {
                bY.play(VY)
              }
            }), VY
          }
          if (lY && !BY.GZ) return QY || bY._loadQueue("play"), BY._id;
          bY._webAudio && vY._autoResume();
          var yY = Math.max(0, BY._seek > 0 ? BY._seek : bY._sprite[YY][0] / 1e3),
            pY = Math.max(0, (bY._sprite[YY][0] + bY._sprite[YY][1]) / 1e3 - yY),
            ZY = 1e3 * pY / Math.abs(BY._rate),
            fY = bY._sprite[YY][0] / 1e3,
            CY = (bY._sprite[YY][0] + bY._sprite[YY][1]) / 1e3;
          BY._sprite = YY, BY._ended = !1;
          var oY = function() {
            BY.GZ = !1, BY._seek = yY, BY._start = fY, BY._stop = CY, BY._loop = !(!BY._loop && !bY._sprite[YY][2])
          };
          if (!(yY >= CY)) {
            var FY = BY._node;
            if (bY._webAudio) {
              var xY = function() {
                bY._playLock = !1, oY(), bY._refreshBuffer(BY);
                var YY = BY._muted || bY._muted ? 0 : BY._volume;
                FY.gain.setValueAtTime(YY, vY.ctx.currentTime), BY._playStart = vY.ctx.currentTime, "undefined" === typeof FY.bufferSource.start ? BY._loop ? FY.bufferSource.noteGrainOn(0, yY, 86400) : FY.bufferSource.noteGrainOn(0, yY, pY) : BY._loop ? FY.bufferSource.start(0, yY, 86400) : FY.bufferSource.start(0, yY, pY), ZY !== 1 / 0 && (bY._endTimers[BY._id] = setTimeout(bY._ended.bind(bY, BY), ZY)), QY || setTimeout((function() {
                  bY._emit("play", BY._id), bY._loadQueue()
                }), 0)
              };
              "running" === vY.state && "interrupted" !== vY.ctx.state ? xY() : (bY._playLock = !0, bY.once("resume", xY), bY._clearTimer(BY._id))
            } else {
              var KY = function() {
                FY.currentTime = yY, FY.muted = BY._muted || bY._muted || vY._muted || FY.muted, FY.volume = BY._volume * vY.volume(), FY.playbackRate = BY._rate;
                try {
                  var lY = FY.play();
                  if (lY && "undefined" !== typeof Promise && (lY instanceof Promise || "function" === typeof lY.then) ? (bY._playLock = !0, oY(), lY.then((function() {
                      bY._playLock = !1, FY._unlocked = !0, QY ? bY._loadQueue() : bY._emit("play", BY._id)
                    })).catch((function() {
                      bY._playLock = !1, bY._emit("playerror", BY._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), BY._ended = !0, BY.GZ = !0
                    }))) : QY || (bY._playLock = !1, oY(), bY._emit("play", BY._id)), FY.playbackRate = BY._rate, FY.paused) return void bY._emit("playerror", BY._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== YY || BY._loop ? bY._endTimers[BY._id] = setTimeout(bY._ended.bind(bY, BY), ZY) : (bY._endTimers[BY._id] = function() {
                    bY._ended(BY), FY.removeEventListener("ended", bY._endTimers[BY._id], !1)
                  }, FY.addEventListener("ended", bY._endTimers[BY._id], !1))
                } catch (HY) {
                  bY._emit("playerror", BY._id, HY)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === FY.src && (FY.src = bY._src, FY.load());
              var eY = window && window.ejecta || !FY.readyState && vY._navigator.isCocoonJS;
              if (FY.readyState >= 3 || eY) KY();
              else {
                bY._playLock = !0, bY._state = "loading";
                var DY = function() {
                  bY._state = "loaded", KY(), FY.removeEventListener(vY._canPlayEvent, DY, !1)
                };
                FY.addEventListener(vY._canPlayEvent, DY, !1), bY._clearTimer(BY._id)
              }
            }
            return BY._id
          }
          bY._ended(BY)
        },
        pause: function(YY) {
          var QY = this;
          if ("loaded" !== QY._state || QY._playLock) return QY._queue.push({
            event: "pause",
            action: function() {
              QY.pause(YY)
            }
          }), QY;
          for (var bY = QY._getSoundIds(YY), lY = 0; lY < bY.length; lY++) {
            QY._clearTimer(bY[lY]);
            var HY = QY._soundById(bY[lY]);
            if (HY && !HY.GZ && (HY._seek = QY.seek(bY[lY]), HY._rateSeek = 0, HY.GZ = !0, QY._stopFade(bY[lY]), HY._node))
              if (QY._webAudio) {
                if (!HY._node.bufferSource) continue;
                "undefined" === typeof HY._node.bufferSource.stop ? HY._node.bufferSource.noteOff(0) : HY._node.bufferSource.stop(0), QY._cleanBuffer(HY._node)
              } else isNaN(HY._node.duration) && HY._node.duration !== 1 / 0 || HY._node.pause();
            arguments[1] || QY._emit("pause", HY ? HY._id : null)
          }
          return QY
        },
        stop: function(YY, QY) {
          var bY = this;
          if ("loaded" !== bY._state || bY._playLock) return bY._queue.push({
            event: "stop",
            action: function() {
              bY.stop(YY)
            }
          }), bY;
          for (var lY = bY._getSoundIds(YY), HY = 0; HY < lY.length; HY++) {
            bY._clearTimer(lY[HY]);
            var vY = bY._soundById(lY[HY]);
            vY && (vY._seek = vY._start || 0, vY._rateSeek = 0, vY.GZ = !0, vY._ended = !0, bY._stopFade(lY[HY]), vY._node && (bY._webAudio ? vY._node.bufferSource && ("undefined" === typeof vY._node.bufferSource.stop ? vY._node.bufferSource.noteOff(0) : vY._node.bufferSource.stop(0), bY._cleanBuffer(vY._node)) : isNaN(vY._node.duration) && vY._node.duration !== 1 / 0 || (vY._node.currentTime = vY._start || 0, vY._node.pause(), vY._node.duration === 1 / 0 && bY._clearSound(vY._node))), QY || bY._emit("stop", vY._id))
          }
          return bY
        },
        mute: function(YY, QY) {
          var bY = this;
          if ("loaded" !== bY._state || bY._playLock) return bY._queue.push({
            event: "mute",
            action: function() {
              bY.mute(YY, QY)
            }
          }), bY;
          if ("undefined" === typeof QY) {
            if ("boolean" !== typeof YY) return bY._muted;
            bY._muted = YY
          }
          for (var lY = bY._getSoundIds(QY), HY = 0; HY < lY.length; HY++) {
            var qY = bY._soundById(lY[HY]);
            qY && (qY._muted = YY, qY._interval && bY._stopFade(qY._id), bY._webAudio && qY._node ? qY._node.gain.setValueAtTime(YY ? 0 : qY._volume, vY.ctx.currentTime) : qY._node && (qY._node.muted = !!vY._muted || YY), bY._emit("mute", qY._id))
          }
          return bY
        },
        volume: function() {
          var YY, QY, bY, lY = this,
            HY = arguments;
          if (0 === HY.length) return lY._volume;
          if (1 === HY.length || 2 === HY.length && "undefined" === typeof HY[1] ? lY._getSoundIds().indexOf(HY[0]) >= 0 ? QY = parseInt(HY[0], 10) : YY = parseFloat(HY[0]) : HY.length >= 2 && (YY = parseFloat(HY[0]), QY = parseInt(HY[1], 10)), !("undefined" !== typeof YY && YY >= 0 && YY <= 1)) return (bY = QY ? lY._soundById(QY) : lY._sounds[0]) ? bY._volume : 0;
          if ("loaded" !== lY._state || lY._playLock) return lY._queue.push({
            event: "volume",
            action: function() {
              lY.volume.apply(lY, HY)
            }
          }), lY;
          "undefined" === typeof QY && (lY._volume = YY), QY = lY._getSoundIds(QY);
          for (var qY = 0; qY < QY.length; qY++)(bY = lY._soundById(QY[qY])) && (bY._volume = YY, HY[2] || lY._stopFade(QY[qY]), lY._webAudio && bY._node && !bY._muted ? bY._node.gain.setValueAtTime(YY, vY.ctx.currentTime) : bY._node && !bY._muted && (bY._node.volume = YY * vY.volume()), lY._emit("volume", bY._id));
          return lY
        },
        fade: function(YY, QY, bY, lY) {
          var HY = this;
          if ("loaded" !== HY._state || HY._playLock) return HY._queue.push({
            event: "fade",
            action: function() {
              HY.fade(YY, QY, bY, lY)
            }
          }), HY;
          YY = Math.min(Math.max(0, parseFloat(YY)), 1), QY = Math.min(Math.max(0, parseFloat(QY)), 1), bY = parseFloat(bY), HY.volume(YY, lY);
          for (var qY = HY._getSoundIds(lY), BY = 0; BY < qY.length; BY++) {
            var VY = HY._soundById(qY[BY]);
            if (VY) {
              if (lY || HY._stopFade(qY[BY]), HY._webAudio && !VY._muted) {
                var yY = vY.ctx.currentTime,
                  pY = yY + bY / 1e3;
                VY._volume = YY, VY._node.gain.setValueAtTime(YY, yY), VY._node.gain.linearRampToValueAtTime(QY, pY)
              }
              HY._startFadeInterval(VY, YY, QY, bY, qY[BY], "undefined" === typeof lY)
            }
          }
          return HY
        },
        _startFadeInterval: function(YY, QY, bY, lY, HY, vY) {
          var qY = this,
            BY = QY,
            VY = bY - QY,
            yY = Math.abs(VY / .01),
            pY = Math.max(4, yY > 0 ? lY / yY : lY),
            ZY = Date.now();
          YY._fadeTo = bY, YY._interval = setInterval((function() {
            var HY = (Date.now() - ZY) / lY;
            ZY = Date.now(), BY += VY * HY, BY = Math.round(100 * BY) / 100, BY = VY < 0 ? Math.max(bY, BY) : Math.min(bY, BY), qY._webAudio ? YY._volume = BY : qY.volume(BY, YY._id, !0), vY && (qY._volume = BY), (bY < QY && BY <= bY || bY > QY && BY >= bY) && (clearInterval(YY._interval), YY._interval = null, YY._fadeTo = null, qY.volume(bY, YY._id), qY._emit("fade", YY._id))
          }), pY)
        },
        _stopFade: function(YY) {
          var QY = this,
            bY = QY._soundById(YY);
          return bY && bY._interval && (QY._webAudio && bY._node.gain.cancelScheduledValues(vY.ctx.currentTime), clearInterval(bY._interval), bY._interval = null, QY.volume(bY._fadeTo, YY), bY._fadeTo = null, QY._emit("fade", YY)), QY
        },
        loop: function() {
          var YY, QY, bY, lY = this,
            HY = arguments;
          if (0 === HY.length) return lY._loop;
          if (1 === HY.length) {
            if ("boolean" !== typeof HY[0]) return !!(bY = lY._soundById(parseInt(HY[0], 10))) && bY._loop;
            YY = HY[0], lY._loop = YY
          } else 2 === HY.length && (YY = HY[0], QY = parseInt(HY[1], 10));
          for (var vY = lY._getSoundIds(QY), qY = 0; qY < vY.length; qY++)(bY = lY._soundById(vY[qY])) && (bY._loop = YY, lY._webAudio && bY._node && bY._node.bufferSource && (bY._node.bufferSource.loop = YY, YY && (bY._node.bufferSource.loopStart = bY._start || 0, bY._node.bufferSource.loopEnd = bY._stop, lY.playing(vY[qY]) && (lY.pause(vY[qY], !0), lY.play(vY[qY], !0)))));
          return lY
        },
        rate: function() {
          var YY, QY, bY, lY = this,
            HY = arguments;
          if (0 === HY.length) QY = lY._sounds[0]._id;
          else if (1 === HY.length) {
            lY._getSoundIds().indexOf(HY[0]) >= 0 ? QY = parseInt(HY[0], 10) : YY = parseFloat(HY[0])
          } else 2 === HY.length && (YY = parseFloat(HY[0]), QY = parseInt(HY[1], 10));
          if ("number" !== typeof YY) return (bY = lY._soundById(QY)) ? bY._rate : lY._rate;
          if ("loaded" !== lY._state || lY._playLock) return lY._queue.push({
            event: "rate",
            action: function() {
              lY.rate.apply(lY, HY)
            }
          }), lY;
          "undefined" === typeof QY && (lY._rate = YY), QY = lY._getSoundIds(QY);
          for (var qY = 0; qY < QY.length; qY++)
            if (bY = lY._soundById(QY[qY])) {
              lY.playing(QY[qY]) && (bY._rateSeek = lY.seek(QY[qY]), bY._playStart = lY._webAudio ? vY.ctx.currentTime : bY._playStart), bY._rate = YY, lY._webAudio && bY._node && bY._node.bufferSource ? bY._node.bufferSource.playbackRate.setValueAtTime(YY, vY.ctx.currentTime) : bY._node && (bY._node.playbackRate = YY);
              var BY = lY.seek(QY[qY]),
                VY = 1e3 * ((lY._sprite[bY._sprite][0] + lY._sprite[bY._sprite][1]) / 1e3 - BY) / Math.abs(bY._rate);
              !lY._endTimers[QY[qY]] && bY.GZ || (lY._clearTimer(QY[qY]), lY._endTimers[QY[qY]] = setTimeout(lY._ended.bind(lY, bY), VY)), lY._emit("rate", bY._id)
            } return lY
        },
        seek: function() {
          var YY, QY, bY = this,
            lY = arguments;
          if (0 === lY.length) bY._sounds.length && (QY = bY._sounds[0]._id);
          else if (1 === lY.length) {
            bY._getSoundIds().indexOf(lY[0]) >= 0 ? QY = parseInt(lY[0], 10) : bY._sounds.length && (QY = bY._sounds[0]._id, YY = parseFloat(lY[0]))
          } else 2 === lY.length && (YY = parseFloat(lY[0]), QY = parseInt(lY[1], 10));
          if ("undefined" === typeof QY) return 0;
          if ("number" === typeof YY && ("loaded" !== bY._state || bY._playLock)) return bY._queue.push({
            event: "seek",
            action: function() {
              bY.seek.apply(bY, lY)
            }
          }), bY;
          var HY = bY._soundById(QY);
          if (HY) {
            if (!("number" === typeof YY && YY >= 0)) {
              if (bY._webAudio) {
                var qY = bY.playing(QY) ? vY.ctx.currentTime - HY._playStart : 0,
                  BY = HY._rateSeek ? HY._rateSeek - HY._seek : 0;
                return HY._seek + (BY + qY * Math.abs(HY._rate))
              }
              return HY._node.currentTime
            }
            var VY = bY.playing(QY);
            VY && bY.pause(QY, !0), HY._seek = YY, HY._ended = !1, bY._clearTimer(QY), bY._webAudio || !HY._node || isNaN(HY._node.duration) || (HY._node.currentTime = YY);
            var yY = function() {
              VY && bY.play(QY, !0), bY._emit("seek", QY)
            };
            if (VY && !bY._webAudio) {
              var pY = function() {
                bY._playLock ? setTimeout(pY, 0) : yY()
              };
              setTimeout(pY, 0)
            } else yY()
          }
          return bY
        },
        playing: function(YY) {
          var QY = this;
          if ("number" === typeof YY) {
            var bY = QY._soundById(YY);
            return !!bY && !bY.GZ
          }
          for (var lY = 0; lY < QY._sounds.length; lY++)
            if (!QY._sounds[lY].GZ) return !0;
          return !1
        },
        duration: function(YY) {
          var QY = this,
            bY = QY._duration,
            lY = QY._soundById(YY);
          return lY && (bY = QY._sprite[lY._sprite][1] / 1e3), bY
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var YY = this, QY = YY._sounds, bY = 0; bY < QY.length; bY++) QY[bY].GZ || YY.stop(QY[bY]._id), YY._webAudio || (YY._clearSound(QY[bY]._node), QY[bY]._node.removeEventListener("error", QY[bY]._errorFn, !1), QY[bY]._node.removeEventListener(vY._canPlayEvent, QY[bY]._loadFn, !1), QY[bY]._node.removeEventListener("ended", QY[bY]._endFn, !1), vY._releaseHtml5Audio(QY[bY]._node)), delete QY[bY]._node, YY._clearTimer(QY[bY]._id);
          var lY = vY._howls.indexOf(YY);
          lY >= 0 && vY._howls.splice(lY, 1);
          var HY = !0;
          for (bY = 0; bY < vY._howls.length; bY++)
            if (vY._howls[bY]._src === YY._src || YY._src.indexOf(vY._howls[bY]._src) >= 0) {
              HY = !1;
              break
            } return VY && HY && delete VY[YY._src], vY.noAudio = !1, YY._state = "unloaded", YY._sounds = [], YY = null, null
        },
        on: function(YY, QY, bY, lY) {
          var HY = this["_on" + YY];
          return "function" === typeof QY && HY.push(lY ? {
            id: bY,
            lZ: QY,
            once: lY
          } : {
            id: bY,
            lZ: QY
          }), this
        },
        off: function(YY, QY, bY) {
          var lY = this,
            HY = lY["_on" + YY],
            vY = 0;
          if ("number" === typeof QY && (bY = QY, QY = null), QY || bY)
            for (vY = 0; vY < HY.length; vY++) {
              var qY = bY === HY[vY].id;
              if (QY === HY[vY].lZ && qY || !QY && qY) {
                HY.splice(vY, 1);
                break
              }
            } else if (YY) lY["_on" + YY] = [];
            else {
              var BY = Object.keys(lY);
              for (vY = 0; vY < BY.length; vY++) 0 === BY[vY].indexOf("_on") && Array.isArray(lY[BY[vY]]) && (lY[BY[vY]] = [])
            } return lY
        },
        once: function(YY, QY, bY) {
          return this.on(YY, QY, bY, 1), this
        },
        _emit: function(YY, QY, bY) {
          for (var lY = this, HY = lY["_on" + YY], vY = HY.length - 1; vY >= 0; vY--) HY[vY].id && HY[vY].id !== QY && "load" !== YY || (setTimeout(function(YY) {
            YY.call(this, QY, bY)
          }.bind(lY, HY[vY].lZ), 0), HY[vY].once && lY.off(YY, HY[vY].lZ, HY[vY].id));
          return lY._loadQueue(YY), lY
        },
        _loadQueue: function(YY) {
          var QY = this;
          if (QY._queue.length > 0) {
            var bY = QY._queue[0];
            bY.event === YY && (QY._queue.shift(), QY._loadQueue()), YY || bY.action()
          }
          return QY
        },
        _ended: function(YY) {
          var QY = this,
            bY = YY._sprite;
          if (!QY._webAudio && YY._node && !YY._node.paused && !YY._node.ended && YY._node.currentTime < YY._stop) return setTimeout(QY._ended.bind(QY, YY), 100), QY;
          var lY = !(!YY._loop && !QY._sprite[bY][2]);
          if (QY._emit("end", YY._id), !QY._webAudio && lY && QY.stop(YY._id, !0).play(YY._id), QY._webAudio && lY) {
            QY._emit("play", YY._id), YY._seek = YY._start || 0, YY._rateSeek = 0, YY._playStart = vY.ctx.currentTime;
            var HY = 1e3 * (YY._stop - YY._start) / Math.abs(YY._rate);
            QY._endTimers[YY._id] = setTimeout(QY._ended.bind(QY, YY), HY)
          }
          return QY._webAudio && !lY && (YY.GZ = !0, YY._ended = !0, YY._seek = YY._start || 0, YY._rateSeek = 0, QY._clearTimer(YY._id), QY._cleanBuffer(YY._node), vY._autoSuspend()), QY._webAudio || lY || QY.stop(YY._id, !0), QY
        },
        _clearTimer: function(YY) {
          var QY = this;
          if (QY._endTimers[YY]) {
            if ("function" !== typeof QY._endTimers[YY]) clearTimeout(QY._endTimers[YY]);
            else {
              var bY = QY._soundById(YY);
              bY && bY._node && bY._node.removeEventListener("ended", QY._endTimers[YY], !1)
            }
            delete QY._endTimers[YY]
          }
          return QY
        },
        _soundById: function(YY) {
          for (var QY = this, bY = 0; bY < QY._sounds.length; bY++)
            if (YY === QY._sounds[bY]._id) return QY._sounds[bY];
          return null
        },
        _inactiveSound: function() {
          var YY = this;
          YY._drain();
          for (var QY = 0; QY < YY._sounds.length; QY++)
            if (YY._sounds[QY]._ended) return YY._sounds[QY].reset();
          return new BY(YY)
        },
        _drain: function() {
          var YY = this,
            QY = YY._pool,
            bY = 0,
            lY = 0;
          if (!(YY._sounds.length < QY)) {
            for (lY = 0; lY < YY._sounds.length; lY++) YY._sounds[lY]._ended && bY++;
            for (lY = YY._sounds.length - 1; lY >= 0; lY--) {
              if (bY <= QY) return;
              YY._sounds[lY]._ended && (YY._webAudio && YY._sounds[lY]._node && YY._sounds[lY]._node.disconnect(0), YY._sounds.splice(lY, 1), bY--)
            }
          }
        },
        _getSoundIds: function(YY) {
          if ("undefined" === typeof YY) {
            for (var QY = [], bY = 0; bY < this._sounds.length; bY++) QY.push(this._sounds[bY]._id);
            return QY
          }
          return [YY]
        },
        _refreshBuffer: function(YY) {
          return YY._node.bufferSource = vY.ctx.createBufferSource(), YY._node.bufferSource.buffer = VY[this._src], YY._panner ? YY._node.bufferSource.connect(YY._panner) : YY._node.bufferSource.connect(YY._node), YY._node.bufferSource.loop = YY._loop, YY._loop && (YY._node.bufferSource.loopStart = YY._start || 0, YY._node.bufferSource.loopEnd = YY._stop || 0), YY._node.bufferSource.playbackRate.setValueAtTime(YY._rate, vY.ctx.currentTime), this
        },
        _cleanBuffer: function(YY) {
          var QY = vY._navigator && vY._navigator.vendor.indexOf("Apple") >= 0;
          if (vY._scratchBuffer && YY.bufferSource && (YY.bufferSource.onended = null, YY.bufferSource.disconnect(0), QY)) try {
            YY.bufferSource.buffer = vY._scratchBuffer
          } catch (bY) {}
          return YY.bufferSource = null, this
        },
        _clearSound: function(YY) {
          /MSIE |Trident\//.test(vY._navigator && vY._navigator.userAgent) || (YY.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var BY = function(YY) {
        this._parent = YY, this.init()
      };
      BY.prototype = {
        init: function() {
          var YY = this,
            QY = YY._parent;
          return YY._muted = QY._muted, YY._loop = QY._loop, YY._volume = QY._volume, YY._rate = QY._rate, YY._seek = 0, YY.GZ = !0, YY._ended = !0, YY._sprite = "__default", YY._id = ++vY._counter, QY._sounds.push(YY), YY.create(), YY
        },
        create: function() {
          var YY = this,
            QY = YY._parent,
            bY = vY._muted || YY._muted || YY._parent._muted ? 0 : YY._volume;
          return QY._webAudio ? (YY._node = "undefined" === typeof vY.ctx.createGain ? vY.ctx.createGainNode() : vY.ctx.createGain(), YY._node.gain.setValueAtTime(bY, vY.ctx.currentTime), YY._node.paused = !0, YY._node.connect(vY.masterGain)) : vY.noAudio || (YY._node = vY._obtainHtml5Audio(), YY._errorFn = YY._errorListener.bind(YY), YY._node.addEventListener("error", YY._errorFn, !1), YY._loadFn = YY._loadListener.bind(YY), YY._node.addEventListener(vY._canPlayEvent, YY._loadFn, !1), YY._endFn = YY._endListener.bind(YY), YY._node.addEventListener("ended", YY._endFn, !1), YY._node.src = QY._src, YY._node.preload = !0 === QY._preload ? "auto" : QY._preload, YY._node.volume = bY * vY.volume(), YY._node.load()), YY
        },
        reset: function() {
          var YY = this,
            QY = YY._parent;
          return YY._muted = QY._muted, YY._loop = QY._loop, YY._volume = QY._volume, YY._rate = QY._rate, YY._seek = 0, YY._rateSeek = 0, YY.GZ = !0, YY._ended = !0, YY._sprite = "__default", YY._id = ++vY._counter, YY
        },
        _errorListener: function() {
          var YY = this;
          YY._parent._emit("loaderror", YY._id, YY._node.error ? YY._node.error.code : 0), YY._node.removeEventListener("error", YY._errorFn, !1)
        },
        _loadListener: function() {
          var YY = this,
            QY = YY._parent;
          QY._duration = Math.ceil(10 * YY._node.duration) / 10, 0 === Object.keys(QY._sprite).length && (QY._sprite = {
            __default: [0, 1e3 * QY._duration]
          }), "loaded" !== QY._state && (QY._state = "loaded", QY._emit("load"), QY._loadQueue()), YY._node.removeEventListener(vY._canPlayEvent, YY._loadFn, !1)
        },
        _endListener: function() {
          var YY = this,
            QY = YY._parent;
          QY._duration === 1 / 0 && (QY._duration = Math.ceil(10 * YY._node.duration) / 10, QY._sprite.__default[1] === 1 / 0 && (QY._sprite.__default[1] = 1e3 * QY._duration), QY._ended(YY)), YY._node.removeEventListener("ended", YY._endFn, !1)
        }
      };
      var VY = {},
        yY = function(YY) {
          var QY = YY._src;
          if (VY[QY]) return YY._duration = VY[QY].duration, void fY(YY);
          if (/^data:[^;]+;base64,/.test(QY)) {
            for (var bY = atob(QY.split(",")[1]), lY = new Uint8Array(bY.length), HY = 0; HY < bY.length; ++HY) lY[HY] = bY.charCodeAt(HY);
            ZY(lY.buffer, YY)
          } else {
            var vY = new XMLHttpRequest;
            vY.open(YY._xhr.method, QY, !0), vY.withCredentials = YY._xhr.withCredentials, vY.responseType = "arraybuffer", YY._xhr.headers && Object.keys(YY._xhr.headers).forEach((function(QY) {
              vY.setRequestHeader(QY, YY._xhr.headers[QY])
            })), vY.onload = function() {
              var QY = (vY.status + "")[0];
              "0" === QY || "2" === QY || "3" === QY ? ZY(vY.response, YY) : YY._emit("loaderror", null, "Failed loading audio file with status: " + vY.status + ".")
            }, vY.onerror = function() {
              YY._webAudio && (YY._html5 = !0, YY._webAudio = !1, YY._sounds = [], delete VY[QY], YY.load())
            }, pY(vY)
          }
        },
        pY = function(YY) {
          try {
            YY.send()
          } catch (QY) {
            YY.onerror()
          }
        },
        ZY = function(YY, QY) {
          var bY = function() {
              QY._emit("loaderror", null, "Decoding audio data failed.")
            },
            lY = function(YY) {
              YY && QY._sounds.length > 0 ? (VY[QY._src] = YY, fY(QY, YY)) : bY()
            };
          "undefined" !== typeof Promise && 1 === vY.ctx.decodeAudioData.length ? vY.ctx.decodeAudioData(YY).then(lY).catch(bY) : vY.ctx.decodeAudioData(YY, lY, bY)
        },
        fY = function(YY, QY) {
          QY && !YY._duration && (YY._duration = QY.duration), 0 === Object.keys(YY._sprite).length && (YY._sprite = {
            __default: [0, 1e3 * YY._duration]
          }), "loaded" !== YY._state && (YY._state = "loaded", YY._emit("load"), YY._loadQueue())
        },
        CY = function() {
          if (vY.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? vY.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? vY.ctx = new webkitAudioContext : vY.usingWebAudio = !1
            } catch (HY) {
              vY.usingWebAudio = !1
            }
            vY.ctx || (vY.usingWebAudio = !1);
            var YY = /iP(hone|od|ad)/.test(vY._navigator && vY._navigator.platform),
              QY = vY._navigator && vY._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              bY = QY ? parseInt(QY[1], 10) : null;
            if (YY && bY && bY < 9) {
              var lY = /safari/.test(vY._navigator && vY._navigator.userAgent.toLowerCase());
              vY._navigator && !lY && (vY.usingWebAudio = !1)
            }
            vY.usingWebAudio && (vY.masterGain = "undefined" === typeof vY.ctx.createGain ? vY.ctx.createGainNode() : vY.ctx.createGain(), vY.masterGain.gain.setValueAtTime(vY._muted ? 0 : vY._volume, vY.ctx.currentTime), vY.masterGain.connect(vY.ctx.destination)), vY._setup()
          }
        };
      void 0 === (lY = function() {
        return {
          Howler: vY,
          Howl: qY
        }
      }.apply(QY, [])) || (YY.exports = lY), QY.Howler = vY, QY.Howl = qY, "undefined" !== typeof bY.g ? (bY.g.HowlerGlobal = HY, bY.g.Howler = vY, bY.g.Howl = qY, bY.g.Sound = BY) : "undefined" !== typeof window && (window.HowlerGlobal = HY, window.Howler = vY, window.Howl = qY, window.Sound = BY)
    }(),
    function() {
      var YY;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(YY) {
        var QY = this;
        if (!QY.ctx || !QY.ctx.listener) return QY;
        for (var bY = QY._howls.length - 1; bY >= 0; bY--) QY._howls[bY].stereo(YY);
        return QY
      }, HowlerGlobal.prototype.pos = function(YY, QY, bY) {
        var lY = this;
        return lY.ctx && lY.ctx.listener ? (QY = "number" !== typeof QY ? lY._pos[1] : QY, bY = "number" !== typeof bY ? lY._pos[2] : bY, "number" !== typeof YY ? lY._pos : (lY._pos = [YY, QY, bY], "undefined" !== typeof lY.ctx.listener.positionX ? (lY.ctx.listener.positionX.setTargetAtTime(lY._pos[0], Howler.ctx.currentTime, .1), lY.ctx.listener.positionY.setTargetAtTime(lY._pos[1], Howler.ctx.currentTime, .1), lY.ctx.listener.positionZ.setTargetAtTime(lY._pos[2], Howler.ctx.currentTime, .1)) : lY.ctx.listener.setPosition(lY._pos[0], lY._pos[1], lY._pos[2]), lY)) : lY
      }, HowlerGlobal.prototype.orientation = function(YY, QY, bY, lY, HY, vY) {
        var qY = this;
        if (!qY.ctx || !qY.ctx.listener) return qY;
        var BY = qY._orientation;
        return QY = "number" !== typeof QY ? BY[1] : QY, bY = "number" !== typeof bY ? BY[2] : bY, lY = "number" !== typeof lY ? BY[3] : lY, HY = "number" !== typeof HY ? BY[4] : HY, vY = "number" !== typeof vY ? BY[5] : vY, "number" !== typeof YY ? BY : (qY._orientation = [YY, QY, bY, lY, HY, vY], "undefined" !== typeof qY.ctx.listener.forwardX ? (qY.ctx.listener.forwardX.setTargetAtTime(YY, Howler.ctx.currentTime, .1), qY.ctx.listener.forwardY.setTargetAtTime(QY, Howler.ctx.currentTime, .1), qY.ctx.listener.forwardZ.setTargetAtTime(bY, Howler.ctx.currentTime, .1), qY.ctx.listener.upX.setTargetAtTime(lY, Howler.ctx.currentTime, .1), qY.ctx.listener.upY.setTargetAtTime(HY, Howler.ctx.currentTime, .1), qY.ctx.listener.upZ.setTargetAtTime(vY, Howler.ctx.currentTime, .1)) : qY.ctx.listener.setOrientation(YY, QY, bY, lY, HY, vY), qY)
      }, Howl.prototype.init = (YY = Howl.prototype.init, function(QY) {
        var bY = this;
        return bY._orientation = QY.orientation || [1, 0, 0], bY._stereo = QY.stereo || null, bY._pos = QY.pos || null, bY._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof QY.coneInnerAngle ? QY.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof QY.coneOuterAngle ? QY.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof QY.coneOuterGain ? QY.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof QY.distanceModel ? QY.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof QY.maxDistance ? QY.maxDistance : 1e4,
          panningModel: "undefined" !== typeof QY.panningModel ? QY.panningModel : "HRTF",
          refDistance: "undefined" !== typeof QY.refDistance ? QY.refDistance : 1,
          rolloffFactor: "undefined" !== typeof QY.rolloffFactor ? QY.rolloffFactor : 1
        }, bY._onstereo = QY.onstereo ? [{
          lZ: QY.onstereo
        }] : [], bY._onpos = QY.onpos ? [{
          lZ: QY.onpos
        }] : [], bY._onorientation = QY.onorientation ? [{
          lZ: QY.onorientation
        }] : [], YY.call(this, QY)
      }), Howl.prototype.stereo = function(YY, bY) {
        var lY = this;
        if (!lY._webAudio) return lY;
        if ("loaded" !== lY._state) return lY._queue.push({
          event: "stereo",
          action: function() {
            lY.stereo(YY, bY)
          }
        }), lY;
        var HY = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof bY) {
          if ("number" !== typeof YY) return lY._stereo;
          lY._stereo = YY, lY._pos = [YY, 0, 0]
        }
        for (var vY = lY._getSoundIds(bY), qY = 0; qY < vY.length; qY++) {
          var BY = lY._soundById(vY[qY]);
          if (BY) {
            if ("number" !== typeof YY) return BY._stereo;
            BY._stereo = YY, BY._pos = [YY, 0, 0], BY._node && (BY._pannerAttr.panningModel = "equalpower", BY._panner && BY._panner.pan || QY(BY, HY), "spatial" === HY ? "undefined" !== typeof BY._panner.positionX ? (BY._panner.positionX.setValueAtTime(YY, Howler.ctx.currentTime), BY._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), BY._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : BY._panner.setPosition(YY, 0, 0) : BY._panner.pan.setValueAtTime(YY, Howler.ctx.currentTime)), lY._emit("stereo", BY._id)
          }
        }
        return lY
      }, Howl.prototype.pos = function(YY, bY, lY, HY) {
        var vY = this;
        if (!vY._webAudio) return vY;
        if ("loaded" !== vY._state) return vY._queue.push({
          event: "pos",
          action: function() {
            vY.pos(YY, bY, lY, HY)
          }
        }), vY;
        if (bY = "number" !== typeof bY ? 0 : bY, lY = "number" !== typeof lY ? -.5 : lY, "undefined" === typeof HY) {
          if ("number" !== typeof YY) return vY._pos;
          vY._pos = [YY, bY, lY]
        }
        for (var qY = vY._getSoundIds(HY), BY = 0; BY < qY.length; BY++) {
          var VY = vY._soundById(qY[BY]);
          if (VY) {
            if ("number" !== typeof YY) return VY._pos;
            VY._pos = [YY, bY, lY], VY._node && (VY._panner && !VY._panner.pan || QY(VY, "spatial"), "undefined" !== typeof VY._panner.positionX ? (VY._panner.positionX.setValueAtTime(YY, Howler.ctx.currentTime), VY._panner.positionY.setValueAtTime(bY, Howler.ctx.currentTime), VY._panner.positionZ.setValueAtTime(lY, Howler.ctx.currentTime)) : VY._panner.setPosition(YY, bY, lY)), vY._emit("pos", VY._id)
          }
        }
        return vY
      }, Howl.prototype.orientation = function(YY, bY, lY, HY) {
        var vY = this;
        if (!vY._webAudio) return vY;
        if ("loaded" !== vY._state) return vY._queue.push({
          event: "orientation",
          action: function() {
            vY.orientation(YY, bY, lY, HY)
          }
        }), vY;
        if (bY = "number" !== typeof bY ? vY._orientation[1] : bY, lY = "number" !== typeof lY ? vY._orientation[2] : lY, "undefined" === typeof HY) {
          if ("number" !== typeof YY) return vY._orientation;
          vY._orientation = [YY, bY, lY]
        }
        for (var qY = vY._getSoundIds(HY), BY = 0; BY < qY.length; BY++) {
          var VY = vY._soundById(qY[BY]);
          if (VY) {
            if ("number" !== typeof YY) return VY._orientation;
            VY._orientation = [YY, bY, lY], VY._node && (VY._panner || (VY._pos || (VY._pos = vY._pos || [0, 0, -.5]), QY(VY, "spatial")), "undefined" !== typeof VY._panner.orientationX ? (VY._panner.orientationX.setValueAtTime(YY, Howler.ctx.currentTime), VY._panner.orientationY.setValueAtTime(bY, Howler.ctx.currentTime), VY._panner.orientationZ.setValueAtTime(lY, Howler.ctx.currentTime)) : VY._panner.setOrientation(YY, bY, lY)), vY._emit("orientation", VY._id)
          }
        }
        return vY
      }, Howl.prototype.pannerAttr = function() {
        var YY, bY, lY, HY = this,
          vY = arguments;
        if (!HY._webAudio) return HY;
        if (0 === vY.length) return HY._pannerAttr;
        if (1 === vY.length) {
          if ("object" !== typeof vY[0]) return (lY = HY._soundById(parseInt(vY[0], 10))) ? lY._pannerAttr : HY._pannerAttr;
          YY = vY[0], "undefined" === typeof bY && (YY.pannerAttr || (YY.pannerAttr = {
            coneInnerAngle: YY.coneInnerAngle,
            coneOuterAngle: YY.coneOuterAngle,
            coneOuterGain: YY.coneOuterGain,
            distanceModel: YY.distanceModel,
            maxDistance: YY.maxDistance,
            refDistance: YY.refDistance,
            rolloffFactor: YY.rolloffFactor,
            panningModel: YY.panningModel
          }), HY._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof YY.pannerAttr.coneInnerAngle ? YY.pannerAttr.coneInnerAngle : HY._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof YY.pannerAttr.coneOuterAngle ? YY.pannerAttr.coneOuterAngle : HY._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof YY.pannerAttr.coneOuterGain ? YY.pannerAttr.coneOuterGain : HY._coneOuterGain,
            distanceModel: "undefined" !== typeof YY.pannerAttr.distanceModel ? YY.pannerAttr.distanceModel : HY._distanceModel,
            maxDistance: "undefined" !== typeof YY.pannerAttr.maxDistance ? YY.pannerAttr.maxDistance : HY._maxDistance,
            refDistance: "undefined" !== typeof YY.pannerAttr.refDistance ? YY.pannerAttr.refDistance : HY._refDistance,
            rolloffFactor: "undefined" !== typeof YY.pannerAttr.rolloffFactor ? YY.pannerAttr.rolloffFactor : HY._rolloffFactor,
            panningModel: "undefined" !== typeof YY.pannerAttr.panningModel ? YY.pannerAttr.panningModel : HY._panningModel
          })
        } else 2 === vY.length && (YY = vY[0], bY = parseInt(vY[1], 10));
        for (var qY = HY._getSoundIds(bY), BY = 0; BY < qY.length; BY++)
          if (lY = HY._soundById(qY[BY])) {
            var VY = lY._pannerAttr;
            VY = {
              coneInnerAngle: "undefined" !== typeof YY.coneInnerAngle ? YY.coneInnerAngle : VY.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof YY.coneOuterAngle ? YY.coneOuterAngle : VY.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof YY.coneOuterGain ? YY.coneOuterGain : VY.coneOuterGain,
              distanceModel: "undefined" !== typeof YY.distanceModel ? YY.distanceModel : VY.distanceModel,
              maxDistance: "undefined" !== typeof YY.maxDistance ? YY.maxDistance : VY.maxDistance,
              refDistance: "undefined" !== typeof YY.refDistance ? YY.refDistance : VY.refDistance,
              rolloffFactor: "undefined" !== typeof YY.rolloffFactor ? YY.rolloffFactor : VY.rolloffFactor,
              panningModel: "undefined" !== typeof YY.panningModel ? YY.panningModel : VY.panningModel
            };
            var yY = lY._panner;
            yY ? (yY.coneInnerAngle = VY.coneInnerAngle, yY.coneOuterAngle = VY.coneOuterAngle, yY.coneOuterGain = VY.coneOuterGain, yY.distanceModel = VY.distanceModel, yY.maxDistance = VY.maxDistance, yY.refDistance = VY.refDistance, yY.rolloffFactor = VY.rolloffFactor, yY.panningModel = VY.panningModel) : (lY._pos || (lY._pos = HY._pos || [0, 0, -.5]), QY(lY, "spatial"))
          } return HY
      }, Sound.prototype.init = function(YY) {
        return function() {
          var QY = this,
            bY = QY._parent;
          QY._orientation = bY._orientation, QY._stereo = bY._stereo, QY._pos = bY._pos, QY._pannerAttr = bY._pannerAttr, YY.call(this), QY._stereo ? bY.stereo(QY._stereo) : QY._pos && bY.pos(QY._pos[0], QY._pos[1], QY._pos[2], QY._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(YY) {
        return function() {
          var QY = this,
            bY = QY._parent;
          return QY._orientation = bY._orientation, QY._stereo = bY._stereo, QY._pos = bY._pos, QY._pannerAttr = bY._pannerAttr, QY._stereo ? bY.stereo(QY._stereo) : QY._pos ? bY.pos(QY._pos[0], QY._pos[1], QY._pos[2], QY._id) : QY._panner && (QY._panner.disconnect(0), QY._panner = void 0, bY._refreshBuffer(QY)), YY.call(this)
        }
      }(Sound.prototype.reset);
      var QY = function(YY, QY) {
        "spatial" === (QY = QY || "spatial") ? (YY._panner = Howler.ctx.createPanner(), YY._panner.coneInnerAngle = YY._pannerAttr.coneInnerAngle, YY._panner.coneOuterAngle = YY._pannerAttr.coneOuterAngle, YY._panner.coneOuterGain = YY._pannerAttr.coneOuterGain, YY._panner.distanceModel = YY._pannerAttr.distanceModel, YY._panner.maxDistance = YY._pannerAttr.maxDistance, YY._panner.refDistance = YY._pannerAttr.refDistance, YY._panner.rolloffFactor = YY._pannerAttr.rolloffFactor, YY._panner.panningModel = YY._pannerAttr.panningModel, "undefined" !== typeof YY._panner.positionX ? (YY._panner.positionX.setValueAtTime(YY._pos[0], Howler.ctx.currentTime), YY._panner.positionY.setValueAtTime(YY._pos[1], Howler.ctx.currentTime), YY._panner.positionZ.setValueAtTime(YY._pos[2], Howler.ctx.currentTime)) : YY._panner.setPosition(YY._pos[0], YY._pos[1], YY._pos[2]), "undefined" !== typeof YY._panner.orientationX ? (YY._panner.orientationX.setValueAtTime(YY._orientation[0], Howler.ctx.currentTime), YY._panner.orientationY.setValueAtTime(YY._orientation[1], Howler.ctx.currentTime), YY._panner.orientationZ.setValueAtTime(YY._orientation[2], Howler.ctx.currentTime)) : YY._panner.setOrientation(YY._orientation[0], YY._orientation[1], YY._orientation[2])) : (YY._panner = Howler.ctx.createStereoPanner(), YY._panner.pan.setValueAtTime(YY._stereo, Howler.ctx.currentTime)), YY._panner.connect(YY._node), YY.GZ || YY._parent.pause(YY._id, !0).play(YY._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);