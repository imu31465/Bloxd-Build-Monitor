export const id = 49;
export const ids = [49];
export const modules = {
  5824: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      startMemoryDebug: () => Bs
    });
    var Ts = fs(2454),
      ws = fs(4071);
    const Ds = 6e4,
      Ks = 5,
      ls = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Fs = 900,
      vs = 30;
    var Us = fs(685);
    const Hs = [];
    let as = 0;

    function Bs() {
      (0, ws.p)() && (0, ws.w)(As), Os(), setInterval(Os, Ds)
    }

    function Os() {
      var ss;
      const {
        client: Qs,
        playedS: fs,
        snapshot: Ds
      } = (0, Us.m)(), Bs = null !== (ss = Ds.wasmMainMiB) && void 0 !== ss ? ss : function() {
        try {
          return (0, Us.K)((0, Ts.B)().buffer.byteLength)
        } catch {
          return null
        }
      }(), Os = {
        client: Qs,
        playedS: fs,
        hidden: document.hidden,
        snapshot: {
          ...Ds,
          wasmMainMiB: Bs
        }
      }, Ms = function(ss) {
        let {
          client: Qs,
          playedS: fs,
          hidden: Ts,
          snapshot: ws
        } = ss;
        const Ds = [`client=${null!==Qs&&void 0!==Qs?Qs:"none"}`];
        null !== fs && Ds.push(`playedS=${fs}`);
        const Ks = ws.pageAgeS;
        "number" === typeof Ks && Ds.push(`pageAgeS=${Ks}`), Ds.push("hidden=" + (Ts ? 1 : 0));
        for (const Fs of ls) {
          const ss = ws[Fs];
          "number" === typeof ss && Number.isFinite(ss) && Ds.push(`${Fs}=${ss}`)
        }
        return Ds.join(" ")
      }(Os);
      if (!(0, ws.p)()) return void(0, ws.j)("memory", Ms);
      Hs.push(Ms);
      const ys = as < vs && function(ss) {
        let {
          client: Qs,
          playedS: fs,
          hidden: Ts,
          snapshot: ws
        } = ss;
        return "home" === Qs && !0 === ws.afterJoin && !Ts && null !== fs && fs < Fs
      }(Os);
      ys && as++, (ys || Hs.length >= Ks) && As()
    }

    function As() {
      for (const ss of Hs.splice(0))(0, ws.j)("memory", ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);