export const id = 130;
export const ids = [127, 129, 130];
export const modules = {
  40304: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      countDecodesAs: () => px,
      decodedAudio: () => hx
    });
    var Kx = Hx(5506),
      rx = Hx(7234);
    const vx = rx.Howler,
      Bx = new Map;
    let ox = 0;
    const fx = {
        song: 0,
        sound: 0
      },
      cx = new WeakMap,
      Tx = new WeakSet;

    function px(xx, Ex) {
      return cx.set(xx, Ex), xx
    }

    function hx() {
      return {
        bytes: ox,
        songsDecoded: fx.song,
        soundsDecoded: fx.sound
      }
    }

    function Px(xx) {
      if (Tx.has(xx)) return;
      Tx.add(xx);
      const Ex = 1 === xx.decodeAudioData.length,
        Hx = xx.decodeAudioData.bind(xx);
      xx.decodeAudioData = (xx, Kx, rx) => {
        const Tx = xx => {
          const Ex = vx._howls.filter((xx => "loaded" !== xx._state));
          try {
            null === Kx || void 0 === Kx || Kx(xx)
          } finally {
            const Hx = Ex.find((xx => "loaded" === xx._state));
            void 0 !== Hx && "string" === typeof Hx._src && function(xx, Ex, Hx) {
              var Kx;
              ox += Hx - (null !== (Kx = Bx.get(Ex)) && void 0 !== Kx ? Kx : 0), Bx.set(Ex, Hx);
              const rx = cx.get(xx);
              void 0 !== rx && fx[rx]++
            }(Hx, Hx._src, xx.length * xx.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return xx
        };
        if (!Ex) return Hx(xx, Tx, rx);
        const px = Hx(xx).then(Tx);
        return px.catch((xx => {
          null === rx || void 0 === rx || rx(xx)
        })), px
      }
    }(0, Kx.e)(hx);
    const Zx = rx.Howl.prototype,
      jx = Zx.init;
    Zx.init = function(xx) {
      return rx.Howler.volume(), vx.ctx && Px(vx.ctx), jx.call(this, xx)
    };
    const Yx = Zx.unload;
    Zx.unload = function() {
      const xx = this._src,
        Ex = Yx.call(this);
      if ("string" !== typeof xx) return Ex;
      const Hx = Bx.get(xx);
      return void 0 !== Hx && function(xx) {
        return !vx._howls.some((Ex => Ex._src === xx || "string" === typeof Ex._src && xx.indexOf(Ex._src) >= 0))
      }(xx) && (Bx.delete(xx), ox -= Hx), Ex
    }
  },
  40338: (xx, Ex, Hx) => {
    async function Kx(xx) {
      const Ex = await fetch(xx, {
        priority: "low"
      });
      if (!Ex.ok) throw new Error(`Fetching ${xx} failed: HTTP ${Ex.status}`);
      const Hx = Ex.body.getReader();
      for (; !(await Hx.read()).done;);
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  7234: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      Howl: () => rx.Howl,
      Howler: () => rx.Howler,
      howlerOutput: () => fx,
      howlerResumed: () => tx,
      musicOutput: () => ux,
      readyAudioContext: () => bx,
      resumeHowler: () => Rx,
      whenAudioOutput: () => Yx
    });
    var Kx, rx = Hx(7242),
      vx = Hx(5896),
      Bx = Hx(6611);
    const ox = rx.Howler,
      fx = ox;

    function cx() {
      var xx, Ex;
      if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
      const Hx = navigator.audioSession;
      let Kx;
      "auto" === (null === Hx || void 0 === Hx ? void 0 : Hx.type) && (Hx.type = "ambient");
      try {
        Kx = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const rx = Kx.createGain();
      rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
    }
    ox._mobileUnloaded = !0;
    const Tx = ox.volume.bind(rx.Howler);
    ox.volume = function() {
      return cx(), Tx(...arguments)
    };
    const px = ox.mute.bind(rx.Howler);
    ox.mute = xx => (cx(), px(xx));
    const hx = rx.Howl.prototype,
      Px = hx.init;
    hx.init = function(xx) {
      return cx(), Px.call(this, xx)
    };
    let Zx = [];
    const jx = ox._setup;

    function Yx(xx) {
      ox.ctx && ox.masterGain ? xx() : Zx.push(xx)
    }

    function Sx() {
      for (; ox._html5AudioPool.length < ox.html5PoolSize;) {
        const xx = new Audio;
        xx._unlocked = !0, ox._releaseHtml5Audio(xx)
      }
      for (const Ex of ox._howls)
        if (!Ex._webAudio)
          for (const Hx of Ex._getSoundIds()) {
            var xx;
            const Kx = null === (xx = Ex._soundById(Hx)) || void 0 === xx ? void 0 : xx._node;
            Kx && !Kx._unlocked && (Kx._unlocked = !0, Kx.load())
          }
    }
    ox._setup = function() {
      if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
        const Ex = Zx;
        Zx = [];
        for (const Hx of Ex) try {
          Hx()
        } catch (xx) {
          console.error("Audio output waiter failed", xx)
        }
      }
    }, (0, Bx.k)() && (ox._unlockAudio = () => {
      const xx = ox.ctx;
      if (ox._audioUnlocked || !xx) return;
      ox.autoUnlock = !1;
      const Ex = xx.createBuffer(1, 1, 22050);
      ox._scratchBuffer = Ex;
      const Hx = new AbortController;
      let Kx = "afterPaint";
      const rx = () => {
          var Kx;
          if (ox._audioUnlocked) return;
          null === (Kx = ox._autoResume) || void 0 === Kx || Kx.call(ox);
          const rx = xx.createBufferSource();
          rx.buffer = Ex, rx.connect(xx.destination), rx.start(0), xx.resume().catch((() => {})), rx.onended = () => {
            rx.disconnect(0), ox._audioUnlocked = !0, Hx.abort();
            for (const xx of ox._howls) xx._emit("unlock")
          }
        },
        fx = () => {
          Sx(), rx()
        },
        cx = Ex => {
          if (Sx(), "inTap" === Kx) {
            if ("running" === xx.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rx()
          } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
            Kx = "inTap", rx()
          })))
        };
      for (const vx of ["touchstart", "touchend"]) document.addEventListener(vx, fx, {
        capture: !0,
        signal: Hx.signal
      });
      for (const vx of Bx.b) document.addEventListener(vx, cx, {
        capture: !0,
        signal: Hx.signal
      })
    });
    let dx = 0;
    const Gx = null === (Kx = ox._autoSuspend) || void 0 === Kx ? void 0 : Kx.bind(rx.Howler);

    function ux() {
      bx();
      const {
        ctx: xx,
        masterGain: Ex
      } = ox;
      return xx && Ex ? {
        ctx: xx,
        destination: Ex,
        holdAwake: xx => {
          var Ex, Hx;
          (dx += xx ? 1 : -1, xx) ? null === (Ex = ox._autoResume) || void 0 === Ex || Ex.call(ox): null === (Hx = ox._autoSuspend) || void 0 === Hx || Hx.call(ox)
        },
        sleep: () => {
          var Ex;
          if (dx > 0 || "suspending" === ox.state || "running" !== xx.state) return;
          ax(), null === (Ex = ox._autoSuspend) || void 0 === Ex || Ex.call(ox);
          const Hx = ox._suspendTimer;
          if (null === Hx || void 0 === Hx) return;
          clearTimeout(Hx), ox._suspendTimer = null, ox.state = "suspending";
          const Kx = () => {
            var xx, Ex;
            (ox.state = "suspended", ox._resumeAfterSuspend) && (delete ox._resumeAfterSuspend, null === (xx = ox._autoResume) || void 0 === xx || xx.call(ox), null === (Ex = ox._autoSuspend) || void 0 === Ex || Ex.call(ox))
          };
          xx.suspend().then(Kx, Kx)
        },
        wake: Rx
      } : null
    }

    function ax() {
      ox._suspendTimer && (clearTimeout(ox._suspendTimer), ox._suspendTimer = null)
    }

    function Rx() {
      const xx = ox.ctx;
      if (xx && "running" !== xx.state) {
        if ("suspending" === ox.state) return ox._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
        ax(), xx.resume().then(Ax, (() => {}))
      }
    }

    function tx() {
      "suspending" !== ox.state ? Ax() : ox._resumeAfterSuspend = !0
    }

    function Ax() {
      var xx;
      ox.state = "running";
      for (const Ex of ox._howls) Ex._emit("resume");
      null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
    }

    function bx() {
      var xx;
      (ox.volume(), ox.ctx && ox.autoUnlock) && (null === (xx = ox._unlockAudio) || void 0 === xx || xx.call(ox))
    }
    Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
      console.error("Button click sound failed to load", xx)
    }))
  },
  40329: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      let {
        afterJoin: Hx,
        joining: Kx,
        idle: rx,
        fetchFile: vx,
        SK: Bx = () => !1
      } = Ex;
      const ox = Ex => {
        Ex >= xx.length || Bx() || Hx((() => {
          rx((() => {
            Bx() || (Kx() ? ox(Ex) : vx(xx[Ex]).catch((() => {})).finally((() => {
              ox(Ex + 1)
            })))
          }))
        }))
      };
      ox(0)
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  40327: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40346: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      e: () => ox,
      f: () => Bx
    });
    const Kx = 4;
    let rx = null;

    function vx(xx) {
      return rx = xx, () => {
        rx === xx && (rx = null)
      }
    }

    function Bx() {
      return null !== rx
    }

    function ox(xx, Ex, Hx, vx) {
      const Bx = function(xx, Ex) {
        return "randomCannon" === xx || "randomFirecracker" === xx ? "explosion" : xx.startsWith("gun") ? /_shot_|^headshot/.test(Ex) ? "combat" : null : xx.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Ex) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Ex) ? "container" : null
      }(xx, Ex);
      if (null === Bx || !rx) return;
      Hx * Hx + vx * vx >= Kx && rx(Bx, Math.PI / 2 - Math.atan2(vx, Hx))
    }
  },
  40332: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      h: () => px
    });
    var Kx = Hx(25),
      rx = Hx(12032),
      vx = Hx(1206),
      Bx = Hx(40338),
      ox = Hx(7234),
      fx = Hx(891),
      cx = Hx(40329);
    const Tx = {
        afterJoin: xx => {
          (0, vx.e)(Kx.d.get("gameState"), xx)
        },
        joining: () => (0, vx.h)(Kx.d.get("gameState")),
        idle: fx.e
      },
      px = function(xx) {
        const Ex = new Set,
          Hx = new Set,
          Kx = Ex => Ex.flatMap((Ex => {
            const Hx = (Kx = (0, rx.s)(Ex).src, vx = xx.canPlay, Kx.find((xx => {
              var Ex;
              const Hx = null === (Ex = /\.([^.]+)$/.exec(xx.split("?", 1)[0])) || void 0 === Ex ? void 0 : Ex[1];
              return void 0 !== Hx && vx(Hx.toLowerCase())
            })));
            var Kx, vx;
            return void 0 === Hx ? [] : [Hx]
          }));
        return vx => {
          var Bx;
          const ox = (0, rx.k)(vx),
            fx = [];
          Ex.has(ox) || (Ex.add(ox), fx.push(...Kx((0, rx.l)(ox).filter((xx => xx !== vx)))));
          const [Tx, px] = null !== (Bx = [...rx.e].find((xx => {
            let [, Ex] = xx;
            return Ex.includes(ox)
          }))) && void 0 !== Bx ? Bx : [void 0, []];
          if (void 0 !== Tx && !Hx.has(Tx)) {
            Hx.add(Tx);
            for (const xx of px) Ex.has(xx) || (Ex.add(xx), fx.push(...Kx((0, rx.l)(xx))))
          }
          fx.length > 0 && (0, cx.d)(fx, xx)
        }
      }({
        ...Tx,
        fetchFile: Bx.d,
        canPlay: xx => !!ox.Howler.codecs(xx)
      })
  },
  40354: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx,
      f: () => Tx
    });
    var Kx = Hx(7234),
      rx = Hx(891);
    const vx = {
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
      Bx = 2.2,
      ox = new Map,
      fx = new WeakMap;

    function cx(xx, Ex, Hx) {
      var rx;
      const vx = xx,
        Bx = vx._webAudio ? null === (rx = vx._soundById(Ex)) || void 0 === rx ? void 0 : rx._node : void 0,
        {
          ctx: ox,
          masterGain: cx
        } = Kx.howlerOutput;
      if (!Bx || !ox || !cx) return;
      const Tx = fx.get(Bx);
      if ((null === Tx || void 0 === Tx ? void 0 : Tx.id) === Ex && Tx.muffle === Hx) return;
      if (Tx && px(Bx, Tx), null === Hx) return;
      const Px = hx(ox, cx, Hx);
      Bx.disconnect(cx), Bx.connect(Px);
      const Zx = () => {
        const xx = fx.get(Bx);
        (null === xx || void 0 === xx ? void 0 : xx.id) === Ex && px(Bx, xx)
      };
      fx.set(Bx, {
        howl: vx,
        id: Ex,
        muffle: Hx,
        restore: Zx,
        input: Px,
        masterGain: cx
      }), vx.once("stop", Zx, Ex), vx.loop(Ex) || vx.once("end", Zx, Ex)
    }

    function Tx(xx) {
      (0, Kx.whenAudioOutput)((() => {
        (0, rx.e)((() => {
          const {
            ctx: Ex,
            masterGain: Hx
          } = Kx.howlerOutput;
          Ex && Hx && hx(Ex, Hx, xx)
        }))
      }))
    }

    function px(xx, Ex) {
      let {
        howl: Hx,
        id: Kx,
        restore: rx,
        input: vx,
        masterGain: Bx
      } = Ex;
      Hx.off("stop", rx, Kx), Hx.off("end", rx, Kx), fx.delete(xx), xx.disconnect(vx), xx.connect(Bx)
    }

    function hx(xx, Ex, Hx) {
      const Kx = ox.get(Hx);
      if ((null === Kx || void 0 === Kx ? void 0 : Kx.context) === xx) return Kx;
      const {
        hz: rx,
        dry: fx,
        wet: cx
      } = vx[Hx], Tx = xx.createBiquadFilter();
      Tx.type = "lowpass", Tx.frequency.value = rx;
      const px = xx.createGain();
      if (px.gain.value = fx, Tx.connect(px).connect(Ex), cx > 0) {
        const Hx = xx.createConvolver();
        Hx.buffer = function(xx) {
          const Ex = Math.round(Bx * xx.sampleRate),
            Hx = xx.createBuffer(2, Ex, xx.sampleRate);
          for (let Kx = 0; Kx < 2; Kx++) {
            const xx = Hx.getChannelData(Kx);
            for (let Hx = 0; Hx < Ex; Hx++) xx[Hx] = (2 * Math.random() - 1) * (1 - Hx / Ex) ** 3
          }
          return Hx
        }(xx);
        const Kx = xx.createGain();
        Kx.gain.value = cx, Tx.connect(Hx).connect(Kx).connect(Ex)
      }
      return ox.set(Hx, Tx), Tx
    }
  },
  40318: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      e: () => rx,
      f: () => Kx
    });

    function Kx(xx) {
      return xx.replace(/[_\-\s]*\d+$/, "") || xx
    }

    function rx(xx, Ex, Hx) {
      return Hx <= 0 ? 0 : xx * Hx / Math.max(Ex, Hx)
    }

    function vx(xx, Ex) {
      const Hx = xx.getDurationMs();
      return Hx > 0 ? xx.loudness * Math.max(0, 1 - (Ex - xx.startMs) / Hx) : 0
    }
    class Bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = xx, this.maxPerGroup = Ex, this.voices = []
      }
      admit(xx) {
        if (this.voices = this.voices.filter((xx => xx.isAlive())), null !== xx.group) {
          const Ex = this.voices.filter((Ex => Ex.group === xx.group));
          if (Ex.length >= this.maxPerGroup && !this.dropLeastWorth(Ex, xx)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, xx)) && (this.voices.push(xx), !0)
      }
      dropLeastWorth(xx, Ex) {
        let Hx = null,
          Kx = 1 / 0;
        for (const rx of xx) {
          if (!rx.canStop()) continue;
          const xx = vx(rx, Ex.startMs);
          xx < Kx && (Hx = rx, Kx = xx)
        }
        return !(!Hx || Ex.loudness < Kx) && (this.voices.splice(this.voices.indexOf(Hx), 1), Hx.stop(), !0)
      }
    }
  },
  40340: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Sx,
      i: () => Yx
    });
    var Kx = Hx(2888),
      rx = Hx(7234);
    const vx = 1600,
      Bx = 1,
      ox = .08,
      fx = .1,
      cx = 30;
    let Tx = null,
      px = !1,
      hx = !1,
      Px = null,
      Zx = !1;

    function jx(xx) {
      return Math.min(2e4, xx.sampleRate / 2)
    }

    function Yx(xx) {
      if (Zx = xx, xx === hx) return;
      const {
        ctx: Ex,
        masterGain: Hx
      } = rx.howlerOutput;
      if (!Ex || !Hx) return hx = !1, void((0, Kx.q)("audio") && (0, Kx.m)("audio", `water: no audio output yet, not muffled (${xx?"under":"out"})`));
      hx = xx, null !== Px && (clearTimeout(Px), Px = null), Tx && Tx.context === Ex && px || (Tx = Ex.createBiquadFilter(), Tx.type = "lowpass", Tx.Q.value = Bx, px = !1);
      const Yx = Tx.frequency,
        Sx = Ex.currentTime;
      if (Yx.cancelScheduledValues(Sx), xx) return px ? Yx.setValueAtTime(Yx.value, Sx) : (Yx.setValueAtTime(jx(Ex), Sx), Tx.connect(Ex.destination), Hx.connect(Tx), Gx(Hx, Ex.destination), px = !0, (0, Kx.q)("audio") && (0, Kx.m)("audio", `water: low-pass in the graph (context ${Ex.state}, ${Ex.sampleRate} Hz)`)), void Yx.exponentialRampToValueAtTime(vx, Sx + ox);
      Yx.setValueAtTime(Yx.value, Sx), Yx.exponentialRampToValueAtTime(jx(Ex), Sx + fx), Px = setTimeout(dx, 1e3 * fx + cx)
    }

    function Sx() {
      Zx = !1, hx = !1, null !== Px && (clearTimeout(Px), Px = null), dx()
    }

    function dx() {
      if (Px = null, !px || !Tx) return;
      px = !1;
      const {
        masterGain: xx
      } = rx.howlerOutput, Ex = Tx.context;
      xx && xx.context === Ex && (xx.connect(Ex.destination), Gx(xx, Tx)), Tx.disconnect(), (0, Kx.q)("audio") && (0, Kx.m)("audio", "water: low-pass out of the graph")
    }

    function Gx(xx, Ex) {
      try {
        xx.disconnect(Ex)
      } catch {}
    }(0, rx.whenAudioOutput)((function() {
      Zx && Yx(!0)
    }))
  },
  40364: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      h: () => Kx
    });
    class Kx {
      constructor(xx) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = xx
      }
      setMultiplierType(xx, Ex) {
        var Hx;
        this.multipliers[xx] = Ex, null === (Hx = this._onUpdate) || void 0 === Hx || Hx.call(this)
      }
      removeMultiplier(xx) {
        var Ex;
        delete this.multipliers[xx], null === (Ex = this._onUpdate) || void 0 === Ex || Ex.call(this)
      }
      getMultiplierType(xx) {
        return this.multipliers[xx]
      }
      getTotalMultipliedVal() {
        let xx = 1;
        for (const Ex in this.multipliers) xx *= this.multipliers[Ex];
        return xx
      }
    }
    class rx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = xx
      }
      setBooleanType(xx, Ex) {
        const Hx = this._getTotalBooleanVal();
        this.booleans[xx] = !!Ex;
        const Kx = this.getTotalBooleanVal();
        var rx;
        Kx !== Hx && (null === (rx = this._onUpdate) || void 0 === rx || rx.call(this, Kx, this.booleans));
        return Kx
      }
      removeBoolean(xx) {
        const Ex = this._getTotalBooleanVal();
        delete this.booleans[xx];
        const Hx = this._getTotalBooleanVal();
        var Kx;
        null !== Hx && Hx !== Ex && (null === (Kx = this._onUpdate) || void 0 === Kx || Kx.call(this, Hx, this.booleans));
        return null !== Hx && void 0 !== Hx && Hx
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
    class vx extends rx {
      getTotalBooleanVal() {
        const xx = this._getTotalBooleanVal();
        if (null === xx) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return xx
      }
      _getTotalBooleanVal() {
        let xx = !1,
          Ex = !1;
        for (const Hx in this.booleans) xx = !0, Ex ||= this.booleans[Hx];
        return xx ? Ex : null
      }
    }
  },
  40357: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      d: () => rx
    });
    const Kx = 15,
      rx = 3
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);