export const id = 125;
export const ids = [122, 125];
export const modules = {
  39894: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      recoverAudio: () => rb
    });
    var Yb = Qb(5503),
      Vb = Qb(6887),
      Hb = Qb(6276);
    let Sb = null;

    function rb(bb) {
      var Lb;
      const Qb = Vb.howlerOutput.ctx;
      if (!Qb) return;
      if (null === (Lb = Sb) || void 0 === Lb || Lb.abort(), Sb = null, "hidden" !== document.visibilityState && ("running" === Qb.state ? (0, Vb.howlerResumed)() : (0, Vb.resumeHowler)(), bb()), "running" === Qb.state) return;
      const rb = new AbortController;
      Sb = rb;
      const fb = bb => {
        "running" !== Qb.state ? (0, Yb.e)(bb.timeStamp, Vb.resumeHowler) : rb.abort()
      };
      for (const Yb of Hb.c) document.addEventListener(Yb, fb, {
        capture: !0,
        signal: rb.signal
      });
      Qb.addEventListener("statechange", (() => {
        "running" === Qb.state && rb.abort()
      }), {
        signal: rb.signal
      })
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