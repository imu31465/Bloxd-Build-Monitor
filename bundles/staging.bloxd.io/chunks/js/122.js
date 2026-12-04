export const id = 122;
export const ids = [120, 121, 122];
export const modules = {
  39350: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      countDecodesAs: () => GF,
      decodedAudio: () => kF
    });
    var KF = IF(4654),
      sF = IF(6568);
    const AF = sF.Howler,
      uF = new Map;
    let iF = 0;
    const bF = {
        song: 0,
        sound: 0
      },
      oF = new WeakMap,
      rF = new WeakSet;

    function GF(FF, cF) {
      return oF.set(FF, cF), FF
    }

    function kF() {
      return {
        bytes: iF,
        songsDecoded: bF.song,
        soundsDecoded: bF.sound
      }
    }

    function QF(FF) {
      if (rF.has(FF)) return;
      rF.add(FF);
      const cF = 1 === FF.decodeAudioData.length,
        IF = FF.decodeAudioData.bind(FF);
      FF.decodeAudioData = (FF, KF, sF) => {
        const rF = FF => {
          const cF = AF._howls.filter((FF => "loaded" !== FF._state));
          try {
            null === KF || void 0 === KF || KF(FF)
          } finally {
            const IF = cF.find((FF => "loaded" === FF._state));
            void 0 !== IF && "string" === typeof IF._src && function(FF, cF, IF) {
              var KF;
              iF += IF - (null !== (KF = uF.get(cF)) && void 0 !== KF ? KF : 0), uF.set(cF, IF);
              const sF = oF.get(FF);
              void 0 !== sF && bF[sF]++
            }(IF, IF._src, FF.length * FF.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return FF
        };
        if (!cF) return IF(FF, rF, sF);
        const GF = IF(FF).then(rF);
        return GF.catch((FF => {
          null === sF || void 0 === sF || sF(FF)
        })), GF
      }
    }(0, KF.e)(kF);
    const YF = sF.Howl.prototype,
      zF = YF.init;
    YF.init = function(FF) {
      return sF.Howler.volume(), AF.ctx && QF(AF.ctx), zF.call(this, FF)
    };
    const BF = YF.unload;
    YF.unload = function() {
      const FF = this._src,
        cF = BF.call(this);
      if ("string" !== typeof FF) return cF;
      const IF = uF.get(FF);
      return void 0 !== IF && function(FF) {
        return !AF._howls.some((cF => cF._src === FF || "string" === typeof cF._src && FF.indexOf(cF._src) >= 0))
      }(FF) && (uF.delete(FF), iF -= IF), cF
    }
  },
  39381: (FF, cF, IF) => {
    async function KF(FF) {
      const cF = await fetch(FF, {
        priority: "low"
      });
      if (!cF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${cF.status}`);
      const IF = cF.body.getReader();
      for (; !(await IF.read()).done;);
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  6568: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Howl: () => sF.Howl,
      Howler: () => sF.Howler,
      howlerOutput: () => bF,
      musicOutput: () => tF,
      readyAudioContext: () => RF,
      whenAudioOutput: () => BF
    });
    var KF, sF = IF(6575),
      AF = IF(5212),
      uF = IF(6008);
    const iF = sF.Howler,
      bF = iF;

    function oF() {
      var FF, cF;
      if (iF.ctx || !iF.usingWebAudio || "undefined" === typeof AudioContext || !(0, uF.g)()) return;
      const IF = navigator.audioSession;
      let KF;
      "auto" === (null === IF || void 0 === IF ? void 0 : IF.type) && (IF.type = "ambient");
      try {
        KF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sF = KF.createGain();
      sF.gain.setValueAtTime(iF._muted ? 0 : null !== (FF = iF._volume) && void 0 !== FF ? FF : 1, KF.currentTime), sF.connect(KF.destination), iF.ctx = KF, iF.masterGain = sF, null === (cF = iF._setup) || void 0 === cF || cF.call(iF)
    }
    iF._mobileUnloaded = !0;
    const rF = iF.volume.bind(sF.Howler);
    iF.volume = function() {
      return oF(), rF(...arguments)
    };
    const GF = iF.mute.bind(sF.Howler);
    iF.mute = FF => (oF(), GF(FF));
    const kF = sF.Howl.prototype,
      QF = kF.init;
    kF.init = function(FF) {
      return oF(), QF.call(this, FF)
    };
    let YF = [];
    const zF = iF._setup;

    function BF(FF) {
      iF.ctx && iF.masterGain ? FF() : YF.push(FF)
    }

    function JF() {
      for (; iF._html5AudioPool.length < iF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, iF._releaseHtml5Audio(FF)
      }
      for (const cF of iF._howls)
        if (!cF._webAudio)
          for (const IF of cF._getSoundIds()) {
            var FF;
            const KF = null === (FF = cF._soundById(IF)) || void 0 === FF ? void 0 : FF._node;
            KF && !KF._unlocked && (KF._unlocked = !0, KF.load())
          }
    }
    iF._setup = function() {
      if (null === zF || void 0 === zF || zF.call(this), iF.ctx && iF.masterGain && YF.length > 0) {
        const cF = YF;
        YF = [];
        for (const IF of cF) try {
          IF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, uF.g)() && (iF._unlockAudio = () => {
      const FF = iF.ctx;
      if (iF._audioUnlocked || !FF) return;
      iF.autoUnlock = !1;
      const cF = FF.createBuffer(1, 1, 22050);
      iF._scratchBuffer = cF;
      const IF = new AbortController;
      let KF = "afterPaint";
      const sF = () => {
          var KF;
          if (iF._audioUnlocked) return;
          null === (KF = iF._autoResume) || void 0 === KF || KF.call(iF);
          const sF = FF.createBufferSource();
          sF.buffer = cF, sF.connect(FF.destination), sF.start(0), FF.resume().catch((() => {})), sF.onended = () => {
            sF.disconnect(0), iF._audioUnlocked = !0, IF.abort();
            for (const FF of iF._howls) FF._emit("unlock")
          }
        },
        bF = () => {
          JF(), sF()
        },
        oF = cF => {
          if (JF(), "inTap" === KF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sF()
          } else "afterPaint" === KF && (KF = "queued", (0, AF.d)(cF.timeStamp, (() => {
            KF = "inTap", sF()
          })))
        };
      for (const AF of ["touchstart", "touchend"]) document.addEventListener(AF, bF, {
        capture: !0,
        signal: IF.signal
      });
      for (const AF of uF.c) document.addEventListener(AF, oF, {
        capture: !0,
        signal: IF.signal
      })
    });
    let SF = 0;
    const VF = null === (KF = iF._autoSuspend) || void 0 === KF ? void 0 : KF.bind(sF.Howler);

    function tF() {
      RF();
      const {
        ctx: FF,
        masterGain: cF
      } = iF;
      return FF && cF ? {
        ctx: FF,
        destination: cF,
        holdAwake: FF => {
          var cF, IF;
          (SF += FF ? 1 : -1, FF) ? null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF): null === (IF = iF._autoSuspend) || void 0 === IF || IF.call(iF)
        },
        sleep: () => {
          var cF;
          if (SF > 0 || "suspending" === iF.state || "running" !== FF.state) return;
          iF._suspendTimer && (clearTimeout(iF._suspendTimer), iF._suspendTimer = null), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF);
          const IF = iF._suspendTimer;
          if (null === IF || void 0 === IF) return;
          clearTimeout(IF), iF._suspendTimer = null, iF.state = "suspending";
          const KF = () => {
            var FF, cF;
            (iF.state = "suspended", iF._resumeAfterSuspend) && (delete iF._resumeAfterSuspend, null === (FF = iF._autoResume) || void 0 === FF || FF.call(iF), null === (cF = iF._autoSuspend) || void 0 === cF || cF.call(iF))
          };
          FF.suspend().then(KF, KF)
        },
        wake: () => {
          var cF;
          "running" !== FF.state && (null === (cF = iF._autoResume) || void 0 === cF || cF.call(iF), FF.resume().catch((() => {})))
        }
      } : null
    }

    function RF() {
      var FF;
      (iF.volume(), iF.ctx && iF.autoUnlock) && (null === (FF = iF._unlockAudio) || void 0 === FF || FF.call(iF))
    }
    VF && (iF._autoSuspend = () => SF > 0 ? sF.Howler : VF())
  },
  39370: (FF, cF, IF) => {
    function KF(FF, cF) {
      let {
        afterJoin: IF,
        joining: KF,
        idle: sF,
        fetchFile: AF,
        NF: uF = () => !1
      } = cF;
      const iF = cF => {
        cF >= FF.length || uF() || IF((() => {
          sF((() => {
            uF() || (KF() ? iF(cF) : AF(FF[cF]).catch((() => {})).finally((() => {
              iF(cF + 1)
            })))
          }))
        }))
      };
      iF(0)
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  39364: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39391: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      e: () => iF,
      g: () => uF
    });
    const KF = 4;
    let sF = null;

    function AF(FF) {
      return sF = FF, () => {
        sF === FF && (sF = null)
      }
    }

    function uF() {
      return null !== sF
    }

    function iF(FF, cF, IF, AF) {
      const uF = function(FF, cF) {
        return "randomCannon" === FF || "randomFirecracker" === FF ? "explosion" : FF.startsWith("gun") ? /_shot_|^headshot/.test(cF) ? "combat" : null : FF.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(cF) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(cF) ? "container" : null
      }(FF, cF);
      if (null === uF || !sF) return;
      IF * IF + AF * AF >= KF && sF(uF, Math.PI / 2 - Math.atan2(AF, IF))
    }
  },
  39378: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      d: () => GF
    });
    var KF = IF(26),
      sF = IF(39344),
      AF = IF(1231),
      uF = IF(39381),
      iF = IF(6568),
      bF = IF(907),
      oF = IF(39370);
    const rF = {
        afterJoin: FF => {
          (0, AF.c)(KF.c.get("gameState"), FF)
        },
        joining: () => (0, AF.d)(KF.c.get("gameState")),
        idle: bF.e
      },
      GF = function(FF) {
        const cF = new Set,
          IF = new Set,
          KF = cF => cF.flatMap((cF => {
            const IF = (KF = (0, sF.t)(cF).src, AF = FF.canPlay, KF.find((FF => {
              var cF;
              const IF = null === (cF = /\.([^.]+)$/.exec(FF.split("?", 1)[0])) || void 0 === cF ? void 0 : cF[1];
              return void 0 !== IF && AF(IF.toLowerCase())
            })));
            var KF, AF;
            return void 0 === IF ? [] : [IF]
          }));
        return AF => {
          var uF;
          const iF = (0, sF.l)(AF),
            bF = [];
          cF.has(iF) || (cF.add(iF), bF.push(...KF((0, sF.n)(iF).filter((FF => FF !== AF)))));
          const [rF, GF] = null !== (uF = [...sF.e].find((FF => {
            let [, cF] = FF;
            return cF.includes(iF)
          }))) && void 0 !== uF ? uF : [void 0, []];
          if (void 0 !== rF && !IF.has(rF)) {
            IF.add(rF);
            for (const FF of GF) cF.has(FF) || (cF.add(FF), bF.push(...KF((0, sF.n)(FF))))
          }
          bF.length > 0 && (0, oF.c)(bF, FF)
        }
      }({
        ...rF,
        fetchFile: uF.e,
        canPlay: FF => !!iF.Howler.codecs(FF)
      })
  },
  39399: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      i: () => rF
    });
    var KF = IF(6568),
      sF = IF(907);
    const AF = {
        underground: {
          hz: 450,
          dry: .45,
          wet: .7
        },
        cabin: {
          hz: 900,
          dry: .7,
          wet: 0
        }
      },
      uF = 2.2,
      iF = new Map,
      bF = new WeakMap;

    function oF(FF, cF, IF) {
      var sF;
      const AF = FF,
        uF = AF._webAudio ? null === (sF = AF._soundById(cF)) || void 0 === sF ? void 0 : sF._node : void 0,
        {
          ctx: iF,
          masterGain: oF
        } = KF.howlerOutput;
      if (!uF || !iF || !oF) return;
      const rF = bF.get(uF);
      if ((null === rF || void 0 === rF ? void 0 : rF.id) === cF && rF.muffle === IF) return;
      if (rF && GF(uF, rF), null === IF) return;
      const QF = kF(iF, oF, IF);
      uF.disconnect(oF), uF.connect(QF);
      const YF = () => {
        const FF = bF.get(uF);
        (null === FF || void 0 === FF ? void 0 : FF.id) === cF && GF(uF, FF)
      };
      bF.set(uF, {
        howl: AF,
        id: cF,
        muffle: IF,
        restore: YF,
        input: QF,
        masterGain: oF
      }), AF.once("stop", YF, cF), AF.loop(cF) || AF.once("end", YF, cF)
    }

    function rF(FF) {
      (0, KF.whenAudioOutput)((() => {
        (0, sF.e)((() => {
          const {
            ctx: cF,
            masterGain: IF
          } = KF.howlerOutput;
          cF && IF && kF(cF, IF, FF)
        }))
      }))
    }

    function GF(FF, cF) {
      let {
        howl: IF,
        id: KF,
        restore: sF,
        input: AF,
        masterGain: uF
      } = cF;
      IF.off("stop", sF, KF), IF.off("end", sF, KF), bF.delete(FF), FF.disconnect(AF), FF.connect(uF)
    }

    function kF(FF, cF, IF) {
      const KF = iF.get(IF);
      if ((null === KF || void 0 === KF ? void 0 : KF.context) === FF) return KF;
      const {
        hz: sF,
        dry: bF,
        wet: oF
      } = AF[IF], rF = FF.createBiquadFilter();
      rF.type = "lowpass", rF.frequency.value = sF;
      const GF = FF.createGain();
      if (GF.gain.value = bF, rF.connect(GF).connect(cF), oF > 0) {
        const IF = FF.createConvolver();
        IF.buffer = function(FF) {
          const cF = Math.round(uF * FF.sampleRate),
            IF = FF.createBuffer(2, cF, FF.sampleRate);
          for (let KF = 0; KF < 2; KF++) {
            const FF = IF.getChannelData(KF);
            for (let IF = 0; IF < cF; IF++) FF[IF] = (2 * Math.random() - 1) * (1 - IF / cF) ** 3
          }
          return IF
        }(FF);
        const KF = FF.createGain();
        KF.gain.value = oF, rF.connect(IF).connect(KF).connect(cF)
      }
      return iF.set(IF, rF), rF
    }
  },
  39359: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      d: () => sF,
      g: () => KF
    });

    function KF(FF) {
      return FF.replace(/[_\-\s]*\d+$/, "") || FF
    }

    function sF(FF, cF, IF) {
      return IF <= 0 ? 0 : FF * IF / Math.max(cF, IF)
    }

    function AF(FF, cF) {
      const IF = FF.getDurationMs();
      return IF > 0 ? FF.loudness * Math.max(0, 1 - (cF - FF.startMs) / IF) : 0
    }
    class uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = FF, this.maxPerGroup = cF, this.voices = []
      }
      admit(FF) {
        if (this.voices = this.voices.filter((FF => FF.isAlive())), null !== FF.group) {
          const cF = this.voices.filter((cF => cF.group === FF.group));
          if (cF.length >= this.maxPerGroup && !this.dropLeastWorth(cF, FF)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, FF)) && (this.voices.push(FF), !0)
      }
      dropLeastWorth(FF, cF) {
        let IF = null,
          KF = 1 / 0;
        for (const sF of FF) {
          if (!sF.canStop()) continue;
          const FF = AF(sF, cF.startMs);
          FF < KF && (IF = sF, KF = FF)
        }
        return !(!IF || cF.loudness < KF) && (this.voices.splice(this.voices.indexOf(IF), 1), IF.stop(), !0)
      }
    }
  },
  39386: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => JF,
      d: () => BF
    });
    var KF = IF(4290),
      sF = IF(6568);
    const AF = 1600,
      uF = 1,
      iF = .08,
      bF = .1,
      oF = 30;
    let rF = null,
      GF = !1,
      kF = !1,
      QF = null,
      YF = !1;

    function zF(FF) {
      return Math.min(2e4, FF.sampleRate / 2)
    }

    function BF(FF) {
      if (YF = FF, FF === kF) return;
      const {
        ctx: cF,
        masterGain: IF
      } = sF.howlerOutput;
      if (!cF || !IF) return kF = !1, void((0, KF.o)("audio") && (0, KF.i)("audio", `water: no audio output yet, not muffled (${FF?"under":"out"})`));
      kF = FF, null !== QF && (clearTimeout(QF), QF = null), rF && rF.context === cF && GF || (rF = cF.createBiquadFilter(), rF.type = "lowpass", rF.Q.value = uF, GF = !1);
      const BF = rF.frequency,
        JF = cF.currentTime;
      if (BF.cancelScheduledValues(JF), FF) return GF ? BF.setValueAtTime(BF.value, JF) : (BF.setValueAtTime(zF(cF), JF), rF.connect(cF.destination), IF.connect(rF), VF(IF, cF.destination), GF = !0, (0, KF.o)("audio") && (0, KF.i)("audio", `water: low-pass in the graph (context ${cF.state}, ${cF.sampleRate} Hz)`)), void BF.exponentialRampToValueAtTime(AF, JF + iF);
      BF.setValueAtTime(BF.value, JF), BF.exponentialRampToValueAtTime(zF(cF), JF + bF), QF = setTimeout(SF, 1e3 * bF + oF)
    }

    function JF() {
      YF = !1, kF = !1, null !== QF && (clearTimeout(QF), QF = null), SF()
    }

    function SF() {
      if (QF = null, !GF || !rF) return;
      GF = !1;
      const {
        masterGain: FF
      } = sF.howlerOutput, cF = rF.context;
      FF && FF.context === cF && (FF.connect(cF.destination), VF(FF, rF)), rF.disconnect(), (0, KF.o)("audio") && (0, KF.i)("audio", "water: low-pass out of the graph")
    }

    function VF(FF, cF) {
      try {
        FF.disconnect(cF)
      } catch {}
    }(0, sF.whenAudioOutput)((function() {
      YF && BF(!0)
    }))
  },
  39411: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      e: () => uF,
      g: () => KF
    });
    class KF {
      constructor(FF) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = FF
      }
      setMultiplierType(FF, cF) {
        var IF;
        this.multipliers[FF] = cF, null === (IF = this._onUpdate) || void 0 === IF || IF.call(this)
      }
      removeMultiplier(FF) {
        var cF;
        delete this.multipliers[FF], null === (cF = this._onUpdate) || void 0 === cF || cF.call(this)
      }
      getMultiplierType(FF) {
        return this.multipliers[FF]
      }
      getTotalMultipliedVal() {
        let FF = 1;
        for (const cF in this.multipliers) FF *= this.multipliers[cF];
        return FF
      }
    }
    class sF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = FF
      }
      setBooleanType(FF, cF) {
        const IF = this._getTotalBooleanVal();
        this.booleans[FF] = !!cF;
        const KF = this.getTotalBooleanVal();
        var sF;
        KF !== IF && (null === (sF = this._onUpdate) || void 0 === sF || sF.call(this, KF, this.booleans));
        return KF
      }
      removeBoolean(FF) {
        const cF = this._getTotalBooleanVal();
        delete this.booleans[FF];
        const IF = this._getTotalBooleanVal();
        var KF;
        null !== IF && IF !== cF && (null === (KF = this._onUpdate) || void 0 === KF || KF.call(this, IF, this.booleans));
        return null !== IF && void 0 !== IF && IF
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
    class AF extends sF {
      getTotalBooleanVal() {
        const FF = this._getTotalBooleanVal();
        if (null === FF) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return FF
      }
      _getTotalBooleanVal() {
        let FF = !1,
          cF = !0;
        for (const IF in this.booleans) FF = !0, cF &&= this.booleans[IF];
        return FF ? cF : null
      }
    }
    class uF extends sF {
      getTotalBooleanVal() {
        const FF = this._getTotalBooleanVal();
        if (null === FF) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return FF
      }
      _getTotalBooleanVal() {
        let FF = !1,
          cF = !1;
        for (const IF in this.booleans) FF = !0, cF ||= this.booleans[IF];
        return FF ? cF : null
      }
    }
  },
  39404: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      f: () => KF,
      h: () => sF
    });
    const KF = 15,
      sF = 3,
      AF = 30
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);