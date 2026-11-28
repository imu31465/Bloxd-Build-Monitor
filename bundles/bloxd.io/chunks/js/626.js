export const id = 626;
export const ids = [625, 626];
export const modules = {
  54372: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _DDSTextureLoader: () => nJ
    });
    var eJ = cJ(41937),
      sJ = cJ(54359);
    class nJ {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(JJ, ZJ, cJ, nJ) {
        const WJ = ZJ.TC();
        let PJ, xJ = !1,
          FJ = 1e3;
        if (Array.isArray(JJ))
          for (let eJ = 0; eJ < JJ.length; eJ++) {
            const cJ = JJ[eJ];
            PJ = sJ.DDSTools.GetDDSInfo(cJ), ZJ.width = PJ.width, ZJ.height = PJ.height, xJ = (PJ.isRGB || PJ.isLuminance || PJ.mipmapCount > 1) && ZJ.generateMipMaps, WJ._unpackFlipY(PJ.isCompressed), sJ.DDSTools.UploadDDSLevels(WJ, ZJ, cJ, PJ, xJ, 6, -1, eJ), PJ.isFourCC || 1 !== PJ.mipmapCount ? FJ = PJ.mipmapCount - 1 : WJ.generateMipMapsForCubemap(ZJ)
          } else {
            const nJ = JJ;
            PJ = sJ.DDSTools.GetDDSInfo(nJ), ZJ.width = PJ.width, ZJ.height = PJ.height, cJ && (PJ.sphericalPolynomial = new eJ.f), xJ = (PJ.isRGB || PJ.isLuminance || PJ.mipmapCount > 1) && ZJ.generateMipMaps, WJ._unpackFlipY(PJ.isCompressed), sJ.DDSTools.UploadDDSLevels(WJ, ZJ, nJ, PJ, xJ, 6), PJ.isFourCC || 1 !== PJ.mipmapCount ? FJ = PJ.mipmapCount - 1 : WJ.generateMipMapsForCubemap(ZJ, !1)
          }
        WJ._setCubeMapTextureParams(ZJ, xJ, FJ), ZJ.isReady = !0, ZJ.onLoadedObservable.notifyObservers(ZJ), ZJ.onLoadedObservable.clear(), nJ && nJ({
          isDDS: !0,
          width: ZJ.width,
          info: PJ,
          data: JJ,
          texture: ZJ
        })
      }
      loadData(JJ, ZJ, cJ) {
        const eJ = sJ.DDSTools.GetDDSInfo(JJ),
          nJ = (eJ.isRGB || eJ.isLuminance || eJ.mipmapCount > 1) && ZJ.generateMipMaps && Math.max(eJ.width, eJ.height) >> eJ.mipmapCount - 1 === 1;
        cJ(eJ.width, eJ.height, nJ, eJ.isFourCC, (() => {
          sJ.DDSTools.UploadDDSLevels(ZJ.TC(), ZJ, JJ, eJ, nJ, 1)
        }))
      }
    }
  },
  54367: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(41937),
      WJ = cJ(38584),
      PJ = cJ(38702);
    class xJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.name = JJ, this.worldAxisForNormal = ZJ, this.worldAxisForFileX = cJ, this.worldAxisForFileY = eJ
      }
    }
    class FJ {
      static _NearestPow2Floor(JJ) {
        return JJ <= 1 ? 1 : 1 << Math.floor(Math.log2(JJ))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(JJ) {
        if (!JJ.isCube) return null;
        JJ.rM()?.TC().flushFramebuffer();
        const ZJ = JJ.getSize().width,
          cJ = JJ._sphericalPolynomialTargetSize,
          eJ = cJ > 0 ? this._NearestPow2Floor(cJ) : 0,
          sJ = !JJ.noMipmap && !0 === JJ._texture?.generateMipMaps,
          nJ = eJ > 0 && eJ < ZJ && sJ,
          WJ = nJ ? Math.max(0, Math.round(Math.log2(ZJ / eJ))) : 0,
          PJ = nJ ? Math.max(1, Math.floor(ZJ / Math.pow(2, WJ))) : ZJ,
          xJ = JJ.readPixels(0, WJ, void 0, !1),
          FJ = JJ.readPixels(1, WJ, void 0, !1);
        let iJ, hJ;
        JJ.isRenderTarget ? (iJ = JJ.readPixels(3, WJ, void 0, !1), hJ = JJ.readPixels(2, WJ, void 0, !1)) : (iJ = JJ.readPixels(2, WJ, void 0, !1), hJ = JJ.readPixels(3, WJ, void 0, !1));
        const SJ = JJ.readPixels(4, WJ, void 0, !1),
          RJ = JJ.readPixels(5, WJ, void 0, !1),
          CJ = JJ.gammaSpace,
          tJ = eJ > 0 && eJ < ZJ && !nJ;
        return new Promise((JJ => {
          Promise.all([FJ, xJ, iJ, hJ, SJ, RJ]).then((cJ => {
            let [sJ, nJ, WJ, xJ, FJ, iJ] = cJ, hJ = PJ;
            if (tJ) {
              const JJ = 4;
              sJ = this._DownsampleFace(sJ, ZJ, eJ, JJ), nJ = this._DownsampleFace(nJ, ZJ, eJ, JJ), WJ = this._DownsampleFace(WJ, ZJ, eJ, JJ), xJ = this._DownsampleFace(xJ, ZJ, eJ, JJ), FJ = this._DownsampleFace(FJ, ZJ, eJ, JJ), iJ = this._DownsampleFace(iJ, ZJ, eJ, JJ), hJ = eJ
            }
            const SJ = {
              size: hJ,
              right: nJ,
              left: sJ,
              up: WJ,
              down: xJ,
              front: FJ,
              back: iJ,
              format: 5,
              type: sJ instanceof Float32Array ? 1 : 0,
              gammaSpace: CJ
            };
            JJ(this.ConvertCubeMapToSphericalPolynomial(SJ))
          }))
        }))
      }
      static _AreaElement(JJ, ZJ) {
        return Math.atan2(JJ * ZJ, Math.sqrt(JJ * JJ + ZJ * ZJ + 1))
      }
      static _DownsampleFace(JJ, ZJ, cJ, eJ) {
        const sJ = JJ instanceof Float32Array ? JJ : Float32Array.from(JJ),
          nJ = cJ * cJ * eJ,
          WJ = new Float32Array(nJ),
          PJ = ZJ / cJ,
          xJ = 1 / (PJ * PJ);
        for (let iJ = 0; iJ < cJ; iJ++) {
          const JJ = Math.floor(iJ * PJ),
            nJ = Math.floor((iJ + 1) * PJ);
          for (let FJ = 0; FJ < cJ; FJ++) {
            const hJ = Math.floor(FJ * PJ),
              SJ = Math.floor((FJ + 1) * PJ),
              RJ = (iJ * cJ + FJ) * eJ;
            for (let cJ = 0; cJ < eJ; cJ++) {
              let PJ = 0;
              for (let WJ = JJ; WJ < nJ; WJ++)
                for (let JJ = hJ; JJ < SJ; JJ++) PJ += sJ[(WJ * ZJ + JJ) * eJ + cJ];
              WJ[RJ + cJ] = PJ * xJ
            }
          }
        }
        if (JJ instanceof Float32Array) return WJ;
        const FJ = new(0, JJ.constructor)(nJ);
        for (let iJ = 0; iJ < nJ; iJ++) FJ[iJ] = WJ[iJ] + .5 | 0;
        return FJ
      }
      static ConvertCubeMapToSphericalPolynomial(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = ZJ > 0 ? this._NearestPow2Floor(ZJ) : 0;
        if (cJ > 0 && JJ.size > cJ) {
          const ZJ = 5 === JJ.format ? 4 : 3,
            eJ = ["right", "left", "up", "down", "front", "back"],
            sJ = {};
          for (const nJ of eJ) sJ[nJ] = this._DownsampleFace(JJ[nJ], JJ.size, cJ, ZJ);
          JJ = {
            ...JJ,
            ...sJ,
            size: cJ
          }
        }
        const eJ = new nJ.b;
        let xJ = 0;
        const FJ = 2 / JJ.size,
          iJ = FJ,
          hJ = .5 * FJ,
          SJ = hJ - 1;
        for (let nJ = 0; nJ < 6; nJ++) {
          const ZJ = this._FileFaces[nJ],
            cJ = JJ[ZJ.name];
          let RJ = SJ;
          const CJ = 5 === JJ.format ? 4 : 3;
          for (let nJ = 0; nJ < JJ.size; nJ++) {
            let tJ = SJ;
            for (let iJ = 0; iJ < JJ.size; iJ++) {
              const SJ = ZJ.worldAxisForFileX.scale(tJ).add(ZJ.worldAxisForFileY.scale(RJ)).add(ZJ.worldAxisForNormal);
              SJ.normalize();
              const gJ = this._AreaElement(tJ - hJ, RJ - hJ) - this._AreaElement(tJ - hJ, RJ + hJ) - this._AreaElement(tJ + hJ, RJ - hJ) + this._AreaElement(tJ + hJ, RJ + hJ);
              let pJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 0],
                qJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 1],
                jJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 2];
              isNaN(pJ) && (pJ = 0), isNaN(qJ) && (qJ = 0), isNaN(jJ) && (jJ = 0), 0 === JJ.type && (pJ /= 255, qJ /= 255, jJ /= 255), JJ.gammaSpace && (pJ = Math.pow((0, sJ.Clamp)(pJ), WJ.f), qJ = Math.pow((0, sJ.Clamp)(qJ), WJ.f), jJ = Math.pow((0, sJ.Clamp)(jJ), WJ.f));
              const IJ = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const JJ = Math.max(pJ, qJ, jJ);
                if (JJ > IJ) {
                  const ZJ = IJ / JJ;
                  pJ *= ZJ, qJ *= ZJ, jJ *= ZJ
                }
              } else pJ = (0, sJ.Clamp)(pJ, 0, IJ), qJ = (0, sJ.Clamp)(qJ, 0, IJ), jJ = (0, sJ.Clamp)(jJ, 0, IJ);
              const wJ = new PJ.b(pJ, qJ, jJ);
              eJ.addLight(SJ, wJ, gJ), xJ += gJ, tJ += FJ
            }
            RJ += iJ
          }
        }
        const RJ = 6 * (4 * Math.PI) / 6 / xJ;
        return eJ.scaleInPlace(RJ), eJ.convertIncidentRadianceToIrradiance(), eJ.convertIrradianceToLambertianRadiance(), nJ.f.FromHarmonics(eJ)
      }
    }
    FJ._FileFaces = [new xJ("right", new eJ.o(1, 0, 0), new eJ.o(0, 0, -1), new eJ.o(0, -1, 0)), new xJ("left", new eJ.o(-1, 0, 0), new eJ.o(0, 0, 1), new eJ.o(0, -1, 0)), new xJ("up", new eJ.o(0, 1, 0), new eJ.o(1, 0, 0), new eJ.o(0, 0, 1)), new xJ("down", new eJ.o(0, -1, 0), new eJ.o(1, 0, 0), new eJ.o(0, 0, -1)), new xJ("front", new eJ.o(0, 0, 1), new eJ.o(1, 0, 0), new eJ.o(0, -1, 0)), new xJ("back", new eJ.o(0, 0, -1), new eJ.o(-1, 0, 0), new eJ.o(0, -1, 0))], FJ.MAX_HDRI_VALUE = 4096, FJ.PRESERVE_CLAMPED_COLORS = !1
  },
  54359: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      DDSTools: () => CJ
    });
    var eJ = cJ(38615),
      sJ = cJ(40256),
      nJ = cJ(54367),
      WJ = cJ(42016);
    const PJ = 131072,
      xJ = 131072;

    function FJ(JJ) {
      return JJ.charCodeAt(0) + (JJ.charCodeAt(1) << 8) + (JJ.charCodeAt(2) << 16) + (JJ.charCodeAt(3) << 24)
    }
    const iJ = FJ("DXT1"),
      hJ = FJ("DXT3"),
      SJ = FJ("DXT5"),
      RJ = FJ("DX10");
    class CJ {
      static GetDDSInfo(JJ) {
        const ZJ = new Int32Array(JJ.buffer, JJ.byteOffset, 31),
          cJ = new Int32Array(JJ.buffer, JJ.byteOffset, 35);
        let eJ = 1;
        ZJ[2] & PJ && (eJ = Math.max(1, ZJ[7]));
        const sJ = ZJ[21],
          nJ = sJ === RJ ? cJ[32] : 0;
        let WJ = 0;
        switch (sJ) {
          case 113:
            WJ = 2;
            break;
          case 116:
            WJ = 1;
            break;
          case RJ:
            if (10 === nJ) {
              WJ = 2;
              break
            }
            if (2 === nJ) {
              WJ = 1;
              break
            }
        }
        return {
          width: ZJ[4],
          height: ZJ[3],
          mipmapCount: eJ,
          isFourCC: 4 === (4 & ZJ[20]),
          isRGB: 64 === (64 & ZJ[20]),
          isLuminance: (ZJ[20] & xJ) === xJ,
          isCube: 512 === (512 & ZJ[28]),
          isCompressed: sJ === iJ || sJ === hJ || sJ === SJ,
          dxgiFormat: nJ,
          textureType: WJ
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const PJ = new Float32Array(eJ),
          xJ = new Uint16Array(sJ, cJ);
        let FJ = 0;
        for (let iJ = 0; iJ < ZJ; iJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) {
            const cJ = 4 * (ZJ + iJ * JJ);
            PJ[FJ] = (0, WJ.e)(xJ[cJ]), PJ[FJ + 1] = (0, WJ.e)(xJ[cJ + 1]), PJ[FJ + 2] = (0, WJ.e)(xJ[cJ + 2]), CJ.StoreLODInAlphaChannel ? PJ[FJ + 3] = nJ : PJ[FJ + 3] = (0, WJ.e)(xJ[cJ + 3]), FJ += 4
          }
        return PJ
      }
      static _GetHalfFloatRGBAArrayBuffer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (CJ.StoreLODInAlphaChannel) {
          const PJ = new Uint16Array(eJ),
            xJ = new Uint16Array(sJ, cJ);
          let FJ = 0;
          for (let cJ = 0; cJ < ZJ; cJ++)
            for (let ZJ = 0; ZJ < JJ; ZJ++) {
              const eJ = 4 * (ZJ + cJ * JJ);
              PJ[FJ] = xJ[eJ], PJ[FJ + 1] = xJ[eJ + 1], PJ[FJ + 2] = xJ[eJ + 2], PJ[FJ + 3] = (0, WJ.i)(nJ), FJ += 4
            }
          return PJ
        }
        return new Uint16Array(sJ, cJ, eJ)
      }
      static _GetFloatRGBAArrayBuffer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (CJ.StoreLODInAlphaChannel) {
          const WJ = new Float32Array(eJ),
            PJ = new Float32Array(sJ, cJ);
          let xJ = 0;
          for (let cJ = 0; cJ < ZJ; cJ++)
            for (let ZJ = 0; ZJ < JJ; ZJ++) {
              const eJ = 4 * (ZJ + cJ * JJ);
              WJ[xJ] = PJ[eJ], WJ[xJ + 1] = PJ[eJ + 1], WJ[xJ + 2] = PJ[eJ + 2], WJ[xJ + 3] = nJ, xJ += 4
            }
          return WJ
        }
        return new Float32Array(sJ, cJ, eJ)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const PJ = new Uint16Array(eJ),
          xJ = new Float32Array(sJ, cJ);
        let FJ = 0;
        for (let iJ = 0; iJ < ZJ; iJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) PJ[FJ] = (0, WJ.i)(xJ[FJ]), PJ[FJ + 1] = (0, WJ.i)(xJ[FJ + 1]), PJ[FJ + 2] = (0, WJ.i)(xJ[FJ + 2]), CJ.StoreLODInAlphaChannel ? PJ[FJ + 3] = (0, WJ.i)(nJ) : PJ[FJ + 3] = (0, WJ.i)(xJ[FJ + 3]), FJ += 4;
        return PJ
      }
      static _GetFloatAsUIntRGBAArrayBuffer(JJ, ZJ, cJ, sJ, nJ, WJ) {
        const PJ = new Uint8Array(sJ),
          xJ = new Float32Array(nJ, cJ);
        let FJ = 0;
        for (let iJ = 0; iJ < ZJ; iJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) {
            const cJ = 4 * (ZJ + iJ * JJ);
            PJ[FJ] = 255 * (0, eJ.Clamp)(xJ[cJ]), PJ[FJ + 1] = 255 * (0, eJ.Clamp)(xJ[cJ + 1]), PJ[FJ + 2] = 255 * (0, eJ.Clamp)(xJ[cJ + 2]), CJ.StoreLODInAlphaChannel ? PJ[FJ + 3] = WJ : PJ[FJ + 3] = 255 * (0, eJ.Clamp)(xJ[cJ + 3]), FJ += 4
          }
        return PJ
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(JJ, ZJ, cJ, sJ, nJ, PJ) {
        const xJ = new Uint8Array(sJ),
          FJ = new Uint16Array(nJ, cJ);
        let iJ = 0;
        for (let hJ = 0; hJ < ZJ; hJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) {
            const cJ = 4 * (ZJ + hJ * JJ);
            xJ[iJ] = 255 * (0, eJ.Clamp)((0, WJ.e)(FJ[cJ])), xJ[iJ + 1] = 255 * (0, eJ.Clamp)((0, WJ.e)(FJ[cJ + 1])), xJ[iJ + 2] = 255 * (0, eJ.Clamp)((0, WJ.e)(FJ[cJ + 2])), CJ.StoreLODInAlphaChannel ? xJ[iJ + 3] = PJ : xJ[iJ + 3] = 255 * (0, eJ.Clamp)((0, WJ.e)(FJ[cJ + 3])), iJ += 4
          }
        return xJ
      }
      static _GetRGBAArrayBuffer(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = new Uint8Array(eJ),
          iJ = new Uint8Array(sJ, cJ);
        let hJ = 0;
        for (let SJ = 0; SJ < ZJ; SJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) {
            const cJ = 4 * (ZJ + SJ * JJ);
            FJ[hJ] = iJ[cJ + nJ], FJ[hJ + 1] = iJ[cJ + WJ], FJ[hJ + 2] = iJ[cJ + PJ], FJ[hJ + 3] = iJ[cJ + xJ], hJ += 4
          }
        return FJ
      }
      static _ExtractLongWordOrder(JJ) {
        return 0 === JJ || 255 === JJ || -16777216 === JJ ? 0 : 1 + CJ._ExtractLongWordOrder(JJ >> 8)
      }
      static _GetRGBArrayBuffer(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = new Uint8Array(eJ),
          FJ = new Uint8Array(sJ, cJ);
        let iJ = 0;
        for (let hJ = 0; hJ < ZJ; hJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) {
            const cJ = 3 * (ZJ + hJ * JJ);
            xJ[iJ] = FJ[cJ + nJ], xJ[iJ + 1] = FJ[cJ + WJ], xJ[iJ + 2] = FJ[cJ + PJ], iJ += 3
          }
        return xJ
      }
      static _GetLuminanceArrayBuffer(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = new Uint8Array(eJ),
          WJ = new Uint8Array(sJ, cJ);
        let PJ = 0;
        for (let xJ = 0; xJ < ZJ; xJ++)
          for (let ZJ = 0; ZJ < JJ; ZJ++) {
            const cJ = ZJ + xJ * JJ;
            nJ[PJ] = WJ[cJ], PJ++
          }
        return nJ
      }
      static UploadDDSLevels(JJ, ZJ, cJ, eJ, WJ, xJ) {
        let FJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          tJ = arguments.length > 7 ? arguments[7] : void 0,
          gJ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          pJ = null;
        eJ.sphericalPolynomial && (pJ = []);
        const qJ = !!JJ.getCaps().s3tc;
        ZJ.generateMipMaps = WJ;
        const jJ = new Int32Array(cJ.buffer, cJ.byteOffset, 31);
        let IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ = 0,
          vJ = 0,
          zJ = 1;
        if (542327876 !== jJ[0]) return void sJ.b.Error("Invalid magic number in DDS header");
        if (!eJ.isFourCC && !eJ.isRGB && !eJ.isLuminance) return void sJ.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (eJ.isCompressed && !qJ) return void sJ.b.Error("Compressed textures are not supported on this platform.");
        let QJ = jJ[22];
        AJ = jJ[1] + 4;
        let VJ = !1;
        if (eJ.isFourCC) switch (IJ = jJ[21], IJ) {
          case iJ:
            zJ = 8, vJ = 33777;
            break;
          case hJ:
            zJ = 16, vJ = 33778;
            break;
          case SJ:
            zJ = 16, vJ = 33779;
            break;
          case 113:
            VJ = !0, QJ = 64;
            break;
          case 116:
            VJ = !0, QJ = 128;
            break;
          case RJ: {
            AJ += 20;
            let JJ = !1;
            switch (eJ.dxgiFormat) {
              case 10:
                VJ = !0, QJ = 64, JJ = !0;
                break;
              case 2:
                VJ = !0, QJ = 128, JJ = !0;
                break;
              case 88:
                eJ.isRGB = !0, eJ.isFourCC = !1, QJ = 32, JJ = !0
            }
            if (JJ) break
          }
          default:
            return void sJ.b.Error(["Unsupported FourCC code:", (GJ = IJ, String.fromCharCode(255 & GJ, GJ >> 8 & 255, GJ >> 16 & 255, GJ >> 24 & 255))])
        }
        var GJ;
        const kJ = CJ._ExtractLongWordOrder(jJ[23]),
          dJ = CJ._ExtractLongWordOrder(jJ[24]),
          MJ = CJ._ExtractLongWordOrder(jJ[25]),
          YJ = CJ._ExtractLongWordOrder(jJ[26]);
        VJ && (vJ = JJ._getRGBABufferInternalSizedFormat(eJ.textureType)), EJ = 1, jJ[2] & PJ && !1 !== WJ && (EJ = Math.max(1, jJ[7]));
        const uJ = tJ || 0,
          OJ = JJ.getCaps();
        for (let sJ = uJ; sJ < xJ; sJ++) {
          for (wJ = jJ[4], LJ = jJ[3], HJ = 0; HJ < EJ; ++HJ) {
            if (-1 === FJ || FJ === HJ) {
              const nJ = -1 === FJ ? HJ : 0;
              if (!eJ.isCompressed && eJ.isFourCC) {
                ZJ.format = 5, aJ = wJ * LJ * 4;
                let eJ = null;
                if (JJ._badOS || JJ._badDesktopOS || !OJ.textureHalfFloat && !OJ.textureFloat) 128 === QJ ? (eJ = CJ._GetFloatAsUIntRGBAArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, nJ), pJ && 0 == nJ && pJ.push(CJ._GetFloatRGBAArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, nJ))) : 64 === QJ && (eJ = CJ._GetHalfFloatAsUIntRGBAArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, nJ), pJ && 0 == nJ && pJ.push(CJ._GetHalfFloatAsFloatRGBAArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, nJ))), ZJ.type = 0;
                else {
                  const JJ = OJ.textureFloat && (gJ && OJ.textureFloatLinearFiltering || !gJ),
                    sJ = OJ.textureHalfFloat && (gJ && OJ.textureHalfFloatLinearFiltering || !gJ),
                    WJ = (128 === QJ || 64 === QJ && !sJ) && JJ ? 1 : (64 === QJ || 128 === QJ && !JJ) && sJ ? 2 : 0;
                  let PJ, xJ = null;
                  if (128 === QJ) switch (WJ) {
                    case 1:
                      PJ = CJ._GetFloatRGBAArrayBuffer, xJ = null;
                      break;
                    case 2:
                      PJ = CJ._GetFloatAsHalfFloatRGBAArrayBuffer, xJ = CJ._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      PJ = CJ._GetFloatAsUIntRGBAArrayBuffer, xJ = CJ._GetFloatRGBAArrayBuffer
                  } else switch (WJ) {
                    case 1:
                      PJ = CJ._GetHalfFloatAsFloatRGBAArrayBuffer, xJ = null;
                      break;
                    case 2:
                      PJ = CJ._GetHalfFloatRGBAArrayBuffer, xJ = CJ._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      PJ = CJ._GetHalfFloatAsUIntRGBAArrayBuffer, xJ = CJ._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  ZJ.type = WJ, eJ = PJ(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, nJ), pJ && 0 == nJ && pJ.push(xJ ? xJ(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, nJ) : eJ)
                }
                eJ && JJ._uploadDataToTextureDirectly(ZJ, eJ, sJ, nJ)
              } else if (eJ.isRGB) ZJ.type = 0, 24 === QJ ? (ZJ.format = 4, aJ = wJ * LJ * 3, bJ = CJ._GetRGBArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, kJ, dJ, MJ), JJ._uploadDataToTextureDirectly(ZJ, bJ, sJ, nJ)) : (ZJ.format = 5, aJ = wJ * LJ * 4, bJ = CJ._GetRGBAArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer, kJ, dJ, MJ, YJ), JJ._uploadDataToTextureDirectly(ZJ, bJ, sJ, nJ));
              else if (eJ.isLuminance) {
                const eJ = JJ._getUnpackAlignement(),
                  WJ = wJ;
                aJ = Math.floor((wJ + eJ - 1) / eJ) * eJ * (LJ - 1) + WJ, bJ = CJ._GetLuminanceArrayBuffer(wJ, LJ, cJ.byteOffset + AJ, aJ, cJ.buffer), ZJ.format = 1, ZJ.type = 0, JJ._uploadDataToTextureDirectly(ZJ, bJ, sJ, nJ)
              } else aJ = Math.max(4, wJ) / 4 * Math.max(4, LJ) / 4 * zJ, bJ = new Uint8Array(cJ.buffer, cJ.byteOffset + AJ, aJ), ZJ.type = 0, JJ._uploadCompressedDataToTextureDirectly(ZJ, vJ, wJ, LJ, bJ, sJ, nJ)
            }
            AJ += QJ ? wJ * LJ * (QJ / 8) : aJ, wJ *= .5, LJ *= .5, wJ = Math.max(1, wJ), LJ = Math.max(1, LJ)
          }
          if (void 0 !== tJ) break
        }
        pJ && pJ.length > 0 ? eJ.sphericalPolynomial = nJ.e.ConvertCubeMapToSphericalPolynomial({
          size: jJ[4],
          right: pJ[0],
          left: pJ[1],
          up: pJ[2],
          down: pJ[3],
          front: pJ[4],
          back: pJ[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : eJ.sphericalPolynomial = void 0
      }
    }
    CJ.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);