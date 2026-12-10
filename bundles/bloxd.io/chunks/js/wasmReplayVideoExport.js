export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  37360: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      d: () => Zr,
      f: () => Rr,
      i: () => gr,
      m: () => dr
    });
    var mr = or(103),
      xr = or(2106);
    const Vr = ".bloxdreplay",
      Zr = "application/octet-stream";

    function dr() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Vr}`
    }

    function Rr() {
      return !(0, mr.isMobileApp)()
    }

    function gr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dr();
      return (0, xr.d)(new Blob([rr], {
        type: Zr
      }), Wr), Wr
    }
  },
  40774: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      g: () => Sr
    });
    var mr = or(699),
      xr = or(37),
      Vr = or(11536);
    const Zr = "replayFileKeptForReload",
      dr = "replayFileKeptForReloadAt",
      Rr = "replayFileKeptForReloadTab",
      gr = 3e5,
      Xr = 5e3;
    async function nr(rr, Wr) {
      const or = Date.now(),
        Vr = {
          at: or,
          bytes: rr,
          source: Wr
        },
        gr = await Promise.race([(async () => await xr.f.setItem(dr, or) && xr.f.setItem(Zr, Vr))(), (0, mr.L)(Xr).then((() => !1))]);
      gr || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const nr = {
        at: or,
        pn: gr
      };
      xr.j.setItem(Rr, nr)
    }
    async function Sr() {
      var rr;
      const Wr = xr.j.getItem(Rr);
      null !== Wr && xr.j.removeItem(Rr);
      const or = Date.now(),
        mr = await xr.f.getItem(dr),
        Xr = null !== Wr && or - Wr.at <= gr,
        nr = null !== Wr && mr === Wr.at;
      let Sr = null;
      if (null !== mr && (nr || ("number" !== typeof mr || or - mr > gr)) && (Sr = Xr && nr && Wr.pn ? await xr.f.getItem(Zr) : null, await Promise.all([xr.f.removeItem(dr), xr.f.removeItem(Zr)])), !Xr) return null;
      if ((null === (rr = Sr) || void 0 === rr ? void 0 : rr.at) !== Wr.at) throw new Error(Vr.c.replayNotKept.text);
      return {
        bytes: Sr.bytes,
        source: Sr.source
      }
    }
  },
  40765: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      i: () => Vr,
      k: () => xr
    });
    const mr = [9];

    function xr(rr) {
      return mr.includes(rr)
    }

    function Vr(rr) {
      return null !== rr && rr >= 3 && rr < mr[0]
    }
  },
  11536: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      e: () => gr,
      g: () => Xr,
      i: () => Rr
    });
    var mr = or(25);
    const xr = 1500,
      Vr = 1e3,
      Zr = {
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
      dr = new Set(Object.values(Zr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));

    function Rr(rr) {
      return rr instanceof Error && dr.has(rr.message) ? rr.message : void 0
    }

    function gr(rr) {
      mr.l.Un("hideBottomMessage", rr.text)
    }

    function Xr(rr) {
      var Wr;
      const or = null !== (Wr = rr.timeoutMs) && void 0 !== Wr ? Wr : "Error" === rr.type ? xr : Vr;
      mr.l.Un("showBottomMessage", {
        message: rr.text,
        timeoutLength: or,
        type: rr.type
      })
    }
  },
  7071: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      Howl: () => xr.Howl,
      Howler: () => xr.Howler,
      howlerOutput: () => Rr,
      howlerResumed: () => Qr,
      musicOutput: () => Kr,
      readyAudioContext: () => ar,
      resumeHowler: () => lr,
      whenAudioOutput: () => Ur
    });
    var mr, xr = or(7074),
      Vr = or(5761),
      Zr = or(6432);
    const dr = xr.Howler,
      Rr = dr;

    function gr() {
      var rr, Wr;
      if (dr.ctx || !dr.usingWebAudio || "undefined" === typeof AudioContext || !(0, Zr.l)()) return;
      const or = navigator.audioSession;
      let mr;
      "auto" === (null === or || void 0 === or ? void 0 : or.type) && (or.type = "ambient");
      try {
        mr = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const xr = mr.createGain();
      xr.gain.setValueAtTime(dr._muted ? 0 : null !== (rr = dr._volume) && void 0 !== rr ? rr : 1, mr.currentTime), xr.connect(mr.destination), dr.ctx = mr, dr.masterGain = xr, null === (Wr = dr._setup) || void 0 === Wr || Wr.call(dr)
    }
    dr._mobileUnloaded = !0;
    const Xr = dr.volume.bind(xr.Howler);
    dr.volume = function() {
      return gr(), Xr(...arguments)
    };
    const nr = dr.mute.bind(xr.Howler);
    dr.mute = rr => (gr(), nr(rr));
    const Sr = xr.Howl.prototype,
      Er = Sr.init;
    Sr.init = function(rr) {
      return gr(), Er.call(this, rr)
    };
    let Br = [];
    const Nr = dr._setup;

    function Ur(rr) {
      dr.ctx && dr.masterGain ? rr() : Br.push(rr)
    }

    function zr() {
      for (; dr._html5AudioPool.length < dr.html5PoolSize;) {
        const rr = new Audio;
        rr._unlocked = !0, dr._releaseHtml5Audio(rr)
      }
      for (const Wr of dr._howls)
        if (!Wr._webAudio)
          for (const or of Wr._getSoundIds()) {
            var rr;
            const mr = null === (rr = Wr._soundById(or)) || void 0 === rr ? void 0 : rr._node;
            mr && !mr._unlocked && (mr._unlocked = !0, mr.load())
          }
    }
    dr._setup = function() {
      if (null === Nr || void 0 === Nr || Nr.call(this), dr.ctx && dr.masterGain && Br.length > 0) {
        const Wr = Br;
        Br = [];
        for (const or of Wr) try {
          or()
        } catch (rr) {
          console.error("Audio output waiter failed", rr)
        }
      }
    }, (0, Zr.l)() && (dr._unlockAudio = () => {
      const rr = dr.ctx;
      if (dr._audioUnlocked || !rr) return;
      dr.autoUnlock = !1;
      const Wr = rr.createBuffer(1, 1, 22050);
      dr._scratchBuffer = Wr;
      const or = new AbortController;
      let mr = "afterPaint";
      const xr = () => {
          var mr;
          if (dr._audioUnlocked) return;
          null === (mr = dr._autoResume) || void 0 === mr || mr.call(dr);
          const xr = rr.createBufferSource();
          xr.buffer = Wr, xr.connect(rr.destination), xr.start(0), rr.resume().catch((() => {})), xr.onended = () => {
            xr.disconnect(0), dr._audioUnlocked = !0, or.abort();
            for (const rr of dr._howls) rr._emit("unlock")
          }
        },
        Rr = () => {
          zr(), xr()
        },
        gr = Wr => {
          if (zr(), "inTap" === mr) {
            if ("running" === rr.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xr()
          } else "afterPaint" === mr && (mr = "queued", (0, Vr.b)(Wr.timeStamp, (() => {
            mr = "inTap", xr()
          })))
        };
      for (const Vr of ["touchstart", "touchend"]) document.addEventListener(Vr, Rr, {
        capture: !0,
        signal: or.signal
      });
      for (const Vr of Zr.d) document.addEventListener(Vr, gr, {
        capture: !0,
        signal: or.signal
      })
    });
    let Dr = 0;
    const pr = null === (mr = dr._autoSuspend) || void 0 === mr ? void 0 : mr.bind(xr.Howler);

    function Kr() {
      ar();
      const {
        ctx: rr,
        masterGain: Wr
      } = dr;
      return rr && Wr ? {
        ctx: rr,
        destination: Wr,
        holdAwake: rr => {
          var Wr, or;
          (Dr += rr ? 1 : -1, rr) ? null === (Wr = dr._autoResume) || void 0 === Wr || Wr.call(dr): null === (or = dr._autoSuspend) || void 0 === or || or.call(dr)
        },
        sleep: () => {
          var Wr;
          if (Dr > 0 || "suspending" === dr.state || "running" !== rr.state) return;
          Lr(), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr);
          const or = dr._suspendTimer;
          if (null === or || void 0 === or) return;
          clearTimeout(or), dr._suspendTimer = null, dr.state = "suspending";
          const mr = () => {
            var rr, Wr;
            (dr.state = "suspended", dr._resumeAfterSuspend) && (delete dr._resumeAfterSuspend, null === (rr = dr._autoResume) || void 0 === rr || rr.call(dr), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr))
          };
          rr.suspend().then(mr, mr)
        },
        wake: lr
      } : null
    }

    function Lr() {
      dr._suspendTimer && (clearTimeout(dr._suspendTimer), dr._suspendTimer = null)
    }

    function lr() {
      const rr = dr.ctx;
      if (rr && "running" !== rr.state) {
        if ("suspending" === dr.state) return dr._resumeAfterSuspend = !0, void rr.resume().catch((() => {}));
        Lr(), rr.resume().then(Fr, (() => {}))
      }
    }

    function Qr() {
      "suspending" !== dr.state ? Fr() : dr._resumeAfterSuspend = !0
    }

    function Fr() {
      var rr;
      dr.state = "running";
      for (const Wr of dr._howls) Wr._emit("resume");
      null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
    }

    function ar() {
      var rr;
      (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
    }
    pr && (dr._autoSuspend = () => Dr > 0 ? xr.Howler : pr())
  },
  52831: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      f: () => xr
    });
    const mr = ["recording", "freecam", "keyframe"];

    function xr() {
      const rr = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(rr[1]) << 32n | BigInt(rr[0])
    }
  },
  63745: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      HOLD_TIMEOUT_MS: () => gr,
      ReplayViewer: () => nr
    });
    var mr = or(11536),
      xr = or(40774),
      Vr = or(40765),
      Zr = or(6445),
      dr = or(6995),
      Rr = or(52831);
    const gr = 1e4,
      Xr = new Set(["vS"]);
    class nr {
      constructor(rr) {
        var Wr;
        this.deps = rr, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Wr = rr.now) && void 0 !== Wr ? Wr : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== dr.yd.None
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
        return this.cropping ? mr.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(rr, Wr) {
        var or, Vr, Zr, Rr;
        const {
          client: gr
        } = this.deps;
        if (!this.playback) {
          if (!gr.setPlayback(!0)) throw new Error(mr.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Xr = this.epoch;
        let nr;
        try {
          nr = await gr.open(rr, (() => (0, xr.e)(rr, Wr)))
        } finally {
          this.loadingOpens--
        }
        if (Xr !== this.epoch && "reloading" !== nr) throw new Error(mr.c.coreStopped.text);
        if ("opening" !== nr) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const rr = function(rr) {
            switch (rr) {
              case "reloading":
                return null;
              case "stopped":
              case dr.pd.ModuleTrap:
                return mr.c.coreStopped;
              case dr.pd.ModuleLoad:
                return mr.c.viewerLoadFailed;
              case dr.pd.TooLarge:
                return mr.c.cantOpen
            }
          }(nr);
          if (null === rr) return;
          throw new Error(rr.text)
        }
        return this.rejectSave(new Error(mr.c.saveClosed.text)), this.fileName = null !== (or = null !== (Vr = Wr.fileName) && void 0 !== Vr ? Vr : null === (Zr = Wr.fileHandle) || void 0 === Zr ? void 0 : Zr.name) && void 0 !== or ? or : null, this.fileHandle = null !== (Rr = Wr.fileHandle) && void 0 !== Rr ? Rr : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((rr, Wr) => {
          this.pendingOpen = {
            resolve: rr,
            reject: Wr
          }
        }))
      }
      play() {
        this.holds.has("vS") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("vS")
      }
      seek(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this.lastView;
        null !== or && (Wr || rr < or.yn) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(rr, Wr)
      }
      setSpeed(rr) {
        this.deps.client.setSpeed(rr)
      }
      setCameraMode(rr) {
        this.deps.client.setCameraMode(rr)
      }
      cycleCameraMode() {
        const rr = this.lastView;
        null !== rr && rr.state !== dr.yd.None && this.setCameraMode(Rr.e[(Rr.e.indexOf(rr.cameraMode) + 1) % Rr.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(rr) {
        this.edited(this.deps.client.setKeyframe(rr))
      }
      moveKeyframe(rr, Wr) {
        this.edited(this.deps.client.moveKeyframe(rr, Wr))
      }
      deleteKeyframes(rr, Wr) {
        this.edited(this.deps.client.deleteKeyframes(rr, Wr))
      }
      setMark(rr) {
        this.edited(this.deps.client.setMark(rr))
      }
      crop(rr, Wr) {
        return !(Wr <= rr) && (null !== this.pendingSave ? (this.deps.notify(mr.c.saveBusy), !1) : !!this.deps.client.crop(rr, Wr) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(mr.c.saveBusy.text)) : new Promise(((rr, Wr) => {
          const or = {
            resolve: rr,
            reject: Wr
          };
          this.pendingSave = or, this.editsAtSave = this.edits, this.deps.client.save((0, Rr.f)()).then((rr => {
            this.pendingSave === or && this.saveStarted(rr)
          }), (rr => {
            this.pendingSave === or && this.rejectSave(rr instanceof Error ? rr : new Error(String(rr)))
          }))
        }))
      }
      saveStarted(rr) {
        switch (rr) {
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
      markSaved(rr, Wr) {
        var or, mr;
        this.fileHandle = rr, this.fileName = null !== (or = null !== (mr = null === rr || void 0 === rr ? void 0 : rr.name) && void 0 !== mr ? mr : Wr) && void 0 !== or ? or : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(mr.c.coreStopped.text)), this.rejectSave(new Error(mr.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var rr, Wr, or;
        const mr = this.deps.client.view(),
          xr = mr !== this.lastView;
        this.lastView = mr, this.opening && null !== mr && mr.state !== dr.yd.None && mr.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Zr.e)()), this.cropAsked ? (this.cropAsked = !1, null !== mr && mr.state === dr.yd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== mr && mr.state !== dr.yd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Vr = 0 === this.settleFrames && 0 === (null !== (rr = null === (Wr = (or = this.deps).meshPending) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Vr && this.release("opening"), this.holds.has("seek") && Vr && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Vr && this.release("crop");
        const Rr = this.now();
        for (const [Zr, dr] of this.holds) !Xr.has(Zr) && Rr - dr >= gr && this.release(Zr);
        this.saveRefused && !this.cropping && this.saveFailed(!1), xr && this.deps.onChange()
      }
      cropped() {
        (0, Zr.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(rr) {
        switch (rr.reason) {
          case dr.pd.TooLarge:
            break;
          case dr.pd.Open:
          case dr.pd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Wr = (0, Vr.i)(rr.version) ? mr.c.replayTooOld : mr.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(Wr), this.settleOpen(new Error(Wr.text));
            break
          }
          case dr.pd.Crop:
            if (rr.code === dr.od.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(mr.c.cropFailed);
            break;
          case dr.pd.ModuleTrap:
          case dr.pd.ModuleLoad:
          case dr.pd.Port:
            this.moduleEnded(rr.reason === dr.pd.ModuleTrap ? mr.c.coreStopped : mr.c.cantOpen);
            break;
          case dr.pd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${rr.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(rr) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(rr), this.settleOpen(new Error(rr.text))
      }
      saveDone(rr) {
        const Wr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Wr || void 0 === Wr || Wr.resolve(rr)
      }
      saveFailed(rr) {
        this.rejectSave(new Error(rr ? mr.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(rr) {
        rr && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(mr.c.cropBusy.text)) : this.deps.notify(mr.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(rr) {
        const Wr = this.pendingOpen;
        this.pendingOpen = null, null === rr ? null === Wr || void 0 === Wr || Wr.resolve() : null === Wr || void 0 === Wr || Wr.reject(rr)
      }
      rejectSave(rr) {
        const Wr = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Wr || void 0 === Wr || Wr.reject(rr)
      }
      hold(rr) {
        const Wr = 0 === this.holds.size;
        this.holds.set(rr, this.now()), Wr && this.deps.setHoldDraws(!0)
      }
      release(rr) {
        this.holds.delete(rr) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  63737: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      MESH_TAIL_MS: () => er,
      PLAY_START_TIMEOUT_MS: () => Gr,
      startWasmReplayVideoExport: () => vr
    });
    var mr = or(2106),
      xr = or(1604),
      Vr = or(68),
      Zr = or(1247),
      dr = or.n(Zr),
      Rr = or(1733),
      gr = or(103);
    const Xr = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      nr = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Sr(rr) {
      return "webm" === rr ? Xr : nr
    }

    function Er(rr) {
      for (const Wr of rr)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Wr)) return Wr;
      return null
    }

    function Br(rr) {
      return null !== Er(Sr(rr))
    }
    var Nr = or(1425);
    const Ur = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function zr() {
      return Br("webm") ? "webm" : Br("mp4") ? "mp4" : "webm"
    }

    function Dr(rr) {
      let {
        cards: Wr
      } = rr;
      return (0, Nr.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Wr.map((rr => (0, Nr.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, Nr.jsx)("div", {
            className: dr()("ReplayVideoExportOptionCard", {
              Selected: rr.selected,
              Disabled: rr.disabled
            }),
            onClick: () => {
              rr.disabled || rr.onSelect()
            },
            children: (0, Nr.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, Nr.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: rr.label
              }), (0, Nr.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: rr.description
              })]
            })
          }), rr.disabled && rr.disabledReason && (0, Nr.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: rr.disabledReason
          })]
        }, rr.id)))
      })
    }
    const pr = (0, Vr.memo)((function(rr) {
      let {
        hasPlaybackMark: Wr,
        canIncludeUi: or,
        includeUiDisabledReason: mr,
        selectionRef: xr,
        closePopup: Zr
      } = rr;
      const dr = Br("webm") || Br("mp4"),
        [Xr, nr] = (0, Vr.useState)(zr),
        [Sr, Er] = (0, Vr.useState)(or),
        pr = dr && Br(Xr);
      if (!dr) {
        const rr = (0, gr.isMobile)() ? "screen recording" : "OBS";
        return (0, Nr.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, Nr.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, Nr.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${rr}.`
          }), (0, Nr.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, Nr.jsx)(Rr.T, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                xr.options = null, Zr()
              },
              children: "Close"
            })
          })]
        })
      }
      const Kr = Wr ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Lr = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Sr,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Er(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Sr,
          disabled: !or,
          disabledReason: mr,
          onSelect: () => {
            Er(!0)
          }
        }],
        lr = Ur.map((rr => {
          const Wr = Br(rr.id);
          return {
            id: rr.id,
            label: rr.label,
            description: rr.description,
            selected: Xr === rr.id,
            disabled: !Wr,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              nr(rr.id)
            }
          }
        }));
      return (0, Nr.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, Nr.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, Nr.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: Kr
        }), (0, Nr.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Nr.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, Nr.jsx)(Dr, {
            cards: Lr
          })]
        }), (0, Nr.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, Nr.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, Nr.jsx)(Dr, {
            cards: lr
          })]
        }), (0, Nr.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, Nr.jsx)(Rr.n, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !pr,
            onClick: () => {
              xr.options = {
                format: Xr,
                includeUi: or && Sr
              }, Zr()
            },
            children: "Export"
          }), (0, Nr.jsx)(Rr.T, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              xr.options = null, Zr()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Kr = or(37360),
      Lr = or(11536),
      lr = or(7071),
      Qr = or(6448),
      Fr = or(6445);
    let ar = null;

    function Cr() {
      return function() {
        const rr = (0, Fr.b)();
        for (const {
            group: Wr,
            dataAttr: or
          }
          of Qr.f)
          if (or && rr[Wr]) return !0;
        return !1
      }() ? function() {
        var rr;
        return "function" === typeof(null === (rr = navigator.mediaDevices) || void 0 === rr ? void 0 : rr.getDisplayMedia)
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
    async function Ar(rr, Wr, or) {
      return rr ? async function() {
        const rr = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Wr of rr.getAudioTracks()) Wr.stop(), rr.removeTrack(Wr);
        return rr
      }(): Wr().captureStream(Math.max(1, Math.round(or)))
    }
    var fr = or(42058);
    let wr = !1;

    function Or(rr) {
      rr.holdInput(!1), (0, fr.g)(!1)
    }
    async function kr(rr) {
      var Wr, or;
      if ((0, fr.c)() || wr) return;
      const Vr = rr();
      if (!Vr) return;
      if (!(0, Kr.f)()) return void xr.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Lr.c.appCantSave.text,
        confirmText: "OK"
      });
      wr = !0;
      let Zr = null;
      const dr = Vr.playbackMarkInTick,
        {
          canIncludeUi: Rr,
          includeUiDisabledReason: gr
        } = Cr();
      try {
        Zr = await async function(rr) {
          let {
            hasPlaybackMark: Wr,
            canIncludeUi: or,
            includeUiDisabledReason: mr
          } = rr;
          const Vr = {
              options: null
            },
            Zr = xr.NotificationProvider.showCustomPopup({
              body: rr => (0, Nr.jsx)(pr, {
                hasPlaybackMark: Wr,
                canIncludeUi: or,
                includeUiDisabledReason: mr,
                selectionRef: Vr,
                closePopup: rr
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await Zr.getResult() ? null : Vr.options
        }({
          hasPlaybackMark: null !== dr,
          canIncludeUi: Rr,
          includeUiDisabledReason: gr
        })
      } finally {
        wr = !1
      }
      if (!Zr) return;
      const Xr = null !== (Wr = null === (or = Vr.startFailure) || void 0 === or ? void 0 : or.call(Vr)) && void 0 !== Wr ? Wr : null;
      if (null !== Xr) return void xr.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Xr
      });
      if (! function(rr) {
          return !(0, fr.c)() && ((0, fr.g)(!0), rr.holdInput(!0), !0)
        }(Vr)) return;
      let nr = null;
      try {
        nr = await Ar(Zr.includeUi, (() => Vr.canvas()), Vr.lS)
      } catch (hr) {
        return console.error("Failed to create video stream for export", hr), Or(Vr), void xr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: hr instanceof Error ? hr.message : "Could not start capture."
        })
      }
      let Br = null;
      const Ur = [];
      let zr = null,
        Dr = null;
      try {
        var Qr, Fr, kr;
        Br = Vr.playbackSpeed(), Vr.closeViewer(), Vr.setPlaybackSpeed(1), Vr.pause(), Vr.seekToTick(null !== dr && void 0 !== dr ? dr : 0);
        const rr = await async function() {
          const rr = lr.Howler.masterGain;
          if (!lr.Howler.ctx || !rr) return null;
          await lr.Howler.ctx.resume();
          const Wr = lr.Howler.ctx.createMediaStreamDestination();
          rr.connect(Wr), ar = Wr;
          const [or] = Wr.stream.getAudioTracks();
          return null !== or && void 0 !== or ? or : null
        }();
        Dr = new MediaStream;
        for (const mr of nr.getVideoTracks()) Dr.addTrack(mr);
        rr && Dr.addTrack(rr);
        const Wr = function(rr) {
          const Wr = Er(Sr(rr));
          if (!Wr) throw new Error(`No MediaRecorder mime type available for ${rr}`);
          return Wr
        }(Zr.format);
        zr = new MediaRecorder(Dr, {
          mimeType: Wr,
          videoBitsPerSecond: 8e6
        }), zr.ondataavailable = rr => {
          rr.data.size > 0 && Ur.push(rr.data)
        };
        const or = new Promise((rr => {
          zr.onstop = () => {
            rr()
          }
        }));
        await (null === (Qr = Vr.seekSettled) || void 0 === Qr ? void 0 : Qr.call(Vr));
        const [Rr] = nr.getVideoTracks();
        zr.start(250), Vr.play();
        const gr = await
        function(rr, Wr, or) {
          return new Promise((mr => {
            let xr = !1;
            const Vr = rr => {
                xr || (xr = !0, dr(), Wr.removeEventListener("ended", Zr), mr(rr))
              },
              Zr = () => {
                Vr("captureLost")
              },
              dr = rr.watchPlayback((() => {
                rr.isPlaying() || Vr("completed")
              }));
            Wr.addEventListener("ended", Zr), or.onerror = () => {
              Vr("recorderError")
            }, "ended" !== Wr.readyState ? rr.isPlaying() || Vr("completed") : Vr("captureLost")
          }))
        }(Vr, Rr, zr);
        if (Vr.pause(), "inactive" !== zr.state && zr.stop(), await or, "captureLost" === gr) return void xr.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === gr) return void xr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Xr = null !== (Fr = null === (kr = Vr.playbackFailure) || void 0 === kr ? void 0 : kr.call(Vr)) && void 0 !== Fr ? Fr : null;
        if (null !== Xr) return void xr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Xr} Nothing was saved.`
        });
        const Nr = new Blob(Ur, {
          type: Wr
        });
        Nr.size > 0 ? (0, mr.d)(Nr, function(rr, Wr) {
          const or = function(rr) {
            return "mp4" === rr ? "mp4" : "webm"
          }(Wr);
          if (rr) return `${rr.replace(/\.bloxdreplay$/i,"")}.${or}`;
          return `bloxd-replay-${Date.now()}.${or}`
        }(Vr.fileName(), Zr.format)) : xr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (hr) {
        console.error("Replay video export failed", hr), xr.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: hr instanceof Error ? hr.message : "Something went wrong while exporting."
        })
      } finally {
        if (zr && "inactive" !== zr.state) try {
          zr.stop()
        } catch (hr) {
          console.error("Failed to stop MediaRecorder", hr)
        }! function() {
          const rr = lr.Howler.masterGain;
          if (ar && rr) {
            try {
              rr.disconnect(ar)
            } catch (hr) {
              console.error("Failed to disconnect Howler export tee", hr)
            }
            ar = null
          } else ar = null
        }();
        for (const rr of nr.getTracks()) rr.stop();
        if (Dr)
          for (const rr of Dr.getTracks()) rr.stop();
        null !== Br && Vr.setPlaybackSpeed(Br), Vr.pause(), Or(Vr), Vr.reopenViewer()
      }
    }
    var hr = or(63745),
      cr = or(6995),
      br = or(3919);
    const Gr = hr.HOLD_TIMEOUT_MS + 5e3,
      tr = 50,
      er = 200;

    function Ir(rr) {
      var Wr;
      return (null === (Wr = rr.view) || void 0 === Wr ? void 0 : Wr.state) === cr.yd.Cropping || rr.held.includes("crop")
    }

    function vr(rr) {
      return kr((() => function(rr) {
        var Wr, or, mr, xr, Vr, Zr;
        const dr = rr.viewer(),
          Rr = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.view) && void 0 !== Wr ? Wr : null,
          gr = rr.canvas();
        if (!dr || !Rr || Rr.state === cr.yd.None || 0 === Rr.totalTicks || !gr || Ir(dr)) return null;
        const Xr = null !== (or = rr.now) && void 0 !== or ? or : () => performance.now(),
          nr = dr.id,
          Sr = () => {
            const Wr = rr.viewer();
            return Wr === dr && Wr.id === nr && Wr.isOpen ? Wr : null
          },
          Er = Math.min(null !== (mr = null === (xr = Rr.mark) || void 0 === xr ? void 0 : xr.outTick) && void 0 !== mr ? mr : 1 / 0, Rr.totalTicks - 1);
        let Br = null,
          Nr = !1;
        const Ur = () => {
          var rr, Wr;
          return (null === (rr = Sr()) || void 0 === rr || null === (Wr = rr.view) || void 0 === Wr ? void 0 : Wr.state) === cr.yd.Playing
        };
        return {
          lS: cr.Od,
          playbackMarkInTick: null !== (Vr = null === (Zr = Rr.mark) || void 0 === Zr ? void 0 : Zr.inTick) && void 0 !== Vr ? Vr : null,
          startFailure: () => {
            const rr = Sr();
            return null === rr ? "Another replay opened. Export it again from there." : Ir(rr) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = Sr()) || void 0 === Wr ? void 0 : Wr.fileName) && void 0 !== rr ? rr : null
          },
          playbackSpeed: () => {
            var rr, Wr, or;
            return null !== (rr = null === (Wr = Sr()) || void 0 === Wr || null === (or = Wr.view) || void 0 === or ? void 0 : or.speed) && void 0 !== rr ? rr : 1
          },
          setPlaybackSpeed: rr => {
            var Wr;
            null === (Wr = Sr()) || void 0 === Wr || Wr.setSpeed(rr)
          },
          play: () => {
            var rr;
            Nr = !1, Br = Xr(), null === (rr = Sr()) || void 0 === rr || rr.play()
          },
          pause: () => {
            var rr;
            null === (rr = Sr()) || void 0 === rr || rr.pause()
          },
          seekToTick: rr => {
            var Wr;
            null === (Wr = Sr()) || void 0 === Wr || Wr.seek(rr, !0)
          },
          seekSettled: () => new Promise((rr => {
            const Wr = setInterval((() => {
              const or = Sr();
              null === or ? (clearInterval(Wr), rr()) : or.held.includes("seek") || (clearInterval(Wr), setTimeout(rr, er))
            }), tr)
          })),
          isPlaying: () => {
            var rr, Wr, or;
            return null !== Br && null !== Sr() && (!!Ur() || !Nr && (null !== (rr = null === (Wr = Sr()) || void 0 === Wr || null === (or = Wr.view) || void 0 === or ? void 0 : or.yn) && void 0 !== rr ? rr : 0) < Er && Xr() - Br < Gr)
          },
          watchPlayback: Wr => {
            const or = rr.watchViewer((() => {
                Nr ||= null !== Br && Ur(), Wr()
              })),
              mr = setTimeout(Wr, Gr + 1);
            return () => {
              clearTimeout(mr), or()
            }
          },
          playbackFailure: () => {
            var rr, Wr;
            const or = Sr();
            return null === or ? "The replay closed before the video finished." : (null !== (rr = null === (Wr = or.view) || void 0 === Wr ? void 0 : Wr.yn) && void 0 !== rr ? rr : 0) >= Er ? null : Nr ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => gr,
          closeViewer: () => {
            rr.requestViewer("close")
          },
          reopenViewer: () => {
            rr.requestViewer("open")
          },
          holdInput: br.f
        }
      }(rr)))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);