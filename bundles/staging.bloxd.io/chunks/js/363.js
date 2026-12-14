export const id = 363;
export const ids = [363];
export const modules = {
  55163: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _IESTextureLoader: () => Dp
    });
    var Zp = gp(42337);

    function Tp(pp) {
      return pp.split(" ").filter((pp => "" !== pp)).map((pp => parseFloat(pp)))
    }

    function zp(pp, op, gp) {
      for (; gp.length !== op;) {
        const op = Tp(pp.lines[pp.index++]);
        gp.push(...op)
      }
    }

    function Op(pp, op, gp) {
      let Tp = 0,
        zp = 0,
        Op = 0,
        Dp = 0,
        ap = 0,
        Bp = 0;
      for (let Zp = 0; Zp < pp.numberOfHorizontalAngles - 1; Zp++)
        if (gp < pp.horizontalAngles[Zp + 1] || Zp === pp.numberOfHorizontalAngles - 2) {
          zp = Zp, Op = pp.horizontalAngles[Zp], Dp = pp.horizontalAngles[Zp + 1];
          break
        } for (let Zp = 0; Zp < pp.numberOfVerticalAngles - 1; Zp++)
        if (op < pp.verticalAngles[Zp + 1] || Zp === pp.numberOfVerticalAngles - 2) {
          Tp = Zp, ap = pp.verticalAngles[Zp], Bp = pp.verticalAngles[Zp + 1];
          break
        } const Ip = Dp - Op,
        lp = Bp - ap;
      if (0 === lp) return 0;
      const bp = 0 === Ip ? 0 : (gp - Op) / Ip,
        jp = (op - ap) / lp,
        qp = 0 === Ip ? zp : zp + 1,
        Cp = (0, Zp.k)(pp.candelaValues[zp][Tp], pp.candelaValues[qp][Tp], bp),
        ip = (0, Zp.k)(pp.candelaValues[zp][Tp + 1], pp.candelaValues[qp][Tp + 1], bp);
      return (0, Zp.k)(Cp, ip, jp)
    }
    class Dp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(pp, op, gp) {
        const Zp = function(pp) {
          const op = {
              lines: new TextDecoder("utf-8").decode(pp).split("\n"),
              index: 0
            },
            gp = {
              version: op.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (op.index = 1; op.lines.length > 0 && !op.lines[op.index].includes("TILT=");) op.index++;
          op.lines[op.index].includes("INCLUDE"), op.index++;
          const Zp = Tp(op.lines[op.index++]);
          gp.numberOfLights = Zp[0], gp.lumensPerLamp = Zp[1], gp.numberOfVerticalAngles = Zp[3], gp.numberOfHorizontalAngles = Zp[4], gp.photometricType = Zp[5], gp.unitsType = Zp[6], gp.width = Zp[7], gp.length = Zp[8], gp.height = Zp[9], op.index++;
          for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++) gp.candelaValues[Tp] = [];
          zp(op, gp.numberOfVerticalAngles, gp.verticalAngles), zp(op, gp.numberOfHorizontalAngles, gp.horizontalAngles);
          for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++) zp(op, gp.numberOfVerticalAngles, gp.candelaValues[Tp]);
          let Dp = -1;
          for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++)
            for (let pp = 0; pp < gp.numberOfVerticalAngles; pp++) Dp = Math.max(Dp, gp.candelaValues[Tp][pp]);
          if (Dp > 0)
            for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++)
              for (let pp = 0; pp < gp.numberOfVerticalAngles; pp++) gp.candelaValues[Tp][pp] /= Dp;
          const ap = 180,
            Bp = 360,
            Ip = new Float32Array(64800),
            lp = gp.horizontalAngles[0],
            bp = gp.horizontalAngles[gp.numberOfHorizontalAngles - 1];
          for (let Tp = 0; Tp < 64800; Tp++) {
            let pp = Tp % Bp;
            const op = Math.floor(Tp / Bp);
            bp - lp !== 0 && (pp < lp || pp >= bp) && (pp %= 2 * bp, pp > bp && (pp = 2 * bp - pp)), Ip[op + pp * ap] = Op(gp, op, pp)
          }
          return {
            width: 180,
            height: 1,
            data: Ip
          }
        }(new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength));
        gp(Zp.width, Zp.height, !!op.useMipMaps, !1, (() => {
          const pp = op.kU();
          op.type = 1, op.format = 6, op._gammaSpace = !1, pp._uploadDataToTextureDirectly(op, Zp.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);