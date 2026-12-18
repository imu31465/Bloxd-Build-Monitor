export const id = 136;
export const ids = [134, 136];
export const modules = {
  38486: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      countDecodesAs: () => xe,
      decodedAudio: () => Re
    });
    var Me = Ne(6032),
      qe = Ne(7918);
    const ye = qe.Howler,
      Ye = new Map;
    let te = 0;
    const le = {
        song: 0,
        sound: 0
      },
      se = new WeakMap,
      Qe = new WeakSet;

    function xe(ee, Pe) {
      return se.set(ee, Pe), ee
    }

    function Re() {
      return {
        bytes: te,
        songsDecoded: le.song,
        soundsDecoded: le.sound
      }
    }

    function Le(ee) {
      if (Qe.has(ee)) return;
      Qe.add(ee);
      const Pe = 1 === ee.decodeAudioData.length,
        Ne = ee.decodeAudioData.bind(ee);
      ee.decodeAudioData = (ee, Me, qe) => {
        const Qe = ee => {
          const Pe = ye._howls.filter((ee => "loaded" !== ee._state));
          try {
            null === Me || void 0 === Me || Me(ee)
          } finally {
            const Ne = Pe.find((ee => "loaded" === ee._state));
            void 0 !== Ne && "string" === typeof Ne._src && function(ee, Pe, Ne) {
              var Me;
              te += Ne - (null !== (Me = Ye.get(Pe)) && void 0 !== Me ? Me : 0), Ye.set(Pe, Ne);
              const qe = se.get(ee);
              void 0 !== qe && le[qe]++
            }(Ne, Ne._src, ee.length * ee.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ee
        };
        if (!Pe) return Ne(ee, Qe, qe);
        const xe = Ne(ee).then(Qe);
        return xe.catch((ee => {
          null === qe || void 0 === qe || qe(ee)
        })), xe
      }
    }(0, Me.d)(Re);
    const me = qe.Howl.prototype,
      he = me.init;
    me.init = function(ee) {
      return qe.Howler.volume(), ye.ctx && Le(ye.ctx), he.call(this, ee)
    };
    const ue = me.unload;
    me.unload = function() {
      const ee = this._src,
        Pe = ue.call(this);
      if ("string" !== typeof ee) return Pe;
      const Ne = Ye.get(ee);
      return void 0 !== Ne && function(ee) {
        return !ye._howls.some((Pe => Pe._src === ee || "string" === typeof Pe._src && ee.indexOf(Pe._src) >= 0))
      }(ee) && (Ye.delete(ee), te -= Ne), Pe
    }
  },
  7918: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      Howl: () => qe.Howl,
      Howler: () => qe.Howler,
      howlerOutput: () => le,
      howlerResumed: () => Ze,
      musicOutput: () => Ve,
      readyAudioContext: () => Ke,
      resumeHowler: () => Se,
      whenAudioOutput: () => ue
    });
    var Me, qe = Ne(7924),
      ye = Ne(2187),
      Ye = Ne(7276);
    const te = qe.Howler,
      le = te;

    function se() {
      var ee, Pe;
      if (te.ctx || !te.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ye.k)()) return;
      const Ne = navigator.audioSession;
      let Me;
      "auto" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && (Ne.type = "ambient");
      try {
        Me = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const qe = Me.createGain();
      qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
    }
    te._mobileUnloaded = !0;
    const Qe = te.volume.bind(qe.Howler);
    te.volume = function() {
      return se(), Qe(...arguments)
    };
    const xe = te.mute.bind(qe.Howler);
    te.mute = ee => (se(), xe(ee));
    const Re = qe.Howl.prototype,
      Le = Re.init;
    Re.init = function(ee) {
      return se(), Le.call(this, ee)
    };
    let me = [];
    const he = te._setup;

    function ue(ee) {
      te.ctx && te.masterGain ? ee() : me.push(ee)
    }

    function He() {
      for (; te._html5AudioPool.length < te.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, te._releaseHtml5Audio(ee)
      }
      for (const Pe of te._howls)
        if (!Pe._webAudio)
          for (const Ne of Pe._getSoundIds()) {
            var ee;
            const Me = null === (ee = Pe._soundById(Ne)) || void 0 === ee ? void 0 : ee._node;
            Me && !Me._unlocked && (Me._unlocked = !0, Me.load())
          }
    }
    te._setup = function() {
      if (null === he || void 0 === he || he.call(this), te.ctx && te.masterGain && me.length > 0) {
        const Pe = me;
        me = [];
        for (const Ne of Pe) try {
          Ne()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Ye.k)() && (te._unlockAudio = () => {
      const ee = te.ctx;
      if (te._audioUnlocked || !ee) return;
      te.autoUnlock = !1;
      const Pe = ee.createBuffer(1, 1, 22050);
      te._scratchBuffer = Pe;
      const Ne = new AbortController;
      let Me = "afterPaint";
      const qe = () => {
          var Me;
          if (te._audioUnlocked) return;
          null === (Me = te._autoResume) || void 0 === Me || Me.call(te);
          const qe = ee.createBufferSource();
          qe.buffer = Pe, qe.connect(ee.destination), qe.start(0), ee.resume().catch((() => {})), qe.onended = () => {
            qe.disconnect(0), te._audioUnlocked = !0, Ne.abort();
            for (const ee of te._howls) ee._emit("unlock")
          }
        },
        le = () => {
          He(), qe()
        },
        se = Pe => {
          if (He(), "inTap" === Me) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qe()
          } else "afterPaint" === Me && (Me = "queued", (0, ye.d)(Pe.timeStamp, (() => {
            Me = "inTap", qe()
          })))
        };
      for (const ye of ["touchstart", "touchend"]) document.addEventListener(ye, le, {
        capture: !0,
        signal: Ne.signal
      });
      for (const ye of Ye.e) document.addEventListener(ye, se, {
        capture: !0,
        signal: Ne.signal
      })
    });
    let Xe = 0;
    const de = null === (Me = te._autoSuspend) || void 0 === Me ? void 0 : Me.bind(qe.Howler);

    function Ve() {
      Ke();
      const {
        ctx: ee,
        masterGain: Pe
      } = te;
      return ee && Pe ? {
        ctx: ee,
        destination: Pe,
        holdAwake: ee => {
          var Pe, Ne;
          (Xe += ee ? 1 : -1, ee) ? null === (Pe = te._autoResume) || void 0 === Pe || Pe.call(te): null === (Ne = te._autoSuspend) || void 0 === Ne || Ne.call(te)
        },
        sleep: () => {
          var Pe;
          if (Xe > 0 || "suspending" === te.state || "running" !== ee.state) return;
          Fe(), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te);
          const Ne = te._suspendTimer;
          if (null === Ne || void 0 === Ne) return;
          clearTimeout(Ne), te._suspendTimer = null, te.state = "suspending";
          const Me = () => {
            var ee, Pe;
            (te.state = "suspended", te._resumeAfterSuspend) && (delete te._resumeAfterSuspend, null === (ee = te._autoResume) || void 0 === ee || ee.call(te), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te))
          };
          ee.suspend().then(Me, Me)
        },
        wake: Se
      } : null
    }

    function Fe() {
      te._suspendTimer && (clearTimeout(te._suspendTimer), te._suspendTimer = null)
    }

    function Se() {
      const ee = te.ctx;
      if (ee && "running" !== ee.state) {
        if ("suspending" === te.state) return te._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
        Fe(), ee.resume().then(je, (() => {}))
      }
    }

    function Ze() {
      "suspending" !== te.state ? je() : te._resumeAfterSuspend = !0
    }

    function je() {
      var ee;
      te.state = "running";
      for (const Pe of te._howls) Pe._emit("resume");
      null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
    }

    function Ke() {
      var ee;
      (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
    }
    de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
      console.error("Button click sound failed to load", ee)
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);