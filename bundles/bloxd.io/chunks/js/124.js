export const id = 124;
export const ids = [122, 123, 124];
export const modules = {
  39790: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      countDecodesAs: () => sx,
      decodedAudio: () => ax
    });
    var Zx = gx(5082),
      Px = gx(6900);
    const Ux = Px.Howler,
      bx = new Map;
    let Fx = 0;
    const fx = {
        song: 0,
        sound: 0
      },
      zx = new WeakMap,
      kx = new WeakSet;

    function sx(xx, px) {
      return zx.set(xx, px), xx
    }

    function ax() {
      return {
        bytes: Fx,
        songsDecoded: fx.song,
        soundsDecoded: fx.sound
      }
    }

    function wx(xx) {
      if (kx.has(xx)) return;
      kx.add(xx);
      const px = 1 === xx.decodeAudioData.length,
        gx = xx.decodeAudioData.bind(xx);
      xx.decodeAudioData = (xx, Zx, Px) => {
        const kx = xx => {
          const px = Ux._howls.filter((xx => "loaded" !== xx._state));
          try {
            null === Zx || void 0 === Zx || Zx(xx)
          } finally {
            const gx = px.find((xx => "loaded" === xx._state));
            void 0 !== gx && "string" === typeof gx._src && function(xx, px, gx) {
              var Zx;
              Fx += gx - (null !== (Zx = bx.get(px)) && void 0 !== Zx ? Zx : 0), bx.set(px, gx);
              const Px = zx.get(xx);
              void 0 !== Px && fx[Px]++
            }(gx, gx._src, xx.length * xx.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return xx
        };
        if (!px) return gx(xx, kx, Px);
        const sx = gx(xx).then(kx);
        return sx.catch((xx => {
          null === Px || void 0 === Px || Px(xx)
        })), sx
      }
    }(0, Zx.f)(ax);
    const Nx = Px.Howl.prototype,
      lx = Nx.init;
    Nx.init = function(xx) {
      return Px.Howler.volume(), Ux.ctx && wx(Ux.ctx), lx.call(this, xx)
    };
    const Ix = Nx.unload;
    Nx.unload = function() {
      const xx = this._src,
        px = Ix.call(this);
      if ("string" !== typeof xx) return px;
      const gx = bx.get(xx);
      return void 0 !== gx && function(xx) {
        return !Ux._howls.some((px => px._src === xx || "string" === typeof px._src && xx.indexOf(px._src) >= 0))
      }(xx) && (bx.delete(xx), Fx -= gx), px
    }
  },
  39824: (xx, px, gx) => {
    async function Zx(xx) {
      const px = await fetch(xx, {
        priority: "low"
      });
      if (!px.ok) throw new Error(`Fetching ${xx} failed: HTTP ${px.status}`);
      const gx = px.body.getReader();
      for (; !(await gx.read()).done;);
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  6900: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Howl: () => Px.Howl,
      Howler: () => Px.Howler,
      howlerOutput: () => fx,
      howlerResumed: () => nx,
      musicOutput: () => Yx,
      readyAudioContext: () => Lx,
      resumeHowler: () => hx,
      whenAudioOutput: () => Ix
    });
    var Zx, Px = gx(6906),
      Ux = gx(5493),
      bx = gx(6272);
    const Fx = Px.Howler,
      fx = Fx;

    function zx() {
      var xx, px;
      if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
      const gx = navigator.audioSession;
      let Zx;
      "auto" === (null === gx || void 0 === gx ? void 0 : gx.type) && (gx.type = "ambient");
      try {
        Zx = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Px = Zx.createGain();
      Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
    }
    Fx._mobileUnloaded = !0;
    const kx = Fx.volume.bind(Px.Howler);
    Fx.volume = function() {
      return zx(), kx(...arguments)
    };
    const sx = Fx.mute.bind(Px.Howler);
    Fx.mute = xx => (zx(), sx(xx));
    const ax = Px.Howl.prototype,
      wx = ax.init;
    ax.init = function(xx) {
      return zx(), wx.call(this, xx)
    };
    let Nx = [];
    const lx = Fx._setup;

    function Ix(xx) {
      Fx.ctx && Fx.masterGain ? xx() : Nx.push(xx)
    }

    function cx() {
      for (; Fx._html5AudioPool.length < Fx.html5PoolSize;) {
        const xx = new Audio;
        xx._unlocked = !0, Fx._releaseHtml5Audio(xx)
      }
      for (const px of Fx._howls)
        if (!px._webAudio)
          for (const gx of px._getSoundIds()) {
            var xx;
            const Zx = null === (xx = px._soundById(gx)) || void 0 === xx ? void 0 : xx._node;
            Zx && !Zx._unlocked && (Zx._unlocked = !0, Zx.load())
          }
    }
    Fx._setup = function() {
      if (null === lx || void 0 === lx || lx.call(this), Fx.ctx && Fx.masterGain && Nx.length > 0) {
        const px = Nx;
        Nx = [];
        for (const gx of px) try {
          gx()
        } catch (xx) {
          console.error("Audio output waiter failed", xx)
        }
      }
    }, (0, bx.f)() && (Fx._unlockAudio = () => {
      const xx = Fx.ctx;
      if (Fx._audioUnlocked || !xx) return;
      Fx.autoUnlock = !1;
      const px = xx.createBuffer(1, 1, 22050);
      Fx._scratchBuffer = px;
      const gx = new AbortController;
      let Zx = "afterPaint";
      const Px = () => {
          var Zx;
          if (Fx._audioUnlocked) return;
          null === (Zx = Fx._autoResume) || void 0 === Zx || Zx.call(Fx);
          const Px = xx.createBufferSource();
          Px.buffer = px, Px.connect(xx.destination), Px.start(0), xx.resume().catch((() => {})), Px.onended = () => {
            Px.disconnect(0), Fx._audioUnlocked = !0, gx.abort();
            for (const xx of Fx._howls) xx._emit("unlock")
          }
        },
        fx = () => {
          cx(), Px()
        },
        zx = px => {
          if (cx(), "inTap" === Zx) {
            if ("running" === xx.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Px()
          } else "afterPaint" === Zx && (Zx = "queued", (0, Ux.c)(px.timeStamp, (() => {
            Zx = "inTap", Px()
          })))
        };
      for (const Ux of ["touchstart", "touchend"]) document.addEventListener(Ux, fx, {
        capture: !0,
        signal: gx.signal
      });
      for (const Ux of bx.b) document.addEventListener(Ux, zx, {
        capture: !0,
        signal: gx.signal
      })
    });
    let vx = 0;
    const dx = null === (Zx = Fx._autoSuspend) || void 0 === Zx ? void 0 : Zx.bind(Px.Howler);

    function Yx() {
      Lx();
      const {
        ctx: xx,
        masterGain: px
      } = Fx;
      return xx && px ? {
        ctx: xx,
        destination: px,
        holdAwake: xx => {
          var px, gx;
          (vx += xx ? 1 : -1, xx) ? null === (px = Fx._autoResume) || void 0 === px || px.call(Fx): null === (gx = Fx._autoSuspend) || void 0 === gx || gx.call(Fx)
        },
        sleep: () => {
          var px;
          if (vx > 0 || "suspending" === Fx.state || "running" !== xx.state) return;
          qx(), null === (px = Fx._autoSuspend) || void 0 === px || px.call(Fx);
          const gx = Fx._suspendTimer;
          if (null === gx || void 0 === gx) return;
          clearTimeout(gx), Fx._suspendTimer = null, Fx.state = "suspending";
          const Zx = () => {
            var xx, px;
            (Fx.state = "suspended", Fx._resumeAfterSuspend) && (delete Fx._resumeAfterSuspend, null === (xx = Fx._autoResume) || void 0 === xx || xx.call(Fx), null === (px = Fx._autoSuspend) || void 0 === px || px.call(Fx))
          };
          xx.suspend().then(Zx, Zx)
        },
        wake: hx
      } : null
    }

    function qx() {
      Fx._suspendTimer && (clearTimeout(Fx._suspendTimer), Fx._suspendTimer = null)
    }

    function hx() {
      const xx = Fx.ctx;
      if (xx && "running" !== xx.state) {
        if ("suspending" === Fx.state) return Fx._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
        qx(), xx.resume().then(ox, (() => {}))
      }
    }

    function nx() {
      "suspending" !== Fx.state ? ox() : Fx._resumeAfterSuspend = !0
    }

    function ox() {
      var xx;
      Fx.state = "running";
      for (const px of Fx._howls) px._emit("resume");
      null === (xx = Fx._autoSuspend) || void 0 === xx || xx.call(Fx)
    }

    function Lx() {
      var xx;
      (Fx.volume(), Fx.ctx && Fx.autoUnlock) && (null === (xx = Fx._unlockAudio) || void 0 === xx || xx.call(Fx))
    }
    dx && (Fx._autoSuspend = () => vx > 0 ? Px.Howler : dx())
  },
  39817: (xx, px, gx) => {
    function Zx(xx, px) {
      let {
        afterJoin: gx,
        joining: Zx,
        idle: Px,
        fetchFile: Ux,
        Fx: bx = () => !1
      } = px;
      const Fx = px => {
        px >= xx.length || bx() || gx((() => {
          Px((() => {
            bx() || (Zx() ? Fx(px) : Ux(xx[px]).catch((() => {})).finally((() => {
              Fx(px + 1)
            })))
          }))
        }))
      };
      Fx(0)
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  39815: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    const Zx = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39833: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Fx,
      h: () => bx
    });
    const Zx = 4;
    let Px = null;

    function Ux(xx) {
      return Px = xx, () => {
        Px === xx && (Px = null)
      }
    }

    function bx() {
      return null !== Px
    }

    function Fx(xx, px, gx, Ux) {
      const bx = function(xx, px) {
        return "randomCannon" === xx || "randomFirecracker" === xx ? "explosion" : xx.startsWith("gun") ? /_shot_|^headshot/.test(px) ? "combat" : null : xx.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(px) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(px) ? "container" : null
      }(xx, px);
      if (null === bx || !Px) return;
      gx * gx + Ux * Ux >= Zx && Px(bx, Math.PI / 2 - Math.atan2(Ux, gx))
    }
  },
  39819: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      f: () => sx
    });
    var Zx = gx(24),
      Px = gx(39782),
      Ux = gx(1279),
      bx = gx(39824),
      Fx = gx(6900),
      fx = gx(943),
      zx = gx(39817);
    const kx = {
        afterJoin: xx => {
          (0, Ux.c)(Zx.e.get("gameState"), xx)
        },
        joining: () => (0, Ux.e)(Zx.e.get("gameState")),
        idle: fx.e
      },
      sx = function(xx) {
        const px = new Set,
          gx = new Set,
          Zx = px => px.flatMap((px => {
            const gx = (Zx = (0, Px.w)(px).src, Ux = xx.canPlay, Zx.find((xx => {
              var px;
              const gx = null === (px = /\.([^.]+)$/.exec(xx.split("?", 1)[0])) || void 0 === px ? void 0 : px[1];
              return void 0 !== gx && Ux(gx.toLowerCase())
            })));
            var Zx, Ux;
            return void 0 === gx ? [] : [gx]
          }));
        return Ux => {
          var bx;
          const Fx = (0, Px.l)(Ux),
            fx = [];
          px.has(Fx) || (px.add(Fx), fx.push(...Zx((0, Px.n)(Fx).filter((xx => xx !== Ux)))));
          const [kx, sx] = null !== (bx = [...Px.d].find((xx => {
            let [, px] = xx;
            return px.includes(Fx)
          }))) && void 0 !== bx ? bx : [void 0, []];
          if (void 0 !== kx && !gx.has(kx)) {
            gx.add(kx);
            for (const xx of sx) px.has(xx) || (px.add(xx), fx.push(...Zx((0, Px.n)(xx))))
          }
          fx.length > 0 && (0, zx.b)(fx, xx)
        }
      }({
        ...kx,
        fetchFile: bx.b,
        canPlay: xx => !!Fx.Howler.codecs(xx)
      })
  },
  39836: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      f: () => kx
    });
    var Zx = gx(6900),
      Px = gx(943);
    const Ux = {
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
      bx = 2.2,
      Fx = new Map,
      fx = new WeakMap;

    function zx(xx, px, gx) {
      var Px;
      const Ux = xx,
        bx = Ux._webAudio ? null === (Px = Ux._soundById(px)) || void 0 === Px ? void 0 : Px._node : void 0,
        {
          ctx: Fx,
          masterGain: zx
        } = Zx.howlerOutput;
      if (!bx || !Fx || !zx) return;
      const kx = fx.get(bx);
      if ((null === kx || void 0 === kx ? void 0 : kx.id) === px && kx.muffle === gx) return;
      if (kx && sx(bx, kx), null === gx) return;
      const wx = ax(Fx, zx, gx);
      bx.disconnect(zx), bx.connect(wx);
      const Nx = () => {
        const xx = fx.get(bx);
        (null === xx || void 0 === xx ? void 0 : xx.id) === px && sx(bx, xx)
      };
      fx.set(bx, {
        howl: Ux,
        id: px,
        muffle: gx,
        restore: Nx,
        input: wx,
        masterGain: zx
      }), Ux.once("stop", Nx, px), Ux.loop(px) || Ux.once("end", Nx, px)
    }

    function kx(xx) {
      (0, Zx.whenAudioOutput)((() => {
        (0, Px.e)((() => {
          const {
            ctx: px,
            masterGain: gx
          } = Zx.howlerOutput;
          px && gx && ax(px, gx, xx)
        }))
      }))
    }

    function sx(xx, px) {
      let {
        howl: gx,
        id: Zx,
        restore: Px,
        input: Ux,
        masterGain: bx
      } = px;
      gx.off("stop", Px, Zx), gx.off("end", Px, Zx), fx.delete(xx), xx.disconnect(Ux), xx.connect(bx)
    }

    function ax(xx, px, gx) {
      const Zx = Fx.get(gx);
      if ((null === Zx || void 0 === Zx ? void 0 : Zx.context) === xx) return Zx;
      const {
        hz: Px,
        dry: fx,
        wet: zx
      } = Ux[gx], kx = xx.createBiquadFilter();
      kx.type = "lowpass", kx.frequency.value = Px;
      const sx = xx.createGain();
      if (sx.gain.value = fx, kx.connect(sx).connect(px), zx > 0) {
        const gx = xx.createConvolver();
        gx.buffer = function(xx) {
          const px = Math.round(bx * xx.sampleRate),
            gx = xx.createBuffer(2, px, xx.sampleRate);
          for (let Zx = 0; Zx < 2; Zx++) {
            const xx = gx.getChannelData(Zx);
            for (let gx = 0; gx < px; gx++) xx[gx] = (2 * Math.random() - 1) * (1 - gx / px) ** 3
          }
          return gx
        }(xx);
        const Zx = xx.createGain();
        Zx.gain.value = zx, kx.connect(gx).connect(Zx).connect(px)
      }
      return Fx.set(gx, kx), kx
    }
  },
  39806: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Px,
      h: () => Zx
    });

    function Zx(xx) {
      return xx.replace(/[_\-\s]*\d+$/, "") || xx
    }

    function Px(xx, px, gx) {
      return gx <= 0 ? 0 : xx * gx / Math.max(px, gx)
    }

    function Ux(xx, px) {
      const gx = xx.getDurationMs();
      return gx > 0 ? xx.loudness * Math.max(0, 1 - (px - xx.startMs) / gx) : 0
    }
    class bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = xx, this.maxPerGroup = px, this.voices = []
      }
      admit(xx) {
        if (this.voices = this.voices.filter((xx => xx.isAlive())), null !== xx.group) {
          const px = this.voices.filter((px => px.group === xx.group));
          if (px.length >= this.maxPerGroup && !this.dropLeastWorth(px, xx)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, xx)) && (this.voices.push(xx), !0)
      }
      dropLeastWorth(xx, px) {
        let gx = null,
          Zx = 1 / 0;
        for (const Px of xx) {
          if (!Px.canStop()) continue;
          const xx = Ux(Px, px.startMs);
          xx < Zx && (gx = Px, Zx = xx)
        }
        return !(!gx || px.loudness < Zx) && (this.voices.splice(this.voices.indexOf(gx), 1), gx.stop(), !0)
      }
    }
  },
  39831: (xx, px, gx) => {
    gx.d(px, {
      c: () => cx,
      d: () => Ix
    });
    var Zx = gx(4468),
      Px = gx(6900);
    const Ux = 1600,
      bx = 1,
      Fx = .08,
      fx = .1,
      zx = 30;
    let kx = null,
      sx = !1,
      ax = !1,
      wx = null,
      Nx = !1;

    function lx(xx) {
      return Math.min(2e4, xx.sampleRate / 2)
    }

    function Ix(xx) {
      if (Nx = xx, xx === ax) return;
      const {
        ctx: px,
        masterGain: gx
      } = Px.howlerOutput;
      if (!px || !gx) return ax = !1, void((0, Zx.k)("audio") && (0, Zx.i)("audio", `water: no audio output yet, not muffled (${xx?"under":"out"})`));
      ax = xx, null !== wx && (clearTimeout(wx), wx = null), kx && kx.context === px && sx || (kx = px.createBiquadFilter(), kx.type = "lowpass", kx.Q.value = bx, sx = !1);
      const Ix = kx.frequency,
        cx = px.currentTime;
      if (Ix.cancelScheduledValues(cx), xx) return sx ? Ix.setValueAtTime(Ix.value, cx) : (Ix.setValueAtTime(lx(px), cx), kx.connect(px.destination), gx.connect(kx), dx(gx, px.destination), sx = !0, (0, Zx.k)("audio") && (0, Zx.i)("audio", `water: low-pass in the graph (context ${px.state}, ${px.sampleRate} Hz)`)), void Ix.exponentialRampToValueAtTime(Ux, cx + Fx);
      Ix.setValueAtTime(Ix.value, cx), Ix.exponentialRampToValueAtTime(lx(px), cx + fx), wx = setTimeout(vx, 1e3 * fx + zx)
    }

    function cx() {
      Nx = !1, ax = !1, null !== wx && (clearTimeout(wx), wx = null), vx()
    }

    function vx() {
      if (wx = null, !sx || !kx) return;
      sx = !1;
      const {
        masterGain: xx
      } = Px.howlerOutput, px = kx.context;
      xx && xx.context === px && (xx.connect(px.destination), dx(xx, kx)), kx.disconnect(), (0, Zx.k)("audio") && (0, Zx.i)("audio", "water: low-pass out of the graph")
    }

    function dx(xx, px) {
      try {
        xx.disconnect(px)
      } catch {}
    }(0, Px.whenAudioOutput)((function() {
      Nx && Ix(!0)
    }))
  },
  39846: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      i: () => bx,
      m: () => Zx
    });
    class Zx {
      constructor(xx) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = xx
      }
      setMultiplierType(xx, px) {
        var gx;
        this.multipliers[xx] = px, null === (gx = this._onUpdate) || void 0 === gx || gx.call(this)
      }
      removeMultiplier(xx) {
        var px;
        delete this.multipliers[xx], null === (px = this._onUpdate) || void 0 === px || px.call(this)
      }
      getMultiplierType(xx) {
        return this.multipliers[xx]
      }
      getTotalMultipliedVal() {
        let xx = 1;
        for (const px in this.multipliers) xx *= this.multipliers[px];
        return xx
      }
    }
    class Px {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = xx
      }
      setBooleanType(xx, px) {
        const gx = this._getTotalBooleanVal();
        this.booleans[xx] = !!px;
        const Zx = this.getTotalBooleanVal();
        var Px;
        Zx !== gx && (null === (Px = this._onUpdate) || void 0 === Px || Px.call(this, Zx, this.booleans));
        return Zx
      }
      removeBoolean(xx) {
        const px = this._getTotalBooleanVal();
        delete this.booleans[xx];
        const gx = this._getTotalBooleanVal();
        var Zx;
        null !== gx && gx !== px && (null === (Zx = this._onUpdate) || void 0 === Zx || Zx.call(this, gx, this.booleans));
        return null !== gx && void 0 !== gx && gx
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
    class Ux extends Px {
      getTotalBooleanVal() {
        const xx = this._getTotalBooleanVal();
        if (null === xx) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return xx
      }
      _getTotalBooleanVal() {
        let xx = !1,
          px = !0;
        for (const gx in this.booleans) xx = !0, px &&= this.booleans[gx];
        return xx ? px : null
      }
    }
    class bx extends Px {
      getTotalBooleanVal() {
        const xx = this._getTotalBooleanVal();
        if (null === xx) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return xx
      }
      _getTotalBooleanVal() {
        let xx = !1,
          px = !1;
        for (const gx in this.booleans) xx = !0, px ||= this.booleans[gx];
        return xx ? px : null
      }
    }
  },
  39840: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      d: () => Zx,
      h: () => Px
    });
    const Zx = 15,
      Px = 3,
      Ux = 30
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);