export const id = 112;
export const ids = [111, 112];
export const modules = {
  38491: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      countDecodesAs: () => cC,
      decodedAudio: () => hC
    });
    var oC = lC(4255),
      aC = lC(5990);
    const PC = aC.Howler,
      AC = new Map;
    let KC = 0;
    const LC = {
        song: 0,
        sound: 0
      },
      vC = new WeakMap,
      bC = new WeakSet;

    function cC(CC, DC) {
      return vC.set(CC, DC), CC
    }

    function hC() {
      return {
        bytes: KC,
        songsDecoded: LC.song,
        soundsDecoded: LC.sound
      }
    }

    function kC(CC) {
      if (bC.has(CC)) return;
      bC.add(CC);
      const DC = 1 === CC.decodeAudioData.length,
        lC = CC.decodeAudioData.bind(CC);
      CC.decodeAudioData = (CC, oC, aC) => {
        const bC = CC => {
          const DC = PC._howls.filter((CC => "loaded" !== CC._state));
          try {
            null === oC || void 0 === oC || oC(CC)
          } finally {
            const lC = DC.find((CC => "loaded" === CC._state));
            void 0 !== lC && "string" === typeof lC._src && function(CC, DC, lC) {
              var oC;
              KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
              const aC = vC.get(CC);
              void 0 !== aC && LC[aC]++
            }(lC, lC._src, CC.length * CC.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return CC
        };
        if (!DC) return lC(CC, bC, aC);
        const cC = lC(CC).then(bC);
        return cC.catch((CC => {
          null === aC || void 0 === aC || aC(CC)
        })), cC
      }
    }(0, oC.d)(hC);
    const QC = aC.Howl.prototype,
      rC = QC.init;
    QC.init = function(CC) {
      return aC.Howler.volume(), PC.ctx && kC(PC.ctx), rC.call(this, CC)
    };
    const yC = QC.unload;
    QC.unload = function() {
      const CC = this._src,
        DC = yC.call(this);
      if ("string" !== typeof CC) return DC;
      const lC = AC.get(CC);
      return void 0 !== lC && function(CC) {
        return !PC._howls.some((DC => DC._src === CC || "string" === typeof DC._src && CC.indexOf(DC._src) >= 0))
      }(CC) && (AC.delete(CC), KC -= lC), DC
    }
  },
  5990: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Howl: () => aC.Howl,
      Howler: () => aC.Howler,
      musicOutput: () => yC,
      readyAudioContext: () => iC
    });
    var oC, aC = lC(5998),
      PC = lC(4928),
      AC = lC(5717);
    const KC = aC.Howler;

    function LC() {
      var CC, DC;
      if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
      const lC = navigator.audioSession;
      let oC;
      "auto" === (null === lC || void 0 === lC ? void 0 : lC.type) && (lC.type = "ambient");
      try {
        oC = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aC = oC.createGain();
      aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
    }
    KC._mobileUnloaded = !0;
    const vC = KC.volume.bind(aC.Howler);
    KC.volume = function() {
      return LC(), vC(...arguments)
    };
    const bC = KC.mute.bind(aC.Howler);
    KC.mute = CC => (LC(), bC(CC));
    const cC = aC.Howl.prototype,
      hC = cC.init;

    function kC() {
      for (; KC._html5AudioPool.length < KC.html5PoolSize;) {
        const CC = new Audio;
        CC._unlocked = !0, KC._releaseHtml5Audio(CC)
      }
      for (const DC of KC._howls)
        if (!DC._webAudio)
          for (const lC of DC._getSoundIds()) {
            var CC;
            const oC = null === (CC = DC._soundById(lC)) || void 0 === CC ? void 0 : CC._node;
            oC && !oC._unlocked && (oC._unlocked = !0, oC.load())
          }
    }
    cC.init = function(CC) {
      return LC(), hC.call(this, CC)
    }, (0, AC.f)() && (KC._unlockAudio = () => {
      const CC = KC.ctx;
      if (KC._audioUnlocked || !CC) return;
      KC.autoUnlock = !1;
      const DC = CC.createBuffer(1, 1, 22050);
      KC._scratchBuffer = DC;
      const lC = new AbortController;
      let oC = "afterPaint";
      const aC = () => {
          var oC;
          if (KC._audioUnlocked) return;
          null === (oC = KC._autoResume) || void 0 === oC || oC.call(KC);
          const aC = CC.createBufferSource();
          aC.buffer = DC, aC.connect(CC.destination), aC.start(0), CC.resume().catch((() => {})), aC.onended = () => {
            aC.disconnect(0), KC._audioUnlocked = !0, lC.abort();
            for (const CC of KC._howls) CC._emit("unlock")
          }
        },
        LC = () => {
          kC(), aC()
        },
        vC = DC => {
          if (kC(), "inTap" === oC) {
            if ("running" === CC.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
          } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
            oC = "inTap", aC()
          })))
        };
      for (const PC of ["touchstart", "touchend"]) document.addEventListener(PC, LC, {
        capture: !0,
        signal: lC.signal
      });
      for (const PC of AC.b) document.addEventListener(PC, vC, {
        capture: !0,
        signal: lC.signal
      })
    });
    let QC = 0;
    const rC = null === (oC = KC._autoSuspend) || void 0 === oC ? void 0 : oC.bind(aC.Howler);

    function yC() {
      iC();
      const {
        ctx: CC,
        masterGain: DC
      } = KC;
      return CC && DC ? {
        ctx: CC,
        destination: DC,
        holdAwake: CC => {
          var DC, lC;
          (QC += CC ? 1 : -1, CC) ? null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC): null === (lC = KC._autoSuspend) || void 0 === lC || lC.call(KC)
        },
        wake: () => {
          var DC;
          "running" !== CC.state && (null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC), CC.resume().catch((() => {})))
        }
      } : null
    }

    function iC() {
      var CC;
      (KC.volume(), KC.ctx && KC.autoUnlock) && (null === (CC = KC._unlockAudio) || void 0 === CC || CC.call(KC))
    }
    rC && (KC._autoSuspend = () => QC > 0 ? aC.Howler : rC())
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);