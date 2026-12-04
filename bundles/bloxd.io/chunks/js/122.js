export const id = 122;
export const ids = [120, 121, 122];
export const modules = {
  39263: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      countDecodesAs: () => Xs,
      decodedAudio: () => ds
    });
    var Ps = qs(4671),
      as = qs(6575);
    const Ys = as.Howler,
      bs = new Map;
    let gs = 0;
    const vs = {
        song: 0,
        sound: 0
      },
      Fs = new WeakMap,
      zs = new WeakSet;

    function Xs(ss, Ms) {
      return Fs.set(ss, Ms), ss
    }

    function ds() {
      return {
        bytes: gs,
        songsDecoded: vs.song,
        soundsDecoded: vs.sound
      }
    }

    function os(ss) {
      if (zs.has(ss)) return;
      zs.add(ss);
      const Ms = 1 === ss.decodeAudioData.length,
        qs = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, Ps, as) => {
        const zs = ss => {
          const Ms = Ys._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === Ps || void 0 === Ps || Ps(ss)
          } finally {
            const qs = Ms.find((ss => "loaded" === ss._state));
            void 0 !== qs && "string" === typeof qs._src && function(ss, Ms, qs) {
              var Ps;
              gs += qs - (null !== (Ps = bs.get(Ms)) && void 0 !== Ps ? Ps : 0), bs.set(Ms, qs);
              const as = Fs.get(ss);
              void 0 !== as && vs[as]++
            }(qs, qs._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!Ms) return qs(ss, zs, as);
        const Xs = qs(ss).then(zs);
        return Xs.catch((ss => {
          null === as || void 0 === as || as(ss)
        })), Xs
      }
    }(0, Ps.e)(ds);
    const Bs = as.Howl.prototype,
      Os = Bs.init;
    Bs.init = function(ss) {
      return as.Howler.volume(), Ys.ctx && os(Ys.ctx), Os.call(this, ss)
    };
    const is = Bs.unload;
    Bs.unload = function() {
      const ss = this._src,
        Ms = is.call(this);
      if ("string" !== typeof ss) return Ms;
      const qs = bs.get(ss);
      return void 0 !== qs && function(ss) {
        return !Ys._howls.some((Ms => Ms._src === ss || "string" === typeof Ms._src && ss.indexOf(Ms._src) >= 0))
      }(ss) && (bs.delete(ss), gs -= qs), Ms
    }
  },
  39296: (ss, Ms, qs) => {
    async function Ps(ss) {
      const Ms = await fetch(ss, {
        priority: "low"
      });
      if (!Ms.ok) throw new Error(`Fetching ${ss} failed: HTTP ${Ms.status}`);
      const qs = Ms.body.getReader();
      for (; !(await qs.read()).done;);
    }
    qs.d(Ms, {
      c: () => Ps
    })
  },
  6575: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Howl: () => as.Howl,
      Howler: () => as.Howler,
      howlerOutput: () => vs,
      musicOutput: () => Zs,
      readyAudioContext: () => Us,
      whenAudioOutput: () => is
    });
    var Ps, as = qs(6577),
      Ys = qs(5257),
      bs = qs(6018);
    const gs = as.Howler,
      vs = gs;

    function Fs() {
      var ss, Ms;
      if (gs.ctx || !gs.usingWebAudio || "undefined" === typeof AudioContext || !(0, bs.g)()) return;
      const qs = navigator.audioSession;
      let Ps;
      "auto" === (null === qs || void 0 === qs ? void 0 : qs.type) && (qs.type = "ambient");
      try {
        Ps = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const as = Ps.createGain();
      as.gain.setValueAtTime(gs._muted ? 0 : null !== (ss = gs._volume) && void 0 !== ss ? ss : 1, Ps.currentTime), as.connect(Ps.destination), gs.ctx = Ps, gs.masterGain = as, null === (Ms = gs._setup) || void 0 === Ms || Ms.call(gs)
    }
    gs._mobileUnloaded = !0;
    const zs = gs.volume.bind(as.Howler);
    gs.volume = function() {
      return Fs(), zs(...arguments)
    };
    const Xs = gs.mute.bind(as.Howler);
    gs.mute = ss => (Fs(), Xs(ss));
    const ds = as.Howl.prototype,
      os = ds.init;
    ds.init = function(ss) {
      return Fs(), os.call(this, ss)
    };
    let Bs = [];
    const Os = gs._setup;

    function is(ss) {
      gs.ctx && gs.masterGain ? ss() : Bs.push(ss)
    }

    function Ds() {
      for (; gs._html5AudioPool.length < gs.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, gs._releaseHtml5Audio(ss)
      }
      for (const Ms of gs._howls)
        if (!Ms._webAudio)
          for (const qs of Ms._getSoundIds()) {
            var ss;
            const Ps = null === (ss = Ms._soundById(qs)) || void 0 === ss ? void 0 : ss._node;
            Ps && !Ps._unlocked && (Ps._unlocked = !0, Ps.load())
          }
    }
    gs._setup = function() {
      if (null === Os || void 0 === Os || Os.call(this), gs.ctx && gs.masterGain && Bs.length > 0) {
        const Ms = Bs;
        Bs = [];
        for (const qs of Ms) try {
          qs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, bs.g)() && (gs._unlockAudio = () => {
      const ss = gs.ctx;
      if (gs._audioUnlocked || !ss) return;
      gs.autoUnlock = !1;
      const Ms = ss.createBuffer(1, 1, 22050);
      gs._scratchBuffer = Ms;
      const qs = new AbortController;
      let Ps = "afterPaint";
      const as = () => {
          var Ps;
          if (gs._audioUnlocked) return;
          null === (Ps = gs._autoResume) || void 0 === Ps || Ps.call(gs);
          const as = ss.createBufferSource();
          as.buffer = Ms, as.connect(ss.destination), as.start(0), ss.resume().catch((() => {})), as.onended = () => {
            as.disconnect(0), gs._audioUnlocked = !0, qs.abort();
            for (const ss of gs._howls) ss._emit("unlock")
          }
        },
        vs = () => {
          Ds(), as()
        },
        Fs = Ms => {
          if (Ds(), "inTap" === Ps) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), as()
          } else "afterPaint" === Ps && (Ps = "queued", (0, Ys.d)(Ms.timeStamp, (() => {
            Ps = "inTap", as()
          })))
        };
      for (const Ys of ["touchstart", "touchend"]) document.addEventListener(Ys, vs, {
        capture: !0,
        signal: qs.signal
      });
      for (const Ys of bs.b) document.addEventListener(Ys, Fs, {
        capture: !0,
        signal: qs.signal
      })
    });
    let ts = 0;
    const Gs = null === (Ps = gs._autoSuspend) || void 0 === Ps ? void 0 : Ps.bind(as.Howler);

    function Zs() {
      Us();
      const {
        ctx: ss,
        masterGain: Ms
      } = gs;
      return ss && Ms ? {
        ctx: ss,
        destination: Ms,
        holdAwake: ss => {
          var Ms, qs;
          (ts += ss ? 1 : -1, ss) ? null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs): null === (qs = gs._autoSuspend) || void 0 === qs || qs.call(gs)
        },
        sleep: () => {
          var Ms;
          if (ts > 0 || "suspending" === gs.state || "running" !== ss.state) return;
          gs._suspendTimer && (clearTimeout(gs._suspendTimer), gs._suspendTimer = null), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs);
          const qs = gs._suspendTimer;
          if (null === qs || void 0 === qs) return;
          clearTimeout(qs), gs._suspendTimer = null, gs.state = "suspending";
          const Ps = () => {
            var ss, Ms;
            (gs.state = "suspended", gs._resumeAfterSuspend) && (delete gs._resumeAfterSuspend, null === (ss = gs._autoResume) || void 0 === ss || ss.call(gs), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs))
          };
          ss.suspend().then(Ps, Ps)
        },
        wake: () => {
          var Ms;
          "running" !== ss.state && (null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs), ss.resume().catch((() => {})))
        }
      } : null
    }

    function Us() {
      var ss;
      (gs.volume(), gs.ctx && gs.autoUnlock) && (null === (ss = gs._unlockAudio) || void 0 === ss || ss.call(gs))
    }
    Gs && (gs._autoSuspend = () => ts > 0 ? as.Howler : Gs())
  },
  39287: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      let {
        afterJoin: qs,
        joining: Ps,
        idle: as,
        fetchFile: Ys,
        PM: bs = () => !1
      } = Ms;
      const gs = Ms => {
        Ms >= ss.length || bs() || qs((() => {
          as((() => {
            bs() || (Ps() ? gs(Ms) : Ys(ss[Ms]).catch((() => {})).finally((() => {
              gs(Ms + 1)
            })))
          }))
        }))
      };
      gs(0)
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  39278: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    const Ps = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39311: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      f: () => gs,
      g: () => bs
    });
    const Ps = 4;
    let as = null;

    function Ys(ss) {
      return as = ss, () => {
        as === ss && (as = null)
      }
    }

    function bs() {
      return null !== as
    }

    function gs(ss, Ms, qs, Ys) {
      const bs = function(ss, Ms) {
        return "randomCannon" === ss || "randomFirecracker" === ss ? "explosion" : ss.startsWith("gun") ? /_shot_|^headshot/.test(Ms) ? "combat" : null : ss.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Ms) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Ms) ? "container" : null
      }(ss, Ms);
      if (null === bs || !as) return;
      qs * qs + Ys * Ys >= Ps && as(bs, Math.PI / 2 - Math.atan2(Ys, qs))
    }
  },
  39292: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      g: () => Xs
    });
    var Ps = qs(25),
      as = qs(39251),
      Ys = qs(1256),
      bs = qs(39296),
      gs = qs(6575),
      vs = qs(933),
      Fs = qs(39287);
    const zs = {
        afterJoin: ss => {
          (0, Ys.b)(Ps.d.get("gameState"), ss)
        },
        joining: () => (0, Ys.f)(Ps.d.get("gameState")),
        idle: vs.c
      },
      Xs = function(ss) {
        const Ms = new Set,
          qs = new Set,
          Ps = Ms => Ms.flatMap((Ms => {
            const qs = (Ps = (0, as.r)(Ms).src, Ys = ss.canPlay, Ps.find((ss => {
              var Ms;
              const qs = null === (Ms = /\.([^.]+)$/.exec(ss.split("?", 1)[0])) || void 0 === Ms ? void 0 : Ms[1];
              return void 0 !== qs && Ys(qs.toLowerCase())
            })));
            var Ps, Ys;
            return void 0 === qs ? [] : [qs]
          }));
        return Ys => {
          var bs;
          const gs = (0, as.i)(Ys),
            vs = [];
          Ms.has(gs) || (Ms.add(gs), vs.push(...Ps((0, as.m)(gs).filter((ss => ss !== Ys)))));
          const [zs, Xs] = null !== (bs = [...as.d].find((ss => {
            let [, Ms] = ss;
            return Ms.includes(gs)
          }))) && void 0 !== bs ? bs : [void 0, []];
          if (void 0 !== zs && !qs.has(zs)) {
            qs.add(zs);
            for (const ss of Xs) Ms.has(ss) || (Ms.add(ss), vs.push(...Ps((0, as.m)(ss))))
          }
          vs.length > 0 && (0, Fs.b)(vs, ss)
        }
      }({
        ...zs,
        fetchFile: bs.c,
        canPlay: ss => !!gs.Howler.codecs(ss)
      })
  },
  39320: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      g: () => zs
    });
    var Ps = qs(6575),
      as = qs(933);
    const Ys = {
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
      bs = 2.2,
      gs = new Map,
      vs = new WeakMap;

    function Fs(ss, Ms, qs) {
      var as;
      const Ys = ss,
        bs = Ys._webAudio ? null === (as = Ys._soundById(Ms)) || void 0 === as ? void 0 : as._node : void 0,
        {
          ctx: gs,
          masterGain: Fs
        } = Ps.howlerOutput;
      if (!bs || !gs || !Fs) return;
      const zs = vs.get(bs);
      if ((null === zs || void 0 === zs ? void 0 : zs.id) === Ms && zs.muffle === qs) return;
      if (zs && Xs(bs, zs), null === qs) return;
      const os = ds(gs, Fs, qs);
      bs.disconnect(Fs), bs.connect(os);
      const Bs = () => {
        const ss = vs.get(bs);
        (null === ss || void 0 === ss ? void 0 : ss.id) === Ms && Xs(bs, ss)
      };
      vs.set(bs, {
        howl: Ys,
        id: Ms,
        muffle: qs,
        restore: Bs,
        input: os,
        masterGain: Fs
      }), Ys.once("stop", Bs, Ms), Ys.loop(Ms) || Ys.once("end", Bs, Ms)
    }

    function zs(ss) {
      (0, Ps.whenAudioOutput)((() => {
        (0, as.c)((() => {
          const {
            ctx: Ms,
            masterGain: qs
          } = Ps.howlerOutput;
          Ms && qs && ds(Ms, qs, ss)
        }))
      }))
    }

    function Xs(ss, Ms) {
      let {
        howl: qs,
        id: Ps,
        restore: as,
        input: Ys,
        masterGain: bs
      } = Ms;
      qs.off("stop", as, Ps), qs.off("end", as, Ps), vs.delete(ss), ss.disconnect(Ys), ss.connect(bs)
    }

    function ds(ss, Ms, qs) {
      const Ps = gs.get(qs);
      if ((null === Ps || void 0 === Ps ? void 0 : Ps.context) === ss) return Ps;
      const {
        hz: as,
        dry: vs,
        wet: Fs
      } = Ys[qs], zs = ss.createBiquadFilter();
      zs.type = "lowpass", zs.frequency.value = as;
      const Xs = ss.createGain();
      if (Xs.gain.value = vs, zs.connect(Xs).connect(Ms), Fs > 0) {
        const qs = ss.createConvolver();
        qs.buffer = function(ss) {
          const Ms = Math.round(bs * ss.sampleRate),
            qs = ss.createBuffer(2, Ms, ss.sampleRate);
          for (let Ps = 0; Ps < 2; Ps++) {
            const ss = qs.getChannelData(Ps);
            for (let qs = 0; qs < Ms; qs++) ss[qs] = (2 * Math.random() - 1) * (1 - qs / Ms) ** 3
          }
          return qs
        }(ss);
        const Ps = ss.createGain();
        Ps.gain.value = Fs, zs.connect(qs).connect(Ps).connect(Ms)
      }
      return gs.set(qs, zs), zs
    }
  },
  39273: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      f: () => as,
      g: () => Ps
    });

    function Ps(ss) {
      return ss.replace(/[_\-\s]*\d+$/, "") || ss
    }

    function as(ss, Ms, qs) {
      return qs <= 0 ? 0 : ss * qs / Math.max(Ms, qs)
    }

    function Ys(ss, Ms) {
      const qs = ss.getDurationMs();
      return qs > 0 ? ss.loudness * Math.max(0, 1 - (Ms - ss.startMs) / qs) : 0
    }
    class bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ss, this.maxPerGroup = Ms, this.voices = []
      }
      admit(ss) {
        if (this.voices = this.voices.filter((ss => ss.isAlive())), null !== ss.group) {
          const Ms = this.voices.filter((Ms => Ms.group === ss.group));
          if (Ms.length >= this.maxPerGroup && !this.dropLeastWorth(Ms, ss)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ss)) && (this.voices.push(ss), !0)
      }
      dropLeastWorth(ss, Ms) {
        let qs = null,
          Ps = 1 / 0;
        for (const as of ss) {
          if (!as.canStop()) continue;
          const ss = Ys(as, Ms.startMs);
          ss < Ps && (qs = as, Ps = ss)
        }
        return !(!qs || Ms.loudness < Ps) && (this.voices.splice(this.voices.indexOf(qs), 1), qs.stop(), !0)
      }
    }
  },
  39303: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ds,
      e: () => is
    });
    var Ps = qs(4321),
      as = qs(6575);
    const Ys = 1600,
      bs = 1,
      gs = .08,
      vs = .1,
      Fs = 30;
    let zs = null,
      Xs = !1,
      ds = !1,
      os = null,
      Bs = !1;

    function Os(ss) {
      return Math.min(2e4, ss.sampleRate / 2)
    }

    function is(ss) {
      if (Bs = ss, ss === ds) return;
      const {
        ctx: Ms,
        masterGain: qs
      } = as.howlerOutput;
      if (!Ms || !qs) return ds = !1, void((0, Ps.r)("audio") && (0, Ps.k)("audio", `water: no audio output yet, not muffled (${ss?"under":"out"})`));
      ds = ss, null !== os && (clearTimeout(os), os = null), zs && zs.context === Ms && Xs || (zs = Ms.createBiquadFilter(), zs.type = "lowpass", zs.Q.value = bs, Xs = !1);
      const is = zs.frequency,
        Ds = Ms.currentTime;
      if (is.cancelScheduledValues(Ds), ss) return Xs ? is.setValueAtTime(is.value, Ds) : (is.setValueAtTime(Os(Ms), Ds), zs.connect(Ms.destination), qs.connect(zs), Gs(qs, Ms.destination), Xs = !0, (0, Ps.r)("audio") && (0, Ps.k)("audio", `water: low-pass in the graph (context ${Ms.state}, ${Ms.sampleRate} Hz)`)), void is.exponentialRampToValueAtTime(Ys, Ds + gs);
      is.setValueAtTime(is.value, Ds), is.exponentialRampToValueAtTime(Os(Ms), Ds + vs), os = setTimeout(ts, 1e3 * vs + Fs)
    }

    function Ds() {
      Bs = !1, ds = !1, null !== os && (clearTimeout(os), os = null), ts()
    }

    function ts() {
      if (os = null, !Xs || !zs) return;
      Xs = !1;
      const {
        masterGain: ss
      } = as.howlerOutput, Ms = zs.context;
      ss && ss.context === Ms && (ss.connect(Ms.destination), Gs(ss, zs)), zs.disconnect(), (0, Ps.r)("audio") && (0, Ps.k)("audio", "water: low-pass out of the graph")
    }

    function Gs(ss, Ms) {
      try {
        ss.disconnect(Ms)
      } catch {}
    }(0, as.whenAudioOutput)((function() {
      Bs && is(!0)
    }))
  },
  39336: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      h: () => bs,
      l: () => Ps
    });
    class Ps {
      constructor(ss) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setMultiplierType(ss, Ms) {
        var qs;
        this.multipliers[ss] = Ms, null === (qs = this._onUpdate) || void 0 === qs || qs.call(this)
      }
      removeMultiplier(ss) {
        var Ms;
        delete this.multipliers[ss], null === (Ms = this._onUpdate) || void 0 === Ms || Ms.call(this)
      }
      getMultiplierType(ss) {
        return this.multipliers[ss]
      }
      getTotalMultipliedVal() {
        let ss = 1;
        for (const Ms in this.multipliers) ss *= this.multipliers[Ms];
        return ss
      }
    }
    class as {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setBooleanType(ss, Ms) {
        const qs = this._getTotalBooleanVal();
        this.booleans[ss] = !!Ms;
        const Ps = this.getTotalBooleanVal();
        var as;
        Ps !== qs && (null === (as = this._onUpdate) || void 0 === as || as.call(this, Ps, this.booleans));
        return Ps
      }
      removeBoolean(ss) {
        const Ms = this._getTotalBooleanVal();
        delete this.booleans[ss];
        const qs = this._getTotalBooleanVal();
        var Ps;
        null !== qs && qs !== Ms && (null === (Ps = this._onUpdate) || void 0 === Ps || Ps.call(this, qs, this.booleans));
        return null !== qs && void 0 !== qs && qs
      }
      getBooleanType(ss) {
        return this.booleans[ss]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ss;
        null === (ss = this._onUpdate) || void 0 === ss || ss.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Ys extends as {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          Ms = !0;
        for (const qs in this.booleans) ss = !0, Ms &&= this.booleans[qs];
        return ss ? Ms : null
      }
    }
    class bs extends as {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          Ms = !1;
        for (const qs in this.booleans) ss = !0, Ms ||= this.booleans[qs];
        return ss ? Ms : null
      }
    }
  },
  39329: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      h: () => Ps,
      i: () => as
    });
    const Ps = 15,
      as = 3,
      Ys = 30
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);