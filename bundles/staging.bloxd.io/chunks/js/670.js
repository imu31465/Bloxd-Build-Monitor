export const id = 670;
export const ids = [670];
export const modules = {
  57211: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _BasisTextureLoader: () => vx
    });
    var Zx, Px = gx(44214),
      Ux = gx(42401),
      bx = gx(44572),
      Fx = gx(43959);

    function fx() {
      const xx = 0,
        px = 1,
        gx = 2,
        Zx = 3,
        Px = 6,
        Ux = 8,
        bx = 9,
        Fx = 10,
        fx = 14;
      let zx = null;

      function kx(xx, px, gx, Zx, Px) {
        const Ux = xx.getImageTranscodedSizeInBytes(px, gx, Zx);
        let bx = new Uint8Array(Ux);
        if (!xx.transcodeImage(bx, px, gx, Zx, 1, 0)) return null;
        if (Px) {
          bx = function(xx, px, gx, Zx) {
            const Px = new Uint16Array(4),
              Ux = new Uint16Array(gx * Zx),
              bx = gx / 4,
              Fx = Zx / 4;
            for (let fx = 0; fx < Fx; fx++)
              for (let Zx = 0; Zx < bx; Zx++) {
                const Fx = px + 8 * (fx * bx + Zx);
                Px[0] = xx[Fx] | xx[Fx + 1] << 8, Px[1] = xx[Fx + 2] | xx[Fx + 3] << 8, Px[2] = (2 * (31 & Px[0]) + 1 * (31 & Px[1])) / 3 | (2 * (2016 & Px[0]) + 1 * (2016 & Px[1])) / 3 & 2016 | (2 * (63488 & Px[0]) + 1 * (63488 & Px[1])) / 3 & 63488, Px[3] = (2 * (31 & Px[1]) + 1 * (31 & Px[0])) / 3 | (2 * (2016 & Px[1]) + 1 * (2016 & Px[0])) / 3 & 2016 | (2 * (63488 & Px[1]) + 1 * (63488 & Px[0])) / 3 & 63488;
                for (let px = 0; px < 4; px++) {
                  const bx = xx[Fx + 4 + px];
                  let zx = (4 * fx + px) * gx + 4 * Zx;
                  Ux[zx++] = Px[3 & bx], Ux[zx++] = Px[bx >> 2 & 3], Ux[zx++] = Px[bx >> 4 & 3], Ux[zx] = Px[bx >> 6 & 3]
                }
              }
            return Ux
          }(bx, 0, xx.getImageWidth(px, gx) + 3 & -4, xx.getImageHeight(px, gx) + 3 & -4)
        }
        return bx
      }
      onmessage = sx => {
        if ("init" === sx.data.action) {
          if (sx.data.url) try {
            importScripts(sx.data.url)
          } catch (ax) {
            postMessage({
              action: "error",
              error: ax
            })
          }
          zx || (zx = BASIS({
            wasmBinary: sx.data.wasmBinary
          })), null !== zx && zx.then((xx => {
            BASIS = xx, xx.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === sx.data.action) {
          const zx = sx.data.config,
            ax = sx.data.imageData,
            wx = new BASIS.BasisFile(ax),
            Nx = function(xx) {
              const px = xx.getHasAlpha(),
                gx = xx.getNumImages(),
                Zx = [];
              for (let Px = 0; Px < gx; Px++) {
                const px = {
                    levels: []
                  },
                  gx = xx.getNumLevels(Px);
                for (let Zx = 0; Zx < gx; Zx++) {
                  const gx = {
                    width: xx.getImageWidth(Px, Zx),
                    height: xx.getImageHeight(Px, Zx)
                  };
                  px.levels.push(gx)
                }
                Zx.push(px)
              }
              return {
                hasAlpha: px,
                images: Zx
              }
            }(wx);
          let lx = sx.data.ignoreSupportedFormats ? null : function(zx, kx) {
              let sx = null;
              zx.supportedCompressionFormats && (sx = zx.supportedCompressionFormats.astc ? Fx : zx.supportedCompressionFormats.bc7 ? Px : zx.supportedCompressionFormats.s3tc ? kx.hasAlpha ? Zx : gx : zx.supportedCompressionFormats.pvrtc ? kx.hasAlpha ? bx : Ux : zx.supportedCompressionFormats.etc2 ? px : zx.supportedCompressionFormats.etc1 ? xx : fx);
              return sx
            }(sx.data.config, Nx),
            Ix = !1;
          null === lx && (Ix = !0, lx = Nx.hasAlpha ? Zx : gx);
          let cx = !0;
          wx.startTranscoding() || (cx = !1);
          const vx = [];
          for (let xx = 0; xx < Nx.images.length && cx; xx++) {
            const px = Nx.images[xx];
            if (void 0 === zx.loadSingleImage || zx.loadSingleImage === xx) {
              let gx = px.levels.length;
              !1 === zx.loadMipmapLevels && (gx = 1);
              for (let Zx = 0; Zx < gx; Zx++) {
                const gx = px.levels[Zx],
                  Px = kx(wx, xx, Zx, lx, Ix);
                if (!Px) {
                  cx = !1;
                  break
                }
                gx.transcodedPixels = Px, vx.push(gx.transcodedPixels.buffer)
              }
            }
          }
          wx.close(), wx.delete(), Ix && (lx = -1), cx ? postMessage({
            action: "transcode",
            success: cx,
            id: sx.data.id,
            fileInfo: Nx,
            format: lx
          }, vx) : postMessage({
            action: "transcode",
            success: cx,
            id: sx.data.id
          })
        }
      }
    }! function(xx) {
      xx[xx.cTFETC1 = 0] = "cTFETC1", xx[xx.cTFETC2 = 1] = "cTFETC2", xx[xx.cTFBC1 = 2] = "cTFBC1", xx[xx.cTFBC3 = 3] = "cTFBC3", xx[xx.cTFBC4 = 4] = "cTFBC4", xx[xx.cTFBC5 = 5] = "cTFBC5", xx[xx.cTFBC7 = 6] = "cTFBC7", xx[xx.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", xx[xx.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", xx[xx.cTFASTC_4x4 = 10] = "cTFASTC_4x4", xx[xx.cTFATC_RGB = 11] = "cTFATC_RGB", xx[xx.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", xx[xx.cTFRGBA32 = 13] = "cTFRGBA32", xx[xx.cTFRGB565 = 14] = "cTFRGB565", xx[xx.cTFBGR565 = 15] = "cTFBGR565", xx[xx.cTFRGBA4444 = 16] = "cTFRGBA4444", xx[xx.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", xx[xx.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", xx[xx.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", xx[xx.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", xx[xx.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Zx || (Zx = {}));
    const zx = {
      JSModuleURL: `${Px.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Px.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let kx = null,
      sx = null,
      ax = 0;
    const wx = async () => (kx || (kx = new Promise(((xx, px) => {
      sx ? xx(sx) : Px.e.LoadFileAsync(Px.e.GetBabylonScriptURL(zx.WasmModuleURL)).then((gx => {
        if ("function" !== typeof URL) return px("Basis transcoder requires an environment with a URL constructor");
        const Zx = URL.createObjectURL(new Blob([`(${fx})()`], {
          type: "application/javascript"
        }));
        sx = new Worker(Zx), async function(xx, px, gx) {
          return await new Promise(((Zx, Ux) => {
            const bx = px => {
              "init" === px.data.action ? (xx.removeEventListener("message", bx), Zx(xx)) : "error" === px.data.action && Ux(px.data.error || "error initializing worker")
            };
            xx.addEventListener("message", bx), xx.postMessage({
              action: "init",
              url: gx ? Px.e.GetBabylonScriptURL(gx) : void 0,
              wasmBinary: px
            }, [px])
          }))
        }(sx, gx, zx.JSModuleURL).then(xx, px)
      })).catch(px)
    }))), await kx), Nx = async (xx, px) => {
      const gx = xx instanceof ArrayBuffer ? new Uint8Array(xx) : xx;
      return await new Promise(((xx, Zx) => {
        wx().then((() => {
          const Px = ax++,
            Ux = px => {
              "transcode" === px.data.action && px.data.id === Px && (sx.removeEventListener("message", Ux), px.data.success ? xx(px.data) : Zx("Transcode is not supported on this device"))
            };
          sx.addEventListener("message", Ux);
          const bx = new Uint8Array(gx.byteLength);
          bx.set(new Uint8Array(gx.buffer, gx.byteOffset, gx.byteLength)), sx.postMessage({
            action: "transcode",
            id: Px,
            imageData: bx,
            config: px,
            ignoreSupportedFormats: false
          }, [bx.buffer])
        }), (xx => {
          Zx(xx)
        }))
      }))
    }, lx = (xx, px) => {
      let gx = px._gl?.TEXTURE_2D;
      xx.isCube && (gx = px._gl?.TEXTURE_CUBE_MAP), px._bindTextureDirectly(gx, xx, !0)
    }, Ix = (xx, px) => {
      const gx = xx.uN();
      for (let Px = 0; Px < px.fileInfo.images.length; Px++) {
        const fx = px.fileInfo.images[Px].levels[0];
        if (xx._invertVScale = xx.invertY, -1 === px.format || px.format === Zx.cTFRGB565)
          if (xx.type = 10, xx.format = 4, !gx._features.basisNeedsPOT || Math.log2(fx.width) % 1 === 0 && Math.log2(fx.height) % 1 === 0) xx._invertVScale = !xx.invertY, xx.width = fx.width + 3 & -4, xx.height = fx.height + 3 & -4, xx.samplingMode = 2, lx(xx, gx), gx._uploadDataToTextureDirectly(xx, new Uint16Array(fx.transcodedPixels.buffer), Px, 0, 4, !0);
          else {
            const px = new Fx.d(gx, 2);
            xx._invertVScale = xx.invertY, px.type = 10, px.format = 4, px.width = fx.width + 3 & -4, px.height = fx.height + 3 & -4, lx(px, gx), gx._uploadDataToTextureDirectly(px, new Uint16Array(fx.transcodedPixels.buffer), Px, 0, 4, !0), gx._rescaleTexture(px, xx, gx.scenes[0], gx._getInternalFormat(4), (() => {
              gx._releaseTexture(px), lx(xx, gx)
            }))
          }
        else {
          xx.width = fx.width, xx.height = fx.height, xx.generateMipMaps = px.fileInfo.images[Px].levels.length > 1;
          const Zx = cx.GetInternalFormatFromBasisFormat(px.format, gx);
          xx.format = Zx, lx(xx, gx);
          const Fx = px.fileInfo.images[Px].levels;
          for (let px = 0; px < Fx.length; px++) {
            const Ux = Fx[px];
            gx._uploadCompressedDataToTextureDirectly(xx, Zx, Ux.width, Ux.height, Ux.transcodedPixels, Px, px)
          }!gx._features.basisNeedsPOT || Math.log2(xx.width) % 1 === 0 && Math.log2(xx.height) % 1 === 0 || (Ux.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), xx._cachedWrapU = bx.e.CLAMP_ADDRESSMODE, xx._cachedWrapV = bx.e.CLAMP_ADDRESSMODE)
        }
      }
    }, cx = {
      JSModuleURL: zx.JSModuleURL,
      WasmModuleURL: zx.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (xx, px) => {
        let gx;
        switch (xx) {
          case Zx.cTFETC1:
            gx = 36196;
            break;
          case Zx.cTFBC1:
            gx = 33776;
            break;
          case Zx.cTFBC4:
            gx = 33779;
            break;
          case Zx.cTFASTC_4x4:
            gx = 37808;
            break;
          case Zx.cTFETC2:
            gx = 37496;
            break;
          case Zx.cTFBC7:
            gx = 36492
        }
        if (void 0 === gx) throw "The chosen Basis transcoder format is not currently supported";
        return gx
      },
      TranscodeAsync: Nx,
      LoadTextureFromTranscodeResult: Ix
    };
    class vx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, px, gx, Zx, Ux) {
        if (Array.isArray(xx)) return;
        const bx = px.uN().getCaps(),
          Fx = {
            supportedCompressionFormats: {
              etc1: !!bx.etc1,
              s3tc: !!bx.s3tc,
              pvrtc: !!bx.pvrtc,
              etc2: !!bx.etc2,
              astc: !!bx.astc,
              bc7: !!bx.bptc
            }
          };
        Nx(xx, Fx).then((xx => {
          const gx = xx.fileInfo.images[0].levels.length > 1 && px.generateMipMaps;
          Ix(px, xx), px.uN()._setCubeMapTextureParams(px, gx), px.isReady = !0, px.onLoadedObservable.notifyObservers(px), px.onLoadedObservable.clear(), Zx && Zx()
        })).catch((xx => {
          Px.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), px.isReady = !0, Ux && Ux(xx)
        }))
      }
      loadData(xx, px, gx) {
        const Zx = px.uN().getCaps(),
          Ux = {
            supportedCompressionFormats: {
              etc1: !!Zx.etc1,
              s3tc: !!Zx.s3tc,
              pvrtc: !!Zx.pvrtc,
              etc2: !!Zx.etc2,
              astc: !!Zx.astc,
              bc7: !!Zx.bptc
            }
          };
        Nx(xx, Ux).then((xx => {
          const Zx = xx.fileInfo.images[0].levels[0],
            Px = xx.fileInfo.images[0].levels.length > 1 && px.generateMipMaps;
          gx(Zx.width, Zx.height, Px, -1 !== xx.format, (() => {
            Ix(px, xx)
          }))
        })).catch((xx => {
          Px.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Px.e.Warn(`Failed to transcode Basis file: ${xx}`), gx(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);