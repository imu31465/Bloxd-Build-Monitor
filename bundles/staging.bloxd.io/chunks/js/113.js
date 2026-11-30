export const id = 113;
export const ids = [111, 112, 113];
export const modules = {
  38450: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      countDecodesAs: () => Hs,
      decodedAudio: () => as
    });
    var Ts = fs(4252),
      ws = fs(5988);
    const Ds = ws.Howler,
      Ks = new Map;
    let ls = 0;
    const Fs = {
        song: 0,
        sound: 0
      },
      vs = new WeakMap,
      Us = new WeakSet;

    function Hs(ss, Qs) {
      return vs.set(ss, Qs), ss
    }

    function as() {
      return {
        bytes: ls,
        songsDecoded: Fs.song,
        soundsDecoded: Fs.sound
      }
    }

    function Bs(ss) {
      if (Us.has(ss)) return;
      Us.add(ss);
      const Qs = 1 === ss.decodeAudioData.length,
        fs = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, Ts, ws) => {
        const Us = ss => {
          const Qs = Ds._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === Ts || void 0 === Ts || Ts(ss)
          } finally {
            const fs = Qs.find((ss => "loaded" === ss._state));
            void 0 !== fs && "string" === typeof fs._src && function(ss, Qs, fs) {
              var Ts;
              ls += fs - (null !== (Ts = Ks.get(Qs)) && void 0 !== Ts ? Ts : 0), Ks.set(Qs, fs);
              const ws = vs.get(ss);
              void 0 !== ws && Fs[ws]++
            }(fs, fs._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!Qs) return fs(ss, Us, ws);
        const Hs = fs(ss).then(Us);
        return Hs.catch((ss => {
          null === ws || void 0 === ws || ws(ss)
        })), Hs
      }
    }(0, Ts.e)(as);
    const Os = ws.Howl.prototype,
      As = Os.init;
    Os.init = function(ss) {
      return ws.Howler.volume(), Ds.ctx && Bs(Ds.ctx), As.call(this, ss)
    };
    const Ms = Os.unload;
    Os.unload = function() {
      const ss = this._src,
        Qs = Ms.call(this);
      if ("string" !== typeof ss) return Qs;
      const fs = Ks.get(ss);
      return void 0 !== fs && function(ss) {
        return !Ds._howls.some((Qs => Qs._src === ss || "string" === typeof Qs._src && ss.indexOf(Qs._src) >= 0))
      }(ss) && (Ks.delete(ss), ls -= fs), Qs
    }
  },
  38478: (ss, Qs, fs) => {
    async function Ts(ss) {
      const Qs = await fetch(ss, {
        priority: "low"
      });
      if (!Qs.ok) throw new Error(`Fetching ${ss} failed: HTTP ${Qs.status}`);
      const fs = Qs.body.getReader();
      for (; !(await fs.read()).done;);
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  5988: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Howl: () => ws.Howl,
      Howler: () => ws.Howler,
      musicOutput: () => Ms,
      readyAudioContext: () => ys
    });
    var Ts, ws = fs(5996),
      Ds = fs(4924),
      Ks = fs(5735);
    const ls = ws.Howler;

    function Fs() {
      var ss, Qs;
      if (ls.ctx || !ls.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ks.i)()) return;
      const fs = navigator.audioSession;
      let Ts;
      "auto" === (null === fs || void 0 === fs ? void 0 : fs.type) && (fs.type = "ambient");
      try {
        Ts = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ws = Ts.createGain();
      ws.gain.setValueAtTime(ls._muted ? 0 : null !== (ss = ls._volume) && void 0 !== ss ? ss : 1, Ts.currentTime), ws.connect(Ts.destination), ls.ctx = Ts, ls.masterGain = ws, null === (Qs = ls._setup) || void 0 === Qs || Qs.call(ls)
    }
    ls._mobileUnloaded = !0;
    const vs = ls.volume.bind(ws.Howler);
    ls.volume = function() {
      return Fs(), vs(...arguments)
    };
    const Us = ls.mute.bind(ws.Howler);
    ls.mute = ss => (Fs(), Us(ss));
    const Hs = ws.Howl.prototype,
      as = Hs.init;

    function Bs() {
      for (; ls._html5AudioPool.length < ls.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, ls._releaseHtml5Audio(ss)
      }
      for (const Qs of ls._howls)
        if (!Qs._webAudio)
          for (const fs of Qs._getSoundIds()) {
            var ss;
            const Ts = null === (ss = Qs._soundById(fs)) || void 0 === ss ? void 0 : ss._node;
            Ts && !Ts._unlocked && (Ts._unlocked = !0, Ts.load())
          }
    }
    Hs.init = function(ss) {
      return Fs(), as.call(this, ss)
    }, (0, Ks.i)() && (ls._unlockAudio = () => {
      const ss = ls.ctx;
      if (ls._audioUnlocked || !ss) return;
      ls.autoUnlock = !1;
      const Qs = ss.createBuffer(1, 1, 22050);
      ls._scratchBuffer = Qs;
      const fs = new AbortController;
      let Ts = "afterPaint";
      const ws = () => {
          var Ts;
          if (ls._audioUnlocked) return;
          null === (Ts = ls._autoResume) || void 0 === Ts || Ts.call(ls);
          const ws = ss.createBufferSource();
          ws.buffer = Qs, ws.connect(ss.destination), ws.start(0), ss.resume().catch((() => {})), ws.onended = () => {
            ws.disconnect(0), ls._audioUnlocked = !0, fs.abort();
            for (const ss of ls._howls) ss._emit("unlock")
          }
        },
        Fs = () => {
          Bs(), ws()
        },
        vs = Qs => {
          if (Bs(), "inTap" === Ts) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ws()
          } else "afterPaint" === Ts && (Ts = "queued", (0, Ds.e)(Qs.timeStamp, (() => {
            Ts = "inTap", ws()
          })))
        };
      for (const Ds of ["touchstart", "touchend"]) document.addEventListener(Ds, Fs, {
        capture: !0,
        signal: fs.signal
      });
      for (const Ds of Ks.e) document.addEventListener(Ds, vs, {
        capture: !0,
        signal: fs.signal
      })
    });
    let Os = 0;
    const As = null === (Ts = ls._autoSuspend) || void 0 === Ts ? void 0 : Ts.bind(ws.Howler);

    function Ms() {
      ys();
      const {
        ctx: ss,
        masterGain: Qs
      } = ls;
      return ss && Qs ? {
        ctx: ss,
        destination: Qs,
        holdAwake: ss => {
          var Qs, fs;
          (Os += ss ? 1 : -1, ss) ? null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls): null === (fs = ls._autoSuspend) || void 0 === fs || fs.call(ls)
        },
        wake: () => {
          var Qs;
          "running" !== ss.state && (null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls), ss.resume().catch((() => {})))
        }
      } : null
    }

    function ys() {
      var ss;
      (ls.volume(), ls.ctx && ls.autoUnlock) && (null === (ss = ls._unlockAudio) || void 0 === ss || ss.call(ls))
    }
    As && (ls._autoSuspend = () => Os > 0 ? ws.Howler : As())
  },
  38470: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      let {
        afterJoin: fs,
        joining: Ts,
        idle: ws,
        fetchFile: Ds,
        wQ: Ks = () => !1
      } = Qs;
      const ls = Qs => {
        Qs >= ss.length || Ks() || fs((() => {
          ws((() => {
            Ks() || (Ts() ? ls(Qs) : Ds(ss[Qs]).catch((() => {})).finally((() => {
              ls(Qs + 1)
            })))
          }))
        }))
      };
      ls(0)
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  38461: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    const Ts = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38487: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ls,
      k: () => Ks
    });
    const Ts = 4;
    let ws = null;

    function Ds(ss) {
      return ws = ss, () => {
        ws === ss && (ws = null)
      }
    }

    function Ks() {
      return null !== ws
    }

    function ls(ss, Qs, fs, Ds) {
      const Ks = function(ss, Qs) {
        return "randomCannon" === ss || "randomFirecracker" === ss ? "explosion" : ss.startsWith("gun") ? /_shot_|^headshot/.test(Qs) ? "combat" : null : ss.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Qs) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Qs) ? "container" : null
      }(ss, Qs);
      if (null === Ks || !ws) return;
      fs * fs + Ds * Ds >= Ts && ws(Ks, Math.PI / 2 - Math.atan2(Ds, fs))
    }
  },
  38472: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us,
      g: () => Hs
    });
    var Ts = fs(20),
      ws = fs(38435),
      Ds = fs(849),
      Ks = fs(38478),
      ls = fs(5988),
      Fs = fs(245),
      vs = fs(38470);
    const Us = {
        afterJoin: ss => {
          (0, Ds.d)(Ts.d.get("gameState"), ss)
        },
        joining: () => (0, Ds.g)(Ts.d.get("gameState")),
        idle: Fs.c
      },
      Hs = function(ss) {
        const Qs = new Set,
          fs = new Set,
          Ts = Qs => Qs.flatMap((Qs => {
            const fs = (Ts = (0, ws.x)(Qs).src, Ds = ss.canPlay, Ts.find((ss => {
              var Qs;
              const fs = null === (Qs = /\.([^.]+)$/.exec(ss.split("?", 1)[0])) || void 0 === Qs ? void 0 : Qs[1];
              return void 0 !== fs && Ds(fs.toLowerCase())
            })));
            var Ts, Ds;
            return void 0 === fs ? [] : [fs]
          }));
        return Ds => {
          var Ks;
          const ls = (0, ws.k)(Ds),
            Fs = [];
          Qs.has(ls) || (Qs.add(ls), Fs.push(...Ts((0, ws.m)(ls).filter((ss => ss !== Ds)))));
          const [Us, Hs] = null !== (Ks = [...ws.e].find((ss => {
            let [, Qs] = ss;
            return Qs.includes(ls)
          }))) && void 0 !== Ks ? Ks : [void 0, []];
          if (void 0 !== Us && !fs.has(Us)) {
            fs.add(Us);
            for (const ss of Hs) Qs.has(ss) || (Qs.add(ss), Fs.push(...Ts((0, ws.m)(ss))))
          }
          Fs.length > 0 && (0, vs.d)(Fs, ss)
        }
      }({
        ...Us,
        fetchFile: Ks.d,
        canPlay: ss => !!ls.Howler.codecs(ss)
      })
  },
  38458: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => ws,
      f: () => Ts
    });

    function Ts(ss) {
      return ss.replace(/[_\-\s]*\d+$/, "") || ss
    }

    function ws(ss, Qs, fs) {
      return fs <= 0 ? 0 : ss * fs / Math.max(Qs, fs)
    }

    function Ds(ss, Qs) {
      const fs = ss.getDurationMs();
      return fs > 0 ? ss.loudness * Math.max(0, 1 - (Qs - ss.startMs) / fs) : 0
    }
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ss, this.maxPerGroup = Qs, this.voices = []
      }
      admit(ss) {
        if (this.voices = this.voices.filter((ss => ss.isAlive())), null !== ss.group) {
          const Qs = this.voices.filter((Qs => Qs.group === ss.group));
          if (Qs.length >= this.maxPerGroup && !this.dropLeastWorth(Qs, ss)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ss)) && (this.voices.push(ss), !0)
      }
      dropLeastWorth(ss, Qs) {
        let fs = null,
          Ts = 1 / 0;
        for (const ws of ss) {
          if (!ws.canStop()) continue;
          const ss = Ds(ws, Qs.startMs);
          ss < Ts && (fs = ws, Ts = ss)
        }
        return !(!fs || Qs.loudness < Ts) && (this.voices.splice(this.voices.indexOf(fs), 1), fs.stop(), !0)
      }
    }
  },
  38480: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ms,
      e: () => As
    });
    var Ts = fs(4071),
      ws = fs(5988);
    const Ds = 1600,
      Ks = 1,
      ls = .08,
      Fs = .1,
      vs = 30;
    let Us = null,
      Hs = !1,
      as = !1,
      Bs = null;

    function Os(ss) {
      return Math.min(2e4, ss.sampleRate / 2)
    }

    function As(ss) {
      if (ss === as) return;
      const {
        ctx: Qs,
        masterGain: fs
      } = ws.Howler;
      if (!Qs || !fs) return as = !1, void((0, Ts.o)("audio") && (0, Ts.j)("audio", `water: no audio output, not muffled (${ss?"under":"out"})`));
      as = ss, null !== Bs && (clearTimeout(Bs), Bs = null), Us && Us.context === Qs && Hs || (Us = Qs.createBiquadFilter(), Us.type = "lowpass", Us.Q.value = Ks, Hs = !1);
      const As = Us.frequency,
        Ms = Qs.currentTime;
      if (As.cancelScheduledValues(Ms), ss) return Hs ? As.setValueAtTime(As.value, Ms) : (As.setValueAtTime(Os(Qs), Ms), Us.connect(Qs.destination), fs.connect(Us), es(fs, Qs.destination), Hs = !0, (0, Ts.o)("audio") && (0, Ts.j)("audio", `water: low-pass in the graph (context ${Qs.state}, ${Qs.sampleRate} Hz)`)), void As.exponentialRampToValueAtTime(Ds, Ms + ls);
      As.setValueAtTime(As.value, Ms), As.exponentialRampToValueAtTime(Os(Qs), Ms + Fs), Bs = setTimeout(ys, 1e3 * Fs + vs)
    }

    function Ms() {
      as = !1, null !== Bs && (clearTimeout(Bs), Bs = null), ys()
    }

    function ys() {
      if (Bs = null, !Hs || !Us) return;
      Hs = !1;
      const {
        masterGain: ss
      } = ws.Howler, Qs = Us.context;
      ss && ss.context === Qs && (ss.connect(Qs.destination), es(ss, Us)), Us.disconnect(), (0, Ts.o)("audio") && (0, Ts.j)("audio", "water: low-pass out of the graph")
    }

    function es(ss, Qs) {
      try {
        ss.disconnect(Qs)
      } catch {}
    }
  },
  38494: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      f: () => Ks,
      j: () => Ts
    });
    class Ts {
      constructor(ss) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setMultiplierType(ss, Qs) {
        var fs;
        this.multipliers[ss] = Qs, null === (fs = this._onUpdate) || void 0 === fs || fs.call(this)
      }
      removeMultiplier(ss) {
        var Qs;
        delete this.multipliers[ss], null === (Qs = this._onUpdate) || void 0 === Qs || Qs.call(this)
      }
      getMultiplierType(ss) {
        return this.multipliers[ss]
      }
      getTotalMultipliedVal() {
        let ss = 1;
        for (const Qs in this.multipliers) ss *= this.multipliers[Qs];
        return ss
      }
    }
    class ws {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setBooleanType(ss, Qs) {
        const fs = this._getTotalBooleanVal();
        this.booleans[ss] = !!Qs;
        const Ts = this.getTotalBooleanVal();
        var ws;
        Ts !== fs && (null === (ws = this._onUpdate) || void 0 === ws || ws.call(this, Ts, this.booleans));
        return Ts
      }
      removeBoolean(ss) {
        const Qs = this._getTotalBooleanVal();
        delete this.booleans[ss];
        const fs = this._getTotalBooleanVal();
        var Ts;
        null !== fs && fs !== Qs && (null === (Ts = this._onUpdate) || void 0 === Ts || Ts.call(this, fs, this.booleans));
        return null !== fs && void 0 !== fs && fs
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
    class Ds extends ws {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          Qs = !0;
        for (const fs in this.booleans) ss = !0, Qs &&= this.booleans[fs];
        return ss ? Qs : null
      }
    }
    class Ks extends ws {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          Qs = !1;
        for (const fs in this.booleans) ss = !0, Qs ||= this.booleans[fs];
        return ss ? Qs : null
      }
    }
  },
  38489: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      d: () => Ts,
      e: () => ws
    });
    const Ts = 15,
      ws = 3,
      Ds = 30
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);