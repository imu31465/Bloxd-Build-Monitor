export const id = 643;
export const ids = [642, 643];
export const modules = {
  55530: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _DDSTextureLoader: () => fV
    });
    var tV = PV(43320),
      pV = PV(55517);
    class fV {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(VV, XV, PV, fV) {
        const IV = XV.QL();
        let SV, gV = !1,
          jV = 1e3;
        if (Array.isArray(VV))
          for (let tV = 0; tV < VV.length; tV++) {
            const PV = VV[tV];
            SV = pV.DDSTools.GetDDSInfo(PV), XV.width = SV.width, XV.height = SV.height, gV = (SV.isRGB || SV.isLuminance || SV.mipmapCount > 1) && XV.generateMipMaps, IV._unpackFlipY(SV.isCompressed), pV.DDSTools.UploadDDSLevels(IV, XV, PV, SV, gV, 6, -1, tV), SV.isFourCC || 1 !== SV.mipmapCount ? jV = SV.mipmapCount - 1 : IV.generateMipMapsForCubemap(XV)
          } else {
            const fV = VV;
            SV = pV.DDSTools.GetDDSInfo(fV), XV.width = SV.width, XV.height = SV.height, PV && (SV.sphericalPolynomial = new tV.f), gV = (SV.isRGB || SV.isLuminance || SV.mipmapCount > 1) && XV.generateMipMaps, IV._unpackFlipY(SV.isCompressed), pV.DDSTools.UploadDDSLevels(IV, XV, fV, SV, gV, 6), SV.isFourCC || 1 !== SV.mipmapCount ? jV = SV.mipmapCount - 1 : IV.generateMipMapsForCubemap(XV, !1)
          }
        IV._setCubeMapTextureParams(XV, gV, jV), XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), fV && fV({
          isDDS: !0,
          width: XV.width,
          info: SV,
          data: VV,
          texture: XV
        })
      }
      loadData(VV, XV, PV) {
        const tV = pV.DDSTools.GetDDSInfo(VV),
          fV = (tV.isRGB || tV.isLuminance || tV.mipmapCount > 1) && XV.generateMipMaps && Math.max(tV.width, tV.height) >> tV.mipmapCount - 1 === 1;
        PV(tV.width, tV.height, fV, tV.isFourCC, (() => {
          pV.DDSTools.UploadDDSLevels(XV.QL(), XV, VV, tV, fV, 1)
        }))
      }
    }
  },
  55521: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(43320),
      IV = PV(39975),
      SV = PV(40089);
    class gV {
      constructor(VV, XV, PV, tV) {
        this.name = VV, this.worldAxisForNormal = XV, this.worldAxisForFileX = PV, this.worldAxisForFileY = tV
      }
    }
    class jV {
      static _NearestPow2Floor(VV) {
        return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(VV) {
        if (!VV.isCube) return null;
        VV.xJ()?.QL().flushFramebuffer();
        const XV = VV.getSize().width,
          PV = VV._sphericalPolynomialTargetSize,
          tV = PV > 0 ? this._NearestPow2Floor(PV) : 0,
          pV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
          fV = tV > 0 && tV < XV && pV,
          IV = fV ? Math.max(0, Math.round(Math.log2(XV / tV))) : 0,
          SV = fV ? Math.max(1, Math.floor(XV / Math.pow(2, IV))) : XV,
          gV = VV.readPixels(0, IV, void 0, !1),
          jV = VV.readPixels(1, IV, void 0, !1);
        let ZV, cV;
        VV.isRenderTarget ? (ZV = VV.readPixels(3, IV, void 0, !1), cV = VV.readPixels(2, IV, void 0, !1)) : (ZV = VV.readPixels(2, IV, void 0, !1), cV = VV.readPixels(3, IV, void 0, !1));
        const bV = VV.readPixels(4, IV, void 0, !1),
          kV = VV.readPixels(5, IV, void 0, !1),
          LV = VV.gammaSpace,
          TV = tV > 0 && tV < XV && !fV;
        return new Promise((VV => {
          Promise.all([jV, gV, ZV, cV, bV, kV]).then((PV => {
            let [pV, fV, IV, gV, jV, ZV] = PV, cV = SV;
            if (TV) {
              const VV = 4;
              pV = this._DownsampleFace(pV, XV, tV, VV), fV = this._DownsampleFace(fV, XV, tV, VV), IV = this._DownsampleFace(IV, XV, tV, VV), gV = this._DownsampleFace(gV, XV, tV, VV), jV = this._DownsampleFace(jV, XV, tV, VV), ZV = this._DownsampleFace(ZV, XV, tV, VV), cV = tV
            }
            const bV = {
              size: cV,
              right: fV,
              left: pV,
              up: IV,
              down: gV,
              front: jV,
              back: ZV,
              format: 5,
              type: pV instanceof Float32Array ? 1 : 0,
              gammaSpace: LV
            };
            VV(this.ConvertCubeMapToSphericalPolynomial(bV))
          }))
        }))
      }
      static _AreaElement(VV, XV) {
        return Math.atan2(VV * XV, Math.sqrt(VV * VV + XV * XV + 1))
      }
      static _DownsampleFace(VV, XV, PV, tV) {
        const pV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
          fV = PV * PV * tV,
          IV = new Float32Array(fV),
          SV = XV / PV,
          gV = 1 / (SV * SV);
        for (let ZV = 0; ZV < PV; ZV++) {
          const VV = Math.floor(ZV * SV),
            fV = Math.floor((ZV + 1) * SV);
          for (let jV = 0; jV < PV; jV++) {
            const cV = Math.floor(jV * SV),
              bV = Math.floor((jV + 1) * SV),
              kV = (ZV * PV + jV) * tV;
            for (let PV = 0; PV < tV; PV++) {
              let SV = 0;
              for (let IV = VV; IV < fV; IV++)
                for (let VV = cV; VV < bV; VV++) SV += pV[(IV * XV + VV) * tV + PV];
              IV[kV + PV] = SV * gV
            }
          }
        }
        if (VV instanceof Float32Array) return IV;
        const jV = new(0, VV.constructor)(fV);
        for (let ZV = 0; ZV < fV; ZV++) jV[ZV] = IV[ZV] + .5 | 0;
        return jV
      }
      static ConvertCubeMapToSphericalPolynomial(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = XV > 0 ? this._NearestPow2Floor(XV) : 0;
        if (PV > 0 && VV.size > PV) {
          const XV = 5 === VV.format ? 4 : 3,
            tV = ["right", "left", "up", "down", "front", "back"],
            pV = {};
          for (const fV of tV) pV[fV] = this._DownsampleFace(VV[fV], VV.size, PV, XV);
          VV = {
            ...VV,
            ...pV,
            size: PV
          }
        }
        const tV = new fV.c;
        let gV = 0;
        const jV = 2 / VV.size,
          ZV = jV,
          cV = .5 * jV,
          bV = cV - 1;
        for (let fV = 0; fV < 6; fV++) {
          const XV = this._FileFaces[fV],
            PV = VV[XV.name];
          let kV = bV;
          const LV = 5 === VV.format ? 4 : 3;
          for (let fV = 0; fV < VV.size; fV++) {
            let TV = bV;
            for (let ZV = 0; ZV < VV.size; ZV++) {
              const bV = XV.worldAxisForFileX.scale(TV).add(XV.worldAxisForFileY.scale(kV)).add(XV.worldAxisForNormal);
              bV.normalize();
              const wV = this._AreaElement(TV - cV, kV - cV) - this._AreaElement(TV - cV, kV + cV) - this._AreaElement(TV + cV, kV - cV) + this._AreaElement(TV + cV, kV + cV);
              let nV = PV[fV * VV.size * LV + ZV * LV + 0],
                eV = PV[fV * VV.size * LV + ZV * LV + 1],
                sV = PV[fV * VV.size * LV + ZV * LV + 2];
              isNaN(nV) && (nV = 0), isNaN(eV) && (eV = 0), isNaN(sV) && (sV = 0), 0 === VV.type && (nV /= 255, eV /= 255, sV /= 255), VV.gammaSpace && (nV = Math.pow((0, pV.Clamp)(nV), IV.l), eV = Math.pow((0, pV.Clamp)(eV), IV.l), sV = Math.pow((0, pV.Clamp)(sV), IV.l));
              const YV = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const VV = Math.max(nV, eV, sV);
                if (VV > YV) {
                  const XV = YV / VV;
                  nV *= XV, eV *= XV, sV *= XV
                }
              } else nV = (0, pV.Clamp)(nV, 0, YV), eV = (0, pV.Clamp)(eV, 0, YV), sV = (0, pV.Clamp)(sV, 0, YV);
              const UV = new SV.d(nV, eV, sV);
              tV.addLight(bV, UV, wV), gV += wV, TV += jV
            }
            kV += ZV
          }
        }
        const kV = 6 * (4 * Math.PI) / 6 / gV;
        return tV.scaleInPlace(kV), tV.convertIncidentRadianceToIrradiance(), tV.convertIrradianceToLambertianRadiance(), fV.f.FromHarmonics(tV)
      }
    }
    jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, -1)), new gV("front", new tV.o(0, 0, 1), new tV.o(1, 0, 0), new tV.o(0, -1, 0)), new gV("back", new tV.o(0, 0, -1), new tV.o(-1, 0, 0), new tV.o(0, -1, 0))], jV.MAX_HDRI_VALUE = 4096, jV.PRESERVE_CLAMPED_COLORS = !1
  },
  55517: (VV, XV, PV) => {
    PV.d(XV, {
      DDSTools: () => LV
    });
    var tV = PV(40003),
      pV = PV(41666),
      fV = PV(55521),
      IV = PV(43410);
    const SV = 131072,
      gV = 131072;

    function jV(VV) {
      return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
    }
    const ZV = jV("DXT1"),
      cV = jV("DXT3"),
      bV = jV("DXT5"),
      kV = jV("DX10");
    class LV {
      static GetDDSInfo(VV) {
        const XV = new Int32Array(VV.buffer, VV.byteOffset, 31),
          PV = new Int32Array(VV.buffer, VV.byteOffset, 35);
        let tV = 1;
        XV[2] & SV && (tV = Math.max(1, XV[7]));
        const pV = XV[21],
          fV = pV === kV ? PV[32] : 0;
        let IV = 0;
        switch (pV) {
          case 113:
            IV = 2;
            break;
          case 116:
            IV = 1;
            break;
          case kV:
            if (10 === fV) {
              IV = 2;
              break
            }
            if (2 === fV) {
              IV = 1;
              break
            }
        }
        return {
          width: XV[4],
          height: XV[3],
          mipmapCount: tV,
          isFourCC: 4 === (4 & XV[20]),
          isRGB: 64 === (64 & XV[20]),
          isLuminance: (XV[20] & gV) === gV,
          isCube: 512 === (512 & XV[28]),
          isCompressed: pV === ZV || pV === cV || pV === bV,
          dxgiFormat: fV,
          textureType: IV
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
        const SV = new Float32Array(tV),
          gV = new Uint16Array(pV, PV);
        let jV = 0;
        for (let ZV = 0; ZV < XV; ZV++)
          for (let XV = 0; XV < VV; XV++) {
            const PV = 4 * (XV + ZV * VV);
            SV[jV] = (0, IV.e)(gV[PV]), SV[jV + 1] = (0, IV.e)(gV[PV + 1]), SV[jV + 2] = (0, IV.e)(gV[PV + 2]), LV.StoreLODInAlphaChannel ? SV[jV + 3] = fV : SV[jV + 3] = (0, IV.e)(gV[PV + 3]), jV += 4
          }
        return SV
      }
      static _GetHalfFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
        if (LV.StoreLODInAlphaChannel) {
          const SV = new Uint16Array(tV),
            gV = new Uint16Array(pV, PV);
          let jV = 0;
          for (let PV = 0; PV < XV; PV++)
            for (let XV = 0; XV < VV; XV++) {
              const tV = 4 * (XV + PV * VV);
              SV[jV] = gV[tV], SV[jV + 1] = gV[tV + 1], SV[jV + 2] = gV[tV + 2], SV[jV + 3] = (0, IV.m)(fV), jV += 4
            }
          return SV
        }
        return new Uint16Array(pV, PV, tV)
      }
      static _GetFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
        if (LV.StoreLODInAlphaChannel) {
          const IV = new Float32Array(tV),
            SV = new Float32Array(pV, PV);
          let gV = 0;
          for (let PV = 0; PV < XV; PV++)
            for (let XV = 0; XV < VV; XV++) {
              const tV = 4 * (XV + PV * VV);
              IV[gV] = SV[tV], IV[gV + 1] = SV[tV + 1], IV[gV + 2] = SV[tV + 2], IV[gV + 3] = fV, gV += 4
            }
          return IV
        }
        return new Float32Array(pV, PV, tV)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
        const SV = new Uint16Array(tV),
          gV = new Float32Array(pV, PV);
        let jV = 0;
        for (let ZV = 0; ZV < XV; ZV++)
          for (let XV = 0; XV < VV; XV++) SV[jV] = (0, IV.m)(gV[jV]), SV[jV + 1] = (0, IV.m)(gV[jV + 1]), SV[jV + 2] = (0, IV.m)(gV[jV + 2]), LV.StoreLODInAlphaChannel ? SV[jV + 3] = (0, IV.m)(fV) : SV[jV + 3] = (0, IV.m)(gV[jV + 3]), jV += 4;
        return SV
      }
      static _GetFloatAsUIntRGBAArrayBuffer(VV, XV, PV, pV, fV, IV) {
        const SV = new Uint8Array(pV),
          gV = new Float32Array(fV, PV);
        let jV = 0;
        for (let ZV = 0; ZV < XV; ZV++)
          for (let XV = 0; XV < VV; XV++) {
            const PV = 4 * (XV + ZV * VV);
            SV[jV] = 255 * (0, tV.Clamp)(gV[PV]), SV[jV + 1] = 255 * (0, tV.Clamp)(gV[PV + 1]), SV[jV + 2] = 255 * (0, tV.Clamp)(gV[PV + 2]), LV.StoreLODInAlphaChannel ? SV[jV + 3] = IV : SV[jV + 3] = 255 * (0, tV.Clamp)(gV[PV + 3]), jV += 4
          }
        return SV
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(VV, XV, PV, pV, fV, SV) {
        const gV = new Uint8Array(pV),
          jV = new Uint16Array(fV, PV);
        let ZV = 0;
        for (let cV = 0; cV < XV; cV++)
          for (let XV = 0; XV < VV; XV++) {
            const PV = 4 * (XV + cV * VV);
            gV[ZV] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV])), gV[ZV + 1] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV + 1])), gV[ZV + 2] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV + 2])), LV.StoreLODInAlphaChannel ? gV[ZV + 3] = SV : gV[ZV + 3] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV + 3])), ZV += 4
          }
        return gV
      }
      static _GetRGBAArrayBuffer(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = new Uint8Array(tV),
          ZV = new Uint8Array(pV, PV);
        let cV = 0;
        for (let bV = 0; bV < XV; bV++)
          for (let XV = 0; XV < VV; XV++) {
            const PV = 4 * (XV + bV * VV);
            jV[cV] = ZV[PV + fV], jV[cV + 1] = ZV[PV + IV], jV[cV + 2] = ZV[PV + SV], jV[cV + 3] = ZV[PV + gV], cV += 4
          }
        return jV
      }
      static _ExtractLongWordOrder(VV) {
        return 0 === VV || 255 === VV || -16777216 === VV ? 0 : 1 + LV._ExtractLongWordOrder(VV >> 8)
      }
      static _GetRGBArrayBuffer(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = new Uint8Array(tV),
          jV = new Uint8Array(pV, PV);
        let ZV = 0;
        for (let cV = 0; cV < XV; cV++)
          for (let XV = 0; XV < VV; XV++) {
            const PV = 3 * (XV + cV * VV);
            gV[ZV] = jV[PV + fV], gV[ZV + 1] = jV[PV + IV], gV[ZV + 2] = jV[PV + SV], ZV += 3
          }
        return gV
      }
      static _GetLuminanceArrayBuffer(VV, XV, PV, tV, pV) {
        const fV = new Uint8Array(tV),
          IV = new Uint8Array(pV, PV);
        let SV = 0;
        for (let gV = 0; gV < XV; gV++)
          for (let XV = 0; XV < VV; XV++) {
            const PV = XV + gV * VV;
            fV[SV] = IV[PV], SV++
          }
        return fV
      }
      static UploadDDSLevels(VV, XV, PV, tV, IV, gV) {
        let jV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          TV = arguments.length > 7 ? arguments[7] : void 0,
          wV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          nV = null;
        tV.sphericalPolynomial && (nV = []);
        const eV = !!VV.getCaps().s3tc;
        XV.generateMipMaps = IV;
        const sV = new Int32Array(PV.buffer, PV.byteOffset, 31);
        let YV, UV, CV, lV, EV, OV, FV, KV = 0,
          rV = 0,
          WV = 1;
        if (542327876 !== sV[0]) return void pV.d.Error("Invalid magic number in DDS header");
        if (!tV.isFourCC && !tV.isRGB && !tV.isLuminance) return void pV.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (tV.isCompressed && !eV) return void pV.d.Error("Compressed textures are not supported on this platform.");
        let dV = sV[22];
        lV = sV[1] + 4;
        let aV = !1;
        if (tV.isFourCC) switch (YV = sV[21], YV) {
          case ZV:
            WV = 8, rV = 33777;
            break;
          case cV:
            WV = 16, rV = 33778;
            break;
          case bV:
            WV = 16, rV = 33779;
            break;
          case 113:
            aV = !0, dV = 64;
            break;
          case 116:
            aV = !0, dV = 128;
            break;
          case kV: {
            lV += 20;
            let VV = !1;
            switch (tV.dxgiFormat) {
              case 10:
                aV = !0, dV = 64, VV = !0;
                break;
              case 2:
                aV = !0, dV = 128, VV = !0;
                break;
              case 88:
                tV.isRGB = !0, tV.isFourCC = !1, dV = 32, VV = !0
            }
            if (VV) break
          }
          default:
            return void pV.d.Error(["Unsupported FourCC code:", (iV = YV, String.fromCharCode(255 & iV, iV >> 8 & 255, iV >> 16 & 255, iV >> 24 & 255))])
        }
        var iV;
        const zV = LV._ExtractLongWordOrder(sV[23]),
          uV = LV._ExtractLongWordOrder(sV[24]),
          vV = LV._ExtractLongWordOrder(sV[25]),
          DV = LV._ExtractLongWordOrder(sV[26]);
        aV && (rV = VV._getRGBABufferInternalSizedFormat(tV.textureType)), OV = 1, sV[2] & SV && !1 !== IV && (OV = Math.max(1, sV[7]));
        const BV = TV || 0,
          QV = VV.getCaps();
        for (let pV = BV; pV < gV; pV++) {
          for (UV = sV[4], CV = sV[3], FV = 0; FV < OV; ++FV) {
            if (-1 === jV || jV === FV) {
              const fV = -1 === jV ? FV : 0;
              if (!tV.isCompressed && tV.isFourCC) {
                XV.format = 5, KV = UV * CV * 4;
                let tV = null;
                if (VV._badOS || VV._badDesktopOS || !QV.textureHalfFloat && !QV.textureFloat) 128 === dV ? (tV = LV._GetFloatAsUIntRGBAArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, fV), nV && 0 == fV && nV.push(LV._GetFloatRGBAArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, fV))) : 64 === dV && (tV = LV._GetHalfFloatAsUIntRGBAArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, fV), nV && 0 == fV && nV.push(LV._GetHalfFloatAsFloatRGBAArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, fV))), XV.type = 0;
                else {
                  const VV = QV.textureFloat && (wV && QV.textureFloatLinearFiltering || !wV),
                    pV = QV.textureHalfFloat && (wV && QV.textureHalfFloatLinearFiltering || !wV),
                    IV = (128 === dV || 64 === dV && !pV) && VV ? 1 : (64 === dV || 128 === dV && !VV) && pV ? 2 : 0;
                  let SV, gV = null;
                  if (128 === dV) switch (IV) {
                    case 1:
                      SV = LV._GetFloatRGBAArrayBuffer, gV = null;
                      break;
                    case 2:
                      SV = LV._GetFloatAsHalfFloatRGBAArrayBuffer, gV = LV._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      SV = LV._GetFloatAsUIntRGBAArrayBuffer, gV = LV._GetFloatRGBAArrayBuffer
                  } else switch (IV) {
                    case 1:
                      SV = LV._GetHalfFloatAsFloatRGBAArrayBuffer, gV = null;
                      break;
                    case 2:
                      SV = LV._GetHalfFloatRGBAArrayBuffer, gV = LV._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      SV = LV._GetHalfFloatAsUIntRGBAArrayBuffer, gV = LV._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  XV.type = IV, tV = SV(UV, CV, PV.byteOffset + lV, KV, PV.buffer, fV), nV && 0 == fV && nV.push(gV ? gV(UV, CV, PV.byteOffset + lV, KV, PV.buffer, fV) : tV)
                }
                tV && VV._uploadDataToTextureDirectly(XV, tV, pV, fV)
              } else if (tV.isRGB) XV.type = 0, 24 === dV ? (XV.format = 4, KV = UV * CV * 3, EV = LV._GetRGBArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, zV, uV, vV), VV._uploadDataToTextureDirectly(XV, EV, pV, fV)) : (XV.format = 5, KV = UV * CV * 4, EV = LV._GetRGBAArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, zV, uV, vV, DV), VV._uploadDataToTextureDirectly(XV, EV, pV, fV));
              else if (tV.isLuminance) {
                const tV = VV._getUnpackAlignement(),
                  IV = UV;
                KV = Math.floor((UV + tV - 1) / tV) * tV * (CV - 1) + IV, EV = LV._GetLuminanceArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer), XV.format = 1, XV.type = 0, VV._uploadDataToTextureDirectly(XV, EV, pV, fV)
              } else KV = Math.max(4, UV) / 4 * Math.max(4, CV) / 4 * WV, EV = new Uint8Array(PV.buffer, PV.byteOffset + lV, KV), XV.type = 0, VV._uploadCompressedDataToTextureDirectly(XV, rV, UV, CV, EV, pV, fV)
            }
            lV += dV ? UV * CV * (dV / 8) : KV, UV *= .5, CV *= .5, UV = Math.max(1, UV), CV = Math.max(1, CV)
          }
          if (void 0 !== TV) break
        }
        nV && nV.length > 0 ? tV.sphericalPolynomial = fV.c.ConvertCubeMapToSphericalPolynomial({
          size: sV[4],
          right: nV[0],
          left: nV[1],
          up: nV[2],
          down: nV[3],
          front: nV[4],
          back: nV[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : tV.sphericalPolynomial = void 0
      }
    }
    LV.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);