export const id = 120;
export const ids = [120];
export const modules = {
  6491: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Howl: () => aU.Howl,
      Howler: () => aU.Howler,
      musicOutput: () => CU,
      readyAudioContext: () => vU,
      whenAudioOutput: () => LU
    });
    var tU, aU = FU(6493),
      gU = FU(5441),
      pU = FU(6183);
    const nU = aU.Howler;

    function NU() {
      var UU, uU;
      if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
      const FU = navigator.audioSession;
      let tU;
      "auto" === (null === FU || void 0 === FU ? void 0 : FU.type) && (FU.type = "ambient");
      try {
        tU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aU = tU.createGain();
      aU.gain.setValueAtTime(nU._muted ? 0 : null !== (UU = nU._volume) && void 0 !== UU ? UU : 1, tU.currentTime), aU.connect(tU.destination), nU.ctx = tU, nU.masterGain = aU, null === (uU = nU._setup) || void 0 === uU || uU.call(nU)
    }
    nU._mobileUnloaded = !0;
    const dU = nU.volume.bind(aU.Howler);
    nU.volume = function() {
      return NU(), dU(...arguments)
    };
    const AU = nU.mute.bind(aU.Howler);
    nU.mute = UU => (NU(), AU(UU));
    const oU = aU.Howl.prototype,
      WU = oU.init;
    oU.init = function(UU) {
      return NU(), WU.call(this, UU)
    };
    let KU = [];
    const xU = nU._setup;

    function LU(UU) {
      nU.ctx && nU.masterGain ? UU() : KU.push(UU)
    }

    function eU() {
      for (; nU._html5AudioPool.length < nU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, nU._releaseHtml5Audio(UU)
      }
      for (const uU of nU._howls)
        if (!uU._webAudio)
          for (const FU of uU._getSoundIds()) {
            var UU;
            const tU = null === (UU = uU._soundById(FU)) || void 0 === UU ? void 0 : UU._node;
            tU && !tU._unlocked && (tU._unlocked = !0, tU.load())
          }
    }
    nU._setup = function() {
      if (null === xU || void 0 === xU || xU.call(this), nU.ctx && nU.masterGain && KU.length > 0) {
        const uU = KU;
        KU = [];
        for (const FU of uU) try {
          FU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, pU.f)() && (nU._unlockAudio = () => {
      const UU = nU.ctx;
      if (nU._audioUnlocked || !UU) return;
      nU.autoUnlock = !1;
      const uU = UU.createBuffer(1, 1, 22050);
      nU._scratchBuffer = uU;
      const FU = new AbortController;
      let tU = "afterPaint";
      const aU = () => {
          var tU;
          if (nU._audioUnlocked) return;
          null === (tU = nU._autoResume) || void 0 === tU || tU.call(nU);
          const aU = UU.createBufferSource();
          aU.buffer = uU, aU.connect(UU.destination), aU.start(0), UU.resume().catch((() => {})), aU.onended = () => {
            aU.disconnect(0), nU._audioUnlocked = !0, FU.abort();
            for (const UU of nU._howls) UU._emit("unlock")
          }
        },
        NU = () => {
          eU(), aU()
        },
        dU = uU => {
          if (eU(), "inTap" === tU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aU()
          } else "afterPaint" === tU && (tU = "queued", (0, gU.c)(uU.timeStamp, (() => {
            tU = "inTap", aU()
          })))
        };
      for (const gU of ["touchstart", "touchend"]) document.addEventListener(gU, NU, {
        capture: !0,
        signal: FU.signal
      });
      for (const gU of pU.b) document.addEventListener(gU, dU, {
        capture: !0,
        signal: FU.signal
      })
    });
    let bU = 0;
    const qU = null === (tU = nU._autoSuspend) || void 0 === tU ? void 0 : tU.bind(aU.Howler);

    function CU() {
      vU();
      const {
        ctx: UU,
        masterGain: uU
      } = nU;
      return UU && uU ? {
        ctx: UU,
        destination: uU,
        holdAwake: UU => {
          var uU, FU;
          (bU += UU ? 1 : -1, UU) ? null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU): null === (FU = nU._autoSuspend) || void 0 === FU || FU.call(nU)
        },
        wake: () => {
          var uU;
          "running" !== UU.state && (null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU), UU.resume().catch((() => {})))
        }
      } : null
    }

    function vU() {
      var UU;
      (nU.volume(), nU.ctx && nU.autoUnlock) && (null === (UU = nU._unlockAudio) || void 0 === UU || UU.call(nU))
    }
    qU && (nU._autoSuspend = () => bU > 0 ? aU.Howler : qU())
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);