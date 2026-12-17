export const id = 78;
export const ids = [78];
export const modules = {
  56511: (OO, DO, MO) => {
    MO.d(DO, {
      SpawnDebug: () => uO
    });
    var TO = MO(1687);
    const SO = 6e4;

    function HO(OO) {
      return `${OO[0].toFixed(1)}, ${OO[1].toFixed(1)}, ${OO[2].toFixed(1)}`
    }

    function IO(OO) {
      return OO ? "stored" : "NOT stored"
    }
    class uO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = OO, this.now = DO, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = OO, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, TO.f)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(OO) {
        return [this.source.chunkLoaded(OO[0], OO[1], OO[2]), this.source.chunkLoaded(OO[0], OO[1] - 1, OO[2])]
      }
      poll() {
        const OO = this.now(),
          DO = this.position,
          MO = this.source.position(DO) && Number.isFinite(DO[0]) && Number.isFinite(DO[1]) && Number.isFinite(DO[2]);
        if (this.spawnMs < 0) {
          if (MO) {
            this.spawnMs = OO;
            const [MO, SO] = this.chunks(DO);
            (0, TO.f)("spawn", `spawn at ${HO(DO)}, ${Math.round(OO-this.joinedMs)} ms after join: chunk ${IO(MO)}, chunk under ${IO(SO)}`), MO && SO && this.stop()
          } else OO - this.joinedMs >= SO && ((0, TO.f)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [uO, kO] = MO ? this.chunks(DO) : [!1, !1];
        if (uO && kO)(0, TO.f)("spawn", `chunk and chunk under stored ${Math.round(OO-this.spawnMs)} ms after spawn, at ${HO(DO)}`), this.stop();
        else if (OO - this.spawnMs >= SO) {
          const OO = MO ? `at ${HO(DO)}: chunk ${IO(uO)}, chunk under ${IO(kO)}` : "position unknown";
          (0, TO.f)("spawn", `chunks still not both stored 60 s after spawn, ${OO}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);