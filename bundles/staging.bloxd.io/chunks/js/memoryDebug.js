export const id = 52;
export const ids = [52];
export const modules = {
  6415: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      startMemoryDebug: () => os
    });
    var Ps = qs(2794),
      as = qs(4321);
    const Ys = 6e4,
      bs = 5,
      gs = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const vs = 900,
      Fs = 30;
    var zs = qs(1057);
    const Xs = [];
    let ds = 0;

    function os() {
      (0, as.v)() && (0, as.D)(Os), Bs(), setInterval(Bs, Ys)
    }

    function Bs() {
      var ss;
      const {
        client: Ms,
        playedS: qs,
        snapshot: Ys
      } = (0, zs.p)(), os = null !== (ss = Ys.wasmMainMiB) && void 0 !== ss ? ss : function() {
        try {
          return (0, zs.M)((0, Ps.A)().buffer.byteLength)
        } catch {
          return null
        }
      }(), Bs = {
        client: Ms,
        playedS: qs,
        hidden: document.hidden,
        snapshot: {
          ...Ys,
          wasmMainMiB: os
        }
      }, is = function(ss) {
        let {
          client: Ms,
          playedS: qs,
          hidden: Ps,
          snapshot: as
        } = ss;
        const Ys = [`client=${null!==Ms&&void 0!==Ms?Ms:"none"}`];
        null !== qs && Ys.push(`playedS=${qs}`);
        const bs = as.pageAgeS;
        "number" === typeof bs && Ys.push(`pageAgeS=${bs}`), Ys.push("hidden=" + (Ps ? 1 : 0));
        for (const vs of gs) {
          const ss = as[vs];
          "number" === typeof ss && Number.isFinite(ss) && Ys.push(`${vs}=${ss}`)
        }
        return Ys.join(" ")
      }(Bs);
      if (!(0, as.v)()) return void(0, as.k)("memory", is);
      Xs.push(is);
      const Ds = ds < Fs && function(ss) {
        let {
          client: Ms,
          playedS: qs,
          hidden: Ps,
          snapshot: as
        } = ss;
        return "home" === Ms && !0 === as.afterJoin && !Ps && null !== qs && qs < vs
      }(Bs);
      Ds && ds++, (Ds || Xs.length >= bs) && Os()
    }

    function Os() {
      for (const ss of Xs.splice(0))(0, as.k)("memory", ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);