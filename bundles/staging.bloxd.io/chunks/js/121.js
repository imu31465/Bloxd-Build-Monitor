export const id = 121;
export const ids = [120, 121];
export const modules = {
  39350: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      countDecodesAs: () => GF,
      decodedAudio: () => kF
    });
    var KF = IF(4654),
      sF = IF(6568);
    const AF = sF.Howler,
      uF = new Map;
    let iF = 0;
    const bF = {
        song: 0,
        sound: 0
      },
      oF = new WeakMap,
      rF = new WeakSet;

    function GF(FF, cF) {
      return oF.set(FF, cF), FF
    }

    function kF() {
      return {
        bytes: iF,
        songsDecoded: bF.song,
        soundsDecoded: bF.sound
      }
    }

    function QF(FF) {
      if (rF.has(FF)) return;
      rF.add(FF);
      const cF = 1 === FF.decodeAudioData.length,
        IF = FF.decodeAudioData.bind(FF);
      FF.decodeAudioData = (FF, KF, sF) => {
        const rF = FF => {
          const cF = AF._howls.filter((FF => "loaded" !== FF._state));
          try {
            null === KF || void 0 === KF || KF(FF)
          } finally {
            const IF = cF.find((FF => "loaded" === FF._state));
            void 0 !== IF && "string" === typeof IF._src && function(FF, cF, IF) {
              var KF;
              iF += IF - (null !== (KF = uF.get(cF)) && void 0 !== KF ? KF : 0), uF.set(cF, IF);
              const sF = oF.get(FF);
              void 0 !== sF && bF[sF]++
            }(IF, IF._src, FF.length * FF.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return FF
        };
        if (!cF) return IF(FF, rF, sF);
        const GF = IF(FF).then(rF);
        return GF.catch((FF => {
          null === sF || void 0 === sF || sF(FF)
        })), GF
      }
    }(0, KF.e)(kF);
    const YF = sF.Howl.prototype,
      zF = YF.init;
    YF.init = function(FF) {
      return sF.Howler.volume(), AF.ctx && QF(AF.ctx), zF.call(this, FF)
    };
    const BF = YF.unload;
    YF.unload = function() {
      const FF = this._src,
        cF = BF.call(this);
      if ("string" !== typeof FF) return cF;
      const IF = uF.get(FF);
      return void 0 !== IF && function(FF) {
        return !AF._howls.some((cF => cF._src === FF || "string" === typeof cF._src && FF.indexOf(cF._src) >= 0))
      }(FF) && (uF.delete(FF), iF -= IF), cF
    }
  },
  6568: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Howl: () => sF.Howl,
      Howler: () => sF.Howler,
      howlerOutput: () => bF,
      musicOutput: () => tF,
      readyAudioContext: () => RF,
      whenAudioOutput: () => BF
    });
    var KF, sF = IF(6575),
      AF = IF(5212),
      uF = IF(6008);
    const iF = sF.Howler,
      bF = iF;

    function oF() {
      var FF, cF;
      if (iF.ctx || !iF.usingWebAudio || "undefined" === typeof AudioContext || !(0, uF.g)()) return;
      const IF = navigator.audioSession;
      let KF;
      "auto" === (null === IF || void 0 === IF ? void 0 : IF.type) && (IF.type = "ambient");
      try {
        KF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sF = KF.createGain();
      sF.gain.setValueAtTime(iF._muted ? 0 : null !== (FF = iF._volume) && void 0 !== FF ? FF : 1, KF.currentTime), sF.connect(KF.destination), iF.ctx = KF, iF.masterGain = sF, null === (cF = iF._setup) || void 0 === cF || cF.call(iF)
    }
    iF._mobileUnloaded = !0;
    const rF = iF.volume.bind(sF.Howler);
    iF.volume = function() {
      return oF(), rF(...arguments)
    };
    const GF = iF.mute.bind(sF.Howler);
    iF.mute = FF => (oF(), GF(FF));
    const kF = sF.Howl.prototype,
      QF = kF.init;
    kF.init = function(FF) {
      return oF(), QF.call(this, FF)
    };
    let YF = [];
    const zF = iF._setup;

    function BF(FF) {
      iF.ctx && iF.masterGain ? FF() : YF.push(FF)
    }

    function JF() {
      for (; iF._html5AudioPool.length < iF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, iF._releaseHtml5Audio(FF)
      }
      for (const cF of iF._howls)
        if (!cF._webAudio)
          for (const IF of cF._getSoundIds()) {
            var FF;
            const KF = null === (FF = cF._soundById(IF)) || void 0 === FF ? void 0 : FF._node;
            KF && !KF._unlocked && (KF._unlocked = !0, KF.load())
          }
    }
    iF._setup = function() {
      if (null === zF || void 0 === zF || zF.call(this), iF.ctx && iF.masterGain && YF.length > 0) {
        const cF = YF;
        YF = [];
        for (const IF of cF) try {
          IF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, uF.g)() && (iF._unlockAudio = () => {
      const FF = iF.ctx;
      if (iF._audioUnlocked || !FF) return;
      iF.autoUnlock = !1;
      const cF = FF.createBuffer(1, 1, 22050);
      iF._scratchBuffer = cF;
      const IF = new AbortController;
      let KF = "afterPaint";
      const sF = () => {
          var KF;
          if (iF._audioUnlocked) return;
          null === (KF = iF._autoResume) || void 0 === KF || KF.call(iF);
          const sF = FF.createBufferSource();
          sF.buffer = cF, sF.connect(FF.destination), sF.start(0), FF.resume().catch((() => {})), sF.onended = () => {
            sF.disconnect(0), iF._audioUnlocked = !0, IF.abort();
            for (const FF of iF._howls) FF._emit("unlock")
          }
        },
        bF = () => {
          JF(), sF()
        },
        oF = cF => {
          if (JF(), "inTap" === KF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sF()
          } else "afterPaint" === KF && (KF = "queued", (0, AF.d)(cF.timeStamp, (() => {
            KF = "inTap", sF()
          })))
        };
      for (const AF of ["touchstart", "touchend"]) document.addEventListener(AF, bF, {
        capture: !0,
        signal: IF.signal
      });
      for (const AF of uF.c) document.addEventListener(AF, oF, {
        capture: !0,
        signal: IF.signal
      })
    });
    let SF = 0;
    const VF = null === (KF = iF._autoSuspend) || void 0 === KF ? void 0 : KF.bind(sF.Howler);

    function tF() {
      RF();
      const {
        ctx: FF,
        masterGain: cF
      } = iF;
      return FF && cF ? {
        ctx: FF,
        destination: cF,
        holdAwake: FF => {
          var cF, IF;
          (SF += FF ? 1 : -1, FF) ? null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF): null === (IF = iF._autoSuspend) || void 0 === IF || IF.call(iF)
        },
        sleep: () => {
          var cF;
          if (SF > 0 || "suspending" === iF.state || "running" !== FF.state) return;
          iF._suspendTimer && (clearTimeout(iF._suspendTimer), iF._suspendTimer = null), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF);
          const IF = iF._suspendTimer;
          if (null === IF || void 0 === IF) return;
          clearTimeout(IF), iF._suspendTimer = null, iF.state = "suspending";
          const KF = () => {
            var FF, cF;
            (iF.state = "suspended", iF._resumeAfterSuspend) && (delete iF._resumeAfterSuspend, null === (FF = iF._autoResume) || void 0 === FF || FF.call(iF), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF))
          };
          FF.suspend().then(KF, KF)
        },
        wake: () => {
          var cF;
          "running" !== FF.state && (null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF), FF.resume().catch((() => {})))
        }
      } : null
    }

    function RF() {
      var FF;
      (iF.volume(), iF.ctx && iF.autoUnlock) && (null === (FF = iF._unlockAudio) || void 0 === FF || FF.call(iF))
    }
    VF && (iF._autoSuspend = () => SF > 0 ? sF.Howler : VF())
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);