export const id = 634;
export const ids = [634];
export const modules = {
  54640: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _BasisTextureLoader: () => es
    });
    var Ts, ws = fs(42490),
      Ds = fs(40759),
      Ks = fs(42862),
      ls = fs(42234);

    function Fs() {
      const ss = 0,
        Qs = 1,
        fs = 2,
        Ts = 3,
        ws = 6,
        Ds = 8,
        Ks = 9,
        ls = 10,
        Fs = 14;
      let vs = null;

      function Us(ss, Qs, fs, Ts, ws) {
        const Ds = ss.getImageTranscodedSizeInBytes(Qs, fs, Ts);
        let Ks = new Uint8Array(Ds);
        if (!ss.transcodeImage(Ks, Qs, fs, Ts, 1, 0)) return null;
        if (ws) {
          Ks = function(ss, Qs, fs, Ts) {
            const ws = new Uint16Array(4),
              Ds = new Uint16Array(fs * Ts),
              Ks = fs / 4,
              ls = Ts / 4;
            for (let Fs = 0; Fs < ls; Fs++)
              for (let Ts = 0; Ts < Ks; Ts++) {
                const ls = Qs + 8 * (Fs * Ks + Ts);
                ws[0] = ss[ls] | ss[ls + 1] << 8, ws[1] = ss[ls + 2] | ss[ls + 3] << 8, ws[2] = (2 * (31 & ws[0]) + 1 * (31 & ws[1])) / 3 | (2 * (2016 & ws[0]) + 1 * (2016 & ws[1])) / 3 & 2016 | (2 * (63488 & ws[0]) + 1 * (63488 & ws[1])) / 3 & 63488, ws[3] = (2 * (31 & ws[1]) + 1 * (31 & ws[0])) / 3 | (2 * (2016 & ws[1]) + 1 * (2016 & ws[0])) / 3 & 2016 | (2 * (63488 & ws[1]) + 1 * (63488 & ws[0])) / 3 & 63488;
                for (let Qs = 0; Qs < 4; Qs++) {
                  const Ks = ss[ls + 4 + Qs];
                  let vs = (4 * Fs + Qs) * fs + 4 * Ts;
                  Ds[vs++] = ws[3 & Ks], Ds[vs++] = ws[Ks >> 2 & 3], Ds[vs++] = ws[Ks >> 4 & 3], Ds[vs] = ws[Ks >> 6 & 3]
                }
              }
            return Ds
          }(Ks, 0, ss.getImageWidth(Qs, fs) + 3 & -4, ss.getImageHeight(Qs, fs) + 3 & -4)
        }
        return Ks
      }
      onmessage = Hs => {
        if ("init" === Hs.data.action) {
          if (Hs.data.url) try {
            importScripts(Hs.data.url)
          } catch (as) {
            postMessage({
              action: "error",
              error: as
            })
          }
          vs || (vs = BASIS({
            wasmBinary: Hs.data.wasmBinary
          })), null !== vs && vs.then((ss => {
            BASIS = ss, ss.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Hs.data.action) {
          const vs = Hs.data.config,
            as = Hs.data.imageData,
            Bs = new BASIS.BasisFile(as),
            Os = function(ss) {
              const Qs = ss.getHasAlpha(),
                fs = ss.getNumImages(),
                Ts = [];
              for (let ws = 0; ws < fs; ws++) {
                const Qs = {
                    levels: []
                  },
                  fs = ss.getNumLevels(ws);
                for (let Ts = 0; Ts < fs; Ts++) {
                  const fs = {
                    width: ss.getImageWidth(ws, Ts),
                    height: ss.getImageHeight(ws, Ts)
                  };
                  Qs.levels.push(fs)
                }
                Ts.push(Qs)
              }
              return {
                hasAlpha: Qs,
                images: Ts
              }
            }(Bs);
          let As = Hs.data.ignoreSupportedFormats ? null : function(vs, Us) {
              let Hs = null;
              vs.supportedCompressionFormats && (Hs = vs.supportedCompressionFormats.astc ? ls : vs.supportedCompressionFormats.bc7 ? ws : vs.supportedCompressionFormats.s3tc ? Us.hasAlpha ? Ts : fs : vs.supportedCompressionFormats.pvrtc ? Us.hasAlpha ? Ks : Ds : vs.supportedCompressionFormats.etc2 ? Qs : vs.supportedCompressionFormats.etc1 ? ss : Fs);
              return Hs
            }(Hs.data.config, Os),
            Ms = !1;
          null === As && (Ms = !0, As = Os.hasAlpha ? Ts : fs);
          let ys = !0;
          Bs.startTranscoding() || (ys = !1);
          const es = [];
          for (let ss = 0; ss < Os.images.length && ys; ss++) {
            const Qs = Os.images[ss];
            if (void 0 === vs.loadSingleImage || vs.loadSingleImage === ss) {
              let fs = Qs.levels.length;
              !1 === vs.loadMipmapLevels && (fs = 1);
              for (let Ts = 0; Ts < fs; Ts++) {
                const fs = Qs.levels[Ts],
                  ws = Us(Bs, ss, Ts, As, Ms);
                if (!ws) {
                  ys = !1;
                  break
                }
                fs.transcodedPixels = ws, es.push(fs.transcodedPixels.buffer)
              }
            }
          }
          Bs.close(), Bs.delete(), Ms && (As = -1), ys ? postMessage({
            action: "transcode",
            success: ys,
            id: Hs.data.id,
            fileInfo: Os,
            format: As
          }, es) : postMessage({
            action: "transcode",
            success: ys,
            id: Hs.data.id
          })
        }
      }
    }! function(ss) {
      ss[ss.cTFETC1 = 0] = "cTFETC1", ss[ss.cTFETC2 = 1] = "cTFETC2", ss[ss.cTFBC1 = 2] = "cTFBC1", ss[ss.cTFBC3 = 3] = "cTFBC3", ss[ss.cTFBC4 = 4] = "cTFBC4", ss[ss.cTFBC5 = 5] = "cTFBC5", ss[ss.cTFBC7 = 6] = "cTFBC7", ss[ss.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ss[ss.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ss[ss.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ss[ss.cTFATC_RGB = 11] = "cTFATC_RGB", ss[ss.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ss[ss.cTFRGBA32 = 13] = "cTFRGBA32", ss[ss.cTFRGB565 = 14] = "cTFRGB565", ss[ss.cTFBGR565 = 15] = "cTFBGR565", ss[ss.cTFRGBA4444 = 16] = "cTFRGBA4444", ss[ss.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ss[ss.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ss[ss.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ss[ss.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ss[ss.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Ts || (Ts = {}));
    const vs = {
      JSModuleURL: `${ws.k._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${ws.k._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Us = null,
      Hs = null,
      as = 0;
    const Bs = async () => (Us || (Us = new Promise(((ss, Qs) => {
      Hs ? ss(Hs) : ws.k.LoadFileAsync(ws.k.GetBabylonScriptURL(vs.WasmModuleURL)).then((fs => {
        if ("function" !== typeof URL) return Qs("Basis transcoder requires an environment with a URL constructor");
        const Ts = URL.createObjectURL(new Blob([`(${Fs})()`], {
          type: "application/javascript"
        }));
        Hs = new Worker(Ts), async function(ss, Qs, fs) {
          return await new Promise(((Ts, Ds) => {
            const Ks = Qs => {
              "init" === Qs.data.action ? (ss.removeEventListener("message", Ks), Ts(ss)) : "error" === Qs.data.action && Ds(Qs.data.error || "error initializing worker")
            };
            ss.addEventListener("message", Ks), ss.postMessage({
              action: "init",
              url: fs ? ws.k.GetBabylonScriptURL(fs) : void 0,
              wasmBinary: Qs
            }, [Qs])
          }))
        }(Hs, fs, vs.JSModuleURL).then(ss, Qs)
      })).catch(Qs)
    }))), await Us), Os = async (ss, Qs) => {
      const fs = ss instanceof ArrayBuffer ? new Uint8Array(ss) : ss;
      return await new Promise(((ss, Ts) => {
        Bs().then((() => {
          const ws = as++,
            Ds = Qs => {
              "transcode" === Qs.data.action && Qs.data.id === ws && (Hs.removeEventListener("message", Ds), Qs.data.success ? ss(Qs.data) : Ts("Transcode is not supported on this device"))
            };
          Hs.addEventListener("message", Ds);
          const Ks = new Uint8Array(fs.byteLength);
          Ks.set(new Uint8Array(fs.buffer, fs.byteOffset, fs.byteLength)), Hs.postMessage({
            action: "transcode",
            id: ws,
            imageData: Ks,
            config: Qs,
            ignoreSupportedFormats: false
          }, [Ks.buffer])
        }), (ss => {
          Ts(ss)
        }))
      }))
    }, As = (ss, Qs) => {
      let fs = Qs._gl?.TEXTURE_2D;
      ss.isCube && (fs = Qs._gl?.TEXTURE_CUBE_MAP), Qs._bindTextureDirectly(fs, ss, !0)
    }, Ms = (ss, Qs) => {
      const fs = ss.tO();
      for (let ws = 0; ws < Qs.fileInfo.images.length; ws++) {
        const Fs = Qs.fileInfo.images[ws].levels[0];
        if (ss._invertVScale = ss.invertY, -1 === Qs.format || Qs.format === Ts.cTFRGB565)
          if (ss.type = 10, ss.format = 4, !fs._features.basisNeedsPOT || Math.log2(Fs.width) % 1 === 0 && Math.log2(Fs.height) % 1 === 0) ss._invertVScale = !ss.invertY, ss.width = Fs.width + 3 & -4, ss.height = Fs.height + 3 & -4, ss.samplingMode = 2, As(ss, fs), fs._uploadDataToTextureDirectly(ss, new Uint16Array(Fs.transcodedPixels.buffer), ws, 0, 4, !0);
          else {
            const Qs = new ls.c(fs, 2);
            ss._invertVScale = ss.invertY, Qs.type = 10, Qs.format = 4, Qs.width = Fs.width + 3 & -4, Qs.height = Fs.height + 3 & -4, As(Qs, fs), fs._uploadDataToTextureDirectly(Qs, new Uint16Array(Fs.transcodedPixels.buffer), ws, 0, 4, !0), fs._rescaleTexture(Qs, ss, fs.scenes[0], fs._getInternalFormat(4), (() => {
              fs._releaseTexture(Qs), As(ss, fs)
            }))
          }
        else {
          ss.width = Fs.width, ss.height = Fs.height, ss.generateMipMaps = Qs.fileInfo.images[ws].levels.length > 1;
          const Ts = ys.GetInternalFormatFromBasisFormat(Qs.format, fs);
          ss.format = Ts, As(ss, fs);
          const ls = Qs.fileInfo.images[ws].levels;
          for (let Qs = 0; Qs < ls.length; Qs++) {
            const Ds = ls[Qs];
            fs._uploadCompressedDataToTextureDirectly(ss, Ts, Ds.width, Ds.height, Ds.transcodedPixels, ws, Qs)
          }!fs._features.basisNeedsPOT || Math.log2(ss.width) % 1 === 0 && Math.log2(ss.height) % 1 === 0 || (Ds.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ss._cachedWrapU = Ks.f.CLAMP_ADDRESSMODE, ss._cachedWrapV = Ks.f.CLAMP_ADDRESSMODE)
        }
      }
    }, ys = {
      JSModuleURL: vs.JSModuleURL,
      WasmModuleURL: vs.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ss, Qs) => {
        let fs;
        switch (ss) {
          case Ts.cTFETC1:
            fs = 36196;
            break;
          case Ts.cTFBC1:
            fs = 33776;
            break;
          case Ts.cTFBC4:
            fs = 33779;
            break;
          case Ts.cTFASTC_4x4:
            fs = 37808;
            break;
          case Ts.cTFETC2:
            fs = 37496;
            break;
          case Ts.cTFBC7:
            fs = 36492
        }
        if (void 0 === fs) throw "The chosen Basis transcoder format is not currently supported";
        return fs
      },
      TranscodeAsync: Os,
      LoadTextureFromTranscodeResult: Ms
    };
    class es {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Qs, fs, Ts, Ds) {
        if (Array.isArray(ss)) return;
        const Ks = Qs.tO().getCaps(),
          ls = {
            supportedCompressionFormats: {
              etc1: !!Ks.etc1,
              s3tc: !!Ks.s3tc,
              pvrtc: !!Ks.pvrtc,
              etc2: !!Ks.etc2,
              astc: !!Ks.astc,
              bc7: !!Ks.bptc
            }
          };
        Os(ss, ls).then((ss => {
          const fs = ss.fileInfo.images[0].levels.length > 1 && Qs.generateMipMaps;
          Ms(Qs, ss), Qs.tO()._setCubeMapTextureParams(Qs, fs), Qs.isReady = !0, Qs.onLoadedObservable.notifyObservers(Qs), Qs.onLoadedObservable.clear(), Ts && Ts()
        })).catch((ss => {
          ws.k.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Qs.isReady = !0, Ds && Ds(ss)
        }))
      }
      loadData(ss, Qs, fs) {
        const Ts = Qs.tO().getCaps(),
          Ds = {
            supportedCompressionFormats: {
              etc1: !!Ts.etc1,
              s3tc: !!Ts.s3tc,
              pvrtc: !!Ts.pvrtc,
              etc2: !!Ts.etc2,
              astc: !!Ts.astc,
              bc7: !!Ts.bptc
            }
          };
        Os(ss, Ds).then((ss => {
          const Ts = ss.fileInfo.images[0].levels[0],
            ws = ss.fileInfo.images[0].levels.length > 1 && Qs.generateMipMaps;
          fs(Ts.width, Ts.height, ws, -1 !== ss.format, (() => {
            Ms(Qs, ss)
          }))
        })).catch((ss => {
          ws.k.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ws.k.Warn(`Failed to transcode Basis file: ${ss}`), fs(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);