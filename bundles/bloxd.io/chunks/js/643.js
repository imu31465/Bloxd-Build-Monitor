export const id = 643;
export const ids = [643];
export const modules = {
  55441: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _IESTextureLoader: () => Qe
    });
    var Be = Pe(39582);

    function fe(ee) {
      return ee.split(" ").filter((ee => "" !== ee)).map((ee => parseFloat(ee)))
    }

    function Ee(ee, Me, Pe) {
      for (; Pe.length !== Me;) {
        const Me = fe(ee.lines[ee.index++]);
        Pe.push(...Me)
      }
    }

    function Ne(ee, Me, Pe) {
      let fe = 0,
        Ee = 0,
        Ne = 0,
        Qe = 0,
        Fe = 0,
        ge = 0;
      for (let Be = 0; Be < ee.numberOfHorizontalAngles - 1; Be++)
        if (Pe < ee.horizontalAngles[Be + 1] || Be === ee.numberOfHorizontalAngles - 2) {
          Ee = Be, Ne = ee.horizontalAngles[Be], Qe = ee.horizontalAngles[Be + 1];
          break
        } for (let Be = 0; Be < ee.numberOfVerticalAngles - 1; Be++)
        if (Me < ee.verticalAngles[Be + 1] || Be === ee.numberOfVerticalAngles - 2) {
          fe = Be, Fe = ee.verticalAngles[Be], ge = ee.verticalAngles[Be + 1];
          break
        } const Ue = Qe - Ne,
        Ke = ge - Fe;
      if (0 === Ke) return 0;
      const ke = 0 === Ue ? 0 : (Pe - Ne) / Ue,
        ie = (Me - Fe) / Ke,
        de = 0 === Ue ? Ee : Ee + 1,
        me = (0, Be.Lerp)(ee.candelaValues[Ee][fe], ee.candelaValues[de][fe], ke),
        Oe = (0, Be.Lerp)(ee.candelaValues[Ee][fe + 1], ee.candelaValues[de][fe + 1], ke);
      return (0, Be.Lerp)(me, Oe, ie)
    }
    class Qe {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ee, Me, Pe) {
        const Be = function(ee) {
          const Me = {
              lines: new TextDecoder("utf-8").decode(ee).split("\n"),
              index: 0
            },
            Pe = {
              version: Me.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Me.index = 1; Me.lines.length > 0 && !Me.lines[Me.index].includes("TILT=");) Me.index++;
          Me.lines[Me.index].includes("INCLUDE"), Me.index++;
          const Be = fe(Me.lines[Me.index++]);
          Pe.numberOfLights = Be[0], Pe.lumensPerLamp = Be[1], Pe.numberOfVerticalAngles = Be[3], Pe.numberOfHorizontalAngles = Be[4], Pe.photometricType = Be[5], Pe.unitsType = Be[6], Pe.width = Be[7], Pe.length = Be[8], Pe.height = Be[9], Me.index++;
          for (let fe = 0; fe < Pe.numberOfHorizontalAngles; fe++) Pe.candelaValues[fe] = [];
          Ee(Me, Pe.numberOfVerticalAngles, Pe.verticalAngles), Ee(Me, Pe.numberOfHorizontalAngles, Pe.horizontalAngles);
          for (let fe = 0; fe < Pe.numberOfHorizontalAngles; fe++) Ee(Me, Pe.numberOfVerticalAngles, Pe.candelaValues[fe]);
          let Qe = -1;
          for (let fe = 0; fe < Pe.numberOfHorizontalAngles; fe++)
            for (let ee = 0; ee < Pe.numberOfVerticalAngles; ee++) Qe = Math.max(Qe, Pe.candelaValues[fe][ee]);
          if (Qe > 0)
            for (let fe = 0; fe < Pe.numberOfHorizontalAngles; fe++)
              for (let ee = 0; ee < Pe.numberOfVerticalAngles; ee++) Pe.candelaValues[fe][ee] /= Qe;
          const Fe = 180,
            ge = 360,
            Ue = new Float32Array(64800),
            Ke = Pe.horizontalAngles[0],
            ke = Pe.horizontalAngles[Pe.numberOfHorizontalAngles - 1];
          for (let fe = 0; fe < 64800; fe++) {
            let ee = fe % ge;
            const Me = Math.floor(fe / ge);
            ke - Ke !== 0 && (ee < Ke || ee >= ke) && (ee %= 2 * ke, ee > ke && (ee = 2 * ke - ee)), Ue[Me + ee * Fe] = Ne(Pe, Me, ee)
          }
          return {
            width: 180,
            height: 1,
            data: Ue
          }
        }(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength));
        Pe(Be.width, Be.height, !!Me.useMipMaps, !1, (() => {
          const ee = Me.xd();
          Me.type = 1, Me.format = 6, Me._gammaSpace = !1, ee._uploadDataToTextureDirectly(Me, Be.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);