export const id = 333;
export const ids = [332, 333];
export const modules = {
  53799: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _DDSTextureLoader: () => Vr
    });
    var mr = or(41368),
      xr = or(53783);
    class Vr {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(rr, Wr, or, Vr) {
        const Zr = Wr.pD();
        let dr, Rr = !1,
          gr = 1e3;
        if (Array.isArray(rr))
          for (let mr = 0; mr < rr.length; mr++) {
            const or = rr[mr];
            dr = xr.DDSTools.GetDDSInfo(or), Wr.width = dr.width, Wr.height = dr.height, Rr = (dr.isRGB || dr.isLuminance || dr.mipmapCount > 1) && Wr.generateMipMaps, Zr._unpackFlipY(dr.isCompressed), xr.DDSTools.UploadDDSLevels(Zr, Wr, or, dr, Rr, 6, -1, mr), dr.isFourCC || 1 !== dr.mipmapCount ? gr = dr.mipmapCount - 1 : Zr.generateMipMapsForCubemap(Wr)
          } else {
            const Vr = rr;
            dr = xr.DDSTools.GetDDSInfo(Vr), Wr.width = dr.width, Wr.height = dr.height, or && (dr.sphericalPolynomial = new mr.d), Rr = (dr.isRGB || dr.isLuminance || dr.mipmapCount > 1) && Wr.generateMipMaps, Zr._unpackFlipY(dr.isCompressed), xr.DDSTools.UploadDDSLevels(Zr, Wr, Vr, dr, Rr, 6), dr.isFourCC || 1 !== dr.mipmapCount ? gr = dr.mipmapCount - 1 : Zr.generateMipMapsForCubemap(Wr, !1)
          }
        Zr._setCubeMapTextureParams(Wr, Rr, gr), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), Vr && Vr({
          isDDS: !0,
          width: Wr.width,
          info: dr,
          data: rr,
          texture: Wr
        })
      }
      loadData(rr, Wr, or) {
        const mr = xr.DDSTools.GetDDSInfo(rr),
          Vr = (mr.isRGB || mr.isLuminance || mr.mipmapCount > 1) && Wr.generateMipMaps && Math.max(mr.width, mr.height) >> mr.mipmapCount - 1 === 1;
        or(mr.width, mr.height, Vr, mr.isFourCC, (() => {
          xr.DDSTools.UploadDDSLevels(Wr.pD(), Wr, rr, mr, Vr, 1)
        }))
      }
    }
  },
  53788: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr
    });
    var mr = or(41374),
      xr = or(41396),
      Vr = or(41368),
      Zr = or(41379),
      dr = or(41457);
    class Rr {
      constructor(rr, Wr, or, mr) {
        this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
      }
    }
    class gr {
      static _NearestPow2Floor(rr) {
        return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(rr) {
        if (!rr.isCube) return null;
        rr.U_()?.pD().flushFramebuffer();
        const Wr = rr.getSize().width,
          or = rr._sphericalPolynomialTargetSize,
          mr = or > 0 ? this._NearestPow2Floor(or) : 0,
          xr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
          Vr = mr > 0 && mr < Wr && xr,
          Zr = Vr ? Math.max(0, Math.round(Math.log2(Wr / mr))) : 0,
          dr = Vr ? Math.max(1, Math.floor(Wr / Math.pow(2, Zr))) : Wr,
          Rr = rr.readPixels(0, Zr, void 0, !1),
          gr = rr.readPixels(1, Zr, void 0, !1);
        let Xr, nr;
        rr.isRenderTarget ? (Xr = rr.readPixels(3, Zr, void 0, !1), nr = rr.readPixels(2, Zr, void 0, !1)) : (Xr = rr.readPixels(2, Zr, void 0, !1), nr = rr.readPixels(3, Zr, void 0, !1));
        const Sr = rr.readPixels(4, Zr, void 0, !1),
          Er = rr.readPixels(5, Zr, void 0, !1),
          Br = rr.gammaSpace,
          Nr = mr > 0 && mr < Wr && !Vr;
        return new Promise((rr => {
          Promise.all([gr, Rr, Xr, nr, Sr, Er]).then((or => {
            let [xr, Vr, Zr, Rr, gr, Xr] = or, nr = dr;
            if (Nr) {
              const rr = 4;
              xr = this._DownsampleFace(xr, Wr, mr, rr), Vr = this._DownsampleFace(Vr, Wr, mr, rr), Zr = this._DownsampleFace(Zr, Wr, mr, rr), Rr = this._DownsampleFace(Rr, Wr, mr, rr), gr = this._DownsampleFace(gr, Wr, mr, rr), Xr = this._DownsampleFace(Xr, Wr, mr, rr), nr = mr
            }
            const Sr = {
              size: nr,
              right: Vr,
              left: xr,
              up: Zr,
              down: Rr,
              front: gr,
              back: Xr,
              format: 5,
              type: xr instanceof Float32Array ? 1 : 0,
              gammaSpace: Br
            };
            rr(this.ConvertCubeMapToSphericalPolynomial(Sr))
          }))
        }))
      }
      static _AreaElement(rr, Wr) {
        return Math.atan2(rr * Wr, Math.sqrt(rr * rr + Wr * Wr + 1))
      }
      static _DownsampleFace(rr, Wr, or, mr) {
        const xr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
          Vr = or * or * mr,
          Zr = new Float32Array(Vr),
          dr = Wr / or,
          Rr = 1 / (dr * dr);
        for (let Xr = 0; Xr < or; Xr++) {
          const rr = Math.floor(Xr * dr),
            Vr = Math.floor((Xr + 1) * dr);
          for (let gr = 0; gr < or; gr++) {
            const nr = Math.floor(gr * dr),
              Sr = Math.floor((gr + 1) * dr),
              Er = (Xr * or + gr) * mr;
            for (let or = 0; or < mr; or++) {
              let dr = 0;
              for (let Zr = rr; Zr < Vr; Zr++)
                for (let rr = nr; rr < Sr; rr++) dr += xr[(Zr * Wr + rr) * mr + or];
              Zr[Er + or] = dr * Rr
            }
          }
        }
        if (rr instanceof Float32Array) return Zr;
        const gr = new(0, rr.constructor)(Vr);
        for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
        return gr
      }
      static ConvertCubeMapToSphericalPolynomial(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
        if (or > 0 && rr.size > or) {
          const Wr = 5 === rr.format ? 4 : 3,
            mr = ["right", "left", "up", "down", "front", "back"],
            xr = {};
          for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
          rr = {
            ...rr,
            ...xr,
            size: or
          }
        }
        const mr = new Vr.c;
        let Rr = 0;
        const gr = 2 / rr.size,
          Xr = gr,
          nr = .5 * gr,
          Sr = nr - 1;
        for (let Vr = 0; Vr < 6; Vr++) {
          const Wr = this._FileFaces[Vr],
            or = rr[Wr.name];
          let Er = Sr;
          const Br = 5 === rr.format ? 4 : 3;
          for (let Vr = 0; Vr < rr.size; Vr++) {
            let Nr = Sr;
            for (let Xr = 0; Xr < rr.size; Xr++) {
              const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
              Sr.normalize();
              const Ur = this._AreaElement(Nr - nr, Er - nr) - this._AreaElement(Nr - nr, Er + nr) - this._AreaElement(Nr + nr, Er - nr) + this._AreaElement(Nr + nr, Er + nr);
              let zr = or[Vr * rr.size * Br + Xr * Br + 0],
                Dr = or[Vr * rr.size * Br + Xr * Br + 1],
                pr = or[Vr * rr.size * Br + Xr * Br + 2];
              isNaN(zr) && (zr = 0), isNaN(Dr) && (Dr = 0), isNaN(pr) && (pr = 0), 0 === rr.type && (zr /= 255, Dr /= 255, pr /= 255), rr.gammaSpace && (zr = Math.pow((0, xr.d)(zr), Zr.k), Dr = Math.pow((0, xr.d)(Dr), Zr.k), pr = Math.pow((0, xr.d)(pr), Zr.k));
              const Kr = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const rr = Math.max(zr, Dr, pr);
                if (rr > Kr) {
                  const Wr = Kr / rr;
                  zr *= Wr, Dr *= Wr, pr *= Wr
                }
              } else zr = (0, xr.d)(zr, 0, Kr), Dr = (0, xr.d)(Dr, 0, Kr), pr = (0, xr.d)(pr, 0, Kr);
              const Lr = new dr.d(zr, Dr, pr);
              mr.addLight(Sr, Lr, Ur), Rr += Ur, Nr += gr
            }
            Er += Xr
          }
        }
        const Er = 6 * (4 * Math.PI) / 6 / Rr;
        return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
      }
    }
    gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, -1)), new Rr("front", new mr.j(0, 0, 1), new mr.j(1, 0, 0), new mr.j(0, -1, 0)), new Rr("back", new mr.j(0, 0, -1), new mr.j(-1, 0, 0), new mr.j(0, -1, 0))], gr.MAX_HDRI_VALUE = 4096, gr.PRESERVE_CLAMPED_COLORS = !1
  },
  53783: (rr, Wr, or) => {
    or.d(Wr, {
      DDSTools: () => Br
    });
    var mr = or(41396),
      xr = or(41230),
      Vr = or(53788),
      Zr = or(41488);
    const dr = 131072,
      Rr = 131072;

    function gr(rr) {
      return rr.charCodeAt(0) + (rr.charCodeAt(1) << 8) + (rr.charCodeAt(2) << 16) + (rr.charCodeAt(3) << 24)
    }
    const Xr = gr("DXT1"),
      nr = gr("DXT3"),
      Sr = gr("DXT5"),
      Er = gr("DX10");
    class Br {
      static GetDDSInfo(rr) {
        const Wr = new Int32Array(rr.buffer, rr.byteOffset, 31),
          or = new Int32Array(rr.buffer, rr.byteOffset, 35);
        let mr = 1;
        Wr[2] & dr && (mr = Math.max(1, Wr[7]));
        const xr = Wr[21],
          Vr = xr === Er ? or[32] : 0;
        let Zr = 0;
        switch (xr) {
          case 113:
            Zr = 2;
            break;
          case 116:
            Zr = 1;
            break;
          case Er:
            if (10 === Vr) {
              Zr = 2;
              break
            }
            if (2 === Vr) {
              Zr = 1;
              break
            }
        }
        return {
          width: Wr[4],
          height: Wr[3],
          mipmapCount: mr,
          isFourCC: 4 === (4 & Wr[20]),
          isRGB: 64 === (64 & Wr[20]),
          isLuminance: (Wr[20] & Rr) === Rr,
          isCube: 512 === (512 & Wr[28]),
          isCompressed: xr === Xr || xr === nr || xr === Sr,
          dxgiFormat: Vr,
          textureType: Zr
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
        const dr = new Float32Array(mr),
          Rr = new Uint16Array(xr, or);
        let gr = 0;
        for (let Xr = 0; Xr < Wr; Xr++)
          for (let Wr = 0; Wr < rr; Wr++) {
            const or = 4 * (Wr + Xr * rr);
            dr[gr] = (0, Zr.b)(Rr[or]), dr[gr + 1] = (0, Zr.b)(Rr[or + 1]), dr[gr + 2] = (0, Zr.b)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Vr : dr[gr + 3] = (0, Zr.b)(Rr[or + 3]), gr += 4
          }
        return dr
      }
      static _GetHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
        if (Br.StoreLODInAlphaChannel) {
          const dr = new Uint16Array(mr),
            Rr = new Uint16Array(xr, or);
          let gr = 0;
          for (let or = 0; or < Wr; or++)
            for (let Wr = 0; Wr < rr; Wr++) {
              const mr = 4 * (Wr + or * rr);
              dr[gr] = Rr[mr], dr[gr + 1] = Rr[mr + 1], dr[gr + 2] = Rr[mr + 2], dr[gr + 3] = (0, Zr.d)(Vr), gr += 4
            }
          return dr
        }
        return new Uint16Array(xr, or, mr)
      }
      static _GetFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
        if (Br.StoreLODInAlphaChannel) {
          const Zr = new Float32Array(mr),
            dr = new Float32Array(xr, or);
          let Rr = 0;
          for (let or = 0; or < Wr; or++)
            for (let Wr = 0; Wr < rr; Wr++) {
              const mr = 4 * (Wr + or * rr);
              Zr[Rr] = dr[mr], Zr[Rr + 1] = dr[mr + 1], Zr[Rr + 2] = dr[mr + 2], Zr[Rr + 3] = Vr, Rr += 4
            }
          return Zr
        }
        return new Float32Array(xr, or, mr)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
        const dr = new Uint16Array(mr),
          Rr = new Float32Array(xr, or);
        let gr = 0;
        for (let Xr = 0; Xr < Wr; Xr++)
          for (let Wr = 0; Wr < rr; Wr++) dr[gr] = (0, Zr.d)(Rr[gr]), dr[gr + 1] = (0, Zr.d)(Rr[gr + 1]), dr[gr + 2] = (0, Zr.d)(Rr[gr + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = (0, Zr.d)(Vr) : dr[gr + 3] = (0, Zr.d)(Rr[gr + 3]), gr += 4;
        return dr
      }
      static _GetFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, Zr) {
        const dr = new Uint8Array(xr),
          Rr = new Float32Array(Vr, or);
        let gr = 0;
        for (let Xr = 0; Xr < Wr; Xr++)
          for (let Wr = 0; Wr < rr; Wr++) {
            const or = 4 * (Wr + Xr * rr);
            dr[gr] = 255 * (0, mr.d)(Rr[or]), dr[gr + 1] = 255 * (0, mr.d)(Rr[or + 1]), dr[gr + 2] = 255 * (0, mr.d)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Zr : dr[gr + 3] = 255 * (0, mr.d)(Rr[or + 3]), gr += 4
          }
        return dr
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, dr) {
        const Rr = new Uint8Array(xr),
          gr = new Uint16Array(Vr, or);
        let Xr = 0;
        for (let nr = 0; nr < Wr; nr++)
          for (let Wr = 0; Wr < rr; Wr++) {
            const or = 4 * (Wr + nr * rr);
            Rr[Xr] = 255 * (0, mr.d)((0, Zr.b)(gr[or])), Rr[Xr + 1] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 1])), Rr[Xr + 2] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 2])), Br.StoreLODInAlphaChannel ? Rr[Xr + 3] = dr : Rr[Xr + 3] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 3])), Xr += 4
          }
        return Rr
      }
      static _GetRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        const gr = new Uint8Array(mr),
          Xr = new Uint8Array(xr, or);
        let nr = 0;
        for (let Sr = 0; Sr < Wr; Sr++)
          for (let Wr = 0; Wr < rr; Wr++) {
            const or = 4 * (Wr + Sr * rr);
            gr[nr] = Xr[or + Vr], gr[nr + 1] = Xr[or + Zr], gr[nr + 2] = Xr[or + dr], gr[nr + 3] = Xr[or + Rr], nr += 4
          }
        return gr
      }
      static _ExtractLongWordOrder(rr) {
        return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
      }
      static _GetRGBArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        const Rr = new Uint8Array(mr),
          gr = new Uint8Array(xr, or);
        let Xr = 0;
        for (let nr = 0; nr < Wr; nr++)
          for (let Wr = 0; Wr < rr; Wr++) {
            const or = 3 * (Wr + nr * rr);
            Rr[Xr] = gr[or + Vr], Rr[Xr + 1] = gr[or + Zr], Rr[Xr + 2] = gr[or + dr], Xr += 3
          }
        return Rr
      }
      static _GetLuminanceArrayBuffer(rr, Wr, or, mr, xr) {
        const Vr = new Uint8Array(mr),
          Zr = new Uint8Array(xr, or);
        let dr = 0;
        for (let Rr = 0; Rr < Wr; Rr++)
          for (let Wr = 0; Wr < rr; Wr++) {
            const or = Wr + Rr * rr;
            Vr[dr] = Zr[or], dr++
          }
        return Vr
      }
      static UploadDDSLevels(rr, Wr, or, mr, Zr, Rr) {
        let gr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Nr = arguments.length > 7 ? arguments[7] : void 0,
          Ur = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zr = null;
        mr.sphericalPolynomial && (zr = []);
        const Dr = !!rr.getCaps().s3tc;
        Wr.generateMipMaps = Zr;
        const pr = new Int32Array(or.buffer, or.byteOffset, 31);
        let Kr, Lr, lr, Qr, Fr, ar, Cr, Ar = 0,
          fr = 0,
          wr = 1;
        if (542327876 !== pr[0]) return void xr.c.Error("Invalid magic number in DDS header");
        if (!mr.isFourCC && !mr.isRGB && !mr.isLuminance) return void xr.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (mr.isCompressed && !Dr) return void xr.c.Error("Compressed textures are not supported on this platform.");
        let Or = pr[22];
        Qr = pr[1] + 4;
        let kr = !1;
        if (mr.isFourCC) switch (Kr = pr[21], Kr) {
          case Xr:
            wr = 8, fr = 33777;
            break;
          case nr:
            wr = 16, fr = 33778;
            break;
          case Sr:
            wr = 16, fr = 33779;
            break;
          case 113:
            kr = !0, Or = 64;
            break;
          case 116:
            kr = !0, Or = 128;
            break;
          case Er: {
            Qr += 20;
            let rr = !1;
            switch (mr.dxgiFormat) {
              case 10:
                kr = !0, Or = 64, rr = !0;
                break;
              case 2:
                kr = !0, Or = 128, rr = !0;
                break;
              case 88:
                mr.isRGB = !0, mr.isFourCC = !1, Or = 32, rr = !0
            }
            if (rr) break
          }
          default:
            return void xr.c.Error(["Unsupported FourCC code:", (hr = Kr, String.fromCharCode(255 & hr, hr >> 8 & 255, hr >> 16 & 255, hr >> 24 & 255))])
        }
        var hr;
        const cr = Br._ExtractLongWordOrder(pr[23]),
          br = Br._ExtractLongWordOrder(pr[24]),
          Gr = Br._ExtractLongWordOrder(pr[25]),
          tr = Br._ExtractLongWordOrder(pr[26]);
        kr && (fr = rr._getRGBABufferInternalSizedFormat(mr.textureType)), ar = 1, pr[2] & dr && !1 !== Zr && (ar = Math.max(1, pr[7]));
        const er = Nr || 0,
          Ir = rr.getCaps();
        for (let xr = er; xr < Rr; xr++) {
          for (Lr = pr[4], lr = pr[3], Cr = 0; Cr < ar; ++Cr) {
            if (-1 === gr || gr === Cr) {
              const Vr = -1 === gr ? Cr : 0;
              if (!mr.isCompressed && mr.isFourCC) {
                Wr.format = 5, Ar = Lr * lr * 4;
                let mr = null;
                if (rr._badOS || rr._badDesktopOS || !Ir.textureHalfFloat && !Ir.textureFloat) 128 === Or ? (mr = Br._GetFloatAsUIntRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr), zr && 0 == Vr && zr.push(Br._GetFloatRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr))) : 64 === Or && (mr = Br._GetHalfFloatAsUIntRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr), zr && 0 == Vr && zr.push(Br._GetHalfFloatAsFloatRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr))), Wr.type = 0;
                else {
                  const rr = Ir.textureFloat && (Ur && Ir.textureFloatLinearFiltering || !Ur),
                    xr = Ir.textureHalfFloat && (Ur && Ir.textureHalfFloatLinearFiltering || !Ur),
                    Zr = (128 === Or || 64 === Or && !xr) && rr ? 1 : (64 === Or || 128 === Or && !rr) && xr ? 2 : 0;
                  let dr, Rr = null;
                  if (128 === Or) switch (Zr) {
                    case 1:
                      dr = Br._GetFloatRGBAArrayBuffer, Rr = null;
                      break;
                    case 2:
                      dr = Br._GetFloatAsHalfFloatRGBAArrayBuffer, Rr = Br._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      dr = Br._GetFloatAsUIntRGBAArrayBuffer, Rr = Br._GetFloatRGBAArrayBuffer
                  } else switch (Zr) {
                    case 1:
                      dr = Br._GetHalfFloatAsFloatRGBAArrayBuffer, Rr = null;
                      break;
                    case 2:
                      dr = Br._GetHalfFloatRGBAArrayBuffer, Rr = Br._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      dr = Br._GetHalfFloatAsUIntRGBAArrayBuffer, Rr = Br._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Wr.type = Zr, mr = dr(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr), zr && 0 == Vr && zr.push(Rr ? Rr(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr) : mr)
                }
                mr && rr._uploadDataToTextureDirectly(Wr, mr, xr, Vr)
              } else if (mr.isRGB) Wr.type = 0, 24 === Or ? (Wr.format = 4, Ar = Lr * lr * 3, Fr = Br._GetRGBArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, cr, br, Gr), rr._uploadDataToTextureDirectly(Wr, Fr, xr, Vr)) : (Wr.format = 5, Ar = Lr * lr * 4, Fr = Br._GetRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, cr, br, Gr, tr), rr._uploadDataToTextureDirectly(Wr, Fr, xr, Vr));
              else if (mr.isLuminance) {
                const mr = rr._getUnpackAlignement(),
                  Zr = Lr;
                Ar = Math.floor((Lr + mr - 1) / mr) * mr * (lr - 1) + Zr, Fr = Br._GetLuminanceArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer), Wr.format = 1, Wr.type = 0, rr._uploadDataToTextureDirectly(Wr, Fr, xr, Vr)
              } else Ar = Math.max(4, Lr) / 4 * Math.max(4, lr) / 4 * wr, Fr = new Uint8Array(or.buffer, or.byteOffset + Qr, Ar), Wr.type = 0, rr._uploadCompressedDataToTextureDirectly(Wr, fr, Lr, lr, Fr, xr, Vr)
            }
            Qr += Or ? Lr * lr * (Or / 8) : Ar, Lr *= .5, lr *= .5, Lr = Math.max(1, Lr), lr = Math.max(1, lr)
          }
          if (void 0 !== Nr) break
        }
        zr && zr.length > 0 ? mr.sphericalPolynomial = Vr.b.ConvertCubeMapToSphericalPolynomial({
          size: pr[4],
          right: zr[0],
          left: zr[1],
          up: zr[2],
          down: zr[3],
          front: zr[4],
          back: zr[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : mr.sphericalPolynomial = void 0
      }
    }
    Br.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);