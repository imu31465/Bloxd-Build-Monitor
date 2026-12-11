export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  37451: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      h: () => Bx,
      i: () => fx,
      l: () => cx,
      p: () => ox
    });
    var Kx = Hx(113),
      rx = Hx(2199);
    const vx = ".bloxdreplay",
      Bx = "application/octet-stream";

    function ox() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vx}`
    }

    function fx() {
      return !(0, Kx.isMobileApp)()
    }

    function cx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox();
      return (0, rx.c)(new Blob([xx], {
        type: Bx
      }), Ex), Ex
    }
  },
  40959: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px,
      e: () => hx
    });
    var Kx = Hx(735),
      rx = Hx(42),
      vx = Hx(11706);
    const Bx = "replayFileKeptForReload",
      ox = "replayFileKeptForReloadAt",
      fx = "replayFileKeptForReloadTab",
      cx = 3e5,
      Tx = 5e3;
    async function px(xx, Ex) {
      const Hx = Date.now(),
        vx = {
          at: Hx,
          bytes: xx,
          source: Ex
        },
        cx = await Promise.race([(async () => await rx.h.setItem(ox, Hx) && rx.h.setItem(Bx, vx))(), (0, Kx.J)(Tx).then((() => !1))]);
      cx || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const px = {
        at: Hx,
        Ap: cx
      };
      rx.m.setItem(fx, px)
    }
    async function hx() {
      var xx;
      const Ex = rx.m.getItem(fx);
      null !== Ex && rx.m.removeItem(fx);
      const Hx = Date.now(),
        Kx = await rx.h.getItem(ox),
        Tx = null !== Ex && Hx - Ex.at <= cx,
        px = null !== Ex && Kx === Ex.at;
      let hx = null;
      if (null !== Kx && (px || ("number" !== typeof Kx || Hx - Kx > cx)) && (hx = Tx && px && Ex.Ap ? await rx.h.getItem(Bx) : null, await Promise.all([rx.h.removeItem(ox), rx.h.removeItem(Bx)])), !Tx) return null;
      if ((null === (xx = hx) || void 0 === xx ? void 0 : xx.at) !== Ex.at) throw new Error(vx.e.replayNotKept.text);
      return {
        bytes: hx.bytes,
        source: hx.source
      }
    }
  },
  40956: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      d: () => vx,
      h: () => rx
    });
    const Kx = [9];

    function rx(xx) {
      return Kx.includes(xx)
    }

    function vx(xx) {
      return null !== xx && xx >= 3 && xx < Kx[0]
    }
  },
  11706: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      g: () => cx,
      h: () => Tx,
      l: () => fx
    });
    var Kx = Hx(30);
    const rx = 1500,
      vx = 1e3,
      Bx = {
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
      ox = new Set(Object.values(Bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function fx(xx) {
      return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
    }

    function cx(xx) {
      Kx.l.ap("hideBottomMessage", xx.text)
    }

    function Tx(xx) {
      var Ex;
      const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
      Kx.l.ap("showBottomMessage", {
        message: xx.text,
        timeoutLength: Hx,
        type: xx.type
      })
    }
  },
  7234: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      Howl: () => rx.Howl,
      Howler: () => rx.Howler,
      howlerOutput: () => fx,
      howlerResumed: () => tx,
      musicOutput: () => ux,
      readyAudioContext: () => bx,
      resumeHowler: () => Rx,
      whenAudioOutput: () => Yx
    });
    var Kx, rx = Hx(7242),
      vx = Hx(5896),
      Bx = Hx(6611);
    const ox = rx.Howler,
      fx = ox;

    function cx() {
      var xx, Ex;
      if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
      const Hx = navigator.audioSession;
      let Kx;
      "auto" === (null === Hx || void 0 === Hx ? void 0 : Hx.type) && (Hx.type = "ambient");
      try {
        Kx = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const rx = Kx.createGain();
      rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
    }
    ox._mobileUnloaded = !0;
    const Tx = ox.volume.bind(rx.Howler);
    ox.volume = function() {
      return cx(), Tx(...arguments)
    };
    const px = ox.mute.bind(rx.Howler);
    ox.mute = xx => (cx(), px(xx));
    const hx = rx.Howl.prototype,
      Px = hx.init;
    hx.init = function(xx) {
      return cx(), Px.call(this, xx)
    };
    let Zx = [];
    const jx = ox._setup;

    function Yx(xx) {
      ox.ctx && ox.masterGain ? xx() : Zx.push(xx)
    }

    function Sx() {
      for (; ox._html5AudioPool.length < ox.html5PoolSize;) {
        const xx = new Audio;
        xx._unlocked = !0, ox._releaseHtml5Audio(xx)
      }
      for (const Ex of ox._howls)
        if (!Ex._webAudio)
          for (const Hx of Ex._getSoundIds()) {
            var xx;
            const Kx = null === (xx = Ex._soundById(Hx)) || void 0 === xx ? void 0 : xx._node;
            Kx && !Kx._unlocked && (Kx._unlocked = !0, Kx.load())
          }
    }
    ox._setup = function() {
      if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
        const Ex = Zx;
        Zx = [];
        for (const Hx of Ex) try {
          Hx()
        } catch (xx) {
          console.error("Audio output waiter failed", xx)
        }
      }
    }, (0, Bx.k)() && (ox._unlockAudio = () => {
      const xx = ox.ctx;
      if (ox._audioUnlocked || !xx) return;
      ox.autoUnlock = !1;
      const Ex = xx.createBuffer(1, 1, 22050);
      ox._scratchBuffer = Ex;
      const Hx = new AbortController;
      let Kx = "afterPaint";
      const rx = () => {
          var Kx;
          if (ox._audioUnlocked) return;
          null === (Kx = ox._autoResume) || void 0 === Kx || Kx.call(ox);
          const rx = xx.createBufferSource();
          rx.buffer = Ex, rx.connect(xx.destination), rx.start(0), xx.resume().catch((() => {})), rx.onended = () => {
            rx.disconnect(0), ox._audioUnlocked = !0, Hx.abort();
            for (const xx of ox._howls) xx._emit("unlock")
          }
        },
        fx = () => {
          Sx(), rx()
        },
        cx = Ex => {
          if (Sx(), "inTap" === Kx) {
            if ("running" === xx.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rx()
          } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
            Kx = "inTap", rx()
          })))
        };
      for (const vx of ["touchstart", "touchend"]) document.addEventListener(vx, fx, {
        capture: !0,
        signal: Hx.signal
      });
      for (const vx of Bx.b) document.addEventListener(vx, cx, {
        capture: !0,
        signal: Hx.signal
      })
    });
    let dx = 0;
    const Gx = null === (Kx = ox._autoSuspend) || void 0 === Kx ? void 0 : Kx.bind(rx.Howler);

    function ux() {
      bx();
      const {
        ctx: xx,
        masterGain: Ex
      } = ox;
      return xx && Ex ? {
        ctx: xx,
        destination: Ex,
        holdAwake: xx => {
          var Ex, Hx;
          (dx += xx ? 1 : -1, xx) ? null === (Ex = ox._autoResume) || void 0 === Ex || Ex.call(ox): null === (Hx = ox._autoSuspend) || void 0 === Hx || Hx.call(ox)
        },
        sleep: () => {
          var Ex;
          if (dx > 0 || "suspending" === ox.state || "running" !== xx.state) return;
          ax(), null === (Ex = ox._autoSuspend) || void 0 === Ex || Ex.call(ox);
          const Hx = ox._suspendTimer;
          if (null === Hx || void 0 === Hx) return;
          clearTimeout(Hx), ox._suspendTimer = null, ox.state = "suspending";
          const Kx = () => {
            var xx, Ex;
            (ox.state = "suspended", ox._resumeAfterSuspend) && (delete ox._resumeAfterSuspend, null === (xx = ox._autoResume) || void 0 === xx || xx.call(ox), null === (Ex = ox._autoSuspend) || void 0 === Ex || Ex.call(ox))
          };
          xx.suspend().then(Kx, Kx)
        },
        wake: Rx
      } : null
    }

    function ax() {
      ox._suspendTimer && (clearTimeout(ox._suspendTimer), ox._suspendTimer = null)
    }

    function Rx() {
      const xx = ox.ctx;
      if (xx && "running" !== xx.state) {
        if ("suspending" === ox.state) return ox._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
        ax(), xx.resume().then(Ax, (() => {}))
      }
    }

    function tx() {
      "suspending" !== ox.state ? Ax() : ox._resumeAfterSuspend = !0
    }

    function Ax() {
      var xx;
      ox.state = "running";
      for (const Ex of ox._howls) Ex._emit("resume");
      null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
    }

    function bx() {
      var xx;
      (ox.volume(), ox.ctx && ox.autoUnlock) && (null === (xx = ox._unlockAudio) || void 0 === xx || xx.call(ox))
    }
    Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
      console.error("Button click sound failed to load", xx)
    }))
  },
  53006: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      g: () => rx
    });
    const Kx = ["recording", "freecam", "keyframe"];

    function rx() {
      const xx = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(xx[1]) << 32n | BigInt(xx[0])
    }
  },
  64e3: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      HOLD_TIMEOUT_MS: () => cx,
      ReplayViewer: () => px
    });
    var Kx = Hx(11706),
      rx = Hx(40959),
      vx = Hx(40956),
      Bx = Hx(6622),
      ox = Hx(7155),
      fx = Hx(53006);
    const cx = 1e4,
      Tx = new Set(["qh"]);
    class px {
      constructor(xx) {
        var Ex;
        this.deps = xx, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Ex = xx.now) && void 0 !== Ex ? Ex : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== ox.xd.None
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
        return this.cropping ? Kx.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(xx, Ex) {
        var Hx, vx, Bx, fx;
        const {
          client: cx
        } = this.deps;
        if (!this.playback) {
          if (!cx.setPlayback(!0)) throw new Error(Kx.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Tx = this.epoch;
        let px;
        try {
          px = await cx.open(xx, (() => (0, rx.c)(xx, Ex)))
        } finally {
          this.loadingOpens--
        }
        if (Tx !== this.epoch && "reloading" !== px) throw new Error(Kx.e.coreStopped.text);
        if ("opening" !== px) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const xx = function(xx) {
            switch (xx) {
              case "reloading":
                return null;
              case "stopped":
              case ox.md.ModuleTrap:
                return Kx.e.coreStopped;
              case ox.md.ModuleLoad:
                return Kx.e.viewerLoadFailed;
              case ox.md.TooLarge:
                return Kx.e.cantOpen
            }
          }(px);
          if (null === xx) return;
          throw new Error(xx.text)
        }
        return this.rejectSave(new Error(Kx.e.saveClosed.text)), this.fileName = null !== (Hx = null !== (vx = Ex.fileName) && void 0 !== vx ? vx : null === (Bx = Ex.fileHandle) || void 0 === Bx ? void 0 : Bx.name) && void 0 !== Hx ? Hx : null, this.fileHandle = null !== (fx = Ex.fileHandle) && void 0 !== fx ? fx : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((xx, Ex) => {
          this.pendingOpen = {
            resolve: xx,
            reject: Ex
          }
        }))
      }
      play() {
        this.holds.has("qh") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("qh")
      }
      seek(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this.lastView;
        null !== Hx && (Ex || xx < Hx.zp) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(xx, Ex)
      }
      setSpeed(xx) {
        this.deps.client.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.client.setCameraMode(xx)
      }
      cycleCameraMode() {
        const xx = this.lastView;
        null !== xx && xx.state !== ox.xd.None && this.setCameraMode(fx.d[(fx.d.indexOf(xx.cameraMode) + 1) % fx.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(xx) {
        this.edited(this.deps.client.setKeyframe(xx))
      }
      moveKeyframe(xx, Ex) {
        this.edited(this.deps.client.moveKeyframe(xx, Ex))
      }
      deleteKeyframes(xx, Ex) {
        this.edited(this.deps.client.deleteKeyframes(xx, Ex))
      }
      setMark(xx) {
        this.edited(this.deps.client.setMark(xx))
      }
      crop(xx, Ex) {
        return !(Ex <= xx) && (null !== this.pendingSave ? (this.deps.notify(Kx.e.saveBusy), !1) : !!this.deps.client.crop(xx, Ex) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Kx.e.saveBusy.text)) : new Promise(((xx, Ex) => {
          const Hx = {
            resolve: xx,
            reject: Ex
          };
          this.pendingSave = Hx, this.editsAtSave = this.edits, this.deps.client.save((0, fx.g)()).then((xx => {
            this.pendingSave === Hx && this.saveStarted(xx)
          }), (xx => {
            this.pendingSave === Hx && this.rejectSave(xx instanceof Error ? xx : new Error(String(xx)))
          }))
        }))
      }
      saveStarted(xx) {
        switch (xx) {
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
      markSaved(xx, Ex) {
        var Hx, Kx;
        this.fileHandle = xx, this.fileName = null !== (Hx = null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.name) && void 0 !== Kx ? Kx : Ex) && void 0 !== Hx ? Hx : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Kx.e.coreStopped.text)), this.rejectSave(new Error(Kx.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var xx, Ex, Hx;
        const Kx = this.deps.client.view(),
          rx = Kx !== this.lastView;
        this.lastView = Kx, this.opening && null !== Kx && Kx.state !== ox.xd.None && Kx.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Bx.d)()), this.cropAsked ? (this.cropAsked = !1, null !== Kx && Kx.state === ox.xd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Kx && Kx.state !== ox.xd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const vx = 0 === this.settleFrames && 0 === (null !== (xx = null === (Ex = (Hx = this.deps).meshPending) || void 0 === Ex ? void 0 : Ex.call(Hx)) && void 0 !== xx ? xx : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && vx && this.release("opening"), this.holds.has("seek") && vx && this.release("seek"), this.holds.has("crop") && !this.cropRunning && vx && this.release("crop");
        const fx = this.now();
        for (const [Bx, ox] of this.holds) !Tx.has(Bx) && fx - ox >= cx && this.release(Bx);
        this.saveRefused && !this.cropping && this.saveFailed(!1), rx && this.deps.onChange()
      }
      cropped() {
        (0, Bx.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(xx) {
        switch (xx.reason) {
          case ox.md.TooLarge:
            break;
          case ox.md.Open:
          case ox.md.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Ex = (0, vx.d)(xx.version) ? Kx.e.replayTooOld : Kx.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Ex), this.settleOpen(new Error(Ex.text));
            break
          }
          case ox.md.Crop:
            if (xx.code === ox.jd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Kx.e.cropFailed);
            break;
          case ox.md.ModuleTrap:
          case ox.md.ModuleLoad:
          case ox.md.Port:
            this.moduleEnded(xx.reason === ox.md.ModuleTrap ? Kx.e.coreStopped : Kx.e.cantOpen);
            break;
          case ox.md.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${xx.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(xx) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(xx), this.settleOpen(new Error(xx.text))
      }
      saveDone(xx) {
        const Ex = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ex || void 0 === Ex || Ex.resolve(xx)
      }
      saveFailed(xx) {
        this.rejectSave(new Error(xx ? Kx.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(xx) {
        xx && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Kx.e.cropBusy.text)) : this.deps.notify(Kx.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(xx) {
        const Ex = this.pendingOpen;
        this.pendingOpen = null, null === xx ? null === Ex || void 0 === Ex || Ex.resolve() : null === Ex || void 0 === Ex || Ex.reject(xx)
      }
      rejectSave(xx) {
        const Ex = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Ex || void 0 === Ex || Ex.reject(xx)
      }
      hold(xx) {
        const Ex = 0 === this.holds.size;
        this.holds.set(xx, this.now()), Ex && this.deps.setHoldDraws(!0)
      }
      release(xx) {
        this.holds.delete(xx) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  63997: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      MESH_TAIL_MS: () => kx,
      PLAY_START_TIMEOUT_MS: () => yx,
      startWasmReplayVideoExport: () => Jx
    });
    var Kx = Hx(2199),
      rx = Hx(1662),
      vx = Hx(76),
      Bx = Hx(1311),
      ox = Hx.n(Bx),
      fx = Hx(1772),
      cx = Hx(1505),
      Tx = Hx(113);
    const px = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      hx = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Px(xx) {
      return "webm" === xx ? px : hx
    }

    function Zx(xx) {
      for (const Ex of xx)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Ex)) return Ex;
      return null
    }

    function jx(xx) {
      return null !== Zx(Px(xx))
    }
    var Yx = Hx(1475),
      Sx = Hx(1482);
    const dx = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Gx() {
      return jx("webm") ? "webm" : jx("mp4") ? "mp4" : "webm"
    }

    function ux(xx) {
      let {
        cards: Ex
      } = xx;
      return (0, Sx.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Ex.map((xx => (0, Sx.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Sx.jsx)(Yx.b, {
            level: 2,
            className: ox()("ReplayVideoExportOptionCard", {
              Selected: xx.selected,
              Disabled: xx.disabled
            }),
            onClick: () => {
              xx.disabled || xx.onSelect()
            },
            children: (0, Sx.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Sx.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: xx.label
              }), (0, Sx.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: xx.description
              })]
            })
          }), xx.disabled && xx.disabledReason && (0, Sx.jsx)(Yx.b, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: xx.disabledReason
          })]
        }, xx.id)))
      })
    }
    const ax = (0, vx.memo)((function(xx) {
      let {
        hasPlaybackMark: Ex,
        canIncludeUi: Hx,
        includeUiDisabledReason: Kx,
        selectionRef: rx,
        closePopup: Bx
      } = xx;
      const ox = jx("webm") || jx("mp4"),
        [px, hx] = (0, vx.useState)(Gx),
        [Px, Zx] = (0, vx.useState)(Hx),
        Yx = ox && jx(px);
      if (!ox) {
        const xx = (0, Tx.isMobile)() ? "screen recording" : "OBS";
        return (0, Sx.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, Sx.jsx)(cx.e, {
            children: "Can't export video"
          }), (0, Sx.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${xx}.`
          }), (0, Sx.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, Sx.jsx)(fx.W, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                rx.options = null, Bx()
              },
              children: "Close"
            })
          })]
        })
      }
      const ax = Ex ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Rx = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Px,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Zx(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Px,
          disabled: !Hx,
          disabledReason: Kx,
          onSelect: () => {
            Zx(!0)
          }
        }],
        tx = dx.map((xx => {
          const Ex = jx(xx.id);
          return {
            id: xx.id,
            label: xx.label,
            description: xx.description,
            selected: px === xx.id,
            disabled: !Ex,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              hx(xx.id)
            }
          }
        }));
      return (0, Sx.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, Sx.jsx)(cx.e, {
          children: "Export video?"
        }), (0, Sx.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: ax
        }), (0, Sx.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Sx.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Sx.jsx)(ux, {
            cards: Rx
          })]
        }), (0, Sx.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Sx.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Sx.jsx)(ux, {
            cards: tx
          })]
        }), (0, Sx.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, Sx.jsx)(fx.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Yx,
            onClick: () => {
              rx.options = {
                format: px,
                includeUi: Hx && Px
              }, Bx()
            },
            children: "Export"
          }), (0, Sx.jsx)(fx.W, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              rx.options = null, Bx()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Rx = Hx(37451),
      tx = Hx(11706),
      Ax = Hx(7234),
      bx = Hx(6626),
      Qx = Hx(6622);
    let nx = null;

    function wx() {
      return function() {
        const xx = (0, Qx.c)();
        for (const {
            group: Ex,
            dataAttr: Hx
          }
          of bx.f)
          if (Hx && xx[Ex]) return !0;
        return !1
      }() ? function() {
        var xx;
        return "function" === typeof(null === (xx = navigator.mediaDevices) || void 0 === xx ? void 0 : xx.getDisplayMedia)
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
    async function Dx(xx, Ex, Hx) {
      return xx ? async function() {
        const xx = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Ex of xx.getAudioTracks()) Ex.stop(), xx.removeTrack(Ex);
        return xx
      }(): Ex().captureStream(Math.max(1, Math.round(Hx)))
    }
    var Fx = Hx(42217);
    let Xx = !1;

    function qx(xx) {
      xx.holdInput(!1), (0, Fx.h)(!1)
    }
    async function gx(xx) {
      var Ex, Hx;
      if ((0, Fx.d)() || Xx) return;
      const vx = xx();
      if (!vx) return;
      if (!(0, Rx.i)()) return void rx.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: tx.e.appCantSave.text,
        confirmText: "OK"
      });
      Xx = !0;
      let Bx = null;
      const ox = vx.playbackMarkInTick,
        {
          canIncludeUi: fx,
          includeUiDisabledReason: cx
        } = wx();
      try {
        Bx = await async function(xx) {
          let {
            hasPlaybackMark: Ex,
            canIncludeUi: Hx,
            includeUiDisabledReason: Kx
          } = xx;
          const vx = {
              options: null
            },
            Bx = rx.NotificationProvider.showCustomPopup({
              body: xx => (0, Sx.jsx)(ax, {
                hasPlaybackMark: Ex,
                canIncludeUi: Hx,
                includeUiDisabledReason: Kx,
                selectionRef: vx,
                closePopup: xx
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Bx.getResult() ? null : vx.options
        }({
          hasPlaybackMark: null !== ox,
          canIncludeUi: fx,
          includeUiDisabledReason: cx
        })
      } finally {
        Xx = !1
      }
      if (!Bx) return;
      const Tx = null !== (Ex = null === (Hx = vx.startFailure) || void 0 === Hx ? void 0 : Hx.call(vx)) && void 0 !== Ex ? Ex : null;
      if (null !== Tx) return void rx.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Tx
      });
      if (! function(xx) {
          return !(0, Fx.d)() && ((0, Fx.h)(!0), xx.holdInput(!0), !0)
        }(vx)) return;
      let px = null;
      try {
        px = await Dx(Bx.includeUi, (() => vx.canvas()), vx.dh)
      } catch (Qx) {
        return console.error("Failed to create video stream for export", Qx), qx(vx), void rx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Qx instanceof Error ? Qx.message : "Could not start capture."
        })
      }
      let hx = null;
      const jx = [];
      let Yx = null,
        dx = null;
      try {
        var Gx, ux, bx;
        hx = vx.playbackSpeed(), vx.closeViewer(), vx.setPlaybackSpeed(1), vx.pause(), vx.seekToTick(null !== ox && void 0 !== ox ? ox : 0);
        const xx = await async function() {
          const xx = Ax.Howler.masterGain;
          if (!Ax.Howler.ctx || !xx) return null;
          await Ax.Howler.ctx.resume();
          const Ex = Ax.Howler.ctx.createMediaStreamDestination();
          xx.connect(Ex), nx = Ex;
          const [Hx] = Ex.stream.getAudioTracks();
          return null !== Hx && void 0 !== Hx ? Hx : null
        }();
        dx = new MediaStream;
        for (const Kx of px.getVideoTracks()) dx.addTrack(Kx);
        xx && dx.addTrack(xx);
        const Ex = function(xx) {
          const Ex = Zx(Px(xx));
          if (!Ex) throw new Error(`No MediaRecorder mime type available for ${xx}`);
          return Ex
        }(Bx.format);
        Yx = new MediaRecorder(dx, {
          mimeType: Ex,
          videoBitsPerSecond: 8e6
        }), Yx.ondataavailable = xx => {
          xx.data.size > 0 && jx.push(xx.data)
        };
        const Hx = new Promise((xx => {
          Yx.onstop = () => {
            xx()
          }
        }));
        await (null === (Gx = vx.seekSettled) || void 0 === Gx ? void 0 : Gx.call(vx));
        const [fx] = px.getVideoTracks();
        Yx.start(250), vx.play();
        const cx = await
        function(xx, Ex, Hx) {
          return new Promise((Kx => {
            let rx = !1;
            const vx = xx => {
                rx || (rx = !0, ox(), Ex.removeEventListener("ended", Bx), Kx(xx))
              },
              Bx = () => {
                vx("captureLost")
              },
              ox = xx.watchPlayback((() => {
                xx.isPlaying() || vx("completed")
              }));
            Ex.addEventListener("ended", Bx), Hx.onerror = () => {
              vx("recorderError")
            }, "ended" !== Ex.readyState ? xx.isPlaying() || vx("completed") : vx("captureLost")
          }))
        }(vx, fx, Yx);
        if (vx.pause(), "inactive" !== Yx.state && Yx.stop(), await Hx, "captureLost" === cx) return void rx.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === cx) return void rx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Tx = null !== (ux = null === (bx = vx.playbackFailure) || void 0 === bx ? void 0 : bx.call(vx)) && void 0 !== ux ? ux : null;
        if (null !== Tx) return void rx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Tx} Nothing was saved.`
        });
        const Sx = new Blob(jx, {
          type: Ex
        });
        Sx.size > 0 ? (0, Kx.c)(Sx, function(xx, Ex) {
          const Hx = function(xx) {
            return "mp4" === xx ? "mp4" : "webm"
          }(Ex);
          if (xx) return `${xx.replace(/\.bloxdreplay$/i,"")}.${Hx}`;
          return `bloxd-replay-${Date.now()}.${Hx}`
        }(vx.fileName(), Bx.format)) : rx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (Qx) {
        console.error("Replay video export failed", Qx), rx.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: Qx instanceof Error ? Qx.message : "Something went wrong while exporting."
        })
      } finally {
        if (Yx && "inactive" !== Yx.state) try {
          Yx.stop()
        } catch (Qx) {
          console.error("Failed to stop MediaRecorder", Qx)
        }! function() {
          const xx = Ax.Howler.masterGain;
          if (nx && xx) {
            try {
              xx.disconnect(nx)
            } catch (Qx) {
              console.error("Failed to disconnect Howler export tee", Qx)
            }
            nx = null
          } else nx = null
        }();
        for (const xx of px.getTracks()) xx.stop();
        if (dx)
          for (const xx of dx.getTracks()) xx.stop();
        null !== hx && vx.setPlaybackSpeed(hx), vx.pause(), qx(vx), vx.reopenViewer()
      }
    }
    var Vx = Hx(64e3),
      Ix = Hx(7155),
      lx = Hx(4005);
    const yx = Vx.HOLD_TIMEOUT_MS + 5e3,
      Ux = 50,
      kx = 200;

    function Mx(xx) {
      var Ex;
      return (null === (Ex = xx.view) || void 0 === Ex ? void 0 : Ex.state) === Ix.xd.Cropping || xx.held.includes("crop")
    }

    function Jx(xx) {
      return gx((() => function(xx) {
        var Ex, Hx, Kx, rx, vx, Bx;
        const ox = xx.viewer(),
          fx = null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.view) && void 0 !== Ex ? Ex : null,
          cx = xx.canvas();
        if (!ox || !fx || fx.state === Ix.xd.None || 0 === fx.totalTicks || !cx || Mx(ox)) return null;
        const Tx = null !== (Hx = xx.now) && void 0 !== Hx ? Hx : () => performance.now(),
          px = ox.id,
          hx = () => {
            const Ex = xx.viewer();
            return Ex === ox && Ex.id === px && Ex.isOpen ? Ex : null
          },
          Px = Math.min(null !== (Kx = null === (rx = fx.mark) || void 0 === rx ? void 0 : rx.outTick) && void 0 !== Kx ? Kx : 1 / 0, fx.totalTicks - 1);
        let Zx = null,
          jx = !1;
        const Yx = () => {
          var xx, Ex;
          return (null === (xx = hx()) || void 0 === xx || null === (Ex = xx.view) || void 0 === Ex ? void 0 : Ex.state) === Ix.xd.Playing
        };
        return {
          dh: Ix.Md,
          playbackMarkInTick: null !== (vx = null === (Bx = fx.mark) || void 0 === Bx ? void 0 : Bx.inTick) && void 0 !== vx ? vx : null,
          startFailure: () => {
            const xx = hx();
            return null === xx ? "Another replay opened. Export it again from there." : Mx(xx) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = hx()) || void 0 === Ex ? void 0 : Ex.fileName) && void 0 !== xx ? xx : null
          },
          playbackSpeed: () => {
            var xx, Ex, Hx;
            return null !== (xx = null === (Ex = hx()) || void 0 === Ex || null === (Hx = Ex.view) || void 0 === Hx ? void 0 : Hx.speed) && void 0 !== xx ? xx : 1
          },
          setPlaybackSpeed: xx => {
            var Ex;
            null === (Ex = hx()) || void 0 === Ex || Ex.setSpeed(xx)
          },
          play: () => {
            var xx;
            jx = !1, Zx = Tx(), null === (xx = hx()) || void 0 === xx || xx.play()
          },
          pause: () => {
            var xx;
            null === (xx = hx()) || void 0 === xx || xx.pause()
          },
          seekToTick: xx => {
            var Ex;
            null === (Ex = hx()) || void 0 === Ex || Ex.seek(xx, !0)
          },
          seekSettled: () => new Promise((xx => {
            const Ex = setInterval((() => {
              const Hx = hx();
              null === Hx ? (clearInterval(Ex), xx()) : Hx.held.includes("seek") || (clearInterval(Ex), setTimeout(xx, kx))
            }), Ux)
          })),
          isPlaying: () => {
            var xx, Ex, Hx;
            return null !== Zx && null !== hx() && (!!Yx() || !jx && (null !== (xx = null === (Ex = hx()) || void 0 === Ex || null === (Hx = Ex.view) || void 0 === Hx ? void 0 : Hx.zp) && void 0 !== xx ? xx : 0) < Px && Tx() - Zx < yx)
          },
          watchPlayback: Ex => {
            const Hx = xx.watchViewer((() => {
                jx ||= null !== Zx && Yx(), Ex()
              })),
              Kx = setTimeout(Ex, yx + 1);
            return () => {
              clearTimeout(Kx), Hx()
            }
          },
          playbackFailure: () => {
            var xx, Ex;
            const Hx = hx();
            return null === Hx ? "The replay closed before the video finished." : (null !== (xx = null === (Ex = Hx.view) || void 0 === Ex ? void 0 : Ex.zp) && void 0 !== xx ? xx : 0) >= Px ? null : jx ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => cx,
          closeViewer: () => {
            xx.requestViewer("close")
          },
          reopenViewer: () => {
            xx.requestViewer("open")
          },
          holdInput: lx.i
        }
      }(xx)))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);