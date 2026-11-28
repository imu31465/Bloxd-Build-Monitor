export const id = 112;
export const ids = [110, 111, 112];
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
  37931: (JJ, ZJ, cJ) => {
    async function eJ(JJ) {
      const ZJ = await fetch(JJ, {
        priority: "low"
      });
      if (!ZJ.ok) throw new Error(`Fetching ${JJ} failed: HTTP ${ZJ.status}`);
      const cJ = ZJ.body.getReader();
      for (; !(await cJ.read()).done;);
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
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
  },
  37918: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      let {
        afterJoin: cJ,
        joining: eJ,
        idle: sJ,
        fetchFile: nJ,
        QJ: WJ = () => !1
      } = ZJ;
      const PJ = ZJ => {
        ZJ >= JJ.length || WJ() || cJ((() => {
          sJ((() => {
            WJ() || (eJ() ? PJ(ZJ) : nJ(JJ[ZJ]).catch((() => {})).finally((() => {
              PJ(ZJ + 1)
            })))
          }))
        }))
      };
      PJ(0)
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  },
  37916: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    const eJ = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37940: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => PJ,
      i: () => WJ
    });
    const eJ = 4;
    let sJ = null;

    function nJ(JJ) {
      return sJ = JJ, () => {
        sJ === JJ && (sJ = null)
      }
    }

    function WJ() {
      return null !== sJ
    }

    function PJ(JJ, ZJ, cJ, nJ) {
      const WJ = function(JJ, ZJ) {
        return "randomCannon" === JJ || "randomFirecracker" === JJ ? "explosion" : JJ.startsWith("gun") ? /_shot_|^headshot/.test(ZJ) ? "combat" : null : JJ.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(ZJ) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(ZJ) ? "container" : null
      }(JJ, ZJ);
      if (null === WJ || !sJ) return;
      cJ * cJ + nJ * nJ >= eJ && sJ(WJ, Math.PI / 2 - Math.atan2(nJ, cJ))
    }
  },
  37927: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      f: () => hJ
    });
    var eJ = cJ(16),
      sJ = cJ(37888),
      nJ = cJ(793),
      WJ = cJ(37931),
      PJ = cJ(5730),
      xJ = cJ(259),
      FJ = cJ(37918);
    const iJ = {
        afterJoin: JJ => {
          (0, nJ.e)(eJ.d.get("gameState"), JJ)
        },
        joining: () => (0, nJ.f)(eJ.d.get("gameState")),
        idle: xJ.d
      },
      hJ = function(JJ) {
        const ZJ = new Set,
          cJ = new Set,
          eJ = ZJ => ZJ.flatMap((ZJ => {
            const cJ = (eJ = (0, sJ.q)(ZJ).src, nJ = JJ.canPlay, eJ.find((JJ => {
              var ZJ;
              const cJ = null === (ZJ = /\.([^.]+)$/.exec(JJ.split("?", 1)[0])) || void 0 === ZJ ? void 0 : ZJ[1];
              return void 0 !== cJ && nJ(cJ.toLowerCase())
            })));
            var eJ, nJ;
            return void 0 === cJ ? [] : [cJ]
          }));
        return nJ => {
          var WJ;
          const PJ = (0, sJ.f)(nJ),
            xJ = [];
          ZJ.has(PJ) || (ZJ.add(PJ), xJ.push(...eJ((0, sJ.j)(PJ).filter((JJ => JJ !== nJ)))));
          const [iJ, hJ] = null !== (WJ = [...sJ.b].find((JJ => {
            let [, ZJ] = JJ;
            return ZJ.includes(PJ)
          }))) && void 0 !== WJ ? WJ : [void 0, []];
          if (void 0 !== iJ && !cJ.has(iJ)) {
            cJ.add(iJ);
            for (const JJ of hJ) ZJ.has(JJ) || (ZJ.add(JJ), xJ.push(...eJ((0, sJ.j)(JJ))))
          }
          xJ.length > 0 && (0, FJ.d)(xJ, JJ)
        }
      }({
        ...iJ,
        fetchFile: WJ.e,
        canPlay: JJ => !!PJ.Howler.codecs(JJ)
      })
  },
  37912: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      i: () => eJ
    });

    function eJ(JJ) {
      return JJ.replace(/[_\-\s]*\d+$/, "") || JJ
    }

    function sJ(JJ, ZJ, cJ) {
      return cJ <= 0 ? 0 : JJ * cJ / Math.max(ZJ, cJ)
    }

    function nJ(JJ, ZJ) {
      const cJ = JJ.getDurationMs();
      return cJ > 0 ? JJ.loudness * Math.max(0, 1 - (ZJ - JJ.startMs) / cJ) : 0
    }
    class WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = JJ, this.maxPerGroup = ZJ, this.voices = []
      }
      admit(JJ) {
        if (this.voices = this.voices.filter((JJ => JJ.isAlive())), null !== JJ.group) {
          const ZJ = this.voices.filter((ZJ => ZJ.group === JJ.group));
          if (ZJ.length >= this.maxPerGroup && !this.dropLeastWorth(ZJ, JJ)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, JJ)) && (this.voices.push(JJ), !0)
      }
      dropLeastWorth(JJ, ZJ) {
        let cJ = null,
          eJ = 1 / 0;
        for (const sJ of JJ) {
          if (!sJ.canStop()) continue;
          const JJ = nJ(sJ, ZJ.startMs);
          JJ < eJ && (cJ = sJ, eJ = JJ)
        }
        return !(!cJ || ZJ.loudness < eJ) && (this.voices.splice(this.voices.indexOf(cJ), 1), cJ.stop(), !0)
      }
    }
  },
  37955: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      e: () => WJ,
      g: () => eJ
    });
    class eJ {
      constructor(JJ) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = JJ
      }
      setMultiplierType(JJ, ZJ) {
        var cJ;
        this.multipliers[JJ] = ZJ, null === (cJ = this._onUpdate) || void 0 === cJ || cJ.call(this)
      }
      removeMultiplier(JJ) {
        var ZJ;
        delete this.multipliers[JJ], null === (ZJ = this._onUpdate) || void 0 === ZJ || ZJ.call(this)
      }
      getMultiplierType(JJ) {
        return this.multipliers[JJ]
      }
      getTotalMultipliedVal() {
        let JJ = 1;
        for (const ZJ in this.multipliers) JJ *= this.multipliers[ZJ];
        return JJ
      }
    }
    class sJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = JJ
      }
      setBooleanType(JJ, ZJ) {
        const cJ = this._getTotalBooleanVal();
        this.booleans[JJ] = !!ZJ;
        const eJ = this.getTotalBooleanVal();
        var sJ;
        eJ !== cJ && (null === (sJ = this._onUpdate) || void 0 === sJ || sJ.call(this, eJ, this.booleans));
        return eJ
      }
      removeBoolean(JJ) {
        const ZJ = this._getTotalBooleanVal();
        delete this.booleans[JJ];
        const cJ = this._getTotalBooleanVal();
        var eJ;
        null !== cJ && cJ !== ZJ && (null === (eJ = this._onUpdate) || void 0 === eJ || eJ.call(this, cJ, this.booleans));
        return null !== cJ && void 0 !== cJ && cJ
      }
      getBooleanType(JJ) {
        return this.booleans[JJ]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var JJ;
        null === (JJ = this._onUpdate) || void 0 === JJ || JJ.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class nJ extends sJ {
      getTotalBooleanVal() {
        const JJ = this._getTotalBooleanVal();
        if (null === JJ) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return JJ
      }
      _getTotalBooleanVal() {
        let JJ = !1,
          ZJ = !0;
        for (const cJ in this.booleans) JJ = !0, ZJ &&= this.booleans[cJ];
        return JJ ? ZJ : null
      }
    }
    class WJ extends sJ {
      getTotalBooleanVal() {
        const JJ = this._getTotalBooleanVal();
        if (null === JJ) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return JJ
      }
      _getTotalBooleanVal() {
        let JJ = !1,
          ZJ = !1;
        for (const cJ in this.booleans) JJ = !0, ZJ ||= this.booleans[cJ];
        return JJ ? ZJ : null
      }
    }
  },
  37946: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      d: () => eJ,
      f: () => sJ
    });
    const eJ = 15,
      sJ = 3,
      nJ = 30
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);