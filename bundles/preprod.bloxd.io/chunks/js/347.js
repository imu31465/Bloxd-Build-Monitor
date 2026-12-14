export const id = 347;
export const ids = [346, 347];
export const modules = {
  53932: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _DDSTextureLoader: () => rT
    });
    var dT = NT(41272),
      yT = NT(53908);
    class rT {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(TT, wT, NT, rT) {
        const xT = wT.bS();
        let YT, GT = !1,
          oT = 1e3;
        if (Array.isArray(TT))
          for (let dT = 0; dT < TT.length; dT++) {
            const NT = TT[dT];
            YT = yT.DDSTools.GetDDSInfo(NT), wT.width = YT.width, wT.height = YT.height, GT = (YT.isRGB || YT.isLuminance || YT.mipmapCount > 1) && wT.generateMipMaps, xT._unpackFlipY(YT.isCompressed), yT.DDSTools.UploadDDSLevels(xT, wT, NT, YT, GT, 6, -1, dT), YT.isFourCC || 1 !== YT.mipmapCount ? oT = YT.mipmapCount - 1 : xT.generateMipMapsForCubemap(wT)
          } else {
            const rT = TT;
            YT = yT.DDSTools.GetDDSInfo(rT), wT.width = YT.width, wT.height = YT.height, NT && (YT.sphericalPolynomial = new dT.f), GT = (YT.isRGB || YT.isLuminance || YT.mipmapCount > 1) && wT.generateMipMaps, xT._unpackFlipY(YT.isCompressed), yT.DDSTools.UploadDDSLevels(xT, wT, rT, YT, GT, 6), YT.isFourCC || 1 !== YT.mipmapCount ? oT = YT.mipmapCount - 1 : xT.generateMipMapsForCubemap(wT, !1)
          }
        xT._setCubeMapTextureParams(wT, GT, oT), wT.isReady = !0, wT.onLoadedObservable.notifyObservers(wT), wT.onLoadedObservable.clear(), rT && rT({
          isDDS: !0,
          width: wT.width,
          info: YT,
          data: TT,
          texture: wT
        })
      }
      loadData(TT, wT, NT) {
        const dT = yT.DDSTools.GetDDSInfo(TT),
          rT = (dT.isRGB || dT.isLuminance || dT.mipmapCount > 1) && wT.generateMipMaps && Math.max(dT.width, dT.height) >> dT.mipmapCount - 1 === 1;
        NT(dT.width, dT.height, rT, dT.isFourCC, (() => {
          yT.DDSTools.UploadDDSLevels(wT.bS(), wT, TT, dT, rT, 1)
        }))
      }
    }
  },
  53916: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(41278),
      yT = NT(41297),
      rT = NT(41272),
      xT = NT(41284),
      YT = NT(41349);
    class GT {
      constructor(TT, wT, NT, dT) {
        this.name = TT, this.worldAxisForNormal = wT, this.worldAxisForFileX = NT, this.worldAxisForFileY = dT
      }
    }
    class oT {
      static _NearestPow2Floor(TT) {
        return TT <= 1 ? 1 : 1 << Math.floor(Math.log2(TT))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(TT) {
        if (!TT.isCube) return null;
        TT.dTT()?.bS().flushFramebuffer();
        const wT = TT.getSize().width,
          NT = TT._sphericalPolynomialTargetSize,
          dT = NT > 0 ? this._NearestPow2Floor(NT) : 0,
          yT = !TT.noMipmap && !0 === TT._texture?.generateMipMaps,
          rT = dT > 0 && dT < wT && yT,
          xT = rT ? Math.max(0, Math.round(Math.log2(wT / dT))) : 0,
          YT = rT ? Math.max(1, Math.floor(wT / Math.pow(2, xT))) : wT,
          GT = TT.readPixels(0, xT, void 0, !1),
          oT = TT.readPixels(1, xT, void 0, !1);
        let VT, hT;
        TT.isRenderTarget ? (VT = TT.readPixels(3, xT, void 0, !1), hT = TT.readPixels(2, xT, void 0, !1)) : (VT = TT.readPixels(2, xT, void 0, !1), hT = TT.readPixels(3, xT, void 0, !1));
        const mT = TT.readPixels(4, xT, void 0, !1),
          WT = TT.readPixels(5, xT, void 0, !1),
          BT = TT.gammaSpace,
          FT = dT > 0 && dT < wT && !rT;
        return new Promise((TT => {
          Promise.all([oT, GT, VT, hT, mT, WT]).then((NT => {
            let [yT, rT, xT, GT, oT, VT] = NT, hT = YT;
            if (FT) {
              const TT = 4;
              yT = this._DownsampleFace(yT, wT, dT, TT), rT = this._DownsampleFace(rT, wT, dT, TT), xT = this._DownsampleFace(xT, wT, dT, TT), GT = this._DownsampleFace(GT, wT, dT, TT), oT = this._DownsampleFace(oT, wT, dT, TT), VT = this._DownsampleFace(VT, wT, dT, TT), hT = dT
            }
            const mT = {
              size: hT,
              right: rT,
              left: yT,
              up: xT,
              down: GT,
              front: oT,
              back: VT,
              format: 5,
              type: yT instanceof Float32Array ? 1 : 0,
              gammaSpace: BT
            };
            TT(this.ConvertCubeMapToSphericalPolynomial(mT))
          }))
        }))
      }
      static _AreaElement(TT, wT) {
        return Math.atan2(TT * wT, Math.sqrt(TT * TT + wT * wT + 1))
      }
      static _DownsampleFace(TT, wT, NT, dT) {
        const yT = TT instanceof Float32Array ? TT : Float32Array.from(TT),
          rT = NT * NT * dT,
          xT = new Float32Array(rT),
          YT = wT / NT,
          GT = 1 / (YT * YT);
        for (let VT = 0; VT < NT; VT++) {
          const TT = Math.floor(VT * YT),
            rT = Math.floor((VT + 1) * YT);
          for (let oT = 0; oT < NT; oT++) {
            const hT = Math.floor(oT * YT),
              mT = Math.floor((oT + 1) * YT),
              WT = (VT * NT + oT) * dT;
            for (let NT = 0; NT < dT; NT++) {
              let YT = 0;
              for (let xT = TT; xT < rT; xT++)
                for (let TT = hT; TT < mT; TT++) YT += yT[(xT * wT + TT) * dT + NT];
              xT[WT + NT] = YT * GT
            }
          }
        }
        if (TT instanceof Float32Array) return xT;
        const oT = new(0, TT.constructor)(rT);
        for (let VT = 0; VT < rT; VT++) oT[VT] = xT[VT] + .5 | 0;
        return oT
      }
      static ConvertCubeMapToSphericalPolynomial(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = wT > 0 ? this._NearestPow2Floor(wT) : 0;
        if (NT > 0 && TT.size > NT) {
          const wT = 5 === TT.format ? 4 : 3,
            dT = ["right", "left", "up", "down", "front", "back"],
            yT = {};
          for (const rT of dT) yT[rT] = this._DownsampleFace(TT[rT], TT.size, NT, wT);
          TT = {
            ...TT,
            ...yT,
            size: NT
          }
        }
        const dT = new rT.c;
        let GT = 0;
        const oT = 2 / TT.size,
          VT = oT,
          hT = .5 * oT,
          mT = hT - 1;
        for (let rT = 0; rT < 6; rT++) {
          const wT = this._FileFaces[rT],
            NT = TT[wT.name];
          let WT = mT;
          const BT = 5 === TT.format ? 4 : 3;
          for (let rT = 0; rT < TT.size; rT++) {
            let FT = mT;
            for (let VT = 0; VT < TT.size; VT++) {
              const mT = wT.worldAxisForFileX.scale(FT).add(wT.worldAxisForFileY.scale(WT)).add(wT.worldAxisForNormal);
              mT.normalize();
              const RT = this._AreaElement(FT - hT, WT - hT) - this._AreaElement(FT - hT, WT + hT) - this._AreaElement(FT + hT, WT - hT) + this._AreaElement(FT + hT, WT + hT);
              let ST = NT[rT * TT.size * BT + VT * BT + 0],
                AT = NT[rT * TT.size * BT + VT * BT + 1],
                DT = NT[rT * TT.size * BT + VT * BT + 2];
              isNaN(ST) && (ST = 0), isNaN(AT) && (AT = 0), isNaN(DT) && (DT = 0), 0 === TT.type && (ST /= 255, AT /= 255, DT /= 255), TT.gammaSpace && (ST = Math.pow((0, yT.d)(ST), xT.g), AT = Math.pow((0, yT.d)(AT), xT.g), DT = Math.pow((0, yT.d)(DT), xT.g));
              const MT = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const TT = Math.max(ST, AT, DT);
                if (TT > MT) {
                  const wT = MT / TT;
                  ST *= wT, AT *= wT, DT *= wT
                }
              } else ST = (0, yT.d)(ST, 0, MT), AT = (0, yT.d)(AT, 0, MT), DT = (0, yT.d)(DT, 0, MT);
              const uT = new YT.d(ST, AT, DT);
              dT.addLight(mT, uT, RT), GT += RT, FT += oT
            }
            WT += VT
          }
        }
        const WT = 6 * (4 * Math.PI) / 6 / GT;
        return dT.scaleInPlace(WT), dT.convertIncidentRadianceToIrradiance(), dT.convertIrradianceToLambertianRadiance(), rT.f.FromHarmonics(dT)
      }
    }
    oT._FileFaces = [new GT("right", new dT.p(1, 0, 0), new dT.p(0, 0, -1), new dT.p(0, -1, 0)), new GT("left", new dT.p(-1, 0, 0), new dT.p(0, 0, 1), new dT.p(0, -1, 0)), new GT("up", new dT.p(0, 1, 0), new dT.p(1, 0, 0), new dT.p(0, 0, 1)), new GT("down", new dT.p(0, -1, 0), new dT.p(1, 0, 0), new dT.p(0, 0, -1)), new GT("front", new dT.p(0, 0, 1), new dT.p(1, 0, 0), new dT.p(0, -1, 0)), new GT("back", new dT.p(0, 0, -1), new dT.p(-1, 0, 0), new dT.p(0, -1, 0))], oT.MAX_HDRI_VALUE = 4096, oT.PRESERVE_CLAMPED_COLORS = !1
  },
  53908: (TT, wT, NT) => {
    NT.d(wT, {
      DDSTools: () => BT
    });
    var dT = NT(41297),
      yT = NT(41165),
      rT = NT(53916),
      xT = NT(41383);
    const YT = 131072,
      GT = 131072;

    function oT(TT) {
      return TT.charCodeAt(0) + (TT.charCodeAt(1) << 8) + (TT.charCodeAt(2) << 16) + (TT.charCodeAt(3) << 24)
    }
    const VT = oT("DXT1"),
      hT = oT("DXT3"),
      mT = oT("DXT5"),
      WT = oT("DX10");
    class BT {
      static GetDDSInfo(TT) {
        const wT = new Int32Array(TT.buffer, TT.byteOffset, 31),
          NT = new Int32Array(TT.buffer, TT.byteOffset, 35);
        let dT = 1;
        wT[2] & YT && (dT = Math.max(1, wT[7]));
        const yT = wT[21],
          rT = yT === WT ? NT[32] : 0;
        let xT = 0;
        switch (yT) {
          case 113:
            xT = 2;
            break;
          case 116:
            xT = 1;
            break;
          case WT:
            if (10 === rT) {
              xT = 2;
              break
            }
            if (2 === rT) {
              xT = 1;
              break
            }
        }
        return {
          width: wT[4],
          height: wT[3],
          mipmapCount: dT,
          isFourCC: 4 === (4 & wT[20]),
          isRGB: 64 === (64 & wT[20]),
          isLuminance: (wT[20] & GT) === GT,
          isCube: 512 === (512 & wT[28]),
          isCompressed: yT === VT || yT === hT || yT === mT,
          dxgiFormat: rT,
          textureType: xT
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(TT, wT, NT, dT, yT, rT) {
        const YT = new Float32Array(dT),
          GT = new Uint16Array(yT, NT);
        let oT = 0;
        for (let VT = 0; VT < wT; VT++)
          for (let wT = 0; wT < TT; wT++) {
            const NT = 4 * (wT + VT * TT);
            YT[oT] = (0, xT.e)(GT[NT]), YT[oT + 1] = (0, xT.e)(GT[NT + 1]), YT[oT + 2] = (0, xT.e)(GT[NT + 2]), BT.StoreLODInAlphaChannel ? YT[oT + 3] = rT : YT[oT + 3] = (0, xT.e)(GT[NT + 3]), oT += 4
          }
        return YT
      }
      static _GetHalfFloatRGBAArrayBuffer(TT, wT, NT, dT, yT, rT) {
        if (BT.StoreLODInAlphaChannel) {
          const YT = new Uint16Array(dT),
            GT = new Uint16Array(yT, NT);
          let oT = 0;
          for (let NT = 0; NT < wT; NT++)
            for (let wT = 0; wT < TT; wT++) {
              const dT = 4 * (wT + NT * TT);
              YT[oT] = GT[dT], YT[oT + 1] = GT[dT + 1], YT[oT + 2] = GT[dT + 2], YT[oT + 3] = (0, xT.j)(rT), oT += 4
            }
          return YT
        }
        return new Uint16Array(yT, NT, dT)
      }
      static _GetFloatRGBAArrayBuffer(TT, wT, NT, dT, yT, rT) {
        if (BT.StoreLODInAlphaChannel) {
          const xT = new Float32Array(dT),
            YT = new Float32Array(yT, NT);
          let GT = 0;
          for (let NT = 0; NT < wT; NT++)
            for (let wT = 0; wT < TT; wT++) {
              const dT = 4 * (wT + NT * TT);
              xT[GT] = YT[dT], xT[GT + 1] = YT[dT + 1], xT[GT + 2] = YT[dT + 2], xT[GT + 3] = rT, GT += 4
            }
          return xT
        }
        return new Float32Array(yT, NT, dT)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(TT, wT, NT, dT, yT, rT) {
        const YT = new Uint16Array(dT),
          GT = new Float32Array(yT, NT);
        let oT = 0;
        for (let VT = 0; VT < wT; VT++)
          for (let wT = 0; wT < TT; wT++) YT[oT] = (0, xT.j)(GT[oT]), YT[oT + 1] = (0, xT.j)(GT[oT + 1]), YT[oT + 2] = (0, xT.j)(GT[oT + 2]), BT.StoreLODInAlphaChannel ? YT[oT + 3] = (0, xT.j)(rT) : YT[oT + 3] = (0, xT.j)(GT[oT + 3]), oT += 4;
        return YT
      }
      static _GetFloatAsUIntRGBAArrayBuffer(TT, wT, NT, yT, rT, xT) {
        const YT = new Uint8Array(yT),
          GT = new Float32Array(rT, NT);
        let oT = 0;
        for (let VT = 0; VT < wT; VT++)
          for (let wT = 0; wT < TT; wT++) {
            const NT = 4 * (wT + VT * TT);
            YT[oT] = 255 * (0, dT.d)(GT[NT]), YT[oT + 1] = 255 * (0, dT.d)(GT[NT + 1]), YT[oT + 2] = 255 * (0, dT.d)(GT[NT + 2]), BT.StoreLODInAlphaChannel ? YT[oT + 3] = xT : YT[oT + 3] = 255 * (0, dT.d)(GT[NT + 3]), oT += 4
          }
        return YT
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(TT, wT, NT, yT, rT, YT) {
        const GT = new Uint8Array(yT),
          oT = new Uint16Array(rT, NT);
        let VT = 0;
        for (let hT = 0; hT < wT; hT++)
          for (let wT = 0; wT < TT; wT++) {
            const NT = 4 * (wT + hT * TT);
            GT[VT] = 255 * (0, dT.d)((0, xT.e)(oT[NT])), GT[VT + 1] = 255 * (0, dT.d)((0, xT.e)(oT[NT + 1])), GT[VT + 2] = 255 * (0, dT.d)((0, xT.e)(oT[NT + 2])), BT.StoreLODInAlphaChannel ? GT[VT + 3] = YT : GT[VT + 3] = 255 * (0, dT.d)((0, xT.e)(oT[NT + 3])), VT += 4
          }
        return GT
      }
      static _GetRGBAArrayBuffer(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
        const oT = new Uint8Array(dT),
          VT = new Uint8Array(yT, NT);
        let hT = 0;
        for (let mT = 0; mT < wT; mT++)
          for (let wT = 0; wT < TT; wT++) {
            const NT = 4 * (wT + mT * TT);
            oT[hT] = VT[NT + rT], oT[hT + 1] = VT[NT + xT], oT[hT + 2] = VT[NT + YT], oT[hT + 3] = VT[NT + GT], hT += 4
          }
        return oT
      }
      static _ExtractLongWordOrder(TT) {
        return 0 === TT || 255 === TT || -16777216 === TT ? 0 : 1 + BT._ExtractLongWordOrder(TT >> 8)
      }
      static _GetRGBArrayBuffer(TT, wT, NT, dT, yT, rT, xT, YT) {
        const GT = new Uint8Array(dT),
          oT = new Uint8Array(yT, NT);
        let VT = 0;
        for (let hT = 0; hT < wT; hT++)
          for (let wT = 0; wT < TT; wT++) {
            const NT = 3 * (wT + hT * TT);
            GT[VT] = oT[NT + rT], GT[VT + 1] = oT[NT + xT], GT[VT + 2] = oT[NT + YT], VT += 3
          }
        return GT
      }
      static _GetLuminanceArrayBuffer(TT, wT, NT, dT, yT) {
        const rT = new Uint8Array(dT),
          xT = new Uint8Array(yT, NT);
        let YT = 0;
        for (let GT = 0; GT < wT; GT++)
          for (let wT = 0; wT < TT; wT++) {
            const NT = wT + GT * TT;
            rT[YT] = xT[NT], YT++
          }
        return rT
      }
      static UploadDDSLevels(TT, wT, NT, dT, xT, GT) {
        let oT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          FT = arguments.length > 7 ? arguments[7] : void 0,
          RT = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ST = null;
        dT.sphericalPolynomial && (ST = []);
        const AT = !!TT.getCaps().s3tc;
        wT.generateMipMaps = xT;
        const DT = new Int32Array(NT.buffer, NT.byteOffset, 31);
        let MT, uT, fT, kT, XT, UT, lT, bT = 0,
          gT = 0,
          eT = 1;
        if (542327876 !== DT[0]) return void yT.b.Error("Invalid magic number in DDS header");
        if (!dT.isFourCC && !dT.isRGB && !dT.isLuminance) return void yT.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (dT.isCompressed && !AT) return void yT.b.Error("Compressed textures are not supported on this platform.");
        let LT = DT[22];
        kT = DT[1] + 4;
        let ET = !1;
        if (dT.isFourCC) switch (MT = DT[21], MT) {
          case VT:
            eT = 8, gT = 33777;
            break;
          case hT:
            eT = 16, gT = 33778;
            break;
          case mT:
            eT = 16, gT = 33779;
            break;
          case 113:
            ET = !0, LT = 64;
            break;
          case 116:
            ET = !0, LT = 128;
            break;
          case WT: {
            kT += 20;
            let TT = !1;
            switch (dT.dxgiFormat) {
              case 10:
                ET = !0, LT = 64, TT = !0;
                break;
              case 2:
                ET = !0, LT = 128, TT = !0;
                break;
              case 88:
                dT.isRGB = !0, dT.isFourCC = !1, LT = 32, TT = !0
            }
            if (TT) break
          }
          default:
            return void yT.b.Error(["Unsupported FourCC code:", (iT = MT, String.fromCharCode(255 & iT, iT >> 8 & 255, iT >> 16 & 255, iT >> 24 & 255))])
        }
        var iT;
        const cT = BT._ExtractLongWordOrder(DT[23]),
          KT = BT._ExtractLongWordOrder(DT[24]),
          jT = BT._ExtractLongWordOrder(DT[25]),
          PT = BT._ExtractLongWordOrder(DT[26]);
        ET && (gT = TT._getRGBABufferInternalSizedFormat(dT.textureType)), UT = 1, DT[2] & YT && !1 !== xT && (UT = Math.max(1, DT[7]));
        const qT = FT || 0,
          zT = TT.getCaps();
        for (let yT = qT; yT < GT; yT++) {
          for (uT = DT[4], fT = DT[3], lT = 0; lT < UT; ++lT) {
            if (-1 === oT || oT === lT) {
              const rT = -1 === oT ? lT : 0;
              if (!dT.isCompressed && dT.isFourCC) {
                wT.format = 5, bT = uT * fT * 4;
                let dT = null;
                if (TT._badOS || TT._badDesktopOS || !zT.textureHalfFloat && !zT.textureFloat) 128 === LT ? (dT = BT._GetFloatAsUIntRGBAArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, rT), ST && 0 == rT && ST.push(BT._GetFloatRGBAArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, rT))) : 64 === LT && (dT = BT._GetHalfFloatAsUIntRGBAArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, rT), ST && 0 == rT && ST.push(BT._GetHalfFloatAsFloatRGBAArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, rT))), wT.type = 0;
                else {
                  const TT = zT.textureFloat && (RT && zT.textureFloatLinearFiltering || !RT),
                    yT = zT.textureHalfFloat && (RT && zT.textureHalfFloatLinearFiltering || !RT),
                    xT = (128 === LT || 64 === LT && !yT) && TT ? 1 : (64 === LT || 128 === LT && !TT) && yT ? 2 : 0;
                  let YT, GT = null;
                  if (128 === LT) switch (xT) {
                    case 1:
                      YT = BT._GetFloatRGBAArrayBuffer, GT = null;
                      break;
                    case 2:
                      YT = BT._GetFloatAsHalfFloatRGBAArrayBuffer, GT = BT._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      YT = BT._GetFloatAsUIntRGBAArrayBuffer, GT = BT._GetFloatRGBAArrayBuffer
                  } else switch (xT) {
                    case 1:
                      YT = BT._GetHalfFloatAsFloatRGBAArrayBuffer, GT = null;
                      break;
                    case 2:
                      YT = BT._GetHalfFloatRGBAArrayBuffer, GT = BT._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      YT = BT._GetHalfFloatAsUIntRGBAArrayBuffer, GT = BT._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  wT.type = xT, dT = YT(uT, fT, NT.byteOffset + kT, bT, NT.buffer, rT), ST && 0 == rT && ST.push(GT ? GT(uT, fT, NT.byteOffset + kT, bT, NT.buffer, rT) : dT)
                }
                dT && TT._uploadDataToTextureDirectly(wT, dT, yT, rT)
              } else if (dT.isRGB) wT.type = 0, 24 === LT ? (wT.format = 4, bT = uT * fT * 3, XT = BT._GetRGBArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, cT, KT, jT), TT._uploadDataToTextureDirectly(wT, XT, yT, rT)) : (wT.format = 5, bT = uT * fT * 4, XT = BT._GetRGBAArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer, cT, KT, jT, PT), TT._uploadDataToTextureDirectly(wT, XT, yT, rT));
              else if (dT.isLuminance) {
                const dT = TT._getUnpackAlignement(),
                  xT = uT;
                bT = Math.floor((uT + dT - 1) / dT) * dT * (fT - 1) + xT, XT = BT._GetLuminanceArrayBuffer(uT, fT, NT.byteOffset + kT, bT, NT.buffer), wT.format = 1, wT.type = 0, TT._uploadDataToTextureDirectly(wT, XT, yT, rT)
              } else bT = Math.max(4, uT) / 4 * Math.max(4, fT) / 4 * eT, XT = new Uint8Array(NT.buffer, NT.byteOffset + kT, bT), wT.type = 0, TT._uploadCompressedDataToTextureDirectly(wT, gT, uT, fT, XT, yT, rT)
            }
            kT += LT ? uT * fT * (LT / 8) : bT, uT *= .5, fT *= .5, uT = Math.max(1, uT), fT = Math.max(1, fT)
          }
          if (void 0 !== FT) break
        }
        ST && ST.length > 0 ? dT.sphericalPolynomial = rT.c.ConvertCubeMapToSphericalPolynomial({
          size: DT[4],
          right: ST[0],
          left: ST[1],
          up: ST[2],
          down: ST[3],
          front: ST[4],
          back: ST[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : dT.sphericalPolynomial = void 0
      }
    }
    BT.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);