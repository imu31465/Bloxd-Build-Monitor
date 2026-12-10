/*! For license information please see b4ruis.131.3feda139.chunk.js.LICENSE.txt */
export const id = 131;
export const ids = [131];
export const modules = {
  7042: (ff, tf, If) => {
    var bf;
    ! function() {
      var ef = function() {
        this.init()
      };
      ef.prototype = {
        init: function() {
          var ff = this || Lf;
          return ff._counter = 1e3, ff._html5AudioPool = [], ff.html5PoolSize = 10, ff._codecs = {}, ff._howls = [], ff._muted = !1, ff._volume = 1, ff._canPlayEvent = "canplaythrough", ff._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ff.masterGain = null, ff.noAudio = !1, ff.usingWebAudio = !0, ff.autoSuspend = !0, ff.ctx = null, ff.autoUnlock = !0, ff._setup(), ff
        },
        volume: function(ff) {
          var tf = this || Lf;
          if (ff = parseFloat(ff), tf.ctx || uf(), "undefined" !== typeof ff && ff >= 0 && ff <= 1) {
            if (tf._volume = ff, tf._muted) return tf;
            tf.usingWebAudio && tf.masterGain.gain.setValueAtTime(ff, Lf.ctx.currentTime);
            for (var If = 0; If < tf._howls.length; If++)
              if (!tf._howls[If]._webAudio)
                for (var bf = tf._howls[If]._getSoundIds(), ef = 0; ef < bf.length; ef++) {
                  var nf = tf._howls[If]._soundById(bf[ef]);
                  nf && nf._node && (nf._node.volume = nf._volume * ff)
                }
            return tf
          }
          return tf._volume
        },
        mute: function(ff) {
          var tf = this || Lf;
          tf.ctx || uf(), tf._muted = ff, tf.usingWebAudio && tf.masterGain.gain.setValueAtTime(ff ? 0 : tf._volume, Lf.ctx.currentTime);
          for (var If = 0; If < tf._howls.length; If++)
            if (!tf._howls[If]._webAudio)
              for (var bf = tf._howls[If]._getSoundIds(), ef = 0; ef < bf.length; ef++) {
                var nf = tf._howls[If]._soundById(bf[ef]);
                nf && nf._node && (nf._node.muted = !!ff || nf._muted)
              }
          return tf
        },
        stop: function() {
          for (var ff = this || Lf, tf = 0; tf < ff._howls.length; tf++) ff._howls[tf].stop();
          return ff
        },
        unload: function() {
          for (var ff = this || Lf, tf = ff._howls.length - 1; tf >= 0; tf--) ff._howls[tf].unload();
          return ff.usingWebAudio && ff.ctx && "undefined" !== typeof ff.ctx.close && (ff.ctx.close(), ff.ctx = null, uf()), ff
        },
        codecs: function(ff) {
          return (this || Lf)._codecs[ff.replace(/^x-/, "")]
        },
        _setup: function() {
          var ff = this || Lf;
          if (ff.state = ff.ctx && ff.ctx.state || "suspended", ff._autoSuspend(), !ff.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ff._canPlayEvent = "canplay")
            } catch (tf) {
              ff.noAudio = !0
            } else ff.noAudio = !0;
          try {
            (new Audio).muted && (ff.noAudio = !0)
          } catch (tf) {}
          return ff.noAudio || ff._setupCodecs(), ff
        },
        _setupCodecs: function() {
          var ff = this || Lf,
            tf = null;
          try {
            tf = "undefined" !== typeof Audio ? new Audio : null
          } catch (sf) {
            return ff
          }
          if (!tf || "function" !== typeof tf.canPlayType) return ff;
          var If = tf.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            bf = ff._navigator ? ff._navigator.userAgent : "",
            ef = bf.match(/OPR\/([0-6].)/g),
            nf = ef && parseInt(ef[0].split("/")[1], 10) < 33,
            Ef = -1 !== bf.indexOf("Safari") && -1 === bf.indexOf("Chrome"),
            af = bf.match(/Version\/(.*?) /),
            df = Ef && af && parseInt(af[1], 10) < 15;
          return ff._codecs = {
            mp3: !(nf || !If && !tf.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!If,
            opus: !!tf.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!tf.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!tf.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(tf.canPlayType('audio/wav; codecs="1"') || tf.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!tf.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!tf.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(tf.canPlayType("audio/x-m4a;") || tf.canPlayType("audio/m4a;") || tf.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(tf.canPlayType("audio/x-m4b;") || tf.canPlayType("audio/m4b;") || tf.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(tf.canPlayType("audio/x-mp4;") || tf.canPlayType("audio/mp4;") || tf.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(df || !tf.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(df || !tf.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!tf.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(tf.canPlayType("audio/x-flac;") || tf.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ff
        },
        _unlockAudio: function() {
          var ff = this || Lf;
          if (!ff._audioUnlocked && ff.ctx) {
            ff._audioUnlocked = !1, ff.autoUnlock = !1, ff._mobileUnloaded || 44100 === ff.ctx.sampleRate || (ff._mobileUnloaded = !0, ff.unload()), ff._scratchBuffer = ff.ctx.createBuffer(1, 1, 22050);
            var tf = function(If) {
              for (; ff._html5AudioPool.length < ff.html5PoolSize;) try {
                var bf = new Audio;
                bf._unlocked = !0, ff._releaseHtml5Audio(bf)
              } catch (If) {
                ff.noAudio = !0;
                break
              }
              for (var ef = 0; ef < ff._howls.length; ef++)
                if (!ff._howls[ef]._webAudio)
                  for (var Lf = ff._howls[ef]._getSoundIds(), nf = 0; nf < Lf.length; nf++) {
                    var Ef = ff._howls[ef]._soundById(Lf[nf]);
                    Ef && Ef._node && !Ef._node._unlocked && (Ef._node._unlocked = !0, Ef._node.load())
                  }
              ff._autoResume();
              var af = ff.ctx.createBufferSource();
              af.buffer = ff._scratchBuffer, af.connect(ff.ctx.destination), "undefined" === typeof af.start ? af.noteOn(0) : af.start(0), "function" === typeof ff.ctx.resume && ff.ctx.resume(), af.onended = function() {
                af.disconnect(0), ff._audioUnlocked = !0, document.removeEventListener("touchstart", tf, !0), document.removeEventListener("touchend", tf, !0), document.removeEventListener("click", tf, !0), document.removeEventListener("keydown", tf, !0);
                for (var If = 0; If < ff._howls.length; If++) ff._howls[If]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", tf, !0), document.addEventListener("touchend", tf, !0), document.addEventListener("click", tf, !0), document.addEventListener("keydown", tf, !0), ff
          }
        },
        _obtainHtml5Audio: function() {
          var ff = this || Lf;
          if (ff._html5AudioPool.length) return ff._html5AudioPool.pop();
          var tf = (new Audio).play();
          return tf && "undefined" !== typeof Promise && (tf instanceof Promise || "function" === typeof tf.then) && tf.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ff) {
          var tf = this || Lf;
          return ff._unlocked && tf._html5AudioPool.push(ff), tf
        },
        _autoSuspend: function() {
          var ff = this;
          if (ff.autoSuspend && ff.ctx && "undefined" !== typeof ff.ctx.suspend && Lf.usingWebAudio) {
            for (var tf = 0; tf < ff._howls.length; tf++)
              if (ff._howls[tf]._webAudio)
                for (var If = 0; If < ff._howls[tf]._sounds.length; If++)
                  if (!ff._howls[tf]._sounds[If].fD) return ff;
            return ff._suspendTimer && clearTimeout(ff._suspendTimer), ff._suspendTimer = setTimeout((function() {
              if (ff.autoSuspend) {
                ff._suspendTimer = null, ff.state = "suspending";
                var tf = function() {
                  ff.state = "suspended", ff._resumeAfterSuspend && (delete ff._resumeAfterSuspend, ff._autoResume())
                };
                ff.ctx.suspend().then(tf, tf)
              }
            }), 3e4), ff
          }
        },
        _autoResume: function() {
          var ff = this;
          if (ff.ctx && "undefined" !== typeof ff.ctx.resume && Lf.usingWebAudio) return "running" === ff.state && "interrupted" !== ff.ctx.state && ff._suspendTimer ? (clearTimeout(ff._suspendTimer), ff._suspendTimer = null) : "suspended" === ff.state || "running" === ff.state && "interrupted" === ff.ctx.state ? (ff.ctx.resume().then((function() {
            ff.state = "running";
            for (var tf = 0; tf < ff._howls.length; tf++) ff._howls[tf]._emit("resume")
          })), ff._suspendTimer && (clearTimeout(ff._suspendTimer), ff._suspendTimer = null)) : "suspending" === ff.state && (ff._resumeAfterSuspend = !0), ff
        }
      };
      var Lf = new ef,
        nf = function(ff) {
          ff.src && 0 !== ff.src.length ? this.init(ff) : console.error("An array of source files must be passed with any new Howl.")
        };
      nf.prototype = {
        init: function(ff) {
          var tf = this;
          return Lf.ctx || uf(), tf._autoplay = ff.autoplay || !1, tf._format = "string" !== typeof ff.format ? ff.format : [ff.format], tf._html5 = ff.html5 || !1, tf._muted = ff.mute || !1, tf._loop = ff.loop || !1, tf._pool = ff.pool || 5, tf._preload = "boolean" !== typeof ff.preload && "metadata" !== ff.preload || ff.preload, tf._rate = ff.rate || 1, tf._sprite = ff.sprite || {}, tf._src = "string" !== typeof ff.src ? ff.src : [ff.src], tf._volume = void 0 !== ff.volume ? ff.volume : 1, tf._xhr = {
            method: ff.xhr && ff.xhr.method ? ff.xhr.method : "GET",
            headers: ff.xhr && ff.xhr.headers ? ff.xhr.headers : null,
            withCredentials: !(!ff.xhr || !ff.xhr.withCredentials) && ff.xhr.withCredentials
          }, tf._duration = 0, tf._state = "unloaded", tf._sounds = [], tf._endTimers = {}, tf._queue = [], tf._playLock = !1, tf._onend = ff.onend ? [{
            Ss: ff.onend
          }] : [], tf._onfade = ff.onfade ? [{
            Ss: ff.onfade
          }] : [], tf._onload = ff.onload ? [{
            Ss: ff.onload
          }] : [], tf._onloaderror = ff.onloaderror ? [{
            Ss: ff.onloaderror
          }] : [], tf._onplayerror = ff.onplayerror ? [{
            Ss: ff.onplayerror
          }] : [], tf._onpause = ff.onpause ? [{
            Ss: ff.onpause
          }] : [], tf._onplay = ff.onplay ? [{
            Ss: ff.onplay
          }] : [], tf._onstop = ff.onstop ? [{
            Ss: ff.onstop
          }] : [], tf._onmute = ff.onmute ? [{
            Ss: ff.onmute
          }] : [], tf._onvolume = ff.onvolume ? [{
            Ss: ff.onvolume
          }] : [], tf._onrate = ff.onrate ? [{
            Ss: ff.onrate
          }] : [], tf._onseek = ff.onseek ? [{
            Ss: ff.onseek
          }] : [], tf._onunlock = ff.onunlock ? [{
            Ss: ff.onunlock
          }] : [], tf._onresume = [], tf._webAudio = Lf.usingWebAudio && !tf._html5, "undefined" !== typeof Lf.ctx && Lf.ctx && Lf.autoUnlock && Lf._unlockAudio(), Lf._howls.push(tf), tf._autoplay && tf._queue.push({
            event: "play",
            action: function() {
              tf.play()
            }
          }), tf._preload && "none" !== tf._preload && tf.load(), tf
        },
        load: function() {
          var ff = this,
            tf = null;
          if (Lf.noAudio) ff._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ff._src && (ff._src = [ff._src]);
            for (var If = 0; If < ff._src.length; If++) {
              var bf, ef;
              if (ff._format && ff._format[If]) bf = ff._format[If];
              else {
                if ("string" !== typeof(ef = ff._src[If])) {
                  ff._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(bf = /^data:audio\/([^;,]+);/i.exec(ef)) || (bf = /\.([^.]+)$/.exec(ef.split("?", 1)[0])), bf && (bf = bf[1].toLowerCase())
              }
              if (bf || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), bf && Lf.codecs(bf)) {
                tf = ff._src[If];
                break
              }
            }
            if (tf) return ff._src = tf, ff._state = "loading", "https:" === window.location.protocol && "http:" === tf.slice(0, 5) && (ff._html5 = !0, ff._webAudio = !1), new Ef(ff), ff._webAudio && df(ff), ff;
            ff._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ff, tf) {
          var If = this,
            bf = null;
          if ("number" === typeof ff) bf = ff, ff = null;
          else {
            if ("string" === typeof ff && "loaded" === If._state && !If._sprite[ff]) return null;
            if ("undefined" === typeof ff && (ff = "__default", !If._playLock)) {
              for (var ef = 0, nf = 0; nf < If._sounds.length; nf++) If._sounds[nf].fD && !If._sounds[nf]._ended && (ef++, bf = If._sounds[nf]._id);
              1 === ef ? ff = null : bf = null
            }
          }
          var Ef = bf ? If._soundById(bf) : If._inactiveSound();
          if (!Ef) return null;
          if (bf && !ff && (ff = Ef._sprite || "__default"), "loaded" !== If._state) {
            Ef._sprite = ff, Ef._ended = !1;
            var af = Ef._id;
            return If._queue.push({
              event: "play",
              action: function() {
                If.play(af)
              }
            }), af
          }
          if (bf && !Ef.fD) return tf || If._loadQueue("play"), Ef._id;
          If._webAudio && Lf._autoResume();
          var df = Math.max(0, Ef._seek > 0 ? Ef._seek : If._sprite[ff][0] / 1e3),
            sf = Math.max(0, (If._sprite[ff][0] + If._sprite[ff][1]) / 1e3 - df),
            Df = 1e3 * sf / Math.abs(Ef._rate),
            zf = If._sprite[ff][0] / 1e3,
            uf = (If._sprite[ff][0] + If._sprite[ff][1]) / 1e3;
          Ef._sprite = ff, Ef._ended = !1;
          var Xf = function() {
            Ef.fD = !1, Ef._seek = df, Ef._start = zf, Ef._stop = uf, Ef._loop = !(!Ef._loop && !If._sprite[ff][2])
          };
          if (!(df >= uf)) {
            var of = Ef._node;
            if (If._webAudio) {
              var Cf = function() {
                If._playLock = !1, Xf(), If._refreshBuffer(Ef);
                var ff = Ef._muted || If._muted ? 0 : Ef._volume;
                of.gain.setValueAtTime(ff, Lf.ctx.currentTime), Ef._playStart = Lf.ctx.currentTime, "undefined" === typeof of.bufferSource.start ? Ef._loop ? of.bufferSource.noteGrainOn(0, df, 86400) : of.bufferSource.noteGrainOn(0, df, sf) : Ef._loop ? of.bufferSource.start(0, df, 86400) : of.bufferSource.start(0, df, sf), Df !== 1 / 0 && (If._endTimers[Ef._id] = setTimeout(If._ended.bind(If, Ef), Df)), tf || setTimeout((function() {
                  If._emit("play", Ef._id), If._loadQueue()
                }), 0)
              };
              "running" === Lf.state && "interrupted" !== Lf.ctx.state ? Cf() : (If._playLock = !0, If.once("resume", Cf), If._clearTimer(Ef._id))
            } else {
              var wf = function() {
                of.currentTime = df, of.muted = Ef._muted || If._muted || Lf._muted || of.muted, of.volume = Ef._volume * Lf.volume(), of.playbackRate = Ef._rate;
                try {
                  var bf = of.play();
                  if (bf && "undefined" !== typeof Promise && (bf instanceof Promise || "function" === typeof bf.then) ? (If._playLock = !0, Xf(), bf.then((function() {
                      If._playLock = !1, of._unlocked = !0, tf ? If._loadQueue() : If._emit("play", Ef._id)
                    })).catch((function() {
                      If._playLock = !1, If._emit("playerror", Ef._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Ef._ended = !0, Ef.fD = !0
                    }))) : tf || (If._playLock = !1, Xf(), If._emit("play", Ef._id)), of.playbackRate = Ef._rate, of.paused) return void If._emit("playerror", Ef._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ff || Ef._loop ? If._endTimers[Ef._id] = setTimeout(If._ended.bind(If, Ef), Df) : (If._endTimers[Ef._id] = function() {
                    If._ended(Ef), of.removeEventListener("ended", If._endTimers[Ef._id], !1)
                  }, of.addEventListener("ended", If._endTimers[Ef._id], !1))
                } catch (ef) {
                  If._emit("playerror", Ef._id, ef)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === of.src && (of.src = If._src, of.load());
              var Uf = window && window.ejecta || !of.readyState && Lf._navigator.isCocoonJS;
              if (of.readyState >= 3 || Uf) wf();
              else {
                If._playLock = !0, If._state = "loading";
                var Jf = function() {
                  If._state = "loaded", wf(), of.removeEventListener(Lf._canPlayEvent, Jf, !1)
                };
                of.addEventListener(Lf._canPlayEvent, Jf, !1), If._clearTimer(Ef._id)
              }
            }
            return Ef._id
          }
          If._ended(Ef)
        },
        pause: function(ff) {
          var tf = this;
          if ("loaded" !== tf._state || tf._playLock) return tf._queue.push({
            event: "pause",
            action: function() {
              tf.pause(ff)
            }
          }), tf;
          for (var If = tf._getSoundIds(ff), bf = 0; bf < If.length; bf++) {
            tf._clearTimer(If[bf]);
            var ef = tf._soundById(If[bf]);
            if (ef && !ef.fD && (ef._seek = tf.seek(If[bf]), ef._rateSeek = 0, ef.fD = !0, tf._stopFade(If[bf]), ef._node))
              if (tf._webAudio) {
                if (!ef._node.bufferSource) continue;
                "undefined" === typeof ef._node.bufferSource.stop ? ef._node.bufferSource.noteOff(0) : ef._node.bufferSource.stop(0), tf._cleanBuffer(ef._node)
              } else isNaN(ef._node.duration) && ef._node.duration !== 1 / 0 || ef._node.pause();
            arguments[1] || tf._emit("pause", ef ? ef._id : null)
          }
          return tf
        },
        stop: function(ff, tf) {
          var If = this;
          if ("loaded" !== If._state || If._playLock) return If._queue.push({
            event: "stop",
            action: function() {
              If.stop(ff)
            }
          }), If;
          for (var bf = If._getSoundIds(ff), ef = 0; ef < bf.length; ef++) {
            If._clearTimer(bf[ef]);
            var Lf = If._soundById(bf[ef]);
            Lf && (Lf._seek = Lf._start || 0, Lf._rateSeek = 0, Lf.fD = !0, Lf._ended = !0, If._stopFade(bf[ef]), Lf._node && (If._webAudio ? Lf._node.bufferSource && ("undefined" === typeof Lf._node.bufferSource.stop ? Lf._node.bufferSource.noteOff(0) : Lf._node.bufferSource.stop(0), If._cleanBuffer(Lf._node)) : isNaN(Lf._node.duration) && Lf._node.duration !== 1 / 0 || (Lf._node.currentTime = Lf._start || 0, Lf._node.pause(), Lf._node.duration === 1 / 0 && If._clearSound(Lf._node))), tf || If._emit("stop", Lf._id))
          }
          return If
        },
        mute: function(ff, tf) {
          var If = this;
          if ("loaded" !== If._state || If._playLock) return If._queue.push({
            event: "mute",
            action: function() {
              If.mute(ff, tf)
            }
          }), If;
          if ("undefined" === typeof tf) {
            if ("boolean" !== typeof ff) return If._muted;
            If._muted = ff
          }
          for (var bf = If._getSoundIds(tf), ef = 0; ef < bf.length; ef++) {
            var nf = If._soundById(bf[ef]);
            nf && (nf._muted = ff, nf._interval && If._stopFade(nf._id), If._webAudio && nf._node ? nf._node.gain.setValueAtTime(ff ? 0 : nf._volume, Lf.ctx.currentTime) : nf._node && (nf._node.muted = !!Lf._muted || ff), If._emit("mute", nf._id))
          }
          return If
        },
        volume: function() {
          var ff, tf, If, bf = this,
            ef = arguments;
          if (0 === ef.length) return bf._volume;
          if (1 === ef.length || 2 === ef.length && "undefined" === typeof ef[1] ? bf._getSoundIds().indexOf(ef[0]) >= 0 ? tf = parseInt(ef[0], 10) : ff = parseFloat(ef[0]) : ef.length >= 2 && (ff = parseFloat(ef[0]), tf = parseInt(ef[1], 10)), !("undefined" !== typeof ff && ff >= 0 && ff <= 1)) return (If = tf ? bf._soundById(tf) : bf._sounds[0]) ? If._volume : 0;
          if ("loaded" !== bf._state || bf._playLock) return bf._queue.push({
            event: "volume",
            action: function() {
              bf.volume.apply(bf, ef)
            }
          }), bf;
          "undefined" === typeof tf && (bf._volume = ff), tf = bf._getSoundIds(tf);
          for (var nf = 0; nf < tf.length; nf++)(If = bf._soundById(tf[nf])) && (If._volume = ff, ef[2] || bf._stopFade(tf[nf]), bf._webAudio && If._node && !If._muted ? If._node.gain.setValueAtTime(ff, Lf.ctx.currentTime) : If._node && !If._muted && (If._node.volume = ff * Lf.volume()), bf._emit("volume", If._id));
          return bf
        },
        fade: function(ff, tf, If, bf) {
          var ef = this;
          if ("loaded" !== ef._state || ef._playLock) return ef._queue.push({
            event: "fade",
            action: function() {
              ef.fade(ff, tf, If, bf)
            }
          }), ef;
          ff = Math.min(Math.max(0, parseFloat(ff)), 1), tf = Math.min(Math.max(0, parseFloat(tf)), 1), If = parseFloat(If), ef.volume(ff, bf);
          for (var nf = ef._getSoundIds(bf), Ef = 0; Ef < nf.length; Ef++) {
            var af = ef._soundById(nf[Ef]);
            if (af) {
              if (bf || ef._stopFade(nf[Ef]), ef._webAudio && !af._muted) {
                var df = Lf.ctx.currentTime,
                  sf = df + If / 1e3;
                af._volume = ff, af._node.gain.setValueAtTime(ff, df), af._node.gain.linearRampToValueAtTime(tf, sf)
              }
              ef._startFadeInterval(af, ff, tf, If, nf[Ef], "undefined" === typeof bf)
            }
          }
          return ef
        },
        _startFadeInterval: function(ff, tf, If, bf, ef, Lf) {
          var nf = this,
            Ef = tf,
            af = If - tf,
            df = Math.abs(af / .01),
            sf = Math.max(4, df > 0 ? bf / df : bf),
            Df = Date.now();
          ff._fadeTo = If, ff._interval = setInterval((function() {
            var ef = (Date.now() - Df) / bf;
            Df = Date.now(), Ef += af * ef, Ef = Math.round(100 * Ef) / 100, Ef = af < 0 ? Math.max(If, Ef) : Math.min(If, Ef), nf._webAudio ? ff._volume = Ef : nf.volume(Ef, ff._id, !0), Lf && (nf._volume = Ef), (If < tf && Ef <= If || If > tf && Ef >= If) && (clearInterval(ff._interval), ff._interval = null, ff._fadeTo = null, nf.volume(If, ff._id), nf._emit("fade", ff._id))
          }), sf)
        },
        _stopFade: function(ff) {
          var tf = this,
            If = tf._soundById(ff);
          return If && If._interval && (tf._webAudio && If._node.gain.cancelScheduledValues(Lf.ctx.currentTime), clearInterval(If._interval), If._interval = null, tf.volume(If._fadeTo, ff), If._fadeTo = null, tf._emit("fade", ff)), tf
        },
        loop: function() {
          var ff, tf, If, bf = this,
            ef = arguments;
          if (0 === ef.length) return bf._loop;
          if (1 === ef.length) {
            if ("boolean" !== typeof ef[0]) return !!(If = bf._soundById(parseInt(ef[0], 10))) && If._loop;
            ff = ef[0], bf._loop = ff
          } else 2 === ef.length && (ff = ef[0], tf = parseInt(ef[1], 10));
          for (var Lf = bf._getSoundIds(tf), nf = 0; nf < Lf.length; nf++)(If = bf._soundById(Lf[nf])) && (If._loop = ff, bf._webAudio && If._node && If._node.bufferSource && (If._node.bufferSource.loop = ff, ff && (If._node.bufferSource.loopStart = If._start || 0, If._node.bufferSource.loopEnd = If._stop, bf.playing(Lf[nf]) && (bf.pause(Lf[nf], !0), bf.play(Lf[nf], !0)))));
          return bf
        },
        rate: function() {
          var ff, tf, If, bf = this,
            ef = arguments;
          if (0 === ef.length) tf = bf._sounds[0]._id;
          else if (1 === ef.length) {
            bf._getSoundIds().indexOf(ef[0]) >= 0 ? tf = parseInt(ef[0], 10) : ff = parseFloat(ef[0])
          } else 2 === ef.length && (ff = parseFloat(ef[0]), tf = parseInt(ef[1], 10));
          if ("number" !== typeof ff) return (If = bf._soundById(tf)) ? If._rate : bf._rate;
          if ("loaded" !== bf._state || bf._playLock) return bf._queue.push({
            event: "rate",
            action: function() {
              bf.rate.apply(bf, ef)
            }
          }), bf;
          "undefined" === typeof tf && (bf._rate = ff), tf = bf._getSoundIds(tf);
          for (var nf = 0; nf < tf.length; nf++)
            if (If = bf._soundById(tf[nf])) {
              bf.playing(tf[nf]) && (If._rateSeek = bf.seek(tf[nf]), If._playStart = bf._webAudio ? Lf.ctx.currentTime : If._playStart), If._rate = ff, bf._webAudio && If._node && If._node.bufferSource ? If._node.bufferSource.playbackRate.setValueAtTime(ff, Lf.ctx.currentTime) : If._node && (If._node.playbackRate = ff);
              var Ef = bf.seek(tf[nf]),
                af = 1e3 * ((bf._sprite[If._sprite][0] + bf._sprite[If._sprite][1]) / 1e3 - Ef) / Math.abs(If._rate);
              !bf._endTimers[tf[nf]] && If.fD || (bf._clearTimer(tf[nf]), bf._endTimers[tf[nf]] = setTimeout(bf._ended.bind(bf, If), af)), bf._emit("rate", If._id)
            } return bf
        },
        seek: function() {
          var ff, tf, If = this,
            bf = arguments;
          if (0 === bf.length) If._sounds.length && (tf = If._sounds[0]._id);
          else if (1 === bf.length) {
            If._getSoundIds().indexOf(bf[0]) >= 0 ? tf = parseInt(bf[0], 10) : If._sounds.length && (tf = If._sounds[0]._id, ff = parseFloat(bf[0]))
          } else 2 === bf.length && (ff = parseFloat(bf[0]), tf = parseInt(bf[1], 10));
          if ("undefined" === typeof tf) return 0;
          if ("number" === typeof ff && ("loaded" !== If._state || If._playLock)) return If._queue.push({
            event: "seek",
            action: function() {
              If.seek.apply(If, bf)
            }
          }), If;
          var ef = If._soundById(tf);
          if (ef) {
            if (!("number" === typeof ff && ff >= 0)) {
              if (If._webAudio) {
                var nf = If.playing(tf) ? Lf.ctx.currentTime - ef._playStart : 0,
                  Ef = ef._rateSeek ? ef._rateSeek - ef._seek : 0;
                return ef._seek + (Ef + nf * Math.abs(ef._rate))
              }
              return ef._node.currentTime
            }
            var af = If.playing(tf);
            af && If.pause(tf, !0), ef._seek = ff, ef._ended = !1, If._clearTimer(tf), If._webAudio || !ef._node || isNaN(ef._node.duration) || (ef._node.currentTime = ff);
            var df = function() {
              af && If.play(tf, !0), If._emit("seek", tf)
            };
            if (af && !If._webAudio) {
              var sf = function() {
                If._playLock ? setTimeout(sf, 0) : df()
              };
              setTimeout(sf, 0)
            } else df()
          }
          return If
        },
        playing: function(ff) {
          var tf = this;
          if ("number" === typeof ff) {
            var If = tf._soundById(ff);
            return !!If && !If.fD
          }
          for (var bf = 0; bf < tf._sounds.length; bf++)
            if (!tf._sounds[bf].fD) return !0;
          return !1
        },
        duration: function(ff) {
          var tf = this,
            If = tf._duration,
            bf = tf._soundById(ff);
          return bf && (If = tf._sprite[bf._sprite][1] / 1e3), If
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ff = this, tf = ff._sounds, If = 0; If < tf.length; If++) tf[If].fD || ff.stop(tf[If]._id), ff._webAudio || (ff._clearSound(tf[If]._node), tf[If]._node.removeEventListener("error", tf[If]._errorFn, !1), tf[If]._node.removeEventListener(Lf._canPlayEvent, tf[If]._loadFn, !1), tf[If]._node.removeEventListener("ended", tf[If]._endFn, !1), Lf._releaseHtml5Audio(tf[If]._node)), delete tf[If]._node, ff._clearTimer(tf[If]._id);
          var bf = Lf._howls.indexOf(ff);
          bf >= 0 && Lf._howls.splice(bf, 1);
          var ef = !0;
          for (If = 0; If < Lf._howls.length; If++)
            if (Lf._howls[If]._src === ff._src || ff._src.indexOf(Lf._howls[If]._src) >= 0) {
              ef = !1;
              break
            } return af && ef && delete af[ff._src], Lf.noAudio = !1, ff._state = "unloaded", ff._sounds = [], ff = null, null
        },
        on: function(ff, tf, If, bf) {
          var ef = this["_on" + ff];
          return "function" === typeof tf && ef.push(bf ? {
            id: If,
            Ss: tf,
            once: bf
          } : {
            id: If,
            Ss: tf
          }), this
        },
        off: function(ff, tf, If) {
          var bf = this,
            ef = bf["_on" + ff],
            Lf = 0;
          if ("number" === typeof tf && (If = tf, tf = null), tf || If)
            for (Lf = 0; Lf < ef.length; Lf++) {
              var nf = If === ef[Lf].id;
              if (tf === ef[Lf].Ss && nf || !tf && nf) {
                ef.splice(Lf, 1);
                break
              }
            } else if (ff) bf["_on" + ff] = [];
            else {
              var Ef = Object.keys(bf);
              for (Lf = 0; Lf < Ef.length; Lf++) 0 === Ef[Lf].indexOf("_on") && Array.isArray(bf[Ef[Lf]]) && (bf[Ef[Lf]] = [])
            } return bf
        },
        once: function(ff, tf, If) {
          return this.on(ff, tf, If, 1), this
        },
        _emit: function(ff, tf, If) {
          for (var bf = this, ef = bf["_on" + ff], Lf = ef.length - 1; Lf >= 0; Lf--) ef[Lf].id && ef[Lf].id !== tf && "load" !== ff || (setTimeout(function(ff) {
            ff.call(this, tf, If)
          }.bind(bf, ef[Lf].Ss), 0), ef[Lf].once && bf.off(ff, ef[Lf].Ss, ef[Lf].id));
          return bf._loadQueue(ff), bf
        },
        _loadQueue: function(ff) {
          var tf = this;
          if (tf._queue.length > 0) {
            var If = tf._queue[0];
            If.event === ff && (tf._queue.shift(), tf._loadQueue()), ff || If.action()
          }
          return tf
        },
        _ended: function(ff) {
          var tf = this,
            If = ff._sprite;
          if (!tf._webAudio && ff._node && !ff._node.paused && !ff._node.ended && ff._node.currentTime < ff._stop) return setTimeout(tf._ended.bind(tf, ff), 100), tf;
          var bf = !(!ff._loop && !tf._sprite[If][2]);
          if (tf._emit("end", ff._id), !tf._webAudio && bf && tf.stop(ff._id, !0).play(ff._id), tf._webAudio && bf) {
            tf._emit("play", ff._id), ff._seek = ff._start || 0, ff._rateSeek = 0, ff._playStart = Lf.ctx.currentTime;
            var ef = 1e3 * (ff._stop - ff._start) / Math.abs(ff._rate);
            tf._endTimers[ff._id] = setTimeout(tf._ended.bind(tf, ff), ef)
          }
          return tf._webAudio && !bf && (ff.fD = !0, ff._ended = !0, ff._seek = ff._start || 0, ff._rateSeek = 0, tf._clearTimer(ff._id), tf._cleanBuffer(ff._node), Lf._autoSuspend()), tf._webAudio || bf || tf.stop(ff._id, !0), tf
        },
        _clearTimer: function(ff) {
          var tf = this;
          if (tf._endTimers[ff]) {
            if ("function" !== typeof tf._endTimers[ff]) clearTimeout(tf._endTimers[ff]);
            else {
              var If = tf._soundById(ff);
              If && If._node && If._node.removeEventListener("ended", tf._endTimers[ff], !1)
            }
            delete tf._endTimers[ff]
          }
          return tf
        },
        _soundById: function(ff) {
          for (var tf = this, If = 0; If < tf._sounds.length; If++)
            if (ff === tf._sounds[If]._id) return tf._sounds[If];
          return null
        },
        _inactiveSound: function() {
          var ff = this;
          ff._drain();
          for (var tf = 0; tf < ff._sounds.length; tf++)
            if (ff._sounds[tf]._ended) return ff._sounds[tf].reset();
          return new Ef(ff)
        },
        _drain: function() {
          var ff = this,
            tf = ff._pool,
            If = 0,
            bf = 0;
          if (!(ff._sounds.length < tf)) {
            for (bf = 0; bf < ff._sounds.length; bf++) ff._sounds[bf]._ended && If++;
            for (bf = ff._sounds.length - 1; bf >= 0; bf--) {
              if (If <= tf) return;
              ff._sounds[bf]._ended && (ff._webAudio && ff._sounds[bf]._node && ff._sounds[bf]._node.disconnect(0), ff._sounds.splice(bf, 1), If--)
            }
          }
        },
        _getSoundIds: function(ff) {
          if ("undefined" === typeof ff) {
            for (var tf = [], If = 0; If < this._sounds.length; If++) tf.push(this._sounds[If]._id);
            return tf
          }
          return [ff]
        },
        _refreshBuffer: function(ff) {
          return ff._node.bufferSource = Lf.ctx.createBufferSource(), ff._node.bufferSource.buffer = af[this._src], ff._panner ? ff._node.bufferSource.connect(ff._panner) : ff._node.bufferSource.connect(ff._node), ff._node.bufferSource.loop = ff._loop, ff._loop && (ff._node.bufferSource.loopStart = ff._start || 0, ff._node.bufferSource.loopEnd = ff._stop || 0), ff._node.bufferSource.playbackRate.setValueAtTime(ff._rate, Lf.ctx.currentTime), this
        },
        _cleanBuffer: function(ff) {
          var tf = Lf._navigator && Lf._navigator.vendor.indexOf("Apple") >= 0;
          if (Lf._scratchBuffer && ff.bufferSource && (ff.bufferSource.onended = null, ff.bufferSource.disconnect(0), tf)) try {
            ff.bufferSource.buffer = Lf._scratchBuffer
          } catch (If) {}
          return ff.bufferSource = null, this
        },
        _clearSound: function(ff) {
          /MSIE |Trident\//.test(Lf._navigator && Lf._navigator.userAgent) || (ff.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Ef = function(ff) {
        this._parent = ff, this.init()
      };
      Ef.prototype = {
        init: function() {
          var ff = this,
            tf = ff._parent;
          return ff._muted = tf._muted, ff._loop = tf._loop, ff._volume = tf._volume, ff._rate = tf._rate, ff._seek = 0, ff.fD = !0, ff._ended = !0, ff._sprite = "__default", ff._id = ++Lf._counter, tf._sounds.push(ff), ff.create(), ff
        },
        create: function() {
          var ff = this,
            tf = ff._parent,
            If = Lf._muted || ff._muted || ff._parent._muted ? 0 : ff._volume;
          return tf._webAudio ? (ff._node = "undefined" === typeof Lf.ctx.createGain ? Lf.ctx.createGainNode() : Lf.ctx.createGain(), ff._node.gain.setValueAtTime(If, Lf.ctx.currentTime), ff._node.paused = !0, ff._node.connect(Lf.masterGain)) : Lf.noAudio || (ff._node = Lf._obtainHtml5Audio(), ff._errorFn = ff._errorListener.bind(ff), ff._node.addEventListener("error", ff._errorFn, !1), ff._loadFn = ff._loadListener.bind(ff), ff._node.addEventListener(Lf._canPlayEvent, ff._loadFn, !1), ff._endFn = ff._endListener.bind(ff), ff._node.addEventListener("ended", ff._endFn, !1), ff._node.src = tf._src, ff._node.preload = !0 === tf._preload ? "auto" : tf._preload, ff._node.volume = If * Lf.volume(), ff._node.load()), ff
        },
        reset: function() {
          var ff = this,
            tf = ff._parent;
          return ff._muted = tf._muted, ff._loop = tf._loop, ff._volume = tf._volume, ff._rate = tf._rate, ff._seek = 0, ff._rateSeek = 0, ff.fD = !0, ff._ended = !0, ff._sprite = "__default", ff._id = ++Lf._counter, ff
        },
        _errorListener: function() {
          var ff = this;
          ff._parent._emit("loaderror", ff._id, ff._node.error ? ff._node.error.code : 0), ff._node.removeEventListener("error", ff._errorFn, !1)
        },
        _loadListener: function() {
          var ff = this,
            tf = ff._parent;
          tf._duration = Math.ceil(10 * ff._node.duration) / 10, 0 === Object.keys(tf._sprite).length && (tf._sprite = {
            __default: [0, 1e3 * tf._duration]
          }), "loaded" !== tf._state && (tf._state = "loaded", tf._emit("load"), tf._loadQueue()), ff._node.removeEventListener(Lf._canPlayEvent, ff._loadFn, !1)
        },
        _endListener: function() {
          var ff = this,
            tf = ff._parent;
          tf._duration === 1 / 0 && (tf._duration = Math.ceil(10 * ff._node.duration) / 10, tf._sprite.__default[1] === 1 / 0 && (tf._sprite.__default[1] = 1e3 * tf._duration), tf._ended(ff)), ff._node.removeEventListener("ended", ff._endFn, !1)
        }
      };
      var af = {},
        df = function(ff) {
          var tf = ff._src;
          if (af[tf]) return ff._duration = af[tf].duration, void zf(ff);
          if (/^data:[^;]+;base64,/.test(tf)) {
            for (var If = atob(tf.split(",")[1]), bf = new Uint8Array(If.length), ef = 0; ef < If.length; ++ef) bf[ef] = If.charCodeAt(ef);
            Df(bf.buffer, ff)
          } else {
            var Lf = new XMLHttpRequest;
            Lf.open(ff._xhr.method, tf, !0), Lf.withCredentials = ff._xhr.withCredentials, Lf.responseType = "arraybuffer", ff._xhr.headers && Object.keys(ff._xhr.headers).forEach((function(tf) {
              Lf.setRequestHeader(tf, ff._xhr.headers[tf])
            })), Lf.onload = function() {
              var tf = (Lf.status + "")[0];
              "0" === tf || "2" === tf || "3" === tf ? Df(Lf.response, ff) : ff._emit("loaderror", null, "Failed loading audio file with status: " + Lf.status + ".")
            }, Lf.onerror = function() {
              ff._webAudio && (ff._html5 = !0, ff._webAudio = !1, ff._sounds = [], delete af[tf], ff.load())
            }, sf(Lf)
          }
        },
        sf = function(ff) {
          try {
            ff.send()
          } catch (tf) {
            ff.onerror()
          }
        },
        Df = function(ff, tf) {
          var If = function() {
              tf._emit("loaderror", null, "Decoding audio data failed.")
            },
            bf = function(ff) {
              ff && tf._sounds.length > 0 ? (af[tf._src] = ff, zf(tf, ff)) : If()
            };
          "undefined" !== typeof Promise && 1 === Lf.ctx.decodeAudioData.length ? Lf.ctx.decodeAudioData(ff).then(bf).catch(If) : Lf.ctx.decodeAudioData(ff, bf, If)
        },
        zf = function(ff, tf) {
          tf && !ff._duration && (ff._duration = tf.duration), 0 === Object.keys(ff._sprite).length && (ff._sprite = {
            __default: [0, 1e3 * ff._duration]
          }), "loaded" !== ff._state && (ff._state = "loaded", ff._emit("load"), ff._loadQueue())
        },
        uf = function() {
          if (Lf.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Lf.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Lf.ctx = new webkitAudioContext : Lf.usingWebAudio = !1
            } catch (ef) {
              Lf.usingWebAudio = !1
            }
            Lf.ctx || (Lf.usingWebAudio = !1);
            var ff = /iP(hone|od|ad)/.test(Lf._navigator && Lf._navigator.platform),
              tf = Lf._navigator && Lf._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              If = tf ? parseInt(tf[1], 10) : null;
            if (ff && If && If < 9) {
              var bf = /safari/.test(Lf._navigator && Lf._navigator.userAgent.toLowerCase());
              Lf._navigator && !bf && (Lf.usingWebAudio = !1)
            }
            Lf.usingWebAudio && (Lf.masterGain = "undefined" === typeof Lf.ctx.createGain ? Lf.ctx.createGainNode() : Lf.ctx.createGain(), Lf.masterGain.gain.setValueAtTime(Lf._muted ? 0 : Lf._volume, Lf.ctx.currentTime), Lf.masterGain.connect(Lf.ctx.destination)), Lf._setup()
          }
        };
      void 0 === (bf = function() {
        return {
          Howler: Lf,
          Howl: nf
        }
      }.apply(tf, [])) || (ff.exports = bf), tf.Howler = Lf, tf.Howl = nf, "undefined" !== typeof If.g ? (If.g.HowlerGlobal = ef, If.g.Howler = Lf, If.g.Howl = nf, If.g.Sound = Ef) : "undefined" !== typeof window && (window.HowlerGlobal = ef, window.Howler = Lf, window.Howl = nf, window.Sound = Ef)
    }(),
    function() {
      var ff;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ff) {
        var tf = this;
        if (!tf.ctx || !tf.ctx.listener) return tf;
        for (var If = tf._howls.length - 1; If >= 0; If--) tf._howls[If].stereo(ff);
        return tf
      }, HowlerGlobal.prototype.pos = function(ff, tf, If) {
        var bf = this;
        return bf.ctx && bf.ctx.listener ? (tf = "number" !== typeof tf ? bf._pos[1] : tf, If = "number" !== typeof If ? bf._pos[2] : If, "number" !== typeof ff ? bf._pos : (bf._pos = [ff, tf, If], "undefined" !== typeof bf.ctx.listener.positionX ? (bf.ctx.listener.positionX.setTargetAtTime(bf._pos[0], Howler.ctx.currentTime, .1), bf.ctx.listener.positionY.setTargetAtTime(bf._pos[1], Howler.ctx.currentTime, .1), bf.ctx.listener.positionZ.setTargetAtTime(bf._pos[2], Howler.ctx.currentTime, .1)) : bf.ctx.listener.setPosition(bf._pos[0], bf._pos[1], bf._pos[2]), bf)) : bf
      }, HowlerGlobal.prototype.orientation = function(ff, tf, If, bf, ef, Lf) {
        var nf = this;
        if (!nf.ctx || !nf.ctx.listener) return nf;
        var Ef = nf._orientation;
        return tf = "number" !== typeof tf ? Ef[1] : tf, If = "number" !== typeof If ? Ef[2] : If, bf = "number" !== typeof bf ? Ef[3] : bf, ef = "number" !== typeof ef ? Ef[4] : ef, Lf = "number" !== typeof Lf ? Ef[5] : Lf, "number" !== typeof ff ? Ef : (nf._orientation = [ff, tf, If, bf, ef, Lf], "undefined" !== typeof nf.ctx.listener.forwardX ? (nf.ctx.listener.forwardX.setTargetAtTime(ff, Howler.ctx.currentTime, .1), nf.ctx.listener.forwardY.setTargetAtTime(tf, Howler.ctx.currentTime, .1), nf.ctx.listener.forwardZ.setTargetAtTime(If, Howler.ctx.currentTime, .1), nf.ctx.listener.upX.setTargetAtTime(bf, Howler.ctx.currentTime, .1), nf.ctx.listener.upY.setTargetAtTime(ef, Howler.ctx.currentTime, .1), nf.ctx.listener.upZ.setTargetAtTime(Lf, Howler.ctx.currentTime, .1)) : nf.ctx.listener.setOrientation(ff, tf, If, bf, ef, Lf), nf)
      }, Howl.prototype.init = (ff = Howl.prototype.init, function(tf) {
        var If = this;
        return If._orientation = tf.orientation || [1, 0, 0], If._stereo = tf.stereo || null, If._pos = tf.pos || null, If._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof tf.coneInnerAngle ? tf.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof tf.coneOuterAngle ? tf.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof tf.coneOuterGain ? tf.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof tf.distanceModel ? tf.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof tf.maxDistance ? tf.maxDistance : 1e4,
          panningModel: "undefined" !== typeof tf.panningModel ? tf.panningModel : "HRTF",
          refDistance: "undefined" !== typeof tf.refDistance ? tf.refDistance : 1,
          rolloffFactor: "undefined" !== typeof tf.rolloffFactor ? tf.rolloffFactor : 1
        }, If._onstereo = tf.onstereo ? [{
          Ss: tf.onstereo
        }] : [], If._onpos = tf.onpos ? [{
          Ss: tf.onpos
        }] : [], If._onorientation = tf.onorientation ? [{
          Ss: tf.onorientation
        }] : [], ff.call(this, tf)
      }), Howl.prototype.stereo = function(ff, If) {
        var bf = this;
        if (!bf._webAudio) return bf;
        if ("loaded" !== bf._state) return bf._queue.push({
          event: "stereo",
          action: function() {
            bf.stereo(ff, If)
          }
        }), bf;
        var ef = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof If) {
          if ("number" !== typeof ff) return bf._stereo;
          bf._stereo = ff, bf._pos = [ff, 0, 0]
        }
        for (var Lf = bf._getSoundIds(If), nf = 0; nf < Lf.length; nf++) {
          var Ef = bf._soundById(Lf[nf]);
          if (Ef) {
            if ("number" !== typeof ff) return Ef._stereo;
            Ef._stereo = ff, Ef._pos = [ff, 0, 0], Ef._node && (Ef._pannerAttr.panningModel = "equalpower", Ef._panner && Ef._panner.pan || tf(Ef, ef), "spatial" === ef ? "undefined" !== typeof Ef._panner.positionX ? (Ef._panner.positionX.setValueAtTime(ff, Howler.ctx.currentTime), Ef._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Ef._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Ef._panner.setPosition(ff, 0, 0) : Ef._panner.pan.setValueAtTime(ff, Howler.ctx.currentTime)), bf._emit("stereo", Ef._id)
          }
        }
        return bf
      }, Howl.prototype.pos = function(ff, If, bf, ef) {
        var Lf = this;
        if (!Lf._webAudio) return Lf;
        if ("loaded" !== Lf._state) return Lf._queue.push({
          event: "pos",
          action: function() {
            Lf.pos(ff, If, bf, ef)
          }
        }), Lf;
        if (If = "number" !== typeof If ? 0 : If, bf = "number" !== typeof bf ? -.5 : bf, "undefined" === typeof ef) {
          if ("number" !== typeof ff) return Lf._pos;
          Lf._pos = [ff, If, bf]
        }
        for (var nf = Lf._getSoundIds(ef), Ef = 0; Ef < nf.length; Ef++) {
          var af = Lf._soundById(nf[Ef]);
          if (af) {
            if ("number" !== typeof ff) return af._pos;
            af._pos = [ff, If, bf], af._node && (af._panner && !af._panner.pan || tf(af, "spatial"), "undefined" !== typeof af._panner.positionX ? (af._panner.positionX.setValueAtTime(ff, Howler.ctx.currentTime), af._panner.positionY.setValueAtTime(If, Howler.ctx.currentTime), af._panner.positionZ.setValueAtTime(bf, Howler.ctx.currentTime)) : af._panner.setPosition(ff, If, bf)), Lf._emit("pos", af._id)
          }
        }
        return Lf
      }, Howl.prototype.orientation = function(ff, If, bf, ef) {
        var Lf = this;
        if (!Lf._webAudio) return Lf;
        if ("loaded" !== Lf._state) return Lf._queue.push({
          event: "orientation",
          action: function() {
            Lf.orientation(ff, If, bf, ef)
          }
        }), Lf;
        if (If = "number" !== typeof If ? Lf._orientation[1] : If, bf = "number" !== typeof bf ? Lf._orientation[2] : bf, "undefined" === typeof ef) {
          if ("number" !== typeof ff) return Lf._orientation;
          Lf._orientation = [ff, If, bf]
        }
        for (var nf = Lf._getSoundIds(ef), Ef = 0; Ef < nf.length; Ef++) {
          var af = Lf._soundById(nf[Ef]);
          if (af) {
            if ("number" !== typeof ff) return af._orientation;
            af._orientation = [ff, If, bf], af._node && (af._panner || (af._pos || (af._pos = Lf._pos || [0, 0, -.5]), tf(af, "spatial")), "undefined" !== typeof af._panner.orientationX ? (af._panner.orientationX.setValueAtTime(ff, Howler.ctx.currentTime), af._panner.orientationY.setValueAtTime(If, Howler.ctx.currentTime), af._panner.orientationZ.setValueAtTime(bf, Howler.ctx.currentTime)) : af._panner.setOrientation(ff, If, bf)), Lf._emit("orientation", af._id)
          }
        }
        return Lf
      }, Howl.prototype.pannerAttr = function() {
        var ff, If, bf, ef = this,
          Lf = arguments;
        if (!ef._webAudio) return ef;
        if (0 === Lf.length) return ef._pannerAttr;
        if (1 === Lf.length) {
          if ("object" !== typeof Lf[0]) return (bf = ef._soundById(parseInt(Lf[0], 10))) ? bf._pannerAttr : ef._pannerAttr;
          ff = Lf[0], "undefined" === typeof If && (ff.pannerAttr || (ff.pannerAttr = {
            coneInnerAngle: ff.coneInnerAngle,
            coneOuterAngle: ff.coneOuterAngle,
            coneOuterGain: ff.coneOuterGain,
            distanceModel: ff.distanceModel,
            maxDistance: ff.maxDistance,
            refDistance: ff.refDistance,
            rolloffFactor: ff.rolloffFactor,
            panningModel: ff.panningModel
          }), ef._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ff.pannerAttr.coneInnerAngle ? ff.pannerAttr.coneInnerAngle : ef._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ff.pannerAttr.coneOuterAngle ? ff.pannerAttr.coneOuterAngle : ef._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ff.pannerAttr.coneOuterGain ? ff.pannerAttr.coneOuterGain : ef._coneOuterGain,
            distanceModel: "undefined" !== typeof ff.pannerAttr.distanceModel ? ff.pannerAttr.distanceModel : ef._distanceModel,
            maxDistance: "undefined" !== typeof ff.pannerAttr.maxDistance ? ff.pannerAttr.maxDistance : ef._maxDistance,
            refDistance: "undefined" !== typeof ff.pannerAttr.refDistance ? ff.pannerAttr.refDistance : ef._refDistance,
            rolloffFactor: "undefined" !== typeof ff.pannerAttr.rolloffFactor ? ff.pannerAttr.rolloffFactor : ef._rolloffFactor,
            panningModel: "undefined" !== typeof ff.pannerAttr.panningModel ? ff.pannerAttr.panningModel : ef._panningModel
          })
        } else 2 === Lf.length && (ff = Lf[0], If = parseInt(Lf[1], 10));
        for (var nf = ef._getSoundIds(If), Ef = 0; Ef < nf.length; Ef++)
          if (bf = ef._soundById(nf[Ef])) {
            var af = bf._pannerAttr;
            af = {
              coneInnerAngle: "undefined" !== typeof ff.coneInnerAngle ? ff.coneInnerAngle : af.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ff.coneOuterAngle ? ff.coneOuterAngle : af.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ff.coneOuterGain ? ff.coneOuterGain : af.coneOuterGain,
              distanceModel: "undefined" !== typeof ff.distanceModel ? ff.distanceModel : af.distanceModel,
              maxDistance: "undefined" !== typeof ff.maxDistance ? ff.maxDistance : af.maxDistance,
              refDistance: "undefined" !== typeof ff.refDistance ? ff.refDistance : af.refDistance,
              rolloffFactor: "undefined" !== typeof ff.rolloffFactor ? ff.rolloffFactor : af.rolloffFactor,
              panningModel: "undefined" !== typeof ff.panningModel ? ff.panningModel : af.panningModel
            };
            var df = bf._panner;
            df ? (df.coneInnerAngle = af.coneInnerAngle, df.coneOuterAngle = af.coneOuterAngle, df.coneOuterGain = af.coneOuterGain, df.distanceModel = af.distanceModel, df.maxDistance = af.maxDistance, df.refDistance = af.refDistance, df.rolloffFactor = af.rolloffFactor, df.panningModel = af.panningModel) : (bf._pos || (bf._pos = ef._pos || [0, 0, -.5]), tf(bf, "spatial"))
          } return ef
      }, Sound.prototype.init = function(ff) {
        return function() {
          var tf = this,
            If = tf._parent;
          tf._orientation = If._orientation, tf._stereo = If._stereo, tf._pos = If._pos, tf._pannerAttr = If._pannerAttr, ff.call(this), tf._stereo ? If.stereo(tf._stereo) : tf._pos && If.pos(tf._pos[0], tf._pos[1], tf._pos[2], tf._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ff) {
        return function() {
          var tf = this,
            If = tf._parent;
          return tf._orientation = If._orientation, tf._stereo = If._stereo, tf._pos = If._pos, tf._pannerAttr = If._pannerAttr, tf._stereo ? If.stereo(tf._stereo) : tf._pos ? If.pos(tf._pos[0], tf._pos[1], tf._pos[2], tf._id) : tf._panner && (tf._panner.disconnect(0), tf._panner = void 0, If._refreshBuffer(tf)), ff.call(this)
        }
      }(Sound.prototype.reset);
      var tf = function(ff, tf) {
        "spatial" === (tf = tf || "spatial") ? (ff._panner = Howler.ctx.createPanner(), ff._panner.coneInnerAngle = ff._pannerAttr.coneInnerAngle, ff._panner.coneOuterAngle = ff._pannerAttr.coneOuterAngle, ff._panner.coneOuterGain = ff._pannerAttr.coneOuterGain, ff._panner.distanceModel = ff._pannerAttr.distanceModel, ff._panner.maxDistance = ff._pannerAttr.maxDistance, ff._panner.refDistance = ff._pannerAttr.refDistance, ff._panner.rolloffFactor = ff._pannerAttr.rolloffFactor, ff._panner.panningModel = ff._pannerAttr.panningModel, "undefined" !== typeof ff._panner.positionX ? (ff._panner.positionX.setValueAtTime(ff._pos[0], Howler.ctx.currentTime), ff._panner.positionY.setValueAtTime(ff._pos[1], Howler.ctx.currentTime), ff._panner.positionZ.setValueAtTime(ff._pos[2], Howler.ctx.currentTime)) : ff._panner.setPosition(ff._pos[0], ff._pos[1], ff._pos[2]), "undefined" !== typeof ff._panner.orientationX ? (ff._panner.orientationX.setValueAtTime(ff._orientation[0], Howler.ctx.currentTime), ff._panner.orientationY.setValueAtTime(ff._orientation[1], Howler.ctx.currentTime), ff._panner.orientationZ.setValueAtTime(ff._orientation[2], Howler.ctx.currentTime)) : ff._panner.setOrientation(ff._orientation[0], ff._orientation[1], ff._orientation[2])) : (ff._panner = Howler.ctx.createStereoPanner(), ff._panner.pan.setValueAtTime(ff._stereo, Howler.ctx.currentTime)), ff._panner.connect(ff._node), ff.fD || ff._parent.pause(ff._id, !0).play(ff._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);