export const id = 337;
export const ids = [337];
export const modules = {
  53819: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _HDRTextureLoader: () => sf
    });
    var bf = If(41332);
    class ef {
      static ConvertPanoramaToCubemap(ff, tf, If, bf) {
        let ef, Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ff) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ff.length != tf * If * 3) {
          if (ff.length != tf * If * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          ef = 4
        } else ef = 3;
        return {
          front: this.CreateCubemapTexture(bf, this.FACE_FRONT, ff, tf, If, Lf, nf, ef),
          back: this.CreateCubemapTexture(bf, this.FACE_BACK, ff, tf, If, Lf, nf, ef),
          left: this.CreateCubemapTexture(bf, this.FACE_LEFT, ff, tf, If, Lf, nf, ef),
          right: this.CreateCubemapTexture(bf, this.FACE_RIGHT, ff, tf, If, Lf, nf, ef),
          up: this.CreateCubemapTexture(bf, this.FACE_UP, ff, tf, If, Lf, nf, ef),
          down: this.CreateCubemapTexture(bf, this.FACE_DOWN, ff, tf, If, Lf, nf, ef),
          size: bf,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ff, tf, If, bf, ef, Lf, nf, Ef) {
        const af = new ArrayBuffer(ff * ff * 4 * 3),
          df = new Float32Array(af),
          sf = Lf ? Math.max(1, Math.round(bf / 4 / ff)) : 1,
          Df = 1 / sf,
          zf = Df * Df,
          uf = tf[1].subtract(tf[0]).scale(Df / ff),
          Xf = tf[3].subtract(tf[2]).scale(Df / ff),
          of = 1 / ff;
        let Cf = 0;
        for (let wf = 0; wf < ff; wf++)
          for (let Lf = 0; Lf < sf; Lf++) {
            let Lf = tf[0],
              af = tf[2];
            for (let tf = 0; tf < ff; tf++)
              for (let Df = 0; Df < sf; Df++) {
                const sf = af.subtract(Lf).scale(Cf).add(Lf);
                sf.normalize();
                const Df = this.CalcProjectionSpherical(sf, If, bf, ef, Ef, nf);
                df[wf * ff * 3 + 3 * tf + 0] += Df.r * zf, df[wf * ff * 3 + 3 * tf + 1] += Df.g * zf, df[wf * ff * 3 + 3 * tf + 2] += Df.b * zf, Lf = Lf.add(uf), af = af.add(Xf)
              }
            Cf += of * Df
          }
        return df
      }
      static CalcProjectionSpherical(ff, tf, If, bf, ef, Lf) {
        let nf = Math.atan2(ff.z, ff.x);
        const Ef = Math.acos(ff.y);
        for (; nf < -Math.PI;) nf += 2 * Math.PI;
        for (; nf > Math.PI;) nf -= 2 * Math.PI;
        let af = nf / Math.PI;
        const df = Ef / Math.PI;
        af = .5 * af + .5;
        let sf = Math.round(af * If);
        sf < 0 ? sf = 0 : sf >= If && (sf = If - 1);
        let Df = Math.round(df * bf);
        Df < 0 ? Df = 0 : Df >= bf && (Df = bf - 1);
        const zf = Lf ? bf - Df - 1 : Df;
        return {
          r: tf[zf * If * ef + sf * ef + 0],
          g: tf[zf * If * ef + sf * ef + 1],
          b: tf[zf * If * ef + sf * ef + 2]
        }
      }
    }

    function Lf(ff, tf, If, bf, ef, Lf) {
      ef > 0 ? (ef = function(ff, tf) {
        return tf > 1023 ? ff * Math.pow(2, 1023) * Math.pow(2, tf - 1023) : tf < -1074 ? ff * Math.pow(2, -1074) * Math.pow(2, tf + 1074) : ff * Math.pow(2, tf)
      }(1, ef - 136), ff[Lf + 0] = tf * ef, ff[Lf + 1] = If * ef, ff[Lf + 2] = bf * ef) : (ff[Lf + 0] = 0, ff[Lf + 1] = 0, ff[Lf + 2] = 0)
    }

    function nf(ff, tf) {
      let If, bf = "";
      for (let ef = tf; ef < ff.length - tf && (If = String.fromCharCode(ff[ef]), "\n" != If); ef++) bf += If;
      return bf
    }

    function Ef(ff) {
      let tf = nf(ff, 0);
      if ("#" != tf[0] || "?" != tf[1]) throw "Bad HDR Format.";
      let If = !1,
        bf = !1,
        ef = 0;
      do {
        ef += tf.length + 1, tf = nf(ff, ef), "FORMAT=32-bit_rle_rgbe" == tf ? bf = !0 : 0 == tf.length && (If = !0)
      } while (!If);
      if (!bf) throw "HDR Bad header format, unsupported FORMAT";
      ef += tf.length + 1, tf = nf(ff, ef);
      const Lf = /^-Y (.*) \+X (.*)$/g.exec(tf);
      if (!Lf || Lf.length < 3) throw "HDR Bad header format, no size";
      const Ef = parseInt(Lf[2]),
        af = parseInt(Lf[1]);
      if (Ef < 8 || Ef > 32767) throw "HDR Bad header format, unsupported size";
      return ef += tf.length + 1, {
        height: af,
        width: Ef,
        dataPosition: ef
      }
    }

    function af(ff, tf) {
      return function(ff, tf) {
        let If = tf.height;
        const bf = tf.width;
        let ef, nf, Ef, af, sf, Df, zf, uf, Xf = tf.dataPosition;
        const of = new ArrayBuffer(4 * bf), Cf = new Uint8Array(of), wf = new ArrayBuffer(tf.width * tf.height * 4 * 3), Uf = new Float32Array(wf);
        for (; If > 0;) {
          if (ef = ff[Xf++], nf = ff[Xf++], Ef = ff[Xf++], af = ff[Xf++], 2 != ef || 2 != nf || 128 & Ef || tf.width < 8 || tf.width > 32767) return df(ff, tf);
          if ((Ef << 8 | af) != bf) throw "HDR Bad header format, wrong scan line width";
          for (Df = 0, uf = 0; uf < 4; uf++)
            for (zf = (uf + 1) * bf; Df < zf;)
              if (ef = ff[Xf++], nf = ff[Xf++], ef > 128) {
                if (sf = ef - 128, 0 == sf || sf > zf - Df) throw "HDR Bad Format, bad scanline data (run)";
                for (; sf-- > 0;) Cf[Df++] = nf
              } else {
                if (sf = ef, 0 == sf || sf > zf - Df) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Cf[Df++] = nf, --sf > 0)
                  for (let tf = 0; tf < sf; tf++) Cf[Df++] = ff[Xf++]
              } for (uf = 0; uf < bf; uf++) ef = Cf[uf], nf = Cf[uf + bf], Ef = Cf[uf + 2 * bf], af = Cf[uf + 3 * bf], Lf(Uf, ef, nf, Ef, af, (tf.height - If) * bf * 3 + 3 * uf);
          If--
        }
        return Uf
      }(ff, tf)
    }

    function df(ff, tf) {
      let If = tf.height;
      const bf = tf.width;
      let ef, nf, Ef, af, df, sf = tf.dataPosition;
      const Df = new ArrayBuffer(tf.width * tf.height * 4 * 3),
        zf = new Float32Array(Df);
      for (; If > 0;) {
        for (df = 0; df < tf.width; df++) ef = ff[sf++], nf = ff[sf++], Ef = ff[sf++], af = ff[sf++], Lf(zf, ef, nf, Ef, af, (tf.height - If) * bf * 3 + 3 * df);
        If--
      }
      return zf
    }
    ef.FACE_LEFT = [new bf.o(-1, -1, -1), new bf.o(1, -1, -1), new bf.o(-1, 1, -1), new bf.o(1, 1, -1)], ef.FACE_RIGHT = [new bf.o(1, -1, 1), new bf.o(-1, -1, 1), new bf.o(1, 1, 1), new bf.o(-1, 1, 1)], ef.FACE_FRONT = [new bf.o(1, -1, -1), new bf.o(1, -1, 1), new bf.o(1, 1, -1), new bf.o(1, 1, 1)], ef.FACE_BACK = [new bf.o(-1, -1, 1), new bf.o(-1, -1, -1), new bf.o(-1, 1, 1), new bf.o(-1, 1, -1)], ef.FACE_DOWN = [new bf.o(1, 1, -1), new bf.o(1, 1, 1), new bf.o(-1, 1, -1), new bf.o(-1, 1, 1)], ef.FACE_UP = [new bf.o(-1, -1, -1), new bf.o(-1, -1, 1), new bf.o(1, -1, -1), new bf.o(1, -1, 1)];
    class sf {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ff, tf, If) {
        const bf = new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength),
          ef = Ef(bf),
          Lf = af(bf, ef),
          nf = ef.width * ef.height,
          df = new Float32Array(4 * nf);
        for (let Ef = 0; Ef < nf; Ef += 1) df[4 * Ef] = Lf[3 * Ef], df[4 * Ef + 1] = Lf[3 * Ef + 1], df[4 * Ef + 2] = Lf[3 * Ef + 2], df[4 * Ef + 3] = 1;
        If(ef.width, ef.height, tf.generateMipMaps, !1, (() => {
          const ff = tf.mC();
          tf.type = 1, tf.format = 5, tf._gammaSpace = !1, ff._uploadDataToTextureDirectly(tf, df)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);