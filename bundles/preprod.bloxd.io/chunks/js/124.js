export const id = 124;
export const ids = [123, 124];
export const modules = {
  40015: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      countDecodesAs: () => gP,
      decodedAudio: () => jP
    });
    var AP = RP(5199),
      fP = RP(6921);
    const sP = fP.Howler,
      SP = new Map;
    let GP = 0;
    const lP = {
        song: 0,
        sound: 0
      },
      wP = new WeakMap,
      IP = new WeakSet;

    function gP(PP, JP) {
      return wP.set(PP, JP), PP
    }

    function jP() {
      return {
        bytes: GP,
        songsDecoded: lP.song,
        soundsDecoded: lP.sound
      }
    }

    function vP(PP) {
      if (IP.has(PP)) return;
      IP.add(PP);
      const JP = 1 === PP.decodeAudioData.length,
        RP = PP.decodeAudioData.bind(PP);
      PP.decodeAudioData = (PP, AP, fP) => {
        const IP = PP => {
          const JP = sP._howls.filter((PP => "loaded" !== PP._state));
          try {
            null === AP || void 0 === AP || AP(PP)
          } finally {
            const RP = JP.find((PP => "loaded" === PP._state));
            void 0 !== RP && "string" === typeof RP._src && function(PP, JP, RP) {
              var AP;
              GP += RP - (null !== (AP = SP.get(JP)) && void 0 !== AP ? AP : 0), SP.set(JP, RP);
              const fP = wP.get(PP);
              void 0 !== fP && lP[fP]++
            }(RP, RP._src, PP.length * PP.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return PP
        };
        if (!JP) return RP(PP, IP, fP);
        const gP = RP(PP).then(IP);
        return gP.catch((PP => {
          null === fP || void 0 === fP || fP(PP)
        })), gP
      }
    }(0, AP.f)(jP);
    const yP = fP.Howl.prototype,
      zP = yP.init;
    yP.init = function(PP) {
      return fP.Howler.volume(), sP.ctx && vP(sP.ctx), zP.call(this, PP)
    };
    const pP = yP.unload;
    yP.unload = function() {
      const PP = this._src,
        JP = pP.call(this);
      if ("string" !== typeof PP) return JP;
      const RP = SP.get(PP);
      return void 0 !== RP && function(PP) {
        return !sP._howls.some((JP => JP._src === PP || "string" === typeof JP._src && PP.indexOf(JP._src) >= 0))
      }(PP) && (SP.delete(PP), GP -= RP), JP
    }
  },
  6921: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Howl: () => fP.Howl,
      Howler: () => fP.Howler,
      howlerOutput: () => lP,
      howlerResumed: () => TP,
      musicOutput: () => ZP,
      readyAudioContext: () => aP,
      resumeHowler: () => DP,
      whenAudioOutput: () => pP
    });
    var AP, fP = RP(6930),
      sP = RP(5610),
      SP = RP(6333);
    const GP = fP.Howler,
      lP = GP;

    function wP() {
      var PP, JP;
      if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
      const RP = navigator.audioSession;
      let AP;
      "auto" === (null === RP || void 0 === RP ? void 0 : RP.type) && (RP.type = "ambient");
      try {
        AP = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const fP = AP.createGain();
      fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
    }
    GP._mobileUnloaded = !0;
    const IP = GP.volume.bind(fP.Howler);
    GP.volume = function() {
      return wP(), IP(...arguments)
    };
    const gP = GP.mute.bind(fP.Howler);
    GP.mute = PP => (wP(), gP(PP));
    const jP = fP.Howl.prototype,
      vP = jP.init;
    jP.init = function(PP) {
      return wP(), vP.call(this, PP)
    };
    let yP = [];
    const zP = GP._setup;

    function pP(PP) {
      GP.ctx && GP.masterGain ? PP() : yP.push(PP)
    }

    function xP() {
      for (; GP._html5AudioPool.length < GP.html5PoolSize;) {
        const PP = new Audio;
        PP._unlocked = !0, GP._releaseHtml5Audio(PP)
      }
      for (const JP of GP._howls)
        if (!JP._webAudio)
          for (const RP of JP._getSoundIds()) {
            var PP;
            const AP = null === (PP = JP._soundById(RP)) || void 0 === PP ? void 0 : PP._node;
            AP && !AP._unlocked && (AP._unlocked = !0, AP.load())
          }
    }
    GP._setup = function() {
      if (null === zP || void 0 === zP || zP.call(this), GP.ctx && GP.masterGain && yP.length > 0) {
        const JP = yP;
        yP = [];
        for (const RP of JP) try {
          RP()
        } catch (PP) {
          console.error("Audio output waiter failed", PP)
        }
      }
    }, (0, SP.k)() && (GP._unlockAudio = () => {
      const PP = GP.ctx;
      if (GP._audioUnlocked || !PP) return;
      GP.autoUnlock = !1;
      const JP = PP.createBuffer(1, 1, 22050);
      GP._scratchBuffer = JP;
      const RP = new AbortController;
      let AP = "afterPaint";
      const fP = () => {
          var AP;
          if (GP._audioUnlocked) return;
          null === (AP = GP._autoResume) || void 0 === AP || AP.call(GP);
          const fP = PP.createBufferSource();
          fP.buffer = JP, fP.connect(PP.destination), fP.start(0), PP.resume().catch((() => {})), fP.onended = () => {
            fP.disconnect(0), GP._audioUnlocked = !0, RP.abort();
            for (const PP of GP._howls) PP._emit("unlock")
          }
        },
        lP = () => {
          xP(), fP()
        },
        wP = JP => {
          if (xP(), "inTap" === AP) {
            if ("running" === PP.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fP()
          } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
            AP = "inTap", fP()
          })))
        };
      for (const sP of ["touchstart", "touchend"]) document.addEventListener(sP, lP, {
        capture: !0,
        signal: RP.signal
      });
      for (const sP of SP.c) document.addEventListener(sP, wP, {
        capture: !0,
        signal: RP.signal
      })
    });
    let LP = 0;
    const HP = null === (AP = GP._autoSuspend) || void 0 === AP ? void 0 : AP.bind(fP.Howler);

    function ZP() {
      aP();
      const {
        ctx: PP,
        masterGain: JP
      } = GP;
      return PP && JP ? {
        ctx: PP,
        destination: JP,
        holdAwake: PP => {
          var JP, RP;
          (LP += PP ? 1 : -1, PP) ? null === (JP = GP._autoResume) || void 0 === JP || JP.call(GP): null === (RP = GP._autoSuspend) || void 0 === RP || RP.call(GP)
        },
        sleep: () => {
          var JP;
          if (LP > 0 || "suspending" === GP.state || "running" !== PP.state) return;
          nP(), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP);
          const RP = GP._suspendTimer;
          if (null === RP || void 0 === RP) return;
          clearTimeout(RP), GP._suspendTimer = null, GP.state = "suspending";
          const AP = () => {
            var PP, JP;
            (GP.state = "suspended", GP._resumeAfterSuspend) && (delete GP._resumeAfterSuspend, null === (PP = GP._autoResume) || void 0 === PP || PP.call(GP), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP))
          };
          PP.suspend().then(AP, AP)
        },
        wake: DP
      } : null
    }

    function nP() {
      GP._suspendTimer && (clearTimeout(GP._suspendTimer), GP._suspendTimer = null)
    }

    function DP() {
      const PP = GP.ctx;
      if (PP && "running" !== PP.state) {
        if ("suspending" === GP.state) return GP._resumeAfterSuspend = !0, void PP.resume().catch((() => {}));
        nP(), PP.resume().then(hP, (() => {}))
      }
    }

    function TP() {
      "suspending" !== GP.state ? hP() : GP._resumeAfterSuspend = !0
    }

    function hP() {
      var PP;
      GP.state = "running";
      for (const JP of GP._howls) JP._emit("resume");
      null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
    }

    function aP() {
      var PP;
      (GP.volume(), GP.ctx && GP.autoUnlock) && (null === (PP = GP._unlockAudio) || void 0 === PP || PP.call(GP))
    }
    HP && (GP._autoSuspend = () => LP > 0 ? fP.Howler : HP())
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);