export const id = 339;
export const ids = [339];
export const modules = {
  53835: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _TGATextureLoader: () => Ef
    });
    var bf = If(41192);

    function ef(ff) {
      let tf = 0;
      return {
        id_length: ff[tf++],
        colormap_type: ff[tf++],
        image_type: ff[tf++],
        colormap_index: ff[tf++] | ff[tf++] << 8,
        colormap_length: ff[tf++] | ff[tf++] << 8,
        colormap_size: ff[tf++],
        origin: [ff[tf++] | ff[tf++] << 8, ff[tf++] | ff[tf++] << 8],
        width: ff[tf++] | ff[tf++] << 8,
        height: ff[tf++] | ff[tf++] << 8,
        pixel_size: ff[tf++],
        flags: ff[17]
      }
    }

    function Lf(ff, tf) {
      if (tf.length < 19) return void bf.c.Error("Unable to load TGA file - Not enough data to contain header");
      let If = 18;
      const Lf = ef(tf);
      if (Lf.id_length + If > tf.length) return void bf.c.Error("Unable to load TGA file - Not enough data");
      If += Lf.id_length;
      let Ef, af = !1,
        df = !1,
        sf = !1;
      switch (Lf.image_type) {
        case 9:
          af = !0;
        case 1:
          df = !0;
          break;
        case 10:
          af = !0;
        case 2:
          break;
        case 11:
          af = !0;
        case 3:
          sf = !0
      }
      const Df = Lf.pixel_size >> 3,
        zf = Lf.width * Lf.height * Df;
      let uf, Xf, of, Cf, wf, Uf, Jf;
      if (df && (uf = tf.subarray(If, If += Lf.colormap_length * (Lf.colormap_size >> 3))), af) {
        let ff, bf, ef;
        Ef = new Uint8Array(zf);
        let Lf = 0;
        const nf = new Uint8Array(Df);
        for (; If < zf && Lf < zf;)
          if (ff = tf[If++], bf = 1 + (127 & ff), 128 & ff) {
            for (ef = 0; ef < Df; ++ef) nf[ef] = tf[If++];
            for (ef = 0; ef < bf; ++ef) Ef.set(nf, Lf + ef * Df);
            Lf += Df * bf
          } else {
            for (bf *= Df, ef = 0; ef < bf; ++ef) Ef[Lf + ef] = tf[If++];
            Lf += bf
          }
      } else Ef = tf.subarray(If, If + (df ? Lf.width * Lf.height : zf));
      switch ((48 & Lf.flags) >> 4) {
        default:
        case 2:
          Xf = 0, Cf = 1, Jf = Lf.width, of = 0, wf = 1, Uf = Lf.height;
          break;
        case 0:
          Xf = 0, Cf = 1, Jf = Lf.width, of = Lf.height - 1, wf = -1, Uf = -1;
          break;
        case 3:
          Xf = Lf.width - 1, Cf = -1, Jf = -1, of = 0, wf = 1, Uf = Lf.height;
          break;
        case 1:
          Xf = Lf.width - 1, Cf = -1, Jf = -1, of = Lf.height - 1, wf = -1, Uf = -1
      }
      const rf = "_getImageData" + (sf ? "Grey" : "") + Lf.pixel_size + "bits",
        Tf = nf[rf](Lf, uf, Ef, of, wf, Uf, Xf, Cf, Jf);
      ff.mC()._uploadDataToTextureDirectly(ff, Tf)
    }
    const nf = {
      GetTGAHeader: ef,
      UploadContent: Lf,
      _getImageData8bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = If,
          sf = tf,
          Df = ff.width,
          zf = ff.height;
        let uf, Xf, of, Cf = 0;
        const wf = new Uint8Array(Df * zf * 4);
        for (of = bf; of !== Lf; of += ef)
          for (Xf = nf; Xf !== af; Xf += Ef, Cf++) uf = df[Cf], wf[4 * (Xf + Df * of) + 3] = 255, wf[4 * (Xf + Df * of) + 2] = sf[3 * uf + 0], wf[4 * (Xf + Df * of) + 1] = sf[3 * uf + 1], wf[4 * (Xf + Df * of) + 0] = sf[3 * uf + 2];
        return wf
      },
      _getImageData16bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = If,
          sf = ff.width,
          Df = ff.height;
        let zf, uf, Xf, of = 0;
        const Cf = new Uint8Array(sf * Df * 4);
        for (Xf = bf; Xf !== Lf; Xf += ef)
          for (uf = nf; uf !== af; uf += Ef, of += 2) {
            zf = df[of + 0] + (df[of + 1] << 8);
            const ff = 255 * ((31744 & zf) >> 10) / 31 | 0,
              tf = 255 * ((992 & zf) >> 5) / 31 | 0,
              If = 255 * (31 & zf) / 31 | 0;
            Cf[4 * (uf + sf * Xf) + 0] = ff, Cf[4 * (uf + sf * Xf) + 1] = tf, Cf[4 * (uf + sf * Xf) + 2] = If, Cf[4 * (uf + sf * Xf) + 3] = 32768 & zf ? 0 : 255
          }
        return Cf
      },
      _getImageData24bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = If,
          sf = ff.width,
          Df = ff.height;
        let zf, uf, Xf = 0;
        const of = new Uint8Array(sf * Df * 4);
        for (uf = bf; uf !== Lf; uf += ef)
          for (zf = nf; zf !== af; zf += Ef, Xf += 3) of [4 * (zf + sf * uf) + 3] = 255, of [4 * (zf + sf * uf) + 2] = df[Xf + 0], of [4 * (zf + sf * uf) + 1] = df[Xf + 1], of [4 * (zf + sf * uf) + 0] = df[Xf + 2];
        return of
      },
      _getImageData32bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = If,
          sf = ff.width,
          Df = ff.height;
        let zf, uf, Xf = 0;
        const of = new Uint8Array(sf * Df * 4);
        for (uf = bf; uf !== Lf; uf += ef)
          for (zf = nf; zf !== af; zf += Ef, Xf += 4) of [4 * (zf + sf * uf) + 2] = df[Xf + 0], of [4 * (zf + sf * uf) + 1] = df[Xf + 1], of [4 * (zf + sf * uf) + 0] = df[Xf + 2], of [4 * (zf + sf * uf) + 3] = df[Xf + 3];
        return of
      },
      _getImageDataGrey8bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = If,
          sf = ff.width,
          Df = ff.height;
        let zf, uf, Xf, of = 0;
        const Cf = new Uint8Array(sf * Df * 4);
        for (Xf = bf; Xf !== Lf; Xf += ef)
          for (uf = nf; uf !== af; uf += Ef, of ++) zf = df[of], Cf[4 * (uf + sf * Xf) + 0] = zf, Cf[4 * (uf + sf * Xf) + 1] = zf, Cf[4 * (uf + sf * Xf) + 2] = zf, Cf[4 * (uf + sf * Xf) + 3] = 255;
        return Cf
      },
      _getImageDataGrey16bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = If,
          sf = ff.width,
          Df = ff.height;
        let zf, uf, Xf = 0;
        const of = new Uint8Array(sf * Df * 4);
        for (uf = bf; uf !== Lf; uf += ef)
          for (zf = nf; zf !== af; zf += Ef, Xf += 2) of [4 * (zf + sf * uf) + 0] = df[Xf + 0], of [4 * (zf + sf * uf) + 1] = df[Xf + 0], of [4 * (zf + sf * uf) + 2] = df[Xf + 0], of [4 * (zf + sf * uf) + 3] = df[Xf + 1];
        return of
      }
    };
    class Ef {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ff, tf, If) {
        const bf = new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength),
          nf = ef(bf);
        If(nf.width, nf.height, tf.generateMipMaps, !1, (() => {
          Lf(tf, bf)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);