export const id = 129;
export const ids = [127, 128, 129];
export const modules = {
  40105: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      countDecodesAs: () => nr,
      decodedAudio: () => Sr
    });
    var mr = or(5381),
      xr = or(7071);
    const Vr = xr.Howler,
      Zr = new Map;
    let dr = 0;
    const Rr = {
        song: 0,
        sound: 0
      },
      gr = new WeakMap,
      Xr = new WeakSet;

    function nr(rr, Wr) {
      return gr.set(rr, Wr), rr
    }

    function Sr() {
      return {
        bytes: dr,
        songsDecoded: Rr.song,
        soundsDecoded: Rr.sound
      }
    }

    function Er(rr) {
      if (Xr.has(rr)) return;
      Xr.add(rr);
      const Wr = 1 === rr.decodeAudioData.length,
        or = rr.decodeAudioData.bind(rr);
      rr.decodeAudioData = (rr, mr, xr) => {
        const Xr = rr => {
          const Wr = Vr._howls.filter((rr => "loaded" !== rr._state));
          try {
            null === mr || void 0 === mr || mr(rr)
          } finally {
            const or = Wr.find((rr => "loaded" === rr._state));
            void 0 !== or && "string" === typeof or._src && function(rr, Wr, or) {
              var mr;
              dr += or - (null !== (mr = Zr.get(Wr)) && void 0 !== mr ? mr : 0), Zr.set(Wr, or);
              const xr = gr.get(rr);
              void 0 !== xr && Rr[xr]++
            }(or, or._src, rr.length * rr.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return rr
        };
        if (!Wr) return or(rr, Xr, xr);
        const nr = or(rr).then(Xr);
        return nr.catch((rr => {
          null === xr || void 0 === xr || xr(rr)
        })), nr
      }
    }(0, mr.h)(Sr);
    const Br = xr.Howl.prototype,
      Nr = Br.init;
    Br.init = function(rr) {
      return xr.Howler.volume(), Vr.ctx && Er(Vr.ctx), Nr.call(this, rr)
    };
    const Ur = Br.unload;
    Br.unload = function() {
      const rr = this._src,
        Wr = Ur.call(this);
      if ("string" !== typeof rr) return Wr;
      const or = Zr.get(rr);
      return void 0 !== or && function(rr) {
        return !Vr._howls.some((Wr => Wr._src === rr || "string" === typeof Wr._src && rr.indexOf(Wr._src) >= 0))
      }(rr) && (Zr.delete(rr), dr -= or), Wr
    }
  },
  40136: (rr, Wr, or) => {
    async function mr(rr) {
      const Wr = await fetch(rr, {
        priority: "low"
      });
      if (!Wr.ok) throw new Error(`Fetching ${rr} failed: HTTP ${Wr.status}`);
      const or = Wr.body.getReader();
      for (; !(await or.read()).done;);
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  7071: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      Howl: () => xr.Howl,
      Howler: () => xr.Howler,
      howlerOutput: () => Rr,
      howlerResumed: () => Qr,
      musicOutput: () => Kr,
      readyAudioContext: () => ar,
      resumeHowler: () => lr,
      whenAudioOutput: () => Ur
    });
    var mr, xr = or(7074),
      Vr = or(5761),
      Zr = or(6432);
    const dr = xr.Howler,
      Rr = dr;

    function gr() {
      var rr, Wr;
      if (dr.ctx || !dr.usingWebAudio || "undefined" === typeof AudioContext || !(0, Zr.l)()) return;
      const or = navigator.audioSession;
      let mr;
      "auto" === (null === or || void 0 === or ? void 0 : or.type) && (or.type = "ambient");
      try {
        mr = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const xr = mr.createGain();
      xr.gain.setValueAtTime(dr._muted ? 0 : null !== (rr = dr._volume) && void 0 !== rr ? rr : 1, mr.currentTime), xr.connect(mr.destination), dr.ctx = mr, dr.masterGain = xr, null === (Wr = dr._setup) || void 0 === Wr || Wr.call(dr)
    }
    dr._mobileUnloaded = !0;
    const Xr = dr.volume.bind(xr.Howler);
    dr.volume = function() {
      return gr(), Xr(...arguments)
    };
    const nr = dr.mute.bind(xr.Howler);
    dr.mute = rr => (gr(), nr(rr));
    const Sr = xr.Howl.prototype,
      Er = Sr.init;
    Sr.init = function(rr) {
      return gr(), Er.call(this, rr)
    };
    let Br = [];
    const Nr = dr._setup;

    function Ur(rr) {
      dr.ctx && dr.masterGain ? rr() : Br.push(rr)
    }

    function zr() {
      for (; dr._html5AudioPool.length < dr.html5PoolSize;) {
        const rr = new Audio;
        rr._unlocked = !0, dr._releaseHtml5Audio(rr)
      }
      for (const Wr of dr._howls)
        if (!Wr._webAudio)
          for (const or of Wr._getSoundIds()) {
            var rr;
            const mr = null === (rr = Wr._soundById(or)) || void 0 === rr ? void 0 : rr._node;
            mr && !mr._unlocked && (mr._unlocked = !0, mr.load())
          }
    }
    dr._setup = function() {
      if (null === Nr || void 0 === Nr || Nr.call(this), dr.ctx && dr.masterGain && Br.length > 0) {
        const Wr = Br;
        Br = [];
        for (const or of Wr) try {
          or()
        } catch (rr) {
          console.error("Audio output waiter failed", rr)
        }
      }
    }, (0, Zr.l)() && (dr._unlockAudio = () => {
      const rr = dr.ctx;
      if (dr._audioUnlocked || !rr) return;
      dr.autoUnlock = !1;
      const Wr = rr.createBuffer(1, 1, 22050);
      dr._scratchBuffer = Wr;
      const or = new AbortController;
      let mr = "afterPaint";
      const xr = () => {
          var mr;
          if (dr._audioUnlocked) return;
          null === (mr = dr._autoResume) || void 0 === mr || mr.call(dr);
          const xr = rr.createBufferSource();
          xr.buffer = Wr, xr.connect(rr.destination), xr.start(0), rr.resume().catch((() => {})), xr.onended = () => {
            xr.disconnect(0), dr._audioUnlocked = !0, or.abort();
            for (const rr of dr._howls) rr._emit("unlock")
          }
        },
        Rr = () => {
          zr(), xr()
        },
        gr = Wr => {
          if (zr(), "inTap" === mr) {
            if ("running" === rr.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xr()
          } else "afterPaint" === mr && (mr = "queued", (0, Vr.b)(Wr.timeStamp, (() => {
            mr = "inTap", xr()
          })))
        };
      for (const Vr of ["touchstart", "touchend"]) document.addEventListener(Vr, Rr, {
        capture: !0,
        signal: or.signal
      });
      for (const Vr of Zr.d) document.addEventListener(Vr, gr, {
        capture: !0,
        signal: or.signal
      })
    });
    let Dr = 0;
    const pr = null === (mr = dr._autoSuspend) || void 0 === mr ? void 0 : mr.bind(xr.Howler);

    function Kr() {
      ar();
      const {
        ctx: rr,
        masterGain: Wr
      } = dr;
      return rr && Wr ? {
        ctx: rr,
        destination: Wr,
        holdAwake: rr => {
          var Wr, or;
          (Dr += rr ? 1 : -1, rr) ? null === (Wr = dr._autoResume) || void 0 === Wr || Wr.call(dr): null === (or = dr._autoSuspend) || void 0 === or || or.call(dr)
        },
        sleep: () => {
          var Wr;
          if (Dr > 0 || "suspending" === dr.state || "running" !== rr.state) return;
          Lr(), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr);
          const or = dr._suspendTimer;
          if (null === or || void 0 === or) return;
          clearTimeout(or), dr._suspendTimer = null, dr.state = "suspending";
          const mr = () => {
            var rr, Wr;
            (dr.state = "suspended", dr._resumeAfterSuspend) && (delete dr._resumeAfterSuspend, null === (rr = dr._autoResume) || void 0 === rr || rr.call(dr), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr))
          };
          rr.suspend().then(mr, mr)
        },
        wake: lr
      } : null
    }

    function Lr() {
      dr._suspendTimer && (clearTimeout(dr._suspendTimer), dr._suspendTimer = null)
    }

    function lr() {
      const rr = dr.ctx;
      if (rr && "running" !== rr.state) {
        if ("suspending" === dr.state) return dr._resumeAfterSuspend = !0, void rr.resume().catch((() => {}));
        Lr(), rr.resume().then(Fr, (() => {}))
      }
    }

    function Qr() {
      "suspending" !== dr.state ? Fr() : dr._resumeAfterSuspend = !0
    }

    function Fr() {
      var rr;
      dr.state = "running";
      for (const Wr of dr._howls) Wr._emit("resume");
      null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
    }

    function ar() {
      var rr;
      (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
    }
    pr && (dr._autoSuspend = () => Dr > 0 ? xr.Howler : pr())
  },
  40129: (rr, Wr, or) => {
    function mr(rr, Wr) {
      let {
        afterJoin: or,
        joining: mr,
        idle: xr,
        fetchFile: Vr,
        uW: Zr = () => !1
      } = Wr;
      const dr = Wr => {
        Wr >= rr.length || Zr() || or((() => {
          xr((() => {
            Zr() || (mr() ? dr(Wr) : Vr(rr[Wr]).catch((() => {})).finally((() => {
              dr(Wr + 1)
            })))
          }))
        }))
      };
      dr(0)
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  40123: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40141: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      i: () => dr,
      k: () => Zr
    });
    const mr = 4;
    let xr = null;

    function Vr(rr) {
      return xr = rr, () => {
        xr === rr && (xr = null)
      }
    }

    function Zr() {
      return null !== xr
    }

    function dr(rr, Wr, or, Vr) {
      const Zr = function(rr, Wr) {
        return "randomCannon" === rr || "randomFirecracker" === rr ? "explosion" : rr.startsWith("gun") ? /_shot_|^headshot/.test(Wr) ? "combat" : null : rr.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Wr) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Wr) ? "container" : null
      }(rr, Wr);
      if (null === Zr || !xr) return;
      or * or + Vr * Vr >= mr && xr(Zr, Math.PI / 2 - Math.atan2(Vr, or))
    }
  },
  40132: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      e: () => nr
    });
    var mr = or(20),
      xr = or(40094),
      Vr = or(1166),
      Zr = or(40136),
      dr = or(7071),
      Rr = or(881),
      gr = or(40129);
    const Xr = {
        afterJoin: rr => {
          (0, Vr.c)(mr.d.get("gameState"), rr)
        },
        joining: () => (0, Vr.f)(mr.d.get("gameState")),
        idle: Rr.e
      },
      nr = function(rr) {
        const Wr = new Set,
          or = new Set,
          mr = Wr => Wr.flatMap((Wr => {
            const or = (mr = (0, xr.u)(Wr).src, Vr = rr.canPlay, mr.find((rr => {
              var Wr;
              const or = null === (Wr = /\.([^.]+)$/.exec(rr.split("?", 1)[0])) || void 0 === Wr ? void 0 : Wr[1];
              return void 0 !== or && Vr(or.toLowerCase())
            })));
            var mr, Vr;
            return void 0 === or ? [] : [or]
          }));
        return Vr => {
          var Zr;
          const dr = (0, xr.l)(Vr),
            Rr = [];
          Wr.has(dr) || (Wr.add(dr), Rr.push(...mr((0, xr.n)(dr).filter((rr => rr !== Vr)))));
          const [Xr, nr] = null !== (Zr = [...xr.b].find((rr => {
            let [, Wr] = rr;
            return Wr.includes(dr)
          }))) && void 0 !== Zr ? Zr : [void 0, []];
          if (void 0 !== Xr && !or.has(Xr)) {
            or.add(Xr);
            for (const rr of nr) Wr.has(rr) || (Wr.add(rr), Rr.push(...mr((0, xr.n)(rr))))
          }
          Rr.length > 0 && (0, gr.c)(Rr, rr)
        }
      }({
        ...Xr,
        fetchFile: Zr.b,
        canPlay: rr => !!dr.Howler.codecs(rr)
      })
  },
  40149: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr,
      f: () => Xr
    });
    var mr = or(7071),
      xr = or(881);
    const Vr = {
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
      Zr = 2.2,
      dr = new Map,
      Rr = new WeakMap;

    function gr(rr, Wr, or) {
      var xr;
      const Vr = rr,
        Zr = Vr._webAudio ? null === (xr = Vr._soundById(Wr)) || void 0 === xr ? void 0 : xr._node : void 0,
        {
          ctx: dr,
          masterGain: gr
        } = mr.howlerOutput;
      if (!Zr || !dr || !gr) return;
      const Xr = Rr.get(Zr);
      if ((null === Xr || void 0 === Xr ? void 0 : Xr.id) === Wr && Xr.muffle === or) return;
      if (Xr && nr(Zr, Xr), null === or) return;
      const Er = Sr(dr, gr, or);
      Zr.disconnect(gr), Zr.connect(Er);
      const Br = () => {
        const rr = Rr.get(Zr);
        (null === rr || void 0 === rr ? void 0 : rr.id) === Wr && nr(Zr, rr)
      };
      Rr.set(Zr, {
        howl: Vr,
        id: Wr,
        muffle: or,
        restore: Br,
        input: Er,
        masterGain: gr
      }), Vr.once("stop", Br, Wr), Vr.loop(Wr) || Vr.once("end", Br, Wr)
    }

    function Xr(rr) {
      (0, mr.whenAudioOutput)((() => {
        (0, xr.e)((() => {
          const {
            ctx: Wr,
            masterGain: or
          } = mr.howlerOutput;
          Wr && or && Sr(Wr, or, rr)
        }))
      }))
    }

    function nr(rr, Wr) {
      let {
        howl: or,
        id: mr,
        restore: xr,
        input: Vr,
        masterGain: Zr
      } = Wr;
      or.off("stop", xr, mr), or.off("end", xr, mr), Rr.delete(rr), rr.disconnect(Vr), rr.connect(Zr)
    }

    function Sr(rr, Wr, or) {
      const mr = dr.get(or);
      if ((null === mr || void 0 === mr ? void 0 : mr.context) === rr) return mr;
      const {
        hz: xr,
        dry: Rr,
        wet: gr
      } = Vr[or], Xr = rr.createBiquadFilter();
      Xr.type = "lowpass", Xr.frequency.value = xr;
      const nr = rr.createGain();
      if (nr.gain.value = Rr, Xr.connect(nr).connect(Wr), gr > 0) {
        const or = rr.createConvolver();
        or.buffer = function(rr) {
          const Wr = Math.round(Zr * rr.sampleRate),
            or = rr.createBuffer(2, Wr, rr.sampleRate);
          for (let mr = 0; mr < 2; mr++) {
            const rr = or.getChannelData(mr);
            for (let or = 0; or < Wr; or++) rr[or] = (2 * Math.random() - 1) * (1 - or / Wr) ** 3
          }
          return or
        }(rr);
        const mr = rr.createGain();
        mr.gain.value = gr, Xr.connect(or).connect(mr).connect(Wr)
      }
      return dr.set(or, Xr), Xr
    }
  },
  40118: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      g: () => xr,
      h: () => mr
    });

    function mr(rr) {
      return rr.replace(/[_\-\s]*\d+$/, "") || rr
    }

    function xr(rr, Wr, or) {
      return or <= 0 ? 0 : rr * or / Math.max(Wr, or)
    }

    function Vr(rr, Wr) {
      const or = rr.getDurationMs();
      return or > 0 ? rr.loudness * Math.max(0, 1 - (Wr - rr.startMs) / or) : 0
    }
    class Zr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = rr, this.maxPerGroup = Wr, this.voices = []
      }
      admit(rr) {
        if (this.voices = this.voices.filter((rr => rr.isAlive())), null !== rr.group) {
          const Wr = this.voices.filter((Wr => Wr.group === rr.group));
          if (Wr.length >= this.maxPerGroup && !this.dropLeastWorth(Wr, rr)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, rr)) && (this.voices.push(rr), !0)
      }
      dropLeastWorth(rr, Wr) {
        let or = null,
          mr = 1 / 0;
        for (const xr of rr) {
          if (!xr.canStop()) continue;
          const rr = Vr(xr, Wr.startMs);
          rr < mr && (or = xr, mr = rr)
        }
        return !(!or || Wr.loudness < mr) && (this.voices.splice(this.voices.indexOf(or), 1), or.stop(), !0)
      }
    }
  },
  40139: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => zr,
      f: () => Ur
    });
    var mr = or(2763),
      xr = or(7071);
    const Vr = 1600,
      Zr = 1,
      dr = .08,
      Rr = .1,
      gr = 30;
    let Xr = null,
      nr = !1,
      Sr = !1,
      Er = null,
      Br = !1;

    function Nr(rr) {
      return Math.min(2e4, rr.sampleRate / 2)
    }

    function Ur(rr) {
      if (Br = rr, rr === Sr) return;
      const {
        ctx: Wr,
        masterGain: or
      } = xr.howlerOutput;
      if (!Wr || !or) return Sr = !1, void((0, mr.q)("audio") && (0, mr.k)("audio", `water: no audio output yet, not muffled (${rr?"under":"out"})`));
      Sr = rr, null !== Er && (clearTimeout(Er), Er = null), Xr && Xr.context === Wr && nr || (Xr = Wr.createBiquadFilter(), Xr.type = "lowpass", Xr.Q.value = Zr, nr = !1);
      const Ur = Xr.frequency,
        zr = Wr.currentTime;
      if (Ur.cancelScheduledValues(zr), rr) return nr ? Ur.setValueAtTime(Ur.value, zr) : (Ur.setValueAtTime(Nr(Wr), zr), Xr.connect(Wr.destination), or.connect(Xr), pr(or, Wr.destination), nr = !0, (0, mr.q)("audio") && (0, mr.k)("audio", `water: low-pass in the graph (context ${Wr.state}, ${Wr.sampleRate} Hz)`)), void Ur.exponentialRampToValueAtTime(Vr, zr + dr);
      Ur.setValueAtTime(Ur.value, zr), Ur.exponentialRampToValueAtTime(Nr(Wr), zr + Rr), Er = setTimeout(Dr, 1e3 * Rr + gr)
    }

    function zr() {
      Br = !1, Sr = !1, null !== Er && (clearTimeout(Er), Er = null), Dr()
    }

    function Dr() {
      if (Er = null, !nr || !Xr) return;
      nr = !1;
      const {
        masterGain: rr
      } = xr.howlerOutput, Wr = Xr.context;
      rr && rr.context === Wr && (rr.connect(Wr.destination), pr(rr, Xr)), Xr.disconnect(), (0, mr.q)("audio") && (0, mr.k)("audio", "water: low-pass out of the graph")
    }

    function pr(rr, Wr) {
      try {
        rr.disconnect(Wr)
      } catch {}
    }(0, xr.whenAudioOutput)((function() {
      Br && Ur(!0)
    }))
  },
  40157: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => mr
    });
    class mr {
      constructor(rr) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = rr
      }
      setMultiplierType(rr, Wr) {
        var or;
        this.multipliers[rr] = Wr, null === (or = this._onUpdate) || void 0 === or || or.call(this)
      }
      removeMultiplier(rr) {
        var Wr;
        delete this.multipliers[rr], null === (Wr = this._onUpdate) || void 0 === Wr || Wr.call(this)
      }
      getMultiplierType(rr) {
        return this.multipliers[rr]
      }
      getTotalMultipliedVal() {
        let rr = 1;
        for (const Wr in this.multipliers) rr *= this.multipliers[Wr];
        return rr
      }
    }
    class xr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = rr
      }
      setBooleanType(rr, Wr) {
        const or = this._getTotalBooleanVal();
        this.booleans[rr] = !!Wr;
        const mr = this.getTotalBooleanVal();
        var xr;
        mr !== or && (null === (xr = this._onUpdate) || void 0 === xr || xr.call(this, mr, this.booleans));
        return mr
      }
      removeBoolean(rr) {
        const Wr = this._getTotalBooleanVal();
        delete this.booleans[rr];
        const or = this._getTotalBooleanVal();
        var mr;
        null !== or && or !== Wr && (null === (mr = this._onUpdate) || void 0 === mr || mr.call(this, or, this.booleans));
        return null !== or && void 0 !== or && or
      }
      getBooleanType(rr) {
        return this.booleans[rr]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var rr;
        null === (rr = this._onUpdate) || void 0 === rr || rr.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Vr extends xr {
      getTotalBooleanVal() {
        const rr = this._getTotalBooleanVal();
        if (null === rr) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return rr
      }
      _getTotalBooleanVal() {
        let rr = !1,
          Wr = !1;
        for (const or in this.booleans) rr = !0, Wr ||= this.booleans[or];
        return rr ? Wr : null
      }
    }
  },
  40151: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      i: () => xr
    });
    const mr = 15,
      xr = 3
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);