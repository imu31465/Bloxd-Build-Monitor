export const id = 73;
export const ids = [73];
export const modules = {
  55438: (OO, yO, EO) => {
    EO.d(yO, {
      SpawnDebug: () => dO
    });
    var kO = EO(1527);
    const LO = 6e4;

    function zO(OO) {
      return `${OO[0].toFixed(1)}, ${OO[1].toFixed(1)}, ${OO[2].toFixed(1)}`
    }

    function nO(OO) {
      return OO ? "stored" : "NOT stored"
    }
    class dO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = OO, this.now = yO, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = OO, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, kO.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(OO) {
        return [this.source.chunkLoaded(OO[0], OO[1], OO[2]), this.source.chunkLoaded(OO[0], OO[1] - 1, OO[2])]
      }
      poll() {
        const OO = this.now(),
          yO = this.position,
          EO = this.source.position(yO) && Number.isFinite(yO[0]) && Number.isFinite(yO[1]) && Number.isFinite(yO[2]);
        if (this.spawnMs < 0) {
          if (EO) {
            this.spawnMs = OO;
            const [EO, LO] = this.chunks(yO);
            (0, kO.j)("spawn", `spawn at ${zO(yO)}, ${Math.round(OO-this.joinedMs)} ms after join: chunk ${nO(EO)}, chunk under ${nO(LO)}`), EO && LO && this.stop()
          } else OO - this.joinedMs >= LO && ((0, kO.j)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [dO, BO] = EO ? this.chunks(yO) : [!1, !1];
        if (dO && BO)(0, kO.j)("spawn", `chunk and chunk under stored ${Math.round(OO-this.spawnMs)} ms after spawn, at ${zO(yO)}`), this.stop();
        else if (OO - this.spawnMs >= LO) {
          const OO = EO ? `at ${zO(yO)}: chunk ${nO(dO)}, chunk under ${nO(BO)}` : "position unknown";
          (0, kO.j)("spawn", `chunks still not both stored 60 s after spawn, ${OO}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);