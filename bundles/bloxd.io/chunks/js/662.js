export const id = 662;
export const ids = [662];
export const modules = {
  56612: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _BasisTextureLoader: () => SF
    });
    var KF, sF = IF(43558),
      AF = IF(41720),
      uF = IF(43929),
      iF = IF(43296);

    function bF() {
      const FF = 0,
        cF = 1,
        IF = 2,
        KF = 3,
        sF = 6,
        AF = 8,
        uF = 9,
        iF = 10,
        bF = 14;
      let oF = null;

      function rF(FF, cF, IF, KF, sF) {
        const AF = FF.getImageTranscodedSizeInBytes(cF, IF, KF);
        let uF = new Uint8Array(AF);
        if (!FF.transcodeImage(uF, cF, IF, KF, 1, 0)) return null;
        if (sF) {
          uF = function(FF, cF, IF, KF) {
            const sF = new Uint16Array(4),
              AF = new Uint16Array(IF * KF),
              uF = IF / 4,
              iF = KF / 4;
            for (let bF = 0; bF < iF; bF++)
              for (let KF = 0; KF < uF; KF++) {
                const iF = cF + 8 * (bF * uF + KF);
                sF[0] = FF[iF] | FF[iF + 1] << 8, sF[1] = FF[iF + 2] | FF[iF + 3] << 8, sF[2] = (2 * (31 & sF[0]) + 1 * (31 & sF[1])) / 3 | (2 * (2016 & sF[0]) + 1 * (2016 & sF[1])) / 3 & 2016 | (2 * (63488 & sF[0]) + 1 * (63488 & sF[1])) / 3 & 63488, sF[3] = (2 * (31 & sF[1]) + 1 * (31 & sF[0])) / 3 | (2 * (2016 & sF[1]) + 1 * (2016 & sF[0])) / 3 & 2016 | (2 * (63488 & sF[1]) + 1 * (63488 & sF[0])) / 3 & 63488;
                for (let cF = 0; cF < 4; cF++) {
                  const uF = FF[iF + 4 + cF];
                  let oF = (4 * bF + cF) * IF + 4 * KF;
                  AF[oF++] = sF[3 & uF], AF[oF++] = sF[uF >> 2 & 3], AF[oF++] = sF[uF >> 4 & 3], AF[oF] = sF[uF >> 6 & 3]
                }
              }
            return AF
          }(uF, 0, FF.getImageWidth(cF, IF) + 3 & -4, FF.getImageHeight(cF, IF) + 3 & -4)
        }
        return uF
      }
      onmessage = GF => {
        if ("init" === GF.data.action) {
          if (GF.data.url) try {
            importScripts(GF.data.url)
          } catch (kF) {
            postMessage({
              action: "error",
              error: kF
            })
          }
          oF || (oF = BASIS({
            wasmBinary: GF.data.wasmBinary
          })), null !== oF && oF.then((FF => {
            BASIS = FF, FF.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === GF.data.action) {
          const oF = GF.data.config,
            kF = GF.data.imageData,
            QF = new BASIS.BasisFile(kF),
            YF = function(FF) {
              const cF = FF.getHasAlpha(),
                IF = FF.getNumImages(),
                KF = [];
              for (let sF = 0; sF < IF; sF++) {
                const cF = {
                    levels: []
                  },
                  IF = FF.getNumLevels(sF);
                for (let KF = 0; KF < IF; KF++) {
                  const IF = {
                    width: FF.getImageWidth(sF, KF),
                    height: FF.getImageHeight(sF, KF)
                  };
                  cF.levels.push(IF)
                }
                KF.push(cF)
              }
              return {
                hasAlpha: cF,
                images: KF
              }
            }(QF);
          let zF = GF.data.ignoreSupportedFormats ? null : function(oF, rF) {
              let GF = null;
              oF.supportedCompressionFormats && (GF = oF.supportedCompressionFormats.astc ? iF : oF.supportedCompressionFormats.bc7 ? sF : oF.supportedCompressionFormats.s3tc ? rF.hasAlpha ? KF : IF : oF.supportedCompressionFormats.pvrtc ? rF.hasAlpha ? uF : AF : oF.supportedCompressionFormats.etc2 ? cF : oF.supportedCompressionFormats.etc1 ? FF : bF);
              return GF
            }(GF.data.config, YF),
            BF = !1;
          null === zF && (BF = !0, zF = YF.hasAlpha ? KF : IF);
          let JF = !0;
          QF.startTranscoding() || (JF = !1);
          const SF = [];
          for (let FF = 0; FF < YF.images.length && JF; FF++) {
            const cF = YF.images[FF];
            if (void 0 === oF.loadSingleImage || oF.loadSingleImage === FF) {
              let IF = cF.levels.length;
              !1 === oF.loadMipmapLevels && (IF = 1);
              for (let KF = 0; KF < IF; KF++) {
                const IF = cF.levels[KF],
                  sF = rF(QF, FF, KF, zF, BF);
                if (!sF) {
                  JF = !1;
                  break
                }
                IF.transcodedPixels = sF, SF.push(IF.transcodedPixels.buffer)
              }
            }
          }
          QF.close(), QF.delete(), BF && (zF = -1), JF ? postMessage({
            action: "transcode",
            success: JF,
            id: GF.data.id,
            fileInfo: YF,
            format: zF
          }, SF) : postMessage({
            action: "transcode",
            success: JF,
            id: GF.data.id
          })
        }
      }
    }! function(FF) {
      FF[FF.cTFETC1 = 0] = "cTFETC1", FF[FF.cTFETC2 = 1] = "cTFETC2", FF[FF.cTFBC1 = 2] = "cTFBC1", FF[FF.cTFBC3 = 3] = "cTFBC3", FF[FF.cTFBC4 = 4] = "cTFBC4", FF[FF.cTFBC5 = 5] = "cTFBC5", FF[FF.cTFBC7 = 6] = "cTFBC7", FF[FF.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", FF[FF.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", FF[FF.cTFASTC_4x4 = 10] = "cTFASTC_4x4", FF[FF.cTFATC_RGB = 11] = "cTFATC_RGB", FF[FF.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", FF[FF.cTFRGBA32 = 13] = "cTFRGBA32", FF[FF.cTFRGB565 = 14] = "cTFRGB565", FF[FF.cTFBGR565 = 15] = "cTFBGR565", FF[FF.cTFRGBA4444 = 16] = "cTFRGBA4444", FF[FF.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", FF[FF.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", FF[FF.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", FF[FF.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", FF[FF.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(KF || (KF = {}));
    const oF = {
      JSModuleURL: `${sF.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${sF.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let rF = null,
      GF = null,
      kF = 0;
    const QF = async () => (rF || (rF = new Promise(((FF, cF) => {
      GF ? FF(GF) : sF.l.LoadFileAsync(sF.l.GetBabylonScriptURL(oF.WasmModuleURL)).then((IF => {
        if ("function" !== typeof URL) return cF("Basis transcoder requires an environment with a URL constructor");
        const KF = URL.createObjectURL(new Blob([`(${bF})()`], {
          type: "application/javascript"
        }));
        GF = new Worker(KF), async function(FF, cF, IF) {
          return await new Promise(((KF, AF) => {
            const uF = cF => {
              "init" === cF.data.action ? (FF.removeEventListener("message", uF), KF(FF)) : "error" === cF.data.action && AF(cF.data.error || "error initializing worker")
            };
            FF.addEventListener("message", uF), FF.postMessage({
              action: "init",
              url: IF ? sF.l.GetBabylonScriptURL(IF) : void 0,
              wasmBinary: cF
            }, [cF])
          }))
        }(GF, IF, oF.JSModuleURL).then(FF, cF)
      })).catch(cF)
    }))), await rF), YF = async (FF, cF) => {
      const IF = FF instanceof ArrayBuffer ? new Uint8Array(FF) : FF;
      return await new Promise(((FF, KF) => {
        QF().then((() => {
          const sF = kF++,
            AF = cF => {
              "transcode" === cF.data.action && cF.data.id === sF && (GF.removeEventListener("message", AF), cF.data.success ? FF(cF.data) : KF("Transcode is not supported on this device"))
            };
          GF.addEventListener("message", AF);
          const uF = new Uint8Array(IF.byteLength);
          uF.set(new Uint8Array(IF.buffer, IF.byteOffset, IF.byteLength)), GF.postMessage({
            action: "transcode",
            id: sF,
            imageData: uF,
            config: cF,
            ignoreSupportedFormats: false
          }, [uF.buffer])
        }), (FF => {
          KF(FF)
        }))
      }))
    }, zF = (FF, cF) => {
      let IF = cF._gl?.TEXTURE_2D;
      FF.isCube && (IF = cF._gl?.TEXTURE_CUBE_MAP), cF._bindTextureDirectly(IF, FF, !0)
    }, BF = (FF, cF) => {
      const IF = FF.gY();
      for (let sF = 0; sF < cF.fileInfo.images.length; sF++) {
        const bF = cF.fileInfo.images[sF].levels[0];
        if (FF._invertVScale = FF.invertY, -1 === cF.format || cF.format === KF.cTFRGB565)
          if (FF.type = 10, FF.format = 4, !IF._features.basisNeedsPOT || Math.log2(bF.width) % 1 === 0 && Math.log2(bF.height) % 1 === 0) FF._invertVScale = !FF.invertY, FF.width = bF.width + 3 & -4, FF.height = bF.height + 3 & -4, FF.samplingMode = 2, zF(FF, IF), IF._uploadDataToTextureDirectly(FF, new Uint16Array(bF.transcodedPixels.buffer), sF, 0, 4, !0);
          else {
            const cF = new iF.e(IF, 2);
            FF._invertVScale = FF.invertY, cF.type = 10, cF.format = 4, cF.width = bF.width + 3 & -4, cF.height = bF.height + 3 & -4, zF(cF, IF), IF._uploadDataToTextureDirectly(cF, new Uint16Array(bF.transcodedPixels.buffer), sF, 0, 4, !0), IF._rescaleTexture(cF, FF, IF.scenes[0], IF._getInternalFormat(4), (() => {
              IF._releaseTexture(cF), zF(FF, IF)
            }))
          }
        else {
          FF.width = bF.width, FF.height = bF.height, FF.generateMipMaps = cF.fileInfo.images[sF].levels.length > 1;
          const KF = JF.GetInternalFormatFromBasisFormat(cF.format, IF);
          FF.format = KF, zF(FF, IF);
          const iF = cF.fileInfo.images[sF].levels;
          for (let cF = 0; cF < iF.length; cF++) {
            const AF = iF[cF];
            IF._uploadCompressedDataToTextureDirectly(FF, KF, AF.width, AF.height, AF.transcodedPixels, sF, cF)
          }!IF._features.basisNeedsPOT || Math.log2(FF.width) % 1 === 0 && Math.log2(FF.height) % 1 === 0 || (AF.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), FF._cachedWrapU = uF.e.CLAMP_ADDRESSMODE, FF._cachedWrapV = uF.e.CLAMP_ADDRESSMODE)
        }
      }
    }, JF = {
      JSModuleURL: oF.JSModuleURL,
      WasmModuleURL: oF.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (FF, cF) => {
        let IF;
        switch (FF) {
          case KF.cTFETC1:
            IF = 36196;
            break;
          case KF.cTFBC1:
            IF = 33776;
            break;
          case KF.cTFBC4:
            IF = 33779;
            break;
          case KF.cTFASTC_4x4:
            IF = 37808;
            break;
          case KF.cTFETC2:
            IF = 37496;
            break;
          case KF.cTFBC7:
            IF = 36492
        }
        if (void 0 === IF) throw "The chosen Basis transcoder format is not currently supported";
        return IF
      },
      TranscodeAsync: YF,
      LoadTextureFromTranscodeResult: BF
    };
    class SF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, cF, IF, KF, AF) {
        if (Array.isArray(FF)) return;
        const uF = cF.gY().getCaps(),
          iF = {
            supportedCompressionFormats: {
              etc1: !!uF.etc1,
              s3tc: !!uF.s3tc,
              pvrtc: !!uF.pvrtc,
              etc2: !!uF.etc2,
              astc: !!uF.astc,
              bc7: !!uF.bptc
            }
          };
        YF(FF, iF).then((FF => {
          const IF = FF.fileInfo.images[0].levels.length > 1 && cF.generateMipMaps;
          BF(cF, FF), cF.gY()._setCubeMapTextureParams(cF, IF), cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), KF && KF()
        })).catch((FF => {
          sF.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), cF.isReady = !0, AF && AF(FF)
        }))
      }
      loadData(FF, cF, IF) {
        const KF = cF.gY().getCaps(),
          AF = {
            supportedCompressionFormats: {
              etc1: !!KF.etc1,
              s3tc: !!KF.s3tc,
              pvrtc: !!KF.pvrtc,
              etc2: !!KF.etc2,
              astc: !!KF.astc,
              bc7: !!KF.bptc
            }
          };
        YF(FF, AF).then((FF => {
          const KF = FF.fileInfo.images[0].levels[0],
            sF = FF.fileInfo.images[0].levels.length > 1 && cF.generateMipMaps;
          IF(KF.width, KF.height, sF, -1 !== FF.format, (() => {
            BF(cF, FF)
          }))
        })).catch((FF => {
          sF.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), sF.l.Warn(`Failed to transcode Basis file: ${FF}`), IF(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);