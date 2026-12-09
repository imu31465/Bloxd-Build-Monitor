export const id = 124;
export const ids = [123, 124];
export const modules = {
  39989: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      countDecodesAs: () => Ke,
      decodedAudio: () => ie
    });
    var le = je(5184),
      Me = je(6908);
    const ae = Me.Howler,
      Re = new Map;
    let ne = 0;
    const Ye = {
        song: 0,
        sound: 0
      },
      re = new WeakMap,
      oe = new WeakSet;

    function Ke(ee, Qe) {
      return re.set(ee, Qe), ee
    }

    function ie() {
      return {
        bytes: ne,
        songsDecoded: Ye.song,
        soundsDecoded: Ye.sound
      }
    }

    function Ae(ee) {
      if (oe.has(ee)) return;
      oe.add(ee);
      const Qe = 1 === ee.decodeAudioData.length,
        je = ee.decodeAudioData.bind(ee);
      ee.decodeAudioData = (ee, le, Me) => {
        const oe = ee => {
          const Qe = ae._howls.filter((ee => "loaded" !== ee._state));
          try {
            null === le || void 0 === le || le(ee)
          } finally {
            const je = Qe.find((ee => "loaded" === ee._state));
            void 0 !== je && "string" === typeof je._src && function(ee, Qe, je) {
              var le;
              ne += je - (null !== (le = Re.get(Qe)) && void 0 !== le ? le : 0), Re.set(Qe, je);
              const Me = re.get(ee);
              void 0 !== Me && Ye[Me]++
            }(je, je._src, ee.length * ee.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ee
        };
        if (!Qe) return je(ee, oe, Me);
        const Ke = je(ee).then(oe);
        return Ke.catch((ee => {
          null === Me || void 0 === Me || Me(ee)
        })), Ke
      }
    }(0, le.h)(ie);
    const we = Me.Howl.prototype,
      fe = we.init;
    we.init = function(ee) {
      return Me.Howler.volume(), ae.ctx && Ae(ae.ctx), fe.call(this, ee)
    };
    const Ne = we.unload;
    we.unload = function() {
      const ee = this._src,
        Qe = Ne.call(this);
      if ("string" !== typeof ee) return Qe;
      const je = Re.get(ee);
      return void 0 !== je && function(ee) {
        return !ae._howls.some((Qe => Qe._src === ee || "string" === typeof Qe._src && ee.indexOf(Qe._src) >= 0))
      }(ee) && (Re.delete(ee), ne -= je), Qe
    }
  },
  6908: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Howl: () => Me.Howl,
      Howler: () => Me.Howler,
      howlerOutput: () => Ye,
      howlerResumed: () => he,
      musicOutput: () => ce,
      readyAudioContext: () => Fe,
      resumeHowler: () => Se,
      whenAudioOutput: () => Ne
    });
    var le, Me = je(6913),
      ae = je(5582),
      Re = je(6332);
    const ne = Me.Howler,
      Ye = ne;

    function re() {
      var ee, Qe;
      if (ne.ctx || !ne.usingWebAudio || "undefined" === typeof AudioContext || !(0, Re.l)()) return;
      const je = navigator.audioSession;
      let le;
      "auto" === (null === je || void 0 === je ? void 0 : je.type) && (je.type = "ambient");
      try {
        le = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Me = le.createGain();
      Me.gain.setValueAtTime(ne._muted ? 0 : null !== (ee = ne._volume) && void 0 !== ee ? ee : 1, le.currentTime), Me.connect(le.destination), ne.ctx = le, ne.masterGain = Me, null === (Qe = ne._setup) || void 0 === Qe || Qe.call(ne)
    }
    ne._mobileUnloaded = !0;
    const oe = ne.volume.bind(Me.Howler);
    ne.volume = function() {
      return re(), oe(...arguments)
    };
    const Ke = ne.mute.bind(Me.Howler);
    ne.mute = ee => (re(), Ke(ee));
    const ie = Me.Howl.prototype,
      Ae = ie.init;
    ie.init = function(ee) {
      return re(), Ae.call(this, ee)
    };
    let we = [];
    const fe = ne._setup;

    function Ne(ee) {
      ne.ctx && ne.masterGain ? ee() : we.push(ee)
    }

    function Pe() {
      for (; ne._html5AudioPool.length < ne.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, ne._releaseHtml5Audio(ee)
      }
      for (const Qe of ne._howls)
        if (!Qe._webAudio)
          for (const je of Qe._getSoundIds()) {
            var ee;
            const le = null === (ee = Qe._soundById(je)) || void 0 === ee ? void 0 : ee._node;
            le && !le._unlocked && (le._unlocked = !0, le.load())
          }
    }
    ne._setup = function() {
      if (null === fe || void 0 === fe || fe.call(this), ne.ctx && ne.masterGain && we.length > 0) {
        const Qe = we;
        we = [];
        for (const je of Qe) try {
          je()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Re.l)() && (ne._unlockAudio = () => {
      const ee = ne.ctx;
      if (ne._audioUnlocked || !ee) return;
      ne.autoUnlock = !1;
      const Qe = ee.createBuffer(1, 1, 22050);
      ne._scratchBuffer = Qe;
      const je = new AbortController;
      let le = "afterPaint";
      const Me = () => {
          var le;
          if (ne._audioUnlocked) return;
          null === (le = ne._autoResume) || void 0 === le || le.call(ne);
          const Me = ee.createBufferSource();
          Me.buffer = Qe, Me.connect(ee.destination), Me.start(0), ee.resume().catch((() => {})), Me.onended = () => {
            Me.disconnect(0), ne._audioUnlocked = !0, je.abort();
            for (const ee of ne._howls) ee._emit("unlock")
          }
        },
        Ye = () => {
          Pe(), Me()
        },
        re = Qe => {
          if (Pe(), "inTap" === le) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Me()
          } else "afterPaint" === le && (le = "queued", (0, ae.b)(Qe.timeStamp, (() => {
            le = "inTap", Me()
          })))
        };
      for (const ae of ["touchstart", "touchend"]) document.addEventListener(ae, Ye, {
        capture: !0,
        signal: je.signal
      });
      for (const ae of Re.e) document.addEventListener(ae, re, {
        capture: !0,
        signal: je.signal
      })
    });
    let me = 0;
    const pe = null === (le = ne._autoSuspend) || void 0 === le ? void 0 : le.bind(Me.Howler);

    function ce() {
      Fe();
      const {
        ctx: ee,
        masterGain: Qe
      } = ne;
      return ee && Qe ? {
        ctx: ee,
        destination: Qe,
        holdAwake: ee => {
          var Qe, je;
          (me += ee ? 1 : -1, ee) ? null === (Qe = ne._autoResume) || void 0 === Qe || Qe.call(ne): null === (je = ne._autoSuspend) || void 0 === je || je.call(ne)
        },
        sleep: () => {
          var Qe;
          if (me > 0 || "suspending" === ne.state || "running" !== ee.state) return;
          ve(), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne);
          const je = ne._suspendTimer;
          if (null === je || void 0 === je) return;
          clearTimeout(je), ne._suspendTimer = null, ne.state = "suspending";
          const le = () => {
            var ee, Qe;
            (ne.state = "suspended", ne._resumeAfterSuspend) && (delete ne._resumeAfterSuspend, null === (ee = ne._autoResume) || void 0 === ee || ee.call(ne), null === (Qe = ne._autoSuspend) || void 0 === Qe || Qe.call(ne))
          };
          ee.suspend().then(le, le)
        },
        wake: Se
      } : null
    }

    function ve() {
      ne._suspendTimer && (clearTimeout(ne._suspendTimer), ne._suspendTimer = null)
    }

    function Se() {
      const ee = ne.ctx;
      if (ee && "running" !== ee.state) {
        if ("suspending" === ne.state) return ne._resumeAfterSuspend = !0, void ee.resume().catch((() => {}));
        ve(), ee.resume().then(Ge, (() => {}))
      }
    }

    function he() {
      "suspending" !== ne.state ? Ge() : ne._resumeAfterSuspend = !0
    }

    function Ge() {
      var ee;
      ne.state = "running";
      for (const Qe of ne._howls) Qe._emit("resume");
      null === (ee = ne._autoSuspend) || void 0 === ee || ee.call(ne)
    }

    function Fe() {
      var ee;
      (ne.volume(), ne.ctx && ne.autoUnlock) && (null === (ee = ne._unlockAudio) || void 0 === ee || ee.call(ne))
    }
    pe && (ne._autoSuspend = () => me > 0 ? Me.Howler : pe())
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);