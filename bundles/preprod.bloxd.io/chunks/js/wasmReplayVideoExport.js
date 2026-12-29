export const id = 94;
export const ids = [86, 94, 134];
export const modules = {
  40073: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => wk,
      g: () => Gk,
      i: () => Vk,
      k: () => ik
    });
    var Xk = Ck(116),
      Sk = Ck(2504);
    const Tk = ".bloxdreplay",
      wk = "application/octet-stream";

    function ik() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Tk}`
    }

    function Gk() {
      return !(0, Xk.isMobileApp)()
    }

    function Vk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik();
      return (0, Sk.c)(new Blob([kk], {
        type: wk
      }), ek), ek
    }
  },
  43378: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      i: () => uk
    });
    var Xk = Ck(435),
      Sk = Ck(34),
      Tk = Ck(10969);
    const wk = "replayFileKeptForReload",
      ik = "replayFileKeptForReloadAt",
      Gk = "replayFileKeptForReloadTab",
      Vk = 3e5,
      Yk = 5e3;
    async function dk(kk, ek) {
      const Ck = Date.now(),
        Tk = {
          at: Ck,
          bytes: kk,
          source: ek
        },
        Vk = await Promise.race([(async () => await Sk.d.setItem(ik, Ck) && Sk.d.setItem(wk, Tk))(), (0, Xk.P)(Yk).then((() => !1))]);
      Vk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const dk = {
        at: Ck,
        od: Vk
      };
      Sk.g.setItem(Gk, dk)
    }
    async function uk() {
      var kk;
      const ek = Sk.g.getItem(Gk);
      null !== ek && Sk.g.removeItem(Gk);
      const Ck = Date.now(),
        Xk = await Sk.d.getItem(ik),
        Yk = null !== ek && Ck - ek.at <= Vk,
        dk = null !== ek && Xk === ek.at;
      let uk = null;
      if (null !== Xk && (dk || ("number" !== typeof Xk || Ck - Xk > Vk)) && (uk = Yk && dk && ek.od ? await Sk.d.getItem(wk) : null, await Promise.all([Sk.d.removeItem(ik), Sk.d.removeItem(wk)])), !Yk) return null;
      if ((null === (kk = uk) || void 0 === kk ? void 0 : kk.at) !== ek.at) throw new Error(Tk.d.replayNotKept.text);
      return {
        bytes: uk.bytes,
        source: uk.source
      }
    }
  },
  43372: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      g: () => Tk,
      i: () => Sk
    });
    const Xk = [9];

    function Sk(kk) {
      return Xk.includes(kk)
    }

    function Tk(kk) {
      return null !== kk && kk >= 3 && kk < Xk[0]
    }
  },
  10969: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Vk,
      l: () => Yk,
      o: () => Gk
    });
    var Xk = Ck(26);
    const Sk = 1500,
      Tk = 1e3,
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
      ik = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Gk(kk) {
      return kk instanceof Error && ik.has(kk.message) ? kk.message : void 0
    }

    function Vk(kk) {
      Xk.k.Xd("hideBottomMessage", kk.text)
    }

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
      Xk.k.Xd("showBottomMessage", {
        message: kk.text,
        timeoutLength: Ck,
        type: kk.type
      })
    }
  },
  11002: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      d: () => ik
    });
    var Xk = Ck(10978);
    const Sk = (new TextEncoder).encode("BLXFOLLO"),
      Tk = "w",
      wk = "m";

    function ik(kk, ek) {
      if (null === ek || !Xk.b.test(ek.nX)) return kk;
      const Ck = (new TextEncoder).encode(`${ek.whole?Tk:wk}${ek.nX}`),
        ik = new Uint8Array(kk.length + Ck.length + 1 + Sk.length);
      return ik.set(kk), ik.set(Ck, kk.length), ik[kk.length + Ck.length] = Ck.length, ik.set(Sk, kk.length + Ck.length + 1), ik
    }

    function Gk(kk, ek) {
      var Ck;
      const ik = null !== (Ck = ek.followEntityId) && void 0 !== Ck ? Ck : null;
      return null !== ik ? {
        nX: ik,
        whole: !0 === ek.fromStart
      } : void 0 === ek.matchKey ? function(kk) {
        const ek = kk.length - Sk.length - 1,
          Ck = Sk.every(((Ck, Xk) => kk[ek + 1 + Xk] === Ck));
        if (ek < 0 || !Ck || kk[ek] > ek) return null;
        const ik = (new TextDecoder).decode(kk.subarray(ek - kk[ek], ek)),
          Gk = ik.slice(1);
        return ik[0] !== Tk && ik[0] !== wk || !Xk.b.test(Gk) ? null : {
          nX: Gk,
          whole: ik[0] === Tk
        }
      }(kk) : null
    }
  },
  8679: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      Howl: () => Sk.Howl,
      Howler: () => Sk.Howler,
      howlerOutput: () => Gk,
      howlerResumed: () => lk,
      musicOutput: () => yk,
      readyAudioContext: () => nk,
      resumeHowler: () => Rk,
      whenAudioOutput: () => Pk
    });
    var Xk, Sk = Ck(8684),
      Tk = Ck(1175),
      wk = Ck(7909);
    const ik = Sk.Howler,
      Gk = ik;

    function Vk() {
      var kk, ek;
      if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
      const Ck = navigator.audioSession;
      let Xk;
      "auto" === (null === Ck || void 0 === Ck ? void 0 : Ck.type) && (Ck.type = "ambient");
      try {
        Xk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Sk = Xk.createGain();
      Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
    }
    ik._mobileUnloaded = !0;
    const Yk = ik.volume.bind(Sk.Howler);
    ik.volume = function() {
      return Vk(), Yk(...arguments)
    };
    const dk = ik.mute.bind(Sk.Howler);
    ik.mute = kk => (Vk(), dk(kk));
    const uk = Sk.Howl.prototype,
      Kk = uk.init;
    uk.init = function(kk) {
      return Vk(), Kk.call(this, kk)
    };
    let Qk = [];
    const Jk = ik._setup;

    function Pk(kk) {
      ik.ctx && ik.masterGain ? kk() : Qk.push(kk)
    }

    function xk() {
      for (; ik._html5AudioPool.length < ik.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, ik._releaseHtml5Audio(kk)
      }
      for (const ek of ik._howls)
        if (!ek._webAudio)
          for (const Ck of ek._getSoundIds()) {
            var kk;
            const Xk = null === (kk = ek._soundById(Ck)) || void 0 === kk ? void 0 : kk._node;
            Xk && !Xk._unlocked && (Xk._unlocked = !0, Xk.load())
          }
    }
    ik._setup = function() {
      if (null === Jk || void 0 === Jk || Jk.call(this), ik.ctx && ik.masterGain && Qk.length > 0) {
        const ek = Qk;
        Qk = [];
        for (const Ck of ek) try {
          Ck()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, wk.h)() && (ik._unlockAudio = () => {
      const kk = ik.ctx;
      if (ik._audioUnlocked || !kk) return;
      ik.autoUnlock = !1;
      const ek = kk.createBuffer(1, 1, 22050);
      ik._scratchBuffer = ek;
      const Ck = new AbortController;
      let Xk = "afterPaint";
      const Sk = () => {
          var Xk;
          if (ik._audioUnlocked) return;
          null === (Xk = ik._autoResume) || void 0 === Xk || Xk.call(ik);
          const Sk = kk.createBufferSource();
          Sk.buffer = ek, Sk.connect(kk.destination), Sk.start(0), kk.resume().catch((() => {})), Sk.onended = () => {
            Sk.disconnect(0), ik._audioUnlocked = !0, Ck.abort();
            for (const kk of ik._howls) kk._emit("unlock")
          }
        },
        Gk = () => {
          xk(), Sk()
        },
        Vk = ek => {
          if (xk(), "inTap" === Xk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Sk()
          } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
            Xk = "inTap", Sk()
          })))
        };
      for (const Tk of ["touchstart", "touchend"]) document.addEventListener(Tk, Gk, {
        capture: !0,
        signal: Ck.signal
      });
      for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
        capture: !0,
        signal: Ck.signal
      })
    });
    let ck = 0;
    const Ak = null === (Xk = ik._autoSuspend) || void 0 === Xk ? void 0 : Xk.bind(Sk.Howler);

    function yk() {
      nk();
      const {
        ctx: kk,
        masterGain: ek
      } = ik;
      return kk && ek ? {
        ctx: kk,
        destination: ek,
        holdAwake: kk => {
          var ek, Ck;
          (ck += kk ? 1 : -1, kk) ? null === (ek = ik._autoResume) || void 0 === ek || ek.call(ik): null === (Ck = ik._autoSuspend) || void 0 === Ck || Ck.call(ik)
        },
        sleep: () => {
          var ek;
          if (ck > 0 || "suspending" === ik.state || "running" !== kk.state) return;
          Uk(), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik);
          const Ck = ik._suspendTimer;
          if (null === Ck || void 0 === Ck) return;
          clearTimeout(Ck), ik._suspendTimer = null, ik.state = "suspending";
          const Xk = () => {
            var kk, ek;
            (ik.state = "suspended", ik._resumeAfterSuspend) && (delete ik._resumeAfterSuspend, null === (kk = ik._autoResume) || void 0 === kk || kk.call(ik), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik))
          };
          kk.suspend().then(Xk, Xk)
        },
        wake: Rk
      } : null
    }

    function Uk() {
      ik._suspendTimer && (clearTimeout(ik._suspendTimer), ik._suspendTimer = null)
    }

    function Rk() {
      const kk = ik.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === ik.state) return ik._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        Uk(), kk.resume().then(pk, (() => {}))
      }
    }

    function lk() {
      "suspending" !== ik.state ? pk() : ik._resumeAfterSuspend = !0
    }

    function pk() {
      var kk;
      ik.state = "running";
      for (const ek of ik._howls) ek._emit("resume");
      null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
    }

    function nk() {
      var kk;
      (ik.volume(), ik.ctx && ik.autoUnlock) && (null === (kk = ik._unlockAudio) || void 0 === kk || kk.call(ik))
    }
    Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  },
  54926: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      d: () => Sk
    });
    const Xk = ["recording", "freecam", "keyframe"];

    function Sk() {
      const kk = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(kk[1]) << 32n | BigInt(kk[0])
    }
  },
  66100: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      HOLD_TIMEOUT_MS: () => dk,
      ReplayViewer: () => Kk
    });
    var Xk = Ck(10969),
      Sk = Ck(43378),
      Tk = Ck(11002),
      wk = Ck(43372),
      ik = Ck(7253),
      Gk = Ck(8610),
      Vk = Ck(54926);
    class Yk {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(kk) {
        this.asOpened = kk, this.now = null
      }
      opened(kk) {
        this.now = this.asOpened && {
          nX: this.asOpened.nX,
          whole: null === kk
        }, this.mark = kk
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          nX: this.asOpened.nX,
          whole: !0
        }, this.asOpened.nX)
      }
      markSet(kk) {
        var ek, Ck;
        (null === kk || void 0 === kk ? void 0 : kk.inTick) === (null === (ek = this.mark) || void 0 === ek ? void 0 : ek.inTick) && (null === kk || void 0 === kk ? void 0 : kk.outTick) === (null === (Ck = this.mark) || void 0 === Ck ? void 0 : Ck.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var kk;
        !1 === (null === (kk = this.now) || void 0 === kk ? void 0 : kk.whole) && (this.now = null)
      }
    }
    const dk = 1e4,
      uk = new Set(["Wu"]);
    class Kk {
      constructor(kk) {
        var ek;
        this.deps = kk, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Yk, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (ek = kk.now) && void 0 !== ek ? ek : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Gk.Rd.None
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
        return this.cropping ? Xk.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(kk, ek) {
        var Ck, wk, ik, Vk;
        const {
          client: Yk
        } = this.deps;
        if (!this.playback) {
          if (!Yk.setPlayback(!0)) throw new Error(Xk.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const dk = this.epoch,
          uk = (0, Tk.c)(kk, ek);
        let Kk;
        try {
          var Qk;
          Kk = await Yk.open(kk, (() => (0, Sk.e)(kk, ek)), null !== (Qk = null === uk || void 0 === uk ? void 0 : uk.nX) && void 0 !== Qk ? Qk : null)
        } finally {
          this.loadingOpens--
        }
        if (dk !== this.epoch && "reloading" !== Kk) throw new Error(Xk.d.coreStopped.text);
        if ("opening" !== Kk) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const kk = function(kk) {
            switch (kk) {
              case "reloading":
                return null;
              case "stopped":
              case Gk.Fd.ModuleTrap:
                return Xk.d.coreStopped;
              case Gk.Fd.ModuleLoad:
                return Xk.d.viewerLoadFailed;
              case Gk.Fd.TooLarge:
                return Xk.d.cantOpen
            }
          }(Kk);
          if (null === kk) return;
          throw new Error(kk.text)
        }
        return this.rejectSave(new Error(Xk.d.saveClosed.text)), this.fileName = null !== (Ck = null !== (wk = ek.fileName) && void 0 !== wk ? wk : null === (ik = ek.fileHandle) || void 0 === ik ? void 0 : ik.name) && void 0 !== Ck ? Ck : null, this.fileHandle = null !== (Vk = ek.fileHandle) && void 0 !== Vk ? Vk : null, this.following.opening(uk), this.followThroughoutOnOpen = !0 === (null === uk || void 0 === uk ? void 0 : uk.whole) && !0 !== ek.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((kk, ek) => {
          this.pendingOpen = {
            resolve: kk,
            reject: ek
          }
        }))
      }
      play() {
        this.holds.has("Wu") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Wu")
      }
      seek(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = this.lastView;
        null !== Ck && (ek || kk < Ck.pd) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(kk, ek)
      }
      setSpeed(kk) {
        this.deps.client.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.client.setCameraMode(kk)
      }
      cycleCameraMode() {
        const kk = this.lastView;
        null !== kk && kk.state !== Gk.Rd.None && this.setCameraMode(Vk.b[(Vk.b.indexOf(kk.cameraMode) + 1) % Vk.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(kk) {
        this.edited(this.deps.client.setKeyframe(kk))
      }
      moveKeyframe(kk, ek) {
        this.edited(this.deps.client.moveKeyframe(kk, ek))
      }
      deleteKeyframes(kk, ek) {
        this.edited(this.deps.client.deleteKeyframes(kk, ek))
      }
      setMark(kk) {
        let {
          edit: ek = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = this.deps.client.setMark(kk);
        Ck && !this.cropping && this.following.markSet(kk), ek && this.edited(Ck)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const kk = this.following.throughout();
        null !== kk && this.deps.client.follow(kk)
      }
      crop(kk, ek) {
        return !(ek <= kk) && (null !== this.pendingSave ? (this.deps.notify(Xk.d.saveBusy), !1) : !!this.deps.client.crop(kk, ek) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Xk.d.saveBusy.text)) : new Promise(((kk, ek) => {
          let Ck = null;
          const Xk = {
            resolve: ek => {
              kk((0, Tk.d)(ek, Ck))
            },
            reject: ek
          };
          this.pendingSave = Xk, this.editsAtSave = this.edits, this.deps.client.save((0, Vk.d)()).then((kk => {
            this.pendingSave === Xk && (Ck = this.following.current, this.saveStarted(kk))
          }), (kk => {
            this.pendingSave === Xk && this.rejectSave(kk instanceof Error ? kk : new Error(String(kk)))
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
      markSaved(kk, ek) {
        var Ck, Xk;
        this.fileHandle = kk, this.fileName = null !== (Ck = null !== (Xk = null === kk || void 0 === kk ? void 0 : kk.name) && void 0 !== Xk ? Xk : ek) && void 0 !== Ck ? Ck : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Xk.d.coreStopped.text)), this.rejectSave(new Error(Xk.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var kk, ek, Ck;
        const Xk = this.deps.client.view(),
          Sk = Xk !== this.lastView;
        this.lastView = Xk, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== Xk && Xk.state !== Gk.Rd.None && Xk.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(Xk), this.settleOpen(null), (0, ik.g)()), this.cropAsked ? (this.cropAsked = !1, null !== Xk && Xk.state === Gk.Rd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Xk && Xk.state !== Gk.Rd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const Tk = 0 === this.settleFrames && 0 === (null !== (kk = null === (ek = (Ck = this.deps).meshPending) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Tk && this.release("opening"), this.holds.has("seek") && Tk && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Tk && this.release("crop");
        const wk = this.now();
        for (const [ik, Gk] of this.holds) !uk.has(ik) && wk - Gk >= dk && this.release(ik);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Sk && this.deps.onChange()
      }
      followOpened(kk) {
        let {
          mark: ek,
          pd: Ck
        } = kk;
        this.following.opened(ek), null !== ek && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(ek, {
          edit: !1
        }), (Ck < ek.inTick || Ck > ek.outTick) && this.seek(Ck, !0))
      }
      cropped() {
        (0, ik.g)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(kk) {
        switch (kk.reason) {
          case Gk.Fd.TooLarge:
            break;
          case Gk.Fd.Open:
          case Gk.Fd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ek = (0, wk.g)(kk.version) ? Xk.d.replayTooOld : Xk.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(ek), this.settleOpen(new Error(ek.text));
            break
          }
          case Gk.Fd.Crop:
            if (kk.code === Gk.Ed.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Xk.d.cropFailed);
            break;
          case Gk.Fd.ModuleTrap:
          case Gk.Fd.ModuleLoad:
          case Gk.Fd.Port:
            this.moduleEnded(kk.reason === Gk.Fd.ModuleTrap ? Xk.d.coreStopped : Xk.d.cantOpen);
            break;
          case Gk.Fd.NotLive:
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
        const ek = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ek || void 0 === ek || ek.resolve(kk)
      }
      saveFailed(kk) {
        this.rejectSave(new Error(kk ? Xk.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(kk) {
        kk && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Xk.d.cropBusy.text)) : this.deps.notify(Xk.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(kk) {
        const ek = this.pendingOpen;
        this.pendingOpen = null, null === kk ? null === ek || void 0 === ek || ek.resolve() : null === ek || void 0 === ek || ek.reject(kk)
      }
      rejectSave(kk) {
        const ek = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ek || void 0 === ek || ek.reject(kk)
      }
      hold(kk) {
        const ek = 0 === this.holds.size;
        this.holds.set(kk, this.now()), ek && this.deps.setHoldDraws(!0)
      }
      release(kk) {
        this.holds.delete(kk) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  66095: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      MESH_TAIL_MS: () => sk,
      PLAY_START_TIMEOUT_MS: () => Dk,
      startWasmReplayVideoExport: () => tk
    });
    var Xk = Ck(2504),
      Sk = Ck(1874),
      Tk = Ck(62),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(2007),
      Vk = Ck(1618),
      Yk = Ck(116);
    const dk = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
      uk = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];

    function Kk(kk) {
      return "webm" === kk ? dk : uk
    }

    function Qk(kk) {
      for (const ek of kk)
        if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ek)) return ek;
      return null
    }

    function Jk(kk) {
      return null !== Qk(Kk(kk))
    }
    var Pk = Ck(1579),
      xk = Ck(1402);
    const ck = [{
      id: "webm",
      label: "WebM",
      description: "Usually less screen tearing, but may not play in all media players."
    }, {
      id: "mp4",
      label: "MP4",
      description: "Works in more players, but may show graphical glitches on some devices."
    }];

    function Ak() {
      return Jk("webm") ? "webm" : Jk("mp4") ? "mp4" : "webm"
    }

    function yk(kk) {
      let {
        cards: ek
      } = kk;
      return (0, xk.jsx)("div", {
        className: "ReplayVideoExportOptionCards",
        children: ek.map((kk => (0, xk.jsxs)("div", {
          className: "ReplayVideoExportOptionColumn",
          children: [(0, xk.jsx)(Pk.e, {
            level: 2,
            className: ik()("ReplayVideoExportOptionCard", {
              Selected: kk.selected,
              Disabled: kk.disabled
            }),
            "data-click-sound": kk.disabled ? void 0 : "on",
            onClick: () => {
              kk.disabled || kk.onSelect()
            },
            children: (0, xk.jsxs)("div", {
              className: "ReplayVideoExportOptionCardBody",
              children: [(0, xk.jsx)("div", {
                className: "ReplayVideoExportOptionCardLabel",
                children: kk.label
              }), (0, xk.jsx)("div", {
                className: "ReplayVideoExportOptionCardDescription",
                children: kk.description
              })]
            })
          }), kk.disabled && kk.disabledReason && (0, xk.jsx)(Pk.e, {
            level: 2,
            className: "ReplayVideoExportOptionError SmallTextLight",
            children: kk.disabledReason
          })]
        }, kk.id)))
      })
    }
    const Uk = (0, Tk.memo)((function(kk) {
      let {
        hasPlaybackMark: ek,
        canIncludeUi: Ck,
        includeUiDisabledReason: Xk,
        selectionRef: Sk,
        closePopup: wk
      } = kk;
      const ik = Jk("webm") || Jk("mp4"),
        [dk, uk] = (0, Tk.useState)(Ak),
        [Kk, Qk] = (0, Tk.useState)(Ck),
        Pk = ik && Jk(dk);
      if (!ik) {
        const kk = (0, Yk.isMobile)() ? "screen recording" : "OBS";
        return (0, xk.jsxs)("div", {
          className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
          children: [(0, xk.jsx)(Vk.c, {
            children: "Can't export video"
          }), (0, xk.jsx)("div", {
            className: "PromptGenericPopupSubtitle SmallTextLight",
            children: `Your device does not support exporting. Try recording with an external software like ${kk}.`
          }), (0, xk.jsx)("div", {
            className: "PromptGenericPopupBody",
            children: (0, xk.jsx)(Gk.S, {
              className: "PromptGenericPopupBodyButton",
              onClick: () => {
                Sk.options = null, wk()
              },
              children: "Close"
            })
          })]
        })
      }
      const Uk = ek ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes.",
        Rk = [{
          id: "withoutUi",
          label: "Without UI",
          description: "Usually cleaner and sharper.",
          selected: !Kk,
          disabled: !1,
          disabledReason: null,
          onSelect: () => {
            Qk(!1)
          }
        }, {
          id: "withUi",
          label: "With UI",
          description: "Includes HUD elements. May look worse on some devices.",
          selected: Kk,
          disabled: !Ck,
          disabledReason: Xk,
          onSelect: () => {
            Qk(!0)
          }
        }],
        lk = ck.map((kk => {
          const ek = Jk(kk.id);
          return {
            id: kk.id,
            label: kk.label,
            description: kk.description,
            selected: dk === kk.id,
            disabled: !ek,
            disabledReason: "Your device doesn't support this format",
            onSelect: () => {
              uk(kk.id)
            }
          }
        }));
      return (0, xk.jsxs)("div", {
        className: "PromptGenericPopup ReplayVideoExportOptionsPopup",
        children: [(0, xk.jsx)(Vk.c, {
          children: "Export video?"
        }), (0, xk.jsx)("div", {
          className: "PromptGenericPopupSubtitle SmallTextLight",
          children: Uk
        }), (0, xk.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, xk.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "UI"
          }), (0, xk.jsx)(yk, {
            cards: Rk
          })]
        }), (0, xk.jsxs)("div", {
          className: "ReplayVideoExportOptionsSection",
          children: [(0, xk.jsx)("div", {
            className: "ReplayVideoExportOptionsSectionLabel SmallTextBold",
            children: "Format"
          }), (0, xk.jsx)(yk, {
            cards: lk
          })]
        }), (0, xk.jsxs)("div", {
          className: "PromptGenericPopupBody",
          children: [(0, xk.jsx)(Gk.i, {
            className: "PromptGenericPopupBodyButton PromptGenericPopupBodyPrimaryButton",
            disabled: !Pk,
            onClick: () => {
              Sk.options = {
                format: dk,
                includeUi: Ck && Kk
              }, wk()
            },
            children: "Export"
          }), (0, xk.jsx)(Gk.S, {
            className: "PromptGenericPopupBodyButton",
            onClick: () => {
              Sk.options = null, wk()
            },
            children: "Cancel"
          })]
        })]
      })
    }));
    var Rk = Ck(40073),
      lk = Ck(10969),
      pk = Ck(8679),
      nk = Ck(7255),
      fk = Ck(7253);
    let Zk = null;

    function ak() {
      return function() {
        const kk = (0, fk.d)();
        for (const {
            group: ek,
            dataAttr: Ck
          }
          of nk.h)
          if (Ck && kk[ek]) return !0;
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
    async function qk(kk, ek, Ck) {
      return kk ? async function() {
        const kk = await navigator.mediaDevices.getDisplayMedia({
          video: !0,
          audio: !1,
          preferCurrentTab: !0,
          selfBrowserSurface: "include"
        });
        for (const ek of kk.getAudioTracks()) ek.stop(), kk.removeTrack(ek);
        return kk
      }(): ek().captureStream(Math.max(1, Math.round(Ck)))
    }
    var bk = Ck(44795);
    let rk = !1;

    function Mk(kk) {
      kk.holdInput(!1), (0, bk.f)(!1)
    }
    async function jk(kk) {
      var ek, Ck;
      if ((0, bk.b)() || rk) return;
      const Tk = kk();
      if (!Tk) return;
      if (!(0, Rk.g)()) return void Sk.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: lk.d.appCantSave.text,
        confirmText: "OK"
      });
      rk = !0;
      let wk = null;
      const ik = Tk.playbackMarkInTick,
        {
          canIncludeUi: Gk,
          includeUiDisabledReason: Vk
        } = ak();
      try {
        wk = await async function(kk) {
          let {
            hasPlaybackMark: ek,
            canIncludeUi: Ck,
            includeUiDisabledReason: Xk
          } = kk;
          const Tk = {
              options: null
            },
            wk = Sk.NotificationProvider.showCustomPopup({
              body: kk => (0, xk.jsx)(Uk, {
                hasPlaybackMark: ek,
                canIncludeUi: Ck,
                includeUiDisabledReason: Xk,
                selectionRef: Tk,
                closePopup: kk
              }),
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "replayVideoExportOptions"
            });
          return "notificationTornDown" === await wk.getResult() ? null : Tk.options
        }({
          hasPlaybackMark: null !== ik,
          canIncludeUi: Gk,
          includeUiDisabledReason: Vk
        })
      } finally {
        rk = !1
      }
      if (!wk) return;
      const Yk = null !== (ek = null === (Ck = Tk.startFailure) || void 0 === Ck ? void 0 : Ck.call(Tk)) && void 0 !== ek ? ek : null;
      if (null !== Yk) return void Sk.NotificationProvider.showAlertPopup({
        title: "Video export failed",
        subtitle: Yk
      });
      if (! function(kk) {
          return !(0, bk.b)() && ((0, bk.f)(!0), kk.holdInput(!0), !0)
        }(Tk)) return;
      let dk = null;
      try {
        dk = await qk(wk.includeUi, (() => Tk.canvas()), Tk.sd)
      } catch (fk) {
        return console.error("Failed to create video stream for export", fk), Mk(Tk), void Sk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: fk instanceof Error ? fk.message : "Could not start capture."
        })
      }
      let uk = null;
      const Jk = [];
      let Pk = null,
        ck = null;
      try {
        var Ak, yk, nk;
        uk = Tk.playbackSpeed(), Tk.closeViewer(), Tk.setPlaybackSpeed(1), Tk.pause(), Tk.seekToTick(null !== ik && void 0 !== ik ? ik : 0);
        const kk = await async function() {
          const kk = pk.Howler.masterGain;
          if (!pk.Howler.ctx || !kk) return null;
          await pk.Howler.ctx.resume();
          const ek = pk.Howler.ctx.createMediaStreamDestination();
          kk.connect(ek), Zk = ek;
          const [Ck] = ek.stream.getAudioTracks();
          return null !== Ck && void 0 !== Ck ? Ck : null
        }();
        ck = new MediaStream;
        for (const Xk of dk.getVideoTracks()) ck.addTrack(Xk);
        kk && ck.addTrack(kk);
        const ek = function(kk) {
          const ek = Qk(Kk(kk));
          if (!ek) throw new Error(`No MediaRecorder mime type available for ${kk}`);
          return ek
        }(wk.format);
        Pk = new MediaRecorder(ck, {
          mimeType: ek,
          videoBitsPerSecond: 8e6
        }), Pk.ondataavailable = kk => {
          kk.data.size > 0 && Jk.push(kk.data)
        };
        const Ck = new Promise((kk => {
          Pk.onstop = () => {
            kk()
          }
        }));
        await (null === (Ak = Tk.seekSettled) || void 0 === Ak ? void 0 : Ak.call(Tk));
        const [Gk] = dk.getVideoTracks();
        Pk.start(250), Tk.play();
        const Vk = await
        function(kk, ek, Ck) {
          return new Promise((Xk => {
            let Sk = !1;
            const Tk = kk => {
                Sk || (Sk = !0, ik(), ek.removeEventListener("ended", wk), Xk(kk))
              },
              wk = () => {
                Tk("captureLost")
              },
              ik = kk.watchPlayback((() => {
                kk.isPlaying() || Tk("completed")
              }));
            ek.addEventListener("ended", wk), Ck.onerror = () => {
              Tk("recorderError")
            }, "ended" !== ek.readyState ? kk.isPlaying() || Tk("completed") : Tk("captureLost")
          }))
        }(Tk, Gk, Pk);
        if (Tk.pause(), "inactive" !== Pk.state && Pk.stop(), await Ck, "captureLost" === Vk) return void Sk.NotificationProvider.showAlertPopup({
          title: "Video export stopped",
          subtitle: "Screen sharing ended before the replay finished. Nothing was saved."
        });
        if ("recorderError" === Vk) return void Sk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "The recorder encountered an error. Nothing was saved."
        });
        const Yk = null !== (yk = null === (nk = Tk.playbackFailure) || void 0 === nk ? void 0 : nk.call(Tk)) && void 0 !== yk ? yk : null;
        if (null !== Yk) return void Sk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: `${Yk} Nothing was saved.`
        });
        const xk = new Blob(Jk, {
          type: ek
        });
        xk.size > 0 ? (0, Xk.c)(xk, function(kk, ek) {
          const Ck = function(kk) {
            return "mp4" === kk ? "mp4" : "webm"
          }(ek);
          if (kk) return `${kk.replace(/\.bloxdreplay$/i,"")}.${Ck}`;
          return `bloxd-replay-${Date.now()}.${Ck}`
        }(Tk.fileName(), wk.format)) : Sk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: "No video data was captured. Try again."
        })
      } catch (fk) {
        console.error("Replay video export failed", fk), Sk.NotificationProvider.showAlertPopup({
          title: "Video export failed",
          subtitle: fk instanceof Error ? fk.message : "Something went wrong while exporting."
        })
      } finally {
        if (Pk && "inactive" !== Pk.state) try {
          Pk.stop()
        } catch (fk) {
          console.error("Failed to stop MediaRecorder", fk)
        }! function() {
          const kk = pk.Howler.masterGain;
          if (Zk && kk) {
            try {
              kk.disconnect(Zk)
            } catch (fk) {
              console.error("Failed to disconnect Howler export tee", fk)
            }
            Zk = null
          } else Zk = null
        }();
        for (const kk of dk.getTracks()) kk.stop();
        if (ck)
          for (const kk of ck.getTracks()) kk.stop();
        null !== uk && Tk.setPlaybackSpeed(uk), Tk.pause(), Mk(Tk), Tk.reopenViewer()
      }
    }
    var Lk = Ck(66100),
      zk = Ck(8610),
      hk = Ck(4744);
    const Dk = Lk.HOLD_TIMEOUT_MS + 5e3,
      Ek = 50,
      sk = 200;

    function Ik(kk) {
      var ek;
      return (null === (ek = kk.view) || void 0 === ek ? void 0 : ek.state) === zk.Rd.Cropping || kk.held.includes("crop")
    }

    function tk(kk) {
      return jk((() => function(kk) {
        var ek, Ck, Xk, Sk, Tk, wk;
        const ik = kk.viewer(),
          Gk = null !== (ek = null === ik || void 0 === ik ? void 0 : ik.view) && void 0 !== ek ? ek : null,
          Vk = kk.canvas();
        if (!ik || !Gk || Gk.state === zk.Rd.None || 0 === Gk.totalTicks || !Vk || Ik(ik)) return null;
        const Yk = null !== (Ck = kk.now) && void 0 !== Ck ? Ck : () => performance.now(),
          dk = ik.id,
          uk = () => {
            const ek = kk.viewer();
            return ek === ik && ek.id === dk && ek.isOpen ? ek : null
          },
          Kk = Math.min(null !== (Xk = null === (Sk = Gk.mark) || void 0 === Sk ? void 0 : Sk.outTick) && void 0 !== Xk ? Xk : 1 / 0, Gk.totalTicks - 1);
        let Qk = null,
          Jk = !1;
        const Pk = () => {
          var kk, ek;
          return (null === (kk = uk()) || void 0 === kk || null === (ek = kk.view) || void 0 === ek ? void 0 : ek.state) === zk.Rd.Playing
        };
        return {
          sd: zk.ne,
          playbackMarkInTick: null !== (Tk = null === (wk = Gk.mark) || void 0 === wk ? void 0 : wk.inTick) && void 0 !== Tk ? Tk : null,
          startFailure: () => {
            const kk = uk();
            return null === kk ? "Another replay opened. Export it again from there." : Ik(kk) ? "Wait for the crop to finish, then export again." : null
          },
          fileName: () => {
            var kk, ek;
            return null !== (kk = null === (ek = uk()) || void 0 === ek ? void 0 : ek.fileName) && void 0 !== kk ? kk : null
          },
          playbackSpeed: () => {
            var kk, ek, Ck;
            return null !== (kk = null === (ek = uk()) || void 0 === ek || null === (Ck = ek.view) || void 0 === Ck ? void 0 : Ck.speed) && void 0 !== kk ? kk : 1
          },
          setPlaybackSpeed: kk => {
            var ek;
            null === (ek = uk()) || void 0 === ek || ek.setSpeed(kk)
          },
          play: () => {
            var kk;
            Jk = !1, Qk = Yk(), null === (kk = uk()) || void 0 === kk || kk.play()
          },
          pause: () => {
            var kk;
            null === (kk = uk()) || void 0 === kk || kk.pause()
          },
          seekToTick: kk => {
            var ek;
            null === (ek = uk()) || void 0 === ek || ek.seek(kk, !0)
          },
          seekSettled: () => new Promise((kk => {
            const ek = setInterval((() => {
              const Ck = uk();
              null === Ck ? (clearInterval(ek), kk()) : Ck.held.includes("seek") || (clearInterval(ek), setTimeout(kk, sk))
            }), Ek)
          })),
          isPlaying: () => {
            var kk, ek, Ck;
            return null !== Qk && null !== uk() && (!!Pk() || !Jk && (null !== (kk = null === (ek = uk()) || void 0 === ek || null === (Ck = ek.view) || void 0 === Ck ? void 0 : Ck.pd) && void 0 !== kk ? kk : 0) < Kk && Yk() - Qk < Dk)
          },
          watchPlayback: ek => {
            const Ck = kk.watchViewer((() => {
                Jk ||= null !== Qk && Pk(), ek()
              })),
              Xk = setTimeout(ek, Dk + 1);
            return () => {
              clearTimeout(Xk), Ck()
            }
          },
          playbackFailure: () => {
            var kk, ek;
            const Ck = uk();
            return null === Ck ? "The replay closed before the video finished." : (null !== (kk = null === (ek = Ck.view) || void 0 === ek ? void 0 : ek.pd) && void 0 !== kk ? kk : 0) >= Kk ? null : Jk ? "The replay stopped before the video finished." : "The replay didn't start playing."
          },
          canvas: () => Vk,
          closeViewer: () => {
            kk.requestViewer("close")
          },
          reopenViewer: () => {
            kk.requestViewer("open")
          },
          holdInput: hk.e
        }
      }(kk)))
    }
  },
  10978: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      d: () => wk,
      f: () => Sk,
      j: () => uk
    });
    const Xk = {
      reason: "matchNotKept"
    };

    function Sk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Xk.reason
    }
    const Tk = "replays/m/",
      wk = 7776e6,
      ik = "A-Za-z0-9_",
      Gk = new RegExp(`^${Tk.replace(/\//g,"\\/")}\\d{8}\\/[${ik}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Vk(kk) {
      return "string" === typeof kk && Gk.test(kk)
    }
    const Yk = /^[0-9A-Za-z_-]{1,24}$/;
    const dk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gk.source})|(${dk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function uk(kk) {
      return Vk(kk) || function(kk) {
        return "string" === typeof kk && dk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);