/*! For license information please see g2svyd.123.94471619.chunk.js.LICENSE.txt */
export const id = 123;
export const ids = [123];
export const modules = {
  6731: (ss, Cs, ts) => {
    var ks;
    ! function() {
      var os = function() {
        this.init()
      };
      os.prototype = {
        init: function() {
          var ss = this || Es;
          return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ss.masterGain = null, ss.noAudio = !1, ss.usingWebAudio = !0, ss.autoSuspend = !0, ss.ctx = null, ss.autoUnlock = !0, ss._setup(), ss
        },
        volume: function(ss) {
          var Cs = this || Es;
          if (ss = parseFloat(ss), Cs.ctx || qs(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
            if (Cs._volume = ss, Cs._muted) return Cs;
            Cs.usingWebAudio && Cs.masterGain.gain.setValueAtTime(ss, Es.ctx.currentTime);
            for (var ts = 0; ts < Cs._howls.length; ts++)
              if (!Cs._howls[ts]._webAudio)
                for (var ks = Cs._howls[ts]._getSoundIds(), os = 0; os < ks.length; os++) {
                  var Ps = Cs._howls[ts]._soundById(ks[os]);
                  Ps && Ps._node && (Ps._node.volume = Ps._volume * ss)
                }
            return Cs
          }
          return Cs._volume
        },
        mute: function(ss) {
          var Cs = this || Es;
          Cs.ctx || qs(), Cs._muted = ss, Cs.usingWebAudio && Cs.masterGain.gain.setValueAtTime(ss ? 0 : Cs._volume, Es.ctx.currentTime);
          for (var ts = 0; ts < Cs._howls.length; ts++)
            if (!Cs._howls[ts]._webAudio)
              for (var ks = Cs._howls[ts]._getSoundIds(), os = 0; os < ks.length; os++) {
                var Ps = Cs._howls[ts]._soundById(ks[os]);
                Ps && Ps._node && (Ps._node.muted = !!ss || Ps._muted)
              }
          return Cs
        },
        stop: function() {
          for (var ss = this || Es, Cs = 0; Cs < ss._howls.length; Cs++) ss._howls[Cs].stop();
          return ss
        },
        unload: function() {
          for (var ss = this || Es, Cs = ss._howls.length - 1; Cs >= 0; Cs--) ss._howls[Cs].unload();
          return ss.usingWebAudio && ss.ctx && "undefined" !== typeof ss.ctx.close && (ss.ctx.close(), ss.ctx = null, qs()), ss
        },
        codecs: function(ss) {
          return (this || Es)._codecs[ss.replace(/^x-/, "")]
        },
        _setup: function() {
          var ss = this || Es;
          if (ss.state = ss.ctx && ss.ctx.state || "suspended", ss._autoSuspend(), !ss.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ss._canPlayEvent = "canplay")
            } catch (Cs) {
              ss.noAudio = !0
            } else ss.noAudio = !0;
          try {
            (new Audio).muted && (ss.noAudio = !0)
          } catch (Cs) {}
          return ss.noAudio || ss._setupCodecs(), ss
        },
        _setupCodecs: function() {
          var ss = this || Es,
            Cs = null;
          try {
            Cs = "undefined" !== typeof Audio ? new Audio : null
          } catch (ps) {
            return ss
          }
          if (!Cs || "function" !== typeof Cs.canPlayType) return ss;
          var ts = Cs.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            ks = ss._navigator ? ss._navigator.userAgent : "",
            os = ks.match(/OPR\/([0-6].)/g),
            Ps = os && parseInt(os[0].split("/")[1], 10) < 33,
            Os = -1 !== ks.indexOf("Safari") && -1 === ks.indexOf("Chrome"),
            zs = ks.match(/Version\/(.*?) /),
            hs = Os && zs && parseInt(zs[1], 10) < 15;
          return ss._codecs = {
            mp3: !(Ps || !ts && !Cs.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!ts,
            opus: !!Cs.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Cs.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Cs.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Cs.canPlayType('audio/wav; codecs="1"') || Cs.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Cs.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Cs.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Cs.canPlayType("audio/x-m4a;") || Cs.canPlayType("audio/m4a;") || Cs.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Cs.canPlayType("audio/x-m4b;") || Cs.canPlayType("audio/m4b;") || Cs.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Cs.canPlayType("audio/x-mp4;") || Cs.canPlayType("audio/mp4;") || Cs.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(hs || !Cs.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(hs || !Cs.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Cs.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Cs.canPlayType("audio/x-flac;") || Cs.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ss
        },
        _unlockAudio: function() {
          var ss = this || Es;
          if (!ss._audioUnlocked && ss.ctx) {
            ss._audioUnlocked = !1, ss.autoUnlock = !1, ss._mobileUnloaded || 44100 === ss.ctx.sampleRate || (ss._mobileUnloaded = !0, ss.unload()), ss._scratchBuffer = ss.ctx.createBuffer(1, 1, 22050);
            var Cs = function(ts) {
              for (; ss._html5AudioPool.length < ss.html5PoolSize;) try {
                var ks = new Audio;
                ks._unlocked = !0, ss._releaseHtml5Audio(ks)
              } catch (ts) {
                ss.noAudio = !0;
                break
              }
              for (var os = 0; os < ss._howls.length; os++)
                if (!ss._howls[os]._webAudio)
                  for (var Es = ss._howls[os]._getSoundIds(), Ps = 0; Ps < Es.length; Ps++) {
                    var Os = ss._howls[os]._soundById(Es[Ps]);
                    Os && Os._node && !Os._node._unlocked && (Os._node._unlocked = !0, Os._node.load())
                  }
              ss._autoResume();
              var zs = ss.ctx.createBufferSource();
              zs.buffer = ss._scratchBuffer, zs.connect(ss.ctx.destination), "undefined" === typeof zs.start ? zs.noteOn(0) : zs.start(0), "function" === typeof ss.ctx.resume && ss.ctx.resume(), zs.onended = function() {
                zs.disconnect(0), ss._audioUnlocked = !0, document.removeEventListener("touchstart", Cs, !0), document.removeEventListener("touchend", Cs, !0), document.removeEventListener("click", Cs, !0), document.removeEventListener("keydown", Cs, !0);
                for (var ts = 0; ts < ss._howls.length; ts++) ss._howls[ts]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Cs, !0), document.addEventListener("touchend", Cs, !0), document.addEventListener("click", Cs, !0), document.addEventListener("keydown", Cs, !0), ss
          }
        },
        _obtainHtml5Audio: function() {
          var ss = this || Es;
          if (ss._html5AudioPool.length) return ss._html5AudioPool.pop();
          var Cs = (new Audio).play();
          return Cs && "undefined" !== typeof Promise && (Cs instanceof Promise || "function" === typeof Cs.then) && Cs.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ss) {
          var Cs = this || Es;
          return ss._unlocked && Cs._html5AudioPool.push(ss), Cs
        },
        _autoSuspend: function() {
          var ss = this;
          if (ss.autoSuspend && ss.ctx && "undefined" !== typeof ss.ctx.suspend && Es.usingWebAudio) {
            for (var Cs = 0; Cs < ss._howls.length; Cs++)
              if (ss._howls[Cs]._webAudio)
                for (var ts = 0; ts < ss._howls[Cs]._sounds.length; ts++)
                  if (!ss._howls[Cs]._sounds[ts].tD) return ss;
            return ss._suspendTimer && clearTimeout(ss._suspendTimer), ss._suspendTimer = setTimeout((function() {
              if (ss.autoSuspend) {
                ss._suspendTimer = null, ss.state = "suspending";
                var Cs = function() {
                  ss.state = "suspended", ss._resumeAfterSuspend && (delete ss._resumeAfterSuspend, ss._autoResume())
                };
                ss.ctx.suspend().then(Cs, Cs)
              }
            }), 3e4), ss
          }
        },
        _autoResume: function() {
          var ss = this;
          if (ss.ctx && "undefined" !== typeof ss.ctx.resume && Es.usingWebAudio) return "running" === ss.state && "interrupted" !== ss.ctx.state && ss._suspendTimer ? (clearTimeout(ss._suspendTimer), ss._suspendTimer = null) : "suspended" === ss.state || "running" === ss.state && "interrupted" === ss.ctx.state ? (ss.ctx.resume().then((function() {
            ss.state = "running";
            for (var Cs = 0; Cs < ss._howls.length; Cs++) ss._howls[Cs]._emit("resume")
          })), ss._suspendTimer && (clearTimeout(ss._suspendTimer), ss._suspendTimer = null)) : "suspending" === ss.state && (ss._resumeAfterSuspend = !0), ss
        }
      };
      var Es = new os,
        Ps = function(ss) {
          ss.src && 0 !== ss.src.length ? this.init(ss) : console.error("An array of source files must be passed with any new Howl.")
        };
      Ps.prototype = {
        init: function(ss) {
          var Cs = this;
          return Es.ctx || qs(), Cs._autoplay = ss.autoplay || !1, Cs._format = "string" !== typeof ss.format ? ss.format : [ss.format], Cs._html5 = ss.html5 || !1, Cs._muted = ss.mute || !1, Cs._loop = ss.loop || !1, Cs._pool = ss.pool || 5, Cs._preload = "boolean" !== typeof ss.preload && "metadata" !== ss.preload || ss.preload, Cs._rate = ss.rate || 1, Cs._sprite = ss.sprite || {}, Cs._src = "string" !== typeof ss.src ? ss.src : [ss.src], Cs._volume = void 0 !== ss.volume ? ss.volume : 1, Cs._xhr = {
            method: ss.xhr && ss.xhr.method ? ss.xhr.method : "GET",
            headers: ss.xhr && ss.xhr.headers ? ss.xhr.headers : null,
            withCredentials: !(!ss.xhr || !ss.xhr.withCredentials) && ss.xhr.withCredentials
          }, Cs._duration = 0, Cs._state = "unloaded", Cs._sounds = [], Cs._endTimers = {}, Cs._queue = [], Cs._playLock = !1, Cs._onend = ss.onend ? [{
            Kx: ss.onend
          }] : [], Cs._onfade = ss.onfade ? [{
            Kx: ss.onfade
          }] : [], Cs._onload = ss.onload ? [{
            Kx: ss.onload
          }] : [], Cs._onloaderror = ss.onloaderror ? [{
            Kx: ss.onloaderror
          }] : [], Cs._onplayerror = ss.onplayerror ? [{
            Kx: ss.onplayerror
          }] : [], Cs._onpause = ss.onpause ? [{
            Kx: ss.onpause
          }] : [], Cs._onplay = ss.onplay ? [{
            Kx: ss.onplay
          }] : [], Cs._onstop = ss.onstop ? [{
            Kx: ss.onstop
          }] : [], Cs._onmute = ss.onmute ? [{
            Kx: ss.onmute
          }] : [], Cs._onvolume = ss.onvolume ? [{
            Kx: ss.onvolume
          }] : [], Cs._onrate = ss.onrate ? [{
            Kx: ss.onrate
          }] : [], Cs._onseek = ss.onseek ? [{
            Kx: ss.onseek
          }] : [], Cs._onunlock = ss.onunlock ? [{
            Kx: ss.onunlock
          }] : [], Cs._onresume = [], Cs._webAudio = Es.usingWebAudio && !Cs._html5, "undefined" !== typeof Es.ctx && Es.ctx && Es.autoUnlock && Es._unlockAudio(), Es._howls.push(Cs), Cs._autoplay && Cs._queue.push({
            event: "play",
            action: function() {
              Cs.play()
            }
          }), Cs._preload && "none" !== Cs._preload && Cs.load(), Cs
        },
        load: function() {
          var ss = this,
            Cs = null;
          if (Es.noAudio) ss._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ss._src && (ss._src = [ss._src]);
            for (var ts = 0; ts < ss._src.length; ts++) {
              var ks, os;
              if (ss._format && ss._format[ts]) ks = ss._format[ts];
              else {
                if ("string" !== typeof(os = ss._src[ts])) {
                  ss._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(ks = /^data:audio\/([^;,]+);/i.exec(os)) || (ks = /\.([^.]+)$/.exec(os.split("?", 1)[0])), ks && (ks = ks[1].toLowerCase())
              }
              if (ks || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), ks && Es.codecs(ks)) {
                Cs = ss._src[ts];
                break
              }
            }
            if (Cs) return ss._src = Cs, ss._state = "loading", "https:" === window.location.protocol && "http:" === Cs.slice(0, 5) && (ss._html5 = !0, ss._webAudio = !1), new Os(ss), ss._webAudio && hs(ss), ss;
            ss._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ss, Cs) {
          var ts = this,
            ks = null;
          if ("number" === typeof ss) ks = ss, ss = null;
          else {
            if ("string" === typeof ss && "loaded" === ts._state && !ts._sprite[ss]) return null;
            if ("undefined" === typeof ss && (ss = "__default", !ts._playLock)) {
              for (var os = 0, Ps = 0; Ps < ts._sounds.length; Ps++) ts._sounds[Ps].tD && !ts._sounds[Ps]._ended && (os++, ks = ts._sounds[Ps]._id);
              1 === os ? ss = null : ks = null
            }
          }
          var Os = ks ? ts._soundById(ks) : ts._inactiveSound();
          if (!Os) return null;
          if (ks && !ss && (ss = Os._sprite || "__default"), "loaded" !== ts._state) {
            Os._sprite = ss, Os._ended = !1;
            var zs = Os._id;
            return ts._queue.push({
              event: "play",
              action: function() {
                ts.play(zs)
              }
            }), zs
          }
          if (ks && !Os.tD) return Cs || ts._loadQueue("play"), Os._id;
          ts._webAudio && Es._autoResume();
          var hs = Math.max(0, Os._seek > 0 ? Os._seek : ts._sprite[ss][0] / 1e3),
            ps = Math.max(0, (ts._sprite[ss][0] + ts._sprite[ss][1]) / 1e3 - hs),
            xs = 1e3 * ps / Math.abs(Os._rate),
            Ds = ts._sprite[ss][0] / 1e3,
            qs = (ts._sprite[ss][0] + ts._sprite[ss][1]) / 1e3;
          Os._sprite = ss, Os._ended = !1;
          var fs = function() {
            Os.tD = !1, Os._seek = hs, Os._start = Ds, Os._stop = qs, Os._loop = !(!Os._loop && !ts._sprite[ss][2])
          };
          if (!(hs >= qs)) {
            var Hs = Os._node;
            if (ts._webAudio) {
              var Ts = function() {
                ts._playLock = !1, fs(), ts._refreshBuffer(Os);
                var ss = Os._muted || ts._muted ? 0 : Os._volume;
                Hs.gain.setValueAtTime(ss, Es.ctx.currentTime), Os._playStart = Es.ctx.currentTime, "undefined" === typeof Hs.bufferSource.start ? Os._loop ? Hs.bufferSource.noteGrainOn(0, hs, 86400) : Hs.bufferSource.noteGrainOn(0, hs, ps) : Os._loop ? Hs.bufferSource.start(0, hs, 86400) : Hs.bufferSource.start(0, hs, ps), xs !== 1 / 0 && (ts._endTimers[Os._id] = setTimeout(ts._ended.bind(ts, Os), xs)), Cs || setTimeout((function() {
                  ts._emit("play", Os._id), ts._loadQueue()
                }), 0)
              };
              "running" === Es.state && "interrupted" !== Es.ctx.state ? Ts() : (ts._playLock = !0, ts.once("resume", Ts), ts._clearTimer(Os._id))
            } else {
              var Ms = function() {
                Hs.currentTime = hs, Hs.muted = Os._muted || ts._muted || Es._muted || Hs.muted, Hs.volume = Os._volume * Es.volume(), Hs.playbackRate = Os._rate;
                try {
                  var ks = Hs.play();
                  if (ks && "undefined" !== typeof Promise && (ks instanceof Promise || "function" === typeof ks.then) ? (ts._playLock = !0, fs(), ks.then((function() {
                      ts._playLock = !1, Hs._unlocked = !0, Cs ? ts._loadQueue() : ts._emit("play", Os._id)
                    })).catch((function() {
                      ts._playLock = !1, ts._emit("playerror", Os._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Os._ended = !0, Os.tD = !0
                    }))) : Cs || (ts._playLock = !1, fs(), ts._emit("play", Os._id)), Hs.playbackRate = Os._rate, Hs.paused) return void ts._emit("playerror", Os._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ss || Os._loop ? ts._endTimers[Os._id] = setTimeout(ts._ended.bind(ts, Os), xs) : (ts._endTimers[Os._id] = function() {
                    ts._ended(Os), Hs.removeEventListener("ended", ts._endTimers[Os._id], !1)
                  }, Hs.addEventListener("ended", ts._endTimers[Os._id], !1))
                } catch (os) {
                  ts._emit("playerror", Os._id, os)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Hs.src && (Hs.src = ts._src, Hs.load());
              var ws = window && window.ejecta || !Hs.readyState && Es._navigator.isCocoonJS;
              if (Hs.readyState >= 3 || ws) Ms();
              else {
                ts._playLock = !0, ts._state = "loading";
                var Xs = function() {
                  ts._state = "loaded", Ms(), Hs.removeEventListener(Es._canPlayEvent, Xs, !1)
                };
                Hs.addEventListener(Es._canPlayEvent, Xs, !1), ts._clearTimer(Os._id)
              }
            }
            return Os._id
          }
          ts._ended(Os)
        },
        pause: function(ss) {
          var Cs = this;
          if ("loaded" !== Cs._state || Cs._playLock) return Cs._queue.push({
            event: "pause",
            action: function() {
              Cs.pause(ss)
            }
          }), Cs;
          for (var ts = Cs._getSoundIds(ss), ks = 0; ks < ts.length; ks++) {
            Cs._clearTimer(ts[ks]);
            var os = Cs._soundById(ts[ks]);
            if (os && !os.tD && (os._seek = Cs.seek(ts[ks]), os._rateSeek = 0, os.tD = !0, Cs._stopFade(ts[ks]), os._node))
              if (Cs._webAudio) {
                if (!os._node.bufferSource) continue;
                "undefined" === typeof os._node.bufferSource.stop ? os._node.bufferSource.noteOff(0) : os._node.bufferSource.stop(0), Cs._cleanBuffer(os._node)
              } else isNaN(os._node.duration) && os._node.duration !== 1 / 0 || os._node.pause();
            arguments[1] || Cs._emit("pause", os ? os._id : null)
          }
          return Cs
        },
        stop: function(ss, Cs) {
          var ts = this;
          if ("loaded" !== ts._state || ts._playLock) return ts._queue.push({
            event: "stop",
            action: function() {
              ts.stop(ss)
            }
          }), ts;
          for (var ks = ts._getSoundIds(ss), os = 0; os < ks.length; os++) {
            ts._clearTimer(ks[os]);
            var Es = ts._soundById(ks[os]);
            Es && (Es._seek = Es._start || 0, Es._rateSeek = 0, Es.tD = !0, Es._ended = !0, ts._stopFade(ks[os]), Es._node && (ts._webAudio ? Es._node.bufferSource && ("undefined" === typeof Es._node.bufferSource.stop ? Es._node.bufferSource.noteOff(0) : Es._node.bufferSource.stop(0), ts._cleanBuffer(Es._node)) : isNaN(Es._node.duration) && Es._node.duration !== 1 / 0 || (Es._node.currentTime = Es._start || 0, Es._node.pause(), Es._node.duration === 1 / 0 && ts._clearSound(Es._node))), Cs || ts._emit("stop", Es._id))
          }
          return ts
        },
        mute: function(ss, Cs) {
          var ts = this;
          if ("loaded" !== ts._state || ts._playLock) return ts._queue.push({
            event: "mute",
            action: function() {
              ts.mute(ss, Cs)
            }
          }), ts;
          if ("undefined" === typeof Cs) {
            if ("boolean" !== typeof ss) return ts._muted;
            ts._muted = ss
          }
          for (var ks = ts._getSoundIds(Cs), os = 0; os < ks.length; os++) {
            var Ps = ts._soundById(ks[os]);
            Ps && (Ps._muted = ss, Ps._interval && ts._stopFade(Ps._id), ts._webAudio && Ps._node ? Ps._node.gain.setValueAtTime(ss ? 0 : Ps._volume, Es.ctx.currentTime) : Ps._node && (Ps._node.muted = !!Es._muted || ss), ts._emit("mute", Ps._id))
          }
          return ts
        },
        volume: function() {
          var ss, Cs, ts, ks = this,
            os = arguments;
          if (0 === os.length) return ks._volume;
          if (1 === os.length || 2 === os.length && "undefined" === typeof os[1] ? ks._getSoundIds().indexOf(os[0]) >= 0 ? Cs = parseInt(os[0], 10) : ss = parseFloat(os[0]) : os.length >= 2 && (ss = parseFloat(os[0]), Cs = parseInt(os[1], 10)), !("undefined" !== typeof ss && ss >= 0 && ss <= 1)) return (ts = Cs ? ks._soundById(Cs) : ks._sounds[0]) ? ts._volume : 0;
          if ("loaded" !== ks._state || ks._playLock) return ks._queue.push({
            event: "volume",
            action: function() {
              ks.volume.apply(ks, os)
            }
          }), ks;
          "undefined" === typeof Cs && (ks._volume = ss), Cs = ks._getSoundIds(Cs);
          for (var Ps = 0; Ps < Cs.length; Ps++)(ts = ks._soundById(Cs[Ps])) && (ts._volume = ss, os[2] || ks._stopFade(Cs[Ps]), ks._webAudio && ts._node && !ts._muted ? ts._node.gain.setValueAtTime(ss, Es.ctx.currentTime) : ts._node && !ts._muted && (ts._node.volume = ss * Es.volume()), ks._emit("volume", ts._id));
          return ks
        },
        fade: function(ss, Cs, ts, ks) {
          var os = this;
          if ("loaded" !== os._state || os._playLock) return os._queue.push({
            event: "fade",
            action: function() {
              os.fade(ss, Cs, ts, ks)
            }
          }), os;
          ss = Math.min(Math.max(0, parseFloat(ss)), 1), Cs = Math.min(Math.max(0, parseFloat(Cs)), 1), ts = parseFloat(ts), os.volume(ss, ks);
          for (var Ps = os._getSoundIds(ks), Os = 0; Os < Ps.length; Os++) {
            var zs = os._soundById(Ps[Os]);
            if (zs) {
              if (ks || os._stopFade(Ps[Os]), os._webAudio && !zs._muted) {
                var hs = Es.ctx.currentTime,
                  ps = hs + ts / 1e3;
                zs._volume = ss, zs._node.gain.setValueAtTime(ss, hs), zs._node.gain.linearRampToValueAtTime(Cs, ps)
              }
              os._startFadeInterval(zs, ss, Cs, ts, Ps[Os], "undefined" === typeof ks)
            }
          }
          return os
        },
        _startFadeInterval: function(ss, Cs, ts, ks, os, Es) {
          var Ps = this,
            Os = Cs,
            zs = ts - Cs,
            hs = Math.abs(zs / .01),
            ps = Math.max(4, hs > 0 ? ks / hs : ks),
            xs = Date.now();
          ss._fadeTo = ts, ss._interval = setInterval((function() {
            var os = (Date.now() - xs) / ks;
            xs = Date.now(), Os += zs * os, Os = Math.round(100 * Os) / 100, Os = zs < 0 ? Math.max(ts, Os) : Math.min(ts, Os), Ps._webAudio ? ss._volume = Os : Ps.volume(Os, ss._id, !0), Es && (Ps._volume = Os), (ts < Cs && Os <= ts || ts > Cs && Os >= ts) && (clearInterval(ss._interval), ss._interval = null, ss._fadeTo = null, Ps.volume(ts, ss._id), Ps._emit("fade", ss._id))
          }), ps)
        },
        _stopFade: function(ss) {
          var Cs = this,
            ts = Cs._soundById(ss);
          return ts && ts._interval && (Cs._webAudio && ts._node.gain.cancelScheduledValues(Es.ctx.currentTime), clearInterval(ts._interval), ts._interval = null, Cs.volume(ts._fadeTo, ss), ts._fadeTo = null, Cs._emit("fade", ss)), Cs
        },
        loop: function() {
          var ss, Cs, ts, ks = this,
            os = arguments;
          if (0 === os.length) return ks._loop;
          if (1 === os.length) {
            if ("boolean" !== typeof os[0]) return !!(ts = ks._soundById(parseInt(os[0], 10))) && ts._loop;
            ss = os[0], ks._loop = ss
          } else 2 === os.length && (ss = os[0], Cs = parseInt(os[1], 10));
          for (var Es = ks._getSoundIds(Cs), Ps = 0; Ps < Es.length; Ps++)(ts = ks._soundById(Es[Ps])) && (ts._loop = ss, ks._webAudio && ts._node && ts._node.bufferSource && (ts._node.bufferSource.loop = ss, ss && (ts._node.bufferSource.loopStart = ts._start || 0, ts._node.bufferSource.loopEnd = ts._stop, ks.playing(Es[Ps]) && (ks.pause(Es[Ps], !0), ks.play(Es[Ps], !0)))));
          return ks
        },
        rate: function() {
          var ss, Cs, ts, ks = this,
            os = arguments;
          if (0 === os.length) Cs = ks._sounds[0]._id;
          else if (1 === os.length) {
            ks._getSoundIds().indexOf(os[0]) >= 0 ? Cs = parseInt(os[0], 10) : ss = parseFloat(os[0])
          } else 2 === os.length && (ss = parseFloat(os[0]), Cs = parseInt(os[1], 10));
          if ("number" !== typeof ss) return (ts = ks._soundById(Cs)) ? ts._rate : ks._rate;
          if ("loaded" !== ks._state || ks._playLock) return ks._queue.push({
            event: "rate",
            action: function() {
              ks.rate.apply(ks, os)
            }
          }), ks;
          "undefined" === typeof Cs && (ks._rate = ss), Cs = ks._getSoundIds(Cs);
          for (var Ps = 0; Ps < Cs.length; Ps++)
            if (ts = ks._soundById(Cs[Ps])) {
              ks.playing(Cs[Ps]) && (ts._rateSeek = ks.seek(Cs[Ps]), ts._playStart = ks._webAudio ? Es.ctx.currentTime : ts._playStart), ts._rate = ss, ks._webAudio && ts._node && ts._node.bufferSource ? ts._node.bufferSource.playbackRate.setValueAtTime(ss, Es.ctx.currentTime) : ts._node && (ts._node.playbackRate = ss);
              var Os = ks.seek(Cs[Ps]),
                zs = 1e3 * ((ks._sprite[ts._sprite][0] + ks._sprite[ts._sprite][1]) / 1e3 - Os) / Math.abs(ts._rate);
              !ks._endTimers[Cs[Ps]] && ts.tD || (ks._clearTimer(Cs[Ps]), ks._endTimers[Cs[Ps]] = setTimeout(ks._ended.bind(ks, ts), zs)), ks._emit("rate", ts._id)
            } return ks
        },
        seek: function() {
          var ss, Cs, ts = this,
            ks = arguments;
          if (0 === ks.length) ts._sounds.length && (Cs = ts._sounds[0]._id);
          else if (1 === ks.length) {
            ts._getSoundIds().indexOf(ks[0]) >= 0 ? Cs = parseInt(ks[0], 10) : ts._sounds.length && (Cs = ts._sounds[0]._id, ss = parseFloat(ks[0]))
          } else 2 === ks.length && (ss = parseFloat(ks[0]), Cs = parseInt(ks[1], 10));
          if ("undefined" === typeof Cs) return 0;
          if ("number" === typeof ss && ("loaded" !== ts._state || ts._playLock)) return ts._queue.push({
            event: "seek",
            action: function() {
              ts.seek.apply(ts, ks)
            }
          }), ts;
          var os = ts._soundById(Cs);
          if (os) {
            if (!("number" === typeof ss && ss >= 0)) {
              if (ts._webAudio) {
                var Ps = ts.playing(Cs) ? Es.ctx.currentTime - os._playStart : 0,
                  Os = os._rateSeek ? os._rateSeek - os._seek : 0;
                return os._seek + (Os + Ps * Math.abs(os._rate))
              }
              return os._node.currentTime
            }
            var zs = ts.playing(Cs);
            zs && ts.pause(Cs, !0), os._seek = ss, os._ended = !1, ts._clearTimer(Cs), ts._webAudio || !os._node || isNaN(os._node.duration) || (os._node.currentTime = ss);
            var hs = function() {
              zs && ts.play(Cs, !0), ts._emit("seek", Cs)
            };
            if (zs && !ts._webAudio) {
              var ps = function() {
                ts._playLock ? setTimeout(ps, 0) : hs()
              };
              setTimeout(ps, 0)
            } else hs()
          }
          return ts
        },
        playing: function(ss) {
          var Cs = this;
          if ("number" === typeof ss) {
            var ts = Cs._soundById(ss);
            return !!ts && !ts.tD
          }
          for (var ks = 0; ks < Cs._sounds.length; ks++)
            if (!Cs._sounds[ks].tD) return !0;
          return !1
        },
        duration: function(ss) {
          var Cs = this,
            ts = Cs._duration,
            ks = Cs._soundById(ss);
          return ks && (ts = Cs._sprite[ks._sprite][1] / 1e3), ts
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ss = this, Cs = ss._sounds, ts = 0; ts < Cs.length; ts++) Cs[ts].tD || ss.stop(Cs[ts]._id), ss._webAudio || (ss._clearSound(Cs[ts]._node), Cs[ts]._node.removeEventListener("error", Cs[ts]._errorFn, !1), Cs[ts]._node.removeEventListener(Es._canPlayEvent, Cs[ts]._loadFn, !1), Cs[ts]._node.removeEventListener("ended", Cs[ts]._endFn, !1), Es._releaseHtml5Audio(Cs[ts]._node)), delete Cs[ts]._node, ss._clearTimer(Cs[ts]._id);
          var ks = Es._howls.indexOf(ss);
          ks >= 0 && Es._howls.splice(ks, 1);
          var os = !0;
          for (ts = 0; ts < Es._howls.length; ts++)
            if (Es._howls[ts]._src === ss._src || ss._src.indexOf(Es._howls[ts]._src) >= 0) {
              os = !1;
              break
            } return zs && os && delete zs[ss._src], Es.noAudio = !1, ss._state = "unloaded", ss._sounds = [], ss = null, null
        },
        on: function(ss, Cs, ts, ks) {
          var os = this["_on" + ss];
          return "function" === typeof Cs && os.push(ks ? {
            id: ts,
            Kx: Cs,
            once: ks
          } : {
            id: ts,
            Kx: Cs
          }), this
        },
        off: function(ss, Cs, ts) {
          var ks = this,
            os = ks["_on" + ss],
            Es = 0;
          if ("number" === typeof Cs && (ts = Cs, Cs = null), Cs || ts)
            for (Es = 0; Es < os.length; Es++) {
              var Ps = ts === os[Es].id;
              if (Cs === os[Es].Kx && Ps || !Cs && Ps) {
                os.splice(Es, 1);
                break
              }
            } else if (ss) ks["_on" + ss] = [];
            else {
              var Os = Object.keys(ks);
              for (Es = 0; Es < Os.length; Es++) 0 === Os[Es].indexOf("_on") && Array.isArray(ks[Os[Es]]) && (ks[Os[Es]] = [])
            } return ks
        },
        once: function(ss, Cs, ts) {
          return this.on(ss, Cs, ts, 1), this
        },
        _emit: function(ss, Cs, ts) {
          for (var ks = this, os = ks["_on" + ss], Es = os.length - 1; Es >= 0; Es--) os[Es].id && os[Es].id !== Cs && "load" !== ss || (setTimeout(function(ss) {
            ss.call(this, Cs, ts)
          }.bind(ks, os[Es].Kx), 0), os[Es].once && ks.off(ss, os[Es].Kx, os[Es].id));
          return ks._loadQueue(ss), ks
        },
        _loadQueue: function(ss) {
          var Cs = this;
          if (Cs._queue.length > 0) {
            var ts = Cs._queue[0];
            ts.event === ss && (Cs._queue.shift(), Cs._loadQueue()), ss || ts.action()
          }
          return Cs
        },
        _ended: function(ss) {
          var Cs = this,
            ts = ss._sprite;
          if (!Cs._webAudio && ss._node && !ss._node.paused && !ss._node.ended && ss._node.currentTime < ss._stop) return setTimeout(Cs._ended.bind(Cs, ss), 100), Cs;
          var ks = !(!ss._loop && !Cs._sprite[ts][2]);
          if (Cs._emit("end", ss._id), !Cs._webAudio && ks && Cs.stop(ss._id, !0).play(ss._id), Cs._webAudio && ks) {
            Cs._emit("play", ss._id), ss._seek = ss._start || 0, ss._rateSeek = 0, ss._playStart = Es.ctx.currentTime;
            var os = 1e3 * (ss._stop - ss._start) / Math.abs(ss._rate);
            Cs._endTimers[ss._id] = setTimeout(Cs._ended.bind(Cs, ss), os)
          }
          return Cs._webAudio && !ks && (ss.tD = !0, ss._ended = !0, ss._seek = ss._start || 0, ss._rateSeek = 0, Cs._clearTimer(ss._id), Cs._cleanBuffer(ss._node), Es._autoSuspend()), Cs._webAudio || ks || Cs.stop(ss._id, !0), Cs
        },
        _clearTimer: function(ss) {
          var Cs = this;
          if (Cs._endTimers[ss]) {
            if ("function" !== typeof Cs._endTimers[ss]) clearTimeout(Cs._endTimers[ss]);
            else {
              var ts = Cs._soundById(ss);
              ts && ts._node && ts._node.removeEventListener("ended", Cs._endTimers[ss], !1)
            }
            delete Cs._endTimers[ss]
          }
          return Cs
        },
        _soundById: function(ss) {
          for (var Cs = this, ts = 0; ts < Cs._sounds.length; ts++)
            if (ss === Cs._sounds[ts]._id) return Cs._sounds[ts];
          return null
        },
        _inactiveSound: function() {
          var ss = this;
          ss._drain();
          for (var Cs = 0; Cs < ss._sounds.length; Cs++)
            if (ss._sounds[Cs]._ended) return ss._sounds[Cs].reset();
          return new Os(ss)
        },
        _drain: function() {
          var ss = this,
            Cs = ss._pool,
            ts = 0,
            ks = 0;
          if (!(ss._sounds.length < Cs)) {
            for (ks = 0; ks < ss._sounds.length; ks++) ss._sounds[ks]._ended && ts++;
            for (ks = ss._sounds.length - 1; ks >= 0; ks--) {
              if (ts <= Cs) return;
              ss._sounds[ks]._ended && (ss._webAudio && ss._sounds[ks]._node && ss._sounds[ks]._node.disconnect(0), ss._sounds.splice(ks, 1), ts--)
            }
          }
        },
        _getSoundIds: function(ss) {
          if ("undefined" === typeof ss) {
            for (var Cs = [], ts = 0; ts < this._sounds.length; ts++) Cs.push(this._sounds[ts]._id);
            return Cs
          }
          return [ss]
        },
        _refreshBuffer: function(ss) {
          return ss._node.bufferSource = Es.ctx.createBufferSource(), ss._node.bufferSource.buffer = zs[this._src], ss._panner ? ss._node.bufferSource.connect(ss._panner) : ss._node.bufferSource.connect(ss._node), ss._node.bufferSource.loop = ss._loop, ss._loop && (ss._node.bufferSource.loopStart = ss._start || 0, ss._node.bufferSource.loopEnd = ss._stop || 0), ss._node.bufferSource.playbackRate.setValueAtTime(ss._rate, Es.ctx.currentTime), this
        },
        _cleanBuffer: function(ss) {
          var Cs = Es._navigator && Es._navigator.vendor.indexOf("Apple") >= 0;
          if (Es._scratchBuffer && ss.bufferSource && (ss.bufferSource.onended = null, ss.bufferSource.disconnect(0), Cs)) try {
            ss.bufferSource.buffer = Es._scratchBuffer
          } catch (ts) {}
          return ss.bufferSource = null, this
        },
        _clearSound: function(ss) {
          /MSIE |Trident\//.test(Es._navigator && Es._navigator.userAgent) || (ss.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Os = function(ss) {
        this._parent = ss, this.init()
      };
      Os.prototype = {
        init: function() {
          var ss = this,
            Cs = ss._parent;
          return ss._muted = Cs._muted, ss._loop = Cs._loop, ss._volume = Cs._volume, ss._rate = Cs._rate, ss._seek = 0, ss.tD = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Es._counter, Cs._sounds.push(ss), ss.create(), ss
        },
        create: function() {
          var ss = this,
            Cs = ss._parent,
            ts = Es._muted || ss._muted || ss._parent._muted ? 0 : ss._volume;
          return Cs._webAudio ? (ss._node = "undefined" === typeof Es.ctx.createGain ? Es.ctx.createGainNode() : Es.ctx.createGain(), ss._node.gain.setValueAtTime(ts, Es.ctx.currentTime), ss._node.paused = !0, ss._node.connect(Es.masterGain)) : Es.noAudio || (ss._node = Es._obtainHtml5Audio(), ss._errorFn = ss._errorListener.bind(ss), ss._node.addEventListener("error", ss._errorFn, !1), ss._loadFn = ss._loadListener.bind(ss), ss._node.addEventListener(Es._canPlayEvent, ss._loadFn, !1), ss._endFn = ss._endListener.bind(ss), ss._node.addEventListener("ended", ss._endFn, !1), ss._node.src = Cs._src, ss._node.preload = !0 === Cs._preload ? "auto" : Cs._preload, ss._node.volume = ts * Es.volume(), ss._node.load()), ss
        },
        reset: function() {
          var ss = this,
            Cs = ss._parent;
          return ss._muted = Cs._muted, ss._loop = Cs._loop, ss._volume = Cs._volume, ss._rate = Cs._rate, ss._seek = 0, ss._rateSeek = 0, ss.tD = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++Es._counter, ss
        },
        _errorListener: function() {
          var ss = this;
          ss._parent._emit("loaderror", ss._id, ss._node.error ? ss._node.error.code : 0), ss._node.removeEventListener("error", ss._errorFn, !1)
        },
        _loadListener: function() {
          var ss = this,
            Cs = ss._parent;
          Cs._duration = Math.ceil(10 * ss._node.duration) / 10, 0 === Object.keys(Cs._sprite).length && (Cs._sprite = {
            __default: [0, 1e3 * Cs._duration]
          }), "loaded" !== Cs._state && (Cs._state = "loaded", Cs._emit("load"), Cs._loadQueue()), ss._node.removeEventListener(Es._canPlayEvent, ss._loadFn, !1)
        },
        _endListener: function() {
          var ss = this,
            Cs = ss._parent;
          Cs._duration === 1 / 0 && (Cs._duration = Math.ceil(10 * ss._node.duration) / 10, Cs._sprite.__default[1] === 1 / 0 && (Cs._sprite.__default[1] = 1e3 * Cs._duration), Cs._ended(ss)), ss._node.removeEventListener("ended", ss._endFn, !1)
        }
      };
      var zs = {},
        hs = function(ss) {
          var Cs = ss._src;
          if (zs[Cs]) return ss._duration = zs[Cs].duration, void Ds(ss);
          if (/^data:[^;]+;base64,/.test(Cs)) {
            for (var ts = atob(Cs.split(",")[1]), ks = new Uint8Array(ts.length), os = 0; os < ts.length; ++os) ks[os] = ts.charCodeAt(os);
            xs(ks.buffer, ss)
          } else {
            var Es = new XMLHttpRequest;
            Es.open(ss._xhr.method, Cs, !0), Es.withCredentials = ss._xhr.withCredentials, Es.responseType = "arraybuffer", ss._xhr.headers && Object.keys(ss._xhr.headers).forEach((function(Cs) {
              Es.setRequestHeader(Cs, ss._xhr.headers[Cs])
            })), Es.onload = function() {
              var Cs = (Es.status + "")[0];
              "0" === Cs || "2" === Cs || "3" === Cs ? xs(Es.response, ss) : ss._emit("loaderror", null, "Failed loading audio file with status: " + Es.status + ".")
            }, Es.onerror = function() {
              ss._webAudio && (ss._html5 = !0, ss._webAudio = !1, ss._sounds = [], delete zs[Cs], ss.load())
            }, ps(Es)
          }
        },
        ps = function(ss) {
          try {
            ss.send()
          } catch (Cs) {
            ss.onerror()
          }
        },
        xs = function(ss, Cs) {
          var ts = function() {
              Cs._emit("loaderror", null, "Decoding audio data failed.")
            },
            ks = function(ss) {
              ss && Cs._sounds.length > 0 ? (zs[Cs._src] = ss, Ds(Cs, ss)) : ts()
            };
          "undefined" !== typeof Promise && 1 === Es.ctx.decodeAudioData.length ? Es.ctx.decodeAudioData(ss).then(ks).catch(ts) : Es.ctx.decodeAudioData(ss, ks, ts)
        },
        Ds = function(ss, Cs) {
          Cs && !ss._duration && (ss._duration = Cs.duration), 0 === Object.keys(ss._sprite).length && (ss._sprite = {
            __default: [0, 1e3 * ss._duration]
          }), "loaded" !== ss._state && (ss._state = "loaded", ss._emit("load"), ss._loadQueue())
        },
        qs = function() {
          if (Es.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Es.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Es.ctx = new webkitAudioContext : Es.usingWebAudio = !1
            } catch (os) {
              Es.usingWebAudio = !1
            }
            Es.ctx || (Es.usingWebAudio = !1);
            var ss = /iP(hone|od|ad)/.test(Es._navigator && Es._navigator.platform),
              Cs = Es._navigator && Es._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              ts = Cs ? parseInt(Cs[1], 10) : null;
            if (ss && ts && ts < 9) {
              var ks = /safari/.test(Es._navigator && Es._navigator.userAgent.toLowerCase());
              Es._navigator && !ks && (Es.usingWebAudio = !1)
            }
            Es.usingWebAudio && (Es.masterGain = "undefined" === typeof Es.ctx.createGain ? Es.ctx.createGainNode() : Es.ctx.createGain(), Es.masterGain.gain.setValueAtTime(Es._muted ? 0 : Es._volume, Es.ctx.currentTime), Es.masterGain.connect(Es.ctx.destination)), Es._setup()
          }
        };
      void 0 === (ks = function() {
        return {
          Howler: Es,
          Howl: Ps
        }
      }.apply(Cs, [])) || (ss.exports = ks), Cs.Howler = Es, Cs.Howl = Ps, "undefined" !== typeof ts.g ? (ts.g.HowlerGlobal = os, ts.g.Howler = Es, ts.g.Howl = Ps, ts.g.Sound = Os) : "undefined" !== typeof window && (window.HowlerGlobal = os, window.Howler = Es, window.Howl = Ps, window.Sound = Os)
    }(),
    function() {
      var ss;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ss) {
        var Cs = this;
        if (!Cs.ctx || !Cs.ctx.listener) return Cs;
        for (var ts = Cs._howls.length - 1; ts >= 0; ts--) Cs._howls[ts].stereo(ss);
        return Cs
      }, HowlerGlobal.prototype.pos = function(ss, Cs, ts) {
        var ks = this;
        return ks.ctx && ks.ctx.listener ? (Cs = "number" !== typeof Cs ? ks._pos[1] : Cs, ts = "number" !== typeof ts ? ks._pos[2] : ts, "number" !== typeof ss ? ks._pos : (ks._pos = [ss, Cs, ts], "undefined" !== typeof ks.ctx.listener.positionX ? (ks.ctx.listener.positionX.setTargetAtTime(ks._pos[0], Howler.ctx.currentTime, .1), ks.ctx.listener.positionY.setTargetAtTime(ks._pos[1], Howler.ctx.currentTime, .1), ks.ctx.listener.positionZ.setTargetAtTime(ks._pos[2], Howler.ctx.currentTime, .1)) : ks.ctx.listener.setPosition(ks._pos[0], ks._pos[1], ks._pos[2]), ks)) : ks
      }, HowlerGlobal.prototype.orientation = function(ss, Cs, ts, ks, os, Es) {
        var Ps = this;
        if (!Ps.ctx || !Ps.ctx.listener) return Ps;
        var Os = Ps._orientation;
        return Cs = "number" !== typeof Cs ? Os[1] : Cs, ts = "number" !== typeof ts ? Os[2] : ts, ks = "number" !== typeof ks ? Os[3] : ks, os = "number" !== typeof os ? Os[4] : os, Es = "number" !== typeof Es ? Os[5] : Es, "number" !== typeof ss ? Os : (Ps._orientation = [ss, Cs, ts, ks, os, Es], "undefined" !== typeof Ps.ctx.listener.forwardX ? (Ps.ctx.listener.forwardX.setTargetAtTime(ss, Howler.ctx.currentTime, .1), Ps.ctx.listener.forwardY.setTargetAtTime(Cs, Howler.ctx.currentTime, .1), Ps.ctx.listener.forwardZ.setTargetAtTime(ts, Howler.ctx.currentTime, .1), Ps.ctx.listener.upX.setTargetAtTime(ks, Howler.ctx.currentTime, .1), Ps.ctx.listener.upY.setTargetAtTime(os, Howler.ctx.currentTime, .1), Ps.ctx.listener.upZ.setTargetAtTime(Es, Howler.ctx.currentTime, .1)) : Ps.ctx.listener.setOrientation(ss, Cs, ts, ks, os, Es), Ps)
      }, Howl.prototype.init = (ss = Howl.prototype.init, function(Cs) {
        var ts = this;
        return ts._orientation = Cs.orientation || [1, 0, 0], ts._stereo = Cs.stereo || null, ts._pos = Cs.pos || null, ts._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Cs.coneInnerAngle ? Cs.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Cs.coneOuterAngle ? Cs.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Cs.coneOuterGain ? Cs.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Cs.distanceModel ? Cs.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Cs.maxDistance ? Cs.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Cs.panningModel ? Cs.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Cs.refDistance ? Cs.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Cs.rolloffFactor ? Cs.rolloffFactor : 1
        }, ts._onstereo = Cs.onstereo ? [{
          Kx: Cs.onstereo
        }] : [], ts._onpos = Cs.onpos ? [{
          Kx: Cs.onpos
        }] : [], ts._onorientation = Cs.onorientation ? [{
          Kx: Cs.onorientation
        }] : [], ss.call(this, Cs)
      }), Howl.prototype.stereo = function(ss, ts) {
        var ks = this;
        if (!ks._webAudio) return ks;
        if ("loaded" !== ks._state) return ks._queue.push({
          event: "stereo",
          action: function() {
            ks.stereo(ss, ts)
          }
        }), ks;
        var os = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof ts) {
          if ("number" !== typeof ss) return ks._stereo;
          ks._stereo = ss, ks._pos = [ss, 0, 0]
        }
        for (var Es = ks._getSoundIds(ts), Ps = 0; Ps < Es.length; Ps++) {
          var Os = ks._soundById(Es[Ps]);
          if (Os) {
            if ("number" !== typeof ss) return Os._stereo;
            Os._stereo = ss, Os._pos = [ss, 0, 0], Os._node && (Os._pannerAttr.panningModel = "equalpower", Os._panner && Os._panner.pan || Cs(Os, os), "spatial" === os ? "undefined" !== typeof Os._panner.positionX ? (Os._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), Os._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Os._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Os._panner.setPosition(ss, 0, 0) : Os._panner.pan.setValueAtTime(ss, Howler.ctx.currentTime)), ks._emit("stereo", Os._id)
          }
        }
        return ks
      }, Howl.prototype.pos = function(ss, ts, ks, os) {
        var Es = this;
        if (!Es._webAudio) return Es;
        if ("loaded" !== Es._state) return Es._queue.push({
          event: "pos",
          action: function() {
            Es.pos(ss, ts, ks, os)
          }
        }), Es;
        if (ts = "number" !== typeof ts ? 0 : ts, ks = "number" !== typeof ks ? -.5 : ks, "undefined" === typeof os) {
          if ("number" !== typeof ss) return Es._pos;
          Es._pos = [ss, ts, ks]
        }
        for (var Ps = Es._getSoundIds(os), Os = 0; Os < Ps.length; Os++) {
          var zs = Es._soundById(Ps[Os]);
          if (zs) {
            if ("number" !== typeof ss) return zs._pos;
            zs._pos = [ss, ts, ks], zs._node && (zs._panner && !zs._panner.pan || Cs(zs, "spatial"), "undefined" !== typeof zs._panner.positionX ? (zs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), zs._panner.positionY.setValueAtTime(ts, Howler.ctx.currentTime), zs._panner.positionZ.setValueAtTime(ks, Howler.ctx.currentTime)) : zs._panner.setPosition(ss, ts, ks)), Es._emit("pos", zs._id)
          }
        }
        return Es
      }, Howl.prototype.orientation = function(ss, ts, ks, os) {
        var Es = this;
        if (!Es._webAudio) return Es;
        if ("loaded" !== Es._state) return Es._queue.push({
          event: "orientation",
          action: function() {
            Es.orientation(ss, ts, ks, os)
          }
        }), Es;
        if (ts = "number" !== typeof ts ? Es._orientation[1] : ts, ks = "number" !== typeof ks ? Es._orientation[2] : ks, "undefined" === typeof os) {
          if ("number" !== typeof ss) return Es._orientation;
          Es._orientation = [ss, ts, ks]
        }
        for (var Ps = Es._getSoundIds(os), Os = 0; Os < Ps.length; Os++) {
          var zs = Es._soundById(Ps[Os]);
          if (zs) {
            if ("number" !== typeof ss) return zs._orientation;
            zs._orientation = [ss, ts, ks], zs._node && (zs._panner || (zs._pos || (zs._pos = Es._pos || [0, 0, -.5]), Cs(zs, "spatial")), "undefined" !== typeof zs._panner.orientationX ? (zs._panner.orientationX.setValueAtTime(ss, Howler.ctx.currentTime), zs._panner.orientationY.setValueAtTime(ts, Howler.ctx.currentTime), zs._panner.orientationZ.setValueAtTime(ks, Howler.ctx.currentTime)) : zs._panner.setOrientation(ss, ts, ks)), Es._emit("orientation", zs._id)
          }
        }
        return Es
      }, Howl.prototype.pannerAttr = function() {
        var ss, ts, ks, os = this,
          Es = arguments;
        if (!os._webAudio) return os;
        if (0 === Es.length) return os._pannerAttr;
        if (1 === Es.length) {
          if ("object" !== typeof Es[0]) return (ks = os._soundById(parseInt(Es[0], 10))) ? ks._pannerAttr : os._pannerAttr;
          ss = Es[0], "undefined" === typeof ts && (ss.pannerAttr || (ss.pannerAttr = {
            coneInnerAngle: ss.coneInnerAngle,
            coneOuterAngle: ss.coneOuterAngle,
            coneOuterGain: ss.coneOuterGain,
            distanceModel: ss.distanceModel,
            maxDistance: ss.maxDistance,
            refDistance: ss.refDistance,
            rolloffFactor: ss.rolloffFactor,
            panningModel: ss.panningModel
          }), os._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ss.pannerAttr.coneInnerAngle ? ss.pannerAttr.coneInnerAngle : os._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ss.pannerAttr.coneOuterAngle ? ss.pannerAttr.coneOuterAngle : os._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ss.pannerAttr.coneOuterGain ? ss.pannerAttr.coneOuterGain : os._coneOuterGain,
            distanceModel: "undefined" !== typeof ss.pannerAttr.distanceModel ? ss.pannerAttr.distanceModel : os._distanceModel,
            maxDistance: "undefined" !== typeof ss.pannerAttr.maxDistance ? ss.pannerAttr.maxDistance : os._maxDistance,
            refDistance: "undefined" !== typeof ss.pannerAttr.refDistance ? ss.pannerAttr.refDistance : os._refDistance,
            rolloffFactor: "undefined" !== typeof ss.pannerAttr.rolloffFactor ? ss.pannerAttr.rolloffFactor : os._rolloffFactor,
            panningModel: "undefined" !== typeof ss.pannerAttr.panningModel ? ss.pannerAttr.panningModel : os._panningModel
          })
        } else 2 === Es.length && (ss = Es[0], ts = parseInt(Es[1], 10));
        for (var Ps = os._getSoundIds(ts), Os = 0; Os < Ps.length; Os++)
          if (ks = os._soundById(Ps[Os])) {
            var zs = ks._pannerAttr;
            zs = {
              coneInnerAngle: "undefined" !== typeof ss.coneInnerAngle ? ss.coneInnerAngle : zs.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ss.coneOuterAngle ? ss.coneOuterAngle : zs.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ss.coneOuterGain ? ss.coneOuterGain : zs.coneOuterGain,
              distanceModel: "undefined" !== typeof ss.distanceModel ? ss.distanceModel : zs.distanceModel,
              maxDistance: "undefined" !== typeof ss.maxDistance ? ss.maxDistance : zs.maxDistance,
              refDistance: "undefined" !== typeof ss.refDistance ? ss.refDistance : zs.refDistance,
              rolloffFactor: "undefined" !== typeof ss.rolloffFactor ? ss.rolloffFactor : zs.rolloffFactor,
              panningModel: "undefined" !== typeof ss.panningModel ? ss.panningModel : zs.panningModel
            };
            var hs = ks._panner;
            hs ? (hs.coneInnerAngle = zs.coneInnerAngle, hs.coneOuterAngle = zs.coneOuterAngle, hs.coneOuterGain = zs.coneOuterGain, hs.distanceModel = zs.distanceModel, hs.maxDistance = zs.maxDistance, hs.refDistance = zs.refDistance, hs.rolloffFactor = zs.rolloffFactor, hs.panningModel = zs.panningModel) : (ks._pos || (ks._pos = os._pos || [0, 0, -.5]), Cs(ks, "spatial"))
          } return os
      }, Sound.prototype.init = function(ss) {
        return function() {
          var Cs = this,
            ts = Cs._parent;
          Cs._orientation = ts._orientation, Cs._stereo = ts._stereo, Cs._pos = ts._pos, Cs._pannerAttr = ts._pannerAttr, ss.call(this), Cs._stereo ? ts.stereo(Cs._stereo) : Cs._pos && ts.pos(Cs._pos[0], Cs._pos[1], Cs._pos[2], Cs._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ss) {
        return function() {
          var Cs = this,
            ts = Cs._parent;
          return Cs._orientation = ts._orientation, Cs._stereo = ts._stereo, Cs._pos = ts._pos, Cs._pannerAttr = ts._pannerAttr, Cs._stereo ? ts.stereo(Cs._stereo) : Cs._pos ? ts.pos(Cs._pos[0], Cs._pos[1], Cs._pos[2], Cs._id) : Cs._panner && (Cs._panner.disconnect(0), Cs._panner = void 0, ts._refreshBuffer(Cs)), ss.call(this)
        }
      }(Sound.prototype.reset);
      var Cs = function(ss, Cs) {
        "spatial" === (Cs = Cs || "spatial") ? (ss._panner = Howler.ctx.createPanner(), ss._panner.coneInnerAngle = ss._pannerAttr.coneInnerAngle, ss._panner.coneOuterAngle = ss._pannerAttr.coneOuterAngle, ss._panner.coneOuterGain = ss._pannerAttr.coneOuterGain, ss._panner.distanceModel = ss._pannerAttr.distanceModel, ss._panner.maxDistance = ss._pannerAttr.maxDistance, ss._panner.refDistance = ss._pannerAttr.refDistance, ss._panner.rolloffFactor = ss._pannerAttr.rolloffFactor, ss._panner.panningModel = ss._pannerAttr.panningModel, "undefined" !== typeof ss._panner.positionX ? (ss._panner.positionX.setValueAtTime(ss._pos[0], Howler.ctx.currentTime), ss._panner.positionY.setValueAtTime(ss._pos[1], Howler.ctx.currentTime), ss._panner.positionZ.setValueAtTime(ss._pos[2], Howler.ctx.currentTime)) : ss._panner.setPosition(ss._pos[0], ss._pos[1], ss._pos[2]), "undefined" !== typeof ss._panner.orientationX ? (ss._panner.orientationX.setValueAtTime(ss._orientation[0], Howler.ctx.currentTime), ss._panner.orientationY.setValueAtTime(ss._orientation[1], Howler.ctx.currentTime), ss._panner.orientationZ.setValueAtTime(ss._orientation[2], Howler.ctx.currentTime)) : ss._panner.setOrientation(ss._orientation[0], ss._orientation[1], ss._orientation[2])) : (ss._panner = Howler.ctx.createStereoPanner(), ss._panner.pan.setValueAtTime(ss._stereo, Howler.ctx.currentTime)), ss._panner.connect(ss._node), ss.tD || ss._parent.pause(ss._id, !0).play(ss._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);