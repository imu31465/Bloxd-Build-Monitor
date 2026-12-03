export const id = 121;
export const ids = [120, 121];
export const modules = {
  39659: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      countDecodesAs: () => oU,
      decodedAudio: () => WU
    });
    var tU = FU(4820),
      aU = FU(6491);
    const gU = aU.Howler,
      pU = new Map;
    let nU = 0;
    const NU = {
        song: 0,
        sound: 0
      },
      dU = new WeakMap,
      AU = new WeakSet;

    function oU(UU, uU) {
      return dU.set(UU, uU), UU
    }

    function WU() {
      return {
        bytes: nU,
        songsDecoded: NU.song,
        soundsDecoded: NU.sound
      }
    }

    function KU(UU) {
      if (AU.has(UU)) return;
      AU.add(UU);
      const uU = 1 === UU.decodeAudioData.length,
        FU = UU.decodeAudioData.bind(UU);
      UU.decodeAudioData = (UU, tU, aU) => {
        const AU = UU => {
          const uU = gU._howls.filter((UU => "loaded" !== UU._state));
          try {
            null === tU || void 0 === tU || tU(UU)
          } finally {
            const FU = uU.find((UU => "loaded" === UU._state));
            void 0 !== FU && "string" === typeof FU._src && function(UU, uU, FU) {
              var tU;
              nU += FU - (null !== (tU = pU.get(uU)) && void 0 !== tU ? tU : 0), pU.set(uU, FU);
              const aU = dU.get(UU);
              void 0 !== aU && NU[aU]++
            }(FU, FU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return UU
        };
        if (!uU) return FU(UU, AU, aU);
        const oU = FU(UU).then(AU);
        return oU.catch((UU => {
          null === aU || void 0 === aU || aU(UU)
        })), oU
      }
    }(0, tU.e)(WU);
    const xU = aU.Howl.prototype,
      LU = xU.init;
    xU.init = function(UU) {
      return aU.Howler.volume(), gU.ctx && KU(gU.ctx), LU.call(this, UU)
    };
    const eU = xU.unload;
    xU.unload = function() {
      const UU = this._src,
        uU = eU.call(this);
      if ("string" !== typeof UU) return uU;
      const FU = pU.get(UU);
      return void 0 !== FU && function(UU) {
        return !gU._howls.some((uU => uU._src === UU || "string" === typeof uU._src && UU.indexOf(uU._src) >= 0))
      }(UU) && (pU.delete(UU), nU -= FU), uU
    }
  },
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