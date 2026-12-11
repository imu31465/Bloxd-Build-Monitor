export const id = 340;
export const ids = [340];
export const modules = {
  53971: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _IESTextureLoader: () => ox
    });
    var Kx = Hx(41544);

    function rx(xx) {
      return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
    }

    function vx(xx, Ex, Hx) {
      for (; Hx.length !== Ex;) {
        const Ex = rx(xx.lines[xx.index++]);
        Hx.push(...Ex)
      }
    }

    function Bx(xx, Ex, Hx) {
      let rx = 0,
        vx = 0,
        Bx = 0,
        ox = 0,
        fx = 0,
        cx = 0;
      for (let Kx = 0; Kx < xx.numberOfHorizontalAngles - 1; Kx++)
        if (Hx < xx.horizontalAngles[Kx + 1] || Kx === xx.numberOfHorizontalAngles - 2) {
          vx = Kx, Bx = xx.horizontalAngles[Kx], ox = xx.horizontalAngles[Kx + 1];
          break
        } for (let Kx = 0; Kx < xx.numberOfVerticalAngles - 1; Kx++)
        if (Ex < xx.verticalAngles[Kx + 1] || Kx === xx.numberOfVerticalAngles - 2) {
          rx = Kx, fx = xx.verticalAngles[Kx], cx = xx.verticalAngles[Kx + 1];
          break
        } const Tx = ox - Bx,
        px = cx - fx;
      if (0 === px) return 0;
      const hx = 0 === Tx ? 0 : (Hx - Bx) / Tx,
        Px = (Ex - fx) / px,
        Zx = 0 === Tx ? vx : vx + 1,
        jx = (0, Kx.j)(xx.candelaValues[vx][rx], xx.candelaValues[Zx][rx], hx),
        Yx = (0, Kx.j)(xx.candelaValues[vx][rx + 1], xx.candelaValues[Zx][rx + 1], hx);
      return (0, Kx.j)(jx, Yx, Px)
    }
    class ox {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(xx, Ex, Hx) {
        const Kx = function(xx) {
          const Ex = {
              lines: new TextDecoder("utf-8").decode(xx).split("\n"),
              index: 0
            },
            Hx = {
              version: Ex.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Ex.index = 1; Ex.lines.length > 0 && !Ex.lines[Ex.index].includes("TILT=");) Ex.index++;
          Ex.lines[Ex.index].includes("INCLUDE"), Ex.index++;
          const Kx = rx(Ex.lines[Ex.index++]);
          Hx.numberOfLights = Kx[0], Hx.lumensPerLamp = Kx[1], Hx.numberOfVerticalAngles = Kx[3], Hx.numberOfHorizontalAngles = Kx[4], Hx.photometricType = Kx[5], Hx.unitsType = Kx[6], Hx.width = Kx[7], Hx.length = Kx[8], Hx.height = Kx[9], Ex.index++;
          for (let rx = 0; rx < Hx.numberOfHorizontalAngles; rx++) Hx.candelaValues[rx] = [];
          vx(Ex, Hx.numberOfVerticalAngles, Hx.verticalAngles), vx(Ex, Hx.numberOfHorizontalAngles, Hx.horizontalAngles);
          for (let rx = 0; rx < Hx.numberOfHorizontalAngles; rx++) vx(Ex, Hx.numberOfVerticalAngles, Hx.candelaValues[rx]);
          let ox = -1;
          for (let rx = 0; rx < Hx.numberOfHorizontalAngles; rx++)
            for (let xx = 0; xx < Hx.numberOfVerticalAngles; xx++) ox = Math.max(ox, Hx.candelaValues[rx][xx]);
          if (ox > 0)
            for (let rx = 0; rx < Hx.numberOfHorizontalAngles; rx++)
              for (let xx = 0; xx < Hx.numberOfVerticalAngles; xx++) Hx.candelaValues[rx][xx] /= ox;
          const fx = 180,
            cx = 360,
            Tx = new Float32Array(64800),
            px = Hx.horizontalAngles[0],
            hx = Hx.horizontalAngles[Hx.numberOfHorizontalAngles - 1];
          for (let rx = 0; rx < 64800; rx++) {
            let xx = rx % cx;
            const Ex = Math.floor(rx / cx);
            hx - px !== 0 && (xx < px || xx >= hx) && (xx %= 2 * hx, xx > hx && (xx = 2 * hx - xx)), Tx[Ex + xx * fx] = Bx(Hx, Ex, xx)
          }
          return {
            width: 180,
            height: 1,
            data: Tx
          }
        }(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength));
        Hx(Kx.width, Kx.height, !!Ex.useMipMaps, !1, (() => {
          const xx = Ex.bS();
          Ex.type = 1, Ex.format = 6, Ex._gammaSpace = !1, xx._uploadDataToTextureDirectly(Ex, Kx.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);