export const id = 96;
export const ids = [88, 96, 134];
export const modules = {
  38880: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      f: () => Ye,
      g: () => le,
      i: () => se,
      j: () => te
    });
    var Me = Ne(99),
      qe = Ne(2408);
    const ye = ".bloxdreplay",
      Ye = "application/octet-stream";

    function te() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ye}`
    }

    function le() {
      return !(0, Me.isMobileApp)()
    }

    function se(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te();
      return (0, qe.b)(new Blob([ee], {
        type: Ye
      }), Pe), Pe
    }
  },
  42333: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      e: () => Re
    });
    var Me = Ne(755),
      qe = Ne(37),
      ye = Ne(12995);
    const Ye = "replayFileKeptForReload",
      te = "replayFileKeptForReloadAt",
      le = "replayFileKeptForReloadTab",
      se = 3e5,
      Qe = 5e3;
    async function xe(ee, Pe) {
      const Ne = Date.now(),
        ye = {
          at: Ne,
          bytes: ee,
          source: Pe
        },
        se = await Promise.race([(async () => await qe.i.setItem(te, Ne) && qe.i.setItem(Ye, ye))(), (0, Me.E)(Qe).then((() => !1))]);
      se || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xe = {
        at: Ne,
        Ax: se
      };
      qe.n.setItem(le, xe)
    }
    async function Re() {
      var ee;
      const Pe = qe.n.getItem(le);
      null !== Pe && qe.n.removeItem(le);
      const Ne = Date.now(),
        Me = await qe.i.getItem(te),
        Qe = null !== Pe && Ne - Pe.at <= se,
        xe = null !== Pe && Me === Pe.at;
      let Re = null;
      if (null !== Me && (xe || ("number" !== typeof Me || Ne - Me > se)) && (Re = Qe && xe && Pe.Ax ? await qe.i.getItem(Ye) : null, await Promise.all([qe.i.removeItem(te), qe.i.removeItem(Ye)])), !Qe) return null;
      if ((null === (ee = Re) || void 0 === ee ? void 0 : ee.at) !== Pe.at) throw new Error(ye.e.replayNotKept.text);
      return {
        bytes: Re.bytes,
        source: Re.source
      }
    }
  },
  42326: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      h: () => ye,
      k: () => qe
    });
    const Me = [9];

    function qe(ee) {
      return Me.includes(ee)
    }

    function ye(ee) {
      return null !== ee && ee >= 3 && ee < Me[0]
    }
  },
  12995: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => se,
      k: () => Qe,
      m: () => le
    });
    var Me = Ne(29);
    const qe = 1500,
      ye = 1e3,
      Ye = {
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
      te = new Set(Object.values(Ye).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function le(ee) {
      return ee instanceof Error && te.has(ee.message) ? ee.message : void 0
    }

    function se(ee) {
      Me.l.Dx("hideBottomMessage", ee.text)
    }

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.timeoutMs) && void 0 !== Pe ? Pe : "Error" === ee.type ? qe : ye;
      Me.l.Dx("showBottomMessage", {
        message: ee.text,
        timeoutLength: Ne,
        type: ee.type
      })
    }
  },
  7918: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      Howl: () => qe.Howl,
      Howler: () => qe.Howler,
      howlerOutput: () => le,
      howlerResumed: () => Ze,
      musicOutput: () => Ve,
      readyAudioContext: () => Ke,
      resumeHowler: () => Se,
      whenAudioOutput: () => ue
    });
    var Me, qe = Ne(7924),
      ye = Ne(2187),
      Ye = Ne(7276);
    const te = qe.Howler,
      le = te;

    function se() {
      var ee, Pe;
      if (te.ctx || !te.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ye.k)()) return;
      const Ne = navigator.audioSession;
      let Me;
      "auto" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && (Ne.type = "ambient");
      try {
        Me = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const qe = Me.createGain();
      qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
    }
    te._mobileUnloaded = !0;
    const Qe = te.volume.bind(qe.Howler);
    te.volume = function() {
      return se(), Qe(...arguments)
    };
    const xe = te.mute.bind(qe.Howler);
    te.mute = ee => (se(), xe(ee));
    const Re = qe.Howl.prototype,
      Le = Re.init;
    Re.init = function(ee) {
      return se(), Le.call(this, ee)
    };
    let me = [];
    const he = te._setup;

    function ue(ee) {
      te.ctx && te.masterGain ? ee() : me.push(ee)
    }

    function He() {
      for (; te._html5AudioPool.length < te.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, te._releaseHtml5Audio(ee)
      }
      for (const Pe of te._howls)
        if (!Pe._webAudio)
          for (const Ne of Pe._getSoundIds()) {
            var ee;
            const Me = null === (ee = Pe._soundById(Ne)) || void 0 === ee ? void 0 : ee._node;
            Me && !Me._unlocked && (Me._unlocked = !0, Me.load())
          }
    }
    te._setup = function() {
      if (null === he || void 0 === he || he.call(this), te.ctx && te.masterGain && me.length > 0) {
        const Pe = me;
        me = [];
        for (const Ne of Pe) try {
          Ne()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Ye.k)() && (te._unlockAudio = () => {
      const ee = te.ctx;
      if (te._audioUnlocked || !ee) return;
      te.autoUnlock = !1;
      const Pe = ee.createBuffer(1, 1, 22050);
      te._scratchBuffer = Pe;
      const Ne = new AbortController;
      let Me = "afterPaint";
      const qe = () => {
          var Me;
          if (te._audioUnlocked) return;
          null === (Me = te._autoResume) || void 0 === Me || Me.call(te);
          const qe = ee.createBufferSource();
          qe.buffer = Pe, qe.connect(ee.destination), qe.start(0), ee.resume().catch((() => {})), qe.onended = () => {
            qe.disconnect(0), te._audioUnlocked = !0, Ne.abort();
            for (const ee of te._howls) ee._emit("unlock")
          }
        },
        le = () => {
          He(), qe()
        },
        se = Pe => {
          if (He(), "inTap" === Me) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qe()
          } else "afterPaint" === Me && (Me = "queued", (0, ye.d)(Pe.timeStamp, (() => {
            Me = "inTap", qe()
          })))
        };
      for (const ye of ["touchstart", "touchend"]) document.addEventListener(ye, le, {
        capture: !0,
        signal: Ne.signal
      });
      for (const ye of Ye.e) document.addEventListener(ye, se, {
        capture: !0,
        signal: Ne.signal
      })
    });
    let Xe = 0;
    const de = null === (Me = te._autoSuspend) || void 0 === Me ? void 0 : Me.bind(qe.Howler);

    function Ve() {
      Ke();
      const {
        ctx: ee,
        masterGain: Pe
      } = te;
      return ee && Pe ? {
        ctx: ee,
        destination: Pe,
        holdAwake: ee => {
          var Pe, Ne;
          (Xe += ee ? 1 : -1, ee) ? null === (Pe = te._autoResume) || void 0 === Pe || Pe.call(te): null === (Ne = te._autoSuspend) || void 0 === Ne || Ne.call(te)
        },
        sleep: () => {
          var Pe;
          if (Xe > 0 || "suspending" === te.state || "running" !== ee.state) return;
          Fe(), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te);
          const Ne = te._suspendTimer;
          if (null === Ne || void 0 === Ne) return;
          clearTimeout(Ne), te._suspendTimer = null, te.state = "suspending";
          const Me = () => {
            var ee, Pe;
            (te.state = "suspended", te._resumeAfterSuspend) && (delete te._resumeAfterSuspend, null === (ee = te._autoResume) || void 0 === ee || ee.call(te), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te))
          };
          ee.suspend().then(Me, Me)
        },
        wake: Se
      } : null
    }

    function Fe() {
      te._suspendTimer && (clearTimeout(te._suspendTimer), te._suspendTimer = null)
    }

    function Se() {
      const ee = te.ctx;
      if (ee && "running" !== ee.state) {
        if ("suspending" === te.state) return te._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
        Fe(), ee.resume().then(je, (() => {}))
      }
    }

    function Ze() {
      "suspending" !== te.state ? je() : te._resumeAfterSuspend = !0
    }

    function je() {
      var ee;
      te.state = "running";
      for (const Pe of te._howls) Pe._emit("resume");
      null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
    }

    function Ke() {
      var ee;
      (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
    }
    de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
      console.error("Button click sound failed to load", ee)
    }))
  },
  54975: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe
    });
    const Me = ["recording", "freecam", "keyframe"];

    function qe() {
      const ee = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ee[1]) << 32n | BigInt(ee[0])
    }
  },
  65722: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      HOLD_TIMEOUT_MS: () => se,
      ReplayViewer: () => xe
    });
    var Me = Ne(12995),
      qe = Ne(42333),
      ye = Ne(42326),
      Ye = Ne(7286),
      te = Ne(7847),
      le = Ne(54975);
    const se = 1e4,
      Qe = new Set(["fR"]);
    class xe {
      constructor(ee) {
        var Pe;
        this.deps = ee, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Pe = ee.now) && void 0 !== Pe ? Pe : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== te.qd.None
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
        return this.cropping ? Me.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ee, Pe) {
        var Ne, ye, Ye, le;
        const {
          client: se
        } = this.deps;
        if (!this.playback) {
          if (!se.setPlayback(!0)) throw new Error(Me.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Qe = this.epoch;
        let xe;
        try {
          var Re;
          xe = await se.open(ee, (() => (0, qe.b)(ee, Pe)), null !== (Re = Pe.followEntityId) && void 0 !== Re ? Re : null)
        } finally {
          this.loadingOpens--
        }
        if (Qe !== this.epoch && "reloading" !== xe) throw new Error(Me.e.coreStopped.text);
        if ("opening" !== xe) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ee = function(ee) {
            switch (ee) {
              case "reloading":
                return null;
              case "stopped":
              case te.id.ModuleTrap:
                return Me.e.coreStopped;
              case te.id.ModuleLoad:
                return Me.e.viewerLoadFailed;
              case te.id.TooLarge:
                return Me.e.cantOpen
            }
          }(xe);
          if (null === ee) return;
          throw new Error(ee.text)
        }
        return this.rejectSave(new Error(Me.e.saveClosed.text)), this.fileName = null !== (Ne = null !== (ye = Pe.fileName) && void 0 !== ye ? ye : null === (Ye = Pe.fileHandle) || void 0 === Ye ? void 0 : Ye.name) && void 0 !== Ne ? Ne : null, this.fileHandle = null !== (le = Pe.fileHandle) && void 0 !== le ? le : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ee, Pe) => {
          this.pendingOpen = {
            resolve: ee,
            reject: Pe
          }
        }))
      }
      play() {
        this.holds.has("fR") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("fR")
      }
      seek(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this.lastView;
        null !== Ne && (Pe || ee < Ne.tR) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ee, Pe)
      }
      setSpeed(ee) {
        this.deps.client.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.client.setCameraMode(ee)
      }
      cycleCameraMode() {
        const ee = this.lastView;
        null !== ee && ee.state !== te.qd.None && this.setCameraMode(le.e[(le.e.indexOf(ee.cameraMode) + 1) % le.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ee) {
        this.edited(this.deps.client.setKeyframe(ee))
      }
      moveKeyframe(ee, Pe) {
        this.edited(this.deps.client.moveKeyframe(ee, Pe))
      }
      deleteKeyframes(ee, Pe) {
        this.edited(this.deps.client.deleteKeyframes(ee, Pe))
      }
      setMark(ee) {
        this.edited(this.deps.client.setMark(ee))
      }
      crop(ee, Pe) {
        return !(Pe <= ee) && (null !== this.pendingSave ? (this.deps.notify(Me.e.saveBusy), !1) : !!this.deps.client.crop(ee, Pe) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Me.e.saveBusy.text)) : new Promise(((ee, Pe) => {
          const Ne = {
            resolve: ee,
            reject: Pe
          };
          this.pendingSave = Ne, this.editsAtSave = this.edits, this.deps.client.save((0, le.h)()).then((ee => {
            this.pendingSave === Ne && this.saveStarted(ee)
          }), (ee => {
            this.pendingSave === Ne && this.rejectSave(ee instanceof Error ? ee : new Error(String(ee)))
          }))
        }))
      }
      saveStarted(ee) {
        switch (ee) {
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
      markSaved(ee, Pe) {
        var Ne, Me;
        this.fileHandle = ee, this.fileName = null !== (Ne = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.name) && void 0 !== Me ? Me : Pe) && void 0 !== Ne ? Ne : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Me.e.coreStopped.text)), this.rejectSave(new Error(Me.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ee, Pe, Ne;
        const Me = this.deps.client.view(),
          qe = Me !== this.lastView;
        this.lastView = Me, this.opening && null !== Me && Me.state !== te.qd.None && Me.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ye.e)()), this.cropAsked ? (this.cropAsked = !1, null !== Me && Me.state === te.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Me && Me.state !== te.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const ye = 0 === this.settleFrames && 0 === (null !== (ee = null === (Pe = (Ne = this.deps).meshPending) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ye && this.release("opening"), this.holds.has("seek") && ye && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ye && this.release("crop");
        const le = this.now();
        for (const [Ye, te] of this.holds) !Qe.has(Ye) && le - te >= se && this.release(Ye);
        this.saveRefused && !this.cropping && this.saveFailed(!1), qe && this.deps.onChange()
      }
      cropped() {
        (0, Ye.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ee) {
        switch (ee.reason) {
          case te.id.TooLarge:
            break;
          case te.id.Open:
          case te.id.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Pe = (0, ye.h)(ee.version) ? Me.e.replayTooOld : Me.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Pe), this.settleOpen(new Error(Pe.text));
            break
          }
          case te.id.Crop:
            if (ee.code === te.fd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Me.e.cropFailed);
            break;
          case te.id.ModuleTrap:
          case te.id.ModuleLoad:
          case te.id.Port:
            this.moduleEnded(ee.reason === te.id.ModuleTrap ? Me.e.coreStopped : Me.e.cantOpen);
            break;
          case te.id.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ee.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ee) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ee), this.settleOpen(new Error(ee.text))
      }
      saveDone(ee) {
        const Pe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pe || void 0 === Pe || Pe.resolve(ee)
      }
      saveFailed(ee) {
        this.rejectSave(new Error(ee ? Me.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ee) {
        ee && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Me.e.cropBusy.text)) : this.deps.notify(Me.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ee) {
        const Pe = this.pendingOpen;
        this.pendingOpen = null, null === ee ? null === Pe || void 0 === Pe || Pe.resolve() : null === Pe || void 0 === Pe || Pe.reject(ee)
      }
      rejectSave(ee) {
        const Pe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pe || void 0 === Pe || Pe.reject(ee)
      }
      hold(ee) {
        const Pe = 0 === this.holds.size;
        this.holds.set(ee, this.now()), Pe && this.deps.setHoldDraws(!0)
      }
      release(ee) {
        this.holds.delete(ee) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  65714: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      MESH_TAIL_MS: () => oe,
      PLAY_START_TIMEOUT_MS: () => Ee,
      startWasmReplayVideoExport: () => Ge
    });
    var Me = Ne(2408),
      qe = Ne(1834),
      ye = Ne(64),
      Ye = Ne(1373),
      te = Ne.n(Ye),
      le = Ne(1974),
      se = Ne(1658),
      Qe = Ne(99);
    const xe = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Re = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Le(ee) {
      return "webm" === ee ? xe : Re
    }

    function me(ee) {
      for (const Pe of ee)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Pe)) return Pe;
      return null
    }

    function he(ee) {
      return null !== me(Le(ee))
    }
    var ue = Ne(1623),
      He = Ne(1411);
    const Xe = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function de() {
      return he("webm") ? "webm" : he("mp4") ? "mp4" : "webm"
    }

    function Ve(ee) {
      let {
        cards: Pe
      } = ee;
      return (0, He.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Pe.map((ee => (0, He.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, He.jsx)(ue.e, {
            level: 2,
            className: te()("ReplayVideoExportOptionCard", {
              Selected: ee.selected,
              Disabled: ee.disabled
            }),
            onClick: () => {
              ee.disabled || ee.onSelect()
            },
            children: (0, He.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, He.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ee.label
              }), (0, He.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ee.description
              })]
            })
          }), ee.disabled && ee.disabledReason && (0, He.jsx)(ue.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ee.disabledReason
          })]
        }, ee.id)))
      })
    }
    const Fe = (0, ye.memo)((function(ee) {
      let {
        hasPlaybackMark: Pe,
        canIncludeUi: Ne,
        includeUiDisabledReason: Me,
        selectionRef: qe,
        closePopup: Ye
      } = ee;
      const te = he("webm") || he("mp4"),
        [xe, Re] = (0, ye.useState)(de),
        [Le, me] = (0, ye.useState)(Ne),
        ue = te && he(xe);
      if (!te) {
        const ee = (0, Qe.isMobile)() ? "screen recording" : "OBS";
        return (0, He.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, He.jsx)(se.b, {
            children: "Can't export video"
          }), (0, He.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ee}.`
          }), (0, He.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, He.jsx)(le.R, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                qe.options = null, Ye()
              },
              children: "Close"
            })
          })]
        })
      }
      const Fe = Pe ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Se = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Le,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            me(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Le,
          disabled: !Ne,
          disabledReason: Me,
          onSelect: () => {
            me(!0)
          }
        }],
        Ze = Xe.map((ee => {
          const Pe = he(ee.id);
          return {
            id: ee.id,
            label: ee.label,
            description: ee.description,
            selected: xe === ee.id,
            disabled: !Pe,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Re(ee.id)
            }
          }
        }));
      return (0, He.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, He.jsx)(se.b, {
          children: "Export video?"
        }), (0, He.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Fe
        }), (0, He.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, He.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, He.jsx)(Ve, {
            cards: Se
          })]
        }), (0, He.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, He.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, He.jsx)(Ve, {
            cards: Ze
          })]
        }), (0, He.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, He.jsx)(le.m, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !ue,
            onClick: () => {
              qe.options = {
                format: xe,
                includeUi: Ne && Le
              }, Ye()
            },
            children: "Export"
          }), (0, He.jsx)(le.R, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              qe.options = null, Ye()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Se = Ne(38880),
      Ze = Ne(12995),
      je = Ne(7918),
      Ke = Ne(7295),
      ze = Ne(7286);
    let We = null;

    function ke() {
      return function() {
        const ee = (0, ze.c)();
        for (const {
            group: Pe,
            dataAttr: Ne
          }
          of Ke.h)
          if (Ne && ee[Pe]) return !0;
        return !1
      }() ? function() {
        var ee;
        return "function" === typeof(null === (ee = navigator.mediaDevices) || void 0 === ee ? void 0 : ee.getDisplayMedia)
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
    async function De(ee, Pe, Ne) {
      return ee ? async function() {
        const ee = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Pe of ee.getAudioTracks()) Pe.stop(), ee.removeTrack(Pe);
        return ee
      }(): Pe().captureStream(Math.max(1, Math.round(Ne)))
    }
    var Je = Ne(43830);
    let ve = !1;

    function pe(ee) {
      ee.holdInput(!1), (0, Je.h)(!1)
    }
    async function Ae(ee) {
      var Pe, Ne;
      if ((0, Je.e)() || ve) return;
      const ye = ee();
      if (!ye) return;
      if (!(0, Se.g)()) return void qe.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Ze.e.appCantSave.text,
        confirmText: "OK"
      });
      ve = !0;
      let Ye = null;
      const te = ye.playbackMarkInTick,
        {
          canIncludeUi: le,
          includeUiDisabledReason: se
        } = ke();
      try {
        Ye = await async function(ee) {
          let {
            hasPlaybackMark: Pe,
            canIncludeUi: Ne,
            includeUiDisabledReason: Me
          } = ee;
          const ye = {
              options: null
            },
            Ye = qe.NotificationProvider.showCustomPopup({
              body: ee => (0, He.jsx)(Fe, {
                hasPlaybackMark: Pe,
                canIncludeUi: Ne,
                includeUiDisabledReason: Me,
                selectionRef: ye,
                closePopup: ee
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Ye.getResult() ? null : ye.options
        }({
          hasPlaybackMark: null !== te,
          canIncludeUi: le,
          includeUiDisabledReason: se
        })
      } finally {
        ve = !1
      }
      if (!Ye) return;
      const Qe = null !== (Pe = null === (Ne = ye.startFailure) || void 0 === Ne ? void 0 : Ne.call(ye)) && void 0 !== Pe ? Pe : null;
      if (null !== Qe) return void qe.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Qe
      });
      if (! function(ee) {
          return !(0, Je.e)() && ((0, Je.h)(!0), ee.holdInput(!0), !0)
        }(ye)) return;
      let xe = null;
      try {
        xe = await De(Ye.includeUi, (() => ye.canvas()), ye.zR)
      } catch (ze) {
        return console.error("Failed to create video stream for export", ze), pe(ye), void qe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ze instanceof Error ? ze.message : "Could not start capture."
        })
      }
      let Re = null;
      const he = [];
      let ue = null,
        Xe = null;
      try {
        var de, Ve, Ke;
        Re = ye.playbackSpeed(), ye.closeViewer(), ye.setPlaybackSpeed(1), ye.pause(), ye.seekToTick(null !== te && void 0 !== te ? te : 0);
        const ee = await async function() {
          const ee = je.Howler.masterGain;
          if (!je.Howler.ctx || !ee) return null;
          await je.Howler.ctx.resume();
          const Pe = je.Howler.ctx.createMediaStreamDestination();
          ee.connect(Pe), We = Pe;
          const [Ne] = Pe.stream.getAudioTracks();
          return null !== Ne && void 0 !== Ne ? Ne : null
        }();
        Xe = new MediaStream;
        for (const Me of xe.getVideoTracks()) Xe.addTrack(Me);
        ee && Xe.addTrack(ee);
        const Pe = function(ee) {
          const Pe = me(Le(ee));
          if (!Pe) throw new Error(`No MediaRecorder mime type available for ${ee}`);
          return Pe
        }(Ye.format);
        ue = new MediaRecorder(Xe, {
          mimeType: Pe,
          videoBitsPerSecond: 8e6
        }), ue.ondataavailable = ee => {
          ee.data.size > 0 && he.push(ee.data)
        };
        const Ne = new Promise((ee => {
          ue.onstop = () => {
            ee()
          }
        }));
        await (null === (de = ye.seekSettled) || void 0 === de ? void 0 : de.call(ye));
        const [le] = xe.getVideoTracks();
        ue.start(250), ye.play();
        const se = await
        function(ee, Pe, Ne) {
          return new Promise((Me => {
            let qe = !1;
            const ye = ee => {
                qe || (qe = !0, te(), Pe.removeEventListener("ended", Ye), Me(ee))
              },
              Ye = () => {
                ye("captureLost")
              },
              te = ee.watchPlayback((() => {
                ee.isPlaying() || ye("completed")
              }));
            Pe.addEventListener("ended", Ye), Ne.onerror = () => {
              ye("recorderError")
            }, "ended" !== Pe.readyState ? ee.isPlaying() || ye("completed") : ye("captureLost")
          }))
        }(ye, le, ue);
        if (ye.pause(), "inactive" !== ue.state && ue.stop(), await Ne, "captureLost" === se) return void qe.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === se) return void qe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Qe = null !== (Ve = null === (Ke = ye.playbackFailure) || void 0 === Ke ? void 0 : Ke.call(ye)) && void 0 !== Ve ? Ve : null;
        if (null !== Qe) return void qe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Qe} Nothing was saved.`
        });
        const He = new Blob(he, {
          type: Pe
        });
        He.size > 0 ? (0, Me.b)(He, function(ee, Pe) {
          const Ne = function(ee) {
            return "mp4" === ee ? "mp4" : "webm"
          }(Pe);
          if (ee) return `${ee.replace(/\.bloxdreplay$/i,"")}.${Ne}`;
          return `bloxd-replay-${Date.now()}.${Ne}`
        }(ye.fileName(), Ye.format)) : qe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ze) {
        console.error("Replay video export failed", ze), qe.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ze instanceof Error ? ze.message : "Something went wrong while exporting."
        })
      } finally {
        if (ue && "inactive" !== ue.state) try {
          ue.stop()
        } catch (ze) {
          console.error("Failed to stop MediaRecorder", ze)
        }! function() {
          const ee = je.Howler.masterGain;
          if (We && ee) {
            try {
              ee.disconnect(We)
            } catch (ze) {
              console.error("Failed to disconnect Howler export tee", ze)
            }
            We = null
          } else We = null
        }();
        for (const ee of xe.getTracks()) ee.stop();
        if (Xe)
          for (const ee of Xe.getTracks()) ee.stop();
        null !== Re && ye.setPlaybackSpeed(Re), ye.pause(), pe(ye), ye.reopenViewer()
      }
    }
    var ne = Ne(65722),
      Ue = Ne(7847),
      we = Ne(4238);
    const Ee = ne.HOLD_TIMEOUT_MS + 5e3,
      Te = 50,
      oe = 200;

    function ge(ee) {
      var Pe;
      return (null === (Pe = ee.view) || void 0 === Pe ? void 0 : Pe.state) === Ue.qd.Cropping || ee.held.includes("crop")
    }

    function Ge(ee) {
      return Ae((() => function(ee) {
        var Pe, Ne, Me, qe, ye, Ye;
        const te = ee.viewer(),
          le = null !== (Pe = null === te || void 0 === te ? void 0 : te.view) && void 0 !== Pe ? Pe : null,
          se = ee.canvas();
        if (!te || !le || le.state === Ue.qd.None || 0 === le.totalTicks || !se || ge(te)) return null;
        const Qe = null !== (Ne = ee.now) && void 0 !== Ne ? Ne : () => performance.now(),
          xe = te.id,
          Re = () => {
            const Pe = ee.viewer();
            return Pe === te && Pe.id === xe && Pe.isOpen ? Pe : null
          },
          Le = Math.min(null !== (Me = null === (qe = le.mark) || void 0 === qe ? void 0 : qe.outTick) && void 0 !== Me ? Me : 1 / 0, le.totalTicks - 1);
        let me = null,
          he = !1;
        const ue = () => {
          var ee, Pe;
          return (null === (ee = Re()) || void 0 === ee || null === (Pe = ee.view) || void 0 === Pe ? void 0 : Pe.state) === Ue.qd.Playing
        };
        return {
          zR: Ue.Dd,
          playbackMarkInTick: null !== (ye = null === (Ye = le.mark) || void 0 === Ye ? void 0 : Ye.inTick) && void 0 !== ye ? ye : null,
          startFailure: () => {
            const ee = Re();
            return null === ee ? "Another replay opened. Export it again from there." : ge(ee) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Re()) || void 0 === Pe ? void 0 : Pe.fileName) && void 0 !== ee ? ee : null
          },
          playbackSpeed: () => {
            var ee, Pe, Ne;
            return null !== (ee = null === (Pe = Re()) || void 0 === Pe || null === (Ne = Pe.view) || void 0 === Ne ? void 0 : Ne.speed) && void 0 !== ee ? ee : 1
          },
          setPlaybackSpeed: ee => {
            var Pe;
            null === (Pe = Re()) || void 0 === Pe || Pe.setSpeed(ee)
          },
          play: () => {
            var ee;
            he = !1, me = Qe(), null === (ee = Re()) || void 0 === ee || ee.play()
          },
          pause: () => {
            var ee;
            null === (ee = Re()) || void 0 === ee || ee.pause()
          },
          seekToTick: ee => {
            var Pe;
            null === (Pe = Re()) || void 0 === Pe || Pe.seek(ee, !0)
          },
          seekSettled: () => new Promise((ee => {
            const Pe = setInterval((() => {
              const Ne = Re();
              null === Ne ? (clearInterval(Pe), ee()) : Ne.held.includes("seek") || (clearInterval(Pe), setTimeout(ee, oe))
            }), Te)
          })),
          isPlaying: () => {
            var ee, Pe, Ne;
            return null !== me && null !== Re() && (!!ue() || !he && (null !== (ee = null === (Pe = Re()) || void 0 === Pe || null === (Ne = Pe.view) || void 0 === Ne ? void 0 : Ne.tR) && void 0 !== ee ? ee : 0) < Le && Qe() - me < Ee)
          },
          watchPlayback: Pe => {
            const Ne = ee.watchViewer((() => {
                he ||= null !== me && ue(), Pe()
              })),
              Me = setTimeout(Pe, Ee + 1);
            return () => {
              clearTimeout(Me), Ne()
            }
          },
          playbackFailure: () => {
            var ee, Pe;
            const Ne = Re();
            return null === Ne ? "The replay closed before the video finished." : (null !== (ee = null === (Pe = Ne.view) || void 0 === Pe ? void 0 : Pe.tR) && void 0 !== ee ? ee : 0) >= Le ? null : he ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => se,
          closeViewer: () => {
            ee.requestViewer("close")
          },
          reopenViewer: () => {
            ee.requestViewer("open")
          },
          holdInput: we.d
        }
      }(ee)))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);