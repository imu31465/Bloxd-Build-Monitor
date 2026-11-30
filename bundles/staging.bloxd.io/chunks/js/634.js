export const id = 634;
export const ids = [634];
export const modules = {
  54663: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _BasisTextureLoader: () => XC
    });
    var oC, aC = lC(42651),
      PC = lC(40814),
      AC = lC(43006),
      KC = lC(42360);

    function LC() {
      const CC = 0,
        DC = 1,
        lC = 2,
        oC = 3,
        aC = 6,
        PC = 8,
        AC = 9,
        KC = 10,
        LC = 14;
      let vC = null;

      function bC(CC, DC, lC, oC, aC) {
        const PC = CC.getImageTranscodedSizeInBytes(DC, lC, oC);
        let AC = new Uint8Array(PC);
        if (!CC.transcodeImage(AC, DC, lC, oC, 1, 0)) return null;
        if (aC) {
          AC = function(CC, DC, lC, oC) {
            const aC = new Uint16Array(4),
              PC = new Uint16Array(lC * oC),
              AC = lC / 4,
              KC = oC / 4;
            for (let LC = 0; LC < KC; LC++)
              for (let oC = 0; oC < AC; oC++) {
                const KC = DC + 8 * (LC * AC + oC);
                aC[0] = CC[KC] | CC[KC + 1] << 8, aC[1] = CC[KC + 2] | CC[KC + 3] << 8, aC[2] = (2 * (31 & aC[0]) + 1 * (31 & aC[1])) / 3 | (2 * (2016 & aC[0]) + 1 * (2016 & aC[1])) / 3 & 2016 | (2 * (63488 & aC[0]) + 1 * (63488 & aC[1])) / 3 & 63488, aC[3] = (2 * (31 & aC[1]) + 1 * (31 & aC[0])) / 3 | (2 * (2016 & aC[1]) + 1 * (2016 & aC[0])) / 3 & 2016 | (2 * (63488 & aC[1]) + 1 * (63488 & aC[0])) / 3 & 63488;
                for (let DC = 0; DC < 4; DC++) {
                  const AC = CC[KC + 4 + DC];
                  let vC = (4 * LC + DC) * lC + 4 * oC;
                  PC[vC++] = aC[3 & AC], PC[vC++] = aC[AC >> 2 & 3], PC[vC++] = aC[AC >> 4 & 3], PC[vC] = aC[AC >> 6 & 3]
                }
              }
            return PC
          }(AC, 0, CC.getImageWidth(DC, lC) + 3 & -4, CC.getImageHeight(DC, lC) + 3 & -4)
        }
        return AC
      }
      onmessage = cC => {
        if ("init" === cC.data.action) {
          if (cC.data.url) try {
            importScripts(cC.data.url)
          } catch (hC) {
            postMessage({
              action: "error",
              error: hC
            })
          }
          vC || (vC = BASIS({
            wasmBinary: cC.data.wasmBinary
          })), null !== vC && vC.then((CC => {
            BASIS = CC, CC.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === cC.data.action) {
          const vC = cC.data.config,
            hC = cC.data.imageData,
            kC = new BASIS.BasisFile(hC),
            QC = function(CC) {
              const DC = CC.getHasAlpha(),
                lC = CC.getNumImages(),
                oC = [];
              for (let aC = 0; aC < lC; aC++) {
                const DC = {
                    levels: []
                  },
                  lC = CC.getNumLevels(aC);
                for (let oC = 0; oC < lC; oC++) {
                  const lC = {
                    width: CC.getImageWidth(aC, oC),
                    height: CC.getImageHeight(aC, oC)
                  };
                  DC.levels.push(lC)
                }
                oC.push(DC)
              }
              return {
                hasAlpha: DC,
                images: oC
              }
            }(kC);
          let rC = cC.data.ignoreSupportedFormats ? null : function(vC, bC) {
              let cC = null;
              vC.supportedCompressionFormats && (cC = vC.supportedCompressionFormats.astc ? KC : vC.supportedCompressionFormats.bc7 ? aC : vC.supportedCompressionFormats.s3tc ? bC.hasAlpha ? oC : lC : vC.supportedCompressionFormats.pvrtc ? bC.hasAlpha ? AC : PC : vC.supportedCompressionFormats.etc2 ? DC : vC.supportedCompressionFormats.etc1 ? CC : LC);
              return cC
            }(cC.data.config, QC),
            yC = !1;
          null === rC && (yC = !0, rC = QC.hasAlpha ? oC : lC);
          let iC = !0;
          kC.startTranscoding() || (iC = !1);
          const XC = [];
          for (let CC = 0; CC < QC.images.length && iC; CC++) {
            const DC = QC.images[CC];
            if (void 0 === vC.loadSingleImage || vC.loadSingleImage === CC) {
              let lC = DC.levels.length;
              !1 === vC.loadMipmapLevels && (lC = 1);
              for (let oC = 0; oC < lC; oC++) {
                const lC = DC.levels[oC],
                  aC = bC(kC, CC, oC, rC, yC);
                if (!aC) {
                  iC = !1;
                  break
                }
                lC.transcodedPixels = aC, XC.push(lC.transcodedPixels.buffer)
              }
            }
          }
          kC.close(), kC.delete(), yC && (rC = -1), iC ? postMessage({
            action: "transcode",
            success: iC,
            id: cC.data.id,
            fileInfo: QC,
            format: rC
          }, XC) : postMessage({
            action: "transcode",
            success: iC,
            id: cC.data.id
          })
        }
      }
    }! function(CC) {
      CC[CC.cTFETC1 = 0] = "cTFETC1", CC[CC.cTFETC2 = 1] = "cTFETC2", CC[CC.cTFBC1 = 2] = "cTFBC1", CC[CC.cTFBC3 = 3] = "cTFBC3", CC[CC.cTFBC4 = 4] = "cTFBC4", CC[CC.cTFBC5 = 5] = "cTFBC5", CC[CC.cTFBC7 = 6] = "cTFBC7", CC[CC.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", CC[CC.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", CC[CC.cTFASTC_4x4 = 10] = "cTFASTC_4x4", CC[CC.cTFATC_RGB = 11] = "cTFATC_RGB", CC[CC.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", CC[CC.cTFRGBA32 = 13] = "cTFRGBA32", CC[CC.cTFRGB565 = 14] = "cTFRGB565", CC[CC.cTFBGR565 = 15] = "cTFBGR565", CC[CC.cTFRGBA4444 = 16] = "cTFRGBA4444", CC[CC.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", CC[CC.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", CC[CC.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", CC[CC.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", CC[CC.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(oC || (oC = {}));
    const vC = {
      JSModuleURL: `${aC.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${aC.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let bC = null,
      cC = null,
      hC = 0;
    const kC = async () => (bC || (bC = new Promise(((CC, DC) => {
      cC ? CC(cC) : aC.j.LoadFileAsync(aC.j.GetBabylonScriptURL(vC.WasmModuleURL)).then((lC => {
        if ("function" !== typeof URL) return DC("Basis transcoder requires an environment with a URL constructor");
        const oC = URL.createObjectURL(new Blob([`(${LC})()`], {
          type: "application/javascript"
        }));
        cC = new Worker(oC), async function(CC, DC, lC) {
          return await new Promise(((oC, PC) => {
            const AC = DC => {
              "init" === DC.data.action ? (CC.removeEventListener("message", AC), oC(CC)) : "error" === DC.data.action && PC(DC.data.error || "error initializing worker")
            };
            CC.addEventListener("message", AC), CC.postMessage({
              action: "init",
              url: lC ? aC.j.GetBabylonScriptURL(lC) : void 0,
              wasmBinary: DC
            }, [DC])
          }))
        }(cC, lC, vC.JSModuleURL).then(CC, DC)
      })).catch(DC)
    }))), await bC), QC = async (CC, DC) => {
      const lC = CC instanceof ArrayBuffer ? new Uint8Array(CC) : CC;
      return await new Promise(((CC, oC) => {
        kC().then((() => {
          const aC = hC++,
            PC = DC => {
              "transcode" === DC.data.action && DC.data.id === aC && (cC.removeEventListener("message", PC), DC.data.success ? CC(DC.data) : oC("Transcode is not supported on this device"))
            };
          cC.addEventListener("message", PC);
          const AC = new Uint8Array(lC.byteLength);
          AC.set(new Uint8Array(lC.buffer, lC.byteOffset, lC.byteLength)), cC.postMessage({
            action: "transcode",
            id: aC,
            imageData: AC,
            config: DC,
            ignoreSupportedFormats: false
          }, [AC.buffer])
        }), (CC => {
          oC(CC)
        }))
      }))
    }, rC = (CC, DC) => {
      let lC = DC._gl?.TEXTURE_2D;
      CC.isCube && (lC = DC._gl?.TEXTURE_CUBE_MAP), DC._bindTextureDirectly(lC, CC, !0)
    }, yC = (CC, DC) => {
      const lC = CC.eQ();
      for (let aC = 0; aC < DC.fileInfo.images.length; aC++) {
        const LC = DC.fileInfo.images[aC].levels[0];
        if (CC._invertVScale = CC.invertY, -1 === DC.format || DC.format === oC.cTFRGB565)
          if (CC.type = 10, CC.format = 4, !lC._features.basisNeedsPOT || Math.log2(LC.width) % 1 === 0 && Math.log2(LC.height) % 1 === 0) CC._invertVScale = !CC.invertY, CC.width = LC.width + 3 & -4, CC.height = LC.height + 3 & -4, CC.samplingMode = 2, rC(CC, lC), lC._uploadDataToTextureDirectly(CC, new Uint16Array(LC.transcodedPixels.buffer), aC, 0, 4, !0);
          else {
            const DC = new KC.c(lC, 2);
            CC._invertVScale = CC.invertY, DC.type = 10, DC.format = 4, DC.width = LC.width + 3 & -4, DC.height = LC.height + 3 & -4, rC(DC, lC), lC._uploadDataToTextureDirectly(DC, new Uint16Array(LC.transcodedPixels.buffer), aC, 0, 4, !0), lC._rescaleTexture(DC, CC, lC.scenes[0], lC._getInternalFormat(4), (() => {
              lC._releaseTexture(DC), rC(CC, lC)
            }))
          }
        else {
          CC.width = LC.width, CC.height = LC.height, CC.generateMipMaps = DC.fileInfo.images[aC].levels.length > 1;
          const oC = iC.GetInternalFormatFromBasisFormat(DC.format, lC);
          CC.format = oC, rC(CC, lC);
          const KC = DC.fileInfo.images[aC].levels;
          for (let DC = 0; DC < KC.length; DC++) {
            const PC = KC[DC];
            lC._uploadCompressedDataToTextureDirectly(CC, oC, PC.width, PC.height, PC.transcodedPixels, aC, DC)
          }!lC._features.basisNeedsPOT || Math.log2(CC.width) % 1 === 0 && Math.log2(CC.height) % 1 === 0 || (PC.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), CC._cachedWrapU = AC.c.CLAMP_ADDRESSMODE, CC._cachedWrapV = AC.c.CLAMP_ADDRESSMODE)
        }
      }
    }, iC = {
      JSModuleURL: vC.JSModuleURL,
      WasmModuleURL: vC.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (CC, DC) => {
        let lC;
        switch (CC) {
          case oC.cTFETC1:
            lC = 36196;
            break;
          case oC.cTFBC1:
            lC = 33776;
            break;
          case oC.cTFBC4:
            lC = 33779;
            break;
          case oC.cTFASTC_4x4:
            lC = 37808;
            break;
          case oC.cTFETC2:
            lC = 37496;
            break;
          case oC.cTFBC7:
            lC = 36492
        }
        if (void 0 === lC) throw "The chosen Basis transcoder format is not currently supported";
        return lC
      },
      TranscodeAsync: QC,
      LoadTextureFromTranscodeResult: yC
    };
    class XC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, DC, lC, oC, PC) {
        if (Array.isArray(CC)) return;
        const AC = DC.eQ().getCaps(),
          KC = {
            supportedCompressionFormats: {
              etc1: !!AC.etc1,
              s3tc: !!AC.s3tc,
              pvrtc: !!AC.pvrtc,
              etc2: !!AC.etc2,
              astc: !!AC.astc,
              bc7: !!AC.bptc
            }
          };
        QC(CC, KC).then((CC => {
          const lC = CC.fileInfo.images[0].levels.length > 1 && DC.generateMipMaps;
          yC(DC, CC), DC.eQ()._setCubeMapTextureParams(DC, lC), DC.isReady = !0, DC.onLoadedObservable.notifyObservers(DC), DC.onLoadedObservable.clear(), oC && oC()
        })).catch((CC => {
          aC.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), DC.isReady = !0, PC && PC(CC)
        }))
      }
      loadData(CC, DC, lC) {
        const oC = DC.eQ().getCaps(),
          PC = {
            supportedCompressionFormats: {
              etc1: !!oC.etc1,
              s3tc: !!oC.s3tc,
              pvrtc: !!oC.pvrtc,
              etc2: !!oC.etc2,
              astc: !!oC.astc,
              bc7: !!oC.bptc
            }
          };
        QC(CC, PC).then((CC => {
          const oC = CC.fileInfo.images[0].levels[0],
            aC = CC.fileInfo.images[0].levels.length > 1 && DC.generateMipMaps;
          lC(oC.width, oC.height, aC, -1 !== CC.format, (() => {
            yC(DC, CC)
          }))
        })).catch((CC => {
          aC.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), aC.j.Warn(`Failed to transcode Basis file: ${CC}`), lC(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);