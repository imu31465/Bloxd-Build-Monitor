export const id = 669;
export const ids = [669];
export const modules = {
  57400: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _IESTextureLoader: () => rb
    });
    var Yb = Qb(40659);

    function Vb(bb) {
      return bb.split(" ").filter((bb => "" !== bb)).map((bb => parseFloat(bb)))
    }

    function Hb(bb, Lb, Qb) {
      for (; Qb.length !== Lb;) {
        const Lb = Vb(bb.lines[bb.index++]);
        Qb.push(...Lb)
      }
    }

    function Sb(bb, Lb, Qb) {
      let Vb = 0,
        Hb = 0,
        Sb = 0,
        rb = 0,
        fb = 0,
        mb = 0;
      for (let Yb = 0; Yb < bb.numberOfHorizontalAngles - 1; Yb++)
        if (Qb < bb.horizontalAngles[Yb + 1] || Yb === bb.numberOfHorizontalAngles - 2) {
          Hb = Yb, Sb = bb.horizontalAngles[Yb], rb = bb.horizontalAngles[Yb + 1];
          break
        } for (let Yb = 0; Yb < bb.numberOfVerticalAngles - 1; Yb++)
        if (Lb < bb.verticalAngles[Yb + 1] || Yb === bb.numberOfVerticalAngles - 2) {
          Vb = Yb, fb = bb.verticalAngles[Yb], mb = bb.verticalAngles[Yb + 1];
          break
        } const Ab = rb - Sb,
        Fb = mb - fb;
      if (0 === Fb) return 0;
      const wb = 0 === Ab ? 0 : (Qb - Sb) / Ab,
        Xb = (Lb - fb) / Fb,
        Gb = 0 === Ab ? Hb : Hb + 1,
        Tb = (0, Yb.Lerp)(bb.candelaValues[Hb][Vb], bb.candelaValues[Gb][Vb], wb),
        kb = (0, Yb.Lerp)(bb.candelaValues[Hb][Vb + 1], bb.candelaValues[Gb][Vb + 1], wb);
      return (0, Yb.Lerp)(Tb, kb, Xb)
    }
    class rb {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(bb, Lb, Qb) {
        const Yb = function(bb) {
          const Lb = {
              lines: new TextDecoder("utf-8").decode(bb).split("\n"),
              index: 0
            },
            Qb = {
              version: Lb.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Lb.index = 1; Lb.lines.length > 0 && !Lb.lines[Lb.index].includes("TILT=");) Lb.index++;
          Lb.lines[Lb.index].includes("INCLUDE"), Lb.index++;
          const Yb = Vb(Lb.lines[Lb.index++]);
          Qb.numberOfLights = Yb[0], Qb.lumensPerLamp = Yb[1], Qb.numberOfVerticalAngles = Yb[3], Qb.numberOfHorizontalAngles = Yb[4], Qb.photometricType = Yb[5], Qb.unitsType = Yb[6], Qb.width = Yb[7], Qb.length = Yb[8], Qb.height = Yb[9], Lb.index++;
          for (let Vb = 0; Vb < Qb.numberOfHorizontalAngles; Vb++) Qb.candelaValues[Vb] = [];
          Hb(Lb, Qb.numberOfVerticalAngles, Qb.verticalAngles), Hb(Lb, Qb.numberOfHorizontalAngles, Qb.horizontalAngles);
          for (let Vb = 0; Vb < Qb.numberOfHorizontalAngles; Vb++) Hb(Lb, Qb.numberOfVerticalAngles, Qb.candelaValues[Vb]);
          let rb = -1;
          for (let Vb = 0; Vb < Qb.numberOfHorizontalAngles; Vb++)
            for (let bb = 0; bb < Qb.numberOfVerticalAngles; bb++) rb = Math.max(rb, Qb.candelaValues[Vb][bb]);
          if (rb > 0)
            for (let Vb = 0; Vb < Qb.numberOfHorizontalAngles; Vb++)
              for (let bb = 0; bb < Qb.numberOfVerticalAngles; bb++) Qb.candelaValues[Vb][bb] /= rb;
          const fb = 180,
            mb = 360,
            Ab = new Float32Array(64800),
            Fb = Qb.horizontalAngles[0],
            wb = Qb.horizontalAngles[Qb.numberOfHorizontalAngles - 1];
          for (let Vb = 0; Vb < 64800; Vb++) {
            let bb = Vb % mb;
            const Lb = Math.floor(Vb / mb);
            wb - Fb !== 0 && (bb < Fb || bb >= wb) && (bb %= 2 * wb, bb > wb && (bb = 2 * wb - bb)), Ab[Lb + bb * fb] = Sb(Qb, Lb, bb)
          }
          return {
            width: 180,
            height: 1,
            data: Ab
          }
        }(new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength));
        Qb(Yb.width, Yb.height, !!Lb.useMipMaps, !1, (() => {
          const bb = Lb.MG();
          Lb.type = 1, Lb.format = 6, Lb._gammaSpace = !1, bb._uploadDataToTextureDirectly(Lb, Yb.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);