export const id = 112;
export const ids = [110, 111, 112];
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
  37879: (XX, RX, CX) => {
    async function fX(XX) {
      const RX = await fetch(XX, {
        priority: "low"
      });
      if (!RX.ok) throw new Error(`Fetching ${XX} failed: HTTP ${RX.status}`);
      const CX = RX.body.getReader();
      for (; !(await CX.read()).done;);
    }
    CX.d(RX, {
      b: () => fX
    })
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
  },
  37872: (XX, RX, CX) => {
    function fX(XX, RX) {
      let {
        afterJoin: CX,
        joining: fX,
        idle: aX,
        fetchFile: nX,
        MX: AX = () => !1
      } = RX;
      const oX = RX => {
        RX >= XX.length || AX() || CX((() => {
          aX((() => {
            AX() || (fX() ? oX(RX) : nX(XX[RX]).catch((() => {})).finally((() => {
              oX(RX + 1)
            })))
          }))
        }))
      };
      oX(0)
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  37867: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    const fX = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37885: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      f: () => oX,
      h: () => AX
    });
    const fX = 4;
    let aX = null;

    function nX(XX) {
      return aX = XX, () => {
        aX === XX && (aX = null)
      }
    }

    function AX() {
      return null !== aX
    }

    function oX(XX, RX, CX, nX) {
      const AX = function(XX, RX) {
        return "randomCannon" === XX || "randomFirecracker" === XX ? "explosion" : XX.startsWith("gun") ? /_shot_|^headshot/.test(RX) ? "combat" : null : XX.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(RX) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(RX) ? "container" : null
      }(XX, RX);
      if (null === AX || !aX) return;
      CX * CX + nX * nX >= fX && aX(AX, Math.PI / 2 - Math.atan2(nX, CX))
    }
  },
  37877: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => cX,
      e: () => dX
    });
    var fX = CX(23),
      aX = CX(37839),
      nX = CX(838),
      AX = CX(37879),
      oX = CX(5599),
      iX = CX(266),
      LX = CX(37872);
    const cX = {
        afterJoin: XX => {
          (0, nX.b)(fX.d.get("gameState"), XX)
        },
        joining: () => (0, nX.d)(fX.d.get("gameState")),
        idle: iX.c
      },
      dX = function(XX) {
        const RX = new Set,
          CX = new Set,
          fX = RX => RX.flatMap((RX => {
            const CX = (fX = (0, aX.u)(RX).src, nX = XX.canPlay, fX.find((XX => {
              var RX;
              const CX = null === (RX = /\.([^.]+)$/.exec(XX.split("?", 1)[0])) || void 0 === RX ? void 0 : RX[1];
              return void 0 !== CX && nX(CX.toLowerCase())
            })));
            var fX, nX;
            return void 0 === CX ? [] : [CX]
          }));
        return nX => {
          var AX;
          const oX = (0, aX.m)(nX),
            iX = [];
          RX.has(oX) || (RX.add(oX), iX.push(...fX((0, aX.p)(oX).filter((XX => XX !== nX)))));
          const [cX, dX] = null !== (AX = [...aX.b].find((XX => {
            let [, RX] = XX;
            return RX.includes(oX)
          }))) && void 0 !== AX ? AX : [void 0, []];
          if (void 0 !== cX && !CX.has(cX)) {
            CX.add(cX);
            for (const XX of dX) RX.has(XX) || (RX.add(XX), iX.push(...fX((0, aX.p)(XX))))
          }
          iX.length > 0 && (0, LX.e)(iX, XX)
        }
      }({
        ...cX,
        fetchFile: AX.b,
        canPlay: XX => !!oX.Howler.codecs(XX)
      })
  },
  37859: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => aX,
      f: () => fX
    });

    function fX(XX) {
      return XX.replace(/[_\-\s]*\d+$/, "") || XX
    }

    function aX(XX, RX, CX) {
      return CX <= 0 ? 0 : XX * CX / Math.max(RX, CX)
    }

    function nX(XX, RX) {
      const CX = XX.getDurationMs();
      return CX > 0 ? XX.loudness * Math.max(0, 1 - (RX - XX.startMs) / CX) : 0
    }
    class AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = XX, this.maxPerGroup = RX, this.voices = []
      }
      admit(XX) {
        if (this.voices = this.voices.filter((XX => XX.isAlive())), null !== XX.group) {
          const RX = this.voices.filter((RX => RX.group === XX.group));
          if (RX.length >= this.maxPerGroup && !this.dropLeastWorth(RX, XX)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, XX)) && (this.voices.push(XX), !0)
      }
      dropLeastWorth(XX, RX) {
        let CX = null,
          fX = 1 / 0;
        for (const aX of XX) {
          if (!aX.canStop()) continue;
          const XX = nX(aX, RX.startMs);
          XX < fX && (CX = aX, fX = XX)
        }
        return !(!CX || RX.loudness < fX) && (this.voices.splice(this.voices.indexOf(CX), 1), CX.stop(), !0)
      }
    }
  },
  37899: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      c: () => AX,
      g: () => fX
    });
    class fX {
      constructor(XX) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = XX
      }
      setMultiplierType(XX, RX) {
        var CX;
        this.multipliers[XX] = RX, null === (CX = this._onUpdate) || void 0 === CX || CX.call(this)
      }
      removeMultiplier(XX) {
        var RX;
        delete this.multipliers[XX], null === (RX = this._onUpdate) || void 0 === RX || RX.call(this)
      }
      getMultiplierType(XX) {
        return this.multipliers[XX]
      }
      getTotalMultipliedVal() {
        let XX = 1;
        for (const RX in this.multipliers) XX *= this.multipliers[RX];
        return XX
      }
    }
    class aX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = XX
      }
      setBooleanType(XX, RX) {
        const CX = this._getTotalBooleanVal();
        this.booleans[XX] = !!RX;
        const fX = this.getTotalBooleanVal();
        var aX;
        fX !== CX && (null === (aX = this._onUpdate) || void 0 === aX || aX.call(this, fX, this.booleans));
        return fX
      }
      removeBoolean(XX) {
        const RX = this._getTotalBooleanVal();
        delete this.booleans[XX];
        const CX = this._getTotalBooleanVal();
        var fX;
        null !== CX && CX !== RX && (null === (fX = this._onUpdate) || void 0 === fX || fX.call(this, CX, this.booleans));
        return null !== CX && void 0 !== CX && CX
      }
      getBooleanType(XX) {
        return this.booleans[XX]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var XX;
        null === (XX = this._onUpdate) || void 0 === XX || XX.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class nX extends aX {
      getTotalBooleanVal() {
        const XX = this._getTotalBooleanVal();
        if (null === XX) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return XX
      }
      _getTotalBooleanVal() {
        let XX = !1,
          RX = !0;
        for (const CX in this.booleans) XX = !0, RX &&= this.booleans[CX];
        return XX ? RX : null
      }
    }
    class AX extends aX {
      getTotalBooleanVal() {
        const XX = this._getTotalBooleanVal();
        if (null === XX) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return XX
      }
      _getTotalBooleanVal() {
        let XX = !1,
          RX = !1;
        for (const CX in this.booleans) XX = !0, RX ||= this.booleans[CX];
        return XX ? RX : null
      }
    }
  },
  37890: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      d: () => fX,
      g: () => aX
    });
    const fX = 15,
      aX = 3,
      nX = 30
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);