export const id = 676;
export const ids = [676];
export const modules = {
  58025: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _BasisTextureLoader: () => RN
    });
    var tN, ON = eN(44874),
      VN = eN(42991),
      uN = eN(45237),
      KN = eN(44616);

    function HN() {
      const NN = 0,
        nN = 1,
        eN = 2,
        tN = 3,
        ON = 6,
        VN = 8,
        uN = 9,
        KN = 10,
        HN = 14;
      let FN = null;

      function fN(NN, nN, eN, tN, ON) {
        const VN = NN.getImageTranscodedSizeInBytes(nN, eN, tN);
        let uN = new Uint8Array(VN);
        if (!NN.transcodeImage(uN, nN, eN, tN, 1, 0)) return null;
        if (ON) {
          uN = function(NN, nN, eN, tN) {
            const ON = new Uint16Array(4),
              VN = new Uint16Array(eN * tN),
              uN = eN / 4,
              KN = tN / 4;
            for (let HN = 0; HN < KN; HN++)
              for (let tN = 0; tN < uN; tN++) {
                const KN = nN + 8 * (HN * uN + tN);
                ON[0] = NN[KN] | NN[KN + 1] << 8, ON[1] = NN[KN + 2] | NN[KN + 3] << 8, ON[2] = (2 * (31 & ON[0]) + 1 * (31 & ON[1])) / 3 | (2 * (2016 & ON[0]) + 1 * (2016 & ON[1])) / 3 & 2016 | (2 * (63488 & ON[0]) + 1 * (63488 & ON[1])) / 3 & 63488, ON[3] = (2 * (31 & ON[1]) + 1 * (31 & ON[0])) / 3 | (2 * (2016 & ON[1]) + 1 * (2016 & ON[0])) / 3 & 2016 | (2 * (63488 & ON[1]) + 1 * (63488 & ON[0])) / 3 & 63488;
                for (let nN = 0; nN < 4; nN++) {
                  const uN = NN[KN + 4 + nN];
                  let FN = (4 * HN + nN) * eN + 4 * tN;
                  VN[FN++] = ON[3 & uN], VN[FN++] = ON[uN >> 2 & 3], VN[FN++] = ON[uN >> 4 & 3], VN[FN] = ON[uN >> 6 & 3]
                }
              }
            return VN
          }(uN, 0, NN.getImageWidth(nN, eN) + 3 & -4, NN.getImageHeight(nN, eN) + 3 & -4)
        }
        return uN
      }
      onmessage = rN => {
        if ("init" === rN.data.action) {
          if (rN.data.url) try {
            importScripts(rN.data.url)
          } catch (dN) {
            postMessage({
              action: "error",
              error: dN
            })
          }
          FN || (FN = BASIS({
            wasmBinary: rN.data.wasmBinary
          })), null !== FN && FN.then((NN => {
            BASIS = NN, NN.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === rN.data.action) {
          const FN = rN.data.config,
            dN = rN.data.imageData,
            LN = new BASIS.BasisFile(dN),
            BN = function(NN) {
              const nN = NN.getHasAlpha(),
                eN = NN.getNumImages(),
                tN = [];
              for (let ON = 0; ON < eN; ON++) {
                const nN = {
                    levels: []
                  },
                  eN = NN.getNumLevels(ON);
                for (let tN = 0; tN < eN; tN++) {
                  const eN = {
                    width: NN.getImageWidth(ON, tN),
                    height: NN.getImageHeight(ON, tN)
                  };
                  nN.levels.push(eN)
                }
                tN.push(nN)
              }
              return {
                hasAlpha: nN,
                images: tN
              }
            }(LN);
          let jN = rN.data.ignoreSupportedFormats ? null : function(FN, fN) {
              let rN = null;
              FN.supportedCompressionFormats && (rN = FN.supportedCompressionFormats.astc ? KN : FN.supportedCompressionFormats.bc7 ? ON : FN.supportedCompressionFormats.s3tc ? fN.hasAlpha ? tN : eN : FN.supportedCompressionFormats.pvrtc ? fN.hasAlpha ? uN : VN : FN.supportedCompressionFormats.etc2 ? nN : FN.supportedCompressionFormats.etc1 ? NN : HN);
              return rN
            }(rN.data.config, BN),
            TN = !1;
          null === jN && (TN = !0, jN = BN.hasAlpha ? tN : eN);
          let hN = !0;
          LN.startTranscoding() || (hN = !1);
          const RN = [];
          for (let NN = 0; NN < BN.images.length && hN; NN++) {
            const nN = BN.images[NN];
            if (void 0 === FN.loadSingleImage || FN.loadSingleImage === NN) {
              let eN = nN.levels.length;
              !1 === FN.loadMipmapLevels && (eN = 1);
              for (let tN = 0; tN < eN; tN++) {
                const eN = nN.levels[tN],
                  ON = fN(LN, NN, tN, jN, TN);
                if (!ON) {
                  hN = !1;
                  break
                }
                eN.transcodedPixels = ON, RN.push(eN.transcodedPixels.buffer)
              }
            }
          }
          LN.close(), LN.delete(), TN && (jN = -1), hN ? postMessage({
            action: "transcode",
            success: hN,
            id: rN.data.id,
            fileInfo: BN,
            format: jN
          }, RN) : postMessage({
            action: "transcode",
            success: hN,
            id: rN.data.id
          })
        }
      }
    }! function(NN) {
      NN[NN.cTFETC1 = 0] = "cTFETC1", NN[NN.cTFETC2 = 1] = "cTFETC2", NN[NN.cTFBC1 = 2] = "cTFBC1", NN[NN.cTFBC3 = 3] = "cTFBC3", NN[NN.cTFBC4 = 4] = "cTFBC4", NN[NN.cTFBC5 = 5] = "cTFBC5", NN[NN.cTFBC7 = 6] = "cTFBC7", NN[NN.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", NN[NN.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", NN[NN.cTFASTC_4x4 = 10] = "cTFASTC_4x4", NN[NN.cTFATC_RGB = 11] = "cTFATC_RGB", NN[NN.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", NN[NN.cTFRGBA32 = 13] = "cTFRGBA32", NN[NN.cTFRGB565 = 14] = "cTFRGB565", NN[NN.cTFBGR565 = 15] = "cTFBGR565", NN[NN.cTFRGBA4444 = 16] = "cTFRGBA4444", NN[NN.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", NN[NN.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", NN[NN.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", NN[NN.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", NN[NN.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(tN || (tN = {}));
    const FN = {
      JSModuleURL: `${ON.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${ON.l._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let fN = null,
      rN = null,
      dN = 0;
    const LN = async () => (fN || (fN = new Promise(((NN, nN) => {
      rN ? NN(rN) : ON.l.LoadFileAsync(ON.l.GetBabylonScriptURL(FN.WasmModuleURL)).then((eN => {
        if ("function" !== typeof URL) return nN("Basis transcoder requires an environment with a URL constructor");
        const tN = URL.createObjectURL(new Blob([`(${HN})()`], {
          type: "application/javascript"
        }));
        rN = new Worker(tN), async function(NN, nN, eN) {
          return await new Promise(((tN, VN) => {
            const uN = nN => {
              "init" === nN.data.action ? (NN.removeEventListener("message", uN), tN(NN)) : "error" === nN.data.action && VN(nN.data.error || "error initializing worker")
            };
            NN.addEventListener("message", uN), NN.postMessage({
              action: "init",
              url: eN ? ON.l.GetBabylonScriptURL(eN) : void 0,
              wasmBinary: nN
            }, [nN])
          }))
        }(rN, eN, FN.JSModuleURL).then(NN, nN)
      })).catch(nN)
    }))), await fN), BN = async (NN, nN) => {
      const eN = NN instanceof ArrayBuffer ? new Uint8Array(NN) : NN;
      return await new Promise(((NN, tN) => {
        LN().then((() => {
          const ON = dN++,
            VN = nN => {
              "transcode" === nN.data.action && nN.data.id === ON && (rN.removeEventListener("message", VN), nN.data.success ? NN(nN.data) : tN("Transcode is not supported on this device"))
            };
          rN.addEventListener("message", VN);
          const uN = new Uint8Array(eN.byteLength);
          uN.set(new Uint8Array(eN.buffer, eN.byteOffset, eN.byteLength)), rN.postMessage({
            action: "transcode",
            id: ON,
            imageData: uN,
            config: nN,
            ignoreSupportedFormats: false
          }, [uN.buffer])
        }), (NN => {
          tN(NN)
        }))
      }))
    }, jN = (NN, nN) => {
      let eN = nN._gl?.TEXTURE_2D;
      NN.isCube && (eN = nN._gl?.TEXTURE_CUBE_MAP), nN._bindTextureDirectly(eN, NN, !0)
    }, TN = (NN, nN) => {
      const eN = NN.zB();
      for (let ON = 0; ON < nN.fileInfo.images.length; ON++) {
        const HN = nN.fileInfo.images[ON].levels[0];
        if (NN._invertVScale = NN.invertY, -1 === nN.format || nN.format === tN.cTFRGB565)
          if (NN.type = 10, NN.format = 4, !eN._features.basisNeedsPOT || Math.log2(HN.width) % 1 === 0 && Math.log2(HN.height) % 1 === 0) NN._invertVScale = !NN.invertY, NN.width = HN.width + 3 & -4, NN.height = HN.height + 3 & -4, NN.samplingMode = 2, jN(NN, eN), eN._uploadDataToTextureDirectly(NN, new Uint16Array(HN.transcodedPixels.buffer), ON, 0, 4, !0);
          else {
            const nN = new KN.c(eN, 2);
            NN._invertVScale = NN.invertY, nN.type = 10, nN.format = 4, nN.width = HN.width + 3 & -4, nN.height = HN.height + 3 & -4, jN(nN, eN), eN._uploadDataToTextureDirectly(nN, new Uint16Array(HN.transcodedPixels.buffer), ON, 0, 4, !0), eN._rescaleTexture(nN, NN, eN.scenes[0], eN._getInternalFormat(4), (() => {
              eN._releaseTexture(nN), jN(NN, eN)
            }))
          }
        else {
          NN.width = HN.width, NN.height = HN.height, NN.generateMipMaps = nN.fileInfo.images[ON].levels.length > 1;
          const tN = hN.GetInternalFormatFromBasisFormat(nN.format, eN);
          NN.format = tN, jN(NN, eN);
          const KN = nN.fileInfo.images[ON].levels;
          for (let nN = 0; nN < KN.length; nN++) {
            const VN = KN[nN];
            eN._uploadCompressedDataToTextureDirectly(NN, tN, VN.width, VN.height, VN.transcodedPixels, ON, nN)
          }!eN._features.basisNeedsPOT || Math.log2(NN.width) % 1 === 0 && Math.log2(NN.height) % 1 === 0 || (VN.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), NN._cachedWrapU = uN.d.CLAMP_ADDRESSMODE, NN._cachedWrapV = uN.d.CLAMP_ADDRESSMODE)
        }
      }
    }, hN = {
      JSModuleURL: FN.JSModuleURL,
      WasmModuleURL: FN.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (NN, nN) => {
        let eN;
        switch (NN) {
          case tN.cTFETC1:
            eN = 36196;
            break;
          case tN.cTFBC1:
            eN = 33776;
            break;
          case tN.cTFBC4:
            eN = 33779;
            break;
          case tN.cTFASTC_4x4:
            eN = 37808;
            break;
          case tN.cTFETC2:
            eN = 37496;
            break;
          case tN.cTFBC7:
            eN = 36492
        }
        if (void 0 === eN) throw "The chosen Basis transcoder format is not currently supported";
        return eN
      },
      TranscodeAsync: BN,
      LoadTextureFromTranscodeResult: TN
    };
    class RN {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(NN, nN, eN, tN, VN) {
        if (Array.isArray(NN)) return;
        const uN = nN.zB().getCaps(),
          KN = {
            supportedCompressionFormats: {
              etc1: !!uN.etc1,
              s3tc: !!uN.s3tc,
              pvrtc: !!uN.pvrtc,
              etc2: !!uN.etc2,
              astc: !!uN.astc,
              bc7: !!uN.bptc
            }
          };
        BN(NN, KN).then((NN => {
          const eN = NN.fileInfo.images[0].levels.length > 1 && nN.generateMipMaps;
          TN(nN, NN), nN.zB()._setCubeMapTextureParams(nN, eN), nN.isReady = !0, nN.onLoadedObservable.notifyObservers(nN), nN.onLoadedObservable.clear(), tN && tN()
        })).catch((NN => {
          ON.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), nN.isReady = !0, VN && VN(NN)
        }))
      }
      loadData(NN, nN, eN) {
        const tN = nN.zB().getCaps(),
          VN = {
            supportedCompressionFormats: {
              etc1: !!tN.etc1,
              s3tc: !!tN.s3tc,
              pvrtc: !!tN.pvrtc,
              etc2: !!tN.etc2,
              astc: !!tN.astc,
              bc7: !!tN.bptc
            }
          };
        BN(NN, VN).then((NN => {
          const tN = NN.fileInfo.images[0].levels[0],
            ON = NN.fileInfo.images[0].levels.length > 1 && nN.generateMipMaps;
          eN(tN.width, tN.height, ON, -1 !== NN.format, (() => {
            TN(nN, NN)
          }))
        })).catch((NN => {
          ON.l.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ON.l.Warn(`Failed to transcode Basis file: ${NN}`), eN(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);