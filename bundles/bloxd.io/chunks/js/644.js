export const id = 644;
export const ids = [644];
export const modules = {
  55049: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _BasisTextureLoader: () => vr
    });
    var pr, sr = tr(42866),
      Kr = tr(41029),
      Cr = tr(43254),
      br = tr(42611);

    function kr() {
      const rr = 0,
        Lr = 1,
        tr = 2,
        pr = 3,
        sr = 6,
        Kr = 8,
        Cr = 9,
        br = 10,
        kr = 14;
      let Sr = null;

      function Rr(rr, Lr, tr, pr, sr) {
        const Kr = rr.getImageTranscodedSizeInBytes(Lr, tr, pr);
        let Cr = new Uint8Array(Kr);
        if (!rr.transcodeImage(Cr, Lr, tr, pr, 1, 0)) return null;
        if (sr) {
          Cr = function(rr, Lr, tr, pr) {
            const sr = new Uint16Array(4),
              Kr = new Uint16Array(tr * pr),
              Cr = tr / 4,
              br = pr / 4;
            for (let kr = 0; kr < br; kr++)
              for (let pr = 0; pr < Cr; pr++) {
                const br = Lr + 8 * (kr * Cr + pr);
                sr[0] = rr[br] | rr[br + 1] << 8, sr[1] = rr[br + 2] | rr[br + 3] << 8, sr[2] = (2 * (31 & sr[0]) + 1 * (31 & sr[1])) / 3 | (2 * (2016 & sr[0]) + 1 * (2016 & sr[1])) / 3 & 2016 | (2 * (63488 & sr[0]) + 1 * (63488 & sr[1])) / 3 & 63488, sr[3] = (2 * (31 & sr[1]) + 1 * (31 & sr[0])) / 3 | (2 * (2016 & sr[1]) + 1 * (2016 & sr[0])) / 3 & 2016 | (2 * (63488 & sr[1]) + 1 * (63488 & sr[0])) / 3 & 63488;
                for (let Lr = 0; Lr < 4; Lr++) {
                  const Cr = rr[br + 4 + Lr];
                  let Sr = (4 * kr + Lr) * tr + 4 * pr;
                  Kr[Sr++] = sr[3 & Cr], Kr[Sr++] = sr[Cr >> 2 & 3], Kr[Sr++] = sr[Cr >> 4 & 3], Kr[Sr] = sr[Cr >> 6 & 3]
                }
              }
            return Kr
          }(Cr, 0, rr.getImageWidth(Lr, tr) + 3 & -4, rr.getImageHeight(Lr, tr) + 3 & -4)
        }
        return Cr
      }
      onmessage = Nr => {
        if ("init" === Nr.data.action) {
          if (Nr.data.url) try {
            importScripts(Nr.data.url)
          } catch (yr) {
            postMessage({
              action: "error",
              error: yr
            })
          }
          Sr || (Sr = BASIS({
            wasmBinary: Nr.data.wasmBinary
          })), null !== Sr && Sr.then((rr => {
            BASIS = rr, rr.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Nr.data.action) {
          const Sr = Nr.data.config,
            yr = Nr.data.imageData,
            qr = new BASIS.BasisFile(yr),
            Br = function(rr) {
              const Lr = rr.getHasAlpha(),
                tr = rr.getNumImages(),
                pr = [];
              for (let sr = 0; sr < tr; sr++) {
                const Lr = {
                    levels: []
                  },
                  tr = rr.getNumLevels(sr);
                for (let pr = 0; pr < tr; pr++) {
                  const tr = {
                    width: rr.getImageWidth(sr, pr),
                    height: rr.getImageHeight(sr, pr)
                  };
                  Lr.levels.push(tr)
                }
                pr.push(Lr)
              }
              return {
                hasAlpha: Lr,
                images: pr
              }
            }(qr);
          let ar = Nr.data.ignoreSupportedFormats ? null : function(Sr, Rr) {
              let Nr = null;
              Sr.supportedCompressionFormats && (Nr = Sr.supportedCompressionFormats.astc ? br : Sr.supportedCompressionFormats.bc7 ? sr : Sr.supportedCompressionFormats.s3tc ? Rr.hasAlpha ? pr : tr : Sr.supportedCompressionFormats.pvrtc ? Rr.hasAlpha ? Cr : Kr : Sr.supportedCompressionFormats.etc2 ? Lr : Sr.supportedCompressionFormats.etc1 ? rr : kr);
              return Nr
            }(Nr.data.config, Br),
            er = !1;
          null === ar && (er = !0, ar = Br.hasAlpha ? pr : tr);
          let Zr = !0;
          qr.startTranscoding() || (Zr = !1);
          const vr = [];
          for (let rr = 0; rr < Br.images.length && Zr; rr++) {
            const Lr = Br.images[rr];
            if (void 0 === Sr.loadSingleImage || Sr.loadSingleImage === rr) {
              let tr = Lr.levels.length;
              !1 === Sr.loadMipmapLevels && (tr = 1);
              for (let pr = 0; pr < tr; pr++) {
                const tr = Lr.levels[pr],
                  sr = Rr(qr, rr, pr, ar, er);
                if (!sr) {
                  Zr = !1;
                  break
                }
                tr.transcodedPixels = sr, vr.push(tr.transcodedPixels.buffer)
              }
            }
          }
          qr.close(), qr.delete(), er && (ar = -1), Zr ? postMessage({
            action: "transcode",
            success: Zr,
            id: Nr.data.id,
            fileInfo: Br,
            format: ar
          }, vr) : postMessage({
            action: "transcode",
            success: Zr,
            id: Nr.data.id
          })
        }
      }
    }! function(rr) {
      rr[rr.cTFETC1 = 0] = "cTFETC1", rr[rr.cTFETC2 = 1] = "cTFETC2", rr[rr.cTFBC1 = 2] = "cTFBC1", rr[rr.cTFBC3 = 3] = "cTFBC3", rr[rr.cTFBC4 = 4] = "cTFBC4", rr[rr.cTFBC5 = 5] = "cTFBC5", rr[rr.cTFBC7 = 6] = "cTFBC7", rr[rr.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", rr[rr.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", rr[rr.cTFASTC_4x4 = 10] = "cTFASTC_4x4", rr[rr.cTFATC_RGB = 11] = "cTFATC_RGB", rr[rr.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", rr[rr.cTFRGBA32 = 13] = "cTFRGBA32", rr[rr.cTFRGB565 = 14] = "cTFRGB565", rr[rr.cTFBGR565 = 15] = "cTFBGR565", rr[rr.cTFRGBA4444 = 16] = "cTFRGBA4444", rr[rr.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", rr[rr.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", rr[rr.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", rr[rr.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", rr[rr.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(pr || (pr = {}));
    const Sr = {
      JSModuleURL: `${sr.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${sr.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Rr = null,
      Nr = null,
      yr = 0;
    const qr = async () => (Rr || (Rr = new Promise(((rr, Lr) => {
      Nr ? rr(Nr) : sr.j.LoadFileAsync(sr.j.GetBabylonScriptURL(Sr.WasmModuleURL)).then((tr => {
        if ("function" !== typeof URL) return Lr("Basis transcoder requires an environment with a URL constructor");
        const pr = URL.createObjectURL(new Blob([`(${kr})()`], {
          type: "application/javascript"
        }));
        Nr = new Worker(pr), async function(rr, Lr, tr) {
          return await new Promise(((pr, Kr) => {
            const Cr = Lr => {
              "init" === Lr.data.action ? (rr.removeEventListener("message", Cr), pr(rr)) : "error" === Lr.data.action && Kr(Lr.data.error || "error initializing worker")
            };
            rr.addEventListener("message", Cr), rr.postMessage({
              action: "init",
              url: tr ? sr.j.GetBabylonScriptURL(tr) : void 0,
              wasmBinary: Lr
            }, [Lr])
          }))
        }(Nr, tr, Sr.JSModuleURL).then(rr, Lr)
      })).catch(Lr)
    }))), await Rr), Br = async (rr, Lr) => {
      const tr = rr instanceof ArrayBuffer ? new Uint8Array(rr) : rr;
      return await new Promise(((rr, pr) => {
        qr().then((() => {
          const sr = yr++,
            Kr = Lr => {
              "transcode" === Lr.data.action && Lr.data.id === sr && (Nr.removeEventListener("message", Kr), Lr.data.success ? rr(Lr.data) : pr("Transcode is not supported on this device"))
            };
          Nr.addEventListener("message", Kr);
          const Cr = new Uint8Array(tr.byteLength);
          Cr.set(new Uint8Array(tr.buffer, tr.byteOffset, tr.byteLength)), Nr.postMessage({
            action: "transcode",
            id: sr,
            imageData: Cr,
            config: Lr,
            ignoreSupportedFormats: false
          }, [Cr.buffer])
        }), (rr => {
          pr(rr)
        }))
      }))
    }, ar = (rr, Lr) => {
      let tr = Lr._gl?.TEXTURE_2D;
      rr.isCube && (tr = Lr._gl?.TEXTURE_CUBE_MAP), Lr._bindTextureDirectly(tr, rr, !0)
    }, er = (rr, Lr) => {
      const tr = rr.zB();
      for (let sr = 0; sr < Lr.fileInfo.images.length; sr++) {
        const kr = Lr.fileInfo.images[sr].levels[0];
        if (rr._invertVScale = rr.invertY, -1 === Lr.format || Lr.format === pr.cTFRGB565)
          if (rr.type = 10, rr.format = 4, !tr._features.basisNeedsPOT || Math.log2(kr.width) % 1 === 0 && Math.log2(kr.height) % 1 === 0) rr._invertVScale = !rr.invertY, rr.width = kr.width + 3 & -4, rr.height = kr.height + 3 & -4, rr.samplingMode = 2, ar(rr, tr), tr._uploadDataToTextureDirectly(rr, new Uint16Array(kr.transcodedPixels.buffer), sr, 0, 4, !0);
          else {
            const Lr = new br.b(tr, 2);
            rr._invertVScale = rr.invertY, Lr.type = 10, Lr.format = 4, Lr.width = kr.width + 3 & -4, Lr.height = kr.height + 3 & -4, ar(Lr, tr), tr._uploadDataToTextureDirectly(Lr, new Uint16Array(kr.transcodedPixels.buffer), sr, 0, 4, !0), tr._rescaleTexture(Lr, rr, tr.scenes[0], tr._getInternalFormat(4), (() => {
              tr._releaseTexture(Lr), ar(rr, tr)
            }))
          }
        else {
          rr.width = kr.width, rr.height = kr.height, rr.generateMipMaps = Lr.fileInfo.images[sr].levels.length > 1;
          const pr = Zr.GetInternalFormatFromBasisFormat(Lr.format, tr);
          rr.format = pr, ar(rr, tr);
          const br = Lr.fileInfo.images[sr].levels;
          for (let Lr = 0; Lr < br.length; Lr++) {
            const Kr = br[Lr];
            tr._uploadCompressedDataToTextureDirectly(rr, pr, Kr.width, Kr.height, Kr.transcodedPixels, sr, Lr)
          }!tr._features.basisNeedsPOT || Math.log2(rr.width) % 1 === 0 && Math.log2(rr.height) % 1 === 0 || (Kr.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), rr._cachedWrapU = Cr.f.CLAMP_ADDRESSMODE, rr._cachedWrapV = Cr.f.CLAMP_ADDRESSMODE)
        }
      }
    }, Zr = {
      JSModuleURL: Sr.JSModuleURL,
      WasmModuleURL: Sr.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (rr, Lr) => {
        let tr;
        switch (rr) {
          case pr.cTFETC1:
            tr = 36196;
            break;
          case pr.cTFBC1:
            tr = 33776;
            break;
          case pr.cTFBC4:
            tr = 33779;
            break;
          case pr.cTFASTC_4x4:
            tr = 37808;
            break;
          case pr.cTFETC2:
            tr = 37496;
            break;
          case pr.cTFBC7:
            tr = 36492
        }
        if (void 0 === tr) throw "The chosen Basis transcoder format is not currently supported";
        return tr
      },
      TranscodeAsync: Br,
      LoadTextureFromTranscodeResult: er
    };
    class vr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Lr, tr, pr, Kr) {
        if (Array.isArray(rr)) return;
        const Cr = Lr.zB().getCaps(),
          br = {
            supportedCompressionFormats: {
              etc1: !!Cr.etc1,
              s3tc: !!Cr.s3tc,
              pvrtc: !!Cr.pvrtc,
              etc2: !!Cr.etc2,
              astc: !!Cr.astc,
              bc7: !!Cr.bptc
            }
          };
        Br(rr, br).then((rr => {
          const tr = rr.fileInfo.images[0].levels.length > 1 && Lr.generateMipMaps;
          er(Lr, rr), Lr.zB()._setCubeMapTextureParams(Lr, tr), Lr.isReady = !0, Lr.onLoadedObservable.notifyObservers(Lr), Lr.onLoadedObservable.clear(), pr && pr()
        })).catch((rr => {
          sr.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Lr.isReady = !0, Kr && Kr(rr)
        }))
      }
      loadData(rr, Lr, tr) {
        const pr = Lr.zB().getCaps(),
          Kr = {
            supportedCompressionFormats: {
              etc1: !!pr.etc1,
              s3tc: !!pr.s3tc,
              pvrtc: !!pr.pvrtc,
              etc2: !!pr.etc2,
              astc: !!pr.astc,
              bc7: !!pr.bptc
            }
          };
        Br(rr, Kr).then((rr => {
          const pr = rr.fileInfo.images[0].levels[0],
            sr = rr.fileInfo.images[0].levels.length > 1 && Lr.generateMipMaps;
          tr(pr.width, pr.height, sr, -1 !== rr.format, (() => {
            er(Lr, rr)
          }))
        })).catch((rr => {
          sr.j.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), sr.j.Warn(`Failed to transcode Basis file: ${rr}`), tr(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);