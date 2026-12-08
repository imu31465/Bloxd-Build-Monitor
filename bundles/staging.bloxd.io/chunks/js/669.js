export const id = 669;
export const ids = [668, 669];
export const modules = {
  57829: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _DDSTextureLoader: () => sP
    });
    var AP = RP(44538),
      fP = RP(57810);
    class sP {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(PP, JP, RP, sP) {
        const SP = JP.Ky();
        let GP, lP = !1,
          wP = 1e3;
        if (Array.isArray(PP))
          for (let AP = 0; AP < PP.length; AP++) {
            const RP = PP[AP];
            GP = fP.DDSTools.GetDDSInfo(RP), JP.width = GP.width, JP.height = GP.height, lP = (GP.isRGB || GP.isLuminance || GP.mipmapCount > 1) && JP.generateMipMaps, SP._unpackFlipY(GP.isCompressed), fP.DDSTools.UploadDDSLevels(SP, JP, RP, GP, lP, 6, -1, AP), GP.isFourCC || 1 !== GP.mipmapCount ? wP = GP.mipmapCount - 1 : SP.generateMipMapsForCubemap(JP)
          } else {
            const sP = PP;
            GP = fP.DDSTools.GetDDSInfo(sP), JP.width = GP.width, JP.height = GP.height, RP && (GP.sphericalPolynomial = new AP.f), lP = (GP.isRGB || GP.isLuminance || GP.mipmapCount > 1) && JP.generateMipMaps, SP._unpackFlipY(GP.isCompressed), fP.DDSTools.UploadDDSLevels(SP, JP, sP, GP, lP, 6), GP.isFourCC || 1 !== GP.mipmapCount ? wP = GP.mipmapCount - 1 : SP.generateMipMapsForCubemap(JP, !1)
          }
        SP._setCubeMapTextureParams(JP, lP, wP), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), sP && sP({
          isDDS: !0,
          width: JP.width,
          info: GP,
          data: PP,
          texture: JP
        })
      }
      loadData(PP, JP, RP) {
        const AP = fP.DDSTools.GetDDSInfo(PP),
          sP = (AP.isRGB || AP.isLuminance || AP.mipmapCount > 1) && JP.generateMipMaps && Math.max(AP.width, AP.height) >> AP.mipmapCount - 1 === 1;
        RP(AP.width, AP.height, sP, AP.isFourCC, (() => {
          fP.DDSTools.UploadDDSLevels(JP.Ky(), JP, PP, AP, sP, 1)
        }))
      }
    }
  },
  57818: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(44538),
      SP = RP(40976),
      GP = RP(41088);
    class lP {
      constructor(PP, JP, RP, AP) {
        this.name = PP, this.worldAxisForNormal = JP, this.worldAxisForFileX = RP, this.worldAxisForFileY = AP
      }
    }
    class wP {
      static _NearestPow2Floor(PP) {
        return PP <= 1 ? 1 : 1 << Math.floor(Math.log2(PP))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(PP) {
        if (!PP.isCube) return null;
        PP.YM()?.Ky().flushFramebuffer();
        const JP = PP.getSize().width,
          RP = PP._sphericalPolynomialTargetSize,
          AP = RP > 0 ? this._NearestPow2Floor(RP) : 0,
          fP = !PP.noMipmap && !0 === PP._texture?.generateMipMaps,
          sP = AP > 0 && AP < JP && fP,
          SP = sP ? Math.max(0, Math.round(Math.log2(JP / AP))) : 0,
          GP = sP ? Math.max(1, Math.floor(JP / Math.pow(2, SP))) : JP,
          lP = PP.readPixels(0, SP, void 0, !1),
          wP = PP.readPixels(1, SP, void 0, !1);
        let IP, gP;
        PP.isRenderTarget ? (IP = PP.readPixels(3, SP, void 0, !1), gP = PP.readPixels(2, SP, void 0, !1)) : (IP = PP.readPixels(2, SP, void 0, !1), gP = PP.readPixels(3, SP, void 0, !1));
        const jP = PP.readPixels(4, SP, void 0, !1),
          vP = PP.readPixels(5, SP, void 0, !1),
          yP = PP.gammaSpace,
          zP = AP > 0 && AP < JP && !sP;
        return new Promise((PP => {
          Promise.all([wP, lP, IP, gP, jP, vP]).then((RP => {
            let [fP, sP, SP, lP, wP, IP] = RP, gP = GP;
            if (zP) {
              const PP = 4;
              fP = this._DownsampleFace(fP, JP, AP, PP), sP = this._DownsampleFace(sP, JP, AP, PP), SP = this._DownsampleFace(SP, JP, AP, PP), lP = this._DownsampleFace(lP, JP, AP, PP), wP = this._DownsampleFace(wP, JP, AP, PP), IP = this._DownsampleFace(IP, JP, AP, PP), gP = AP
            }
            const jP = {
              size: gP,
              right: sP,
              left: fP,
              up: SP,
              down: lP,
              front: wP,
              back: IP,
              format: 5,
              type: fP instanceof Float32Array ? 1 : 0,
              gammaSpace: yP
            };
            PP(this.ConvertCubeMapToSphericalPolynomial(jP))
          }))
        }))
      }
      static _AreaElement(PP, JP) {
        return Math.atan2(PP * JP, Math.sqrt(PP * PP + JP * JP + 1))
      }
      static _DownsampleFace(PP, JP, RP, AP) {
        const fP = PP instanceof Float32Array ? PP : Float32Array.from(PP),
          sP = RP * RP * AP,
          SP = new Float32Array(sP),
          GP = JP / RP,
          lP = 1 / (GP * GP);
        for (let IP = 0; IP < RP; IP++) {
          const PP = Math.floor(IP * GP),
            sP = Math.floor((IP + 1) * GP);
          for (let wP = 0; wP < RP; wP++) {
            const gP = Math.floor(wP * GP),
              jP = Math.floor((wP + 1) * GP),
              vP = (IP * RP + wP) * AP;
            for (let RP = 0; RP < AP; RP++) {
              let GP = 0;
              for (let SP = PP; SP < sP; SP++)
                for (let PP = gP; PP < jP; PP++) GP += fP[(SP * JP + PP) * AP + RP];
              SP[vP + RP] = GP * lP
            }
          }
        }
        if (PP instanceof Float32Array) return SP;
        const wP = new(0, PP.constructor)(sP);
        for (let IP = 0; IP < sP; IP++) wP[IP] = SP[IP] + .5 | 0;
        return wP
      }
      static ConvertCubeMapToSphericalPolynomial(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = JP > 0 ? this._NearestPow2Floor(JP) : 0;
        if (RP > 0 && PP.size > RP) {
          const JP = 5 === PP.format ? 4 : 3,
            AP = ["right", "left", "up", "down", "front", "back"],
            fP = {};
          for (const sP of AP) fP[sP] = this._DownsampleFace(PP[sP], PP.size, RP, JP);
          PP = {
            ...PP,
            ...fP,
            size: RP
          }
        }
        const AP = new sP.b;
        let lP = 0;
        const wP = 2 / PP.size,
          IP = wP,
          gP = .5 * wP,
          jP = gP - 1;
        for (let sP = 0; sP < 6; sP++) {
          const JP = this._FileFaces[sP],
            RP = PP[JP.name];
          let vP = jP;
          const yP = 5 === PP.format ? 4 : 3;
          for (let sP = 0; sP < PP.size; sP++) {
            let zP = jP;
            for (let IP = 0; IP < PP.size; IP++) {
              const jP = JP.worldAxisForFileX.scale(zP).add(JP.worldAxisForFileY.scale(vP)).add(JP.worldAxisForNormal);
              jP.normalize();
              const pP = this._AreaElement(zP - gP, vP - gP) - this._AreaElement(zP - gP, vP + gP) - this._AreaElement(zP + gP, vP - gP) + this._AreaElement(zP + gP, vP + gP);
              let xP = RP[sP * PP.size * yP + IP * yP + 0],
                LP = RP[sP * PP.size * yP + IP * yP + 1],
                HP = RP[sP * PP.size * yP + IP * yP + 2];
              isNaN(xP) && (xP = 0), isNaN(LP) && (LP = 0), isNaN(HP) && (HP = 0), 0 === PP.type && (xP /= 255, LP /= 255, HP /= 255), PP.gammaSpace && (xP = Math.pow((0, fP.Clamp)(xP), SP.j), LP = Math.pow((0, fP.Clamp)(LP), SP.j), HP = Math.pow((0, fP.Clamp)(HP), SP.j));
              const ZP = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const PP = Math.max(xP, LP, HP);
                if (PP > ZP) {
                  const JP = ZP / PP;
                  xP *= JP, LP *= JP, HP *= JP
                }
              } else xP = (0, fP.Clamp)(xP, 0, ZP), LP = (0, fP.Clamp)(LP, 0, ZP), HP = (0, fP.Clamp)(HP, 0, ZP);
              const nP = new GP.c(xP, LP, HP);
              AP.addLight(jP, nP, pP), lP += pP, zP += wP
            }
            vP += IP
          }
        }
        const vP = 6 * (4 * Math.PI) / 6 / lP;
        return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
      }
    }
    wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, -1)), new lP("front", new AP.s(0, 0, 1), new AP.s(1, 0, 0), new AP.s(0, -1, 0)), new lP("back", new AP.s(0, 0, -1), new AP.s(-1, 0, 0), new AP.s(0, -1, 0))], wP.MAX_HDRI_VALUE = 4096, wP.PRESERVE_CLAMPED_COLORS = !1
  },
  57810: (PP, JP, RP) => {
    RP.d(JP, {
      DDSTools: () => yP
    });
    var AP = RP(41003),
      fP = RP(42702),
      sP = RP(57818),
      SP = RP(44618);
    const GP = 131072,
      lP = 131072;

    function wP(PP) {
      return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
    }
    const IP = wP("DXT1"),
      gP = wP("DXT3"),
      jP = wP("DXT5"),
      vP = wP("DX10");
    class yP {
      static GetDDSInfo(PP) {
        const JP = new Int32Array(PP.buffer, PP.byteOffset, 31),
          RP = new Int32Array(PP.buffer, PP.byteOffset, 35);
        let AP = 1;
        JP[2] & GP && (AP = Math.max(1, JP[7]));
        const fP = JP[21],
          sP = fP === vP ? RP[32] : 0;
        let SP = 0;
        switch (fP) {
          case 113:
            SP = 2;
            break;
          case 116:
            SP = 1;
            break;
          case vP:
            if (10 === sP) {
              SP = 2;
              break
            }
            if (2 === sP) {
              SP = 1;
              break
            }
        }
        return {
          width: JP[4],
          height: JP[3],
          mipmapCount: AP,
          isFourCC: 4 === (4 & JP[20]),
          isRGB: 64 === (64 & JP[20]),
          isLuminance: (JP[20] & lP) === lP,
          isCube: 512 === (512 & JP[28]),
          isCompressed: fP === IP || fP === gP || fP === jP,
          dxgiFormat: sP,
          textureType: SP
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(PP, JP, RP, AP, fP, sP) {
        const GP = new Float32Array(AP),
          lP = new Uint16Array(fP, RP);
        let wP = 0;
        for (let IP = 0; IP < JP; IP++)
          for (let JP = 0; JP < PP; JP++) {
            const RP = 4 * (JP + IP * PP);
            GP[wP] = (0, SP.b)(lP[RP]), GP[wP + 1] = (0, SP.b)(lP[RP + 1]), GP[wP + 2] = (0, SP.b)(lP[RP + 2]), yP.StoreLODInAlphaChannel ? GP[wP + 3] = sP : GP[wP + 3] = (0, SP.b)(lP[RP + 3]), wP += 4
          }
        return GP
      }
      static _GetHalfFloatRGBAArrayBuffer(PP, JP, RP, AP, fP, sP) {
        if (yP.StoreLODInAlphaChannel) {
          const GP = new Uint16Array(AP),
            lP = new Uint16Array(fP, RP);
          let wP = 0;
          for (let RP = 0; RP < JP; RP++)
            for (let JP = 0; JP < PP; JP++) {
              const AP = 4 * (JP + RP * PP);
              GP[wP] = lP[AP], GP[wP + 1] = lP[AP + 1], GP[wP + 2] = lP[AP + 2], GP[wP + 3] = (0, SP.i)(sP), wP += 4
            }
          return GP
        }
        return new Uint16Array(fP, RP, AP)
      }
      static _GetFloatRGBAArrayBuffer(PP, JP, RP, AP, fP, sP) {
        if (yP.StoreLODInAlphaChannel) {
          const SP = new Float32Array(AP),
            GP = new Float32Array(fP, RP);
          let lP = 0;
          for (let RP = 0; RP < JP; RP++)
            for (let JP = 0; JP < PP; JP++) {
              const AP = 4 * (JP + RP * PP);
              SP[lP] = GP[AP], SP[lP + 1] = GP[AP + 1], SP[lP + 2] = GP[AP + 2], SP[lP + 3] = sP, lP += 4
            }
          return SP
        }
        return new Float32Array(fP, RP, AP)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(PP, JP, RP, AP, fP, sP) {
        const GP = new Uint16Array(AP),
          lP = new Float32Array(fP, RP);
        let wP = 0;
        for (let IP = 0; IP < JP; IP++)
          for (let JP = 0; JP < PP; JP++) GP[wP] = (0, SP.i)(lP[wP]), GP[wP + 1] = (0, SP.i)(lP[wP + 1]), GP[wP + 2] = (0, SP.i)(lP[wP + 2]), yP.StoreLODInAlphaChannel ? GP[wP + 3] = (0, SP.i)(sP) : GP[wP + 3] = (0, SP.i)(lP[wP + 3]), wP += 4;
        return GP
      }
      static _GetFloatAsUIntRGBAArrayBuffer(PP, JP, RP, fP, sP, SP) {
        const GP = new Uint8Array(fP),
          lP = new Float32Array(sP, RP);
        let wP = 0;
        for (let IP = 0; IP < JP; IP++)
          for (let JP = 0; JP < PP; JP++) {
            const RP = 4 * (JP + IP * PP);
            GP[wP] = 255 * (0, AP.Clamp)(lP[RP]), GP[wP + 1] = 255 * (0, AP.Clamp)(lP[RP + 1]), GP[wP + 2] = 255 * (0, AP.Clamp)(lP[RP + 2]), yP.StoreLODInAlphaChannel ? GP[wP + 3] = SP : GP[wP + 3] = 255 * (0, AP.Clamp)(lP[RP + 3]), wP += 4
          }
        return GP
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(PP, JP, RP, fP, sP, GP) {
        const lP = new Uint8Array(fP),
          wP = new Uint16Array(sP, RP);
        let IP = 0;
        for (let gP = 0; gP < JP; gP++)
          for (let JP = 0; JP < PP; JP++) {
            const RP = 4 * (JP + gP * PP);
            lP[IP] = 255 * (0, AP.Clamp)((0, SP.b)(wP[RP])), lP[IP + 1] = 255 * (0, AP.Clamp)((0, SP.b)(wP[RP + 1])), lP[IP + 2] = 255 * (0, AP.Clamp)((0, SP.b)(wP[RP + 2])), yP.StoreLODInAlphaChannel ? lP[IP + 3] = GP : lP[IP + 3] = 255 * (0, AP.Clamp)((0, SP.b)(wP[RP + 3])), IP += 4
          }
        return lP
      }
      static _GetRGBAArrayBuffer(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = new Uint8Array(AP),
          IP = new Uint8Array(fP, RP);
        let gP = 0;
        for (let jP = 0; jP < JP; jP++)
          for (let JP = 0; JP < PP; JP++) {
            const RP = 4 * (JP + jP * PP);
            wP[gP] = IP[RP + sP], wP[gP + 1] = IP[RP + SP], wP[gP + 2] = IP[RP + GP], wP[gP + 3] = IP[RP + lP], gP += 4
          }
        return wP
      }
      static _ExtractLongWordOrder(PP) {
        return 0 === PP || 255 === PP || -16777216 === PP ? 0 : 1 + yP._ExtractLongWordOrder(PP >> 8)
      }
      static _GetRGBArrayBuffer(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = new Uint8Array(AP),
          wP = new Uint8Array(fP, RP);
        let IP = 0;
        for (let gP = 0; gP < JP; gP++)
          for (let JP = 0; JP < PP; JP++) {
            const RP = 3 * (JP + gP * PP);
            lP[IP] = wP[RP + sP], lP[IP + 1] = wP[RP + SP], lP[IP + 2] = wP[RP + GP], IP += 3
          }
        return lP
      }
      static _GetLuminanceArrayBuffer(PP, JP, RP, AP, fP) {
        const sP = new Uint8Array(AP),
          SP = new Uint8Array(fP, RP);
        let GP = 0;
        for (let lP = 0; lP < JP; lP++)
          for (let JP = 0; JP < PP; JP++) {
            const RP = JP + lP * PP;
            sP[GP] = SP[RP], GP++
          }
        return sP
      }
      static UploadDDSLevels(PP, JP, RP, AP, SP, lP) {
        let wP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          zP = arguments.length > 7 ? arguments[7] : void 0,
          pP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          xP = null;
        AP.sphericalPolynomial && (xP = []);
        const LP = !!PP.getCaps().s3tc;
        JP.generateMipMaps = SP;
        const HP = new Int32Array(RP.buffer, RP.byteOffset, 31);
        let ZP, nP, DP, TP, hP, aP, YP, iP = 0,
          WP = 0,
          mP = 1;
        if (542327876 !== HP[0]) return void fP.e.Error("Invalid magic number in DDS header");
        if (!AP.isFourCC && !AP.isRGB && !AP.isLuminance) return void fP.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (AP.isCompressed && !LP) return void fP.e.Error("Compressed textures are not supported on this platform.");
        let OP = HP[22];
        TP = HP[1] + 4;
        let rP = !1;
        if (AP.isFourCC) switch (ZP = HP[21], ZP) {
          case IP:
            mP = 8, WP = 33777;
            break;
          case gP:
            mP = 16, WP = 33778;
            break;
          case jP:
            mP = 16, WP = 33779;
            break;
          case 113:
            rP = !0, OP = 64;
            break;
          case 116:
            rP = !0, OP = 128;
            break;
          case vP: {
            TP += 20;
            let PP = !1;
            switch (AP.dxgiFormat) {
              case 10:
                rP = !0, OP = 64, PP = !0;
                break;
              case 2:
                rP = !0, OP = 128, PP = !0;
                break;
              case 88:
                AP.isRGB = !0, AP.isFourCC = !1, OP = 32, PP = !0
            }
            if (PP) break
          }
          default:
            return void fP.e.Error(["Unsupported FourCC code:", (XP = ZP, String.fromCharCode(255 & XP, XP >> 8 & 255, XP >> 16 & 255, XP >> 24 & 255))])
        }
        var XP;
        const oP = yP._ExtractLongWordOrder(HP[23]),
          NP = yP._ExtractLongWordOrder(HP[24]),
          cP = yP._ExtractLongWordOrder(HP[25]),
          FP = yP._ExtractLongWordOrder(HP[26]);
        rP && (WP = PP._getRGBABufferInternalSizedFormat(AP.textureType)), aP = 1, HP[2] & GP && !1 !== SP && (aP = Math.max(1, HP[7]));
        const kP = zP || 0,
          qP = PP.getCaps();
        for (let fP = kP; fP < lP; fP++) {
          for (nP = HP[4], DP = HP[3], YP = 0; YP < aP; ++YP) {
            if (-1 === wP || wP === YP) {
              const sP = -1 === wP ? YP : 0;
              if (!AP.isCompressed && AP.isFourCC) {
                JP.format = 5, iP = nP * DP * 4;
                let AP = null;
                if (PP._badOS || PP._badDesktopOS || !qP.textureHalfFloat && !qP.textureFloat) 128 === OP ? (AP = yP._GetFloatAsUIntRGBAArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer, sP), xP && 0 == sP && xP.push(yP._GetFloatRGBAArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer, sP))) : 64 === OP && (AP = yP._GetHalfFloatAsUIntRGBAArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer, sP), xP && 0 == sP && xP.push(yP._GetHalfFloatAsFloatRGBAArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer, sP))), JP.type = 0;
                else {
                  const PP = qP.textureFloat && (pP && qP.textureFloatLinearFiltering || !pP),
                    fP = qP.textureHalfFloat && (pP && qP.textureHalfFloatLinearFiltering || !pP),
                    SP = (128 === OP || 64 === OP && !fP) && PP ? 1 : (64 === OP || 128 === OP && !PP) && fP ? 2 : 0;
                  let GP, lP = null;
                  if (128 === OP) switch (SP) {
                    case 1:
                      GP = yP._GetFloatRGBAArrayBuffer, lP = null;
                      break;
                    case 2:
                      GP = yP._GetFloatAsHalfFloatRGBAArrayBuffer, lP = yP._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      GP = yP._GetFloatAsUIntRGBAArrayBuffer, lP = yP._GetFloatRGBAArrayBuffer
                  } else switch (SP) {
                    case 1:
                      GP = yP._GetHalfFloatAsFloatRGBAArrayBuffer, lP = null;
                      break;
                    case 2:
                      GP = yP._GetHalfFloatRGBAArrayBuffer, lP = yP._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      GP = yP._GetHalfFloatAsUIntRGBAArrayBuffer, lP = yP._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  JP.type = SP, AP = GP(nP, DP, RP.byteOffset + TP, iP, RP.buffer, sP), xP && 0 == sP && xP.push(lP ? lP(nP, DP, RP.byteOffset + TP, iP, RP.buffer, sP) : AP)
                }
                AP && PP._uploadDataToTextureDirectly(JP, AP, fP, sP)
              } else if (AP.isRGB) JP.type = 0, 24 === OP ? (JP.format = 4, iP = nP * DP * 3, hP = yP._GetRGBArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer, oP, NP, cP), PP._uploadDataToTextureDirectly(JP, hP, fP, sP)) : (JP.format = 5, iP = nP * DP * 4, hP = yP._GetRGBAArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer, oP, NP, cP, FP), PP._uploadDataToTextureDirectly(JP, hP, fP, sP));
              else if (AP.isLuminance) {
                const AP = PP._getUnpackAlignement(),
                  SP = nP;
                iP = Math.floor((nP + AP - 1) / AP) * AP * (DP - 1) + SP, hP = yP._GetLuminanceArrayBuffer(nP, DP, RP.byteOffset + TP, iP, RP.buffer), JP.format = 1, JP.type = 0, PP._uploadDataToTextureDirectly(JP, hP, fP, sP)
              } else iP = Math.max(4, nP) / 4 * Math.max(4, DP) / 4 * mP, hP = new Uint8Array(RP.buffer, RP.byteOffset + TP, iP), JP.type = 0, PP._uploadCompressedDataToTextureDirectly(JP, WP, nP, DP, hP, fP, sP)
            }
            TP += OP ? nP * DP * (OP / 8) : iP, nP *= .5, DP *= .5, nP = Math.max(1, nP), DP = Math.max(1, DP)
          }
          if (void 0 !== zP) break
        }
        xP && xP.length > 0 ? AP.sphericalPolynomial = sP.d.ConvertCubeMapToSphericalPolynomial({
          size: HP[4],
          right: xP[0],
          left: xP[1],
          up: xP[2],
          down: xP[3],
          front: xP[4],
          back: xP[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : AP.sphericalPolynomial = void 0
      }
    }
    yP.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);