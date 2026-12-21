export const id = 96;
export const ids = [88, 96, 134];
export const modules = {
  39074: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk,
      l: () => ck,
      n: () => yk,
      r: () => Tk
    });
    var rk = jk(117),
      Yk = jk(2385);
    const Qk = ".bloxdreplay",
      wk = "application/octet-stream";

    function Tk() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Qk}`
    }

    function ck() {
      return !(0, rk.isMobileApp)()
    }

    function yk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk();
      return (0, Yk.c)(new Blob([kk], {
        type: wk
      }), Rk), Rk
    }
  },
  42567: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      e: () => Ck
    });
    var rk = jk(776),
      Yk = jk(39),
      Qk = jk(12916);
    const wk = "replayFileKeptForReload",
      Tk = "replayFileKeptForReloadAt",
      ck = "replayFileKeptForReloadTab",
      yk = 3e5,
      Uk = 5e3;
    async function Ak(kk, Rk) {
      const jk = Date.now(),
        Qk = {
          at: jk,
          bytes: kk,
          source: Rk
        },
        yk = await Promise.race([(async () => await Yk.g.setItem(Tk, jk) && Yk.g.setItem(wk, Qk))(), (0, rk.F)(Uk).then((() => !1))]);
      yk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ak = {
        at: jk,
        DA: yk
      };
      Yk.m.setItem(ck, Ak)
    }
    async function Ck() {
      var kk;
      const Rk = Yk.m.getItem(ck);
      null !== Rk && Yk.m.removeItem(ck);
      const jk = Date.now(),
        rk = await Yk.g.getItem(Tk),
        Uk = null !== Rk && jk - Rk.at <= yk,
        Ak = null !== Rk && rk === Rk.at;
      let Ck = null;
      if (null !== rk && (Ak || ("number" !== typeof rk || jk - rk > yk)) && (Ck = Uk && Ak && Rk.DA ? await Yk.g.getItem(wk) : null, await Promise.all([Yk.g.removeItem(Tk), Yk.g.removeItem(wk)])), !Uk) return null;
      if ((null === (kk = Ck) || void 0 === kk ? void 0 : kk.at) !== Rk.at) throw new Error(Qk.b.replayNotKept.text);
      return {
        bytes: Ck.bytes,
        source: Ck.source
      }
    }
  },
  42563: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      e: () => Qk,
      i: () => Yk
    });
    const rk = [9];

    function Yk(kk) {
      return rk.includes(kk)
    }

    function Qk(kk) {
      return null !== kk && kk >= 3 && kk < rk[0]
    }
  },
  12916: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => yk,
      f: () => Uk,
      i: () => ck
    });
    var rk = jk(29);
    const Yk = 1500,
      Qk = 1e3,
      wk = {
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
      Tk = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function ck(kk) {
      return kk instanceof Error && Tk.has(kk.message) ? kk.message : void 0
    }

    function yk(kk) {
      rk.l.EA("hideBottomMessage", kk.text)
    }

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.timeoutMs) && void 0 !== Rk ? Rk : "Error" === kk.type ? Yk : Qk;
      rk.l.EA("showBottomMessage", {
        message: kk.text,
        timeoutLength: jk,
        type: kk.type
      })
    }
  },
  7872: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      Howl: () => Yk.Howl,
      Howler: () => Yk.Howler,
      howlerOutput: () => ck,
      howlerResumed: () => qk,
      musicOutput: () => dk,
      readyAudioContext: () => Kk,
      resumeHowler: () => Sk,
      whenAudioOutput: () => Dk
    });
    var rk, Yk = jk(7877),
      Qk = jk(2177),
      wk = jk(7252);
    const Tk = Yk.Howler,
      ck = Tk;

    function yk() {
      var kk, Rk;
      if (Tk.ctx || !Tk.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.m)()) return;
      const jk = navigator.audioSession;
      let rk;
      "auto" === (null === jk || void 0 === jk ? void 0 : jk.type) && (jk.type = "ambient");
      try {
        rk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Yk = rk.createGain();
      Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
    }
    Tk._mobileUnloaded = !0;
    const Uk = Tk.volume.bind(Yk.Howler);
    Tk.volume = function() {
      return yk(), Uk(...arguments)
    };
    const Ak = Tk.mute.bind(Yk.Howler);
    Tk.mute = kk => (yk(), Ak(kk));
    const Ck = Yk.Howl.prototype,
      Ek = Ck.init;
    Ck.init = function(kk) {
      return yk(), Ek.call(this, kk)
    };
    let Gk = [];
    const Lk = Tk._setup;

    function Dk(kk) {
      Tk.ctx && Tk.masterGain ? kk() : Gk.push(kk)
    }

    function bk() {
      for (; Tk._html5AudioPool.length < Tk.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, Tk._releaseHtml5Audio(kk)
      }
      for (const Rk of Tk._howls)
        if (!Rk._webAudio)
          for (const jk of Rk._getSoundIds()) {
            var kk;
            const rk = null === (kk = Rk._soundById(jk)) || void 0 === kk ? void 0 : kk._node;
            rk && !rk._unlocked && (rk._unlocked = !0, rk.load())
          }
    }
    Tk._setup = function() {
      if (null === Lk || void 0 === Lk || Lk.call(this), Tk.ctx && Tk.masterGain && Gk.length > 0) {
        const Rk = Gk;
        Gk = [];
        for (const jk of Rk) try {
          jk()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, wk.m)() && (Tk._unlockAudio = () => {
      const kk = Tk.ctx;
      if (Tk._audioUnlocked || !kk) return;
      Tk.autoUnlock = !1;
      const Rk = kk.createBuffer(1, 1, 22050);
      Tk._scratchBuffer = Rk;
      const jk = new AbortController;
      let rk = "afterPaint";
      const Yk = () => {
          var rk;
          if (Tk._audioUnlocked) return;
          null === (rk = Tk._autoResume) || void 0 === rk || rk.call(Tk);
          const Yk = kk.createBufferSource();
          Yk.buffer = Rk, Yk.connect(kk.destination), Yk.start(0), kk.resume().catch((() => {})), Yk.onended = () => {
            Yk.disconnect(0), Tk._audioUnlocked = !0, jk.abort();
            for (const kk of Tk._howls) kk._emit("unlock")
          }
        },
        ck = () => {
          bk(), Yk()
        },
        yk = Rk => {
          if (bk(), "inTap" === rk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Yk()
          } else "afterPaint" === rk && (rk = "queued", (0, Qk.e)(Rk.timeStamp, (() => {
            rk = "inTap", Yk()
          })))
        };
      for (const Qk of ["touchstart", "touchend"]) document.addEventListener(Qk, ck, {
        capture: !0,
        signal: jk.signal
      });
      for (const Qk of wk.c) document.addEventListener(Qk, yk, {
        capture: !0,
        signal: jk.signal
      })
    });
    let Bk = 0;
    const Ik = null === (rk = Tk._autoSuspend) || void 0 === rk ? void 0 : rk.bind(Yk.Howler);

    function dk() {
      Kk();
      const {
        ctx: kk,
        masterGain: Rk
      } = Tk;
      return kk && Rk ? {
        ctx: kk,
        destination: Rk,
        holdAwake: kk => {
          var Rk, jk;
          (Bk += kk ? 1 : -1, kk) ? null === (Rk = Tk._autoResume) || void 0 === Rk || Rk.call(Tk): null === (jk = Tk._autoSuspend) || void 0 === jk || jk.call(Tk)
        },
        sleep: () => {
          var Rk;
          if (Bk > 0 || "suspending" === Tk.state || "running" !== kk.state) return;
          lk(), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk);
          const jk = Tk._suspendTimer;
          if (null === jk || void 0 === jk) return;
          clearTimeout(jk), Tk._suspendTimer = null, Tk.state = "suspending";
          const rk = () => {
            var kk, Rk;
            (Tk.state = "suspended", Tk._resumeAfterSuspend) && (delete Tk._resumeAfterSuspend, null === (kk = Tk._autoResume) || void 0 === kk || kk.call(Tk), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk))
          };
          kk.suspend().then(rk, rk)
        },
        wake: Sk
      } : null
    }

    function lk() {
      Tk._suspendTimer && (clearTimeout(Tk._suspendTimer), Tk._suspendTimer = null)
    }

    function Sk() {
      const kk = Tk.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === Tk.state) return Tk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        lk(), kk.resume().then(nk, (() => {}))
      }
    }

    function qk() {
      "suspending" !== Tk.state ? nk() : Tk._resumeAfterSuspend = !0
    }

    function nk() {
      var kk;
      Tk.state = "running";
      for (const Rk of Tk._howls) Rk._emit("resume");
      null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
    }

    function Kk() {
      var kk;
      (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
    }
    Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  },
  55194: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      g: () => Yk
    });
    const rk = ["recording", "freecam", "keyframe"];

    function Yk() {
      const kk = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(kk[1]) << 32n | BigInt(kk[0])
    }
  },
  66011: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      HOLD_TIMEOUT_MS: () => yk,
      ReplayViewer: () => Ak
    });
    var rk = jk(12916),
      Yk = jk(42567),
      Qk = jk(42563),
      wk = jk(7264),
      Tk = jk(7800),
      ck = jk(55194);
    const yk = 1e4,
      Uk = new Set(["ZC"]);
    class Ak {
      constructor(kk) {
        var Rk;
        this.deps = kk, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Rk = kk.now) && void 0 !== Rk ? Rk : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Tk.kd.None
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
        return this.cropping ? rk.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(kk, Rk) {
        var jk, Qk, wk, ck;
        const {
          client: yk
        } = this.deps;
        if (!this.playback) {
          if (!yk.setPlayback(!0)) throw new Error(rk.b.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Uk = this.epoch;
        let Ak;
        try {
          var Ck;
          Ak = await yk.open(kk, (() => (0, Yk.c)(kk, Rk)), null !== (Ck = Rk.followEntityId) && void 0 !== Ck ? Ck : null)
        } finally {
          this.loadingOpens--
        }
        if (Uk !== this.epoch && "reloading" !== Ak) throw new Error(rk.b.coreStopped.text);
        if ("opening" !== Ak) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const kk = function(kk) {
            switch (kk) {
              case "reloading":
                return null;
              case "stopped":
              case Tk.ad.ModuleTrap:
                return rk.b.coreStopped;
              case Tk.ad.ModuleLoad:
                return rk.b.viewerLoadFailed;
              case Tk.ad.TooLarge:
                return rk.b.cantOpen
            }
          }(Ak);
          if (null === kk) return;
          throw new Error(kk.text)
        }
        return this.rejectSave(new Error(rk.b.saveClosed.text)), this.fileName = null !== (jk = null !== (Qk = Rk.fileName) && void 0 !== Qk ? Qk : null === (wk = Rk.fileHandle) || void 0 === wk ? void 0 : wk.name) && void 0 !== jk ? jk : null, this.fileHandle = null !== (ck = Rk.fileHandle) && void 0 !== ck ? ck : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((kk, Rk) => {
          this.pendingOpen = {
            resolve: kk,
            reject: Rk
          }
        }))
      }
      play() {
        this.holds.has("ZC") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("ZC")
      }
      seek(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this.lastView;
        null !== jk && (Rk || kk < jk.vA) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(kk, Rk)
      }
      setSpeed(kk) {
        this.deps.client.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.client.setCameraMode(kk)
      }
      cycleCameraMode() {
        const kk = this.lastView;
        null !== kk && kk.state !== Tk.kd.None && this.setCameraMode(ck.e[(ck.e.indexOf(kk.cameraMode) + 1) % ck.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(kk) {
        this.edited(this.deps.client.setKeyframe(kk))
      }
      moveKeyframe(kk, Rk) {
        this.edited(this.deps.client.moveKeyframe(kk, Rk))
      }
      deleteKeyframes(kk, Rk) {
        this.edited(this.deps.client.deleteKeyframes(kk, Rk))
      }
      setMark(kk) {
        this.edited(this.deps.client.setMark(kk))
      }
      crop(kk, Rk) {
        return !(Rk <= kk) && (null !== this.pendingSave ? (this.deps.notify(rk.b.saveBusy), !1) : !!this.deps.client.crop(kk, Rk) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(rk.b.saveBusy.text)) : new Promise(((kk, Rk) => {
          const jk = {
            resolve: kk,
            reject: Rk
          };
          this.pendingSave = jk, this.editsAtSave = this.edits, this.deps.client.save((0, ck.g)()).then((kk => {
            this.pendingSave === jk && this.saveStarted(kk)
          }), (kk => {
            this.pendingSave === jk && this.rejectSave(kk instanceof Error ? kk : new Error(String(kk)))
          }))
        }))
      }
      saveStarted(kk) {
        switch (kk) {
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
      markSaved(kk, Rk) {
        var jk, rk;
        this.fileHandle = kk, this.fileName = null !== (jk = null !== (rk = null === kk || void 0 === kk ? void 0 : kk.name) && void 0 !== rk ? rk : Rk) && void 0 !== jk ? jk : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(rk.b.coreStopped.text)), this.rejectSave(new Error(rk.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var kk, Rk, jk;
        const rk = this.deps.client.view(),
          Yk = rk !== this.lastView;
        this.lastView = rk, this.opening && null !== rk && rk.state !== Tk.kd.None && rk.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, wk.d)()), this.cropAsked ? (this.cropAsked = !1, null !== rk && rk.state === Tk.kd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== rk && rk.state !== Tk.kd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Qk = 0 === this.settleFrames && 0 === (null !== (kk = null === (Rk = (jk = this.deps).meshPending) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Qk && this.release("opening"), this.holds.has("seek") && Qk && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Qk && this.release("crop");
        const ck = this.now();
        for (const [wk, Tk] of this.holds) !Uk.has(wk) && ck - Tk >= yk && this.release(wk);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Yk && this.deps.onChange()
      }
      cropped() {
        (0, wk.d)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(kk) {
        switch (kk.reason) {
          case Tk.ad.TooLarge:
            break;
          case Tk.ad.Open:
          case Tk.ad.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Rk = (0, Qk.e)(kk.version) ? rk.b.replayTooOld : rk.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Rk), this.settleOpen(new Error(Rk.text));
            break
          }
          case Tk.ad.Crop:
            if (kk.code === Tk.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(rk.b.cropFailed);
            break;
          case Tk.ad.ModuleTrap:
          case Tk.ad.ModuleLoad:
          case Tk.ad.Port:
            this.moduleEnded(kk.reason === Tk.ad.ModuleTrap ? rk.b.coreStopped : rk.b.cantOpen);
            break;
          case Tk.ad.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${kk.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(kk) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(kk), this.settleOpen(new Error(kk.text))
      }
      saveDone(kk) {
        const Rk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Rk || void 0 === Rk || Rk.resolve(kk)
      }
      saveFailed(kk) {
        this.rejectSave(new Error(kk ? rk.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(kk) {
        kk && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(rk.b.cropBusy.text)) : this.deps.notify(rk.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(kk) {
        const Rk = this.pendingOpen;
        this.pendingOpen = null, null === kk ? null === Rk || void 0 === Rk || Rk.resolve() : null === Rk || void 0 === Rk || Rk.reject(kk)
      }
      rejectSave(kk) {
        const Rk = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Rk || void 0 === Rk || Rk.reject(kk)
      }
      hold(kk) {
        const Rk = 0 === this.holds.size;
        this.holds.set(kk, this.now()), Rk && this.deps.setHoldDraws(!0)
      }
      release(kk) {
        this.holds.delete(kk) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66005: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      MESH_TAIL_MS: () => ik,
      PLAY_START_TIMEOUT_MS: () => vk,
      startWasmReplayVideoExport: () => sk
    });
    var rk = jk(2385),
      Yk = jk(1828),
      Qk = jk(76),
      wk = jk(1383),
      Tk = jk.n(wk),
      ck = jk(1970),
      yk = jk(1642),
      Uk = jk(117);
    const Ak = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Ck = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Ek(kk) {
      return "webm" === kk ? Ak : Ck
    }

    function Gk(kk) {
      for (const Rk of kk)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Rk)) return Rk;
      return null
    }

    function Lk(kk) {
      return null !== Gk(Ek(kk))
    }
    var Dk = jk(1606),
      bk = jk(1413);
    const Bk = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Ik() {
      return Lk("webm") ? "webm" : Lk("mp4") ? "mp4" : "webm"
    }

    function dk(kk) {
      let {
        cards: Rk
      } = kk;
      return (0, bk.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: Rk.map((kk => (0, bk.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, bk.jsx)(Dk.b, {
            level: 2,
            className: Tk()("ReplayVideoExportOptionCard", {
              Selected: kk.selected,
              Disabled: kk.disabled
            }),
            onClick: () => {
              kk.disabled || kk.onSelect()
            },
            children: (0, bk.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, bk.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: kk.label
              }), (0, bk.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: kk.description
              })]
            })
          }), kk.disabled && kk.disabledReason && (0, bk.jsx)(Dk.b, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: kk.disabledReason
          })]
        }, kk.id)))
      })
    }
    const lk = (0, Qk.memo)((function(kk) {
      let {
        hasPlaybackMark: Rk,
        canIncludeUi: jk,
        includeUiDisabledReason: rk,
        selectionRef: Yk,
        closePopup: wk
      } = kk;
      const Tk = Lk("webm") || Lk("mp4"),
        [Ak, Ck] = (0, Qk.useState)(Ik),
        [Ek, Gk] = (0, Qk.useState)(jk),
        Dk = Tk && Lk(Ak);
      if (!Tk) {
        const kk = (0, Uk.isMobile)() ? "screen recording" : "OBS";
        return (0, bk.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, bk.jsx)(yk.c, {
            children: "Can't export video"
          }), (0, bk.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${kk}.`
          }), (0, bk.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, bk.jsx)(ck.T, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Yk.options = null, wk()
              },
              children: "Close"
            })
          })]
        })
      }
      const lk = Rk ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Sk = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Ek,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Gk(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Ek,
          disabled: !jk,
          disabledReason: rk,
          onSelect: () => {
            Gk(!0)
          }
        }],
        qk = Bk.map((kk => {
          const Rk = Lk(kk.id);
          return {
            id: kk.id,
            label: kk.label,
            description: kk.description,
            selected: Ak === kk.id,
            disabled: !Rk,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Ck(kk.id)
            }
          }
        }));
      return (0, bk.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, bk.jsx)(yk.c, {
          children: "Export video?"
        }), (0, bk.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: lk
        }), (0, bk.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, bk.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, bk.jsx)(dk, {
            cards: Sk
          })]
        }), (0, bk.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, bk.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, bk.jsx)(dk, {
            cards: qk
          })]
        }), (0, bk.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, bk.jsx)(ck.j, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Dk,
            onClick: () => {
              Yk.options = {
                format: Ak,
                includeUi: jk && Ek
              }, wk()
            },
            children: "Export"
          }), (0, bk.jsx)(ck.T, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Yk.options = null, wk()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Sk = jk(39074),
      qk = jk(12916),
      nk = jk(7872),
      Kk = jk(7270),
      ak = jk(7264);
    let pk = null;

    function zk() {
      return function() {
        const kk = (0, ak.b)();
        for (const {
            group: Rk,
            dataAttr: jk
          }
          of Kk.e)
          if (jk && kk[Rk]) return !0;
        return !1
      }() ? function() {
        var kk;
        return "function" === typeof(null === (kk = navigator.mediaDevices) || void 0 === kk ? void 0 : kk.getDisplayMedia)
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
    async function Fk(kk, Rk, jk) {
      return kk ? async function() {
        const kk = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const Rk of kk.getAudioTracks()) Rk.stop(), kk.removeTrack(Rk);
        return kk
      }(): Rk().captureStream(Math.max(1, Math.round(jk)))
    }
    var Hk = jk(44017);
    let Zk = !1;

    function tk(kk) {
      kk.holdInput(!1), (0, Hk.e)(!1)
    }
    async function Xk(kk) {
      var Rk, jk;
      if ((0, Hk.c)() || Zk) return;
      const Qk = kk();
      if (!Qk) return;
      if (!(0, Sk.l)()) return void Yk.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: qk.b.appCantSave.text,
        confirmText: "OK"
      });
      Zk = !0;
      let wk = null;
      const Tk = Qk.playbackMarkInTick,
        {
          canIncludeUi: ck,
          includeUiDisabledReason: yk
        } = zk();
      try {
        wk = await async function(kk) {
          let {
            hasPlaybackMark: Rk,
            canIncludeUi: jk,
            includeUiDisabledReason: rk
          } = kk;
          const Qk = {
              options: null
            },
            wk = Yk.NotificationProvider.showCustomPopup({
              body: kk => (0, bk.jsx)(lk, {
                hasPlaybackMark: Rk,
                canIncludeUi: jk,
                includeUiDisabledReason: rk,
                selectionRef: Qk,
                closePopup: kk
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await wk.getResult() ? null : Qk.options
        }({
          hasPlaybackMark: null !== Tk,
          canIncludeUi: ck,
          includeUiDisabledReason: yk
        })
      } finally {
        Zk = !1
      }
      if (!wk) return;
      const Uk = null !== (Rk = null === (jk = Qk.startFailure) || void 0 === jk ? void 0 : jk.call(Qk)) && void 0 !== Rk ? Rk : null;
      if (null !== Uk) return void Yk.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Uk
      });
      if (! function(kk) {
          return !(0, Hk.c)() && ((0, Hk.e)(!0), kk.holdInput(!0), !0)
        }(Qk)) return;
      let Ak = null;
      try {
        Ak = await Fk(wk.includeUi, (() => Qk.canvas()), Qk.bC)
      } catch (ak) {
        return console.error("Failed to create video stream for export", ak), tk(Qk), void Yk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ak instanceof Error ? ak.message : "Could not start capture."
        })
      }
      let Ck = null;
      const Lk = [];
      let Dk = null,
        Bk = null;
      try {
        var Ik, dk, Kk;
        Ck = Qk.playbackSpeed(), Qk.closeViewer(), Qk.setPlaybackSpeed(1), Qk.pause(), Qk.seekToTick(null !== Tk && void 0 !== Tk ? Tk : 0);
        const kk = await async function() {
          const kk = nk.Howler.masterGain;
          if (!nk.Howler.ctx || !kk) return null;
          await nk.Howler.ctx.resume();
          const Rk = nk.Howler.ctx.createMediaStreamDestination();
          kk.connect(Rk), pk = Rk;
          const [jk] = Rk.stream.getAudioTracks();
          return null !== jk && void 0 !== jk ? jk : null
        }();
        Bk = new MediaStream;
        for (const rk of Ak.getVideoTracks()) Bk.addTrack(rk);
        kk && Bk.addTrack(kk);
        const Rk = function(kk) {
          const Rk = Gk(Ek(kk));
          if (!Rk) throw new Error(`No MediaRecorder mime type available for ${kk}`);
          return Rk
        }(wk.format);
        Dk = new MediaRecorder(Bk, {
          mimeType: Rk,
          videoBitsPerSecond: 8e6
        }), Dk.ondataavailable = kk => {
          kk.data.size > 0 && Lk.push(kk.data)
        };
        const jk = new Promise((kk => {
          Dk.onstop = () => {
            kk()
          }
        }));
        await (null === (Ik = Qk.seekSettled) || void 0 === Ik ? void 0 : Ik.call(Qk));
        const [ck] = Ak.getVideoTracks();
        Dk.start(250), Qk.play();
        const yk = await
        function(kk, Rk, jk) {
          return new Promise((rk => {
            let Yk = !1;
            const Qk = kk => {
                Yk || (Yk = !0, Tk(), Rk.removeEventListener("ended", wk), rk(kk))
              },
              wk = () => {
                Qk("captureLost")
              },
              Tk = kk.watchPlayback((() => {
                kk.isPlaying() || Qk("completed")
              }));
            Rk.addEventListener("ended", wk), jk.onerror = () => {
              Qk("recorderError")
            }, "ended" !== Rk.readyState ? kk.isPlaying() || Qk("completed") : Qk("captureLost")
          }))
        }(Qk, ck, Dk);
        if (Qk.pause(), "inactive" !== Dk.state && Dk.stop(), await jk, "captureLost" === yk) return void Yk.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === yk) return void Yk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Uk = null !== (dk = null === (Kk = Qk.playbackFailure) || void 0 === Kk ? void 0 : Kk.call(Qk)) && void 0 !== dk ? dk : null;
        if (null !== Uk) return void Yk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Uk} Nothing was saved.`
        });
        const bk = new Blob(Lk, {
          type: Rk
        });
        bk.size > 0 ? (0, rk.c)(bk, function(kk, Rk) {
          const jk = function(kk) {
            return "mp4" === kk ? "mp4" : "webm"
          }(Rk);
          if (kk) return `${kk.replace(/\.bloxdreplay$/i,"")}.${jk}`;
          return `bloxd-replay-${Date.now()}.${jk}`
        }(Qk.fileName(), wk.format)) : Yk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (ak) {
        console.error("Replay video export failed", ak), Yk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: ak instanceof Error ? ak.message : "Something went wrong while exporting."
        })
      } finally {
        if (Dk && "inactive" !== Dk.state) try {
          Dk.stop()
        } catch (ak) {
          console.error("Failed to stop MediaRecorder", ak)
        }! function() {
          const kk = nk.Howler.masterGain;
          if (pk && kk) {
            try {
              kk.disconnect(pk)
            } catch (ak) {
              console.error("Failed to disconnect Howler export tee", ak)
            }
            pk = null
          } else pk = null
        }();
        for (const kk of Ak.getTracks()) kk.stop();
        if (Bk)
          for (const kk of Bk.getTracks()) kk.stop();
        null !== Ck && Qk.setPlaybackSpeed(Ck), Qk.pause(), tk(Qk), Qk.reopenViewer()
      }
    }
    var xk = jk(66011),
      Jk = jk(7800),
      Nk = jk(4292);
    const vk = xk.HOLD_TIMEOUT_MS + 5e3,
      fk = 50,
      ik = 200;

    function Vk(kk) {
      var Rk;
      return (null === (Rk = kk.view) || void 0 === Rk ? void 0 : Rk.state) === Jk.kd.Cropping || kk.held.includes("crop")
    }

    function sk(kk) {
      return Xk((() => function(kk) {
        var Rk, jk, rk, Yk, Qk, wk;
        const Tk = kk.viewer(),
          ck = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.view) && void 0 !== Rk ? Rk : null,
          yk = kk.canvas();
        if (!Tk || !ck || ck.state === Jk.kd.None || 0 === ck.totalTicks || !yk || Vk(Tk)) return null;
        const Uk = null !== (jk = kk.now) && void 0 !== jk ? jk : () => performance.now(),
          Ak = Tk.id,
          Ck = () => {
            const Rk = kk.viewer();
            return Rk === Tk && Rk.id === Ak && Rk.isOpen ? Rk : null
          },
          Ek = Math.min(null !== (rk = null === (Yk = ck.mark) || void 0 === Yk ? void 0 : Yk.outTick) && void 0 !== rk ? rk : 1 / 0, ck.totalTicks - 1);
        let Gk = null,
          Lk = !1;
        const Dk = () => {
          var kk, Rk;
          return (null === (kk = Ck()) || void 0 === kk || null === (Rk = kk.view) || void 0 === Rk ? void 0 : Rk.state) === Jk.kd.Playing
        };
        return {
          bC: Jk.yd,
          playbackMarkInTick: null !== (Qk = null === (wk = ck.mark) || void 0 === wk ? void 0 : wk.inTick) && void 0 !== Qk ? Qk : null,
          startFailure: () => {
            const kk = Ck();
            return null === kk ? "Another replay opened. Export it again from there." : Vk(kk) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = Ck()) || void 0 === Rk ? void 0 : Rk.fileName) && void 0 !== kk ? kk : null
          },
          playbackSpeed: () => {
            var kk, Rk, jk;
            return null !== (kk = null === (Rk = Ck()) || void 0 === Rk || null === (jk = Rk.view) || void 0 === jk ? void 0 : jk.speed) && void 0 !== kk ? kk : 1
          },
          setPlaybackSpeed: kk => {
            var Rk;
            null === (Rk = Ck()) || void 0 === Rk || Rk.setSpeed(kk)
          },
          play: () => {
            var kk;
            Lk = !1, Gk = Uk(), null === (kk = Ck()) || void 0 === kk || kk.play()
          },
          pause: () => {
            var kk;
            null === (kk = Ck()) || void 0 === kk || kk.pause()
          },
          seekToTick: kk => {
            var Rk;
            null === (Rk = Ck()) || void 0 === Rk || Rk.seek(kk, !0)
          },
          seekSettled: () => new Promise((kk => {
            const Rk = setInterval((() => {
              const jk = Ck();
              null === jk ? (clearInterval(Rk), kk()) : jk.held.includes("seek") || (clearInterval(Rk), setTimeout(kk, ik))
            }), fk)
          })),
          isPlaying: () => {
            var kk, Rk, jk;
            return null !== Gk && null !== Ck() && (!!Dk() || !Lk && (null !== (kk = null === (Rk = Ck()) || void 0 === Rk || null === (jk = Rk.view) || void 0 === jk ? void 0 : jk.vA) && void 0 !== kk ? kk : 0) < Ek && Uk() - Gk < vk)
          },
          watchPlayback: Rk => {
            const jk = kk.watchViewer((() => {
                Lk ||= null !== Gk && Dk(), Rk()
              })),
              rk = setTimeout(Rk, vk + 1);
            return () => {
              clearTimeout(rk), jk()
            }
          },
          playbackFailure: () => {
            var kk, Rk;
            const jk = Ck();
            return null === jk ? "The replay closed before the video finished." : (null !== (kk = null === (Rk = jk.view) || void 0 === Rk ? void 0 : Rk.vA) && void 0 !== kk ? kk : 0) >= Ek ? null : Lk ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => yk,
          closeViewer: () => {
            kk.requestViewer("close")
          },
          reopenViewer: () => {
            kk.requestViewer("open")
          },
          holdInput: Nk.e
        }
      }(kk)))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);