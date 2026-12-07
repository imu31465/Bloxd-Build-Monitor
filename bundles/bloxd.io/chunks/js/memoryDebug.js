export const id = 52;
export const ids = [52];
export const modules = {
  6719: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      startMemoryDebug: () => nx
    });
    var Zx = gx(3027),
      Px = gx(4468);
    const Ux = 6e4,
      bx = 5,
      Fx = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const fx = 900,
      zx = 30;
    const kx = 2e3,
      sx = 20,
      ax = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class wx {
      constructor(xx) {
        this.startMs = xx, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(xx) {
        this.samples++;
        for (const gx of ax) {
          const Zx = Nx(xx[gx]);
          var px;
          if (null !== Zx) this.peak.set(gx, Math.max(null !== (px = this.peak.get(gx)) && void 0 !== px ? px : Zx, Zx))
        }
      }
      inGame(xx, px) {
        this.sample(px), null === this.inGameMs && (this.inGameMs = xx, this.inGameFootprintMiB = Nx(px.footprintMiB), this.inGameGpuMiB = Nx(px.gpuMiB))
      }
      due(xx) {
        return null !== this.inGameMs ? xx - this.inGameMs >= 6e4 ? "settled" : null : xx - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(xx, px) {
        const gx = [`join peak (${xx}): joinS=${lx(px-this.startMs)}`];
        null !== this.inGameMs && gx.push(`inGameS=${lx(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && gx.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && gx.push(`inGameGpuMiB=${this.inGameGpuMiB}`), gx.push(`samples=${this.samples}`);
        for (const Zx of ax) {
          const xx = this.peak.get(Zx);
          void 0 !== xx && gx.push(`${Zx}=${xx}`)
        }
        return gx.join(" ")
      }
    }

    function Nx(xx) {
      return "number" === typeof xx && Number.isFinite(xx) ? xx : null
    }

    function lx(xx) {
      return Math.round(xx / 100) / 10
    }
    var Ix = gx(24),
      cx = gx(1052),
      vx = gx(32);
    const dx = [];
    let Yx = 0,
      qx = null,
      hx = 0;

    function nx() {
      (0, Px.l)() && (0, Px.r)(Tx), Lx(), setInterval(Lx, Ux),
        function() {
          let xx = Ix.e.get("gameState");
          (0, Ix.k)(xx) && Hx();
          vx.m.subscribe("appManagerUpdated|gameState", (px => {
            const gx = function(xx, px, gx, Zx) {
              return Zx.loading(px) && !Zx.loading(xx) ? gx ? "restart" : "start" : gx ? Zx.inGame(px) ? "inGame" : Zx.loading(px) ? null : "end" : null
            }(xx, px, null !== qx, Cx);
            if (xx = px, "restart" !== gx && "end" !== gx || Bx("left"), "start" === gx || "restart" === gx) Hx();
            else if ("inGame" === gx) {
              var Zx;
              null === (Zx = qx) || void 0 === Zx || Zx.peak.inGame(performance.now(), ox().snapshot)
            }
          }))
        }()
    }

    function ox() {
      var xx;
      const {
        client: px,
        playedS: gx,
        snapshot: Px
      } = (0, cx.r)(), Ux = null !== (xx = Px.wasmMainMiB) && void 0 !== xx ? xx : function() {
        try {
          return (0, cx.M)((0, Zx.r)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: px,
        playedS: gx,
        hidden: document.hidden,
        snapshot: {
          ...Px,
          wasmMainMiB: Ux
        }
      }
    }

    function Lx() {
      const xx = ox(),
        px = function(xx) {
          let {
            client: px,
            playedS: gx,
            hidden: Zx,
            snapshot: Px
          } = xx;
          const Ux = [`client=${null!==px&&void 0!==px?px:"none"}`];
          null !== gx && Ux.push(`playedS=${gx}`);
          const bx = Px.pageAgeS;
          "number" === typeof bx && Ux.push(`pageAgeS=${bx}`), Ux.push("hidden=" + (Zx ? 1 : 0));
          for (const fx of Fx) {
            const xx = Px[fx];
            "number" === typeof xx && Number.isFinite(xx) && Ux.push(`${fx}=${xx}`)
          }
          return Ux.join(" ")
        }(xx);
      if (!(0, Px.l)()) return void(0, Px.i)("memory", px);
      dx.push(px);
      const gx = Yx < zx && function(xx) {
        let {
          client: px,
          playedS: gx,
          hidden: Zx,
          snapshot: Px
        } = xx;
        return "home" === px && !0 === Px.afterJoin && !Zx && null !== gx && gx < fx
      }(xx);
      gx && Yx++, (gx || dx.length >= bx) && Tx()
    }

    function Tx() {
      for (const xx of dx.splice(0))(0, Px.i)("memory", xx)
    }
    const Cx = {
      loading: Ix.k,
      inGame: xx => "inGame" === xx
    };

    function Hx() {
      if (hx >= sx) return;
      const xx = new wx(performance.now());
      xx.sample(ox().snapshot);
      const px = setInterval((() => {
        xx.sample(ox().snapshot);
        const px = xx.due(performance.now());
        null !== px && Bx(px)
      }), kx);
      qx = {
        peak: xx,
        timer: px
      }
    }

    function Bx(xx) {
      null !== qx && (clearInterval(qx.timer), hx++, (0, Px.i)("memory", qx.peak.line(xx, performance.now())), qx = null)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);