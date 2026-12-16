export const id = 383;
export const ids = [383];
export const modules = {
  56729: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _BasisTextureLoader: () => HI
    });
    var pI, rI = iI(43740),
      mI = iI(43461),
      EI = iI(46174),
      gI = iI(43435);

    function wI() {
      const II = 0,
        JI = 1,
        iI = 2,
        pI = 3,
        rI = 6,
        mI = 8,
        EI = 9,
        gI = 10,
        wI = 14;
      let MI = null;

      function uI(II, JI, iI, pI, rI) {
        const mI = II.getImageTranscodedSizeInBytes(JI, iI, pI);
        let EI = new Uint8Array(mI);
        if (!II.transcodeImage(EI, JI, iI, pI, 1, 0)) return null;
        if (rI) {
          EI = function(II, JI, iI, pI) {
            const rI = new Uint16Array(4),
              mI = new Uint16Array(iI * pI),
              EI = iI / 4,
              gI = pI / 4;
            for (let wI = 0; wI < gI; wI++)
              for (let pI = 0; pI < EI; pI++) {
                const gI = JI + 8 * (wI * EI + pI);
                rI[0] = II[gI] | II[gI + 1] << 8, rI[1] = II[gI + 2] | II[gI + 3] << 8, rI[2] = (2 * (31 & rI[0]) + 1 * (31 & rI[1])) / 3 | (2 * (2016 & rI[0]) + 1 * (2016 & rI[1])) / 3 & 2016 | (2 * (63488 & rI[0]) + 1 * (63488 & rI[1])) / 3 & 63488, rI[3] = (2 * (31 & rI[1]) + 1 * (31 & rI[0])) / 3 | (2 * (2016 & rI[1]) + 1 * (2016 & rI[0])) / 3 & 2016 | (2 * (63488 & rI[1]) + 1 * (63488 & rI[0])) / 3 & 63488;
                for (let JI = 0; JI < 4; JI++) {
                  const EI = II[gI + 4 + JI];
                  let MI = (4 * wI + JI) * iI + 4 * pI;
                  mI[MI++] = rI[3 & EI], mI[MI++] = rI[EI >> 2 & 3], mI[MI++] = rI[EI >> 4 & 3], mI[MI] = rI[EI >> 6 & 3]
                }
              }
            return mI
          }(EI, 0, II.getImageWidth(JI, iI) + 3 & -4, II.getImageHeight(JI, iI) + 3 & -4)
        }
        return EI
      }
      onmessage = xI => {
        if ("init" === xI.data.action) {
          if (xI.data.url) try {
            importScripts(xI.data.url)
          } catch (kI) {
            postMessage({
              action: "error",
              error: kI
            })
          }
          MI || (MI = BASIS({
            wasmBinary: xI.data.wasmBinary
          })), null !== MI && MI.then((II => {
            BASIS = II, II.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === xI.data.action) {
          const MI = xI.data.config,
            kI = xI.data.imageData,
            eI = new BASIS.BasisFile(kI),
            PI = function(II) {
              const JI = II.getHasAlpha(),
                iI = II.getNumImages(),
                pI = [];
              for (let rI = 0; rI < iI; rI++) {
                const JI = {
                    levels: []
                  },
                  iI = II.getNumLevels(rI);
                for (let pI = 0; pI < iI; pI++) {
                  const iI = {
                    width: II.getImageWidth(rI, pI),
                    height: II.getImageHeight(rI, pI)
                  };
                  JI.levels.push(iI)
                }
                pI.push(JI)
              }
              return {
                hasAlpha: JI,
                images: pI
              }
            }(eI);
          let DI = xI.data.ignoreSupportedFormats ? null : function(MI, uI) {
              let xI = null;
              MI.supportedCompressionFormats && (xI = MI.supportedCompressionFormats.astc ? gI : MI.supportedCompressionFormats.bc7 ? rI : MI.supportedCompressionFormats.s3tc ? uI.hasAlpha ? pI : iI : MI.supportedCompressionFormats.pvrtc ? uI.hasAlpha ? EI : mI : MI.supportedCompressionFormats.etc2 ? JI : MI.supportedCompressionFormats.etc1 ? II : wI);
              return xI
            }(xI.data.config, PI),
            LI = !1;
          null === DI && (LI = !0, DI = PI.hasAlpha ? pI : iI);
          let XI = !0;
          eI.startTranscoding() || (XI = !1);
          const HI = [];
          for (let II = 0; II < PI.images.length && XI; II++) {
            const JI = PI.images[II];
            if (void 0 === MI.loadSingleImage || MI.loadSingleImage === II) {
              let iI = JI.levels.length;
              !1 === MI.loadMipmapLevels && (iI = 1);
              for (let pI = 0; pI < iI; pI++) {
                const iI = JI.levels[pI],
                  rI = uI(eI, II, pI, DI, LI);
                if (!rI) {
                  XI = !1;
                  break
                }
                iI.transcodedPixels = rI, HI.push(iI.transcodedPixels.buffer)
              }
            }
          }
          eI.close(), eI.delete(), LI && (DI = -1), XI ? postMessage({
            action: "transcode",
            success: XI,
            id: xI.data.id,
            fileInfo: PI,
            format: DI
          }, HI) : postMessage({
            action: "transcode",
            success: XI,
            id: xI.data.id
          })
        }
      }
    }! function(II) {
      II[II.cTFETC1 = 0] = "cTFETC1", II[II.cTFETC2 = 1] = "cTFETC2", II[II.cTFBC1 = 2] = "cTFBC1", II[II.cTFBC3 = 3] = "cTFBC3", II[II.cTFBC4 = 4] = "cTFBC4", II[II.cTFBC5 = 5] = "cTFBC5", II[II.cTFBC7 = 6] = "cTFBC7", II[II.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", II[II.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", II[II.cTFASTC_4x4 = 10] = "cTFASTC_4x4", II[II.cTFATC_RGB = 11] = "cTFATC_RGB", II[II.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", II[II.cTFRGBA32 = 13] = "cTFRGBA32", II[II.cTFRGB565 = 14] = "cTFRGB565", II[II.cTFBGR565 = 15] = "cTFBGR565", II[II.cTFRGBA4444 = 16] = "cTFRGBA4444", II[II.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", II[II.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", II[II.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", II[II.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", II[II.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(pI || (pI = {}));
    const MI = {
      JSModuleURL: `${rI.c._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${rI.c._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let uI = null,
      xI = null,
      kI = 0;
    const eI = async () => (uI || (uI = new Promise(((II, JI) => {
      xI ? II(xI) : rI.c.LoadFileAsync(rI.c.GetBabylonScriptURL(MI.WasmModuleURL)).then((iI => {
        if ("function" !== typeof URL) return JI("Basis transcoder requires an environment with a URL constructor");
        const pI = URL.createObjectURL(new Blob([`(${wI})()`], {
          type: "application/javascript"
        }));
        xI = new Worker(pI), async function(II, JI, iI) {
          return await new Promise(((pI, mI) => {
            const EI = JI => {
              "init" === JI.data.action ? (II.removeEventListener("message", EI), pI(II)) : "error" === JI.data.action && mI(JI.data.error || "error initializing worker")
            };
            II.addEventListener("message", EI), II.postMessage({
              action: "init",
              url: iI ? rI.c.GetBabylonScriptURL(iI) : void 0,
              wasmBinary: JI
            }, [JI])
          }))
        }(xI, iI, MI.JSModuleURL).then(II, JI)
      })).catch(JI)
    }))), await uI), PI = async (II, JI) => {
      const iI = II instanceof ArrayBuffer ? new Uint8Array(II) : II;
      return await new Promise(((II, pI) => {
        eI().then((() => {
          const rI = kI++,
            mI = JI => {
              "transcode" === JI.data.action && JI.data.id === rI && (xI.removeEventListener("message", mI), JI.data.success ? II(JI.data) : pI("Transcode is not supported on this device"))
            };
          xI.addEventListener("message", mI);
          const EI = new Uint8Array(iI.byteLength);
          EI.set(new Uint8Array(iI.buffer, iI.byteOffset, iI.byteLength)), xI.postMessage({
            action: "transcode",
            id: rI,
            imageData: EI,
            config: JI,
            ignoreSupportedFormats: false
          }, [EI.buffer])
        }), (II => {
          pI(II)
        }))
      }))
    }, DI = (II, JI) => {
      let iI = JI._gl?.TEXTURE_2D;
      II.isCube && (iI = JI._gl?.TEXTURE_CUBE_MAP), JI._bindTextureDirectly(iI, II, !0)
    }, LI = (II, JI) => {
      const iI = II.DH();
      for (let rI = 0; rI < JI.fileInfo.images.length; rI++) {
        const wI = JI.fileInfo.images[rI].levels[0];
        if (II._invertVScale = II.invertY, -1 === JI.format || JI.format === pI.cTFRGB565)
          if (II.type = 10, II.format = 4, !iI._features.basisNeedsPOT || Math.log2(wI.width) % 1 === 0 && Math.log2(wI.height) % 1 === 0) II._invertVScale = !II.invertY, II.width = wI.width + 3 & -4, II.height = wI.height + 3 & -4, II.samplingMode = 2, DI(II, iI), iI._uploadDataToTextureDirectly(II, new Uint16Array(wI.transcodedPixels.buffer), rI, 0, 4, !0);
          else {
            const JI = new gI.d(iI, 2);
            II._invertVScale = II.invertY, JI.type = 10, JI.format = 4, JI.width = wI.width + 3 & -4, JI.height = wI.height + 3 & -4, DI(JI, iI), iI._uploadDataToTextureDirectly(JI, new Uint16Array(wI.transcodedPixels.buffer), rI, 0, 4, !0), iI._rescaleTexture(JI, II, iI.scenes[0], iI._getInternalFormat(4), (() => {
              iI._releaseTexture(JI), DI(II, iI)
            }))
          }
        else {
          II.width = wI.width, II.height = wI.height, II.generateMipMaps = JI.fileInfo.images[rI].levels.length > 1;
          const pI = XI.GetInternalFormatFromBasisFormat(JI.format, iI);
          II.format = pI, DI(II, iI);
          const gI = JI.fileInfo.images[rI].levels;
          for (let JI = 0; JI < gI.length; JI++) {
            const mI = gI[JI];
            iI._uploadCompressedDataToTextureDirectly(II, pI, mI.width, mI.height, mI.transcodedPixels, rI, JI)
          }!iI._features.basisNeedsPOT || Math.log2(II.width) % 1 === 0 && Math.log2(II.height) % 1 === 0 || (mI.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), II._cachedWrapU = EI.h.CLAMP_ADDRESSMODE, II._cachedWrapV = EI.h.CLAMP_ADDRESSMODE)
        }
      }
    }, XI = {
      JSModuleURL: MI.JSModuleURL,
      WasmModuleURL: MI.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (II, JI) => {
        let iI;
        switch (II) {
          case pI.cTFETC1:
            iI = 36196;
            break;
          case pI.cTFBC1:
            iI = 33776;
            break;
          case pI.cTFBC4:
            iI = 33779;
            break;
          case pI.cTFASTC_4x4:
            iI = 37808;
            break;
          case pI.cTFETC2:
            iI = 37496;
            break;
          case pI.cTFBC7:
            iI = 36492
        }
        if (void 0 === iI) throw "The chosen Basis transcoder format is not currently supported";
        return iI
      },
      TranscodeAsync: PI,
      LoadTextureFromTranscodeResult: LI
    };
    class HI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, JI, iI, pI, mI) {
        if (Array.isArray(II)) return;
        const EI = JI.DH().getCaps(),
          gI = {
            supportedCompressionFormats: {
              etc1: !!EI.etc1,
              s3tc: !!EI.s3tc,
              pvrtc: !!EI.pvrtc,
              etc2: !!EI.etc2,
              astc: !!EI.astc,
              bc7: !!EI.bptc
            }
          };
        PI(II, gI).then((II => {
          const iI = II.fileInfo.images[0].levels.length > 1 && JI.generateMipMaps;
          LI(JI, II), JI.DH()._setCubeMapTextureParams(JI, iI), JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), pI && pI()
        })).catch((II => {
          rI.c.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), JI.isReady = !0, mI && mI(II)
        }))
      }
      loadData(II, JI, iI) {
        const pI = JI.DH().getCaps(),
          mI = {
            supportedCompressionFormats: {
              etc1: !!pI.etc1,
              s3tc: !!pI.s3tc,
              pvrtc: !!pI.pvrtc,
              etc2: !!pI.etc2,
              astc: !!pI.astc,
              bc7: !!pI.bptc
            }
          };
        PI(II, mI).then((II => {
          const pI = II.fileInfo.images[0].levels[0],
            rI = II.fileInfo.images[0].levels.length > 1 && JI.generateMipMaps;
          iI(pI.width, pI.height, rI, -1 !== II.format, (() => {
            LI(JI, II)
          }))
        })).catch((II => {
          rI.c.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), rI.c.Warn(`Failed to transcode Basis file: ${II}`), iI(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);