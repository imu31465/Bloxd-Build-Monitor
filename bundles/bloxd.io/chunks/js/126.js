/*! For license information please see c6caxy.126.26a28432.chunk.js.LICENSE.txt */
export const id = 126;
export const ids = [126];
export const modules = {
  6896: (bb, Lb, Qb) => {
    var Yb;
    ! function() {
      var Vb = function() {
        this.init()
      };
      Vb.prototype = {
        init: function() {
          var bb = this || Hb;
          return bb._counter = 1e3, bb._html5AudioPool = [], bb.html5PoolSize = 10, bb._codecs = {}, bb._howls = [], bb._muted = !1, bb._volume = 1, bb._canPlayEvent = "canplaythrough", bb._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, bb.masterGain = null, bb.noAudio = !1, bb.usingWebAudio = !0, bb.autoSuspend = !0, bb.ctx = null, bb.autoUnlock = !0, bb._setup(), bb
        },
        volume: function(bb) {
          var Lb = this || Hb;
          if (bb = parseFloat(bb), Lb.ctx || Xb(), "undefined" !== typeof bb && bb >= 0 && bb <= 1) {
            if (Lb._volume = bb, Lb._muted) return Lb;
            Lb.usingWebAudio && Lb.masterGain.gain.setValueAtTime(bb, Hb.ctx.currentTime);
            for (var Qb = 0; Qb < Lb._howls.length; Qb++)
              if (!Lb._howls[Qb]._webAudio)
                for (var Yb = Lb._howls[Qb]._getSoundIds(), Vb = 0; Vb < Yb.length; Vb++) {
                  var Sb = Lb._howls[Qb]._soundById(Yb[Vb]);
                  Sb && Sb._node && (Sb._node.volume = Sb._volume * bb)
                }
            return Lb
          }
          return Lb._volume
        },
        mute: function(bb) {
          var Lb = this || Hb;
          Lb.ctx || Xb(), Lb._muted = bb, Lb.usingWebAudio && Lb.masterGain.gain.setValueAtTime(bb ? 0 : Lb._volume, Hb.ctx.currentTime);
          for (var Qb = 0; Qb < Lb._howls.length; Qb++)
            if (!Lb._howls[Qb]._webAudio)
              for (var Yb = Lb._howls[Qb]._getSoundIds(), Vb = 0; Vb < Yb.length; Vb++) {
                var Sb = Lb._howls[Qb]._soundById(Yb[Vb]);
                Sb && Sb._node && (Sb._node.muted = !!bb || Sb._muted)
              }
          return Lb
        },
        stop: function() {
          for (var bb = this || Hb, Lb = 0; Lb < bb._howls.length; Lb++) bb._howls[Lb].stop();
          return bb
        },
        unload: function() {
          for (var bb = this || Hb, Lb = bb._howls.length - 1; Lb >= 0; Lb--) bb._howls[Lb].unload();
          return bb.usingWebAudio && bb.ctx && "undefined" !== typeof bb.ctx.close && (bb.ctx.close(), bb.ctx = null, Xb()), bb
        },
        codecs: function(bb) {
          return (this || Hb)._codecs[bb.replace(/^x-/, "")]
        },
        _setup: function() {
          var bb = this || Hb;
          if (bb.state = bb.ctx && bb.ctx.state || "suspended", bb._autoSuspend(), !bb.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (bb._canPlayEvent = "canplay")
            } catch (Lb) {
              bb.noAudio = !0
            } else bb.noAudio = !0;
          try {
            (new Audio).muted && (bb.noAudio = !0)
          } catch (Lb) {}
          return bb.noAudio || bb._setupCodecs(), bb
        },
        _setupCodecs: function() {
          var bb = this || Hb,
            Lb = null;
          try {
            Lb = "undefined" !== typeof Audio ? new Audio : null
          } catch (Ab) {
            return bb
          }
          if (!Lb || "function" !== typeof Lb.canPlayType) return bb;
          var Qb = Lb.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Yb = bb._navigator ? bb._navigator.userAgent : "",
            Vb = Yb.match(/OPR\/([0-6].)/g),
            Sb = Vb && parseInt(Vb[0].split("/")[1], 10) < 33,
            rb = -1 !== Yb.indexOf("Safari") && -1 === Yb.indexOf("Chrome"),
            fb = Yb.match(/Version\/(.*?) /),
            mb = rb && fb && parseInt(fb[1], 10) < 15;
          return bb._codecs = {
            mp3: !(Sb || !Qb && !Lb.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Qb,
            opus: !!Lb.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Lb.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Lb.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Lb.canPlayType('audio/wav; codecs="1"') || Lb.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Lb.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Lb.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Lb.canPlayType("audio/x-m4a;") || Lb.canPlayType("audio/m4a;") || Lb.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Lb.canPlayType("audio/x-m4b;") || Lb.canPlayType("audio/m4b;") || Lb.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Lb.canPlayType("audio/x-mp4;") || Lb.canPlayType("audio/mp4;") || Lb.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(mb || !Lb.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(mb || !Lb.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Lb.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Lb.canPlayType("audio/x-flac;") || Lb.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, bb
        },
        _unlockAudio: function() {
          var bb = this || Hb;
          if (!bb._audioUnlocked && bb.ctx) {
            bb._audioUnlocked = !1, bb.autoUnlock = !1, bb._mobileUnloaded || 44100 === bb.ctx.sampleRate || (bb._mobileUnloaded = !0, bb.unload()), bb._scratchBuffer = bb.ctx.createBuffer(1, 1, 22050);
            var Lb = function(Qb) {
              for (; bb._html5AudioPool.length < bb.html5PoolSize;) try {
                var Yb = new Audio;
                Yb._unlocked = !0, bb._releaseHtml5Audio(Yb)
              } catch (Qb) {
                bb.noAudio = !0;
                break
              }
              for (var Vb = 0; Vb < bb._howls.length; Vb++)
                if (!bb._howls[Vb]._webAudio)
                  for (var Hb = bb._howls[Vb]._getSoundIds(), Sb = 0; Sb < Hb.length; Sb++) {
                    var rb = bb._howls[Vb]._soundById(Hb[Sb]);
                    rb && rb._node && !rb._node._unlocked && (rb._node._unlocked = !0, rb._node.load())
                  }
              bb._autoResume();
              var fb = bb.ctx.createBufferSource();
              fb.buffer = bb._scratchBuffer, fb.connect(bb.ctx.destination), "undefined" === typeof fb.start ? fb.noteOn(0) : fb.start(0), "function" === typeof bb.ctx.resume && bb.ctx.resume(), fb.onended = function() {
                fb.disconnect(0), bb._audioUnlocked = !0, document.removeEventListener("touchstart", Lb, !0), document.removeEventListener("touchend", Lb, !0), document.removeEventListener("click", Lb, !0), document.removeEventListener("keydown", Lb, !0);
                for (var Qb = 0; Qb < bb._howls.length; Qb++) bb._howls[Qb]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Lb, !0), document.addEventListener("touchend", Lb, !0), document.addEventListener("click", Lb, !0), document.addEventListener("keydown", Lb, !0), bb
          }
        },
        _obtainHtml5Audio: function() {
          var bb = this || Hb;
          if (bb._html5AudioPool.length) return bb._html5AudioPool.pop();
          var Lb = (new Audio).play();
          return Lb && "undefined" !== typeof Promise && (Lb instanceof Promise || "function" === typeof Lb.then) && Lb.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(bb) {
          var Lb = this || Hb;
          return bb._unlocked && Lb._html5AudioPool.push(bb), Lb
        },
        _autoSuspend: function() {
          var bb = this;
          if (bb.autoSuspend && bb.ctx && "undefined" !== typeof bb.ctx.suspend && Hb.usingWebAudio) {
            for (var Lb = 0; Lb < bb._howls.length; Lb++)
              if (bb._howls[Lb]._webAudio)
                for (var Qb = 0; Qb < bb._howls[Lb]._sounds.length; Qb++)
                  if (!bb._howls[Lb]._sounds[Qb].KF) return bb;
            return bb._suspendTimer && clearTimeout(bb._suspendTimer), bb._suspendTimer = setTimeout((function() {
              if (bb.autoSuspend) {
                bb._suspendTimer = null, bb.state = "suspending";
                var Lb = function() {
                  bb.state = "suspended", bb._resumeAfterSuspend && (delete bb._resumeAfterSuspend, bb._autoResume())
                };
                bb.ctx.suspend().then(Lb, Lb)
              }
            }), 3e4), bb
          }
        },
        _autoResume: function() {
          var bb = this;
          if (bb.ctx && "undefined" !== typeof bb.ctx.resume && Hb.usingWebAudio) return "running" === bb.state && "interrupted" !== bb.ctx.state && bb._suspendTimer ? (clearTimeout(bb._suspendTimer), bb._suspendTimer = null) : "suspended" === bb.state || "running" === bb.state && "interrupted" === bb.ctx.state ? (bb.ctx.resume().then((function() {
            bb.state = "running";
            for (var Lb = 0; Lb < bb._howls.length; Lb++) bb._howls[Lb]._emit("resume")
          })), bb._suspendTimer && (clearTimeout(bb._suspendTimer), bb._suspendTimer = null)) : "suspending" === bb.state && (bb._resumeAfterSuspend = !0), bb
        }
      };
      var Hb = new Vb,
        Sb = function(bb) {
          bb.src && 0 !== bb.src.length ? this.init(bb) : console.error("An array of source files must be passed with any new Howl.")
        };
      Sb.prototype = {
        init: function(bb) {
          var Lb = this;
          return Hb.ctx || Xb(), Lb._autoplay = bb.autoplay || !1, Lb._format = "string" !== typeof bb.format ? bb.format : [bb.format], Lb._html5 = bb.html5 || !1, Lb._muted = bb.mute || !1, Lb._loop = bb.loop || !1, Lb._pool = bb.pool || 5, Lb._preload = "boolean" !== typeof bb.preload && "metadata" !== bb.preload || bb.preload, Lb._rate = bb.rate || 1, Lb._sprite = bb.sprite || {}, Lb._src = "string" !== typeof bb.src ? bb.src : [bb.src], Lb._volume = void 0 !== bb.volume ? bb.volume : 1, Lb._xhr = {
            method: bb.xhr && bb.xhr.method ? bb.xhr.method : "GET",
            headers: bb.xhr && bb.xhr.headers ? bb.xhr.headers : null,
            withCredentials: !(!bb.xhr || !bb.xhr.withCredentials) && bb.xhr.withCredentials
          }, Lb._duration = 0, Lb._state = "unloaded", Lb._sounds = [], Lb._endTimers = {}, Lb._queue = [], Lb._playLock = !1, Lb._onend = bb.onend ? [{
            AF: bb.onend
          }] : [], Lb._onfade = bb.onfade ? [{
            AF: bb.onfade
          }] : [], Lb._onload = bb.onload ? [{
            AF: bb.onload
          }] : [], Lb._onloaderror = bb.onloaderror ? [{
            AF: bb.onloaderror
          }] : [], Lb._onplayerror = bb.onplayerror ? [{
            AF: bb.onplayerror
          }] : [], Lb._onpause = bb.onpause ? [{
            AF: bb.onpause
          }] : [], Lb._onplay = bb.onplay ? [{
            AF: bb.onplay
          }] : [], Lb._onstop = bb.onstop ? [{
            AF: bb.onstop
          }] : [], Lb._onmute = bb.onmute ? [{
            AF: bb.onmute
          }] : [], Lb._onvolume = bb.onvolume ? [{
            AF: bb.onvolume
          }] : [], Lb._onrate = bb.onrate ? [{
            AF: bb.onrate
          }] : [], Lb._onseek = bb.onseek ? [{
            AF: bb.onseek
          }] : [], Lb._onunlock = bb.onunlock ? [{
            AF: bb.onunlock
          }] : [], Lb._onresume = [], Lb._webAudio = Hb.usingWebAudio && !Lb._html5, "undefined" !== typeof Hb.ctx && Hb.ctx && Hb.autoUnlock && Hb._unlockAudio(), Hb._howls.push(Lb), Lb._autoplay && Lb._queue.push({
            event: "play",
            action: function() {
              Lb.play()
            }
          }), Lb._preload && "none" !== Lb._preload && Lb.load(), Lb
        },
        load: function() {
          var bb = this,
            Lb = null;
          if (Hb.noAudio) bb._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof bb._src && (bb._src = [bb._src]);
            for (var Qb = 0; Qb < bb._src.length; Qb++) {
              var Yb, Vb;
              if (bb._format && bb._format[Qb]) Yb = bb._format[Qb];
              else {
                if ("string" !== typeof(Vb = bb._src[Qb])) {
                  bb._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Yb = /^data:audio\/([^;,]+);/i.exec(Vb)) || (Yb = /\.([^.]+)$/.exec(Vb.split("?", 1)[0])), Yb && (Yb = Yb[1].toLowerCase())
              }
              if (Yb || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Yb && Hb.codecs(Yb)) {
                Lb = bb._src[Qb];
                break
              }
            }
            if (Lb) return bb._src = Lb, bb._state = "loading", "https:" === window.location.protocol && "http:" === Lb.slice(0, 5) && (bb._html5 = !0, bb._webAudio = !1), new rb(bb), bb._webAudio && mb(bb), bb;
            bb._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(bb, Lb) {
          var Qb = this,
            Yb = null;
          if ("number" === typeof bb) Yb = bb, bb = null;
          else {
            if ("string" === typeof bb && "loaded" === Qb._state && !Qb._sprite[bb]) return null;
            if ("undefined" === typeof bb && (bb = "__default", !Qb._playLock)) {
              for (var Vb = 0, Sb = 0; Sb < Qb._sounds.length; Sb++) Qb._sounds[Sb].KF && !Qb._sounds[Sb]._ended && (Vb++, Yb = Qb._sounds[Sb]._id);
              1 === Vb ? bb = null : Yb = null
            }
          }
          var rb = Yb ? Qb._soundById(Yb) : Qb._inactiveSound();
          if (!rb) return null;
          if (Yb && !bb && (bb = rb._sprite || "__default"), "loaded" !== Qb._state) {
            rb._sprite = bb, rb._ended = !1;
            var fb = rb._id;
            return Qb._queue.push({
              event: "play",
              action: function() {
                Qb.play(fb)
              }
            }), fb
          }
          if (Yb && !rb.KF) return Lb || Qb._loadQueue("play"), rb._id;
          Qb._webAudio && Hb._autoResume();
          var mb = Math.max(0, rb._seek > 0 ? rb._seek : Qb._sprite[bb][0] / 1e3),
            Ab = Math.max(0, (Qb._sprite[bb][0] + Qb._sprite[bb][1]) / 1e3 - mb),
            Fb = 1e3 * Ab / Math.abs(rb._rate),
            wb = Qb._sprite[bb][0] / 1e3,
            Xb = (Qb._sprite[bb][0] + Qb._sprite[bb][1]) / 1e3;
          rb._sprite = bb, rb._ended = !1;
          var Gb = function() {
            rb.KF = !1, rb._seek = mb, rb._start = wb, rb._stop = Xb, rb._loop = !(!rb._loop && !Qb._sprite[bb][2])
          };
          if (!(mb >= Xb)) {
            var Tb = rb._node;
            if (Qb._webAudio) {
              var kb = function() {
                Qb._playLock = !1, Gb(), Qb._refreshBuffer(rb);
                var bb = rb._muted || Qb._muted ? 0 : rb._volume;
                Tb.gain.setValueAtTime(bb, Hb.ctx.currentTime), rb._playStart = Hb.ctx.currentTime, "undefined" === typeof Tb.bufferSource.start ? rb._loop ? Tb.bufferSource.noteGrainOn(0, mb, 86400) : Tb.bufferSource.noteGrainOn(0, mb, Ab) : rb._loop ? Tb.bufferSource.start(0, mb, 86400) : Tb.bufferSource.start(0, mb, Ab), Fb !== 1 / 0 && (Qb._endTimers[rb._id] = setTimeout(Qb._ended.bind(Qb, rb), Fb)), Lb || setTimeout((function() {
                  Qb._emit("play", rb._id), Qb._loadQueue()
                }), 0)
              };
              "running" === Hb.state && "interrupted" !== Hb.ctx.state ? kb() : (Qb._playLock = !0, Qb.once("resume", kb), Qb._clearTimer(rb._id))
            } else {
              var ib = function() {
                Tb.currentTime = mb, Tb.muted = rb._muted || Qb._muted || Hb._muted || Tb.muted, Tb.volume = rb._volume * Hb.volume(), Tb.playbackRate = rb._rate;
                try {
                  var Yb = Tb.play();
                  if (Yb && "undefined" !== typeof Promise && (Yb instanceof Promise || "function" === typeof Yb.then) ? (Qb._playLock = !0, Gb(), Yb.then((function() {
                      Qb._playLock = !1, Tb._unlocked = !0, Lb ? Qb._loadQueue() : Qb._emit("play", rb._id)
                    })).catch((function() {
                      Qb._playLock = !1, Qb._emit("playerror", rb._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), rb._ended = !0, rb.KF = !0
                    }))) : Lb || (Qb._playLock = !1, Gb(), Qb._emit("play", rb._id)), Tb.playbackRate = rb._rate, Tb.paused) return void Qb._emit("playerror", rb._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== bb || rb._loop ? Qb._endTimers[rb._id] = setTimeout(Qb._ended.bind(Qb, rb), Fb) : (Qb._endTimers[rb._id] = function() {
                    Qb._ended(rb), Tb.removeEventListener("ended", Qb._endTimers[rb._id], !1)
                  }, Tb.addEventListener("ended", Qb._endTimers[rb._id], !1))
                } catch (Vb) {
                  Qb._emit("playerror", rb._id, Vb)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Tb.src && (Tb.src = Qb._src, Tb.load());
              var ab = window && window.ejecta || !Tb.readyState && Hb._navigator.isCocoonJS;
              if (Tb.readyState >= 3 || ab) ib();
              else {
                Qb._playLock = !0, Qb._state = "loading";
                var lb = function() {
                  Qb._state = "loaded", ib(), Tb.removeEventListener(Hb._canPlayEvent, lb, !1)
                };
                Tb.addEventListener(Hb._canPlayEvent, lb, !1), Qb._clearTimer(rb._id)
              }
            }
            return rb._id
          }
          Qb._ended(rb)
        },
        pause: function(bb) {
          var Lb = this;
          if ("loaded" !== Lb._state || Lb._playLock) return Lb._queue.push({
            event: "pause",
            action: function() {
              Lb.pause(bb)
            }
          }), Lb;
          for (var Qb = Lb._getSoundIds(bb), Yb = 0; Yb < Qb.length; Yb++) {
            Lb._clearTimer(Qb[Yb]);
            var Vb = Lb._soundById(Qb[Yb]);
            if (Vb && !Vb.KF && (Vb._seek = Lb.seek(Qb[Yb]), Vb._rateSeek = 0, Vb.KF = !0, Lb._stopFade(Qb[Yb]), Vb._node))
              if (Lb._webAudio) {
                if (!Vb._node.bufferSource) continue;
                "undefined" === typeof Vb._node.bufferSource.stop ? Vb._node.bufferSource.noteOff(0) : Vb._node.bufferSource.stop(0), Lb._cleanBuffer(Vb._node)
              } else isNaN(Vb._node.duration) && Vb._node.duration !== 1 / 0 || Vb._node.pause();
            arguments[1] || Lb._emit("pause", Vb ? Vb._id : null)
          }
          return Lb
        },
        stop: function(bb, Lb) {
          var Qb = this;
          if ("loaded" !== Qb._state || Qb._playLock) return Qb._queue.push({
            event: "stop",
            action: function() {
              Qb.stop(bb)
            }
          }), Qb;
          for (var Yb = Qb._getSoundIds(bb), Vb = 0; Vb < Yb.length; Vb++) {
            Qb._clearTimer(Yb[Vb]);
            var Hb = Qb._soundById(Yb[Vb]);
            Hb && (Hb._seek = Hb._start || 0, Hb._rateSeek = 0, Hb.KF = !0, Hb._ended = !0, Qb._stopFade(Yb[Vb]), Hb._node && (Qb._webAudio ? Hb._node.bufferSource && ("undefined" === typeof Hb._node.bufferSource.stop ? Hb._node.bufferSource.noteOff(0) : Hb._node.bufferSource.stop(0), Qb._cleanBuffer(Hb._node)) : isNaN(Hb._node.duration) && Hb._node.duration !== 1 / 0 || (Hb._node.currentTime = Hb._start || 0, Hb._node.pause(), Hb._node.duration === 1 / 0 && Qb._clearSound(Hb._node))), Lb || Qb._emit("stop", Hb._id))
          }
          return Qb
        },
        mute: function(bb, Lb) {
          var Qb = this;
          if ("loaded" !== Qb._state || Qb._playLock) return Qb._queue.push({
            event: "mute",
            action: function() {
              Qb.mute(bb, Lb)
            }
          }), Qb;
          if ("undefined" === typeof Lb) {
            if ("boolean" !== typeof bb) return Qb._muted;
            Qb._muted = bb
          }
          for (var Yb = Qb._getSoundIds(Lb), Vb = 0; Vb < Yb.length; Vb++) {
            var Sb = Qb._soundById(Yb[Vb]);
            Sb && (Sb._muted = bb, Sb._interval && Qb._stopFade(Sb._id), Qb._webAudio && Sb._node ? Sb._node.gain.setValueAtTime(bb ? 0 : Sb._volume, Hb.ctx.currentTime) : Sb._node && (Sb._node.muted = !!Hb._muted || bb), Qb._emit("mute", Sb._id))
          }
          return Qb
        },
        volume: function() {
          var bb, Lb, Qb, Yb = this,
            Vb = arguments;
          if (0 === Vb.length) return Yb._volume;
          if (1 === Vb.length || 2 === Vb.length && "undefined" === typeof Vb[1] ? Yb._getSoundIds().indexOf(Vb[0]) >= 0 ? Lb = parseInt(Vb[0], 10) : bb = parseFloat(Vb[0]) : Vb.length >= 2 && (bb = parseFloat(Vb[0]), Lb = parseInt(Vb[1], 10)), !("undefined" !== typeof bb && bb >= 0 && bb <= 1)) return (Qb = Lb ? Yb._soundById(Lb) : Yb._sounds[0]) ? Qb._volume : 0;
          if ("loaded" !== Yb._state || Yb._playLock) return Yb._queue.push({
            event: "volume",
            action: function() {
              Yb.volume.apply(Yb, Vb)
            }
          }), Yb;
          "undefined" === typeof Lb && (Yb._volume = bb), Lb = Yb._getSoundIds(Lb);
          for (var Sb = 0; Sb < Lb.length; Sb++)(Qb = Yb._soundById(Lb[Sb])) && (Qb._volume = bb, Vb[2] || Yb._stopFade(Lb[Sb]), Yb._webAudio && Qb._node && !Qb._muted ? Qb._node.gain.setValueAtTime(bb, Hb.ctx.currentTime) : Qb._node && !Qb._muted && (Qb._node.volume = bb * Hb.volume()), Yb._emit("volume", Qb._id));
          return Yb
        },
        fade: function(bb, Lb, Qb, Yb) {
          var Vb = this;
          if ("loaded" !== Vb._state || Vb._playLock) return Vb._queue.push({
            event: "fade",
            action: function() {
              Vb.fade(bb, Lb, Qb, Yb)
            }
          }), Vb;
          bb = Math.min(Math.max(0, parseFloat(bb)), 1), Lb = Math.min(Math.max(0, parseFloat(Lb)), 1), Qb = parseFloat(Qb), Vb.volume(bb, Yb);
          for (var Sb = Vb._getSoundIds(Yb), rb = 0; rb < Sb.length; rb++) {
            var fb = Vb._soundById(Sb[rb]);
            if (fb) {
              if (Yb || Vb._stopFade(Sb[rb]), Vb._webAudio && !fb._muted) {
                var mb = Hb.ctx.currentTime,
                  Ab = mb + Qb / 1e3;
                fb._volume = bb, fb._node.gain.setValueAtTime(bb, mb), fb._node.gain.linearRampToValueAtTime(Lb, Ab)
              }
              Vb._startFadeInterval(fb, bb, Lb, Qb, Sb[rb], "undefined" === typeof Yb)
            }
          }
          return Vb
        },
        _startFadeInterval: function(bb, Lb, Qb, Yb, Vb, Hb) {
          var Sb = this,
            rb = Lb,
            fb = Qb - Lb,
            mb = Math.abs(fb / .01),
            Ab = Math.max(4, mb > 0 ? Yb / mb : Yb),
            Fb = Date.now();
          bb._fadeTo = Qb, bb._interval = setInterval((function() {
            var Vb = (Date.now() - Fb) / Yb;
            Fb = Date.now(), rb += fb * Vb, rb = Math.round(100 * rb) / 100, rb = fb < 0 ? Math.max(Qb, rb) : Math.min(Qb, rb), Sb._webAudio ? bb._volume = rb : Sb.volume(rb, bb._id, !0), Hb && (Sb._volume = rb), (Qb < Lb && rb <= Qb || Qb > Lb && rb >= Qb) && (clearInterval(bb._interval), bb._interval = null, bb._fadeTo = null, Sb.volume(Qb, bb._id), Sb._emit("fade", bb._id))
          }), Ab)
        },
        _stopFade: function(bb) {
          var Lb = this,
            Qb = Lb._soundById(bb);
          return Qb && Qb._interval && (Lb._webAudio && Qb._node.gain.cancelScheduledValues(Hb.ctx.currentTime), clearInterval(Qb._interval), Qb._interval = null, Lb.volume(Qb._fadeTo, bb), Qb._fadeTo = null, Lb._emit("fade", bb)), Lb
        },
        loop: function() {
          var bb, Lb, Qb, Yb = this,
            Vb = arguments;
          if (0 === Vb.length) return Yb._loop;
          if (1 === Vb.length) {
            if ("boolean" !== typeof Vb[0]) return !!(Qb = Yb._soundById(parseInt(Vb[0], 10))) && Qb._loop;
            bb = Vb[0], Yb._loop = bb
          } else 2 === Vb.length && (bb = Vb[0], Lb = parseInt(Vb[1], 10));
          for (var Hb = Yb._getSoundIds(Lb), Sb = 0; Sb < Hb.length; Sb++)(Qb = Yb._soundById(Hb[Sb])) && (Qb._loop = bb, Yb._webAudio && Qb._node && Qb._node.bufferSource && (Qb._node.bufferSource.loop = bb, bb && (Qb._node.bufferSource.loopStart = Qb._start || 0, Qb._node.bufferSource.loopEnd = Qb._stop, Yb.playing(Hb[Sb]) && (Yb.pause(Hb[Sb], !0), Yb.play(Hb[Sb], !0)))));
          return Yb
        },
        rate: function() {
          var bb, Lb, Qb, Yb = this,
            Vb = arguments;
          if (0 === Vb.length) Lb = Yb._sounds[0]._id;
          else if (1 === Vb.length) {
            Yb._getSoundIds().indexOf(Vb[0]) >= 0 ? Lb = parseInt(Vb[0], 10) : bb = parseFloat(Vb[0])
          } else 2 === Vb.length && (bb = parseFloat(Vb[0]), Lb = parseInt(Vb[1], 10));
          if ("number" !== typeof bb) return (Qb = Yb._soundById(Lb)) ? Qb._rate : Yb._rate;
          if ("loaded" !== Yb._state || Yb._playLock) return Yb._queue.push({
            event: "rate",
            action: function() {
              Yb.rate.apply(Yb, Vb)
            }
          }), Yb;
          "undefined" === typeof Lb && (Yb._rate = bb), Lb = Yb._getSoundIds(Lb);
          for (var Sb = 0; Sb < Lb.length; Sb++)
            if (Qb = Yb._soundById(Lb[Sb])) {
              Yb.playing(Lb[Sb]) && (Qb._rateSeek = Yb.seek(Lb[Sb]), Qb._playStart = Yb._webAudio ? Hb.ctx.currentTime : Qb._playStart), Qb._rate = bb, Yb._webAudio && Qb._node && Qb._node.bufferSource ? Qb._node.bufferSource.playbackRate.setValueAtTime(bb, Hb.ctx.currentTime) : Qb._node && (Qb._node.playbackRate = bb);
              var rb = Yb.seek(Lb[Sb]),
                fb = 1e3 * ((Yb._sprite[Qb._sprite][0] + Yb._sprite[Qb._sprite][1]) / 1e3 - rb) / Math.abs(Qb._rate);
              !Yb._endTimers[Lb[Sb]] && Qb.KF || (Yb._clearTimer(Lb[Sb]), Yb._endTimers[Lb[Sb]] = setTimeout(Yb._ended.bind(Yb, Qb), fb)), Yb._emit("rate", Qb._id)
            } return Yb
        },
        seek: function() {
          var bb, Lb, Qb = this,
            Yb = arguments;
          if (0 === Yb.length) Qb._sounds.length && (Lb = Qb._sounds[0]._id);
          else if (1 === Yb.length) {
            Qb._getSoundIds().indexOf(Yb[0]) >= 0 ? Lb = parseInt(Yb[0], 10) : Qb._sounds.length && (Lb = Qb._sounds[0]._id, bb = parseFloat(Yb[0]))
          } else 2 === Yb.length && (bb = parseFloat(Yb[0]), Lb = parseInt(Yb[1], 10));
          if ("undefined" === typeof Lb) return 0;
          if ("number" === typeof bb && ("loaded" !== Qb._state || Qb._playLock)) return Qb._queue.push({
            event: "seek",
            action: function() {
              Qb.seek.apply(Qb, Yb)
            }
          }), Qb;
          var Vb = Qb._soundById(Lb);
          if (Vb) {
            if (!("number" === typeof bb && bb >= 0)) {
              if (Qb._webAudio) {
                var Sb = Qb.playing(Lb) ? Hb.ctx.currentTime - Vb._playStart : 0,
                  rb = Vb._rateSeek ? Vb._rateSeek - Vb._seek : 0;
                return Vb._seek + (rb + Sb * Math.abs(Vb._rate))
              }
              return Vb._node.currentTime
            }
            var fb = Qb.playing(Lb);
            fb && Qb.pause(Lb, !0), Vb._seek = bb, Vb._ended = !1, Qb._clearTimer(Lb), Qb._webAudio || !Vb._node || isNaN(Vb._node.duration) || (Vb._node.currentTime = bb);
            var mb = function() {
              fb && Qb.play(Lb, !0), Qb._emit("seek", Lb)
            };
            if (fb && !Qb._webAudio) {
              var Ab = function() {
                Qb._playLock ? setTimeout(Ab, 0) : mb()
              };
              setTimeout(Ab, 0)
            } else mb()
          }
          return Qb
        },
        playing: function(bb) {
          var Lb = this;
          if ("number" === typeof bb) {
            var Qb = Lb._soundById(bb);
            return !!Qb && !Qb.KF
          }
          for (var Yb = 0; Yb < Lb._sounds.length; Yb++)
            if (!Lb._sounds[Yb].KF) return !0;
          return !1
        },
        duration: function(bb) {
          var Lb = this,
            Qb = Lb._duration,
            Yb = Lb._soundById(bb);
          return Yb && (Qb = Lb._sprite[Yb._sprite][1] / 1e3), Qb
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var bb = this, Lb = bb._sounds, Qb = 0; Qb < Lb.length; Qb++) Lb[Qb].KF || bb.stop(Lb[Qb]._id), bb._webAudio || (bb._clearSound(Lb[Qb]._node), Lb[Qb]._node.removeEventListener("error", Lb[Qb]._errorFn, !1), Lb[Qb]._node.removeEventListener(Hb._canPlayEvent, Lb[Qb]._loadFn, !1), Lb[Qb]._node.removeEventListener("ended", Lb[Qb]._endFn, !1), Hb._releaseHtml5Audio(Lb[Qb]._node)), delete Lb[Qb]._node, bb._clearTimer(Lb[Qb]._id);
          var Yb = Hb._howls.indexOf(bb);
          Yb >= 0 && Hb._howls.splice(Yb, 1);
          var Vb = !0;
          for (Qb = 0; Qb < Hb._howls.length; Qb++)
            if (Hb._howls[Qb]._src === bb._src || bb._src.indexOf(Hb._howls[Qb]._src) >= 0) {
              Vb = !1;
              break
            } return fb && Vb && delete fb[bb._src], Hb.noAudio = !1, bb._state = "unloaded", bb._sounds = [], bb = null, null
        },
        on: function(bb, Lb, Qb, Yb) {
          var Vb = this["_on" + bb];
          return "function" === typeof Lb && Vb.push(Yb ? {
            id: Qb,
            AF: Lb,
            once: Yb
          } : {
            id: Qb,
            AF: Lb
          }), this
        },
        off: function(bb, Lb, Qb) {
          var Yb = this,
            Vb = Yb["_on" + bb],
            Hb = 0;
          if ("number" === typeof Lb && (Qb = Lb, Lb = null), Lb || Qb)
            for (Hb = 0; Hb < Vb.length; Hb++) {
              var Sb = Qb === Vb[Hb].id;
              if (Lb === Vb[Hb].AF && Sb || !Lb && Sb) {
                Vb.splice(Hb, 1);
                break
              }
            } else if (bb) Yb["_on" + bb] = [];
            else {
              var rb = Object.keys(Yb);
              for (Hb = 0; Hb < rb.length; Hb++) 0 === rb[Hb].indexOf("_on") && Array.isArray(Yb[rb[Hb]]) && (Yb[rb[Hb]] = [])
            } return Yb
        },
        once: function(bb, Lb, Qb) {
          return this.on(bb, Lb, Qb, 1), this
        },
        _emit: function(bb, Lb, Qb) {
          for (var Yb = this, Vb = Yb["_on" + bb], Hb = Vb.length - 1; Hb >= 0; Hb--) Vb[Hb].id && Vb[Hb].id !== Lb && "load" !== bb || (setTimeout(function(bb) {
            bb.call(this, Lb, Qb)
          }.bind(Yb, Vb[Hb].AF), 0), Vb[Hb].once && Yb.off(bb, Vb[Hb].AF, Vb[Hb].id));
          return Yb._loadQueue(bb), Yb
        },
        _loadQueue: function(bb) {
          var Lb = this;
          if (Lb._queue.length > 0) {
            var Qb = Lb._queue[0];
            Qb.event === bb && (Lb._queue.shift(), Lb._loadQueue()), bb || Qb.action()
          }
          return Lb
        },
        _ended: function(bb) {
          var Lb = this,
            Qb = bb._sprite;
          if (!Lb._webAudio && bb._node && !bb._node.paused && !bb._node.ended && bb._node.currentTime < bb._stop) return setTimeout(Lb._ended.bind(Lb, bb), 100), Lb;
          var Yb = !(!bb._loop && !Lb._sprite[Qb][2]);
          if (Lb._emit("end", bb._id), !Lb._webAudio && Yb && Lb.stop(bb._id, !0).play(bb._id), Lb._webAudio && Yb) {
            Lb._emit("play", bb._id), bb._seek = bb._start || 0, bb._rateSeek = 0, bb._playStart = Hb.ctx.currentTime;
            var Vb = 1e3 * (bb._stop - bb._start) / Math.abs(bb._rate);
            Lb._endTimers[bb._id] = setTimeout(Lb._ended.bind(Lb, bb), Vb)
          }
          return Lb._webAudio && !Yb && (bb.KF = !0, bb._ended = !0, bb._seek = bb._start || 0, bb._rateSeek = 0, Lb._clearTimer(bb._id), Lb._cleanBuffer(bb._node), Hb._autoSuspend()), Lb._webAudio || Yb || Lb.stop(bb._id, !0), Lb
        },
        _clearTimer: function(bb) {
          var Lb = this;
          if (Lb._endTimers[bb]) {
            if ("function" !== typeof Lb._endTimers[bb]) clearTimeout(Lb._endTimers[bb]);
            else {
              var Qb = Lb._soundById(bb);
              Qb && Qb._node && Qb._node.removeEventListener("ended", Lb._endTimers[bb], !1)
            }
            delete Lb._endTimers[bb]
          }
          return Lb
        },
        _soundById: function(bb) {
          for (var Lb = this, Qb = 0; Qb < Lb._sounds.length; Qb++)
            if (bb === Lb._sounds[Qb]._id) return Lb._sounds[Qb];
          return null
        },
        _inactiveSound: function() {
          var bb = this;
          bb._drain();
          for (var Lb = 0; Lb < bb._sounds.length; Lb++)
            if (bb._sounds[Lb]._ended) return bb._sounds[Lb].reset();
          return new rb(bb)
        },
        _drain: function() {
          var bb = this,
            Lb = bb._pool,
            Qb = 0,
            Yb = 0;
          if (!(bb._sounds.length < Lb)) {
            for (Yb = 0; Yb < bb._sounds.length; Yb++) bb._sounds[Yb]._ended && Qb++;
            for (Yb = bb._sounds.length - 1; Yb >= 0; Yb--) {
              if (Qb <= Lb) return;
              bb._sounds[Yb]._ended && (bb._webAudio && bb._sounds[Yb]._node && bb._sounds[Yb]._node.disconnect(0), bb._sounds.splice(Yb, 1), Qb--)
            }
          }
        },
        _getSoundIds: function(bb) {
          if ("undefined" === typeof bb) {
            for (var Lb = [], Qb = 0; Qb < this._sounds.length; Qb++) Lb.push(this._sounds[Qb]._id);
            return Lb
          }
          return [bb]
        },
        _refreshBuffer: function(bb) {
          return bb._node.bufferSource = Hb.ctx.createBufferSource(), bb._node.bufferSource.buffer = fb[this._src], bb._panner ? bb._node.bufferSource.connect(bb._panner) : bb._node.bufferSource.connect(bb._node), bb._node.bufferSource.loop = bb._loop, bb._loop && (bb._node.bufferSource.loopStart = bb._start || 0, bb._node.bufferSource.loopEnd = bb._stop || 0), bb._node.bufferSource.playbackRate.setValueAtTime(bb._rate, Hb.ctx.currentTime), this
        },
        _cleanBuffer: function(bb) {
          var Lb = Hb._navigator && Hb._navigator.vendor.indexOf("Apple") >= 0;
          if (Hb._scratchBuffer && bb.bufferSource && (bb.bufferSource.onended = null, bb.bufferSource.disconnect(0), Lb)) try {
            bb.bufferSource.buffer = Hb._scratchBuffer
          } catch (Qb) {}
          return bb.bufferSource = null, this
        },
        _clearSound: function(bb) {
          /MSIE |Trident\//.test(Hb._navigator && Hb._navigator.userAgent) || (bb.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var rb = function(bb) {
        this._parent = bb, this.init()
      };
      rb.prototype = {
        init: function() {
          var bb = this,
            Lb = bb._parent;
          return bb._muted = Lb._muted, bb._loop = Lb._loop, bb._volume = Lb._volume, bb._rate = Lb._rate, bb._seek = 0, bb.KF = !0, bb._ended = !0, bb._sprite = "__default", bb._id = ++Hb._counter, Lb._sounds.push(bb), bb.create(), bb
        },
        create: function() {
          var bb = this,
            Lb = bb._parent,
            Qb = Hb._muted || bb._muted || bb._parent._muted ? 0 : bb._volume;
          return Lb._webAudio ? (bb._node = "undefined" === typeof Hb.ctx.createGain ? Hb.ctx.createGainNode() : Hb.ctx.createGain(), bb._node.gain.setValueAtTime(Qb, Hb.ctx.currentTime), bb._node.paused = !0, bb._node.connect(Hb.masterGain)) : Hb.noAudio || (bb._node = Hb._obtainHtml5Audio(), bb._errorFn = bb._errorListener.bind(bb), bb._node.addEventListener("error", bb._errorFn, !1), bb._loadFn = bb._loadListener.bind(bb), bb._node.addEventListener(Hb._canPlayEvent, bb._loadFn, !1), bb._endFn = bb._endListener.bind(bb), bb._node.addEventListener("ended", bb._endFn, !1), bb._node.src = Lb._src, bb._node.preload = !0 === Lb._preload ? "auto" : Lb._preload, bb._node.volume = Qb * Hb.volume(), bb._node.load()), bb
        },
        reset: function() {
          var bb = this,
            Lb = bb._parent;
          return bb._muted = Lb._muted, bb._loop = Lb._loop, bb._volume = Lb._volume, bb._rate = Lb._rate, bb._seek = 0, bb._rateSeek = 0, bb.KF = !0, bb._ended = !0, bb._sprite = "__default", bb._id = ++Hb._counter, bb
        },
        _errorListener: function() {
          var bb = this;
          bb._parent._emit("loaderror", bb._id, bb._node.error ? bb._node.error.code : 0), bb._node.removeEventListener("error", bb._errorFn, !1)
        },
        _loadListener: function() {
          var bb = this,
            Lb = bb._parent;
          Lb._duration = Math.ceil(10 * bb._node.duration) / 10, 0 === Object.keys(Lb._sprite).length && (Lb._sprite = {
            __default: [0, 1e3 * Lb._duration]
          }), "loaded" !== Lb._state && (Lb._state = "loaded", Lb._emit("load"), Lb._loadQueue()), bb._node.removeEventListener(Hb._canPlayEvent, bb._loadFn, !1)
        },
        _endListener: function() {
          var bb = this,
            Lb = bb._parent;
          Lb._duration === 1 / 0 && (Lb._duration = Math.ceil(10 * bb._node.duration) / 10, Lb._sprite.__default[1] === 1 / 0 && (Lb._sprite.__default[1] = 1e3 * Lb._duration), Lb._ended(bb)), bb._node.removeEventListener("ended", bb._endFn, !1)
        }
      };
      var fb = {},
        mb = function(bb) {
          var Lb = bb._src;
          if (fb[Lb]) return bb._duration = fb[Lb].duration, void wb(bb);
          if (/^data:[^;]+;base64,/.test(Lb)) {
            for (var Qb = atob(Lb.split(",")[1]), Yb = new Uint8Array(Qb.length), Vb = 0; Vb < Qb.length; ++Vb) Yb[Vb] = Qb.charCodeAt(Vb);
            Fb(Yb.buffer, bb)
          } else {
            var Hb = new XMLHttpRequest;
            Hb.open(bb._xhr.method, Lb, !0), Hb.withCredentials = bb._xhr.withCredentials, Hb.responseType = "arraybuffer", bb._xhr.headers && Object.keys(bb._xhr.headers).forEach((function(Lb) {
              Hb.setRequestHeader(Lb, bb._xhr.headers[Lb])
            })), Hb.onload = function() {
              var Lb = (Hb.status + "")[0];
              "0" === Lb || "2" === Lb || "3" === Lb ? Fb(Hb.response, bb) : bb._emit("loaderror", null, "Failed loading audio file with status: " + Hb.status + ".")
            }, Hb.onerror = function() {
              bb._webAudio && (bb._html5 = !0, bb._webAudio = !1, bb._sounds = [], delete fb[Lb], bb.load())
            }, Ab(Hb)
          }
        },
        Ab = function(bb) {
          try {
            bb.send()
          } catch (Lb) {
            bb.onerror()
          }
        },
        Fb = function(bb, Lb) {
          var Qb = function() {
              Lb._emit("loaderror", null, "Decoding audio data failed.")
            },
            Yb = function(bb) {
              bb && Lb._sounds.length > 0 ? (fb[Lb._src] = bb, wb(Lb, bb)) : Qb()
            };
          "undefined" !== typeof Promise && 1 === Hb.ctx.decodeAudioData.length ? Hb.ctx.decodeAudioData(bb).then(Yb).catch(Qb) : Hb.ctx.decodeAudioData(bb, Yb, Qb)
        },
        wb = function(bb, Lb) {
          Lb && !bb._duration && (bb._duration = Lb.duration), 0 === Object.keys(bb._sprite).length && (bb._sprite = {
            __default: [0, 1e3 * bb._duration]
          }), "loaded" !== bb._state && (bb._state = "loaded", bb._emit("load"), bb._loadQueue())
        },
        Xb = function() {
          if (Hb.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Hb.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Hb.ctx = new webkitAudioContext : Hb.usingWebAudio = !1
            } catch (Vb) {
              Hb.usingWebAudio = !1
            }
            Hb.ctx || (Hb.usingWebAudio = !1);
            var bb = /iP(hone|od|ad)/.test(Hb._navigator && Hb._navigator.platform),
              Lb = Hb._navigator && Hb._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Qb = Lb ? parseInt(Lb[1], 10) : null;
            if (bb && Qb && Qb < 9) {
              var Yb = /safari/.test(Hb._navigator && Hb._navigator.userAgent.toLowerCase());
              Hb._navigator && !Yb && (Hb.usingWebAudio = !1)
            }
            Hb.usingWebAudio && (Hb.masterGain = "undefined" === typeof Hb.ctx.createGain ? Hb.ctx.createGainNode() : Hb.ctx.createGain(), Hb.masterGain.gain.setValueAtTime(Hb._muted ? 0 : Hb._volume, Hb.ctx.currentTime), Hb.masterGain.connect(Hb.ctx.destination)), Hb._setup()
          }
        };
      void 0 === (Yb = function() {
        return {
          Howler: Hb,
          Howl: Sb
        }
      }.apply(Lb, [])) || (bb.exports = Yb), Lb.Howler = Hb, Lb.Howl = Sb, "undefined" !== typeof Qb.g ? (Qb.g.HowlerGlobal = Vb, Qb.g.Howler = Hb, Qb.g.Howl = Sb, Qb.g.Sound = rb) : "undefined" !== typeof window && (window.HowlerGlobal = Vb, window.Howler = Hb, window.Howl = Sb, window.Sound = rb)
    }(),
    function() {
      var bb;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(bb) {
        var Lb = this;
        if (!Lb.ctx || !Lb.ctx.listener) return Lb;
        for (var Qb = Lb._howls.length - 1; Qb >= 0; Qb--) Lb._howls[Qb].stereo(bb);
        return Lb
      }, HowlerGlobal.prototype.pos = function(bb, Lb, Qb) {
        var Yb = this;
        return Yb.ctx && Yb.ctx.listener ? (Lb = "number" !== typeof Lb ? Yb._pos[1] : Lb, Qb = "number" !== typeof Qb ? Yb._pos[2] : Qb, "number" !== typeof bb ? Yb._pos : (Yb._pos = [bb, Lb, Qb], "undefined" !== typeof Yb.ctx.listener.positionX ? (Yb.ctx.listener.positionX.setTargetAtTime(Yb._pos[0], Howler.ctx.currentTime, .1), Yb.ctx.listener.positionY.setTargetAtTime(Yb._pos[1], Howler.ctx.currentTime, .1), Yb.ctx.listener.positionZ.setTargetAtTime(Yb._pos[2], Howler.ctx.currentTime, .1)) : Yb.ctx.listener.setPosition(Yb._pos[0], Yb._pos[1], Yb._pos[2]), Yb)) : Yb
      }, HowlerGlobal.prototype.orientation = function(bb, Lb, Qb, Yb, Vb, Hb) {
        var Sb = this;
        if (!Sb.ctx || !Sb.ctx.listener) return Sb;
        var rb = Sb._orientation;
        return Lb = "number" !== typeof Lb ? rb[1] : Lb, Qb = "number" !== typeof Qb ? rb[2] : Qb, Yb = "number" !== typeof Yb ? rb[3] : Yb, Vb = "number" !== typeof Vb ? rb[4] : Vb, Hb = "number" !== typeof Hb ? rb[5] : Hb, "number" !== typeof bb ? rb : (Sb._orientation = [bb, Lb, Qb, Yb, Vb, Hb], "undefined" !== typeof Sb.ctx.listener.forwardX ? (Sb.ctx.listener.forwardX.setTargetAtTime(bb, Howler.ctx.currentTime, .1), Sb.ctx.listener.forwardY.setTargetAtTime(Lb, Howler.ctx.currentTime, .1), Sb.ctx.listener.forwardZ.setTargetAtTime(Qb, Howler.ctx.currentTime, .1), Sb.ctx.listener.upX.setTargetAtTime(Yb, Howler.ctx.currentTime, .1), Sb.ctx.listener.upY.setTargetAtTime(Vb, Howler.ctx.currentTime, .1), Sb.ctx.listener.upZ.setTargetAtTime(Hb, Howler.ctx.currentTime, .1)) : Sb.ctx.listener.setOrientation(bb, Lb, Qb, Yb, Vb, Hb), Sb)
      }, Howl.prototype.init = (bb = Howl.prototype.init, function(Lb) {
        var Qb = this;
        return Qb._orientation = Lb.orientation || [1, 0, 0], Qb._stereo = Lb.stereo || null, Qb._pos = Lb.pos || null, Qb._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Lb.coneInnerAngle ? Lb.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Lb.coneOuterAngle ? Lb.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Lb.coneOuterGain ? Lb.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Lb.distanceModel ? Lb.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Lb.maxDistance ? Lb.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Lb.panningModel ? Lb.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Lb.refDistance ? Lb.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Lb.rolloffFactor ? Lb.rolloffFactor : 1
        }, Qb._onstereo = Lb.onstereo ? [{
          AF: Lb.onstereo
        }] : [], Qb._onpos = Lb.onpos ? [{
          AF: Lb.onpos
        }] : [], Qb._onorientation = Lb.onorientation ? [{
          AF: Lb.onorientation
        }] : [], bb.call(this, Lb)
      }), Howl.prototype.stereo = function(bb, Qb) {
        var Yb = this;
        if (!Yb._webAudio) return Yb;
        if ("loaded" !== Yb._state) return Yb._queue.push({
          event: "stereo",
          action: function() {
            Yb.stereo(bb, Qb)
          }
        }), Yb;
        var Vb = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Qb) {
          if ("number" !== typeof bb) return Yb._stereo;
          Yb._stereo = bb, Yb._pos = [bb, 0, 0]
        }
        for (var Hb = Yb._getSoundIds(Qb), Sb = 0; Sb < Hb.length; Sb++) {
          var rb = Yb._soundById(Hb[Sb]);
          if (rb) {
            if ("number" !== typeof bb) return rb._stereo;
            rb._stereo = bb, rb._pos = [bb, 0, 0], rb._node && (rb._pannerAttr.panningModel = "equalpower", rb._panner && rb._panner.pan || Lb(rb, Vb), "spatial" === Vb ? "undefined" !== typeof rb._panner.positionX ? (rb._panner.positionX.setValueAtTime(bb, Howler.ctx.currentTime), rb._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), rb._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : rb._panner.setPosition(bb, 0, 0) : rb._panner.pan.setValueAtTime(bb, Howler.ctx.currentTime)), Yb._emit("stereo", rb._id)
          }
        }
        return Yb
      }, Howl.prototype.pos = function(bb, Qb, Yb, Vb) {
        var Hb = this;
        if (!Hb._webAudio) return Hb;
        if ("loaded" !== Hb._state) return Hb._queue.push({
          event: "pos",
          action: function() {
            Hb.pos(bb, Qb, Yb, Vb)
          }
        }), Hb;
        if (Qb = "number" !== typeof Qb ? 0 : Qb, Yb = "number" !== typeof Yb ? -.5 : Yb, "undefined" === typeof Vb) {
          if ("number" !== typeof bb) return Hb._pos;
          Hb._pos = [bb, Qb, Yb]
        }
        for (var Sb = Hb._getSoundIds(Vb), rb = 0; rb < Sb.length; rb++) {
          var fb = Hb._soundById(Sb[rb]);
          if (fb) {
            if ("number" !== typeof bb) return fb._pos;
            fb._pos = [bb, Qb, Yb], fb._node && (fb._panner && !fb._panner.pan || Lb(fb, "spatial"), "undefined" !== typeof fb._panner.positionX ? (fb._panner.positionX.setValueAtTime(bb, Howler.ctx.currentTime), fb._panner.positionY.setValueAtTime(Qb, Howler.ctx.currentTime), fb._panner.positionZ.setValueAtTime(Yb, Howler.ctx.currentTime)) : fb._panner.setPosition(bb, Qb, Yb)), Hb._emit("pos", fb._id)
          }
        }
        return Hb
      }, Howl.prototype.orientation = function(bb, Qb, Yb, Vb) {
        var Hb = this;
        if (!Hb._webAudio) return Hb;
        if ("loaded" !== Hb._state) return Hb._queue.push({
          event: "orientation",
          action: function() {
            Hb.orientation(bb, Qb, Yb, Vb)
          }
        }), Hb;
        if (Qb = "number" !== typeof Qb ? Hb._orientation[1] : Qb, Yb = "number" !== typeof Yb ? Hb._orientation[2] : Yb, "undefined" === typeof Vb) {
          if ("number" !== typeof bb) return Hb._orientation;
          Hb._orientation = [bb, Qb, Yb]
        }
        for (var Sb = Hb._getSoundIds(Vb), rb = 0; rb < Sb.length; rb++) {
          var fb = Hb._soundById(Sb[rb]);
          if (fb) {
            if ("number" !== typeof bb) return fb._orientation;
            fb._orientation = [bb, Qb, Yb], fb._node && (fb._panner || (fb._pos || (fb._pos = Hb._pos || [0, 0, -.5]), Lb(fb, "spatial")), "undefined" !== typeof fb._panner.orientationX ? (fb._panner.orientationX.setValueAtTime(bb, Howler.ctx.currentTime), fb._panner.orientationY.setValueAtTime(Qb, Howler.ctx.currentTime), fb._panner.orientationZ.setValueAtTime(Yb, Howler.ctx.currentTime)) : fb._panner.setOrientation(bb, Qb, Yb)), Hb._emit("orientation", fb._id)
          }
        }
        return Hb
      }, Howl.prototype.pannerAttr = function() {
        var bb, Qb, Yb, Vb = this,
          Hb = arguments;
        if (!Vb._webAudio) return Vb;
        if (0 === Hb.length) return Vb._pannerAttr;
        if (1 === Hb.length) {
          if ("object" !== typeof Hb[0]) return (Yb = Vb._soundById(parseInt(Hb[0], 10))) ? Yb._pannerAttr : Vb._pannerAttr;
          bb = Hb[0], "undefined" === typeof Qb && (bb.pannerAttr || (bb.pannerAttr = {
            coneInnerAngle: bb.coneInnerAngle,
            coneOuterAngle: bb.coneOuterAngle,
            coneOuterGain: bb.coneOuterGain,
            distanceModel: bb.distanceModel,
            maxDistance: bb.maxDistance,
            refDistance: bb.refDistance,
            rolloffFactor: bb.rolloffFactor,
            panningModel: bb.panningModel
          }), Vb._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof bb.pannerAttr.coneInnerAngle ? bb.pannerAttr.coneInnerAngle : Vb._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof bb.pannerAttr.coneOuterAngle ? bb.pannerAttr.coneOuterAngle : Vb._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof bb.pannerAttr.coneOuterGain ? bb.pannerAttr.coneOuterGain : Vb._coneOuterGain,
            distanceModel: "undefined" !== typeof bb.pannerAttr.distanceModel ? bb.pannerAttr.distanceModel : Vb._distanceModel,
            maxDistance: "undefined" !== typeof bb.pannerAttr.maxDistance ? bb.pannerAttr.maxDistance : Vb._maxDistance,
            refDistance: "undefined" !== typeof bb.pannerAttr.refDistance ? bb.pannerAttr.refDistance : Vb._refDistance,
            rolloffFactor: "undefined" !== typeof bb.pannerAttr.rolloffFactor ? bb.pannerAttr.rolloffFactor : Vb._rolloffFactor,
            panningModel: "undefined" !== typeof bb.pannerAttr.panningModel ? bb.pannerAttr.panningModel : Vb._panningModel
          })
        } else 2 === Hb.length && (bb = Hb[0], Qb = parseInt(Hb[1], 10));
        for (var Sb = Vb._getSoundIds(Qb), rb = 0; rb < Sb.length; rb++)
          if (Yb = Vb._soundById(Sb[rb])) {
            var fb = Yb._pannerAttr;
            fb = {
              coneInnerAngle: "undefined" !== typeof bb.coneInnerAngle ? bb.coneInnerAngle : fb.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof bb.coneOuterAngle ? bb.coneOuterAngle : fb.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof bb.coneOuterGain ? bb.coneOuterGain : fb.coneOuterGain,
              distanceModel: "undefined" !== typeof bb.distanceModel ? bb.distanceModel : fb.distanceModel,
              maxDistance: "undefined" !== typeof bb.maxDistance ? bb.maxDistance : fb.maxDistance,
              refDistance: "undefined" !== typeof bb.refDistance ? bb.refDistance : fb.refDistance,
              rolloffFactor: "undefined" !== typeof bb.rolloffFactor ? bb.rolloffFactor : fb.rolloffFactor,
              panningModel: "undefined" !== typeof bb.panningModel ? bb.panningModel : fb.panningModel
            };
            var mb = Yb._panner;
            mb ? (mb.coneInnerAngle = fb.coneInnerAngle, mb.coneOuterAngle = fb.coneOuterAngle, mb.coneOuterGain = fb.coneOuterGain, mb.distanceModel = fb.distanceModel, mb.maxDistance = fb.maxDistance, mb.refDistance = fb.refDistance, mb.rolloffFactor = fb.rolloffFactor, mb.panningModel = fb.panningModel) : (Yb._pos || (Yb._pos = Vb._pos || [0, 0, -.5]), Lb(Yb, "spatial"))
          } return Vb
      }, Sound.prototype.init = function(bb) {
        return function() {
          var Lb = this,
            Qb = Lb._parent;
          Lb._orientation = Qb._orientation, Lb._stereo = Qb._stereo, Lb._pos = Qb._pos, Lb._pannerAttr = Qb._pannerAttr, bb.call(this), Lb._stereo ? Qb.stereo(Lb._stereo) : Lb._pos && Qb.pos(Lb._pos[0], Lb._pos[1], Lb._pos[2], Lb._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(bb) {
        return function() {
          var Lb = this,
            Qb = Lb._parent;
          return Lb._orientation = Qb._orientation, Lb._stereo = Qb._stereo, Lb._pos = Qb._pos, Lb._pannerAttr = Qb._pannerAttr, Lb._stereo ? Qb.stereo(Lb._stereo) : Lb._pos ? Qb.pos(Lb._pos[0], Lb._pos[1], Lb._pos[2], Lb._id) : Lb._panner && (Lb._panner.disconnect(0), Lb._panner = void 0, Qb._refreshBuffer(Lb)), bb.call(this)
        }
      }(Sound.prototype.reset);
      var Lb = function(bb, Lb) {
        "spatial" === (Lb = Lb || "spatial") ? (bb._panner = Howler.ctx.createPanner(), bb._panner.coneInnerAngle = bb._pannerAttr.coneInnerAngle, bb._panner.coneOuterAngle = bb._pannerAttr.coneOuterAngle, bb._panner.coneOuterGain = bb._pannerAttr.coneOuterGain, bb._panner.distanceModel = bb._pannerAttr.distanceModel, bb._panner.maxDistance = bb._pannerAttr.maxDistance, bb._panner.refDistance = bb._pannerAttr.refDistance, bb._panner.rolloffFactor = bb._pannerAttr.rolloffFactor, bb._panner.panningModel = bb._pannerAttr.panningModel, "undefined" !== typeof bb._panner.positionX ? (bb._panner.positionX.setValueAtTime(bb._pos[0], Howler.ctx.currentTime), bb._panner.positionY.setValueAtTime(bb._pos[1], Howler.ctx.currentTime), bb._panner.positionZ.setValueAtTime(bb._pos[2], Howler.ctx.currentTime)) : bb._panner.setPosition(bb._pos[0], bb._pos[1], bb._pos[2]), "undefined" !== typeof bb._panner.orientationX ? (bb._panner.orientationX.setValueAtTime(bb._orientation[0], Howler.ctx.currentTime), bb._panner.orientationY.setValueAtTime(bb._orientation[1], Howler.ctx.currentTime), bb._panner.orientationZ.setValueAtTime(bb._orientation[2], Howler.ctx.currentTime)) : bb._panner.setOrientation(bb._orientation[0], bb._orientation[1], bb._orientation[2])) : (bb._panner = Howler.ctx.createStereoPanner(), bb._panner.pan.setValueAtTime(bb._stereo, Howler.ctx.currentTime)), bb._panner.connect(bb._node), bb.KF || bb._parent.pause(bb._id, !0).play(bb._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);