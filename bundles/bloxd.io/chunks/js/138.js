export const id = 138;
export const ids = [134, 138];
export const modules = {
  42171: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      recoverAudio: () => KU
    });
    var nU = eU(2207),
      FU = eU(8051),
      OU = eU(7371);
    let pU = null;

    function KU(UU) {
      var jU;
      const eU = FU.howlerOutput.ctx;
      if (!eU) return;
      if (null === (jU = pU) || void 0 === jU || jU.abort(), pU = null, "hidden" !== document.visibilityState && ("running" === eU.state ? (0, FU.howlerResumed)() : (0, FU.resumeHowler)(), UU()), "running" === eU.state) return;
      const KU = new AbortController;
      pU = KU;
      const TU = UU => {
        "running" !== eU.state ? (0, nU.e)(UU.timeStamp, FU.resumeHowler) : KU.abort()
      };
      for (const nU of OU.i) document.addEventListener(nU, TU, {
        capture: !0,
        signal: KU.signal
      });
      eU.addEventListener("statechange", (() => {
        "running" === eU.state && KU.abort()
      }), {
        signal: KU.signal
      })
    }
  },
  8051: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      Howl: () => FU.Howl,
      Howler: () => FU.Howler,
      howlerOutput: () => TU,
      howlerResumed: () => LU,
      musicOutput: () => HU,
      readyAudioContext: () => cU,
      resumeHowler: () => RU,
      whenAudioOutput: () => aU
    });
    var nU, FU = eU(8058),
      OU = eU(2207),
      pU = eU(7371);
    const KU = FU.Howler,
      TU = KU;

    function wU() {
      var UU, jU;
      if (KU.ctx || !KU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.o)()) return;
      const eU = navigator.audioSession;
      let nU;
      "auto" === (null === eU || void 0 === eU ? void 0 : eU.type) && (eU.type = "ambient");
      try {
        nU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const FU = nU.createGain();
      FU.gain.setValueAtTime(KU._muted ? 0 : null !== (UU = KU._volume) && void 0 !== UU ? UU : 1, nU.currentTime), FU.connect(nU.destination), KU.ctx = nU, KU.masterGain = FU, null === (jU = KU._setup) || void 0 === jU || jU.call(KU)
    }
    KU._mobileUnloaded = !0;
    const qU = KU.volume.bind(FU.Howler);
    KU.volume = function() {
      return wU(), qU(...arguments)
    };
    const uU = KU.mute.bind(FU.Howler);
    KU.mute = UU => (wU(), uU(UU));
    const AU = FU.Howl.prototype,
      lU = AU.init;
    AU.init = function(UU) {
      return wU(), lU.call(this, UU)
    };
    let JU = [];
    const WU = KU._setup;

    function aU(UU) {
      KU.ctx && KU.masterGain ? UU() : JU.push(UU)
    }

    function zU() {
      for (; KU._html5AudioPool.length < KU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, KU._releaseHtml5Audio(UU)
      }
      for (const jU of KU._howls)
        if (!jU._webAudio)
          for (const eU of jU._getSoundIds()) {
            var UU;
            const nU = null === (UU = jU._soundById(eU)) || void 0 === UU ? void 0 : UU._node;
            nU && !nU._unlocked && (nU._unlocked = !0, nU.load())
          }
    }
    KU._setup = function() {
      if (null === WU || void 0 === WU || WU.call(this), KU.ctx && KU.masterGain && JU.length > 0) {
        const jU = JU;
        JU = [];
        for (const eU of jU) try {
          eU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, pU.o)() && (KU._unlockAudio = () => {
      const UU = KU.ctx;
      if (KU._audioUnlocked || !UU) return;
      KU.autoUnlock = !1;
      const jU = UU.createBuffer(1, 1, 22050);
      KU._scratchBuffer = jU;
      const eU = new AbortController;
      let nU = "afterPaint";
      const FU = () => {
          var nU;
          if (KU._audioUnlocked) return;
          null === (nU = KU._autoResume) || void 0 === nU || nU.call(KU);
          const FU = UU.createBufferSource();
          FU.buffer = jU, FU.connect(UU.destination), FU.start(0), UU.resume().catch((() => {})), FU.onended = () => {
            FU.disconnect(0), KU._audioUnlocked = !0, eU.abort();
            for (const UU of KU._howls) UU._emit("unlock")
          }
        },
        TU = () => {
          zU(), FU()
        },
        wU = jU => {
          if (zU(), "inTap" === nU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), FU()
          } else "afterPaint" === nU && (nU = "queued", (0, OU.e)(jU.timeStamp, (() => {
            nU = "inTap", FU()
          })))
        };
      for (const OU of ["touchstart", "touchend"]) document.addEventListener(OU, TU, {
        capture: !0,
        signal: eU.signal
      });
      for (const OU of pU.e) document.addEventListener(OU, wU, {
        capture: !0,
        signal: eU.signal
      })
    });
    let fU = 0;
    const tU = null === (nU = KU._autoSuspend) || void 0 === nU ? void 0 : nU.bind(FU.Howler);

    function HU() {
      cU();
      const {
        ctx: UU,
        masterGain: jU
      } = KU;
      return UU && jU ? {
        ctx: UU,
        destination: jU,
        holdAwake: UU => {
          var jU, eU;
          (fU += UU ? 1 : -1, UU) ? null === (jU = KU._autoResume) || void 0 === jU || jU.call(KU): null === (eU = KU._autoSuspend) || void 0 === eU || eU.call(KU)
        },
        sleep: () => {
          var jU;
          if (fU > 0 || "suspending" === KU.state || "running" !== UU.state) return;
          DU(), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU);
          const eU = KU._suspendTimer;
          if (null === eU || void 0 === eU) return;
          clearTimeout(eU), KU._suspendTimer = null, KU.state = "suspending";
          const nU = () => {
            var UU, jU;
            (KU.state = "suspended", KU._resumeAfterSuspend) && (delete KU._resumeAfterSuspend, null === (UU = KU._autoResume) || void 0 === UU || UU.call(KU), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU))
          };
          UU.suspend().then(nU, nU)
        },
        wake: RU
      } : null
    }

    function DU() {
      KU._suspendTimer && (clearTimeout(KU._suspendTimer), KU._suspendTimer = null)
    }

    function RU() {
      const UU = KU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === KU.state) return KU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        DU(), UU.resume().then(SU, (() => {}))
      }
    }

    function LU() {
      "suspending" !== KU.state ? SU() : KU._resumeAfterSuspend = !0
    }

    function SU() {
      var UU;
      KU.state = "running";
      for (const jU of KU._howls) jU._emit("resume");
      null === (UU = KU._autoSuspend) || void 0 === UU || UU.call(KU)
    }

    function cU() {
      var UU;
      (KU.volume(), KU.ctx && KU.autoUnlock) && (null === (UU = KU._unlockAudio) || void 0 === UU || UU.call(KU))
    }
    tU && (KU._autoSuspend = () => fU > 0 ? FU.Howler : tU()), Promise.all([eU.e(262), eU.e(261)]).then((() => eU(13536))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);