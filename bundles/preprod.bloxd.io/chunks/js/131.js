export const id = 131;
export const ids = [127, 131];
export const modules = {
  40189: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      recoverAudio: () => YT
    });
    var dT = NT(5962),
      yT = NT(7311),
      rT = NT(6704);
    let xT = null;

    function YT(TT) {
      var wT;
      const NT = yT.howlerOutput.ctx;
      if (!NT) return;
      if (null === (wT = xT) || void 0 === wT || wT.abort(), xT = null, "hidden" !== document.visibilityState && ("running" === NT.state ? (0, yT.howlerResumed)() : (0, yT.resumeHowler)(), TT()), "running" === NT.state) return;
      const YT = new AbortController;
      xT = YT;
      const GT = TT => {
        "running" !== NT.state ? (0, dT.e)(TT.timeStamp, yT.resumeHowler) : YT.abort()
      };
      for (const dT of rT.f) document.addEventListener(dT, GT, {
        capture: !0,
        signal: YT.signal
      });
      NT.addEventListener("statechange", (() => {
        "running" === NT.state && YT.abort()
      }), {
        signal: YT.signal
      })
    }
  },
  7311: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Howl: () => yT.Howl,
      Howler: () => yT.Howler,
      howlerOutput: () => GT,
      howlerResumed: () => kT,
      musicOutput: () => MT,
      readyAudioContext: () => UT,
      resumeHowler: () => fT,
      whenAudioOutput: () => RT
    });
    var dT, yT = NT(7314),
      rT = NT(5962),
      xT = NT(6704);
    const YT = yT.Howler,
      GT = YT;

    function oT() {
      var TT, wT;
      if (YT.ctx || !YT.usingWebAudio || "undefined" === typeof AudioContext || !(0, xT.j)()) return;
      const NT = navigator.audioSession;
      let dT;
      "auto" === (null === NT || void 0 === NT ? void 0 : NT.type) && (NT.type = "ambient");
      try {
        dT = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const yT = dT.createGain();
      yT.gain.setValueAtTime(YT._muted ? 0 : null !== (TT = YT._volume) && void 0 !== TT ? TT : 1, dT.currentTime), yT.connect(dT.destination), YT.ctx = dT, YT.masterGain = yT, null === (wT = YT._setup) || void 0 === wT || wT.call(YT)
    }
    YT._mobileUnloaded = !0;
    const VT = YT.volume.bind(yT.Howler);
    YT.volume = function() {
      return oT(), VT(...arguments)
    };
    const hT = YT.mute.bind(yT.Howler);
    YT.mute = TT => (oT(), hT(TT));
    const mT = yT.Howl.prototype,
      WT = mT.init;
    mT.init = function(TT) {
      return oT(), WT.call(this, TT)
    };
    let BT = [];
    const FT = YT._setup;

    function RT(TT) {
      YT.ctx && YT.masterGain ? TT() : BT.push(TT)
    }

    function ST() {
      for (; YT._html5AudioPool.length < YT.html5PoolSize;) {
        const TT = new Audio;
        TT._unlocked = !0, YT._releaseHtml5Audio(TT)
      }
      for (const wT of YT._howls)
        if (!wT._webAudio)
          for (const NT of wT._getSoundIds()) {
            var TT;
            const dT = null === (TT = wT._soundById(NT)) || void 0 === TT ? void 0 : TT._node;
            dT && !dT._unlocked && (dT._unlocked = !0, dT.load())
          }
    }
    YT._setup = function() {
      if (null === FT || void 0 === FT || FT.call(this), YT.ctx && YT.masterGain && BT.length > 0) {
        const wT = BT;
        BT = [];
        for (const NT of wT) try {
          NT()
        } catch (TT) {
          console.error("Audio output waiter failed", TT)
        }
      }
    }, (0, xT.j)() && (YT._unlockAudio = () => {
      const TT = YT.ctx;
      if (YT._audioUnlocked || !TT) return;
      YT.autoUnlock = !1;
      const wT = TT.createBuffer(1, 1, 22050);
      YT._scratchBuffer = wT;
      const NT = new AbortController;
      let dT = "afterPaint";
      const yT = () => {
          var dT;
          if (YT._audioUnlocked) return;
          null === (dT = YT._autoResume) || void 0 === dT || dT.call(YT);
          const yT = TT.createBufferSource();
          yT.buffer = wT, yT.connect(TT.destination), yT.start(0), TT.resume().catch((() => {})), yT.onended = () => {
            yT.disconnect(0), YT._audioUnlocked = !0, NT.abort();
            for (const TT of YT._howls) TT._emit("unlock")
          }
        },
        GT = () => {
          ST(), yT()
        },
        oT = wT => {
          if (ST(), "inTap" === dT) {
            if ("running" === TT.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), yT()
          } else "afterPaint" === dT && (dT = "queued", (0, rT.e)(wT.timeStamp, (() => {
            dT = "inTap", yT()
          })))
        };
      for (const rT of ["touchstart", "touchend"]) document.addEventListener(rT, GT, {
        capture: !0,
        signal: NT.signal
      });
      for (const rT of xT.c) document.addEventListener(rT, oT, {
        capture: !0,
        signal: NT.signal
      })
    });
    let AT = 0;
    const DT = null === (dT = YT._autoSuspend) || void 0 === dT ? void 0 : dT.bind(yT.Howler);

    function MT() {
      UT();
      const {
        ctx: TT,
        masterGain: wT
      } = YT;
      return TT && wT ? {
        ctx: TT,
        destination: wT,
        holdAwake: TT => {
          var wT, NT;
          (AT += TT ? 1 : -1, TT) ? null === (wT = YT._autoResume) || void 0 === wT || wT.call(YT): null === (NT = YT._autoSuspend) || void 0 === NT || NT.call(YT)
        },
        sleep: () => {
          var wT;
          if (AT > 0 || "suspending" === YT.state || "running" !== TT.state) return;
          uT(), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT);
          const NT = YT._suspendTimer;
          if (null === NT || void 0 === NT) return;
          clearTimeout(NT), YT._suspendTimer = null, YT.state = "suspending";
          const dT = () => {
            var TT, wT;
            (YT.state = "suspended", YT._resumeAfterSuspend) && (delete YT._resumeAfterSuspend, null === (TT = YT._autoResume) || void 0 === TT || TT.call(YT), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT))
          };
          TT.suspend().then(dT, dT)
        },
        wake: fT
      } : null
    }

    function uT() {
      YT._suspendTimer && (clearTimeout(YT._suspendTimer), YT._suspendTimer = null)
    }

    function fT() {
      const TT = YT.ctx;
      if (TT && "running" !== TT.state) {
        if ("suspending" === YT.state) return YT._resumeAfterSuspend = !0, void TT.resume().catch((() => {}));
        uT(), TT.resume().then(XT, (() => {}))
      }
    }

    function kT() {
      "suspending" !== YT.state ? XT() : YT._resumeAfterSuspend = !0
    }

    function XT() {
      var TT;
      YT.state = "running";
      for (const wT of YT._howls) wT._emit("resume");
      null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
    }

    function UT() {
      var TT;
      (YT.volume(), YT.ctx && YT.autoUnlock) && (null === (TT = YT._unlockAudio) || void 0 === TT || TT.call(YT))
    }
    DT && (YT._autoSuspend = () => AT > 0 ? yT.Howler : DT()), Promise.all([NT.e(239), NT.e(238)]).then((() => NT(12041))).catch((TT => {
      console.error("Button click sound failed to load", TT)
    }))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);