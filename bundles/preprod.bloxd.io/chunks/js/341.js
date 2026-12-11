export const id = 341;
export const ids = [341];
export const modules = {
  53979: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _BasisTextureLoader: () => dx
    });
    var Kx, rx = Hx(41636),
      vx = Hx(41392),
      Bx = Hx(43572),
      ox = Hx(41354);

    function fx() {
      const xx = 0,
        Ex = 1,
        Hx = 2,
        Kx = 3,
        rx = 6,
        vx = 8,
        Bx = 9,
        ox = 10,
        fx = 14;
      let cx = null;

      function Tx(xx, Ex, Hx, Kx, rx) {
        const vx = xx.getImageTranscodedSizeInBytes(Ex, Hx, Kx);
        let Bx = new Uint8Array(vx);
        if (!xx.transcodeImage(Bx, Ex, Hx, Kx, 1, 0)) return null;
        if (rx) {
          Bx = function(xx, Ex, Hx, Kx) {
            const rx = new Uint16Array(4),
              vx = new Uint16Array(Hx * Kx),
              Bx = Hx / 4,
              ox = Kx / 4;
            for (let fx = 0; fx < ox; fx++)
              for (let Kx = 0; Kx < Bx; Kx++) {
                const ox = Ex + 8 * (fx * Bx + Kx);
                rx[0] = xx[ox] | xx[ox + 1] << 8, rx[1] = xx[ox + 2] | xx[ox + 3] << 8, rx[2] = (2 * (31 & rx[0]) + 1 * (31 & rx[1])) / 3 | (2 * (2016 & rx[0]) + 1 * (2016 & rx[1])) / 3 & 2016 | (2 * (63488 & rx[0]) + 1 * (63488 & rx[1])) / 3 & 63488, rx[3] = (2 * (31 & rx[1]) + 1 * (31 & rx[0])) / 3 | (2 * (2016 & rx[1]) + 1 * (2016 & rx[0])) / 3 & 2016 | (2 * (63488 & rx[1]) + 1 * (63488 & rx[0])) / 3 & 63488;
                for (let Ex = 0; Ex < 4; Ex++) {
                  const Bx = xx[ox + 4 + Ex];
                  let cx = (4 * fx + Ex) * Hx + 4 * Kx;
                  vx[cx++] = rx[3 & Bx], vx[cx++] = rx[Bx >> 2 & 3], vx[cx++] = rx[Bx >> 4 & 3], vx[cx] = rx[Bx >> 6 & 3]
                }
              }
            return vx
          }(Bx, 0, xx.getImageWidth(Ex, Hx) + 3 & -4, xx.getImageHeight(Ex, Hx) + 3 & -4)
        }
        return Bx
      }
      onmessage = px => {
        if ("init" === px.data.action) {
          if (px.data.url) try {
            importScripts(px.data.url)
          } catch (hx) {
            postMessage({
              action: "error",
              error: hx
            })
          }
          cx || (cx = BASIS({
            wasmBinary: px.data.wasmBinary
          })), null !== cx && cx.then((xx => {
            BASIS = xx, xx.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === px.data.action) {
          const cx = px.data.config,
            hx = px.data.imageData,
            Px = new BASIS.BasisFile(hx),
            Zx = function(xx) {
              const Ex = xx.getHasAlpha(),
                Hx = xx.getNumImages(),
                Kx = [];
              for (let rx = 0; rx < Hx; rx++) {
                const Ex = {
                    levels: []
                  },
                  Hx = xx.getNumLevels(rx);
                for (let Kx = 0; Kx < Hx; Kx++) {
                  const Hx = {
                    width: xx.getImageWidth(rx, Kx),
                    height: xx.getImageHeight(rx, Kx)
                  };
                  Ex.levels.push(Hx)
                }
                Kx.push(Ex)
              }
              return {
                hasAlpha: Ex,
                images: Kx
              }
            }(Px);
          let jx = px.data.ignoreSupportedFormats ? null : function(cx, Tx) {
              let px = null;
              cx.supportedCompressionFormats && (px = cx.supportedCompressionFormats.astc ? ox : cx.supportedCompressionFormats.bc7 ? rx : cx.supportedCompressionFormats.s3tc ? Tx.hasAlpha ? Kx : Hx : cx.supportedCompressionFormats.pvrtc ? Tx.hasAlpha ? Bx : vx : cx.supportedCompressionFormats.etc2 ? Ex : cx.supportedCompressionFormats.etc1 ? xx : fx);
              return px
            }(px.data.config, Zx),
            Yx = !1;
          null === jx && (Yx = !0, jx = Zx.hasAlpha ? Kx : Hx);
          let Sx = !0;
          Px.startTranscoding() || (Sx = !1);
          const dx = [];
          for (let xx = 0; xx < Zx.images.length && Sx; xx++) {
            const Ex = Zx.images[xx];
            if (void 0 === cx.loadSingleImage || cx.loadSingleImage === xx) {
              let Hx = Ex.levels.length;
              !1 === cx.loadMipmapLevels && (Hx = 1);
              for (let Kx = 0; Kx < Hx; Kx++) {
                const Hx = Ex.levels[Kx],
                  rx = Tx(Px, xx, Kx, jx, Yx);
                if (!rx) {
                  Sx = !1;
                  break
                }
                Hx.transcodedPixels = rx, dx.push(Hx.transcodedPixels.buffer)
              }
            }
          }
          Px.close(), Px.delete(), Yx && (jx = -1), Sx ? postMessage({
            action: "transcode",
            success: Sx,
            id: px.data.id,
            fileInfo: Zx,
            format: jx
          }, dx) : postMessage({
            action: "transcode",
            success: Sx,
            id: px.data.id
          })
        }
      }
    }! function(xx) {
      xx[xx.cTFETC1 = 0] = "cTFETC1", xx[xx.cTFETC2 = 1] = "cTFETC2", xx[xx.cTFBC1 = 2] = "cTFBC1", xx[xx.cTFBC3 = 3] = "cTFBC3", xx[xx.cTFBC4 = 4] = "cTFBC4", xx[xx.cTFBC5 = 5] = "cTFBC5", xx[xx.cTFBC7 = 6] = "cTFBC7", xx[xx.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", xx[xx.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", xx[xx.cTFASTC_4x4 = 10] = "cTFASTC_4x4", xx[xx.cTFATC_RGB = 11] = "cTFATC_RGB", xx[xx.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", xx[xx.cTFRGBA32 = 13] = "cTFRGBA32", xx[xx.cTFRGB565 = 14] = "cTFRGB565", xx[xx.cTFBGR565 = 15] = "cTFBGR565", xx[xx.cTFRGBA4444 = 16] = "cTFRGBA4444", xx[xx.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", xx[xx.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", xx[xx.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", xx[xx.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", xx[xx.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Kx || (Kx = {}));
    const cx = {
      JSModuleURL: `${rx.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${rx.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Tx = null,
      px = null,
      hx = 0;
    const Px = async () => (Tx || (Tx = new Promise(((xx, Ex) => {
      px ? xx(px) : rx.e.LoadFileAsync(rx.e.GetBabylonScriptURL(cx.WasmModuleURL)).then((Hx => {
        if ("function" !== typeof URL) return Ex("Basis transcoder requires an environment with a URL constructor");
        const Kx = URL.createObjectURL(new Blob([`(${fx})()`], {
          type: "application/javascript"
        }));
        px = new Worker(Kx), async function(xx, Ex, Hx) {
          return await new Promise(((Kx, vx) => {
            const Bx = Ex => {
              "init" === Ex.data.action ? (xx.removeEventListener("message", Bx), Kx(xx)) : "error" === Ex.data.action && vx(Ex.data.error || "error initializing worker")
            };
            xx.addEventListener("message", Bx), xx.postMessage({
              action: "init",
              url: Hx ? rx.e.GetBabylonScriptURL(Hx) : void 0,
              wasmBinary: Ex
            }, [Ex])
          }))
        }(px, Hx, cx.JSModuleURL).then(xx, Ex)
      })).catch(Ex)
    }))), await Tx), Zx = async (xx, Ex) => {
      const Hx = xx instanceof ArrayBuffer ? new Uint8Array(xx) : xx;
      return await new Promise(((xx, Kx) => {
        Px().then((() => {
          const rx = hx++,
            vx = Ex => {
              "transcode" === Ex.data.action && Ex.data.id === rx && (px.removeEventListener("message", vx), Ex.data.success ? xx(Ex.data) : Kx("Transcode is not supported on this device"))
            };
          px.addEventListener("message", vx);
          const Bx = new Uint8Array(Hx.byteLength);
          Bx.set(new Uint8Array(Hx.buffer, Hx.byteOffset, Hx.byteLength)), px.postMessage({
            action: "transcode",
            id: rx,
            imageData: Bx,
            config: Ex,
            ignoreSupportedFormats: false
          }, [Bx.buffer])
        }), (xx => {
          Kx(xx)
        }))
      }))
    }, jx = (xx, Ex) => {
      let Hx = Ex._gl?.TEXTURE_2D;
      xx.isCube && (Hx = Ex._gl?.TEXTURE_CUBE_MAP), Ex._bindTextureDirectly(Hx, xx, !0)
    }, Yx = (xx, Ex) => {
      const Hx = xx.bS();
      for (let rx = 0; rx < Ex.fileInfo.images.length; rx++) {
        const fx = Ex.fileInfo.images[rx].levels[0];
        if (xx._invertVScale = xx.invertY, -1 === Ex.format || Ex.format === Kx.cTFRGB565)
          if (xx.type = 10, xx.format = 4, !Hx._features.basisNeedsPOT || Math.log2(fx.width) % 1 === 0 && Math.log2(fx.height) % 1 === 0) xx._invertVScale = !xx.invertY, xx.width = fx.width + 3 & -4, xx.height = fx.height + 3 & -4, xx.samplingMode = 2, jx(xx, Hx), Hx._uploadDataToTextureDirectly(xx, new Uint16Array(fx.transcodedPixels.buffer), rx, 0, 4, !0);
          else {
            const Ex = new ox.e(Hx, 2);
            xx._invertVScale = xx.invertY, Ex.type = 10, Ex.format = 4, Ex.width = fx.width + 3 & -4, Ex.height = fx.height + 3 & -4, jx(Ex, Hx), Hx._uploadDataToTextureDirectly(Ex, new Uint16Array(fx.transcodedPixels.buffer), rx, 0, 4, !0), Hx._rescaleTexture(Ex, xx, Hx.scenes[0], Hx._getInternalFormat(4), (() => {
              Hx._releaseTexture(Ex), jx(xx, Hx)
            }))
          }
        else {
          xx.width = fx.width, xx.height = fx.height, xx.generateMipMaps = Ex.fileInfo.images[rx].levels.length > 1;
          const Kx = Sx.GetInternalFormatFromBasisFormat(Ex.format, Hx);
          xx.format = Kx, jx(xx, Hx);
          const ox = Ex.fileInfo.images[rx].levels;
          for (let Ex = 0; Ex < ox.length; Ex++) {
            const vx = ox[Ex];
            Hx._uploadCompressedDataToTextureDirectly(xx, Kx, vx.width, vx.height, vx.transcodedPixels, rx, Ex)
          }!Hx._features.basisNeedsPOT || Math.log2(xx.width) % 1 === 0 && Math.log2(xx.height) % 1 === 0 || (vx.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), xx._cachedWrapU = Bx.f.CLAMP_ADDRESSMODE, xx._cachedWrapV = Bx.f.CLAMP_ADDRESSMODE)
        }
      }
    }, Sx = {
      JSModuleURL: cx.JSModuleURL,
      WasmModuleURL: cx.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (xx, Ex) => {
        let Hx;
        switch (xx) {
          case Kx.cTFETC1:
            Hx = 36196;
            break;
          case Kx.cTFBC1:
            Hx = 33776;
            break;
          case Kx.cTFBC4:
            Hx = 33779;
            break;
          case Kx.cTFASTC_4x4:
            Hx = 37808;
            break;
          case Kx.cTFETC2:
            Hx = 37496;
            break;
          case Kx.cTFBC7:
            Hx = 36492
        }
        if (void 0 === Hx) throw "The chosen Basis transcoder format is not currently supported";
        return Hx
      },
      TranscodeAsync: Zx,
      LoadTextureFromTranscodeResult: Yx
    };
    class dx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Ex, Hx, Kx, vx) {
        if (Array.isArray(xx)) return;
        const Bx = Ex.bS().getCaps(),
          ox = {
            supportedCompressionFormats: {
              etc1: !!Bx.etc1,
              s3tc: !!Bx.s3tc,
              pvrtc: !!Bx.pvrtc,
              etc2: !!Bx.etc2,
              astc: !!Bx.astc,
              bc7: !!Bx.bptc
            }
          };
        Zx(xx, ox).then((xx => {
          const Hx = xx.fileInfo.images[0].levels.length > 1 && Ex.generateMipMaps;
          Yx(Ex, xx), Ex.bS()._setCubeMapTextureParams(Ex, Hx), Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), Kx && Kx()
        })).catch((xx => {
          rx.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Ex.isReady = !0, vx && vx(xx)
        }))
      }
      loadData(xx, Ex, Hx) {
        const Kx = Ex.bS().getCaps(),
          vx = {
            supportedCompressionFormats: {
              etc1: !!Kx.etc1,
              s3tc: !!Kx.s3tc,
              pvrtc: !!Kx.pvrtc,
              etc2: !!Kx.etc2,
              astc: !!Kx.astc,
              bc7: !!Kx.bptc
            }
          };
        Zx(xx, vx).then((xx => {
          const Kx = xx.fileInfo.images[0].levels[0],
            rx = xx.fileInfo.images[0].levels.length > 1 && Ex.generateMipMaps;
          Hx(Kx.width, Kx.height, rx, -1 !== xx.format, (() => {
            Yx(Ex, xx)
          }))
        })).catch((xx => {
          rx.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), rx.e.Warn(`Failed to transcode Basis file: ${xx}`), Hx(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);