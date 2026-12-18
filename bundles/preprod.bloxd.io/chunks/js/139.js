/*! For license information please see wnn0nb.139.679c9598.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  7924: (ee, Pe, Ne) => {
    var Me;
    ! function() {
      var qe = function() {
        this.init()
      };
      qe.prototype = {
        init: function() {
          var ee = this || ye;
          return ee._counter = 1e3, ee._html5AudioPool = [], ee.html5PoolSize = 10, ee._codecs = {}, ee._howls = [], ee._muted = !1, ee._volume = 1, ee._canPlayEvent = "canplaythrough", ee._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ee.masterGain = null, ee.noAudio = !1, ee.usingWebAudio = !0, ee.autoSuspend = !0, ee.ctx = null, ee.autoUnlock = !0, ee._setup(), ee
        },
        volume: function(ee) {
          var Pe = this || ye;
          if (ee = parseFloat(ee), Pe.ctx || Le(), "undefined" !== typeof ee && ee >= 0 && ee <= 1) {
            if (Pe._volume = ee, Pe._muted) return Pe;
            Pe.usingWebAudio && Pe.masterGain.gain.setValueAtTime(ee, ye.ctx.currentTime);
            for (var Ne = 0; Ne < Pe._howls.length; Ne++)
              if (!Pe._howls[Ne]._webAudio)
                for (var Me = Pe._howls[Ne]._getSoundIds(), qe = 0; qe < Me.length; qe++) {
                  var Ye = Pe._howls[Ne]._soundById(Me[qe]);
                  Ye && Ye._node && (Ye._node.volume = Ye._volume * ee)
                }
            return Pe
          }
          return Pe._volume
        },
        mute: function(ee) {
          var Pe = this || ye;
          Pe.ctx || Le(), Pe._muted = ee, Pe.usingWebAudio && Pe.masterGain.gain.setValueAtTime(ee ? 0 : Pe._volume, ye.ctx.currentTime);
          for (var Ne = 0; Ne < Pe._howls.length; Ne++)
            if (!Pe._howls[Ne]._webAudio)
              for (var Me = Pe._howls[Ne]._getSoundIds(), qe = 0; qe < Me.length; qe++) {
                var Ye = Pe._howls[Ne]._soundById(Me[qe]);
                Ye && Ye._node && (Ye._node.muted = !!ee || Ye._muted)
              }
          return Pe
        },
        stop: function() {
          for (var ee = this || ye, Pe = 0; Pe < ee._howls.length; Pe++) ee._howls[Pe].stop();
          return ee
        },
        unload: function() {
          for (var ee = this || ye, Pe = ee._howls.length - 1; Pe >= 0; Pe--) ee._howls[Pe].unload();
          return ee.usingWebAudio && ee.ctx && "undefined" !== typeof ee.ctx.close && (ee.ctx.close(), ee.ctx = null, Le()), ee
        },
        codecs: function(ee) {
          return (this || ye)._codecs[ee.replace(/^x-/, "")]
        },
        _setup: function() {
          var ee = this || ye;
          if (ee.state = ee.ctx && ee.ctx.state || "suspended", ee._autoSuspend(), !ee.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ee._canPlayEvent = "canplay")
            } catch (Pe) {
              ee.noAudio = !0
            } else ee.noAudio = !0;
          try {
            (new Audio).muted && (ee.noAudio = !0)
          } catch (Pe) {}
          return ee.noAudio || ee._setupCodecs(), ee
        },
        _setupCodecs: function() {
          var ee = this || ye,
            Pe = null;
          try {
            Pe = "undefined" !== typeof Audio ? new Audio : null
          } catch (Qe) {
            return ee
          }
          if (!Pe || "function" !== typeof Pe.canPlayType) return ee;
          var Ne = Pe.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Me = ee._navigator ? ee._navigator.userAgent : "",
            qe = Me.match(/OPR\/([0-6].)/g),
            Ye = qe && parseInt(qe[0].split("/")[1], 10) < 33,
            te = -1 !== Me.indexOf("Safari") && -1 === Me.indexOf("Chrome"),
            le = Me.match(/Version\/(.*?) /),
            se = te && le && parseInt(le[1], 10) < 15;
          return ee._codecs = {
            mp3: !(Ye || !Ne && !Pe.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Ne,
            opus: !!Pe.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Pe.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Pe.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Pe.canPlayType('audio/wav; codecs="1"') || Pe.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Pe.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Pe.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Pe.canPlayType("audio/x-m4a;") || Pe.canPlayType("audio/m4a;") || Pe.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Pe.canPlayType("audio/x-m4b;") || Pe.canPlayType("audio/m4b;") || Pe.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Pe.canPlayType("audio/x-mp4;") || Pe.canPlayType("audio/mp4;") || Pe.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(se || !Pe.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(se || !Pe.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Pe.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Pe.canPlayType("audio/x-flac;") || Pe.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ee
        },
        _unlockAudio: function() {
          var ee = this || ye;
          if (!ee._audioUnlocked && ee.ctx) {
            ee._audioUnlocked = !1, ee.autoUnlock = !1, ee._mobileUnloaded || 44100 === ee.ctx.sampleRate || (ee._mobileUnloaded = !0, ee.unload()), ee._scratchBuffer = ee.ctx.createBuffer(1, 1, 22050);
            var Pe = function(Ne) {
              for (; ee._html5AudioPool.length < ee.html5PoolSize;) try {
                var Me = new Audio;
                Me._unlocked = !0, ee._releaseHtml5Audio(Me)
              } catch (Ne) {
                ee.noAudio = !0;
                break
              }
              for (var qe = 0; qe < ee._howls.length; qe++)
                if (!ee._howls[qe]._webAudio)
                  for (var ye = ee._howls[qe]._getSoundIds(), Ye = 0; Ye < ye.length; Ye++) {
                    var te = ee._howls[qe]._soundById(ye[Ye]);
                    te && te._node && !te._node._unlocked && (te._node._unlocked = !0, te._node.load())
                  }
              ee._autoResume();
              var le = ee.ctx.createBufferSource();
              le.buffer = ee._scratchBuffer, le.connect(ee.ctx.destination), "undefined" === typeof le.start ? le.noteOn(0) : le.start(0), "function" === typeof ee.ctx.resume && ee.ctx.resume(), le.onended = function() {
                le.disconnect(0), ee._audioUnlocked = !0, document.removeEventListener("touchstart", Pe, !0), document.removeEventListener("touchend", Pe, !0), document.removeEventListener("click", Pe, !0), document.removeEventListener("keydown", Pe, !0);
                for (var Ne = 0; Ne < ee._howls.length; Ne++) ee._howls[Ne]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Pe, !0), document.addEventListener("touchend", Pe, !0), document.addEventListener("click", Pe, !0), document.addEventListener("keydown", Pe, !0), ee
          }
        },
        _obtainHtml5Audio: function() {
          var ee = this || ye;
          if (ee._html5AudioPool.length) return ee._html5AudioPool.pop();
          var Pe = (new Audio).play();
          return Pe && "undefined" !== typeof Promise && (Pe instanceof Promise || "function" === typeof Pe.then) && Pe.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ee) {
          var Pe = this || ye;
          return ee._unlocked && Pe._html5AudioPool.push(ee), Pe
        },
        _autoSuspend: function() {
          var ee = this;
          if (ee.autoSuspend && ee.ctx && "undefined" !== typeof ee.ctx.suspend && ye.usingWebAudio) {
            for (var Pe = 0; Pe < ee._howls.length; Pe++)
              if (ee._howls[Pe]._webAudio)
                for (var Ne = 0; Ne < ee._howls[Pe]._sounds.length; Ne++)
                  if (!ee._howls[Pe]._sounds[Ne].YR) return ee;
            return ee._suspendTimer && clearTimeout(ee._suspendTimer), ee._suspendTimer = setTimeout((function() {
              if (ee.autoSuspend) {
                ee._suspendTimer = null, ee.state = "suspending";
                var Pe = function() {
                  ee.state = "suspended", ee._resumeAfterSuspend && (delete ee._resumeAfterSuspend, ee._autoResume())
                };
                ee.ctx.suspend().then(Pe, Pe)
              }
            }), 3e4), ee
          }
        },
        _autoResume: function() {
          var ee = this;
          if (ee.ctx && "undefined" !== typeof ee.ctx.resume && ye.usingWebAudio) return "running" === ee.state && "interrupted" !== ee.ctx.state && ee._suspendTimer ? (clearTimeout(ee._suspendTimer), ee._suspendTimer = null) : "suspended" === ee.state || "running" === ee.state && "interrupted" === ee.ctx.state ? (ee.ctx.resume().then((function() {
            ee.state = "running";
            for (var Pe = 0; Pe < ee._howls.length; Pe++) ee._howls[Pe]._emit("resume")
          })), ee._suspendTimer && (clearTimeout(ee._suspendTimer), ee._suspendTimer = null)) : "suspending" === ee.state && (ee._resumeAfterSuspend = !0), ee
        }
      };
      var ye = new qe,
        Ye = function(ee) {
          ee.src && 0 !== ee.src.length ? this.init(ee) : console.error("An array of source files must be passed with any new Howl.")
        };
      Ye.prototype = {
        init: function(ee) {
          var Pe = this;
          return ye.ctx || Le(), Pe._autoplay = ee.autoplay || !1, Pe._format = "string" !== typeof ee.format ? ee.format : [ee.format], Pe._html5 = ee.html5 || !1, Pe._muted = ee.mute || !1, Pe._loop = ee.loop || !1, Pe._pool = ee.pool || 5, Pe._preload = "boolean" !== typeof ee.preload && "metadata" !== ee.preload || ee.preload, Pe._rate = ee.rate || 1, Pe._sprite = ee.sprite || {}, Pe._src = "string" !== typeof ee.src ? ee.src : [ee.src], Pe._volume = void 0 !== ee.volume ? ee.volume : 1, Pe._xhr = {
            method: ee.xhr && ee.xhr.method ? ee.xhr.method : "GET",
            headers: ee.xhr && ee.xhr.headers ? ee.xhr.headers : null,
            withCredentials: !(!ee.xhr || !ee.xhr.withCredentials) && ee.xhr.withCredentials
          }, Pe._duration = 0, Pe._state = "unloaded", Pe._sounds = [], Pe._endTimers = {}, Pe._queue = [], Pe._playLock = !1, Pe._onend = ee.onend ? [{
            Ex: ee.onend
          }] : [], Pe._onfade = ee.onfade ? [{
            Ex: ee.onfade
          }] : [], Pe._onload = ee.onload ? [{
            Ex: ee.onload
          }] : [], Pe._onloaderror = ee.onloaderror ? [{
            Ex: ee.onloaderror
          }] : [], Pe._onplayerror = ee.onplayerror ? [{
            Ex: ee.onplayerror
          }] : [], Pe._onpause = ee.onpause ? [{
            Ex: ee.onpause
          }] : [], Pe._onplay = ee.onplay ? [{
            Ex: ee.onplay
          }] : [], Pe._onstop = ee.onstop ? [{
            Ex: ee.onstop
          }] : [], Pe._onmute = ee.onmute ? [{
            Ex: ee.onmute
          }] : [], Pe._onvolume = ee.onvolume ? [{
            Ex: ee.onvolume
          }] : [], Pe._onrate = ee.onrate ? [{
            Ex: ee.onrate
          }] : [], Pe._onseek = ee.onseek ? [{
            Ex: ee.onseek
          }] : [], Pe._onunlock = ee.onunlock ? [{
            Ex: ee.onunlock
          }] : [], Pe._onresume = [], Pe._webAudio = ye.usingWebAudio && !Pe._html5, "undefined" !== typeof ye.ctx && ye.ctx && ye.autoUnlock && ye._unlockAudio(), ye._howls.push(Pe), Pe._autoplay && Pe._queue.push({
            event: "play",
            action: function() {
              Pe.play()
            }
          }), Pe._preload && "none" !== Pe._preload && Pe.load(), Pe
        },
        load: function() {
          var ee = this,
            Pe = null;
          if (ye.noAudio) ee._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ee._src && (ee._src = [ee._src]);
            for (var Ne = 0; Ne < ee._src.length; Ne++) {
              var Me, qe;
              if (ee._format && ee._format[Ne]) Me = ee._format[Ne];
              else {
                if ("string" !== typeof(qe = ee._src[Ne])) {
                  ee._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Me = /^data:audio\/([^;,]+);/i.exec(qe)) || (Me = /\.([^.]+)$/.exec(qe.split("?", 1)[0])), Me && (Me = Me[1].toLowerCase())
              }
              if (Me || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Me && ye.codecs(Me)) {
                Pe = ee._src[Ne];
                break
              }
            }
            if (Pe) return ee._src = Pe, ee._state = "loading", "https:" === window.location.protocol && "http:" === Pe.slice(0, 5) && (ee._html5 = !0, ee._webAudio = !1), new te(ee), ee._webAudio && se(ee), ee;
            ee._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ee, Pe) {
          var Ne = this,
            Me = null;
          if ("number" === typeof ee) Me = ee, ee = null;
          else {
            if ("string" === typeof ee && "loaded" === Ne._state && !Ne._sprite[ee]) return null;
            if ("undefined" === typeof ee && (ee = "__default", !Ne._playLock)) {
              for (var qe = 0, Ye = 0; Ye < Ne._sounds.length; Ye++) Ne._sounds[Ye].YR && !Ne._sounds[Ye]._ended && (qe++, Me = Ne._sounds[Ye]._id);
              1 === qe ? ee = null : Me = null
            }
          }
          var te = Me ? Ne._soundById(Me) : Ne._inactiveSound();
          if (!te) return null;
          if (Me && !ee && (ee = te._sprite || "__default"), "loaded" !== Ne._state) {
            te._sprite = ee, te._ended = !1;
            var le = te._id;
            return Ne._queue.push({
              event: "play",
              action: function() {
                Ne.play(le)
              }
            }), le
          }
          if (Me && !te.YR) return Pe || Ne._loadQueue("play"), te._id;
          Ne._webAudio && ye._autoResume();
          var se = Math.max(0, te._seek > 0 ? te._seek : Ne._sprite[ee][0] / 1e3),
            Qe = Math.max(0, (Ne._sprite[ee][0] + Ne._sprite[ee][1]) / 1e3 - se),
            xe = 1e3 * Qe / Math.abs(te._rate),
            Re = Ne._sprite[ee][0] / 1e3,
            Le = (Ne._sprite[ee][0] + Ne._sprite[ee][1]) / 1e3;
          te._sprite = ee, te._ended = !1;
          var me = function() {
            te.YR = !1, te._seek = se, te._start = Re, te._stop = Le, te._loop = !(!te._loop && !Ne._sprite[ee][2])
          };
          if (!(se >= Le)) {
            var he = te._node;
            if (Ne._webAudio) {
              var ue = function() {
                Ne._playLock = !1, me(), Ne._refreshBuffer(te);
                var ee = te._muted || Ne._muted ? 0 : te._volume;
                he.gain.setValueAtTime(ee, ye.ctx.currentTime), te._playStart = ye.ctx.currentTime, "undefined" === typeof he.bufferSource.start ? te._loop ? he.bufferSource.noteGrainOn(0, se, 86400) : he.bufferSource.noteGrainOn(0, se, Qe) : te._loop ? he.bufferSource.start(0, se, 86400) : he.bufferSource.start(0, se, Qe), xe !== 1 / 0 && (Ne._endTimers[te._id] = setTimeout(Ne._ended.bind(Ne, te), xe)), Pe || setTimeout((function() {
                  Ne._emit("play", te._id), Ne._loadQueue()
                }), 0)
              };
              "running" === ye.state && "interrupted" !== ye.ctx.state ? ue() : (Ne._playLock = !0, Ne.once("resume", ue), Ne._clearTimer(te._id))
            } else {
              var He = function() {
                he.currentTime = se, he.muted = te._muted || Ne._muted || ye._muted || he.muted, he.volume = te._volume * ye.volume(), he.playbackRate = te._rate;
                try {
                  var Me = he.play();
                  if (Me && "undefined" !== typeof Promise && (Me instanceof Promise || "function" === typeof Me.then) ? (Ne._playLock = !0, me(), Me.then((function() {
                      Ne._playLock = !1, he._unlocked = !0, Pe ? Ne._loadQueue() : Ne._emit("play", te._id)
                    })).catch((function() {
                      Ne._playLock = !1, Ne._emit("playerror", te._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), te._ended = !0, te.YR = !0
                    }))) : Pe || (Ne._playLock = !1, me(), Ne._emit("play", te._id)), he.playbackRate = te._rate, he.paused) return void Ne._emit("playerror", te._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ee || te._loop ? Ne._endTimers[te._id] = setTimeout(Ne._ended.bind(Ne, te), xe) : (Ne._endTimers[te._id] = function() {
                    Ne._ended(te), he.removeEventListener("ended", Ne._endTimers[te._id], !1)
                  }, he.addEventListener("ended", Ne._endTimers[te._id], !1))
                } catch (qe) {
                  Ne._emit("playerror", te._id, qe)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === he.src && (he.src = Ne._src, he.load());
              var Xe = window && window.ejecta || !he.readyState && ye._navigator.isCocoonJS;
              if (he.readyState >= 3 || Xe) He();
              else {
                Ne._playLock = !0, Ne._state = "loading";
                var de = function() {
                  Ne._state = "loaded", He(), he.removeEventListener(ye._canPlayEvent, de, !1)
                };
                he.addEventListener(ye._canPlayEvent, de, !1), Ne._clearTimer(te._id)
              }
            }
            return te._id
          }
          Ne._ended(te)
        },
        pause: function(ee) {
          var Pe = this;
          if ("loaded" !== Pe._state || Pe._playLock) return Pe._queue.push({
            event: "pause",
            action: function() {
              Pe.pause(ee)
            }
          }), Pe;
          for (var Ne = Pe._getSoundIds(ee), Me = 0; Me < Ne.length; Me++) {
            Pe._clearTimer(Ne[Me]);
            var qe = Pe._soundById(Ne[Me]);
            if (qe && !qe.YR && (qe._seek = Pe.seek(Ne[Me]), qe._rateSeek = 0, qe.YR = !0, Pe._stopFade(Ne[Me]), qe._node))
              if (Pe._webAudio) {
                if (!qe._node.bufferSource) continue;
                "undefined" === typeof qe._node.bufferSource.stop ? qe._node.bufferSource.noteOff(0) : qe._node.bufferSource.stop(0), Pe._cleanBuffer(qe._node)
              } else isNaN(qe._node.duration) && qe._node.duration !== 1 / 0 || qe._node.pause();
            arguments[1] || Pe._emit("pause", qe ? qe._id : null)
          }
          return Pe
        },
        stop: function(ee, Pe) {
          var Ne = this;
          if ("loaded" !== Ne._state || Ne._playLock) return Ne._queue.push({
            event: "stop",
            action: function() {
              Ne.stop(ee)
            }
          }), Ne;
          for (var Me = Ne._getSoundIds(ee), qe = 0; qe < Me.length; qe++) {
            Ne._clearTimer(Me[qe]);
            var ye = Ne._soundById(Me[qe]);
            ye && (ye._seek = ye._start || 0, ye._rateSeek = 0, ye.YR = !0, ye._ended = !0, Ne._stopFade(Me[qe]), ye._node && (Ne._webAudio ? ye._node.bufferSource && ("undefined" === typeof ye._node.bufferSource.stop ? ye._node.bufferSource.noteOff(0) : ye._node.bufferSource.stop(0), Ne._cleanBuffer(ye._node)) : isNaN(ye._node.duration) && ye._node.duration !== 1 / 0 || (ye._node.currentTime = ye._start || 0, ye._node.pause(), ye._node.duration === 1 / 0 && Ne._clearSound(ye._node))), Pe || Ne._emit("stop", ye._id))
          }
          return Ne
        },
        mute: function(ee, Pe) {
          var Ne = this;
          if ("loaded" !== Ne._state || Ne._playLock) return Ne._queue.push({
            event: "mute",
            action: function() {
              Ne.mute(ee, Pe)
            }
          }), Ne;
          if ("undefined" === typeof Pe) {
            if ("boolean" !== typeof ee) return Ne._muted;
            Ne._muted = ee
          }
          for (var Me = Ne._getSoundIds(Pe), qe = 0; qe < Me.length; qe++) {
            var Ye = Ne._soundById(Me[qe]);
            Ye && (Ye._muted = ee, Ye._interval && Ne._stopFade(Ye._id), Ne._webAudio && Ye._node ? Ye._node.gain.setValueAtTime(ee ? 0 : Ye._volume, ye.ctx.currentTime) : Ye._node && (Ye._node.muted = !!ye._muted || ee), Ne._emit("mute", Ye._id))
          }
          return Ne
        },
        volume: function() {
          var ee, Pe, Ne, Me = this,
            qe = arguments;
          if (0 === qe.length) return Me._volume;
          if (1 === qe.length || 2 === qe.length && "undefined" === typeof qe[1] ? Me._getSoundIds().indexOf(qe[0]) >= 0 ? Pe = parseInt(qe[0], 10) : ee = parseFloat(qe[0]) : qe.length >= 2 && (ee = parseFloat(qe[0]), Pe = parseInt(qe[1], 10)), !("undefined" !== typeof ee && ee >= 0 && ee <= 1)) return (Ne = Pe ? Me._soundById(Pe) : Me._sounds[0]) ? Ne._volume : 0;
          if ("loaded" !== Me._state || Me._playLock) return Me._queue.push({
            event: "volume",
            action: function() {
              Me.volume.apply(Me, qe)
            }
          }), Me;
          "undefined" === typeof Pe && (Me._volume = ee), Pe = Me._getSoundIds(Pe);
          for (var Ye = 0; Ye < Pe.length; Ye++)(Ne = Me._soundById(Pe[Ye])) && (Ne._volume = ee, qe[2] || Me._stopFade(Pe[Ye]), Me._webAudio && Ne._node && !Ne._muted ? Ne._node.gain.setValueAtTime(ee, ye.ctx.currentTime) : Ne._node && !Ne._muted && (Ne._node.volume = ee * ye.volume()), Me._emit("volume", Ne._id));
          return Me
        },
        fade: function(ee, Pe, Ne, Me) {
          var qe = this;
          if ("loaded" !== qe._state || qe._playLock) return qe._queue.push({
            event: "fade",
            action: function() {
              qe.fade(ee, Pe, Ne, Me)
            }
          }), qe;
          ee = Math.min(Math.max(0, parseFloat(ee)), 1), Pe = Math.min(Math.max(0, parseFloat(Pe)), 1), Ne = parseFloat(Ne), qe.volume(ee, Me);
          for (var Ye = qe._getSoundIds(Me), te = 0; te < Ye.length; te++) {
            var le = qe._soundById(Ye[te]);
            if (le) {
              if (Me || qe._stopFade(Ye[te]), qe._webAudio && !le._muted) {
                var se = ye.ctx.currentTime,
                  Qe = se + Ne / 1e3;
                le._volume = ee, le._node.gain.setValueAtTime(ee, se), le._node.gain.linearRampToValueAtTime(Pe, Qe)
              }
              qe._startFadeInterval(le, ee, Pe, Ne, Ye[te], "undefined" === typeof Me)
            }
          }
          return qe
        },
        _startFadeInterval: function(ee, Pe, Ne, Me, qe, ye) {
          var Ye = this,
            te = Pe,
            le = Ne - Pe,
            se = Math.abs(le / .01),
            Qe = Math.max(4, se > 0 ? Me / se : Me),
            xe = Date.now();
          ee._fadeTo = Ne, ee._interval = setInterval((function() {
            var qe = (Date.now() - xe) / Me;
            xe = Date.now(), te += le * qe, te = Math.round(100 * te) / 100, te = le < 0 ? Math.max(Ne, te) : Math.min(Ne, te), Ye._webAudio ? ee._volume = te : Ye.volume(te, ee._id, !0), ye && (Ye._volume = te), (Ne < Pe && te <= Ne || Ne > Pe && te >= Ne) && (clearInterval(ee._interval), ee._interval = null, ee._fadeTo = null, Ye.volume(Ne, ee._id), Ye._emit("fade", ee._id))
          }), Qe)
        },
        _stopFade: function(ee) {
          var Pe = this,
            Ne = Pe._soundById(ee);
          return Ne && Ne._interval && (Pe._webAudio && Ne._node.gain.cancelScheduledValues(ye.ctx.currentTime), clearInterval(Ne._interval), Ne._interval = null, Pe.volume(Ne._fadeTo, ee), Ne._fadeTo = null, Pe._emit("fade", ee)), Pe
        },
        loop: function() {
          var ee, Pe, Ne, Me = this,
            qe = arguments;
          if (0 === qe.length) return Me._loop;
          if (1 === qe.length) {
            if ("boolean" !== typeof qe[0]) return !!(Ne = Me._soundById(parseInt(qe[0], 10))) && Ne._loop;
            ee = qe[0], Me._loop = ee
          } else 2 === qe.length && (ee = qe[0], Pe = parseInt(qe[1], 10));
          for (var ye = Me._getSoundIds(Pe), Ye = 0; Ye < ye.length; Ye++)(Ne = Me._soundById(ye[Ye])) && (Ne._loop = ee, Me._webAudio && Ne._node && Ne._node.bufferSource && (Ne._node.bufferSource.loop = ee, ee && (Ne._node.bufferSource.loopStart = Ne._start || 0, Ne._node.bufferSource.loopEnd = Ne._stop, Me.playing(ye[Ye]) && (Me.pause(ye[Ye], !0), Me.play(ye[Ye], !0)))));
          return Me
        },
        rate: function() {
          var ee, Pe, Ne, Me = this,
            qe = arguments;
          if (0 === qe.length) Pe = Me._sounds[0]._id;
          else if (1 === qe.length) {
            Me._getSoundIds().indexOf(qe[0]) >= 0 ? Pe = parseInt(qe[0], 10) : ee = parseFloat(qe[0])
          } else 2 === qe.length && (ee = parseFloat(qe[0]), Pe = parseInt(qe[1], 10));
          if ("number" !== typeof ee) return (Ne = Me._soundById(Pe)) ? Ne._rate : Me._rate;
          if ("loaded" !== Me._state || Me._playLock) return Me._queue.push({
            event: "rate",
            action: function() {
              Me.rate.apply(Me, qe)
            }
          }), Me;
          "undefined" === typeof Pe && (Me._rate = ee), Pe = Me._getSoundIds(Pe);
          for (var Ye = 0; Ye < Pe.length; Ye++)
            if (Ne = Me._soundById(Pe[Ye])) {
              Me.playing(Pe[Ye]) && (Ne._rateSeek = Me.seek(Pe[Ye]), Ne._playStart = Me._webAudio ? ye.ctx.currentTime : Ne._playStart), Ne._rate = ee, Me._webAudio && Ne._node && Ne._node.bufferSource ? Ne._node.bufferSource.playbackRate.setValueAtTime(ee, ye.ctx.currentTime) : Ne._node && (Ne._node.playbackRate = ee);
              var te = Me.seek(Pe[Ye]),
                le = 1e3 * ((Me._sprite[Ne._sprite][0] + Me._sprite[Ne._sprite][1]) / 1e3 - te) / Math.abs(Ne._rate);
              !Me._endTimers[Pe[Ye]] && Ne.YR || (Me._clearTimer(Pe[Ye]), Me._endTimers[Pe[Ye]] = setTimeout(Me._ended.bind(Me, Ne), le)), Me._emit("rate", Ne._id)
            } return Me
        },
        seek: function() {
          var ee, Pe, Ne = this,
            Me = arguments;
          if (0 === Me.length) Ne._sounds.length && (Pe = Ne._sounds[0]._id);
          else if (1 === Me.length) {
            Ne._getSoundIds().indexOf(Me[0]) >= 0 ? Pe = parseInt(Me[0], 10) : Ne._sounds.length && (Pe = Ne._sounds[0]._id, ee = parseFloat(Me[0]))
          } else 2 === Me.length && (ee = parseFloat(Me[0]), Pe = parseInt(Me[1], 10));
          if ("undefined" === typeof Pe) return 0;
          if ("number" === typeof ee && ("loaded" !== Ne._state || Ne._playLock)) return Ne._queue.push({
            event: "seek",
            action: function() {
              Ne.seek.apply(Ne, Me)
            }
          }), Ne;
          var qe = Ne._soundById(Pe);
          if (qe) {
            if (!("number" === typeof ee && ee >= 0)) {
              if (Ne._webAudio) {
                var Ye = Ne.playing(Pe) ? ye.ctx.currentTime - qe._playStart : 0,
                  te = qe._rateSeek ? qe._rateSeek - qe._seek : 0;
                return qe._seek + (te + Ye * Math.abs(qe._rate))
              }
              return qe._node.currentTime
            }
            var le = Ne.playing(Pe);
            le && Ne.pause(Pe, !0), qe._seek = ee, qe._ended = !1, Ne._clearTimer(Pe), Ne._webAudio || !qe._node || isNaN(qe._node.duration) || (qe._node.currentTime = ee);
            var se = function() {
              le && Ne.play(Pe, !0), Ne._emit("seek", Pe)
            };
            if (le && !Ne._webAudio) {
              var Qe = function() {
                Ne._playLock ? setTimeout(Qe, 0) : se()
              };
              setTimeout(Qe, 0)
            } else se()
          }
          return Ne
        },
        playing: function(ee) {
          var Pe = this;
          if ("number" === typeof ee) {
            var Ne = Pe._soundById(ee);
            return !!Ne && !Ne.YR
          }
          for (var Me = 0; Me < Pe._sounds.length; Me++)
            if (!Pe._sounds[Me].YR) return !0;
          return !1
        },
        duration: function(ee) {
          var Pe = this,
            Ne = Pe._duration,
            Me = Pe._soundById(ee);
          return Me && (Ne = Pe._sprite[Me._sprite][1] / 1e3), Ne
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ee = this, Pe = ee._sounds, Ne = 0; Ne < Pe.length; Ne++) Pe[Ne].YR || ee.stop(Pe[Ne]._id), ee._webAudio || (ee._clearSound(Pe[Ne]._node), Pe[Ne]._node.removeEventListener("error", Pe[Ne]._errorFn, !1), Pe[Ne]._node.removeEventListener(ye._canPlayEvent, Pe[Ne]._loadFn, !1), Pe[Ne]._node.removeEventListener("ended", Pe[Ne]._endFn, !1), ye._releaseHtml5Audio(Pe[Ne]._node)), delete Pe[Ne]._node, ee._clearTimer(Pe[Ne]._id);
          var Me = ye._howls.indexOf(ee);
          Me >= 0 && ye._howls.splice(Me, 1);
          var qe = !0;
          for (Ne = 0; Ne < ye._howls.length; Ne++)
            if (ye._howls[Ne]._src === ee._src || ee._src.indexOf(ye._howls[Ne]._src) >= 0) {
              qe = !1;
              break
            } return le && qe && delete le[ee._src], ye.noAudio = !1, ee._state = "unloaded", ee._sounds = [], ee = null, null
        },
        on: function(ee, Pe, Ne, Me) {
          var qe = this["_on" + ee];
          return "function" === typeof Pe && qe.push(Me ? {
            id: Ne,
            Ex: Pe,
            once: Me
          } : {
            id: Ne,
            Ex: Pe
          }), this
        },
        off: function(ee, Pe, Ne) {
          var Me = this,
            qe = Me["_on" + ee],
            ye = 0;
          if ("number" === typeof Pe && (Ne = Pe, Pe = null), Pe || Ne)
            for (ye = 0; ye < qe.length; ye++) {
              var Ye = Ne === qe[ye].id;
              if (Pe === qe[ye].Ex && Ye || !Pe && Ye) {
                qe.splice(ye, 1);
                break
              }
            } else if (ee) Me["_on" + ee] = [];
            else {
              var te = Object.keys(Me);
              for (ye = 0; ye < te.length; ye++) 0 === te[ye].indexOf("_on") && Array.isArray(Me[te[ye]]) && (Me[te[ye]] = [])
            } return Me
        },
        once: function(ee, Pe, Ne) {
          return this.on(ee, Pe, Ne, 1), this
        },
        _emit: function(ee, Pe, Ne) {
          for (var Me = this, qe = Me["_on" + ee], ye = qe.length - 1; ye >= 0; ye--) qe[ye].id && qe[ye].id !== Pe && "load" !== ee || (setTimeout(function(ee) {
            ee.call(this, Pe, Ne)
          }.bind(Me, qe[ye].Ex), 0), qe[ye].once && Me.off(ee, qe[ye].Ex, qe[ye].id));
          return Me._loadQueue(ee), Me
        },
        _loadQueue: function(ee) {
          var Pe = this;
          if (Pe._queue.length > 0) {
            var Ne = Pe._queue[0];
            Ne.event === ee && (Pe._queue.shift(), Pe._loadQueue()), ee || Ne.action()
          }
          return Pe
        },
        _ended: function(ee) {
          var Pe = this,
            Ne = ee._sprite;
          if (!Pe._webAudio && ee._node && !ee._node.paused && !ee._node.ended && ee._node.currentTime < ee._stop) return setTimeout(Pe._ended.bind(Pe, ee), 100), Pe;
          var Me = !(!ee._loop && !Pe._sprite[Ne][2]);
          if (Pe._emit("end", ee._id), !Pe._webAudio && Me && Pe.stop(ee._id, !0).play(ee._id), Pe._webAudio && Me) {
            Pe._emit("play", ee._id), ee._seek = ee._start || 0, ee._rateSeek = 0, ee._playStart = ye.ctx.currentTime;
            var qe = 1e3 * (ee._stop - ee._start) / Math.abs(ee._rate);
            Pe._endTimers[ee._id] = setTimeout(Pe._ended.bind(Pe, ee), qe)
          }
          return Pe._webAudio && !Me && (ee.YR = !0, ee._ended = !0, ee._seek = ee._start || 0, ee._rateSeek = 0, Pe._clearTimer(ee._id), Pe._cleanBuffer(ee._node), ye._autoSuspend()), Pe._webAudio || Me || Pe.stop(ee._id, !0), Pe
        },
        _clearTimer: function(ee) {
          var Pe = this;
          if (Pe._endTimers[ee]) {
            if ("function" !== typeof Pe._endTimers[ee]) clearTimeout(Pe._endTimers[ee]);
            else {
              var Ne = Pe._soundById(ee);
              Ne && Ne._node && Ne._node.removeEventListener("ended", Pe._endTimers[ee], !1)
            }
            delete Pe._endTimers[ee]
          }
          return Pe
        },
        _soundById: function(ee) {
          for (var Pe = this, Ne = 0; Ne < Pe._sounds.length; Ne++)
            if (ee === Pe._sounds[Ne]._id) return Pe._sounds[Ne];
          return null
        },
        _inactiveSound: function() {
          var ee = this;
          ee._drain();
          for (var Pe = 0; Pe < ee._sounds.length; Pe++)
            if (ee._sounds[Pe]._ended) return ee._sounds[Pe].reset();
          return new te(ee)
        },
        _drain: function() {
          var ee = this,
            Pe = ee._pool,
            Ne = 0,
            Me = 0;
          if (!(ee._sounds.length < Pe)) {
            for (Me = 0; Me < ee._sounds.length; Me++) ee._sounds[Me]._ended && Ne++;
            for (Me = ee._sounds.length - 1; Me >= 0; Me--) {
              if (Ne <= Pe) return;
              ee._sounds[Me]._ended && (ee._webAudio && ee._sounds[Me]._node && ee._sounds[Me]._node.disconnect(0), ee._sounds.splice(Me, 1), Ne--)
            }
          }
        },
        _getSoundIds: function(ee) {
          if ("undefined" === typeof ee) {
            for (var Pe = [], Ne = 0; Ne < this._sounds.length; Ne++) Pe.push(this._sounds[Ne]._id);
            return Pe
          }
          return [ee]
        },
        _refreshBuffer: function(ee) {
          return ee._node.bufferSource = ye.ctx.createBufferSource(), ee._node.bufferSource.buffer = le[this._src], ee._panner ? ee._node.bufferSource.connect(ee._panner) : ee._node.bufferSource.connect(ee._node), ee._node.bufferSource.loop = ee._loop, ee._loop && (ee._node.bufferSource.loopStart = ee._start || 0, ee._node.bufferSource.loopEnd = ee._stop || 0), ee._node.bufferSource.playbackRate.setValueAtTime(ee._rate, ye.ctx.currentTime), this
        },
        _cleanBuffer: function(ee) {
          var Pe = ye._navigator && ye._navigator.vendor.indexOf("Apple") >= 0;
          if (ye._scratchBuffer && ee.bufferSource && (ee.bufferSource.onended = null, ee.bufferSource.disconnect(0), Pe)) try {
            ee.bufferSource.buffer = ye._scratchBuffer
          } catch (Ne) {}
          return ee.bufferSource = null, this
        },
        _clearSound: function(ee) {
          /MSIE |Trident\//.test(ye._navigator && ye._navigator.userAgent) || (ee.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var te = function(ee) {
        this._parent = ee, this.init()
      };
      te.prototype = {
        init: function() {
          var ee = this,
            Pe = ee._parent;
          return ee._muted = Pe._muted, ee._loop = Pe._loop, ee._volume = Pe._volume, ee._rate = Pe._rate, ee._seek = 0, ee.YR = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++ye._counter, Pe._sounds.push(ee), ee.create(), ee
        },
        create: function() {
          var ee = this,
            Pe = ee._parent,
            Ne = ye._muted || ee._muted || ee._parent._muted ? 0 : ee._volume;
          return Pe._webAudio ? (ee._node = "undefined" === typeof ye.ctx.createGain ? ye.ctx.createGainNode() : ye.ctx.createGain(), ee._node.gain.setValueAtTime(Ne, ye.ctx.currentTime), ee._node.paused = !0, ee._node.connect(ye.masterGain)) : ye.noAudio || (ee._node = ye._obtainHtml5Audio(), ee._errorFn = ee._errorListener.bind(ee), ee._node.addEventListener("error", ee._errorFn, !1), ee._loadFn = ee._loadListener.bind(ee), ee._node.addEventListener(ye._canPlayEvent, ee._loadFn, !1), ee._endFn = ee._endListener.bind(ee), ee._node.addEventListener("ended", ee._endFn, !1), ee._node.src = Pe._src, ee._node.preload = !0 === Pe._preload ? "auto" : Pe._preload, ee._node.volume = Ne * ye.volume(), ee._node.load()), ee
        },
        reset: function() {
          var ee = this,
            Pe = ee._parent;
          return ee._muted = Pe._muted, ee._loop = Pe._loop, ee._volume = Pe._volume, ee._rate = Pe._rate, ee._seek = 0, ee._rateSeek = 0, ee.YR = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++ye._counter, ee
        },
        _errorListener: function() {
          var ee = this;
          ee._parent._emit("loaderror", ee._id, ee._node.error ? ee._node.error.code : 0), ee._node.removeEventListener("error", ee._errorFn, !1)
        },
        _loadListener: function() {
          var ee = this,
            Pe = ee._parent;
          Pe._duration = Math.ceil(10 * ee._node.duration) / 10, 0 === Object.keys(Pe._sprite).length && (Pe._sprite = {
            __default: [0, 1e3 * Pe._duration]
          }), "loaded" !== Pe._state && (Pe._state = "loaded", Pe._emit("load"), Pe._loadQueue()), ee._node.removeEventListener(ye._canPlayEvent, ee._loadFn, !1)
        },
        _endListener: function() {
          var ee = this,
            Pe = ee._parent;
          Pe._duration === 1 / 0 && (Pe._duration = Math.ceil(10 * ee._node.duration) / 10, Pe._sprite.__default[1] === 1 / 0 && (Pe._sprite.__default[1] = 1e3 * Pe._duration), Pe._ended(ee)), ee._node.removeEventListener("ended", ee._endFn, !1)
        }
      };
      var le = {},
        se = function(ee) {
          var Pe = ee._src;
          if (le[Pe]) return ee._duration = le[Pe].duration, void Re(ee);
          if (/^data:[^;]+;base64,/.test(Pe)) {
            for (var Ne = atob(Pe.split(",")[1]), Me = new Uint8Array(Ne.length), qe = 0; qe < Ne.length; ++qe) Me[qe] = Ne.charCodeAt(qe);
            xe(Me.buffer, ee)
          } else {
            var ye = new XMLHttpRequest;
            ye.open(ee._xhr.method, Pe, !0), ye.withCredentials = ee._xhr.withCredentials, ye.responseType = "arraybuffer", ee._xhr.headers && Object.keys(ee._xhr.headers).forEach((function(Pe) {
              ye.setRequestHeader(Pe, ee._xhr.headers[Pe])
            })), ye.onload = function() {
              var Pe = (ye.status + "")[0];
              "0" === Pe || "2" === Pe || "3" === Pe ? xe(ye.response, ee) : ee._emit("loaderror", null, "Failed loading audio file with status: " + ye.status + ".")
            }, ye.onerror = function() {
              ee._webAudio && (ee._html5 = !0, ee._webAudio = !1, ee._sounds = [], delete le[Pe], ee.load())
            }, Qe(ye)
          }
        },
        Qe = function(ee) {
          try {
            ee.send()
          } catch (Pe) {
            ee.onerror()
          }
        },
        xe = function(ee, Pe) {
          var Ne = function() {
              Pe._emit("loaderror", null, "Decoding audio data failed.")
            },
            Me = function(ee) {
              ee && Pe._sounds.length > 0 ? (le[Pe._src] = ee, Re(Pe, ee)) : Ne()
            };
          "undefined" !== typeof Promise && 1 === ye.ctx.decodeAudioData.length ? ye.ctx.decodeAudioData(ee).then(Me).catch(Ne) : ye.ctx.decodeAudioData(ee, Me, Ne)
        },
        Re = function(ee, Pe) {
          Pe && !ee._duration && (ee._duration = Pe.duration), 0 === Object.keys(ee._sprite).length && (ee._sprite = {
            __default: [0, 1e3 * ee._duration]
          }), "loaded" !== ee._state && (ee._state = "loaded", ee._emit("load"), ee._loadQueue())
        },
        Le = function() {
          if (ye.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? ye.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? ye.ctx = new webkitAudioContext : ye.usingWebAudio = !1
            } catch (qe) {
              ye.usingWebAudio = !1
            }
            ye.ctx || (ye.usingWebAudio = !1);
            var ee = /iP(hone|od|ad)/.test(ye._navigator && ye._navigator.platform),
              Pe = ye._navigator && ye._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Ne = Pe ? parseInt(Pe[1], 10) : null;
            if (ee && Ne && Ne < 9) {
              var Me = /safari/.test(ye._navigator && ye._navigator.userAgent.toLowerCase());
              ye._navigator && !Me && (ye.usingWebAudio = !1)
            }
            ye.usingWebAudio && (ye.masterGain = "undefined" === typeof ye.ctx.createGain ? ye.ctx.createGainNode() : ye.ctx.createGain(), ye.masterGain.gain.setValueAtTime(ye._muted ? 0 : ye._volume, ye.ctx.currentTime), ye.masterGain.connect(ye.ctx.destination)), ye._setup()
          }
        };
      void 0 === (Me = function() {
        return {
          Howler: ye,
          Howl: Ye
        }
      }.apply(Pe, [])) || (ee.exports = Me), Pe.Howler = ye, Pe.Howl = Ye, "undefined" !== typeof Ne.g ? (Ne.g.HowlerGlobal = qe, Ne.g.Howler = ye, Ne.g.Howl = Ye, Ne.g.Sound = te) : "undefined" !== typeof window && (window.HowlerGlobal = qe, window.Howler = ye, window.Howl = Ye, window.Sound = te)
    }(),
    function() {
      var ee;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ee) {
        var Pe = this;
        if (!Pe.ctx || !Pe.ctx.listener) return Pe;
        for (var Ne = Pe._howls.length - 1; Ne >= 0; Ne--) Pe._howls[Ne].stereo(ee);
        return Pe
      }, HowlerGlobal.prototype.pos = function(ee, Pe, Ne) {
        var Me = this;
        return Me.ctx && Me.ctx.listener ? (Pe = "number" !== typeof Pe ? Me._pos[1] : Pe, Ne = "number" !== typeof Ne ? Me._pos[2] : Ne, "number" !== typeof ee ? Me._pos : (Me._pos = [ee, Pe, Ne], "undefined" !== typeof Me.ctx.listener.positionX ? (Me.ctx.listener.positionX.setTargetAtTime(Me._pos[0], Howler.ctx.currentTime, .1), Me.ctx.listener.positionY.setTargetAtTime(Me._pos[1], Howler.ctx.currentTime, .1), Me.ctx.listener.positionZ.setTargetAtTime(Me._pos[2], Howler.ctx.currentTime, .1)) : Me.ctx.listener.setPosition(Me._pos[0], Me._pos[1], Me._pos[2]), Me)) : Me
      }, HowlerGlobal.prototype.orientation = function(ee, Pe, Ne, Me, qe, ye) {
        var Ye = this;
        if (!Ye.ctx || !Ye.ctx.listener) return Ye;
        var te = Ye._orientation;
        return Pe = "number" !== typeof Pe ? te[1] : Pe, Ne = "number" !== typeof Ne ? te[2] : Ne, Me = "number" !== typeof Me ? te[3] : Me, qe = "number" !== typeof qe ? te[4] : qe, ye = "number" !== typeof ye ? te[5] : ye, "number" !== typeof ee ? te : (Ye._orientation = [ee, Pe, Ne, Me, qe, ye], "undefined" !== typeof Ye.ctx.listener.forwardX ? (Ye.ctx.listener.forwardX.setTargetAtTime(ee, Howler.ctx.currentTime, .1), Ye.ctx.listener.forwardY.setTargetAtTime(Pe, Howler.ctx.currentTime, .1), Ye.ctx.listener.forwardZ.setTargetAtTime(Ne, Howler.ctx.currentTime, .1), Ye.ctx.listener.upX.setTargetAtTime(Me, Howler.ctx.currentTime, .1), Ye.ctx.listener.upY.setTargetAtTime(qe, Howler.ctx.currentTime, .1), Ye.ctx.listener.upZ.setTargetAtTime(ye, Howler.ctx.currentTime, .1)) : Ye.ctx.listener.setOrientation(ee, Pe, Ne, Me, qe, ye), Ye)
      }, Howl.prototype.init = (ee = Howl.prototype.init, function(Pe) {
        var Ne = this;
        return Ne._orientation = Pe.orientation || [1, 0, 0], Ne._stereo = Pe.stereo || null, Ne._pos = Pe.pos || null, Ne._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Pe.coneInnerAngle ? Pe.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Pe.coneOuterAngle ? Pe.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Pe.coneOuterGain ? Pe.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Pe.distanceModel ? Pe.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Pe.maxDistance ? Pe.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Pe.panningModel ? Pe.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Pe.refDistance ? Pe.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Pe.rolloffFactor ? Pe.rolloffFactor : 1
        }, Ne._onstereo = Pe.onstereo ? [{
          Ex: Pe.onstereo
        }] : [], Ne._onpos = Pe.onpos ? [{
          Ex: Pe.onpos
        }] : [], Ne._onorientation = Pe.onorientation ? [{
          Ex: Pe.onorientation
        }] : [], ee.call(this, Pe)
      }), Howl.prototype.stereo = function(ee, Ne) {
        var Me = this;
        if (!Me._webAudio) return Me;
        if ("loaded" !== Me._state) return Me._queue.push({
          event: "stereo",
          action: function() {
            Me.stereo(ee, Ne)
          }
        }), Me;
        var qe = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Ne) {
          if ("number" !== typeof ee) return Me._stereo;
          Me._stereo = ee, Me._pos = [ee, 0, 0]
        }
        for (var ye = Me._getSoundIds(Ne), Ye = 0; Ye < ye.length; Ye++) {
          var te = Me._soundById(ye[Ye]);
          if (te) {
            if ("number" !== typeof ee) return te._stereo;
            te._stereo = ee, te._pos = [ee, 0, 0], te._node && (te._pannerAttr.panningModel = "equalpower", te._panner && te._panner.pan || Pe(te, qe), "spatial" === qe ? "undefined" !== typeof te._panner.positionX ? (te._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime), te._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), te._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : te._panner.setPosition(ee, 0, 0) : te._panner.pan.setValueAtTime(ee, Howler.ctx.currentTime)), Me._emit("stereo", te._id)
          }
        }
        return Me
      }, Howl.prototype.pos = function(ee, Ne, Me, qe) {
        var ye = this;
        if (!ye._webAudio) return ye;
        if ("loaded" !== ye._state) return ye._queue.push({
          event: "pos",
          action: function() {
            ye.pos(ee, Ne, Me, qe)
          }
        }), ye;
        if (Ne = "number" !== typeof Ne ? 0 : Ne, Me = "number" !== typeof Me ? -.5 : Me, "undefined" === typeof qe) {
          if ("number" !== typeof ee) return ye._pos;
          ye._pos = [ee, Ne, Me]
        }
        for (var Ye = ye._getSoundIds(qe), te = 0; te < Ye.length; te++) {
          var le = ye._soundById(Ye[te]);
          if (le) {
            if ("number" !== typeof ee) return le._pos;
            le._pos = [ee, Ne, Me], le._node && (le._panner && !le._panner.pan || Pe(le, "spatial"), "undefined" !== typeof le._panner.positionX ? (le._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime), le._panner.positionY.setValueAtTime(Ne, Howler.ctx.currentTime), le._panner.positionZ.setValueAtTime(Me, Howler.ctx.currentTime)) : le._panner.setPosition(ee, Ne, Me)), ye._emit("pos", le._id)
          }
        }
        return ye
      }, Howl.prototype.orientation = function(ee, Ne, Me, qe) {
        var ye = this;
        if (!ye._webAudio) return ye;
        if ("loaded" !== ye._state) return ye._queue.push({
          event: "orientation",
          action: function() {
            ye.orientation(ee, Ne, Me, qe)
          }
        }), ye;
        if (Ne = "number" !== typeof Ne ? ye._orientation[1] : Ne, Me = "number" !== typeof Me ? ye._orientation[2] : Me, "undefined" === typeof qe) {
          if ("number" !== typeof ee) return ye._orientation;
          ye._orientation = [ee, Ne, Me]
        }
        for (var Ye = ye._getSoundIds(qe), te = 0; te < Ye.length; te++) {
          var le = ye._soundById(Ye[te]);
          if (le) {
            if ("number" !== typeof ee) return le._orientation;
            le._orientation = [ee, Ne, Me], le._node && (le._panner || (le._pos || (le._pos = ye._pos || [0, 0, -.5]), Pe(le, "spatial")), "undefined" !== typeof le._panner.orientationX ? (le._panner.orientationX.setValueAtTime(ee, Howler.ctx.currentTime), le._panner.orientationY.setValueAtTime(Ne, Howler.ctx.currentTime), le._panner.orientationZ.setValueAtTime(Me, Howler.ctx.currentTime)) : le._panner.setOrientation(ee, Ne, Me)), ye._emit("orientation", le._id)
          }
        }
        return ye
      }, Howl.prototype.pannerAttr = function() {
        var ee, Ne, Me, qe = this,
          ye = arguments;
        if (!qe._webAudio) return qe;
        if (0 === ye.length) return qe._pannerAttr;
        if (1 === ye.length) {
          if ("object" !== typeof ye[0]) return (Me = qe._soundById(parseInt(ye[0], 10))) ? Me._pannerAttr : qe._pannerAttr;
          ee = ye[0], "undefined" === typeof Ne && (ee.pannerAttr || (ee.pannerAttr = {
            coneInnerAngle: ee.coneInnerAngle,
            coneOuterAngle: ee.coneOuterAngle,
            coneOuterGain: ee.coneOuterGain,
            distanceModel: ee.distanceModel,
            maxDistance: ee.maxDistance,
            refDistance: ee.refDistance,
            rolloffFactor: ee.rolloffFactor,
            panningModel: ee.panningModel
          }), qe._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ee.pannerAttr.coneInnerAngle ? ee.pannerAttr.coneInnerAngle : qe._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ee.pannerAttr.coneOuterAngle ? ee.pannerAttr.coneOuterAngle : qe._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ee.pannerAttr.coneOuterGain ? ee.pannerAttr.coneOuterGain : qe._coneOuterGain,
            distanceModel: "undefined" !== typeof ee.pannerAttr.distanceModel ? ee.pannerAttr.distanceModel : qe._distanceModel,
            maxDistance: "undefined" !== typeof ee.pannerAttr.maxDistance ? ee.pannerAttr.maxDistance : qe._maxDistance,
            refDistance: "undefined" !== typeof ee.pannerAttr.refDistance ? ee.pannerAttr.refDistance : qe._refDistance,
            rolloffFactor: "undefined" !== typeof ee.pannerAttr.rolloffFactor ? ee.pannerAttr.rolloffFactor : qe._rolloffFactor,
            panningModel: "undefined" !== typeof ee.pannerAttr.panningModel ? ee.pannerAttr.panningModel : qe._panningModel
          })
        } else 2 === ye.length && (ee = ye[0], Ne = parseInt(ye[1], 10));
        for (var Ye = qe._getSoundIds(Ne), te = 0; te < Ye.length; te++)
          if (Me = qe._soundById(Ye[te])) {
            var le = Me._pannerAttr;
            le = {
              coneInnerAngle: "undefined" !== typeof ee.coneInnerAngle ? ee.coneInnerAngle : le.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ee.coneOuterAngle ? ee.coneOuterAngle : le.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ee.coneOuterGain ? ee.coneOuterGain : le.coneOuterGain,
              distanceModel: "undefined" !== typeof ee.distanceModel ? ee.distanceModel : le.distanceModel,
              maxDistance: "undefined" !== typeof ee.maxDistance ? ee.maxDistance : le.maxDistance,
              refDistance: "undefined" !== typeof ee.refDistance ? ee.refDistance : le.refDistance,
              rolloffFactor: "undefined" !== typeof ee.rolloffFactor ? ee.rolloffFactor : le.rolloffFactor,
              panningModel: "undefined" !== typeof ee.panningModel ? ee.panningModel : le.panningModel
            };
            var se = Me._panner;
            se ? (se.coneInnerAngle = le.coneInnerAngle, se.coneOuterAngle = le.coneOuterAngle, se.coneOuterGain = le.coneOuterGain, se.distanceModel = le.distanceModel, se.maxDistance = le.maxDistance, se.refDistance = le.refDistance, se.rolloffFactor = le.rolloffFactor, se.panningModel = le.panningModel) : (Me._pos || (Me._pos = qe._pos || [0, 0, -.5]), Pe(Me, "spatial"))
          } return qe
      }, Sound.prototype.init = function(ee) {
        return function() {
          var Pe = this,
            Ne = Pe._parent;
          Pe._orientation = Ne._orientation, Pe._stereo = Ne._stereo, Pe._pos = Ne._pos, Pe._pannerAttr = Ne._pannerAttr, ee.call(this), Pe._stereo ? Ne.stereo(Pe._stereo) : Pe._pos && Ne.pos(Pe._pos[0], Pe._pos[1], Pe._pos[2], Pe._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ee) {
        return function() {
          var Pe = this,
            Ne = Pe._parent;
          return Pe._orientation = Ne._orientation, Pe._stereo = Ne._stereo, Pe._pos = Ne._pos, Pe._pannerAttr = Ne._pannerAttr, Pe._stereo ? Ne.stereo(Pe._stereo) : Pe._pos ? Ne.pos(Pe._pos[0], Pe._pos[1], Pe._pos[2], Pe._id) : Pe._panner && (Pe._panner.disconnect(0), Pe._panner = void 0, Ne._refreshBuffer(Pe)), ee.call(this)
        }
      }(Sound.prototype.reset);
      var Pe = function(ee, Pe) {
        "spatial" === (Pe = Pe || "spatial") ? (ee._panner = Howler.ctx.createPanner(), ee._panner.coneInnerAngle = ee._pannerAttr.coneInnerAngle, ee._panner.coneOuterAngle = ee._pannerAttr.coneOuterAngle, ee._panner.coneOuterGain = ee._pannerAttr.coneOuterGain, ee._panner.distanceModel = ee._pannerAttr.distanceModel, ee._panner.maxDistance = ee._pannerAttr.maxDistance, ee._panner.refDistance = ee._pannerAttr.refDistance, ee._panner.rolloffFactor = ee._pannerAttr.rolloffFactor, ee._panner.panningModel = ee._pannerAttr.panningModel, "undefined" !== typeof ee._panner.positionX ? (ee._panner.positionX.setValueAtTime(ee._pos[0], Howler.ctx.currentTime), ee._panner.positionY.setValueAtTime(ee._pos[1], Howler.ctx.currentTime), ee._panner.positionZ.setValueAtTime(ee._pos[2], Howler.ctx.currentTime)) : ee._panner.setPosition(ee._pos[0], ee._pos[1], ee._pos[2]), "undefined" !== typeof ee._panner.orientationX ? (ee._panner.orientationX.setValueAtTime(ee._orientation[0], Howler.ctx.currentTime), ee._panner.orientationY.setValueAtTime(ee._orientation[1], Howler.ctx.currentTime), ee._panner.orientationZ.setValueAtTime(ee._orientation[2], Howler.ctx.currentTime)) : ee._panner.setOrientation(ee._orientation[0], ee._orientation[1], ee._orientation[2])) : (ee._panner = Howler.ctx.createStereoPanner(), ee._panner.pan.setValueAtTime(ee._stereo, Howler.ctx.currentTime)), ee._panner.connect(ee._node), ee.YR || ee._parent.pause(ee._id, !0).play(ee._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);