export const id = 631;
export const ids = [630, 631];
export const modules = {
  54657: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _DDSTextureLoader: () => PC
    });
    var oC = lC(42517),
      aC = lC(54642);
    class PC {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(CC, DC, lC, PC) {
        const AC = DC.eQ();
        let KC, LC = !1,
          vC = 1e3;
        if (Array.isArray(CC))
          for (let oC = 0; oC < CC.length; oC++) {
            const lC = CC[oC];
            KC = aC.DDSTools.GetDDSInfo(lC), DC.width = KC.width, DC.height = KC.height, LC = (KC.isRGB || KC.isLuminance || KC.mipmapCount > 1) && DC.generateMipMaps, AC._unpackFlipY(KC.isCompressed), aC.DDSTools.UploadDDSLevels(AC, DC, lC, KC, LC, 6, -1, oC), KC.isFourCC || 1 !== KC.mipmapCount ? vC = KC.mipmapCount - 1 : AC.generateMipMapsForCubemap(DC)
          } else {
            const PC = CC;
            KC = aC.DDSTools.GetDDSInfo(PC), DC.width = KC.width, DC.height = KC.height, lC && (KC.sphericalPolynomial = new oC.i), LC = (KC.isRGB || KC.isLuminance || KC.mipmapCount > 1) && DC.generateMipMaps, AC._unpackFlipY(KC.isCompressed), aC.DDSTools.UploadDDSLevels(AC, DC, PC, KC, LC, 6), KC.isFourCC || 1 !== KC.mipmapCount ? vC = KC.mipmapCount - 1 : AC.generateMipMapsForCubemap(DC, !1)
          }
        AC._setCubeMapTextureParams(DC, LC, vC), DC.isReady = !0, DC.onLoadedObservable.notifyObservers(DC), DC.onLoadedObservable.clear(), PC && PC({
          isDDS: !0,
          width: DC.width,
          info: KC,
          data: CC,
          texture: DC
        })
      }
      loadData(CC, DC, lC) {
        const oC = aC.DDSTools.GetDDSInfo(CC),
          PC = (oC.isRGB || oC.isLuminance || oC.mipmapCount > 1) && DC.generateMipMaps && Math.max(oC.width, oC.height) >> oC.mipmapCount - 1 === 1;
        lC(oC.width, oC.height, PC, oC.isFourCC, (() => {
          aC.DDSTools.UploadDDSLevels(DC.eQ(), DC, CC, oC, PC, 1)
        }))
      }
    }
  },
  54648: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(42517),
      AC = lC(39147),
      KC = lC(39268);
    class LC {
      constructor(CC, DC, lC, oC) {
        this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
      }
    }
    class vC {
      static _NearestPow2Floor(CC) {
        return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(CC) {
        if (!CC.isCube) return null;
        CC.YV()?.eQ().flushFramebuffer();
        const DC = CC.getSize().width,
          lC = CC._sphericalPolynomialTargetSize,
          oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
          aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
          PC = oC > 0 && oC < DC && aC,
          AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
          KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
          LC = CC.readPixels(0, AC, void 0, !1),
          vC = CC.readPixels(1, AC, void 0, !1);
        let bC, cC;
        CC.isRenderTarget ? (bC = CC.readPixels(3, AC, void 0, !1), cC = CC.readPixels(2, AC, void 0, !1)) : (bC = CC.readPixels(2, AC, void 0, !1), cC = CC.readPixels(3, AC, void 0, !1));
        const hC = CC.readPixels(4, AC, void 0, !1),
          kC = CC.readPixels(5, AC, void 0, !1),
          QC = CC.gammaSpace,
          rC = oC > 0 && oC < DC && !PC;
        return new Promise((CC => {
          Promise.all([vC, LC, bC, cC, hC, kC]).then((lC => {
            let [aC, PC, AC, LC, vC, bC] = lC, cC = KC;
            if (rC) {
              const CC = 4;
              aC = this._DownsampleFace(aC, DC, oC, CC), PC = this._DownsampleFace(PC, DC, oC, CC), AC = this._DownsampleFace(AC, DC, oC, CC), LC = this._DownsampleFace(LC, DC, oC, CC), vC = this._DownsampleFace(vC, DC, oC, CC), bC = this._DownsampleFace(bC, DC, oC, CC), cC = oC
            }
            const hC = {
              size: cC,
              right: PC,
              left: aC,
              up: AC,
              down: LC,
              front: vC,
              back: bC,
              format: 5,
              type: aC instanceof Float32Array ? 1 : 0,
              gammaSpace: QC
            };
            CC(this.ConvertCubeMapToSphericalPolynomial(hC))
          }))
        }))
      }
      static _AreaElement(CC, DC) {
        return Math.atan2(CC * DC, Math.sqrt(CC * CC + DC * DC + 1))
      }
      static _DownsampleFace(CC, DC, lC, oC) {
        const aC = CC instanceof Float32Array ? CC : Float32Array.from(CC),
          PC = lC * lC * oC,
          AC = new Float32Array(PC),
          KC = DC / lC,
          LC = 1 / (KC * KC);
        for (let bC = 0; bC < lC; bC++) {
          const CC = Math.floor(bC * KC),
            PC = Math.floor((bC + 1) * KC);
          for (let vC = 0; vC < lC; vC++) {
            const cC = Math.floor(vC * KC),
              hC = Math.floor((vC + 1) * KC),
              kC = (bC * lC + vC) * oC;
            for (let lC = 0; lC < oC; lC++) {
              let KC = 0;
              for (let AC = CC; AC < PC; AC++)
                for (let CC = cC; CC < hC; CC++) KC += aC[(AC * DC + CC) * oC + lC];
              AC[kC + lC] = KC * LC
            }
          }
        }
        if (CC instanceof Float32Array) return AC;
        const vC = new(0, CC.constructor)(PC);
        for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
        return vC
      }
      static ConvertCubeMapToSphericalPolynomial(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = DC > 0 ? this._NearestPow2Floor(DC) : 0;
        if (lC > 0 && CC.size > lC) {
          const DC = 5 === CC.format ? 4 : 3,
            oC = ["right", "left", "up", "down", "front", "back"],
            aC = {};
          for (const PC of oC) aC[PC] = this._DownsampleFace(CC[PC], CC.size, lC, DC);
          CC = {
            ...CC,
            ...aC,
            size: lC
          }
        }
        const oC = new PC.e;
        let LC = 0;
        const vC = 2 / CC.size,
          bC = vC,
          cC = .5 * vC,
          hC = cC - 1;
        for (let PC = 0; PC < 6; PC++) {
          const DC = this._FileFaces[PC],
            lC = CC[DC.name];
          let kC = hC;
          const QC = 5 === CC.format ? 4 : 3;
          for (let PC = 0; PC < CC.size; PC++) {
            let rC = hC;
            for (let bC = 0; bC < CC.size; bC++) {
              const hC = DC.worldAxisForFileX.scale(rC).add(DC.worldAxisForFileY.scale(kC)).add(DC.worldAxisForNormal);
              hC.normalize();
              const yC = this._AreaElement(rC - cC, kC - cC) - this._AreaElement(rC - cC, kC + cC) - this._AreaElement(rC + cC, kC - cC) + this._AreaElement(rC + cC, kC + cC);
              let iC = lC[PC * CC.size * QC + bC * QC + 0],
                XC = lC[PC * CC.size * QC + bC * QC + 1],
                RC = lC[PC * CC.size * QC + bC * QC + 2];
              isNaN(iC) && (iC = 0), isNaN(XC) && (XC = 0), isNaN(RC) && (RC = 0), 0 === CC.type && (iC /= 255, XC /= 255, RC /= 255), CC.gammaSpace && (iC = Math.pow((0, aC.Clamp)(iC), AC.i), XC = Math.pow((0, aC.Clamp)(XC), AC.i), RC = Math.pow((0, aC.Clamp)(RC), AC.i));
              const EC = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const CC = Math.max(iC, XC, RC);
                if (CC > EC) {
                  const DC = EC / CC;
                  iC *= DC, XC *= DC, RC *= DC
                }
              } else iC = (0, aC.Clamp)(iC, 0, EC), XC = (0, aC.Clamp)(XC, 0, EC), RC = (0, aC.Clamp)(RC, 0, EC);
              const xC = new KC.e(iC, XC, RC);
              oC.addLight(hC, xC, yC), LC += yC, rC += vC
            }
            kC += bC
          }
        }
        const kC = 6 * (4 * Math.PI) / 6 / LC;
        return oC.scaleInPlace(kC), oC.convertIncidentRadianceToIrradiance(), oC.convertIrradianceToLambertianRadiance(), PC.i.FromHarmonics(oC)
      }
    }
    vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, -1)), new LC("front", new oC.k(0, 0, 1), new oC.k(1, 0, 0), new oC.k(0, -1, 0)), new LC("back", new oC.k(0, 0, -1), new oC.k(-1, 0, 0), new oC.k(0, -1, 0))], vC.MAX_HDRI_VALUE = 4096, vC.PRESERVE_CLAMPED_COLORS = !1
  },
  54642: (CC, DC, lC) => {
    lC.d(DC, {
      DDSTools: () => QC
    });
    var oC = lC(39177),
      aC = lC(40814),
      PC = lC(54648),
      AC = lC(42619);
    const KC = 131072,
      LC = 131072;

    function vC(CC) {
      return CC.charCodeAt(0) + (CC.charCodeAt(1) << 8) + (CC.charCodeAt(2) << 16) + (CC.charCodeAt(3) << 24)
    }
    const bC = vC("DXT1"),
      cC = vC("DXT3"),
      hC = vC("DXT5"),
      kC = vC("DX10");
    class QC {
      static GetDDSInfo(CC) {
        const DC = new Int32Array(CC.buffer, CC.byteOffset, 31),
          lC = new Int32Array(CC.buffer, CC.byteOffset, 35);
        let oC = 1;
        DC[2] & KC && (oC = Math.max(1, DC[7]));
        const aC = DC[21],
          PC = aC === kC ? lC[32] : 0;
        let AC = 0;
        switch (aC) {
          case 113:
            AC = 2;
            break;
          case 116:
            AC = 1;
            break;
          case kC:
            if (10 === PC) {
              AC = 2;
              break
            }
            if (2 === PC) {
              AC = 1;
              break
            }
        }
        return {
          width: DC[4],
          height: DC[3],
          mipmapCount: oC,
          isFourCC: 4 === (4 & DC[20]),
          isRGB: 64 === (64 & DC[20]),
          isLuminance: (DC[20] & LC) === LC,
          isCube: 512 === (512 & DC[28]),
          isCompressed: aC === bC || aC === cC || aC === hC,
          dxgiFormat: PC,
          textureType: AC
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
        const KC = new Float32Array(oC),
          LC = new Uint16Array(aC, lC);
        let vC = 0;
        for (let bC = 0; bC < DC; bC++)
          for (let DC = 0; DC < CC; DC++) {
            const lC = 4 * (DC + bC * CC);
            KC[vC] = (0, AC.d)(LC[lC]), KC[vC + 1] = (0, AC.d)(LC[lC + 1]), KC[vC + 2] = (0, AC.d)(LC[lC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = PC : KC[vC + 3] = (0, AC.d)(LC[lC + 3]), vC += 4
          }
        return KC
      }
      static _GetHalfFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
        if (QC.StoreLODInAlphaChannel) {
          const KC = new Uint16Array(oC),
            LC = new Uint16Array(aC, lC);
          let vC = 0;
          for (let lC = 0; lC < DC; lC++)
            for (let DC = 0; DC < CC; DC++) {
              const oC = 4 * (DC + lC * CC);
              KC[vC] = LC[oC], KC[vC + 1] = LC[oC + 1], KC[vC + 2] = LC[oC + 2], KC[vC + 3] = (0, AC.g)(PC), vC += 4
            }
          return KC
        }
        return new Uint16Array(aC, lC, oC)
      }
      static _GetFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
        if (QC.StoreLODInAlphaChannel) {
          const AC = new Float32Array(oC),
            KC = new Float32Array(aC, lC);
          let LC = 0;
          for (let lC = 0; lC < DC; lC++)
            for (let DC = 0; DC < CC; DC++) {
              const oC = 4 * (DC + lC * CC);
              AC[LC] = KC[oC], AC[LC + 1] = KC[oC + 1], AC[LC + 2] = KC[oC + 2], AC[LC + 3] = PC, LC += 4
            }
          return AC
        }
        return new Float32Array(aC, lC, oC)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
        const KC = new Uint16Array(oC),
          LC = new Float32Array(aC, lC);
        let vC = 0;
        for (let bC = 0; bC < DC; bC++)
          for (let DC = 0; DC < CC; DC++) KC[vC] = (0, AC.g)(LC[vC]), KC[vC + 1] = (0, AC.g)(LC[vC + 1]), KC[vC + 2] = (0, AC.g)(LC[vC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = (0, AC.g)(PC) : KC[vC + 3] = (0, AC.g)(LC[vC + 3]), vC += 4;
        return KC
      }
      static _GetFloatAsUIntRGBAArrayBuffer(CC, DC, lC, aC, PC, AC) {
        const KC = new Uint8Array(aC),
          LC = new Float32Array(PC, lC);
        let vC = 0;
        for (let bC = 0; bC < DC; bC++)
          for (let DC = 0; DC < CC; DC++) {
            const lC = 4 * (DC + bC * CC);
            KC[vC] = 255 * (0, oC.Clamp)(LC[lC]), KC[vC + 1] = 255 * (0, oC.Clamp)(LC[lC + 1]), KC[vC + 2] = 255 * (0, oC.Clamp)(LC[lC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = AC : KC[vC + 3] = 255 * (0, oC.Clamp)(LC[lC + 3]), vC += 4
          }
        return KC
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(CC, DC, lC, aC, PC, KC) {
        const LC = new Uint8Array(aC),
          vC = new Uint16Array(PC, lC);
        let bC = 0;
        for (let cC = 0; cC < DC; cC++)
          for (let DC = 0; DC < CC; DC++) {
            const lC = 4 * (DC + cC * CC);
            LC[bC] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC])), LC[bC + 1] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC + 1])), LC[bC + 2] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC + 2])), QC.StoreLODInAlphaChannel ? LC[bC + 3] = KC : LC[bC + 3] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC + 3])), bC += 4
          }
        return LC
      }
      static _GetRGBAArrayBuffer(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = new Uint8Array(oC),
          bC = new Uint8Array(aC, lC);
        let cC = 0;
        for (let hC = 0; hC < DC; hC++)
          for (let DC = 0; DC < CC; DC++) {
            const lC = 4 * (DC + hC * CC);
            vC[cC] = bC[lC + PC], vC[cC + 1] = bC[lC + AC], vC[cC + 2] = bC[lC + KC], vC[cC + 3] = bC[lC + LC], cC += 4
          }
        return vC
      }
      static _ExtractLongWordOrder(CC) {
        return 0 === CC || 255 === CC || -16777216 === CC ? 0 : 1 + QC._ExtractLongWordOrder(CC >> 8)
      }
      static _GetRGBArrayBuffer(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = new Uint8Array(oC),
          vC = new Uint8Array(aC, lC);
        let bC = 0;
        for (let cC = 0; cC < DC; cC++)
          for (let DC = 0; DC < CC; DC++) {
            const lC = 3 * (DC + cC * CC);
            LC[bC] = vC[lC + PC], LC[bC + 1] = vC[lC + AC], LC[bC + 2] = vC[lC + KC], bC += 3
          }
        return LC
      }
      static _GetLuminanceArrayBuffer(CC, DC, lC, oC, aC) {
        const PC = new Uint8Array(oC),
          AC = new Uint8Array(aC, lC);
        let KC = 0;
        for (let LC = 0; LC < DC; LC++)
          for (let DC = 0; DC < CC; DC++) {
            const lC = DC + LC * CC;
            PC[KC] = AC[lC], KC++
          }
        return PC
      }
      static UploadDDSLevels(CC, DC, lC, oC, AC, LC) {
        let vC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          rC = arguments.length > 7 ? arguments[7] : void 0,
          yC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          iC = null;
        oC.sphericalPolynomial && (iC = []);
        const XC = !!CC.getCaps().s3tc;
        DC.generateMipMaps = AC;
        const RC = new Int32Array(lC.buffer, lC.byteOffset, 31);
        let EC, xC, nC, wC, uC, jC, SC, BC = 0,
          sC = 0,
          ZC = 1;
        if (542327876 !== RC[0]) return void aC.c.Error("Invalid magic number in DDS header");
        if (!oC.isFourCC && !oC.isRGB && !oC.isLuminance) return void aC.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (oC.isCompressed && !XC) return void aC.c.Error("Compressed textures are not supported on this platform.");
        let UC = RC[22];
        wC = RC[1] + 4;
        let TC = !1;
        if (oC.isFourCC) switch (EC = RC[21], EC) {
          case bC:
            ZC = 8, sC = 33777;
            break;
          case cC:
            ZC = 16, sC = 33778;
            break;
          case hC:
            ZC = 16, sC = 33779;
            break;
          case 113:
            TC = !0, UC = 64;
            break;
          case 116:
            TC = !0, UC = 128;
            break;
          case kC: {
            wC += 20;
            let CC = !1;
            switch (oC.dxgiFormat) {
              case 10:
                TC = !0, UC = 64, CC = !0;
                break;
              case 2:
                TC = !0, UC = 128, CC = !0;
                break;
              case 88:
                oC.isRGB = !0, oC.isFourCC = !1, UC = 32, CC = !0
            }
            if (CC) break
          }
          default:
            return void aC.c.Error(["Unsupported FourCC code:", (dC = EC, String.fromCharCode(255 & dC, dC >> 8 & 255, dC >> 16 & 255, dC >> 24 & 255))])
        }
        var dC;
        const MC = QC._ExtractLongWordOrder(RC[23]),
          IC = QC._ExtractLongWordOrder(RC[24]),
          eC = QC._ExtractLongWordOrder(RC[25]),
          qC = QC._ExtractLongWordOrder(RC[26]);
        TC && (sC = CC._getRGBABufferInternalSizedFormat(oC.textureType)), jC = 1, RC[2] & KC && !1 !== AC && (jC = Math.max(1, RC[7]));
        const tC = rC || 0,
          FC = CC.getCaps();
        for (let aC = tC; aC < LC; aC++) {
          for (xC = RC[4], nC = RC[3], SC = 0; SC < jC; ++SC) {
            if (-1 === vC || vC === SC) {
              const PC = -1 === vC ? SC : 0;
              if (!oC.isCompressed && oC.isFourCC) {
                DC.format = 5, BC = xC * nC * 4;
                let oC = null;
                if (CC._badOS || CC._badDesktopOS || !FC.textureHalfFloat && !FC.textureFloat) 128 === UC ? (oC = QC._GetFloatAsUIntRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC), iC && 0 == PC && iC.push(QC._GetFloatRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC))) : 64 === UC && (oC = QC._GetHalfFloatAsUIntRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC), iC && 0 == PC && iC.push(QC._GetHalfFloatAsFloatRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC))), DC.type = 0;
                else {
                  const CC = FC.textureFloat && (yC && FC.textureFloatLinearFiltering || !yC),
                    aC = FC.textureHalfFloat && (yC && FC.textureHalfFloatLinearFiltering || !yC),
                    AC = (128 === UC || 64 === UC && !aC) && CC ? 1 : (64 === UC || 128 === UC && !CC) && aC ? 2 : 0;
                  let KC, LC = null;
                  if (128 === UC) switch (AC) {
                    case 1:
                      KC = QC._GetFloatRGBAArrayBuffer, LC = null;
                      break;
                    case 2:
                      KC = QC._GetFloatAsHalfFloatRGBAArrayBuffer, LC = QC._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KC = QC._GetFloatAsUIntRGBAArrayBuffer, LC = QC._GetFloatRGBAArrayBuffer
                  } else switch (AC) {
                    case 1:
                      KC = QC._GetHalfFloatAsFloatRGBAArrayBuffer, LC = null;
                      break;
                    case 2:
                      KC = QC._GetHalfFloatRGBAArrayBuffer, LC = QC._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KC = QC._GetHalfFloatAsUIntRGBAArrayBuffer, LC = QC._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  DC.type = AC, oC = KC(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC), iC && 0 == PC && iC.push(LC ? LC(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC) : oC)
                }
                oC && CC._uploadDataToTextureDirectly(DC, oC, aC, PC)
              } else if (oC.isRGB) DC.type = 0, 24 === UC ? (DC.format = 4, BC = xC * nC * 3, uC = QC._GetRGBArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, MC, IC, eC), CC._uploadDataToTextureDirectly(DC, uC, aC, PC)) : (DC.format = 5, BC = xC * nC * 4, uC = QC._GetRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, MC, IC, eC, qC), CC._uploadDataToTextureDirectly(DC, uC, aC, PC));
              else if (oC.isLuminance) {
                const oC = CC._getUnpackAlignement(),
                  AC = xC;
                BC = Math.floor((xC + oC - 1) / oC) * oC * (nC - 1) + AC, uC = QC._GetLuminanceArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer), DC.format = 1, DC.type = 0, CC._uploadDataToTextureDirectly(DC, uC, aC, PC)
              } else BC = Math.max(4, xC) / 4 * Math.max(4, nC) / 4 * ZC, uC = new Uint8Array(lC.buffer, lC.byteOffset + wC, BC), DC.type = 0, CC._uploadCompressedDataToTextureDirectly(DC, sC, xC, nC, uC, aC, PC)
            }
            wC += UC ? xC * nC * (UC / 8) : BC, xC *= .5, nC *= .5, xC = Math.max(1, xC), nC = Math.max(1, nC)
          }
          if (void 0 !== rC) break
        }
        iC && iC.length > 0 ? oC.sphericalPolynomial = PC.d.ConvertCubeMapToSphericalPolynomial({
          size: RC[4],
          right: iC[0],
          left: iC[1],
          up: iC[2],
          down: iC[3],
          front: iC[4],
          back: iC[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : oC.sphericalPolynomial = void 0
      }
    }
    QC.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);