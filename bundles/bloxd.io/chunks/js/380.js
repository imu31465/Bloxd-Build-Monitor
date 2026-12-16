export const id = 380;
export const ids = [379, 380];
export const modules = {
  55957: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _DDSTextureLoader: () => uw
    });
    var Fw = Uw(43077),
      Dw = Uw(55943);
    class uw {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ww, Pw, Uw, uw) {
        const jw = Pw.jW();
        let pw, ow = !1,
          Lw = 1e3;
        if (Array.isArray(ww))
          for (let Fw = 0; Fw < ww.length; Fw++) {
            const Uw = ww[Fw];
            pw = Dw.DDSTools.GetDDSInfo(Uw), Pw.width = pw.width, Pw.height = pw.height, ow = (pw.isRGB || pw.isLuminance || pw.mipmapCount > 1) && Pw.generateMipMaps, jw._unpackFlipY(pw.isCompressed), Dw.DDSTools.UploadDDSLevels(jw, Pw, Uw, pw, ow, 6, -1, Fw), pw.isFourCC || 1 !== pw.mipmapCount ? Lw = pw.mipmapCount - 1 : jw.generateMipMapsForCubemap(Pw)
          } else {
            const uw = ww;
            pw = Dw.DDSTools.GetDDSInfo(uw), Pw.width = pw.width, Pw.height = pw.height, Uw && (pw.sphericalPolynomial = new Fw.g), ow = (pw.isRGB || pw.isLuminance || pw.mipmapCount > 1) && Pw.generateMipMaps, jw._unpackFlipY(pw.isCompressed), Dw.DDSTools.UploadDDSLevels(jw, Pw, uw, pw, ow, 6), pw.isFourCC || 1 !== pw.mipmapCount ? Lw = pw.mipmapCount - 1 : jw.generateMipMapsForCubemap(Pw, !1)
          }
        jw._setCubeMapTextureParams(Pw, ow, Lw), Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), uw && uw({
          isDDS: !0,
          width: Pw.width,
          info: pw,
          data: ww,
          texture: Pw
        })
      }
      loadData(ww, Pw, Uw) {
        const Fw = Dw.DDSTools.GetDDSInfo(ww),
          uw = (Fw.isRGB || Fw.isLuminance || Fw.mipmapCount > 1) && Pw.generateMipMaps && Math.max(Fw.width, Fw.height) >> Fw.mipmapCount - 1 === 1;
        Uw(Fw.width, Fw.height, uw, Fw.isFourCC, (() => {
          Dw.DDSTools.UploadDDSLevels(Pw.jW(), Pw, ww, Fw, uw, 1)
        }))
      }
    }
  },
  55948: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(43082),
      Dw = Uw(43094),
      uw = Uw(43077),
      jw = Uw(43085),
      pw = Uw(43146);
    class ow {
      constructor(ww, Pw, Uw, Fw) {
        this.name = ww, this.worldAxisForNormal = Pw, this.worldAxisForFileX = Uw, this.worldAxisForFileY = Fw
      }
    }
    class Lw {
      static _NearestPow2Floor(ww) {
        return ww <= 1 ? 1 : 1 << Math.floor(Math.log2(ww))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ww) {
        if (!ww.isCube) return null;
        ww.K4()?.jW().flushFramebuffer();
        const Pw = ww.getSize().width,
          Uw = ww._sphericalPolynomialTargetSize,
          Fw = Uw > 0 ? this._NearestPow2Floor(Uw) : 0,
          Dw = !ww.noMipmap && !0 === ww._texture?.generateMipMaps,
          uw = Fw > 0 && Fw < Pw && Dw,
          jw = uw ? Math.max(0, Math.round(Math.log2(Pw / Fw))) : 0,
          pw = uw ? Math.max(1, Math.floor(Pw / Math.pow(2, jw))) : Pw,
          ow = ww.readPixels(0, jw, void 0, !1),
          Lw = ww.readPixels(1, jw, void 0, !1);
        let Kw, tw;
        ww.isRenderTarget ? (Kw = ww.readPixels(3, jw, void 0, !1), tw = ww.readPixels(2, jw, void 0, !1)) : (Kw = ww.readPixels(2, jw, void 0, !1), tw = ww.readPixels(3, jw, void 0, !1));
        const ew = ww.readPixels(4, jw, void 0, !1),
          Qw = ww.readPixels(5, jw, void 0, !1),
          hw = ww.gammaSpace,
          Ew = Fw > 0 && Fw < Pw && !uw;
        return new Promise((ww => {
          Promise.all([Lw, ow, Kw, tw, ew, Qw]).then((Uw => {
            let [Dw, uw, jw, ow, Lw, Kw] = Uw, tw = pw;
            if (Ew) {
              const ww = 4;
              Dw = this._DownsampleFace(Dw, Pw, Fw, ww), uw = this._DownsampleFace(uw, Pw, Fw, ww), jw = this._DownsampleFace(jw, Pw, Fw, ww), ow = this._DownsampleFace(ow, Pw, Fw, ww), Lw = this._DownsampleFace(Lw, Pw, Fw, ww), Kw = this._DownsampleFace(Kw, Pw, Fw, ww), tw = Fw
            }
            const ew = {
              size: tw,
              right: uw,
              left: Dw,
              up: jw,
              down: ow,
              front: Lw,
              back: Kw,
              format: 5,
              type: Dw instanceof Float32Array ? 1 : 0,
              gammaSpace: hw
            };
            ww(this.ConvertCubeMapToSphericalPolynomial(ew))
          }))
        }))
      }
      static _AreaElement(ww, Pw) {
        return Math.atan2(ww * Pw, Math.sqrt(ww * ww + Pw * Pw + 1))
      }
      static _DownsampleFace(ww, Pw, Uw, Fw) {
        const Dw = ww instanceof Float32Array ? ww : Float32Array.from(ww),
          uw = Uw * Uw * Fw,
          jw = new Float32Array(uw),
          pw = Pw / Uw,
          ow = 1 / (pw * pw);
        for (let Kw = 0; Kw < Uw; Kw++) {
          const ww = Math.floor(Kw * pw),
            uw = Math.floor((Kw + 1) * pw);
          for (let Lw = 0; Lw < Uw; Lw++) {
            const tw = Math.floor(Lw * pw),
              ew = Math.floor((Lw + 1) * pw),
              Qw = (Kw * Uw + Lw) * Fw;
            for (let Uw = 0; Uw < Fw; Uw++) {
              let pw = 0;
              for (let jw = ww; jw < uw; jw++)
                for (let ww = tw; ww < ew; ww++) pw += Dw[(jw * Pw + ww) * Fw + Uw];
              jw[Qw + Uw] = pw * ow
            }
          }
        }
        if (ww instanceof Float32Array) return jw;
        const Lw = new(0, ww.constructor)(uw);
        for (let Kw = 0; Kw < uw; Kw++) Lw[Kw] = jw[Kw] + .5 | 0;
        return Lw
      }
      static ConvertCubeMapToSphericalPolynomial(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = Pw > 0 ? this._NearestPow2Floor(Pw) : 0;
        if (Uw > 0 && ww.size > Uw) {
          const Pw = 5 === ww.format ? 4 : 3,
            Fw = ["right", "left", "up", "down", "front", "back"],
            Dw = {};
          for (const uw of Fw) Dw[uw] = this._DownsampleFace(ww[uw], ww.size, Uw, Pw);
          ww = {
            ...ww,
            ...Dw,
            size: Uw
          }
        }
        const Fw = new uw.d;
        let ow = 0;
        const Lw = 2 / ww.size,
          Kw = Lw,
          tw = .5 * Lw,
          ew = tw - 1;
        for (let uw = 0; uw < 6; uw++) {
          const Pw = this._FileFaces[uw],
            Uw = ww[Pw.name];
          let Qw = ew;
          const hw = 5 === ww.format ? 4 : 3;
          for (let uw = 0; uw < ww.size; uw++) {
            let Ew = ew;
            for (let Kw = 0; Kw < ww.size; Kw++) {
              const ew = Pw.worldAxisForFileX.scale(Ew).add(Pw.worldAxisForFileY.scale(Qw)).add(Pw.worldAxisForNormal);
              ew.normalize();
              const Zw = this._AreaElement(Ew - tw, Qw - tw) - this._AreaElement(Ew - tw, Qw + tw) - this._AreaElement(Ew + tw, Qw - tw) + this._AreaElement(Ew + tw, Qw + tw);
              let gw = Uw[uw * ww.size * hw + Kw * hw + 0],
                Ww = Uw[uw * ww.size * hw + Kw * hw + 1],
                nw = Uw[uw * ww.size * hw + Kw * hw + 2];
              isNaN(gw) && (gw = 0), isNaN(Ww) && (Ww = 0), isNaN(nw) && (nw = 0), 0 === ww.type && (gw /= 255, Ww /= 255, nw /= 255), ww.gammaSpace && (gw = Math.pow((0, Dw.e)(gw), jw.i), Ww = Math.pow((0, Dw.e)(Ww), jw.i), nw = Math.pow((0, Dw.e)(nw), jw.i));
              const sw = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ww = Math.max(gw, Ww, nw);
                if (ww > sw) {
                  const Pw = sw / ww;
                  gw *= Pw, Ww *= Pw, nw *= Pw
                }
              } else gw = (0, Dw.e)(gw, 0, sw), Ww = (0, Dw.e)(Ww, 0, sw), nw = (0, Dw.e)(nw, 0, sw);
              const aw = new pw.e(gw, Ww, nw);
              Fw.addLight(ew, aw, Zw), ow += Zw, Ew += Lw
            }
            Qw += Kw
          }
        }
        const Qw = 6 * (4 * Math.PI) / 6 / ow;
        return Fw.scaleInPlace(Qw), Fw.convertIncidentRadianceToIrradiance(), Fw.convertIrradianceToLambertianRadiance(), uw.g.FromHarmonics(Fw)
      }
    }
    Lw._FileFaces = [new ow("right", new Fw.o(1, 0, 0), new Fw.o(0, 0, -1), new Fw.o(0, -1, 0)), new ow("left", new Fw.o(-1, 0, 0), new Fw.o(0, 0, 1), new Fw.o(0, -1, 0)), new ow("up", new Fw.o(0, 1, 0), new Fw.o(1, 0, 0), new Fw.o(0, 0, 1)), new ow("down", new Fw.o(0, -1, 0), new Fw.o(1, 0, 0), new Fw.o(0, 0, -1)), new ow("front", new Fw.o(0, 0, 1), new Fw.o(1, 0, 0), new Fw.o(0, -1, 0)), new ow("back", new Fw.o(0, 0, -1), new Fw.o(-1, 0, 0), new Fw.o(0, -1, 0))], Lw.MAX_HDRI_VALUE = 4096, Lw.PRESERVE_CLAMPED_COLORS = !1
  },
  55943: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      DDSTools: () => hw
    });
    var Fw = Uw(43094),
      Dw = Uw(42929),
      uw = Uw(55948),
      jw = Uw(43175);
    const pw = 131072,
      ow = 131072;

    function Lw(ww) {
      return ww.charCodeAt(0) + (ww.charCodeAt(1) << 8) + (ww.charCodeAt(2) << 16) + (ww.charCodeAt(3) << 24)
    }
    const Kw = Lw("DXT1"),
      tw = Lw("DXT3"),
      ew = Lw("DXT5"),
      Qw = Lw("DX10");
    class hw {
      static GetDDSInfo(ww) {
        const Pw = new Int32Array(ww.buffer, ww.byteOffset, 31),
          Uw = new Int32Array(ww.buffer, ww.byteOffset, 35);
        let Fw = 1;
        Pw[2] & pw && (Fw = Math.max(1, Pw[7]));
        const Dw = Pw[21],
          uw = Dw === Qw ? Uw[32] : 0;
        let jw = 0;
        switch (Dw) {
          case 113:
            jw = 2;
            break;
          case 116:
            jw = 1;
            break;
          case Qw:
            if (10 === uw) {
              jw = 2;
              break
            }
            if (2 === uw) {
              jw = 1;
              break
            }
        }
        return {
          width: Pw[4],
          height: Pw[3],
          mipmapCount: Fw,
          isFourCC: 4 === (4 & Pw[20]),
          isRGB: 64 === (64 & Pw[20]),
          isLuminance: (Pw[20] & ow) === ow,
          isCube: 512 === (512 & Pw[28]),
          isCompressed: Dw === Kw || Dw === tw || Dw === ew,
          dxgiFormat: uw,
          textureType: jw
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ww, Pw, Uw, Fw, Dw, uw) {
        const pw = new Float32Array(Fw),
          ow = new Uint16Array(Dw, Uw);
        let Lw = 0;
        for (let Kw = 0; Kw < Pw; Kw++)
          for (let Pw = 0; Pw < ww; Pw++) {
            const Uw = 4 * (Pw + Kw * ww);
            pw[Lw] = (0, jw.c)(ow[Uw]), pw[Lw + 1] = (0, jw.c)(ow[Uw + 1]), pw[Lw + 2] = (0, jw.c)(ow[Uw + 2]), hw.StoreLODInAlphaChannel ? pw[Lw + 3] = uw : pw[Lw + 3] = (0, jw.c)(ow[Uw + 3]), Lw += 4
          }
        return pw
      }
      static _GetHalfFloatRGBAArrayBuffer(ww, Pw, Uw, Fw, Dw, uw) {
        if (hw.StoreLODInAlphaChannel) {
          const pw = new Uint16Array(Fw),
            ow = new Uint16Array(Dw, Uw);
          let Lw = 0;
          for (let Uw = 0; Uw < Pw; Uw++)
            for (let Pw = 0; Pw < ww; Pw++) {
              const Fw = 4 * (Pw + Uw * ww);
              pw[Lw] = ow[Fw], pw[Lw + 1] = ow[Fw + 1], pw[Lw + 2] = ow[Fw + 2], pw[Lw + 3] = (0, jw.h)(uw), Lw += 4
            }
          return pw
        }
        return new Uint16Array(Dw, Uw, Fw)
      }
      static _GetFloatRGBAArrayBuffer(ww, Pw, Uw, Fw, Dw, uw) {
        if (hw.StoreLODInAlphaChannel) {
          const jw = new Float32Array(Fw),
            pw = new Float32Array(Dw, Uw);
          let ow = 0;
          for (let Uw = 0; Uw < Pw; Uw++)
            for (let Pw = 0; Pw < ww; Pw++) {
              const Fw = 4 * (Pw + Uw * ww);
              jw[ow] = pw[Fw], jw[ow + 1] = pw[Fw + 1], jw[ow + 2] = pw[Fw + 2], jw[ow + 3] = uw, ow += 4
            }
          return jw
        }
        return new Float32Array(Dw, Uw, Fw)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ww, Pw, Uw, Fw, Dw, uw) {
        const pw = new Uint16Array(Fw),
          ow = new Float32Array(Dw, Uw);
        let Lw = 0;
        for (let Kw = 0; Kw < Pw; Kw++)
          for (let Pw = 0; Pw < ww; Pw++) pw[Lw] = (0, jw.h)(ow[Lw]), pw[Lw + 1] = (0, jw.h)(ow[Lw + 1]), pw[Lw + 2] = (0, jw.h)(ow[Lw + 2]), hw.StoreLODInAlphaChannel ? pw[Lw + 3] = (0, jw.h)(uw) : pw[Lw + 3] = (0, jw.h)(ow[Lw + 3]), Lw += 4;
        return pw
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ww, Pw, Uw, Dw, uw, jw) {
        const pw = new Uint8Array(Dw),
          ow = new Float32Array(uw, Uw);
        let Lw = 0;
        for (let Kw = 0; Kw < Pw; Kw++)
          for (let Pw = 0; Pw < ww; Pw++) {
            const Uw = 4 * (Pw + Kw * ww);
            pw[Lw] = 255 * (0, Fw.e)(ow[Uw]), pw[Lw + 1] = 255 * (0, Fw.e)(ow[Uw + 1]), pw[Lw + 2] = 255 * (0, Fw.e)(ow[Uw + 2]), hw.StoreLODInAlphaChannel ? pw[Lw + 3] = jw : pw[Lw + 3] = 255 * (0, Fw.e)(ow[Uw + 3]), Lw += 4
          }
        return pw
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ww, Pw, Uw, Dw, uw, pw) {
        const ow = new Uint8Array(Dw),
          Lw = new Uint16Array(uw, Uw);
        let Kw = 0;
        for (let tw = 0; tw < Pw; tw++)
          for (let Pw = 0; Pw < ww; Pw++) {
            const Uw = 4 * (Pw + tw * ww);
            ow[Kw] = 255 * (0, Fw.e)((0, jw.c)(Lw[Uw])), ow[Kw + 1] = 255 * (0, Fw.e)((0, jw.c)(Lw[Uw + 1])), ow[Kw + 2] = 255 * (0, Fw.e)((0, jw.c)(Lw[Uw + 2])), hw.StoreLODInAlphaChannel ? ow[Kw + 3] = pw : ow[Kw + 3] = 255 * (0, Fw.e)((0, jw.c)(Lw[Uw + 3])), Kw += 4
          }
        return ow
      }
      static _GetRGBAArrayBuffer(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        const Lw = new Uint8Array(Fw),
          Kw = new Uint8Array(Dw, Uw);
        let tw = 0;
        for (let ew = 0; ew < Pw; ew++)
          for (let Pw = 0; Pw < ww; Pw++) {
            const Uw = 4 * (Pw + ew * ww);
            Lw[tw] = Kw[Uw + uw], Lw[tw + 1] = Kw[Uw + jw], Lw[tw + 2] = Kw[Uw + pw], Lw[tw + 3] = Kw[Uw + ow], tw += 4
          }
        return Lw
      }
      static _ExtractLongWordOrder(ww) {
        return 0 === ww || 255 === ww || -16777216 === ww ? 0 : 1 + hw._ExtractLongWordOrder(ww >> 8)
      }
      static _GetRGBArrayBuffer(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        const ow = new Uint8Array(Fw),
          Lw = new Uint8Array(Dw, Uw);
        let Kw = 0;
        for (let tw = 0; tw < Pw; tw++)
          for (let Pw = 0; Pw < ww; Pw++) {
            const Uw = 3 * (Pw + tw * ww);
            ow[Kw] = Lw[Uw + uw], ow[Kw + 1] = Lw[Uw + jw], ow[Kw + 2] = Lw[Uw + pw], Kw += 3
          }
        return ow
      }
      static _GetLuminanceArrayBuffer(ww, Pw, Uw, Fw, Dw) {
        const uw = new Uint8Array(Fw),
          jw = new Uint8Array(Dw, Uw);
        let pw = 0;
        for (let ow = 0; ow < Pw; ow++)
          for (let Pw = 0; Pw < ww; Pw++) {
            const Uw = Pw + ow * ww;
            uw[pw] = jw[Uw], pw++
          }
        return uw
      }
      static UploadDDSLevels(ww, Pw, Uw, Fw, jw, ow) {
        let Lw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Ew = arguments.length > 7 ? arguments[7] : void 0,
          Zw = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          gw = null;
        Fw.sphericalPolynomial && (gw = []);
        const Ww = !!ww.getCaps().s3tc;
        Pw.generateMipMaps = jw;
        const nw = new Int32Array(Uw.buffer, Uw.byteOffset, 31);
        let sw, aw, Aw, lw, dw, Hw, qw, Mw = 0,
          mw = 0,
          fw = 1;
        if (542327876 !== nw[0]) return void Dw.b.Error("Invalid magic number in DDS header");
        if (!Fw.isFourCC && !Fw.isRGB && !Fw.isLuminance) return void Dw.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Fw.isCompressed && !Ww) return void Dw.b.Error("Compressed textures are not supported on this platform.");
        let Bw = nw[22];
        lw = nw[1] + 4;
        let zw = !1;
        if (Fw.isFourCC) switch (sw = nw[21], sw) {
          case Kw:
            fw = 8, mw = 33777;
            break;
          case tw:
            fw = 16, mw = 33778;
            break;
          case ew:
            fw = 16, mw = 33779;
            break;
          case 113:
            zw = !0, Bw = 64;
            break;
          case 116:
            zw = !0, Bw = 128;
            break;
          case Qw: {
            lw += 20;
            let ww = !1;
            switch (Fw.dxgiFormat) {
              case 10:
                zw = !0, Bw = 64, ww = !0;
                break;
              case 2:
                zw = !0, Bw = 128, ww = !0;
                break;
              case 88:
                Fw.isRGB = !0, Fw.isFourCC = !1, Bw = 32, ww = !0
            }
            if (ww) break
          }
          default:
            return void Dw.b.Error(["Unsupported FourCC code:", (Yw = sw, String.fromCharCode(255 & Yw, Yw >> 8 & 255, Yw >> 16 & 255, Yw >> 24 & 255))])
        }
        var Yw;
        const Sw = hw._ExtractLongWordOrder(nw[23]),
          iw = hw._ExtractLongWordOrder(nw[24]),
          kw = hw._ExtractLongWordOrder(nw[25]),
          xw = hw._ExtractLongWordOrder(nw[26]);
        zw && (mw = ww._getRGBABufferInternalSizedFormat(Fw.textureType)), Hw = 1, nw[2] & pw && !1 !== jw && (Hw = Math.max(1, nw[7]));
        const Gw = Ew || 0,
          vw = ww.getCaps();
        for (let Dw = Gw; Dw < ow; Dw++) {
          for (aw = nw[4], Aw = nw[3], qw = 0; qw < Hw; ++qw) {
            if (-1 === Lw || Lw === qw) {
              const uw = -1 === Lw ? qw : 0;
              if (!Fw.isCompressed && Fw.isFourCC) {
                Pw.format = 5, Mw = aw * Aw * 4;
                let Fw = null;
                if (ww._badOS || ww._badDesktopOS || !vw.textureHalfFloat && !vw.textureFloat) 128 === Bw ? (Fw = hw._GetFloatAsUIntRGBAArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, uw), gw && 0 == uw && gw.push(hw._GetFloatRGBAArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, uw))) : 64 === Bw && (Fw = hw._GetHalfFloatAsUIntRGBAArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, uw), gw && 0 == uw && gw.push(hw._GetHalfFloatAsFloatRGBAArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, uw))), Pw.type = 0;
                else {
                  const ww = vw.textureFloat && (Zw && vw.textureFloatLinearFiltering || !Zw),
                    Dw = vw.textureHalfFloat && (Zw && vw.textureHalfFloatLinearFiltering || !Zw),
                    jw = (128 === Bw || 64 === Bw && !Dw) && ww ? 1 : (64 === Bw || 128 === Bw && !ww) && Dw ? 2 : 0;
                  let pw, ow = null;
                  if (128 === Bw) switch (jw) {
                    case 1:
                      pw = hw._GetFloatRGBAArrayBuffer, ow = null;
                      break;
                    case 2:
                      pw = hw._GetFloatAsHalfFloatRGBAArrayBuffer, ow = hw._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      pw = hw._GetFloatAsUIntRGBAArrayBuffer, ow = hw._GetFloatRGBAArrayBuffer
                  } else switch (jw) {
                    case 1:
                      pw = hw._GetHalfFloatAsFloatRGBAArrayBuffer, ow = null;
                      break;
                    case 2:
                      pw = hw._GetHalfFloatRGBAArrayBuffer, ow = hw._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      pw = hw._GetHalfFloatAsUIntRGBAArrayBuffer, ow = hw._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Pw.type = jw, Fw = pw(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, uw), gw && 0 == uw && gw.push(ow ? ow(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, uw) : Fw)
                }
                Fw && ww._uploadDataToTextureDirectly(Pw, Fw, Dw, uw)
              } else if (Fw.isRGB) Pw.type = 0, 24 === Bw ? (Pw.format = 4, Mw = aw * Aw * 3, dw = hw._GetRGBArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, Sw, iw, kw), ww._uploadDataToTextureDirectly(Pw, dw, Dw, uw)) : (Pw.format = 5, Mw = aw * Aw * 4, dw = hw._GetRGBAArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer, Sw, iw, kw, xw), ww._uploadDataToTextureDirectly(Pw, dw, Dw, uw));
              else if (Fw.isLuminance) {
                const Fw = ww._getUnpackAlignement(),
                  jw = aw;
                Mw = Math.floor((aw + Fw - 1) / Fw) * Fw * (Aw - 1) + jw, dw = hw._GetLuminanceArrayBuffer(aw, Aw, Uw.byteOffset + lw, Mw, Uw.buffer), Pw.format = 1, Pw.type = 0, ww._uploadDataToTextureDirectly(Pw, dw, Dw, uw)
              } else Mw = Math.max(4, aw) / 4 * Math.max(4, Aw) / 4 * fw, dw = new Uint8Array(Uw.buffer, Uw.byteOffset + lw, Mw), Pw.type = 0, ww._uploadCompressedDataToTextureDirectly(Pw, mw, aw, Aw, dw, Dw, uw)
            }
            lw += Bw ? aw * Aw * (Bw / 8) : Mw, aw *= .5, Aw *= .5, aw = Math.max(1, aw), Aw = Math.max(1, Aw)
          }
          if (void 0 !== Ew) break
        }
        gw && gw.length > 0 ? Fw.sphericalPolynomial = uw.d.ConvertCubeMapToSphericalPolynomial({
          size: nw[4],
          right: gw[0],
          left: gw[1],
          up: gw[2],
          down: gw[3],
          front: gw[4],
          back: gw[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Fw.sphericalPolynomial = void 0
      }
    }
    hw.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);