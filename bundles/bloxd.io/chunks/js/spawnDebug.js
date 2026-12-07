export const id = 72;
export const ids = [72];
export const modules = {
  57368: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      POLL_MS: () => Vb,
      SpawnDebug: () => fb,
      WATCH_MS: () => Hb
    });
    var Yb = Qb(4419);
    const Vb = 250,
      Hb = 6e4;

    function Sb(bb) {
      return `${bb[0].toFixed(1)}, ${bb[1].toFixed(1)}, ${bb[2].toFixed(1)}`
    }

    function rb(bb) {
      return bb ? "stored" : "NOT stored"
    }
    class fb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = bb, this.now = Lb, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = bb, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), Vb)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Yb.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(bb) {
        return [this.source.chunkLoaded(bb[0], bb[1], bb[2]), this.source.chunkLoaded(bb[0], bb[1] - 1, bb[2])]
      }
      poll() {
        const bb = this.now(),
          Lb = this.position,
          Qb = this.source.position(Lb) && Number.isFinite(Lb[0]) && Number.isFinite(Lb[1]) && Number.isFinite(Lb[2]);
        if (this.spawnMs < 0) {
          if (Qb) {
            this.spawnMs = bb;
            const [Qb, Vb] = this.chunks(Lb);
            (0, Yb.j)("spawn", `spawn at ${Sb(Lb)}, ${Math.round(bb-this.joinedMs)} ms after join: chunk ${rb(Qb)}, chunk under ${rb(Vb)}`), Qb && Vb && this.stop()
          } else bb - this.joinedMs >= Hb && ((0, Yb.j)("spawn", `no spawn position ${Hb/1e3} s after join`), this.stop());
          return
        }
        const [Vb, fb] = Qb ? this.chunks(Lb) : [!1, !1];
        if (Vb && fb)(0, Yb.j)("spawn", `chunk and chunk under stored ${Math.round(bb-this.spawnMs)} ms after spawn, at ${Sb(Lb)}`), this.stop();
        else if (bb - this.spawnMs >= Hb) {
          const bb = Qb ? `at ${Sb(Lb)}: chunk ${rb(Vb)}, chunk under ${rb(fb)}` : "position unknown";
          (0, Yb.j)("spawn", `chunks still not both stored ${Hb/1e3} s after spawn, ${bb}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);