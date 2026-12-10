export const id = 676;
export const ids = [676];
export const modules = {
  57676: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _BasisTextureLoader: () => ls
    });
    var us, ns = Gs(44603),
      cs = Gs(42727),
      Es = Gs(44985),
      Ks = Gs(44356);

    function bs() {
      const ss = 0,
        ws = 1,
        Gs = 2,
        us = 3,
        ns = 6,
        cs = 8,
        Es = 9,
        Ks = 10,
        bs = 14;
      let os = null;

      function Zs(ss, ws, Gs, us, ns) {
        const cs = ss.getImageTranscodedSizeInBytes(ws, Gs, us);
        let Es = new Uint8Array(cs);
        if (!ss.transcodeImage(Es, ws, Gs, us, 1, 0)) return null;
        if (ns) {
          Es = function(ss, ws, Gs, us) {
            const ns = new Uint16Array(4),
              cs = new Uint16Array(Gs * us),
              Es = Gs / 4,
              Ks = us / 4;
            for (let bs = 0; bs < Ks; bs++)
              for (let us = 0; us < Es; us++) {
                const Ks = ws + 8 * (bs * Es + us);
                ns[0] = ss[Ks] | ss[Ks + 1] << 8, ns[1] = ss[Ks + 2] | ss[Ks + 3] << 8, ns[2] = (2 * (31 & ns[0]) + 1 * (31 & ns[1])) / 3 | (2 * (2016 & ns[0]) + 1 * (2016 & ns[1])) / 3 & 2016 | (2 * (63488 & ns[0]) + 1 * (63488 & ns[1])) / 3 & 63488, ns[3] = (2 * (31 & ns[1]) + 1 * (31 & ns[0])) / 3 | (2 * (2016 & ns[1]) + 1 * (2016 & ns[0])) / 3 & 2016 | (2 * (63488 & ns[1]) + 1 * (63488 & ns[0])) / 3 & 63488;
                for (let ws = 0; ws < 4; ws++) {
                  const Es = ss[Ks + 4 + ws];
                  let os = (4 * bs + ws) * Gs + 4 * us;
                  cs[os++] = ns[3 & Es], cs[os++] = ns[Es >> 2 & 3], cs[os++] = ns[Es >> 4 & 3], cs[os] = ns[Es >> 6 & 3]
                }
              }
            return cs
          }(Es, 0, ss.getImageWidth(ws, Gs) + 3 & -4, ss.getImageHeight(ws, Gs) + 3 & -4)
        }
        return Es
      }
      onmessage = Us => {
        if ("init" === Us.data.action) {
          if (Us.data.url) try {
            importScripts(Us.data.url)
          } catch (Ps) {
            postMessage({
              action: "error",
              error: Ps
            })
          }
          os || (os = BASIS({
            wasmBinary: Us.data.wasmBinary
          })), null !== os && os.then((ss => {
            BASIS = ss, ss.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Us.data.action) {
          const os = Us.data.config,
            Ps = Us.data.imageData,
            xs = new BASIS.BasisFile(Ps),
            qs = function(ss) {
              const ws = ss.getHasAlpha(),
                Gs = ss.getNumImages(),
                us = [];
              for (let ns = 0; ns < Gs; ns++) {
                const ws = {
                    levels: []
                  },
                  Gs = ss.getNumLevels(ns);
                for (let us = 0; us < Gs; us++) {
                  const Gs = {
                    width: ss.getImageWidth(ns, us),
                    height: ss.getImageHeight(ns, us)
                  };
                  ws.levels.push(Gs)
                }
                us.push(ws)
              }
              return {
                hasAlpha: ws,
                images: us
              }
            }(xs);
          let ks = Us.data.ignoreSupportedFormats ? null : function(os, Zs) {
              let Us = null;
              os.supportedCompressionFormats && (Us = os.supportedCompressionFormats.astc ? Ks : os.supportedCompressionFormats.bc7 ? ns : os.supportedCompressionFormats.s3tc ? Zs.hasAlpha ? us : Gs : os.supportedCompressionFormats.pvrtc ? Zs.hasAlpha ? Es : cs : os.supportedCompressionFormats.etc2 ? ws : os.supportedCompressionFormats.etc1 ? ss : bs);
              return Us
            }(Us.data.config, qs),
            Qs = !1;
          null === ks && (Qs = !0, ks = qs.hasAlpha ? us : Gs);
          let Ms = !0;
          xs.startTranscoding() || (Ms = !1);
          const ls = [];
          for (let ss = 0; ss < qs.images.length && Ms; ss++) {
            const ws = qs.images[ss];
            if (void 0 === os.loadSingleImage || os.loadSingleImage === ss) {
              let Gs = ws.levels.length;
              !1 === os.loadMipmapLevels && (Gs = 1);
              for (let us = 0; us < Gs; us++) {
                const Gs = ws.levels[us],
                  ns = Zs(xs, ss, us, ks, Qs);
                if (!ns) {
                  Ms = !1;
                  break
                }
                Gs.transcodedPixels = ns, ls.push(Gs.transcodedPixels.buffer)
              }
            }
          }
          xs.close(), xs.delete(), Qs && (ks = -1), Ms ? postMessage({
            action: "transcode",
            success: Ms,
            id: Us.data.id,
            fileInfo: qs,
            format: ks
          }, ls) : postMessage({
            action: "transcode",
            success: Ms,
            id: Us.data.id
          })
        }
      }
    }! function(ss) {
      ss[ss.cTFETC1 = 0] = "cTFETC1", ss[ss.cTFETC2 = 1] = "cTFETC2", ss[ss.cTFBC1 = 2] = "cTFBC1", ss[ss.cTFBC3 = 3] = "cTFBC3", ss[ss.cTFBC4 = 4] = "cTFBC4", ss[ss.cTFBC5 = 5] = "cTFBC5", ss[ss.cTFBC7 = 6] = "cTFBC7", ss[ss.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ss[ss.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ss[ss.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ss[ss.cTFATC_RGB = 11] = "cTFATC_RGB", ss[ss.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ss[ss.cTFRGBA32 = 13] = "cTFRGBA32", ss[ss.cTFRGB565 = 14] = "cTFRGB565", ss[ss.cTFBGR565 = 15] = "cTFBGR565", ss[ss.cTFRGBA4444 = 16] = "cTFRGBA4444", ss[ss.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ss[ss.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ss[ss.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ss[ss.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ss[ss.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(us || (us = {}));
    const os = {
      JSModuleURL: `${ns.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${ns.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Zs = null,
      Us = null,
      Ps = 0;
    const xs = async () => (Zs || (Zs = new Promise(((ss, ws) => {
      Us ? ss(Us) : ns.h.LoadFileAsync(ns.h.GetBabylonScriptURL(os.WasmModuleURL)).then((Gs => {
        if ("function" !== typeof URL) return ws("Basis transcoder requires an environment with a URL constructor");
        const us = URL.createObjectURL(new Blob([`(${bs})()`], {
          type: "application/javascript"
        }));
        Us = new Worker(us), async function(ss, ws, Gs) {
          return await new Promise(((us, cs) => {
            const Es = ws => {
              "init" === ws.data.action ? (ss.removeEventListener("message", Es), us(ss)) : "error" === ws.data.action && cs(ws.data.error || "error initializing worker")
            };
            ss.addEventListener("message", Es), ss.postMessage({
              action: "init",
              url: Gs ? ns.h.GetBabylonScriptURL(Gs) : void 0,
              wasmBinary: ws
            }, [ws])
          }))
        }(Us, Gs, os.JSModuleURL).then(ss, ws)
      })).catch(ws)
    }))), await Zs), qs = async (ss, ws) => {
      const Gs = ss instanceof ArrayBuffer ? new Uint8Array(ss) : ss;
      return await new Promise(((ss, us) => {
        xs().then((() => {
          const ns = Ps++,
            cs = ws => {
              "transcode" === ws.data.action && ws.data.id === ns && (Us.removeEventListener("message", cs), ws.data.success ? ss(ws.data) : us("Transcode is not supported on this device"))
            };
          Us.addEventListener("message", cs);
          const Es = new Uint8Array(Gs.byteLength);
          Es.set(new Uint8Array(Gs.buffer, Gs.byteOffset, Gs.byteLength)), Us.postMessage({
            action: "transcode",
            id: ns,
            imageData: Es,
            config: ws,
            ignoreSupportedFormats: false
          }, [Es.buffer])
        }), (ss => {
          us(ss)
        }))
      }))
    }, ks = (ss, ws) => {
      let Gs = ws._gl?.TEXTURE_2D;
      ss.isCube && (Gs = ws._gl?.TEXTURE_CUBE_MAP), ws._bindTextureDirectly(Gs, ss, !0)
    }, Qs = (ss, ws) => {
      const Gs = ss.NP();
      for (let ns = 0; ns < ws.fileInfo.images.length; ns++) {
        const bs = ws.fileInfo.images[ns].levels[0];
        if (ss._invertVScale = ss.invertY, -1 === ws.format || ws.format === us.cTFRGB565)
          if (ss.type = 10, ss.format = 4, !Gs._features.basisNeedsPOT || Math.log2(bs.width) % 1 === 0 && Math.log2(bs.height) % 1 === 0) ss._invertVScale = !ss.invertY, ss.width = bs.width + 3 & -4, ss.height = bs.height + 3 & -4, ss.samplingMode = 2, ks(ss, Gs), Gs._uploadDataToTextureDirectly(ss, new Uint16Array(bs.transcodedPixels.buffer), ns, 0, 4, !0);
          else {
            const ws = new Ks.d(Gs, 2);
            ss._invertVScale = ss.invertY, ws.type = 10, ws.format = 4, ws.width = bs.width + 3 & -4, ws.height = bs.height + 3 & -4, ks(ws, Gs), Gs._uploadDataToTextureDirectly(ws, new Uint16Array(bs.transcodedPixels.buffer), ns, 0, 4, !0), Gs._rescaleTexture(ws, ss, Gs.scenes[0], Gs._getInternalFormat(4), (() => {
              Gs._releaseTexture(ws), ks(ss, Gs)
            }))
          }
        else {
          ss.width = bs.width, ss.height = bs.height, ss.generateMipMaps = ws.fileInfo.images[ns].levels.length > 1;
          const us = Ms.GetInternalFormatFromBasisFormat(ws.format, Gs);
          ss.format = us, ks(ss, Gs);
          const Ks = ws.fileInfo.images[ns].levels;
          for (let ws = 0; ws < Ks.length; ws++) {
            const cs = Ks[ws];
            Gs._uploadCompressedDataToTextureDirectly(ss, us, cs.width, cs.height, cs.transcodedPixels, ns, ws)
          }!Gs._features.basisNeedsPOT || Math.log2(ss.width) % 1 === 0 && Math.log2(ss.height) % 1 === 0 || (cs.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ss._cachedWrapU = Es.d.CLAMP_ADDRESSMODE, ss._cachedWrapV = Es.d.CLAMP_ADDRESSMODE)
        }
      }
    }, Ms = {
      JSModuleURL: os.JSModuleURL,
      WasmModuleURL: os.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ss, ws) => {
        let Gs;
        switch (ss) {
          case us.cTFETC1:
            Gs = 36196;
            break;
          case us.cTFBC1:
            Gs = 33776;
            break;
          case us.cTFBC4:
            Gs = 33779;
            break;
          case us.cTFASTC_4x4:
            Gs = 37808;
            break;
          case us.cTFETC2:
            Gs = 37496;
            break;
          case us.cTFBC7:
            Gs = 36492
        }
        if (void 0 === Gs) throw "The chosen Basis transcoder format is not currently supported";
        return Gs
      },
      TranscodeAsync: qs,
      LoadTextureFromTranscodeResult: Qs
    };
    class ls {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ws, Gs, us, cs) {
        if (Array.isArray(ss)) return;
        const Es = ws.NP().getCaps(),
          Ks = {
            supportedCompressionFormats: {
              etc1: !!Es.etc1,
              s3tc: !!Es.s3tc,
              pvrtc: !!Es.pvrtc,
              etc2: !!Es.etc2,
              astc: !!Es.astc,
              bc7: !!Es.bptc
            }
          };
        qs(ss, Ks).then((ss => {
          const Gs = ss.fileInfo.images[0].levels.length > 1 && ws.generateMipMaps;
          Qs(ws, ss), ws.NP()._setCubeMapTextureParams(ws, Gs), ws.isReady = !0, ws.onLoadedObservable.notifyObservers(ws), ws.onLoadedObservable.clear(), us && us()
        })).catch((ss => {
          ns.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ws.isReady = !0, cs && cs(ss)
        }))
      }
      loadData(ss, ws, Gs) {
        const us = ws.NP().getCaps(),
          cs = {
            supportedCompressionFormats: {
              etc1: !!us.etc1,
              s3tc: !!us.s3tc,
              pvrtc: !!us.pvrtc,
              etc2: !!us.etc2,
              astc: !!us.astc,
              bc7: !!us.bptc
            }
          };
        qs(ss, cs).then((ss => {
          const us = ss.fileInfo.images[0].levels[0],
            ns = ss.fileInfo.images[0].levels.length > 1 && ws.generateMipMaps;
          Gs(us.width, us.height, ns, -1 !== ss.format, (() => {
            Qs(ws, ss)
          }))
        })).catch((ss => {
          ns.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ns.h.Warn(`Failed to transcode Basis file: ${ss}`), Gs(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);