export const id = 122;
export const ids = [120, 121, 122];
export const modules = {
  39499: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      countDecodesAs: () => Ns,
      decodedAudio: () => Ks
    });
    var fs = xs(4710),
      Bs = xs(6668);
    const Gs = Bs.Howler,
      Ys = new Map;
    let Xs = 0;
    const rs = {
        song: 0,
        sound: 0
      },
      Es = new WeakMap,
      qs = new WeakSet;

    function Ns(ss, ds) {
      return Es.set(ss, ds), ss
    }

    function Ks() {
      return {
        bytes: Xs,
        songsDecoded: rs.song,
        soundsDecoded: rs.sound
      }
    }

    function ws(ss) {
      if (qs.has(ss)) return;
      qs.add(ss);
      const ds = 1 === ss.decodeAudioData.length,
        xs = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, fs, Bs) => {
        const qs = ss => {
          const ds = Gs._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === fs || void 0 === fs || fs(ss)
          } finally {
            const xs = ds.find((ss => "loaded" === ss._state));
            void 0 !== xs && "string" === typeof xs._src && function(ss, ds, xs) {
              var fs;
              Xs += xs - (null !== (fs = Ys.get(ds)) && void 0 !== fs ? fs : 0), Ys.set(ds, xs);
              const Bs = Es.get(ss);
              void 0 !== Bs && rs[Bs]++
            }(xs, xs._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!ds) return xs(ss, qs, Bs);
        const Ns = xs(ss).then(qs);
        return Ns.catch((ss => {
          null === Bs || void 0 === Bs || Bs(ss)
        })), Ns
      }
    }(0, fs.f)(Ks);
    const Ls = Bs.Howl.prototype,
      Vs = Ls.init;
    Ls.init = function(ss) {
      return Bs.Howler.volume(), Gs.ctx && ws(Gs.ctx), Vs.call(this, ss)
    };
    const Fs = Ls.unload;
    Ls.unload = function() {
      const ss = this._src,
        ds = Fs.call(this);
      if ("string" !== typeof ss) return ds;
      const xs = Ys.get(ss);
      return void 0 !== xs && function(ss) {
        return !Gs._howls.some((ds => ds._src === ss || "string" === typeof ds._src && ss.indexOf(ds._src) >= 0))
      }(ss) && (Ys.delete(ss), Xs -= xs), ds
    }
  },
  39527: (ss, ds, xs) => {
    async function fs(ss) {
      const ds = await fetch(ss, {
        priority: "low"
      });
      if (!ds.ok) throw new Error(`Fetching ${ss} failed: HTTP ${ds.status}`);
      const xs = ds.body.getReader();
      for (; !(await xs.read()).done;);
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  6668: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Howl: () => Bs.Howl,
      Howler: () => Bs.Howler,
      howlerOutput: () => rs,
      musicOutput: () => us,
      readyAudioContext: () => gs,
      whenAudioOutput: () => Fs
    });
    var fs, Bs = xs(6674),
      Gs = xs(5313),
      Ys = xs(6094);
    const Xs = Bs.Howler,
      rs = Xs;

    function Es() {
      var ss, ds;
      if (Xs.ctx || !Xs.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ys.h)()) return;
      const xs = navigator.audioSession;
      let fs;
      "auto" === (null === xs || void 0 === xs ? void 0 : xs.type) && (xs.type = "ambient");
      try {
        fs = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Bs = fs.createGain();
      Bs.gain.setValueAtTime(Xs._muted ? 0 : null !== (ss = Xs._volume) && void 0 !== ss ? ss : 1, fs.currentTime), Bs.connect(fs.destination), Xs.ctx = fs, Xs.masterGain = Bs, null === (ds = Xs._setup) || void 0 === ds || ds.call(Xs)
    }
    Xs._mobileUnloaded = !0;
    const qs = Xs.volume.bind(Bs.Howler);
    Xs.volume = function() {
      return Es(), qs(...arguments)
    };
    const Ns = Xs.mute.bind(Bs.Howler);
    Xs.mute = ss => (Es(), Ns(ss));
    const Ks = Bs.Howl.prototype,
      ws = Ks.init;
    Ks.init = function(ss) {
      return Es(), ws.call(this, ss)
    };
    let Ls = [];
    const Vs = Xs._setup;

    function Fs(ss) {
      Xs.ctx && Xs.masterGain ? ss() : Ls.push(ss)
    }

    function is() {
      for (; Xs._html5AudioPool.length < Xs.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Xs._releaseHtml5Audio(ss)
      }
      for (const ds of Xs._howls)
        if (!ds._webAudio)
          for (const xs of ds._getSoundIds()) {
            var ss;
            const fs = null === (ss = ds._soundById(xs)) || void 0 === ss ? void 0 : ss._node;
            fs && !fs._unlocked && (fs._unlocked = !0, fs.load())
          }
    }
    Xs._setup = function() {
      if (null === Vs || void 0 === Vs || Vs.call(this), Xs.ctx && Xs.masterGain && Ls.length > 0) {
        const ds = Ls;
        Ls = [];
        for (const xs of ds) try {
          xs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Ys.h)() && (Xs._unlockAudio = () => {
      const ss = Xs.ctx;
      if (Xs._audioUnlocked || !ss) return;
      Xs.autoUnlock = !1;
      const ds = ss.createBuffer(1, 1, 22050);
      Xs._scratchBuffer = ds;
      const xs = new AbortController;
      let fs = "afterPaint";
      const Bs = () => {
          var fs;
          if (Xs._audioUnlocked) return;
          null === (fs = Xs._autoResume) || void 0 === fs || fs.call(Xs);
          const Bs = ss.createBufferSource();
          Bs.buffer = ds, Bs.connect(ss.destination), Bs.start(0), ss.resume().catch((() => {})), Bs.onended = () => {
            Bs.disconnect(0), Xs._audioUnlocked = !0, xs.abort();
            for (const ss of Xs._howls) ss._emit("unlock")
          }
        },
        rs = () => {
          is(), Bs()
        },
        Es = ds => {
          if (is(), "inTap" === fs) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Bs()
          } else "afterPaint" === fs && (fs = "queued", (0, Gs.c)(ds.timeStamp, (() => {
            fs = "inTap", Bs()
          })))
        };
      for (const Gs of ["touchstart", "touchend"]) document.addEventListener(Gs, rs, {
        capture: !0,
        signal: xs.signal
      });
      for (const Gs of Ys.e) document.addEventListener(Gs, Es, {
        capture: !0,
        signal: xs.signal
      })
    });
    let Os = 0;
    const ps = null === (fs = Xs._autoSuspend) || void 0 === fs ? void 0 : fs.bind(Bs.Howler);

    function us() {
      gs();
      const {
        ctx: ss,
        masterGain: ds
      } = Xs;
      return ss && ds ? {
        ctx: ss,
        destination: ds,
        holdAwake: ss => {
          var ds, xs;
          (Os += ss ? 1 : -1, ss) ? null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs): null === (xs = Xs._autoSuspend) || void 0 === xs || xs.call(Xs)
        },
        sleep: () => {
          var ds;
          if (Os > 0 || "suspending" === Xs.state || "running" !== ss.state) return;
          Xs._suspendTimer && (clearTimeout(Xs._suspendTimer), Xs._suspendTimer = null), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs);
          const xs = Xs._suspendTimer;
          if (null === xs || void 0 === xs) return;
          clearTimeout(xs), Xs._suspendTimer = null, Xs.state = "suspending";
          const fs = () => {
            var ss, ds;
            (Xs.state = "suspended", Xs._resumeAfterSuspend) && (delete Xs._resumeAfterSuspend, null === (ss = Xs._autoResume) || void 0 === ss || ss.call(Xs), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs))
          };
          ss.suspend().then(fs, fs)
        },
        wake: () => {
          var ds;
          "running" !== ss.state && (null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs), ss.resume().catch((() => {})))
        }
      } : null
    }

    function gs() {
      var ss;
      (Xs.volume(), Xs.ctx && Xs.autoUnlock) && (null === (ss = Xs._unlockAudio) || void 0 === ss || ss.call(Xs))
    }
    ps && (Xs._autoSuspend = () => Os > 0 ? Bs.Howler : ps())
  },
  39517: (ss, ds, xs) => {
    function fs(ss, ds) {
      let {
        afterJoin: xs,
        joining: fs,
        idle: Bs,
        fetchFile: Gs,
        Wj: Ys = () => !1
      } = ds;
      const Xs = ds => {
        ds >= ss.length || Ys() || xs((() => {
          Bs((() => {
            Ys() || (fs() ? Xs(ds) : Gs(ss[ds]).catch((() => {})).finally((() => {
              Xs(ds + 1)
            })))
          }))
        }))
      };
      Xs(0)
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  39512: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39538: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      e: () => Xs,
      f: () => Ys
    });
    const fs = 4;
    let Bs = null;

    function Gs(ss) {
      return Bs = ss, () => {
        Bs === ss && (Bs = null)
      }
    }

    function Ys() {
      return null !== Bs
    }

    function Xs(ss, ds, xs, Gs) {
      const Ys = function(ss, ds) {
        return "randomCannon" === ss || "randomFirecracker" === ss ? "explosion" : ss.startsWith("gun") ? /_shot_|^headshot/.test(ds) ? "combat" : null : ss.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(ds) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(ds) ? "container" : null
      }(ss, ds);
      if (null === Ys || !Bs) return;
      xs * xs + Gs * Gs >= fs && Bs(Ys, Math.PI / 2 - Math.atan2(Gs, xs))
    }
  },
  39523: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      e: () => Ns
    });
    var fs = xs(16),
      Bs = xs(39488),
      Gs = xs(1236),
      Ys = xs(39527),
      Xs = xs(6668),
      rs = xs(883),
      Es = xs(39517);
    const qs = {
        afterJoin: ss => {
          (0, Gs.c)(fs.c.get("gameState"), ss)
        },
        joining: () => (0, Gs.f)(fs.c.get("gameState")),
        idle: rs.d
      },
      Ns = function(ss) {
        const ds = new Set,
          xs = new Set,
          fs = ds => ds.flatMap((ds => {
            const xs = (fs = (0, Bs.w)(ds).src, Gs = ss.canPlay, fs.find((ss => {
              var ds;
              const xs = null === (ds = /\.([^.]+)$/.exec(ss.split("?", 1)[0])) || void 0 === ds ? void 0 : ds[1];
              return void 0 !== xs && Gs(xs.toLowerCase())
            })));
            var fs, Gs;
            return void 0 === xs ? [] : [xs]
          }));
        return Gs => {
          var Ys;
          const Xs = (0, Bs.l)(Gs),
            rs = [];
          ds.has(Xs) || (ds.add(Xs), rs.push(...fs((0, Bs.o)(Xs).filter((ss => ss !== Gs)))));
          const [qs, Ns] = null !== (Ys = [...Bs.c].find((ss => {
            let [, ds] = ss;
            return ds.includes(Xs)
          }))) && void 0 !== Ys ? Ys : [void 0, []];
          if (void 0 !== qs && !xs.has(qs)) {
            xs.add(qs);
            for (const ss of Ns) ds.has(ss) || (ds.add(ss), rs.push(...fs((0, Bs.o)(ss))))
          }
          rs.length > 0 && (0, Es.c)(rs, ss)
        }
      }({
        ...qs,
        fetchFile: Ys.c,
        canPlay: ss => !!Xs.Howler.codecs(ss)
      })
  },
  39540: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es,
      c: () => qs
    });
    var fs = xs(6668),
      Bs = xs(883);
    const Gs = {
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
      Ys = 2.2,
      Xs = new Map,
      rs = new WeakMap;

    function Es(ss, ds, xs) {
      var Bs;
      const Gs = ss,
        Ys = Gs._webAudio ? null === (Bs = Gs._soundById(ds)) || void 0 === Bs ? void 0 : Bs._node : void 0,
        {
          ctx: Xs,
          masterGain: Es
        } = fs.howlerOutput;
      if (!Ys || !Xs || !Es) return;
      const qs = rs.get(Ys);
      if ((null === qs || void 0 === qs ? void 0 : qs.id) === ds && qs.muffle === xs) return;
      if (qs && Ns(Ys, qs), null === xs) return;
      const ws = Ks(Xs, Es, xs);
      Ys.disconnect(Es), Ys.connect(ws);
      const Ls = () => {
        const ss = rs.get(Ys);
        (null === ss || void 0 === ss ? void 0 : ss.id) === ds && Ns(Ys, ss)
      };
      rs.set(Ys, {
        howl: Gs,
        id: ds,
        muffle: xs,
        restore: Ls,
        input: ws,
        masterGain: Es
      }), Gs.once("stop", Ls, ds), Gs.loop(ds) || Gs.once("end", Ls, ds)
    }

    function qs(ss) {
      (0, fs.whenAudioOutput)((() => {
        (0, Bs.d)((() => {
          const {
            ctx: ds,
            masterGain: xs
          } = fs.howlerOutput;
          ds && xs && Ks(ds, xs, ss)
        }))
      }))
    }

    function Ns(ss, ds) {
      let {
        howl: xs,
        id: fs,
        restore: Bs,
        input: Gs,
        masterGain: Ys
      } = ds;
      xs.off("stop", Bs, fs), xs.off("end", Bs, fs), rs.delete(ss), ss.disconnect(Gs), ss.connect(Ys)
    }

    function Ks(ss, ds, xs) {
      const fs = Xs.get(xs);
      if ((null === fs || void 0 === fs ? void 0 : fs.context) === ss) return fs;
      const {
        hz: Bs,
        dry: rs,
        wet: Es
      } = Gs[xs], qs = ss.createBiquadFilter();
      qs.type = "lowpass", qs.frequency.value = Bs;
      const Ns = ss.createGain();
      if (Ns.gain.value = rs, qs.connect(Ns).connect(ds), Es > 0) {
        const xs = ss.createConvolver();
        xs.buffer = function(ss) {
          const ds = Math.round(Ys * ss.sampleRate),
            xs = ss.createBuffer(2, ds, ss.sampleRate);
          for (let fs = 0; fs < 2; fs++) {
            const ss = xs.getChannelData(fs);
            for (let xs = 0; xs < ds; xs++) ss[xs] = (2 * Math.random() - 1) * (1 - xs / ds) ** 3
          }
          return xs
        }(ss);
        const fs = ss.createGain();
        fs.gain.value = Es, qs.connect(xs).connect(fs).connect(ds)
      }
      return Xs.set(xs, qs), qs
    }
  },
  39508: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      e: () => Bs,
      f: () => fs
    });

    function fs(ss) {
      return ss.replace(/[_\-\s]*\d+$/, "") || ss
    }

    function Bs(ss, ds, xs) {
      return xs <= 0 ? 0 : ss * xs / Math.max(ds, xs)
    }

    function Gs(ss, ds) {
      const xs = ss.getDurationMs();
      return xs > 0 ? ss.loudness * Math.max(0, 1 - (ds - ss.startMs) / xs) : 0
    }
    class Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ss, this.maxPerGroup = ds, this.voices = []
      }
      admit(ss) {
        if (this.voices = this.voices.filter((ss => ss.isAlive())), null !== ss.group) {
          const ds = this.voices.filter((ds => ds.group === ss.group));
          if (ds.length >= this.maxPerGroup && !this.dropLeastWorth(ds, ss)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ss)) && (this.voices.push(ss), !0)
      }
      dropLeastWorth(ss, ds) {
        let xs = null,
          fs = 1 / 0;
        for (const Bs of ss) {
          if (!Bs.canStop()) continue;
          const ss = Gs(Bs, ds.startMs);
          ss < fs && (xs = Bs, fs = ss)
        }
        return !(!xs || ds.loudness < fs) && (this.voices.splice(this.voices.indexOf(xs), 1), xs.stop(), !0)
      }
    }
  },
  39531: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => is,
      e: () => Fs
    });
    var fs = xs(4348),
      Bs = xs(6668);
    const Gs = 1600,
      Ys = 1,
      Xs = .08,
      rs = .1,
      Es = 30;
    let qs = null,
      Ns = !1,
      Ks = !1,
      ws = null,
      Ls = !1;

    function Vs(ss) {
      return Math.min(2e4, ss.sampleRate / 2)
    }

    function Fs(ss) {
      if (Ls = ss, ss === Ks) return;
      const {
        ctx: ds,
        masterGain: xs
      } = Bs.howlerOutput;
      if (!ds || !xs) return Ks = !1, void((0, fs.p)("audio") && (0, fs.k)("audio", `water: no audio output yet, not muffled (${ss?"under":"out"})`));
      Ks = ss, null !== ws && (clearTimeout(ws), ws = null), qs && qs.context === ds && Ns || (qs = ds.createBiquadFilter(), qs.type = "lowpass", qs.Q.value = Ys, Ns = !1);
      const Fs = qs.frequency,
        is = ds.currentTime;
      if (Fs.cancelScheduledValues(is), ss) return Ns ? Fs.setValueAtTime(Fs.value, is) : (Fs.setValueAtTime(Vs(ds), is), qs.connect(ds.destination), xs.connect(qs), ps(xs, ds.destination), Ns = !0, (0, fs.p)("audio") && (0, fs.k)("audio", `water: low-pass in the graph (context ${ds.state}, ${ds.sampleRate} Hz)`)), void Fs.exponentialRampToValueAtTime(Gs, is + Xs);
      Fs.setValueAtTime(Fs.value, is), Fs.exponentialRampToValueAtTime(Vs(ds), is + rs), ws = setTimeout(Os, 1e3 * rs + Es)
    }

    function is() {
      Ls = !1, Ks = !1, null !== ws && (clearTimeout(ws), ws = null), Os()
    }

    function Os() {
      if (ws = null, !Ns || !qs) return;
      Ns = !1;
      const {
        masterGain: ss
      } = Bs.howlerOutput, ds = qs.context;
      ss && ss.context === ds && (ss.connect(ds.destination), ps(ss, qs)), qs.disconnect(), (0, fs.p)("audio") && (0, fs.k)("audio", "water: low-pass out of the graph")
    }

    function ps(ss, ds) {
      try {
        ss.disconnect(ds)
      } catch {}
    }(0, Bs.whenAudioOutput)((function() {
      Ls && Fs(!0)
    }))
  },
  39551: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Ys,
      k: () => fs
    });
    class fs {
      constructor(ss) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setMultiplierType(ss, ds) {
        var xs;
        this.multipliers[ss] = ds, null === (xs = this._onUpdate) || void 0 === xs || xs.call(this)
      }
      removeMultiplier(ss) {
        var ds;
        delete this.multipliers[ss], null === (ds = this._onUpdate) || void 0 === ds || ds.call(this)
      }
      getMultiplierType(ss) {
        return this.multipliers[ss]
      }
      getTotalMultipliedVal() {
        let ss = 1;
        for (const ds in this.multipliers) ss *= this.multipliers[ds];
        return ss
      }
    }
    class Bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setBooleanType(ss, ds) {
        const xs = this._getTotalBooleanVal();
        this.booleans[ss] = !!ds;
        const fs = this.getTotalBooleanVal();
        var Bs;
        fs !== xs && (null === (Bs = this._onUpdate) || void 0 === Bs || Bs.call(this, fs, this.booleans));
        return fs
      }
      removeBoolean(ss) {
        const ds = this._getTotalBooleanVal();
        delete this.booleans[ss];
        const xs = this._getTotalBooleanVal();
        var fs;
        null !== xs && xs !== ds && (null === (fs = this._onUpdate) || void 0 === fs || fs.call(this, xs, this.booleans));
        return null !== xs && void 0 !== xs && xs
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
    class Gs extends Bs {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          ds = !0;
        for (const xs in this.booleans) ss = !0, ds &&= this.booleans[xs];
        return ss ? ds : null
      }
    }
    class Ys extends Bs {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          ds = !1;
        for (const xs in this.booleans) ss = !0, ds ||= this.booleans[xs];
        return ss ? ds : null
      }
    }
  },
  39542: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      f: () => fs,
      g: () => Bs
    });
    const fs = 15,
      Bs = 3,
      Gs = 30
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);