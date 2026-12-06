export const id = 52;
export const ids = [52];
export const modules = {
  6563: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      startMemoryDebug: () => qs
    });
    var ks = ts(2822),
      os = ts(4391);
    const Es = 6e4,
      Ps = 5,
      Os = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const zs = 900,
      hs = 30;
    var ps = ts(1003);
    const xs = [];
    let Ds = 0;

    function qs() {
      (0, os.s)() && (0, os.B)(Hs), fs(), setInterval(fs, Es)
    }

    function fs() {
      var ss;
      const {
        client: Cs,
        playedS: ts,
        snapshot: Es
      } = (0, ps.p)(), qs = null !== (ss = Es.wasmMainMiB) && void 0 !== ss ? ss : function() {
        try {
          return (0, ps.U)((0, ks.u)().buffer.byteLength)
        } catch {
          return null
        }
      }(), fs = {
        client: Cs,
        playedS: ts,
        hidden: document.hidden,
        snapshot: {
          ...Es,
          wasmMainMiB: qs
        }
      }, Ts = function(ss) {
        let {
          client: Cs,
          playedS: ts,
          hidden: ks,
          snapshot: os
        } = ss;
        const Es = [`client=${null!==Cs&&void 0!==Cs?Cs:"none"}`];
        null !== ts && Es.push(`playedS=${ts}`);
        const Ps = os.pageAgeS;
        "number" === typeof Ps && Es.push(`pageAgeS=${Ps}`), Es.push("hidden=" + (ks ? 1 : 0));
        for (const zs of Os) {
          const ss = os[zs];
          "number" === typeof ss && Number.isFinite(ss) && Es.push(`${zs}=${ss}`)
        }
        return Es.join(" ")
      }(fs);
      if (!(0, os.s)()) return void(0, os.k)("memory", Ts);
      xs.push(Ts);
      const Ms = Ds < hs && function(ss) {
        let {
          client: Cs,
          playedS: ts,
          hidden: ks,
          snapshot: os
        } = ss;
        return "home" === Cs && !0 === os.afterJoin && !ks && null !== ts && ts < zs
      }(fs);
      Ms && Ds++, (Ms || xs.length >= Ps) && Hs()
    }

    function Hs() {
      for (const ss of xs.splice(0))(0, os.k)("memory", ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);