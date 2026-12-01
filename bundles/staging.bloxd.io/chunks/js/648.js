export const id = 648;
export const ids = [648];
export const modules = {
  55525: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _TGATextureLoader: () => Qe
    });
    var Be = Pe(41287);

    function fe(ee) {
      let Me = 0;
      return {
        id_length: ee[Me++],
        colormap_type: ee[Me++],
        image_type: ee[Me++],
        colormap_index: ee[Me++] | ee[Me++] << 8,
        colormap_length: ee[Me++] | ee[Me++] << 8,
        colormap_size: ee[Me++],
        origin: [ee[Me++] | ee[Me++] << 8, ee[Me++] | ee[Me++] << 8],
        width: ee[Me++] | ee[Me++] << 8,
        height: ee[Me++] | ee[Me++] << 8,
        pixel_size: ee[Me++],
        flags: ee[17]
      }
    }

    function Ee(ee, Me) {
      if (Me.length < 19) return void Be.d.Error("Unable to load TGA file - Not enough data to contain header");
      let Pe = 18;
      const Ee = fe(Me);
      if (Ee.id_length + Pe > Me.length) return void Be.d.Error("Unable to load TGA file - Not enough data");
      Pe += Ee.id_length;
      let Qe, Fe = !1,
        ge = !1,
        Ue = !1;
      switch (Ee.image_type) {
        case 9:
          Fe = !0;
        case 1:
          ge = !0;
          break;
        case 10:
          Fe = !0;
        case 2:
          break;
        case 11:
          Fe = !0;
        case 3:
          Ue = !0
      }
      const Ke = Ee.pixel_size >> 3,
        ke = Ee.width * Ee.height * Ke;
      let ie, de, me, Oe, Re, ue, Ze;
      if (ge && (ie = Me.subarray(Pe, Pe += Ee.colormap_length * (Ee.colormap_size >> 3))), Fe) {
        let ee, Be, fe;
        Qe = new Uint8Array(ke);
        let Ee = 0;
        const Ne = new Uint8Array(Ke);
        for (; Pe < ke && Ee < ke;)
          if (ee = Me[Pe++], Be = 1 + (127 & ee), 128 & ee) {
            for (fe = 0; fe < Ke; ++fe) Ne[fe] = Me[Pe++];
            for (fe = 0; fe < Be; ++fe) Qe.set(Ne, Ee + fe * Ke);
            Ee += Ke * Be
          } else {
            for (Be *= Ke, fe = 0; fe < Be; ++fe) Qe[Ee + fe] = Me[Pe++];
            Ee += Be
          }
      } else Qe = Me.subarray(Pe, Pe + (ge ? Ee.width * Ee.height : ke));
      switch ((48 & Ee.flags) >> 4) {
        default:
        case 2:
          de = 0, Oe = 1, Ze = Ee.width, me = 0, Re = 1, ue = Ee.height;
          break;
        case 0:
          de = 0, Oe = 1, Ze = Ee.width, me = Ee.height - 1, Re = -1, ue = -1;
          break;
        case 3:
          de = Ee.width - 1, Oe = -1, Ze = -1, me = 0, Re = 1, ue = Ee.height;
          break;
        case 1:
          de = Ee.width - 1, Oe = -1, Ze = -1, me = Ee.height - 1, Re = -1, ue = -1
      }
      const Se = "_getImageData" + (Ue ? "Grey" : "") + Ee.pixel_size + "bits",
        re = Ne[Se](Ee, ie, Qe, me, Re, ue, de, Oe, Ze);
      ee.xd()._uploadDataToTextureDirectly(ee, re)
    }
    const Ne = {
      GetTGAHeader: fe,
      UploadContent: Ee,
      _getImageData8bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = Pe,
          Ue = Me,
          Ke = ee.width,
          ke = ee.height;
        let ie, de, me, Oe = 0;
        const Re = new Uint8Array(Ke * ke * 4);
        for (me = Be; me !== Ee; me += fe)
          for (de = Ne; de !== Fe; de += Qe, Oe++) ie = ge[Oe], Re[4 * (de + Ke * me) + 3] = 255, Re[4 * (de + Ke * me) + 2] = Ue[3 * ie + 0], Re[4 * (de + Ke * me) + 1] = Ue[3 * ie + 1], Re[4 * (de + Ke * me) + 0] = Ue[3 * ie + 2];
        return Re
      },
      _getImageData16bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = Pe,
          Ue = ee.width,
          Ke = ee.height;
        let ke, ie, de, me = 0;
        const Oe = new Uint8Array(Ue * Ke * 4);
        for (de = Be; de !== Ee; de += fe)
          for (ie = Ne; ie !== Fe; ie += Qe, me += 2) {
            ke = ge[me + 0] + (ge[me + 1] << 8);
            const ee = 255 * ((31744 & ke) >> 10) / 31 | 0,
              Me = 255 * ((992 & ke) >> 5) / 31 | 0,
              Pe = 255 * (31 & ke) / 31 | 0;
            Oe[4 * (ie + Ue * de) + 0] = ee, Oe[4 * (ie + Ue * de) + 1] = Me, Oe[4 * (ie + Ue * de) + 2] = Pe, Oe[4 * (ie + Ue * de) + 3] = 32768 & ke ? 0 : 255
          }
        return Oe
      },
      _getImageData24bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = Pe,
          Ue = ee.width,
          Ke = ee.height;
        let ke, ie, de = 0;
        const me = new Uint8Array(Ue * Ke * 4);
        for (ie = Be; ie !== Ee; ie += fe)
          for (ke = Ne; ke !== Fe; ke += Qe, de += 3) me[4 * (ke + Ue * ie) + 3] = 255, me[4 * (ke + Ue * ie) + 2] = ge[de + 0], me[4 * (ke + Ue * ie) + 1] = ge[de + 1], me[4 * (ke + Ue * ie) + 0] = ge[de + 2];
        return me
      },
      _getImageData32bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = Pe,
          Ue = ee.width,
          Ke = ee.height;
        let ke, ie, de = 0;
        const me = new Uint8Array(Ue * Ke * 4);
        for (ie = Be; ie !== Ee; ie += fe)
          for (ke = Ne; ke !== Fe; ke += Qe, de += 4) me[4 * (ke + Ue * ie) + 2] = ge[de + 0], me[4 * (ke + Ue * ie) + 1] = ge[de + 1], me[4 * (ke + Ue * ie) + 0] = ge[de + 2], me[4 * (ke + Ue * ie) + 3] = ge[de + 3];
        return me
      },
      _getImageDataGrey8bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = Pe,
          Ue = ee.width,
          Ke = ee.height;
        let ke, ie, de, me = 0;
        const Oe = new Uint8Array(Ue * Ke * 4);
        for (de = Be; de !== Ee; de += fe)
          for (ie = Ne; ie !== Fe; ie += Qe, me++) ke = ge[me], Oe[4 * (ie + Ue * de) + 0] = ke, Oe[4 * (ie + Ue * de) + 1] = ke, Oe[4 * (ie + Ue * de) + 2] = ke, Oe[4 * (ie + Ue * de) + 3] = 255;
        return Oe
      },
      _getImageDataGrey16bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = Pe,
          Ue = ee.width,
          Ke = ee.height;
        let ke, ie, de = 0;
        const me = new Uint8Array(Ue * Ke * 4);
        for (ie = Be; ie !== Ee; ie += fe)
          for (ke = Ne; ke !== Fe; ke += Qe, de += 2) me[4 * (ke + Ue * ie) + 0] = ge[de + 0], me[4 * (ke + Ue * ie) + 1] = ge[de + 0], me[4 * (ke + Ue * ie) + 2] = ge[de + 0], me[4 * (ke + Ue * ie) + 3] = ge[de + 1];
        return me
      }
    };
    class Qe {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ee, Me, Pe) {
        const Be = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
          Ne = fe(Be);
        Pe(Ne.width, Ne.height, Me.generateMipMaps, !1, (() => {
          Ee(Me, Be)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);