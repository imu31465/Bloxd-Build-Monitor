export const id = 111;
export const ids = [110, 111];
export const modules = {
  37902: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      countDecodesAs: () => hJ,
      decodedAudio: () => SJ
    });
    var eJ = cJ(4157),
      sJ = cJ(5730);
    const nJ = sJ.Howler,
      WJ = new Map;
    let PJ = 0;
    const xJ = {
        song: 0,
        sound: 0
      },
      FJ = new WeakMap,
      iJ = new WeakSet;

    function hJ(JJ, ZJ) {
      return FJ.set(JJ, ZJ), JJ
    }

    function SJ() {
      return {
        bytes: PJ,
        songsDecoded: xJ.song,
        soundsDecoded: xJ.sound
      }
    }

    function RJ(JJ) {
      if (iJ.has(JJ)) return;
      iJ.add(JJ);
      const ZJ = 1 === JJ.decodeAudioData.length,
        cJ = JJ.decodeAudioData.bind(JJ);
      JJ.decodeAudioData = (JJ, eJ, sJ) => {
        const iJ = JJ => {
          const ZJ = nJ._howls.filter((JJ => "loaded" !== JJ._state));
          try {
            null === eJ || void 0 === eJ || eJ(JJ)
          } finally {
            const cJ = ZJ.find((JJ => "loaded" === JJ._state));
            void 0 !== cJ && "string" === typeof cJ._src && function(JJ, ZJ, cJ) {
              var eJ;
              PJ += cJ - (null !== (eJ = WJ.get(ZJ)) && void 0 !== eJ ? eJ : 0), WJ.set(ZJ, cJ);
              const sJ = FJ.get(JJ);
              void 0 !== sJ && xJ[sJ]++
            }(cJ, cJ._src, JJ.length * JJ.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return JJ
        };
        if (!ZJ) return cJ(JJ, iJ, sJ);
        const hJ = cJ(JJ).then(iJ);
        return hJ.catch((JJ => {
          null === sJ || void 0 === sJ || sJ(JJ)
        })), hJ
      }
    }(0, eJ.h)(SJ);
    const CJ = sJ.Howl.prototype,
      tJ = CJ.init;
    CJ.init = function(JJ) {
      return sJ.Howler.volume(), nJ.ctx && RJ(nJ.ctx), tJ.call(this, JJ)
    };
    const gJ = CJ.unload;
    CJ.unload = function() {
      const JJ = this._src,
        ZJ = gJ.call(this);
      if ("string" !== typeof JJ) return ZJ;
      const cJ = WJ.get(JJ);
      return void 0 !== cJ && function(JJ) {
        return !nJ._howls.some((ZJ => ZJ._src === JJ || "string" === typeof ZJ._src && JJ.indexOf(ZJ._src) >= 0))
      }(JJ) && (WJ.delete(JJ), PJ -= cJ), ZJ
    }
  },
  5730: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Howl: () => sJ.Howl,
      Howler: () => sJ.Howler,
      musicOutput: () => gJ,
      readyAudioContext: () => pJ
    });
    var eJ, sJ = cJ(5734),
      nJ = cJ(4764),
      WJ = cJ(5477);
    const PJ = sJ.Howler;

    function xJ() {
      var JJ, ZJ;
      if (PJ.ctx || !PJ.usingWebAudio || "undefined" === typeof AudioContext || !(0, WJ.j)()) return;
      const cJ = navigator.audioSession;
      let eJ;
      "auto" === (null === cJ || void 0 === cJ ? void 0 : cJ.type) && (cJ.type = "ambient");
      try {
        eJ = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sJ = eJ.createGain();
      sJ.gain.setValueAtTime(PJ._muted ? 0 : null !== (JJ = PJ._volume) && void 0 !== JJ ? JJ : 1, eJ.currentTime), sJ.connect(eJ.destination), PJ.ctx = eJ, PJ.masterGain = sJ, null === (ZJ = PJ._setup) || void 0 === ZJ || ZJ.call(PJ)
    }
    PJ._mobileUnloaded = !0;
    const FJ = PJ.volume.bind(sJ.Howler);
    PJ.volume = function() {
      return xJ(), FJ(...arguments)
    };
    const iJ = PJ.mute.bind(sJ.Howler);
    PJ.mute = JJ => (xJ(), iJ(JJ));
    const hJ = sJ.Howl.prototype,
      SJ = hJ.init;

    function RJ() {
      for (; PJ._html5AudioPool.length < PJ.html5PoolSize;) {
        const JJ = new Audio;
        JJ._unlocked = !0, PJ._releaseHtml5Audio(JJ)
      }
      for (const ZJ of PJ._howls)
        if (!ZJ._webAudio)
          for (const cJ of ZJ._getSoundIds()) {
            var JJ;
            const eJ = null === (JJ = ZJ._soundById(cJ)) || void 0 === JJ ? void 0 : JJ._node;
            eJ && !eJ._unlocked && (eJ._unlocked = !0, eJ.load())
          }
    }
    hJ.init = function(JJ) {
      return xJ(), SJ.call(this, JJ)
    }, (0, WJ.j)() && (PJ._unlockAudio = () => {
      const JJ = PJ.ctx;
      if (PJ._audioUnlocked || !JJ) return;
      PJ.autoUnlock = !1;
      const ZJ = JJ.createBuffer(1, 1, 22050);
      PJ._scratchBuffer = ZJ;
      const cJ = new AbortController;
      let eJ = "afterPaint";
      const sJ = () => {
          var eJ;
          if (PJ._audioUnlocked) return;
          null === (eJ = PJ._autoResume) || void 0 === eJ || eJ.call(PJ);
          const sJ = JJ.createBufferSource();
          sJ.buffer = ZJ, sJ.connect(JJ.destination), sJ.start(0), JJ.resume().catch((() => {})), sJ.onended = () => {
            sJ.disconnect(0), PJ._audioUnlocked = !0, cJ.abort();
            for (const JJ of PJ._howls) JJ._emit("unlock")
          }
        },
        xJ = () => {
          RJ(), sJ()
        },
        FJ = ZJ => {
          if (RJ(), "inTap" === eJ) {
            if ("running" === JJ.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sJ()
          } else "afterPaint" === eJ && (eJ = "queued", (0, nJ.b)(ZJ.timeStamp, (() => {
            eJ = "inTap", sJ()
          })))
        };
      for (const nJ of ["touchstart", "touchend"]) document.addEventListener(nJ, xJ, {
        capture: !0,
        signal: cJ.signal
      });
      for (const nJ of WJ.d) document.addEventListener(nJ, FJ, {
        capture: !0,
        signal: cJ.signal
      })
    });
    let CJ = 0;
    const tJ = null === (eJ = PJ._autoSuspend) || void 0 === eJ ? void 0 : eJ.bind(sJ.Howler);

    function gJ() {
      pJ();
      const {
        ctx: JJ,
        masterGain: ZJ
      } = PJ;
      return JJ && ZJ ? {
        ctx: JJ,
        destination: ZJ,
        holdAwake: JJ => {
          var ZJ, cJ;
          (CJ += JJ ? 1 : -1, JJ) ? null === (ZJ = PJ._autoResume) || void 0 === ZJ || ZJ.call(PJ): null === (cJ = PJ._autoSuspend) || void 0 === cJ || cJ.call(PJ)
        },
        wake: () => {
          var ZJ;
          "running" !== JJ.state && (null === (ZJ = PJ._autoResume) || void 0 === ZJ || ZJ.call(PJ), JJ.resume().catch((() => {})))
        }
      } : null
    }

    function pJ() {
      var JJ;
      (PJ.volume(), PJ.ctx && PJ.autoUnlock) && (null === (JJ = PJ._unlockAudio) || void 0 === JJ || JJ.call(PJ))
    }
    tJ && (PJ._autoSuspend = () => CJ > 0 ? sJ.Howler : tJ())
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);