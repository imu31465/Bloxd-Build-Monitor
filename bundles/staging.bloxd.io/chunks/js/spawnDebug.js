export const id = 72;
export const ids = [72];
export const modules = {
  57631: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      POLL_MS: () => ns,
      SpawnDebug: () => bs,
      WATCH_MS: () => cs
    });
    var us = Gs(2745);
    const ns = 250,
      cs = 6e4;

    function Es(ss) {
      return `${ss[0].toFixed(1)}, ${ss[1].toFixed(1)}, ${ss[2].toFixed(1)}`
    }

    function Ks(ss) {
      return ss ? "stored" : "NOT stored"
    }
    class bs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ss, this.now = ws, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ss, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), ns)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, us.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ss) {
        return [this.source.chunkLoaded(ss[0], ss[1], ss[2]), this.source.chunkLoaded(ss[0], ss[1] - 1, ss[2])]
      }
      poll() {
        const ss = this.now(),
          ws = this.position,
          Gs = this.source.position(ws) && Number.isFinite(ws[0]) && Number.isFinite(ws[1]) && Number.isFinite(ws[2]);
        if (this.spawnMs < 0) {
          if (Gs) {
            this.spawnMs = ss;
            const [Gs, ns] = this.chunks(ws);
            (0, us.l)("spawn", `spawn at ${Es(ws)}, ${Math.round(ss-this.joinedMs)} ms after join: chunk ${Ks(Gs)}, chunk under ${Ks(ns)}`), Gs && ns && this.stop()
          } else ss - this.joinedMs >= cs && ((0, us.l)("spawn", `no spawn position ${cs/1e3} s after join`), this.stop());
          return
        }
        const [ns, bs] = Gs ? this.chunks(ws) : [!1, !1];
        if (ns && bs)(0, us.l)("spawn", `chunk and chunk under stored ${Math.round(ss-this.spawnMs)} ms after spawn, at ${Es(ws)}`), this.stop();
        else if (ss - this.spawnMs >= cs) {
          const ss = Gs ? `at ${Es(ws)}: chunk ${Ks(ns)}, chunk under ${Ks(bs)}` : "position unknown";
          (0, us.l)("spawn", `chunks still not both stored ${cs/1e3} s after spawn, ${ss}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);