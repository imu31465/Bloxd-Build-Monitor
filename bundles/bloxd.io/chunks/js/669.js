export const id = 669;
export const ids = [669];
export const modules = {
  57193: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _IESTextureLoader: () => Fx
    });
    var Zx = gx(40700);

    function Px(xx) {
      return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
    }

    function Ux(xx, px, gx) {
      for (; gx.length !== px;) {
        const px = Px(xx.lines[xx.index++]);
        gx.push(...px)
      }
    }

    function bx(xx, px, gx) {
      let Px = 0,
        Ux = 0,
        bx = 0,
        Fx = 0,
        fx = 0,
        zx = 0;
      for (let Zx = 0; Zx < xx.numberOfHorizontalAngles - 1; Zx++)
        if (gx < xx.horizontalAngles[Zx + 1] || Zx === xx.numberOfHorizontalAngles - 2) {
          Ux = Zx, bx = xx.horizontalAngles[Zx], Fx = xx.horizontalAngles[Zx + 1];
          break
        } for (let Zx = 0; Zx < xx.numberOfVerticalAngles - 1; Zx++)
        if (px < xx.verticalAngles[Zx + 1] || Zx === xx.numberOfVerticalAngles - 2) {
          Px = Zx, fx = xx.verticalAngles[Zx], zx = xx.verticalAngles[Zx + 1];
          break
        } const kx = Fx - bx,
        sx = zx - fx;
      if (0 === sx) return 0;
      const ax = 0 === kx ? 0 : (gx - bx) / kx,
        wx = (px - fx) / sx,
        Nx = 0 === kx ? Ux : Ux + 1,
        lx = (0, Zx.Lerp)(xx.candelaValues[Ux][Px], xx.candelaValues[Nx][Px], ax),
        Ix = (0, Zx.Lerp)(xx.candelaValues[Ux][Px + 1], xx.candelaValues[Nx][Px + 1], ax);
      return (0, Zx.Lerp)(lx, Ix, wx)
    }
    class Fx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(xx, px, gx) {
        const Zx = function(xx) {
          const px = {
              lines: new TextDecoder("utf-8").decode(xx).split("\n"),
              index: 0
            },
            gx = {
              version: px.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (px.index = 1; px.lines.length > 0 && !px.lines[px.index].includes("TILT=");) px.index++;
          px.lines[px.index].includes("INCLUDE"), px.index++;
          const Zx = Px(px.lines[px.index++]);
          gx.numberOfLights = Zx[0], gx.lumensPerLamp = Zx[1], gx.numberOfVerticalAngles = Zx[3], gx.numberOfHorizontalAngles = Zx[4], gx.photometricType = Zx[5], gx.unitsType = Zx[6], gx.width = Zx[7], gx.length = Zx[8], gx.height = Zx[9], px.index++;
          for (let Px = 0; Px < gx.numberOfHorizontalAngles; Px++) gx.candelaValues[Px] = [];
          Ux(px, gx.numberOfVerticalAngles, gx.verticalAngles), Ux(px, gx.numberOfHorizontalAngles, gx.horizontalAngles);
          for (let Px = 0; Px < gx.numberOfHorizontalAngles; Px++) Ux(px, gx.numberOfVerticalAngles, gx.candelaValues[Px]);
          let Fx = -1;
          for (let Px = 0; Px < gx.numberOfHorizontalAngles; Px++)
            for (let xx = 0; xx < gx.numberOfVerticalAngles; xx++) Fx = Math.max(Fx, gx.candelaValues[Px][xx]);
          if (Fx > 0)
            for (let Px = 0; Px < gx.numberOfHorizontalAngles; Px++)
              for (let xx = 0; xx < gx.numberOfVerticalAngles; xx++) gx.candelaValues[Px][xx] /= Fx;
          const fx = 180,
            zx = 360,
            kx = new Float32Array(64800),
            sx = gx.horizontalAngles[0],
            ax = gx.horizontalAngles[gx.numberOfHorizontalAngles - 1];
          for (let Px = 0; Px < 64800; Px++) {
            let xx = Px % zx;
            const px = Math.floor(Px / zx);
            ax - sx !== 0 && (xx < sx || xx >= ax) && (xx %= 2 * ax, xx > ax && (xx = 2 * ax - xx)), kx[px + xx * fx] = bx(gx, px, xx)
          }
          return {
            width: 180,
            height: 1,
            data: kx
          }
        }(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength));
        gx(Zx.width, Zx.height, !!px.useMipMaps, !1, (() => {
          const xx = px.uN();
          px.type = 1, px.format = 6, px._gammaSpace = !1, xx._uploadDataToTextureDirectly(px, Zx.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);