export const id = 96;
export const ids = [88, 96, 132];
export const modules = {
  38617: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw,
      g: () => ow,
      j: () => Lw,
      l: () => pw
    });
    var Fw = Uw(127),
      Dw = Uw(2372);
    const uw = ".bloxdreplay",
      jw = "application/octet-stream";

    function pw() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${uw}`
    }

    function ow() {
      return !(0, Fw.isMobileApp)()
    }

    function Lw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw();
      return (0, Dw.d)(new Blob([ww], {
        type: jw
      }), Pw), Pw
    }
  },
  42317: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      d: () => ew
    });
    var Fw = Uw(797),
      Dw = Uw(36),
      uw = Uw(12450);
    const jw = "replayFileKeptForReload",
      pw = "replayFileKeptForReloadAt",
      ow = "replayFileKeptForReloadTab",
      Lw = 3e5,
      Kw = 5e3;
    async function tw(ww, Pw) {
      const Uw = Date.now(),
        uw = {
          at: Uw,
          bytes: ww,
          source: Pw
        },
        Lw = await Promise.race([(async () => await Dw.e.setItem(pw, Uw) && Dw.e.setItem(jw, uw))(), (0, Fw.H)(Kw).then((() => !1))]);
      Lw || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const tw = {
        at: Uw,
        Qt: Lw
      };
      Dw.k.setItem(ow, tw)
    }
    async function ew() {
      var ww;
      const Pw = Dw.k.getItem(ow);
      null !== Pw && Dw.k.removeItem(ow);
      const Uw = Date.now(),
        Fw = await Dw.e.getItem(pw),
        Kw = null !== Pw && Uw - Pw.at <= Lw,
        tw = null !== Pw && Fw === Pw.at;
      let ew = null;
      if (null !== Fw && (tw || ("number" !== typeof Fw || Uw - Fw > Lw)) && (ew = Kw && tw && Pw.Qt ? await Dw.e.getItem(jw) : null, await Promise.all([Dw.e.removeItem(pw), Dw.e.removeItem(jw)])), !Kw) return null;
      if ((null === (ww = ew) || void 0 === ww ? void 0 : ww.at) !== Pw.at) throw new Error(uw.d.replayNotKept.text);
      return {
        bytes: ew.bytes,
        source: ew.source
      }
    }
  },
  42308: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => uw,
      f: () => Dw
    });
    const Fw = [9];

    function Dw(ww) {
      return Fw.includes(ww)
    }

    function uw(ww) {
      return null !== ww && ww >= 3 && ww < Fw[0]
    }
  },
  12450: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      g: () => Lw,
      j: () => Kw,
      m: () => ow
    });
    var Fw = Uw(25);
    const Dw = 1500,
      uw = 1e3,
      jw = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      pw = new Set(Object.values(jw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function ow(ww) {
      return ww instanceof Error && pw.has(ww.message) ? ww.message : void 0
    }

    function Lw(ww) {
      Fw.l.Kt("hideBottomMessage", ww.text)
    }

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.timeoutMs) && void 0 !== Pw ? Pw : "Error" === ww.type ? Dw : uw;
      Fw.l.Kt("showBottomMessage", {
        message: ww.text,
        timeoutLength: Uw,
        type: ww.type
      })
    }
  },
  7858: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      Howl: () => Dw.Howl,
      Howler: () => Dw.Howler,
      howlerOutput: () => ow,
      howlerResumed: () => lw,
      musicOutput: () => sw,
      readyAudioContext: () => Hw,
      resumeHowler: () => Aw,
      whenAudioOutput: () => Zw
    });
    var Fw, Dw = Uw(7863),
      uw = Uw(6345),
      jw = Uw(7206);
    const pw = Dw.Howler,
      ow = pw;

    function Lw() {
      var ww, Pw;
      if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
      const Uw = navigator.audioSession;
      let Fw;
      "auto" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && (Uw.type = "ambient");
      try {
        Fw = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Dw = Fw.createGain();
      Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
    }
    pw._mobileUnloaded = !0;
    const Kw = pw.volume.bind(Dw.Howler);
    pw.volume = function() {
      return Lw(), Kw(...arguments)
    };
    const tw = pw.mute.bind(Dw.Howler);
    pw.mute = ww => (Lw(), tw(ww));
    const ew = Dw.Howl.prototype,
      Qw = ew.init;
    ew.init = function(ww) {
      return Lw(), Qw.call(this, ww)
    };
    let hw = [];
    const Ew = pw._setup;

    function Zw(ww) {
      pw.ctx && pw.masterGain ? ww() : hw.push(ww)
    }

    function gw() {
      for (; pw._html5AudioPool.length < pw.html5PoolSize;) {
        const ww = new Audio;
        ww._unlocked = !0, pw._releaseHtml5Audio(ww)
      }
      for (const Pw of pw._howls)
        if (!Pw._webAudio)
          for (const Uw of Pw._getSoundIds()) {
            var ww;
            const Fw = null === (ww = Pw._soundById(Uw)) || void 0 === ww ? void 0 : ww._node;
            Fw && !Fw._unlocked && (Fw._unlocked = !0, Fw.load())
          }
    }
    pw._setup = function() {
      if (null === Ew || void 0 === Ew || Ew.call(this), pw.ctx && pw.masterGain && hw.length > 0) {
        const Pw = hw;
        hw = [];
        for (const Uw of Pw) try {
          Uw()
        } catch (ww) {
          console.error("Audio output waiter failed", ww)
        }
      }
    }, (0, jw.k)() && (pw._unlockAudio = () => {
      const ww = pw.ctx;
      if (pw._audioUnlocked || !ww) return;
      pw.autoUnlock = !1;
      const Pw = ww.createBuffer(1, 1, 22050);
      pw._scratchBuffer = Pw;
      const Uw = new AbortController;
      let Fw = "afterPaint";
      const Dw = () => {
          var Fw;
          if (pw._audioUnlocked) return;
          null === (Fw = pw._autoResume) || void 0 === Fw || Fw.call(pw);
          const Dw = ww.createBufferSource();
          Dw.buffer = Pw, Dw.connect(ww.destination), Dw.start(0), ww.resume().catch((() => {})), Dw.onended = () => {
            Dw.disconnect(0), pw._audioUnlocked = !0, Uw.abort();
            for (const ww of pw._howls) ww._emit("unlock")
          }
        },
        ow = () => {
          gw(), Dw()
        },
        Lw = Pw => {
          if (gw(), "inTap" === Fw) {
            if ("running" === ww.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Dw()
          } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
            Fw = "inTap", Dw()
          })))
        };
      for (const uw of ["touchstart", "touchend"]) document.addEventListener(uw, ow, {
        capture: !0,
        signal: Uw.signal
      });
      for (const uw of jw.b) document.addEventListener(uw, Lw, {
        capture: !0,
        signal: Uw.signal
      })
    });
    let Ww = 0;
    const nw = null === (Fw = pw._autoSuspend) || void 0 === Fw ? void 0 : Fw.bind(Dw.Howler);

    function sw() {
      Hw();
      const {
        ctx: ww,
        masterGain: Pw
      } = pw;
      return ww && Pw ? {
        ctx: ww,
        destination: Pw,
        holdAwake: ww => {
          var Pw, Uw;
          (Ww += ww ? 1 : -1, ww) ? null === (Pw = pw._autoResume) || void 0 === Pw || Pw.call(pw): null === (Uw = pw._autoSuspend) || void 0 === Uw || Uw.call(pw)
        },
        sleep: () => {
          var Pw;
          if (Ww > 0 || "suspending" === pw.state || "running" !== ww.state) return;
          aw(), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw);
          const Uw = pw._suspendTimer;
          if (null === Uw || void 0 === Uw) return;
          clearTimeout(Uw), pw._suspendTimer = null, pw.state = "suspending";
          const Fw = () => {
            var ww, Pw;
            (pw.state = "suspended", pw._resumeAfterSuspend) && (delete pw._resumeAfterSuspend, null === (ww = pw._autoResume) || void 0 === ww || ww.call(pw), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw))
          };
          ww.suspend().then(Fw, Fw)
        },
        wake: Aw
      } : null
    }

    function aw() {
      pw._suspendTimer && (clearTimeout(pw._suspendTimer), pw._suspendTimer = null)
    }

    function Aw() {
      const ww = pw.ctx;
      if (ww && "running" !== ww.state) {
        if ("suspending" === pw.state) return pw._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
        aw(), ww.resume().then(dw, (() => {}))
      }
    }

    function lw() {
      "suspending" !== pw.state ? dw() : pw._resumeAfterSuspend = !0
    }

    function dw() {
      var ww;
      pw.state = "running";
      for (const Pw of pw._howls) Pw._emit("resume");
      null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
    }

    function Hw() {
      var ww;
      (pw.volume(), pw.ctx && pw.autoUnlock) && (null === (ww = pw._unlockAudio) || void 0 === ww || ww.call(pw))
    }
    nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
      console.error("Button click sound failed to load", ww)
    }))
  },
  55270: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      f: () => Dw
    });
    const Fw = ["recording", "freecam", "keyframe"];

    function Dw() {
      const ww = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ww[1]) << 32n | BigInt(ww[0])
    }
  },
  66043: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      HOLD_TIMEOUT_MS: () => Lw,
      ReplayViewer: () => tw
    });
    var Fw = Uw(12450),
      Dw = Uw(42317),
      uw = Uw(42308),
      jw = Uw(7214),
      pw = Uw(7773),
      ow = Uw(55270);
    const Lw = 1e4,
      Kw = new Set(["me"]);
    class tw {
      constructor(ww) {
        var Pw;
        this.deps = ww, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Pw = ww.now) && void 0 !== Pw ? Pw : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== pw.ed.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Fw.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ww, Pw) {
        var Uw, uw, jw, ow;
        const {
          client: Lw
        } = this.deps;
        if (!this.playback) {
          if (!Lw.setPlayback(!0)) throw new Error(Fw.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Kw = this.epoch;
        let tw;
        try {
          var ew;
          tw = await Lw.open(ww, (() => (0, Dw.c)(ww, Pw)), null !== (ew = Pw.followEntityId) && void 0 !== ew ? ew : null)
        } finally {
          this.loadingOpens--
        }
        if (Kw !== this.epoch && "reloading" !== tw) throw new Error(Fw.d.coreStopped.text);
        if ("opening" !== tw) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ww = function(ww) {
            switch (ww) {
              case "reloading":
                return null;
              case "stopped":
              case pw.Xc.ModuleTrap:
                return Fw.d.coreStopped;
              case pw.Xc.ModuleLoad:
                return Fw.d.viewerLoadFailed;
              case pw.Xc.TooLarge:
                return Fw.d.cantOpen
            }
          }(tw);
          if (null === ww) return;
          throw new Error(ww.text)
        }
        return this.rejectSave(new Error(Fw.d.saveClosed.text)), this.fileName = null !== (Uw = null !== (uw = Pw.fileName) && void 0 !== uw ? uw : null === (jw = Pw.fileHandle) || void 0 === jw ? void 0 : jw.name) && void 0 !== Uw ? Uw : null, this.fileHandle = null !== (ow = Pw.fileHandle) && void 0 !== ow ? ow : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ww, Pw) => {
          this.pendingOpen = {
            resolve: ww,
            reject: Pw
          }
        }))
      }
      play() {
        this.holds.has("me") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("me")
      }
      seek(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this.lastView;
        null !== Uw && (Pw || ww < Uw.yt) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ww, Pw)
      }
      setSpeed(ww) {
        this.deps.client.setSpeed(ww)
      }
      setCameraMode(ww) {
        this.deps.client.setCameraMode(ww)
      }
      cycleCameraMode() {
        const ww = this.lastView;
        null !== ww && ww.state !== pw.ed.None && this.setCameraMode(ow.b[(ow.b.indexOf(ww.cameraMode) + 1) % ow.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ww) {
        this.edited(this.deps.client.setKeyframe(ww))
      }
      moveKeyframe(ww, Pw) {
        this.edited(this.deps.client.moveKeyframe(ww, Pw))
      }
      deleteKeyframes(ww, Pw) {
        this.edited(this.deps.client.deleteKeyframes(ww, Pw))
      }
      setMark(ww) {
        this.edited(this.deps.client.setMark(ww))
      }
      crop(ww, Pw) {
        return !(Pw <= ww) && (null !== this.pendingSave ? (this.deps.notify(Fw.d.saveBusy), !1) : !!this.deps.client.crop(ww, Pw) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Fw.d.saveBusy.text)) : new Promise(((ww, Pw) => {
          const Uw = {
            resolve: ww,
            reject: Pw
          };
          this.pendingSave = Uw, this.editsAtSave = this.edits, this.deps.client.save((0, ow.f)()).then((ww => {
            this.pendingSave === Uw && this.saveStarted(ww)
          }), (ww => {
            this.pendingSave === Uw && this.rejectSave(ww instanceof Error ? ww : new Error(String(ww)))
          }))
        }))
      }
      saveStarted(ww) {
        switch (ww) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(ww, Pw) {
        var Uw, Fw;
        this.fileHandle = ww, this.fileName = null !== (Uw = null !== (Fw = null === ww || void 0 === ww ? void 0 : ww.name) && void 0 !== Fw ? Fw : Pw) && void 0 !== Uw ? Uw : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Fw.d.coreStopped.text)), this.rejectSave(new Error(Fw.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ww, Pw, Uw;
        const Fw = this.deps.client.view(),
          Dw = Fw !== this.lastView;
        this.lastView = Fw, this.opening && null !== Fw && Fw.state !== pw.ed.None && Fw.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, jw.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Fw && Fw.state === pw.ed.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Fw && Fw.state !== pw.ed.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const uw = 0 === this.settleFrames && 0 === (null !== (ww = null === (Pw = (Uw = this.deps).meshPending) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && uw && this.release("opening"), this.holds.has("seek") && uw && this.release("seek"), this.holds.has("crop") && !this.cropRunning && uw && this.release("crop");
        const ow = this.now();
        for (const [jw, pw] of this.holds) !Kw.has(jw) && ow - pw >= Lw && this.release(jw);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Dw && this.deps.onChange()
      }
      cropped() {
        (0, jw.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ww) {
        switch (ww.reason) {
          case pw.Xc.TooLarge:
            break;
          case pw.Xc.Open:
          case pw.Xc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Pw = (0, uw.e)(ww.version) ? Fw.d.replayTooOld : Fw.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(Pw), this.settleOpen(new Error(Pw.text));
            break
          }
          case pw.Xc.Crop:
            if (ww.code === pw.Wc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Fw.d.cropFailed);
            break;
          case pw.Xc.ModuleTrap:
          case pw.Xc.ModuleLoad:
          case pw.Xc.Port:
            this.moduleEnded(ww.reason === pw.Xc.ModuleTrap ? Fw.d.coreStopped : Fw.d.cantOpen);
            break;
          case pw.Xc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ww.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ww) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ww), this.settleOpen(new Error(ww.text))
      }
      saveDone(ww) {
        const Pw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pw || void 0 === Pw || Pw.resolve(ww)
      }
      saveFailed(ww) {
        this.rejectSave(new Error(ww ? Fw.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ww) {
        ww && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Fw.d.cropBusy.text)) : this.deps.notify(Fw.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ww) {
        const Pw = this.pendingOpen;
        this.pendingOpen = null, null === ww ? null === Pw || void 0 === Pw || Pw.resolve() : null === Pw || void 0 === Pw || Pw.reject(ww)
      }
      rejectSave(ww) {
        const Pw = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pw || void 0 === Pw || Pw.reject(ww)
      }
      hold(ww) {
        const Pw = 0 === this.holds.size;
        this.holds.set(ww, this.now()), Pw && this.deps.setHoldDraws(!0)
      }
      release(ww) {
        this.holds.delete(ww) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66039: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      MESH_TAIL_MS: () => Cw,
      PLAY_START_TIMEOUT_MS: () => Gw,
      startWasmReplayVideoExport: () => Rw
    });
    var Fw = Uw(2372),
      Dw = Uw(1813),
      uw = Uw(76),
      jw = Uw(1390),
      pw = Uw.n(jw),
      ow = Uw(1943),
      Lw = Uw(1629),
      Kw = Uw(127);
    const tw = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      ew = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Qw(ww) {
      return "webm" === ww ? tw : ew
    }

    function hw(ww) {
      for (const Pw of ww)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Pw)) return Pw;
      return null
    }

    function Ew(ww) {
      return null !== hw(Qw(ww))
    }
    var Zw = Uw(1597),
      gw = Uw(1428);
    const Ww = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function nw() {
      return Ew("webm") ? "webm" : Ew("mp4") ? "mp4" : "webm"
    }

    function sw(ww) {
      let {
        cards: Pw
      } = ww;
      return (0, gw.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Pw.map((ww => (0, gw.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, gw.jsx)(Zw.d, {
            level: 2,
            className: pw()("ReplayVideoExportOptionCard", {
              Selected: ww.selected,
              Disabled: ww.disabled
            }),
            onClick: () => {
              ww.disabled || ww.onSelect()
            },
            children: (0, gw.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, gw.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ww.label
              }), (0, gw.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ww.description
              })]
            })
          }), ww.disabled && ww.disabledReason && (0, gw.jsx)(Zw.d, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ww.disabledReason
          })]
        }, ww.id)))
      })
    }
    const aw = (0, uw.memo)((function(ww) {
      let {
        hasPlaybackMark: Pw,
        canIncludeUi: Uw,
        includeUiDisabledReason: Fw,
        selectionRef: Dw,
        closePopup: jw
      } = ww;
      const pw = Ew("webm") || Ew("mp4"),
        [tw, ew] = (0, uw.useState)(nw),
        [Qw, hw] = (0, uw.useState)(Uw),
        Zw = pw && Ew(tw);
      if (!pw) {
        const ww = (0, Kw.isMobile)() ? "screen recording" : "OBS";
        return (0, gw.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, gw.jsx)(Lw.c, {
            children: "Can't export video"
          }), (0, gw.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ww}.`
          }), (0, gw.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, gw.jsx)(ow.P, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Dw.options = null, jw()
              },
              children: "Close"
            })
          })]
        })
      }
      const aw = Pw ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Aw = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Qw,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            hw(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Qw,
          disabled: !Uw,
          disabledReason: Fw,
          onSelect: () => {
            hw(!0)
          }
        }],
        lw = Ww.map((ww => {
          const Pw = Ew(ww.id);
          return {
            id: ww.id,
            label: ww.label,
            description: ww.description,
            selected: tw === ww.id,
            disabled: !Pw,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              ew(ww.id)
            }
          }
        }));
      return (0, gw.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, gw.jsx)(Lw.c, {
          children: "Export video?"
        }), (0, gw.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: aw
        }), (0, gw.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, gw.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, gw.jsx)(sw, {
            cards: Aw
          })]
        }), (0, gw.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, gw.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, gw.jsx)(sw, {
            cards: lw
          })]
        }), (0, gw.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, gw.jsx)(ow.n, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Zw,
            onClick: () => {
              Dw.options = {
                format: tw,
                includeUi: Uw && Qw
              }, jw()
            },
            children: "Export"
          }), (0, gw.jsx)(ow.P, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Dw.options = null, jw()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Aw = Uw(38617),
      lw = Uw(12450),
      dw = Uw(7858),
      Hw = Uw(7216),
      qw = Uw(7214);
    let Mw = null;

    function mw() {
      return function() {
        const ww = (0, qw.c)();
        for (const {
            group: Pw,
            dataAttr: Uw
          }
          of Hw.g)
          if (Uw && ww[Pw]) return !0;
        return !1
      }() ? function() {
        var ww;
        return "function" === typeof(null === (ww = navigator.mediaDevices) || void 0 === ww ? void 0 : ww.getDisplayMedia)
      }() ? {
        canIncludeUi: !0,
        includeUiDisabledReason: null
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "Not supported on this device"
      } : {
        canIncludeUi: !1,
        includeUiDisabledReason: "No UI to include"
      }
    }
    async function fw(ww, Pw, Uw) {
      return ww ? async function() {
        const ww = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Pw of ww.getAudioTracks()) Pw.stop(), ww.removeTrack(Pw);
        return ww
      }(): Pw().captureStream(Math.max(1, Math.round(Uw)))
    }
    var Bw = Uw(43805);
    let zw = !1;

    function Yw(ww) {
      ww.holdInput(!1), (0, Bw.g)(!1)
    }
    async function Sw(ww) {
      var Pw, Uw;
      if ((0, Bw.d)() || zw) return;
      const uw = ww();
      if (!uw) return;
      if (!(0, Aw.g)()) return void Dw.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: lw.d.appCantSave.text,
        confirmText: "OK"
      });
      zw = !0;
      let jw = null;
      const pw = uw.playbackMarkInTick,
        {
          canIncludeUi: ow,
          includeUiDisabledReason: Lw
        } = mw();
      try {
        jw = await async function(ww) {
          let {
            hasPlaybackMark: Pw,
            canIncludeUi: Uw,
            includeUiDisabledReason: Fw
          } = ww;
          const uw = {
              options: null
            },
            jw = Dw.NotificationProvider.showCustomPopup({
              body: ww => (0, gw.jsx)(aw, {
                hasPlaybackMark: Pw,
                canIncludeUi: Uw,
                includeUiDisabledReason: Fw,
                selectionRef: uw,
                closePopup: ww
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await jw.getResult() ? null : uw.options
        }({
          hasPlaybackMark: null !== pw,
          canIncludeUi: ow,
          includeUiDisabledReason: Lw
        })
      } finally {
        zw = !1
      }
      if (!jw) return;
      const Kw = null !== (Pw = null === (Uw = uw.startFailure) || void 0 === Uw ? void 0 : Uw.call(uw)) && void 0 !== Pw ? Pw : null;
      if (null !== Kw) return void Dw.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Kw
      });
      if (! function(ww) {
          return !(0, Bw.d)() && ((0, Bw.g)(!0), ww.holdInput(!0), !0)
        }(uw)) return;
      let tw = null;
      try {
        tw = await fw(jw.includeUi, (() => uw.canvas()), uw.he)
      } catch (qw) {
        return console.error("Failed to create video stream for export", qw), Yw(uw), void Dw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: qw instanceof Error ? qw.message : "Could not start capture."
        })
      }
      let ew = null;
      const Ew = [];
      let Zw = null,
        Ww = null;
      try {
        var nw, sw, Hw;
        ew = uw.playbackSpeed(), uw.closeViewer(), uw.setPlaybackSpeed(1), uw.pause(), uw.seekToTick(null !== pw && void 0 !== pw ? pw : 0);
        const ww = await async function() {
          const ww = dw.Howler.masterGain;
          if (!dw.Howler.ctx || !ww) return null;
          await dw.Howler.ctx.resume();
          const Pw = dw.Howler.ctx.createMediaStreamDestination();
          ww.connect(Pw), Mw = Pw;
          const [Uw] = Pw.stream.getAudioTracks();
          return null !== Uw && void 0 !== Uw ? Uw : null
        }();
        Ww = new MediaStream;
        for (const Fw of tw.getVideoTracks()) Ww.addTrack(Fw);
        ww && Ww.addTrack(ww);
        const Pw = function(ww) {
          const Pw = hw(Qw(ww));
          if (!Pw) throw new Error(`No MediaRecorder mime type available for ${ww}`);
          return Pw
        }(jw.format);
        Zw = new MediaRecorder(Ww, {
          mimeType: Pw,
          videoBitsPerSecond: 8e6
        }), Zw.ondataavailable = ww => {
          ww.data.size > 0 && Ew.push(ww.data)
        };
        const Uw = new Promise((ww => {
          Zw.onstop = () => {
            ww()
          }
        }));
        await (null === (nw = uw.seekSettled) || void 0 === nw ? void 0 : nw.call(uw));
        const [ow] = tw.getVideoTracks();
        Zw.start(250), uw.play();
        const Lw = await
        function(ww, Pw, Uw) {
          return new Promise((Fw => {
            let Dw = !1;
            const uw = ww => {
                Dw || (Dw = !0, pw(), Pw.removeEventListener("ended", jw), Fw(ww))
              },
              jw = () => {
                uw("captureLost")
              },
              pw = ww.watchPlayback((() => {
                ww.isPlaying() || uw("completed")
              }));
            Pw.addEventListener("ended", jw), Uw.onerror = () => {
              uw("recorderError")
            }, "ended" !== Pw.readyState ? ww.isPlaying() || uw("completed") : uw("captureLost")
          }))
        }(uw, ow, Zw);
        if (uw.pause(), "inactive" !== Zw.state && Zw.stop(), await Uw, "captureLost" === Lw) return void Dw.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Lw) return void Dw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Kw = null !== (sw = null === (Hw = uw.playbackFailure) || void 0 === Hw ? void 0 : Hw.call(uw)) && void 0 !== sw ? sw : null;
        if (null !== Kw) return void Dw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Kw} Nothing was saved.`
        });
        const gw = new Blob(Ew, {
          type: Pw
        });
        gw.size > 0 ? (0, Fw.d)(gw, function(ww, Pw) {
          const Uw = function(ww) {
            return "mp4" === ww ? "mp4" : "webm"
          }(Pw);
          if (ww) return `${ww.replace(/\.bloxdreplay$/i,"")}.${Uw}`;
          return `bloxd-replay-${Date.now()}.${Uw}`
        }(uw.fileName(), jw.format)) : Dw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (qw) {
        console.error("Replay video export failed", qw), Dw.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: qw instanceof Error ? qw.message : "Something went wrong while exporting."
        })
      } finally {
        if (Zw && "inactive" !== Zw.state) try {
          Zw.stop()
        } catch (qw) {
          console.error("Failed to stop MediaRecorder", qw)
        }! function() {
          const ww = dw.Howler.masterGain;
          if (Mw && ww) {
            try {
              ww.disconnect(Mw)
            } catch (qw) {
              console.error("Failed to disconnect Howler export tee", qw)
            }
            Mw = null
          } else Mw = null
        }();
        for (const ww of tw.getTracks()) ww.stop();
        if (Ww)
          for (const ww of Ww.getTracks()) ww.stop();
        null !== ew && uw.setPlaybackSpeed(ew), uw.pause(), Yw(uw), uw.reopenViewer()
      }
    }
    var iw = Uw(66043),
      kw = Uw(7773),
      xw = Uw(4311);
    const Gw = iw.HOLD_TIMEOUT_MS + 5e3,
      vw = 50,
      Cw = 200;

    function yw(ww) {
      var Pw;
      return (null === (Pw = ww.view) || void 0 === Pw ? void 0 : Pw.state) === kw.ed.Cropping || ww.held.includes("crop")
    }

    function Rw(ww) {
      return Sw((() => function(ww) {
        var Pw, Uw, Fw, Dw, uw, jw;
        const pw = ww.viewer(),
          ow = null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.view) && void 0 !== Pw ? Pw : null,
          Lw = ww.canvas();
        if (!pw || !ow || ow.state === kw.ed.None || 0 === ow.totalTicks || !Lw || yw(pw)) return null;
        const Kw = null !== (Uw = ww.now) && void 0 !== Uw ? Uw : () => performance.now(),
          tw = pw.id,
          ew = () => {
            const Pw = ww.viewer();
            return Pw === pw && Pw.id === tw && Pw.isOpen ? Pw : null
          },
          Qw = Math.min(null !== (Fw = null === (Dw = ow.mark) || void 0 === Dw ? void 0 : Dw.outTick) && void 0 !== Fw ? Fw : 1 / 0, ow.totalTicks - 1);
        let hw = null,
          Ew = !1;
        const Zw = () => {
          var ww, Pw;
          return (null === (ww = ew()) || void 0 === ww || null === (Pw = ww.view) || void 0 === Pw ? void 0 : Pw.state) === kw.ed.Playing
        };
        return {
          he: kw.vd,
          playbackMarkInTick: null !== (uw = null === (jw = ow.mark) || void 0 === jw ? void 0 : jw.inTick) && void 0 !== uw ? uw : null,
          startFailure: () => {
            const ww = ew();
            return null === ww ? "Another replay opened. Export it again from there." : yw(ww) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = ew()) || void 0 === Pw ? void 0 : Pw.fileName) && void 0 !== ww ? ww : null
          },
          playbackSpeed: () => {
            var ww, Pw, Uw;
            return null !== (ww = null === (Pw = ew()) || void 0 === Pw || null === (Uw = Pw.view) || void 0 === Uw ? void 0 : Uw.speed) && void 0 !== ww ? ww : 1
          },
          setPlaybackSpeed: ww => {
            var Pw;
            null === (Pw = ew()) || void 0 === Pw || Pw.setSpeed(ww)
          },
          play: () => {
            var ww;
            Ew = !1, hw = Kw(), null === (ww = ew()) || void 0 === ww || ww.play()
          },
          pause: () => {
            var ww;
            null === (ww = ew()) || void 0 === ww || ww.pause()
          },
          seekToTick: ww => {
            var Pw;
            null === (Pw = ew()) || void 0 === Pw || Pw.seek(ww, !0)
          },
          seekSettled: () => new Promise((ww => {
            const Pw = setInterval((() => {
              const Uw = ew();
              null === Uw ? (clearInterval(Pw), ww()) : Uw.held.includes("seek") || (clearInterval(Pw), setTimeout(ww, Cw))
            }), vw)
          })),
          isPlaying: () => {
            var ww, Pw, Uw;
            return null !== hw && null !== ew() && (!!Zw() || !Ew && (null !== (ww = null === (Pw = ew()) || void 0 === Pw || null === (Uw = Pw.view) || void 0 === Uw ? void 0 : Uw.yt) && void 0 !== ww ? ww : 0) < Qw && Kw() - hw < Gw)
          },
          watchPlayback: Pw => {
            const Uw = ww.watchViewer((() => {
                Ew ||= null !== hw && Zw(), Pw()
              })),
              Fw = setTimeout(Pw, Gw + 1);
            return () => {
              clearTimeout(Fw), Uw()
            }
          },
          playbackFailure: () => {
            var ww, Pw;
            const Uw = ew();
            return null === Uw ? "The replay closed before the video finished." : (null !== (ww = null === (Pw = Uw.view) || void 0 === Pw ? void 0 : Pw.yt) && void 0 !== ww ? ww : 0) >= Qw ? null : Ew ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Lw,
          closeViewer: () => {
            ww.requestViewer("close")
          },
          reopenViewer: () => {
            ww.requestViewer("open")
          },
          holdInput: xw.c
        }
      }(ww)))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);