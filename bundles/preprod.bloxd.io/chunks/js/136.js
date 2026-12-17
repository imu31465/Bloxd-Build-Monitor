export const id = 136;
export const ids = [134, 136];
export const modules = {
  38528: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      countDecodesAs: () => LO,
      decodedAudio: () => gO
    });
    var TO = MO(5914),
      SO = MO(7799);
    const HO = SO.Howler,
      IO = new Map;
    let uO = 0;
    const kO = {
        song: 0,
        sound: 0
      },
      aO = new WeakMap,
      QO = new WeakSet;

    function LO(OO, DO) {
      return aO.set(OO, DO), OO
    }

    function gO() {
      return {
        bytes: uO,
        songsDecoded: kO.song,
        soundsDecoded: kO.sound
      }
    }

    function zO(OO) {
      if (QO.has(OO)) return;
      QO.add(OO);
      const DO = 1 === OO.decodeAudioData.length,
        MO = OO.decodeAudioData.bind(OO);
      OO.decodeAudioData = (OO, TO, SO) => {
        const QO = OO => {
          const DO = HO._howls.filter((OO => "loaded" !== OO._state));
          try {
            null === TO || void 0 === TO || TO(OO)
          } finally {
            const MO = DO.find((OO => "loaded" === OO._state));
            void 0 !== MO && "string" === typeof MO._src && function(OO, DO, MO) {
              var TO;
              uO += MO - (null !== (TO = IO.get(DO)) && void 0 !== TO ? TO : 0), IO.set(DO, MO);
              const SO = aO.get(OO);
              void 0 !== SO && kO[SO]++
            }(MO, MO._src, OO.length * OO.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return OO
        };
        if (!DO) return MO(OO, QO, SO);
        const LO = MO(OO).then(QO);
        return LO.catch((OO => {
          null === SO || void 0 === SO || SO(OO)
        })), LO
      }
    }(0, TO.d)(gO);
    const EO = SO.Howl.prototype,
      PO = EO.init;
    EO.init = function(OO) {
      return SO.Howler.volume(), HO.ctx && zO(HO.ctx), PO.call(this, OO)
    };
    const xO = EO.unload;
    EO.unload = function() {
      const OO = this._src,
        DO = xO.call(this);
      if ("string" !== typeof OO) return DO;
      const MO = IO.get(OO);
      return void 0 !== MO && function(OO) {
        return !HO._howls.some((DO => DO._src === OO || "string" === typeof DO._src && OO.indexOf(DO._src) >= 0))
      }(OO) && (IO.delete(OO), uO -= MO), DO
    }
  },
  7799: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      Howl: () => SO.Howl,
      Howler: () => SO.Howler,
      howlerOutput: () => kO,
      howlerResumed: () => UO,
      musicOutput: () => CO,
      readyAudioContext: () => AO,
      resumeHowler: () => KO,
      whenAudioOutput: () => xO
    });
    var TO, SO = MO(7805),
      HO = MO(2136),
      IO = MO(7203);
    const uO = SO.Howler,
      kO = uO;

    function aO() {
      var OO, DO;
      if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
      const MO = navigator.audioSession;
      let TO;
      "auto" === (null === MO || void 0 === MO ? void 0 : MO.type) && (MO.type = "ambient");
      try {
        TO = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const SO = TO.createGain();
      SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
    }
    uO._mobileUnloaded = !0;
    const QO = uO.volume.bind(SO.Howler);
    uO.volume = function() {
      return aO(), QO(...arguments)
    };
    const LO = uO.mute.bind(SO.Howler);
    uO.mute = OO => (aO(), LO(OO));
    const gO = SO.Howl.prototype,
      zO = gO.init;
    gO.init = function(OO) {
      return aO(), zO.call(this, OO)
    };
    let EO = [];
    const PO = uO._setup;

    function xO(OO) {
      uO.ctx && uO.masterGain ? OO() : EO.push(OO)
    }

    function XO() {
      for (; uO._html5AudioPool.length < uO.html5PoolSize;) {
        const OO = new Audio;
        OO._unlocked = !0, uO._releaseHtml5Audio(OO)
      }
      for (const DO of uO._howls)
        if (!DO._webAudio)
          for (const MO of DO._getSoundIds()) {
            var OO;
            const TO = null === (OO = DO._soundById(MO)) || void 0 === OO ? void 0 : OO._node;
            TO && !TO._unlocked && (TO._unlocked = !0, TO.load())
          }
    }
    uO._setup = function() {
      if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
        const DO = EO;
        EO = [];
        for (const MO of DO) try {
          MO()
        } catch (OO) {
          console.error("Audio output waiter failed", OO)
        }
      }
    }, (0, IO.m)() && (uO._unlockAudio = () => {
      const OO = uO.ctx;
      if (uO._audioUnlocked || !OO) return;
      uO.autoUnlock = !1;
      const DO = OO.createBuffer(1, 1, 22050);
      uO._scratchBuffer = DO;
      const MO = new AbortController;
      let TO = "afterPaint";
      const SO = () => {
          var TO;
          if (uO._audioUnlocked) return;
          null === (TO = uO._autoResume) || void 0 === TO || TO.call(uO);
          const SO = OO.createBufferSource();
          SO.buffer = DO, SO.connect(OO.destination), SO.start(0), OO.resume().catch((() => {})), SO.onended = () => {
            SO.disconnect(0), uO._audioUnlocked = !0, MO.abort();
            for (const OO of uO._howls) OO._emit("unlock")
          }
        },
        kO = () => {
          XO(), SO()
        },
        aO = DO => {
          if (XO(), "inTap" === TO) {
            if ("running" === OO.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), SO()
          } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
            TO = "inTap", SO()
          })))
        };
      for (const HO of ["touchstart", "touchend"]) document.addEventListener(HO, kO, {
        capture: !0,
        signal: MO.signal
      });
      for (const HO of IO.e) document.addEventListener(HO, aO, {
        capture: !0,
        signal: MO.signal
      })
    });
    let pO = 0;
    const wO = null === (TO = uO._autoSuspend) || void 0 === TO ? void 0 : TO.bind(SO.Howler);

    function CO() {
      AO();
      const {
        ctx: OO,
        masterGain: DO
      } = uO;
      return OO && DO ? {
        ctx: OO,
        destination: DO,
        holdAwake: OO => {
          var DO, MO;
          (pO += OO ? 1 : -1, OO) ? null === (DO = uO._autoResume) || void 0 === DO || DO.call(uO): null === (MO = uO._autoSuspend) || void 0 === MO || MO.call(uO)
        },
        sleep: () => {
          var DO;
          if (pO > 0 || "suspending" === uO.state || "running" !== OO.state) return;
          ZO(), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO);
          const MO = uO._suspendTimer;
          if (null === MO || void 0 === MO) return;
          clearTimeout(MO), uO._suspendTimer = null, uO.state = "suspending";
          const TO = () => {
            var OO, DO;
            (uO.state = "suspended", uO._resumeAfterSuspend) && (delete uO._resumeAfterSuspend, null === (OO = uO._autoResume) || void 0 === OO || OO.call(uO), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO))
          };
          OO.suspend().then(TO, TO)
        },
        wake: KO
      } : null
    }

    function ZO() {
      uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
    }

    function KO() {
      const OO = uO.ctx;
      if (OO && "running" !== OO.state) {
        if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
        ZO(), OO.resume().then(sO, (() => {}))
      }
    }

    function UO() {
      "suspending" !== uO.state ? sO() : uO._resumeAfterSuspend = !0
    }

    function sO() {
      var OO;
      uO.state = "running";
      for (const DO of uO._howls) DO._emit("resume");
      null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
    }

    function AO() {
      var OO;
      (uO.volume(), uO.ctx && uO.autoUnlock) && (null === (OO = uO._unlockAudio) || void 0 === OO || OO.call(uO))
    }
    wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
      console.error("Button click sound failed to load", OO)
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);