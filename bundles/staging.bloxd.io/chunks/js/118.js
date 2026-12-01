export const id = 118;
export const ids = [116, 117, 118];
export const modules = {
  38575: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      countDecodesAs: () => Nr,
      decodedAudio: () => yr
    });
    var pr = tr(4395),
      sr = tr(6136);
    const Kr = sr.Howler,
      Cr = new Map;
    let br = 0;
    const kr = {
        song: 0,
        sound: 0
      },
      Sr = new WeakMap,
      Rr = new WeakSet;

    function Nr(rr, Lr) {
      return Sr.set(rr, Lr), rr
    }

    function yr() {
      return {
        bytes: br,
        songsDecoded: kr.song,
        soundsDecoded: kr.sound
      }
    }

    function qr(rr) {
      if (Rr.has(rr)) return;
      Rr.add(rr);
      const Lr = 1 === rr.decodeAudioData.length,
        tr = rr.decodeAudioData.bind(rr);
      rr.decodeAudioData = (rr, pr, sr) => {
        const Rr = rr => {
          const Lr = Kr._howls.filter((rr => "loaded" !== rr._state));
          try {
            null === pr || void 0 === pr || pr(rr)
          } finally {
            const tr = Lr.find((rr => "loaded" === rr._state));
            void 0 !== tr && "string" === typeof tr._src && function(rr, Lr, tr) {
              var pr;
              br += tr - (null !== (pr = Cr.get(Lr)) && void 0 !== pr ? pr : 0), Cr.set(Lr, tr);
              const sr = Sr.get(rr);
              void 0 !== sr && kr[sr]++
            }(tr, tr._src, rr.length * rr.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return rr
        };
        if (!Lr) return tr(rr, Rr, sr);
        const Nr = tr(rr).then(Rr);
        return Nr.catch((rr => {
          null === sr || void 0 === sr || sr(rr)
        })), Nr
      }
    }(0, pr.e)(yr);
    const Br = sr.Howl.prototype,
      ar = Br.init;
    Br.init = function(rr) {
      return sr.Howler.volume(), Kr.ctx && qr(Kr.ctx), ar.call(this, rr)
    };
    const er = Br.unload;
    Br.unload = function() {
      const rr = this._src,
        Lr = er.call(this);
      if ("string" !== typeof rr) return Lr;
      const tr = Cr.get(rr);
      return void 0 !== tr && function(rr) {
        return !Kr._howls.some((Lr => Lr._src === rr || "string" === typeof Lr._src && rr.indexOf(Lr._src) >= 0))
      }(rr) && (Cr.delete(rr), br -= tr), Lr
    }
  },
  38618: (rr, Lr, tr) => {
    async function pr(rr) {
      const Lr = await fetch(rr, {
        priority: "low"
      });
      if (!Lr.ok) throw new Error(`Fetching ${rr} failed: HTTP ${Lr.status}`);
      const tr = Lr.body.getReader();
      for (; !(await tr.read()).done;);
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  6136: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Howl: () => sr.Howl,
      Howler: () => sr.Howler,
      musicOutput: () => wr,
      readyAudioContext: () => xr,
      whenAudioOutput: () => ar
    });
    var pr, sr = tr(6143),
      Kr = tr(5004),
      Cr = tr(5838);
    const br = sr.Howler;

    function kr() {
      var rr, Lr;
      if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
      const tr = navigator.audioSession;
      let pr;
      "auto" === (null === tr || void 0 === tr ? void 0 : tr.type) && (tr.type = "ambient");
      try {
        pr = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sr = pr.createGain();
      sr.gain.setValueAtTime(br._muted ? 0 : null !== (rr = br._volume) && void 0 !== rr ? rr : 1, pr.currentTime), sr.connect(pr.destination), br.ctx = pr, br.masterGain = sr, null === (Lr = br._setup) || void 0 === Lr || Lr.call(br)
    }
    br._mobileUnloaded = !0;
    const Sr = br.volume.bind(sr.Howler);
    br.volume = function() {
      return kr(), Sr(...arguments)
    };
    const Rr = br.mute.bind(sr.Howler);
    br.mute = rr => (kr(), Rr(rr));
    const Nr = sr.Howl.prototype,
      yr = Nr.init;
    Nr.init = function(rr) {
      return kr(), yr.call(this, rr)
    };
    let qr = [];
    const Br = br._setup;

    function ar(rr) {
      br.ctx && br.masterGain ? rr() : qr.push(rr)
    }

    function er() {
      for (; br._html5AudioPool.length < br.html5PoolSize;) {
        const rr = new Audio;
        rr._unlocked = !0, br._releaseHtml5Audio(rr)
      }
      for (const Lr of br._howls)
        if (!Lr._webAudio)
          for (const tr of Lr._getSoundIds()) {
            var rr;
            const pr = null === (rr = Lr._soundById(tr)) || void 0 === rr ? void 0 : rr._node;
            pr && !pr._unlocked && (pr._unlocked = !0, pr.load())
          }
    }
    br._setup = function() {
      if (null === Br || void 0 === Br || Br.call(this), br.ctx && br.masterGain && qr.length > 0) {
        const Lr = qr;
        qr = [];
        for (const tr of Lr) try {
          tr()
        } catch (rr) {
          console.error("Audio output waiter failed", rr)
        }
      }
    }, (0, Cr.g)() && (br._unlockAudio = () => {
      const rr = br.ctx;
      if (br._audioUnlocked || !rr) return;
      br.autoUnlock = !1;
      const Lr = rr.createBuffer(1, 1, 22050);
      br._scratchBuffer = Lr;
      const tr = new AbortController;
      let pr = "afterPaint";
      const sr = () => {
          var pr;
          if (br._audioUnlocked) return;
          null === (pr = br._autoResume) || void 0 === pr || pr.call(br);
          const sr = rr.createBufferSource();
          sr.buffer = Lr, sr.connect(rr.destination), sr.start(0), rr.resume().catch((() => {})), sr.onended = () => {
            sr.disconnect(0), br._audioUnlocked = !0, tr.abort();
            for (const rr of br._howls) rr._emit("unlock")
          }
        },
        kr = () => {
          er(), sr()
        },
        Sr = Lr => {
          if (er(), "inTap" === pr) {
            if ("running" === rr.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sr()
          } else "afterPaint" === pr && (pr = "queued", (0, Kr.b)(Lr.timeStamp, (() => {
            pr = "inTap", sr()
          })))
        };
      for (const Kr of ["touchstart", "touchend"]) document.addEventListener(Kr, kr, {
        capture: !0,
        signal: tr.signal
      });
      for (const Kr of Cr.b) document.addEventListener(Kr, Sr, {
        capture: !0,
        signal: tr.signal
      })
    });
    let Zr = 0;
    const vr = null === (pr = br._autoSuspend) || void 0 === pr ? void 0 : pr.bind(sr.Howler);

    function wr() {
      xr();
      const {
        ctx: rr,
        masterGain: Lr
      } = br;
      return rr && Lr ? {
        ctx: rr,
        destination: Lr,
        holdAwake: rr => {
          var Lr, tr;
          (Zr += rr ? 1 : -1, rr) ? null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br): null === (tr = br._autoSuspend) || void 0 === tr || tr.call(br)
        },
        wake: () => {
          var Lr;
          "running" !== rr.state && (null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br), rr.resume().catch((() => {})))
        }
      } : null
    }

    function xr() {
      var rr;
      (br.volume(), br.ctx && br.autoUnlock) && (null === (rr = br._unlockAudio) || void 0 === rr || rr.call(br))
    }
    vr && (br._autoSuspend = () => Zr > 0 ? sr.Howler : vr())
  },
  38603: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      let {
        afterJoin: tr,
        joining: pr,
        idle: sr,
        fetchFile: Kr,
        Dr: Cr = () => !1
      } = Lr;
      const br = Lr => {
        Lr >= rr.length || Cr() || tr((() => {
          sr((() => {
            Cr() || (pr() ? br(Lr) : Kr(rr[Lr]).catch((() => {})).finally((() => {
              br(Lr + 1)
            })))
          }))
        }))
      };
      br(0)
    }
    tr.d(Lr, {
      b: () => pr
    })
  },
  38596: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    const pr = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38629: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      f: () => br,
      g: () => Cr
    });
    const pr = 4;
    let sr = null;

    function Kr(rr) {
      return sr = rr, () => {
        sr === rr && (sr = null)
      }
    }

    function Cr() {
      return null !== sr
    }

    function br(rr, Lr, tr, Kr) {
      const Cr = function(rr, Lr) {
        return "randomCannon" === rr || "randomFirecracker" === rr ? "explosion" : rr.startsWith("gun") ? /_shot_|^headshot/.test(Lr) ? "combat" : null : rr.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Lr) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Lr) ? "container" : null
      }(rr, Lr);
      if (null === Cr || !sr) return;
      tr * tr + Kr * Kr >= pr && sr(Cr, Math.PI / 2 - Math.atan2(Kr, tr))
    }
  },
  38612: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => Nr
    });
    var pr = tr(26),
      sr = tr(38565),
      Kr = tr(890),
      Cr = tr(38618),
      br = tr(6136),
      kr = tr(258),
      Sr = tr(38603);
    const Rr = {
        afterJoin: rr => {
          (0, Kr.e)(pr.d.get("gameState"), rr)
        },
        joining: () => (0, Kr.i)(pr.d.get("gameState")),
        idle: kr.b
      },
      Nr = function(rr) {
        const Lr = new Set,
          tr = new Set,
          pr = Lr => Lr.flatMap((Lr => {
            const tr = (pr = (0, sr.x)(Lr).src, Kr = rr.canPlay, pr.find((rr => {
              var Lr;
              const tr = null === (Lr = /\.([^.]+)$/.exec(rr.split("?", 1)[0])) || void 0 === Lr ? void 0 : Lr[1];
              return void 0 !== tr && Kr(tr.toLowerCase())
            })));
            var pr, Kr;
            return void 0 === tr ? [] : [tr]
          }));
        return Kr => {
          var Cr;
          const br = (0, sr.l)(Kr),
            kr = [];
          Lr.has(br) || (Lr.add(br), kr.push(...pr((0, sr.o)(br).filter((rr => rr !== Kr)))));
          const [Rr, Nr] = null !== (Cr = [...sr.c].find((rr => {
            let [, Lr] = rr;
            return Lr.includes(br)
          }))) && void 0 !== Cr ? Cr : [void 0, []];
          if (void 0 !== Rr && !tr.has(Rr)) {
            tr.add(Rr);
            for (const rr of Nr) Lr.has(rr) || (Lr.add(rr), kr.push(...pr((0, sr.o)(rr))))
          }
          kr.length > 0 && (0, Sr.b)(kr, rr)
        }
      }({
        ...Rr,
        fetchFile: Cr.c,
        canPlay: rr => !!br.Howler.codecs(rr)
      })
  },
  38589: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      c: () => sr,
      d: () => pr
    });

    function pr(rr) {
      return rr.replace(/[_\-\s]*\d+$/, "") || rr
    }

    function sr(rr, Lr, tr) {
      return tr <= 0 ? 0 : rr * tr / Math.max(Lr, tr)
    }

    function Kr(rr, Lr) {
      const tr = rr.getDurationMs();
      return tr > 0 ? rr.loudness * Math.max(0, 1 - (Lr - rr.startMs) / tr) : 0
    }
    class Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = rr, this.maxPerGroup = Lr, this.voices = []
      }
      admit(rr) {
        if (this.voices = this.voices.filter((rr => rr.isAlive())), null !== rr.group) {
          const Lr = this.voices.filter((Lr => Lr.group === rr.group));
          if (Lr.length >= this.maxPerGroup && !this.dropLeastWorth(Lr, rr)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, rr)) && (this.voices.push(rr), !0)
      }
      dropLeastWorth(rr, Lr) {
        let tr = null,
          pr = 1 / 0;
        for (const sr of rr) {
          if (!sr.canStop()) continue;
          const rr = Kr(sr, Lr.startMs);
          rr < pr && (tr = sr, pr = rr)
        }
        return !(!tr || Lr.loudness < pr) && (this.voices.splice(this.voices.indexOf(tr), 1), tr.stop(), !0)
      }
    }
  },
  38625: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Zr,
      e: () => er
    });
    var pr = tr(4217),
      sr = tr(6136);
    const Kr = 1600,
      Cr = 1,
      br = .08,
      kr = .1,
      Sr = 30;
    let Rr = null,
      Nr = !1,
      yr = !1,
      qr = null,
      Br = !1;

    function ar(rr) {
      return Math.min(2e4, rr.sampleRate / 2)
    }

    function er(rr) {
      if (Br = rr, rr === yr) return;
      const {
        ctx: Lr,
        masterGain: tr
      } = sr.Howler;
      if (!Lr || !tr) return yr = !1, void((0, pr.t)("audio") && (0, pr.o)("audio", `water: no audio output yet, not muffled (${rr?"under":"out"})`));
      yr = rr, null !== qr && (clearTimeout(qr), qr = null), Rr && Rr.context === Lr && Nr || (Rr = Lr.createBiquadFilter(), Rr.type = "lowpass", Rr.Q.value = Cr, Nr = !1);
      const er = Rr.frequency,
        Zr = Lr.currentTime;
      if (er.cancelScheduledValues(Zr), rr) return Nr ? er.setValueAtTime(er.value, Zr) : (er.setValueAtTime(ar(Lr), Zr), Rr.connect(Lr.destination), tr.connect(Rr), wr(tr, Lr.destination), Nr = !0, (0, pr.t)("audio") && (0, pr.o)("audio", `water: low-pass in the graph (context ${Lr.state}, ${Lr.sampleRate} Hz)`)), void er.exponentialRampToValueAtTime(Kr, Zr + br);
      er.setValueAtTime(er.value, Zr), er.exponentialRampToValueAtTime(ar(Lr), Zr + kr), qr = setTimeout(vr, 1e3 * kr + Sr)
    }

    function Zr() {
      Br = !1, yr = !1, null !== qr && (clearTimeout(qr), qr = null), vr()
    }

    function vr() {
      if (qr = null, !Nr || !Rr) return;
      Nr = !1;
      const {
        masterGain: rr
      } = sr.Howler, Lr = Rr.context;
      rr && rr.context === Lr && (rr.connect(Lr.destination), wr(rr, Rr)), Rr.disconnect(), (0, pr.t)("audio") && (0, pr.o)("audio", "water: low-pass out of the graph")
    }

    function wr(rr, Lr) {
      try {
        rr.disconnect(Lr)
      } catch {}
    }(0, sr.whenAudioOutput)((function() {
      Br && er(!0)
    }))
  },
  38640: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      i: () => Cr,
      k: () => pr
    });
    class pr {
      constructor(rr) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = rr
      }
      setMultiplierType(rr, Lr) {
        var tr;
        this.multipliers[rr] = Lr, null === (tr = this._onUpdate) || void 0 === tr || tr.call(this)
      }
      removeMultiplier(rr) {
        var Lr;
        delete this.multipliers[rr], null === (Lr = this._onUpdate) || void 0 === Lr || Lr.call(this)
      }
      getMultiplierType(rr) {
        return this.multipliers[rr]
      }
      getTotalMultipliedVal() {
        let rr = 1;
        for (const Lr in this.multipliers) rr *= this.multipliers[Lr];
        return rr
      }
    }
    class sr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = rr
      }
      setBooleanType(rr, Lr) {
        const tr = this._getTotalBooleanVal();
        this.booleans[rr] = !!Lr;
        const pr = this.getTotalBooleanVal();
        var sr;
        pr !== tr && (null === (sr = this._onUpdate) || void 0 === sr || sr.call(this, pr, this.booleans));
        return pr
      }
      removeBoolean(rr) {
        const Lr = this._getTotalBooleanVal();
        delete this.booleans[rr];
        const tr = this._getTotalBooleanVal();
        var pr;
        null !== tr && tr !== Lr && (null === (pr = this._onUpdate) || void 0 === pr || pr.call(this, tr, this.booleans));
        return null !== tr && void 0 !== tr && tr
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
    class Kr extends sr {
      getTotalBooleanVal() {
        const rr = this._getTotalBooleanVal();
        if (null === rr) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return rr
      }
      _getTotalBooleanVal() {
        let rr = !1,
          Lr = !0;
        for (const tr in this.booleans) rr = !0, Lr &&= this.booleans[tr];
        return rr ? Lr : null
      }
    }
    class Cr extends sr {
      getTotalBooleanVal() {
        const rr = this._getTotalBooleanVal();
        if (null === rr) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return rr
      }
      _getTotalBooleanVal() {
        let rr = !1,
          Lr = !1;
        for (const tr in this.booleans) rr = !0, Lr ||= this.booleans[tr];
        return rr ? Lr : null
      }
    }
  },
  38635: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      f: () => pr,
      g: () => sr
    });
    const pr = 15,
      sr = 3,
      Kr = 30
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);