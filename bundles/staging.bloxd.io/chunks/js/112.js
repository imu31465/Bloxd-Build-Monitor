export const id = 112;
export const ids = [111, 112];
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);