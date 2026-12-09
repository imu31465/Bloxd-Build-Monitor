export const id = 676;
export const ids = [676];
export const modules = {
  57957: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _BasisTextureLoader: () => qt
    });
    var Lt, Rt = ht(44928),
      At = ht(42964),
      bt = ht(45318),
      Ut = ht(44681);

    function Gt() {
      const tt = 0,
        pt = 1,
        ht = 2,
        Lt = 3,
        Rt = 6,
        At = 8,
        bt = 9,
        Ut = 10,
        Gt = 14;
      let et = null;

      function kt(tt, pt, ht, Lt, Rt) {
        const At = tt.getImageTranscodedSizeInBytes(pt, ht, Lt);
        let bt = new Uint8Array(At);
        if (!tt.transcodeImage(bt, pt, ht, Lt, 1, 0)) return null;
        if (Rt) {
          bt = function(tt, pt, ht, Lt) {
            const Rt = new Uint16Array(4),
              At = new Uint16Array(ht * Lt),
              bt = ht / 4,
              Ut = Lt / 4;
            for (let Gt = 0; Gt < Ut; Gt++)
              for (let Lt = 0; Lt < bt; Lt++) {
                const Ut = pt + 8 * (Gt * bt + Lt);
                Rt[0] = tt[Ut] | tt[Ut + 1] << 8, Rt[1] = tt[Ut + 2] | tt[Ut + 3] << 8, Rt[2] = (2 * (31 & Rt[0]) + 1 * (31 & Rt[1])) / 3 | (2 * (2016 & Rt[0]) + 1 * (2016 & Rt[1])) / 3 & 2016 | (2 * (63488 & Rt[0]) + 1 * (63488 & Rt[1])) / 3 & 63488, Rt[3] = (2 * (31 & Rt[1]) + 1 * (31 & Rt[0])) / 3 | (2 * (2016 & Rt[1]) + 1 * (2016 & Rt[0])) / 3 & 2016 | (2 * (63488 & Rt[1]) + 1 * (63488 & Rt[0])) / 3 & 63488;
                for (let pt = 0; pt < 4; pt++) {
                  const bt = tt[Ut + 4 + pt];
                  let et = (4 * Gt + pt) * ht + 4 * Lt;
                  At[et++] = Rt[3 & bt], At[et++] = Rt[bt >> 2 & 3], At[et++] = Rt[bt >> 4 & 3], At[et] = Rt[bt >> 6 & 3]
                }
              }
            return At
          }(bt, 0, tt.getImageWidth(pt, ht) + 3 & -4, tt.getImageHeight(pt, ht) + 3 & -4)
        }
        return bt
      }
      onmessage = mt => {
        if ("init" === mt.data.action) {
          if (mt.data.url) try {
            importScripts(mt.data.url)
          } catch (Tt) {
            postMessage({
              action: "error",
              error: Tt
            })
          }
          et || (et = BASIS({
            wasmBinary: mt.data.wasmBinary
          })), null !== et && et.then((tt => {
            BASIS = tt, tt.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === mt.data.action) {
          const et = mt.data.config,
            Tt = mt.data.imageData,
            Ot = new BASIS.BasisFile(Tt),
            rt = function(tt) {
              const pt = tt.getHasAlpha(),
                ht = tt.getNumImages(),
                Lt = [];
              for (let Rt = 0; Rt < ht; Rt++) {
                const pt = {
                    levels: []
                  },
                  ht = tt.getNumLevels(Rt);
                for (let Lt = 0; Lt < ht; Lt++) {
                  const ht = {
                    width: tt.getImageWidth(Rt, Lt),
                    height: tt.getImageHeight(Rt, Lt)
                  };
                  pt.levels.push(ht)
                }
                Lt.push(pt)
              }
              return {
                hasAlpha: pt,
                images: Lt
              }
            }(Ot);
          let ft = mt.data.ignoreSupportedFormats ? null : function(et, kt) {
              let mt = null;
              et.supportedCompressionFormats && (mt = et.supportedCompressionFormats.astc ? Ut : et.supportedCompressionFormats.bc7 ? Rt : et.supportedCompressionFormats.s3tc ? kt.hasAlpha ? Lt : ht : et.supportedCompressionFormats.pvrtc ? kt.hasAlpha ? bt : At : et.supportedCompressionFormats.etc2 ? pt : et.supportedCompressionFormats.etc1 ? tt : Gt);
              return mt
            }(mt.data.config, rt),
            Kt = !1;
          null === ft && (Kt = !0, ft = rt.hasAlpha ? Lt : ht);
          let it = !0;
          Ot.startTranscoding() || (it = !1);
          const qt = [];
          for (let tt = 0; tt < rt.images.length && it; tt++) {
            const pt = rt.images[tt];
            if (void 0 === et.loadSingleImage || et.loadSingleImage === tt) {
              let ht = pt.levels.length;
              !1 === et.loadMipmapLevels && (ht = 1);
              for (let Lt = 0; Lt < ht; Lt++) {
                const ht = pt.levels[Lt],
                  Rt = kt(Ot, tt, Lt, ft, Kt);
                if (!Rt) {
                  it = !1;
                  break
                }
                ht.transcodedPixels = Rt, qt.push(ht.transcodedPixels.buffer)
              }
            }
          }
          Ot.close(), Ot.delete(), Kt && (ft = -1), it ? postMessage({
            action: "transcode",
            success: it,
            id: mt.data.id,
            fileInfo: rt,
            format: ft
          }, qt) : postMessage({
            action: "transcode",
            success: it,
            id: mt.data.id
          })
        }
      }
    }! function(tt) {
      tt[tt.cTFETC1 = 0] = "cTFETC1", tt[tt.cTFETC2 = 1] = "cTFETC2", tt[tt.cTFBC1 = 2] = "cTFBC1", tt[tt.cTFBC3 = 3] = "cTFBC3", tt[tt.cTFBC4 = 4] = "cTFBC4", tt[tt.cTFBC5 = 5] = "cTFBC5", tt[tt.cTFBC7 = 6] = "cTFBC7", tt[tt.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", tt[tt.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", tt[tt.cTFASTC_4x4 = 10] = "cTFASTC_4x4", tt[tt.cTFATC_RGB = 11] = "cTFATC_RGB", tt[tt.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", tt[tt.cTFRGBA32 = 13] = "cTFRGBA32", tt[tt.cTFRGB565 = 14] = "cTFRGB565", tt[tt.cTFBGR565 = 15] = "cTFBGR565", tt[tt.cTFRGBA4444 = 16] = "cTFRGBA4444", tt[tt.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", tt[tt.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", tt[tt.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", tt[tt.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", tt[tt.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Lt || (Lt = {}));
    const et = {
      JSModuleURL: `${Rt.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Rt.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let kt = null,
      mt = null,
      Tt = 0;
    const Ot = async () => (kt || (kt = new Promise(((tt, pt) => {
      mt ? tt(mt) : Rt.j.LoadFileAsync(Rt.j.GetBabylonScriptURL(et.WasmModuleURL)).then((ht => {
        if ("function" !== typeof URL) return pt("Basis transcoder requires an environment with a URL constructor");
        const Lt = URL.createObjectURL(new Blob([`(${Gt})()`], {
          type: "application/javascript"
        }));
        mt = new Worker(Lt), async function(tt, pt, ht) {
          return await new Promise(((Lt, At) => {
            const bt = pt => {
              "init" === pt.data.action ? (tt.removeEventListener("message", bt), Lt(tt)) : "error" === pt.data.action && At(pt.data.error || "error initializing worker")
            };
            tt.addEventListener("message", bt), tt.postMessage({
              action: "init",
              url: ht ? Rt.j.GetBabylonScriptURL(ht) : void 0,
              wasmBinary: pt
            }, [pt])
          }))
        }(mt, ht, et.JSModuleURL).then(tt, pt)
      })).catch(pt)
    }))), await kt), rt = async (tt, pt) => {
      const ht = tt instanceof ArrayBuffer ? new Uint8Array(tt) : tt;
      return await new Promise(((tt, Lt) => {
        Ot().then((() => {
          const Rt = Tt++,
            At = pt => {
              "transcode" === pt.data.action && pt.data.id === Rt && (mt.removeEventListener("message", At), pt.data.success ? tt(pt.data) : Lt("Transcode is not supported on this device"))
            };
          mt.addEventListener("message", At);
          const bt = new Uint8Array(ht.byteLength);
          bt.set(new Uint8Array(ht.buffer, ht.byteOffset, ht.byteLength)), mt.postMessage({
            action: "transcode",
            id: Rt,
            imageData: bt,
            config: pt,
            ignoreSupportedFormats: false
          }, [bt.buffer])
        }), (tt => {
          Lt(tt)
        }))
      }))
    }, ft = (tt, pt) => {
      let ht = pt._gl?.TEXTURE_2D;
      tt.isCube && (ht = pt._gl?.TEXTURE_CUBE_MAP), pt._bindTextureDirectly(ht, tt, !0)
    }, Kt = (tt, pt) => {
      const ht = tt.Vr();
      for (let Rt = 0; Rt < pt.fileInfo.images.length; Rt++) {
        const Gt = pt.fileInfo.images[Rt].levels[0];
        if (tt._invertVScale = tt.invertY, -1 === pt.format || pt.format === Lt.cTFRGB565)
          if (tt.type = 10, tt.format = 4, !ht._features.basisNeedsPOT || Math.log2(Gt.width) % 1 === 0 && Math.log2(Gt.height) % 1 === 0) tt._invertVScale = !tt.invertY, tt.width = Gt.width + 3 & -4, tt.height = Gt.height + 3 & -4, tt.samplingMode = 2, ft(tt, ht), ht._uploadDataToTextureDirectly(tt, new Uint16Array(Gt.transcodedPixels.buffer), Rt, 0, 4, !0);
          else {
            const pt = new Ut.d(ht, 2);
            tt._invertVScale = tt.invertY, pt.type = 10, pt.format = 4, pt.width = Gt.width + 3 & -4, pt.height = Gt.height + 3 & -4, ft(pt, ht), ht._uploadDataToTextureDirectly(pt, new Uint16Array(Gt.transcodedPixels.buffer), Rt, 0, 4, !0), ht._rescaleTexture(pt, tt, ht.scenes[0], ht._getInternalFormat(4), (() => {
              ht._releaseTexture(pt), ft(tt, ht)
            }))
          }
        else {
          tt.width = Gt.width, tt.height = Gt.height, tt.generateMipMaps = pt.fileInfo.images[Rt].levels.length > 1;
          const Lt = it.GetInternalFormatFromBasisFormat(pt.format, ht);
          tt.format = Lt, ft(tt, ht);
          const Ut = pt.fileInfo.images[Rt].levels;
          for (let pt = 0; pt < Ut.length; pt++) {
            const At = Ut[pt];
            ht._uploadCompressedDataToTextureDirectly(tt, Lt, At.width, At.height, At.transcodedPixels, Rt, pt)
          }!ht._features.basisNeedsPOT || Math.log2(tt.width) % 1 === 0 && Math.log2(tt.height) % 1 === 0 || (At.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), tt._cachedWrapU = bt.d.CLAMP_ADDRESSMODE, tt._cachedWrapV = bt.d.CLAMP_ADDRESSMODE)
        }
      }
    }, it = {
      JSModuleURL: et.JSModuleURL,
      WasmModuleURL: et.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (tt, pt) => {
        let ht;
        switch (tt) {
          case Lt.cTFETC1:
            ht = 36196;
            break;
          case Lt.cTFBC1:
            ht = 33776;
            break;
          case Lt.cTFBC4:
            ht = 33779;
            break;
          case Lt.cTFASTC_4x4:
            ht = 37808;
            break;
          case Lt.cTFETC2:
            ht = 37496;
            break;
          case Lt.cTFBC7:
            ht = 36492
        }
        if (void 0 === ht) throw "The chosen Basis transcoder format is not currently supported";
        return ht
      },
      TranscodeAsync: rt,
      LoadTextureFromTranscodeResult: Kt
    };
    class qt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, pt, ht, Lt, At) {
        if (Array.isArray(tt)) return;
        const bt = pt.Vr().getCaps(),
          Ut = {
            supportedCompressionFormats: {
              etc1: !!bt.etc1,
              s3tc: !!bt.s3tc,
              pvrtc: !!bt.pvrtc,
              etc2: !!bt.etc2,
              astc: !!bt.astc,
              bc7: !!bt.bptc
            }
          };
        rt(tt, Ut).then((tt => {
          const ht = tt.fileInfo.images[0].levels.length > 1 && pt.generateMipMaps;
          Kt(pt, tt), pt.Vr()._setCubeMapTextureParams(pt, ht), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
        })).catch((tt => {
          Rt.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), pt.isReady = !0, At && At(tt)
        }))
      }
      loadData(tt, pt, ht) {
        const Lt = pt.Vr().getCaps(),
          At = {
            supportedCompressionFormats: {
              etc1: !!Lt.etc1,
              s3tc: !!Lt.s3tc,
              pvrtc: !!Lt.pvrtc,
              etc2: !!Lt.etc2,
              astc: !!Lt.astc,
              bc7: !!Lt.bptc
            }
          };
        rt(tt, At).then((tt => {
          const Lt = tt.fileInfo.images[0].levels[0],
            Rt = tt.fileInfo.images[0].levels.length > 1 && pt.generateMipMaps;
          ht(Lt.width, Lt.height, Rt, -1 !== tt.format, (() => {
            Kt(pt, tt)
          }))
        })).catch((tt => {
          Rt.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Rt.j.Warn(`Failed to transcode Basis file: ${tt}`), ht(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);