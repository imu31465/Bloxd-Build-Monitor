export const id = 663;
export const ids = [663];
export const modules = {
  56673: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _BasisTextureLoader: () => EI
    });
    var WI, QI = sI(43721),
      TI = sI(41907),
      eI = sI(44123),
      gI = sI(43459);

    function MI() {
      const II = 0,
        RI = 1,
        sI = 2,
        WI = 3,
        QI = 6,
        TI = 8,
        eI = 9,
        gI = 10,
        MI = 14;
      let OI = null;

      function lI(II, RI, sI, WI, QI) {
        const TI = II.getImageTranscodedSizeInBytes(RI, sI, WI);
        let eI = new Uint8Array(TI);
        if (!II.transcodeImage(eI, RI, sI, WI, 1, 0)) return null;
        if (QI) {
          eI = function(II, RI, sI, WI) {
            const QI = new Uint16Array(4),
              TI = new Uint16Array(sI * WI),
              eI = sI / 4,
              gI = WI / 4;
            for (let MI = 0; MI < gI; MI++)
              for (let WI = 0; WI < eI; WI++) {
                const gI = RI + 8 * (MI * eI + WI);
                QI[0] = II[gI] | II[gI + 1] << 8, QI[1] = II[gI + 2] | II[gI + 3] << 8, QI[2] = (2 * (31 & QI[0]) + 1 * (31 & QI[1])) / 3 | (2 * (2016 & QI[0]) + 1 * (2016 & QI[1])) / 3 & 2016 | (2 * (63488 & QI[0]) + 1 * (63488 & QI[1])) / 3 & 63488, QI[3] = (2 * (31 & QI[1]) + 1 * (31 & QI[0])) / 3 | (2 * (2016 & QI[1]) + 1 * (2016 & QI[0])) / 3 & 2016 | (2 * (63488 & QI[1]) + 1 * (63488 & QI[0])) / 3 & 63488;
                for (let RI = 0; RI < 4; RI++) {
                  const eI = II[gI + 4 + RI];
                  let OI = (4 * MI + RI) * sI + 4 * WI;
                  TI[OI++] = QI[3 & eI], TI[OI++] = QI[eI >> 2 & 3], TI[OI++] = QI[eI >> 4 & 3], TI[OI] = QI[eI >> 6 & 3]
                }
              }
            return TI
          }(eI, 0, II.getImageWidth(RI, sI) + 3 & -4, II.getImageHeight(RI, sI) + 3 & -4)
        }
        return eI
      }
      onmessage = AI => {
        if ("init" === AI.data.action) {
          if (AI.data.url) try {
            importScripts(AI.data.url)
          } catch (cI) {
            postMessage({
              action: "error",
              error: cI
            })
          }
          OI || (OI = BASIS({
            wasmBinary: AI.data.wasmBinary
          })), null !== OI && OI.then((II => {
            BASIS = II, II.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === AI.data.action) {
          const OI = AI.data.config,
            cI = AI.data.imageData,
            zI = new BASIS.BasisFile(cI),
            JI = function(II) {
              const RI = II.getHasAlpha(),
                sI = II.getNumImages(),
                WI = [];
              for (let QI = 0; QI < sI; QI++) {
                const RI = {
                    levels: []
                  },
                  sI = II.getNumLevels(QI);
                for (let WI = 0; WI < sI; WI++) {
                  const sI = {
                    width: II.getImageWidth(QI, WI),
                    height: II.getImageHeight(QI, WI)
                  };
                  RI.levels.push(sI)
                }
                WI.push(RI)
              }
              return {
                hasAlpha: RI,
                images: WI
              }
            }(zI);
          let qI = AI.data.ignoreSupportedFormats ? null : function(OI, lI) {
              let AI = null;
              OI.supportedCompressionFormats && (AI = OI.supportedCompressionFormats.astc ? gI : OI.supportedCompressionFormats.bc7 ? QI : OI.supportedCompressionFormats.s3tc ? lI.hasAlpha ? WI : sI : OI.supportedCompressionFormats.pvrtc ? lI.hasAlpha ? eI : TI : OI.supportedCompressionFormats.etc2 ? RI : OI.supportedCompressionFormats.etc1 ? II : MI);
              return AI
            }(AI.data.config, JI),
            XI = !1;
          null === qI && (XI = !0, qI = JI.hasAlpha ? WI : sI);
          let wI = !0;
          zI.startTranscoding() || (wI = !1);
          const EI = [];
          for (let II = 0; II < JI.images.length && wI; II++) {
            const RI = JI.images[II];
            if (void 0 === OI.loadSingleImage || OI.loadSingleImage === II) {
              let sI = RI.levels.length;
              !1 === OI.loadMipmapLevels && (sI = 1);
              for (let WI = 0; WI < sI; WI++) {
                const sI = RI.levels[WI],
                  QI = lI(zI, II, WI, qI, XI);
                if (!QI) {
                  wI = !1;
                  break
                }
                sI.transcodedPixels = QI, EI.push(sI.transcodedPixels.buffer)
              }
            }
          }
          zI.close(), zI.delete(), XI && (qI = -1), wI ? postMessage({
            action: "transcode",
            success: wI,
            id: AI.data.id,
            fileInfo: JI,
            format: qI
          }, EI) : postMessage({
            action: "transcode",
            success: wI,
            id: AI.data.id
          })
        }
      }
    }! function(II) {
      II[II.cTFETC1 = 0] = "cTFETC1", II[II.cTFETC2 = 1] = "cTFETC2", II[II.cTFBC1 = 2] = "cTFBC1", II[II.cTFBC3 = 3] = "cTFBC3", II[II.cTFBC4 = 4] = "cTFBC4", II[II.cTFBC5 = 5] = "cTFBC5", II[II.cTFBC7 = 6] = "cTFBC7", II[II.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", II[II.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", II[II.cTFASTC_4x4 = 10] = "cTFASTC_4x4", II[II.cTFATC_RGB = 11] = "cTFATC_RGB", II[II.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", II[II.cTFRGBA32 = 13] = "cTFRGBA32", II[II.cTFRGB565 = 14] = "cTFRGB565", II[II.cTFBGR565 = 15] = "cTFBGR565", II[II.cTFRGBA4444 = 16] = "cTFRGBA4444", II[II.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", II[II.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", II[II.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", II[II.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", II[II.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(WI || (WI = {}));
    const OI = {
      JSModuleURL: `${QI.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${QI.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let lI = null,
      AI = null,
      cI = 0;
    const zI = async () => (lI || (lI = new Promise(((II, RI) => {
      AI ? II(AI) : QI.j.LoadFileAsync(QI.j.GetBabylonScriptURL(OI.WasmModuleURL)).then((sI => {
        if ("function" !== typeof URL) return RI("Basis transcoder requires an environment with a URL constructor");
        const WI = URL.createObjectURL(new Blob([`(${MI})()`], {
          type: "application/javascript"
        }));
        AI = new Worker(WI), async function(II, RI, sI) {
          return await new Promise(((WI, TI) => {
            const eI = RI => {
              "init" === RI.data.action ? (II.removeEventListener("message", eI), WI(II)) : "error" === RI.data.action && TI(RI.data.error || "error initializing worker")
            };
            II.addEventListener("message", eI), II.postMessage({
              action: "init",
              url: sI ? QI.j.GetBabylonScriptURL(sI) : void 0,
              wasmBinary: RI
            }, [RI])
          }))
        }(AI, sI, OI.JSModuleURL).then(II, RI)
      })).catch(RI)
    }))), await lI), JI = async (II, RI) => {
      const sI = II instanceof ArrayBuffer ? new Uint8Array(II) : II;
      return await new Promise(((II, WI) => {
        zI().then((() => {
          const QI = cI++,
            TI = RI => {
              "transcode" === RI.data.action && RI.data.id === QI && (AI.removeEventListener("message", TI), RI.data.success ? II(RI.data) : WI("Transcode is not supported on this device"))
            };
          AI.addEventListener("message", TI);
          const eI = new Uint8Array(sI.byteLength);
          eI.set(new Uint8Array(sI.buffer, sI.byteOffset, sI.byteLength)), AI.postMessage({
            action: "transcode",
            id: QI,
            imageData: eI,
            config: RI,
            ignoreSupportedFormats: false
          }, [eI.buffer])
        }), (II => {
          WI(II)
        }))
      }))
    }, qI = (II, RI) => {
      let sI = RI._gl?.TEXTURE_2D;
      II.isCube && (sI = RI._gl?.TEXTURE_CUBE_MAP), RI._bindTextureDirectly(sI, II, !0)
    }, XI = (II, RI) => {
      const sI = II.iJ();
      for (let QI = 0; QI < RI.fileInfo.images.length; QI++) {
        const MI = RI.fileInfo.images[QI].levels[0];
        if (II._invertVScale = II.invertY, -1 === RI.format || RI.format === WI.cTFRGB565)
          if (II.type = 10, II.format = 4, !sI._features.basisNeedsPOT || Math.log2(MI.width) % 1 === 0 && Math.log2(MI.height) % 1 === 0) II._invertVScale = !II.invertY, II.width = MI.width + 3 & -4, II.height = MI.height + 3 & -4, II.samplingMode = 2, qI(II, sI), sI._uploadDataToTextureDirectly(II, new Uint16Array(MI.transcodedPixels.buffer), QI, 0, 4, !0);
          else {
            const RI = new gI.c(sI, 2);
            II._invertVScale = II.invertY, RI.type = 10, RI.format = 4, RI.width = MI.width + 3 & -4, RI.height = MI.height + 3 & -4, qI(RI, sI), sI._uploadDataToTextureDirectly(RI, new Uint16Array(MI.transcodedPixels.buffer), QI, 0, 4, !0), sI._rescaleTexture(RI, II, sI.scenes[0], sI._getInternalFormat(4), (() => {
              sI._releaseTexture(RI), qI(II, sI)
            }))
          }
        else {
          II.width = MI.width, II.height = MI.height, II.generateMipMaps = RI.fileInfo.images[QI].levels.length > 1;
          const WI = wI.GetInternalFormatFromBasisFormat(RI.format, sI);
          II.format = WI, qI(II, sI);
          const gI = RI.fileInfo.images[QI].levels;
          for (let RI = 0; RI < gI.length; RI++) {
            const TI = gI[RI];
            sI._uploadCompressedDataToTextureDirectly(II, WI, TI.width, TI.height, TI.transcodedPixels, QI, RI)
          }!sI._features.basisNeedsPOT || Math.log2(II.width) % 1 === 0 && Math.log2(II.height) % 1 === 0 || (TI.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), II._cachedWrapU = eI.d.CLAMP_ADDRESSMODE, II._cachedWrapV = eI.d.CLAMP_ADDRESSMODE)
        }
      }
    }, wI = {
      JSModuleURL: OI.JSModuleURL,
      WasmModuleURL: OI.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (II, RI) => {
        let sI;
        switch (II) {
          case WI.cTFETC1:
            sI = 36196;
            break;
          case WI.cTFBC1:
            sI = 33776;
            break;
          case WI.cTFBC4:
            sI = 33779;
            break;
          case WI.cTFASTC_4x4:
            sI = 37808;
            break;
          case WI.cTFETC2:
            sI = 37496;
            break;
          case WI.cTFBC7:
            sI = 36492
        }
        if (void 0 === sI) throw "The chosen Basis transcoder format is not currently supported";
        return sI
      },
      TranscodeAsync: JI,
      LoadTextureFromTranscodeResult: XI
    };
    class EI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, RI, sI, WI, TI) {
        if (Array.isArray(II)) return;
        const eI = RI.iJ().getCaps(),
          gI = {
            supportedCompressionFormats: {
              etc1: !!eI.etc1,
              s3tc: !!eI.s3tc,
              pvrtc: !!eI.pvrtc,
              etc2: !!eI.etc2,
              astc: !!eI.astc,
              bc7: !!eI.bptc
            }
          };
        JI(II, gI).then((II => {
          const sI = II.fileInfo.images[0].levels.length > 1 && RI.generateMipMaps;
          XI(RI, II), RI.iJ()._setCubeMapTextureParams(RI, sI), RI.isReady = !0, RI.onLoadedObservable.notifyObservers(RI), RI.onLoadedObservable.clear(), WI && WI()
        })).catch((II => {
          QI.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), RI.isReady = !0, TI && TI(II)
        }))
      }
      loadData(II, RI, sI) {
        const WI = RI.iJ().getCaps(),
          TI = {
            supportedCompressionFormats: {
              etc1: !!WI.etc1,
              s3tc: !!WI.s3tc,
              pvrtc: !!WI.pvrtc,
              etc2: !!WI.etc2,
              astc: !!WI.astc,
              bc7: !!WI.bptc
            }
          };
        JI(II, TI).then((II => {
          const WI = II.fileInfo.images[0].levels[0],
            QI = II.fileInfo.images[0].levels.length > 1 && RI.generateMipMaps;
          sI(WI.width, WI.height, QI, -1 !== II.format, (() => {
            XI(RI, II)
          }))
        })).catch((II => {
          QI.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), QI.j.Warn(`Failed to transcode Basis file: ${II}`), sI(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);