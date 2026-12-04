export const id = 659;
export const ids = [658, 659];
export const modules = {
  56608: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _DDSTextureLoader: () => AF
    });
    var KF = IF(43446),
      sF = IF(56590);
    class AF {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(FF, cF, IF, AF) {
        const uF = cF.gY();
        let iF, bF = !1,
          oF = 1e3;
        if (Array.isArray(FF))
          for (let KF = 0; KF < FF.length; KF++) {
            const IF = FF[KF];
            iF = sF.DDSTools.GetDDSInfo(IF), cF.width = iF.width, cF.height = iF.height, bF = (iF.isRGB || iF.isLuminance || iF.mipmapCount > 1) && cF.generateMipMaps, uF._unpackFlipY(iF.isCompressed), sF.DDSTools.UploadDDSLevels(uF, cF, IF, iF, bF, 6, -1, KF), iF.isFourCC || 1 !== iF.mipmapCount ? oF = iF.mipmapCount - 1 : uF.generateMipMapsForCubemap(cF)
          } else {
            const AF = FF;
            iF = sF.DDSTools.GetDDSInfo(AF), cF.width = iF.width, cF.height = iF.height, IF && (iF.sphericalPolynomial = new KF.f), bF = (iF.isRGB || iF.isLuminance || iF.mipmapCount > 1) && cF.generateMipMaps, uF._unpackFlipY(iF.isCompressed), sF.DDSTools.UploadDDSLevels(uF, cF, AF, iF, bF, 6), iF.isFourCC || 1 !== iF.mipmapCount ? oF = iF.mipmapCount - 1 : uF.generateMipMapsForCubemap(cF, !1)
          }
        uF._setCubeMapTextureParams(cF, bF, oF), cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), AF && AF({
          isDDS: !0,
          width: cF.width,
          info: iF,
          data: FF,
          texture: cF
        })
      }
      loadData(FF, cF, IF) {
        const KF = sF.DDSTools.GetDDSInfo(FF),
          AF = (KF.isRGB || KF.isLuminance || KF.mipmapCount > 1) && cF.generateMipMaps && Math.max(KF.width, KF.height) >> KF.mipmapCount - 1 === 1;
        IF(KF.width, KF.height, AF, KF.isFourCC, (() => {
          sF.DDSTools.UploadDDSLevels(cF.gY(), cF, FF, KF, AF, 1)
        }))
      }
    }
  },
  56596: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(43446),
      uF = IF(40076),
      iF = IF(40184);
    class bF {
      constructor(FF, cF, IF, KF) {
        this.name = FF, this.worldAxisForNormal = cF, this.worldAxisForFileX = IF, this.worldAxisForFileY = KF
      }
    }
    class oF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.vN()?.gY().flushFramebuffer();
        const cF = FF.getSize().width,
          IF = FF._sphericalPolynomialTargetSize,
          KF = IF > 0 ? this._NearestPow2Floor(IF) : 0,
          sF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          AF = KF > 0 && KF < cF && sF,
          uF = AF ? Math.max(0, Math.round(Math.log2(cF / KF))) : 0,
          iF = AF ? Math.max(1, Math.floor(cF / Math.pow(2, uF))) : cF,
          bF = FF.readPixels(0, uF, void 0, !1),
          oF = FF.readPixels(1, uF, void 0, !1);
        let rF, GF;
        FF.isRenderTarget ? (rF = FF.readPixels(3, uF, void 0, !1), GF = FF.readPixels(2, uF, void 0, !1)) : (rF = FF.readPixels(2, uF, void 0, !1), GF = FF.readPixels(3, uF, void 0, !1));
        const kF = FF.readPixels(4, uF, void 0, !1),
          QF = FF.readPixels(5, uF, void 0, !1),
          YF = FF.gammaSpace,
          zF = KF > 0 && KF < cF && !AF;
        return new Promise((FF => {
          Promise.all([oF, bF, rF, GF, kF, QF]).then((IF => {
            let [sF, AF, uF, bF, oF, rF] = IF, GF = iF;
            if (zF) {
              const FF = 4;
              sF = this._DownsampleFace(sF, cF, KF, FF), AF = this._DownsampleFace(AF, cF, KF, FF), uF = this._DownsampleFace(uF, cF, KF, FF), bF = this._DownsampleFace(bF, cF, KF, FF), oF = this._DownsampleFace(oF, cF, KF, FF), rF = this._DownsampleFace(rF, cF, KF, FF), GF = KF
            }
            const kF = {
              size: GF,
              right: AF,
              left: sF,
              up: uF,
              down: bF,
              front: oF,
              back: rF,
              format: 5,
              type: sF instanceof Float32Array ? 1 : 0,
              gammaSpace: YF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(kF))
          }))
        }))
      }
      static _AreaElement(FF, cF) {
        return Math.atan2(FF * cF, Math.sqrt(FF * FF + cF * cF + 1))
      }
      static _DownsampleFace(FF, cF, IF, KF) {
        const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          AF = IF * IF * KF,
          uF = new Float32Array(AF),
          iF = cF / IF,
          bF = 1 / (iF * iF);
        for (let rF = 0; rF < IF; rF++) {
          const FF = Math.floor(rF * iF),
            AF = Math.floor((rF + 1) * iF);
          for (let oF = 0; oF < IF; oF++) {
            const GF = Math.floor(oF * iF),
              kF = Math.floor((oF + 1) * iF),
              QF = (rF * IF + oF) * KF;
            for (let IF = 0; IF < KF; IF++) {
              let iF = 0;
              for (let uF = FF; uF < AF; uF++)
                for (let FF = GF; FF < kF; FF++) iF += sF[(uF * cF + FF) * KF + IF];
              uF[QF + IF] = iF * bF
            }
          }
        }
        if (FF instanceof Float32Array) return uF;
        const oF = new(0, FF.constructor)(AF);
        for (let rF = 0; rF < AF; rF++) oF[rF] = uF[rF] + .5 | 0;
        return oF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = cF > 0 ? this._NearestPow2Floor(cF) : 0;
        if (IF > 0 && FF.size > IF) {
          const cF = 5 === FF.format ? 4 : 3,
            KF = ["right", "left", "up", "down", "front", "back"],
            sF = {};
          for (const AF of KF) sF[AF] = this._DownsampleFace(FF[AF], FF.size, IF, cF);
          FF = {
            ...FF,
            ...sF,
            size: IF
          }
        }
        const KF = new AF.c;
        let bF = 0;
        const oF = 2 / FF.size,
          rF = oF,
          GF = .5 * oF,
          kF = GF - 1;
        for (let AF = 0; AF < 6; AF++) {
          const cF = this._FileFaces[AF],
            IF = FF[cF.name];
          let QF = kF;
          const YF = 5 === FF.format ? 4 : 3;
          for (let AF = 0; AF < FF.size; AF++) {
            let zF = kF;
            for (let rF = 0; rF < FF.size; rF++) {
              const kF = cF.worldAxisForFileX.scale(zF).add(cF.worldAxisForFileY.scale(QF)).add(cF.worldAxisForNormal);
              kF.normalize();
              const BF = this._AreaElement(zF - GF, QF - GF) - this._AreaElement(zF - GF, QF + GF) - this._AreaElement(zF + GF, QF - GF) + this._AreaElement(zF + GF, QF + GF);
              let JF = IF[AF * FF.size * YF + rF * YF + 0],
                SF = IF[AF * FF.size * YF + rF * YF + 1],
                VF = IF[AF * FF.size * YF + rF * YF + 2];
              isNaN(JF) && (JF = 0), isNaN(SF) && (SF = 0), isNaN(VF) && (VF = 0), 0 === FF.type && (JF /= 255, SF /= 255, VF /= 255), FF.gammaSpace && (JF = Math.pow((0, sF.Clamp)(JF), uF.j), SF = Math.pow((0, sF.Clamp)(SF), uF.j), VF = Math.pow((0, sF.Clamp)(VF), uF.j));
              const tF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(JF, SF, VF);
                if (FF > tF) {
                  const cF = tF / FF;
                  JF *= cF, SF *= cF, VF *= cF
                }
              } else JF = (0, sF.Clamp)(JF, 0, tF), SF = (0, sF.Clamp)(SF, 0, tF), VF = (0, sF.Clamp)(VF, 0, tF);
              const RF = new iF.d(JF, SF, VF);
              KF.addLight(kF, RF, BF), bF += BF, zF += oF
            }
            QF += rF
          }
        }
        const QF = 6 * (4 * Math.PI) / 6 / bF;
        return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
      }
    }
    oF._FileFaces = [new bF("right", new KF.o(1, 0, 0), new KF.o(0, 0, -1), new KF.o(0, -1, 0)), new bF("left", new KF.o(-1, 0, 0), new KF.o(0, 0, 1), new KF.o(0, -1, 0)), new bF("up", new KF.o(0, 1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, 1)), new bF("down", new KF.o(0, -1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, -1)), new bF("front", new KF.o(0, 0, 1), new KF.o(1, 0, 0), new KF.o(0, -1, 0)), new bF("back", new KF.o(0, 0, -1), new KF.o(-1, 0, 0), new KF.o(0, -1, 0))], oF.MAX_HDRI_VALUE = 4096, oF.PRESERVE_CLAMPED_COLORS = !1
  },
  56590: (FF, cF, IF) => {
    IF.d(cF, {
      DDSTools: () => YF
    });
    var KF = IF(40104),
      sF = IF(41720),
      AF = IF(56596),
      uF = IF(43529);
    const iF = 131072,
      bF = 131072;

    function oF(FF) {
      return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
    }
    const rF = oF("DXT1"),
      GF = oF("DXT3"),
      kF = oF("DXT5"),
      QF = oF("DX10");
    class YF {
      static GetDDSInfo(FF) {
        const cF = new Int32Array(FF.buffer, FF.byteOffset, 31),
          IF = new Int32Array(FF.buffer, FF.byteOffset, 35);
        let KF = 1;
        cF[2] & iF && (KF = Math.max(1, cF[7]));
        const sF = cF[21],
          AF = sF === QF ? IF[32] : 0;
        let uF = 0;
        switch (sF) {
          case 113:
            uF = 2;
            break;
          case 116:
            uF = 1;
            break;
          case QF:
            if (10 === AF) {
              uF = 2;
              break
            }
            if (2 === AF) {
              uF = 1;
              break
            }
        }
        return {
          width: cF[4],
          height: cF[3],
          mipmapCount: KF,
          isFourCC: 4 === (4 & cF[20]),
          isRGB: 64 === (64 & cF[20]),
          isLuminance: (cF[20] & bF) === bF,
          isCube: 512 === (512 & cF[28]),
          isCompressed: sF === rF || sF === GF || sF === kF,
          dxgiFormat: AF,
          textureType: uF
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
        const iF = new Float32Array(KF),
          bF = new Uint16Array(sF, IF);
        let oF = 0;
        for (let rF = 0; rF < cF; rF++)
          for (let cF = 0; cF < FF; cF++) {
            const IF = 4 * (cF + rF * FF);
            iF[oF] = (0, uF.d)(bF[IF]), iF[oF + 1] = (0, uF.d)(bF[IF + 1]), iF[oF + 2] = (0, uF.d)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = AF : iF[oF + 3] = (0, uF.d)(bF[IF + 3]), oF += 4
          }
        return iF
      }
      static _GetHalfFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
        if (YF.StoreLODInAlphaChannel) {
          const iF = new Uint16Array(KF),
            bF = new Uint16Array(sF, IF);
          let oF = 0;
          for (let IF = 0; IF < cF; IF++)
            for (let cF = 0; cF < FF; cF++) {
              const KF = 4 * (cF + IF * FF);
              iF[oF] = bF[KF], iF[oF + 1] = bF[KF + 1], iF[oF + 2] = bF[KF + 2], iF[oF + 3] = (0, uF.j)(AF), oF += 4
            }
          return iF
        }
        return new Uint16Array(sF, IF, KF)
      }
      static _GetFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
        if (YF.StoreLODInAlphaChannel) {
          const uF = new Float32Array(KF),
            iF = new Float32Array(sF, IF);
          let bF = 0;
          for (let IF = 0; IF < cF; IF++)
            for (let cF = 0; cF < FF; cF++) {
              const KF = 4 * (cF + IF * FF);
              uF[bF] = iF[KF], uF[bF + 1] = iF[KF + 1], uF[bF + 2] = iF[KF + 2], uF[bF + 3] = AF, bF += 4
            }
          return uF
        }
        return new Float32Array(sF, IF, KF)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
        const iF = new Uint16Array(KF),
          bF = new Float32Array(sF, IF);
        let oF = 0;
        for (let rF = 0; rF < cF; rF++)
          for (let cF = 0; cF < FF; cF++) iF[oF] = (0, uF.j)(bF[oF]), iF[oF + 1] = (0, uF.j)(bF[oF + 1]), iF[oF + 2] = (0, uF.j)(bF[oF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = (0, uF.j)(AF) : iF[oF + 3] = (0, uF.j)(bF[oF + 3]), oF += 4;
        return iF
      }
      static _GetFloatAsUIntRGBAArrayBuffer(FF, cF, IF, sF, AF, uF) {
        const iF = new Uint8Array(sF),
          bF = new Float32Array(AF, IF);
        let oF = 0;
        for (let rF = 0; rF < cF; rF++)
          for (let cF = 0; cF < FF; cF++) {
            const IF = 4 * (cF + rF * FF);
            iF[oF] = 255 * (0, KF.Clamp)(bF[IF]), iF[oF + 1] = 255 * (0, KF.Clamp)(bF[IF + 1]), iF[oF + 2] = 255 * (0, KF.Clamp)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = uF : iF[oF + 3] = 255 * (0, KF.Clamp)(bF[IF + 3]), oF += 4
          }
        return iF
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(FF, cF, IF, sF, AF, iF) {
        const bF = new Uint8Array(sF),
          oF = new Uint16Array(AF, IF);
        let rF = 0;
        for (let GF = 0; GF < cF; GF++)
          for (let cF = 0; cF < FF; cF++) {
            const IF = 4 * (cF + GF * FF);
            bF[rF] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF])), bF[rF + 1] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 1])), bF[rF + 2] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 2])), YF.StoreLODInAlphaChannel ? bF[rF + 3] = iF : bF[rF + 3] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 3])), rF += 4
          }
        return bF
      }
      static _GetRGBAArrayBuffer(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = new Uint8Array(KF),
          rF = new Uint8Array(sF, IF);
        let GF = 0;
        for (let kF = 0; kF < cF; kF++)
          for (let cF = 0; cF < FF; cF++) {
            const IF = 4 * (cF + kF * FF);
            oF[GF] = rF[IF + AF], oF[GF + 1] = rF[IF + uF], oF[GF + 2] = rF[IF + iF], oF[GF + 3] = rF[IF + bF], GF += 4
          }
        return oF
      }
      static _ExtractLongWordOrder(FF) {
        return 0 === FF || 255 === FF || -16777216 === FF ? 0 : 1 + YF._ExtractLongWordOrder(FF >> 8)
      }
      static _GetRGBArrayBuffer(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = new Uint8Array(KF),
          oF = new Uint8Array(sF, IF);
        let rF = 0;
        for (let GF = 0; GF < cF; GF++)
          for (let cF = 0; cF < FF; cF++) {
            const IF = 3 * (cF + GF * FF);
            bF[rF] = oF[IF + AF], bF[rF + 1] = oF[IF + uF], bF[rF + 2] = oF[IF + iF], rF += 3
          }
        return bF
      }
      static _GetLuminanceArrayBuffer(FF, cF, IF, KF, sF) {
        const AF = new Uint8Array(KF),
          uF = new Uint8Array(sF, IF);
        let iF = 0;
        for (let bF = 0; bF < cF; bF++)
          for (let cF = 0; cF < FF; cF++) {
            const IF = cF + bF * FF;
            AF[iF] = uF[IF], iF++
          }
        return AF
      }
      static UploadDDSLevels(FF, cF, IF, KF, uF, bF) {
        let oF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          zF = arguments.length > 7 ? arguments[7] : void 0,
          BF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          JF = null;
        KF.sphericalPolynomial && (JF = []);
        const SF = !!FF.getCaps().s3tc;
        cF.generateMipMaps = uF;
        const VF = new Int32Array(IF.buffer, IF.byteOffset, 31);
        let tF, RF, pF, fF, MF, eF, DF, LF = 0,
          CF = 0,
          xF = 1;
        if (542327876 !== VF[0]) return void sF.e.Error("Invalid magic number in DDS header");
        if (!KF.isFourCC && !KF.isRGB && !KF.isLuminance) return void sF.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (KF.isCompressed && !SF) return void sF.e.Error("Compressed textures are not supported on this platform.");
        let aF = VF[22];
        fF = VF[1] + 4;
        let qF = !1;
        if (KF.isFourCC) switch (tF = VF[21], tF) {
          case rF:
            xF = 8, CF = 33777;
            break;
          case GF:
            xF = 16, CF = 33778;
            break;
          case kF:
            xF = 16, CF = 33779;
            break;
          case 113:
            qF = !0, aF = 64;
            break;
          case 116:
            qF = !0, aF = 128;
            break;
          case QF: {
            fF += 20;
            let FF = !1;
            switch (KF.dxgiFormat) {
              case 10:
                qF = !0, aF = 64, FF = !0;
                break;
              case 2:
                qF = !0, aF = 128, FF = !0;
                break;
              case 88:
                KF.isRGB = !0, KF.isFourCC = !1, aF = 32, FF = !0
            }
            if (FF) break
          }
          default:
            return void sF.e.Error(["Unsupported FourCC code:", (PF = tF, String.fromCharCode(255 & PF, PF >> 8 & 255, PF >> 16 & 255, PF >> 24 & 255))])
        }
        var PF;
        const TF = YF._ExtractLongWordOrder(VF[23]),
          dF = YF._ExtractLongWordOrder(VF[24]),
          XF = YF._ExtractLongWordOrder(VF[25]),
          yF = YF._ExtractLongWordOrder(VF[26]);
        qF && (CF = FF._getRGBABufferInternalSizedFormat(KF.textureType)), eF = 1, VF[2] & iF && !1 !== uF && (eF = Math.max(1, VF[7]));
        const lF = zF || 0,
          HF = FF.getCaps();
        for (let sF = lF; sF < bF; sF++) {
          for (RF = VF[4], pF = VF[3], DF = 0; DF < eF; ++DF) {
            if (-1 === oF || oF === DF) {
              const AF = -1 === oF ? DF : 0;
              if (!KF.isCompressed && KF.isFourCC) {
                cF.format = 5, LF = RF * pF * 4;
                let KF = null;
                if (FF._badOS || FF._badDesktopOS || !HF.textureHalfFloat && !HF.textureFloat) 128 === aF ? (KF = YF._GetFloatAsUIntRGBAArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer, AF), JF && 0 == AF && JF.push(YF._GetFloatRGBAArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer, AF))) : 64 === aF && (KF = YF._GetHalfFloatAsUIntRGBAArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer, AF), JF && 0 == AF && JF.push(YF._GetHalfFloatAsFloatRGBAArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer, AF))), cF.type = 0;
                else {
                  const FF = HF.textureFloat && (BF && HF.textureFloatLinearFiltering || !BF),
                    sF = HF.textureHalfFloat && (BF && HF.textureHalfFloatLinearFiltering || !BF),
                    uF = (128 === aF || 64 === aF && !sF) && FF ? 1 : (64 === aF || 128 === aF && !FF) && sF ? 2 : 0;
                  let iF, bF = null;
                  if (128 === aF) switch (uF) {
                    case 1:
                      iF = YF._GetFloatRGBAArrayBuffer, bF = null;
                      break;
                    case 2:
                      iF = YF._GetFloatAsHalfFloatRGBAArrayBuffer, bF = YF._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      iF = YF._GetFloatAsUIntRGBAArrayBuffer, bF = YF._GetFloatRGBAArrayBuffer
                  } else switch (uF) {
                    case 1:
                      iF = YF._GetHalfFloatAsFloatRGBAArrayBuffer, bF = null;
                      break;
                    case 2:
                      iF = YF._GetHalfFloatRGBAArrayBuffer, bF = YF._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      iF = YF._GetHalfFloatAsUIntRGBAArrayBuffer, bF = YF._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  cF.type = uF, KF = iF(RF, pF, IF.byteOffset + fF, LF, IF.buffer, AF), JF && 0 == AF && JF.push(bF ? bF(RF, pF, IF.byteOffset + fF, LF, IF.buffer, AF) : KF)
                }
                KF && FF._uploadDataToTextureDirectly(cF, KF, sF, AF)
              } else if (KF.isRGB) cF.type = 0, 24 === aF ? (cF.format = 4, LF = RF * pF * 3, MF = YF._GetRGBArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer, TF, dF, XF), FF._uploadDataToTextureDirectly(cF, MF, sF, AF)) : (cF.format = 5, LF = RF * pF * 4, MF = YF._GetRGBAArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer, TF, dF, XF, yF), FF._uploadDataToTextureDirectly(cF, MF, sF, AF));
              else if (KF.isLuminance) {
                const KF = FF._getUnpackAlignement(),
                  uF = RF;
                LF = Math.floor((RF + KF - 1) / KF) * KF * (pF - 1) + uF, MF = YF._GetLuminanceArrayBuffer(RF, pF, IF.byteOffset + fF, LF, IF.buffer), cF.format = 1, cF.type = 0, FF._uploadDataToTextureDirectly(cF, MF, sF, AF)
              } else LF = Math.max(4, RF) / 4 * Math.max(4, pF) / 4 * xF, MF = new Uint8Array(IF.buffer, IF.byteOffset + fF, LF), cF.type = 0, FF._uploadCompressedDataToTextureDirectly(cF, CF, RF, pF, MF, sF, AF)
            }
            fF += aF ? RF * pF * (aF / 8) : LF, RF *= .5, pF *= .5, RF = Math.max(1, RF), pF = Math.max(1, pF)
          }
          if (void 0 !== zF) break
        }
        JF && JF.length > 0 ? KF.sphericalPolynomial = AF.c.ConvertCubeMapToSphericalPolynomial({
          size: VF[4],
          right: JF[0],
          left: JF[1],
          up: JF[2],
          down: JF[3],
          front: JF[4],
          back: JF[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : KF.sphericalPolynomial = void 0
      }
    }
    YF.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);