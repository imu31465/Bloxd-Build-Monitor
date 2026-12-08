export const id = 675;
export const ids = [675];
export const modules = {
  57906: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _KTXTextureLoader: () => yP
    });
    var AP = RP(42702);
    class fP {
      constructor(PP, JP) {
        if (this.data = PP, this.isInvalid = !1, !fP.IsValid(PP)) return this.isInvalid = !0, void AP.e.Error("texture missing KTX identifier");
        const RP = Uint32Array.BYTES_PER_ELEMENT,
          sP = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * RP),
          SP = 67305985 === sP.getUint32(0, !0);
        return this.glType = sP.getUint32(1 * RP, SP), this.glTypeSize = sP.getUint32(2 * RP, SP), this.glFormat = sP.getUint32(3 * RP, SP), this.glInternalFormat = sP.getUint32(4 * RP, SP), this.glBaseInternalFormat = sP.getUint32(5 * RP, SP), this.pixelWidth = sP.getUint32(6 * RP, SP), this.pixelHeight = sP.getUint32(7 * RP, SP), this.pixelDepth = sP.getUint32(8 * RP, SP), this.numberOfArrayElements = sP.getUint32(9 * RP, SP), this.numberOfFaces = sP.getUint32(10 * RP, SP), this.numberOfMipmapLevels = sP.getUint32(11 * RP, SP), this.bytesOfKeyValueData = sP.getUint32(12 * RP, SP), 0 !== this.glType ? (AP.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (AP.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (AP.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== JP ? (AP.e.Error("number of faces expected" + JP + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = fP.COMPRESSED_2D))
      }
      uploadLevels(PP, JP) {
        switch (this.loadType) {
          case fP.COMPRESSED_2D:
            this._upload2DCompressedLevels(PP, JP);
          case fP.TEX_2D:
          case fP.COMPRESSED_3D:
          case fP.TEX_3D:
        }
      }
      _upload2DCompressedLevels(PP, JP) {
        let RP = fP.HEADER_LEN + this.bytesOfKeyValueData,
          AP = this.pixelWidth,
          sP = this.pixelHeight;
        const SP = JP ? this.numberOfMipmapLevels : 1;
        for (let fP = 0; fP < SP; fP++) {
          const JP = new Int32Array(this.data.buffer, this.data.byteOffset + RP, 1)[0];
          RP += 4;
          for (let SP = 0; SP < this.numberOfFaces; SP++) {
            const GP = new Uint8Array(this.data.buffer, this.data.byteOffset + RP, JP);
            PP.Ky()._uploadCompressedDataToTextureDirectly(PP, PP.format, AP, sP, GP, SP, fP), RP += JP, RP += 3 - (JP + 3) % 4
          }
          AP = Math.max(1, .5 * AP), sP = Math.max(1, .5 * sP)
        }
      }
      static IsValid(PP) {
        if (PP.byteLength >= 12) {
          const JP = new Uint8Array(PP.buffer, PP.byteOffset, 12);
          if (171 === JP[0] && 75 === JP[1] && 84 === JP[2] && 88 === JP[3] && 32 === JP[4] && 49 === JP[5] && 49 === JP[6] && 187 === JP[7] && 13 === JP[8] && 10 === JP[9] && 26 === JP[10] && 10 === JP[11]) return !0
        }
        return !1
      }
    }
    fP.HEADER_LEN = 64, fP.COMPRESSED_2D = 0, fP.COMPRESSED_3D = 1, fP.TEX_2D = 2, fP.TEX_3D = 3;
    var sP, SP, GP, lP = RP(57909),
      wP = RP(44651);

    function IP(PP, JP) {
      const RP = JP?.jsDecoderModule || KTX2DECODER;
      PP && (PP.wasmBaseUrl && (RP.Transcoder.WasmBaseUrl = PP.wasmBaseUrl), PP.wasmUASTCToASTC && (RP.LiteTranscoder_UASTC_ASTC.WasmModuleURL = PP.wasmUASTCToASTC), PP.wasmUASTCToBC7 && (RP.LiteTranscoder_UASTC_BC7.WasmModuleURL = PP.wasmUASTCToBC7), PP.wasmUASTCToRGBA_UNORM && (RP.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = PP.wasmUASTCToRGBA_UNORM), PP.wasmUASTCToRGBA_SRGB && (RP.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = PP.wasmUASTCToRGBA_SRGB), PP.wasmUASTCToR8_UNORM && (RP.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = PP.wasmUASTCToR8_UNORM), PP.wasmUASTCToRG8_UNORM && (RP.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = PP.wasmUASTCToRG8_UNORM), PP.jsMSCTranscoder && (RP.MSCTranscoder.JSModuleURL = PP.jsMSCTranscoder), PP.wasmMSCTranscoder && (RP.MSCTranscoder.WasmModuleURL = PP.wasmMSCTranscoder), PP.wasmZSTDDecoder && (RP.ZSTDDecoder.WasmModuleURL = PP.wasmZSTDDecoder)), JP && (JP.wasmUASTCToASTC && (RP.LiteTranscoder_UASTC_ASTC.WasmBinary = JP.wasmUASTCToASTC), JP.wasmUASTCToBC7 && (RP.LiteTranscoder_UASTC_BC7.WasmBinary = JP.wasmUASTCToBC7), JP.wasmUASTCToRGBA_UNORM && (RP.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = JP.wasmUASTCToRGBA_UNORM), JP.wasmUASTCToRGBA_SRGB && (RP.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = JP.wasmUASTCToRGBA_SRGB), JP.wasmUASTCToR8_UNORM && (RP.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = JP.wasmUASTCToR8_UNORM), JP.wasmUASTCToRG8_UNORM && (RP.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = JP.wasmUASTCToRG8_UNORM), JP.jsMSCTranscoder && (RP.MSCTranscoder.JSModule = JP.jsMSCTranscoder), JP.wasmMSCTranscoder && (RP.MSCTranscoder.WasmBinary = JP.wasmMSCTranscoder), JP.wasmZSTDDecoder && (RP.ZSTDDecoder.WasmBinary = JP.wasmZSTDDecoder))
    }

    function gP(PP) {
      let JP;
      "undefined" === typeof PP && "undefined" !== typeof KTX2DECODER && (PP = KTX2DECODER), onmessage = RP => {
        if (RP.data) switch (RP.data.action) {
          case "init": {
            const AP = RP.data.urls;
            AP && (AP.jsDecoderModule && "undefined" === typeof PP && (importScripts(AP.jsDecoderModule), PP = KTX2DECODER), IP(AP)), RP.data.wasmBinaries && IP(void 0, {
              ...RP.data.wasmBinaries,
              jsDecoderModule: PP
            }), JP = new PP.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            PP.KTX2Decoder.DefaultDecoderOptions = RP.data.options;
            break;
          case "decode":
            JP.decode(RP.data.data, RP.data.caps, RP.data.options).then((PP => {
              const JP = [];
              for (let RP = 0; RP < PP.mipmaps.length; ++RP) {
                const AP = PP.mipmaps[RP];
                AP && AP.data && JP.push(AP.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: PP
              }, JP)
            })).catch((PP => {
              postMessage({
                action: "decoded",
                success: !1,
                GI: PP
              })
            }))
        }
      }
    }! function(PP) {
      PP[PP.ETC1S = 0] = "ETC1S", PP[PP.UASTC4x4 = 1] = "UASTC4x4", PP[PP.RGBA32 = 2] = "RGBA32"
    }(sP || (sP = {})),
    function(PP) {
      PP[PP.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", PP[PP.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", PP[PP.BC7_RGBA = 1] = "BC7_RGBA", PP[PP.BC3_RGBA = 2] = "BC3_RGBA", PP[PP.BC1_RGB = 3] = "BC1_RGB", PP[PP.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", PP[PP.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", PP[PP.ETC2_RGBA = 6] = "ETC2_RGBA", PP[PP.ETC1_RGB = 7] = "ETC1_RGB", PP[PP.RGBA32 = 8] = "RGBA32", PP[PP.R8 = 9] = "R8", PP[PP.RG8 = 10] = "RG8"
    }(SP || (SP = {})),
    function(PP) {
      PP[PP.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", PP[PP.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", PP[PP.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", PP[PP.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", PP[PP.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", PP[PP.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", PP[PP.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", PP[PP.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", PP[PP.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", PP[PP.RGBA8Format = 32856] = "RGBA8Format", PP[PP.R8Format = 33321] = "R8Format", PP[PP.RG8Format = 33323] = "RG8Format"
    }(GP || (GP = {}));
    class jP {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(PP) {
        if (jP._WorkerPoolPromise || jP._DecoderModulePromise) return;
        const JP = {
          wasmBaseUrl: wP.e.ScriptBaseUrl,
          jsDecoderModule: wP.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: wP.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: wP.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: wP.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: wP.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        PP && "function" === typeof Worker && "undefined" !== typeof URL ? jP._WorkerPoolPromise = new Promise((RP => {
          const AP = `${IP}(${gP})()`,
            fP = URL.createObjectURL(new Blob([AP], {
              type: "application/javascript"
            }));
          RP(new lP.d(PP, (async () => await async function(PP, JP, RP) {
            return await new Promise(((AP, fP) => {
              const sP = JP => {
                  PP.removeEventListener("error", sP), PP.removeEventListener("message", SP), fP(JP)
                },
                SP = JP => {
                  "init" === JP.data.action && (PP.removeEventListener("error", sP), PP.removeEventListener("message", SP), AP(PP))
                };
              PP.addEventListener("error", sP), PP.addEventListener("message", SP), PP.postMessage({
                action: "init",
                urls: RP,
                wasmBinaries: JP
              })
            }))
          }(new Worker(fP), void 0, JP))))
        })) : "undefined" === typeof jP._KTX2DecoderModule ? jP._DecoderModulePromise = wP.e.LoadBabylonScriptAsync(JP.jsDecoderModule).then((() => (jP._KTX2DecoderModule = KTX2DECODER, jP._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, jP._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, IP(JP, jP._KTX2DecoderModule), new jP._KTX2DecoderModule.KTX2Decoder))) : (jP._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, jP._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, jP._DecoderModulePromise = Promise.resolve(new jP._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP.DefaultNumWorkers;
        this._engine = PP;
        const RP = "object" === typeof JP && JP.workerPool || jP.WorkerPool;
        if (RP) jP._WorkerPoolPromise = Promise.resolve(RP);
        else {
          "object" === typeof JP ? jP._KTX2DecoderModule = JP?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (jP._KTX2DecoderModule = KTX2DECODER);
          const PP = "number" === typeof JP ? JP : JP.numWorkers ?? jP.DefaultNumWorkers;
          jP._Initialize(PP)
        }
      }
      async _uploadAsync(PP, JP, RP) {
        const AP = await this._decodeAsync(PP, RP);
        this._createTexture(AP, JP, RP)
      }
      async _decodeAsync(PP, JP) {
        const RP = this._engine.getCaps(),
          AP = {
            astc: !!RP.astc,
            bptc: !!RP.bptc,
            s3tc: !!RP.s3tc,
            pvrtc: !!RP.pvrtc,
            etc2: !!RP.etc2,
            etc1: !!RP.etc1
          };
        if (jP._WorkerPoolPromise) {
          const RP = await jP._WorkerPoolPromise;
          return await new Promise(((fP, sP) => {
            RP.push(((RP, SP) => {
              const GP = PP => {
                  RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), sP(PP), SP()
                },
                lP = PP => {
                  "decoded" === PP.data.action && (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), PP.data.success ? fP(PP.data.decodedData) : sP({
                    message: PP.data.GI
                  }), SP())
                };
              RP.addEventListener("error", GP), RP.addEventListener("message", lP), RP.postMessage({
                action: "setDefaultDecoderOptions",
                options: jP.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const wP = new Uint8Array(PP.byteLength);
              wP.set(new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength)), RP.postMessage({
                action: "decode",
                data: wP,
                caps: AP,
                options: JP
              }, [wP.buffer])
            }))
          }))
        }
        if (jP._DecoderModulePromise) {
          const AP = await jP._DecoderModulePromise;
          return jP.DefaultDecoderOptions.isDirty && (jP._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = jP.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((fP, sP) => {
            AP.decode(PP, RP, JP).then((PP => {
              fP(PP)
            })).catch((PP => {
              sP({
                message: PP
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(PP, JP, RP) {
        if ((PP.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, JP), RP && (RP.transcodedFormat = PP.transcodedFormat, RP.isInGammaSpace = PP.isInGammaSpace, RP.hasAlpha = PP.hasAlpha, RP.transcoderName = PP.transcoderName);
        let AP = !0;
        switch (PP.transcodedFormat) {
          case 32856:
            JP.type = 0, JP.format = 5;
            break;
          case 33321:
            JP.type = 0, JP.format = 6;
            break;
          case 33323:
            JP.type = 0, JP.format = 7;
            break;
          default:
            JP.format = PP.transcodedFormat, AP = !1
        }
        if (JP._gammaSpace = PP.isInGammaSpace, JP.generateMipMaps = PP.mipmaps.length > 1, JP.width = PP.mipmaps[0].width, JP.height = PP.mipmaps[0].height, PP.errors) throw new Error("KTX2 container - could not transcode the data. " + PP.errors);
        for (let fP = 0; fP < PP.mipmaps.length; ++fP) {
          const RP = PP.mipmaps[fP];
          if (!RP || !RP.data) throw new Error("KTX2 container - could not transcode one of the image");
          AP ? (JP.width = RP.width, JP.height = RP.height, this._engine._uploadDataToTextureDirectly(JP, RP.data, 0, fP, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JP, PP.transcodedFormat, RP.width, RP.height, RP.data, 0, fP)
        }
        JP._extension = ".ktx2", JP.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(PP) {
        if (PP.byteLength >= 12) {
          const JP = new Uint8Array(PP.buffer, PP.byteOffset, 12);
          if (171 === JP[0] && 75 === JP[1] && 84 === JP[2] && 88 === JP[3] && 32 === JP[4] && 50 === JP[5] && 48 === JP[6] && 187 === JP[7] && 13 === JP[8] && 10 === JP[9] && 26 === JP[10] && 10 === JP[11]) return !0
        }
        return !1
      }
    }

    function vP(PP) {
      switch (PP) {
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
    jP.URLConfig = {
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
    }, jP.DefaultNumWorkers = jP.GetDefaultNumWorkers(), jP.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(PP) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== PP && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = PP, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(PP) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== PP && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = PP, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(PP) {
        this._forceRGBA !== PP && (this._forceRGBA = PP, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(PP) {
        this._forceR8 !== PP && (this._forceR8 = PP, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(PP) {
        this._forceRG8 !== PP && (this._forceRG8 = PP, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(PP) {
        this._bypassTranscoders !== PP && (this._bypassTranscoders = PP, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const PP = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (PP.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (PP.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (PP.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (PP.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (PP.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (PP.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [SP.BC1_RGB, SP.BC3_RGBA],
            yes: {
              transcodeFormat: SP.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = PP, PP
      }
    };
    class yP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(PP, JP, RP, AP) {
        if (Array.isArray(PP)) return;
        JP._invertVScale = !JP.invertY;
        const sP = JP.Ky(),
          SP = new fP(PP, 6),
          GP = vP(SP.glInternalFormat);
        null !== GP ? (JP.format = GP, JP._useSRGBBuffer = sP._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = SP.glInternalFormat;
        const lP = SP.numberOfMipmapLevels > 1 && JP.generateMipMaps;
        sP._unpackFlipY(!0), SP.uploadLevels(JP, JP.generateMipMaps), JP.width = SP.pixelWidth, JP.height = SP.pixelHeight, sP._setCubeMapTextureParams(JP, lP, SP.numberOfMipmapLevels - 1), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), AP && AP()
      }
      loadData(PP, JP, RP, sP) {
        if (fP.IsValid(PP)) {
          JP._invertVScale = !JP.invertY;
          const AP = new fP(PP, 1),
            sP = vP(AP.glInternalFormat);
          null !== sP ? (JP.format = sP, JP._useSRGBBuffer = JP.Ky()._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = AP.glInternalFormat, RP(AP.pixelWidth, AP.pixelHeight, JP.generateMipMaps, !0, (() => {
            AP.uploadLevels(JP, JP.generateMipMaps)
          }), AP.isInvalid)
        } else if (jP.IsValid(PP)) {
          new jP(JP.Ky())._uploadAsync(PP, JP, sP).then((() => {
            RP(JP.width, JP.height, JP.generateMipMaps, !0, (() => {}), !1)
          }), (PP => {
            AP.e.Warn(`Failed to load KTX2 texture data: ${PP.message}`), RP(0, 0, !1, !1, (() => {}), !0)
          }))
        } else AP.e.Error("texture missing KTX identifier"), RP(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  57909: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    class AP {
      constructor(PP) {
        this._pendingActions = new Array, this._workerInfos = PP.map((PP => ({
          workerPromise: Promise.resolve(PP),
          idle: !0
        })))
      }
      dispose() {
        for (const PP of this._workerInfos) PP.workerPromise.then((PP => {
          PP.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(PP) {
        this._executeOnIdleWorker(PP) || this._pendingActions.push(PP)
      }
      _executeOnIdleWorker(PP) {
        for (const JP of this._workerInfos)
          if (JP.idle) return this._execute(JP, PP), !0;
        return !1
      }
      _execute(PP, JP) {
        PP.idle = !1, PP.workerPromise.then((RP => {
          JP(RP, (() => {
            const JP = this._pendingActions.shift();
            JP ? this._execute(PP, JP) : PP.idle = !0
          }))
        }))
      }
    }
    class fP extends AP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.DefaultOptions;
        super([]), this._maxWorkers = PP, this._createWorkerAsync = JP, this._options = RP
      }
      push(PP) {
        if (!this._executeOnIdleWorker(PP))
          if (this._workerInfos.length < this._maxWorkers) {
            const JP = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(JP), this._execute(JP, PP)
          } else this._pendingActions.push(PP)
      }
      _execute(PP, JP) {
        PP.timeoutId && (clearTimeout(PP.timeoutId), delete PP.timeoutId), super._execute(PP, ((RP, AP) => {
          JP(RP, (() => {
            AP(), PP.idle && (PP.timeoutId = setTimeout((() => {
              PP.workerPromise.then((PP => {
                PP.terminate()
              }));
              const JP = this._workerInfos.indexOf(PP); - 1 !== JP && this._workerInfos.splice(JP, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    fP.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);