export const id = 53;
export const ids = [53];
export const modules = {
  6883: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      startMemoryDebug: () => kf
    });
    var bf = If(3087),
      ef = If(2847);
    const Lf = 6e4,
      nf = 5,
      Ef = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const af = 900,
      df = 30;
    const sf = 2e3,
      Df = 20,
      zf = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class uf {
      constructor(ff) {
        this.startMs = ff, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ff) {
        this.samples++;
        for (const If of zf) {
          const bf = Xf(ff[If]);
          var tf;
          if (null !== bf) this.peak.set(If, Math.max(null !== (tf = this.peak.get(If)) && void 0 !== tf ? tf : bf, bf))
        }
      }
      inGame(ff, tf) {
        this.sample(tf), null === this.inGameMs && (this.inGameMs = ff, this.inGameFootprintMiB = Xf(tf.footprintMiB), this.inGameGpuMiB = Xf(tf.gpuMiB))
      }
      due(ff) {
        return null !== this.inGameMs ? ff - this.inGameMs >= 6e4 ? "settled" : null : ff - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ff, tf) {
        const If = [`join peak (${ff}): joinS=${of(tf-this.startMs)}`];
        null !== this.inGameMs && If.push(`inGameS=${of(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && If.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && If.push(`inGameGpuMiB=${this.inGameGpuMiB}`), If.push(`samples=${this.samples}`);
        for (const bf of zf) {
          const ff = this.peak.get(bf);
          void 0 !== ff && If.push(`${bf}=${ff}`)
        }
        return If.join(" ")
      }
    }

    function Xf(ff) {
      return "number" === typeof ff && Number.isFinite(ff) ? ff : null
    }

    function of(ff) {
      return Math.round(ff / 100) / 10
    }
    var Cf = If(22),
      wf = If(1194),
      Uf = If(28);
    const Jf = [];
    let rf = 0,
      Tf = null,
      Of = 0;

    function kf() {
      (0, ef.r)() && (0, ef.z)(Bf), lf(), setInterval(lf, Lf),
        function() {
          let ff = Cf.c.get("gameState");
          (0, Cf.f)(ff) && Yf();
          Uf.f.subscribe("appManagerUpdated|gameState", (tf => {
            const If = function(ff, tf, If, bf) {
              return bf.loading(tf) && !bf.loading(ff) ? If ? "restart" : "start" : If ? bf.inGame(tf) ? "inGame" : bf.loading(tf) ? null : "end" : null
            }(ff, tf, null !== Tf, Qf);
            if (ff = tf, "restart" !== If && "end" !== If || Af("left"), "start" === If || "restart" === If) Yf();
            else if ("inGame" === If) {
              var bf;
              null === (bf = Tf) || void 0 === bf || bf.peak.inGame(performance.now(), Kf().snapshot)
            }
          }))
        }()
    }

    function Kf() {
      var ff;
      const {
        client: tf,
        playedS: If,
        snapshot: ef
      } = (0, wf.p)(), Lf = null !== (ff = ef.wasmMainMiB) && void 0 !== ff ? ff : function() {
        try {
          return (0, wf.S)((0, bf.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: tf,
        playedS: If,
        hidden: document.hidden,
        snapshot: {
          ...ef,
          wasmMainMiB: Lf
        }
      }
    }

    function lf() {
      const ff = Kf(),
        tf = function(ff) {
          let {
            client: tf,
            playedS: If,
            hidden: bf,
            snapshot: ef
          } = ff;
          const Lf = [`client=${null!==tf&&void 0!==tf?tf:"none"}`];
          null !== If && Lf.push(`playedS=${If}`);
          const nf = ef.pageAgeS;
          "number" === typeof nf && Lf.push(`pageAgeS=${nf}`), Lf.push("hidden=" + (bf ? 1 : 0));
          for (const af of Ef) {
            const ff = ef[af];
            "number" === typeof ff && Number.isFinite(ff) && Lf.push(`${af}=${ff}`)
          }
          return Lf.join(" ")
        }(ff);
      if (!(0, ef.r)()) return void(0, ef.i)("memory", tf);
      Jf.push(tf);
      const If = rf < df && function(ff) {
        let {
          client: tf,
          playedS: If,
          hidden: bf,
          snapshot: ef
        } = ff;
        return "home" === tf && !0 === ef.afterJoin && !bf && null !== If && If < af
      }(ff);
      If && rf++, (If || Jf.length >= nf) && Bf()
    }

    function Bf() {
      for (const ff of Jf.splice(0))(0, ef.i)("memory", ff)
    }
    const Qf = {
      loading: Cf.f,
      inGame: ff => "inGame" === ff
    };

    function Yf() {
      if (Of >= Df) return;
      const ff = new uf(performance.now());
      ff.sample(Kf().snapshot);
      const tf = setInterval((() => {
        ff.sample(Kf().snapshot);
        const tf = ff.due(performance.now());
        null !== tf && Af(tf)
      }), sf);
      Tf = {
        peak: ff,
        timer: tf
      }
    }

    function Af(ff) {
      null !== Tf && (clearInterval(Tf.timer), Of++, (0, ef.i)("memory", Tf.peak.line(ff, performance.now())), Tf = null)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);