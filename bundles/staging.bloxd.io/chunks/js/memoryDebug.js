export const id = 52;
export const ids = [52];
export const modules = {
  7058: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startMemoryDebug: () => Bt
    });
    var Lt = ht(3042),
      Rt = ht(2792);
    const At = 6e4,
      bt = 5,
      Ut = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Gt = 900,
      et = 30;
    const kt = 2e3,
      mt = 20,
      Tt = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Ot {
      constructor(tt) {
        this.startMs = tt, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(tt) {
        this.samples++;
        for (const ht of Tt) {
          const Lt = rt(tt[ht]);
          var pt;
          if (null !== Lt) this.peak.set(ht, Math.max(null !== (pt = this.peak.get(ht)) && void 0 !== pt ? pt : Lt, Lt))
        }
      }
      inGame(tt, pt) {
        this.sample(pt), null === this.inGameMs && (this.inGameMs = tt, this.inGameFootprintMiB = rt(pt.footprintMiB), this.inGameGpuMiB = rt(pt.gpuMiB))
      }
      due(tt) {
        return null !== this.inGameMs ? tt - this.inGameMs >= 6e4 ? "settled" : null : tt - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(tt, pt) {
        const ht = [`join peak (${tt}): joinS=${ft(pt-this.startMs)}`];
        null !== this.inGameMs && ht.push(`inGameS=${ft(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && ht.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && ht.push(`inGameGpuMiB=${this.inGameGpuMiB}`), ht.push(`samples=${this.samples}`);
        for (const Lt of Tt) {
          const tt = this.peak.get(Lt);
          void 0 !== tt && ht.push(`${Lt}=${tt}`)
        }
        return ht.join(" ")
      }
    }

    function rt(tt) {
      return "number" === typeof tt && Number.isFinite(tt) ? tt : null
    }

    function ft(tt) {
      return Math.round(tt / 100) / 10
    }
    var Kt = ht(22),
      it = ht(1028),
      qt = ht(26);
    const ot = [];
    let It = 0,
      Qt = null,
      Yt = 0;

    function Bt() {
      (0, Rt.q)() && (0, Rt.x)(Ct), Mt(), setInterval(Mt, At),
        function() {
          let tt = Kt.b.get("gameState");
          (0, Kt.g)(tt) && lt();
          qt.m.subscribe("appManagerUpdated|gameState", (pt => {
            const ht = function(tt, pt, ht, Lt) {
              return Lt.loading(pt) && !Lt.loading(tt) ? ht ? "restart" : "start" : ht ? Lt.inGame(pt) ? "inGame" : Lt.loading(pt) ? null : "end" : null
            }(tt, pt, null !== Qt, jt);
            if (tt = pt, "restart" !== ht && "end" !== ht || Xt("left"), "start" === ht || "restart" === ht) lt();
            else if ("inGame" === ht) {
              var Lt;
              null === (Lt = Qt) || void 0 === Lt || Lt.peak.inGame(performance.now(), Dt().snapshot)
            }
          }))
        }()
    }

    function Dt() {
      var tt;
      const {
        client: pt,
        playedS: ht,
        snapshot: Rt
      } = (0, it.r)(), At = null !== (tt = Rt.wasmMainMiB) && void 0 !== tt ? tt : function() {
        try {
          return (0, it.T)((0, Lt.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: pt,
        playedS: ht,
        hidden: document.hidden,
        snapshot: {
          ...Rt,
          wasmMainMiB: At
        }
      }
    }

    function Mt() {
      const tt = Dt(),
        pt = function(tt) {
          let {
            client: pt,
            playedS: ht,
            hidden: Lt,
            snapshot: Rt
          } = tt;
          const At = [`client=${null!==pt&&void 0!==pt?pt:"none"}`];
          null !== ht && At.push(`playedS=${ht}`);
          const bt = Rt.pageAgeS;
          "number" === typeof bt && At.push(`pageAgeS=${bt}`), At.push("hidden=" + (Lt ? 1 : 0));
          for (const Gt of Ut) {
            const tt = Rt[Gt];
            "number" === typeof tt && Number.isFinite(tt) && At.push(`${Gt}=${tt}`)
          }
          return At.join(" ")
        }(tt);
      if (!(0, Rt.q)()) return void(0, Rt.j)("memory", pt);
      ot.push(pt);
      const ht = It < et && function(tt) {
        let {
          client: pt,
          playedS: ht,
          hidden: Lt,
          snapshot: Rt
        } = tt;
        return "home" === pt && !0 === Rt.afterJoin && !Lt && null !== ht && ht < Gt
      }(tt);
      ht && It++, (ht || ot.length >= bt) && Ct()
    }

    function Ct() {
      for (const tt of ot.splice(0))(0, Rt.j)("memory", tt)
    }
    const jt = {
      loading: Kt.g,
      inGame: tt => "inGame" === tt
    };

    function lt() {
      if (Yt >= mt) return;
      const tt = new Ot(performance.now());
      tt.sample(Dt().snapshot);
      const pt = setInterval((() => {
        tt.sample(Dt().snapshot);
        const pt = tt.due(performance.now());
        null !== pt && Xt(pt)
      }), kt);
      Qt = {
        peak: tt,
        timer: pt
      }
    }

    function Xt(tt) {
      null !== Qt && (clearInterval(Qt.timer), Yt++, (0, Rt.j)("memory", Qt.peak.line(tt, performance.now())), Qt = null)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);