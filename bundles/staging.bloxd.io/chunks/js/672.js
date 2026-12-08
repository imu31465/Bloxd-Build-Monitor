export const id = 672;
export const ids = [672];
export const modules = {
  57836: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _BasisTextureLoader: () => LP
    });
    var AP, fP = RP(44651),
      sP = RP(42702),
      SP = RP(45023),
      GP = RP(44389);

    function lP() {
      const PP = 0,
        JP = 1,
        RP = 2,
        AP = 3,
        fP = 6,
        sP = 8,
        SP = 9,
        GP = 10,
        lP = 14;
      let wP = null;

      function IP(PP, JP, RP, AP, fP) {
        const sP = PP.getImageTranscodedSizeInBytes(JP, RP, AP);
        let SP = new Uint8Array(sP);
        if (!PP.transcodeImage(SP, JP, RP, AP, 1, 0)) return null;
        if (fP) {
          SP = function(PP, JP, RP, AP) {
            const fP = new Uint16Array(4),
              sP = new Uint16Array(RP * AP),
              SP = RP / 4,
              GP = AP / 4;
            for (let lP = 0; lP < GP; lP++)
              for (let AP = 0; AP < SP; AP++) {
                const GP = JP + 8 * (lP * SP + AP);
                fP[0] = PP[GP] | PP[GP + 1] << 8, fP[1] = PP[GP + 2] | PP[GP + 3] << 8, fP[2] = (2 * (31 & fP[0]) + 1 * (31 & fP[1])) / 3 | (2 * (2016 & fP[0]) + 1 * (2016 & fP[1])) / 3 & 2016 | (2 * (63488 & fP[0]) + 1 * (63488 & fP[1])) / 3 & 63488, fP[3] = (2 * (31 & fP[1]) + 1 * (31 & fP[0])) / 3 | (2 * (2016 & fP[1]) + 1 * (2016 & fP[0])) / 3 & 2016 | (2 * (63488 & fP[1]) + 1 * (63488 & fP[0])) / 3 & 63488;
                for (let JP = 0; JP < 4; JP++) {
                  const SP = PP[GP + 4 + JP];
                  let wP = (4 * lP + JP) * RP + 4 * AP;
                  sP[wP++] = fP[3 & SP], sP[wP++] = fP[SP >> 2 & 3], sP[wP++] = fP[SP >> 4 & 3], sP[wP] = fP[SP >> 6 & 3]
                }
              }
            return sP
          }(SP, 0, PP.getImageWidth(JP, RP) + 3 & -4, PP.getImageHeight(JP, RP) + 3 & -4)
        }
        return SP
      }
      onmessage = gP => {
        if ("init" === gP.data.action) {
          if (gP.data.url) try {
            importScripts(gP.data.url)
          } catch (jP) {
            postMessage({
              action: "error",
              error: jP
            })
          }
          wP || (wP = BASIS({
            wasmBinary: gP.data.wasmBinary
          })), null !== wP && wP.then((PP => {
            BASIS = PP, PP.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === gP.data.action) {
          const wP = gP.data.config,
            jP = gP.data.imageData,
            vP = new BASIS.BasisFile(jP),
            yP = function(PP) {
              const JP = PP.getHasAlpha(),
                RP = PP.getNumImages(),
                AP = [];
              for (let fP = 0; fP < RP; fP++) {
                const JP = {
                    levels: []
                  },
                  RP = PP.getNumLevels(fP);
                for (let AP = 0; AP < RP; AP++) {
                  const RP = {
                    width: PP.getImageWidth(fP, AP),
                    height: PP.getImageHeight(fP, AP)
                  };
                  JP.levels.push(RP)
                }
                AP.push(JP)
              }
              return {
                hasAlpha: JP,
                images: AP
              }
            }(vP);
          let zP = gP.data.ignoreSupportedFormats ? null : function(wP, IP) {
              let gP = null;
              wP.supportedCompressionFormats && (gP = wP.supportedCompressionFormats.astc ? GP : wP.supportedCompressionFormats.bc7 ? fP : wP.supportedCompressionFormats.s3tc ? IP.hasAlpha ? AP : RP : wP.supportedCompressionFormats.pvrtc ? IP.hasAlpha ? SP : sP : wP.supportedCompressionFormats.etc2 ? JP : wP.supportedCompressionFormats.etc1 ? PP : lP);
              return gP
            }(gP.data.config, yP),
            pP = !1;
          null === zP && (pP = !0, zP = yP.hasAlpha ? AP : RP);
          let xP = !0;
          vP.startTranscoding() || (xP = !1);
          const LP = [];
          for (let PP = 0; PP < yP.images.length && xP; PP++) {
            const JP = yP.images[PP];
            if (void 0 === wP.loadSingleImage || wP.loadSingleImage === PP) {
              let RP = JP.levels.length;
              !1 === wP.loadMipmapLevels && (RP = 1);
              for (let AP = 0; AP < RP; AP++) {
                const RP = JP.levels[AP],
                  fP = IP(vP, PP, AP, zP, pP);
                if (!fP) {
                  xP = !1;
                  break
                }
                RP.transcodedPixels = fP, LP.push(RP.transcodedPixels.buffer)
              }
            }
          }
          vP.close(), vP.delete(), pP && (zP = -1), xP ? postMessage({
            action: "transcode",
            success: xP,
            id: gP.data.id,
            fileInfo: yP,
            format: zP
          }, LP) : postMessage({
            action: "transcode",
            success: xP,
            id: gP.data.id
          })
        }
      }
    }! function(PP) {
      PP[PP.cTFETC1 = 0] = "cTFETC1", PP[PP.cTFETC2 = 1] = "cTFETC2", PP[PP.cTFBC1 = 2] = "cTFBC1", PP[PP.cTFBC3 = 3] = "cTFBC3", PP[PP.cTFBC4 = 4] = "cTFBC4", PP[PP.cTFBC5 = 5] = "cTFBC5", PP[PP.cTFBC7 = 6] = "cTFBC7", PP[PP.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", PP[PP.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", PP[PP.cTFASTC_4x4 = 10] = "cTFASTC_4x4", PP[PP.cTFATC_RGB = 11] = "cTFATC_RGB", PP[PP.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", PP[PP.cTFRGBA32 = 13] = "cTFRGBA32", PP[PP.cTFRGB565 = 14] = "cTFRGB565", PP[PP.cTFBGR565 = 15] = "cTFBGR565", PP[PP.cTFRGBA4444 = 16] = "cTFRGBA4444", PP[PP.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", PP[PP.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", PP[PP.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", PP[PP.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", PP[PP.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(AP || (AP = {}));
    const wP = {
      JSModuleURL: `${fP.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${fP.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let IP = null,
      gP = null,
      jP = 0;
    const vP = async () => (IP || (IP = new Promise(((PP, JP) => {
      gP ? PP(gP) : fP.e.LoadFileAsync(fP.e.GetBabylonScriptURL(wP.WasmModuleURL)).then((RP => {
        if ("function" !== typeof URL) return JP("Basis transcoder requires an environment with a URL constructor");
        const AP = URL.createObjectURL(new Blob([`(${lP})()`], {
          type: "application/javascript"
        }));
        gP = new Worker(AP), async function(PP, JP, RP) {
          return await new Promise(((AP, sP) => {
            const SP = JP => {
              "init" === JP.data.action ? (PP.removeEventListener("message", SP), AP(PP)) : "error" === JP.data.action && sP(JP.data.error || "error initializing worker")
            };
            PP.addEventListener("message", SP), PP.postMessage({
              action: "init",
              url: RP ? fP.e.GetBabylonScriptURL(RP) : void 0,
              wasmBinary: JP
            }, [JP])
          }))
        }(gP, RP, wP.JSModuleURL).then(PP, JP)
      })).catch(JP)
    }))), await IP), yP = async (PP, JP) => {
      const RP = PP instanceof ArrayBuffer ? new Uint8Array(PP) : PP;
      return await new Promise(((PP, AP) => {
        vP().then((() => {
          const fP = jP++,
            sP = JP => {
              "transcode" === JP.data.action && JP.data.id === fP && (gP.removeEventListener("message", sP), JP.data.success ? PP(JP.data) : AP("Transcode is not supported on this device"))
            };
          gP.addEventListener("message", sP);
          const SP = new Uint8Array(RP.byteLength);
          SP.set(new Uint8Array(RP.buffer, RP.byteOffset, RP.byteLength)), gP.postMessage({
            action: "transcode",
            id: fP,
            imageData: SP,
            config: JP,
            ignoreSupportedFormats: false
          }, [SP.buffer])
        }), (PP => {
          AP(PP)
        }))
      }))
    }, zP = (PP, JP) => {
      let RP = JP._gl?.TEXTURE_2D;
      PP.isCube && (RP = JP._gl?.TEXTURE_CUBE_MAP), JP._bindTextureDirectly(RP, PP, !0)
    }, pP = (PP, JP) => {
      const RP = PP.Ky();
      for (let fP = 0; fP < JP.fileInfo.images.length; fP++) {
        const lP = JP.fileInfo.images[fP].levels[0];
        if (PP._invertVScale = PP.invertY, -1 === JP.format || JP.format === AP.cTFRGB565)
          if (PP.type = 10, PP.format = 4, !RP._features.basisNeedsPOT || Math.log2(lP.width) % 1 === 0 && Math.log2(lP.height) % 1 === 0) PP._invertVScale = !PP.invertY, PP.width = lP.width + 3 & -4, PP.height = lP.height + 3 & -4, PP.samplingMode = 2, zP(PP, RP), RP._uploadDataToTextureDirectly(PP, new Uint16Array(lP.transcodedPixels.buffer), fP, 0, 4, !0);
          else {
            const JP = new GP.d(RP, 2);
            PP._invertVScale = PP.invertY, JP.type = 10, JP.format = 4, JP.width = lP.width + 3 & -4, JP.height = lP.height + 3 & -4, zP(JP, RP), RP._uploadDataToTextureDirectly(JP, new Uint16Array(lP.transcodedPixels.buffer), fP, 0, 4, !0), RP._rescaleTexture(JP, PP, RP.scenes[0], RP._getInternalFormat(4), (() => {
              RP._releaseTexture(JP), zP(PP, RP)
            }))
          }
        else {
          PP.width = lP.width, PP.height = lP.height, PP.generateMipMaps = JP.fileInfo.images[fP].levels.length > 1;
          const AP = xP.GetInternalFormatFromBasisFormat(JP.format, RP);
          PP.format = AP, zP(PP, RP);
          const GP = JP.fileInfo.images[fP].levels;
          for (let JP = 0; JP < GP.length; JP++) {
            const sP = GP[JP];
            RP._uploadCompressedDataToTextureDirectly(PP, AP, sP.width, sP.height, sP.transcodedPixels, fP, JP)
          }!RP._features.basisNeedsPOT || Math.log2(PP.width) % 1 === 0 && Math.log2(PP.height) % 1 === 0 || (sP.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), PP._cachedWrapU = SP.h.CLAMP_ADDRESSMODE, PP._cachedWrapV = SP.h.CLAMP_ADDRESSMODE)
        }
      }
    }, xP = {
      JSModuleURL: wP.JSModuleURL,
      WasmModuleURL: wP.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (PP, JP) => {
        let RP;
        switch (PP) {
          case AP.cTFETC1:
            RP = 36196;
            break;
          case AP.cTFBC1:
            RP = 33776;
            break;
          case AP.cTFBC4:
            RP = 33779;
            break;
          case AP.cTFASTC_4x4:
            RP = 37808;
            break;
          case AP.cTFETC2:
            RP = 37496;
            break;
          case AP.cTFBC7:
            RP = 36492
        }
        if (void 0 === RP) throw "The chosen Basis transcoder format is not currently supported";
        return RP
      },
      TranscodeAsync: yP,
      LoadTextureFromTranscodeResult: pP
    };
    class LP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(PP, JP, RP, AP, sP) {
        if (Array.isArray(PP)) return;
        const SP = JP.Ky().getCaps(),
          GP = {
            supportedCompressionFormats: {
              etc1: !!SP.etc1,
              s3tc: !!SP.s3tc,
              pvrtc: !!SP.pvrtc,
              etc2: !!SP.etc2,
              astc: !!SP.astc,
              bc7: !!SP.bptc
            }
          };
        yP(PP, GP).then((PP => {
          const RP = PP.fileInfo.images[0].levels.length > 1 && JP.generateMipMaps;
          pP(JP, PP), JP.Ky()._setCubeMapTextureParams(JP, RP), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
        })).catch((PP => {
          fP.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), JP.isReady = !0, sP && sP(PP)
        }))
      }
      loadData(PP, JP, RP) {
        const AP = JP.Ky().getCaps(),
          sP = {
            supportedCompressionFormats: {
              etc1: !!AP.etc1,
              s3tc: !!AP.s3tc,
              pvrtc: !!AP.pvrtc,
              etc2: !!AP.etc2,
              astc: !!AP.astc,
              bc7: !!AP.bptc
            }
          };
        yP(PP, sP).then((PP => {
          const AP = PP.fileInfo.images[0].levels[0],
            fP = PP.fileInfo.images[0].levels.length > 1 && JP.generateMipMaps;
          RP(AP.width, AP.height, fP, -1 !== PP.format, (() => {
            pP(JP, PP)
          }))
        })).catch((PP => {
          fP.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), fP.e.Warn(`Failed to transcode Basis file: ${PP}`), RP(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);