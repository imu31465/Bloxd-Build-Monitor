/*! For license information please see d74n7s.123.81e591d1.chunk.js.LICENSE.txt */
export const id = 123;
export const ids = [123];
export const modules = {
  6674: (ss, ds, xs) => {
    var fs;
    ! function() {
      var Bs = function() {
        this.init()
      };
      Bs.prototype = {
        init: function() {
          var ss = this || Gs;
          return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ss.masterGain = null, ss.noAudio = !1, ss.usingWebAudio = !0, ss.autoSuspend = !0, ss.ctx = null, ss.autoUnlock = !0, ss._setup(), ss
        },
        volume: function(ss) {
          var ds = this || Gs;
          if (ss = parseFloat(ss), ds.ctx || ws(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
            if (ds._volume = ss, ds._muted) return ds;
            ds.usingWebAudio && ds.masterGain.gain.setValueAtTime(ss, Gs.ctx.currentTime);
            for (var xs = 0; xs < ds._howls.length; xs++)
              if (!ds._howls[xs]._webAudio)
                for (var fs = ds._howls[xs]._getSoundIds(), Bs = 0; Bs < fs.length; Bs++) {
                  var Ys = ds._howls[xs]._soundById(fs[Bs]);
                  Ys && Ys._node && (Ys._node.volume = Ys._volume * ss)
                }
            return ds
          }
          return ds._volume
        },
        mute: function(ss) {
          var ds = this || Gs;
          ds.ctx || ws(), ds._muted = ss, ds.usingWebAudio && ds.masterGain.gain.setValueAtTime(ss ? 0 : ds._volume, Gs.ctx.currentTime);
          for (var xs = 0; xs < ds._howls.length; xs++)
            if (!ds._howls[xs]._webAudio)
              for (var fs = ds._howls[xs]._getSoundIds(), Bs = 0; Bs < fs.length; Bs++) {
                var Ys = ds._howls[xs]._soundById(fs[Bs]);
                Ys && Ys._node && (Ys._node.muted = !!ss || Ys._muted)
              }
          return ds
        },
        stop: function() {
          for (var ss = this || Gs, ds = 0; ds < ss._howls.length; ds++) ss._howls[ds].stop();
          return ss
        },
        unload: function() {
          for (var ss = this || Gs, ds = ss._howls.length - 1; ds >= 0; ds--) ss._howls[ds].unload();
          return ss.usingWebAudio && ss.ctx && "undefined" !== typeof ss.ctx.close && (ss.ctx.close(), ss.ctx = null, ws()), ss
        },
        codecs: function(ss) {
          return (this || Gs)._codecs[ss.replace(/^x-/, "")]
        },
        _setup: function() {
          var ss = this || Gs;
          if (ss.state = ss.ctx && ss.ctx.state || "suspended", ss._autoSuspend(), !ss.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ss._canPlayEvent = "canplay")
            } catch (ds) {
              ss.noAudio = !0
            } else ss.noAudio = !0;
          try {
            (new Audio).muted && (ss.noAudio = !0)
          } catch (ds) {}
          return ss.noAudio || ss._setupCodecs(), ss
        },
        _setupCodecs: function() {
          var ss = this || Gs,
            ds = null;
          try {
            ds = "undefined" !== typeof Audio ? new Audio : null
          } catch (qs) {
            return ss
          }
          if (!ds || "function" !== typeof ds.canPlayType) return ss;
          var xs = ds.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            fs = ss._navigator ? ss._navigator.userAgent : "",
            Bs = fs.match(/OPR\/([0-6].)/g),
            Ys = Bs && parseInt(Bs[0].split("/")[1], 10) < 33,
            Xs = -1 !== fs.indexOf("Safari") && -1 === fs.indexOf("Chrome"),
            rs = fs.match(/Version\/(.*?) /),
            Es = Xs && rs && parseInt(rs[1], 10) < 15;
          return ss._codecs = {
            mp3: !(Ys || !xs && !ds.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!xs,
            opus: !!ds.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!ds.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!ds.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(ds.canPlayType('audio/wav; codecs="1"') || ds.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!ds.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!ds.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(ds.canPlayType("audio/x-m4a;") || ds.canPlayType("audio/m4a;") || ds.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(ds.canPlayType("audio/x-m4b;") || ds.canPlayType("audio/m4b;") || ds.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(ds.canPlayType("audio/x-mp4;") || ds.canPlayType("audio/mp4;") || ds.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Es || !ds.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Es || !ds.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!ds.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(ds.canPlayType("audio/x-flac;") || ds.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ss
        },
        _unlockAudio: function() {
          var ss = this || Gs;
          if (!ss._audioUnlocked && ss.ctx) {
            ss._audioUnlocked = !1, ss.autoUnlock = !1, ss._mobileUnloaded || 44100 === ss.ctx.sampleRate || (ss._mobileUnloaded = !0, ss.unload()), ss._scratchBuffer = ss.ctx.createBuffer(1, 1, 22050);
            var ds = function(xs) {
              for (; ss._html5AudioPool.length < ss.html5PoolSize;) try {
                var fs = new Audio;
                fs._unlocked = !0, ss._releaseHtml5Audio(fs)
              } catch (xs) {
                ss.noAudio = !0;
                break
              }
              for (var Bs = 0; Bs < ss._howls.length; Bs++)
                if (!ss._howls[Bs]._webAudio)
                  for (var Gs = ss._howls[Bs]._getSoundIds(), Ys = 0; Ys < Gs.length; Ys++) {
                    var Xs = ss._howls[Bs]._soundById(Gs[Ys]);
                    Xs && Xs._node && !Xs._node._unlocked && (Xs._node._unlocked = !0, Xs._node.load())
                  }
              ss._autoResume();
              var rs = ss.ctx.createBufferSource();
              rs.buffer = ss._scratchBuffer, rs.connect(ss.ctx.destination), "undefined" === typeof rs.start ? rs.noteOn(0) : rs.start(0), "function" === typeof ss.ctx.resume && ss.ctx.resume(), rs.onended = function() {
                rs.disconnect(0), ss._audioUnlocked = !0, document.removeEventListener("touchstart", ds, !0), document.removeEventListener("touchend", ds, !0), document.removeEventListener("click", ds, !0), document.removeEventListener("keydown", ds, !0);
                for (var xs = 0; xs < ss._howls.length; xs++) ss._howls[xs]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", ds, !0), document.addEventListener("touchend", ds, !0), document.addEventListener("click", ds, !0), document.addEventListener("keydown", ds, !0), ss
          }
        },
        _obtainHtml5Audio: function() {
          var ss = this || Gs;
          if (ss._html5AudioPool.length) return ss._html5AudioPool.pop();
          var ds = (new Audio).play();
          return ds && "undefined" !== typeof Promise && (ds instanceof Promise || "function" === typeof ds.then) && ds.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ss) {
          var ds = this || Gs;
          return ss._unlocked && ds._html5AudioPool.push(ss), ds
        },
        _autoSuspend: function() {
          var ss = this;
          if (ss.autoSuspend && ss.ctx && "undefined" !== typeof ss.ctx.suspend && Gs.usingWebAudio) {
            for (var ds = 0; ds < ss._howls.length; ds++)
              if (ss._howls[ds]._webAudio)
                for (var xs = 0; xs < ss._howls[ds]._sounds.length; xs++)
                  if (!ss._howls[ds]._sounds[xs].AE) return ss;
            return ss._suspendTimer && clearTimeout(ss._suspendTimer), ss._suspendTimer = setTimeout((function() {
              if (ss.autoSuspend) {
                ss._suspendTimer = null, ss.state = "suspending";
                var ds = function() {
                  ss.state = "suspended", ss._resumeAfterSuspend && (delete ss._resumeAfterSuspend, ss._autoResume())
                };
                ss.ctx.suspend().then(ds, ds)
              }
            }), 3e4), ss
          }
        },
        _autoResume: function() {
          var ss = this;
          if (ss.ctx && "undefined" !== typeof ss.ctx.resume && Gs.usingWebAudio) return "running" === ss.state && "interrupted" !== ss.ctx.state && ss._suspendTimer ? (clearTimeout(ss._suspendTimer), ss._suspendTimer = null) : "suspended" === ss.state || "running" === ss.state && "interrupted" === ss.ctx.state ? (ss.ctx.resume().then((function() {
            ss.state = "running";
            for (var ds = 0; ds < ss._howls.length; ds++) ss._howls[ds]._emit("resume")
          })), ss._suspendTimer && (clearTimeout(ss._suspendTimer), ss._suspendTimer = null)) : "suspending" === ss.state && (ss._resumeAfterSuspend = !0), ss
        }
      };
      var Gs = new Bs,
        Ys = function(ss) {
          ss.src && 0 !== ss.src.length ? this.init(ss) : console.error("An array of source files must be passed with any new Howl.")
        };
      Ys.prototype = {
        init: function(ss) {
          var ds = this;
          return Gs.ctx || ws(), ds._autoplay = ss.autoplay || !1, ds._format = "string" !== typeof ss.format ? ss.format : [ss.format], ds._html5 = ss.html5 || !1, ds._muted = ss.mute || !1, ds._loop = ss.loop || !1, ds._pool = ss.pool || 5, ds._preload = "boolean" !== typeof ss.preload && "metadata" !== ss.preload || ss.preload, ds._rate = ss.rate || 1, ds._sprite = ss.sprite || {}, ds._src = "string" !== typeof ss.src ? ss.src : [ss.src], ds._volume = void 0 !== ss.volume ? ss.volume : 1, ds._xhr = {
            method: ss.xhr && ss.xhr.method ? ss.xhr.method : "GET",
            headers: ss.xhr && ss.xhr.headers ? ss.xhr.headers : null,
            withCredentials: !(!ss.xhr || !ss.xhr.withCredentials) && ss.xhr.withCredentials
          }, ds._duration = 0, ds._state = "unloaded", ds._sounds = [], ds._endTimers = {}, ds._queue = [], ds._playLock = !1, ds._onend = ss.onend ? [{
            FE: ss.onend
          }] : [], ds._onfade = ss.onfade ? [{
            FE: ss.onfade
          }] : [], ds._onload = ss.onload ? [{
            FE: ss.onload
          }] : [], ds._onloaderror = ss.onloaderror ? [{
            FE: ss.onloaderror
          }] : [], ds._onplayerror = ss.onplayerror ? [{
            FE: ss.onplayerror
          }] : [], ds._onpause = ss.onpause ? [{
            FE: ss.onpause
          }] : [], ds._onplay = ss.onplay ? [{
            FE: ss.onplay
          }] : [], ds._onstop = ss.onstop ? [{
            FE: ss.onstop
          }] : [], ds._onmute = ss.onmute ? [{
            FE: ss.onmute
          }] : [], ds._onvolume = ss.onvolume ? [{
            FE: ss.onvolume
          }] : [], ds._onrate = ss.onrate ? [{
            FE: ss.onrate
          }] : [], ds._onseek = ss.onseek ? [{
            FE: ss.onseek
          }] : [], ds._onunlock = ss.onunlock ? [{
            FE: ss.onunlock
          }] : [], ds._onresume = [], ds._webAudio = Gs.usingWebAudio && !ds._html5, "undefined" !== typeof Gs.ctx && Gs.ctx && Gs.autoUnlock && Gs._unlockAudio(), Gs._howls.push(ds), ds._autoplay && ds._queue.push({
            event: "play",
            action: function() {
              ds.play()
            }
          }), ds._preload && "none" !== ds._preload && ds.load(), ds
        },
        load: function() {
          var ss = this,
            ds = null;
          if (Gs.noAudio) ss._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ss._src && (ss._src = [ss._src]);
            for (var xs = 0; xs < ss._src.length; xs++) {
              var fs, Bs;
              if (ss._format && ss._format[xs]) fs = ss._format[xs];
              else {
                if ("string" !== typeof(Bs = ss._src[xs])) {
                  ss._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(fs = /^data:audio\/([^;,]+);/i.exec(Bs)) || (fs = /\.([^.]+)$/.exec(Bs.split("?", 1)[0])), fs && (fs = fs[1].toLowerCase())
              }
              if (fs || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), fs && Gs.codecs(fs)) {
                ds = ss._src[xs];
                break
              }
            }
            if (ds) return ss._src = ds, ss._state = "loading", "https:" === window.location.protocol && "http:" === ds.slice(0, 5) && (ss._html5 = !0, ss._webAudio = !1), new Xs(ss), ss._webAudio && Es(ss), ss;
            ss._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ss, ds) {
          var xs = this,
            fs = null;
          if ("number" === typeof ss) fs = ss, ss = null;
          else {
            if ("string" === typeof ss && "loaded" === xs._state && !xs._sprite[ss]) return null;
            if ("undefined" === typeof ss && (ss = "__default", !xs._playLock)) {
              for (var Bs = 0, Ys = 0; Ys < xs._sounds.length; Ys++) xs._sounds[Ys].AE && !xs._sounds[Ys]._ended && (Bs++, fs = xs._sounds[Ys]._id);
              1 === Bs ? ss = null : fs = null
            }
          }
          var Xs = fs ? xs._soundById(fs) : xs._inactiveSound();
          if (!Xs) return null;
          if (fs && !ss && (ss = Xs._sprite || "__default"), "loaded" !== xs._state) {
            Xs._sprite = ss, Xs._ended = !1;
            var rs = Xs._id;
            return xs._queue.push({
              event: "play",
              action: function() {
                xs.play(rs)
              }
            }), rs
          }
          if (fs && !Xs.AE) return ds || xs._loadQueue("play"), Xs._id;
          xs._webAudio && Gs._autoResume();
          var Es = Math.max(0, Xs._seek > 0 ? Xs._seek : xs._sprite[ss][0] / 1e3),
            qs = Math.max(0, (xs._sprite[ss][0] + xs._sprite[ss][1]) / 1e3 - Es),
            Ns = 1e3 * qs / Math.abs(Xs._rate),
            Ks = xs._sprite[ss][0] / 1e3,
            ws = (xs._sprite[ss][0] + xs._sprite[ss][1]) / 1e3;
          Xs._sprite = ss, Xs._ended = !1;
          var Ls = function() {
            Xs.AE = !1, Xs._seek = Es, Xs._start = Ks, Xs._stop = ws, Xs._loop = !(!Xs._loop && !xs._sprite[ss][2])
          };
          if (!(Es >= ws)) {
            var Vs = Xs._node;
            if (xs._webAudio) {
              var Fs = function() {
                xs._playLock = !1, Ls(), xs._refreshBuffer(Xs);
                var ss = Xs._muted || xs._muted ? 0 : Xs._volume;
                Vs.gain.setValueAtTime(ss, Gs.ctx.currentTime), Xs._playStart = Gs.ctx.currentTime, "undefined" === typeof Vs.bufferSource.start ? Xs._loop ? Vs.bufferSource.noteGrainOn(0, Es, 86400) : Vs.bufferSource.noteGrainOn(0, Es, qs) : Xs._loop ? Vs.bufferSource.start(0, Es, 86400) : Vs.bufferSource.start(0, Es, qs), Ns !== 1 / 0 && (xs._endTimers[Xs._id] = setTimeout(xs._ended.bind(xs, Xs), Ns)), ds || setTimeout((function() {
                  xs._emit("play", Xs._id), xs._loadQueue()
                }), 0)
              };
              "running" === Gs.state && "interrupted" !== Gs.ctx.state ? Fs() : (xs._playLock = !0, xs.once("resume", Fs), xs._clearTimer(Xs._id))
            } else {
              var is = function() {
                Vs.currentTime = Es, Vs.muted = Xs._muted || xs._muted || Gs._muted || Vs.muted, Vs.volume = Xs._volume * Gs.volume(), Vs.playbackRate = Xs._rate;
                try {
                  var fs = Vs.play();
                  if (fs && "undefined" !== typeof Promise && (fs instanceof Promise || "function" === typeof fs.then) ? (xs._playLock = !0, Ls(), fs.then((function() {
                      xs._playLock = !1, Vs._unlocked = !0, ds ? xs._loadQueue() : xs._emit("play", Xs._id)
                    })).catch((function() {
                      xs._playLock = !1, xs._emit("playerror", Xs._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Xs._ended = !0, Xs.AE = !0
                    }))) : ds || (xs._playLock = !1, Ls(), xs._emit("play", Xs._id)), Vs.playbackRate = Xs._rate, Vs.paused) return void xs._emit("playerror", Xs._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ss || Xs._loop ? xs._endTimers[Xs._id] = setTimeout(xs._ended.bind(xs, Xs), Ns) : (xs._endTimers[Xs._id] = function() {
                    xs._ended(Xs), Vs.removeEventListener("ended", xs._endTimers[Xs._id], !1)
                  }, Vs.addEventListener("ended", xs._endTimers[Xs._id], !1))
                } catch (Bs) {
                  xs._emit("playerror", Xs._id, Bs)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Vs.src && (Vs.src = xs._src, Vs.load());
              var Os = window && window.ejecta || !Vs.readyState && Gs._navigator.isCocoonJS;
              if (Vs.readyState >= 3 || Os) is();
              else {
                xs._playLock = !0, xs._state = "loading";
                var ps = function() {
                  xs._state = "loaded", is(), Vs.removeEventListener(Gs._canPlayEvent, ps, !1)
                };
                Vs.addEventListener(Gs._canPlayEvent, ps, !1), xs._clearTimer(Xs._id)
              }
            }
            return Xs._id
          }
          xs._ended(Xs)
        },
        pause: function(ss) {
          var ds = this;
          if ("loaded" !== ds._state || ds._playLock) return ds._queue.push({
            event: "pause",
            action: function() {
              ds.pause(ss)
            }
          }), ds;
          for (var xs = ds._getSoundIds(ss), fs = 0; fs < xs.length; fs++) {
            ds._clearTimer(xs[fs]);
            var Bs = ds._soundById(xs[fs]);
            if (Bs && !Bs.AE && (Bs._seek = ds.seek(xs[fs]), Bs._rateSeek = 0, Bs.AE = !0, ds._stopFade(xs[fs]), Bs._node))
              if (ds._webAudio) {
                if (!Bs._node.bufferSource) continue;
                "undefined" === typeof Bs._node.bufferSource.stop ? Bs._node.bufferSource.noteOff(0) : Bs._node.bufferSource.stop(0), ds._cleanBuffer(Bs._node)
              } else isNaN(Bs._node.duration) && Bs._node.duration !== 1 / 0 || Bs._node.pause();
            arguments[1] || ds._emit("pause", Bs ? Bs._id : null)
          }
          return ds
        },
        stop: function(ss, ds) {
          var xs = this;
          if ("loaded" !== xs._state || xs._playLock) return xs._queue.push({
            event: "stop",
            action: function() {
              xs.stop(ss)
            }
          }), xs;
          for (var fs = xs._getSoundIds(ss), Bs = 0; Bs < fs.length; Bs++) {
            xs._clearTimer(fs[Bs]);
            var Gs = xs._soundById(fs[Bs]);
            Gs && (Gs._seek = Gs._start || 0, Gs._rateSeek = 0, Gs.AE = !0, Gs._ended = !0, xs._stopFade(fs[Bs]), Gs._node && (xs._webAudio ? Gs._node.bufferSource && ("undefined" === typeof Gs._node.bufferSource.stop ? Gs._node.bufferSource.noteOff(0) : Gs._node.bufferSource.stop(0), xs._cleanBuffer(Gs._node)) : isNaN(Gs._node.duration) && Gs._node.duration !== 1 / 0 || (Gs._node.currentTime = Gs._start || 0, Gs._node.pause(), Gs._node.duration === 1 / 0 && xs._clearSound(Gs._node))), ds || xs._emit("stop", Gs._id))
          }
          return xs
        },
        mute: function(ss, ds) {
          var xs = this;
          if ("loaded" !== xs._state || xs._playLock) return xs._queue.push({
            event: "mute",
            action: function() {
              xs.mute(ss, ds)
            }
          }), xs;
          if ("undefined" === typeof ds) {
            if ("boolean" !== typeof ss) return xs._muted;
            xs._muted = ss
          }
          for (var fs = xs._getSoundIds(ds), Bs = 0; Bs < fs.length; Bs++) {
            var Ys = xs._soundById(fs[Bs]);
            Ys && (Ys._muted = ss, Ys._interval && xs._stopFade(Ys._id), xs._webAudio && Ys._node ? Ys._node.gain.setValueAtTime(ss ? 0 : Ys._volume, Gs.ctx.currentTime) : Ys._node && (Ys._node.muted = !!Gs._muted || ss), xs._emit("mute", Ys._id))
          }
          return xs
        },
        volume: function() {
          var ss, ds, xs, fs = this,
            Bs = arguments;
          if (0 === Bs.length) return fs._volume;
          if (1 === Bs.length || 2 === Bs.length && "undefined" === typeof Bs[1] ? fs._getSoundIds().indexOf(Bs[0]) >= 0 ? ds = parseInt(Bs[0], 10) : ss = parseFloat(Bs[0]) : Bs.length >= 2 && (ss = parseFloat(Bs[0]), ds = parseInt(Bs[1], 10)), !("undefined" !== typeof ss && ss >= 0 && ss <= 1)) return (xs = ds ? fs._soundById(ds) : fs._sounds[0]) ? xs._volume : 0;
          if ("loaded" !== fs._state || fs._playLock) return fs._queue.push({
            event: "volume",
            action: function() {
              fs.volume.apply(fs, Bs)
            }
          }), fs;
          "undefined" === typeof ds && (fs._volume = ss), ds = fs._getSoundIds(ds);
          for (var Ys = 0; Ys < ds.length; Ys++)(xs = fs._soundById(ds[Ys])) && (xs._volume = ss, Bs[2] || fs._stopFade(ds[Ys]), fs._webAudio && xs._node && !xs._muted ? xs._node.gain.setValueAtTime(ss, Gs.ctx.currentTime) : xs._node && !xs._muted && (xs._node.volume = ss * Gs.volume()), fs._emit("volume", xs._id));
          return fs
        },
        fade: function(ss, ds, xs, fs) {
          var Bs = this;
          if ("loaded" !== Bs._state || Bs._playLock) return Bs._queue.push({
            event: "fade",
            action: function() {
              Bs.fade(ss, ds, xs, fs)
            }
          }), Bs;
          ss = Math.min(Math.max(0, parseFloat(ss)), 1), ds = Math.min(Math.max(0, parseFloat(ds)), 1), xs = parseFloat(xs), Bs.volume(ss, fs);
          for (var Ys = Bs._getSoundIds(fs), Xs = 0; Xs < Ys.length; Xs++) {
            var rs = Bs._soundById(Ys[Xs]);
            if (rs) {
              if (fs || Bs._stopFade(Ys[Xs]), Bs._webAudio && !rs._muted) {
                var Es = Gs.ctx.currentTime,
                  qs = Es + xs / 1e3;
                rs._volume = ss, rs._node.gain.setValueAtTime(ss, Es), rs._node.gain.linearRampToValueAtTime(ds, qs)
              }
              Bs._startFadeInterval(rs, ss, ds, xs, Ys[Xs], "undefined" === typeof fs)
            }
          }
          return Bs
        },
        _startFadeInterval: function(ss, ds, xs, fs, Bs, Gs) {
          var Ys = this,
            Xs = ds,
            rs = xs - ds,
            Es = Math.abs(rs / .01),
            qs = Math.max(4, Es > 0 ? fs / Es : fs),
            Ns = Date.now();
          ss._fadeTo = xs, ss._interval = setInterval((function() {
            var Bs = (Date.now() - Ns) / fs;
            Ns = Date.now(), Xs += rs * Bs, Xs = Math.round(100 * Xs) / 100, Xs = rs < 0 ? Math.max(xs, Xs) : Math.min(xs, Xs), Ys._webAudio ? ss._volume = Xs : Ys.volume(Xs, ss._id, !0), Gs && (Ys._volume = Xs), (xs < ds && Xs <= xs || xs > ds && Xs >= xs) && (clearInterval(ss._interval), ss._interval = null, ss._fadeTo = null, Ys.volume(xs, ss._id), Ys._emit("fade", ss._id))
          }), qs)
        },
        _stopFade: function(ss) {
          var ds = this,
            xs = ds._soundById(ss);
          return xs && xs._interval && (ds._webAudio && xs._node.gain.cancelScheduledValues(Gs.ctx.currentTime), clearInterval(xs._interval), xs._interval = null, ds.volume(xs._fadeTo, ss), xs._fadeTo = null, ds._emit("fade", ss)), ds
        },
        loop: function() {
          var ss, ds, xs, fs = this,
            Bs = arguments;
          if (0 === Bs.length) return fs._loop;
          if (1 === Bs.length) {
            if ("boolean" !== typeof Bs[0]) return !!(xs = fs._soundById(parseInt(Bs[0], 10))) && xs._loop;
            ss = Bs[0], fs._loop = ss
          } else 2 === Bs.length && (ss = Bs[0], ds = parseInt(Bs[1], 10));
          for (var Gs = fs._getSoundIds(ds), Ys = 0; Ys < Gs.length; Ys++)(xs = fs._soundById(Gs[Ys])) && (xs._loop = ss, fs._webAudio && xs._node && xs._node.bufferSource && (xs._node.bufferSource.loop = ss, ss && (xs._node.bufferSource.loopStart = xs._start || 0, xs._node.bufferSource.loopEnd = xs._stop, fs.playing(Gs[Ys]) && (fs.pause(Gs[Ys], !0), fs.play(Gs[Ys], !0)))));
          return fs
        },
        rate: function() {
          var ss, ds, xs, fs = this,
            Bs = arguments;
          if (0 === Bs.length) ds = fs._sounds[0]._id;
          else if (1 === Bs.length) {
            fs._getSoundIds().indexOf(Bs[0]) >= 0 ? ds = parseInt(Bs[0], 10) : ss = parseFloat(Bs[0])
          } else 2 === Bs.length && (ss = parseFloat(Bs[0]), ds = parseInt(Bs[1], 10));
          if ("number" !== typeof ss) return (xs = fs._soundById(ds)) ? xs._rate : fs._rate;
          if ("loaded" !== fs._state || fs._playLock) return fs._queue.push({
            event: "rate",
            action: function() {
              fs.rate.apply(fs, Bs)
            }
          }), fs;
          "undefined" === typeof ds && (fs._rate = ss), ds = fs._getSoundIds(ds);
          for (var Ys = 0; Ys < ds.length; Ys++)
            if (xs = fs._soundById(ds[Ys])) {
              fs.playing(ds[Ys]) && (xs._rateSeek = fs.seek(ds[Ys]), xs._playStart = fs._webAudio ? Gs.ctx.currentTime : xs._playStart), xs._rate = ss, fs._webAudio && xs._node && xs._node.bufferSource ? xs._node.bufferSource.playbackRate.setValueAtTime(ss, Gs.ctx.currentTime) : xs._node && (xs._node.playbackRate = ss);
              var Xs = fs.seek(ds[Ys]),
                rs = 1e3 * ((fs._sprite[xs._sprite][0] + fs._sprite[xs._sprite][1]) / 1e3 - Xs) / Math.abs(xs._rate);
              !fs._endTimers[ds[Ys]] && xs.AE || (fs._clearTimer(ds[Ys]), fs._endTimers[ds[Ys]] = setTimeout(fs._ended.bind(fs, xs), rs)), fs._emit("rate", xs._id)
            } return fs
        },
        seek: function() {
          var ss, ds, xs = this,
            fs = arguments;
          if (0 === fs.length) xs._sounds.length && (ds = xs._sounds[0]._id);
          else if (1 === fs.length) {
            xs._getSoundIds().indexOf(fs[0]) >= 0 ? ds = parseInt(fs[0], 10) : xs._sounds.length && (ds = xs._sounds[0]._id, ss = parseFloat(fs[0]))
          } else 2 === fs.length && (ss = parseFloat(fs[0]), ds = parseInt(fs[1], 10));
          if ("undefined" === typeof ds) return 0;
          if ("number" === typeof ss && ("loaded" !== xs._state || xs._playLock)) return xs._queue.push({
            event: "seek",
            action: function() {
              xs.seek.apply(xs, fs)
            }
          }), xs;
          var Bs = xs._soundById(ds);
          if (Bs) {
            if (!("number" === typeof ss && ss >= 0)) {
              if (xs._webAudio) {
                var Ys = xs.playing(ds) ? Gs.ctx.currentTime - Bs._playStart : 0,
                  Xs = Bs._rateSeek ? Bs._rateSeek - Bs._seek : 0;
                return Bs._seek + (Xs + Ys * Math.abs(Bs._rate))
              }
              return Bs._node.currentTime
            }
            var rs = xs.playing(ds);
            rs && xs.pause(ds, !0), Bs._seek = ss, Bs._ended = !1, xs._clearTimer(ds), xs._webAudio || !Bs._node || isNaN(Bs._node.duration) || (Bs._node.currentTime = ss);
            var Es = function() {
              rs && xs.play(ds, !0), xs._emit("seek", ds)
            };
            if (rs && !xs._webAudio) {
              var qs = function() {
                xs._playLock ? setTimeout(qs, 0) : Es()
              };
              setTimeout(qs, 0)
            } else Es()
          }
          return xs
        },
        playing: function(ss) {
          var ds = this;
          if ("number" === typeof ss) {
            var xs = ds._soundById(ss);
            return !!xs && !xs.AE
          }
          for (var fs = 0; fs < ds._sounds.length; fs++)
            if (!ds._sounds[fs].AE) return !0;
          return !1
        },
        duration: function(ss) {
          var ds = this,
            xs = ds._duration,
            fs = ds._soundById(ss);
          return fs && (xs = ds._sprite[fs._sprite][1] / 1e3), xs
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ss = this, ds = ss._sounds, xs = 0; xs < ds.length; xs++) ds[xs].AE || ss.stop(ds[xs]._id), ss._webAudio || (ss._clearSound(ds[xs]._node), ds[xs]._node.removeEventListener("error", ds[xs]._errorFn, !1), ds[xs]._node.removeEventListener(Gs._canPlayEvent, ds[xs]._loadFn, !1), ds[xs]._node.removeEventListener("ended", ds[xs]._endFn, !1), Gs._releaseHtml5Audio(ds[xs]._node)), delete ds[xs]._node, ss._clearTimer(ds[xs]._id);
          var fs = Gs._howls.indexOf(ss);
          fs >= 0 && Gs._howls.splice(fs, 1);
          var Bs = !0;
          for (xs = 0; xs < Gs._howls.length; xs++)
            if (Gs._howls[xs]._src === ss._src || ss._src.indexOf(Gs._howls[xs]._src) >= 0) {
              Bs = !1;
              break
            } return rs && Bs && delete rs[ss._src], Gs.noAudio = !1, ss._state = "unloaded", ss._sounds = [], ss = null, null
        },
        on: function(ss, ds, xs, fs) {
          var Bs = this["_on" + ss];
          return "function" === typeof ds && Bs.push(fs ? {
            id: xs,
            FE: ds,
            once: fs
          } : {
            id: xs,
            FE: ds
          }), this
        },
        off: function(ss, ds, xs) {
          var fs = this,
            Bs = fs["_on" + ss],
            Gs = 0;
          if ("number" === typeof ds && (xs = ds, ds = null), ds || xs)
            for (Gs = 0; Gs < Bs.length; Gs++) {
              var Ys = xs === Bs[Gs].id;
              if (ds === Bs[Gs].FE && Ys || !ds && Ys) {
                Bs.splice(Gs, 1);
                break
              }
            } else if (ss) fs["_on" + ss] = [];
            else {
              var Xs = Object.keys(fs);
              for (Gs = 0; Gs < Xs.length; Gs++) 0 === Xs[Gs].indexOf("_on") && Array.isArray(fs[Xs[Gs]]) && (fs[Xs[Gs]] = [])
            } return fs
        },
        once: function(ss, ds, xs) {
          return this.on(ss, ds, xs, 1), this
        },
        _emit: function(ss, ds, xs) {
          for (var fs = this, Bs = fs["_on" + ss], Gs = Bs.length - 1; Gs >= 0; Gs--) Bs[Gs].id && Bs[Gs].id !== ds && "load" !== ss || (setTimeout(function(ss) {
            ss.call(this, ds, xs)
          }.bind(fs, Bs[Gs].FE), 0), Bs[Gs].once && fs.off(ss, Bs[Gs].FE, Bs[Gs].id));
          return fs._loadQueue(ss), fs
        },
        _loadQueue: function(ss) {
          var ds = this;
          if (ds._queue.length > 0) {
            var xs = ds._queue[0];
            xs.event === ss && (ds._queue.shift(), ds._loadQueue()), ss || xs.action()
          }
          return ds
        },
        _ended: function(ss) {
          var ds = this,
            xs = ss._sprite;
          if (!ds._webAudio && ss._node && !ss._node.paused && !ss._node.ended && ss._node.currentTime < ss._stop) return setTimeout(ds._ended.bind(ds, ss), 100), ds;
          var fs = !(!ss._loop && !ds._sprite[xs][2]);
          if (ds._emit("end", ss._id), !ds._webAudio && fs && ds.stop(ss._id, !0).play(ss._id), ds._webAudio && fs) {
            ds._emit("play", ss._id), ss._seek = ss._start || 0, ss._rateSeek = 0, ss._playStart = Gs.ctx.currentTime;
            var Bs = 1e3 * (ss._stop - ss._start) / Math.abs(ss._rate);
            ds._endTimers[ss._id] = setTimeout(ds._ended.bind(ds, ss), Bs)
          }
          return ds._webAudio && !fs && (ss.AE = !0, ss._ended = !0, ss._seek = ss._start || 0, ss._rateSeek = 0, ds._clearTimer(ss._id), ds._cleanBuffer(ss._node), Gs._autoSuspend()), ds._webAudio || fs || ds.stop(ss._id, !0), ds
        },
        _clearTimer: function(ss) {
          var ds = this;
          if (ds._endTimers[ss]) {
            if ("function" !== typeof ds._endTimers[ss]) clearTimeout(ds._endTimers[ss]);
            else {
              var xs = ds._soundById(ss);
              xs && xs._node && xs._node.removeEventListener("ended", ds._endTimers[ss], !1)
            }
            delete ds._endTimers[ss]
          }
          return ds
        },
        _soundById: function(ss) {
          for (var ds = this, xs = 0; xs < ds._sounds.length; xs++)
            if (ss === ds._sounds[xs]._id) return ds._sounds[xs];
          return null
        },
        _inactiveSound: function() {
          var ss = this;
          ss._drain();
          for (var ds = 0; ds < ss._sounds.length; ds++)
            if (ss._sounds[ds]._ended) return ss._sounds[ds].reset();
          return new Xs(ss)
        },
        _drain: function() {
          var ss = this,
            ds = ss._pool,
            xs = 0,
            fs = 0;
          if (!(ss._sounds.length < ds)) {
            for (fs = 0; fs < ss._sounds.length; fs++) ss._sounds[fs]._ended && xs++;
            for (fs = ss._sounds.length - 1; fs >= 0; fs--) {
              if (xs <= ds) return;
              ss._sounds[fs]._ended && (ss._webAudio && ss._sounds[fs]._node && ss._sounds[fs]._node.disconnect(0), ss._sounds.splice(fs, 1), xs--)
            }
          }
        },
        _getSoundIds: function(ss) {
          if ("undefined" === typeof ss) {
            for (var ds = [], xs = 0; xs < this._sounds.length; xs++) ds.push(this._sounds[xs]._id);
            return ds
          }
          return [ss]
        },
        _refreshBuffer: function(ss) {
          return ss._node.bufferSource = Gs.ctx.createBufferSource(), ss._node.bufferSource.buffer = rs[this._src], ss._panner ? ss._node.bufferSource.connect(ss._panner) : ss._node.bufferSource.connect(ss._node), ss._node.bufferSource.loop = ss._loop, ss._loop && (ss._node.bufferSource.loopStart = ss._start || 0, ss._node.bufferSource.loopEnd = ss._stop || 0), ss._node.bufferSource.playbackRate.setValueAtTime(ss._rate, Gs.ctx.currentTime), this
        },
        _cleanBuffer: function(ss) {
          var ds = Gs._navigator && Gs._navigator.vendor.indexOf("Apple") >= 0;
          if (Gs._scratchBuffer && ss.bufferSource && (ss.bufferSource.onended = null, ss.bufferSource.disconnect(0), ds)) try {
            ss.bufferSource.buffer = Gs._scratchBuffer
          } catch (xs) {}
          return ss.bufferSource = null, this
        },
        _clearSound: function(ss) {
          /MSIE |Trident\//.test(Gs._navigator && Gs._navigator.userAgent) || (ss.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Xs = function(ss) {
        this._parent = ss, this.init()
      };
      Xs.prototype = {
        init: function() {
          var ss = this,
            ds = ss._parent;
          return ss._muted = ds._muted, ss._loop = ds._loop, ss._volume = ds._volume, ss._rate = ds._rate, ss._seek = 0, ss.AE = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Gs._counter, ds._sounds.push(ss), ss.create(), ss
        },
        create: function() {
          var ss = this,
            ds = ss._parent,
            xs = Gs._muted || ss._muted || ss._parent._muted ? 0 : ss._volume;
          return ds._webAudio ? (ss._node = "undefined" === typeof Gs.ctx.createGain ? Gs.ctx.createGainNode() : Gs.ctx.createGain(), ss._node.gain.setValueAtTime(xs, Gs.ctx.currentTime), ss._node.paused = !0, ss._node.connect(Gs.masterGain)) : Gs.noAudio || (ss._node = Gs._obtainHtml5Audio(), ss._errorFn = ss._errorListener.bind(ss), ss._node.addEventListener("error", ss._errorFn, !1), ss._loadFn = ss._loadListener.bind(ss), ss._node.addEventListener(Gs._canPlayEvent, ss._loadFn, !1), ss._endFn = ss._endListener.bind(ss), ss._node.addEventListener("ended", ss._endFn, !1), ss._node.src = ds._src, ss._node.preload = !0 === ds._preload ? "auto" : ds._preload, ss._node.volume = xs * Gs.volume(), ss._node.load()), ss
        },
        reset: function() {
          var ss = this,
            ds = ss._parent;
          return ss._muted = ds._muted, ss._loop = ds._loop, ss._volume = ds._volume, ss._rate = ds._rate, ss._seek = 0, ss._rateSeek = 0, ss.AE = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Gs._counter, ss
        },
        _errorListener: function() {
          var ss = this;
          ss._parent._emit("loaderror", ss._id, ss._node.error ? ss._node.error.code : 0), ss._node.removeEventListener("error", ss._errorFn, !1)
        },
        _loadListener: function() {
          var ss = this,
            ds = ss._parent;
          ds._duration = Math.ceil(10 * ss._node.duration) / 10, 0 === Object.keys(ds._sprite).length && (ds._sprite = {
            __default: [0, 1e3 * ds._duration]
          }), "loaded" !== ds._state && (ds._state = "loaded", ds._emit("load"), ds._loadQueue()), ss._node.removeEventListener(Gs._canPlayEvent, ss._loadFn, !1)
        },
        _endListener: function() {
          var ss = this,
            ds = ss._parent;
          ds._duration === 1 / 0 && (ds._duration = Math.ceil(10 * ss._node.duration) / 10, ds._sprite.__default[1] === 1 / 0 && (ds._sprite.__default[1] = 1e3 * ds._duration), ds._ended(ss)), ss._node.removeEventListener("ended", ss._endFn, !1)
        }
      };
      var rs = {},
        Es = function(ss) {
          var ds = ss._src;
          if (rs[ds]) return ss._duration = rs[ds].duration, void Ks(ss);
          if (/^data:[^;]+;base64,/.test(ds)) {
            for (var xs = atob(ds.split(",")[1]), fs = new Uint8Array(xs.length), Bs = 0; Bs < xs.length; ++Bs) fs[Bs] = xs.charCodeAt(Bs);
            Ns(fs.buffer, ss)
          } else {
            var Gs = new XMLHttpRequest;
            Gs.open(ss._xhr.method, ds, !0), Gs.withCredentials = ss._xhr.withCredentials, Gs.responseType = "arraybuffer", ss._xhr.headers && Object.keys(ss._xhr.headers).forEach((function(ds) {
              Gs.setRequestHeader(ds, ss._xhr.headers[ds])
            })), Gs.onload = function() {
              var ds = (Gs.status + "")[0];
              "0" === ds || "2" === ds || "3" === ds ? Ns(Gs.response, ss) : ss._emit("loaderror", null, "Failed loading audio file with status: " + Gs.status + ".")
            }, Gs.onerror = function() {
              ss._webAudio && (ss._html5 = !0, ss._webAudio = !1, ss._sounds = [], delete rs[ds], ss.load())
            }, qs(Gs)
          }
        },
        qs = function(ss) {
          try {
            ss.send()
          } catch (ds) {
            ss.onerror()
          }
        },
        Ns = function(ss, ds) {
          var xs = function() {
              ds._emit("loaderror", null, "Decoding audio data failed.")
            },
            fs = function(ss) {
              ss && ds._sounds.length > 0 ? (rs[ds._src] = ss, Ks(ds, ss)) : xs()
            };
          "undefined" !== typeof Promise && 1 === Gs.ctx.decodeAudioData.length ? Gs.ctx.decodeAudioData(ss).then(fs).catch(xs) : Gs.ctx.decodeAudioData(ss, fs, xs)
        },
        Ks = function(ss, ds) {
          ds && !ss._duration && (ss._duration = ds.duration), 0 === Object.keys(ss._sprite).length && (ss._sprite = {
            __default: [0, 1e3 * ss._duration]
          }), "loaded" !== ss._state && (ss._state = "loaded", ss._emit("load"), ss._loadQueue())
        },
        ws = function() {
          if (Gs.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Gs.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Gs.ctx = new webkitAudioContext : Gs.usingWebAudio = !1
            } catch (Bs) {
              Gs.usingWebAudio = !1
            }
            Gs.ctx || (Gs.usingWebAudio = !1);
            var ss = /iP(hone|od|ad)/.test(Gs._navigator && Gs._navigator.platform),
              ds = Gs._navigator && Gs._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              xs = ds ? parseInt(ds[1], 10) : null;
            if (ss && xs && xs < 9) {
              var fs = /safari/.test(Gs._navigator && Gs._navigator.userAgent.toLowerCase());
              Gs._navigator && !fs && (Gs.usingWebAudio = !1)
            }
            Gs.usingWebAudio && (Gs.masterGain = "undefined" === typeof Gs.ctx.createGain ? Gs.ctx.createGainNode() : Gs.ctx.createGain(), Gs.masterGain.gain.setValueAtTime(Gs._muted ? 0 : Gs._volume, Gs.ctx.currentTime), Gs.masterGain.connect(Gs.ctx.destination)), Gs._setup()
          }
        };
      void 0 === (fs = function() {
        return {
          Howler: Gs,
          Howl: Ys
        }
      }.apply(ds, [])) || (ss.exports = fs), ds.Howler = Gs, ds.Howl = Ys, "undefined" !== typeof xs.g ? (xs.g.HowlerGlobal = Bs, xs.g.Howler = Gs, xs.g.Howl = Ys, xs.g.Sound = Xs) : "undefined" !== typeof window && (window.HowlerGlobal = Bs, window.Howler = Gs, window.Howl = Ys, window.Sound = Xs)
    }(),
    function() {
      var ss;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ss) {
        var ds = this;
        if (!ds.ctx || !ds.ctx.listener) return ds;
        for (var xs = ds._howls.length - 1; xs >= 0; xs--) ds._howls[xs].stereo(ss);
        return ds
      }, HowlerGlobal.prototype.pos = function(ss, ds, xs) {
        var fs = this;
        return fs.ctx && fs.ctx.listener ? (ds = "number" !== typeof ds ? fs._pos[1] : ds, xs = "number" !== typeof xs ? fs._pos[2] : xs, "number" !== typeof ss ? fs._pos : (fs._pos = [ss, ds, xs], "undefined" !== typeof fs.ctx.listener.positionX ? (fs.ctx.listener.positionX.setTargetAtTime(fs._pos[0], Howler.ctx.currentTime, .1), fs.ctx.listener.positionY.setTargetAtTime(fs._pos[1], Howler.ctx.currentTime, .1), fs.ctx.listener.positionZ.setTargetAtTime(fs._pos[2], Howler.ctx.currentTime, .1)) : fs.ctx.listener.setPosition(fs._pos[0], fs._pos[1], fs._pos[2]), fs)) : fs
      }, HowlerGlobal.prototype.orientation = function(ss, ds, xs, fs, Bs, Gs) {
        var Ys = this;
        if (!Ys.ctx || !Ys.ctx.listener) return Ys;
        var Xs = Ys._orientation;
        return ds = "number" !== typeof ds ? Xs[1] : ds, xs = "number" !== typeof xs ? Xs[2] : xs, fs = "number" !== typeof fs ? Xs[3] : fs, Bs = "number" !== typeof Bs ? Xs[4] : Bs, Gs = "number" !== typeof Gs ? Xs[5] : Gs, "number" !== typeof ss ? Xs : (Ys._orientation = [ss, ds, xs, fs, Bs, Gs], "undefined" !== typeof Ys.ctx.listener.forwardX ? (Ys.ctx.listener.forwardX.setTargetAtTime(ss, Howler.ctx.currentTime, .1), Ys.ctx.listener.forwardY.setTargetAtTime(ds, Howler.ctx.currentTime, .1), Ys.ctx.listener.forwardZ.setTargetAtTime(xs, Howler.ctx.currentTime, .1), Ys.ctx.listener.upX.setTargetAtTime(fs, Howler.ctx.currentTime, .1), Ys.ctx.listener.upY.setTargetAtTime(Bs, Howler.ctx.currentTime, .1), Ys.ctx.listener.upZ.setTargetAtTime(Gs, Howler.ctx.currentTime, .1)) : Ys.ctx.listener.setOrientation(ss, ds, xs, fs, Bs, Gs), Ys)
      }, Howl.prototype.init = (ss = Howl.prototype.init, function(ds) {
        var xs = this;
        return xs._orientation = ds.orientation || [1, 0, 0], xs._stereo = ds.stereo || null, xs._pos = ds.pos || null, xs._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof ds.coneInnerAngle ? ds.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof ds.coneOuterAngle ? ds.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof ds.coneOuterGain ? ds.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof ds.distanceModel ? ds.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof ds.maxDistance ? ds.maxDistance : 1e4,
          panningModel: "undefined" !== typeof ds.panningModel ? ds.panningModel : "HRTF",
          refDistance: "undefined" !== typeof ds.refDistance ? ds.refDistance : 1,
          rolloffFactor: "undefined" !== typeof ds.rolloffFactor ? ds.rolloffFactor : 1
        }, xs._onstereo = ds.onstereo ? [{
          FE: ds.onstereo
        }] : [], xs._onpos = ds.onpos ? [{
          FE: ds.onpos
        }] : [], xs._onorientation = ds.onorientation ? [{
          FE: ds.onorientation
        }] : [], ss.call(this, ds)
      }), Howl.prototype.stereo = function(ss, xs) {
        var fs = this;
        if (!fs._webAudio) return fs;
        if ("loaded" !== fs._state) return fs._queue.push({
          event: "stereo",
          action: function() {
            fs.stereo(ss, xs)
          }
        }), fs;
        var Bs = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof xs) {
          if ("number" !== typeof ss) return fs._stereo;
          fs._stereo = ss, fs._pos = [ss, 0, 0]
        }
        for (var Gs = fs._getSoundIds(xs), Ys = 0; Ys < Gs.length; Ys++) {
          var Xs = fs._soundById(Gs[Ys]);
          if (Xs) {
            if ("number" !== typeof ss) return Xs._stereo;
            Xs._stereo = ss, Xs._pos = [ss, 0, 0], Xs._node && (Xs._pannerAttr.panningModel = "equalpower", Xs._panner && Xs._panner.pan || ds(Xs, Bs), "spatial" === Bs ? "undefined" !== typeof Xs._panner.positionX ? (Xs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), Xs._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Xs._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Xs._panner.setPosition(ss, 0, 0) : Xs._panner.pan.setValueAtTime(ss, Howler.ctx.currentTime)), fs._emit("stereo", Xs._id)
          }
        }
        return fs
      }, Howl.prototype.pos = function(ss, xs, fs, Bs) {
        var Gs = this;
        if (!Gs._webAudio) return Gs;
        if ("loaded" !== Gs._state) return Gs._queue.push({
          event: "pos",
          action: function() {
            Gs.pos(ss, xs, fs, Bs)
          }
        }), Gs;
        if (xs = "number" !== typeof xs ? 0 : xs, fs = "number" !== typeof fs ? -.5 : fs, "undefined" === typeof Bs) {
          if ("number" !== typeof ss) return Gs._pos;
          Gs._pos = [ss, xs, fs]
        }
        for (var Ys = Gs._getSoundIds(Bs), Xs = 0; Xs < Ys.length; Xs++) {
          var rs = Gs._soundById(Ys[Xs]);
          if (rs) {
            if ("number" !== typeof ss) return rs._pos;
            rs._pos = [ss, xs, fs], rs._node && (rs._panner && !rs._panner.pan || ds(rs, "spatial"), "undefined" !== typeof rs._panner.positionX ? (rs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), rs._panner.positionY.setValueAtTime(xs, Howler.ctx.currentTime), rs._panner.positionZ.setValueAtTime(fs, Howler.ctx.currentTime)) : rs._panner.setPosition(ss, xs, fs)), Gs._emit("pos", rs._id)
          }
        }
        return Gs
      }, Howl.prototype.orientation = function(ss, xs, fs, Bs) {
        var Gs = this;
        if (!Gs._webAudio) return Gs;
        if ("loaded" !== Gs._state) return Gs._queue.push({
          event: "orientation",
          action: function() {
            Gs.orientation(ss, xs, fs, Bs)
          }
        }), Gs;
        if (xs = "number" !== typeof xs ? Gs._orientation[1] : xs, fs = "number" !== typeof fs ? Gs._orientation[2] : fs, "undefined" === typeof Bs) {
          if ("number" !== typeof ss) return Gs._orientation;
          Gs._orientation = [ss, xs, fs]
        }
        for (var Ys = Gs._getSoundIds(Bs), Xs = 0; Xs < Ys.length; Xs++) {
          var rs = Gs._soundById(Ys[Xs]);
          if (rs) {
            if ("number" !== typeof ss) return rs._orientation;
            rs._orientation = [ss, xs, fs], rs._node && (rs._panner || (rs._pos || (rs._pos = Gs._pos || [0, 0, -.5]), ds(rs, "spatial")), "undefined" !== typeof rs._panner.orientationX ? (rs._panner.orientationX.setValueAtTime(ss, Howler.ctx.currentTime), rs._panner.orientationY.setValueAtTime(xs, Howler.ctx.currentTime), rs._panner.orientationZ.setValueAtTime(fs, Howler.ctx.currentTime)) : rs._panner.setOrientation(ss, xs, fs)), Gs._emit("orientation", rs._id)
          }
        }
        return Gs
      }, Howl.prototype.pannerAttr = function() {
        var ss, xs, fs, Bs = this,
          Gs = arguments;
        if (!Bs._webAudio) return Bs;
        if (0 === Gs.length) return Bs._pannerAttr;
        if (1 === Gs.length) {
          if ("object" !== typeof Gs[0]) return (fs = Bs._soundById(parseInt(Gs[0], 10))) ? fs._pannerAttr : Bs._pannerAttr;
          ss = Gs[0], "undefined" === typeof xs && (ss.pannerAttr || (ss.pannerAttr = {
            coneInnerAngle: ss.coneInnerAngle,
            coneOuterAngle: ss.coneOuterAngle,
            coneOuterGain: ss.coneOuterGain,
            distanceModel: ss.distanceModel,
            maxDistance: ss.maxDistance,
            refDistance: ss.refDistance,
            rolloffFactor: ss.rolloffFactor,
            panningModel: ss.panningModel
          }), Bs._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ss.pannerAttr.coneInnerAngle ? ss.pannerAttr.coneInnerAngle : Bs._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ss.pannerAttr.coneOuterAngle ? ss.pannerAttr.coneOuterAngle : Bs._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ss.pannerAttr.coneOuterGain ? ss.pannerAttr.coneOuterGain : Bs._coneOuterGain,
            distanceModel: "undefined" !== typeof ss.pannerAttr.distanceModel ? ss.pannerAttr.distanceModel : Bs._distanceModel,
            maxDistance: "undefined" !== typeof ss.pannerAttr.maxDistance ? ss.pannerAttr.maxDistance : Bs._maxDistance,
            refDistance: "undefined" !== typeof ss.pannerAttr.refDistance ? ss.pannerAttr.refDistance : Bs._refDistance,
            rolloffFactor: "undefined" !== typeof ss.pannerAttr.rolloffFactor ? ss.pannerAttr.rolloffFactor : Bs._rolloffFactor,
            panningModel: "undefined" !== typeof ss.pannerAttr.panningModel ? ss.pannerAttr.panningModel : Bs._panningModel
          })
        } else 2 === Gs.length && (ss = Gs[0], xs = parseInt(Gs[1], 10));
        for (var Ys = Bs._getSoundIds(xs), Xs = 0; Xs < Ys.length; Xs++)
          if (fs = Bs._soundById(Ys[Xs])) {
            var rs = fs._pannerAttr;
            rs = {
              coneInnerAngle: "undefined" !== typeof ss.coneInnerAngle ? ss.coneInnerAngle : rs.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ss.coneOuterAngle ? ss.coneOuterAngle : rs.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ss.coneOuterGain ? ss.coneOuterGain : rs.coneOuterGain,
              distanceModel: "undefined" !== typeof ss.distanceModel ? ss.distanceModel : rs.distanceModel,
              maxDistance: "undefined" !== typeof ss.maxDistance ? ss.maxDistance : rs.maxDistance,
              refDistance: "undefined" !== typeof ss.refDistance ? ss.refDistance : rs.refDistance,
              rolloffFactor: "undefined" !== typeof ss.rolloffFactor ? ss.rolloffFactor : rs.rolloffFactor,
              panningModel: "undefined" !== typeof ss.panningModel ? ss.panningModel : rs.panningModel
            };
            var Es = fs._panner;
            Es ? (Es.coneInnerAngle = rs.coneInnerAngle, Es.coneOuterAngle = rs.coneOuterAngle, Es.coneOuterGain = rs.coneOuterGain, Es.distanceModel = rs.distanceModel, Es.maxDistance = rs.maxDistance, Es.refDistance = rs.refDistance, Es.rolloffFactor = rs.rolloffFactor, Es.panningModel = rs.panningModel) : (fs._pos || (fs._pos = Bs._pos || [0, 0, -.5]), ds(fs, "spatial"))
          } return Bs
      }, Sound.prototype.init = function(ss) {
        return function() {
          var ds = this,
            xs = ds._parent;
          ds._orientation = xs._orientation, ds._stereo = xs._stereo, ds._pos = xs._pos, ds._pannerAttr = xs._pannerAttr, ss.call(this), ds._stereo ? xs.stereo(ds._stereo) : ds._pos && xs.pos(ds._pos[0], ds._pos[1], ds._pos[2], ds._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ss) {
        return function() {
          var ds = this,
            xs = ds._parent;
          return ds._orientation = xs._orientation, ds._stereo = xs._stereo, ds._pos = xs._pos, ds._pannerAttr = xs._pannerAttr, ds._stereo ? xs.stereo(ds._stereo) : ds._pos ? xs.pos(ds._pos[0], ds._pos[1], ds._pos[2], ds._id) : ds._panner && (ds._panner.disconnect(0), ds._panner = void 0, xs._refreshBuffer(ds)), ss.call(this)
        }
      }(Sound.prototype.reset);
      var ds = function(ss, ds) {
        "spatial" === (ds = ds || "spatial") ? (ss._panner = Howler.ctx.createPanner(), ss._panner.coneInnerAngle = ss._pannerAttr.coneInnerAngle, ss._panner.coneOuterAngle = ss._pannerAttr.coneOuterAngle, ss._panner.coneOuterGain = ss._pannerAttr.coneOuterGain, ss._panner.distanceModel = ss._pannerAttr.distanceModel, ss._panner.maxDistance = ss._pannerAttr.maxDistance, ss._panner.refDistance = ss._pannerAttr.refDistance, ss._panner.rolloffFactor = ss._pannerAttr.rolloffFactor, ss._panner.panningModel = ss._pannerAttr.panningModel, "undefined" !== typeof ss._panner.positionX ? (ss._panner.positionX.setValueAtTime(ss._pos[0], Howler.ctx.currentTime), ss._panner.positionY.setValueAtTime(ss._pos[1], Howler.ctx.currentTime), ss._panner.positionZ.setValueAtTime(ss._pos[2], Howler.ctx.currentTime)) : ss._panner.setPosition(ss._pos[0], ss._pos[1], ss._pos[2]), "undefined" !== typeof ss._panner.orientationX ? (ss._panner.orientationX.setValueAtTime(ss._orientation[0], Howler.ctx.currentTime), ss._panner.orientationY.setValueAtTime(ss._orientation[1], Howler.ctx.currentTime), ss._panner.orientationZ.setValueAtTime(ss._orientation[2], Howler.ctx.currentTime)) : ss._panner.setOrientation(ss._orientation[0], ss._orientation[1], ss._orientation[2])) : (ss._panner = Howler.ctx.createStereoPanner(), ss._panner.pan.setValueAtTime(ss._stereo, Howler.ctx.currentTime)), ss._panner.connect(ss._node), ss.AE || ss._parent.pause(ss._id, !0).play(ss._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);