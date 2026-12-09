export const id = 125;
export const ids = [123, 124, 125];
export const modules = {
  40321: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      countDecodesAs: () => mt,
      decodedAudio: () => Tt
    });
    var Lt = ht(5429),
      Rt = ht(7199);
    const At = Rt.Howler,
      bt = new Map;
    let Ut = 0;
    const Gt = {
        song: 0,
        sound: 0
      },
      et = new WeakMap,
      kt = new WeakSet;

    function mt(tt, pt) {
      return et.set(tt, pt), tt
    }

    function Tt() {
      return {
        bytes: Ut,
        songsDecoded: Gt.song,
        soundsDecoded: Gt.sound
      }
    }

    function Ot(tt) {
      if (kt.has(tt)) return;
      kt.add(tt);
      const pt = 1 === tt.decodeAudioData.length,
        ht = tt.decodeAudioData.bind(tt);
      tt.decodeAudioData = (tt, Lt, Rt) => {
        const kt = tt => {
          const pt = At._howls.filter((tt => "loaded" !== tt._state));
          try {
            null === Lt || void 0 === Lt || Lt(tt)
          } finally {
            const ht = pt.find((tt => "loaded" === tt._state));
            void 0 !== ht && "string" === typeof ht._src && function(tt, pt, ht) {
              var Lt;
              Ut += ht - (null !== (Lt = bt.get(pt)) && void 0 !== Lt ? Lt : 0), bt.set(pt, ht);
              const Rt = et.get(tt);
              void 0 !== Rt && Gt[Rt]++
            }(ht, ht._src, tt.length * tt.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return tt
        };
        if (!pt) return ht(tt, kt, Rt);
        const mt = ht(tt).then(kt);
        return mt.catch((tt => {
          null === Rt || void 0 === Rt || Rt(tt)
        })), mt
      }
    }(0, Lt.d)(Tt);
    const rt = Rt.Howl.prototype,
      ft = rt.init;
    rt.init = function(tt) {
      return Rt.Howler.volume(), At.ctx && Ot(At.ctx), ft.call(this, tt)
    };
    const Kt = rt.unload;
    rt.unload = function() {
      const tt = this._src,
        pt = Kt.call(this);
      if ("string" !== typeof tt) return pt;
      const ht = bt.get(tt);
      return void 0 !== ht && function(tt) {
        return !At._howls.some((pt => pt._src === tt || "string" === typeof pt._src && tt.indexOf(pt._src) >= 0))
      }(tt) && (bt.delete(tt), Ut -= ht), pt
    }
  },
  40342: (tt, pt, ht) => {
    async function Lt(tt) {
      const pt = await fetch(tt, {
        priority: "low"
      });
      if (!pt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${pt.status}`);
      const ht = pt.body.getReader();
      for (; !(await ht.read()).done;);
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  7199: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Howl: () => Rt.Howl,
      Howler: () => Rt.Howler,
      howlerOutput: () => Gt,
      howlerResumed: () => Bt,
      musicOutput: () => It,
      readyAudioContext: () => Mt,
      resumeHowler: () => Yt,
      whenAudioOutput: () => Kt
    });
    var Lt, Rt = ht(7203),
      At = ht(5821),
      bt = ht(6644);
    const Ut = Rt.Howler,
      Gt = Ut;

    function et() {
      var tt, pt;
      if (Ut.ctx || !Ut.usingWebAudio || "undefined" === typeof AudioContext || !(0, bt.g)()) return;
      const ht = navigator.audioSession;
      let Lt;
      "auto" === (null === ht || void 0 === ht ? void 0 : ht.type) && (ht.type = "ambient");
      try {
        Lt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Rt = Lt.createGain();
      Rt.gain.setValueAtTime(Ut._muted ? 0 : null !== (tt = Ut._volume) && void 0 !== tt ? tt : 1, Lt.currentTime), Rt.connect(Lt.destination), Ut.ctx = Lt, Ut.masterGain = Rt, null === (pt = Ut._setup) || void 0 === pt || pt.call(Ut)
    }
    Ut._mobileUnloaded = !0;
    const kt = Ut.volume.bind(Rt.Howler);
    Ut.volume = function() {
      return et(), kt(...arguments)
    };
    const mt = Ut.mute.bind(Rt.Howler);
    Ut.mute = tt => (et(), mt(tt));
    const Tt = Rt.Howl.prototype,
      Ot = Tt.init;
    Tt.init = function(tt) {
      return et(), Ot.call(this, tt)
    };
    let rt = [];
    const ft = Ut._setup;

    function Kt(tt) {
      Ut.ctx && Ut.masterGain ? tt() : rt.push(tt)
    }

    function it() {
      for (; Ut._html5AudioPool.length < Ut.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Ut._releaseHtml5Audio(tt)
      }
      for (const pt of Ut._howls)
        if (!pt._webAudio)
          for (const ht of pt._getSoundIds()) {
            var tt;
            const Lt = null === (tt = pt._soundById(ht)) || void 0 === tt ? void 0 : tt._node;
            Lt && !Lt._unlocked && (Lt._unlocked = !0, Lt.load())
          }
    }
    Ut._setup = function() {
      if (null === ft || void 0 === ft || ft.call(this), Ut.ctx && Ut.masterGain && rt.length > 0) {
        const pt = rt;
        rt = [];
        for (const ht of pt) try {
          ht()
        } catch (tt) {
          console.error("Audio output waiter failed", tt)
        }
      }
    }, (0, bt.g)() && (Ut._unlockAudio = () => {
      const tt = Ut.ctx;
      if (Ut._audioUnlocked || !tt) return;
      Ut.autoUnlock = !1;
      const pt = tt.createBuffer(1, 1, 22050);
      Ut._scratchBuffer = pt;
      const ht = new AbortController;
      let Lt = "afterPaint";
      const Rt = () => {
          var Lt;
          if (Ut._audioUnlocked) return;
          null === (Lt = Ut._autoResume) || void 0 === Lt || Lt.call(Ut);
          const Rt = tt.createBufferSource();
          Rt.buffer = pt, Rt.connect(tt.destination), Rt.start(0), tt.resume().catch((() => {})), Rt.onended = () => {
            Rt.disconnect(0), Ut._audioUnlocked = !0, ht.abort();
            for (const tt of Ut._howls) tt._emit("unlock")
          }
        },
        Gt = () => {
          it(), Rt()
        },
        et = pt => {
          if (it(), "inTap" === Lt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Rt()
          } else "afterPaint" === Lt && (Lt = "queued", (0, At.c)(pt.timeStamp, (() => {
            Lt = "inTap", Rt()
          })))
        };
      for (const At of ["touchstart", "touchend"]) document.addEventListener(At, Gt, {
        capture: !0,
        signal: ht.signal
      });
      for (const At of bt.c) document.addEventListener(At, et, {
        capture: !0,
        signal: ht.signal
      })
    });
    let qt = 0;
    const ot = null === (Lt = Ut._autoSuspend) || void 0 === Lt ? void 0 : Lt.bind(Rt.Howler);

    function It() {
      Mt();
      const {
        ctx: tt,
        masterGain: pt
      } = Ut;
      return tt && pt ? {
        ctx: tt,
        destination: pt,
        holdAwake: tt => {
          var pt, ht;
          (qt += tt ? 1 : -1, tt) ? null === (pt = Ut._autoResume) || void 0 === pt || pt.call(Ut): null === (ht = Ut._autoSuspend) || void 0 === ht || ht.call(Ut)
        },
        sleep: () => {
          var pt;
          if (qt > 0 || "suspending" === Ut.state || "running" !== tt.state) return;
          Qt(), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut);
          const ht = Ut._suspendTimer;
          if (null === ht || void 0 === ht) return;
          clearTimeout(ht), Ut._suspendTimer = null, Ut.state = "suspending";
          const Lt = () => {
            var tt, pt;
            (Ut.state = "suspended", Ut._resumeAfterSuspend) && (delete Ut._resumeAfterSuspend, null === (tt = Ut._autoResume) || void 0 === tt || tt.call(Ut), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut))
          };
          tt.suspend().then(Lt, Lt)
        },
        wake: Yt
      } : null
    }

    function Qt() {
      Ut._suspendTimer && (clearTimeout(Ut._suspendTimer), Ut._suspendTimer = null)
    }

    function Yt() {
      const tt = Ut.ctx;
      if (tt && "running" !== tt.state) {
        if ("suspending" === Ut.state) return Ut._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
        Qt(), tt.resume().then(Dt, (() => {}))
      }
    }

    function Bt() {
      "suspending" !== Ut.state ? Dt() : Ut._resumeAfterSuspend = !0
    }

    function Dt() {
      var tt;
      Ut.state = "running";
      for (const pt of Ut._howls) pt._emit("resume");
      null === (tt = Ut._autoSuspend) || void 0 === tt || tt.call(Ut)
    }

    function Mt() {
      var tt;
      (Ut.volume(), Ut.ctx && Ut.autoUnlock) && (null === (tt = Ut._unlockAudio) || void 0 === tt || tt.call(Ut))
    }
    ot && (Ut._autoSuspend = () => qt > 0 ? Rt.Howler : ot())
  },
  40334: (tt, pt, ht) => {
    function Lt(tt, pt) {
      let {
        afterJoin: ht,
        joining: Lt,
        idle: Rt,
        fetchFile: At,
        pA: bt = () => !1
      } = pt;
      const Ut = pt => {
        pt >= tt.length || bt() || ht((() => {
          Rt((() => {
            bt() || (Lt() ? Ut(pt) : At(tt[pt]).catch((() => {})).finally((() => {
              Ut(pt + 1)
            })))
          }))
        }))
      };
      Ut(0)
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  40332: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    const Lt = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40354: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Ut,
      i: () => bt
    });
    const Lt = 4;
    let Rt = null;

    function At(tt) {
      return Rt = tt, () => {
        Rt === tt && (Rt = null)
      }
    }

    function bt() {
      return null !== Rt
    }

    function Ut(tt, pt, ht, At) {
      const bt = function(tt, pt) {
        return "randomCannon" === tt || "randomFirecracker" === tt ? "explosion" : tt.startsWith("gun") ? /_shot_|^headshot/.test(pt) ? "combat" : null : tt.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(pt) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(pt) ? "container" : null
      }(tt, pt);
      if (null === bt || !Rt) return;
      ht * ht + At * At >= Lt && Rt(bt, Math.PI / 2 - Math.atan2(At, ht))
    }
  },
  40338: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      f: () => mt
    });
    var Lt = ht(22),
      Rt = ht(40308),
      At = ht(1226),
      bt = ht(40342),
      Ut = ht(7199),
      Gt = ht(886),
      et = ht(40334);
    const kt = {
        afterJoin: tt => {
          (0, At.e)(Lt.b.get("gameState"), tt)
        },
        joining: () => (0, At.h)(Lt.b.get("gameState")),
        idle: Gt.e
      },
      mt = function(tt) {
        const pt = new Set,
          ht = new Set,
          Lt = pt => pt.flatMap((pt => {
            const ht = (Lt = (0, Rt.s)(pt).src, At = tt.canPlay, Lt.find((tt => {
              var pt;
              const ht = null === (pt = /\.([^.]+)$/.exec(tt.split("?", 1)[0])) || void 0 === pt ? void 0 : pt[1];
              return void 0 !== ht && At(ht.toLowerCase())
            })));
            var Lt, At;
            return void 0 === ht ? [] : [ht]
          }));
        return At => {
          var bt;
          const Ut = (0, Rt.i)(At),
            Gt = [];
          pt.has(Ut) || (pt.add(Ut), Gt.push(...Lt((0, Rt.k)(Ut).filter((tt => tt !== At)))));
          const [kt, mt] = null !== (bt = [...Rt.b].find((tt => {
            let [, pt] = tt;
            return pt.includes(Ut)
          }))) && void 0 !== bt ? bt : [void 0, []];
          if (void 0 !== kt && !ht.has(kt)) {
            ht.add(kt);
            for (const tt of mt) pt.has(tt) || (pt.add(tt), Gt.push(...Lt((0, Rt.k)(tt))))
          }
          Gt.length > 0 && (0, et.e)(Gt, tt)
        }
      }({
        ...kt,
        fetchFile: bt.d,
        canPlay: tt => !!Ut.Howler.codecs(tt)
      })
  },
  40360: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      i: () => kt
    });
    var Lt = ht(7199),
      Rt = ht(886);
    const At = {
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
      bt = 2.2,
      Ut = new Map,
      Gt = new WeakMap;

    function et(tt, pt, ht) {
      var Rt;
      const At = tt,
        bt = At._webAudio ? null === (Rt = At._soundById(pt)) || void 0 === Rt ? void 0 : Rt._node : void 0,
        {
          ctx: Ut,
          masterGain: et
        } = Lt.howlerOutput;
      if (!bt || !Ut || !et) return;
      const kt = Gt.get(bt);
      if ((null === kt || void 0 === kt ? void 0 : kt.id) === pt && kt.muffle === ht) return;
      if (kt && mt(bt, kt), null === ht) return;
      const Ot = Tt(Ut, et, ht);
      bt.disconnect(et), bt.connect(Ot);
      const rt = () => {
        const tt = Gt.get(bt);
        (null === tt || void 0 === tt ? void 0 : tt.id) === pt && mt(bt, tt)
      };
      Gt.set(bt, {
        howl: At,
        id: pt,
        muffle: ht,
        restore: rt,
        input: Ot,
        masterGain: et
      }), At.once("stop", rt, pt), At.loop(pt) || At.once("end", rt, pt)
    }

    function kt(tt) {
      (0, Lt.whenAudioOutput)((() => {
        (0, Rt.e)((() => {
          const {
            ctx: pt,
            masterGain: ht
          } = Lt.howlerOutput;
          pt && ht && Tt(pt, ht, tt)
        }))
      }))
    }

    function mt(tt, pt) {
      let {
        howl: ht,
        id: Lt,
        restore: Rt,
        input: At,
        masterGain: bt
      } = pt;
      ht.off("stop", Rt, Lt), ht.off("end", Rt, Lt), Gt.delete(tt), tt.disconnect(At), tt.connect(bt)
    }

    function Tt(tt, pt, ht) {
      const Lt = Ut.get(ht);
      if ((null === Lt || void 0 === Lt ? void 0 : Lt.context) === tt) return Lt;
      const {
        hz: Rt,
        dry: Gt,
        wet: et
      } = At[ht], kt = tt.createBiquadFilter();
      kt.type = "lowpass", kt.frequency.value = Rt;
      const mt = tt.createGain();
      if (mt.gain.value = Gt, kt.connect(mt).connect(pt), et > 0) {
        const ht = tt.createConvolver();
        ht.buffer = function(tt) {
          const pt = Math.round(bt * tt.sampleRate),
            ht = tt.createBuffer(2, pt, tt.sampleRate);
          for (let Lt = 0; Lt < 2; Lt++) {
            const tt = ht.getChannelData(Lt);
            for (let ht = 0; ht < pt; ht++) tt[ht] = (2 * Math.random() - 1) * (1 - ht / pt) ** 3
          }
          return ht
        }(tt);
        const Lt = tt.createGain();
        Lt.gain.value = et, kt.connect(ht).connect(Lt).connect(pt)
      }
      return Ut.set(ht, kt), kt
    }
  },
  40327: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => Rt,
      d: () => Lt
    });

    function Lt(tt) {
      return tt.replace(/[_\-\s]*\d+$/, "") || tt
    }

    function Rt(tt, pt, ht) {
      return ht <= 0 ? 0 : tt * ht / Math.max(pt, ht)
    }

    function At(tt, pt) {
      const ht = tt.getDurationMs();
      return ht > 0 ? tt.loudness * Math.max(0, 1 - (pt - tt.startMs) / ht) : 0
    }
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = tt, this.maxPerGroup = pt, this.voices = []
      }
      admit(tt) {
        if (this.voices = this.voices.filter((tt => tt.isAlive())), null !== tt.group) {
          const pt = this.voices.filter((pt => pt.group === tt.group));
          if (pt.length >= this.maxPerGroup && !this.dropLeastWorth(pt, tt)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, tt)) && (this.voices.push(tt), !0)
      }
      dropLeastWorth(tt, pt) {
        let ht = null,
          Lt = 1 / 0;
        for (const Rt of tt) {
          if (!Rt.canStop()) continue;
          const tt = At(Rt, pt.startMs);
          tt < Lt && (ht = Rt, Lt = tt)
        }
        return !(!ht || pt.loudness < Lt) && (this.voices.splice(this.voices.indexOf(ht), 1), ht.stop(), !0)
      }
    }
  },
  40351: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => it,
      c: () => Kt
    });
    var Lt = ht(2792),
      Rt = ht(7199);
    const At = 1600,
      bt = 1,
      Ut = .08,
      Gt = .1,
      et = 30;
    let kt = null,
      mt = !1,
      Tt = !1,
      Ot = null,
      rt = !1;

    function ft(tt) {
      return Math.min(2e4, tt.sampleRate / 2)
    }

    function Kt(tt) {
      if (rt = tt, tt === Tt) return;
      const {
        ctx: pt,
        masterGain: ht
      } = Rt.howlerOutput;
      if (!pt || !ht) return Tt = !1, void((0, Lt.m)("audio") && (0, Lt.j)("audio", `water: no audio output yet, not muffled (${tt?"under":"out"})`));
      Tt = tt, null !== Ot && (clearTimeout(Ot), Ot = null), kt && kt.context === pt && mt || (kt = pt.createBiquadFilter(), kt.type = "lowpass", kt.Q.value = bt, mt = !1);
      const Kt = kt.frequency,
        it = pt.currentTime;
      if (Kt.cancelScheduledValues(it), tt) return mt ? Kt.setValueAtTime(Kt.value, it) : (Kt.setValueAtTime(ft(pt), it), kt.connect(pt.destination), ht.connect(kt), ot(ht, pt.destination), mt = !0, (0, Lt.m)("audio") && (0, Lt.j)("audio", `water: low-pass in the graph (context ${pt.state}, ${pt.sampleRate} Hz)`)), void Kt.exponentialRampToValueAtTime(At, it + Ut);
      Kt.setValueAtTime(Kt.value, it), Kt.exponentialRampToValueAtTime(ft(pt), it + Gt), Ot = setTimeout(qt, 1e3 * Gt + et)
    }

    function it() {
      rt = !1, Tt = !1, null !== Ot && (clearTimeout(Ot), Ot = null), qt()
    }

    function qt() {
      if (Ot = null, !mt || !kt) return;
      mt = !1;
      const {
        masterGain: tt
      } = Rt.howlerOutput, pt = kt.context;
      tt && tt.context === pt && (tt.connect(pt.destination), ot(tt, kt)), kt.disconnect(), (0, Lt.m)("audio") && (0, Lt.j)("audio", "water: low-pass out of the graph")
    }

    function ot(tt, pt) {
      try {
        tt.disconnect(pt)
      } catch {}
    }(0, Rt.whenAudioOutput)((function() {
      rt && Kt(!0)
    }))
  },
  40366: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => bt,
      i: () => Lt
    });
    class Lt {
      constructor(tt) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = tt
      }
      setMultiplierType(tt, pt) {
        var ht;
        this.multipliers[tt] = pt, null === (ht = this._onUpdate) || void 0 === ht || ht.call(this)
      }
      removeMultiplier(tt) {
        var pt;
        delete this.multipliers[tt], null === (pt = this._onUpdate) || void 0 === pt || pt.call(this)
      }
      getMultiplierType(tt) {
        return this.multipliers[tt]
      }
      getTotalMultipliedVal() {
        let tt = 1;
        for (const pt in this.multipliers) tt *= this.multipliers[pt];
        return tt
      }
    }
    class Rt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = tt
      }
      setBooleanType(tt, pt) {
        const ht = this._getTotalBooleanVal();
        this.booleans[tt] = !!pt;
        const Lt = this.getTotalBooleanVal();
        var Rt;
        Lt !== ht && (null === (Rt = this._onUpdate) || void 0 === Rt || Rt.call(this, Lt, this.booleans));
        return Lt
      }
      removeBoolean(tt) {
        const pt = this._getTotalBooleanVal();
        delete this.booleans[tt];
        const ht = this._getTotalBooleanVal();
        var Lt;
        null !== ht && ht !== pt && (null === (Lt = this._onUpdate) || void 0 === Lt || Lt.call(this, ht, this.booleans));
        return null !== ht && void 0 !== ht && ht
      }
      getBooleanType(tt) {
        return this.booleans[tt]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var tt;
        null === (tt = this._onUpdate) || void 0 === tt || tt.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class At extends Rt {
      getTotalBooleanVal() {
        const tt = this._getTotalBooleanVal();
        if (null === tt) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return tt
      }
      _getTotalBooleanVal() {
        let tt = !1,
          pt = !0;
        for (const ht in this.booleans) tt = !0, pt &&= this.booleans[ht];
        return tt ? pt : null
      }
    }
    class bt extends Rt {
      getTotalBooleanVal() {
        const tt = this._getTotalBooleanVal();
        if (null === tt) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return tt
      }
      _getTotalBooleanVal() {
        let tt = !1,
          pt = !1;
        for (const ht in this.booleans) tt = !0, pt ||= this.booleans[ht];
        return tt ? pt : null
      }
    }
  },
  40363: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      i: () => Lt,
      k: () => Rt
    });
    const Lt = 15,
      Rt = 3,
      At = 30
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);