export const id = 122;
export const ids = [120, 121, 122];
export const modules = {
  39399: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      countDecodesAs: () => xs,
      decodedAudio: () => Ds
    });
    var ks = ts(4763),
      os = ts(6727);
    const Es = os.Howler,
      Ps = new Map;
    let Os = 0;
    const zs = {
        song: 0,
        sound: 0
      },
      hs = new WeakMap,
      ps = new WeakSet;

    function xs(ss, Cs) {
      return hs.set(ss, Cs), ss
    }

    function Ds() {
      return {
        bytes: Os,
        songsDecoded: zs.song,
        soundsDecoded: zs.sound
      }
    }

    function qs(ss) {
      if (ps.has(ss)) return;
      ps.add(ss);
      const Cs = 1 === ss.decodeAudioData.length,
        ts = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, ks, os) => {
        const ps = ss => {
          const Cs = Es._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === ks || void 0 === ks || ks(ss)
          } finally {
            const ts = Cs.find((ss => "loaded" === ss._state));
            void 0 !== ts && "string" === typeof ts._src && function(ss, Cs, ts) {
              var ks;
              Os += ts - (null !== (ks = Ps.get(Cs)) && void 0 !== ks ? ks : 0), Ps.set(Cs, ts);
              const os = hs.get(ss);
              void 0 !== os && zs[os]++
            }(ts, ts._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!Cs) return ts(ss, ps, os);
        const xs = ts(ss).then(ps);
        return xs.catch((ss => {
          null === os || void 0 === os || os(ss)
        })), xs
      }
    }(0, ks.h)(Ds);
    const fs = os.Howl.prototype,
      Hs = fs.init;
    fs.init = function(ss) {
      return os.Howler.volume(), Es.ctx && qs(Es.ctx), Hs.call(this, ss)
    };
    const Ts = fs.unload;
    fs.unload = function() {
      const ss = this._src,
        Cs = Ts.call(this);
      if ("string" !== typeof ss) return Cs;
      const ts = Ps.get(ss);
      return void 0 !== ts && function(ss) {
        return !Es._howls.some((Cs => Cs._src === ss || "string" === typeof Cs._src && ss.indexOf(Cs._src) >= 0))
      }(ss) && (Ps.delete(ss), Os -= ts), Cs
    }
  },
  39439: (ss, Cs, ts) => {
    async function ks(ss) {
      const Cs = await fetch(ss, {
        priority: "low"
      });
      if (!Cs.ok) throw new Error(`Fetching ${ss} failed: HTTP ${Cs.status}`);
      const ts = Cs.body.getReader();
      for (; !(await ts.read()).done;);
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  6727: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Howl: () => os.Howl,
      Howler: () => os.Howler,
      howlerOutput: () => zs,
      musicOutput: () => As,
      readyAudioContext: () => Ss,
      whenAudioOutput: () => Ts
    });
    var ks, os = ts(6731),
      Es = ts(5368),
      Ps = ts(6144);
    const Os = os.Howler,
      zs = Os;

    function hs() {
      var ss, Cs;
      if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
      const ts = navigator.audioSession;
      let ks;
      "auto" === (null === ts || void 0 === ts ? void 0 : ts.type) && (ts.type = "ambient");
      try {
        ks = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const os = ks.createGain();
      os.gain.setValueAtTime(Os._muted ? 0 : null !== (ss = Os._volume) && void 0 !== ss ? ss : 1, ks.currentTime), os.connect(ks.destination), Os.ctx = ks, Os.masterGain = os, null === (Cs = Os._setup) || void 0 === Cs || Cs.call(Os)
    }
    Os._mobileUnloaded = !0;
    const ps = Os.volume.bind(os.Howler);
    Os.volume = function() {
      return hs(), ps(...arguments)
    };
    const xs = Os.mute.bind(os.Howler);
    Os.mute = ss => (hs(), xs(ss));
    const Ds = os.Howl.prototype,
      qs = Ds.init;
    Ds.init = function(ss) {
      return hs(), qs.call(this, ss)
    };
    let fs = [];
    const Hs = Os._setup;

    function Ts(ss) {
      Os.ctx && Os.masterGain ? ss() : fs.push(ss)
    }

    function Ms() {
      for (; Os._html5AudioPool.length < Os.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Os._releaseHtml5Audio(ss)
      }
      for (const Cs of Os._howls)
        if (!Cs._webAudio)
          for (const ts of Cs._getSoundIds()) {
            var ss;
            const ks = null === (ss = Cs._soundById(ts)) || void 0 === ss ? void 0 : ss._node;
            ks && !ks._unlocked && (ks._unlocked = !0, ks.load())
          }
    }
    Os._setup = function() {
      if (null === Hs || void 0 === Hs || Hs.call(this), Os.ctx && Os.masterGain && fs.length > 0) {
        const Cs = fs;
        fs = [];
        for (const ts of Cs) try {
          ts()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Ps.k)() && (Os._unlockAudio = () => {
      const ss = Os.ctx;
      if (Os._audioUnlocked || !ss) return;
      Os.autoUnlock = !1;
      const Cs = ss.createBuffer(1, 1, 22050);
      Os._scratchBuffer = Cs;
      const ts = new AbortController;
      let ks = "afterPaint";
      const os = () => {
          var ks;
          if (Os._audioUnlocked) return;
          null === (ks = Os._autoResume) || void 0 === ks || ks.call(Os);
          const os = ss.createBufferSource();
          os.buffer = Cs, os.connect(ss.destination), os.start(0), ss.resume().catch((() => {})), os.onended = () => {
            os.disconnect(0), Os._audioUnlocked = !0, ts.abort();
            for (const ss of Os._howls) ss._emit("unlock")
          }
        },
        zs = () => {
          Ms(), os()
        },
        hs = Cs => {
          if (Ms(), "inTap" === ks) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), os()
          } else "afterPaint" === ks && (ks = "queued", (0, Es.b)(Cs.timeStamp, (() => {
            ks = "inTap", os()
          })))
        };
      for (const Es of ["touchstart", "touchend"]) document.addEventListener(Es, zs, {
        capture: !0,
        signal: ts.signal
      });
      for (const Es of Ps.c) document.addEventListener(Es, hs, {
        capture: !0,
        signal: ts.signal
      })
    });
    let ws = 0;
    const Xs = null === (ks = Os._autoSuspend) || void 0 === ks ? void 0 : ks.bind(os.Howler);

    function As() {
      Ss();
      const {
        ctx: ss,
        masterGain: Cs
      } = Os;
      return ss && Cs ? {
        ctx: ss,
        destination: Cs,
        holdAwake: ss => {
          var Cs, ts;
          (ws += ss ? 1 : -1, ss) ? null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os): null === (ts = Os._autoSuspend) || void 0 === ts || ts.call(Os)
        },
        sleep: () => {
          var Cs;
          if (ws > 0 || "suspending" === Os.state || "running" !== ss.state) return;
          Os._suspendTimer && (clearTimeout(Os._suspendTimer), Os._suspendTimer = null), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os);
          const ts = Os._suspendTimer;
          if (null === ts || void 0 === ts) return;
          clearTimeout(ts), Os._suspendTimer = null, Os.state = "suspending";
          const ks = () => {
            var ss, Cs;
            (Os.state = "suspended", Os._resumeAfterSuspend) && (delete Os._resumeAfterSuspend, null === (ss = Os._autoResume) || void 0 === ss || ss.call(Os), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os))
          };
          ss.suspend().then(ks, ks)
        },
        wake: () => {
          var Cs;
          "running" !== ss.state && (null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os), ss.resume().catch((() => {})))
        }
      } : null
    }

    function Ss() {
      var ss;
      (Os.volume(), Os.ctx && Os.autoUnlock) && (null === (ss = Os._unlockAudio) || void 0 === ss || ss.call(Os))
    }
    Xs && (Os._autoSuspend = () => ws > 0 ? os.Howler : Xs())
  },
  39427: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      let {
        afterJoin: ts,
        joining: ks,
        idle: os,
        fetchFile: Es,
        kC: Ps = () => !1
      } = Cs;
      const Os = Cs => {
        Cs >= ss.length || Ps() || ts((() => {
          os((() => {
            Ps() || (ks() ? Os(Cs) : Es(ss[Cs]).catch((() => {})).finally((() => {
              Os(Cs + 1)
            })))
          }))
        }))
      };
      Os(0)
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  39421: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    const ks = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39456: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => Os,
      h: () => Ps
    });
    const ks = 4;
    let os = null;

    function Es(ss) {
      return os = ss, () => {
        os === ss && (os = null)
      }
    }

    function Ps() {
      return null !== os
    }

    function Os(ss, Cs, ts, Es) {
      const Ps = function(ss, Cs) {
        return "randomCannon" === ss || "randomFirecracker" === ss ? "explosion" : ss.startsWith("gun") ? /_shot_|^headshot/.test(Cs) ? "combat" : null : ss.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Cs) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Cs) ? "container" : null
      }(ss, Cs);
      if (null === Ps || !os) return;
      ts * ts + Es * Es >= ks && os(Ps, Math.PI / 2 - Math.atan2(Es, ts))
    }
  },
  39432: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ps,
      d: () => xs
    });
    var ks = ts(12),
      os = ts(39381),
      Es = ts(1234),
      Ps = ts(39439),
      Os = ts(6727),
      zs = ts(857),
      hs = ts(39427);
    const ps = {
        afterJoin: ss => {
          (0, Es.c)(ks.c.get("gameState"), ss)
        },
        joining: () => (0, Es.e)(ks.c.get("gameState")),
        idle: zs.d
      },
      xs = function(ss) {
        const Cs = new Set,
          ts = new Set,
          ks = Cs => Cs.flatMap((Cs => {
            const ts = (ks = (0, os.q)(Cs).src, Es = ss.canPlay, ks.find((ss => {
              var Cs;
              const ts = null === (Cs = /\.([^.]+)$/.exec(ss.split("?", 1)[0])) || void 0 === Cs ? void 0 : Cs[1];
              return void 0 !== ts && Es(ts.toLowerCase())
            })));
            var ks, Es;
            return void 0 === ts ? [] : [ts]
          }));
        return Es => {
          var Ps;
          const Os = (0, os.i)(Es),
            zs = [];
          Cs.has(Os) || (Cs.add(Os), zs.push(...ks((0, os.l)(Os).filter((ss => ss !== Es)))));
          const [ps, xs] = null !== (Ps = [...os.e].find((ss => {
            let [, Cs] = ss;
            return Cs.includes(Os)
          }))) && void 0 !== Ps ? Ps : [void 0, []];
          if (void 0 !== ps && !ts.has(ps)) {
            ts.add(ps);
            for (const ss of xs) Cs.has(ss) || (Cs.add(ss), zs.push(...ks((0, os.l)(ss))))
          }
          zs.length > 0 && (0, hs.c)(zs, ss)
        }
      }({
        ...ps,
        fetchFile: Ps.c,
        canPlay: ss => !!Os.Howler.codecs(ss)
      })
  },
  39462: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs,
      d: () => ps
    });
    var ks = ts(6727),
      os = ts(857);
    const Es = {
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
      Ps = 2.2,
      Os = new Map,
      zs = new WeakMap;

    function hs(ss, Cs, ts) {
      var os;
      const Es = ss,
        Ps = Es._webAudio ? null === (os = Es._soundById(Cs)) || void 0 === os ? void 0 : os._node : void 0,
        {
          ctx: Os,
          masterGain: hs
        } = ks.howlerOutput;
      if (!Ps || !Os || !hs) return;
      const ps = zs.get(Ps);
      if ((null === ps || void 0 === ps ? void 0 : ps.id) === Cs && ps.muffle === ts) return;
      if (ps && xs(Ps, ps), null === ts) return;
      const qs = Ds(Os, hs, ts);
      Ps.disconnect(hs), Ps.connect(qs);
      const fs = () => {
        const ss = zs.get(Ps);
        (null === ss || void 0 === ss ? void 0 : ss.id) === Cs && xs(Ps, ss)
      };
      zs.set(Ps, {
        howl: Es,
        id: Cs,
        muffle: ts,
        restore: fs,
        input: qs,
        masterGain: hs
      }), Es.once("stop", fs, Cs), Es.loop(Cs) || Es.once("end", fs, Cs)
    }

    function ps(ss) {
      (0, ks.whenAudioOutput)((() => {
        (0, os.d)((() => {
          const {
            ctx: Cs,
            masterGain: ts
          } = ks.howlerOutput;
          Cs && ts && Ds(Cs, ts, ss)
        }))
      }))
    }

    function xs(ss, Cs) {
      let {
        howl: ts,
        id: ks,
        restore: os,
        input: Es,
        masterGain: Ps
      } = Cs;
      ts.off("stop", os, ks), ts.off("end", os, ks), zs.delete(ss), ss.disconnect(Es), ss.connect(Ps)
    }

    function Ds(ss, Cs, ts) {
      const ks = Os.get(ts);
      if ((null === ks || void 0 === ks ? void 0 : ks.context) === ss) return ks;
      const {
        hz: os,
        dry: zs,
        wet: hs
      } = Es[ts], ps = ss.createBiquadFilter();
      ps.type = "lowpass", ps.frequency.value = os;
      const xs = ss.createGain();
      if (xs.gain.value = zs, ps.connect(xs).connect(Cs), hs > 0) {
        const ts = ss.createConvolver();
        ts.buffer = function(ss) {
          const Cs = Math.round(Ps * ss.sampleRate),
            ts = ss.createBuffer(2, Cs, ss.sampleRate);
          for (let ks = 0; ks < 2; ks++) {
            const ss = ts.getChannelData(ks);
            for (let ts = 0; ts < Cs; ts++) ss[ts] = (2 * Math.random() - 1) * (1 - ts / Cs) ** 3
          }
          return ts
        }(ss);
        const ks = ss.createGain();
        ks.gain.value = hs, ps.connect(ts).connect(ks).connect(Cs)
      }
      return Os.set(ts, ps), ps
    }
  },
  39414: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      f: () => os,
      g: () => ks
    });

    function ks(ss) {
      return ss.replace(/[_\-\s]*\d+$/, "") || ss
    }

    function os(ss, Cs, ts) {
      return ts <= 0 ? 0 : ss * ts / Math.max(Cs, ts)
    }

    function Es(ss, Cs) {
      const ts = ss.getDurationMs();
      return ts > 0 ? ss.loudness * Math.max(0, 1 - (Cs - ss.startMs) / ts) : 0
    }
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ss, this.maxPerGroup = Cs, this.voices = []
      }
      admit(ss) {
        if (this.voices = this.voices.filter((ss => ss.isAlive())), null !== ss.group) {
          const Cs = this.voices.filter((Cs => Cs.group === ss.group));
          if (Cs.length >= this.maxPerGroup && !this.dropLeastWorth(Cs, ss)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ss)) && (this.voices.push(ss), !0)
      }
      dropLeastWorth(ss, Cs) {
        let ts = null,
          ks = 1 / 0;
        for (const os of ss) {
          if (!os.canStop()) continue;
          const ss = Es(os, Cs.startMs);
          ss < ks && (ts = os, ks = ss)
        }
        return !(!ts || Cs.loudness < ks) && (this.voices.splice(this.voices.indexOf(ts), 1), ts.stop(), !0)
      }
    }
  },
  39447: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ms,
      h: () => Ts
    });
    var ks = ts(4391),
      os = ts(6727);
    const Es = 1600,
      Ps = 1,
      Os = .08,
      zs = .1,
      hs = 30;
    let ps = null,
      xs = !1,
      Ds = !1,
      qs = null,
      fs = !1;

    function Hs(ss) {
      return Math.min(2e4, ss.sampleRate / 2)
    }

    function Ts(ss) {
      if (fs = ss, ss === Ds) return;
      const {
        ctx: Cs,
        masterGain: ts
      } = os.howlerOutput;
      if (!Cs || !ts) return Ds = !1, void((0, ks.p)("audio") && (0, ks.k)("audio", `water: no audio output yet, not muffled (${ss?"under":"out"})`));
      Ds = ss, null !== qs && (clearTimeout(qs), qs = null), ps && ps.context === Cs && xs || (ps = Cs.createBiquadFilter(), ps.type = "lowpass", ps.Q.value = Ps, xs = !1);
      const Ts = ps.frequency,
        Ms = Cs.currentTime;
      if (Ts.cancelScheduledValues(Ms), ss) return xs ? Ts.setValueAtTime(Ts.value, Ms) : (Ts.setValueAtTime(Hs(Cs), Ms), ps.connect(Cs.destination), ts.connect(ps), Xs(ts, Cs.destination), xs = !0, (0, ks.p)("audio") && (0, ks.k)("audio", `water: low-pass in the graph (context ${Cs.state}, ${Cs.sampleRate} Hz)`)), void Ts.exponentialRampToValueAtTime(Es, Ms + Os);
      Ts.setValueAtTime(Ts.value, Ms), Ts.exponentialRampToValueAtTime(Hs(Cs), Ms + zs), qs = setTimeout(ws, 1e3 * zs + hs)
    }

    function Ms() {
      fs = !1, Ds = !1, null !== qs && (clearTimeout(qs), qs = null), ws()
    }

    function ws() {
      if (qs = null, !xs || !ps) return;
      xs = !1;
      const {
        masterGain: ss
      } = os.howlerOutput, Cs = ps.context;
      ss && ss.context === Cs && (ss.connect(Cs.destination), Xs(ss, ps)), ps.disconnect(), (0, ks.p)("audio") && (0, ks.k)("audio", "water: low-pass out of the graph")
    }

    function Xs(ss, Cs) {
      try {
        ss.disconnect(Cs)
      } catch {}
    }(0, os.whenAudioOutput)((function() {
      fs && Ts(!0)
    }))
  },
  39471: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      f: () => Ps,
      h: () => ks
    });
    class ks {
      constructor(ss) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setMultiplierType(ss, Cs) {
        var ts;
        this.multipliers[ss] = Cs, null === (ts = this._onUpdate) || void 0 === ts || ts.call(this)
      }
      removeMultiplier(ss) {
        var Cs;
        delete this.multipliers[ss], null === (Cs = this._onUpdate) || void 0 === Cs || Cs.call(this)
      }
      getMultiplierType(ss) {
        return this.multipliers[ss]
      }
      getTotalMultipliedVal() {
        let ss = 1;
        for (const Cs in this.multipliers) ss *= this.multipliers[Cs];
        return ss
      }
    }
    class os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setBooleanType(ss, Cs) {
        const ts = this._getTotalBooleanVal();
        this.booleans[ss] = !!Cs;
        const ks = this.getTotalBooleanVal();
        var os;
        ks !== ts && (null === (os = this._onUpdate) || void 0 === os || os.call(this, ks, this.booleans));
        return ks
      }
      removeBoolean(ss) {
        const Cs = this._getTotalBooleanVal();
        delete this.booleans[ss];
        const ts = this._getTotalBooleanVal();
        var ks;
        null !== ts && ts !== Cs && (null === (ks = this._onUpdate) || void 0 === ks || ks.call(this, ts, this.booleans));
        return null !== ts && void 0 !== ts && ts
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
    class Es extends os {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          Cs = !0;
        for (const ts in this.booleans) ss = !0, Cs &&= this.booleans[ts];
        return ss ? Cs : null
      }
    }
    class Ps extends os {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          Cs = !1;
        for (const ts in this.booleans) ss = !0, Cs ||= this.booleans[ts];
        return ss ? Cs : null
      }
    }
  },
  39467: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => ks,
      j: () => os
    });
    const ks = 15,
      os = 3,
      Es = 30
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);