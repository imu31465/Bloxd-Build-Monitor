/*! For license information please see 0b7cto.126.eaf5d87f.chunk.js.LICENSE.txt */
export const id = 126;
export const ids = [126];
export const modules = {
  6906: (xx, px, gx) => {
    var Zx;
    ! function() {
      var Px = function() {
        this.init()
      };
      Px.prototype = {
        init: function() {
          var xx = this || Ux;
          return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, xx.masterGain = null, xx.noAudio = !1, xx.usingWebAudio = !0, xx.autoSuspend = !0, xx.ctx = null, xx.autoUnlock = !0, xx._setup(), xx
        },
        volume: function(xx) {
          var px = this || Ux;
          if (xx = parseFloat(xx), px.ctx || wx(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
            if (px._volume = xx, px._muted) return px;
            px.usingWebAudio && px.masterGain.gain.setValueAtTime(xx, Ux.ctx.currentTime);
            for (var gx = 0; gx < px._howls.length; gx++)
              if (!px._howls[gx]._webAudio)
                for (var Zx = px._howls[gx]._getSoundIds(), Px = 0; Px < Zx.length; Px++) {
                  var bx = px._howls[gx]._soundById(Zx[Px]);
                  bx && bx._node && (bx._node.volume = bx._volume * xx)
                }
            return px
          }
          return px._volume
        },
        mute: function(xx) {
          var px = this || Ux;
          px.ctx || wx(), px._muted = xx, px.usingWebAudio && px.masterGain.gain.setValueAtTime(xx ? 0 : px._volume, Ux.ctx.currentTime);
          for (var gx = 0; gx < px._howls.length; gx++)
            if (!px._howls[gx]._webAudio)
              for (var Zx = px._howls[gx]._getSoundIds(), Px = 0; Px < Zx.length; Px++) {
                var bx = px._howls[gx]._soundById(Zx[Px]);
                bx && bx._node && (bx._node.muted = !!xx || bx._muted)
              }
          return px
        },
        stop: function() {
          for (var xx = this || Ux, px = 0; px < xx._howls.length; px++) xx._howls[px].stop();
          return xx
        },
        unload: function() {
          for (var xx = this || Ux, px = xx._howls.length - 1; px >= 0; px--) xx._howls[px].unload();
          return xx.usingWebAudio && xx.ctx && "undefined" !== typeof xx.ctx.close && (xx.ctx.close(), xx.ctx = null, wx()), xx
        },
        codecs: function(xx) {
          return (this || Ux)._codecs[xx.replace(/^x-/, "")]
        },
        _setup: function() {
          var xx = this || Ux;
          if (xx.state = xx.ctx && xx.ctx.state || "suspended", xx._autoSuspend(), !xx.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (xx._canPlayEvent = "canplay")
            } catch (px) {
              xx.noAudio = !0
            } else xx.noAudio = !0;
          try {
            (new Audio).muted && (xx.noAudio = !0)
          } catch (px) {}
          return xx.noAudio || xx._setupCodecs(), xx
        },
        _setupCodecs: function() {
          var xx = this || Ux,
            px = null;
          try {
            px = "undefined" !== typeof Audio ? new Audio : null
          } catch (kx) {
            return xx
          }
          if (!px || "function" !== typeof px.canPlayType) return xx;
          var gx = px.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Zx = xx._navigator ? xx._navigator.userAgent : "",
            Px = Zx.match(/OPR\/([0-6].)/g),
            bx = Px && parseInt(Px[0].split("/")[1], 10) < 33,
            Fx = -1 !== Zx.indexOf("Safari") && -1 === Zx.indexOf("Chrome"),
            fx = Zx.match(/Version\/(.*?) /),
            zx = Fx && fx && parseInt(fx[1], 10) < 15;
          return xx._codecs = {
            mp3: !(bx || !gx && !px.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!gx,
            opus: !!px.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!px.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!px.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(px.canPlayType('audio/wav; codecs="1"') || px.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!px.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!px.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(px.canPlayType("audio/x-m4a;") || px.canPlayType("audio/m4a;") || px.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(px.canPlayType("audio/x-m4b;") || px.canPlayType("audio/m4b;") || px.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(px.canPlayType("audio/x-mp4;") || px.canPlayType("audio/mp4;") || px.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(zx || !px.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(zx || !px.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!px.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(px.canPlayType("audio/x-flac;") || px.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, xx
        },
        _unlockAudio: function() {
          var xx = this || Ux;
          if (!xx._audioUnlocked && xx.ctx) {
            xx._audioUnlocked = !1, xx.autoUnlock = !1, xx._mobileUnloaded || 44100 === xx.ctx.sampleRate || (xx._mobileUnloaded = !0, xx.unload()), xx._scratchBuffer = xx.ctx.createBuffer(1, 1, 22050);
            var px = function(gx) {
              for (; xx._html5AudioPool.length < xx.html5PoolSize;) try {
                var Zx = new Audio;
                Zx._unlocked = !0, xx._releaseHtml5Audio(Zx)
              } catch (gx) {
                xx.noAudio = !0;
                break
              }
              for (var Px = 0; Px < xx._howls.length; Px++)
                if (!xx._howls[Px]._webAudio)
                  for (var Ux = xx._howls[Px]._getSoundIds(), bx = 0; bx < Ux.length; bx++) {
                    var Fx = xx._howls[Px]._soundById(Ux[bx]);
                    Fx && Fx._node && !Fx._node._unlocked && (Fx._node._unlocked = !0, Fx._node.load())
                  }
              xx._autoResume();
              var fx = xx.ctx.createBufferSource();
              fx.buffer = xx._scratchBuffer, fx.connect(xx.ctx.destination), "undefined" === typeof fx.start ? fx.noteOn(0) : fx.start(0), "function" === typeof xx.ctx.resume && xx.ctx.resume(), fx.onended = function() {
                fx.disconnect(0), xx._audioUnlocked = !0, document.removeEventListener("touchstart", px, !0), document.removeEventListener("touchend", px, !0), document.removeEventListener("click", px, !0), document.removeEventListener("keydown", px, !0);
                for (var gx = 0; gx < xx._howls.length; gx++) xx._howls[gx]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", px, !0), document.addEventListener("touchend", px, !0), document.addEventListener("click", px, !0), document.addEventListener("keydown", px, !0), xx
          }
        },
        _obtainHtml5Audio: function() {
          var xx = this || Ux;
          if (xx._html5AudioPool.length) return xx._html5AudioPool.pop();
          var px = (new Audio).play();
          return px && "undefined" !== typeof Promise && (px instanceof Promise || "function" === typeof px.then) && px.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(xx) {
          var px = this || Ux;
          return xx._unlocked && px._html5AudioPool.push(xx), px
        },
        _autoSuspend: function() {
          var xx = this;
          if (xx.autoSuspend && xx.ctx && "undefined" !== typeof xx.ctx.suspend && Ux.usingWebAudio) {
            for (var px = 0; px < xx._howls.length; px++)
              if (xx._howls[px]._webAudio)
                for (var gx = 0; gx < xx._howls[px]._sounds.length; gx++)
                  if (!xx._howls[px]._sounds[gx].Cs) return xx;
            return xx._suspendTimer && clearTimeout(xx._suspendTimer), xx._suspendTimer = setTimeout((function() {
              if (xx.autoSuspend) {
                xx._suspendTimer = null, xx.state = "suspending";
                var px = function() {
                  xx.state = "suspended", xx._resumeAfterSuspend && (delete xx._resumeAfterSuspend, xx._autoResume())
                };
                xx.ctx.suspend().then(px, px)
              }
            }), 3e4), xx
          }
        },
        _autoResume: function() {
          var xx = this;
          if (xx.ctx && "undefined" !== typeof xx.ctx.resume && Ux.usingWebAudio) return "running" === xx.state && "interrupted" !== xx.ctx.state && xx._suspendTimer ? (clearTimeout(xx._suspendTimer), xx._suspendTimer = null) : "suspended" === xx.state || "running" === xx.state && "interrupted" === xx.ctx.state ? (xx.ctx.resume().then((function() {
            xx.state = "running";
            for (var px = 0; px < xx._howls.length; px++) xx._howls[px]._emit("resume")
          })), xx._suspendTimer && (clearTimeout(xx._suspendTimer), xx._suspendTimer = null)) : "suspending" === xx.state && (xx._resumeAfterSuspend = !0), xx
        }
      };
      var Ux = new Px,
        bx = function(xx) {
          xx.src && 0 !== xx.src.length ? this.init(xx) : console.error("An array of source files must be passed with any new Howl.")
        };
      bx.prototype = {
        init: function(xx) {
          var px = this;
          return Ux.ctx || wx(), px._autoplay = xx.autoplay || !1, px._format = "string" !== typeof xx.format ? xx.format : [xx.format], px._html5 = xx.html5 || !1, px._muted = xx.mute || !1, px._loop = xx.loop || !1, px._pool = xx.pool || 5, px._preload = "boolean" !== typeof xx.preload && "metadata" !== xx.preload || xx.preload, px._rate = xx.rate || 1, px._sprite = xx.sprite || {}, px._src = "string" !== typeof xx.src ? xx.src : [xx.src], px._volume = void 0 !== xx.volume ? xx.volume : 1, px._xhr = {
            method: xx.xhr && xx.xhr.method ? xx.xhr.method : "GET",
            headers: xx.xhr && xx.xhr.headers ? xx.xhr.headers : null,
            withCredentials: !(!xx.xhr || !xx.xhr.withCredentials) && xx.xhr.withCredentials
          }, px._duration = 0, px._state = "unloaded", px._sounds = [], px._endTimers = {}, px._queue = [], px._playLock = !1, px._onend = xx.onend ? [{
            bs: xx.onend
          }] : [], px._onfade = xx.onfade ? [{
            bs: xx.onfade
          }] : [], px._onload = xx.onload ? [{
            bs: xx.onload
          }] : [], px._onloaderror = xx.onloaderror ? [{
            bs: xx.onloaderror
          }] : [], px._onplayerror = xx.onplayerror ? [{
            bs: xx.onplayerror
          }] : [], px._onpause = xx.onpause ? [{
            bs: xx.onpause
          }] : [], px._onplay = xx.onplay ? [{
            bs: xx.onplay
          }] : [], px._onstop = xx.onstop ? [{
            bs: xx.onstop
          }] : [], px._onmute = xx.onmute ? [{
            bs: xx.onmute
          }] : [], px._onvolume = xx.onvolume ? [{
            bs: xx.onvolume
          }] : [], px._onrate = xx.onrate ? [{
            bs: xx.onrate
          }] : [], px._onseek = xx.onseek ? [{
            bs: xx.onseek
          }] : [], px._onunlock = xx.onunlock ? [{
            bs: xx.onunlock
          }] : [], px._onresume = [], px._webAudio = Ux.usingWebAudio && !px._html5, "undefined" !== typeof Ux.ctx && Ux.ctx && Ux.autoUnlock && Ux._unlockAudio(), Ux._howls.push(px), px._autoplay && px._queue.push({
            event: "play",
            action: function() {
              px.play()
            }
          }), px._preload && "none" !== px._preload && px.load(), px
        },
        load: function() {
          var xx = this,
            px = null;
          if (Ux.noAudio) xx._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof xx._src && (xx._src = [xx._src]);
            for (var gx = 0; gx < xx._src.length; gx++) {
              var Zx, Px;
              if (xx._format && xx._format[gx]) Zx = xx._format[gx];
              else {
                if ("string" !== typeof(Px = xx._src[gx])) {
                  xx._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Zx = /^data:audio\/([^;,]+);/i.exec(Px)) || (Zx = /\.([^.]+)$/.exec(Px.split("?", 1)[0])), Zx && (Zx = Zx[1].toLowerCase())
              }
              if (Zx || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Zx && Ux.codecs(Zx)) {
                px = xx._src[gx];
                break
              }
            }
            if (px) return xx._src = px, xx._state = "loading", "https:" === window.location.protocol && "http:" === px.slice(0, 5) && (xx._html5 = !0, xx._webAudio = !1), new Fx(xx), xx._webAudio && zx(xx), xx;
            xx._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(xx, px) {
          var gx = this,
            Zx = null;
          if ("number" === typeof xx) Zx = xx, xx = null;
          else {
            if ("string" === typeof xx && "loaded" === gx._state && !gx._sprite[xx]) return null;
            if ("undefined" === typeof xx && (xx = "__default", !gx._playLock)) {
              for (var Px = 0, bx = 0; bx < gx._sounds.length; bx++) gx._sounds[bx].Cs && !gx._sounds[bx]._ended && (Px++, Zx = gx._sounds[bx]._id);
              1 === Px ? xx = null : Zx = null
            }
          }
          var Fx = Zx ? gx._soundById(Zx) : gx._inactiveSound();
          if (!Fx) return null;
          if (Zx && !xx && (xx = Fx._sprite || "__default"), "loaded" !== gx._state) {
            Fx._sprite = xx, Fx._ended = !1;
            var fx = Fx._id;
            return gx._queue.push({
              event: "play",
              action: function() {
                gx.play(fx)
              }
            }), fx
          }
          if (Zx && !Fx.Cs) return px || gx._loadQueue("play"), Fx._id;
          gx._webAudio && Ux._autoResume();
          var zx = Math.max(0, Fx._seek > 0 ? Fx._seek : gx._sprite[xx][0] / 1e3),
            kx = Math.max(0, (gx._sprite[xx][0] + gx._sprite[xx][1]) / 1e3 - zx),
            sx = 1e3 * kx / Math.abs(Fx._rate),
            ax = gx._sprite[xx][0] / 1e3,
            wx = (gx._sprite[xx][0] + gx._sprite[xx][1]) / 1e3;
          Fx._sprite = xx, Fx._ended = !1;
          var Nx = function() {
            Fx.Cs = !1, Fx._seek = zx, Fx._start = ax, Fx._stop = wx, Fx._loop = !(!Fx._loop && !gx._sprite[xx][2])
          };
          if (!(zx >= wx)) {
            var lx = Fx._node;
            if (gx._webAudio) {
              var Ix = function() {
                gx._playLock = !1, Nx(), gx._refreshBuffer(Fx);
                var xx = Fx._muted || gx._muted ? 0 : Fx._volume;
                lx.gain.setValueAtTime(xx, Ux.ctx.currentTime), Fx._playStart = Ux.ctx.currentTime, "undefined" === typeof lx.bufferSource.start ? Fx._loop ? lx.bufferSource.noteGrainOn(0, zx, 86400) : lx.bufferSource.noteGrainOn(0, zx, kx) : Fx._loop ? lx.bufferSource.start(0, zx, 86400) : lx.bufferSource.start(0, zx, kx), sx !== 1 / 0 && (gx._endTimers[Fx._id] = setTimeout(gx._ended.bind(gx, Fx), sx)), px || setTimeout((function() {
                  gx._emit("play", Fx._id), gx._loadQueue()
                }), 0)
              };
              "running" === Ux.state && "interrupted" !== Ux.ctx.state ? Ix() : (gx._playLock = !0, gx.once("resume", Ix), gx._clearTimer(Fx._id))
            } else {
              var cx = function() {
                lx.currentTime = zx, lx.muted = Fx._muted || gx._muted || Ux._muted || lx.muted, lx.volume = Fx._volume * Ux.volume(), lx.playbackRate = Fx._rate;
                try {
                  var Zx = lx.play();
                  if (Zx && "undefined" !== typeof Promise && (Zx instanceof Promise || "function" === typeof Zx.then) ? (gx._playLock = !0, Nx(), Zx.then((function() {
                      gx._playLock = !1, lx._unlocked = !0, px ? gx._loadQueue() : gx._emit("play", Fx._id)
                    })).catch((function() {
                      gx._playLock = !1, gx._emit("playerror", Fx._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Fx._ended = !0, Fx.Cs = !0
                    }))) : px || (gx._playLock = !1, Nx(), gx._emit("play", Fx._id)), lx.playbackRate = Fx._rate, lx.paused) return void gx._emit("playerror", Fx._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== xx || Fx._loop ? gx._endTimers[Fx._id] = setTimeout(gx._ended.bind(gx, Fx), sx) : (gx._endTimers[Fx._id] = function() {
                    gx._ended(Fx), lx.removeEventListener("ended", gx._endTimers[Fx._id], !1)
                  }, lx.addEventListener("ended", gx._endTimers[Fx._id], !1))
                } catch (Px) {
                  gx._emit("playerror", Fx._id, Px)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === lx.src && (lx.src = gx._src, lx.load());
              var vx = window && window.ejecta || !lx.readyState && Ux._navigator.isCocoonJS;
              if (lx.readyState >= 3 || vx) cx();
              else {
                gx._playLock = !0, gx._state = "loading";
                var dx = function() {
                  gx._state = "loaded", cx(), lx.removeEventListener(Ux._canPlayEvent, dx, !1)
                };
                lx.addEventListener(Ux._canPlayEvent, dx, !1), gx._clearTimer(Fx._id)
              }
            }
            return Fx._id
          }
          gx._ended(Fx)
        },
        pause: function(xx) {
          var px = this;
          if ("loaded" !== px._state || px._playLock) return px._queue.push({
            event: "pause",
            action: function() {
              px.pause(xx)
            }
          }), px;
          for (var gx = px._getSoundIds(xx), Zx = 0; Zx < gx.length; Zx++) {
            px._clearTimer(gx[Zx]);
            var Px = px._soundById(gx[Zx]);
            if (Px && !Px.Cs && (Px._seek = px.seek(gx[Zx]), Px._rateSeek = 0, Px.Cs = !0, px._stopFade(gx[Zx]), Px._node))
              if (px._webAudio) {
                if (!Px._node.bufferSource) continue;
                "undefined" === typeof Px._node.bufferSource.stop ? Px._node.bufferSource.noteOff(0) : Px._node.bufferSource.stop(0), px._cleanBuffer(Px._node)
              } else isNaN(Px._node.duration) && Px._node.duration !== 1 / 0 || Px._node.pause();
            arguments[1] || px._emit("pause", Px ? Px._id : null)
          }
          return px
        },
        stop: function(xx, px) {
          var gx = this;
          if ("loaded" !== gx._state || gx._playLock) return gx._queue.push({
            event: "stop",
            action: function() {
              gx.stop(xx)
            }
          }), gx;
          for (var Zx = gx._getSoundIds(xx), Px = 0; Px < Zx.length; Px++) {
            gx._clearTimer(Zx[Px]);
            var Ux = gx._soundById(Zx[Px]);
            Ux && (Ux._seek = Ux._start || 0, Ux._rateSeek = 0, Ux.Cs = !0, Ux._ended = !0, gx._stopFade(Zx[Px]), Ux._node && (gx._webAudio ? Ux._node.bufferSource && ("undefined" === typeof Ux._node.bufferSource.stop ? Ux._node.bufferSource.noteOff(0) : Ux._node.bufferSource.stop(0), gx._cleanBuffer(Ux._node)) : isNaN(Ux._node.duration) && Ux._node.duration !== 1 / 0 || (Ux._node.currentTime = Ux._start || 0, Ux._node.pause(), Ux._node.duration === 1 / 0 && gx._clearSound(Ux._node))), px || gx._emit("stop", Ux._id))
          }
          return gx
        },
        mute: function(xx, px) {
          var gx = this;
          if ("loaded" !== gx._state || gx._playLock) return gx._queue.push({
            event: "mute",
            action: function() {
              gx.mute(xx, px)
            }
          }), gx;
          if ("undefined" === typeof px) {
            if ("boolean" !== typeof xx) return gx._muted;
            gx._muted = xx
          }
          for (var Zx = gx._getSoundIds(px), Px = 0; Px < Zx.length; Px++) {
            var bx = gx._soundById(Zx[Px]);
            bx && (bx._muted = xx, bx._interval && gx._stopFade(bx._id), gx._webAudio && bx._node ? bx._node.gain.setValueAtTime(xx ? 0 : bx._volume, Ux.ctx.currentTime) : bx._node && (bx._node.muted = !!Ux._muted || xx), gx._emit("mute", bx._id))
          }
          return gx
        },
        volume: function() {
          var xx, px, gx, Zx = this,
            Px = arguments;
          if (0 === Px.length) return Zx._volume;
          if (1 === Px.length || 2 === Px.length && "undefined" === typeof Px[1] ? Zx._getSoundIds().indexOf(Px[0]) >= 0 ? px = parseInt(Px[0], 10) : xx = parseFloat(Px[0]) : Px.length >= 2 && (xx = parseFloat(Px[0]), px = parseInt(Px[1], 10)), !("undefined" !== typeof xx && xx >= 0 && xx <= 1)) return (gx = px ? Zx._soundById(px) : Zx._sounds[0]) ? gx._volume : 0;
          if ("loaded" !== Zx._state || Zx._playLock) return Zx._queue.push({
            event: "volume",
            action: function() {
              Zx.volume.apply(Zx, Px)
            }
          }), Zx;
          "undefined" === typeof px && (Zx._volume = xx), px = Zx._getSoundIds(px);
          for (var bx = 0; bx < px.length; bx++)(gx = Zx._soundById(px[bx])) && (gx._volume = xx, Px[2] || Zx._stopFade(px[bx]), Zx._webAudio && gx._node && !gx._muted ? gx._node.gain.setValueAtTime(xx, Ux.ctx.currentTime) : gx._node && !gx._muted && (gx._node.volume = xx * Ux.volume()), Zx._emit("volume", gx._id));
          return Zx
        },
        fade: function(xx, px, gx, Zx) {
          var Px = this;
          if ("loaded" !== Px._state || Px._playLock) return Px._queue.push({
            event: "fade",
            action: function() {
              Px.fade(xx, px, gx, Zx)
            }
          }), Px;
          xx = Math.min(Math.max(0, parseFloat(xx)), 1), px = Math.min(Math.max(0, parseFloat(px)), 1), gx = parseFloat(gx), Px.volume(xx, Zx);
          for (var bx = Px._getSoundIds(Zx), Fx = 0; Fx < bx.length; Fx++) {
            var fx = Px._soundById(bx[Fx]);
            if (fx) {
              if (Zx || Px._stopFade(bx[Fx]), Px._webAudio && !fx._muted) {
                var zx = Ux.ctx.currentTime,
                  kx = zx + gx / 1e3;
                fx._volume = xx, fx._node.gain.setValueAtTime(xx, zx), fx._node.gain.linearRampToValueAtTime(px, kx)
              }
              Px._startFadeInterval(fx, xx, px, gx, bx[Fx], "undefined" === typeof Zx)
            }
          }
          return Px
        },
        _startFadeInterval: function(xx, px, gx, Zx, Px, Ux) {
          var bx = this,
            Fx = px,
            fx = gx - px,
            zx = Math.abs(fx / .01),
            kx = Math.max(4, zx > 0 ? Zx / zx : Zx),
            sx = Date.now();
          xx._fadeTo = gx, xx._interval = setInterval((function() {
            var Px = (Date.now() - sx) / Zx;
            sx = Date.now(), Fx += fx * Px, Fx = Math.round(100 * Fx) / 100, Fx = fx < 0 ? Math.max(gx, Fx) : Math.min(gx, Fx), bx._webAudio ? xx._volume = Fx : bx.volume(Fx, xx._id, !0), Ux && (bx._volume = Fx), (gx < px && Fx <= gx || gx > px && Fx >= gx) && (clearInterval(xx._interval), xx._interval = null, xx._fadeTo = null, bx.volume(gx, xx._id), bx._emit("fade", xx._id))
          }), kx)
        },
        _stopFade: function(xx) {
          var px = this,
            gx = px._soundById(xx);
          return gx && gx._interval && (px._webAudio && gx._node.gain.cancelScheduledValues(Ux.ctx.currentTime), clearInterval(gx._interval), gx._interval = null, px.volume(gx._fadeTo, xx), gx._fadeTo = null, px._emit("fade", xx)), px
        },
        loop: function() {
          var xx, px, gx, Zx = this,
            Px = arguments;
          if (0 === Px.length) return Zx._loop;
          if (1 === Px.length) {
            if ("boolean" !== typeof Px[0]) return !!(gx = Zx._soundById(parseInt(Px[0], 10))) && gx._loop;
            xx = Px[0], Zx._loop = xx
          } else 2 === Px.length && (xx = Px[0], px = parseInt(Px[1], 10));
          for (var Ux = Zx._getSoundIds(px), bx = 0; bx < Ux.length; bx++)(gx = Zx._soundById(Ux[bx])) && (gx._loop = xx, Zx._webAudio && gx._node && gx._node.bufferSource && (gx._node.bufferSource.loop = xx, xx && (gx._node.bufferSource.loopStart = gx._start || 0, gx._node.bufferSource.loopEnd = gx._stop, Zx.playing(Ux[bx]) && (Zx.pause(Ux[bx], !0), Zx.play(Ux[bx], !0)))));
          return Zx
        },
        rate: function() {
          var xx, px, gx, Zx = this,
            Px = arguments;
          if (0 === Px.length) px = Zx._sounds[0]._id;
          else if (1 === Px.length) {
            Zx._getSoundIds().indexOf(Px[0]) >= 0 ? px = parseInt(Px[0], 10) : xx = parseFloat(Px[0])
          } else 2 === Px.length && (xx = parseFloat(Px[0]), px = parseInt(Px[1], 10));
          if ("number" !== typeof xx) return (gx = Zx._soundById(px)) ? gx._rate : Zx._rate;
          if ("loaded" !== Zx._state || Zx._playLock) return Zx._queue.push({
            event: "rate",
            action: function() {
              Zx.rate.apply(Zx, Px)
            }
          }), Zx;
          "undefined" === typeof px && (Zx._rate = xx), px = Zx._getSoundIds(px);
          for (var bx = 0; bx < px.length; bx++)
            if (gx = Zx._soundById(px[bx])) {
              Zx.playing(px[bx]) && (gx._rateSeek = Zx.seek(px[bx]), gx._playStart = Zx._webAudio ? Ux.ctx.currentTime : gx._playStart), gx._rate = xx, Zx._webAudio && gx._node && gx._node.bufferSource ? gx._node.bufferSource.playbackRate.setValueAtTime(xx, Ux.ctx.currentTime) : gx._node && (gx._node.playbackRate = xx);
              var Fx = Zx.seek(px[bx]),
                fx = 1e3 * ((Zx._sprite[gx._sprite][0] + Zx._sprite[gx._sprite][1]) / 1e3 - Fx) / Math.abs(gx._rate);
              !Zx._endTimers[px[bx]] && gx.Cs || (Zx._clearTimer(px[bx]), Zx._endTimers[px[bx]] = setTimeout(Zx._ended.bind(Zx, gx), fx)), Zx._emit("rate", gx._id)
            } return Zx
        },
        seek: function() {
          var xx, px, gx = this,
            Zx = arguments;
          if (0 === Zx.length) gx._sounds.length && (px = gx._sounds[0]._id);
          else if (1 === Zx.length) {
            gx._getSoundIds().indexOf(Zx[0]) >= 0 ? px = parseInt(Zx[0], 10) : gx._sounds.length && (px = gx._sounds[0]._id, xx = parseFloat(Zx[0]))
          } else 2 === Zx.length && (xx = parseFloat(Zx[0]), px = parseInt(Zx[1], 10));
          if ("undefined" === typeof px) return 0;
          if ("number" === typeof xx && ("loaded" !== gx._state || gx._playLock)) return gx._queue.push({
            event: "seek",
            action: function() {
              gx.seek.apply(gx, Zx)
            }
          }), gx;
          var Px = gx._soundById(px);
          if (Px) {
            if (!("number" === typeof xx && xx >= 0)) {
              if (gx._webAudio) {
                var bx = gx.playing(px) ? Ux.ctx.currentTime - Px._playStart : 0,
                  Fx = Px._rateSeek ? Px._rateSeek - Px._seek : 0;
                return Px._seek + (Fx + bx * Math.abs(Px._rate))
              }
              return Px._node.currentTime
            }
            var fx = gx.playing(px);
            fx && gx.pause(px, !0), Px._seek = xx, Px._ended = !1, gx._clearTimer(px), gx._webAudio || !Px._node || isNaN(Px._node.duration) || (Px._node.currentTime = xx);
            var zx = function() {
              fx && gx.play(px, !0), gx._emit("seek", px)
            };
            if (fx && !gx._webAudio) {
              var kx = function() {
                gx._playLock ? setTimeout(kx, 0) : zx()
              };
              setTimeout(kx, 0)
            } else zx()
          }
          return gx
        },
        playing: function(xx) {
          var px = this;
          if ("number" === typeof xx) {
            var gx = px._soundById(xx);
            return !!gx && !gx.Cs
          }
          for (var Zx = 0; Zx < px._sounds.length; Zx++)
            if (!px._sounds[Zx].Cs) return !0;
          return !1
        },
        duration: function(xx) {
          var px = this,
            gx = px._duration,
            Zx = px._soundById(xx);
          return Zx && (gx = px._sprite[Zx._sprite][1] / 1e3), gx
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var xx = this, px = xx._sounds, gx = 0; gx < px.length; gx++) px[gx].Cs || xx.stop(px[gx]._id), xx._webAudio || (xx._clearSound(px[gx]._node), px[gx]._node.removeEventListener("error", px[gx]._errorFn, !1), px[gx]._node.removeEventListener(Ux._canPlayEvent, px[gx]._loadFn, !1), px[gx]._node.removeEventListener("ended", px[gx]._endFn, !1), Ux._releaseHtml5Audio(px[gx]._node)), delete px[gx]._node, xx._clearTimer(px[gx]._id);
          var Zx = Ux._howls.indexOf(xx);
          Zx >= 0 && Ux._howls.splice(Zx, 1);
          var Px = !0;
          for (gx = 0; gx < Ux._howls.length; gx++)
            if (Ux._howls[gx]._src === xx._src || xx._src.indexOf(Ux._howls[gx]._src) >= 0) {
              Px = !1;
              break
            } return fx && Px && delete fx[xx._src], Ux.noAudio = !1, xx._state = "unloaded", xx._sounds = [], xx = null, null
        },
        on: function(xx, px, gx, Zx) {
          var Px = this["_on" + xx];
          return "function" === typeof px && Px.push(Zx ? {
            id: gx,
            bs: px,
            once: Zx
          } : {
            id: gx,
            bs: px
          }), this
        },
        off: function(xx, px, gx) {
          var Zx = this,
            Px = Zx["_on" + xx],
            Ux = 0;
          if ("number" === typeof px && (gx = px, px = null), px || gx)
            for (Ux = 0; Ux < Px.length; Ux++) {
              var bx = gx === Px[Ux].id;
              if (px === Px[Ux].bs && bx || !px && bx) {
                Px.splice(Ux, 1);
                break
              }
            } else if (xx) Zx["_on" + xx] = [];
            else {
              var Fx = Object.keys(Zx);
              for (Ux = 0; Ux < Fx.length; Ux++) 0 === Fx[Ux].indexOf("_on") && Array.isArray(Zx[Fx[Ux]]) && (Zx[Fx[Ux]] = [])
            } return Zx
        },
        once: function(xx, px, gx) {
          return this.on(xx, px, gx, 1), this
        },
        _emit: function(xx, px, gx) {
          for (var Zx = this, Px = Zx["_on" + xx], Ux = Px.length - 1; Ux >= 0; Ux--) Px[Ux].id && Px[Ux].id !== px && "load" !== xx || (setTimeout(function(xx) {
            xx.call(this, px, gx)
          }.bind(Zx, Px[Ux].bs), 0), Px[Ux].once && Zx.off(xx, Px[Ux].bs, Px[Ux].id));
          return Zx._loadQueue(xx), Zx
        },
        _loadQueue: function(xx) {
          var px = this;
          if (px._queue.length > 0) {
            var gx = px._queue[0];
            gx.event === xx && (px._queue.shift(), px._loadQueue()), xx || gx.action()
          }
          return px
        },
        _ended: function(xx) {
          var px = this,
            gx = xx._sprite;
          if (!px._webAudio && xx._node && !xx._node.paused && !xx._node.ended && xx._node.currentTime < xx._stop) return setTimeout(px._ended.bind(px, xx), 100), px;
          var Zx = !(!xx._loop && !px._sprite[gx][2]);
          if (px._emit("end", xx._id), !px._webAudio && Zx && px.stop(xx._id, !0).play(xx._id), px._webAudio && Zx) {
            px._emit("play", xx._id), xx._seek = xx._start || 0, xx._rateSeek = 0, xx._playStart = Ux.ctx.currentTime;
            var Px = 1e3 * (xx._stop - xx._start) / Math.abs(xx._rate);
            px._endTimers[xx._id] = setTimeout(px._ended.bind(px, xx), Px)
          }
          return px._webAudio && !Zx && (xx.Cs = !0, xx._ended = !0, xx._seek = xx._start || 0, xx._rateSeek = 0, px._clearTimer(xx._id), px._cleanBuffer(xx._node), Ux._autoSuspend()), px._webAudio || Zx || px.stop(xx._id, !0), px
        },
        _clearTimer: function(xx) {
          var px = this;
          if (px._endTimers[xx]) {
            if ("function" !== typeof px._endTimers[xx]) clearTimeout(px._endTimers[xx]);
            else {
              var gx = px._soundById(xx);
              gx && gx._node && gx._node.removeEventListener("ended", px._endTimers[xx], !1)
            }
            delete px._endTimers[xx]
          }
          return px
        },
        _soundById: function(xx) {
          for (var px = this, gx = 0; gx < px._sounds.length; gx++)
            if (xx === px._sounds[gx]._id) return px._sounds[gx];
          return null
        },
        _inactiveSound: function() {
          var xx = this;
          xx._drain();
          for (var px = 0; px < xx._sounds.length; px++)
            if (xx._sounds[px]._ended) return xx._sounds[px].reset();
          return new Fx(xx)
        },
        _drain: function() {
          var xx = this,
            px = xx._pool,
            gx = 0,
            Zx = 0;
          if (!(xx._sounds.length < px)) {
            for (Zx = 0; Zx < xx._sounds.length; Zx++) xx._sounds[Zx]._ended && gx++;
            for (Zx = xx._sounds.length - 1; Zx >= 0; Zx--) {
              if (gx <= px) return;
              xx._sounds[Zx]._ended && (xx._webAudio && xx._sounds[Zx]._node && xx._sounds[Zx]._node.disconnect(0), xx._sounds.splice(Zx, 1), gx--)
            }
          }
        },
        _getSoundIds: function(xx) {
          if ("undefined" === typeof xx) {
            for (var px = [], gx = 0; gx < this._sounds.length; gx++) px.push(this._sounds[gx]._id);
            return px
          }
          return [xx]
        },
        _refreshBuffer: function(xx) {
          return xx._node.bufferSource = Ux.ctx.createBufferSource(), xx._node.bufferSource.buffer = fx[this._src], xx._panner ? xx._node.bufferSource.connect(xx._panner) : xx._node.bufferSource.connect(xx._node), xx._node.bufferSource.loop = xx._loop, xx._loop && (xx._node.bufferSource.loopStart = xx._start || 0, xx._node.bufferSource.loopEnd = xx._stop || 0), xx._node.bufferSource.playbackRate.setValueAtTime(xx._rate, Ux.ctx.currentTime), this
        },
        _cleanBuffer: function(xx) {
          var px = Ux._navigator && Ux._navigator.vendor.indexOf("Apple") >= 0;
          if (Ux._scratchBuffer && xx.bufferSource && (xx.bufferSource.onended = null, xx.bufferSource.disconnect(0), px)) try {
            xx.bufferSource.buffer = Ux._scratchBuffer
          } catch (gx) {}
          return xx.bufferSource = null, this
        },
        _clearSound: function(xx) {
          /MSIE |Trident\//.test(Ux._navigator && Ux._navigator.userAgent) || (xx.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Fx = function(xx) {
        this._parent = xx, this.init()
      };
      Fx.prototype = {
        init: function() {
          var xx = this,
            px = xx._parent;
          return xx._muted = px._muted, xx._loop = px._loop, xx._volume = px._volume, xx._rate = px._rate, xx._seek = 0, xx.Cs = !0, xx._ended = !0, xx._sprite = "__default", xx._id = ++Ux._counter, px._sounds.push(xx), xx.create(), xx
        },
        create: function() {
          var xx = this,
            px = xx._parent,
            gx = Ux._muted || xx._muted || xx._parent._muted ? 0 : xx._volume;
          return px._webAudio ? (xx._node = "undefined" === typeof Ux.ctx.createGain ? Ux.ctx.createGainNode() : Ux.ctx.createGain(), xx._node.gain.setValueAtTime(gx, Ux.ctx.currentTime), xx._node.paused = !0, xx._node.connect(Ux.masterGain)) : Ux.noAudio || (xx._node = Ux._obtainHtml5Audio(), xx._errorFn = xx._errorListener.bind(xx), xx._node.addEventListener("error", xx._errorFn, !1), xx._loadFn = xx._loadListener.bind(xx), xx._node.addEventListener(Ux._canPlayEvent, xx._loadFn, !1), xx._endFn = xx._endListener.bind(xx), xx._node.addEventListener("ended", xx._endFn, !1), xx._node.src = px._src, xx._node.preload = !0 === px._preload ? "auto" : px._preload, xx._node.volume = gx * Ux.volume(), xx._node.load()), xx
        },
        reset: function() {
          var xx = this,
            px = xx._parent;
          return xx._muted = px._muted, xx._loop = px._loop, xx._volume = px._volume, xx._rate = px._rate, xx._seek = 0, xx._rateSeek = 0, xx.Cs = !0, xx._ended = !0, xx._sprite = "__default", xx._id = ++Ux._counter, xx
        },
        _errorListener: function() {
          var xx = this;
          xx._parent._emit("loaderror", xx._id, xx._node.error ? xx._node.error.code : 0), xx._node.removeEventListener("error", xx._errorFn, !1)
        },
        _loadListener: function() {
          var xx = this,
            px = xx._parent;
          px._duration = Math.ceil(10 * xx._node.duration) / 10, 0 === Object.keys(px._sprite).length && (px._sprite = {
            __default: [0, 1e3 * px._duration]
          }), "loaded" !== px._state && (px._state = "loaded", px._emit("load"), px._loadQueue()), xx._node.removeEventListener(Ux._canPlayEvent, xx._loadFn, !1)
        },
        _endListener: function() {
          var xx = this,
            px = xx._parent;
          px._duration === 1 / 0 && (px._duration = Math.ceil(10 * xx._node.duration) / 10, px._sprite.__default[1] === 1 / 0 && (px._sprite.__default[1] = 1e3 * px._duration), px._ended(xx)), xx._node.removeEventListener("ended", xx._endFn, !1)
        }
      };
      var fx = {},
        zx = function(xx) {
          var px = xx._src;
          if (fx[px]) return xx._duration = fx[px].duration, void ax(xx);
          if (/^data:[^;]+;base64,/.test(px)) {
            for (var gx = atob(px.split(",")[1]), Zx = new Uint8Array(gx.length), Px = 0; Px < gx.length; ++Px) Zx[Px] = gx.charCodeAt(Px);
            sx(Zx.buffer, xx)
          } else {
            var Ux = new XMLHttpRequest;
            Ux.open(xx._xhr.method, px, !0), Ux.withCredentials = xx._xhr.withCredentials, Ux.responseType = "arraybuffer", xx._xhr.headers && Object.keys(xx._xhr.headers).forEach((function(px) {
              Ux.setRequestHeader(px, xx._xhr.headers[px])
            })), Ux.onload = function() {
              var px = (Ux.status + "")[0];
              "0" === px || "2" === px || "3" === px ? sx(Ux.response, xx) : xx._emit("loaderror", null, "Failed loading audio file with status: " + Ux.status + ".")
            }, Ux.onerror = function() {
              xx._webAudio && (xx._html5 = !0, xx._webAudio = !1, xx._sounds = [], delete fx[px], xx.load())
            }, kx(Ux)
          }
        },
        kx = function(xx) {
          try {
            xx.send()
          } catch (px) {
            xx.onerror()
          }
        },
        sx = function(xx, px) {
          var gx = function() {
              px._emit("loaderror", null, "Decoding audio data failed.")
            },
            Zx = function(xx) {
              xx && px._sounds.length > 0 ? (fx[px._src] = xx, ax(px, xx)) : gx()
            };
          "undefined" !== typeof Promise && 1 === Ux.ctx.decodeAudioData.length ? Ux.ctx.decodeAudioData(xx).then(Zx).catch(gx) : Ux.ctx.decodeAudioData(xx, Zx, gx)
        },
        ax = function(xx, px) {
          px && !xx._duration && (xx._duration = px.duration), 0 === Object.keys(xx._sprite).length && (xx._sprite = {
            __default: [0, 1e3 * xx._duration]
          }), "loaded" !== xx._state && (xx._state = "loaded", xx._emit("load"), xx._loadQueue())
        },
        wx = function() {
          if (Ux.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Ux.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Ux.ctx = new webkitAudioContext : Ux.usingWebAudio = !1
            } catch (Px) {
              Ux.usingWebAudio = !1
            }
            Ux.ctx || (Ux.usingWebAudio = !1);
            var xx = /iP(hone|od|ad)/.test(Ux._navigator && Ux._navigator.platform),
              px = Ux._navigator && Ux._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              gx = px ? parseInt(px[1], 10) : null;
            if (xx && gx && gx < 9) {
              var Zx = /safari/.test(Ux._navigator && Ux._navigator.userAgent.toLowerCase());
              Ux._navigator && !Zx && (Ux.usingWebAudio = !1)
            }
            Ux.usingWebAudio && (Ux.masterGain = "undefined" === typeof Ux.ctx.createGain ? Ux.ctx.createGainNode() : Ux.ctx.createGain(), Ux.masterGain.gain.setValueAtTime(Ux._muted ? 0 : Ux._volume, Ux.ctx.currentTime), Ux.masterGain.connect(Ux.ctx.destination)), Ux._setup()
          }
        };
      void 0 === (Zx = function() {
        return {
          Howler: Ux,
          Howl: bx
        }
      }.apply(px, [])) || (xx.exports = Zx), px.Howler = Ux, px.Howl = bx, "undefined" !== typeof gx.g ? (gx.g.HowlerGlobal = Px, gx.g.Howler = Ux, gx.g.Howl = bx, gx.g.Sound = Fx) : "undefined" !== typeof window && (window.HowlerGlobal = Px, window.Howler = Ux, window.Howl = bx, window.Sound = Fx)
    }(),
    function() {
      var xx;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(xx) {
        var px = this;
        if (!px.ctx || !px.ctx.listener) return px;
        for (var gx = px._howls.length - 1; gx >= 0; gx--) px._howls[gx].stereo(xx);
        return px
      }, HowlerGlobal.prototype.pos = function(xx, px, gx) {
        var Zx = this;
        return Zx.ctx && Zx.ctx.listener ? (px = "number" !== typeof px ? Zx._pos[1] : px, gx = "number" !== typeof gx ? Zx._pos[2] : gx, "number" !== typeof xx ? Zx._pos : (Zx._pos = [xx, px, gx], "undefined" !== typeof Zx.ctx.listener.positionX ? (Zx.ctx.listener.positionX.setTargetAtTime(Zx._pos[0], Howler.ctx.currentTime, .1), Zx.ctx.listener.positionY.setTargetAtTime(Zx._pos[1], Howler.ctx.currentTime, .1), Zx.ctx.listener.positionZ.setTargetAtTime(Zx._pos[2], Howler.ctx.currentTime, .1)) : Zx.ctx.listener.setPosition(Zx._pos[0], Zx._pos[1], Zx._pos[2]), Zx)) : Zx
      }, HowlerGlobal.prototype.orientation = function(xx, px, gx, Zx, Px, Ux) {
        var bx = this;
        if (!bx.ctx || !bx.ctx.listener) return bx;
        var Fx = bx._orientation;
        return px = "number" !== typeof px ? Fx[1] : px, gx = "number" !== typeof gx ? Fx[2] : gx, Zx = "number" !== typeof Zx ? Fx[3] : Zx, Px = "number" !== typeof Px ? Fx[4] : Px, Ux = "number" !== typeof Ux ? Fx[5] : Ux, "number" !== typeof xx ? Fx : (bx._orientation = [xx, px, gx, Zx, Px, Ux], "undefined" !== typeof bx.ctx.listener.forwardX ? (bx.ctx.listener.forwardX.setTargetAtTime(xx, Howler.ctx.currentTime, .1), bx.ctx.listener.forwardY.setTargetAtTime(px, Howler.ctx.currentTime, .1), bx.ctx.listener.forwardZ.setTargetAtTime(gx, Howler.ctx.currentTime, .1), bx.ctx.listener.upX.setTargetAtTime(Zx, Howler.ctx.currentTime, .1), bx.ctx.listener.upY.setTargetAtTime(Px, Howler.ctx.currentTime, .1), bx.ctx.listener.upZ.setTargetAtTime(Ux, Howler.ctx.currentTime, .1)) : bx.ctx.listener.setOrientation(xx, px, gx, Zx, Px, Ux), bx)
      }, Howl.prototype.init = (xx = Howl.prototype.init, function(px) {
        var gx = this;
        return gx._orientation = px.orientation || [1, 0, 0], gx._stereo = px.stereo || null, gx._pos = px.pos || null, gx._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof px.coneInnerAngle ? px.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof px.coneOuterAngle ? px.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof px.coneOuterGain ? px.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof px.distanceModel ? px.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof px.maxDistance ? px.maxDistance : 1e4,
          panningModel: "undefined" !== typeof px.panningModel ? px.panningModel : "HRTF",
          refDistance: "undefined" !== typeof px.refDistance ? px.refDistance : 1,
          rolloffFactor: "undefined" !== typeof px.rolloffFactor ? px.rolloffFactor : 1
        }, gx._onstereo = px.onstereo ? [{
          bs: px.onstereo
        }] : [], gx._onpos = px.onpos ? [{
          bs: px.onpos
        }] : [], gx._onorientation = px.onorientation ? [{
          bs: px.onorientation
        }] : [], xx.call(this, px)
      }), Howl.prototype.stereo = function(xx, gx) {
        var Zx = this;
        if (!Zx._webAudio) return Zx;
        if ("loaded" !== Zx._state) return Zx._queue.push({
          event: "stereo",
          action: function() {
            Zx.stereo(xx, gx)
          }
        }), Zx;
        var Px = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof gx) {
          if ("number" !== typeof xx) return Zx._stereo;
          Zx._stereo = xx, Zx._pos = [xx, 0, 0]
        }
        for (var Ux = Zx._getSoundIds(gx), bx = 0; bx < Ux.length; bx++) {
          var Fx = Zx._soundById(Ux[bx]);
          if (Fx) {
            if ("number" !== typeof xx) return Fx._stereo;
            Fx._stereo = xx, Fx._pos = [xx, 0, 0], Fx._node && (Fx._pannerAttr.panningModel = "equalpower", Fx._panner && Fx._panner.pan || px(Fx, Px), "spatial" === Px ? "undefined" !== typeof Fx._panner.positionX ? (Fx._panner.positionX.setValueAtTime(xx, Howler.ctx.currentTime), Fx._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Fx._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Fx._panner.setPosition(xx, 0, 0) : Fx._panner.pan.setValueAtTime(xx, Howler.ctx.currentTime)), Zx._emit("stereo", Fx._id)
          }
        }
        return Zx
      }, Howl.prototype.pos = function(xx, gx, Zx, Px) {
        var Ux = this;
        if (!Ux._webAudio) return Ux;
        if ("loaded" !== Ux._state) return Ux._queue.push({
          event: "pos",
          action: function() {
            Ux.pos(xx, gx, Zx, Px)
          }
        }), Ux;
        if (gx = "number" !== typeof gx ? 0 : gx, Zx = "number" !== typeof Zx ? -.5 : Zx, "undefined" === typeof Px) {
          if ("number" !== typeof xx) return Ux._pos;
          Ux._pos = [xx, gx, Zx]
        }
        for (var bx = Ux._getSoundIds(Px), Fx = 0; Fx < bx.length; Fx++) {
          var fx = Ux._soundById(bx[Fx]);
          if (fx) {
            if ("number" !== typeof xx) return fx._pos;
            fx._pos = [xx, gx, Zx], fx._node && (fx._panner && !fx._panner.pan || px(fx, "spatial"), "undefined" !== typeof fx._panner.positionX ? (fx._panner.positionX.setValueAtTime(xx, Howler.ctx.currentTime), fx._panner.positionY.setValueAtTime(gx, Howler.ctx.currentTime), fx._panner.positionZ.setValueAtTime(Zx, Howler.ctx.currentTime)) : fx._panner.setPosition(xx, gx, Zx)), Ux._emit("pos", fx._id)
          }
        }
        return Ux
      }, Howl.prototype.orientation = function(xx, gx, Zx, Px) {
        var Ux = this;
        if (!Ux._webAudio) return Ux;
        if ("loaded" !== Ux._state) return Ux._queue.push({
          event: "orientation",
          action: function() {
            Ux.orientation(xx, gx, Zx, Px)
          }
        }), Ux;
        if (gx = "number" !== typeof gx ? Ux._orientation[1] : gx, Zx = "number" !== typeof Zx ? Ux._orientation[2] : Zx, "undefined" === typeof Px) {
          if ("number" !== typeof xx) return Ux._orientation;
          Ux._orientation = [xx, gx, Zx]
        }
        for (var bx = Ux._getSoundIds(Px), Fx = 0; Fx < bx.length; Fx++) {
          var fx = Ux._soundById(bx[Fx]);
          if (fx) {
            if ("number" !== typeof xx) return fx._orientation;
            fx._orientation = [xx, gx, Zx], fx._node && (fx._panner || (fx._pos || (fx._pos = Ux._pos || [0, 0, -.5]), px(fx, "spatial")), "undefined" !== typeof fx._panner.orientationX ? (fx._panner.orientationX.setValueAtTime(xx, Howler.ctx.currentTime), fx._panner.orientationY.setValueAtTime(gx, Howler.ctx.currentTime), fx._panner.orientationZ.setValueAtTime(Zx, Howler.ctx.currentTime)) : fx._panner.setOrientation(xx, gx, Zx)), Ux._emit("orientation", fx._id)
          }
        }
        return Ux
      }, Howl.prototype.pannerAttr = function() {
        var xx, gx, Zx, Px = this,
          Ux = arguments;
        if (!Px._webAudio) return Px;
        if (0 === Ux.length) return Px._pannerAttr;
        if (1 === Ux.length) {
          if ("object" !== typeof Ux[0]) return (Zx = Px._soundById(parseInt(Ux[0], 10))) ? Zx._pannerAttr : Px._pannerAttr;
          xx = Ux[0], "undefined" === typeof gx && (xx.pannerAttr || (xx.pannerAttr = {
            coneInnerAngle: xx.coneInnerAngle,
            coneOuterAngle: xx.coneOuterAngle,
            coneOuterGain: xx.coneOuterGain,
            distanceModel: xx.distanceModel,
            maxDistance: xx.maxDistance,
            refDistance: xx.refDistance,
            rolloffFactor: xx.rolloffFactor,
            panningModel: xx.panningModel
          }), Px._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof xx.pannerAttr.coneInnerAngle ? xx.pannerAttr.coneInnerAngle : Px._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof xx.pannerAttr.coneOuterAngle ? xx.pannerAttr.coneOuterAngle : Px._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof xx.pannerAttr.coneOuterGain ? xx.pannerAttr.coneOuterGain : Px._coneOuterGain,
            distanceModel: "undefined" !== typeof xx.pannerAttr.distanceModel ? xx.pannerAttr.distanceModel : Px._distanceModel,
            maxDistance: "undefined" !== typeof xx.pannerAttr.maxDistance ? xx.pannerAttr.maxDistance : Px._maxDistance,
            refDistance: "undefined" !== typeof xx.pannerAttr.refDistance ? xx.pannerAttr.refDistance : Px._refDistance,
            rolloffFactor: "undefined" !== typeof xx.pannerAttr.rolloffFactor ? xx.pannerAttr.rolloffFactor : Px._rolloffFactor,
            panningModel: "undefined" !== typeof xx.pannerAttr.panningModel ? xx.pannerAttr.panningModel : Px._panningModel
          })
        } else 2 === Ux.length && (xx = Ux[0], gx = parseInt(Ux[1], 10));
        for (var bx = Px._getSoundIds(gx), Fx = 0; Fx < bx.length; Fx++)
          if (Zx = Px._soundById(bx[Fx])) {
            var fx = Zx._pannerAttr;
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
            var zx = Zx._panner;
            zx ? (zx.coneInnerAngle = fx.coneInnerAngle, zx.coneOuterAngle = fx.coneOuterAngle, zx.coneOuterGain = fx.coneOuterGain, zx.distanceModel = fx.distanceModel, zx.maxDistance = fx.maxDistance, zx.refDistance = fx.refDistance, zx.rolloffFactor = fx.rolloffFactor, zx.panningModel = fx.panningModel) : (Zx._pos || (Zx._pos = Px._pos || [0, 0, -.5]), px(Zx, "spatial"))
          } return Px
      }, Sound.prototype.init = function(xx) {
        return function() {
          var px = this,
            gx = px._parent;
          px._orientation = gx._orientation, px._stereo = gx._stereo, px._pos = gx._pos, px._pannerAttr = gx._pannerAttr, xx.call(this), px._stereo ? gx.stereo(px._stereo) : px._pos && gx.pos(px._pos[0], px._pos[1], px._pos[2], px._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(xx) {
        return function() {
          var px = this,
            gx = px._parent;
          return px._orientation = gx._orientation, px._stereo = gx._stereo, px._pos = gx._pos, px._pannerAttr = gx._pannerAttr, px._stereo ? gx.stereo(px._stereo) : px._pos ? gx.pos(px._pos[0], px._pos[1], px._pos[2], px._id) : px._panner && (px._panner.disconnect(0), px._panner = void 0, gx._refreshBuffer(px)), xx.call(this)
        }
      }(Sound.prototype.reset);
      var px = function(xx, px) {
        "spatial" === (px = px || "spatial") ? (xx._panner = Howler.ctx.createPanner(), xx._panner.coneInnerAngle = xx._pannerAttr.coneInnerAngle, xx._panner.coneOuterAngle = xx._pannerAttr.coneOuterAngle, xx._panner.coneOuterGain = xx._pannerAttr.coneOuterGain, xx._panner.distanceModel = xx._pannerAttr.distanceModel, xx._panner.maxDistance = xx._pannerAttr.maxDistance, xx._panner.refDistance = xx._pannerAttr.refDistance, xx._panner.rolloffFactor = xx._pannerAttr.rolloffFactor, xx._panner.panningModel = xx._pannerAttr.panningModel, "undefined" !== typeof xx._panner.positionX ? (xx._panner.positionX.setValueAtTime(xx._pos[0], Howler.ctx.currentTime), xx._panner.positionY.setValueAtTime(xx._pos[1], Howler.ctx.currentTime), xx._panner.positionZ.setValueAtTime(xx._pos[2], Howler.ctx.currentTime)) : xx._panner.setPosition(xx._pos[0], xx._pos[1], xx._pos[2]), "undefined" !== typeof xx._panner.orientationX ? (xx._panner.orientationX.setValueAtTime(xx._orientation[0], Howler.ctx.currentTime), xx._panner.orientationY.setValueAtTime(xx._orientation[1], Howler.ctx.currentTime), xx._panner.orientationZ.setValueAtTime(xx._orientation[2], Howler.ctx.currentTime)) : xx._panner.setOrientation(xx._orientation[0], xx._orientation[1], xx._orientation[2])) : (xx._panner = Howler.ctx.createStereoPanner(), xx._panner.pan.setValueAtTime(xx._stereo, Howler.ctx.currentTime)), xx._panner.connect(xx._node), xx.Cs || xx._parent.pause(xx._id, !0).play(xx._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);