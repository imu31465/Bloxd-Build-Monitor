export const id = 126;
export const ids = [123, 126];
export const modules = {
  40468: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      recoverAudio: () => Ut
    });
    var Lt = ht(5821),
      Rt = ht(7199),
      At = ht(6644);
    let bt = null;

    function Ut(tt) {
      var pt;
      const ht = Rt.howlerOutput.ctx;
      if (!ht) return;
      if (null === (pt = bt) || void 0 === pt || pt.abort(), bt = null, "hidden" !== document.visibilityState && ("running" === ht.state ? (0, Rt.howlerResumed)() : (0, Rt.resumeHowler)(), tt()), "running" === ht.state) return;
      const Ut = new AbortController;
      bt = Ut;
      const Gt = tt => {
        "running" !== ht.state ? (0, Lt.c)(tt.timeStamp, Rt.resumeHowler) : Ut.abort()
      };
      for (const Lt of At.d) document.addEventListener(Lt, Gt, {
        capture: !0,
        signal: Ut.signal
      });
      ht.addEventListener("statechange", (() => {
        "running" === ht.state && Ut.abort()
      }), {
        signal: Ut.signal
      })
    }
  },
  7199: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Howl: () => Rt.Howl,
      Howler: () => Rt.Howler,
      howlerOutput: () => Gt,
      howlerResumed: () => Bt,
      musicOutput: () => It,
      readyAudioContext: () => Mt,
      resumeHowler: () => Yt,
      whenAudioOutput: () => Kt
    });
    var Lt, Rt = ht(7203),
      At = ht(5821),
      bt = ht(6644);
    const Ut = Rt.Howler,
      Gt = Ut;

    function et() {
      var tt, pt;
      if (Ut.ctx || !Ut.usingWebAudio || "undefined" === typeof AudioContext || !(0, bt.g)()) return;
      const ht = navigator.audioSession;
      let Lt;
      "auto" === (null === ht || void 0 === ht ? void 0 : ht.type) && (ht.type = "ambient");
      try {
        Lt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Rt = Lt.createGain();
      Rt.gain.setValueAtTime(Ut._muted ? 0 : null !== (tt = Ut._volume) && void 0 !== tt ? tt : 1, Lt.currentTime), Rt.connect(Lt.destination), Ut.ctx = Lt, Ut.masterGain = Rt, null === (pt = Ut._setup) || void 0 === pt || pt.call(Ut)
    }
    Ut._mobileUnloaded = !0;
    const kt = Ut.volume.bind(Rt.Howler);
    Ut.volume = function() {
      return et(), kt(...arguments)
    };
    const mt = Ut.mute.bind(Rt.Howler);
    Ut.mute = tt => (et(), mt(tt));
    const Tt = Rt.Howl.prototype,
      Ot = Tt.init;
    Tt.init = function(tt) {
      return et(), Ot.call(this, tt)
    };
    let rt = [];
    const ft = Ut._setup;

    function Kt(tt) {
      Ut.ctx && Ut.masterGain ? tt() : rt.push(tt)
    }

    function it() {
      for (; Ut._html5AudioPool.length < Ut.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Ut._releaseHtml5Audio(tt)
      }
      for (const pt of Ut._howls)
        if (!pt._webAudio)
          for (const ht of pt._getSoundIds()) {
            var tt;
            const Lt = null === (tt = pt._soundById(ht)) || void 0 === tt ? void 0 : tt._node;
            Lt && !Lt._unlocked && (Lt._unlocked = !0, Lt.load())
          }
    }
    Ut._setup = function() {
      if (null === ft || void 0 === ft || ft.call(this), Ut.ctx && Ut.masterGain && rt.length > 0) {
        const pt = rt;
        rt = [];
        for (const ht of pt) try {
          ht()
        } catch (tt) {
          console.error("Audio output waiter failed", tt)
        }
      }
    }, (0, bt.g)() && (Ut._unlockAudio = () => {
      const tt = Ut.ctx;
      if (Ut._audioUnlocked || !tt) return;
      Ut.autoUnlock = !1;
      const pt = tt.createBuffer(1, 1, 22050);
      Ut._scratchBuffer = pt;
      const ht = new AbortController;
      let Lt = "afterPaint";
      const Rt = () => {
          var Lt;
          if (Ut._audioUnlocked) return;
          null === (Lt = Ut._autoResume) || void 0 === Lt || Lt.call(Ut);
          const Rt = tt.createBufferSource();
          Rt.buffer = pt, Rt.connect(tt.destination), Rt.start(0), tt.resume().catch((() => {})), Rt.onended = () => {
            Rt.disconnect(0), Ut._audioUnlocked = !0, ht.abort();
            for (const tt of Ut._howls) tt._emit("unlock")
          }
        },
        Gt = () => {
          it(), Rt()
        },
        et = pt => {
          if (it(), "inTap" === Lt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Rt()
          } else "afterPaint" === Lt && (Lt = "queued", (0, At.c)(pt.timeStamp, (() => {
            Lt = "inTap", Rt()
          })))
        };
      for (const At of ["touchstart", "touchend"]) document.addEventListener(At, Gt, {
        capture: !0,
        signal: ht.signal
      });
      for (const At of bt.c) document.addEventListener(At, et, {
        capture: !0,
        signal: ht.signal
      })
    });
    let qt = 0;
    const ot = null === (Lt = Ut._autoSuspend) || void 0 === Lt ? void 0 : Lt.bind(Rt.Howler);

    function It() {
      Mt();
      const {
        ctx: tt,
        masterGain: pt
      } = Ut;
      return tt && pt ? {
        ctx: tt,
        destination: pt,
        holdAwake: tt => {
          var pt, ht;
          (qt += tt ? 1 : -1, tt) ? null === (pt = Ut._autoResume) || void 0 === pt || pt.call(Ut): null === (ht = Ut._autoSuspend) || void 0 === ht || ht.call(Ut)
        },
        sleep: () => {
          var pt;
          if (qt > 0 || "suspending" === Ut.state || "running" !== tt.state) return;
          Qt(), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut);
          const ht = Ut._suspendTimer;
          if (null === ht || void 0 === ht) return;
          clearTimeout(ht), Ut._suspendTimer = null, Ut.state = "suspending";
          const Lt = () => {
            var tt, pt;
            (Ut.state = "suspended", Ut._resumeAfterSuspend) && (delete Ut._resumeAfterSuspend, null === (tt = Ut._autoResume) || void 0 === tt || tt.call(Ut), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut))
          };
          tt.suspend().then(Lt, Lt)
        },
        wake: Yt
      } : null
    }

    function Qt() {
      Ut._suspendTimer && (clearTimeout(Ut._suspendTimer), Ut._suspendTimer = null)
    }

    function Yt() {
      const tt = Ut.ctx;
      if (tt && "running" !== tt.state) {
        if ("suspending" === Ut.state) return Ut._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
        Qt(), tt.resume().then(Dt, (() => {}))
      }
    }

    function Bt() {
      "suspending" !== Ut.state ? Dt() : Ut._resumeAfterSuspend = !0
    }

    function Dt() {
      var tt;
      Ut.state = "running";
      for (const pt of Ut._howls) pt._emit("resume");
      null === (tt = Ut._autoSuspend) || void 0 === tt || tt.call(Ut)
    }

    function Mt() {
      var tt;
      (Ut.volume(), Ut.ctx && Ut.autoUnlock) && (null === (tt = Ut._unlockAudio) || void 0 === tt || tt.call(Ut))
    }
    ot && (Ut._autoSuspend = () => qt > 0 ? Rt.Howler : ot())
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);