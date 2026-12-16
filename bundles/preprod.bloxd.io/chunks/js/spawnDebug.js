export const id = 78;
export const ids = [78];
export const modules = {
  57157: (II, JI, iI) => {
    iI.d(JI, {
      SpawnDebug: () => gI
    });
    var pI = iI(1746);
    const rI = 6e4;

    function mI(II) {
      return `${II[0].toFixed(1)}, ${II[1].toFixed(1)}, ${II[2].toFixed(1)}`
    }

    function EI(II) {
      return II ? "stored" : "NOT stored"
    }
    class gI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = II, this.now = JI, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = II, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, pI.k)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(II) {
        return [this.source.chunkLoaded(II[0], II[1], II[2]), this.source.chunkLoaded(II[0], II[1] - 1, II[2])]
      }
      poll() {
        const II = this.now(),
          JI = this.position,
          iI = this.source.position(JI) && Number.isFinite(JI[0]) && Number.isFinite(JI[1]) && Number.isFinite(JI[2]);
        if (this.spawnMs < 0) {
          if (iI) {
            this.spawnMs = II;
            const [iI, rI] = this.chunks(JI);
            (0, pI.k)("spawn", `spawn at ${mI(JI)}, ${Math.round(II-this.joinedMs)} ms after join: chunk ${EI(iI)}, chunk under ${EI(rI)}`), iI && rI && this.stop()
          } else II - this.joinedMs >= rI && ((0, pI.k)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [gI, wI] = iI ? this.chunks(JI) : [!1, !1];
        if (gI && wI)(0, pI.k)("spawn", `chunk and chunk under stored ${Math.round(II-this.spawnMs)} ms after spawn, at ${mI(JI)}`), this.stop();
        else if (II - this.spawnMs >= rI) {
          const II = iI ? `at ${mI(JI)}: chunk ${EI(gI)}, chunk under ${EI(wI)}` : "position unknown";
          (0, pI.k)("spawn", `chunks still not both stored 60 s after spawn, ${II}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);