export const id = 633;
export const ids = [633];
export const modules = {
  55157: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _IESTextureLoader: () => Jx
    });
    var rx = Ox(39472);

    function Kx(xx) {
      return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
    }

    function hx(xx, Hx, Ox) {
      for (; Ox.length !== Hx;) {
        const Hx = Kx(xx.lines[xx.index++]);
        Ox.push(...Hx)
      }
    }

    function cx(xx, Hx, Ox) {
      let Kx = 0,
        hx = 0,
        cx = 0,
        Jx = 0,
        tx = 0,
        Sx = 0;
      for (let rx = 0; rx < xx.numberOfHorizontalAngles - 1; rx++)
        if (Ox < xx.horizontalAngles[rx + 1] || rx === xx.numberOfHorizontalAngles - 2) {
          hx = rx, cx = xx.horizontalAngles[rx], Jx = xx.horizontalAngles[rx + 1];
          break
        } for (let rx = 0; rx < xx.numberOfVerticalAngles - 1; rx++)
        if (Hx < xx.verticalAngles[rx + 1] || rx === xx.numberOfVerticalAngles - 2) {
          Kx = rx, tx = xx.verticalAngles[rx], Sx = xx.verticalAngles[rx + 1];
          break
        } const Dx = Jx - cx,
        ox = Sx - tx;
      if (0 === ox) return 0;
      const ix = 0 === Dx ? 0 : (Ox - cx) / Dx,
        Xx = (Hx - tx) / ox,
        Ix = 0 === Dx ? hx : hx + 1,
        jx = (0, rx.Lerp)(xx.candelaValues[hx][Kx], xx.candelaValues[Ix][Kx], ix),
        Nx = (0, rx.Lerp)(xx.candelaValues[hx][Kx + 1], xx.candelaValues[Ix][Kx + 1], ix);
      return (0, rx.Lerp)(jx, Nx, Xx)
    }
    class Jx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(xx, Hx, Ox) {
        const rx = function(xx) {
          const Hx = {
              lines: new TextDecoder("utf-8").decode(xx).split("\n"),
              index: 0
            },
            Ox = {
              version: Hx.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Hx.index = 1; Hx.lines.length > 0 && !Hx.lines[Hx.index].includes("TILT=");) Hx.index++;
          Hx.lines[Hx.index].includes("INCLUDE"), Hx.index++;
          const rx = Kx(Hx.lines[Hx.index++]);
          Ox.numberOfLights = rx[0], Ox.lumensPerLamp = rx[1], Ox.numberOfVerticalAngles = rx[3], Ox.numberOfHorizontalAngles = rx[4], Ox.photometricType = rx[5], Ox.unitsType = rx[6], Ox.width = rx[7], Ox.length = rx[8], Ox.height = rx[9], Hx.index++;
          for (let Kx = 0; Kx < Ox.numberOfHorizontalAngles; Kx++) Ox.candelaValues[Kx] = [];
          hx(Hx, Ox.numberOfVerticalAngles, Ox.verticalAngles), hx(Hx, Ox.numberOfHorizontalAngles, Ox.horizontalAngles);
          for (let Kx = 0; Kx < Ox.numberOfHorizontalAngles; Kx++) hx(Hx, Ox.numberOfVerticalAngles, Ox.candelaValues[Kx]);
          let Jx = -1;
          for (let Kx = 0; Kx < Ox.numberOfHorizontalAngles; Kx++)
            for (let xx = 0; xx < Ox.numberOfVerticalAngles; xx++) Jx = Math.max(Jx, Ox.candelaValues[Kx][xx]);
          if (Jx > 0)
            for (let Kx = 0; Kx < Ox.numberOfHorizontalAngles; Kx++)
              for (let xx = 0; xx < Ox.numberOfVerticalAngles; xx++) Ox.candelaValues[Kx][xx] /= Jx;
          const tx = 180,
            Sx = 360,
            Dx = new Float32Array(64800),
            ox = Ox.horizontalAngles[0],
            ix = Ox.horizontalAngles[Ox.numberOfHorizontalAngles - 1];
          for (let Kx = 0; Kx < 64800; Kx++) {
            let xx = Kx % Sx;
            const Hx = Math.floor(Kx / Sx);
            ix - ox !== 0 && (xx < ox || xx >= ix) && (xx %= 2 * ix, xx > ix && (xx = 2 * ix - xx)), Dx[Hx + xx * tx] = cx(Ox, Hx, xx)
          }
          return {
            width: 180,
            height: 1,
            data: Dx
          }
        }(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength));
        Ox(rx.width, rx.height, !!Hx.useMipMaps, !1, (() => {
          const xx = Hx.rj();
          Hx.type = 1, Hx.format = 6, Hx._gammaSpace = !1, xx._uploadDataToTextureDirectly(Hx, rx.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);