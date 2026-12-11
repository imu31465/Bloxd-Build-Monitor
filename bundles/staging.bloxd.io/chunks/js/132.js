/*! For license information please see bvbs3a.132.464e7a7c.chunk.js.LICENSE.txt */
export const id = 132;
export const ids = [132];
export const modules = {
  7242: (xx, Ex, Hx) => {
    var Kx;
    ! function() {
      var rx = function() {
        this.init()
      };
      rx.prototype = {
        init: function() {
          var xx = this || vx;
          return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, xx.masterGain = null, xx.noAudio = !1, xx.usingWebAudio = !0, xx.autoSuspend = !0, xx.ctx = null, xx.autoUnlock = !0, xx._setup(), xx
        },
        volume: function(xx) {
          var Ex = this || vx;
          if (xx = parseFloat(xx), Ex.ctx || Px(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
            if (Ex._volume = xx, Ex._muted) return Ex;
            Ex.usingWebAudio && Ex.masterGain.gain.setValueAtTime(xx, vx.ctx.currentTime);
            for (var Hx = 0; Hx < Ex._howls.length; Hx++)
              if (!Ex._howls[Hx]._webAudio)
                for (var Kx = Ex._howls[Hx]._getSoundIds(), rx = 0; rx < Kx.length; rx++) {
                  var Bx = Ex._howls[Hx]._soundById(Kx[rx]);
                  Bx && Bx._node && (Bx._node.volume = Bx._volume * xx)
                }
            return Ex
          }
          return Ex._volume
        },
        mute: function(xx) {
          var Ex = this || vx;
          Ex.ctx || Px(), Ex._muted = xx, Ex.usingWebAudio && Ex.masterGain.gain.setValueAtTime(xx ? 0 : Ex._volume, vx.ctx.currentTime);
          for (var Hx = 0; Hx < Ex._howls.length; Hx++)
            if (!Ex._howls[Hx]._webAudio)
              for (var Kx = Ex._howls[Hx]._getSoundIds(), rx = 0; rx < Kx.length; rx++) {
                var Bx = Ex._howls[Hx]._soundById(Kx[rx]);
                Bx && Bx._node && (Bx._node.muted = !!xx || Bx._muted)
              }
          return Ex
        },
        stop: function() {
          for (var xx = this || vx, Ex = 0; Ex < xx._howls.length; Ex++) xx._howls[Ex].stop();
          return xx
        },
        unload: function() {
          for (var xx = this || vx, Ex = xx._howls.length - 1; Ex >= 0; Ex--) xx._howls[Ex].unload();
          return xx.usingWebAudio && xx.ctx && "undefined" !== typeof xx.ctx.close && (xx.ctx.close(), xx.ctx = null, Px()), xx
        },
        codecs: function(xx) {
          return (this || vx)._codecs[xx.replace(/^x-/, "")]
        },
        _setup: function() {
          var xx = this || vx;
          if (xx.state = xx.ctx && xx.ctx.state || "suspended", xx._autoSuspend(), !xx.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (xx._canPlayEvent = "canplay")
            } catch (Ex) {
              xx.noAudio = !0
            } else xx.noAudio = !0;
          try {
            (new Audio).muted && (xx.noAudio = !0)
          } catch (Ex) {}
          return xx.noAudio || xx._setupCodecs(), xx
        },
        _setupCodecs: function() {
          var xx = this || vx,
            Ex = null;
          try {
            Ex = "undefined" !== typeof Audio ? new Audio : null
          } catch (Tx) {
            return xx
          }
          if (!Ex || "function" !== typeof Ex.canPlayType) return xx;
          var Hx = Ex.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Kx = xx._navigator ? xx._navigator.userAgent : "",
            rx = Kx.match(/OPR\/([0-6].)/g),
            Bx = rx && parseInt(rx[0].split("/")[1], 10) < 33,
            ox = -1 !== Kx.indexOf("Safari") && -1 === Kx.indexOf("Chrome"),
            fx = Kx.match(/Version\/(.*?) /),
            cx = ox && fx && parseInt(fx[1], 10) < 15;
          return xx._codecs = {
            mp3: !(Bx || !Hx && !Ex.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Hx,
            opus: !!Ex.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Ex.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Ex.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Ex.canPlayType('audio/wav; codecs="1"') || Ex.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Ex.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Ex.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Ex.canPlayType("audio/x-m4a;") || Ex.canPlayType("audio/m4a;") || Ex.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Ex.canPlayType("audio/x-m4b;") || Ex.canPlayType("audio/m4b;") || Ex.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Ex.canPlayType("audio/x-mp4;") || Ex.canPlayType("audio/mp4;") || Ex.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(cx || !Ex.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(cx || !Ex.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Ex.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Ex.canPlayType("audio/x-flac;") || Ex.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, xx
        },
        _unlockAudio: function() {
          var xx = this || vx;
          if (!xx._audioUnlocked && xx.ctx) {
            xx._audioUnlocked = !1, xx.autoUnlock = !1, xx._mobileUnloaded || 44100 === xx.ctx.sampleRate || (xx._mobileUnloaded = !0, xx.unload()), xx._scratchBuffer = xx.ctx.createBuffer(1, 1, 22050);
            var Ex = function(Hx) {
              for (; xx._html5AudioPool.length < xx.html5PoolSize;) try {
                var Kx = new Audio;
                Kx._unlocked = !0, xx._releaseHtml5Audio(Kx)
              } catch (Hx) {
                xx.noAudio = !0;
                break
              }
              for (var rx = 0; rx < xx._howls.length; rx++)
                if (!xx._howls[rx]._webAudio)
                  for (var vx = xx._howls[rx]._getSoundIds(), Bx = 0; Bx < vx.length; Bx++) {
                    var ox = xx._howls[rx]._soundById(vx[Bx]);
                    ox && ox._node && !ox._node._unlocked && (ox._node._unlocked = !0, ox._node.load())
                  }
              xx._autoResume();
              var fx = xx.ctx.createBufferSource();
              fx.buffer = xx._scratchBuffer, fx.connect(xx.ctx.destination), "undefined" === typeof fx.start ? fx.noteOn(0) : fx.start(0), "function" === typeof xx.ctx.resume && xx.ctx.resume(), fx.onended = function() {
                fx.disconnect(0), xx._audioUnlocked = !0, document.removeEventListener("touchstart", Ex, !0), document.removeEventListener("touchend", Ex, !0), document.removeEventListener("click", Ex, !0), document.removeEventListener("keydown", Ex, !0);
                for (var Hx = 0; Hx < xx._howls.length; Hx++) xx._howls[Hx]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Ex, !0), document.addEventListener("touchend", Ex, !0), document.addEventListener("click", Ex, !0), document.addEventListener("keydown", Ex, !0), xx
          }
        },
        _obtainHtml5Audio: function() {
          var xx = this || vx;
          if (xx._html5AudioPool.length) return xx._html5AudioPool.pop();
          var Ex = (new Audio).play();
          return Ex && "undefined" !== typeof Promise && (Ex instanceof Promise || "function" === typeof Ex.then) && Ex.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(xx) {
          var Ex = this || vx;
          return xx._unlocked && Ex._html5AudioPool.push(xx), Ex
        },
        _autoSuspend: function() {
          var xx = this;
          if (xx.autoSuspend && xx.ctx && "undefined" !== typeof xx.ctx.suspend && vx.usingWebAudio) {
            for (var Ex = 0; Ex < xx._howls.length; Ex++)
              if (xx._howls[Ex]._webAudio)
                for (var Hx = 0; Hx < xx._howls[Ex]._sounds.length; Hx++)
                  if (!xx._howls[Ex]._sounds[Hx].Wp) return xx;
            return xx._suspendTimer && clearTimeout(xx._suspendTimer), xx._suspendTimer = setTimeout((function() {
              if (xx.autoSuspend) {
                xx._suspendTimer = null, xx.state = "suspending";
                var Ex = function() {
                  xx.state = "suspended", xx._resumeAfterSuspend && (delete xx._resumeAfterSuspend, xx._autoResume())
                };
                xx.ctx.suspend().then(Ex, Ex)
              }
            }), 3e4), xx
          }
        },
        _autoResume: function() {
          var xx = this;
          if (xx.ctx && "undefined" !== typeof xx.ctx.resume && vx.usingWebAudio) return "running" === xx.state && "interrupted" !== xx.ctx.state && xx._suspendTimer ? (clearTimeout(xx._suspendTimer), xx._suspendTimer = null) : "suspended" === xx.state || "running" === xx.state && "interrupted" === xx.ctx.state ? (xx.ctx.resume().then((function() {
            xx.state = "running";
            for (var Ex = 0; Ex < xx._howls.length; Ex++) xx._howls[Ex]._emit("resume")
          })), xx._suspendTimer && (clearTimeout(xx._suspendTimer), xx._suspendTimer = null)) : "suspending" === xx.state && (xx._resumeAfterSuspend = !0), xx
        }
      };
      var vx = new rx,
        Bx = function(xx) {
          xx.src && 0 !== xx.src.length ? this.init(xx) : console.error("An array of source files must be passed with any new Howl.")
        };
      Bx.prototype = {
        init: function(xx) {
          var Ex = this;
          return vx.ctx || Px(), Ex._autoplay = xx.autoplay || !1, Ex._format = "string" !== typeof xx.format ? xx.format : [xx.format], Ex._html5 = xx.html5 || !1, Ex._muted = xx.mute || !1, Ex._loop = xx.loop || !1, Ex._pool = xx.pool || 5, Ex._preload = "boolean" !== typeof xx.preload && "metadata" !== xx.preload || xx.preload, Ex._rate = xx.rate || 1, Ex._sprite = xx.sprite || {}, Ex._src = "string" !== typeof xx.src ? xx.src : [xx.src], Ex._volume = void 0 !== xx.volume ? xx.volume : 1, Ex._xhr = {
            method: xx.xhr && xx.xhr.method ? xx.xhr.method : "GET",
            headers: xx.xhr && xx.xhr.headers ? xx.xhr.headers : null,
            withCredentials: !(!xx.xhr || !xx.xhr.withCredentials) && xx.xhr.withCredentials
          }, Ex._duration = 0, Ex._state = "unloaded", Ex._sounds = [], Ex._endTimers = {}, Ex._queue = [], Ex._playLock = !1, Ex._onend = xx.onend ? [{
            wp: xx.onend
          }] : [], Ex._onfade = xx.onfade ? [{
            wp: xx.onfade
          }] : [], Ex._onload = xx.onload ? [{
            wp: xx.onload
          }] : [], Ex._onloaderror = xx.onloaderror ? [{
            wp: xx.onloaderror
          }] : [], Ex._onplayerror = xx.onplayerror ? [{
            wp: xx.onplayerror
          }] : [], Ex._onpause = xx.onpause ? [{
            wp: xx.onpause
          }] : [], Ex._onplay = xx.onplay ? [{
            wp: xx.onplay
          }] : [], Ex._onstop = xx.onstop ? [{
            wp: xx.onstop
          }] : [], Ex._onmute = xx.onmute ? [{
            wp: xx.onmute
          }] : [], Ex._onvolume = xx.onvolume ? [{
            wp: xx.onvolume
          }] : [], Ex._onrate = xx.onrate ? [{
            wp: xx.onrate
          }] : [], Ex._onseek = xx.onseek ? [{
            wp: xx.onseek
          }] : [], Ex._onunlock = xx.onunlock ? [{
            wp: xx.onunlock
          }] : [], Ex._onresume = [], Ex._webAudio = vx.usingWebAudio && !Ex._html5, "undefined" !== typeof vx.ctx && vx.ctx && vx.autoUnlock && vx._unlockAudio(), vx._howls.push(Ex), Ex._autoplay && Ex._queue.push({
            event: "play",
            action: function() {
              Ex.play()
            }
          }), Ex._preload && "none" !== Ex._preload && Ex.load(), Ex
        },
        load: function() {
          var xx = this,
            Ex = null;
          if (vx.noAudio) xx._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof xx._src && (xx._src = [xx._src]);
            for (var Hx = 0; Hx < xx._src.length; Hx++) {
              var Kx, rx;
              if (xx._format && xx._format[Hx]) Kx = xx._format[Hx];
              else {
                if ("string" !== typeof(rx = xx._src[Hx])) {
                  xx._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Kx = /^data:audio\/([^;,]+);/i.exec(rx)) || (Kx = /\.([^.]+)$/.exec(rx.split("?", 1)[0])), Kx && (Kx = Kx[1].toLowerCase())
              }
              if (Kx || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Kx && vx.codecs(Kx)) {
                Ex = xx._src[Hx];
                break
              }
            }
            if (Ex) return xx._src = Ex, xx._state = "loading", "https:" === window.location.protocol && "http:" === Ex.slice(0, 5) && (xx._html5 = !0, xx._webAudio = !1), new ox(xx), xx._webAudio && cx(xx), xx;
            xx._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(xx, Ex) {
          var Hx = this,
            Kx = null;
          if ("number" === typeof xx) Kx = xx, xx = null;
          else {
            if ("string" === typeof xx && "loaded" === Hx._state && !Hx._sprite[xx]) return null;
            if ("undefined" === typeof xx && (xx = "__default", !Hx._playLock)) {
              for (var rx = 0, Bx = 0; Bx < Hx._sounds.length; Bx++) Hx._sounds[Bx].Wp && !Hx._sounds[Bx]._ended && (rx++, Kx = Hx._sounds[Bx]._id);
              1 === rx ? xx = null : Kx = null
            }
          }
          var ox = Kx ? Hx._soundById(Kx) : Hx._inactiveSound();
          if (!ox) return null;
          if (Kx && !xx && (xx = ox._sprite || "__default"), "loaded" !== Hx._state) {
            ox._sprite = xx, ox._ended = !1;
            var fx = ox._id;
            return Hx._queue.push({
              event: "play",
              action: function() {
                Hx.play(fx)
              }
            }), fx
          }
          if (Kx && !ox.Wp) return Ex || Hx._loadQueue("play"), ox._id;
          Hx._webAudio && vx._autoResume();
          var cx = Math.max(0, ox._seek > 0 ? ox._seek : Hx._sprite[xx][0] / 1e3),
            Tx = Math.max(0, (Hx._sprite[xx][0] + Hx._sprite[xx][1]) / 1e3 - cx),
            px = 1e3 * Tx / Math.abs(ox._rate),
            hx = Hx._sprite[xx][0] / 1e3,
            Px = (Hx._sprite[xx][0] + Hx._sprite[xx][1]) / 1e3;
          ox._sprite = xx, ox._ended = !1;
          var Zx = function() {
            ox.Wp = !1, ox._seek = cx, ox._start = hx, ox._stop = Px, ox._loop = !(!ox._loop && !Hx._sprite[xx][2])
          };
          if (!(cx >= Px)) {
            var jx = ox._node;
            if (Hx._webAudio) {
              var Yx = function() {
                Hx._playLock = !1, Zx(), Hx._refreshBuffer(ox);
                var xx = ox._muted || Hx._muted ? 0 : ox._volume;
                jx.gain.setValueAtTime(xx, vx.ctx.currentTime), ox._playStart = vx.ctx.currentTime, "undefined" === typeof jx.bufferSource.start ? ox._loop ? jx.bufferSource.noteGrainOn(0, cx, 86400) : jx.bufferSource.noteGrainOn(0, cx, Tx) : ox._loop ? jx.bufferSource.start(0, cx, 86400) : jx.bufferSource.start(0, cx, Tx), px !== 1 / 0 && (Hx._endTimers[ox._id] = setTimeout(Hx._ended.bind(Hx, ox), px)), Ex || setTimeout((function() {
                  Hx._emit("play", ox._id), Hx._loadQueue()
                }), 0)
              };
              "running" === vx.state && "interrupted" !== vx.ctx.state ? Yx() : (Hx._playLock = !0, Hx.once("resume", Yx), Hx._clearTimer(ox._id))
            } else {
              var Sx = function() {
                jx.currentTime = cx, jx.muted = ox._muted || Hx._muted || vx._muted || jx.muted, jx.volume = ox._volume * vx.volume(), jx.playbackRate = ox._rate;
                try {
                  var Kx = jx.play();
                  if (Kx && "undefined" !== typeof Promise && (Kx instanceof Promise || "function" === typeof Kx.then) ? (Hx._playLock = !0, Zx(), Kx.then((function() {
                      Hx._playLock = !1, jx._unlocked = !0, Ex ? Hx._loadQueue() : Hx._emit("play", ox._id)
                    })).catch((function() {
                      Hx._playLock = !1, Hx._emit("playerror", ox._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), ox._ended = !0, ox.Wp = !0
                    }))) : Ex || (Hx._playLock = !1, Zx(), Hx._emit("play", ox._id)), jx.playbackRate = ox._rate, jx.paused) return void Hx._emit("playerror", ox._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== xx || ox._loop ? Hx._endTimers[ox._id] = setTimeout(Hx._ended.bind(Hx, ox), px) : (Hx._endTimers[ox._id] = function() {
                    Hx._ended(ox), jx.removeEventListener("ended", Hx._endTimers[ox._id], !1)
                  }, jx.addEventListener("ended", Hx._endTimers[ox._id], !1))
                } catch (rx) {
                  Hx._emit("playerror", ox._id, rx)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === jx.src && (jx.src = Hx._src, jx.load());
              var dx = window && window.ejecta || !jx.readyState && vx._navigator.isCocoonJS;
              if (jx.readyState >= 3 || dx) Sx();
              else {
                Hx._playLock = !0, Hx._state = "loading";
                var Gx = function() {
                  Hx._state = "loaded", Sx(), jx.removeEventListener(vx._canPlayEvent, Gx, !1)
                };
                jx.addEventListener(vx._canPlayEvent, Gx, !1), Hx._clearTimer(ox._id)
              }
            }
            return ox._id
          }
          Hx._ended(ox)
        },
        pause: function(xx) {
          var Ex = this;
          if ("loaded" !== Ex._state || Ex._playLock) return Ex._queue.push({
            event: "pause",
            action: function() {
              Ex.pause(xx)
            }
          }), Ex;
          for (var Hx = Ex._getSoundIds(xx), Kx = 0; Kx < Hx.length; Kx++) {
            Ex._clearTimer(Hx[Kx]);
            var rx = Ex._soundById(Hx[Kx]);
            if (rx && !rx.Wp && (rx._seek = Ex.seek(Hx[Kx]), rx._rateSeek = 0, rx.Wp = !0, Ex._stopFade(Hx[Kx]), rx._node))
              if (Ex._webAudio) {
                if (!rx._node.bufferSource) continue;
                "undefined" === typeof rx._node.bufferSource.stop ? rx._node.bufferSource.noteOff(0) : rx._node.bufferSource.stop(0), Ex._cleanBuffer(rx._node)
              } else isNaN(rx._node.duration) && rx._node.duration !== 1 / 0 || rx._node.pause();
            arguments[1] || Ex._emit("pause", rx ? rx._id : null)
          }
          return Ex
        },
        stop: function(xx, Ex) {
          var Hx = this;
          if ("loaded" !== Hx._state || Hx._playLock) return Hx._queue.push({
            event: "stop",
            action: function() {
              Hx.stop(xx)
            }
          }), Hx;
          for (var Kx = Hx._getSoundIds(xx), rx = 0; rx < Kx.length; rx++) {
            Hx._clearTimer(Kx[rx]);
            var vx = Hx._soundById(Kx[rx]);
            vx && (vx._seek = vx._start || 0, vx._rateSeek = 0, vx.Wp = !0, vx._ended = !0, Hx._stopFade(Kx[rx]), vx._node && (Hx._webAudio ? vx._node.bufferSource && ("undefined" === typeof vx._node.bufferSource.stop ? vx._node.bufferSource.noteOff(0) : vx._node.bufferSource.stop(0), Hx._cleanBuffer(vx._node)) : isNaN(vx._node.duration) && vx._node.duration !== 1 / 0 || (vx._node.currentTime = vx._start || 0, vx._node.pause(), vx._node.duration === 1 / 0 && Hx._clearSound(vx._node))), Ex || Hx._emit("stop", vx._id))
          }
          return Hx
        },
        mute: function(xx, Ex) {
          var Hx = this;
          if ("loaded" !== Hx._state || Hx._playLock) return Hx._queue.push({
            event: "mute",
            action: function() {
              Hx.mute(xx, Ex)
            }
          }), Hx;
          if ("undefined" === typeof Ex) {
            if ("boolean" !== typeof xx) return Hx._muted;
            Hx._muted = xx
          }
          for (var Kx = Hx._getSoundIds(Ex), rx = 0; rx < Kx.length; rx++) {
            var Bx = Hx._soundById(Kx[rx]);
            Bx && (Bx._muted = xx, Bx._interval && Hx._stopFade(Bx._id), Hx._webAudio && Bx._node ? Bx._node.gain.setValueAtTime(xx ? 0 : Bx._volume, vx.ctx.currentTime) : Bx._node && (Bx._node.muted = !!vx._muted || xx), Hx._emit("mute", Bx._id))
          }
          return Hx
        },
        volume: function() {
          var xx, Ex, Hx, Kx = this,
            rx = arguments;
          if (0 === rx.length) return Kx._volume;
          if (1 === rx.length || 2 === rx.length && "undefined" === typeof rx[1] ? Kx._getSoundIds().indexOf(rx[0]) >= 0 ? Ex = parseInt(rx[0], 10) : xx = parseFloat(rx[0]) : rx.length >= 2 && (xx = parseFloat(rx[0]), Ex = parseInt(rx[1], 10)), !("undefined" !== typeof xx && xx >= 0 && xx <= 1)) return (Hx = Ex ? Kx._soundById(Ex) : Kx._sounds[0]) ? Hx._volume : 0;
          if ("loaded" !== Kx._state || Kx._playLock) return Kx._queue.push({
            event: "volume",
            action: function() {
              Kx.volume.apply(Kx, rx)
            }
          }), Kx;
          "undefined" === typeof Ex && (Kx._volume = xx), Ex = Kx._getSoundIds(Ex);
          for (var Bx = 0; Bx < Ex.length; Bx++)(Hx = Kx._soundById(Ex[Bx])) && (Hx._volume = xx, rx[2] || Kx._stopFade(Ex[Bx]), Kx._webAudio && Hx._node && !Hx._muted ? Hx._node.gain.setValueAtTime(xx, vx.ctx.currentTime) : Hx._node && !Hx._muted && (Hx._node.volume = xx * vx.volume()), Kx._emit("volume", Hx._id));
          return Kx
        },
        fade: function(xx, Ex, Hx, Kx) {
          var rx = this;
          if ("loaded" !== rx._state || rx._playLock) return rx._queue.push({
            event: "fade",
            action: function() {
              rx.fade(xx, Ex, Hx, Kx)
            }
          }), rx;
          xx = Math.min(Math.max(0, parseFloat(xx)), 1), Ex = Math.min(Math.max(0, parseFloat(Ex)), 1), Hx = parseFloat(Hx), rx.volume(xx, Kx);
          for (var Bx = rx._getSoundIds(Kx), ox = 0; ox < Bx.length; ox++) {
            var fx = rx._soundById(Bx[ox]);
            if (fx) {
              if (Kx || rx._stopFade(Bx[ox]), rx._webAudio && !fx._muted) {
                var cx = vx.ctx.currentTime,
                  Tx = cx + Hx / 1e3;
                fx._volume = xx, fx._node.gain.setValueAtTime(xx, cx), fx._node.gain.linearRampToValueAtTime(Ex, Tx)
              }
              rx._startFadeInterval(fx, xx, Ex, Hx, Bx[ox], "undefined" === typeof Kx)
            }
          }
          return rx
        },
        _startFadeInterval: function(xx, Ex, Hx, Kx, rx, vx) {
          var Bx = this,
            ox = Ex,
            fx = Hx - Ex,
            cx = Math.abs(fx / .01),
            Tx = Math.max(4, cx > 0 ? Kx / cx : Kx),
            px = Date.now();
          xx._fadeTo = Hx, xx._interval = setInterval((function() {
            var rx = (Date.now() - px) / Kx;
            px = Date.now(), ox += fx * rx, ox = Math.round(100 * ox) / 100, ox = fx < 0 ? Math.max(Hx, ox) : Math.min(Hx, ox), Bx._webAudio ? xx._volume = ox : Bx.volume(ox, xx._id, !0), vx && (Bx._volume = ox), (Hx < Ex && ox <= Hx || Hx > Ex && ox >= Hx) && (clearInterval(xx._interval), xx._interval = null, xx._fadeTo = null, Bx.volume(Hx, xx._id), Bx._emit("fade", xx._id))
          }), Tx)
        },
        _stopFade: function(xx) {
          var Ex = this,
            Hx = Ex._soundById(xx);
          return Hx && Hx._interval && (Ex._webAudio && Hx._node.gain.cancelScheduledValues(vx.ctx.currentTime), clearInterval(Hx._interval), Hx._interval = null, Ex.volume(Hx._fadeTo, xx), Hx._fadeTo = null, Ex._emit("fade", xx)), Ex
        },
        loop: function() {
          var xx, Ex, Hx, Kx = this,
            rx = arguments;
          if (0 === rx.length) return Kx._loop;
          if (1 === rx.length) {
            if ("boolean" !== typeof rx[0]) return !!(Hx = Kx._soundById(parseInt(rx[0], 10))) && Hx._loop;
            xx = rx[0], Kx._loop = xx
          } else 2 === rx.length && (xx = rx[0], Ex = parseInt(rx[1], 10));
          for (var vx = Kx._getSoundIds(Ex), Bx = 0; Bx < vx.length; Bx++)(Hx = Kx._soundById(vx[Bx])) && (Hx._loop = xx, Kx._webAudio && Hx._node && Hx._node.bufferSource && (Hx._node.bufferSource.loop = xx, xx && (Hx._node.bufferSource.loopStart = Hx._start || 0, Hx._node.bufferSource.loopEnd = Hx._stop, Kx.playing(vx[Bx]) && (Kx.pause(vx[Bx], !0), Kx.play(vx[Bx], !0)))));
          return Kx
        },
        rate: function() {
          var xx, Ex, Hx, Kx = this,
            rx = arguments;
          if (0 === rx.length) Ex = Kx._sounds[0]._id;
          else if (1 === rx.length) {
            Kx._getSoundIds().indexOf(rx[0]) >= 0 ? Ex = parseInt(rx[0], 10) : xx = parseFloat(rx[0])
          } else 2 === rx.length && (xx = parseFloat(rx[0]), Ex = parseInt(rx[1], 10));
          if ("number" !== typeof xx) return (Hx = Kx._soundById(Ex)) ? Hx._rate : Kx._rate;
          if ("loaded" !== Kx._state || Kx._playLock) return Kx._queue.push({
            event: "rate",
            action: function() {
              Kx.rate.apply(Kx, rx)
            }
          }), Kx;
          "undefined" === typeof Ex && (Kx._rate = xx), Ex = Kx._getSoundIds(Ex);
          for (var Bx = 0; Bx < Ex.length; Bx++)
            if (Hx = Kx._soundById(Ex[Bx])) {
              Kx.playing(Ex[Bx]) && (Hx._rateSeek = Kx.seek(Ex[Bx]), Hx._playStart = Kx._webAudio ? vx.ctx.currentTime : Hx._playStart), Hx._rate = xx, Kx._webAudio && Hx._node && Hx._node.bufferSource ? Hx._node.bufferSource.playbackRate.setValueAtTime(xx, vx.ctx.currentTime) : Hx._node && (Hx._node.playbackRate = xx);
              var ox = Kx.seek(Ex[Bx]),
                fx = 1e3 * ((Kx._sprite[Hx._sprite][0] + Kx._sprite[Hx._sprite][1]) / 1e3 - ox) / Math.abs(Hx._rate);
              !Kx._endTimers[Ex[Bx]] && Hx.Wp || (Kx._clearTimer(Ex[Bx]), Kx._endTimers[Ex[Bx]] = setTimeout(Kx._ended.bind(Kx, Hx), fx)), Kx._emit("rate", Hx._id)
            } return Kx
        },
        seek: function() {
          var xx, Ex, Hx = this,
            Kx = arguments;
          if (0 === Kx.length) Hx._sounds.length && (Ex = Hx._sounds[0]._id);
          else if (1 === Kx.length) {
            Hx._getSoundIds().indexOf(Kx[0]) >= 0 ? Ex = parseInt(Kx[0], 10) : Hx._sounds.length && (Ex = Hx._sounds[0]._id, xx = parseFloat(Kx[0]))
          } else 2 === Kx.length && (xx = parseFloat(Kx[0]), Ex = parseInt(Kx[1], 10));
          if ("undefined" === typeof Ex) return 0;
          if ("number" === typeof xx && ("loaded" !== Hx._state || Hx._playLock)) return Hx._queue.push({
            event: "seek",
            action: function() {
              Hx.seek.apply(Hx, Kx)
            }
          }), Hx;
          var rx = Hx._soundById(Ex);
          if (rx) {
            if (!("number" === typeof xx && xx >= 0)) {
              if (Hx._webAudio) {
                var Bx = Hx.playing(Ex) ? vx.ctx.currentTime - rx._playStart : 0,
                  ox = rx._rateSeek ? rx._rateSeek - rx._seek : 0;
                return rx._seek + (ox + Bx * Math.abs(rx._rate))
              }
              return rx._node.currentTime
            }
            var fx = Hx.playing(Ex);
            fx && Hx.pause(Ex, !0), rx._seek = xx, rx._ended = !1, Hx._clearTimer(Ex), Hx._webAudio || !rx._node || isNaN(rx._node.duration) || (rx._node.currentTime = xx);
            var cx = function() {
              fx && Hx.play(Ex, !0), Hx._emit("seek", Ex)
            };
            if (fx && !Hx._webAudio) {
              var Tx = function() {
                Hx._playLock ? setTimeout(Tx, 0) : cx()
              };
              setTimeout(Tx, 0)
            } else cx()
          }
          return Hx
        },
        playing: function(xx) {
          var Ex = this;
          if ("number" === typeof xx) {
            var Hx = Ex._soundById(xx);
            return !!Hx && !Hx.Wp
          }
          for (var Kx = 0; Kx < Ex._sounds.length; Kx++)
            if (!Ex._sounds[Kx].Wp) return !0;
          return !1
        },
        duration: function(xx) {
          var Ex = this,
            Hx = Ex._duration,
            Kx = Ex._soundById(xx);
          return Kx && (Hx = Ex._sprite[Kx._sprite][1] / 1e3), Hx
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var xx = this, Ex = xx._sounds, Hx = 0; Hx < Ex.length; Hx++) Ex[Hx].Wp || xx.stop(Ex[Hx]._id), xx._webAudio || (xx._clearSound(Ex[Hx]._node), Ex[Hx]._node.removeEventListener("error", Ex[Hx]._errorFn, !1), Ex[Hx]._node.removeEventListener(vx._canPlayEvent, Ex[Hx]._loadFn, !1), Ex[Hx]._node.removeEventListener("ended", Ex[Hx]._endFn, !1), vx._releaseHtml5Audio(Ex[Hx]._node)), delete Ex[Hx]._node, xx._clearTimer(Ex[Hx]._id);
          var Kx = vx._howls.indexOf(xx);
          Kx >= 0 && vx._howls.splice(Kx, 1);
          var rx = !0;
          for (Hx = 0; Hx < vx._howls.length; Hx++)
            if (vx._howls[Hx]._src === xx._src || xx._src.indexOf(vx._howls[Hx]._src) >= 0) {
              rx = !1;
              break
            } return fx && rx && delete fx[xx._src], vx.noAudio = !1, xx._state = "unloaded", xx._sounds = [], xx = null, null
        },
        on: function(xx, Ex, Hx, Kx) {
          var rx = this["_on" + xx];
          return "function" === typeof Ex && rx.push(Kx ? {
            id: Hx,
            wp: Ex,
            once: Kx
          } : {
            id: Hx,
            wp: Ex
          }), this
        },
        off: function(xx, Ex, Hx) {
          var Kx = this,
            rx = Kx["_on" + xx],
            vx = 0;
          if ("number" === typeof Ex && (Hx = Ex, Ex = null), Ex || Hx)
            for (vx = 0; vx < rx.length; vx++) {
              var Bx = Hx === rx[vx].id;
              if (Ex === rx[vx].wp && Bx || !Ex && Bx) {
                rx.splice(vx, 1);
                break
              }
            } else if (xx) Kx["_on" + xx] = [];
            else {
              var ox = Object.keys(Kx);
              for (vx = 0; vx < ox.length; vx++) 0 === ox[vx].indexOf("_on") && Array.isArray(Kx[ox[vx]]) && (Kx[ox[vx]] = [])
            } return Kx
        },
        once: function(xx, Ex, Hx) {
          return this.on(xx, Ex, Hx, 1), this
        },
        _emit: function(xx, Ex, Hx) {
          for (var Kx = this, rx = Kx["_on" + xx], vx = rx.length - 1; vx >= 0; vx--) rx[vx].id && rx[vx].id !== Ex && "load" !== xx || (setTimeout(function(xx) {
            xx.call(this, Ex, Hx)
          }.bind(Kx, rx[vx].wp), 0), rx[vx].once && Kx.off(xx, rx[vx].wp, rx[vx].id));
          return Kx._loadQueue(xx), Kx
        },
        _loadQueue: function(xx) {
          var Ex = this;
          if (Ex._queue.length > 0) {
            var Hx = Ex._queue[0];
            Hx.event === xx && (Ex._queue.shift(), Ex._loadQueue()), xx || Hx.action()
          }
          return Ex
        },
        _ended: function(xx) {
          var Ex = this,
            Hx = xx._sprite;
          if (!Ex._webAudio && xx._node && !xx._node.paused && !xx._node.ended && xx._node.currentTime < xx._stop) return setTimeout(Ex._ended.bind(Ex, xx), 100), Ex;
          var Kx = !(!xx._loop && !Ex._sprite[Hx][2]);
          if (Ex._emit("end", xx._id), !Ex._webAudio && Kx && Ex.stop(xx._id, !0).play(xx._id), Ex._webAudio && Kx) {
            Ex._emit("play", xx._id), xx._seek = xx._start || 0, xx._rateSeek = 0, xx._playStart = vx.ctx.currentTime;
            var rx = 1e3 * (xx._stop - xx._start) / Math.abs(xx._rate);
            Ex._endTimers[xx._id] = setTimeout(Ex._ended.bind(Ex, xx), rx)
          }
          return Ex._webAudio && !Kx && (xx.Wp = !0, xx._ended = !0, xx._seek = xx._start || 0, xx._rateSeek = 0, Ex._clearTimer(xx._id), Ex._cleanBuffer(xx._node), vx._autoSuspend()), Ex._webAudio || Kx || Ex.stop(xx._id, !0), Ex
        },
        _clearTimer: function(xx) {
          var Ex = this;
          if (Ex._endTimers[xx]) {
            if ("function" !== typeof Ex._endTimers[xx]) clearTimeout(Ex._endTimers[xx]);
            else {
              var Hx = Ex._soundById(xx);
              Hx && Hx._node && Hx._node.removeEventListener("ended", Ex._endTimers[xx], !1)
            }
            delete Ex._endTimers[xx]
          }
          return Ex
        },
        _soundById: function(xx) {
          for (var Ex = this, Hx = 0; Hx < Ex._sounds.length; Hx++)
            if (xx === Ex._sounds[Hx]._id) return Ex._sounds[Hx];
          return null
        },
        _inactiveSound: function() {
          var xx = this;
          xx._drain();
          for (var Ex = 0; Ex < xx._sounds.length; Ex++)
            if (xx._sounds[Ex]._ended) return xx._sounds[Ex].reset();
          return new ox(xx)
        },
        _drain: function() {
          var xx = this,
            Ex = xx._pool,
            Hx = 0,
            Kx = 0;
          if (!(xx._sounds.length < Ex)) {
            for (Kx = 0; Kx < xx._sounds.length; Kx++) xx._sounds[Kx]._ended && Hx++;
            for (Kx = xx._sounds.length - 1; Kx >= 0; Kx--) {
              if (Hx <= Ex) return;
              xx._sounds[Kx]._ended && (xx._webAudio && xx._sounds[Kx]._node && xx._sounds[Kx]._node.disconnect(0), xx._sounds.splice(Kx, 1), Hx--)
            }
          }
        },
        _getSoundIds: function(xx) {
          if ("undefined" === typeof xx) {
            for (var Ex = [], Hx = 0; Hx < this._sounds.length; Hx++) Ex.push(this._sounds[Hx]._id);
            return Ex
          }
          return [xx]
        },
        _refreshBuffer: function(xx) {
          return xx._node.bufferSource = vx.ctx.createBufferSource(), xx._node.bufferSource.buffer = fx[this._src], xx._panner ? xx._node.bufferSource.connect(xx._panner) : xx._node.bufferSource.connect(xx._node), xx._node.bufferSource.loop = xx._loop, xx._loop && (xx._node.bufferSource.loopStart = xx._start || 0, xx._node.bufferSource.loopEnd = xx._stop || 0), xx._node.bufferSource.playbackRate.setValueAtTime(xx._rate, vx.ctx.currentTime), this
        },
        _cleanBuffer: function(xx) {
          var Ex = vx._navigator && vx._navigator.vendor.indexOf("Apple") >= 0;
          if (vx._scratchBuffer && xx.bufferSource && (xx.bufferSource.onended = null, xx.bufferSource.disconnect(0), Ex)) try {
            xx.bufferSource.buffer = vx._scratchBuffer
          } catch (Hx) {}
          return xx.bufferSource = null, this
        },
        _clearSound: function(xx) {
          /MSIE |Trident\//.test(vx._navigator && vx._navigator.userAgent) || (xx.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var ox = function(xx) {
        this._parent = xx, this.init()
      };
      ox.prototype = {
        init: function() {
          var xx = this,
            Ex = xx._parent;
          return xx._muted = Ex._muted, xx._loop = Ex._loop, xx._volume = Ex._volume, xx._rate = Ex._rate, xx._seek = 0, xx.Wp = !0, xx._ended = !0, xx._sprite = "__default", xx._id = ++vx._counter, Ex._sounds.push(xx), xx.create(), xx
        },
        create: function() {
          var xx = this,
            Ex = xx._parent,
            Hx = vx._muted || xx._muted || xx._parent._muted ? 0 : xx._volume;
          return Ex._webAudio ? (xx._node = "undefined" === typeof vx.ctx.createGain ? vx.ctx.createGainNode() : vx.ctx.createGain(), xx._node.gain.setValueAtTime(Hx, vx.ctx.currentTime), xx._node.paused = !0, xx._node.connect(vx.masterGain)) : vx.noAudio || (xx._node = vx._obtainHtml5Audio(), xx._errorFn = xx._errorListener.bind(xx), xx._node.addEventListener("error", xx._errorFn, !1), xx._loadFn = xx._loadListener.bind(xx), xx._node.addEventListener(vx._canPlayEvent, xx._loadFn, !1), xx._endFn = xx._endListener.bind(xx), xx._node.addEventListener("ended", xx._endFn, !1), xx._node.src = Ex._src, xx._node.preload = !0 === Ex._preload ? "auto" : Ex._preload, xx._node.volume = Hx * vx.volume(), xx._node.load()), xx
        },
        reset: function() {
          var xx = this,
            Ex = xx._parent;
          return xx._muted = Ex._muted, xx._loop = Ex._loop, xx._volume = Ex._volume, xx._rate = Ex._rate, xx._seek = 0, xx._rateSeek = 0, xx.Wp = !0, xx._ended = !0, xx._sprite = "__default", xx._id = ++vx._counter, xx
        },
        _errorListener: function() {
          var xx = this;
          xx._parent._emit("loaderror", xx._id, xx._node.error ? xx._node.error.code : 0), xx._node.removeEventListener("error", xx._errorFn, !1)
        },
        _loadListener: function() {
          var xx = this,
            Ex = xx._parent;
          Ex._duration = Math.ceil(10 * xx._node.duration) / 10, 0 === Object.keys(Ex._sprite).length && (Ex._sprite = {
            __default: [0, 1e3 * Ex._duration]
          }), "loaded" !== Ex._state && (Ex._state = "loaded", Ex._emit("load"), Ex._loadQueue()), xx._node.removeEventListener(vx._canPlayEvent, xx._loadFn, !1)
        },
        _endListener: function() {
          var xx = this,
            Ex = xx._parent;
          Ex._duration === 1 / 0 && (Ex._duration = Math.ceil(10 * xx._node.duration) / 10, Ex._sprite.__default[1] === 1 / 0 && (Ex._sprite.__default[1] = 1e3 * Ex._duration), Ex._ended(xx)), xx._node.removeEventListener("ended", xx._endFn, !1)
        }
      };
      var fx = {},
        cx = function(xx) {
          var Ex = xx._src;
          if (fx[Ex]) return xx._duration = fx[Ex].duration, void hx(xx);
          if (/^data:[^;]+;base64,/.test(Ex)) {
            for (var Hx = atob(Ex.split(",")[1]), Kx = new Uint8Array(Hx.length), rx = 0; rx < Hx.length; ++rx) Kx[rx] = Hx.charCodeAt(rx);
            px(Kx.buffer, xx)
          } else {
            var vx = new XMLHttpRequest;
            vx.open(xx._xhr.method, Ex, !0), vx.withCredentials = xx._xhr.withCredentials, vx.responseType = "arraybuffer", xx._xhr.headers && Object.keys(xx._xhr.headers).forEach((function(Ex) {
              vx.setRequestHeader(Ex, xx._xhr.headers[Ex])
            })), vx.onload = function() {
              var Ex = (vx.status + "")[0];
              "0" === Ex || "2" === Ex || "3" === Ex ? px(vx.response, xx) : xx._emit("loaderror", null, "Failed loading audio file with status: " + vx.status + ".")
            }, vx.onerror = function() {
              xx._webAudio && (xx._html5 = !0, xx._webAudio = !1, xx._sounds = [], delete fx[Ex], xx.load())
            }, Tx(vx)
          }
        },
        Tx = function(xx) {
          try {
            xx.send()
          } catch (Ex) {
            xx.onerror()
          }
        },
        px = function(xx, Ex) {
          var Hx = function() {
              Ex._emit("loaderror", null, "Decoding audio data failed.")
            },
            Kx = function(xx) {
              xx && Ex._sounds.length > 0 ? (fx[Ex._src] = xx, hx(Ex, xx)) : Hx()
            };
          "undefined" !== typeof Promise && 1 === vx.ctx.decodeAudioData.length ? vx.ctx.decodeAudioData(xx).then(Kx).catch(Hx) : vx.ctx.decodeAudioData(xx, Kx, Hx)
        },
        hx = function(xx, Ex) {
          Ex && !xx._duration && (xx._duration = Ex.duration), 0 === Object.keys(xx._sprite).length && (xx._sprite = {
            __default: [0, 1e3 * xx._duration]
          }), "loaded" !== xx._state && (xx._state = "loaded", xx._emit("load"), xx._loadQueue())
        },
        Px = function() {
          if (vx.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? vx.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? vx.ctx = new webkitAudioContext : vx.usingWebAudio = !1
            } catch (rx) {
              vx.usingWebAudio = !1
            }
            vx.ctx || (vx.usingWebAudio = !1);
            var xx = /iP(hone|od|ad)/.test(vx._navigator && vx._navigator.platform),
              Ex = vx._navigator && vx._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Hx = Ex ? parseInt(Ex[1], 10) : null;
            if (xx && Hx && Hx < 9) {
              var Kx = /safari/.test(vx._navigator && vx._navigator.userAgent.toLowerCase());
              vx._navigator && !Kx && (vx.usingWebAudio = !1)
            }
            vx.usingWebAudio && (vx.masterGain = "undefined" === typeof vx.ctx.createGain ? vx.ctx.createGainNode() : vx.ctx.createGain(), vx.masterGain.gain.setValueAtTime(vx._muted ? 0 : vx._volume, vx.ctx.currentTime), vx.masterGain.connect(vx.ctx.destination)), vx._setup()
          }
        };
      void 0 === (Kx = function() {
        return {
          Howler: vx,
          Howl: Bx
        }
      }.apply(Ex, [])) || (xx.exports = Kx), Ex.Howler = vx, Ex.Howl = Bx, "undefined" !== typeof Hx.g ? (Hx.g.HowlerGlobal = rx, Hx.g.Howler = vx, Hx.g.Howl = Bx, Hx.g.Sound = ox) : "undefined" !== typeof window && (window.HowlerGlobal = rx, window.Howler = vx, window.Howl = Bx, window.Sound = ox)
    }(),
    function() {
      var xx;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(xx) {
        var Ex = this;
        if (!Ex.ctx || !Ex.ctx.listener) return Ex;
        for (var Hx = Ex._howls.length - 1; Hx >= 0; Hx--) Ex._howls[Hx].stereo(xx);
        return Ex
      }, HowlerGlobal.prototype.pos = function(xx, Ex, Hx) {
        var Kx = this;
        return Kx.ctx && Kx.ctx.listener ? (Ex = "number" !== typeof Ex ? Kx._pos[1] : Ex, Hx = "number" !== typeof Hx ? Kx._pos[2] : Hx, "number" !== typeof xx ? Kx._pos : (Kx._pos = [xx, Ex, Hx], "undefined" !== typeof Kx.ctx.listener.positionX ? (Kx.ctx.listener.positionX.setTargetAtTime(Kx._pos[0], Howler.ctx.currentTime, .1), Kx.ctx.listener.positionY.setTargetAtTime(Kx._pos[1], Howler.ctx.currentTime, .1), Kx.ctx.listener.positionZ.setTargetAtTime(Kx._pos[2], Howler.ctx.currentTime, .1)) : Kx.ctx.listener.setPosition(Kx._pos[0], Kx._pos[1], Kx._pos[2]), Kx)) : Kx
      }, HowlerGlobal.prototype.orientation = function(xx, Ex, Hx, Kx, rx, vx) {
        var Bx = this;
        if (!Bx.ctx || !Bx.ctx.listener) return Bx;
        var ox = Bx._orientation;
        return Ex = "number" !== typeof Ex ? ox[1] : Ex, Hx = "number" !== typeof Hx ? ox[2] : Hx, Kx = "number" !== typeof Kx ? ox[3] : Kx, rx = "number" !== typeof rx ? ox[4] : rx, vx = "number" !== typeof vx ? ox[5] : vx, "number" !== typeof xx ? ox : (Bx._orientation = [xx, Ex, Hx, Kx, rx, vx], "undefined" !== typeof Bx.ctx.listener.forwardX ? (Bx.ctx.listener.forwardX.setTargetAtTime(xx, Howler.ctx.currentTime, .1), Bx.ctx.listener.forwardY.setTargetAtTime(Ex, Howler.ctx.currentTime, .1), Bx.ctx.listener.forwardZ.setTargetAtTime(Hx, Howler.ctx.currentTime, .1), Bx.ctx.listener.upX.setTargetAtTime(Kx, Howler.ctx.currentTime, .1), Bx.ctx.listener.upY.setTargetAtTime(rx, Howler.ctx.currentTime, .1), Bx.ctx.listener.upZ.setTargetAtTime(vx, Howler.ctx.currentTime, .1)) : Bx.ctx.listener.setOrientation(xx, Ex, Hx, Kx, rx, vx), Bx)
      }, Howl.prototype.init = (xx = Howl.prototype.init, function(Ex) {
        var Hx = this;
        return Hx._orientation = Ex.orientation || [1, 0, 0], Hx._stereo = Ex.stereo || null, Hx._pos = Ex.pos || null, Hx._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Ex.coneInnerAngle ? Ex.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Ex.coneOuterAngle ? Ex.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Ex.coneOuterGain ? Ex.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Ex.distanceModel ? Ex.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Ex.maxDistance ? Ex.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Ex.panningModel ? Ex.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Ex.refDistance ? Ex.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Ex.rolloffFactor ? Ex.rolloffFactor : 1
        }, Hx._onstereo = Ex.onstereo ? [{
          wp: Ex.onstereo
        }] : [], Hx._onpos = Ex.onpos ? [{
          wp: Ex.onpos
        }] : [], Hx._onorientation = Ex.onorientation ? [{
          wp: Ex.onorientation
        }] : [], xx.call(this, Ex)
      }), Howl.prototype.stereo = function(xx, Hx) {
        var Kx = this;
        if (!Kx._webAudio) return Kx;
        if ("loaded" !== Kx._state) return Kx._queue.push({
          event: "stereo",
          action: function() {
            Kx.stereo(xx, Hx)
          }
        }), Kx;
        var rx = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Hx) {
          if ("number" !== typeof xx) return Kx._stereo;
          Kx._stereo = xx, Kx._pos = [xx, 0, 0]
        }
        for (var vx = Kx._getSoundIds(Hx), Bx = 0; Bx < vx.length; Bx++) {
          var ox = Kx._soundById(vx[Bx]);
          if (ox) {
            if ("number" !== typeof xx) return ox._stereo;
            ox._stereo = xx, ox._pos = [xx, 0, 0], ox._node && (ox._pannerAttr.panningModel = "equalpower", ox._panner && ox._panner.pan || Ex(ox, rx), "spatial" === rx ? "undefined" !== typeof ox._panner.positionX ? (ox._panner.positionX.setValueAtTime(xx, Howler.ctx.currentTime), ox._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), ox._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : ox._panner.setPosition(xx, 0, 0) : ox._panner.pan.setValueAtTime(xx, Howler.ctx.currentTime)), Kx._emit("stereo", ox._id)
          }
        }
        return Kx
      }, Howl.prototype.pos = function(xx, Hx, Kx, rx) {
        var vx = this;
        if (!vx._webAudio) return vx;
        if ("loaded" !== vx._state) return vx._queue.push({
          event: "pos",
          action: function() {
            vx.pos(xx, Hx, Kx, rx)
          }
        }), vx;
        if (Hx = "number" !== typeof Hx ? 0 : Hx, Kx = "number" !== typeof Kx ? -.5 : Kx, "undefined" === typeof rx) {
          if ("number" !== typeof xx) return vx._pos;
          vx._pos = [xx, Hx, Kx]
        }
        for (var Bx = vx._getSoundIds(rx), ox = 0; ox < Bx.length; ox++) {
          var fx = vx._soundById(Bx[ox]);
          if (fx) {
            if ("number" !== typeof xx) return fx._pos;
            fx._pos = [xx, Hx, Kx], fx._node && (fx._panner && !fx._panner.pan || Ex(fx, "spatial"), "undefined" !== typeof fx._panner.positionX ? (fx._panner.positionX.setValueAtTime(xx, Howler.ctx.currentTime), fx._panner.positionY.setValueAtTime(Hx, Howler.ctx.currentTime), fx._panner.positionZ.setValueAtTime(Kx, Howler.ctx.currentTime)) : fx._panner.setPosition(xx, Hx, Kx)), vx._emit("pos", fx._id)
          }
        }
        return vx
      }, Howl.prototype.orientation = function(xx, Hx, Kx, rx) {
        var vx = this;
        if (!vx._webAudio) return vx;
        if ("loaded" !== vx._state) return vx._queue.push({
          event: "orientation",
          action: function() {
            vx.orientation(xx, Hx, Kx, rx)
          }
        }), vx;
        if (Hx = "number" !== typeof Hx ? vx._orientation[1] : Hx, Kx = "number" !== typeof Kx ? vx._orientation[2] : Kx, "undefined" === typeof rx) {
          if ("number" !== typeof xx) return vx._orientation;
          vx._orientation = [xx, Hx, Kx]
        }
        for (var Bx = vx._getSoundIds(rx), ox = 0; ox < Bx.length; ox++) {
          var fx = vx._soundById(Bx[ox]);
          if (fx) {
            if ("number" !== typeof xx) return fx._orientation;
            fx._orientation = [xx, Hx, Kx], fx._node && (fx._panner || (fx._pos || (fx._pos = vx._pos || [0, 0, -.5]), Ex(fx, "spatial")), "undefined" !== typeof fx._panner.orientationX ? (fx._panner.orientationX.setValueAtTime(xx, Howler.ctx.currentTime), fx._panner.orientationY.setValueAtTime(Hx, Howler.ctx.currentTime), fx._panner.orientationZ.setValueAtTime(Kx, Howler.ctx.currentTime)) : fx._panner.setOrientation(xx, Hx, Kx)), vx._emit("orientation", fx._id)
          }
        }
        return vx
      }, Howl.prototype.pannerAttr = function() {
        var xx, Hx, Kx, rx = this,
          vx = arguments;
        if (!rx._webAudio) return rx;
        if (0 === vx.length) return rx._pannerAttr;
        if (1 === vx.length) {
          if ("object" !== typeof vx[0]) return (Kx = rx._soundById(parseInt(vx[0], 10))) ? Kx._pannerAttr : rx._pannerAttr;
          xx = vx[0], "undefined" === typeof Hx && (xx.pannerAttr || (xx.pannerAttr = {
            coneInnerAngle: xx.coneInnerAngle,
            coneOuterAngle: xx.coneOuterAngle,
            coneOuterGain: xx.coneOuterGain,
            distanceModel: xx.distanceModel,
            maxDistance: xx.maxDistance,
            refDistance: xx.refDistance,
            rolloffFactor: xx.rolloffFactor,
            panningModel: xx.panningModel
          }), rx._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof xx.pannerAttr.coneInnerAngle ? xx.pannerAttr.coneInnerAngle : rx._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof xx.pannerAttr.coneOuterAngle ? xx.pannerAttr.coneOuterAngle : rx._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof xx.pannerAttr.coneOuterGain ? xx.pannerAttr.coneOuterGain : rx._coneOuterGain,
            distanceModel: "undefined" !== typeof xx.pannerAttr.distanceModel ? xx.pannerAttr.distanceModel : rx._distanceModel,
            maxDistance: "undefined" !== typeof xx.pannerAttr.maxDistance ? xx.pannerAttr.maxDistance : rx._maxDistance,
            refDistance: "undefined" !== typeof xx.pannerAttr.refDistance ? xx.pannerAttr.refDistance : rx._refDistance,
            rolloffFactor: "undefined" !== typeof xx.pannerAttr.rolloffFactor ? xx.pannerAttr.rolloffFactor : rx._rolloffFactor,
            panningModel: "undefined" !== typeof xx.pannerAttr.panningModel ? xx.pannerAttr.panningModel : rx._panningModel
          })
        } else 2 === vx.length && (xx = vx[0], Hx = parseInt(vx[1], 10));
        for (var Bx = rx._getSoundIds(Hx), ox = 0; ox < Bx.length; ox++)
          if (Kx = rx._soundById(Bx[ox])) {
            var fx = Kx._pannerAttr;
            fx = {
              coneInnerAngle: "undefined" !== typeof xx.coneInnerAngle ? xx.coneInnerAngle : fx.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof xx.coneOuterAngle ? xx.coneOuterAngle : fx.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof xx.coneOuterGain ? xx.coneOuterGain : fx.coneOuterGain,
              distanceModel: "undefined" !== typeof xx.distanceModel ? xx.distanceModel : fx.distanceModel,
              maxDistance: "undefined" !== typeof xx.maxDistance ? xx.maxDistance : fx.maxDistance,
              refDistance: "undefined" !== typeof xx.refDistance ? xx.refDistance : fx.refDistance,
              rolloffFactor: "undefined" !== typeof xx.rolloffFactor ? xx.rolloffFactor : fx.rolloffFactor,
              panningModel: "undefined" !== typeof xx.panningModel ? xx.panningModel : fx.panningModel
            };
            var cx = Kx._panner;
            cx ? (cx.coneInnerAngle = fx.coneInnerAngle, cx.coneOuterAngle = fx.coneOuterAngle, cx.coneOuterGain = fx.coneOuterGain, cx.distanceModel = fx.distanceModel, cx.maxDistance = fx.maxDistance, cx.refDistance = fx.refDistance, cx.rolloffFactor = fx.rolloffFactor, cx.panningModel = fx.panningModel) : (Kx._pos || (Kx._pos = rx._pos || [0, 0, -.5]), Ex(Kx, "spatial"))
          } return rx
      }, Sound.prototype.init = function(xx) {
        return function() {
          var Ex = this,
            Hx = Ex._parent;
          Ex._orientation = Hx._orientation, Ex._stereo = Hx._stereo, Ex._pos = Hx._pos, Ex._pannerAttr = Hx._pannerAttr, xx.call(this), Ex._stereo ? Hx.stereo(Ex._stereo) : Ex._pos && Hx.pos(Ex._pos[0], Ex._pos[1], Ex._pos[2], Ex._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(xx) {
        return function() {
          var Ex = this,
            Hx = Ex._parent;
          return Ex._orientation = Hx._orientation, Ex._stereo = Hx._stereo, Ex._pos = Hx._pos, Ex._pannerAttr = Hx._pannerAttr, Ex._stereo ? Hx.stereo(Ex._stereo) : Ex._pos ? Hx.pos(Ex._pos[0], Ex._pos[1], Ex._pos[2], Ex._id) : Ex._panner && (Ex._panner.disconnect(0), Ex._panner = void 0, Hx._refreshBuffer(Ex)), xx.call(this)
        }
      }(Sound.prototype.reset);
      var Ex = function(xx, Ex) {
        "spatial" === (Ex = Ex || "spatial") ? (xx._panner = Howler.ctx.createPanner(), xx._panner.coneInnerAngle = xx._pannerAttr.coneInnerAngle, xx._panner.coneOuterAngle = xx._pannerAttr.coneOuterAngle, xx._panner.coneOuterGain = xx._pannerAttr.coneOuterGain, xx._panner.distanceModel = xx._pannerAttr.distanceModel, xx._panner.maxDistance = xx._pannerAttr.maxDistance, xx._panner.refDistance = xx._pannerAttr.refDistance, xx._panner.rolloffFactor = xx._pannerAttr.rolloffFactor, xx._panner.panningModel = xx._pannerAttr.panningModel, "undefined" !== typeof xx._panner.positionX ? (xx._panner.positionX.setValueAtTime(xx._pos[0], Howler.ctx.currentTime), xx._panner.positionY.setValueAtTime(xx._pos[1], Howler.ctx.currentTime), xx._panner.positionZ.setValueAtTime(xx._pos[2], Howler.ctx.currentTime)) : xx._panner.setPosition(xx._pos[0], xx._pos[1], xx._pos[2]), "undefined" !== typeof xx._panner.orientationX ? (xx._panner.orientationX.setValueAtTime(xx._orientation[0], Howler.ctx.currentTime), xx._panner.orientationY.setValueAtTime(xx._orientation[1], Howler.ctx.currentTime), xx._panner.orientationZ.setValueAtTime(xx._orientation[2], Howler.ctx.currentTime)) : xx._panner.setOrientation(xx._orientation[0], xx._orientation[1], xx._orientation[2])) : (xx._panner = Howler.ctx.createStereoPanner(), xx._panner.pan.setValueAtTime(xx._stereo, Howler.ctx.currentTime)), xx._panner.connect(xx._node), xx.Wp || xx._parent.pause(xx._id, !0).play(xx._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);