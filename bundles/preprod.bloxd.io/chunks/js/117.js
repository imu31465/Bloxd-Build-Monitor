export const id = 117;
export const ids = [116, 117];
export const modules = {
  39224: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      countDecodesAs: () => cV,
      decodedAudio: () => bV
    });
    var tV = PV(4636),
      pV = PV(6303);
    const fV = pV.Howler,
      IV = new Map;
    let SV = 0;
    const gV = {
        song: 0,
        sound: 0
      },
      jV = new WeakMap,
      ZV = new WeakSet;

    function cV(VV, XV) {
      return jV.set(VV, XV), VV
    }

    function bV() {
      return {
        bytes: SV,
        songsDecoded: gV.song,
        soundsDecoded: gV.sound
      }
    }

    function kV(VV) {
      if (ZV.has(VV)) return;
      ZV.add(VV);
      const XV = 1 === VV.decodeAudioData.length,
        PV = VV.decodeAudioData.bind(VV);
      VV.decodeAudioData = (VV, tV, pV) => {
        const ZV = VV => {
          const XV = fV._howls.filter((VV => "loaded" !== VV._state));
          try {
            null === tV || void 0 === tV || tV(VV)
          } finally {
            const PV = XV.find((VV => "loaded" === VV._state));
            void 0 !== PV && "string" === typeof PV._src && function(VV, XV, PV) {
              var tV;
              SV += PV - (null !== (tV = IV.get(XV)) && void 0 !== tV ? tV : 0), IV.set(XV, PV);
              const pV = jV.get(VV);
              void 0 !== pV && gV[pV]++
            }(PV, PV._src, VV.length * VV.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return VV
        };
        if (!XV) return PV(VV, ZV, pV);
        const cV = PV(VV).then(ZV);
        return cV.catch((VV => {
          null === pV || void 0 === pV || pV(VV)
        })), cV
      }
    }(0, tV.i)(bV);
    const LV = pV.Howl.prototype,
      TV = LV.init;
    LV.init = function(VV) {
      return pV.Howler.volume(), fV.ctx && kV(fV.ctx), TV.call(this, VV)
    };
    const wV = LV.unload;
    LV.unload = function() {
      const VV = this._src,
        XV = wV.call(this);
      if ("string" !== typeof VV) return XV;
      const PV = IV.get(VV);
      return void 0 !== PV && function(VV) {
        return !fV._howls.some((XV => XV._src === VV || "string" === typeof XV._src && VV.indexOf(XV._src) >= 0))
      }(VV) && (IV.delete(VV), SV -= PV), XV
    }
  },
  6303: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Howl: () => pV.Howl,
      Howler: () => pV.Howler,
      musicOutput: () => sV,
      readyAudioContext: () => YV,
      whenAudioOutput: () => TV
    });
    var tV, pV = PV(6312),
      fV = PV(5249),
      IV = PV(5990);
    const SV = pV.Howler;

    function gV() {
      var VV, XV;
      if (SV.ctx || !SV.usingWebAudio || "undefined" === typeof AudioContext || !(0, IV.j)()) return;
      const PV = navigator.audioSession;
      let tV;
      "auto" === (null === PV || void 0 === PV ? void 0 : PV.type) && (PV.type = "ambient");
      try {
        tV = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const pV = tV.createGain();
      pV.gain.setValueAtTime(SV._muted ? 0 : null !== (VV = SV._volume) && void 0 !== VV ? VV : 1, tV.currentTime), pV.connect(tV.destination), SV.ctx = tV, SV.masterGain = pV, null === (XV = SV._setup) || void 0 === XV || XV.call(SV)
    }
    SV._mobileUnloaded = !0;
    const jV = SV.volume.bind(pV.Howler);
    SV.volume = function() {
      return gV(), jV(...arguments)
    };
    const ZV = SV.mute.bind(pV.Howler);
    SV.mute = VV => (gV(), ZV(VV));
    const cV = pV.Howl.prototype,
      bV = cV.init;
    cV.init = function(VV) {
      return gV(), bV.call(this, VV)
    };
    let kV = [];
    const LV = SV._setup;

    function TV(VV) {
      SV.ctx && SV.masterGain ? VV() : kV.push(VV)
    }

    function wV() {
      for (; SV._html5AudioPool.length < SV.html5PoolSize;) {
        const VV = new Audio;
        VV._unlocked = !0, SV._releaseHtml5Audio(VV)
      }
      for (const XV of SV._howls)
        if (!XV._webAudio)
          for (const PV of XV._getSoundIds()) {
            var VV;
            const tV = null === (VV = XV._soundById(PV)) || void 0 === VV ? void 0 : VV._node;
            tV && !tV._unlocked && (tV._unlocked = !0, tV.load())
          }
    }
    SV._setup = function() {
      if (null === LV || void 0 === LV || LV.call(this), SV.ctx && SV.masterGain && kV.length > 0) {
        const XV = kV;
        kV = [];
        for (const PV of XV) try {
          PV()
        } catch (VV) {
          console.error("Audio output waiter failed", VV)
        }
      }
    }, (0, IV.j)() && (SV._unlockAudio = () => {
      const VV = SV.ctx;
      if (SV._audioUnlocked || !VV) return;
      SV.autoUnlock = !1;
      const XV = VV.createBuffer(1, 1, 22050);
      SV._scratchBuffer = XV;
      const PV = new AbortController;
      let tV = "afterPaint";
      const pV = () => {
          var tV;
          if (SV._audioUnlocked) return;
          null === (tV = SV._autoResume) || void 0 === tV || tV.call(SV);
          const pV = VV.createBufferSource();
          pV.buffer = XV, pV.connect(VV.destination), pV.start(0), VV.resume().catch((() => {})), pV.onended = () => {
            pV.disconnect(0), SV._audioUnlocked = !0, PV.abort();
            for (const VV of SV._howls) VV._emit("unlock")
          }
        },
        gV = () => {
          wV(), pV()
        },
        jV = XV => {
          if (wV(), "inTap" === tV) {
            if ("running" === VV.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), pV()
          } else "afterPaint" === tV && (tV = "queued", (0, fV.b)(XV.timeStamp, (() => {
            tV = "inTap", pV()
          })))
        };
      for (const fV of ["touchstart", "touchend"]) document.addEventListener(fV, gV, {
        capture: !0,
        signal: PV.signal
      });
      for (const fV of IV.d) document.addEventListener(fV, jV, {
        capture: !0,
        signal: PV.signal
      })
    });
    let nV = 0;
    const eV = null === (tV = SV._autoSuspend) || void 0 === tV ? void 0 : tV.bind(pV.Howler);

    function sV() {
      YV();
      const {
        ctx: VV,
        masterGain: XV
      } = SV;
      return VV && XV ? {
        ctx: VV,
        destination: XV,
        holdAwake: VV => {
          var XV, PV;
          (nV += VV ? 1 : -1, VV) ? null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV): null === (PV = SV._autoSuspend) || void 0 === PV || PV.call(SV)
        },
        wake: () => {
          var XV;
          "running" !== VV.state && (null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV), VV.resume().catch((() => {})))
        }
      } : null
    }

    function YV() {
      var VV;
      (SV.volume(), SV.ctx && SV.autoUnlock) && (null === (VV = SV._unlockAudio) || void 0 === VV || VV.call(SV))
    }
    eV && (SV._autoSuspend = () => nV > 0 ? pV.Howler : eV())
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);