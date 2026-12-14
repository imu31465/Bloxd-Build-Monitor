export const id = 73;
export const ids = [73];
export const modules = {
  55573: (pp, op, gp) => {
    gp.d(op, {
      SpawnDebug: () => Dp
    });
    var Zp = gp(1735);
    const Tp = 6e4;

    function zp(pp) {
      return `${pp[0].toFixed(1)}, ${pp[1].toFixed(1)}, ${pp[2].toFixed(1)}`
    }

    function Op(pp) {
      return pp ? "stored" : "NOT stored"
    }
    class Dp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = pp, this.now = op, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = pp, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Zp.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(pp) {
        return [this.source.chunkLoaded(pp[0], pp[1], pp[2]), this.source.chunkLoaded(pp[0], pp[1] - 1, pp[2])]
      }
      poll() {
        const pp = this.now(),
          op = this.position,
          gp = this.source.position(op) && Number.isFinite(op[0]) && Number.isFinite(op[1]) && Number.isFinite(op[2]);
        if (this.spawnMs < 0) {
          if (gp) {
            this.spawnMs = pp;
            const [gp, Tp] = this.chunks(op);
            (0, Zp.l)("spawn", `spawn at ${zp(op)}, ${Math.round(pp-this.joinedMs)} ms after join: chunk ${Op(gp)}, chunk under ${Op(Tp)}`), gp && Tp && this.stop()
          } else pp - this.joinedMs >= Tp && ((0, Zp.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Dp, ap] = gp ? this.chunks(op) : [!1, !1];
        if (Dp && ap)(0, Zp.l)("spawn", `chunk and chunk under stored ${Math.round(pp-this.spawnMs)} ms after spawn, at ${zp(op)}`), this.stop();
        else if (pp - this.spawnMs >= Tp) {
          const pp = gp ? `at ${zp(op)}: chunk ${Op(Dp)}, chunk under ${Op(ap)}` : "position unknown";
          (0, Zp.l)("spawn", `chunks still not both stored 60 s after spawn, ${pp}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);