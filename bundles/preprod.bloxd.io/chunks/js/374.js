export const id = 374;
export const ids = [373, 374];
export const modules = {
  56028: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _DDSTextureLoader: () => UD
    });
    var kD = FD(43271),
      sD = FD(56012);
    class UD {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(DD, JD, FD, UD) {
        const xD = JD.vG();
        let dD, uD = !1,
          pD = 1e3;
        if (Array.isArray(DD))
          for (let kD = 0; kD < DD.length; kD++) {
            const FD = DD[kD];
            dD = sD.DDSTools.GetDDSInfo(FD), JD.width = dD.width, JD.height = dD.height, uD = (dD.isRGB || dD.isLuminance || dD.mipmapCount > 1) && JD.generateMipMaps, xD._unpackFlipY(dD.isCompressed), sD.DDSTools.UploadDDSLevels(xD, JD, FD, dD, uD, 6, -1, kD), dD.isFourCC || 1 !== dD.mipmapCount ? pD = dD.mipmapCount - 1 : xD.generateMipMapsForCubemap(JD)
          } else {
            const UD = DD;
            dD = sD.DDSTools.GetDDSInfo(UD), JD.width = dD.width, JD.height = dD.height, FD && (dD.sphericalPolynomial = new kD.c), uD = (dD.isRGB || dD.isLuminance || dD.mipmapCount > 1) && JD.generateMipMaps, xD._unpackFlipY(dD.isCompressed), sD.DDSTools.UploadDDSLevels(xD, JD, UD, dD, uD, 6), dD.isFourCC || 1 !== dD.mipmapCount ? pD = dD.mipmapCount - 1 : xD.generateMipMapsForCubemap(JD, !1)
          }
        xD._setCubeMapTextureParams(JD, uD, pD), JD.isReady = !0, JD.onLoadedObservable.notifyObservers(JD), JD.onLoadedObservable.clear(), UD && UD({
          isDDS: !0,
          width: JD.width,
          info: dD,
          data: DD,
          texture: JD
        })
      }
      loadData(DD, JD, FD) {
        const kD = sD.DDSTools.GetDDSInfo(DD),
          UD = (kD.isRGB || kD.isLuminance || kD.mipmapCount > 1) && JD.generateMipMaps && Math.max(kD.width, kD.height) >> kD.mipmapCount - 1 === 1;
        FD(kD.width, kD.height, UD, kD.isFourCC, (() => {
          sD.DDSTools.UploadDDSLevels(JD.vG(), JD, DD, kD, UD, 1)
        }))
      }
    }
  },
  56019: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(43276),
      sD = FD(43292),
      UD = FD(43271),
      xD = FD(43283),
      dD = FD(43340);
    class uD {
      constructor(DD, JD, FD, kD) {
        this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
      }
    }
    class pD {
      static _NearestPow2Floor(DD) {
        return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(DD) {
        if (!DD.isCube) return null;
        DD.pW()?.vG().flushFramebuffer();
        const JD = DD.getSize().width,
          FD = DD._sphericalPolynomialTargetSize,
          kD = FD > 0 ? this._NearestPow2Floor(FD) : 0,
          sD = !DD.noMipmap && !0 === DD._texture?.generateMipMaps,
          UD = kD > 0 && kD < JD && sD,
          xD = UD ? Math.max(0, Math.round(Math.log2(JD / kD))) : 0,
          dD = UD ? Math.max(1, Math.floor(JD / Math.pow(2, xD))) : JD,
          uD = DD.readPixels(0, xD, void 0, !1),
          pD = DD.readPixels(1, xD, void 0, !1);
        let zD, jD;
        DD.isRenderTarget ? (zD = DD.readPixels(3, xD, void 0, !1), jD = DD.readPixels(2, xD, void 0, !1)) : (zD = DD.readPixels(2, xD, void 0, !1), jD = DD.readPixels(3, xD, void 0, !1));
        const tD = DD.readPixels(4, xD, void 0, !1),
          eD = DD.readPixels(5, xD, void 0, !1),
          yD = DD.gammaSpace,
          hD = kD > 0 && kD < JD && !UD;
        return new Promise((DD => {
          Promise.all([pD, uD, zD, jD, tD, eD]).then((FD => {
            let [sD, UD, xD, uD, pD, zD] = FD, jD = dD;
            if (hD) {
              const DD = 4;
              sD = this._DownsampleFace(sD, JD, kD, DD), UD = this._DownsampleFace(UD, JD, kD, DD), xD = this._DownsampleFace(xD, JD, kD, DD), uD = this._DownsampleFace(uD, JD, kD, DD), pD = this._DownsampleFace(pD, JD, kD, DD), zD = this._DownsampleFace(zD, JD, kD, DD), jD = kD
            }
            const tD = {
              size: jD,
              right: UD,
              left: sD,
              up: xD,
              down: uD,
              front: pD,
              back: zD,
              format: 5,
              type: sD instanceof Float32Array ? 1 : 0,
              gammaSpace: yD
            };
            DD(this.ConvertCubeMapToSphericalPolynomial(tD))
          }))
        }))
      }
      static _AreaElement(DD, JD) {
        return Math.atan2(DD * JD, Math.sqrt(DD * DD + JD * JD + 1))
      }
      static _DownsampleFace(DD, JD, FD, kD) {
        const sD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
          UD = FD * FD * kD,
          xD = new Float32Array(UD),
          dD = JD / FD,
          uD = 1 / (dD * dD);
        for (let zD = 0; zD < FD; zD++) {
          const DD = Math.floor(zD * dD),
            UD = Math.floor((zD + 1) * dD);
          for (let pD = 0; pD < FD; pD++) {
            const jD = Math.floor(pD * dD),
              tD = Math.floor((pD + 1) * dD),
              eD = (zD * FD + pD) * kD;
            for (let FD = 0; FD < kD; FD++) {
              let dD = 0;
              for (let xD = DD; xD < UD; xD++)
                for (let DD = jD; DD < tD; DD++) dD += sD[(xD * JD + DD) * kD + FD];
              xD[eD + FD] = dD * uD
            }
          }
        }
        if (DD instanceof Float32Array) return xD;
        const pD = new(0, DD.constructor)(UD);
        for (let zD = 0; zD < UD; zD++) pD[zD] = xD[zD] + .5 | 0;
        return pD
      }
      static ConvertCubeMapToSphericalPolynomial(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = JD > 0 ? this._NearestPow2Floor(JD) : 0;
        if (FD > 0 && DD.size > FD) {
          const JD = 5 === DD.format ? 4 : 3,
            kD = ["right", "left", "up", "down", "front", "back"],
            sD = {};
          for (const UD of kD) sD[UD] = this._DownsampleFace(DD[UD], DD.size, FD, JD);
          DD = {
            ...DD,
            ...sD,
            size: FD
          }
        }
        const kD = new UD.b;
        let uD = 0;
        const pD = 2 / DD.size,
          zD = pD,
          jD = .5 * pD,
          tD = jD - 1;
        for (let UD = 0; UD < 6; UD++) {
          const JD = this._FileFaces[UD],
            FD = DD[JD.name];
          let eD = tD;
          const yD = 5 === DD.format ? 4 : 3;
          for (let UD = 0; UD < DD.size; UD++) {
            let hD = tD;
            for (let zD = 0; zD < DD.size; zD++) {
              const tD = JD.worldAxisForFileX.scale(hD).add(JD.worldAxisForFileY.scale(eD)).add(JD.worldAxisForNormal);
              tD.normalize();
              const rD = this._AreaElement(hD - jD, eD - jD) - this._AreaElement(hD - jD, eD + jD) - this._AreaElement(hD + jD, eD - jD) + this._AreaElement(hD + jD, eD + jD);
              let GD = FD[UD * DD.size * yD + zD * yD + 0],
                BD = FD[UD * DD.size * yD + zD * yD + 1],
                LD = FD[UD * DD.size * yD + zD * yD + 2];
              isNaN(GD) && (GD = 0), isNaN(BD) && (BD = 0), isNaN(LD) && (LD = 0), 0 === DD.type && (GD /= 255, BD /= 255, LD /= 255), DD.gammaSpace && (GD = Math.pow((0, sD.c)(GD), xD.g), BD = Math.pow((0, sD.c)(BD), xD.g), LD = Math.pow((0, sD.c)(LD), xD.g));
              const SD = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const DD = Math.max(GD, BD, LD);
                if (DD > SD) {
                  const JD = SD / DD;
                  GD *= JD, BD *= JD, LD *= JD
                }
              } else GD = (0, sD.c)(GD, 0, SD), BD = (0, sD.c)(BD, 0, SD), LD = (0, sD.c)(LD, 0, SD);
              const fD = new dD.d(GD, BD, LD);
              kD.addLight(tD, fD, rD), uD += rD, hD += pD
            }
            eD += zD
          }
        }
        const eD = 6 * (4 * Math.PI) / 6 / uD;
        return kD.scaleInPlace(eD), kD.convertIncidentRadianceToIrradiance(), kD.convertIrradianceToLambertianRadiance(), UD.c.FromHarmonics(kD)
      }
    }
    pD._FileFaces = [new uD("right", new kD.l(1, 0, 0), new kD.l(0, 0, -1), new kD.l(0, -1, 0)), new uD("left", new kD.l(-1, 0, 0), new kD.l(0, 0, 1), new kD.l(0, -1, 0)), new uD("up", new kD.l(0, 1, 0), new kD.l(1, 0, 0), new kD.l(0, 0, 1)), new uD("down", new kD.l(0, -1, 0), new kD.l(1, 0, 0), new kD.l(0, 0, -1)), new uD("front", new kD.l(0, 0, 1), new kD.l(1, 0, 0), new kD.l(0, -1, 0)), new uD("back", new kD.l(0, 0, -1), new kD.l(-1, 0, 0), new kD.l(0, -1, 0))], pD.MAX_HDRI_VALUE = 4096, pD.PRESERVE_CLAMPED_COLORS = !1
  },
  56012: (DD, JD, FD) => {
    FD.d(JD, {
      DDSTools: () => yD
    });
    var kD = FD(43292),
      sD = FD(43127),
      UD = FD(56019),
      xD = FD(43370);
    const dD = 131072,
      uD = 131072;

    function pD(DD) {
      return DD.charCodeAt(0) + (DD.charCodeAt(1) << 8) + (DD.charCodeAt(2) << 16) + (DD.charCodeAt(3) << 24)
    }
    const zD = pD("DXT1"),
      jD = pD("DXT3"),
      tD = pD("DXT5"),
      eD = pD("DX10");
    class yD {
      static GetDDSInfo(DD) {
        const JD = new Int32Array(DD.buffer, DD.byteOffset, 31),
          FD = new Int32Array(DD.buffer, DD.byteOffset, 35);
        let kD = 1;
        JD[2] & dD && (kD = Math.max(1, JD[7]));
        const sD = JD[21],
          UD = sD === eD ? FD[32] : 0;
        let xD = 0;
        switch (sD) {
          case 113:
            xD = 2;
            break;
          case 116:
            xD = 1;
            break;
          case eD:
            if (10 === UD) {
              xD = 2;
              break
            }
            if (2 === UD) {
              xD = 1;
              break
            }
        }
        return {
          width: JD[4],
          height: JD[3],
          mipmapCount: kD,
          isFourCC: 4 === (4 & JD[20]),
          isRGB: 64 === (64 & JD[20]),
          isLuminance: (JD[20] & uD) === uD,
          isCube: 512 === (512 & JD[28]),
          isCompressed: sD === zD || sD === jD || sD === tD,
          dxgiFormat: UD,
          textureType: xD
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
        const dD = new Float32Array(kD),
          uD = new Uint16Array(sD, FD);
        let pD = 0;
        for (let zD = 0; zD < JD; zD++)
          for (let JD = 0; JD < DD; JD++) {
            const FD = 4 * (JD + zD * DD);
            dD[pD] = (0, xD.c)(uD[FD]), dD[pD + 1] = (0, xD.c)(uD[FD + 1]), dD[pD + 2] = (0, xD.c)(uD[FD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = UD : dD[pD + 3] = (0, xD.c)(uD[FD + 3]), pD += 4
          }
        return dD
      }
      static _GetHalfFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
        if (yD.StoreLODInAlphaChannel) {
          const dD = new Uint16Array(kD),
            uD = new Uint16Array(sD, FD);
          let pD = 0;
          for (let FD = 0; FD < JD; FD++)
            for (let JD = 0; JD < DD; JD++) {
              const kD = 4 * (JD + FD * DD);
              dD[pD] = uD[kD], dD[pD + 1] = uD[kD + 1], dD[pD + 2] = uD[kD + 2], dD[pD + 3] = (0, xD.g)(UD), pD += 4
            }
          return dD
        }
        return new Uint16Array(sD, FD, kD)
      }
      static _GetFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
        if (yD.StoreLODInAlphaChannel) {
          const xD = new Float32Array(kD),
            dD = new Float32Array(sD, FD);
          let uD = 0;
          for (let FD = 0; FD < JD; FD++)
            for (let JD = 0; JD < DD; JD++) {
              const kD = 4 * (JD + FD * DD);
              xD[uD] = dD[kD], xD[uD + 1] = dD[kD + 1], xD[uD + 2] = dD[kD + 2], xD[uD + 3] = UD, uD += 4
            }
          return xD
        }
        return new Float32Array(sD, FD, kD)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
        const dD = new Uint16Array(kD),
          uD = new Float32Array(sD, FD);
        let pD = 0;
        for (let zD = 0; zD < JD; zD++)
          for (let JD = 0; JD < DD; JD++) dD[pD] = (0, xD.g)(uD[pD]), dD[pD + 1] = (0, xD.g)(uD[pD + 1]), dD[pD + 2] = (0, xD.g)(uD[pD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = (0, xD.g)(UD) : dD[pD + 3] = (0, xD.g)(uD[pD + 3]), pD += 4;
        return dD
      }
      static _GetFloatAsUIntRGBAArrayBuffer(DD, JD, FD, sD, UD, xD) {
        const dD = new Uint8Array(sD),
          uD = new Float32Array(UD, FD);
        let pD = 0;
        for (let zD = 0; zD < JD; zD++)
          for (let JD = 0; JD < DD; JD++) {
            const FD = 4 * (JD + zD * DD);
            dD[pD] = 255 * (0, kD.c)(uD[FD]), dD[pD + 1] = 255 * (0, kD.c)(uD[FD + 1]), dD[pD + 2] = 255 * (0, kD.c)(uD[FD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = xD : dD[pD + 3] = 255 * (0, kD.c)(uD[FD + 3]), pD += 4
          }
        return dD
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(DD, JD, FD, sD, UD, dD) {
        const uD = new Uint8Array(sD),
          pD = new Uint16Array(UD, FD);
        let zD = 0;
        for (let jD = 0; jD < JD; jD++)
          for (let JD = 0; JD < DD; JD++) {
            const FD = 4 * (JD + jD * DD);
            uD[zD] = 255 * (0, kD.c)((0, xD.c)(pD[FD])), uD[zD + 1] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 1])), uD[zD + 2] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 2])), yD.StoreLODInAlphaChannel ? uD[zD + 3] = dD : uD[zD + 3] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 3])), zD += 4
          }
        return uD
      }
      static _GetRGBAArrayBuffer(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        const pD = new Uint8Array(kD),
          zD = new Uint8Array(sD, FD);
        let jD = 0;
        for (let tD = 0; tD < JD; tD++)
          for (let JD = 0; JD < DD; JD++) {
            const FD = 4 * (JD + tD * DD);
            pD[jD] = zD[FD + UD], pD[jD + 1] = zD[FD + xD], pD[jD + 2] = zD[FD + dD], pD[jD + 3] = zD[FD + uD], jD += 4
          }
        return pD
      }
      static _ExtractLongWordOrder(DD) {
        return 0 === DD || 255 === DD || -16777216 === DD ? 0 : 1 + yD._ExtractLongWordOrder(DD >> 8)
      }
      static _GetRGBArrayBuffer(DD, JD, FD, kD, sD, UD, xD, dD) {
        const uD = new Uint8Array(kD),
          pD = new Uint8Array(sD, FD);
        let zD = 0;
        for (let jD = 0; jD < JD; jD++)
          for (let JD = 0; JD < DD; JD++) {
            const FD = 3 * (JD + jD * DD);
            uD[zD] = pD[FD + UD], uD[zD + 1] = pD[FD + xD], uD[zD + 2] = pD[FD + dD], zD += 3
          }
        return uD
      }
      static _GetLuminanceArrayBuffer(DD, JD, FD, kD, sD) {
        const UD = new Uint8Array(kD),
          xD = new Uint8Array(sD, FD);
        let dD = 0;
        for (let uD = 0; uD < JD; uD++)
          for (let JD = 0; JD < DD; JD++) {
            const FD = JD + uD * DD;
            UD[dD] = xD[FD], dD++
          }
        return UD
      }
      static UploadDDSLevels(DD, JD, FD, kD, xD, uD) {
        let pD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          hD = arguments.length > 7 ? arguments[7] : void 0,
          rD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          GD = null;
        kD.sphericalPolynomial && (GD = []);
        const BD = !!DD.getCaps().s3tc;
        JD.generateMipMaps = xD;
        const LD = new Int32Array(FD.buffer, FD.byteOffset, 31);
        let SD, fD, nD, qD, ID, cD, CD, ZD = 0,
          VD = 0,
          bD = 1;
        if (542327876 !== LD[0]) return void sD.b.Error("Invalid magic number in DDS header");
        if (!kD.isFourCC && !kD.isRGB && !kD.isLuminance) return void sD.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (kD.isCompressed && !BD) return void sD.b.Error("Compressed textures are not supported on this platform.");
        let TD = LD[22];
        qD = LD[1] + 4;
        let iD = !1;
        if (kD.isFourCC) switch (SD = LD[21], SD) {
          case zD:
            bD = 8, VD = 33777;
            break;
          case jD:
            bD = 16, VD = 33778;
            break;
          case tD:
            bD = 16, VD = 33779;
            break;
          case 113:
            iD = !0, TD = 64;
            break;
          case 116:
            iD = !0, TD = 128;
            break;
          case eD: {
            qD += 20;
            let DD = !1;
            switch (kD.dxgiFormat) {
              case 10:
                iD = !0, TD = 64, DD = !0;
                break;
              case 2:
                iD = !0, TD = 128, DD = !0;
                break;
              case 88:
                kD.isRGB = !0, kD.isFourCC = !1, TD = 32, DD = !0
            }
            if (DD) break
          }
          default:
            return void sD.b.Error(["Unsupported FourCC code:", (mD = SD, String.fromCharCode(255 & mD, mD >> 8 & 255, mD >> 16 & 255, mD >> 24 & 255))])
        }
        var mD;
        const KD = yD._ExtractLongWordOrder(LD[23]),
          ED = yD._ExtractLongWordOrder(LD[24]),
          YD = yD._ExtractLongWordOrder(LD[25]),
          MD = yD._ExtractLongWordOrder(LD[26]);
        iD && (VD = DD._getRGBABufferInternalSizedFormat(kD.textureType)), cD = 1, LD[2] & dD && !1 !== xD && (cD = Math.max(1, LD[7]));
        const ND = hD || 0,
          aD = DD.getCaps();
        for (let sD = ND; sD < uD; sD++) {
          for (fD = LD[4], nD = LD[3], CD = 0; CD < cD; ++CD) {
            if (-1 === pD || pD === CD) {
              const UD = -1 === pD ? CD : 0;
              if (!kD.isCompressed && kD.isFourCC) {
                JD.format = 5, ZD = fD * nD * 4;
                let kD = null;
                if (DD._badOS || DD._badDesktopOS || !aD.textureHalfFloat && !aD.textureFloat) 128 === TD ? (kD = yD._GetFloatAsUIntRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD), GD && 0 == UD && GD.push(yD._GetFloatRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD))) : 64 === TD && (kD = yD._GetHalfFloatAsUIntRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD), GD && 0 == UD && GD.push(yD._GetHalfFloatAsFloatRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD))), JD.type = 0;
                else {
                  const DD = aD.textureFloat && (rD && aD.textureFloatLinearFiltering || !rD),
                    sD = aD.textureHalfFloat && (rD && aD.textureHalfFloatLinearFiltering || !rD),
                    xD = (128 === TD || 64 === TD && !sD) && DD ? 1 : (64 === TD || 128 === TD && !DD) && sD ? 2 : 0;
                  let dD, uD = null;
                  if (128 === TD) switch (xD) {
                    case 1:
                      dD = yD._GetFloatRGBAArrayBuffer, uD = null;
                      break;
                    case 2:
                      dD = yD._GetFloatAsHalfFloatRGBAArrayBuffer, uD = yD._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      dD = yD._GetFloatAsUIntRGBAArrayBuffer, uD = yD._GetFloatRGBAArrayBuffer
                  } else switch (xD) {
                    case 1:
                      dD = yD._GetHalfFloatAsFloatRGBAArrayBuffer, uD = null;
                      break;
                    case 2:
                      dD = yD._GetHalfFloatRGBAArrayBuffer, uD = yD._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      dD = yD._GetHalfFloatAsUIntRGBAArrayBuffer, uD = yD._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  JD.type = xD, kD = dD(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD), GD && 0 == UD && GD.push(uD ? uD(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD) : kD)
                }
                kD && DD._uploadDataToTextureDirectly(JD, kD, sD, UD)
              } else if (kD.isRGB) JD.type = 0, 24 === TD ? (JD.format = 4, ZD = fD * nD * 3, ID = yD._GetRGBArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, KD, ED, YD), DD._uploadDataToTextureDirectly(JD, ID, sD, UD)) : (JD.format = 5, ZD = fD * nD * 4, ID = yD._GetRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, KD, ED, YD, MD), DD._uploadDataToTextureDirectly(JD, ID, sD, UD));
              else if (kD.isLuminance) {
                const kD = DD._getUnpackAlignement(),
                  xD = fD;
                ZD = Math.floor((fD + kD - 1) / kD) * kD * (nD - 1) + xD, ID = yD._GetLuminanceArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer), JD.format = 1, JD.type = 0, DD._uploadDataToTextureDirectly(JD, ID, sD, UD)
              } else ZD = Math.max(4, fD) / 4 * Math.max(4, nD) / 4 * bD, ID = new Uint8Array(FD.buffer, FD.byteOffset + qD, ZD), JD.type = 0, DD._uploadCompressedDataToTextureDirectly(JD, VD, fD, nD, ID, sD, UD)
            }
            qD += TD ? fD * nD * (TD / 8) : ZD, fD *= .5, nD *= .5, fD = Math.max(1, fD), nD = Math.max(1, nD)
          }
          if (void 0 !== hD) break
        }
        GD && GD.length > 0 ? kD.sphericalPolynomial = UD.d.ConvertCubeMapToSphericalPolynomial({
          size: LD[4],
          right: GD[0],
          left: GD[1],
          up: GD[2],
          down: GD[3],
          front: GD[4],
          back: GD[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : kD.sphericalPolynomial = void 0
      }
    }
    yD.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);