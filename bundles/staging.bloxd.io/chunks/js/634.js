export const id = 634;
export const ids = [634];
export const modules = {
  55166: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _BasisTextureLoader: () => fx
    });
    var rx, Kx = Ox(42853),
      hx = Ox(41066),
      cx = Ox(43225),
      Jx = Ox(42540);

    function tx() {
      const xx = 0,
        Hx = 1,
        Ox = 2,
        rx = 3,
        Kx = 6,
        hx = 8,
        cx = 9,
        Jx = 10,
        tx = 14;
      let Sx = null;

      function Dx(xx, Hx, Ox, rx, Kx) {
        const hx = xx.getImageTranscodedSizeInBytes(Hx, Ox, rx);
        let cx = new Uint8Array(hx);
        if (!xx.transcodeImage(cx, Hx, Ox, rx, 1, 0)) return null;
        if (Kx) {
          cx = function(xx, Hx, Ox, rx) {
            const Kx = new Uint16Array(4),
              hx = new Uint16Array(Ox * rx),
              cx = Ox / 4,
              Jx = rx / 4;
            for (let tx = 0; tx < Jx; tx++)
              for (let rx = 0; rx < cx; rx++) {
                const Jx = Hx + 8 * (tx * cx + rx);
                Kx[0] = xx[Jx] | xx[Jx + 1] << 8, Kx[1] = xx[Jx + 2] | xx[Jx + 3] << 8, Kx[2] = (2 * (31 & Kx[0]) + 1 * (31 & Kx[1])) / 3 | (2 * (2016 & Kx[0]) + 1 * (2016 & Kx[1])) / 3 & 2016 | (2 * (63488 & Kx[0]) + 1 * (63488 & Kx[1])) / 3 & 63488, Kx[3] = (2 * (31 & Kx[1]) + 1 * (31 & Kx[0])) / 3 | (2 * (2016 & Kx[1]) + 1 * (2016 & Kx[0])) / 3 & 2016 | (2 * (63488 & Kx[1]) + 1 * (63488 & Kx[0])) / 3 & 63488;
                for (let Hx = 0; Hx < 4; Hx++) {
                  const cx = xx[Jx + 4 + Hx];
                  let Sx = (4 * tx + Hx) * Ox + 4 * rx;
                  hx[Sx++] = Kx[3 & cx], hx[Sx++] = Kx[cx >> 2 & 3], hx[Sx++] = Kx[cx >> 4 & 3], hx[Sx] = Kx[cx >> 6 & 3]
                }
              }
            return hx
          }(cx, 0, xx.getImageWidth(Hx, Ox) + 3 & -4, xx.getImageHeight(Hx, Ox) + 3 & -4)
        }
        return cx
      }
      onmessage = ox => {
        if ("init" === ox.data.action) {
          if (ox.data.url) try {
            importScripts(ox.data.url)
          } catch (ix) {
            postMessage({
              action: "error",
              error: ix
            })
          }
          Sx || (Sx = BASIS({
            wasmBinary: ox.data.wasmBinary
          })), null !== Sx && Sx.then((xx => {
            BASIS = xx, xx.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === ox.data.action) {
          const Sx = ox.data.config,
            ix = ox.data.imageData,
            Xx = new BASIS.BasisFile(ix),
            Ix = function(xx) {
              const Hx = xx.getHasAlpha(),
                Ox = xx.getNumImages(),
                rx = [];
              for (let Kx = 0; Kx < Ox; Kx++) {
                const Hx = {
                    levels: []
                  },
                  Ox = xx.getNumLevels(Kx);
                for (let rx = 0; rx < Ox; rx++) {
                  const Ox = {
                    width: xx.getImageWidth(Kx, rx),
                    height: xx.getImageHeight(Kx, rx)
                  };
                  Hx.levels.push(Ox)
                }
                rx.push(Hx)
              }
              return {
                hasAlpha: Hx,
                images: rx
              }
            }(Xx);
          let jx = ox.data.ignoreSupportedFormats ? null : function(Sx, Dx) {
              let ox = null;
              Sx.supportedCompressionFormats && (ox = Sx.supportedCompressionFormats.astc ? Jx : Sx.supportedCompressionFormats.bc7 ? Kx : Sx.supportedCompressionFormats.s3tc ? Dx.hasAlpha ? rx : Ox : Sx.supportedCompressionFormats.pvrtc ? Dx.hasAlpha ? cx : hx : Sx.supportedCompressionFormats.etc2 ? Hx : Sx.supportedCompressionFormats.etc1 ? xx : tx);
              return ox
            }(ox.data.config, Ix),
            Nx = !1;
          null === jx && (Nx = !0, jx = Ix.hasAlpha ? rx : Ox);
          let Ax = !0;
          Xx.startTranscoding() || (Ax = !1);
          const fx = [];
          for (let xx = 0; xx < Ix.images.length && Ax; xx++) {
            const Hx = Ix.images[xx];
            if (void 0 === Sx.loadSingleImage || Sx.loadSingleImage === xx) {
              let Ox = Hx.levels.length;
              !1 === Sx.loadMipmapLevels && (Ox = 1);
              for (let rx = 0; rx < Ox; rx++) {
                const Ox = Hx.levels[rx],
                  Kx = Dx(Xx, xx, rx, jx, Nx);
                if (!Kx) {
                  Ax = !1;
                  break
                }
                Ox.transcodedPixels = Kx, fx.push(Ox.transcodedPixels.buffer)
              }
            }
          }
          Xx.close(), Xx.delete(), Nx && (jx = -1), Ax ? postMessage({
            action: "transcode",
            success: Ax,
            id: ox.data.id,
            fileInfo: Ix,
            format: jx
          }, fx) : postMessage({
            action: "transcode",
            success: Ax,
            id: ox.data.id
          })
        }
      }
    }! function(xx) {
      xx[xx.cTFETC1 = 0] = "cTFETC1", xx[xx.cTFETC2 = 1] = "cTFETC2", xx[xx.cTFBC1 = 2] = "cTFBC1", xx[xx.cTFBC3 = 3] = "cTFBC3", xx[xx.cTFBC4 = 4] = "cTFBC4", xx[xx.cTFBC5 = 5] = "cTFBC5", xx[xx.cTFBC7 = 6] = "cTFBC7", xx[xx.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", xx[xx.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", xx[xx.cTFASTC_4x4 = 10] = "cTFASTC_4x4", xx[xx.cTFATC_RGB = 11] = "cTFATC_RGB", xx[xx.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", xx[xx.cTFRGBA32 = 13] = "cTFRGBA32", xx[xx.cTFRGB565 = 14] = "cTFRGB565", xx[xx.cTFBGR565 = 15] = "cTFBGR565", xx[xx.cTFRGBA4444 = 16] = "cTFRGBA4444", xx[xx.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", xx[xx.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", xx[xx.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", xx[xx.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", xx[xx.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(rx || (rx = {}));
    const Sx = {
      JSModuleURL: `${Kx.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Kx.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Dx = null,
      ox = null,
      ix = 0;
    const Xx = async () => (Dx || (Dx = new Promise(((xx, Hx) => {
      ox ? xx(ox) : Kx.h.LoadFileAsync(Kx.h.GetBabylonScriptURL(Sx.WasmModuleURL)).then((Ox => {
        if ("function" !== typeof URL) return Hx("Basis transcoder requires an environment with a URL constructor");
        const rx = URL.createObjectURL(new Blob([`(${tx})()`], {
          type: "application/javascript"
        }));
        ox = new Worker(rx), async function(xx, Hx, Ox) {
          return await new Promise(((rx, hx) => {
            const cx = Hx => {
              "init" === Hx.data.action ? (xx.removeEventListener("message", cx), rx(xx)) : "error" === Hx.data.action && hx(Hx.data.error || "error initializing worker")
            };
            xx.addEventListener("message", cx), xx.postMessage({
              action: "init",
              url: Ox ? Kx.h.GetBabylonScriptURL(Ox) : void 0,
              wasmBinary: Hx
            }, [Hx])
          }))
        }(ox, Ox, Sx.JSModuleURL).then(xx, Hx)
      })).catch(Hx)
    }))), await Dx), Ix = async (xx, Hx) => {
      const Ox = xx instanceof ArrayBuffer ? new Uint8Array(xx) : xx;
      return await new Promise(((xx, rx) => {
        Xx().then((() => {
          const Kx = ix++,
            hx = Hx => {
              "transcode" === Hx.data.action && Hx.data.id === Kx && (ox.removeEventListener("message", hx), Hx.data.success ? xx(Hx.data) : rx("Transcode is not supported on this device"))
            };
          ox.addEventListener("message", hx);
          const cx = new Uint8Array(Ox.byteLength);
          cx.set(new Uint8Array(Ox.buffer, Ox.byteOffset, Ox.byteLength)), ox.postMessage({
            action: "transcode",
            id: Kx,
            imageData: cx,
            config: Hx,
            ignoreSupportedFormats: false
          }, [cx.buffer])
        }), (xx => {
          rx(xx)
        }))
      }))
    }, jx = (xx, Hx) => {
      let Ox = Hx._gl?.TEXTURE_2D;
      xx.isCube && (Ox = Hx._gl?.TEXTURE_CUBE_MAP), Hx._bindTextureDirectly(Ox, xx, !0)
    }, Nx = (xx, Hx) => {
      const Ox = xx.rj();
      for (let Kx = 0; Kx < Hx.fileInfo.images.length; Kx++) {
        const tx = Hx.fileInfo.images[Kx].levels[0];
        if (xx._invertVScale = xx.invertY, -1 === Hx.format || Hx.format === rx.cTFRGB565)
          if (xx.type = 10, xx.format = 4, !Ox._features.basisNeedsPOT || Math.log2(tx.width) % 1 === 0 && Math.log2(tx.height) % 1 === 0) xx._invertVScale = !xx.invertY, xx.width = tx.width + 3 & -4, xx.height = tx.height + 3 & -4, xx.samplingMode = 2, jx(xx, Ox), Ox._uploadDataToTextureDirectly(xx, new Uint16Array(tx.transcodedPixels.buffer), Kx, 0, 4, !0);
          else {
            const Hx = new Jx.c(Ox, 2);
            xx._invertVScale = xx.invertY, Hx.type = 10, Hx.format = 4, Hx.width = tx.width + 3 & -4, Hx.height = tx.height + 3 & -4, jx(Hx, Ox), Ox._uploadDataToTextureDirectly(Hx, new Uint16Array(tx.transcodedPixels.buffer), Kx, 0, 4, !0), Ox._rescaleTexture(Hx, xx, Ox.scenes[0], Ox._getInternalFormat(4), (() => {
              Ox._releaseTexture(Hx), jx(xx, Ox)
            }))
          }
        else {
          xx.width = tx.width, xx.height = tx.height, xx.generateMipMaps = Hx.fileInfo.images[Kx].levels.length > 1;
          const rx = Ax.GetInternalFormatFromBasisFormat(Hx.format, Ox);
          xx.format = rx, jx(xx, Ox);
          const Jx = Hx.fileInfo.images[Kx].levels;
          for (let Hx = 0; Hx < Jx.length; Hx++) {
            const hx = Jx[Hx];
            Ox._uploadCompressedDataToTextureDirectly(xx, rx, hx.width, hx.height, hx.transcodedPixels, Kx, Hx)
          }!Ox._features.basisNeedsPOT || Math.log2(xx.width) % 1 === 0 && Math.log2(xx.height) % 1 === 0 || (hx.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), xx._cachedWrapU = cx.c.CLAMP_ADDRESSMODE, xx._cachedWrapV = cx.c.CLAMP_ADDRESSMODE)
        }
      }
    }, Ax = {
      JSModuleURL: Sx.JSModuleURL,
      WasmModuleURL: Sx.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (xx, Hx) => {
        let Ox;
        switch (xx) {
          case rx.cTFETC1:
            Ox = 36196;
            break;
          case rx.cTFBC1:
            Ox = 33776;
            break;
          case rx.cTFBC4:
            Ox = 33779;
            break;
          case rx.cTFASTC_4x4:
            Ox = 37808;
            break;
          case rx.cTFETC2:
            Ox = 37496;
            break;
          case rx.cTFBC7:
            Ox = 36492
        }
        if (void 0 === Ox) throw "The chosen Basis transcoder format is not currently supported";
        return Ox
      },
      TranscodeAsync: Ix,
      LoadTextureFromTranscodeResult: Nx
    };
    class fx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Hx, Ox, rx, hx) {
        if (Array.isArray(xx)) return;
        const cx = Hx.rj().getCaps(),
          Jx = {
            supportedCompressionFormats: {
              etc1: !!cx.etc1,
              s3tc: !!cx.s3tc,
              pvrtc: !!cx.pvrtc,
              etc2: !!cx.etc2,
              astc: !!cx.astc,
              bc7: !!cx.bptc
            }
          };
        Ix(xx, Jx).then((xx => {
          const Ox = xx.fileInfo.images[0].levels.length > 1 && Hx.generateMipMaps;
          Nx(Hx, xx), Hx.rj()._setCubeMapTextureParams(Hx, Ox), Hx.isReady = !0, Hx.onLoadedObservable.notifyObservers(Hx), Hx.onLoadedObservable.clear(), rx && rx()
        })).catch((xx => {
          Kx.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Hx.isReady = !0, hx && hx(xx)
        }))
      }
      loadData(xx, Hx, Ox) {
        const rx = Hx.rj().getCaps(),
          hx = {
            supportedCompressionFormats: {
              etc1: !!rx.etc1,
              s3tc: !!rx.s3tc,
              pvrtc: !!rx.pvrtc,
              etc2: !!rx.etc2,
              astc: !!rx.astc,
              bc7: !!rx.bptc
            }
          };
        Ix(xx, hx).then((xx => {
          const rx = xx.fileInfo.images[0].levels[0],
            Kx = xx.fileInfo.images[0].levels.length > 1 && Hx.generateMipMaps;
          Ox(rx.width, rx.height, Kx, -1 !== xx.format, (() => {
            Nx(Hx, xx)
          }))
        })).catch((xx => {
          Kx.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Kx.h.Warn(`Failed to transcode Basis file: ${xx}`), Ox(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);