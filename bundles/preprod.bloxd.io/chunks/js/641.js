export const id = 641;
export const ids = [640, 641];
export const modules = {
  55189: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _DDSTextureLoader: () => vF
    });
    var HF = pF(42805),
      oF = pF(55166);
    class vF {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(FF, jF, pF, vF) {
        const WF = jF.Gl();
        let tF, KF = !1,
          zF = 1e3;
        if (Array.isArray(FF))
          for (let HF = 0; HF < FF.length; HF++) {
            const pF = FF[HF];
            tF = oF.DDSTools.GetDDSInfo(pF), jF.width = tF.width, jF.height = tF.height, KF = (tF.isRGB || tF.isLuminance || tF.mipmapCount > 1) && jF.generateMipMaps, WF._unpackFlipY(tF.isCompressed), oF.DDSTools.UploadDDSLevels(WF, jF, pF, tF, KF, 6, -1, HF), tF.isFourCC || 1 !== tF.mipmapCount ? zF = tF.mipmapCount - 1 : WF.generateMipMapsForCubemap(jF)
          } else {
            const vF = FF;
            tF = oF.DDSTools.GetDDSInfo(vF), jF.width = tF.width, jF.height = tF.height, pF && (tF.sphericalPolynomial = new HF.f), KF = (tF.isRGB || tF.isLuminance || tF.mipmapCount > 1) && jF.generateMipMaps, WF._unpackFlipY(tF.isCompressed), oF.DDSTools.UploadDDSLevels(WF, jF, vF, tF, KF, 6), tF.isFourCC || 1 !== tF.mipmapCount ? zF = tF.mipmapCount - 1 : WF.generateMipMapsForCubemap(jF, !1)
          }
        WF._setCubeMapTextureParams(jF, KF, zF), jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), vF && vF({
          isDDS: !0,
          width: jF.width,
          info: tF,
          data: FF,
          texture: jF
        })
      }
      loadData(FF, jF, pF) {
        const HF = oF.DDSTools.GetDDSInfo(FF),
          vF = (HF.isRGB || HF.isLuminance || HF.mipmapCount > 1) && jF.generateMipMaps && Math.max(HF.width, HF.height) >> HF.mipmapCount - 1 === 1;
        pF(HF.width, HF.height, vF, HF.isFourCC, (() => {
          oF.DDSTools.UploadDDSLevels(jF.Gl(), jF, FF, HF, vF, 1)
        }))
      }
    }
  },
  55172: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(42805),
      WF = pF(39416),
      tF = pF(39509);
    class KF {
      constructor(FF, jF, pF, HF) {
        this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
      }
    }
    class zF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.TE()?.Gl().flushFramebuffer();
        const jF = FF.getSize().width,
          pF = FF._sphericalPolynomialTargetSize,
          HF = pF > 0 ? this._NearestPow2Floor(pF) : 0,
          oF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          vF = HF > 0 && HF < jF && oF,
          WF = vF ? Math.max(0, Math.round(Math.log2(jF / HF))) : 0,
          tF = vF ? Math.max(1, Math.floor(jF / Math.pow(2, WF))) : jF,
          KF = FF.readPixels(0, WF, void 0, !1),
          zF = FF.readPixels(1, WF, void 0, !1);
        let CF, qF;
        FF.isRenderTarget ? (CF = FF.readPixels(3, WF, void 0, !1), qF = FF.readPixels(2, WF, void 0, !1)) : (CF = FF.readPixels(2, WF, void 0, !1), qF = FF.readPixels(3, WF, void 0, !1));
        const gF = FF.readPixels(4, WF, void 0, !1),
          iF = FF.readPixels(5, WF, void 0, !1),
          lF = FF.gammaSpace,
          sF = HF > 0 && HF < jF && !vF;
        return new Promise((FF => {
          Promise.all([zF, KF, CF, qF, gF, iF]).then((pF => {
            let [oF, vF, WF, KF, zF, CF] = pF, qF = tF;
            if (sF) {
              const FF = 4;
              oF = this._DownsampleFace(oF, jF, HF, FF), vF = this._DownsampleFace(vF, jF, HF, FF), WF = this._DownsampleFace(WF, jF, HF, FF), KF = this._DownsampleFace(KF, jF, HF, FF), zF = this._DownsampleFace(zF, jF, HF, FF), CF = this._DownsampleFace(CF, jF, HF, FF), qF = HF
            }
            const gF = {
              size: qF,
              right: vF,
              left: oF,
              up: WF,
              down: KF,
              front: zF,
              back: CF,
              format: 5,
              type: oF instanceof Float32Array ? 1 : 0,
              gammaSpace: lF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(gF))
          }))
        }))
      }
      static _AreaElement(FF, jF) {
        return Math.atan2(FF * jF, Math.sqrt(FF * FF + jF * jF + 1))
      }
      static _DownsampleFace(FF, jF, pF, HF) {
        const oF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          vF = pF * pF * HF,
          WF = new Float32Array(vF),
          tF = jF / pF,
          KF = 1 / (tF * tF);
        for (let CF = 0; CF < pF; CF++) {
          const FF = Math.floor(CF * tF),
            vF = Math.floor((CF + 1) * tF);
          for (let zF = 0; zF < pF; zF++) {
            const qF = Math.floor(zF * tF),
              gF = Math.floor((zF + 1) * tF),
              iF = (CF * pF + zF) * HF;
            for (let pF = 0; pF < HF; pF++) {
              let tF = 0;
              for (let WF = FF; WF < vF; WF++)
                for (let FF = qF; FF < gF; FF++) tF += oF[(WF * jF + FF) * HF + pF];
              WF[iF + pF] = tF * KF
            }
          }
        }
        if (FF instanceof Float32Array) return WF;
        const zF = new(0, FF.constructor)(vF);
        for (let CF = 0; CF < vF; CF++) zF[CF] = WF[CF] + .5 | 0;
        return zF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = jF > 0 ? this._NearestPow2Floor(jF) : 0;
        if (pF > 0 && FF.size > pF) {
          const jF = 5 === FF.format ? 4 : 3,
            HF = ["right", "left", "up", "down", "front", "back"],
            oF = {};
          for (const vF of HF) oF[vF] = this._DownsampleFace(FF[vF], FF.size, pF, jF);
          FF = {
            ...FF,
            ...oF,
            size: pF
          }
        }
        const HF = new vF.c;
        let KF = 0;
        const zF = 2 / FF.size,
          CF = zF,
          qF = .5 * zF,
          gF = qF - 1;
        for (let vF = 0; vF < 6; vF++) {
          const jF = this._FileFaces[vF],
            pF = FF[jF.name];
          let iF = gF;
          const lF = 5 === FF.format ? 4 : 3;
          for (let vF = 0; vF < FF.size; vF++) {
            let sF = gF;
            for (let CF = 0; CF < FF.size; CF++) {
              const gF = jF.worldAxisForFileX.scale(sF).add(jF.worldAxisForFileY.scale(iF)).add(jF.worldAxisForNormal);
              gF.normalize();
              const ZF = this._AreaElement(sF - qF, iF - qF) - this._AreaElement(sF - qF, iF + qF) - this._AreaElement(sF + qF, iF - qF) + this._AreaElement(sF + qF, iF + qF);
              let yF = pF[vF * FF.size * lF + CF * lF + 0],
                JF = pF[vF * FF.size * lF + CF * lF + 1],
                RF = pF[vF * FF.size * lF + CF * lF + 2];
              isNaN(yF) && (yF = 0), isNaN(JF) && (JF = 0), isNaN(RF) && (RF = 0), 0 === FF.type && (yF /= 255, JF /= 255, RF /= 255), FF.gammaSpace && (yF = Math.pow((0, oF.Clamp)(yF), WF.g), JF = Math.pow((0, oF.Clamp)(JF), WF.g), RF = Math.pow((0, oF.Clamp)(RF), WF.g));
              const DF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(yF, JF, RF);
                if (FF > DF) {
                  const jF = DF / FF;
                  yF *= jF, JF *= jF, RF *= jF
                }
              } else yF = (0, oF.Clamp)(yF, 0, DF), JF = (0, oF.Clamp)(JF, 0, DF), RF = (0, oF.Clamp)(RF, 0, DF);
              const hF = new tF.e(yF, JF, RF);
              HF.addLight(gF, hF, ZF), KF += ZF, sF += zF
            }
            iF += CF
          }
        }
        const iF = 6 * (4 * Math.PI) / 6 / KF;
        return HF.scaleInPlace(iF), HF.convertIncidentRadianceToIrradiance(), HF.convertIrradianceToLambertianRadiance(), vF.f.FromHarmonics(HF)
      }
    }
    zF._FileFaces = [new KF("right", new HF.q(1, 0, 0), new HF.q(0, 0, -1), new HF.q(0, -1, 0)), new KF("left", new HF.q(-1, 0, 0), new HF.q(0, 0, 1), new HF.q(0, -1, 0)), new KF("up", new HF.q(0, 1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, 1)), new KF("down", new HF.q(0, -1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, -1)), new KF("front", new HF.q(0, 0, 1), new HF.q(1, 0, 0), new HF.q(0, -1, 0)), new KF("back", new HF.q(0, 0, -1), new HF.q(-1, 0, 0), new HF.q(0, -1, 0))], zF.MAX_HDRI_VALUE = 4096, zF.PRESERVE_CLAMPED_COLORS = !1
  },
  55166: (FF, jF, pF) => {
    pF.d(jF, {
      DDSTools: () => lF
    });
    var HF = pF(39433),
      oF = pF(41093),
      vF = pF(55172),
      WF = pF(42882);
    const tF = 131072,
      KF = 131072;

    function zF(FF) {
      return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
    }
    const CF = zF("DXT1"),
      qF = zF("DXT3"),
      gF = zF("DXT5"),
      iF = zF("DX10");
    class lF {
      static GetDDSInfo(FF) {
        const jF = new Int32Array(FF.buffer, FF.byteOffset, 31),
          pF = new Int32Array(FF.buffer, FF.byteOffset, 35);
        let HF = 1;
        jF[2] & tF && (HF = Math.max(1, jF[7]));
        const oF = jF[21],
          vF = oF === iF ? pF[32] : 0;
        let WF = 0;
        switch (oF) {
          case 113:
            WF = 2;
            break;
          case 116:
            WF = 1;
            break;
          case iF:
            if (10 === vF) {
              WF = 2;
              break
            }
            if (2 === vF) {
              WF = 1;
              break
            }
        }
        return {
          width: jF[4],
          height: jF[3],
          mipmapCount: HF,
          isFourCC: 4 === (4 & jF[20]),
          isRGB: 64 === (64 & jF[20]),
          isLuminance: (jF[20] & KF) === KF,
          isCube: 512 === (512 & jF[28]),
          isCompressed: oF === CF || oF === qF || oF === gF,
          dxgiFormat: vF,
          textureType: WF
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
        const tF = new Float32Array(HF),
          KF = new Uint16Array(oF, pF);
        let zF = 0;
        for (let CF = 0; CF < jF; CF++)
          for (let jF = 0; jF < FF; jF++) {
            const pF = 4 * (jF + CF * FF);
            tF[zF] = (0, WF.c)(KF[pF]), tF[zF + 1] = (0, WF.c)(KF[pF + 1]), tF[zF + 2] = (0, WF.c)(KF[pF + 2]), lF.StoreLODInAlphaChannel ? tF[zF + 3] = vF : tF[zF + 3] = (0, WF.c)(KF[pF + 3]), zF += 4
          }
        return tF
      }
      static _GetHalfFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
        if (lF.StoreLODInAlphaChannel) {
          const tF = new Uint16Array(HF),
            KF = new Uint16Array(oF, pF);
          let zF = 0;
          for (let pF = 0; pF < jF; pF++)
            for (let jF = 0; jF < FF; jF++) {
              const HF = 4 * (jF + pF * FF);
              tF[zF] = KF[HF], tF[zF + 1] = KF[HF + 1], tF[zF + 2] = KF[HF + 2], tF[zF + 3] = (0, WF.k)(vF), zF += 4
            }
          return tF
        }
        return new Uint16Array(oF, pF, HF)
      }
      static _GetFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
        if (lF.StoreLODInAlphaChannel) {
          const WF = new Float32Array(HF),
            tF = new Float32Array(oF, pF);
          let KF = 0;
          for (let pF = 0; pF < jF; pF++)
            for (let jF = 0; jF < FF; jF++) {
              const HF = 4 * (jF + pF * FF);
              WF[KF] = tF[HF], WF[KF + 1] = tF[HF + 1], WF[KF + 2] = tF[HF + 2], WF[KF + 3] = vF, KF += 4
            }
          return WF
        }
        return new Float32Array(oF, pF, HF)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(FF, jF, pF, HF, oF, vF) {
        const tF = new Uint16Array(HF),
          KF = new Float32Array(oF, pF);
        let zF = 0;
        for (let CF = 0; CF < jF; CF++)
          for (let jF = 0; jF < FF; jF++) tF[zF] = (0, WF.k)(KF[zF]), tF[zF + 1] = (0, WF.k)(KF[zF + 1]), tF[zF + 2] = (0, WF.k)(KF[zF + 2]), lF.StoreLODInAlphaChannel ? tF[zF + 3] = (0, WF.k)(vF) : tF[zF + 3] = (0, WF.k)(KF[zF + 3]), zF += 4;
        return tF
      }
      static _GetFloatAsUIntRGBAArrayBuffer(FF, jF, pF, oF, vF, WF) {
        const tF = new Uint8Array(oF),
          KF = new Float32Array(vF, pF);
        let zF = 0;
        for (let CF = 0; CF < jF; CF++)
          for (let jF = 0; jF < FF; jF++) {
            const pF = 4 * (jF + CF * FF);
            tF[zF] = 255 * (0, HF.Clamp)(KF[pF]), tF[zF + 1] = 255 * (0, HF.Clamp)(KF[pF + 1]), tF[zF + 2] = 255 * (0, HF.Clamp)(KF[pF + 2]), lF.StoreLODInAlphaChannel ? tF[zF + 3] = WF : tF[zF + 3] = 255 * (0, HF.Clamp)(KF[pF + 3]), zF += 4
          }
        return tF
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(FF, jF, pF, oF, vF, tF) {
        const KF = new Uint8Array(oF),
          zF = new Uint16Array(vF, pF);
        let CF = 0;
        for (let qF = 0; qF < jF; qF++)
          for (let jF = 0; jF < FF; jF++) {
            const pF = 4 * (jF + qF * FF);
            KF[CF] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF])), KF[CF + 1] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF + 1])), KF[CF + 2] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF + 2])), lF.StoreLODInAlphaChannel ? KF[CF + 3] = tF : KF[CF + 3] = 255 * (0, HF.Clamp)((0, WF.c)(zF[pF + 3])), CF += 4
          }
        return KF
      }
      static _GetRGBAArrayBuffer(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = new Uint8Array(HF),
          CF = new Uint8Array(oF, pF);
        let qF = 0;
        for (let gF = 0; gF < jF; gF++)
          for (let jF = 0; jF < FF; jF++) {
            const pF = 4 * (jF + gF * FF);
            zF[qF] = CF[pF + vF], zF[qF + 1] = CF[pF + WF], zF[qF + 2] = CF[pF + tF], zF[qF + 3] = CF[pF + KF], qF += 4
          }
        return zF
      }
      static _ExtractLongWordOrder(FF) {
        return 0 === FF || 255 === FF || -16777216 === FF ? 0 : 1 + lF._ExtractLongWordOrder(FF >> 8)
      }
      static _GetRGBArrayBuffer(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = new Uint8Array(HF),
          zF = new Uint8Array(oF, pF);
        let CF = 0;
        for (let qF = 0; qF < jF; qF++)
          for (let jF = 0; jF < FF; jF++) {
            const pF = 3 * (jF + qF * FF);
            KF[CF] = zF[pF + vF], KF[CF + 1] = zF[pF + WF], KF[CF + 2] = zF[pF + tF], CF += 3
          }
        return KF
      }
      static _GetLuminanceArrayBuffer(FF, jF, pF, HF, oF) {
        const vF = new Uint8Array(HF),
          WF = new Uint8Array(oF, pF);
        let tF = 0;
        for (let KF = 0; KF < jF; KF++)
          for (let jF = 0; jF < FF; jF++) {
            const pF = jF + KF * FF;
            vF[tF] = WF[pF], tF++
          }
        return vF
      }
      static UploadDDSLevels(FF, jF, pF, HF, WF, KF) {
        let zF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          sF = arguments.length > 7 ? arguments[7] : void 0,
          ZF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          yF = null;
        HF.sphericalPolynomial && (yF = []);
        const JF = !!FF.getCaps().s3tc;
        jF.generateMipMaps = WF;
        const RF = new Int32Array(pF.buffer, pF.byteOffset, 31);
        let DF, hF, bF, OF, YF, XF, QF, mF = 0,
          IF = 0,
          MF = 1;
        if (542327876 !== RF[0]) return void oF.e.Error("Invalid magic number in DDS header");
        if (!HF.isFourCC && !HF.isRGB && !HF.isLuminance) return void oF.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (HF.isCompressed && !JF) return void oF.e.Error("Compressed textures are not supported on this platform.");
        let TF = RF[22];
        OF = RF[1] + 4;
        let LF = !1;
        if (HF.isFourCC) switch (DF = RF[21], DF) {
          case CF:
            MF = 8, IF = 33777;
            break;
          case qF:
            MF = 16, IF = 33778;
            break;
          case gF:
            MF = 16, IF = 33779;
            break;
          case 113:
            LF = !0, TF = 64;
            break;
          case 116:
            LF = !0, TF = 128;
            break;
          case iF: {
            OF += 20;
            let FF = !1;
            switch (HF.dxgiFormat) {
              case 10:
                LF = !0, TF = 64, FF = !0;
                break;
              case 2:
                LF = !0, TF = 128, FF = !0;
                break;
              case 88:
                HF.isRGB = !0, HF.isFourCC = !1, TF = 32, FF = !0
            }
            if (FF) break
          }
          default:
            return void oF.e.Error(["Unsupported FourCC code:", (xF = DF, String.fromCharCode(255 & xF, xF >> 8 & 255, xF >> 16 & 255, xF >> 24 & 255))])
        }
        var xF;
        const fF = lF._ExtractLongWordOrder(RF[23]),
          aF = lF._ExtractLongWordOrder(RF[24]),
          VF = lF._ExtractLongWordOrder(RF[25]),
          EF = lF._ExtractLongWordOrder(RF[26]);
        LF && (IF = FF._getRGBABufferInternalSizedFormat(HF.textureType)), XF = 1, RF[2] & tF && !1 !== WF && (XF = Math.max(1, RF[7]));
        const dF = sF || 0,
          nF = FF.getCaps();
        for (let oF = dF; oF < KF; oF++) {
          for (hF = RF[4], bF = RF[3], QF = 0; QF < XF; ++QF) {
            if (-1 === zF || zF === QF) {
              const vF = -1 === zF ? QF : 0;
              if (!HF.isCompressed && HF.isFourCC) {
                jF.format = 5, mF = hF * bF * 4;
                let HF = null;
                if (FF._badOS || FF._badDesktopOS || !nF.textureHalfFloat && !nF.textureFloat) 128 === TF ? (HF = lF._GetFloatAsUIntRGBAArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer, vF), yF && 0 == vF && yF.push(lF._GetFloatRGBAArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer, vF))) : 64 === TF && (HF = lF._GetHalfFloatAsUIntRGBAArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer, vF), yF && 0 == vF && yF.push(lF._GetHalfFloatAsFloatRGBAArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer, vF))), jF.type = 0;
                else {
                  const FF = nF.textureFloat && (ZF && nF.textureFloatLinearFiltering || !ZF),
                    oF = nF.textureHalfFloat && (ZF && nF.textureHalfFloatLinearFiltering || !ZF),
                    WF = (128 === TF || 64 === TF && !oF) && FF ? 1 : (64 === TF || 128 === TF && !FF) && oF ? 2 : 0;
                  let tF, KF = null;
                  if (128 === TF) switch (WF) {
                    case 1:
                      tF = lF._GetFloatRGBAArrayBuffer, KF = null;
                      break;
                    case 2:
                      tF = lF._GetFloatAsHalfFloatRGBAArrayBuffer, KF = lF._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      tF = lF._GetFloatAsUIntRGBAArrayBuffer, KF = lF._GetFloatRGBAArrayBuffer
                  } else switch (WF) {
                    case 1:
                      tF = lF._GetHalfFloatAsFloatRGBAArrayBuffer, KF = null;
                      break;
                    case 2:
                      tF = lF._GetHalfFloatRGBAArrayBuffer, KF = lF._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      tF = lF._GetHalfFloatAsUIntRGBAArrayBuffer, KF = lF._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  jF.type = WF, HF = tF(hF, bF, pF.byteOffset + OF, mF, pF.buffer, vF), yF && 0 == vF && yF.push(KF ? KF(hF, bF, pF.byteOffset + OF, mF, pF.buffer, vF) : HF)
                }
                HF && FF._uploadDataToTextureDirectly(jF, HF, oF, vF)
              } else if (HF.isRGB) jF.type = 0, 24 === TF ? (jF.format = 4, mF = hF * bF * 3, YF = lF._GetRGBArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer, fF, aF, VF), FF._uploadDataToTextureDirectly(jF, YF, oF, vF)) : (jF.format = 5, mF = hF * bF * 4, YF = lF._GetRGBAArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer, fF, aF, VF, EF), FF._uploadDataToTextureDirectly(jF, YF, oF, vF));
              else if (HF.isLuminance) {
                const HF = FF._getUnpackAlignement(),
                  WF = hF;
                mF = Math.floor((hF + HF - 1) / HF) * HF * (bF - 1) + WF, YF = lF._GetLuminanceArrayBuffer(hF, bF, pF.byteOffset + OF, mF, pF.buffer), jF.format = 1, jF.type = 0, FF._uploadDataToTextureDirectly(jF, YF, oF, vF)
              } else mF = Math.max(4, hF) / 4 * Math.max(4, bF) / 4 * MF, YF = new Uint8Array(pF.buffer, pF.byteOffset + OF, mF), jF.type = 0, FF._uploadCompressedDataToTextureDirectly(jF, IF, hF, bF, YF, oF, vF)
            }
            OF += TF ? hF * bF * (TF / 8) : mF, hF *= .5, bF *= .5, hF = Math.max(1, hF), bF = Math.max(1, bF)
          }
          if (void 0 !== sF) break
        }
        yF && yF.length > 0 ? HF.sphericalPolynomial = vF.c.ConvertCubeMapToSphericalPolynomial({
          size: RF[4],
          right: yF[0],
          left: yF[1],
          up: yF[2],
          down: yF[3],
          front: yF[4],
          back: yF[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : HF.sphericalPolynomial = void 0
      }
    }
    lF.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);