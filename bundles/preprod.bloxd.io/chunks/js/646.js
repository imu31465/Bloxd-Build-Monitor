export const id = 646;
export const ids = [646];
export const modules = {
  55539: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _BasisTextureLoader: () => eV
    });
    var tV, pV = PV(43439),
      fV = PV(41666),
      IV = PV(43789),
      SV = PV(43171);

    function gV() {
      const VV = 0,
        XV = 1,
        PV = 2,
        tV = 3,
        pV = 6,
        fV = 8,
        IV = 9,
        SV = 10,
        gV = 14;
      let jV = null;

      function ZV(VV, XV, PV, tV, pV) {
        const fV = VV.getImageTranscodedSizeInBytes(XV, PV, tV);
        let IV = new Uint8Array(fV);
        if (!VV.transcodeImage(IV, XV, PV, tV, 1, 0)) return null;
        if (pV) {
          IV = function(VV, XV, PV, tV) {
            const pV = new Uint16Array(4),
              fV = new Uint16Array(PV * tV),
              IV = PV / 4,
              SV = tV / 4;
            for (let gV = 0; gV < SV; gV++)
              for (let tV = 0; tV < IV; tV++) {
                const SV = XV + 8 * (gV * IV + tV);
                pV[0] = VV[SV] | VV[SV + 1] << 8, pV[1] = VV[SV + 2] | VV[SV + 3] << 8, pV[2] = (2 * (31 & pV[0]) + 1 * (31 & pV[1])) / 3 | (2 * (2016 & pV[0]) + 1 * (2016 & pV[1])) / 3 & 2016 | (2 * (63488 & pV[0]) + 1 * (63488 & pV[1])) / 3 & 63488, pV[3] = (2 * (31 & pV[1]) + 1 * (31 & pV[0])) / 3 | (2 * (2016 & pV[1]) + 1 * (2016 & pV[0])) / 3 & 2016 | (2 * (63488 & pV[1]) + 1 * (63488 & pV[0])) / 3 & 63488;
                for (let XV = 0; XV < 4; XV++) {
                  const IV = VV[SV + 4 + XV];
                  let jV = (4 * gV + XV) * PV + 4 * tV;
                  fV[jV++] = pV[3 & IV], fV[jV++] = pV[IV >> 2 & 3], fV[jV++] = pV[IV >> 4 & 3], fV[jV] = pV[IV >> 6 & 3]
                }
              }
            return fV
          }(IV, 0, VV.getImageWidth(XV, PV) + 3 & -4, VV.getImageHeight(XV, PV) + 3 & -4)
        }
        return IV
      }
      onmessage = cV => {
        if ("init" === cV.data.action) {
          if (cV.data.url) try {
            importScripts(cV.data.url)
          } catch (bV) {
            postMessage({
              action: "error",
              error: bV
            })
          }
          jV || (jV = BASIS({
            wasmBinary: cV.data.wasmBinary
          })), null !== jV && jV.then((VV => {
            BASIS = VV, VV.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === cV.data.action) {
          const jV = cV.data.config,
            bV = cV.data.imageData,
            kV = new BASIS.BasisFile(bV),
            LV = function(VV) {
              const XV = VV.getHasAlpha(),
                PV = VV.getNumImages(),
                tV = [];
              for (let pV = 0; pV < PV; pV++) {
                const XV = {
                    levels: []
                  },
                  PV = VV.getNumLevels(pV);
                for (let tV = 0; tV < PV; tV++) {
                  const PV = {
                    width: VV.getImageWidth(pV, tV),
                    height: VV.getImageHeight(pV, tV)
                  };
                  XV.levels.push(PV)
                }
                tV.push(XV)
              }
              return {
                hasAlpha: XV,
                images: tV
              }
            }(kV);
          let TV = cV.data.ignoreSupportedFormats ? null : function(jV, ZV) {
              let cV = null;
              jV.supportedCompressionFormats && (cV = jV.supportedCompressionFormats.astc ? SV : jV.supportedCompressionFormats.bc7 ? pV : jV.supportedCompressionFormats.s3tc ? ZV.hasAlpha ? tV : PV : jV.supportedCompressionFormats.pvrtc ? ZV.hasAlpha ? IV : fV : jV.supportedCompressionFormats.etc2 ? XV : jV.supportedCompressionFormats.etc1 ? VV : gV);
              return cV
            }(cV.data.config, LV),
            wV = !1;
          null === TV && (wV = !0, TV = LV.hasAlpha ? tV : PV);
          let nV = !0;
          kV.startTranscoding() || (nV = !1);
          const eV = [];
          for (let VV = 0; VV < LV.images.length && nV; VV++) {
            const XV = LV.images[VV];
            if (void 0 === jV.loadSingleImage || jV.loadSingleImage === VV) {
              let PV = XV.levels.length;
              !1 === jV.loadMipmapLevels && (PV = 1);
              for (let tV = 0; tV < PV; tV++) {
                const PV = XV.levels[tV],
                  pV = ZV(kV, VV, tV, TV, wV);
                if (!pV) {
                  nV = !1;
                  break
                }
                PV.transcodedPixels = pV, eV.push(PV.transcodedPixels.buffer)
              }
            }
          }
          kV.close(), kV.delete(), wV && (TV = -1), nV ? postMessage({
            action: "transcode",
            success: nV,
            id: cV.data.id,
            fileInfo: LV,
            format: TV
          }, eV) : postMessage({
            action: "transcode",
            success: nV,
            id: cV.data.id
          })
        }
      }
    }! function(VV) {
      VV[VV.cTFETC1 = 0] = "cTFETC1", VV[VV.cTFETC2 = 1] = "cTFETC2", VV[VV.cTFBC1 = 2] = "cTFBC1", VV[VV.cTFBC3 = 3] = "cTFBC3", VV[VV.cTFBC4 = 4] = "cTFBC4", VV[VV.cTFBC5 = 5] = "cTFBC5", VV[VV.cTFBC7 = 6] = "cTFBC7", VV[VV.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", VV[VV.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", VV[VV.cTFASTC_4x4 = 10] = "cTFASTC_4x4", VV[VV.cTFATC_RGB = 11] = "cTFATC_RGB", VV[VV.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", VV[VV.cTFRGBA32 = 13] = "cTFRGBA32", VV[VV.cTFRGB565 = 14] = "cTFRGB565", VV[VV.cTFBGR565 = 15] = "cTFBGR565", VV[VV.cTFRGBA4444 = 16] = "cTFRGBA4444", VV[VV.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", VV[VV.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", VV[VV.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", VV[VV.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", VV[VV.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(tV || (tV = {}));
    const jV = {
      JSModuleURL: `${pV.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${pV.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let ZV = null,
      cV = null,
      bV = 0;
    const kV = async () => (ZV || (ZV = new Promise(((VV, XV) => {
      cV ? VV(cV) : pV.i.LoadFileAsync(pV.i.GetBabylonScriptURL(jV.WasmModuleURL)).then((PV => {
        if ("function" !== typeof URL) return XV("Basis transcoder requires an environment with a URL constructor");
        const tV = URL.createObjectURL(new Blob([`(${gV})()`], {
          type: "application/javascript"
        }));
        cV = new Worker(tV), async function(VV, XV, PV) {
          return await new Promise(((tV, fV) => {
            const IV = XV => {
              "init" === XV.data.action ? (VV.removeEventListener("message", IV), tV(VV)) : "error" === XV.data.action && fV(XV.data.error || "error initializing worker")
            };
            VV.addEventListener("message", IV), VV.postMessage({
              action: "init",
              url: PV ? pV.i.GetBabylonScriptURL(PV) : void 0,
              wasmBinary: XV
            }, [XV])
          }))
        }(cV, PV, jV.JSModuleURL).then(VV, XV)
      })).catch(XV)
    }))), await ZV), LV = async (VV, XV) => {
      const PV = VV instanceof ArrayBuffer ? new Uint8Array(VV) : VV;
      return await new Promise(((VV, tV) => {
        kV().then((() => {
          const pV = bV++,
            fV = XV => {
              "transcode" === XV.data.action && XV.data.id === pV && (cV.removeEventListener("message", fV), XV.data.success ? VV(XV.data) : tV("Transcode is not supported on this device"))
            };
          cV.addEventListener("message", fV);
          const IV = new Uint8Array(PV.byteLength);
          IV.set(new Uint8Array(PV.buffer, PV.byteOffset, PV.byteLength)), cV.postMessage({
            action: "transcode",
            id: pV,
            imageData: IV,
            config: XV,
            ignoreSupportedFormats: false
          }, [IV.buffer])
        }), (VV => {
          tV(VV)
        }))
      }))
    }, TV = (VV, XV) => {
      let PV = XV._gl?.TEXTURE_2D;
      VV.isCube && (PV = XV._gl?.TEXTURE_CUBE_MAP), XV._bindTextureDirectly(PV, VV, !0)
    }, wV = (VV, XV) => {
      const PV = VV.QL();
      for (let pV = 0; pV < XV.fileInfo.images.length; pV++) {
        const gV = XV.fileInfo.images[pV].levels[0];
        if (VV._invertVScale = VV.invertY, -1 === XV.format || XV.format === tV.cTFRGB565)
          if (VV.type = 10, VV.format = 4, !PV._features.basisNeedsPOT || Math.log2(gV.width) % 1 === 0 && Math.log2(gV.height) % 1 === 0) VV._invertVScale = !VV.invertY, VV.width = gV.width + 3 & -4, VV.height = gV.height + 3 & -4, VV.samplingMode = 2, TV(VV, PV), PV._uploadDataToTextureDirectly(VV, new Uint16Array(gV.transcodedPixels.buffer), pV, 0, 4, !0);
          else {
            const XV = new SV.e(PV, 2);
            VV._invertVScale = VV.invertY, XV.type = 10, XV.format = 4, XV.width = gV.width + 3 & -4, XV.height = gV.height + 3 & -4, TV(XV, PV), PV._uploadDataToTextureDirectly(XV, new Uint16Array(gV.transcodedPixels.buffer), pV, 0, 4, !0), PV._rescaleTexture(XV, VV, PV.scenes[0], PV._getInternalFormat(4), (() => {
              PV._releaseTexture(XV), TV(VV, PV)
            }))
          }
        else {
          VV.width = gV.width, VV.height = gV.height, VV.generateMipMaps = XV.fileInfo.images[pV].levels.length > 1;
          const tV = nV.GetInternalFormatFromBasisFormat(XV.format, PV);
          VV.format = tV, TV(VV, PV);
          const SV = XV.fileInfo.images[pV].levels;
          for (let XV = 0; XV < SV.length; XV++) {
            const fV = SV[XV];
            PV._uploadCompressedDataToTextureDirectly(VV, tV, fV.width, fV.height, fV.transcodedPixels, pV, XV)
          }!PV._features.basisNeedsPOT || Math.log2(VV.width) % 1 === 0 && Math.log2(VV.height) % 1 === 0 || (fV.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), VV._cachedWrapU = IV.g.CLAMP_ADDRESSMODE, VV._cachedWrapV = IV.g.CLAMP_ADDRESSMODE)
        }
      }
    }, nV = {
      JSModuleURL: jV.JSModuleURL,
      WasmModuleURL: jV.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (VV, XV) => {
        let PV;
        switch (VV) {
          case tV.cTFETC1:
            PV = 36196;
            break;
          case tV.cTFBC1:
            PV = 33776;
            break;
          case tV.cTFBC4:
            PV = 33779;
            break;
          case tV.cTFASTC_4x4:
            PV = 37808;
            break;
          case tV.cTFETC2:
            PV = 37496;
            break;
          case tV.cTFBC7:
            PV = 36492
        }
        if (void 0 === PV) throw "The chosen Basis transcoder format is not currently supported";
        return PV
      },
      TranscodeAsync: LV,
      LoadTextureFromTranscodeResult: wV
    };
    class eV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, XV, PV, tV, fV) {
        if (Array.isArray(VV)) return;
        const IV = XV.QL().getCaps(),
          SV = {
            supportedCompressionFormats: {
              etc1: !!IV.etc1,
              s3tc: !!IV.s3tc,
              pvrtc: !!IV.pvrtc,
              etc2: !!IV.etc2,
              astc: !!IV.astc,
              bc7: !!IV.bptc
            }
          };
        LV(VV, SV).then((VV => {
          const PV = VV.fileInfo.images[0].levels.length > 1 && XV.generateMipMaps;
          wV(XV, VV), XV.QL()._setCubeMapTextureParams(XV, PV), XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), tV && tV()
        })).catch((VV => {
          pV.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), XV.isReady = !0, fV && fV(VV)
        }))
      }
      loadData(VV, XV, PV) {
        const tV = XV.QL().getCaps(),
          fV = {
            supportedCompressionFormats: {
              etc1: !!tV.etc1,
              s3tc: !!tV.s3tc,
              pvrtc: !!tV.pvrtc,
              etc2: !!tV.etc2,
              astc: !!tV.astc,
              bc7: !!tV.bptc
            }
          };
        LV(VV, fV).then((VV => {
          const tV = VV.fileInfo.images[0].levels[0],
            pV = VV.fileInfo.images[0].levels.length > 1 && XV.generateMipMaps;
          PV(tV.width, tV.height, pV, -1 !== VV.format, (() => {
            wV(XV, VV)
          }))
        })).catch((VV => {
          pV.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), pV.i.Warn(`Failed to transcode Basis file: ${VV}`), PV(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);