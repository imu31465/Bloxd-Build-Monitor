export const id = 124;
export const ids = [122, 123, 124];
export const modules = {
  39772: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      countDecodesAs: () => Fb,
      decodedAudio: () => wb
    });
    var Yb = Qb(5095),
      Vb = Qb(6887);
    const Hb = Vb.Howler,
      Sb = new Map;
    let rb = 0;
    const fb = {
        song: 0,
        sound: 0
      },
      mb = new WeakMap,
      Ab = new WeakSet;

    function Fb(bb, Lb) {
      return mb.set(bb, Lb), bb
    }

    function wb() {
      return {
        bytes: rb,
        songsDecoded: fb.song,
        soundsDecoded: fb.sound
      }
    }

    function Xb(bb) {
      if (Ab.has(bb)) return;
      Ab.add(bb);
      const Lb = 1 === bb.decodeAudioData.length,
        Qb = bb.decodeAudioData.bind(bb);
      bb.decodeAudioData = (bb, Yb, Vb) => {
        const Ab = bb => {
          const Lb = Hb._howls.filter((bb => "loaded" !== bb._state));
          try {
            null === Yb || void 0 === Yb || Yb(bb)
          } finally {
            const Qb = Lb.find((bb => "loaded" === bb._state));
            void 0 !== Qb && "string" === typeof Qb._src && function(bb, Lb, Qb) {
              var Yb;
              rb += Qb - (null !== (Yb = Sb.get(Lb)) && void 0 !== Yb ? Yb : 0), Sb.set(Lb, Qb);
              const Vb = mb.get(bb);
              void 0 !== Vb && fb[Vb]++
            }(Qb, Qb._src, bb.length * bb.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return bb
        };
        if (!Lb) return Qb(bb, Ab, Vb);
        const Fb = Qb(bb).then(Ab);
        return Fb.catch((bb => {
          null === Vb || void 0 === Vb || Vb(bb)
        })), Fb
      }
    }(0, Yb.g)(wb);
    const Gb = Vb.Howl.prototype,
      Tb = Gb.init;
    Gb.init = function(bb) {
      return Vb.Howler.volume(), Hb.ctx && Xb(Hb.ctx), Tb.call(this, bb)
    };
    const kb = Gb.unload;
    Gb.unload = function() {
      const bb = this._src,
        Lb = kb.call(this);
      if ("string" !== typeof bb) return Lb;
      const Qb = Sb.get(bb);
      return void 0 !== Qb && function(bb) {
        return !Hb._howls.some((Lb => Lb._src === bb || "string" === typeof Lb._src && bb.indexOf(Lb._src) >= 0))
      }(bb) && (Sb.delete(bb), rb -= Qb), Lb
    }
  },
  39808: (bb, Lb, Qb) => {
    async function Yb(bb) {
      const Lb = await fetch(bb, {
        priority: "low"
      });
      if (!Lb.ok) throw new Error(`Fetching ${bb} failed: HTTP ${Lb.status}`);
      const Qb = Lb.body.getReader();
      for (; !(await Qb.read()).done;);
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  6887: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Howl: () => Vb.Howl,
      Howler: () => Vb.Howler,
      howlerOutput: () => fb,
      howlerResumed: () => zb,
      musicOutput: () => Nb,
      readyAudioContext: () => gb,
      resumeHowler: () => xb,
      whenAudioOutput: () => kb
    });
    var Yb, Vb = Qb(6896),
      Hb = Qb(5503),
      Sb = Qb(6276);
    const rb = Vb.Howler,
      fb = rb;

    function mb() {
      var bb, Lb;
      if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
      const Qb = navigator.audioSession;
      let Yb;
      "auto" === (null === Qb || void 0 === Qb ? void 0 : Qb.type) && (Qb.type = "ambient");
      try {
        Yb = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Vb = Yb.createGain();
      Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
    }
    rb._mobileUnloaded = !0;
    const Ab = rb.volume.bind(Vb.Howler);
    rb.volume = function() {
      return mb(), Ab(...arguments)
    };
    const Fb = rb.mute.bind(Vb.Howler);
    rb.mute = bb => (mb(), Fb(bb));
    const wb = Vb.Howl.prototype,
      Xb = wb.init;
    wb.init = function(bb) {
      return mb(), Xb.call(this, bb)
    };
    let Gb = [];
    const Tb = rb._setup;

    function kb(bb) {
      rb.ctx && rb.masterGain ? bb() : Gb.push(bb)
    }

    function ib() {
      for (; rb._html5AudioPool.length < rb.html5PoolSize;) {
        const bb = new Audio;
        bb._unlocked = !0, rb._releaseHtml5Audio(bb)
      }
      for (const Lb of rb._howls)
        if (!Lb._webAudio)
          for (const Qb of Lb._getSoundIds()) {
            var bb;
            const Yb = null === (bb = Lb._soundById(Qb)) || void 0 === bb ? void 0 : bb._node;
            Yb && !Yb._unlocked && (Yb._unlocked = !0, Yb.load())
          }
    }
    rb._setup = function() {
      if (null === Tb || void 0 === Tb || Tb.call(this), rb.ctx && rb.masterGain && Gb.length > 0) {
        const Lb = Gb;
        Gb = [];
        for (const Qb of Lb) try {
          Qb()
        } catch (bb) {
          console.error("Audio output waiter failed", bb)
        }
      }
    }, (0, Sb.g)() && (rb._unlockAudio = () => {
      const bb = rb.ctx;
      if (rb._audioUnlocked || !bb) return;
      rb.autoUnlock = !1;
      const Lb = bb.createBuffer(1, 1, 22050);
      rb._scratchBuffer = Lb;
      const Qb = new AbortController;
      let Yb = "afterPaint";
      const Vb = () => {
          var Yb;
          if (rb._audioUnlocked) return;
          null === (Yb = rb._autoResume) || void 0 === Yb || Yb.call(rb);
          const Vb = bb.createBufferSource();
          Vb.buffer = Lb, Vb.connect(bb.destination), Vb.start(0), bb.resume().catch((() => {})), Vb.onended = () => {
            Vb.disconnect(0), rb._audioUnlocked = !0, Qb.abort();
            for (const bb of rb._howls) bb._emit("unlock")
          }
        },
        fb = () => {
          ib(), Vb()
        },
        mb = Lb => {
          if (ib(), "inTap" === Yb) {
            if ("running" === bb.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vb()
          } else "afterPaint" === Yb && (Yb = "queued", (0, Hb.e)(Lb.timeStamp, (() => {
            Yb = "inTap", Vb()
          })))
        };
      for (const Hb of ["touchstart", "touchend"]) document.addEventListener(Hb, fb, {
        capture: !0,
        signal: Qb.signal
      });
      for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
        capture: !0,
        signal: Qb.signal
      })
    });
    let ab = 0;
    const lb = null === (Yb = rb._autoSuspend) || void 0 === Yb ? void 0 : Yb.bind(Vb.Howler);

    function Nb() {
      gb();
      const {
        ctx: bb,
        masterGain: Lb
      } = rb;
      return bb && Lb ? {
        ctx: bb,
        destination: Lb,
        holdAwake: bb => {
          var Lb, Qb;
          (ab += bb ? 1 : -1, bb) ? null === (Lb = rb._autoResume) || void 0 === Lb || Lb.call(rb): null === (Qb = rb._autoSuspend) || void 0 === Qb || Qb.call(rb)
        },
        sleep: () => {
          var Lb;
          if (ab > 0 || "suspending" === rb.state || "running" !== bb.state) return;
          sb(), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb);
          const Qb = rb._suspendTimer;
          if (null === Qb || void 0 === Qb) return;
          clearTimeout(Qb), rb._suspendTimer = null, rb.state = "suspending";
          const Yb = () => {
            var bb, Lb;
            (rb.state = "suspended", rb._resumeAfterSuspend) && (delete rb._resumeAfterSuspend, null === (bb = rb._autoResume) || void 0 === bb || bb.call(rb), null === (Lb = rb._autoSuspend) || void 0 === Lb || Lb.call(rb))
          };
          bb.suspend().then(Yb, Yb)
        },
        wake: xb
      } : null
    }

    function sb() {
      rb._suspendTimer && (clearTimeout(rb._suspendTimer), rb._suspendTimer = null)
    }

    function xb() {
      const bb = rb.ctx;
      if (bb && "running" !== bb.state) {
        if ("suspending" === rb.state) return rb._resumeAfterSuspend = !0, void bb.resume().catch((() => {}));
        sb(), bb.resume().then(Pb, (() => {}))
      }
    }

    function zb() {
      "suspending" !== rb.state ? Pb() : rb._resumeAfterSuspend = !0
    }

    function Pb() {
      var bb;
      rb.state = "running";
      for (const Lb of rb._howls) Lb._emit("resume");
      null === (bb = rb._autoSuspend) || void 0 === bb || bb.call(rb)
    }

    function gb() {
      var bb;
      (rb.volume(), rb.ctx && rb.autoUnlock) && (null === (bb = rb._unlockAudio) || void 0 === bb || bb.call(rb))
    }
    lb && (rb._autoSuspend = () => ab > 0 ? Vb.Howler : lb())
  },
  39792: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      let {
        afterJoin: Qb,
        joining: Yb,
        idle: Vb,
        fetchFile: Hb,
        Hb: Sb = () => !1
      } = Lb;
      const rb = Lb => {
        Lb >= bb.length || Sb() || Qb((() => {
          Vb((() => {
            Sb() || (Yb() ? rb(Lb) : Hb(bb[Lb]).catch((() => {})).finally((() => {
              rb(Lb + 1)
            })))
          }))
        }))
      };
      rb(0)
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  39785: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39821: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      d: () => rb,
      h: () => Sb
    });
    const Yb = 4;
    let Vb = null;

    function Hb(bb) {
      return Vb = bb, () => {
        Vb === bb && (Vb = null)
      }
    }

    function Sb() {
      return null !== Vb
    }

    function rb(bb, Lb, Qb, Hb) {
      const Sb = function(bb, Lb) {
        return "randomCannon" === bb || "randomFirecracker" === bb ? "explosion" : bb.startsWith("gun") ? /_shot_|^headshot/.test(Lb) ? "combat" : null : bb.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Lb) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Lb) ? "container" : null
      }(bb, Lb);
      if (null === Sb || !Vb) return;
      Qb * Qb + Hb * Hb >= Yb && Vb(Sb, Math.PI / 2 - Math.atan2(Hb, Qb))
    }
  },
  39799: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      e: () => Fb
    });
    var Yb = Qb(23),
      Vb = Qb(39763),
      Hb = Qb(1285),
      Sb = Qb(39808),
      rb = Qb(6887),
      fb = Qb(941),
      mb = Qb(39792);
    const Ab = {
        afterJoin: bb => {
          (0, Hb.b)(Yb.c.get("gameState"), bb)
        },
        joining: () => (0, Hb.e)(Yb.c.get("gameState")),
        idle: fb.c
      },
      Fb = function(bb) {
        const Lb = new Set,
          Qb = new Set,
          Yb = Lb => Lb.flatMap((Lb => {
            const Qb = (Yb = (0, Vb.v)(Lb).src, Hb = bb.canPlay, Yb.find((bb => {
              var Lb;
              const Qb = null === (Lb = /\.([^.]+)$/.exec(bb.split("?", 1)[0])) || void 0 === Lb ? void 0 : Lb[1];
              return void 0 !== Qb && Hb(Qb.toLowerCase())
            })));
            var Yb, Hb;
            return void 0 === Qb ? [] : [Qb]
          }));
        return Hb => {
          var Sb;
          const rb = (0, Vb.k)(Hb),
            fb = [];
          Lb.has(rb) || (Lb.add(rb), fb.push(...Yb((0, Vb.m)(rb).filter((bb => bb !== Hb)))));
          const [Ab, Fb] = null !== (Sb = [...Vb.b].find((bb => {
            let [, Lb] = bb;
            return Lb.includes(rb)
          }))) && void 0 !== Sb ? Sb : [void 0, []];
          if (void 0 !== Ab && !Qb.has(Ab)) {
            Qb.add(Ab);
            for (const bb of Fb) Lb.has(bb) || (Lb.add(bb), fb.push(...Yb((0, Vb.m)(bb))))
          }
          fb.length > 0 && (0, mb.d)(fb, bb)
        }
      }({
        ...Ab,
        fetchFile: Sb.c,
        canPlay: bb => !!rb.Howler.codecs(bb)
      })
  },
  39823: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      g: () => Ab
    });
    var Yb = Qb(6887),
      Vb = Qb(941);
    const Hb = {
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
      Sb = 2.2,
      rb = new Map,
      fb = new WeakMap;

    function mb(bb, Lb, Qb) {
      var Vb;
      const Hb = bb,
        Sb = Hb._webAudio ? null === (Vb = Hb._soundById(Lb)) || void 0 === Vb ? void 0 : Vb._node : void 0,
        {
          ctx: rb,
          masterGain: mb
        } = Yb.howlerOutput;
      if (!Sb || !rb || !mb) return;
      const Ab = fb.get(Sb);
      if ((null === Ab || void 0 === Ab ? void 0 : Ab.id) === Lb && Ab.muffle === Qb) return;
      if (Ab && Fb(Sb, Ab), null === Qb) return;
      const Xb = wb(rb, mb, Qb);
      Sb.disconnect(mb), Sb.connect(Xb);
      const Gb = () => {
        const bb = fb.get(Sb);
        (null === bb || void 0 === bb ? void 0 : bb.id) === Lb && Fb(Sb, bb)
      };
      fb.set(Sb, {
        howl: Hb,
        id: Lb,
        muffle: Qb,
        restore: Gb,
        input: Xb,
        masterGain: mb
      }), Hb.once("stop", Gb, Lb), Hb.loop(Lb) || Hb.once("end", Gb, Lb)
    }

    function Ab(bb) {
      (0, Yb.whenAudioOutput)((() => {
        (0, Vb.c)((() => {
          const {
            ctx: Lb,
            masterGain: Qb
          } = Yb.howlerOutput;
          Lb && Qb && wb(Lb, Qb, bb)
        }))
      }))
    }

    function Fb(bb, Lb) {
      let {
        howl: Qb,
        id: Yb,
        restore: Vb,
        input: Hb,
        masterGain: Sb
      } = Lb;
      Qb.off("stop", Vb, Yb), Qb.off("end", Vb, Yb), fb.delete(bb), bb.disconnect(Hb), bb.connect(Sb)
    }

    function wb(bb, Lb, Qb) {
      const Yb = rb.get(Qb);
      if ((null === Yb || void 0 === Yb ? void 0 : Yb.context) === bb) return Yb;
      const {
        hz: Vb,
        dry: fb,
        wet: mb
      } = Hb[Qb], Ab = bb.createBiquadFilter();
      Ab.type = "lowpass", Ab.frequency.value = Vb;
      const Fb = bb.createGain();
      if (Fb.gain.value = fb, Ab.connect(Fb).connect(Lb), mb > 0) {
        const Qb = bb.createConvolver();
        Qb.buffer = function(bb) {
          const Lb = Math.round(Sb * bb.sampleRate),
            Qb = bb.createBuffer(2, Lb, bb.sampleRate);
          for (let Yb = 0; Yb < 2; Yb++) {
            const bb = Qb.getChannelData(Yb);
            for (let Qb = 0; Qb < Lb; Qb++) bb[Qb] = (2 * Math.random() - 1) * (1 - Qb / Lb) ** 3
          }
          return Qb
        }(bb);
        const Yb = bb.createGain();
        Yb.gain.value = mb, Ab.connect(Qb).connect(Yb).connect(Lb)
      }
      return rb.set(Qb, Ab), Ab
    }
  },
  39777: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      e: () => Vb,
      g: () => Yb
    });

    function Yb(bb) {
      return bb.replace(/[_\-\s]*\d+$/, "") || bb
    }

    function Vb(bb, Lb, Qb) {
      return Qb <= 0 ? 0 : bb * Qb / Math.max(Lb, Qb)
    }

    function Hb(bb, Lb) {
      const Qb = bb.getDurationMs();
      return Qb > 0 ? bb.loudness * Math.max(0, 1 - (Lb - bb.startMs) / Qb) : 0
    }
    class Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = bb, this.maxPerGroup = Lb, this.voices = []
      }
      admit(bb) {
        if (this.voices = this.voices.filter((bb => bb.isAlive())), null !== bb.group) {
          const Lb = this.voices.filter((Lb => Lb.group === bb.group));
          if (Lb.length >= this.maxPerGroup && !this.dropLeastWorth(Lb, bb)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, bb)) && (this.voices.push(bb), !0)
      }
      dropLeastWorth(bb, Lb) {
        let Qb = null,
          Yb = 1 / 0;
        for (const Vb of bb) {
          if (!Vb.canStop()) continue;
          const bb = Hb(Vb, Lb.startMs);
          bb < Yb && (Qb = Vb, Yb = bb)
        }
        return !(!Qb || Lb.loudness < Yb) && (this.voices.splice(this.voices.indexOf(Qb), 1), Qb.stop(), !0)
      }
    }
  },
  39815: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ib,
      d: () => kb
    });
    var Yb = Qb(4419),
      Vb = Qb(6887);
    const Hb = 1600,
      Sb = 1,
      rb = .08,
      fb = .1,
      mb = 30;
    let Ab = null,
      Fb = !1,
      wb = !1,
      Xb = null,
      Gb = !1;

    function Tb(bb) {
      return Math.min(2e4, bb.sampleRate / 2)
    }

    function kb(bb) {
      if (Gb = bb, bb === wb) return;
      const {
        ctx: Lb,
        masterGain: Qb
      } = Vb.howlerOutput;
      if (!Lb || !Qb) return wb = !1, void((0, Yb.p)("audio") && (0, Yb.j)("audio", `water: no audio output yet, not muffled (${bb?"under":"out"})`));
      wb = bb, null !== Xb && (clearTimeout(Xb), Xb = null), Ab && Ab.context === Lb && Fb || (Ab = Lb.createBiquadFilter(), Ab.type = "lowpass", Ab.Q.value = Sb, Fb = !1);
      const kb = Ab.frequency,
        ib = Lb.currentTime;
      if (kb.cancelScheduledValues(ib), bb) return Fb ? kb.setValueAtTime(kb.value, ib) : (kb.setValueAtTime(Tb(Lb), ib), Ab.connect(Lb.destination), Qb.connect(Ab), lb(Qb, Lb.destination), Fb = !0, (0, Yb.p)("audio") && (0, Yb.j)("audio", `water: low-pass in the graph (context ${Lb.state}, ${Lb.sampleRate} Hz)`)), void kb.exponentialRampToValueAtTime(Hb, ib + rb);
      kb.setValueAtTime(kb.value, ib), kb.exponentialRampToValueAtTime(Tb(Lb), ib + fb), Xb = setTimeout(ab, 1e3 * fb + mb)
    }

    function ib() {
      Gb = !1, wb = !1, null !== Xb && (clearTimeout(Xb), Xb = null), ab()
    }

    function ab() {
      if (Xb = null, !Fb || !Ab) return;
      Fb = !1;
      const {
        masterGain: bb
      } = Vb.howlerOutput, Lb = Ab.context;
      bb && bb.context === Lb && (bb.connect(Lb.destination), lb(bb, Ab)), Ab.disconnect(), (0, Yb.p)("audio") && (0, Yb.j)("audio", "water: low-pass out of the graph")
    }

    function lb(bb, Lb) {
      try {
        bb.disconnect(Lb)
      } catch {}
    }(0, Vb.whenAudioOutput)((function() {
      Gb && kb(!0)
    }))
  },
  39829: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Sb,
      f: () => Yb
    });
    class Yb {
      constructor(bb) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = bb
      }
      setMultiplierType(bb, Lb) {
        var Qb;
        this.multipliers[bb] = Lb, null === (Qb = this._onUpdate) || void 0 === Qb || Qb.call(this)
      }
      removeMultiplier(bb) {
        var Lb;
        delete this.multipliers[bb], null === (Lb = this._onUpdate) || void 0 === Lb || Lb.call(this)
      }
      getMultiplierType(bb) {
        return this.multipliers[bb]
      }
      getTotalMultipliedVal() {
        let bb = 1;
        for (const Lb in this.multipliers) bb *= this.multipliers[Lb];
        return bb
      }
    }
    class Vb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = bb
      }
      setBooleanType(bb, Lb) {
        const Qb = this._getTotalBooleanVal();
        this.booleans[bb] = !!Lb;
        const Yb = this.getTotalBooleanVal();
        var Vb;
        Yb !== Qb && (null === (Vb = this._onUpdate) || void 0 === Vb || Vb.call(this, Yb, this.booleans));
        return Yb
      }
      removeBoolean(bb) {
        const Lb = this._getTotalBooleanVal();
        delete this.booleans[bb];
        const Qb = this._getTotalBooleanVal();
        var Yb;
        null !== Qb && Qb !== Lb && (null === (Yb = this._onUpdate) || void 0 === Yb || Yb.call(this, Qb, this.booleans));
        return null !== Qb && void 0 !== Qb && Qb
      }
      getBooleanType(bb) {
        return this.booleans[bb]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var bb;
        null === (bb = this._onUpdate) || void 0 === bb || bb.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Hb extends Vb {
      getTotalBooleanVal() {
        const bb = this._getTotalBooleanVal();
        if (null === bb) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return bb
      }
      _getTotalBooleanVal() {
        let bb = !1,
          Lb = !0;
        for (const Qb in this.booleans) bb = !0, Lb &&= this.booleans[Qb];
        return bb ? Lb : null
      }
    }
    class Sb extends Vb {
      getTotalBooleanVal() {
        const bb = this._getTotalBooleanVal();
        if (null === bb) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return bb
      }
      _getTotalBooleanVal() {
        let bb = !1,
          Lb = !1;
        for (const Qb in this.booleans) bb = !0, Lb ||= this.booleans[Qb];
        return bb ? Lb : null
      }
    }
  },
  39827: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      d: () => Yb,
      h: () => Vb
    });
    const Yb = 15,
      Vb = 3,
      Hb = 30
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);