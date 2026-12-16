export const id = 380;
export const ids = [379, 380];
export const modules = {
  56725: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _DDSTextureLoader: () => mI
    });
    var pI = iI(43587),
      rI = iI(56704);
    class mI {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(II, JI, iI, mI) {
        const EI = JI.DH();
        let gI, wI = !1,
          MI = 1e3;
        if (Array.isArray(II))
          for (let pI = 0; pI < II.length; pI++) {
            const iI = II[pI];
            gI = rI.DDSTools.GetDDSInfo(iI), JI.width = gI.width, JI.height = gI.height, wI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && JI.generateMipMaps, EI._unpackFlipY(gI.isCompressed), rI.DDSTools.UploadDDSLevels(EI, JI, iI, gI, wI, 6, -1, pI), gI.isFourCC || 1 !== gI.mipmapCount ? MI = gI.mipmapCount - 1 : EI.generateMipMapsForCubemap(JI)
          } else {
            const mI = II;
            gI = rI.DDSTools.GetDDSInfo(mI), JI.width = gI.width, JI.height = gI.height, iI && (gI.sphericalPolynomial = new pI.d), wI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && JI.generateMipMaps, EI._unpackFlipY(gI.isCompressed), rI.DDSTools.UploadDDSLevels(EI, JI, mI, gI, wI, 6), gI.isFourCC || 1 !== gI.mipmapCount ? MI = gI.mipmapCount - 1 : EI.generateMipMapsForCubemap(JI, !1)
          }
        EI._setCubeMapTextureParams(JI, wI, MI), JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), mI && mI({
          isDDS: !0,
          width: JI.width,
          info: gI,
          data: II,
          texture: JI
        })
      }
      loadData(II, JI, iI) {
        const pI = rI.DDSTools.GetDDSInfo(II),
          mI = (pI.isRGB || pI.isLuminance || pI.mipmapCount > 1) && JI.generateMipMaps && Math.max(pI.width, pI.height) >> pI.mipmapCount - 1 === 1;
        iI(pI.width, pI.height, mI, pI.isFourCC, (() => {
          rI.DDSTools.UploadDDSLevels(JI.DH(), JI, II, pI, mI, 1)
        }))
      }
    }
  },
  56709: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(43596),
      rI = iI(43620),
      mI = iI(43587),
      EI = iI(43605),
      gI = iI(43672);
    class wI {
      constructor(II, JI, iI, pI) {
        this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
      }
    }
    class MI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.k_()?.DH().flushFramebuffer();
        const JI = II.getSize().width,
          iI = II._sphericalPolynomialTargetSize,
          pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
          rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          mI = pI > 0 && pI < JI && rI,
          EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
          gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
          wI = II.readPixels(0, EI, void 0, !1),
          MI = II.readPixels(1, EI, void 0, !1);
        let uI, xI;
        II.isRenderTarget ? (uI = II.readPixels(3, EI, void 0, !1), xI = II.readPixels(2, EI, void 0, !1)) : (uI = II.readPixels(2, EI, void 0, !1), xI = II.readPixels(3, EI, void 0, !1));
        const kI = II.readPixels(4, EI, void 0, !1),
          eI = II.readPixels(5, EI, void 0, !1),
          PI = II.gammaSpace,
          DI = pI > 0 && pI < JI && !mI;
        return new Promise((II => {
          Promise.all([MI, wI, uI, xI, kI, eI]).then((iI => {
            let [rI, mI, EI, wI, MI, uI] = iI, xI = gI;
            if (DI) {
              const II = 4;
              rI = this._DownsampleFace(rI, JI, pI, II), mI = this._DownsampleFace(mI, JI, pI, II), EI = this._DownsampleFace(EI, JI, pI, II), wI = this._DownsampleFace(wI, JI, pI, II), MI = this._DownsampleFace(MI, JI, pI, II), uI = this._DownsampleFace(uI, JI, pI, II), xI = pI
            }
            const kI = {
              size: xI,
              right: mI,
              left: rI,
              up: EI,
              down: wI,
              front: MI,
              back: uI,
              format: 5,
              type: rI instanceof Float32Array ? 1 : 0,
              gammaSpace: PI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(kI))
          }))
        }))
      }
      static _AreaElement(II, JI) {
        return Math.atan2(II * JI, Math.sqrt(II * II + JI * JI + 1))
      }
      static _DownsampleFace(II, JI, iI, pI) {
        const rI = II instanceof Float32Array ? II : Float32Array.from(II),
          mI = iI * iI * pI,
          EI = new Float32Array(mI),
          gI = JI / iI,
          wI = 1 / (gI * gI);
        for (let uI = 0; uI < iI; uI++) {
          const II = Math.floor(uI * gI),
            mI = Math.floor((uI + 1) * gI);
          for (let MI = 0; MI < iI; MI++) {
            const xI = Math.floor(MI * gI),
              kI = Math.floor((MI + 1) * gI),
              eI = (uI * iI + MI) * pI;
            for (let iI = 0; iI < pI; iI++) {
              let gI = 0;
              for (let EI = II; EI < mI; EI++)
                for (let II = xI; II < kI; II++) gI += rI[(EI * JI + II) * pI + iI];
              EI[eI + iI] = gI * wI
            }
          }
        }
        if (II instanceof Float32Array) return EI;
        const MI = new(0, II.constructor)(mI);
        for (let uI = 0; uI < mI; uI++) MI[uI] = EI[uI] + .5 | 0;
        return MI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = JI > 0 ? this._NearestPow2Floor(JI) : 0;
        if (iI > 0 && II.size > iI) {
          const JI = 5 === II.format ? 4 : 3,
            pI = ["right", "left", "up", "down", "front", "back"],
            rI = {};
          for (const mI of pI) rI[mI] = this._DownsampleFace(II[mI], II.size, iI, JI);
          II = {
            ...II,
            ...rI,
            size: iI
          }
        }
        const pI = new mI.c;
        let wI = 0;
        const MI = 2 / II.size,
          uI = MI,
          xI = .5 * MI,
          kI = xI - 1;
        for (let mI = 0; mI < 6; mI++) {
          const JI = this._FileFaces[mI],
            iI = II[JI.name];
          let eI = kI;
          const PI = 5 === II.format ? 4 : 3;
          for (let mI = 0; mI < II.size; mI++) {
            let DI = kI;
            for (let uI = 0; uI < II.size; uI++) {
              const kI = JI.worldAxisForFileX.scale(DI).add(JI.worldAxisForFileY.scale(eI)).add(JI.worldAxisForNormal);
              kI.normalize();
              const LI = this._AreaElement(DI - xI, eI - xI) - this._AreaElement(DI - xI, eI + xI) - this._AreaElement(DI + xI, eI - xI) + this._AreaElement(DI + xI, eI + xI);
              let XI = iI[mI * II.size * PI + uI * PI + 0],
                HI = iI[mI * II.size * PI + uI * PI + 1],
                qI = iI[mI * II.size * PI + uI * PI + 2];
              isNaN(XI) && (XI = 0), isNaN(HI) && (HI = 0), isNaN(qI) && (qI = 0), 0 === II.type && (XI /= 255, HI /= 255, qI /= 255), II.gammaSpace && (XI = Math.pow((0, rI.e)(XI), EI.f), HI = Math.pow((0, rI.e)(HI), EI.f), qI = Math.pow((0, rI.e)(qI), EI.f));
              const hI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(XI, HI, qI);
                if (II > hI) {
                  const JI = hI / II;
                  XI *= JI, HI *= JI, qI *= JI
                }
              } else XI = (0, rI.e)(XI, 0, hI), HI = (0, rI.e)(HI, 0, hI), qI = (0, rI.e)(qI, 0, hI);
              const ZI = new gI.b(XI, HI, qI);
              pI.addLight(kI, ZI, LI), wI += LI, DI += MI
            }
            eI += uI
          }
        }
        const eI = 6 * (4 * Math.PI) / 6 / wI;
        return pI.scaleInPlace(eI), pI.convertIncidentRadianceToIrradiance(), pI.convertIrradianceToLambertianRadiance(), mI.d.FromHarmonics(pI)
      }
    }
    MI._FileFaces = [new wI("right", new pI.v(1, 0, 0), new pI.v(0, 0, -1), new pI.v(0, -1, 0)), new wI("left", new pI.v(-1, 0, 0), new pI.v(0, 0, 1), new pI.v(0, -1, 0)), new wI("up", new pI.v(0, 1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, 1)), new wI("down", new pI.v(0, -1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, -1)), new wI("front", new pI.v(0, 0, 1), new pI.v(1, 0, 0), new pI.v(0, -1, 0)), new wI("back", new pI.v(0, 0, -1), new pI.v(-1, 0, 0), new pI.v(0, -1, 0))], MI.MAX_HDRI_VALUE = 4096, MI.PRESERVE_CLAMPED_COLORS = !1
  },
  56704: (II, JI, iI) => {
    iI.d(JI, {
      DDSTools: () => PI
    });
    var pI = iI(43620),
      rI = iI(43461),
      mI = iI(56709),
      EI = iI(43710);
    const gI = 131072,
      wI = 131072;

    function MI(II) {
      return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
    }
    const uI = MI("DXT1"),
      xI = MI("DXT3"),
      kI = MI("DXT5"),
      eI = MI("DX10");
    class PI {
      static GetDDSInfo(II) {
        const JI = new Int32Array(II.buffer, II.byteOffset, 31),
          iI = new Int32Array(II.buffer, II.byteOffset, 35);
        let pI = 1;
        JI[2] & gI && (pI = Math.max(1, JI[7]));
        const rI = JI[21],
          mI = rI === eI ? iI[32] : 0;
        let EI = 0;
        switch (rI) {
          case 113:
            EI = 2;
            break;
          case 116:
            EI = 1;
            break;
          case eI:
            if (10 === mI) {
              EI = 2;
              break
            }
            if (2 === mI) {
              EI = 1;
              break
            }
        }
        return {
          width: JI[4],
          height: JI[3],
          mipmapCount: pI,
          isFourCC: 4 === (4 & JI[20]),
          isRGB: 64 === (64 & JI[20]),
          isLuminance: (JI[20] & wI) === wI,
          isCube: 512 === (512 & JI[28]),
          isCompressed: rI === uI || rI === xI || rI === kI,
          dxgiFormat: mI,
          textureType: EI
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(II, JI, iI, pI, rI, mI) {
        const gI = new Float32Array(pI),
          wI = new Uint16Array(rI, iI);
        let MI = 0;
        for (let uI = 0; uI < JI; uI++)
          for (let JI = 0; JI < II; JI++) {
            const iI = 4 * (JI + uI * II);
            gI[MI] = (0, EI.c)(wI[iI]), gI[MI + 1] = (0, EI.c)(wI[iI + 1]), gI[MI + 2] = (0, EI.c)(wI[iI + 2]), PI.StoreLODInAlphaChannel ? gI[MI + 3] = mI : gI[MI + 3] = (0, EI.c)(wI[iI + 3]), MI += 4
          }
        return gI
      }
      static _GetHalfFloatRGBAArrayBuffer(II, JI, iI, pI, rI, mI) {
        if (PI.StoreLODInAlphaChannel) {
          const gI = new Uint16Array(pI),
            wI = new Uint16Array(rI, iI);
          let MI = 0;
          for (let iI = 0; iI < JI; iI++)
            for (let JI = 0; JI < II; JI++) {
              const pI = 4 * (JI + iI * II);
              gI[MI] = wI[pI], gI[MI + 1] = wI[pI + 1], gI[MI + 2] = wI[pI + 2], gI[MI + 3] = (0, EI.h)(mI), MI += 4
            }
          return gI
        }
        return new Uint16Array(rI, iI, pI)
      }
      static _GetFloatRGBAArrayBuffer(II, JI, iI, pI, rI, mI) {
        if (PI.StoreLODInAlphaChannel) {
          const EI = new Float32Array(pI),
            gI = new Float32Array(rI, iI);
          let wI = 0;
          for (let iI = 0; iI < JI; iI++)
            for (let JI = 0; JI < II; JI++) {
              const pI = 4 * (JI + iI * II);
              EI[wI] = gI[pI], EI[wI + 1] = gI[pI + 1], EI[wI + 2] = gI[pI + 2], EI[wI + 3] = mI, wI += 4
            }
          return EI
        }
        return new Float32Array(rI, iI, pI)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(II, JI, iI, pI, rI, mI) {
        const gI = new Uint16Array(pI),
          wI = new Float32Array(rI, iI);
        let MI = 0;
        for (let uI = 0; uI < JI; uI++)
          for (let JI = 0; JI < II; JI++) gI[MI] = (0, EI.h)(wI[MI]), gI[MI + 1] = (0, EI.h)(wI[MI + 1]), gI[MI + 2] = (0, EI.h)(wI[MI + 2]), PI.StoreLODInAlphaChannel ? gI[MI + 3] = (0, EI.h)(mI) : gI[MI + 3] = (0, EI.h)(wI[MI + 3]), MI += 4;
        return gI
      }
      static _GetFloatAsUIntRGBAArrayBuffer(II, JI, iI, rI, mI, EI) {
        const gI = new Uint8Array(rI),
          wI = new Float32Array(mI, iI);
        let MI = 0;
        for (let uI = 0; uI < JI; uI++)
          for (let JI = 0; JI < II; JI++) {
            const iI = 4 * (JI + uI * II);
            gI[MI] = 255 * (0, pI.e)(wI[iI]), gI[MI + 1] = 255 * (0, pI.e)(wI[iI + 1]), gI[MI + 2] = 255 * (0, pI.e)(wI[iI + 2]), PI.StoreLODInAlphaChannel ? gI[MI + 3] = EI : gI[MI + 3] = 255 * (0, pI.e)(wI[iI + 3]), MI += 4
          }
        return gI
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(II, JI, iI, rI, mI, gI) {
        const wI = new Uint8Array(rI),
          MI = new Uint16Array(mI, iI);
        let uI = 0;
        for (let xI = 0; xI < JI; xI++)
          for (let JI = 0; JI < II; JI++) {
            const iI = 4 * (JI + xI * II);
            wI[uI] = 255 * (0, pI.e)((0, EI.c)(MI[iI])), wI[uI + 1] = 255 * (0, pI.e)((0, EI.c)(MI[iI + 1])), wI[uI + 2] = 255 * (0, pI.e)((0, EI.c)(MI[iI + 2])), PI.StoreLODInAlphaChannel ? wI[uI + 3] = gI : wI[uI + 3] = 255 * (0, pI.e)((0, EI.c)(MI[iI + 3])), uI += 4
          }
        return wI
      }
      static _GetRGBAArrayBuffer(II, JI, iI, pI, rI, mI, EI, gI, wI) {
        const MI = new Uint8Array(pI),
          uI = new Uint8Array(rI, iI);
        let xI = 0;
        for (let kI = 0; kI < JI; kI++)
          for (let JI = 0; JI < II; JI++) {
            const iI = 4 * (JI + kI * II);
            MI[xI] = uI[iI + mI], MI[xI + 1] = uI[iI + EI], MI[xI + 2] = uI[iI + gI], MI[xI + 3] = uI[iI + wI], xI += 4
          }
        return MI
      }
      static _ExtractLongWordOrder(II) {
        return 0 === II || 255 === II || -16777216 === II ? 0 : 1 + PI._ExtractLongWordOrder(II >> 8)
      }
      static _GetRGBArrayBuffer(II, JI, iI, pI, rI, mI, EI, gI) {
        const wI = new Uint8Array(pI),
          MI = new Uint8Array(rI, iI);
        let uI = 0;
        for (let xI = 0; xI < JI; xI++)
          for (let JI = 0; JI < II; JI++) {
            const iI = 3 * (JI + xI * II);
            wI[uI] = MI[iI + mI], wI[uI + 1] = MI[iI + EI], wI[uI + 2] = MI[iI + gI], uI += 3
          }
        return wI
      }
      static _GetLuminanceArrayBuffer(II, JI, iI, pI, rI) {
        const mI = new Uint8Array(pI),
          EI = new Uint8Array(rI, iI);
        let gI = 0;
        for (let wI = 0; wI < JI; wI++)
          for (let JI = 0; JI < II; JI++) {
            const iI = JI + wI * II;
            mI[gI] = EI[iI], gI++
          }
        return mI
      }
      static UploadDDSLevels(II, JI, iI, pI, EI, wI) {
        let MI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          DI = arguments.length > 7 ? arguments[7] : void 0,
          LI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          XI = null;
        pI.sphericalPolynomial && (XI = []);
        const HI = !!II.getCaps().s3tc;
        JI.generateMipMaps = EI;
        const qI = new Int32Array(iI.buffer, iI.byteOffset, 31);
        let hI, ZI, KI, yI, cI, nI, CI, FI = 0,
          NI = 0,
          AI = 1;
        if (542327876 !== qI[0]) return void rI.e.Error("Invalid magic number in DDS header");
        if (!pI.isFourCC && !pI.isRGB && !pI.isLuminance) return void rI.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (pI.isCompressed && !HI) return void rI.e.Error("Compressed textures are not supported on this platform.");
        let VI = qI[22];
        yI = qI[1] + 4;
        let bI = !1;
        if (pI.isFourCC) switch (hI = qI[21], hI) {
          case uI:
            AI = 8, NI = 33777;
            break;
          case xI:
            AI = 16, NI = 33778;
            break;
          case kI:
            AI = 16, NI = 33779;
            break;
          case 113:
            bI = !0, VI = 64;
            break;
          case 116:
            bI = !0, VI = 128;
            break;
          case eI: {
            yI += 20;
            let II = !1;
            switch (pI.dxgiFormat) {
              case 10:
                bI = !0, VI = 64, II = !0;
                break;
              case 2:
                bI = !0, VI = 128, II = !0;
                break;
              case 88:
                pI.isRGB = !0, pI.isFourCC = !1, VI = 32, II = !0
            }
            if (II) break
          }
          default:
            return void rI.e.Error(["Unsupported FourCC code:", (WI = hI, String.fromCharCode(255 & WI, WI >> 8 & 255, WI >> 16 & 255, WI >> 24 & 255))])
        }
        var WI;
        const GI = PI._ExtractLongWordOrder(qI[23]),
          jI = PI._ExtractLongWordOrder(qI[24]),
          oI = PI._ExtractLongWordOrder(qI[25]),
          fI = PI._ExtractLongWordOrder(qI[26]);
        bI && (NI = II._getRGBABufferInternalSizedFormat(pI.textureType)), nI = 1, qI[2] & gI && !1 !== EI && (nI = Math.max(1, qI[7]));
        const sI = DI || 0,
          tI = II.getCaps();
        for (let rI = sI; rI < wI; rI++) {
          for (ZI = qI[4], KI = qI[3], CI = 0; CI < nI; ++CI) {
            if (-1 === MI || MI === CI) {
              const mI = -1 === MI ? CI : 0;
              if (!pI.isCompressed && pI.isFourCC) {
                JI.format = 5, FI = ZI * KI * 4;
                let pI = null;
                if (II._badOS || II._badDesktopOS || !tI.textureHalfFloat && !tI.textureFloat) 128 === VI ? (pI = PI._GetFloatAsUIntRGBAArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, mI), XI && 0 == mI && XI.push(PI._GetFloatRGBAArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, mI))) : 64 === VI && (pI = PI._GetHalfFloatAsUIntRGBAArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, mI), XI && 0 == mI && XI.push(PI._GetHalfFloatAsFloatRGBAArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, mI))), JI.type = 0;
                else {
                  const II = tI.textureFloat && (LI && tI.textureFloatLinearFiltering || !LI),
                    rI = tI.textureHalfFloat && (LI && tI.textureHalfFloatLinearFiltering || !LI),
                    EI = (128 === VI || 64 === VI && !rI) && II ? 1 : (64 === VI || 128 === VI && !II) && rI ? 2 : 0;
                  let gI, wI = null;
                  if (128 === VI) switch (EI) {
                    case 1:
                      gI = PI._GetFloatRGBAArrayBuffer, wI = null;
                      break;
                    case 2:
                      gI = PI._GetFloatAsHalfFloatRGBAArrayBuffer, wI = PI._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gI = PI._GetFloatAsUIntRGBAArrayBuffer, wI = PI._GetFloatRGBAArrayBuffer
                  } else switch (EI) {
                    case 1:
                      gI = PI._GetHalfFloatAsFloatRGBAArrayBuffer, wI = null;
                      break;
                    case 2:
                      gI = PI._GetHalfFloatRGBAArrayBuffer, wI = PI._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gI = PI._GetHalfFloatAsUIntRGBAArrayBuffer, wI = PI._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  JI.type = EI, pI = gI(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, mI), XI && 0 == mI && XI.push(wI ? wI(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, mI) : pI)
                }
                pI && II._uploadDataToTextureDirectly(JI, pI, rI, mI)
              } else if (pI.isRGB) JI.type = 0, 24 === VI ? (JI.format = 4, FI = ZI * KI * 3, cI = PI._GetRGBArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, GI, jI, oI), II._uploadDataToTextureDirectly(JI, cI, rI, mI)) : (JI.format = 5, FI = ZI * KI * 4, cI = PI._GetRGBAArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer, GI, jI, oI, fI), II._uploadDataToTextureDirectly(JI, cI, rI, mI));
              else if (pI.isLuminance) {
                const pI = II._getUnpackAlignement(),
                  EI = ZI;
                FI = Math.floor((ZI + pI - 1) / pI) * pI * (KI - 1) + EI, cI = PI._GetLuminanceArrayBuffer(ZI, KI, iI.byteOffset + yI, FI, iI.buffer), JI.format = 1, JI.type = 0, II._uploadDataToTextureDirectly(JI, cI, rI, mI)
              } else FI = Math.max(4, ZI) / 4 * Math.max(4, KI) / 4 * AI, cI = new Uint8Array(iI.buffer, iI.byteOffset + yI, FI), JI.type = 0, II._uploadCompressedDataToTextureDirectly(JI, NI, ZI, KI, cI, rI, mI)
            }
            yI += VI ? ZI * KI * (VI / 8) : FI, ZI *= .5, KI *= .5, ZI = Math.max(1, ZI), KI = Math.max(1, KI)
          }
          if (void 0 !== DI) break
        }
        XI && XI.length > 0 ? pI.sphericalPolynomial = mI.c.ConvertCubeMapToSphericalPolynomial({
          size: qI[4],
          right: XI[0],
          left: XI[1],
          up: XI[2],
          down: XI[3],
          front: XI[4],
          back: XI[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : pI.sphericalPolynomial = void 0
      }
    }
    PI.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);