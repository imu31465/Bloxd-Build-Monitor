export const id = 641;
export const ids = [640, 641];
export const modules = {
  55047: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _DDSTextureLoader: () => Kr
    });
    var pr = tr(42762),
      sr = tr(55034);
    class Kr {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(rr, Lr, tr, Kr) {
        const Cr = Lr.zB();
        let br, kr = !1,
          Sr = 1e3;
        if (Array.isArray(rr))
          for (let pr = 0; pr < rr.length; pr++) {
            const tr = rr[pr];
            br = sr.DDSTools.GetDDSInfo(tr), Lr.width = br.width, Lr.height = br.height, kr = (br.isRGB || br.isLuminance || br.mipmapCount > 1) && Lr.generateMipMaps, Cr._unpackFlipY(br.isCompressed), sr.DDSTools.UploadDDSLevels(Cr, Lr, tr, br, kr, 6, -1, pr), br.isFourCC || 1 !== br.mipmapCount ? Sr = br.mipmapCount - 1 : Cr.generateMipMapsForCubemap(Lr)
          } else {
            const Kr = rr;
            br = sr.DDSTools.GetDDSInfo(Kr), Lr.width = br.width, Lr.height = br.height, tr && (br.sphericalPolynomial = new pr.i), kr = (br.isRGB || br.isLuminance || br.mipmapCount > 1) && Lr.generateMipMaps, Cr._unpackFlipY(br.isCompressed), sr.DDSTools.UploadDDSLevels(Cr, Lr, Kr, br, kr, 6), br.isFourCC || 1 !== br.mipmapCount ? Sr = br.mipmapCount - 1 : Cr.generateMipMapsForCubemap(Lr, !1)
          }
        Cr._setCubeMapTextureParams(Lr, kr, Sr), Lr.isReady = !0, Lr.onLoadedObservable.notifyObservers(Lr), Lr.onLoadedObservable.clear(), Kr && Kr({
          isDDS: !0,
          width: Lr.width,
          info: br,
          data: rr,
          texture: Lr
        })
      }
      loadData(rr, Lr, tr) {
        const pr = sr.DDSTools.GetDDSInfo(rr),
          Kr = (pr.isRGB || pr.isLuminance || pr.mipmapCount > 1) && Lr.generateMipMaps && Math.max(pr.width, pr.height) >> pr.mipmapCount - 1 === 1;
        tr(pr.width, pr.height, Kr, pr.isFourCC, (() => {
          sr.DDSTools.UploadDDSLevels(Lr.zB(), Lr, rr, pr, Kr, 1)
        }))
      }
    }
  },
  55037: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(42762),
      Cr = tr(39287),
      br = tr(39406);
    class kr {
      constructor(rr, Lr, tr, pr) {
        this.name = rr, this.worldAxisForNormal = Lr, this.worldAxisForFileX = tr, this.worldAxisForFileY = pr
      }
    }
    class Sr {
      static _NearestPow2Floor(rr) {
        return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(rr) {
        if (!rr.isCube) return null;
        rr.rM()?.zB().flushFramebuffer();
        const Lr = rr.getSize().width,
          tr = rr._sphericalPolynomialTargetSize,
          pr = tr > 0 ? this._NearestPow2Floor(tr) : 0,
          sr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
          Kr = pr > 0 && pr < Lr && sr,
          Cr = Kr ? Math.max(0, Math.round(Math.log2(Lr / pr))) : 0,
          br = Kr ? Math.max(1, Math.floor(Lr / Math.pow(2, Cr))) : Lr,
          kr = rr.readPixels(0, Cr, void 0, !1),
          Sr = rr.readPixels(1, Cr, void 0, !1);
        let Rr, Nr;
        rr.isRenderTarget ? (Rr = rr.readPixels(3, Cr, void 0, !1), Nr = rr.readPixels(2, Cr, void 0, !1)) : (Rr = rr.readPixels(2, Cr, void 0, !1), Nr = rr.readPixels(3, Cr, void 0, !1));
        const yr = rr.readPixels(4, Cr, void 0, !1),
          qr = rr.readPixels(5, Cr, void 0, !1),
          Br = rr.gammaSpace,
          ar = pr > 0 && pr < Lr && !Kr;
        return new Promise((rr => {
          Promise.all([Sr, kr, Rr, Nr, yr, qr]).then((tr => {
            let [sr, Kr, Cr, kr, Sr, Rr] = tr, Nr = br;
            if (ar) {
              const rr = 4;
              sr = this._DownsampleFace(sr, Lr, pr, rr), Kr = this._DownsampleFace(Kr, Lr, pr, rr), Cr = this._DownsampleFace(Cr, Lr, pr, rr), kr = this._DownsampleFace(kr, Lr, pr, rr), Sr = this._DownsampleFace(Sr, Lr, pr, rr), Rr = this._DownsampleFace(Rr, Lr, pr, rr), Nr = pr
            }
            const yr = {
              size: Nr,
              right: Kr,
              left: sr,
              up: Cr,
              down: kr,
              front: Sr,
              back: Rr,
              format: 5,
              type: sr instanceof Float32Array ? 1 : 0,
              gammaSpace: Br
            };
            rr(this.ConvertCubeMapToSphericalPolynomial(yr))
          }))
        }))
      }
      static _AreaElement(rr, Lr) {
        return Math.atan2(rr * Lr, Math.sqrt(rr * rr + Lr * Lr + 1))
      }
      static _DownsampleFace(rr, Lr, tr, pr) {
        const sr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
          Kr = tr * tr * pr,
          Cr = new Float32Array(Kr),
          br = Lr / tr,
          kr = 1 / (br * br);
        for (let Rr = 0; Rr < tr; Rr++) {
          const rr = Math.floor(Rr * br),
            Kr = Math.floor((Rr + 1) * br);
          for (let Sr = 0; Sr < tr; Sr++) {
            const Nr = Math.floor(Sr * br),
              yr = Math.floor((Sr + 1) * br),
              qr = (Rr * tr + Sr) * pr;
            for (let tr = 0; tr < pr; tr++) {
              let br = 0;
              for (let Cr = rr; Cr < Kr; Cr++)
                for (let rr = Nr; rr < yr; rr++) br += sr[(Cr * Lr + rr) * pr + tr];
              Cr[qr + tr] = br * kr
            }
          }
        }
        if (rr instanceof Float32Array) return Cr;
        const Sr = new(0, rr.constructor)(Kr);
        for (let Rr = 0; Rr < Kr; Rr++) Sr[Rr] = Cr[Rr] + .5 | 0;
        return Sr
      }
      static ConvertCubeMapToSphericalPolynomial(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = Lr > 0 ? this._NearestPow2Floor(Lr) : 0;
        if (tr > 0 && rr.size > tr) {
          const Lr = 5 === rr.format ? 4 : 3,
            pr = ["right", "left", "up", "down", "front", "back"],
            sr = {};
          for (const Kr of pr) sr[Kr] = this._DownsampleFace(rr[Kr], rr.size, tr, Lr);
          rr = {
            ...rr,
            ...sr,
            size: tr
          }
        }
        const pr = new Kr.e;
        let kr = 0;
        const Sr = 2 / rr.size,
          Rr = Sr,
          Nr = .5 * Sr,
          yr = Nr - 1;
        for (let Kr = 0; Kr < 6; Kr++) {
          const Lr = this._FileFaces[Kr],
            tr = rr[Lr.name];
          let qr = yr;
          const Br = 5 === rr.format ? 4 : 3;
          for (let Kr = 0; Kr < rr.size; Kr++) {
            let ar = yr;
            for (let Rr = 0; Rr < rr.size; Rr++) {
              const yr = Lr.worldAxisForFileX.scale(ar).add(Lr.worldAxisForFileY.scale(qr)).add(Lr.worldAxisForNormal);
              yr.normalize();
              const er = this._AreaElement(ar - Nr, qr - Nr) - this._AreaElement(ar - Nr, qr + Nr) - this._AreaElement(ar + Nr, qr - Nr) + this._AreaElement(ar + Nr, qr + Nr);
              let Zr = tr[Kr * rr.size * Br + Rr * Br + 0],
                vr = tr[Kr * rr.size * Br + Rr * Br + 1],
                wr = tr[Kr * rr.size * Br + Rr * Br + 2];
              isNaN(Zr) && (Zr = 0), isNaN(vr) && (vr = 0), isNaN(wr) && (wr = 0), 0 === rr.type && (Zr /= 255, vr /= 255, wr /= 255), rr.gammaSpace && (Zr = Math.pow((0, sr.Clamp)(Zr), Cr.f), vr = Math.pow((0, sr.Clamp)(vr), Cr.f), wr = Math.pow((0, sr.Clamp)(wr), Cr.f));
              const xr = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const rr = Math.max(Zr, vr, wr);
                if (rr > xr) {
                  const Lr = xr / rr;
                  Zr *= Lr, vr *= Lr, wr *= Lr
                }
              } else Zr = (0, sr.Clamp)(Zr, 0, xr), vr = (0, sr.Clamp)(vr, 0, xr), wr = (0, sr.Clamp)(wr, 0, xr);
              const jr = new br.d(Zr, vr, wr);
              pr.addLight(yr, jr, er), kr += er, ar += Sr
            }
            qr += Rr
          }
        }
        const qr = 6 * (4 * Math.PI) / 6 / kr;
        return pr.scaleInPlace(qr), pr.convertIncidentRadianceToIrradiance(), pr.convertIrradianceToLambertianRadiance(), Kr.i.FromHarmonics(pr)
      }
    }
    Sr._FileFaces = [new kr("right", new pr.r(1, 0, 0), new pr.r(0, 0, -1), new pr.r(0, -1, 0)), new kr("left", new pr.r(-1, 0, 0), new pr.r(0, 0, 1), new pr.r(0, -1, 0)), new kr("up", new pr.r(0, 1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, 1)), new kr("down", new pr.r(0, -1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, -1)), new kr("front", new pr.r(0, 0, 1), new pr.r(1, 0, 0), new pr.r(0, -1, 0)), new kr("back", new pr.r(0, 0, -1), new pr.r(-1, 0, 0), new pr.r(0, -1, 0))], Sr.MAX_HDRI_VALUE = 4096, Sr.PRESERVE_CLAMPED_COLORS = !1
  },
  55034: (rr, Lr, tr) => {
    tr.d(Lr, {
      DDSTools: () => Br
    });
    var pr = tr(39319),
      sr = tr(41029),
      Kr = tr(55037),
      Cr = tr(42839);
    const br = 131072,
      kr = 131072;

    function Sr(rr) {
      return rr.charCodeAt(0) + (rr.charCodeAt(1) << 8) + (rr.charCodeAt(2) << 16) + (rr.charCodeAt(3) << 24)
    }
    const Rr = Sr("DXT1"),
      Nr = Sr("DXT3"),
      yr = Sr("DXT5"),
      qr = Sr("DX10");
    class Br {
      static GetDDSInfo(rr) {
        const Lr = new Int32Array(rr.buffer, rr.byteOffset, 31),
          tr = new Int32Array(rr.buffer, rr.byteOffset, 35);
        let pr = 1;
        Lr[2] & br && (pr = Math.max(1, Lr[7]));
        const sr = Lr[21],
          Kr = sr === qr ? tr[32] : 0;
        let Cr = 0;
        switch (sr) {
          case 113:
            Cr = 2;
            break;
          case 116:
            Cr = 1;
            break;
          case qr:
            if (10 === Kr) {
              Cr = 2;
              break
            }
            if (2 === Kr) {
              Cr = 1;
              break
            }
        }
        return {
          width: Lr[4],
          height: Lr[3],
          mipmapCount: pr,
          isFourCC: 4 === (4 & Lr[20]),
          isRGB: 64 === (64 & Lr[20]),
          isLuminance: (Lr[20] & kr) === kr,
          isCube: 512 === (512 & Lr[28]),
          isCompressed: sr === Rr || sr === Nr || sr === yr,
          dxgiFormat: Kr,
          textureType: Cr
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Lr, tr, pr, sr, Kr) {
        const br = new Float32Array(pr),
          kr = new Uint16Array(sr, tr);
        let Sr = 0;
        for (let Rr = 0; Rr < Lr; Rr++)
          for (let Lr = 0; Lr < rr; Lr++) {
            const tr = 4 * (Lr + Rr * rr);
            br[Sr] = (0, Cr.c)(kr[tr]), br[Sr + 1] = (0, Cr.c)(kr[tr + 1]), br[Sr + 2] = (0, Cr.c)(kr[tr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = Kr : br[Sr + 3] = (0, Cr.c)(kr[tr + 3]), Sr += 4
          }
        return br
      }
      static _GetHalfFloatRGBAArrayBuffer(rr, Lr, tr, pr, sr, Kr) {
        if (Br.StoreLODInAlphaChannel) {
          const br = new Uint16Array(pr),
            kr = new Uint16Array(sr, tr);
          let Sr = 0;
          for (let tr = 0; tr < Lr; tr++)
            for (let Lr = 0; Lr < rr; Lr++) {
              const pr = 4 * (Lr + tr * rr);
              br[Sr] = kr[pr], br[Sr + 1] = kr[pr + 1], br[Sr + 2] = kr[pr + 2], br[Sr + 3] = (0, Cr.i)(Kr), Sr += 4
            }
          return br
        }
        return new Uint16Array(sr, tr, pr)
      }
      static _GetFloatRGBAArrayBuffer(rr, Lr, tr, pr, sr, Kr) {
        if (Br.StoreLODInAlphaChannel) {
          const Cr = new Float32Array(pr),
            br = new Float32Array(sr, tr);
          let kr = 0;
          for (let tr = 0; tr < Lr; tr++)
            for (let Lr = 0; Lr < rr; Lr++) {
              const pr = 4 * (Lr + tr * rr);
              Cr[kr] = br[pr], Cr[kr + 1] = br[pr + 1], Cr[kr + 2] = br[pr + 2], Cr[kr + 3] = Kr, kr += 4
            }
          return Cr
        }
        return new Float32Array(sr, tr, pr)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Lr, tr, pr, sr, Kr) {
        const br = new Uint16Array(pr),
          kr = new Float32Array(sr, tr);
        let Sr = 0;
        for (let Rr = 0; Rr < Lr; Rr++)
          for (let Lr = 0; Lr < rr; Lr++) br[Sr] = (0, Cr.i)(kr[Sr]), br[Sr + 1] = (0, Cr.i)(kr[Sr + 1]), br[Sr + 2] = (0, Cr.i)(kr[Sr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = (0, Cr.i)(Kr) : br[Sr + 3] = (0, Cr.i)(kr[Sr + 3]), Sr += 4;
        return br
      }
      static _GetFloatAsUIntRGBAArrayBuffer(rr, Lr, tr, sr, Kr, Cr) {
        const br = new Uint8Array(sr),
          kr = new Float32Array(Kr, tr);
        let Sr = 0;
        for (let Rr = 0; Rr < Lr; Rr++)
          for (let Lr = 0; Lr < rr; Lr++) {
            const tr = 4 * (Lr + Rr * rr);
            br[Sr] = 255 * (0, pr.Clamp)(kr[tr]), br[Sr + 1] = 255 * (0, pr.Clamp)(kr[tr + 1]), br[Sr + 2] = 255 * (0, pr.Clamp)(kr[tr + 2]), Br.StoreLODInAlphaChannel ? br[Sr + 3] = Cr : br[Sr + 3] = 255 * (0, pr.Clamp)(kr[tr + 3]), Sr += 4
          }
        return br
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Lr, tr, sr, Kr, br) {
        const kr = new Uint8Array(sr),
          Sr = new Uint16Array(Kr, tr);
        let Rr = 0;
        for (let Nr = 0; Nr < Lr; Nr++)
          for (let Lr = 0; Lr < rr; Lr++) {
            const tr = 4 * (Lr + Nr * rr);
            kr[Rr] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr])), kr[Rr + 1] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 1])), kr[Rr + 2] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 2])), Br.StoreLODInAlphaChannel ? kr[Rr + 3] = br : kr[Rr + 3] = 255 * (0, pr.Clamp)((0, Cr.c)(Sr[tr + 3])), Rr += 4
          }
        return kr
      }
      static _GetRGBAArrayBuffer(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = new Uint8Array(pr),
          Rr = new Uint8Array(sr, tr);
        let Nr = 0;
        for (let yr = 0; yr < Lr; yr++)
          for (let Lr = 0; Lr < rr; Lr++) {
            const tr = 4 * (Lr + yr * rr);
            Sr[Nr] = Rr[tr + Kr], Sr[Nr + 1] = Rr[tr + Cr], Sr[Nr + 2] = Rr[tr + br], Sr[Nr + 3] = Rr[tr + kr], Nr += 4
          }
        return Sr
      }
      static _ExtractLongWordOrder(rr) {
        return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
      }
      static _GetRGBArrayBuffer(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = new Uint8Array(pr),
          Sr = new Uint8Array(sr, tr);
        let Rr = 0;
        for (let Nr = 0; Nr < Lr; Nr++)
          for (let Lr = 0; Lr < rr; Lr++) {
            const tr = 3 * (Lr + Nr * rr);
            kr[Rr] = Sr[tr + Kr], kr[Rr + 1] = Sr[tr + Cr], kr[Rr + 2] = Sr[tr + br], Rr += 3
          }
        return kr
      }
      static _GetLuminanceArrayBuffer(rr, Lr, tr, pr, sr) {
        const Kr = new Uint8Array(pr),
          Cr = new Uint8Array(sr, tr);
        let br = 0;
        for (let kr = 0; kr < Lr; kr++)
          for (let Lr = 0; Lr < rr; Lr++) {
            const tr = Lr + kr * rr;
            Kr[br] = Cr[tr], br++
          }
        return Kr
      }
      static UploadDDSLevels(rr, Lr, tr, pr, Cr, kr) {
        let Sr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          ar = arguments.length > 7 ? arguments[7] : void 0,
          er = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Zr = null;
        pr.sphericalPolynomial && (Zr = []);
        const vr = !!rr.getCaps().s3tc;
        Lr.generateMipMaps = Cr;
        const wr = new Int32Array(tr.buffer, tr.byteOffset, 31);
        let xr, jr, gr, cr, lr, fr, ur, Hr = 0,
          Er = 0,
          Yr = 1;
        if (542327876 !== wr[0]) return void sr.b.Error("Invalid magic number in DDS header");
        if (!pr.isFourCC && !pr.isRGB && !pr.isLuminance) return void sr.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (pr.isCompressed && !vr) return void sr.b.Error("Compressed textures are not supported on this platform.");
        let Fr = wr[22];
        cr = wr[1] + 4;
        let ir = !1;
        if (pr.isFourCC) switch (xr = wr[21], xr) {
          case Rr:
            Yr = 8, Er = 33777;
            break;
          case Nr:
            Yr = 16, Er = 33778;
            break;
          case yr:
            Yr = 16, Er = 33779;
            break;
          case 113:
            ir = !0, Fr = 64;
            break;
          case 116:
            ir = !0, Fr = 128;
            break;
          case qr: {
            cr += 20;
            let rr = !1;
            switch (pr.dxgiFormat) {
              case 10:
                ir = !0, Fr = 64, rr = !0;
                break;
              case 2:
                ir = !0, Fr = 128, rr = !0;
                break;
              case 88:
                pr.isRGB = !0, pr.isFourCC = !1, Fr = 32, rr = !0
            }
            if (rr) break
          }
          default:
            return void sr.b.Error(["Unsupported FourCC code:", (nr = xr, String.fromCharCode(255 & nr, nr >> 8 & 255, nr >> 16 & 255, nr >> 24 & 255))])
        }
        var nr;
        const Dr = Br._ExtractLongWordOrder(wr[23]),
          Tr = Br._ExtractLongWordOrder(wr[24]),
          Jr = Br._ExtractLongWordOrder(wr[25]),
          Wr = Br._ExtractLongWordOrder(wr[26]);
        ir && (Er = rr._getRGBABufferInternalSizedFormat(pr.textureType)), fr = 1, wr[2] & br && !1 !== Cr && (fr = Math.max(1, wr[7]));
        const Pr = ar || 0,
          or = rr.getCaps();
        for (let sr = Pr; sr < kr; sr++) {
          for (jr = wr[4], gr = wr[3], ur = 0; ur < fr; ++ur) {
            if (-1 === Sr || Sr === ur) {
              const Kr = -1 === Sr ? ur : 0;
              if (!pr.isCompressed && pr.isFourCC) {
                Lr.format = 5, Hr = jr * gr * 4;
                let pr = null;
                if (rr._badOS || rr._badDesktopOS || !or.textureHalfFloat && !or.textureFloat) 128 === Fr ? (pr = Br._GetFloatAsUIntRGBAArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Kr), Zr && 0 == Kr && Zr.push(Br._GetFloatRGBAArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Kr))) : 64 === Fr && (pr = Br._GetHalfFloatAsUIntRGBAArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Kr), Zr && 0 == Kr && Zr.push(Br._GetHalfFloatAsFloatRGBAArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Kr))), Lr.type = 0;
                else {
                  const rr = or.textureFloat && (er && or.textureFloatLinearFiltering || !er),
                    sr = or.textureHalfFloat && (er && or.textureHalfFloatLinearFiltering || !er),
                    Cr = (128 === Fr || 64 === Fr && !sr) && rr ? 1 : (64 === Fr || 128 === Fr && !rr) && sr ? 2 : 0;
                  let br, kr = null;
                  if (128 === Fr) switch (Cr) {
                    case 1:
                      br = Br._GetFloatRGBAArrayBuffer, kr = null;
                      break;
                    case 2:
                      br = Br._GetFloatAsHalfFloatRGBAArrayBuffer, kr = Br._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      br = Br._GetFloatAsUIntRGBAArrayBuffer, kr = Br._GetFloatRGBAArrayBuffer
                  } else switch (Cr) {
                    case 1:
                      br = Br._GetHalfFloatAsFloatRGBAArrayBuffer, kr = null;
                      break;
                    case 2:
                      br = Br._GetHalfFloatRGBAArrayBuffer, kr = Br._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      br = Br._GetHalfFloatAsUIntRGBAArrayBuffer, kr = Br._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Lr.type = Cr, pr = br(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Kr), Zr && 0 == Kr && Zr.push(kr ? kr(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Kr) : pr)
                }
                pr && rr._uploadDataToTextureDirectly(Lr, pr, sr, Kr)
              } else if (pr.isRGB) Lr.type = 0, 24 === Fr ? (Lr.format = 4, Hr = jr * gr * 3, lr = Br._GetRGBArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Dr, Tr, Jr), rr._uploadDataToTextureDirectly(Lr, lr, sr, Kr)) : (Lr.format = 5, Hr = jr * gr * 4, lr = Br._GetRGBAArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer, Dr, Tr, Jr, Wr), rr._uploadDataToTextureDirectly(Lr, lr, sr, Kr));
              else if (pr.isLuminance) {
                const pr = rr._getUnpackAlignement(),
                  Cr = jr;
                Hr = Math.floor((jr + pr - 1) / pr) * pr * (gr - 1) + Cr, lr = Br._GetLuminanceArrayBuffer(jr, gr, tr.byteOffset + cr, Hr, tr.buffer), Lr.format = 1, Lr.type = 0, rr._uploadDataToTextureDirectly(Lr, lr, sr, Kr)
              } else Hr = Math.max(4, jr) / 4 * Math.max(4, gr) / 4 * Yr, lr = new Uint8Array(tr.buffer, tr.byteOffset + cr, Hr), Lr.type = 0, rr._uploadCompressedDataToTextureDirectly(Lr, Er, jr, gr, lr, sr, Kr)
            }
            cr += Fr ? jr * gr * (Fr / 8) : Hr, jr *= .5, gr *= .5, jr = Math.max(1, jr), gr = Math.max(1, gr)
          }
          if (void 0 !== ar) break
        }
        Zr && Zr.length > 0 ? pr.sphericalPolynomial = Kr.d.ConvertCubeMapToSphericalPolynomial({
          size: wr[4],
          right: Zr[0],
          left: Zr[1],
          up: Zr[2],
          down: Zr[3],
          front: Zr[4],
          back: Zr[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : pr.sphericalPolynomial = void 0
      }
    }
    Br.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);