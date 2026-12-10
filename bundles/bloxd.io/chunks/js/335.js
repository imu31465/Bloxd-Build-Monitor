export const id = 335;
export const ids = [335];
export const modules = {
  53795: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _IESTextureLoader: () => dr
    });
    var mr = or(41396);

    function xr(rr) {
      return rr.split(" ").filter((rr => "" !== rr)).map((rr => parseFloat(rr)))
    }

    function Vr(rr, Wr, or) {
      for (; or.length !== Wr;) {
        const Wr = xr(rr.lines[rr.index++]);
        or.push(...Wr)
      }
    }

    function Zr(rr, Wr, or) {
      let xr = 0,
        Vr = 0,
        Zr = 0,
        dr = 0,
        Rr = 0,
        gr = 0;
      for (let mr = 0; mr < rr.numberOfHorizontalAngles - 1; mr++)
        if (or < rr.horizontalAngles[mr + 1] || mr === rr.numberOfHorizontalAngles - 2) {
          Vr = mr, Zr = rr.horizontalAngles[mr], dr = rr.horizontalAngles[mr + 1];
          break
        } for (let mr = 0; mr < rr.numberOfVerticalAngles - 1; mr++)
        if (Wr < rr.verticalAngles[mr + 1] || mr === rr.numberOfVerticalAngles - 2) {
          xr = mr, Rr = rr.verticalAngles[mr], gr = rr.verticalAngles[mr + 1];
          break
        } const Xr = dr - Zr,
        nr = gr - Rr;
      if (0 === nr) return 0;
      const Sr = 0 === Xr ? 0 : (or - Zr) / Xr,
        Er = (Wr - Rr) / nr,
        Br = 0 === Xr ? Vr : Vr + 1,
        Nr = (0, mr.k)(rr.candelaValues[Vr][xr], rr.candelaValues[Br][xr], Sr),
        Ur = (0, mr.k)(rr.candelaValues[Vr][xr + 1], rr.candelaValues[Br][xr + 1], Sr);
      return (0, mr.k)(Nr, Ur, Er)
    }
    class dr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(rr, Wr, or) {
        const mr = function(rr) {
          const Wr = {
              lines: new TextDecoder("utf-8").decode(rr).split("\n"),
              index: 0
            },
            or = {
              version: Wr.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Wr.index = 1; Wr.lines.length > 0 && !Wr.lines[Wr.index].includes("TILT=");) Wr.index++;
          Wr.lines[Wr.index].includes("INCLUDE"), Wr.index++;
          const mr = xr(Wr.lines[Wr.index++]);
          or.numberOfLights = mr[0], or.lumensPerLamp = mr[1], or.numberOfVerticalAngles = mr[3], or.numberOfHorizontalAngles = mr[4], or.photometricType = mr[5], or.unitsType = mr[6], or.width = mr[7], or.length = mr[8], or.height = mr[9], Wr.index++;
          for (let xr = 0; xr < or.numberOfHorizontalAngles; xr++) or.candelaValues[xr] = [];
          Vr(Wr, or.numberOfVerticalAngles, or.verticalAngles), Vr(Wr, or.numberOfHorizontalAngles, or.horizontalAngles);
          for (let xr = 0; xr < or.numberOfHorizontalAngles; xr++) Vr(Wr, or.numberOfVerticalAngles, or.candelaValues[xr]);
          let dr = -1;
          for (let xr = 0; xr < or.numberOfHorizontalAngles; xr++)
            for (let rr = 0; rr < or.numberOfVerticalAngles; rr++) dr = Math.max(dr, or.candelaValues[xr][rr]);
          if (dr > 0)
            for (let xr = 0; xr < or.numberOfHorizontalAngles; xr++)
              for (let rr = 0; rr < or.numberOfVerticalAngles; rr++) or.candelaValues[xr][rr] /= dr;
          const Rr = 180,
            gr = 360,
            Xr = new Float32Array(64800),
            nr = or.horizontalAngles[0],
            Sr = or.horizontalAngles[or.numberOfHorizontalAngles - 1];
          for (let xr = 0; xr < 64800; xr++) {
            let rr = xr % gr;
            const Wr = Math.floor(xr / gr);
            Sr - nr !== 0 && (rr < nr || rr >= Sr) && (rr %= 2 * Sr, rr > Sr && (rr = 2 * Sr - rr)), Xr[Wr + rr * Rr] = Zr(or, Wr, rr)
          }
          return {
            width: 180,
            height: 1,
            data: Xr
          }
        }(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength));
        or(mr.width, mr.height, !!Wr.useMipMaps, !1, (() => {
          const rr = Wr.pD();
          Wr.type = 1, Wr.format = 6, Wr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Wr, mr.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);