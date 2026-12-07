export const id = 123;
export const ids = [122, 123];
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
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);