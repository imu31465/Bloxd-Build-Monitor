export const id = 647;
export const ids = [647];
export const modules = {
  55108: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _KTXTextureLoader: () => Br
    });
    var pr = tr(41029);
    class sr {
      constructor(rr, Lr) {
        if (this.data = rr, this.isInvalid = !1, !sr.IsValid(rr)) return this.isInvalid = !0, void pr.b.Error("texture missing KTX identifier");
        const tr = Uint32Array.BYTES_PER_ELEMENT,
          Kr = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * tr),
          Cr = 67305985 === Kr.getUint32(0, !0);
        return this.glType = Kr.getUint32(1 * tr, Cr), this.glTypeSize = Kr.getUint32(2 * tr, Cr), this.glFormat = Kr.getUint32(3 * tr, Cr), this.glInternalFormat = Kr.getUint32(4 * tr, Cr), this.glBaseInternalFormat = Kr.getUint32(5 * tr, Cr), this.pixelWidth = Kr.getUint32(6 * tr, Cr), this.pixelHeight = Kr.getUint32(7 * tr, Cr), this.pixelDepth = Kr.getUint32(8 * tr, Cr), this.numberOfArrayElements = Kr.getUint32(9 * tr, Cr), this.numberOfFaces = Kr.getUint32(10 * tr, Cr), this.numberOfMipmapLevels = Kr.getUint32(11 * tr, Cr), this.bytesOfKeyValueData = Kr.getUint32(12 * tr, Cr), 0 !== this.glType ? (pr.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (pr.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (pr.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Lr ? (pr.b.Error("number of faces expected" + Lr + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = sr.COMPRESSED_2D))
      }
      uploadLevels(rr, Lr) {
        switch (this.loadType) {
          case sr.COMPRESSED_2D:
            this._upload2DCompressedLevels(rr, Lr);
          case sr.TEX_2D:
          case sr.COMPRESSED_3D:
          case sr.TEX_3D:
        }
      }
      _upload2DCompressedLevels(rr, Lr) {
        let tr = sr.HEADER_LEN + this.bytesOfKeyValueData,
          pr = this.pixelWidth,
          Kr = this.pixelHeight;
        const Cr = Lr ? this.numberOfMipmapLevels : 1;
        for (let sr = 0; sr < Cr; sr++) {
          const Lr = new Int32Array(this.data.buffer, this.data.byteOffset + tr, 1)[0];
          tr += 4;
          for (let Cr = 0; Cr < this.numberOfFaces; Cr++) {
            const br = new Uint8Array(this.data.buffer, this.data.byteOffset + tr, Lr);
            rr.zB()._uploadCompressedDataToTextureDirectly(rr, rr.format, pr, Kr, br, Cr, sr), tr += Lr, tr += 3 - (Lr + 3) % 4
          }
          pr = Math.max(1, .5 * pr), Kr = Math.max(1, .5 * Kr)
        }
      }
      static IsValid(rr) {
        if (rr.byteLength >= 12) {
          const Lr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
          if (171 === Lr[0] && 75 === Lr[1] && 84 === Lr[2] && 88 === Lr[3] && 32 === Lr[4] && 49 === Lr[5] && 49 === Lr[6] && 187 === Lr[7] && 13 === Lr[8] && 10 === Lr[9] && 26 === Lr[10] && 10 === Lr[11]) return !0
        }
        return !1
      }
    }
    sr.HEADER_LEN = 64, sr.COMPRESSED_2D = 0, sr.COMPRESSED_3D = 1, sr.TEX_2D = 2, sr.TEX_3D = 3;
    var Kr, Cr, br, kr = tr(55112),
      Sr = tr(42866);

    function Rr(rr, Lr) {
      const tr = Lr?.jsDecoderModule || KTX2DECODER;
      rr && (rr.wasmBaseUrl && (tr.Transcoder.WasmBaseUrl = rr.wasmBaseUrl), rr.wasmUASTCToASTC && (tr.LiteTranscoder_UASTC_ASTC.WasmModuleURL = rr.wasmUASTCToASTC), rr.wasmUASTCToBC7 && (tr.LiteTranscoder_UASTC_BC7.WasmModuleURL = rr.wasmUASTCToBC7), rr.wasmUASTCToRGBA_UNORM && (tr.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = rr.wasmUASTCToRGBA_UNORM), rr.wasmUASTCToRGBA_SRGB && (tr.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = rr.wasmUASTCToRGBA_SRGB), rr.wasmUASTCToR8_UNORM && (tr.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = rr.wasmUASTCToR8_UNORM), rr.wasmUASTCToRG8_UNORM && (tr.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = rr.wasmUASTCToRG8_UNORM), rr.jsMSCTranscoder && (tr.MSCTranscoder.JSModuleURL = rr.jsMSCTranscoder), rr.wasmMSCTranscoder && (tr.MSCTranscoder.WasmModuleURL = rr.wasmMSCTranscoder), rr.wasmZSTDDecoder && (tr.ZSTDDecoder.WasmModuleURL = rr.wasmZSTDDecoder)), Lr && (Lr.wasmUASTCToASTC && (tr.LiteTranscoder_UASTC_ASTC.WasmBinary = Lr.wasmUASTCToASTC), Lr.wasmUASTCToBC7 && (tr.LiteTranscoder_UASTC_BC7.WasmBinary = Lr.wasmUASTCToBC7), Lr.wasmUASTCToRGBA_UNORM && (tr.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Lr.wasmUASTCToRGBA_UNORM), Lr.wasmUASTCToRGBA_SRGB && (tr.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Lr.wasmUASTCToRGBA_SRGB), Lr.wasmUASTCToR8_UNORM && (tr.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Lr.wasmUASTCToR8_UNORM), Lr.wasmUASTCToRG8_UNORM && (tr.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Lr.wasmUASTCToRG8_UNORM), Lr.jsMSCTranscoder && (tr.MSCTranscoder.JSModule = Lr.jsMSCTranscoder), Lr.wasmMSCTranscoder && (tr.MSCTranscoder.WasmBinary = Lr.wasmMSCTranscoder), Lr.wasmZSTDDecoder && (tr.ZSTDDecoder.WasmBinary = Lr.wasmZSTDDecoder))
    }

    function Nr(rr) {
      let Lr;
      "undefined" === typeof rr && "undefined" !== typeof KTX2DECODER && (rr = KTX2DECODER), onmessage = tr => {
        if (tr.data) switch (tr.data.action) {
          case "init": {
            const pr = tr.data.urls;
            pr && (pr.jsDecoderModule && "undefined" === typeof rr && (importScripts(pr.jsDecoderModule), rr = KTX2DECODER), Rr(pr)), tr.data.wasmBinaries && Rr(void 0, {
              ...tr.data.wasmBinaries,
              jsDecoderModule: rr
            }), Lr = new rr.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            rr.KTX2Decoder.DefaultDecoderOptions = tr.data.options;
            break;
          case "decode":
            Lr.decode(tr.data.data, tr.data.caps, tr.data.options).then((rr => {
              const Lr = [];
              for (let tr = 0; tr < rr.mipmaps.length; ++tr) {
                const pr = rr.mipmaps[tr];
                pr && pr.data && Lr.push(pr.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: rr
              }, Lr)
            })).catch((rr => {
              postMessage({
                action: "decoded",
                success: !1,
                XC: rr
              })
            }))
        }
      }
    }! function(rr) {
      rr[rr.ETC1S = 0] = "ETC1S", rr[rr.UASTC4x4 = 1] = "UASTC4x4", rr[rr.RGBA32 = 2] = "RGBA32"
    }(Kr || (Kr = {})),
    function(rr) {
      rr[rr.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", rr[rr.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", rr[rr.BC7_RGBA = 1] = "BC7_RGBA", rr[rr.BC3_RGBA = 2] = "BC3_RGBA", rr[rr.BC1_RGB = 3] = "BC1_RGB", rr[rr.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", rr[rr.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", rr[rr.ETC2_RGBA = 6] = "ETC2_RGBA", rr[rr.ETC1_RGB = 7] = "ETC1_RGB", rr[rr.RGBA32 = 8] = "RGBA32", rr[rr.R8 = 9] = "R8", rr[rr.RG8 = 10] = "RG8"
    }(Cr || (Cr = {})),
    function(rr) {
      rr[rr.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", rr[rr.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", rr[rr.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", rr[rr.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", rr[rr.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", rr[rr.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", rr[rr.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", rr[rr.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", rr[rr.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", rr[rr.RGBA8Format = 32856] = "RGBA8Format", rr[rr.R8Format = 33321] = "R8Format", rr[rr.RG8Format = 33323] = "RG8Format"
    }(br || (br = {}));
    class yr {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(rr) {
        if (yr._WorkerPoolPromise || yr._DecoderModulePromise) return;
        const Lr = {
          wasmBaseUrl: Sr.j.ScriptBaseUrl,
          jsDecoderModule: Sr.j.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Sr.j.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Sr.j.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        rr && "function" === typeof Worker && "undefined" !== typeof URL ? yr._WorkerPoolPromise = new Promise((tr => {
          const pr = `${Rr}(${Nr})()`,
            sr = URL.createObjectURL(new Blob([pr], {
              type: "application/javascript"
            }));
          tr(new kr.d(rr, (async () => await async function(rr, Lr, tr) {
            return await new Promise(((pr, sr) => {
              const Kr = Lr => {
                  rr.removeEventListener("error", Kr), rr.removeEventListener("message", Cr), sr(Lr)
                },
                Cr = Lr => {
                  "init" === Lr.data.action && (rr.removeEventListener("error", Kr), rr.removeEventListener("message", Cr), pr(rr))
                };
              rr.addEventListener("error", Kr), rr.addEventListener("message", Cr), rr.postMessage({
                action: "init",
                urls: tr,
                wasmBinaries: Lr
              })
            }))
          }(new Worker(sr), void 0, Lr))))
        })) : "undefined" === typeof yr._KTX2DecoderModule ? yr._DecoderModulePromise = Sr.j.LoadBabylonScriptAsync(Lr.jsDecoderModule).then((() => (yr._KTX2DecoderModule = KTX2DECODER, yr._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, yr._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Rr(Lr, yr._KTX2DecoderModule), new yr._KTX2DecoderModule.KTX2Decoder))) : (yr._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, yr._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, yr._DecoderModulePromise = Promise.resolve(new yr._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yr.DefaultNumWorkers;
        this._engine = rr;
        const tr = "object" === typeof Lr && Lr.workerPool || yr.WorkerPool;
        if (tr) yr._WorkerPoolPromise = Promise.resolve(tr);
        else {
          "object" === typeof Lr ? yr._KTX2DecoderModule = Lr?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (yr._KTX2DecoderModule = KTX2DECODER);
          const rr = "number" === typeof Lr ? Lr : Lr.numWorkers ?? yr.DefaultNumWorkers;
          yr._Initialize(rr)
        }
      }
      async _uploadAsync(rr, Lr, tr) {
        const pr = await this._decodeAsync(rr, tr);
        this._createTexture(pr, Lr, tr)
      }
      async _decodeAsync(rr, Lr) {
        const tr = this._engine.getCaps(),
          pr = {
            astc: !!tr.astc,
            bptc: !!tr.bptc,
            s3tc: !!tr.s3tc,
            pvrtc: !!tr.pvrtc,
            etc2: !!tr.etc2,
            etc1: !!tr.etc1
          };
        if (yr._WorkerPoolPromise) {
          const tr = await yr._WorkerPoolPromise;
          return await new Promise(((sr, Kr) => {
            tr.push(((tr, Cr) => {
              const br = rr => {
                  tr.removeEventListener("error", br), tr.removeEventListener("message", kr), Kr(rr), Cr()
                },
                kr = rr => {
                  "decoded" === rr.data.action && (tr.removeEventListener("error", br), tr.removeEventListener("message", kr), rr.data.success ? sr(rr.data.decodedData) : Kr({
                    message: rr.data.XC
                  }), Cr())
                };
              tr.addEventListener("error", br), tr.addEventListener("message", kr), tr.postMessage({
                action: "setDefaultDecoderOptions",
                options: yr.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Sr = new Uint8Array(rr.byteLength);
              Sr.set(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength)), tr.postMessage({
                action: "decode",
                data: Sr,
                caps: pr,
                options: Lr
              }, [Sr.buffer])
            }))
          }))
        }
        if (yr._DecoderModulePromise) {
          const pr = await yr._DecoderModulePromise;
          return yr.DefaultDecoderOptions.isDirty && (yr._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = yr.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((sr, Kr) => {
            pr.decode(rr, tr, Lr).then((rr => {
              sr(rr)
            })).catch((rr => {
              Kr({
                message: rr
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(rr, Lr, tr) {
        if ((rr.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Lr), tr && (tr.transcodedFormat = rr.transcodedFormat, tr.isInGammaSpace = rr.isInGammaSpace, tr.hasAlpha = rr.hasAlpha, tr.transcoderName = rr.transcoderName);
        let pr = !0;
        switch (rr.transcodedFormat) {
          case 32856:
            Lr.type = 0, Lr.format = 5;
            break;
          case 33321:
            Lr.type = 0, Lr.format = 6;
            break;
          case 33323:
            Lr.type = 0, Lr.format = 7;
            break;
          default:
            Lr.format = rr.transcodedFormat, pr = !1
        }
        if (Lr._gammaSpace = rr.isInGammaSpace, Lr.generateMipMaps = rr.mipmaps.length > 1, Lr.width = rr.mipmaps[0].width, Lr.height = rr.mipmaps[0].height, rr.errors) throw new Error("KTX2 container - could not transcode the data. " + rr.errors);
        for (let sr = 0; sr < rr.mipmaps.length; ++sr) {
          const tr = rr.mipmaps[sr];
          if (!tr || !tr.data) throw new Error("KTX2 container - could not transcode one of the image");
          pr ? (Lr.width = tr.width, Lr.height = tr.height, this._engine._uploadDataToTextureDirectly(Lr, tr.data, 0, sr, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Lr, rr.transcodedFormat, tr.width, tr.height, tr.data, 0, sr)
        }
        Lr._extension = ".ktx2", Lr.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(rr) {
        if (rr.byteLength >= 12) {
          const Lr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
          if (171 === Lr[0] && 75 === Lr[1] && 84 === Lr[2] && 88 === Lr[3] && 32 === Lr[4] && 50 === Lr[5] && 48 === Lr[6] && 187 === Lr[7] && 13 === Lr[8] && 10 === Lr[9] && 26 === Lr[10] && 10 === Lr[11]) return !0
        }
        return !1
      }
    }

    function qr(rr) {
      switch (rr) {
        case 35916:
          return 33776;
        case 35918:
          return 33778;
        case 35919:
          return 33779;
        case 37493:
          return 37492;
        case 37497:
          return 37496;
        case 37495:
          return 37494;
        case 37840:
          return 37808;
        case 37841:
          return 37809;
        case 37842:
          return 37810;
        case 37843:
          return 37811;
        case 37844:
          return 37812;
        case 37845:
          return 37813;
        case 37846:
          return 37814;
        case 37847:
          return 37815;
        case 37848:
          return 37816;
        case 37849:
          return 37817;
        case 37850:
          return 37818;
        case 37851:
          return 37819;
        case 37852:
          return 37820;
        case 37853:
          return 37821;
        case 36493:
          return 36492
      }
      return null
    }
    yr.URLConfig = {
      jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
      wasmUASTCToASTC: null,
      wasmUASTCToBC7: null,
      wasmUASTCToRGBA_UNORM: null,
      wasmUASTCToRGBA_SRGB: null,
      wasmUASTCToR8_UNORM: null,
      wasmUASTCToRG8_UNORM: null,
      jsMSCTranscoder: null,
      wasmMSCTranscoder: null,
      wasmZSTDDecoder: null
    }, yr.DefaultNumWorkers = yr.GetDefaultNumWorkers(), yr.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(rr) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== rr && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = rr, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(rr) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== rr && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = rr, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(rr) {
        this._forceRGBA !== rr && (this._forceRGBA = rr, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(rr) {
        this._forceR8 !== rr && (this._forceR8 = rr, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(rr) {
        this._forceRG8 !== rr && (this._forceRG8 = rr, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(rr) {
        this._bypassTranscoders !== rr && (this._bypassTranscoders = rr, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const rr = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (rr.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (rr.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (rr.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (rr.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (rr.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (rr.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Cr.BC1_RGB, Cr.BC3_RGBA],
            yes: {
              transcodeFormat: Cr.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = rr, rr
      }
    };
    class Br {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Lr, tr, pr) {
        if (Array.isArray(rr)) return;
        Lr._invertVScale = !Lr.invertY;
        const Kr = Lr.zB(),
          Cr = new sr(rr, 6),
          br = qr(Cr.glInternalFormat);
        null !== br ? (Lr.format = br, Lr._useSRGBBuffer = Kr._getUseSRGBBuffer(!0, !Lr.generateMipMaps), Lr._gammaSpace = !0) : Lr.format = Cr.glInternalFormat;
        const kr = Cr.numberOfMipmapLevels > 1 && Lr.generateMipMaps;
        Kr._unpackFlipY(!0), Cr.uploadLevels(Lr, Lr.generateMipMaps), Lr.width = Cr.pixelWidth, Lr.height = Cr.pixelHeight, Kr._setCubeMapTextureParams(Lr, kr, Cr.numberOfMipmapLevels - 1), Lr.isReady = !0, Lr.onLoadedObservable.notifyObservers(Lr), Lr.onLoadedObservable.clear(), pr && pr()
      }
      loadData(rr, Lr, tr, Kr) {
        if (sr.IsValid(rr)) {
          Lr._invertVScale = !Lr.invertY;
          const pr = new sr(rr, 1),
            Kr = qr(pr.glInternalFormat);
          null !== Kr ? (Lr.format = Kr, Lr._useSRGBBuffer = Lr.zB()._getUseSRGBBuffer(!0, !Lr.generateMipMaps), Lr._gammaSpace = !0) : Lr.format = pr.glInternalFormat, tr(pr.pixelWidth, pr.pixelHeight, Lr.generateMipMaps, !0, (() => {
            pr.uploadLevels(Lr, Lr.generateMipMaps)
          }), pr.isInvalid)
        } else if (yr.IsValid(rr)) {
          new yr(Lr.zB())._uploadAsync(rr, Lr, Kr).then((() => {
            tr(Lr.width, Lr.height, Lr.generateMipMaps, !0, (() => {}), !1)
          }), (rr => {
            pr.b.Warn(`Failed to load KTX2 texture data: ${rr.message}`), tr(0, 0, !1, !1, (() => {}), !0)
          }))
        } else pr.b.Error("texture missing KTX identifier"), tr(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  55112: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr
    });
    class pr {
      constructor(rr) {
        this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
          workerPromise: Promise.resolve(rr),
          idle: !0
        })))
      }
      dispose() {
        for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
          rr.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(rr) {
        this._executeOnIdleWorker(rr) || this._pendingActions.push(rr)
      }
      _executeOnIdleWorker(rr) {
        for (const Lr of this._workerInfos)
          if (Lr.idle) return this._execute(Lr, rr), !0;
        return !1
      }
      _execute(rr, Lr) {
        rr.idle = !1, rr.workerPromise.then((tr => {
          Lr(tr, (() => {
            const Lr = this._pendingActions.shift();
            Lr ? this._execute(rr, Lr) : rr.idle = !0
          }))
        }))
      }
    }
    class sr extends pr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.DefaultOptions;
        super([]), this._maxWorkers = rr, this._createWorkerAsync = Lr, this._options = tr
      }
      push(rr) {
        if (!this._executeOnIdleWorker(rr))
          if (this._workerInfos.length < this._maxWorkers) {
            const Lr = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Lr), this._execute(Lr, rr)
          } else this._pendingActions.push(rr)
      }
      _execute(rr, Lr) {
        rr.timeoutId && (clearTimeout(rr.timeoutId), delete rr.timeoutId), super._execute(rr, ((tr, pr) => {
          Lr(tr, (() => {
            pr(), rr.idle && (rr.timeoutId = setTimeout((() => {
              rr.workerPromise.then((rr => {
                rr.terminate()
              }));
              const Lr = this._workerInfos.indexOf(rr); - 1 !== Lr && this._workerInfos.splice(Lr, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    sr.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);