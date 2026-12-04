export const id = 52;
export const ids = [52];
export const modules = {
  6506: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      startMemoryDebug: () => ws
    });
    var fs = xs(2822),
      Bs = xs(4348);
    const Gs = 6e4,
      Ys = 5,
      Xs = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const rs = 900,
      Es = 30;
    var qs = xs(1018);
    const Ns = [];
    let Ks = 0;

    function ws() {
      (0, Bs.q)() && (0, Bs.w)(Vs), Ls(), setInterval(Ls, Gs)
    }

    function Ls() {
      var ss;
      const {
        client: ds,
        playedS: xs,
        snapshot: Gs
      } = (0, qs.p)(), ws = null !== (ss = Gs.wasmMainMiB) && void 0 !== ss ? ss : function() {
        try {
          return (0, qs.T)((0, fs.v)().buffer.byteLength)
        } catch {
          return null
        }
      }(), Ls = {
        client: ds,
        playedS: xs,
        hidden: document.hidden,
        snapshot: {
          ...Gs,
          wasmMainMiB: ws
        }
      }, Fs = function(ss) {
        let {
          client: ds,
          playedS: xs,
          hidden: fs,
          snapshot: Bs
        } = ss;
        const Gs = [`client=${null!==ds&&void 0!==ds?ds:"none"}`];
        null !== xs && Gs.push(`playedS=${xs}`);
        const Ys = Bs.pageAgeS;
        "number" === typeof Ys && Gs.push(`pageAgeS=${Ys}`), Gs.push("hidden=" + (fs ? 1 : 0));
        for (const rs of Xs) {
          const ss = Bs[rs];
          "number" === typeof ss && Number.isFinite(ss) && Gs.push(`${rs}=${ss}`)
        }
        return Gs.join(" ")
      }(Ls);
      if (!(0, Bs.q)()) return void(0, Bs.k)("memory", Fs);
      Ns.push(Fs);
      const is = Ks < Es && function(ss) {
        let {
          client: ds,
          playedS: xs,
          hidden: fs,
          snapshot: Bs
        } = ss;
        return "home" === ds && !0 === Bs.afterJoin && !fs && null !== xs && xs < rs
      }(Ls);
      is && Ks++, (is || Ns.length >= Ys) && Vs()
    }

    function Vs() {
      for (const ss of Ns.splice(0))(0, Bs.k)("memory", ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);