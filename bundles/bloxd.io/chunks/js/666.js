export const id = 666;
export const ids = [666];
export const modules = {
  56904: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      _KTXTextureLoader: () => xU
    });
    var tU = FU(42047);
    class aU {
      constructor(UU, uU) {
        if (this.data = UU, this.isInvalid = !1, !aU.IsValid(UU)) return this.isInvalid = !0, void tU.c.Error("texture missing KTX identifier");
        const FU = Uint32Array.BYTES_PER_ELEMENT,
          gU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FU),
          pU = 67305985 === gU.getUint32(0, !0);
        return this.glType = gU.getUint32(1 * FU, pU), this.glTypeSize = gU.getUint32(2 * FU, pU), this.glFormat = gU.getUint32(3 * FU, pU), this.glInternalFormat = gU.getUint32(4 * FU, pU), this.glBaseInternalFormat = gU.getUint32(5 * FU, pU), this.pixelWidth = gU.getUint32(6 * FU, pU), this.pixelHeight = gU.getUint32(7 * FU, pU), this.pixelDepth = gU.getUint32(8 * FU, pU), this.numberOfArrayElements = gU.getUint32(9 * FU, pU), this.numberOfFaces = gU.getUint32(10 * FU, pU), this.numberOfMipmapLevels = gU.getUint32(11 * FU, pU), this.bytesOfKeyValueData = gU.getUint32(12 * FU, pU), 0 !== this.glType ? (tU.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (tU.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (tU.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== uU ? (tU.c.Error("number of faces expected" + uU + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = aU.COMPRESSED_2D))
      }
      uploadLevels(UU, uU) {
        switch (this.loadType) {
          case aU.COMPRESSED_2D:
            this._upload2DCompressedLevels(UU, uU);
          case aU.TEX_2D:
          case aU.COMPRESSED_3D:
          case aU.TEX_3D:
        }
      }
      _upload2DCompressedLevels(UU, uU) {
        let FU = aU.HEADER_LEN + this.bytesOfKeyValueData,
          tU = this.pixelWidth,
          gU = this.pixelHeight;
        const pU = uU ? this.numberOfMipmapLevels : 1;
        for (let aU = 0; aU < pU; aU++) {
          const uU = new Int32Array(this.data.buffer, this.data.byteOffset + FU, 1)[0];
          FU += 4;
          for (let pU = 0; pU < this.numberOfFaces; pU++) {
            const nU = new Uint8Array(this.data.buffer, this.data.byteOffset + FU, uU);
            UU.uL()._uploadCompressedDataToTextureDirectly(UU, UU.format, tU, gU, nU, pU, aU), FU += uU, FU += 3 - (uU + 3) % 4
          }
          tU = Math.max(1, .5 * tU), gU = Math.max(1, .5 * gU)
        }
      }
      static IsValid(UU) {
        if (UU.byteLength >= 12) {
          const uU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
          if (171 === uU[0] && 75 === uU[1] && 84 === uU[2] && 88 === uU[3] && 32 === uU[4] && 49 === uU[5] && 49 === uU[6] && 187 === uU[7] && 13 === uU[8] && 10 === uU[9] && 26 === uU[10] && 10 === uU[11]) return !0
        }
        return !1
      }
    }
    aU.HEADER_LEN = 64, aU.COMPRESSED_2D = 0, aU.COMPRESSED_3D = 1, aU.TEX_2D = 2, aU.TEX_3D = 3;
    var gU, pU, nU, NU = FU(56909),
      dU = FU(43859);

    function AU(UU, uU) {
      const FU = uU?.jsDecoderModule || KTX2DECODER;
      UU && (UU.wasmBaseUrl && (FU.Transcoder.WasmBaseUrl = UU.wasmBaseUrl), UU.wasmUASTCToASTC && (FU.LiteTranscoder_UASTC_ASTC.WasmModuleURL = UU.wasmUASTCToASTC), UU.wasmUASTCToBC7 && (FU.LiteTranscoder_UASTC_BC7.WasmModuleURL = UU.wasmUASTCToBC7), UU.wasmUASTCToRGBA_UNORM && (FU.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = UU.wasmUASTCToRGBA_UNORM), UU.wasmUASTCToRGBA_SRGB && (FU.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = UU.wasmUASTCToRGBA_SRGB), UU.wasmUASTCToR8_UNORM && (FU.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = UU.wasmUASTCToR8_UNORM), UU.wasmUASTCToRG8_UNORM && (FU.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = UU.wasmUASTCToRG8_UNORM), UU.jsMSCTranscoder && (FU.MSCTranscoder.JSModuleURL = UU.jsMSCTranscoder), UU.wasmMSCTranscoder && (FU.MSCTranscoder.WasmModuleURL = UU.wasmMSCTranscoder), UU.wasmZSTDDecoder && (FU.ZSTDDecoder.WasmModuleURL = UU.wasmZSTDDecoder)), uU && (uU.wasmUASTCToASTC && (FU.LiteTranscoder_UASTC_ASTC.WasmBinary = uU.wasmUASTCToASTC), uU.wasmUASTCToBC7 && (FU.LiteTranscoder_UASTC_BC7.WasmBinary = uU.wasmUASTCToBC7), uU.wasmUASTCToRGBA_UNORM && (FU.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = uU.wasmUASTCToRGBA_UNORM), uU.wasmUASTCToRGBA_SRGB && (FU.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = uU.wasmUASTCToRGBA_SRGB), uU.wasmUASTCToR8_UNORM && (FU.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = uU.wasmUASTCToR8_UNORM), uU.wasmUASTCToRG8_UNORM && (FU.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = uU.wasmUASTCToRG8_UNORM), uU.jsMSCTranscoder && (FU.MSCTranscoder.JSModule = uU.jsMSCTranscoder), uU.wasmMSCTranscoder && (FU.MSCTranscoder.WasmBinary = uU.wasmMSCTranscoder), uU.wasmZSTDDecoder && (FU.ZSTDDecoder.WasmBinary = uU.wasmZSTDDecoder))
    }

    function oU(UU) {
      let uU;
      "undefined" === typeof UU && "undefined" !== typeof KTX2DECODER && (UU = KTX2DECODER), onmessage = FU => {
        if (FU.data) switch (FU.data.action) {
          case "init": {
            const tU = FU.data.urls;
            tU && (tU.jsDecoderModule && "undefined" === typeof UU && (importScripts(tU.jsDecoderModule), UU = KTX2DECODER), AU(tU)), FU.data.wasmBinaries && AU(void 0, {
              ...FU.data.wasmBinaries,
              jsDecoderModule: UU
            }), uU = new UU.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            UU.KTX2Decoder.DefaultDecoderOptions = FU.data.options;
            break;
          case "decode":
            uU.decode(FU.data.data, FU.data.caps, FU.data.options).then((UU => {
              const uU = [];
              for (let FU = 0; FU < UU.mipmaps.length; ++FU) {
                const tU = UU.mipmaps[FU];
                tU && tU.data && uU.push(tU.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: UU
              }, uU)
            })).catch((UU => {
              postMessage({
                action: "decoded",
                success: !1,
                QN: UU
              })
            }))
        }
      }
    }! function(UU) {
      UU[UU.ETC1S = 0] = "ETC1S", UU[UU.UASTC4x4 = 1] = "UASTC4x4", UU[UU.RGBA32 = 2] = "RGBA32"
    }(gU || (gU = {})),
    function(UU) {
      UU[UU.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", UU[UU.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", UU[UU.BC7_RGBA = 1] = "BC7_RGBA", UU[UU.BC3_RGBA = 2] = "BC3_RGBA", UU[UU.BC1_RGB = 3] = "BC1_RGB", UU[UU.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", UU[UU.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", UU[UU.ETC2_RGBA = 6] = "ETC2_RGBA", UU[UU.ETC1_RGB = 7] = "ETC1_RGB", UU[UU.RGBA32 = 8] = "RGBA32", UU[UU.R8 = 9] = "R8", UU[UU.RG8 = 10] = "RG8"
    }(pU || (pU = {})),
    function(UU) {
      UU[UU.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", UU[UU.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", UU[UU.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", UU[UU.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", UU[UU.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", UU[UU.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", UU[UU.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", UU[UU.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", UU[UU.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", UU[UU.RGBA8Format = 32856] = "RGBA8Format", UU[UU.R8Format = 33321] = "R8Format", UU[UU.RG8Format = 33323] = "RG8Format"
    }(nU || (nU = {}));
    class WU {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(UU) {
        if (WU._WorkerPoolPromise || WU._DecoderModulePromise) return;
        const uU = {
          wasmBaseUrl: dU.i.ScriptBaseUrl,
          jsDecoderModule: dU.i.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: dU.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: dU.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: dU.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: dU.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: dU.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: dU.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: dU.i.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: dU.i.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: dU.i.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        UU && "function" === typeof Worker && "undefined" !== typeof URL ? WU._WorkerPoolPromise = new Promise((FU => {
          const tU = `${AU}(${oU})()`,
            aU = URL.createObjectURL(new Blob([tU], {
              type: "application/javascript"
            }));
          FU(new NU.e(UU, (async () => await async function(UU, uU, FU) {
            return await new Promise(((tU, aU) => {
              const gU = uU => {
                  UU.removeEventListener("error", gU), UU.removeEventListener("message", pU), aU(uU)
                },
                pU = uU => {
                  "init" === uU.data.action && (UU.removeEventListener("error", gU), UU.removeEventListener("message", pU), tU(UU))
                };
              UU.addEventListener("error", gU), UU.addEventListener("message", pU), UU.postMessage({
                action: "init",
                urls: FU,
                wasmBinaries: uU
              })
            }))
          }(new Worker(aU), void 0, uU))))
        })) : "undefined" === typeof WU._KTX2DecoderModule ? WU._DecoderModulePromise = dU.i.LoadBabylonScriptAsync(uU.jsDecoderModule).then((() => (WU._KTX2DecoderModule = KTX2DECODER, WU._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, WU._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, AU(uU, WU._KTX2DecoderModule), new WU._KTX2DecoderModule.KTX2Decoder))) : (WU._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, WU._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, WU._DecoderModulePromise = Promise.resolve(new WU._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU.DefaultNumWorkers;
        this._engine = UU;
        const FU = "object" === typeof uU && uU.workerPool || WU.WorkerPool;
        if (FU) WU._WorkerPoolPromise = Promise.resolve(FU);
        else {
          "object" === typeof uU ? WU._KTX2DecoderModule = uU?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (WU._KTX2DecoderModule = KTX2DECODER);
          const UU = "number" === typeof uU ? uU : uU.numWorkers ?? WU.DefaultNumWorkers;
          WU._Initialize(UU)
        }
      }
      async _uploadAsync(UU, uU, FU) {
        const tU = await this._decodeAsync(UU, FU);
        this._createTexture(tU, uU, FU)
      }
      async _decodeAsync(UU, uU) {
        const FU = this._engine.getCaps(),
          tU = {
            astc: !!FU.astc,
            bptc: !!FU.bptc,
            s3tc: !!FU.s3tc,
            pvrtc: !!FU.pvrtc,
            etc2: !!FU.etc2,
            etc1: !!FU.etc1
          };
        if (WU._WorkerPoolPromise) {
          const FU = await WU._WorkerPoolPromise;
          return await new Promise(((aU, gU) => {
            FU.push(((FU, pU) => {
              const nU = UU => {
                  FU.removeEventListener("error", nU), FU.removeEventListener("message", NU), gU(UU), pU()
                },
                NU = UU => {
                  "decoded" === UU.data.action && (FU.removeEventListener("error", nU), FU.removeEventListener("message", NU), UU.data.success ? aU(UU.data.decodedData) : gU({
                    message: UU.data.QN
                  }), pU())
                };
              FU.addEventListener("error", nU), FU.addEventListener("message", NU), FU.postMessage({
                action: "setDefaultDecoderOptions",
                options: WU.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const dU = new Uint8Array(UU.byteLength);
              dU.set(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength)), FU.postMessage({
                action: "decode",
                data: dU,
                caps: tU,
                options: uU
              }, [dU.buffer])
            }))
          }))
        }
        if (WU._DecoderModulePromise) {
          const tU = await WU._DecoderModulePromise;
          return WU.DefaultDecoderOptions.isDirty && (WU._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = WU.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((aU, gU) => {
            tU.decode(UU, FU, uU).then((UU => {
              aU(UU)
            })).catch((UU => {
              gU({
                message: UU
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(UU, uU, FU) {
        if ((UU.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, uU), FU && (FU.transcodedFormat = UU.transcodedFormat, FU.isInGammaSpace = UU.isInGammaSpace, FU.hasAlpha = UU.hasAlpha, FU.transcoderName = UU.transcoderName);
        let tU = !0;
        switch (UU.transcodedFormat) {
          case 32856:
            uU.type = 0, uU.format = 5;
            break;
          case 33321:
            uU.type = 0, uU.format = 6;
            break;
          case 33323:
            uU.type = 0, uU.format = 7;
            break;
          default:
            uU.format = UU.transcodedFormat, tU = !1
        }
        if (uU._gammaSpace = UU.isInGammaSpace, uU.generateMipMaps = UU.mipmaps.length > 1, uU.width = UU.mipmaps[0].width, uU.height = UU.mipmaps[0].height, UU.errors) throw new Error("KTX2 container - could not transcode the data. " + UU.errors);
        for (let aU = 0; aU < UU.mipmaps.length; ++aU) {
          const FU = UU.mipmaps[aU];
          if (!FU || !FU.data) throw new Error("KTX2 container - could not transcode one of the image");
          tU ? (uU.width = FU.width, uU.height = FU.height, this._engine._uploadDataToTextureDirectly(uU, FU.data, 0, aU, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(uU, UU.transcodedFormat, FU.width, FU.height, FU.data, 0, aU)
        }
        uU._extension = ".ktx2", uU.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(UU) {
        if (UU.byteLength >= 12) {
          const uU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
          if (171 === uU[0] && 75 === uU[1] && 84 === uU[2] && 88 === uU[3] && 32 === uU[4] && 50 === uU[5] && 48 === uU[6] && 187 === uU[7] && 13 === uU[8] && 10 === uU[9] && 26 === uU[10] && 10 === uU[11]) return !0
        }
        return !1
      }
    }

    function KU(UU) {
      switch (UU) {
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
    WU.URLConfig = {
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
    }, WU.DefaultNumWorkers = WU.GetDefaultNumWorkers(), WU.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(UU) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== UU && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = UU, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(UU) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== UU && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = UU, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(UU) {
        this._forceRGBA !== UU && (this._forceRGBA = UU, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(UU) {
        this._forceR8 !== UU && (this._forceR8 = UU, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(UU) {
        this._forceRG8 !== UU && (this._forceRG8 = UU, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(UU) {
        this._bypassTranscoders !== UU && (this._bypassTranscoders = UU, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const UU = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (UU.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (UU.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (UU.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (UU.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (UU.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (UU.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [pU.BC1_RGB, pU.BC3_RGBA],
            yes: {
              transcodeFormat: pU.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = UU, UU
      }
    };
    class xU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, uU, FU, tU) {
        if (Array.isArray(UU)) return;
        uU._invertVScale = !uU.invertY;
        const gU = uU.uL(),
          pU = new aU(UU, 6),
          nU = KU(pU.glInternalFormat);
        null !== nU ? (uU.format = nU, uU._useSRGBBuffer = gU._getUseSRGBBuffer(!0, !uU.generateMipMaps), uU._gammaSpace = !0) : uU.format = pU.glInternalFormat;
        const NU = pU.numberOfMipmapLevels > 1 && uU.generateMipMaps;
        gU._unpackFlipY(!0), pU.uploadLevels(uU, uU.generateMipMaps), uU.width = pU.pixelWidth, uU.height = pU.pixelHeight, gU._setCubeMapTextureParams(uU, NU, pU.numberOfMipmapLevels - 1), uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), tU && tU()
      }
      loadData(UU, uU, FU, gU) {
        if (aU.IsValid(UU)) {
          uU._invertVScale = !uU.invertY;
          const tU = new aU(UU, 1),
            gU = KU(tU.glInternalFormat);
          null !== gU ? (uU.format = gU, uU._useSRGBBuffer = uU.uL()._getUseSRGBBuffer(!0, !uU.generateMipMaps), uU._gammaSpace = !0) : uU.format = tU.glInternalFormat, FU(tU.pixelWidth, tU.pixelHeight, uU.generateMipMaps, !0, (() => {
            tU.uploadLevels(uU, uU.generateMipMaps)
          }), tU.isInvalid)
        } else if (WU.IsValid(UU)) {
          new WU(uU.uL())._uploadAsync(UU, uU, gU).then((() => {
            FU(uU.width, uU.height, uU.generateMipMaps, !0, (() => {}), !1)
          }), (UU => {
            tU.c.Warn(`Failed to load KTX2 texture data: ${UU.message}`), FU(0, 0, !1, !1, (() => {}), !0)
          }))
        } else tU.c.Error("texture missing KTX identifier"), FU(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  56909: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    class tU {
      constructor(UU) {
        this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
          workerPromise: Promise.resolve(UU),
          idle: !0
        })))
      }
      dispose() {
        for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
          UU.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(UU) {
        this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
      }
      _executeOnIdleWorker(UU) {
        for (const uU of this._workerInfos)
          if (uU.idle) return this._execute(uU, UU), !0;
        return !1
      }
      _execute(UU, uU) {
        UU.idle = !1, UU.workerPromise.then((FU => {
          uU(FU, (() => {
            const uU = this._pendingActions.shift();
            uU ? this._execute(UU, uU) : UU.idle = !0
          }))
        }))
      }
    }
    class aU extends tU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.DefaultOptions;
        super([]), this._maxWorkers = UU, this._createWorkerAsync = uU, this._options = FU
      }
      push(UU) {
        if (!this._executeOnIdleWorker(UU))
          if (this._workerInfos.length < this._maxWorkers) {
            const uU = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(uU), this._execute(uU, UU)
          } else this._pendingActions.push(UU)
      }
      _execute(UU, uU) {
        UU.timeoutId && (clearTimeout(UU.timeoutId), delete UU.timeoutId), super._execute(UU, ((FU, tU) => {
          uU(FU, (() => {
            tU(), UU.idle && (UU.timeoutId = setTimeout((() => {
              UU.workerPromise.then((UU => {
                UU.terminate()
              }));
              const uU = this._workerInfos.indexOf(UU); - 1 !== uU && this._workerInfos.splice(uU, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    aU.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);