/*! For license information please see 03psyh.123.d2c56870.chunk.js.LICENSE.txt */
export const id = 123;
export const ids = [123];
export const modules = {
  6577: (ss, Ms, qs) => {
    var Ps;
    ! function() {
      var as = function() {
        this.init()
      };
      as.prototype = {
        init: function() {
          var ss = this || Ys;
          return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ss.masterGain = null, ss.noAudio = !1, ss.usingWebAudio = !0, ss.autoSuspend = !0, ss.ctx = null, ss.autoUnlock = !0, ss._setup(), ss
        },
        volume: function(ss) {
          var Ms = this || Ys;
          if (ss = parseFloat(ss), Ms.ctx || os(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
            if (Ms._volume = ss, Ms._muted) return Ms;
            Ms.usingWebAudio && Ms.masterGain.gain.setValueAtTime(ss, Ys.ctx.currentTime);
            for (var qs = 0; qs < Ms._howls.length; qs++)
              if (!Ms._howls[qs]._webAudio)
                for (var Ps = Ms._howls[qs]._getSoundIds(), as = 0; as < Ps.length; as++) {
                  var bs = Ms._howls[qs]._soundById(Ps[as]);
                  bs && bs._node && (bs._node.volume = bs._volume * ss)
                }
            return Ms
          }
          return Ms._volume
        },
        mute: function(ss) {
          var Ms = this || Ys;
          Ms.ctx || os(), Ms._muted = ss, Ms.usingWebAudio && Ms.masterGain.gain.setValueAtTime(ss ? 0 : Ms._volume, Ys.ctx.currentTime);
          for (var qs = 0; qs < Ms._howls.length; qs++)
            if (!Ms._howls[qs]._webAudio)
              for (var Ps = Ms._howls[qs]._getSoundIds(), as = 0; as < Ps.length; as++) {
                var bs = Ms._howls[qs]._soundById(Ps[as]);
                bs && bs._node && (bs._node.muted = !!ss || bs._muted)
              }
          return Ms
        },
        stop: function() {
          for (var ss = this || Ys, Ms = 0; Ms < ss._howls.length; Ms++) ss._howls[Ms].stop();
          return ss
        },
        unload: function() {
          for (var ss = this || Ys, Ms = ss._howls.length - 1; Ms >= 0; Ms--) ss._howls[Ms].unload();
          return ss.usingWebAudio && ss.ctx && "undefined" !== typeof ss.ctx.close && (ss.ctx.close(), ss.ctx = null, os()), ss
        },
        codecs: function(ss) {
          return (this || Ys)._codecs[ss.replace(/^x-/, "")]
        },
        _setup: function() {
          var ss = this || Ys;
          if (ss.state = ss.ctx && ss.ctx.state || "suspended", ss._autoSuspend(), !ss.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ss._canPlayEvent = "canplay")
            } catch (Ms) {
              ss.noAudio = !0
            } else ss.noAudio = !0;
          try {
            (new Audio).muted && (ss.noAudio = !0)
          } catch (Ms) {}
          return ss.noAudio || ss._setupCodecs(), ss
        },
        _setupCodecs: function() {
          var ss = this || Ys,
            Ms = null;
          try {
            Ms = "undefined" !== typeof Audio ? new Audio : null
          } catch (zs) {
            return ss
          }
          if (!Ms || "function" !== typeof Ms.canPlayType) return ss;
          var qs = Ms.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Ps = ss._navigator ? ss._navigator.userAgent : "",
            as = Ps.match(/OPR\/([0-6].)/g),
            bs = as && parseInt(as[0].split("/")[1], 10) < 33,
            gs = -1 !== Ps.indexOf("Safari") && -1 === Ps.indexOf("Chrome"),
            vs = Ps.match(/Version\/(.*?) /),
            Fs = gs && vs && parseInt(vs[1], 10) < 15;
          return ss._codecs = {
            mp3: !(bs || !qs && !Ms.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!qs,
            opus: !!Ms.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Ms.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Ms.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Ms.canPlayType('audio/wav; codecs="1"') || Ms.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Ms.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Ms.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Ms.canPlayType("audio/x-m4a;") || Ms.canPlayType("audio/m4a;") || Ms.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Ms.canPlayType("audio/x-m4b;") || Ms.canPlayType("audio/m4b;") || Ms.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Ms.canPlayType("audio/x-mp4;") || Ms.canPlayType("audio/mp4;") || Ms.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Fs || !Ms.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Fs || !Ms.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Ms.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Ms.canPlayType("audio/x-flac;") || Ms.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ss
        },
        _unlockAudio: function() {
          var ss = this || Ys;
          if (!ss._audioUnlocked && ss.ctx) {
            ss._audioUnlocked = !1, ss.autoUnlock = !1, ss._mobileUnloaded || 44100 === ss.ctx.sampleRate || (ss._mobileUnloaded = !0, ss.unload()), ss._scratchBuffer = ss.ctx.createBuffer(1, 1, 22050);
            var Ms = function(qs) {
              for (; ss._html5AudioPool.length < ss.html5PoolSize;) try {
                var Ps = new Audio;
                Ps._unlocked = !0, ss._releaseHtml5Audio(Ps)
              } catch (qs) {
                ss.noAudio = !0;
                break
              }
              for (var as = 0; as < ss._howls.length; as++)
                if (!ss._howls[as]._webAudio)
                  for (var Ys = ss._howls[as]._getSoundIds(), bs = 0; bs < Ys.length; bs++) {
                    var gs = ss._howls[as]._soundById(Ys[bs]);
                    gs && gs._node && !gs._node._unlocked && (gs._node._unlocked = !0, gs._node.load())
                  }
              ss._autoResume();
              var vs = ss.ctx.createBufferSource();
              vs.buffer = ss._scratchBuffer, vs.connect(ss.ctx.destination), "undefined" === typeof vs.start ? vs.noteOn(0) : vs.start(0), "function" === typeof ss.ctx.resume && ss.ctx.resume(), vs.onended = function() {
                vs.disconnect(0), ss._audioUnlocked = !0, document.removeEventListener("touchstart", Ms, !0), document.removeEventListener("touchend", Ms, !0), document.removeEventListener("click", Ms, !0), document.removeEventListener("keydown", Ms, !0);
                for (var qs = 0; qs < ss._howls.length; qs++) ss._howls[qs]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Ms, !0), document.addEventListener("touchend", Ms, !0), document.addEventListener("click", Ms, !0), document.addEventListener("keydown", Ms, !0), ss
          }
        },
        _obtainHtml5Audio: function() {
          var ss = this || Ys;
          if (ss._html5AudioPool.length) return ss._html5AudioPool.pop();
          var Ms = (new Audio).play();
          return Ms && "undefined" !== typeof Promise && (Ms instanceof Promise || "function" === typeof Ms.then) && Ms.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ss) {
          var Ms = this || Ys;
          return ss._unlocked && Ms._html5AudioPool.push(ss), Ms
        },
        _autoSuspend: function() {
          var ss = this;
          if (ss.autoSuspend && ss.ctx && "undefined" !== typeof ss.ctx.suspend && Ys.usingWebAudio) {
            for (var Ms = 0; Ms < ss._howls.length; Ms++)
              if (ss._howls[Ms]._webAudio)
                for (var qs = 0; qs < ss._howls[Ms]._sounds.length; qs++)
                  if (!ss._howls[Ms]._sounds[qs].JX) return ss;
            return ss._suspendTimer && clearTimeout(ss._suspendTimer), ss._suspendTimer = setTimeout((function() {
              if (ss.autoSuspend) {
                ss._suspendTimer = null, ss.state = "suspending";
                var Ms = function() {
                  ss.state = "suspended", ss._resumeAfterSuspend && (delete ss._resumeAfterSuspend, ss._autoResume())
                };
                ss.ctx.suspend().then(Ms, Ms)
              }
            }), 3e4), ss
          }
        },
        _autoResume: function() {
          var ss = this;
          if (ss.ctx && "undefined" !== typeof ss.ctx.resume && Ys.usingWebAudio) return "running" === ss.state && "interrupted" !== ss.ctx.state && ss._suspendTimer ? (clearTimeout(ss._suspendTimer), ss._suspendTimer = null) : "suspended" === ss.state || "running" === ss.state && "interrupted" === ss.ctx.state ? (ss.ctx.resume().then((function() {
            ss.state = "running";
            for (var Ms = 0; Ms < ss._howls.length; Ms++) ss._howls[Ms]._emit("resume")
          })), ss._suspendTimer && (clearTimeout(ss._suspendTimer), ss._suspendTimer = null)) : "suspending" === ss.state && (ss._resumeAfterSuspend = !0), ss
        }
      };
      var Ys = new as,
        bs = function(ss) {
          ss.src && 0 !== ss.src.length ? this.init(ss) : console.error("An array of source files must be passed with any new Howl.")
        };
      bs.prototype = {
        init: function(ss) {
          var Ms = this;
          return Ys.ctx || os(), Ms._autoplay = ss.autoplay || !1, Ms._format = "string" !== typeof ss.format ? ss.format : [ss.format], Ms._html5 = ss.html5 || !1, Ms._muted = ss.mute || !1, Ms._loop = ss.loop || !1, Ms._pool = ss.pool || 5, Ms._preload = "boolean" !== typeof ss.preload && "metadata" !== ss.preload || ss.preload, Ms._rate = ss.rate || 1, Ms._sprite = ss.sprite || {}, Ms._src = "string" !== typeof ss.src ? ss.src : [ss.src], Ms._volume = void 0 !== ss.volume ? ss.volume : 1, Ms._xhr = {
            method: ss.xhr && ss.xhr.method ? ss.xhr.method : "GET",
            headers: ss.xhr && ss.xhr.headers ? ss.xhr.headers : null,
            withCredentials: !(!ss.xhr || !ss.xhr.withCredentials) && ss.xhr.withCredentials
          }, Ms._duration = 0, Ms._state = "unloaded", Ms._sounds = [], Ms._endTimers = {}, Ms._queue = [], Ms._playLock = !1, Ms._onend = ss.onend ? [{
            jz: ss.onend
          }] : [], Ms._onfade = ss.onfade ? [{
            jz: ss.onfade
          }] : [], Ms._onload = ss.onload ? [{
            jz: ss.onload
          }] : [], Ms._onloaderror = ss.onloaderror ? [{
            jz: ss.onloaderror
          }] : [], Ms._onplayerror = ss.onplayerror ? [{
            jz: ss.onplayerror
          }] : [], Ms._onpause = ss.onpause ? [{
            jz: ss.onpause
          }] : [], Ms._onplay = ss.onplay ? [{
            jz: ss.onplay
          }] : [], Ms._onstop = ss.onstop ? [{
            jz: ss.onstop
          }] : [], Ms._onmute = ss.onmute ? [{
            jz: ss.onmute
          }] : [], Ms._onvolume = ss.onvolume ? [{
            jz: ss.onvolume
          }] : [], Ms._onrate = ss.onrate ? [{
            jz: ss.onrate
          }] : [], Ms._onseek = ss.onseek ? [{
            jz: ss.onseek
          }] : [], Ms._onunlock = ss.onunlock ? [{
            jz: ss.onunlock
          }] : [], Ms._onresume = [], Ms._webAudio = Ys.usingWebAudio && !Ms._html5, "undefined" !== typeof Ys.ctx && Ys.ctx && Ys.autoUnlock && Ys._unlockAudio(), Ys._howls.push(Ms), Ms._autoplay && Ms._queue.push({
            event: "play",
            action: function() {
              Ms.play()
            }
          }), Ms._preload && "none" !== Ms._preload && Ms.load(), Ms
        },
        load: function() {
          var ss = this,
            Ms = null;
          if (Ys.noAudio) ss._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ss._src && (ss._src = [ss._src]);
            for (var qs = 0; qs < ss._src.length; qs++) {
              var Ps, as;
              if (ss._format && ss._format[qs]) Ps = ss._format[qs];
              else {
                if ("string" !== typeof(as = ss._src[qs])) {
                  ss._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Ps = /^data:audio\/([^;,]+);/i.exec(as)) || (Ps = /\.([^.]+)$/.exec(as.split("?", 1)[0])), Ps && (Ps = Ps[1].toLowerCase())
              }
              if (Ps || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Ps && Ys.codecs(Ps)) {
                Ms = ss._src[qs];
                break
              }
            }
            if (Ms) return ss._src = Ms, ss._state = "loading", "https:" === window.location.protocol && "http:" === Ms.slice(0, 5) && (ss._html5 = !0, ss._webAudio = !1), new gs(ss), ss._webAudio && Fs(ss), ss;
            ss._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ss, Ms) {
          var qs = this,
            Ps = null;
          if ("number" === typeof ss) Ps = ss, ss = null;
          else {
            if ("string" === typeof ss && "loaded" === qs._state && !qs._sprite[ss]) return null;
            if ("undefined" === typeof ss && (ss = "__default", !qs._playLock)) {
              for (var as = 0, bs = 0; bs < qs._sounds.length; bs++) qs._sounds[bs].JX && !qs._sounds[bs]._ended && (as++, Ps = qs._sounds[bs]._id);
              1 === as ? ss = null : Ps = null
            }
          }
          var gs = Ps ? qs._soundById(Ps) : qs._inactiveSound();
          if (!gs) return null;
          if (Ps && !ss && (ss = gs._sprite || "__default"), "loaded" !== qs._state) {
            gs._sprite = ss, gs._ended = !1;
            var vs = gs._id;
            return qs._queue.push({
              event: "play",
              action: function() {
                qs.play(vs)
              }
            }), vs
          }
          if (Ps && !gs.JX) return Ms || qs._loadQueue("play"), gs._id;
          qs._webAudio && Ys._autoResume();
          var Fs = Math.max(0, gs._seek > 0 ? gs._seek : qs._sprite[ss][0] / 1e3),
            zs = Math.max(0, (qs._sprite[ss][0] + qs._sprite[ss][1]) / 1e3 - Fs),
            Xs = 1e3 * zs / Math.abs(gs._rate),
            ds = qs._sprite[ss][0] / 1e3,
            os = (qs._sprite[ss][0] + qs._sprite[ss][1]) / 1e3;
          gs._sprite = ss, gs._ended = !1;
          var Bs = function() {
            gs.JX = !1, gs._seek = Fs, gs._start = ds, gs._stop = os, gs._loop = !(!gs._loop && !qs._sprite[ss][2])
          };
          if (!(Fs >= os)) {
            var Os = gs._node;
            if (qs._webAudio) {
              var is = function() {
                qs._playLock = !1, Bs(), qs._refreshBuffer(gs);
                var ss = gs._muted || qs._muted ? 0 : gs._volume;
                Os.gain.setValueAtTime(ss, Ys.ctx.currentTime), gs._playStart = Ys.ctx.currentTime, "undefined" === typeof Os.bufferSource.start ? gs._loop ? Os.bufferSource.noteGrainOn(0, Fs, 86400) : Os.bufferSource.noteGrainOn(0, Fs, zs) : gs._loop ? Os.bufferSource.start(0, Fs, 86400) : Os.bufferSource.start(0, Fs, zs), Xs !== 1 / 0 && (qs._endTimers[gs._id] = setTimeout(qs._ended.bind(qs, gs), Xs)), Ms || setTimeout((function() {
                  qs._emit("play", gs._id), qs._loadQueue()
                }), 0)
              };
              "running" === Ys.state && "interrupted" !== Ys.ctx.state ? is() : (qs._playLock = !0, qs.once("resume", is), qs._clearTimer(gs._id))
            } else {
              var Ds = function() {
                Os.currentTime = Fs, Os.muted = gs._muted || qs._muted || Ys._muted || Os.muted, Os.volume = gs._volume * Ys.volume(), Os.playbackRate = gs._rate;
                try {
                  var Ps = Os.play();
                  if (Ps && "undefined" !== typeof Promise && (Ps instanceof Promise || "function" === typeof Ps.then) ? (qs._playLock = !0, Bs(), Ps.then((function() {
                      qs._playLock = !1, Os._unlocked = !0, Ms ? qs._loadQueue() : qs._emit("play", gs._id)
                    })).catch((function() {
                      qs._playLock = !1, qs._emit("playerror", gs._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), gs._ended = !0, gs.JX = !0
                    }))) : Ms || (qs._playLock = !1, Bs(), qs._emit("play", gs._id)), Os.playbackRate = gs._rate, Os.paused) return void qs._emit("playerror", gs._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ss || gs._loop ? qs._endTimers[gs._id] = setTimeout(qs._ended.bind(qs, gs), Xs) : (qs._endTimers[gs._id] = function() {
                    qs._ended(gs), Os.removeEventListener("ended", qs._endTimers[gs._id], !1)
                  }, Os.addEventListener("ended", qs._endTimers[gs._id], !1))
                } catch (as) {
                  qs._emit("playerror", gs._id, as)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Os.src && (Os.src = qs._src, Os.load());
              var ts = window && window.ejecta || !Os.readyState && Ys._navigator.isCocoonJS;
              if (Os.readyState >= 3 || ts) Ds();
              else {
                qs._playLock = !0, qs._state = "loading";
                var Gs = function() {
                  qs._state = "loaded", Ds(), Os.removeEventListener(Ys._canPlayEvent, Gs, !1)
                };
                Os.addEventListener(Ys._canPlayEvent, Gs, !1), qs._clearTimer(gs._id)
              }
            }
            return gs._id
          }
          qs._ended(gs)
        },
        pause: function(ss) {
          var Ms = this;
          if ("loaded" !== Ms._state || Ms._playLock) return Ms._queue.push({
            event: "pause",
            action: function() {
              Ms.pause(ss)
            }
          }), Ms;
          for (var qs = Ms._getSoundIds(ss), Ps = 0; Ps < qs.length; Ps++) {
            Ms._clearTimer(qs[Ps]);
            var as = Ms._soundById(qs[Ps]);
            if (as && !as.JX && (as._seek = Ms.seek(qs[Ps]), as._rateSeek = 0, as.JX = !0, Ms._stopFade(qs[Ps]), as._node))
              if (Ms._webAudio) {
                if (!as._node.bufferSource) continue;
                "undefined" === typeof as._node.bufferSource.stop ? as._node.bufferSource.noteOff(0) : as._node.bufferSource.stop(0), Ms._cleanBuffer(as._node)
              } else isNaN(as._node.duration) && as._node.duration !== 1 / 0 || as._node.pause();
            arguments[1] || Ms._emit("pause", as ? as._id : null)
          }
          return Ms
        },
        stop: function(ss, Ms) {
          var qs = this;
          if ("loaded" !== qs._state || qs._playLock) return qs._queue.push({
            event: "stop",
            action: function() {
              qs.stop(ss)
            }
          }), qs;
          for (var Ps = qs._getSoundIds(ss), as = 0; as < Ps.length; as++) {
            qs._clearTimer(Ps[as]);
            var Ys = qs._soundById(Ps[as]);
            Ys && (Ys._seek = Ys._start || 0, Ys._rateSeek = 0, Ys.JX = !0, Ys._ended = !0, qs._stopFade(Ps[as]), Ys._node && (qs._webAudio ? Ys._node.bufferSource && ("undefined" === typeof Ys._node.bufferSource.stop ? Ys._node.bufferSource.noteOff(0) : Ys._node.bufferSource.stop(0), qs._cleanBuffer(Ys._node)) : isNaN(Ys._node.duration) && Ys._node.duration !== 1 / 0 || (Ys._node.currentTime = Ys._start || 0, Ys._node.pause(), Ys._node.duration === 1 / 0 && qs._clearSound(Ys._node))), Ms || qs._emit("stop", Ys._id))
          }
          return qs
        },
        mute: function(ss, Ms) {
          var qs = this;
          if ("loaded" !== qs._state || qs._playLock) return qs._queue.push({
            event: "mute",
            action: function() {
              qs.mute(ss, Ms)
            }
          }), qs;
          if ("undefined" === typeof Ms) {
            if ("boolean" !== typeof ss) return qs._muted;
            qs._muted = ss
          }
          for (var Ps = qs._getSoundIds(Ms), as = 0; as < Ps.length; as++) {
            var bs = qs._soundById(Ps[as]);
            bs && (bs._muted = ss, bs._interval && qs._stopFade(bs._id), qs._webAudio && bs._node ? bs._node.gain.setValueAtTime(ss ? 0 : bs._volume, Ys.ctx.currentTime) : bs._node && (bs._node.muted = !!Ys._muted || ss), qs._emit("mute", bs._id))
          }
          return qs
        },
        volume: function() {
          var ss, Ms, qs, Ps = this,
            as = arguments;
          if (0 === as.length) return Ps._volume;
          if (1 === as.length || 2 === as.length && "undefined" === typeof as[1] ? Ps._getSoundIds().indexOf(as[0]) >= 0 ? Ms = parseInt(as[0], 10) : ss = parseFloat(as[0]) : as.length >= 2 && (ss = parseFloat(as[0]), Ms = parseInt(as[1], 10)), !("undefined" !== typeof ss && ss >= 0 && ss <= 1)) return (qs = Ms ? Ps._soundById(Ms) : Ps._sounds[0]) ? qs._volume : 0;
          if ("loaded" !== Ps._state || Ps._playLock) return Ps._queue.push({
            event: "volume",
            action: function() {
              Ps.volume.apply(Ps, as)
            }
          }), Ps;
          "undefined" === typeof Ms && (Ps._volume = ss), Ms = Ps._getSoundIds(Ms);
          for (var bs = 0; bs < Ms.length; bs++)(qs = Ps._soundById(Ms[bs])) && (qs._volume = ss, as[2] || Ps._stopFade(Ms[bs]), Ps._webAudio && qs._node && !qs._muted ? qs._node.gain.setValueAtTime(ss, Ys.ctx.currentTime) : qs._node && !qs._muted && (qs._node.volume = ss * Ys.volume()), Ps._emit("volume", qs._id));
          return Ps
        },
        fade: function(ss, Ms, qs, Ps) {
          var as = this;
          if ("loaded" !== as._state || as._playLock) return as._queue.push({
            event: "fade",
            action: function() {
              as.fade(ss, Ms, qs, Ps)
            }
          }), as;
          ss = Math.min(Math.max(0, parseFloat(ss)), 1), Ms = Math.min(Math.max(0, parseFloat(Ms)), 1), qs = parseFloat(qs), as.volume(ss, Ps);
          for (var bs = as._getSoundIds(Ps), gs = 0; gs < bs.length; gs++) {
            var vs = as._soundById(bs[gs]);
            if (vs) {
              if (Ps || as._stopFade(bs[gs]), as._webAudio && !vs._muted) {
                var Fs = Ys.ctx.currentTime,
                  zs = Fs + qs / 1e3;
                vs._volume = ss, vs._node.gain.setValueAtTime(ss, Fs), vs._node.gain.linearRampToValueAtTime(Ms, zs)
              }
              as._startFadeInterval(vs, ss, Ms, qs, bs[gs], "undefined" === typeof Ps)
            }
          }
          return as
        },
        _startFadeInterval: function(ss, Ms, qs, Ps, as, Ys) {
          var bs = this,
            gs = Ms,
            vs = qs - Ms,
            Fs = Math.abs(vs / .01),
            zs = Math.max(4, Fs > 0 ? Ps / Fs : Ps),
            Xs = Date.now();
          ss._fadeTo = qs, ss._interval = setInterval((function() {
            var as = (Date.now() - Xs) / Ps;
            Xs = Date.now(), gs += vs * as, gs = Math.round(100 * gs) / 100, gs = vs < 0 ? Math.max(qs, gs) : Math.min(qs, gs), bs._webAudio ? ss._volume = gs : bs.volume(gs, ss._id, !0), Ys && (bs._volume = gs), (qs < Ms && gs <= qs || qs > Ms && gs >= qs) && (clearInterval(ss._interval), ss._interval = null, ss._fadeTo = null, bs.volume(qs, ss._id), bs._emit("fade", ss._id))
          }), zs)
        },
        _stopFade: function(ss) {
          var Ms = this,
            qs = Ms._soundById(ss);
          return qs && qs._interval && (Ms._webAudio && qs._node.gain.cancelScheduledValues(Ys.ctx.currentTime), clearInterval(qs._interval), qs._interval = null, Ms.volume(qs._fadeTo, ss), qs._fadeTo = null, Ms._emit("fade", ss)), Ms
        },
        loop: function() {
          var ss, Ms, qs, Ps = this,
            as = arguments;
          if (0 === as.length) return Ps._loop;
          if (1 === as.length) {
            if ("boolean" !== typeof as[0]) return !!(qs = Ps._soundById(parseInt(as[0], 10))) && qs._loop;
            ss = as[0], Ps._loop = ss
          } else 2 === as.length && (ss = as[0], Ms = parseInt(as[1], 10));
          for (var Ys = Ps._getSoundIds(Ms), bs = 0; bs < Ys.length; bs++)(qs = Ps._soundById(Ys[bs])) && (qs._loop = ss, Ps._webAudio && qs._node && qs._node.bufferSource && (qs._node.bufferSource.loop = ss, ss && (qs._node.bufferSource.loopStart = qs._start || 0, qs._node.bufferSource.loopEnd = qs._stop, Ps.playing(Ys[bs]) && (Ps.pause(Ys[bs], !0), Ps.play(Ys[bs], !0)))));
          return Ps
        },
        rate: function() {
          var ss, Ms, qs, Ps = this,
            as = arguments;
          if (0 === as.length) Ms = Ps._sounds[0]._id;
          else if (1 === as.length) {
            Ps._getSoundIds().indexOf(as[0]) >= 0 ? Ms = parseInt(as[0], 10) : ss = parseFloat(as[0])
          } else 2 === as.length && (ss = parseFloat(as[0]), Ms = parseInt(as[1], 10));
          if ("number" !== typeof ss) return (qs = Ps._soundById(Ms)) ? qs._rate : Ps._rate;
          if ("loaded" !== Ps._state || Ps._playLock) return Ps._queue.push({
            event: "rate",
            action: function() {
              Ps.rate.apply(Ps, as)
            }
          }), Ps;
          "undefined" === typeof Ms && (Ps._rate = ss), Ms = Ps._getSoundIds(Ms);
          for (var bs = 0; bs < Ms.length; bs++)
            if (qs = Ps._soundById(Ms[bs])) {
              Ps.playing(Ms[bs]) && (qs._rateSeek = Ps.seek(Ms[bs]), qs._playStart = Ps._webAudio ? Ys.ctx.currentTime : qs._playStart), qs._rate = ss, Ps._webAudio && qs._node && qs._node.bufferSource ? qs._node.bufferSource.playbackRate.setValueAtTime(ss, Ys.ctx.currentTime) : qs._node && (qs._node.playbackRate = ss);
              var gs = Ps.seek(Ms[bs]),
                vs = 1e3 * ((Ps._sprite[qs._sprite][0] + Ps._sprite[qs._sprite][1]) / 1e3 - gs) / Math.abs(qs._rate);
              !Ps._endTimers[Ms[bs]] && qs.JX || (Ps._clearTimer(Ms[bs]), Ps._endTimers[Ms[bs]] = setTimeout(Ps._ended.bind(Ps, qs), vs)), Ps._emit("rate", qs._id)
            } return Ps
        },
        seek: function() {
          var ss, Ms, qs = this,
            Ps = arguments;
          if (0 === Ps.length) qs._sounds.length && (Ms = qs._sounds[0]._id);
          else if (1 === Ps.length) {
            qs._getSoundIds().indexOf(Ps[0]) >= 0 ? Ms = parseInt(Ps[0], 10) : qs._sounds.length && (Ms = qs._sounds[0]._id, ss = parseFloat(Ps[0]))
          } else 2 === Ps.length && (ss = parseFloat(Ps[0]), Ms = parseInt(Ps[1], 10));
          if ("undefined" === typeof Ms) return 0;
          if ("number" === typeof ss && ("loaded" !== qs._state || qs._playLock)) return qs._queue.push({
            event: "seek",
            action: function() {
              qs.seek.apply(qs, Ps)
            }
          }), qs;
          var as = qs._soundById(Ms);
          if (as) {
            if (!("number" === typeof ss && ss >= 0)) {
              if (qs._webAudio) {
                var bs = qs.playing(Ms) ? Ys.ctx.currentTime - as._playStart : 0,
                  gs = as._rateSeek ? as._rateSeek - as._seek : 0;
                return as._seek + (gs + bs * Math.abs(as._rate))
              }
              return as._node.currentTime
            }
            var vs = qs.playing(Ms);
            vs && qs.pause(Ms, !0), as._seek = ss, as._ended = !1, qs._clearTimer(Ms), qs._webAudio || !as._node || isNaN(as._node.duration) || (as._node.currentTime = ss);
            var Fs = function() {
              vs && qs.play(Ms, !0), qs._emit("seek", Ms)
            };
            if (vs && !qs._webAudio) {
              var zs = function() {
                qs._playLock ? setTimeout(zs, 0) : Fs()
              };
              setTimeout(zs, 0)
            } else Fs()
          }
          return qs
        },
        playing: function(ss) {
          var Ms = this;
          if ("number" === typeof ss) {
            var qs = Ms._soundById(ss);
            return !!qs && !qs.JX
          }
          for (var Ps = 0; Ps < Ms._sounds.length; Ps++)
            if (!Ms._sounds[Ps].JX) return !0;
          return !1
        },
        duration: function(ss) {
          var Ms = this,
            qs = Ms._duration,
            Ps = Ms._soundById(ss);
          return Ps && (qs = Ms._sprite[Ps._sprite][1] / 1e3), qs
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ss = this, Ms = ss._sounds, qs = 0; qs < Ms.length; qs++) Ms[qs].JX || ss.stop(Ms[qs]._id), ss._webAudio || (ss._clearSound(Ms[qs]._node), Ms[qs]._node.removeEventListener("error", Ms[qs]._errorFn, !1), Ms[qs]._node.removeEventListener(Ys._canPlayEvent, Ms[qs]._loadFn, !1), Ms[qs]._node.removeEventListener("ended", Ms[qs]._endFn, !1), Ys._releaseHtml5Audio(Ms[qs]._node)), delete Ms[qs]._node, ss._clearTimer(Ms[qs]._id);
          var Ps = Ys._howls.indexOf(ss);
          Ps >= 0 && Ys._howls.splice(Ps, 1);
          var as = !0;
          for (qs = 0; qs < Ys._howls.length; qs++)
            if (Ys._howls[qs]._src === ss._src || ss._src.indexOf(Ys._howls[qs]._src) >= 0) {
              as = !1;
              break
            } return vs && as && delete vs[ss._src], Ys.noAudio = !1, ss._state = "unloaded", ss._sounds = [], ss = null, null
        },
        on: function(ss, Ms, qs, Ps) {
          var as = this["_on" + ss];
          return "function" === typeof Ms && as.push(Ps ? {
            id: qs,
            jz: Ms,
            once: Ps
          } : {
            id: qs,
            jz: Ms
          }), this
        },
        off: function(ss, Ms, qs) {
          var Ps = this,
            as = Ps["_on" + ss],
            Ys = 0;
          if ("number" === typeof Ms && (qs = Ms, Ms = null), Ms || qs)
            for (Ys = 0; Ys < as.length; Ys++) {
              var bs = qs === as[Ys].id;
              if (Ms === as[Ys].jz && bs || !Ms && bs) {
                as.splice(Ys, 1);
                break
              }
            } else if (ss) Ps["_on" + ss] = [];
            else {
              var gs = Object.keys(Ps);
              for (Ys = 0; Ys < gs.length; Ys++) 0 === gs[Ys].indexOf("_on") && Array.isArray(Ps[gs[Ys]]) && (Ps[gs[Ys]] = [])
            } return Ps
        },
        once: function(ss, Ms, qs) {
          return this.on(ss, Ms, qs, 1), this
        },
        _emit: function(ss, Ms, qs) {
          for (var Ps = this, as = Ps["_on" + ss], Ys = as.length - 1; Ys >= 0; Ys--) as[Ys].id && as[Ys].id !== Ms && "load" !== ss || (setTimeout(function(ss) {
            ss.call(this, Ms, qs)
          }.bind(Ps, as[Ys].jz), 0), as[Ys].once && Ps.off(ss, as[Ys].jz, as[Ys].id));
          return Ps._loadQueue(ss), Ps
        },
        _loadQueue: function(ss) {
          var Ms = this;
          if (Ms._queue.length > 0) {
            var qs = Ms._queue[0];
            qs.event === ss && (Ms._queue.shift(), Ms._loadQueue()), ss || qs.action()
          }
          return Ms
        },
        _ended: function(ss) {
          var Ms = this,
            qs = ss._sprite;
          if (!Ms._webAudio && ss._node && !ss._node.paused && !ss._node.ended && ss._node.currentTime < ss._stop) return setTimeout(Ms._ended.bind(Ms, ss), 100), Ms;
          var Ps = !(!ss._loop && !Ms._sprite[qs][2]);
          if (Ms._emit("end", ss._id), !Ms._webAudio && Ps && Ms.stop(ss._id, !0).play(ss._id), Ms._webAudio && Ps) {
            Ms._emit("play", ss._id), ss._seek = ss._start || 0, ss._rateSeek = 0, ss._playStart = Ys.ctx.currentTime;
            var as = 1e3 * (ss._stop - ss._start) / Math.abs(ss._rate);
            Ms._endTimers[ss._id] = setTimeout(Ms._ended.bind(Ms, ss), as)
          }
          return Ms._webAudio && !Ps && (ss.JX = !0, ss._ended = !0, ss._seek = ss._start || 0, ss._rateSeek = 0, Ms._clearTimer(ss._id), Ms._cleanBuffer(ss._node), Ys._autoSuspend()), Ms._webAudio || Ps || Ms.stop(ss._id, !0), Ms
        },
        _clearTimer: function(ss) {
          var Ms = this;
          if (Ms._endTimers[ss]) {
            if ("function" !== typeof Ms._endTimers[ss]) clearTimeout(Ms._endTimers[ss]);
            else {
              var qs = Ms._soundById(ss);
              qs && qs._node && qs._node.removeEventListener("ended", Ms._endTimers[ss], !1)
            }
            delete Ms._endTimers[ss]
          }
          return Ms
        },
        _soundById: function(ss) {
          for (var Ms = this, qs = 0; qs < Ms._sounds.length; qs++)
            if (ss === Ms._sounds[qs]._id) return Ms._sounds[qs];
          return null
        },
        _inactiveSound: function() {
          var ss = this;
          ss._drain();
          for (var Ms = 0; Ms < ss._sounds.length; Ms++)
            if (ss._sounds[Ms]._ended) return ss._sounds[Ms].reset();
          return new gs(ss)
        },
        _drain: function() {
          var ss = this,
            Ms = ss._pool,
            qs = 0,
            Ps = 0;
          if (!(ss._sounds.length < Ms)) {
            for (Ps = 0; Ps < ss._sounds.length; Ps++) ss._sounds[Ps]._ended && qs++;
            for (Ps = ss._sounds.length - 1; Ps >= 0; Ps--) {
              if (qs <= Ms) return;
              ss._sounds[Ps]._ended && (ss._webAudio && ss._sounds[Ps]._node && ss._sounds[Ps]._node.disconnect(0), ss._sounds.splice(Ps, 1), qs--)
            }
          }
        },
        _getSoundIds: function(ss) {
          if ("undefined" === typeof ss) {
            for (var Ms = [], qs = 0; qs < this._sounds.length; qs++) Ms.push(this._sounds[qs]._id);
            return Ms
          }
          return [ss]
        },
        _refreshBuffer: function(ss) {
          return ss._node.bufferSource = Ys.ctx.createBufferSource(), ss._node.bufferSource.buffer = vs[this._src], ss._panner ? ss._node.bufferSource.connect(ss._panner) : ss._node.bufferSource.connect(ss._node), ss._node.bufferSource.loop = ss._loop, ss._loop && (ss._node.bufferSource.loopStart = ss._start || 0, ss._node.bufferSource.loopEnd = ss._stop || 0), ss._node.bufferSource.playbackRate.setValueAtTime(ss._rate, Ys.ctx.currentTime), this
        },
        _cleanBuffer: function(ss) {
          var Ms = Ys._navigator && Ys._navigator.vendor.indexOf("Apple") >= 0;
          if (Ys._scratchBuffer && ss.bufferSource && (ss.bufferSource.onended = null, ss.bufferSource.disconnect(0), Ms)) try {
            ss.bufferSource.buffer = Ys._scratchBuffer
          } catch (qs) {}
          return ss.bufferSource = null, this
        },
        _clearSound: function(ss) {
          /MSIE |Trident\//.test(Ys._navigator && Ys._navigator.userAgent) || (ss.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var gs = function(ss) {
        this._parent = ss, this.init()
      };
      gs.prototype = {
        init: function() {
          var ss = this,
            Ms = ss._parent;
          return ss._muted = Ms._muted, ss._loop = Ms._loop, ss._volume = Ms._volume, ss._rate = Ms._rate, ss._seek = 0, ss.JX = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Ys._counter, Ms._sounds.push(ss), ss.create(), ss
        },
        create: function() {
          var ss = this,
            Ms = ss._parent,
            qs = Ys._muted || ss._muted || ss._parent._muted ? 0 : ss._volume;
          return Ms._webAudio ? (ss._node = "undefined" === typeof Ys.ctx.createGain ? Ys.ctx.createGainNode() : Ys.ctx.createGain(), ss._node.gain.setValueAtTime(qs, Ys.ctx.currentTime), ss._node.paused = !0, ss._node.connect(Ys.masterGain)) : Ys.noAudio || (ss._node = Ys._obtainHtml5Audio(), ss._errorFn = ss._errorListener.bind(ss), ss._node.addEventListener("error", ss._errorFn, !1), ss._loadFn = ss._loadListener.bind(ss), ss._node.addEventListener(Ys._canPlayEvent, ss._loadFn, !1), ss._endFn = ss._endListener.bind(ss), ss._node.addEventListener("ended", ss._endFn, !1), ss._node.src = Ms._src, ss._node.preload = !0 === Ms._preload ? "auto" : Ms._preload, ss._node.volume = qs * Ys.volume(), ss._node.load()), ss
        },
        reset: function() {
          var ss = this,
            Ms = ss._parent;
          return ss._muted = Ms._muted, ss._loop = Ms._loop, ss._volume = Ms._volume, ss._rate = Ms._rate, ss._seek = 0, ss._rateSeek = 0, ss.JX = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Ys._counter, ss
        },
        _errorListener: function() {
          var ss = this;
          ss._parent._emit("loaderror", ss._id, ss._node.error ? ss._node.error.code : 0), ss._node.removeEventListener("error", ss._errorFn, !1)
        },
        _loadListener: function() {
          var ss = this,
            Ms = ss._parent;
          Ms._duration = Math.ceil(10 * ss._node.duration) / 10, 0 === Object.keys(Ms._sprite).length && (Ms._sprite = {
            __default: [0, 1e3 * Ms._duration]
          }), "loaded" !== Ms._state && (Ms._state = "loaded", Ms._emit("load"), Ms._loadQueue()), ss._node.removeEventListener(Ys._canPlayEvent, ss._loadFn, !1)
        },
        _endListener: function() {
          var ss = this,
            Ms = ss._parent;
          Ms._duration === 1 / 0 && (Ms._duration = Math.ceil(10 * ss._node.duration) / 10, Ms._sprite.__default[1] === 1 / 0 && (Ms._sprite.__default[1] = 1e3 * Ms._duration), Ms._ended(ss)), ss._node.removeEventListener("ended", ss._endFn, !1)
        }
      };
      var vs = {},
        Fs = function(ss) {
          var Ms = ss._src;
          if (vs[Ms]) return ss._duration = vs[Ms].duration, void ds(ss);
          if (/^data:[^;]+;base64,/.test(Ms)) {
            for (var qs = atob(Ms.split(",")[1]), Ps = new Uint8Array(qs.length), as = 0; as < qs.length; ++as) Ps[as] = qs.charCodeAt(as);
            Xs(Ps.buffer, ss)
          } else {
            var Ys = new XMLHttpRequest;
            Ys.open(ss._xhr.method, Ms, !0), Ys.withCredentials = ss._xhr.withCredentials, Ys.responseType = "arraybuffer", ss._xhr.headers && Object.keys(ss._xhr.headers).forEach((function(Ms) {
              Ys.setRequestHeader(Ms, ss._xhr.headers[Ms])
            })), Ys.onload = function() {
              var Ms = (Ys.status + "")[0];
              "0" === Ms || "2" === Ms || "3" === Ms ? Xs(Ys.response, ss) : ss._emit("loaderror", null, "Failed loading audio file with status: " + Ys.status + ".")
            }, Ys.onerror = function() {
              ss._webAudio && (ss._html5 = !0, ss._webAudio = !1, ss._sounds = [], delete vs[Ms], ss.load())
            }, zs(Ys)
          }
        },
        zs = function(ss) {
          try {
            ss.send()
          } catch (Ms) {
            ss.onerror()
          }
        },
        Xs = function(ss, Ms) {
          var qs = function() {
              Ms._emit("loaderror", null, "Decoding audio data failed.")
            },
            Ps = function(ss) {
              ss && Ms._sounds.length > 0 ? (vs[Ms._src] = ss, ds(Ms, ss)) : qs()
            };
          "undefined" !== typeof Promise && 1 === Ys.ctx.decodeAudioData.length ? Ys.ctx.decodeAudioData(ss).then(Ps).catch(qs) : Ys.ctx.decodeAudioData(ss, Ps, qs)
        },
        ds = function(ss, Ms) {
          Ms && !ss._duration && (ss._duration = Ms.duration), 0 === Object.keys(ss._sprite).length && (ss._sprite = {
            __default: [0, 1e3 * ss._duration]
          }), "loaded" !== ss._state && (ss._state = "loaded", ss._emit("load"), ss._loadQueue())
        },
        os = function() {
          if (Ys.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Ys.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Ys.ctx = new webkitAudioContext : Ys.usingWebAudio = !1
            } catch (as) {
              Ys.usingWebAudio = !1
            }
            Ys.ctx || (Ys.usingWebAudio = !1);
            var ss = /iP(hone|od|ad)/.test(Ys._navigator && Ys._navigator.platform),
              Ms = Ys._navigator && Ys._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              qs = Ms ? parseInt(Ms[1], 10) : null;
            if (ss && qs && qs < 9) {
              var Ps = /safari/.test(Ys._navigator && Ys._navigator.userAgent.toLowerCase());
              Ys._navigator && !Ps && (Ys.usingWebAudio = !1)
            }
            Ys.usingWebAudio && (Ys.masterGain = "undefined" === typeof Ys.ctx.createGain ? Ys.ctx.createGainNode() : Ys.ctx.createGain(), Ys.masterGain.gain.setValueAtTime(Ys._muted ? 0 : Ys._volume, Ys.ctx.currentTime), Ys.masterGain.connect(Ys.ctx.destination)), Ys._setup()
          }
        };
      void 0 === (Ps = function() {
        return {
          Howler: Ys,
          Howl: bs
        }
      }.apply(Ms, [])) || (ss.exports = Ps), Ms.Howler = Ys, Ms.Howl = bs, "undefined" !== typeof qs.g ? (qs.g.HowlerGlobal = as, qs.g.Howler = Ys, qs.g.Howl = bs, qs.g.Sound = gs) : "undefined" !== typeof window && (window.HowlerGlobal = as, window.Howler = Ys, window.Howl = bs, window.Sound = gs)
    }(),
    function() {
      var ss;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ss) {
        var Ms = this;
        if (!Ms.ctx || !Ms.ctx.listener) return Ms;
        for (var qs = Ms._howls.length - 1; qs >= 0; qs--) Ms._howls[qs].stereo(ss);
        return Ms
      }, HowlerGlobal.prototype.pos = function(ss, Ms, qs) {
        var Ps = this;
        return Ps.ctx && Ps.ctx.listener ? (Ms = "number" !== typeof Ms ? Ps._pos[1] : Ms, qs = "number" !== typeof qs ? Ps._pos[2] : qs, "number" !== typeof ss ? Ps._pos : (Ps._pos = [ss, Ms, qs], "undefined" !== typeof Ps.ctx.listener.positionX ? (Ps.ctx.listener.positionX.setTargetAtTime(Ps._pos[0], Howler.ctx.currentTime, .1), Ps.ctx.listener.positionY.setTargetAtTime(Ps._pos[1], Howler.ctx.currentTime, .1), Ps.ctx.listener.positionZ.setTargetAtTime(Ps._pos[2], Howler.ctx.currentTime, .1)) : Ps.ctx.listener.setPosition(Ps._pos[0], Ps._pos[1], Ps._pos[2]), Ps)) : Ps
      }, HowlerGlobal.prototype.orientation = function(ss, Ms, qs, Ps, as, Ys) {
        var bs = this;
        if (!bs.ctx || !bs.ctx.listener) return bs;
        var gs = bs._orientation;
        return Ms = "number" !== typeof Ms ? gs[1] : Ms, qs = "number" !== typeof qs ? gs[2] : qs, Ps = "number" !== typeof Ps ? gs[3] : Ps, as = "number" !== typeof as ? gs[4] : as, Ys = "number" !== typeof Ys ? gs[5] : Ys, "number" !== typeof ss ? gs : (bs._orientation = [ss, Ms, qs, Ps, as, Ys], "undefined" !== typeof bs.ctx.listener.forwardX ? (bs.ctx.listener.forwardX.setTargetAtTime(ss, Howler.ctx.currentTime, .1), bs.ctx.listener.forwardY.setTargetAtTime(Ms, Howler.ctx.currentTime, .1), bs.ctx.listener.forwardZ.setTargetAtTime(qs, Howler.ctx.currentTime, .1), bs.ctx.listener.upX.setTargetAtTime(Ps, Howler.ctx.currentTime, .1), bs.ctx.listener.upY.setTargetAtTime(as, Howler.ctx.currentTime, .1), bs.ctx.listener.upZ.setTargetAtTime(Ys, Howler.ctx.currentTime, .1)) : bs.ctx.listener.setOrientation(ss, Ms, qs, Ps, as, Ys), bs)
      }, Howl.prototype.init = (ss = Howl.prototype.init, function(Ms) {
        var qs = this;
        return qs._orientation = Ms.orientation || [1, 0, 0], qs._stereo = Ms.stereo || null, qs._pos = Ms.pos || null, qs._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Ms.coneInnerAngle ? Ms.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Ms.coneOuterAngle ? Ms.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Ms.coneOuterGain ? Ms.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Ms.distanceModel ? Ms.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Ms.maxDistance ? Ms.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Ms.panningModel ? Ms.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Ms.refDistance ? Ms.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Ms.rolloffFactor ? Ms.rolloffFactor : 1
        }, qs._onstereo = Ms.onstereo ? [{
          jz: Ms.onstereo
        }] : [], qs._onpos = Ms.onpos ? [{
          jz: Ms.onpos
        }] : [], qs._onorientation = Ms.onorientation ? [{
          jz: Ms.onorientation
        }] : [], ss.call(this, Ms)
      }), Howl.prototype.stereo = function(ss, qs) {
        var Ps = this;
        if (!Ps._webAudio) return Ps;
        if ("loaded" !== Ps._state) return Ps._queue.push({
          event: "stereo",
          action: function() {
            Ps.stereo(ss, qs)
          }
        }), Ps;
        var as = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof qs) {
          if ("number" !== typeof ss) return Ps._stereo;
          Ps._stereo = ss, Ps._pos = [ss, 0, 0]
        }
        for (var Ys = Ps._getSoundIds(qs), bs = 0; bs < Ys.length; bs++) {
          var gs = Ps._soundById(Ys[bs]);
          if (gs) {
            if ("number" !== typeof ss) return gs._stereo;
            gs._stereo = ss, gs._pos = [ss, 0, 0], gs._node && (gs._pannerAttr.panningModel = "equalpower", gs._panner && gs._panner.pan || Ms(gs, as), "spatial" === as ? "undefined" !== typeof gs._panner.positionX ? (gs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), gs._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), gs._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : gs._panner.setPosition(ss, 0, 0) : gs._panner.pan.setValueAtTime(ss, Howler.ctx.currentTime)), Ps._emit("stereo", gs._id)
          }
        }
        return Ps
      }, Howl.prototype.pos = function(ss, qs, Ps, as) {
        var Ys = this;
        if (!Ys._webAudio) return Ys;
        if ("loaded" !== Ys._state) return Ys._queue.push({
          event: "pos",
          action: function() {
            Ys.pos(ss, qs, Ps, as)
          }
        }), Ys;
        if (qs = "number" !== typeof qs ? 0 : qs, Ps = "number" !== typeof Ps ? -.5 : Ps, "undefined" === typeof as) {
          if ("number" !== typeof ss) return Ys._pos;
          Ys._pos = [ss, qs, Ps]
        }
        for (var bs = Ys._getSoundIds(as), gs = 0; gs < bs.length; gs++) {
          var vs = Ys._soundById(bs[gs]);
          if (vs) {
            if ("number" !== typeof ss) return vs._pos;
            vs._pos = [ss, qs, Ps], vs._node && (vs._panner && !vs._panner.pan || Ms(vs, "spatial"), "undefined" !== typeof vs._panner.positionX ? (vs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), vs._panner.positionY.setValueAtTime(qs, Howler.ctx.currentTime), vs._panner.positionZ.setValueAtTime(Ps, Howler.ctx.currentTime)) : vs._panner.setPosition(ss, qs, Ps)), Ys._emit("pos", vs._id)
          }
        }
        return Ys
      }, Howl.prototype.orientation = function(ss, qs, Ps, as) {
        var Ys = this;
        if (!Ys._webAudio) return Ys;
        if ("loaded" !== Ys._state) return Ys._queue.push({
          event: "orientation",
          action: function() {
            Ys.orientation(ss, qs, Ps, as)
          }
        }), Ys;
        if (qs = "number" !== typeof qs ? Ys._orientation[1] : qs, Ps = "number" !== typeof Ps ? Ys._orientation[2] : Ps, "undefined" === typeof as) {
          if ("number" !== typeof ss) return Ys._orientation;
          Ys._orientation = [ss, qs, Ps]
        }
        for (var bs = Ys._getSoundIds(as), gs = 0; gs < bs.length; gs++) {
          var vs = Ys._soundById(bs[gs]);
          if (vs) {
            if ("number" !== typeof ss) return vs._orientation;
            vs._orientation = [ss, qs, Ps], vs._node && (vs._panner || (vs._pos || (vs._pos = Ys._pos || [0, 0, -.5]), Ms(vs, "spatial")), "undefined" !== typeof vs._panner.orientationX ? (vs._panner.orientationX.setValueAtTime(ss, Howler.ctx.currentTime), vs._panner.orientationY.setValueAtTime(qs, Howler.ctx.currentTime), vs._panner.orientationZ.setValueAtTime(Ps, Howler.ctx.currentTime)) : vs._panner.setOrientation(ss, qs, Ps)), Ys._emit("orientation", vs._id)
          }
        }
        return Ys
      }, Howl.prototype.pannerAttr = function() {
        var ss, qs, Ps, as = this,
          Ys = arguments;
        if (!as._webAudio) return as;
        if (0 === Ys.length) return as._pannerAttr;
        if (1 === Ys.length) {
          if ("object" !== typeof Ys[0]) return (Ps = as._soundById(parseInt(Ys[0], 10))) ? Ps._pannerAttr : as._pannerAttr;
          ss = Ys[0], "undefined" === typeof qs && (ss.pannerAttr || (ss.pannerAttr = {
            coneInnerAngle: ss.coneInnerAngle,
            coneOuterAngle: ss.coneOuterAngle,
            coneOuterGain: ss.coneOuterGain,
            distanceModel: ss.distanceModel,
            maxDistance: ss.maxDistance,
            refDistance: ss.refDistance,
            rolloffFactor: ss.rolloffFactor,
            panningModel: ss.panningModel
          }), as._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ss.pannerAttr.coneInnerAngle ? ss.pannerAttr.coneInnerAngle : as._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ss.pannerAttr.coneOuterAngle ? ss.pannerAttr.coneOuterAngle : as._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ss.pannerAttr.coneOuterGain ? ss.pannerAttr.coneOuterGain : as._coneOuterGain,
            distanceModel: "undefined" !== typeof ss.pannerAttr.distanceModel ? ss.pannerAttr.distanceModel : as._distanceModel,
            maxDistance: "undefined" !== typeof ss.pannerAttr.maxDistance ? ss.pannerAttr.maxDistance : as._maxDistance,
            refDistance: "undefined" !== typeof ss.pannerAttr.refDistance ? ss.pannerAttr.refDistance : as._refDistance,
            rolloffFactor: "undefined" !== typeof ss.pannerAttr.rolloffFactor ? ss.pannerAttr.rolloffFactor : as._rolloffFactor,
            panningModel: "undefined" !== typeof ss.pannerAttr.panningModel ? ss.pannerAttr.panningModel : as._panningModel
          })
        } else 2 === Ys.length && (ss = Ys[0], qs = parseInt(Ys[1], 10));
        for (var bs = as._getSoundIds(qs), gs = 0; gs < bs.length; gs++)
          if (Ps = as._soundById(bs[gs])) {
            var vs = Ps._pannerAttr;
            vs = {
              coneInnerAngle: "undefined" !== typeof ss.coneInnerAngle ? ss.coneInnerAngle : vs.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ss.coneOuterAngle ? ss.coneOuterAngle : vs.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ss.coneOuterGain ? ss.coneOuterGain : vs.coneOuterGain,
              distanceModel: "undefined" !== typeof ss.distanceModel ? ss.distanceModel : vs.distanceModel,
              maxDistance: "undefined" !== typeof ss.maxDistance ? ss.maxDistance : vs.maxDistance,
              refDistance: "undefined" !== typeof ss.refDistance ? ss.refDistance : vs.refDistance,
              rolloffFactor: "undefined" !== typeof ss.rolloffFactor ? ss.rolloffFactor : vs.rolloffFactor,
              panningModel: "undefined" !== typeof ss.panningModel ? ss.panningModel : vs.panningModel
            };
            var Fs = Ps._panner;
            Fs ? (Fs.coneInnerAngle = vs.coneInnerAngle, Fs.coneOuterAngle = vs.coneOuterAngle, Fs.coneOuterGain = vs.coneOuterGain, Fs.distanceModel = vs.distanceModel, Fs.maxDistance = vs.maxDistance, Fs.refDistance = vs.refDistance, Fs.rolloffFactor = vs.rolloffFactor, Fs.panningModel = vs.panningModel) : (Ps._pos || (Ps._pos = as._pos || [0, 0, -.5]), Ms(Ps, "spatial"))
          } return as
      }, Sound.prototype.init = function(ss) {
        return function() {
          var Ms = this,
            qs = Ms._parent;
          Ms._orientation = qs._orientation, Ms._stereo = qs._stereo, Ms._pos = qs._pos, Ms._pannerAttr = qs._pannerAttr, ss.call(this), Ms._stereo ? qs.stereo(Ms._stereo) : Ms._pos && qs.pos(Ms._pos[0], Ms._pos[1], Ms._pos[2], Ms._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ss) {
        return function() {
          var Ms = this,
            qs = Ms._parent;
          return Ms._orientation = qs._orientation, Ms._stereo = qs._stereo, Ms._pos = qs._pos, Ms._pannerAttr = qs._pannerAttr, Ms._stereo ? qs.stereo(Ms._stereo) : Ms._pos ? qs.pos(Ms._pos[0], Ms._pos[1], Ms._pos[2], Ms._id) : Ms._panner && (Ms._panner.disconnect(0), Ms._panner = void 0, qs._refreshBuffer(Ms)), ss.call(this)
        }
      }(Sound.prototype.reset);
      var Ms = function(ss, Ms) {
        "spatial" === (Ms = Ms || "spatial") ? (ss._panner = Howler.ctx.createPanner(), ss._panner.coneInnerAngle = ss._pannerAttr.coneInnerAngle, ss._panner.coneOuterAngle = ss._pannerAttr.coneOuterAngle, ss._panner.coneOuterGain = ss._pannerAttr.coneOuterGain, ss._panner.distanceModel = ss._pannerAttr.distanceModel, ss._panner.maxDistance = ss._pannerAttr.maxDistance, ss._panner.refDistance = ss._pannerAttr.refDistance, ss._panner.rolloffFactor = ss._pannerAttr.rolloffFactor, ss._panner.panningModel = ss._pannerAttr.panningModel, "undefined" !== typeof ss._panner.positionX ? (ss._panner.positionX.setValueAtTime(ss._pos[0], Howler.ctx.currentTime), ss._panner.positionY.setValueAtTime(ss._pos[1], Howler.ctx.currentTime), ss._panner.positionZ.setValueAtTime(ss._pos[2], Howler.ctx.currentTime)) : ss._panner.setPosition(ss._pos[0], ss._pos[1], ss._pos[2]), "undefined" !== typeof ss._panner.orientationX ? (ss._panner.orientationX.setValueAtTime(ss._orientation[0], Howler.ctx.currentTime), ss._panner.orientationY.setValueAtTime(ss._orientation[1], Howler.ctx.currentTime), ss._panner.orientationZ.setValueAtTime(ss._orientation[2], Howler.ctx.currentTime)) : ss._panner.setOrientation(ss._orientation[0], ss._orientation[1], ss._orientation[2])) : (ss._panner = Howler.ctx.createStereoPanner(), ss._panner.pan.setValueAtTime(ss._stereo, Howler.ctx.currentTime)), ss._panner.connect(ss._node), ss.JX || ss._parent.pause(ss._id, !0).play(ss._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);