export const id = 364;
export const ids = [364];
export const modules = {
  55009: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      _BasisTextureLoader: () => UO
    });
    var kO, LO = EO(42358),
      zO = EO(42079),
      nO = EO(44404),
      dO = EO(42048);

    function BO() {
      const OO = 0,
        yO = 1,
        EO = 2,
        kO = 3,
        LO = 6,
        zO = 8,
        nO = 9,
        dO = 10,
        BO = 14;
      let HO = null;

      function QO(OO, yO, EO, kO, LO) {
        const zO = OO.getImageTranscodedSizeInBytes(yO, EO, kO);
        let nO = new Uint8Array(zO);
        if (!OO.transcodeImage(nO, yO, EO, kO, 1, 0)) return null;
        if (LO) {
          nO = function(OO, yO, EO, kO) {
            const LO = new Uint16Array(4),
              zO = new Uint16Array(EO * kO),
              nO = EO / 4,
              dO = kO / 4;
            for (let BO = 0; BO < dO; BO++)
              for (let kO = 0; kO < nO; kO++) {
                const dO = yO + 8 * (BO * nO + kO);
                LO[0] = OO[dO] | OO[dO + 1] << 8, LO[1] = OO[dO + 2] | OO[dO + 3] << 8, LO[2] = (2 * (31 & LO[0]) + 1 * (31 & LO[1])) / 3 | (2 * (2016 & LO[0]) + 1 * (2016 & LO[1])) / 3 & 2016 | (2 * (63488 & LO[0]) + 1 * (63488 & LO[1])) / 3 & 63488, LO[3] = (2 * (31 & LO[1]) + 1 * (31 & LO[0])) / 3 | (2 * (2016 & LO[1]) + 1 * (2016 & LO[0])) / 3 & 2016 | (2 * (63488 & LO[1]) + 1 * (63488 & LO[0])) / 3 & 63488;
                for (let yO = 0; yO < 4; yO++) {
                  const nO = OO[dO + 4 + yO];
                  let HO = (4 * BO + yO) * EO + 4 * kO;
                  zO[HO++] = LO[3 & nO], zO[HO++] = LO[nO >> 2 & 3], zO[HO++] = LO[nO >> 4 & 3], zO[HO] = LO[nO >> 6 & 3]
                }
              }
            return zO
          }(nO, 0, OO.getImageWidth(yO, EO) + 3 & -4, OO.getImageHeight(yO, EO) + 3 & -4)
        }
        return nO
      }
      onmessage = hO => {
        if ("init" === hO.data.action) {
          if (hO.data.url) try {
            importScripts(hO.data.url)
          } catch (VO) {
            postMessage({
              action: "error",
              error: VO
            })
          }
          HO || (HO = BASIS({
            wasmBinary: hO.data.wasmBinary
          })), null !== HO && HO.then((OO => {
            BASIS = OO, OO.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === hO.data.action) {
          const HO = hO.data.config,
            VO = hO.data.imageData,
            tO = new BASIS.BasisFile(VO),
            gO = function(OO) {
              const yO = OO.getHasAlpha(),
                EO = OO.getNumImages(),
                kO = [];
              for (let LO = 0; LO < EO; LO++) {
                const yO = {
                    levels: []
                  },
                  EO = OO.getNumLevels(LO);
                for (let kO = 0; kO < EO; kO++) {
                  const EO = {
                    width: OO.getImageWidth(LO, kO),
                    height: OO.getImageHeight(LO, kO)
                  };
                  yO.levels.push(EO)
                }
                kO.push(yO)
              }
              return {
                hasAlpha: yO,
                images: kO
              }
            }(tO);
          let wO = hO.data.ignoreSupportedFormats ? null : function(HO, QO) {
              let hO = null;
              HO.supportedCompressionFormats && (hO = HO.supportedCompressionFormats.astc ? dO : HO.supportedCompressionFormats.bc7 ? LO : HO.supportedCompressionFormats.s3tc ? QO.hasAlpha ? kO : EO : HO.supportedCompressionFormats.pvrtc ? QO.hasAlpha ? nO : zO : HO.supportedCompressionFormats.etc2 ? yO : HO.supportedCompressionFormats.etc1 ? OO : BO);
              return hO
            }(hO.data.config, gO),
            bO = !1;
          null === wO && (bO = !0, wO = gO.hasAlpha ? kO : EO);
          let DO = !0;
          tO.startTranscoding() || (DO = !1);
          const UO = [];
          for (let OO = 0; OO < gO.images.length && DO; OO++) {
            const yO = gO.images[OO];
            if (void 0 === HO.loadSingleImage || HO.loadSingleImage === OO) {
              let EO = yO.levels.length;
              !1 === HO.loadMipmapLevels && (EO = 1);
              for (let kO = 0; kO < EO; kO++) {
                const EO = yO.levels[kO],
                  LO = QO(tO, OO, kO, wO, bO);
                if (!LO) {
                  DO = !1;
                  break
                }
                EO.transcodedPixels = LO, UO.push(EO.transcodedPixels.buffer)
              }
            }
          }
          tO.close(), tO.delete(), bO && (wO = -1), DO ? postMessage({
            action: "transcode",
            success: DO,
            id: hO.data.id,
            fileInfo: gO,
            format: wO
          }, UO) : postMessage({
            action: "transcode",
            success: DO,
            id: hO.data.id
          })
        }
      }
    }! function(OO) {
      OO[OO.cTFETC1 = 0] = "cTFETC1", OO[OO.cTFETC2 = 1] = "cTFETC2", OO[OO.cTFBC1 = 2] = "cTFBC1", OO[OO.cTFBC3 = 3] = "cTFBC3", OO[OO.cTFBC4 = 4] = "cTFBC4", OO[OO.cTFBC5 = 5] = "cTFBC5", OO[OO.cTFBC7 = 6] = "cTFBC7", OO[OO.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", OO[OO.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", OO[OO.cTFASTC_4x4 = 10] = "cTFASTC_4x4", OO[OO.cTFATC_RGB = 11] = "cTFATC_RGB", OO[OO.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", OO[OO.cTFRGBA32 = 13] = "cTFRGBA32", OO[OO.cTFRGB565 = 14] = "cTFRGB565", OO[OO.cTFBGR565 = 15] = "cTFBGR565", OO[OO.cTFRGBA4444 = 16] = "cTFRGBA4444", OO[OO.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", OO[OO.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", OO[OO.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", OO[OO.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", OO[OO.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(kO || (kO = {}));
    const HO = {
      JSModuleURL: `${LO.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${LO.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let QO = null,
      hO = null,
      VO = 0;
    const tO = async () => (QO || (QO = new Promise(((OO, yO) => {
      hO ? OO(hO) : LO.i.LoadFileAsync(LO.i.GetBabylonScriptURL(HO.WasmModuleURL)).then((EO => {
        if ("function" !== typeof URL) return yO("Basis transcoder requires an environment with a URL constructor");
        const kO = URL.createObjectURL(new Blob([`(${BO})()`], {
          type: "application/javascript"
        }));
        hO = new Worker(kO), async function(OO, yO, EO) {
          return await new Promise(((kO, zO) => {
            const nO = yO => {
              "init" === yO.data.action ? (OO.removeEventListener("message", nO), kO(OO)) : "error" === yO.data.action && zO(yO.data.error || "error initializing worker")
            };
            OO.addEventListener("message", nO), OO.postMessage({
              action: "init",
              url: EO ? LO.i.GetBabylonScriptURL(EO) : void 0,
              wasmBinary: yO
            }, [yO])
          }))
        }(hO, EO, HO.JSModuleURL).then(OO, yO)
      })).catch(yO)
    }))), await QO), gO = async (OO, yO) => {
      const EO = OO instanceof ArrayBuffer ? new Uint8Array(OO) : OO;
      return await new Promise(((OO, kO) => {
        tO().then((() => {
          const LO = VO++,
            zO = yO => {
              "transcode" === yO.data.action && yO.data.id === LO && (hO.removeEventListener("message", zO), yO.data.success ? OO(yO.data) : kO("Transcode is not supported on this device"))
            };
          hO.addEventListener("message", zO);
          const nO = new Uint8Array(EO.byteLength);
          nO.set(new Uint8Array(EO.buffer, EO.byteOffset, EO.byteLength)), hO.postMessage({
            action: "transcode",
            id: LO,
            imageData: nO,
            config: yO,
            ignoreSupportedFormats: false
          }, [nO.buffer])
        }), (OO => {
          kO(OO)
        }))
      }))
    }, wO = (OO, yO) => {
      let EO = yO._gl?.TEXTURE_2D;
      OO.isCube && (EO = yO._gl?.TEXTURE_CUBE_MAP), yO._bindTextureDirectly(EO, OO, !0)
    }, bO = (OO, yO) => {
      const EO = OO.IU();
      for (let LO = 0; LO < yO.fileInfo.images.length; LO++) {
        const BO = yO.fileInfo.images[LO].levels[0];
        if (OO._invertVScale = OO.invertY, -1 === yO.format || yO.format === kO.cTFRGB565)
          if (OO.type = 10, OO.format = 4, !EO._features.basisNeedsPOT || Math.log2(BO.width) % 1 === 0 && Math.log2(BO.height) % 1 === 0) OO._invertVScale = !OO.invertY, OO.width = BO.width + 3 & -4, OO.height = BO.height + 3 & -4, OO.samplingMode = 2, wO(OO, EO), EO._uploadDataToTextureDirectly(OO, new Uint16Array(BO.transcodedPixels.buffer), LO, 0, 4, !0);
          else {
            const yO = new dO.e(EO, 2);
            OO._invertVScale = OO.invertY, yO.type = 10, yO.format = 4, yO.width = BO.width + 3 & -4, yO.height = BO.height + 3 & -4, wO(yO, EO), EO._uploadDataToTextureDirectly(yO, new Uint16Array(BO.transcodedPixels.buffer), LO, 0, 4, !0), EO._rescaleTexture(yO, OO, EO.scenes[0], EO._getInternalFormat(4), (() => {
              EO._releaseTexture(yO), wO(OO, EO)
            }))
          }
        else {
          OO.width = BO.width, OO.height = BO.height, OO.generateMipMaps = yO.fileInfo.images[LO].levels.length > 1;
          const kO = DO.GetInternalFormatFromBasisFormat(yO.format, EO);
          OO.format = kO, wO(OO, EO);
          const dO = yO.fileInfo.images[LO].levels;
          for (let yO = 0; yO < dO.length; yO++) {
            const zO = dO[yO];
            EO._uploadCompressedDataToTextureDirectly(OO, kO, zO.width, zO.height, zO.transcodedPixels, LO, yO)
          }!EO._features.basisNeedsPOT || Math.log2(OO.width) % 1 === 0 && Math.log2(OO.height) % 1 === 0 || (zO.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), OO._cachedWrapU = nO.g.CLAMP_ADDRESSMODE, OO._cachedWrapV = nO.g.CLAMP_ADDRESSMODE)
        }
      }
    }, DO = {
      JSModuleURL: HO.JSModuleURL,
      WasmModuleURL: HO.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (OO, yO) => {
        let EO;
        switch (OO) {
          case kO.cTFETC1:
            EO = 36196;
            break;
          case kO.cTFBC1:
            EO = 33776;
            break;
          case kO.cTFBC4:
            EO = 33779;
            break;
          case kO.cTFASTC_4x4:
            EO = 37808;
            break;
          case kO.cTFETC2:
            EO = 37496;
            break;
          case kO.cTFBC7:
            EO = 36492
        }
        if (void 0 === EO) throw "The chosen Basis transcoder format is not currently supported";
        return EO
      },
      TranscodeAsync: gO,
      LoadTextureFromTranscodeResult: bO
    };
    class UO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(OO, yO, EO, kO, zO) {
        if (Array.isArray(OO)) return;
        const nO = yO.IU().getCaps(),
          dO = {
            supportedCompressionFormats: {
              etc1: !!nO.etc1,
              s3tc: !!nO.s3tc,
              pvrtc: !!nO.pvrtc,
              etc2: !!nO.etc2,
              astc: !!nO.astc,
              bc7: !!nO.bptc
            }
          };
        gO(OO, dO).then((OO => {
          const EO = OO.fileInfo.images[0].levels.length > 1 && yO.generateMipMaps;
          bO(yO, OO), yO.IU()._setCubeMapTextureParams(yO, EO), yO.isReady = !0, yO.onLoadedObservable.notifyObservers(yO), yO.onLoadedObservable.clear(), kO && kO()
        })).catch((OO => {
          LO.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), yO.isReady = !0, zO && zO(OO)
        }))
      }
      loadData(OO, yO, EO) {
        const kO = yO.IU().getCaps(),
          zO = {
            supportedCompressionFormats: {
              etc1: !!kO.etc1,
              s3tc: !!kO.s3tc,
              pvrtc: !!kO.pvrtc,
              etc2: !!kO.etc2,
              astc: !!kO.astc,
              bc7: !!kO.bptc
            }
          };
        gO(OO, zO).then((OO => {
          const kO = OO.fileInfo.images[0].levels[0],
            LO = OO.fileInfo.images[0].levels.length > 1 && yO.generateMipMaps;
          EO(kO.width, kO.height, LO, -1 !== OO.format, (() => {
            bO(yO, OO)
          }))
        })).catch((OO => {
          LO.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), LO.i.Warn(`Failed to transcode Basis file: ${OO}`), EO(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);