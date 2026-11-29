export const id = 111;
export const ids = [110, 111];
export const modules = {
  37849: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      countDecodesAs: () => dX,
      decodedAudio: () => hX
    });
    var fX = CX(4084),
      aX = CX(5599);
    const nX = aX.Howler,
      AX = new Map;
    let oX = 0;
    const iX = {
        song: 0,
        sound: 0
      },
      LX = new WeakMap,
      cX = new WeakSet;

    function dX(XX, RX) {
      return LX.set(XX, RX), XX
    }

    function hX() {
      return {
        bytes: oX,
        songsDecoded: iX.song,
        soundsDecoded: iX.sound
      }
    }

    function PX(XX) {
      if (cX.has(XX)) return;
      cX.add(XX);
      const RX = 1 === XX.decodeAudioData.length,
        CX = XX.decodeAudioData.bind(XX);
      XX.decodeAudioData = (XX, fX, aX) => {
        const cX = XX => {
          const RX = nX._howls.filter((XX => "loaded" !== XX._state));
          try {
            null === fX || void 0 === fX || fX(XX)
          } finally {
            const CX = RX.find((XX => "loaded" === XX._state));
            void 0 !== CX && "string" === typeof CX._src && function(XX, RX, CX) {
              var fX;
              oX += CX - (null !== (fX = AX.get(RX)) && void 0 !== fX ? fX : 0), AX.set(RX, CX);
              const aX = LX.get(XX);
              void 0 !== aX && iX[aX]++
            }(CX, CX._src, XX.length * XX.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return XX
        };
        if (!RX) return CX(XX, cX, aX);
        const dX = CX(XX).then(cX);
        return dX.catch((XX => {
          null === aX || void 0 === aX || aX(XX)
        })), dX
      }
    }(0, fX.g)(hX);
    const GX = aX.Howl.prototype,
      NX = GX.init;
    GX.init = function(XX) {
      return aX.Howler.volume(), nX.ctx && PX(nX.ctx), NX.call(this, XX)
    };
    const eX = GX.unload;
    GX.unload = function() {
      const XX = this._src,
        RX = eX.call(this);
      if ("string" !== typeof XX) return RX;
      const CX = AX.get(XX);
      return void 0 !== CX && function(XX) {
        return !nX._howls.some((RX => RX._src === XX || "string" === typeof RX._src && XX.indexOf(RX._src) >= 0))
      }(XX) && (AX.delete(XX), oX -= CX), RX
    }
  },
  5599: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Howl: () => aX.Howl,
      Howler: () => aX.Howler,
      musicOutput: () => eX,
      readyAudioContext: () => bX
    });
    var fX, aX = CX(5602),
      nX = CX(4674),
      AX = CX(5350);
    const oX = aX.Howler;

    function iX() {
      var XX, RX;
      if (oX.ctx || !oX.usingWebAudio || "undefined" === typeof AudioContext || !(0, AX.i)()) return;
      const CX = navigator.audioSession;
      let fX;
      "auto" === (null === CX || void 0 === CX ? void 0 : CX.type) && (CX.type = "ambient");
      try {
        fX = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aX = fX.createGain();
      aX.gain.setValueAtTime(oX._muted ? 0 : null !== (XX = oX._volume) && void 0 !== XX ? XX : 1, fX.currentTime), aX.connect(fX.destination), oX.ctx = fX, oX.masterGain = aX, null === (RX = oX._setup) || void 0 === RX || RX.call(oX)
    }
    oX._mobileUnloaded = !0;
    const LX = oX.volume.bind(aX.Howler);
    oX.volume = function() {
      return iX(), LX(...arguments)
    };
    const cX = oX.mute.bind(aX.Howler);
    oX.mute = XX => (iX(), cX(XX));
    const dX = aX.Howl.prototype,
      hX = dX.init;

    function PX() {
      for (; oX._html5AudioPool.length < oX.html5PoolSize;) {
        const XX = new Audio;
        XX._unlocked = !0, oX._releaseHtml5Audio(XX)
      }
      for (const RX of oX._howls)
        if (!RX._webAudio)
          for (const CX of RX._getSoundIds()) {
            var XX;
            const fX = null === (XX = RX._soundById(CX)) || void 0 === XX ? void 0 : XX._node;
            fX && !fX._unlocked && (fX._unlocked = !0, fX.load())
          }
    }
    dX.init = function(XX) {
      return iX(), hX.call(this, XX)
    }, (0, AX.i)() && (oX._unlockAudio = () => {
      const XX = oX.ctx;
      if (oX._audioUnlocked || !XX) return;
      oX.autoUnlock = !1;
      const RX = XX.createBuffer(1, 1, 22050);
      oX._scratchBuffer = RX;
      const CX = new AbortController;
      let fX = "afterPaint";
      const aX = () => {
          var fX;
          if (oX._audioUnlocked) return;
          null === (fX = oX._autoResume) || void 0 === fX || fX.call(oX);
          const aX = XX.createBufferSource();
          aX.buffer = RX, aX.connect(XX.destination), aX.start(0), XX.resume().catch((() => {})), aX.onended = () => {
            aX.disconnect(0), oX._audioUnlocked = !0, CX.abort();
            for (const XX of oX._howls) XX._emit("unlock")
          }
        },
        iX = () => {
          PX(), aX()
        },
        LX = RX => {
          if (PX(), "inTap" === fX) {
            if ("running" === XX.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aX()
          } else "afterPaint" === fX && (fX = "queued", (0, nX.b)(RX.timeStamp, (() => {
            fX = "inTap", aX()
          })))
        };
      for (const nX of ["touchstart", "touchend"]) document.addEventListener(nX, iX, {
        capture: !0,
        signal: CX.signal
      });
      for (const nX of AX.d) document.addEventListener(nX, LX, {
        capture: !0,
        signal: CX.signal
      })
    });
    let GX = 0;
    const NX = null === (fX = oX._autoSuspend) || void 0 === fX ? void 0 : fX.bind(aX.Howler);

    function eX() {
      bX();
      const {
        ctx: XX,
        masterGain: RX
      } = oX;
      return XX && RX ? {
        ctx: XX,
        destination: RX,
        holdAwake: XX => {
          var RX, CX;
          (GX += XX ? 1 : -1, XX) ? null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX): null === (CX = oX._autoSuspend) || void 0 === CX || CX.call(oX)
        },
        wake: () => {
          var RX;
          "running" !== XX.state && (null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX), XX.resume().catch((() => {})))
        }
      } : null
    }

    function bX() {
      var XX;
      (oX.volume(), oX.ctx && oX.autoUnlock) && (null === (XX = oX._unlockAudio) || void 0 === XX || XX.call(oX))
    }
    NX && (oX._autoSuspend = () => GX > 0 ? aX.Howler : NX())
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);