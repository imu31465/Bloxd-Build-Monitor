export const id = 58;
export const ids = [58];
export const modules = {
  7737: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startMemoryDebug: () => Ze
    });
    var Me = Ne(3393),
      qe = Ne(1723);
    const ye = 6e4,
      Ye = 5,
      te = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const le = 900,
      se = 30;
    const Qe = 2e3,
      xe = 20,
      Re = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Le {
      constructor(ee) {
        this.startMs = ee, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ee) {
        this.samples++;
        for (const Ne of Re) {
          const Me = me(ee[Ne]);
          var Pe;
          if (null !== Me) this.peak.set(Ne, Math.max(null !== (Pe = this.peak.get(Ne)) && void 0 !== Pe ? Pe : Me, Me))
        }
      }
      inGame(ee, Pe) {
        this.sample(Pe), null === this.inGameMs && (this.inGameMs = ee, this.inGameFootprintMiB = me(Pe.footprintMiB), this.inGameGpuMiB = me(Pe.gpuMiB))
      }
      due(ee) {
        return null !== this.inGameMs ? ee - this.inGameMs >= 6e4 ? "settled" : null : ee - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ee, Pe) {
        const Ne = [`join peak (${ee}): joinS=${he(Pe-this.startMs)}`];
        null !== this.inGameMs && Ne.push(`inGameS=${he(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Ne.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Ne.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Ne.push(`samples=${this.samples}`);
        for (const Me of Re) {
          const ee = this.peak.get(Me);
          void 0 !== ee && Ne.push(`${Me}=${ee}`)
        }
        return Ne.join(" ")
      }
    }

    function me(ee) {
      return "number" === typeof ee && Number.isFinite(ee) ? ee : null
    }

    function he(ee) {
      return Math.round(ee / 100) / 10
    }
    var ue = Ne(23),
      He = Ne(1227),
      Xe = Ne(29);
    const de = [];
    let Ve = 0,
      Fe = null,
      Se = 0;

    function Ze() {
      (0, qe.q)() && (0, qe.B)(ze), Ke(), setInterval(Ke, ye),
        function() {
          let ee = ue.d.get("gameState");
          (0, ue.k)(ee) && ke();
          Xe.l.subscribe("appManagerUpdated|gameState", (Pe => {
            const Ne = function(ee, Pe, Ne, Me) {
              return Me.loading(Pe) && !Me.loading(ee) ? Ne ? "restart" : "start" : Ne ? Me.inGame(Pe) ? "inGame" : Me.loading(Pe) ? null : "end" : null
            }(ee, Pe, null !== Fe, We);
            if (ee = Pe, "restart" !== Ne && "end" !== Ne || De("left"), "start" === Ne || "restart" === Ne) ke();
            else if ("inGame" === Ne) {
              var Me;
              null === (Me = Fe) || void 0 === Me || Me.peak.inGame(performance.now(), je().snapshot)
            }
          }))
        }()
    }

    function je() {
      var ee;
      const {
        client: Pe,
        playedS: Ne,
        snapshot: qe
      } = (0, He.v)(), ye = null !== (ee = qe.wasmMainMiB) && void 0 !== ee ? ee : function() {
        try {
          return (0, He.W)((0, Me.t)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Pe,
        playedS: Ne,
        hidden: document.hidden,
        snapshot: {
          ...qe,
          wasmMainMiB: ye
        }
      }
    }

    function Ke() {
      const ee = je(),
        Pe = function(ee) {
          let {
            client: Pe,
            playedS: Ne,
            hidden: Me,
            snapshot: qe
          } = ee;
          const ye = [`client=${null!==Pe&&void 0!==Pe?Pe:"none"}`];
          null !== Ne && ye.push(`playedS=${Ne}`);
          const Ye = qe.pageAgeS;
          "number" === typeof Ye && ye.push(`pageAgeS=${Ye}`), ye.push("hidden=" + (Me ? 1 : 0));
          for (const se of te) {
            const ee = qe[se];
            "number" === typeof ee && Number.isFinite(ee) && ye.push(`${se}=${ee}`)
          }
          const le = qe.recState;
          return "string" === typeof le && ye.push(`recState=${le}`), ye.join(" ")
        }(ee);
      if (!(0, qe.q)()) return void(0, qe.l)("memory", Pe);
      de.push(Pe);
      const Ne = Ve < se && function(ee) {
        let {
          client: Pe,
          playedS: Ne,
          hidden: Me,
          snapshot: qe
        } = ee;
        return "home" === Pe && !0 === qe.afterJoin && !Me && null !== Ne && Ne < le
      }(ee);
      Ne && Ve++, (Ne || de.length >= Ye) && ze()
    }

    function ze() {
      for (const ee of de.splice(0))(0, qe.l)("memory", ee)
    }
    const We = {
      loading: ue.k,
      inGame: ee => "inGame" === ee
    };

    function ke() {
      if (Se >= xe) return;
      const ee = new Le(performance.now());
      ee.sample(je().snapshot);
      const Pe = setInterval((() => {
        ee.sample(je().snapshot);
        const Pe = ee.due(performance.now());
        null !== Pe && De(Pe)
      }), Qe);
      Fe = {
        peak: ee,
        timer: Pe
      }
    }

    function De(ee) {
      null !== Fe && (clearInterval(Fe.timer), Se++, (0, qe.l)("memory", Fe.peak.line(ee, performance.now())), Fe = null)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);