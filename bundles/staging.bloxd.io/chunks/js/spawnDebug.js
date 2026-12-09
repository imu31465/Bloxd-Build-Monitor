export const id = 72;
export const ids = [72];
export const modules = {
  57917: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      POLL_MS: () => Rt,
      SpawnDebug: () => Gt,
      WATCH_MS: () => At
    });
    var Lt = ht(2792);
    const Rt = 250,
      At = 6e4;

    function bt(tt) {
      return `${tt[0].toFixed(1)}, ${tt[1].toFixed(1)}, ${tt[2].toFixed(1)}`
    }

    function Ut(tt) {
      return tt ? "stored" : "NOT stored"
    }
    class Gt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = tt, this.now = pt, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = tt, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), Rt)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Lt.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(tt) {
        return [this.source.chunkLoaded(tt[0], tt[1], tt[2]), this.source.chunkLoaded(tt[0], tt[1] - 1, tt[2])]
      }
      poll() {
        const tt = this.now(),
          pt = this.position,
          ht = this.source.position(pt) && Number.isFinite(pt[0]) && Number.isFinite(pt[1]) && Number.isFinite(pt[2]);
        if (this.spawnMs < 0) {
          if (ht) {
            this.spawnMs = tt;
            const [ht, Rt] = this.chunks(pt);
            (0, Lt.j)("spawn", `spawn at ${bt(pt)}, ${Math.round(tt-this.joinedMs)} ms after join: chunk ${Ut(ht)}, chunk under ${Ut(Rt)}`), ht && Rt && this.stop()
          } else tt - this.joinedMs >= At && ((0, Lt.j)("spawn", `no spawn position ${At/1e3} s after join`), this.stop());
          return
        }
        const [Rt, Gt] = ht ? this.chunks(pt) : [!1, !1];
        if (Rt && Gt)(0, Lt.j)("spawn", `chunk and chunk under stored ${Math.round(tt-this.spawnMs)} ms after spawn, at ${bt(pt)}`), this.stop();
        else if (tt - this.spawnMs >= At) {
          const tt = ht ? `at ${bt(pt)}: chunk ${Ut(Rt)}, chunk under ${Ut(Gt)}` : "position unknown";
          (0, Lt.j)("spawn", `chunks still not both stored ${At/1e3} s after spawn, ${tt}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);