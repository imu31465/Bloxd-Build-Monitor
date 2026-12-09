export const id = 52;
export const ids = [52];
export const modules = {
  6754: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startMemoryDebug: () => he
    });
    var le = je(2999),
      Me = je(4462);
    const ae = 6e4,
      Re = 5,
      ne = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Ye = 900,
      re = 30;
    const oe = 2e3,
      Ke = 20,
      ie = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Ae {
      constructor(ee) {
        this.startMs = ee, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ee) {
        this.samples++;
        for (const je of ie) {
          const le = we(ee[je]);
          var Qe;
          if (null !== le) this.peak.set(je, Math.max(null !== (Qe = this.peak.get(je)) && void 0 !== Qe ? Qe : le, le))
        }
      }
      inGame(ee, Qe) {
        this.sample(Qe), null === this.inGameMs && (this.inGameMs = ee, this.inGameFootprintMiB = we(Qe.footprintMiB), this.inGameGpuMiB = we(Qe.gpuMiB))
      }
      due(ee) {
        return null !== this.inGameMs ? ee - this.inGameMs >= 6e4 ? "settled" : null : ee - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ee, Qe) {
        const je = [`join peak (${ee}): joinS=${fe(Qe-this.startMs)}`];
        null !== this.inGameMs && je.push(`inGameS=${fe(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && je.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && je.push(`inGameGpuMiB=${this.inGameGpuMiB}`), je.push(`samples=${this.samples}`);
        for (const le of ie) {
          const ee = this.peak.get(le);
          void 0 !== ee && je.push(`${le}=${ee}`)
        }
        return je.join(" ")
      }
    }

    function we(ee) {
      return "number" === typeof ee && Number.isFinite(ee) ? ee : null
    }

    function fe(ee) {
      return Math.round(ee / 100) / 10
    }
    var Ne = je(20),
      Pe = je(1028),
      me = je(28);
    const pe = [];
    let ce = 0,
      ve = null,
      Se = 0;

    function he() {
      (0, Me.z)() && (0, Me.I)(ge), Fe(), setInterval(Fe, ae),
        function() {
          let ee = Ne.d.get("gameState");
          (0, Ne.g)(ee) && Be();
          me.i.subscribe("appManagerUpdated|gameState", (Qe => {
            const je = function(ee, Qe, je, le) {
              return le.loading(Qe) && !le.loading(ee) ? je ? "restart" : "start" : je ? le.inGame(Qe) ? "inGame" : le.loading(Qe) ? null : "end" : null
            }(ee, Qe, null !== ve, te);
            if (ee = Qe, "restart" !== je && "end" !== je || ze("left"), "start" === je || "restart" === je) Be();
            else if ("inGame" === je) {
              var le;
              null === (le = ve) || void 0 === le || le.peak.inGame(performance.now(), Ge().snapshot)
            }
          }))
        }()
    }

    function Ge() {
      var ee;
      const {
        client: Qe,
        playedS: je,
        snapshot: Me
      } = (0, Pe.q)(), ae = null !== (ee = Me.wasmMainMiB) && void 0 !== ee ? ee : function() {
        try {
          return (0, Pe.Y)((0, le.z)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Qe,
        playedS: je,
        hidden: document.hidden,
        snapshot: {
          ...Me,
          wasmMainMiB: ae
        }
      }
    }

    function Fe() {
      const ee = Ge(),
        Qe = function(ee) {
          let {
            client: Qe,
            playedS: je,
            hidden: le,
            snapshot: Me
          } = ee;
          const ae = [`client=${null!==Qe&&void 0!==Qe?Qe:"none"}`];
          null !== je && ae.push(`playedS=${je}`);
          const Re = Me.pageAgeS;
          "number" === typeof Re && ae.push(`pageAgeS=${Re}`), ae.push("hidden=" + (le ? 1 : 0));
          for (const Ye of ne) {
            const ee = Me[Ye];
            "number" === typeof ee && Number.isFinite(ee) && ae.push(`${Ye}=${ee}`)
          }
          return ae.join(" ")
        }(ee);
      if (!(0, Me.z)()) return void(0, Me.p)("memory", Qe);
      pe.push(Qe);
      const je = ce < re && function(ee) {
        let {
          client: Qe,
          playedS: je,
          hidden: le,
          snapshot: Me
        } = ee;
        return "home" === Qe && !0 === Me.afterJoin && !le && null !== je && je < Ye
      }(ee);
      je && ce++, (je || pe.length >= Re) && ge()
    }

    function ge() {
      for (const ee of pe.splice(0))(0, Me.p)("memory", ee)
    }
    const te = {
      loading: Ne.g,
      inGame: ee => "inGame" === ee
    };

    function Be() {
      if (Se >= Ke) return;
      const ee = new Ae(performance.now());
      ee.sample(Ge().snapshot);
      const Qe = setInterval((() => {
        ee.sample(Ge().snapshot);
        const Qe = ee.due(performance.now());
        null !== Qe && ze(Qe)
      }), oe);
      ve = {
        peak: ee,
        timer: Qe
      }
    }

    function ze(ee) {
      null !== ve && (clearInterval(ve.timer), Se++, (0, Me.p)("memory", ve.peak.line(ee, performance.now())), ve = null)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);