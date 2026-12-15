export const id = 377;
export const ids = [377];
export const modules = {
  56036: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _BasisTextureLoader: () => BD
    });
    var kD, sD = FD(43397),
      UD = FD(43127),
      xD = FD(45703),
      dD = FD(43105);

    function uD() {
      const DD = 0,
        JD = 1,
        FD = 2,
        kD = 3,
        sD = 6,
        UD = 8,
        xD = 9,
        dD = 10,
        uD = 14;
      let pD = null;

      function zD(DD, JD, FD, kD, sD) {
        const UD = DD.getImageTranscodedSizeInBytes(JD, FD, kD);
        let xD = new Uint8Array(UD);
        if (!DD.transcodeImage(xD, JD, FD, kD, 1, 0)) return null;
        if (sD) {
          xD = function(DD, JD, FD, kD) {
            const sD = new Uint16Array(4),
              UD = new Uint16Array(FD * kD),
              xD = FD / 4,
              dD = kD / 4;
            for (let uD = 0; uD < dD; uD++)
              for (let kD = 0; kD < xD; kD++) {
                const dD = JD + 8 * (uD * xD + kD);
                sD[0] = DD[dD] | DD[dD + 1] << 8, sD[1] = DD[dD + 2] | DD[dD + 3] << 8, sD[2] = (2 * (31 & sD[0]) + 1 * (31 & sD[1])) / 3 | (2 * (2016 & sD[0]) + 1 * (2016 & sD[1])) / 3 & 2016 | (2 * (63488 & sD[0]) + 1 * (63488 & sD[1])) / 3 & 63488, sD[3] = (2 * (31 & sD[1]) + 1 * (31 & sD[0])) / 3 | (2 * (2016 & sD[1]) + 1 * (2016 & sD[0])) / 3 & 2016 | (2 * (63488 & sD[1]) + 1 * (63488 & sD[0])) / 3 & 63488;
                for (let JD = 0; JD < 4; JD++) {
                  const xD = DD[dD + 4 + JD];
                  let pD = (4 * uD + JD) * FD + 4 * kD;
                  UD[pD++] = sD[3 & xD], UD[pD++] = sD[xD >> 2 & 3], UD[pD++] = sD[xD >> 4 & 3], UD[pD] = sD[xD >> 6 & 3]
                }
              }
            return UD
          }(xD, 0, DD.getImageWidth(JD, FD) + 3 & -4, DD.getImageHeight(JD, FD) + 3 & -4)
        }
        return xD
      }
      onmessage = jD => {
        if ("init" === jD.data.action) {
          if (jD.data.url) try {
            importScripts(jD.data.url)
          } catch (tD) {
            postMessage({
              action: "error",
              error: tD
            })
          }
          pD || (pD = BASIS({
            wasmBinary: jD.data.wasmBinary
          })), null !== pD && pD.then((DD => {
            BASIS = DD, DD.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === jD.data.action) {
          const pD = jD.data.config,
            tD = jD.data.imageData,
            eD = new BASIS.BasisFile(tD),
            yD = function(DD) {
              const JD = DD.getHasAlpha(),
                FD = DD.getNumImages(),
                kD = [];
              for (let sD = 0; sD < FD; sD++) {
                const JD = {
                    levels: []
                  },
                  FD = DD.getNumLevels(sD);
                for (let kD = 0; kD < FD; kD++) {
                  const FD = {
                    width: DD.getImageWidth(sD, kD),
                    height: DD.getImageHeight(sD, kD)
                  };
                  JD.levels.push(FD)
                }
                kD.push(JD)
              }
              return {
                hasAlpha: JD,
                images: kD
              }
            }(eD);
          let hD = jD.data.ignoreSupportedFormats ? null : function(pD, zD) {
              let jD = null;
              pD.supportedCompressionFormats && (jD = pD.supportedCompressionFormats.astc ? dD : pD.supportedCompressionFormats.bc7 ? sD : pD.supportedCompressionFormats.s3tc ? zD.hasAlpha ? kD : FD : pD.supportedCompressionFormats.pvrtc ? zD.hasAlpha ? xD : UD : pD.supportedCompressionFormats.etc2 ? JD : pD.supportedCompressionFormats.etc1 ? DD : uD);
              return jD
            }(jD.data.config, yD),
            rD = !1;
          null === hD && (rD = !0, hD = yD.hasAlpha ? kD : FD);
          let GD = !0;
          eD.startTranscoding() || (GD = !1);
          const BD = [];
          for (let DD = 0; DD < yD.images.length && GD; DD++) {
            const JD = yD.images[DD];
            if (void 0 === pD.loadSingleImage || pD.loadSingleImage === DD) {
              let FD = JD.levels.length;
              !1 === pD.loadMipmapLevels && (FD = 1);
              for (let kD = 0; kD < FD; kD++) {
                const FD = JD.levels[kD],
                  sD = zD(eD, DD, kD, hD, rD);
                if (!sD) {
                  GD = !1;
                  break
                }
                FD.transcodedPixels = sD, BD.push(FD.transcodedPixels.buffer)
              }
            }
          }
          eD.close(), eD.delete(), rD && (hD = -1), GD ? postMessage({
            action: "transcode",
            success: GD,
            id: jD.data.id,
            fileInfo: yD,
            format: hD
          }, BD) : postMessage({
            action: "transcode",
            success: GD,
            id: jD.data.id
          })
        }
      }
    }! function(DD) {
      DD[DD.cTFETC1 = 0] = "cTFETC1", DD[DD.cTFETC2 = 1] = "cTFETC2", DD[DD.cTFBC1 = 2] = "cTFBC1", DD[DD.cTFBC3 = 3] = "cTFBC3", DD[DD.cTFBC4 = 4] = "cTFBC4", DD[DD.cTFBC5 = 5] = "cTFBC5", DD[DD.cTFBC7 = 6] = "cTFBC7", DD[DD.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", DD[DD.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", DD[DD.cTFASTC_4x4 = 10] = "cTFASTC_4x4", DD[DD.cTFATC_RGB = 11] = "cTFATC_RGB", DD[DD.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", DD[DD.cTFRGBA32 = 13] = "cTFRGBA32", DD[DD.cTFRGB565 = 14] = "cTFRGB565", DD[DD.cTFBGR565 = 15] = "cTFBGR565", DD[DD.cTFRGBA4444 = 16] = "cTFRGBA4444", DD[DD.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", DD[DD.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", DD[DD.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", DD[DD.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", DD[DD.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(kD || (kD = {}));
    const pD = {
      JSModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let zD = null,
      jD = null,
      tD = 0;
    const eD = async () => (zD || (zD = new Promise(((DD, JD) => {
      jD ? DD(jD) : sD.g.LoadFileAsync(sD.g.GetBabylonScriptURL(pD.WasmModuleURL)).then((FD => {
        if ("function" !== typeof URL) return JD("Basis transcoder requires an environment with a URL constructor");
        const kD = URL.createObjectURL(new Blob([`(${uD})()`], {
          type: "application/javascript"
        }));
        jD = new Worker(kD), async function(DD, JD, FD) {
          return await new Promise(((kD, UD) => {
            const xD = JD => {
              "init" === JD.data.action ? (DD.removeEventListener("message", xD), kD(DD)) : "error" === JD.data.action && UD(JD.data.error || "error initializing worker")
            };
            DD.addEventListener("message", xD), DD.postMessage({
              action: "init",
              url: FD ? sD.g.GetBabylonScriptURL(FD) : void 0,
              wasmBinary: JD
            }, [JD])
          }))
        }(jD, FD, pD.JSModuleURL).then(DD, JD)
      })).catch(JD)
    }))), await zD), yD = async (DD, JD) => {
      const FD = DD instanceof ArrayBuffer ? new Uint8Array(DD) : DD;
      return await new Promise(((DD, kD) => {
        eD().then((() => {
          const sD = tD++,
            UD = JD => {
              "transcode" === JD.data.action && JD.data.id === sD && (jD.removeEventListener("message", UD), JD.data.success ? DD(JD.data) : kD("Transcode is not supported on this device"))
            };
          jD.addEventListener("message", UD);
          const xD = new Uint8Array(FD.byteLength);
          xD.set(new Uint8Array(FD.buffer, FD.byteOffset, FD.byteLength)), jD.postMessage({
            action: "transcode",
            id: sD,
            imageData: xD,
            config: JD,
            ignoreSupportedFormats: false
          }, [xD.buffer])
        }), (DD => {
          kD(DD)
        }))
      }))
    }, hD = (DD, JD) => {
      let FD = JD._gl?.TEXTURE_2D;
      DD.isCube && (FD = JD._gl?.TEXTURE_CUBE_MAP), JD._bindTextureDirectly(FD, DD, !0)
    }, rD = (DD, JD) => {
      const FD = DD.vG();
      for (let sD = 0; sD < JD.fileInfo.images.length; sD++) {
        const uD = JD.fileInfo.images[sD].levels[0];
        if (DD._invertVScale = DD.invertY, -1 === JD.format || JD.format === kD.cTFRGB565)
          if (DD.type = 10, DD.format = 4, !FD._features.basisNeedsPOT || Math.log2(uD.width) % 1 === 0 && Math.log2(uD.height) % 1 === 0) DD._invertVScale = !DD.invertY, DD.width = uD.width + 3 & -4, DD.height = uD.height + 3 & -4, DD.samplingMode = 2, hD(DD, FD), FD._uploadDataToTextureDirectly(DD, new Uint16Array(uD.transcodedPixels.buffer), sD, 0, 4, !0);
          else {
            const JD = new dD.b(FD, 2);
            DD._invertVScale = DD.invertY, JD.type = 10, JD.format = 4, JD.width = uD.width + 3 & -4, JD.height = uD.height + 3 & -4, hD(JD, FD), FD._uploadDataToTextureDirectly(JD, new Uint16Array(uD.transcodedPixels.buffer), sD, 0, 4, !0), FD._rescaleTexture(JD, DD, FD.scenes[0], FD._getInternalFormat(4), (() => {
              FD._releaseTexture(JD), hD(DD, FD)
            }))
          }
        else {
          DD.width = uD.width, DD.height = uD.height, DD.generateMipMaps = JD.fileInfo.images[sD].levels.length > 1;
          const kD = GD.GetInternalFormatFromBasisFormat(JD.format, FD);
          DD.format = kD, hD(DD, FD);
          const dD = JD.fileInfo.images[sD].levels;
          for (let JD = 0; JD < dD.length; JD++) {
            const UD = dD[JD];
            FD._uploadCompressedDataToTextureDirectly(DD, kD, UD.width, UD.height, UD.transcodedPixels, sD, JD)
          }!FD._features.basisNeedsPOT || Math.log2(DD.width) % 1 === 0 && Math.log2(DD.height) % 1 === 0 || (UD.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), DD._cachedWrapU = xD.g.CLAMP_ADDRESSMODE, DD._cachedWrapV = xD.g.CLAMP_ADDRESSMODE)
        }
      }
    }, GD = {
      JSModuleURL: pD.JSModuleURL,
      WasmModuleURL: pD.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (DD, JD) => {
        let FD;
        switch (DD) {
          case kD.cTFETC1:
            FD = 36196;
            break;
          case kD.cTFBC1:
            FD = 33776;
            break;
          case kD.cTFBC4:
            FD = 33779;
            break;
          case kD.cTFASTC_4x4:
            FD = 37808;
            break;
          case kD.cTFETC2:
            FD = 37496;
            break;
          case kD.cTFBC7:
            FD = 36492
        }
        if (void 0 === FD) throw "The chosen Basis transcoder format is not currently supported";
        return FD
      },
      TranscodeAsync: yD,
      LoadTextureFromTranscodeResult: rD
    };
    class BD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, JD, FD, kD, UD) {
        if (Array.isArray(DD)) return;
        const xD = JD.vG().getCaps(),
          dD = {
            supportedCompressionFormats: {
              etc1: !!xD.etc1,
              s3tc: !!xD.s3tc,
              pvrtc: !!xD.pvrtc,
              etc2: !!xD.etc2,
              astc: !!xD.astc,
              bc7: !!xD.bptc
            }
          };
        yD(DD, dD).then((DD => {
          const FD = DD.fileInfo.images[0].levels.length > 1 && JD.generateMipMaps;
          rD(JD, DD), JD.vG()._setCubeMapTextureParams(JD, FD), JD.isReady = !0, JD.onLoadedObservable.notifyObservers(JD), JD.onLoadedObservable.clear(), kD && kD()
        })).catch((DD => {
          sD.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), JD.isReady = !0, UD && UD(DD)
        }))
      }
      loadData(DD, JD, FD) {
        const kD = JD.vG().getCaps(),
          UD = {
            supportedCompressionFormats: {
              etc1: !!kD.etc1,
              s3tc: !!kD.s3tc,
              pvrtc: !!kD.pvrtc,
              etc2: !!kD.etc2,
              astc: !!kD.astc,
              bc7: !!kD.bptc
            }
          };
        yD(DD, UD).then((DD => {
          const kD = DD.fileInfo.images[0].levels[0],
            sD = DD.fileInfo.images[0].levels.length > 1 && JD.generateMipMaps;
          FD(kD.width, kD.height, sD, -1 !== DD.format, (() => {
            rD(JD, DD)
          }))
        })).catch((DD => {
          sD.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), sD.g.Warn(`Failed to transcode Basis file: ${DD}`), FD(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);