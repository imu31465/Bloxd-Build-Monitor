export const id = 125;
export const ids = [123, 124, 125];
export const modules = {
  40187: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      countDecodesAs: () => Us,
      decodedAudio: () => Ps
    });
    var us = Gs(5374),
      ns = Gs(7143);
    const cs = ns.Howler,
      Es = new Map;
    let Ks = 0;
    const bs = {
        song: 0,
        sound: 0
      },
      os = new WeakMap,
      Zs = new WeakSet;

    function Us(ss, ws) {
      return os.set(ss, ws), ss
    }

    function Ps() {
      return {
        bytes: Ks,
        songsDecoded: bs.song,
        soundsDecoded: bs.sound
      }
    }

    function xs(ss) {
      if (Zs.has(ss)) return;
      Zs.add(ss);
      const ws = 1 === ss.decodeAudioData.length,
        Gs = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, us, ns) => {
        const Zs = ss => {
          const ws = cs._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === us || void 0 === us || us(ss)
          } finally {
            const Gs = ws.find((ss => "loaded" === ss._state));
            void 0 !== Gs && "string" === typeof Gs._src && function(ss, ws, Gs) {
              var us;
              Ks += Gs - (null !== (us = Es.get(ws)) && void 0 !== us ? us : 0), Es.set(ws, Gs);
              const ns = os.get(ss);
              void 0 !== ns && bs[ns]++
            }(Gs, Gs._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!ws) return Gs(ss, Zs, ns);
        const Us = Gs(ss).then(Zs);
        return Us.catch((ss => {
          null === ns || void 0 === ns || ns(ss)
        })), Us
      }
    }(0, us.h)(Ps);
    const qs = ns.Howl.prototype,
      ks = qs.init;
    qs.init = function(ss) {
      return ns.Howler.volume(), cs.ctx && xs(cs.ctx), ks.call(this, ss)
    };
    const Qs = qs.unload;
    qs.unload = function() {
      const ss = this._src,
        ws = Qs.call(this);
      if ("string" !== typeof ss) return ws;
      const Gs = Es.get(ss);
      return void 0 !== Gs && function(ss) {
        return !cs._howls.some((ws => ws._src === ss || "string" === typeof ws._src && ss.indexOf(ws._src) >= 0))
      }(ss) && (Es.delete(ss), Ks -= Gs), ws
    }
  },
  40228: (ss, ws, Gs) => {
    async function us(ss) {
      const ws = await fetch(ss, {
        priority: "low"
      });
      if (!ws.ok) throw new Error(`Fetching ${ss} failed: HTTP ${ws.status}`);
      const Gs = ws.body.getReader();
      for (; !(await Gs.read()).done;);
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  7143: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Howl: () => ns.Howl,
      Howler: () => ns.Howler,
      howlerOutput: () => bs,
      howlerResumed: () => Ds,
      musicOutput: () => ms,
      readyAudioContext: () => Fs,
      resumeHowler: () => rs,
      whenAudioOutput: () => Qs
    });
    var us, ns = Gs(7147),
      cs = Gs(5767),
      Es = Gs(6523);
    const Ks = ns.Howler,
      bs = Ks;

    function os() {
      var ss, ws;
      if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
      const Gs = navigator.audioSession;
      let us;
      "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
      try {
        us = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ns = us.createGain();
      ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
    }
    Ks._mobileUnloaded = !0;
    const Zs = Ks.volume.bind(ns.Howler);
    Ks.volume = function() {
      return os(), Zs(...arguments)
    };
    const Us = Ks.mute.bind(ns.Howler);
    Ks.mute = ss => (os(), Us(ss));
    const Ps = ns.Howl.prototype,
      xs = Ps.init;
    Ps.init = function(ss) {
      return os(), xs.call(this, ss)
    };
    let qs = [];
    const ks = Ks._setup;

    function Qs(ss) {
      Ks.ctx && Ks.masterGain ? ss() : qs.push(ss)
    }

    function Ms() {
      for (; Ks._html5AudioPool.length < Ks.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Ks._releaseHtml5Audio(ss)
      }
      for (const ws of Ks._howls)
        if (!ws._webAudio)
          for (const Gs of ws._getSoundIds()) {
            var ss;
            const us = null === (ss = ws._soundById(Gs)) || void 0 === ss ? void 0 : ss._node;
            us && !us._unlocked && (us._unlocked = !0, us.load())
          }
    }
    Ks._setup = function() {
      if (null === ks || void 0 === ks || ks.call(this), Ks.ctx && Ks.masterGain && qs.length > 0) {
        const ws = qs;
        qs = [];
        for (const Gs of ws) try {
          Gs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Es.l)() && (Ks._unlockAudio = () => {
      const ss = Ks.ctx;
      if (Ks._audioUnlocked || !ss) return;
      Ks.autoUnlock = !1;
      const ws = ss.createBuffer(1, 1, 22050);
      Ks._scratchBuffer = ws;
      const Gs = new AbortController;
      let us = "afterPaint";
      const ns = () => {
          var us;
          if (Ks._audioUnlocked) return;
          null === (us = Ks._autoResume) || void 0 === us || us.call(Ks);
          const ns = ss.createBufferSource();
          ns.buffer = ws, ns.connect(ss.destination), ns.start(0), ss.resume().catch((() => {})), ns.onended = () => {
            ns.disconnect(0), Ks._audioUnlocked = !0, Gs.abort();
            for (const ss of Ks._howls) ss._emit("unlock")
          }
        },
        bs = () => {
          Ms(), ns()
        },
        os = ws => {
          if (Ms(), "inTap" === us) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ns()
          } else "afterPaint" === us && (us = "queued", (0, cs.b)(ws.timeStamp, (() => {
            us = "inTap", ns()
          })))
        };
      for (const cs of ["touchstart", "touchend"]) document.addEventListener(cs, bs, {
        capture: !0,
        signal: Gs.signal
      });
      for (const cs of Es.d) document.addEventListener(cs, os, {
        capture: !0,
        signal: Gs.signal
      })
    });
    let ls = 0;
    const Cs = null === (us = Ks._autoSuspend) || void 0 === us ? void 0 : us.bind(ns.Howler);

    function ms() {
      Fs();
      const {
        ctx: ss,
        masterGain: ws
      } = Ks;
      return ss && ws ? {
        ctx: ss,
        destination: ws,
        holdAwake: ss => {
          var ws, Gs;
          (ls += ss ? 1 : -1, ss) ? null === (ws = Ks._autoResume) || void 0 === ws || ws.call(Ks): null === (Gs = Ks._autoSuspend) || void 0 === Gs || Gs.call(Ks)
        },
        sleep: () => {
          var ws;
          if (ls > 0 || "suspending" === Ks.state || "running" !== ss.state) return;
          gs(), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks);
          const Gs = Ks._suspendTimer;
          if (null === Gs || void 0 === Gs) return;
          clearTimeout(Gs), Ks._suspendTimer = null, Ks.state = "suspending";
          const us = () => {
            var ss, ws;
            (Ks.state = "suspended", Ks._resumeAfterSuspend) && (delete Ks._resumeAfterSuspend, null === (ss = Ks._autoResume) || void 0 === ss || ss.call(Ks), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks))
          };
          ss.suspend().then(us, us)
        },
        wake: rs
      } : null
    }

    function gs() {
      Ks._suspendTimer && (clearTimeout(Ks._suspendTimer), Ks._suspendTimer = null)
    }

    function rs() {
      const ss = Ks.ctx;
      if (ss && "running" !== ss.state) {
        if ("suspending" === Ks.state) return Ks._resumeAfterSuspend = !0, void ss.resume().catch((() => {}));
        gs(), ss.resume().then(ys, (() => {}))
      }
    }

    function Ds() {
      "suspending" !== Ks.state ? ys() : Ks._resumeAfterSuspend = !0
    }

    function ys() {
      var ss;
      Ks.state = "running";
      for (const ws of Ks._howls) ws._emit("resume");
      null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
    }

    function Fs() {
      var ss;
      (Ks.volume(), Ks.ctx && Ks.autoUnlock) && (null === (ss = Ks._unlockAudio) || void 0 === ss || ss.call(Ks))
    }
    Cs && (Ks._autoSuspend = () => ls > 0 ? ns.Howler : Cs())
  },
  40213: (ss, ws, Gs) => {
    function us(ss, ws) {
      let {
        afterJoin: Gs,
        joining: us,
        idle: ns,
        fetchFile: cs,
        Kc: Es = () => !1
      } = ws;
      const Ks = ws => {
        ws >= ss.length || Es() || Gs((() => {
          ns((() => {
            Es() || (us() ? Ks(ws) : cs(ss[ws]).catch((() => {})).finally((() => {
              Ks(ws + 1)
            })))
          }))
        }))
      };
      Ks(0)
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  40206: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    const us = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40238: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => Ks,
      f: () => Es
    });
    const us = 4;
    let ns = null;

    function cs(ss) {
      return ns = ss, () => {
        ns === ss && (ns = null)
      }
    }

    function Es() {
      return null !== ns
    }

    function Ks(ss, ws, Gs, cs) {
      const Es = function(ss, ws) {
        return "randomCannon" === ss || "randomFirecracker" === ss ? "explosion" : ss.startsWith("gun") ? /_shot_|^headshot/.test(ws) ? "combat" : null : ss.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(ws) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(ws) ? "container" : null
      }(ss, ws);
      if (null === Es || !ns) return;
      Gs * Gs + cs * cs >= us && ns(Es, Math.PI / 2 - Math.atan2(cs, Gs))
    }
  },
  40221: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      e: () => Us
    });
    var us = Gs(22),
      ns = Gs(40179),
      cs = Gs(1223),
      Es = Gs(40228),
      Ks = Gs(7143),
      bs = Gs(868),
      os = Gs(40213);
    const Zs = {
        afterJoin: ss => {
          (0, cs.c)(us.e.get("gameState"), ss)
        },
        joining: () => (0, cs.f)(us.e.get("gameState")),
        idle: bs.e
      },
      Us = function(ss) {
        const ws = new Set,
          Gs = new Set,
          us = ws => ws.flatMap((ws => {
            const Gs = (us = (0, ns.r)(ws).src, cs = ss.canPlay, us.find((ss => {
              var ws;
              const Gs = null === (ws = /\.([^.]+)$/.exec(ss.split("?", 1)[0])) || void 0 === ws ? void 0 : ws[1];
              return void 0 !== Gs && cs(Gs.toLowerCase())
            })));
            var us, cs;
            return void 0 === Gs ? [] : [Gs]
          }));
        return cs => {
          var Es;
          const Ks = (0, ns.j)(cs),
            bs = [];
          ws.has(Ks) || (ws.add(Ks), bs.push(...us((0, ns.k)(Ks).filter((ss => ss !== cs)))));
          const [Zs, Us] = null !== (Es = [...ns.e].find((ss => {
            let [, ws] = ss;
            return ws.includes(Ks)
          }))) && void 0 !== Es ? Es : [void 0, []];
          if (void 0 !== Zs && !Gs.has(Zs)) {
            Gs.add(Zs);
            for (const ss of Us) ws.has(ss) || (ws.add(ss), bs.push(...us((0, ns.k)(ss))))
          }
          bs.length > 0 && (0, os.e)(bs, ss)
        }
      }({
        ...Zs,
        fetchFile: Es.e,
        canPlay: ss => !!Ks.Howler.codecs(ss)
      })
  },
  40242: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os,
      d: () => Zs
    });
    var us = Gs(7143),
      ns = Gs(868);
    const cs = {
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
      Es = 2.2,
      Ks = new Map,
      bs = new WeakMap;

    function os(ss, ws, Gs) {
      var ns;
      const cs = ss,
        Es = cs._webAudio ? null === (ns = cs._soundById(ws)) || void 0 === ns ? void 0 : ns._node : void 0,
        {
          ctx: Ks,
          masterGain: os
        } = us.howlerOutput;
      if (!Es || !Ks || !os) return;
      const Zs = bs.get(Es);
      if ((null === Zs || void 0 === Zs ? void 0 : Zs.id) === ws && Zs.muffle === Gs) return;
      if (Zs && Us(Es, Zs), null === Gs) return;
      const xs = Ps(Ks, os, Gs);
      Es.disconnect(os), Es.connect(xs);
      const qs = () => {
        const ss = bs.get(Es);
        (null === ss || void 0 === ss ? void 0 : ss.id) === ws && Us(Es, ss)
      };
      bs.set(Es, {
        howl: cs,
        id: ws,
        muffle: Gs,
        restore: qs,
        input: xs,
        masterGain: os
      }), cs.once("stop", qs, ws), cs.loop(ws) || cs.once("end", qs, ws)
    }

    function Zs(ss) {
      (0, us.whenAudioOutput)((() => {
        (0, ns.e)((() => {
          const {
            ctx: ws,
            masterGain: Gs
          } = us.howlerOutput;
          ws && Gs && Ps(ws, Gs, ss)
        }))
      }))
    }

    function Us(ss, ws) {
      let {
        howl: Gs,
        id: us,
        restore: ns,
        input: cs,
        masterGain: Es
      } = ws;
      Gs.off("stop", ns, us), Gs.off("end", ns, us), bs.delete(ss), ss.disconnect(cs), ss.connect(Es)
    }

    function Ps(ss, ws, Gs) {
      const us = Ks.get(Gs);
      if ((null === us || void 0 === us ? void 0 : us.context) === ss) return us;
      const {
        hz: ns,
        dry: bs,
        wet: os
      } = cs[Gs], Zs = ss.createBiquadFilter();
      Zs.type = "lowpass", Zs.frequency.value = ns;
      const Us = ss.createGain();
      if (Us.gain.value = bs, Zs.connect(Us).connect(ws), os > 0) {
        const Gs = ss.createConvolver();
        Gs.buffer = function(ss) {
          const ws = Math.round(Es * ss.sampleRate),
            Gs = ss.createBuffer(2, ws, ss.sampleRate);
          for (let us = 0; us < 2; us++) {
            const ss = Gs.getChannelData(us);
            for (let Gs = 0; Gs < ws; Gs++) ss[Gs] = (2 * Math.random() - 1) * (1 - Gs / ws) ** 3
          }
          return Gs
        }(ss);
        const us = ss.createGain();
        us.gain.value = os, Zs.connect(Gs).connect(us).connect(ws)
      }
      return Ks.set(Gs, Zs), Zs
    }
  },
  40200: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      d: () => ns,
      h: () => us
    });

    function us(ss) {
      return ss.replace(/[_\-\s]*\d+$/, "") || ss
    }

    function ns(ss, ws, Gs) {
      return Gs <= 0 ? 0 : ss * Gs / Math.max(ws, Gs)
    }

    function cs(ss, ws) {
      const Gs = ss.getDurationMs();
      return Gs > 0 ? ss.loudness * Math.max(0, 1 - (ws - ss.startMs) / Gs) : 0
    }
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ss, this.maxPerGroup = ws, this.voices = []
      }
      admit(ss) {
        if (this.voices = this.voices.filter((ss => ss.isAlive())), null !== ss.group) {
          const ws = this.voices.filter((ws => ws.group === ss.group));
          if (ws.length >= this.maxPerGroup && !this.dropLeastWorth(ws, ss)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ss)) && (this.voices.push(ss), !0)
      }
      dropLeastWorth(ss, ws) {
        let Gs = null,
          us = 1 / 0;
        for (const ns of ss) {
          if (!ns.canStop()) continue;
          const ss = cs(ns, ws.startMs);
          ss < us && (Gs = ns, us = ss)
        }
        return !(!Gs || ws.loudness < us) && (this.voices.splice(this.voices.indexOf(Gs), 1), Gs.stop(), !0)
      }
    }
  },
  40235: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ms,
      g: () => Qs
    });
    var us = Gs(2745),
      ns = Gs(7143);
    const cs = 1600,
      Es = 1,
      Ks = .08,
      bs = .1,
      os = 30;
    let Zs = null,
      Us = !1,
      Ps = !1,
      xs = null,
      qs = !1;

    function ks(ss) {
      return Math.min(2e4, ss.sampleRate / 2)
    }

    function Qs(ss) {
      if (qs = ss, ss === Ps) return;
      const {
        ctx: ws,
        masterGain: Gs
      } = ns.howlerOutput;
      if (!ws || !Gs) return Ps = !1, void((0, us.p)("audio") && (0, us.l)("audio", `water: no audio output yet, not muffled (${ss?"under":"out"})`));
      Ps = ss, null !== xs && (clearTimeout(xs), xs = null), Zs && Zs.context === ws && Us || (Zs = ws.createBiquadFilter(), Zs.type = "lowpass", Zs.Q.value = Es, Us = !1);
      const Qs = Zs.frequency,
        Ms = ws.currentTime;
      if (Qs.cancelScheduledValues(Ms), ss) return Us ? Qs.setValueAtTime(Qs.value, Ms) : (Qs.setValueAtTime(ks(ws), Ms), Zs.connect(ws.destination), Gs.connect(Zs), Cs(Gs, ws.destination), Us = !0, (0, us.p)("audio") && (0, us.l)("audio", `water: low-pass in the graph (context ${ws.state}, ${ws.sampleRate} Hz)`)), void Qs.exponentialRampToValueAtTime(cs, Ms + Ks);
      Qs.setValueAtTime(Qs.value, Ms), Qs.exponentialRampToValueAtTime(ks(ws), Ms + bs), xs = setTimeout(ls, 1e3 * bs + os)
    }

    function Ms() {
      qs = !1, Ps = !1, null !== xs && (clearTimeout(xs), xs = null), ls()
    }

    function ls() {
      if (xs = null, !Us || !Zs) return;
      Us = !1;
      const {
        masterGain: ss
      } = ns.howlerOutput, ws = Zs.context;
      ss && ss.context === ws && (ss.connect(ws.destination), Cs(ss, Zs)), Zs.disconnect(), (0, us.p)("audio") && (0, us.l)("audio", "water: low-pass out of the graph")
    }

    function Cs(ss, ws) {
      try {
        ss.disconnect(ws)
      } catch {}
    }(0, ns.whenAudioOutput)((function() {
      qs && Qs(!0)
    }))
  },
  40251: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => Es,
      i: () => us
    });
    class us {
      constructor(ss) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setMultiplierType(ss, ws) {
        var Gs;
        this.multipliers[ss] = ws, null === (Gs = this._onUpdate) || void 0 === Gs || Gs.call(this)
      }
      removeMultiplier(ss) {
        var ws;
        delete this.multipliers[ss], null === (ws = this._onUpdate) || void 0 === ws || ws.call(this)
      }
      getMultiplierType(ss) {
        return this.multipliers[ss]
      }
      getTotalMultipliedVal() {
        let ss = 1;
        for (const ws in this.multipliers) ss *= this.multipliers[ws];
        return ss
      }
    }
    class ns {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ss
      }
      setBooleanType(ss, ws) {
        const Gs = this._getTotalBooleanVal();
        this.booleans[ss] = !!ws;
        const us = this.getTotalBooleanVal();
        var ns;
        us !== Gs && (null === (ns = this._onUpdate) || void 0 === ns || ns.call(this, us, this.booleans));
        return us
      }
      removeBoolean(ss) {
        const ws = this._getTotalBooleanVal();
        delete this.booleans[ss];
        const Gs = this._getTotalBooleanVal();
        var us;
        null !== Gs && Gs !== ws && (null === (us = this._onUpdate) || void 0 === us || us.call(this, Gs, this.booleans));
        return null !== Gs && void 0 !== Gs && Gs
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
    class cs extends ns {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          ws = !0;
        for (const Gs in this.booleans) ss = !0, ws &&= this.booleans[Gs];
        return ss ? ws : null
      }
    }
    class Es extends ns {
      getTotalBooleanVal() {
        const ss = this._getTotalBooleanVal();
        if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ss
      }
      _getTotalBooleanVal() {
        let ss = !1,
          ws = !1;
        for (const Gs in this.booleans) ss = !0, ws ||= this.booleans[Gs];
        return ss ? ws : null
      }
    }
  },
  40245: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => us,
      j: () => ns
    });
    const us = 15,
      ns = 3,
      cs = 30
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);