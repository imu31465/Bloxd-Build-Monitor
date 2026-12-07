export const id = 123;
export const ids = [122, 123];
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);