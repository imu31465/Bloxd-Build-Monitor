export const id = 377;
export const ids = [376, 377];
export const modules = {
  56306: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _DDSTextureLoader: () => OU
    });
    var nU = eU(43540),
      FU = eU(56291);
    class OU {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(UU, jU, eU, OU) {
        const pU = jU.ZH();
        let KU, TU = !1,
          wU = 1e3;
        if (Array.isArray(UU))
          for (let nU = 0; nU < UU.length; nU++) {
            const eU = UU[nU];
            KU = FU.DDSTools.GetDDSInfo(eU), jU.width = KU.width, jU.height = KU.height, TU = (KU.isRGB || KU.isLuminance || KU.mipmapCount > 1) && jU.generateMipMaps, pU._unpackFlipY(KU.isCompressed), FU.DDSTools.UploadDDSLevels(pU, jU, eU, KU, TU, 6, -1, nU), KU.isFourCC || 1 !== KU.mipmapCount ? wU = KU.mipmapCount - 1 : pU.generateMipMapsForCubemap(jU)
          } else {
            const OU = UU;
            KU = FU.DDSTools.GetDDSInfo(OU), jU.width = KU.width, jU.height = KU.height, eU && (KU.sphericalPolynomial = new nU.c), TU = (KU.isRGB || KU.isLuminance || KU.mipmapCount > 1) && jU.generateMipMaps, pU._unpackFlipY(KU.isCompressed), FU.DDSTools.UploadDDSLevels(pU, jU, OU, KU, TU, 6), KU.isFourCC || 1 !== KU.mipmapCount ? wU = KU.mipmapCount - 1 : pU.generateMipMapsForCubemap(jU, !1)
          }
        pU._setCubeMapTextureParams(jU, TU, wU), jU.isReady = !0, jU.onLoadedObservable.notifyObservers(jU), jU.onLoadedObservable.clear(), OU && OU({
          isDDS: !0,
          width: jU.width,
          info: KU,
          data: UU,
          texture: jU
        })
      }
      loadData(UU, jU, eU) {
        const nU = FU.DDSTools.GetDDSInfo(UU),
          OU = (nU.isRGB || nU.isLuminance || nU.mipmapCount > 1) && jU.generateMipMaps && Math.max(nU.width, nU.height) >> nU.mipmapCount - 1 === 1;
        eU(nU.width, nU.height, OU, nU.isFourCC, (() => {
          FU.DDSTools.UploadDDSLevels(jU.ZH(), jU, UU, nU, OU, 1)
        }))
      }
    }
  },
  56294: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    var nU = eU(43547),
      FU = eU(43562),
      OU = eU(43540),
      pU = eU(43551),
      KU = eU(43614);
    class TU {
      constructor(UU, jU, eU, nU) {
        this.name = UU, this.worldAxisForNormal = jU, this.worldAxisForFileX = eU, this.worldAxisForFileY = nU
      }
    }
    class wU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.j_()?.ZH().flushFramebuffer();
        const jU = UU.getSize().width,
          eU = UU._sphericalPolynomialTargetSize,
          nU = eU > 0 ? this._NearestPow2Floor(eU) : 0,
          FU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          OU = nU > 0 && nU < jU && FU,
          pU = OU ? Math.max(0, Math.round(Math.log2(jU / nU))) : 0,
          KU = OU ? Math.max(1, Math.floor(jU / Math.pow(2, pU))) : jU,
          TU = UU.readPixels(0, pU, void 0, !1),
          wU = UU.readPixels(1, pU, void 0, !1);
        let qU, uU;
        UU.isRenderTarget ? (qU = UU.readPixels(3, pU, void 0, !1), uU = UU.readPixels(2, pU, void 0, !1)) : (qU = UU.readPixels(2, pU, void 0, !1), uU = UU.readPixels(3, pU, void 0, !1));
        const AU = UU.readPixels(4, pU, void 0, !1),
          lU = UU.readPixels(5, pU, void 0, !1),
          JU = UU.gammaSpace,
          WU = nU > 0 && nU < jU && !OU;
        return new Promise((UU => {
          Promise.all([wU, TU, qU, uU, AU, lU]).then((eU => {
            let [FU, OU, pU, TU, wU, qU] = eU, uU = KU;
            if (WU) {
              const UU = 4;
              FU = this._DownsampleFace(FU, jU, nU, UU), OU = this._DownsampleFace(OU, jU, nU, UU), pU = this._DownsampleFace(pU, jU, nU, UU), TU = this._DownsampleFace(TU, jU, nU, UU), wU = this._DownsampleFace(wU, jU, nU, UU), qU = this._DownsampleFace(qU, jU, nU, UU), uU = nU
            }
            const AU = {
              size: uU,
              right: OU,
              left: FU,
              up: pU,
              down: TU,
              front: wU,
              back: qU,
              format: 5,
              type: FU instanceof Float32Array ? 1 : 0,
              gammaSpace: JU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(AU))
          }))
        }))
      }
      static _AreaElement(UU, jU) {
        return Math.atan2(UU * jU, Math.sqrt(UU * UU + jU * jU + 1))
      }
      static _DownsampleFace(UU, jU, eU, nU) {
        const FU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          OU = eU * eU * nU,
          pU = new Float32Array(OU),
          KU = jU / eU,
          TU = 1 / (KU * KU);
        for (let qU = 0; qU < eU; qU++) {
          const UU = Math.floor(qU * KU),
            OU = Math.floor((qU + 1) * KU);
          for (let wU = 0; wU < eU; wU++) {
            const uU = Math.floor(wU * KU),
              AU = Math.floor((wU + 1) * KU),
              lU = (qU * eU + wU) * nU;
            for (let eU = 0; eU < nU; eU++) {
              let KU = 0;
              for (let pU = UU; pU < OU; pU++)
                for (let UU = uU; UU < AU; UU++) KU += FU[(pU * jU + UU) * nU + eU];
              pU[lU + eU] = KU * TU
            }
          }
        }
        if (UU instanceof Float32Array) return pU;
        const wU = new(0, UU.constructor)(OU);
        for (let qU = 0; qU < OU; qU++) wU[qU] = pU[qU] + .5 | 0;
        return wU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = jU > 0 ? this._NearestPow2Floor(jU) : 0;
        if (eU > 0 && UU.size > eU) {
          const jU = 5 === UU.format ? 4 : 3,
            nU = ["right", "left", "up", "down", "front", "back"],
            FU = {};
          for (const OU of nU) FU[OU] = this._DownsampleFace(UU[OU], UU.size, eU, jU);
          UU = {
            ...UU,
            ...FU,
            size: eU
          }
        }
        const nU = new OU.b;
        let TU = 0;
        const wU = 2 / UU.size,
          qU = wU,
          uU = .5 * wU,
          AU = uU - 1;
        for (let OU = 0; OU < 6; OU++) {
          const jU = this._FileFaces[OU],
            eU = UU[jU.name];
          let lU = AU;
          const JU = 5 === UU.format ? 4 : 3;
          for (let OU = 0; OU < UU.size; OU++) {
            let WU = AU;
            for (let qU = 0; qU < UU.size; qU++) {
              const AU = jU.worldAxisForFileX.scale(WU).add(jU.worldAxisForFileY.scale(lU)).add(jU.worldAxisForNormal);
              AU.normalize();
              const aU = this._AreaElement(WU - uU, lU - uU) - this._AreaElement(WU - uU, lU + uU) - this._AreaElement(WU + uU, lU - uU) + this._AreaElement(WU + uU, lU + uU);
              let zU = eU[OU * UU.size * JU + qU * JU + 0],
                fU = eU[OU * UU.size * JU + qU * JU + 1],
                tU = eU[OU * UU.size * JU + qU * JU + 2];
              isNaN(zU) && (zU = 0), isNaN(fU) && (fU = 0), isNaN(tU) && (tU = 0), 0 === UU.type && (zU /= 255, fU /= 255, tU /= 255), UU.gammaSpace && (zU = Math.pow((0, FU.e)(zU), pU.i), fU = Math.pow((0, FU.e)(fU), pU.i), tU = Math.pow((0, FU.e)(tU), pU.i));
              const HU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(zU, fU, tU);
                if (UU > HU) {
                  const jU = HU / UU;
                  zU *= jU, fU *= jU, tU *= jU
                }
              } else zU = (0, FU.e)(zU, 0, HU), fU = (0, FU.e)(fU, 0, HU), tU = (0, FU.e)(tU, 0, HU);
              const DU = new KU.c(zU, fU, tU);
              nU.addLight(AU, DU, aU), TU += aU, WU += wU
            }
            lU += qU
          }
        }
        const lU = 6 * (4 * Math.PI) / 6 / TU;
        return nU.scaleInPlace(lU), nU.convertIncidentRadianceToIrradiance(), nU.convertIrradianceToLambertianRadiance(), OU.c.FromHarmonics(nU)
      }
    }
    wU._FileFaces = [new TU("right", new nU.s(1, 0, 0), new nU.s(0, 0, -1), new nU.s(0, -1, 0)), new TU("left", new nU.s(-1, 0, 0), new nU.s(0, 0, 1), new nU.s(0, -1, 0)), new TU("up", new nU.s(0, 1, 0), new nU.s(1, 0, 0), new nU.s(0, 0, 1)), new TU("down", new nU.s(0, -1, 0), new nU.s(1, 0, 0), new nU.s(0, 0, -1)), new TU("front", new nU.s(0, 0, 1), new nU.s(1, 0, 0), new nU.s(0, -1, 0)), new TU("back", new nU.s(0, 0, -1), new nU.s(-1, 0, 0), new nU.s(0, -1, 0))], wU.MAX_HDRI_VALUE = 4096, wU.PRESERVE_CLAMPED_COLORS = !1
  },
  56291: (UU, jU, eU) => {
    eU.d(jU, {
      DDSTools: () => JU
    });
    var nU = eU(43562),
      FU = eU(43397),
      OU = eU(56294),
      pU = eU(43644);
    const KU = 131072,
      TU = 131072;

    function wU(UU) {
      return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
    }
    const qU = wU("DXT1"),
      uU = wU("DXT3"),
      AU = wU("DXT5"),
      lU = wU("DX10");
    class JU {
      static GetDDSInfo(UU) {
        const jU = new Int32Array(UU.buffer, UU.byteOffset, 31),
          eU = new Int32Array(UU.buffer, UU.byteOffset, 35);
        let nU = 1;
        jU[2] & KU && (nU = Math.max(1, jU[7]));
        const FU = jU[21],
          OU = FU === lU ? eU[32] : 0;
        let pU = 0;
        switch (FU) {
          case 113:
            pU = 2;
            break;
          case 116:
            pU = 1;
            break;
          case lU:
            if (10 === OU) {
              pU = 2;
              break
            }
            if (2 === OU) {
              pU = 1;
              break
            }
        }
        return {
          width: jU[4],
          height: jU[3],
          mipmapCount: nU,
          isFourCC: 4 === (4 & jU[20]),
          isRGB: 64 === (64 & jU[20]),
          isLuminance: (jU[20] & TU) === TU,
          isCube: 512 === (512 & jU[28]),
          isCompressed: FU === qU || FU === uU || FU === AU,
          dxgiFormat: OU,
          textureType: pU
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(UU, jU, eU, nU, FU, OU) {
        const KU = new Float32Array(nU),
          TU = new Uint16Array(FU, eU);
        let wU = 0;
        for (let qU = 0; qU < jU; qU++)
          for (let jU = 0; jU < UU; jU++) {
            const eU = 4 * (jU + qU * UU);
            KU[wU] = (0, pU.b)(TU[eU]), KU[wU + 1] = (0, pU.b)(TU[eU + 1]), KU[wU + 2] = (0, pU.b)(TU[eU + 2]), JU.StoreLODInAlphaChannel ? KU[wU + 3] = OU : KU[wU + 3] = (0, pU.b)(TU[eU + 3]), wU += 4
          }
        return KU
      }
      static _GetHalfFloatRGBAArrayBuffer(UU, jU, eU, nU, FU, OU) {
        if (JU.StoreLODInAlphaChannel) {
          const KU = new Uint16Array(nU),
            TU = new Uint16Array(FU, eU);
          let wU = 0;
          for (let eU = 0; eU < jU; eU++)
            for (let jU = 0; jU < UU; jU++) {
              const nU = 4 * (jU + eU * UU);
              KU[wU] = TU[nU], KU[wU + 1] = TU[nU + 1], KU[wU + 2] = TU[nU + 2], KU[wU + 3] = (0, pU.f)(OU), wU += 4
            }
          return KU
        }
        return new Uint16Array(FU, eU, nU)
      }
      static _GetFloatRGBAArrayBuffer(UU, jU, eU, nU, FU, OU) {
        if (JU.StoreLODInAlphaChannel) {
          const pU = new Float32Array(nU),
            KU = new Float32Array(FU, eU);
          let TU = 0;
          for (let eU = 0; eU < jU; eU++)
            for (let jU = 0; jU < UU; jU++) {
              const nU = 4 * (jU + eU * UU);
              pU[TU] = KU[nU], pU[TU + 1] = KU[nU + 1], pU[TU + 2] = KU[nU + 2], pU[TU + 3] = OU, TU += 4
            }
          return pU
        }
        return new Float32Array(FU, eU, nU)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(UU, jU, eU, nU, FU, OU) {
        const KU = new Uint16Array(nU),
          TU = new Float32Array(FU, eU);
        let wU = 0;
        for (let qU = 0; qU < jU; qU++)
          for (let jU = 0; jU < UU; jU++) KU[wU] = (0, pU.f)(TU[wU]), KU[wU + 1] = (0, pU.f)(TU[wU + 1]), KU[wU + 2] = (0, pU.f)(TU[wU + 2]), JU.StoreLODInAlphaChannel ? KU[wU + 3] = (0, pU.f)(OU) : KU[wU + 3] = (0, pU.f)(TU[wU + 3]), wU += 4;
        return KU
      }
      static _GetFloatAsUIntRGBAArrayBuffer(UU, jU, eU, FU, OU, pU) {
        const KU = new Uint8Array(FU),
          TU = new Float32Array(OU, eU);
        let wU = 0;
        for (let qU = 0; qU < jU; qU++)
          for (let jU = 0; jU < UU; jU++) {
            const eU = 4 * (jU + qU * UU);
            KU[wU] = 255 * (0, nU.e)(TU[eU]), KU[wU + 1] = 255 * (0, nU.e)(TU[eU + 1]), KU[wU + 2] = 255 * (0, nU.e)(TU[eU + 2]), JU.StoreLODInAlphaChannel ? KU[wU + 3] = pU : KU[wU + 3] = 255 * (0, nU.e)(TU[eU + 3]), wU += 4
          }
        return KU
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(UU, jU, eU, FU, OU, KU) {
        const TU = new Uint8Array(FU),
          wU = new Uint16Array(OU, eU);
        let qU = 0;
        for (let uU = 0; uU < jU; uU++)
          for (let jU = 0; jU < UU; jU++) {
            const eU = 4 * (jU + uU * UU);
            TU[qU] = 255 * (0, nU.e)((0, pU.b)(wU[eU])), TU[qU + 1] = 255 * (0, nU.e)((0, pU.b)(wU[eU + 1])), TU[qU + 2] = 255 * (0, nU.e)((0, pU.b)(wU[eU + 2])), JU.StoreLODInAlphaChannel ? TU[qU + 3] = KU : TU[qU + 3] = 255 * (0, nU.e)((0, pU.b)(wU[eU + 3])), qU += 4
          }
        return TU
      }
      static _GetRGBAArrayBuffer(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        const wU = new Uint8Array(nU),
          qU = new Uint8Array(FU, eU);
        let uU = 0;
        for (let AU = 0; AU < jU; AU++)
          for (let jU = 0; jU < UU; jU++) {
            const eU = 4 * (jU + AU * UU);
            wU[uU] = qU[eU + OU], wU[uU + 1] = qU[eU + pU], wU[uU + 2] = qU[eU + KU], wU[uU + 3] = qU[eU + TU], uU += 4
          }
        return wU
      }
      static _ExtractLongWordOrder(UU) {
        return 0 === UU || 255 === UU || -16777216 === UU ? 0 : 1 + JU._ExtractLongWordOrder(UU >> 8)
      }
      static _GetRGBArrayBuffer(UU, jU, eU, nU, FU, OU, pU, KU) {
        const TU = new Uint8Array(nU),
          wU = new Uint8Array(FU, eU);
        let qU = 0;
        for (let uU = 0; uU < jU; uU++)
          for (let jU = 0; jU < UU; jU++) {
            const eU = 3 * (jU + uU * UU);
            TU[qU] = wU[eU + OU], TU[qU + 1] = wU[eU + pU], TU[qU + 2] = wU[eU + KU], qU += 3
          }
        return TU
      }
      static _GetLuminanceArrayBuffer(UU, jU, eU, nU, FU) {
        const OU = new Uint8Array(nU),
          pU = new Uint8Array(FU, eU);
        let KU = 0;
        for (let TU = 0; TU < jU; TU++)
          for (let jU = 0; jU < UU; jU++) {
            const eU = jU + TU * UU;
            OU[KU] = pU[eU], KU++
          }
        return OU
      }
      static UploadDDSLevels(UU, jU, eU, nU, pU, TU) {
        let wU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          WU = arguments.length > 7 ? arguments[7] : void 0,
          aU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zU = null;
        nU.sphericalPolynomial && (zU = []);
        const fU = !!UU.getCaps().s3tc;
        jU.generateMipMaps = pU;
        const tU = new Int32Array(eU.buffer, eU.byteOffset, 31);
        let HU, DU, RU, LU, SU, cU, NU, XU = 0,
          oU = 0,
          EU = 1;
        if (542327876 !== tU[0]) return void FU.d.Error("Invalid magic number in DDS header");
        if (!nU.isFourCC && !nU.isRGB && !nU.isLuminance) return void FU.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (nU.isCompressed && !fU) return void FU.d.Error("Compressed textures are not supported on this platform.");
        let BU = tU[22];
        LU = tU[1] + 4;
        let ZU = !1;
        if (nU.isFourCC) switch (HU = tU[21], HU) {
          case qU:
            EU = 8, oU = 33777;
            break;
          case uU:
            EU = 16, oU = 33778;
            break;
          case AU:
            EU = 16, oU = 33779;
            break;
          case 113:
            ZU = !0, BU = 64;
            break;
          case 116:
            ZU = !0, BU = 128;
            break;
          case lU: {
            LU += 20;
            let UU = !1;
            switch (nU.dxgiFormat) {
              case 10:
                ZU = !0, BU = 64, UU = !0;
                break;
              case 2:
                ZU = !0, BU = 128, UU = !0;
                break;
              case 88:
                nU.isRGB = !0, nU.isFourCC = !1, BU = 32, UU = !0
            }
            if (UU) break
          }
          default:
            return void FU.d.Error(["Unsupported FourCC code:", (rU = HU, String.fromCharCode(255 & rU, rU >> 8 & 255, rU >> 16 & 255, rU >> 24 & 255))])
        }
        var rU;
        const YU = JU._ExtractLongWordOrder(tU[23]),
          IU = JU._ExtractLongWordOrder(tU[24]),
          GU = JU._ExtractLongWordOrder(tU[25]),
          hU = JU._ExtractLongWordOrder(tU[26]);
        ZU && (oU = UU._getRGBABufferInternalSizedFormat(nU.textureType)), cU = 1, tU[2] & KU && !1 !== pU && (cU = Math.max(1, tU[7]));
        const VU = WU || 0,
          yU = UU.getCaps();
        for (let FU = VU; FU < TU; FU++) {
          for (DU = tU[4], RU = tU[3], NU = 0; NU < cU; ++NU) {
            if (-1 === wU || wU === NU) {
              const OU = -1 === wU ? NU : 0;
              if (!nU.isCompressed && nU.isFourCC) {
                jU.format = 5, XU = DU * RU * 4;
                let nU = null;
                if (UU._badOS || UU._badDesktopOS || !yU.textureHalfFloat && !yU.textureFloat) 128 === BU ? (nU = JU._GetFloatAsUIntRGBAArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer, OU), zU && 0 == OU && zU.push(JU._GetFloatRGBAArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer, OU))) : 64 === BU && (nU = JU._GetHalfFloatAsUIntRGBAArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer, OU), zU && 0 == OU && zU.push(JU._GetHalfFloatAsFloatRGBAArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer, OU))), jU.type = 0;
                else {
                  const UU = yU.textureFloat && (aU && yU.textureFloatLinearFiltering || !aU),
                    FU = yU.textureHalfFloat && (aU && yU.textureHalfFloatLinearFiltering || !aU),
                    pU = (128 === BU || 64 === BU && !FU) && UU ? 1 : (64 === BU || 128 === BU && !UU) && FU ? 2 : 0;
                  let KU, TU = null;
                  if (128 === BU) switch (pU) {
                    case 1:
                      KU = JU._GetFloatRGBAArrayBuffer, TU = null;
                      break;
                    case 2:
                      KU = JU._GetFloatAsHalfFloatRGBAArrayBuffer, TU = JU._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KU = JU._GetFloatAsUIntRGBAArrayBuffer, TU = JU._GetFloatRGBAArrayBuffer
                  } else switch (pU) {
                    case 1:
                      KU = JU._GetHalfFloatAsFloatRGBAArrayBuffer, TU = null;
                      break;
                    case 2:
                      KU = JU._GetHalfFloatRGBAArrayBuffer, TU = JU._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KU = JU._GetHalfFloatAsUIntRGBAArrayBuffer, TU = JU._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  jU.type = pU, nU = KU(DU, RU, eU.byteOffset + LU, XU, eU.buffer, OU), zU && 0 == OU && zU.push(TU ? TU(DU, RU, eU.byteOffset + LU, XU, eU.buffer, OU) : nU)
                }
                nU && UU._uploadDataToTextureDirectly(jU, nU, FU, OU)
              } else if (nU.isRGB) jU.type = 0, 24 === BU ? (jU.format = 4, XU = DU * RU * 3, SU = JU._GetRGBArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer, YU, IU, GU), UU._uploadDataToTextureDirectly(jU, SU, FU, OU)) : (jU.format = 5, XU = DU * RU * 4, SU = JU._GetRGBAArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer, YU, IU, GU, hU), UU._uploadDataToTextureDirectly(jU, SU, FU, OU));
              else if (nU.isLuminance) {
                const nU = UU._getUnpackAlignement(),
                  pU = DU;
                XU = Math.floor((DU + nU - 1) / nU) * nU * (RU - 1) + pU, SU = JU._GetLuminanceArrayBuffer(DU, RU, eU.byteOffset + LU, XU, eU.buffer), jU.format = 1, jU.type = 0, UU._uploadDataToTextureDirectly(jU, SU, FU, OU)
              } else XU = Math.max(4, DU) / 4 * Math.max(4, RU) / 4 * EU, SU = new Uint8Array(eU.buffer, eU.byteOffset + LU, XU), jU.type = 0, UU._uploadCompressedDataToTextureDirectly(jU, oU, DU, RU, SU, FU, OU)
            }
            LU += BU ? DU * RU * (BU / 8) : XU, DU *= .5, RU *= .5, DU = Math.max(1, DU), RU = Math.max(1, RU)
          }
          if (void 0 !== WU) break
        }
        zU && zU.length > 0 ? nU.sphericalPolynomial = OU.c.ConvertCubeMapToSphericalPolynomial({
          size: tU[4],
          right: zU[0],
          left: zU[1],
          up: zU[2],
          down: zU[3],
          front: zU[4],
          back: zU[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : nU.sphericalPolynomial = void 0
      }
    }
    JU.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);