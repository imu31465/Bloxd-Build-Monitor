export const id = 660;
export const ids = [659, 660];
export const modules = {
  56845: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _DDSTextureLoader: () => gU
    });
    var tU = FU(43759),
      aU = FU(56829);
    class gU {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(UU, uU, FU, gU) {
        const pU = uU.uL();
        let nU, NU = !1,
          dU = 1e3;
        if (Array.isArray(UU))
          for (let tU = 0; tU < UU.length; tU++) {
            const FU = UU[tU];
            nU = aU.DDSTools.GetDDSInfo(FU), uU.width = nU.width, uU.height = nU.height, NU = (nU.isRGB || nU.isLuminance || nU.mipmapCount > 1) && uU.generateMipMaps, pU._unpackFlipY(nU.isCompressed), aU.DDSTools.UploadDDSLevels(pU, uU, FU, nU, NU, 6, -1, tU), nU.isFourCC || 1 !== nU.mipmapCount ? dU = nU.mipmapCount - 1 : pU.generateMipMapsForCubemap(uU)
          } else {
            const gU = UU;
            nU = aU.DDSTools.GetDDSInfo(gU), uU.width = nU.width, uU.height = nU.height, FU && (nU.sphericalPolynomial = new tU.e), NU = (nU.isRGB || nU.isLuminance || nU.mipmapCount > 1) && uU.generateMipMaps, pU._unpackFlipY(nU.isCompressed), aU.DDSTools.UploadDDSLevels(pU, uU, gU, nU, NU, 6), nU.isFourCC || 1 !== nU.mipmapCount ? dU = nU.mipmapCount - 1 : pU.generateMipMapsForCubemap(uU, !1)
          }
        pU._setCubeMapTextureParams(uU, NU, dU), uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), gU && gU({
          isDDS: !0,
          width: uU.width,
          info: nU,
          data: UU,
          texture: uU
        })
      }
      loadData(UU, uU, FU) {
        const tU = aU.DDSTools.GetDDSInfo(UU),
          gU = (tU.isRGB || tU.isLuminance || tU.mipmapCount > 1) && uU.generateMipMaps && Math.max(tU.width, tU.height) >> tU.mipmapCount - 1 === 1;
        FU(tU.width, tU.height, gU, tU.isFourCC, (() => {
          aU.DDSTools.UploadDDSLevels(uU.uL(), uU, UU, tU, gU, 1)
        }))
      }
    }
  },
  56837: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(43759),
      pU = FU(40409),
      nU = FU(40516);
    class NU {
      constructor(UU, uU, FU, tU) {
        this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
      }
    }
    class dU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.vY()?.uL().flushFramebuffer();
        const uU = UU.getSize().width,
          FU = UU._sphericalPolynomialTargetSize,
          tU = FU > 0 ? this._NearestPow2Floor(FU) : 0,
          aU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          gU = tU > 0 && tU < uU && aU,
          pU = gU ? Math.max(0, Math.round(Math.log2(uU / tU))) : 0,
          nU = gU ? Math.max(1, Math.floor(uU / Math.pow(2, pU))) : uU,
          NU = UU.readPixels(0, pU, void 0, !1),
          dU = UU.readPixels(1, pU, void 0, !1);
        let AU, oU;
        UU.isRenderTarget ? (AU = UU.readPixels(3, pU, void 0, !1), oU = UU.readPixels(2, pU, void 0, !1)) : (AU = UU.readPixels(2, pU, void 0, !1), oU = UU.readPixels(3, pU, void 0, !1));
        const WU = UU.readPixels(4, pU, void 0, !1),
          KU = UU.readPixels(5, pU, void 0, !1),
          xU = UU.gammaSpace,
          LU = tU > 0 && tU < uU && !gU;
        return new Promise((UU => {
          Promise.all([dU, NU, AU, oU, WU, KU]).then((FU => {
            let [aU, gU, pU, NU, dU, AU] = FU, oU = nU;
            if (LU) {
              const UU = 4;
              aU = this._DownsampleFace(aU, uU, tU, UU), gU = this._DownsampleFace(gU, uU, tU, UU), pU = this._DownsampleFace(pU, uU, tU, UU), NU = this._DownsampleFace(NU, uU, tU, UU), dU = this._DownsampleFace(dU, uU, tU, UU), AU = this._DownsampleFace(AU, uU, tU, UU), oU = tU
            }
            const WU = {
              size: oU,
              right: gU,
              left: aU,
              up: pU,
              down: NU,
              front: dU,
              back: AU,
              format: 5,
              type: aU instanceof Float32Array ? 1 : 0,
              gammaSpace: xU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(WU))
          }))
        }))
      }
      static _AreaElement(UU, uU) {
        return Math.atan2(UU * uU, Math.sqrt(UU * UU + uU * uU + 1))
      }
      static _DownsampleFace(UU, uU, FU, tU) {
        const aU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          gU = FU * FU * tU,
          pU = new Float32Array(gU),
          nU = uU / FU,
          NU = 1 / (nU * nU);
        for (let AU = 0; AU < FU; AU++) {
          const UU = Math.floor(AU * nU),
            gU = Math.floor((AU + 1) * nU);
          for (let dU = 0; dU < FU; dU++) {
            const oU = Math.floor(dU * nU),
              WU = Math.floor((dU + 1) * nU),
              KU = (AU * FU + dU) * tU;
            for (let FU = 0; FU < tU; FU++) {
              let nU = 0;
              for (let pU = UU; pU < gU; pU++)
                for (let UU = oU; UU < WU; UU++) nU += aU[(pU * uU + UU) * tU + FU];
              pU[KU + FU] = nU * NU
            }
          }
        }
        if (UU instanceof Float32Array) return pU;
        const dU = new(0, UU.constructor)(gU);
        for (let AU = 0; AU < gU; AU++) dU[AU] = pU[AU] + .5 | 0;
        return dU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = uU > 0 ? this._NearestPow2Floor(uU) : 0;
        if (FU > 0 && UU.size > FU) {
          const uU = 5 === UU.format ? 4 : 3,
            tU = ["right", "left", "up", "down", "front", "back"],
            aU = {};
          for (const gU of tU) aU[gU] = this._DownsampleFace(UU[gU], UU.size, FU, uU);
          UU = {
            ...UU,
            ...aU,
            size: FU
          }
        }
        const tU = new gU.b;
        let NU = 0;
        const dU = 2 / UU.size,
          AU = dU,
          oU = .5 * dU,
          WU = oU - 1;
        for (let gU = 0; gU < 6; gU++) {
          const uU = this._FileFaces[gU],
            FU = UU[uU.name];
          let KU = WU;
          const xU = 5 === UU.format ? 4 : 3;
          for (let gU = 0; gU < UU.size; gU++) {
            let LU = WU;
            for (let AU = 0; AU < UU.size; AU++) {
              const WU = uU.worldAxisForFileX.scale(LU).add(uU.worldAxisForFileY.scale(KU)).add(uU.worldAxisForNormal);
              WU.normalize();
              const eU = this._AreaElement(LU - oU, KU - oU) - this._AreaElement(LU - oU, KU + oU) - this._AreaElement(LU + oU, KU - oU) + this._AreaElement(LU + oU, KU + oU);
              let bU = FU[gU * UU.size * xU + AU * xU + 0],
                qU = FU[gU * UU.size * xU + AU * xU + 1],
                CU = FU[gU * UU.size * xU + AU * xU + 2];
              isNaN(bU) && (bU = 0), isNaN(qU) && (qU = 0), isNaN(CU) && (CU = 0), 0 === UU.type && (bU /= 255, qU /= 255, CU /= 255), UU.gammaSpace && (bU = Math.pow((0, aU.Clamp)(bU), pU.k), qU = Math.pow((0, aU.Clamp)(qU), pU.k), CU = Math.pow((0, aU.Clamp)(CU), pU.k));
              const vU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(bU, qU, CU);
                if (UU > vU) {
                  const uU = vU / UU;
                  bU *= uU, qU *= uU, CU *= uU
                }
              } else bU = (0, aU.Clamp)(bU, 0, vU), qU = (0, aU.Clamp)(qU, 0, vU), CU = (0, aU.Clamp)(CU, 0, vU);
              const iU = new nU.c(bU, qU, CU);
              tU.addLight(WU, iU, eU), NU += eU, LU += dU
            }
            KU += AU
          }
        }
        const KU = 6 * (4 * Math.PI) / 6 / NU;
        return tU.scaleInPlace(KU), tU.convertIncidentRadianceToIrradiance(), tU.convertIrradianceToLambertianRadiance(), gU.e.FromHarmonics(tU)
      }
    }
    dU._FileFaces = [new NU("right", new tU.p(1, 0, 0), new tU.p(0, 0, -1), new tU.p(0, -1, 0)), new NU("left", new tU.p(-1, 0, 0), new tU.p(0, 0, 1), new tU.p(0, -1, 0)), new NU("up", new tU.p(0, 1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, 1)), new NU("down", new tU.p(0, -1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, -1)), new NU("front", new tU.p(0, 0, 1), new tU.p(1, 0, 0), new tU.p(0, -1, 0)), new NU("back", new tU.p(0, 0, -1), new tU.p(-1, 0, 0), new tU.p(0, -1, 0))], dU.MAX_HDRI_VALUE = 4096, dU.PRESERVE_CLAMPED_COLORS = !1
  },
  56829: (UU, uU, FU) => {
    FU.d(uU, {
      DDSTools: () => xU
    });
    var tU = FU(40429),
      aU = FU(42047),
      gU = FU(56837),
      pU = FU(43832);
    const nU = 131072,
      NU = 131072;

    function dU(UU) {
      return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
    }
    const AU = dU("DXT1"),
      oU = dU("DXT3"),
      WU = dU("DXT5"),
      KU = dU("DX10");
    class xU {
      static GetDDSInfo(UU) {
        const uU = new Int32Array(UU.buffer, UU.byteOffset, 31),
          FU = new Int32Array(UU.buffer, UU.byteOffset, 35);
        let tU = 1;
        uU[2] & nU && (tU = Math.max(1, uU[7]));
        const aU = uU[21],
          gU = aU === KU ? FU[32] : 0;
        let pU = 0;
        switch (aU) {
          case 113:
            pU = 2;
            break;
          case 116:
            pU = 1;
            break;
          case KU:
            if (10 === gU) {
              pU = 2;
              break
            }
            if (2 === gU) {
              pU = 1;
              break
            }
        }
        return {
          width: uU[4],
          height: uU[3],
          mipmapCount: tU,
          isFourCC: 4 === (4 & uU[20]),
          isRGB: 64 === (64 & uU[20]),
          isLuminance: (uU[20] & NU) === NU,
          isCube: 512 === (512 & uU[28]),
          isCompressed: aU === AU || aU === oU || aU === WU,
          dxgiFormat: gU,
          textureType: pU
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(UU, uU, FU, tU, aU, gU) {
        const nU = new Float32Array(tU),
          NU = new Uint16Array(aU, FU);
        let dU = 0;
        for (let AU = 0; AU < uU; AU++)
          for (let uU = 0; uU < UU; uU++) {
            const FU = 4 * (uU + AU * UU);
            nU[dU] = (0, pU.b)(NU[FU]), nU[dU + 1] = (0, pU.b)(NU[FU + 1]), nU[dU + 2] = (0, pU.b)(NU[FU + 2]), xU.StoreLODInAlphaChannel ? nU[dU + 3] = gU : nU[dU + 3] = (0, pU.b)(NU[FU + 3]), dU += 4
          }
        return nU
      }
      static _GetHalfFloatRGBAArrayBuffer(UU, uU, FU, tU, aU, gU) {
        if (xU.StoreLODInAlphaChannel) {
          const nU = new Uint16Array(tU),
            NU = new Uint16Array(aU, FU);
          let dU = 0;
          for (let FU = 0; FU < uU; FU++)
            for (let uU = 0; uU < UU; uU++) {
              const tU = 4 * (uU + FU * UU);
              nU[dU] = NU[tU], nU[dU + 1] = NU[tU + 1], nU[dU + 2] = NU[tU + 2], nU[dU + 3] = (0, pU.j)(gU), dU += 4
            }
          return nU
        }
        return new Uint16Array(aU, FU, tU)
      }
      static _GetFloatRGBAArrayBuffer(UU, uU, FU, tU, aU, gU) {
        if (xU.StoreLODInAlphaChannel) {
          const pU = new Float32Array(tU),
            nU = new Float32Array(aU, FU);
          let NU = 0;
          for (let FU = 0; FU < uU; FU++)
            for (let uU = 0; uU < UU; uU++) {
              const tU = 4 * (uU + FU * UU);
              pU[NU] = nU[tU], pU[NU + 1] = nU[tU + 1], pU[NU + 2] = nU[tU + 2], pU[NU + 3] = gU, NU += 4
            }
          return pU
        }
        return new Float32Array(aU, FU, tU)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(UU, uU, FU, tU, aU, gU) {
        const nU = new Uint16Array(tU),
          NU = new Float32Array(aU, FU);
        let dU = 0;
        for (let AU = 0; AU < uU; AU++)
          for (let uU = 0; uU < UU; uU++) nU[dU] = (0, pU.j)(NU[dU]), nU[dU + 1] = (0, pU.j)(NU[dU + 1]), nU[dU + 2] = (0, pU.j)(NU[dU + 2]), xU.StoreLODInAlphaChannel ? nU[dU + 3] = (0, pU.j)(gU) : nU[dU + 3] = (0, pU.j)(NU[dU + 3]), dU += 4;
        return nU
      }
      static _GetFloatAsUIntRGBAArrayBuffer(UU, uU, FU, aU, gU, pU) {
        const nU = new Uint8Array(aU),
          NU = new Float32Array(gU, FU);
        let dU = 0;
        for (let AU = 0; AU < uU; AU++)
          for (let uU = 0; uU < UU; uU++) {
            const FU = 4 * (uU + AU * UU);
            nU[dU] = 255 * (0, tU.Clamp)(NU[FU]), nU[dU + 1] = 255 * (0, tU.Clamp)(NU[FU + 1]), nU[dU + 2] = 255 * (0, tU.Clamp)(NU[FU + 2]), xU.StoreLODInAlphaChannel ? nU[dU + 3] = pU : nU[dU + 3] = 255 * (0, tU.Clamp)(NU[FU + 3]), dU += 4
          }
        return nU
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(UU, uU, FU, aU, gU, nU) {
        const NU = new Uint8Array(aU),
          dU = new Uint16Array(gU, FU);
        let AU = 0;
        for (let oU = 0; oU < uU; oU++)
          for (let uU = 0; uU < UU; uU++) {
            const FU = 4 * (uU + oU * UU);
            NU[AU] = 255 * (0, tU.Clamp)((0, pU.b)(dU[FU])), NU[AU + 1] = 255 * (0, tU.Clamp)((0, pU.b)(dU[FU + 1])), NU[AU + 2] = 255 * (0, tU.Clamp)((0, pU.b)(dU[FU + 2])), xU.StoreLODInAlphaChannel ? NU[AU + 3] = nU : NU[AU + 3] = 255 * (0, tU.Clamp)((0, pU.b)(dU[FU + 3])), AU += 4
          }
        return NU
      }
      static _GetRGBAArrayBuffer(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        const dU = new Uint8Array(tU),
          AU = new Uint8Array(aU, FU);
        let oU = 0;
        for (let WU = 0; WU < uU; WU++)
          for (let uU = 0; uU < UU; uU++) {
            const FU = 4 * (uU + WU * UU);
            dU[oU] = AU[FU + gU], dU[oU + 1] = AU[FU + pU], dU[oU + 2] = AU[FU + nU], dU[oU + 3] = AU[FU + NU], oU += 4
          }
        return dU
      }
      static _ExtractLongWordOrder(UU) {
        return 0 === UU || 255 === UU || -16777216 === UU ? 0 : 1 + xU._ExtractLongWordOrder(UU >> 8)
      }
      static _GetRGBArrayBuffer(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = new Uint8Array(tU),
          dU = new Uint8Array(aU, FU);
        let AU = 0;
        for (let oU = 0; oU < uU; oU++)
          for (let uU = 0; uU < UU; uU++) {
            const FU = 3 * (uU + oU * UU);
            NU[AU] = dU[FU + gU], NU[AU + 1] = dU[FU + pU], NU[AU + 2] = dU[FU + nU], AU += 3
          }
        return NU
      }
      static _GetLuminanceArrayBuffer(UU, uU, FU, tU, aU) {
        const gU = new Uint8Array(tU),
          pU = new Uint8Array(aU, FU);
        let nU = 0;
        for (let NU = 0; NU < uU; NU++)
          for (let uU = 0; uU < UU; uU++) {
            const FU = uU + NU * UU;
            gU[nU] = pU[FU], nU++
          }
        return gU
      }
      static UploadDDSLevels(UU, uU, FU, tU, pU, NU) {
        let dU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          LU = arguments.length > 7 ? arguments[7] : void 0,
          eU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          bU = null;
        tU.sphericalPolynomial && (bU = []);
        const qU = !!UU.getCaps().s3tc;
        uU.generateMipMaps = pU;
        const CU = new Int32Array(FU.buffer, FU.byteOffset, 31);
        let vU, iU, sU, GU, PU, hU, EU, yU = 0,
          cU = 0,
          zU = 1;
        if (542327876 !== CU[0]) return void aU.c.Error("Invalid magic number in DDS header");
        if (!tU.isFourCC && !tU.isRGB && !tU.isLuminance) return void aU.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (tU.isCompressed && !qU) return void aU.c.Error("Compressed textures are not supported on this platform.");
        let JU = CU[22];
        GU = CU[1] + 4;
        let SU = !1;
        if (tU.isFourCC) switch (vU = CU[21], vU) {
          case AU:
            zU = 8, cU = 33777;
            break;
          case oU:
            zU = 16, cU = 33778;
            break;
          case WU:
            zU = 16, cU = 33779;
            break;
          case 113:
            SU = !0, JU = 64;
            break;
          case 116:
            SU = !0, JU = 128;
            break;
          case KU: {
            GU += 20;
            let UU = !1;
            switch (tU.dxgiFormat) {
              case 10:
                SU = !0, JU = 64, UU = !0;
                break;
              case 2:
                SU = !0, JU = 128, UU = !0;
                break;
              case 88:
                tU.isRGB = !0, tU.isFourCC = !1, JU = 32, UU = !0
            }
            if (UU) break
          }
          default:
            return void aU.c.Error(["Unsupported FourCC code:", (ZU = vU, String.fromCharCode(255 & ZU, ZU >> 8 & 255, ZU >> 16 & 255, ZU >> 24 & 255))])
        }
        var ZU;
        const jU = xU._ExtractLongWordOrder(CU[23]),
          QU = xU._ExtractLongWordOrder(CU[24]),
          rU = xU._ExtractLongWordOrder(CU[25]),
          IU = xU._ExtractLongWordOrder(CU[26]);
        SU && (cU = UU._getRGBABufferInternalSizedFormat(tU.textureType)), hU = 1, CU[2] & nU && !1 !== pU && (hU = Math.max(1, CU[7]));
        const kU = LU || 0,
          BU = UU.getCaps();
        for (let aU = kU; aU < NU; aU++) {
          for (iU = CU[4], sU = CU[3], EU = 0; EU < hU; ++EU) {
            if (-1 === dU || dU === EU) {
              const gU = -1 === dU ? EU : 0;
              if (!tU.isCompressed && tU.isFourCC) {
                uU.format = 5, yU = iU * sU * 4;
                let tU = null;
                if (UU._badOS || UU._badDesktopOS || !BU.textureHalfFloat && !BU.textureFloat) 128 === JU ? (tU = xU._GetFloatAsUIntRGBAArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer, gU), bU && 0 == gU && bU.push(xU._GetFloatRGBAArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer, gU))) : 64 === JU && (tU = xU._GetHalfFloatAsUIntRGBAArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer, gU), bU && 0 == gU && bU.push(xU._GetHalfFloatAsFloatRGBAArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer, gU))), uU.type = 0;
                else {
                  const UU = BU.textureFloat && (eU && BU.textureFloatLinearFiltering || !eU),
                    aU = BU.textureHalfFloat && (eU && BU.textureHalfFloatLinearFiltering || !eU),
                    pU = (128 === JU || 64 === JU && !aU) && UU ? 1 : (64 === JU || 128 === JU && !UU) && aU ? 2 : 0;
                  let nU, NU = null;
                  if (128 === JU) switch (pU) {
                    case 1:
                      nU = xU._GetFloatRGBAArrayBuffer, NU = null;
                      break;
                    case 2:
                      nU = xU._GetFloatAsHalfFloatRGBAArrayBuffer, NU = xU._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      nU = xU._GetFloatAsUIntRGBAArrayBuffer, NU = xU._GetFloatRGBAArrayBuffer
                  } else switch (pU) {
                    case 1:
                      nU = xU._GetHalfFloatAsFloatRGBAArrayBuffer, NU = null;
                      break;
                    case 2:
                      nU = xU._GetHalfFloatRGBAArrayBuffer, NU = xU._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      nU = xU._GetHalfFloatAsUIntRGBAArrayBuffer, NU = xU._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  uU.type = pU, tU = nU(iU, sU, FU.byteOffset + GU, yU, FU.buffer, gU), bU && 0 == gU && bU.push(NU ? NU(iU, sU, FU.byteOffset + GU, yU, FU.buffer, gU) : tU)
                }
                tU && UU._uploadDataToTextureDirectly(uU, tU, aU, gU)
              } else if (tU.isRGB) uU.type = 0, 24 === JU ? (uU.format = 4, yU = iU * sU * 3, PU = xU._GetRGBArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer, jU, QU, rU), UU._uploadDataToTextureDirectly(uU, PU, aU, gU)) : (uU.format = 5, yU = iU * sU * 4, PU = xU._GetRGBAArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer, jU, QU, rU, IU), UU._uploadDataToTextureDirectly(uU, PU, aU, gU));
              else if (tU.isLuminance) {
                const tU = UU._getUnpackAlignement(),
                  pU = iU;
                yU = Math.floor((iU + tU - 1) / tU) * tU * (sU - 1) + pU, PU = xU._GetLuminanceArrayBuffer(iU, sU, FU.byteOffset + GU, yU, FU.buffer), uU.format = 1, uU.type = 0, UU._uploadDataToTextureDirectly(uU, PU, aU, gU)
              } else yU = Math.max(4, iU) / 4 * Math.max(4, sU) / 4 * zU, PU = new Uint8Array(FU.buffer, FU.byteOffset + GU, yU), uU.type = 0, UU._uploadCompressedDataToTextureDirectly(uU, cU, iU, sU, PU, aU, gU)
            }
            GU += JU ? iU * sU * (JU / 8) : yU, iU *= .5, sU *= .5, iU = Math.max(1, iU), sU = Math.max(1, sU)
          }
          if (void 0 !== LU) break
        }
        bU && bU.length > 0 ? tU.sphericalPolynomial = gU.e.ConvertCubeMapToSphericalPolynomial({
          size: CU[4],
          right: bU[0],
          left: bU[1],
          up: bU[2],
          down: bU[3],
          front: bU[4],
          back: bU[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : tU.sphericalPolynomial = void 0
      }
    }
    xU.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);