export const id = 126;
export const ids = [123, 126];
export const modules = {
  40495: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      recoverAudio: () => KN
    });
    var tN = eN(5911),
      ON = eN(7287),
      VN = eN(6675);
    let uN = null;

    function KN(NN) {
      var nN;
      const eN = ON.howlerOutput.ctx;
      if (!eN) return;
      if (null === (nN = uN) || void 0 === nN || nN.abort(), uN = null, "hidden" !== document.visibilityState && ("running" === eN.state ? (0, ON.howlerResumed)() : (0, ON.resumeHowler)(), NN()), "running" === eN.state) return;
      const KN = new AbortController;
      uN = KN;
      const HN = NN => {
        "running" !== eN.state ? (0, tN.b)(NN.timeStamp, ON.resumeHowler) : KN.abort()
      };
      for (const tN of VN.c) document.addEventListener(tN, HN, {
        capture: !0,
        signal: KN.signal
      });
      eN.addEventListener("statechange", (() => {
        "running" === eN.state && KN.abort()
      }), {
        signal: KN.signal
      })
    }
  },
  7287: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Howl: () => ON.Howl,
      Howler: () => ON.Howler,
      howlerOutput: () => HN,
      howlerResumed: () => iN,
      musicOutput: () => YN,
      readyAudioContext: () => ZN,
      resumeHowler: () => JN,
      whenAudioOutput: () => TN
    });
    var tN, ON = eN(7289),
      VN = eN(5911),
      uN = eN(6675);
    const KN = ON.Howler,
      HN = KN;

    function FN() {
      var NN, nN;
      if (KN.ctx || !KN.usingWebAudio || "undefined" === typeof AudioContext || !(0, uN.j)()) return;
      const eN = navigator.audioSession;
      let tN;
      "auto" === (null === eN || void 0 === eN ? void 0 : eN.type) && (eN.type = "ambient");
      try {
        tN = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ON = tN.createGain();
      ON.gain.setValueAtTime(KN._muted ? 0 : null !== (NN = KN._volume) && void 0 !== NN ? NN : 1, tN.currentTime), ON.connect(tN.destination), KN.ctx = tN, KN.masterGain = ON, null === (nN = KN._setup) || void 0 === nN || nN.call(KN)
    }
    KN._mobileUnloaded = !0;
    const fN = KN.volume.bind(ON.Howler);
    KN.volume = function() {
      return FN(), fN(...arguments)
    };
    const rN = KN.mute.bind(ON.Howler);
    KN.mute = NN => (FN(), rN(NN));
    const dN = ON.Howl.prototype,
      LN = dN.init;
    dN.init = function(NN) {
      return FN(), LN.call(this, NN)
    };
    let BN = [];
    const jN = KN._setup;

    function TN(NN) {
      KN.ctx && KN.masterGain ? NN() : BN.push(NN)
    }

    function hN() {
      for (; KN._html5AudioPool.length < KN.html5PoolSize;) {
        const NN = new Audio;
        NN._unlocked = !0, KN._releaseHtml5Audio(NN)
      }
      for (const nN of KN._howls)
        if (!nN._webAudio)
          for (const eN of nN._getSoundIds()) {
            var NN;
            const tN = null === (NN = nN._soundById(eN)) || void 0 === NN ? void 0 : NN._node;
            tN && !tN._unlocked && (tN._unlocked = !0, tN.load())
          }
    }
    KN._setup = function() {
      if (null === jN || void 0 === jN || jN.call(this), KN.ctx && KN.masterGain && BN.length > 0) {
        const nN = BN;
        BN = [];
        for (const eN of nN) try {
          eN()
        } catch (NN) {
          console.error("Audio output waiter failed", NN)
        }
      }
    }, (0, uN.j)() && (KN._unlockAudio = () => {
      const NN = KN.ctx;
      if (KN._audioUnlocked || !NN) return;
      KN.autoUnlock = !1;
      const nN = NN.createBuffer(1, 1, 22050);
      KN._scratchBuffer = nN;
      const eN = new AbortController;
      let tN = "afterPaint";
      const ON = () => {
          var tN;
          if (KN._audioUnlocked) return;
          null === (tN = KN._autoResume) || void 0 === tN || tN.call(KN);
          const ON = NN.createBufferSource();
          ON.buffer = nN, ON.connect(NN.destination), ON.start(0), NN.resume().catch((() => {})), ON.onended = () => {
            ON.disconnect(0), KN._audioUnlocked = !0, eN.abort();
            for (const NN of KN._howls) NN._emit("unlock")
          }
        },
        HN = () => {
          hN(), ON()
        },
        FN = nN => {
          if (hN(), "inTap" === tN) {
            if ("running" === NN.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ON()
          } else "afterPaint" === tN && (tN = "queued", (0, VN.b)(nN.timeStamp, (() => {
            tN = "inTap", ON()
          })))
        };
      for (const VN of ["touchstart", "touchend"]) document.addEventListener(VN, HN, {
        capture: !0,
        signal: eN.signal
      });
      for (const VN of uN.b) document.addEventListener(VN, FN, {
        capture: !0,
        signal: eN.signal
      })
    });
    let RN = 0;
    const XN = null === (tN = KN._autoSuspend) || void 0 === tN ? void 0 : tN.bind(ON.Howler);

    function YN() {
      ZN();
      const {
        ctx: NN,
        masterGain: nN
      } = KN;
      return NN && nN ? {
        ctx: NN,
        destination: nN,
        holdAwake: NN => {
          var nN, eN;
          (RN += NN ? 1 : -1, NN) ? null === (nN = KN._autoResume) || void 0 === nN || nN.call(KN): null === (eN = KN._autoSuspend) || void 0 === eN || eN.call(KN)
        },
        sleep: () => {
          var nN;
          if (RN > 0 || "suspending" === KN.state || "running" !== NN.state) return;
          gN(), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN);
          const eN = KN._suspendTimer;
          if (null === eN || void 0 === eN) return;
          clearTimeout(eN), KN._suspendTimer = null, KN.state = "suspending";
          const tN = () => {
            var NN, nN;
            (KN.state = "suspended", KN._resumeAfterSuspend) && (delete KN._resumeAfterSuspend, null === (NN = KN._autoResume) || void 0 === NN || NN.call(KN), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN))
          };
          NN.suspend().then(tN, tN)
        },
        wake: JN
      } : null
    }

    function gN() {
      KN._suspendTimer && (clearTimeout(KN._suspendTimer), KN._suspendTimer = null)
    }

    function JN() {
      const NN = KN.ctx;
      if (NN && "running" !== NN.state) {
        if ("suspending" === KN.state) return KN._resumeAfterSuspend = !0, void NN.resume().catch((() => {}));
        gN(), NN.resume().then(wN, (() => {}))
      }
    }

    function iN() {
      "suspending" !== KN.state ? wN() : KN._resumeAfterSuspend = !0
    }

    function wN() {
      var NN;
      KN.state = "running";
      for (const nN of KN._howls) nN._emit("resume");
      null === (NN = KN._autoSuspend) || void 0 === NN || NN.call(KN)
    }

    function ZN() {
      var NN;
      (KN.volume(), KN.ctx && KN.autoUnlock) && (null === (NN = KN._unlockAudio) || void 0 === NN || NN.call(KN))
    }
    XN && (KN._autoSuspend = () => RN > 0 ? ON.Howler : XN())
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);