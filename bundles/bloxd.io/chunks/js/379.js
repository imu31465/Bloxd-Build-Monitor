export const id = 379;
export const ids = [379];
export const modules = {
  56073: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _IESTextureLoader: () => uO
    });
    var TO = MO(43201);

    function SO(OO) {
      return OO.split(" ").filter((OO => "" !== OO)).map((OO => parseFloat(OO)))
    }

    function HO(OO, DO, MO) {
      for (; MO.length !== DO;) {
        const DO = SO(OO.lines[OO.index++]);
        MO.push(...DO)
      }
    }

    function IO(OO, DO, MO) {
      let SO = 0,
        HO = 0,
        IO = 0,
        uO = 0,
        kO = 0,
        aO = 0;
      for (let TO = 0; TO < OO.numberOfHorizontalAngles - 1; TO++)
        if (MO < OO.horizontalAngles[TO + 1] || TO === OO.numberOfHorizontalAngles - 2) {
          HO = TO, IO = OO.horizontalAngles[TO], uO = OO.horizontalAngles[TO + 1];
          break
        } for (let TO = 0; TO < OO.numberOfVerticalAngles - 1; TO++)
        if (DO < OO.verticalAngles[TO + 1] || TO === OO.numberOfVerticalAngles - 2) {
          SO = TO, kO = OO.verticalAngles[TO], aO = OO.verticalAngles[TO + 1];
          break
        } const QO = uO - IO,
        LO = aO - kO;
      if (0 === LO) return 0;
      const gO = 0 === QO ? 0 : (MO - IO) / QO,
        zO = (DO - kO) / LO,
        EO = 0 === QO ? HO : HO + 1,
        PO = (0, TO.l)(OO.candelaValues[HO][SO], OO.candelaValues[EO][SO], gO),
        xO = (0, TO.l)(OO.candelaValues[HO][SO + 1], OO.candelaValues[EO][SO + 1], gO);
      return (0, TO.l)(PO, xO, zO)
    }
    class uO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(OO, DO, MO) {
        const TO = function(OO) {
          const DO = {
              lines: new TextDecoder("utf-8").decode(OO).split("\n"),
              index: 0
            },
            MO = {
              version: DO.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (DO.index = 1; DO.lines.length > 0 && !DO.lines[DO.index].includes("TILT=");) DO.index++;
          DO.lines[DO.index].includes("INCLUDE"), DO.index++;
          const TO = SO(DO.lines[DO.index++]);
          MO.numberOfLights = TO[0], MO.lumensPerLamp = TO[1], MO.numberOfVerticalAngles = TO[3], MO.numberOfHorizontalAngles = TO[4], MO.photometricType = TO[5], MO.unitsType = TO[6], MO.width = TO[7], MO.length = TO[8], MO.height = TO[9], DO.index++;
          for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++) MO.candelaValues[SO] = [];
          HO(DO, MO.numberOfVerticalAngles, MO.verticalAngles), HO(DO, MO.numberOfHorizontalAngles, MO.horizontalAngles);
          for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++) HO(DO, MO.numberOfVerticalAngles, MO.candelaValues[SO]);
          let uO = -1;
          for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++)
            for (let OO = 0; OO < MO.numberOfVerticalAngles; OO++) uO = Math.max(uO, MO.candelaValues[SO][OO]);
          if (uO > 0)
            for (let SO = 0; SO < MO.numberOfHorizontalAngles; SO++)
              for (let OO = 0; OO < MO.numberOfVerticalAngles; OO++) MO.candelaValues[SO][OO] /= uO;
          const kO = 180,
            aO = 360,
            QO = new Float32Array(64800),
            LO = MO.horizontalAngles[0],
            gO = MO.horizontalAngles[MO.numberOfHorizontalAngles - 1];
          for (let SO = 0; SO < 64800; SO++) {
            let OO = SO % aO;
            const DO = Math.floor(SO / aO);
            gO - LO !== 0 && (OO < LO || OO >= gO) && (OO %= 2 * gO, OO > gO && (OO = 2 * gO - OO)), QO[DO + OO * kO] = IO(MO, DO, OO)
          }
          return {
            width: 180,
            height: 1,
            data: QO
          }
        }(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength));
        MO(TO.width, TO.height, !!DO.useMipMaps, !1, (() => {
          const OO = DO.Dp();
          DO.type = 1, DO.format = 6, DO._gammaSpace = !1, OO._uploadDataToTextureDirectly(DO, TO.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);