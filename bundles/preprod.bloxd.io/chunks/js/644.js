export const id = 644;
export const ids = [644];
export const modules = {
  55195: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _BasisTextureLoader: () => JF
    });
    var HF, oF = pF(42910),
      vF = pF(41093),
      WF = pF(43248),
      tF = pF(42641);

    function KF() {
      const FF = 0,
        jF = 1,
        pF = 2,
        HF = 3,
        oF = 6,
        vF = 8,
        WF = 9,
        tF = 10,
        KF = 14;
      let zF = null;

      function CF(FF, jF, pF, HF, oF) {
        const vF = FF.getImageTranscodedSizeInBytes(jF, pF, HF);
        let WF = new Uint8Array(vF);
        if (!FF.transcodeImage(WF, jF, pF, HF, 1, 0)) return null;
        if (oF) {
          WF = function(FF, jF, pF, HF) {
            const oF = new Uint16Array(4),
              vF = new Uint16Array(pF * HF),
              WF = pF / 4,
              tF = HF / 4;
            for (let KF = 0; KF < tF; KF++)
              for (let HF = 0; HF < WF; HF++) {
                const tF = jF + 8 * (KF * WF + HF);
                oF[0] = FF[tF] | FF[tF + 1] << 8, oF[1] = FF[tF + 2] | FF[tF + 3] << 8, oF[2] = (2 * (31 & oF[0]) + 1 * (31 & oF[1])) / 3 | (2 * (2016 & oF[0]) + 1 * (2016 & oF[1])) / 3 & 2016 | (2 * (63488 & oF[0]) + 1 * (63488 & oF[1])) / 3 & 63488, oF[3] = (2 * (31 & oF[1]) + 1 * (31 & oF[0])) / 3 | (2 * (2016 & oF[1]) + 1 * (2016 & oF[0])) / 3 & 2016 | (2 * (63488 & oF[1]) + 1 * (63488 & oF[0])) / 3 & 63488;
                for (let jF = 0; jF < 4; jF++) {
                  const WF = FF[tF + 4 + jF];
                  let zF = (4 * KF + jF) * pF + 4 * HF;
                  vF[zF++] = oF[3 & WF], vF[zF++] = oF[WF >> 2 & 3], vF[zF++] = oF[WF >> 4 & 3], vF[zF] = oF[WF >> 6 & 3]
                }
              }
            return vF
          }(WF, 0, FF.getImageWidth(jF, pF) + 3 & -4, FF.getImageHeight(jF, pF) + 3 & -4)
        }
        return WF
      }
      onmessage = qF => {
        if ("init" === qF.data.action) {
          if (qF.data.url) try {
            importScripts(qF.data.url)
          } catch (gF) {
            postMessage({
              action: "error",
              error: gF
            })
          }
          zF || (zF = BASIS({
            wasmBinary: qF.data.wasmBinary
          })), null !== zF && zF.then((FF => {
            BASIS = FF, FF.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === qF.data.action) {
          const zF = qF.data.config,
            gF = qF.data.imageData,
            iF = new BASIS.BasisFile(gF),
            lF = function(FF) {
              const jF = FF.getHasAlpha(),
                pF = FF.getNumImages(),
                HF = [];
              for (let oF = 0; oF < pF; oF++) {
                const jF = {
                    levels: []
                  },
                  pF = FF.getNumLevels(oF);
                for (let HF = 0; HF < pF; HF++) {
                  const pF = {
                    width: FF.getImageWidth(oF, HF),
                    height: FF.getImageHeight(oF, HF)
                  };
                  jF.levels.push(pF)
                }
                HF.push(jF)
              }
              return {
                hasAlpha: jF,
                images: HF
              }
            }(iF);
          let sF = qF.data.ignoreSupportedFormats ? null : function(zF, CF) {
              let qF = null;
              zF.supportedCompressionFormats && (qF = zF.supportedCompressionFormats.astc ? tF : zF.supportedCompressionFormats.bc7 ? oF : zF.supportedCompressionFormats.s3tc ? CF.hasAlpha ? HF : pF : zF.supportedCompressionFormats.pvrtc ? CF.hasAlpha ? WF : vF : zF.supportedCompressionFormats.etc2 ? jF : zF.supportedCompressionFormats.etc1 ? FF : KF);
              return qF
            }(qF.data.config, lF),
            ZF = !1;
          null === sF && (ZF = !0, sF = lF.hasAlpha ? HF : pF);
          let yF = !0;
          iF.startTranscoding() || (yF = !1);
          const JF = [];
          for (let FF = 0; FF < lF.images.length && yF; FF++) {
            const jF = lF.images[FF];
            if (void 0 === zF.loadSingleImage || zF.loadSingleImage === FF) {
              let pF = jF.levels.length;
              !1 === zF.loadMipmapLevels && (pF = 1);
              for (let HF = 0; HF < pF; HF++) {
                const pF = jF.levels[HF],
                  oF = CF(iF, FF, HF, sF, ZF);
                if (!oF) {
                  yF = !1;
                  break
                }
                pF.transcodedPixels = oF, JF.push(pF.transcodedPixels.buffer)
              }
            }
          }
          iF.close(), iF.delete(), ZF && (sF = -1), yF ? postMessage({
            action: "transcode",
            success: yF,
            id: qF.data.id,
            fileInfo: lF,
            format: sF
          }, JF) : postMessage({
            action: "transcode",
            success: yF,
            id: qF.data.id
          })
        }
      }
    }! function(FF) {
      FF[FF.cTFETC1 = 0] = "cTFETC1", FF[FF.cTFETC2 = 1] = "cTFETC2", FF[FF.cTFBC1 = 2] = "cTFBC1", FF[FF.cTFBC3 = 3] = "cTFBC3", FF[FF.cTFBC4 = 4] = "cTFBC4", FF[FF.cTFBC5 = 5] = "cTFBC5", FF[FF.cTFBC7 = 6] = "cTFBC7", FF[FF.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", FF[FF.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", FF[FF.cTFASTC_4x4 = 10] = "cTFASTC_4x4", FF[FF.cTFATC_RGB = 11] = "cTFATC_RGB", FF[FF.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", FF[FF.cTFRGBA32 = 13] = "cTFRGBA32", FF[FF.cTFRGB565 = 14] = "cTFRGB565", FF[FF.cTFBGR565 = 15] = "cTFBGR565", FF[FF.cTFRGBA4444 = 16] = "cTFRGBA4444", FF[FF.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", FF[FF.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", FF[FF.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", FF[FF.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", FF[FF.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(HF || (HF = {}));
    const zF = {
      JSModuleURL: `${oF.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${oF.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let CF = null,
      qF = null,
      gF = 0;
    const iF = async () => (CF || (CF = new Promise(((FF, jF) => {
      qF ? FF(qF) : oF.l.LoadFileAsync(oF.l.GetBabylonScriptURL(zF.WasmModuleURL)).then((pF => {
        if ("function" !== typeof URL) return jF("Basis transcoder requires an environment with a URL constructor");
        const HF = URL.createObjectURL(new Blob([`(${KF})()`], {
          type: "application/javascript"
        }));
        qF = new Worker(HF), async function(FF, jF, pF) {
          return await new Promise(((HF, vF) => {
            const WF = jF => {
              "init" === jF.data.action ? (FF.removeEventListener("message", WF), HF(FF)) : "error" === jF.data.action && vF(jF.data.error || "error initializing worker")
            };
            FF.addEventListener("message", WF), FF.postMessage({
              action: "init",
              url: pF ? oF.l.GetBabylonScriptURL(pF) : void 0,
              wasmBinary: jF
            }, [jF])
          }))
        }(qF, pF, zF.JSModuleURL).then(FF, jF)
      })).catch(jF)
    }))), await CF), lF = async (FF, jF) => {
      const pF = FF instanceof ArrayBuffer ? new Uint8Array(FF) : FF;
      return await new Promise(((FF, HF) => {
        iF().then((() => {
          const oF = gF++,
            vF = jF => {
              "transcode" === jF.data.action && jF.data.id === oF && (qF.removeEventListener("message", vF), jF.data.success ? FF(jF.data) : HF("Transcode is not supported on this device"))
            };
          qF.addEventListener("message", vF);
          const WF = new Uint8Array(pF.byteLength);
          WF.set(new Uint8Array(pF.buffer, pF.byteOffset, pF.byteLength)), qF.postMessage({
            action: "transcode",
            id: oF,
            imageData: WF,
            config: jF,
            ignoreSupportedFormats: false
          }, [WF.buffer])
        }), (FF => {
          HF(FF)
        }))
      }))
    }, sF = (FF, jF) => {
      let pF = jF._gl?.TEXTURE_2D;
      FF.isCube && (pF = jF._gl?.TEXTURE_CUBE_MAP), jF._bindTextureDirectly(pF, FF, !0)
    }, ZF = (FF, jF) => {
      const pF = FF.Gl();
      for (let oF = 0; oF < jF.fileInfo.images.length; oF++) {
        const KF = jF.fileInfo.images[oF].levels[0];
        if (FF._invertVScale = FF.invertY, -1 === jF.format || jF.format === HF.cTFRGB565)
          if (FF.type = 10, FF.format = 4, !pF._features.basisNeedsPOT || Math.log2(KF.width) % 1 === 0 && Math.log2(KF.height) % 1 === 0) FF._invertVScale = !FF.invertY, FF.width = KF.width + 3 & -4, FF.height = KF.height + 3 & -4, FF.samplingMode = 2, sF(FF, pF), pF._uploadDataToTextureDirectly(FF, new Uint16Array(KF.transcodedPixels.buffer), oF, 0, 4, !0);
          else {
            const jF = new tF.d(pF, 2);
            FF._invertVScale = FF.invertY, jF.type = 10, jF.format = 4, jF.width = KF.width + 3 & -4, jF.height = KF.height + 3 & -4, sF(jF, pF), pF._uploadDataToTextureDirectly(jF, new Uint16Array(KF.transcodedPixels.buffer), oF, 0, 4, !0), pF._rescaleTexture(jF, FF, pF.scenes[0], pF._getInternalFormat(4), (() => {
              pF._releaseTexture(jF), sF(FF, pF)
            }))
          }
        else {
          FF.width = KF.width, FF.height = KF.height, FF.generateMipMaps = jF.fileInfo.images[oF].levels.length > 1;
          const HF = yF.GetInternalFormatFromBasisFormat(jF.format, pF);
          FF.format = HF, sF(FF, pF);
          const tF = jF.fileInfo.images[oF].levels;
          for (let jF = 0; jF < tF.length; jF++) {
            const vF = tF[jF];
            pF._uploadCompressedDataToTextureDirectly(FF, HF, vF.width, vF.height, vF.transcodedPixels, oF, jF)
          }!pF._features.basisNeedsPOT || Math.log2(FF.width) % 1 === 0 && Math.log2(FF.height) % 1 === 0 || (vF.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), FF._cachedWrapU = WF.g.CLAMP_ADDRESSMODE, FF._cachedWrapV = WF.g.CLAMP_ADDRESSMODE)
        }
      }
    }, yF = {
      JSModuleURL: zF.JSModuleURL,
      WasmModuleURL: zF.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (FF, jF) => {
        let pF;
        switch (FF) {
          case HF.cTFETC1:
            pF = 36196;
            break;
          case HF.cTFBC1:
            pF = 33776;
            break;
          case HF.cTFBC4:
            pF = 33779;
            break;
          case HF.cTFASTC_4x4:
            pF = 37808;
            break;
          case HF.cTFETC2:
            pF = 37496;
            break;
          case HF.cTFBC7:
            pF = 36492
        }
        if (void 0 === pF) throw "The chosen Basis transcoder format is not currently supported";
        return pF
      },
      TranscodeAsync: lF,
      LoadTextureFromTranscodeResult: ZF
    };
    class JF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, jF, pF, HF, vF) {
        if (Array.isArray(FF)) return;
        const WF = jF.Gl().getCaps(),
          tF = {
            supportedCompressionFormats: {
              etc1: !!WF.etc1,
              s3tc: !!WF.s3tc,
              pvrtc: !!WF.pvrtc,
              etc2: !!WF.etc2,
              astc: !!WF.astc,
              bc7: !!WF.bptc
            }
          };
        lF(FF, tF).then((FF => {
          const pF = FF.fileInfo.images[0].levels.length > 1 && jF.generateMipMaps;
          ZF(jF, FF), jF.Gl()._setCubeMapTextureParams(jF, pF), jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), HF && HF()
        })).catch((FF => {
          oF.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), jF.isReady = !0, vF && vF(FF)
        }))
      }
      loadData(FF, jF, pF) {
        const HF = jF.Gl().getCaps(),
          vF = {
            supportedCompressionFormats: {
              etc1: !!HF.etc1,
              s3tc: !!HF.s3tc,
              pvrtc: !!HF.pvrtc,
              etc2: !!HF.etc2,
              astc: !!HF.astc,
              bc7: !!HF.bptc
            }
          };
        lF(FF, vF).then((FF => {
          const HF = FF.fileInfo.images[0].levels[0],
            oF = FF.fileInfo.images[0].levels.length > 1 && jF.generateMipMaps;
          pF(HF.width, HF.height, oF, -1 !== FF.format, (() => {
            ZF(jF, FF)
          }))
        })).catch((FF => {
          oF.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), oF.l.Warn(`Failed to transcode Basis file: ${FF}`), pF(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);