export const id = 626;
export const ids = [625, 626];
export const modules = {
  54173: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _DDSTextureLoader: () => nX
    });
    var fX = CX(41958),
      aX = CX(54155);
    class nX {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(XX, RX, CX, nX) {
        const AX = RX.gG();
        let oX, iX = !1,
          LX = 1e3;
        if (Array.isArray(XX))
          for (let fX = 0; fX < XX.length; fX++) {
            const CX = XX[fX];
            oX = aX.DDSTools.GetDDSInfo(CX), RX.width = oX.width, RX.height = oX.height, iX = (oX.isRGB || oX.isLuminance || oX.mipmapCount > 1) && RX.generateMipMaps, AX._unpackFlipY(oX.isCompressed), aX.DDSTools.UploadDDSLevels(AX, RX, CX, oX, iX, 6, -1, fX), oX.isFourCC || 1 !== oX.mipmapCount ? LX = oX.mipmapCount - 1 : AX.generateMipMapsForCubemap(RX)
          } else {
            const nX = XX;
            oX = aX.DDSTools.GetDDSInfo(nX), RX.width = oX.width, RX.height = oX.height, CX && (oX.sphericalPolynomial = new fX.c), iX = (oX.isRGB || oX.isLuminance || oX.mipmapCount > 1) && RX.generateMipMaps, AX._unpackFlipY(oX.isCompressed), aX.DDSTools.UploadDDSLevels(AX, RX, nX, oX, iX, 6), oX.isFourCC || 1 !== oX.mipmapCount ? LX = oX.mipmapCount - 1 : AX.generateMipMapsForCubemap(RX, !1)
          }
        AX._setCubeMapTextureParams(RX, iX, LX), RX.isReady = !0, RX.onLoadedObservable.notifyObservers(RX), RX.onLoadedObservable.clear(), nX && nX({
          isDDS: !0,
          width: RX.width,
          info: oX,
          data: XX,
          texture: RX
        })
      }
      loadData(XX, RX, CX) {
        const fX = aX.DDSTools.GetDDSInfo(XX),
          nX = (fX.isRGB || fX.isLuminance || fX.mipmapCount > 1) && RX.generateMipMaps && Math.max(fX.width, fX.height) >> fX.mipmapCount - 1 === 1;
        CX(fX.width, fX.height, nX, fX.isFourCC, (() => {
          aX.DDSTools.UploadDDSLevels(RX.gG(), RX, XX, fX, nX, 1)
        }))
      }
    }
  },
  54158: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(41958),
      AX = CX(38552),
      oX = CX(38664);
    class iX {
      constructor(XX, RX, CX, fX) {
        this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
      }
    }
    class LX {
      static _NearestPow2Floor(XX) {
        return XX <= 1 ? 1 : 1 << Math.floor(Math.log2(XX))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(XX) {
        if (!XX.isCube) return null;
        XX.Bx()?.gG().flushFramebuffer();
        const RX = XX.getSize().width,
          CX = XX._sphericalPolynomialTargetSize,
          fX = CX > 0 ? this._NearestPow2Floor(CX) : 0,
          aX = !XX.noMipmap && !0 === XX._texture?.generateMipMaps,
          nX = fX > 0 && fX < RX && aX,
          AX = nX ? Math.max(0, Math.round(Math.log2(RX / fX))) : 0,
          oX = nX ? Math.max(1, Math.floor(RX / Math.pow(2, AX))) : RX,
          iX = XX.readPixels(0, AX, void 0, !1),
          LX = XX.readPixels(1, AX, void 0, !1);
        let cX, dX;
        XX.isRenderTarget ? (cX = XX.readPixels(3, AX, void 0, !1), dX = XX.readPixels(2, AX, void 0, !1)) : (cX = XX.readPixels(2, AX, void 0, !1), dX = XX.readPixels(3, AX, void 0, !1));
        const hX = XX.readPixels(4, AX, void 0, !1),
          PX = XX.readPixels(5, AX, void 0, !1),
          GX = XX.gammaSpace,
          NX = fX > 0 && fX < RX && !nX;
        return new Promise((XX => {
          Promise.all([LX, iX, cX, dX, hX, PX]).then((CX => {
            let [aX, nX, AX, iX, LX, cX] = CX, dX = oX;
            if (NX) {
              const XX = 4;
              aX = this._DownsampleFace(aX, RX, fX, XX), nX = this._DownsampleFace(nX, RX, fX, XX), AX = this._DownsampleFace(AX, RX, fX, XX), iX = this._DownsampleFace(iX, RX, fX, XX), LX = this._DownsampleFace(LX, RX, fX, XX), cX = this._DownsampleFace(cX, RX, fX, XX), dX = fX
            }
            const hX = {
              size: dX,
              right: nX,
              left: aX,
              up: AX,
              down: iX,
              front: LX,
              back: cX,
              format: 5,
              type: aX instanceof Float32Array ? 1 : 0,
              gammaSpace: GX
            };
            XX(this.ConvertCubeMapToSphericalPolynomial(hX))
          }))
        }))
      }
      static _AreaElement(XX, RX) {
        return Math.atan2(XX * RX, Math.sqrt(XX * XX + RX * RX + 1))
      }
      static _DownsampleFace(XX, RX, CX, fX) {
        const aX = XX instanceof Float32Array ? XX : Float32Array.from(XX),
          nX = CX * CX * fX,
          AX = new Float32Array(nX),
          oX = RX / CX,
          iX = 1 / (oX * oX);
        for (let cX = 0; cX < CX; cX++) {
          const XX = Math.floor(cX * oX),
            nX = Math.floor((cX + 1) * oX);
          for (let LX = 0; LX < CX; LX++) {
            const dX = Math.floor(LX * oX),
              hX = Math.floor((LX + 1) * oX),
              PX = (cX * CX + LX) * fX;
            for (let CX = 0; CX < fX; CX++) {
              let oX = 0;
              for (let AX = XX; AX < nX; AX++)
                for (let XX = dX; XX < hX; XX++) oX += aX[(AX * RX + XX) * fX + CX];
              AX[PX + CX] = oX * iX
            }
          }
        }
        if (XX instanceof Float32Array) return AX;
        const LX = new(0, XX.constructor)(nX);
        for (let cX = 0; cX < nX; cX++) LX[cX] = AX[cX] + .5 | 0;
        return LX
      }
      static ConvertCubeMapToSphericalPolynomial(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = RX > 0 ? this._NearestPow2Floor(RX) : 0;
        if (CX > 0 && XX.size > CX) {
          const RX = 5 === XX.format ? 4 : 3,
            fX = ["right", "left", "up", "down", "front", "back"],
            aX = {};
          for (const nX of fX) aX[nX] = this._DownsampleFace(XX[nX], XX.size, CX, RX);
          XX = {
            ...XX,
            ...aX,
            size: CX
          }
        }
        const fX = new nX.b;
        let iX = 0;
        const LX = 2 / XX.size,
          cX = LX,
          dX = .5 * LX,
          hX = dX - 1;
        for (let nX = 0; nX < 6; nX++) {
          const RX = this._FileFaces[nX],
            CX = XX[RX.name];
          let PX = hX;
          const GX = 5 === XX.format ? 4 : 3;
          for (let nX = 0; nX < XX.size; nX++) {
            let NX = hX;
            for (let cX = 0; cX < XX.size; cX++) {
              const hX = RX.worldAxisForFileX.scale(NX).add(RX.worldAxisForFileY.scale(PX)).add(RX.worldAxisForNormal);
              hX.normalize();
              const eX = this._AreaElement(NX - dX, PX - dX) - this._AreaElement(NX - dX, PX + dX) - this._AreaElement(NX + dX, PX - dX) + this._AreaElement(NX + dX, PX + dX);
              let bX = CX[nX * XX.size * GX + cX * GX + 0],
                QX = CX[nX * XX.size * GX + cX * GX + 1],
                TX = CX[nX * XX.size * GX + cX * GX + 2];
              isNaN(bX) && (bX = 0), isNaN(QX) && (QX = 0), isNaN(TX) && (TX = 0), 0 === XX.type && (bX /= 255, QX /= 255, TX /= 255), XX.gammaSpace && (bX = Math.pow((0, aX.Clamp)(bX), AX.f), QX = Math.pow((0, aX.Clamp)(QX), AX.f), TX = Math.pow((0, aX.Clamp)(TX), AX.f));
              const uX = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const XX = Math.max(bX, QX, TX);
                if (XX > uX) {
                  const RX = uX / XX;
                  bX *= RX, QX *= RX, TX *= RX
                }
              } else bX = (0, aX.Clamp)(bX, 0, uX), QX = (0, aX.Clamp)(QX, 0, uX), TX = (0, aX.Clamp)(TX, 0, uX);
              const jX = new oX.b(bX, QX, TX);
              fX.addLight(hX, jX, eX), iX += eX, NX += LX
            }
            PX += cX
          }
        }
        const PX = 6 * (4 * Math.PI) / 6 / iX;
        return fX.scaleInPlace(PX), fX.convertIncidentRadianceToIrradiance(), fX.convertIrradianceToLambertianRadiance(), nX.c.FromHarmonics(fX)
      }
    }
    LX._FileFaces = [new iX("right", new fX.r(1, 0, 0), new fX.r(0, 0, -1), new fX.r(0, -1, 0)), new iX("left", new fX.r(-1, 0, 0), new fX.r(0, 0, 1), new fX.r(0, -1, 0)), new iX("up", new fX.r(0, 1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, 1)), new iX("down", new fX.r(0, -1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, -1)), new iX("front", new fX.r(0, 0, 1), new fX.r(1, 0, 0), new fX.r(0, -1, 0)), new iX("back", new fX.r(0, 0, -1), new fX.r(-1, 0, 0), new fX.r(0, -1, 0))], LX.MAX_HDRI_VALUE = 4096, LX.PRESERVE_CLAMPED_COLORS = !1
  },
  54155: (XX, RX, CX) => {
    CX.d(RX, {
      DDSTools: () => GX
    });
    var fX = CX(38584),
      aX = CX(40278),
      nX = CX(54158),
      AX = CX(42047);
    const oX = 131072,
      iX = 131072;

    function LX(XX) {
      return XX.charCodeAt(0) + (XX.charCodeAt(1) << 8) + (XX.charCodeAt(2) << 16) + (XX.charCodeAt(3) << 24)
    }
    const cX = LX("DXT1"),
      dX = LX("DXT3"),
      hX = LX("DXT5"),
      PX = LX("DX10");
    class GX {
      static GetDDSInfo(XX) {
        const RX = new Int32Array(XX.buffer, XX.byteOffset, 31),
          CX = new Int32Array(XX.buffer, XX.byteOffset, 35);
        let fX = 1;
        RX[2] & oX && (fX = Math.max(1, RX[7]));
        const aX = RX[21],
          nX = aX === PX ? CX[32] : 0;
        let AX = 0;
        switch (aX) {
          case 113:
            AX = 2;
            break;
          case 116:
            AX = 1;
            break;
          case PX:
            if (10 === nX) {
              AX = 2;
              break
            }
            if (2 === nX) {
              AX = 1;
              break
            }
        }
        return {
          width: RX[4],
          height: RX[3],
          mipmapCount: fX,
          isFourCC: 4 === (4 & RX[20]),
          isRGB: 64 === (64 & RX[20]),
          isLuminance: (RX[20] & iX) === iX,
          isCube: 512 === (512 & RX[28]),
          isCompressed: aX === cX || aX === dX || aX === hX,
          dxgiFormat: nX,
          textureType: AX
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(XX, RX, CX, fX, aX, nX) {
        const oX = new Float32Array(fX),
          iX = new Uint16Array(aX, CX);
        let LX = 0;
        for (let cX = 0; cX < RX; cX++)
          for (let RX = 0; RX < XX; RX++) {
            const CX = 4 * (RX + cX * XX);
            oX[LX] = (0, AX.c)(iX[CX]), oX[LX + 1] = (0, AX.c)(iX[CX + 1]), oX[LX + 2] = (0, AX.c)(iX[CX + 2]), GX.StoreLODInAlphaChannel ? oX[LX + 3] = nX : oX[LX + 3] = (0, AX.c)(iX[CX + 3]), LX += 4
          }
        return oX
      }
      static _GetHalfFloatRGBAArrayBuffer(XX, RX, CX, fX, aX, nX) {
        if (GX.StoreLODInAlphaChannel) {
          const oX = new Uint16Array(fX),
            iX = new Uint16Array(aX, CX);
          let LX = 0;
          for (let CX = 0; CX < RX; CX++)
            for (let RX = 0; RX < XX; RX++) {
              const fX = 4 * (RX + CX * XX);
              oX[LX] = iX[fX], oX[LX + 1] = iX[fX + 1], oX[LX + 2] = iX[fX + 2], oX[LX + 3] = (0, AX.h)(nX), LX += 4
            }
          return oX
        }
        return new Uint16Array(aX, CX, fX)
      }
      static _GetFloatRGBAArrayBuffer(XX, RX, CX, fX, aX, nX) {
        if (GX.StoreLODInAlphaChannel) {
          const AX = new Float32Array(fX),
            oX = new Float32Array(aX, CX);
          let iX = 0;
          for (let CX = 0; CX < RX; CX++)
            for (let RX = 0; RX < XX; RX++) {
              const fX = 4 * (RX + CX * XX);
              AX[iX] = oX[fX], AX[iX + 1] = oX[fX + 1], AX[iX + 2] = oX[fX + 2], AX[iX + 3] = nX, iX += 4
            }
          return AX
        }
        return new Float32Array(aX, CX, fX)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(XX, RX, CX, fX, aX, nX) {
        const oX = new Uint16Array(fX),
          iX = new Float32Array(aX, CX);
        let LX = 0;
        for (let cX = 0; cX < RX; cX++)
          for (let RX = 0; RX < XX; RX++) oX[LX] = (0, AX.h)(iX[LX]), oX[LX + 1] = (0, AX.h)(iX[LX + 1]), oX[LX + 2] = (0, AX.h)(iX[LX + 2]), GX.StoreLODInAlphaChannel ? oX[LX + 3] = (0, AX.h)(nX) : oX[LX + 3] = (0, AX.h)(iX[LX + 3]), LX += 4;
        return oX
      }
      static _GetFloatAsUIntRGBAArrayBuffer(XX, RX, CX, aX, nX, AX) {
        const oX = new Uint8Array(aX),
          iX = new Float32Array(nX, CX);
        let LX = 0;
        for (let cX = 0; cX < RX; cX++)
          for (let RX = 0; RX < XX; RX++) {
            const CX = 4 * (RX + cX * XX);
            oX[LX] = 255 * (0, fX.Clamp)(iX[CX]), oX[LX + 1] = 255 * (0, fX.Clamp)(iX[CX + 1]), oX[LX + 2] = 255 * (0, fX.Clamp)(iX[CX + 2]), GX.StoreLODInAlphaChannel ? oX[LX + 3] = AX : oX[LX + 3] = 255 * (0, fX.Clamp)(iX[CX + 3]), LX += 4
          }
        return oX
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(XX, RX, CX, aX, nX, oX) {
        const iX = new Uint8Array(aX),
          LX = new Uint16Array(nX, CX);
        let cX = 0;
        for (let dX = 0; dX < RX; dX++)
          for (let RX = 0; RX < XX; RX++) {
            const CX = 4 * (RX + dX * XX);
            iX[cX] = 255 * (0, fX.Clamp)((0, AX.c)(LX[CX])), iX[cX + 1] = 255 * (0, fX.Clamp)((0, AX.c)(LX[CX + 1])), iX[cX + 2] = 255 * (0, fX.Clamp)((0, AX.c)(LX[CX + 2])), GX.StoreLODInAlphaChannel ? iX[cX + 3] = oX : iX[cX + 3] = 255 * (0, fX.Clamp)((0, AX.c)(LX[CX + 3])), cX += 4
          }
        return iX
      }
      static _GetRGBAArrayBuffer(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = new Uint8Array(fX),
          cX = new Uint8Array(aX, CX);
        let dX = 0;
        for (let hX = 0; hX < RX; hX++)
          for (let RX = 0; RX < XX; RX++) {
            const CX = 4 * (RX + hX * XX);
            LX[dX] = cX[CX + nX], LX[dX + 1] = cX[CX + AX], LX[dX + 2] = cX[CX + oX], LX[dX + 3] = cX[CX + iX], dX += 4
          }
        return LX
      }
      static _ExtractLongWordOrder(XX) {
        return 0 === XX || 255 === XX || -16777216 === XX ? 0 : 1 + GX._ExtractLongWordOrder(XX >> 8)
      }
      static _GetRGBArrayBuffer(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = new Uint8Array(fX),
          LX = new Uint8Array(aX, CX);
        let cX = 0;
        for (let dX = 0; dX < RX; dX++)
          for (let RX = 0; RX < XX; RX++) {
            const CX = 3 * (RX + dX * XX);
            iX[cX] = LX[CX + nX], iX[cX + 1] = LX[CX + AX], iX[cX + 2] = LX[CX + oX], cX += 3
          }
        return iX
      }
      static _GetLuminanceArrayBuffer(XX, RX, CX, fX, aX) {
        const nX = new Uint8Array(fX),
          AX = new Uint8Array(aX, CX);
        let oX = 0;
        for (let iX = 0; iX < RX; iX++)
          for (let RX = 0; RX < XX; RX++) {
            const CX = RX + iX * XX;
            nX[oX] = AX[CX], oX++
          }
        return nX
      }
      static UploadDDSLevels(XX, RX, CX, fX, AX, iX) {
        let LX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          NX = arguments.length > 7 ? arguments[7] : void 0,
          eX = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          bX = null;
        fX.sphericalPolynomial && (bX = []);
        const QX = !!XX.getCaps().s3tc;
        RX.generateMipMaps = AX;
        const TX = new Int32Array(CX.buffer, CX.byteOffset, 31);
        let uX, jX, SX, zX, WX, ZX, JX, pX = 0,
          BX = 0,
          VX = 1;
        if (542327876 !== TX[0]) return void aX.e.Error("Invalid magic number in DDS header");
        if (!fX.isFourCC && !fX.isRGB && !fX.isLuminance) return void aX.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (fX.isCompressed && !QX) return void aX.e.Error("Compressed textures are not supported on this platform.");
        let MX = TX[22];
        zX = TX[1] + 4;
        let UX = !1;
        if (fX.isFourCC) switch (uX = TX[21], uX) {
          case cX:
            VX = 8, BX = 33777;
            break;
          case dX:
            VX = 16, BX = 33778;
            break;
          case hX:
            VX = 16, BX = 33779;
            break;
          case 113:
            UX = !0, MX = 64;
            break;
          case 116:
            UX = !0, MX = 128;
            break;
          case PX: {
            zX += 20;
            let XX = !1;
            switch (fX.dxgiFormat) {
              case 10:
                UX = !0, MX = 64, XX = !0;
                break;
              case 2:
                UX = !0, MX = 128, XX = !0;
                break;
              case 88:
                fX.isRGB = !0, fX.isFourCC = !1, MX = 32, XX = !0
            }
            if (XX) break
          }
          default:
            return void aX.e.Error(["Unsupported FourCC code:", (FX = uX, String.fromCharCode(255 & FX, FX >> 8 & 255, FX >> 16 & 255, FX >> 24 & 255))])
        }
        var FX;
        const xX = GX._ExtractLongWordOrder(TX[23]),
          yX = GX._ExtractLongWordOrder(TX[24]),
          kX = GX._ExtractLongWordOrder(TX[25]),
          mX = GX._ExtractLongWordOrder(TX[26]);
        UX && (BX = XX._getRGBABufferInternalSizedFormat(fX.textureType)), ZX = 1, TX[2] & oX && !1 !== AX && (ZX = Math.max(1, TX[7]));
        const vX = NX || 0,
          KX = XX.getCaps();
        for (let aX = vX; aX < iX; aX++) {
          for (jX = TX[4], SX = TX[3], JX = 0; JX < ZX; ++JX) {
            if (-1 === LX || LX === JX) {
              const nX = -1 === LX ? JX : 0;
              if (!fX.isCompressed && fX.isFourCC) {
                RX.format = 5, pX = jX * SX * 4;
                let fX = null;
                if (XX._badOS || XX._badDesktopOS || !KX.textureHalfFloat && !KX.textureFloat) 128 === MX ? (fX = GX._GetFloatAsUIntRGBAArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer, nX), bX && 0 == nX && bX.push(GX._GetFloatRGBAArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer, nX))) : 64 === MX && (fX = GX._GetHalfFloatAsUIntRGBAArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer, nX), bX && 0 == nX && bX.push(GX._GetHalfFloatAsFloatRGBAArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer, nX))), RX.type = 0;
                else {
                  const XX = KX.textureFloat && (eX && KX.textureFloatLinearFiltering || !eX),
                    aX = KX.textureHalfFloat && (eX && KX.textureHalfFloatLinearFiltering || !eX),
                    AX = (128 === MX || 64 === MX && !aX) && XX ? 1 : (64 === MX || 128 === MX && !XX) && aX ? 2 : 0;
                  let oX, iX = null;
                  if (128 === MX) switch (AX) {
                    case 1:
                      oX = GX._GetFloatRGBAArrayBuffer, iX = null;
                      break;
                    case 2:
                      oX = GX._GetFloatAsHalfFloatRGBAArrayBuffer, iX = GX._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      oX = GX._GetFloatAsUIntRGBAArrayBuffer, iX = GX._GetFloatRGBAArrayBuffer
                  } else switch (AX) {
                    case 1:
                      oX = GX._GetHalfFloatAsFloatRGBAArrayBuffer, iX = null;
                      break;
                    case 2:
                      oX = GX._GetHalfFloatRGBAArrayBuffer, iX = GX._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      oX = GX._GetHalfFloatAsUIntRGBAArrayBuffer, iX = GX._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  RX.type = AX, fX = oX(jX, SX, CX.byteOffset + zX, pX, CX.buffer, nX), bX && 0 == nX && bX.push(iX ? iX(jX, SX, CX.byteOffset + zX, pX, CX.buffer, nX) : fX)
                }
                fX && XX._uploadDataToTextureDirectly(RX, fX, aX, nX)
              } else if (fX.isRGB) RX.type = 0, 24 === MX ? (RX.format = 4, pX = jX * SX * 3, WX = GX._GetRGBArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer, xX, yX, kX), XX._uploadDataToTextureDirectly(RX, WX, aX, nX)) : (RX.format = 5, pX = jX * SX * 4, WX = GX._GetRGBAArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer, xX, yX, kX, mX), XX._uploadDataToTextureDirectly(RX, WX, aX, nX));
              else if (fX.isLuminance) {
                const fX = XX._getUnpackAlignement(),
                  AX = jX;
                pX = Math.floor((jX + fX - 1) / fX) * fX * (SX - 1) + AX, WX = GX._GetLuminanceArrayBuffer(jX, SX, CX.byteOffset + zX, pX, CX.buffer), RX.format = 1, RX.type = 0, XX._uploadDataToTextureDirectly(RX, WX, aX, nX)
              } else pX = Math.max(4, jX) / 4 * Math.max(4, SX) / 4 * VX, WX = new Uint8Array(CX.buffer, CX.byteOffset + zX, pX), RX.type = 0, XX._uploadCompressedDataToTextureDirectly(RX, BX, jX, SX, WX, aX, nX)
            }
            zX += MX ? jX * SX * (MX / 8) : pX, jX *= .5, SX *= .5, jX = Math.max(1, jX), SX = Math.max(1, SX)
          }
          if (void 0 !== NX) break
        }
        bX && bX.length > 0 ? fX.sphericalPolynomial = nX.d.ConvertCubeMapToSphericalPolynomial({
          size: TX[4],
          right: bX[0],
          left: bX[1],
          up: bX[2],
          down: bX[3],
          front: bX[4],
          back: bX[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : fX.sphericalPolynomial = void 0
      }
    }
    GX.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);