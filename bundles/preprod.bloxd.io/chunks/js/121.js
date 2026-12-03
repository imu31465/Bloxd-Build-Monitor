export const id = 121;
export const ids = [120, 121];
export const modules = {
  39456: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      countDecodesAs: () => AI,
      decodedAudio: () => cI
    });
    var WI = sI(4720),
      QI = sI(6515);
    const TI = QI.Howler,
      eI = new Map;
    let gI = 0;
    const MI = {
        song: 0,
        sound: 0
      },
      OI = new WeakMap,
      lI = new WeakSet;

    function AI(II, RI) {
      return OI.set(II, RI), II
    }

    function cI() {
      return {
        bytes: gI,
        songsDecoded: MI.song,
        soundsDecoded: MI.sound
      }
    }

    function zI(II) {
      if (lI.has(II)) return;
      lI.add(II);
      const RI = 1 === II.decodeAudioData.length,
        sI = II.decodeAudioData.bind(II);
      II.decodeAudioData = (II, WI, QI) => {
        const lI = II => {
          const RI = TI._howls.filter((II => "loaded" !== II._state));
          try {
            null === WI || void 0 === WI || WI(II)
          } finally {
            const sI = RI.find((II => "loaded" === II._state));
            void 0 !== sI && "string" === typeof sI._src && function(II, RI, sI) {
              var WI;
              gI += sI - (null !== (WI = eI.get(RI)) && void 0 !== WI ? WI : 0), eI.set(RI, sI);
              const QI = OI.get(II);
              void 0 !== QI && MI[QI]++
            }(sI, sI._src, II.length * II.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return II
        };
        if (!RI) return sI(II, lI, QI);
        const AI = sI(II).then(lI);
        return AI.catch((II => {
          null === QI || void 0 === QI || QI(II)
        })), AI
      }
    }(0, WI.d)(cI);
    const JI = QI.Howl.prototype,
      qI = JI.init;
    JI.init = function(II) {
      return QI.Howler.volume(), TI.ctx && zI(TI.ctx), qI.call(this, II)
    };
    const XI = JI.unload;
    JI.unload = function() {
      const II = this._src,
        RI = XI.call(this);
      if ("string" !== typeof II) return RI;
      const sI = eI.get(II);
      return void 0 !== sI && function(II) {
        return !TI._howls.some((RI => RI._src === II || "string" === typeof RI._src && II.indexOf(RI._src) >= 0))
      }(II) && (eI.delete(II), gI -= sI), RI
    }
  },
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