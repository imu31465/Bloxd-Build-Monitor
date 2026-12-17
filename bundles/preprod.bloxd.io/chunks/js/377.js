export const id = 377;
export const ids = [376, 377];
export const modules = {
  56082: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _DDSTextureLoader: () => HO
    });
    var TO = MO(43175),
      SO = MO(56062);
    class HO {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(OO, DO, MO, HO) {
        const IO = DO.Dp();
        let uO, kO = !1,
          aO = 1e3;
        if (Array.isArray(OO))
          for (let TO = 0; TO < OO.length; TO++) {
            const MO = OO[TO];
            uO = SO.DDSTools.GetDDSInfo(MO), DO.width = uO.width, DO.height = uO.height, kO = (uO.isRGB || uO.isLuminance || uO.mipmapCount > 1) && DO.generateMipMaps, IO._unpackFlipY(uO.isCompressed), SO.DDSTools.UploadDDSLevels(IO, DO, MO, uO, kO, 6, -1, TO), uO.isFourCC || 1 !== uO.mipmapCount ? aO = uO.mipmapCount - 1 : IO.generateMipMapsForCubemap(DO)
          } else {
            const HO = OO;
            uO = SO.DDSTools.GetDDSInfo(HO), DO.width = uO.width, DO.height = uO.height, MO && (uO.sphericalPolynomial = new TO.e), kO = (uO.isRGB || uO.isLuminance || uO.mipmapCount > 1) && DO.generateMipMaps, IO._unpackFlipY(uO.isCompressed), SO.DDSTools.UploadDDSLevels(IO, DO, HO, uO, kO, 6), uO.isFourCC || 1 !== uO.mipmapCount ? aO = uO.mipmapCount - 1 : IO.generateMipMapsForCubemap(DO, !1)
          }
        IO._setCubeMapTextureParams(DO, kO, aO), DO.isReady = !0, DO.onLoadedObservable.notifyObservers(DO), DO.onLoadedObservable.clear(), HO && HO({
          isDDS: !0,
          width: DO.width,
          info: uO,
          data: OO,
          texture: DO
        })
      }
      loadData(OO, DO, MO) {
        const TO = SO.DDSTools.GetDDSInfo(OO),
          HO = (TO.isRGB || TO.isLuminance || TO.mipmapCount > 1) && DO.generateMipMaps && Math.max(TO.width, TO.height) >> TO.mipmapCount - 1 === 1;
        MO(TO.width, TO.height, HO, TO.isFourCC, (() => {
          SO.DDSTools.UploadDDSLevels(DO.Dp(), DO, OO, TO, HO, 1)
        }))
      }
    }
  },
  56069: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO
    });
    var TO = MO(43183),
      SO = MO(43201),
      HO = MO(43175),
      IO = MO(43192),
      uO = MO(43256);
    class kO {
      constructor(OO, DO, MO, TO) {
        this.name = OO, this.worldAxisForNormal = DO, this.worldAxisForFileX = MO, this.worldAxisForFileY = TO
      }
    }
    class aO {
      static _NearestPow2Floor(OO) {
        return OO <= 1 ? 1 : 1 << Math.floor(Math.log2(OO))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(OO) {
        if (!OO.isCube) return null;
        OO.iG()?.Dp().flushFramebuffer();
        const DO = OO.getSize().width,
          MO = OO._sphericalPolynomialTargetSize,
          TO = MO > 0 ? this._NearestPow2Floor(MO) : 0,
          SO = !OO.noMipmap && !0 === OO._texture?.generateMipMaps,
          HO = TO > 0 && TO < DO && SO,
          IO = HO ? Math.max(0, Math.round(Math.log2(DO / TO))) : 0,
          uO = HO ? Math.max(1, Math.floor(DO / Math.pow(2, IO))) : DO,
          kO = OO.readPixels(0, IO, void 0, !1),
          aO = OO.readPixels(1, IO, void 0, !1);
        let QO, LO;
        OO.isRenderTarget ? (QO = OO.readPixels(3, IO, void 0, !1), LO = OO.readPixels(2, IO, void 0, !1)) : (QO = OO.readPixels(2, IO, void 0, !1), LO = OO.readPixels(3, IO, void 0, !1));
        const gO = OO.readPixels(4, IO, void 0, !1),
          zO = OO.readPixels(5, IO, void 0, !1),
          EO = OO.gammaSpace,
          PO = TO > 0 && TO < DO && !HO;
        return new Promise((OO => {
          Promise.all([aO, kO, QO, LO, gO, zO]).then((MO => {
            let [SO, HO, IO, kO, aO, QO] = MO, LO = uO;
            if (PO) {
              const OO = 4;
              SO = this._DownsampleFace(SO, DO, TO, OO), HO = this._DownsampleFace(HO, DO, TO, OO), IO = this._DownsampleFace(IO, DO, TO, OO), kO = this._DownsampleFace(kO, DO, TO, OO), aO = this._DownsampleFace(aO, DO, TO, OO), QO = this._DownsampleFace(QO, DO, TO, OO), LO = TO
            }
            const gO = {
              size: LO,
              right: HO,
              left: SO,
              up: IO,
              down: kO,
              front: aO,
              back: QO,
              format: 5,
              type: SO instanceof Float32Array ? 1 : 0,
              gammaSpace: EO
            };
            OO(this.ConvertCubeMapToSphericalPolynomial(gO))
          }))
        }))
      }
      static _AreaElement(OO, DO) {
        return Math.atan2(OO * DO, Math.sqrt(OO * OO + DO * DO + 1))
      }
      static _DownsampleFace(OO, DO, MO, TO) {
        const SO = OO instanceof Float32Array ? OO : Float32Array.from(OO),
          HO = MO * MO * TO,
          IO = new Float32Array(HO),
          uO = DO / MO,
          kO = 1 / (uO * uO);
        for (let QO = 0; QO < MO; QO++) {
          const OO = Math.floor(QO * uO),
            HO = Math.floor((QO + 1) * uO);
          for (let aO = 0; aO < MO; aO++) {
            const LO = Math.floor(aO * uO),
              gO = Math.floor((aO + 1) * uO),
              zO = (QO * MO + aO) * TO;
            for (let MO = 0; MO < TO; MO++) {
              let uO = 0;
              for (let IO = OO; IO < HO; IO++)
                for (let OO = LO; OO < gO; OO++) uO += SO[(IO * DO + OO) * TO + MO];
              IO[zO + MO] = uO * kO
            }
          }
        }
        if (OO instanceof Float32Array) return IO;
        const aO = new(0, OO.constructor)(HO);
        for (let QO = 0; QO < HO; QO++) aO[QO] = IO[QO] + .5 | 0;
        return aO
      }
      static ConvertCubeMapToSphericalPolynomial(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = DO > 0 ? this._NearestPow2Floor(DO) : 0;
        if (MO > 0 && OO.size > MO) {
          const DO = 5 === OO.format ? 4 : 3,
            TO = ["right", "left", "up", "down", "front", "back"],
            SO = {};
          for (const HO of TO) SO[HO] = this._DownsampleFace(OO[HO], OO.size, MO, DO);
          OO = {
            ...OO,
            ...SO,
            size: MO
          }
        }
        const TO = new HO.b;
        let kO = 0;
        const aO = 2 / OO.size,
          QO = aO,
          LO = .5 * aO,
          gO = LO - 1;
        for (let HO = 0; HO < 6; HO++) {
          const DO = this._FileFaces[HO],
            MO = OO[DO.name];
          let zO = gO;
          const EO = 5 === OO.format ? 4 : 3;
          for (let HO = 0; HO < OO.size; HO++) {
            let PO = gO;
            for (let QO = 0; QO < OO.size; QO++) {
              const gO = DO.worldAxisForFileX.scale(PO).add(DO.worldAxisForFileY.scale(zO)).add(DO.worldAxisForNormal);
              gO.normalize();
              const xO = this._AreaElement(PO - LO, zO - LO) - this._AreaElement(PO - LO, zO + LO) - this._AreaElement(PO + LO, zO - LO) + this._AreaElement(PO + LO, zO + LO);
              let XO = MO[HO * OO.size * EO + QO * EO + 0],
                pO = MO[HO * OO.size * EO + QO * EO + 1],
                wO = MO[HO * OO.size * EO + QO * EO + 2];
              isNaN(XO) && (XO = 0), isNaN(pO) && (pO = 0), isNaN(wO) && (wO = 0), 0 === OO.type && (XO /= 255, pO /= 255, wO /= 255), OO.gammaSpace && (XO = Math.pow((0, SO.e)(XO), IO.f), pO = Math.pow((0, SO.e)(pO), IO.f), wO = Math.pow((0, SO.e)(wO), IO.f));
              const CO = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const OO = Math.max(XO, pO, wO);
                if (OO > CO) {
                  const DO = CO / OO;
                  XO *= DO, pO *= DO, wO *= DO
                }
              } else XO = (0, SO.e)(XO, 0, CO), pO = (0, SO.e)(pO, 0, CO), wO = (0, SO.e)(wO, 0, CO);
              const ZO = new uO.c(XO, pO, wO);
              TO.addLight(gO, ZO, xO), kO += xO, PO += aO
            }
            zO += QO
          }
        }
        const zO = 6 * (4 * Math.PI) / 6 / kO;
        return TO.scaleInPlace(zO), TO.convertIncidentRadianceToIrradiance(), TO.convertIrradianceToLambertianRadiance(), HO.e.FromHarmonics(TO)
      }
    }
    aO._FileFaces = [new kO("right", new TO.p(1, 0, 0), new TO.p(0, 0, -1), new TO.p(0, -1, 0)), new kO("left", new TO.p(-1, 0, 0), new TO.p(0, 0, 1), new TO.p(0, -1, 0)), new kO("up", new TO.p(0, 1, 0), new TO.p(1, 0, 0), new TO.p(0, 0, 1)), new kO("down", new TO.p(0, -1, 0), new TO.p(1, 0, 0), new TO.p(0, 0, -1)), new kO("front", new TO.p(0, 0, 1), new TO.p(1, 0, 0), new TO.p(0, -1, 0)), new kO("back", new TO.p(0, 0, -1), new TO.p(-1, 0, 0), new TO.p(0, -1, 0))], aO.MAX_HDRI_VALUE = 4096, aO.PRESERVE_CLAMPED_COLORS = !1
  },
  56062: (OO, DO, MO) => {
    MO.d(DO, {
      DDSTools: () => EO
    });
    var TO = MO(43201),
      SO = MO(43048),
      HO = MO(56069),
      IO = MO(43295);
    const uO = 131072,
      kO = 131072;

    function aO(OO) {
      return OO.charCodeAt(0) + (OO.charCodeAt(1) << 8) + (OO.charCodeAt(2) << 16) + (OO.charCodeAt(3) << 24)
    }
    const QO = aO("DXT1"),
      LO = aO("DXT3"),
      gO = aO("DXT5"),
      zO = aO("DX10");
    class EO {
      static GetDDSInfo(OO) {
        const DO = new Int32Array(OO.buffer, OO.byteOffset, 31),
          MO = new Int32Array(OO.buffer, OO.byteOffset, 35);
        let TO = 1;
        DO[2] & uO && (TO = Math.max(1, DO[7]));
        const SO = DO[21],
          HO = SO === zO ? MO[32] : 0;
        let IO = 0;
        switch (SO) {
          case 113:
            IO = 2;
            break;
          case 116:
            IO = 1;
            break;
          case zO:
            if (10 === HO) {
              IO = 2;
              break
            }
            if (2 === HO) {
              IO = 1;
              break
            }
        }
        return {
          width: DO[4],
          height: DO[3],
          mipmapCount: TO,
          isFourCC: 4 === (4 & DO[20]),
          isRGB: 64 === (64 & DO[20]),
          isLuminance: (DO[20] & kO) === kO,
          isCube: 512 === (512 & DO[28]),
          isCompressed: SO === QO || SO === LO || SO === gO,
          dxgiFormat: HO,
          textureType: IO
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(OO, DO, MO, TO, SO, HO) {
        const uO = new Float32Array(TO),
          kO = new Uint16Array(SO, MO);
        let aO = 0;
        for (let QO = 0; QO < DO; QO++)
          for (let DO = 0; DO < OO; DO++) {
            const MO = 4 * (DO + QO * OO);
            uO[aO] = (0, IO.e)(kO[MO]), uO[aO + 1] = (0, IO.e)(kO[MO + 1]), uO[aO + 2] = (0, IO.e)(kO[MO + 2]), EO.StoreLODInAlphaChannel ? uO[aO + 3] = HO : uO[aO + 3] = (0, IO.e)(kO[MO + 3]), aO += 4
          }
        return uO
      }
      static _GetHalfFloatRGBAArrayBuffer(OO, DO, MO, TO, SO, HO) {
        if (EO.StoreLODInAlphaChannel) {
          const uO = new Uint16Array(TO),
            kO = new Uint16Array(SO, MO);
          let aO = 0;
          for (let MO = 0; MO < DO; MO++)
            for (let DO = 0; DO < OO; DO++) {
              const TO = 4 * (DO + MO * OO);
              uO[aO] = kO[TO], uO[aO + 1] = kO[TO + 1], uO[aO + 2] = kO[TO + 2], uO[aO + 3] = (0, IO.l)(HO), aO += 4
            }
          return uO
        }
        return new Uint16Array(SO, MO, TO)
      }
      static _GetFloatRGBAArrayBuffer(OO, DO, MO, TO, SO, HO) {
        if (EO.StoreLODInAlphaChannel) {
          const IO = new Float32Array(TO),
            uO = new Float32Array(SO, MO);
          let kO = 0;
          for (let MO = 0; MO < DO; MO++)
            for (let DO = 0; DO < OO; DO++) {
              const TO = 4 * (DO + MO * OO);
              IO[kO] = uO[TO], IO[kO + 1] = uO[TO + 1], IO[kO + 2] = uO[TO + 2], IO[kO + 3] = HO, kO += 4
            }
          return IO
        }
        return new Float32Array(SO, MO, TO)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(OO, DO, MO, TO, SO, HO) {
        const uO = new Uint16Array(TO),
          kO = new Float32Array(SO, MO);
        let aO = 0;
        for (let QO = 0; QO < DO; QO++)
          for (let DO = 0; DO < OO; DO++) uO[aO] = (0, IO.l)(kO[aO]), uO[aO + 1] = (0, IO.l)(kO[aO + 1]), uO[aO + 2] = (0, IO.l)(kO[aO + 2]), EO.StoreLODInAlphaChannel ? uO[aO + 3] = (0, IO.l)(HO) : uO[aO + 3] = (0, IO.l)(kO[aO + 3]), aO += 4;
        return uO
      }
      static _GetFloatAsUIntRGBAArrayBuffer(OO, DO, MO, SO, HO, IO) {
        const uO = new Uint8Array(SO),
          kO = new Float32Array(HO, MO);
        let aO = 0;
        for (let QO = 0; QO < DO; QO++)
          for (let DO = 0; DO < OO; DO++) {
            const MO = 4 * (DO + QO * OO);
            uO[aO] = 255 * (0, TO.e)(kO[MO]), uO[aO + 1] = 255 * (0, TO.e)(kO[MO + 1]), uO[aO + 2] = 255 * (0, TO.e)(kO[MO + 2]), EO.StoreLODInAlphaChannel ? uO[aO + 3] = IO : uO[aO + 3] = 255 * (0, TO.e)(kO[MO + 3]), aO += 4
          }
        return uO
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(OO, DO, MO, SO, HO, uO) {
        const kO = new Uint8Array(SO),
          aO = new Uint16Array(HO, MO);
        let QO = 0;
        for (let LO = 0; LO < DO; LO++)
          for (let DO = 0; DO < OO; DO++) {
            const MO = 4 * (DO + LO * OO);
            kO[QO] = 255 * (0, TO.e)((0, IO.e)(aO[MO])), kO[QO + 1] = 255 * (0, TO.e)((0, IO.e)(aO[MO + 1])), kO[QO + 2] = 255 * (0, TO.e)((0, IO.e)(aO[MO + 2])), EO.StoreLODInAlphaChannel ? kO[QO + 3] = uO : kO[QO + 3] = 255 * (0, TO.e)((0, IO.e)(aO[MO + 3])), QO += 4
          }
        return kO
      }
      static _GetRGBAArrayBuffer(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        const aO = new Uint8Array(TO),
          QO = new Uint8Array(SO, MO);
        let LO = 0;
        for (let gO = 0; gO < DO; gO++)
          for (let DO = 0; DO < OO; DO++) {
            const MO = 4 * (DO + gO * OO);
            aO[LO] = QO[MO + HO], aO[LO + 1] = QO[MO + IO], aO[LO + 2] = QO[MO + uO], aO[LO + 3] = QO[MO + kO], LO += 4
          }
        return aO
      }
      static _ExtractLongWordOrder(OO) {
        return 0 === OO || 255 === OO || -16777216 === OO ? 0 : 1 + EO._ExtractLongWordOrder(OO >> 8)
      }
      static _GetRGBArrayBuffer(OO, DO, MO, TO, SO, HO, IO, uO) {
        const kO = new Uint8Array(TO),
          aO = new Uint8Array(SO, MO);
        let QO = 0;
        for (let LO = 0; LO < DO; LO++)
          for (let DO = 0; DO < OO; DO++) {
            const MO = 3 * (DO + LO * OO);
            kO[QO] = aO[MO + HO], kO[QO + 1] = aO[MO + IO], kO[QO + 2] = aO[MO + uO], QO += 3
          }
        return kO
      }
      static _GetLuminanceArrayBuffer(OO, DO, MO, TO, SO) {
        const HO = new Uint8Array(TO),
          IO = new Uint8Array(SO, MO);
        let uO = 0;
        for (let kO = 0; kO < DO; kO++)
          for (let DO = 0; DO < OO; DO++) {
            const MO = DO + kO * OO;
            HO[uO] = IO[MO], uO++
          }
        return HO
      }
      static UploadDDSLevels(OO, DO, MO, TO, IO, kO) {
        let aO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          PO = arguments.length > 7 ? arguments[7] : void 0,
          xO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          XO = null;
        TO.sphericalPolynomial && (XO = []);
        const pO = !!OO.getCaps().s3tc;
        DO.generateMipMaps = IO;
        const wO = new Int32Array(MO.buffer, MO.byteOffset, 31);
        let CO, ZO, KO, UO, sO, AO, RO, jO = 0,
          eO = 0,
          yO = 1;
        if (542327876 !== wO[0]) return void SO.e.Error("Invalid magic number in DDS header");
        if (!TO.isFourCC && !TO.isRGB && !TO.isLuminance) return void SO.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (TO.isCompressed && !pO) return void SO.e.Error("Compressed textures are not supported on this platform.");
        let iO = wO[22];
        UO = wO[1] + 4;
        let YO = !1;
        if (TO.isFourCC) switch (CO = wO[21], CO) {
          case QO:
            yO = 8, eO = 33777;
            break;
          case LO:
            yO = 16, eO = 33778;
            break;
          case gO:
            yO = 16, eO = 33779;
            break;
          case 113:
            YO = !0, iO = 64;
            break;
          case 116:
            YO = !0, iO = 128;
            break;
          case zO: {
            UO += 20;
            let OO = !1;
            switch (TO.dxgiFormat) {
              case 10:
                YO = !0, iO = 64, OO = !0;
                break;
              case 2:
                YO = !0, iO = 128, OO = !0;
                break;
              case 88:
                TO.isRGB = !0, TO.isFourCC = !1, iO = 32, OO = !0
            }
            if (OO) break
          }
          default:
            return void SO.e.Error(["Unsupported FourCC code:", (WO = CO, String.fromCharCode(255 & WO, WO >> 8 & 255, WO >> 16 & 255, WO >> 24 & 255))])
        }
        var WO;
        const fO = EO._ExtractLongWordOrder(wO[23]),
          NO = EO._ExtractLongWordOrder(wO[24]),
          lO = EO._ExtractLongWordOrder(wO[25]),
          dO = EO._ExtractLongWordOrder(wO[26]);
        YO && (eO = OO._getRGBABufferInternalSizedFormat(TO.textureType)), AO = 1, wO[2] & uO && !1 !== IO && (AO = Math.max(1, wO[7]));
        const qO = PO || 0,
          hO = OO.getCaps();
        for (let SO = qO; SO < kO; SO++) {
          for (ZO = wO[4], KO = wO[3], RO = 0; RO < AO; ++RO) {
            if (-1 === aO || aO === RO) {
              const HO = -1 === aO ? RO : 0;
              if (!TO.isCompressed && TO.isFourCC) {
                DO.format = 5, jO = ZO * KO * 4;
                let TO = null;
                if (OO._badOS || OO._badDesktopOS || !hO.textureHalfFloat && !hO.textureFloat) 128 === iO ? (TO = EO._GetFloatAsUIntRGBAArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, HO), XO && 0 == HO && XO.push(EO._GetFloatRGBAArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, HO))) : 64 === iO && (TO = EO._GetHalfFloatAsUIntRGBAArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, HO), XO && 0 == HO && XO.push(EO._GetHalfFloatAsFloatRGBAArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, HO))), DO.type = 0;
                else {
                  const OO = hO.textureFloat && (xO && hO.textureFloatLinearFiltering || !xO),
                    SO = hO.textureHalfFloat && (xO && hO.textureHalfFloatLinearFiltering || !xO),
                    IO = (128 === iO || 64 === iO && !SO) && OO ? 1 : (64 === iO || 128 === iO && !OO) && SO ? 2 : 0;
                  let uO, kO = null;
                  if (128 === iO) switch (IO) {
                    case 1:
                      uO = EO._GetFloatRGBAArrayBuffer, kO = null;
                      break;
                    case 2:
                      uO = EO._GetFloatAsHalfFloatRGBAArrayBuffer, kO = EO._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      uO = EO._GetFloatAsUIntRGBAArrayBuffer, kO = EO._GetFloatRGBAArrayBuffer
                  } else switch (IO) {
                    case 1:
                      uO = EO._GetHalfFloatAsFloatRGBAArrayBuffer, kO = null;
                      break;
                    case 2:
                      uO = EO._GetHalfFloatRGBAArrayBuffer, kO = EO._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      uO = EO._GetHalfFloatAsUIntRGBAArrayBuffer, kO = EO._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  DO.type = IO, TO = uO(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, HO), XO && 0 == HO && XO.push(kO ? kO(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, HO) : TO)
                }
                TO && OO._uploadDataToTextureDirectly(DO, TO, SO, HO)
              } else if (TO.isRGB) DO.type = 0, 24 === iO ? (DO.format = 4, jO = ZO * KO * 3, sO = EO._GetRGBArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, fO, NO, lO), OO._uploadDataToTextureDirectly(DO, sO, SO, HO)) : (DO.format = 5, jO = ZO * KO * 4, sO = EO._GetRGBAArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer, fO, NO, lO, dO), OO._uploadDataToTextureDirectly(DO, sO, SO, HO));
              else if (TO.isLuminance) {
                const TO = OO._getUnpackAlignement(),
                  IO = ZO;
                jO = Math.floor((ZO + TO - 1) / TO) * TO * (KO - 1) + IO, sO = EO._GetLuminanceArrayBuffer(ZO, KO, MO.byteOffset + UO, jO, MO.buffer), DO.format = 1, DO.type = 0, OO._uploadDataToTextureDirectly(DO, sO, SO, HO)
              } else jO = Math.max(4, ZO) / 4 * Math.max(4, KO) / 4 * yO, sO = new Uint8Array(MO.buffer, MO.byteOffset + UO, jO), DO.type = 0, OO._uploadCompressedDataToTextureDirectly(DO, eO, ZO, KO, sO, SO, HO)
            }
            UO += iO ? ZO * KO * (iO / 8) : jO, ZO *= .5, KO *= .5, ZO = Math.max(1, ZO), KO = Math.max(1, KO)
          }
          if (void 0 !== PO) break
        }
        XO && XO.length > 0 ? TO.sphericalPolynomial = HO.d.ConvertCubeMapToSphericalPolynomial({
          size: wO[4],
          right: XO[0],
          left: XO[1],
          up: XO[2],
          down: XO[3],
          front: XO[4],
          back: XO[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : TO.sphericalPolynomial = void 0
      }
    }
    EO.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);