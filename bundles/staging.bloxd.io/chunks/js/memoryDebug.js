export const id = 49;
export const ids = [49];
export const modules = {
  5866: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      startMemoryDebug: () => Xx
    });
    var rx = Ox(2671),
      Kx = Ox(4160);
    const hx = 6e4,
      cx = 5,
      Jx = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const tx = 900,
      Sx = 30;
    var Dx = Ox(773);
    const ox = [];
    let ix = 0;

    function Xx() {
      (0, Kx.r)() && (0, Kx.y)(jx), Ix(), setInterval(Ix, hx)
    }

    function Ix() {
      var xx;
      const {
        client: Hx,
        playedS: Ox,
        snapshot: hx
      } = (0, Dx.t)(), Xx = null !== (xx = hx.wasmMainMiB) && void 0 !== xx ? xx : function() {
        try {
          return (0, Dx.R)((0, rx.t)().buffer.byteLength)
        } catch {
          return null
        }
      }(), Ix = {
        client: Hx,
        playedS: Ox,
        hidden: document.hidden,
        snapshot: {
          ...hx,
          wasmMainMiB: Xx
        }
      }, Nx = function(xx) {
        let {
          client: Hx,
          playedS: Ox,
          hidden: rx,
          snapshot: Kx
        } = xx;
        const hx = [`client=${null!==Hx&&void 0!==Hx?Hx:"none"}`];
        null !== Ox && hx.push(`playedS=${Ox}`);
        const cx = Kx.pageAgeS;
        "number" === typeof cx && hx.push(`pageAgeS=${cx}`), hx.push("hidden=" + (rx ? 1 : 0));
        for (const tx of Jx) {
          const xx = Kx[tx];
          "number" === typeof xx && Number.isFinite(xx) && hx.push(`${tx}=${xx}`)
        }
        return hx.join(" ")
      }(Ix);
      if (!(0, Kx.r)()) return void(0, Kx.j)("memory", Nx);
      ox.push(Nx);
      const Ax = ix < Sx && function(xx) {
        let {
          client: Hx,
          playedS: Ox,
          hidden: rx,
          snapshot: Kx
        } = xx;
        return "home" === Hx && !0 === Kx.afterJoin && !rx && null !== Ox && Ox < tx
      }(Ix);
      Ax && ix++, (Ax || ox.length >= cx) && jx()
    }

    function jx() {
      for (const xx of ox.splice(0))(0, Kx.j)("memory", xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);