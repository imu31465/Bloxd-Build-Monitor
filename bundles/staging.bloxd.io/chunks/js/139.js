/*! For license information please see kq0h7.139.7df919db.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  7805: (OO, DO, MO) => {
    var TO;
    ! function() {
      var SO = function() {
        this.init()
      };
      SO.prototype = {
        init: function() {
          var OO = this || HO;
          return OO._counter = 1e3, OO._html5AudioPool = [], OO.html5PoolSize = 10, OO._codecs = {}, OO._howls = [], OO._muted = !1, OO._volume = 1, OO._canPlayEvent = "canplaythrough", OO._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, OO.masterGain = null, OO.noAudio = !1, OO.usingWebAudio = !0, OO.autoSuspend = !0, OO.ctx = null, OO.autoUnlock = !0, OO._setup(), OO
        },
        volume: function(OO) {
          var DO = this || HO;
          if (OO = parseFloat(OO), DO.ctx || zO(), "undefined" !== typeof OO && OO >= 0 && OO <= 1) {
            if (DO._volume = OO, DO._muted) return DO;
            DO.usingWebAudio && DO.masterGain.gain.setValueAtTime(OO, HO.ctx.currentTime);
            for (var MO = 0; MO < DO._howls.length; MO++)
              if (!DO._howls[MO]._webAudio)
                for (var TO = DO._howls[MO]._getSoundIds(), SO = 0; SO < TO.length; SO++) {
                  var IO = DO._howls[MO]._soundById(TO[SO]);
                  IO && IO._node && (IO._node.volume = IO._volume * OO)
                }
            return DO
          }
          return DO._volume
        },
        mute: function(OO) {
          var DO = this || HO;
          DO.ctx || zO(), DO._muted = OO, DO.usingWebAudio && DO.masterGain.gain.setValueAtTime(OO ? 0 : DO._volume, HO.ctx.currentTime);
          for (var MO = 0; MO < DO._howls.length; MO++)
            if (!DO._howls[MO]._webAudio)
              for (var TO = DO._howls[MO]._getSoundIds(), SO = 0; SO < TO.length; SO++) {
                var IO = DO._howls[MO]._soundById(TO[SO]);
                IO && IO._node && (IO._node.muted = !!OO || IO._muted)
              }
          return DO
        },
        stop: function() {
          for (var OO = this || HO, DO = 0; DO < OO._howls.length; DO++) OO._howls[DO].stop();
          return OO
        },
        unload: function() {
          for (var OO = this || HO, DO = OO._howls.length - 1; DO >= 0; DO--) OO._howls[DO].unload();
          return OO.usingWebAudio && OO.ctx && "undefined" !== typeof OO.ctx.close && (OO.ctx.close(), OO.ctx = null, zO()), OO
        },
        codecs: function(OO) {
          return (this || HO)._codecs[OO.replace(/^x-/, "")]
        },
        _setup: function() {
          var OO = this || HO;
          if (OO.state = OO.ctx && OO.ctx.state || "suspended", OO._autoSuspend(), !OO.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (OO._canPlayEvent = "canplay")
            } catch (DO) {
              OO.noAudio = !0
            } else OO.noAudio = !0;
          try {
            (new Audio).muted && (OO.noAudio = !0)
          } catch (DO) {}
          return OO.noAudio || OO._setupCodecs(), OO
        },
        _setupCodecs: function() {
          var OO = this || HO,
            DO = null;
          try {
            DO = "undefined" !== typeof Audio ? new Audio : null
          } catch (QO) {
            return OO
          }
          if (!DO || "function" !== typeof DO.canPlayType) return OO;
          var MO = DO.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            TO = OO._navigator ? OO._navigator.userAgent : "",
            SO = TO.match(/OPR\/([0-6].)/g),
            IO = SO && parseInt(SO[0].split("/")[1], 10) < 33,
            uO = -1 !== TO.indexOf("Safari") && -1 === TO.indexOf("Chrome"),
            kO = TO.match(/Version\/(.*?) /),
            aO = uO && kO && parseInt(kO[1], 10) < 15;
          return OO._codecs = {
            mp3: !(IO || !MO && !DO.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!MO,
            opus: !!DO.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!DO.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!DO.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(DO.canPlayType('audio/wav; codecs="1"') || DO.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!DO.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!DO.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(DO.canPlayType("audio/x-m4a;") || DO.canPlayType("audio/m4a;") || DO.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(DO.canPlayType("audio/x-m4b;") || DO.canPlayType("audio/m4b;") || DO.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(DO.canPlayType("audio/x-mp4;") || DO.canPlayType("audio/mp4;") || DO.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(aO || !DO.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(aO || !DO.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!DO.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(DO.canPlayType("audio/x-flac;") || DO.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, OO
        },
        _unlockAudio: function() {
          var OO = this || HO;
          if (!OO._audioUnlocked && OO.ctx) {
            OO._audioUnlocked = !1, OO.autoUnlock = !1, OO._mobileUnloaded || 44100 === OO.ctx.sampleRate || (OO._mobileUnloaded = !0, OO.unload()), OO._scratchBuffer = OO.ctx.createBuffer(1, 1, 22050);
            var DO = function(MO) {
              for (; OO._html5AudioPool.length < OO.html5PoolSize;) try {
                var TO = new Audio;
                TO._unlocked = !0, OO._releaseHtml5Audio(TO)
              } catch (MO) {
                OO.noAudio = !0;
                break
              }
              for (var SO = 0; SO < OO._howls.length; SO++)
                if (!OO._howls[SO]._webAudio)
                  for (var HO = OO._howls[SO]._getSoundIds(), IO = 0; IO < HO.length; IO++) {
                    var uO = OO._howls[SO]._soundById(HO[IO]);
                    uO && uO._node && !uO._node._unlocked && (uO._node._unlocked = !0, uO._node.load())
                  }
              OO._autoResume();
              var kO = OO.ctx.createBufferSource();
              kO.buffer = OO._scratchBuffer, kO.connect(OO.ctx.destination), "undefined" === typeof kO.start ? kO.noteOn(0) : kO.start(0), "function" === typeof OO.ctx.resume && OO.ctx.resume(), kO.onended = function() {
                kO.disconnect(0), OO._audioUnlocked = !0, document.removeEventListener("touchstart", DO, !0), document.removeEventListener("touchend", DO, !0), document.removeEventListener("click", DO, !0), document.removeEventListener("keydown", DO, !0);
                for (var MO = 0; MO < OO._howls.length; MO++) OO._howls[MO]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", DO, !0), document.addEventListener("touchend", DO, !0), document.addEventListener("click", DO, !0), document.addEventListener("keydown", DO, !0), OO
          }
        },
        _obtainHtml5Audio: function() {
          var OO = this || HO;
          if (OO._html5AudioPool.length) return OO._html5AudioPool.pop();
          var DO = (new Audio).play();
          return DO && "undefined" !== typeof Promise && (DO instanceof Promise || "function" === typeof DO.then) && DO.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(OO) {
          var DO = this || HO;
          return OO._unlocked && DO._html5AudioPool.push(OO), DO
        },
        _autoSuspend: function() {
          var OO = this;
          if (OO.autoSuspend && OO.ctx && "undefined" !== typeof OO.ctx.suspend && HO.usingWebAudio) {
            for (var DO = 0; DO < OO._howls.length; DO++)
              if (OO._howls[DO]._webAudio)
                for (var MO = 0; MO < OO._howls[DO]._sounds.length; MO++)
                  if (!OO._howls[DO]._sounds[MO].WL) return OO;
            return OO._suspendTimer && clearTimeout(OO._suspendTimer), OO._suspendTimer = setTimeout((function() {
              if (OO.autoSuspend) {
                OO._suspendTimer = null, OO.state = "suspending";
                var DO = function() {
                  OO.state = "suspended", OO._resumeAfterSuspend && (delete OO._resumeAfterSuspend, OO._autoResume())
                };
                OO.ctx.suspend().then(DO, DO)
              }
            }), 3e4), OO
          }
        },
        _autoResume: function() {
          var OO = this;
          if (OO.ctx && "undefined" !== typeof OO.ctx.resume && HO.usingWebAudio) return "running" === OO.state && "interrupted" !== OO.ctx.state && OO._suspendTimer ? (clearTimeout(OO._suspendTimer), OO._suspendTimer = null) : "suspended" === OO.state || "running" === OO.state && "interrupted" === OO.ctx.state ? (OO.ctx.resume().then((function() {
            OO.state = "running";
            for (var DO = 0; DO < OO._howls.length; DO++) OO._howls[DO]._emit("resume")
          })), OO._suspendTimer && (clearTimeout(OO._suspendTimer), OO._suspendTimer = null)) : "suspending" === OO.state && (OO._resumeAfterSuspend = !0), OO
        }
      };
      var HO = new SO,
        IO = function(OO) {
          OO.src && 0 !== OO.src.length ? this.init(OO) : console.error("An array of source files must be passed with any new Howl.")
        };
      IO.prototype = {
        init: function(OO) {
          var DO = this;
          return HO.ctx || zO(), DO._autoplay = OO.autoplay || !1, DO._format = "string" !== typeof OO.format ? OO.format : [OO.format], DO._html5 = OO.html5 || !1, DO._muted = OO.mute || !1, DO._loop = OO.loop || !1, DO._pool = OO.pool || 5, DO._preload = "boolean" !== typeof OO.preload && "metadata" !== OO.preload || OO.preload, DO._rate = OO.rate || 1, DO._sprite = OO.sprite || {}, DO._src = "string" !== typeof OO.src ? OO.src : [OO.src], DO._volume = void 0 !== OO.volume ? OO.volume : 1, DO._xhr = {
            method: OO.xhr && OO.xhr.method ? OO.xhr.method : "GET",
            headers: OO.xhr && OO.xhr.headers ? OO.xhr.headers : null,
            withCredentials: !(!OO.xhr || !OO.xhr.withCredentials) && OO.xhr.withCredentials
          }, DO._duration = 0, DO._state = "unloaded", DO._sounds = [], DO._endTimers = {}, DO._queue = [], DO._playLock = !1, DO._onend = OO.onend ? [{
            PL: OO.onend
          }] : [], DO._onfade = OO.onfade ? [{
            PL: OO.onfade
          }] : [], DO._onload = OO.onload ? [{
            PL: OO.onload
          }] : [], DO._onloaderror = OO.onloaderror ? [{
            PL: OO.onloaderror
          }] : [], DO._onplayerror = OO.onplayerror ? [{
            PL: OO.onplayerror
          }] : [], DO._onpause = OO.onpause ? [{
            PL: OO.onpause
          }] : [], DO._onplay = OO.onplay ? [{
            PL: OO.onplay
          }] : [], DO._onstop = OO.onstop ? [{
            PL: OO.onstop
          }] : [], DO._onmute = OO.onmute ? [{
            PL: OO.onmute
          }] : [], DO._onvolume = OO.onvolume ? [{
            PL: OO.onvolume
          }] : [], DO._onrate = OO.onrate ? [{
            PL: OO.onrate
          }] : [], DO._onseek = OO.onseek ? [{
            PL: OO.onseek
          }] : [], DO._onunlock = OO.onunlock ? [{
            PL: OO.onunlock
          }] : [], DO._onresume = [], DO._webAudio = HO.usingWebAudio && !DO._html5, "undefined" !== typeof HO.ctx && HO.ctx && HO.autoUnlock && HO._unlockAudio(), HO._howls.push(DO), DO._autoplay && DO._queue.push({
            event: "play",
            action: function() {
              DO.play()
            }
          }), DO._preload && "none" !== DO._preload && DO.load(), DO
        },
        load: function() {
          var OO = this,
            DO = null;
          if (HO.noAudio) OO._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof OO._src && (OO._src = [OO._src]);
            for (var MO = 0; MO < OO._src.length; MO++) {
              var TO, SO;
              if (OO._format && OO._format[MO]) TO = OO._format[MO];
              else {
                if ("string" !== typeof(SO = OO._src[MO])) {
                  OO._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(TO = /^data:audio\/([^;,]+);/i.exec(SO)) || (TO = /\.([^.]+)$/.exec(SO.split("?", 1)[0])), TO && (TO = TO[1].toLowerCase())
              }
              if (TO || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), TO && HO.codecs(TO)) {
                DO = OO._src[MO];
                break
              }
            }
            if (DO) return OO._src = DO, OO._state = "loading", "https:" === window.location.protocol && "http:" === DO.slice(0, 5) && (OO._html5 = !0, OO._webAudio = !1), new uO(OO), OO._webAudio && aO(OO), OO;
            OO._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(OO, DO) {
          var MO = this,
            TO = null;
          if ("number" === typeof OO) TO = OO, OO = null;
          else {
            if ("string" === typeof OO && "loaded" === MO._state && !MO._sprite[OO]) return null;
            if ("undefined" === typeof OO && (OO = "__default", !MO._playLock)) {
              for (var SO = 0, IO = 0; IO < MO._sounds.length; IO++) MO._sounds[IO].WL && !MO._sounds[IO]._ended && (SO++, TO = MO._sounds[IO]._id);
              1 === SO ? OO = null : TO = null
            }
          }
          var uO = TO ? MO._soundById(TO) : MO._inactiveSound();
          if (!uO) return null;
          if (TO && !OO && (OO = uO._sprite || "__default"), "loaded" !== MO._state) {
            uO._sprite = OO, uO._ended = !1;
            var kO = uO._id;
            return MO._queue.push({
              event: "play",
              action: function() {
                MO.play(kO)
              }
            }), kO
          }
          if (TO && !uO.WL) return DO || MO._loadQueue("play"), uO._id;
          MO._webAudio && HO._autoResume();
          var aO = Math.max(0, uO._seek > 0 ? uO._seek : MO._sprite[OO][0] / 1e3),
            QO = Math.max(0, (MO._sprite[OO][0] + MO._sprite[OO][1]) / 1e3 - aO),
            LO = 1e3 * QO / Math.abs(uO._rate),
            gO = MO._sprite[OO][0] / 1e3,
            zO = (MO._sprite[OO][0] + MO._sprite[OO][1]) / 1e3;
          uO._sprite = OO, uO._ended = !1;
          var EO = function() {
            uO.WL = !1, uO._seek = aO, uO._start = gO, uO._stop = zO, uO._loop = !(!uO._loop && !MO._sprite[OO][2])
          };
          if (!(aO >= zO)) {
            var PO = uO._node;
            if (MO._webAudio) {
              var xO = function() {
                MO._playLock = !1, EO(), MO._refreshBuffer(uO);
                var OO = uO._muted || MO._muted ? 0 : uO._volume;
                PO.gain.setValueAtTime(OO, HO.ctx.currentTime), uO._playStart = HO.ctx.currentTime, "undefined" === typeof PO.bufferSource.start ? uO._loop ? PO.bufferSource.noteGrainOn(0, aO, 86400) : PO.bufferSource.noteGrainOn(0, aO, QO) : uO._loop ? PO.bufferSource.start(0, aO, 86400) : PO.bufferSource.start(0, aO, QO), LO !== 1 / 0 && (MO._endTimers[uO._id] = setTimeout(MO._ended.bind(MO, uO), LO)), DO || setTimeout((function() {
                  MO._emit("play", uO._id), MO._loadQueue()
                }), 0)
              };
              "running" === HO.state && "interrupted" !== HO.ctx.state ? xO() : (MO._playLock = !0, MO.once("resume", xO), MO._clearTimer(uO._id))
            } else {
              var XO = function() {
                PO.currentTime = aO, PO.muted = uO._muted || MO._muted || HO._muted || PO.muted, PO.volume = uO._volume * HO.volume(), PO.playbackRate = uO._rate;
                try {
                  var TO = PO.play();
                  if (TO && "undefined" !== typeof Promise && (TO instanceof Promise || "function" === typeof TO.then) ? (MO._playLock = !0, EO(), TO.then((function() {
                      MO._playLock = !1, PO._unlocked = !0, DO ? MO._loadQueue() : MO._emit("play", uO._id)
                    })).catch((function() {
                      MO._playLock = !1, MO._emit("playerror", uO._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), uO._ended = !0, uO.WL = !0
                    }))) : DO || (MO._playLock = !1, EO(), MO._emit("play", uO._id)), PO.playbackRate = uO._rate, PO.paused) return void MO._emit("playerror", uO._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== OO || uO._loop ? MO._endTimers[uO._id] = setTimeout(MO._ended.bind(MO, uO), LO) : (MO._endTimers[uO._id] = function() {
                    MO._ended(uO), PO.removeEventListener("ended", MO._endTimers[uO._id], !1)
                  }, PO.addEventListener("ended", MO._endTimers[uO._id], !1))
                } catch (SO) {
                  MO._emit("playerror", uO._id, SO)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === PO.src && (PO.src = MO._src, PO.load());
              var pO = window && window.ejecta || !PO.readyState && HO._navigator.isCocoonJS;
              if (PO.readyState >= 3 || pO) XO();
              else {
                MO._playLock = !0, MO._state = "loading";
                var wO = function() {
                  MO._state = "loaded", XO(), PO.removeEventListener(HO._canPlayEvent, wO, !1)
                };
                PO.addEventListener(HO._canPlayEvent, wO, !1), MO._clearTimer(uO._id)
              }
            }
            return uO._id
          }
          MO._ended(uO)
        },
        pause: function(OO) {
          var DO = this;
          if ("loaded" !== DO._state || DO._playLock) return DO._queue.push({
            event: "pause",
            action: function() {
              DO.pause(OO)
            }
          }), DO;
          for (var MO = DO._getSoundIds(OO), TO = 0; TO < MO.length; TO++) {
            DO._clearTimer(MO[TO]);
            var SO = DO._soundById(MO[TO]);
            if (SO && !SO.WL && (SO._seek = DO.seek(MO[TO]), SO._rateSeek = 0, SO.WL = !0, DO._stopFade(MO[TO]), SO._node))
              if (DO._webAudio) {
                if (!SO._node.bufferSource) continue;
                "undefined" === typeof SO._node.bufferSource.stop ? SO._node.bufferSource.noteOff(0) : SO._node.bufferSource.stop(0), DO._cleanBuffer(SO._node)
              } else isNaN(SO._node.duration) && SO._node.duration !== 1 / 0 || SO._node.pause();
            arguments[1] || DO._emit("pause", SO ? SO._id : null)
          }
          return DO
        },
        stop: function(OO, DO) {
          var MO = this;
          if ("loaded" !== MO._state || MO._playLock) return MO._queue.push({
            event: "stop",
            action: function() {
              MO.stop(OO)
            }
          }), MO;
          for (var TO = MO._getSoundIds(OO), SO = 0; SO < TO.length; SO++) {
            MO._clearTimer(TO[SO]);
            var HO = MO._soundById(TO[SO]);
            HO && (HO._seek = HO._start || 0, HO._rateSeek = 0, HO.WL = !0, HO._ended = !0, MO._stopFade(TO[SO]), HO._node && (MO._webAudio ? HO._node.bufferSource && ("undefined" === typeof HO._node.bufferSource.stop ? HO._node.bufferSource.noteOff(0) : HO._node.bufferSource.stop(0), MO._cleanBuffer(HO._node)) : isNaN(HO._node.duration) && HO._node.duration !== 1 / 0 || (HO._node.currentTime = HO._start || 0, HO._node.pause(), HO._node.duration === 1 / 0 && MO._clearSound(HO._node))), DO || MO._emit("stop", HO._id))
          }
          return MO
        },
        mute: function(OO, DO) {
          var MO = this;
          if ("loaded" !== MO._state || MO._playLock) return MO._queue.push({
            event: "mute",
            action: function() {
              MO.mute(OO, DO)
            }
          }), MO;
          if ("undefined" === typeof DO) {
            if ("boolean" !== typeof OO) return MO._muted;
            MO._muted = OO
          }
          for (var TO = MO._getSoundIds(DO), SO = 0; SO < TO.length; SO++) {
            var IO = MO._soundById(TO[SO]);
            IO && (IO._muted = OO, IO._interval && MO._stopFade(IO._id), MO._webAudio && IO._node ? IO._node.gain.setValueAtTime(OO ? 0 : IO._volume, HO.ctx.currentTime) : IO._node && (IO._node.muted = !!HO._muted || OO), MO._emit("mute", IO._id))
          }
          return MO
        },
        volume: function() {
          var OO, DO, MO, TO = this,
            SO = arguments;
          if (0 === SO.length) return TO._volume;
          if (1 === SO.length || 2 === SO.length && "undefined" === typeof SO[1] ? TO._getSoundIds().indexOf(SO[0]) >= 0 ? DO = parseInt(SO[0], 10) : OO = parseFloat(SO[0]) : SO.length >= 2 && (OO = parseFloat(SO[0]), DO = parseInt(SO[1], 10)), !("undefined" !== typeof OO && OO >= 0 && OO <= 1)) return (MO = DO ? TO._soundById(DO) : TO._sounds[0]) ? MO._volume : 0;
          if ("loaded" !== TO._state || TO._playLock) return TO._queue.push({
            event: "volume",
            action: function() {
              TO.volume.apply(TO, SO)
            }
          }), TO;
          "undefined" === typeof DO && (TO._volume = OO), DO = TO._getSoundIds(DO);
          for (var IO = 0; IO < DO.length; IO++)(MO = TO._soundById(DO[IO])) && (MO._volume = OO, SO[2] || TO._stopFade(DO[IO]), TO._webAudio && MO._node && !MO._muted ? MO._node.gain.setValueAtTime(OO, HO.ctx.currentTime) : MO._node && !MO._muted && (MO._node.volume = OO * HO.volume()), TO._emit("volume", MO._id));
          return TO
        },
        fade: function(OO, DO, MO, TO) {
          var SO = this;
          if ("loaded" !== SO._state || SO._playLock) return SO._queue.push({
            event: "fade",
            action: function() {
              SO.fade(OO, DO, MO, TO)
            }
          }), SO;
          OO = Math.min(Math.max(0, parseFloat(OO)), 1), DO = Math.min(Math.max(0, parseFloat(DO)), 1), MO = parseFloat(MO), SO.volume(OO, TO);
          for (var IO = SO._getSoundIds(TO), uO = 0; uO < IO.length; uO++) {
            var kO = SO._soundById(IO[uO]);
            if (kO) {
              if (TO || SO._stopFade(IO[uO]), SO._webAudio && !kO._muted) {
                var aO = HO.ctx.currentTime,
                  QO = aO + MO / 1e3;
                kO._volume = OO, kO._node.gain.setValueAtTime(OO, aO), kO._node.gain.linearRampToValueAtTime(DO, QO)
              }
              SO._startFadeInterval(kO, OO, DO, MO, IO[uO], "undefined" === typeof TO)
            }
          }
          return SO
        },
        _startFadeInterval: function(OO, DO, MO, TO, SO, HO) {
          var IO = this,
            uO = DO,
            kO = MO - DO,
            aO = Math.abs(kO / .01),
            QO = Math.max(4, aO > 0 ? TO / aO : TO),
            LO = Date.now();
          OO._fadeTo = MO, OO._interval = setInterval((function() {
            var SO = (Date.now() - LO) / TO;
            LO = Date.now(), uO += kO * SO, uO = Math.round(100 * uO) / 100, uO = kO < 0 ? Math.max(MO, uO) : Math.min(MO, uO), IO._webAudio ? OO._volume = uO : IO.volume(uO, OO._id, !0), HO && (IO._volume = uO), (MO < DO && uO <= MO || MO > DO && uO >= MO) && (clearInterval(OO._interval), OO._interval = null, OO._fadeTo = null, IO.volume(MO, OO._id), IO._emit("fade", OO._id))
          }), QO)
        },
        _stopFade: function(OO) {
          var DO = this,
            MO = DO._soundById(OO);
          return MO && MO._interval && (DO._webAudio && MO._node.gain.cancelScheduledValues(HO.ctx.currentTime), clearInterval(MO._interval), MO._interval = null, DO.volume(MO._fadeTo, OO), MO._fadeTo = null, DO._emit("fade", OO)), DO
        },
        loop: function() {
          var OO, DO, MO, TO = this,
            SO = arguments;
          if (0 === SO.length) return TO._loop;
          if (1 === SO.length) {
            if ("boolean" !== typeof SO[0]) return !!(MO = TO._soundById(parseInt(SO[0], 10))) && MO._loop;
            OO = SO[0], TO._loop = OO
          } else 2 === SO.length && (OO = SO[0], DO = parseInt(SO[1], 10));
          for (var HO = TO._getSoundIds(DO), IO = 0; IO < HO.length; IO++)(MO = TO._soundById(HO[IO])) && (MO._loop = OO, TO._webAudio && MO._node && MO._node.bufferSource && (MO._node.bufferSource.loop = OO, OO && (MO._node.bufferSource.loopStart = MO._start || 0, MO._node.bufferSource.loopEnd = MO._stop, TO.playing(HO[IO]) && (TO.pause(HO[IO], !0), TO.play(HO[IO], !0)))));
          return TO
        },
        rate: function() {
          var OO, DO, MO, TO = this,
            SO = arguments;
          if (0 === SO.length) DO = TO._sounds[0]._id;
          else if (1 === SO.length) {
            TO._getSoundIds().indexOf(SO[0]) >= 0 ? DO = parseInt(SO[0], 10) : OO = parseFloat(SO[0])
          } else 2 === SO.length && (OO = parseFloat(SO[0]), DO = parseInt(SO[1], 10));
          if ("number" !== typeof OO) return (MO = TO._soundById(DO)) ? MO._rate : TO._rate;
          if ("loaded" !== TO._state || TO._playLock) return TO._queue.push({
            event: "rate",
            action: function() {
              TO.rate.apply(TO, SO)
            }
          }), TO;
          "undefined" === typeof DO && (TO._rate = OO), DO = TO._getSoundIds(DO);
          for (var IO = 0; IO < DO.length; IO++)
            if (MO = TO._soundById(DO[IO])) {
              TO.playing(DO[IO]) && (MO._rateSeek = TO.seek(DO[IO]), MO._playStart = TO._webAudio ? HO.ctx.currentTime : MO._playStart), MO._rate = OO, TO._webAudio && MO._node && MO._node.bufferSource ? MO._node.bufferSource.playbackRate.setValueAtTime(OO, HO.ctx.currentTime) : MO._node && (MO._node.playbackRate = OO);
              var uO = TO.seek(DO[IO]),
                kO = 1e3 * ((TO._sprite[MO._sprite][0] + TO._sprite[MO._sprite][1]) / 1e3 - uO) / Math.abs(MO._rate);
              !TO._endTimers[DO[IO]] && MO.WL || (TO._clearTimer(DO[IO]), TO._endTimers[DO[IO]] = setTimeout(TO._ended.bind(TO, MO), kO)), TO._emit("rate", MO._id)
            } return TO
        },
        seek: function() {
          var OO, DO, MO = this,
            TO = arguments;
          if (0 === TO.length) MO._sounds.length && (DO = MO._sounds[0]._id);
          else if (1 === TO.length) {
            MO._getSoundIds().indexOf(TO[0]) >= 0 ? DO = parseInt(TO[0], 10) : MO._sounds.length && (DO = MO._sounds[0]._id, OO = parseFloat(TO[0]))
          } else 2 === TO.length && (OO = parseFloat(TO[0]), DO = parseInt(TO[1], 10));
          if ("undefined" === typeof DO) return 0;
          if ("number" === typeof OO && ("loaded" !== MO._state || MO._playLock)) return MO._queue.push({
            event: "seek",
            action: function() {
              MO.seek.apply(MO, TO)
            }
          }), MO;
          var SO = MO._soundById(DO);
          if (SO) {
            if (!("number" === typeof OO && OO >= 0)) {
              if (MO._webAudio) {
                var IO = MO.playing(DO) ? HO.ctx.currentTime - SO._playStart : 0,
                  uO = SO._rateSeek ? SO._rateSeek - SO._seek : 0;
                return SO._seek + (uO + IO * Math.abs(SO._rate))
              }
              return SO._node.currentTime
            }
            var kO = MO.playing(DO);
            kO && MO.pause(DO, !0), SO._seek = OO, SO._ended = !1, MO._clearTimer(DO), MO._webAudio || !SO._node || isNaN(SO._node.duration) || (SO._node.currentTime = OO);
            var aO = function() {
              kO && MO.play(DO, !0), MO._emit("seek", DO)
            };
            if (kO && !MO._webAudio) {
              var QO = function() {
                MO._playLock ? setTimeout(QO, 0) : aO()
              };
              setTimeout(QO, 0)
            } else aO()
          }
          return MO
        },
        playing: function(OO) {
          var DO = this;
          if ("number" === typeof OO) {
            var MO = DO._soundById(OO);
            return !!MO && !MO.WL
          }
          for (var TO = 0; TO < DO._sounds.length; TO++)
            if (!DO._sounds[TO].WL) return !0;
          return !1
        },
        duration: function(OO) {
          var DO = this,
            MO = DO._duration,
            TO = DO._soundById(OO);
          return TO && (MO = DO._sprite[TO._sprite][1] / 1e3), MO
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var OO = this, DO = OO._sounds, MO = 0; MO < DO.length; MO++) DO[MO].WL || OO.stop(DO[MO]._id), OO._webAudio || (OO._clearSound(DO[MO]._node), DO[MO]._node.removeEventListener("error", DO[MO]._errorFn, !1), DO[MO]._node.removeEventListener(HO._canPlayEvent, DO[MO]._loadFn, !1), DO[MO]._node.removeEventListener("ended", DO[MO]._endFn, !1), HO._releaseHtml5Audio(DO[MO]._node)), delete DO[MO]._node, OO._clearTimer(DO[MO]._id);
          var TO = HO._howls.indexOf(OO);
          TO >= 0 && HO._howls.splice(TO, 1);
          var SO = !0;
          for (MO = 0; MO < HO._howls.length; MO++)
            if (HO._howls[MO]._src === OO._src || OO._src.indexOf(HO._howls[MO]._src) >= 0) {
              SO = !1;
              break
            } return kO && SO && delete kO[OO._src], HO.noAudio = !1, OO._state = "unloaded", OO._sounds = [], OO = null, null
        },
        on: function(OO, DO, MO, TO) {
          var SO = this["_on" + OO];
          return "function" === typeof DO && SO.push(TO ? {
            id: MO,
            PL: DO,
            once: TO
          } : {
            id: MO,
            PL: DO
          }), this
        },
        off: function(OO, DO, MO) {
          var TO = this,
            SO = TO["_on" + OO],
            HO = 0;
          if ("number" === typeof DO && (MO = DO, DO = null), DO || MO)
            for (HO = 0; HO < SO.length; HO++) {
              var IO = MO === SO[HO].id;
              if (DO === SO[HO].PL && IO || !DO && IO) {
                SO.splice(HO, 1);
                break
              }
            } else if (OO) TO["_on" + OO] = [];
            else {
              var uO = Object.keys(TO);
              for (HO = 0; HO < uO.length; HO++) 0 === uO[HO].indexOf("_on") && Array.isArray(TO[uO[HO]]) && (TO[uO[HO]] = [])
            } return TO
        },
        once: function(OO, DO, MO) {
          return this.on(OO, DO, MO, 1), this
        },
        _emit: function(OO, DO, MO) {
          for (var TO = this, SO = TO["_on" + OO], HO = SO.length - 1; HO >= 0; HO--) SO[HO].id && SO[HO].id !== DO && "load" !== OO || (setTimeout(function(OO) {
            OO.call(this, DO, MO)
          }.bind(TO, SO[HO].PL), 0), SO[HO].once && TO.off(OO, SO[HO].PL, SO[HO].id));
          return TO._loadQueue(OO), TO
        },
        _loadQueue: function(OO) {
          var DO = this;
          if (DO._queue.length > 0) {
            var MO = DO._queue[0];
            MO.event === OO && (DO._queue.shift(), DO._loadQueue()), OO || MO.action()
          }
          return DO
        },
        _ended: function(OO) {
          var DO = this,
            MO = OO._sprite;
          if (!DO._webAudio && OO._node && !OO._node.paused && !OO._node.ended && OO._node.currentTime < OO._stop) return setTimeout(DO._ended.bind(DO, OO), 100), DO;
          var TO = !(!OO._loop && !DO._sprite[MO][2]);
          if (DO._emit("end", OO._id), !DO._webAudio && TO && DO.stop(OO._id, !0).play(OO._id), DO._webAudio && TO) {
            DO._emit("play", OO._id), OO._seek = OO._start || 0, OO._rateSeek = 0, OO._playStart = HO.ctx.currentTime;
            var SO = 1e3 * (OO._stop - OO._start) / Math.abs(OO._rate);
            DO._endTimers[OO._id] = setTimeout(DO._ended.bind(DO, OO), SO)
          }
          return DO._webAudio && !TO && (OO.WL = !0, OO._ended = !0, OO._seek = OO._start || 0, OO._rateSeek = 0, DO._clearTimer(OO._id), DO._cleanBuffer(OO._node), HO._autoSuspend()), DO._webAudio || TO || DO.stop(OO._id, !0), DO
        },
        _clearTimer: function(OO) {
          var DO = this;
          if (DO._endTimers[OO]) {
            if ("function" !== typeof DO._endTimers[OO]) clearTimeout(DO._endTimers[OO]);
            else {
              var MO = DO._soundById(OO);
              MO && MO._node && MO._node.removeEventListener("ended", DO._endTimers[OO], !1)
            }
            delete DO._endTimers[OO]
          }
          return DO
        },
        _soundById: function(OO) {
          for (var DO = this, MO = 0; MO < DO._sounds.length; MO++)
            if (OO === DO._sounds[MO]._id) return DO._sounds[MO];
          return null
        },
        _inactiveSound: function() {
          var OO = this;
          OO._drain();
          for (var DO = 0; DO < OO._sounds.length; DO++)
            if (OO._sounds[DO]._ended) return OO._sounds[DO].reset();
          return new uO(OO)
        },
        _drain: function() {
          var OO = this,
            DO = OO._pool,
            MO = 0,
            TO = 0;
          if (!(OO._sounds.length < DO)) {
            for (TO = 0; TO < OO._sounds.length; TO++) OO._sounds[TO]._ended && MO++;
            for (TO = OO._sounds.length - 1; TO >= 0; TO--) {
              if (MO <= DO) return;
              OO._sounds[TO]._ended && (OO._webAudio && OO._sounds[TO]._node && OO._sounds[TO]._node.disconnect(0), OO._sounds.splice(TO, 1), MO--)
            }
          }
        },
        _getSoundIds: function(OO) {
          if ("undefined" === typeof OO) {
            for (var DO = [], MO = 0; MO < this._sounds.length; MO++) DO.push(this._sounds[MO]._id);
            return DO
          }
          return [OO]
        },
        _refreshBuffer: function(OO) {
          return OO._node.bufferSource = HO.ctx.createBufferSource(), OO._node.bufferSource.buffer = kO[this._src], OO._panner ? OO._node.bufferSource.connect(OO._panner) : OO._node.bufferSource.connect(OO._node), OO._node.bufferSource.loop = OO._loop, OO._loop && (OO._node.bufferSource.loopStart = OO._start || 0, OO._node.bufferSource.loopEnd = OO._stop || 0), OO._node.bufferSource.playbackRate.setValueAtTime(OO._rate, HO.ctx.currentTime), this
        },
        _cleanBuffer: function(OO) {
          var DO = HO._navigator && HO._navigator.vendor.indexOf("Apple") >= 0;
          if (HO._scratchBuffer && OO.bufferSource && (OO.bufferSource.onended = null, OO.bufferSource.disconnect(0), DO)) try {
            OO.bufferSource.buffer = HO._scratchBuffer
          } catch (MO) {}
          return OO.bufferSource = null, this
        },
        _clearSound: function(OO) {
          /MSIE |Trident\//.test(HO._navigator && HO._navigator.userAgent) || (OO.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var uO = function(OO) {
        this._parent = OO, this.init()
      };
      uO.prototype = {
        init: function() {
          var OO = this,
            DO = OO._parent;
          return OO._muted = DO._muted, OO._loop = DO._loop, OO._volume = DO._volume, OO._rate = DO._rate, OO._seek = 0, OO.WL = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++HO._counter, DO._sounds.push(OO), OO.create(), OO
        },
        create: function() {
          var OO = this,
            DO = OO._parent,
            MO = HO._muted || OO._muted || OO._parent._muted ? 0 : OO._volume;
          return DO._webAudio ? (OO._node = "undefined" === typeof HO.ctx.createGain ? HO.ctx.createGainNode() : HO.ctx.createGain(), OO._node.gain.setValueAtTime(MO, HO.ctx.currentTime), OO._node.paused = !0, OO._node.connect(HO.masterGain)) : HO.noAudio || (OO._node = HO._obtainHtml5Audio(), OO._errorFn = OO._errorListener.bind(OO), OO._node.addEventListener("error", OO._errorFn, !1), OO._loadFn = OO._loadListener.bind(OO), OO._node.addEventListener(HO._canPlayEvent, OO._loadFn, !1), OO._endFn = OO._endListener.bind(OO), OO._node.addEventListener("ended", OO._endFn, !1), OO._node.src = DO._src, OO._node.preload = !0 === DO._preload ? "auto" : DO._preload, OO._node.volume = MO * HO.volume(), OO._node.load()), OO
        },
        reset: function() {
          var OO = this,
            DO = OO._parent;
          return OO._muted = DO._muted, OO._loop = DO._loop, OO._volume = DO._volume, OO._rate = DO._rate, OO._seek = 0, OO._rateSeek = 0, OO.WL = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++HO._counter, OO
        },
        _errorListener: function() {
          var OO = this;
          OO._parent._emit("loaderror", OO._id, OO._node.error ? OO._node.error.code : 0), OO._node.removeEventListener("error", OO._errorFn, !1)
        },
        _loadListener: function() {
          var OO = this,
            DO = OO._parent;
          DO._duration = Math.ceil(10 * OO._node.duration) / 10, 0 === Object.keys(DO._sprite).length && (DO._sprite = {
            __default: [0, 1e3 * DO._duration]
          }), "loaded" !== DO._state && (DO._state = "loaded", DO._emit("load"), DO._loadQueue()), OO._node.removeEventListener(HO._canPlayEvent, OO._loadFn, !1)
        },
        _endListener: function() {
          var OO = this,
            DO = OO._parent;
          DO._duration === 1 / 0 && (DO._duration = Math.ceil(10 * OO._node.duration) / 10, DO._sprite.__default[1] === 1 / 0 && (DO._sprite.__default[1] = 1e3 * DO._duration), DO._ended(OO)), OO._node.removeEventListener("ended", OO._endFn, !1)
        }
      };
      var kO = {},
        aO = function(OO) {
          var DO = OO._src;
          if (kO[DO]) return OO._duration = kO[DO].duration, void gO(OO);
          if (/^data:[^;]+;base64,/.test(DO)) {
            for (var MO = atob(DO.split(",")[1]), TO = new Uint8Array(MO.length), SO = 0; SO < MO.length; ++SO) TO[SO] = MO.charCodeAt(SO);
            LO(TO.buffer, OO)
          } else {
            var HO = new XMLHttpRequest;
            HO.open(OO._xhr.method, DO, !0), HO.withCredentials = OO._xhr.withCredentials, HO.responseType = "arraybuffer", OO._xhr.headers && Object.keys(OO._xhr.headers).forEach((function(DO) {
              HO.setRequestHeader(DO, OO._xhr.headers[DO])
            })), HO.onload = function() {
              var DO = (HO.status + "")[0];
              "0" === DO || "2" === DO || "3" === DO ? LO(HO.response, OO) : OO._emit("loaderror", null, "Failed loading audio file with status: " + HO.status + ".")
            }, HO.onerror = function() {
              OO._webAudio && (OO._html5 = !0, OO._webAudio = !1, OO._sounds = [], delete kO[DO], OO.load())
            }, QO(HO)
          }
        },
        QO = function(OO) {
          try {
            OO.send()
          } catch (DO) {
            OO.onerror()
          }
        },
        LO = function(OO, DO) {
          var MO = function() {
              DO._emit("loaderror", null, "Decoding audio data failed.")
            },
            TO = function(OO) {
              OO && DO._sounds.length > 0 ? (kO[DO._src] = OO, gO(DO, OO)) : MO()
            };
          "undefined" !== typeof Promise && 1 === HO.ctx.decodeAudioData.length ? HO.ctx.decodeAudioData(OO).then(TO).catch(MO) : HO.ctx.decodeAudioData(OO, TO, MO)
        },
        gO = function(OO, DO) {
          DO && !OO._duration && (OO._duration = DO.duration), 0 === Object.keys(OO._sprite).length && (OO._sprite = {
            __default: [0, 1e3 * OO._duration]
          }), "loaded" !== OO._state && (OO._state = "loaded", OO._emit("load"), OO._loadQueue())
        },
        zO = function() {
          if (HO.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? HO.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? HO.ctx = new webkitAudioContext : HO.usingWebAudio = !1
            } catch (SO) {
              HO.usingWebAudio = !1
            }
            HO.ctx || (HO.usingWebAudio = !1);
            var OO = /iP(hone|od|ad)/.test(HO._navigator && HO._navigator.platform),
              DO = HO._navigator && HO._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              MO = DO ? parseInt(DO[1], 10) : null;
            if (OO && MO && MO < 9) {
              var TO = /safari/.test(HO._navigator && HO._navigator.userAgent.toLowerCase());
              HO._navigator && !TO && (HO.usingWebAudio = !1)
            }
            HO.usingWebAudio && (HO.masterGain = "undefined" === typeof HO.ctx.createGain ? HO.ctx.createGainNode() : HO.ctx.createGain(), HO.masterGain.gain.setValueAtTime(HO._muted ? 0 : HO._volume, HO.ctx.currentTime), HO.masterGain.connect(HO.ctx.destination)), HO._setup()
          }
        };
      void 0 === (TO = function() {
        return {
          Howler: HO,
          Howl: IO
        }
      }.apply(DO, [])) || (OO.exports = TO), DO.Howler = HO, DO.Howl = IO, "undefined" !== typeof MO.g ? (MO.g.HowlerGlobal = SO, MO.g.Howler = HO, MO.g.Howl = IO, MO.g.Sound = uO) : "undefined" !== typeof window && (window.HowlerGlobal = SO, window.Howler = HO, window.Howl = IO, window.Sound = uO)
    }(),
    function() {
      var OO;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(OO) {
        var DO = this;
        if (!DO.ctx || !DO.ctx.listener) return DO;
        for (var MO = DO._howls.length - 1; MO >= 0; MO--) DO._howls[MO].stereo(OO);
        return DO
      }, HowlerGlobal.prototype.pos = function(OO, DO, MO) {
        var TO = this;
        return TO.ctx && TO.ctx.listener ? (DO = "number" !== typeof DO ? TO._pos[1] : DO, MO = "number" !== typeof MO ? TO._pos[2] : MO, "number" !== typeof OO ? TO._pos : (TO._pos = [OO, DO, MO], "undefined" !== typeof TO.ctx.listener.positionX ? (TO.ctx.listener.positionX.setTargetAtTime(TO._pos[0], Howler.ctx.currentTime, .1), TO.ctx.listener.positionY.setTargetAtTime(TO._pos[1], Howler.ctx.currentTime, .1), TO.ctx.listener.positionZ.setTargetAtTime(TO._pos[2], Howler.ctx.currentTime, .1)) : TO.ctx.listener.setPosition(TO._pos[0], TO._pos[1], TO._pos[2]), TO)) : TO
      }, HowlerGlobal.prototype.orientation = function(OO, DO, MO, TO, SO, HO) {
        var IO = this;
        if (!IO.ctx || !IO.ctx.listener) return IO;
        var uO = IO._orientation;
        return DO = "number" !== typeof DO ? uO[1] : DO, MO = "number" !== typeof MO ? uO[2] : MO, TO = "number" !== typeof TO ? uO[3] : TO, SO = "number" !== typeof SO ? uO[4] : SO, HO = "number" !== typeof HO ? uO[5] : HO, "number" !== typeof OO ? uO : (IO._orientation = [OO, DO, MO, TO, SO, HO], "undefined" !== typeof IO.ctx.listener.forwardX ? (IO.ctx.listener.forwardX.setTargetAtTime(OO, Howler.ctx.currentTime, .1), IO.ctx.listener.forwardY.setTargetAtTime(DO, Howler.ctx.currentTime, .1), IO.ctx.listener.forwardZ.setTargetAtTime(MO, Howler.ctx.currentTime, .1), IO.ctx.listener.upX.setTargetAtTime(TO, Howler.ctx.currentTime, .1), IO.ctx.listener.upY.setTargetAtTime(SO, Howler.ctx.currentTime, .1), IO.ctx.listener.upZ.setTargetAtTime(HO, Howler.ctx.currentTime, .1)) : IO.ctx.listener.setOrientation(OO, DO, MO, TO, SO, HO), IO)
      }, Howl.prototype.init = (OO = Howl.prototype.init, function(DO) {
        var MO = this;
        return MO._orientation = DO.orientation || [1, 0, 0], MO._stereo = DO.stereo || null, MO._pos = DO.pos || null, MO._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof DO.coneInnerAngle ? DO.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof DO.coneOuterAngle ? DO.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof DO.coneOuterGain ? DO.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof DO.distanceModel ? DO.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof DO.maxDistance ? DO.maxDistance : 1e4,
          panningModel: "undefined" !== typeof DO.panningModel ? DO.panningModel : "HRTF",
          refDistance: "undefined" !== typeof DO.refDistance ? DO.refDistance : 1,
          rolloffFactor: "undefined" !== typeof DO.rolloffFactor ? DO.rolloffFactor : 1
        }, MO._onstereo = DO.onstereo ? [{
          PL: DO.onstereo
        }] : [], MO._onpos = DO.onpos ? [{
          PL: DO.onpos
        }] : [], MO._onorientation = DO.onorientation ? [{
          PL: DO.onorientation
        }] : [], OO.call(this, DO)
      }), Howl.prototype.stereo = function(OO, MO) {
        var TO = this;
        if (!TO._webAudio) return TO;
        if ("loaded" !== TO._state) return TO._queue.push({
          event: "stereo",
          action: function() {
            TO.stereo(OO, MO)
          }
        }), TO;
        var SO = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof MO) {
          if ("number" !== typeof OO) return TO._stereo;
          TO._stereo = OO, TO._pos = [OO, 0, 0]
        }
        for (var HO = TO._getSoundIds(MO), IO = 0; IO < HO.length; IO++) {
          var uO = TO._soundById(HO[IO]);
          if (uO) {
            if ("number" !== typeof OO) return uO._stereo;
            uO._stereo = OO, uO._pos = [OO, 0, 0], uO._node && (uO._pannerAttr.panningModel = "equalpower", uO._panner && uO._panner.pan || DO(uO, SO), "spatial" === SO ? "undefined" !== typeof uO._panner.positionX ? (uO._panner.positionX.setValueAtTime(OO, Howler.ctx.currentTime), uO._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), uO._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : uO._panner.setPosition(OO, 0, 0) : uO._panner.pan.setValueAtTime(OO, Howler.ctx.currentTime)), TO._emit("stereo", uO._id)
          }
        }
        return TO
      }, Howl.prototype.pos = function(OO, MO, TO, SO) {
        var HO = this;
        if (!HO._webAudio) return HO;
        if ("loaded" !== HO._state) return HO._queue.push({
          event: "pos",
          action: function() {
            HO.pos(OO, MO, TO, SO)
          }
        }), HO;
        if (MO = "number" !== typeof MO ? 0 : MO, TO = "number" !== typeof TO ? -.5 : TO, "undefined" === typeof SO) {
          if ("number" !== typeof OO) return HO._pos;
          HO._pos = [OO, MO, TO]
        }
        for (var IO = HO._getSoundIds(SO), uO = 0; uO < IO.length; uO++) {
          var kO = HO._soundById(IO[uO]);
          if (kO) {
            if ("number" !== typeof OO) return kO._pos;
            kO._pos = [OO, MO, TO], kO._node && (kO._panner && !kO._panner.pan || DO(kO, "spatial"), "undefined" !== typeof kO._panner.positionX ? (kO._panner.positionX.setValueAtTime(OO, Howler.ctx.currentTime), kO._panner.positionY.setValueAtTime(MO, Howler.ctx.currentTime), kO._panner.positionZ.setValueAtTime(TO, Howler.ctx.currentTime)) : kO._panner.setPosition(OO, MO, TO)), HO._emit("pos", kO._id)
          }
        }
        return HO
      }, Howl.prototype.orientation = function(OO, MO, TO, SO) {
        var HO = this;
        if (!HO._webAudio) return HO;
        if ("loaded" !== HO._state) return HO._queue.push({
          event: "orientation",
          action: function() {
            HO.orientation(OO, MO, TO, SO)
          }
        }), HO;
        if (MO = "number" !== typeof MO ? HO._orientation[1] : MO, TO = "number" !== typeof TO ? HO._orientation[2] : TO, "undefined" === typeof SO) {
          if ("number" !== typeof OO) return HO._orientation;
          HO._orientation = [OO, MO, TO]
        }
        for (var IO = HO._getSoundIds(SO), uO = 0; uO < IO.length; uO++) {
          var kO = HO._soundById(IO[uO]);
          if (kO) {
            if ("number" !== typeof OO) return kO._orientation;
            kO._orientation = [OO, MO, TO], kO._node && (kO._panner || (kO._pos || (kO._pos = HO._pos || [0, 0, -.5]), DO(kO, "spatial")), "undefined" !== typeof kO._panner.orientationX ? (kO._panner.orientationX.setValueAtTime(OO, Howler.ctx.currentTime), kO._panner.orientationY.setValueAtTime(MO, Howler.ctx.currentTime), kO._panner.orientationZ.setValueAtTime(TO, Howler.ctx.currentTime)) : kO._panner.setOrientation(OO, MO, TO)), HO._emit("orientation", kO._id)
          }
        }
        return HO
      }, Howl.prototype.pannerAttr = function() {
        var OO, MO, TO, SO = this,
          HO = arguments;
        if (!SO._webAudio) return SO;
        if (0 === HO.length) return SO._pannerAttr;
        if (1 === HO.length) {
          if ("object" !== typeof HO[0]) return (TO = SO._soundById(parseInt(HO[0], 10))) ? TO._pannerAttr : SO._pannerAttr;
          OO = HO[0], "undefined" === typeof MO && (OO.pannerAttr || (OO.pannerAttr = {
            coneInnerAngle: OO.coneInnerAngle,
            coneOuterAngle: OO.coneOuterAngle,
            coneOuterGain: OO.coneOuterGain,
            distanceModel: OO.distanceModel,
            maxDistance: OO.maxDistance,
            refDistance: OO.refDistance,
            rolloffFactor: OO.rolloffFactor,
            panningModel: OO.panningModel
          }), SO._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof OO.pannerAttr.coneInnerAngle ? OO.pannerAttr.coneInnerAngle : SO._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof OO.pannerAttr.coneOuterAngle ? OO.pannerAttr.coneOuterAngle : SO._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof OO.pannerAttr.coneOuterGain ? OO.pannerAttr.coneOuterGain : SO._coneOuterGain,
            distanceModel: "undefined" !== typeof OO.pannerAttr.distanceModel ? OO.pannerAttr.distanceModel : SO._distanceModel,
            maxDistance: "undefined" !== typeof OO.pannerAttr.maxDistance ? OO.pannerAttr.maxDistance : SO._maxDistance,
            refDistance: "undefined" !== typeof OO.pannerAttr.refDistance ? OO.pannerAttr.refDistance : SO._refDistance,
            rolloffFactor: "undefined" !== typeof OO.pannerAttr.rolloffFactor ? OO.pannerAttr.rolloffFactor : SO._rolloffFactor,
            panningModel: "undefined" !== typeof OO.pannerAttr.panningModel ? OO.pannerAttr.panningModel : SO._panningModel
          })
        } else 2 === HO.length && (OO = HO[0], MO = parseInt(HO[1], 10));
        for (var IO = SO._getSoundIds(MO), uO = 0; uO < IO.length; uO++)
          if (TO = SO._soundById(IO[uO])) {
            var kO = TO._pannerAttr;
            kO = {
              coneInnerAngle: "undefined" !== typeof OO.coneInnerAngle ? OO.coneInnerAngle : kO.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof OO.coneOuterAngle ? OO.coneOuterAngle : kO.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof OO.coneOuterGain ? OO.coneOuterGain : kO.coneOuterGain,
              distanceModel: "undefined" !== typeof OO.distanceModel ? OO.distanceModel : kO.distanceModel,
              maxDistance: "undefined" !== typeof OO.maxDistance ? OO.maxDistance : kO.maxDistance,
              refDistance: "undefined" !== typeof OO.refDistance ? OO.refDistance : kO.refDistance,
              rolloffFactor: "undefined" !== typeof OO.rolloffFactor ? OO.rolloffFactor : kO.rolloffFactor,
              panningModel: "undefined" !== typeof OO.panningModel ? OO.panningModel : kO.panningModel
            };
            var aO = TO._panner;
            aO ? (aO.coneInnerAngle = kO.coneInnerAngle, aO.coneOuterAngle = kO.coneOuterAngle, aO.coneOuterGain = kO.coneOuterGain, aO.distanceModel = kO.distanceModel, aO.maxDistance = kO.maxDistance, aO.refDistance = kO.refDistance, aO.rolloffFactor = kO.rolloffFactor, aO.panningModel = kO.panningModel) : (TO._pos || (TO._pos = SO._pos || [0, 0, -.5]), DO(TO, "spatial"))
          } return SO
      }, Sound.prototype.init = function(OO) {
        return function() {
          var DO = this,
            MO = DO._parent;
          DO._orientation = MO._orientation, DO._stereo = MO._stereo, DO._pos = MO._pos, DO._pannerAttr = MO._pannerAttr, OO.call(this), DO._stereo ? MO.stereo(DO._stereo) : DO._pos && MO.pos(DO._pos[0], DO._pos[1], DO._pos[2], DO._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(OO) {
        return function() {
          var DO = this,
            MO = DO._parent;
          return DO._orientation = MO._orientation, DO._stereo = MO._stereo, DO._pos = MO._pos, DO._pannerAttr = MO._pannerAttr, DO._stereo ? MO.stereo(DO._stereo) : DO._pos ? MO.pos(DO._pos[0], DO._pos[1], DO._pos[2], DO._id) : DO._panner && (DO._panner.disconnect(0), DO._panner = void 0, MO._refreshBuffer(DO)), OO.call(this)
        }
      }(Sound.prototype.reset);
      var DO = function(OO, DO) {
        "spatial" === (DO = DO || "spatial") ? (OO._panner = Howler.ctx.createPanner(), OO._panner.coneInnerAngle = OO._pannerAttr.coneInnerAngle, OO._panner.coneOuterAngle = OO._pannerAttr.coneOuterAngle, OO._panner.coneOuterGain = OO._pannerAttr.coneOuterGain, OO._panner.distanceModel = OO._pannerAttr.distanceModel, OO._panner.maxDistance = OO._pannerAttr.maxDistance, OO._panner.refDistance = OO._pannerAttr.refDistance, OO._panner.rolloffFactor = OO._pannerAttr.rolloffFactor, OO._panner.panningModel = OO._pannerAttr.panningModel, "undefined" !== typeof OO._panner.positionX ? (OO._panner.positionX.setValueAtTime(OO._pos[0], Howler.ctx.currentTime), OO._panner.positionY.setValueAtTime(OO._pos[1], Howler.ctx.currentTime), OO._panner.positionZ.setValueAtTime(OO._pos[2], Howler.ctx.currentTime)) : OO._panner.setPosition(OO._pos[0], OO._pos[1], OO._pos[2]), "undefined" !== typeof OO._panner.orientationX ? (OO._panner.orientationX.setValueAtTime(OO._orientation[0], Howler.ctx.currentTime), OO._panner.orientationY.setValueAtTime(OO._orientation[1], Howler.ctx.currentTime), OO._panner.orientationZ.setValueAtTime(OO._orientation[2], Howler.ctx.currentTime)) : OO._panner.setOrientation(OO._orientation[0], OO._orientation[1], OO._orientation[2])) : (OO._panner = Howler.ctx.createStereoPanner(), OO._panner.pan.setValueAtTime(OO._stereo, Howler.ctx.currentTime)), OO._panner.connect(OO._node), OO.WL || OO._parent.pause(OO._id, !0).play(OO._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);