export const id = 73;
export const ids = [73];
export const modules = {
  55781: (YY, QY, bY) => {
    bY.d(QY, {
      SpawnDebug: () => BY
    });
    var lY = bY(1688);
    const HY = 6e4;

    function vY(YY) {
      return `${YY[0].toFixed(1)}, ${YY[1].toFixed(1)}, ${YY[2].toFixed(1)}`
    }

    function qY(YY) {
      return YY ? "stored" : "NOT stored"
    }
    class BY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = YY, this.now = QY, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = YY, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, lY.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(YY) {
        return [this.source.chunkLoaded(YY[0], YY[1], YY[2]), this.source.chunkLoaded(YY[0], YY[1] - 1, YY[2])]
      }
      poll() {
        const YY = this.now(),
          QY = this.position,
          bY = this.source.position(QY) && Number.isFinite(QY[0]) && Number.isFinite(QY[1]) && Number.isFinite(QY[2]);
        if (this.spawnMs < 0) {
          if (bY) {
            this.spawnMs = YY;
            const [bY, HY] = this.chunks(QY);
            (0, lY.j)("spawn", `spawn at ${vY(QY)}, ${Math.round(YY-this.joinedMs)} ms after join: chunk ${qY(bY)}, chunk under ${qY(HY)}`), bY && HY && this.stop()
          } else YY - this.joinedMs >= HY && ((0, lY.j)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [BY, VY] = bY ? this.chunks(QY) : [!1, !1];
        if (BY && VY)(0, lY.j)("spawn", `chunk and chunk under stored ${Math.round(YY-this.spawnMs)} ms after spawn, at ${vY(QY)}`), this.stop();
        else if (YY - this.spawnMs >= HY) {
          const YY = bY ? `at ${vY(QY)}: chunk ${qY(BY)}, chunk under ${qY(VY)}` : "position unknown";
          (0, lY.j)("spawn", `chunks still not both stored 60 s after spawn, ${YY}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);