export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  38154: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Op,
      i: () => ap,
      k: () => Bp,
      m: () => Dp
    });
    var Zp = gp(106),
      Tp = gp(2360);
    const zp = ".bloxdreplay",
      Op = "application/octet-stream";

    function Dp() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${zp}`
    }

    function ap() {
      return !(0, Zp.isMobileApp)()
    }

    function Bp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp();
      return (0, Tp.b)(new Blob([pp], {
        type: Op
      }), op), op
    }
  },
  41760: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      c: () => bp
    });
    var Zp = gp(776),
      Tp = gp(33),
      zp = gp(11990);
    const Op = "replayFileKeptForReload",
      Dp = "replayFileKeptForReloadAt",
      ap = "replayFileKeptForReloadTab",
      Bp = 3e5,
      Ip = 5e3;
    async function lp(pp, op) {
      const gp = Date.now(),
        zp = {
          at: gp,
          bytes: pp,
          source: op
        },
        Bp = await Promise.race([(async () => await Tp.h.setItem(Dp, gp) && Tp.h.setItem(Op, zp))(), (0, Zp.J)(Ip).then((() => !1))]);
      Bp || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const lp = {
        at: gp,
        Ol: Bp
      };
      Tp.n.setItem(ap, lp)
    }
    async function bp() {
      var pp;
      const op = Tp.n.getItem(ap);
      null !== op && Tp.n.removeItem(ap);
      const gp = Date.now(),
        Zp = await Tp.h.getItem(Dp),
        Ip = null !== op && gp - op.at <= Bp,
        lp = null !== op && Zp === op.at;
      let bp = null;
      if (null !== Zp && (lp || ("number" !== typeof Zp || gp - Zp > Bp)) && (bp = Ip && lp && op.Ol ? await Tp.h.getItem(Op) : null, await Promise.all([Tp.h.removeItem(Dp), Tp.h.removeItem(Op)])), !Ip) return null;
      if ((null === (pp = bp) || void 0 === pp ? void 0 : pp.at) !== op.at) throw new Error(zp.c.replayNotKept.text);
      return {
        bytes: bp.bytes,
        source: bp.source
      }
    }
  },
  41755: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      h: () => zp,
      j: () => Tp
    });
    const Zp = [9];

    function Tp(pp) {
      return Zp.includes(pp)
    }

    function zp(pp) {
      return null !== pp && pp >= 3 && pp < Zp[0]
    }
  },
  11990: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => Bp,
      h: () => Ip,
      k: () => ap
    });
    var Zp = gp(20);
    const Tp = 1500,
      zp = 1e3,
      Op = {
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
      Dp = new Set(Object.values(Op).filter((pp => "Error" === pp.type)).map((pp => pp.text)));

    function ap(pp) {
      return pp instanceof Error && Dp.has(pp.message) ? pp.message : void 0
    }

    function Bp(pp) {
      Zp.e.Zl("hideBottomMessage", pp.text)
    }

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.timeoutMs) && void 0 !== op ? op : "Error" === pp.type ? Tp : zp;
      Zp.e.Zl("showBottomMessage", {
        message: pp.text,
        timeoutLength: gp,
        type: pp.type
      })
    }
  },
  7501: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      Howl: () => Tp.Howl,
      Howler: () => Tp.Howler,
      howlerOutput: () => ap,
      howlerResumed: () => Rp,
      musicOutput: () => Vp,
      readyAudioContext: () => Ap,
      resumeHowler: () => Sp,
      whenAudioOutput: () => ip
    });
    var Zp, Tp = gp(7509),
      zp = gp(6194),
      Op = gp(6865);
    const Dp = Tp.Howler,
      ap = Dp;

    function Bp() {
      var pp, op;
      if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
      const gp = navigator.audioSession;
      let Zp;
      "auto" === (null === gp || void 0 === gp ? void 0 : gp.type) && (gp.type = "ambient");
      try {
        Zp = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Tp = Zp.createGain();
      Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
    }
    Dp._mobileUnloaded = !0;
    const Ip = Dp.volume.bind(Tp.Howler);
    Dp.volume = function() {
      return Bp(), Ip(...arguments)
    };
    const lp = Dp.mute.bind(Tp.Howler);
    Dp.mute = pp => (Bp(), lp(pp));
    const bp = Tp.Howl.prototype,
      jp = bp.init;
    bp.init = function(pp) {
      return Bp(), jp.call(this, pp)
    };
    let qp = [];
    const Cp = Dp._setup;

    function ip(pp) {
      Dp.ctx && Dp.masterGain ? pp() : qp.push(pp)
    }

    function Up() {
      for (; Dp._html5AudioPool.length < Dp.html5PoolSize;) {
        const pp = new Audio;
        pp._unlocked = !0, Dp._releaseHtml5Audio(pp)
      }
      for (const op of Dp._howls)
        if (!op._webAudio)
          for (const gp of op._getSoundIds()) {
            var pp;
            const Zp = null === (pp = op._soundById(gp)) || void 0 === pp ? void 0 : pp._node;
            Zp && !Zp._unlocked && (Zp._unlocked = !0, Zp.load())
          }
    }
    Dp._setup = function() {
      if (null === Cp || void 0 === Cp || Cp.call(this), Dp.ctx && Dp.masterGain && qp.length > 0) {
        const op = qp;
        qp = [];
        for (const gp of op) try {
          gp()
        } catch (pp) {
          console.error("Audio output waiter failed", pp)
        }
      }
    }, (0, Op.m)() && (Dp._unlockAudio = () => {
      const pp = Dp.ctx;
      if (Dp._audioUnlocked || !pp) return;
      Dp.autoUnlock = !1;
      const op = pp.createBuffer(1, 1, 22050);
      Dp._scratchBuffer = op;
      const gp = new AbortController;
      let Zp = "afterPaint";
      const Tp = () => {
          var Zp;
          if (Dp._audioUnlocked) return;
          null === (Zp = Dp._autoResume) || void 0 === Zp || Zp.call(Dp);
          const Tp = pp.createBufferSource();
          Tp.buffer = op, Tp.connect(pp.destination), Tp.start(0), pp.resume().catch((() => {})), Tp.onended = () => {
            Tp.disconnect(0), Dp._audioUnlocked = !0, gp.abort();
            for (const pp of Dp._howls) pp._emit("unlock")
          }
        },
        ap = () => {
          Up(), Tp()
        },
        Bp = op => {
          if (Up(), "inTap" === Zp) {
            if ("running" === pp.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Tp()
          } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
            Zp = "inTap", Tp()
          })))
        };
      for (const zp of ["touchstart", "touchend"]) document.addEventListener(zp, ap, {
        capture: !0,
        signal: gp.signal
      });
      for (const zp of Op.c) document.addEventListener(zp, Bp, {
        capture: !0,
        signal: gp.signal
      })
    });
    let rp = 0;
    const dp = null === (Zp = Dp._autoSuspend) || void 0 === Zp ? void 0 : Zp.bind(Tp.Howler);

    function Vp() {
      Ap();
      const {
        ctx: pp,
        masterGain: op
      } = Dp;
      return pp && op ? {
        ctx: pp,
        destination: op,
        holdAwake: pp => {
          var op, gp;
          (rp += pp ? 1 : -1, pp) ? null === (op = Dp._autoResume) || void 0 === op || op.call(Dp): null === (gp = Dp._autoSuspend) || void 0 === gp || gp.call(Dp)
        },
        sleep: () => {
          var op;
          if (rp > 0 || "suspending" === Dp.state || "running" !== pp.state) return;
          vp(), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp);
          const gp = Dp._suspendTimer;
          if (null === gp || void 0 === gp) return;
          clearTimeout(gp), Dp._suspendTimer = null, Dp.state = "suspending";
          const Zp = () => {
            var pp, op;
            (Dp.state = "suspended", Dp._resumeAfterSuspend) && (delete Dp._resumeAfterSuspend, null === (pp = Dp._autoResume) || void 0 === pp || pp.call(Dp), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp))
          };
          pp.suspend().then(Zp, Zp)
        },
        wake: Sp
      } : null
    }

    function vp() {
      Dp._suspendTimer && (clearTimeout(Dp._suspendTimer), Dp._suspendTimer = null)
    }

    function Sp() {
      const pp = Dp.ctx;
      if (pp && "running" !== pp.state) {
        if ("suspending" === Dp.state) return Dp._resumeAfterSuspend = !0, void pp.resume().catch((() => {}));
        vp(), pp.resume().then(Fp, (() => {}))
      }
    }

    function Rp() {
      "suspending" !== Dp.state ? Fp() : Dp._resumeAfterSuspend = !0
    }

    function Fp() {
      var pp;
      Dp.state = "running";
      for (const op of Dp._howls) op._emit("resume");
      null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
    }

    function Ap() {
      var pp;
      (Dp.volume(), Dp.ctx && Dp.autoUnlock) && (null === (pp = Dp._unlockAudio) || void 0 === pp || pp.call(Dp))
    }
    dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
      console.error("Button click sound failed to load", pp)
    }))
  },
  54222: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp,
      h: () => Tp
    });
    const Zp = ["recording", "freecam", "keyframe"];

    function Tp() {
      const pp = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(pp[1]) << 32n | BigInt(pp[0])
    }
  },
  65156: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      HOLD_TIMEOUT_MS: () => Bp,
      ReplayViewer: () => lp
    });
    var Zp = gp(11990),
      Tp = gp(41760),
      zp = gp(41755),
      Op = gp(6879),
      Dp = gp(7417),
      ap = gp(54222);
    const Bp = 1e4,
      Ip = new Set(["jb"]);
    class lp {
      constructor(pp) {
        var op;
        this.deps = pp, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (op = pp.now) && void 0 !== op ? op : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Dp.Bd.None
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
        return this.cropping ? Zp.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(pp, op) {
        var gp, zp, Op, ap;
        const {
          client: Bp
        } = this.deps;
        if (!this.playback) {
          if (!Bp.setPlayback(!0)) throw new Error(Zp.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Ip = this.epoch;
        let lp;
        try {
          var bp;
          lp = await Bp.open(pp, (() => (0, Tp.b)(pp, op)), null !== (bp = op.followEntityId) && void 0 !== bp ? bp : null)
        } finally {
          this.loadingOpens--
        }
        if (Ip !== this.epoch && "reloading" !== lp) throw new Error(Zp.c.coreStopped.text);
        if ("opening" !== lp) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const pp = function(pp) {
            switch (pp) {
              case "reloading":
                return null;
              case "stopped":
              case Dp.sd.ModuleTrap:
                return Zp.c.coreStopped;
              case Dp.sd.ModuleLoad:
                return Zp.c.viewerLoadFailed;
              case Dp.sd.TooLarge:
                return Zp.c.cantOpen
            }
          }(lp);
          if (null === pp) return;
          throw new Error(pp.text)
        }
        return this.rejectSave(new Error(Zp.c.saveClosed.text)), this.fileName = null !== (gp = null !== (zp = op.fileName) && void 0 !== zp ? zp : null === (Op = op.fileHandle) || void 0 === Op ? void 0 : Op.name) && void 0 !== gp ? gp : null, this.fileHandle = null !== (ap = op.fileHandle) && void 0 !== ap ? ap : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((pp, op) => {
          this.pendingOpen = {
            resolve: pp,
            reject: op
          }
        }))
      }
      play() {
        this.holds.has("jb") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("jb")
      }
      seek(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this.lastView;
        null !== gp && (op || pp < gp.Ll) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(pp, op)
      }
      setSpeed(pp) {
        this.deps.client.setSpeed(pp)
      }
      setCameraMode(pp) {
        this.deps.client.setCameraMode(pp)
      }
      cycleCameraMode() {
        const pp = this.lastView;
        null !== pp && pp.state !== Dp.Bd.None && this.setCameraMode(ap.e[(ap.e.indexOf(pp.cameraMode) + 1) % ap.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(pp) {
        this.edited(this.deps.client.setKeyframe(pp))
      }
      moveKeyframe(pp, op) {
        this.edited(this.deps.client.moveKeyframe(pp, op))
      }
      deleteKeyframes(pp, op) {
        this.edited(this.deps.client.deleteKeyframes(pp, op))
      }
      setMark(pp) {
        this.edited(this.deps.client.setMark(pp))
      }
      crop(pp, op) {
        return !(op <= pp) && (null !== this.pendingSave ? (this.deps.notify(Zp.c.saveBusy), !1) : !!this.deps.client.crop(pp, op) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Zp.c.saveBusy.text)) : new Promise(((pp, op) => {
          const gp = {
            resolve: pp,
            reject: op
          };
          this.pendingSave = gp, this.editsAtSave = this.edits, this.deps.client.save((0, ap.h)()).then((pp => {
            this.pendingSave === gp && this.saveStarted(pp)
          }), (pp => {
            this.pendingSave === gp && this.rejectSave(pp instanceof Error ? pp : new Error(String(pp)))
          }))
        }))
      }
      saveStarted(pp) {
        switch (pp) {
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
      markSaved(pp, op) {
        var gp, Zp;
        this.fileHandle = pp, this.fileName = null !== (gp = null !== (Zp = null === pp || void 0 === pp ? void 0 : pp.name) && void 0 !== Zp ? Zp : op) && void 0 !== gp ? gp : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Zp.c.coreStopped.text)), this.rejectSave(new Error(Zp.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var pp, op, gp;
        const Zp = this.deps.client.view(),
          Tp = Zp !== this.lastView;
        this.lastView = Zp, this.opening && null !== Zp && Zp.state !== Dp.Bd.None && Zp.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Op.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Zp && Zp.state === Dp.Bd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Zp && Zp.state !== Dp.Bd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const zp = 0 === this.settleFrames && 0 === (null !== (pp = null === (op = (gp = this.deps).meshPending) || void 0 === op ? void 0 : op.call(gp)) && void 0 !== pp ? pp : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && zp && this.release("opening"), this.holds.has("seek") && zp && this.release("seek"), this.holds.has("crop") && !this.cropRunning && zp && this.release("crop");
        const ap = this.now();
        for (const [Op, Dp] of this.holds) !Ip.has(Op) && ap - Dp >= Bp && this.release(Op);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Tp && this.deps.onChange()
      }
      cropped() {
        (0, Op.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(pp) {
        switch (pp.reason) {
          case Dp.sd.TooLarge:
            break;
          case Dp.sd.Open:
          case Dp.sd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const op = (0, zp.h)(pp.version) ? Zp.c.replayTooOld : Zp.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(op), this.settleOpen(new Error(op.text));
            break
          }
          case Dp.sd.Crop:
            if (pp.code === Dp.od.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Zp.c.cropFailed);
            break;
          case Dp.sd.ModuleTrap:
          case Dp.sd.ModuleLoad:
          case Dp.sd.Port:
            this.moduleEnded(pp.reason === Dp.sd.ModuleTrap ? Zp.c.coreStopped : Zp.c.cantOpen);
            break;
          case Dp.sd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${pp.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(pp) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(pp), this.settleOpen(new Error(pp.text))
      }
      saveDone(pp) {
        const op = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === op || void 0 === op || op.resolve(pp)
      }
      saveFailed(pp) {
        this.rejectSave(new Error(pp ? Zp.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(pp) {
        pp && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Zp.c.cropBusy.text)) : this.deps.notify(Zp.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(pp) {
        const op = this.pendingOpen;
        this.pendingOpen = null, null === pp ? null === op || void 0 === op || op.resolve() : null === op || void 0 === op || op.reject(pp)
      }
      rejectSave(pp) {
        const op = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === op || void 0 === op || op.reject(pp)
      }
      hold(pp) {
        const op = 0 === this.holds.size;
        this.holds.set(pp, this.now()), op && this.deps.setHoldDraws(!0)
      }
      release(pp) {
        this.holds.delete(pp) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65151: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      MESH_TAIL_MS: () => Pp,
      PLAY_START_TIMEOUT_MS: () => Gp,
      startWasmReplayVideoExport: () => Yp
    });
    var Zp = gp(2360),
      Tp = gp(1840),
      zp = gp(64),
      Op = gp(1396),
      Dp = gp.n(Op),
      ap = gp(1954),
      Bp = gp(1655),
      Ip = gp(106);
    const lp = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      bp = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function jp(pp) {
      return "webm" === pp ? lp : bp
    }

    function qp(pp) {
      for (const op of pp)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(op)) return op;
      return null
    }

    function Cp(pp) {
      return null !== qp(jp(pp))
    }
    var ip = gp(1607),
      Up = gp(1620);
    const rp = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function dp() {
      return Cp("webm") ? "webm" : Cp("mp4") ? "mp4" : "webm"
    }

    function Vp(pp) {
      let {
        cards: op
      } = pp;
      return (0, Up.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: op.map((pp => (0, Up.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Up.jsx)(ip.b, {
            level: 2,
            className: Dp()("ReplayVideoExportOptionCard", {
              Selected: pp.selected,
              Disabled: pp.disabled
            }),
            onClick: () => {
              pp.disabled || pp.onSelect()
            },
            children: (0, Up.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Up.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: pp.label
              }), (0, Up.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: pp.description
              })]
            })
          }), pp.disabled && pp.disabledReason && (0, Up.jsx)(ip.b, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: pp.disabledReason
          })]
        }, pp.id)))
      })
    }
    const vp = (0, zp.memo)((function(pp) {
      let {
        hasPlaybackMark: op,
        canIncludeUi: gp,
        includeUiDisabledReason: Zp,
        selectionRef: Tp,
        closePopup: Op
      } = pp;
      const Dp = Cp("webm") || Cp("mp4"),
        [lp, bp] = (0, zp.useState)(dp),
        [jp, qp] = (0, zp.useState)(gp),
        ip = Dp && Cp(lp);
      if (!Dp) {
        const pp = (0, Ip.isMobile)() ? "screen recording" : "OBS";
        return (0, Up.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, Up.jsx)(Bp.b, {
            children: "Can't export video"
          }), (0, Up.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${pp}.`
          }), (0, Up.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, Up.jsx)(ap.T, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Tp.options = null, Op()
              },
              children: "Close"
            })
          })]
        })
      }
      const vp = op ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Sp = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !jp,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            qp(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: jp,
          disabled: !gp,
          disabledReason: Zp,
          onSelect: () => {
            qp(!0)
          }
        }],
        Rp = rp.map((pp => {
          const op = Cp(pp.id);
          return {
            id: pp.id,
            label: pp.label,
            description: pp.description,
            selected: lp === pp.id,
            disabled: !op,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              bp(pp.id)
            }
          }
        }));
      return (0, Up.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, Up.jsx)(Bp.b, {
          children: "Export video?"
        }), (0, Up.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: vp
        }), (0, Up.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Up.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Up.jsx)(Vp, {
            cards: Sp
          })]
        }), (0, Up.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Up.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Up.jsx)(Vp, {
            cards: Rp
          })]
        }), (0, Up.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, Up.jsx)(ap.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !ip,
            onClick: () => {
              Tp.options = {
                format: lp,
                includeUi: gp && jp
              }, Op()
            },
            children: "Export"
          }), (0, Up.jsx)(ap.T, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Tp.options = null, Op()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Sp = gp(38154),
      Rp = gp(11990),
      Fp = gp(7501),
      Ap = gp(6884),
      yp = gp(6879);
    let sp = null;

    function Jp() {
      return function() {
        const pp = (0, yp.e)();
        for (const {
            group: op,
            dataAttr: gp
          }
          of Ap.d)
          if (gp && pp[op]) return !0;
        return !1
      }() ? function() {
        var pp;
        return "function" === typeof(null === (pp = navigator.mediaDevices) || void 0 === pp ? void 0 : pp.getDisplayMedia)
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
    async function Lp(pp, op, gp) {
      return pp ? async function() {
        const pp = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const op of pp.getAudioTracks()) op.stop(), pp.removeTrack(op);
        return pp
      }(): op().captureStream(Math.max(1, Math.round(gp)))
    }
    var kp = gp(43039);
    let Mp = !1;

    function np(pp) {
      pp.holdInput(!1), (0, kp.e)(!1)
    }
    async function Xp(pp) {
      var op, gp;
      if ((0, kp.d)() || Mp) return;
      const zp = pp();
      if (!zp) return;
      if (!(0, Sp.i)()) return void Tp.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Rp.c.appCantSave.text,
        confirmText: "OK"
      });
      Mp = !0;
      let Op = null;
      const Dp = zp.playbackMarkInTick,
        {
          canIncludeUi: ap,
          includeUiDisabledReason: Bp
        } = Jp();
      try {
        Op = await async function(pp) {
          let {
            hasPlaybackMark: op,
            canIncludeUi: gp,
            includeUiDisabledReason: Zp
          } = pp;
          const zp = {
              options: null
            },
            Op = Tp.NotificationProvider.showCustomPopup({
              body: pp => (0, Up.jsx)(vp, {
                hasPlaybackMark: op,
                canIncludeUi: gp,
                includeUiDisabledReason: Zp,
                selectionRef: zp,
                closePopup: pp
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Op.getResult() ? null : zp.options
        }({
          hasPlaybackMark: null !== Dp,
          canIncludeUi: ap,
          includeUiDisabledReason: Bp
        })
      } finally {
        Mp = !1
      }
      if (!Op) return;
      const Ip = null !== (op = null === (gp = zp.startFailure) || void 0 === gp ? void 0 : gp.call(zp)) && void 0 !== op ? op : null;
      if (null !== Ip) return void Tp.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Ip
      });
      if (! function(pp) {
          return !(0, kp.d)() && ((0, kp.e)(!0), pp.holdInput(!0), !0)
        }(zp)) return;
      let lp = null;
      try {
        lp = await Lp(Op.includeUi, (() => zp.canvas()), zp.pb)
      } catch (yp) {
        return console.error("Failed to create video stream for export", yp), np(zp), void Tp.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: yp instanceof Error ? yp.message : "Could not start capture."
        })
      }
      let bp = null;
      const Cp = [];
      let ip = null,
        rp = null;
      try {
        var dp, Vp, Ap;
        bp = zp.playbackSpeed(), zp.closeViewer(), zp.setPlaybackSpeed(1), zp.pause(), zp.seekToTick(null !== Dp && void 0 !== Dp ? Dp : 0);
        const pp = await async function() {
          const pp = Fp.Howler.masterGain;
          if (!Fp.Howler.ctx || !pp) return null;
          await Fp.Howler.ctx.resume();
          const op = Fp.Howler.ctx.createMediaStreamDestination();
          pp.connect(op), sp = op;
          const [gp] = op.stream.getAudioTracks();
          return null !== gp && void 0 !== gp ? gp : null
        }();
        rp = new MediaStream;
        for (const Zp of lp.getVideoTracks()) rp.addTrack(Zp);
        pp && rp.addTrack(pp);
        const op = function(pp) {
          const op = qp(jp(pp));
          if (!op) throw new Error(`No MediaRecorder mime type available for ${pp}`);
          return op
        }(Op.format);
        ip = new MediaRecorder(rp, {
          mimeType: op,
          videoBitsPerSecond: 8e6
        }), ip.ondataavailable = pp => {
          pp.data.size > 0 && Cp.push(pp.data)
        };
        const gp = new Promise((pp => {
          ip.onstop = () => {
            pp()
          }
        }));
        await (null === (dp = zp.seekSettled) || void 0 === dp ? void 0 : dp.call(zp));
        const [ap] = lp.getVideoTracks();
        ip.start(250), zp.play();
        const Bp = await
        function(pp, op, gp) {
          return new Promise((Zp => {
            let Tp = !1;
            const zp = pp => {
                Tp || (Tp = !0, Dp(), op.removeEventListener("ended", Op), Zp(pp))
              },
              Op = () => {
                zp("captureLost")
              },
              Dp = pp.watchPlayback((() => {
                pp.isPlaying() || zp("completed")
              }));
            op.addEventListener("ended", Op), gp.onerror = () => {
              zp("recorderError")
            }, "ended" !== op.readyState ? pp.isPlaying() || zp("completed") : zp("captureLost")
          }))
        }(zp, ap, ip);
        if (zp.pause(), "inactive" !== ip.state && ip.stop(), await gp, "captureLost" === Bp) return void Tp.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Bp) return void Tp.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Ip = null !== (Vp = null === (Ap = zp.playbackFailure) || void 0 === Ap ? void 0 : Ap.call(zp)) && void 0 !== Vp ? Vp : null;
        if (null !== Ip) return void Tp.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Ip} Nothing was saved.`
        });
        const Up = new Blob(Cp, {
          type: op
        });
        Up.size > 0 ? (0, Zp.b)(Up, function(pp, op) {
          const gp = function(pp) {
            return "mp4" === pp ? "mp4" : "webm"
          }(op);
          if (pp) return `${pp.replace(/\.bloxdreplay$/i,"")}.${gp}`;
          return `bloxd-replay-${Date.now()}.${gp}`
        }(zp.fileName(), Op.format)) : Tp.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (yp) {
        console.error("Replay video export failed", yp), Tp.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: yp instanceof Error ? yp.message : "Something went wrong while exporting."
        })
      } finally {
        if (ip && "inactive" !== ip.state) try {
          ip.stop()
        } catch (yp) {
          console.error("Failed to stop MediaRecorder", yp)
        }! function() {
          const pp = Fp.Howler.masterGain;
          if (sp && pp) {
            try {
              pp.disconnect(sp)
            } catch (yp) {
              console.error("Failed to disconnect Howler export tee", yp)
            }
            sp = null
          } else sp = null
        }();
        for (const pp of lp.getTracks()) pp.stop();
        if (rp)
          for (const pp of rp.getTracks()) pp.stop();
        null !== bp && zp.setPlaybackSpeed(bp), zp.pause(), np(zp), zp.reopenViewer()
      }
    }
    var mp = gp(65156),
      Wp = gp(7417),
      cp = gp(4225);
    const Gp = mp.HOLD_TIMEOUT_MS + 5e3,
      wp = 50,
      Pp = 200;

    function Hp(pp) {
      var op;
      return (null === (op = pp.view) || void 0 === op ? void 0 : op.state) === Wp.Bd.Cropping || pp.held.includes("crop")
    }

    function Yp(pp) {
      return Xp((() => function(pp) {
        var op, gp, Zp, Tp, zp, Op;
        const Dp = pp.viewer(),
          ap = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.view) && void 0 !== op ? op : null,
          Bp = pp.canvas();
        if (!Dp || !ap || ap.state === Wp.Bd.None || 0 === ap.totalTicks || !Bp || Hp(Dp)) return null;
        const Ip = null !== (gp = pp.now) && void 0 !== gp ? gp : () => performance.now(),
          lp = Dp.id,
          bp = () => {
            const op = pp.viewer();
            return op === Dp && op.id === lp && op.isOpen ? op : null
          },
          jp = Math.min(null !== (Zp = null === (Tp = ap.mark) || void 0 === Tp ? void 0 : Tp.outTick) && void 0 !== Zp ? Zp : 1 / 0, ap.totalTicks - 1);
        let qp = null,
          Cp = !1;
        const ip = () => {
          var pp, op;
          return (null === (pp = bp()) || void 0 === pp || null === (op = pp.view) || void 0 === op ? void 0 : op.state) === Wp.Bd.Playing
        };
        return {
          pb: Wp.Rd,
          playbackMarkInTick: null !== (zp = null === (Op = ap.mark) || void 0 === Op ? void 0 : Op.inTick) && void 0 !== zp ? zp : null,
          startFailure: () => {
            const pp = bp();
            return null === pp ? "Another replay opened. Export it again from there." : Hp(pp) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var pp, op;
            return null !== (pp = null === (op = bp()) || void 0 === op ? void 0 : op.fileName) && void 0 !== pp ? pp : null
          },
          playbackSpeed: () => {
            var pp, op, gp;
            return null !== (pp = null === (op = bp()) || void 0 === op || null === (gp = op.view) || void 0 === gp ? void 0 : gp.speed) && void 0 !== pp ? pp : 1
          },
          setPlaybackSpeed: pp => {
            var op;
            null === (op = bp()) || void 0 === op || op.setSpeed(pp)
          },
          play: () => {
            var pp;
            Cp = !1, qp = Ip(), null === (pp = bp()) || void 0 === pp || pp.play()
          },
          pause: () => {
            var pp;
            null === (pp = bp()) || void 0 === pp || pp.pause()
          },
          seekToTick: pp => {
            var op;
            null === (op = bp()) || void 0 === op || op.seek(pp, !0)
          },
          seekSettled: () => new Promise((pp => {
            const op = setInterval((() => {
              const gp = bp();
              null === gp ? (clearInterval(op), pp()) : gp.held.includes("seek") || (clearInterval(op), setTimeout(pp, Pp))
            }), wp)
          })),
          isPlaying: () => {
            var pp, op, gp;
            return null !== qp && null !== bp() && (!!ip() || !Cp && (null !== (pp = null === (op = bp()) || void 0 === op || null === (gp = op.view) || void 0 === gp ? void 0 : gp.Ll) && void 0 !== pp ? pp : 0) < jp && Ip() - qp < Gp)
          },
          watchPlayback: op => {
            const gp = pp.watchViewer((() => {
                Cp ||= null !== qp && ip(), op()
              })),
              Zp = setTimeout(op, Gp + 1);
            return () => {
              clearTimeout(Zp), gp()
            }
          },
          playbackFailure: () => {
            var pp, op;
            const gp = bp();
            return null === gp ? "The replay closed before the video finished." : (null !== (pp = null === (op = gp.view) || void 0 === op ? void 0 : op.Ll) && void 0 !== pp ? pp : 0) >= jp ? null : Cp ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Bp,
          closeViewer: () => {
            pp.requestViewer("close")
          },
          reopenViewer: () => {
            pp.requestViewer("open")
          },
          holdInput: cp.g
        }
      }(pp)))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);