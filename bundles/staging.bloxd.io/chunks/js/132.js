/*! For license information please see wzxp2c.132.b668507d.chunk.js.LICENSE.txt */
export const id = 132;
export const ids = [132];
export const modules = {
  7509: (pp, op, gp) => {
    var Zp;
    ! function() {
      var Tp = function() {
        this.init()
      };
      Tp.prototype = {
        init: function() {
          var pp = this || zp;
          return pp._counter = 1e3, pp._html5AudioPool = [], pp.html5PoolSize = 10, pp._codecs = {}, pp._howls = [], pp._muted = !1, pp._volume = 1, pp._canPlayEvent = "canplaythrough", pp._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, pp.masterGain = null, pp.noAudio = !1, pp.usingWebAudio = !0, pp.autoSuspend = !0, pp.ctx = null, pp.autoUnlock = !0, pp._setup(), pp
        },
        volume: function(pp) {
          var op = this || zp;
          if (pp = parseFloat(pp), op.ctx || jp(), "undefined" !== typeof pp && pp >= 0 && pp <= 1) {
            if (op._volume = pp, op._muted) return op;
            op.usingWebAudio && op.masterGain.gain.setValueAtTime(pp, zp.ctx.currentTime);
            for (var gp = 0; gp < op._howls.length; gp++)
              if (!op._howls[gp]._webAudio)
                for (var Zp = op._howls[gp]._getSoundIds(), Tp = 0; Tp < Zp.length; Tp++) {
                  var Op = op._howls[gp]._soundById(Zp[Tp]);
                  Op && Op._node && (Op._node.volume = Op._volume * pp)
                }
            return op
          }
          return op._volume
        },
        mute: function(pp) {
          var op = this || zp;
          op.ctx || jp(), op._muted = pp, op.usingWebAudio && op.masterGain.gain.setValueAtTime(pp ? 0 : op._volume, zp.ctx.currentTime);
          for (var gp = 0; gp < op._howls.length; gp++)
            if (!op._howls[gp]._webAudio)
              for (var Zp = op._howls[gp]._getSoundIds(), Tp = 0; Tp < Zp.length; Tp++) {
                var Op = op._howls[gp]._soundById(Zp[Tp]);
                Op && Op._node && (Op._node.muted = !!pp || Op._muted)
              }
          return op
        },
        stop: function() {
          for (var pp = this || zp, op = 0; op < pp._howls.length; op++) pp._howls[op].stop();
          return pp
        },
        unload: function() {
          for (var pp = this || zp, op = pp._howls.length - 1; op >= 0; op--) pp._howls[op].unload();
          return pp.usingWebAudio && pp.ctx && "undefined" !== typeof pp.ctx.close && (pp.ctx.close(), pp.ctx = null, jp()), pp
        },
        codecs: function(pp) {
          return (this || zp)._codecs[pp.replace(/^x-/, "")]
        },
        _setup: function() {
          var pp = this || zp;
          if (pp.state = pp.ctx && pp.ctx.state || "suspended", pp._autoSuspend(), !pp.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (pp._canPlayEvent = "canplay")
            } catch (op) {
              pp.noAudio = !0
            } else pp.noAudio = !0;
          try {
            (new Audio).muted && (pp.noAudio = !0)
          } catch (op) {}
          return pp.noAudio || pp._setupCodecs(), pp
        },
        _setupCodecs: function() {
          var pp = this || zp,
            op = null;
          try {
            op = "undefined" !== typeof Audio ? new Audio : null
          } catch (Ip) {
            return pp
          }
          if (!op || "function" !== typeof op.canPlayType) return pp;
          var gp = op.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Zp = pp._navigator ? pp._navigator.userAgent : "",
            Tp = Zp.match(/OPR\/([0-6].)/g),
            Op = Tp && parseInt(Tp[0].split("/")[1], 10) < 33,
            Dp = -1 !== Zp.indexOf("Safari") && -1 === Zp.indexOf("Chrome"),
            ap = Zp.match(/Version\/(.*?) /),
            Bp = Dp && ap && parseInt(ap[1], 10) < 15;
          return pp._codecs = {
            mp3: !(Op || !gp && !op.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!gp,
            opus: !!op.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!op.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!op.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(op.canPlayType('audio/wav; codecs="1"') || op.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!op.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!op.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(op.canPlayType("audio/x-m4a;") || op.canPlayType("audio/m4a;") || op.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(op.canPlayType("audio/x-m4b;") || op.canPlayType("audio/m4b;") || op.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(op.canPlayType("audio/x-mp4;") || op.canPlayType("audio/mp4;") || op.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Bp || !op.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Bp || !op.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!op.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(op.canPlayType("audio/x-flac;") || op.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, pp
        },
        _unlockAudio: function() {
          var pp = this || zp;
          if (!pp._audioUnlocked && pp.ctx) {
            pp._audioUnlocked = !1, pp.autoUnlock = !1, pp._mobileUnloaded || 44100 === pp.ctx.sampleRate || (pp._mobileUnloaded = !0, pp.unload()), pp._scratchBuffer = pp.ctx.createBuffer(1, 1, 22050);
            var op = function(gp) {
              for (; pp._html5AudioPool.length < pp.html5PoolSize;) try {
                var Zp = new Audio;
                Zp._unlocked = !0, pp._releaseHtml5Audio(Zp)
              } catch (gp) {
                pp.noAudio = !0;
                break
              }
              for (var Tp = 0; Tp < pp._howls.length; Tp++)
                if (!pp._howls[Tp]._webAudio)
                  for (var zp = pp._howls[Tp]._getSoundIds(), Op = 0; Op < zp.length; Op++) {
                    var Dp = pp._howls[Tp]._soundById(zp[Op]);
                    Dp && Dp._node && !Dp._node._unlocked && (Dp._node._unlocked = !0, Dp._node.load())
                  }
              pp._autoResume();
              var ap = pp.ctx.createBufferSource();
              ap.buffer = pp._scratchBuffer, ap.connect(pp.ctx.destination), "undefined" === typeof ap.start ? ap.noteOn(0) : ap.start(0), "function" === typeof pp.ctx.resume && pp.ctx.resume(), ap.onended = function() {
                ap.disconnect(0), pp._audioUnlocked = !0, document.removeEventListener("touchstart", op, !0), document.removeEventListener("touchend", op, !0), document.removeEventListener("click", op, !0), document.removeEventListener("keydown", op, !0);
                for (var gp = 0; gp < pp._howls.length; gp++) pp._howls[gp]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", op, !0), document.addEventListener("touchend", op, !0), document.addEventListener("click", op, !0), document.addEventListener("keydown", op, !0), pp
          }
        },
        _obtainHtml5Audio: function() {
          var pp = this || zp;
          if (pp._html5AudioPool.length) return pp._html5AudioPool.pop();
          var op = (new Audio).play();
          return op && "undefined" !== typeof Promise && (op instanceof Promise || "function" === typeof op.then) && op.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(pp) {
          var op = this || zp;
          return pp._unlocked && op._html5AudioPool.push(pp), op
        },
        _autoSuspend: function() {
          var pp = this;
          if (pp.autoSuspend && pp.ctx && "undefined" !== typeof pp.ctx.suspend && zp.usingWebAudio) {
            for (var op = 0; op < pp._howls.length; op++)
              if (pp._howls[op]._webAudio)
                for (var gp = 0; gp < pp._howls[op]._sounds.length; gp++)
                  if (!pp._howls[op]._sounds[gp].Jl) return pp;
            return pp._suspendTimer && clearTimeout(pp._suspendTimer), pp._suspendTimer = setTimeout((function() {
              if (pp.autoSuspend) {
                pp._suspendTimer = null, pp.state = "suspending";
                var op = function() {
                  pp.state = "suspended", pp._resumeAfterSuspend && (delete pp._resumeAfterSuspend, pp._autoResume())
                };
                pp.ctx.suspend().then(op, op)
              }
            }), 3e4), pp
          }
        },
        _autoResume: function() {
          var pp = this;
          if (pp.ctx && "undefined" !== typeof pp.ctx.resume && zp.usingWebAudio) return "running" === pp.state && "interrupted" !== pp.ctx.state && pp._suspendTimer ? (clearTimeout(pp._suspendTimer), pp._suspendTimer = null) : "suspended" === pp.state || "running" === pp.state && "interrupted" === pp.ctx.state ? (pp.ctx.resume().then((function() {
            pp.state = "running";
            for (var op = 0; op < pp._howls.length; op++) pp._howls[op]._emit("resume")
          })), pp._suspendTimer && (clearTimeout(pp._suspendTimer), pp._suspendTimer = null)) : "suspending" === pp.state && (pp._resumeAfterSuspend = !0), pp
        }
      };
      var zp = new Tp,
        Op = function(pp) {
          pp.src && 0 !== pp.src.length ? this.init(pp) : console.error("An array of source files must be passed with any new Howl.")
        };
      Op.prototype = {
        init: function(pp) {
          var op = this;
          return zp.ctx || jp(), op._autoplay = pp.autoplay || !1, op._format = "string" !== typeof pp.format ? pp.format : [pp.format], op._html5 = pp.html5 || !1, op._muted = pp.mute || !1, op._loop = pp.loop || !1, op._pool = pp.pool || 5, op._preload = "boolean" !== typeof pp.preload && "metadata" !== pp.preload || pp.preload, op._rate = pp.rate || 1, op._sprite = pp.sprite || {}, op._src = "string" !== typeof pp.src ? pp.src : [pp.src], op._volume = void 0 !== pp.volume ? pp.volume : 1, op._xhr = {
            method: pp.xhr && pp.xhr.method ? pp.xhr.method : "GET",
            headers: pp.xhr && pp.xhr.headers ? pp.xhr.headers : null,
            withCredentials: !(!pp.xhr || !pp.xhr.withCredentials) && pp.xhr.withCredentials
          }, op._duration = 0, op._state = "unloaded", op._sounds = [], op._endTimers = {}, op._queue = [], op._playLock = !1, op._onend = pp.onend ? [{
            Il: pp.onend
          }] : [], op._onfade = pp.onfade ? [{
            Il: pp.onfade
          }] : [], op._onload = pp.onload ? [{
            Il: pp.onload
          }] : [], op._onloaderror = pp.onloaderror ? [{
            Il: pp.onloaderror
          }] : [], op._onplayerror = pp.onplayerror ? [{
            Il: pp.onplayerror
          }] : [], op._onpause = pp.onpause ? [{
            Il: pp.onpause
          }] : [], op._onplay = pp.onplay ? [{
            Il: pp.onplay
          }] : [], op._onstop = pp.onstop ? [{
            Il: pp.onstop
          }] : [], op._onmute = pp.onmute ? [{
            Il: pp.onmute
          }] : [], op._onvolume = pp.onvolume ? [{
            Il: pp.onvolume
          }] : [], op._onrate = pp.onrate ? [{
            Il: pp.onrate
          }] : [], op._onseek = pp.onseek ? [{
            Il: pp.onseek
          }] : [], op._onunlock = pp.onunlock ? [{
            Il: pp.onunlock
          }] : [], op._onresume = [], op._webAudio = zp.usingWebAudio && !op._html5, "undefined" !== typeof zp.ctx && zp.ctx && zp.autoUnlock && zp._unlockAudio(), zp._howls.push(op), op._autoplay && op._queue.push({
            event: "play",
            action: function() {
              op.play()
            }
          }), op._preload && "none" !== op._preload && op.load(), op
        },
        load: function() {
          var pp = this,
            op = null;
          if (zp.noAudio) pp._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof pp._src && (pp._src = [pp._src]);
            for (var gp = 0; gp < pp._src.length; gp++) {
              var Zp, Tp;
              if (pp._format && pp._format[gp]) Zp = pp._format[gp];
              else {
                if ("string" !== typeof(Tp = pp._src[gp])) {
                  pp._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Zp = /^data:audio\/([^;,]+);/i.exec(Tp)) || (Zp = /\.([^.]+)$/.exec(Tp.split("?", 1)[0])), Zp && (Zp = Zp[1].toLowerCase())
              }
              if (Zp || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Zp && zp.codecs(Zp)) {
                op = pp._src[gp];
                break
              }
            }
            if (op) return pp._src = op, pp._state = "loading", "https:" === window.location.protocol && "http:" === op.slice(0, 5) && (pp._html5 = !0, pp._webAudio = !1), new Dp(pp), pp._webAudio && Bp(pp), pp;
            pp._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(pp, op) {
          var gp = this,
            Zp = null;
          if ("number" === typeof pp) Zp = pp, pp = null;
          else {
            if ("string" === typeof pp && "loaded" === gp._state && !gp._sprite[pp]) return null;
            if ("undefined" === typeof pp && (pp = "__default", !gp._playLock)) {
              for (var Tp = 0, Op = 0; Op < gp._sounds.length; Op++) gp._sounds[Op].Jl && !gp._sounds[Op]._ended && (Tp++, Zp = gp._sounds[Op]._id);
              1 === Tp ? pp = null : Zp = null
            }
          }
          var Dp = Zp ? gp._soundById(Zp) : gp._inactiveSound();
          if (!Dp) return null;
          if (Zp && !pp && (pp = Dp._sprite || "__default"), "loaded" !== gp._state) {
            Dp._sprite = pp, Dp._ended = !1;
            var ap = Dp._id;
            return gp._queue.push({
              event: "play",
              action: function() {
                gp.play(ap)
              }
            }), ap
          }
          if (Zp && !Dp.Jl) return op || gp._loadQueue("play"), Dp._id;
          gp._webAudio && zp._autoResume();
          var Bp = Math.max(0, Dp._seek > 0 ? Dp._seek : gp._sprite[pp][0] / 1e3),
            Ip = Math.max(0, (gp._sprite[pp][0] + gp._sprite[pp][1]) / 1e3 - Bp),
            lp = 1e3 * Ip / Math.abs(Dp._rate),
            bp = gp._sprite[pp][0] / 1e3,
            jp = (gp._sprite[pp][0] + gp._sprite[pp][1]) / 1e3;
          Dp._sprite = pp, Dp._ended = !1;
          var qp = function() {
            Dp.Jl = !1, Dp._seek = Bp, Dp._start = bp, Dp._stop = jp, Dp._loop = !(!Dp._loop && !gp._sprite[pp][2])
          };
          if (!(Bp >= jp)) {
            var Cp = Dp._node;
            if (gp._webAudio) {
              var ip = function() {
                gp._playLock = !1, qp(), gp._refreshBuffer(Dp);
                var pp = Dp._muted || gp._muted ? 0 : Dp._volume;
                Cp.gain.setValueAtTime(pp, zp.ctx.currentTime), Dp._playStart = zp.ctx.currentTime, "undefined" === typeof Cp.bufferSource.start ? Dp._loop ? Cp.bufferSource.noteGrainOn(0, Bp, 86400) : Cp.bufferSource.noteGrainOn(0, Bp, Ip) : Dp._loop ? Cp.bufferSource.start(0, Bp, 86400) : Cp.bufferSource.start(0, Bp, Ip), lp !== 1 / 0 && (gp._endTimers[Dp._id] = setTimeout(gp._ended.bind(gp, Dp), lp)), op || setTimeout((function() {
                  gp._emit("play", Dp._id), gp._loadQueue()
                }), 0)
              };
              "running" === zp.state && "interrupted" !== zp.ctx.state ? ip() : (gp._playLock = !0, gp.once("resume", ip), gp._clearTimer(Dp._id))
            } else {
              var Up = function() {
                Cp.currentTime = Bp, Cp.muted = Dp._muted || gp._muted || zp._muted || Cp.muted, Cp.volume = Dp._volume * zp.volume(), Cp.playbackRate = Dp._rate;
                try {
                  var Zp = Cp.play();
                  if (Zp && "undefined" !== typeof Promise && (Zp instanceof Promise || "function" === typeof Zp.then) ? (gp._playLock = !0, qp(), Zp.then((function() {
                      gp._playLock = !1, Cp._unlocked = !0, op ? gp._loadQueue() : gp._emit("play", Dp._id)
                    })).catch((function() {
                      gp._playLock = !1, gp._emit("playerror", Dp._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Dp._ended = !0, Dp.Jl = !0
                    }))) : op || (gp._playLock = !1, qp(), gp._emit("play", Dp._id)), Cp.playbackRate = Dp._rate, Cp.paused) return void gp._emit("playerror", Dp._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== pp || Dp._loop ? gp._endTimers[Dp._id] = setTimeout(gp._ended.bind(gp, Dp), lp) : (gp._endTimers[Dp._id] = function() {
                    gp._ended(Dp), Cp.removeEventListener("ended", gp._endTimers[Dp._id], !1)
                  }, Cp.addEventListener("ended", gp._endTimers[Dp._id], !1))
                } catch (Tp) {
                  gp._emit("playerror", Dp._id, Tp)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Cp.src && (Cp.src = gp._src, Cp.load());
              var rp = window && window.ejecta || !Cp.readyState && zp._navigator.isCocoonJS;
              if (Cp.readyState >= 3 || rp) Up();
              else {
                gp._playLock = !0, gp._state = "loading";
                var dp = function() {
                  gp._state = "loaded", Up(), Cp.removeEventListener(zp._canPlayEvent, dp, !1)
                };
                Cp.addEventListener(zp._canPlayEvent, dp, !1), gp._clearTimer(Dp._id)
              }
            }
            return Dp._id
          }
          gp._ended(Dp)
        },
        pause: function(pp) {
          var op = this;
          if ("loaded" !== op._state || op._playLock) return op._queue.push({
            event: "pause",
            action: function() {
              op.pause(pp)
            }
          }), op;
          for (var gp = op._getSoundIds(pp), Zp = 0; Zp < gp.length; Zp++) {
            op._clearTimer(gp[Zp]);
            var Tp = op._soundById(gp[Zp]);
            if (Tp && !Tp.Jl && (Tp._seek = op.seek(gp[Zp]), Tp._rateSeek = 0, Tp.Jl = !0, op._stopFade(gp[Zp]), Tp._node))
              if (op._webAudio) {
                if (!Tp._node.bufferSource) continue;
                "undefined" === typeof Tp._node.bufferSource.stop ? Tp._node.bufferSource.noteOff(0) : Tp._node.bufferSource.stop(0), op._cleanBuffer(Tp._node)
              } else isNaN(Tp._node.duration) && Tp._node.duration !== 1 / 0 || Tp._node.pause();
            arguments[1] || op._emit("pause", Tp ? Tp._id : null)
          }
          return op
        },
        stop: function(pp, op) {
          var gp = this;
          if ("loaded" !== gp._state || gp._playLock) return gp._queue.push({
            event: "stop",
            action: function() {
              gp.stop(pp)
            }
          }), gp;
          for (var Zp = gp._getSoundIds(pp), Tp = 0; Tp < Zp.length; Tp++) {
            gp._clearTimer(Zp[Tp]);
            var zp = gp._soundById(Zp[Tp]);
            zp && (zp._seek = zp._start || 0, zp._rateSeek = 0, zp.Jl = !0, zp._ended = !0, gp._stopFade(Zp[Tp]), zp._node && (gp._webAudio ? zp._node.bufferSource && ("undefined" === typeof zp._node.bufferSource.stop ? zp._node.bufferSource.noteOff(0) : zp._node.bufferSource.stop(0), gp._cleanBuffer(zp._node)) : isNaN(zp._node.duration) && zp._node.duration !== 1 / 0 || (zp._node.currentTime = zp._start || 0, zp._node.pause(), zp._node.duration === 1 / 0 && gp._clearSound(zp._node))), op || gp._emit("stop", zp._id))
          }
          return gp
        },
        mute: function(pp, op) {
          var gp = this;
          if ("loaded" !== gp._state || gp._playLock) return gp._queue.push({
            event: "mute",
            action: function() {
              gp.mute(pp, op)
            }
          }), gp;
          if ("undefined" === typeof op) {
            if ("boolean" !== typeof pp) return gp._muted;
            gp._muted = pp
          }
          for (var Zp = gp._getSoundIds(op), Tp = 0; Tp < Zp.length; Tp++) {
            var Op = gp._soundById(Zp[Tp]);
            Op && (Op._muted = pp, Op._interval && gp._stopFade(Op._id), gp._webAudio && Op._node ? Op._node.gain.setValueAtTime(pp ? 0 : Op._volume, zp.ctx.currentTime) : Op._node && (Op._node.muted = !!zp._muted || pp), gp._emit("mute", Op._id))
          }
          return gp
        },
        volume: function() {
          var pp, op, gp, Zp = this,
            Tp = arguments;
          if (0 === Tp.length) return Zp._volume;
          if (1 === Tp.length || 2 === Tp.length && "undefined" === typeof Tp[1] ? Zp._getSoundIds().indexOf(Tp[0]) >= 0 ? op = parseInt(Tp[0], 10) : pp = parseFloat(Tp[0]) : Tp.length >= 2 && (pp = parseFloat(Tp[0]), op = parseInt(Tp[1], 10)), !("undefined" !== typeof pp && pp >= 0 && pp <= 1)) return (gp = op ? Zp._soundById(op) : Zp._sounds[0]) ? gp._volume : 0;
          if ("loaded" !== Zp._state || Zp._playLock) return Zp._queue.push({
            event: "volume",
            action: function() {
              Zp.volume.apply(Zp, Tp)
            }
          }), Zp;
          "undefined" === typeof op && (Zp._volume = pp), op = Zp._getSoundIds(op);
          for (var Op = 0; Op < op.length; Op++)(gp = Zp._soundById(op[Op])) && (gp._volume = pp, Tp[2] || Zp._stopFade(op[Op]), Zp._webAudio && gp._node && !gp._muted ? gp._node.gain.setValueAtTime(pp, zp.ctx.currentTime) : gp._node && !gp._muted && (gp._node.volume = pp * zp.volume()), Zp._emit("volume", gp._id));
          return Zp
        },
        fade: function(pp, op, gp, Zp) {
          var Tp = this;
          if ("loaded" !== Tp._state || Tp._playLock) return Tp._queue.push({
            event: "fade",
            action: function() {
              Tp.fade(pp, op, gp, Zp)
            }
          }), Tp;
          pp = Math.min(Math.max(0, parseFloat(pp)), 1), op = Math.min(Math.max(0, parseFloat(op)), 1), gp = parseFloat(gp), Tp.volume(pp, Zp);
          for (var Op = Tp._getSoundIds(Zp), Dp = 0; Dp < Op.length; Dp++) {
            var ap = Tp._soundById(Op[Dp]);
            if (ap) {
              if (Zp || Tp._stopFade(Op[Dp]), Tp._webAudio && !ap._muted) {
                var Bp = zp.ctx.currentTime,
                  Ip = Bp + gp / 1e3;
                ap._volume = pp, ap._node.gain.setValueAtTime(pp, Bp), ap._node.gain.linearRampToValueAtTime(op, Ip)
              }
              Tp._startFadeInterval(ap, pp, op, gp, Op[Dp], "undefined" === typeof Zp)
            }
          }
          return Tp
        },
        _startFadeInterval: function(pp, op, gp, Zp, Tp, zp) {
          var Op = this,
            Dp = op,
            ap = gp - op,
            Bp = Math.abs(ap / .01),
            Ip = Math.max(4, Bp > 0 ? Zp / Bp : Zp),
            lp = Date.now();
          pp._fadeTo = gp, pp._interval = setInterval((function() {
            var Tp = (Date.now() - lp) / Zp;
            lp = Date.now(), Dp += ap * Tp, Dp = Math.round(100 * Dp) / 100, Dp = ap < 0 ? Math.max(gp, Dp) : Math.min(gp, Dp), Op._webAudio ? pp._volume = Dp : Op.volume(Dp, pp._id, !0), zp && (Op._volume = Dp), (gp < op && Dp <= gp || gp > op && Dp >= gp) && (clearInterval(pp._interval), pp._interval = null, pp._fadeTo = null, Op.volume(gp, pp._id), Op._emit("fade", pp._id))
          }), Ip)
        },
        _stopFade: function(pp) {
          var op = this,
            gp = op._soundById(pp);
          return gp && gp._interval && (op._webAudio && gp._node.gain.cancelScheduledValues(zp.ctx.currentTime), clearInterval(gp._interval), gp._interval = null, op.volume(gp._fadeTo, pp), gp._fadeTo = null, op._emit("fade", pp)), op
        },
        loop: function() {
          var pp, op, gp, Zp = this,
            Tp = arguments;
          if (0 === Tp.length) return Zp._loop;
          if (1 === Tp.length) {
            if ("boolean" !== typeof Tp[0]) return !!(gp = Zp._soundById(parseInt(Tp[0], 10))) && gp._loop;
            pp = Tp[0], Zp._loop = pp
          } else 2 === Tp.length && (pp = Tp[0], op = parseInt(Tp[1], 10));
          for (var zp = Zp._getSoundIds(op), Op = 0; Op < zp.length; Op++)(gp = Zp._soundById(zp[Op])) && (gp._loop = pp, Zp._webAudio && gp._node && gp._node.bufferSource && (gp._node.bufferSource.loop = pp, pp && (gp._node.bufferSource.loopStart = gp._start || 0, gp._node.bufferSource.loopEnd = gp._stop, Zp.playing(zp[Op]) && (Zp.pause(zp[Op], !0), Zp.play(zp[Op], !0)))));
          return Zp
        },
        rate: function() {
          var pp, op, gp, Zp = this,
            Tp = arguments;
          if (0 === Tp.length) op = Zp._sounds[0]._id;
          else if (1 === Tp.length) {
            Zp._getSoundIds().indexOf(Tp[0]) >= 0 ? op = parseInt(Tp[0], 10) : pp = parseFloat(Tp[0])
          } else 2 === Tp.length && (pp = parseFloat(Tp[0]), op = parseInt(Tp[1], 10));
          if ("number" !== typeof pp) return (gp = Zp._soundById(op)) ? gp._rate : Zp._rate;
          if ("loaded" !== Zp._state || Zp._playLock) return Zp._queue.push({
            event: "rate",
            action: function() {
              Zp.rate.apply(Zp, Tp)
            }
          }), Zp;
          "undefined" === typeof op && (Zp._rate = pp), op = Zp._getSoundIds(op);
          for (var Op = 0; Op < op.length; Op++)
            if (gp = Zp._soundById(op[Op])) {
              Zp.playing(op[Op]) && (gp._rateSeek = Zp.seek(op[Op]), gp._playStart = Zp._webAudio ? zp.ctx.currentTime : gp._playStart), gp._rate = pp, Zp._webAudio && gp._node && gp._node.bufferSource ? gp._node.bufferSource.playbackRate.setValueAtTime(pp, zp.ctx.currentTime) : gp._node && (gp._node.playbackRate = pp);
              var Dp = Zp.seek(op[Op]),
                ap = 1e3 * ((Zp._sprite[gp._sprite][0] + Zp._sprite[gp._sprite][1]) / 1e3 - Dp) / Math.abs(gp._rate);
              !Zp._endTimers[op[Op]] && gp.Jl || (Zp._clearTimer(op[Op]), Zp._endTimers[op[Op]] = setTimeout(Zp._ended.bind(Zp, gp), ap)), Zp._emit("rate", gp._id)
            } return Zp
        },
        seek: function() {
          var pp, op, gp = this,
            Zp = arguments;
          if (0 === Zp.length) gp._sounds.length && (op = gp._sounds[0]._id);
          else if (1 === Zp.length) {
            gp._getSoundIds().indexOf(Zp[0]) >= 0 ? op = parseInt(Zp[0], 10) : gp._sounds.length && (op = gp._sounds[0]._id, pp = parseFloat(Zp[0]))
          } else 2 === Zp.length && (pp = parseFloat(Zp[0]), op = parseInt(Zp[1], 10));
          if ("undefined" === typeof op) return 0;
          if ("number" === typeof pp && ("loaded" !== gp._state || gp._playLock)) return gp._queue.push({
            event: "seek",
            action: function() {
              gp.seek.apply(gp, Zp)
            }
          }), gp;
          var Tp = gp._soundById(op);
          if (Tp) {
            if (!("number" === typeof pp && pp >= 0)) {
              if (gp._webAudio) {
                var Op = gp.playing(op) ? zp.ctx.currentTime - Tp._playStart : 0,
                  Dp = Tp._rateSeek ? Tp._rateSeek - Tp._seek : 0;
                return Tp._seek + (Dp + Op * Math.abs(Tp._rate))
              }
              return Tp._node.currentTime
            }
            var ap = gp.playing(op);
            ap && gp.pause(op, !0), Tp._seek = pp, Tp._ended = !1, gp._clearTimer(op), gp._webAudio || !Tp._node || isNaN(Tp._node.duration) || (Tp._node.currentTime = pp);
            var Bp = function() {
              ap && gp.play(op, !0), gp._emit("seek", op)
            };
            if (ap && !gp._webAudio) {
              var Ip = function() {
                gp._playLock ? setTimeout(Ip, 0) : Bp()
              };
              setTimeout(Ip, 0)
            } else Bp()
          }
          return gp
        },
        playing: function(pp) {
          var op = this;
          if ("number" === typeof pp) {
            var gp = op._soundById(pp);
            return !!gp && !gp.Jl
          }
          for (var Zp = 0; Zp < op._sounds.length; Zp++)
            if (!op._sounds[Zp].Jl) return !0;
          return !1
        },
        duration: function(pp) {
          var op = this,
            gp = op._duration,
            Zp = op._soundById(pp);
          return Zp && (gp = op._sprite[Zp._sprite][1] / 1e3), gp
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var pp = this, op = pp._sounds, gp = 0; gp < op.length; gp++) op[gp].Jl || pp.stop(op[gp]._id), pp._webAudio || (pp._clearSound(op[gp]._node), op[gp]._node.removeEventListener("error", op[gp]._errorFn, !1), op[gp]._node.removeEventListener(zp._canPlayEvent, op[gp]._loadFn, !1), op[gp]._node.removeEventListener("ended", op[gp]._endFn, !1), zp._releaseHtml5Audio(op[gp]._node)), delete op[gp]._node, pp._clearTimer(op[gp]._id);
          var Zp = zp._howls.indexOf(pp);
          Zp >= 0 && zp._howls.splice(Zp, 1);
          var Tp = !0;
          for (gp = 0; gp < zp._howls.length; gp++)
            if (zp._howls[gp]._src === pp._src || pp._src.indexOf(zp._howls[gp]._src) >= 0) {
              Tp = !1;
              break
            } return ap && Tp && delete ap[pp._src], zp.noAudio = !1, pp._state = "unloaded", pp._sounds = [], pp = null, null
        },
        on: function(pp, op, gp, Zp) {
          var Tp = this["_on" + pp];
          return "function" === typeof op && Tp.push(Zp ? {
            id: gp,
            Il: op,
            once: Zp
          } : {
            id: gp,
            Il: op
          }), this
        },
        off: function(pp, op, gp) {
          var Zp = this,
            Tp = Zp["_on" + pp],
            zp = 0;
          if ("number" === typeof op && (gp = op, op = null), op || gp)
            for (zp = 0; zp < Tp.length; zp++) {
              var Op = gp === Tp[zp].id;
              if (op === Tp[zp].Il && Op || !op && Op) {
                Tp.splice(zp, 1);
                break
              }
            } else if (pp) Zp["_on" + pp] = [];
            else {
              var Dp = Object.keys(Zp);
              for (zp = 0; zp < Dp.length; zp++) 0 === Dp[zp].indexOf("_on") && Array.isArray(Zp[Dp[zp]]) && (Zp[Dp[zp]] = [])
            } return Zp
        },
        once: function(pp, op, gp) {
          return this.on(pp, op, gp, 1), this
        },
        _emit: function(pp, op, gp) {
          for (var Zp = this, Tp = Zp["_on" + pp], zp = Tp.length - 1; zp >= 0; zp--) Tp[zp].id && Tp[zp].id !== op && "load" !== pp || (setTimeout(function(pp) {
            pp.call(this, op, gp)
          }.bind(Zp, Tp[zp].Il), 0), Tp[zp].once && Zp.off(pp, Tp[zp].Il, Tp[zp].id));
          return Zp._loadQueue(pp), Zp
        },
        _loadQueue: function(pp) {
          var op = this;
          if (op._queue.length > 0) {
            var gp = op._queue[0];
            gp.event === pp && (op._queue.shift(), op._loadQueue()), pp || gp.action()
          }
          return op
        },
        _ended: function(pp) {
          var op = this,
            gp = pp._sprite;
          if (!op._webAudio && pp._node && !pp._node.paused && !pp._node.ended && pp._node.currentTime < pp._stop) return setTimeout(op._ended.bind(op, pp), 100), op;
          var Zp = !(!pp._loop && !op._sprite[gp][2]);
          if (op._emit("end", pp._id), !op._webAudio && Zp && op.stop(pp._id, !0).play(pp._id), op._webAudio && Zp) {
            op._emit("play", pp._id), pp._seek = pp._start || 0, pp._rateSeek = 0, pp._playStart = zp.ctx.currentTime;
            var Tp = 1e3 * (pp._stop - pp._start) / Math.abs(pp._rate);
            op._endTimers[pp._id] = setTimeout(op._ended.bind(op, pp), Tp)
          }
          return op._webAudio && !Zp && (pp.Jl = !0, pp._ended = !0, pp._seek = pp._start || 0, pp._rateSeek = 0, op._clearTimer(pp._id), op._cleanBuffer(pp._node), zp._autoSuspend()), op._webAudio || Zp || op.stop(pp._id, !0), op
        },
        _clearTimer: function(pp) {
          var op = this;
          if (op._endTimers[pp]) {
            if ("function" !== typeof op._endTimers[pp]) clearTimeout(op._endTimers[pp]);
            else {
              var gp = op._soundById(pp);
              gp && gp._node && gp._node.removeEventListener("ended", op._endTimers[pp], !1)
            }
            delete op._endTimers[pp]
          }
          return op
        },
        _soundById: function(pp) {
          for (var op = this, gp = 0; gp < op._sounds.length; gp++)
            if (pp === op._sounds[gp]._id) return op._sounds[gp];
          return null
        },
        _inactiveSound: function() {
          var pp = this;
          pp._drain();
          for (var op = 0; op < pp._sounds.length; op++)
            if (pp._sounds[op]._ended) return pp._sounds[op].reset();
          return new Dp(pp)
        },
        _drain: function() {
          var pp = this,
            op = pp._pool,
            gp = 0,
            Zp = 0;
          if (!(pp._sounds.length < op)) {
            for (Zp = 0; Zp < pp._sounds.length; Zp++) pp._sounds[Zp]._ended && gp++;
            for (Zp = pp._sounds.length - 1; Zp >= 0; Zp--) {
              if (gp <= op) return;
              pp._sounds[Zp]._ended && (pp._webAudio && pp._sounds[Zp]._node && pp._sounds[Zp]._node.disconnect(0), pp._sounds.splice(Zp, 1), gp--)
            }
          }
        },
        _getSoundIds: function(pp) {
          if ("undefined" === typeof pp) {
            for (var op = [], gp = 0; gp < this._sounds.length; gp++) op.push(this._sounds[gp]._id);
            return op
          }
          return [pp]
        },
        _refreshBuffer: function(pp) {
          return pp._node.bufferSource = zp.ctx.createBufferSource(), pp._node.bufferSource.buffer = ap[this._src], pp._panner ? pp._node.bufferSource.connect(pp._panner) : pp._node.bufferSource.connect(pp._node), pp._node.bufferSource.loop = pp._loop, pp._loop && (pp._node.bufferSource.loopStart = pp._start || 0, pp._node.bufferSource.loopEnd = pp._stop || 0), pp._node.bufferSource.playbackRate.setValueAtTime(pp._rate, zp.ctx.currentTime), this
        },
        _cleanBuffer: function(pp) {
          var op = zp._navigator && zp._navigator.vendor.indexOf("Apple") >= 0;
          if (zp._scratchBuffer && pp.bufferSource && (pp.bufferSource.onended = null, pp.bufferSource.disconnect(0), op)) try {
            pp.bufferSource.buffer = zp._scratchBuffer
          } catch (gp) {}
          return pp.bufferSource = null, this
        },
        _clearSound: function(pp) {
          /MSIE |Trident\//.test(zp._navigator && zp._navigator.userAgent) || (pp.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Dp = function(pp) {
        this._parent = pp, this.init()
      };
      Dp.prototype = {
        init: function() {
          var pp = this,
            op = pp._parent;
          return pp._muted = op._muted, pp._loop = op._loop, pp._volume = op._volume, pp._rate = op._rate, pp._seek = 0, pp.Jl = !0, pp._ended = !0, pp._sprite = "__default", pp._id = ++zp._counter, op._sounds.push(pp), pp.create(), pp
        },
        create: function() {
          var pp = this,
            op = pp._parent,
            gp = zp._muted || pp._muted || pp._parent._muted ? 0 : pp._volume;
          return op._webAudio ? (pp._node = "undefined" === typeof zp.ctx.createGain ? zp.ctx.createGainNode() : zp.ctx.createGain(), pp._node.gain.setValueAtTime(gp, zp.ctx.currentTime), pp._node.paused = !0, pp._node.connect(zp.masterGain)) : zp.noAudio || (pp._node = zp._obtainHtml5Audio(), pp._errorFn = pp._errorListener.bind(pp), pp._node.addEventListener("error", pp._errorFn, !1), pp._loadFn = pp._loadListener.bind(pp), pp._node.addEventListener(zp._canPlayEvent, pp._loadFn, !1), pp._endFn = pp._endListener.bind(pp), pp._node.addEventListener("ended", pp._endFn, !1), pp._node.src = op._src, pp._node.preload = !0 === op._preload ? "auto" : op._preload, pp._node.volume = gp * zp.volume(), pp._node.load()), pp
        },
        reset: function() {
          var pp = this,
            op = pp._parent;
          return pp._muted = op._muted, pp._loop = op._loop, pp._volume = op._volume, pp._rate = op._rate, pp._seek = 0, pp._rateSeek = 0, pp.Jl = !0, pp._ended = !0, pp._sprite = "__default", pp._id = ++zp._counter, pp
        },
        _errorListener: function() {
          var pp = this;
          pp._parent._emit("loaderror", pp._id, pp._node.error ? pp._node.error.code : 0), pp._node.removeEventListener("error", pp._errorFn, !1)
        },
        _loadListener: function() {
          var pp = this,
            op = pp._parent;
          op._duration = Math.ceil(10 * pp._node.duration) / 10, 0 === Object.keys(op._sprite).length && (op._sprite = {
            __default: [0, 1e3 * op._duration]
          }), "loaded" !== op._state && (op._state = "loaded", op._emit("load"), op._loadQueue()), pp._node.removeEventListener(zp._canPlayEvent, pp._loadFn, !1)
        },
        _endListener: function() {
          var pp = this,
            op = pp._parent;
          op._duration === 1 / 0 && (op._duration = Math.ceil(10 * pp._node.duration) / 10, op._sprite.__default[1] === 1 / 0 && (op._sprite.__default[1] = 1e3 * op._duration), op._ended(pp)), pp._node.removeEventListener("ended", pp._endFn, !1)
        }
      };
      var ap = {},
        Bp = function(pp) {
          var op = pp._src;
          if (ap[op]) return pp._duration = ap[op].duration, void bp(pp);
          if (/^data:[^;]+;base64,/.test(op)) {
            for (var gp = atob(op.split(",")[1]), Zp = new Uint8Array(gp.length), Tp = 0; Tp < gp.length; ++Tp) Zp[Tp] = gp.charCodeAt(Tp);
            lp(Zp.buffer, pp)
          } else {
            var zp = new XMLHttpRequest;
            zp.open(pp._xhr.method, op, !0), zp.withCredentials = pp._xhr.withCredentials, zp.responseType = "arraybuffer", pp._xhr.headers && Object.keys(pp._xhr.headers).forEach((function(op) {
              zp.setRequestHeader(op, pp._xhr.headers[op])
            })), zp.onload = function() {
              var op = (zp.status + "")[0];
              "0" === op || "2" === op || "3" === op ? lp(zp.response, pp) : pp._emit("loaderror", null, "Failed loading audio file with status: " + zp.status + ".")
            }, zp.onerror = function() {
              pp._webAudio && (pp._html5 = !0, pp._webAudio = !1, pp._sounds = [], delete ap[op], pp.load())
            }, Ip(zp)
          }
        },
        Ip = function(pp) {
          try {
            pp.send()
          } catch (op) {
            pp.onerror()
          }
        },
        lp = function(pp, op) {
          var gp = function() {
              op._emit("loaderror", null, "Decoding audio data failed.")
            },
            Zp = function(pp) {
              pp && op._sounds.length > 0 ? (ap[op._src] = pp, bp(op, pp)) : gp()
            };
          "undefined" !== typeof Promise && 1 === zp.ctx.decodeAudioData.length ? zp.ctx.decodeAudioData(pp).then(Zp).catch(gp) : zp.ctx.decodeAudioData(pp, Zp, gp)
        },
        bp = function(pp, op) {
          op && !pp._duration && (pp._duration = op.duration), 0 === Object.keys(pp._sprite).length && (pp._sprite = {
            __default: [0, 1e3 * pp._duration]
          }), "loaded" !== pp._state && (pp._state = "loaded", pp._emit("load"), pp._loadQueue())
        },
        jp = function() {
          if (zp.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? zp.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? zp.ctx = new webkitAudioContext : zp.usingWebAudio = !1
            } catch (Tp) {
              zp.usingWebAudio = !1
            }
            zp.ctx || (zp.usingWebAudio = !1);
            var pp = /iP(hone|od|ad)/.test(zp._navigator && zp._navigator.platform),
              op = zp._navigator && zp._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              gp = op ? parseInt(op[1], 10) : null;
            if (pp && gp && gp < 9) {
              var Zp = /safari/.test(zp._navigator && zp._navigator.userAgent.toLowerCase());
              zp._navigator && !Zp && (zp.usingWebAudio = !1)
            }
            zp.usingWebAudio && (zp.masterGain = "undefined" === typeof zp.ctx.createGain ? zp.ctx.createGainNode() : zp.ctx.createGain(), zp.masterGain.gain.setValueAtTime(zp._muted ? 0 : zp._volume, zp.ctx.currentTime), zp.masterGain.connect(zp.ctx.destination)), zp._setup()
          }
        };
      void 0 === (Zp = function() {
        return {
          Howler: zp,
          Howl: Op
        }
      }.apply(op, [])) || (pp.exports = Zp), op.Howler = zp, op.Howl = Op, "undefined" !== typeof gp.g ? (gp.g.HowlerGlobal = Tp, gp.g.Howler = zp, gp.g.Howl = Op, gp.g.Sound = Dp) : "undefined" !== typeof window && (window.HowlerGlobal = Tp, window.Howler = zp, window.Howl = Op, window.Sound = Dp)
    }(),
    function() {
      var pp;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(pp) {
        var op = this;
        if (!op.ctx || !op.ctx.listener) return op;
        for (var gp = op._howls.length - 1; gp >= 0; gp--) op._howls[gp].stereo(pp);
        return op
      }, HowlerGlobal.prototype.pos = function(pp, op, gp) {
        var Zp = this;
        return Zp.ctx && Zp.ctx.listener ? (op = "number" !== typeof op ? Zp._pos[1] : op, gp = "number" !== typeof gp ? Zp._pos[2] : gp, "number" !== typeof pp ? Zp._pos : (Zp._pos = [pp, op, gp], "undefined" !== typeof Zp.ctx.listener.positionX ? (Zp.ctx.listener.positionX.setTargetAtTime(Zp._pos[0], Howler.ctx.currentTime, .1), Zp.ctx.listener.positionY.setTargetAtTime(Zp._pos[1], Howler.ctx.currentTime, .1), Zp.ctx.listener.positionZ.setTargetAtTime(Zp._pos[2], Howler.ctx.currentTime, .1)) : Zp.ctx.listener.setPosition(Zp._pos[0], Zp._pos[1], Zp._pos[2]), Zp)) : Zp
      }, HowlerGlobal.prototype.orientation = function(pp, op, gp, Zp, Tp, zp) {
        var Op = this;
        if (!Op.ctx || !Op.ctx.listener) return Op;
        var Dp = Op._orientation;
        return op = "number" !== typeof op ? Dp[1] : op, gp = "number" !== typeof gp ? Dp[2] : gp, Zp = "number" !== typeof Zp ? Dp[3] : Zp, Tp = "number" !== typeof Tp ? Dp[4] : Tp, zp = "number" !== typeof zp ? Dp[5] : zp, "number" !== typeof pp ? Dp : (Op._orientation = [pp, op, gp, Zp, Tp, zp], "undefined" !== typeof Op.ctx.listener.forwardX ? (Op.ctx.listener.forwardX.setTargetAtTime(pp, Howler.ctx.currentTime, .1), Op.ctx.listener.forwardY.setTargetAtTime(op, Howler.ctx.currentTime, .1), Op.ctx.listener.forwardZ.setTargetAtTime(gp, Howler.ctx.currentTime, .1), Op.ctx.listener.upX.setTargetAtTime(Zp, Howler.ctx.currentTime, .1), Op.ctx.listener.upY.setTargetAtTime(Tp, Howler.ctx.currentTime, .1), Op.ctx.listener.upZ.setTargetAtTime(zp, Howler.ctx.currentTime, .1)) : Op.ctx.listener.setOrientation(pp, op, gp, Zp, Tp, zp), Op)
      }, Howl.prototype.init = (pp = Howl.prototype.init, function(op) {
        var gp = this;
        return gp._orientation = op.orientation || [1, 0, 0], gp._stereo = op.stereo || null, gp._pos = op.pos || null, gp._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof op.coneInnerAngle ? op.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof op.coneOuterAngle ? op.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof op.coneOuterGain ? op.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof op.distanceModel ? op.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof op.maxDistance ? op.maxDistance : 1e4,
          panningModel: "undefined" !== typeof op.panningModel ? op.panningModel : "HRTF",
          refDistance: "undefined" !== typeof op.refDistance ? op.refDistance : 1,
          rolloffFactor: "undefined" !== typeof op.rolloffFactor ? op.rolloffFactor : 1
        }, gp._onstereo = op.onstereo ? [{
          Il: op.onstereo
        }] : [], gp._onpos = op.onpos ? [{
          Il: op.onpos
        }] : [], gp._onorientation = op.onorientation ? [{
          Il: op.onorientation
        }] : [], pp.call(this, op)
      }), Howl.prototype.stereo = function(pp, gp) {
        var Zp = this;
        if (!Zp._webAudio) return Zp;
        if ("loaded" !== Zp._state) return Zp._queue.push({
          event: "stereo",
          action: function() {
            Zp.stereo(pp, gp)
          }
        }), Zp;
        var Tp = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof gp) {
          if ("number" !== typeof pp) return Zp._stereo;
          Zp._stereo = pp, Zp._pos = [pp, 0, 0]
        }
        for (var zp = Zp._getSoundIds(gp), Op = 0; Op < zp.length; Op++) {
          var Dp = Zp._soundById(zp[Op]);
          if (Dp) {
            if ("number" !== typeof pp) return Dp._stereo;
            Dp._stereo = pp, Dp._pos = [pp, 0, 0], Dp._node && (Dp._pannerAttr.panningModel = "equalpower", Dp._panner && Dp._panner.pan || op(Dp, Tp), "spatial" === Tp ? "undefined" !== typeof Dp._panner.positionX ? (Dp._panner.positionX.setValueAtTime(pp, Howler.ctx.currentTime), Dp._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Dp._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Dp._panner.setPosition(pp, 0, 0) : Dp._panner.pan.setValueAtTime(pp, Howler.ctx.currentTime)), Zp._emit("stereo", Dp._id)
          }
        }
        return Zp
      }, Howl.prototype.pos = function(pp, gp, Zp, Tp) {
        var zp = this;
        if (!zp._webAudio) return zp;
        if ("loaded" !== zp._state) return zp._queue.push({
          event: "pos",
          action: function() {
            zp.pos(pp, gp, Zp, Tp)
          }
        }), zp;
        if (gp = "number" !== typeof gp ? 0 : gp, Zp = "number" !== typeof Zp ? -.5 : Zp, "undefined" === typeof Tp) {
          if ("number" !== typeof pp) return zp._pos;
          zp._pos = [pp, gp, Zp]
        }
        for (var Op = zp._getSoundIds(Tp), Dp = 0; Dp < Op.length; Dp++) {
          var ap = zp._soundById(Op[Dp]);
          if (ap) {
            if ("number" !== typeof pp) return ap._pos;
            ap._pos = [pp, gp, Zp], ap._node && (ap._panner && !ap._panner.pan || op(ap, "spatial"), "undefined" !== typeof ap._panner.positionX ? (ap._panner.positionX.setValueAtTime(pp, Howler.ctx.currentTime), ap._panner.positionY.setValueAtTime(gp, Howler.ctx.currentTime), ap._panner.positionZ.setValueAtTime(Zp, Howler.ctx.currentTime)) : ap._panner.setPosition(pp, gp, Zp)), zp._emit("pos", ap._id)
          }
        }
        return zp
      }, Howl.prototype.orientation = function(pp, gp, Zp, Tp) {
        var zp = this;
        if (!zp._webAudio) return zp;
        if ("loaded" !== zp._state) return zp._queue.push({
          event: "orientation",
          action: function() {
            zp.orientation(pp, gp, Zp, Tp)
          }
        }), zp;
        if (gp = "number" !== typeof gp ? zp._orientation[1] : gp, Zp = "number" !== typeof Zp ? zp._orientation[2] : Zp, "undefined" === typeof Tp) {
          if ("number" !== typeof pp) return zp._orientation;
          zp._orientation = [pp, gp, Zp]
        }
        for (var Op = zp._getSoundIds(Tp), Dp = 0; Dp < Op.length; Dp++) {
          var ap = zp._soundById(Op[Dp]);
          if (ap) {
            if ("number" !== typeof pp) return ap._orientation;
            ap._orientation = [pp, gp, Zp], ap._node && (ap._panner || (ap._pos || (ap._pos = zp._pos || [0, 0, -.5]), op(ap, "spatial")), "undefined" !== typeof ap._panner.orientationX ? (ap._panner.orientationX.setValueAtTime(pp, Howler.ctx.currentTime), ap._panner.orientationY.setValueAtTime(gp, Howler.ctx.currentTime), ap._panner.orientationZ.setValueAtTime(Zp, Howler.ctx.currentTime)) : ap._panner.setOrientation(pp, gp, Zp)), zp._emit("orientation", ap._id)
          }
        }
        return zp
      }, Howl.prototype.pannerAttr = function() {
        var pp, gp, Zp, Tp = this,
          zp = arguments;
        if (!Tp._webAudio) return Tp;
        if (0 === zp.length) return Tp._pannerAttr;
        if (1 === zp.length) {
          if ("object" !== typeof zp[0]) return (Zp = Tp._soundById(parseInt(zp[0], 10))) ? Zp._pannerAttr : Tp._pannerAttr;
          pp = zp[0], "undefined" === typeof gp && (pp.pannerAttr || (pp.pannerAttr = {
            coneInnerAngle: pp.coneInnerAngle,
            coneOuterAngle: pp.coneOuterAngle,
            coneOuterGain: pp.coneOuterGain,
            distanceModel: pp.distanceModel,
            maxDistance: pp.maxDistance,
            refDistance: pp.refDistance,
            rolloffFactor: pp.rolloffFactor,
            panningModel: pp.panningModel
          }), Tp._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof pp.pannerAttr.coneInnerAngle ? pp.pannerAttr.coneInnerAngle : Tp._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof pp.pannerAttr.coneOuterAngle ? pp.pannerAttr.coneOuterAngle : Tp._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof pp.pannerAttr.coneOuterGain ? pp.pannerAttr.coneOuterGain : Tp._coneOuterGain,
            distanceModel: "undefined" !== typeof pp.pannerAttr.distanceModel ? pp.pannerAttr.distanceModel : Tp._distanceModel,
            maxDistance: "undefined" !== typeof pp.pannerAttr.maxDistance ? pp.pannerAttr.maxDistance : Tp._maxDistance,
            refDistance: "undefined" !== typeof pp.pannerAttr.refDistance ? pp.pannerAttr.refDistance : Tp._refDistance,
            rolloffFactor: "undefined" !== typeof pp.pannerAttr.rolloffFactor ? pp.pannerAttr.rolloffFactor : Tp._rolloffFactor,
            panningModel: "undefined" !== typeof pp.pannerAttr.panningModel ? pp.pannerAttr.panningModel : Tp._panningModel
          })
        } else 2 === zp.length && (pp = zp[0], gp = parseInt(zp[1], 10));
        for (var Op = Tp._getSoundIds(gp), Dp = 0; Dp < Op.length; Dp++)
          if (Zp = Tp._soundById(Op[Dp])) {
            var ap = Zp._pannerAttr;
            ap = {
              coneInnerAngle: "undefined" !== typeof pp.coneInnerAngle ? pp.coneInnerAngle : ap.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof pp.coneOuterAngle ? pp.coneOuterAngle : ap.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof pp.coneOuterGain ? pp.coneOuterGain : ap.coneOuterGain,
              distanceModel: "undefined" !== typeof pp.distanceModel ? pp.distanceModel : ap.distanceModel,
              maxDistance: "undefined" !== typeof pp.maxDistance ? pp.maxDistance : ap.maxDistance,
              refDistance: "undefined" !== typeof pp.refDistance ? pp.refDistance : ap.refDistance,
              rolloffFactor: "undefined" !== typeof pp.rolloffFactor ? pp.rolloffFactor : ap.rolloffFactor,
              panningModel: "undefined" !== typeof pp.panningModel ? pp.panningModel : ap.panningModel
            };
            var Bp = Zp._panner;
            Bp ? (Bp.coneInnerAngle = ap.coneInnerAngle, Bp.coneOuterAngle = ap.coneOuterAngle, Bp.coneOuterGain = ap.coneOuterGain, Bp.distanceModel = ap.distanceModel, Bp.maxDistance = ap.maxDistance, Bp.refDistance = ap.refDistance, Bp.rolloffFactor = ap.rolloffFactor, Bp.panningModel = ap.panningModel) : (Zp._pos || (Zp._pos = Tp._pos || [0, 0, -.5]), op(Zp, "spatial"))
          } return Tp
      }, Sound.prototype.init = function(pp) {
        return function() {
          var op = this,
            gp = op._parent;
          op._orientation = gp._orientation, op._stereo = gp._stereo, op._pos = gp._pos, op._pannerAttr = gp._pannerAttr, pp.call(this), op._stereo ? gp.stereo(op._stereo) : op._pos && gp.pos(op._pos[0], op._pos[1], op._pos[2], op._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(pp) {
        return function() {
          var op = this,
            gp = op._parent;
          return op._orientation = gp._orientation, op._stereo = gp._stereo, op._pos = gp._pos, op._pannerAttr = gp._pannerAttr, op._stereo ? gp.stereo(op._stereo) : op._pos ? gp.pos(op._pos[0], op._pos[1], op._pos[2], op._id) : op._panner && (op._panner.disconnect(0), op._panner = void 0, gp._refreshBuffer(op)), pp.call(this)
        }
      }(Sound.prototype.reset);
      var op = function(pp, op) {
        "spatial" === (op = op || "spatial") ? (pp._panner = Howler.ctx.createPanner(), pp._panner.coneInnerAngle = pp._pannerAttr.coneInnerAngle, pp._panner.coneOuterAngle = pp._pannerAttr.coneOuterAngle, pp._panner.coneOuterGain = pp._pannerAttr.coneOuterGain, pp._panner.distanceModel = pp._pannerAttr.distanceModel, pp._panner.maxDistance = pp._pannerAttr.maxDistance, pp._panner.refDistance = pp._pannerAttr.refDistance, pp._panner.rolloffFactor = pp._pannerAttr.rolloffFactor, pp._panner.panningModel = pp._pannerAttr.panningModel, "undefined" !== typeof pp._panner.positionX ? (pp._panner.positionX.setValueAtTime(pp._pos[0], Howler.ctx.currentTime), pp._panner.positionY.setValueAtTime(pp._pos[1], Howler.ctx.currentTime), pp._panner.positionZ.setValueAtTime(pp._pos[2], Howler.ctx.currentTime)) : pp._panner.setPosition(pp._pos[0], pp._pos[1], pp._pos[2]), "undefined" !== typeof pp._panner.orientationX ? (pp._panner.orientationX.setValueAtTime(pp._orientation[0], Howler.ctx.currentTime), pp._panner.orientationY.setValueAtTime(pp._orientation[1], Howler.ctx.currentTime), pp._panner.orientationZ.setValueAtTime(pp._orientation[2], Howler.ctx.currentTime)) : pp._panner.setOrientation(pp._orientation[0], pp._orientation[1], pp._orientation[2])) : (pp._panner = Howler.ctx.createStereoPanner(), pp._panner.pan.setValueAtTime(pp._stereo, Howler.ctx.currentTime)), pp._panner.connect(pp._node), pp.Jl || pp._parent.pause(pp._id, !0).play(pp._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);