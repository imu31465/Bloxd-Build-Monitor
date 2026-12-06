export const id = 662;
export const ids = [662];
export const modules = {
  56669: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _BasisTextureLoader: () => ws
    });
    var ks, os = ts(43686),
      Es = ts(41872),
      Ps = ts(44036),
      Os = ts(43417);

    function zs() {
      const ss = 0,
        Cs = 1,
        ts = 2,
        ks = 3,
        os = 6,
        Es = 8,
        Ps = 9,
        Os = 10,
        zs = 14;
      let hs = null;

      function ps(ss, Cs, ts, ks, os) {
        const Es = ss.getImageTranscodedSizeInBytes(Cs, ts, ks);
        let Ps = new Uint8Array(Es);
        if (!ss.transcodeImage(Ps, Cs, ts, ks, 1, 0)) return null;
        if (os) {
          Ps = function(ss, Cs, ts, ks) {
            const os = new Uint16Array(4),
              Es = new Uint16Array(ts * ks),
              Ps = ts / 4,
              Os = ks / 4;
            for (let zs = 0; zs < Os; zs++)
              for (let ks = 0; ks < Ps; ks++) {
                const Os = Cs + 8 * (zs * Ps + ks);
                os[0] = ss[Os] | ss[Os + 1] << 8, os[1] = ss[Os + 2] | ss[Os + 3] << 8, os[2] = (2 * (31 & os[0]) + 1 * (31 & os[1])) / 3 | (2 * (2016 & os[0]) + 1 * (2016 & os[1])) / 3 & 2016 | (2 * (63488 & os[0]) + 1 * (63488 & os[1])) / 3 & 63488, os[3] = (2 * (31 & os[1]) + 1 * (31 & os[0])) / 3 | (2 * (2016 & os[1]) + 1 * (2016 & os[0])) / 3 & 2016 | (2 * (63488 & os[1]) + 1 * (63488 & os[0])) / 3 & 63488;
                for (let Cs = 0; Cs < 4; Cs++) {
                  const Ps = ss[Os + 4 + Cs];
                  let hs = (4 * zs + Cs) * ts + 4 * ks;
                  Es[hs++] = os[3 & Ps], Es[hs++] = os[Ps >> 2 & 3], Es[hs++] = os[Ps >> 4 & 3], Es[hs] = os[Ps >> 6 & 3]
                }
              }
            return Es
          }(Ps, 0, ss.getImageWidth(Cs, ts) + 3 & -4, ss.getImageHeight(Cs, ts) + 3 & -4)
        }
        return Ps
      }
      onmessage = xs => {
        if ("init" === xs.data.action) {
          if (xs.data.url) try {
            importScripts(xs.data.url)
          } catch (Ds) {
            postMessage({
              action: "error",
              error: Ds
            })
          }
          hs || (hs = BASIS({
            wasmBinary: xs.data.wasmBinary
          })), null !== hs && hs.then((ss => {
            BASIS = ss, ss.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === xs.data.action) {
          const hs = xs.data.config,
            Ds = xs.data.imageData,
            qs = new BASIS.BasisFile(Ds),
            fs = function(ss) {
              const Cs = ss.getHasAlpha(),
                ts = ss.getNumImages(),
                ks = [];
              for (let os = 0; os < ts; os++) {
                const Cs = {
                    levels: []
                  },
                  ts = ss.getNumLevels(os);
                for (let ks = 0; ks < ts; ks++) {
                  const ts = {
                    width: ss.getImageWidth(os, ks),
                    height: ss.getImageHeight(os, ks)
                  };
                  Cs.levels.push(ts)
                }
                ks.push(Cs)
              }
              return {
                hasAlpha: Cs,
                images: ks
              }
            }(qs);
          let Hs = xs.data.ignoreSupportedFormats ? null : function(hs, ps) {
              let xs = null;
              hs.supportedCompressionFormats && (xs = hs.supportedCompressionFormats.astc ? Os : hs.supportedCompressionFormats.bc7 ? os : hs.supportedCompressionFormats.s3tc ? ps.hasAlpha ? ks : ts : hs.supportedCompressionFormats.pvrtc ? ps.hasAlpha ? Ps : Es : hs.supportedCompressionFormats.etc2 ? Cs : hs.supportedCompressionFormats.etc1 ? ss : zs);
              return xs
            }(xs.data.config, fs),
            Ts = !1;
          null === Hs && (Ts = !0, Hs = fs.hasAlpha ? ks : ts);
          let Ms = !0;
          qs.startTranscoding() || (Ms = !1);
          const ws = [];
          for (let ss = 0; ss < fs.images.length && Ms; ss++) {
            const Cs = fs.images[ss];
            if (void 0 === hs.loadSingleImage || hs.loadSingleImage === ss) {
              let ts = Cs.levels.length;
              !1 === hs.loadMipmapLevels && (ts = 1);
              for (let ks = 0; ks < ts; ks++) {
                const ts = Cs.levels[ks],
                  os = ps(qs, ss, ks, Hs, Ts);
                if (!os) {
                  Ms = !1;
                  break
                }
                ts.transcodedPixels = os, ws.push(ts.transcodedPixels.buffer)
              }
            }
          }
          qs.close(), qs.delete(), Ts && (Hs = -1), Ms ? postMessage({
            action: "transcode",
            success: Ms,
            id: xs.data.id,
            fileInfo: fs,
            format: Hs
          }, ws) : postMessage({
            action: "transcode",
            success: Ms,
            id: xs.data.id
          })
        }
      }
    }! function(ss) {
      ss[ss.cTFETC1 = 0] = "cTFETC1", ss[ss.cTFETC2 = 1] = "cTFETC2", ss[ss.cTFBC1 = 2] = "cTFBC1", ss[ss.cTFBC3 = 3] = "cTFBC3", ss[ss.cTFBC4 = 4] = "cTFBC4", ss[ss.cTFBC5 = 5] = "cTFBC5", ss[ss.cTFBC7 = 6] = "cTFBC7", ss[ss.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ss[ss.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ss[ss.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ss[ss.cTFATC_RGB = 11] = "cTFATC_RGB", ss[ss.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ss[ss.cTFRGBA32 = 13] = "cTFRGBA32", ss[ss.cTFRGB565 = 14] = "cTFRGB565", ss[ss.cTFBGR565 = 15] = "cTFBGR565", ss[ss.cTFRGBA4444 = 16] = "cTFRGBA4444", ss[ss.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ss[ss.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ss[ss.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ss[ss.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ss[ss.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(ks || (ks = {}));
    const hs = {
      JSModuleURL: `${os.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${os.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let ps = null,
      xs = null,
      Ds = 0;
    const qs = async () => (ps || (ps = new Promise(((ss, Cs) => {
      xs ? ss(xs) : os.h.LoadFileAsync(os.h.GetBabylonScriptURL(hs.WasmModuleURL)).then((ts => {
        if ("function" !== typeof URL) return Cs("Basis transcoder requires an environment with a URL constructor");
        const ks = URL.createObjectURL(new Blob([`(${zs})()`], {
          type: "application/javascript"
        }));
        xs = new Worker(ks), async function(ss, Cs, ts) {
          return await new Promise(((ks, Es) => {
            const Ps = Cs => {
              "init" === Cs.data.action ? (ss.removeEventListener("message", Ps), ks(ss)) : "error" === Cs.data.action && Es(Cs.data.error || "error initializing worker")
            };
            ss.addEventListener("message", Ps), ss.postMessage({
              action: "init",
              url: ts ? os.h.GetBabylonScriptURL(ts) : void 0,
              wasmBinary: Cs
            }, [Cs])
          }))
        }(xs, ts, hs.JSModuleURL).then(ss, Cs)
      })).catch(Cs)
    }))), await ps), fs = async (ss, Cs) => {
      const ts = ss instanceof ArrayBuffer ? new Uint8Array(ss) : ss;
      return await new Promise(((ss, ks) => {
        qs().then((() => {
          const os = Ds++,
            Es = Cs => {
              "transcode" === Cs.data.action && Cs.data.id === os && (xs.removeEventListener("message", Es), Cs.data.success ? ss(Cs.data) : ks("Transcode is not supported on this device"))
            };
          xs.addEventListener("message", Es);
          const Ps = new Uint8Array(ts.byteLength);
          Ps.set(new Uint8Array(ts.buffer, ts.byteOffset, ts.byteLength)), xs.postMessage({
            action: "transcode",
            id: os,
            imageData: Ps,
            config: Cs,
            ignoreSupportedFormats: false
          }, [Ps.buffer])
        }), (ss => {
          ks(ss)
        }))
      }))
    }, Hs = (ss, Cs) => {
      let ts = Cs._gl?.TEXTURE_2D;
      ss.isCube && (ts = Cs._gl?.TEXTURE_CUBE_MAP), Cs._bindTextureDirectly(ts, ss, !0)
    }, Ts = (ss, Cs) => {
      const ts = ss.zH();
      for (let os = 0; os < Cs.fileInfo.images.length; os++) {
        const zs = Cs.fileInfo.images[os].levels[0];
        if (ss._invertVScale = ss.invertY, -1 === Cs.format || Cs.format === ks.cTFRGB565)
          if (ss.type = 10, ss.format = 4, !ts._features.basisNeedsPOT || Math.log2(zs.width) % 1 === 0 && Math.log2(zs.height) % 1 === 0) ss._invertVScale = !ss.invertY, ss.width = zs.width + 3 & -4, ss.height = zs.height + 3 & -4, ss.samplingMode = 2, Hs(ss, ts), ts._uploadDataToTextureDirectly(ss, new Uint16Array(zs.transcodedPixels.buffer), os, 0, 4, !0);
          else {
            const Cs = new Os.e(ts, 2);
            ss._invertVScale = ss.invertY, Cs.type = 10, Cs.format = 4, Cs.width = zs.width + 3 & -4, Cs.height = zs.height + 3 & -4, Hs(Cs, ts), ts._uploadDataToTextureDirectly(Cs, new Uint16Array(zs.transcodedPixels.buffer), os, 0, 4, !0), ts._rescaleTexture(Cs, ss, ts.scenes[0], ts._getInternalFormat(4), (() => {
              ts._releaseTexture(Cs), Hs(ss, ts)
            }))
          }
        else {
          ss.width = zs.width, ss.height = zs.height, ss.generateMipMaps = Cs.fileInfo.images[os].levels.length > 1;
          const ks = Ms.GetInternalFormatFromBasisFormat(Cs.format, ts);
          ss.format = ks, Hs(ss, ts);
          const Os = Cs.fileInfo.images[os].levels;
          for (let Cs = 0; Cs < Os.length; Cs++) {
            const Es = Os[Cs];
            ts._uploadCompressedDataToTextureDirectly(ss, ks, Es.width, Es.height, Es.transcodedPixels, os, Cs)
          }!ts._features.basisNeedsPOT || Math.log2(ss.width) % 1 === 0 && Math.log2(ss.height) % 1 === 0 || (Es.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ss._cachedWrapU = Ps.f.CLAMP_ADDRESSMODE, ss._cachedWrapV = Ps.f.CLAMP_ADDRESSMODE)
        }
      }
    }, Ms = {
      JSModuleURL: hs.JSModuleURL,
      WasmModuleURL: hs.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ss, Cs) => {
        let ts;
        switch (ss) {
          case ks.cTFETC1:
            ts = 36196;
            break;
          case ks.cTFBC1:
            ts = 33776;
            break;
          case ks.cTFBC4:
            ts = 33779;
            break;
          case ks.cTFASTC_4x4:
            ts = 37808;
            break;
          case ks.cTFETC2:
            ts = 37496;
            break;
          case ks.cTFBC7:
            ts = 36492
        }
        if (void 0 === ts) throw "The chosen Basis transcoder format is not currently supported";
        return ts
      },
      TranscodeAsync: fs,
      LoadTextureFromTranscodeResult: Ts
    };
    class ws {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Cs, ts, ks, Es) {
        if (Array.isArray(ss)) return;
        const Ps = Cs.zH().getCaps(),
          Os = {
            supportedCompressionFormats: {
              etc1: !!Ps.etc1,
              s3tc: !!Ps.s3tc,
              pvrtc: !!Ps.pvrtc,
              etc2: !!Ps.etc2,
              astc: !!Ps.astc,
              bc7: !!Ps.bptc
            }
          };
        fs(ss, Os).then((ss => {
          const ts = ss.fileInfo.images[0].levels.length > 1 && Cs.generateMipMaps;
          Ts(Cs, ss), Cs.zH()._setCubeMapTextureParams(Cs, ts), Cs.isReady = !0, Cs.onLoadedObservable.notifyObservers(Cs), Cs.onLoadedObservable.clear(), ks && ks()
        })).catch((ss => {
          os.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Cs.isReady = !0, Es && Es(ss)
        }))
      }
      loadData(ss, Cs, ts) {
        const ks = Cs.zH().getCaps(),
          Es = {
            supportedCompressionFormats: {
              etc1: !!ks.etc1,
              s3tc: !!ks.s3tc,
              pvrtc: !!ks.pvrtc,
              etc2: !!ks.etc2,
              astc: !!ks.astc,
              bc7: !!ks.bptc
            }
          };
        fs(ss, Es).then((ss => {
          const ks = ss.fileInfo.images[0].levels[0],
            os = ss.fileInfo.images[0].levels.length > 1 && Cs.generateMipMaps;
          ts(ks.width, ks.height, os, -1 !== ss.format, (() => {
            Ts(Cs, ss)
          }))
        })).catch((ss => {
          os.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), os.h.Warn(`Failed to transcode Basis file: ${ss}`), ts(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);