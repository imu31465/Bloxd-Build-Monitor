export const id = 660;
export const ids = [659, 660];
export const modules = {
  56667: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _DDSTextureLoader: () => TI
    });
    var WI = sI(43612),
      QI = sI(56651);
    class TI {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(II, RI, sI, TI) {
        const eI = RI.iJ();
        let gI, MI = !1,
          OI = 1e3;
        if (Array.isArray(II))
          for (let WI = 0; WI < II.length; WI++) {
            const sI = II[WI];
            gI = QI.DDSTools.GetDDSInfo(sI), RI.width = gI.width, RI.height = gI.height, MI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && RI.generateMipMaps, eI._unpackFlipY(gI.isCompressed), QI.DDSTools.UploadDDSLevels(eI, RI, sI, gI, MI, 6, -1, WI), gI.isFourCC || 1 !== gI.mipmapCount ? OI = gI.mipmapCount - 1 : eI.generateMipMapsForCubemap(RI)
          } else {
            const TI = II;
            gI = QI.DDSTools.GetDDSInfo(TI), RI.width = gI.width, RI.height = gI.height, sI && (gI.sphericalPolynomial = new WI.f), MI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && RI.generateMipMaps, eI._unpackFlipY(gI.isCompressed), QI.DDSTools.UploadDDSLevels(eI, RI, TI, gI, MI, 6), gI.isFourCC || 1 !== gI.mipmapCount ? OI = gI.mipmapCount - 1 : eI.generateMipMapsForCubemap(RI, !1)
          }
        eI._setCubeMapTextureParams(RI, MI, OI), RI.isReady = !0, RI.onLoadedObservable.notifyObservers(RI), RI.onLoadedObservable.clear(), TI && TI({
          isDDS: !0,
          width: RI.width,
          info: gI,
          data: II,
          texture: RI
        })
      }
      loadData(II, RI, sI) {
        const WI = QI.DDSTools.GetDDSInfo(II),
          TI = (WI.isRGB || WI.isLuminance || WI.mipmapCount > 1) && RI.generateMipMaps && Math.max(WI.width, WI.height) >> WI.mipmapCount - 1 === 1;
        sI(WI.width, WI.height, TI, WI.isFourCC, (() => {
          QI.DDSTools.UploadDDSLevels(RI.iJ(), RI, II, WI, TI, 1)
        }))
      }
    }
  },
  56655: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(43612),
      eI = sI(40249),
      gI = sI(40354);
    class MI {
      constructor(II, RI, sI, WI) {
        this.name = II, this.worldAxisForNormal = RI, this.worldAxisForFileX = sI, this.worldAxisForFileY = WI
      }
    }
    class OI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.rU()?.iJ().flushFramebuffer();
        const RI = II.getSize().width,
          sI = II._sphericalPolynomialTargetSize,
          WI = sI > 0 ? this._NearestPow2Floor(sI) : 0,
          QI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          TI = WI > 0 && WI < RI && QI,
          eI = TI ? Math.max(0, Math.round(Math.log2(RI / WI))) : 0,
          gI = TI ? Math.max(1, Math.floor(RI / Math.pow(2, eI))) : RI,
          MI = II.readPixels(0, eI, void 0, !1),
          OI = II.readPixels(1, eI, void 0, !1);
        let lI, AI;
        II.isRenderTarget ? (lI = II.readPixels(3, eI, void 0, !1), AI = II.readPixels(2, eI, void 0, !1)) : (lI = II.readPixels(2, eI, void 0, !1), AI = II.readPixels(3, eI, void 0, !1));
        const cI = II.readPixels(4, eI, void 0, !1),
          zI = II.readPixels(5, eI, void 0, !1),
          JI = II.gammaSpace,
          qI = WI > 0 && WI < RI && !TI;
        return new Promise((II => {
          Promise.all([OI, MI, lI, AI, cI, zI]).then((sI => {
            let [QI, TI, eI, MI, OI, lI] = sI, AI = gI;
            if (qI) {
              const II = 4;
              QI = this._DownsampleFace(QI, RI, WI, II), TI = this._DownsampleFace(TI, RI, WI, II), eI = this._DownsampleFace(eI, RI, WI, II), MI = this._DownsampleFace(MI, RI, WI, II), OI = this._DownsampleFace(OI, RI, WI, II), lI = this._DownsampleFace(lI, RI, WI, II), AI = WI
            }
            const cI = {
              size: AI,
              right: TI,
              left: QI,
              up: eI,
              down: MI,
              front: OI,
              back: lI,
              format: 5,
              type: QI instanceof Float32Array ? 1 : 0,
              gammaSpace: JI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(cI))
          }))
        }))
      }
      static _AreaElement(II, RI) {
        return Math.atan2(II * RI, Math.sqrt(II * II + RI * RI + 1))
      }
      static _DownsampleFace(II, RI, sI, WI) {
        const QI = II instanceof Float32Array ? II : Float32Array.from(II),
          TI = sI * sI * WI,
          eI = new Float32Array(TI),
          gI = RI / sI,
          MI = 1 / (gI * gI);
        for (let lI = 0; lI < sI; lI++) {
          const II = Math.floor(lI * gI),
            TI = Math.floor((lI + 1) * gI);
          for (let OI = 0; OI < sI; OI++) {
            const AI = Math.floor(OI * gI),
              cI = Math.floor((OI + 1) * gI),
              zI = (lI * sI + OI) * WI;
            for (let sI = 0; sI < WI; sI++) {
              let gI = 0;
              for (let eI = II; eI < TI; eI++)
                for (let II = AI; II < cI; II++) gI += QI[(eI * RI + II) * WI + sI];
              eI[zI + sI] = gI * MI
            }
          }
        }
        if (II instanceof Float32Array) return eI;
        const OI = new(0, II.constructor)(TI);
        for (let lI = 0; lI < TI; lI++) OI[lI] = eI[lI] + .5 | 0;
        return OI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = RI > 0 ? this._NearestPow2Floor(RI) : 0;
        if (sI > 0 && II.size > sI) {
          const RI = 5 === II.format ? 4 : 3,
            WI = ["right", "left", "up", "down", "front", "back"],
            QI = {};
          for (const TI of WI) QI[TI] = this._DownsampleFace(II[TI], II.size, sI, RI);
          II = {
            ...II,
            ...QI,
            size: sI
          }
        }
        const WI = new TI.d;
        let MI = 0;
        const OI = 2 / II.size,
          lI = OI,
          AI = .5 * OI,
          cI = AI - 1;
        for (let TI = 0; TI < 6; TI++) {
          const RI = this._FileFaces[TI],
            sI = II[RI.name];
          let zI = cI;
          const JI = 5 === II.format ? 4 : 3;
          for (let TI = 0; TI < II.size; TI++) {
            let qI = cI;
            for (let lI = 0; lI < II.size; lI++) {
              const cI = RI.worldAxisForFileX.scale(qI).add(RI.worldAxisForFileY.scale(zI)).add(RI.worldAxisForNormal);
              cI.normalize();
              const XI = this._AreaElement(qI - AI, zI - AI) - this._AreaElement(qI - AI, zI + AI) - this._AreaElement(qI + AI, zI - AI) + this._AreaElement(qI + AI, zI + AI);
              let wI = sI[TI * II.size * JI + lI * JI + 0],
                EI = sI[TI * II.size * JI + lI * JI + 1],
                kI = sI[TI * II.size * JI + lI * JI + 2];
              isNaN(wI) && (wI = 0), isNaN(EI) && (EI = 0), isNaN(kI) && (kI = 0), 0 === II.type && (wI /= 255, EI /= 255, kI /= 255), II.gammaSpace && (wI = Math.pow((0, QI.Clamp)(wI), eI.g), EI = Math.pow((0, QI.Clamp)(EI), eI.g), kI = Math.pow((0, QI.Clamp)(kI), eI.g));
              const bI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(wI, EI, kI);
                if (II > bI) {
                  const RI = bI / II;
                  wI *= RI, EI *= RI, kI *= RI
                }
              } else wI = (0, QI.Clamp)(wI, 0, bI), EI = (0, QI.Clamp)(EI, 0, bI), kI = (0, QI.Clamp)(kI, 0, bI);
              const xI = new gI.e(wI, EI, kI);
              WI.addLight(cI, xI, XI), MI += XI, qI += OI
            }
            zI += lI
          }
        }
        const zI = 6 * (4 * Math.PI) / 6 / MI;
        return WI.scaleInPlace(zI), WI.convertIncidentRadianceToIrradiance(), WI.convertIrradianceToLambertianRadiance(), TI.f.FromHarmonics(WI)
      }
    }
    OI._FileFaces = [new MI("right", new WI.n(1, 0, 0), new WI.n(0, 0, -1), new WI.n(0, -1, 0)), new MI("left", new WI.n(-1, 0, 0), new WI.n(0, 0, 1), new WI.n(0, -1, 0)), new MI("up", new WI.n(0, 1, 0), new WI.n(1, 0, 0), new WI.n(0, 0, 1)), new MI("down", new WI.n(0, -1, 0), new WI.n(1, 0, 0), new WI.n(0, 0, -1)), new MI("front", new WI.n(0, 0, 1), new WI.n(1, 0, 0), new WI.n(0, -1, 0)), new MI("back", new WI.n(0, 0, -1), new WI.n(-1, 0, 0), new WI.n(0, -1, 0))], OI.MAX_HDRI_VALUE = 4096, OI.PRESERVE_CLAMPED_COLORS = !1
  },
  56651: (II, RI, sI) => {
    sI.d(RI, {
      DDSTools: () => JI
    });
    var WI = sI(40271),
      QI = sI(41907),
      TI = sI(56655),
      eI = sI(43694);
    const gI = 131072,
      MI = 131072;

    function OI(II) {
      return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
    }
    const lI = OI("DXT1"),
      AI = OI("DXT3"),
      cI = OI("DXT5"),
      zI = OI("DX10");
    class JI {
      static GetDDSInfo(II) {
        const RI = new Int32Array(II.buffer, II.byteOffset, 31),
          sI = new Int32Array(II.buffer, II.byteOffset, 35);
        let WI = 1;
        RI[2] & gI && (WI = Math.max(1, RI[7]));
        const QI = RI[21],
          TI = QI === zI ? sI[32] : 0;
        let eI = 0;
        switch (QI) {
          case 113:
            eI = 2;
            break;
          case 116:
            eI = 1;
            break;
          case zI:
            if (10 === TI) {
              eI = 2;
              break
            }
            if (2 === TI) {
              eI = 1;
              break
            }
        }
        return {
          width: RI[4],
          height: RI[3],
          mipmapCount: WI,
          isFourCC: 4 === (4 & RI[20]),
          isRGB: 64 === (64 & RI[20]),
          isLuminance: (RI[20] & MI) === MI,
          isCube: 512 === (512 & RI[28]),
          isCompressed: QI === lI || QI === AI || QI === cI,
          dxgiFormat: TI,
          textureType: eI
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(II, RI, sI, WI, QI, TI) {
        const gI = new Float32Array(WI),
          MI = new Uint16Array(QI, sI);
        let OI = 0;
        for (let lI = 0; lI < RI; lI++)
          for (let RI = 0; RI < II; RI++) {
            const sI = 4 * (RI + lI * II);
            gI[OI] = (0, eI.d)(MI[sI]), gI[OI + 1] = (0, eI.d)(MI[sI + 1]), gI[OI + 2] = (0, eI.d)(MI[sI + 2]), JI.StoreLODInAlphaChannel ? gI[OI + 3] = TI : gI[OI + 3] = (0, eI.d)(MI[sI + 3]), OI += 4
          }
        return gI
      }
      static _GetHalfFloatRGBAArrayBuffer(II, RI, sI, WI, QI, TI) {
        if (JI.StoreLODInAlphaChannel) {
          const gI = new Uint16Array(WI),
            MI = new Uint16Array(QI, sI);
          let OI = 0;
          for (let sI = 0; sI < RI; sI++)
            for (let RI = 0; RI < II; RI++) {
              const WI = 4 * (RI + sI * II);
              gI[OI] = MI[WI], gI[OI + 1] = MI[WI + 1], gI[OI + 2] = MI[WI + 2], gI[OI + 3] = (0, eI.l)(TI), OI += 4
            }
          return gI
        }
        return new Uint16Array(QI, sI, WI)
      }
      static _GetFloatRGBAArrayBuffer(II, RI, sI, WI, QI, TI) {
        if (JI.StoreLODInAlphaChannel) {
          const eI = new Float32Array(WI),
            gI = new Float32Array(QI, sI);
          let MI = 0;
          for (let sI = 0; sI < RI; sI++)
            for (let RI = 0; RI < II; RI++) {
              const WI = 4 * (RI + sI * II);
              eI[MI] = gI[WI], eI[MI + 1] = gI[WI + 1], eI[MI + 2] = gI[WI + 2], eI[MI + 3] = TI, MI += 4
            }
          return eI
        }
        return new Float32Array(QI, sI, WI)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(II, RI, sI, WI, QI, TI) {
        const gI = new Uint16Array(WI),
          MI = new Float32Array(QI, sI);
        let OI = 0;
        for (let lI = 0; lI < RI; lI++)
          for (let RI = 0; RI < II; RI++) gI[OI] = (0, eI.l)(MI[OI]), gI[OI + 1] = (0, eI.l)(MI[OI + 1]), gI[OI + 2] = (0, eI.l)(MI[OI + 2]), JI.StoreLODInAlphaChannel ? gI[OI + 3] = (0, eI.l)(TI) : gI[OI + 3] = (0, eI.l)(MI[OI + 3]), OI += 4;
        return gI
      }
      static _GetFloatAsUIntRGBAArrayBuffer(II, RI, sI, QI, TI, eI) {
        const gI = new Uint8Array(QI),
          MI = new Float32Array(TI, sI);
        let OI = 0;
        for (let lI = 0; lI < RI; lI++)
          for (let RI = 0; RI < II; RI++) {
            const sI = 4 * (RI + lI * II);
            gI[OI] = 255 * (0, WI.Clamp)(MI[sI]), gI[OI + 1] = 255 * (0, WI.Clamp)(MI[sI + 1]), gI[OI + 2] = 255 * (0, WI.Clamp)(MI[sI + 2]), JI.StoreLODInAlphaChannel ? gI[OI + 3] = eI : gI[OI + 3] = 255 * (0, WI.Clamp)(MI[sI + 3]), OI += 4
          }
        return gI
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(II, RI, sI, QI, TI, gI) {
        const MI = new Uint8Array(QI),
          OI = new Uint16Array(TI, sI);
        let lI = 0;
        for (let AI = 0; AI < RI; AI++)
          for (let RI = 0; RI < II; RI++) {
            const sI = 4 * (RI + AI * II);
            MI[lI] = 255 * (0, WI.Clamp)((0, eI.d)(OI[sI])), MI[lI + 1] = 255 * (0, WI.Clamp)((0, eI.d)(OI[sI + 1])), MI[lI + 2] = 255 * (0, WI.Clamp)((0, eI.d)(OI[sI + 2])), JI.StoreLODInAlphaChannel ? MI[lI + 3] = gI : MI[lI + 3] = 255 * (0, WI.Clamp)((0, eI.d)(OI[sI + 3])), lI += 4
          }
        return MI
      }
      static _GetRGBAArrayBuffer(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = new Uint8Array(WI),
          lI = new Uint8Array(QI, sI);
        let AI = 0;
        for (let cI = 0; cI < RI; cI++)
          for (let RI = 0; RI < II; RI++) {
            const sI = 4 * (RI + cI * II);
            OI[AI] = lI[sI + TI], OI[AI + 1] = lI[sI + eI], OI[AI + 2] = lI[sI + gI], OI[AI + 3] = lI[sI + MI], AI += 4
          }
        return OI
      }
      static _ExtractLongWordOrder(II) {
        return 0 === II || 255 === II || -16777216 === II ? 0 : 1 + JI._ExtractLongWordOrder(II >> 8)
      }
      static _GetRGBArrayBuffer(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = new Uint8Array(WI),
          OI = new Uint8Array(QI, sI);
        let lI = 0;
        for (let AI = 0; AI < RI; AI++)
          for (let RI = 0; RI < II; RI++) {
            const sI = 3 * (RI + AI * II);
            MI[lI] = OI[sI + TI], MI[lI + 1] = OI[sI + eI], MI[lI + 2] = OI[sI + gI], lI += 3
          }
        return MI
      }
      static _GetLuminanceArrayBuffer(II, RI, sI, WI, QI) {
        const TI = new Uint8Array(WI),
          eI = new Uint8Array(QI, sI);
        let gI = 0;
        for (let MI = 0; MI < RI; MI++)
          for (let RI = 0; RI < II; RI++) {
            const sI = RI + MI * II;
            TI[gI] = eI[sI], gI++
          }
        return TI
      }
      static UploadDDSLevels(II, RI, sI, WI, eI, MI) {
        let OI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          qI = arguments.length > 7 ? arguments[7] : void 0,
          XI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          wI = null;
        WI.sphericalPolynomial && (wI = []);
        const EI = !!II.getCaps().s3tc;
        RI.generateMipMaps = eI;
        const kI = new Int32Array(sI.buffer, sI.byteOffset, 31);
        let bI, xI, SI, HI, pI, vI, KI, rI = 0,
          dI = 0,
          jI = 1;
        if (542327876 !== kI[0]) return void QI.c.Error("Invalid magic number in DDS header");
        if (!WI.isFourCC && !WI.isRGB && !WI.isLuminance) return void QI.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (WI.isCompressed && !EI) return void QI.c.Error("Compressed textures are not supported on this platform.");
        let nI = kI[22];
        HI = kI[1] + 4;
        let ZI = !1;
        if (WI.isFourCC) switch (bI = kI[21], bI) {
          case lI:
            jI = 8, dI = 33777;
            break;
          case AI:
            jI = 16, dI = 33778;
            break;
          case cI:
            jI = 16, dI = 33779;
            break;
          case 113:
            ZI = !0, nI = 64;
            break;
          case 116:
            ZI = !0, nI = 128;
            break;
          case zI: {
            HI += 20;
            let II = !1;
            switch (WI.dxgiFormat) {
              case 10:
                ZI = !0, nI = 64, II = !0;
                break;
              case 2:
                ZI = !0, nI = 128, II = !0;
                break;
              case 88:
                WI.isRGB = !0, WI.isFourCC = !1, nI = 32, II = !0
            }
            if (II) break
          }
          default:
            return void QI.c.Error(["Unsupported FourCC code:", (LI = bI, String.fromCharCode(255 & LI, LI >> 8 & 255, LI >> 16 & 255, LI >> 24 & 255))])
        }
        var LI;
        const CI = JI._ExtractLongWordOrder(kI[23]),
          FI = JI._ExtractLongWordOrder(kI[24]),
          iI = JI._ExtractLongWordOrder(kI[25]),
          mI = JI._ExtractLongWordOrder(kI[26]);
        ZI && (dI = II._getRGBABufferInternalSizedFormat(WI.textureType)), vI = 1, kI[2] & gI && !1 !== eI && (vI = Math.max(1, kI[7]));
        const VI = qI || 0,
          DI = II.getCaps();
        for (let QI = VI; QI < MI; QI++) {
          for (xI = kI[4], SI = kI[3], KI = 0; KI < vI; ++KI) {
            if (-1 === OI || OI === KI) {
              const TI = -1 === OI ? KI : 0;
              if (!WI.isCompressed && WI.isFourCC) {
                RI.format = 5, rI = xI * SI * 4;
                let WI = null;
                if (II._badOS || II._badDesktopOS || !DI.textureHalfFloat && !DI.textureFloat) 128 === nI ? (WI = JI._GetFloatAsUIntRGBAArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer, TI), wI && 0 == TI && wI.push(JI._GetFloatRGBAArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer, TI))) : 64 === nI && (WI = JI._GetHalfFloatAsUIntRGBAArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer, TI), wI && 0 == TI && wI.push(JI._GetHalfFloatAsFloatRGBAArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer, TI))), RI.type = 0;
                else {
                  const II = DI.textureFloat && (XI && DI.textureFloatLinearFiltering || !XI),
                    QI = DI.textureHalfFloat && (XI && DI.textureHalfFloatLinearFiltering || !XI),
                    eI = (128 === nI || 64 === nI && !QI) && II ? 1 : (64 === nI || 128 === nI && !II) && QI ? 2 : 0;
                  let gI, MI = null;
                  if (128 === nI) switch (eI) {
                    case 1:
                      gI = JI._GetFloatRGBAArrayBuffer, MI = null;
                      break;
                    case 2:
                      gI = JI._GetFloatAsHalfFloatRGBAArrayBuffer, MI = JI._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gI = JI._GetFloatAsUIntRGBAArrayBuffer, MI = JI._GetFloatRGBAArrayBuffer
                  } else switch (eI) {
                    case 1:
                      gI = JI._GetHalfFloatAsFloatRGBAArrayBuffer, MI = null;
                      break;
                    case 2:
                      gI = JI._GetHalfFloatRGBAArrayBuffer, MI = JI._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gI = JI._GetHalfFloatAsUIntRGBAArrayBuffer, MI = JI._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  RI.type = eI, WI = gI(xI, SI, sI.byteOffset + HI, rI, sI.buffer, TI), wI && 0 == TI && wI.push(MI ? MI(xI, SI, sI.byteOffset + HI, rI, sI.buffer, TI) : WI)
                }
                WI && II._uploadDataToTextureDirectly(RI, WI, QI, TI)
              } else if (WI.isRGB) RI.type = 0, 24 === nI ? (RI.format = 4, rI = xI * SI * 3, pI = JI._GetRGBArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer, CI, FI, iI), II._uploadDataToTextureDirectly(RI, pI, QI, TI)) : (RI.format = 5, rI = xI * SI * 4, pI = JI._GetRGBAArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer, CI, FI, iI, mI), II._uploadDataToTextureDirectly(RI, pI, QI, TI));
              else if (WI.isLuminance) {
                const WI = II._getUnpackAlignement(),
                  eI = xI;
                rI = Math.floor((xI + WI - 1) / WI) * WI * (SI - 1) + eI, pI = JI._GetLuminanceArrayBuffer(xI, SI, sI.byteOffset + HI, rI, sI.buffer), RI.format = 1, RI.type = 0, II._uploadDataToTextureDirectly(RI, pI, QI, TI)
              } else rI = Math.max(4, xI) / 4 * Math.max(4, SI) / 4 * jI, pI = new Uint8Array(sI.buffer, sI.byteOffset + HI, rI), RI.type = 0, II._uploadCompressedDataToTextureDirectly(RI, dI, xI, SI, pI, QI, TI)
            }
            HI += nI ? xI * SI * (nI / 8) : rI, xI *= .5, SI *= .5, xI = Math.max(1, xI), SI = Math.max(1, SI)
          }
          if (void 0 !== qI) break
        }
        wI && wI.length > 0 ? WI.sphericalPolynomial = TI.b.ConvertCubeMapToSphericalPolynomial({
          size: kI[4],
          right: wI[0],
          left: wI[1],
          up: wI[2],
          down: wI[3],
          front: wI[4],
          back: wI[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : WI.sphericalPolynomial = void 0
      }
    }
    JI.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);