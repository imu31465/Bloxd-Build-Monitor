export const id = 118;
export const ids = [116, 117, 118];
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
  39250: (VV, XV, PV) => {
    async function tV(VV) {
      const XV = await fetch(VV, {
        priority: "low"
      });
      if (!XV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${XV.status}`);
      const PV = XV.body.getReader();
      for (; !(await PV.read()).done;);
    }
    PV.d(XV, {
      d: () => tV
    })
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
  },
  39244: (VV, XV, PV) => {
    function tV(VV, XV) {
      let {
        afterJoin: PV,
        joining: tV,
        idle: pV,
        fetchFile: fV,
        iV: IV = () => !1
      } = XV;
      const SV = XV => {
        XV >= VV.length || IV() || PV((() => {
          pV((() => {
            IV() || (tV() ? SV(XV) : fV(VV[XV]).catch((() => {})).finally((() => {
              SV(XV + 1)
            })))
          }))
        }))
      };
      SV(0)
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  39238: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    const tV = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39261: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => SV,
      g: () => IV
    });
    const tV = 4;
    let pV = null;

    function fV(VV) {
      return pV = VV, () => {
        pV === VV && (pV = null)
      }
    }

    function IV() {
      return null !== pV
    }

    function SV(VV, XV, PV, fV) {
      const IV = function(VV, XV) {
        return "randomCannon" === VV || "randomFirecracker" === VV ? "explosion" : VV.startsWith("gun") ? /_shot_|^headshot/.test(XV) ? "combat" : null : VV.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(XV) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(XV) ? "container" : null
      }(VV, XV);
      if (null === IV || !pV) return;
      PV * PV + fV * fV >= tV && pV(IV, Math.PI / 2 - Math.atan2(fV, PV))
    }
  },
  39248: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => ZV,
      e: () => cV
    });
    var tV = PV(24),
      pV = PV(39215),
      fV = PV(928),
      IV = PV(39250),
      SV = PV(6303),
      gV = PV(278),
      jV = PV(39244);
    const ZV = {
        afterJoin: VV => {
          (0, fV.d)(tV.b.get("gameState"), VV)
        },
        joining: () => (0, fV.f)(tV.b.get("gameState")),
        idle: gV.c
      },
      cV = function(VV) {
        const XV = new Set,
          PV = new Set,
          tV = XV => XV.flatMap((XV => {
            const PV = (tV = (0, pV.y)(XV).src, fV = VV.canPlay, tV.find((VV => {
              var XV;
              const PV = null === (XV = /\.([^.]+)$/.exec(VV.split("?", 1)[0])) || void 0 === XV ? void 0 : XV[1];
              return void 0 !== PV && fV(PV.toLowerCase())
            })));
            var tV, fV;
            return void 0 === PV ? [] : [PV]
          }));
        return fV => {
          var IV;
          const SV = (0, pV.o)(fV),
            gV = [];
          XV.has(SV) || (XV.add(SV), gV.push(...tV((0, pV.p)(SV).filter((VV => VV !== fV)))));
          const [ZV, cV] = null !== (IV = [...pV.d].find((VV => {
            let [, XV] = VV;
            return XV.includes(SV)
          }))) && void 0 !== IV ? IV : [void 0, []];
          if (void 0 !== ZV && !PV.has(ZV)) {
            PV.add(ZV);
            for (const VV of cV) XV.has(VV) || (XV.add(VV), gV.push(...tV((0, pV.p)(VV))))
          }
          gV.length > 0 && (0, jV.e)(gV, VV)
        }
      }({
        ...ZV,
        fetchFile: IV.d,
        canPlay: VV => !!SV.Howler.codecs(VV)
      })
  },
  39232: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      g: () => pV,
      i: () => tV
    });

    function tV(VV) {
      return VV.replace(/[_\-\s]*\d+$/, "") || VV
    }

    function pV(VV, XV, PV) {
      return PV <= 0 ? 0 : VV * PV / Math.max(XV, PV)
    }

    function fV(VV, XV) {
      const PV = VV.getDurationMs();
      return PV > 0 ? VV.loudness * Math.max(0, 1 - (XV - VV.startMs) / PV) : 0
    }
    class IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = VV, this.maxPerGroup = XV, this.voices = []
      }
      admit(VV) {
        if (this.voices = this.voices.filter((VV => VV.isAlive())), null !== VV.group) {
          const XV = this.voices.filter((XV => XV.group === VV.group));
          if (XV.length >= this.maxPerGroup && !this.dropLeastWorth(XV, VV)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, VV)) && (this.voices.push(VV), !0)
      }
      dropLeastWorth(VV, XV) {
        let PV = null,
          tV = 1 / 0;
        for (const pV of VV) {
          if (!pV.canStop()) continue;
          const VV = fV(pV, XV.startMs);
          VV < tV && (PV = pV, tV = VV)
        }
        return !(!PV || XV.loudness < tV) && (this.voices.splice(this.voices.indexOf(PV), 1), PV.stop(), !0)
      }
    }
  },
  39254: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => nV,
      g: () => wV
    });
    var tV = PV(4265),
      pV = PV(6303);
    const fV = 1600,
      IV = 1,
      SV = .08,
      gV = .1,
      jV = 30;
    let ZV = null,
      cV = !1,
      bV = !1,
      kV = null,
      LV = !1;

    function TV(VV) {
      return Math.min(2e4, VV.sampleRate / 2)
    }

    function wV(VV) {
      if (LV = VV, VV === bV) return;
      const {
        ctx: XV,
        masterGain: PV
      } = pV.Howler;
      if (!XV || !PV) return bV = !1, void((0, tV.o)("audio") && (0, tV.i)("audio", `water: no audio output yet, not muffled (${VV?"under":"out"})`));
      bV = VV, null !== kV && (clearTimeout(kV), kV = null), ZV && ZV.context === XV && cV || (ZV = XV.createBiquadFilter(), ZV.type = "lowpass", ZV.Q.value = IV, cV = !1);
      const wV = ZV.frequency,
        nV = XV.currentTime;
      if (wV.cancelScheduledValues(nV), VV) return cV ? wV.setValueAtTime(wV.value, nV) : (wV.setValueAtTime(TV(XV), nV), ZV.connect(XV.destination), PV.connect(ZV), sV(PV, XV.destination), cV = !0, (0, tV.o)("audio") && (0, tV.i)("audio", `water: low-pass in the graph (context ${XV.state}, ${XV.sampleRate} Hz)`)), void wV.exponentialRampToValueAtTime(fV, nV + SV);
      wV.setValueAtTime(wV.value, nV), wV.exponentialRampToValueAtTime(TV(XV), nV + gV), kV = setTimeout(eV, 1e3 * gV + jV)
    }

    function nV() {
      LV = !1, bV = !1, null !== kV && (clearTimeout(kV), kV = null), eV()
    }

    function eV() {
      if (kV = null, !cV || !ZV) return;
      cV = !1;
      const {
        masterGain: VV
      } = pV.Howler, XV = ZV.context;
      VV && VV.context === XV && (VV.connect(XV.destination), sV(VV, ZV)), ZV.disconnect(), (0, tV.o)("audio") && (0, tV.i)("audio", "water: low-pass out of the graph")
    }

    function sV(VV, XV) {
      try {
        VV.disconnect(XV)
      } catch {}
    }(0, pV.whenAudioOutput)((function() {
      LV && wV(!0)
    }))
  },
  39278: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      e: () => IV,
      f: () => tV
    });
    class tV {
      constructor(VV) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = VV
      }
      setMultiplierType(VV, XV) {
        var PV;
        this.multipliers[VV] = XV, null === (PV = this._onUpdate) || void 0 === PV || PV.call(this)
      }
      removeMultiplier(VV) {
        var XV;
        delete this.multipliers[VV], null === (XV = this._onUpdate) || void 0 === XV || XV.call(this)
      }
      getMultiplierType(VV) {
        return this.multipliers[VV]
      }
      getTotalMultipliedVal() {
        let VV = 1;
        for (const XV in this.multipliers) VV *= this.multipliers[XV];
        return VV
      }
    }
    class pV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = VV
      }
      setBooleanType(VV, XV) {
        const PV = this._getTotalBooleanVal();
        this.booleans[VV] = !!XV;
        const tV = this.getTotalBooleanVal();
        var pV;
        tV !== PV && (null === (pV = this._onUpdate) || void 0 === pV || pV.call(this, tV, this.booleans));
        return tV
      }
      removeBoolean(VV) {
        const XV = this._getTotalBooleanVal();
        delete this.booleans[VV];
        const PV = this._getTotalBooleanVal();
        var tV;
        null !== PV && PV !== XV && (null === (tV = this._onUpdate) || void 0 === tV || tV.call(this, PV, this.booleans));
        return null !== PV && void 0 !== PV && PV
      }
      getBooleanType(VV) {
        return this.booleans[VV]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var VV;
        null === (VV = this._onUpdate) || void 0 === VV || VV.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class fV extends pV {
      getTotalBooleanVal() {
        const VV = this._getTotalBooleanVal();
        if (null === VV) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return VV
      }
      _getTotalBooleanVal() {
        let VV = !1,
          XV = !0;
        for (const PV in this.booleans) VV = !0, XV &&= this.booleans[PV];
        return VV ? XV : null
      }
    }
    class IV extends pV {
      getTotalBooleanVal() {
        const VV = this._getTotalBooleanVal();
        if (null === VV) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return VV
      }
      _getTotalBooleanVal() {
        let VV = !1,
          XV = !1;
        for (const PV in this.booleans) VV = !0, XV ||= this.booleans[PV];
        return VV ? XV : null
      }
    }
  },
  39269: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => tV,
      i: () => pV
    });
    const tV = 15,
      pV = 3,
      fV = 30
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);