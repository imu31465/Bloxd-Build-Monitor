/*! For license information please see pj3onf.127.3f98b81d.chunk.js.LICENSE.txt */
export const id = 127;
export const ids = [127];
export const modules = {
  6913: (ee, Qe, je) => {
    var le;
    ! function() {
      var Me = function() {
        this.init()
      };
      Me.prototype = {
        init: function() {
          var ee = this || ae;
          return ee._counter = 1e3, ee._html5AudioPool = [], ee.html5PoolSize = 10, ee._codecs = {}, ee._howls = [], ee._muted = !1, ee._volume = 1, ee._canPlayEvent = "canplaythrough", ee._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ee.masterGain = null, ee.noAudio = !1, ee.usingWebAudio = !0, ee.autoSuspend = !0, ee.ctx = null, ee.autoUnlock = !0, ee._setup(), ee
        },
        volume: function(ee) {
          var Qe = this || ae;
          if (ee = parseFloat(ee), Qe.ctx || Ae(), "undefined" !== typeof ee && ee >= 0 && ee <= 1) {
            if (Qe._volume = ee, Qe._muted) return Qe;
            Qe.usingWebAudio && Qe.masterGain.gain.setValueAtTime(ee, ae.ctx.currentTime);
            for (var je = 0; je < Qe._howls.length; je++)
              if (!Qe._howls[je]._webAudio)
                for (var le = Qe._howls[je]._getSoundIds(), Me = 0; Me < le.length; Me++) {
                  var Re = Qe._howls[je]._soundById(le[Me]);
                  Re && Re._node && (Re._node.volume = Re._volume * ee)
                }
            return Qe
          }
          return Qe._volume
        },
        mute: function(ee) {
          var Qe = this || ae;
          Qe.ctx || Ae(), Qe._muted = ee, Qe.usingWebAudio && Qe.masterGain.gain.setValueAtTime(ee ? 0 : Qe._volume, ae.ctx.currentTime);
          for (var je = 0; je < Qe._howls.length; je++)
            if (!Qe._howls[je]._webAudio)
              for (var le = Qe._howls[je]._getSoundIds(), Me = 0; Me < le.length; Me++) {
                var Re = Qe._howls[je]._soundById(le[Me]);
                Re && Re._node && (Re._node.muted = !!ee || Re._muted)
              }
          return Qe
        },
        stop: function() {
          for (var ee = this || ae, Qe = 0; Qe < ee._howls.length; Qe++) ee._howls[Qe].stop();
          return ee
        },
        unload: function() {
          for (var ee = this || ae, Qe = ee._howls.length - 1; Qe >= 0; Qe--) ee._howls[Qe].unload();
          return ee.usingWebAudio && ee.ctx && "undefined" !== typeof ee.ctx.close && (ee.ctx.close(), ee.ctx = null, Ae()), ee
        },
        codecs: function(ee) {
          return (this || ae)._codecs[ee.replace(/^x-/, "")]
        },
        _setup: function() {
          var ee = this || ae;
          if (ee.state = ee.ctx && ee.ctx.state || "suspended", ee._autoSuspend(), !ee.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ee._canPlayEvent = "canplay")
            } catch (Qe) {
              ee.noAudio = !0
            } else ee.noAudio = !0;
          try {
            (new Audio).muted && (ee.noAudio = !0)
          } catch (Qe) {}
          return ee.noAudio || ee._setupCodecs(), ee
        },
        _setupCodecs: function() {
          var ee = this || ae,
            Qe = null;
          try {
            Qe = "undefined" !== typeof Audio ? new Audio : null
          } catch (oe) {
            return ee
          }
          if (!Qe || "function" !== typeof Qe.canPlayType) return ee;
          var je = Qe.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            le = ee._navigator ? ee._navigator.userAgent : "",
            Me = le.match(/OPR\/([0-6].)/g),
            Re = Me && parseInt(Me[0].split("/")[1], 10) < 33,
            ne = -1 !== le.indexOf("Safari") && -1 === le.indexOf("Chrome"),
            Ye = le.match(/Version\/(.*?) /),
            re = ne && Ye && parseInt(Ye[1], 10) < 15;
          return ee._codecs = {
            mp3: !(Re || !je && !Qe.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!je,
            opus: !!Qe.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Qe.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Qe.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Qe.canPlayType('audio/wav; codecs="1"') || Qe.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Qe.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Qe.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Qe.canPlayType("audio/x-m4a;") || Qe.canPlayType("audio/m4a;") || Qe.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Qe.canPlayType("audio/x-m4b;") || Qe.canPlayType("audio/m4b;") || Qe.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Qe.canPlayType("audio/x-mp4;") || Qe.canPlayType("audio/mp4;") || Qe.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(re || !Qe.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(re || !Qe.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Qe.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Qe.canPlayType("audio/x-flac;") || Qe.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ee
        },
        _unlockAudio: function() {
          var ee = this || ae;
          if (!ee._audioUnlocked && ee.ctx) {
            ee._audioUnlocked = !1, ee.autoUnlock = !1, ee._mobileUnloaded || 44100 === ee.ctx.sampleRate || (ee._mobileUnloaded = !0, ee.unload()), ee._scratchBuffer = ee.ctx.createBuffer(1, 1, 22050);
            var Qe = function(je) {
              for (; ee._html5AudioPool.length < ee.html5PoolSize;) try {
                var le = new Audio;
                le._unlocked = !0, ee._releaseHtml5Audio(le)
              } catch (je) {
                ee.noAudio = !0;
                break
              }
              for (var Me = 0; Me < ee._howls.length; Me++)
                if (!ee._howls[Me]._webAudio)
                  for (var ae = ee._howls[Me]._getSoundIds(), Re = 0; Re < ae.length; Re++) {
                    var ne = ee._howls[Me]._soundById(ae[Re]);
                    ne && ne._node && !ne._node._unlocked && (ne._node._unlocked = !0, ne._node.load())
                  }
              ee._autoResume();
              var Ye = ee.ctx.createBufferSource();
              Ye.buffer = ee._scratchBuffer, Ye.connect(ee.ctx.destination), "undefined" === typeof Ye.start ? Ye.noteOn(0) : Ye.start(0), "function" === typeof ee.ctx.resume && ee.ctx.resume(), Ye.onended = function() {
                Ye.disconnect(0), ee._audioUnlocked = !0, document.removeEventListener("touchstart", Qe, !0), document.removeEventListener("touchend", Qe, !0), document.removeEventListener("click", Qe, !0), document.removeEventListener("keydown", Qe, !0);
                for (var je = 0; je < ee._howls.length; je++) ee._howls[je]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Qe, !0), document.addEventListener("touchend", Qe, !0), document.addEventListener("click", Qe, !0), document.addEventListener("keydown", Qe, !0), ee
          }
        },
        _obtainHtml5Audio: function() {
          var ee = this || ae;
          if (ee._html5AudioPool.length) return ee._html5AudioPool.pop();
          var Qe = (new Audio).play();
          return Qe && "undefined" !== typeof Promise && (Qe instanceof Promise || "function" === typeof Qe.then) && Qe.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ee) {
          var Qe = this || ae;
          return ee._unlocked && Qe._html5AudioPool.push(ee), Qe
        },
        _autoSuspend: function() {
          var ee = this;
          if (ee.autoSuspend && ee.ctx && "undefined" !== typeof ee.ctx.suspend && ae.usingWebAudio) {
            for (var Qe = 0; Qe < ee._howls.length; Qe++)
              if (ee._howls[Qe]._webAudio)
                for (var je = 0; je < ee._howls[Qe]._sounds.length; je++)
                  if (!ee._howls[Qe]._sounds[je].yK) return ee;
            return ee._suspendTimer && clearTimeout(ee._suspendTimer), ee._suspendTimer = setTimeout((function() {
              if (ee.autoSuspend) {
                ee._suspendTimer = null, ee.state = "suspending";
                var Qe = function() {
                  ee.state = "suspended", ee._resumeAfterSuspend && (delete ee._resumeAfterSuspend, ee._autoResume())
                };
                ee.ctx.suspend().then(Qe, Qe)
              }
            }), 3e4), ee
          }
        },
        _autoResume: function() {
          var ee = this;
          if (ee.ctx && "undefined" !== typeof ee.ctx.resume && ae.usingWebAudio) return "running" === ee.state && "interrupted" !== ee.ctx.state && ee._suspendTimer ? (clearTimeout(ee._suspendTimer), ee._suspendTimer = null) : "suspended" === ee.state || "running" === ee.state && "interrupted" === ee.ctx.state ? (ee.ctx.resume().then((function() {
            ee.state = "running";
            for (var Qe = 0; Qe < ee._howls.length; Qe++) ee._howls[Qe]._emit("resume")
          })), ee._suspendTimer && (clearTimeout(ee._suspendTimer), ee._suspendTimer = null)) : "suspending" === ee.state && (ee._resumeAfterSuspend = !0), ee
        }
      };
      var ae = new Me,
        Re = function(ee) {
          ee.src && 0 !== ee.src.length ? this.init(ee) : console.error("An array of source files must be passed with any new Howl.")
        };
      Re.prototype = {
        init: function(ee) {
          var Qe = this;
          return ae.ctx || Ae(), Qe._autoplay = ee.autoplay || !1, Qe._format = "string" !== typeof ee.format ? ee.format : [ee.format], Qe._html5 = ee.html5 || !1, Qe._muted = ee.mute || !1, Qe._loop = ee.loop || !1, Qe._pool = ee.pool || 5, Qe._preload = "boolean" !== typeof ee.preload && "metadata" !== ee.preload || ee.preload, Qe._rate = ee.rate || 1, Qe._sprite = ee.sprite || {}, Qe._src = "string" !== typeof ee.src ? ee.src : [ee.src], Qe._volume = void 0 !== ee.volume ? ee.volume : 1, Qe._xhr = {
            method: ee.xhr && ee.xhr.method ? ee.xhr.method : "GET",
            headers: ee.xhr && ee.xhr.headers ? ee.xhr.headers : null,
            withCredentials: !(!ee.xhr || !ee.xhr.withCredentials) && ee.xhr.withCredentials
          }, Qe._duration = 0, Qe._state = "unloaded", Qe._sounds = [], Qe._endTimers = {}, Qe._queue = [], Qe._playLock = !1, Qe._onend = ee.onend ? [{
            pK: ee.onend
          }] : [], Qe._onfade = ee.onfade ? [{
            pK: ee.onfade
          }] : [], Qe._onload = ee.onload ? [{
            pK: ee.onload
          }] : [], Qe._onloaderror = ee.onloaderror ? [{
            pK: ee.onloaderror
          }] : [], Qe._onplayerror = ee.onplayerror ? [{
            pK: ee.onplayerror
          }] : [], Qe._onpause = ee.onpause ? [{
            pK: ee.onpause
          }] : [], Qe._onplay = ee.onplay ? [{
            pK: ee.onplay
          }] : [], Qe._onstop = ee.onstop ? [{
            pK: ee.onstop
          }] : [], Qe._onmute = ee.onmute ? [{
            pK: ee.onmute
          }] : [], Qe._onvolume = ee.onvolume ? [{
            pK: ee.onvolume
          }] : [], Qe._onrate = ee.onrate ? [{
            pK: ee.onrate
          }] : [], Qe._onseek = ee.onseek ? [{
            pK: ee.onseek
          }] : [], Qe._onunlock = ee.onunlock ? [{
            pK: ee.onunlock
          }] : [], Qe._onresume = [], Qe._webAudio = ae.usingWebAudio && !Qe._html5, "undefined" !== typeof ae.ctx && ae.ctx && ae.autoUnlock && ae._unlockAudio(), ae._howls.push(Qe), Qe._autoplay && Qe._queue.push({
            event: "play",
            action: function() {
              Qe.play()
            }
          }), Qe._preload && "none" !== Qe._preload && Qe.load(), Qe
        },
        load: function() {
          var ee = this,
            Qe = null;
          if (ae.noAudio) ee._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ee._src && (ee._src = [ee._src]);
            for (var je = 0; je < ee._src.length; je++) {
              var le, Me;
              if (ee._format && ee._format[je]) le = ee._format[je];
              else {
                if ("string" !== typeof(Me = ee._src[je])) {
                  ee._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(le = /^data:audio\/([^;,]+);/i.exec(Me)) || (le = /\.([^.]+)$/.exec(Me.split("?", 1)[0])), le && (le = le[1].toLowerCase())
              }
              if (le || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), le && ae.codecs(le)) {
                Qe = ee._src[je];
                break
              }
            }
            if (Qe) return ee._src = Qe, ee._state = "loading", "https:" === window.location.protocol && "http:" === Qe.slice(0, 5) && (ee._html5 = !0, ee._webAudio = !1), new ne(ee), ee._webAudio && re(ee), ee;
            ee._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ee, Qe) {
          var je = this,
            le = null;
          if ("number" === typeof ee) le = ee, ee = null;
          else {
            if ("string" === typeof ee && "loaded" === je._state && !je._sprite[ee]) return null;
            if ("undefined" === typeof ee && (ee = "__default", !je._playLock)) {
              for (var Me = 0, Re = 0; Re < je._sounds.length; Re++) je._sounds[Re].yK && !je._sounds[Re]._ended && (Me++, le = je._sounds[Re]._id);
              1 === Me ? ee = null : le = null
            }
          }
          var ne = le ? je._soundById(le) : je._inactiveSound();
          if (!ne) return null;
          if (le && !ee && (ee = ne._sprite || "__default"), "loaded" !== je._state) {
            ne._sprite = ee, ne._ended = !1;
            var Ye = ne._id;
            return je._queue.push({
              event: "play",
              action: function() {
                je.play(Ye)
              }
            }), Ye
          }
          if (le && !ne.yK) return Qe || je._loadQueue("play"), ne._id;
          je._webAudio && ae._autoResume();
          var re = Math.max(0, ne._seek > 0 ? ne._seek : je._sprite[ee][0] / 1e3),
            oe = Math.max(0, (je._sprite[ee][0] + je._sprite[ee][1]) / 1e3 - re),
            Ke = 1e3 * oe / Math.abs(ne._rate),
            ie = je._sprite[ee][0] / 1e3,
            Ae = (je._sprite[ee][0] + je._sprite[ee][1]) / 1e3;
          ne._sprite = ee, ne._ended = !1;
          var we = function() {
            ne.yK = !1, ne._seek = re, ne._start = ie, ne._stop = Ae, ne._loop = !(!ne._loop && !je._sprite[ee][2])
          };
          if (!(re >= Ae)) {
            var fe = ne._node;
            if (je._webAudio) {
              var Ne = function() {
                je._playLock = !1, we(), je._refreshBuffer(ne);
                var ee = ne._muted || je._muted ? 0 : ne._volume;
                fe.gain.setValueAtTime(ee, ae.ctx.currentTime), ne._playStart = ae.ctx.currentTime, "undefined" === typeof fe.bufferSource.start ? ne._loop ? fe.bufferSource.noteGrainOn(0, re, 86400) : fe.bufferSource.noteGrainOn(0, re, oe) : ne._loop ? fe.bufferSource.start(0, re, 86400) : fe.bufferSource.start(0, re, oe), Ke !== 1 / 0 && (je._endTimers[ne._id] = setTimeout(je._ended.bind(je, ne), Ke)), Qe || setTimeout((function() {
                  je._emit("play", ne._id), je._loadQueue()
                }), 0)
              };
              "running" === ae.state && "interrupted" !== ae.ctx.state ? Ne() : (je._playLock = !0, je.once("resume", Ne), je._clearTimer(ne._id))
            } else {
              var Pe = function() {
                fe.currentTime = re, fe.muted = ne._muted || je._muted || ae._muted || fe.muted, fe.volume = ne._volume * ae.volume(), fe.playbackRate = ne._rate;
                try {
                  var le = fe.play();
                  if (le && "undefined" !== typeof Promise && (le instanceof Promise || "function" === typeof le.then) ? (je._playLock = !0, we(), le.then((function() {
                      je._playLock = !1, fe._unlocked = !0, Qe ? je._loadQueue() : je._emit("play", ne._id)
                    })).catch((function() {
                      je._playLock = !1, je._emit("playerror", ne._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), ne._ended = !0, ne.yK = !0
                    }))) : Qe || (je._playLock = !1, we(), je._emit("play", ne._id)), fe.playbackRate = ne._rate, fe.paused) return void je._emit("playerror", ne._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ee || ne._loop ? je._endTimers[ne._id] = setTimeout(je._ended.bind(je, ne), Ke) : (je._endTimers[ne._id] = function() {
                    je._ended(ne), fe.removeEventListener("ended", je._endTimers[ne._id], !1)
                  }, fe.addEventListener("ended", je._endTimers[ne._id], !1))
                } catch (Me) {
                  je._emit("playerror", ne._id, Me)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === fe.src && (fe.src = je._src, fe.load());
              var me = window && window.ejecta || !fe.readyState && ae._navigator.isCocoonJS;
              if (fe.readyState >= 3 || me) Pe();
              else {
                je._playLock = !0, je._state = "loading";
                var pe = function() {
                  je._state = "loaded", Pe(), fe.removeEventListener(ae._canPlayEvent, pe, !1)
                };
                fe.addEventListener(ae._canPlayEvent, pe, !1), je._clearTimer(ne._id)
              }
            }
            return ne._id
          }
          je._ended(ne)
        },
        pause: function(ee) {
          var Qe = this;
          if ("loaded" !== Qe._state || Qe._playLock) return Qe._queue.push({
            event: "pause",
            action: function() {
              Qe.pause(ee)
            }
          }), Qe;
          for (var je = Qe._getSoundIds(ee), le = 0; le < je.length; le++) {
            Qe._clearTimer(je[le]);
            var Me = Qe._soundById(je[le]);
            if (Me && !Me.yK && (Me._seek = Qe.seek(je[le]), Me._rateSeek = 0, Me.yK = !0, Qe._stopFade(je[le]), Me._node))
              if (Qe._webAudio) {
                if (!Me._node.bufferSource) continue;
                "undefined" === typeof Me._node.bufferSource.stop ? Me._node.bufferSource.noteOff(0) : Me._node.bufferSource.stop(0), Qe._cleanBuffer(Me._node)
              } else isNaN(Me._node.duration) && Me._node.duration !== 1 / 0 || Me._node.pause();
            arguments[1] || Qe._emit("pause", Me ? Me._id : null)
          }
          return Qe
        },
        stop: function(ee, Qe) {
          var je = this;
          if ("loaded" !== je._state || je._playLock) return je._queue.push({
            event: "stop",
            action: function() {
              je.stop(ee)
            }
          }), je;
          for (var le = je._getSoundIds(ee), Me = 0; Me < le.length; Me++) {
            je._clearTimer(le[Me]);
            var ae = je._soundById(le[Me]);
            ae && (ae._seek = ae._start || 0, ae._rateSeek = 0, ae.yK = !0, ae._ended = !0, je._stopFade(le[Me]), ae._node && (je._webAudio ? ae._node.bufferSource && ("undefined" === typeof ae._node.bufferSource.stop ? ae._node.bufferSource.noteOff(0) : ae._node.bufferSource.stop(0), je._cleanBuffer(ae._node)) : isNaN(ae._node.duration) && ae._node.duration !== 1 / 0 || (ae._node.currentTime = ae._start || 0, ae._node.pause(), ae._node.duration === 1 / 0 && je._clearSound(ae._node))), Qe || je._emit("stop", ae._id))
          }
          return je
        },
        mute: function(ee, Qe) {
          var je = this;
          if ("loaded" !== je._state || je._playLock) return je._queue.push({
            event: "mute",
            action: function() {
              je.mute(ee, Qe)
            }
          }), je;
          if ("undefined" === typeof Qe) {
            if ("boolean" !== typeof ee) return je._muted;
            je._muted = ee
          }
          for (var le = je._getSoundIds(Qe), Me = 0; Me < le.length; Me++) {
            var Re = je._soundById(le[Me]);
            Re && (Re._muted = ee, Re._interval && je._stopFade(Re._id), je._webAudio && Re._node ? Re._node.gain.setValueAtTime(ee ? 0 : Re._volume, ae.ctx.currentTime) : Re._node && (Re._node.muted = !!ae._muted || ee), je._emit("mute", Re._id))
          }
          return je
        },
        volume: function() {
          var ee, Qe, je, le = this,
            Me = arguments;
          if (0 === Me.length) return le._volume;
          if (1 === Me.length || 2 === Me.length && "undefined" === typeof Me[1] ? le._getSoundIds().indexOf(Me[0]) >= 0 ? Qe = parseInt(Me[0], 10) : ee = parseFloat(Me[0]) : Me.length >= 2 && (ee = parseFloat(Me[0]), Qe = parseInt(Me[1], 10)), !("undefined" !== typeof ee && ee >= 0 && ee <= 1)) return (je = Qe ? le._soundById(Qe) : le._sounds[0]) ? je._volume : 0;
          if ("loaded" !== le._state || le._playLock) return le._queue.push({
            event: "volume",
            action: function() {
              le.volume.apply(le, Me)
            }
          }), le;
          "undefined" === typeof Qe && (le._volume = ee), Qe = le._getSoundIds(Qe);
          for (var Re = 0; Re < Qe.length; Re++)(je = le._soundById(Qe[Re])) && (je._volume = ee, Me[2] || le._stopFade(Qe[Re]), le._webAudio && je._node && !je._muted ? je._node.gain.setValueAtTime(ee, ae.ctx.currentTime) : je._node && !je._muted && (je._node.volume = ee * ae.volume()), le._emit("volume", je._id));
          return le
        },
        fade: function(ee, Qe, je, le) {
          var Me = this;
          if ("loaded" !== Me._state || Me._playLock) return Me._queue.push({
            event: "fade",
            action: function() {
              Me.fade(ee, Qe, je, le)
            }
          }), Me;
          ee = Math.min(Math.max(0, parseFloat(ee)), 1), Qe = Math.min(Math.max(0, parseFloat(Qe)), 1), je = parseFloat(je), Me.volume(ee, le);
          for (var Re = Me._getSoundIds(le), ne = 0; ne < Re.length; ne++) {
            var Ye = Me._soundById(Re[ne]);
            if (Ye) {
              if (le || Me._stopFade(Re[ne]), Me._webAudio && !Ye._muted) {
                var re = ae.ctx.currentTime,
                  oe = re + je / 1e3;
                Ye._volume = ee, Ye._node.gain.setValueAtTime(ee, re), Ye._node.gain.linearRampToValueAtTime(Qe, oe)
              }
              Me._startFadeInterval(Ye, ee, Qe, je, Re[ne], "undefined" === typeof le)
            }
          }
          return Me
        },
        _startFadeInterval: function(ee, Qe, je, le, Me, ae) {
          var Re = this,
            ne = Qe,
            Ye = je - Qe,
            re = Math.abs(Ye / .01),
            oe = Math.max(4, re > 0 ? le / re : le),
            Ke = Date.now();
          ee._fadeTo = je, ee._interval = setInterval((function() {
            var Me = (Date.now() - Ke) / le;
            Ke = Date.now(), ne += Ye * Me, ne = Math.round(100 * ne) / 100, ne = Ye < 0 ? Math.max(je, ne) : Math.min(je, ne), Re._webAudio ? ee._volume = ne : Re.volume(ne, ee._id, !0), ae && (Re._volume = ne), (je < Qe && ne <= je || je > Qe && ne >= je) && (clearInterval(ee._interval), ee._interval = null, ee._fadeTo = null, Re.volume(je, ee._id), Re._emit("fade", ee._id))
          }), oe)
        },
        _stopFade: function(ee) {
          var Qe = this,
            je = Qe._soundById(ee);
          return je && je._interval && (Qe._webAudio && je._node.gain.cancelScheduledValues(ae.ctx.currentTime), clearInterval(je._interval), je._interval = null, Qe.volume(je._fadeTo, ee), je._fadeTo = null, Qe._emit("fade", ee)), Qe
        },
        loop: function() {
          var ee, Qe, je, le = this,
            Me = arguments;
          if (0 === Me.length) return le._loop;
          if (1 === Me.length) {
            if ("boolean" !== typeof Me[0]) return !!(je = le._soundById(parseInt(Me[0], 10))) && je._loop;
            ee = Me[0], le._loop = ee
          } else 2 === Me.length && (ee = Me[0], Qe = parseInt(Me[1], 10));
          for (var ae = le._getSoundIds(Qe), Re = 0; Re < ae.length; Re++)(je = le._soundById(ae[Re])) && (je._loop = ee, le._webAudio && je._node && je._node.bufferSource && (je._node.bufferSource.loop = ee, ee && (je._node.bufferSource.loopStart = je._start || 0, je._node.bufferSource.loopEnd = je._stop, le.playing(ae[Re]) && (le.pause(ae[Re], !0), le.play(ae[Re], !0)))));
          return le
        },
        rate: function() {
          var ee, Qe, je, le = this,
            Me = arguments;
          if (0 === Me.length) Qe = le._sounds[0]._id;
          else if (1 === Me.length) {
            le._getSoundIds().indexOf(Me[0]) >= 0 ? Qe = parseInt(Me[0], 10) : ee = parseFloat(Me[0])
          } else 2 === Me.length && (ee = parseFloat(Me[0]), Qe = parseInt(Me[1], 10));
          if ("number" !== typeof ee) return (je = le._soundById(Qe)) ? je._rate : le._rate;
          if ("loaded" !== le._state || le._playLock) return le._queue.push({
            event: "rate",
            action: function() {
              le.rate.apply(le, Me)
            }
          }), le;
          "undefined" === typeof Qe && (le._rate = ee), Qe = le._getSoundIds(Qe);
          for (var Re = 0; Re < Qe.length; Re++)
            if (je = le._soundById(Qe[Re])) {
              le.playing(Qe[Re]) && (je._rateSeek = le.seek(Qe[Re]), je._playStart = le._webAudio ? ae.ctx.currentTime : je._playStart), je._rate = ee, le._webAudio && je._node && je._node.bufferSource ? je._node.bufferSource.playbackRate.setValueAtTime(ee, ae.ctx.currentTime) : je._node && (je._node.playbackRate = ee);
              var ne = le.seek(Qe[Re]),
                Ye = 1e3 * ((le._sprite[je._sprite][0] + le._sprite[je._sprite][1]) / 1e3 - ne) / Math.abs(je._rate);
              !le._endTimers[Qe[Re]] && je.yK || (le._clearTimer(Qe[Re]), le._endTimers[Qe[Re]] = setTimeout(le._ended.bind(le, je), Ye)), le._emit("rate", je._id)
            } return le
        },
        seek: function() {
          var ee, Qe, je = this,
            le = arguments;
          if (0 === le.length) je._sounds.length && (Qe = je._sounds[0]._id);
          else if (1 === le.length) {
            je._getSoundIds().indexOf(le[0]) >= 0 ? Qe = parseInt(le[0], 10) : je._sounds.length && (Qe = je._sounds[0]._id, ee = parseFloat(le[0]))
          } else 2 === le.length && (ee = parseFloat(le[0]), Qe = parseInt(le[1], 10));
          if ("undefined" === typeof Qe) return 0;
          if ("number" === typeof ee && ("loaded" !== je._state || je._playLock)) return je._queue.push({
            event: "seek",
            action: function() {
              je.seek.apply(je, le)
            }
          }), je;
          var Me = je._soundById(Qe);
          if (Me) {
            if (!("number" === typeof ee && ee >= 0)) {
              if (je._webAudio) {
                var Re = je.playing(Qe) ? ae.ctx.currentTime - Me._playStart : 0,
                  ne = Me._rateSeek ? Me._rateSeek - Me._seek : 0;
                return Me._seek + (ne + Re * Math.abs(Me._rate))
              }
              return Me._node.currentTime
            }
            var Ye = je.playing(Qe);
            Ye && je.pause(Qe, !0), Me._seek = ee, Me._ended = !1, je._clearTimer(Qe), je._webAudio || !Me._node || isNaN(Me._node.duration) || (Me._node.currentTime = ee);
            var re = function() {
              Ye && je.play(Qe, !0), je._emit("seek", Qe)
            };
            if (Ye && !je._webAudio) {
              var oe = function() {
                je._playLock ? setTimeout(oe, 0) : re()
              };
              setTimeout(oe, 0)
            } else re()
          }
          return je
        },
        playing: function(ee) {
          var Qe = this;
          if ("number" === typeof ee) {
            var je = Qe._soundById(ee);
            return !!je && !je.yK
          }
          for (var le = 0; le < Qe._sounds.length; le++)
            if (!Qe._sounds[le].yK) return !0;
          return !1
        },
        duration: function(ee) {
          var Qe = this,
            je = Qe._duration,
            le = Qe._soundById(ee);
          return le && (je = Qe._sprite[le._sprite][1] / 1e3), je
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ee = this, Qe = ee._sounds, je = 0; je < Qe.length; je++) Qe[je].yK || ee.stop(Qe[je]._id), ee._webAudio || (ee._clearSound(Qe[je]._node), Qe[je]._node.removeEventListener("error", Qe[je]._errorFn, !1), Qe[je]._node.removeEventListener(ae._canPlayEvent, Qe[je]._loadFn, !1), Qe[je]._node.removeEventListener("ended", Qe[je]._endFn, !1), ae._releaseHtml5Audio(Qe[je]._node)), delete Qe[je]._node, ee._clearTimer(Qe[je]._id);
          var le = ae._howls.indexOf(ee);
          le >= 0 && ae._howls.splice(le, 1);
          var Me = !0;
          for (je = 0; je < ae._howls.length; je++)
            if (ae._howls[je]._src === ee._src || ee._src.indexOf(ae._howls[je]._src) >= 0) {
              Me = !1;
              break
            } return Ye && Me && delete Ye[ee._src], ae.noAudio = !1, ee._state = "unloaded", ee._sounds = [], ee = null, null
        },
        on: function(ee, Qe, je, le) {
          var Me = this["_on" + ee];
          return "function" === typeof Qe && Me.push(le ? {
            id: je,
            pK: Qe,
            once: le
          } : {
            id: je,
            pK: Qe
          }), this
        },
        off: function(ee, Qe, je) {
          var le = this,
            Me = le["_on" + ee],
            ae = 0;
          if ("number" === typeof Qe && (je = Qe, Qe = null), Qe || je)
            for (ae = 0; ae < Me.length; ae++) {
              var Re = je === Me[ae].id;
              if (Qe === Me[ae].pK && Re || !Qe && Re) {
                Me.splice(ae, 1);
                break
              }
            } else if (ee) le["_on" + ee] = [];
            else {
              var ne = Object.keys(le);
              for (ae = 0; ae < ne.length; ae++) 0 === ne[ae].indexOf("_on") && Array.isArray(le[ne[ae]]) && (le[ne[ae]] = [])
            } return le
        },
        once: function(ee, Qe, je) {
          return this.on(ee, Qe, je, 1), this
        },
        _emit: function(ee, Qe, je) {
          for (var le = this, Me = le["_on" + ee], ae = Me.length - 1; ae >= 0; ae--) Me[ae].id && Me[ae].id !== Qe && "load" !== ee || (setTimeout(function(ee) {
            ee.call(this, Qe, je)
          }.bind(le, Me[ae].pK), 0), Me[ae].once && le.off(ee, Me[ae].pK, Me[ae].id));
          return le._loadQueue(ee), le
        },
        _loadQueue: function(ee) {
          var Qe = this;
          if (Qe._queue.length > 0) {
            var je = Qe._queue[0];
            je.event === ee && (Qe._queue.shift(), Qe._loadQueue()), ee || je.action()
          }
          return Qe
        },
        _ended: function(ee) {
          var Qe = this,
            je = ee._sprite;
          if (!Qe._webAudio && ee._node && !ee._node.paused && !ee._node.ended && ee._node.currentTime < ee._stop) return setTimeout(Qe._ended.bind(Qe, ee), 100), Qe;
          var le = !(!ee._loop && !Qe._sprite[je][2]);
          if (Qe._emit("end", ee._id), !Qe._webAudio && le && Qe.stop(ee._id, !0).play(ee._id), Qe._webAudio && le) {
            Qe._emit("play", ee._id), ee._seek = ee._start || 0, ee._rateSeek = 0, ee._playStart = ae.ctx.currentTime;
            var Me = 1e3 * (ee._stop - ee._start) / Math.abs(ee._rate);
            Qe._endTimers[ee._id] = setTimeout(Qe._ended.bind(Qe, ee), Me)
          }
          return Qe._webAudio && !le && (ee.yK = !0, ee._ended = !0, ee._seek = ee._start || 0, ee._rateSeek = 0, Qe._clearTimer(ee._id), Qe._cleanBuffer(ee._node), ae._autoSuspend()), Qe._webAudio || le || Qe.stop(ee._id, !0), Qe
        },
        _clearTimer: function(ee) {
          var Qe = this;
          if (Qe._endTimers[ee]) {
            if ("function" !== typeof Qe._endTimers[ee]) clearTimeout(Qe._endTimers[ee]);
            else {
              var je = Qe._soundById(ee);
              je && je._node && je._node.removeEventListener("ended", Qe._endTimers[ee], !1)
            }
            delete Qe._endTimers[ee]
          }
          return Qe
        },
        _soundById: function(ee) {
          for (var Qe = this, je = 0; je < Qe._sounds.length; je++)
            if (ee === Qe._sounds[je]._id) return Qe._sounds[je];
          return null
        },
        _inactiveSound: function() {
          var ee = this;
          ee._drain();
          for (var Qe = 0; Qe < ee._sounds.length; Qe++)
            if (ee._sounds[Qe]._ended) return ee._sounds[Qe].reset();
          return new ne(ee)
        },
        _drain: function() {
          var ee = this,
            Qe = ee._pool,
            je = 0,
            le = 0;
          if (!(ee._sounds.length < Qe)) {
            for (le = 0; le < ee._sounds.length; le++) ee._sounds[le]._ended && je++;
            for (le = ee._sounds.length - 1; le >= 0; le--) {
              if (je <= Qe) return;
              ee._sounds[le]._ended && (ee._webAudio && ee._sounds[le]._node && ee._sounds[le]._node.disconnect(0), ee._sounds.splice(le, 1), je--)
            }
          }
        },
        _getSoundIds: function(ee) {
          if ("undefined" === typeof ee) {
            for (var Qe = [], je = 0; je < this._sounds.length; je++) Qe.push(this._sounds[je]._id);
            return Qe
          }
          return [ee]
        },
        _refreshBuffer: function(ee) {
          return ee._node.bufferSource = ae.ctx.createBufferSource(), ee._node.bufferSource.buffer = Ye[this._src], ee._panner ? ee._node.bufferSource.connect(ee._panner) : ee._node.bufferSource.connect(ee._node), ee._node.bufferSource.loop = ee._loop, ee._loop && (ee._node.bufferSource.loopStart = ee._start || 0, ee._node.bufferSource.loopEnd = ee._stop || 0), ee._node.bufferSource.playbackRate.setValueAtTime(ee._rate, ae.ctx.currentTime), this
        },
        _cleanBuffer: function(ee) {
          var Qe = ae._navigator && ae._navigator.vendor.indexOf("Apple") >= 0;
          if (ae._scratchBuffer && ee.bufferSource && (ee.bufferSource.onended = null, ee.bufferSource.disconnect(0), Qe)) try {
            ee.bufferSource.buffer = ae._scratchBuffer
          } catch (je) {}
          return ee.bufferSource = null, this
        },
        _clearSound: function(ee) {
          /MSIE |Trident\//.test(ae._navigator && ae._navigator.userAgent) || (ee.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var ne = function(ee) {
        this._parent = ee, this.init()
      };
      ne.prototype = {
        init: function() {
          var ee = this,
            Qe = ee._parent;
          return ee._muted = Qe._muted, ee._loop = Qe._loop, ee._volume = Qe._volume, ee._rate = Qe._rate, ee._seek = 0, ee.yK = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++ae._counter, Qe._sounds.push(ee), ee.create(), ee
        },
        create: function() {
          var ee = this,
            Qe = ee._parent,
            je = ae._muted || ee._muted || ee._parent._muted ? 0 : ee._volume;
          return Qe._webAudio ? (ee._node = "undefined" === typeof ae.ctx.createGain ? ae.ctx.createGainNode() : ae.ctx.createGain(), ee._node.gain.setValueAtTime(je, ae.ctx.currentTime), ee._node.paused = !0, ee._node.connect(ae.masterGain)) : ae.noAudio || (ee._node = ae._obtainHtml5Audio(), ee._errorFn = ee._errorListener.bind(ee), ee._node.addEventListener("error", ee._errorFn, !1), ee._loadFn = ee._loadListener.bind(ee), ee._node.addEventListener(ae._canPlayEvent, ee._loadFn, !1), ee._endFn = ee._endListener.bind(ee), ee._node.addEventListener("ended", ee._endFn, !1), ee._node.src = Qe._src, ee._node.preload = !0 === Qe._preload ? "auto" : Qe._preload, ee._node.volume = je * ae.volume(), ee._node.load()), ee
        },
        reset: function() {
          var ee = this,
            Qe = ee._parent;
          return ee._muted = Qe._muted, ee._loop = Qe._loop, ee._volume = Qe._volume, ee._rate = Qe._rate, ee._seek = 0, ee._rateSeek = 0, ee.yK = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++ae._counter, ee
        },
        _errorListener: function() {
          var ee = this;
          ee._parent._emit("loaderror", ee._id, ee._node.error ? ee._node.error.code : 0), ee._node.removeEventListener("error", ee._errorFn, !1)
        },
        _loadListener: function() {
          var ee = this,
            Qe = ee._parent;
          Qe._duration = Math.ceil(10 * ee._node.duration) / 10, 0 === Object.keys(Qe._sprite).length && (Qe._sprite = {
            __default: [0, 1e3 * Qe._duration]
          }), "loaded" !== Qe._state && (Qe._state = "loaded", Qe._emit("load"), Qe._loadQueue()), ee._node.removeEventListener(ae._canPlayEvent, ee._loadFn, !1)
        },
        _endListener: function() {
          var ee = this,
            Qe = ee._parent;
          Qe._duration === 1 / 0 && (Qe._duration = Math.ceil(10 * ee._node.duration) / 10, Qe._sprite.__default[1] === 1 / 0 && (Qe._sprite.__default[1] = 1e3 * Qe._duration), Qe._ended(ee)), ee._node.removeEventListener("ended", ee._endFn, !1)
        }
      };
      var Ye = {},
        re = function(ee) {
          var Qe = ee._src;
          if (Ye[Qe]) return ee._duration = Ye[Qe].duration, void ie(ee);
          if (/^data:[^;]+;base64,/.test(Qe)) {
            for (var je = atob(Qe.split(",")[1]), le = new Uint8Array(je.length), Me = 0; Me < je.length; ++Me) le[Me] = je.charCodeAt(Me);
            Ke(le.buffer, ee)
          } else {
            var ae = new XMLHttpRequest;
            ae.open(ee._xhr.method, Qe, !0), ae.withCredentials = ee._xhr.withCredentials, ae.responseType = "arraybuffer", ee._xhr.headers && Object.keys(ee._xhr.headers).forEach((function(Qe) {
              ae.setRequestHeader(Qe, ee._xhr.headers[Qe])
            })), ae.onload = function() {
              var Qe = (ae.status + "")[0];
              "0" === Qe || "2" === Qe || "3" === Qe ? Ke(ae.response, ee) : ee._emit("loaderror", null, "Failed loading audio file with status: " + ae.status + ".")
            }, ae.onerror = function() {
              ee._webAudio && (ee._html5 = !0, ee._webAudio = !1, ee._sounds = [], delete Ye[Qe], ee.load())
            }, oe(ae)
          }
        },
        oe = function(ee) {
          try {
            ee.send()
          } catch (Qe) {
            ee.onerror()
          }
        },
        Ke = function(ee, Qe) {
          var je = function() {
              Qe._emit("loaderror", null, "Decoding audio data failed.")
            },
            le = function(ee) {
              ee && Qe._sounds.length > 0 ? (Ye[Qe._src] = ee, ie(Qe, ee)) : je()
            };
          "undefined" !== typeof Promise && 1 === ae.ctx.decodeAudioData.length ? ae.ctx.decodeAudioData(ee).then(le).catch(je) : ae.ctx.decodeAudioData(ee, le, je)
        },
        ie = function(ee, Qe) {
          Qe && !ee._duration && (ee._duration = Qe.duration), 0 === Object.keys(ee._sprite).length && (ee._sprite = {
            __default: [0, 1e3 * ee._duration]
          }), "loaded" !== ee._state && (ee._state = "loaded", ee._emit("load"), ee._loadQueue())
        },
        Ae = function() {
          if (ae.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? ae.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? ae.ctx = new webkitAudioContext : ae.usingWebAudio = !1
            } catch (Me) {
              ae.usingWebAudio = !1
            }
            ae.ctx || (ae.usingWebAudio = !1);
            var ee = /iP(hone|od|ad)/.test(ae._navigator && ae._navigator.platform),
              Qe = ae._navigator && ae._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              je = Qe ? parseInt(Qe[1], 10) : null;
            if (ee && je && je < 9) {
              var le = /safari/.test(ae._navigator && ae._navigator.userAgent.toLowerCase());
              ae._navigator && !le && (ae.usingWebAudio = !1)
            }
            ae.usingWebAudio && (ae.masterGain = "undefined" === typeof ae.ctx.createGain ? ae.ctx.createGainNode() : ae.ctx.createGain(), ae.masterGain.gain.setValueAtTime(ae._muted ? 0 : ae._volume, ae.ctx.currentTime), ae.masterGain.connect(ae.ctx.destination)), ae._setup()
          }
        };
      void 0 === (le = function() {
        return {
          Howler: ae,
          Howl: Re
        }
      }.apply(Qe, [])) || (ee.exports = le), Qe.Howler = ae, Qe.Howl = Re, "undefined" !== typeof je.g ? (je.g.HowlerGlobal = Me, je.g.Howler = ae, je.g.Howl = Re, je.g.Sound = ne) : "undefined" !== typeof window && (window.HowlerGlobal = Me, window.Howler = ae, window.Howl = Re, window.Sound = ne)
    }(),
    function() {
      var ee;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ee) {
        var Qe = this;
        if (!Qe.ctx || !Qe.ctx.listener) return Qe;
        for (var je = Qe._howls.length - 1; je >= 0; je--) Qe._howls[je].stereo(ee);
        return Qe
      }, HowlerGlobal.prototype.pos = function(ee, Qe, je) {
        var le = this;
        return le.ctx && le.ctx.listener ? (Qe = "number" !== typeof Qe ? le._pos[1] : Qe, je = "number" !== typeof je ? le._pos[2] : je, "number" !== typeof ee ? le._pos : (le._pos = [ee, Qe, je], "undefined" !== typeof le.ctx.listener.positionX ? (le.ctx.listener.positionX.setTargetAtTime(le._pos[0], Howler.ctx.currentTime, .1), le.ctx.listener.positionY.setTargetAtTime(le._pos[1], Howler.ctx.currentTime, .1), le.ctx.listener.positionZ.setTargetAtTime(le._pos[2], Howler.ctx.currentTime, .1)) : le.ctx.listener.setPosition(le._pos[0], le._pos[1], le._pos[2]), le)) : le
      }, HowlerGlobal.prototype.orientation = function(ee, Qe, je, le, Me, ae) {
        var Re = this;
        if (!Re.ctx || !Re.ctx.listener) return Re;
        var ne = Re._orientation;
        return Qe = "number" !== typeof Qe ? ne[1] : Qe, je = "number" !== typeof je ? ne[2] : je, le = "number" !== typeof le ? ne[3] : le, Me = "number" !== typeof Me ? ne[4] : Me, ae = "number" !== typeof ae ? ne[5] : ae, "number" !== typeof ee ? ne : (Re._orientation = [ee, Qe, je, le, Me, ae], "undefined" !== typeof Re.ctx.listener.forwardX ? (Re.ctx.listener.forwardX.setTargetAtTime(ee, Howler.ctx.currentTime, .1), Re.ctx.listener.forwardY.setTargetAtTime(Qe, Howler.ctx.currentTime, .1), Re.ctx.listener.forwardZ.setTargetAtTime(je, Howler.ctx.currentTime, .1), Re.ctx.listener.upX.setTargetAtTime(le, Howler.ctx.currentTime, .1), Re.ctx.listener.upY.setTargetAtTime(Me, Howler.ctx.currentTime, .1), Re.ctx.listener.upZ.setTargetAtTime(ae, Howler.ctx.currentTime, .1)) : Re.ctx.listener.setOrientation(ee, Qe, je, le, Me, ae), Re)
      }, Howl.prototype.init = (ee = Howl.prototype.init, function(Qe) {
        var je = this;
        return je._orientation = Qe.orientation || [1, 0, 0], je._stereo = Qe.stereo || null, je._pos = Qe.pos || null, je._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Qe.coneInnerAngle ? Qe.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Qe.coneOuterAngle ? Qe.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Qe.coneOuterGain ? Qe.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Qe.distanceModel ? Qe.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Qe.maxDistance ? Qe.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Qe.panningModel ? Qe.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Qe.refDistance ? Qe.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Qe.rolloffFactor ? Qe.rolloffFactor : 1
        }, je._onstereo = Qe.onstereo ? [{
          pK: Qe.onstereo
        }] : [], je._onpos = Qe.onpos ? [{
          pK: Qe.onpos
        }] : [], je._onorientation = Qe.onorientation ? [{
          pK: Qe.onorientation
        }] : [], ee.call(this, Qe)
      }), Howl.prototype.stereo = function(ee, je) {
        var le = this;
        if (!le._webAudio) return le;
        if ("loaded" !== le._state) return le._queue.push({
          event: "stereo",
          action: function() {
            le.stereo(ee, je)
          }
        }), le;
        var Me = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof je) {
          if ("number" !== typeof ee) return le._stereo;
          le._stereo = ee, le._pos = [ee, 0, 0]
        }
        for (var ae = le._getSoundIds(je), Re = 0; Re < ae.length; Re++) {
          var ne = le._soundById(ae[Re]);
          if (ne) {
            if ("number" !== typeof ee) return ne._stereo;
            ne._stereo = ee, ne._pos = [ee, 0, 0], ne._node && (ne._pannerAttr.panningModel = "equalpower", ne._panner && ne._panner.pan || Qe(ne, Me), "spatial" === Me ? "undefined" !== typeof ne._panner.positionX ? (ne._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime), ne._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), ne._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : ne._panner.setPosition(ee, 0, 0) : ne._panner.pan.setValueAtTime(ee, Howler.ctx.currentTime)), le._emit("stereo", ne._id)
          }
        }
        return le
      }, Howl.prototype.pos = function(ee, je, le, Me) {
        var ae = this;
        if (!ae._webAudio) return ae;
        if ("loaded" !== ae._state) return ae._queue.push({
          event: "pos",
          action: function() {
            ae.pos(ee, je, le, Me)
          }
        }), ae;
        if (je = "number" !== typeof je ? 0 : je, le = "number" !== typeof le ? -.5 : le, "undefined" === typeof Me) {
          if ("number" !== typeof ee) return ae._pos;
          ae._pos = [ee, je, le]
        }
        for (var Re = ae._getSoundIds(Me), ne = 0; ne < Re.length; ne++) {
          var Ye = ae._soundById(Re[ne]);
          if (Ye) {
            if ("number" !== typeof ee) return Ye._pos;
            Ye._pos = [ee, je, le], Ye._node && (Ye._panner && !Ye._panner.pan || Qe(Ye, "spatial"), "undefined" !== typeof Ye._panner.positionX ? (Ye._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime), Ye._panner.positionY.setValueAtTime(je, Howler.ctx.currentTime), Ye._panner.positionZ.setValueAtTime(le, Howler.ctx.currentTime)) : Ye._panner.setPosition(ee, je, le)), ae._emit("pos", Ye._id)
          }
        }
        return ae
      }, Howl.prototype.orientation = function(ee, je, le, Me) {
        var ae = this;
        if (!ae._webAudio) return ae;
        if ("loaded" !== ae._state) return ae._queue.push({
          event: "orientation",
          action: function() {
            ae.orientation(ee, je, le, Me)
          }
        }), ae;
        if (je = "number" !== typeof je ? ae._orientation[1] : je, le = "number" !== typeof le ? ae._orientation[2] : le, "undefined" === typeof Me) {
          if ("number" !== typeof ee) return ae._orientation;
          ae._orientation = [ee, je, le]
        }
        for (var Re = ae._getSoundIds(Me), ne = 0; ne < Re.length; ne++) {
          var Ye = ae._soundById(Re[ne]);
          if (Ye) {
            if ("number" !== typeof ee) return Ye._orientation;
            Ye._orientation = [ee, je, le], Ye._node && (Ye._panner || (Ye._pos || (Ye._pos = ae._pos || [0, 0, -.5]), Qe(Ye, "spatial")), "undefined" !== typeof Ye._panner.orientationX ? (Ye._panner.orientationX.setValueAtTime(ee, Howler.ctx.currentTime), Ye._panner.orientationY.setValueAtTime(je, Howler.ctx.currentTime), Ye._panner.orientationZ.setValueAtTime(le, Howler.ctx.currentTime)) : Ye._panner.setOrientation(ee, je, le)), ae._emit("orientation", Ye._id)
          }
        }
        return ae
      }, Howl.prototype.pannerAttr = function() {
        var ee, je, le, Me = this,
          ae = arguments;
        if (!Me._webAudio) return Me;
        if (0 === ae.length) return Me._pannerAttr;
        if (1 === ae.length) {
          if ("object" !== typeof ae[0]) return (le = Me._soundById(parseInt(ae[0], 10))) ? le._pannerAttr : Me._pannerAttr;
          ee = ae[0], "undefined" === typeof je && (ee.pannerAttr || (ee.pannerAttr = {
            coneInnerAngle: ee.coneInnerAngle,
            coneOuterAngle: ee.coneOuterAngle,
            coneOuterGain: ee.coneOuterGain,
            distanceModel: ee.distanceModel,
            maxDistance: ee.maxDistance,
            refDistance: ee.refDistance,
            rolloffFactor: ee.rolloffFactor,
            panningModel: ee.panningModel
          }), Me._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ee.pannerAttr.coneInnerAngle ? ee.pannerAttr.coneInnerAngle : Me._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ee.pannerAttr.coneOuterAngle ? ee.pannerAttr.coneOuterAngle : Me._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ee.pannerAttr.coneOuterGain ? ee.pannerAttr.coneOuterGain : Me._coneOuterGain,
            distanceModel: "undefined" !== typeof ee.pannerAttr.distanceModel ? ee.pannerAttr.distanceModel : Me._distanceModel,
            maxDistance: "undefined" !== typeof ee.pannerAttr.maxDistance ? ee.pannerAttr.maxDistance : Me._maxDistance,
            refDistance: "undefined" !== typeof ee.pannerAttr.refDistance ? ee.pannerAttr.refDistance : Me._refDistance,
            rolloffFactor: "undefined" !== typeof ee.pannerAttr.rolloffFactor ? ee.pannerAttr.rolloffFactor : Me._rolloffFactor,
            panningModel: "undefined" !== typeof ee.pannerAttr.panningModel ? ee.pannerAttr.panningModel : Me._panningModel
          })
        } else 2 === ae.length && (ee = ae[0], je = parseInt(ae[1], 10));
        for (var Re = Me._getSoundIds(je), ne = 0; ne < Re.length; ne++)
          if (le = Me._soundById(Re[ne])) {
            var Ye = le._pannerAttr;
            Ye = {
              coneInnerAngle: "undefined" !== typeof ee.coneInnerAngle ? ee.coneInnerAngle : Ye.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ee.coneOuterAngle ? ee.coneOuterAngle : Ye.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ee.coneOuterGain ? ee.coneOuterGain : Ye.coneOuterGain,
              distanceModel: "undefined" !== typeof ee.distanceModel ? ee.distanceModel : Ye.distanceModel,
              maxDistance: "undefined" !== typeof ee.maxDistance ? ee.maxDistance : Ye.maxDistance,
              refDistance: "undefined" !== typeof ee.refDistance ? ee.refDistance : Ye.refDistance,
              rolloffFactor: "undefined" !== typeof ee.rolloffFactor ? ee.rolloffFactor : Ye.rolloffFactor,
              panningModel: "undefined" !== typeof ee.panningModel ? ee.panningModel : Ye.panningModel
            };
            var re = le._panner;
            re ? (re.coneInnerAngle = Ye.coneInnerAngle, re.coneOuterAngle = Ye.coneOuterAngle, re.coneOuterGain = Ye.coneOuterGain, re.distanceModel = Ye.distanceModel, re.maxDistance = Ye.maxDistance, re.refDistance = Ye.refDistance, re.rolloffFactor = Ye.rolloffFactor, re.panningModel = Ye.panningModel) : (le._pos || (le._pos = Me._pos || [0, 0, -.5]), Qe(le, "spatial"))
          } return Me
      }, Sound.prototype.init = function(ee) {
        return function() {
          var Qe = this,
            je = Qe._parent;
          Qe._orientation = je._orientation, Qe._stereo = je._stereo, Qe._pos = je._pos, Qe._pannerAttr = je._pannerAttr, ee.call(this), Qe._stereo ? je.stereo(Qe._stereo) : Qe._pos && je.pos(Qe._pos[0], Qe._pos[1], Qe._pos[2], Qe._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ee) {
        return function() {
          var Qe = this,
            je = Qe._parent;
          return Qe._orientation = je._orientation, Qe._stereo = je._stereo, Qe._pos = je._pos, Qe._pannerAttr = je._pannerAttr, Qe._stereo ? je.stereo(Qe._stereo) : Qe._pos ? je.pos(Qe._pos[0], Qe._pos[1], Qe._pos[2], Qe._id) : Qe._panner && (Qe._panner.disconnect(0), Qe._panner = void 0, je._refreshBuffer(Qe)), ee.call(this)
        }
      }(Sound.prototype.reset);
      var Qe = function(ee, Qe) {
        "spatial" === (Qe = Qe || "spatial") ? (ee._panner = Howler.ctx.createPanner(), ee._panner.coneInnerAngle = ee._pannerAttr.coneInnerAngle, ee._panner.coneOuterAngle = ee._pannerAttr.coneOuterAngle, ee._panner.coneOuterGain = ee._pannerAttr.coneOuterGain, ee._panner.distanceModel = ee._pannerAttr.distanceModel, ee._panner.maxDistance = ee._pannerAttr.maxDistance, ee._panner.refDistance = ee._pannerAttr.refDistance, ee._panner.rolloffFactor = ee._pannerAttr.rolloffFactor, ee._panner.panningModel = ee._pannerAttr.panningModel, "undefined" !== typeof ee._panner.positionX ? (ee._panner.positionX.setValueAtTime(ee._pos[0], Howler.ctx.currentTime), ee._panner.positionY.setValueAtTime(ee._pos[1], Howler.ctx.currentTime), ee._panner.positionZ.setValueAtTime(ee._pos[2], Howler.ctx.currentTime)) : ee._panner.setPosition(ee._pos[0], ee._pos[1], ee._pos[2]), "undefined" !== typeof ee._panner.orientationX ? (ee._panner.orientationX.setValueAtTime(ee._orientation[0], Howler.ctx.currentTime), ee._panner.orientationY.setValueAtTime(ee._orientation[1], Howler.ctx.currentTime), ee._panner.orientationZ.setValueAtTime(ee._orientation[2], Howler.ctx.currentTime)) : ee._panner.setOrientation(ee._orientation[0], ee._orientation[1], ee._orientation[2])) : (ee._panner = Howler.ctx.createStereoPanner(), ee._panner.pan.setValueAtTime(ee._stereo, Howler.ctx.currentTime)), ee._panner.connect(ee._node), ee.yK || ee._parent.pause(ee._id, !0).play(ee._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);