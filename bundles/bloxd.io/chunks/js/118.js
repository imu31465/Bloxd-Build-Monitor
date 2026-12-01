export const id = 118;
export const ids = [116, 117, 118];
export const modules = {
  38862: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      countDecodesAs: () => Ke,
      decodedAudio: () => ke
    });
    var Be = Pe(4240),
      fe = Pe(6016);
    const Ee = fe.Howler,
      Ne = new Map;
    let Qe = 0;
    const Fe = {
        song: 0,
        sound: 0
      },
      ge = new WeakMap,
      Ue = new WeakSet;

    function Ke(ee, Me) {
      return ge.set(ee, Me), ee
    }

    function ke() {
      return {
        bytes: Qe,
        songsDecoded: Fe.song,
        soundsDecoded: Fe.sound
      }
    }

    function ie(ee) {
      if (Ue.has(ee)) return;
      Ue.add(ee);
      const Me = 1 === ee.decodeAudioData.length,
        Pe = ee.decodeAudioData.bind(ee);
      ee.decodeAudioData = (ee, Be, fe) => {
        const Ue = ee => {
          const Me = Ee._howls.filter((ee => "loaded" !== ee._state));
          try {
            null === Be || void 0 === Be || Be(ee)
          } finally {
            const Pe = Me.find((ee => "loaded" === ee._state));
            void 0 !== Pe && "string" === typeof Pe._src && function(ee, Me, Pe) {
              var Be;
              Qe += Pe - (null !== (Be = Ne.get(Me)) && void 0 !== Be ? Be : 0), Ne.set(Me, Pe);
              const fe = ge.get(ee);
              void 0 !== fe && Fe[fe]++
            }(Pe, Pe._src, ee.length * ee.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ee
        };
        if (!Me) return Pe(ee, Ue, fe);
        const Ke = Pe(ee).then(Ue);
        return Ke.catch((ee => {
          null === fe || void 0 === fe || fe(ee)
        })), Ke
      }
    }(0, Be.d)(ke);
    const de = fe.Howl.prototype,
      me = de.init;
    de.init = function(ee) {
      return fe.Howler.volume(), Ee.ctx && ie(Ee.ctx), me.call(this, ee)
    };
    const Oe = de.unload;
    de.unload = function() {
      const ee = this._src,
        Me = Oe.call(this);
      if ("string" !== typeof ee) return Me;
      const Pe = Ne.get(ee);
      return void 0 !== Pe && function(ee) {
        return !Ee._howls.some((Me => Me._src === ee || "string" === typeof Me._src && ee.indexOf(Me._src) >= 0))
      }(ee) && (Ne.delete(ee), Qe -= Pe), Me
    }
  },
  38898: (ee, Me, Pe) => {
    async function Be(ee) {
      const Me = await fetch(ee, {
        priority: "low"
      });
      if (!Me.ok) throw new Error(`Fetching ${ee} failed: HTTP ${Me.status}`);
      const Pe = Me.body.getReader();
      for (; !(await Pe.read()).done;);
    }
    Pe.d(Me, {
      d: () => Be
    })
  },
  6016: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Howl: () => fe.Howl,
      Howler: () => fe.Howler,
      musicOutput: () => Ze,
      readyAudioContext: () => Se,
      whenAudioOutput: () => me
    });
    var Be, fe = Pe(6021),
      Ee = Pe(4887),
      Ne = Pe(5662);
    const Qe = fe.Howler;

    function Fe() {
      var ee, Me;
      if (Qe.ctx || !Qe.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ne.f)()) return;
      const Pe = navigator.audioSession;
      let Be;
      "auto" === (null === Pe || void 0 === Pe ? void 0 : Pe.type) && (Pe.type = "ambient");
      try {
        Be = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const fe = Be.createGain();
      fe.gain.setValueAtTime(Qe._muted ? 0 : null !== (ee = Qe._volume) && void 0 !== ee ? ee : 1, Be.currentTime), fe.connect(Be.destination), Qe.ctx = Be, Qe.masterGain = fe, null === (Me = Qe._setup) || void 0 === Me || Me.call(Qe)
    }
    Qe._mobileUnloaded = !0;
    const ge = Qe.volume.bind(fe.Howler);
    Qe.volume = function() {
      return Fe(), ge(...arguments)
    };
    const Ue = Qe.mute.bind(fe.Howler);
    Qe.mute = ee => (Fe(), Ue(ee));
    const Ke = fe.Howl.prototype,
      ke = Ke.init;
    Ke.init = function(ee) {
      return Fe(), ke.call(this, ee)
    };
    let ie = [];
    const de = Qe._setup;

    function me(ee) {
      Qe.ctx && Qe.masterGain ? ee() : ie.push(ee)
    }

    function Oe() {
      for (; Qe._html5AudioPool.length < Qe.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, Qe._releaseHtml5Audio(ee)
      }
      for (const Me of Qe._howls)
        if (!Me._webAudio)
          for (const Pe of Me._getSoundIds()) {
            var ee;
            const Be = null === (ee = Me._soundById(Pe)) || void 0 === ee ? void 0 : ee._node;
            Be && !Be._unlocked && (Be._unlocked = !0, Be.load())
          }
    }
    Qe._setup = function() {
      if (null === de || void 0 === de || de.call(this), Qe.ctx && Qe.masterGain && ie.length > 0) {
        const Me = ie;
        ie = [];
        for (const Pe of Me) try {
          Pe()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Ne.f)() && (Qe._unlockAudio = () => {
      const ee = Qe.ctx;
      if (Qe._audioUnlocked || !ee) return;
      Qe.autoUnlock = !1;
      const Me = ee.createBuffer(1, 1, 22050);
      Qe._scratchBuffer = Me;
      const Pe = new AbortController;
      let Be = "afterPaint";
      const fe = () => {
          var Be;
          if (Qe._audioUnlocked) return;
          null === (Be = Qe._autoResume) || void 0 === Be || Be.call(Qe);
          const fe = ee.createBufferSource();
          fe.buffer = Me, fe.connect(ee.destination), fe.start(0), ee.resume().catch((() => {})), fe.onended = () => {
            fe.disconnect(0), Qe._audioUnlocked = !0, Pe.abort();
            for (const ee of Qe._howls) ee._emit("unlock")
          }
        },
        Fe = () => {
          Oe(), fe()
        },
        ge = Me => {
          if (Oe(), "inTap" === Be) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fe()
          } else "afterPaint" === Be && (Be = "queued", (0, Ee.d)(Me.timeStamp, (() => {
            Be = "inTap", fe()
          })))
        };
      for (const Ee of ["touchstart", "touchend"]) document.addEventListener(Ee, Fe, {
        capture: !0,
        signal: Pe.signal
      });
      for (const Ee of Ne.b) document.addEventListener(Ee, ge, {
        capture: !0,
        signal: Pe.signal
      })
    });
    let Re = 0;
    const ue = null === (Be = Qe._autoSuspend) || void 0 === Be ? void 0 : Be.bind(fe.Howler);

    function Ze() {
      Se();
      const {
        ctx: ee,
        masterGain: Me
      } = Qe;
      return ee && Me ? {
        ctx: ee,
        destination: Me,
        holdAwake: ee => {
          var Me, Pe;
          (Re += ee ? 1 : -1, ee) ? null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe): null === (Pe = Qe._autoSuspend) || void 0 === Pe || Pe.call(Qe)
        },
        wake: () => {
          var Me;
          "running" !== ee.state && (null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe), ee.resume().catch((() => {})))
        }
      } : null
    }

    function Se() {
      var ee;
      (Qe.volume(), Qe.ctx && Qe.autoUnlock) && (null === (ee = Qe._unlockAudio) || void 0 === ee || ee.call(Qe))
    }
    ue && (Qe._autoSuspend = () => Re > 0 ? fe.Howler : ue())
  },
  38885: (ee, Me, Pe) => {
    function Be(ee, Me) {
      let {
        afterJoin: Pe,
        joining: Be,
        idle: fe,
        fetchFile: Ee,
        Le: Ne = () => !1
      } = Me;
      const Qe = Me => {
        Me >= ee.length || Ne() || Pe((() => {
          fe((() => {
            Ne() || (Be() ? Qe(Me) : Ee(ee[Me]).catch((() => {})).finally((() => {
              Qe(Me + 1)
            })))
          }))
        }))
      };
      Qe(0)
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  38883: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    const Be = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38910: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      d: () => Qe,
      e: () => Ne
    });
    const Be = 4;
    let fe = null;

    function Ee(ee) {
      return fe = ee, () => {
        fe === ee && (fe = null)
      }
    }

    function Ne() {
      return null !== fe
    }

    function Qe(ee, Me, Pe, Ee) {
      const Ne = function(ee, Me) {
        return "randomCannon" === ee || "randomFirecracker" === ee ? "explosion" : ee.startsWith("gun") ? /_shot_|^headshot/.test(Me) ? "combat" : null : ee.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Me) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Me) ? "container" : null
      }(ee, Me);
      if (null === Ne || !fe) return;
      Pe * Pe + Ee * Ee >= Be && fe(Ne, Math.PI / 2 - Math.atan2(Ee, Pe))
    }
  },
  38894: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      f: () => Ke
    });
    var Be = Pe(24),
      fe = Pe(38855),
      Ee = Pe(901),
      Ne = Pe(38898),
      Qe = Pe(6016),
      Fe = Pe(258),
      ge = Pe(38885);
    const Ue = {
        afterJoin: ee => {
          (0, Ee.d)(Be.d.get("gameState"), ee)
        },
        joining: () => (0, Ee.g)(Be.d.get("gameState")),
        idle: Fe.b
      },
      Ke = function(ee) {
        const Me = new Set,
          Pe = new Set,
          Be = Me => Me.flatMap((Me => {
            const Pe = (Be = (0, fe.y)(Me).src, Ee = ee.canPlay, Be.find((ee => {
              var Me;
              const Pe = null === (Me = /\.([^.]+)$/.exec(ee.split("?", 1)[0])) || void 0 === Me ? void 0 : Me[1];
              return void 0 !== Pe && Ee(Pe.toLowerCase())
            })));
            var Be, Ee;
            return void 0 === Pe ? [] : [Pe]
          }));
        return Ee => {
          var Ne;
          const Qe = (0, fe.i)(Ee),
            Fe = [];
          Me.has(Qe) || (Me.add(Qe), Fe.push(...Be((0, fe.m)(Qe).filter((ee => ee !== Ee)))));
          const [Ue, Ke] = null !== (Ne = [...fe.e].find((ee => {
            let [, Me] = ee;
            return Me.includes(Qe)
          }))) && void 0 !== Ne ? Ne : [void 0, []];
          if (void 0 !== Ue && !Pe.has(Ue)) {
            Pe.add(Ue);
            for (const ee of Ke) Me.has(ee) || (Me.add(ee), Fe.push(...Be((0, fe.m)(ee))))
          }
          Fe.length > 0 && (0, ge.c)(Fe, ee)
        }
      }({
        ...Ue,
        fetchFile: Ne.d,
        canPlay: ee => !!Qe.Howler.codecs(ee)
      })
  },
  38875: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      f: () => fe,
      j: () => Be
    });

    function Be(ee) {
      return ee.replace(/[_\-\s]*\d+$/, "") || ee
    }

    function fe(ee, Me, Pe) {
      return Pe <= 0 ? 0 : ee * Pe / Math.max(Me, Pe)
    }

    function Ee(ee, Me) {
      const Pe = ee.getDurationMs();
      return Pe > 0 ? ee.loudness * Math.max(0, 1 - (Me - ee.startMs) / Pe) : 0
    }
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ee, this.maxPerGroup = Me, this.voices = []
      }
      admit(ee) {
        if (this.voices = this.voices.filter((ee => ee.isAlive())), null !== ee.group) {
          const Me = this.voices.filter((Me => Me.group === ee.group));
          if (Me.length >= this.maxPerGroup && !this.dropLeastWorth(Me, ee)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ee)) && (this.voices.push(ee), !0)
      }
      dropLeastWorth(ee, Me) {
        let Pe = null,
          Be = 1 / 0;
        for (const fe of ee) {
          if (!fe.canStop()) continue;
          const ee = Ee(fe, Me.startMs);
          ee < Be && (Pe = fe, Be = ee)
        }
        return !(!Pe || Me.loudness < Be) && (this.voices.splice(this.voices.indexOf(Pe), 1), Pe.stop(), !0)
      }
    }
  },
  38903: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Re,
      d: () => Oe
    });
    var Be = Pe(4115),
      fe = Pe(6016);
    const Ee = 1600,
      Ne = 1,
      Qe = .08,
      Fe = .1,
      ge = 30;
    let Ue = null,
      Ke = !1,
      ke = !1,
      ie = null,
      de = !1;

    function me(ee) {
      return Math.min(2e4, ee.sampleRate / 2)
    }

    function Oe(ee) {
      if (de = ee, ee === ke) return;
      const {
        ctx: Me,
        masterGain: Pe
      } = fe.Howler;
      if (!Me || !Pe) return ke = !1, void((0, Be.o)("audio") && (0, Be.j)("audio", `water: no audio output yet, not muffled (${ee?"under":"out"})`));
      ke = ee, null !== ie && (clearTimeout(ie), ie = null), Ue && Ue.context === Me && Ke || (Ue = Me.createBiquadFilter(), Ue.type = "lowpass", Ue.Q.value = Ne, Ke = !1);
      const Oe = Ue.frequency,
        Re = Me.currentTime;
      if (Oe.cancelScheduledValues(Re), ee) return Ke ? Oe.setValueAtTime(Oe.value, Re) : (Oe.setValueAtTime(me(Me), Re), Ue.connect(Me.destination), Pe.connect(Ue), Ze(Pe, Me.destination), Ke = !0, (0, Be.o)("audio") && (0, Be.j)("audio", `water: low-pass in the graph (context ${Me.state}, ${Me.sampleRate} Hz)`)), void Oe.exponentialRampToValueAtTime(Ee, Re + Qe);
      Oe.setValueAtTime(Oe.value, Re), Oe.exponentialRampToValueAtTime(me(Me), Re + Fe), ie = setTimeout(ue, 1e3 * Fe + ge)
    }

    function Re() {
      de = !1, ke = !1, null !== ie && (clearTimeout(ie), ie = null), ue()
    }

    function ue() {
      if (ie = null, !Ke || !Ue) return;
      Ke = !1;
      const {
        masterGain: ee
      } = fe.Howler, Me = Ue.context;
      ee && ee.context === Me && (ee.connect(Me.destination), Ze(ee, Ue)), Ue.disconnect(), (0, Be.o)("audio") && (0, Be.j)("audio", "water: low-pass out of the graph")
    }

    function Ze(ee, Me) {
      try {
        ee.disconnect(Me)
      } catch {}
    }(0, fe.whenAudioOutput)((function() {
      de && Oe(!0)
    }))
  },
  38921: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      i: () => Ne,
      j: () => Be
    });
    class Be {
      constructor(ee) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ee
      }
      setMultiplierType(ee, Me) {
        var Pe;
        this.multipliers[ee] = Me, null === (Pe = this._onUpdate) || void 0 === Pe || Pe.call(this)
      }
      removeMultiplier(ee) {
        var Me;
        delete this.multipliers[ee], null === (Me = this._onUpdate) || void 0 === Me || Me.call(this)
      }
      getMultiplierType(ee) {
        return this.multipliers[ee]
      }
      getTotalMultipliedVal() {
        let ee = 1;
        for (const Me in this.multipliers) ee *= this.multipliers[Me];
        return ee
      }
    }
    class fe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ee
      }
      setBooleanType(ee, Me) {
        const Pe = this._getTotalBooleanVal();
        this.booleans[ee] = !!Me;
        const Be = this.getTotalBooleanVal();
        var fe;
        Be !== Pe && (null === (fe = this._onUpdate) || void 0 === fe || fe.call(this, Be, this.booleans));
        return Be
      }
      removeBoolean(ee) {
        const Me = this._getTotalBooleanVal();
        delete this.booleans[ee];
        const Pe = this._getTotalBooleanVal();
        var Be;
        null !== Pe && Pe !== Me && (null === (Be = this._onUpdate) || void 0 === Be || Be.call(this, Pe, this.booleans));
        return null !== Pe && void 0 !== Pe && Pe
      }
      getBooleanType(ee) {
        return this.booleans[ee]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ee;
        null === (ee = this._onUpdate) || void 0 === ee || ee.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Ee extends fe {
      getTotalBooleanVal() {
        const ee = this._getTotalBooleanVal();
        if (null === ee) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ee
      }
      _getTotalBooleanVal() {
        let ee = !1,
          Me = !0;
        for (const Pe in this.booleans) ee = !0, Me &&= this.booleans[Pe];
        return ee ? Me : null
      }
    }
    class Ne extends fe {
      getTotalBooleanVal() {
        const ee = this._getTotalBooleanVal();
        if (null === ee) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ee
      }
      _getTotalBooleanVal() {
        let ee = !1,
          Me = !1;
        for (const Pe in this.booleans) ee = !0, Me ||= this.booleans[Pe];
        return ee ? Me : null
      }
    }
  },
  38919: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      g: () => Be,
      h: () => fe
    });
    const Be = 15,
      fe = 3,
      Ee = 30
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);