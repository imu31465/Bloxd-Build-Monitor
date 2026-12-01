export const id = 118;
export const ids = [116, 117, 118];
export const modules = {
  38736: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      countDecodesAs: () => qF,
      decodedAudio: () => gF
    });
    var HF = pF(4316),
      oF = pF(6131);
    const vF = oF.Howler,
      WF = new Map;
    let tF = 0;
    const KF = {
        song: 0,
        sound: 0
      },
      zF = new WeakMap,
      CF = new WeakSet;

    function qF(FF, jF) {
      return zF.set(FF, jF), FF
    }

    function gF() {
      return {
        bytes: tF,
        songsDecoded: KF.song,
        soundsDecoded: KF.sound
      }
    }

    function iF(FF) {
      if (CF.has(FF)) return;
      CF.add(FF);
      const jF = 1 === FF.decodeAudioData.length,
        pF = FF.decodeAudioData.bind(FF);
      FF.decodeAudioData = (FF, HF, oF) => {
        const CF = FF => {
          const jF = vF._howls.filter((FF => "loaded" !== FF._state));
          try {
            null === HF || void 0 === HF || HF(FF)
          } finally {
            const pF = jF.find((FF => "loaded" === FF._state));
            void 0 !== pF && "string" === typeof pF._src && function(FF, jF, pF) {
              var HF;
              tF += pF - (null !== (HF = WF.get(jF)) && void 0 !== HF ? HF : 0), WF.set(jF, pF);
              const oF = zF.get(FF);
              void 0 !== oF && KF[oF]++
            }(pF, pF._src, FF.length * FF.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return FF
        };
        if (!jF) return pF(FF, CF, oF);
        const qF = pF(FF).then(CF);
        return qF.catch((FF => {
          null === oF || void 0 === oF || oF(FF)
        })), qF
      }
    }(0, HF.c)(gF);
    const lF = oF.Howl.prototype,
      sF = lF.init;
    lF.init = function(FF) {
      return oF.Howler.volume(), vF.ctx && iF(vF.ctx), sF.call(this, FF)
    };
    const ZF = lF.unload;
    lF.unload = function() {
      const FF = this._src,
        jF = ZF.call(this);
      if ("string" !== typeof FF) return jF;
      const pF = WF.get(FF);
      return void 0 !== pF && function(FF) {
        return !vF._howls.some((jF => jF._src === FF || "string" === typeof jF._src && FF.indexOf(jF._src) >= 0))
      }(FF) && (WF.delete(FF), tF -= pF), jF
    }
  },
  38767: (FF, jF, pF) => {
    async function HF(FF) {
      const jF = await fetch(FF, {
        priority: "low"
      });
      if (!jF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${jF.status}`);
      const pF = jF.body.getReader();
      for (; !(await pF.read()).done;);
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  6131: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Howl: () => oF.Howl,
      Howler: () => oF.Howler,
      musicOutput: () => RF,
      readyAudioContext: () => DF,
      whenAudioOutput: () => sF
    });
    var HF, oF = pF(6140),
      vF = pF(5023),
      WF = pF(5835);
    const tF = oF.Howler;

    function KF() {
      var FF, jF;
      if (tF.ctx || !tF.usingWebAudio || "undefined" === typeof AudioContext || !(0, WF.f)()) return;
      const pF = navigator.audioSession;
      let HF;
      "auto" === (null === pF || void 0 === pF ? void 0 : pF.type) && (pF.type = "ambient");
      try {
        HF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const oF = HF.createGain();
      oF.gain.setValueAtTime(tF._muted ? 0 : null !== (FF = tF._volume) && void 0 !== FF ? FF : 1, HF.currentTime), oF.connect(HF.destination), tF.ctx = HF, tF.masterGain = oF, null === (jF = tF._setup) || void 0 === jF || jF.call(tF)
    }
    tF._mobileUnloaded = !0;
    const zF = tF.volume.bind(oF.Howler);
    tF.volume = function() {
      return KF(), zF(...arguments)
    };
    const CF = tF.mute.bind(oF.Howler);
    tF.mute = FF => (KF(), CF(FF));
    const qF = oF.Howl.prototype,
      gF = qF.init;
    qF.init = function(FF) {
      return KF(), gF.call(this, FF)
    };
    let iF = [];
    const lF = tF._setup;

    function sF(FF) {
      tF.ctx && tF.masterGain ? FF() : iF.push(FF)
    }

    function ZF() {
      for (; tF._html5AudioPool.length < tF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, tF._releaseHtml5Audio(FF)
      }
      for (const jF of tF._howls)
        if (!jF._webAudio)
          for (const pF of jF._getSoundIds()) {
            var FF;
            const HF = null === (FF = jF._soundById(pF)) || void 0 === FF ? void 0 : FF._node;
            HF && !HF._unlocked && (HF._unlocked = !0, HF.load())
          }
    }
    tF._setup = function() {
      if (null === lF || void 0 === lF || lF.call(this), tF.ctx && tF.masterGain && iF.length > 0) {
        const jF = iF;
        iF = [];
        for (const pF of jF) try {
          pF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, WF.f)() && (tF._unlockAudio = () => {
      const FF = tF.ctx;
      if (tF._audioUnlocked || !FF) return;
      tF.autoUnlock = !1;
      const jF = FF.createBuffer(1, 1, 22050);
      tF._scratchBuffer = jF;
      const pF = new AbortController;
      let HF = "afterPaint";
      const oF = () => {
          var HF;
          if (tF._audioUnlocked) return;
          null === (HF = tF._autoResume) || void 0 === HF || HF.call(tF);
          const oF = FF.createBufferSource();
          oF.buffer = jF, oF.connect(FF.destination), oF.start(0), FF.resume().catch((() => {})), oF.onended = () => {
            oF.disconnect(0), tF._audioUnlocked = !0, pF.abort();
            for (const FF of tF._howls) FF._emit("unlock")
          }
        },
        KF = () => {
          ZF(), oF()
        },
        zF = jF => {
          if (ZF(), "inTap" === HF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), oF()
          } else "afterPaint" === HF && (HF = "queued", (0, vF.b)(jF.timeStamp, (() => {
            HF = "inTap", oF()
          })))
        };
      for (const vF of ["touchstart", "touchend"]) document.addEventListener(vF, KF, {
        capture: !0,
        signal: pF.signal
      });
      for (const vF of WF.c) document.addEventListener(vF, zF, {
        capture: !0,
        signal: pF.signal
      })
    });
    let yF = 0;
    const JF = null === (HF = tF._autoSuspend) || void 0 === HF ? void 0 : HF.bind(oF.Howler);

    function RF() {
      DF();
      const {
        ctx: FF,
        masterGain: jF
      } = tF;
      return FF && jF ? {
        ctx: FF,
        destination: jF,
        holdAwake: FF => {
          var jF, pF;
          (yF += FF ? 1 : -1, FF) ? null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF): null === (pF = tF._autoSuspend) || void 0 === pF || pF.call(tF)
        },
        wake: () => {
          var jF;
          "running" !== FF.state && (null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF), FF.resume().catch((() => {})))
        }
      } : null
    }

    function DF() {
      var FF;
      (tF.volume(), tF.ctx && tF.autoUnlock) && (null === (FF = tF._unlockAudio) || void 0 === FF || FF.call(tF))
    }
    JF && (tF._autoSuspend = () => yF > 0 ? oF.Howler : JF())
  },
  38756: (FF, jF, pF) => {
    function HF(FF, jF) {
      let {
        afterJoin: pF,
        joining: HF,
        idle: oF,
        fetchFile: vF,
        xF: WF = () => !1
      } = jF;
      const tF = jF => {
        jF >= FF.length || WF() || pF((() => {
          oF((() => {
            WF() || (HF() ? tF(jF) : vF(FF[jF]).catch((() => {})).finally((() => {
              tF(jF + 1)
            })))
          }))
        }))
      };
      tF(0)
    }
    pF.d(jF, {
      c: () => HF
    })
  },
  38753: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    const HF = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38781: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => tF,
      i: () => WF
    });
    const HF = 4;
    let oF = null;

    function vF(FF) {
      return oF = FF, () => {
        oF === FF && (oF = null)
      }
    }

    function WF() {
      return null !== oF
    }

    function tF(FF, jF, pF, vF) {
      const WF = function(FF, jF) {
        return "randomCannon" === FF || "randomFirecracker" === FF ? "explosion" : FF.startsWith("gun") ? /_shot_|^headshot/.test(jF) ? "combat" : null : FF.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(jF) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(jF) ? "container" : null
      }(FF, jF);
      if (null === WF || !oF) return;
      pF * pF + vF * vF >= HF && oF(WF, Math.PI / 2 - Math.atan2(vF, pF))
    }
  },
  38758: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => CF,
      h: () => qF
    });
    var HF = pF(20),
      oF = pF(38723),
      vF = pF(907),
      WF = pF(38767),
      tF = pF(6131),
      KF = pF(242),
      zF = pF(38756);
    const CF = {
        afterJoin: FF => {
          (0, vF.b)(HF.e.get("gameState"), FF)
        },
        joining: () => (0, vF.f)(HF.e.get("gameState")),
        idle: KF.d
      },
      qF = function(FF) {
        const jF = new Set,
          pF = new Set,
          HF = jF => jF.flatMap((jF => {
            const pF = (HF = (0, oF.q)(jF).src, vF = FF.canPlay, HF.find((FF => {
              var jF;
              const pF = null === (jF = /\.([^.]+)$/.exec(FF.split("?", 1)[0])) || void 0 === jF ? void 0 : jF[1];
              return void 0 !== pF && vF(pF.toLowerCase())
            })));
            var HF, vF;
            return void 0 === pF ? [] : [pF]
          }));
        return vF => {
          var WF;
          const tF = (0, oF.i)(vF),
            KF = [];
          jF.has(tF) || (jF.add(tF), KF.push(...HF((0, oF.l)(tF).filter((FF => FF !== vF)))));
          const [CF, qF] = null !== (WF = [...oF.c].find((FF => {
            let [, jF] = FF;
            return jF.includes(tF)
          }))) && void 0 !== WF ? WF : [void 0, []];
          if (void 0 !== CF && !pF.has(CF)) {
            pF.add(CF);
            for (const FF of qF) jF.has(FF) || (jF.add(FF), KF.push(...HF((0, oF.l)(FF))))
          }
          KF.length > 0 && (0, zF.c)(KF, FF)
        }
      }({
        ...CF,
        fetchFile: WF.d,
        canPlay: FF => !!tF.Howler.codecs(FF)
      })
  },
  38748: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => oF,
      g: () => HF
    });

    function HF(FF) {
      return FF.replace(/[_\-\s]*\d+$/, "") || FF
    }

    function oF(FF, jF, pF) {
      return pF <= 0 ? 0 : FF * pF / Math.max(jF, pF)
    }

    function vF(FF, jF) {
      const pF = FF.getDurationMs();
      return pF > 0 ? FF.loudness * Math.max(0, 1 - (jF - FF.startMs) / pF) : 0
    }
    class WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = FF, this.maxPerGroup = jF, this.voices = []
      }
      admit(FF) {
        if (this.voices = this.voices.filter((FF => FF.isAlive())), null !== FF.group) {
          const jF = this.voices.filter((jF => jF.group === FF.group));
          if (jF.length >= this.maxPerGroup && !this.dropLeastWorth(jF, FF)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, FF)) && (this.voices.push(FF), !0)
      }
      dropLeastWorth(FF, jF) {
        let pF = null,
          HF = 1 / 0;
        for (const oF of FF) {
          if (!oF.canStop()) continue;
          const FF = vF(oF, jF.startMs);
          FF < HF && (pF = oF, HF = FF)
        }
        return !(!pF || jF.loudness < HF) && (this.voices.splice(this.voices.indexOf(pF), 1), pF.stop(), !0)
      }
    }
  },
  38772: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => yF,
      g: () => ZF
    });
    var HF = pF(4155),
      oF = pF(6131);
    const vF = 1600,
      WF = 1,
      tF = .08,
      KF = .1,
      zF = 30;
    let CF = null,
      qF = !1,
      gF = !1,
      iF = null,
      lF = !1;

    function sF(FF) {
      return Math.min(2e4, FF.sampleRate / 2)
    }

    function ZF(FF) {
      if (lF = FF, FF === gF) return;
      const {
        ctx: jF,
        masterGain: pF
      } = oF.Howler;
      if (!jF || !pF) return gF = !1, void((0, HF.r)("audio") && (0, HF.m)("audio", `water: no audio output yet, not muffled (${FF?"under":"out"})`));
      gF = FF, null !== iF && (clearTimeout(iF), iF = null), CF && CF.context === jF && qF || (CF = jF.createBiquadFilter(), CF.type = "lowpass", CF.Q.value = WF, qF = !1);
      const ZF = CF.frequency,
        yF = jF.currentTime;
      if (ZF.cancelScheduledValues(yF), FF) return qF ? ZF.setValueAtTime(ZF.value, yF) : (ZF.setValueAtTime(sF(jF), yF), CF.connect(jF.destination), pF.connect(CF), RF(pF, jF.destination), qF = !0, (0, HF.r)("audio") && (0, HF.m)("audio", `water: low-pass in the graph (context ${jF.state}, ${jF.sampleRate} Hz)`)), void ZF.exponentialRampToValueAtTime(vF, yF + tF);
      ZF.setValueAtTime(ZF.value, yF), ZF.exponentialRampToValueAtTime(sF(jF), yF + KF), iF = setTimeout(JF, 1e3 * KF + zF)
    }

    function yF() {
      lF = !1, gF = !1, null !== iF && (clearTimeout(iF), iF = null), JF()
    }

    function JF() {
      if (iF = null, !qF || !CF) return;
      qF = !1;
      const {
        masterGain: FF
      } = oF.Howler, jF = CF.context;
      FF && FF.context === jF && (FF.connect(jF.destination), RF(FF, CF)), CF.disconnect(), (0, HF.r)("audio") && (0, HF.m)("audio", "water: low-pass out of the graph")
    }

    function RF(FF, jF) {
      try {
        FF.disconnect(jF)
      } catch {}
    }(0, oF.whenAudioOutput)((function() {
      lF && ZF(!0)
    }))
  },
  38795: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      d: () => WF,
      h: () => HF
    });
    class HF {
      constructor(FF) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = FF
      }
      setMultiplierType(FF, jF) {
        var pF;
        this.multipliers[FF] = jF, null === (pF = this._onUpdate) || void 0 === pF || pF.call(this)
      }
      removeMultiplier(FF) {
        var jF;
        delete this.multipliers[FF], null === (jF = this._onUpdate) || void 0 === jF || jF.call(this)
      }
      getMultiplierType(FF) {
        return this.multipliers[FF]
      }
      getTotalMultipliedVal() {
        let FF = 1;
        for (const jF in this.multipliers) FF *= this.multipliers[jF];
        return FF
      }
    }
    class oF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = FF
      }
      setBooleanType(FF, jF) {
        const pF = this._getTotalBooleanVal();
        this.booleans[FF] = !!jF;
        const HF = this.getTotalBooleanVal();
        var oF;
        HF !== pF && (null === (oF = this._onUpdate) || void 0 === oF || oF.call(this, HF, this.booleans));
        return HF
      }
      removeBoolean(FF) {
        const jF = this._getTotalBooleanVal();
        delete this.booleans[FF];
        const pF = this._getTotalBooleanVal();
        var HF;
        null !== pF && pF !== jF && (null === (HF = this._onUpdate) || void 0 === HF || HF.call(this, pF, this.booleans));
        return null !== pF && void 0 !== pF && pF
      }
      getBooleanType(FF) {
        return this.booleans[FF]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var FF;
        null === (FF = this._onUpdate) || void 0 === FF || FF.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class vF extends oF {
      getTotalBooleanVal() {
        const FF = this._getTotalBooleanVal();
        if (null === FF) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return FF
      }
      _getTotalBooleanVal() {
        let FF = !1,
          jF = !0;
        for (const pF in this.booleans) FF = !0, jF &&= this.booleans[pF];
        return FF ? jF : null
      }
    }
    class WF extends oF {
      getTotalBooleanVal() {
        const FF = this._getTotalBooleanVal();
        if (null === FF) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return FF
      }
      _getTotalBooleanVal() {
        let FF = !1,
          jF = !1;
        for (const pF in this.booleans) FF = !0, jF ||= this.booleans[pF];
        return FF ? jF : null
      }
    }
  },
  38790: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      e: () => HF,
      i: () => oF
    });
    const HF = 15,
      oF = 3,
      vF = 30
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);