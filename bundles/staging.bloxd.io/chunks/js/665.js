export const id = 665;
export const ids = [665];
export const modules = {
  56670: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      _KTXTextureLoader: () => YF
    });
    var KF = IF(41720);
    class sF {
      constructor(FF, cF) {
        if (this.data = FF, this.isInvalid = !1, !sF.IsValid(FF)) return this.isInvalid = !0, void KF.e.Error("texture missing KTX identifier");
        const IF = Uint32Array.BYTES_PER_ELEMENT,
          AF = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * IF),
          uF = 67305985 === AF.getUint32(0, !0);
        return this.glType = AF.getUint32(1 * IF, uF), this.glTypeSize = AF.getUint32(2 * IF, uF), this.glFormat = AF.getUint32(3 * IF, uF), this.glInternalFormat = AF.getUint32(4 * IF, uF), this.glBaseInternalFormat = AF.getUint32(5 * IF, uF), this.pixelWidth = AF.getUint32(6 * IF, uF), this.pixelHeight = AF.getUint32(7 * IF, uF), this.pixelDepth = AF.getUint32(8 * IF, uF), this.numberOfArrayElements = AF.getUint32(9 * IF, uF), this.numberOfFaces = AF.getUint32(10 * IF, uF), this.numberOfMipmapLevels = AF.getUint32(11 * IF, uF), this.bytesOfKeyValueData = AF.getUint32(12 * IF, uF), 0 !== this.glType ? (KF.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (KF.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (KF.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== cF ? (KF.e.Error("number of faces expected" + cF + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = sF.COMPRESSED_2D))
      }
      uploadLevels(FF, cF) {
        switch (this.loadType) {
          case sF.COMPRESSED_2D:
            this._upload2DCompressedLevels(FF, cF);
          case sF.TEX_2D:
          case sF.COMPRESSED_3D:
          case sF.TEX_3D:
        }
      }
      _upload2DCompressedLevels(FF, cF) {
        let IF = sF.HEADER_LEN + this.bytesOfKeyValueData,
          KF = this.pixelWidth,
          AF = this.pixelHeight;
        const uF = cF ? this.numberOfMipmapLevels : 1;
        for (let sF = 0; sF < uF; sF++) {
          const cF = new Int32Array(this.data.buffer, this.data.byteOffset + IF, 1)[0];
          IF += 4;
          for (let uF = 0; uF < this.numberOfFaces; uF++) {
            const iF = new Uint8Array(this.data.buffer, this.data.byteOffset + IF, cF);
            FF.gY()._uploadCompressedDataToTextureDirectly(FF, FF.format, KF, AF, iF, uF, sF), IF += cF, IF += 3 - (cF + 3) % 4
          }
          KF = Math.max(1, .5 * KF), AF = Math.max(1, .5 * AF)
        }
      }
      static IsValid(FF) {
        if (FF.byteLength >= 12) {
          const cF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
          if (171 === cF[0] && 75 === cF[1] && 84 === cF[2] && 88 === cF[3] && 32 === cF[4] && 49 === cF[5] && 49 === cF[6] && 187 === cF[7] && 13 === cF[8] && 10 === cF[9] && 26 === cF[10] && 10 === cF[11]) return !0
        }
        return !1
      }
    }
    sF.HEADER_LEN = 64, sF.COMPRESSED_2D = 0, sF.COMPRESSED_3D = 1, sF.TEX_2D = 2, sF.TEX_3D = 3;
    var AF, uF, iF, bF = IF(56678),
      oF = IF(43558);

    function rF(FF, cF) {
      const IF = cF?.jsDecoderModule || KTX2DECODER;
      FF && (FF.wasmBaseUrl && (IF.Transcoder.WasmBaseUrl = FF.wasmBaseUrl), FF.wasmUASTCToASTC && (IF.LiteTranscoder_UASTC_ASTC.WasmModuleURL = FF.wasmUASTCToASTC), FF.wasmUASTCToBC7 && (IF.LiteTranscoder_UASTC_BC7.WasmModuleURL = FF.wasmUASTCToBC7), FF.wasmUASTCToRGBA_UNORM && (IF.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = FF.wasmUASTCToRGBA_UNORM), FF.wasmUASTCToRGBA_SRGB && (IF.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = FF.wasmUASTCToRGBA_SRGB), FF.wasmUASTCToR8_UNORM && (IF.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = FF.wasmUASTCToR8_UNORM), FF.wasmUASTCToRG8_UNORM && (IF.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = FF.wasmUASTCToRG8_UNORM), FF.jsMSCTranscoder && (IF.MSCTranscoder.JSModuleURL = FF.jsMSCTranscoder), FF.wasmMSCTranscoder && (IF.MSCTranscoder.WasmModuleURL = FF.wasmMSCTranscoder), FF.wasmZSTDDecoder && (IF.ZSTDDecoder.WasmModuleURL = FF.wasmZSTDDecoder)), cF && (cF.wasmUASTCToASTC && (IF.LiteTranscoder_UASTC_ASTC.WasmBinary = cF.wasmUASTCToASTC), cF.wasmUASTCToBC7 && (IF.LiteTranscoder_UASTC_BC7.WasmBinary = cF.wasmUASTCToBC7), cF.wasmUASTCToRGBA_UNORM && (IF.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = cF.wasmUASTCToRGBA_UNORM), cF.wasmUASTCToRGBA_SRGB && (IF.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = cF.wasmUASTCToRGBA_SRGB), cF.wasmUASTCToR8_UNORM && (IF.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = cF.wasmUASTCToR8_UNORM), cF.wasmUASTCToRG8_UNORM && (IF.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = cF.wasmUASTCToRG8_UNORM), cF.jsMSCTranscoder && (IF.MSCTranscoder.JSModule = cF.jsMSCTranscoder), cF.wasmMSCTranscoder && (IF.MSCTranscoder.WasmBinary = cF.wasmMSCTranscoder), cF.wasmZSTDDecoder && (IF.ZSTDDecoder.WasmBinary = cF.wasmZSTDDecoder))
    }

    function GF(FF) {
      let cF;
      "undefined" === typeof FF && "undefined" !== typeof KTX2DECODER && (FF = KTX2DECODER), onmessage = IF => {
        if (IF.data) switch (IF.data.action) {
          case "init": {
            const KF = IF.data.urls;
            KF && (KF.jsDecoderModule && "undefined" === typeof FF && (importScripts(KF.jsDecoderModule), FF = KTX2DECODER), rF(KF)), IF.data.wasmBinaries && rF(void 0, {
              ...IF.data.wasmBinaries,
              jsDecoderModule: FF
            }), cF = new FF.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            FF.KTX2Decoder.DefaultDecoderOptions = IF.data.options;
            break;
          case "decode":
            cF.decode(IF.data.data, IF.data.caps, IF.data.options).then((FF => {
              const cF = [];
              for (let IF = 0; IF < FF.mipmaps.length; ++IF) {
                const KF = FF.mipmaps[IF];
                KF && KF.data && cF.push(KF.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: FF
              }, cF)
            })).catch((FF => {
              postMessage({
                action: "decoded",
                success: !1,
                FG: FF
              })
            }))
        }
      }
    }! function(FF) {
      FF[FF.ETC1S = 0] = "ETC1S", FF[FF.UASTC4x4 = 1] = "UASTC4x4", FF[FF.RGBA32 = 2] = "RGBA32"
    }(AF || (AF = {})),
    function(FF) {
      FF[FF.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", FF[FF.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", FF[FF.BC7_RGBA = 1] = "BC7_RGBA", FF[FF.BC3_RGBA = 2] = "BC3_RGBA", FF[FF.BC1_RGB = 3] = "BC1_RGB", FF[FF.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", FF[FF.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", FF[FF.ETC2_RGBA = 6] = "ETC2_RGBA", FF[FF.ETC1_RGB = 7] = "ETC1_RGB", FF[FF.RGBA32 = 8] = "RGBA32", FF[FF.R8 = 9] = "R8", FF[FF.RG8 = 10] = "RG8"
    }(uF || (uF = {})),
    function(FF) {
      FF[FF.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", FF[FF.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", FF[FF.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", FF[FF.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", FF[FF.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", FF[FF.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", FF[FF.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", FF[FF.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", FF[FF.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", FF[FF.RGBA8Format = 32856] = "RGBA8Format", FF[FF.R8Format = 33321] = "R8Format", FF[FF.RG8Format = 33323] = "RG8Format"
    }(iF || (iF = {}));
    class kF {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(FF) {
        if (kF._WorkerPoolPromise || kF._DecoderModulePromise) return;
        const cF = {
          wasmBaseUrl: oF.l.ScriptBaseUrl,
          jsDecoderModule: oF.l.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: oF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: oF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: oF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: oF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: oF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: oF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: oF.l.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: oF.l.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: oF.l.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        FF && "function" === typeof Worker && "undefined" !== typeof URL ? kF._WorkerPoolPromise = new Promise((IF => {
          const KF = `${rF}(${GF})()`,
            sF = URL.createObjectURL(new Blob([KF], {
              type: "application/javascript"
            }));
          IF(new bF.b(FF, (async () => await async function(FF, cF, IF) {
            return await new Promise(((KF, sF) => {
              const AF = cF => {
                  FF.removeEventListener("error", AF), FF.removeEventListener("message", uF), sF(cF)
                },
                uF = cF => {
                  "init" === cF.data.action && (FF.removeEventListener("error", AF), FF.removeEventListener("message", uF), KF(FF))
                };
              FF.addEventListener("error", AF), FF.addEventListener("message", uF), FF.postMessage({
                action: "init",
                urls: IF,
                wasmBinaries: cF
              })
            }))
          }(new Worker(sF), void 0, cF))))
        })) : "undefined" === typeof kF._KTX2DecoderModule ? kF._DecoderModulePromise = oF.l.LoadBabylonScriptAsync(cF.jsDecoderModule).then((() => (kF._KTX2DecoderModule = KTX2DECODER, kF._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, kF._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, rF(cF, kF._KTX2DecoderModule), new kF._KTX2DecoderModule.KTX2Decoder))) : (kF._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, kF._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, kF._DecoderModulePromise = Promise.resolve(new kF._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kF.DefaultNumWorkers;
        this._engine = FF;
        const IF = "object" === typeof cF && cF.workerPool || kF.WorkerPool;
        if (IF) kF._WorkerPoolPromise = Promise.resolve(IF);
        else {
          "object" === typeof cF ? kF._KTX2DecoderModule = cF?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (kF._KTX2DecoderModule = KTX2DECODER);
          const FF = "number" === typeof cF ? cF : cF.numWorkers ?? kF.DefaultNumWorkers;
          kF._Initialize(FF)
        }
      }
      async _uploadAsync(FF, cF, IF) {
        const KF = await this._decodeAsync(FF, IF);
        this._createTexture(KF, cF, IF)
      }
      async _decodeAsync(FF, cF) {
        const IF = this._engine.getCaps(),
          KF = {
            astc: !!IF.astc,
            bptc: !!IF.bptc,
            s3tc: !!IF.s3tc,
            pvrtc: !!IF.pvrtc,
            etc2: !!IF.etc2,
            etc1: !!IF.etc1
          };
        if (kF._WorkerPoolPromise) {
          const IF = await kF._WorkerPoolPromise;
          return await new Promise(((sF, AF) => {
            IF.push(((IF, uF) => {
              const iF = FF => {
                  IF.removeEventListener("error", iF), IF.removeEventListener("message", bF), AF(FF), uF()
                },
                bF = FF => {
                  "decoded" === FF.data.action && (IF.removeEventListener("error", iF), IF.removeEventListener("message", bF), FF.data.success ? sF(FF.data.decodedData) : AF({
                    message: FF.data.FG
                  }), uF())
                };
              IF.addEventListener("error", iF), IF.addEventListener("message", bF), IF.postMessage({
                action: "setDefaultDecoderOptions",
                options: kF.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const oF = new Uint8Array(FF.byteLength);
              oF.set(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength)), IF.postMessage({
                action: "decode",
                data: oF,
                caps: KF,
                options: cF
              }, [oF.buffer])
            }))
          }))
        }
        if (kF._DecoderModulePromise) {
          const KF = await kF._DecoderModulePromise;
          return kF.DefaultDecoderOptions.isDirty && (kF._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = kF.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((sF, AF) => {
            KF.decode(FF, IF, cF).then((FF => {
              sF(FF)
            })).catch((FF => {
              AF({
                message: FF
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(FF, cF, IF) {
        if ((FF.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, cF), IF && (IF.transcodedFormat = FF.transcodedFormat, IF.isInGammaSpace = FF.isInGammaSpace, IF.hasAlpha = FF.hasAlpha, IF.transcoderName = FF.transcoderName);
        let KF = !0;
        switch (FF.transcodedFormat) {
          case 32856:
            cF.type = 0, cF.format = 5;
            break;
          case 33321:
            cF.type = 0, cF.format = 6;
            break;
          case 33323:
            cF.type = 0, cF.format = 7;
            break;
          default:
            cF.format = FF.transcodedFormat, KF = !1
        }
        if (cF._gammaSpace = FF.isInGammaSpace, cF.generateMipMaps = FF.mipmaps.length > 1, cF.width = FF.mipmaps[0].width, cF.height = FF.mipmaps[0].height, FF.errors) throw new Error("KTX2 container - could not transcode the data. " + FF.errors);
        for (let sF = 0; sF < FF.mipmaps.length; ++sF) {
          const IF = FF.mipmaps[sF];
          if (!IF || !IF.data) throw new Error("KTX2 container - could not transcode one of the image");
          KF ? (cF.width = IF.width, cF.height = IF.height, this._engine._uploadDataToTextureDirectly(cF, IF.data, 0, sF, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(cF, FF.transcodedFormat, IF.width, IF.height, IF.data, 0, sF)
        }
        cF._extension = ".ktx2", cF.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(FF) {
        if (FF.byteLength >= 12) {
          const cF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
          if (171 === cF[0] && 75 === cF[1] && 84 === cF[2] && 88 === cF[3] && 32 === cF[4] && 50 === cF[5] && 48 === cF[6] && 187 === cF[7] && 13 === cF[8] && 10 === cF[9] && 26 === cF[10] && 10 === cF[11]) return !0
        }
        return !1
      }
    }

    function QF(FF) {
      switch (FF) {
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
    kF.URLConfig = {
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
    }, kF.DefaultNumWorkers = kF.GetDefaultNumWorkers(), kF.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(FF) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== FF && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = FF, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(FF) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== FF && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = FF, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(FF) {
        this._forceRGBA !== FF && (this._forceRGBA = FF, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(FF) {
        this._forceR8 !== FF && (this._forceR8 = FF, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(FF) {
        this._forceRG8 !== FF && (this._forceRG8 = FF, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(FF) {
        this._bypassTranscoders !== FF && (this._bypassTranscoders = FF, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const FF = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (FF.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (FF.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (FF.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (FF.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (FF.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (FF.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [uF.BC1_RGB, uF.BC3_RGBA],
            yes: {
              transcodeFormat: uF.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = FF, FF
      }
    };
    class YF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, cF, IF, KF) {
        if (Array.isArray(FF)) return;
        cF._invertVScale = !cF.invertY;
        const AF = cF.gY(),
          uF = new sF(FF, 6),
          iF = QF(uF.glInternalFormat);
        null !== iF ? (cF.format = iF, cF._useSRGBBuffer = AF._getUseSRGBBuffer(!0, !cF.generateMipMaps), cF._gammaSpace = !0) : cF.format = uF.glInternalFormat;
        const bF = uF.numberOfMipmapLevels > 1 && cF.generateMipMaps;
        AF._unpackFlipY(!0), uF.uploadLevels(cF, cF.generateMipMaps), cF.width = uF.pixelWidth, cF.height = uF.pixelHeight, AF._setCubeMapTextureParams(cF, bF, uF.numberOfMipmapLevels - 1), cF.isReady = !0, cF.onLoadedObservable.notifyObservers(cF), cF.onLoadedObservable.clear(), KF && KF()
      }
      loadData(FF, cF, IF, AF) {
        if (sF.IsValid(FF)) {
          cF._invertVScale = !cF.invertY;
          const KF = new sF(FF, 1),
            AF = QF(KF.glInternalFormat);
          null !== AF ? (cF.format = AF, cF._useSRGBBuffer = cF.gY()._getUseSRGBBuffer(!0, !cF.generateMipMaps), cF._gammaSpace = !0) : cF.format = KF.glInternalFormat, IF(KF.pixelWidth, KF.pixelHeight, cF.generateMipMaps, !0, (() => {
            KF.uploadLevels(cF, cF.generateMipMaps)
          }), KF.isInvalid)
        } else if (kF.IsValid(FF)) {
          new kF(cF.gY())._uploadAsync(FF, cF, AF).then((() => {
            IF(cF.width, cF.height, cF.generateMipMaps, !0, (() => {}), !1)
          }), (FF => {
            KF.e.Warn(`Failed to load KTX2 texture data: ${FF.message}`), IF(0, 0, !1, !1, (() => {}), !0)
          }))
        } else KF.e.Error("texture missing KTX identifier"), IF(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  56678: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    class KF {
      constructor(FF) {
        this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
          workerPromise: Promise.resolve(FF),
          idle: !0
        })))
      }
      dispose() {
        for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
          FF.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(FF) {
        this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
      }
      _executeOnIdleWorker(FF) {
        for (const cF of this._workerInfos)
          if (cF.idle) return this._execute(cF, FF), !0;
        return !1
      }
      _execute(FF, cF) {
        FF.idle = !1, FF.workerPromise.then((IF => {
          cF(IF, (() => {
            const cF = this._pendingActions.shift();
            cF ? this._execute(FF, cF) : FF.idle = !0
          }))
        }))
      }
    }
    class sF extends KF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF.DefaultOptions;
        super([]), this._maxWorkers = FF, this._createWorkerAsync = cF, this._options = IF
      }
      push(FF) {
        if (!this._executeOnIdleWorker(FF))
          if (this._workerInfos.length < this._maxWorkers) {
            const cF = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(cF), this._execute(cF, FF)
          } else this._pendingActions.push(FF)
      }
      _execute(FF, cF) {
        FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((IF, KF) => {
          cF(IF, (() => {
            KF(), FF.idle && (FF.timeoutId = setTimeout((() => {
              FF.workerPromise.then((FF => {
                FF.terminate()
              }));
              const cF = this._workerInfos.indexOf(FF); - 1 !== cF && this._workerInfos.splice(cF, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    sF.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);