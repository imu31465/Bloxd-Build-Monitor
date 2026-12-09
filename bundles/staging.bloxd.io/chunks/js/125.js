export const id = 125;
export const ids = [123, 124, 125];
export const modules = {
  39989: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      countDecodesAs: () => Ke,
      decodedAudio: () => ie
    });
    var le = je(5184),
      Me = je(6908);
    const ae = Me.Howler,
      Re = new Map;
    let ne = 0;
    const Ye = {
        song: 0,
        sound: 0
      },
      re = new WeakMap,
      oe = new WeakSet;

    function Ke(ee, Qe) {
      return re.set(ee, Qe), ee
    }

    function ie() {
      return {
        bytes: ne,
        songsDecoded: Ye.song,
        soundsDecoded: Ye.sound
      }
    }

    function Ae(ee) {
      if (oe.has(ee)) return;
      oe.add(ee);
      const Qe = 1 === ee.decodeAudioData.length,
        je = ee.decodeAudioData.bind(ee);
      ee.decodeAudioData = (ee, le, Me) => {
        const oe = ee => {
          const Qe = ae._howls.filter((ee => "loaded" !== ee._state));
          try {
            null === le || void 0 === le || le(ee)
          } finally {
            const je = Qe.find((ee => "loaded" === ee._state));
            void 0 !== je && "string" === typeof je._src && function(ee, Qe, je) {
              var le;
              ne += je - (null !== (le = Re.get(Qe)) && void 0 !== le ? le : 0), Re.set(Qe, je);
              const Me = re.get(ee);
              void 0 !== Me && Ye[Me]++
            }(je, je._src, ee.length * ee.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ee
        };
        if (!Qe) return je(ee, oe, Me);
        const Ke = je(ee).then(oe);
        return Ke.catch((ee => {
          null === Me || void 0 === Me || Me(ee)
        })), Ke
      }
    }(0, le.h)(ie);
    const we = Me.Howl.prototype,
      fe = we.init;
    we.init = function(ee) {
      return Me.Howler.volume(), ae.ctx && Ae(ae.ctx), fe.call(this, ee)
    };
    const Ne = we.unload;
    we.unload = function() {
      const ee = this._src,
        Qe = Ne.call(this);
      if ("string" !== typeof ee) return Qe;
      const je = Re.get(ee);
      return void 0 !== je && function(ee) {
        return !ae._howls.some((Qe => Qe._src === ee || "string" === typeof Qe._src && ee.indexOf(Qe._src) >= 0))
      }(ee) && (Re.delete(ee), ne -= je), Qe
    }
  },
  40028: (ee, Qe, je) => {
    async function le(ee) {
      const Qe = await fetch(ee, {
        priority: "low"
      });
      if (!Qe.ok) throw new Error(`Fetching ${ee} failed: HTTP ${Qe.status}`);
      const je = Qe.body.getReader();
      for (; !(await je.read()).done;);
    }
    je.d(Qe, {
      e: () => le
    })
  },
  6908: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Howl: () => Me.Howl,
      Howler: () => Me.Howler,
      howlerOutput: () => Ye,
      howlerResumed: () => he,
      musicOutput: () => ce,
      readyAudioContext: () => Fe,
      resumeHowler: () => Se,
      whenAudioOutput: () => Ne
    });
    var le, Me = je(6913),
      ae = je(5582),
      Re = je(6332);
    const ne = Me.Howler,
      Ye = ne;

    function re() {
      var ee, Qe;
      if (ne.ctx || !ne.usingWebAudio || "undefined" === typeof AudioContext || !(0, Re.l)()) return;
      const je = navigator.audioSession;
      let le;
      "auto" === (null === je || void 0 === je ? void 0 : je.type) && (je.type = "ambient");
      try {
        le = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Me = le.createGain();
      Me.gain.setValueAtTime(ne._muted ? 0 : null !== (ee = ne._volume) && void 0 !== ee ? ee : 1, le.currentTime), Me.connect(le.destination), ne.ctx = le, ne.masterGain = Me, null === (Qe = ne._setup) || void 0 === Qe || Qe.call(ne)
    }
    ne._mobileUnloaded = !0;
    const oe = ne.volume.bind(Me.Howler);
    ne.volume = function() {
      return re(), oe(...arguments)
    };
    const Ke = ne.mute.bind(Me.Howler);
    ne.mute = ee => (re(), Ke(ee));
    const ie = Me.Howl.prototype,
      Ae = ie.init;
    ie.init = function(ee) {
      return re(), Ae.call(this, ee)
    };
    let we = [];
    const fe = ne._setup;

    function Ne(ee) {
      ne.ctx && ne.masterGain ? ee() : we.push(ee)
    }

    function Pe() {
      for (; ne._html5AudioPool.length < ne.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, ne._releaseHtml5Audio(ee)
      }
      for (const Qe of ne._howls)
        if (!Qe._webAudio)
          for (const je of Qe._getSoundIds()) {
            var ee;
            const le = null === (ee = Qe._soundById(je)) || void 0 === ee ? void 0 : ee._node;
            le && !le._unlocked && (le._unlocked = !0, le.load())
          }
    }
    ne._setup = function() {
      if (null === fe || void 0 === fe || fe.call(this), ne.ctx && ne.masterGain && we.length > 0) {
        const Qe = we;
        we = [];
        for (const je of Qe) try {
          je()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Re.l)() && (ne._unlockAudio = () => {
      const ee = ne.ctx;
      if (ne._audioUnlocked || !ee) return;
      ne.autoUnlock = !1;
      const Qe = ee.createBuffer(1, 1, 22050);
      ne._scratchBuffer = Qe;
      const je = new AbortController;
      let le = "afterPaint";
      const Me = () => {
          var le;
          if (ne._audioUnlocked) return;
          null === (le = ne._autoResume) || void 0 === le || le.call(ne);
          const Me = ee.createBufferSource();
          Me.buffer = Qe, Me.connect(ee.destination), Me.start(0), ee.resume().catch((() => {})), Me.onended = () => {
            Me.disconnect(0), ne._audioUnlocked = !0, je.abort();
            for (const ee of ne._howls) ee._emit("unlock")
          }
        },
        Ye = () => {
          Pe(), Me()
        },
        re = Qe => {
          if (Pe(), "inTap" === le) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Me()
          } else "afterPaint" === le && (le = "queued", (0, ae.b)(Qe.timeStamp, (() => {
            le = "inTap", Me()
          })))
        };
      for (const ae of ["touchstart", "touchend"]) document.addEventListener(ae, Ye, {
        capture: !0,
        signal: je.signal
      });
      for (const ae of Re.e) document.addEventListener(ae, re, {
        capture: !0,
        signal: je.signal
      })
    });
    let me = 0;
    const pe = null === (le = ne._autoSuspend) || void 0 === le ? void 0 : le.bind(Me.Howler);

    function ce() {
      Fe();
      const {
        ctx: ee,
        masterGain: Qe
      } = ne;
      return ee && Qe ? {
        ctx: ee,
        destination: Qe,
        holdAwake: ee => {
          var Qe, je;
          (me += ee ? 1 : -1, ee) ? null === (Qe = ne._autoResume) || void 0 === Qe || Qe.call(ne): null === (je = ne._autoSuspend) || void 0 === je || je.call(ne)
        },
        sleep: () => {
          var Qe;
          if (me > 0 || "suspending" === ne.state || "running" !== ee.state) return;
          ve(), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne);
          const je = ne._suspendTimer;
          if (null === je || void 0 === je) return;
          clearTimeout(je), ne._suspendTimer = null, ne.state = "suspending";
          const le = () => {
            var ee, Qe;
            (ne.state = "suspended", ne._resumeAfterSuspend) && (delete ne._resumeAfterSuspend, null === (ee = ne._autoResume) || void 0 === ee || ee.call(ne), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne))
          };
          ee.suspend().then(le, le)
        },
        wake: Se
      } : null
    }

    function ve() {
      ne._suspendTimer && (clearTimeout(ne._suspendTimer), ne._suspendTimer = null)
    }

    function Se() {
      const ee = ne.ctx;
      if (ee && "running" !== ee.state) {
        if ("suspending" === ne.state) return ne._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
        ve(), ee.resume().then(Ge, (() => {}))
      }
    }

    function he() {
      "suspending" !== ne.state ? Ge() : ne._resumeAfterSuspend = !0
    }

    function Ge() {
      var ee;
      ne.state = "running";
      for (const Qe of ne._howls) Qe._emit("resume");
      null === (ee = ne._autoSuspend) || void 0 === ee || ee.call(ne)
    }

    function Fe() {
      var ee;
      (ne.volume(), ne.ctx && ne.autoUnlock) && (null === (ee = ne._unlockAudio) || void 0 === ee || ee.call(ne))
    }
    pe && (ne._autoSuspend = () => me > 0 ? Me.Howler : pe())
  },
  40016: (ee, Qe, je) => {
    function le(ee, Qe) {
      let {
        afterJoin: je,
        joining: le,
        idle: Me,
        fetchFile: ae,
        sj: Re = () => !1
      } = Qe;
      const ne = Qe => {
        Qe >= ee.length || Re() || je((() => {
          Me((() => {
            Re() || (le() ? ne(Qe) : ae(ee[Qe]).catch((() => {})).finally((() => {
              ne(Qe + 1)
            })))
          }))
        }))
      };
      ne(0)
    }
    je.d(Qe, {
      d: () => le
    })
  },
  40007: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40037: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => ne,
      h: () => Re
    });
    const le = 4;
    let Me = null;

    function ae(ee) {
      return Me = ee, () => {
        Me === ee && (Me = null)
      }
    }

    function Re() {
      return null !== Me
    }

    function ne(ee, Qe, je, ae) {
      const Re = function(ee, Qe) {
        return "randomCannon" === ee || "randomFirecracker" === ee ? "explosion" : ee.startsWith("gun") ? /_shot_|^headshot/.test(Qe) ? "combat" : null : ee.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Qe) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Qe) ? "container" : null
      }(ee, Qe);
      if (null === Re || !Me) return;
      je * je + ae * ae >= le && Me(Re, Math.PI / 2 - Math.atan2(ae, je))
    }
  },
  40019: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      h: () => Ke
    });
    var le = je(20),
      Me = je(39981),
      ae = je(1231),
      Re = je(40028),
      ne = je(6908),
      Ye = je(893),
      re = je(40016);
    const oe = {
        afterJoin: ee => {
          (0, ae.e)(le.d.get("gameState"), ee)
        },
        joining: () => (0, ae.i)(le.d.get("gameState")),
        idle: Ye.b
      },
      Ke = function(ee) {
        const Qe = new Set,
          je = new Set,
          le = Qe => Qe.flatMap((Qe => {
            const je = (le = (0, Me.u)(Qe).src, ae = ee.canPlay, le.find((ee => {
              var Qe;
              const je = null === (Qe = /\.([^.]+)$/.exec(ee.split("?", 1)[0])) || void 0 === Qe ? void 0 : Qe[1];
              return void 0 !== je && ae(je.toLowerCase())
            })));
            var le, ae;
            return void 0 === je ? [] : [je]
          }));
        return ae => {
          var Re;
          const ne = (0, Me.j)(ae),
            Ye = [];
          Qe.has(ne) || (Qe.add(ne), Ye.push(...le((0, Me.k)(ne).filter((ee => ee !== ae)))));
          const [oe, Ke] = null !== (Re = [...Me.e].find((ee => {
            let [, Qe] = ee;
            return Qe.includes(ne)
          }))) && void 0 !== Re ? Re : [void 0, []];
          if (void 0 !== oe && !je.has(oe)) {
            je.add(oe);
            for (const ee of Ke) Qe.has(ee) || (Qe.add(ee), Ye.push(...le((0, Me.k)(ee))))
          }
          Ye.length > 0 && (0, re.d)(Ye, ee)
        }
      }({
        ...oe,
        fetchFile: Re.e,
        canPlay: ee => !!ne.Howler.codecs(ee)
      })
  },
  40042: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re,
      d: () => oe
    });
    var le = je(6908),
      Me = je(893);
    const ae = {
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
      Re = 2.2,
      ne = new Map,
      Ye = new WeakMap;

    function re(ee, Qe, je) {
      var Me;
      const ae = ee,
        Re = ae._webAudio ? null === (Me = ae._soundById(Qe)) || void 0 === Me ? void 0 : Me._node : void 0,
        {
          ctx: ne,
          masterGain: re
        } = le.howlerOutput;
      if (!Re || !ne || !re) return;
      const oe = Ye.get(Re);
      if ((null === oe || void 0 === oe ? void 0 : oe.id) === Qe && oe.muffle === je) return;
      if (oe && Ke(Re, oe), null === je) return;
      const Ae = ie(ne, re, je);
      Re.disconnect(re), Re.connect(Ae);
      const we = () => {
        const ee = Ye.get(Re);
        (null === ee || void 0 === ee ? void 0 : ee.id) === Qe && Ke(Re, ee)
      };
      Ye.set(Re, {
        howl: ae,
        id: Qe,
        muffle: je,
        restore: we,
        input: Ae,
        masterGain: re
      }), ae.once("stop", we, Qe), ae.loop(Qe) || ae.once("end", we, Qe)
    }

    function oe(ee) {
      (0, le.whenAudioOutput)((() => {
        (0, Me.b)((() => {
          const {
            ctx: Qe,
            masterGain: je
          } = le.howlerOutput;
          Qe && je && ie(Qe, je, ee)
        }))
      }))
    }

    function Ke(ee, Qe) {
      let {
        howl: je,
        id: le,
        restore: Me,
        input: ae,
        masterGain: Re
      } = Qe;
      je.off("stop", Me, le), je.off("end", Me, le), Ye.delete(ee), ee.disconnect(ae), ee.connect(Re)
    }

    function ie(ee, Qe, je) {
      const le = ne.get(je);
      if ((null === le || void 0 === le ? void 0 : le.context) === ee) return le;
      const {
        hz: Me,
        dry: Ye,
        wet: re
      } = ae[je], oe = ee.createBiquadFilter();
      oe.type = "lowpass", oe.frequency.value = Me;
      const Ke = ee.createGain();
      if (Ke.gain.value = Ye, oe.connect(Ke).connect(Qe), re > 0) {
        const je = ee.createConvolver();
        je.buffer = function(ee) {
          const Qe = Math.round(Re * ee.sampleRate),
            je = ee.createBuffer(2, Qe, ee.sampleRate);
          for (let le = 0; le < 2; le++) {
            const ee = je.getChannelData(le);
            for (let je = 0; je < Qe; je++) ee[je] = (2 * Math.random() - 1) * (1 - je / Qe) ** 3
          }
          return je
        }(ee);
        const le = ee.createGain();
        le.gain.value = re, oe.connect(je).connect(le).connect(Qe)
      }
      return ne.set(je, oe), oe
    }
  },
  39998: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => Me,
      f: () => le
    });

    function le(ee) {
      return ee.replace(/[_\-\s]*\d+$/, "") || ee
    }

    function Me(ee, Qe, je) {
      return je <= 0 ? 0 : ee * je / Math.max(Qe, je)
    }

    function ae(ee, Qe) {
      const je = ee.getDurationMs();
      return je > 0 ? ee.loudness * Math.max(0, 1 - (Qe - ee.startMs) / je) : 0
    }
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ee, this.maxPerGroup = Qe, this.voices = []
      }
      admit(ee) {
        if (this.voices = this.voices.filter((ee => ee.isAlive())), null !== ee.group) {
          const Qe = this.voices.filter((Qe => Qe.group === ee.group));
          if (Qe.length >= this.maxPerGroup && !this.dropLeastWorth(Qe, ee)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ee)) && (this.voices.push(ee), !0)
      }
      dropLeastWorth(ee, Qe) {
        let je = null,
          le = 1 / 0;
        for (const Me of ee) {
          if (!Me.canStop()) continue;
          const ee = ae(Me, Qe.startMs);
          ee < le && (je = Me, le = ee)
        }
        return !(!je || Qe.loudness < le) && (this.voices.splice(this.voices.indexOf(je), 1), je.stop(), !0)
      }
    }
  },
  40030: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Pe,
      d: () => Ne
    });
    var le = je(4462),
      Me = je(6908);
    const ae = 1600,
      Re = 1,
      ne = .08,
      Ye = .1,
      re = 30;
    let oe = null,
      Ke = !1,
      ie = !1,
      Ae = null,
      we = !1;

    function fe(ee) {
      return Math.min(2e4, ee.sampleRate / 2)
    }

    function Ne(ee) {
      if (we = ee, ee === ie) return;
      const {
        ctx: Qe,
        masterGain: je
      } = Me.howlerOutput;
      if (!Qe || !je) return ie = !1, void((0, le.v)("audio") && (0, le.p)("audio", `water: no audio output yet, not muffled (${ee?"under":"out"})`));
      ie = ee, null !== Ae && (clearTimeout(Ae), Ae = null), oe && oe.context === Qe && Ke || (oe = Qe.createBiquadFilter(), oe.type = "lowpass", oe.Q.value = Re, Ke = !1);
      const Ne = oe.frequency,
        Pe = Qe.currentTime;
      if (Ne.cancelScheduledValues(Pe), ee) return Ke ? Ne.setValueAtTime(Ne.value, Pe) : (Ne.setValueAtTime(fe(Qe), Pe), oe.connect(Qe.destination), je.connect(oe), pe(je, Qe.destination), Ke = !0, (0, le.v)("audio") && (0, le.p)("audio", `water: low-pass in the graph (context ${Qe.state}, ${Qe.sampleRate} Hz)`)), void Ne.exponentialRampToValueAtTime(ae, Pe + ne);
      Ne.setValueAtTime(Ne.value, Pe), Ne.exponentialRampToValueAtTime(fe(Qe), Pe + Ye), Ae = setTimeout(me, 1e3 * Ye + re)
    }

    function Pe() {
      we = !1, ie = !1, null !== Ae && (clearTimeout(Ae), Ae = null), me()
    }

    function me() {
      if (Ae = null, !Ke || !oe) return;
      Ke = !1;
      const {
        masterGain: ee
      } = Me.howlerOutput, Qe = oe.context;
      ee && ee.context === Qe && (ee.connect(Qe.destination), pe(ee, oe)), oe.disconnect(), (0, le.v)("audio") && (0, le.p)("audio", "water: low-pass out of the graph")
    }

    function pe(ee, Qe) {
      try {
        ee.disconnect(Qe)
      } catch {}
    }(0, Me.whenAudioOutput)((function() {
      we && Ne(!0)
    }))
  },
  40057: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => Re,
      g: () => le
    });
    class le {
      constructor(ee) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ee
      }
      setMultiplierType(ee, Qe) {
        var je;
        this.multipliers[ee] = Qe, null === (je = this._onUpdate) || void 0 === je || je.call(this)
      }
      removeMultiplier(ee) {
        var Qe;
        delete this.multipliers[ee], null === (Qe = this._onUpdate) || void 0 === Qe || Qe.call(this)
      }
      getMultiplierType(ee) {
        return this.multipliers[ee]
      }
      getTotalMultipliedVal() {
        let ee = 1;
        for (const Qe in this.multipliers) ee *= this.multipliers[Qe];
        return ee
      }
    }
    class Me {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ee
      }
      setBooleanType(ee, Qe) {
        const je = this._getTotalBooleanVal();
        this.booleans[ee] = !!Qe;
        const le = this.getTotalBooleanVal();
        var Me;
        le !== je && (null === (Me = this._onUpdate) || void 0 === Me || Me.call(this, le, this.booleans));
        return le
      }
      removeBoolean(ee) {
        const Qe = this._getTotalBooleanVal();
        delete this.booleans[ee];
        const je = this._getTotalBooleanVal();
        var le;
        null !== je && je !== Qe && (null === (le = this._onUpdate) || void 0 === le || le.call(this, je, this.booleans));
        return null !== je && void 0 !== je && je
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
    class ae extends Me {
      getTotalBooleanVal() {
        const ee = this._getTotalBooleanVal();
        if (null === ee) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ee
      }
      _getTotalBooleanVal() {
        let ee = !1,
          Qe = !0;
        for (const je in this.booleans) ee = !0, Qe &&= this.booleans[je];
        return ee ? Qe : null
      }
    }
    class Re extends Me {
      getTotalBooleanVal() {
        const ee = this._getTotalBooleanVal();
        if (null === ee) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ee
      }
      _getTotalBooleanVal() {
        let ee = !1,
          Qe = !1;
        for (const je in this.booleans) ee = !0, Qe ||= this.booleans[je];
        return ee ? Qe : null
      }
    }
  },
  40048: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => le,
      l: () => Me
    });
    const le = 15,
      Me = 3,
      ae = 30
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);