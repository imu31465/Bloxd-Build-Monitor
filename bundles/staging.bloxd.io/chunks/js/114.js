/*! For license information please see qj933q.114.8261fd8f.chunk.js.LICENSE.txt */
export const id = 114;
export const ids = [114];
export const modules = {
  5996: (ss, Qs, fs) => {
    var Ts;
    ! function() {
      var ws = function() {
        this.init()
      };
      ws.prototype = {
        init: function() {
          var ss = this || Ds;
          return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ss.masterGain = null, ss.noAudio = !1, ss.usingWebAudio = !0, ss.autoSuspend = !0, ss.ctx = null, ss.autoUnlock = !0, ss._setup(), ss
        },
        volume: function(ss) {
          var Qs = this || Ds;
          if (ss = parseFloat(ss), Qs.ctx || Bs(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
            if (Qs._volume = ss, Qs._muted) return Qs;
            Qs.usingWebAudio && Qs.masterGain.gain.setValueAtTime(ss, Ds.ctx.currentTime);
            for (var fs = 0; fs < Qs._howls.length; fs++)
              if (!Qs._howls[fs]._webAudio)
                for (var Ts = Qs._howls[fs]._getSoundIds(), ws = 0; ws < Ts.length; ws++) {
                  var Ks = Qs._howls[fs]._soundById(Ts[ws]);
                  Ks && Ks._node && (Ks._node.volume = Ks._volume * ss)
                }
            return Qs
          }
          return Qs._volume
        },
        mute: function(ss) {
          var Qs = this || Ds;
          Qs.ctx || Bs(), Qs._muted = ss, Qs.usingWebAudio && Qs.masterGain.gain.setValueAtTime(ss ? 0 : Qs._volume, Ds.ctx.currentTime);
          for (var fs = 0; fs < Qs._howls.length; fs++)
            if (!Qs._howls[fs]._webAudio)
              for (var Ts = Qs._howls[fs]._getSoundIds(), ws = 0; ws < Ts.length; ws++) {
                var Ks = Qs._howls[fs]._soundById(Ts[ws]);
                Ks && Ks._node && (Ks._node.muted = !!ss || Ks._muted)
              }
          return Qs
        },
        stop: function() {
          for (var ss = this || Ds, Qs = 0; Qs < ss._howls.length; Qs++) ss._howls[Qs].stop();
          return ss
        },
        unload: function() {
          for (var ss = this || Ds, Qs = ss._howls.length - 1; Qs >= 0; Qs--) ss._howls[Qs].unload();
          return ss.usingWebAudio && ss.ctx && "undefined" !== typeof ss.ctx.close && (ss.ctx.close(), ss.ctx = null, Bs()), ss
        },
        codecs: function(ss) {
          return (this || Ds)._codecs[ss.replace(/^x-/, "")]
        },
        _setup: function() {
          var ss = this || Ds;
          if (ss.state = ss.ctx && ss.ctx.state || "suspended", ss._autoSuspend(), !ss.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ss._canPlayEvent = "canplay")
            } catch (Qs) {
              ss.noAudio = !0
            } else ss.noAudio = !0;
          try {
            (new Audio).muted && (ss.noAudio = !0)
          } catch (Qs) {}
          return ss.noAudio || ss._setupCodecs(), ss
        },
        _setupCodecs: function() {
          var ss = this || Ds,
            Qs = null;
          try {
            Qs = "undefined" !== typeof Audio ? new Audio : null
          } catch (Us) {
            return ss
          }
          if (!Qs || "function" !== typeof Qs.canPlayType) return ss;
          var fs = Qs.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Ts = ss._navigator ? ss._navigator.userAgent : "",
            ws = Ts.match(/OPR\/([0-6].)/g),
            Ks = ws && parseInt(ws[0].split("/")[1], 10) < 33,
            ls = -1 !== Ts.indexOf("Safari") && -1 === Ts.indexOf("Chrome"),
            Fs = Ts.match(/Version\/(.*?) /),
            vs = ls && Fs && parseInt(Fs[1], 10) < 15;
          return ss._codecs = {
            mp3: !(Ks || !fs && !Qs.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!fs,
            opus: !!Qs.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Qs.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Qs.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Qs.canPlayType('audio/wav; codecs="1"') || Qs.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Qs.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Qs.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Qs.canPlayType("audio/x-m4a;") || Qs.canPlayType("audio/m4a;") || Qs.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Qs.canPlayType("audio/x-m4b;") || Qs.canPlayType("audio/m4b;") || Qs.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Qs.canPlayType("audio/x-mp4;") || Qs.canPlayType("audio/mp4;") || Qs.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(vs || !Qs.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(vs || !Qs.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Qs.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Qs.canPlayType("audio/x-flac;") || Qs.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ss
        },
        _unlockAudio: function() {
          var ss = this || Ds;
          if (!ss._audioUnlocked && ss.ctx) {
            ss._audioUnlocked = !1, ss.autoUnlock = !1, ss._mobileUnloaded || 44100 === ss.ctx.sampleRate || (ss._mobileUnloaded = !0, ss.unload()), ss._scratchBuffer = ss.ctx.createBuffer(1, 1, 22050);
            var Qs = function(fs) {
              for (; ss._html5AudioPool.length < ss.html5PoolSize;) try {
                var Ts = new Audio;
                Ts._unlocked = !0, ss._releaseHtml5Audio(Ts)
              } catch (fs) {
                ss.noAudio = !0;
                break
              }
              for (var ws = 0; ws < ss._howls.length; ws++)
                if (!ss._howls[ws]._webAudio)
                  for (var Ds = ss._howls[ws]._getSoundIds(), Ks = 0; Ks < Ds.length; Ks++) {
                    var ls = ss._howls[ws]._soundById(Ds[Ks]);
                    ls && ls._node && !ls._node._unlocked && (ls._node._unlocked = !0, ls._node.load())
                  }
              ss._autoResume();
              var Fs = ss.ctx.createBufferSource();
              Fs.buffer = ss._scratchBuffer, Fs.connect(ss.ctx.destination), "undefined" === typeof Fs.start ? Fs.noteOn(0) : Fs.start(0), "function" === typeof ss.ctx.resume && ss.ctx.resume(), Fs.onended = function() {
                Fs.disconnect(0), ss._audioUnlocked = !0, document.removeEventListener("touchstart", Qs, !0), document.removeEventListener("touchend", Qs, !0), document.removeEventListener("click", Qs, !0), document.removeEventListener("keydown", Qs, !0);
                for (var fs = 0; fs < ss._howls.length; fs++) ss._howls[fs]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Qs, !0), document.addEventListener("touchend", Qs, !0), document.addEventListener("click", Qs, !0), document.addEventListener("keydown", Qs, !0), ss
          }
        },
        _obtainHtml5Audio: function() {
          var ss = this || Ds;
          if (ss._html5AudioPool.length) return ss._html5AudioPool.pop();
          var Qs = (new Audio).play();
          return Qs && "undefined" !== typeof Promise && (Qs instanceof Promise || "function" === typeof Qs.then) && Qs.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ss) {
          var Qs = this || Ds;
          return ss._unlocked && Qs._html5AudioPool.push(ss), Qs
        },
        _autoSuspend: function() {
          var ss = this;
          if (ss.autoSuspend && ss.ctx && "undefined" !== typeof ss.ctx.suspend && Ds.usingWebAudio) {
            for (var Qs = 0; Qs < ss._howls.length; Qs++)
              if (ss._howls[Qs]._webAudio)
                for (var fs = 0; fs < ss._howls[Qs]._sounds.length; fs++)
                  if (!ss._howls[Qs]._sounds[fs].CH) return ss;
            return ss._suspendTimer && clearTimeout(ss._suspendTimer), ss._suspendTimer = setTimeout((function() {
              if (ss.autoSuspend) {
                ss._suspendTimer = null, ss.state = "suspending";
                var Qs = function() {
                  ss.state = "suspended", ss._resumeAfterSuspend && (delete ss._resumeAfterSuspend, ss._autoResume())
                };
                ss.ctx.suspend().then(Qs, Qs)
              }
            }), 3e4), ss
          }
        },
        _autoResume: function() {
          var ss = this;
          if (ss.ctx && "undefined" !== typeof ss.ctx.resume && Ds.usingWebAudio) return "running" === ss.state && "interrupted" !== ss.ctx.state && ss._suspendTimer ? (clearTimeout(ss._suspendTimer), ss._suspendTimer = null) : "suspended" === ss.state || "running" === ss.state && "interrupted" === ss.ctx.state ? (ss.ctx.resume().then((function() {
            ss.state = "running";
            for (var Qs = 0; Qs < ss._howls.length; Qs++) ss._howls[Qs]._emit("resume")
          })), ss._suspendTimer && (clearTimeout(ss._suspendTimer), ss._suspendTimer = null)) : "suspending" === ss.state && (ss._resumeAfterSuspend = !0), ss
        }
      };
      var Ds = new ws,
        Ks = function(ss) {
          ss.src && 0 !== ss.src.length ? this.init(ss) : console.error("An array of source files must be passed with any new Howl.")
        };
      Ks.prototype = {
        init: function(ss) {
          var Qs = this;
          return Ds.ctx || Bs(), Qs._autoplay = ss.autoplay || !1, Qs._format = "string" !== typeof ss.format ? ss.format : [ss.format], Qs._html5 = ss.html5 || !1, Qs._muted = ss.mute || !1, Qs._loop = ss.loop || !1, Qs._pool = ss.pool || 5, Qs._preload = "boolean" !== typeof ss.preload && "metadata" !== ss.preload || ss.preload, Qs._rate = ss.rate || 1, Qs._sprite = ss.sprite || {}, Qs._src = "string" !== typeof ss.src ? ss.src : [ss.src], Qs._volume = void 0 !== ss.volume ? ss.volume : 1, Qs._xhr = {
            method: ss.xhr && ss.xhr.method ? ss.xhr.method : "GET",
            headers: ss.xhr && ss.xhr.headers ? ss.xhr.headers : null,
            withCredentials: !(!ss.xhr || !ss.xhr.withCredentials) && ss.xhr.withCredentials
          }, Qs._duration = 0, Qs._state = "unloaded", Qs._sounds = [], Qs._endTimers = {}, Qs._queue = [], Qs._playLock = !1, Qs._onend = ss.onend ? [{
            DH: ss.onend
          }] : [], Qs._onfade = ss.onfade ? [{
            DH: ss.onfade
          }] : [], Qs._onload = ss.onload ? [{
            DH: ss.onload
          }] : [], Qs._onloaderror = ss.onloaderror ? [{
            DH: ss.onloaderror
          }] : [], Qs._onplayerror = ss.onplayerror ? [{
            DH: ss.onplayerror
          }] : [], Qs._onpause = ss.onpause ? [{
            DH: ss.onpause
          }] : [], Qs._onplay = ss.onplay ? [{
            DH: ss.onplay
          }] : [], Qs._onstop = ss.onstop ? [{
            DH: ss.onstop
          }] : [], Qs._onmute = ss.onmute ? [{
            DH: ss.onmute
          }] : [], Qs._onvolume = ss.onvolume ? [{
            DH: ss.onvolume
          }] : [], Qs._onrate = ss.onrate ? [{
            DH: ss.onrate
          }] : [], Qs._onseek = ss.onseek ? [{
            DH: ss.onseek
          }] : [], Qs._onunlock = ss.onunlock ? [{
            DH: ss.onunlock
          }] : [], Qs._onresume = [], Qs._webAudio = Ds.usingWebAudio && !Qs._html5, "undefined" !== typeof Ds.ctx && Ds.ctx && Ds.autoUnlock && Ds._unlockAudio(), Ds._howls.push(Qs), Qs._autoplay && Qs._queue.push({
            event: "play",
            action: function() {
              Qs.play()
            }
          }), Qs._preload && "none" !== Qs._preload && Qs.load(), Qs
        },
        load: function() {
          var ss = this,
            Qs = null;
          if (Ds.noAudio) ss._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ss._src && (ss._src = [ss._src]);
            for (var fs = 0; fs < ss._src.length; fs++) {
              var Ts, ws;
              if (ss._format && ss._format[fs]) Ts = ss._format[fs];
              else {
                if ("string" !== typeof(ws = ss._src[fs])) {
                  ss._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Ts = /^data:audio\/([^;,]+);/i.exec(ws)) || (Ts = /\.([^.]+)$/.exec(ws.split("?", 1)[0])), Ts && (Ts = Ts[1].toLowerCase())
              }
              if (Ts || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Ts && Ds.codecs(Ts)) {
                Qs = ss._src[fs];
                break
              }
            }
            if (Qs) return ss._src = Qs, ss._state = "loading", "https:" === window.location.protocol && "http:" === Qs.slice(0, 5) && (ss._html5 = !0, ss._webAudio = !1), new ls(ss), ss._webAudio && vs(ss), ss;
            ss._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ss, Qs) {
          var fs = this,
            Ts = null;
          if ("number" === typeof ss) Ts = ss, ss = null;
          else {
            if ("string" === typeof ss && "loaded" === fs._state && !fs._sprite[ss]) return null;
            if ("undefined" === typeof ss && (ss = "__default", !fs._playLock)) {
              for (var ws = 0, Ks = 0; Ks < fs._sounds.length; Ks++) fs._sounds[Ks].CH && !fs._sounds[Ks]._ended && (ws++, Ts = fs._sounds[Ks]._id);
              1 === ws ? ss = null : Ts = null
            }
          }
          var ls = Ts ? fs._soundById(Ts) : fs._inactiveSound();
          if (!ls) return null;
          if (Ts && !ss && (ss = ls._sprite || "__default"), "loaded" !== fs._state) {
            ls._sprite = ss, ls._ended = !1;
            var Fs = ls._id;
            return fs._queue.push({
              event: "play",
              action: function() {
                fs.play(Fs)
              }
            }), Fs
          }
          if (Ts && !ls.CH) return Qs || fs._loadQueue("play"), ls._id;
          fs._webAudio && Ds._autoResume();
          var vs = Math.max(0, ls._seek > 0 ? ls._seek : fs._sprite[ss][0] / 1e3),
            Us = Math.max(0, (fs._sprite[ss][0] + fs._sprite[ss][1]) / 1e3 - vs),
            Hs = 1e3 * Us / Math.abs(ls._rate),
            as = fs._sprite[ss][0] / 1e3,
            Bs = (fs._sprite[ss][0] + fs._sprite[ss][1]) / 1e3;
          ls._sprite = ss, ls._ended = !1;
          var Os = function() {
            ls.CH = !1, ls._seek = vs, ls._start = as, ls._stop = Bs, ls._loop = !(!ls._loop && !fs._sprite[ss][2])
          };
          if (!(vs >= Bs)) {
            var As = ls._node;
            if (fs._webAudio) {
              var Ms = function() {
                fs._playLock = !1, Os(), fs._refreshBuffer(ls);
                var ss = ls._muted || fs._muted ? 0 : ls._volume;
                As.gain.setValueAtTime(ss, Ds.ctx.currentTime), ls._playStart = Ds.ctx.currentTime, "undefined" === typeof As.bufferSource.start ? ls._loop ? As.bufferSource.noteGrainOn(0, vs, 86400) : As.bufferSource.noteGrainOn(0, vs, Us) : ls._loop ? As.bufferSource.start(0, vs, 86400) : As.bufferSource.start(0, vs, Us), Hs !== 1 / 0 && (fs._endTimers[ls._id] = setTimeout(fs._ended.bind(fs, ls), Hs)), Qs || setTimeout((function() {
                  fs._emit("play", ls._id), fs._loadQueue()
                }), 0)
              };
              "running" === Ds.state && "interrupted" !== Ds.ctx.state ? Ms() : (fs._playLock = !0, fs.once("resume", Ms), fs._clearTimer(ls._id))
            } else {
              var ys = function() {
                As.currentTime = vs, As.muted = ls._muted || fs._muted || Ds._muted || As.muted, As.volume = ls._volume * Ds.volume(), As.playbackRate = ls._rate;
                try {
                  var Ts = As.play();
                  if (Ts && "undefined" !== typeof Promise && (Ts instanceof Promise || "function" === typeof Ts.then) ? (fs._playLock = !0, Os(), Ts.then((function() {
                      fs._playLock = !1, As._unlocked = !0, Qs ? fs._loadQueue() : fs._emit("play", ls._id)
                    })).catch((function() {
                      fs._playLock = !1, fs._emit("playerror", ls._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), ls._ended = !0, ls.CH = !0
                    }))) : Qs || (fs._playLock = !1, Os(), fs._emit("play", ls._id)), As.playbackRate = ls._rate, As.paused) return void fs._emit("playerror", ls._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ss || ls._loop ? fs._endTimers[ls._id] = setTimeout(fs._ended.bind(fs, ls), Hs) : (fs._endTimers[ls._id] = function() {
                    fs._ended(ls), As.removeEventListener("ended", fs._endTimers[ls._id], !1)
                  }, As.addEventListener("ended", fs._endTimers[ls._id], !1))
                } catch (ws) {
                  fs._emit("playerror", ls._id, ws)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === As.src && (As.src = fs._src, As.load());
              var es = window && window.ejecta || !As.readyState && Ds._navigator.isCocoonJS;
              if (As.readyState >= 3 || es) ys();
              else {
                fs._playLock = !0, fs._state = "loading";
                var ns = function() {
                  fs._state = "loaded", ys(), As.removeEventListener(Ds._canPlayEvent, ns, !1)
                };
                As.addEventListener(Ds._canPlayEvent, ns, !1), fs._clearTimer(ls._id)
              }
            }
            return ls._id
          }
          fs._ended(ls)
        },
        pause: function(ss) {
          var Qs = this;
          if ("loaded" !== Qs._state || Qs._playLock) return Qs._queue.push({
            event: "pause",
            action: function() {
              Qs.pause(ss)
            }
          }), Qs;
          for (var fs = Qs._getSoundIds(ss), Ts = 0; Ts < fs.length; Ts++) {
            Qs._clearTimer(fs[Ts]);
            var ws = Qs._soundById(fs[Ts]);
            if (ws && !ws.CH && (ws._seek = Qs.seek(fs[Ts]), ws._rateSeek = 0, ws.CH = !0, Qs._stopFade(fs[Ts]), ws._node))
              if (Qs._webAudio) {
                if (!ws._node.bufferSource) continue;
                "undefined" === typeof ws._node.bufferSource.stop ? ws._node.bufferSource.noteOff(0) : ws._node.bufferSource.stop(0), Qs._cleanBuffer(ws._node)
              } else isNaN(ws._node.duration) && ws._node.duration !== 1 / 0 || ws._node.pause();
            arguments[1] || Qs._emit("pause", ws ? ws._id : null)
          }
          return Qs
        },
        stop: function(ss, Qs) {
          var fs = this;
          if ("loaded" !== fs._state || fs._playLock) return fs._queue.push({
            event: "stop",
            action: function() {
              fs.stop(ss)
            }
          }), fs;
          for (var Ts = fs._getSoundIds(ss), ws = 0; ws < Ts.length; ws++) {
            fs._clearTimer(Ts[ws]);
            var Ds = fs._soundById(Ts[ws]);
            Ds && (Ds._seek = Ds._start || 0, Ds._rateSeek = 0, Ds.CH = !0, Ds._ended = !0, fs._stopFade(Ts[ws]), Ds._node && (fs._webAudio ? Ds._node.bufferSource && ("undefined" === typeof Ds._node.bufferSource.stop ? Ds._node.bufferSource.noteOff(0) : Ds._node.bufferSource.stop(0), fs._cleanBuffer(Ds._node)) : isNaN(Ds._node.duration) && Ds._node.duration !== 1 / 0 || (Ds._node.currentTime = Ds._start || 0, Ds._node.pause(), Ds._node.duration === 1 / 0 && fs._clearSound(Ds._node))), Qs || fs._emit("stop", Ds._id))
          }
          return fs
        },
        mute: function(ss, Qs) {
          var fs = this;
          if ("loaded" !== fs._state || fs._playLock) return fs._queue.push({
            event: "mute",
            action: function() {
              fs.mute(ss, Qs)
            }
          }), fs;
          if ("undefined" === typeof Qs) {
            if ("boolean" !== typeof ss) return fs._muted;
            fs._muted = ss
          }
          for (var Ts = fs._getSoundIds(Qs), ws = 0; ws < Ts.length; ws++) {
            var Ks = fs._soundById(Ts[ws]);
            Ks && (Ks._muted = ss, Ks._interval && fs._stopFade(Ks._id), fs._webAudio && Ks._node ? Ks._node.gain.setValueAtTime(ss ? 0 : Ks._volume, Ds.ctx.currentTime) : Ks._node && (Ks._node.muted = !!Ds._muted || ss), fs._emit("mute", Ks._id))
          }
          return fs
        },
        volume: function() {
          var ss, Qs, fs, Ts = this,
            ws = arguments;
          if (0 === ws.length) return Ts._volume;
          if (1 === ws.length || 2 === ws.length && "undefined" === typeof ws[1] ? Ts._getSoundIds().indexOf(ws[0]) >= 0 ? Qs = parseInt(ws[0], 10) : ss = parseFloat(ws[0]) : ws.length >= 2 && (ss = parseFloat(ws[0]), Qs = parseInt(ws[1], 10)), !("undefined" !== typeof ss && ss >= 0 && ss <= 1)) return (fs = Qs ? Ts._soundById(Qs) : Ts._sounds[0]) ? fs._volume : 0;
          if ("loaded" !== Ts._state || Ts._playLock) return Ts._queue.push({
            event: "volume",
            action: function() {
              Ts.volume.apply(Ts, ws)
            }
          }), Ts;
          "undefined" === typeof Qs && (Ts._volume = ss), Qs = Ts._getSoundIds(Qs);
          for (var Ks = 0; Ks < Qs.length; Ks++)(fs = Ts._soundById(Qs[Ks])) && (fs._volume = ss, ws[2] || Ts._stopFade(Qs[Ks]), Ts._webAudio && fs._node && !fs._muted ? fs._node.gain.setValueAtTime(ss, Ds.ctx.currentTime) : fs._node && !fs._muted && (fs._node.volume = ss * Ds.volume()), Ts._emit("volume", fs._id));
          return Ts
        },
        fade: function(ss, Qs, fs, Ts) {
          var ws = this;
          if ("loaded" !== ws._state || ws._playLock) return ws._queue.push({
            event: "fade",
            action: function() {
              ws.fade(ss, Qs, fs, Ts)
            }
          }), ws;
          ss = Math.min(Math.max(0, parseFloat(ss)), 1), Qs = Math.min(Math.max(0, parseFloat(Qs)), 1), fs = parseFloat(fs), ws.volume(ss, Ts);
          for (var Ks = ws._getSoundIds(Ts), ls = 0; ls < Ks.length; ls++) {
            var Fs = ws._soundById(Ks[ls]);
            if (Fs) {
              if (Ts || ws._stopFade(Ks[ls]), ws._webAudio && !Fs._muted) {
                var vs = Ds.ctx.currentTime,
                  Us = vs + fs / 1e3;
                Fs._volume = ss, Fs._node.gain.setValueAtTime(ss, vs), Fs._node.gain.linearRampToValueAtTime(Qs, Us)
              }
              ws._startFadeInterval(Fs, ss, Qs, fs, Ks[ls], "undefined" === typeof Ts)
            }
          }
          return ws
        },
        _startFadeInterval: function(ss, Qs, fs, Ts, ws, Ds) {
          var Ks = this,
            ls = Qs,
            Fs = fs - Qs,
            vs = Math.abs(Fs / .01),
            Us = Math.max(4, vs > 0 ? Ts / vs : Ts),
            Hs = Date.now();
          ss._fadeTo = fs, ss._interval = setInterval((function() {
            var ws = (Date.now() - Hs) / Ts;
            Hs = Date.now(), ls += Fs * ws, ls = Math.round(100 * ls) / 100, ls = Fs < 0 ? Math.max(fs, ls) : Math.min(fs, ls), Ks._webAudio ? ss._volume = ls : Ks.volume(ls, ss._id, !0), Ds && (Ks._volume = ls), (fs < Qs && ls <= fs || fs > Qs && ls >= fs) && (clearInterval(ss._interval), ss._interval = null, ss._fadeTo = null, Ks.volume(fs, ss._id), Ks._emit("fade", ss._id))
          }), Us)
        },
        _stopFade: function(ss) {
          var Qs = this,
            fs = Qs._soundById(ss);
          return fs && fs._interval && (Qs._webAudio && fs._node.gain.cancelScheduledValues(Ds.ctx.currentTime), clearInterval(fs._interval), fs._interval = null, Qs.volume(fs._fadeTo, ss), fs._fadeTo = null, Qs._emit("fade", ss)), Qs
        },
        loop: function() {
          var ss, Qs, fs, Ts = this,
            ws = arguments;
          if (0 === ws.length) return Ts._loop;
          if (1 === ws.length) {
            if ("boolean" !== typeof ws[0]) return !!(fs = Ts._soundById(parseInt(ws[0], 10))) && fs._loop;
            ss = ws[0], Ts._loop = ss
          } else 2 === ws.length && (ss = ws[0], Qs = parseInt(ws[1], 10));
          for (var Ds = Ts._getSoundIds(Qs), Ks = 0; Ks < Ds.length; Ks++)(fs = Ts._soundById(Ds[Ks])) && (fs._loop = ss, Ts._webAudio && fs._node && fs._node.bufferSource && (fs._node.bufferSource.loop = ss, ss && (fs._node.bufferSource.loopStart = fs._start || 0, fs._node.bufferSource.loopEnd = fs._stop, Ts.playing(Ds[Ks]) && (Ts.pause(Ds[Ks], !0), Ts.play(Ds[Ks], !0)))));
          return Ts
        },
        rate: function() {
          var ss, Qs, fs, Ts = this,
            ws = arguments;
          if (0 === ws.length) Qs = Ts._sounds[0]._id;
          else if (1 === ws.length) {
            Ts._getSoundIds().indexOf(ws[0]) >= 0 ? Qs = parseInt(ws[0], 10) : ss = parseFloat(ws[0])
          } else 2 === ws.length && (ss = parseFloat(ws[0]), Qs = parseInt(ws[1], 10));
          if ("number" !== typeof ss) return (fs = Ts._soundById(Qs)) ? fs._rate : Ts._rate;
          if ("loaded" !== Ts._state || Ts._playLock) return Ts._queue.push({
            event: "rate",
            action: function() {
              Ts.rate.apply(Ts, ws)
            }
          }), Ts;
          "undefined" === typeof Qs && (Ts._rate = ss), Qs = Ts._getSoundIds(Qs);
          for (var Ks = 0; Ks < Qs.length; Ks++)
            if (fs = Ts._soundById(Qs[Ks])) {
              Ts.playing(Qs[Ks]) && (fs._rateSeek = Ts.seek(Qs[Ks]), fs._playStart = Ts._webAudio ? Ds.ctx.currentTime : fs._playStart), fs._rate = ss, Ts._webAudio && fs._node && fs._node.bufferSource ? fs._node.bufferSource.playbackRate.setValueAtTime(ss, Ds.ctx.currentTime) : fs._node && (fs._node.playbackRate = ss);
              var ls = Ts.seek(Qs[Ks]),
                Fs = 1e3 * ((Ts._sprite[fs._sprite][0] + Ts._sprite[fs._sprite][1]) / 1e3 - ls) / Math.abs(fs._rate);
              !Ts._endTimers[Qs[Ks]] && fs.CH || (Ts._clearTimer(Qs[Ks]), Ts._endTimers[Qs[Ks]] = setTimeout(Ts._ended.bind(Ts, fs), Fs)), Ts._emit("rate", fs._id)
            } return Ts
        },
        seek: function() {
          var ss, Qs, fs = this,
            Ts = arguments;
          if (0 === Ts.length) fs._sounds.length && (Qs = fs._sounds[0]._id);
          else if (1 === Ts.length) {
            fs._getSoundIds().indexOf(Ts[0]) >= 0 ? Qs = parseInt(Ts[0], 10) : fs._sounds.length && (Qs = fs._sounds[0]._id, ss = parseFloat(Ts[0]))
          } else 2 === Ts.length && (ss = parseFloat(Ts[0]), Qs = parseInt(Ts[1], 10));
          if ("undefined" === typeof Qs) return 0;
          if ("number" === typeof ss && ("loaded" !== fs._state || fs._playLock)) return fs._queue.push({
            event: "seek",
            action: function() {
              fs.seek.apply(fs, Ts)
            }
          }), fs;
          var ws = fs._soundById(Qs);
          if (ws) {
            if (!("number" === typeof ss && ss >= 0)) {
              if (fs._webAudio) {
                var Ks = fs.playing(Qs) ? Ds.ctx.currentTime - ws._playStart : 0,
                  ls = ws._rateSeek ? ws._rateSeek - ws._seek : 0;
                return ws._seek + (ls + Ks * Math.abs(ws._rate))
              }
              return ws._node.currentTime
            }
            var Fs = fs.playing(Qs);
            Fs && fs.pause(Qs, !0), ws._seek = ss, ws._ended = !1, fs._clearTimer(Qs), fs._webAudio || !ws._node || isNaN(ws._node.duration) || (ws._node.currentTime = ss);
            var vs = function() {
              Fs && fs.play(Qs, !0), fs._emit("seek", Qs)
            };
            if (Fs && !fs._webAudio) {
              var Us = function() {
                fs._playLock ? setTimeout(Us, 0) : vs()
              };
              setTimeout(Us, 0)
            } else vs()
          }
          return fs
        },
        playing: function(ss) {
          var Qs = this;
          if ("number" === typeof ss) {
            var fs = Qs._soundById(ss);
            return !!fs && !fs.CH
          }
          for (var Ts = 0; Ts < Qs._sounds.length; Ts++)
            if (!Qs._sounds[Ts].CH) return !0;
          return !1
        },
        duration: function(ss) {
          var Qs = this,
            fs = Qs._duration,
            Ts = Qs._soundById(ss);
          return Ts && (fs = Qs._sprite[Ts._sprite][1] / 1e3), fs
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ss = this, Qs = ss._sounds, fs = 0; fs < Qs.length; fs++) Qs[fs].CH || ss.stop(Qs[fs]._id), ss._webAudio || (ss._clearSound(Qs[fs]._node), Qs[fs]._node.removeEventListener("error", Qs[fs]._errorFn, !1), Qs[fs]._node.removeEventListener(Ds._canPlayEvent, Qs[fs]._loadFn, !1), Qs[fs]._node.removeEventListener("ended", Qs[fs]._endFn, !1), Ds._releaseHtml5Audio(Qs[fs]._node)), delete Qs[fs]._node, ss._clearTimer(Qs[fs]._id);
          var Ts = Ds._howls.indexOf(ss);
          Ts >= 0 && Ds._howls.splice(Ts, 1);
          var ws = !0;
          for (fs = 0; fs < Ds._howls.length; fs++)
            if (Ds._howls[fs]._src === ss._src || ss._src.indexOf(Ds._howls[fs]._src) >= 0) {
              ws = !1;
              break
            } return Fs && ws && delete Fs[ss._src], Ds.noAudio = !1, ss._state = "unloaded", ss._sounds = [], ss = null, null
        },
        on: function(ss, Qs, fs, Ts) {
          var ws = this["_on" + ss];
          return "function" === typeof Qs && ws.push(Ts ? {
            id: fs,
            DH: Qs,
            once: Ts
          } : {
            id: fs,
            DH: Qs
          }), this
        },
        off: function(ss, Qs, fs) {
          var Ts = this,
            ws = Ts["_on" + ss],
            Ds = 0;
          if ("number" === typeof Qs && (fs = Qs, Qs = null), Qs || fs)
            for (Ds = 0; Ds < ws.length; Ds++) {
              var Ks = fs === ws[Ds].id;
              if (Qs === ws[Ds].DH && Ks || !Qs && Ks) {
                ws.splice(Ds, 1);
                break
              }
            } else if (ss) Ts["_on" + ss] = [];
            else {
              var ls = Object.keys(Ts);
              for (Ds = 0; Ds < ls.length; Ds++) 0 === ls[Ds].indexOf("_on") && Array.isArray(Ts[ls[Ds]]) && (Ts[ls[Ds]] = [])
            } return Ts
        },
        once: function(ss, Qs, fs) {
          return this.on(ss, Qs, fs, 1), this
        },
        _emit: function(ss, Qs, fs) {
          for (var Ts = this, ws = Ts["_on" + ss], Ds = ws.length - 1; Ds >= 0; Ds--) ws[Ds].id && ws[Ds].id !== Qs && "load" !== ss || (setTimeout(function(ss) {
            ss.call(this, Qs, fs)
          }.bind(Ts, ws[Ds].DH), 0), ws[Ds].once && Ts.off(ss, ws[Ds].DH, ws[Ds].id));
          return Ts._loadQueue(ss), Ts
        },
        _loadQueue: function(ss) {
          var Qs = this;
          if (Qs._queue.length > 0) {
            var fs = Qs._queue[0];
            fs.event === ss && (Qs._queue.shift(), Qs._loadQueue()), ss || fs.action()
          }
          return Qs
        },
        _ended: function(ss) {
          var Qs = this,
            fs = ss._sprite;
          if (!Qs._webAudio && ss._node && !ss._node.paused && !ss._node.ended && ss._node.currentTime < ss._stop) return setTimeout(Qs._ended.bind(Qs, ss), 100), Qs;
          var Ts = !(!ss._loop && !Qs._sprite[fs][2]);
          if (Qs._emit("end", ss._id), !Qs._webAudio && Ts && Qs.stop(ss._id, !0).play(ss._id), Qs._webAudio && Ts) {
            Qs._emit("play", ss._id), ss._seek = ss._start || 0, ss._rateSeek = 0, ss._playStart = Ds.ctx.currentTime;
            var ws = 1e3 * (ss._stop - ss._start) / Math.abs(ss._rate);
            Qs._endTimers[ss._id] = setTimeout(Qs._ended.bind(Qs, ss), ws)
          }
          return Qs._webAudio && !Ts && (ss.CH = !0, ss._ended = !0, ss._seek = ss._start || 0, ss._rateSeek = 0, Qs._clearTimer(ss._id), Qs._cleanBuffer(ss._node), Ds._autoSuspend()), Qs._webAudio || Ts || Qs.stop(ss._id, !0), Qs
        },
        _clearTimer: function(ss) {
          var Qs = this;
          if (Qs._endTimers[ss]) {
            if ("function" !== typeof Qs._endTimers[ss]) clearTimeout(Qs._endTimers[ss]);
            else {
              var fs = Qs._soundById(ss);
              fs && fs._node && fs._node.removeEventListener("ended", Qs._endTimers[ss], !1)
            }
            delete Qs._endTimers[ss]
          }
          return Qs
        },
        _soundById: function(ss) {
          for (var Qs = this, fs = 0; fs < Qs._sounds.length; fs++)
            if (ss === Qs._sounds[fs]._id) return Qs._sounds[fs];
          return null
        },
        _inactiveSound: function() {
          var ss = this;
          ss._drain();
          for (var Qs = 0; Qs < ss._sounds.length; Qs++)
            if (ss._sounds[Qs]._ended) return ss._sounds[Qs].reset();
          return new ls(ss)
        },
        _drain: function() {
          var ss = this,
            Qs = ss._pool,
            fs = 0,
            Ts = 0;
          if (!(ss._sounds.length < Qs)) {
            for (Ts = 0; Ts < ss._sounds.length; Ts++) ss._sounds[Ts]._ended && fs++;
            for (Ts = ss._sounds.length - 1; Ts >= 0; Ts--) {
              if (fs <= Qs) return;
              ss._sounds[Ts]._ended && (ss._webAudio && ss._sounds[Ts]._node && ss._sounds[Ts]._node.disconnect(0), ss._sounds.splice(Ts, 1), fs--)
            }
          }
        },
        _getSoundIds: function(ss) {
          if ("undefined" === typeof ss) {
            for (var Qs = [], fs = 0; fs < this._sounds.length; fs++) Qs.push(this._sounds[fs]._id);
            return Qs
          }
          return [ss]
        },
        _refreshBuffer: function(ss) {
          return ss._node.bufferSource = Ds.ctx.createBufferSource(), ss._node.bufferSource.buffer = Fs[this._src], ss._panner ? ss._node.bufferSource.connect(ss._panner) : ss._node.bufferSource.connect(ss._node), ss._node.bufferSource.loop = ss._loop, ss._loop && (ss._node.bufferSource.loopStart = ss._start || 0, ss._node.bufferSource.loopEnd = ss._stop || 0), ss._node.bufferSource.playbackRate.setValueAtTime(ss._rate, Ds.ctx.currentTime), this
        },
        _cleanBuffer: function(ss) {
          var Qs = Ds._navigator && Ds._navigator.vendor.indexOf("Apple") >= 0;
          if (Ds._scratchBuffer && ss.bufferSource && (ss.bufferSource.onended = null, ss.bufferSource.disconnect(0), Qs)) try {
            ss.bufferSource.buffer = Ds._scratchBuffer
          } catch (fs) {}
          return ss.bufferSource = null, this
        },
        _clearSound: function(ss) {
          /MSIE |Trident\//.test(Ds._navigator && Ds._navigator.userAgent) || (ss.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var ls = function(ss) {
        this._parent = ss, this.init()
      };
      ls.prototype = {
        init: function() {
          var ss = this,
            Qs = ss._parent;
          return ss._muted = Qs._muted, ss._loop = Qs._loop, ss._volume = Qs._volume, ss._rate = Qs._rate, ss._seek = 0, ss.CH = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Ds._counter, Qs._sounds.push(ss), ss.create(), ss
        },
        create: function() {
          var ss = this,
            Qs = ss._parent,
            fs = Ds._muted || ss._muted || ss._parent._muted ? 0 : ss._volume;
          return Qs._webAudio ? (ss._node = "undefined" === typeof Ds.ctx.createGain ? Ds.ctx.createGainNode() : Ds.ctx.createGain(), ss._node.gain.setValueAtTime(fs, Ds.ctx.currentTime), ss._node.paused = !0, ss._node.connect(Ds.masterGain)) : Ds.noAudio || (ss._node = Ds._obtainHtml5Audio(), ss._errorFn = ss._errorListener.bind(ss), ss._node.addEventListener("error", ss._errorFn, !1), ss._loadFn = ss._loadListener.bind(ss), ss._node.addEventListener(Ds._canPlayEvent, ss._loadFn, !1), ss._endFn = ss._endListener.bind(ss), ss._node.addEventListener("ended", ss._endFn, !1), ss._node.src = Qs._src, ss._node.preload = !0 === Qs._preload ? "auto" : Qs._preload, ss._node.volume = fs * Ds.volume(), ss._node.load()), ss
        },
        reset: function() {
          var ss = this,
            Qs = ss._parent;
          return ss._muted = Qs._muted, ss._loop = Qs._loop, ss._volume = Qs._volume, ss._rate = Qs._rate, ss._seek = 0, ss._rateSeek = 0, ss.CH = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Ds._counter, ss
        },
        _errorListener: function() {
          var ss = this;
          ss._parent._emit("loaderror", ss._id, ss._node.error ? ss._node.error.code : 0), ss._node.removeEventListener("error", ss._errorFn, !1)
        },
        _loadListener: function() {
          var ss = this,
            Qs = ss._parent;
          Qs._duration = Math.ceil(10 * ss._node.duration) / 10, 0 === Object.keys(Qs._sprite).length && (Qs._sprite = {
            __default: [0, 1e3 * Qs._duration]
          }), "loaded" !== Qs._state && (Qs._state = "loaded", Qs._emit("load"), Qs._loadQueue()), ss._node.removeEventListener(Ds._canPlayEvent, ss._loadFn, !1)
        },
        _endListener: function() {
          var ss = this,
            Qs = ss._parent;
          Qs._duration === 1 / 0 && (Qs._duration = Math.ceil(10 * ss._node.duration) / 10, Qs._sprite.__default[1] === 1 / 0 && (Qs._sprite.__default[1] = 1e3 * Qs._duration), Qs._ended(ss)), ss._node.removeEventListener("ended", ss._endFn, !1)
        }
      };
      var Fs = {},
        vs = function(ss) {
          var Qs = ss._src;
          if (Fs[Qs]) return ss._duration = Fs[Qs].duration, void as(ss);
          if (/^data:[^;]+;base64,/.test(Qs)) {
            for (var fs = atob(Qs.split(",")[1]), Ts = new Uint8Array(fs.length), ws = 0; ws < fs.length; ++ws) Ts[ws] = fs.charCodeAt(ws);
            Hs(Ts.buffer, ss)
          } else {
            var Ds = new XMLHttpRequest;
            Ds.open(ss._xhr.method, Qs, !0), Ds.withCredentials = ss._xhr.withCredentials, Ds.responseType = "arraybuffer", ss._xhr.headers && Object.keys(ss._xhr.headers).forEach((function(Qs) {
              Ds.setRequestHeader(Qs, ss._xhr.headers[Qs])
            })), Ds.onload = function() {
              var Qs = (Ds.status + "")[0];
              "0" === Qs || "2" === Qs || "3" === Qs ? Hs(Ds.response, ss) : ss._emit("loaderror", null, "Failed loading audio file with status: " + Ds.status + ".")
            }, Ds.onerror = function() {
              ss._webAudio && (ss._html5 = !0, ss._webAudio = !1, ss._sounds = [], delete Fs[Qs], ss.load())
            }, Us(Ds)
          }
        },
        Us = function(ss) {
          try {
            ss.send()
          } catch (Qs) {
            ss.onerror()
          }
        },
        Hs = function(ss, Qs) {
          var fs = function() {
              Qs._emit("loaderror", null, "Decoding audio data failed.")
            },
            Ts = function(ss) {
              ss && Qs._sounds.length > 0 ? (Fs[Qs._src] = ss, as(Qs, ss)) : fs()
            };
          "undefined" !== typeof Promise && 1 === Ds.ctx.decodeAudioData.length ? Ds.ctx.decodeAudioData(ss).then(Ts).catch(fs) : Ds.ctx.decodeAudioData(ss, Ts, fs)
        },
        as = function(ss, Qs) {
          Qs && !ss._duration && (ss._duration = Qs.duration), 0 === Object.keys(ss._sprite).length && (ss._sprite = {
            __default: [0, 1e3 * ss._duration]
          }), "loaded" !== ss._state && (ss._state = "loaded", ss._emit("load"), ss._loadQueue())
        },
        Bs = function() {
          if (Ds.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Ds.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Ds.ctx = new webkitAudioContext : Ds.usingWebAudio = !1
            } catch (ws) {
              Ds.usingWebAudio = !1
            }
            Ds.ctx || (Ds.usingWebAudio = !1);
            var ss = /iP(hone|od|ad)/.test(Ds._navigator && Ds._navigator.platform),
              Qs = Ds._navigator && Ds._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              fs = Qs ? parseInt(Qs[1], 10) : null;
            if (ss && fs && fs < 9) {
              var Ts = /safari/.test(Ds._navigator && Ds._navigator.userAgent.toLowerCase());
              Ds._navigator && !Ts && (Ds.usingWebAudio = !1)
            }
            Ds.usingWebAudio && (Ds.masterGain = "undefined" === typeof Ds.ctx.createGain ? Ds.ctx.createGainNode() : Ds.ctx.createGain(), Ds.masterGain.gain.setValueAtTime(Ds._muted ? 0 : Ds._volume, Ds.ctx.currentTime), Ds.masterGain.connect(Ds.ctx.destination)), Ds._setup()
          }
        };
      void 0 === (Ts = function() {
        return {
          Howler: Ds,
          Howl: Ks
        }
      }.apply(Qs, [])) || (ss.exports = Ts), Qs.Howler = Ds, Qs.Howl = Ks, "undefined" !== typeof fs.g ? (fs.g.HowlerGlobal = ws, fs.g.Howler = Ds, fs.g.Howl = Ks, fs.g.Sound = ls) : "undefined" !== typeof window && (window.HowlerGlobal = ws, window.Howler = Ds, window.Howl = Ks, window.Sound = ls)
    }(),
    function() {
      var ss;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ss) {
        var Qs = this;
        if (!Qs.ctx || !Qs.ctx.listener) return Qs;
        for (var fs = Qs._howls.length - 1; fs >= 0; fs--) Qs._howls[fs].stereo(ss);
        return Qs
      }, HowlerGlobal.prototype.pos = function(ss, Qs, fs) {
        var Ts = this;
        return Ts.ctx && Ts.ctx.listener ? (Qs = "number" !== typeof Qs ? Ts._pos[1] : Qs, fs = "number" !== typeof fs ? Ts._pos[2] : fs, "number" !== typeof ss ? Ts._pos : (Ts._pos = [ss, Qs, fs], "undefined" !== typeof Ts.ctx.listener.positionX ? (Ts.ctx.listener.positionX.setTargetAtTime(Ts._pos[0], Howler.ctx.currentTime, .1), Ts.ctx.listener.positionY.setTargetAtTime(Ts._pos[1], Howler.ctx.currentTime, .1), Ts.ctx.listener.positionZ.setTargetAtTime(Ts._pos[2], Howler.ctx.currentTime, .1)) : Ts.ctx.listener.setPosition(Ts._pos[0], Ts._pos[1], Ts._pos[2]), Ts)) : Ts
      }, HowlerGlobal.prototype.orientation = function(ss, Qs, fs, Ts, ws, Ds) {
        var Ks = this;
        if (!Ks.ctx || !Ks.ctx.listener) return Ks;
        var ls = Ks._orientation;
        return Qs = "number" !== typeof Qs ? ls[1] : Qs, fs = "number" !== typeof fs ? ls[2] : fs, Ts = "number" !== typeof Ts ? ls[3] : Ts, ws = "number" !== typeof ws ? ls[4] : ws, Ds = "number" !== typeof Ds ? ls[5] : Ds, "number" !== typeof ss ? ls : (Ks._orientation = [ss, Qs, fs, Ts, ws, Ds], "undefined" !== typeof Ks.ctx.listener.forwardX ? (Ks.ctx.listener.forwardX.setTargetAtTime(ss, Howler.ctx.currentTime, .1), Ks.ctx.listener.forwardY.setTargetAtTime(Qs, Howler.ctx.currentTime, .1), Ks.ctx.listener.forwardZ.setTargetAtTime(fs, Howler.ctx.currentTime, .1), Ks.ctx.listener.upX.setTargetAtTime(Ts, Howler.ctx.currentTime, .1), Ks.ctx.listener.upY.setTargetAtTime(ws, Howler.ctx.currentTime, .1), Ks.ctx.listener.upZ.setTargetAtTime(Ds, Howler.ctx.currentTime, .1)) : Ks.ctx.listener.setOrientation(ss, Qs, fs, Ts, ws, Ds), Ks)
      }, Howl.prototype.init = (ss = Howl.prototype.init, function(Qs) {
        var fs = this;
        return fs._orientation = Qs.orientation || [1, 0, 0], fs._stereo = Qs.stereo || null, fs._pos = Qs.pos || null, fs._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Qs.coneInnerAngle ? Qs.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Qs.coneOuterAngle ? Qs.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Qs.coneOuterGain ? Qs.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Qs.distanceModel ? Qs.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Qs.maxDistance ? Qs.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Qs.panningModel ? Qs.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Qs.refDistance ? Qs.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Qs.rolloffFactor ? Qs.rolloffFactor : 1
        }, fs._onstereo = Qs.onstereo ? [{
          DH: Qs.onstereo
        }] : [], fs._onpos = Qs.onpos ? [{
          DH: Qs.onpos
        }] : [], fs._onorientation = Qs.onorientation ? [{
          DH: Qs.onorientation
        }] : [], ss.call(this, Qs)
      }), Howl.prototype.stereo = function(ss, fs) {
        var Ts = this;
        if (!Ts._webAudio) return Ts;
        if ("loaded" !== Ts._state) return Ts._queue.push({
          event: "stereo",
          action: function() {
            Ts.stereo(ss, fs)
          }
        }), Ts;
        var ws = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof fs) {
          if ("number" !== typeof ss) return Ts._stereo;
          Ts._stereo = ss, Ts._pos = [ss, 0, 0]
        }
        for (var Ds = Ts._getSoundIds(fs), Ks = 0; Ks < Ds.length; Ks++) {
          var ls = Ts._soundById(Ds[Ks]);
          if (ls) {
            if ("number" !== typeof ss) return ls._stereo;
            ls._stereo = ss, ls._pos = [ss, 0, 0], ls._node && (ls._pannerAttr.panningModel = "equalpower", ls._panner && ls._panner.pan || Qs(ls, ws), "spatial" === ws ? "undefined" !== typeof ls._panner.positionX ? (ls._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), ls._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), ls._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : ls._panner.setPosition(ss, 0, 0) : ls._panner.pan.setValueAtTime(ss, Howler.ctx.currentTime)), Ts._emit("stereo", ls._id)
          }
        }
        return Ts
      }, Howl.prototype.pos = function(ss, fs, Ts, ws) {
        var Ds = this;
        if (!Ds._webAudio) return Ds;
        if ("loaded" !== Ds._state) return Ds._queue.push({
          event: "pos",
          action: function() {
            Ds.pos(ss, fs, Ts, ws)
          }
        }), Ds;
        if (fs = "number" !== typeof fs ? 0 : fs, Ts = "number" !== typeof Ts ? -.5 : Ts, "undefined" === typeof ws) {
          if ("number" !== typeof ss) return Ds._pos;
          Ds._pos = [ss, fs, Ts]
        }
        for (var Ks = Ds._getSoundIds(ws), ls = 0; ls < Ks.length; ls++) {
          var Fs = Ds._soundById(Ks[ls]);
          if (Fs) {
            if ("number" !== typeof ss) return Fs._pos;
            Fs._pos = [ss, fs, Ts], Fs._node && (Fs._panner && !Fs._panner.pan || Qs(Fs, "spatial"), "undefined" !== typeof Fs._panner.positionX ? (Fs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), Fs._panner.positionY.setValueAtTime(fs, Howler.ctx.currentTime), Fs._panner.positionZ.setValueAtTime(Ts, Howler.ctx.currentTime)) : Fs._panner.setPosition(ss, fs, Ts)), Ds._emit("pos", Fs._id)
          }
        }
        return Ds
      }, Howl.prototype.orientation = function(ss, fs, Ts, ws) {
        var Ds = this;
        if (!Ds._webAudio) return Ds;
        if ("loaded" !== Ds._state) return Ds._queue.push({
          event: "orientation",
          action: function() {
            Ds.orientation(ss, fs, Ts, ws)
          }
        }), Ds;
        if (fs = "number" !== typeof fs ? Ds._orientation[1] : fs, Ts = "number" !== typeof Ts ? Ds._orientation[2] : Ts, "undefined" === typeof ws) {
          if ("number" !== typeof ss) return Ds._orientation;
          Ds._orientation = [ss, fs, Ts]
        }
        for (var Ks = Ds._getSoundIds(ws), ls = 0; ls < Ks.length; ls++) {
          var Fs = Ds._soundById(Ks[ls]);
          if (Fs) {
            if ("number" !== typeof ss) return Fs._orientation;
            Fs._orientation = [ss, fs, Ts], Fs._node && (Fs._panner || (Fs._pos || (Fs._pos = Ds._pos || [0, 0, -.5]), Qs(Fs, "spatial")), "undefined" !== typeof Fs._panner.orientationX ? (Fs._panner.orientationX.setValueAtTime(ss, Howler.ctx.currentTime), Fs._panner.orientationY.setValueAtTime(fs, Howler.ctx.currentTime), Fs._panner.orientationZ.setValueAtTime(Ts, Howler.ctx.currentTime)) : Fs._panner.setOrientation(ss, fs, Ts)), Ds._emit("orientation", Fs._id)
          }
        }
        return Ds
      }, Howl.prototype.pannerAttr = function() {
        var ss, fs, Ts, ws = this,
          Ds = arguments;
        if (!ws._webAudio) return ws;
        if (0 === Ds.length) return ws._pannerAttr;
        if (1 === Ds.length) {
          if ("object" !== typeof Ds[0]) return (Ts = ws._soundById(parseInt(Ds[0], 10))) ? Ts._pannerAttr : ws._pannerAttr;
          ss = Ds[0], "undefined" === typeof fs && (ss.pannerAttr || (ss.pannerAttr = {
            coneInnerAngle: ss.coneInnerAngle,
            coneOuterAngle: ss.coneOuterAngle,
            coneOuterGain: ss.coneOuterGain,
            distanceModel: ss.distanceModel,
            maxDistance: ss.maxDistance,
            refDistance: ss.refDistance,
            rolloffFactor: ss.rolloffFactor,
            panningModel: ss.panningModel
          }), ws._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ss.pannerAttr.coneInnerAngle ? ss.pannerAttr.coneInnerAngle : ws._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ss.pannerAttr.coneOuterAngle ? ss.pannerAttr.coneOuterAngle : ws._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ss.pannerAttr.coneOuterGain ? ss.pannerAttr.coneOuterGain : ws._coneOuterGain,
            distanceModel: "undefined" !== typeof ss.pannerAttr.distanceModel ? ss.pannerAttr.distanceModel : ws._distanceModel,
            maxDistance: "undefined" !== typeof ss.pannerAttr.maxDistance ? ss.pannerAttr.maxDistance : ws._maxDistance,
            refDistance: "undefined" !== typeof ss.pannerAttr.refDistance ? ss.pannerAttr.refDistance : ws._refDistance,
            rolloffFactor: "undefined" !== typeof ss.pannerAttr.rolloffFactor ? ss.pannerAttr.rolloffFactor : ws._rolloffFactor,
            panningModel: "undefined" !== typeof ss.pannerAttr.panningModel ? ss.pannerAttr.panningModel : ws._panningModel
          })
        } else 2 === Ds.length && (ss = Ds[0], fs = parseInt(Ds[1], 10));
        for (var Ks = ws._getSoundIds(fs), ls = 0; ls < Ks.length; ls++)
          if (Ts = ws._soundById(Ks[ls])) {
            var Fs = Ts._pannerAttr;
            Fs = {
              coneInnerAngle: "undefined" !== typeof ss.coneInnerAngle ? ss.coneInnerAngle : Fs.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ss.coneOuterAngle ? ss.coneOuterAngle : Fs.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ss.coneOuterGain ? ss.coneOuterGain : Fs.coneOuterGain,
              distanceModel: "undefined" !== typeof ss.distanceModel ? ss.distanceModel : Fs.distanceModel,
              maxDistance: "undefined" !== typeof ss.maxDistance ? ss.maxDistance : Fs.maxDistance,
              refDistance: "undefined" !== typeof ss.refDistance ? ss.refDistance : Fs.refDistance,
              rolloffFactor: "undefined" !== typeof ss.rolloffFactor ? ss.rolloffFactor : Fs.rolloffFactor,
              panningModel: "undefined" !== typeof ss.panningModel ? ss.panningModel : Fs.panningModel
            };
            var vs = Ts._panner;
            vs ? (vs.coneInnerAngle = Fs.coneInnerAngle, vs.coneOuterAngle = Fs.coneOuterAngle, vs.coneOuterGain = Fs.coneOuterGain, vs.distanceModel = Fs.distanceModel, vs.maxDistance = Fs.maxDistance, vs.refDistance = Fs.refDistance, vs.rolloffFactor = Fs.rolloffFactor, vs.panningModel = Fs.panningModel) : (Ts._pos || (Ts._pos = ws._pos || [0, 0, -.5]), Qs(Ts, "spatial"))
          } return ws
      }, Sound.prototype.init = function(ss) {
        return function() {
          var Qs = this,
            fs = Qs._parent;
          Qs._orientation = fs._orientation, Qs._stereo = fs._stereo, Qs._pos = fs._pos, Qs._pannerAttr = fs._pannerAttr, ss.call(this), Qs._stereo ? fs.stereo(Qs._stereo) : Qs._pos && fs.pos(Qs._pos[0], Qs._pos[1], Qs._pos[2], Qs._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ss) {
        return function() {
          var Qs = this,
            fs = Qs._parent;
          return Qs._orientation = fs._orientation, Qs._stereo = fs._stereo, Qs._pos = fs._pos, Qs._pannerAttr = fs._pannerAttr, Qs._stereo ? fs.stereo(Qs._stereo) : Qs._pos ? fs.pos(Qs._pos[0], Qs._pos[1], Qs._pos[2], Qs._id) : Qs._panner && (Qs._panner.disconnect(0), Qs._panner = void 0, fs._refreshBuffer(Qs)), ss.call(this)
        }
      }(Sound.prototype.reset);
      var Qs = function(ss, Qs) {
        "spatial" === (Qs = Qs || "spatial") ? (ss._panner = Howler.ctx.createPanner(), ss._panner.coneInnerAngle = ss._pannerAttr.coneInnerAngle, ss._panner.coneOuterAngle = ss._pannerAttr.coneOuterAngle, ss._panner.coneOuterGain = ss._pannerAttr.coneOuterGain, ss._panner.distanceModel = ss._pannerAttr.distanceModel, ss._panner.maxDistance = ss._pannerAttr.maxDistance, ss._panner.refDistance = ss._pannerAttr.refDistance, ss._panner.rolloffFactor = ss._pannerAttr.rolloffFactor, ss._panner.panningModel = ss._pannerAttr.panningModel, "undefined" !== typeof ss._panner.positionX ? (ss._panner.positionX.setValueAtTime(ss._pos[0], Howler.ctx.currentTime), ss._panner.positionY.setValueAtTime(ss._pos[1], Howler.ctx.currentTime), ss._panner.positionZ.setValueAtTime(ss._pos[2], Howler.ctx.currentTime)) : ss._panner.setPosition(ss._pos[0], ss._pos[1], ss._pos[2]), "undefined" !== typeof ss._panner.orientationX ? (ss._panner.orientationX.setValueAtTime(ss._orientation[0], Howler.ctx.currentTime), ss._panner.orientationY.setValueAtTime(ss._orientation[1], Howler.ctx.currentTime), ss._panner.orientationZ.setValueAtTime(ss._orientation[2], Howler.ctx.currentTime)) : ss._panner.setOrientation(ss._orientation[0], ss._orientation[1], ss._orientation[2])) : (ss._panner = Howler.ctx.createStereoPanner(), ss._panner.pan.setValueAtTime(ss._stereo, Howler.ctx.currentTime)), ss._panner.connect(ss._node), ss.CH || ss._parent.pause(ss._id, !0).play(ss._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);