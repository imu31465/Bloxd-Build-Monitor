export const id = 671;
export const ids = [671];
export const modules = {
  57581: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _IESTextureLoader: () => ne
    });
    var le = je(40951);

    function Me(ee) {
      return ee.split(" ").filter((ee => "" !== ee)).map((ee => parseFloat(ee)))
    }

    function ae(ee, Qe, je) {
      for (; je.length !== Qe;) {
        const Qe = Me(ee.lines[ee.index++]);
        je.push(...Qe)
      }
    }

    function Re(ee, Qe, je) {
      let Me = 0,
        ae = 0,
        Re = 0,
        ne = 0,
        Ye = 0,
        re = 0;
      for (let le = 0; le < ee.numberOfHorizontalAngles - 1; le++)
        if (je < ee.horizontalAngles[le + 1] || le === ee.numberOfHorizontalAngles - 2) {
          ae = le, Re = ee.horizontalAngles[le], ne = ee.horizontalAngles[le + 1];
          break
        } for (let le = 0; le < ee.numberOfVerticalAngles - 1; le++)
        if (Qe < ee.verticalAngles[le + 1] || le === ee.numberOfVerticalAngles - 2) {
          Me = le, Ye = ee.verticalAngles[le], re = ee.verticalAngles[le + 1];
          break
        } const oe = ne - Re,
        Ke = re - Ye;
      if (0 === Ke) return 0;
      const ie = 0 === oe ? 0 : (je - Re) / oe,
        Ae = (Qe - Ye) / Ke,
        we = 0 === oe ? ae : ae + 1,
        fe = (0, le.Lerp)(ee.candelaValues[ae][Me], ee.candelaValues[we][Me], ie),
        Ne = (0, le.Lerp)(ee.candelaValues[ae][Me + 1], ee.candelaValues[we][Me + 1], ie);
      return (0, le.Lerp)(fe, Ne, Ae)
    }
    class ne {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ee, Qe, je) {
        const le = function(ee) {
          const Qe = {
              lines: new TextDecoder("utf-8").decode(ee).split("\n"),
              index: 0
            },
            je = {
              version: Qe.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Qe.index = 1; Qe.lines.length > 0 && !Qe.lines[Qe.index].includes("TILT=");) Qe.index++;
          Qe.lines[Qe.index].includes("INCLUDE"), Qe.index++;
          const le = Me(Qe.lines[Qe.index++]);
          je.numberOfLights = le[0], je.lumensPerLamp = le[1], je.numberOfVerticalAngles = le[3], je.numberOfHorizontalAngles = le[4], je.photometricType = le[5], je.unitsType = le[6], je.width = le[7], je.length = le[8], je.height = le[9], Qe.index++;
          for (let Me = 0; Me < je.numberOfHorizontalAngles; Me++) je.candelaValues[Me] = [];
          ae(Qe, je.numberOfVerticalAngles, je.verticalAngles), ae(Qe, je.numberOfHorizontalAngles, je.horizontalAngles);
          for (let Me = 0; Me < je.numberOfHorizontalAngles; Me++) ae(Qe, je.numberOfVerticalAngles, je.candelaValues[Me]);
          let ne = -1;
          for (let Me = 0; Me < je.numberOfHorizontalAngles; Me++)
            for (let ee = 0; ee < je.numberOfVerticalAngles; ee++) ne = Math.max(ne, je.candelaValues[Me][ee]);
          if (ne > 0)
            for (let Me = 0; Me < je.numberOfHorizontalAngles; Me++)
              for (let ee = 0; ee < je.numberOfVerticalAngles; ee++) je.candelaValues[Me][ee] /= ne;
          const Ye = 180,
            re = 360,
            oe = new Float32Array(64800),
            Ke = je.horizontalAngles[0],
            ie = je.horizontalAngles[je.numberOfHorizontalAngles - 1];
          for (let Me = 0; Me < 64800; Me++) {
            let ee = Me % re;
            const Qe = Math.floor(Me / re);
            ie - Ke !== 0 && (ee < Ke || ee >= ie) && (ee %= 2 * ie, ee > ie && (ee = 2 * ie - ee)), oe[Qe + ee * Ye] = Re(je, Qe, ee)
          }
          return {
            width: 180,
            height: 1,
            data: oe
          }
        }(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength));
        je(le.width, le.height, !!Qe.useMipMaps, !1, (() => {
          const ee = Qe.Dw();
          Qe.type = 1, Qe.format = 6, Qe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Qe, le.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);