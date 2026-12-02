/*! For license information please see e4gpbt.119.de755892.chunk.js.LICENSE.txt */
export const id = 119;
export const ids = [119];
export const modules = {
  6312: (VV, XV, PV) => {
    var tV;
    ! function() {
      var pV = function() {
        this.init()
      };
      pV.prototype = {
        init: function() {
          var VV = this || fV;
          return VV._counter = 1e3, VV._html5AudioPool = [], VV.html5PoolSize = 10, VV._codecs = {}, VV._howls = [], VV._muted = !1, VV._volume = 1, VV._canPlayEvent = "canplaythrough", VV._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, VV.masterGain = null, VV.noAudio = !1, VV.usingWebAudio = !0, VV.autoSuspend = !0, VV.ctx = null, VV.autoUnlock = !0, VV._setup(), VV
        },
        volume: function(VV) {
          var XV = this || fV;
          if (VV = parseFloat(VV), XV.ctx || kV(), "undefined" !== typeof VV && VV >= 0 && VV <= 1) {
            if (XV._volume = VV, XV._muted) return XV;
            XV.usingWebAudio && XV.masterGain.gain.setValueAtTime(VV, fV.ctx.currentTime);
            for (var PV = 0; PV < XV._howls.length; PV++)
              if (!XV._howls[PV]._webAudio)
                for (var tV = XV._howls[PV]._getSoundIds(), pV = 0; pV < tV.length; pV++) {
                  var IV = XV._howls[PV]._soundById(tV[pV]);
                  IV && IV._node && (IV._node.volume = IV._volume * VV)
                }
            return XV
          }
          return XV._volume
        },
        mute: function(VV) {
          var XV = this || fV;
          XV.ctx || kV(), XV._muted = VV, XV.usingWebAudio && XV.masterGain.gain.setValueAtTime(VV ? 0 : XV._volume, fV.ctx.currentTime);
          for (var PV = 0; PV < XV._howls.length; PV++)
            if (!XV._howls[PV]._webAudio)
              for (var tV = XV._howls[PV]._getSoundIds(), pV = 0; pV < tV.length; pV++) {
                var IV = XV._howls[PV]._soundById(tV[pV]);
                IV && IV._node && (IV._node.muted = !!VV || IV._muted)
              }
          return XV
        },
        stop: function() {
          for (var VV = this || fV, XV = 0; XV < VV._howls.length; XV++) VV._howls[XV].stop();
          return VV
        },
        unload: function() {
          for (var VV = this || fV, XV = VV._howls.length - 1; XV >= 0; XV--) VV._howls[XV].unload();
          return VV.usingWebAudio && VV.ctx && "undefined" !== typeof VV.ctx.close && (VV.ctx.close(), VV.ctx = null, kV()), VV
        },
        codecs: function(VV) {
          return (this || fV)._codecs[VV.replace(/^x-/, "")]
        },
        _setup: function() {
          var VV = this || fV;
          if (VV.state = VV.ctx && VV.ctx.state || "suspended", VV._autoSuspend(), !VV.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (VV._canPlayEvent = "canplay")
            } catch (XV) {
              VV.noAudio = !0
            } else VV.noAudio = !0;
          try {
            (new Audio).muted && (VV.noAudio = !0)
          } catch (XV) {}
          return VV.noAudio || VV._setupCodecs(), VV
        },
        _setupCodecs: function() {
          var VV = this || fV,
            XV = null;
          try {
            XV = "undefined" !== typeof Audio ? new Audio : null
          } catch (ZV) {
            return VV
          }
          if (!XV || "function" !== typeof XV.canPlayType) return VV;
          var PV = XV.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            tV = VV._navigator ? VV._navigator.userAgent : "",
            pV = tV.match(/OPR\/([0-6].)/g),
            IV = pV && parseInt(pV[0].split("/")[1], 10) < 33,
            SV = -1 !== tV.indexOf("Safari") && -1 === tV.indexOf("Chrome"),
            gV = tV.match(/Version\/(.*?) /),
            jV = SV && gV && parseInt(gV[1], 10) < 15;
          return VV._codecs = {
            mp3: !(IV || !PV && !XV.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!PV,
            opus: !!XV.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!XV.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!XV.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(XV.canPlayType('audio/wav; codecs="1"') || XV.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!XV.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!XV.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(XV.canPlayType("audio/x-m4a;") || XV.canPlayType("audio/m4a;") || XV.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(XV.canPlayType("audio/x-m4b;") || XV.canPlayType("audio/m4b;") || XV.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(XV.canPlayType("audio/x-mp4;") || XV.canPlayType("audio/mp4;") || XV.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(jV || !XV.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(jV || !XV.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!XV.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(XV.canPlayType("audio/x-flac;") || XV.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, VV
        },
        _unlockAudio: function() {
          var VV = this || fV;
          if (!VV._audioUnlocked && VV.ctx) {
            VV._audioUnlocked = !1, VV.autoUnlock = !1, VV._mobileUnloaded || 44100 === VV.ctx.sampleRate || (VV._mobileUnloaded = !0, VV.unload()), VV._scratchBuffer = VV.ctx.createBuffer(1, 1, 22050);
            var XV = function(PV) {
              for (; VV._html5AudioPool.length < VV.html5PoolSize;) try {
                var tV = new Audio;
                tV._unlocked = !0, VV._releaseHtml5Audio(tV)
              } catch (PV) {
                VV.noAudio = !0;
                break
              }
              for (var pV = 0; pV < VV._howls.length; pV++)
                if (!VV._howls[pV]._webAudio)
                  for (var fV = VV._howls[pV]._getSoundIds(), IV = 0; IV < fV.length; IV++) {
                    var SV = VV._howls[pV]._soundById(fV[IV]);
                    SV && SV._node && !SV._node._unlocked && (SV._node._unlocked = !0, SV._node.load())
                  }
              VV._autoResume();
              var gV = VV.ctx.createBufferSource();
              gV.buffer = VV._scratchBuffer, gV.connect(VV.ctx.destination), "undefined" === typeof gV.start ? gV.noteOn(0) : gV.start(0), "function" === typeof VV.ctx.resume && VV.ctx.resume(), gV.onended = function() {
                gV.disconnect(0), VV._audioUnlocked = !0, document.removeEventListener("touchstart", XV, !0), document.removeEventListener("touchend", XV, !0), document.removeEventListener("click", XV, !0), document.removeEventListener("keydown", XV, !0);
                for (var PV = 0; PV < VV._howls.length; PV++) VV._howls[PV]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", XV, !0), document.addEventListener("touchend", XV, !0), document.addEventListener("click", XV, !0), document.addEventListener("keydown", XV, !0), VV
          }
        },
        _obtainHtml5Audio: function() {
          var VV = this || fV;
          if (VV._html5AudioPool.length) return VV._html5AudioPool.pop();
          var XV = (new Audio).play();
          return XV && "undefined" !== typeof Promise && (XV instanceof Promise || "function" === typeof XV.then) && XV.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(VV) {
          var XV = this || fV;
          return VV._unlocked && XV._html5AudioPool.push(VV), XV
        },
        _autoSuspend: function() {
          var VV = this;
          if (VV.autoSuspend && VV.ctx && "undefined" !== typeof VV.ctx.suspend && fV.usingWebAudio) {
            for (var XV = 0; XV < VV._howls.length; XV++)
              if (VV._howls[XV]._webAudio)
                for (var PV = 0; PV < VV._howls[XV]._sounds.length; PV++)
                  if (!VV._howls[XV]._sounds[PV].Kc) return VV;
            return VV._suspendTimer && clearTimeout(VV._suspendTimer), VV._suspendTimer = setTimeout((function() {
              if (VV.autoSuspend) {
                VV._suspendTimer = null, VV.state = "suspending";
                var XV = function() {
                  VV.state = "suspended", VV._resumeAfterSuspend && (delete VV._resumeAfterSuspend, VV._autoResume())
                };
                VV.ctx.suspend().then(XV, XV)
              }
            }), 3e4), VV
          }
        },
        _autoResume: function() {
          var VV = this;
          if (VV.ctx && "undefined" !== typeof VV.ctx.resume && fV.usingWebAudio) return "running" === VV.state && "interrupted" !== VV.ctx.state && VV._suspendTimer ? (clearTimeout(VV._suspendTimer), VV._suspendTimer = null) : "suspended" === VV.state || "running" === VV.state && "interrupted" === VV.ctx.state ? (VV.ctx.resume().then((function() {
            VV.state = "running";
            for (var XV = 0; XV < VV._howls.length; XV++) VV._howls[XV]._emit("resume")
          })), VV._suspendTimer && (clearTimeout(VV._suspendTimer), VV._suspendTimer = null)) : "suspending" === VV.state && (VV._resumeAfterSuspend = !0), VV
        }
      };
      var fV = new pV,
        IV = function(VV) {
          VV.src && 0 !== VV.src.length ? this.init(VV) : console.error("An array of source files must be passed with any new Howl.")
        };
      IV.prototype = {
        init: function(VV) {
          var XV = this;
          return fV.ctx || kV(), XV._autoplay = VV.autoplay || !1, XV._format = "string" !== typeof VV.format ? VV.format : [VV.format], XV._html5 = VV.html5 || !1, XV._muted = VV.mute || !1, XV._loop = VV.loop || !1, XV._pool = VV.pool || 5, XV._preload = "boolean" !== typeof VV.preload && "metadata" !== VV.preload || VV.preload, XV._rate = VV.rate || 1, XV._sprite = VV.sprite || {}, XV._src = "string" !== typeof VV.src ? VV.src : [VV.src], XV._volume = void 0 !== VV.volume ? VV.volume : 1, XV._xhr = {
            method: VV.xhr && VV.xhr.method ? VV.xhr.method : "GET",
            headers: VV.xhr && VV.xhr.headers ? VV.xhr.headers : null,
            withCredentials: !(!VV.xhr || !VV.xhr.withCredentials) && VV.xhr.withCredentials
          }, XV._duration = 0, XV._state = "unloaded", XV._sounds = [], XV._endTimers = {}, XV._queue = [], XV._playLock = !1, XV._onend = VV.onend ? [{
            Sc: VV.onend
          }] : [], XV._onfade = VV.onfade ? [{
            Sc: VV.onfade
          }] : [], XV._onload = VV.onload ? [{
            Sc: VV.onload
          }] : [], XV._onloaderror = VV.onloaderror ? [{
            Sc: VV.onloaderror
          }] : [], XV._onplayerror = VV.onplayerror ? [{
            Sc: VV.onplayerror
          }] : [], XV._onpause = VV.onpause ? [{
            Sc: VV.onpause
          }] : [], XV._onplay = VV.onplay ? [{
            Sc: VV.onplay
          }] : [], XV._onstop = VV.onstop ? [{
            Sc: VV.onstop
          }] : [], XV._onmute = VV.onmute ? [{
            Sc: VV.onmute
          }] : [], XV._onvolume = VV.onvolume ? [{
            Sc: VV.onvolume
          }] : [], XV._onrate = VV.onrate ? [{
            Sc: VV.onrate
          }] : [], XV._onseek = VV.onseek ? [{
            Sc: VV.onseek
          }] : [], XV._onunlock = VV.onunlock ? [{
            Sc: VV.onunlock
          }] : [], XV._onresume = [], XV._webAudio = fV.usingWebAudio && !XV._html5, "undefined" !== typeof fV.ctx && fV.ctx && fV.autoUnlock && fV._unlockAudio(), fV._howls.push(XV), XV._autoplay && XV._queue.push({
            event: "play",
            action: function() {
              XV.play()
            }
          }), XV._preload && "none" !== XV._preload && XV.load(), XV
        },
        load: function() {
          var VV = this,
            XV = null;
          if (fV.noAudio) VV._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof VV._src && (VV._src = [VV._src]);
            for (var PV = 0; PV < VV._src.length; PV++) {
              var tV, pV;
              if (VV._format && VV._format[PV]) tV = VV._format[PV];
              else {
                if ("string" !== typeof(pV = VV._src[PV])) {
                  VV._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(tV = /^data:audio\/([^;,]+);/i.exec(pV)) || (tV = /\.([^.]+)$/.exec(pV.split("?", 1)[0])), tV && (tV = tV[1].toLowerCase())
              }
              if (tV || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), tV && fV.codecs(tV)) {
                XV = VV._src[PV];
                break
              }
            }
            if (XV) return VV._src = XV, VV._state = "loading", "https:" === window.location.protocol && "http:" === XV.slice(0, 5) && (VV._html5 = !0, VV._webAudio = !1), new SV(VV), VV._webAudio && jV(VV), VV;
            VV._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(VV, XV) {
          var PV = this,
            tV = null;
          if ("number" === typeof VV) tV = VV, VV = null;
          else {
            if ("string" === typeof VV && "loaded" === PV._state && !PV._sprite[VV]) return null;
            if ("undefined" === typeof VV && (VV = "__default", !PV._playLock)) {
              for (var pV = 0, IV = 0; IV < PV._sounds.length; IV++) PV._sounds[IV].Kc && !PV._sounds[IV]._ended && (pV++, tV = PV._sounds[IV]._id);
              1 === pV ? VV = null : tV = null
            }
          }
          var SV = tV ? PV._soundById(tV) : PV._inactiveSound();
          if (!SV) return null;
          if (tV && !VV && (VV = SV._sprite || "__default"), "loaded" !== PV._state) {
            SV._sprite = VV, SV._ended = !1;
            var gV = SV._id;
            return PV._queue.push({
              event: "play",
              action: function() {
                PV.play(gV)
              }
            }), gV
          }
          if (tV && !SV.Kc) return XV || PV._loadQueue("play"), SV._id;
          PV._webAudio && fV._autoResume();
          var jV = Math.max(0, SV._seek > 0 ? SV._seek : PV._sprite[VV][0] / 1e3),
            ZV = Math.max(0, (PV._sprite[VV][0] + PV._sprite[VV][1]) / 1e3 - jV),
            cV = 1e3 * ZV / Math.abs(SV._rate),
            bV = PV._sprite[VV][0] / 1e3,
            kV = (PV._sprite[VV][0] + PV._sprite[VV][1]) / 1e3;
          SV._sprite = VV, SV._ended = !1;
          var LV = function() {
            SV.Kc = !1, SV._seek = jV, SV._start = bV, SV._stop = kV, SV._loop = !(!SV._loop && !PV._sprite[VV][2])
          };
          if (!(jV >= kV)) {
            var TV = SV._node;
            if (PV._webAudio) {
              var wV = function() {
                PV._playLock = !1, LV(), PV._refreshBuffer(SV);
                var VV = SV._muted || PV._muted ? 0 : SV._volume;
                TV.gain.setValueAtTime(VV, fV.ctx.currentTime), SV._playStart = fV.ctx.currentTime, "undefined" === typeof TV.bufferSource.start ? SV._loop ? TV.bufferSource.noteGrainOn(0, jV, 86400) : TV.bufferSource.noteGrainOn(0, jV, ZV) : SV._loop ? TV.bufferSource.start(0, jV, 86400) : TV.bufferSource.start(0, jV, ZV), cV !== 1 / 0 && (PV._endTimers[SV._id] = setTimeout(PV._ended.bind(PV, SV), cV)), XV || setTimeout((function() {
                  PV._emit("play", SV._id), PV._loadQueue()
                }), 0)
              };
              "running" === fV.state && "interrupted" !== fV.ctx.state ? wV() : (PV._playLock = !0, PV.once("resume", wV), PV._clearTimer(SV._id))
            } else {
              var nV = function() {
                TV.currentTime = jV, TV.muted = SV._muted || PV._muted || fV._muted || TV.muted, TV.volume = SV._volume * fV.volume(), TV.playbackRate = SV._rate;
                try {
                  var tV = TV.play();
                  if (tV && "undefined" !== typeof Promise && (tV instanceof Promise || "function" === typeof tV.then) ? (PV._playLock = !0, LV(), tV.then((function() {
                      PV._playLock = !1, TV._unlocked = !0, XV ? PV._loadQueue() : PV._emit("play", SV._id)
                    })).catch((function() {
                      PV._playLock = !1, PV._emit("playerror", SV._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), SV._ended = !0, SV.Kc = !0
                    }))) : XV || (PV._playLock = !1, LV(), PV._emit("play", SV._id)), TV.playbackRate = SV._rate, TV.paused) return void PV._emit("playerror", SV._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== VV || SV._loop ? PV._endTimers[SV._id] = setTimeout(PV._ended.bind(PV, SV), cV) : (PV._endTimers[SV._id] = function() {
                    PV._ended(SV), TV.removeEventListener("ended", PV._endTimers[SV._id], !1)
                  }, TV.addEventListener("ended", PV._endTimers[SV._id], !1))
                } catch (pV) {
                  PV._emit("playerror", SV._id, pV)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === TV.src && (TV.src = PV._src, TV.load());
              var eV = window && window.ejecta || !TV.readyState && fV._navigator.isCocoonJS;
              if (TV.readyState >= 3 || eV) nV();
              else {
                PV._playLock = !0, PV._state = "loading";
                var sV = function() {
                  PV._state = "loaded", nV(), TV.removeEventListener(fV._canPlayEvent, sV, !1)
                };
                TV.addEventListener(fV._canPlayEvent, sV, !1), PV._clearTimer(SV._id)
              }
            }
            return SV._id
          }
          PV._ended(SV)
        },
        pause: function(VV) {
          var XV = this;
          if ("loaded" !== XV._state || XV._playLock) return XV._queue.push({
            event: "pause",
            action: function() {
              XV.pause(VV)
            }
          }), XV;
          for (var PV = XV._getSoundIds(VV), tV = 0; tV < PV.length; tV++) {
            XV._clearTimer(PV[tV]);
            var pV = XV._soundById(PV[tV]);
            if (pV && !pV.Kc && (pV._seek = XV.seek(PV[tV]), pV._rateSeek = 0, pV.Kc = !0, XV._stopFade(PV[tV]), pV._node))
              if (XV._webAudio) {
                if (!pV._node.bufferSource) continue;
                "undefined" === typeof pV._node.bufferSource.stop ? pV._node.bufferSource.noteOff(0) : pV._node.bufferSource.stop(0), XV._cleanBuffer(pV._node)
              } else isNaN(pV._node.duration) && pV._node.duration !== 1 / 0 || pV._node.pause();
            arguments[1] || XV._emit("pause", pV ? pV._id : null)
          }
          return XV
        },
        stop: function(VV, XV) {
          var PV = this;
          if ("loaded" !== PV._state || PV._playLock) return PV._queue.push({
            event: "stop",
            action: function() {
              PV.stop(VV)
            }
          }), PV;
          for (var tV = PV._getSoundIds(VV), pV = 0; pV < tV.length; pV++) {
            PV._clearTimer(tV[pV]);
            var fV = PV._soundById(tV[pV]);
            fV && (fV._seek = fV._start || 0, fV._rateSeek = 0, fV.Kc = !0, fV._ended = !0, PV._stopFade(tV[pV]), fV._node && (PV._webAudio ? fV._node.bufferSource && ("undefined" === typeof fV._node.bufferSource.stop ? fV._node.bufferSource.noteOff(0) : fV._node.bufferSource.stop(0), PV._cleanBuffer(fV._node)) : isNaN(fV._node.duration) && fV._node.duration !== 1 / 0 || (fV._node.currentTime = fV._start || 0, fV._node.pause(), fV._node.duration === 1 / 0 && PV._clearSound(fV._node))), XV || PV._emit("stop", fV._id))
          }
          return PV
        },
        mute: function(VV, XV) {
          var PV = this;
          if ("loaded" !== PV._state || PV._playLock) return PV._queue.push({
            event: "mute",
            action: function() {
              PV.mute(VV, XV)
            }
          }), PV;
          if ("undefined" === typeof XV) {
            if ("boolean" !== typeof VV) return PV._muted;
            PV._muted = VV
          }
          for (var tV = PV._getSoundIds(XV), pV = 0; pV < tV.length; pV++) {
            var IV = PV._soundById(tV[pV]);
            IV && (IV._muted = VV, IV._interval && PV._stopFade(IV._id), PV._webAudio && IV._node ? IV._node.gain.setValueAtTime(VV ? 0 : IV._volume, fV.ctx.currentTime) : IV._node && (IV._node.muted = !!fV._muted || VV), PV._emit("mute", IV._id))
          }
          return PV
        },
        volume: function() {
          var VV, XV, PV, tV = this,
            pV = arguments;
          if (0 === pV.length) return tV._volume;
          if (1 === pV.length || 2 === pV.length && "undefined" === typeof pV[1] ? tV._getSoundIds().indexOf(pV[0]) >= 0 ? XV = parseInt(pV[0], 10) : VV = parseFloat(pV[0]) : pV.length >= 2 && (VV = parseFloat(pV[0]), XV = parseInt(pV[1], 10)), !("undefined" !== typeof VV && VV >= 0 && VV <= 1)) return (PV = XV ? tV._soundById(XV) : tV._sounds[0]) ? PV._volume : 0;
          if ("loaded" !== tV._state || tV._playLock) return tV._queue.push({
            event: "volume",
            action: function() {
              tV.volume.apply(tV, pV)
            }
          }), tV;
          "undefined" === typeof XV && (tV._volume = VV), XV = tV._getSoundIds(XV);
          for (var IV = 0; IV < XV.length; IV++)(PV = tV._soundById(XV[IV])) && (PV._volume = VV, pV[2] || tV._stopFade(XV[IV]), tV._webAudio && PV._node && !PV._muted ? PV._node.gain.setValueAtTime(VV, fV.ctx.currentTime) : PV._node && !PV._muted && (PV._node.volume = VV * fV.volume()), tV._emit("volume", PV._id));
          return tV
        },
        fade: function(VV, XV, PV, tV) {
          var pV = this;
          if ("loaded" !== pV._state || pV._playLock) return pV._queue.push({
            event: "fade",
            action: function() {
              pV.fade(VV, XV, PV, tV)
            }
          }), pV;
          VV = Math.min(Math.max(0, parseFloat(VV)), 1), XV = Math.min(Math.max(0, parseFloat(XV)), 1), PV = parseFloat(PV), pV.volume(VV, tV);
          for (var IV = pV._getSoundIds(tV), SV = 0; SV < IV.length; SV++) {
            var gV = pV._soundById(IV[SV]);
            if (gV) {
              if (tV || pV._stopFade(IV[SV]), pV._webAudio && !gV._muted) {
                var jV = fV.ctx.currentTime,
                  ZV = jV + PV / 1e3;
                gV._volume = VV, gV._node.gain.setValueAtTime(VV, jV), gV._node.gain.linearRampToValueAtTime(XV, ZV)
              }
              pV._startFadeInterval(gV, VV, XV, PV, IV[SV], "undefined" === typeof tV)
            }
          }
          return pV
        },
        _startFadeInterval: function(VV, XV, PV, tV, pV, fV) {
          var IV = this,
            SV = XV,
            gV = PV - XV,
            jV = Math.abs(gV / .01),
            ZV = Math.max(4, jV > 0 ? tV / jV : tV),
            cV = Date.now();
          VV._fadeTo = PV, VV._interval = setInterval((function() {
            var pV = (Date.now() - cV) / tV;
            cV = Date.now(), SV += gV * pV, SV = Math.round(100 * SV) / 100, SV = gV < 0 ? Math.max(PV, SV) : Math.min(PV, SV), IV._webAudio ? VV._volume = SV : IV.volume(SV, VV._id, !0), fV && (IV._volume = SV), (PV < XV && SV <= PV || PV > XV && SV >= PV) && (clearInterval(VV._interval), VV._interval = null, VV._fadeTo = null, IV.volume(PV, VV._id), IV._emit("fade", VV._id))
          }), ZV)
        },
        _stopFade: function(VV) {
          var XV = this,
            PV = XV._soundById(VV);
          return PV && PV._interval && (XV._webAudio && PV._node.gain.cancelScheduledValues(fV.ctx.currentTime), clearInterval(PV._interval), PV._interval = null, XV.volume(PV._fadeTo, VV), PV._fadeTo = null, XV._emit("fade", VV)), XV
        },
        loop: function() {
          var VV, XV, PV, tV = this,
            pV = arguments;
          if (0 === pV.length) return tV._loop;
          if (1 === pV.length) {
            if ("boolean" !== typeof pV[0]) return !!(PV = tV._soundById(parseInt(pV[0], 10))) && PV._loop;
            VV = pV[0], tV._loop = VV
          } else 2 === pV.length && (VV = pV[0], XV = parseInt(pV[1], 10));
          for (var fV = tV._getSoundIds(XV), IV = 0; IV < fV.length; IV++)(PV = tV._soundById(fV[IV])) && (PV._loop = VV, tV._webAudio && PV._node && PV._node.bufferSource && (PV._node.bufferSource.loop = VV, VV && (PV._node.bufferSource.loopStart = PV._start || 0, PV._node.bufferSource.loopEnd = PV._stop, tV.playing(fV[IV]) && (tV.pause(fV[IV], !0), tV.play(fV[IV], !0)))));
          return tV
        },
        rate: function() {
          var VV, XV, PV, tV = this,
            pV = arguments;
          if (0 === pV.length) XV = tV._sounds[0]._id;
          else if (1 === pV.length) {
            tV._getSoundIds().indexOf(pV[0]) >= 0 ? XV = parseInt(pV[0], 10) : VV = parseFloat(pV[0])
          } else 2 === pV.length && (VV = parseFloat(pV[0]), XV = parseInt(pV[1], 10));
          if ("number" !== typeof VV) return (PV = tV._soundById(XV)) ? PV._rate : tV._rate;
          if ("loaded" !== tV._state || tV._playLock) return tV._queue.push({
            event: "rate",
            action: function() {
              tV.rate.apply(tV, pV)
            }
          }), tV;
          "undefined" === typeof XV && (tV._rate = VV), XV = tV._getSoundIds(XV);
          for (var IV = 0; IV < XV.length; IV++)
            if (PV = tV._soundById(XV[IV])) {
              tV.playing(XV[IV]) && (PV._rateSeek = tV.seek(XV[IV]), PV._playStart = tV._webAudio ? fV.ctx.currentTime : PV._playStart), PV._rate = VV, tV._webAudio && PV._node && PV._node.bufferSource ? PV._node.bufferSource.playbackRate.setValueAtTime(VV, fV.ctx.currentTime) : PV._node && (PV._node.playbackRate = VV);
              var SV = tV.seek(XV[IV]),
                gV = 1e3 * ((tV._sprite[PV._sprite][0] + tV._sprite[PV._sprite][1]) / 1e3 - SV) / Math.abs(PV._rate);
              !tV._endTimers[XV[IV]] && PV.Kc || (tV._clearTimer(XV[IV]), tV._endTimers[XV[IV]] = setTimeout(tV._ended.bind(tV, PV), gV)), tV._emit("rate", PV._id)
            } return tV
        },
        seek: function() {
          var VV, XV, PV = this,
            tV = arguments;
          if (0 === tV.length) PV._sounds.length && (XV = PV._sounds[0]._id);
          else if (1 === tV.length) {
            PV._getSoundIds().indexOf(tV[0]) >= 0 ? XV = parseInt(tV[0], 10) : PV._sounds.length && (XV = PV._sounds[0]._id, VV = parseFloat(tV[0]))
          } else 2 === tV.length && (VV = parseFloat(tV[0]), XV = parseInt(tV[1], 10));
          if ("undefined" === typeof XV) return 0;
          if ("number" === typeof VV && ("loaded" !== PV._state || PV._playLock)) return PV._queue.push({
            event: "seek",
            action: function() {
              PV.seek.apply(PV, tV)
            }
          }), PV;
          var pV = PV._soundById(XV);
          if (pV) {
            if (!("number" === typeof VV && VV >= 0)) {
              if (PV._webAudio) {
                var IV = PV.playing(XV) ? fV.ctx.currentTime - pV._playStart : 0,
                  SV = pV._rateSeek ? pV._rateSeek - pV._seek : 0;
                return pV._seek + (SV + IV * Math.abs(pV._rate))
              }
              return pV._node.currentTime
            }
            var gV = PV.playing(XV);
            gV && PV.pause(XV, !0), pV._seek = VV, pV._ended = !1, PV._clearTimer(XV), PV._webAudio || !pV._node || isNaN(pV._node.duration) || (pV._node.currentTime = VV);
            var jV = function() {
              gV && PV.play(XV, !0), PV._emit("seek", XV)
            };
            if (gV && !PV._webAudio) {
              var ZV = function() {
                PV._playLock ? setTimeout(ZV, 0) : jV()
              };
              setTimeout(ZV, 0)
            } else jV()
          }
          return PV
        },
        playing: function(VV) {
          var XV = this;
          if ("number" === typeof VV) {
            var PV = XV._soundById(VV);
            return !!PV && !PV.Kc
          }
          for (var tV = 0; tV < XV._sounds.length; tV++)
            if (!XV._sounds[tV].Kc) return !0;
          return !1
        },
        duration: function(VV) {
          var XV = this,
            PV = XV._duration,
            tV = XV._soundById(VV);
          return tV && (PV = XV._sprite[tV._sprite][1] / 1e3), PV
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var VV = this, XV = VV._sounds, PV = 0; PV < XV.length; PV++) XV[PV].Kc || VV.stop(XV[PV]._id), VV._webAudio || (VV._clearSound(XV[PV]._node), XV[PV]._node.removeEventListener("error", XV[PV]._errorFn, !1), XV[PV]._node.removeEventListener(fV._canPlayEvent, XV[PV]._loadFn, !1), XV[PV]._node.removeEventListener("ended", XV[PV]._endFn, !1), fV._releaseHtml5Audio(XV[PV]._node)), delete XV[PV]._node, VV._clearTimer(XV[PV]._id);
          var tV = fV._howls.indexOf(VV);
          tV >= 0 && fV._howls.splice(tV, 1);
          var pV = !0;
          for (PV = 0; PV < fV._howls.length; PV++)
            if (fV._howls[PV]._src === VV._src || VV._src.indexOf(fV._howls[PV]._src) >= 0) {
              pV = !1;
              break
            } return gV && pV && delete gV[VV._src], fV.noAudio = !1, VV._state = "unloaded", VV._sounds = [], VV = null, null
        },
        on: function(VV, XV, PV, tV) {
          var pV = this["_on" + VV];
          return "function" === typeof XV && pV.push(tV ? {
            id: PV,
            Sc: XV,
            once: tV
          } : {
            id: PV,
            Sc: XV
          }), this
        },
        off: function(VV, XV, PV) {
          var tV = this,
            pV = tV["_on" + VV],
            fV = 0;
          if ("number" === typeof XV && (PV = XV, XV = null), XV || PV)
            for (fV = 0; fV < pV.length; fV++) {
              var IV = PV === pV[fV].id;
              if (XV === pV[fV].Sc && IV || !XV && IV) {
                pV.splice(fV, 1);
                break
              }
            } else if (VV) tV["_on" + VV] = [];
            else {
              var SV = Object.keys(tV);
              for (fV = 0; fV < SV.length; fV++) 0 === SV[fV].indexOf("_on") && Array.isArray(tV[SV[fV]]) && (tV[SV[fV]] = [])
            } return tV
        },
        once: function(VV, XV, PV) {
          return this.on(VV, XV, PV, 1), this
        },
        _emit: function(VV, XV, PV) {
          for (var tV = this, pV = tV["_on" + VV], fV = pV.length - 1; fV >= 0; fV--) pV[fV].id && pV[fV].id !== XV && "load" !== VV || (setTimeout(function(VV) {
            VV.call(this, XV, PV)
          }.bind(tV, pV[fV].Sc), 0), pV[fV].once && tV.off(VV, pV[fV].Sc, pV[fV].id));
          return tV._loadQueue(VV), tV
        },
        _loadQueue: function(VV) {
          var XV = this;
          if (XV._queue.length > 0) {
            var PV = XV._queue[0];
            PV.event === VV && (XV._queue.shift(), XV._loadQueue()), VV || PV.action()
          }
          return XV
        },
        _ended: function(VV) {
          var XV = this,
            PV = VV._sprite;
          if (!XV._webAudio && VV._node && !VV._node.paused && !VV._node.ended && VV._node.currentTime < VV._stop) return setTimeout(XV._ended.bind(XV, VV), 100), XV;
          var tV = !(!VV._loop && !XV._sprite[PV][2]);
          if (XV._emit("end", VV._id), !XV._webAudio && tV && XV.stop(VV._id, !0).play(VV._id), XV._webAudio && tV) {
            XV._emit("play", VV._id), VV._seek = VV._start || 0, VV._rateSeek = 0, VV._playStart = fV.ctx.currentTime;
            var pV = 1e3 * (VV._stop - VV._start) / Math.abs(VV._rate);
            XV._endTimers[VV._id] = setTimeout(XV._ended.bind(XV, VV), pV)
          }
          return XV._webAudio && !tV && (VV.Kc = !0, VV._ended = !0, VV._seek = VV._start || 0, VV._rateSeek = 0, XV._clearTimer(VV._id), XV._cleanBuffer(VV._node), fV._autoSuspend()), XV._webAudio || tV || XV.stop(VV._id, !0), XV
        },
        _clearTimer: function(VV) {
          var XV = this;
          if (XV._endTimers[VV]) {
            if ("function" !== typeof XV._endTimers[VV]) clearTimeout(XV._endTimers[VV]);
            else {
              var PV = XV._soundById(VV);
              PV && PV._node && PV._node.removeEventListener("ended", XV._endTimers[VV], !1)
            }
            delete XV._endTimers[VV]
          }
          return XV
        },
        _soundById: function(VV) {
          for (var XV = this, PV = 0; PV < XV._sounds.length; PV++)
            if (VV === XV._sounds[PV]._id) return XV._sounds[PV];
          return null
        },
        _inactiveSound: function() {
          var VV = this;
          VV._drain();
          for (var XV = 0; XV < VV._sounds.length; XV++)
            if (VV._sounds[XV]._ended) return VV._sounds[XV].reset();
          return new SV(VV)
        },
        _drain: function() {
          var VV = this,
            XV = VV._pool,
            PV = 0,
            tV = 0;
          if (!(VV._sounds.length < XV)) {
            for (tV = 0; tV < VV._sounds.length; tV++) VV._sounds[tV]._ended && PV++;
            for (tV = VV._sounds.length - 1; tV >= 0; tV--) {
              if (PV <= XV) return;
              VV._sounds[tV]._ended && (VV._webAudio && VV._sounds[tV]._node && VV._sounds[tV]._node.disconnect(0), VV._sounds.splice(tV, 1), PV--)
            }
          }
        },
        _getSoundIds: function(VV) {
          if ("undefined" === typeof VV) {
            for (var XV = [], PV = 0; PV < this._sounds.length; PV++) XV.push(this._sounds[PV]._id);
            return XV
          }
          return [VV]
        },
        _refreshBuffer: function(VV) {
          return VV._node.bufferSource = fV.ctx.createBufferSource(), VV._node.bufferSource.buffer = gV[this._src], VV._panner ? VV._node.bufferSource.connect(VV._panner) : VV._node.bufferSource.connect(VV._node), VV._node.bufferSource.loop = VV._loop, VV._loop && (VV._node.bufferSource.loopStart = VV._start || 0, VV._node.bufferSource.loopEnd = VV._stop || 0), VV._node.bufferSource.playbackRate.setValueAtTime(VV._rate, fV.ctx.currentTime), this
        },
        _cleanBuffer: function(VV) {
          var XV = fV._navigator && fV._navigator.vendor.indexOf("Apple") >= 0;
          if (fV._scratchBuffer && VV.bufferSource && (VV.bufferSource.onended = null, VV.bufferSource.disconnect(0), XV)) try {
            VV.bufferSource.buffer = fV._scratchBuffer
          } catch (PV) {}
          return VV.bufferSource = null, this
        },
        _clearSound: function(VV) {
          /MSIE |Trident\//.test(fV._navigator && fV._navigator.userAgent) || (VV.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var SV = function(VV) {
        this._parent = VV, this.init()
      };
      SV.prototype = {
        init: function() {
          var VV = this,
            XV = VV._parent;
          return VV._muted = XV._muted, VV._loop = XV._loop, VV._volume = XV._volume, VV._rate = XV._rate, VV._seek = 0, VV.Kc = !0, VV._ended = !0, VV._sprite = "__default", VV._id = ++fV._counter, XV._sounds.push(VV), VV.create(), VV
        },
        create: function() {
          var VV = this,
            XV = VV._parent,
            PV = fV._muted || VV._muted || VV._parent._muted ? 0 : VV._volume;
          return XV._webAudio ? (VV._node = "undefined" === typeof fV.ctx.createGain ? fV.ctx.createGainNode() : fV.ctx.createGain(), VV._node.gain.setValueAtTime(PV, fV.ctx.currentTime), VV._node.paused = !0, VV._node.connect(fV.masterGain)) : fV.noAudio || (VV._node = fV._obtainHtml5Audio(), VV._errorFn = VV._errorListener.bind(VV), VV._node.addEventListener("error", VV._errorFn, !1), VV._loadFn = VV._loadListener.bind(VV), VV._node.addEventListener(fV._canPlayEvent, VV._loadFn, !1), VV._endFn = VV._endListener.bind(VV), VV._node.addEventListener("ended", VV._endFn, !1), VV._node.src = XV._src, VV._node.preload = !0 === XV._preload ? "auto" : XV._preload, VV._node.volume = PV * fV.volume(), VV._node.load()), VV
        },
        reset: function() {
          var VV = this,
            XV = VV._parent;
          return VV._muted = XV._muted, VV._loop = XV._loop, VV._volume = XV._volume, VV._rate = XV._rate, VV._seek = 0, VV._rateSeek = 0, VV.Kc = !0, VV._ended = !0, VV._sprite = "__default", VV._id = ++fV._counter, VV
        },
        _errorListener: function() {
          var VV = this;
          VV._parent._emit("loaderror", VV._id, VV._node.error ? VV._node.error.code : 0), VV._node.removeEventListener("error", VV._errorFn, !1)
        },
        _loadListener: function() {
          var VV = this,
            XV = VV._parent;
          XV._duration = Math.ceil(10 * VV._node.duration) / 10, 0 === Object.keys(XV._sprite).length && (XV._sprite = {
            __default: [0, 1e3 * XV._duration]
          }), "loaded" !== XV._state && (XV._state = "loaded", XV._emit("load"), XV._loadQueue()), VV._node.removeEventListener(fV._canPlayEvent, VV._loadFn, !1)
        },
        _endListener: function() {
          var VV = this,
            XV = VV._parent;
          XV._duration === 1 / 0 && (XV._duration = Math.ceil(10 * VV._node.duration) / 10, XV._sprite.__default[1] === 1 / 0 && (XV._sprite.__default[1] = 1e3 * XV._duration), XV._ended(VV)), VV._node.removeEventListener("ended", VV._endFn, !1)
        }
      };
      var gV = {},
        jV = function(VV) {
          var XV = VV._src;
          if (gV[XV]) return VV._duration = gV[XV].duration, void bV(VV);
          if (/^data:[^;]+;base64,/.test(XV)) {
            for (var PV = atob(XV.split(",")[1]), tV = new Uint8Array(PV.length), pV = 0; pV < PV.length; ++pV) tV[pV] = PV.charCodeAt(pV);
            cV(tV.buffer, VV)
          } else {
            var fV = new XMLHttpRequest;
            fV.open(VV._xhr.method, XV, !0), fV.withCredentials = VV._xhr.withCredentials, fV.responseType = "arraybuffer", VV._xhr.headers && Object.keys(VV._xhr.headers).forEach((function(XV) {
              fV.setRequestHeader(XV, VV._xhr.headers[XV])
            })), fV.onload = function() {
              var XV = (fV.status + "")[0];
              "0" === XV || "2" === XV || "3" === XV ? cV(fV.response, VV) : VV._emit("loaderror", null, "Failed loading audio file with status: " + fV.status + ".")
            }, fV.onerror = function() {
              VV._webAudio && (VV._html5 = !0, VV._webAudio = !1, VV._sounds = [], delete gV[XV], VV.load())
            }, ZV(fV)
          }
        },
        ZV = function(VV) {
          try {
            VV.send()
          } catch (XV) {
            VV.onerror()
          }
        },
        cV = function(VV, XV) {
          var PV = function() {
              XV._emit("loaderror", null, "Decoding audio data failed.")
            },
            tV = function(VV) {
              VV && XV._sounds.length > 0 ? (gV[XV._src] = VV, bV(XV, VV)) : PV()
            };
          "undefined" !== typeof Promise && 1 === fV.ctx.decodeAudioData.length ? fV.ctx.decodeAudioData(VV).then(tV).catch(PV) : fV.ctx.decodeAudioData(VV, tV, PV)
        },
        bV = function(VV, XV) {
          XV && !VV._duration && (VV._duration = XV.duration), 0 === Object.keys(VV._sprite).length && (VV._sprite = {
            __default: [0, 1e3 * VV._duration]
          }), "loaded" !== VV._state && (VV._state = "loaded", VV._emit("load"), VV._loadQueue())
        },
        kV = function() {
          if (fV.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? fV.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? fV.ctx = new webkitAudioContext : fV.usingWebAudio = !1
            } catch (pV) {
              fV.usingWebAudio = !1
            }
            fV.ctx || (fV.usingWebAudio = !1);
            var VV = /iP(hone|od|ad)/.test(fV._navigator && fV._navigator.platform),
              XV = fV._navigator && fV._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              PV = XV ? parseInt(XV[1], 10) : null;
            if (VV && PV && PV < 9) {
              var tV = /safari/.test(fV._navigator && fV._navigator.userAgent.toLowerCase());
              fV._navigator && !tV && (fV.usingWebAudio = !1)
            }
            fV.usingWebAudio && (fV.masterGain = "undefined" === typeof fV.ctx.createGain ? fV.ctx.createGainNode() : fV.ctx.createGain(), fV.masterGain.gain.setValueAtTime(fV._muted ? 0 : fV._volume, fV.ctx.currentTime), fV.masterGain.connect(fV.ctx.destination)), fV._setup()
          }
        };
      void 0 === (tV = function() {
        return {
          Howler: fV,
          Howl: IV
        }
      }.apply(XV, [])) || (VV.exports = tV), XV.Howler = fV, XV.Howl = IV, "undefined" !== typeof PV.g ? (PV.g.HowlerGlobal = pV, PV.g.Howler = fV, PV.g.Howl = IV, PV.g.Sound = SV) : "undefined" !== typeof window && (window.HowlerGlobal = pV, window.Howler = fV, window.Howl = IV, window.Sound = SV)
    }(),
    function() {
      var VV;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(VV) {
        var XV = this;
        if (!XV.ctx || !XV.ctx.listener) return XV;
        for (var PV = XV._howls.length - 1; PV >= 0; PV--) XV._howls[PV].stereo(VV);
        return XV
      }, HowlerGlobal.prototype.pos = function(VV, XV, PV) {
        var tV = this;
        return tV.ctx && tV.ctx.listener ? (XV = "number" !== typeof XV ? tV._pos[1] : XV, PV = "number" !== typeof PV ? tV._pos[2] : PV, "number" !== typeof VV ? tV._pos : (tV._pos = [VV, XV, PV], "undefined" !== typeof tV.ctx.listener.positionX ? (tV.ctx.listener.positionX.setTargetAtTime(tV._pos[0], Howler.ctx.currentTime, .1), tV.ctx.listener.positionY.setTargetAtTime(tV._pos[1], Howler.ctx.currentTime, .1), tV.ctx.listener.positionZ.setTargetAtTime(tV._pos[2], Howler.ctx.currentTime, .1)) : tV.ctx.listener.setPosition(tV._pos[0], tV._pos[1], tV._pos[2]), tV)) : tV
      }, HowlerGlobal.prototype.orientation = function(VV, XV, PV, tV, pV, fV) {
        var IV = this;
        if (!IV.ctx || !IV.ctx.listener) return IV;
        var SV = IV._orientation;
        return XV = "number" !== typeof XV ? SV[1] : XV, PV = "number" !== typeof PV ? SV[2] : PV, tV = "number" !== typeof tV ? SV[3] : tV, pV = "number" !== typeof pV ? SV[4] : pV, fV = "number" !== typeof fV ? SV[5] : fV, "number" !== typeof VV ? SV : (IV._orientation = [VV, XV, PV, tV, pV, fV], "undefined" !== typeof IV.ctx.listener.forwardX ? (IV.ctx.listener.forwardX.setTargetAtTime(VV, Howler.ctx.currentTime, .1), IV.ctx.listener.forwardY.setTargetAtTime(XV, Howler.ctx.currentTime, .1), IV.ctx.listener.forwardZ.setTargetAtTime(PV, Howler.ctx.currentTime, .1), IV.ctx.listener.upX.setTargetAtTime(tV, Howler.ctx.currentTime, .1), IV.ctx.listener.upY.setTargetAtTime(pV, Howler.ctx.currentTime, .1), IV.ctx.listener.upZ.setTargetAtTime(fV, Howler.ctx.currentTime, .1)) : IV.ctx.listener.setOrientation(VV, XV, PV, tV, pV, fV), IV)
      }, Howl.prototype.init = (VV = Howl.prototype.init, function(XV) {
        var PV = this;
        return PV._orientation = XV.orientation || [1, 0, 0], PV._stereo = XV.stereo || null, PV._pos = XV.pos || null, PV._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof XV.coneInnerAngle ? XV.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof XV.coneOuterAngle ? XV.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof XV.coneOuterGain ? XV.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof XV.distanceModel ? XV.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof XV.maxDistance ? XV.maxDistance : 1e4,
          panningModel: "undefined" !== typeof XV.panningModel ? XV.panningModel : "HRTF",
          refDistance: "undefined" !== typeof XV.refDistance ? XV.refDistance : 1,
          rolloffFactor: "undefined" !== typeof XV.rolloffFactor ? XV.rolloffFactor : 1
        }, PV._onstereo = XV.onstereo ? [{
          Sc: XV.onstereo
        }] : [], PV._onpos = XV.onpos ? [{
          Sc: XV.onpos
        }] : [], PV._onorientation = XV.onorientation ? [{
          Sc: XV.onorientation
        }] : [], VV.call(this, XV)
      }), Howl.prototype.stereo = function(VV, PV) {
        var tV = this;
        if (!tV._webAudio) return tV;
        if ("loaded" !== tV._state) return tV._queue.push({
          event: "stereo",
          action: function() {
            tV.stereo(VV, PV)
          }
        }), tV;
        var pV = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof PV) {
          if ("number" !== typeof VV) return tV._stereo;
          tV._stereo = VV, tV._pos = [VV, 0, 0]
        }
        for (var fV = tV._getSoundIds(PV), IV = 0; IV < fV.length; IV++) {
          var SV = tV._soundById(fV[IV]);
          if (SV) {
            if ("number" !== typeof VV) return SV._stereo;
            SV._stereo = VV, SV._pos = [VV, 0, 0], SV._node && (SV._pannerAttr.panningModel = "equalpower", SV._panner && SV._panner.pan || XV(SV, pV), "spatial" === pV ? "undefined" !== typeof SV._panner.positionX ? (SV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime), SV._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), SV._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : SV._panner.setPosition(VV, 0, 0) : SV._panner.pan.setValueAtTime(VV, Howler.ctx.currentTime)), tV._emit("stereo", SV._id)
          }
        }
        return tV
      }, Howl.prototype.pos = function(VV, PV, tV, pV) {
        var fV = this;
        if (!fV._webAudio) return fV;
        if ("loaded" !== fV._state) return fV._queue.push({
          event: "pos",
          action: function() {
            fV.pos(VV, PV, tV, pV)
          }
        }), fV;
        if (PV = "number" !== typeof PV ? 0 : PV, tV = "number" !== typeof tV ? -.5 : tV, "undefined" === typeof pV) {
          if ("number" !== typeof VV) return fV._pos;
          fV._pos = [VV, PV, tV]
        }
        for (var IV = fV._getSoundIds(pV), SV = 0; SV < IV.length; SV++) {
          var gV = fV._soundById(IV[SV]);
          if (gV) {
            if ("number" !== typeof VV) return gV._pos;
            gV._pos = [VV, PV, tV], gV._node && (gV._panner && !gV._panner.pan || XV(gV, "spatial"), "undefined" !== typeof gV._panner.positionX ? (gV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime), gV._panner.positionY.setValueAtTime(PV, Howler.ctx.currentTime), gV._panner.positionZ.setValueAtTime(tV, Howler.ctx.currentTime)) : gV._panner.setPosition(VV, PV, tV)), fV._emit("pos", gV._id)
          }
        }
        return fV
      }, Howl.prototype.orientation = function(VV, PV, tV, pV) {
        var fV = this;
        if (!fV._webAudio) return fV;
        if ("loaded" !== fV._state) return fV._queue.push({
          event: "orientation",
          action: function() {
            fV.orientation(VV, PV, tV, pV)
          }
        }), fV;
        if (PV = "number" !== typeof PV ? fV._orientation[1] : PV, tV = "number" !== typeof tV ? fV._orientation[2] : tV, "undefined" === typeof pV) {
          if ("number" !== typeof VV) return fV._orientation;
          fV._orientation = [VV, PV, tV]
        }
        for (var IV = fV._getSoundIds(pV), SV = 0; SV < IV.length; SV++) {
          var gV = fV._soundById(IV[SV]);
          if (gV) {
            if ("number" !== typeof VV) return gV._orientation;
            gV._orientation = [VV, PV, tV], gV._node && (gV._panner || (gV._pos || (gV._pos = fV._pos || [0, 0, -.5]), XV(gV, "spatial")), "undefined" !== typeof gV._panner.orientationX ? (gV._panner.orientationX.setValueAtTime(VV, Howler.ctx.currentTime), gV._panner.orientationY.setValueAtTime(PV, Howler.ctx.currentTime), gV._panner.orientationZ.setValueAtTime(tV, Howler.ctx.currentTime)) : gV._panner.setOrientation(VV, PV, tV)), fV._emit("orientation", gV._id)
          }
        }
        return fV
      }, Howl.prototype.pannerAttr = function() {
        var VV, PV, tV, pV = this,
          fV = arguments;
        if (!pV._webAudio) return pV;
        if (0 === fV.length) return pV._pannerAttr;
        if (1 === fV.length) {
          if ("object" !== typeof fV[0]) return (tV = pV._soundById(parseInt(fV[0], 10))) ? tV._pannerAttr : pV._pannerAttr;
          VV = fV[0], "undefined" === typeof PV && (VV.pannerAttr || (VV.pannerAttr = {
            coneInnerAngle: VV.coneInnerAngle,
            coneOuterAngle: VV.coneOuterAngle,
            coneOuterGain: VV.coneOuterGain,
            distanceModel: VV.distanceModel,
            maxDistance: VV.maxDistance,
            refDistance: VV.refDistance,
            rolloffFactor: VV.rolloffFactor,
            panningModel: VV.panningModel
          }), pV._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof VV.pannerAttr.coneInnerAngle ? VV.pannerAttr.coneInnerAngle : pV._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof VV.pannerAttr.coneOuterAngle ? VV.pannerAttr.coneOuterAngle : pV._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof VV.pannerAttr.coneOuterGain ? VV.pannerAttr.coneOuterGain : pV._coneOuterGain,
            distanceModel: "undefined" !== typeof VV.pannerAttr.distanceModel ? VV.pannerAttr.distanceModel : pV._distanceModel,
            maxDistance: "undefined" !== typeof VV.pannerAttr.maxDistance ? VV.pannerAttr.maxDistance : pV._maxDistance,
            refDistance: "undefined" !== typeof VV.pannerAttr.refDistance ? VV.pannerAttr.refDistance : pV._refDistance,
            rolloffFactor: "undefined" !== typeof VV.pannerAttr.rolloffFactor ? VV.pannerAttr.rolloffFactor : pV._rolloffFactor,
            panningModel: "undefined" !== typeof VV.pannerAttr.panningModel ? VV.pannerAttr.panningModel : pV._panningModel
          })
        } else 2 === fV.length && (VV = fV[0], PV = parseInt(fV[1], 10));
        for (var IV = pV._getSoundIds(PV), SV = 0; SV < IV.length; SV++)
          if (tV = pV._soundById(IV[SV])) {
            var gV = tV._pannerAttr;
            gV = {
              coneInnerAngle: "undefined" !== typeof VV.coneInnerAngle ? VV.coneInnerAngle : gV.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof VV.coneOuterAngle ? VV.coneOuterAngle : gV.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof VV.coneOuterGain ? VV.coneOuterGain : gV.coneOuterGain,
              distanceModel: "undefined" !== typeof VV.distanceModel ? VV.distanceModel : gV.distanceModel,
              maxDistance: "undefined" !== typeof VV.maxDistance ? VV.maxDistance : gV.maxDistance,
              refDistance: "undefined" !== typeof VV.refDistance ? VV.refDistance : gV.refDistance,
              rolloffFactor: "undefined" !== typeof VV.rolloffFactor ? VV.rolloffFactor : gV.rolloffFactor,
              panningModel: "undefined" !== typeof VV.panningModel ? VV.panningModel : gV.panningModel
            };
            var jV = tV._panner;
            jV ? (jV.coneInnerAngle = gV.coneInnerAngle, jV.coneOuterAngle = gV.coneOuterAngle, jV.coneOuterGain = gV.coneOuterGain, jV.distanceModel = gV.distanceModel, jV.maxDistance = gV.maxDistance, jV.refDistance = gV.refDistance, jV.rolloffFactor = gV.rolloffFactor, jV.panningModel = gV.panningModel) : (tV._pos || (tV._pos = pV._pos || [0, 0, -.5]), XV(tV, "spatial"))
          } return pV
      }, Sound.prototype.init = function(VV) {
        return function() {
          var XV = this,
            PV = XV._parent;
          XV._orientation = PV._orientation, XV._stereo = PV._stereo, XV._pos = PV._pos, XV._pannerAttr = PV._pannerAttr, VV.call(this), XV._stereo ? PV.stereo(XV._stereo) : XV._pos && PV.pos(XV._pos[0], XV._pos[1], XV._pos[2], XV._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(VV) {
        return function() {
          var XV = this,
            PV = XV._parent;
          return XV._orientation = PV._orientation, XV._stereo = PV._stereo, XV._pos = PV._pos, XV._pannerAttr = PV._pannerAttr, XV._stereo ? PV.stereo(XV._stereo) : XV._pos ? PV.pos(XV._pos[0], XV._pos[1], XV._pos[2], XV._id) : XV._panner && (XV._panner.disconnect(0), XV._panner = void 0, PV._refreshBuffer(XV)), VV.call(this)
        }
      }(Sound.prototype.reset);
      var XV = function(VV, XV) {
        "spatial" === (XV = XV || "spatial") ? (VV._panner = Howler.ctx.createPanner(), VV._panner.coneInnerAngle = VV._pannerAttr.coneInnerAngle, VV._panner.coneOuterAngle = VV._pannerAttr.coneOuterAngle, VV._panner.coneOuterGain = VV._pannerAttr.coneOuterGain, VV._panner.distanceModel = VV._pannerAttr.distanceModel, VV._panner.maxDistance = VV._pannerAttr.maxDistance, VV._panner.refDistance = VV._pannerAttr.refDistance, VV._panner.rolloffFactor = VV._pannerAttr.rolloffFactor, VV._panner.panningModel = VV._pannerAttr.panningModel, "undefined" !== typeof VV._panner.positionX ? (VV._panner.positionX.setValueAtTime(VV._pos[0], Howler.ctx.currentTime), VV._panner.positionY.setValueAtTime(VV._pos[1], Howler.ctx.currentTime), VV._panner.positionZ.setValueAtTime(VV._pos[2], Howler.ctx.currentTime)) : VV._panner.setPosition(VV._pos[0], VV._pos[1], VV._pos[2]), "undefined" !== typeof VV._panner.orientationX ? (VV._panner.orientationX.setValueAtTime(VV._orientation[0], Howler.ctx.currentTime), VV._panner.orientationY.setValueAtTime(VV._orientation[1], Howler.ctx.currentTime), VV._panner.orientationZ.setValueAtTime(VV._orientation[2], Howler.ctx.currentTime)) : VV._panner.setOrientation(VV._orientation[0], VV._orientation[1], VV._orientation[2])) : (VV._panner = Howler.ctx.createStereoPanner(), VV._panner.pan.setValueAtTime(VV._stereo, Howler.ctx.currentTime)), VV._panner.connect(VV._node), VV.Kc || VV._parent.pause(VV._id, !0).play(VV._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);