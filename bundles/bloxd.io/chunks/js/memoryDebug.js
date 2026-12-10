export const id = 52;
export const ids = [52];
export const modules = {
  6976: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startMemoryDebug: () => Ds
    });
    var us = Gs(3018),
      ns = Gs(2745);
    const cs = 6e4,
      Es = 5,
      Ks = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const bs = 900,
      os = 30;
    const Zs = 2e3,
      Us = 20,
      Ps = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class xs {
      constructor(ss) {
        this.startMs = ss, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ss) {
        this.samples++;
        for (const Gs of Ps) {
          const us = qs(ss[Gs]);
          var ws;
          if (null !== us) this.peak.set(Gs, Math.max(null !== (ws = this.peak.get(Gs)) && void 0 !== ws ? ws : us, us))
        }
      }
      inGame(ss, ws) {
        this.sample(ws), null === this.inGameMs && (this.inGameMs = ss, this.inGameFootprintMiB = qs(ws.footprintMiB), this.inGameGpuMiB = qs(ws.gpuMiB))
      }
      due(ss) {
        return null !== this.inGameMs ? ss - this.inGameMs >= 6e4 ? "settled" : null : ss - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ss, ws) {
        const Gs = [`join peak (${ss}): joinS=${ks(ws-this.startMs)}`];
        null !== this.inGameMs && Gs.push(`inGameS=${ks(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Gs.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Gs.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Gs.push(`samples=${this.samples}`);
        for (const us of Ps) {
          const ss = this.peak.get(us);
          void 0 !== ss && Gs.push(`${us}=${ss}`)
        }
        return Gs.join(" ")
      }
    }

    function qs(ss) {
      return "number" === typeof ss && Number.isFinite(ss) ? ss : null
    }

    function ks(ss) {
      return Math.round(ss / 100) / 10
    }
    var Qs = Gs(22),
      Ms = Gs(995),
      ls = Gs(25);
    const Cs = [];
    let ms = 0,
      gs = null,
      rs = 0;

    function Ds() {
      (0, ns.q)() && (0, ns.w)(zs), Fs(), setInterval(Fs, cs),
        function() {
          let ss = Qs.e.get("gameState");
          (0, Qs.l)(ss) && Is();
          ls.j.subscribe("appManagerUpdated|gameState", (ws => {
            const Gs = function(ss, ws, Gs, us) {
              return us.loading(ws) && !us.loading(ss) ? Gs ? "restart" : "start" : Gs ? us.inGame(ws) ? "inGame" : us.loading(ws) ? null : "end" : null
            }(ss, ws, null !== gs, Os);
            if (ss = ws, "restart" !== Gs && "end" !== Gs || es("left"), "start" === Gs || "restart" === Gs) Is();
            else if ("inGame" === Gs) {
              var us;
              null === (us = gs) || void 0 === us || us.peak.inGame(performance.now(), ys().snapshot)
            }
          }))
        }()
    }

    function ys() {
      var ss;
      const {
        client: ws,
        playedS: Gs,
        snapshot: ns
      } = (0, Ms.s)(), cs = null !== (ss = ns.wasmMainMiB) && void 0 !== ss ? ss : function() {
        try {
          return (0, Ms.Z)((0, us.r)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: ws,
        playedS: Gs,
        hidden: document.hidden,
        snapshot: {
          ...ns,
          wasmMainMiB: cs
        }
      }
    }

    function Fs() {
      const ss = ys(),
        ws = function(ss) {
          let {
            client: ws,
            playedS: Gs,
            hidden: us,
            snapshot: ns
          } = ss;
          const cs = [`client=${null!==ws&&void 0!==ws?ws:"none"}`];
          null !== Gs && cs.push(`playedS=${Gs}`);
          const Es = ns.pageAgeS;
          "number" === typeof Es && cs.push(`pageAgeS=${Es}`), cs.push("hidden=" + (us ? 1 : 0));
          for (const bs of Ks) {
            const ss = ns[bs];
            "number" === typeof ss && Number.isFinite(ss) && cs.push(`${bs}=${ss}`)
          }
          return cs.join(" ")
        }(ss);
      if (!(0, ns.q)()) return void(0, ns.l)("memory", ws);
      Cs.push(ws);
      const Gs = ms < os && function(ss) {
        let {
          client: ws,
          playedS: Gs,
          hidden: us,
          snapshot: ns
        } = ss;
        return "home" === ws && !0 === ns.afterJoin && !us && null !== Gs && Gs < bs
      }(ss);
      Gs && ms++, (Gs || Cs.length >= Es) && zs()
    }

    function zs() {
      for (const ss of Cs.splice(0))(0, ns.l)("memory", ss)
    }
    const Os = {
      loading: Qs.l,
      inGame: ss => "inGame" === ss
    };

    function Is() {
      if (rs >= Us) return;
      const ss = new xs(performance.now());
      ss.sample(ys().snapshot);
      const ws = setInterval((() => {
        ss.sample(ys().snapshot);
        const ws = ss.due(performance.now());
        null !== ws && es(ws)
      }), Zs);
      gs = {
        peak: ss,
        timer: ws
      }
    }

    function es(ss) {
      null !== gs && (clearInterval(gs.timer), rs++, (0, ns.l)("memory", gs.peak.line(ss, performance.now())), gs = null)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);