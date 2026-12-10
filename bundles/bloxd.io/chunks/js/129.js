export const id = 129;
export const ids = [127, 128, 129];
export const modules = {
  40122: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      countDecodesAs: () => Df,
      decodedAudio: () => zf
    });
    var bf = If(5344),
      ef = If(7033);
    const Lf = ef.Howler,
      nf = new Map;
    let Ef = 0;
    const af = {
        song: 0,
        sound: 0
      },
      df = new WeakMap,
      sf = new WeakSet;

    function Df(ff, tf) {
      return df.set(ff, tf), ff
    }

    function zf() {
      return {
        bytes: Ef,
        songsDecoded: af.song,
        soundsDecoded: af.sound
      }
    }

    function uf(ff) {
      if (sf.has(ff)) return;
      sf.add(ff);
      const tf = 1 === ff.decodeAudioData.length,
        If = ff.decodeAudioData.bind(ff);
      ff.decodeAudioData = (ff, bf, ef) => {
        const sf = ff => {
          const tf = Lf._howls.filter((ff => "loaded" !== ff._state));
          try {
            null === bf || void 0 === bf || bf(ff)
          } finally {
            const If = tf.find((ff => "loaded" === ff._state));
            void 0 !== If && "string" === typeof If._src && function(ff, tf, If) {
              var bf;
              Ef += If - (null !== (bf = nf.get(tf)) && void 0 !== bf ? bf : 0), nf.set(tf, If);
              const ef = df.get(ff);
              void 0 !== ef && af[ef]++
            }(If, If._src, ff.length * ff.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ff
        };
        if (!tf) return If(ff, sf, ef);
        const Df = If(ff).then(sf);
        return Df.catch((ff => {
          null === ef || void 0 === ef || ef(ff)
        })), Df
      }
    }(0, bf.h)(zf);
    const Xf = ef.Howl.prototype,
      of = Xf.init;
    Xf.init = function(ff) {
      return ef.Howler.volume(), Lf.ctx && uf(Lf.ctx), of.call(this, ff)
    };
    const Cf = Xf.unload;
    Xf.unload = function() {
      const ff = this._src,
        tf = Cf.call(this);
      if ("string" !== typeof ff) return tf;
      const If = nf.get(ff);
      return void 0 !== If && function(ff) {
        return !Lf._howls.some((tf => tf._src === ff || "string" === typeof tf._src && ff.indexOf(tf._src) >= 0))
      }(ff) && (nf.delete(ff), Ef -= If), tf
    }
  },
  40157: (ff, tf, If) => {
    async function bf(ff) {
      const tf = await fetch(ff, {
        priority: "low"
      });
      if (!tf.ok) throw new Error(`Fetching ${ff} failed: HTTP ${tf.status}`);
      const If = tf.body.getReader();
      for (; !(await If.read()).done;);
    }
    If.d(tf, {
      d: () => bf
    })
  },
  7033: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      Howl: () => ef.Howl,
      Howler: () => ef.Howler,
      howlerOutput: () => af,
      howlerResumed: () => kf,
      musicOutput: () => rf,
      readyAudioContext: () => lf,
      resumeHowler: () => Of,
      whenAudioOutput: () => Cf
    });
    var bf, ef = If(7042),
      Lf = If(5750),
      nf = If(6453);
    const Ef = ef.Howler,
      af = Ef;

    function df() {
      var ff, tf;
      if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
      const If = navigator.audioSession;
      let bf;
      "auto" === (null === If || void 0 === If ? void 0 : If.type) && (If.type = "ambient");
      try {
        bf = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ef = bf.createGain();
      ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
    }
    Ef._mobileUnloaded = !0;
    const sf = Ef.volume.bind(ef.Howler);
    Ef.volume = function() {
      return df(), sf(...arguments)
    };
    const Df = Ef.mute.bind(ef.Howler);
    Ef.mute = ff => (df(), Df(ff));
    const zf = ef.Howl.prototype,
      uf = zf.init;
    zf.init = function(ff) {
      return df(), uf.call(this, ff)
    };
    let Xf = [];
    const of = Ef._setup;

    function Cf(ff) {
      Ef.ctx && Ef.masterGain ? ff() : Xf.push(ff)
    }

    function wf() {
      for (; Ef._html5AudioPool.length < Ef.html5PoolSize;) {
        const ff = new Audio;
        ff._unlocked = !0, Ef._releaseHtml5Audio(ff)
      }
      for (const tf of Ef._howls)
        if (!tf._webAudio)
          for (const If of tf._getSoundIds()) {
            var ff;
            const bf = null === (ff = tf._soundById(If)) || void 0 === ff ? void 0 : ff._node;
            bf && !bf._unlocked && (bf._unlocked = !0, bf.load())
          }
    }
    Ef._setup = function() {
      if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
        const tf = Xf;
        Xf = [];
        for (const If of tf) try {
          If()
        } catch (ff) {
          console.error("Audio output waiter failed", ff)
        }
      }
    }, (0, nf.n)() && (Ef._unlockAudio = () => {
      const ff = Ef.ctx;
      if (Ef._audioUnlocked || !ff) return;
      Ef.autoUnlock = !1;
      const tf = ff.createBuffer(1, 1, 22050);
      Ef._scratchBuffer = tf;
      const If = new AbortController;
      let bf = "afterPaint";
      const ef = () => {
          var bf;
          if (Ef._audioUnlocked) return;
          null === (bf = Ef._autoResume) || void 0 === bf || bf.call(Ef);
          const ef = ff.createBufferSource();
          ef.buffer = tf, ef.connect(ff.destination), ef.start(0), ff.resume().catch((() => {})), ef.onended = () => {
            ef.disconnect(0), Ef._audioUnlocked = !0, If.abort();
            for (const ff of Ef._howls) ff._emit("unlock")
          }
        },
        af = () => {
          wf(), ef()
        },
        df = tf => {
          if (wf(), "inTap" === bf) {
            if ("running" === ff.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ef()
          } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
            bf = "inTap", ef()
          })))
        };
      for (const Lf of ["touchstart", "touchend"]) document.addEventListener(Lf, af, {
        capture: !0,
        signal: If.signal
      });
      for (const Lf of nf.e) document.addEventListener(Lf, df, {
        capture: !0,
        signal: If.signal
      })
    });
    let Uf = 0;
    const Jf = null === (bf = Ef._autoSuspend) || void 0 === bf ? void 0 : bf.bind(ef.Howler);

    function rf() {
      lf();
      const {
        ctx: ff,
        masterGain: tf
      } = Ef;
      return ff && tf ? {
        ctx: ff,
        destination: tf,
        holdAwake: ff => {
          var tf, If;
          (Uf += ff ? 1 : -1, ff) ? null === (tf = Ef._autoResume) || void 0 === tf || tf.call(Ef): null === (If = Ef._autoSuspend) || void 0 === If || If.call(Ef)
        },
        sleep: () => {
          var tf;
          if (Uf > 0 || "suspending" === Ef.state || "running" !== ff.state) return;
          Tf(), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef);
          const If = Ef._suspendTimer;
          if (null === If || void 0 === If) return;
          clearTimeout(If), Ef._suspendTimer = null, Ef.state = "suspending";
          const bf = () => {
            var ff, tf;
            (Ef.state = "suspended", Ef._resumeAfterSuspend) && (delete Ef._resumeAfterSuspend, null === (ff = Ef._autoResume) || void 0 === ff || ff.call(Ef), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef))
          };
          ff.suspend().then(bf, bf)
        },
        wake: Of
      } : null
    }

    function Tf() {
      Ef._suspendTimer && (clearTimeout(Ef._suspendTimer), Ef._suspendTimer = null)
    }

    function Of() {
      const ff = Ef.ctx;
      if (ff && "running" !== ff.state) {
        if ("suspending" === Ef.state) return Ef._resumeAfterSuspend = !0, void ff.resume().catch((() => {}));
        Tf(), ff.resume().then(Kf, (() => {}))
      }
    }

    function kf() {
      "suspending" !== Ef.state ? Kf() : Ef._resumeAfterSuspend = !0
    }

    function Kf() {
      var ff;
      Ef.state = "running";
      for (const tf of Ef._howls) tf._emit("resume");
      null === (ff = Ef._autoSuspend) || void 0 === ff || ff.call(Ef)
    }

    function lf() {
      var ff;
      (Ef.volume(), Ef.ctx && Ef.autoUnlock) && (null === (ff = Ef._unlockAudio) || void 0 === ff || ff.call(Ef))
    }
    Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
  },
  40146: (ff, tf, If) => {
    function bf(ff, tf) {
      let {
        afterJoin: If,
        joining: bf,
        idle: ef,
        fetchFile: Lf,
        Ht: nf = () => !1
      } = tf;
      const Ef = tf => {
        tf >= ff.length || nf() || If((() => {
          ef((() => {
            nf() || (bf() ? Ef(tf) : Lf(ff[tf]).catch((() => {})).finally((() => {
              Ef(tf + 1)
            })))
          }))
        }))
      };
      Ef(0)
    }
    If.d(tf, {
      c: () => bf
    })
  },
  40142: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40167: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => Ef,
      g: () => nf
    });
    const bf = 4;
    let ef = null;

    function Lf(ff) {
      return ef = ff, () => {
        ef === ff && (ef = null)
      }
    }

    function nf() {
      return null !== ef
    }

    function Ef(ff, tf, If, Lf) {
      const nf = function(ff, tf) {
        return "randomCannon" === ff || "randomFirecracker" === ff ? "explosion" : ff.startsWith("gun") ? /_shot_|^headshot/.test(tf) ? "combat" : null : ff.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(tf) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(tf) ? "container" : null
      }(ff, tf);
      if (null === nf || !ef) return;
      If * If + Lf * Lf >= bf && ef(nf, Math.PI / 2 - Math.atan2(Lf, If))
    }
  },
  40153: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf,
      i: () => Df
    });
    var bf = If(22),
      ef = If(40113),
      Lf = If(1223),
      nf = If(40157),
      Ef = If(7033),
      af = If(912),
      df = If(40146);
    const sf = {
        afterJoin: ff => {
          (0, Lf.e)(bf.c.get("gameState"), ff)
        },
        joining: () => (0, Lf.f)(bf.c.get("gameState")),
        idle: af.e
      },
      Df = function(ff) {
        const tf = new Set,
          If = new Set,
          bf = tf => tf.flatMap((tf => {
            const If = (bf = (0, ef.z)(tf).src, Lf = ff.canPlay, bf.find((ff => {
              var tf;
              const If = null === (tf = /\.([^.]+)$/.exec(ff.split("?", 1)[0])) || void 0 === tf ? void 0 : tf[1];
              return void 0 !== If && Lf(If.toLowerCase())
            })));
            var bf, Lf;
            return void 0 === If ? [] : [If]
          }));
        return Lf => {
          var nf;
          const Ef = (0, ef.o)(Lf),
            af = [];
          tf.has(Ef) || (tf.add(Ef), af.push(...bf((0, ef.q)(Ef).filter((ff => ff !== Lf)))));
          const [sf, Df] = null !== (nf = [...ef.e].find((ff => {
            let [, tf] = ff;
            return tf.includes(Ef)
          }))) && void 0 !== nf ? nf : [void 0, []];
          if (void 0 !== sf && !If.has(sf)) {
            If.add(sf);
            for (const ff of Df) tf.has(ff) || (tf.add(ff), af.push(...bf((0, ef.q)(ff))))
          }
          af.length > 0 && (0, df.c)(af, ff)
        }
      }({
        ...sf,
        fetchFile: nf.d,
        canPlay: ff => !!Ef.Howler.codecs(ff)
      })
  },
  40173: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      f: () => sf
    });
    var bf = If(7033),
      ef = If(912);
    const Lf = {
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
      nf = 2.2,
      Ef = new Map,
      af = new WeakMap;

    function df(ff, tf, If) {
      var ef;
      const Lf = ff,
        nf = Lf._webAudio ? null === (ef = Lf._soundById(tf)) || void 0 === ef ? void 0 : ef._node : void 0,
        {
          ctx: Ef,
          masterGain: df
        } = bf.howlerOutput;
      if (!nf || !Ef || !df) return;
      const sf = af.get(nf);
      if ((null === sf || void 0 === sf ? void 0 : sf.id) === tf && sf.muffle === If) return;
      if (sf && Df(nf, sf), null === If) return;
      const uf = zf(Ef, df, If);
      nf.disconnect(df), nf.connect(uf);
      const Xf = () => {
        const ff = af.get(nf);
        (null === ff || void 0 === ff ? void 0 : ff.id) === tf && Df(nf, ff)
      };
      af.set(nf, {
        howl: Lf,
        id: tf,
        muffle: If,
        restore: Xf,
        input: uf,
        masterGain: df
      }), Lf.once("stop", Xf, tf), Lf.loop(tf) || Lf.once("end", Xf, tf)
    }

    function sf(ff) {
      (0, bf.whenAudioOutput)((() => {
        (0, ef.e)((() => {
          const {
            ctx: tf,
            masterGain: If
          } = bf.howlerOutput;
          tf && If && zf(tf, If, ff)
        }))
      }))
    }

    function Df(ff, tf) {
      let {
        howl: If,
        id: bf,
        restore: ef,
        input: Lf,
        masterGain: nf
      } = tf;
      If.off("stop", ef, bf), If.off("end", ef, bf), af.delete(ff), ff.disconnect(Lf), ff.connect(nf)
    }

    function zf(ff, tf, If) {
      const bf = Ef.get(If);
      if ((null === bf || void 0 === bf ? void 0 : bf.context) === ff) return bf;
      const {
        hz: ef,
        dry: af,
        wet: df
      } = Lf[If], sf = ff.createBiquadFilter();
      sf.type = "lowpass", sf.frequency.value = ef;
      const Df = ff.createGain();
      if (Df.gain.value = af, sf.connect(Df).connect(tf), df > 0) {
        const If = ff.createConvolver();
        If.buffer = function(ff) {
          const tf = Math.round(nf * ff.sampleRate),
            If = ff.createBuffer(2, tf, ff.sampleRate);
          for (let bf = 0; bf < 2; bf++) {
            const ff = If.getChannelData(bf);
            for (let If = 0; If < tf; If++) ff[If] = (2 * Math.random() - 1) * (1 - If / tf) ** 3
          }
          return If
        }(ff);
        const bf = ff.createGain();
        bf.gain.value = df, sf.connect(If).connect(bf).connect(tf)
      }
      return Ef.set(If, sf), sf
    }
  },
  40138: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => ef,
      l: () => bf
    });

    function bf(ff) {
      return ff.replace(/[_\-\s]*\d+$/, "") || ff
    }

    function ef(ff, tf, If) {
      return If <= 0 ? 0 : ff * If / Math.max(tf, If)
    }

    function Lf(ff, tf) {
      const If = ff.getDurationMs();
      return If > 0 ? ff.loudness * Math.max(0, 1 - (tf - ff.startMs) / If) : 0
    }
    class nf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ff, this.maxPerGroup = tf, this.voices = []
      }
      admit(ff) {
        if (this.voices = this.voices.filter((ff => ff.isAlive())), null !== ff.group) {
          const tf = this.voices.filter((tf => tf.group === ff.group));
          if (tf.length >= this.maxPerGroup && !this.dropLeastWorth(tf, ff)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ff)) && (this.voices.push(ff), !0)
      }
      dropLeastWorth(ff, tf) {
        let If = null,
          bf = 1 / 0;
        for (const ef of ff) {
          if (!ef.canStop()) continue;
          const ff = Lf(ef, tf.startMs);
          ff < bf && (If = ef, bf = ff)
        }
        return !(!If || tf.loudness < bf) && (this.voices.splice(this.voices.indexOf(If), 1), If.stop(), !0)
      }
    }
  },
  40164: (ff, tf, If) => {
    If.d(tf, {
      d: () => wf,
      f: () => Cf
    });
    var bf = If(2847),
      ef = If(7033);
    const Lf = 1600,
      nf = 1,
      Ef = .08,
      af = .1,
      df = 30;
    let sf = null,
      Df = !1,
      zf = !1,
      uf = null,
      Xf = !1;

    function of(ff) {
      return Math.min(2e4, ff.sampleRate / 2)
    }

    function Cf(ff) {
      if (Xf = ff, ff === zf) return;
      const {
        ctx: tf,
        masterGain: If
      } = ef.howlerOutput;
      if (!tf || !If) return zf = !1, void((0, bf.n)("audio") && (0, bf.i)("audio", `water: no audio output yet, not muffled (${ff?"under":"out"})`));
      zf = ff, null !== uf && (clearTimeout(uf), uf = null), sf && sf.context === tf && Df || (sf = tf.createBiquadFilter(), sf.type = "lowpass", sf.Q.value = nf, Df = !1);
      const Cf = sf.frequency,
        wf = tf.currentTime;
      if (Cf.cancelScheduledValues(wf), ff) return Df ? Cf.setValueAtTime(Cf.value, wf) : (Cf.setValueAtTime(of(tf), wf), sf.connect(tf.destination), If.connect(sf), Jf(If, tf.destination), Df = !0, (0, bf.n)("audio") && (0, bf.i)("audio", `water: low-pass in the graph (context ${tf.state}, ${tf.sampleRate} Hz)`)), void Cf.exponentialRampToValueAtTime(Lf, wf + Ef);
      Cf.setValueAtTime(Cf.value, wf), Cf.exponentialRampToValueAtTime(of(tf), wf + af), uf = setTimeout(Uf, 1e3 * af + df)
    }

    function wf() {
      Xf = !1, zf = !1, null !== uf && (clearTimeout(uf), uf = null), Uf()
    }

    function Uf() {
      if (uf = null, !Df || !sf) return;
      Df = !1;
      const {
        masterGain: ff
      } = ef.howlerOutput, tf = sf.context;
      ff && ff.context === tf && (ff.connect(tf.destination), Jf(ff, sf)), sf.disconnect(), (0, bf.n)("audio") && (0, bf.i)("audio", "water: low-pass out of the graph")
    }

    function Jf(ff, tf) {
      try {
        ff.disconnect(tf)
      } catch {}
    }(0, ef.whenAudioOutput)((function() {
      Xf && Cf(!0)
    }))
  },
  40183: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      g: () => bf
    });
    class bf {
      constructor(ff) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ff
      }
      setMultiplierType(ff, tf) {
        var If;
        this.multipliers[ff] = tf, null === (If = this._onUpdate) || void 0 === If || If.call(this)
      }
      removeMultiplier(ff) {
        var tf;
        delete this.multipliers[ff], null === (tf = this._onUpdate) || void 0 === tf || tf.call(this)
      }
      getMultiplierType(ff) {
        return this.multipliers[ff]
      }
      getTotalMultipliedVal() {
        let ff = 1;
        for (const tf in this.multipliers) ff *= this.multipliers[tf];
        return ff
      }
    }
    class ef {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ff
      }
      setBooleanType(ff, tf) {
        const If = this._getTotalBooleanVal();
        this.booleans[ff] = !!tf;
        const bf = this.getTotalBooleanVal();
        var ef;
        bf !== If && (null === (ef = this._onUpdate) || void 0 === ef || ef.call(this, bf, this.booleans));
        return bf
      }
      removeBoolean(ff) {
        const tf = this._getTotalBooleanVal();
        delete this.booleans[ff];
        const If = this._getTotalBooleanVal();
        var bf;
        null !== If && If !== tf && (null === (bf = this._onUpdate) || void 0 === bf || bf.call(this, If, this.booleans));
        return null !== If && void 0 !== If && If
      }
      getBooleanType(ff) {
        return this.booleans[ff]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ff;
        null === (ff = this._onUpdate) || void 0 === ff || ff.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Lf extends ef {
      getTotalBooleanVal() {
        const ff = this._getTotalBooleanVal();
        if (null === ff) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ff
      }
      _getTotalBooleanVal() {
        let ff = !1,
          tf = !1;
        for (const If in this.booleans) ff = !0, tf ||= this.booleans[If];
        return ff ? tf : null
      }
    }
  },
  40181: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      g: () => ef
    });
    const bf = 15,
      ef = 3
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);