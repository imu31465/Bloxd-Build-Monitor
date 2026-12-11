export const id = 53;
export const ids = [53];
export const modules = {
  7066: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      startMemoryDebug: () => tx
    });
    var Kx = Hx(3139),
      rx = Hx(2888);
    const vx = 6e4,
      Bx = 5,
      ox = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const fx = 900,
      cx = 30;
    const Tx = 2e3,
      px = 20,
      hx = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Px {
      constructor(xx) {
        this.startMs = xx, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(xx) {
        this.samples++;
        for (const Hx of hx) {
          const Kx = Zx(xx[Hx]);
          var Ex;
          if (null !== Kx) this.peak.set(Hx, Math.max(null !== (Ex = this.peak.get(Hx)) && void 0 !== Ex ? Ex : Kx, Kx))
        }
      }
      inGame(xx, Ex) {
        this.sample(Ex), null === this.inGameMs && (this.inGameMs = xx, this.inGameFootprintMiB = Zx(Ex.footprintMiB), this.inGameGpuMiB = Zx(Ex.gpuMiB))
      }
      due(xx) {
        return null !== this.inGameMs ? xx - this.inGameMs >= 6e4 ? "settled" : null : xx - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(xx, Ex) {
        const Hx = [`join peak (${xx}): joinS=${jx(Ex-this.startMs)}`];
        null !== this.inGameMs && Hx.push(`inGameS=${jx(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Hx.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Hx.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Hx.push(`samples=${this.samples}`);
        for (const Kx of hx) {
          const xx = this.peak.get(Kx);
          void 0 !== xx && Hx.push(`${Kx}=${xx}`)
        }
        return Hx.join(" ")
      }
    }

    function Zx(xx) {
      return "number" === typeof xx && Number.isFinite(xx) ? xx : null
    }

    function jx(xx) {
      return Math.round(xx / 100) / 10
    }
    var Yx = Hx(25),
      Sx = Hx(1168),
      dx = Hx(30);
    const Gx = [];
    let ux = 0,
      ax = null,
      Rx = 0;

    function tx() {
      (0, rx.s)() && (0, rx.A)(Qx), bx(), setInterval(bx, vx),
        function() {
          let xx = Yx.d.get("gameState");
          (0, Yx.h)(xx) && wx();
          dx.l.subscribe("appManagerUpdated|gameState", (Ex => {
            const Hx = function(xx, Ex, Hx, Kx) {
              return Kx.loading(Ex) && !Kx.loading(xx) ? Hx ? "restart" : "start" : Hx ? Kx.inGame(Ex) ? "inGame" : Kx.loading(Ex) ? null : "end" : null
            }(xx, Ex, null !== ax, nx);
            if (xx = Ex, "restart" !== Hx && "end" !== Hx || Dx("left"), "start" === Hx || "restart" === Hx) wx();
            else if ("inGame" === Hx) {
              var Kx;
              null === (Kx = ax) || void 0 === Kx || Kx.peak.inGame(performance.now(), Ax().snapshot)
            }
          }))
        }()
    }

    function Ax() {
      var xx;
      const {
        client: Ex,
        playedS: Hx,
        snapshot: rx
      } = (0, Sx.u)(), vx = null !== (xx = rx.wasmMainMiB) && void 0 !== xx ? xx : function() {
        try {
          return (0, Sx.bb)((0, Kx.t)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Ex,
        playedS: Hx,
        hidden: document.hidden,
        snapshot: {
          ...rx,
          wasmMainMiB: vx
        }
      }
    }

    function bx() {
      const xx = Ax(),
        Ex = function(xx) {
          let {
            client: Ex,
            playedS: Hx,
            hidden: Kx,
            snapshot: rx
          } = xx;
          const vx = [`client=${null!==Ex&&void 0!==Ex?Ex:"none"}`];
          null !== Hx && vx.push(`playedS=${Hx}`);
          const Bx = rx.pageAgeS;
          "number" === typeof Bx && vx.push(`pageAgeS=${Bx}`), vx.push("hidden=" + (Kx ? 1 : 0));
          for (const fx of ox) {
            const xx = rx[fx];
            "number" === typeof xx && Number.isFinite(xx) && vx.push(`${fx}=${xx}`)
          }
          return vx.join(" ")
        }(xx);
      if (!(0, rx.s)()) return void(0, rx.m)("memory", Ex);
      Gx.push(Ex);
      const Hx = ux < cx && function(xx) {
        let {
          client: Ex,
          playedS: Hx,
          hidden: Kx,
          snapshot: rx
        } = xx;
        return "home" === Ex && !0 === rx.afterJoin && !Kx && null !== Hx && Hx < fx
      }(xx);
      Hx && ux++, (Hx || Gx.length >= Bx) && Qx()
    }

    function Qx() {
      for (const xx of Gx.splice(0))(0, rx.m)("memory", xx)
    }
    const nx = {
      loading: Yx.h,
      inGame: xx => "inGame" === xx
    };

    function wx() {
      if (Rx >= px) return;
      const xx = new Px(performance.now());
      xx.sample(Ax().snapshot);
      const Ex = setInterval((() => {
        xx.sample(Ax().snapshot);
        const Ex = xx.due(performance.now());
        null !== Ex && Dx(Ex)
      }), Tx);
      ax = {
        peak: xx,
        timer: Ex
      }
    }

    function Dx(xx) {
      null !== ax && (clearInterval(ax.timer), Rx++, (0, rx.m)("memory", ax.peak.line(xx, performance.now())), ax = null)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);