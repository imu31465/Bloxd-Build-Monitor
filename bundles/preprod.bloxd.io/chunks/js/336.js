export const id = 336;
export const ids = [336];
export const modules = {
  53807: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _BasisTextureLoader: () => Dr
    });
    var mr, xr = or(41513),
      Vr = or(41230),
      Zr = or(43383),
      dr = or(41200);

    function Rr() {
      const rr = 0,
        Wr = 1,
        or = 2,
        mr = 3,
        xr = 6,
        Vr = 8,
        Zr = 9,
        dr = 10,
        Rr = 14;
      let gr = null;

      function Xr(rr, Wr, or, mr, xr) {
        const Vr = rr.getImageTranscodedSizeInBytes(Wr, or, mr);
        let Zr = new Uint8Array(Vr);
        if (!rr.transcodeImage(Zr, Wr, or, mr, 1, 0)) return null;
        if (xr) {
          Zr = function(rr, Wr, or, mr) {
            const xr = new Uint16Array(4),
              Vr = new Uint16Array(or * mr),
              Zr = or / 4,
              dr = mr / 4;
            for (let Rr = 0; Rr < dr; Rr++)
              for (let mr = 0; mr < Zr; mr++) {
                const dr = Wr + 8 * (Rr * Zr + mr);
                xr[0] = rr[dr] | rr[dr + 1] << 8, xr[1] = rr[dr + 2] | rr[dr + 3] << 8, xr[2] = (2 * (31 & xr[0]) + 1 * (31 & xr[1])) / 3 | (2 * (2016 & xr[0]) + 1 * (2016 & xr[1])) / 3 & 2016 | (2 * (63488 & xr[0]) + 1 * (63488 & xr[1])) / 3 & 63488, xr[3] = (2 * (31 & xr[1]) + 1 * (31 & xr[0])) / 3 | (2 * (2016 & xr[1]) + 1 * (2016 & xr[0])) / 3 & 2016 | (2 * (63488 & xr[1]) + 1 * (63488 & xr[0])) / 3 & 63488;
                for (let Wr = 0; Wr < 4; Wr++) {
                  const Zr = rr[dr + 4 + Wr];
                  let gr = (4 * Rr + Wr) * or + 4 * mr;
                  Vr[gr++] = xr[3 & Zr], Vr[gr++] = xr[Zr >> 2 & 3], Vr[gr++] = xr[Zr >> 4 & 3], Vr[gr] = xr[Zr >> 6 & 3]
                }
              }
            return Vr
          }(Zr, 0, rr.getImageWidth(Wr, or) + 3 & -4, rr.getImageHeight(Wr, or) + 3 & -4)
        }
        return Zr
      }
      onmessage = nr => {
        if ("init" === nr.data.action) {
          if (nr.data.url) try {
            importScripts(nr.data.url)
          } catch (Sr) {
            postMessage({
              action: "error",
              error: Sr
            })
          }
          gr || (gr = BASIS({
            wasmBinary: nr.data.wasmBinary
          })), null !== gr && gr.then((rr => {
            BASIS = rr, rr.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === nr.data.action) {
          const gr = nr.data.config,
            Sr = nr.data.imageData,
            Er = new BASIS.BasisFile(Sr),
            Br = function(rr) {
              const Wr = rr.getHasAlpha(),
                or = rr.getNumImages(),
                mr = [];
              for (let xr = 0; xr < or; xr++) {
                const Wr = {
                    levels: []
                  },
                  or = rr.getNumLevels(xr);
                for (let mr = 0; mr < or; mr++) {
                  const or = {
                    width: rr.getImageWidth(xr, mr),
                    height: rr.getImageHeight(xr, mr)
                  };
                  Wr.levels.push(or)
                }
                mr.push(Wr)
              }
              return {
                hasAlpha: Wr,
                images: mr
              }
            }(Er);
          let Nr = nr.data.ignoreSupportedFormats ? null : function(gr, Xr) {
              let nr = null;
              gr.supportedCompressionFormats && (nr = gr.supportedCompressionFormats.astc ? dr : gr.supportedCompressionFormats.bc7 ? xr : gr.supportedCompressionFormats.s3tc ? Xr.hasAlpha ? mr : or : gr.supportedCompressionFormats.pvrtc ? Xr.hasAlpha ? Zr : Vr : gr.supportedCompressionFormats.etc2 ? Wr : gr.supportedCompressionFormats.etc1 ? rr : Rr);
              return nr
            }(nr.data.config, Br),
            Ur = !1;
          null === Nr && (Ur = !0, Nr = Br.hasAlpha ? mr : or);
          let zr = !0;
          Er.startTranscoding() || (zr = !1);
          const Dr = [];
          for (let rr = 0; rr < Br.images.length && zr; rr++) {
            const Wr = Br.images[rr];
            if (void 0 === gr.loadSingleImage || gr.loadSingleImage === rr) {
              let or = Wr.levels.length;
              !1 === gr.loadMipmapLevels && (or = 1);
              for (let mr = 0; mr < or; mr++) {
                const or = Wr.levels[mr],
                  xr = Xr(Er, rr, mr, Nr, Ur);
                if (!xr) {
                  zr = !1;
                  break
                }
                or.transcodedPixels = xr, Dr.push(or.transcodedPixels.buffer)
              }
            }
          }
          Er.close(), Er.delete(), Ur && (Nr = -1), zr ? postMessage({
            action: "transcode",
            success: zr,
            id: nr.data.id,
            fileInfo: Br,
            format: Nr
          }, Dr) : postMessage({
            action: "transcode",
            success: zr,
            id: nr.data.id
          })
        }
      }
    }! function(rr) {
      rr[rr.cTFETC1 = 0] = "cTFETC1", rr[rr.cTFETC2 = 1] = "cTFETC2", rr[rr.cTFBC1 = 2] = "cTFBC1", rr[rr.cTFBC3 = 3] = "cTFBC3", rr[rr.cTFBC4 = 4] = "cTFBC4", rr[rr.cTFBC5 = 5] = "cTFBC5", rr[rr.cTFBC7 = 6] = "cTFBC7", rr[rr.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", rr[rr.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", rr[rr.cTFASTC_4x4 = 10] = "cTFASTC_4x4", rr[rr.cTFATC_RGB = 11] = "cTFATC_RGB", rr[rr.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", rr[rr.cTFRGBA32 = 13] = "cTFRGBA32", rr[rr.cTFRGB565 = 14] = "cTFRGB565", rr[rr.cTFBGR565 = 15] = "cTFBGR565", rr[rr.cTFRGBA4444 = 16] = "cTFRGBA4444", rr[rr.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", rr[rr.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", rr[rr.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", rr[rr.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", rr[rr.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(mr || (mr = {}));
    const gr = {
      JSModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Xr = null,
      nr = null,
      Sr = 0;
    const Er = async () => (Xr || (Xr = new Promise(((rr, Wr) => {
      nr ? rr(nr) : xr.g.LoadFileAsync(xr.g.GetBabylonScriptURL(gr.WasmModuleURL)).then((or => {
        if ("function" !== typeof URL) return Wr("Basis transcoder requires an environment with a URL constructor");
        const mr = URL.createObjectURL(new Blob([`(${Rr})()`], {
          type: "application/javascript"
        }));
        nr = new Worker(mr), async function(rr, Wr, or) {
          return await new Promise(((mr, Vr) => {
            const Zr = Wr => {
              "init" === Wr.data.action ? (rr.removeEventListener("message", Zr), mr(rr)) : "error" === Wr.data.action && Vr(Wr.data.error || "error initializing worker")
            };
            rr.addEventListener("message", Zr), rr.postMessage({
              action: "init",
              url: or ? xr.g.GetBabylonScriptURL(or) : void 0,
              wasmBinary: Wr
            }, [Wr])
          }))
        }(nr, or, gr.JSModuleURL).then(rr, Wr)
      })).catch(Wr)
    }))), await Xr), Br = async (rr, Wr) => {
      const or = rr instanceof ArrayBuffer ? new Uint8Array(rr) : rr;
      return await new Promise(((rr, mr) => {
        Er().then((() => {
          const xr = Sr++,
            Vr = Wr => {
              "transcode" === Wr.data.action && Wr.data.id === xr && (nr.removeEventListener("message", Vr), Wr.data.success ? rr(Wr.data) : mr("Transcode is not supported on this device"))
            };
          nr.addEventListener("message", Vr);
          const Zr = new Uint8Array(or.byteLength);
          Zr.set(new Uint8Array(or.buffer, or.byteOffset, or.byteLength)), nr.postMessage({
            action: "transcode",
            id: xr,
            imageData: Zr,
            config: Wr,
            ignoreSupportedFormats: false
          }, [Zr.buffer])
        }), (rr => {
          mr(rr)
        }))
      }))
    }, Nr = (rr, Wr) => {
      let or = Wr._gl?.TEXTURE_2D;
      rr.isCube && (or = Wr._gl?.TEXTURE_CUBE_MAP), Wr._bindTextureDirectly(or, rr, !0)
    }, Ur = (rr, Wr) => {
      const or = rr.pD();
      for (let xr = 0; xr < Wr.fileInfo.images.length; xr++) {
        const Rr = Wr.fileInfo.images[xr].levels[0];
        if (rr._invertVScale = rr.invertY, -1 === Wr.format || Wr.format === mr.cTFRGB565)
          if (rr.type = 10, rr.format = 4, !or._features.basisNeedsPOT || Math.log2(Rr.width) % 1 === 0 && Math.log2(Rr.height) % 1 === 0) rr._invertVScale = !rr.invertY, rr.width = Rr.width + 3 & -4, rr.height = Rr.height + 3 & -4, rr.samplingMode = 2, Nr(rr, or), or._uploadDataToTextureDirectly(rr, new Uint16Array(Rr.transcodedPixels.buffer), xr, 0, 4, !0);
          else {
            const Wr = new dr.e(or, 2);
            rr._invertVScale = rr.invertY, Wr.type = 10, Wr.format = 4, Wr.width = Rr.width + 3 & -4, Wr.height = Rr.height + 3 & -4, Nr(Wr, or), or._uploadDataToTextureDirectly(Wr, new Uint16Array(Rr.transcodedPixels.buffer), xr, 0, 4, !0), or._rescaleTexture(Wr, rr, or.scenes[0], or._getInternalFormat(4), (() => {
              or._releaseTexture(Wr), Nr(rr, or)
            }))
          }
        else {
          rr.width = Rr.width, rr.height = Rr.height, rr.generateMipMaps = Wr.fileInfo.images[xr].levels.length > 1;
          const mr = zr.GetInternalFormatFromBasisFormat(Wr.format, or);
          rr.format = mr, Nr(rr, or);
          const dr = Wr.fileInfo.images[xr].levels;
          for (let Wr = 0; Wr < dr.length; Wr++) {
            const Vr = dr[Wr];
            or._uploadCompressedDataToTextureDirectly(rr, mr, Vr.width, Vr.height, Vr.transcodedPixels, xr, Wr)
          }!or._features.basisNeedsPOT || Math.log2(rr.width) % 1 === 0 && Math.log2(rr.height) % 1 === 0 || (Vr.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), rr._cachedWrapU = Zr.h.CLAMP_ADDRESSMODE, rr._cachedWrapV = Zr.h.CLAMP_ADDRESSMODE)
        }
      }
    }, zr = {
      JSModuleURL: gr.JSModuleURL,
      WasmModuleURL: gr.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (rr, Wr) => {
        let or;
        switch (rr) {
          case mr.cTFETC1:
            or = 36196;
            break;
          case mr.cTFBC1:
            or = 33776;
            break;
          case mr.cTFBC4:
            or = 33779;
            break;
          case mr.cTFASTC_4x4:
            or = 37808;
            break;
          case mr.cTFETC2:
            or = 37496;
            break;
          case mr.cTFBC7:
            or = 36492
        }
        if (void 0 === or) throw "The chosen Basis transcoder format is not currently supported";
        return or
      },
      TranscodeAsync: Br,
      LoadTextureFromTranscodeResult: Ur
    };
    class Dr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Wr, or, mr, Vr) {
        if (Array.isArray(rr)) return;
        const Zr = Wr.pD().getCaps(),
          dr = {
            supportedCompressionFormats: {
              etc1: !!Zr.etc1,
              s3tc: !!Zr.s3tc,
              pvrtc: !!Zr.pvrtc,
              etc2: !!Zr.etc2,
              astc: !!Zr.astc,
              bc7: !!Zr.bptc
            }
          };
        Br(rr, dr).then((rr => {
          const or = rr.fileInfo.images[0].levels.length > 1 && Wr.generateMipMaps;
          Ur(Wr, rr), Wr.pD()._setCubeMapTextureParams(Wr, or), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
        })).catch((rr => {
          xr.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Wr.isReady = !0, Vr && Vr(rr)
        }))
      }
      loadData(rr, Wr, or) {
        const mr = Wr.pD().getCaps(),
          Vr = {
            supportedCompressionFormats: {
              etc1: !!mr.etc1,
              s3tc: !!mr.s3tc,
              pvrtc: !!mr.pvrtc,
              etc2: !!mr.etc2,
              astc: !!mr.astc,
              bc7: !!mr.bptc
            }
          };
        Br(rr, Vr).then((rr => {
          const mr = rr.fileInfo.images[0].levels[0],
            xr = rr.fileInfo.images[0].levels.length > 1 && Wr.generateMipMaps;
          or(mr.width, mr.height, xr, -1 !== rr.format, (() => {
            Ur(Wr, rr)
          }))
        })).catch((rr => {
          xr.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), xr.g.Warn(`Failed to transcode Basis file: ${rr}`), or(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);