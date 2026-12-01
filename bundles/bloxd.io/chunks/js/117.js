export const id = 117;
export const ids = [116, 117];
export const modules = {
  38862: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      countDecodesAs: () => Ke,
      decodedAudio: () => ke
    });
    var Be = Pe(4240),
      fe = Pe(6016);
    const Ee = fe.Howler,
      Ne = new Map;
    let Qe = 0;
    const Fe = {
        song: 0,
        sound: 0
      },
      ge = new WeakMap,
      Ue = new WeakSet;

    function Ke(ee, Me) {
      return ge.set(ee, Me), ee
    }

    function ke() {
      return {
        bytes: Qe,
        songsDecoded: Fe.song,
        soundsDecoded: Fe.sound
      }
    }

    function ie(ee) {
      if (Ue.has(ee)) return;
      Ue.add(ee);
      const Me = 1 === ee.decodeAudioData.length,
        Pe = ee.decodeAudioData.bind(ee);
      ee.decodeAudioData = (ee, Be, fe) => {
        const Ue = ee => {
          const Me = Ee._howls.filter((ee => "loaded" !== ee._state));
          try {
            null === Be || void 0 === Be || Be(ee)
          } finally {
            const Pe = Me.find((ee => "loaded" === ee._state));
            void 0 !== Pe && "string" === typeof Pe._src && function(ee, Me, Pe) {
              var Be;
              Qe += Pe - (null !== (Be = Ne.get(Me)) && void 0 !== Be ? Be : 0), Ne.set(Me, Pe);
              const fe = ge.get(ee);
              void 0 !== fe && Fe[fe]++
            }(Pe, Pe._src, ee.length * ee.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ee
        };
        if (!Me) return Pe(ee, Ue, fe);
        const Ke = Pe(ee).then(Ue);
        return Ke.catch((ee => {
          null === fe || void 0 === fe || fe(ee)
        })), Ke
      }
    }(0, Be.d)(ke);
    const de = fe.Howl.prototype,
      me = de.init;
    de.init = function(ee) {
      return fe.Howler.volume(), Ee.ctx && ie(Ee.ctx), me.call(this, ee)
    };
    const Oe = de.unload;
    de.unload = function() {
      const ee = this._src,
        Me = Oe.call(this);
      if ("string" !== typeof ee) return Me;
      const Pe = Ne.get(ee);
      return void 0 !== Pe && function(ee) {
        return !Ee._howls.some((Me => Me._src === ee || "string" === typeof Me._src && ee.indexOf(Me._src) >= 0))
      }(ee) && (Ne.delete(ee), Qe -= Pe), Me
    }
  },
  6016: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Howl: () => fe.Howl,
      Howler: () => fe.Howler,
      musicOutput: () => Ze,
      readyAudioContext: () => Se,
      whenAudioOutput: () => me
    });
    var Be, fe = Pe(6021),
      Ee = Pe(4887),
      Ne = Pe(5662);
    const Qe = fe.Howler;

    function Fe() {
      var ee, Me;
      if (Qe.ctx || !Qe.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ne.f)()) return;
      const Pe = navigator.audioSession;
      let Be;
      "auto" === (null === Pe || void 0 === Pe ? void 0 : Pe.type) && (Pe.type = "ambient");
      try {
        Be = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const fe = Be.createGain();
      fe.gain.setValueAtTime(Qe._muted ? 0 : null !== (ee = Qe._volume) && void 0 !== ee ? ee : 1, Be.currentTime), fe.connect(Be.destination), Qe.ctx = Be, Qe.masterGain = fe, null === (Me = Qe._setup) || void 0 === Me || Me.call(Qe)
    }
    Qe._mobileUnloaded = !0;
    const ge = Qe.volume.bind(fe.Howler);
    Qe.volume = function() {
      return Fe(), ge(...arguments)
    };
    const Ue = Qe.mute.bind(fe.Howler);
    Qe.mute = ee => (Fe(), Ue(ee));
    const Ke = fe.Howl.prototype,
      ke = Ke.init;
    Ke.init = function(ee) {
      return Fe(), ke.call(this, ee)
    };
    let ie = [];
    const de = Qe._setup;

    function me(ee) {
      Qe.ctx && Qe.masterGain ? ee() : ie.push(ee)
    }

    function Oe() {
      for (; Qe._html5AudioPool.length < Qe.html5PoolSize;) {
        const ee = new Audio;
        ee._unlocked = !0, Qe._releaseHtml5Audio(ee)
      }
      for (const Me of Qe._howls)
        if (!Me._webAudio)
          for (const Pe of Me._getSoundIds()) {
            var ee;
            const Be = null === (ee = Me._soundById(Pe)) || void 0 === ee ? void 0 : ee._node;
            Be && !Be._unlocked && (Be._unlocked = !0, Be.load())
          }
    }
    Qe._setup = function() {
      if (null === de || void 0 === de || de.call(this), Qe.ctx && Qe.masterGain && ie.length > 0) {
        const Me = ie;
        ie = [];
        for (const Pe of Me) try {
          Pe()
        } catch (ee) {
          console.error("Audio output waiter failed", ee)
        }
      }
    }, (0, Ne.f)() && (Qe._unlockAudio = () => {
      const ee = Qe.ctx;
      if (Qe._audioUnlocked || !ee) return;
      Qe.autoUnlock = !1;
      const Me = ee.createBuffer(1, 1, 22050);
      Qe._scratchBuffer = Me;
      const Pe = new AbortController;
      let Be = "afterPaint";
      const fe = () => {
          var Be;
          if (Qe._audioUnlocked) return;
          null === (Be = Qe._autoResume) || void 0 === Be || Be.call(Qe);
          const fe = ee.createBufferSource();
          fe.buffer = Me, fe.connect(ee.destination), fe.start(0), ee.resume().catch((() => {})), fe.onended = () => {
            fe.disconnect(0), Qe._audioUnlocked = !0, Pe.abort();
            for (const ee of Qe._howls) ee._emit("unlock")
          }
        },
        Fe = () => {
          Oe(), fe()
        },
        ge = Me => {
          if (Oe(), "inTap" === Be) {
            if ("running" === ee.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fe()
          } else "afterPaint" === Be && (Be = "queued", (0, Ee.d)(Me.timeStamp, (() => {
            Be = "inTap", fe()
          })))
        };
      for (const Ee of ["touchstart", "touchend"]) document.addEventListener(Ee, Fe, {
        capture: !0,
        signal: Pe.signal
      });
      for (const Ee of Ne.b) document.addEventListener(Ee, ge, {
        capture: !0,
        signal: Pe.signal
      })
    });
    let Re = 0;
    const ue = null === (Be = Qe._autoSuspend) || void 0 === Be ? void 0 : Be.bind(fe.Howler);

    function Ze() {
      Se();
      const {
        ctx: ee,
        masterGain: Me
      } = Qe;
      return ee && Me ? {
        ctx: ee,
        destination: Me,
        holdAwake: ee => {
          var Me, Pe;
          (Re += ee ? 1 : -1, ee) ? null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe): null === (Pe = Qe._autoSuspend) || void 0 === Pe || Pe.call(Qe)
        },
        wake: () => {
          var Me;
          "running" !== ee.state && (null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe), ee.resume().catch((() => {})))
        }
      } : null
    }

    function Se() {
      var ee;
      (Qe.volume(), Qe.ctx && Qe.autoUnlock) && (null === (ee = Qe._unlockAudio) || void 0 === ee || ee.call(Qe))
    }
    ue && (Qe._autoSuspend = () => Re > 0 ? fe.Howler : ue())
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);