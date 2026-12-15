export const id = 76;
export const ids = [76];
export const modules = {
  56472: (DD, JD, FD) => {
    FD.d(JD, {
      SpawnDebug: () => dD
    });
    var kD = FD(1633);
    const sD = 6e4;

    function UD(DD) {
      return `${DD[0].toFixed(1)}, ${DD[1].toFixed(1)}, ${DD[2].toFixed(1)}`
    }

    function xD(DD) {
      return DD ? "stored" : "NOT stored"
    }
    class dD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = DD, this.now = JD, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = DD, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, kD.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(DD) {
        return [this.source.chunkLoaded(DD[0], DD[1], DD[2]), this.source.chunkLoaded(DD[0], DD[1] - 1, DD[2])]
      }
      poll() {
        const DD = this.now(),
          JD = this.position,
          FD = this.source.position(JD) && Number.isFinite(JD[0]) && Number.isFinite(JD[1]) && Number.isFinite(JD[2]);
        if (this.spawnMs < 0) {
          if (FD) {
            this.spawnMs = DD;
            const [FD, sD] = this.chunks(JD);
            (0, kD.h)("spawn", `spawn at ${UD(JD)}, ${Math.round(DD-this.joinedMs)} ms after join: chunk ${xD(FD)}, chunk under ${xD(sD)}`), FD && sD && this.stop()
          } else DD - this.joinedMs >= sD && ((0, kD.h)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [dD, uD] = FD ? this.chunks(JD) : [!1, !1];
        if (dD && uD)(0, kD.h)("spawn", `chunk and chunk under stored ${Math.round(DD-this.spawnMs)} ms after spawn, at ${UD(JD)}`), this.stop();
        else if (DD - this.spawnMs >= sD) {
          const DD = FD ? `at ${UD(JD)}: chunk ${xD(dD)}, chunk under ${xD(uD)}` : "position unknown";
          (0, kD.h)("spawn", `chunks still not both stored 60 s after spawn, ${DD}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);