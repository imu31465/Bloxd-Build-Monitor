export const id = 113;
export const ids = [111, 112, 113];
export const modules = {
  38787: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      countDecodesAs: () => ox,
      decodedAudio: () => ix
    });
    var rx = Ox(4337),
      Kx = Ox(6030);
    const hx = Kx.Howler,
      cx = new Map;
    let Jx = 0;
    const tx = {
        song: 0,
        sound: 0
      },
      Sx = new WeakMap,
      Dx = new WeakSet;

    function ox(xx, Hx) {
      return Sx.set(xx, Hx), xx
    }

    function ix() {
      return {
        bytes: Jx,
        songsDecoded: tx.song,
        soundsDecoded: tx.sound
      }
    }

    function Xx(xx) {
      if (Dx.has(xx)) return;
      Dx.add(xx);
      const Hx = 1 === xx.decodeAudioData.length,
        Ox = xx.decodeAudioData.bind(xx);
      xx.decodeAudioData = (xx, rx, Kx) => {
        const Dx = xx => {
          const Hx = hx._howls.filter((xx => "loaded" !== xx._state));
          try {
            null === rx || void 0 === rx || rx(xx)
          } finally {
            const Ox = Hx.find((xx => "loaded" === xx._state));
            void 0 !== Ox && "string" === typeof Ox._src && function(xx, Hx, Ox) {
              var rx;
              Jx += Ox - (null !== (rx = cx.get(Hx)) && void 0 !== rx ? rx : 0), cx.set(Hx, Ox);
              const Kx = Sx.get(xx);
              void 0 !== Kx && tx[Kx]++
            }(Ox, Ox._src, xx.length * xx.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return xx
        };
        if (!Hx) return Ox(xx, Dx, Kx);
        const ox = Ox(xx).then(Dx);
        return ox.catch((xx => {
          null === Kx || void 0 === Kx || Kx(xx)
        })), ox
      }
    }(0, rx.i)(ix);
    const Ix = Kx.Howl.prototype,
      jx = Ix.init;
    Ix.init = function(xx) {
      return Kx.Howler.volume(), hx.ctx && Xx(hx.ctx), jx.call(this, xx)
    };
    const Nx = Ix.unload;
    Ix.unload = function() {
      const xx = this._src,
        Hx = Nx.call(this);
      if ("string" !== typeof xx) return Hx;
      const Ox = cx.get(xx);
      return void 0 !== Ox && function(xx) {
        return !hx._howls.some((Hx => Hx._src === xx || "string" === typeof Hx._src && xx.indexOf(Hx._src) >= 0))
      }(xx) && (cx.delete(xx), Jx -= Ox), Hx
    }
  },
  38816: (xx, Hx, Ox) => {
    async function rx(xx) {
      const Hx = await fetch(xx, {
        priority: "low"
      });
      if (!Hx.ok) throw new Error(`Fetching ${xx} failed: HTTP ${Hx.status}`);
      const Ox = Hx.body.getReader();
      for (; !(await Ox.read()).done;);
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  6030: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Howl: () => Kx.Howl,
      Howler: () => Kx.Howler,
      musicOutput: () => Nx,
      readyAudioContext: () => Ax
    });
    var rx, Kx = Ox(6034),
      hx = Ox(4972),
      cx = Ox(5755);
    const Jx = Kx.Howler;

    function tx() {
      var xx, Hx;
      if (Jx.ctx || !Jx.usingWebAudio || "undefined" === typeof AudioContext || !(0, cx.i)()) return;
      const Ox = navigator.audioSession;
      let rx;
      "auto" === (null === Ox || void 0 === Ox ? void 0 : Ox.type) && (Ox.type = "ambient");
      try {
        rx = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Kx = rx.createGain();
      Kx.gain.setValueAtTime(Jx._muted ? 0 : null !== (xx = Jx._volume) && void 0 !== xx ? xx : 1, rx.currentTime), Kx.connect(rx.destination), Jx.ctx = rx, Jx.masterGain = Kx, null === (Hx = Jx._setup) || void 0 === Hx || Hx.call(Jx)
    }
    Jx._mobileUnloaded = !0;
    const Sx = Jx.volume.bind(Kx.Howler);
    Jx.volume = function() {
      return tx(), Sx(...arguments)
    };
    const Dx = Jx.mute.bind(Kx.Howler);
    Jx.mute = xx => (tx(), Dx(xx));
    const ox = Kx.Howl.prototype,
      ix = ox.init;

    function Xx() {
      for (; Jx._html5AudioPool.length < Jx.html5PoolSize;) {
        const xx = new Audio;
        xx._unlocked = !0, Jx._releaseHtml5Audio(xx)
      }
      for (const Hx of Jx._howls)
        if (!Hx._webAudio)
          for (const Ox of Hx._getSoundIds()) {
            var xx;
            const rx = null === (xx = Hx._soundById(Ox)) || void 0 === xx ? void 0 : xx._node;
            rx && !rx._unlocked && (rx._unlocked = !0, rx.load())
          }
    }
    ox.init = function(xx) {
      return tx(), ix.call(this, xx)
    }, (0, cx.i)() && (Jx._unlockAudio = () => {
      const xx = Jx.ctx;
      if (Jx._audioUnlocked || !xx) return;
      Jx.autoUnlock = !1;
      const Hx = xx.createBuffer(1, 1, 22050);
      Jx._scratchBuffer = Hx;
      const Ox = new AbortController;
      let rx = "afterPaint";
      const Kx = () => {
          var rx;
          if (Jx._audioUnlocked) return;
          null === (rx = Jx._autoResume) || void 0 === rx || rx.call(Jx);
          const Kx = xx.createBufferSource();
          Kx.buffer = Hx, Kx.connect(xx.destination), Kx.start(0), xx.resume().catch((() => {})), Kx.onended = () => {
            Kx.disconnect(0), Jx._audioUnlocked = !0, Ox.abort();
            for (const xx of Jx._howls) xx._emit("unlock")
          }
        },
        tx = () => {
          Xx(), Kx()
        },
        Sx = Hx => {
          if (Xx(), "inTap" === rx) {
            if ("running" === xx.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kx()
          } else "afterPaint" === rx && (rx = "queued", (0, hx.b)(Hx.timeStamp, (() => {
            rx = "inTap", Kx()
          })))
        };
      for (const hx of ["touchstart", "touchend"]) document.addEventListener(hx, tx, {
        capture: !0,
        signal: Ox.signal
      });
      for (const hx of cx.c) document.addEventListener(hx, Sx, {
        capture: !0,
        signal: Ox.signal
      })
    });
    let Ix = 0;
    const jx = null === (rx = Jx._autoSuspend) || void 0 === rx ? void 0 : rx.bind(Kx.Howler);

    function Nx() {
      Ax();
      const {
        ctx: xx,
        masterGain: Hx
      } = Jx;
      return xx && Hx ? {
        ctx: xx,
        destination: Hx,
        holdAwake: xx => {
          var Hx, Ox;
          (Ix += xx ? 1 : -1, xx) ? null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx): null === (Ox = Jx._autoSuspend) || void 0 === Ox || Ox.call(Jx)
        },
        wake: () => {
          var Hx;
          "running" !== xx.state && (null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx), xx.resume().catch((() => {})))
        }
      } : null
    }

    function Ax() {
      var xx;
      (Jx.volume(), Jx.ctx && Jx.autoUnlock) && (null === (xx = Jx._unlockAudio) || void 0 === xx || xx.call(Jx))
    }
    jx && (Jx._autoSuspend = () => Ix > 0 ? Kx.Howler : jx())
  },
  38806: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      let {
        afterJoin: Ox,
        joining: rx,
        idle: Kx,
        fetchFile: hx,
        rH: cx = () => !1
      } = Hx;
      const Jx = Hx => {
        Hx >= xx.length || cx() || Ox((() => {
          Kx((() => {
            cx() || (rx() ? Jx(Hx) : hx(xx[Hx]).catch((() => {})).finally((() => {
              Jx(Hx + 1)
            })))
          }))
        }))
      };
      Jx(0)
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  38802: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    const rx = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38825: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      g: () => Jx,
      i: () => cx
    });
    const rx = 4;
    let Kx = null;

    function hx(xx) {
      return Kx = xx, () => {
        Kx === xx && (Kx = null)
      }
    }

    function cx() {
      return null !== Kx
    }

    function Jx(xx, Hx, Ox, hx) {
      const cx = function(xx, Hx) {
        return "randomCannon" === xx || "randomFirecracker" === xx ? "explosion" : xx.startsWith("gun") ? /_shot_|^headshot/.test(Hx) ? "combat" : null : xx.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Hx) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Hx) ? "container" : null
      }(xx, Hx);
      if (null === cx || !Kx) return;
      Ox * Ox + hx * hx >= rx && Kx(cx, Math.PI / 2 - Math.atan2(hx, Ox))
    }
  },
  38813: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      e: () => ox
    });
    var rx = Ox(17),
      Kx = Ox(38772),
      hx = Ox(924),
      cx = Ox(38816),
      Jx = Ox(6030),
      tx = Ox(279),
      Sx = Ox(38806);
    const Dx = {
        afterJoin: xx => {
          (0, hx.b)(rx.b.get("gameState"), xx)
        },
        joining: () => (0, hx.d)(rx.b.get("gameState")),
        idle: tx.b
      },
      ox = function(xx) {
        const Hx = new Set,
          Ox = new Set,
          rx = Hx => Hx.flatMap((Hx => {
            const Ox = (rx = (0, Kx.v)(Hx).src, hx = xx.canPlay, rx.find((xx => {
              var Hx;
              const Ox = null === (Hx = /\.([^.]+)$/.exec(xx.split("?", 1)[0])) || void 0 === Hx ? void 0 : Hx[1];
              return void 0 !== Ox && hx(Ox.toLowerCase())
            })));
            var rx, hx;
            return void 0 === Ox ? [] : [Ox]
          }));
        return hx => {
          var cx;
          const Jx = (0, Kx.m)(hx),
            tx = [];
          Hx.has(Jx) || (Hx.add(Jx), tx.push(...rx((0, Kx.o)(Jx).filter((xx => xx !== hx)))));
          const [Dx, ox] = null !== (cx = [...Kx.c].find((xx => {
            let [, Hx] = xx;
            return Hx.includes(Jx)
          }))) && void 0 !== cx ? cx : [void 0, []];
          if (void 0 !== Dx && !Ox.has(Dx)) {
            Ox.add(Dx);
            for (const xx of ox) Hx.has(xx) || (Hx.add(xx), tx.push(...rx((0, Kx.o)(xx))))
          }
          tx.length > 0 && (0, Sx.c)(tx, xx)
        }
      }({
        ...Dx,
        fetchFile: cx.e,
        canPlay: xx => !!Jx.Howler.codecs(xx)
      })
  },
  38795: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      e: () => Kx,
      g: () => rx
    });

    function rx(xx) {
      return xx.replace(/[_\-\s]*\d+$/, "") || xx
    }

    function Kx(xx, Hx, Ox) {
      return Ox <= 0 ? 0 : xx * Ox / Math.max(Hx, Ox)
    }

    function hx(xx, Hx) {
      const Ox = xx.getDurationMs();
      return Ox > 0 ? xx.loudness * Math.max(0, 1 - (Hx - xx.startMs) / Ox) : 0
    }
    class cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = xx, this.maxPerGroup = Hx, this.voices = []
      }
      admit(xx) {
        if (this.voices = this.voices.filter((xx => xx.isAlive())), null !== xx.group) {
          const Hx = this.voices.filter((Hx => Hx.group === xx.group));
          if (Hx.length >= this.maxPerGroup && !this.dropLeastWorth(Hx, xx)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, xx)) && (this.voices.push(xx), !0)
      }
      dropLeastWorth(xx, Hx) {
        let Ox = null,
          rx = 1 / 0;
        for (const Kx of xx) {
          if (!Kx.canStop()) continue;
          const xx = hx(Kx, Hx.startMs);
          xx < rx && (Ox = Kx, rx = xx)
        }
        return !(!Ox || Hx.loudness < rx) && (this.voices.splice(this.voices.indexOf(Ox), 1), Ox.stop(), !0)
      }
    }
  },
  38823: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Nx,
      f: () => jx
    });
    var rx = Ox(4160),
      Kx = Ox(6030);
    const hx = 1600,
      cx = 1,
      Jx = .08,
      tx = .1,
      Sx = 30;
    let Dx = null,
      ox = !1,
      ix = !1,
      Xx = null;

    function Ix(xx) {
      return Math.min(2e4, xx.sampleRate / 2)
    }

    function jx(xx) {
      if (xx === ix) return;
      const {
        ctx: Hx,
        masterGain: Ox
      } = Kx.Howler;
      if (!Hx || !Ox) return ix = !1, void((0, rx.o)("audio") && (0, rx.j)("audio", `water: no audio output, not muffled (${xx?"under":"out"})`));
      ix = xx, null !== Xx && (clearTimeout(Xx), Xx = null), Dx && Dx.context === Hx && ox || (Dx = Hx.createBiquadFilter(), Dx.type = "lowpass", Dx.Q.value = cx, ox = !1);
      const jx = Dx.frequency,
        Nx = Hx.currentTime;
      if (jx.cancelScheduledValues(Nx), xx) return ox ? jx.setValueAtTime(jx.value, Nx) : (jx.setValueAtTime(Ix(Hx), Nx), Dx.connect(Hx.destination), Ox.connect(Dx), fx(Ox, Hx.destination), ox = !0, (0, rx.o)("audio") && (0, rx.j)("audio", `water: low-pass in the graph (context ${Hx.state}, ${Hx.sampleRate} Hz)`)), void jx.exponentialRampToValueAtTime(hx, Nx + Jx);
      jx.setValueAtTime(jx.value, Nx), jx.exponentialRampToValueAtTime(Ix(Hx), Nx + tx), Xx = setTimeout(Ax, 1e3 * tx + Sx)
    }

    function Nx() {
      ix = !1, null !== Xx && (clearTimeout(Xx), Xx = null), Ax()
    }

    function Ax() {
      if (Xx = null, !ox || !Dx) return;
      ox = !1;
      const {
        masterGain: xx
      } = Kx.Howler, Hx = Dx.context;
      xx && xx.context === Hx && (xx.connect(Hx.destination), fx(xx, Dx)), Dx.disconnect(), (0, rx.o)("audio") && (0, rx.j)("audio", "water: low-pass out of the graph")
    }

    function fx(xx, Hx) {
      try {
        xx.disconnect(Hx)
      } catch {}
    }
  },
  38840: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      h: () => cx,
      l: () => rx
    });
    class rx {
      constructor(xx) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = xx
      }
      setMultiplierType(xx, Hx) {
        var Ox;
        this.multipliers[xx] = Hx, null === (Ox = this._onUpdate) || void 0 === Ox || Ox.call(this)
      }
      removeMultiplier(xx) {
        var Hx;
        delete this.multipliers[xx], null === (Hx = this._onUpdate) || void 0 === Hx || Hx.call(this)
      }
      getMultiplierType(xx) {
        return this.multipliers[xx]
      }
      getTotalMultipliedVal() {
        let xx = 1;
        for (const Hx in this.multipliers) xx *= this.multipliers[Hx];
        return xx
      }
    }
    class Kx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = xx
      }
      setBooleanType(xx, Hx) {
        const Ox = this._getTotalBooleanVal();
        this.booleans[xx] = !!Hx;
        const rx = this.getTotalBooleanVal();
        var Kx;
        rx !== Ox && (null === (Kx = this._onUpdate) || void 0 === Kx || Kx.call(this, rx, this.booleans));
        return rx
      }
      removeBoolean(xx) {
        const Hx = this._getTotalBooleanVal();
        delete this.booleans[xx];
        const Ox = this._getTotalBooleanVal();
        var rx;
        null !== Ox && Ox !== Hx && (null === (rx = this._onUpdate) || void 0 === rx || rx.call(this, Ox, this.booleans));
        return null !== Ox && void 0 !== Ox && Ox
      }
      getBooleanType(xx) {
        return this.booleans[xx]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var xx;
        null === (xx = this._onUpdate) || void 0 === xx || xx.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class hx extends Kx {
      getTotalBooleanVal() {
        const xx = this._getTotalBooleanVal();
        if (null === xx) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return xx
      }
      _getTotalBooleanVal() {
        let xx = !1,
          Hx = !0;
        for (const Ox in this.booleans) xx = !0, Hx &&= this.booleans[Ox];
        return xx ? Hx : null
      }
    }
    class cx extends Kx {
      getTotalBooleanVal() {
        const xx = this._getTotalBooleanVal();
        if (null === xx) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return xx
      }
      _getTotalBooleanVal() {
        let xx = !1,
          Hx = !1;
        for (const Ox in this.booleans) xx = !0, Hx ||= this.booleans[Ox];
        return xx ? Hx : null
      }
    }
  },
  38831: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      c: () => rx,
      d: () => Kx
    });
    const rx = 15,
      Kx = 3,
      hx = 30
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);