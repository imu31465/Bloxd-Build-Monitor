/*! For license information please see u5xdw.131.3c07dc26.chunk.js.LICENSE.txt */
export const id = 131;
export const ids = [131];
export const modules = {
  7074: (rr, Wr, or) => {
    var mr;
    ! function() {
      var xr = function() {
        this.init()
      };
      xr.prototype = {
        init: function() {
          var rr = this || Vr;
          return rr._counter = 1e3, rr._html5AudioPool = [], rr.html5PoolSize = 10, rr._codecs = {}, rr._howls = [], rr._muted = !1, rr._volume = 1, rr._canPlayEvent = "canplaythrough", rr._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, rr.masterGain = null, rr.noAudio = !1, rr.usingWebAudio = !0, rr.autoSuspend = !0, rr.ctx = null, rr.autoUnlock = !0, rr._setup(), rr
        },
        volume: function(rr) {
          var Wr = this || Vr;
          if (rr = parseFloat(rr), Wr.ctx || Er(), "undefined" !== typeof rr && rr >= 0 && rr <= 1) {
            if (Wr._volume = rr, Wr._muted) return Wr;
            Wr.usingWebAudio && Wr.masterGain.gain.setValueAtTime(rr, Vr.ctx.currentTime);
            for (var or = 0; or < Wr._howls.length; or++)
              if (!Wr._howls[or]._webAudio)
                for (var mr = Wr._howls[or]._getSoundIds(), xr = 0; xr < mr.length; xr++) {
                  var Zr = Wr._howls[or]._soundById(mr[xr]);
                  Zr && Zr._node && (Zr._node.volume = Zr._volume * rr)
                }
            return Wr
          }
          return Wr._volume
        },
        mute: function(rr) {
          var Wr = this || Vr;
          Wr.ctx || Er(), Wr._muted = rr, Wr.usingWebAudio && Wr.masterGain.gain.setValueAtTime(rr ? 0 : Wr._volume, Vr.ctx.currentTime);
          for (var or = 0; or < Wr._howls.length; or++)
            if (!Wr._howls[or]._webAudio)
              for (var mr = Wr._howls[or]._getSoundIds(), xr = 0; xr < mr.length; xr++) {
                var Zr = Wr._howls[or]._soundById(mr[xr]);
                Zr && Zr._node && (Zr._node.muted = !!rr || Zr._muted)
              }
          return Wr
        },
        stop: function() {
          for (var rr = this || Vr, Wr = 0; Wr < rr._howls.length; Wr++) rr._howls[Wr].stop();
          return rr
        },
        unload: function() {
          for (var rr = this || Vr, Wr = rr._howls.length - 1; Wr >= 0; Wr--) rr._howls[Wr].unload();
          return rr.usingWebAudio && rr.ctx && "undefined" !== typeof rr.ctx.close && (rr.ctx.close(), rr.ctx = null, Er()), rr
        },
        codecs: function(rr) {
          return (this || Vr)._codecs[rr.replace(/^x-/, "")]
        },
        _setup: function() {
          var rr = this || Vr;
          if (rr.state = rr.ctx && rr.ctx.state || "suspended", rr._autoSuspend(), !rr.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (rr._canPlayEvent = "canplay")
            } catch (Wr) {
              rr.noAudio = !0
            } else rr.noAudio = !0;
          try {
            (new Audio).muted && (rr.noAudio = !0)
          } catch (Wr) {}
          return rr.noAudio || rr._setupCodecs(), rr
        },
        _setupCodecs: function() {
          var rr = this || Vr,
            Wr = null;
          try {
            Wr = "undefined" !== typeof Audio ? new Audio : null
          } catch (Xr) {
            return rr
          }
          if (!Wr || "function" !== typeof Wr.canPlayType) return rr;
          var or = Wr.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            mr = rr._navigator ? rr._navigator.userAgent : "",
            xr = mr.match(/OPR\/([0-6].)/g),
            Zr = xr && parseInt(xr[0].split("/")[1], 10) < 33,
            dr = -1 !== mr.indexOf("Safari") && -1 === mr.indexOf("Chrome"),
            Rr = mr.match(/Version\/(.*?) /),
            gr = dr && Rr && parseInt(Rr[1], 10) < 15;
          return rr._codecs = {
            mp3: !(Zr || !or && !Wr.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!or,
            opus: !!Wr.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Wr.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Wr.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Wr.canPlayType('audio/wav; codecs="1"') || Wr.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Wr.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Wr.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Wr.canPlayType("audio/x-m4a;") || Wr.canPlayType("audio/m4a;") || Wr.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Wr.canPlayType("audio/x-m4b;") || Wr.canPlayType("audio/m4b;") || Wr.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Wr.canPlayType("audio/x-mp4;") || Wr.canPlayType("audio/mp4;") || Wr.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(gr || !Wr.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(gr || !Wr.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Wr.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Wr.canPlayType("audio/x-flac;") || Wr.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, rr
        },
        _unlockAudio: function() {
          var rr = this || Vr;
          if (!rr._audioUnlocked && rr.ctx) {
            rr._audioUnlocked = !1, rr.autoUnlock = !1, rr._mobileUnloaded || 44100 === rr.ctx.sampleRate || (rr._mobileUnloaded = !0, rr.unload()), rr._scratchBuffer = rr.ctx.createBuffer(1, 1, 22050);
            var Wr = function(or) {
              for (; rr._html5AudioPool.length < rr.html5PoolSize;) try {
                var mr = new Audio;
                mr._unlocked = !0, rr._releaseHtml5Audio(mr)
              } catch (or) {
                rr.noAudio = !0;
                break
              }
              for (var xr = 0; xr < rr._howls.length; xr++)
                if (!rr._howls[xr]._webAudio)
                  for (var Vr = rr._howls[xr]._getSoundIds(), Zr = 0; Zr < Vr.length; Zr++) {
                    var dr = rr._howls[xr]._soundById(Vr[Zr]);
                    dr && dr._node && !dr._node._unlocked && (dr._node._unlocked = !0, dr._node.load())
                  }
              rr._autoResume();
              var Rr = rr.ctx.createBufferSource();
              Rr.buffer = rr._scratchBuffer, Rr.connect(rr.ctx.destination), "undefined" === typeof Rr.start ? Rr.noteOn(0) : Rr.start(0), "function" === typeof rr.ctx.resume && rr.ctx.resume(), Rr.onended = function() {
                Rr.disconnect(0), rr._audioUnlocked = !0, document.removeEventListener("touchstart", Wr, !0), document.removeEventListener("touchend", Wr, !0), document.removeEventListener("click", Wr, !0), document.removeEventListener("keydown", Wr, !0);
                for (var or = 0; or < rr._howls.length; or++) rr._howls[or]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Wr, !0), document.addEventListener("touchend", Wr, !0), document.addEventListener("click", Wr, !0), document.addEventListener("keydown", Wr, !0), rr
          }
        },
        _obtainHtml5Audio: function() {
          var rr = this || Vr;
          if (rr._html5AudioPool.length) return rr._html5AudioPool.pop();
          var Wr = (new Audio).play();
          return Wr && "undefined" !== typeof Promise && (Wr instanceof Promise || "function" === typeof Wr.then) && Wr.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(rr) {
          var Wr = this || Vr;
          return rr._unlocked && Wr._html5AudioPool.push(rr), Wr
        },
        _autoSuspend: function() {
          var rr = this;
          if (rr.autoSuspend && rr.ctx && "undefined" !== typeof rr.ctx.suspend && Vr.usingWebAudio) {
            for (var Wr = 0; Wr < rr._howls.length; Wr++)
              if (rr._howls[Wr]._webAudio)
                for (var or = 0; or < rr._howls[Wr]._sounds.length; or++)
                  if (!rr._howls[Wr]._sounds[or].sn) return rr;
            return rr._suspendTimer && clearTimeout(rr._suspendTimer), rr._suspendTimer = setTimeout((function() {
              if (rr.autoSuspend) {
                rr._suspendTimer = null, rr.state = "suspending";
                var Wr = function() {
                  rr.state = "suspended", rr._resumeAfterSuspend && (delete rr._resumeAfterSuspend, rr._autoResume())
                };
                rr.ctx.suspend().then(Wr, Wr)
              }
            }), 3e4), rr
          }
        },
        _autoResume: function() {
          var rr = this;
          if (rr.ctx && "undefined" !== typeof rr.ctx.resume && Vr.usingWebAudio) return "running" === rr.state && "interrupted" !== rr.ctx.state && rr._suspendTimer ? (clearTimeout(rr._suspendTimer), rr._suspendTimer = null) : "suspended" === rr.state || "running" === rr.state && "interrupted" === rr.ctx.state ? (rr.ctx.resume().then((function() {
            rr.state = "running";
            for (var Wr = 0; Wr < rr._howls.length; Wr++) rr._howls[Wr]._emit("resume")
          })), rr._suspendTimer && (clearTimeout(rr._suspendTimer), rr._suspendTimer = null)) : "suspending" === rr.state && (rr._resumeAfterSuspend = !0), rr
        }
      };
      var Vr = new xr,
        Zr = function(rr) {
          rr.src && 0 !== rr.src.length ? this.init(rr) : console.error("An array of source files must be passed with any new Howl.")
        };
      Zr.prototype = {
        init: function(rr) {
          var Wr = this;
          return Vr.ctx || Er(), Wr._autoplay = rr.autoplay || !1, Wr._format = "string" !== typeof rr.format ? rr.format : [rr.format], Wr._html5 = rr.html5 || !1, Wr._muted = rr.mute || !1, Wr._loop = rr.loop || !1, Wr._pool = rr.pool || 5, Wr._preload = "boolean" !== typeof rr.preload && "metadata" !== rr.preload || rr.preload, Wr._rate = rr.rate || 1, Wr._sprite = rr.sprite || {}, Wr._src = "string" !== typeof rr.src ? rr.src : [rr.src], Wr._volume = void 0 !== rr.volume ? rr.volume : 1, Wr._xhr = {
            method: rr.xhr && rr.xhr.method ? rr.xhr.method : "GET",
            headers: rr.xhr && rr.xhr.headers ? rr.xhr.headers : null,
            withCredentials: !(!rr.xhr || !rr.xhr.withCredentials) && rr.xhr.withCredentials
          }, Wr._duration = 0, Wr._state = "unloaded", Wr._sounds = [], Wr._endTimers = {}, Wr._queue = [], Wr._playLock = !1, Wr._onend = rr.onend ? [{
            Fn: rr.onend
          }] : [], Wr._onfade = rr.onfade ? [{
            Fn: rr.onfade
          }] : [], Wr._onload = rr.onload ? [{
            Fn: rr.onload
          }] : [], Wr._onloaderror = rr.onloaderror ? [{
            Fn: rr.onloaderror
          }] : [], Wr._onplayerror = rr.onplayerror ? [{
            Fn: rr.onplayerror
          }] : [], Wr._onpause = rr.onpause ? [{
            Fn: rr.onpause
          }] : [], Wr._onplay = rr.onplay ? [{
            Fn: rr.onplay
          }] : [], Wr._onstop = rr.onstop ? [{
            Fn: rr.onstop
          }] : [], Wr._onmute = rr.onmute ? [{
            Fn: rr.onmute
          }] : [], Wr._onvolume = rr.onvolume ? [{
            Fn: rr.onvolume
          }] : [], Wr._onrate = rr.onrate ? [{
            Fn: rr.onrate
          }] : [], Wr._onseek = rr.onseek ? [{
            Fn: rr.onseek
          }] : [], Wr._onunlock = rr.onunlock ? [{
            Fn: rr.onunlock
          }] : [], Wr._onresume = [], Wr._webAudio = Vr.usingWebAudio && !Wr._html5, "undefined" !== typeof Vr.ctx && Vr.ctx && Vr.autoUnlock && Vr._unlockAudio(), Vr._howls.push(Wr), Wr._autoplay && Wr._queue.push({
            event: "play",
            action: function() {
              Wr.play()
            }
          }), Wr._preload && "none" !== Wr._preload && Wr.load(), Wr
        },
        load: function() {
          var rr = this,
            Wr = null;
          if (Vr.noAudio) rr._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof rr._src && (rr._src = [rr._src]);
            for (var or = 0; or < rr._src.length; or++) {
              var mr, xr;
              if (rr._format && rr._format[or]) mr = rr._format[or];
              else {
                if ("string" !== typeof(xr = rr._src[or])) {
                  rr._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(mr = /^data:audio\/([^;,]+);/i.exec(xr)) || (mr = /\.([^.]+)$/.exec(xr.split("?", 1)[0])), mr && (mr = mr[1].toLowerCase())
              }
              if (mr || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), mr && Vr.codecs(mr)) {
                Wr = rr._src[or];
                break
              }
            }
            if (Wr) return rr._src = Wr, rr._state = "loading", "https:" === window.location.protocol && "http:" === Wr.slice(0, 5) && (rr._html5 = !0, rr._webAudio = !1), new dr(rr), rr._webAudio && gr(rr), rr;
            rr._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(rr, Wr) {
          var or = this,
            mr = null;
          if ("number" === typeof rr) mr = rr, rr = null;
          else {
            if ("string" === typeof rr && "loaded" === or._state && !or._sprite[rr]) return null;
            if ("undefined" === typeof rr && (rr = "__default", !or._playLock)) {
              for (var xr = 0, Zr = 0; Zr < or._sounds.length; Zr++) or._sounds[Zr].sn && !or._sounds[Zr]._ended && (xr++, mr = or._sounds[Zr]._id);
              1 === xr ? rr = null : mr = null
            }
          }
          var dr = mr ? or._soundById(mr) : or._inactiveSound();
          if (!dr) return null;
          if (mr && !rr && (rr = dr._sprite || "__default"), "loaded" !== or._state) {
            dr._sprite = rr, dr._ended = !1;
            var Rr = dr._id;
            return or._queue.push({
              event: "play",
              action: function() {
                or.play(Rr)
              }
            }), Rr
          }
          if (mr && !dr.sn) return Wr || or._loadQueue("play"), dr._id;
          or._webAudio && Vr._autoResume();
          var gr = Math.max(0, dr._seek > 0 ? dr._seek : or._sprite[rr][0] / 1e3),
            Xr = Math.max(0, (or._sprite[rr][0] + or._sprite[rr][1]) / 1e3 - gr),
            nr = 1e3 * Xr / Math.abs(dr._rate),
            Sr = or._sprite[rr][0] / 1e3,
            Er = (or._sprite[rr][0] + or._sprite[rr][1]) / 1e3;
          dr._sprite = rr, dr._ended = !1;
          var Br = function() {
            dr.sn = !1, dr._seek = gr, dr._start = Sr, dr._stop = Er, dr._loop = !(!dr._loop && !or._sprite[rr][2])
          };
          if (!(gr >= Er)) {
            var Nr = dr._node;
            if (or._webAudio) {
              var Ur = function() {
                or._playLock = !1, Br(), or._refreshBuffer(dr);
                var rr = dr._muted || or._muted ? 0 : dr._volume;
                Nr.gain.setValueAtTime(rr, Vr.ctx.currentTime), dr._playStart = Vr.ctx.currentTime, "undefined" === typeof Nr.bufferSource.start ? dr._loop ? Nr.bufferSource.noteGrainOn(0, gr, 86400) : Nr.bufferSource.noteGrainOn(0, gr, Xr) : dr._loop ? Nr.bufferSource.start(0, gr, 86400) : Nr.bufferSource.start(0, gr, Xr), nr !== 1 / 0 && (or._endTimers[dr._id] = setTimeout(or._ended.bind(or, dr), nr)), Wr || setTimeout((function() {
                  or._emit("play", dr._id), or._loadQueue()
                }), 0)
              };
              "running" === Vr.state && "interrupted" !== Vr.ctx.state ? Ur() : (or._playLock = !0, or.once("resume", Ur), or._clearTimer(dr._id))
            } else {
              var zr = function() {
                Nr.currentTime = gr, Nr.muted = dr._muted || or._muted || Vr._muted || Nr.muted, Nr.volume = dr._volume * Vr.volume(), Nr.playbackRate = dr._rate;
                try {
                  var mr = Nr.play();
                  if (mr && "undefined" !== typeof Promise && (mr instanceof Promise || "function" === typeof mr.then) ? (or._playLock = !0, Br(), mr.then((function() {
                      or._playLock = !1, Nr._unlocked = !0, Wr ? or._loadQueue() : or._emit("play", dr._id)
                    })).catch((function() {
                      or._playLock = !1, or._emit("playerror", dr._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), dr._ended = !0, dr.sn = !0
                    }))) : Wr || (or._playLock = !1, Br(), or._emit("play", dr._id)), Nr.playbackRate = dr._rate, Nr.paused) return void or._emit("playerror", dr._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== rr || dr._loop ? or._endTimers[dr._id] = setTimeout(or._ended.bind(or, dr), nr) : (or._endTimers[dr._id] = function() {
                    or._ended(dr), Nr.removeEventListener("ended", or._endTimers[dr._id], !1)
                  }, Nr.addEventListener("ended", or._endTimers[dr._id], !1))
                } catch (xr) {
                  or._emit("playerror", dr._id, xr)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Nr.src && (Nr.src = or._src, Nr.load());
              var Dr = window && window.ejecta || !Nr.readyState && Vr._navigator.isCocoonJS;
              if (Nr.readyState >= 3 || Dr) zr();
              else {
                or._playLock = !0, or._state = "loading";
                var pr = function() {
                  or._state = "loaded", zr(), Nr.removeEventListener(Vr._canPlayEvent, pr, !1)
                };
                Nr.addEventListener(Vr._canPlayEvent, pr, !1), or._clearTimer(dr._id)
              }
            }
            return dr._id
          }
          or._ended(dr)
        },
        pause: function(rr) {
          var Wr = this;
          if ("loaded" !== Wr._state || Wr._playLock) return Wr._queue.push({
            event: "pause",
            action: function() {
              Wr.pause(rr)
            }
          }), Wr;
          for (var or = Wr._getSoundIds(rr), mr = 0; mr < or.length; mr++) {
            Wr._clearTimer(or[mr]);
            var xr = Wr._soundById(or[mr]);
            if (xr && !xr.sn && (xr._seek = Wr.seek(or[mr]), xr._rateSeek = 0, xr.sn = !0, Wr._stopFade(or[mr]), xr._node))
              if (Wr._webAudio) {
                if (!xr._node.bufferSource) continue;
                "undefined" === typeof xr._node.bufferSource.stop ? xr._node.bufferSource.noteOff(0) : xr._node.bufferSource.stop(0), Wr._cleanBuffer(xr._node)
              } else isNaN(xr._node.duration) && xr._node.duration !== 1 / 0 || xr._node.pause();
            arguments[1] || Wr._emit("pause", xr ? xr._id : null)
          }
          return Wr
        },
        stop: function(rr, Wr) {
          var or = this;
          if ("loaded" !== or._state || or._playLock) return or._queue.push({
            event: "stop",
            action: function() {
              or.stop(rr)
            }
          }), or;
          for (var mr = or._getSoundIds(rr), xr = 0; xr < mr.length; xr++) {
            or._clearTimer(mr[xr]);
            var Vr = or._soundById(mr[xr]);
            Vr && (Vr._seek = Vr._start || 0, Vr._rateSeek = 0, Vr.sn = !0, Vr._ended = !0, or._stopFade(mr[xr]), Vr._node && (or._webAudio ? Vr._node.bufferSource && ("undefined" === typeof Vr._node.bufferSource.stop ? Vr._node.bufferSource.noteOff(0) : Vr._node.bufferSource.stop(0), or._cleanBuffer(Vr._node)) : isNaN(Vr._node.duration) && Vr._node.duration !== 1 / 0 || (Vr._node.currentTime = Vr._start || 0, Vr._node.pause(), Vr._node.duration === 1 / 0 && or._clearSound(Vr._node))), Wr || or._emit("stop", Vr._id))
          }
          return or
        },
        mute: function(rr, Wr) {
          var or = this;
          if ("loaded" !== or._state || or._playLock) return or._queue.push({
            event: "mute",
            action: function() {
              or.mute(rr, Wr)
            }
          }), or;
          if ("undefined" === typeof Wr) {
            if ("boolean" !== typeof rr) return or._muted;
            or._muted = rr
          }
          for (var mr = or._getSoundIds(Wr), xr = 0; xr < mr.length; xr++) {
            var Zr = or._soundById(mr[xr]);
            Zr && (Zr._muted = rr, Zr._interval && or._stopFade(Zr._id), or._webAudio && Zr._node ? Zr._node.gain.setValueAtTime(rr ? 0 : Zr._volume, Vr.ctx.currentTime) : Zr._node && (Zr._node.muted = !!Vr._muted || rr), or._emit("mute", Zr._id))
          }
          return or
        },
        volume: function() {
          var rr, Wr, or, mr = this,
            xr = arguments;
          if (0 === xr.length) return mr._volume;
          if (1 === xr.length || 2 === xr.length && "undefined" === typeof xr[1] ? mr._getSoundIds().indexOf(xr[0]) >= 0 ? Wr = parseInt(xr[0], 10) : rr = parseFloat(xr[0]) : xr.length >= 2 && (rr = parseFloat(xr[0]), Wr = parseInt(xr[1], 10)), !("undefined" !== typeof rr && rr >= 0 && rr <= 1)) return (or = Wr ? mr._soundById(Wr) : mr._sounds[0]) ? or._volume : 0;
          if ("loaded" !== mr._state || mr._playLock) return mr._queue.push({
            event: "volume",
            action: function() {
              mr.volume.apply(mr, xr)
            }
          }), mr;
          "undefined" === typeof Wr && (mr._volume = rr), Wr = mr._getSoundIds(Wr);
          for (var Zr = 0; Zr < Wr.length; Zr++)(or = mr._soundById(Wr[Zr])) && (or._volume = rr, xr[2] || mr._stopFade(Wr[Zr]), mr._webAudio && or._node && !or._muted ? or._node.gain.setValueAtTime(rr, Vr.ctx.currentTime) : or._node && !or._muted && (or._node.volume = rr * Vr.volume()), mr._emit("volume", or._id));
          return mr
        },
        fade: function(rr, Wr, or, mr) {
          var xr = this;
          if ("loaded" !== xr._state || xr._playLock) return xr._queue.push({
            event: "fade",
            action: function() {
              xr.fade(rr, Wr, or, mr)
            }
          }), xr;
          rr = Math.min(Math.max(0, parseFloat(rr)), 1), Wr = Math.min(Math.max(0, parseFloat(Wr)), 1), or = parseFloat(or), xr.volume(rr, mr);
          for (var Zr = xr._getSoundIds(mr), dr = 0; dr < Zr.length; dr++) {
            var Rr = xr._soundById(Zr[dr]);
            if (Rr) {
              if (mr || xr._stopFade(Zr[dr]), xr._webAudio && !Rr._muted) {
                var gr = Vr.ctx.currentTime,
                  Xr = gr + or / 1e3;
                Rr._volume = rr, Rr._node.gain.setValueAtTime(rr, gr), Rr._node.gain.linearRampToValueAtTime(Wr, Xr)
              }
              xr._startFadeInterval(Rr, rr, Wr, or, Zr[dr], "undefined" === typeof mr)
            }
          }
          return xr
        },
        _startFadeInterval: function(rr, Wr, or, mr, xr, Vr) {
          var Zr = this,
            dr = Wr,
            Rr = or - Wr,
            gr = Math.abs(Rr / .01),
            Xr = Math.max(4, gr > 0 ? mr / gr : mr),
            nr = Date.now();
          rr._fadeTo = or, rr._interval = setInterval((function() {
            var xr = (Date.now() - nr) / mr;
            nr = Date.now(), dr += Rr * xr, dr = Math.round(100 * dr) / 100, dr = Rr < 0 ? Math.max(or, dr) : Math.min(or, dr), Zr._webAudio ? rr._volume = dr : Zr.volume(dr, rr._id, !0), Vr && (Zr._volume = dr), (or < Wr && dr <= or || or > Wr && dr >= or) && (clearInterval(rr._interval), rr._interval = null, rr._fadeTo = null, Zr.volume(or, rr._id), Zr._emit("fade", rr._id))
          }), Xr)
        },
        _stopFade: function(rr) {
          var Wr = this,
            or = Wr._soundById(rr);
          return or && or._interval && (Wr._webAudio && or._node.gain.cancelScheduledValues(Vr.ctx.currentTime), clearInterval(or._interval), or._interval = null, Wr.volume(or._fadeTo, rr), or._fadeTo = null, Wr._emit("fade", rr)), Wr
        },
        loop: function() {
          var rr, Wr, or, mr = this,
            xr = arguments;
          if (0 === xr.length) return mr._loop;
          if (1 === xr.length) {
            if ("boolean" !== typeof xr[0]) return !!(or = mr._soundById(parseInt(xr[0], 10))) && or._loop;
            rr = xr[0], mr._loop = rr
          } else 2 === xr.length && (rr = xr[0], Wr = parseInt(xr[1], 10));
          for (var Vr = mr._getSoundIds(Wr), Zr = 0; Zr < Vr.length; Zr++)(or = mr._soundById(Vr[Zr])) && (or._loop = rr, mr._webAudio && or._node && or._node.bufferSource && (or._node.bufferSource.loop = rr, rr && (or._node.bufferSource.loopStart = or._start || 0, or._node.bufferSource.loopEnd = or._stop, mr.playing(Vr[Zr]) && (mr.pause(Vr[Zr], !0), mr.play(Vr[Zr], !0)))));
          return mr
        },
        rate: function() {
          var rr, Wr, or, mr = this,
            xr = arguments;
          if (0 === xr.length) Wr = mr._sounds[0]._id;
          else if (1 === xr.length) {
            mr._getSoundIds().indexOf(xr[0]) >= 0 ? Wr = parseInt(xr[0], 10) : rr = parseFloat(xr[0])
          } else 2 === xr.length && (rr = parseFloat(xr[0]), Wr = parseInt(xr[1], 10));
          if ("number" !== typeof rr) return (or = mr._soundById(Wr)) ? or._rate : mr._rate;
          if ("loaded" !== mr._state || mr._playLock) return mr._queue.push({
            event: "rate",
            action: function() {
              mr.rate.apply(mr, xr)
            }
          }), mr;
          "undefined" === typeof Wr && (mr._rate = rr), Wr = mr._getSoundIds(Wr);
          for (var Zr = 0; Zr < Wr.length; Zr++)
            if (or = mr._soundById(Wr[Zr])) {
              mr.playing(Wr[Zr]) && (or._rateSeek = mr.seek(Wr[Zr]), or._playStart = mr._webAudio ? Vr.ctx.currentTime : or._playStart), or._rate = rr, mr._webAudio && or._node && or._node.bufferSource ? or._node.bufferSource.playbackRate.setValueAtTime(rr, Vr.ctx.currentTime) : or._node && (or._node.playbackRate = rr);
              var dr = mr.seek(Wr[Zr]),
                Rr = 1e3 * ((mr._sprite[or._sprite][0] + mr._sprite[or._sprite][1]) / 1e3 - dr) / Math.abs(or._rate);
              !mr._endTimers[Wr[Zr]] && or.sn || (mr._clearTimer(Wr[Zr]), mr._endTimers[Wr[Zr]] = setTimeout(mr._ended.bind(mr, or), Rr)), mr._emit("rate", or._id)
            } return mr
        },
        seek: function() {
          var rr, Wr, or = this,
            mr = arguments;
          if (0 === mr.length) or._sounds.length && (Wr = or._sounds[0]._id);
          else if (1 === mr.length) {
            or._getSoundIds().indexOf(mr[0]) >= 0 ? Wr = parseInt(mr[0], 10) : or._sounds.length && (Wr = or._sounds[0]._id, rr = parseFloat(mr[0]))
          } else 2 === mr.length && (rr = parseFloat(mr[0]), Wr = parseInt(mr[1], 10));
          if ("undefined" === typeof Wr) return 0;
          if ("number" === typeof rr && ("loaded" !== or._state || or._playLock)) return or._queue.push({
            event: "seek",
            action: function() {
              or.seek.apply(or, mr)
            }
          }), or;
          var xr = or._soundById(Wr);
          if (xr) {
            if (!("number" === typeof rr && rr >= 0)) {
              if (or._webAudio) {
                var Zr = or.playing(Wr) ? Vr.ctx.currentTime - xr._playStart : 0,
                  dr = xr._rateSeek ? xr._rateSeek - xr._seek : 0;
                return xr._seek + (dr + Zr * Math.abs(xr._rate))
              }
              return xr._node.currentTime
            }
            var Rr = or.playing(Wr);
            Rr && or.pause(Wr, !0), xr._seek = rr, xr._ended = !1, or._clearTimer(Wr), or._webAudio || !xr._node || isNaN(xr._node.duration) || (xr._node.currentTime = rr);
            var gr = function() {
              Rr && or.play(Wr, !0), or._emit("seek", Wr)
            };
            if (Rr && !or._webAudio) {
              var Xr = function() {
                or._playLock ? setTimeout(Xr, 0) : gr()
              };
              setTimeout(Xr, 0)
            } else gr()
          }
          return or
        },
        playing: function(rr) {
          var Wr = this;
          if ("number" === typeof rr) {
            var or = Wr._soundById(rr);
            return !!or && !or.sn
          }
          for (var mr = 0; mr < Wr._sounds.length; mr++)
            if (!Wr._sounds[mr].sn) return !0;
          return !1
        },
        duration: function(rr) {
          var Wr = this,
            or = Wr._duration,
            mr = Wr._soundById(rr);
          return mr && (or = Wr._sprite[mr._sprite][1] / 1e3), or
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var rr = this, Wr = rr._sounds, or = 0; or < Wr.length; or++) Wr[or].sn || rr.stop(Wr[or]._id), rr._webAudio || (rr._clearSound(Wr[or]._node), Wr[or]._node.removeEventListener("error", Wr[or]._errorFn, !1), Wr[or]._node.removeEventListener(Vr._canPlayEvent, Wr[or]._loadFn, !1), Wr[or]._node.removeEventListener("ended", Wr[or]._endFn, !1), Vr._releaseHtml5Audio(Wr[or]._node)), delete Wr[or]._node, rr._clearTimer(Wr[or]._id);
          var mr = Vr._howls.indexOf(rr);
          mr >= 0 && Vr._howls.splice(mr, 1);
          var xr = !0;
          for (or = 0; or < Vr._howls.length; or++)
            if (Vr._howls[or]._src === rr._src || rr._src.indexOf(Vr._howls[or]._src) >= 0) {
              xr = !1;
              break
            } return Rr && xr && delete Rr[rr._src], Vr.noAudio = !1, rr._state = "unloaded", rr._sounds = [], rr = null, null
        },
        on: function(rr, Wr, or, mr) {
          var xr = this["_on" + rr];
          return "function" === typeof Wr && xr.push(mr ? {
            id: or,
            Fn: Wr,
            once: mr
          } : {
            id: or,
            Fn: Wr
          }), this
        },
        off: function(rr, Wr, or) {
          var mr = this,
            xr = mr["_on" + rr],
            Vr = 0;
          if ("number" === typeof Wr && (or = Wr, Wr = null), Wr || or)
            for (Vr = 0; Vr < xr.length; Vr++) {
              var Zr = or === xr[Vr].id;
              if (Wr === xr[Vr].Fn && Zr || !Wr && Zr) {
                xr.splice(Vr, 1);
                break
              }
            } else if (rr) mr["_on" + rr] = [];
            else {
              var dr = Object.keys(mr);
              for (Vr = 0; Vr < dr.length; Vr++) 0 === dr[Vr].indexOf("_on") && Array.isArray(mr[dr[Vr]]) && (mr[dr[Vr]] = [])
            } return mr
        },
        once: function(rr, Wr, or) {
          return this.on(rr, Wr, or, 1), this
        },
        _emit: function(rr, Wr, or) {
          for (var mr = this, xr = mr["_on" + rr], Vr = xr.length - 1; Vr >= 0; Vr--) xr[Vr].id && xr[Vr].id !== Wr && "load" !== rr || (setTimeout(function(rr) {
            rr.call(this, Wr, or)
          }.bind(mr, xr[Vr].Fn), 0), xr[Vr].once && mr.off(rr, xr[Vr].Fn, xr[Vr].id));
          return mr._loadQueue(rr), mr
        },
        _loadQueue: function(rr) {
          var Wr = this;
          if (Wr._queue.length > 0) {
            var or = Wr._queue[0];
            or.event === rr && (Wr._queue.shift(), Wr._loadQueue()), rr || or.action()
          }
          return Wr
        },
        _ended: function(rr) {
          var Wr = this,
            or = rr._sprite;
          if (!Wr._webAudio && rr._node && !rr._node.paused && !rr._node.ended && rr._node.currentTime < rr._stop) return setTimeout(Wr._ended.bind(Wr, rr), 100), Wr;
          var mr = !(!rr._loop && !Wr._sprite[or][2]);
          if (Wr._emit("end", rr._id), !Wr._webAudio && mr && Wr.stop(rr._id, !0).play(rr._id), Wr._webAudio && mr) {
            Wr._emit("play", rr._id), rr._seek = rr._start || 0, rr._rateSeek = 0, rr._playStart = Vr.ctx.currentTime;
            var xr = 1e3 * (rr._stop - rr._start) / Math.abs(rr._rate);
            Wr._endTimers[rr._id] = setTimeout(Wr._ended.bind(Wr, rr), xr)
          }
          return Wr._webAudio && !mr && (rr.sn = !0, rr._ended = !0, rr._seek = rr._start || 0, rr._rateSeek = 0, Wr._clearTimer(rr._id), Wr._cleanBuffer(rr._node), Vr._autoSuspend()), Wr._webAudio || mr || Wr.stop(rr._id, !0), Wr
        },
        _clearTimer: function(rr) {
          var Wr = this;
          if (Wr._endTimers[rr]) {
            if ("function" !== typeof Wr._endTimers[rr]) clearTimeout(Wr._endTimers[rr]);
            else {
              var or = Wr._soundById(rr);
              or && or._node && or._node.removeEventListener("ended", Wr._endTimers[rr], !1)
            }
            delete Wr._endTimers[rr]
          }
          return Wr
        },
        _soundById: function(rr) {
          for (var Wr = this, or = 0; or < Wr._sounds.length; or++)
            if (rr === Wr._sounds[or]._id) return Wr._sounds[or];
          return null
        },
        _inactiveSound: function() {
          var rr = this;
          rr._drain();
          for (var Wr = 0; Wr < rr._sounds.length; Wr++)
            if (rr._sounds[Wr]._ended) return rr._sounds[Wr].reset();
          return new dr(rr)
        },
        _drain: function() {
          var rr = this,
            Wr = rr._pool,
            or = 0,
            mr = 0;
          if (!(rr._sounds.length < Wr)) {
            for (mr = 0; mr < rr._sounds.length; mr++) rr._sounds[mr]._ended && or++;
            for (mr = rr._sounds.length - 1; mr >= 0; mr--) {
              if (or <= Wr) return;
              rr._sounds[mr]._ended && (rr._webAudio && rr._sounds[mr]._node && rr._sounds[mr]._node.disconnect(0), rr._sounds.splice(mr, 1), or--)
            }
          }
        },
        _getSoundIds: function(rr) {
          if ("undefined" === typeof rr) {
            for (var Wr = [], or = 0; or < this._sounds.length; or++) Wr.push(this._sounds[or]._id);
            return Wr
          }
          return [rr]
        },
        _refreshBuffer: function(rr) {
          return rr._node.bufferSource = Vr.ctx.createBufferSource(), rr._node.bufferSource.buffer = Rr[this._src], rr._panner ? rr._node.bufferSource.connect(rr._panner) : rr._node.bufferSource.connect(rr._node), rr._node.bufferSource.loop = rr._loop, rr._loop && (rr._node.bufferSource.loopStart = rr._start || 0, rr._node.bufferSource.loopEnd = rr._stop || 0), rr._node.bufferSource.playbackRate.setValueAtTime(rr._rate, Vr.ctx.currentTime), this
        },
        _cleanBuffer: function(rr) {
          var Wr = Vr._navigator && Vr._navigator.vendor.indexOf("Apple") >= 0;
          if (Vr._scratchBuffer && rr.bufferSource && (rr.bufferSource.onended = null, rr.bufferSource.disconnect(0), Wr)) try {
            rr.bufferSource.buffer = Vr._scratchBuffer
          } catch (or) {}
          return rr.bufferSource = null, this
        },
        _clearSound: function(rr) {
          /MSIE |Trident\//.test(Vr._navigator && Vr._navigator.userAgent) || (rr.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var dr = function(rr) {
        this._parent = rr, this.init()
      };
      dr.prototype = {
        init: function() {
          var rr = this,
            Wr = rr._parent;
          return rr._muted = Wr._muted, rr._loop = Wr._loop, rr._volume = Wr._volume, rr._rate = Wr._rate, rr._seek = 0, rr.sn = !0, rr._ended = !0, rr._sprite = "__default", rr._id = ++Vr._counter, Wr._sounds.push(rr), rr.create(), rr
        },
        create: function() {
          var rr = this,
            Wr = rr._parent,
            or = Vr._muted || rr._muted || rr._parent._muted ? 0 : rr._volume;
          return Wr._webAudio ? (rr._node = "undefined" === typeof Vr.ctx.createGain ? Vr.ctx.createGainNode() : Vr.ctx.createGain(), rr._node.gain.setValueAtTime(or, Vr.ctx.currentTime), rr._node.paused = !0, rr._node.connect(Vr.masterGain)) : Vr.noAudio || (rr._node = Vr._obtainHtml5Audio(), rr._errorFn = rr._errorListener.bind(rr), rr._node.addEventListener("error", rr._errorFn, !1), rr._loadFn = rr._loadListener.bind(rr), rr._node.addEventListener(Vr._canPlayEvent, rr._loadFn, !1), rr._endFn = rr._endListener.bind(rr), rr._node.addEventListener("ended", rr._endFn, !1), rr._node.src = Wr._src, rr._node.preload = !0 === Wr._preload ? "auto" : Wr._preload, rr._node.volume = or * Vr.volume(), rr._node.load()), rr
        },
        reset: function() {
          var rr = this,
            Wr = rr._parent;
          return rr._muted = Wr._muted, rr._loop = Wr._loop, rr._volume = Wr._volume, rr._rate = Wr._rate, rr._seek = 0, rr._rateSeek = 0, rr.sn = !0, rr._ended = !0, rr._sprite = "__default", rr._id = ++Vr._counter, rr
        },
        _errorListener: function() {
          var rr = this;
          rr._parent._emit("loaderror", rr._id, rr._node.error ? rr._node.error.code : 0), rr._node.removeEventListener("error", rr._errorFn, !1)
        },
        _loadListener: function() {
          var rr = this,
            Wr = rr._parent;
          Wr._duration = Math.ceil(10 * rr._node.duration) / 10, 0 === Object.keys(Wr._sprite).length && (Wr._sprite = {
            __default: [0, 1e3 * Wr._duration]
          }), "loaded" !== Wr._state && (Wr._state = "loaded", Wr._emit("load"), Wr._loadQueue()), rr._node.removeEventListener(Vr._canPlayEvent, rr._loadFn, !1)
        },
        _endListener: function() {
          var rr = this,
            Wr = rr._parent;
          Wr._duration === 1 / 0 && (Wr._duration = Math.ceil(10 * rr._node.duration) / 10, Wr._sprite.__default[1] === 1 / 0 && (Wr._sprite.__default[1] = 1e3 * Wr._duration), Wr._ended(rr)), rr._node.removeEventListener("ended", rr._endFn, !1)
        }
      };
      var Rr = {},
        gr = function(rr) {
          var Wr = rr._src;
          if (Rr[Wr]) return rr._duration = Rr[Wr].duration, void Sr(rr);
          if (/^data:[^;]+;base64,/.test(Wr)) {
            for (var or = atob(Wr.split(",")[1]), mr = new Uint8Array(or.length), xr = 0; xr < or.length; ++xr) mr[xr] = or.charCodeAt(xr);
            nr(mr.buffer, rr)
          } else {
            var Vr = new XMLHttpRequest;
            Vr.open(rr._xhr.method, Wr, !0), Vr.withCredentials = rr._xhr.withCredentials, Vr.responseType = "arraybuffer", rr._xhr.headers && Object.keys(rr._xhr.headers).forEach((function(Wr) {
              Vr.setRequestHeader(Wr, rr._xhr.headers[Wr])
            })), Vr.onload = function() {
              var Wr = (Vr.status + "")[0];
              "0" === Wr || "2" === Wr || "3" === Wr ? nr(Vr.response, rr) : rr._emit("loaderror", null, "Failed loading audio file with status: " + Vr.status + ".")
            }, Vr.onerror = function() {
              rr._webAudio && (rr._html5 = !0, rr._webAudio = !1, rr._sounds = [], delete Rr[Wr], rr.load())
            }, Xr(Vr)
          }
        },
        Xr = function(rr) {
          try {
            rr.send()
          } catch (Wr) {
            rr.onerror()
          }
        },
        nr = function(rr, Wr) {
          var or = function() {
              Wr._emit("loaderror", null, "Decoding audio data failed.")
            },
            mr = function(rr) {
              rr && Wr._sounds.length > 0 ? (Rr[Wr._src] = rr, Sr(Wr, rr)) : or()
            };
          "undefined" !== typeof Promise && 1 === Vr.ctx.decodeAudioData.length ? Vr.ctx.decodeAudioData(rr).then(mr).catch(or) : Vr.ctx.decodeAudioData(rr, mr, or)
        },
        Sr = function(rr, Wr) {
          Wr && !rr._duration && (rr._duration = Wr.duration), 0 === Object.keys(rr._sprite).length && (rr._sprite = {
            __default: [0, 1e3 * rr._duration]
          }), "loaded" !== rr._state && (rr._state = "loaded", rr._emit("load"), rr._loadQueue())
        },
        Er = function() {
          if (Vr.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Vr.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Vr.ctx = new webkitAudioContext : Vr.usingWebAudio = !1
            } catch (xr) {
              Vr.usingWebAudio = !1
            }
            Vr.ctx || (Vr.usingWebAudio = !1);
            var rr = /iP(hone|od|ad)/.test(Vr._navigator && Vr._navigator.platform),
              Wr = Vr._navigator && Vr._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              or = Wr ? parseInt(Wr[1], 10) : null;
            if (rr && or && or < 9) {
              var mr = /safari/.test(Vr._navigator && Vr._navigator.userAgent.toLowerCase());
              Vr._navigator && !mr && (Vr.usingWebAudio = !1)
            }
            Vr.usingWebAudio && (Vr.masterGain = "undefined" === typeof Vr.ctx.createGain ? Vr.ctx.createGainNode() : Vr.ctx.createGain(), Vr.masterGain.gain.setValueAtTime(Vr._muted ? 0 : Vr._volume, Vr.ctx.currentTime), Vr.masterGain.connect(Vr.ctx.destination)), Vr._setup()
          }
        };
      void 0 === (mr = function() {
        return {
          Howler: Vr,
          Howl: Zr
        }
      }.apply(Wr, [])) || (rr.exports = mr), Wr.Howler = Vr, Wr.Howl = Zr, "undefined" !== typeof or.g ? (or.g.HowlerGlobal = xr, or.g.Howler = Vr, or.g.Howl = Zr, or.g.Sound = dr) : "undefined" !== typeof window && (window.HowlerGlobal = xr, window.Howler = Vr, window.Howl = Zr, window.Sound = dr)
    }(),
    function() {
      var rr;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(rr) {
        var Wr = this;
        if (!Wr.ctx || !Wr.ctx.listener) return Wr;
        for (var or = Wr._howls.length - 1; or >= 0; or--) Wr._howls[or].stereo(rr);
        return Wr
      }, HowlerGlobal.prototype.pos = function(rr, Wr, or) {
        var mr = this;
        return mr.ctx && mr.ctx.listener ? (Wr = "number" !== typeof Wr ? mr._pos[1] : Wr, or = "number" !== typeof or ? mr._pos[2] : or, "number" !== typeof rr ? mr._pos : (mr._pos = [rr, Wr, or], "undefined" !== typeof mr.ctx.listener.positionX ? (mr.ctx.listener.positionX.setTargetAtTime(mr._pos[0], Howler.ctx.currentTime, .1), mr.ctx.listener.positionY.setTargetAtTime(mr._pos[1], Howler.ctx.currentTime, .1), mr.ctx.listener.positionZ.setTargetAtTime(mr._pos[2], Howler.ctx.currentTime, .1)) : mr.ctx.listener.setPosition(mr._pos[0], mr._pos[1], mr._pos[2]), mr)) : mr
      }, HowlerGlobal.prototype.orientation = function(rr, Wr, or, mr, xr, Vr) {
        var Zr = this;
        if (!Zr.ctx || !Zr.ctx.listener) return Zr;
        var dr = Zr._orientation;
        return Wr = "number" !== typeof Wr ? dr[1] : Wr, or = "number" !== typeof or ? dr[2] : or, mr = "number" !== typeof mr ? dr[3] : mr, xr = "number" !== typeof xr ? dr[4] : xr, Vr = "number" !== typeof Vr ? dr[5] : Vr, "number" !== typeof rr ? dr : (Zr._orientation = [rr, Wr, or, mr, xr, Vr], "undefined" !== typeof Zr.ctx.listener.forwardX ? (Zr.ctx.listener.forwardX.setTargetAtTime(rr, Howler.ctx.currentTime, .1), Zr.ctx.listener.forwardY.setTargetAtTime(Wr, Howler.ctx.currentTime, .1), Zr.ctx.listener.forwardZ.setTargetAtTime(or, Howler.ctx.currentTime, .1), Zr.ctx.listener.upX.setTargetAtTime(mr, Howler.ctx.currentTime, .1), Zr.ctx.listener.upY.setTargetAtTime(xr, Howler.ctx.currentTime, .1), Zr.ctx.listener.upZ.setTargetAtTime(Vr, Howler.ctx.currentTime, .1)) : Zr.ctx.listener.setOrientation(rr, Wr, or, mr, xr, Vr), Zr)
      }, Howl.prototype.init = (rr = Howl.prototype.init, function(Wr) {
        var or = this;
        return or._orientation = Wr.orientation || [1, 0, 0], or._stereo = Wr.stereo || null, or._pos = Wr.pos || null, or._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Wr.coneInnerAngle ? Wr.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Wr.coneOuterAngle ? Wr.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Wr.coneOuterGain ? Wr.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Wr.distanceModel ? Wr.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Wr.maxDistance ? Wr.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Wr.panningModel ? Wr.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Wr.refDistance ? Wr.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Wr.rolloffFactor ? Wr.rolloffFactor : 1
        }, or._onstereo = Wr.onstereo ? [{
          Fn: Wr.onstereo
        }] : [], or._onpos = Wr.onpos ? [{
          Fn: Wr.onpos
        }] : [], or._onorientation = Wr.onorientation ? [{
          Fn: Wr.onorientation
        }] : [], rr.call(this, Wr)
      }), Howl.prototype.stereo = function(rr, or) {
        var mr = this;
        if (!mr._webAudio) return mr;
        if ("loaded" !== mr._state) return mr._queue.push({
          event: "stereo",
          action: function() {
            mr.stereo(rr, or)
          }
        }), mr;
        var xr = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof or) {
          if ("number" !== typeof rr) return mr._stereo;
          mr._stereo = rr, mr._pos = [rr, 0, 0]
        }
        for (var Vr = mr._getSoundIds(or), Zr = 0; Zr < Vr.length; Zr++) {
          var dr = mr._soundById(Vr[Zr]);
          if (dr) {
            if ("number" !== typeof rr) return dr._stereo;
            dr._stereo = rr, dr._pos = [rr, 0, 0], dr._node && (dr._pannerAttr.panningModel = "equalpower", dr._panner && dr._panner.pan || Wr(dr, xr), "spatial" === xr ? "undefined" !== typeof dr._panner.positionX ? (dr._panner.positionX.setValueAtTime(rr, Howler.ctx.currentTime), dr._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), dr._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : dr._panner.setPosition(rr, 0, 0) : dr._panner.pan.setValueAtTime(rr, Howler.ctx.currentTime)), mr._emit("stereo", dr._id)
          }
        }
        return mr
      }, Howl.prototype.pos = function(rr, or, mr, xr) {
        var Vr = this;
        if (!Vr._webAudio) return Vr;
        if ("loaded" !== Vr._state) return Vr._queue.push({
          event: "pos",
          action: function() {
            Vr.pos(rr, or, mr, xr)
          }
        }), Vr;
        if (or = "number" !== typeof or ? 0 : or, mr = "number" !== typeof mr ? -.5 : mr, "undefined" === typeof xr) {
          if ("number" !== typeof rr) return Vr._pos;
          Vr._pos = [rr, or, mr]
        }
        for (var Zr = Vr._getSoundIds(xr), dr = 0; dr < Zr.length; dr++) {
          var Rr = Vr._soundById(Zr[dr]);
          if (Rr) {
            if ("number" !== typeof rr) return Rr._pos;
            Rr._pos = [rr, or, mr], Rr._node && (Rr._panner && !Rr._panner.pan || Wr(Rr, "spatial"), "undefined" !== typeof Rr._panner.positionX ? (Rr._panner.positionX.setValueAtTime(rr, Howler.ctx.currentTime), Rr._panner.positionY.setValueAtTime(or, Howler.ctx.currentTime), Rr._panner.positionZ.setValueAtTime(mr, Howler.ctx.currentTime)) : Rr._panner.setPosition(rr, or, mr)), Vr._emit("pos", Rr._id)
          }
        }
        return Vr
      }, Howl.prototype.orientation = function(rr, or, mr, xr) {
        var Vr = this;
        if (!Vr._webAudio) return Vr;
        if ("loaded" !== Vr._state) return Vr._queue.push({
          event: "orientation",
          action: function() {
            Vr.orientation(rr, or, mr, xr)
          }
        }), Vr;
        if (or = "number" !== typeof or ? Vr._orientation[1] : or, mr = "number" !== typeof mr ? Vr._orientation[2] : mr, "undefined" === typeof xr) {
          if ("number" !== typeof rr) return Vr._orientation;
          Vr._orientation = [rr, or, mr]
        }
        for (var Zr = Vr._getSoundIds(xr), dr = 0; dr < Zr.length; dr++) {
          var Rr = Vr._soundById(Zr[dr]);
          if (Rr) {
            if ("number" !== typeof rr) return Rr._orientation;
            Rr._orientation = [rr, or, mr], Rr._node && (Rr._panner || (Rr._pos || (Rr._pos = Vr._pos || [0, 0, -.5]), Wr(Rr, "spatial")), "undefined" !== typeof Rr._panner.orientationX ? (Rr._panner.orientationX.setValueAtTime(rr, Howler.ctx.currentTime), Rr._panner.orientationY.setValueAtTime(or, Howler.ctx.currentTime), Rr._panner.orientationZ.setValueAtTime(mr, Howler.ctx.currentTime)) : Rr._panner.setOrientation(rr, or, mr)), Vr._emit("orientation", Rr._id)
          }
        }
        return Vr
      }, Howl.prototype.pannerAttr = function() {
        var rr, or, mr, xr = this,
          Vr = arguments;
        if (!xr._webAudio) return xr;
        if (0 === Vr.length) return xr._pannerAttr;
        if (1 === Vr.length) {
          if ("object" !== typeof Vr[0]) return (mr = xr._soundById(parseInt(Vr[0], 10))) ? mr._pannerAttr : xr._pannerAttr;
          rr = Vr[0], "undefined" === typeof or && (rr.pannerAttr || (rr.pannerAttr = {
            coneInnerAngle: rr.coneInnerAngle,
            coneOuterAngle: rr.coneOuterAngle,
            coneOuterGain: rr.coneOuterGain,
            distanceModel: rr.distanceModel,
            maxDistance: rr.maxDistance,
            refDistance: rr.refDistance,
            rolloffFactor: rr.rolloffFactor,
            panningModel: rr.panningModel
          }), xr._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof rr.pannerAttr.coneInnerAngle ? rr.pannerAttr.coneInnerAngle : xr._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof rr.pannerAttr.coneOuterAngle ? rr.pannerAttr.coneOuterAngle : xr._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof rr.pannerAttr.coneOuterGain ? rr.pannerAttr.coneOuterGain : xr._coneOuterGain,
            distanceModel: "undefined" !== typeof rr.pannerAttr.distanceModel ? rr.pannerAttr.distanceModel : xr._distanceModel,
            maxDistance: "undefined" !== typeof rr.pannerAttr.maxDistance ? rr.pannerAttr.maxDistance : xr._maxDistance,
            refDistance: "undefined" !== typeof rr.pannerAttr.refDistance ? rr.pannerAttr.refDistance : xr._refDistance,
            rolloffFactor: "undefined" !== typeof rr.pannerAttr.rolloffFactor ? rr.pannerAttr.rolloffFactor : xr._rolloffFactor,
            panningModel: "undefined" !== typeof rr.pannerAttr.panningModel ? rr.pannerAttr.panningModel : xr._panningModel
          })
        } else 2 === Vr.length && (rr = Vr[0], or = parseInt(Vr[1], 10));
        for (var Zr = xr._getSoundIds(or), dr = 0; dr < Zr.length; dr++)
          if (mr = xr._soundById(Zr[dr])) {
            var Rr = mr._pannerAttr;
            Rr = {
              coneInnerAngle: "undefined" !== typeof rr.coneInnerAngle ? rr.coneInnerAngle : Rr.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof rr.coneOuterAngle ? rr.coneOuterAngle : Rr.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof rr.coneOuterGain ? rr.coneOuterGain : Rr.coneOuterGain,
              distanceModel: "undefined" !== typeof rr.distanceModel ? rr.distanceModel : Rr.distanceModel,
              maxDistance: "undefined" !== typeof rr.maxDistance ? rr.maxDistance : Rr.maxDistance,
              refDistance: "undefined" !== typeof rr.refDistance ? rr.refDistance : Rr.refDistance,
              rolloffFactor: "undefined" !== typeof rr.rolloffFactor ? rr.rolloffFactor : Rr.rolloffFactor,
              panningModel: "undefined" !== typeof rr.panningModel ? rr.panningModel : Rr.panningModel
            };
            var gr = mr._panner;
            gr ? (gr.coneInnerAngle = Rr.coneInnerAngle, gr.coneOuterAngle = Rr.coneOuterAngle, gr.coneOuterGain = Rr.coneOuterGain, gr.distanceModel = Rr.distanceModel, gr.maxDistance = Rr.maxDistance, gr.refDistance = Rr.refDistance, gr.rolloffFactor = Rr.rolloffFactor, gr.panningModel = Rr.panningModel) : (mr._pos || (mr._pos = xr._pos || [0, 0, -.5]), Wr(mr, "spatial"))
          } return xr
      }, Sound.prototype.init = function(rr) {
        return function() {
          var Wr = this,
            or = Wr._parent;
          Wr._orientation = or._orientation, Wr._stereo = or._stereo, Wr._pos = or._pos, Wr._pannerAttr = or._pannerAttr, rr.call(this), Wr._stereo ? or.stereo(Wr._stereo) : Wr._pos && or.pos(Wr._pos[0], Wr._pos[1], Wr._pos[2], Wr._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(rr) {
        return function() {
          var Wr = this,
            or = Wr._parent;
          return Wr._orientation = or._orientation, Wr._stereo = or._stereo, Wr._pos = or._pos, Wr._pannerAttr = or._pannerAttr, Wr._stereo ? or.stereo(Wr._stereo) : Wr._pos ? or.pos(Wr._pos[0], Wr._pos[1], Wr._pos[2], Wr._id) : Wr._panner && (Wr._panner.disconnect(0), Wr._panner = void 0, or._refreshBuffer(Wr)), rr.call(this)
        }
      }(Sound.prototype.reset);
      var Wr = function(rr, Wr) {
        "spatial" === (Wr = Wr || "spatial") ? (rr._panner = Howler.ctx.createPanner(), rr._panner.coneInnerAngle = rr._pannerAttr.coneInnerAngle, rr._panner.coneOuterAngle = rr._pannerAttr.coneOuterAngle, rr._panner.coneOuterGain = rr._pannerAttr.coneOuterGain, rr._panner.distanceModel = rr._pannerAttr.distanceModel, rr._panner.maxDistance = rr._pannerAttr.maxDistance, rr._panner.refDistance = rr._pannerAttr.refDistance, rr._panner.rolloffFactor = rr._pannerAttr.rolloffFactor, rr._panner.panningModel = rr._pannerAttr.panningModel, "undefined" !== typeof rr._panner.positionX ? (rr._panner.positionX.setValueAtTime(rr._pos[0], Howler.ctx.currentTime), rr._panner.positionY.setValueAtTime(rr._pos[1], Howler.ctx.currentTime), rr._panner.positionZ.setValueAtTime(rr._pos[2], Howler.ctx.currentTime)) : rr._panner.setPosition(rr._pos[0], rr._pos[1], rr._pos[2]), "undefined" !== typeof rr._panner.orientationX ? (rr._panner.orientationX.setValueAtTime(rr._orientation[0], Howler.ctx.currentTime), rr._panner.orientationY.setValueAtTime(rr._orientation[1], Howler.ctx.currentTime), rr._panner.orientationZ.setValueAtTime(rr._orientation[2], Howler.ctx.currentTime)) : rr._panner.setOrientation(rr._orientation[0], rr._orientation[1], rr._orientation[2])) : (rr._panner = Howler.ctx.createStereoPanner(), rr._panner.pan.setValueAtTime(rr._stereo, Howler.ctx.currentTime)), rr._panner.connect(rr._node), rr.sn || rr._parent.pause(rr._id, !0).play(rr._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);