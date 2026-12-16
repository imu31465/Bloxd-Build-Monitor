export const id = 383;
export const ids = [383];
export const modules = {
  55962: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _BasisTextureLoader: () => Ww
    });
    var Fw, Dw = Uw(43206),
      uw = Uw(42929),
      jw = Uw(45610),
      pw = Uw(42905);

    function ow() {
      const ww = 0,
        Pw = 1,
        Uw = 2,
        Fw = 3,
        Dw = 6,
        uw = 8,
        jw = 9,
        pw = 10,
        ow = 14;
      let Lw = null;

      function Kw(ww, Pw, Uw, Fw, Dw) {
        const uw = ww.getImageTranscodedSizeInBytes(Pw, Uw, Fw);
        let jw = new Uint8Array(uw);
        if (!ww.transcodeImage(jw, Pw, Uw, Fw, 1, 0)) return null;
        if (Dw) {
          jw = function(ww, Pw, Uw, Fw) {
            const Dw = new Uint16Array(4),
              uw = new Uint16Array(Uw * Fw),
              jw = Uw / 4,
              pw = Fw / 4;
            for (let ow = 0; ow < pw; ow++)
              for (let Fw = 0; Fw < jw; Fw++) {
                const pw = Pw + 8 * (ow * jw + Fw);
                Dw[0] = ww[pw] | ww[pw + 1] << 8, Dw[1] = ww[pw + 2] | ww[pw + 3] << 8, Dw[2] = (2 * (31 & Dw[0]) + 1 * (31 & Dw[1])) / 3 | (2 * (2016 & Dw[0]) + 1 * (2016 & Dw[1])) / 3 & 2016 | (2 * (63488 & Dw[0]) + 1 * (63488 & Dw[1])) / 3 & 63488, Dw[3] = (2 * (31 & Dw[1]) + 1 * (31 & Dw[0])) / 3 | (2 * (2016 & Dw[1]) + 1 * (2016 & Dw[0])) / 3 & 2016 | (2 * (63488 & Dw[1]) + 1 * (63488 & Dw[0])) / 3 & 63488;
                for (let Pw = 0; Pw < 4; Pw++) {
                  const jw = ww[pw + 4 + Pw];
                  let Lw = (4 * ow + Pw) * Uw + 4 * Fw;
                  uw[Lw++] = Dw[3 & jw], uw[Lw++] = Dw[jw >> 2 & 3], uw[Lw++] = Dw[jw >> 4 & 3], uw[Lw] = Dw[jw >> 6 & 3]
                }
              }
            return uw
          }(jw, 0, ww.getImageWidth(Pw, Uw) + 3 & -4, ww.getImageHeight(Pw, Uw) + 3 & -4)
        }
        return jw
      }
      onmessage = tw => {
        if ("init" === tw.data.action) {
          if (tw.data.url) try {
            importScripts(tw.data.url)
          } catch (ew) {
            postMessage({
              action: "error",
              error: ew
            })
          }
          Lw || (Lw = BASIS({
            wasmBinary: tw.data.wasmBinary
          })), null !== Lw && Lw.then((ww => {
            BASIS = ww, ww.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === tw.data.action) {
          const Lw = tw.data.config,
            ew = tw.data.imageData,
            Qw = new BASIS.BasisFile(ew),
            hw = function(ww) {
              const Pw = ww.getHasAlpha(),
                Uw = ww.getNumImages(),
                Fw = [];
              for (let Dw = 0; Dw < Uw; Dw++) {
                const Pw = {
                    levels: []
                  },
                  Uw = ww.getNumLevels(Dw);
                for (let Fw = 0; Fw < Uw; Fw++) {
                  const Uw = {
                    width: ww.getImageWidth(Dw, Fw),
                    height: ww.getImageHeight(Dw, Fw)
                  };
                  Pw.levels.push(Uw)
                }
                Fw.push(Pw)
              }
              return {
                hasAlpha: Pw,
                images: Fw
              }
            }(Qw);
          let Ew = tw.data.ignoreSupportedFormats ? null : function(Lw, Kw) {
              let tw = null;
              Lw.supportedCompressionFormats && (tw = Lw.supportedCompressionFormats.astc ? pw : Lw.supportedCompressionFormats.bc7 ? Dw : Lw.supportedCompressionFormats.s3tc ? Kw.hasAlpha ? Fw : Uw : Lw.supportedCompressionFormats.pvrtc ? Kw.hasAlpha ? jw : uw : Lw.supportedCompressionFormats.etc2 ? Pw : Lw.supportedCompressionFormats.etc1 ? ww : ow);
              return tw
            }(tw.data.config, hw),
            Zw = !1;
          null === Ew && (Zw = !0, Ew = hw.hasAlpha ? Fw : Uw);
          let gw = !0;
          Qw.startTranscoding() || (gw = !1);
          const Ww = [];
          for (let ww = 0; ww < hw.images.length && gw; ww++) {
            const Pw = hw.images[ww];
            if (void 0 === Lw.loadSingleImage || Lw.loadSingleImage === ww) {
              let Uw = Pw.levels.length;
              !1 === Lw.loadMipmapLevels && (Uw = 1);
              for (let Fw = 0; Fw < Uw; Fw++) {
                const Uw = Pw.levels[Fw],
                  Dw = Kw(Qw, ww, Fw, Ew, Zw);
                if (!Dw) {
                  gw = !1;
                  break
                }
                Uw.transcodedPixels = Dw, Ww.push(Uw.transcodedPixels.buffer)
              }
            }
          }
          Qw.close(), Qw.delete(), Zw && (Ew = -1), gw ? postMessage({
            action: "transcode",
            success: gw,
            id: tw.data.id,
            fileInfo: hw,
            format: Ew
          }, Ww) : postMessage({
            action: "transcode",
            success: gw,
            id: tw.data.id
          })
        }
      }
    }! function(ww) {
      ww[ww.cTFETC1 = 0] = "cTFETC1", ww[ww.cTFETC2 = 1] = "cTFETC2", ww[ww.cTFBC1 = 2] = "cTFBC1", ww[ww.cTFBC3 = 3] = "cTFBC3", ww[ww.cTFBC4 = 4] = "cTFBC4", ww[ww.cTFBC5 = 5] = "cTFBC5", ww[ww.cTFBC7 = 6] = "cTFBC7", ww[ww.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ww[ww.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ww[ww.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ww[ww.cTFATC_RGB = 11] = "cTFATC_RGB", ww[ww.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ww[ww.cTFRGBA32 = 13] = "cTFRGBA32", ww[ww.cTFRGB565 = 14] = "cTFRGB565", ww[ww.cTFBGR565 = 15] = "cTFBGR565", ww[ww.cTFRGBA4444 = 16] = "cTFRGBA4444", ww[ww.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ww[ww.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ww[ww.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ww[ww.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ww[ww.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Fw || (Fw = {}));
    const Lw = {
      JSModuleURL: `${Dw.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Dw.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Kw = null,
      tw = null,
      ew = 0;
    const Qw = async () => (Kw || (Kw = new Promise(((ww, Pw) => {
      tw ? ww(tw) : Dw.f.LoadFileAsync(Dw.f.GetBabylonScriptURL(Lw.WasmModuleURL)).then((Uw => {
        if ("function" !== typeof URL) return Pw("Basis transcoder requires an environment with a URL constructor");
        const Fw = URL.createObjectURL(new Blob([`(${ow})()`], {
          type: "application/javascript"
        }));
        tw = new Worker(Fw), async function(ww, Pw, Uw) {
          return await new Promise(((Fw, uw) => {
            const jw = Pw => {
              "init" === Pw.data.action ? (ww.removeEventListener("message", jw), Fw(ww)) : "error" === Pw.data.action && uw(Pw.data.error || "error initializing worker")
            };
            ww.addEventListener("message", jw), ww.postMessage({
              action: "init",
              url: Uw ? Dw.f.GetBabylonScriptURL(Uw) : void 0,
              wasmBinary: Pw
            }, [Pw])
          }))
        }(tw, Uw, Lw.JSModuleURL).then(ww, Pw)
      })).catch(Pw)
    }))), await Kw), hw = async (ww, Pw) => {
      const Uw = ww instanceof ArrayBuffer ? new Uint8Array(ww) : ww;
      return await new Promise(((ww, Fw) => {
        Qw().then((() => {
          const Dw = ew++,
            uw = Pw => {
              "transcode" === Pw.data.action && Pw.data.id === Dw && (tw.removeEventListener("message", uw), Pw.data.success ? ww(Pw.data) : Fw("Transcode is not supported on this device"))
            };
          tw.addEventListener("message", uw);
          const jw = new Uint8Array(Uw.byteLength);
          jw.set(new Uint8Array(Uw.buffer, Uw.byteOffset, Uw.byteLength)), tw.postMessage({
            action: "transcode",
            id: Dw,
            imageData: jw,
            config: Pw,
            ignoreSupportedFormats: false
          }, [jw.buffer])
        }), (ww => {
          Fw(ww)
        }))
      }))
    }, Ew = (ww, Pw) => {
      let Uw = Pw._gl?.TEXTURE_2D;
      ww.isCube && (Uw = Pw._gl?.TEXTURE_CUBE_MAP), Pw._bindTextureDirectly(Uw, ww, !0)
    }, Zw = (ww, Pw) => {
      const Uw = ww.jW();
      for (let Dw = 0; Dw < Pw.fileInfo.images.length; Dw++) {
        const ow = Pw.fileInfo.images[Dw].levels[0];
        if (ww._invertVScale = ww.invertY, -1 === Pw.format || Pw.format === Fw.cTFRGB565)
          if (ww.type = 10, ww.format = 4, !Uw._features.basisNeedsPOT || Math.log2(ow.width) % 1 === 0 && Math.log2(ow.height) % 1 === 0) ww._invertVScale = !ww.invertY, ww.width = ow.width + 3 & -4, ww.height = ow.height + 3 & -4, ww.samplingMode = 2, Ew(ww, Uw), Uw._uploadDataToTextureDirectly(ww, new Uint16Array(ow.transcodedPixels.buffer), Dw, 0, 4, !0);
          else {
            const Pw = new pw.e(Uw, 2);
            ww._invertVScale = ww.invertY, Pw.type = 10, Pw.format = 4, Pw.width = ow.width + 3 & -4, Pw.height = ow.height + 3 & -4, Ew(Pw, Uw), Uw._uploadDataToTextureDirectly(Pw, new Uint16Array(ow.transcodedPixels.buffer), Dw, 0, 4, !0), Uw._rescaleTexture(Pw, ww, Uw.scenes[0], Uw._getInternalFormat(4), (() => {
              Uw._releaseTexture(Pw), Ew(ww, Uw)
            }))
          }
        else {
          ww.width = ow.width, ww.height = ow.height, ww.generateMipMaps = Pw.fileInfo.images[Dw].levels.length > 1;
          const Fw = gw.GetInternalFormatFromBasisFormat(Pw.format, Uw);
          ww.format = Fw, Ew(ww, Uw);
          const pw = Pw.fileInfo.images[Dw].levels;
          for (let Pw = 0; Pw < pw.length; Pw++) {
            const uw = pw[Pw];
            Uw._uploadCompressedDataToTextureDirectly(ww, Fw, uw.width, uw.height, uw.transcodedPixels, Dw, Pw)
          }!Uw._features.basisNeedsPOT || Math.log2(ww.width) % 1 === 0 && Math.log2(ww.height) % 1 === 0 || (uw.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ww._cachedWrapU = jw.f.CLAMP_ADDRESSMODE, ww._cachedWrapV = jw.f.CLAMP_ADDRESSMODE)
        }
      }
    }, gw = {
      JSModuleURL: Lw.JSModuleURL,
      WasmModuleURL: Lw.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ww, Pw) => {
        let Uw;
        switch (ww) {
          case Fw.cTFETC1:
            Uw = 36196;
            break;
          case Fw.cTFBC1:
            Uw = 33776;
            break;
          case Fw.cTFBC4:
            Uw = 33779;
            break;
          case Fw.cTFASTC_4x4:
            Uw = 37808;
            break;
          case Fw.cTFETC2:
            Uw = 37496;
            break;
          case Fw.cTFBC7:
            Uw = 36492
        }
        if (void 0 === Uw) throw "The chosen Basis transcoder format is not currently supported";
        return Uw
      },
      TranscodeAsync: hw,
      LoadTextureFromTranscodeResult: Zw
    };
    class Ww {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, Pw, Uw, Fw, uw) {
        if (Array.isArray(ww)) return;
        const jw = Pw.jW().getCaps(),
          pw = {
            supportedCompressionFormats: {
              etc1: !!jw.etc1,
              s3tc: !!jw.s3tc,
              pvrtc: !!jw.pvrtc,
              etc2: !!jw.etc2,
              astc: !!jw.astc,
              bc7: !!jw.bptc
            }
          };
        hw(ww, pw).then((ww => {
          const Uw = ww.fileInfo.images[0].levels.length > 1 && Pw.generateMipMaps;
          Zw(Pw, ww), Pw.jW()._setCubeMapTextureParams(Pw, Uw), Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), Fw && Fw()
        })).catch((ww => {
          Dw.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Pw.isReady = !0, uw && uw(ww)
        }))
      }
      loadData(ww, Pw, Uw) {
        const Fw = Pw.jW().getCaps(),
          uw = {
            supportedCompressionFormats: {
              etc1: !!Fw.etc1,
              s3tc: !!Fw.s3tc,
              pvrtc: !!Fw.pvrtc,
              etc2: !!Fw.etc2,
              astc: !!Fw.astc,
              bc7: !!Fw.bptc
            }
          };
        hw(ww, uw).then((ww => {
          const Fw = ww.fileInfo.images[0].levels[0],
            Dw = ww.fileInfo.images[0].levels.length > 1 && Pw.generateMipMaps;
          Uw(Fw.width, Fw.height, Dw, -1 !== ww.format, (() => {
            Zw(Pw, ww)
          }))
        })).catch((ww => {
          Dw.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Dw.f.Warn(`Failed to transcode Basis file: ${ww}`), Uw(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);