export const id = 120;
export const ids = [120];
export const modules = {
  6515: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Howl: () => QI.Howl,
      Howler: () => QI.Howler,
      musicOutput: () => kI,
      readyAudioContext: () => bI,
      whenAudioOutput: () => qI
    });
    var WI, QI = sI(6517),
      TI = sI(5379),
      eI = sI(6167);
    const gI = QI.Howler;

    function MI() {
      var II, RI;
      if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, eI.g)()) return;
      const sI = navigator.audioSession;
      let WI;
      "auto" === (null === sI || void 0 === sI ? void 0 : sI.type) && (sI.type = "ambient");
      try {
        WI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const QI = WI.createGain();
      QI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, WI.currentTime), QI.connect(WI.destination), gI.ctx = WI, gI.masterGain = QI, null === (RI = gI._setup) || void 0 === RI || RI.call(gI)
    }
    gI._mobileUnloaded = !0;
    const OI = gI.volume.bind(QI.Howler);
    gI.volume = function() {
      return MI(), OI(...arguments)
    };
    const lI = gI.mute.bind(QI.Howler);
    gI.mute = II => (MI(), lI(II));
    const AI = QI.Howl.prototype,
      cI = AI.init;
    AI.init = function(II) {
      return MI(), cI.call(this, II)
    };
    let zI = [];
    const JI = gI._setup;

    function qI(II) {
      gI.ctx && gI.masterGain ? II() : zI.push(II)
    }

    function XI() {
      for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, gI._releaseHtml5Audio(II)
      }
      for (const RI of gI._howls)
        if (!RI._webAudio)
          for (const sI of RI._getSoundIds()) {
            var II;
            const WI = null === (II = RI._soundById(sI)) || void 0 === II ? void 0 : II._node;
            WI && !WI._unlocked && (WI._unlocked = !0, WI.load())
          }
    }
    gI._setup = function() {
      if (null === JI || void 0 === JI || JI.call(this), gI.ctx && gI.masterGain && zI.length > 0) {
        const RI = zI;
        zI = [];
        for (const sI of RI) try {
          sI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, eI.g)() && (gI._unlockAudio = () => {
      const II = gI.ctx;
      if (gI._audioUnlocked || !II) return;
      gI.autoUnlock = !1;
      const RI = II.createBuffer(1, 1, 22050);
      gI._scratchBuffer = RI;
      const sI = new AbortController;
      let WI = "afterPaint";
      const QI = () => {
          var WI;
          if (gI._audioUnlocked) return;
          null === (WI = gI._autoResume) || void 0 === WI || WI.call(gI);
          const QI = II.createBufferSource();
          QI.buffer = RI, QI.connect(II.destination), QI.start(0), II.resume().catch((() => {})), QI.onended = () => {
            QI.disconnect(0), gI._audioUnlocked = !0, sI.abort();
            for (const II of gI._howls) II._emit("unlock")
          }
        },
        MI = () => {
          XI(), QI()
        },
        OI = RI => {
          if (XI(), "inTap" === WI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), QI()
          } else "afterPaint" === WI && (WI = "queued", (0, TI.c)(RI.timeStamp, (() => {
            WI = "inTap", QI()
          })))
        };
      for (const TI of ["touchstart", "touchend"]) document.addEventListener(TI, MI, {
        capture: !0,
        signal: sI.signal
      });
      for (const TI of eI.b) document.addEventListener(TI, OI, {
        capture: !0,
        signal: sI.signal
      })
    });
    let wI = 0;
    const EI = null === (WI = gI._autoSuspend) || void 0 === WI ? void 0 : WI.bind(QI.Howler);

    function kI() {
      bI();
      const {
        ctx: II,
        masterGain: RI
      } = gI;
      return II && RI ? {
        ctx: II,
        destination: RI,
        holdAwake: II => {
          var RI, sI;
          (wI += II ? 1 : -1, II) ? null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI): null === (sI = gI._autoSuspend) || void 0 === sI || sI.call(gI)
        },
        wake: () => {
          var RI;
          "running" !== II.state && (null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI), II.resume().catch((() => {})))
        }
      } : null
    }

    function bI() {
      var II;
      (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
    }
    EI && (gI._autoSuspend = () => wI > 0 ? QI.Howler : EI())
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);