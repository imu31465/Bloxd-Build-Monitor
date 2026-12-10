export const id = 673;
export const ids = [672, 673];
export const modules = {
  58022: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _DDSTextureLoader: () => VN
    });
    var tN = eN(44771),
      ON = eN(58008);
    class VN {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(NN, nN, eN, VN) {
        const uN = nN.zB();
        let KN, HN = !1,
          FN = 1e3;
        if (Array.isArray(NN))
          for (let tN = 0; tN < NN.length; tN++) {
            const eN = NN[tN];
            KN = ON.DDSTools.GetDDSInfo(eN), nN.width = KN.width, nN.height = KN.height, HN = (KN.isRGB || KN.isLuminance || KN.mipmapCount > 1) && nN.generateMipMaps, uN._unpackFlipY(KN.isCompressed), ON.DDSTools.UploadDDSLevels(uN, nN, eN, KN, HN, 6, -1, tN), KN.isFourCC || 1 !== KN.mipmapCount ? FN = KN.mipmapCount - 1 : uN.generateMipMapsForCubemap(nN)
          } else {
            const VN = NN;
            KN = ON.DDSTools.GetDDSInfo(VN), nN.width = KN.width, nN.height = KN.height, eN && (KN.sphericalPolynomial = new tN.i), HN = (KN.isRGB || KN.isLuminance || KN.mipmapCount > 1) && nN.generateMipMaps, uN._unpackFlipY(KN.isCompressed), ON.DDSTools.UploadDDSLevels(uN, nN, VN, KN, HN, 6), KN.isFourCC || 1 !== KN.mipmapCount ? FN = KN.mipmapCount - 1 : uN.generateMipMapsForCubemap(nN, !1)
          }
        uN._setCubeMapTextureParams(nN, HN, FN), nN.isReady = !0, nN.onLoadedObservable.notifyObservers(nN), nN.onLoadedObservable.clear(), VN && VN({
          isDDS: !0,
          width: nN.width,
          info: KN,
          data: NN,
          texture: nN
        })
      }
      loadData(NN, nN, eN) {
        const tN = ON.DDSTools.GetDDSInfo(NN),
          VN = (tN.isRGB || tN.isLuminance || tN.mipmapCount > 1) && nN.generateMipMaps && Math.max(tN.width, tN.height) >> tN.mipmapCount - 1 === 1;
        eN(tN.width, tN.height, VN, tN.isFourCC, (() => {
          ON.DDSTools.UploadDDSLevels(nN.zB(), nN, NN, tN, VN, 1)
        }))
      }
    }
  },
  58012: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(44771),
      uN = eN(41263),
      KN = eN(41365);
    class HN {
      constructor(NN, nN, eN, tN) {
        this.name = NN, this.worldAxisForNormal = nN, this.worldAxisForFileX = eN, this.worldAxisForFileY = tN
      }
    }
    class FN {
      static _NearestPow2Floor(NN) {
        return NN <= 1 ? 1 : 1 << Math.floor(Math.log2(NN))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(NN) {
        if (!NN.isCube) return null;
        NN.UW()?.zB().flushFramebuffer();
        const nN = NN.getSize().width,
          eN = NN._sphericalPolynomialTargetSize,
          tN = eN > 0 ? this._NearestPow2Floor(eN) : 0,
          ON = !NN.noMipmap && !0 === NN._texture?.generateMipMaps,
          VN = tN > 0 && tN < nN && ON,
          uN = VN ? Math.max(0, Math.round(Math.log2(nN / tN))) : 0,
          KN = VN ? Math.max(1, Math.floor(nN / Math.pow(2, uN))) : nN,
          HN = NN.readPixels(0, uN, void 0, !1),
          FN = NN.readPixels(1, uN, void 0, !1);
        let fN, rN;
        NN.isRenderTarget ? (fN = NN.readPixels(3, uN, void 0, !1), rN = NN.readPixels(2, uN, void 0, !1)) : (fN = NN.readPixels(2, uN, void 0, !1), rN = NN.readPixels(3, uN, void 0, !1));
        const dN = NN.readPixels(4, uN, void 0, !1),
          LN = NN.readPixels(5, uN, void 0, !1),
          BN = NN.gammaSpace,
          jN = tN > 0 && tN < nN && !VN;
        return new Promise((NN => {
          Promise.all([FN, HN, fN, rN, dN, LN]).then((eN => {
            let [ON, VN, uN, HN, FN, fN] = eN, rN = KN;
            if (jN) {
              const NN = 4;
              ON = this._DownsampleFace(ON, nN, tN, NN), VN = this._DownsampleFace(VN, nN, tN, NN), uN = this._DownsampleFace(uN, nN, tN, NN), HN = this._DownsampleFace(HN, nN, tN, NN), FN = this._DownsampleFace(FN, nN, tN, NN), fN = this._DownsampleFace(fN, nN, tN, NN), rN = tN
            }
            const dN = {
              size: rN,
              right: VN,
              left: ON,
              up: uN,
              down: HN,
              front: FN,
              back: fN,
              format: 5,
              type: ON instanceof Float32Array ? 1 : 0,
              gammaSpace: BN
            };
            NN(this.ConvertCubeMapToSphericalPolynomial(dN))
          }))
        }))
      }
      static _AreaElement(NN, nN) {
        return Math.atan2(NN * nN, Math.sqrt(NN * NN + nN * nN + 1))
      }
      static _DownsampleFace(NN, nN, eN, tN) {
        const ON = NN instanceof Float32Array ? NN : Float32Array.from(NN),
          VN = eN * eN * tN,
          uN = new Float32Array(VN),
          KN = nN / eN,
          HN = 1 / (KN * KN);
        for (let fN = 0; fN < eN; fN++) {
          const NN = Math.floor(fN * KN),
            VN = Math.floor((fN + 1) * KN);
          for (let FN = 0; FN < eN; FN++) {
            const rN = Math.floor(FN * KN),
              dN = Math.floor((FN + 1) * KN),
              LN = (fN * eN + FN) * tN;
            for (let eN = 0; eN < tN; eN++) {
              let KN = 0;
              for (let uN = NN; uN < VN; uN++)
                for (let NN = rN; NN < dN; NN++) KN += ON[(uN * nN + NN) * tN + eN];
              uN[LN + eN] = KN * HN
            }
          }
        }
        if (NN instanceof Float32Array) return uN;
        const FN = new(0, NN.constructor)(VN);
        for (let fN = 0; fN < VN; fN++) FN[fN] = uN[fN] + .5 | 0;
        return FN
      }
      static ConvertCubeMapToSphericalPolynomial(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = nN > 0 ? this._NearestPow2Floor(nN) : 0;
        if (eN > 0 && NN.size > eN) {
          const nN = 5 === NN.format ? 4 : 3,
            tN = ["right", "left", "up", "down", "front", "back"],
            ON = {};
          for (const VN of tN) ON[VN] = this._DownsampleFace(NN[VN], NN.size, eN, nN);
          NN = {
            ...NN,
            ...ON,
            size: eN
          }
        }
        const tN = new VN.e;
        let HN = 0;
        const FN = 2 / NN.size,
          fN = FN,
          rN = .5 * FN,
          dN = rN - 1;
        for (let VN = 0; VN < 6; VN++) {
          const nN = this._FileFaces[VN],
            eN = NN[nN.name];
          let LN = dN;
          const BN = 5 === NN.format ? 4 : 3;
          for (let VN = 0; VN < NN.size; VN++) {
            let jN = dN;
            for (let fN = 0; fN < NN.size; fN++) {
              const dN = nN.worldAxisForFileX.scale(jN).add(nN.worldAxisForFileY.scale(LN)).add(nN.worldAxisForNormal);
              dN.normalize();
              const TN = this._AreaElement(jN - rN, LN - rN) - this._AreaElement(jN - rN, LN + rN) - this._AreaElement(jN + rN, LN - rN) + this._AreaElement(jN + rN, LN + rN);
              let hN = eN[VN * NN.size * BN + fN * BN + 0],
                RN = eN[VN * NN.size * BN + fN * BN + 1],
                XN = eN[VN * NN.size * BN + fN * BN + 2];
              isNaN(hN) && (hN = 0), isNaN(RN) && (RN = 0), isNaN(XN) && (XN = 0), 0 === NN.type && (hN /= 255, RN /= 255, XN /= 255), NN.gammaSpace && (hN = Math.pow((0, ON.Clamp)(hN), uN.k), RN = Math.pow((0, ON.Clamp)(RN), uN.k), XN = Math.pow((0, ON.Clamp)(XN), uN.k));
              const YN = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const NN = Math.max(hN, RN, XN);
                if (NN > YN) {
                  const nN = YN / NN;
                  hN *= nN, RN *= nN, XN *= nN
                }
              } else hN = (0, ON.Clamp)(hN, 0, YN), RN = (0, ON.Clamp)(RN, 0, YN), XN = (0, ON.Clamp)(XN, 0, YN);
              const gN = new KN.d(hN, RN, XN);
              tN.addLight(dN, gN, TN), HN += TN, jN += FN
            }
            LN += fN
          }
        }
        const LN = 6 * (4 * Math.PI) / 6 / HN;
        return tN.scaleInPlace(LN), tN.convertIncidentRadianceToIrradiance(), tN.convertIrradianceToLambertianRadiance(), VN.i.FromHarmonics(tN)
      }
    }
    FN._FileFaces = [new HN("right", new tN.q(1, 0, 0), new tN.q(0, 0, -1), new tN.q(0, -1, 0)), new HN("left", new tN.q(-1, 0, 0), new tN.q(0, 0, 1), new tN.q(0, -1, 0)), new HN("up", new tN.q(0, 1, 0), new tN.q(1, 0, 0), new tN.q(0, 0, 1)), new HN("down", new tN.q(0, -1, 0), new tN.q(1, 0, 0), new tN.q(0, 0, -1)), new HN("front", new tN.q(0, 0, 1), new tN.q(1, 0, 0), new tN.q(0, -1, 0)), new HN("back", new tN.q(0, 0, -1), new tN.q(-1, 0, 0), new tN.q(0, -1, 0))], FN.MAX_HDRI_VALUE = 4096, FN.PRESERVE_CLAMPED_COLORS = !1
  },
  58008: (NN, nN, eN) => {
    eN.d(nN, {
      DDSTools: () => BN
    });
    var tN = eN(41289),
      ON = eN(42991),
      VN = eN(58012),
      uN = eN(44839);
    const KN = 131072,
      HN = 131072;

    function FN(NN) {
      return NN.charCodeAt(0) + (NN.charCodeAt(1) << 8) + (NN.charCodeAt(2) << 16) + (NN.charCodeAt(3) << 24)
    }
    const fN = FN("DXT1"),
      rN = FN("DXT3"),
      dN = FN("DXT5"),
      LN = FN("DX10");
    class BN {
      static GetDDSInfo(NN) {
        const nN = new Int32Array(NN.buffer, NN.byteOffset, 31),
          eN = new Int32Array(NN.buffer, NN.byteOffset, 35);
        let tN = 1;
        nN[2] & KN && (tN = Math.max(1, nN[7]));
        const ON = nN[21],
          VN = ON === LN ? eN[32] : 0;
        let uN = 0;
        switch (ON) {
          case 113:
            uN = 2;
            break;
          case 116:
            uN = 1;
            break;
          case LN:
            if (10 === VN) {
              uN = 2;
              break
            }
            if (2 === VN) {
              uN = 1;
              break
            }
        }
        return {
          width: nN[4],
          height: nN[3],
          mipmapCount: tN,
          isFourCC: 4 === (4 & nN[20]),
          isRGB: 64 === (64 & nN[20]),
          isLuminance: (nN[20] & HN) === HN,
          isCube: 512 === (512 & nN[28]),
          isCompressed: ON === fN || ON === rN || ON === dN,
          dxgiFormat: VN,
          textureType: uN
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(NN, nN, eN, tN, ON, VN) {
        const KN = new Float32Array(tN),
          HN = new Uint16Array(ON, eN);
        let FN = 0;
        for (let fN = 0; fN < nN; fN++)
          for (let nN = 0; nN < NN; nN++) {
            const eN = 4 * (nN + fN * NN);
            KN[FN] = (0, uN.c)(HN[eN]), KN[FN + 1] = (0, uN.c)(HN[eN + 1]), KN[FN + 2] = (0, uN.c)(HN[eN + 2]), BN.StoreLODInAlphaChannel ? KN[FN + 3] = VN : KN[FN + 3] = (0, uN.c)(HN[eN + 3]), FN += 4
          }
        return KN
      }
      static _GetHalfFloatRGBAArrayBuffer(NN, nN, eN, tN, ON, VN) {
        if (BN.StoreLODInAlphaChannel) {
          const KN = new Uint16Array(tN),
            HN = new Uint16Array(ON, eN);
          let FN = 0;
          for (let eN = 0; eN < nN; eN++)
            for (let nN = 0; nN < NN; nN++) {
              const tN = 4 * (nN + eN * NN);
              KN[FN] = HN[tN], KN[FN + 1] = HN[tN + 1], KN[FN + 2] = HN[tN + 2], KN[FN + 3] = (0, uN.g)(VN), FN += 4
            }
          return KN
        }
        return new Uint16Array(ON, eN, tN)
      }
      static _GetFloatRGBAArrayBuffer(NN, nN, eN, tN, ON, VN) {
        if (BN.StoreLODInAlphaChannel) {
          const uN = new Float32Array(tN),
            KN = new Float32Array(ON, eN);
          let HN = 0;
          for (let eN = 0; eN < nN; eN++)
            for (let nN = 0; nN < NN; nN++) {
              const tN = 4 * (nN + eN * NN);
              uN[HN] = KN[tN], uN[HN + 1] = KN[tN + 1], uN[HN + 2] = KN[tN + 2], uN[HN + 3] = VN, HN += 4
            }
          return uN
        }
        return new Float32Array(ON, eN, tN)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(NN, nN, eN, tN, ON, VN) {
        const KN = new Uint16Array(tN),
          HN = new Float32Array(ON, eN);
        let FN = 0;
        for (let fN = 0; fN < nN; fN++)
          for (let nN = 0; nN < NN; nN++) KN[FN] = (0, uN.g)(HN[FN]), KN[FN + 1] = (0, uN.g)(HN[FN + 1]), KN[FN + 2] = (0, uN.g)(HN[FN + 2]), BN.StoreLODInAlphaChannel ? KN[FN + 3] = (0, uN.g)(VN) : KN[FN + 3] = (0, uN.g)(HN[FN + 3]), FN += 4;
        return KN
      }
      static _GetFloatAsUIntRGBAArrayBuffer(NN, nN, eN, ON, VN, uN) {
        const KN = new Uint8Array(ON),
          HN = new Float32Array(VN, eN);
        let FN = 0;
        for (let fN = 0; fN < nN; fN++)
          for (let nN = 0; nN < NN; nN++) {
            const eN = 4 * (nN + fN * NN);
            KN[FN] = 255 * (0, tN.Clamp)(HN[eN]), KN[FN + 1] = 255 * (0, tN.Clamp)(HN[eN + 1]), KN[FN + 2] = 255 * (0, tN.Clamp)(HN[eN + 2]), BN.StoreLODInAlphaChannel ? KN[FN + 3] = uN : KN[FN + 3] = 255 * (0, tN.Clamp)(HN[eN + 3]), FN += 4
          }
        return KN
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(NN, nN, eN, ON, VN, KN) {
        const HN = new Uint8Array(ON),
          FN = new Uint16Array(VN, eN);
        let fN = 0;
        for (let rN = 0; rN < nN; rN++)
          for (let nN = 0; nN < NN; nN++) {
            const eN = 4 * (nN + rN * NN);
            HN[fN] = 255 * (0, tN.Clamp)((0, uN.c)(FN[eN])), HN[fN + 1] = 255 * (0, tN.Clamp)((0, uN.c)(FN[eN + 1])), HN[fN + 2] = 255 * (0, tN.Clamp)((0, uN.c)(FN[eN + 2])), BN.StoreLODInAlphaChannel ? HN[fN + 3] = KN : HN[fN + 3] = 255 * (0, tN.Clamp)((0, uN.c)(FN[eN + 3])), fN += 4
          }
        return HN
      }
      static _GetRGBAArrayBuffer(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = new Uint8Array(tN),
          fN = new Uint8Array(ON, eN);
        let rN = 0;
        for (let dN = 0; dN < nN; dN++)
          for (let nN = 0; nN < NN; nN++) {
            const eN = 4 * (nN + dN * NN);
            FN[rN] = fN[eN + VN], FN[rN + 1] = fN[eN + uN], FN[rN + 2] = fN[eN + KN], FN[rN + 3] = fN[eN + HN], rN += 4
          }
        return FN
      }
      static _ExtractLongWordOrder(NN) {
        return 0 === NN || 255 === NN || -16777216 === NN ? 0 : 1 + BN._ExtractLongWordOrder(NN >> 8)
      }
      static _GetRGBArrayBuffer(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = new Uint8Array(tN),
          FN = new Uint8Array(ON, eN);
        let fN = 0;
        for (let rN = 0; rN < nN; rN++)
          for (let nN = 0; nN < NN; nN++) {
            const eN = 3 * (nN + rN * NN);
            HN[fN] = FN[eN + VN], HN[fN + 1] = FN[eN + uN], HN[fN + 2] = FN[eN + KN], fN += 3
          }
        return HN
      }
      static _GetLuminanceArrayBuffer(NN, nN, eN, tN, ON) {
        const VN = new Uint8Array(tN),
          uN = new Uint8Array(ON, eN);
        let KN = 0;
        for (let HN = 0; HN < nN; HN++)
          for (let nN = 0; nN < NN; nN++) {
            const eN = nN + HN * NN;
            VN[KN] = uN[eN], KN++
          }
        return VN
      }
      static UploadDDSLevels(NN, nN, eN, tN, uN, HN) {
        let FN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          jN = arguments.length > 7 ? arguments[7] : void 0,
          TN = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          hN = null;
        tN.sphericalPolynomial && (hN = []);
        const RN = !!NN.getCaps().s3tc;
        nN.generateMipMaps = uN;
        const XN = new Int32Array(eN.buffer, eN.byteOffset, 31);
        let YN, gN, JN, iN, wN, ZN, bN, GN = 0,
          sN = 0,
          cN = 1;
        if (542327876 !== XN[0]) return void ON.c.Error("Invalid magic number in DDS header");
        if (!tN.isFourCC && !tN.isRGB && !tN.isLuminance) return void ON.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (tN.isCompressed && !RN) return void ON.c.Error("Compressed textures are not supported on this platform.");
        let oN = XN[22];
        iN = XN[1] + 4;
        let yN = !1;
        if (tN.isFourCC) switch (YN = XN[21], YN) {
          case fN:
            cN = 8, sN = 33777;
            break;
          case rN:
            cN = 16, sN = 33778;
            break;
          case dN:
            cN = 16, sN = 33779;
            break;
          case 113:
            yN = !0, oN = 64;
            break;
          case 116:
            yN = !0, oN = 128;
            break;
          case LN: {
            iN += 20;
            let NN = !1;
            switch (tN.dxgiFormat) {
              case 10:
                yN = !0, oN = 64, NN = !0;
                break;
              case 2:
                yN = !0, oN = 128, NN = !0;
                break;
              case 88:
                tN.isRGB = !0, tN.isFourCC = !1, oN = 32, NN = !0
            }
            if (NN) break
          }
          default:
            return void ON.c.Error(["Unsupported FourCC code:", (CN = YN, String.fromCharCode(255 & CN, CN >> 8 & 255, CN >> 16 & 255, CN >> 24 & 255))])
        }
        var CN;
        const MN = BN._ExtractLongWordOrder(XN[23]),
          DN = BN._ExtractLongWordOrder(XN[24]),
          pN = BN._ExtractLongWordOrder(XN[25]),
          vN = BN._ExtractLongWordOrder(XN[26]);
        yN && (sN = NN._getRGBABufferInternalSizedFormat(tN.textureType)), ZN = 1, XN[2] & KN && !1 !== uN && (ZN = Math.max(1, XN[7]));
        const IN = jN || 0,
          SN = NN.getCaps();
        for (let ON = IN; ON < HN; ON++) {
          for (gN = XN[4], JN = XN[3], bN = 0; bN < ZN; ++bN) {
            if (-1 === FN || FN === bN) {
              const VN = -1 === FN ? bN : 0;
              if (!tN.isCompressed && tN.isFourCC) {
                nN.format = 5, GN = gN * JN * 4;
                let tN = null;
                if (NN._badOS || NN._badDesktopOS || !SN.textureHalfFloat && !SN.textureFloat) 128 === oN ? (tN = BN._GetFloatAsUIntRGBAArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer, VN), hN && 0 == VN && hN.push(BN._GetFloatRGBAArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer, VN))) : 64 === oN && (tN = BN._GetHalfFloatAsUIntRGBAArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer, VN), hN && 0 == VN && hN.push(BN._GetHalfFloatAsFloatRGBAArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer, VN))), nN.type = 0;
                else {
                  const NN = SN.textureFloat && (TN && SN.textureFloatLinearFiltering || !TN),
                    ON = SN.textureHalfFloat && (TN && SN.textureHalfFloatLinearFiltering || !TN),
                    uN = (128 === oN || 64 === oN && !ON) && NN ? 1 : (64 === oN || 128 === oN && !NN) && ON ? 2 : 0;
                  let KN, HN = null;
                  if (128 === oN) switch (uN) {
                    case 1:
                      KN = BN._GetFloatRGBAArrayBuffer, HN = null;
                      break;
                    case 2:
                      KN = BN._GetFloatAsHalfFloatRGBAArrayBuffer, HN = BN._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KN = BN._GetFloatAsUIntRGBAArrayBuffer, HN = BN._GetFloatRGBAArrayBuffer
                  } else switch (uN) {
                    case 1:
                      KN = BN._GetHalfFloatAsFloatRGBAArrayBuffer, HN = null;
                      break;
                    case 2:
                      KN = BN._GetHalfFloatRGBAArrayBuffer, HN = BN._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      KN = BN._GetHalfFloatAsUIntRGBAArrayBuffer, HN = BN._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  nN.type = uN, tN = KN(gN, JN, eN.byteOffset + iN, GN, eN.buffer, VN), hN && 0 == VN && hN.push(HN ? HN(gN, JN, eN.byteOffset + iN, GN, eN.buffer, VN) : tN)
                }
                tN && NN._uploadDataToTextureDirectly(nN, tN, ON, VN)
              } else if (tN.isRGB) nN.type = 0, 24 === oN ? (nN.format = 4, GN = gN * JN * 3, wN = BN._GetRGBArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer, MN, DN, pN), NN._uploadDataToTextureDirectly(nN, wN, ON, VN)) : (nN.format = 5, GN = gN * JN * 4, wN = BN._GetRGBAArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer, MN, DN, pN, vN), NN._uploadDataToTextureDirectly(nN, wN, ON, VN));
              else if (tN.isLuminance) {
                const tN = NN._getUnpackAlignement(),
                  uN = gN;
                GN = Math.floor((gN + tN - 1) / tN) * tN * (JN - 1) + uN, wN = BN._GetLuminanceArrayBuffer(gN, JN, eN.byteOffset + iN, GN, eN.buffer), nN.format = 1, nN.type = 0, NN._uploadDataToTextureDirectly(nN, wN, ON, VN)
              } else GN = Math.max(4, gN) / 4 * Math.max(4, JN) / 4 * cN, wN = new Uint8Array(eN.buffer, eN.byteOffset + iN, GN), nN.type = 0, NN._uploadCompressedDataToTextureDirectly(nN, sN, gN, JN, wN, ON, VN)
            }
            iN += oN ? gN * JN * (oN / 8) : GN, gN *= .5, JN *= .5, gN = Math.max(1, gN), JN = Math.max(1, JN)
          }
          if (void 0 !== jN) break
        }
        hN && hN.length > 0 ? tN.sphericalPolynomial = VN.c.ConvertCubeMapToSphericalPolynomial({
          size: XN[4],
          right: hN[0],
          left: hN[1],
          up: hN[2],
          down: hN[3],
          front: hN[4],
          back: hN[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : tN.sphericalPolynomial = void 0
      }
    }
    BN.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);