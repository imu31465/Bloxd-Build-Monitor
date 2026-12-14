export const id = 129;
export const ids = [127, 129];
export const modules = {
  37039: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      countDecodesAs: () => hT,
      decodedAudio: () => mT
    });
    var dT = NT(5598),
      yT = NT(7311);
    const rT = yT.Howler,
      xT = new Map;
    let YT = 0;
    const GT = {
        song: 0,
        sound: 0
      },
      oT = new WeakMap,
      VT = new WeakSet;

    function hT(TT, wT) {
      return oT.set(TT, wT), TT
    }

    function mT() {
      return {
        bytes: YT,
        songsDecoded: GT.song,
        soundsDecoded: GT.sound
      }
    }

    function WT(TT) {
      if (VT.has(TT)) return;
      VT.add(TT);
      const wT = 1 === TT.decodeAudioData.length,
        NT = TT.decodeAudioData.bind(TT);
      TT.decodeAudioData = (TT, dT, yT) => {
        const VT = TT => {
          const wT = rT._howls.filter((TT => "loaded" !== TT._state));
          try {
            null === dT || void 0 === dT || dT(TT)
          } finally {
            const NT = wT.find((TT => "loaded" === TT._state));
            void 0 !== NT && "string" === typeof NT._src && function(TT, wT, NT) {
              var dT;
              YT += NT - (null !== (dT = xT.get(wT)) && void 0 !== dT ? dT : 0), xT.set(wT, NT);
              const yT = oT.get(TT);
              void 0 !== yT && GT[yT]++
            }(NT, NT._src, TT.length * TT.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return TT
        };
        if (!wT) return NT(TT, VT, yT);
        const hT = NT(TT).then(VT);
        return hT.catch((TT => {
          null === yT || void 0 === yT || yT(TT)
        })), hT
      }
    }(0, dT.g)(mT);
    const BT = yT.Howl.prototype,
      FT = BT.init;
    BT.init = function(TT) {
      return yT.Howler.volume(), rT.ctx && WT(rT.ctx), FT.call(this, TT)
    };
    const RT = BT.unload;
    BT.unload = function() {
      const TT = this._src,
        wT = RT.call(this);
      if ("string" !== typeof TT) return wT;
      const NT = xT.get(TT);
      return void 0 !== NT && function(TT) {
        return !rT._howls.some((wT => wT._src === TT || "string" === typeof wT._src && TT.indexOf(wT._src) >= 0))
      }(TT) && (xT.delete(TT), YT -= NT), wT
    }
  },
  7311: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Howl: () => yT.Howl,
      Howler: () => yT.Howler,
      howlerOutput: () => GT,
      howlerResumed: () => kT,
      musicOutput: () => MT,
      readyAudioContext: () => UT,
      resumeHowler: () => fT,
      whenAudioOutput: () => RT
    });
    var dT, yT = NT(7314),
      rT = NT(5962),
      xT = NT(6704);
    const YT = yT.Howler,
      GT = YT;

    function oT() {
      var TT, wT;
      if (YT.ctx || !YT.usingWebAudio || "undefined" === typeof AudioContext || !(0, xT.j)()) return;
      const NT = navigator.audioSession;
      let dT;
      "auto" === (null === NT || void 0 === NT ? void 0 : NT.type) && (NT.type = "ambient");
      try {
        dT = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const yT = dT.createGain();
      yT.gain.setValueAtTime(YT._muted ? 0 : null !== (TT = YT._volume) && void 0 !== TT ? TT : 1, dT.currentTime), yT.connect(dT.destination), YT.ctx = dT, YT.masterGain = yT, null === (wT = YT._setup) || void 0 === wT || wT.call(YT)
    }
    YT._mobileUnloaded = !0;
    const VT = YT.volume.bind(yT.Howler);
    YT.volume = function() {
      return oT(), VT(...arguments)
    };
    const hT = YT.mute.bind(yT.Howler);
    YT.mute = TT => (oT(), hT(TT));
    const mT = yT.Howl.prototype,
      WT = mT.init;
    mT.init = function(TT) {
      return oT(), WT.call(this, TT)
    };
    let BT = [];
    const FT = YT._setup;

    function RT(TT) {
      YT.ctx && YT.masterGain ? TT() : BT.push(TT)
    }

    function ST() {
      for (; YT._html5AudioPool.length < YT.html5PoolSize;) {
        const TT = new Audio;
        TT._unlocked = !0, YT._releaseHtml5Audio(TT)
      }
      for (const wT of YT._howls)
        if (!wT._webAudio)
          for (const NT of wT._getSoundIds()) {
            var TT;
            const dT = null === (TT = wT._soundById(NT)) || void 0 === TT ? void 0 : TT._node;
            dT && !dT._unlocked && (dT._unlocked = !0, dT.load())
          }
    }
    YT._setup = function() {
      if (null === FT || void 0 === FT || FT.call(this), YT.ctx && YT.masterGain && BT.length > 0) {
        const wT = BT;
        BT = [];
        for (const NT of wT) try {
          NT()
        } catch (TT) {
          console.error("Audio output waiter failed", TT)
        }
      }
    }, (0, xT.j)() && (YT._unlockAudio = () => {
      const TT = YT.ctx;
      if (YT._audioUnlocked || !TT) return;
      YT.autoUnlock = !1;
      const wT = TT.createBuffer(1, 1, 22050);
      YT._scratchBuffer = wT;
      const NT = new AbortController;
      let dT = "afterPaint";
      const yT = () => {
          var dT;
          if (YT._audioUnlocked) return;
          null === (dT = YT._autoResume) || void 0 === dT || dT.call(YT);
          const yT = TT.createBufferSource();
          yT.buffer = wT, yT.connect(TT.destination), yT.start(0), TT.resume().catch((() => {})), yT.onended = () => {
            yT.disconnect(0), YT._audioUnlocked = !0, NT.abort();
            for (const TT of YT._howls) TT._emit("unlock")
          }
        },
        GT = () => {
          ST(), yT()
        },
        oT = wT => {
          if (ST(), "inTap" === dT) {
            if ("running" === TT.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), yT()
          } else "afterPaint" === dT && (dT = "queued", (0, rT.e)(wT.timeStamp, (() => {
            dT = "inTap", yT()
          })))
        };
      for (const rT of ["touchstart", "touchend"]) document.addEventListener(rT, GT, {
        capture: !0,
        signal: NT.signal
      });
      for (const rT of xT.c) document.addEventListener(rT, oT, {
        capture: !0,
        signal: NT.signal
      })
    });
    let AT = 0;
    const DT = null === (dT = YT._autoSuspend) || void 0 === dT ? void 0 : dT.bind(yT.Howler);

    function MT() {
      UT();
      const {
        ctx: TT,
        masterGain: wT
      } = YT;
      return TT && wT ? {
        ctx: TT,
        destination: wT,
        holdAwake: TT => {
          var wT, NT;
          (AT += TT ? 1 : -1, TT) ? null === (wT = YT._autoResume) || void 0 === wT || wT.call(YT): null === (NT = YT._autoSuspend) || void 0 === NT || NT.call(YT)
        },
        sleep: () => {
          var wT;
          if (AT > 0 || "suspending" === YT.state || "running" !== TT.state) return;
          uT(), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT);
          const NT = YT._suspendTimer;
          if (null === NT || void 0 === NT) return;
          clearTimeout(NT), YT._suspendTimer = null, YT.state = "suspending";
          const dT = () => {
            var TT, wT;
            (YT.state = "suspended", YT._resumeAfterSuspend) && (delete YT._resumeAfterSuspend, null === (TT = YT._autoResume) || void 0 === TT || TT.call(YT), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT))
          };
          TT.suspend().then(dT, dT)
        },
        wake: fT
      } : null
    }

    function uT() {
      YT._suspendTimer && (clearTimeout(YT._suspendTimer), YT._suspendTimer = null)
    }

    function fT() {
      const TT = YT.ctx;
      if (TT && "running" !== TT.state) {
        if ("suspending" === YT.state) return YT._resumeAfterSuspend = !0, void TT.resume().catch((() => {}));
        uT(), TT.resume().then(XT, (() => {}))
      }
    }

    function kT() {
      "suspending" !== YT.state ? XT() : YT._resumeAfterSuspend = !0
    }

    function XT() {
      var TT;
      YT.state = "running";
      for (const wT of YT._howls) wT._emit("resume");
      null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
    }

    function UT() {
      var TT;
      (YT.volume(), YT.ctx && YT.autoUnlock) && (null === (TT = YT._unlockAudio) || void 0 === TT || TT.call(YT))
    }
    DT && (YT._autoSuspend = () => AT > 0 ? yT.Howler : DT()), Promise.all([NT.e(239), NT.e(238)]).then((() => NT(12041))).catch((TT => {
      console.error("Button click sound failed to load", TT)
    }))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);