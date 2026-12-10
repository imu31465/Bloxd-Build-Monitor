/*! For license information please see usu52f.127.833946d3.chunk.js.LICENSE.txt */
export const id = 127;
export const ids = [127];
export const modules = {
  7147: (ss, ws, Gs) => {
    var us;
    ! function() {
      var ns = function() {
        this.init()
      };
      ns.prototype = {
        init: function() {
          var ss = this || cs;
          return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ss.masterGain = null, ss.noAudio = !1, ss.usingWebAudio = !0, ss.autoSuspend = !0, ss.ctx = null, ss.autoUnlock = !0, ss._setup(), ss
        },
        volume: function(ss) {
          var ws = this || cs;
          if (ss = parseFloat(ss), ws.ctx || xs(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
            if (ws._volume = ss, ws._muted) return ws;
            ws.usingWebAudio && ws.masterGain.gain.setValueAtTime(ss, cs.ctx.currentTime);
            for (var Gs = 0; Gs < ws._howls.length; Gs++)
              if (!ws._howls[Gs]._webAudio)
                for (var us = ws._howls[Gs]._getSoundIds(), ns = 0; ns < us.length; ns++) {
                  var Es = ws._howls[Gs]._soundById(us[ns]);
                  Es && Es._node && (Es._node.volume = Es._volume * ss)
                }
            return ws
          }
          return ws._volume
        },
        mute: function(ss) {
          var ws = this || cs;
          ws.ctx || xs(), ws._muted = ss, ws.usingWebAudio && ws.masterGain.gain.setValueAtTime(ss ? 0 : ws._volume, cs.ctx.currentTime);
          for (var Gs = 0; Gs < ws._howls.length; Gs++)
            if (!ws._howls[Gs]._webAudio)
              for (var us = ws._howls[Gs]._getSoundIds(), ns = 0; ns < us.length; ns++) {
                var Es = ws._howls[Gs]._soundById(us[ns]);
                Es && Es._node && (Es._node.muted = !!ss || Es._muted)
              }
          return ws
        },
        stop: function() {
          for (var ss = this || cs, ws = 0; ws < ss._howls.length; ws++) ss._howls[ws].stop();
          return ss
        },
        unload: function() {
          for (var ss = this || cs, ws = ss._howls.length - 1; ws >= 0; ws--) ss._howls[ws].unload();
          return ss.usingWebAudio && ss.ctx && "undefined" !== typeof ss.ctx.close && (ss.ctx.close(), ss.ctx = null, xs()), ss
        },
        codecs: function(ss) {
          return (this || cs)._codecs[ss.replace(/^x-/, "")]
        },
        _setup: function() {
          var ss = this || cs;
          if (ss.state = ss.ctx && ss.ctx.state || "suspended", ss._autoSuspend(), !ss.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ss._canPlayEvent = "canplay")
            } catch (ws) {
              ss.noAudio = !0
            } else ss.noAudio = !0;
          try {
            (new Audio).muted && (ss.noAudio = !0)
          } catch (ws) {}
          return ss.noAudio || ss._setupCodecs(), ss
        },
        _setupCodecs: function() {
          var ss = this || cs,
            ws = null;
          try {
            ws = "undefined" !== typeof Audio ? new Audio : null
          } catch (Zs) {
            return ss
          }
          if (!ws || "function" !== typeof ws.canPlayType) return ss;
          var Gs = ws.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            us = ss._navigator ? ss._navigator.userAgent : "",
            ns = us.match(/OPR\/([0-6].)/g),
            Es = ns && parseInt(ns[0].split("/")[1], 10) < 33,
            Ks = -1 !== us.indexOf("Safari") && -1 === us.indexOf("Chrome"),
            bs = us.match(/Version\/(.*?) /),
            os = Ks && bs && parseInt(bs[1], 10) < 15;
          return ss._codecs = {
            mp3: !(Es || !Gs && !ws.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Gs,
            opus: !!ws.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!ws.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!ws.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(ws.canPlayType('audio/wav; codecs="1"') || ws.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!ws.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!ws.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(ws.canPlayType("audio/x-m4a;") || ws.canPlayType("audio/m4a;") || ws.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(ws.canPlayType("audio/x-m4b;") || ws.canPlayType("audio/m4b;") || ws.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(ws.canPlayType("audio/x-mp4;") || ws.canPlayType("audio/mp4;") || ws.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(os || !ws.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(os || !ws.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!ws.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(ws.canPlayType("audio/x-flac;") || ws.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ss
        },
        _unlockAudio: function() {
          var ss = this || cs;
          if (!ss._audioUnlocked && ss.ctx) {
            ss._audioUnlocked = !1, ss.autoUnlock = !1, ss._mobileUnloaded || 44100 === ss.ctx.sampleRate || (ss._mobileUnloaded = !0, ss.unload()), ss._scratchBuffer = ss.ctx.createBuffer(1, 1, 22050);
            var ws = function(Gs) {
              for (; ss._html5AudioPool.length < ss.html5PoolSize;) try {
                var us = new Audio;
                us._unlocked = !0, ss._releaseHtml5Audio(us)
              } catch (Gs) {
                ss.noAudio = !0;
                break
              }
              for (var ns = 0; ns < ss._howls.length; ns++)
                if (!ss._howls[ns]._webAudio)
                  for (var cs = ss._howls[ns]._getSoundIds(), Es = 0; Es < cs.length; Es++) {
                    var Ks = ss._howls[ns]._soundById(cs[Es]);
                    Ks && Ks._node && !Ks._node._unlocked && (Ks._node._unlocked = !0, Ks._node.load())
                  }
              ss._autoResume();
              var bs = ss.ctx.createBufferSource();
              bs.buffer = ss._scratchBuffer, bs.connect(ss.ctx.destination), "undefined" === typeof bs.start ? bs.noteOn(0) : bs.start(0), "function" === typeof ss.ctx.resume && ss.ctx.resume(), bs.onended = function() {
                bs.disconnect(0), ss._audioUnlocked = !0, document.removeEventListener("touchstart", ws, !0), document.removeEventListener("touchend", ws, !0), document.removeEventListener("click", ws, !0), document.removeEventListener("keydown", ws, !0);
                for (var Gs = 0; Gs < ss._howls.length; Gs++) ss._howls[Gs]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", ws, !0), document.addEventListener("touchend", ws, !0), document.addEventListener("click", ws, !0), document.addEventListener("keydown", ws, !0), ss
          }
        },
        _obtainHtml5Audio: function() {
          var ss = this || cs;
          if (ss._html5AudioPool.length) return ss._html5AudioPool.pop();
          var ws = (new Audio).play();
          return ws && "undefined" !== typeof Promise && (ws instanceof Promise || "function" === typeof ws.then) && ws.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ss) {
          var ws = this || cs;
          return ss._unlocked && ws._html5AudioPool.push(ss), ws
        },
        _autoSuspend: function() {
          var ss = this;
          if (ss.autoSuspend && ss.ctx && "undefined" !== typeof ss.ctx.suspend && cs.usingWebAudio) {
            for (var ws = 0; ws < ss._howls.length; ws++)
              if (ss._howls[ws]._webAudio)
                for (var Gs = 0; Gs < ss._howls[ws]._sounds.length; Gs++)
                  if (!ss._howls[ws]._sounds[Gs].po) return ss;
            return ss._suspendTimer && clearTimeout(ss._suspendTimer), ss._suspendTimer = setTimeout((function() {
              if (ss.autoSuspend) {
                ss._suspendTimer = null, ss.state = "suspending";
                var ws = function() {
                  ss.state = "suspended", ss._resumeAfterSuspend && (delete ss._resumeAfterSuspend, ss._autoResume())
                };
                ss.ctx.suspend().then(ws, ws)
              }
            }), 3e4), ss
          }
        },
        _autoResume: function() {
          var ss = this;
          if (ss.ctx && "undefined" !== typeof ss.ctx.resume && cs.usingWebAudio) return "running" === ss.state && "interrupted" !== ss.ctx.state && ss._suspendTimer ? (clearTimeout(ss._suspendTimer), ss._suspendTimer = null) : "suspended" === ss.state || "running" === ss.state && "interrupted" === ss.ctx.state ? (ss.ctx.resume().then((function() {
            ss.state = "running";
            for (var ws = 0; ws < ss._howls.length; ws++) ss._howls[ws]._emit("resume")
          })), ss._suspendTimer && (clearTimeout(ss._suspendTimer), ss._suspendTimer = null)) : "suspending" === ss.state && (ss._resumeAfterSuspend = !0), ss
        }
      };
      var cs = new ns,
        Es = function(ss) {
          ss.src && 0 !== ss.src.length ? this.init(ss) : console.error("An array of source files must be passed with any new Howl.")
        };
      Es.prototype = {
        init: function(ss) {
          var ws = this;
          return cs.ctx || xs(), ws._autoplay = ss.autoplay || !1, ws._format = "string" !== typeof ss.format ? ss.format : [ss.format], ws._html5 = ss.html5 || !1, ws._muted = ss.mute || !1, ws._loop = ss.loop || !1, ws._pool = ss.pool || 5, ws._preload = "boolean" !== typeof ss.preload && "metadata" !== ss.preload || ss.preload, ws._rate = ss.rate || 1, ws._sprite = ss.sprite || {}, ws._src = "string" !== typeof ss.src ? ss.src : [ss.src], ws._volume = void 0 !== ss.volume ? ss.volume : 1, ws._xhr = {
            method: ss.xhr && ss.xhr.method ? ss.xhr.method : "GET",
            headers: ss.xhr && ss.xhr.headers ? ss.xhr.headers : null,
            withCredentials: !(!ss.xhr || !ss.xhr.withCredentials) && ss.xhr.withCredentials
          }, ws._duration = 0, ws._state = "unloaded", ws._sounds = [], ws._endTimers = {}, ws._queue = [], ws._playLock = !1, ws._onend = ss.onend ? [{
            ko: ss.onend
          }] : [], ws._onfade = ss.onfade ? [{
            ko: ss.onfade
          }] : [], ws._onload = ss.onload ? [{
            ko: ss.onload
          }] : [], ws._onloaderror = ss.onloaderror ? [{
            ko: ss.onloaderror
          }] : [], ws._onplayerror = ss.onplayerror ? [{
            ko: ss.onplayerror
          }] : [], ws._onpause = ss.onpause ? [{
            ko: ss.onpause
          }] : [], ws._onplay = ss.onplay ? [{
            ko: ss.onplay
          }] : [], ws._onstop = ss.onstop ? [{
            ko: ss.onstop
          }] : [], ws._onmute = ss.onmute ? [{
            ko: ss.onmute
          }] : [], ws._onvolume = ss.onvolume ? [{
            ko: ss.onvolume
          }] : [], ws._onrate = ss.onrate ? [{
            ko: ss.onrate
          }] : [], ws._onseek = ss.onseek ? [{
            ko: ss.onseek
          }] : [], ws._onunlock = ss.onunlock ? [{
            ko: ss.onunlock
          }] : [], ws._onresume = [], ws._webAudio = cs.usingWebAudio && !ws._html5, "undefined" !== typeof cs.ctx && cs.ctx && cs.autoUnlock && cs._unlockAudio(), cs._howls.push(ws), ws._autoplay && ws._queue.push({
            event: "play",
            action: function() {
              ws.play()
            }
          }), ws._preload && "none" !== ws._preload && ws.load(), ws
        },
        load: function() {
          var ss = this,
            ws = null;
          if (cs.noAudio) ss._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ss._src && (ss._src = [ss._src]);
            for (var Gs = 0; Gs < ss._src.length; Gs++) {
              var us, ns;
              if (ss._format && ss._format[Gs]) us = ss._format[Gs];
              else {
                if ("string" !== typeof(ns = ss._src[Gs])) {
                  ss._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(us = /^data:audio\/([^;,]+);/i.exec(ns)) || (us = /\.([^.]+)$/.exec(ns.split("?", 1)[0])), us && (us = us[1].toLowerCase())
              }
              if (us || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), us && cs.codecs(us)) {
                ws = ss._src[Gs];
                break
              }
            }
            if (ws) return ss._src = ws, ss._state = "loading", "https:" === window.location.protocol && "http:" === ws.slice(0, 5) && (ss._html5 = !0, ss._webAudio = !1), new Ks(ss), ss._webAudio && os(ss), ss;
            ss._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ss, ws) {
          var Gs = this,
            us = null;
          if ("number" === typeof ss) us = ss, ss = null;
          else {
            if ("string" === typeof ss && "loaded" === Gs._state && !Gs._sprite[ss]) return null;
            if ("undefined" === typeof ss && (ss = "__default", !Gs._playLock)) {
              for (var ns = 0, Es = 0; Es < Gs._sounds.length; Es++) Gs._sounds[Es].po && !Gs._sounds[Es]._ended && (ns++, us = Gs._sounds[Es]._id);
              1 === ns ? ss = null : us = null
            }
          }
          var Ks = us ? Gs._soundById(us) : Gs._inactiveSound();
          if (!Ks) return null;
          if (us && !ss && (ss = Ks._sprite || "__default"), "loaded" !== Gs._state) {
            Ks._sprite = ss, Ks._ended = !1;
            var bs = Ks._id;
            return Gs._queue.push({
              event: "play",
              action: function() {
                Gs.play(bs)
              }
            }), bs
          }
          if (us && !Ks.po) return ws || Gs._loadQueue("play"), Ks._id;
          Gs._webAudio && cs._autoResume();
          var os = Math.max(0, Ks._seek > 0 ? Ks._seek : Gs._sprite[ss][0] / 1e3),
            Zs = Math.max(0, (Gs._sprite[ss][0] + Gs._sprite[ss][1]) / 1e3 - os),
            Us = 1e3 * Zs / Math.abs(Ks._rate),
            Ps = Gs._sprite[ss][0] / 1e3,
            xs = (Gs._sprite[ss][0] + Gs._sprite[ss][1]) / 1e3;
          Ks._sprite = ss, Ks._ended = !1;
          var qs = function() {
            Ks.po = !1, Ks._seek = os, Ks._start = Ps, Ks._stop = xs, Ks._loop = !(!Ks._loop && !Gs._sprite[ss][2])
          };
          if (!(os >= xs)) {
            var ks = Ks._node;
            if (Gs._webAudio) {
              var Qs = function() {
                Gs._playLock = !1, qs(), Gs._refreshBuffer(Ks);
                var ss = Ks._muted || Gs._muted ? 0 : Ks._volume;
                ks.gain.setValueAtTime(ss, cs.ctx.currentTime), Ks._playStart = cs.ctx.currentTime, "undefined" === typeof ks.bufferSource.start ? Ks._loop ? ks.bufferSource.noteGrainOn(0, os, 86400) : ks.bufferSource.noteGrainOn(0, os, Zs) : Ks._loop ? ks.bufferSource.start(0, os, 86400) : ks.bufferSource.start(0, os, Zs), Us !== 1 / 0 && (Gs._endTimers[Ks._id] = setTimeout(Gs._ended.bind(Gs, Ks), Us)), ws || setTimeout((function() {
                  Gs._emit("play", Ks._id), Gs._loadQueue()
                }), 0)
              };
              "running" === cs.state && "interrupted" !== cs.ctx.state ? Qs() : (Gs._playLock = !0, Gs.once("resume", Qs), Gs._clearTimer(Ks._id))
            } else {
              var Ms = function() {
                ks.currentTime = os, ks.muted = Ks._muted || Gs._muted || cs._muted || ks.muted, ks.volume = Ks._volume * cs.volume(), ks.playbackRate = Ks._rate;
                try {
                  var us = ks.play();
                  if (us && "undefined" !== typeof Promise && (us instanceof Promise || "function" === typeof us.then) ? (Gs._playLock = !0, qs(), us.then((function() {
                      Gs._playLock = !1, ks._unlocked = !0, ws ? Gs._loadQueue() : Gs._emit("play", Ks._id)
                    })).catch((function() {
                      Gs._playLock = !1, Gs._emit("playerror", Ks._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Ks._ended = !0, Ks.po = !0
                    }))) : ws || (Gs._playLock = !1, qs(), Gs._emit("play", Ks._id)), ks.playbackRate = Ks._rate, ks.paused) return void Gs._emit("playerror", Ks._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ss || Ks._loop ? Gs._endTimers[Ks._id] = setTimeout(Gs._ended.bind(Gs, Ks), Us) : (Gs._endTimers[Ks._id] = function() {
                    Gs._ended(Ks), ks.removeEventListener("ended", Gs._endTimers[Ks._id], !1)
                  }, ks.addEventListener("ended", Gs._endTimers[Ks._id], !1))
                } catch (ns) {
                  Gs._emit("playerror", Ks._id, ns)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === ks.src && (ks.src = Gs._src, ks.load());
              var ls = window && window.ejecta || !ks.readyState && cs._navigator.isCocoonJS;
              if (ks.readyState >= 3 || ls) Ms();
              else {
                Gs._playLock = !0, Gs._state = "loading";
                var Cs = function() {
                  Gs._state = "loaded", Ms(), ks.removeEventListener(cs._canPlayEvent, Cs, !1)
                };
                ks.addEventListener(cs._canPlayEvent, Cs, !1), Gs._clearTimer(Ks._id)
              }
            }
            return Ks._id
          }
          Gs._ended(Ks)
        },
        pause: function(ss) {
          var ws = this;
          if ("loaded" !== ws._state || ws._playLock) return ws._queue.push({
            event: "pause",
            action: function() {
              ws.pause(ss)
            }
          }), ws;
          for (var Gs = ws._getSoundIds(ss), us = 0; us < Gs.length; us++) {
            ws._clearTimer(Gs[us]);
            var ns = ws._soundById(Gs[us]);
            if (ns && !ns.po && (ns._seek = ws.seek(Gs[us]), ns._rateSeek = 0, ns.po = !0, ws._stopFade(Gs[us]), ns._node))
              if (ws._webAudio) {
                if (!ns._node.bufferSource) continue;
                "undefined" === typeof ns._node.bufferSource.stop ? ns._node.bufferSource.noteOff(0) : ns._node.bufferSource.stop(0), ws._cleanBuffer(ns._node)
              } else isNaN(ns._node.duration) && ns._node.duration !== 1 / 0 || ns._node.pause();
            arguments[1] || ws._emit("pause", ns ? ns._id : null)
          }
          return ws
        },
        stop: function(ss, ws) {
          var Gs = this;
          if ("loaded" !== Gs._state || Gs._playLock) return Gs._queue.push({
            event: "stop",
            action: function() {
              Gs.stop(ss)
            }
          }), Gs;
          for (var us = Gs._getSoundIds(ss), ns = 0; ns < us.length; ns++) {
            Gs._clearTimer(us[ns]);
            var cs = Gs._soundById(us[ns]);
            cs && (cs._seek = cs._start || 0, cs._rateSeek = 0, cs.po = !0, cs._ended = !0, Gs._stopFade(us[ns]), cs._node && (Gs._webAudio ? cs._node.bufferSource && ("undefined" === typeof cs._node.bufferSource.stop ? cs._node.bufferSource.noteOff(0) : cs._node.bufferSource.stop(0), Gs._cleanBuffer(cs._node)) : isNaN(cs._node.duration) && cs._node.duration !== 1 / 0 || (cs._node.currentTime = cs._start || 0, cs._node.pause(), cs._node.duration === 1 / 0 && Gs._clearSound(cs._node))), ws || Gs._emit("stop", cs._id))
          }
          return Gs
        },
        mute: function(ss, ws) {
          var Gs = this;
          if ("loaded" !== Gs._state || Gs._playLock) return Gs._queue.push({
            event: "mute",
            action: function() {
              Gs.mute(ss, ws)
            }
          }), Gs;
          if ("undefined" === typeof ws) {
            if ("boolean" !== typeof ss) return Gs._muted;
            Gs._muted = ss
          }
          for (var us = Gs._getSoundIds(ws), ns = 0; ns < us.length; ns++) {
            var Es = Gs._soundById(us[ns]);
            Es && (Es._muted = ss, Es._interval && Gs._stopFade(Es._id), Gs._webAudio && Es._node ? Es._node.gain.setValueAtTime(ss ? 0 : Es._volume, cs.ctx.currentTime) : Es._node && (Es._node.muted = !!cs._muted || ss), Gs._emit("mute", Es._id))
          }
          return Gs
        },
        volume: function() {
          var ss, ws, Gs, us = this,
            ns = arguments;
          if (0 === ns.length) return us._volume;
          if (1 === ns.length || 2 === ns.length && "undefined" === typeof ns[1] ? us._getSoundIds().indexOf(ns[0]) >= 0 ? ws = parseInt(ns[0], 10) : ss = parseFloat(ns[0]) : ns.length >= 2 && (ss = parseFloat(ns[0]), ws = parseInt(ns[1], 10)), !("undefined" !== typeof ss && ss >= 0 && ss <= 1)) return (Gs = ws ? us._soundById(ws) : us._sounds[0]) ? Gs._volume : 0;
          if ("loaded" !== us._state || us._playLock) return us._queue.push({
            event: "volume",
            action: function() {
              us.volume.apply(us, ns)
            }
          }), us;
          "undefined" === typeof ws && (us._volume = ss), ws = us._getSoundIds(ws);
          for (var Es = 0; Es < ws.length; Es++)(Gs = us._soundById(ws[Es])) && (Gs._volume = ss, ns[2] || us._stopFade(ws[Es]), us._webAudio && Gs._node && !Gs._muted ? Gs._node.gain.setValueAtTime(ss, cs.ctx.currentTime) : Gs._node && !Gs._muted && (Gs._node.volume = ss * cs.volume()), us._emit("volume", Gs._id));
          return us
        },
        fade: function(ss, ws, Gs, us) {
          var ns = this;
          if ("loaded" !== ns._state || ns._playLock) return ns._queue.push({
            event: "fade",
            action: function() {
              ns.fade(ss, ws, Gs, us)
            }
          }), ns;
          ss = Math.min(Math.max(0, parseFloat(ss)), 1), ws = Math.min(Math.max(0, parseFloat(ws)), 1), Gs = parseFloat(Gs), ns.volume(ss, us);
          for (var Es = ns._getSoundIds(us), Ks = 0; Ks < Es.length; Ks++) {
            var bs = ns._soundById(Es[Ks]);
            if (bs) {
              if (us || ns._stopFade(Es[Ks]), ns._webAudio && !bs._muted) {
                var os = cs.ctx.currentTime,
                  Zs = os + Gs / 1e3;
                bs._volume = ss, bs._node.gain.setValueAtTime(ss, os), bs._node.gain.linearRampToValueAtTime(ws, Zs)
              }
              ns._startFadeInterval(bs, ss, ws, Gs, Es[Ks], "undefined" === typeof us)
            }
          }
          return ns
        },
        _startFadeInterval: function(ss, ws, Gs, us, ns, cs) {
          var Es = this,
            Ks = ws,
            bs = Gs - ws,
            os = Math.abs(bs / .01),
            Zs = Math.max(4, os > 0 ? us / os : us),
            Us = Date.now();
          ss._fadeTo = Gs, ss._interval = setInterval((function() {
            var ns = (Date.now() - Us) / us;
            Us = Date.now(), Ks += bs * ns, Ks = Math.round(100 * Ks) / 100, Ks = bs < 0 ? Math.max(Gs, Ks) : Math.min(Gs, Ks), Es._webAudio ? ss._volume = Ks : Es.volume(Ks, ss._id, !0), cs && (Es._volume = Ks), (Gs < ws && Ks <= Gs || Gs > ws && Ks >= Gs) && (clearInterval(ss._interval), ss._interval = null, ss._fadeTo = null, Es.volume(Gs, ss._id), Es._emit("fade", ss._id))
          }), Zs)
        },
        _stopFade: function(ss) {
          var ws = this,
            Gs = ws._soundById(ss);
          return Gs && Gs._interval && (ws._webAudio && Gs._node.gain.cancelScheduledValues(cs.ctx.currentTime), clearInterval(Gs._interval), Gs._interval = null, ws.volume(Gs._fadeTo, ss), Gs._fadeTo = null, ws._emit("fade", ss)), ws
        },
        loop: function() {
          var ss, ws, Gs, us = this,
            ns = arguments;
          if (0 === ns.length) return us._loop;
          if (1 === ns.length) {
            if ("boolean" !== typeof ns[0]) return !!(Gs = us._soundById(parseInt(ns[0], 10))) && Gs._loop;
            ss = ns[0], us._loop = ss
          } else 2 === ns.length && (ss = ns[0], ws = parseInt(ns[1], 10));
          for (var cs = us._getSoundIds(ws), Es = 0; Es < cs.length; Es++)(Gs = us._soundById(cs[Es])) && (Gs._loop = ss, us._webAudio && Gs._node && Gs._node.bufferSource && (Gs._node.bufferSource.loop = ss, ss && (Gs._node.bufferSource.loopStart = Gs._start || 0, Gs._node.bufferSource.loopEnd = Gs._stop, us.playing(cs[Es]) && (us.pause(cs[Es], !0), us.play(cs[Es], !0)))));
          return us
        },
        rate: function() {
          var ss, ws, Gs, us = this,
            ns = arguments;
          if (0 === ns.length) ws = us._sounds[0]._id;
          else if (1 === ns.length) {
            us._getSoundIds().indexOf(ns[0]) >= 0 ? ws = parseInt(ns[0], 10) : ss = parseFloat(ns[0])
          } else 2 === ns.length && (ss = parseFloat(ns[0]), ws = parseInt(ns[1], 10));
          if ("number" !== typeof ss) return (Gs = us._soundById(ws)) ? Gs._rate : us._rate;
          if ("loaded" !== us._state || us._playLock) return us._queue.push({
            event: "rate",
            action: function() {
              us.rate.apply(us, ns)
            }
          }), us;
          "undefined" === typeof ws && (us._rate = ss), ws = us._getSoundIds(ws);
          for (var Es = 0; Es < ws.length; Es++)
            if (Gs = us._soundById(ws[Es])) {
              us.playing(ws[Es]) && (Gs._rateSeek = us.seek(ws[Es]), Gs._playStart = us._webAudio ? cs.ctx.currentTime : Gs._playStart), Gs._rate = ss, us._webAudio && Gs._node && Gs._node.bufferSource ? Gs._node.bufferSource.playbackRate.setValueAtTime(ss, cs.ctx.currentTime) : Gs._node && (Gs._node.playbackRate = ss);
              var Ks = us.seek(ws[Es]),
                bs = 1e3 * ((us._sprite[Gs._sprite][0] + us._sprite[Gs._sprite][1]) / 1e3 - Ks) / Math.abs(Gs._rate);
              !us._endTimers[ws[Es]] && Gs.po || (us._clearTimer(ws[Es]), us._endTimers[ws[Es]] = setTimeout(us._ended.bind(us, Gs), bs)), us._emit("rate", Gs._id)
            } return us
        },
        seek: function() {
          var ss, ws, Gs = this,
            us = arguments;
          if (0 === us.length) Gs._sounds.length && (ws = Gs._sounds[0]._id);
          else if (1 === us.length) {
            Gs._getSoundIds().indexOf(us[0]) >= 0 ? ws = parseInt(us[0], 10) : Gs._sounds.length && (ws = Gs._sounds[0]._id, ss = parseFloat(us[0]))
          } else 2 === us.length && (ss = parseFloat(us[0]), ws = parseInt(us[1], 10));
          if ("undefined" === typeof ws) return 0;
          if ("number" === typeof ss && ("loaded" !== Gs._state || Gs._playLock)) return Gs._queue.push({
            event: "seek",
            action: function() {
              Gs.seek.apply(Gs, us)
            }
          }), Gs;
          var ns = Gs._soundById(ws);
          if (ns) {
            if (!("number" === typeof ss && ss >= 0)) {
              if (Gs._webAudio) {
                var Es = Gs.playing(ws) ? cs.ctx.currentTime - ns._playStart : 0,
                  Ks = ns._rateSeek ? ns._rateSeek - ns._seek : 0;
                return ns._seek + (Ks + Es * Math.abs(ns._rate))
              }
              return ns._node.currentTime
            }
            var bs = Gs.playing(ws);
            bs && Gs.pause(ws, !0), ns._seek = ss, ns._ended = !1, Gs._clearTimer(ws), Gs._webAudio || !ns._node || isNaN(ns._node.duration) || (ns._node.currentTime = ss);
            var os = function() {
              bs && Gs.play(ws, !0), Gs._emit("seek", ws)
            };
            if (bs && !Gs._webAudio) {
              var Zs = function() {
                Gs._playLock ? setTimeout(Zs, 0) : os()
              };
              setTimeout(Zs, 0)
            } else os()
          }
          return Gs
        },
        playing: function(ss) {
          var ws = this;
          if ("number" === typeof ss) {
            var Gs = ws._soundById(ss);
            return !!Gs && !Gs.po
          }
          for (var us = 0; us < ws._sounds.length; us++)
            if (!ws._sounds[us].po) return !0;
          return !1
        },
        duration: function(ss) {
          var ws = this,
            Gs = ws._duration,
            us = ws._soundById(ss);
          return us && (Gs = ws._sprite[us._sprite][1] / 1e3), Gs
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ss = this, ws = ss._sounds, Gs = 0; Gs < ws.length; Gs++) ws[Gs].po || ss.stop(ws[Gs]._id), ss._webAudio || (ss._clearSound(ws[Gs]._node), ws[Gs]._node.removeEventListener("error", ws[Gs]._errorFn, !1), ws[Gs]._node.removeEventListener(cs._canPlayEvent, ws[Gs]._loadFn, !1), ws[Gs]._node.removeEventListener("ended", ws[Gs]._endFn, !1), cs._releaseHtml5Audio(ws[Gs]._node)), delete ws[Gs]._node, ss._clearTimer(ws[Gs]._id);
          var us = cs._howls.indexOf(ss);
          us >= 0 && cs._howls.splice(us, 1);
          var ns = !0;
          for (Gs = 0; Gs < cs._howls.length; Gs++)
            if (cs._howls[Gs]._src === ss._src || ss._src.indexOf(cs._howls[Gs]._src) >= 0) {
              ns = !1;
              break
            } return bs && ns && delete bs[ss._src], cs.noAudio = !1, ss._state = "unloaded", ss._sounds = [], ss = null, null
        },
        on: function(ss, ws, Gs, us) {
          var ns = this["_on" + ss];
          return "function" === typeof ws && ns.push(us ? {
            id: Gs,
            ko: ws,
            once: us
          } : {
            id: Gs,
            ko: ws
          }), this
        },
        off: function(ss, ws, Gs) {
          var us = this,
            ns = us["_on" + ss],
            cs = 0;
          if ("number" === typeof ws && (Gs = ws, ws = null), ws || Gs)
            for (cs = 0; cs < ns.length; cs++) {
              var Es = Gs === ns[cs].id;
              if (ws === ns[cs].ko && Es || !ws && Es) {
                ns.splice(cs, 1);
                break
              }
            } else if (ss) us["_on" + ss] = [];
            else {
              var Ks = Object.keys(us);
              for (cs = 0; cs < Ks.length; cs++) 0 === Ks[cs].indexOf("_on") && Array.isArray(us[Ks[cs]]) && (us[Ks[cs]] = [])
            } return us
        },
        once: function(ss, ws, Gs) {
          return this.on(ss, ws, Gs, 1), this
        },
        _emit: function(ss, ws, Gs) {
          for (var us = this, ns = us["_on" + ss], cs = ns.length - 1; cs >= 0; cs--) ns[cs].id && ns[cs].id !== ws && "load" !== ss || (setTimeout(function(ss) {
            ss.call(this, ws, Gs)
          }.bind(us, ns[cs].ko), 0), ns[cs].once && us.off(ss, ns[cs].ko, ns[cs].id));
          return us._loadQueue(ss), us
        },
        _loadQueue: function(ss) {
          var ws = this;
          if (ws._queue.length > 0) {
            var Gs = ws._queue[0];
            Gs.event === ss && (ws._queue.shift(), ws._loadQueue()), ss || Gs.action()
          }
          return ws
        },
        _ended: function(ss) {
          var ws = this,
            Gs = ss._sprite;
          if (!ws._webAudio && ss._node && !ss._node.paused && !ss._node.ended && ss._node.currentTime < ss._stop) return setTimeout(ws._ended.bind(ws, ss), 100), ws;
          var us = !(!ss._loop && !ws._sprite[Gs][2]);
          if (ws._emit("end", ss._id), !ws._webAudio && us && ws.stop(ss._id, !0).play(ss._id), ws._webAudio && us) {
            ws._emit("play", ss._id), ss._seek = ss._start || 0, ss._rateSeek = 0, ss._playStart = cs.ctx.currentTime;
            var ns = 1e3 * (ss._stop - ss._start) / Math.abs(ss._rate);
            ws._endTimers[ss._id] = setTimeout(ws._ended.bind(ws, ss), ns)
          }
          return ws._webAudio && !us && (ss.po = !0, ss._ended = !0, ss._seek = ss._start || 0, ss._rateSeek = 0, ws._clearTimer(ss._id), ws._cleanBuffer(ss._node), cs._autoSuspend()), ws._webAudio || us || ws.stop(ss._id, !0), ws
        },
        _clearTimer: function(ss) {
          var ws = this;
          if (ws._endTimers[ss]) {
            if ("function" !== typeof ws._endTimers[ss]) clearTimeout(ws._endTimers[ss]);
            else {
              var Gs = ws._soundById(ss);
              Gs && Gs._node && Gs._node.removeEventListener("ended", ws._endTimers[ss], !1)
            }
            delete ws._endTimers[ss]
          }
          return ws
        },
        _soundById: function(ss) {
          for (var ws = this, Gs = 0; Gs < ws._sounds.length; Gs++)
            if (ss === ws._sounds[Gs]._id) return ws._sounds[Gs];
          return null
        },
        _inactiveSound: function() {
          var ss = this;
          ss._drain();
          for (var ws = 0; ws < ss._sounds.length; ws++)
            if (ss._sounds[ws]._ended) return ss._sounds[ws].reset();
          return new Ks(ss)
        },
        _drain: function() {
          var ss = this,
            ws = ss._pool,
            Gs = 0,
            us = 0;
          if (!(ss._sounds.length < ws)) {
            for (us = 0; us < ss._sounds.length; us++) ss._sounds[us]._ended && Gs++;
            for (us = ss._sounds.length - 1; us >= 0; us--) {
              if (Gs <= ws) return;
              ss._sounds[us]._ended && (ss._webAudio && ss._sounds[us]._node && ss._sounds[us]._node.disconnect(0), ss._sounds.splice(us, 1), Gs--)
            }
          }
        },
        _getSoundIds: function(ss) {
          if ("undefined" === typeof ss) {
            for (var ws = [], Gs = 0; Gs < this._sounds.length; Gs++) ws.push(this._sounds[Gs]._id);
            return ws
          }
          return [ss]
        },
        _refreshBuffer: function(ss) {
          return ss._node.bufferSource = cs.ctx.createBufferSource(), ss._node.bufferSource.buffer = bs[this._src], ss._panner ? ss._node.bufferSource.connect(ss._panner) : ss._node.bufferSource.connect(ss._node), ss._node.bufferSource.loop = ss._loop, ss._loop && (ss._node.bufferSource.loopStart = ss._start || 0, ss._node.bufferSource.loopEnd = ss._stop || 0), ss._node.bufferSource.playbackRate.setValueAtTime(ss._rate, cs.ctx.currentTime), this
        },
        _cleanBuffer: function(ss) {
          var ws = cs._navigator && cs._navigator.vendor.indexOf("Apple") >= 0;
          if (cs._scratchBuffer && ss.bufferSource && (ss.bufferSource.onended = null, ss.bufferSource.disconnect(0), ws)) try {
            ss.bufferSource.buffer = cs._scratchBuffer
          } catch (Gs) {}
          return ss.bufferSource = null, this
        },
        _clearSound: function(ss) {
          /MSIE |Trident\//.test(cs._navigator && cs._navigator.userAgent) || (ss.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Ks = function(ss) {
        this._parent = ss, this.init()
      };
      Ks.prototype = {
        init: function() {
          var ss = this,
            ws = ss._parent;
          return ss._muted = ws._muted, ss._loop = ws._loop, ss._volume = ws._volume, ss._rate = ws._rate, ss._seek = 0, ss.po = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++cs._counter, ws._sounds.push(ss), ss.create(), ss
        },
        create: function() {
          var ss = this,
            ws = ss._parent,
            Gs = cs._muted || ss._muted || ss._parent._muted ? 0 : ss._volume;
          return ws._webAudio ? (ss._node = "undefined" === typeof cs.ctx.createGain ? cs.ctx.createGainNode() : cs.ctx.createGain(), ss._node.gain.setValueAtTime(Gs, cs.ctx.currentTime), ss._node.paused = !0, ss._node.connect(cs.masterGain)) : cs.noAudio || (ss._node = cs._obtainHtml5Audio(), ss._errorFn = ss._errorListener.bind(ss), ss._node.addEventListener("error", ss._errorFn, !1), ss._loadFn = ss._loadListener.bind(ss), ss._node.addEventListener(cs._canPlayEvent, ss._loadFn, !1), ss._endFn = ss._endListener.bind(ss), ss._node.addEventListener("ended", ss._endFn, !1), ss._node.src = ws._src, ss._node.preload = !0 === ws._preload ? "auto" : ws._preload, ss._node.volume = Gs * cs.volume(), ss._node.load()), ss
        },
        reset: function() {
          var ss = this,
            ws = ss._parent;
          return ss._muted = ws._muted, ss._loop = ws._loop, ss._volume = ws._volume, ss._rate = ws._rate, ss._seek = 0, ss._rateSeek = 0, ss.po = !0, ss._ended = !0, ss._sprite = "__default", ss._id = ++cs._counter, ss
        },
        _errorListener: function() {
          var ss = this;
          ss._parent._emit("loaderror", ss._id, ss._node.error ? ss._node.error.code : 0), ss._node.removeEventListener("error", ss._errorFn, !1)
        },
        _loadListener: function() {
          var ss = this,
            ws = ss._parent;
          ws._duration = Math.ceil(10 * ss._node.duration) / 10, 0 === Object.keys(ws._sprite).length && (ws._sprite = {
            __default: [0, 1e3 * ws._duration]
          }), "loaded" !== ws._state && (ws._state = "loaded", ws._emit("load"), ws._loadQueue()), ss._node.removeEventListener(cs._canPlayEvent, ss._loadFn, !1)
        },
        _endListener: function() {
          var ss = this,
            ws = ss._parent;
          ws._duration === 1 / 0 && (ws._duration = Math.ceil(10 * ss._node.duration) / 10, ws._sprite.__default[1] === 1 / 0 && (ws._sprite.__default[1] = 1e3 * ws._duration), ws._ended(ss)), ss._node.removeEventListener("ended", ss._endFn, !1)
        }
      };
      var bs = {},
        os = function(ss) {
          var ws = ss._src;
          if (bs[ws]) return ss._duration = bs[ws].duration, void Ps(ss);
          if (/^data:[^;]+;base64,/.test(ws)) {
            for (var Gs = atob(ws.split(",")[1]), us = new Uint8Array(Gs.length), ns = 0; ns < Gs.length; ++ns) us[ns] = Gs.charCodeAt(ns);
            Us(us.buffer, ss)
          } else {
            var cs = new XMLHttpRequest;
            cs.open(ss._xhr.method, ws, !0), cs.withCredentials = ss._xhr.withCredentials, cs.responseType = "arraybuffer", ss._xhr.headers && Object.keys(ss._xhr.headers).forEach((function(ws) {
              cs.setRequestHeader(ws, ss._xhr.headers[ws])
            })), cs.onload = function() {
              var ws = (cs.status + "")[0];
              "0" === ws || "2" === ws || "3" === ws ? Us(cs.response, ss) : ss._emit("loaderror", null, "Failed loading audio file with status: " + cs.status + ".")
            }, cs.onerror = function() {
              ss._webAudio && (ss._html5 = !0, ss._webAudio = !1, ss._sounds = [], delete bs[ws], ss.load())
            }, Zs(cs)
          }
        },
        Zs = function(ss) {
          try {
            ss.send()
          } catch (ws) {
            ss.onerror()
          }
        },
        Us = function(ss, ws) {
          var Gs = function() {
              ws._emit("loaderror", null, "Decoding audio data failed.")
            },
            us = function(ss) {
              ss && ws._sounds.length > 0 ? (bs[ws._src] = ss, Ps(ws, ss)) : Gs()
            };
          "undefined" !== typeof Promise && 1 === cs.ctx.decodeAudioData.length ? cs.ctx.decodeAudioData(ss).then(us).catch(Gs) : cs.ctx.decodeAudioData(ss, us, Gs)
        },
        Ps = function(ss, ws) {
          ws && !ss._duration && (ss._duration = ws.duration), 0 === Object.keys(ss._sprite).length && (ss._sprite = {
            __default: [0, 1e3 * ss._duration]
          }), "loaded" !== ss._state && (ss._state = "loaded", ss._emit("load"), ss._loadQueue())
        },
        xs = function() {
          if (cs.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? cs.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? cs.ctx = new webkitAudioContext : cs.usingWebAudio = !1
            } catch (ns) {
              cs.usingWebAudio = !1
            }
            cs.ctx || (cs.usingWebAudio = !1);
            var ss = /iP(hone|od|ad)/.test(cs._navigator && cs._navigator.platform),
              ws = cs._navigator && cs._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Gs = ws ? parseInt(ws[1], 10) : null;
            if (ss && Gs && Gs < 9) {
              var us = /safari/.test(cs._navigator && cs._navigator.userAgent.toLowerCase());
              cs._navigator && !us && (cs.usingWebAudio = !1)
            }
            cs.usingWebAudio && (cs.masterGain = "undefined" === typeof cs.ctx.createGain ? cs.ctx.createGainNode() : cs.ctx.createGain(), cs.masterGain.gain.setValueAtTime(cs._muted ? 0 : cs._volume, cs.ctx.currentTime), cs.masterGain.connect(cs.ctx.destination)), cs._setup()
          }
        };
      void 0 === (us = function() {
        return {
          Howler: cs,
          Howl: Es
        }
      }.apply(ws, [])) || (ss.exports = us), ws.Howler = cs, ws.Howl = Es, "undefined" !== typeof Gs.g ? (Gs.g.HowlerGlobal = ns, Gs.g.Howler = cs, Gs.g.Howl = Es, Gs.g.Sound = Ks) : "undefined" !== typeof window && (window.HowlerGlobal = ns, window.Howler = cs, window.Howl = Es, window.Sound = Ks)
    }(),
    function() {
      var ss;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ss) {
        var ws = this;
        if (!ws.ctx || !ws.ctx.listener) return ws;
        for (var Gs = ws._howls.length - 1; Gs >= 0; Gs--) ws._howls[Gs].stereo(ss);
        return ws
      }, HowlerGlobal.prototype.pos = function(ss, ws, Gs) {
        var us = this;
        return us.ctx && us.ctx.listener ? (ws = "number" !== typeof ws ? us._pos[1] : ws, Gs = "number" !== typeof Gs ? us._pos[2] : Gs, "number" !== typeof ss ? us._pos : (us._pos = [ss, ws, Gs], "undefined" !== typeof us.ctx.listener.positionX ? (us.ctx.listener.positionX.setTargetAtTime(us._pos[0], Howler.ctx.currentTime, .1), us.ctx.listener.positionY.setTargetAtTime(us._pos[1], Howler.ctx.currentTime, .1), us.ctx.listener.positionZ.setTargetAtTime(us._pos[2], Howler.ctx.currentTime, .1)) : us.ctx.listener.setPosition(us._pos[0], us._pos[1], us._pos[2]), us)) : us
      }, HowlerGlobal.prototype.orientation = function(ss, ws, Gs, us, ns, cs) {
        var Es = this;
        if (!Es.ctx || !Es.ctx.listener) return Es;
        var Ks = Es._orientation;
        return ws = "number" !== typeof ws ? Ks[1] : ws, Gs = "number" !== typeof Gs ? Ks[2] : Gs, us = "number" !== typeof us ? Ks[3] : us, ns = "number" !== typeof ns ? Ks[4] : ns, cs = "number" !== typeof cs ? Ks[5] : cs, "number" !== typeof ss ? Ks : (Es._orientation = [ss, ws, Gs, us, ns, cs], "undefined" !== typeof Es.ctx.listener.forwardX ? (Es.ctx.listener.forwardX.setTargetAtTime(ss, Howler.ctx.currentTime, .1), Es.ctx.listener.forwardY.setTargetAtTime(ws, Howler.ctx.currentTime, .1), Es.ctx.listener.forwardZ.setTargetAtTime(Gs, Howler.ctx.currentTime, .1), Es.ctx.listener.upX.setTargetAtTime(us, Howler.ctx.currentTime, .1), Es.ctx.listener.upY.setTargetAtTime(ns, Howler.ctx.currentTime, .1), Es.ctx.listener.upZ.setTargetAtTime(cs, Howler.ctx.currentTime, .1)) : Es.ctx.listener.setOrientation(ss, ws, Gs, us, ns, cs), Es)
      }, Howl.prototype.init = (ss = Howl.prototype.init, function(ws) {
        var Gs = this;
        return Gs._orientation = ws.orientation || [1, 0, 0], Gs._stereo = ws.stereo || null, Gs._pos = ws.pos || null, Gs._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof ws.coneInnerAngle ? ws.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof ws.coneOuterAngle ? ws.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof ws.coneOuterGain ? ws.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof ws.distanceModel ? ws.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof ws.maxDistance ? ws.maxDistance : 1e4,
          panningModel: "undefined" !== typeof ws.panningModel ? ws.panningModel : "HRTF",
          refDistance: "undefined" !== typeof ws.refDistance ? ws.refDistance : 1,
          rolloffFactor: "undefined" !== typeof ws.rolloffFactor ? ws.rolloffFactor : 1
        }, Gs._onstereo = ws.onstereo ? [{
          ko: ws.onstereo
        }] : [], Gs._onpos = ws.onpos ? [{
          ko: ws.onpos
        }] : [], Gs._onorientation = ws.onorientation ? [{
          ko: ws.onorientation
        }] : [], ss.call(this, ws)
      }), Howl.prototype.stereo = function(ss, Gs) {
        var us = this;
        if (!us._webAudio) return us;
        if ("loaded" !== us._state) return us._queue.push({
          event: "stereo",
          action: function() {
            us.stereo(ss, Gs)
          }
        }), us;
        var ns = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Gs) {
          if ("number" !== typeof ss) return us._stereo;
          us._stereo = ss, us._pos = [ss, 0, 0]
        }
        for (var cs = us._getSoundIds(Gs), Es = 0; Es < cs.length; Es++) {
          var Ks = us._soundById(cs[Es]);
          if (Ks) {
            if ("number" !== typeof ss) return Ks._stereo;
            Ks._stereo = ss, Ks._pos = [ss, 0, 0], Ks._node && (Ks._pannerAttr.panningModel = "equalpower", Ks._panner && Ks._panner.pan || ws(Ks, ns), "spatial" === ns ? "undefined" !== typeof Ks._panner.positionX ? (Ks._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), Ks._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Ks._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Ks._panner.setPosition(ss, 0, 0) : Ks._panner.pan.setValueAtTime(ss, Howler.ctx.currentTime)), us._emit("stereo", Ks._id)
          }
        }
        return us
      }, Howl.prototype.pos = function(ss, Gs, us, ns) {
        var cs = this;
        if (!cs._webAudio) return cs;
        if ("loaded" !== cs._state) return cs._queue.push({
          event: "pos",
          action: function() {
            cs.pos(ss, Gs, us, ns)
          }
        }), cs;
        if (Gs = "number" !== typeof Gs ? 0 : Gs, us = "number" !== typeof us ? -.5 : us, "undefined" === typeof ns) {
          if ("number" !== typeof ss) return cs._pos;
          cs._pos = [ss, Gs, us]
        }
        for (var Es = cs._getSoundIds(ns), Ks = 0; Ks < Es.length; Ks++) {
          var bs = cs._soundById(Es[Ks]);
          if (bs) {
            if ("number" !== typeof ss) return bs._pos;
            bs._pos = [ss, Gs, us], bs._node && (bs._panner && !bs._panner.pan || ws(bs, "spatial"), "undefined" !== typeof bs._panner.positionX ? (bs._panner.positionX.setValueAtTime(ss, Howler.ctx.currentTime), bs._panner.positionY.setValueAtTime(Gs, Howler.ctx.currentTime), bs._panner.positionZ.setValueAtTime(us, Howler.ctx.currentTime)) : bs._panner.setPosition(ss, Gs, us)), cs._emit("pos", bs._id)
          }
        }
        return cs
      }, Howl.prototype.orientation = function(ss, Gs, us, ns) {
        var cs = this;
        if (!cs._webAudio) return cs;
        if ("loaded" !== cs._state) return cs._queue.push({
          event: "orientation",
          action: function() {
            cs.orientation(ss, Gs, us, ns)
          }
        }), cs;
        if (Gs = "number" !== typeof Gs ? cs._orientation[1] : Gs, us = "number" !== typeof us ? cs._orientation[2] : us, "undefined" === typeof ns) {
          if ("number" !== typeof ss) return cs._orientation;
          cs._orientation = [ss, Gs, us]
        }
        for (var Es = cs._getSoundIds(ns), Ks = 0; Ks < Es.length; Ks++) {
          var bs = cs._soundById(Es[Ks]);
          if (bs) {
            if ("number" !== typeof ss) return bs._orientation;
            bs._orientation = [ss, Gs, us], bs._node && (bs._panner || (bs._pos || (bs._pos = cs._pos || [0, 0, -.5]), ws(bs, "spatial")), "undefined" !== typeof bs._panner.orientationX ? (bs._panner.orientationX.setValueAtTime(ss, Howler.ctx.currentTime), bs._panner.orientationY.setValueAtTime(Gs, Howler.ctx.currentTime), bs._panner.orientationZ.setValueAtTime(us, Howler.ctx.currentTime)) : bs._panner.setOrientation(ss, Gs, us)), cs._emit("orientation", bs._id)
          }
        }
        return cs
      }, Howl.prototype.pannerAttr = function() {
        var ss, Gs, us, ns = this,
          cs = arguments;
        if (!ns._webAudio) return ns;
        if (0 === cs.length) return ns._pannerAttr;
        if (1 === cs.length) {
          if ("object" !== typeof cs[0]) return (us = ns._soundById(parseInt(cs[0], 10))) ? us._pannerAttr : ns._pannerAttr;
          ss = cs[0], "undefined" === typeof Gs && (ss.pannerAttr || (ss.pannerAttr = {
            coneInnerAngle: ss.coneInnerAngle,
            coneOuterAngle: ss.coneOuterAngle,
            coneOuterGain: ss.coneOuterGain,
            distanceModel: ss.distanceModel,
            maxDistance: ss.maxDistance,
            refDistance: ss.refDistance,
            rolloffFactor: ss.rolloffFactor,
            panningModel: ss.panningModel
          }), ns._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ss.pannerAttr.coneInnerAngle ? ss.pannerAttr.coneInnerAngle : ns._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ss.pannerAttr.coneOuterAngle ? ss.pannerAttr.coneOuterAngle : ns._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ss.pannerAttr.coneOuterGain ? ss.pannerAttr.coneOuterGain : ns._coneOuterGain,
            distanceModel: "undefined" !== typeof ss.pannerAttr.distanceModel ? ss.pannerAttr.distanceModel : ns._distanceModel,
            maxDistance: "undefined" !== typeof ss.pannerAttr.maxDistance ? ss.pannerAttr.maxDistance : ns._maxDistance,
            refDistance: "undefined" !== typeof ss.pannerAttr.refDistance ? ss.pannerAttr.refDistance : ns._refDistance,
            rolloffFactor: "undefined" !== typeof ss.pannerAttr.rolloffFactor ? ss.pannerAttr.rolloffFactor : ns._rolloffFactor,
            panningModel: "undefined" !== typeof ss.pannerAttr.panningModel ? ss.pannerAttr.panningModel : ns._panningModel
          })
        } else 2 === cs.length && (ss = cs[0], Gs = parseInt(cs[1], 10));
        for (var Es = ns._getSoundIds(Gs), Ks = 0; Ks < Es.length; Ks++)
          if (us = ns._soundById(Es[Ks])) {
            var bs = us._pannerAttr;
            bs = {
              coneInnerAngle: "undefined" !== typeof ss.coneInnerAngle ? ss.coneInnerAngle : bs.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ss.coneOuterAngle ? ss.coneOuterAngle : bs.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ss.coneOuterGain ? ss.coneOuterGain : bs.coneOuterGain,
              distanceModel: "undefined" !== typeof ss.distanceModel ? ss.distanceModel : bs.distanceModel,
              maxDistance: "undefined" !== typeof ss.maxDistance ? ss.maxDistance : bs.maxDistance,
              refDistance: "undefined" !== typeof ss.refDistance ? ss.refDistance : bs.refDistance,
              rolloffFactor: "undefined" !== typeof ss.rolloffFactor ? ss.rolloffFactor : bs.rolloffFactor,
              panningModel: "undefined" !== typeof ss.panningModel ? ss.panningModel : bs.panningModel
            };
            var os = us._panner;
            os ? (os.coneInnerAngle = bs.coneInnerAngle, os.coneOuterAngle = bs.coneOuterAngle, os.coneOuterGain = bs.coneOuterGain, os.distanceModel = bs.distanceModel, os.maxDistance = bs.maxDistance, os.refDistance = bs.refDistance, os.rolloffFactor = bs.rolloffFactor, os.panningModel = bs.panningModel) : (us._pos || (us._pos = ns._pos || [0, 0, -.5]), ws(us, "spatial"))
          } return ns
      }, Sound.prototype.init = function(ss) {
        return function() {
          var ws = this,
            Gs = ws._parent;
          ws._orientation = Gs._orientation, ws._stereo = Gs._stereo, ws._pos = Gs._pos, ws._pannerAttr = Gs._pannerAttr, ss.call(this), ws._stereo ? Gs.stereo(ws._stereo) : ws._pos && Gs.pos(ws._pos[0], ws._pos[1], ws._pos[2], ws._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ss) {
        return function() {
          var ws = this,
            Gs = ws._parent;
          return ws._orientation = Gs._orientation, ws._stereo = Gs._stereo, ws._pos = Gs._pos, ws._pannerAttr = Gs._pannerAttr, ws._stereo ? Gs.stereo(ws._stereo) : ws._pos ? Gs.pos(ws._pos[0], ws._pos[1], ws._pos[2], ws._id) : ws._panner && (ws._panner.disconnect(0), ws._panner = void 0, Gs._refreshBuffer(ws)), ss.call(this)
        }
      }(Sound.prototype.reset);
      var ws = function(ss, ws) {
        "spatial" === (ws = ws || "spatial") ? (ss._panner = Howler.ctx.createPanner(), ss._panner.coneInnerAngle = ss._pannerAttr.coneInnerAngle, ss._panner.coneOuterAngle = ss._pannerAttr.coneOuterAngle, ss._panner.coneOuterGain = ss._pannerAttr.coneOuterGain, ss._panner.distanceModel = ss._pannerAttr.distanceModel, ss._panner.maxDistance = ss._pannerAttr.maxDistance, ss._panner.refDistance = ss._pannerAttr.refDistance, ss._panner.rolloffFactor = ss._pannerAttr.rolloffFactor, ss._panner.panningModel = ss._pannerAttr.panningModel, "undefined" !== typeof ss._panner.positionX ? (ss._panner.positionX.setValueAtTime(ss._pos[0], Howler.ctx.currentTime), ss._panner.positionY.setValueAtTime(ss._pos[1], Howler.ctx.currentTime), ss._panner.positionZ.setValueAtTime(ss._pos[2], Howler.ctx.currentTime)) : ss._panner.setPosition(ss._pos[0], ss._pos[1], ss._pos[2]), "undefined" !== typeof ss._panner.orientationX ? (ss._panner.orientationX.setValueAtTime(ss._orientation[0], Howler.ctx.currentTime), ss._panner.orientationY.setValueAtTime(ss._orientation[1], Howler.ctx.currentTime), ss._panner.orientationZ.setValueAtTime(ss._orientation[2], Howler.ctx.currentTime)) : ss._panner.setOrientation(ss._orientation[0], ss._orientation[1], ss._orientation[2])) : (ss._panner = Howler.ctx.createStereoPanner(), ss._panner.pan.setValueAtTime(ss._stereo, Howler.ctx.currentTime)), ss._panner.connect(ss._node), ss.po || ss._parent.pause(ss._id, !0).play(ss._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);