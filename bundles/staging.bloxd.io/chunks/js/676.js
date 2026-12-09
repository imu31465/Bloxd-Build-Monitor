export const id = 676;
export const ids = [676];
export const modules = {
  57665: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _TGATextureLoader: () => ne
    });
    var le = je(42668);

    function Me(ee) {
      let Qe = 0;
      return {
        id_length: ee[Qe++],
        colormap_type: ee[Qe++],
        image_type: ee[Qe++],
        colormap_index: ee[Qe++] | ee[Qe++] << 8,
        colormap_length: ee[Qe++] | ee[Qe++] << 8,
        colormap_size: ee[Qe++],
        origin: [ee[Qe++] | ee[Qe++] << 8, ee[Qe++] | ee[Qe++] << 8],
        width: ee[Qe++] | ee[Qe++] << 8,
        height: ee[Qe++] | ee[Qe++] << 8,
        pixel_size: ee[Qe++],
        flags: ee[17]
      }
    }

    function ae(ee, Qe) {
      if (Qe.length < 19) return void le.d.Error("Unable to load TGA file - Not enough data to contain header");
      let je = 18;
      const ae = Me(Qe);
      if (ae.id_length + je > Qe.length) return void le.d.Error("Unable to load TGA file - Not enough data");
      je += ae.id_length;
      let ne, Ye = !1,
        re = !1,
        oe = !1;
      switch (ae.image_type) {
        case 9:
          Ye = !0;
        case 1:
          re = !0;
          break;
        case 10:
          Ye = !0;
        case 2:
          break;
        case 11:
          Ye = !0;
        case 3:
          oe = !0
      }
      const Ke = ae.pixel_size >> 3,
        ie = ae.width * ae.height * Ke;
      let Ae, we, fe, Ne, Pe, me, pe;
      if (re && (Ae = Qe.subarray(je, je += ae.colormap_length * (ae.colormap_size >> 3))), Ye) {
        let ee, le, Me;
        ne = new Uint8Array(ie);
        let ae = 0;
        const Re = new Uint8Array(Ke);
        for (; je < ie && ae < ie;)
          if (ee = Qe[je++], le = 1 + (127 & ee), 128 & ee) {
            for (Me = 0; Me < Ke; ++Me) Re[Me] = Qe[je++];
            for (Me = 0; Me < le; ++Me) ne.set(Re, ae + Me * Ke);
            ae += Ke * le
          } else {
            for (le *= Ke, Me = 0; Me < le; ++Me) ne[ae + Me] = Qe[je++];
            ae += le
          }
      } else ne = Qe.subarray(je, je + (re ? ae.width * ae.height : ie));
      switch ((48 & ae.flags) >> 4) {
        default:
        case 2:
          we = 0, Ne = 1, pe = ae.width, fe = 0, Pe = 1, me = ae.height;
          break;
        case 0:
          we = 0, Ne = 1, pe = ae.width, fe = ae.height - 1, Pe = -1, me = -1;
          break;
        case 3:
          we = ae.width - 1, Ne = -1, pe = -1, fe = 0, Pe = 1, me = ae.height;
          break;
        case 1:
          we = ae.width - 1, Ne = -1, pe = -1, fe = ae.height - 1, Pe = -1, me = -1
      }
      const ce = "_getImageData" + (oe ? "Grey" : "") + ae.pixel_size + "bits",
        ve = Re[ce](ae, Ae, ne, fe, Pe, me, we, Ne, pe);
      ee.Dw()._uploadDataToTextureDirectly(ee, ve)
    }
    const Re = {
      GetTGAHeader: Me,
      UploadContent: ae,
      _getImageData8bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = je,
          oe = Qe,
          Ke = ee.width,
          ie = ee.height;
        let Ae, we, fe, Ne = 0;
        const Pe = new Uint8Array(Ke * ie * 4);
        for (fe = le; fe !== ae; fe += Me)
          for (we = Re; we !== Ye; we += ne, Ne++) Ae = re[Ne], Pe[4 * (we + Ke * fe) + 3] = 255, Pe[4 * (we + Ke * fe) + 2] = oe[3 * Ae + 0], Pe[4 * (we + Ke * fe) + 1] = oe[3 * Ae + 1], Pe[4 * (we + Ke * fe) + 0] = oe[3 * Ae + 2];
        return Pe
      },
      _getImageData16bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = je,
          oe = ee.width,
          Ke = ee.height;
        let ie, Ae, we, fe = 0;
        const Ne = new Uint8Array(oe * Ke * 4);
        for (we = le; we !== ae; we += Me)
          for (Ae = Re; Ae !== Ye; Ae += ne, fe += 2) {
            ie = re[fe + 0] + (re[fe + 1] << 8);
            const ee = 255 * ((31744 & ie) >> 10) / 31 | 0,
              Qe = 255 * ((992 & ie) >> 5) / 31 | 0,
              je = 255 * (31 & ie) / 31 | 0;
            Ne[4 * (Ae + oe * we) + 0] = ee, Ne[4 * (Ae + oe * we) + 1] = Qe, Ne[4 * (Ae + oe * we) + 2] = je, Ne[4 * (Ae + oe * we) + 3] = 32768 & ie ? 0 : 255
          }
        return Ne
      },
      _getImageData24bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = je,
          oe = ee.width,
          Ke = ee.height;
        let ie, Ae, we = 0;
        const fe = new Uint8Array(oe * Ke * 4);
        for (Ae = le; Ae !== ae; Ae += Me)
          for (ie = Re; ie !== Ye; ie += ne, we += 3) fe[4 * (ie + oe * Ae) + 3] = 255, fe[4 * (ie + oe * Ae) + 2] = re[we + 0], fe[4 * (ie + oe * Ae) + 1] = re[we + 1], fe[4 * (ie + oe * Ae) + 0] = re[we + 2];
        return fe
      },
      _getImageData32bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = je,
          oe = ee.width,
          Ke = ee.height;
        let ie, Ae, we = 0;
        const fe = new Uint8Array(oe * Ke * 4);
        for (Ae = le; Ae !== ae; Ae += Me)
          for (ie = Re; ie !== Ye; ie += ne, we += 4) fe[4 * (ie + oe * Ae) + 2] = re[we + 0], fe[4 * (ie + oe * Ae) + 1] = re[we + 1], fe[4 * (ie + oe * Ae) + 0] = re[we + 2], fe[4 * (ie + oe * Ae) + 3] = re[we + 3];
        return fe
      },
      _getImageDataGrey8bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = je,
          oe = ee.width,
          Ke = ee.height;
        let ie, Ae, we, fe = 0;
        const Ne = new Uint8Array(oe * Ke * 4);
        for (we = le; we !== ae; we += Me)
          for (Ae = Re; Ae !== Ye; Ae += ne, fe++) ie = re[fe], Ne[4 * (Ae + oe * we) + 0] = ie, Ne[4 * (Ae + oe * we) + 1] = ie, Ne[4 * (Ae + oe * we) + 2] = ie, Ne[4 * (Ae + oe * we) + 3] = 255;
        return Ne
      },
      _getImageDataGrey16bits: function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = je,
          oe = ee.width,
          Ke = ee.height;
        let ie, Ae, we = 0;
        const fe = new Uint8Array(oe * Ke * 4);
        for (Ae = le; Ae !== ae; Ae += Me)
          for (ie = Re; ie !== Ye; ie += ne, we += 2) fe[4 * (ie + oe * Ae) + 0] = re[we + 0], fe[4 * (ie + oe * Ae) + 1] = re[we + 0], fe[4 * (ie + oe * Ae) + 2] = re[we + 0], fe[4 * (ie + oe * Ae) + 3] = re[we + 1];
        return fe
      }
    };
    class ne {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ee, Qe, je) {
        const le = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
          Re = Me(le);
        je(Re.width, Re.height, Qe.generateMipMaps, !1, (() => {
          ae(Qe, le)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);