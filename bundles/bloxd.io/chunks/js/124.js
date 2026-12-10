export const id = 124;
export const ids = [123, 124];
export const modules = {
  40333: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      countDecodesAs: () => rN,
      decodedAudio: () => dN
    });
    var tN = eN(5500),
      ON = eN(7287);
    const VN = ON.Howler,
      uN = new Map;
    let KN = 0;
    const HN = {
        song: 0,
        sound: 0
      },
      FN = new WeakMap,
      fN = new WeakSet;

    function rN(NN, nN) {
      return FN.set(NN, nN), NN
    }

    function dN() {
      return {
        bytes: KN,
        songsDecoded: HN.song,
        soundsDecoded: HN.sound
      }
    }

    function LN(NN) {
      if (fN.has(NN)) return;
      fN.add(NN);
      const nN = 1 === NN.decodeAudioData.length,
        eN = NN.decodeAudioData.bind(NN);
      NN.decodeAudioData = (NN, tN, ON) => {
        const fN = NN => {
          const nN = VN._howls.filter((NN => "loaded" !== NN._state));
          try {
            null === tN || void 0 === tN || tN(NN)
          } finally {
            const eN = nN.find((NN => "loaded" === NN._state));
            void 0 !== eN && "string" === typeof eN._src && function(NN, nN, eN) {
              var tN;
              KN += eN - (null !== (tN = uN.get(nN)) && void 0 !== tN ? tN : 0), uN.set(nN, eN);
              const ON = FN.get(NN);
              void 0 !== ON && HN[ON]++
            }(eN, eN._src, NN.length * NN.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return NN
        };
        if (!nN) return eN(NN, fN, ON);
        const rN = eN(NN).then(fN);
        return rN.catch((NN => {
          null === ON || void 0 === ON || ON(NN)
        })), rN
      }
    }(0, tN.i)(dN);
    const BN = ON.Howl.prototype,
      jN = BN.init;
    BN.init = function(NN) {
      return ON.Howler.volume(), VN.ctx && LN(VN.ctx), jN.call(this, NN)
    };
    const TN = BN.unload;
    BN.unload = function() {
      const NN = this._src,
        nN = TN.call(this);
      if ("string" !== typeof NN) return nN;
      const eN = uN.get(NN);
      return void 0 !== eN && function(NN) {
        return !VN._howls.some((nN => nN._src === NN || "string" === typeof nN._src && NN.indexOf(nN._src) >= 0))
      }(NN) && (uN.delete(NN), KN -= eN), nN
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