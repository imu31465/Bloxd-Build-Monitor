export const id = 129;
export const ids = [127, 129];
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);