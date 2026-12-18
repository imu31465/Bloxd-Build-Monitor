export const id = 386;
export const ids = [386];
export const modules = {
  55646: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _TGATextureLoader: () => te
    });
    var Me = Ne(42956);

    function qe(ee) {
      let Pe = 0;
      return {
        id_length: ee[Pe++],
        colormap_type: ee[Pe++],
        image_type: ee[Pe++],
        colormap_index: ee[Pe++] | ee[Pe++] << 8,
        colormap_length: ee[Pe++] | ee[Pe++] << 8,
        colormap_size: ee[Pe++],
        origin: [ee[Pe++] | ee[Pe++] << 8, ee[Pe++] | ee[Pe++] << 8],
        width: ee[Pe++] | ee[Pe++] << 8,
        height: ee[Pe++] | ee[Pe++] << 8,
        pixel_size: ee[Pe++],
        flags: ee[17]
      }
    }

    function ye(ee, Pe) {
      if (Pe.length < 19) return void Me.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Ne = 18;
      const ye = qe(Pe);
      if (ye.id_length + Ne > Pe.length) return void Me.c.Error("Unable to load TGA file - Not enough data");
      Ne += ye.id_length;
      let te, le = !1,
        se = !1,
        Qe = !1;
      switch (ye.image_type) {
        case 9:
          le = !0;
        case 1:
          se = !0;
          break;
        case 10:
          le = !0;
        case 2:
          break;
        case 11:
          le = !0;
        case 3:
          Qe = !0
      }
      const xe = ye.pixel_size >> 3,
        Re = ye.width * ye.height * xe;
      let Le, me, he, ue, He, Xe, de;
      if (se && (Le = Pe.subarray(Ne, Ne += ye.colormap_length * (ye.colormap_size >> 3))), le) {
        let ee, Me, qe;
        te = new Uint8Array(Re);
        let ye = 0;
        const Ye = new Uint8Array(xe);
        for (; Ne < Re && ye < Re;)
          if (ee = Pe[Ne++], Me = 1 + (127 & ee), 128 & ee) {
            for (qe = 0; qe < xe; ++qe) Ye[qe] = Pe[Ne++];
            for (qe = 0; qe < Me; ++qe) te.set(Ye, ye + qe * xe);
            ye += xe * Me
          } else {
            for (Me *= xe, qe = 0; qe < Me; ++qe) te[ye + qe] = Pe[Ne++];
            ye += Me
          }
      } else te = Pe.subarray(Ne, Ne + (se ? ye.width * ye.height : Re));
      switch ((48 & ye.flags) >> 4) {
        default:
        case 2:
          me = 0, ue = 1, de = ye.width, he = 0, He = 1, Xe = ye.height;
          break;
        case 0:
          me = 0, ue = 1, de = ye.width, he = ye.height - 1, He = -1, Xe = -1;
          break;
        case 3:
          me = ye.width - 1, ue = -1, de = -1, he = 0, He = 1, Xe = ye.height;
          break;
        case 1:
          me = ye.width - 1, ue = -1, de = -1, he = ye.height - 1, He = -1, Xe = -1
      }
      const Ve = "_getImageData" + (Qe ? "Grey" : "") + ye.pixel_size + "bits",
        Fe = Ye[Ve](ye, Le, te, he, He, Xe, me, ue, de);
      ee.IH()._uploadDataToTextureDirectly(ee, Fe)
    }
    const Ye = {
      GetTGAHeader: qe,
      UploadContent: ye,
      _getImageData8bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = Ne,
          Qe = Pe,
          xe = ee.width,
          Re = ee.height;
        let Le, me, he, ue = 0;
        const He = new Uint8Array(xe * Re * 4);
        for (he = Me; he !== ye; he += qe)
          for (me = Ye; me !== le; me += te, ue++) Le = se[ue], He[4 * (me + xe * he) + 3] = 255, He[4 * (me + xe * he) + 2] = Qe[3 * Le + 0], He[4 * (me + xe * he) + 1] = Qe[3 * Le + 1], He[4 * (me + xe * he) + 0] = Qe[3 * Le + 2];
        return He
      },
      _getImageData16bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = Ne,
          Qe = ee.width,
          xe = ee.height;
        let Re, Le, me, he = 0;
        const ue = new Uint8Array(Qe * xe * 4);
        for (me = Me; me !== ye; me += qe)
          for (Le = Ye; Le !== le; Le += te, he += 2) {
            Re = se[he + 0] + (se[he + 1] << 8);
            const ee = 255 * ((31744 & Re) >> 10) / 31 | 0,
              Pe = 255 * ((992 & Re) >> 5) / 31 | 0,
              Ne = 255 * (31 & Re) / 31 | 0;
            ue[4 * (Le + Qe * me) + 0] = ee, ue[4 * (Le + Qe * me) + 1] = Pe, ue[4 * (Le + Qe * me) + 2] = Ne, ue[4 * (Le + Qe * me) + 3] = 32768 & Re ? 0 : 255
          }
        return ue
      },
      _getImageData24bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = Ne,
          Qe = ee.width,
          xe = ee.height;
        let Re, Le, me = 0;
        const he = new Uint8Array(Qe * xe * 4);
        for (Le = Me; Le !== ye; Le += qe)
          for (Re = Ye; Re !== le; Re += te, me += 3) he[4 * (Re + Qe * Le) + 3] = 255, he[4 * (Re + Qe * Le) + 2] = se[me + 0], he[4 * (Re + Qe * Le) + 1] = se[me + 1], he[4 * (Re + Qe * Le) + 0] = se[me + 2];
        return he
      },
      _getImageData32bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = Ne,
          Qe = ee.width,
          xe = ee.height;
        let Re, Le, me = 0;
        const he = new Uint8Array(Qe * xe * 4);
        for (Le = Me; Le !== ye; Le += qe)
          for (Re = Ye; Re !== le; Re += te, me += 4) he[4 * (Re + Qe * Le) + 2] = se[me + 0], he[4 * (Re + Qe * Le) + 1] = se[me + 1], he[4 * (Re + Qe * Le) + 0] = se[me + 2], he[4 * (Re + Qe * Le) + 3] = se[me + 3];
        return he
      },
      _getImageDataGrey8bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = Ne,
          Qe = ee.width,
          xe = ee.height;
        let Re, Le, me, he = 0;
        const ue = new Uint8Array(Qe * xe * 4);
        for (me = Me; me !== ye; me += qe)
          for (Le = Ye; Le !== le; Le += te, he++) Re = se[he], ue[4 * (Le + Qe * me) + 0] = Re, ue[4 * (Le + Qe * me) + 1] = Re, ue[4 * (Le + Qe * me) + 2] = Re, ue[4 * (Le + Qe * me) + 3] = 255;
        return ue
      },
      _getImageDataGrey16bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = Ne,
          Qe = ee.width,
          xe = ee.height;
        let Re, Le, me = 0;
        const he = new Uint8Array(Qe * xe * 4);
        for (Le = Me; Le !== ye; Le += qe)
          for (Re = Ye; Re !== le; Re += te, me += 2) he[4 * (Re + Qe * Le) + 0] = se[me + 0], he[4 * (Re + Qe * Le) + 1] = se[me + 0], he[4 * (Re + Qe * Le) + 2] = se[me + 0], he[4 * (Re + Qe * Le) + 3] = se[me + 1];
        return he
      }
    };
    class te {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ee, Pe, Ne) {
        const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
          Ye = qe(Me);
        Ne(Ye.width, Ye.height, Pe.generateMipMaps, !1, (() => {
          ye(Pe, Me)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);