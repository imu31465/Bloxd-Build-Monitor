export const id = 382;
export const ids = [382];
export const modules = {
  55607: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _IESTextureLoader: () => te
    });
    var Me = Ne(43127);

    function qe(ee) {
      return ee.split(" ").filter((ee => "" !== ee)).map((ee => parseFloat(ee)))
    }

    function ye(ee, Pe, Ne) {
      for (; Ne.length !== Pe;) {
        const Pe = qe(ee.lines[ee.index++]);
        Ne.push(...Pe)
      }
    }

    function Ye(ee, Pe, Ne) {
      let qe = 0,
        ye = 0,
        Ye = 0,
        te = 0,
        le = 0,
        se = 0;
      for (let Me = 0; Me < ee.numberOfHorizontalAngles - 1; Me++)
        if (Ne < ee.horizontalAngles[Me + 1] || Me === ee.numberOfHorizontalAngles - 2) {
          ye = Me, Ye = ee.horizontalAngles[Me], te = ee.horizontalAngles[Me + 1];
          break
        } for (let Me = 0; Me < ee.numberOfVerticalAngles - 1; Me++)
        if (Pe < ee.verticalAngles[Me + 1] || Me === ee.numberOfVerticalAngles - 2) {
          qe = Me, le = ee.verticalAngles[Me], se = ee.verticalAngles[Me + 1];
          break
        } const Qe = te - Ye,
        xe = se - le;
      if (0 === xe) return 0;
      const Re = 0 === Qe ? 0 : (Ne - Ye) / Qe,
        Le = (Pe - le) / xe,
        me = 0 === Qe ? ye : ye + 1,
        he = (0, Me.i)(ee.candelaValues[ye][qe], ee.candelaValues[me][qe], Re),
        ue = (0, Me.i)(ee.candelaValues[ye][qe + 1], ee.candelaValues[me][qe + 1], Re);
      return (0, Me.i)(he, ue, Le)
    }
    class te {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ee, Pe, Ne) {
        const Me = function(ee) {
          const Pe = {
              lines: new TextDecoder("utf-8").decode(ee).split("\n"),
              index: 0
            },
            Ne = {
              version: Pe.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Pe.index = 1; Pe.lines.length > 0 && !Pe.lines[Pe.index].includes("TILT=");) Pe.index++;
          Pe.lines[Pe.index].includes("INCLUDE"), Pe.index++;
          const Me = qe(Pe.lines[Pe.index++]);
          Ne.numberOfLights = Me[0], Ne.lumensPerLamp = Me[1], Ne.numberOfVerticalAngles = Me[3], Ne.numberOfHorizontalAngles = Me[4], Ne.photometricType = Me[5], Ne.unitsType = Me[6], Ne.width = Me[7], Ne.length = Me[8], Ne.height = Me[9], Pe.index++;
          for (let qe = 0; qe < Ne.numberOfHorizontalAngles; qe++) Ne.candelaValues[qe] = [];
          ye(Pe, Ne.numberOfVerticalAngles, Ne.verticalAngles), ye(Pe, Ne.numberOfHorizontalAngles, Ne.horizontalAngles);
          for (let qe = 0; qe < Ne.numberOfHorizontalAngles; qe++) ye(Pe, Ne.numberOfVerticalAngles, Ne.candelaValues[qe]);
          let te = -1;
          for (let qe = 0; qe < Ne.numberOfHorizontalAngles; qe++)
            for (let ee = 0; ee < Ne.numberOfVerticalAngles; ee++) te = Math.max(te, Ne.candelaValues[qe][ee]);
          if (te > 0)
            for (let qe = 0; qe < Ne.numberOfHorizontalAngles; qe++)
              for (let ee = 0; ee < Ne.numberOfVerticalAngles; ee++) Ne.candelaValues[qe][ee] /= te;
          const le = 180,
            se = 360,
            Qe = new Float32Array(64800),
            xe = Ne.horizontalAngles[0],
            Re = Ne.horizontalAngles[Ne.numberOfHorizontalAngles - 1];
          for (let qe = 0; qe < 64800; qe++) {
            let ee = qe % se;
            const Pe = Math.floor(qe / se);
            Re - xe !== 0 && (ee < xe || ee >= Re) && (ee %= 2 * Re, ee > Re && (ee = 2 * Re - ee)), Qe[Pe + ee * le] = Ye(Ne, Pe, ee)
          }
          return {
            width: 180,
            height: 1,
            data: Qe
          }
        }(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength));
        Ne(Me.width, Me.height, !!Pe.useMipMaps, !1, (() => {
          const ee = Pe.IH();
          Pe.type = 1, Pe.format = 6, Pe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Pe, Me.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);