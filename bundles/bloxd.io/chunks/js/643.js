export const id = 643;
export const ids = [643];
export const modules = {
  55043: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _IESTextureLoader: () => br
    });
    var pr = tr(39319);

    function sr(rr) {
      return rr.split(" ").filter((rr => "" !== rr)).map((rr => parseFloat(rr)))
    }

    function Kr(rr, Lr, tr) {
      for (; tr.length !== Lr;) {
        const Lr = sr(rr.lines[rr.index++]);
        tr.push(...Lr)
      }
    }

    function Cr(rr, Lr, tr) {
      let sr = 0,
        Kr = 0,
        Cr = 0,
        br = 0,
        kr = 0,
        Sr = 0;
      for (let pr = 0; pr < rr.numberOfHorizontalAngles - 1; pr++)
        if (tr < rr.horizontalAngles[pr + 1] || pr === rr.numberOfHorizontalAngles - 2) {
          Kr = pr, Cr = rr.horizontalAngles[pr], br = rr.horizontalAngles[pr + 1];
          break
        } for (let pr = 0; pr < rr.numberOfVerticalAngles - 1; pr++)
        if (Lr < rr.verticalAngles[pr + 1] || pr === rr.numberOfVerticalAngles - 2) {
          sr = pr, kr = rr.verticalAngles[pr], Sr = rr.verticalAngles[pr + 1];
          break
        } const Rr = br - Cr,
        Nr = Sr - kr;
      if (0 === Nr) return 0;
      const yr = 0 === Rr ? 0 : (tr - Cr) / Rr,
        qr = (Lr - kr) / Nr,
        Br = 0 === Rr ? Kr : Kr + 1,
        ar = (0, pr.Lerp)(rr.candelaValues[Kr][sr], rr.candelaValues[Br][sr], yr),
        er = (0, pr.Lerp)(rr.candelaValues[Kr][sr + 1], rr.candelaValues[Br][sr + 1], yr);
      return (0, pr.Lerp)(ar, er, qr)
    }
    class br {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(rr, Lr, tr) {
        const pr = function(rr) {
          const Lr = {
              lines: new TextDecoder("utf-8").decode(rr).split("\n"),
              index: 0
            },
            tr = {
              version: Lr.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (Lr.index = 1; Lr.lines.length > 0 && !Lr.lines[Lr.index].includes("TILT=");) Lr.index++;
          Lr.lines[Lr.index].includes("INCLUDE"), Lr.index++;
          const pr = sr(Lr.lines[Lr.index++]);
          tr.numberOfLights = pr[0], tr.lumensPerLamp = pr[1], tr.numberOfVerticalAngles = pr[3], tr.numberOfHorizontalAngles = pr[4], tr.photometricType = pr[5], tr.unitsType = pr[6], tr.width = pr[7], tr.length = pr[8], tr.height = pr[9], Lr.index++;
          for (let sr = 0; sr < tr.numberOfHorizontalAngles; sr++) tr.candelaValues[sr] = [];
          Kr(Lr, tr.numberOfVerticalAngles, tr.verticalAngles), Kr(Lr, tr.numberOfHorizontalAngles, tr.horizontalAngles);
          for (let sr = 0; sr < tr.numberOfHorizontalAngles; sr++) Kr(Lr, tr.numberOfVerticalAngles, tr.candelaValues[sr]);
          let br = -1;
          for (let sr = 0; sr < tr.numberOfHorizontalAngles; sr++)
            for (let rr = 0; rr < tr.numberOfVerticalAngles; rr++) br = Math.max(br, tr.candelaValues[sr][rr]);
          if (br > 0)
            for (let sr = 0; sr < tr.numberOfHorizontalAngles; sr++)
              for (let rr = 0; rr < tr.numberOfVerticalAngles; rr++) tr.candelaValues[sr][rr] /= br;
          const kr = 180,
            Sr = 360,
            Rr = new Float32Array(64800),
            Nr = tr.horizontalAngles[0],
            yr = tr.horizontalAngles[tr.numberOfHorizontalAngles - 1];
          for (let sr = 0; sr < 64800; sr++) {
            let rr = sr % Sr;
            const Lr = Math.floor(sr / Sr);
            yr - Nr !== 0 && (rr < Nr || rr >= yr) && (rr %= 2 * yr, rr > yr && (rr = 2 * yr - rr)), Rr[Lr + rr * kr] = Cr(tr, Lr, rr)
          }
          return {
            width: 180,
            height: 1,
            data: Rr
          }
        }(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength));
        tr(pr.width, pr.height, !!Lr.useMipMaps, !1, (() => {
          const rr = Lr.zB();
          Lr.type = 1, Lr.format = 6, Lr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Lr, pr.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);