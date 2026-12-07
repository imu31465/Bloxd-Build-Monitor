export const id = 72;
export const ids = [72];
export const modules = {
  57169: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      POLL_MS: () => Px,
      SpawnDebug: () => fx,
      WATCH_MS: () => Ux
    });
    var Zx = gx(4468);
    const Px = 250,
      Ux = 6e4;

    function bx(xx) {
      return `${xx[0].toFixed(1)}, ${xx[1].toFixed(1)}, ${xx[2].toFixed(1)}`
    }

    function Fx(xx) {
      return xx ? "stored" : "NOT stored"
    }
    class fx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = xx, this.now = px, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = xx, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), Px)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Zx.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(xx) {
        return [this.source.chunkLoaded(xx[0], xx[1], xx[2]), this.source.chunkLoaded(xx[0], xx[1] - 1, xx[2])]
      }
      poll() {
        const xx = this.now(),
          px = this.position,
          gx = this.source.position(px) && Number.isFinite(px[0]) && Number.isFinite(px[1]) && Number.isFinite(px[2]);
        if (this.spawnMs < 0) {
          if (gx) {
            this.spawnMs = xx;
            const [gx, Px] = this.chunks(px);
            (0, Zx.i)("spawn", `spawn at ${bx(px)}, ${Math.round(xx-this.joinedMs)} ms after join: chunk ${Fx(gx)}, chunk under ${Fx(Px)}`), gx && Px && this.stop()
          } else xx - this.joinedMs >= Ux && ((0, Zx.i)("spawn", `no spawn position ${Ux/1e3} s after join`), this.stop());
          return
        }
        const [Px, fx] = gx ? this.chunks(px) : [!1, !1];
        if (Px && fx)(0, Zx.i)("spawn", `chunk and chunk under stored ${Math.round(xx-this.spawnMs)} ms after spawn, at ${bx(px)}`), this.stop();
        else if (xx - this.spawnMs >= Ux) {
          const xx = gx ? `at ${bx(px)}: chunk ${Fx(Px)}, chunk under ${Fx(fx)}` : "position unknown";
          (0, Zx.i)("spawn", `chunks still not both stored ${Ux/1e3} s after spawn, ${xx}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);