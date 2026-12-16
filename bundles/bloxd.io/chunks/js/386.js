export const id = 386;
export const ids = [386];
export const modules = {
  55991: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _TGATextureLoader: () => pw
    });
    var Fw = Uw(42929);

    function Dw(ww) {
      let Pw = 0;
      return {
        id_length: ww[Pw++],
        colormap_type: ww[Pw++],
        image_type: ww[Pw++],
        colormap_index: ww[Pw++] | ww[Pw++] << 8,
        colormap_length: ww[Pw++] | ww[Pw++] << 8,
        colormap_size: ww[Pw++],
        origin: [ww[Pw++] | ww[Pw++] << 8, ww[Pw++] | ww[Pw++] << 8],
        width: ww[Pw++] | ww[Pw++] << 8,
        height: ww[Pw++] | ww[Pw++] << 8,
        pixel_size: ww[Pw++],
        flags: ww[17]
      }
    }

    function uw(ww, Pw) {
      if (Pw.length < 19) return void Fw.b.Error("Unable to load TGA file - Not enough data to contain header");
      let Uw = 18;
      const uw = Dw(Pw);
      if (uw.id_length + Uw > Pw.length) return void Fw.b.Error("Unable to load TGA file - Not enough data");
      Uw += uw.id_length;
      let pw, ow = !1,
        Lw = !1,
        Kw = !1;
      switch (uw.image_type) {
        case 9:
          ow = !0;
        case 1:
          Lw = !0;
          break;
        case 10:
          ow = !0;
        case 2:
          break;
        case 11:
          ow = !0;
        case 3:
          Kw = !0
      }
      const tw = uw.pixel_size >> 3,
        ew = uw.width * uw.height * tw;
      let Qw, hw, Ew, Zw, gw, Ww, nw;
      if (Lw && (Qw = Pw.subarray(Uw, Uw += uw.colormap_length * (uw.colormap_size >> 3))), ow) {
        let ww, Fw, Dw;
        pw = new Uint8Array(ew);
        let uw = 0;
        const jw = new Uint8Array(tw);
        for (; Uw < ew && uw < ew;)
          if (ww = Pw[Uw++], Fw = 1 + (127 & ww), 128 & ww) {
            for (Dw = 0; Dw < tw; ++Dw) jw[Dw] = Pw[Uw++];
            for (Dw = 0; Dw < Fw; ++Dw) pw.set(jw, uw + Dw * tw);
            uw += tw * Fw
          } else {
            for (Fw *= tw, Dw = 0; Dw < Fw; ++Dw) pw[uw + Dw] = Pw[Uw++];
            uw += Fw
          }
      } else pw = Pw.subarray(Uw, Uw + (Lw ? uw.width * uw.height : ew));
      switch ((48 & uw.flags) >> 4) {
        default:
        case 2:
          hw = 0, Zw = 1, nw = uw.width, Ew = 0, gw = 1, Ww = uw.height;
          break;
        case 0:
          hw = 0, Zw = 1, nw = uw.width, Ew = uw.height - 1, gw = -1, Ww = -1;
          break;
        case 3:
          hw = uw.width - 1, Zw = -1, nw = -1, Ew = 0, gw = 1, Ww = uw.height;
          break;
        case 1:
          hw = uw.width - 1, Zw = -1, nw = -1, Ew = uw.height - 1, gw = -1, Ww = -1
      }
      const sw = "_getImageData" + (Kw ? "Grey" : "") + uw.pixel_size + "bits",
        aw = jw[sw](uw, Qw, pw, Ew, gw, Ww, hw, Zw, nw);
      ww.jW()._uploadDataToTextureDirectly(ww, aw)
    }
    const jw = {
      GetTGAHeader: Dw,
      UploadContent: uw,
      _getImageData8bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = Uw,
          Kw = Pw,
          tw = ww.width,
          ew = ww.height;
        let Qw, hw, Ew, Zw = 0;
        const gw = new Uint8Array(tw * ew * 4);
        for (Ew = Fw; Ew !== uw; Ew += Dw)
          for (hw = jw; hw !== ow; hw += pw, Zw++) Qw = Lw[Zw], gw[4 * (hw + tw * Ew) + 3] = 255, gw[4 * (hw + tw * Ew) + 2] = Kw[3 * Qw + 0], gw[4 * (hw + tw * Ew) + 1] = Kw[3 * Qw + 1], gw[4 * (hw + tw * Ew) + 0] = Kw[3 * Qw + 2];
        return gw
      },
      _getImageData16bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = Uw,
          Kw = ww.width,
          tw = ww.height;
        let ew, Qw, hw, Ew = 0;
        const Zw = new Uint8Array(Kw * tw * 4);
        for (hw = Fw; hw !== uw; hw += Dw)
          for (Qw = jw; Qw !== ow; Qw += pw, Ew += 2) {
            ew = Lw[Ew + 0] + (Lw[Ew + 1] << 8);
            const ww = 255 * ((31744 & ew) >> 10) / 31 | 0,
              Pw = 255 * ((992 & ew) >> 5) / 31 | 0,
              Uw = 255 * (31 & ew) / 31 | 0;
            Zw[4 * (Qw + Kw * hw) + 0] = ww, Zw[4 * (Qw + Kw * hw) + 1] = Pw, Zw[4 * (Qw + Kw * hw) + 2] = Uw, Zw[4 * (Qw + Kw * hw) + 3] = 32768 & ew ? 0 : 255
          }
        return Zw
      },
      _getImageData24bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = Uw,
          Kw = ww.width,
          tw = ww.height;
        let ew, Qw, hw = 0;
        const Ew = new Uint8Array(Kw * tw * 4);
        for (Qw = Fw; Qw !== uw; Qw += Dw)
          for (ew = jw; ew !== ow; ew += pw, hw += 3) Ew[4 * (ew + Kw * Qw) + 3] = 255, Ew[4 * (ew + Kw * Qw) + 2] = Lw[hw + 0], Ew[4 * (ew + Kw * Qw) + 1] = Lw[hw + 1], Ew[4 * (ew + Kw * Qw) + 0] = Lw[hw + 2];
        return Ew
      },
      _getImageData32bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = Uw,
          Kw = ww.width,
          tw = ww.height;
        let ew, Qw, hw = 0;
        const Ew = new Uint8Array(Kw * tw * 4);
        for (Qw = Fw; Qw !== uw; Qw += Dw)
          for (ew = jw; ew !== ow; ew += pw, hw += 4) Ew[4 * (ew + Kw * Qw) + 2] = Lw[hw + 0], Ew[4 * (ew + Kw * Qw) + 1] = Lw[hw + 1], Ew[4 * (ew + Kw * Qw) + 0] = Lw[hw + 2], Ew[4 * (ew + Kw * Qw) + 3] = Lw[hw + 3];
        return Ew
      },
      _getImageDataGrey8bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = Uw,
          Kw = ww.width,
          tw = ww.height;
        let ew, Qw, hw, Ew = 0;
        const Zw = new Uint8Array(Kw * tw * 4);
        for (hw = Fw; hw !== uw; hw += Dw)
          for (Qw = jw; Qw !== ow; Qw += pw, Ew++) ew = Lw[Ew], Zw[4 * (Qw + Kw * hw) + 0] = ew, Zw[4 * (Qw + Kw * hw) + 1] = ew, Zw[4 * (Qw + Kw * hw) + 2] = ew, Zw[4 * (Qw + Kw * hw) + 3] = 255;
        return Zw
      },
      _getImageDataGrey16bits: function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = Uw,
          Kw = ww.width,
          tw = ww.height;
        let ew, Qw, hw = 0;
        const Ew = new Uint8Array(Kw * tw * 4);
        for (Qw = Fw; Qw !== uw; Qw += Dw)
          for (ew = jw; ew !== ow; ew += pw, hw += 2) Ew[4 * (ew + Kw * Qw) + 0] = Lw[hw + 0], Ew[4 * (ew + Kw * Qw) + 1] = Lw[hw + 0], Ew[4 * (ew + Kw * Qw) + 2] = Lw[hw + 0], Ew[4 * (ew + Kw * Qw) + 3] = Lw[hw + 1];
        return Ew
      }
    };
    class pw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(ww, Pw, Uw) {
        const Fw = new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength),
          jw = Dw(Fw);
        Uw(jw.width, jw.height, Pw.generateMipMaps, !1, (() => {
          uw(Pw, Fw)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);