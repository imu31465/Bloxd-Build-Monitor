export const id = 350;
export const ids = [350];
export const modules = {
  53938: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _BasisTextureLoader: () => AT
    });
    var dT, yT = NT(41408),
      rT = NT(41165),
      xT = NT(43285),
      YT = NT(41136);

    function GT() {
      const TT = 0,
        wT = 1,
        NT = 2,
        dT = 3,
        yT = 6,
        rT = 8,
        xT = 9,
        YT = 10,
        GT = 14;
      let oT = null;

      function VT(TT, wT, NT, dT, yT) {
        const rT = TT.getImageTranscodedSizeInBytes(wT, NT, dT);
        let xT = new Uint8Array(rT);
        if (!TT.transcodeImage(xT, wT, NT, dT, 1, 0)) return null;
        if (yT) {
          xT = function(TT, wT, NT, dT) {
            const yT = new Uint16Array(4),
              rT = new Uint16Array(NT * dT),
              xT = NT / 4,
              YT = dT / 4;
            for (let GT = 0; GT < YT; GT++)
              for (let dT = 0; dT < xT; dT++) {
                const YT = wT + 8 * (GT * xT + dT);
                yT[0] = TT[YT] | TT[YT + 1] << 8, yT[1] = TT[YT + 2] | TT[YT + 3] << 8, yT[2] = (2 * (31 & yT[0]) + 1 * (31 & yT[1])) / 3 | (2 * (2016 & yT[0]) + 1 * (2016 & yT[1])) / 3 & 2016 | (2 * (63488 & yT[0]) + 1 * (63488 & yT[1])) / 3 & 63488, yT[3] = (2 * (31 & yT[1]) + 1 * (31 & yT[0])) / 3 | (2 * (2016 & yT[1]) + 1 * (2016 & yT[0])) / 3 & 2016 | (2 * (63488 & yT[1]) + 1 * (63488 & yT[0])) / 3 & 63488;
                for (let wT = 0; wT < 4; wT++) {
                  const xT = TT[YT + 4 + wT];
                  let oT = (4 * GT + wT) * NT + 4 * dT;
                  rT[oT++] = yT[3 & xT], rT[oT++] = yT[xT >> 2 & 3], rT[oT++] = yT[xT >> 4 & 3], rT[oT] = yT[xT >> 6 & 3]
                }
              }
            return rT
          }(xT, 0, TT.getImageWidth(wT, NT) + 3 & -4, TT.getImageHeight(wT, NT) + 3 & -4)
        }
        return xT
      }
      onmessage = hT => {
        if ("init" === hT.data.action) {
          if (hT.data.url) try {
            importScripts(hT.data.url)
          } catch (mT) {
            postMessage({
              action: "error",
              error: mT
            })
          }
          oT || (oT = BASIS({
            wasmBinary: hT.data.wasmBinary
          })), null !== oT && oT.then((TT => {
            BASIS = TT, TT.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === hT.data.action) {
          const oT = hT.data.config,
            mT = hT.data.imageData,
            WT = new BASIS.BasisFile(mT),
            BT = function(TT) {
              const wT = TT.getHasAlpha(),
                NT = TT.getNumImages(),
                dT = [];
              for (let yT = 0; yT < NT; yT++) {
                const wT = {
                    levels: []
                  },
                  NT = TT.getNumLevels(yT);
                for (let dT = 0; dT < NT; dT++) {
                  const NT = {
                    width: TT.getImageWidth(yT, dT),
                    height: TT.getImageHeight(yT, dT)
                  };
                  wT.levels.push(NT)
                }
                dT.push(wT)
              }
              return {
                hasAlpha: wT,
                images: dT
              }
            }(WT);
          let FT = hT.data.ignoreSupportedFormats ? null : function(oT, VT) {
              let hT = null;
              oT.supportedCompressionFormats && (hT = oT.supportedCompressionFormats.astc ? YT : oT.supportedCompressionFormats.bc7 ? yT : oT.supportedCompressionFormats.s3tc ? VT.hasAlpha ? dT : NT : oT.supportedCompressionFormats.pvrtc ? VT.hasAlpha ? xT : rT : oT.supportedCompressionFormats.etc2 ? wT : oT.supportedCompressionFormats.etc1 ? TT : GT);
              return hT
            }(hT.data.config, BT),
            RT = !1;
          null === FT && (RT = !0, FT = BT.hasAlpha ? dT : NT);
          let ST = !0;
          WT.startTranscoding() || (ST = !1);
          const AT = [];
          for (let TT = 0; TT < BT.images.length && ST; TT++) {
            const wT = BT.images[TT];
            if (void 0 === oT.loadSingleImage || oT.loadSingleImage === TT) {
              let NT = wT.levels.length;
              !1 === oT.loadMipmapLevels && (NT = 1);
              for (let dT = 0; dT < NT; dT++) {
                const NT = wT.levels[dT],
                  yT = VT(WT, TT, dT, FT, RT);
                if (!yT) {
                  ST = !1;
                  break
                }
                NT.transcodedPixels = yT, AT.push(NT.transcodedPixels.buffer)
              }
            }
          }
          WT.close(), WT.delete(), RT && (FT = -1), ST ? postMessage({
            action: "transcode",
            success: ST,
            id: hT.data.id,
            fileInfo: BT,
            format: FT
          }, AT) : postMessage({
            action: "transcode",
            success: ST,
            id: hT.data.id
          })
        }
      }
    }! function(TT) {
      TT[TT.cTFETC1 = 0] = "cTFETC1", TT[TT.cTFETC2 = 1] = "cTFETC2", TT[TT.cTFBC1 = 2] = "cTFBC1", TT[TT.cTFBC3 = 3] = "cTFBC3", TT[TT.cTFBC4 = 4] = "cTFBC4", TT[TT.cTFBC5 = 5] = "cTFBC5", TT[TT.cTFBC7 = 6] = "cTFBC7", TT[TT.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", TT[TT.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", TT[TT.cTFASTC_4x4 = 10] = "cTFASTC_4x4", TT[TT.cTFATC_RGB = 11] = "cTFATC_RGB", TT[TT.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", TT[TT.cTFRGBA32 = 13] = "cTFRGBA32", TT[TT.cTFRGB565 = 14] = "cTFRGB565", TT[TT.cTFBGR565 = 15] = "cTFBGR565", TT[TT.cTFRGBA4444 = 16] = "cTFRGBA4444", TT[TT.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", TT[TT.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", TT[TT.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", TT[TT.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", TT[TT.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(dT || (dT = {}));
    const oT = {
      JSModuleURL: `${yT.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${yT.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let VT = null,
      hT = null,
      mT = 0;
    const WT = async () => (VT || (VT = new Promise(((TT, wT) => {
      hT ? TT(hT) : yT.e.LoadFileAsync(yT.e.GetBabylonScriptURL(oT.WasmModuleURL)).then((NT => {
        if ("function" !== typeof URL) return wT("Basis transcoder requires an environment with a URL constructor");
        const dT = URL.createObjectURL(new Blob([`(${GT})()`], {
          type: "application/javascript"
        }));
        hT = new Worker(dT), async function(TT, wT, NT) {
          return await new Promise(((dT, rT) => {
            const xT = wT => {
              "init" === wT.data.action ? (TT.removeEventListener("message", xT), dT(TT)) : "error" === wT.data.action && rT(wT.data.error || "error initializing worker")
            };
            TT.addEventListener("message", xT), TT.postMessage({
              action: "init",
              url: NT ? yT.e.GetBabylonScriptURL(NT) : void 0,
              wasmBinary: wT
            }, [wT])
          }))
        }(hT, NT, oT.JSModuleURL).then(TT, wT)
      })).catch(wT)
    }))), await VT), BT = async (TT, wT) => {
      const NT = TT instanceof ArrayBuffer ? new Uint8Array(TT) : TT;
      return await new Promise(((TT, dT) => {
        WT().then((() => {
          const yT = mT++,
            rT = wT => {
              "transcode" === wT.data.action && wT.data.id === yT && (hT.removeEventListener("message", rT), wT.data.success ? TT(wT.data) : dT("Transcode is not supported on this device"))
            };
          hT.addEventListener("message", rT);
          const xT = new Uint8Array(NT.byteLength);
          xT.set(new Uint8Array(NT.buffer, NT.byteOffset, NT.byteLength)), hT.postMessage({
            action: "transcode",
            id: yT,
            imageData: xT,
            config: wT,
            ignoreSupportedFormats: false
          }, [xT.buffer])
        }), (TT => {
          dT(TT)
        }))
      }))
    }, FT = (TT, wT) => {
      let NT = wT._gl?.TEXTURE_2D;
      TT.isCube && (NT = wT._gl?.TEXTURE_CUBE_MAP), wT._bindTextureDirectly(NT, TT, !0)
    }, RT = (TT, wT) => {
      const NT = TT.bS();
      for (let yT = 0; yT < wT.fileInfo.images.length; yT++) {
        const GT = wT.fileInfo.images[yT].levels[0];
        if (TT._invertVScale = TT.invertY, -1 === wT.format || wT.format === dT.cTFRGB565)
          if (TT.type = 10, TT.format = 4, !NT._features.basisNeedsPOT || Math.log2(GT.width) % 1 === 0 && Math.log2(GT.height) % 1 === 0) TT._invertVScale = !TT.invertY, TT.width = GT.width + 3 & -4, TT.height = GT.height + 3 & -4, TT.samplingMode = 2, FT(TT, NT), NT._uploadDataToTextureDirectly(TT, new Uint16Array(GT.transcodedPixels.buffer), yT, 0, 4, !0);
          else {
            const wT = new YT.b(NT, 2);
            TT._invertVScale = TT.invertY, wT.type = 10, wT.format = 4, wT.width = GT.width + 3 & -4, wT.height = GT.height + 3 & -4, FT(wT, NT), NT._uploadDataToTextureDirectly(wT, new Uint16Array(GT.transcodedPixels.buffer), yT, 0, 4, !0), NT._rescaleTexture(wT, TT, NT.scenes[0], NT._getInternalFormat(4), (() => {
              NT._releaseTexture(wT), FT(TT, NT)
            }))
          }
        else {
          TT.width = GT.width, TT.height = GT.height, TT.generateMipMaps = wT.fileInfo.images[yT].levels.length > 1;
          const dT = ST.GetInternalFormatFromBasisFormat(wT.format, NT);
          TT.format = dT, FT(TT, NT);
          const YT = wT.fileInfo.images[yT].levels;
          for (let wT = 0; wT < YT.length; wT++) {
            const rT = YT[wT];
            NT._uploadCompressedDataToTextureDirectly(TT, dT, rT.width, rT.height, rT.transcodedPixels, yT, wT)
          }!NT._features.basisNeedsPOT || Math.log2(TT.width) % 1 === 0 && Math.log2(TT.height) % 1 === 0 || (rT.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), TT._cachedWrapU = xT.f.CLAMP_ADDRESSMODE, TT._cachedWrapV = xT.f.CLAMP_ADDRESSMODE)
        }
      }
    }, ST = {
      JSModuleURL: oT.JSModuleURL,
      WasmModuleURL: oT.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (TT, wT) => {
        let NT;
        switch (TT) {
          case dT.cTFETC1:
            NT = 36196;
            break;
          case dT.cTFBC1:
            NT = 33776;
            break;
          case dT.cTFBC4:
            NT = 33779;
            break;
          case dT.cTFASTC_4x4:
            NT = 37808;
            break;
          case dT.cTFETC2:
            NT = 37496;
            break;
          case dT.cTFBC7:
            NT = 36492
        }
        if (void 0 === NT) throw "The chosen Basis transcoder format is not currently supported";
        return NT
      },
      TranscodeAsync: BT,
      LoadTextureFromTranscodeResult: RT
    };
    class AT {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(TT, wT, NT, dT, rT) {
        if (Array.isArray(TT)) return;
        const xT = wT.bS().getCaps(),
          YT = {
            supportedCompressionFormats: {
              etc1: !!xT.etc1,
              s3tc: !!xT.s3tc,
              pvrtc: !!xT.pvrtc,
              etc2: !!xT.etc2,
              astc: !!xT.astc,
              bc7: !!xT.bptc
            }
          };
        BT(TT, YT).then((TT => {
          const NT = TT.fileInfo.images[0].levels.length > 1 && wT.generateMipMaps;
          RT(wT, TT), wT.bS()._setCubeMapTextureParams(wT, NT), wT.isReady = !0, wT.onLoadedObservable.notifyObservers(wT), wT.onLoadedObservable.clear(), dT && dT()
        })).catch((TT => {
          yT.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), wT.isReady = !0, rT && rT(TT)
        }))
      }
      loadData(TT, wT, NT) {
        const dT = wT.bS().getCaps(),
          rT = {
            supportedCompressionFormats: {
              etc1: !!dT.etc1,
              s3tc: !!dT.s3tc,
              pvrtc: !!dT.pvrtc,
              etc2: !!dT.etc2,
              astc: !!dT.astc,
              bc7: !!dT.bptc
            }
          };
        BT(TT, rT).then((TT => {
          const dT = TT.fileInfo.images[0].levels[0],
            yT = TT.fileInfo.images[0].levels.length > 1 && wT.generateMipMaps;
          NT(dT.width, dT.height, yT, -1 !== TT.format, (() => {
            RT(wT, TT)
          }))
        })).catch((TT => {
          yT.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), yT.e.Warn(`Failed to transcode Basis file: ${TT}`), NT(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);