export const id = 136;
export const ids = [132, 136];
export const modules = {
  42164: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      recoverAudio: () => gI
    });
    var pI = iI(6468),
      rI = iI(7927),
      mI = iI(7280);
    let EI = null;

    function gI(II) {
      var JI;
      const iI = rI.howlerOutput.ctx;
      if (!iI) return;
      if (null === (JI = EI) || void 0 === JI || JI.abort(), EI = null, "hidden" !== document.visibilityState && ("running" === iI.state ? (0, rI.howlerResumed)() : (0, rI.resumeHowler)(), II()), "running" === iI.state) return;
      const gI = new AbortController;
      EI = gI;
      const wI = II => {
        "running" !== iI.state ? (0, pI.e)(II.timeStamp, rI.resumeHowler) : gI.abort()
      };
      for (const pI of mI.f) document.addEventListener(pI, wI, {
        capture: !0,
        signal: gI.signal
      });
      iI.addEventListener("statechange", (() => {
        "running" === iI.state && gI.abort()
      }), {
        signal: gI.signal
      })
    }
  },
  7927: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      Howl: () => rI.Howl,
      Howler: () => rI.Howler,
      howlerOutput: () => wI,
      howlerResumed: () => yI,
      musicOutput: () => hI,
      readyAudioContext: () => nI,
      resumeHowler: () => KI,
      whenAudioOutput: () => LI
    });
    var pI, rI = iI(7931),
      mI = iI(6468),
      EI = iI(7280);
    const gI = rI.Howler,
      wI = gI;

    function MI() {
      var II, JI;
      if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
      const iI = navigator.audioSession;
      let pI;
      "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
      try {
        pI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const rI = pI.createGain();
      rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
    }
    gI._mobileUnloaded = !0;
    const uI = gI.volume.bind(rI.Howler);
    gI.volume = function() {
      return MI(), uI(...arguments)
    };
    const xI = gI.mute.bind(rI.Howler);
    gI.mute = II => (MI(), xI(II));
    const kI = rI.Howl.prototype,
      eI = kI.init;
    kI.init = function(II) {
      return MI(), eI.call(this, II)
    };
    let PI = [];
    const DI = gI._setup;

    function LI(II) {
      gI.ctx && gI.masterGain ? II() : PI.push(II)
    }

    function XI() {
      for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, gI._releaseHtml5Audio(II)
      }
      for (const JI of gI._howls)
        if (!JI._webAudio)
          for (const iI of JI._getSoundIds()) {
            var II;
            const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
            pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
          }
    }
    gI._setup = function() {
      if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
        const JI = PI;
        PI = [];
        for (const iI of JI) try {
          iI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, EI.k)() && (gI._unlockAudio = () => {
      const II = gI.ctx;
      if (gI._audioUnlocked || !II) return;
      gI.autoUnlock = !1;
      const JI = II.createBuffer(1, 1, 22050);
      gI._scratchBuffer = JI;
      const iI = new AbortController;
      let pI = "afterPaint";
      const rI = () => {
          var pI;
          if (gI._audioUnlocked) return;
          null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
          const rI = II.createBufferSource();
          rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
            rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
            for (const II of gI._howls) II._emit("unlock")
          }
        },
        wI = () => {
          XI(), rI()
        },
        MI = JI => {
          if (XI(), "inTap" === pI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rI()
          } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
            pI = "inTap", rI()
          })))
        };
      for (const mI of ["touchstart", "touchend"]) document.addEventListener(mI, wI, {
        capture: !0,
        signal: iI.signal
      });
      for (const mI of EI.c) document.addEventListener(mI, MI, {
        capture: !0,
        signal: iI.signal
      })
    });
    let HI = 0;
    const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);

    function hI() {
      nI();
      const {
        ctx: II,
        masterGain: JI
      } = gI;
      return II && JI ? {
        ctx: II,
        destination: JI,
        holdAwake: II => {
          var JI, iI;
          (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
        },
        sleep: () => {
          var JI;
          if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
          ZI(), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI);
          const iI = gI._suspendTimer;
          if (null === iI || void 0 === iI) return;
          clearTimeout(iI), gI._suspendTimer = null, gI.state = "suspending";
          const pI = () => {
            var II, JI;
            (gI.state = "suspended", gI._resumeAfterSuspend) && (delete gI._resumeAfterSuspend, null === (II = gI._autoResume) || void 0 === II || II.call(gI), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI))
          };
          II.suspend().then(pI, pI)
        },
        wake: KI
      } : null
    }

    function ZI() {
      gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
    }

    function KI() {
      const II = gI.ctx;
      if (II && "running" !== II.state) {
        if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
        ZI(), II.resume().then(cI, (() => {}))
      }
    }

    function yI() {
      "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
    }

    function cI() {
      var II;
      gI.state = "running";
      for (const JI of gI._howls) JI._emit("resume");
      null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
    }

    function nI() {
      var II;
      (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
    }
    qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
      console.error("Button click sound failed to load", II)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);