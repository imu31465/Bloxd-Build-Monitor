/*! For license information please see 31brog.119.30a1cae3.chunk.js.LICENSE.txt */
export const id = 119;
export const ids = [119];
export const modules = {
  6143: (rr, Lr, tr) => {
    var pr;
    ! function() {
      var sr = function() {
        this.init()
      };
      sr.prototype = {
        init: function() {
          var rr = this || Kr;
          return rr._counter = 1e3, rr._html5AudioPool = [], rr.html5PoolSize = 10, rr._codecs = {}, rr._howls = [], rr._muted = !1, rr._volume = 1, rr._canPlayEvent = "canplaythrough", rr._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, rr.masterGain = null, rr.noAudio = !1, rr.usingWebAudio = !0, rr.autoSuspend = !0, rr.ctx = null, rr.autoUnlock = !0, rr._setup(), rr
        },
        volume: function(rr) {
          var Lr = this || Kr;
          if (rr = parseFloat(rr), Lr.ctx || qr(), "undefined" !== typeof rr && rr >= 0 && rr <= 1) {
            if (Lr._volume = rr, Lr._muted) return Lr;
            Lr.usingWebAudio && Lr.masterGain.gain.setValueAtTime(rr, Kr.ctx.currentTime);
            for (var tr = 0; tr < Lr._howls.length; tr++)
              if (!Lr._howls[tr]._webAudio)
                for (var pr = Lr._howls[tr]._getSoundIds(), sr = 0; sr < pr.length; sr++) {
                  var Cr = Lr._howls[tr]._soundById(pr[sr]);
                  Cr && Cr._node && (Cr._node.volume = Cr._volume * rr)
                }
            return Lr
          }
          return Lr._volume
        },
        mute: function(rr) {
          var Lr = this || Kr;
          Lr.ctx || qr(), Lr._muted = rr, Lr.usingWebAudio && Lr.masterGain.gain.setValueAtTime(rr ? 0 : Lr._volume, Kr.ctx.currentTime);
          for (var tr = 0; tr < Lr._howls.length; tr++)
            if (!Lr._howls[tr]._webAudio)
              for (var pr = Lr._howls[tr]._getSoundIds(), sr = 0; sr < pr.length; sr++) {
                var Cr = Lr._howls[tr]._soundById(pr[sr]);
                Cr && Cr._node && (Cr._node.muted = !!rr || Cr._muted)
              }
          return Lr
        },
        stop: function() {
          for (var rr = this || Kr, Lr = 0; Lr < rr._howls.length; Lr++) rr._howls[Lr].stop();
          return rr
        },
        unload: function() {
          for (var rr = this || Kr, Lr = rr._howls.length - 1; Lr >= 0; Lr--) rr._howls[Lr].unload();
          return rr.usingWebAudio && rr.ctx && "undefined" !== typeof rr.ctx.close && (rr.ctx.close(), rr.ctx = null, qr()), rr
        },
        codecs: function(rr) {
          return (this || Kr)._codecs[rr.replace(/^x-/, "")]
        },
        _setup: function() {
          var rr = this || Kr;
          if (rr.state = rr.ctx && rr.ctx.state || "suspended", rr._autoSuspend(), !rr.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (rr._canPlayEvent = "canplay")
            } catch (Lr) {
              rr.noAudio = !0
            } else rr.noAudio = !0;
          try {
            (new Audio).muted && (rr.noAudio = !0)
          } catch (Lr) {}
          return rr.noAudio || rr._setupCodecs(), rr
        },
        _setupCodecs: function() {
          var rr = this || Kr,
            Lr = null;
          try {
            Lr = "undefined" !== typeof Audio ? new Audio : null
          } catch (Rr) {
            return rr
          }
          if (!Lr || "function" !== typeof Lr.canPlayType) return rr;
          var tr = Lr.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            pr = rr._navigator ? rr._navigator.userAgent : "",
            sr = pr.match(/OPR\/([0-6].)/g),
            Cr = sr && parseInt(sr[0].split("/")[1], 10) < 33,
            br = -1 !== pr.indexOf("Safari") && -1 === pr.indexOf("Chrome"),
            kr = pr.match(/Version\/(.*?) /),
            Sr = br && kr && parseInt(kr[1], 10) < 15;
          return rr._codecs = {
            mp3: !(Cr || !tr && !Lr.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!tr,
            opus: !!Lr.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Lr.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Lr.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Lr.canPlayType('audio/wav; codecs="1"') || Lr.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Lr.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Lr.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Lr.canPlayType("audio/x-m4a;") || Lr.canPlayType("audio/m4a;") || Lr.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Lr.canPlayType("audio/x-m4b;") || Lr.canPlayType("audio/m4b;") || Lr.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Lr.canPlayType("audio/x-mp4;") || Lr.canPlayType("audio/mp4;") || Lr.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Sr || !Lr.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Sr || !Lr.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Lr.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Lr.canPlayType("audio/x-flac;") || Lr.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, rr
        },
        _unlockAudio: function() {
          var rr = this || Kr;
          if (!rr._audioUnlocked && rr.ctx) {
            rr._audioUnlocked = !1, rr.autoUnlock = !1, rr._mobileUnloaded || 44100 === rr.ctx.sampleRate || (rr._mobileUnloaded = !0, rr.unload()), rr._scratchBuffer = rr.ctx.createBuffer(1, 1, 22050);
            var Lr = function(tr) {
              for (; rr._html5AudioPool.length < rr.html5PoolSize;) try {
                var pr = new Audio;
                pr._unlocked = !0, rr._releaseHtml5Audio(pr)
              } catch (tr) {
                rr.noAudio = !0;
                break
              }
              for (var sr = 0; sr < rr._howls.length; sr++)
                if (!rr._howls[sr]._webAudio)
                  for (var Kr = rr._howls[sr]._getSoundIds(), Cr = 0; Cr < Kr.length; Cr++) {
                    var br = rr._howls[sr]._soundById(Kr[Cr]);
                    br && br._node && !br._node._unlocked && (br._node._unlocked = !0, br._node.load())
                  }
              rr._autoResume();
              var kr = rr.ctx.createBufferSource();
              kr.buffer = rr._scratchBuffer, kr.connect(rr.ctx.destination), "undefined" === typeof kr.start ? kr.noteOn(0) : kr.start(0), "function" === typeof rr.ctx.resume && rr.ctx.resume(), kr.onended = function() {
                kr.disconnect(0), rr._audioUnlocked = !0, document.removeEventListener("touchstart", Lr, !0), document.removeEventListener("touchend", Lr, !0), document.removeEventListener("click", Lr, !0), document.removeEventListener("keydown", Lr, !0);
                for (var tr = 0; tr < rr._howls.length; tr++) rr._howls[tr]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Lr, !0), document.addEventListener("touchend", Lr, !0), document.addEventListener("click", Lr, !0), document.addEventListener("keydown", Lr, !0), rr
          }
        },
        _obtainHtml5Audio: function() {
          var rr = this || Kr;
          if (rr._html5AudioPool.length) return rr._html5AudioPool.pop();
          var Lr = (new Audio).play();
          return Lr && "undefined" !== typeof Promise && (Lr instanceof Promise || "function" === typeof Lr.then) && Lr.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(rr) {
          var Lr = this || Kr;
          return rr._unlocked && Lr._html5AudioPool.push(rr), Lr
        },
        _autoSuspend: function() {
          var rr = this;
          if (rr.autoSuspend && rr.ctx && "undefined" !== typeof rr.ctx.suspend && Kr.usingWebAudio) {
            for (var Lr = 0; Lr < rr._howls.length; Lr++)
              if (rr._howls[Lr]._webAudio)
                for (var tr = 0; tr < rr._howls[Lr]._sounds.length; tr++)
                  if (!rr._howls[Lr]._sounds[tr].oN) return rr;
            return rr._suspendTimer && clearTimeout(rr._suspendTimer), rr._suspendTimer = setTimeout((function() {
              if (rr.autoSuspend) {
                rr._suspendTimer = null, rr.state = "suspending";
                var Lr = function() {
                  rr.state = "suspended", rr._resumeAfterSuspend && (delete rr._resumeAfterSuspend, rr._autoResume())
                };
                rr.ctx.suspend().then(Lr, Lr)
              }
            }), 3e4), rr
          }
        },
        _autoResume: function() {
          var rr = this;
          if (rr.ctx && "undefined" !== typeof rr.ctx.resume && Kr.usingWebAudio) return "running" === rr.state && "interrupted" !== rr.ctx.state && rr._suspendTimer ? (clearTimeout(rr._suspendTimer), rr._suspendTimer = null) : "suspended" === rr.state || "running" === rr.state && "interrupted" === rr.ctx.state ? (rr.ctx.resume().then((function() {
            rr.state = "running";
            for (var Lr = 0; Lr < rr._howls.length; Lr++) rr._howls[Lr]._emit("resume")
          })), rr._suspendTimer && (clearTimeout(rr._suspendTimer), rr._suspendTimer = null)) : "suspending" === rr.state && (rr._resumeAfterSuspend = !0), rr
        }
      };
      var Kr = new sr,
        Cr = function(rr) {
          rr.src && 0 !== rr.src.length ? this.init(rr) : console.error("An array of source files must be passed with any new Howl.")
        };
      Cr.prototype = {
        init: function(rr) {
          var Lr = this;
          return Kr.ctx || qr(), Lr._autoplay = rr.autoplay || !1, Lr._format = "string" !== typeof rr.format ? rr.format : [rr.format], Lr._html5 = rr.html5 || !1, Lr._muted = rr.mute || !1, Lr._loop = rr.loop || !1, Lr._pool = rr.pool || 5, Lr._preload = "boolean" !== typeof rr.preload && "metadata" !== rr.preload || rr.preload, Lr._rate = rr.rate || 1, Lr._sprite = rr.sprite || {}, Lr._src = "string" !== typeof rr.src ? rr.src : [rr.src], Lr._volume = void 0 !== rr.volume ? rr.volume : 1, Lr._xhr = {
            method: rr.xhr && rr.xhr.method ? rr.xhr.method : "GET",
            headers: rr.xhr && rr.xhr.headers ? rr.xhr.headers : null,
            withCredentials: !(!rr.xhr || !rr.xhr.withCredentials) && rr.xhr.withCredentials
          }, Lr._duration = 0, Lr._state = "unloaded", Lr._sounds = [], Lr._endTimers = {}, Lr._queue = [], Lr._playLock = !1, Lr._onend = rr.onend ? [{
            xN: rr.onend
          }] : [], Lr._onfade = rr.onfade ? [{
            xN: rr.onfade
          }] : [], Lr._onload = rr.onload ? [{
            xN: rr.onload
          }] : [], Lr._onloaderror = rr.onloaderror ? [{
            xN: rr.onloaderror
          }] : [], Lr._onplayerror = rr.onplayerror ? [{
            xN: rr.onplayerror
          }] : [], Lr._onpause = rr.onpause ? [{
            xN: rr.onpause
          }] : [], Lr._onplay = rr.onplay ? [{
            xN: rr.onplay
          }] : [], Lr._onstop = rr.onstop ? [{
            xN: rr.onstop
          }] : [], Lr._onmute = rr.onmute ? [{
            xN: rr.onmute
          }] : [], Lr._onvolume = rr.onvolume ? [{
            xN: rr.onvolume
          }] : [], Lr._onrate = rr.onrate ? [{
            xN: rr.onrate
          }] : [], Lr._onseek = rr.onseek ? [{
            xN: rr.onseek
          }] : [], Lr._onunlock = rr.onunlock ? [{
            xN: rr.onunlock
          }] : [], Lr._onresume = [], Lr._webAudio = Kr.usingWebAudio && !Lr._html5, "undefined" !== typeof Kr.ctx && Kr.ctx && Kr.autoUnlock && Kr._unlockAudio(), Kr._howls.push(Lr), Lr._autoplay && Lr._queue.push({
            event: "play",
            action: function() {
              Lr.play()
            }
          }), Lr._preload && "none" !== Lr._preload && Lr.load(), Lr
        },
        load: function() {
          var rr = this,
            Lr = null;
          if (Kr.noAudio) rr._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof rr._src && (rr._src = [rr._src]);
            for (var tr = 0; tr < rr._src.length; tr++) {
              var pr, sr;
              if (rr._format && rr._format[tr]) pr = rr._format[tr];
              else {
                if ("string" !== typeof(sr = rr._src[tr])) {
                  rr._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(pr = /^data:audio\/([^;,]+);/i.exec(sr)) || (pr = /\.([^.]+)$/.exec(sr.split("?", 1)[0])), pr && (pr = pr[1].toLowerCase())
              }
              if (pr || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), pr && Kr.codecs(pr)) {
                Lr = rr._src[tr];
                break
              }
            }
            if (Lr) return rr._src = Lr, rr._state = "loading", "https:" === window.location.protocol && "http:" === Lr.slice(0, 5) && (rr._html5 = !0, rr._webAudio = !1), new br(rr), rr._webAudio && Sr(rr), rr;
            rr._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(rr, Lr) {
          var tr = this,
            pr = null;
          if ("number" === typeof rr) pr = rr, rr = null;
          else {
            if ("string" === typeof rr && "loaded" === tr._state && !tr._sprite[rr]) return null;
            if ("undefined" === typeof rr && (rr = "__default", !tr._playLock)) {
              for (var sr = 0, Cr = 0; Cr < tr._sounds.length; Cr++) tr._sounds[Cr].oN && !tr._sounds[Cr]._ended && (sr++, pr = tr._sounds[Cr]._id);
              1 === sr ? rr = null : pr = null
            }
          }
          var br = pr ? tr._soundById(pr) : tr._inactiveSound();
          if (!br) return null;
          if (pr && !rr && (rr = br._sprite || "__default"), "loaded" !== tr._state) {
            br._sprite = rr, br._ended = !1;
            var kr = br._id;
            return tr._queue.push({
              event: "play",
              action: function() {
                tr.play(kr)
              }
            }), kr
          }
          if (pr && !br.oN) return Lr || tr._loadQueue("play"), br._id;
          tr._webAudio && Kr._autoResume();
          var Sr = Math.max(0, br._seek > 0 ? br._seek : tr._sprite[rr][0] / 1e3),
            Rr = Math.max(0, (tr._sprite[rr][0] + tr._sprite[rr][1]) / 1e3 - Sr),
            Nr = 1e3 * Rr / Math.abs(br._rate),
            yr = tr._sprite[rr][0] / 1e3,
            qr = (tr._sprite[rr][0] + tr._sprite[rr][1]) / 1e3;
          br._sprite = rr, br._ended = !1;
          var Br = function() {
            br.oN = !1, br._seek = Sr, br._start = yr, br._stop = qr, br._loop = !(!br._loop && !tr._sprite[rr][2])
          };
          if (!(Sr >= qr)) {
            var ar = br._node;
            if (tr._webAudio) {
              var er = function() {
                tr._playLock = !1, Br(), tr._refreshBuffer(br);
                var rr = br._muted || tr._muted ? 0 : br._volume;
                ar.gain.setValueAtTime(rr, Kr.ctx.currentTime), br._playStart = Kr.ctx.currentTime, "undefined" === typeof ar.bufferSource.start ? br._loop ? ar.bufferSource.noteGrainOn(0, Sr, 86400) : ar.bufferSource.noteGrainOn(0, Sr, Rr) : br._loop ? ar.bufferSource.start(0, Sr, 86400) : ar.bufferSource.start(0, Sr, Rr), Nr !== 1 / 0 && (tr._endTimers[br._id] = setTimeout(tr._ended.bind(tr, br), Nr)), Lr || setTimeout((function() {
                  tr._emit("play", br._id), tr._loadQueue()
                }), 0)
              };
              "running" === Kr.state && "interrupted" !== Kr.ctx.state ? er() : (tr._playLock = !0, tr.once("resume", er), tr._clearTimer(br._id))
            } else {
              var Zr = function() {
                ar.currentTime = Sr, ar.muted = br._muted || tr._muted || Kr._muted || ar.muted, ar.volume = br._volume * Kr.volume(), ar.playbackRate = br._rate;
                try {
                  var pr = ar.play();
                  if (pr && "undefined" !== typeof Promise && (pr instanceof Promise || "function" === typeof pr.then) ? (tr._playLock = !0, Br(), pr.then((function() {
                      tr._playLock = !1, ar._unlocked = !0, Lr ? tr._loadQueue() : tr._emit("play", br._id)
                    })).catch((function() {
                      tr._playLock = !1, tr._emit("playerror", br._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), br._ended = !0, br.oN = !0
                    }))) : Lr || (tr._playLock = !1, Br(), tr._emit("play", br._id)), ar.playbackRate = br._rate, ar.paused) return void tr._emit("playerror", br._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== rr || br._loop ? tr._endTimers[br._id] = setTimeout(tr._ended.bind(tr, br), Nr) : (tr._endTimers[br._id] = function() {
                    tr._ended(br), ar.removeEventListener("ended", tr._endTimers[br._id], !1)
                  }, ar.addEventListener("ended", tr._endTimers[br._id], !1))
                } catch (sr) {
                  tr._emit("playerror", br._id, sr)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === ar.src && (ar.src = tr._src, ar.load());
              var vr = window && window.ejecta || !ar.readyState && Kr._navigator.isCocoonJS;
              if (ar.readyState >= 3 || vr) Zr();
              else {
                tr._playLock = !0, tr._state = "loading";
                var wr = function() {
                  tr._state = "loaded", Zr(), ar.removeEventListener(Kr._canPlayEvent, wr, !1)
                };
                ar.addEventListener(Kr._canPlayEvent, wr, !1), tr._clearTimer(br._id)
              }
            }
            return br._id
          }
          tr._ended(br)
        },
        pause: function(rr) {
          var Lr = this;
          if ("loaded" !== Lr._state || Lr._playLock) return Lr._queue.push({
            event: "pause",
            action: function() {
              Lr.pause(rr)
            }
          }), Lr;
          for (var tr = Lr._getSoundIds(rr), pr = 0; pr < tr.length; pr++) {
            Lr._clearTimer(tr[pr]);
            var sr = Lr._soundById(tr[pr]);
            if (sr && !sr.oN && (sr._seek = Lr.seek(tr[pr]), sr._rateSeek = 0, sr.oN = !0, Lr._stopFade(tr[pr]), sr._node))
              if (Lr._webAudio) {
                if (!sr._node.bufferSource) continue;
                "undefined" === typeof sr._node.bufferSource.stop ? sr._node.bufferSource.noteOff(0) : sr._node.bufferSource.stop(0), Lr._cleanBuffer(sr._node)
              } else isNaN(sr._node.duration) && sr._node.duration !== 1 / 0 || sr._node.pause();
            arguments[1] || Lr._emit("pause", sr ? sr._id : null)
          }
          return Lr
        },
        stop: function(rr, Lr) {
          var tr = this;
          if ("loaded" !== tr._state || tr._playLock) return tr._queue.push({
            event: "stop",
            action: function() {
              tr.stop(rr)
            }
          }), tr;
          for (var pr = tr._getSoundIds(rr), sr = 0; sr < pr.length; sr++) {
            tr._clearTimer(pr[sr]);
            var Kr = tr._soundById(pr[sr]);
            Kr && (Kr._seek = Kr._start || 0, Kr._rateSeek = 0, Kr.oN = !0, Kr._ended = !0, tr._stopFade(pr[sr]), Kr._node && (tr._webAudio ? Kr._node.bufferSource && ("undefined" === typeof Kr._node.bufferSource.stop ? Kr._node.bufferSource.noteOff(0) : Kr._node.bufferSource.stop(0), tr._cleanBuffer(Kr._node)) : isNaN(Kr._node.duration) && Kr._node.duration !== 1 / 0 || (Kr._node.currentTime = Kr._start || 0, Kr._node.pause(), Kr._node.duration === 1 / 0 && tr._clearSound(Kr._node))), Lr || tr._emit("stop", Kr._id))
          }
          return tr
        },
        mute: function(rr, Lr) {
          var tr = this;
          if ("loaded" !== tr._state || tr._playLock) return tr._queue.push({
            event: "mute",
            action: function() {
              tr.mute(rr, Lr)
            }
          }), tr;
          if ("undefined" === typeof Lr) {
            if ("boolean" !== typeof rr) return tr._muted;
            tr._muted = rr
          }
          for (var pr = tr._getSoundIds(Lr), sr = 0; sr < pr.length; sr++) {
            var Cr = tr._soundById(pr[sr]);
            Cr && (Cr._muted = rr, Cr._interval && tr._stopFade(Cr._id), tr._webAudio && Cr._node ? Cr._node.gain.setValueAtTime(rr ? 0 : Cr._volume, Kr.ctx.currentTime) : Cr._node && (Cr._node.muted = !!Kr._muted || rr), tr._emit("mute", Cr._id))
          }
          return tr
        },
        volume: function() {
          var rr, Lr, tr, pr = this,
            sr = arguments;
          if (0 === sr.length) return pr._volume;
          if (1 === sr.length || 2 === sr.length && "undefined" === typeof sr[1] ? pr._getSoundIds().indexOf(sr[0]) >= 0 ? Lr = parseInt(sr[0], 10) : rr = parseFloat(sr[0]) : sr.length >= 2 && (rr = parseFloat(sr[0]), Lr = parseInt(sr[1], 10)), !("undefined" !== typeof rr && rr >= 0 && rr <= 1)) return (tr = Lr ? pr._soundById(Lr) : pr._sounds[0]) ? tr._volume : 0;
          if ("loaded" !== pr._state || pr._playLock) return pr._queue.push({
            event: "volume",
            action: function() {
              pr.volume.apply(pr, sr)
            }
          }), pr;
          "undefined" === typeof Lr && (pr._volume = rr), Lr = pr._getSoundIds(Lr);
          for (var Cr = 0; Cr < Lr.length; Cr++)(tr = pr._soundById(Lr[Cr])) && (tr._volume = rr, sr[2] || pr._stopFade(Lr[Cr]), pr._webAudio && tr._node && !tr._muted ? tr._node.gain.setValueAtTime(rr, Kr.ctx.currentTime) : tr._node && !tr._muted && (tr._node.volume = rr * Kr.volume()), pr._emit("volume", tr._id));
          return pr
        },
        fade: function(rr, Lr, tr, pr) {
          var sr = this;
          if ("loaded" !== sr._state || sr._playLock) return sr._queue.push({
            event: "fade",
            action: function() {
              sr.fade(rr, Lr, tr, pr)
            }
          }), sr;
          rr = Math.min(Math.max(0, parseFloat(rr)), 1), Lr = Math.min(Math.max(0, parseFloat(Lr)), 1), tr = parseFloat(tr), sr.volume(rr, pr);
          for (var Cr = sr._getSoundIds(pr), br = 0; br < Cr.length; br++) {
            var kr = sr._soundById(Cr[br]);
            if (kr) {
              if (pr || sr._stopFade(Cr[br]), sr._webAudio && !kr._muted) {
                var Sr = Kr.ctx.currentTime,
                  Rr = Sr + tr / 1e3;
                kr._volume = rr, kr._node.gain.setValueAtTime(rr, Sr), kr._node.gain.linearRampToValueAtTime(Lr, Rr)
              }
              sr._startFadeInterval(kr, rr, Lr, tr, Cr[br], "undefined" === typeof pr)
            }
          }
          return sr
        },
        _startFadeInterval: function(rr, Lr, tr, pr, sr, Kr) {
          var Cr = this,
            br = Lr,
            kr = tr - Lr,
            Sr = Math.abs(kr / .01),
            Rr = Math.max(4, Sr > 0 ? pr / Sr : pr),
            Nr = Date.now();
          rr._fadeTo = tr, rr._interval = setInterval((function() {
            var sr = (Date.now() - Nr) / pr;
            Nr = Date.now(), br += kr * sr, br = Math.round(100 * br) / 100, br = kr < 0 ? Math.max(tr, br) : Math.min(tr, br), Cr._webAudio ? rr._volume = br : Cr.volume(br, rr._id, !0), Kr && (Cr._volume = br), (tr < Lr && br <= tr || tr > Lr && br >= tr) && (clearInterval(rr._interval), rr._interval = null, rr._fadeTo = null, Cr.volume(tr, rr._id), Cr._emit("fade", rr._id))
          }), Rr)
        },
        _stopFade: function(rr) {
          var Lr = this,
            tr = Lr._soundById(rr);
          return tr && tr._interval && (Lr._webAudio && tr._node.gain.cancelScheduledValues(Kr.ctx.currentTime), clearInterval(tr._interval), tr._interval = null, Lr.volume(tr._fadeTo, rr), tr._fadeTo = null, Lr._emit("fade", rr)), Lr
        },
        loop: function() {
          var rr, Lr, tr, pr = this,
            sr = arguments;
          if (0 === sr.length) return pr._loop;
          if (1 === sr.length) {
            if ("boolean" !== typeof sr[0]) return !!(tr = pr._soundById(parseInt(sr[0], 10))) && tr._loop;
            rr = sr[0], pr._loop = rr
          } else 2 === sr.length && (rr = sr[0], Lr = parseInt(sr[1], 10));
          for (var Kr = pr._getSoundIds(Lr), Cr = 0; Cr < Kr.length; Cr++)(tr = pr._soundById(Kr[Cr])) && (tr._loop = rr, pr._webAudio && tr._node && tr._node.bufferSource && (tr._node.bufferSource.loop = rr, rr && (tr._node.bufferSource.loopStart = tr._start || 0, tr._node.bufferSource.loopEnd = tr._stop, pr.playing(Kr[Cr]) && (pr.pause(Kr[Cr], !0), pr.play(Kr[Cr], !0)))));
          return pr
        },
        rate: function() {
          var rr, Lr, tr, pr = this,
            sr = arguments;
          if (0 === sr.length) Lr = pr._sounds[0]._id;
          else if (1 === sr.length) {
            pr._getSoundIds().indexOf(sr[0]) >= 0 ? Lr = parseInt(sr[0], 10) : rr = parseFloat(sr[0])
          } else 2 === sr.length && (rr = parseFloat(sr[0]), Lr = parseInt(sr[1], 10));
          if ("number" !== typeof rr) return (tr = pr._soundById(Lr)) ? tr._rate : pr._rate;
          if ("loaded" !== pr._state || pr._playLock) return pr._queue.push({
            event: "rate",
            action: function() {
              pr.rate.apply(pr, sr)
            }
          }), pr;
          "undefined" === typeof Lr && (pr._rate = rr), Lr = pr._getSoundIds(Lr);
          for (var Cr = 0; Cr < Lr.length; Cr++)
            if (tr = pr._soundById(Lr[Cr])) {
              pr.playing(Lr[Cr]) && (tr._rateSeek = pr.seek(Lr[Cr]), tr._playStart = pr._webAudio ? Kr.ctx.currentTime : tr._playStart), tr._rate = rr, pr._webAudio && tr._node && tr._node.bufferSource ? tr._node.bufferSource.playbackRate.setValueAtTime(rr, Kr.ctx.currentTime) : tr._node && (tr._node.playbackRate = rr);
              var br = pr.seek(Lr[Cr]),
                kr = 1e3 * ((pr._sprite[tr._sprite][0] + pr._sprite[tr._sprite][1]) / 1e3 - br) / Math.abs(tr._rate);
              !pr._endTimers[Lr[Cr]] && tr.oN || (pr._clearTimer(Lr[Cr]), pr._endTimers[Lr[Cr]] = setTimeout(pr._ended.bind(pr, tr), kr)), pr._emit("rate", tr._id)
            } return pr
        },
        seek: function() {
          var rr, Lr, tr = this,
            pr = arguments;
          if (0 === pr.length) tr._sounds.length && (Lr = tr._sounds[0]._id);
          else if (1 === pr.length) {
            tr._getSoundIds().indexOf(pr[0]) >= 0 ? Lr = parseInt(pr[0], 10) : tr._sounds.length && (Lr = tr._sounds[0]._id, rr = parseFloat(pr[0]))
          } else 2 === pr.length && (rr = parseFloat(pr[0]), Lr = parseInt(pr[1], 10));
          if ("undefined" === typeof Lr) return 0;
          if ("number" === typeof rr && ("loaded" !== tr._state || tr._playLock)) return tr._queue.push({
            event: "seek",
            action: function() {
              tr.seek.apply(tr, pr)
            }
          }), tr;
          var sr = tr._soundById(Lr);
          if (sr) {
            if (!("number" === typeof rr && rr >= 0)) {
              if (tr._webAudio) {
                var Cr = tr.playing(Lr) ? Kr.ctx.currentTime - sr._playStart : 0,
                  br = sr._rateSeek ? sr._rateSeek - sr._seek : 0;
                return sr._seek + (br + Cr * Math.abs(sr._rate))
              }
              return sr._node.currentTime
            }
            var kr = tr.playing(Lr);
            kr && tr.pause(Lr, !0), sr._seek = rr, sr._ended = !1, tr._clearTimer(Lr), tr._webAudio || !sr._node || isNaN(sr._node.duration) || (sr._node.currentTime = rr);
            var Sr = function() {
              kr && tr.play(Lr, !0), tr._emit("seek", Lr)
            };
            if (kr && !tr._webAudio) {
              var Rr = function() {
                tr._playLock ? setTimeout(Rr, 0) : Sr()
              };
              setTimeout(Rr, 0)
            } else Sr()
          }
          return tr
        },
        playing: function(rr) {
          var Lr = this;
          if ("number" === typeof rr) {
            var tr = Lr._soundById(rr);
            return !!tr && !tr.oN
          }
          for (var pr = 0; pr < Lr._sounds.length; pr++)
            if (!Lr._sounds[pr].oN) return !0;
          return !1
        },
        duration: function(rr) {
          var Lr = this,
            tr = Lr._duration,
            pr = Lr._soundById(rr);
          return pr && (tr = Lr._sprite[pr._sprite][1] / 1e3), tr
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var rr = this, Lr = rr._sounds, tr = 0; tr < Lr.length; tr++) Lr[tr].oN || rr.stop(Lr[tr]._id), rr._webAudio || (rr._clearSound(Lr[tr]._node), Lr[tr]._node.removeEventListener("error", Lr[tr]._errorFn, !1), Lr[tr]._node.removeEventListener(Kr._canPlayEvent, Lr[tr]._loadFn, !1), Lr[tr]._node.removeEventListener("ended", Lr[tr]._endFn, !1), Kr._releaseHtml5Audio(Lr[tr]._node)), delete Lr[tr]._node, rr._clearTimer(Lr[tr]._id);
          var pr = Kr._howls.indexOf(rr);
          pr >= 0 && Kr._howls.splice(pr, 1);
          var sr = !0;
          for (tr = 0; tr < Kr._howls.length; tr++)
            if (Kr._howls[tr]._src === rr._src || rr._src.indexOf(Kr._howls[tr]._src) >= 0) {
              sr = !1;
              break
            } return kr && sr && delete kr[rr._src], Kr.noAudio = !1, rr._state = "unloaded", rr._sounds = [], rr = null, null
        },
        on: function(rr, Lr, tr, pr) {
          var sr = this["_on" + rr];
          return "function" === typeof Lr && sr.push(pr ? {
            id: tr,
            xN: Lr,
            once: pr
          } : {
            id: tr,
            xN: Lr
          }), this
        },
        off: function(rr, Lr, tr) {
          var pr = this,
            sr = pr["_on" + rr],
            Kr = 0;
          if ("number" === typeof Lr && (tr = Lr, Lr = null), Lr || tr)
            for (Kr = 0; Kr < sr.length; Kr++) {
              var Cr = tr === sr[Kr].id;
              if (Lr === sr[Kr].xN && Cr || !Lr && Cr) {
                sr.splice(Kr, 1);
                break
              }
            } else if (rr) pr["_on" + rr] = [];
            else {
              var br = Object.keys(pr);
              for (Kr = 0; Kr < br.length; Kr++) 0 === br[Kr].indexOf("_on") && Array.isArray(pr[br[Kr]]) && (pr[br[Kr]] = [])
            } return pr
        },
        once: function(rr, Lr, tr) {
          return this.on(rr, Lr, tr, 1), this
        },
        _emit: function(rr, Lr, tr) {
          for (var pr = this, sr = pr["_on" + rr], Kr = sr.length - 1; Kr >= 0; Kr--) sr[Kr].id && sr[Kr].id !== Lr && "load" !== rr || (setTimeout(function(rr) {
            rr.call(this, Lr, tr)
          }.bind(pr, sr[Kr].xN), 0), sr[Kr].once && pr.off(rr, sr[Kr].xN, sr[Kr].id));
          return pr._loadQueue(rr), pr
        },
        _loadQueue: function(rr) {
          var Lr = this;
          if (Lr._queue.length > 0) {
            var tr = Lr._queue[0];
            tr.event === rr && (Lr._queue.shift(), Lr._loadQueue()), rr || tr.action()
          }
          return Lr
        },
        _ended: function(rr) {
          var Lr = this,
            tr = rr._sprite;
          if (!Lr._webAudio && rr._node && !rr._node.paused && !rr._node.ended && rr._node.currentTime < rr._stop) return setTimeout(Lr._ended.bind(Lr, rr), 100), Lr;
          var pr = !(!rr._loop && !Lr._sprite[tr][2]);
          if (Lr._emit("end", rr._id), !Lr._webAudio && pr && Lr.stop(rr._id, !0).play(rr._id), Lr._webAudio && pr) {
            Lr._emit("play", rr._id), rr._seek = rr._start || 0, rr._rateSeek = 0, rr._playStart = Kr.ctx.currentTime;
            var sr = 1e3 * (rr._stop - rr._start) / Math.abs(rr._rate);
            Lr._endTimers[rr._id] = setTimeout(Lr._ended.bind(Lr, rr), sr)
          }
          return Lr._webAudio && !pr && (rr.oN = !0, rr._ended = !0, rr._seek = rr._start || 0, rr._rateSeek = 0, Lr._clearTimer(rr._id), Lr._cleanBuffer(rr._node), Kr._autoSuspend()), Lr._webAudio || pr || Lr.stop(rr._id, !0), Lr
        },
        _clearTimer: function(rr) {
          var Lr = this;
          if (Lr._endTimers[rr]) {
            if ("function" !== typeof Lr._endTimers[rr]) clearTimeout(Lr._endTimers[rr]);
            else {
              var tr = Lr._soundById(rr);
              tr && tr._node && tr._node.removeEventListener("ended", Lr._endTimers[rr], !1)
            }
            delete Lr._endTimers[rr]
          }
          return Lr
        },
        _soundById: function(rr) {
          for (var Lr = this, tr = 0; tr < Lr._sounds.length; tr++)
            if (rr === Lr._sounds[tr]._id) return Lr._sounds[tr];
          return null
        },
        _inactiveSound: function() {
          var rr = this;
          rr._drain();
          for (var Lr = 0; Lr < rr._sounds.length; Lr++)
            if (rr._sounds[Lr]._ended) return rr._sounds[Lr].reset();
          return new br(rr)
        },
        _drain: function() {
          var rr = this,
            Lr = rr._pool,
            tr = 0,
            pr = 0;
          if (!(rr._sounds.length < Lr)) {
            for (pr = 0; pr < rr._sounds.length; pr++) rr._sounds[pr]._ended && tr++;
            for (pr = rr._sounds.length - 1; pr >= 0; pr--) {
              if (tr <= Lr) return;
              rr._sounds[pr]._ended && (rr._webAudio && rr._sounds[pr]._node && rr._sounds[pr]._node.disconnect(0), rr._sounds.splice(pr, 1), tr--)
            }
          }
        },
        _getSoundIds: function(rr) {
          if ("undefined" === typeof rr) {
            for (var Lr = [], tr = 0; tr < this._sounds.length; tr++) Lr.push(this._sounds[tr]._id);
            return Lr
          }
          return [rr]
        },
        _refreshBuffer: function(rr) {
          return rr._node.bufferSource = Kr.ctx.createBufferSource(), rr._node.bufferSource.buffer = kr[this._src], rr._panner ? rr._node.bufferSource.connect(rr._panner) : rr._node.bufferSource.connect(rr._node), rr._node.bufferSource.loop = rr._loop, rr._loop && (rr._node.bufferSource.loopStart = rr._start || 0, rr._node.bufferSource.loopEnd = rr._stop || 0), rr._node.bufferSource.playbackRate.setValueAtTime(rr._rate, Kr.ctx.currentTime), this
        },
        _cleanBuffer: function(rr) {
          var Lr = Kr._navigator && Kr._navigator.vendor.indexOf("Apple") >= 0;
          if (Kr._scratchBuffer && rr.bufferSource && (rr.bufferSource.onended = null, rr.bufferSource.disconnect(0), Lr)) try {
            rr.bufferSource.buffer = Kr._scratchBuffer
          } catch (tr) {}
          return rr.bufferSource = null, this
        },
        _clearSound: function(rr) {
          /MSIE |Trident\//.test(Kr._navigator && Kr._navigator.userAgent) || (rr.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var br = function(rr) {
        this._parent = rr, this.init()
      };
      br.prototype = {
        init: function() {
          var rr = this,
            Lr = rr._parent;
          return rr._muted = Lr._muted, rr._loop = Lr._loop, rr._volume = Lr._volume, rr._rate = Lr._rate, rr._seek = 0, rr.oN = !0, rr._ended = !0, rr._sprite = "__default", rr._id = ++Kr._counter, Lr._sounds.push(rr), rr.create(), rr
        },
        create: function() {
          var rr = this,
            Lr = rr._parent,
            tr = Kr._muted || rr._muted || rr._parent._muted ? 0 : rr._volume;
          return Lr._webAudio ? (rr._node = "undefined" === typeof Kr.ctx.createGain ? Kr.ctx.createGainNode() : Kr.ctx.createGain(), rr._node.gain.setValueAtTime(tr, Kr.ctx.currentTime), rr._node.paused = !0, rr._node.connect(Kr.masterGain)) : Kr.noAudio || (rr._node = Kr._obtainHtml5Audio(), rr._errorFn = rr._errorListener.bind(rr), rr._node.addEventListener("error", rr._errorFn, !1), rr._loadFn = rr._loadListener.bind(rr), rr._node.addEventListener(Kr._canPlayEvent, rr._loadFn, !1), rr._endFn = rr._endListener.bind(rr), rr._node.addEventListener("ended", rr._endFn, !1), rr._node.src = Lr._src, rr._node.preload = !0 === Lr._preload ? "auto" : Lr._preload, rr._node.volume = tr * Kr.volume(), rr._node.load()), rr
        },
        reset: function() {
          var rr = this,
            Lr = rr._parent;
          return rr._muted = Lr._muted, rr._loop = Lr._loop, rr._volume = Lr._volume, rr._rate = Lr._rate, rr._seek = 0, rr._rateSeek = 0, rr.oN = !0, rr._ended = !0, rr._sprite = "__default", rr._id = ++Kr._counter, rr
        },
        _errorListener: function() {
          var rr = this;
          rr._parent._emit("loaderror", rr._id, rr._node.error ? rr._node.error.code : 0), rr._node.removeEventListener("error", rr._errorFn, !1)
        },
        _loadListener: function() {
          var rr = this,
            Lr = rr._parent;
          Lr._duration = Math.ceil(10 * rr._node.duration) / 10, 0 === Object.keys(Lr._sprite).length && (Lr._sprite = {
            __default: [0, 1e3 * Lr._duration]
          }), "loaded" !== Lr._state && (Lr._state = "loaded", Lr._emit("load"), Lr._loadQueue()), rr._node.removeEventListener(Kr._canPlayEvent, rr._loadFn, !1)
        },
        _endListener: function() {
          var rr = this,
            Lr = rr._parent;
          Lr._duration === 1 / 0 && (Lr._duration = Math.ceil(10 * rr._node.duration) / 10, Lr._sprite.__default[1] === 1 / 0 && (Lr._sprite.__default[1] = 1e3 * Lr._duration), Lr._ended(rr)), rr._node.removeEventListener("ended", rr._endFn, !1)
        }
      };
      var kr = {},
        Sr = function(rr) {
          var Lr = rr._src;
          if (kr[Lr]) return rr._duration = kr[Lr].duration, void yr(rr);
          if (/^data:[^;]+;base64,/.test(Lr)) {
            for (var tr = atob(Lr.split(",")[1]), pr = new Uint8Array(tr.length), sr = 0; sr < tr.length; ++sr) pr[sr] = tr.charCodeAt(sr);
            Nr(pr.buffer, rr)
          } else {
            var Kr = new XMLHttpRequest;
            Kr.open(rr._xhr.method, Lr, !0), Kr.withCredentials = rr._xhr.withCredentials, Kr.responseType = "arraybuffer", rr._xhr.headers && Object.keys(rr._xhr.headers).forEach((function(Lr) {
              Kr.setRequestHeader(Lr, rr._xhr.headers[Lr])
            })), Kr.onload = function() {
              var Lr = (Kr.status + "")[0];
              "0" === Lr || "2" === Lr || "3" === Lr ? Nr(Kr.response, rr) : rr._emit("loaderror", null, "Failed loading audio file with status: " + Kr.status + ".")
            }, Kr.onerror = function() {
              rr._webAudio && (rr._html5 = !0, rr._webAudio = !1, rr._sounds = [], delete kr[Lr], rr.load())
            }, Rr(Kr)
          }
        },
        Rr = function(rr) {
          try {
            rr.send()
          } catch (Lr) {
            rr.onerror()
          }
        },
        Nr = function(rr, Lr) {
          var tr = function() {
              Lr._emit("loaderror", null, "Decoding audio data failed.")
            },
            pr = function(rr) {
              rr && Lr._sounds.length > 0 ? (kr[Lr._src] = rr, yr(Lr, rr)) : tr()
            };
          "undefined" !== typeof Promise && 1 === Kr.ctx.decodeAudioData.length ? Kr.ctx.decodeAudioData(rr).then(pr).catch(tr) : Kr.ctx.decodeAudioData(rr, pr, tr)
        },
        yr = function(rr, Lr) {
          Lr && !rr._duration && (rr._duration = Lr.duration), 0 === Object.keys(rr._sprite).length && (rr._sprite = {
            __default: [0, 1e3 * rr._duration]
          }), "loaded" !== rr._state && (rr._state = "loaded", rr._emit("load"), rr._loadQueue())
        },
        qr = function() {
          if (Kr.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Kr.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Kr.ctx = new webkitAudioContext : Kr.usingWebAudio = !1
            } catch (sr) {
              Kr.usingWebAudio = !1
            }
            Kr.ctx || (Kr.usingWebAudio = !1);
            var rr = /iP(hone|od|ad)/.test(Kr._navigator && Kr._navigator.platform),
              Lr = Kr._navigator && Kr._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              tr = Lr ? parseInt(Lr[1], 10) : null;
            if (rr && tr && tr < 9) {
              var pr = /safari/.test(Kr._navigator && Kr._navigator.userAgent.toLowerCase());
              Kr._navigator && !pr && (Kr.usingWebAudio = !1)
            }
            Kr.usingWebAudio && (Kr.masterGain = "undefined" === typeof Kr.ctx.createGain ? Kr.ctx.createGainNode() : Kr.ctx.createGain(), Kr.masterGain.gain.setValueAtTime(Kr._muted ? 0 : Kr._volume, Kr.ctx.currentTime), Kr.masterGain.connect(Kr.ctx.destination)), Kr._setup()
          }
        };
      void 0 === (pr = function() {
        return {
          Howler: Kr,
          Howl: Cr
        }
      }.apply(Lr, [])) || (rr.exports = pr), Lr.Howler = Kr, Lr.Howl = Cr, "undefined" !== typeof tr.g ? (tr.g.HowlerGlobal = sr, tr.g.Howler = Kr, tr.g.Howl = Cr, tr.g.Sound = br) : "undefined" !== typeof window && (window.HowlerGlobal = sr, window.Howler = Kr, window.Howl = Cr, window.Sound = br)
    }(),
    function() {
      var rr;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(rr) {
        var Lr = this;
        if (!Lr.ctx || !Lr.ctx.listener) return Lr;
        for (var tr = Lr._howls.length - 1; tr >= 0; tr--) Lr._howls[tr].stereo(rr);
        return Lr
      }, HowlerGlobal.prototype.pos = function(rr, Lr, tr) {
        var pr = this;
        return pr.ctx && pr.ctx.listener ? (Lr = "number" !== typeof Lr ? pr._pos[1] : Lr, tr = "number" !== typeof tr ? pr._pos[2] : tr, "number" !== typeof rr ? pr._pos : (pr._pos = [rr, Lr, tr], "undefined" !== typeof pr.ctx.listener.positionX ? (pr.ctx.listener.positionX.setTargetAtTime(pr._pos[0], Howler.ctx.currentTime, .1), pr.ctx.listener.positionY.setTargetAtTime(pr._pos[1], Howler.ctx.currentTime, .1), pr.ctx.listener.positionZ.setTargetAtTime(pr._pos[2], Howler.ctx.currentTime, .1)) : pr.ctx.listener.setPosition(pr._pos[0], pr._pos[1], pr._pos[2]), pr)) : pr
      }, HowlerGlobal.prototype.orientation = function(rr, Lr, tr, pr, sr, Kr) {
        var Cr = this;
        if (!Cr.ctx || !Cr.ctx.listener) return Cr;
        var br = Cr._orientation;
        return Lr = "number" !== typeof Lr ? br[1] : Lr, tr = "number" !== typeof tr ? br[2] : tr, pr = "number" !== typeof pr ? br[3] : pr, sr = "number" !== typeof sr ? br[4] : sr, Kr = "number" !== typeof Kr ? br[5] : Kr, "number" !== typeof rr ? br : (Cr._orientation = [rr, Lr, tr, pr, sr, Kr], "undefined" !== typeof Cr.ctx.listener.forwardX ? (Cr.ctx.listener.forwardX.setTargetAtTime(rr, Howler.ctx.currentTime, .1), Cr.ctx.listener.forwardY.setTargetAtTime(Lr, Howler.ctx.currentTime, .1), Cr.ctx.listener.forwardZ.setTargetAtTime(tr, Howler.ctx.currentTime, .1), Cr.ctx.listener.upX.setTargetAtTime(pr, Howler.ctx.currentTime, .1), Cr.ctx.listener.upY.setTargetAtTime(sr, Howler.ctx.currentTime, .1), Cr.ctx.listener.upZ.setTargetAtTime(Kr, Howler.ctx.currentTime, .1)) : Cr.ctx.listener.setOrientation(rr, Lr, tr, pr, sr, Kr), Cr)
      }, Howl.prototype.init = (rr = Howl.prototype.init, function(Lr) {
        var tr = this;
        return tr._orientation = Lr.orientation || [1, 0, 0], tr._stereo = Lr.stereo || null, tr._pos = Lr.pos || null, tr._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Lr.coneInnerAngle ? Lr.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Lr.coneOuterAngle ? Lr.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Lr.coneOuterGain ? Lr.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Lr.distanceModel ? Lr.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Lr.maxDistance ? Lr.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Lr.panningModel ? Lr.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Lr.refDistance ? Lr.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Lr.rolloffFactor ? Lr.rolloffFactor : 1
        }, tr._onstereo = Lr.onstereo ? [{
          xN: Lr.onstereo
        }] : [], tr._onpos = Lr.onpos ? [{
          xN: Lr.onpos
        }] : [], tr._onorientation = Lr.onorientation ? [{
          xN: Lr.onorientation
        }] : [], rr.call(this, Lr)
      }), Howl.prototype.stereo = function(rr, tr) {
        var pr = this;
        if (!pr._webAudio) return pr;
        if ("loaded" !== pr._state) return pr._queue.push({
          event: "stereo",
          action: function() {
            pr.stereo(rr, tr)
          }
        }), pr;
        var sr = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof tr) {
          if ("number" !== typeof rr) return pr._stereo;
          pr._stereo = rr, pr._pos = [rr, 0, 0]
        }
        for (var Kr = pr._getSoundIds(tr), Cr = 0; Cr < Kr.length; Cr++) {
          var br = pr._soundById(Kr[Cr]);
          if (br) {
            if ("number" !== typeof rr) return br._stereo;
            br._stereo = rr, br._pos = [rr, 0, 0], br._node && (br._pannerAttr.panningModel = "equalpower", br._panner && br._panner.pan || Lr(br, sr), "spatial" === sr ? "undefined" !== typeof br._panner.positionX ? (br._panner.positionX.setValueAtTime(rr, Howler.ctx.currentTime), br._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), br._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : br._panner.setPosition(rr, 0, 0) : br._panner.pan.setValueAtTime(rr, Howler.ctx.currentTime)), pr._emit("stereo", br._id)
          }
        }
        return pr
      }, Howl.prototype.pos = function(rr, tr, pr, sr) {
        var Kr = this;
        if (!Kr._webAudio) return Kr;
        if ("loaded" !== Kr._state) return Kr._queue.push({
          event: "pos",
          action: function() {
            Kr.pos(rr, tr, pr, sr)
          }
        }), Kr;
        if (tr = "number" !== typeof tr ? 0 : tr, pr = "number" !== typeof pr ? -.5 : pr, "undefined" === typeof sr) {
          if ("number" !== typeof rr) return Kr._pos;
          Kr._pos = [rr, tr, pr]
        }
        for (var Cr = Kr._getSoundIds(sr), br = 0; br < Cr.length; br++) {
          var kr = Kr._soundById(Cr[br]);
          if (kr) {
            if ("number" !== typeof rr) return kr._pos;
            kr._pos = [rr, tr, pr], kr._node && (kr._panner && !kr._panner.pan || Lr(kr, "spatial"), "undefined" !== typeof kr._panner.positionX ? (kr._panner.positionX.setValueAtTime(rr, Howler.ctx.currentTime), kr._panner.positionY.setValueAtTime(tr, Howler.ctx.currentTime), kr._panner.positionZ.setValueAtTime(pr, Howler.ctx.currentTime)) : kr._panner.setPosition(rr, tr, pr)), Kr._emit("pos", kr._id)
          }
        }
        return Kr
      }, Howl.prototype.orientation = function(rr, tr, pr, sr) {
        var Kr = this;
        if (!Kr._webAudio) return Kr;
        if ("loaded" !== Kr._state) return Kr._queue.push({
          event: "orientation",
          action: function() {
            Kr.orientation(rr, tr, pr, sr)
          }
        }), Kr;
        if (tr = "number" !== typeof tr ? Kr._orientation[1] : tr, pr = "number" !== typeof pr ? Kr._orientation[2] : pr, "undefined" === typeof sr) {
          if ("number" !== typeof rr) return Kr._orientation;
          Kr._orientation = [rr, tr, pr]
        }
        for (var Cr = Kr._getSoundIds(sr), br = 0; br < Cr.length; br++) {
          var kr = Kr._soundById(Cr[br]);
          if (kr) {
            if ("number" !== typeof rr) return kr._orientation;
            kr._orientation = [rr, tr, pr], kr._node && (kr._panner || (kr._pos || (kr._pos = Kr._pos || [0, 0, -.5]), Lr(kr, "spatial")), "undefined" !== typeof kr._panner.orientationX ? (kr._panner.orientationX.setValueAtTime(rr, Howler.ctx.currentTime), kr._panner.orientationY.setValueAtTime(tr, Howler.ctx.currentTime), kr._panner.orientationZ.setValueAtTime(pr, Howler.ctx.currentTime)) : kr._panner.setOrientation(rr, tr, pr)), Kr._emit("orientation", kr._id)
          }
        }
        return Kr
      }, Howl.prototype.pannerAttr = function() {
        var rr, tr, pr, sr = this,
          Kr = arguments;
        if (!sr._webAudio) return sr;
        if (0 === Kr.length) return sr._pannerAttr;
        if (1 === Kr.length) {
          if ("object" !== typeof Kr[0]) return (pr = sr._soundById(parseInt(Kr[0], 10))) ? pr._pannerAttr : sr._pannerAttr;
          rr = Kr[0], "undefined" === typeof tr && (rr.pannerAttr || (rr.pannerAttr = {
            coneInnerAngle: rr.coneInnerAngle,
            coneOuterAngle: rr.coneOuterAngle,
            coneOuterGain: rr.coneOuterGain,
            distanceModel: rr.distanceModel,
            maxDistance: rr.maxDistance,
            refDistance: rr.refDistance,
            rolloffFactor: rr.rolloffFactor,
            panningModel: rr.panningModel
          }), sr._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof rr.pannerAttr.coneInnerAngle ? rr.pannerAttr.coneInnerAngle : sr._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof rr.pannerAttr.coneOuterAngle ? rr.pannerAttr.coneOuterAngle : sr._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof rr.pannerAttr.coneOuterGain ? rr.pannerAttr.coneOuterGain : sr._coneOuterGain,
            distanceModel: "undefined" !== typeof rr.pannerAttr.distanceModel ? rr.pannerAttr.distanceModel : sr._distanceModel,
            maxDistance: "undefined" !== typeof rr.pannerAttr.maxDistance ? rr.pannerAttr.maxDistance : sr._maxDistance,
            refDistance: "undefined" !== typeof rr.pannerAttr.refDistance ? rr.pannerAttr.refDistance : sr._refDistance,
            rolloffFactor: "undefined" !== typeof rr.pannerAttr.rolloffFactor ? rr.pannerAttr.rolloffFactor : sr._rolloffFactor,
            panningModel: "undefined" !== typeof rr.pannerAttr.panningModel ? rr.pannerAttr.panningModel : sr._panningModel
          })
        } else 2 === Kr.length && (rr = Kr[0], tr = parseInt(Kr[1], 10));
        for (var Cr = sr._getSoundIds(tr), br = 0; br < Cr.length; br++)
          if (pr = sr._soundById(Cr[br])) {
            var kr = pr._pannerAttr;
            kr = {
              coneInnerAngle: "undefined" !== typeof rr.coneInnerAngle ? rr.coneInnerAngle : kr.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof rr.coneOuterAngle ? rr.coneOuterAngle : kr.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof rr.coneOuterGain ? rr.coneOuterGain : kr.coneOuterGain,
              distanceModel: "undefined" !== typeof rr.distanceModel ? rr.distanceModel : kr.distanceModel,
              maxDistance: "undefined" !== typeof rr.maxDistance ? rr.maxDistance : kr.maxDistance,
              refDistance: "undefined" !== typeof rr.refDistance ? rr.refDistance : kr.refDistance,
              rolloffFactor: "undefined" !== typeof rr.rolloffFactor ? rr.rolloffFactor : kr.rolloffFactor,
              panningModel: "undefined" !== typeof rr.panningModel ? rr.panningModel : kr.panningModel
            };
            var Sr = pr._panner;
            Sr ? (Sr.coneInnerAngle = kr.coneInnerAngle, Sr.coneOuterAngle = kr.coneOuterAngle, Sr.coneOuterGain = kr.coneOuterGain, Sr.distanceModel = kr.distanceModel, Sr.maxDistance = kr.maxDistance, Sr.refDistance = kr.refDistance, Sr.rolloffFactor = kr.rolloffFactor, Sr.panningModel = kr.panningModel) : (pr._pos || (pr._pos = sr._pos || [0, 0, -.5]), Lr(pr, "spatial"))
          } return sr
      }, Sound.prototype.init = function(rr) {
        return function() {
          var Lr = this,
            tr = Lr._parent;
          Lr._orientation = tr._orientation, Lr._stereo = tr._stereo, Lr._pos = tr._pos, Lr._pannerAttr = tr._pannerAttr, rr.call(this), Lr._stereo ? tr.stereo(Lr._stereo) : Lr._pos && tr.pos(Lr._pos[0], Lr._pos[1], Lr._pos[2], Lr._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(rr) {
        return function() {
          var Lr = this,
            tr = Lr._parent;
          return Lr._orientation = tr._orientation, Lr._stereo = tr._stereo, Lr._pos = tr._pos, Lr._pannerAttr = tr._pannerAttr, Lr._stereo ? tr.stereo(Lr._stereo) : Lr._pos ? tr.pos(Lr._pos[0], Lr._pos[1], Lr._pos[2], Lr._id) : Lr._panner && (Lr._panner.disconnect(0), Lr._panner = void 0, tr._refreshBuffer(Lr)), rr.call(this)
        }
      }(Sound.prototype.reset);
      var Lr = function(rr, Lr) {
        "spatial" === (Lr = Lr || "spatial") ? (rr._panner = Howler.ctx.createPanner(), rr._panner.coneInnerAngle = rr._pannerAttr.coneInnerAngle, rr._panner.coneOuterAngle = rr._pannerAttr.coneOuterAngle, rr._panner.coneOuterGain = rr._pannerAttr.coneOuterGain, rr._panner.distanceModel = rr._pannerAttr.distanceModel, rr._panner.maxDistance = rr._pannerAttr.maxDistance, rr._panner.refDistance = rr._pannerAttr.refDistance, rr._panner.rolloffFactor = rr._pannerAttr.rolloffFactor, rr._panner.panningModel = rr._pannerAttr.panningModel, "undefined" !== typeof rr._panner.positionX ? (rr._panner.positionX.setValueAtTime(rr._pos[0], Howler.ctx.currentTime), rr._panner.positionY.setValueAtTime(rr._pos[1], Howler.ctx.currentTime), rr._panner.positionZ.setValueAtTime(rr._pos[2], Howler.ctx.currentTime)) : rr._panner.setPosition(rr._pos[0], rr._pos[1], rr._pos[2]), "undefined" !== typeof rr._panner.orientationX ? (rr._panner.orientationX.setValueAtTime(rr._orientation[0], Howler.ctx.currentTime), rr._panner.orientationY.setValueAtTime(rr._orientation[1], Howler.ctx.currentTime), rr._panner.orientationZ.setValueAtTime(rr._orientation[2], Howler.ctx.currentTime)) : rr._panner.setOrientation(rr._orientation[0], rr._orientation[1], rr._orientation[2])) : (rr._panner = Howler.ctx.createStereoPanner(), rr._panner.pan.setValueAtTime(rr._stereo, Howler.ctx.currentTime)), rr._panner.connect(rr._node), rr.oN || rr._parent.pause(rr._id, !0).play(rr._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);