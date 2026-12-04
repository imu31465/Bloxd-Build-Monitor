export const id = 662;
export const ids = [662];
export const modules = {
  56695: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _BasisTextureLoader: () => ts
    });
    var Ps, as = qs(43637),
      Ys = qs(41789),
      bs = qs(44014),
      gs = qs(43358);

    function vs() {
      const ss = 0,
        Ms = 1,
        qs = 2,
        Ps = 3,
        as = 6,
        Ys = 8,
        bs = 9,
        gs = 10,
        vs = 14;
      let Fs = null;

      function zs(ss, Ms, qs, Ps, as) {
        const Ys = ss.getImageTranscodedSizeInBytes(Ms, qs, Ps);
        let bs = new Uint8Array(Ys);
        if (!ss.transcodeImage(bs, Ms, qs, Ps, 1, 0)) return null;
        if (as) {
          bs = function(ss, Ms, qs, Ps) {
            const as = new Uint16Array(4),
              Ys = new Uint16Array(qs * Ps),
              bs = qs / 4,
              gs = Ps / 4;
            for (let vs = 0; vs < gs; vs++)
              for (let Ps = 0; Ps < bs; Ps++) {
                const gs = Ms + 8 * (vs * bs + Ps);
                as[0] = ss[gs] | ss[gs + 1] << 8, as[1] = ss[gs + 2] | ss[gs + 3] << 8, as[2] = (2 * (31 & as[0]) + 1 * (31 & as[1])) / 3 | (2 * (2016 & as[0]) + 1 * (2016 & as[1])) / 3 & 2016 | (2 * (63488 & as[0]) + 1 * (63488 & as[1])) / 3 & 63488, as[3] = (2 * (31 & as[1]) + 1 * (31 & as[0])) / 3 | (2 * (2016 & as[1]) + 1 * (2016 & as[0])) / 3 & 2016 | (2 * (63488 & as[1]) + 1 * (63488 & as[0])) / 3 & 63488;
                for (let Ms = 0; Ms < 4; Ms++) {
                  const bs = ss[gs + 4 + Ms];
                  let Fs = (4 * vs + Ms) * qs + 4 * Ps;
                  Ys[Fs++] = as[3 & bs], Ys[Fs++] = as[bs >> 2 & 3], Ys[Fs++] = as[bs >> 4 & 3], Ys[Fs] = as[bs >> 6 & 3]
                }
              }
            return Ys
          }(bs, 0, ss.getImageWidth(Ms, qs) + 3 & -4, ss.getImageHeight(Ms, qs) + 3 & -4)
        }
        return bs
      }
      onmessage = Xs => {
        if ("init" === Xs.data.action) {
          if (Xs.data.url) try {
            importScripts(Xs.data.url)
          } catch (ds) {
            postMessage({
              action: "error",
              error: ds
            })
          }
          Fs || (Fs = BASIS({
            wasmBinary: Xs.data.wasmBinary
          })), null !== Fs && Fs.then((ss => {
            BASIS = ss, ss.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Xs.data.action) {
          const Fs = Xs.data.config,
            ds = Xs.data.imageData,
            os = new BASIS.BasisFile(ds),
            Bs = function(ss) {
              const Ms = ss.getHasAlpha(),
                qs = ss.getNumImages(),
                Ps = [];
              for (let as = 0; as < qs; as++) {
                const Ms = {
                    levels: []
                  },
                  qs = ss.getNumLevels(as);
                for (let Ps = 0; Ps < qs; Ps++) {
                  const qs = {
                    width: ss.getImageWidth(as, Ps),
                    height: ss.getImageHeight(as, Ps)
                  };
                  Ms.levels.push(qs)
                }
                Ps.push(Ms)
              }
              return {
                hasAlpha: Ms,
                images: Ps
              }
            }(os);
          let Os = Xs.data.ignoreSupportedFormats ? null : function(Fs, zs) {
              let Xs = null;
              Fs.supportedCompressionFormats && (Xs = Fs.supportedCompressionFormats.astc ? gs : Fs.supportedCompressionFormats.bc7 ? as : Fs.supportedCompressionFormats.s3tc ? zs.hasAlpha ? Ps : qs : Fs.supportedCompressionFormats.pvrtc ? zs.hasAlpha ? bs : Ys : Fs.supportedCompressionFormats.etc2 ? Ms : Fs.supportedCompressionFormats.etc1 ? ss : vs);
              return Xs
            }(Xs.data.config, Bs),
            is = !1;
          null === Os && (is = !0, Os = Bs.hasAlpha ? Ps : qs);
          let Ds = !0;
          os.startTranscoding() || (Ds = !1);
          const ts = [];
          for (let ss = 0; ss < Bs.images.length && Ds; ss++) {
            const Ms = Bs.images[ss];
            if (void 0 === Fs.loadSingleImage || Fs.loadSingleImage === ss) {
              let qs = Ms.levels.length;
              !1 === Fs.loadMipmapLevels && (qs = 1);
              for (let Ps = 0; Ps < qs; Ps++) {
                const qs = Ms.levels[Ps],
                  as = zs(os, ss, Ps, Os, is);
                if (!as) {
                  Ds = !1;
                  break
                }
                qs.transcodedPixels = as, ts.push(qs.transcodedPixels.buffer)
              }
            }
          }
          os.close(), os.delete(), is && (Os = -1), Ds ? postMessage({
            action: "transcode",
            success: Ds,
            id: Xs.data.id,
            fileInfo: Bs,
            format: Os
          }, ts) : postMessage({
            action: "transcode",
            success: Ds,
            id: Xs.data.id
          })
        }
      }
    }! function(ss) {
      ss[ss.cTFETC1 = 0] = "cTFETC1", ss[ss.cTFETC2 = 1] = "cTFETC2", ss[ss.cTFBC1 = 2] = "cTFBC1", ss[ss.cTFBC3 = 3] = "cTFBC3", ss[ss.cTFBC4 = 4] = "cTFBC4", ss[ss.cTFBC5 = 5] = "cTFBC5", ss[ss.cTFBC7 = 6] = "cTFBC7", ss[ss.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ss[ss.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ss[ss.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ss[ss.cTFATC_RGB = 11] = "cTFATC_RGB", ss[ss.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ss[ss.cTFRGBA32 = 13] = "cTFRGBA32", ss[ss.cTFRGB565 = 14] = "cTFRGB565", ss[ss.cTFBGR565 = 15] = "cTFBGR565", ss[ss.cTFRGBA4444 = 16] = "cTFRGBA4444", ss[ss.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ss[ss.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ss[ss.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ss[ss.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ss[ss.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Ps || (Ps = {}));
    const Fs = {
      JSModuleURL: `${as.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${as.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let zs = null,
      Xs = null,
      ds = 0;
    const os = async () => (zs || (zs = new Promise(((ss, Ms) => {
      Xs ? ss(Xs) : as.j.LoadFileAsync(as.j.GetBabylonScriptURL(Fs.WasmModuleURL)).then((qs => {
        if ("function" !== typeof URL) return Ms("Basis transcoder requires an environment with a URL constructor");
        const Ps = URL.createObjectURL(new Blob([`(${vs})()`], {
          type: "application/javascript"
        }));
        Xs = new Worker(Ps), async function(ss, Ms, qs) {
          return await new Promise(((Ps, Ys) => {
            const bs = Ms => {
              "init" === Ms.data.action ? (ss.removeEventListener("message", bs), Ps(ss)) : "error" === Ms.data.action && Ys(Ms.data.error || "error initializing worker")
            };
            ss.addEventListener("message", bs), ss.postMessage({
              action: "init",
              url: qs ? as.j.GetBabylonScriptURL(qs) : void 0,
              wasmBinary: Ms
            }, [Ms])
          }))
        }(Xs, qs, Fs.JSModuleURL).then(ss, Ms)
      })).catch(Ms)
    }))), await zs), Bs = async (ss, Ms) => {
      const qs = ss instanceof ArrayBuffer ? new Uint8Array(ss) : ss;
      return await new Promise(((ss, Ps) => {
        os().then((() => {
          const as = ds++,
            Ys = Ms => {
              "transcode" === Ms.data.action && Ms.data.id === as && (Xs.removeEventListener("message", Ys), Ms.data.success ? ss(Ms.data) : Ps("Transcode is not supported on this device"))
            };
          Xs.addEventListener("message", Ys);
          const bs = new Uint8Array(qs.byteLength);
          bs.set(new Uint8Array(qs.buffer, qs.byteOffset, qs.byteLength)), Xs.postMessage({
            action: "transcode",
            id: as,
            imageData: bs,
            config: Ms,
            ignoreSupportedFormats: false
          }, [bs.buffer])
        }), (ss => {
          Ps(ss)
        }))
      }))
    }, Os = (ss, Ms) => {
      let qs = Ms._gl?.TEXTURE_2D;
      ss.isCube && (qs = Ms._gl?.TEXTURE_CUBE_MAP), Ms._bindTextureDirectly(qs, ss, !0)
    }, is = (ss, Ms) => {
      const qs = ss.hB();
      for (let as = 0; as < Ms.fileInfo.images.length; as++) {
        const vs = Ms.fileInfo.images[as].levels[0];
        if (ss._invertVScale = ss.invertY, -1 === Ms.format || Ms.format === Ps.cTFRGB565)
          if (ss.type = 10, ss.format = 4, !qs._features.basisNeedsPOT || Math.log2(vs.width) % 1 === 0 && Math.log2(vs.height) % 1 === 0) ss._invertVScale = !ss.invertY, ss.width = vs.width + 3 & -4, ss.height = vs.height + 3 & -4, ss.samplingMode = 2, Os(ss, qs), qs._uploadDataToTextureDirectly(ss, new Uint16Array(vs.transcodedPixels.buffer), as, 0, 4, !0);
          else {
            const Ms = new gs.e(qs, 2);
            ss._invertVScale = ss.invertY, Ms.type = 10, Ms.format = 4, Ms.width = vs.width + 3 & -4, Ms.height = vs.height + 3 & -4, Os(Ms, qs), qs._uploadDataToTextureDirectly(Ms, new Uint16Array(vs.transcodedPixels.buffer), as, 0, 4, !0), qs._rescaleTexture(Ms, ss, qs.scenes[0], qs._getInternalFormat(4), (() => {
              qs._releaseTexture(Ms), Os(ss, qs)
            }))
          }
        else {
          ss.width = vs.width, ss.height = vs.height, ss.generateMipMaps = Ms.fileInfo.images[as].levels.length > 1;
          const Ps = Ds.GetInternalFormatFromBasisFormat(Ms.format, qs);
          ss.format = Ps, Os(ss, qs);
          const gs = Ms.fileInfo.images[as].levels;
          for (let Ms = 0; Ms < gs.length; Ms++) {
            const Ys = gs[Ms];
            qs._uploadCompressedDataToTextureDirectly(ss, Ps, Ys.width, Ys.height, Ys.transcodedPixels, as, Ms)
          }!qs._features.basisNeedsPOT || Math.log2(ss.width) % 1 === 0 && Math.log2(ss.height) % 1 === 0 || (Ys.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ss._cachedWrapU = bs.e.CLAMP_ADDRESSMODE, ss._cachedWrapV = bs.e.CLAMP_ADDRESSMODE)
        }
      }
    }, Ds = {
      JSModuleURL: Fs.JSModuleURL,
      WasmModuleURL: Fs.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ss, Ms) => {
        let qs;
        switch (ss) {
          case Ps.cTFETC1:
            qs = 36196;
            break;
          case Ps.cTFBC1:
            qs = 33776;
            break;
          case Ps.cTFBC4:
            qs = 33779;
            break;
          case Ps.cTFASTC_4x4:
            qs = 37808;
            break;
          case Ps.cTFETC2:
            qs = 37496;
            break;
          case Ps.cTFBC7:
            qs = 36492
        }
        if (void 0 === qs) throw "The chosen Basis transcoder format is not currently supported";
        return qs
      },
      TranscodeAsync: Bs,
      LoadTextureFromTranscodeResult: is
    };
    class ts {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Ms, qs, Ps, Ys) {
        if (Array.isArray(ss)) return;
        const bs = Ms.hB().getCaps(),
          gs = {
            supportedCompressionFormats: {
              etc1: !!bs.etc1,
              s3tc: !!bs.s3tc,
              pvrtc: !!bs.pvrtc,
              etc2: !!bs.etc2,
              astc: !!bs.astc,
              bc7: !!bs.bptc
            }
          };
        Bs(ss, gs).then((ss => {
          const qs = ss.fileInfo.images[0].levels.length > 1 && Ms.generateMipMaps;
          is(Ms, ss), Ms.hB()._setCubeMapTextureParams(Ms, qs), Ms.isReady = !0, Ms.onLoadedObservable.notifyObservers(Ms), Ms.onLoadedObservable.clear(), Ps && Ps()
        })).catch((ss => {
          as.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Ms.isReady = !0, Ys && Ys(ss)
        }))
      }
      loadData(ss, Ms, qs) {
        const Ps = Ms.hB().getCaps(),
          Ys = {
            supportedCompressionFormats: {
              etc1: !!Ps.etc1,
              s3tc: !!Ps.s3tc,
              pvrtc: !!Ps.pvrtc,
              etc2: !!Ps.etc2,
              astc: !!Ps.astc,
              bc7: !!Ps.bptc
            }
          };
        Bs(ss, Ys).then((ss => {
          const Ps = ss.fileInfo.images[0].levels[0],
            as = ss.fileInfo.images[0].levels.length > 1 && Ms.generateMipMaps;
          qs(Ps.width, Ps.height, as, -1 !== ss.format, (() => {
            is(Ms, ss)
          }))
        })).catch((ss => {
          as.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), as.j.Warn(`Failed to transcode Basis file: ${ss}`), qs(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);