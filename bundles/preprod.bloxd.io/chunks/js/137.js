export const id = 137;
export const ids = [134, 136, 137];
export const modules = {
  38486: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      countDecodesAs: () => xe,
      decodedAudio: () => Re
    });
    var Me = Ne(6032),
      qe = Ne(7918);
    const ye = qe.Howler,
      Ye = new Map;
    let te = 0;
    const le = {
        song: 0,
        sound: 0
      },
      se = new WeakMap,
      Qe = new WeakSet;

    function xe(ee, Pe) {
      return se.set(ee, Pe), ee
    }

    function Re() {
      return {
        bytes: te,
        songsDecoded: le.song,
        soundsDecoded: le.sound
      }
    }

    function Le(ee) {
      if (Qe.has(ee)) return;
      Qe.add(ee);
      const Pe = 1 === ee.decodeAudioData.length,
        Ne = ee.decodeAudioData.bind(ee);
      ee.decodeAudioData = (ee, Me, qe) => {
        const Qe = ee => {
          const Pe = ye._howls.filter((ee => "loaded" !== ee._state));
          try {
            null === Me || void 0 === Me || Me(ee)
          } finally {
            const Ne = Pe.find((ee => "loaded" === ee._state));
            void 0 !== Ne && "string" === typeof Ne._src && function(ee, Pe, Ne) {
              var Me;
              te += Ne - (null !== (Me = Ye.get(Pe)) && void 0 !== Me ? Me : 0), Ye.set(Pe, Ne);
              const qe = se.get(ee);
              void 0 !== qe && le[qe]++
            }(Ne, Ne._src, ee.length * ee.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ee
        };
        if (!Pe) return Ne(ee, Qe, qe);
        const xe = Ne(ee).then(Qe);
        return xe.catch((ee => {
          null === qe || void 0 === qe || qe(ee)
        })), xe
      }
    }(0, Me.d)(Re);
    const me = qe.Howl.prototype,
      he = me.init;
    me.init = function(ee) {
      return qe.Howler.volume(), ye.ctx && Le(ye.ctx), he.call(this, ee)
    };
    const ue = me.unload;
    me.unload = function() {
      const ee = this._src,
        Pe = ue.call(this);
      if ("string" !== typeof ee) return Pe;
      const Ne = Ye.get(ee);
      return void 0 !== Ne && function(ee) {
        return !ye._howls.some((Pe => Pe._src === ee || "string" === typeof Pe._src && ee.indexOf(Pe._src) >= 0))
      }(ee) && (Ye.delete(ee), te -= Ne), Pe
    }
  },
  38513: (ee, Pe, Ne) => {
    async function Me(ee) {
      const Pe = await fetch(ee, {
        priority: "low"
      });
      if (!Pe.ok) throw new Error(`Fetching ${ee} failed: HTTP ${Pe.status}`);
      const Ne = Pe.body.getReader();
      for (; !(await Ne.read()).done;);
    }
    Ne.d(Pe, {
      e: () => Me
    })
  },
  7918: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      Howl: () => qe.Howl,
      Howler: () => qe.Howler,
      howlerOutput: () => le,
      howlerResumed: () => Ze,
      musicOutput: () => Ve,
      readyAudioContext: () => Ke,
      resumeHowler: () => Se,
      whenAudioOutput: () => ue
    });
    var Me, qe = Ne(7924),
      ye = Ne(2187),
      Ye = Ne(7276);
    const te = qe.Howler,
      le = te;

    function se() {
      var ee, Pe;
      if (te.ctx || !te.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ye.k)()) return;
      const Ne = navigator.audioSession;
      let Me;
      "auto" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && (Ne.type = "ambient");
      try {
        Me = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const qe = Me.createGain();
      qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
    }
    te._mobileUnloaded = !0;
    const Qe = te.volume.bind(qe.Howler);
    te.volume = function() {
      return se(), Qe(...arguments)
    };
    const xe = te.mute.bind(qe.Howler);
    te.mute = ee => (se(), xe(ee));
    const Re = qe.Howl.prototype,
      Le = Re.init;
    Re.init = function(ee) {
      return se(), Le.call(this, ee)
    };
    let me = [];
    const he = te._setup;

    function ue(ee) {
      te.ctx && te.masterGain ? ee() : me.push(ee)
    }

    function He() {
      for (; te._html5AudioPool.length < te.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, te._releaseHtml5Audio(ee)
      }
      for (const Pe of te._howls)
        if (!Pe._webAudio)
          for (const Ne of Pe._getSoundIds()) {
            var ee;
            const Me = null === (ee = Pe._soundById(Ne)) || void 0 === ee ? void 0 : ee._node;
            Me && !Me._unlocked && (Me._unlocked = !0, Me.load())
          }
    }
    te._setup = function() {
      if (null === he || void 0 === he || he.call(this), te.ctx && te.masterGain && me.length > 0) {
        const Pe = me;
        me = [];
        for (const Ne of Pe) try {
          Ne()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Ye.k)() && (te._unlockAudio = () => {
      const ee = te.ctx;
      if (te._audioUnlocked || !ee) return;
      te.autoUnlock = !1;
      const Pe = ee.createBuffer(1, 1, 22050);
      te._scratchBuffer = Pe;
      const Ne = new AbortController;
      let Me = "afterPaint";
      const qe = () => {
          var Me;
          if (te._audioUnlocked) return;
          null === (Me = te._autoResume) || void 0 === Me || Me.call(te);
          const qe = ee.createBufferSource();
          qe.buffer = Pe, qe.connect(ee.destination), qe.start(0), ee.resume().catch((() => {})), qe.onended = () => {
            qe.disconnect(0), te._audioUnlocked = !0, Ne.abort();
            for (const ee of te._howls) ee._emit("unlock")
          }
        },
        le = () => {
          He(), qe()
        },
        se = Pe => {
          if (He(), "inTap" === Me) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qe()
          } else "afterPaint" === Me && (Me = "queued", (0, ye.d)(Pe.timeStamp, (() => {
            Me = "inTap", qe()
          })))
        };
      for (const ye of ["touchstart", "touchend"]) document.addEventListener(ye, le, {
        capture: !0,
        signal: Ne.signal
      });
      for (const ye of Ye.e) document.addEventListener(ye, se, {
        capture: !0,
        signal: Ne.signal
      })
    });
    let Xe = 0;
    const de = null === (Me = te._autoSuspend) || void 0 === Me ? void 0 : Me.bind(qe.Howler);

    function Ve() {
      Ke();
      const {
        ctx: ee,
        masterGain: Pe
      } = te;
      return ee && Pe ? {
        ctx: ee,
        destination: Pe,
        holdAwake: ee => {
          var Pe, Ne;
          (Xe += ee ? 1 : -1, ee) ? null === (Pe = te._autoResume) || void 0 === Pe || Pe.call(te): null === (Ne = te._autoSuspend) || void 0 === Ne || Ne.call(te)
        },
        sleep: () => {
          var Pe;
          if (Xe > 0 || "suspending" === te.state || "running" !== ee.state) return;
          Fe(), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te);
          const Ne = te._suspendTimer;
          if (null === Ne || void 0 === Ne) return;
          clearTimeout(Ne), te._suspendTimer = null, te.state = "suspending";
          const Me = () => {
            var ee, Pe;
            (te.state = "suspended", te._resumeAfterSuspend) && (delete te._resumeAfterSuspend, null === (ee = te._autoResume) || void 0 === ee || ee.call(te), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te))
          };
          ee.suspend().then(Me, Me)
        },
        wake: Se
      } : null
    }

    function Fe() {
      te._suspendTimer && (clearTimeout(te._suspendTimer), te._suspendTimer = null)
    }

    function Se() {
      const ee = te.ctx;
      if (ee && "running" !== ee.state) {
        if ("suspending" === te.state) return te._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
        Fe(), ee.resume().then(je, (() => {}))
      }
    }

    function Ze() {
      "suspending" !== te.state ? je() : te._resumeAfterSuspend = !0
    }

    function je() {
      var ee;
      te.state = "running";
      for (const Pe of te._howls) Pe._emit("resume");
      null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
    }

    function Ke() {
      var ee;
      (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
    }
    de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
      console.error("Button click sound failed to load", ee)
    }))
  },
  38500: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      let {
        afterJoin: Ne,
        joining: Me,
        idle: qe,
        fetchFile: ye,
        fN: Ye = () => !1
      } = Pe;
      const te = Pe => {
        Pe >= ee.length || Ye() || Ne((() => {
          qe((() => {
            Ye() || (Me() ? te(Pe) : ye(ee[Pe]).catch((() => {})).finally((() => {
              te(Pe + 1)
            })))
          }))
        }))
      };
      te(0)
    }
    Ne.d(Pe, {
      b: () => Me
    })
  },
  38495: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38505: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      f: () => Le,
      g: () => me
    });
    var Me = Ne(23),
      qe = Ne(1256),
      ye = Ne(5885),
      Ye = Ne(29),
      te = Ne(948);

    function le(ee, Pe, Ne) {
      const Me = Ne => {
          (0, qe.b)(Pe(), (() => {
            "inGame" === Pe() ? ee.whenSettled(Ne) : Ne()
          }))
        },
        ye = Ye.l.subscribe("appManagerUpdated|gameState", (Pe => {
          if ("inGame" !== Pe)
            for (const Ne of ee.left()) Me(Ne);
          else ee.entered()
        }));
      return {
        wait: {
          afterJoin: Me,
          joining: () => {
            const Ne = Pe();
            return (0, qe.f)(Ne) || "inGame" === Ne && !ee.settled
          },
          idle: Ne
        },
        settledIdle: (ee, Pe) => {
          let qe = null,
            ye = !1;
          return Me((() => {
            ye || (qe = Ne(ee, Pe))
          })), () => {
            var ee;
            ye = !0, null === (ee = qe) || void 0 === ee || ee()
          }
        },
        stop: () => {
          Ye.l.unsubscribe(ye)
        }
      }
    }
    const se = () => Me.d.get("gameState"),
      Qe = le(ye.j, se, te.d),
      xe = le(ye.m, se, te.d),
      Re = Qe.wait,
      Le = xe.wait,
      me = xe.settledIdle
  },
  38526: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      e: () => te,
      f: () => Ye
    });
    const Me = 4;
    let qe = null;

    function ye(ee) {
      return qe = ee, () => {
        qe === ee && (qe = null)
      }
    }

    function Ye() {
      return null !== qe
    }

    function te(ee, Pe, Ne, ye) {
      const Ye = function(ee, Pe) {
        return "randomCannon" === ee || "randomFirecracker" === ee ? "explosion" : ee.startsWith("gun") ? /_shot_|^headshot/.test(Pe) ? "combat" : null : ee.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Pe) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Pe) ? "container" : null
      }(ee, Pe);
      if (null === Ye || !qe) return;
      Ne * Ne + ye * ye >= Me && qe(Ye, Math.PI / 2 - Math.atan2(ye, Ne))
    }
  },
  38507: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(13351),
      qe = Ne(38513),
      ye = Ne(7918),
      Ye = Ne(38500);
    const te = function(ee) {
      const Pe = new Set,
        Ne = new Set,
        qe = Pe => Pe.flatMap((Pe => {
          const Ne = (qe = (0, Me.q)(Pe).src, ye = ee.canPlay, qe.find((ee => {
            var Pe;
            const Ne = null === (Pe = /\.([^.]+)$/.exec(ee.split("?", 1)[0])) || void 0 === Pe ? void 0 : Pe[1];
            return void 0 !== Ne && ye(Ne.toLowerCase())
          })));
          var qe, ye;
          return void 0 === Ne ? [] : [Ne]
        }));
      return ye => {
        var te;
        const le = (0, Me.i)(ye),
          se = [];
        Pe.has(le) || (Pe.add(le), se.push(...qe((0, Me.j)(le).filter((ee => ee !== ye)))));
        const [Qe, xe] = null !== (te = [...Me.c].find((ee => {
          let [, Pe] = ee;
          return Pe.includes(le)
        }))) && void 0 !== te ? te : [void 0, []];
        if (void 0 !== Qe && !Ne.has(Qe)) {
          Ne.add(Qe);
          for (const ee of xe) Pe.has(ee) || (Pe.add(ee), se.push(...qe((0, Me.j)(ee))))
        }
        se.length > 0 && (0, Ye.b)(se, ee)
      }
    }({
      ...Ne(38505).c,
      fetchFile: qe.e,
      canPlay: ee => !!ye.Howler.codecs(ee)
    })
  },
  38529: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      e: () => Qe
    });
    var Me = Ne(7918),
      qe = Ne(948);
    const ye = {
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
      Ye = 2.2,
      te = new Map,
      le = new WeakMap;

    function se(ee, Pe, Ne) {
      var qe;
      const ye = ee,
        Ye = ye._webAudio ? null === (qe = ye._soundById(Pe)) || void 0 === qe ? void 0 : qe._node : void 0,
        {
          ctx: te,
          masterGain: se
        } = Me.howlerOutput;
      if (!Ye || !te || !se) return;
      const Qe = le.get(Ye);
      if ((null === Qe || void 0 === Qe ? void 0 : Qe.id) === Pe && Qe.muffle === Ne) return;
      if (Qe && xe(Ye, Qe), null === Ne) return;
      const Le = Re(te, se, Ne);
      Ye.disconnect(se), Ye.connect(Le);
      const me = () => {
        const ee = le.get(Ye);
        (null === ee || void 0 === ee ? void 0 : ee.id) === Pe && xe(Ye, ee)
      };
      le.set(Ye, {
        howl: ye,
        id: Pe,
        muffle: Ne,
        restore: me,
        input: Le,
        masterGain: se
      }), ye.once("stop", me, Pe), ye.loop(Pe) || ye.once("end", me, Pe)
    }

    function Qe(ee) {
      (0, Me.whenAudioOutput)((() => {
        (0, qe.d)((() => {
          const {
            ctx: Pe,
            masterGain: Ne
          } = Me.howlerOutput;
          Pe && Ne && Re(Pe, Ne, ee)
        }))
      }))
    }

    function xe(ee, Pe) {
      let {
        howl: Ne,
        id: Me,
        restore: qe,
        input: ye,
        masterGain: Ye
      } = Pe;
      Ne.off("stop", qe, Me), Ne.off("end", qe, Me), le.delete(ee), ee.disconnect(ye), ee.connect(Ye)
    }

    function Re(ee, Pe, Ne) {
      const Me = te.get(Ne);
      if ((null === Me || void 0 === Me ? void 0 : Me.context) === ee) return Me;
      const {
        hz: qe,
        dry: le,
        wet: se
      } = ye[Ne], Qe = ee.createBiquadFilter();
      Qe.type = "lowpass", Qe.frequency.value = qe;
      const xe = ee.createGain();
      if (xe.gain.value = le, Qe.connect(xe).connect(Pe), se > 0) {
        const Ne = ee.createConvolver();
        Ne.buffer = function(ee) {
          const Pe = Math.round(Ye * ee.sampleRate),
            Ne = ee.createBuffer(2, Pe, ee.sampleRate);
          for (let Me = 0; Me < 2; Me++) {
            const ee = Ne.getChannelData(Me);
            for (let Ne = 0; Ne < Pe; Ne++) ee[Ne] = (2 * Math.random() - 1) * (1 - Ne / Pe) ** 3
          }
          return Ne
        }(ee);
        const Me = ee.createGain();
        Me.gain.value = se, Qe.connect(Ne).connect(Me).connect(Pe)
      }
      return te.set(Ne, Qe), Qe
    }
  },
  38493: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      h: () => qe,
      j: () => Me
    });

    function Me(ee) {
      return ee.replace(/[_\-\s]*\d+$/, "") || ee
    }

    function qe(ee, Pe, Ne) {
      return Ne <= 0 ? 0 : ee * Ne / Math.max(Pe, Ne)
    }

    function ye(ee, Pe) {
      const Ne = ee.getDurationMs();
      return Ne > 0 ? ee.loudness * Math.max(0, 1 - (Pe - ee.startMs) / Ne) : 0
    }
    class Ye {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ee, this.maxPerGroup = Pe, this.voices = []
      }
      admit(ee) {
        if (this.voices = this.voices.filter((ee => ee.isAlive())), null !== ee.group) {
          const Pe = this.voices.filter((Pe => Pe.group === ee.group));
          if (Pe.length >= this.maxPerGroup && !this.dropLeastWorth(Pe, ee)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ee)) && (this.voices.push(ee), !0)
      }
      dropLeastWorth(ee, Pe) {
        let Ne = null,
          Me = 1 / 0;
        for (const qe of ee) {
          if (!qe.canStop()) continue;
          const ee = ye(qe, Pe.startMs);
          ee < Me && (Ne = qe, Me = ee)
        }
        return !(!Ne || Pe.loudness < Me) && (this.voices.splice(this.voices.indexOf(Ne), 1), Ne.stop(), !0)
      }
    }
  },
  38517: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => de,
      h: () => He,
      j: () => ue
    });
    var Me = Ne(1723),
      qe = Ne(7918);
    const ye = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      Ye = .08,
      te = .1,
      le = 30;
    let se = null,
      Qe = !1,
      xe = null,
      Re = null,
      Le = !1,
      me = !1;

    function he(ee) {
      return Math.min(2e4, ee.sampleRate / 2)
    }

    function ue(ee) {
      Le = ee, Xe()
    }

    function He(ee) {
      ee !== me && (0, Me.p)("audio") && (0, Me.l)("audio", "lava: muffle " + (ee ? "on" : "off")), me = ee, Xe()
    }

    function Xe() {
      const ee = me ? "lava" : Le ? "water" : null;
      if (ee === xe) return;
      const {
        ctx: Pe,
        masterGain: Ne
      } = qe.howlerOutput;
      if (!Pe || !Ne) return xe = null, void((0, Me.p)("audio") && (0, Me.l)("audio", `muffle: no audio output yet, not muffled (${null!==ee&&void 0!==ee?ee:"out"})`));
      xe = ee, null !== Re && (clearTimeout(Re), Re = null), se && se.context === Pe && Qe || (se = Pe.createBiquadFilter(), se.type = "lowpass", se.Q.value = ye[null !== ee && void 0 !== ee ? ee : "water"].q, Qe = !1);
      const {
        frequency: ue,
        Q: He
      } = se, Xe = Pe.currentTime;
      if (ue.cancelScheduledValues(Xe), ee) {
        const {
          hz: qe,
          q: te
        } = ye[ee];
        return Qe ? (ue.setValueAtTime(ue.value, Xe), He.cancelScheduledValues(Xe), He.setValueAtTime(He.value, Xe), He.linearRampToValueAtTime(te, Xe + Ye)) : (ue.setValueAtTime(he(Pe), Xe), He.cancelScheduledValues(Xe), He.setValueAtTime(te, Xe), se.connect(Pe.destination), Ne.connect(se), Fe(Ne, Pe.destination), Qe = !0, (0, Me.p)("audio") && (0, Me.l)("audio", `${ee}: low-pass in the graph (context ${Pe.state}, ${Pe.sampleRate} Hz)`)), void ue.exponentialRampToValueAtTime(qe, Xe + Ye)
      }
      ue.setValueAtTime(ue.value, Xe), ue.exponentialRampToValueAtTime(he(Pe), Xe + te), Re = setTimeout(Ve, 1e3 * te + le)
    }

    function de() {
      Le = !1, me = !1, xe = null, null !== Re && (clearTimeout(Re), Re = null), Ve()
    }

    function Ve() {
      if (Re = null, !Qe || !se) return;
      Qe = !1;
      const {
        masterGain: ee
      } = qe.howlerOutput, Pe = se.context;
      ee && ee.context === Pe && (ee.connect(Pe.destination), Fe(ee, se)), se.disconnect(), (0, Me.p)("audio") && (0, Me.l)("audio", "muffle: low-pass out of the graph")
    }

    function Fe(ee, Pe) {
      try {
        ee.disconnect(Pe)
      } catch {}
    }(0, qe.whenAudioOutput)((function() {
      (Le || me) && Xe()
    }))
  },
  38541: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me
    });
    class Me {
      constructor(ee) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ee
      }
      setMultiplierType(ee, Pe) {
        var Ne;
        this.multipliers[ee] = Pe, null === (Ne = this._onUpdate) || void 0 === Ne || Ne.call(this)
      }
      removeMultiplier(ee) {
        var Pe;
        delete this.multipliers[ee], null === (Pe = this._onUpdate) || void 0 === Pe || Pe.call(this)
      }
      getMultiplierType(ee) {
        return this.multipliers[ee]
      }
      getTotalMultipliedVal() {
        let ee = 1;
        for (const Pe in this.multipliers) ee *= this.multipliers[Pe];
        return ee
      }
    }
    class qe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ee
      }
      setBooleanType(ee, Pe) {
        const Ne = this._getTotalBooleanVal();
        this.booleans[ee] = !!Pe;
        const Me = this.getTotalBooleanVal();
        var qe;
        Me !== Ne && (null === (qe = this._onUpdate) || void 0 === qe || qe.call(this, Me, this.booleans));
        return Me
      }
      removeBoolean(ee) {
        const Pe = this._getTotalBooleanVal();
        delete this.booleans[ee];
        const Ne = this._getTotalBooleanVal();
        var Me;
        null !== Ne && Ne !== Pe && (null === (Me = this._onUpdate) || void 0 === Me || Me.call(this, Ne, this.booleans));
        return null !== Ne && void 0 !== Ne && Ne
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
    class ye extends qe {
      getTotalBooleanVal() {
        const ee = this._getTotalBooleanVal();
        if (null === ee) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ee
      }
      _getTotalBooleanVal() {
        let ee = !1,
          Pe = !1;
        for (const Ne in this.booleans) ee = !0, Pe ||= this.booleans[Ne];
        return ee ? Pe : null
      }
    }
  },
  38536: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      f: () => qe
    });
    const Me = 15,
      qe = 3
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);