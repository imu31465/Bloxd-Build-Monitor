export const id = 113;
export const ids = [111, 112, 113];
export const modules = {
  38491: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      countDecodesAs: () => cC,
      decodedAudio: () => hC
    });
    var oC = lC(4255),
      aC = lC(5990);
    const PC = aC.Howler,
      AC = new Map;
    let KC = 0;
    const LC = {
        song: 0,
        sound: 0
      },
      vC = new WeakMap,
      bC = new WeakSet;

    function cC(CC, DC) {
      return vC.set(CC, DC), CC
    }

    function hC() {
      return {
        bytes: KC,
        songsDecoded: LC.song,
        soundsDecoded: LC.sound
      }
    }

    function kC(CC) {
      if (bC.has(CC)) return;
      bC.add(CC);
      const DC = 1 === CC.decodeAudioData.length,
        lC = CC.decodeAudioData.bind(CC);
      CC.decodeAudioData = (CC, oC, aC) => {
        const bC = CC => {
          const DC = PC._howls.filter((CC => "loaded" !== CC._state));
          try {
            null === oC || void 0 === oC || oC(CC)
          } finally {
            const lC = DC.find((CC => "loaded" === CC._state));
            void 0 !== lC && "string" === typeof lC._src && function(CC, DC, lC) {
              var oC;
              KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
              const aC = vC.get(CC);
              void 0 !== aC && LC[aC]++
            }(lC, lC._src, CC.length * CC.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return CC
        };
        if (!DC) return lC(CC, bC, aC);
        const cC = lC(CC).then(bC);
        return cC.catch((CC => {
          null === aC || void 0 === aC || aC(CC)
        })), cC
      }
    }(0, oC.d)(hC);
    const QC = aC.Howl.prototype,
      rC = QC.init;
    QC.init = function(CC) {
      return aC.Howler.volume(), PC.ctx && kC(PC.ctx), rC.call(this, CC)
    };
    const yC = QC.unload;
    QC.unload = function() {
      const CC = this._src,
        DC = yC.call(this);
      if ("string" !== typeof CC) return DC;
      const lC = AC.get(CC);
      return void 0 !== lC && function(CC) {
        return !PC._howls.some((DC => DC._src === CC || "string" === typeof DC._src && CC.indexOf(DC._src) >= 0))
      }(CC) && (AC.delete(CC), KC -= lC), DC
    }
  },
  38525: (CC, DC, lC) => {
    async function oC(CC) {
      const DC = await fetch(CC, {
        priority: "low"
      });
      if (!DC.ok) throw new Error(`Fetching ${CC} failed: HTTP ${DC.status}`);
      const lC = DC.body.getReader();
      for (; !(await lC.read()).done;);
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  5990: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Howl: () => aC.Howl,
      Howler: () => aC.Howler,
      musicOutput: () => yC,
      readyAudioContext: () => iC
    });
    var oC, aC = lC(5998),
      PC = lC(4928),
      AC = lC(5717);
    const KC = aC.Howler;

    function LC() {
      var CC, DC;
      if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
      const lC = navigator.audioSession;
      let oC;
      "auto" === (null === lC || void 0 === lC ? void 0 : lC.type) && (lC.type = "ambient");
      try {
        oC = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aC = oC.createGain();
      aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
    }
    KC._mobileUnloaded = !0;
    const vC = KC.volume.bind(aC.Howler);
    KC.volume = function() {
      return LC(), vC(...arguments)
    };
    const bC = KC.mute.bind(aC.Howler);
    KC.mute = CC => (LC(), bC(CC));
    const cC = aC.Howl.prototype,
      hC = cC.init;

    function kC() {
      for (; KC._html5AudioPool.length < KC.html5PoolSize;) {
        const CC = new Audio;
        CC._unlocked = !0, KC._releaseHtml5Audio(CC)
      }
      for (const DC of KC._howls)
        if (!DC._webAudio)
          for (const lC of DC._getSoundIds()) {
            var CC;
            const oC = null === (CC = DC._soundById(lC)) || void 0 === CC ? void 0 : CC._node;
            oC && !oC._unlocked && (oC._unlocked = !0, oC.load())
          }
    }
    cC.init = function(CC) {
      return LC(), hC.call(this, CC)
    }, (0, AC.f)() && (KC._unlockAudio = () => {
      const CC = KC.ctx;
      if (KC._audioUnlocked || !CC) return;
      KC.autoUnlock = !1;
      const DC = CC.createBuffer(1, 1, 22050);
      KC._scratchBuffer = DC;
      const lC = new AbortController;
      let oC = "afterPaint";
      const aC = () => {
          var oC;
          if (KC._audioUnlocked) return;
          null === (oC = KC._autoResume) || void 0 === oC || oC.call(KC);
          const aC = CC.createBufferSource();
          aC.buffer = DC, aC.connect(CC.destination), aC.start(0), CC.resume().catch((() => {})), aC.onended = () => {
            aC.disconnect(0), KC._audioUnlocked = !0, lC.abort();
            for (const CC of KC._howls) CC._emit("unlock")
          }
        },
        LC = () => {
          kC(), aC()
        },
        vC = DC => {
          if (kC(), "inTap" === oC) {
            if ("running" === CC.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
          } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
            oC = "inTap", aC()
          })))
        };
      for (const PC of ["touchstart", "touchend"]) document.addEventListener(PC, LC, {
        capture: !0,
        signal: lC.signal
      });
      for (const PC of AC.b) document.addEventListener(PC, vC, {
        capture: !0,
        signal: lC.signal
      })
    });
    let QC = 0;
    const rC = null === (oC = KC._autoSuspend) || void 0 === oC ? void 0 : oC.bind(aC.Howler);

    function yC() {
      iC();
      const {
        ctx: CC,
        masterGain: DC
      } = KC;
      return CC && DC ? {
        ctx: CC,
        destination: DC,
        holdAwake: CC => {
          var DC, lC;
          (QC += CC ? 1 : -1, CC) ? null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC): null === (lC = KC._autoSuspend) || void 0 === lC || lC.call(KC)
        },
        wake: () => {
          var DC;
          "running" !== CC.state && (null === (DC = KC._autoResume) || void 0 === DC || DC.call(KC), CC.resume().catch((() => {})))
        }
      } : null
    }

    function iC() {
      var CC;
      (KC.volume(), KC.ctx && KC.autoUnlock) && (null === (CC = KC._unlockAudio) || void 0 === CC || CC.call(KC))
    }
    rC && (KC._autoSuspend = () => QC > 0 ? aC.Howler : rC())
  },
  38512: (CC, DC, lC) => {
    function oC(CC, DC) {
      let {
        afterJoin: lC,
        joining: oC,
        idle: aC,
        fetchFile: PC,
        NC: AC = () => !1
      } = DC;
      const KC = DC => {
        DC >= CC.length || AC() || lC((() => {
          aC((() => {
            AC() || (oC() ? KC(DC) : PC(CC[DC]).catch((() => {})).finally((() => {
              KC(DC + 1)
            })))
          }))
        }))
      };
      KC(0)
    }
    lC.d(DC, {
      b: () => oC
    })
  },
  38504: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    const oC = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38529: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      f: () => KC,
      i: () => AC
    });
    const oC = 4;
    let aC = null;

    function PC(CC) {
      return aC = CC, () => {
        aC === CC && (aC = null)
      }
    }

    function AC() {
      return null !== aC
    }

    function KC(CC, DC, lC, PC) {
      const AC = function(CC, DC) {
        return "randomCannon" === CC || "randomFirecracker" === CC ? "explosion" : CC.startsWith("gun") ? /_shot_|^headshot/.test(DC) ? "combat" : null : CC.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(DC) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(DC) ? "container" : null
      }(CC, DC);
      if (null === AC || !aC) return;
      lC * lC + PC * PC >= oC && aC(AC, Math.PI / 2 - Math.atan2(PC, lC))
    }
  },
  38521: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => bC,
      d: () => cC
    });
    var oC = lC(22),
      aC = lC(38480),
      PC = lC(877),
      AC = lC(38525),
      KC = lC(5990),
      LC = lC(284),
      vC = lC(38512);
    const bC = {
        afterJoin: CC => {
          (0, PC.b)(oC.e.get("gameState"), CC)
        },
        joining: () => (0, PC.f)(oC.e.get("gameState")),
        idle: LC.e
      },
      cC = function(CC) {
        const DC = new Set,
          lC = new Set,
          oC = DC => DC.flatMap((DC => {
            const lC = (oC = (0, aC.y)(DC).src, PC = CC.canPlay, oC.find((CC => {
              var DC;
              const lC = null === (DC = /\.([^.]+)$/.exec(CC.split("?", 1)[0])) || void 0 === DC ? void 0 : DC[1];
              return void 0 !== lC && PC(lC.toLowerCase())
            })));
            var oC, PC;
            return void 0 === lC ? [] : [lC]
          }));
        return PC => {
          var AC;
          const KC = (0, aC.l)(PC),
            LC = [];
          DC.has(KC) || (DC.add(KC), LC.push(...oC((0, aC.o)(KC).filter((CC => CC !== PC)))));
          const [bC, cC] = null !== (AC = [...aC.b].find((CC => {
            let [, DC] = CC;
            return DC.includes(KC)
          }))) && void 0 !== AC ? AC : [void 0, []];
          if (void 0 !== bC && !lC.has(bC)) {
            lC.add(bC);
            for (const CC of cC) DC.has(CC) || (DC.add(CC), LC.push(...oC((0, aC.o)(CC))))
          }
          LC.length > 0 && (0, vC.b)(LC, CC)
        }
      }({
        ...bC,
        fetchFile: AC.d,
        canPlay: CC => !!KC.Howler.codecs(CC)
      })
  },
  38500: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      i: () => aC,
      m: () => oC
    });

    function oC(CC) {
      return CC.replace(/[_\-\s]*\d+$/, "") || CC
    }

    function aC(CC, DC, lC) {
      return lC <= 0 ? 0 : CC * lC / Math.max(DC, lC)
    }

    function PC(CC, DC) {
      const lC = CC.getDurationMs();
      return lC > 0 ? CC.loudness * Math.max(0, 1 - (DC - CC.startMs) / lC) : 0
    }
    class AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = CC, this.maxPerGroup = DC, this.voices = []
      }
      admit(CC) {
        if (this.voices = this.voices.filter((CC => CC.isAlive())), null !== CC.group) {
          const DC = this.voices.filter((DC => DC.group === CC.group));
          if (DC.length >= this.maxPerGroup && !this.dropLeastWorth(DC, CC)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, CC)) && (this.voices.push(CC), !0)
      }
      dropLeastWorth(CC, DC) {
        let lC = null,
          oC = 1 / 0;
        for (const aC of CC) {
          if (!aC.canStop()) continue;
          const CC = PC(aC, DC.startMs);
          CC < oC && (lC = aC, oC = CC)
        }
        return !(!lC || DC.loudness < oC) && (this.voices.splice(this.voices.indexOf(lC), 1), lC.stop(), !0)
      }
    }
  },
  38527: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => yC,
      i: () => rC
    });
    var oC = lC(4101),
      aC = lC(5990);
    const PC = 1600,
      AC = 1,
      KC = .08,
      LC = .1,
      vC = 30;
    let bC = null,
      cC = !1,
      hC = !1,
      kC = null;

    function QC(CC) {
      return Math.min(2e4, CC.sampleRate / 2)
    }

    function rC(CC) {
      if (CC === hC) return;
      const {
        ctx: DC,
        masterGain: lC
      } = aC.Howler;
      if (!DC || !lC) return hC = !1, void((0, oC.s)("audio") && (0, oC.m)("audio", `water: no audio output, not muffled (${CC?"under":"out"})`));
      hC = CC, null !== kC && (clearTimeout(kC), kC = null), bC && bC.context === DC && cC || (bC = DC.createBiquadFilter(), bC.type = "lowpass", bC.Q.value = AC, cC = !1);
      const rC = bC.frequency,
        yC = DC.currentTime;
      if (rC.cancelScheduledValues(yC), CC) return cC ? rC.setValueAtTime(rC.value, yC) : (rC.setValueAtTime(QC(DC), yC), bC.connect(DC.destination), lC.connect(bC), XC(lC, DC.destination), cC = !0, (0, oC.s)("audio") && (0, oC.m)("audio", `water: low-pass in the graph (context ${DC.state}, ${DC.sampleRate} Hz)`)), void rC.exponentialRampToValueAtTime(PC, yC + KC);
      rC.setValueAtTime(rC.value, yC), rC.exponentialRampToValueAtTime(QC(DC), yC + LC), kC = setTimeout(iC, 1e3 * LC + vC)
    }

    function yC() {
      hC = !1, null !== kC && (clearTimeout(kC), kC = null), iC()
    }

    function iC() {
      if (kC = null, !cC || !bC) return;
      cC = !1;
      const {
        masterGain: CC
      } = aC.Howler, DC = bC.context;
      CC && CC.context === DC && (CC.connect(DC.destination), XC(CC, bC)), bC.disconnect(), (0, oC.s)("audio") && (0, oC.m)("audio", "water: low-pass out of the graph")
    }

    function XC(CC, DC) {
      try {
        CC.disconnect(DC)
      } catch {}
    }
  },
  38541: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => AC,
      j: () => oC
    });
    class oC {
      constructor(CC) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = CC
      }
      setMultiplierType(CC, DC) {
        var lC;
        this.multipliers[CC] = DC, null === (lC = this._onUpdate) || void 0 === lC || lC.call(this)
      }
      removeMultiplier(CC) {
        var DC;
        delete this.multipliers[CC], null === (DC = this._onUpdate) || void 0 === DC || DC.call(this)
      }
      getMultiplierType(CC) {
        return this.multipliers[CC]
      }
      getTotalMultipliedVal() {
        let CC = 1;
        for (const DC in this.multipliers) CC *= this.multipliers[DC];
        return CC
      }
    }
    class aC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = CC
      }
      setBooleanType(CC, DC) {
        const lC = this._getTotalBooleanVal();
        this.booleans[CC] = !!DC;
        const oC = this.getTotalBooleanVal();
        var aC;
        oC !== lC && (null === (aC = this._onUpdate) || void 0 === aC || aC.call(this, oC, this.booleans));
        return oC
      }
      removeBoolean(CC) {
        const DC = this._getTotalBooleanVal();
        delete this.booleans[CC];
        const lC = this._getTotalBooleanVal();
        var oC;
        null !== lC && lC !== DC && (null === (oC = this._onUpdate) || void 0 === oC || oC.call(this, lC, this.booleans));
        return null !== lC && void 0 !== lC && lC
      }
      getBooleanType(CC) {
        return this.booleans[CC]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var CC;
        null === (CC = this._onUpdate) || void 0 === CC || CC.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class PC extends aC {
      getTotalBooleanVal() {
        const CC = this._getTotalBooleanVal();
        if (null === CC) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return CC
      }
      _getTotalBooleanVal() {
        let CC = !1,
          DC = !0;
        for (const lC in this.booleans) CC = !0, DC &&= this.booleans[lC];
        return CC ? DC : null
      }
    }
    class AC extends aC {
      getTotalBooleanVal() {
        const CC = this._getTotalBooleanVal();
        if (null === CC) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return CC
      }
      _getTotalBooleanVal() {
        let CC = !1,
          DC = !1;
        for (const lC in this.booleans) CC = !0, DC ||= this.booleans[lC];
        return CC ? DC : null
      }
    }
  },
  38534: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => oC,
      i: () => aC
    });
    const oC = 15,
      aC = 3,
      PC = 30
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);