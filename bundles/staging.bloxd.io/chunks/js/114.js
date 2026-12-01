/*! For license information please see 2goem.114.017e5cc4.chunk.js.LICENSE.txt */
export const id = 114;
export const ids = [114];
export const modules = {
  6034: (xx, Hx, Ox) => {
    var rx;
    ! function() {
      var Kx = function() {
        this.init()
      };
      Kx.prototype = {
        init: function() {
          var xx = this || hx;
          return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, xx.masterGain = null, xx.noAudio = !1, xx.usingWebAudio = !0, xx.autoSuspend = !0, xx.ctx = null, xx.autoUnlock = !0, xx._setup(), xx
        },
        volume: function(xx) {
          var Hx = this || hx;
          if (xx = parseFloat(xx), Hx.ctx || Xx(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
            if (Hx._volume = xx, Hx._muted) return Hx;
            Hx.usingWebAudio && Hx.masterGain.gain.setValueAtTime(xx, hx.ctx.currentTime);
            for (var Ox = 0; Ox < Hx._howls.length; Ox++)
              if (!Hx._howls[Ox]._webAudio)
                for (var rx = Hx._howls[Ox]._getSoundIds(), Kx = 0; Kx < rx.length; Kx++) {
                  var cx = Hx._howls[Ox]._soundById(rx[Kx]);
                  cx && cx._node && (cx._node.volume = cx._volume * xx)
                }
            return Hx
          }
          return Hx._volume
        },
        mute: function(xx) {
          var Hx = this || hx;
          Hx.ctx || Xx(), Hx._muted = xx, Hx.usingWebAudio && Hx.masterGain.gain.setValueAtTime(xx ? 0 : Hx._volume, hx.ctx.currentTime);
          for (var Ox = 0; Ox < Hx._howls.length; Ox++)
            if (!Hx._howls[Ox]._webAudio)
              for (var rx = Hx._howls[Ox]._getSoundIds(), Kx = 0; Kx < rx.length; Kx++) {
                var cx = Hx._howls[Ox]._soundById(rx[Kx]);
                cx && cx._node && (cx._node.muted = !!xx || cx._muted)
              }
          return Hx
        },
        stop: function() {
          for (var xx = this || hx, Hx = 0; Hx < xx._howls.length; Hx++) xx._howls[Hx].stop();
          return xx
        },
        unload: function() {
          for (var xx = this || hx, Hx = xx._howls.length - 1; Hx >= 0; Hx--) xx._howls[Hx].unload();
          return xx.usingWebAudio && xx.ctx && "undefined" !== typeof xx.ctx.close && (xx.ctx.close(), xx.ctx = null, Xx()), xx
        },
        codecs: function(xx) {
          return (this || hx)._codecs[xx.replace(/^x-/, "")]
        },
        _setup: function() {
          var xx = this || hx;
          if (xx.state = xx.ctx && xx.ctx.state || "suspended", xx._autoSuspend(), !xx.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (xx._canPlayEvent = "canplay")
            } catch (Hx) {
              xx.noAudio = !0
            } else xx.noAudio = !0;
          try {
            (new Audio).muted && (xx.noAudio = !0)
          } catch (Hx) {}
          return xx.noAudio || xx._setupCodecs(), xx
        },
        _setupCodecs: function() {
          var xx = this || hx,
            Hx = null;
          try {
            Hx = "undefined" !== typeof Audio ? new Audio : null
          } catch (Dx) {
            return xx
          }
          if (!Hx || "function" !== typeof Hx.canPlayType) return xx;
          var Ox = Hx.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            rx = xx._navigator ? xx._navigator.userAgent : "",
            Kx = rx.match(/OPR\/([0-6].)/g),
            cx = Kx && parseInt(Kx[0].split("/")[1], 10) < 33,
            Jx = -1 !== rx.indexOf("Safari") && -1 === rx.indexOf("Chrome"),
            tx = rx.match(/Version\/(.*?) /),
            Sx = Jx && tx && parseInt(tx[1], 10) < 15;
          return xx._codecs = {
            mp3: !(cx || !Ox && !Hx.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Ox,
            opus: !!Hx.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Hx.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Hx.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Hx.canPlayType('audio/wav; codecs="1"') || Hx.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Hx.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Hx.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Hx.canPlayType("audio/x-m4a;") || Hx.canPlayType("audio/m4a;") || Hx.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Hx.canPlayType("audio/x-m4b;") || Hx.canPlayType("audio/m4b;") || Hx.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Hx.canPlayType("audio/x-mp4;") || Hx.canPlayType("audio/mp4;") || Hx.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Sx || !Hx.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Sx || !Hx.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Hx.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Hx.canPlayType("audio/x-flac;") || Hx.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, xx
        },
        _unlockAudio: function() {
          var xx = this || hx;
          if (!xx._audioUnlocked && xx.ctx) {
            xx._audioUnlocked = !1, xx.autoUnlock = !1, xx._mobileUnloaded || 44100 === xx.ctx.sampleRate || (xx._mobileUnloaded = !0, xx.unload()), xx._scratchBuffer = xx.ctx.createBuffer(1, 1, 22050);
            var Hx = function(Ox) {
              for (; xx._html5AudioPool.length < xx.html5PoolSize;) try {
                var rx = new Audio;
                rx._unlocked = !0, xx._releaseHtml5Audio(rx)
              } catch (Ox) {
                xx.noAudio = !0;
                break
              }
              for (var Kx = 0; Kx < xx._howls.length; Kx++)
                if (!xx._howls[Kx]._webAudio)
                  for (var hx = xx._howls[Kx]._getSoundIds(), cx = 0; cx < hx.length; cx++) {
                    var Jx = xx._howls[Kx]._soundById(hx[cx]);
                    Jx && Jx._node && !Jx._node._unlocked && (Jx._node._unlocked = !0, Jx._node.load())
                  }
              xx._autoResume();
              var tx = xx.ctx.createBufferSource();
              tx.buffer = xx._scratchBuffer, tx.connect(xx.ctx.destination), "undefined" === typeof tx.start ? tx.noteOn(0) : tx.start(0), "function" === typeof xx.ctx.resume && xx.ctx.resume(), tx.onended = function() {
                tx.disconnect(0), xx._audioUnlocked = !0, document.removeEventListener("touchstart", Hx, !0), document.removeEventListener("touchend", Hx, !0), document.removeEventListener("click", Hx, !0), document.removeEventListener("keydown", Hx, !0);
                for (var Ox = 0; Ox < xx._howls.length; Ox++) xx._howls[Ox]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Hx, !0), document.addEventListener("touchend", Hx, !0), document.addEventListener("click", Hx, !0), document.addEventListener("keydown", Hx, !0), xx
          }
        },
        _obtainHtml5Audio: function() {
          var xx = this || hx;
          if (xx._html5AudioPool.length) return xx._html5AudioPool.pop();
          var Hx = (new Audio).play();
          return Hx && "undefined" !== typeof Promise && (Hx instanceof Promise || "function" === typeof Hx.then) && Hx.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(xx) {
          var Hx = this || hx;
          return xx._unlocked && Hx._html5AudioPool.push(xx), Hx
        },
        _autoSuspend: function() {
          var xx = this;
          if (xx.autoSuspend && xx.ctx && "undefined" !== typeof xx.ctx.suspend && hx.usingWebAudio) {
            for (var Hx = 0; Hx < xx._howls.length; Hx++)
              if (xx._howls[Hx]._webAudio)
                for (var Ox = 0; Ox < xx._howls[Hx]._sounds.length; Ox++)
                  if (!xx._howls[Hx]._sounds[Ox].vo) return xx;
            return xx._suspendTimer && clearTimeout(xx._suspendTimer), xx._suspendTimer = setTimeout((function() {
              if (xx.autoSuspend) {
                xx._suspendTimer = null, xx.state = "suspending";
                var Hx = function() {
                  xx.state = "suspended", xx._resumeAfterSuspend && (delete xx._resumeAfterSuspend, xx._autoResume())
                };
                xx.ctx.suspend().then(Hx, Hx)
              }
            }), 3e4), xx
          }
        },
        _autoResume: function() {
          var xx = this;
          if (xx.ctx && "undefined" !== typeof xx.ctx.resume && hx.usingWebAudio) return "running" === xx.state && "interrupted" !== xx.ctx.state && xx._suspendTimer ? (clearTimeout(xx._suspendTimer), xx._suspendTimer = null) : "suspended" === xx.state || "running" === xx.state && "interrupted" === xx.ctx.state ? (xx.ctx.resume().then((function() {
            xx.state = "running";
            for (var Hx = 0; Hx < xx._howls.length; Hx++) xx._howls[Hx]._emit("resume")
          })), xx._suspendTimer && (clearTimeout(xx._suspendTimer), xx._suspendTimer = null)) : "suspending" === xx.state && (xx._resumeAfterSuspend = !0), xx
        }
      };
      var hx = new Kx,
        cx = function(xx) {
          xx.src && 0 !== xx.src.length ? this.init(xx) : console.error("An array of source files must be passed with any new Howl.")
        };
      cx.prototype = {
        init: function(xx) {
          var Hx = this;
          return hx.ctx || Xx(), Hx._autoplay = xx.autoplay || !1, Hx._format = "string" !== typeof xx.format ? xx.format : [xx.format], Hx._html5 = xx.html5 || !1, Hx._muted = xx.mute || !1, Hx._loop = xx.loop || !1, Hx._pool = xx.pool || 5, Hx._preload = "boolean" !== typeof xx.preload && "metadata" !== xx.preload || xx.preload, Hx._rate = xx.rate || 1, Hx._sprite = xx.sprite || {}, Hx._src = "string" !== typeof xx.src ? xx.src : [xx.src], Hx._volume = void 0 !== xx.volume ? xx.volume : 1, Hx._xhr = {
            method: xx.xhr && xx.xhr.method ? xx.xhr.method : "GET",
            headers: xx.xhr && xx.xhr.headers ? xx.xhr.headers : null,
            withCredentials: !(!xx.xhr || !xx.xhr.withCredentials) && xx.xhr.withCredentials
          }, Hx._duration = 0, Hx._state = "unloaded", Hx._sounds = [], Hx._endTimers = {}, Hx._queue = [], Hx._playLock = !1, Hx._onend = xx.onend ? [{
            Go: xx.onend
          }] : [], Hx._onfade = xx.onfade ? [{
            Go: xx.onfade
          }] : [], Hx._onload = xx.onload ? [{
            Go: xx.onload
          }] : [], Hx._onloaderror = xx.onloaderror ? [{
            Go: xx.onloaderror
          }] : [], Hx._onplayerror = xx.onplayerror ? [{
            Go: xx.onplayerror
          }] : [], Hx._onpause = xx.onpause ? [{
            Go: xx.onpause
          }] : [], Hx._onplay = xx.onplay ? [{
            Go: xx.onplay
          }] : [], Hx._onstop = xx.onstop ? [{
            Go: xx.onstop
          }] : [], Hx._onmute = xx.onmute ? [{
            Go: xx.onmute
          }] : [], Hx._onvolume = xx.onvolume ? [{
            Go: xx.onvolume
          }] : [], Hx._onrate = xx.onrate ? [{
            Go: xx.onrate
          }] : [], Hx._onseek = xx.onseek ? [{
            Go: xx.onseek
          }] : [], Hx._onunlock = xx.onunlock ? [{
            Go: xx.onunlock
          }] : [], Hx._onresume = [], Hx._webAudio = hx.usingWebAudio && !Hx._html5, "undefined" !== typeof hx.ctx && hx.ctx && hx.autoUnlock && hx._unlockAudio(), hx._howls.push(Hx), Hx._autoplay && Hx._queue.push({
            event: "play",
            action: function() {
              Hx.play()
            }
          }), Hx._preload && "none" !== Hx._preload && Hx.load(), Hx
        },
        load: function() {
          var xx = this,
            Hx = null;
          if (hx.noAudio) xx._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof xx._src && (xx._src = [xx._src]);
            for (var Ox = 0; Ox < xx._src.length; Ox++) {
              var rx, Kx;
              if (xx._format && xx._format[Ox]) rx = xx._format[Ox];
              else {
                if ("string" !== typeof(Kx = xx._src[Ox])) {
                  xx._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(rx = /^data:audio\/([^;,]+);/i.exec(Kx)) || (rx = /\.([^.]+)$/.exec(Kx.split("?", 1)[0])), rx && (rx = rx[1].toLowerCase())
              }
              if (rx || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), rx && hx.codecs(rx)) {
                Hx = xx._src[Ox];
                break
              }
            }
            if (Hx) return xx._src = Hx, xx._state = "loading", "https:" === window.location.protocol && "http:" === Hx.slice(0, 5) && (xx._html5 = !0, xx._webAudio = !1), new Jx(xx), xx._webAudio && Sx(xx), xx;
            xx._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(xx, Hx) {
          var Ox = this,
            rx = null;
          if ("number" === typeof xx) rx = xx, xx = null;
          else {
            if ("string" === typeof xx && "loaded" === Ox._state && !Ox._sprite[xx]) return null;
            if ("undefined" === typeof xx && (xx = "__default", !Ox._playLock)) {
              for (var Kx = 0, cx = 0; cx < Ox._sounds.length; cx++) Ox._sounds[cx].vo && !Ox._sounds[cx]._ended && (Kx++, rx = Ox._sounds[cx]._id);
              1 === Kx ? xx = null : rx = null
            }
          }
          var Jx = rx ? Ox._soundById(rx) : Ox._inactiveSound();
          if (!Jx) return null;
          if (rx && !xx && (xx = Jx._sprite || "__default"), "loaded" !== Ox._state) {
            Jx._sprite = xx, Jx._ended = !1;
            var tx = Jx._id;
            return Ox._queue.push({
              event: "play",
              action: function() {
                Ox.play(tx)
              }
            }), tx
          }
          if (rx && !Jx.vo) return Hx || Ox._loadQueue("play"), Jx._id;
          Ox._webAudio && hx._autoResume();
          var Sx = Math.max(0, Jx._seek > 0 ? Jx._seek : Ox._sprite[xx][0] / 1e3),
            Dx = Math.max(0, (Ox._sprite[xx][0] + Ox._sprite[xx][1]) / 1e3 - Sx),
            ox = 1e3 * Dx / Math.abs(Jx._rate),
            ix = Ox._sprite[xx][0] / 1e3,
            Xx = (Ox._sprite[xx][0] + Ox._sprite[xx][1]) / 1e3;
          Jx._sprite = xx, Jx._ended = !1;
          var Ix = function() {
            Jx.vo = !1, Jx._seek = Sx, Jx._start = ix, Jx._stop = Xx, Jx._loop = !(!Jx._loop && !Ox._sprite[xx][2])
          };
          if (!(Sx >= Xx)) {
            var jx = Jx._node;
            if (Ox._webAudio) {
              var Nx = function() {
                Ox._playLock = !1, Ix(), Ox._refreshBuffer(Jx);
                var xx = Jx._muted || Ox._muted ? 0 : Jx._volume;
                jx.gain.setValueAtTime(xx, hx.ctx.currentTime), Jx._playStart = hx.ctx.currentTime, "undefined" === typeof jx.bufferSource.start ? Jx._loop ? jx.bufferSource.noteGrainOn(0, Sx, 86400) : jx.bufferSource.noteGrainOn(0, Sx, Dx) : Jx._loop ? jx.bufferSource.start(0, Sx, 86400) : jx.bufferSource.start(0, Sx, Dx), ox !== 1 / 0 && (Ox._endTimers[Jx._id] = setTimeout(Ox._ended.bind(Ox, Jx), ox)), Hx || setTimeout((function() {
                  Ox._emit("play", Jx._id), Ox._loadQueue()
                }), 0)
              };
              "running" === hx.state && "interrupted" !== hx.ctx.state ? Nx() : (Ox._playLock = !0, Ox.once("resume", Nx), Ox._clearTimer(Jx._id))
            } else {
              var Ax = function() {
                jx.currentTime = Sx, jx.muted = Jx._muted || Ox._muted || hx._muted || jx.muted, jx.volume = Jx._volume * hx.volume(), jx.playbackRate = Jx._rate;
                try {
                  var rx = jx.play();
                  if (rx && "undefined" !== typeof Promise && (rx instanceof Promise || "function" === typeof rx.then) ? (Ox._playLock = !0, Ix(), rx.then((function() {
                      Ox._playLock = !1, jx._unlocked = !0, Hx ? Ox._loadQueue() : Ox._emit("play", Jx._id)
                    })).catch((function() {
                      Ox._playLock = !1, Ox._emit("playerror", Jx._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Jx._ended = !0, Jx.vo = !0
                    }))) : Hx || (Ox._playLock = !1, Ix(), Ox._emit("play", Jx._id)), jx.playbackRate = Jx._rate, jx.paused) return void Ox._emit("playerror", Jx._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== xx || Jx._loop ? Ox._endTimers[Jx._id] = setTimeout(Ox._ended.bind(Ox, Jx), ox) : (Ox._endTimers[Jx._id] = function() {
                    Ox._ended(Jx), jx.removeEventListener("ended", Ox._endTimers[Jx._id], !1)
                  }, jx.addEventListener("ended", Ox._endTimers[Jx._id], !1))
                } catch (Kx) {
                  Ox._emit("playerror", Jx._id, Kx)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === jx.src && (jx.src = Ox._src, jx.load());
              var fx = window && window.ejecta || !jx.readyState && hx._navigator.isCocoonJS;
              if (jx.readyState >= 3 || fx) Ax();
              else {
                Ox._playLock = !0, Ox._state = "loading";
                var Tx = function() {
                  Ox._state = "loaded", Ax(), jx.removeEventListener(hx._canPlayEvent, Tx, !1)
                };
                jx.addEventListener(hx._canPlayEvent, Tx, !1), Ox._clearTimer(Jx._id)
              }
            }
            return Jx._id
          }
          Ox._ended(Jx)
        },
        pause: function(xx) {
          var Hx = this;
          if ("loaded" !== Hx._state || Hx._playLock) return Hx._queue.push({
            event: "pause",
            action: function() {
              Hx.pause(xx)
            }
          }), Hx;
          for (var Ox = Hx._getSoundIds(xx), rx = 0; rx < Ox.length; rx++) {
            Hx._clearTimer(Ox[rx]);
            var Kx = Hx._soundById(Ox[rx]);
            if (Kx && !Kx.vo && (Kx._seek = Hx.seek(Ox[rx]), Kx._rateSeek = 0, Kx.vo = !0, Hx._stopFade(Ox[rx]), Kx._node))
              if (Hx._webAudio) {
                if (!Kx._node.bufferSource) continue;
                "undefined" === typeof Kx._node.bufferSource.stop ? Kx._node.bufferSource.noteOff(0) : Kx._node.bufferSource.stop(0), Hx._cleanBuffer(Kx._node)
              } else isNaN(Kx._node.duration) && Kx._node.duration !== 1 / 0 || Kx._node.pause();
            arguments[1] || Hx._emit("pause", Kx ? Kx._id : null)
          }
          return Hx
        },
        stop: function(xx, Hx) {
          var Ox = this;
          if ("loaded" !== Ox._state || Ox._playLock) return Ox._queue.push({
            event: "stop",
            action: function() {
              Ox.stop(xx)
            }
          }), Ox;
          for (var rx = Ox._getSoundIds(xx), Kx = 0; Kx < rx.length; Kx++) {
            Ox._clearTimer(rx[Kx]);
            var hx = Ox._soundById(rx[Kx]);
            hx && (hx._seek = hx._start || 0, hx._rateSeek = 0, hx.vo = !0, hx._ended = !0, Ox._stopFade(rx[Kx]), hx._node && (Ox._webAudio ? hx._node.bufferSource && ("undefined" === typeof hx._node.bufferSource.stop ? hx._node.bufferSource.noteOff(0) : hx._node.bufferSource.stop(0), Ox._cleanBuffer(hx._node)) : isNaN(hx._node.duration) && hx._node.duration !== 1 / 0 || (hx._node.currentTime = hx._start || 0, hx._node.pause(), hx._node.duration === 1 / 0 && Ox._clearSound(hx._node))), Hx || Ox._emit("stop", hx._id))
          }
          return Ox
        },
        mute: function(xx, Hx) {
          var Ox = this;
          if ("loaded" !== Ox._state || Ox._playLock) return Ox._queue.push({
            event: "mute",
            action: function() {
              Ox.mute(xx, Hx)
            }
          }), Ox;
          if ("undefined" === typeof Hx) {
            if ("boolean" !== typeof xx) return Ox._muted;
            Ox._muted = xx
          }
          for (var rx = Ox._getSoundIds(Hx), Kx = 0; Kx < rx.length; Kx++) {
            var cx = Ox._soundById(rx[Kx]);
            cx && (cx._muted = xx, cx._interval && Ox._stopFade(cx._id), Ox._webAudio && cx._node ? cx._node.gain.setValueAtTime(xx ? 0 : cx._volume, hx.ctx.currentTime) : cx._node && (cx._node.muted = !!hx._muted || xx), Ox._emit("mute", cx._id))
          }
          return Ox
        },
        volume: function() {
          var xx, Hx, Ox, rx = this,
            Kx = arguments;
          if (0 === Kx.length) return rx._volume;
          if (1 === Kx.length || 2 === Kx.length && "undefined" === typeof Kx[1] ? rx._getSoundIds().indexOf(Kx[0]) >= 0 ? Hx = parseInt(Kx[0], 10) : xx = parseFloat(Kx[0]) : Kx.length >= 2 && (xx = parseFloat(Kx[0]), Hx = parseInt(Kx[1], 10)), !("undefined" !== typeof xx && xx >= 0 && xx <= 1)) return (Ox = Hx ? rx._soundById(Hx) : rx._sounds[0]) ? Ox._volume : 0;
          if ("loaded" !== rx._state || rx._playLock) return rx._queue.push({
            event: "volume",
            action: function() {
              rx.volume.apply(rx, Kx)
            }
          }), rx;
          "undefined" === typeof Hx && (rx._volume = xx), Hx = rx._getSoundIds(Hx);
          for (var cx = 0; cx < Hx.length; cx++)(Ox = rx._soundById(Hx[cx])) && (Ox._volume = xx, Kx[2] || rx._stopFade(Hx[cx]), rx._webAudio && Ox._node && !Ox._muted ? Ox._node.gain.setValueAtTime(xx, hx.ctx.currentTime) : Ox._node && !Ox._muted && (Ox._node.volume = xx * hx.volume()), rx._emit("volume", Ox._id));
          return rx
        },
        fade: function(xx, Hx, Ox, rx) {
          var Kx = this;
          if ("loaded" !== Kx._state || Kx._playLock) return Kx._queue.push({
            event: "fade",
            action: function() {
              Kx.fade(xx, Hx, Ox, rx)
            }
          }), Kx;
          xx = Math.min(Math.max(0, parseFloat(xx)), 1), Hx = Math.min(Math.max(0, parseFloat(Hx)), 1), Ox = parseFloat(Ox), Kx.volume(xx, rx);
          for (var cx = Kx._getSoundIds(rx), Jx = 0; Jx < cx.length; Jx++) {
            var tx = Kx._soundById(cx[Jx]);
            if (tx) {
              if (rx || Kx._stopFade(cx[Jx]), Kx._webAudio && !tx._muted) {
                var Sx = hx.ctx.currentTime,
                  Dx = Sx + Ox / 1e3;
                tx._volume = xx, tx._node.gain.setValueAtTime(xx, Sx), tx._node.gain.linearRampToValueAtTime(Hx, Dx)
              }
              Kx._startFadeInterval(tx, xx, Hx, Ox, cx[Jx], "undefined" === typeof rx)
            }
          }
          return Kx
        },
        _startFadeInterval: function(xx, Hx, Ox, rx, Kx, hx) {
          var cx = this,
            Jx = Hx,
            tx = Ox - Hx,
            Sx = Math.abs(tx / .01),
            Dx = Math.max(4, Sx > 0 ? rx / Sx : rx),
            ox = Date.now();
          xx._fadeTo = Ox, xx._interval = setInterval((function() {
            var Kx = (Date.now() - ox) / rx;
            ox = Date.now(), Jx += tx * Kx, Jx = Math.round(100 * Jx) / 100, Jx = tx < 0 ? Math.max(Ox, Jx) : Math.min(Ox, Jx), cx._webAudio ? xx._volume = Jx : cx.volume(Jx, xx._id, !0), hx && (cx._volume = Jx), (Ox < Hx && Jx <= Ox || Ox > Hx && Jx >= Ox) && (clearInterval(xx._interval), xx._interval = null, xx._fadeTo = null, cx.volume(Ox, xx._id), cx._emit("fade", xx._id))
          }), Dx)
        },
        _stopFade: function(xx) {
          var Hx = this,
            Ox = Hx._soundById(xx);
          return Ox && Ox._interval && (Hx._webAudio && Ox._node.gain.cancelScheduledValues(hx.ctx.currentTime), clearInterval(Ox._interval), Ox._interval = null, Hx.volume(Ox._fadeTo, xx), Ox._fadeTo = null, Hx._emit("fade", xx)), Hx
        },
        loop: function() {
          var xx, Hx, Ox, rx = this,
            Kx = arguments;
          if (0 === Kx.length) return rx._loop;
          if (1 === Kx.length) {
            if ("boolean" !== typeof Kx[0]) return !!(Ox = rx._soundById(parseInt(Kx[0], 10))) && Ox._loop;
            xx = Kx[0], rx._loop = xx
          } else 2 === Kx.length && (xx = Kx[0], Hx = parseInt(Kx[1], 10));
          for (var hx = rx._getSoundIds(Hx), cx = 0; cx < hx.length; cx++)(Ox = rx._soundById(hx[cx])) && (Ox._loop = xx, rx._webAudio && Ox._node && Ox._node.bufferSource && (Ox._node.bufferSource.loop = xx, xx && (Ox._node.bufferSource.loopStart = Ox._start || 0, Ox._node.bufferSource.loopEnd = Ox._stop, rx.playing(hx[cx]) && (rx.pause(hx[cx], !0), rx.play(hx[cx], !0)))));
          return rx
        },
        rate: function() {
          var xx, Hx, Ox, rx = this,
            Kx = arguments;
          if (0 === Kx.length) Hx = rx._sounds[0]._id;
          else if (1 === Kx.length) {
            rx._getSoundIds().indexOf(Kx[0]) >= 0 ? Hx = parseInt(Kx[0], 10) : xx = parseFloat(Kx[0])
          } else 2 === Kx.length && (xx = parseFloat(Kx[0]), Hx = parseInt(Kx[1], 10));
          if ("number" !== typeof xx) return (Ox = rx._soundById(Hx)) ? Ox._rate : rx._rate;
          if ("loaded" !== rx._state || rx._playLock) return rx._queue.push({
            event: "rate",
            action: function() {
              rx.rate.apply(rx, Kx)
            }
          }), rx;
          "undefined" === typeof Hx && (rx._rate = xx), Hx = rx._getSoundIds(Hx);
          for (var cx = 0; cx < Hx.length; cx++)
            if (Ox = rx._soundById(Hx[cx])) {
              rx.playing(Hx[cx]) && (Ox._rateSeek = rx.seek(Hx[cx]), Ox._playStart = rx._webAudio ? hx.ctx.currentTime : Ox._playStart), Ox._rate = xx, rx._webAudio && Ox._node && Ox._node.bufferSource ? Ox._node.bufferSource.playbackRate.setValueAtTime(xx, hx.ctx.currentTime) : Ox._node && (Ox._node.playbackRate = xx);
              var Jx = rx.seek(Hx[cx]),
                tx = 1e3 * ((rx._sprite[Ox._sprite][0] + rx._sprite[Ox._sprite][1]) / 1e3 - Jx) / Math.abs(Ox._rate);
              !rx._endTimers[Hx[cx]] && Ox.vo || (rx._clearTimer(Hx[cx]), rx._endTimers[Hx[cx]] = setTimeout(rx._ended.bind(rx, Ox), tx)), rx._emit("rate", Ox._id)
            } return rx
        },
        seek: function() {
          var xx, Hx, Ox = this,
            rx = arguments;
          if (0 === rx.length) Ox._sounds.length && (Hx = Ox._sounds[0]._id);
          else if (1 === rx.length) {
            Ox._getSoundIds().indexOf(rx[0]) >= 0 ? Hx = parseInt(rx[0], 10) : Ox._sounds.length && (Hx = Ox._sounds[0]._id, xx = parseFloat(rx[0]))
          } else 2 === rx.length && (xx = parseFloat(rx[0]), Hx = parseInt(rx[1], 10));
          if ("undefined" === typeof Hx) return 0;
          if ("number" === typeof xx && ("loaded" !== Ox._state || Ox._playLock)) return Ox._queue.push({
            event: "seek",
            action: function() {
              Ox.seek.apply(Ox, rx)
            }
          }), Ox;
          var Kx = Ox._soundById(Hx);
          if (Kx) {
            if (!("number" === typeof xx && xx >= 0)) {
              if (Ox._webAudio) {
                var cx = Ox.playing(Hx) ? hx.ctx.currentTime - Kx._playStart : 0,
                  Jx = Kx._rateSeek ? Kx._rateSeek - Kx._seek : 0;
                return Kx._seek + (Jx + cx * Math.abs(Kx._rate))
              }
              return Kx._node.currentTime
            }
            var tx = Ox.playing(Hx);
            tx && Ox.pause(Hx, !0), Kx._seek = xx, Kx._ended = !1, Ox._clearTimer(Hx), Ox._webAudio || !Kx._node || isNaN(Kx._node.duration) || (Kx._node.currentTime = xx);
            var Sx = function() {
              tx && Ox.play(Hx, !0), Ox._emit("seek", Hx)
            };
            if (tx && !Ox._webAudio) {
              var Dx = function() {
                Ox._playLock ? setTimeout(Dx, 0) : Sx()
              };
              setTimeout(Dx, 0)
            } else Sx()
          }
          return Ox
        },
        playing: function(xx) {
          var Hx = this;
          if ("number" === typeof xx) {
            var Ox = Hx._soundById(xx);
            return !!Ox && !Ox.vo
          }
          for (var rx = 0; rx < Hx._sounds.length; rx++)
            if (!Hx._sounds[rx].vo) return !0;
          return !1
        },
        duration: function(xx) {
          var Hx = this,
            Ox = Hx._duration,
            rx = Hx._soundById(xx);
          return rx && (Ox = Hx._sprite[rx._sprite][1] / 1e3), Ox
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var xx = this, Hx = xx._sounds, Ox = 0; Ox < Hx.length; Ox++) Hx[Ox].vo || xx.stop(Hx[Ox]._id), xx._webAudio || (xx._clearSound(Hx[Ox]._node), Hx[Ox]._node.removeEventListener("error", Hx[Ox]._errorFn, !1), Hx[Ox]._node.removeEventListener(hx._canPlayEvent, Hx[Ox]._loadFn, !1), Hx[Ox]._node.removeEventListener("ended", Hx[Ox]._endFn, !1), hx._releaseHtml5Audio(Hx[Ox]._node)), delete Hx[Ox]._node, xx._clearTimer(Hx[Ox]._id);
          var rx = hx._howls.indexOf(xx);
          rx >= 0 && hx._howls.splice(rx, 1);
          var Kx = !0;
          for (Ox = 0; Ox < hx._howls.length; Ox++)
            if (hx._howls[Ox]._src === xx._src || xx._src.indexOf(hx._howls[Ox]._src) >= 0) {
              Kx = !1;
              break
            } return tx && Kx && delete tx[xx._src], hx.noAudio = !1, xx._state = "unloaded", xx._sounds = [], xx = null, null
        },
        on: function(xx, Hx, Ox, rx) {
          var Kx = this["_on" + xx];
          return "function" === typeof Hx && Kx.push(rx ? {
            id: Ox,
            Go: Hx,
            once: rx
          } : {
            id: Ox,
            Go: Hx
          }), this
        },
        off: function(xx, Hx, Ox) {
          var rx = this,
            Kx = rx["_on" + xx],
            hx = 0;
          if ("number" === typeof Hx && (Ox = Hx, Hx = null), Hx || Ox)
            for (hx = 0; hx < Kx.length; hx++) {
              var cx = Ox === Kx[hx].id;
              if (Hx === Kx[hx].Go && cx || !Hx && cx) {
                Kx.splice(hx, 1);
                break
              }
            } else if (xx) rx["_on" + xx] = [];
            else {
              var Jx = Object.keys(rx);
              for (hx = 0; hx < Jx.length; hx++) 0 === Jx[hx].indexOf("_on") && Array.isArray(rx[Jx[hx]]) && (rx[Jx[hx]] = [])
            } return rx
        },
        once: function(xx, Hx, Ox) {
          return this.on(xx, Hx, Ox, 1), this
        },
        _emit: function(xx, Hx, Ox) {
          for (var rx = this, Kx = rx["_on" + xx], hx = Kx.length - 1; hx >= 0; hx--) Kx[hx].id && Kx[hx].id !== Hx && "load" !== xx || (setTimeout(function(xx) {
            xx.call(this, Hx, Ox)
          }.bind(rx, Kx[hx].Go), 0), Kx[hx].once && rx.off(xx, Kx[hx].Go, Kx[hx].id));
          return rx._loadQueue(xx), rx
        },
        _loadQueue: function(xx) {
          var Hx = this;
          if (Hx._queue.length > 0) {
            var Ox = Hx._queue[0];
            Ox.event === xx && (Hx._queue.shift(), Hx._loadQueue()), xx || Ox.action()
          }
          return Hx
        },
        _ended: function(xx) {
          var Hx = this,
            Ox = xx._sprite;
          if (!Hx._webAudio && xx._node && !xx._node.paused && !xx._node.ended && xx._node.currentTime < xx._stop) return setTimeout(Hx._ended.bind(Hx, xx), 100), Hx;
          var rx = !(!xx._loop && !Hx._sprite[Ox][2]);
          if (Hx._emit("end", xx._id), !Hx._webAudio && rx && Hx.stop(xx._id, !0).play(xx._id), Hx._webAudio && rx) {
            Hx._emit("play", xx._id), xx._seek = xx._start || 0, xx._rateSeek = 0, xx._playStart = hx.ctx.currentTime;
            var Kx = 1e3 * (xx._stop - xx._start) / Math.abs(xx._rate);
            Hx._endTimers[xx._id] = setTimeout(Hx._ended.bind(Hx, xx), Kx)
          }
          return Hx._webAudio && !rx && (xx.vo = !0, xx._ended = !0, xx._seek = xx._start || 0, xx._rateSeek = 0, Hx._clearTimer(xx._id), Hx._cleanBuffer(xx._node), hx._autoSuspend()), Hx._webAudio || rx || Hx.stop(xx._id, !0), Hx
        },
        _clearTimer: function(xx) {
          var Hx = this;
          if (Hx._endTimers[xx]) {
            if ("function" !== typeof Hx._endTimers[xx]) clearTimeout(Hx._endTimers[xx]);
            else {
              var Ox = Hx._soundById(xx);
              Ox && Ox._node && Ox._node.removeEventListener("ended", Hx._endTimers[xx], !1)
            }
            delete Hx._endTimers[xx]
          }
          return Hx
        },
        _soundById: function(xx) {
          for (var Hx = this, Ox = 0; Ox < Hx._sounds.length; Ox++)
            if (xx === Hx._sounds[Ox]._id) return Hx._sounds[Ox];
          return null
        },
        _inactiveSound: function() {
          var xx = this;
          xx._drain();
          for (var Hx = 0; Hx < xx._sounds.length; Hx++)
            if (xx._sounds[Hx]._ended) return xx._sounds[Hx].reset();
          return new Jx(xx)
        },
        _drain: function() {
          var xx = this,
            Hx = xx._pool,
            Ox = 0,
            rx = 0;
          if (!(xx._sounds.length < Hx)) {
            for (rx = 0; rx < xx._sounds.length; rx++) xx._sounds[rx]._ended && Ox++;
            for (rx = xx._sounds.length - 1; rx >= 0; rx--) {
              if (Ox <= Hx) return;
              xx._sounds[rx]._ended && (xx._webAudio && xx._sounds[rx]._node && xx._sounds[rx]._node.disconnect(0), xx._sounds.splice(rx, 1), Ox--)
            }
          }
        },
        _getSoundIds: function(xx) {
          if ("undefined" === typeof xx) {
            for (var Hx = [], Ox = 0; Ox < this._sounds.length; Ox++) Hx.push(this._sounds[Ox]._id);
            return Hx
          }
          return [xx]
        },
        _refreshBuffer: function(xx) {
          return xx._node.bufferSource = hx.ctx.createBufferSource(), xx._node.bufferSource.buffer = tx[this._src], xx._panner ? xx._node.bufferSource.connect(xx._panner) : xx._node.bufferSource.connect(xx._node), xx._node.bufferSource.loop = xx._loop, xx._loop && (xx._node.bufferSource.loopStart = xx._start || 0, xx._node.bufferSource.loopEnd = xx._stop || 0), xx._node.bufferSource.playbackRate.setValueAtTime(xx._rate, hx.ctx.currentTime), this
        },
        _cleanBuffer: function(xx) {
          var Hx = hx._navigator && hx._navigator.vendor.indexOf("Apple") >= 0;
          if (hx._scratchBuffer && xx.bufferSource && (xx.bufferSource.onended = null, xx.bufferSource.disconnect(0), Hx)) try {
            xx.bufferSource.buffer = hx._scratchBuffer
          } catch (Ox) {}
          return xx.bufferSource = null, this
        },
        _clearSound: function(xx) {
          /MSIE |Trident\//.test(hx._navigator && hx._navigator.userAgent) || (xx.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Jx = function(xx) {
        this._parent = xx, this.init()
      };
      Jx.prototype = {
        init: function() {
          var xx = this,
            Hx = xx._parent;
          return xx._muted = Hx._muted, xx._loop = Hx._loop, xx._volume = Hx._volume, xx._rate = Hx._rate, xx._seek = 0, xx.vo = !0, xx._ended = !0, xx._sprite = "__default", xx._id = ++hx._counter, Hx._sounds.push(xx), xx.create(), xx
        },
        create: function() {
          var xx = this,
            Hx = xx._parent,
            Ox = hx._muted || xx._muted || xx._parent._muted ? 0 : xx._volume;
          return Hx._webAudio ? (xx._node = "undefined" === typeof hx.ctx.createGain ? hx.ctx.createGainNode() : hx.ctx.createGain(), xx._node.gain.setValueAtTime(Ox, hx.ctx.currentTime), xx._node.paused = !0, xx._node.connect(hx.masterGain)) : hx.noAudio || (xx._node = hx._obtainHtml5Audio(), xx._errorFn = xx._errorListener.bind(xx), xx._node.addEventListener("error", xx._errorFn, !1), xx._loadFn = xx._loadListener.bind(xx), xx._node.addEventListener(hx._canPlayEvent, xx._loadFn, !1), xx._endFn = xx._endListener.bind(xx), xx._node.addEventListener("ended", xx._endFn, !1), xx._node.src = Hx._src, xx._node.preload = !0 === Hx._preload ? "auto" : Hx._preload, xx._node.volume = Ox * hx.volume(), xx._node.load()), xx
        },
        reset: function() {
          var xx = this,
            Hx = xx._parent;
          return xx._muted = Hx._muted, xx._loop = Hx._loop, xx._volume = Hx._volume, xx._rate = Hx._rate, xx._seek = 0, xx._rateSeek = 0, xx.vo = !0, xx._ended = !0, xx._sprite = "__default", xx._id = ++hx._counter, xx
        },
        _errorListener: function() {
          var xx = this;
          xx._parent._emit("loaderror", xx._id, xx._node.error ? xx._node.error.code : 0), xx._node.removeEventListener("error", xx._errorFn, !1)
        },
        _loadListener: function() {
          var xx = this,
            Hx = xx._parent;
          Hx._duration = Math.ceil(10 * xx._node.duration) / 10, 0 === Object.keys(Hx._sprite).length && (Hx._sprite = {
            __default: [0, 1e3 * Hx._duration]
          }), "loaded" !== Hx._state && (Hx._state = "loaded", Hx._emit("load"), Hx._loadQueue()), xx._node.removeEventListener(hx._canPlayEvent, xx._loadFn, !1)
        },
        _endListener: function() {
          var xx = this,
            Hx = xx._parent;
          Hx._duration === 1 / 0 && (Hx._duration = Math.ceil(10 * xx._node.duration) / 10, Hx._sprite.__default[1] === 1 / 0 && (Hx._sprite.__default[1] = 1e3 * Hx._duration), Hx._ended(xx)), xx._node.removeEventListener("ended", xx._endFn, !1)
        }
      };
      var tx = {},
        Sx = function(xx) {
          var Hx = xx._src;
          if (tx[Hx]) return xx._duration = tx[Hx].duration, void ix(xx);
          if (/^data:[^;]+;base64,/.test(Hx)) {
            for (var Ox = atob(Hx.split(",")[1]), rx = new Uint8Array(Ox.length), Kx = 0; Kx < Ox.length; ++Kx) rx[Kx] = Ox.charCodeAt(Kx);
            ox(rx.buffer, xx)
          } else {
            var hx = new XMLHttpRequest;
            hx.open(xx._xhr.method, Hx, !0), hx.withCredentials = xx._xhr.withCredentials, hx.responseType = "arraybuffer", xx._xhr.headers && Object.keys(xx._xhr.headers).forEach((function(Hx) {
              hx.setRequestHeader(Hx, xx._xhr.headers[Hx])
            })), hx.onload = function() {
              var Hx = (hx.status + "")[0];
              "0" === Hx || "2" === Hx || "3" === Hx ? ox(hx.response, xx) : xx._emit("loaderror", null, "Failed loading audio file with status: " + hx.status + ".")
            }, hx.onerror = function() {
              xx._webAudio && (xx._html5 = !0, xx._webAudio = !1, xx._sounds = [], delete tx[Hx], xx.load())
            }, Dx(hx)
          }
        },
        Dx = function(xx) {
          try {
            xx.send()
          } catch (Hx) {
            xx.onerror()
          }
        },
        ox = function(xx, Hx) {
          var Ox = function() {
              Hx._emit("loaderror", null, "Decoding audio data failed.")
            },
            rx = function(xx) {
              xx && Hx._sounds.length > 0 ? (tx[Hx._src] = xx, ix(Hx, xx)) : Ox()
            };
          "undefined" !== typeof Promise && 1 === hx.ctx.decodeAudioData.length ? hx.ctx.decodeAudioData(xx).then(rx).catch(Ox) : hx.ctx.decodeAudioData(xx, rx, Ox)
        },
        ix = function(xx, Hx) {
          Hx && !xx._duration && (xx._duration = Hx.duration), 0 === Object.keys(xx._sprite).length && (xx._sprite = {
            __default: [0, 1e3 * xx._duration]
          }), "loaded" !== xx._state && (xx._state = "loaded", xx._emit("load"), xx._loadQueue())
        },
        Xx = function() {
          if (hx.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? hx.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? hx.ctx = new webkitAudioContext : hx.usingWebAudio = !1
            } catch (Kx) {
              hx.usingWebAudio = !1
            }
            hx.ctx || (hx.usingWebAudio = !1);
            var xx = /iP(hone|od|ad)/.test(hx._navigator && hx._navigator.platform),
              Hx = hx._navigator && hx._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Ox = Hx ? parseInt(Hx[1], 10) : null;
            if (xx && Ox && Ox < 9) {
              var rx = /safari/.test(hx._navigator && hx._navigator.userAgent.toLowerCase());
              hx._navigator && !rx && (hx.usingWebAudio = !1)
            }
            hx.usingWebAudio && (hx.masterGain = "undefined" === typeof hx.ctx.createGain ? hx.ctx.createGainNode() : hx.ctx.createGain(), hx.masterGain.gain.setValueAtTime(hx._muted ? 0 : hx._volume, hx.ctx.currentTime), hx.masterGain.connect(hx.ctx.destination)), hx._setup()
          }
        };
      void 0 === (rx = function() {
        return {
          Howler: hx,
          Howl: cx
        }
      }.apply(Hx, [])) || (xx.exports = rx), Hx.Howler = hx, Hx.Howl = cx, "undefined" !== typeof Ox.g ? (Ox.g.HowlerGlobal = Kx, Ox.g.Howler = hx, Ox.g.Howl = cx, Ox.g.Sound = Jx) : "undefined" !== typeof window && (window.HowlerGlobal = Kx, window.Howler = hx, window.Howl = cx, window.Sound = Jx)
    }(),
    function() {
      var xx;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(xx) {
        var Hx = this;
        if (!Hx.ctx || !Hx.ctx.listener) return Hx;
        for (var Ox = Hx._howls.length - 1; Ox >= 0; Ox--) Hx._howls[Ox].stereo(xx);
        return Hx
      }, HowlerGlobal.prototype.pos = function(xx, Hx, Ox) {
        var rx = this;
        return rx.ctx && rx.ctx.listener ? (Hx = "number" !== typeof Hx ? rx._pos[1] : Hx, Ox = "number" !== typeof Ox ? rx._pos[2] : Ox, "number" !== typeof xx ? rx._pos : (rx._pos = [xx, Hx, Ox], "undefined" !== typeof rx.ctx.listener.positionX ? (rx.ctx.listener.positionX.setTargetAtTime(rx._pos[0], Howler.ctx.currentTime, .1), rx.ctx.listener.positionY.setTargetAtTime(rx._pos[1], Howler.ctx.currentTime, .1), rx.ctx.listener.positionZ.setTargetAtTime(rx._pos[2], Howler.ctx.currentTime, .1)) : rx.ctx.listener.setPosition(rx._pos[0], rx._pos[1], rx._pos[2]), rx)) : rx
      }, HowlerGlobal.prototype.orientation = function(xx, Hx, Ox, rx, Kx, hx) {
        var cx = this;
        if (!cx.ctx || !cx.ctx.listener) return cx;
        var Jx = cx._orientation;
        return Hx = "number" !== typeof Hx ? Jx[1] : Hx, Ox = "number" !== typeof Ox ? Jx[2] : Ox, rx = "number" !== typeof rx ? Jx[3] : rx, Kx = "number" !== typeof Kx ? Jx[4] : Kx, hx = "number" !== typeof hx ? Jx[5] : hx, "number" !== typeof xx ? Jx : (cx._orientation = [xx, Hx, Ox, rx, Kx, hx], "undefined" !== typeof cx.ctx.listener.forwardX ? (cx.ctx.listener.forwardX.setTargetAtTime(xx, Howler.ctx.currentTime, .1), cx.ctx.listener.forwardY.setTargetAtTime(Hx, Howler.ctx.currentTime, .1), cx.ctx.listener.forwardZ.setTargetAtTime(Ox, Howler.ctx.currentTime, .1), cx.ctx.listener.upX.setTargetAtTime(rx, Howler.ctx.currentTime, .1), cx.ctx.listener.upY.setTargetAtTime(Kx, Howler.ctx.currentTime, .1), cx.ctx.listener.upZ.setTargetAtTime(hx, Howler.ctx.currentTime, .1)) : cx.ctx.listener.setOrientation(xx, Hx, Ox, rx, Kx, hx), cx)
      }, Howl.prototype.init = (xx = Howl.prototype.init, function(Hx) {
        var Ox = this;
        return Ox._orientation = Hx.orientation || [1, 0, 0], Ox._stereo = Hx.stereo || null, Ox._pos = Hx.pos || null, Ox._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Hx.coneInnerAngle ? Hx.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Hx.coneOuterAngle ? Hx.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Hx.coneOuterGain ? Hx.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Hx.distanceModel ? Hx.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Hx.maxDistance ? Hx.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Hx.panningModel ? Hx.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Hx.refDistance ? Hx.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Hx.rolloffFactor ? Hx.rolloffFactor : 1
        }, Ox._onstereo = Hx.onstereo ? [{
          Go: Hx.onstereo
        }] : [], Ox._onpos = Hx.onpos ? [{
          Go: Hx.onpos
        }] : [], Ox._onorientation = Hx.onorientation ? [{
          Go: Hx.onorientation
        }] : [], xx.call(this, Hx)
      }), Howl.prototype.stereo = function(xx, Ox) {
        var rx = this;
        if (!rx._webAudio) return rx;
        if ("loaded" !== rx._state) return rx._queue.push({
          event: "stereo",
          action: function() {
            rx.stereo(xx, Ox)
          }
        }), rx;
        var Kx = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Ox) {
          if ("number" !== typeof xx) return rx._stereo;
          rx._stereo = xx, rx._pos = [xx, 0, 0]
        }
        for (var hx = rx._getSoundIds(Ox), cx = 0; cx < hx.length; cx++) {
          var Jx = rx._soundById(hx[cx]);
          if (Jx) {
            if ("number" !== typeof xx) return Jx._stereo;
            Jx._stereo = xx, Jx._pos = [xx, 0, 0], Jx._node && (Jx._pannerAttr.panningModel = "equalpower", Jx._panner && Jx._panner.pan || Hx(Jx, Kx), "spatial" === Kx ? "undefined" !== typeof Jx._panner.positionX ? (Jx._panner.positionX.setValueAtTime(xx, Howler.ctx.currentTime), Jx._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Jx._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Jx._panner.setPosition(xx, 0, 0) : Jx._panner.pan.setValueAtTime(xx, Howler.ctx.currentTime)), rx._emit("stereo", Jx._id)
          }
        }
        return rx
      }, Howl.prototype.pos = function(xx, Ox, rx, Kx) {
        var hx = this;
        if (!hx._webAudio) return hx;
        if ("loaded" !== hx._state) return hx._queue.push({
          event: "pos",
          action: function() {
            hx.pos(xx, Ox, rx, Kx)
          }
        }), hx;
        if (Ox = "number" !== typeof Ox ? 0 : Ox, rx = "number" !== typeof rx ? -.5 : rx, "undefined" === typeof Kx) {
          if ("number" !== typeof xx) return hx._pos;
          hx._pos = [xx, Ox, rx]
        }
        for (var cx = hx._getSoundIds(Kx), Jx = 0; Jx < cx.length; Jx++) {
          var tx = hx._soundById(cx[Jx]);
          if (tx) {
            if ("number" !== typeof xx) return tx._pos;
            tx._pos = [xx, Ox, rx], tx._node && (tx._panner && !tx._panner.pan || Hx(tx, "spatial"), "undefined" !== typeof tx._panner.positionX ? (tx._panner.positionX.setValueAtTime(xx, Howler.ctx.currentTime), tx._panner.positionY.setValueAtTime(Ox, Howler.ctx.currentTime), tx._panner.positionZ.setValueAtTime(rx, Howler.ctx.currentTime)) : tx._panner.setPosition(xx, Ox, rx)), hx._emit("pos", tx._id)
          }
        }
        return hx
      }, Howl.prototype.orientation = function(xx, Ox, rx, Kx) {
        var hx = this;
        if (!hx._webAudio) return hx;
        if ("loaded" !== hx._state) return hx._queue.push({
          event: "orientation",
          action: function() {
            hx.orientation(xx, Ox, rx, Kx)
          }
        }), hx;
        if (Ox = "number" !== typeof Ox ? hx._orientation[1] : Ox, rx = "number" !== typeof rx ? hx._orientation[2] : rx, "undefined" === typeof Kx) {
          if ("number" !== typeof xx) return hx._orientation;
          hx._orientation = [xx, Ox, rx]
        }
        for (var cx = hx._getSoundIds(Kx), Jx = 0; Jx < cx.length; Jx++) {
          var tx = hx._soundById(cx[Jx]);
          if (tx) {
            if ("number" !== typeof xx) return tx._orientation;
            tx._orientation = [xx, Ox, rx], tx._node && (tx._panner || (tx._pos || (tx._pos = hx._pos || [0, 0, -.5]), Hx(tx, "spatial")), "undefined" !== typeof tx._panner.orientationX ? (tx._panner.orientationX.setValueAtTime(xx, Howler.ctx.currentTime), tx._panner.orientationY.setValueAtTime(Ox, Howler.ctx.currentTime), tx._panner.orientationZ.setValueAtTime(rx, Howler.ctx.currentTime)) : tx._panner.setOrientation(xx, Ox, rx)), hx._emit("orientation", tx._id)
          }
        }
        return hx
      }, Howl.prototype.pannerAttr = function() {
        var xx, Ox, rx, Kx = this,
          hx = arguments;
        if (!Kx._webAudio) return Kx;
        if (0 === hx.length) return Kx._pannerAttr;
        if (1 === hx.length) {
          if ("object" !== typeof hx[0]) return (rx = Kx._soundById(parseInt(hx[0], 10))) ? rx._pannerAttr : Kx._pannerAttr;
          xx = hx[0], "undefined" === typeof Ox && (xx.pannerAttr || (xx.pannerAttr = {
            coneInnerAngle: xx.coneInnerAngle,
            coneOuterAngle: xx.coneOuterAngle,
            coneOuterGain: xx.coneOuterGain,
            distanceModel: xx.distanceModel,
            maxDistance: xx.maxDistance,
            refDistance: xx.refDistance,
            rolloffFactor: xx.rolloffFactor,
            panningModel: xx.panningModel
          }), Kx._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof xx.pannerAttr.coneInnerAngle ? xx.pannerAttr.coneInnerAngle : Kx._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof xx.pannerAttr.coneOuterAngle ? xx.pannerAttr.coneOuterAngle : Kx._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof xx.pannerAttr.coneOuterGain ? xx.pannerAttr.coneOuterGain : Kx._coneOuterGain,
            distanceModel: "undefined" !== typeof xx.pannerAttr.distanceModel ? xx.pannerAttr.distanceModel : Kx._distanceModel,
            maxDistance: "undefined" !== typeof xx.pannerAttr.maxDistance ? xx.pannerAttr.maxDistance : Kx._maxDistance,
            refDistance: "undefined" !== typeof xx.pannerAttr.refDistance ? xx.pannerAttr.refDistance : Kx._refDistance,
            rolloffFactor: "undefined" !== typeof xx.pannerAttr.rolloffFactor ? xx.pannerAttr.rolloffFactor : Kx._rolloffFactor,
            panningModel: "undefined" !== typeof xx.pannerAttr.panningModel ? xx.pannerAttr.panningModel : Kx._panningModel
          })
        } else 2 === hx.length && (xx = hx[0], Ox = parseInt(hx[1], 10));
        for (var cx = Kx._getSoundIds(Ox), Jx = 0; Jx < cx.length; Jx++)
          if (rx = Kx._soundById(cx[Jx])) {
            var tx = rx._pannerAttr;
            tx = {
              coneInnerAngle: "undefined" !== typeof xx.coneInnerAngle ? xx.coneInnerAngle : tx.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof xx.coneOuterAngle ? xx.coneOuterAngle : tx.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof xx.coneOuterGain ? xx.coneOuterGain : tx.coneOuterGain,
              distanceModel: "undefined" !== typeof xx.distanceModel ? xx.distanceModel : tx.distanceModel,
              maxDistance: "undefined" !== typeof xx.maxDistance ? xx.maxDistance : tx.maxDistance,
              refDistance: "undefined" !== typeof xx.refDistance ? xx.refDistance : tx.refDistance,
              rolloffFactor: "undefined" !== typeof xx.rolloffFactor ? xx.rolloffFactor : tx.rolloffFactor,
              panningModel: "undefined" !== typeof xx.panningModel ? xx.panningModel : tx.panningModel
            };
            var Sx = rx._panner;
            Sx ? (Sx.coneInnerAngle = tx.coneInnerAngle, Sx.coneOuterAngle = tx.coneOuterAngle, Sx.coneOuterGain = tx.coneOuterGain, Sx.distanceModel = tx.distanceModel, Sx.maxDistance = tx.maxDistance, Sx.refDistance = tx.refDistance, Sx.rolloffFactor = tx.rolloffFactor, Sx.panningModel = tx.panningModel) : (rx._pos || (rx._pos = Kx._pos || [0, 0, -.5]), Hx(rx, "spatial"))
          } return Kx
      }, Sound.prototype.init = function(xx) {
        return function() {
          var Hx = this,
            Ox = Hx._parent;
          Hx._orientation = Ox._orientation, Hx._stereo = Ox._stereo, Hx._pos = Ox._pos, Hx._pannerAttr = Ox._pannerAttr, xx.call(this), Hx._stereo ? Ox.stereo(Hx._stereo) : Hx._pos && Ox.pos(Hx._pos[0], Hx._pos[1], Hx._pos[2], Hx._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(xx) {
        return function() {
          var Hx = this,
            Ox = Hx._parent;
          return Hx._orientation = Ox._orientation, Hx._stereo = Ox._stereo, Hx._pos = Ox._pos, Hx._pannerAttr = Ox._pannerAttr, Hx._stereo ? Ox.stereo(Hx._stereo) : Hx._pos ? Ox.pos(Hx._pos[0], Hx._pos[1], Hx._pos[2], Hx._id) : Hx._panner && (Hx._panner.disconnect(0), Hx._panner = void 0, Ox._refreshBuffer(Hx)), xx.call(this)
        }
      }(Sound.prototype.reset);
      var Hx = function(xx, Hx) {
        "spatial" === (Hx = Hx || "spatial") ? (xx._panner = Howler.ctx.createPanner(), xx._panner.coneInnerAngle = xx._pannerAttr.coneInnerAngle, xx._panner.coneOuterAngle = xx._pannerAttr.coneOuterAngle, xx._panner.coneOuterGain = xx._pannerAttr.coneOuterGain, xx._panner.distanceModel = xx._pannerAttr.distanceModel, xx._panner.maxDistance = xx._pannerAttr.maxDistance, xx._panner.refDistance = xx._pannerAttr.refDistance, xx._panner.rolloffFactor = xx._pannerAttr.rolloffFactor, xx._panner.panningModel = xx._pannerAttr.panningModel, "undefined" !== typeof xx._panner.positionX ? (xx._panner.positionX.setValueAtTime(xx._pos[0], Howler.ctx.currentTime), xx._panner.positionY.setValueAtTime(xx._pos[1], Howler.ctx.currentTime), xx._panner.positionZ.setValueAtTime(xx._pos[2], Howler.ctx.currentTime)) : xx._panner.setPosition(xx._pos[0], xx._pos[1], xx._pos[2]), "undefined" !== typeof xx._panner.orientationX ? (xx._panner.orientationX.setValueAtTime(xx._orientation[0], Howler.ctx.currentTime), xx._panner.orientationY.setValueAtTime(xx._orientation[1], Howler.ctx.currentTime), xx._panner.orientationZ.setValueAtTime(xx._orientation[2], Howler.ctx.currentTime)) : xx._panner.setOrientation(xx._orientation[0], xx._orientation[1], xx._orientation[2])) : (xx._panner = Howler.ctx.createStereoPanner(), xx._panner.pan.setValueAtTime(xx._stereo, Howler.ctx.currentTime)), xx._panner.connect(xx._node), xx.vo || xx._parent.pause(xx._id, !0).play(xx._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);