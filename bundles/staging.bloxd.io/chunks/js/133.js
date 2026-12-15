export const id = 133;
export const ids = [129, 133];
export const modules = {
  41815: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      recoverAudio: () => dD
    });
    var kD = FD(6184),
      sD = FD(7616),
      UD = FD(6942);
    let xD = null;

    function dD(DD) {
      var JD;
      const FD = sD.howlerOutput.ctx;
      if (!FD) return;
      if (null === (JD = xD) || void 0 === JD || JD.abort(), xD = null, "hidden" !== document.visibilityState && ("running" === FD.state ? (0, sD.howlerResumed)() : (0, sD.resumeHowler)(), DD()), "running" === FD.state) return;
      const dD = new AbortController;
      xD = dD;
      const uD = DD => {
        "running" !== FD.state ? (0, kD.d)(DD.timeStamp, sD.resumeHowler) : dD.abort()
      };
      for (const kD of UD.f) document.addEventListener(kD, uD, {
        capture: !0,
        signal: dD.signal
      });
      FD.addEventListener("statechange", (() => {
        "running" === FD.state && dD.abort()
      }), {
        signal: dD.signal
      })
    }
  },
  7616: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      Howl: () => sD.Howl,
      Howler: () => sD.Howler,
      howlerOutput: () => uD,
      howlerResumed: () => qD,
      musicOutput: () => SD,
      readyAudioContext: () => cD,
      resumeHowler: () => nD,
      whenAudioOutput: () => rD
    });
    var kD, sD = FD(7620),
      UD = FD(6184),
      xD = FD(6942);
    const dD = sD.Howler,
      uD = dD;

    function pD() {
      var DD, JD;
      if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
      const FD = navigator.audioSession;
      let kD;
      "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
      try {
        kD = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sD = kD.createGain();
      sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
    }
    dD._mobileUnloaded = !0;
    const zD = dD.volume.bind(sD.Howler);
    dD.volume = function() {
      return pD(), zD(...arguments)
    };
    const jD = dD.mute.bind(sD.Howler);
    dD.mute = DD => (pD(), jD(DD));
    const tD = sD.Howl.prototype,
      eD = tD.init;
    tD.init = function(DD) {
      return pD(), eD.call(this, DD)
    };
    let yD = [];
    const hD = dD._setup;

    function rD(DD) {
      dD.ctx && dD.masterGain ? DD() : yD.push(DD)
    }

    function GD() {
      for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
        const DD = new Audio;
        DD._unlocked = !0, dD._releaseHtml5Audio(DD)
      }
      for (const JD of dD._howls)
        if (!JD._webAudio)
          for (const FD of JD._getSoundIds()) {
            var DD;
            const kD = null === (DD = JD._soundById(FD)) || void 0 === DD ? void 0 : DD._node;
            kD && !kD._unlocked && (kD._unlocked = !0, kD.load())
          }
    }
    dD._setup = function() {
      if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
        const JD = yD;
        yD = [];
        for (const FD of JD) try {
          FD()
        } catch (DD) {
          console.error("Audio output waiter failed", DD)
        }
      }
    }, (0, xD.l)() && (dD._unlockAudio = () => {
      const DD = dD.ctx;
      if (dD._audioUnlocked || !DD) return;
      dD.autoUnlock = !1;
      const JD = DD.createBuffer(1, 1, 22050);
      dD._scratchBuffer = JD;
      const FD = new AbortController;
      let kD = "afterPaint";
      const sD = () => {
          var kD;
          if (dD._audioUnlocked) return;
          null === (kD = dD._autoResume) || void 0 === kD || kD.call(dD);
          const sD = DD.createBufferSource();
          sD.buffer = JD, sD.connect(DD.destination), sD.start(0), DD.resume().catch((() => {})), sD.onended = () => {
            sD.disconnect(0), dD._audioUnlocked = !0, FD.abort();
            for (const DD of dD._howls) DD._emit("unlock")
          }
        },
        uD = () => {
          GD(), sD()
        },
        pD = JD => {
          if (GD(), "inTap" === kD) {
            if ("running" === DD.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
          } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
            kD = "inTap", sD()
          })))
        };
      for (const UD of ["touchstart", "touchend"]) document.addEventListener(UD, uD, {
        capture: !0,
        signal: FD.signal
      });
      for (const UD of xD.b) document.addEventListener(UD, pD, {
        capture: !0,
        signal: FD.signal
      })
    });
    let BD = 0;
    const LD = null === (kD = dD._autoSuspend) || void 0 === kD ? void 0 : kD.bind(sD.Howler);

    function SD() {
      cD();
      const {
        ctx: DD,
        masterGain: JD
      } = dD;
      return DD && JD ? {
        ctx: DD,
        destination: JD,
        holdAwake: DD => {
          var JD, FD;
          (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
        },
        sleep: () => {
          var JD;
          if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
          fD(), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD);
          const FD = dD._suspendTimer;
          if (null === FD || void 0 === FD) return;
          clearTimeout(FD), dD._suspendTimer = null, dD.state = "suspending";
          const kD = () => {
            var DD, JD;
            (dD.state = "suspended", dD._resumeAfterSuspend) && (delete dD._resumeAfterSuspend, null === (DD = dD._autoResume) || void 0 === DD || DD.call(dD), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD))
          };
          DD.suspend().then(kD, kD)
        },
        wake: nD
      } : null
    }

    function fD() {
      dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
    }

    function nD() {
      const DD = dD.ctx;
      if (DD && "running" !== DD.state) {
        if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
        fD(), DD.resume().then(ID, (() => {}))
      }
    }

    function qD() {
      "suspending" !== dD.state ? ID() : dD._resumeAfterSuspend = !0
    }

    function ID() {
      var DD;
      dD.state = "running";
      for (const JD of dD._howls) JD._emit("resume");
      null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
    }

    function cD() {
      var DD;
      (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
    }
    LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
      console.error("Button click sound failed to load", DD)
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);