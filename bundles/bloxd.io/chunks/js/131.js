export const id = 131;
export const ids = [127, 131];
export const modules = {
  41099: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      recoverAudio: () => dO
    });
    var kO = EO(5947),
      LO = EO(7338),
      zO = EO(6713);
    let nO = null;

    function dO(OO) {
      var yO;
      const EO = LO.howlerOutput.ctx;
      if (!EO) return;
      if (null === (yO = nO) || void 0 === yO || yO.abort(), nO = null, "hidden" !== document.visibilityState && ("running" === EO.state ? (0, LO.howlerResumed)() : (0, LO.resumeHowler)(), OO()), "running" === EO.state) return;
      const dO = new AbortController;
      nO = dO;
      const BO = OO => {
        "running" !== EO.state ? (0, kO.b)(OO.timeStamp, LO.resumeHowler) : dO.abort()
      };
      for (const kO of zO.h) document.addEventListener(kO, BO, {
        capture: !0,
        signal: dO.signal
      });
      EO.addEventListener("statechange", (() => {
        "running" === EO.state && dO.abort()
      }), {
        signal: dO.signal
      })
    }
  },
  7338: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      Howl: () => LO.Howl,
      Howler: () => LO.Howler,
      howlerOutput: () => BO,
      howlerResumed: () => fO,
      musicOutput: () => KO,
      readyAudioContext: () => ZO,
      resumeHowler: () => FO,
      whenAudioOutput: () => bO
    });
    var kO, LO = EO(7344),
      zO = EO(5947),
      nO = EO(6713);
    const dO = LO.Howler,
      BO = dO;

    function HO() {
      var OO, yO;
      if (dO.ctx || !dO.usingWebAudio || "undefined" === typeof AudioContext || !(0, nO.n)()) return;
      const EO = navigator.audioSession;
      let kO;
      "auto" === (null === EO || void 0 === EO ? void 0 : EO.type) && (EO.type = "ambient");
      try {
        kO = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const LO = kO.createGain();
      LO.gain.setValueAtTime(dO._muted ? 0 : null !== (OO = dO._volume) && void 0 !== OO ? OO : 1, kO.currentTime), LO.connect(kO.destination), dO.ctx = kO, dO.masterGain = LO, null === (yO = dO._setup) || void 0 === yO || yO.call(dO)
    }
    dO._mobileUnloaded = !0;
    const QO = dO.volume.bind(LO.Howler);
    dO.volume = function() {
      return HO(), QO(...arguments)
    };
    const hO = dO.mute.bind(LO.Howler);
    dO.mute = OO => (HO(), hO(OO));
    const VO = LO.Howl.prototype,
      tO = VO.init;
    VO.init = function(OO) {
      return HO(), tO.call(this, OO)
    };
    let gO = [];
    const wO = dO._setup;

    function bO(OO) {
      dO.ctx && dO.masterGain ? OO() : gO.push(OO)
    }

    function DO() {
      for (; dO._html5AudioPool.length < dO.html5PoolSize;) {
        const OO = new Audio;
        OO._unlocked = !0, dO._releaseHtml5Audio(OO)
      }
      for (const yO of dO._howls)
        if (!yO._webAudio)
          for (const EO of yO._getSoundIds()) {
            var OO;
            const kO = null === (OO = yO._soundById(EO)) || void 0 === OO ? void 0 : OO._node;
            kO && !kO._unlocked && (kO._unlocked = !0, kO.load())
          }
    }
    dO._setup = function() {
      if (null === wO || void 0 === wO || wO.call(this), dO.ctx && dO.masterGain && gO.length > 0) {
        const yO = gO;
        gO = [];
        for (const EO of yO) try {
          EO()
        } catch (OO) {
          console.error("Audio output waiter failed", OO)
        }
      }
    }, (0, nO.n)() && (dO._unlockAudio = () => {
      const OO = dO.ctx;
      if (dO._audioUnlocked || !OO) return;
      dO.autoUnlock = !1;
      const yO = OO.createBuffer(1, 1, 22050);
      dO._scratchBuffer = yO;
      const EO = new AbortController;
      let kO = "afterPaint";
      const LO = () => {
          var kO;
          if (dO._audioUnlocked) return;
          null === (kO = dO._autoResume) || void 0 === kO || kO.call(dO);
          const LO = OO.createBufferSource();
          LO.buffer = yO, LO.connect(OO.destination), LO.start(0), OO.resume().catch((() => {})), LO.onended = () => {
            LO.disconnect(0), dO._audioUnlocked = !0, EO.abort();
            for (const OO of dO._howls) OO._emit("unlock")
          }
        },
        BO = () => {
          DO(), LO()
        },
        HO = yO => {
          if (DO(), "inTap" === kO) {
            if ("running" === OO.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), LO()
          } else "afterPaint" === kO && (kO = "queued", (0, zO.b)(yO.timeStamp, (() => {
            kO = "inTap", LO()
          })))
        };
      for (const zO of ["touchstart", "touchend"]) document.addEventListener(zO, BO, {
        capture: !0,
        signal: EO.signal
      });
      for (const zO of nO.e) document.addEventListener(zO, HO, {
        capture: !0,
        signal: EO.signal
      })
    });
    let UO = 0;
    const RO = null === (kO = dO._autoSuspend) || void 0 === kO ? void 0 : kO.bind(LO.Howler);

    function KO() {
      ZO();
      const {
        ctx: OO,
        masterGain: yO
      } = dO;
      return OO && yO ? {
        ctx: OO,
        destination: yO,
        holdAwake: OO => {
          var yO, EO;
          (UO += OO ? 1 : -1, OO) ? null === (yO = dO._autoResume) || void 0 === yO || yO.call(dO): null === (EO = dO._autoSuspend) || void 0 === EO || EO.call(dO)
        },
        sleep: () => {
          var yO;
          if (UO > 0 || "suspending" === dO.state || "running" !== OO.state) return;
          cO(), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO);
          const EO = dO._suspendTimer;
          if (null === EO || void 0 === EO) return;
          clearTimeout(EO), dO._suspendTimer = null, dO.state = "suspending";
          const kO = () => {
            var OO, yO;
            (dO.state = "suspended", dO._resumeAfterSuspend) && (delete dO._resumeAfterSuspend, null === (OO = dO._autoResume) || void 0 === OO || OO.call(dO), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO))
          };
          OO.suspend().then(kO, kO)
        },
        wake: FO
      } : null
    }

    function cO() {
      dO._suspendTimer && (clearTimeout(dO._suspendTimer), dO._suspendTimer = null)
    }

    function FO() {
      const OO = dO.ctx;
      if (OO && "running" !== OO.state) {
        if ("suspending" === dO.state) return dO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
        cO(), OO.resume().then(GO, (() => {}))
      }
    }

    function fO() {
      "suspending" !== dO.state ? GO() : dO._resumeAfterSuspend = !0
    }

    function GO() {
      var OO;
      dO.state = "running";
      for (const yO of dO._howls) yO._emit("resume");
      null === (OO = dO._autoSuspend) || void 0 === OO || OO.call(dO)
    }

    function ZO() {
      var OO;
      (dO.volume(), dO.ctx && dO.autoUnlock) && (null === (OO = dO._unlockAudio) || void 0 === OO || OO.call(dO))
    }
    RO && (dO._autoSuspend = () => UO > 0 ? LO.Howler : RO()), Promise.all([EO.e(241), EO.e(240)]).then((() => EO(12267))).catch((OO => {
      console.error("Button click sound failed to load", OO)
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);