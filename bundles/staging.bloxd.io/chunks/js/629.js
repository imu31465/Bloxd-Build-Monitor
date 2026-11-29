export const id = 629;
export const ids = [629];
export const modules = {
  54180: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _BasisTextureLoader: () => QX
    });
    var fX, aX = CX(42064),
      nX = CX(40278),
      AX = CX(42447),
      oX = CX(41806);

    function iX() {
      const XX = 0,
        RX = 1,
        CX = 2,
        fX = 3,
        aX = 6,
        nX = 8,
        AX = 9,
        oX = 10,
        iX = 14;
      let LX = null;

      function cX(XX, RX, CX, fX, aX) {
        const nX = XX.getImageTranscodedSizeInBytes(RX, CX, fX);
        let AX = new Uint8Array(nX);
        if (!XX.transcodeImage(AX, RX, CX, fX, 1, 0)) return null;
        if (aX) {
          AX = function(XX, RX, CX, fX) {
            const aX = new Uint16Array(4),
              nX = new Uint16Array(CX * fX),
              AX = CX / 4,
              oX = fX / 4;
            for (let iX = 0; iX < oX; iX++)
              for (let fX = 0; fX < AX; fX++) {
                const oX = RX + 8 * (iX * AX + fX);
                aX[0] = XX[oX] | XX[oX + 1] << 8, aX[1] = XX[oX + 2] | XX[oX + 3] << 8, aX[2] = (2 * (31 & aX[0]) + 1 * (31 & aX[1])) / 3 | (2 * (2016 & aX[0]) + 1 * (2016 & aX[1])) / 3 & 2016 | (2 * (63488 & aX[0]) + 1 * (63488 & aX[1])) / 3 & 63488, aX[3] = (2 * (31 & aX[1]) + 1 * (31 & aX[0])) / 3 | (2 * (2016 & aX[1]) + 1 * (2016 & aX[0])) / 3 & 2016 | (2 * (63488 & aX[1]) + 1 * (63488 & aX[0])) / 3 & 63488;
                for (let RX = 0; RX < 4; RX++) {
                  const AX = XX[oX + 4 + RX];
                  let LX = (4 * iX + RX) * CX + 4 * fX;
                  nX[LX++] = aX[3 & AX], nX[LX++] = aX[AX >> 2 & 3], nX[LX++] = aX[AX >> 4 & 3], nX[LX] = aX[AX >> 6 & 3]
                }
              }
            return nX
          }(AX, 0, XX.getImageWidth(RX, CX) + 3 & -4, XX.getImageHeight(RX, CX) + 3 & -4)
        }
        return AX
      }
      onmessage = dX => {
        if ("init" === dX.data.action) {
          if (dX.data.url) try {
            importScripts(dX.data.url)
          } catch (hX) {
            postMessage({
              action: "error",
              error: hX
            })
          }
          LX || (LX = BASIS({
            wasmBinary: dX.data.wasmBinary
          })), null !== LX && LX.then((XX => {
            BASIS = XX, XX.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === dX.data.action) {
          const LX = dX.data.config,
            hX = dX.data.imageData,
            PX = new BASIS.BasisFile(hX),
            GX = function(XX) {
              const RX = XX.getHasAlpha(),
                CX = XX.getNumImages(),
                fX = [];
              for (let aX = 0; aX < CX; aX++) {
                const RX = {
                    levels: []
                  },
                  CX = XX.getNumLevels(aX);
                for (let fX = 0; fX < CX; fX++) {
                  const CX = {
                    width: XX.getImageWidth(aX, fX),
                    height: XX.getImageHeight(aX, fX)
                  };
                  RX.levels.push(CX)
                }
                fX.push(RX)
              }
              return {
                hasAlpha: RX,
                images: fX
              }
            }(PX);
          let NX = dX.data.ignoreSupportedFormats ? null : function(LX, cX) {
              let dX = null;
              LX.supportedCompressionFormats && (dX = LX.supportedCompressionFormats.astc ? oX : LX.supportedCompressionFormats.bc7 ? aX : LX.supportedCompressionFormats.s3tc ? cX.hasAlpha ? fX : CX : LX.supportedCompressionFormats.pvrtc ? cX.hasAlpha ? AX : nX : LX.supportedCompressionFormats.etc2 ? RX : LX.supportedCompressionFormats.etc1 ? XX : iX);
              return dX
            }(dX.data.config, GX),
            eX = !1;
          null === NX && (eX = !0, NX = GX.hasAlpha ? fX : CX);
          let bX = !0;
          PX.startTranscoding() || (bX = !1);
          const QX = [];
          for (let XX = 0; XX < GX.images.length && bX; XX++) {
            const RX = GX.images[XX];
            if (void 0 === LX.loadSingleImage || LX.loadSingleImage === XX) {
              let CX = RX.levels.length;
              !1 === LX.loadMipmapLevels && (CX = 1);
              for (let fX = 0; fX < CX; fX++) {
                const CX = RX.levels[fX],
                  aX = cX(PX, XX, fX, NX, eX);
                if (!aX) {
                  bX = !1;
                  break
                }
                CX.transcodedPixels = aX, QX.push(CX.transcodedPixels.buffer)
              }
            }
          }
          PX.close(), PX.delete(), eX && (NX = -1), bX ? postMessage({
            action: "transcode",
            success: bX,
            id: dX.data.id,
            fileInfo: GX,
            format: NX
          }, QX) : postMessage({
            action: "transcode",
            success: bX,
            id: dX.data.id
          })
        }
      }
    }! function(XX) {
      XX[XX.cTFETC1 = 0] = "cTFETC1", XX[XX.cTFETC2 = 1] = "cTFETC2", XX[XX.cTFBC1 = 2] = "cTFBC1", XX[XX.cTFBC3 = 3] = "cTFBC3", XX[XX.cTFBC4 = 4] = "cTFBC4", XX[XX.cTFBC5 = 5] = "cTFBC5", XX[XX.cTFBC7 = 6] = "cTFBC7", XX[XX.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", XX[XX.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", XX[XX.cTFASTC_4x4 = 10] = "cTFASTC_4x4", XX[XX.cTFATC_RGB = 11] = "cTFATC_RGB", XX[XX.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", XX[XX.cTFRGBA32 = 13] = "cTFRGBA32", XX[XX.cTFRGB565 = 14] = "cTFRGB565", XX[XX.cTFBGR565 = 15] = "cTFBGR565", XX[XX.cTFRGBA4444 = 16] = "cTFRGBA4444", XX[XX.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", XX[XX.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", XX[XX.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", XX[XX.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", XX[XX.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(fX || (fX = {}));
    const LX = {
      JSModuleURL: `${aX.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${aX.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let cX = null,
      dX = null,
      hX = 0;
    const PX = async () => (cX || (cX = new Promise(((XX, RX) => {
      dX ? XX(dX) : aX.h.LoadFileAsync(aX.h.GetBabylonScriptURL(LX.WasmModuleURL)).then((CX => {
        if ("function" !== typeof URL) return RX("Basis transcoder requires an environment with a URL constructor");
        const fX = URL.createObjectURL(new Blob([`(${iX})()`], {
          type: "application/javascript"
        }));
        dX = new Worker(fX), async function(XX, RX, CX) {
          return await new Promise(((fX, nX) => {
            const AX = RX => {
              "init" === RX.data.action ? (XX.removeEventListener("message", AX), fX(XX)) : "error" === RX.data.action && nX(RX.data.error || "error initializing worker")
            };
            XX.addEventListener("message", AX), XX.postMessage({
              action: "init",
              url: CX ? aX.h.GetBabylonScriptURL(CX) : void 0,
              wasmBinary: RX
            }, [RX])
          }))
        }(dX, CX, LX.JSModuleURL).then(XX, RX)
      })).catch(RX)
    }))), await cX), GX = async (XX, RX) => {
      const CX = XX instanceof ArrayBuffer ? new Uint8Array(XX) : XX;
      return await new Promise(((XX, fX) => {
        PX().then((() => {
          const aX = hX++,
            nX = RX => {
              "transcode" === RX.data.action && RX.data.id === aX && (dX.removeEventListener("message", nX), RX.data.success ? XX(RX.data) : fX("Transcode is not supported on this device"))
            };
          dX.addEventListener("message", nX);
          const AX = new Uint8Array(CX.byteLength);
          AX.set(new Uint8Array(CX.buffer, CX.byteOffset, CX.byteLength)), dX.postMessage({
            action: "transcode",
            id: aX,
            imageData: AX,
            config: RX,
            ignoreSupportedFormats: false
          }, [AX.buffer])
        }), (XX => {
          fX(XX)
        }))
      }))
    }, NX = (XX, RX) => {
      let CX = RX._gl?.TEXTURE_2D;
      XX.isCube && (CX = RX._gl?.TEXTURE_CUBE_MAP), RX._bindTextureDirectly(CX, XX, !0)
    }, eX = (XX, RX) => {
      const CX = XX.gG();
      for (let aX = 0; aX < RX.fileInfo.images.length; aX++) {
        const iX = RX.fileInfo.images[aX].levels[0];
        if (XX._invertVScale = XX.invertY, -1 === RX.format || RX.format === fX.cTFRGB565)
          if (XX.type = 10, XX.format = 4, !CX._features.basisNeedsPOT || Math.log2(iX.width) % 1 === 0 && Math.log2(iX.height) % 1 === 0) XX._invertVScale = !XX.invertY, XX.width = iX.width + 3 & -4, XX.height = iX.height + 3 & -4, XX.samplingMode = 2, NX(XX, CX), CX._uploadDataToTextureDirectly(XX, new Uint16Array(iX.transcodedPixels.buffer), aX, 0, 4, !0);
          else {
            const RX = new oX.b(CX, 2);
            XX._invertVScale = XX.invertY, RX.type = 10, RX.format = 4, RX.width = iX.width + 3 & -4, RX.height = iX.height + 3 & -4, NX(RX, CX), CX._uploadDataToTextureDirectly(RX, new Uint16Array(iX.transcodedPixels.buffer), aX, 0, 4, !0), CX._rescaleTexture(RX, XX, CX.scenes[0], CX._getInternalFormat(4), (() => {
              CX._releaseTexture(RX), NX(XX, CX)
            }))
          }
        else {
          XX.width = iX.width, XX.height = iX.height, XX.generateMipMaps = RX.fileInfo.images[aX].levels.length > 1;
          const fX = bX.GetInternalFormatFromBasisFormat(RX.format, CX);
          XX.format = fX, NX(XX, CX);
          const oX = RX.fileInfo.images[aX].levels;
          for (let RX = 0; RX < oX.length; RX++) {
            const nX = oX[RX];
            CX._uploadCompressedDataToTextureDirectly(XX, fX, nX.width, nX.height, nX.transcodedPixels, aX, RX)
          }!CX._features.basisNeedsPOT || Math.log2(XX.width) % 1 === 0 && Math.log2(XX.height) % 1 === 0 || (nX.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), XX._cachedWrapU = AX.e.CLAMP_ADDRESSMODE, XX._cachedWrapV = AX.e.CLAMP_ADDRESSMODE)
        }
      }
    }, bX = {
      JSModuleURL: LX.JSModuleURL,
      WasmModuleURL: LX.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (XX, RX) => {
        let CX;
        switch (XX) {
          case fX.cTFETC1:
            CX = 36196;
            break;
          case fX.cTFBC1:
            CX = 33776;
            break;
          case fX.cTFBC4:
            CX = 33779;
            break;
          case fX.cTFASTC_4x4:
            CX = 37808;
            break;
          case fX.cTFETC2:
            CX = 37496;
            break;
          case fX.cTFBC7:
            CX = 36492
        }
        if (void 0 === CX) throw "The chosen Basis transcoder format is not currently supported";
        return CX
      },
      TranscodeAsync: GX,
      LoadTextureFromTranscodeResult: eX
    };
    class QX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(XX, RX, CX, fX, nX) {
        if (Array.isArray(XX)) return;
        const AX = RX.gG().getCaps(),
          oX = {
            supportedCompressionFormats: {
              etc1: !!AX.etc1,
              s3tc: !!AX.s3tc,
              pvrtc: !!AX.pvrtc,
              etc2: !!AX.etc2,
              astc: !!AX.astc,
              bc7: !!AX.bptc
            }
          };
        GX(XX, oX).then((XX => {
          const CX = XX.fileInfo.images[0].levels.length > 1 && RX.generateMipMaps;
          eX(RX, XX), RX.gG()._setCubeMapTextureParams(RX, CX), RX.isReady = !0, RX.onLoadedObservable.notifyObservers(RX), RX.onLoadedObservable.clear(), fX && fX()
        })).catch((XX => {
          aX.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), RX.isReady = !0, nX && nX(XX)
        }))
      }
      loadData(XX, RX, CX) {
        const fX = RX.gG().getCaps(),
          nX = {
            supportedCompressionFormats: {
              etc1: !!fX.etc1,
              s3tc: !!fX.s3tc,
              pvrtc: !!fX.pvrtc,
              etc2: !!fX.etc2,
              astc: !!fX.astc,
              bc7: !!fX.bptc
            }
          };
        GX(XX, nX).then((XX => {
          const fX = XX.fileInfo.images[0].levels[0],
            aX = XX.fileInfo.images[0].levels.length > 1 && RX.generateMipMaps;
          CX(fX.width, fX.height, aX, -1 !== XX.format, (() => {
            eX(RX, XX)
          }))
        })).catch((XX => {
          aX.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), aX.h.Warn(`Failed to transcode Basis file: ${XX}`), CX(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);