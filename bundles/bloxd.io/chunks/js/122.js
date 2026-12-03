export const id = 122;
export const ids = [120, 121, 122];
export const modules = {
  39659: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      countDecodesAs: () => oU,
      decodedAudio: () => WU
    });
    var tU = FU(4820),
      aU = FU(6491);
    const gU = aU.Howler,
      pU = new Map;
    let nU = 0;
    const NU = {
        song: 0,
        sound: 0
      },
      dU = new WeakMap,
      AU = new WeakSet;

    function oU(UU, uU) {
      return dU.set(UU, uU), UU
    }

    function WU() {
      return {
        bytes: nU,
        songsDecoded: NU.song,
        soundsDecoded: NU.sound
      }
    }

    function KU(UU) {
      if (AU.has(UU)) return;
      AU.add(UU);
      const uU = 1 === UU.decodeAudioData.length,
        FU = UU.decodeAudioData.bind(UU);
      UU.decodeAudioData = (UU, tU, aU) => {
        const AU = UU => {
          const uU = gU._howls.filter((UU => "loaded" !== UU._state));
          try {
            null === tU || void 0 === tU || tU(UU)
          } finally {
            const FU = uU.find((UU => "loaded" === UU._state));
            void 0 !== FU && "string" === typeof FU._src && function(UU, uU, FU) {
              var tU;
              nU += FU - (null !== (tU = pU.get(uU)) && void 0 !== tU ? tU : 0), pU.set(uU, FU);
              const aU = dU.get(UU);
              void 0 !== aU && NU[aU]++
            }(FU, FU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return UU
        };
        if (!uU) return FU(UU, AU, aU);
        const oU = FU(UU).then(AU);
        return oU.catch((UU => {
          null === aU || void 0 === aU || aU(UU)
        })), oU
      }
    }(0, tU.e)(WU);
    const xU = aU.Howl.prototype,
      LU = xU.init;
    xU.init = function(UU) {
      return aU.Howler.volume(), gU.ctx && KU(gU.ctx), LU.call(this, UU)
    };
    const eU = xU.unload;
    xU.unload = function() {
      const UU = this._src,
        uU = eU.call(this);
      if ("string" !== typeof UU) return uU;
      const FU = pU.get(UU);
      return void 0 !== FU && function(UU) {
        return !gU._howls.some((uU => uU._src === UU || "string" === typeof uU._src && UU.indexOf(uU._src) >= 0))
      }(UU) && (pU.delete(UU), nU -= FU), uU
    }
  },
  39689: (UU, uU, FU) => {
    async function tU(UU) {
      const uU = await fetch(UU, {
        priority: "low"
      });
      if (!uU.ok) throw new Error(`Fetching ${UU} failed: HTTP ${uU.status}`);
      const FU = uU.body.getReader();
      for (; !(await FU.read()).done;);
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  6491: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Howl: () => aU.Howl,
      Howler: () => aU.Howler,
      musicOutput: () => CU,
      readyAudioContext: () => vU,
      whenAudioOutput: () => LU
    });
    var tU, aU = FU(6493),
      gU = FU(5441),
      pU = FU(6183);
    const nU = aU.Howler;

    function NU() {
      var UU, uU;
      if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
      const FU = navigator.audioSession;
      let tU;
      "auto" === (null === FU || void 0 === FU ? void 0 : FU.type) && (FU.type = "ambient");
      try {
        tU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aU = tU.createGain();
      aU.gain.setValueAtTime(nU._muted ? 0 : null !== (UU = nU._volume) && void 0 !== UU ? UU : 1, tU.currentTime), aU.connect(tU.destination), nU.ctx = tU, nU.masterGain = aU, null === (uU = nU._setup) || void 0 === uU || uU.call(nU)
    }
    nU._mobileUnloaded = !0;
    const dU = nU.volume.bind(aU.Howler);
    nU.volume = function() {
      return NU(), dU(...arguments)
    };
    const AU = nU.mute.bind(aU.Howler);
    nU.mute = UU => (NU(), AU(UU));
    const oU = aU.Howl.prototype,
      WU = oU.init;
    oU.init = function(UU) {
      return NU(), WU.call(this, UU)
    };
    let KU = [];
    const xU = nU._setup;

    function LU(UU) {
      nU.ctx && nU.masterGain ? UU() : KU.push(UU)
    }

    function eU() {
      for (; nU._html5AudioPool.length < nU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, nU._releaseHtml5Audio(UU)
      }
      for (const uU of nU._howls)
        if (!uU._webAudio)
          for (const FU of uU._getSoundIds()) {
            var UU;
            const tU = null === (UU = uU._soundById(FU)) || void 0 === UU ? void 0 : UU._node;
            tU && !tU._unlocked && (tU._unlocked = !0, tU.load())
          }
    }
    nU._setup = function() {
      if (null === xU || void 0 === xU || xU.call(this), nU.ctx && nU.masterGain && KU.length > 0) {
        const uU = KU;
        KU = [];
        for (const FU of uU) try {
          FU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, pU.f)() && (nU._unlockAudio = () => {
      const UU = nU.ctx;
      if (nU._audioUnlocked || !UU) return;
      nU.autoUnlock = !1;
      const uU = UU.createBuffer(1, 1, 22050);
      nU._scratchBuffer = uU;
      const FU = new AbortController;
      let tU = "afterPaint";
      const aU = () => {
          var tU;
          if (nU._audioUnlocked) return;
          null === (tU = nU._autoResume) || void 0 === tU || tU.call(nU);
          const aU = UU.createBufferSource();
          aU.buffer = uU, aU.connect(UU.destination), aU.start(0), UU.resume().catch((() => {})), aU.onended = () => {
            aU.disconnect(0), nU._audioUnlocked = !0, FU.abort();
            for (const UU of nU._howls) UU._emit("unlock")
          }
        },
        NU = () => {
          eU(), aU()
        },
        dU = uU => {
          if (eU(), "inTap" === tU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aU()
          } else "afterPaint" === tU && (tU = "queued", (0, gU.c)(uU.timeStamp, (() => {
            tU = "inTap", aU()
          })))
        };
      for (const gU of ["touchstart", "touchend"]) document.addEventListener(gU, NU, {
        capture: !0,
        signal: FU.signal
      });
      for (const gU of pU.b) document.addEventListener(gU, dU, {
        capture: !0,
        signal: FU.signal
      })
    });
    let bU = 0;
    const qU = null === (tU = nU._autoSuspend) || void 0 === tU ? void 0 : tU.bind(aU.Howler);

    function CU() {
      vU();
      const {
        ctx: UU,
        masterGain: uU
      } = nU;
      return UU && uU ? {
        ctx: UU,
        destination: uU,
        holdAwake: UU => {
          var uU, FU;
          (bU += UU ? 1 : -1, UU) ? null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU): null === (FU = nU._autoSuspend) || void 0 === FU || FU.call(nU)
        },
        wake: () => {
          var uU;
          "running" !== UU.state && (null === (uU = nU._autoResume) || void 0 === uU || uU.call(nU), UU.resume().catch((() => {})))
        }
      } : null
    }

    function vU() {
      var UU;
      (nU.volume(), nU.ctx && nU.autoUnlock) && (null === (UU = nU._unlockAudio) || void 0 === UU || UU.call(nU))
    }
    qU && (nU._autoSuspend = () => bU > 0 ? aU.Howler : qU())
  },
  39683: (UU, uU, FU) => {
    function tU(UU, uU) {
      let {
        afterJoin: FU,
        joining: tU,
        idle: aU,
        fetchFile: gU,
        oU: pU = () => !1
      } = uU;
      const nU = uU => {
        uU >= UU.length || pU() || FU((() => {
          aU((() => {
            pU() || (tU() ? nU(uU) : gU(UU[uU]).catch((() => {})).finally((() => {
              nU(uU + 1)
            })))
          }))
        }))
      };
      nU(0)
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  39676: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39706: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => nU,
      k: () => pU
    });
    const tU = 4;
    let aU = null;

    function gU(UU) {
      return aU = UU, () => {
        aU === UU && (aU = null)
      }
    }

    function pU() {
      return null !== aU
    }

    function nU(UU, uU, FU, gU) {
      const pU = function(UU, uU) {
        return "randomCannon" === UU || "randomFirecracker" === UU ? "explosion" : UU.startsWith("gun") ? /_shot_|^headshot/.test(uU) ? "combat" : null : UU.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(uU) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(uU) ? "container" : null
      }(UU, uU);
      if (null === pU || !aU) return;
      FU * FU + gU * gU >= tU && aU(pU, Math.PI / 2 - Math.atan2(gU, FU))
    }
  },
  39687: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU,
      e: () => oU
    });
    var tU = FU(22),
      aU = FU(39651),
      gU = FU(957),
      pU = FU(39689),
      nU = FU(6491),
      NU = FU(281),
      dU = FU(39683);
    const AU = {
        afterJoin: UU => {
          (0, gU.e)(tU.d.get("gameState"), UU)
        },
        joining: () => (0, gU.g)(tU.d.get("gameState")),
        idle: NU.e
      },
      oU = function(UU) {
        const uU = new Set,
          FU = new Set,
          tU = uU => uU.flatMap((uU => {
            const FU = (tU = (0, aU.t)(uU).src, gU = UU.canPlay, tU.find((UU => {
              var uU;
              const FU = null === (uU = /\.([^.]+)$/.exec(UU.split("?", 1)[0])) || void 0 === uU ? void 0 : uU[1];
              return void 0 !== FU && gU(FU.toLowerCase())
            })));
            var tU, gU;
            return void 0 === FU ? [] : [FU]
          }));
        return gU => {
          var pU;
          const nU = (0, aU.m)(gU),
            NU = [];
          uU.has(nU) || (uU.add(nU), NU.push(...tU((0, aU.n)(nU).filter((UU => UU !== gU)))));
          const [AU, oU] = null !== (pU = [...aU.e].find((UU => {
            let [, uU] = UU;
            return uU.includes(nU)
          }))) && void 0 !== pU ? pU : [void 0, []];
          if (void 0 !== AU && !FU.has(AU)) {
            FU.add(AU);
            for (const UU of oU) uU.has(UU) || (uU.add(UU), NU.push(...tU((0, aU.n)(UU))))
          }
          NU.length > 0 && (0, dU.c)(NU, UU)
        }
      }({
        ...AU,
        fetchFile: pU.e,
        canPlay: UU => !!nU.Howler.codecs(UU)
      })
  },
  39672: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => aU,
      i: () => tU
    });

    function tU(UU) {
      return UU.replace(/[_\-\s]*\d+$/, "") || UU
    }

    function aU(UU, uU, FU) {
      return FU <= 0 ? 0 : UU * FU / Math.max(uU, FU)
    }

    function gU(UU, uU) {
      const FU = UU.getDurationMs();
      return FU > 0 ? UU.loudness * Math.max(0, 1 - (uU - UU.startMs) / FU) : 0
    }
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = UU, this.maxPerGroup = uU, this.voices = []
      }
      admit(UU) {
        if (this.voices = this.voices.filter((UU => UU.isAlive())), null !== UU.group) {
          const uU = this.voices.filter((uU => uU.group === UU.group));
          if (uU.length >= this.maxPerGroup && !this.dropLeastWorth(uU, UU)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, UU)) && (this.voices.push(UU), !0)
      }
      dropLeastWorth(UU, uU) {
        let FU = null,
          tU = 1 / 0;
        for (const aU of UU) {
          if (!aU.canStop()) continue;
          const UU = gU(aU, uU.startMs);
          UU < tU && (FU = aU, tU = UU)
        }
        return !(!FU || uU.loudness < tU) && (this.voices.splice(this.voices.indexOf(FU), 1), FU.stop(), !0)
      }
    }
  },
  39698: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => bU,
      d: () => eU
    });
    var tU = FU(4437),
      aU = FU(6491);
    const gU = 1600,
      pU = 1,
      nU = .08,
      NU = .1,
      dU = 30;
    let AU = null,
      oU = !1,
      WU = !1,
      KU = null,
      xU = !1;

    function LU(UU) {
      return Math.min(2e4, UU.sampleRate / 2)
    }

    function eU(UU) {
      if (xU = UU, UU === WU) return;
      const {
        ctx: uU,
        masterGain: FU
      } = aU.Howler;
      if (!uU || !FU) return WU = !1, void((0, tU.q)("audio") && (0, tU.l)("audio", `water: no audio output yet, not muffled (${UU?"under":"out"})`));
      WU = UU, null !== KU && (clearTimeout(KU), KU = null), AU && AU.context === uU && oU || (AU = uU.createBiquadFilter(), AU.type = "lowpass", AU.Q.value = pU, oU = !1);
      const eU = AU.frequency,
        bU = uU.currentTime;
      if (eU.cancelScheduledValues(bU), UU) return oU ? eU.setValueAtTime(eU.value, bU) : (eU.setValueAtTime(LU(uU), bU), AU.connect(uU.destination), FU.connect(AU), CU(FU, uU.destination), oU = !0, (0, tU.q)("audio") && (0, tU.l)("audio", `water: low-pass in the graph (context ${uU.state}, ${uU.sampleRate} Hz)`)), void eU.exponentialRampToValueAtTime(gU, bU + nU);
      eU.setValueAtTime(eU.value, bU), eU.exponentialRampToValueAtTime(LU(uU), bU + NU), KU = setTimeout(qU, 1e3 * NU + dU)
    }

    function bU() {
      xU = !1, WU = !1, null !== KU && (clearTimeout(KU), KU = null), qU()
    }

    function qU() {
      if (KU = null, !oU || !AU) return;
      oU = !1;
      const {
        masterGain: UU
      } = aU.Howler, uU = AU.context;
      UU && UU.context === uU && (UU.connect(uU.destination), CU(UU, AU)), AU.disconnect(), (0, tU.q)("audio") && (0, tU.l)("audio", "water: low-pass out of the graph")
    }

    function CU(UU, uU) {
      try {
        UU.disconnect(uU)
      } catch {}
    }(0, aU.whenAudioOutput)((function() {
      xU && eU(!0)
    }))
  },
  39721: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      f: () => pU,
      h: () => tU
    });
    class tU {
      constructor(UU) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = UU
      }
      setMultiplierType(UU, uU) {
        var FU;
        this.multipliers[UU] = uU, null === (FU = this._onUpdate) || void 0 === FU || FU.call(this)
      }
      removeMultiplier(UU) {
        var uU;
        delete this.multipliers[UU], null === (uU = this._onUpdate) || void 0 === uU || uU.call(this)
      }
      getMultiplierType(UU) {
        return this.multipliers[UU]
      }
      getTotalMultipliedVal() {
        let UU = 1;
        for (const uU in this.multipliers) UU *= this.multipliers[uU];
        return UU
      }
    }
    class aU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = UU
      }
      setBooleanType(UU, uU) {
        const FU = this._getTotalBooleanVal();
        this.booleans[UU] = !!uU;
        const tU = this.getTotalBooleanVal();
        var aU;
        tU !== FU && (null === (aU = this._onUpdate) || void 0 === aU || aU.call(this, tU, this.booleans));
        return tU
      }
      removeBoolean(UU) {
        const uU = this._getTotalBooleanVal();
        delete this.booleans[UU];
        const FU = this._getTotalBooleanVal();
        var tU;
        null !== FU && FU !== uU && (null === (tU = this._onUpdate) || void 0 === tU || tU.call(this, FU, this.booleans));
        return null !== FU && void 0 !== FU && FU
      }
      getBooleanType(UU) {
        return this.booleans[UU]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var UU;
        null === (UU = this._onUpdate) || void 0 === UU || UU.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class gU extends aU {
      getTotalBooleanVal() {
        const UU = this._getTotalBooleanVal();
        if (null === UU) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return UU
      }
      _getTotalBooleanVal() {
        let UU = !1,
          uU = !0;
        for (const FU in this.booleans) UU = !0, uU &&= this.booleans[FU];
        return UU ? uU : null
      }
    }
    class pU extends aU {
      getTotalBooleanVal() {
        const UU = this._getTotalBooleanVal();
        if (null === UU) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return UU
      }
      _getTotalBooleanVal() {
        let UU = !1,
          uU = !1;
        for (const FU in this.booleans) UU = !0, uU ||= this.booleans[FU];
        return UU ? uU : null
      }
    }
  },
  39715: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      e: () => tU,
      g: () => aU
    });
    const tU = 15,
      aU = 3,
      gU = 30
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);