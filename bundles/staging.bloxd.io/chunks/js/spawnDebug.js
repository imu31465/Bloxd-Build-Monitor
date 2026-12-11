export const id = 73;
export const ids = [73];
export const modules = {
  54404: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      SpawnDebug: () => ox
    });
    var Kx = Hx(2888);
    const rx = 6e4;

    function vx(xx) {
      return `${xx[0].toFixed(1)}, ${xx[1].toFixed(1)}, ${xx[2].toFixed(1)}`
    }

    function Bx(xx) {
      return xx ? "stored" : "NOT stored"
    }
    class ox {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = xx, this.now = Ex, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = xx, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Kx.m)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(xx) {
        return [this.source.chunkLoaded(xx[0], xx[1], xx[2]), this.source.chunkLoaded(xx[0], xx[1] - 1, xx[2])]
      }
      poll() {
        const xx = this.now(),
          Ex = this.position,
          Hx = this.source.position(Ex) && Number.isFinite(Ex[0]) && Number.isFinite(Ex[1]) && Number.isFinite(Ex[2]);
        if (this.spawnMs < 0) {
          if (Hx) {
            this.spawnMs = xx;
            const [Hx, rx] = this.chunks(Ex);
            (0, Kx.m)("spawn", `spawn at ${vx(Ex)}, ${Math.round(xx-this.joinedMs)} ms after join: chunk ${Bx(Hx)}, chunk under ${Bx(rx)}`), Hx && rx && this.stop()
          } else xx - this.joinedMs >= rx && ((0, Kx.m)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [ox, fx] = Hx ? this.chunks(Ex) : [!1, !1];
        if (ox && fx)(0, Kx.m)("spawn", `chunk and chunk under stored ${Math.round(xx-this.spawnMs)} ms after spawn, at ${vx(Ex)}`), this.stop();
        else if (xx - this.spawnMs >= rx) {
          const xx = Hx ? `at ${vx(Ex)}: chunk ${Bx(ox)}, chunk under ${Bx(fx)}` : "position unknown";
          (0, Kx.m)("spawn", `chunks still not both stored 60 s after spawn, ${xx}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);