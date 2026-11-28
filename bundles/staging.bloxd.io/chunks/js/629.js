export const id = 629;
export const ids = [629];
export const modules = {
  54380: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _BasisTextureLoader: () => qJ
    });
    var eJ, sJ = cJ(42042),
      nJ = cJ(40256),
      WJ = cJ(42449),
      PJ = cJ(41796);

    function xJ() {
      const JJ = 0,
        ZJ = 1,
        cJ = 2,
        eJ = 3,
        sJ = 6,
        nJ = 8,
        WJ = 9,
        PJ = 10,
        xJ = 14;
      let FJ = null;

      function iJ(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = JJ.getImageTranscodedSizeInBytes(ZJ, cJ, eJ);
        let WJ = new Uint8Array(nJ);
        if (!JJ.transcodeImage(WJ, ZJ, cJ, eJ, 1, 0)) return null;
        if (sJ) {
          WJ = function(JJ, ZJ, cJ, eJ) {
            const sJ = new Uint16Array(4),
              nJ = new Uint16Array(cJ * eJ),
              WJ = cJ / 4,
              PJ = eJ / 4;
            for (let xJ = 0; xJ < PJ; xJ++)
              for (let eJ = 0; eJ < WJ; eJ++) {
                const PJ = ZJ + 8 * (xJ * WJ + eJ);
                sJ[0] = JJ[PJ] | JJ[PJ + 1] << 8, sJ[1] = JJ[PJ + 2] | JJ[PJ + 3] << 8, sJ[2] = (2 * (31 & sJ[0]) + 1 * (31 & sJ[1])) / 3 | (2 * (2016 & sJ[0]) + 1 * (2016 & sJ[1])) / 3 & 2016 | (2 * (63488 & sJ[0]) + 1 * (63488 & sJ[1])) / 3 & 63488, sJ[3] = (2 * (31 & sJ[1]) + 1 * (31 & sJ[0])) / 3 | (2 * (2016 & sJ[1]) + 1 * (2016 & sJ[0])) / 3 & 2016 | (2 * (63488 & sJ[1]) + 1 * (63488 & sJ[0])) / 3 & 63488;
                for (let ZJ = 0; ZJ < 4; ZJ++) {
                  const WJ = JJ[PJ + 4 + ZJ];
                  let FJ = (4 * xJ + ZJ) * cJ + 4 * eJ;
                  nJ[FJ++] = sJ[3 & WJ], nJ[FJ++] = sJ[WJ >> 2 & 3], nJ[FJ++] = sJ[WJ >> 4 & 3], nJ[FJ] = sJ[WJ >> 6 & 3]
                }
              }
            return nJ
          }(WJ, 0, JJ.getImageWidth(ZJ, cJ) + 3 & -4, JJ.getImageHeight(ZJ, cJ) + 3 & -4)
        }
        return WJ
      }
      onmessage = hJ => {
        if ("init" === hJ.data.action) {
          if (hJ.data.url) try {
            importScripts(hJ.data.url)
          } catch (SJ) {
            postMessage({
              action: "error",
              error: SJ
            })
          }
          FJ || (FJ = BASIS({
            wasmBinary: hJ.data.wasmBinary
          })), null !== FJ && FJ.then((JJ => {
            BASIS = JJ, JJ.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === hJ.data.action) {
          const FJ = hJ.data.config,
            SJ = hJ.data.imageData,
            RJ = new BASIS.BasisFile(SJ),
            CJ = function(JJ) {
              const ZJ = JJ.getHasAlpha(),
                cJ = JJ.getNumImages(),
                eJ = [];
              for (let sJ = 0; sJ < cJ; sJ++) {
                const ZJ = {
                    levels: []
                  },
                  cJ = JJ.getNumLevels(sJ);
                for (let eJ = 0; eJ < cJ; eJ++) {
                  const cJ = {
                    width: JJ.getImageWidth(sJ, eJ),
                    height: JJ.getImageHeight(sJ, eJ)
                  };
                  ZJ.levels.push(cJ)
                }
                eJ.push(ZJ)
              }
              return {
                hasAlpha: ZJ,
                images: eJ
              }
            }(RJ);
          let tJ = hJ.data.ignoreSupportedFormats ? null : function(FJ, iJ) {
              let hJ = null;
              FJ.supportedCompressionFormats && (hJ = FJ.supportedCompressionFormats.astc ? PJ : FJ.supportedCompressionFormats.bc7 ? sJ : FJ.supportedCompressionFormats.s3tc ? iJ.hasAlpha ? eJ : cJ : FJ.supportedCompressionFormats.pvrtc ? iJ.hasAlpha ? WJ : nJ : FJ.supportedCompressionFormats.etc2 ? ZJ : FJ.supportedCompressionFormats.etc1 ? JJ : xJ);
              return hJ
            }(hJ.data.config, CJ),
            gJ = !1;
          null === tJ && (gJ = !0, tJ = CJ.hasAlpha ? eJ : cJ);
          let pJ = !0;
          RJ.startTranscoding() || (pJ = !1);
          const qJ = [];
          for (let JJ = 0; JJ < CJ.images.length && pJ; JJ++) {
            const ZJ = CJ.images[JJ];
            if (void 0 === FJ.loadSingleImage || FJ.loadSingleImage === JJ) {
              let cJ = ZJ.levels.length;
              !1 === FJ.loadMipmapLevels && (cJ = 1);
              for (let eJ = 0; eJ < cJ; eJ++) {
                const cJ = ZJ.levels[eJ],
                  sJ = iJ(RJ, JJ, eJ, tJ, gJ);
                if (!sJ) {
                  pJ = !1;
                  break
                }
                cJ.transcodedPixels = sJ, qJ.push(cJ.transcodedPixels.buffer)
              }
            }
          }
          RJ.close(), RJ.delete(), gJ && (tJ = -1), pJ ? postMessage({
            action: "transcode",
            success: pJ,
            id: hJ.data.id,
            fileInfo: CJ,
            format: tJ
          }, qJ) : postMessage({
            action: "transcode",
            success: pJ,
            id: hJ.data.id
          })
        }
      }
    }! function(JJ) {
      JJ[JJ.cTFETC1 = 0] = "cTFETC1", JJ[JJ.cTFETC2 = 1] = "cTFETC2", JJ[JJ.cTFBC1 = 2] = "cTFBC1", JJ[JJ.cTFBC3 = 3] = "cTFBC3", JJ[JJ.cTFBC4 = 4] = "cTFBC4", JJ[JJ.cTFBC5 = 5] = "cTFBC5", JJ[JJ.cTFBC7 = 6] = "cTFBC7", JJ[JJ.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", JJ[JJ.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", JJ[JJ.cTFASTC_4x4 = 10] = "cTFASTC_4x4", JJ[JJ.cTFATC_RGB = 11] = "cTFATC_RGB", JJ[JJ.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", JJ[JJ.cTFRGBA32 = 13] = "cTFRGBA32", JJ[JJ.cTFRGB565 = 14] = "cTFRGB565", JJ[JJ.cTFBGR565 = 15] = "cTFBGR565", JJ[JJ.cTFRGBA4444 = 16] = "cTFRGBA4444", JJ[JJ.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", JJ[JJ.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", JJ[JJ.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", JJ[JJ.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", JJ[JJ.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(eJ || (eJ = {}));
    const FJ = {
      JSModuleURL: `${sJ.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${sJ.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let iJ = null,
      hJ = null,
      SJ = 0;
    const RJ = async () => (iJ || (iJ = new Promise(((JJ, ZJ) => {
      hJ ? JJ(hJ) : sJ.h.LoadFileAsync(sJ.h.GetBabylonScriptURL(FJ.WasmModuleURL)).then((cJ => {
        if ("function" !== typeof URL) return ZJ("Basis transcoder requires an environment with a URL constructor");
        const eJ = URL.createObjectURL(new Blob([`(${xJ})()`], {
          type: "application/javascript"
        }));
        hJ = new Worker(eJ), async function(JJ, ZJ, cJ) {
          return await new Promise(((eJ, nJ) => {
            const WJ = ZJ => {
              "init" === ZJ.data.action ? (JJ.removeEventListener("message", WJ), eJ(JJ)) : "error" === ZJ.data.action && nJ(ZJ.data.error || "error initializing worker")
            };
            JJ.addEventListener("message", WJ), JJ.postMessage({
              action: "init",
              url: cJ ? sJ.h.GetBabylonScriptURL(cJ) : void 0,
              wasmBinary: ZJ
            }, [ZJ])
          }))
        }(hJ, cJ, FJ.JSModuleURL).then(JJ, ZJ)
      })).catch(ZJ)
    }))), await iJ), CJ = async (JJ, ZJ) => {
      const cJ = JJ instanceof ArrayBuffer ? new Uint8Array(JJ) : JJ;
      return await new Promise(((JJ, eJ) => {
        RJ().then((() => {
          const sJ = SJ++,
            nJ = ZJ => {
              "transcode" === ZJ.data.action && ZJ.data.id === sJ && (hJ.removeEventListener("message", nJ), ZJ.data.success ? JJ(ZJ.data) : eJ("Transcode is not supported on this device"))
            };
          hJ.addEventListener("message", nJ);
          const WJ = new Uint8Array(cJ.byteLength);
          WJ.set(new Uint8Array(cJ.buffer, cJ.byteOffset, cJ.byteLength)), hJ.postMessage({
            action: "transcode",
            id: sJ,
            imageData: WJ,
            config: ZJ,
            ignoreSupportedFormats: false
          }, [WJ.buffer])
        }), (JJ => {
          eJ(JJ)
        }))
      }))
    }, tJ = (JJ, ZJ) => {
      let cJ = ZJ._gl?.TEXTURE_2D;
      JJ.isCube && (cJ = ZJ._gl?.TEXTURE_CUBE_MAP), ZJ._bindTextureDirectly(cJ, JJ, !0)
    }, gJ = (JJ, ZJ) => {
      const cJ = JJ.TC();
      for (let sJ = 0; sJ < ZJ.fileInfo.images.length; sJ++) {
        const xJ = ZJ.fileInfo.images[sJ].levels[0];
        if (JJ._invertVScale = JJ.invertY, -1 === ZJ.format || ZJ.format === eJ.cTFRGB565)
          if (JJ.type = 10, JJ.format = 4, !cJ._features.basisNeedsPOT || Math.log2(xJ.width) % 1 === 0 && Math.log2(xJ.height) % 1 === 0) JJ._invertVScale = !JJ.invertY, JJ.width = xJ.width + 3 & -4, JJ.height = xJ.height + 3 & -4, JJ.samplingMode = 2, tJ(JJ, cJ), cJ._uploadDataToTextureDirectly(JJ, new Uint16Array(xJ.transcodedPixels.buffer), sJ, 0, 4, !0);
          else {
            const ZJ = new PJ.d(cJ, 2);
            JJ._invertVScale = JJ.invertY, ZJ.type = 10, ZJ.format = 4, ZJ.width = xJ.width + 3 & -4, ZJ.height = xJ.height + 3 & -4, tJ(ZJ, cJ), cJ._uploadDataToTextureDirectly(ZJ, new Uint16Array(xJ.transcodedPixels.buffer), sJ, 0, 4, !0), cJ._rescaleTexture(ZJ, JJ, cJ.scenes[0], cJ._getInternalFormat(4), (() => {
              cJ._releaseTexture(ZJ), tJ(JJ, cJ)
            }))
          }
        else {
          JJ.width = xJ.width, JJ.height = xJ.height, JJ.generateMipMaps = ZJ.fileInfo.images[sJ].levels.length > 1;
          const eJ = pJ.GetInternalFormatFromBasisFormat(ZJ.format, cJ);
          JJ.format = eJ, tJ(JJ, cJ);
          const PJ = ZJ.fileInfo.images[sJ].levels;
          for (let ZJ = 0; ZJ < PJ.length; ZJ++) {
            const nJ = PJ[ZJ];
            cJ._uploadCompressedDataToTextureDirectly(JJ, eJ, nJ.width, nJ.height, nJ.transcodedPixels, sJ, ZJ)
          }!cJ._features.basisNeedsPOT || Math.log2(JJ.width) % 1 === 0 && Math.log2(JJ.height) % 1 === 0 || (nJ.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), JJ._cachedWrapU = WJ.f.CLAMP_ADDRESSMODE, JJ._cachedWrapV = WJ.f.CLAMP_ADDRESSMODE)
        }
      }
    }, pJ = {
      JSModuleURL: FJ.JSModuleURL,
      WasmModuleURL: FJ.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (JJ, ZJ) => {
        let cJ;
        switch (JJ) {
          case eJ.cTFETC1:
            cJ = 36196;
            break;
          case eJ.cTFBC1:
            cJ = 33776;
            break;
          case eJ.cTFBC4:
            cJ = 33779;
            break;
          case eJ.cTFASTC_4x4:
            cJ = 37808;
            break;
          case eJ.cTFETC2:
            cJ = 37496;
            break;
          case eJ.cTFBC7:
            cJ = 36492
        }
        if (void 0 === cJ) throw "The chosen Basis transcoder format is not currently supported";
        return cJ
      },
      TranscodeAsync: CJ,
      LoadTextureFromTranscodeResult: gJ
    };
    class qJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(JJ, ZJ, cJ, eJ, nJ) {
        if (Array.isArray(JJ)) return;
        const WJ = ZJ.TC().getCaps(),
          PJ = {
            supportedCompressionFormats: {
              etc1: !!WJ.etc1,
              s3tc: !!WJ.s3tc,
              pvrtc: !!WJ.pvrtc,
              etc2: !!WJ.etc2,
              astc: !!WJ.astc,
              bc7: !!WJ.bptc
            }
          };
        CJ(JJ, PJ).then((JJ => {
          const cJ = JJ.fileInfo.images[0].levels.length > 1 && ZJ.generateMipMaps;
          gJ(ZJ, JJ), ZJ.TC()._setCubeMapTextureParams(ZJ, cJ), ZJ.isReady = !0, ZJ.onLoadedObservable.notifyObservers(ZJ), ZJ.onLoadedObservable.clear(), eJ && eJ()
        })).catch((JJ => {
          sJ.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ZJ.isReady = !0, nJ && nJ(JJ)
        }))
      }
      loadData(JJ, ZJ, cJ) {
        const eJ = ZJ.TC().getCaps(),
          nJ = {
            supportedCompressionFormats: {
              etc1: !!eJ.etc1,
              s3tc: !!eJ.s3tc,
              pvrtc: !!eJ.pvrtc,
              etc2: !!eJ.etc2,
              astc: !!eJ.astc,
              bc7: !!eJ.bptc
            }
          };
        CJ(JJ, nJ).then((JJ => {
          const eJ = JJ.fileInfo.images[0].levels[0],
            sJ = JJ.fileInfo.images[0].levels.length > 1 && ZJ.generateMipMaps;
          cJ(eJ.width, eJ.height, sJ, -1 !== JJ.format, (() => {
            gJ(ZJ, JJ)
          }))
        })).catch((JJ => {
          sJ.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), sJ.h.Warn(`Failed to transcode Basis file: ${JJ}`), cJ(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);