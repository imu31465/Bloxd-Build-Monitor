export const id = 674;
export const ids = [674];
export const modules = {
  57472: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _TGATextureLoader: () => rb
    });
    var Yb = Qb(42366);

    function Vb(bb) {
      let Lb = 0;
      return {
        id_length: bb[Lb++],
        colormap_type: bb[Lb++],
        image_type: bb[Lb++],
        colormap_index: bb[Lb++] | bb[Lb++] << 8,
        colormap_length: bb[Lb++] | bb[Lb++] << 8,
        colormap_size: bb[Lb++],
        origin: [bb[Lb++] | bb[Lb++] << 8, bb[Lb++] | bb[Lb++] << 8],
        width: bb[Lb++] | bb[Lb++] << 8,
        height: bb[Lb++] | bb[Lb++] << 8,
        pixel_size: bb[Lb++],
        flags: bb[17]
      }
    }

    function Hb(bb, Lb) {
      if (Lb.length < 19) return void Yb.d.Error("Unable to load TGA file - Not enough data to contain header");
      let Qb = 18;
      const Hb = Vb(Lb);
      if (Hb.id_length + Qb > Lb.length) return void Yb.d.Error("Unable to load TGA file - Not enough data");
      Qb += Hb.id_length;
      let rb, fb = !1,
        mb = !1,
        Ab = !1;
      switch (Hb.image_type) {
        case 9:
          fb = !0;
        case 1:
          mb = !0;
          break;
        case 10:
          fb = !0;
        case 2:
          break;
        case 11:
          fb = !0;
        case 3:
          Ab = !0
      }
      const Fb = Hb.pixel_size >> 3,
        wb = Hb.width * Hb.height * Fb;
      let Xb, Gb, Tb, kb, ib, ab, lb;
      if (mb && (Xb = Lb.subarray(Qb, Qb += Hb.colormap_length * (Hb.colormap_size >> 3))), fb) {
        let bb, Yb, Vb;
        rb = new Uint8Array(wb);
        let Hb = 0;
        const Sb = new Uint8Array(Fb);
        for (; Qb < wb && Hb < wb;)
          if (bb = Lb[Qb++], Yb = 1 + (127 & bb), 128 & bb) {
            for (Vb = 0; Vb < Fb; ++Vb) Sb[Vb] = Lb[Qb++];
            for (Vb = 0; Vb < Yb; ++Vb) rb.set(Sb, Hb + Vb * Fb);
            Hb += Fb * Yb
          } else {
            for (Yb *= Fb, Vb = 0; Vb < Yb; ++Vb) rb[Hb + Vb] = Lb[Qb++];
            Hb += Yb
          }
      } else rb = Lb.subarray(Qb, Qb + (mb ? Hb.width * Hb.height : wb));
      switch ((48 & Hb.flags) >> 4) {
        default:
        case 2:
          Gb = 0, kb = 1, lb = Hb.width, Tb = 0, ib = 1, ab = Hb.height;
          break;
        case 0:
          Gb = 0, kb = 1, lb = Hb.width, Tb = Hb.height - 1, ib = -1, ab = -1;
          break;
        case 3:
          Gb = Hb.width - 1, kb = -1, lb = -1, Tb = 0, ib = 1, ab = Hb.height;
          break;
        case 1:
          Gb = Hb.width - 1, kb = -1, lb = -1, Tb = Hb.height - 1, ib = -1, ab = -1
      }
      const Nb = "_getImageData" + (Ab ? "Grey" : "") + Hb.pixel_size + "bits",
        sb = Sb[Nb](Hb, Xb, rb, Tb, ib, ab, Gb, kb, lb);
      bb.MG()._uploadDataToTextureDirectly(bb, sb)
    }
    const Sb = {
      GetTGAHeader: Vb,
      UploadContent: Hb,
      _getImageData8bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = Qb,
          Ab = Lb,
          Fb = bb.width,
          wb = bb.height;
        let Xb, Gb, Tb, kb = 0;
        const ib = new Uint8Array(Fb * wb * 4);
        for (Tb = Yb; Tb !== Hb; Tb += Vb)
          for (Gb = Sb; Gb !== fb; Gb += rb, kb++) Xb = mb[kb], ib[4 * (Gb + Fb * Tb) + 3] = 255, ib[4 * (Gb + Fb * Tb) + 2] = Ab[3 * Xb + 0], ib[4 * (Gb + Fb * Tb) + 1] = Ab[3 * Xb + 1], ib[4 * (Gb + Fb * Tb) + 0] = Ab[3 * Xb + 2];
        return ib
      },
      _getImageData16bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = Qb,
          Ab = bb.width,
          Fb = bb.height;
        let wb, Xb, Gb, Tb = 0;
        const kb = new Uint8Array(Ab * Fb * 4);
        for (Gb = Yb; Gb !== Hb; Gb += Vb)
          for (Xb = Sb; Xb !== fb; Xb += rb, Tb += 2) {
            wb = mb[Tb + 0] + (mb[Tb + 1] << 8);
            const bb = 255 * ((31744 & wb) >> 10) / 31 | 0,
              Lb = 255 * ((992 & wb) >> 5) / 31 | 0,
              Qb = 255 * (31 & wb) / 31 | 0;
            kb[4 * (Xb + Ab * Gb) + 0] = bb, kb[4 * (Xb + Ab * Gb) + 1] = Lb, kb[4 * (Xb + Ab * Gb) + 2] = Qb, kb[4 * (Xb + Ab * Gb) + 3] = 32768 & wb ? 0 : 255
          }
        return kb
      },
      _getImageData24bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = Qb,
          Ab = bb.width,
          Fb = bb.height;
        let wb, Xb, Gb = 0;
        const Tb = new Uint8Array(Ab * Fb * 4);
        for (Xb = Yb; Xb !== Hb; Xb += Vb)
          for (wb = Sb; wb !== fb; wb += rb, Gb += 3) Tb[4 * (wb + Ab * Xb) + 3] = 255, Tb[4 * (wb + Ab * Xb) + 2] = mb[Gb + 0], Tb[4 * (wb + Ab * Xb) + 1] = mb[Gb + 1], Tb[4 * (wb + Ab * Xb) + 0] = mb[Gb + 2];
        return Tb
      },
      _getImageData32bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = Qb,
          Ab = bb.width,
          Fb = bb.height;
        let wb, Xb, Gb = 0;
        const Tb = new Uint8Array(Ab * Fb * 4);
        for (Xb = Yb; Xb !== Hb; Xb += Vb)
          for (wb = Sb; wb !== fb; wb += rb, Gb += 4) Tb[4 * (wb + Ab * Xb) + 2] = mb[Gb + 0], Tb[4 * (wb + Ab * Xb) + 1] = mb[Gb + 1], Tb[4 * (wb + Ab * Xb) + 0] = mb[Gb + 2], Tb[4 * (wb + Ab * Xb) + 3] = mb[Gb + 3];
        return Tb
      },
      _getImageDataGrey8bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = Qb,
          Ab = bb.width,
          Fb = bb.height;
        let wb, Xb, Gb, Tb = 0;
        const kb = new Uint8Array(Ab * Fb * 4);
        for (Gb = Yb; Gb !== Hb; Gb += Vb)
          for (Xb = Sb; Xb !== fb; Xb += rb, Tb++) wb = mb[Tb], kb[4 * (Xb + Ab * Gb) + 0] = wb, kb[4 * (Xb + Ab * Gb) + 1] = wb, kb[4 * (Xb + Ab * Gb) + 2] = wb, kb[4 * (Xb + Ab * Gb) + 3] = 255;
        return kb
      },
      _getImageDataGrey16bits: function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = Qb,
          Ab = bb.width,
          Fb = bb.height;
        let wb, Xb, Gb = 0;
        const Tb = new Uint8Array(Ab * Fb * 4);
        for (Xb = Yb; Xb !== Hb; Xb += Vb)
          for (wb = Sb; wb !== fb; wb += rb, Gb += 2) Tb[4 * (wb + Ab * Xb) + 0] = mb[Gb + 0], Tb[4 * (wb + Ab * Xb) + 1] = mb[Gb + 0], Tb[4 * (wb + Ab * Xb) + 2] = mb[Gb + 0], Tb[4 * (wb + Ab * Xb) + 3] = mb[Gb + 1];
        return Tb
      }
    };
    class rb {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(bb, Lb, Qb) {
        const Yb = new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength),
          Sb = Vb(Yb);
        Qb(Sb.width, Sb.height, Lb.generateMipMaps, !1, (() => {
          Hb(Lb, Yb)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);