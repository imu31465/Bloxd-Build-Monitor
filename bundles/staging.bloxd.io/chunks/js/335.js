export const id = 335;
export const ids = [335];
export const modules = {
  53778: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _IESTextureLoader: () => Ef
    });
    var bf = If(41350);

    function ef(ff) {
      return ff.split(" ").filter((ff => "" !== ff)).map((ff => parseFloat(ff)))
    }

    function Lf(ff, tf, If) {
      for (; If.length !== tf;) {
        const tf = ef(ff.lines[ff.index++]);
        If.push(...tf)
      }
    }

    function nf(ff, tf, If) {
      let ef = 0,
        Lf = 0,
        nf = 0,
        Ef = 0,
        af = 0,
        df = 0;
      for (let bf = 0; bf < ff.numberOfHorizontalAngles - 1; bf++)
        if (If < ff.horizontalAngles[bf + 1] || bf === ff.numberOfHorizontalAngles - 2) {
          Lf = bf, nf = ff.horizontalAngles[bf], Ef = ff.horizontalAngles[bf + 1];
          break
        } for (let bf = 0; bf < ff.numberOfVerticalAngles - 1; bf++)
        if (tf < ff.verticalAngles[bf + 1] || bf === ff.numberOfVerticalAngles - 2) {
          ef = bf, af = ff.verticalAngles[bf], df = ff.verticalAngles[bf + 1];
          break
        } const sf = Ef - nf,
        Df = df - af;
      if (0 === Df) return 0;
      const zf = 0 === sf ? 0 : (If - nf) / sf,
        uf = (tf - af) / Df,
        Xf = 0 === sf ? Lf : Lf + 1,
        of = (0, bf.j)(ff.candelaValues[Lf][ef], ff.candelaValues[Xf][ef], zf),
        Cf = (0, bf.j)(ff.candelaValues[Lf][ef + 1], ff.candelaValues[Xf][ef + 1], zf);
      return (0, bf.j)(of, Cf, uf)
    }
    class Ef {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ff, tf, If) {
        const bf = function(ff) {
          const tf = {
              lines: new TextDecoder("utf-8").decode(ff).split("\n"),
              index: 0
            },
            If = {
              version: tf.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (tf.index = 1; tf.lines.length > 0 && !tf.lines[tf.index].includes("TILT=");) tf.index++;
          tf.lines[tf.index].includes("INCLUDE"), tf.index++;
          const bf = ef(tf.lines[tf.index++]);
          If.numberOfLights = bf[0], If.lumensPerLamp = bf[1], If.numberOfVerticalAngles = bf[3], If.numberOfHorizontalAngles = bf[4], If.photometricType = bf[5], If.unitsType = bf[6], If.width = bf[7], If.length = bf[8], If.height = bf[9], tf.index++;
          for (let ef = 0; ef < If.numberOfHorizontalAngles; ef++) If.candelaValues[ef] = [];
          Lf(tf, If.numberOfVerticalAngles, If.verticalAngles), Lf(tf, If.numberOfHorizontalAngles, If.horizontalAngles);
          for (let ef = 0; ef < If.numberOfHorizontalAngles; ef++) Lf(tf, If.numberOfVerticalAngles, If.candelaValues[ef]);
          let Ef = -1;
          for (let ef = 0; ef < If.numberOfHorizontalAngles; ef++)
            for (let ff = 0; ff < If.numberOfVerticalAngles; ff++) Ef = Math.max(Ef, If.candelaValues[ef][ff]);
          if (Ef > 0)
            for (let ef = 0; ef < If.numberOfHorizontalAngles; ef++)
              for (let ff = 0; ff < If.numberOfVerticalAngles; ff++) If.candelaValues[ef][ff] /= Ef;
          const af = 180,
            df = 360,
            sf = new Float32Array(64800),
            Df = If.horizontalAngles[0],
            zf = If.horizontalAngles[If.numberOfHorizontalAngles - 1];
          for (let ef = 0; ef < 64800; ef++) {
            let ff = ef % df;
            const tf = Math.floor(ef / df);
            zf - Df !== 0 && (ff < Df || ff >= zf) && (ff %= 2 * zf, ff > zf && (ff = 2 * zf - ff)), sf[tf + ff * af] = nf(If, tf, ff)
          }
          return {
            width: 180,
            height: 1,
            data: sf
          }
        }(new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength));
        If(bf.width, bf.height, !!tf.useMipMaps, !1, (() => {
          const ff = tf.mC();
          tf.type = 1, tf.format = 6, tf._gammaSpace = !1, ff._uploadDataToTextureDirectly(tf, bf.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);