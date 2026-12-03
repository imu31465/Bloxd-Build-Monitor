export const id = 663;
export const ids = [663];
export const modules = {
  56847: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _BasisTextureLoader: () => qU
    });
    var tU, aU = FU(43859),
      gU = FU(42047),
      pU = FU(44262),
      nU = FU(43616);

    function NU() {
      const UU = 0,
        uU = 1,
        FU = 2,
        tU = 3,
        aU = 6,
        gU = 8,
        pU = 9,
        nU = 10,
        NU = 14;
      let dU = null;

      function AU(UU, uU, FU, tU, aU) {
        const gU = UU.getImageTranscodedSizeInBytes(uU, FU, tU);
        let pU = new Uint8Array(gU);
        if (!UU.transcodeImage(pU, uU, FU, tU, 1, 0)) return null;
        if (aU) {
          pU = function(UU, uU, FU, tU) {
            const aU = new Uint16Array(4),
              gU = new Uint16Array(FU * tU),
              pU = FU / 4,
              nU = tU / 4;
            for (let NU = 0; NU < nU; NU++)
              for (let tU = 0; tU < pU; tU++) {
                const nU = uU + 8 * (NU * pU + tU);
                aU[0] = UU[nU] | UU[nU + 1] << 8, aU[1] = UU[nU + 2] | UU[nU + 3] << 8, aU[2] = (2 * (31 & aU[0]) + 1 * (31 & aU[1])) / 3 | (2 * (2016 & aU[0]) + 1 * (2016 & aU[1])) / 3 & 2016 | (2 * (63488 & aU[0]) + 1 * (63488 & aU[1])) / 3 & 63488, aU[3] = (2 * (31 & aU[1]) + 1 * (31 & aU[0])) / 3 | (2 * (2016 & aU[1]) + 1 * (2016 & aU[0])) / 3 & 2016 | (2 * (63488 & aU[1]) + 1 * (63488 & aU[0])) / 3 & 63488;
                for (let uU = 0; uU < 4; uU++) {
                  const pU = UU[nU + 4 + uU];
                  let dU = (4 * NU + uU) * FU + 4 * tU;
                  gU[dU++] = aU[3 & pU], gU[dU++] = aU[pU >> 2 & 3], gU[dU++] = aU[pU >> 4 & 3], gU[dU] = aU[pU >> 6 & 3]
                }
              }
            return gU
          }(pU, 0, UU.getImageWidth(uU, FU) + 3 & -4, UU.getImageHeight(uU, FU) + 3 & -4)
        }
        return pU
      }
      onmessage = oU => {
        if ("init" === oU.data.action) {
          if (oU.data.url) try {
            importScripts(oU.data.url)
          } catch (WU) {
            postMessage({
              action: "error",
              error: WU
            })
          }
          dU || (dU = BASIS({
            wasmBinary: oU.data.wasmBinary
          })), null !== dU && dU.then((UU => {
            BASIS = UU, UU.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === oU.data.action) {
          const dU = oU.data.config,
            WU = oU.data.imageData,
            KU = new BASIS.BasisFile(WU),
            xU = function(UU) {
              const uU = UU.getHasAlpha(),
                FU = UU.getNumImages(),
                tU = [];
              for (let aU = 0; aU < FU; aU++) {
                const uU = {
                    levels: []
                  },
                  FU = UU.getNumLevels(aU);
                for (let tU = 0; tU < FU; tU++) {
                  const FU = {
                    width: UU.getImageWidth(aU, tU),
                    height: UU.getImageHeight(aU, tU)
                  };
                  uU.levels.push(FU)
                }
                tU.push(uU)
              }
              return {
                hasAlpha: uU,
                images: tU
              }
            }(KU);
          let LU = oU.data.ignoreSupportedFormats ? null : function(dU, AU) {
              let oU = null;
              dU.supportedCompressionFormats && (oU = dU.supportedCompressionFormats.astc ? nU : dU.supportedCompressionFormats.bc7 ? aU : dU.supportedCompressionFormats.s3tc ? AU.hasAlpha ? tU : FU : dU.supportedCompressionFormats.pvrtc ? AU.hasAlpha ? pU : gU : dU.supportedCompressionFormats.etc2 ? uU : dU.supportedCompressionFormats.etc1 ? UU : NU);
              return oU
            }(oU.data.config, xU),
            eU = !1;
          null === LU && (eU = !0, LU = xU.hasAlpha ? tU : FU);
          let bU = !0;
          KU.startTranscoding() || (bU = !1);
          const qU = [];
          for (let UU = 0; UU < xU.images.length && bU; UU++) {
            const uU = xU.images[UU];
            if (void 0 === dU.loadSingleImage || dU.loadSingleImage === UU) {
              let FU = uU.levels.length;
              !1 === dU.loadMipmapLevels && (FU = 1);
              for (let tU = 0; tU < FU; tU++) {
                const FU = uU.levels[tU],
                  aU = AU(KU, UU, tU, LU, eU);
                if (!aU) {
                  bU = !1;
                  break
                }
                FU.transcodedPixels = aU, qU.push(FU.transcodedPixels.buffer)
              }
            }
          }
          KU.close(), KU.delete(), eU && (LU = -1), bU ? postMessage({
            action: "transcode",
            success: bU,
            id: oU.data.id,
            fileInfo: xU,
            format: LU
          }, qU) : postMessage({
            action: "transcode",
            success: bU,
            id: oU.data.id
          })
        }
      }
    }! function(UU) {
      UU[UU.cTFETC1 = 0] = "cTFETC1", UU[UU.cTFETC2 = 1] = "cTFETC2", UU[UU.cTFBC1 = 2] = "cTFBC1", UU[UU.cTFBC3 = 3] = "cTFBC3", UU[UU.cTFBC4 = 4] = "cTFBC4", UU[UU.cTFBC5 = 5] = "cTFBC5", UU[UU.cTFBC7 = 6] = "cTFBC7", UU[UU.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", UU[UU.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", UU[UU.cTFASTC_4x4 = 10] = "cTFASTC_4x4", UU[UU.cTFATC_RGB = 11] = "cTFATC_RGB", UU[UU.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", UU[UU.cTFRGBA32 = 13] = "cTFRGBA32", UU[UU.cTFRGB565 = 14] = "cTFRGB565", UU[UU.cTFBGR565 = 15] = "cTFBGR565", UU[UU.cTFRGBA4444 = 16] = "cTFRGBA4444", UU[UU.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", UU[UU.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", UU[UU.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", UU[UU.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", UU[UU.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(tU || (tU = {}));
    const dU = {
      JSModuleURL: `${aU.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${aU.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let AU = null,
      oU = null,
      WU = 0;
    const KU = async () => (AU || (AU = new Promise(((UU, uU) => {
      oU ? UU(oU) : aU.i.LoadFileAsync(aU.i.GetBabylonScriptURL(dU.WasmModuleURL)).then((FU => {
        if ("function" !== typeof URL) return uU("Basis transcoder requires an environment with a URL constructor");
        const tU = URL.createObjectURL(new Blob([`(${NU})()`], {
          type: "application/javascript"
        }));
        oU = new Worker(tU), async function(UU, uU, FU) {
          return await new Promise(((tU, gU) => {
            const pU = uU => {
              "init" === uU.data.action ? (UU.removeEventListener("message", pU), tU(UU)) : "error" === uU.data.action && gU(uU.data.error || "error initializing worker")
            };
            UU.addEventListener("message", pU), UU.postMessage({
              action: "init",
              url: FU ? aU.i.GetBabylonScriptURL(FU) : void 0,
              wasmBinary: uU
            }, [uU])
          }))
        }(oU, FU, dU.JSModuleURL).then(UU, uU)
      })).catch(uU)
    }))), await AU), xU = async (UU, uU) => {
      const FU = UU instanceof ArrayBuffer ? new Uint8Array(UU) : UU;
      return await new Promise(((UU, tU) => {
        KU().then((() => {
          const aU = WU++,
            gU = uU => {
              "transcode" === uU.data.action && uU.data.id === aU && (oU.removeEventListener("message", gU), uU.data.success ? UU(uU.data) : tU("Transcode is not supported on this device"))
            };
          oU.addEventListener("message", gU);
          const pU = new Uint8Array(FU.byteLength);
          pU.set(new Uint8Array(FU.buffer, FU.byteOffset, FU.byteLength)), oU.postMessage({
            action: "transcode",
            id: aU,
            imageData: pU,
            config: uU,
            ignoreSupportedFormats: false
          }, [pU.buffer])
        }), (UU => {
          tU(UU)
        }))
      }))
    }, LU = (UU, uU) => {
      let FU = uU._gl?.TEXTURE_2D;
      UU.isCube && (FU = uU._gl?.TEXTURE_CUBE_MAP), uU._bindTextureDirectly(FU, UU, !0)
    }, eU = (UU, uU) => {
      const FU = UU.uL();
      for (let aU = 0; aU < uU.fileInfo.images.length; aU++) {
        const NU = uU.fileInfo.images[aU].levels[0];
        if (UU._invertVScale = UU.invertY, -1 === uU.format || uU.format === tU.cTFRGB565)
          if (UU.type = 10, UU.format = 4, !FU._features.basisNeedsPOT || Math.log2(NU.width) % 1 === 0 && Math.log2(NU.height) % 1 === 0) UU._invertVScale = !UU.invertY, UU.width = NU.width + 3 & -4, UU.height = NU.height + 3 & -4, UU.samplingMode = 2, LU(UU, FU), FU._uploadDataToTextureDirectly(UU, new Uint16Array(NU.transcodedPixels.buffer), aU, 0, 4, !0);
          else {
            const uU = new nU.b(FU, 2);
            UU._invertVScale = UU.invertY, uU.type = 10, uU.format = 4, uU.width = NU.width + 3 & -4, uU.height = NU.height + 3 & -4, LU(uU, FU), FU._uploadDataToTextureDirectly(uU, new Uint16Array(NU.transcodedPixels.buffer), aU, 0, 4, !0), FU._rescaleTexture(uU, UU, FU.scenes[0], FU._getInternalFormat(4), (() => {
              FU._releaseTexture(uU), LU(UU, FU)
            }))
          }
        else {
          UU.width = NU.width, UU.height = NU.height, UU.generateMipMaps = uU.fileInfo.images[aU].levels.length > 1;
          const tU = bU.GetInternalFormatFromBasisFormat(uU.format, FU);
          UU.format = tU, LU(UU, FU);
          const nU = uU.fileInfo.images[aU].levels;
          for (let uU = 0; uU < nU.length; uU++) {
            const gU = nU[uU];
            FU._uploadCompressedDataToTextureDirectly(UU, tU, gU.width, gU.height, gU.transcodedPixels, aU, uU)
          }!FU._features.basisNeedsPOT || Math.log2(UU.width) % 1 === 0 && Math.log2(UU.height) % 1 === 0 || (gU.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), UU._cachedWrapU = pU.h.CLAMP_ADDRESSMODE, UU._cachedWrapV = pU.h.CLAMP_ADDRESSMODE)
        }
      }
    }, bU = {
      JSModuleURL: dU.JSModuleURL,
      WasmModuleURL: dU.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (UU, uU) => {
        let FU;
        switch (UU) {
          case tU.cTFETC1:
            FU = 36196;
            break;
          case tU.cTFBC1:
            FU = 33776;
            break;
          case tU.cTFBC4:
            FU = 33779;
            break;
          case tU.cTFASTC_4x4:
            FU = 37808;
            break;
          case tU.cTFETC2:
            FU = 37496;
            break;
          case tU.cTFBC7:
            FU = 36492
        }
        if (void 0 === FU) throw "The chosen Basis transcoder format is not currently supported";
        return FU
      },
      TranscodeAsync: xU,
      LoadTextureFromTranscodeResult: eU
    };
    class qU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, uU, FU, tU, gU) {
        if (Array.isArray(UU)) return;
        const pU = uU.uL().getCaps(),
          nU = {
            supportedCompressionFormats: {
              etc1: !!pU.etc1,
              s3tc: !!pU.s3tc,
              pvrtc: !!pU.pvrtc,
              etc2: !!pU.etc2,
              astc: !!pU.astc,
              bc7: !!pU.bptc
            }
          };
        xU(UU, nU).then((UU => {
          const FU = UU.fileInfo.images[0].levels.length > 1 && uU.generateMipMaps;
          eU(uU, UU), uU.uL()._setCubeMapTextureParams(uU, FU), uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), tU && tU()
        })).catch((UU => {
          aU.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), uU.isReady = !0, gU && gU(UU)
        }))
      }
      loadData(UU, uU, FU) {
        const tU = uU.uL().getCaps(),
          gU = {
            supportedCompressionFormats: {
              etc1: !!tU.etc1,
              s3tc: !!tU.s3tc,
              pvrtc: !!tU.pvrtc,
              etc2: !!tU.etc2,
              astc: !!tU.astc,
              bc7: !!tU.bptc
            }
          };
        xU(UU, gU).then((UU => {
          const tU = UU.fileInfo.images[0].levels[0],
            aU = UU.fileInfo.images[0].levels.length > 1 && uU.generateMipMaps;
          FU(tU.width, tU.height, aU, -1 !== UU.format, (() => {
            eU(uU, UU)
          }))
        })).catch((UU => {
          aU.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), aU.i.Warn(`Failed to transcode Basis file: ${UU}`), FU(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);