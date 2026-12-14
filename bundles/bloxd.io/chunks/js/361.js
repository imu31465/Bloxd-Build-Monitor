export const id = 361;
export const ids = [360, 361];
export const modules = {
  55321: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _DDSTextureLoader: () => vY
    });
    var lY = bY(42573),
      HY = bY(55311);
    class vY {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(YY, QY, bY, vY) {
        const qY = QY.GK();
        let BY, VY = !1,
          yY = 1e3;
        if (Array.isArray(YY))
          for (let lY = 0; lY < YY.length; lY++) {
            const bY = YY[lY];
            BY = HY.DDSTools.GetDDSInfo(bY), QY.width = BY.width, QY.height = BY.height, VY = (BY.isRGB || BY.isLuminance || BY.mipmapCount > 1) && QY.generateMipMaps, qY._unpackFlipY(BY.isCompressed), HY.DDSTools.UploadDDSLevels(qY, QY, bY, BY, VY, 6, -1, lY), BY.isFourCC || 1 !== BY.mipmapCount ? yY = BY.mipmapCount - 1 : qY.generateMipMapsForCubemap(QY)
          } else {
            const vY = YY;
            BY = HY.DDSTools.GetDDSInfo(vY), QY.width = BY.width, QY.height = BY.height, bY && (BY.sphericalPolynomial = new lY.h), VY = (BY.isRGB || BY.isLuminance || BY.mipmapCount > 1) && QY.generateMipMaps, qY._unpackFlipY(BY.isCompressed), HY.DDSTools.UploadDDSLevels(qY, QY, vY, BY, VY, 6), BY.isFourCC || 1 !== BY.mipmapCount ? yY = BY.mipmapCount - 1 : qY.generateMipMapsForCubemap(QY, !1)
          }
        qY._setCubeMapTextureParams(QY, VY, yY), QY.isReady = !0, QY.onLoadedObservable.notifyObservers(QY), QY.onLoadedObservable.clear(), vY && vY({
          isDDS: !0,
          width: QY.width,
          info: BY,
          data: YY,
          texture: QY
        })
      }
      loadData(YY, QY, bY) {
        const lY = HY.DDSTools.GetDDSInfo(YY),
          vY = (lY.isRGB || lY.isLuminance || lY.mipmapCount > 1) && QY.generateMipMaps && Math.max(lY.width, lY.height) >> lY.mipmapCount - 1 === 1;
        bY(lY.width, lY.height, vY, lY.isFourCC, (() => {
          HY.DDSTools.UploadDDSLevels(QY.GK(), QY, YY, lY, vY, 1)
        }))
      }
    }
  },
  55313: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY
    });
    var lY = bY(42582),
      HY = bY(42597),
      vY = bY(42573),
      qY = bY(42584),
      BY = bY(42659);
    class VY {
      constructor(YY, QY, bY, lY) {
        this.name = YY, this.worldAxisForNormal = QY, this.worldAxisForFileX = bY, this.worldAxisForFileY = lY
      }
    }
    class yY {
      static _NearestPow2Floor(YY) {
        return YY <= 1 ? 1 : 1 << Math.floor(Math.log2(YY))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(YY) {
        if (!YY.isCube) return null;
        YY.F_()?.GK().flushFramebuffer();
        const QY = YY.getSize().width,
          bY = YY._sphericalPolynomialTargetSize,
          lY = bY > 0 ? this._NearestPow2Floor(bY) : 0,
          HY = !YY.noMipmap && !0 === YY._texture?.generateMipMaps,
          vY = lY > 0 && lY < QY && HY,
          qY = vY ? Math.max(0, Math.round(Math.log2(QY / lY))) : 0,
          BY = vY ? Math.max(1, Math.floor(QY / Math.pow(2, qY))) : QY,
          VY = YY.readPixels(0, qY, void 0, !1),
          yY = YY.readPixels(1, qY, void 0, !1);
        let pY, ZY;
        YY.isRenderTarget ? (pY = YY.readPixels(3, qY, void 0, !1), ZY = YY.readPixels(2, qY, void 0, !1)) : (pY = YY.readPixels(2, qY, void 0, !1), ZY = YY.readPixels(3, qY, void 0, !1));
        const fY = YY.readPixels(4, qY, void 0, !1),
          CY = YY.readPixels(5, qY, void 0, !1),
          oY = YY.gammaSpace,
          FY = lY > 0 && lY < QY && !vY;
        return new Promise((YY => {
          Promise.all([yY, VY, pY, ZY, fY, CY]).then((bY => {
            let [HY, vY, qY, VY, yY, pY] = bY, ZY = BY;
            if (FY) {
              const YY = 4;
              HY = this._DownsampleFace(HY, QY, lY, YY), vY = this._DownsampleFace(vY, QY, lY, YY), qY = this._DownsampleFace(qY, QY, lY, YY), VY = this._DownsampleFace(VY, QY, lY, YY), yY = this._DownsampleFace(yY, QY, lY, YY), pY = this._DownsampleFace(pY, QY, lY, YY), ZY = lY
            }
            const fY = {
              size: ZY,
              right: vY,
              left: HY,
              up: qY,
              down: VY,
              front: yY,
              back: pY,
              format: 5,
              type: HY instanceof Float32Array ? 1 : 0,
              gammaSpace: oY
            };
            YY(this.ConvertCubeMapToSphericalPolynomial(fY))
          }))
        }))
      }
      static _AreaElement(YY, QY) {
        return Math.atan2(YY * QY, Math.sqrt(YY * YY + QY * QY + 1))
      }
      static _DownsampleFace(YY, QY, bY, lY) {
        const HY = YY instanceof Float32Array ? YY : Float32Array.from(YY),
          vY = bY * bY * lY,
          qY = new Float32Array(vY),
          BY = QY / bY,
          VY = 1 / (BY * BY);
        for (let pY = 0; pY < bY; pY++) {
          const YY = Math.floor(pY * BY),
            vY = Math.floor((pY + 1) * BY);
          for (let yY = 0; yY < bY; yY++) {
            const ZY = Math.floor(yY * BY),
              fY = Math.floor((yY + 1) * BY),
              CY = (pY * bY + yY) * lY;
            for (let bY = 0; bY < lY; bY++) {
              let BY = 0;
              for (let qY = YY; qY < vY; qY++)
                for (let YY = ZY; YY < fY; YY++) BY += HY[(qY * QY + YY) * lY + bY];
              qY[CY + bY] = BY * VY
            }
          }
        }
        if (YY instanceof Float32Array) return qY;
        const yY = new(0, YY.constructor)(vY);
        for (let pY = 0; pY < vY; pY++) yY[pY] = qY[pY] + .5 | 0;
        return yY
      }
      static ConvertCubeMapToSphericalPolynomial(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = QY > 0 ? this._NearestPow2Floor(QY) : 0;
        if (bY > 0 && YY.size > bY) {
          const QY = 5 === YY.format ? 4 : 3,
            lY = ["right", "left", "up", "down", "front", "back"],
            HY = {};
          for (const vY of lY) HY[vY] = this._DownsampleFace(YY[vY], YY.size, bY, QY);
          YY = {
            ...YY,
            ...HY,
            size: bY
          }
        }
        const lY = new vY.e;
        let VY = 0;
        const yY = 2 / YY.size,
          pY = yY,
          ZY = .5 * yY,
          fY = ZY - 1;
        for (let vY = 0; vY < 6; vY++) {
          const QY = this._FileFaces[vY],
            bY = YY[QY.name];
          let CY = fY;
          const oY = 5 === YY.format ? 4 : 3;
          for (let vY = 0; vY < YY.size; vY++) {
            let FY = fY;
            for (let pY = 0; pY < YY.size; pY++) {
              const fY = QY.worldAxisForFileX.scale(FY).add(QY.worldAxisForFileY.scale(CY)).add(QY.worldAxisForNormal);
              fY.normalize();
              const xY = this._AreaElement(FY - ZY, CY - ZY) - this._AreaElement(FY - ZY, CY + ZY) - this._AreaElement(FY + ZY, CY - ZY) + this._AreaElement(FY + ZY, CY + ZY);
              let KY = bY[vY * YY.size * oY + pY * oY + 0],
                eY = bY[vY * YY.size * oY + pY * oY + 1],
                DY = bY[vY * YY.size * oY + pY * oY + 2];
              isNaN(KY) && (KY = 0), isNaN(eY) && (eY = 0), isNaN(DY) && (DY = 0), 0 === YY.type && (KY /= 255, eY /= 255, DY /= 255), YY.gammaSpace && (KY = Math.pow((0, HY.e)(KY), qY.k), eY = Math.pow((0, HY.e)(eY), qY.k), DY = Math.pow((0, HY.e)(DY), qY.k));
              const GY = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const YY = Math.max(KY, eY, DY);
                if (YY > GY) {
                  const QY = GY / YY;
                  KY *= QY, eY *= QY, DY *= QY
                }
              } else KY = (0, HY.e)(KY, 0, GY), eY = (0, HY.e)(eY, 0, GY), DY = (0, HY.e)(DY, 0, GY);
              const AY = new BY.d(KY, eY, DY);
              lY.addLight(fY, AY, xY), VY += xY, FY += yY
            }
            CY += pY
          }
        }
        const CY = 6 * (4 * Math.PI) / 6 / VY;
        return lY.scaleInPlace(CY), lY.convertIncidentRadianceToIrradiance(), lY.convertIrradianceToLambertianRadiance(), vY.h.FromHarmonics(lY)
      }
    }
    yY._FileFaces = [new VY("right", new lY.l(1, 0, 0), new lY.l(0, 0, -1), new lY.l(0, -1, 0)), new VY("left", new lY.l(-1, 0, 0), new lY.l(0, 0, 1), new lY.l(0, -1, 0)), new VY("up", new lY.l(0, 1, 0), new lY.l(1, 0, 0), new lY.l(0, 0, 1)), new VY("down", new lY.l(0, -1, 0), new lY.l(1, 0, 0), new lY.l(0, 0, -1)), new VY("front", new lY.l(0, 0, 1), new lY.l(1, 0, 0), new lY.l(0, -1, 0)), new VY("back", new lY.l(0, 0, -1), new lY.l(-1, 0, 0), new lY.l(0, -1, 0))], yY.MAX_HDRI_VALUE = 4096, yY.PRESERVE_CLAMPED_COLORS = !1
  },
  55311: (YY, QY, bY) => {
    bY.d(QY, {
      DDSTools: () => oY
    });
    var lY = bY(42597),
      HY = bY(42441),
      vY = bY(55313),
      qY = bY(42681);
    const BY = 131072,
      VY = 131072;

    function yY(YY) {
      return YY.charCodeAt(0) + (YY.charCodeAt(1) << 8) + (YY.charCodeAt(2) << 16) + (YY.charCodeAt(3) << 24)
    }
    const pY = yY("DXT1"),
      ZY = yY("DXT3"),
      fY = yY("DXT5"),
      CY = yY("DX10");
    class oY {
      static GetDDSInfo(YY) {
        const QY = new Int32Array(YY.buffer, YY.byteOffset, 31),
          bY = new Int32Array(YY.buffer, YY.byteOffset, 35);
        let lY = 1;
        QY[2] & BY && (lY = Math.max(1, QY[7]));
        const HY = QY[21],
          vY = HY === CY ? bY[32] : 0;
        let qY = 0;
        switch (HY) {
          case 113:
            qY = 2;
            break;
          case 116:
            qY = 1;
            break;
          case CY:
            if (10 === vY) {
              qY = 2;
              break
            }
            if (2 === vY) {
              qY = 1;
              break
            }
        }
        return {
          width: QY[4],
          height: QY[3],
          mipmapCount: lY,
          isFourCC: 4 === (4 & QY[20]),
          isRGB: 64 === (64 & QY[20]),
          isLuminance: (QY[20] & VY) === VY,
          isCube: 512 === (512 & QY[28]),
          isCompressed: HY === pY || HY === ZY || HY === fY,
          dxgiFormat: vY,
          textureType: qY
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(YY, QY, bY, lY, HY, vY) {
        const BY = new Float32Array(lY),
          VY = new Uint16Array(HY, bY);
        let yY = 0;
        for (let pY = 0; pY < QY; pY++)
          for (let QY = 0; QY < YY; QY++) {
            const bY = 4 * (QY + pY * YY);
            BY[yY] = (0, qY.b)(VY[bY]), BY[yY + 1] = (0, qY.b)(VY[bY + 1]), BY[yY + 2] = (0, qY.b)(VY[bY + 2]), oY.StoreLODInAlphaChannel ? BY[yY + 3] = vY : BY[yY + 3] = (0, qY.b)(VY[bY + 3]), yY += 4
          }
        return BY
      }
      static _GetHalfFloatRGBAArrayBuffer(YY, QY, bY, lY, HY, vY) {
        if (oY.StoreLODInAlphaChannel) {
          const BY = new Uint16Array(lY),
            VY = new Uint16Array(HY, bY);
          let yY = 0;
          for (let bY = 0; bY < QY; bY++)
            for (let QY = 0; QY < YY; QY++) {
              const lY = 4 * (QY + bY * YY);
              BY[yY] = VY[lY], BY[yY + 1] = VY[lY + 1], BY[yY + 2] = VY[lY + 2], BY[yY + 3] = (0, qY.g)(vY), yY += 4
            }
          return BY
        }
        return new Uint16Array(HY, bY, lY)
      }
      static _GetFloatRGBAArrayBuffer(YY, QY, bY, lY, HY, vY) {
        if (oY.StoreLODInAlphaChannel) {
          const qY = new Float32Array(lY),
            BY = new Float32Array(HY, bY);
          let VY = 0;
          for (let bY = 0; bY < QY; bY++)
            for (let QY = 0; QY < YY; QY++) {
              const lY = 4 * (QY + bY * YY);
              qY[VY] = BY[lY], qY[VY + 1] = BY[lY + 1], qY[VY + 2] = BY[lY + 2], qY[VY + 3] = vY, VY += 4
            }
          return qY
        }
        return new Float32Array(HY, bY, lY)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(YY, QY, bY, lY, HY, vY) {
        const BY = new Uint16Array(lY),
          VY = new Float32Array(HY, bY);
        let yY = 0;
        for (let pY = 0; pY < QY; pY++)
          for (let QY = 0; QY < YY; QY++) BY[yY] = (0, qY.g)(VY[yY]), BY[yY + 1] = (0, qY.g)(VY[yY + 1]), BY[yY + 2] = (0, qY.g)(VY[yY + 2]), oY.StoreLODInAlphaChannel ? BY[yY + 3] = (0, qY.g)(vY) : BY[yY + 3] = (0, qY.g)(VY[yY + 3]), yY += 4;
        return BY
      }
      static _GetFloatAsUIntRGBAArrayBuffer(YY, QY, bY, HY, vY, qY) {
        const BY = new Uint8Array(HY),
          VY = new Float32Array(vY, bY);
        let yY = 0;
        for (let pY = 0; pY < QY; pY++)
          for (let QY = 0; QY < YY; QY++) {
            const bY = 4 * (QY + pY * YY);
            BY[yY] = 255 * (0, lY.e)(VY[bY]), BY[yY + 1] = 255 * (0, lY.e)(VY[bY + 1]), BY[yY + 2] = 255 * (0, lY.e)(VY[bY + 2]), oY.StoreLODInAlphaChannel ? BY[yY + 3] = qY : BY[yY + 3] = 255 * (0, lY.e)(VY[bY + 3]), yY += 4
          }
        return BY
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(YY, QY, bY, HY, vY, BY) {
        const VY = new Uint8Array(HY),
          yY = new Uint16Array(vY, bY);
        let pY = 0;
        for (let ZY = 0; ZY < QY; ZY++)
          for (let QY = 0; QY < YY; QY++) {
            const bY = 4 * (QY + ZY * YY);
            VY[pY] = 255 * (0, lY.e)((0, qY.b)(yY[bY])), VY[pY + 1] = 255 * (0, lY.e)((0, qY.b)(yY[bY + 1])), VY[pY + 2] = 255 * (0, lY.e)((0, qY.b)(yY[bY + 2])), oY.StoreLODInAlphaChannel ? VY[pY + 3] = BY : VY[pY + 3] = 255 * (0, lY.e)((0, qY.b)(yY[bY + 3])), pY += 4
          }
        return VY
      }
      static _GetRGBAArrayBuffer(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        const yY = new Uint8Array(lY),
          pY = new Uint8Array(HY, bY);
        let ZY = 0;
        for (let fY = 0; fY < QY; fY++)
          for (let QY = 0; QY < YY; QY++) {
            const bY = 4 * (QY + fY * YY);
            yY[ZY] = pY[bY + vY], yY[ZY + 1] = pY[bY + qY], yY[ZY + 2] = pY[bY + BY], yY[ZY + 3] = pY[bY + VY], ZY += 4
          }
        return yY
      }
      static _ExtractLongWordOrder(YY) {
        return 0 === YY || 255 === YY || -16777216 === YY ? 0 : 1 + oY._ExtractLongWordOrder(YY >> 8)
      }
      static _GetRGBArrayBuffer(YY, QY, bY, lY, HY, vY, qY, BY) {
        const VY = new Uint8Array(lY),
          yY = new Uint8Array(HY, bY);
        let pY = 0;
        for (let ZY = 0; ZY < QY; ZY++)
          for (let QY = 0; QY < YY; QY++) {
            const bY = 3 * (QY + ZY * YY);
            VY[pY] = yY[bY + vY], VY[pY + 1] = yY[bY + qY], VY[pY + 2] = yY[bY + BY], pY += 3
          }
        return VY
      }
      static _GetLuminanceArrayBuffer(YY, QY, bY, lY, HY) {
        const vY = new Uint8Array(lY),
          qY = new Uint8Array(HY, bY);
        let BY = 0;
        for (let VY = 0; VY < QY; VY++)
          for (let QY = 0; QY < YY; QY++) {
            const bY = QY + VY * YY;
            vY[BY] = qY[bY], BY++
          }
        return vY
      }
      static UploadDDSLevels(YY, QY, bY, lY, qY, VY) {
        let yY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          FY = arguments.length > 7 ? arguments[7] : void 0,
          xY = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          KY = null;
        lY.sphericalPolynomial && (KY = []);
        const eY = !!YY.getCaps().s3tc;
        QY.generateMipMaps = qY;
        const DY = new Int32Array(bY.buffer, bY.byteOffset, 31);
        let GY, AY, LY, mY, PY, rY, jY, cY = 0,
          hY = 0,
          wY = 1;
        if (542327876 !== DY[0]) return void HY.e.Error("Invalid magic number in DDS header");
        if (!lY.isFourCC && !lY.isRGB && !lY.isLuminance) return void HY.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (lY.isCompressed && !eY) return void HY.e.Error("Compressed textures are not supported on this platform.");
        let dY = DY[22];
        mY = DY[1] + 4;
        let gY = !1;
        if (lY.isFourCC) switch (GY = DY[21], GY) {
          case pY:
            wY = 8, hY = 33777;
            break;
          case ZY:
            wY = 16, hY = 33778;
            break;
          case fY:
            wY = 16, hY = 33779;
            break;
          case 113:
            gY = !0, dY = 64;
            break;
          case 116:
            gY = !0, dY = 128;
            break;
          case CY: {
            mY += 20;
            let YY = !1;
            switch (lY.dxgiFormat) {
              case 10:
                gY = !0, dY = 64, YY = !0;
                break;
              case 2:
                gY = !0, dY = 128, YY = !0;
                break;
              case 88:
                lY.isRGB = !0, lY.isFourCC = !1, dY = 32, YY = !0
            }
            if (YY) break
          }
          default:
            return void HY.e.Error(["Unsupported FourCC code:", (zY = GY, String.fromCharCode(255 & zY, zY >> 8 & 255, zY >> 16 & 255, zY >> 24 & 255))])
        }
        var zY;
        const iY = oY._ExtractLongWordOrder(DY[23]),
          uY = oY._ExtractLongWordOrder(DY[24]),
          OY = oY._ExtractLongWordOrder(DY[25]),
          WY = oY._ExtractLongWordOrder(DY[26]);
        gY && (hY = YY._getRGBABufferInternalSizedFormat(lY.textureType)), rY = 1, DY[2] & BY && !1 !== qY && (rY = Math.max(1, DY[7]));
        const tY = FY || 0,
          EY = YY.getCaps();
        for (let HY = tY; HY < VY; HY++) {
          for (AY = DY[4], LY = DY[3], jY = 0; jY < rY; ++jY) {
            if (-1 === yY || yY === jY) {
              const vY = -1 === yY ? jY : 0;
              if (!lY.isCompressed && lY.isFourCC) {
                QY.format = 5, cY = AY * LY * 4;
                let lY = null;
                if (YY._badOS || YY._badDesktopOS || !EY.textureHalfFloat && !EY.textureFloat) 128 === dY ? (lY = oY._GetFloatAsUIntRGBAArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer, vY), KY && 0 == vY && KY.push(oY._GetFloatRGBAArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer, vY))) : 64 === dY && (lY = oY._GetHalfFloatAsUIntRGBAArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer, vY), KY && 0 == vY && KY.push(oY._GetHalfFloatAsFloatRGBAArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer, vY))), QY.type = 0;
                else {
                  const YY = EY.textureFloat && (xY && EY.textureFloatLinearFiltering || !xY),
                    HY = EY.textureHalfFloat && (xY && EY.textureHalfFloatLinearFiltering || !xY),
                    qY = (128 === dY || 64 === dY && !HY) && YY ? 1 : (64 === dY || 128 === dY && !YY) && HY ? 2 : 0;
                  let BY, VY = null;
                  if (128 === dY) switch (qY) {
                    case 1:
                      BY = oY._GetFloatRGBAArrayBuffer, VY = null;
                      break;
                    case 2:
                      BY = oY._GetFloatAsHalfFloatRGBAArrayBuffer, VY = oY._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      BY = oY._GetFloatAsUIntRGBAArrayBuffer, VY = oY._GetFloatRGBAArrayBuffer
                  } else switch (qY) {
                    case 1:
                      BY = oY._GetHalfFloatAsFloatRGBAArrayBuffer, VY = null;
                      break;
                    case 2:
                      BY = oY._GetHalfFloatRGBAArrayBuffer, VY = oY._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      BY = oY._GetHalfFloatAsUIntRGBAArrayBuffer, VY = oY._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  QY.type = qY, lY = BY(AY, LY, bY.byteOffset + mY, cY, bY.buffer, vY), KY && 0 == vY && KY.push(VY ? VY(AY, LY, bY.byteOffset + mY, cY, bY.buffer, vY) : lY)
                }
                lY && YY._uploadDataToTextureDirectly(QY, lY, HY, vY)
              } else if (lY.isRGB) QY.type = 0, 24 === dY ? (QY.format = 4, cY = AY * LY * 3, PY = oY._GetRGBArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer, iY, uY, OY), YY._uploadDataToTextureDirectly(QY, PY, HY, vY)) : (QY.format = 5, cY = AY * LY * 4, PY = oY._GetRGBAArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer, iY, uY, OY, WY), YY._uploadDataToTextureDirectly(QY, PY, HY, vY));
              else if (lY.isLuminance) {
                const lY = YY._getUnpackAlignement(),
                  qY = AY;
                cY = Math.floor((AY + lY - 1) / lY) * lY * (LY - 1) + qY, PY = oY._GetLuminanceArrayBuffer(AY, LY, bY.byteOffset + mY, cY, bY.buffer), QY.format = 1, QY.type = 0, YY._uploadDataToTextureDirectly(QY, PY, HY, vY)
              } else cY = Math.max(4, AY) / 4 * Math.max(4, LY) / 4 * wY, PY = new Uint8Array(bY.buffer, bY.byteOffset + mY, cY), QY.type = 0, YY._uploadCompressedDataToTextureDirectly(QY, hY, AY, LY, PY, HY, vY)
            }
            mY += dY ? AY * LY * (dY / 8) : cY, AY *= .5, LY *= .5, AY = Math.max(1, AY), LY = Math.max(1, LY)
          }
          if (void 0 !== FY) break
        }
        KY && KY.length > 0 ? lY.sphericalPolynomial = vY.c.ConvertCubeMapToSphericalPolynomial({
          size: DY[4],
          right: KY[0],
          left: KY[1],
          up: KY[2],
          down: KY[3],
          front: KY[4],
          back: KY[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : lY.sphericalPolynomial = void 0
      }
    }
    oY.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);