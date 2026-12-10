export const id = 53;
export const ids = [53];
export const modules = {
  6888: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      startMemoryDebug: () => Qr
    });
    var mr = or(3042),
      xr = or(2763);
    const Vr = 6e4,
      Zr = 5,
      dr = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Rr = 900,
      gr = 30;
    const Xr = 2e3,
      nr = 20,
      Sr = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Er {
      constructor(rr) {
        this.startMs = rr, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(rr) {
        this.samples++;
        for (const or of Sr) {
          const mr = Br(rr[or]);
          var Wr;
          if (null !== mr) this.peak.set(or, Math.max(null !== (Wr = this.peak.get(or)) && void 0 !== Wr ? Wr : mr, mr))
        }
      }
      inGame(rr, Wr) {
        this.sample(Wr), null === this.inGameMs && (this.inGameMs = rr, this.inGameFootprintMiB = Br(Wr.footprintMiB), this.inGameGpuMiB = Br(Wr.gpuMiB))
      }
      due(rr) {
        return null !== this.inGameMs ? rr - this.inGameMs >= 6e4 ? "settled" : null : rr - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(rr, Wr) {
        const or = [`join peak (${rr}): joinS=${Nr(Wr-this.startMs)}`];
        null !== this.inGameMs && or.push(`inGameS=${Nr(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && or.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && or.push(`inGameGpuMiB=${this.inGameGpuMiB}`), or.push(`samples=${this.samples}`);
        for (const mr of Sr) {
          const rr = this.peak.get(mr);
          void 0 !== rr && or.push(`${mr}=${rr}`)
        }
        return or.join(" ")
      }
    }

    function Br(rr) {
      return "number" === typeof rr && Number.isFinite(rr) ? rr : null
    }

    function Nr(rr) {
      return Math.round(rr / 100) / 10
    }
    var Ur = or(20),
      zr = or(1133),
      Dr = or(25);
    const pr = [];
    let Kr = 0,
      Lr = null,
      lr = 0;

    function Qr() {
      (0, xr.s)() && (0, xr.B)(Cr), ar(), setInterval(ar, Vr),
        function() {
          let rr = Ur.d.get("gameState");
          (0, Ur.l)(rr) && fr();
          Dr.l.subscribe("appManagerUpdated|gameState", (Wr => {
            const or = function(rr, Wr, or, mr) {
              return mr.loading(Wr) && !mr.loading(rr) ? or ? "restart" : "start" : or ? mr.inGame(Wr) ? "inGame" : mr.loading(Wr) ? null : "end" : null
            }(rr, Wr, null !== Lr, Ar);
            if (rr = Wr, "restart" !== or && "end" !== or || wr("left"), "start" === or || "restart" === or) fr();
            else if ("inGame" === or) {
              var mr;
              null === (mr = Lr) || void 0 === mr || mr.peak.inGame(performance.now(), Fr().snapshot)
            }
          }))
        }()
    }

    function Fr() {
      var rr;
      const {
        client: Wr,
        playedS: or,
        snapshot: xr
      } = (0, zr.u)(), Vr = null !== (rr = xr.wasmMainMiB) && void 0 !== rr ? rr : function() {
        try {
          return (0, zr.X)((0, mr.v)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Wr,
        playedS: or,
        hidden: document.hidden,
        snapshot: {
          ...xr,
          wasmMainMiB: Vr
        }
      }
    }

    function ar() {
      const rr = Fr(),
        Wr = function(rr) {
          let {
            client: Wr,
            playedS: or,
            hidden: mr,
            snapshot: xr
          } = rr;
          const Vr = [`client=${null!==Wr&&void 0!==Wr?Wr:"none"}`];
          null !== or && Vr.push(`playedS=${or}`);
          const Zr = xr.pageAgeS;
          "number" === typeof Zr && Vr.push(`pageAgeS=${Zr}`), Vr.push("hidden=" + (mr ? 1 : 0));
          for (const Rr of dr) {
            const rr = xr[Rr];
            "number" === typeof rr && Number.isFinite(rr) && Vr.push(`${Rr}=${rr}`)
          }
          return Vr.join(" ")
        }(rr);
      if (!(0, xr.s)()) return void(0, xr.k)("memory", Wr);
      pr.push(Wr);
      const or = Kr < gr && function(rr) {
        let {
          client: Wr,
          playedS: or,
          hidden: mr,
          snapshot: xr
        } = rr;
        return "home" === Wr && !0 === xr.afterJoin && !mr && null !== or && or < Rr
      }(rr);
      or && Kr++, (or || pr.length >= Zr) && Cr()
    }

    function Cr() {
      for (const rr of pr.splice(0))(0, xr.k)("memory", rr)
    }
    const Ar = {
      loading: Ur.l,
      inGame: rr => "inGame" === rr
    };

    function fr() {
      if (lr >= nr) return;
      const rr = new Er(performance.now());
      rr.sample(Fr().snapshot);
      const Wr = setInterval((() => {
        rr.sample(Fr().snapshot);
        const Wr = rr.due(performance.now());
        null !== Wr && wr(Wr)
      }), Xr);
      Lr = {
        peak: rr,
        timer: Wr
      }
    }

    function wr(rr) {
      null !== Lr && (clearInterval(Lr.timer), lr++, (0, xr.k)("memory", Lr.peak.line(rr, performance.now())), Lr = null)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);