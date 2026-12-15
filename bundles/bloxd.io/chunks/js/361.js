export const id = 361;
export const ids = [360, 361];
export const modules = {
  55003: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _DDSTextureLoader: () => zO
    });
    var kO = EO(42208),
      LO = EO(54981);
    class zO {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(OO, yO, EO, zO) {
        const nO = yO.IU();
        let dO, BO = !1,
          HO = 1e3;
        if (Array.isArray(OO))
          for (let kO = 0; kO < OO.length; kO++) {
            const EO = OO[kO];
            dO = LO.DDSTools.GetDDSInfo(EO), yO.width = dO.width, yO.height = dO.height, BO = (dO.isRGB || dO.isLuminance || dO.mipmapCount > 1) && yO.generateMipMaps, nO._unpackFlipY(dO.isCompressed), LO.DDSTools.UploadDDSLevels(nO, yO, EO, dO, BO, 6, -1, kO), dO.isFourCC || 1 !== dO.mipmapCount ? HO = dO.mipmapCount - 1 : nO.generateMipMapsForCubemap(yO)
          } else {
            const zO = OO;
            dO = LO.DDSTools.GetDDSInfo(zO), yO.width = dO.width, yO.height = dO.height, EO && (dO.sphericalPolynomial = new kO.c), BO = (dO.isRGB || dO.isLuminance || dO.mipmapCount > 1) && yO.generateMipMaps, nO._unpackFlipY(dO.isCompressed), LO.DDSTools.UploadDDSLevels(nO, yO, zO, dO, BO, 6), dO.isFourCC || 1 !== dO.mipmapCount ? HO = dO.mipmapCount - 1 : nO.generateMipMapsForCubemap(yO, !1)
          }
        nO._setCubeMapTextureParams(yO, BO, HO), yO.isReady = !0, yO.onLoadedObservable.notifyObservers(yO), yO.onLoadedObservable.clear(), zO && zO({
          isDDS: !0,
          width: yO.width,
          info: dO,
          data: OO,
          texture: yO
        })
      }
      loadData(OO, yO, EO) {
        const kO = LO.DDSTools.GetDDSInfo(OO),
          zO = (kO.isRGB || kO.isLuminance || kO.mipmapCount > 1) && yO.generateMipMaps && Math.max(kO.width, kO.height) >> kO.mipmapCount - 1 === 1;
        EO(kO.width, kO.height, zO, kO.isFourCC, (() => {
          LO.DDSTools.UploadDDSLevels(yO.IU(), yO, OO, kO, zO, 1)
        }))
      }
    }
  },
  54987: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(42213),
      LO = EO(42229),
      zO = EO(42208),
      nO = EO(42222),
      dO = EO(42297);
    class BO {
      constructor(OO, yO, EO, kO) {
        this.name = OO, this.worldAxisForNormal = yO, this.worldAxisForFileX = EO, this.worldAxisForFileY = kO
      }
    }
    class HO {
      static _NearestPow2Floor(OO) {
        return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(OO) {
        if (!OO.isCube) return null;
        OO.p_()?.IU().flushFramebuffer();
        const yO = OO.getSize().width,
          EO = OO._sphericalPolynomialTargetSize,
          kO = EO > 0 ? this._NearestPow2Floor(EO) : 0,
          LO = !OO.noMipmap && !0 === OO._texture?.generateMipMaps,
          zO = kO > 0 && kO < yO && LO,
          nO = zO ? Math.max(0, Math.round(Math.log2(yO / kO))) : 0,
          dO = zO ? Math.max(1, Math.floor(yO / Math.pow(2, nO))) : yO,
          BO = OO.readPixels(0, nO, void 0, !1),
          HO = OO.readPixels(1, nO, void 0, !1);
        let QO, hO;
        OO.isRenderTarget ? (QO = OO.readPixels(3, nO, void 0, !1), hO = OO.readPixels(2, nO, void 0, !1)) : (QO = OO.readPixels(2, nO, void 0, !1), hO = OO.readPixels(3, nO, void 0, !1));
        const VO = OO.readPixels(4, nO, void 0, !1),
          tO = OO.readPixels(5, nO, void 0, !1),
          gO = OO.gammaSpace,
          wO = kO > 0 && kO < yO && !zO;
        return new Promise((OO => {
          Promise.all([HO, BO, QO, hO, VO, tO]).then((EO => {
            let [LO, zO, nO, BO, HO, QO] = EO, hO = dO;
            if (wO) {
              const OO = 4;
              LO = this._DownsampleFace(LO, yO, kO, OO), zO = this._DownsampleFace(zO, yO, kO, OO), nO = this._DownsampleFace(nO, yO, kO, OO), BO = this._DownsampleFace(BO, yO, kO, OO), HO = this._DownsampleFace(HO, yO, kO, OO), QO = this._DownsampleFace(QO, yO, kO, OO), hO = kO
            }
            const VO = {
              size: hO,
              right: zO,
              left: LO,
              up: nO,
              down: BO,
              front: HO,
              back: QO,
              format: 5,
              type: LO instanceof Float32Array ? 1 : 0,
              gammaSpace: gO
            };
            OO(this.ConvertCubeMapToSphericalPolynomial(VO))
          }))
        }))
      }
      static _AreaElement(OO, yO) {
        return Math.atan2(OO * yO, Math.sqrt(OO * OO + yO * yO + 1))
      }
      static _DownsampleFace(OO, yO, EO, kO) {
        const LO = OO instanceof Float32Array ? OO : Float32Array.from(OO),
          zO = EO * EO * kO,
          nO = new Float32Array(zO),
          dO = yO / EO,
          BO = 1 / (dO * dO);
        for (let QO = 0; QO < EO; QO++) {
          const OO = Math.floor(QO * dO),
            zO = Math.floor((QO + 1) * dO);
          for (let HO = 0; HO < EO; HO++) {
            const hO = Math.floor(HO * dO),
              VO = Math.floor((HO + 1) * dO),
              tO = (QO * EO + HO) * kO;
            for (let EO = 0; EO < kO; EO++) {
              let dO = 0;
              for (let nO = OO; nO < zO; nO++)
                for (let OO = hO; OO < VO; OO++) dO += LO[(nO * yO + OO) * kO + EO];
              nO[tO + EO] = dO * BO
            }
          }
        }
        if (OO instanceof Float32Array) return nO;
        const HO = new(0, OO.constructor)(zO);
        for (let QO = 0; QO < zO; QO++) HO[QO] = nO[QO] + .5 | 0;
        return HO
      }
      static ConvertCubeMapToSphericalPolynomial(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = yO > 0 ? this._NearestPow2Floor(yO) : 0;
        if (EO > 0 && OO.size > EO) {
          const yO = 5 === OO.format ? 4 : 3,
            kO = ["right", "left", "up", "down", "front", "back"],
            LO = {};
          for (const zO of kO) LO[zO] = this._DownsampleFace(OO[zO], OO.size, EO, yO);
          OO = {
            ...OO,
            ...LO,
            size: EO
          }
        }
        const kO = new zO.b;
        let BO = 0;
        const HO = 2 / OO.size,
          QO = HO,
          hO = .5 * HO,
          VO = hO - 1;
        for (let zO = 0; zO < 6; zO++) {
          const yO = this._FileFaces[zO],
            EO = OO[yO.name];
          let tO = VO;
          const gO = 5 === OO.format ? 4 : 3;
          for (let zO = 0; zO < OO.size; zO++) {
            let wO = VO;
            for (let QO = 0; QO < OO.size; QO++) {
              const VO = yO.worldAxisForFileX.scale(wO).add(yO.worldAxisForFileY.scale(tO)).add(yO.worldAxisForNormal);
              VO.normalize();
              const bO = this._AreaElement(wO - hO, tO - hO) - this._AreaElement(wO - hO, tO + hO) - this._AreaElement(wO + hO, tO - hO) + this._AreaElement(wO + hO, tO + hO);
              let DO = EO[zO * OO.size * gO + QO * gO + 0],
                UO = EO[zO * OO.size * gO + QO * gO + 1],
                RO = EO[zO * OO.size * gO + QO * gO + 2];
              isNaN(DO) && (DO = 0), isNaN(UO) && (UO = 0), isNaN(RO) && (RO = 0), 0 === OO.type && (DO /= 255, UO /= 255, RO /= 255), OO.gammaSpace && (DO = Math.pow((0, LO.b)(DO), nO.g), UO = Math.pow((0, LO.b)(UO), nO.g), RO = Math.pow((0, LO.b)(RO), nO.g));
              const KO = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const OO = Math.max(DO, UO, RO);
                if (OO > KO) {
                  const yO = KO / OO;
                  DO *= yO, UO *= yO, RO *= yO
                }
              } else DO = (0, LO.b)(DO, 0, KO), UO = (0, LO.b)(UO, 0, KO), RO = (0, LO.b)(RO, 0, KO);
              const cO = new dO.d(DO, UO, RO);
              kO.addLight(VO, cO, bO), BO += bO, wO += HO
            }
            tO += QO
          }
        }
        const tO = 6 * (4 * Math.PI) / 6 / BO;
        return kO.scaleInPlace(tO), kO.convertIncidentRadianceToIrradiance(), kO.convertIrradianceToLambertianRadiance(), zO.c.FromHarmonics(kO)
      }
    }
    HO._FileFaces = [new BO("right", new kO.p(1, 0, 0), new kO.p(0, 0, -1), new kO.p(0, -1, 0)), new BO("left", new kO.p(-1, 0, 0), new kO.p(0, 0, 1), new kO.p(0, -1, 0)), new BO("up", new kO.p(0, 1, 0), new kO.p(1, 0, 0), new kO.p(0, 0, 1)), new BO("down", new kO.p(0, -1, 0), new kO.p(1, 0, 0), new kO.p(0, 0, -1)), new BO("front", new kO.p(0, 0, 1), new kO.p(1, 0, 0), new kO.p(0, -1, 0)), new BO("back", new kO.p(0, 0, -1), new kO.p(-1, 0, 0), new kO.p(0, -1, 0))], HO.MAX_HDRI_VALUE = 4096, HO.PRESERVE_CLAMPED_COLORS = !1
  },
  54981: (OO, yO, EO) => {
    EO.d(yO, {
      DDSTools: () => gO
    });
    var kO = EO(42229),
      LO = EO(42079),
      zO = EO(54987),
      nO = EO(42331);
    const dO = 131072,
      BO = 131072;

    function HO(OO) {
      return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
    }
    const QO = HO("DXT1"),
      hO = HO("DXT3"),
      VO = HO("DXT5"),
      tO = HO("DX10");
    class gO {
      static GetDDSInfo(OO) {
        const yO = new Int32Array(OO.buffer, OO.byteOffset, 31),
          EO = new Int32Array(OO.buffer, OO.byteOffset, 35);
        let kO = 1;
        yO[2] & dO && (kO = Math.max(1, yO[7]));
        const LO = yO[21],
          zO = LO === tO ? EO[32] : 0;
        let nO = 0;
        switch (LO) {
          case 113:
            nO = 2;
            break;
          case 116:
            nO = 1;
            break;
          case tO:
            if (10 === zO) {
              nO = 2;
              break
            }
            if (2 === zO) {
              nO = 1;
              break
            }
        }
        return {
          width: yO[4],
          height: yO[3],
          mipmapCount: kO,
          isFourCC: 4 === (4 & yO[20]),
          isRGB: 64 === (64 & yO[20]),
          isLuminance: (yO[20] & BO) === BO,
          isCube: 512 === (512 & yO[28]),
          isCompressed: LO === QO || LO === hO || LO === VO,
          dxgiFormat: zO,
          textureType: nO
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(OO, yO, EO, kO, LO, zO) {
        const dO = new Float32Array(kO),
          BO = new Uint16Array(LO, EO);
        let HO = 0;
        for (let QO = 0; QO < yO; QO++)
          for (let yO = 0; yO < OO; yO++) {
            const EO = 4 * (yO + QO * OO);
            dO[HO] = (0, nO.c)(BO[EO]), dO[HO + 1] = (0, nO.c)(BO[EO + 1]), dO[HO + 2] = (0, nO.c)(BO[EO + 2]), gO.StoreLODInAlphaChannel ? dO[HO + 3] = zO : dO[HO + 3] = (0, nO.c)(BO[EO + 3]), HO += 4
          }
        return dO
      }
      static _GetHalfFloatRGBAArrayBuffer(OO, yO, EO, kO, LO, zO) {
        if (gO.StoreLODInAlphaChannel) {
          const dO = new Uint16Array(kO),
            BO = new Uint16Array(LO, EO);
          let HO = 0;
          for (let EO = 0; EO < yO; EO++)
            for (let yO = 0; yO < OO; yO++) {
              const kO = 4 * (yO + EO * OO);
              dO[HO] = BO[kO], dO[HO + 1] = BO[kO + 1], dO[HO + 2] = BO[kO + 2], dO[HO + 3] = (0, nO.i)(zO), HO += 4
            }
          return dO
        }
        return new Uint16Array(LO, EO, kO)
      }
      static _GetFloatRGBAArrayBuffer(OO, yO, EO, kO, LO, zO) {
        if (gO.StoreLODInAlphaChannel) {
          const nO = new Float32Array(kO),
            dO = new Float32Array(LO, EO);
          let BO = 0;
          for (let EO = 0; EO < yO; EO++)
            for (let yO = 0; yO < OO; yO++) {
              const kO = 4 * (yO + EO * OO);
              nO[BO] = dO[kO], nO[BO + 1] = dO[kO + 1], nO[BO + 2] = dO[kO + 2], nO[BO + 3] = zO, BO += 4
            }
          return nO
        }
        return new Float32Array(LO, EO, kO)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(OO, yO, EO, kO, LO, zO) {
        const dO = new Uint16Array(kO),
          BO = new Float32Array(LO, EO);
        let HO = 0;
        for (let QO = 0; QO < yO; QO++)
          for (let yO = 0; yO < OO; yO++) dO[HO] = (0, nO.i)(BO[HO]), dO[HO + 1] = (0, nO.i)(BO[HO + 1]), dO[HO + 2] = (0, nO.i)(BO[HO + 2]), gO.StoreLODInAlphaChannel ? dO[HO + 3] = (0, nO.i)(zO) : dO[HO + 3] = (0, nO.i)(BO[HO + 3]), HO += 4;
        return dO
      }
      static _GetFloatAsUIntRGBAArrayBuffer(OO, yO, EO, LO, zO, nO) {
        const dO = new Uint8Array(LO),
          BO = new Float32Array(zO, EO);
        let HO = 0;
        for (let QO = 0; QO < yO; QO++)
          for (let yO = 0; yO < OO; yO++) {
            const EO = 4 * (yO + QO * OO);
            dO[HO] = 255 * (0, kO.b)(BO[EO]), dO[HO + 1] = 255 * (0, kO.b)(BO[EO + 1]), dO[HO + 2] = 255 * (0, kO.b)(BO[EO + 2]), gO.StoreLODInAlphaChannel ? dO[HO + 3] = nO : dO[HO + 3] = 255 * (0, kO.b)(BO[EO + 3]), HO += 4
          }
        return dO
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(OO, yO, EO, LO, zO, dO) {
        const BO = new Uint8Array(LO),
          HO = new Uint16Array(zO, EO);
        let QO = 0;
        for (let hO = 0; hO < yO; hO++)
          for (let yO = 0; yO < OO; yO++) {
            const EO = 4 * (yO + hO * OO);
            BO[QO] = 255 * (0, kO.b)((0, nO.c)(HO[EO])), BO[QO + 1] = 255 * (0, kO.b)((0, nO.c)(HO[EO + 1])), BO[QO + 2] = 255 * (0, kO.b)((0, nO.c)(HO[EO + 2])), gO.StoreLODInAlphaChannel ? BO[QO + 3] = dO : BO[QO + 3] = 255 * (0, kO.b)((0, nO.c)(HO[EO + 3])), QO += 4
          }
        return BO
      }
      static _GetRGBAArrayBuffer(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        const HO = new Uint8Array(kO),
          QO = new Uint8Array(LO, EO);
        let hO = 0;
        for (let VO = 0; VO < yO; VO++)
          for (let yO = 0; yO < OO; yO++) {
            const EO = 4 * (yO + VO * OO);
            HO[hO] = QO[EO + zO], HO[hO + 1] = QO[EO + nO], HO[hO + 2] = QO[EO + dO], HO[hO + 3] = QO[EO + BO], hO += 4
          }
        return HO
      }
      static _ExtractLongWordOrder(OO) {
        return 0 === OO || 255 === OO || -16777216 === OO ? 0 : 1 + gO._ExtractLongWordOrder(OO >> 8)
      }
      static _GetRGBArrayBuffer(OO, yO, EO, kO, LO, zO, nO, dO) {
        const BO = new Uint8Array(kO),
          HO = new Uint8Array(LO, EO);
        let QO = 0;
        for (let hO = 0; hO < yO; hO++)
          for (let yO = 0; yO < OO; yO++) {
            const EO = 3 * (yO + hO * OO);
            BO[QO] = HO[EO + zO], BO[QO + 1] = HO[EO + nO], BO[QO + 2] = HO[EO + dO], QO += 3
          }
        return BO
      }
      static _GetLuminanceArrayBuffer(OO, yO, EO, kO, LO) {
        const zO = new Uint8Array(kO),
          nO = new Uint8Array(LO, EO);
        let dO = 0;
        for (let BO = 0; BO < yO; BO++)
          for (let yO = 0; yO < OO; yO++) {
            const EO = yO + BO * OO;
            zO[dO] = nO[EO], dO++
          }
        return zO
      }
      static UploadDDSLevels(OO, yO, EO, kO, nO, BO) {
        let HO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          wO = arguments.length > 7 ? arguments[7] : void 0,
          bO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          DO = null;
        kO.sphericalPolynomial && (DO = []);
        const UO = !!OO.getCaps().s3tc;
        yO.generateMipMaps = nO;
        const RO = new Int32Array(EO.buffer, EO.byteOffset, 31);
        let KO, cO, FO, fO, GO, ZO, vO, JO = 0,
          pO = 0,
          mO = 1;
        if (542327876 !== RO[0]) return void LO.e.Error("Invalid magic number in DDS header");
        if (!kO.isFourCC && !kO.isRGB && !kO.isLuminance) return void LO.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (kO.isCompressed && !UO) return void LO.e.Error("Compressed textures are not supported on this platform.");
        let jO = RO[22];
        fO = RO[1] + 4;
        let sO = !1;
        if (kO.isFourCC) switch (KO = RO[21], KO) {
          case QO:
            mO = 8, pO = 33777;
            break;
          case hO:
            mO = 16, pO = 33778;
            break;
          case VO:
            mO = 16, pO = 33779;
            break;
          case 113:
            sO = !0, jO = 64;
            break;
          case 116:
            sO = !0, jO = 128;
            break;
          case tO: {
            fO += 20;
            let OO = !1;
            switch (kO.dxgiFormat) {
              case 10:
                sO = !0, jO = 64, OO = !0;
                break;
              case 2:
                sO = !0, jO = 128, OO = !0;
                break;
              case 88:
                kO.isRGB = !0, kO.isFourCC = !1, jO = 32, OO = !0
            }
            if (OO) break
          }
          default:
            return void LO.e.Error(["Unsupported FourCC code:", (oO = KO, String.fromCharCode(255 & oO, oO >> 8 & 255, oO >> 16 & 255, oO >> 24 & 255))])
        }
        var oO;
        const iO = gO._ExtractLongWordOrder(RO[23]),
          lO = gO._ExtractLongWordOrder(RO[24]),
          TO = gO._ExtractLongWordOrder(RO[25]),
          uO = gO._ExtractLongWordOrder(RO[26]);
        sO && (pO = OO._getRGBABufferInternalSizedFormat(kO.textureType)), ZO = 1, RO[2] & dO && !1 !== nO && (ZO = Math.max(1, RO[7]));
        const qO = wO || 0,
          xO = OO.getCaps();
        for (let LO = qO; LO < BO; LO++) {
          for (cO = RO[4], FO = RO[3], vO = 0; vO < ZO; ++vO) {
            if (-1 === HO || HO === vO) {
              const zO = -1 === HO ? vO : 0;
              if (!kO.isCompressed && kO.isFourCC) {
                yO.format = 5, JO = cO * FO * 4;
                let kO = null;
                if (OO._badOS || OO._badDesktopOS || !xO.textureHalfFloat && !xO.textureFloat) 128 === jO ? (kO = gO._GetFloatAsUIntRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO), DO && 0 == zO && DO.push(gO._GetFloatRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO))) : 64 === jO && (kO = gO._GetHalfFloatAsUIntRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO), DO && 0 == zO && DO.push(gO._GetHalfFloatAsFloatRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO))), yO.type = 0;
                else {
                  const OO = xO.textureFloat && (bO && xO.textureFloatLinearFiltering || !bO),
                    LO = xO.textureHalfFloat && (bO && xO.textureHalfFloatLinearFiltering || !bO),
                    nO = (128 === jO || 64 === jO && !LO) && OO ? 1 : (64 === jO || 128 === jO && !OO) && LO ? 2 : 0;
                  let dO, BO = null;
                  if (128 === jO) switch (nO) {
                    case 1:
                      dO = gO._GetFloatRGBAArrayBuffer, BO = null;
                      break;
                    case 2:
                      dO = gO._GetFloatAsHalfFloatRGBAArrayBuffer, BO = gO._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      dO = gO._GetFloatAsUIntRGBAArrayBuffer, BO = gO._GetFloatRGBAArrayBuffer
                  } else switch (nO) {
                    case 1:
                      dO = gO._GetHalfFloatAsFloatRGBAArrayBuffer, BO = null;
                      break;
                    case 2:
                      dO = gO._GetHalfFloatRGBAArrayBuffer, BO = gO._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      dO = gO._GetHalfFloatAsUIntRGBAArrayBuffer, BO = gO._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  yO.type = nO, kO = dO(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO), DO && 0 == zO && DO.push(BO ? BO(cO, FO, EO.byteOffset + fO, JO, EO.buffer, zO) : kO)
                }
                kO && OO._uploadDataToTextureDirectly(yO, kO, LO, zO)
              } else if (kO.isRGB) yO.type = 0, 24 === jO ? (yO.format = 4, JO = cO * FO * 3, GO = gO._GetRGBArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, iO, lO, TO), OO._uploadDataToTextureDirectly(yO, GO, LO, zO)) : (yO.format = 5, JO = cO * FO * 4, GO = gO._GetRGBAArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer, iO, lO, TO, uO), OO._uploadDataToTextureDirectly(yO, GO, LO, zO));
              else if (kO.isLuminance) {
                const kO = OO._getUnpackAlignement(),
                  nO = cO;
                JO = Math.floor((cO + kO - 1) / kO) * kO * (FO - 1) + nO, GO = gO._GetLuminanceArrayBuffer(cO, FO, EO.byteOffset + fO, JO, EO.buffer), yO.format = 1, yO.type = 0, OO._uploadDataToTextureDirectly(yO, GO, LO, zO)
              } else JO = Math.max(4, cO) / 4 * Math.max(4, FO) / 4 * mO, GO = new Uint8Array(EO.buffer, EO.byteOffset + fO, JO), yO.type = 0, OO._uploadCompressedDataToTextureDirectly(yO, pO, cO, FO, GO, LO, zO)
            }
            fO += jO ? cO * FO * (jO / 8) : JO, cO *= .5, FO *= .5, cO = Math.max(1, cO), FO = Math.max(1, FO)
          }
          if (void 0 !== wO) break
        }
        DO && DO.length > 0 ? kO.sphericalPolynomial = zO.e.ConvertCubeMapToSphericalPolynomial({
          size: RO[4],
          right: DO[0],
          left: DO[1],
          up: DO[2],
          down: DO[3],
          front: DO[4],
          back: DO[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : kO.sphericalPolynomial = void 0
      }
    }
    gO.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);