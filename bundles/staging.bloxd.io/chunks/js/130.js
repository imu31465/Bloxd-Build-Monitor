export const id = 130;
export const ids = [127, 129, 130];
export const modules = {
  37639: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      countDecodesAs: () => lp,
      decodedAudio: () => bp
    });
    var Zp = gp(5824),
      Tp = gp(7501);
    const zp = Tp.Howler,
      Op = new Map;
    let Dp = 0;
    const ap = {
        song: 0,
        sound: 0
      },
      Bp = new WeakMap,
      Ip = new WeakSet;

    function lp(pp, op) {
      return Bp.set(pp, op), pp
    }

    function bp() {
      return {
        bytes: Dp,
        songsDecoded: ap.song,
        soundsDecoded: ap.sound
      }
    }

    function jp(pp) {
      if (Ip.has(pp)) return;
      Ip.add(pp);
      const op = 1 === pp.decodeAudioData.length,
        gp = pp.decodeAudioData.bind(pp);
      pp.decodeAudioData = (pp, Zp, Tp) => {
        const Ip = pp => {
          const op = zp._howls.filter((pp => "loaded" !== pp._state));
          try {
            null === Zp || void 0 === Zp || Zp(pp)
          } finally {
            const gp = op.find((pp => "loaded" === pp._state));
            void 0 !== gp && "string" === typeof gp._src && function(pp, op, gp) {
              var Zp;
              Dp += gp - (null !== (Zp = Op.get(op)) && void 0 !== Zp ? Zp : 0), Op.set(op, gp);
              const Tp = Bp.get(pp);
              void 0 !== Tp && ap[Tp]++
            }(gp, gp._src, pp.length * pp.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return pp
        };
        if (!op) return gp(pp, Ip, Tp);
        const lp = gp(pp).then(Ip);
        return lp.catch((pp => {
          null === Tp || void 0 === Tp || Tp(pp)
        })), lp
      }
    }(0, Zp.d)(bp);
    const qp = Tp.Howl.prototype,
      Cp = qp.init;
    qp.init = function(pp) {
      return Tp.Howler.volume(), zp.ctx && jp(zp.ctx), Cp.call(this, pp)
    };
    const ip = qp.unload;
    qp.unload = function() {
      const pp = this._src,
        op = ip.call(this);
      if ("string" !== typeof pp) return op;
      const gp = Op.get(pp);
      return void 0 !== gp && function(pp) {
        return !zp._howls.some((op => op._src === pp || "string" === typeof op._src && pp.indexOf(op._src) >= 0))
      }(pp) && (Op.delete(pp), Dp -= gp), op
    }
  },
  37662: (pp, op, gp) => {
    async function Zp(pp) {
      const op = await fetch(pp, {
        priority: "low"
      });
      if (!op.ok) throw new Error(`Fetching ${pp} failed: HTTP ${op.status}`);
      const gp = op.body.getReader();
      for (; !(await gp.read()).done;);
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  7501: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      Howl: () => Tp.Howl,
      Howler: () => Tp.Howler,
      howlerOutput: () => ap,
      howlerResumed: () => Rp,
      musicOutput: () => Vp,
      readyAudioContext: () => Ap,
      resumeHowler: () => Sp,
      whenAudioOutput: () => ip
    });
    var Zp, Tp = gp(7509),
      zp = gp(6194),
      Op = gp(6865);
    const Dp = Tp.Howler,
      ap = Dp;

    function Bp() {
      var pp, op;
      if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
      const gp = navigator.audioSession;
      let Zp;
      "auto" === (null === gp || void 0 === gp ? void 0 : gp.type) && (gp.type = "ambient");
      try {
        Zp = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Tp = Zp.createGain();
      Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
    }
    Dp._mobileUnloaded = !0;
    const Ip = Dp.volume.bind(Tp.Howler);
    Dp.volume = function() {
      return Bp(), Ip(...arguments)
    };
    const lp = Dp.mute.bind(Tp.Howler);
    Dp.mute = pp => (Bp(), lp(pp));
    const bp = Tp.Howl.prototype,
      jp = bp.init;
    bp.init = function(pp) {
      return Bp(), jp.call(this, pp)
    };
    let qp = [];
    const Cp = Dp._setup;

    function ip(pp) {
      Dp.ctx && Dp.masterGain ? pp() : qp.push(pp)
    }

    function Up() {
      for (; Dp._html5AudioPool.length < Dp.html5PoolSize;) {
        const pp = new Audio;
        pp._unlocked = !0, Dp._releaseHtml5Audio(pp)
      }
      for (const op of Dp._howls)
        if (!op._webAudio)
          for (const gp of op._getSoundIds()) {
            var pp;
            const Zp = null === (pp = op._soundById(gp)) || void 0 === pp ? void 0 : pp._node;
            Zp && !Zp._unlocked && (Zp._unlocked = !0, Zp.load())
          }
    }
    Dp._setup = function() {
      if (null === Cp || void 0 === Cp || Cp.call(this), Dp.ctx && Dp.masterGain && qp.length > 0) {
        const op = qp;
        qp = [];
        for (const gp of op) try {
          gp()
        } catch (pp) {
          console.error("Audio output waiter failed", pp)
        }
      }
    }, (0, Op.m)() && (Dp._unlockAudio = () => {
      const pp = Dp.ctx;
      if (Dp._audioUnlocked || !pp) return;
      Dp.autoUnlock = !1;
      const op = pp.createBuffer(1, 1, 22050);
      Dp._scratchBuffer = op;
      const gp = new AbortController;
      let Zp = "afterPaint";
      const Tp = () => {
          var Zp;
          if (Dp._audioUnlocked) return;
          null === (Zp = Dp._autoResume) || void 0 === Zp || Zp.call(Dp);
          const Tp = pp.createBufferSource();
          Tp.buffer = op, Tp.connect(pp.destination), Tp.start(0), pp.resume().catch((() => {})), Tp.onended = () => {
            Tp.disconnect(0), Dp._audioUnlocked = !0, gp.abort();
            for (const pp of Dp._howls) pp._emit("unlock")
          }
        },
        ap = () => {
          Up(), Tp()
        },
        Bp = op => {
          if (Up(), "inTap" === Zp) {
            if ("running" === pp.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Tp()
          } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
            Zp = "inTap", Tp()
          })))
        };
      for (const zp of ["touchstart", "touchend"]) document.addEventListener(zp, ap, {
        capture: !0,
        signal: gp.signal
      });
      for (const zp of Op.c) document.addEventListener(zp, Bp, {
        capture: !0,
        signal: gp.signal
      })
    });
    let rp = 0;
    const dp = null === (Zp = Dp._autoSuspend) || void 0 === Zp ? void 0 : Zp.bind(Tp.Howler);

    function Vp() {
      Ap();
      const {
        ctx: pp,
        masterGain: op
      } = Dp;
      return pp && op ? {
        ctx: pp,
        destination: op,
        holdAwake: pp => {
          var op, gp;
          (rp += pp ? 1 : -1, pp) ? null === (op = Dp._autoResume) || void 0 === op || op.call(Dp): null === (gp = Dp._autoSuspend) || void 0 === gp || gp.call(Dp)
        },
        sleep: () => {
          var op;
          if (rp > 0 || "suspending" === Dp.state || "running" !== pp.state) return;
          vp(), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp);
          const gp = Dp._suspendTimer;
          if (null === gp || void 0 === gp) return;
          clearTimeout(gp), Dp._suspendTimer = null, Dp.state = "suspending";
          const Zp = () => {
            var pp, op;
            (Dp.state = "suspended", Dp._resumeAfterSuspend) && (delete Dp._resumeAfterSuspend, null === (pp = Dp._autoResume) || void 0 === pp || pp.call(Dp), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp))
          };
          pp.suspend().then(Zp, Zp)
        },
        wake: Sp
      } : null
    }

    function vp() {
      Dp._suspendTimer && (clearTimeout(Dp._suspendTimer), Dp._suspendTimer = null)
    }

    function Sp() {
      const pp = Dp.ctx;
      if (pp && "running" !== pp.state) {
        if ("suspending" === Dp.state) return Dp._resumeAfterSuspend = !0, void pp.resume().catch((() => {}));
        vp(), pp.resume().then(Fp, (() => {}))
      }
    }

    function Rp() {
      "suspending" !== Dp.state ? Fp() : Dp._resumeAfterSuspend = !0
    }

    function Fp() {
      var pp;
      Dp.state = "running";
      for (const op of Dp._howls) op._emit("resume");
      null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
    }

    function Ap() {
      var pp;
      (Dp.volume(), Dp.ctx && Dp.autoUnlock) && (null === (pp = Dp._unlockAudio) || void 0 === pp || pp.call(Dp))
    }
    dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
      console.error("Button click sound failed to load", pp)
    }))
  },
  37653: (pp, op, gp) => {
    function Zp(pp, op) {
      let {
        afterJoin: gp,
        joining: Zp,
        idle: Tp,
        fetchFile: zp,
        Qo: Op = () => !1
      } = op;
      const Dp = op => {
        op >= pp.length || Op() || gp((() => {
          Tp((() => {
            Op() || (Zp() ? Dp(op) : zp(pp[op]).catch((() => {})).finally((() => {
              Dp(op + 1)
            })))
          }))
        }))
      };
      Dp(0)
    }
    gp.d(op, {
      c: () => Zp
    })
  },
  37651: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    const Zp = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37671: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      i: () => Dp,
      l: () => Op
    });
    const Zp = 4;
    let Tp = null;

    function zp(pp) {
      return Tp = pp, () => {
        Tp === pp && (Tp = null)
      }
    }

    function Op() {
      return null !== Tp
    }

    function Dp(pp, op, gp, zp) {
      const Op = function(pp, op) {
        return "randomCannon" === pp || "randomFirecracker" === pp ? "explosion" : pp.startsWith("gun") ? /_shot_|^headshot/.test(op) ? "combat" : null : pp.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(op) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(op) ? "container" : null
      }(pp, op);
      if (null === Op || !Tp) return;
      gp * gp + zp * zp >= Zp && Tp(Op, Math.PI / 2 - Math.atan2(zp, gp))
    }
  },
  37658: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      g: () => lp
    });
    var Zp = gp(18),
      Tp = gp(12324),
      zp = gp(1310),
      Op = gp(37662),
      Dp = gp(7501),
      ap = gp(961),
      Bp = gp(37653);
    const Ip = {
        afterJoin: pp => {
          (0, zp.b)(Zp.b.get("gameState"), pp)
        },
        joining: () => (0, zp.d)(Zp.b.get("gameState")),
        idle: ap.d
      },
      lp = function(pp) {
        const op = new Set,
          gp = new Set,
          Zp = op => op.flatMap((op => {
            const gp = (Zp = (0, Tp.u)(op).src, zp = pp.canPlay, Zp.find((pp => {
              var op;
              const gp = null === (op = /\.([^.]+)$/.exec(pp.split("?", 1)[0])) || void 0 === op ? void 0 : op[1];
              return void 0 !== gp && zp(gp.toLowerCase())
            })));
            var Zp, zp;
            return void 0 === gp ? [] : [gp]
          }));
        return zp => {
          var Op;
          const Dp = (0, Tp.j)(zp),
            ap = [];
          op.has(Dp) || (op.add(Dp), ap.push(...Zp((0, Tp.k)(Dp).filter((pp => pp !== zp)))));
          const [Ip, lp] = null !== (Op = [...Tp.c].find((pp => {
            let [, op] = pp;
            return op.includes(Dp)
          }))) && void 0 !== Op ? Op : [void 0, []];
          if (void 0 !== Ip && !gp.has(Ip)) {
            gp.add(Ip);
            for (const pp of lp) op.has(pp) || (op.add(pp), ap.push(...Zp((0, Tp.k)(pp))))
          }
          ap.length > 0 && (0, Bp.c)(ap, pp)
        }
      }({
        ...Ip,
        fetchFile: Op.b,
        canPlay: pp => !!Dp.Howler.codecs(pp)
      })
  },
  37680: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp,
      g: () => Ip
    });
    var Zp = gp(7501),
      Tp = gp(961);
    const zp = {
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
      Op = 2.2,
      Dp = new Map,
      ap = new WeakMap;

    function Bp(pp, op, gp) {
      var Tp;
      const zp = pp,
        Op = zp._webAudio ? null === (Tp = zp._soundById(op)) || void 0 === Tp ? void 0 : Tp._node : void 0,
        {
          ctx: Dp,
          masterGain: Bp
        } = Zp.howlerOutput;
      if (!Op || !Dp || !Bp) return;
      const Ip = ap.get(Op);
      if ((null === Ip || void 0 === Ip ? void 0 : Ip.id) === op && Ip.muffle === gp) return;
      if (Ip && lp(Op, Ip), null === gp) return;
      const jp = bp(Dp, Bp, gp);
      Op.disconnect(Bp), Op.connect(jp);
      const qp = () => {
        const pp = ap.get(Op);
        (null === pp || void 0 === pp ? void 0 : pp.id) === op && lp(Op, pp)
      };
      ap.set(Op, {
        howl: zp,
        id: op,
        muffle: gp,
        restore: qp,
        input: jp,
        masterGain: Bp
      }), zp.once("stop", qp, op), zp.loop(op) || zp.once("end", qp, op)
    }

    function Ip(pp) {
      (0, Zp.whenAudioOutput)((() => {
        (0, Tp.d)((() => {
          const {
            ctx: op,
            masterGain: gp
          } = Zp.howlerOutput;
          op && gp && bp(op, gp, pp)
        }))
      }))
    }

    function lp(pp, op) {
      let {
        howl: gp,
        id: Zp,
        restore: Tp,
        input: zp,
        masterGain: Op
      } = op;
      gp.off("stop", Tp, Zp), gp.off("end", Tp, Zp), ap.delete(pp), pp.disconnect(zp), pp.connect(Op)
    }

    function bp(pp, op, gp) {
      const Zp = Dp.get(gp);
      if ((null === Zp || void 0 === Zp ? void 0 : Zp.context) === pp) return Zp;
      const {
        hz: Tp,
        dry: ap,
        wet: Bp
      } = zp[gp], Ip = pp.createBiquadFilter();
      Ip.type = "lowpass", Ip.frequency.value = Tp;
      const lp = pp.createGain();
      if (lp.gain.value = ap, Ip.connect(lp).connect(op), Bp > 0) {
        const gp = pp.createConvolver();
        gp.buffer = function(pp) {
          const op = Math.round(Op * pp.sampleRate),
            gp = pp.createBuffer(2, op, pp.sampleRate);
          for (let Zp = 0; Zp < 2; Zp++) {
            const pp = gp.getChannelData(Zp);
            for (let gp = 0; gp < op; gp++) pp[gp] = (2 * Math.random() - 1) * (1 - gp / op) ** 3
          }
          return gp
        }(pp);
        const Zp = pp.createGain();
        Zp.gain.value = Bp, Ip.connect(gp).connect(Zp).connect(op)
      }
      return Dp.set(gp, Ip), Ip
    }
  },
  37648: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Tp,
      i: () => Zp
    });

    function Zp(pp) {
      return pp.replace(/[_\-\s]*\d+$/, "") || pp
    }

    function Tp(pp, op, gp) {
      return gp <= 0 ? 0 : pp * gp / Math.max(op, gp)
    }

    function zp(pp, op) {
      const gp = pp.getDurationMs();
      return gp > 0 ? pp.loudness * Math.max(0, 1 - (op - pp.startMs) / gp) : 0
    }
    class Op {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = pp, this.maxPerGroup = op, this.voices = []
      }
      admit(pp) {
        if (this.voices = this.voices.filter((pp => pp.isAlive())), null !== pp.group) {
          const op = this.voices.filter((op => op.group === pp.group));
          if (op.length >= this.maxPerGroup && !this.dropLeastWorth(op, pp)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, pp)) && (this.voices.push(pp), !0)
      }
      dropLeastWorth(pp, op) {
        let gp = null,
          Zp = 1 / 0;
        for (const Tp of pp) {
          if (!Tp.canStop()) continue;
          const pp = zp(Tp, op.startMs);
          pp < Zp && (gp = Tp, Zp = pp)
        }
        return !(!gp || op.loudness < Zp) && (this.voices.splice(this.voices.indexOf(gp), 1), gp.stop(), !0)
      }
    }
  },
  37664: (pp, op, gp) => {
    gp.d(op, {
      d: () => dp,
      e: () => Up,
      h: () => ip
    });
    var Zp = gp(1735),
      Tp = gp(7501);
    const zp = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      Op = .08,
      Dp = .1,
      ap = 30;
    let Bp = null,
      Ip = !1,
      lp = null,
      bp = null,
      jp = !1,
      qp = !1;

    function Cp(pp) {
      return Math.min(2e4, pp.sampleRate / 2)
    }

    function ip(pp) {
      jp = pp, rp()
    }

    function Up(pp) {
      pp !== qp && (0, Zp.o)("audio") && (0, Zp.l)("audio", "lava: muffle " + (pp ? "on" : "off")), qp = pp, rp()
    }

    function rp() {
      const pp = qp ? "lava" : jp ? "water" : null;
      if (pp === lp) return;
      const {
        ctx: op,
        masterGain: gp
      } = Tp.howlerOutput;
      if (!op || !gp) return lp = null, void((0, Zp.o)("audio") && (0, Zp.l)("audio", `muffle: no audio output yet, not muffled (${null!==pp&&void 0!==pp?pp:"out"})`));
      lp = pp, null !== bp && (clearTimeout(bp), bp = null), Bp && Bp.context === op && Ip || (Bp = op.createBiquadFilter(), Bp.type = "lowpass", Bp.Q.value = zp[null !== pp && void 0 !== pp ? pp : "water"].q, Ip = !1);
      const {
        frequency: ip,
        Q: Up
      } = Bp, rp = op.currentTime;
      if (ip.cancelScheduledValues(rp), pp) {
        const {
          hz: Tp,
          q: Dp
        } = zp[pp];
        return Ip ? (ip.setValueAtTime(ip.value, rp), Up.cancelScheduledValues(rp), Up.setValueAtTime(Up.value, rp), Up.linearRampToValueAtTime(Dp, rp + Op)) : (ip.setValueAtTime(Cp(op), rp), Up.cancelScheduledValues(rp), Up.setValueAtTime(Dp, rp), Bp.connect(op.destination), gp.connect(Bp), vp(gp, op.destination), Ip = !0, (0, Zp.o)("audio") && (0, Zp.l)("audio", `${pp}: low-pass in the graph (context ${op.state}, ${op.sampleRate} Hz)`)), void ip.exponentialRampToValueAtTime(Tp, rp + Op)
      }
      ip.setValueAtTime(ip.value, rp), ip.exponentialRampToValueAtTime(Cp(op), rp + Dp), bp = setTimeout(Vp, 1e3 * Dp + ap)
    }

    function dp() {
      jp = !1, qp = !1, lp = null, null !== bp && (clearTimeout(bp), bp = null), Vp()
    }

    function Vp() {
      if (bp = null, !Ip || !Bp) return;
      Ip = !1;
      const {
        masterGain: pp
      } = Tp.howlerOutput, op = Bp.context;
      pp && pp.context === op && (pp.connect(op.destination), vp(pp, Bp)), Bp.disconnect(), (0, Zp.o)("audio") && (0, Zp.l)("audio", "muffle: low-pass out of the graph")
    }

    function vp(pp, op) {
      try {
        pp.disconnect(op)
      } catch {}
    }(0, Tp.whenAudioOutput)((function() {
      (jp || qp) && rp()
    }))
  },
  37691: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      f: () => Zp
    });
    class Zp {
      constructor(pp) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = pp
      }
      setMultiplierType(pp, op) {
        var gp;
        this.multipliers[pp] = op, null === (gp = this._onUpdate) || void 0 === gp || gp.call(this)
      }
      removeMultiplier(pp) {
        var op;
        delete this.multipliers[pp], null === (op = this._onUpdate) || void 0 === op || op.call(this)
      }
      getMultiplierType(pp) {
        return this.multipliers[pp]
      }
      getTotalMultipliedVal() {
        let pp = 1;
        for (const op in this.multipliers) pp *= this.multipliers[op];
        return pp
      }
    }
    class Tp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = pp
      }
      setBooleanType(pp, op) {
        const gp = this._getTotalBooleanVal();
        this.booleans[pp] = !!op;
        const Zp = this.getTotalBooleanVal();
        var Tp;
        Zp !== gp && (null === (Tp = this._onUpdate) || void 0 === Tp || Tp.call(this, Zp, this.booleans));
        return Zp
      }
      removeBoolean(pp) {
        const op = this._getTotalBooleanVal();
        delete this.booleans[pp];
        const gp = this._getTotalBooleanVal();
        var Zp;
        null !== gp && gp !== op && (null === (Zp = this._onUpdate) || void 0 === Zp || Zp.call(this, gp, this.booleans));
        return null !== gp && void 0 !== gp && gp
      }
      getBooleanType(pp) {
        return this.booleans[pp]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var pp;
        null === (pp = this._onUpdate) || void 0 === pp || pp.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class zp extends Tp {
      getTotalBooleanVal() {
        const pp = this._getTotalBooleanVal();
        if (null === pp) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return pp
      }
      _getTotalBooleanVal() {
        let pp = !1,
          op = !1;
        for (const gp in this.booleans) pp = !0, op ||= this.booleans[gp];
        return pp ? op : null
      }
    }
  },
  37686: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp,
      g: () => Tp
    });
    const Zp = 15,
      Tp = 3
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);