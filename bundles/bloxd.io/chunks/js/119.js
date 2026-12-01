/*! For license information please see 1zrnn8.119.c27f8f57.chunk.js.LICENSE.txt */
export const id = 119;
export const ids = [119];
export const modules = {
  6021: (ee, Me, Pe) => {
    var Be;
    ! function() {
      var fe = function() {
        this.init()
      };
      fe.prototype = {
        init: function() {
          var ee = this || Ee;
          return ee._counter = 1e3, ee._html5AudioPool = [], ee.html5PoolSize = 10, ee._codecs = {}, ee._howls = [], ee._muted = !1, ee._volume = 1, ee._canPlayEvent = "canplaythrough", ee._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ee.masterGain = null, ee.noAudio = !1, ee.usingWebAudio = !0, ee.autoSuspend = !0, ee.ctx = null, ee.autoUnlock = !0, ee._setup(), ee
        },
        volume: function(ee) {
          var Me = this || Ee;
          if (ee = parseFloat(ee), Me.ctx || ie(), "undefined" !== typeof ee && ee >= 0 && ee <= 1) {
            if (Me._volume = ee, Me._muted) return Me;
            Me.usingWebAudio && Me.masterGain.gain.setValueAtTime(ee, Ee.ctx.currentTime);
            for (var Pe = 0; Pe < Me._howls.length; Pe++)
              if (!Me._howls[Pe]._webAudio)
                for (var Be = Me._howls[Pe]._getSoundIds(), fe = 0; fe < Be.length; fe++) {
                  var Ne = Me._howls[Pe]._soundById(Be[fe]);
                  Ne && Ne._node && (Ne._node.volume = Ne._volume * ee)
                }
            return Me
          }
          return Me._volume
        },
        mute: function(ee) {
          var Me = this || Ee;
          Me.ctx || ie(), Me._muted = ee, Me.usingWebAudio && Me.masterGain.gain.setValueAtTime(ee ? 0 : Me._volume, Ee.ctx.currentTime);
          for (var Pe = 0; Pe < Me._howls.length; Pe++)
            if (!Me._howls[Pe]._webAudio)
              for (var Be = Me._howls[Pe]._getSoundIds(), fe = 0; fe < Be.length; fe++) {
                var Ne = Me._howls[Pe]._soundById(Be[fe]);
                Ne && Ne._node && (Ne._node.muted = !!ee || Ne._muted)
              }
          return Me
        },
        stop: function() {
          for (var ee = this || Ee, Me = 0; Me < ee._howls.length; Me++) ee._howls[Me].stop();
          return ee
        },
        unload: function() {
          for (var ee = this || Ee, Me = ee._howls.length - 1; Me >= 0; Me--) ee._howls[Me].unload();
          return ee.usingWebAudio && ee.ctx && "undefined" !== typeof ee.ctx.close && (ee.ctx.close(), ee.ctx = null, ie()), ee
        },
        codecs: function(ee) {
          return (this || Ee)._codecs[ee.replace(/^x-/, "")]
        },
        _setup: function() {
          var ee = this || Ee;
          if (ee.state = ee.ctx && ee.ctx.state || "suspended", ee._autoSuspend(), !ee.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ee._canPlayEvent = "canplay")
            } catch (Me) {
              ee.noAudio = !0
            } else ee.noAudio = !0;
          try {
            (new Audio).muted && (ee.noAudio = !0)
          } catch (Me) {}
          return ee.noAudio || ee._setupCodecs(), ee
        },
        _setupCodecs: function() {
          var ee = this || Ee,
            Me = null;
          try {
            Me = "undefined" !== typeof Audio ? new Audio : null
          } catch (Ue) {
            return ee
          }
          if (!Me || "function" !== typeof Me.canPlayType) return ee;
          var Pe = Me.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Be = ee._navigator ? ee._navigator.userAgent : "",
            fe = Be.match(/OPR\/([0-6].)/g),
            Ne = fe && parseInt(fe[0].split("/")[1], 10) < 33,
            Qe = -1 !== Be.indexOf("Safari") && -1 === Be.indexOf("Chrome"),
            Fe = Be.match(/Version\/(.*?) /),
            ge = Qe && Fe && parseInt(Fe[1], 10) < 15;
          return ee._codecs = {
            mp3: !(Ne || !Pe && !Me.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Pe,
            opus: !!Me.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Me.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Me.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Me.canPlayType('audio/wav; codecs="1"') || Me.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Me.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Me.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Me.canPlayType("audio/x-m4a;") || Me.canPlayType("audio/m4a;") || Me.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Me.canPlayType("audio/x-m4b;") || Me.canPlayType("audio/m4b;") || Me.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Me.canPlayType("audio/x-mp4;") || Me.canPlayType("audio/mp4;") || Me.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(ge || !Me.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(ge || !Me.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Me.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Me.canPlayType("audio/x-flac;") || Me.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ee
        },
        _unlockAudio: function() {
          var ee = this || Ee;
          if (!ee._audioUnlocked && ee.ctx) {
            ee._audioUnlocked = !1, ee.autoUnlock = !1, ee._mobileUnloaded || 44100 === ee.ctx.sampleRate || (ee._mobileUnloaded = !0, ee.unload()), ee._scratchBuffer = ee.ctx.createBuffer(1, 1, 22050);
            var Me = function(Pe) {
              for (; ee._html5AudioPool.length < ee.html5PoolSize;) try {
                var Be = new Audio;
                Be._unlocked = !0, ee._releaseHtml5Audio(Be)
              } catch (Pe) {
                ee.noAudio = !0;
                break
              }
              for (var fe = 0; fe < ee._howls.length; fe++)
                if (!ee._howls[fe]._webAudio)
                  for (var Ee = ee._howls[fe]._getSoundIds(), Ne = 0; Ne < Ee.length; Ne++) {
                    var Qe = ee._howls[fe]._soundById(Ee[Ne]);
                    Qe && Qe._node && !Qe._node._unlocked && (Qe._node._unlocked = !0, Qe._node.load())
                  }
              ee._autoResume();
              var Fe = ee.ctx.createBufferSource();
              Fe.buffer = ee._scratchBuffer, Fe.connect(ee.ctx.destination), "undefined" === typeof Fe.start ? Fe.noteOn(0) : Fe.start(0), "function" === typeof ee.ctx.resume && ee.ctx.resume(), Fe.onended = function() {
                Fe.disconnect(0), ee._audioUnlocked = !0, document.removeEventListener("touchstart", Me, !0), document.removeEventListener("touchend", Me, !0), document.removeEventListener("click", Me, !0), document.removeEventListener("keydown", Me, !0);
                for (var Pe = 0; Pe < ee._howls.length; Pe++) ee._howls[Pe]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Me, !0), document.addEventListener("touchend", Me, !0), document.addEventListener("click", Me, !0), document.addEventListener("keydown", Me, !0), ee
          }
        },
        _obtainHtml5Audio: function() {
          var ee = this || Ee;
          if (ee._html5AudioPool.length) return ee._html5AudioPool.pop();
          var Me = (new Audio).play();
          return Me && "undefined" !== typeof Promise && (Me instanceof Promise || "function" === typeof Me.then) && Me.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ee) {
          var Me = this || Ee;
          return ee._unlocked && Me._html5AudioPool.push(ee), Me
        },
        _autoSuspend: function() {
          var ee = this;
          if (ee.autoSuspend && ee.ctx && "undefined" !== typeof ee.ctx.suspend && Ee.usingWebAudio) {
            for (var Me = 0; Me < ee._howls.length; Me++)
              if (ee._howls[Me]._webAudio)
                for (var Pe = 0; Pe < ee._howls[Me]._sounds.length; Pe++)
                  if (!ee._howls[Me]._sounds[Pe].rK) return ee;
            return ee._suspendTimer && clearTimeout(ee._suspendTimer), ee._suspendTimer = setTimeout((function() {
              if (ee.autoSuspend) {
                ee._suspendTimer = null, ee.state = "suspending";
                var Me = function() {
                  ee.state = "suspended", ee._resumeAfterSuspend && (delete ee._resumeAfterSuspend, ee._autoResume())
                };
                ee.ctx.suspend().then(Me, Me)
              }
            }), 3e4), ee
          }
        },
        _autoResume: function() {
          var ee = this;
          if (ee.ctx && "undefined" !== typeof ee.ctx.resume && Ee.usingWebAudio) return "running" === ee.state && "interrupted" !== ee.ctx.state && ee._suspendTimer ? (clearTimeout(ee._suspendTimer), ee._suspendTimer = null) : "suspended" === ee.state || "running" === ee.state && "interrupted" === ee.ctx.state ? (ee.ctx.resume().then((function() {
            ee.state = "running";
            for (var Me = 0; Me < ee._howls.length; Me++) ee._howls[Me]._emit("resume")
          })), ee._suspendTimer && (clearTimeout(ee._suspendTimer), ee._suspendTimer = null)) : "suspending" === ee.state && (ee._resumeAfterSuspend = !0), ee
        }
      };
      var Ee = new fe,
        Ne = function(ee) {
          ee.src && 0 !== ee.src.length ? this.init(ee) : console.error("An array of source files must be passed with any new Howl.")
        };
      Ne.prototype = {
        init: function(ee) {
          var Me = this;
          return Ee.ctx || ie(), Me._autoplay = ee.autoplay || !1, Me._format = "string" !== typeof ee.format ? ee.format : [ee.format], Me._html5 = ee.html5 || !1, Me._muted = ee.mute || !1, Me._loop = ee.loop || !1, Me._pool = ee.pool || 5, Me._preload = "boolean" !== typeof ee.preload && "metadata" !== ee.preload || ee.preload, Me._rate = ee.rate || 1, Me._sprite = ee.sprite || {}, Me._src = "string" !== typeof ee.src ? ee.src : [ee.src], Me._volume = void 0 !== ee.volume ? ee.volume : 1, Me._xhr = {
            method: ee.xhr && ee.xhr.method ? ee.xhr.method : "GET",
            headers: ee.xhr && ee.xhr.headers ? ee.xhr.headers : null,
            withCredentials: !(!ee.xhr || !ee.xhr.withCredentials) && ee.xhr.withCredentials
          }, Me._duration = 0, Me._state = "unloaded", Me._sounds = [], Me._endTimers = {}, Me._queue = [], Me._playLock = !1, Me._onend = ee.onend ? [{
            PK: ee.onend
          }] : [], Me._onfade = ee.onfade ? [{
            PK: ee.onfade
          }] : [], Me._onload = ee.onload ? [{
            PK: ee.onload
          }] : [], Me._onloaderror = ee.onloaderror ? [{
            PK: ee.onloaderror
          }] : [], Me._onplayerror = ee.onplayerror ? [{
            PK: ee.onplayerror
          }] : [], Me._onpause = ee.onpause ? [{
            PK: ee.onpause
          }] : [], Me._onplay = ee.onplay ? [{
            PK: ee.onplay
          }] : [], Me._onstop = ee.onstop ? [{
            PK: ee.onstop
          }] : [], Me._onmute = ee.onmute ? [{
            PK: ee.onmute
          }] : [], Me._onvolume = ee.onvolume ? [{
            PK: ee.onvolume
          }] : [], Me._onrate = ee.onrate ? [{
            PK: ee.onrate
          }] : [], Me._onseek = ee.onseek ? [{
            PK: ee.onseek
          }] : [], Me._onunlock = ee.onunlock ? [{
            PK: ee.onunlock
          }] : [], Me._onresume = [], Me._webAudio = Ee.usingWebAudio && !Me._html5, "undefined" !== typeof Ee.ctx && Ee.ctx && Ee.autoUnlock && Ee._unlockAudio(), Ee._howls.push(Me), Me._autoplay && Me._queue.push({
            event: "play",
            action: function() {
              Me.play()
            }
          }), Me._preload && "none" !== Me._preload && Me.load(), Me
        },
        load: function() {
          var ee = this,
            Me = null;
          if (Ee.noAudio) ee._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ee._src && (ee._src = [ee._src]);
            for (var Pe = 0; Pe < ee._src.length; Pe++) {
              var Be, fe;
              if (ee._format && ee._format[Pe]) Be = ee._format[Pe];
              else {
                if ("string" !== typeof(fe = ee._src[Pe])) {
                  ee._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Be = /^data:audio\/([^;,]+);/i.exec(fe)) || (Be = /\.([^.]+)$/.exec(fe.split("?", 1)[0])), Be && (Be = Be[1].toLowerCase())
              }
              if (Be || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Be && Ee.codecs(Be)) {
                Me = ee._src[Pe];
                break
              }
            }
            if (Me) return ee._src = Me, ee._state = "loading", "https:" === window.location.protocol && "http:" === Me.slice(0, 5) && (ee._html5 = !0, ee._webAudio = !1), new Qe(ee), ee._webAudio && ge(ee), ee;
            ee._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ee, Me) {
          var Pe = this,
            Be = null;
          if ("number" === typeof ee) Be = ee, ee = null;
          else {
            if ("string" === typeof ee && "loaded" === Pe._state && !Pe._sprite[ee]) return null;
            if ("undefined" === typeof ee && (ee = "__default", !Pe._playLock)) {
              for (var fe = 0, Ne = 0; Ne < Pe._sounds.length; Ne++) Pe._sounds[Ne].rK && !Pe._sounds[Ne]._ended && (fe++, Be = Pe._sounds[Ne]._id);
              1 === fe ? ee = null : Be = null
            }
          }
          var Qe = Be ? Pe._soundById(Be) : Pe._inactiveSound();
          if (!Qe) return null;
          if (Be && !ee && (ee = Qe._sprite || "__default"), "loaded" !== Pe._state) {
            Qe._sprite = ee, Qe._ended = !1;
            var Fe = Qe._id;
            return Pe._queue.push({
              event: "play",
              action: function() {
                Pe.play(Fe)
              }
            }), Fe
          }
          if (Be && !Qe.rK) return Me || Pe._loadQueue("play"), Qe._id;
          Pe._webAudio && Ee._autoResume();
          var ge = Math.max(0, Qe._seek > 0 ? Qe._seek : Pe._sprite[ee][0] / 1e3),
            Ue = Math.max(0, (Pe._sprite[ee][0] + Pe._sprite[ee][1]) / 1e3 - ge),
            Ke = 1e3 * Ue / Math.abs(Qe._rate),
            ke = Pe._sprite[ee][0] / 1e3,
            ie = (Pe._sprite[ee][0] + Pe._sprite[ee][1]) / 1e3;
          Qe._sprite = ee, Qe._ended = !1;
          var de = function() {
            Qe.rK = !1, Qe._seek = ge, Qe._start = ke, Qe._stop = ie, Qe._loop = !(!Qe._loop && !Pe._sprite[ee][2])
          };
          if (!(ge >= ie)) {
            var me = Qe._node;
            if (Pe._webAudio) {
              var Oe = function() {
                Pe._playLock = !1, de(), Pe._refreshBuffer(Qe);
                var ee = Qe._muted || Pe._muted ? 0 : Qe._volume;
                me.gain.setValueAtTime(ee, Ee.ctx.currentTime), Qe._playStart = Ee.ctx.currentTime, "undefined" === typeof me.bufferSource.start ? Qe._loop ? me.bufferSource.noteGrainOn(0, ge, 86400) : me.bufferSource.noteGrainOn(0, ge, Ue) : Qe._loop ? me.bufferSource.start(0, ge, 86400) : me.bufferSource.start(0, ge, Ue), Ke !== 1 / 0 && (Pe._endTimers[Qe._id] = setTimeout(Pe._ended.bind(Pe, Qe), Ke)), Me || setTimeout((function() {
                  Pe._emit("play", Qe._id), Pe._loadQueue()
                }), 0)
              };
              "running" === Ee.state && "interrupted" !== Ee.ctx.state ? Oe() : (Pe._playLock = !0, Pe.once("resume", Oe), Pe._clearTimer(Qe._id))
            } else {
              var Re = function() {
                me.currentTime = ge, me.muted = Qe._muted || Pe._muted || Ee._muted || me.muted, me.volume = Qe._volume * Ee.volume(), me.playbackRate = Qe._rate;
                try {
                  var Be = me.play();
                  if (Be && "undefined" !== typeof Promise && (Be instanceof Promise || "function" === typeof Be.then) ? (Pe._playLock = !0, de(), Be.then((function() {
                      Pe._playLock = !1, me._unlocked = !0, Me ? Pe._loadQueue() : Pe._emit("play", Qe._id)
                    })).catch((function() {
                      Pe._playLock = !1, Pe._emit("playerror", Qe._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Qe._ended = !0, Qe.rK = !0
                    }))) : Me || (Pe._playLock = !1, de(), Pe._emit("play", Qe._id)), me.playbackRate = Qe._rate, me.paused) return void Pe._emit("playerror", Qe._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ee || Qe._loop ? Pe._endTimers[Qe._id] = setTimeout(Pe._ended.bind(Pe, Qe), Ke) : (Pe._endTimers[Qe._id] = function() {
                    Pe._ended(Qe), me.removeEventListener("ended", Pe._endTimers[Qe._id], !1)
                  }, me.addEventListener("ended", Pe._endTimers[Qe._id], !1))
                } catch (fe) {
                  Pe._emit("playerror", Qe._id, fe)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === me.src && (me.src = Pe._src, me.load());
              var ue = window && window.ejecta || !me.readyState && Ee._navigator.isCocoonJS;
              if (me.readyState >= 3 || ue) Re();
              else {
                Pe._playLock = !0, Pe._state = "loading";
                var Ze = function() {
                  Pe._state = "loaded", Re(), me.removeEventListener(Ee._canPlayEvent, Ze, !1)
                };
                me.addEventListener(Ee._canPlayEvent, Ze, !1), Pe._clearTimer(Qe._id)
              }
            }
            return Qe._id
          }
          Pe._ended(Qe)
        },
        pause: function(ee) {
          var Me = this;
          if ("loaded" !== Me._state || Me._playLock) return Me._queue.push({
            event: "pause",
            action: function() {
              Me.pause(ee)
            }
          }), Me;
          for (var Pe = Me._getSoundIds(ee), Be = 0; Be < Pe.length; Be++) {
            Me._clearTimer(Pe[Be]);
            var fe = Me._soundById(Pe[Be]);
            if (fe && !fe.rK && (fe._seek = Me.seek(Pe[Be]), fe._rateSeek = 0, fe.rK = !0, Me._stopFade(Pe[Be]), fe._node))
              if (Me._webAudio) {
                if (!fe._node.bufferSource) continue;
                "undefined" === typeof fe._node.bufferSource.stop ? fe._node.bufferSource.noteOff(0) : fe._node.bufferSource.stop(0), Me._cleanBuffer(fe._node)
              } else isNaN(fe._node.duration) && fe._node.duration !== 1 / 0 || fe._node.pause();
            arguments[1] || Me._emit("pause", fe ? fe._id : null)
          }
          return Me
        },
        stop: function(ee, Me) {
          var Pe = this;
          if ("loaded" !== Pe._state || Pe._playLock) return Pe._queue.push({
            event: "stop",
            action: function() {
              Pe.stop(ee)
            }
          }), Pe;
          for (var Be = Pe._getSoundIds(ee), fe = 0; fe < Be.length; fe++) {
            Pe._clearTimer(Be[fe]);
            var Ee = Pe._soundById(Be[fe]);
            Ee && (Ee._seek = Ee._start || 0, Ee._rateSeek = 0, Ee.rK = !0, Ee._ended = !0, Pe._stopFade(Be[fe]), Ee._node && (Pe._webAudio ? Ee._node.bufferSource && ("undefined" === typeof Ee._node.bufferSource.stop ? Ee._node.bufferSource.noteOff(0) : Ee._node.bufferSource.stop(0), Pe._cleanBuffer(Ee._node)) : isNaN(Ee._node.duration) && Ee._node.duration !== 1 / 0 || (Ee._node.currentTime = Ee._start || 0, Ee._node.pause(), Ee._node.duration === 1 / 0 && Pe._clearSound(Ee._node))), Me || Pe._emit("stop", Ee._id))
          }
          return Pe
        },
        mute: function(ee, Me) {
          var Pe = this;
          if ("loaded" !== Pe._state || Pe._playLock) return Pe._queue.push({
            event: "mute",
            action: function() {
              Pe.mute(ee, Me)
            }
          }), Pe;
          if ("undefined" === typeof Me) {
            if ("boolean" !== typeof ee) return Pe._muted;
            Pe._muted = ee
          }
          for (var Be = Pe._getSoundIds(Me), fe = 0; fe < Be.length; fe++) {
            var Ne = Pe._soundById(Be[fe]);
            Ne && (Ne._muted = ee, Ne._interval && Pe._stopFade(Ne._id), Pe._webAudio && Ne._node ? Ne._node.gain.setValueAtTime(ee ? 0 : Ne._volume, Ee.ctx.currentTime) : Ne._node && (Ne._node.muted = !!Ee._muted || ee), Pe._emit("mute", Ne._id))
          }
          return Pe
        },
        volume: function() {
          var ee, Me, Pe, Be = this,
            fe = arguments;
          if (0 === fe.length) return Be._volume;
          if (1 === fe.length || 2 === fe.length && "undefined" === typeof fe[1] ? Be._getSoundIds().indexOf(fe[0]) >= 0 ? Me = parseInt(fe[0], 10) : ee = parseFloat(fe[0]) : fe.length >= 2 && (ee = parseFloat(fe[0]), Me = parseInt(fe[1], 10)), !("undefined" !== typeof ee && ee >= 0 && ee <= 1)) return (Pe = Me ? Be._soundById(Me) : Be._sounds[0]) ? Pe._volume : 0;
          if ("loaded" !== Be._state || Be._playLock) return Be._queue.push({
            event: "volume",
            action: function() {
              Be.volume.apply(Be, fe)
            }
          }), Be;
          "undefined" === typeof Me && (Be._volume = ee), Me = Be._getSoundIds(Me);
          for (var Ne = 0; Ne < Me.length; Ne++)(Pe = Be._soundById(Me[Ne])) && (Pe._volume = ee, fe[2] || Be._stopFade(Me[Ne]), Be._webAudio && Pe._node && !Pe._muted ? Pe._node.gain.setValueAtTime(ee, Ee.ctx.currentTime) : Pe._node && !Pe._muted && (Pe._node.volume = ee * Ee.volume()), Be._emit("volume", Pe._id));
          return Be
        },
        fade: function(ee, Me, Pe, Be) {
          var fe = this;
          if ("loaded" !== fe._state || fe._playLock) return fe._queue.push({
            event: "fade",
            action: function() {
              fe.fade(ee, Me, Pe, Be)
            }
          }), fe;
          ee = Math.min(Math.max(0, parseFloat(ee)), 1), Me = Math.min(Math.max(0, parseFloat(Me)), 1), Pe = parseFloat(Pe), fe.volume(ee, Be);
          for (var Ne = fe._getSoundIds(Be), Qe = 0; Qe < Ne.length; Qe++) {
            var Fe = fe._soundById(Ne[Qe]);
            if (Fe) {
              if (Be || fe._stopFade(Ne[Qe]), fe._webAudio && !Fe._muted) {
                var ge = Ee.ctx.currentTime,
                  Ue = ge + Pe / 1e3;
                Fe._volume = ee, Fe._node.gain.setValueAtTime(ee, ge), Fe._node.gain.linearRampToValueAtTime(Me, Ue)
              }
              fe._startFadeInterval(Fe, ee, Me, Pe, Ne[Qe], "undefined" === typeof Be)
            }
          }
          return fe
        },
        _startFadeInterval: function(ee, Me, Pe, Be, fe, Ee) {
          var Ne = this,
            Qe = Me,
            Fe = Pe - Me,
            ge = Math.abs(Fe / .01),
            Ue = Math.max(4, ge > 0 ? Be / ge : Be),
            Ke = Date.now();
          ee._fadeTo = Pe, ee._interval = setInterval((function() {
            var fe = (Date.now() - Ke) / Be;
            Ke = Date.now(), Qe += Fe * fe, Qe = Math.round(100 * Qe) / 100, Qe = Fe < 0 ? Math.max(Pe, Qe) : Math.min(Pe, Qe), Ne._webAudio ? ee._volume = Qe : Ne.volume(Qe, ee._id, !0), Ee && (Ne._volume = Qe), (Pe < Me && Qe <= Pe || Pe > Me && Qe >= Pe) && (clearInterval(ee._interval), ee._interval = null, ee._fadeTo = null, Ne.volume(Pe, ee._id), Ne._emit("fade", ee._id))
          }), Ue)
        },
        _stopFade: function(ee) {
          var Me = this,
            Pe = Me._soundById(ee);
          return Pe && Pe._interval && (Me._webAudio && Pe._node.gain.cancelScheduledValues(Ee.ctx.currentTime), clearInterval(Pe._interval), Pe._interval = null, Me.volume(Pe._fadeTo, ee), Pe._fadeTo = null, Me._emit("fade", ee)), Me
        },
        loop: function() {
          var ee, Me, Pe, Be = this,
            fe = arguments;
          if (0 === fe.length) return Be._loop;
          if (1 === fe.length) {
            if ("boolean" !== typeof fe[0]) return !!(Pe = Be._soundById(parseInt(fe[0], 10))) && Pe._loop;
            ee = fe[0], Be._loop = ee
          } else 2 === fe.length && (ee = fe[0], Me = parseInt(fe[1], 10));
          for (var Ee = Be._getSoundIds(Me), Ne = 0; Ne < Ee.length; Ne++)(Pe = Be._soundById(Ee[Ne])) && (Pe._loop = ee, Be._webAudio && Pe._node && Pe._node.bufferSource && (Pe._node.bufferSource.loop = ee, ee && (Pe._node.bufferSource.loopStart = Pe._start || 0, Pe._node.bufferSource.loopEnd = Pe._stop, Be.playing(Ee[Ne]) && (Be.pause(Ee[Ne], !0), Be.play(Ee[Ne], !0)))));
          return Be
        },
        rate: function() {
          var ee, Me, Pe, Be = this,
            fe = arguments;
          if (0 === fe.length) Me = Be._sounds[0]._id;
          else if (1 === fe.length) {
            Be._getSoundIds().indexOf(fe[0]) >= 0 ? Me = parseInt(fe[0], 10) : ee = parseFloat(fe[0])
          } else 2 === fe.length && (ee = parseFloat(fe[0]), Me = parseInt(fe[1], 10));
          if ("number" !== typeof ee) return (Pe = Be._soundById(Me)) ? Pe._rate : Be._rate;
          if ("loaded" !== Be._state || Be._playLock) return Be._queue.push({
            event: "rate",
            action: function() {
              Be.rate.apply(Be, fe)
            }
          }), Be;
          "undefined" === typeof Me && (Be._rate = ee), Me = Be._getSoundIds(Me);
          for (var Ne = 0; Ne < Me.length; Ne++)
            if (Pe = Be._soundById(Me[Ne])) {
              Be.playing(Me[Ne]) && (Pe._rateSeek = Be.seek(Me[Ne]), Pe._playStart = Be._webAudio ? Ee.ctx.currentTime : Pe._playStart), Pe._rate = ee, Be._webAudio && Pe._node && Pe._node.bufferSource ? Pe._node.bufferSource.playbackRate.setValueAtTime(ee, Ee.ctx.currentTime) : Pe._node && (Pe._node.playbackRate = ee);
              var Qe = Be.seek(Me[Ne]),
                Fe = 1e3 * ((Be._sprite[Pe._sprite][0] + Be._sprite[Pe._sprite][1]) / 1e3 - Qe) / Math.abs(Pe._rate);
              !Be._endTimers[Me[Ne]] && Pe.rK || (Be._clearTimer(Me[Ne]), Be._endTimers[Me[Ne]] = setTimeout(Be._ended.bind(Be, Pe), Fe)), Be._emit("rate", Pe._id)
            } return Be
        },
        seek: function() {
          var ee, Me, Pe = this,
            Be = arguments;
          if (0 === Be.length) Pe._sounds.length && (Me = Pe._sounds[0]._id);
          else if (1 === Be.length) {
            Pe._getSoundIds().indexOf(Be[0]) >= 0 ? Me = parseInt(Be[0], 10) : Pe._sounds.length && (Me = Pe._sounds[0]._id, ee = parseFloat(Be[0]))
          } else 2 === Be.length && (ee = parseFloat(Be[0]), Me = parseInt(Be[1], 10));
          if ("undefined" === typeof Me) return 0;
          if ("number" === typeof ee && ("loaded" !== Pe._state || Pe._playLock)) return Pe._queue.push({
            event: "seek",
            action: function() {
              Pe.seek.apply(Pe, Be)
            }
          }), Pe;
          var fe = Pe._soundById(Me);
          if (fe) {
            if (!("number" === typeof ee && ee >= 0)) {
              if (Pe._webAudio) {
                var Ne = Pe.playing(Me) ? Ee.ctx.currentTime - fe._playStart : 0,
                  Qe = fe._rateSeek ? fe._rateSeek - fe._seek : 0;
                return fe._seek + (Qe + Ne * Math.abs(fe._rate))
              }
              return fe._node.currentTime
            }
            var Fe = Pe.playing(Me);
            Fe && Pe.pause(Me, !0), fe._seek = ee, fe._ended = !1, Pe._clearTimer(Me), Pe._webAudio || !fe._node || isNaN(fe._node.duration) || (fe._node.currentTime = ee);
            var ge = function() {
              Fe && Pe.play(Me, !0), Pe._emit("seek", Me)
            };
            if (Fe && !Pe._webAudio) {
              var Ue = function() {
                Pe._playLock ? setTimeout(Ue, 0) : ge()
              };
              setTimeout(Ue, 0)
            } else ge()
          }
          return Pe
        },
        playing: function(ee) {
          var Me = this;
          if ("number" === typeof ee) {
            var Pe = Me._soundById(ee);
            return !!Pe && !Pe.rK
          }
          for (var Be = 0; Be < Me._sounds.length; Be++)
            if (!Me._sounds[Be].rK) return !0;
          return !1
        },
        duration: function(ee) {
          var Me = this,
            Pe = Me._duration,
            Be = Me._soundById(ee);
          return Be && (Pe = Me._sprite[Be._sprite][1] / 1e3), Pe
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ee = this, Me = ee._sounds, Pe = 0; Pe < Me.length; Pe++) Me[Pe].rK || ee.stop(Me[Pe]._id), ee._webAudio || (ee._clearSound(Me[Pe]._node), Me[Pe]._node.removeEventListener("error", Me[Pe]._errorFn, !1), Me[Pe]._node.removeEventListener(Ee._canPlayEvent, Me[Pe]._loadFn, !1), Me[Pe]._node.removeEventListener("ended", Me[Pe]._endFn, !1), Ee._releaseHtml5Audio(Me[Pe]._node)), delete Me[Pe]._node, ee._clearTimer(Me[Pe]._id);
          var Be = Ee._howls.indexOf(ee);
          Be >= 0 && Ee._howls.splice(Be, 1);
          var fe = !0;
          for (Pe = 0; Pe < Ee._howls.length; Pe++)
            if (Ee._howls[Pe]._src === ee._src || ee._src.indexOf(Ee._howls[Pe]._src) >= 0) {
              fe = !1;
              break
            } return Fe && fe && delete Fe[ee._src], Ee.noAudio = !1, ee._state = "unloaded", ee._sounds = [], ee = null, null
        },
        on: function(ee, Me, Pe, Be) {
          var fe = this["_on" + ee];
          return "function" === typeof Me && fe.push(Be ? {
            id: Pe,
            PK: Me,
            once: Be
          } : {
            id: Pe,
            PK: Me
          }), this
        },
        off: function(ee, Me, Pe) {
          var Be = this,
            fe = Be["_on" + ee],
            Ee = 0;
          if ("number" === typeof Me && (Pe = Me, Me = null), Me || Pe)
            for (Ee = 0; Ee < fe.length; Ee++) {
              var Ne = Pe === fe[Ee].id;
              if (Me === fe[Ee].PK && Ne || !Me && Ne) {
                fe.splice(Ee, 1);
                break
              }
            } else if (ee) Be["_on" + ee] = [];
            else {
              var Qe = Object.keys(Be);
              for (Ee = 0; Ee < Qe.length; Ee++) 0 === Qe[Ee].indexOf("_on") && Array.isArray(Be[Qe[Ee]]) && (Be[Qe[Ee]] = [])
            } return Be
        },
        once: function(ee, Me, Pe) {
          return this.on(ee, Me, Pe, 1), this
        },
        _emit: function(ee, Me, Pe) {
          for (var Be = this, fe = Be["_on" + ee], Ee = fe.length - 1; Ee >= 0; Ee--) fe[Ee].id && fe[Ee].id !== Me && "load" !== ee || (setTimeout(function(ee) {
            ee.call(this, Me, Pe)
          }.bind(Be, fe[Ee].PK), 0), fe[Ee].once && Be.off(ee, fe[Ee].PK, fe[Ee].id));
          return Be._loadQueue(ee), Be
        },
        _loadQueue: function(ee) {
          var Me = this;
          if (Me._queue.length > 0) {
            var Pe = Me._queue[0];
            Pe.event === ee && (Me._queue.shift(), Me._loadQueue()), ee || Pe.action()
          }
          return Me
        },
        _ended: function(ee) {
          var Me = this,
            Pe = ee._sprite;
          if (!Me._webAudio && ee._node && !ee._node.paused && !ee._node.ended && ee._node.currentTime < ee._stop) return setTimeout(Me._ended.bind(Me, ee), 100), Me;
          var Be = !(!ee._loop && !Me._sprite[Pe][2]);
          if (Me._emit("end", ee._id), !Me._webAudio && Be && Me.stop(ee._id, !0).play(ee._id), Me._webAudio && Be) {
            Me._emit("play", ee._id), ee._seek = ee._start || 0, ee._rateSeek = 0, ee._playStart = Ee.ctx.currentTime;
            var fe = 1e3 * (ee._stop - ee._start) / Math.abs(ee._rate);
            Me._endTimers[ee._id] = setTimeout(Me._ended.bind(Me, ee), fe)
          }
          return Me._webAudio && !Be && (ee.rK = !0, ee._ended = !0, ee._seek = ee._start || 0, ee._rateSeek = 0, Me._clearTimer(ee._id), Me._cleanBuffer(ee._node), Ee._autoSuspend()), Me._webAudio || Be || Me.stop(ee._id, !0), Me
        },
        _clearTimer: function(ee) {
          var Me = this;
          if (Me._endTimers[ee]) {
            if ("function" !== typeof Me._endTimers[ee]) clearTimeout(Me._endTimers[ee]);
            else {
              var Pe = Me._soundById(ee);
              Pe && Pe._node && Pe._node.removeEventListener("ended", Me._endTimers[ee], !1)
            }
            delete Me._endTimers[ee]
          }
          return Me
        },
        _soundById: function(ee) {
          for (var Me = this, Pe = 0; Pe < Me._sounds.length; Pe++)
            if (ee === Me._sounds[Pe]._id) return Me._sounds[Pe];
          return null
        },
        _inactiveSound: function() {
          var ee = this;
          ee._drain();
          for (var Me = 0; Me < ee._sounds.length; Me++)
            if (ee._sounds[Me]._ended) return ee._sounds[Me].reset();
          return new Qe(ee)
        },
        _drain: function() {
          var ee = this,
            Me = ee._pool,
            Pe = 0,
            Be = 0;
          if (!(ee._sounds.length < Me)) {
            for (Be = 0; Be < ee._sounds.length; Be++) ee._sounds[Be]._ended && Pe++;
            for (Be = ee._sounds.length - 1; Be >= 0; Be--) {
              if (Pe <= Me) return;
              ee._sounds[Be]._ended && (ee._webAudio && ee._sounds[Be]._node && ee._sounds[Be]._node.disconnect(0), ee._sounds.splice(Be, 1), Pe--)
            }
          }
        },
        _getSoundIds: function(ee) {
          if ("undefined" === typeof ee) {
            for (var Me = [], Pe = 0; Pe < this._sounds.length; Pe++) Me.push(this._sounds[Pe]._id);
            return Me
          }
          return [ee]
        },
        _refreshBuffer: function(ee) {
          return ee._node.bufferSource = Ee.ctx.createBufferSource(), ee._node.bufferSource.buffer = Fe[this._src], ee._panner ? ee._node.bufferSource.connect(ee._panner) : ee._node.bufferSource.connect(ee._node), ee._node.bufferSource.loop = ee._loop, ee._loop && (ee._node.bufferSource.loopStart = ee._start || 0, ee._node.bufferSource.loopEnd = ee._stop || 0), ee._node.bufferSource.playbackRate.setValueAtTime(ee._rate, Ee.ctx.currentTime), this
        },
        _cleanBuffer: function(ee) {
          var Me = Ee._navigator && Ee._navigator.vendor.indexOf("Apple") >= 0;
          if (Ee._scratchBuffer && ee.bufferSource && (ee.bufferSource.onended = null, ee.bufferSource.disconnect(0), Me)) try {
            ee.bufferSource.buffer = Ee._scratchBuffer
          } catch (Pe) {}
          return ee.bufferSource = null, this
        },
        _clearSound: function(ee) {
          /MSIE |Trident\//.test(Ee._navigator && Ee._navigator.userAgent) || (ee.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Qe = function(ee) {
        this._parent = ee, this.init()
      };
      Qe.prototype = {
        init: function() {
          var ee = this,
            Me = ee._parent;
          return ee._muted = Me._muted, ee._loop = Me._loop, ee._volume = Me._volume, ee._rate = Me._rate, ee._seek = 0, ee.rK = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++Ee._counter, Me._sounds.push(ee), ee.create(), ee
        },
        create: function() {
          var ee = this,
            Me = ee._parent,
            Pe = Ee._muted || ee._muted || ee._parent._muted ? 0 : ee._volume;
          return Me._webAudio ? (ee._node = "undefined" === typeof Ee.ctx.createGain ? Ee.ctx.createGainNode() : Ee.ctx.createGain(), ee._node.gain.setValueAtTime(Pe, Ee.ctx.currentTime), ee._node.paused = !0, ee._node.connect(Ee.masterGain)) : Ee.noAudio || (ee._node = Ee._obtainHtml5Audio(), ee._errorFn = ee._errorListener.bind(ee), ee._node.addEventListener("error", ee._errorFn, !1), ee._loadFn = ee._loadListener.bind(ee), ee._node.addEventListener(Ee._canPlayEvent, ee._loadFn, !1), ee._endFn = ee._endListener.bind(ee), ee._node.addEventListener("ended", ee._endFn, !1), ee._node.src = Me._src, ee._node.preload = !0 === Me._preload ? "auto" : Me._preload, ee._node.volume = Pe * Ee.volume(), ee._node.load()), ee
        },
        reset: function() {
          var ee = this,
            Me = ee._parent;
          return ee._muted = Me._muted, ee._loop = Me._loop, ee._volume = Me._volume, ee._rate = Me._rate, ee._seek = 0, ee._rateSeek = 0, ee.rK = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++Ee._counter, ee
        },
        _errorListener: function() {
          var ee = this;
          ee._parent._emit("loaderror", ee._id, ee._node.error ? ee._node.error.code : 0), ee._node.removeEventListener("error", ee._errorFn, !1)
        },
        _loadListener: function() {
          var ee = this,
            Me = ee._parent;
          Me._duration = Math.ceil(10 * ee._node.duration) / 10, 0 === Object.keys(Me._sprite).length && (Me._sprite = {
            __default: [0, 1e3 * Me._duration]
          }), "loaded" !== Me._state && (Me._state = "loaded", Me._emit("load"), Me._loadQueue()), ee._node.removeEventListener(Ee._canPlayEvent, ee._loadFn, !1)
        },
        _endListener: function() {
          var ee = this,
            Me = ee._parent;
          Me._duration === 1 / 0 && (Me._duration = Math.ceil(10 * ee._node.duration) / 10, Me._sprite.__default[1] === 1 / 0 && (Me._sprite.__default[1] = 1e3 * Me._duration), Me._ended(ee)), ee._node.removeEventListener("ended", ee._endFn, !1)
        }
      };
      var Fe = {},
        ge = function(ee) {
          var Me = ee._src;
          if (Fe[Me]) return ee._duration = Fe[Me].duration, void ke(ee);
          if (/^data:[^;]+;base64,/.test(Me)) {
            for (var Pe = atob(Me.split(",")[1]), Be = new Uint8Array(Pe.length), fe = 0; fe < Pe.length; ++fe) Be[fe] = Pe.charCodeAt(fe);
            Ke(Be.buffer, ee)
          } else {
            var Ee = new XMLHttpRequest;
            Ee.open(ee._xhr.method, Me, !0), Ee.withCredentials = ee._xhr.withCredentials, Ee.responseType = "arraybuffer", ee._xhr.headers && Object.keys(ee._xhr.headers).forEach((function(Me) {
              Ee.setRequestHeader(Me, ee._xhr.headers[Me])
            })), Ee.onload = function() {
              var Me = (Ee.status + "")[0];
              "0" === Me || "2" === Me || "3" === Me ? Ke(Ee.response, ee) : ee._emit("loaderror", null, "Failed loading audio file with status: " + Ee.status + ".")
            }, Ee.onerror = function() {
              ee._webAudio && (ee._html5 = !0, ee._webAudio = !1, ee._sounds = [], delete Fe[Me], ee.load())
            }, Ue(Ee)
          }
        },
        Ue = function(ee) {
          try {
            ee.send()
          } catch (Me) {
            ee.onerror()
          }
        },
        Ke = function(ee, Me) {
          var Pe = function() {
              Me._emit("loaderror", null, "Decoding audio data failed.")
            },
            Be = function(ee) {
              ee && Me._sounds.length > 0 ? (Fe[Me._src] = ee, ke(Me, ee)) : Pe()
            };
          "undefined" !== typeof Promise && 1 === Ee.ctx.decodeAudioData.length ? Ee.ctx.decodeAudioData(ee).then(Be).catch(Pe) : Ee.ctx.decodeAudioData(ee, Be, Pe)
        },
        ke = function(ee, Me) {
          Me && !ee._duration && (ee._duration = Me.duration), 0 === Object.keys(ee._sprite).length && (ee._sprite = {
            __default: [0, 1e3 * ee._duration]
          }), "loaded" !== ee._state && (ee._state = "loaded", ee._emit("load"), ee._loadQueue())
        },
        ie = function() {
          if (Ee.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Ee.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Ee.ctx = new webkitAudioContext : Ee.usingWebAudio = !1
            } catch (fe) {
              Ee.usingWebAudio = !1
            }
            Ee.ctx || (Ee.usingWebAudio = !1);
            var ee = /iP(hone|od|ad)/.test(Ee._navigator && Ee._navigator.platform),
              Me = Ee._navigator && Ee._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Pe = Me ? parseInt(Me[1], 10) : null;
            if (ee && Pe && Pe < 9) {
              var Be = /safari/.test(Ee._navigator && Ee._navigator.userAgent.toLowerCase());
              Ee._navigator && !Be && (Ee.usingWebAudio = !1)
            }
            Ee.usingWebAudio && (Ee.masterGain = "undefined" === typeof Ee.ctx.createGain ? Ee.ctx.createGainNode() : Ee.ctx.createGain(), Ee.masterGain.gain.setValueAtTime(Ee._muted ? 0 : Ee._volume, Ee.ctx.currentTime), Ee.masterGain.connect(Ee.ctx.destination)), Ee._setup()
          }
        };
      void 0 === (Be = function() {
        return {
          Howler: Ee,
          Howl: Ne
        }
      }.apply(Me, [])) || (ee.exports = Be), Me.Howler = Ee, Me.Howl = Ne, "undefined" !== typeof Pe.g ? (Pe.g.HowlerGlobal = fe, Pe.g.Howler = Ee, Pe.g.Howl = Ne, Pe.g.Sound = Qe) : "undefined" !== typeof window && (window.HowlerGlobal = fe, window.Howler = Ee, window.Howl = Ne, window.Sound = Qe)
    }(),
    function() {
      var ee;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ee) {
        var Me = this;
        if (!Me.ctx || !Me.ctx.listener) return Me;
        for (var Pe = Me._howls.length - 1; Pe >= 0; Pe--) Me._howls[Pe].stereo(ee);
        return Me
      }, HowlerGlobal.prototype.pos = function(ee, Me, Pe) {
        var Be = this;
        return Be.ctx && Be.ctx.listener ? (Me = "number" !== typeof Me ? Be._pos[1] : Me, Pe = "number" !== typeof Pe ? Be._pos[2] : Pe, "number" !== typeof ee ? Be._pos : (Be._pos = [ee, Me, Pe], "undefined" !== typeof Be.ctx.listener.positionX ? (Be.ctx.listener.positionX.setTargetAtTime(Be._pos[0], Howler.ctx.currentTime, .1), Be.ctx.listener.positionY.setTargetAtTime(Be._pos[1], Howler.ctx.currentTime, .1), Be.ctx.listener.positionZ.setTargetAtTime(Be._pos[2], Howler.ctx.currentTime, .1)) : Be.ctx.listener.setPosition(Be._pos[0], Be._pos[1], Be._pos[2]), Be)) : Be
      }, HowlerGlobal.prototype.orientation = function(ee, Me, Pe, Be, fe, Ee) {
        var Ne = this;
        if (!Ne.ctx || !Ne.ctx.listener) return Ne;
        var Qe = Ne._orientation;
        return Me = "number" !== typeof Me ? Qe[1] : Me, Pe = "number" !== typeof Pe ? Qe[2] : Pe, Be = "number" !== typeof Be ? Qe[3] : Be, fe = "number" !== typeof fe ? Qe[4] : fe, Ee = "number" !== typeof Ee ? Qe[5] : Ee, "number" !== typeof ee ? Qe : (Ne._orientation = [ee, Me, Pe, Be, fe, Ee], "undefined" !== typeof Ne.ctx.listener.forwardX ? (Ne.ctx.listener.forwardX.setTargetAtTime(ee, Howler.ctx.currentTime, .1), Ne.ctx.listener.forwardY.setTargetAtTime(Me, Howler.ctx.currentTime, .1), Ne.ctx.listener.forwardZ.setTargetAtTime(Pe, Howler.ctx.currentTime, .1), Ne.ctx.listener.upX.setTargetAtTime(Be, Howler.ctx.currentTime, .1), Ne.ctx.listener.upY.setTargetAtTime(fe, Howler.ctx.currentTime, .1), Ne.ctx.listener.upZ.setTargetAtTime(Ee, Howler.ctx.currentTime, .1)) : Ne.ctx.listener.setOrientation(ee, Me, Pe, Be, fe, Ee), Ne)
      }, Howl.prototype.init = (ee = Howl.prototype.init, function(Me) {
        var Pe = this;
        return Pe._orientation = Me.orientation || [1, 0, 0], Pe._stereo = Me.stereo || null, Pe._pos = Me.pos || null, Pe._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Me.coneInnerAngle ? Me.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Me.coneOuterAngle ? Me.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Me.coneOuterGain ? Me.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Me.distanceModel ? Me.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Me.maxDistance ? Me.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Me.panningModel ? Me.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Me.refDistance ? Me.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Me.rolloffFactor ? Me.rolloffFactor : 1
        }, Pe._onstereo = Me.onstereo ? [{
          PK: Me.onstereo
        }] : [], Pe._onpos = Me.onpos ? [{
          PK: Me.onpos
        }] : [], Pe._onorientation = Me.onorientation ? [{
          PK: Me.onorientation
        }] : [], ee.call(this, Me)
      }), Howl.prototype.stereo = function(ee, Pe) {
        var Be = this;
        if (!Be._webAudio) return Be;
        if ("loaded" !== Be._state) return Be._queue.push({
          event: "stereo",
          action: function() {
            Be.stereo(ee, Pe)
          }
        }), Be;
        var fe = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Pe) {
          if ("number" !== typeof ee) return Be._stereo;
          Be._stereo = ee, Be._pos = [ee, 0, 0]
        }
        for (var Ee = Be._getSoundIds(Pe), Ne = 0; Ne < Ee.length; Ne++) {
          var Qe = Be._soundById(Ee[Ne]);
          if (Qe) {
            if ("number" !== typeof ee) return Qe._stereo;
            Qe._stereo = ee, Qe._pos = [ee, 0, 0], Qe._node && (Qe._pannerAttr.panningModel = "equalpower", Qe._panner && Qe._panner.pan || Me(Qe, fe), "spatial" === fe ? "undefined" !== typeof Qe._panner.positionX ? (Qe._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime), Qe._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Qe._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Qe._panner.setPosition(ee, 0, 0) : Qe._panner.pan.setValueAtTime(ee, Howler.ctx.currentTime)), Be._emit("stereo", Qe._id)
          }
        }
        return Be
      }, Howl.prototype.pos = function(ee, Pe, Be, fe) {
        var Ee = this;
        if (!Ee._webAudio) return Ee;
        if ("loaded" !== Ee._state) return Ee._queue.push({
          event: "pos",
          action: function() {
            Ee.pos(ee, Pe, Be, fe)
          }
        }), Ee;
        if (Pe = "number" !== typeof Pe ? 0 : Pe, Be = "number" !== typeof Be ? -.5 : Be, "undefined" === typeof fe) {
          if ("number" !== typeof ee) return Ee._pos;
          Ee._pos = [ee, Pe, Be]
        }
        for (var Ne = Ee._getSoundIds(fe), Qe = 0; Qe < Ne.length; Qe++) {
          var Fe = Ee._soundById(Ne[Qe]);
          if (Fe) {
            if ("number" !== typeof ee) return Fe._pos;
            Fe._pos = [ee, Pe, Be], Fe._node && (Fe._panner && !Fe._panner.pan || Me(Fe, "spatial"), "undefined" !== typeof Fe._panner.positionX ? (Fe._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime), Fe._panner.positionY.setValueAtTime(Pe, Howler.ctx.currentTime), Fe._panner.positionZ.setValueAtTime(Be, Howler.ctx.currentTime)) : Fe._panner.setPosition(ee, Pe, Be)), Ee._emit("pos", Fe._id)
          }
        }
        return Ee
      }, Howl.prototype.orientation = function(ee, Pe, Be, fe) {
        var Ee = this;
        if (!Ee._webAudio) return Ee;
        if ("loaded" !== Ee._state) return Ee._queue.push({
          event: "orientation",
          action: function() {
            Ee.orientation(ee, Pe, Be, fe)
          }
        }), Ee;
        if (Pe = "number" !== typeof Pe ? Ee._orientation[1] : Pe, Be = "number" !== typeof Be ? Ee._orientation[2] : Be, "undefined" === typeof fe) {
          if ("number" !== typeof ee) return Ee._orientation;
          Ee._orientation = [ee, Pe, Be]
        }
        for (var Ne = Ee._getSoundIds(fe), Qe = 0; Qe < Ne.length; Qe++) {
          var Fe = Ee._soundById(Ne[Qe]);
          if (Fe) {
            if ("number" !== typeof ee) return Fe._orientation;
            Fe._orientation = [ee, Pe, Be], Fe._node && (Fe._panner || (Fe._pos || (Fe._pos = Ee._pos || [0, 0, -.5]), Me(Fe, "spatial")), "undefined" !== typeof Fe._panner.orientationX ? (Fe._panner.orientationX.setValueAtTime(ee, Howler.ctx.currentTime), Fe._panner.orientationY.setValueAtTime(Pe, Howler.ctx.currentTime), Fe._panner.orientationZ.setValueAtTime(Be, Howler.ctx.currentTime)) : Fe._panner.setOrientation(ee, Pe, Be)), Ee._emit("orientation", Fe._id)
          }
        }
        return Ee
      }, Howl.prototype.pannerAttr = function() {
        var ee, Pe, Be, fe = this,
          Ee = arguments;
        if (!fe._webAudio) return fe;
        if (0 === Ee.length) return fe._pannerAttr;
        if (1 === Ee.length) {
          if ("object" !== typeof Ee[0]) return (Be = fe._soundById(parseInt(Ee[0], 10))) ? Be._pannerAttr : fe._pannerAttr;
          ee = Ee[0], "undefined" === typeof Pe && (ee.pannerAttr || (ee.pannerAttr = {
            coneInnerAngle: ee.coneInnerAngle,
            coneOuterAngle: ee.coneOuterAngle,
            coneOuterGain: ee.coneOuterGain,
            distanceModel: ee.distanceModel,
            maxDistance: ee.maxDistance,
            refDistance: ee.refDistance,
            rolloffFactor: ee.rolloffFactor,
            panningModel: ee.panningModel
          }), fe._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ee.pannerAttr.coneInnerAngle ? ee.pannerAttr.coneInnerAngle : fe._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ee.pannerAttr.coneOuterAngle ? ee.pannerAttr.coneOuterAngle : fe._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ee.pannerAttr.coneOuterGain ? ee.pannerAttr.coneOuterGain : fe._coneOuterGain,
            distanceModel: "undefined" !== typeof ee.pannerAttr.distanceModel ? ee.pannerAttr.distanceModel : fe._distanceModel,
            maxDistance: "undefined" !== typeof ee.pannerAttr.maxDistance ? ee.pannerAttr.maxDistance : fe._maxDistance,
            refDistance: "undefined" !== typeof ee.pannerAttr.refDistance ? ee.pannerAttr.refDistance : fe._refDistance,
            rolloffFactor: "undefined" !== typeof ee.pannerAttr.rolloffFactor ? ee.pannerAttr.rolloffFactor : fe._rolloffFactor,
            panningModel: "undefined" !== typeof ee.pannerAttr.panningModel ? ee.pannerAttr.panningModel : fe._panningModel
          })
        } else 2 === Ee.length && (ee = Ee[0], Pe = parseInt(Ee[1], 10));
        for (var Ne = fe._getSoundIds(Pe), Qe = 0; Qe < Ne.length; Qe++)
          if (Be = fe._soundById(Ne[Qe])) {
            var Fe = Be._pannerAttr;
            Fe = {
              coneInnerAngle: "undefined" !== typeof ee.coneInnerAngle ? ee.coneInnerAngle : Fe.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ee.coneOuterAngle ? ee.coneOuterAngle : Fe.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ee.coneOuterGain ? ee.coneOuterGain : Fe.coneOuterGain,
              distanceModel: "undefined" !== typeof ee.distanceModel ? ee.distanceModel : Fe.distanceModel,
              maxDistance: "undefined" !== typeof ee.maxDistance ? ee.maxDistance : Fe.maxDistance,
              refDistance: "undefined" !== typeof ee.refDistance ? ee.refDistance : Fe.refDistance,
              rolloffFactor: "undefined" !== typeof ee.rolloffFactor ? ee.rolloffFactor : Fe.rolloffFactor,
              panningModel: "undefined" !== typeof ee.panningModel ? ee.panningModel : Fe.panningModel
            };
            var ge = Be._panner;
            ge ? (ge.coneInnerAngle = Fe.coneInnerAngle, ge.coneOuterAngle = Fe.coneOuterAngle, ge.coneOuterGain = Fe.coneOuterGain, ge.distanceModel = Fe.distanceModel, ge.maxDistance = Fe.maxDistance, ge.refDistance = Fe.refDistance, ge.rolloffFactor = Fe.rolloffFactor, ge.panningModel = Fe.panningModel) : (Be._pos || (Be._pos = fe._pos || [0, 0, -.5]), Me(Be, "spatial"))
          } return fe
      }, Sound.prototype.init = function(ee) {
        return function() {
          var Me = this,
            Pe = Me._parent;
          Me._orientation = Pe._orientation, Me._stereo = Pe._stereo, Me._pos = Pe._pos, Me._pannerAttr = Pe._pannerAttr, ee.call(this), Me._stereo ? Pe.stereo(Me._stereo) : Me._pos && Pe.pos(Me._pos[0], Me._pos[1], Me._pos[2], Me._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ee) {
        return function() {
          var Me = this,
            Pe = Me._parent;
          return Me._orientation = Pe._orientation, Me._stereo = Pe._stereo, Me._pos = Pe._pos, Me._pannerAttr = Pe._pannerAttr, Me._stereo ? Pe.stereo(Me._stereo) : Me._pos ? Pe.pos(Me._pos[0], Me._pos[1], Me._pos[2], Me._id) : Me._panner && (Me._panner.disconnect(0), Me._panner = void 0, Pe._refreshBuffer(Me)), ee.call(this)
        }
      }(Sound.prototype.reset);
      var Me = function(ee, Me) {
        "spatial" === (Me = Me || "spatial") ? (ee._panner = Howler.ctx.createPanner(), ee._panner.coneInnerAngle = ee._pannerAttr.coneInnerAngle, ee._panner.coneOuterAngle = ee._pannerAttr.coneOuterAngle, ee._panner.coneOuterGain = ee._pannerAttr.coneOuterGain, ee._panner.distanceModel = ee._pannerAttr.distanceModel, ee._panner.maxDistance = ee._pannerAttr.maxDistance, ee._panner.refDistance = ee._pannerAttr.refDistance, ee._panner.rolloffFactor = ee._pannerAttr.rolloffFactor, ee._panner.panningModel = ee._pannerAttr.panningModel, "undefined" !== typeof ee._panner.positionX ? (ee._panner.positionX.setValueAtTime(ee._pos[0], Howler.ctx.currentTime), ee._panner.positionY.setValueAtTime(ee._pos[1], Howler.ctx.currentTime), ee._panner.positionZ.setValueAtTime(ee._pos[2], Howler.ctx.currentTime)) : ee._panner.setPosition(ee._pos[0], ee._pos[1], ee._pos[2]), "undefined" !== typeof ee._panner.orientationX ? (ee._panner.orientationX.setValueAtTime(ee._orientation[0], Howler.ctx.currentTime), ee._panner.orientationY.setValueAtTime(ee._orientation[1], Howler.ctx.currentTime), ee._panner.orientationZ.setValueAtTime(ee._orientation[2], Howler.ctx.currentTime)) : ee._panner.setOrientation(ee._orientation[0], ee._orientation[1], ee._orientation[2])) : (ee._panner = Howler.ctx.createStereoPanner(), ee._panner.pan.setValueAtTime(ee._stereo, Howler.ctx.currentTime)), ee._panner.connect(ee._node), ee.rK || ee._parent.pause(ee._id, !0).play(ee._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);