export const id = 91;
export const ids = [83, 91, 127];
export const modules = {
  37352: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => nf,
      h: () => af,
      l: () => df,
      p: () => Ef
    });
    var bf = If(99),
      ef = If(2164);
    const Lf = ".bloxdreplay",
      nf = "application/octet-stream";

    function Ef() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Lf}`
    }

    function af() {
      return !(0, bf.isMobileApp)()
    }

    function df(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ef();
      return (0, ef.c)(new Blob([ff], {
        type: nf
      }), tf), tf
    }
  },
  40778: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df,
      g: () => zf
    });
    var bf = If(730),
      ef = If(36),
      Lf = If(11505);
    const nf = "replayFileKeptForReload",
      Ef = "replayFileKeptForReloadAt",
      af = "replayFileKeptForReloadTab",
      df = 3e5,
      sf = 5e3;
    async function Df(ff, tf) {
      const If = Date.now(),
        Lf = {
          at: If,
          bytes: ff,
          source: tf
        },
        df = await Promise.race([(async () => await ef.h.setItem(Ef, If) && ef.h.setItem(nf, Lf))(), (0, bf.J)(sf).then((() => !1))]);
      df || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Df = {
        at: If,
        ls: df
      };
      ef.m.setItem(af, Df)
    }
    async function zf() {
      var ff;
      const tf = ef.m.getItem(af);
      null !== tf && ef.m.removeItem(af);
      const If = Date.now(),
        bf = await ef.h.getItem(Ef),
        sf = null !== tf && If - tf.at <= df,
        Df = null !== tf && bf === tf.at;
      let zf = null;
      if (null !== bf && (Df || ("number" !== typeof bf || If - bf > df)) && (zf = sf && Df && tf.ls ? await ef.h.getItem(nf) : null, await Promise.all([ef.h.removeItem(Ef), ef.h.removeItem(nf)])), !sf) return null;
      if ((null === (ff = zf) || void 0 === ff ? void 0 : ff.at) !== tf.at) throw new Error(Lf.c.replayNotKept.text);
      return {
        bytes: zf.bytes,
        source: zf.source
      }
    }
  },
  40776: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      h: () => Lf,
      k: () => ef
    });
    const bf = [9];

    function ef(ff) {
      return bf.includes(ff)
    }

    function Lf(ff) {
      return null !== ff && ff >= 3 && ff < bf[0]
    }
  },
  11505: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => df,
      j: () => sf,
      m: () => af
    });
    var bf = If(28);
    const ef = 1500,
      Lf = 1e3,
      nf = {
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
      Ef = new Set(Object.values(nf).filter((ff => "Error" === ff.type)).map((ff => ff.text)));

    function af(ff) {
      return ff instanceof Error && Ef.has(ff.message) ? ff.message : void 0
    }

    function df(ff) {
      bf.f.Os("hideBottomMessage", ff.text)
    }

    function sf(ff) {
      var tf;
      const If = null !== (tf = ff.timeoutMs) && void 0 !== tf ? tf : "Error" === ff.type ? ef : Lf;
      bf.f.Os("showBottomMessage", {
        message: ff.text,
        timeoutLength: If,
        type: ff.type
      })
    }
  },
  7033: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      Howl: () => ef.Howl,
      Howler: () => ef.Howler,
      howlerOutput: () => af,
      howlerResumed: () => kf,
      musicOutput: () => rf,
      readyAudioContext: () => lf,
      resumeHowler: () => Of,
      whenAudioOutput: () => Cf
    });
    var bf, ef = If(7042),
      Lf = If(5750),
      nf = If(6453);
    const Ef = ef.Howler,
      af = Ef;

    function df() {
      var ff, tf;
      if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
      const If = navigator.audioSession;
      let bf;
      "auto" === (null === If || void 0 === If ? void 0 : If.type) && (If.type = "ambient");
      try {
        bf = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ef = bf.createGain();
      ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
    }
    Ef._mobileUnloaded = !0;
    const sf = Ef.volume.bind(ef.Howler);
    Ef.volume = function() {
      return df(), sf(...arguments)
    };
    const Df = Ef.mute.bind(ef.Howler);
    Ef.mute = ff => (df(), Df(ff));
    const zf = ef.Howl.prototype,
      uf = zf.init;
    zf.init = function(ff) {
      return df(), uf.call(this, ff)
    };
    let Xf = [];
    const of = Ef._setup;

    function Cf(ff) {
      Ef.ctx && Ef.masterGain ? ff() : Xf.push(ff)
    }

    function wf() {
      for (; Ef._html5AudioPool.length < Ef.html5PoolSize;) {
        const ff = new Audio;
        ff._unlocked = !0, Ef._releaseHtml5Audio(ff)
      }
      for (const tf of Ef._howls)
        if (!tf._webAudio)
          for (const If of tf._getSoundIds()) {
            var ff;
            const bf = null === (ff = tf._soundById(If)) || void 0 === ff ? void 0 : ff._node;
            bf && !bf._unlocked && (bf._unlocked = !0, bf.load())
          }
    }
    Ef._setup = function() {
      if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
        const tf = Xf;
        Xf = [];
        for (const If of tf) try {
          If()
        } catch (ff) {
          console.error("Audio output waiter failed", ff)
        }
      }
    }, (0, nf.n)() && (Ef._unlockAudio = () => {
      const ff = Ef.ctx;
      if (Ef._audioUnlocked || !ff) return;
      Ef.autoUnlock = !1;
      const tf = ff.createBuffer(1, 1, 22050);
      Ef._scratchBuffer = tf;
      const If = new AbortController;
      let bf = "afterPaint";
      const ef = () => {
          var bf;
          if (Ef._audioUnlocked) return;
          null === (bf = Ef._autoResume) || void 0 === bf || bf.call(Ef);
          const ef = ff.createBufferSource();
          ef.buffer = tf, ef.connect(ff.destination), ef.start(0), ff.resume().catch((() => {})), ef.onended = () => {
            ef.disconnect(0), Ef._audioUnlocked = !0, If.abort();
            for (const ff of Ef._howls) ff._emit("unlock")
          }
        },
        af = () => {
          wf(), ef()
        },
        df = tf => {
          if (wf(), "inTap" === bf) {
            if ("running" === ff.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ef()
          } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
            bf = "inTap", ef()
          })))
        };
      for (const Lf of ["touchstart", "touchend"]) document.addEventListener(Lf, af, {
        capture: !0,
        signal: If.signal
      });
      for (const Lf of nf.e) document.addEventListener(Lf, df, {
        capture: !0,
        signal: If.signal
      })
    });
    let Uf = 0;
    const Jf = null === (bf = Ef._autoSuspend) || void 0 === bf ? void 0 : bf.bind(ef.Howler);

    function rf() {
      lf();
      const {
        ctx: ff,
        masterGain: tf
      } = Ef;
      return ff && tf ? {
        ctx: ff,
        destination: tf,
        holdAwake: ff => {
          var tf, If;
          (Uf += ff ? 1 : -1, ff) ? null === (tf = Ef._autoResume) || void 0 === tf || tf.call(Ef): null === (If = Ef._autoSuspend) || void 0 === If || If.call(Ef)
        },
        sleep: () => {
          var tf;
          if (Uf > 0 || "suspending" === Ef.state || "running" !== ff.state) return;
          Tf(), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef);
          const If = Ef._suspendTimer;
          if (null === If || void 0 === If) return;
          clearTimeout(If), Ef._suspendTimer = null, Ef.state = "suspending";
          const bf = () => {
            var ff, tf;
            (Ef.state = "suspended", Ef._resumeAfterSuspend) && (delete Ef._resumeAfterSuspend, null === (ff = Ef._autoResume) || void 0 === ff || ff.call(Ef), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef))
          };
          ff.suspend().then(bf, bf)
        },
        wake: Of
      } : null
    }

    function Tf() {
      Ef._suspendTimer && (clearTimeout(Ef._suspendTimer), Ef._suspendTimer = null)
    }

    function Of() {
      const ff = Ef.ctx;
      if (ff && "running" !== ff.state) {
        if ("suspending" === Ef.state) return Ef._resumeAfterSuspend = !0, void ff.resume().catch((() => {}));
        Tf(), ff.resume().then(Kf, (() => {}))
      }
    }

    function kf() {
      "suspending" !== Ef.state ? Kf() : Ef._resumeAfterSuspend = !0
    }

    function Kf() {
      var ff;
      Ef.state = "running";
      for (const tf of Ef._howls) tf._emit("resume");
      null === (ff = Ef._autoSuspend) || void 0 === ff || ff.call(Ef)
    }

    function lf() {
      var ff;
      (Ef.volume(), Ef.ctx && Ef.autoUnlock) && (null === (ff = Ef._unlockAudio) || void 0 === ff || ff.call(Ef))
    }
    Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
  },
  52834: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => ef
    });
    const bf = ["recording", "freecam", "keyframe"];

    function ef() {
      const ff = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ff[1]) << 32n | BigInt(ff[0])
    }
  },
  63942: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      HOLD_TIMEOUT_MS: () => df,
      ReplayViewer: () => Df
    });
    var bf = If(11505),
      ef = If(40778),
      Lf = If(40776),
      nf = If(6460),
      Ef = If(6959),
      af = If(52834);
    const df = 1e4,
      sf = new Set(["yD"]);
    class Df {
      constructor(ff) {
        var tf;
        this.deps = ff, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (tf = ff.now) && void 0 !== tf ? tf : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Ef.hd.None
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
        return this.cropping ? bf.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ff, tf) {
        var If, Lf, nf, af;
        const {
          client: df
        } = this.deps;
        if (!this.playback) {
          if (!df.setPlayback(!0)) throw new Error(bf.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const sf = this.epoch;
        let Df;
        try {
          Df = await df.open(ff, (() => (0, ef.e)(ff, tf)))
        } finally {
          this.loadingOpens--
        }
        if (sf !== this.epoch && "reloading" !== Df) throw new Error(bf.c.coreStopped.text);
        if ("opening" !== Df) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ff = function(ff) {
            switch (ff) {
              case "reloading":
                return null;
              case "stopped":
              case Ef.Yc.ModuleTrap:
                return bf.c.coreStopped;
              case Ef.Yc.ModuleLoad:
                return bf.c.viewerLoadFailed;
              case Ef.Yc.TooLarge:
                return bf.c.cantOpen
            }
          }(Df);
          if (null === ff) return;
          throw new Error(ff.text)
        }
        return this.rejectSave(new Error(bf.c.saveClosed.text)), this.fileName = null !== (If = null !== (Lf = tf.fileName) && void 0 !== Lf ? Lf : null === (nf = tf.fileHandle) || void 0 === nf ? void 0 : nf.name) && void 0 !== If ? If : null, this.fileHandle = null !== (af = tf.fileHandle) && void 0 !== af ? af : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ff, tf) => {
          this.pendingOpen = {
            resolve: ff,
            reject: tf
          }
        }))
      }
      play() {
        this.holds.has("yD") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("yD")
      }
      seek(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this.lastView;
        null !== If && (tf || ff < If.tD) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ff, tf)
      }
      setSpeed(ff) {
        this.deps.client.setSpeed(ff)
      }
      setCameraMode(ff) {
        this.deps.client.setCameraMode(ff)
      }
      cycleCameraMode() {
        const ff = this.lastView;
        null !== ff && ff.state !== Ef.hd.None && this.setCameraMode(af.c[(af.c.indexOf(ff.cameraMode) + 1) % af.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ff) {
        this.edited(this.deps.client.setKeyframe(ff))
      }
      moveKeyframe(ff, tf) {
        this.edited(this.deps.client.moveKeyframe(ff, tf))
      }
      deleteKeyframes(ff, tf) {
        this.edited(this.deps.client.deleteKeyframes(ff, tf))
      }
      setMark(ff) {
        this.edited(this.deps.client.setMark(ff))
      }
      crop(ff, tf) {
        return !(tf <= ff) && (null !== this.pendingSave ? (this.deps.notify(bf.c.saveBusy), !1) : !!this.deps.client.crop(ff, tf) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(bf.c.saveBusy.text)) : new Promise(((ff, tf) => {
          const If = {
            resolve: ff,
            reject: tf
          };
          this.pendingSave = If, this.editsAtSave = this.edits, this.deps.client.save((0, af.f)()).then((ff => {
            this.pendingSave === If && this.saveStarted(ff)
          }), (ff => {
            this.pendingSave === If && this.rejectSave(ff instanceof Error ? ff : new Error(String(ff)))
          }))
        }))
      }
      saveStarted(ff) {
        switch (ff) {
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
      markSaved(ff, tf) {
        var If, bf;
        this.fileHandle = ff, this.fileName = null !== (If = null !== (bf = null === ff || void 0 === ff ? void 0 : ff.name) && void 0 !== bf ? bf : tf) && void 0 !== If ? If : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(bf.c.coreStopped.text)), this.rejectSave(new Error(bf.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ff, tf, If;
        const bf = this.deps.client.view(),
          ef = bf !== this.lastView;
        this.lastView = bf, this.opening && null !== bf && bf.state !== Ef.hd.None && bf.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, nf.f)()), this.cropAsked ? (this.cropAsked = !1, null !== bf && bf.state === Ef.hd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== bf && bf.state !== Ef.hd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Lf = 0 === this.settleFrames && 0 === (null !== (ff = null === (tf = (If = this.deps).meshPending) || void 0 === tf ? void 0 : tf.call(If)) && void 0 !== ff ? ff : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Lf && this.release("opening"), this.holds.has("seek") && Lf && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Lf && this.release("crop");
        const af = this.now();
        for (const [nf, Ef] of this.holds) !sf.has(nf) && af - Ef >= df && this.release(nf);
        this.saveRefused && !this.cropping && this.saveFailed(!1), ef && this.deps.onChange()
      }
      cropped() {
        (0, nf.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ff) {
        switch (ff.reason) {
          case Ef.Yc.TooLarge:
            break;
          case Ef.Yc.Open:
          case Ef.Yc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const tf = (0, Lf.h)(ff.version) ? bf.c.replayTooOld : bf.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(tf), this.settleOpen(new Error(tf.text));
            break
          }
          case Ef.Yc.Crop:
            if (ff.code === Ef.Xc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(bf.c.cropFailed);
            break;
          case Ef.Yc.ModuleTrap:
          case Ef.Yc.ModuleLoad:
          case Ef.Yc.Port:
            this.moduleEnded(ff.reason === Ef.Yc.ModuleTrap ? bf.c.coreStopped : bf.c.cantOpen);
            break;
          case Ef.Yc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ff.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ff) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ff), this.settleOpen(new Error(ff.text))
      }
      saveDone(ff) {
        const tf = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === tf || void 0 === tf || tf.resolve(ff)
      }
      saveFailed(ff) {
        this.rejectSave(new Error(ff ? bf.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ff) {
        ff && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(bf.c.cropBusy.text)) : this.deps.notify(bf.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ff) {
        const tf = this.pendingOpen;
        this.pendingOpen = null, null === ff ? null === tf || void 0 === tf || tf.resolve() : null === tf || void 0 === tf || tf.reject(ff)
      }
      rejectSave(ff) {
        const tf = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === tf || void 0 === tf || tf.reject(ff)
      }
      hold(ff) {
        const tf = 0 === this.holds.size;
        this.holds.set(ff, this.now()), tf && this.deps.setHoldDraws(!0)
      }
      release(ff) {
        this.holds.delete(ff) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  63938: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      MESH_TAIL_MS: () => hf,
      PLAY_START_TIMEOUT_MS: () => yf,
      startWasmReplayVideoExport: () => Nf
    });
    var bf = If(2164),
      ef = If(1641),
      Lf = If(77),
      nf = If(1293),
      Ef = If.n(nf),
      af = If(1768),
      df = If(99);
    const sf = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      Df = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function zf(ff) {
      return "webm" === ff ? sf : Df
    }

    function uf(ff) {
      for (const tf of ff)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(tf)) return tf;
      return null
    }

    function Xf(ff) {
      return null !== uf(zf(ff))
    }
    var of = If(1474);
    const Cf = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function wf() {
      return Xf("webm") ? "webm" : Xf("mp4") ? "mp4" : "webm"
    }

    function Uf(ff) {
      let {
        cards: tf
      } = ff;
      return (0, of.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: tf.map((ff => (0, of.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, of.jsx)("div", {
            className: Ef()("ReplayVideoExportOptionCard", {
              Selected: ff.selected,
              Disabled: ff.disabled
            }),
            onClick: () => {
              ff.disabled || ff.onSelect()
            },
            children: (0, of.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, of.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: ff.label
              }), (0, of.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: ff.description
              })]
            })
          }), ff.disabled && ff.disabledReason && (0, of.jsx)("div", {
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: ff.disabledReason
          })]
        }, ff.id)))
      })
    }
    const Jf = (0, Lf.memo)((function(ff) {
      let {
        hasPlaybackMark: tf,
        canIncludeUi: If,
        includeUiDisabledReason: bf,
        selectionRef: ef,
        closePopup: nf
      } = ff;
      const Ef = Xf("webm") || Xf("mp4"),
        [sf, Df] = (0, Lf.useState)(wf),
        [zf, uf] = (0, Lf.useState)(If),
        Jf = Ef && Xf(sf);
      if (!Ef) {
        const ff = (0, df.isMobile)() ? "screen recording" : "OBS";
        return (0, of.jsxs)("div", {
          className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
          children: [(0, of.jsx)("div", {
            className: "PromptPopupNotificationTitle SmallTextBold",
            children: "Can't export video"
          }), (0, of.jsx)("div", {
            className: "PromptPopupNotificationSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${ff}.`
          }), (0, of.jsx)("div", {
            className: "PromptPopupNotificationBody",
            children: (0, of.jsx)(af.V, {
              className: "PromptPopupNotificationBodyButton",
              onClick: () => {
                ef.options = null, nf()
              },
              children: "Close"
            })
          })]
        })
      }
      const rf = tf ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Tf = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !zf,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            uf(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: zf,
          disabled: !If,
          disabledReason: bf,
          onSelect: () => {
            uf(!0)
          }
        }],
        Of = Cf.map((ff => {
          const tf = Xf(ff.id);
          return {
            id: ff.id,
            label: ff.label,
            description: ff.description,
            selected: sf === ff.id,
            disabled: !tf,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              Df(ff.id)
            }
          }
        }));
      return (0, of.jsxs)("div", {
        className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
        children: [(0, of.jsx)("div", {
          className: "PromptPopupNotificationTitle SmallTextBold",
          children: "Export video?"
        }), (0, of.jsx)("div", {
          className: "PromptPopupNotificationSubtitle SmallTextLight",
          children: rf
        }), (0, of.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, of.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, of.jsx)(Uf, {
            cards: Tf
          })]
        }), (0, of.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, of.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, of.jsx)(Uf, {
            cards: Of
          })]
        }), (0, of.jsxs)("div", {
          className: "PromptPopupNotificationBody",
          children: [(0, of.jsx)(af.q, {
            className: "PromptPopupNotificationBodyButton PromptPopupNotificationBodyPrimaryButton",
            disabled: !Jf,
            onClick: () => {
              ef.options = {
                format: sf,
                includeUi: If && zf
              }, nf()
            },
            children: "Export"
          }), (0, of.jsx)(af.V, {
            className: "PromptPopupNotificationBodyButton",
            onClick: () => {
              ef.options = null, nf()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var rf = If(37352),
      Tf = If(11505),
      Of = If(7033),
      kf = If(6465),
      Kf = If(6460);
    let lf = null;

    function Bf() {
      return function() {
        const ff = (0, Kf.c)();
        for (const {
            group: tf,
            dataAttr: If
          }
          of kf.f)
          if (If && ff[tf]) return !0;
        return !1
      }() ? function() {
        var ff;
        return "function" === typeof(null === (ff = navigator.mediaDevices) || void 0 === ff ? void 0 : ff.getDisplayMedia)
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
    async function Qf(ff, tf, If) {
      return ff ? async function() {
        const ff = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const tf of ff.getAudioTracks()) tf.stop(), ff.removeTrack(tf);
        return ff
      }(): tf().captureStream(Math.max(1, Math.round(If)))
    }
    var Yf = If(42026);
    let Af = !1;

    function Sf(ff) {
      ff.holdInput(!1), (0, Yf.h)(!1)
    }
    async function Vf(ff) {
      var tf, If;
      if ((0, Yf.d)() || Af) return;
      const Lf = ff();
      if (!Lf) return;
      if (!(0, rf.h)()) return void ef.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Tf.c.appCantSave.text,
        confirmText: "OK"
      });
      Af = !0;
      let nf = null;
      const Ef = Lf.playbackMarkInTick,
        {
          canIncludeUi: af,
          includeUiDisabledReason: df
        } = Bf();
      try {
        nf = await async function(ff) {
          let {
            hasPlaybackMark: tf,
            canIncludeUi: If,
            includeUiDisabledReason: bf
          } = ff;
          const Lf = {
              options: null
            },
            nf = ef.NotificationProvider.showCustomPopup({
              body: ff => (0, of.jsx)(Jf, {
                hasPlaybackMark: tf,
                canIncludeUi: If,
                includeUiDisabledReason: bf,
                selectionRef: Lf,
                closePopup: ff
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await nf.getResult() ? null : Lf.options
        }({
          hasPlaybackMark: null !== Ef,
          canIncludeUi: af,
          includeUiDisabledReason: df
        })
      } finally {
        Af = !1
      }
      if (!nf) return;
      const sf = null !== (tf = null === (If = Lf.startFailure) || void 0 === If ? void 0 : If.call(Lf)) && void 0 !== tf ? tf : null;
      if (null !== sf) return void ef.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: sf
      });
      if (! function(ff) {
          return !(0, Yf.d)() && ((0, Yf.h)(!0), ff.holdInput(!0), !0)
        }(Lf)) return;
      let Df = null;
      try {
        Df = await Qf(nf.includeUi, (() => Lf.canvas()), Lf.wD)
      } catch (jf) {
        return console.error("Failed to create video stream for export", jf), Sf(Lf), void ef.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: jf instanceof Error ? jf.message : "Could not start capture."
        })
      }
      let Xf = null;
      const Cf = [];
      let wf = null,
        Uf = null;
      try {
        var kf, Kf, Vf;
        Xf = Lf.playbackSpeed(), Lf.closeViewer(), Lf.setPlaybackSpeed(1), Lf.pause(), Lf.seekToTick(null !== Ef && void 0 !== Ef ? Ef : 0);
        const ff = await async function() {
          const ff = Of.Howler.masterGain;
          if (!Of.Howler.ctx || !ff) return null;
          await Of.Howler.ctx.resume();
          const tf = Of.Howler.ctx.createMediaStreamDestination();
          ff.connect(tf), lf = tf;
          const [If] = tf.stream.getAudioTracks();
          return null !== If && void 0 !== If ? If : null
        }();
        Uf = new MediaStream;
        for (const bf of Df.getVideoTracks()) Uf.addTrack(bf);
        ff && Uf.addTrack(ff);
        const tf = function(ff) {
          const tf = uf(zf(ff));
          if (!tf) throw new Error(`No MediaRecorder mime type available for ${ff}`);
          return tf
        }(nf.format);
        wf = new MediaRecorder(Uf, {
          mimeType: tf,
          videoBitsPerSecond: 8e6
        }), wf.ondataavailable = ff => {
          ff.data.size > 0 && Cf.push(ff.data)
        };
        const If = new Promise((ff => {
          wf.onstop = () => {
            ff()
          }
        }));
        await (null === (kf = Lf.seekSettled) || void 0 === kf ? void 0 : kf.call(Lf));
        const [af] = Df.getVideoTracks();
        wf.start(250), Lf.play();
        const df = await
        function(ff, tf, If) {
          return new Promise((bf => {
            let ef = !1;
            const Lf = ff => {
                ef || (ef = !0, Ef(), tf.removeEventListener("ended", nf), bf(ff))
              },
              nf = () => {
                Lf("captureLost")
              },
              Ef = ff.watchPlayback((() => {
                ff.isPlaying() || Lf("completed")
              }));
            tf.addEventListener("ended", nf), If.onerror = () => {
              Lf("recorderError")
            }, "ended" !== tf.readyState ? ff.isPlaying() || Lf("completed") : Lf("captureLost")
          }))
        }(Lf, af, wf);
        if (Lf.pause(), "inactive" !== wf.state && wf.stop(), await If, "captureLost" === df) return void ef.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === df) return void ef.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const sf = null !== (Kf = null === (Vf = Lf.playbackFailure) || void 0 === Vf ? void 0 : Vf.call(Lf)) && void 0 !== Kf ? Kf : null;
        if (null !== sf) return void ef.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${sf} Nothing was saved.`
        });
        const of = new Blob(Cf, {
          type: tf
        });
        of.size > 0 ? (0, bf.c)(of, function(ff, tf) {
          const If = function(ff) {
            return "mp4" === ff ? "mp4" : "webm"
          }(tf);
          if (ff) return `${ff.replace(/\.bloxdreplay$/i,"")}.${If}`;
          return `bloxd-replay-${Date.now()}.${If}`
        }(Lf.fileName(), nf.format)) : ef.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (jf) {
        console.error("Replay video export failed", jf), ef.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: jf instanceof Error ? jf.message : "Something went wrong while exporting."
        })
      } finally {
        if (wf && "inactive" !== wf.state) try {
          wf.stop()
        } catch (jf) {
          console.error("Failed to stop MediaRecorder", jf)
        }! function() {
          const ff = Of.Howler.masterGain;
          if (lf && ff) {
            try {
              ff.disconnect(lf)
            } catch (jf) {
              console.error("Failed to disconnect Howler export tee", jf)
            }
            lf = null
          } else lf = null
        }();
        for (const ff of Df.getTracks()) ff.stop();
        if (Uf)
          for (const ff of Uf.getTracks()) ff.stop();
        null !== Xf && Lf.setPlaybackSpeed(Xf), Lf.pause(), Sf(Lf), Lf.reopenViewer()
      }
    }
    var jf = If(63942),
      Rf = If(6959),
      Pf = If(3936);
    const yf = jf.HOLD_TIMEOUT_MS + 5e3,
      mf = 50,
      hf = 200;

    function vf(ff) {
      var tf;
      return (null === (tf = ff.view) || void 0 === tf ? void 0 : tf.state) === Rf.hd.Cropping || ff.held.includes("crop")
    }

    function Nf(ff) {
      return Vf((() => function(ff) {
        var tf, If, bf, ef, Lf, nf;
        const Ef = ff.viewer(),
          af = null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.view) && void 0 !== tf ? tf : null,
          df = ff.canvas();
        if (!Ef || !af || af.state === Rf.hd.None || 0 === af.totalTicks || !df || vf(Ef)) return null;
        const sf = null !== (If = ff.now) && void 0 !== If ? If : () => performance.now(),
          Df = Ef.id,
          zf = () => {
            const tf = ff.viewer();
            return tf === Ef && tf.id === Df && tf.isOpen ? tf : null
          },
          uf = Math.min(null !== (bf = null === (ef = af.mark) || void 0 === ef ? void 0 : ef.outTick) && void 0 !== bf ? bf : 1 / 0, af.totalTicks - 1);
        let Xf = null,
          of = !1;
        const Cf = () => {
          var ff, tf;
          return (null === (ff = zf()) || void 0 === ff || null === (tf = ff.view) || void 0 === tf ? void 0 : tf.state) === Rf.hd.Playing
        };
        return {
          wD: Rf.rd,
          playbackMarkInTick: null !== (Lf = null === (nf = af.mark) || void 0 === nf ? void 0 : nf.inTick) && void 0 !== Lf ? Lf : null,
          startFailure: () => {
            const ff = zf();
            return null === ff ? "Another replay opened. Export it again from there." : vf(ff) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var ff, tf;
            return null !== (ff = null === (tf = zf()) || void 0 === tf ? void 0 : tf.fileName) && void 0 !== ff ? ff : null
          },
          playbackSpeed: () => {
            var ff, tf, If;
            return null !== (ff = null === (tf = zf()) || void 0 === tf || null === (If = tf.view) || void 0 === If ? void 0 : If.speed) && void 0 !== ff ? ff : 1
          },
          setPlaybackSpeed: ff => {
            var tf;
            null === (tf = zf()) || void 0 === tf || tf.setSpeed(ff)
          },
          play: () => {
            var ff;
            of = !1, Xf = sf(), null === (ff = zf()) || void 0 === ff || ff.play()
          },
          pause: () => {
            var ff;
            null === (ff = zf()) || void 0 === ff || ff.pause()
          },
          seekToTick: ff => {
            var tf;
            null === (tf = zf()) || void 0 === tf || tf.seek(ff, !0)
          },
          seekSettled: () => new Promise((ff => {
            const tf = setInterval((() => {
              const If = zf();
              null === If ? (clearInterval(tf), ff()) : If.held.includes("seek") || (clearInterval(tf), setTimeout(ff, hf))
            }), mf)
          })),
          isPlaying: () => {
            var ff, tf, If;
            return null !== Xf && null !== zf() && (!!Cf() || !of && (null !== (ff = null === (tf = zf()) || void 0 === tf || null === (If = tf.view) || void 0 === If ? void 0 : If.tD) && void 0 !== ff ? ff : 0) < uf && sf() - Xf < yf)
          },
          watchPlayback: tf => {
            const If = ff.watchViewer((() => {
                of ||= null !== Xf && Cf(), tf()
              })),
              bf = setTimeout(tf, yf + 1);
            return () => {
              clearTimeout(bf), If()
            }
          },
          playbackFailure: () => {
            var ff, tf;
            const If = zf();
            return null === If ? "The replay closed before the video finished." : (null !== (ff = null === (tf = If.view) || void 0 === tf ? void 0 : tf.tD) && void 0 !== ff ? ff : 0) >= uf ? null : of ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => df,
          closeViewer: () => {
            ff.requestViewer("close")
          },
          reopenViewer: () => {
            ff.requestViewer("open")
          },
          holdInput: Pf.e
        }
      }(ff)))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);