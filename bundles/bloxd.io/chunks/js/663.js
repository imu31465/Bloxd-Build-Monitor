export const id = 663;
export const ids = [663];
export const modules = {
  56692: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _BasisTextureLoader: () => Os
    });
    var fs, Bs = xs(43823),
      Gs = xs(42004),
      Ys = xs(44225),
      Xs = xs(43560);

    function rs() {
      const ss = 0,
        ds = 1,
        xs = 2,
        fs = 3,
        Bs = 6,
        Gs = 8,
        Ys = 9,
        Xs = 10,
        rs = 14;
      let Es = null;

      function qs(ss, ds, xs, fs, Bs) {
        const Gs = ss.getImageTranscodedSizeInBytes(ds, xs, fs);
        let Ys = new Uint8Array(Gs);
        if (!ss.transcodeImage(Ys, ds, xs, fs, 1, 0)) return null;
        if (Bs) {
          Ys = function(ss, ds, xs, fs) {
            const Bs = new Uint16Array(4),
              Gs = new Uint16Array(xs * fs),
              Ys = xs / 4,
              Xs = fs / 4;
            for (let rs = 0; rs < Xs; rs++)
              for (let fs = 0; fs < Ys; fs++) {
                const Xs = ds + 8 * (rs * Ys + fs);
                Bs[0] = ss[Xs] | ss[Xs + 1] << 8, Bs[1] = ss[Xs + 2] | ss[Xs + 3] << 8, Bs[2] = (2 * (31 & Bs[0]) + 1 * (31 & Bs[1])) / 3 | (2 * (2016 & Bs[0]) + 1 * (2016 & Bs[1])) / 3 & 2016 | (2 * (63488 & Bs[0]) + 1 * (63488 & Bs[1])) / 3 & 63488, Bs[3] = (2 * (31 & Bs[1]) + 1 * (31 & Bs[0])) / 3 | (2 * (2016 & Bs[1]) + 1 * (2016 & Bs[0])) / 3 & 2016 | (2 * (63488 & Bs[1]) + 1 * (63488 & Bs[0])) / 3 & 63488;
                for (let ds = 0; ds < 4; ds++) {
                  const Ys = ss[Xs + 4 + ds];
                  let Es = (4 * rs + ds) * xs + 4 * fs;
                  Gs[Es++] = Bs[3 & Ys], Gs[Es++] = Bs[Ys >> 2 & 3], Gs[Es++] = Bs[Ys >> 4 & 3], Gs[Es] = Bs[Ys >> 6 & 3]
                }
              }
            return Gs
          }(Ys, 0, ss.getImageWidth(ds, xs) + 3 & -4, ss.getImageHeight(ds, xs) + 3 & -4)
        }
        return Ys
      }
      onmessage = Ns => {
        if ("init" === Ns.data.action) {
          if (Ns.data.url) try {
            importScripts(Ns.data.url)
          } catch (Ks) {
            postMessage({
              action: "error",
              error: Ks
            })
          }
          Es || (Es = BASIS({
            wasmBinary: Ns.data.wasmBinary
          })), null !== Es && Es.then((ss => {
            BASIS = ss, ss.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Ns.data.action) {
          const Es = Ns.data.config,
            Ks = Ns.data.imageData,
            ws = new BASIS.BasisFile(Ks),
            Ls = function(ss) {
              const ds = ss.getHasAlpha(),
                xs = ss.getNumImages(),
                fs = [];
              for (let Bs = 0; Bs < xs; Bs++) {
                const ds = {
                    levels: []
                  },
                  xs = ss.getNumLevels(Bs);
                for (let fs = 0; fs < xs; fs++) {
                  const xs = {
                    width: ss.getImageWidth(Bs, fs),
                    height: ss.getImageHeight(Bs, fs)
                  };
                  ds.levels.push(xs)
                }
                fs.push(ds)
              }
              return {
                hasAlpha: ds,
                images: fs
              }
            }(ws);
          let Vs = Ns.data.ignoreSupportedFormats ? null : function(Es, qs) {
              let Ns = null;
              Es.supportedCompressionFormats && (Ns = Es.supportedCompressionFormats.astc ? Xs : Es.supportedCompressionFormats.bc7 ? Bs : Es.supportedCompressionFormats.s3tc ? qs.hasAlpha ? fs : xs : Es.supportedCompressionFormats.pvrtc ? qs.hasAlpha ? Ys : Gs : Es.supportedCompressionFormats.etc2 ? ds : Es.supportedCompressionFormats.etc1 ? ss : rs);
              return Ns
            }(Ns.data.config, Ls),
            Fs = !1;
          null === Vs && (Fs = !0, Vs = Ls.hasAlpha ? fs : xs);
          let is = !0;
          ws.startTranscoding() || (is = !1);
          const Os = [];
          for (let ss = 0; ss < Ls.images.length && is; ss++) {
            const ds = Ls.images[ss];
            if (void 0 === Es.loadSingleImage || Es.loadSingleImage === ss) {
              let xs = ds.levels.length;
              !1 === Es.loadMipmapLevels && (xs = 1);
              for (let fs = 0; fs < xs; fs++) {
                const xs = ds.levels[fs],
                  Bs = qs(ws, ss, fs, Vs, Fs);
                if (!Bs) {
                  is = !1;
                  break
                }
                xs.transcodedPixels = Bs, Os.push(xs.transcodedPixels.buffer)
              }
            }
          }
          ws.close(), ws.delete(), Fs && (Vs = -1), is ? postMessage({
            action: "transcode",
            success: is,
            id: Ns.data.id,
            fileInfo: Ls,
            format: Vs
          }, Os) : postMessage({
            action: "transcode",
            success: is,
            id: Ns.data.id
          })
        }
      }
    }! function(ss) {
      ss[ss.cTFETC1 = 0] = "cTFETC1", ss[ss.cTFETC2 = 1] = "cTFETC2", ss[ss.cTFBC1 = 2] = "cTFBC1", ss[ss.cTFBC3 = 3] = "cTFBC3", ss[ss.cTFBC4 = 4] = "cTFBC4", ss[ss.cTFBC5 = 5] = "cTFBC5", ss[ss.cTFBC7 = 6] = "cTFBC7", ss[ss.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ss[ss.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ss[ss.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ss[ss.cTFATC_RGB = 11] = "cTFATC_RGB", ss[ss.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ss[ss.cTFRGBA32 = 13] = "cTFRGBA32", ss[ss.cTFRGB565 = 14] = "cTFRGB565", ss[ss.cTFBGR565 = 15] = "cTFBGR565", ss[ss.cTFRGBA4444 = 16] = "cTFRGBA4444", ss[ss.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ss[ss.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ss[ss.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ss[ss.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ss[ss.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(fs || (fs = {}));
    const Es = {
      JSModuleURL: `${Bs.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Bs.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let qs = null,
      Ns = null,
      Ks = 0;
    const ws = async () => (qs || (qs = new Promise(((ss, ds) => {
      Ns ? ss(Ns) : Bs.f.LoadFileAsync(Bs.f.GetBabylonScriptURL(Es.WasmModuleURL)).then((xs => {
        if ("function" !== typeof URL) return ds("Basis transcoder requires an environment with a URL constructor");
        const fs = URL.createObjectURL(new Blob([`(${rs})()`], {
          type: "application/javascript"
        }));
        Ns = new Worker(fs), async function(ss, ds, xs) {
          return await new Promise(((fs, Gs) => {
            const Ys = ds => {
              "init" === ds.data.action ? (ss.removeEventListener("message", Ys), fs(ss)) : "error" === ds.data.action && Gs(ds.data.error || "error initializing worker")
            };
            ss.addEventListener("message", Ys), ss.postMessage({
              action: "init",
              url: xs ? Bs.f.GetBabylonScriptURL(xs) : void 0,
              wasmBinary: ds
            }, [ds])
          }))
        }(Ns, xs, Es.JSModuleURL).then(ss, ds)
      })).catch(ds)
    }))), await qs), Ls = async (ss, ds) => {
      const xs = ss instanceof ArrayBuffer ? new Uint8Array(ss) : ss;
      return await new Promise(((ss, fs) => {
        ws().then((() => {
          const Bs = Ks++,
            Gs = ds => {
              "transcode" === ds.data.action && ds.data.id === Bs && (Ns.removeEventListener("message", Gs), ds.data.success ? ss(ds.data) : fs("Transcode is not supported on this device"))
            };
          Ns.addEventListener("message", Gs);
          const Ys = new Uint8Array(xs.byteLength);
          Ys.set(new Uint8Array(xs.buffer, xs.byteOffset, xs.byteLength)), Ns.postMessage({
            action: "transcode",
            id: Bs,
            imageData: Ys,
            config: ds,
            ignoreSupportedFormats: false
          }, [Ys.buffer])
        }), (ss => {
          fs(ss)
        }))
      }))
    }, Vs = (ss, ds) => {
      let xs = ds._gl?.TEXTURE_2D;
      ss.isCube && (xs = ds._gl?.TEXTURE_CUBE_MAP), ds._bindTextureDirectly(xs, ss, !0)
    }, Fs = (ss, ds) => {
      const xs = ss.IK();
      for (let Bs = 0; Bs < ds.fileInfo.images.length; Bs++) {
        const rs = ds.fileInfo.images[Bs].levels[0];
        if (ss._invertVScale = ss.invertY, -1 === ds.format || ds.format === fs.cTFRGB565)
          if (ss.type = 10, ss.format = 4, !xs._features.basisNeedsPOT || Math.log2(rs.width) % 1 === 0 && Math.log2(rs.height) % 1 === 0) ss._invertVScale = !ss.invertY, ss.width = rs.width + 3 & -4, ss.height = rs.height + 3 & -4, ss.samplingMode = 2, Vs(ss, xs), xs._uploadDataToTextureDirectly(ss, new Uint16Array(rs.transcodedPixels.buffer), Bs, 0, 4, !0);
          else {
            const ds = new Xs.b(xs, 2);
            ss._invertVScale = ss.invertY, ds.type = 10, ds.format = 4, ds.width = rs.width + 3 & -4, ds.height = rs.height + 3 & -4, Vs(ds, xs), xs._uploadDataToTextureDirectly(ds, new Uint16Array(rs.transcodedPixels.buffer), Bs, 0, 4, !0), xs._rescaleTexture(ds, ss, xs.scenes[0], xs._getInternalFormat(4), (() => {
              xs._releaseTexture(ds), Vs(ss, xs)
            }))
          }
        else {
          ss.width = rs.width, ss.height = rs.height, ss.generateMipMaps = ds.fileInfo.images[Bs].levels.length > 1;
          const fs = is.GetInternalFormatFromBasisFormat(ds.format, xs);
          ss.format = fs, Vs(ss, xs);
          const Xs = ds.fileInfo.images[Bs].levels;
          for (let ds = 0; ds < Xs.length; ds++) {
            const Gs = Xs[ds];
            xs._uploadCompressedDataToTextureDirectly(ss, fs, Gs.width, Gs.height, Gs.transcodedPixels, Bs, ds)
          }!xs._features.basisNeedsPOT || Math.log2(ss.width) % 1 === 0 && Math.log2(ss.height) % 1 === 0 || (Gs.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ss._cachedWrapU = Ys.i.CLAMP_ADDRESSMODE, ss._cachedWrapV = Ys.i.CLAMP_ADDRESSMODE)
        }
      }
    }, is = {
      JSModuleURL: Es.JSModuleURL,
      WasmModuleURL: Es.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ss, ds) => {
        let xs;
        switch (ss) {
          case fs.cTFETC1:
            xs = 36196;
            break;
          case fs.cTFBC1:
            xs = 33776;
            break;
          case fs.cTFBC4:
            xs = 33779;
            break;
          case fs.cTFASTC_4x4:
            xs = 37808;
            break;
          case fs.cTFETC2:
            xs = 37496;
            break;
          case fs.cTFBC7:
            xs = 36492
        }
        if (void 0 === xs) throw "The chosen Basis transcoder format is not currently supported";
        return xs
      },
      TranscodeAsync: Ls,
      LoadTextureFromTranscodeResult: Fs
    };
    class Os {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ds, xs, fs, Gs) {
        if (Array.isArray(ss)) return;
        const Ys = ds.IK().getCaps(),
          Xs = {
            supportedCompressionFormats: {
              etc1: !!Ys.etc1,
              s3tc: !!Ys.s3tc,
              pvrtc: !!Ys.pvrtc,
              etc2: !!Ys.etc2,
              astc: !!Ys.astc,
              bc7: !!Ys.bptc
            }
          };
        Ls(ss, Xs).then((ss => {
          const xs = ss.fileInfo.images[0].levels.length > 1 && ds.generateMipMaps;
          Fs(ds, ss), ds.IK()._setCubeMapTextureParams(ds, xs), ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), fs && fs()
        })).catch((ss => {
          Bs.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ds.isReady = !0, Gs && Gs(ss)
        }))
      }
      loadData(ss, ds, xs) {
        const fs = ds.IK().getCaps(),
          Gs = {
            supportedCompressionFormats: {
              etc1: !!fs.etc1,
              s3tc: !!fs.s3tc,
              pvrtc: !!fs.pvrtc,
              etc2: !!fs.etc2,
              astc: !!fs.astc,
              bc7: !!fs.bptc
            }
          };
        Ls(ss, Gs).then((ss => {
          const fs = ss.fileInfo.images[0].levels[0],
            Bs = ss.fileInfo.images[0].levels.length > 1 && ds.generateMipMaps;
          xs(fs.width, fs.height, Bs, -1 !== ss.format, (() => {
            Fs(ds, ss)
          }))
        })).catch((ss => {
          Bs.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Bs.f.Warn(`Failed to transcode Basis file: ${ss}`), xs(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);