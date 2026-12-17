export const id = 380;
export const ids = [380];
export const modules = {
  56312: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _BasisTextureLoader: () => fU
    });
    var nU, FU = eU(43673),
      OU = eU(43397),
      pU = eU(45966),
      KU = eU(43372);

    function TU() {
      const UU = 0,
        jU = 1,
        eU = 2,
        nU = 3,
        FU = 6,
        OU = 8,
        pU = 9,
        KU = 10,
        TU = 14;
      let wU = null;

      function qU(UU, jU, eU, nU, FU) {
        const OU = UU.getImageTranscodedSizeInBytes(jU, eU, nU);
        let pU = new Uint8Array(OU);
        if (!UU.transcodeImage(pU, jU, eU, nU, 1, 0)) return null;
        if (FU) {
          pU = function(UU, jU, eU, nU) {
            const FU = new Uint16Array(4),
              OU = new Uint16Array(eU * nU),
              pU = eU / 4,
              KU = nU / 4;
            for (let TU = 0; TU < KU; TU++)
              for (let nU = 0; nU < pU; nU++) {
                const KU = jU + 8 * (TU * pU + nU);
                FU[0] = UU[KU] | UU[KU + 1] << 8, FU[1] = UU[KU + 2] | UU[KU + 3] << 8, FU[2] = (2 * (31 & FU[0]) + 1 * (31 & FU[1])) / 3 | (2 * (2016 & FU[0]) + 1 * (2016 & FU[1])) / 3 & 2016 | (2 * (63488 & FU[0]) + 1 * (63488 & FU[1])) / 3 & 63488, FU[3] = (2 * (31 & FU[1]) + 1 * (31 & FU[0])) / 3 | (2 * (2016 & FU[1]) + 1 * (2016 & FU[0])) / 3 & 2016 | (2 * (63488 & FU[1]) + 1 * (63488 & FU[0])) / 3 & 63488;
                for (let jU = 0; jU < 4; jU++) {
                  const pU = UU[KU + 4 + jU];
                  let wU = (4 * TU + jU) * eU + 4 * nU;
                  OU[wU++] = FU[3 & pU], OU[wU++] = FU[pU >> 2 & 3], OU[wU++] = FU[pU >> 4 & 3], OU[wU] = FU[pU >> 6 & 3]
                }
              }
            return OU
          }(pU, 0, UU.getImageWidth(jU, eU) + 3 & -4, UU.getImageHeight(jU, eU) + 3 & -4)
        }
        return pU
      }
      onmessage = uU => {
        if ("init" === uU.data.action) {
          if (uU.data.url) try {
            importScripts(uU.data.url)
          } catch (AU) {
            postMessage({
              action: "error",
              error: AU
            })
          }
          wU || (wU = BASIS({
            wasmBinary: uU.data.wasmBinary
          })), null !== wU && wU.then((UU => {
            BASIS = UU, UU.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === uU.data.action) {
          const wU = uU.data.config,
            AU = uU.data.imageData,
            lU = new BASIS.BasisFile(AU),
            JU = function(UU) {
              const jU = UU.getHasAlpha(),
                eU = UU.getNumImages(),
                nU = [];
              for (let FU = 0; FU < eU; FU++) {
                const jU = {
                    levels: []
                  },
                  eU = UU.getNumLevels(FU);
                for (let nU = 0; nU < eU; nU++) {
                  const eU = {
                    width: UU.getImageWidth(FU, nU),
                    height: UU.getImageHeight(FU, nU)
                  };
                  jU.levels.push(eU)
                }
                nU.push(jU)
              }
              return {
                hasAlpha: jU,
                images: nU
              }
            }(lU);
          let WU = uU.data.ignoreSupportedFormats ? null : function(wU, qU) {
              let uU = null;
              wU.supportedCompressionFormats && (uU = wU.supportedCompressionFormats.astc ? KU : wU.supportedCompressionFormats.bc7 ? FU : wU.supportedCompressionFormats.s3tc ? qU.hasAlpha ? nU : eU : wU.supportedCompressionFormats.pvrtc ? qU.hasAlpha ? pU : OU : wU.supportedCompressionFormats.etc2 ? jU : wU.supportedCompressionFormats.etc1 ? UU : TU);
              return uU
            }(uU.data.config, JU),
            aU = !1;
          null === WU && (aU = !0, WU = JU.hasAlpha ? nU : eU);
          let zU = !0;
          lU.startTranscoding() || (zU = !1);
          const fU = [];
          for (let UU = 0; UU < JU.images.length && zU; UU++) {
            const jU = JU.images[UU];
            if (void 0 === wU.loadSingleImage || wU.loadSingleImage === UU) {
              let eU = jU.levels.length;
              !1 === wU.loadMipmapLevels && (eU = 1);
              for (let nU = 0; nU < eU; nU++) {
                const eU = jU.levels[nU],
                  FU = qU(lU, UU, nU, WU, aU);
                if (!FU) {
                  zU = !1;
                  break
                }
                eU.transcodedPixels = FU, fU.push(eU.transcodedPixels.buffer)
              }
            }
          }
          lU.close(), lU.delete(), aU && (WU = -1), zU ? postMessage({
            action: "transcode",
            success: zU,
            id: uU.data.id,
            fileInfo: JU,
            format: WU
          }, fU) : postMessage({
            action: "transcode",
            success: zU,
            id: uU.data.id
          })
        }
      }
    }! function(UU) {
      UU[UU.cTFETC1 = 0] = "cTFETC1", UU[UU.cTFETC2 = 1] = "cTFETC2", UU[UU.cTFBC1 = 2] = "cTFBC1", UU[UU.cTFBC3 = 3] = "cTFBC3", UU[UU.cTFBC4 = 4] = "cTFBC4", UU[UU.cTFBC5 = 5] = "cTFBC5", UU[UU.cTFBC7 = 6] = "cTFBC7", UU[UU.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", UU[UU.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", UU[UU.cTFASTC_4x4 = 10] = "cTFASTC_4x4", UU[UU.cTFATC_RGB = 11] = "cTFATC_RGB", UU[UU.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", UU[UU.cTFRGBA32 = 13] = "cTFRGBA32", UU[UU.cTFRGB565 = 14] = "cTFRGB565", UU[UU.cTFBGR565 = 15] = "cTFBGR565", UU[UU.cTFRGBA4444 = 16] = "cTFRGBA4444", UU[UU.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", UU[UU.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", UU[UU.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", UU[UU.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", UU[UU.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(nU || (nU = {}));
    const wU = {
      JSModuleURL: `${FU.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${FU.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let qU = null,
      uU = null,
      AU = 0;
    const lU = async () => (qU || (qU = new Promise(((UU, jU) => {
      uU ? UU(uU) : FU.f.LoadFileAsync(FU.f.GetBabylonScriptURL(wU.WasmModuleURL)).then((eU => {
        if ("function" !== typeof URL) return jU("Basis transcoder requires an environment with a URL constructor");
        const nU = URL.createObjectURL(new Blob([`(${TU})()`], {
          type: "application/javascript"
        }));
        uU = new Worker(nU), async function(UU, jU, eU) {
          return await new Promise(((nU, OU) => {
            const pU = jU => {
              "init" === jU.data.action ? (UU.removeEventListener("message", pU), nU(UU)) : "error" === jU.data.action && OU(jU.data.error || "error initializing worker")
            };
            UU.addEventListener("message", pU), UU.postMessage({
              action: "init",
              url: eU ? FU.f.GetBabylonScriptURL(eU) : void 0,
              wasmBinary: jU
            }, [jU])
          }))
        }(uU, eU, wU.JSModuleURL).then(UU, jU)
      })).catch(jU)
    }))), await qU), JU = async (UU, jU) => {
      const eU = UU instanceof ArrayBuffer ? new Uint8Array(UU) : UU;
      return await new Promise(((UU, nU) => {
        lU().then((() => {
          const FU = AU++,
            OU = jU => {
              "transcode" === jU.data.action && jU.data.id === FU && (uU.removeEventListener("message", OU), jU.data.success ? UU(jU.data) : nU("Transcode is not supported on this device"))
            };
          uU.addEventListener("message", OU);
          const pU = new Uint8Array(eU.byteLength);
          pU.set(new Uint8Array(eU.buffer, eU.byteOffset, eU.byteLength)), uU.postMessage({
            action: "transcode",
            id: FU,
            imageData: pU,
            config: jU,
            ignoreSupportedFormats: false
          }, [pU.buffer])
        }), (UU => {
          nU(UU)
        }))
      }))
    }, WU = (UU, jU) => {
      let eU = jU._gl?.TEXTURE_2D;
      UU.isCube && (eU = jU._gl?.TEXTURE_CUBE_MAP), jU._bindTextureDirectly(eU, UU, !0)
    }, aU = (UU, jU) => {
      const eU = UU.ZH();
      for (let FU = 0; FU < jU.fileInfo.images.length; FU++) {
        const TU = jU.fileInfo.images[FU].levels[0];
        if (UU._invertVScale = UU.invertY, -1 === jU.format || jU.format === nU.cTFRGB565)
          if (UU.type = 10, UU.format = 4, !eU._features.basisNeedsPOT || Math.log2(TU.width) % 1 === 0 && Math.log2(TU.height) % 1 === 0) UU._invertVScale = !UU.invertY, UU.width = TU.width + 3 & -4, UU.height = TU.height + 3 & -4, UU.samplingMode = 2, WU(UU, eU), eU._uploadDataToTextureDirectly(UU, new Uint16Array(TU.transcodedPixels.buffer), FU, 0, 4, !0);
          else {
            const jU = new KU.d(eU, 2);
            UU._invertVScale = UU.invertY, jU.type = 10, jU.format = 4, jU.width = TU.width + 3 & -4, jU.height = TU.height + 3 & -4, WU(jU, eU), eU._uploadDataToTextureDirectly(jU, new Uint16Array(TU.transcodedPixels.buffer), FU, 0, 4, !0), eU._rescaleTexture(jU, UU, eU.scenes[0], eU._getInternalFormat(4), (() => {
              eU._releaseTexture(jU), WU(UU, eU)
            }))
          }
        else {
          UU.width = TU.width, UU.height = TU.height, UU.generateMipMaps = jU.fileInfo.images[FU].levels.length > 1;
          const nU = zU.GetInternalFormatFromBasisFormat(jU.format, eU);
          UU.format = nU, WU(UU, eU);
          const KU = jU.fileInfo.images[FU].levels;
          for (let jU = 0; jU < KU.length; jU++) {
            const OU = KU[jU];
            eU._uploadCompressedDataToTextureDirectly(UU, nU, OU.width, OU.height, OU.transcodedPixels, FU, jU)
          }!eU._features.basisNeedsPOT || Math.log2(UU.width) % 1 === 0 && Math.log2(UU.height) % 1 === 0 || (OU.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), UU._cachedWrapU = pU.e.CLAMP_ADDRESSMODE, UU._cachedWrapV = pU.e.CLAMP_ADDRESSMODE)
        }
      }
    }, zU = {
      JSModuleURL: wU.JSModuleURL,
      WasmModuleURL: wU.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (UU, jU) => {
        let eU;
        switch (UU) {
          case nU.cTFETC1:
            eU = 36196;
            break;
          case nU.cTFBC1:
            eU = 33776;
            break;
          case nU.cTFBC4:
            eU = 33779;
            break;
          case nU.cTFASTC_4x4:
            eU = 37808;
            break;
          case nU.cTFETC2:
            eU = 37496;
            break;
          case nU.cTFBC7:
            eU = 36492
        }
        if (void 0 === eU) throw "The chosen Basis transcoder format is not currently supported";
        return eU
      },
      TranscodeAsync: JU,
      LoadTextureFromTranscodeResult: aU
    };
    class fU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, jU, eU, nU, OU) {
        if (Array.isArray(UU)) return;
        const pU = jU.ZH().getCaps(),
          KU = {
            supportedCompressionFormats: {
              etc1: !!pU.etc1,
              s3tc: !!pU.s3tc,
              pvrtc: !!pU.pvrtc,
              etc2: !!pU.etc2,
              astc: !!pU.astc,
              bc7: !!pU.bptc
            }
          };
        JU(UU, KU).then((UU => {
          const eU = UU.fileInfo.images[0].levels.length > 1 && jU.generateMipMaps;
          aU(jU, UU), jU.ZH()._setCubeMapTextureParams(jU, eU), jU.isReady = !0, jU.onLoadedObservable.notifyObservers(jU), jU.onLoadedObservable.clear(), nU && nU()
        })).catch((UU => {
          FU.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), jU.isReady = !0, OU && OU(UU)
        }))
      }
      loadData(UU, jU, eU) {
        const nU = jU.ZH().getCaps(),
          OU = {
            supportedCompressionFormats: {
              etc1: !!nU.etc1,
              s3tc: !!nU.s3tc,
              pvrtc: !!nU.pvrtc,
              etc2: !!nU.etc2,
              astc: !!nU.astc,
              bc7: !!nU.bptc
            }
          };
        JU(UU, OU).then((UU => {
          const nU = UU.fileInfo.images[0].levels[0],
            FU = UU.fileInfo.images[0].levels.length > 1 && jU.generateMipMaps;
          eU(nU.width, nU.height, FU, -1 !== UU.format, (() => {
            aU(jU, UU)
          }))
        })).catch((UU => {
          FU.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), FU.f.Warn(`Failed to transcode Basis file: ${UU}`), eU(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);