export const id = 632;
export const ids = [632];
export const modules = {
  54242: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      _KTXTextureLoader: () => GX
    });
    var fX = CX(40278);
    class aX {
      constructor(XX, RX) {
        if (this.data = XX, this.isInvalid = !1, !aX.IsValid(XX)) return this.isInvalid = !0, void fX.e.Error("texture missing KTX identifier");
        const CX = Uint32Array.BYTES_PER_ELEMENT,
          nX = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * CX),
          AX = 67305985 === nX.getUint32(0, !0);
        return this.glType = nX.getUint32(1 * CX, AX), this.glTypeSize = nX.getUint32(2 * CX, AX), this.glFormat = nX.getUint32(3 * CX, AX), this.glInternalFormat = nX.getUint32(4 * CX, AX), this.glBaseInternalFormat = nX.getUint32(5 * CX, AX), this.pixelWidth = nX.getUint32(6 * CX, AX), this.pixelHeight = nX.getUint32(7 * CX, AX), this.pixelDepth = nX.getUint32(8 * CX, AX), this.numberOfArrayElements = nX.getUint32(9 * CX, AX), this.numberOfFaces = nX.getUint32(10 * CX, AX), this.numberOfMipmapLevels = nX.getUint32(11 * CX, AX), this.bytesOfKeyValueData = nX.getUint32(12 * CX, AX), 0 !== this.glType ? (fX.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (fX.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (fX.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== RX ? (fX.e.Error("number of faces expected" + RX + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = aX.COMPRESSED_2D))
      }
      uploadLevels(XX, RX) {
        switch (this.loadType) {
          case aX.COMPRESSED_2D:
            this._upload2DCompressedLevels(XX, RX);
          case aX.TEX_2D:
          case aX.COMPRESSED_3D:
          case aX.TEX_3D:
        }
      }
      _upload2DCompressedLevels(XX, RX) {
        let CX = aX.HEADER_LEN + this.bytesOfKeyValueData,
          fX = this.pixelWidth,
          nX = this.pixelHeight;
        const AX = RX ? this.numberOfMipmapLevels : 1;
        for (let aX = 0; aX < AX; aX++) {
          const RX = new Int32Array(this.data.buffer, this.data.byteOffset + CX, 1)[0];
          CX += 4;
          for (let AX = 0; AX < this.numberOfFaces; AX++) {
            const oX = new Uint8Array(this.data.buffer, this.data.byteOffset + CX, RX);
            XX.gG()._uploadCompressedDataToTextureDirectly(XX, XX.format, fX, nX, oX, AX, aX), CX += RX, CX += 3 - (RX + 3) % 4
          }
          fX = Math.max(1, .5 * fX), nX = Math.max(1, .5 * nX)
        }
      }
      static IsValid(XX) {
        if (XX.byteLength >= 12) {
          const RX = new Uint8Array(XX.buffer, XX.byteOffset, 12);
          if (171 === RX[0] && 75 === RX[1] && 84 === RX[2] && 88 === RX[3] && 32 === RX[4] && 49 === RX[5] && 49 === RX[6] && 187 === RX[7] && 13 === RX[8] && 10 === RX[9] && 26 === RX[10] && 10 === RX[11]) return !0
        }
        return !1
      }
    }
    aX.HEADER_LEN = 64, aX.COMPRESSED_2D = 0, aX.COMPRESSED_3D = 1, aX.TEX_2D = 2, aX.TEX_3D = 3;
    var nX, AX, oX, iX = CX(54251),
      LX = CX(42064);

    function cX(XX, RX) {
      const CX = RX?.jsDecoderModule || KTX2DECODER;
      XX && (XX.wasmBaseUrl && (CX.Transcoder.WasmBaseUrl = XX.wasmBaseUrl), XX.wasmUASTCToASTC && (CX.LiteTranscoder_UASTC_ASTC.WasmModuleURL = XX.wasmUASTCToASTC), XX.wasmUASTCToBC7 && (CX.LiteTranscoder_UASTC_BC7.WasmModuleURL = XX.wasmUASTCToBC7), XX.wasmUASTCToRGBA_UNORM && (CX.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = XX.wasmUASTCToRGBA_UNORM), XX.wasmUASTCToRGBA_SRGB && (CX.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = XX.wasmUASTCToRGBA_SRGB), XX.wasmUASTCToR8_UNORM && (CX.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = XX.wasmUASTCToR8_UNORM), XX.wasmUASTCToRG8_UNORM && (CX.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = XX.wasmUASTCToRG8_UNORM), XX.jsMSCTranscoder && (CX.MSCTranscoder.JSModuleURL = XX.jsMSCTranscoder), XX.wasmMSCTranscoder && (CX.MSCTranscoder.WasmModuleURL = XX.wasmMSCTranscoder), XX.wasmZSTDDecoder && (CX.ZSTDDecoder.WasmModuleURL = XX.wasmZSTDDecoder)), RX && (RX.wasmUASTCToASTC && (CX.LiteTranscoder_UASTC_ASTC.WasmBinary = RX.wasmUASTCToASTC), RX.wasmUASTCToBC7 && (CX.LiteTranscoder_UASTC_BC7.WasmBinary = RX.wasmUASTCToBC7), RX.wasmUASTCToRGBA_UNORM && (CX.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = RX.wasmUASTCToRGBA_UNORM), RX.wasmUASTCToRGBA_SRGB && (CX.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = RX.wasmUASTCToRGBA_SRGB), RX.wasmUASTCToR8_UNORM && (CX.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = RX.wasmUASTCToR8_UNORM), RX.wasmUASTCToRG8_UNORM && (CX.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = RX.wasmUASTCToRG8_UNORM), RX.jsMSCTranscoder && (CX.MSCTranscoder.JSModule = RX.jsMSCTranscoder), RX.wasmMSCTranscoder && (CX.MSCTranscoder.WasmBinary = RX.wasmMSCTranscoder), RX.wasmZSTDDecoder && (CX.ZSTDDecoder.WasmBinary = RX.wasmZSTDDecoder))
    }

    function dX(XX) {
      let RX;
      "undefined" === typeof XX && "undefined" !== typeof KTX2DECODER && (XX = KTX2DECODER), onmessage = CX => {
        if (CX.data) switch (CX.data.action) {
          case "init": {
            const fX = CX.data.urls;
            fX && (fX.jsDecoderModule && "undefined" === typeof XX && (importScripts(fX.jsDecoderModule), XX = KTX2DECODER), cX(fX)), CX.data.wasmBinaries && cX(void 0, {
              ...CX.data.wasmBinaries,
              jsDecoderModule: XX
            }), RX = new XX.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            XX.KTX2Decoder.DefaultDecoderOptions = CX.data.options;
            break;
          case "decode":
            RX.decode(CX.data.data, CX.data.caps, CX.data.options).then((XX => {
              const RX = [];
              for (let CX = 0; CX < XX.mipmaps.length; ++CX) {
                const fX = XX.mipmaps[CX];
                fX && fX.data && RX.push(fX.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: XX
              }, RX)
            })).catch((XX => {
              postMessage({
                action: "decoded",
                success: !1,
                bA: XX
              })
            }))
        }
      }
    }! function(XX) {
      XX[XX.ETC1S = 0] = "ETC1S", XX[XX.UASTC4x4 = 1] = "UASTC4x4", XX[XX.RGBA32 = 2] = "RGBA32"
    }(nX || (nX = {})),
    function(XX) {
      XX[XX.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", XX[XX.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", XX[XX.BC7_RGBA = 1] = "BC7_RGBA", XX[XX.BC3_RGBA = 2] = "BC3_RGBA", XX[XX.BC1_RGB = 3] = "BC1_RGB", XX[XX.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", XX[XX.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", XX[XX.ETC2_RGBA = 6] = "ETC2_RGBA", XX[XX.ETC1_RGB = 7] = "ETC1_RGB", XX[XX.RGBA32 = 8] = "RGBA32", XX[XX.R8 = 9] = "R8", XX[XX.RG8 = 10] = "RG8"
    }(AX || (AX = {})),
    function(XX) {
      XX[XX.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", XX[XX.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", XX[XX.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", XX[XX.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", XX[XX.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", XX[XX.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", XX[XX.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", XX[XX.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", XX[XX.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", XX[XX.RGBA8Format = 32856] = "RGBA8Format", XX[XX.R8Format = 33321] = "R8Format", XX[XX.RG8Format = 33323] = "RG8Format"
    }(oX || (oX = {}));
    class hX {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(XX) {
        if (hX._WorkerPoolPromise || hX._DecoderModulePromise) return;
        const RX = {
          wasmBaseUrl: LX.h.ScriptBaseUrl,
          jsDecoderModule: LX.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: LX.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: LX.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: LX.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: LX.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: LX.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: LX.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: LX.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: LX.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: LX.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        XX && "function" === typeof Worker && "undefined" !== typeof URL ? hX._WorkerPoolPromise = new Promise((CX => {
          const fX = `${cX}(${dX})()`,
            aX = URL.createObjectURL(new Blob([fX], {
              type: "application/javascript"
            }));
          CX(new iX.c(XX, (async () => await async function(XX, RX, CX) {
            return await new Promise(((fX, aX) => {
              const nX = RX => {
                  XX.removeEventListener("error", nX), XX.removeEventListener("message", AX), aX(RX)
                },
                AX = RX => {
                  "init" === RX.data.action && (XX.removeEventListener("error", nX), XX.removeEventListener("message", AX), fX(XX))
                };
              XX.addEventListener("error", nX), XX.addEventListener("message", AX), XX.postMessage({
                action: "init",
                urls: CX,
                wasmBinaries: RX
              })
            }))
          }(new Worker(aX), void 0, RX))))
        })) : "undefined" === typeof hX._KTX2DecoderModule ? hX._DecoderModulePromise = LX.h.LoadBabylonScriptAsync(RX.jsDecoderModule).then((() => (hX._KTX2DecoderModule = KTX2DECODER, hX._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, hX._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, cX(RX, hX._KTX2DecoderModule), new hX._KTX2DecoderModule.KTX2Decoder))) : (hX._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, hX._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, hX._DecoderModulePromise = Promise.resolve(new hX._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hX.DefaultNumWorkers;
        this._engine = XX;
        const CX = "object" === typeof RX && RX.workerPool || hX.WorkerPool;
        if (CX) hX._WorkerPoolPromise = Promise.resolve(CX);
        else {
          "object" === typeof RX ? hX._KTX2DecoderModule = RX?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (hX._KTX2DecoderModule = KTX2DECODER);
          const XX = "number" === typeof RX ? RX : RX.numWorkers ?? hX.DefaultNumWorkers;
          hX._Initialize(XX)
        }
      }
      async _uploadAsync(XX, RX, CX) {
        const fX = await this._decodeAsync(XX, CX);
        this._createTexture(fX, RX, CX)
      }
      async _decodeAsync(XX, RX) {
        const CX = this._engine.getCaps(),
          fX = {
            astc: !!CX.astc,
            bptc: !!CX.bptc,
            s3tc: !!CX.s3tc,
            pvrtc: !!CX.pvrtc,
            etc2: !!CX.etc2,
            etc1: !!CX.etc1
          };
        if (hX._WorkerPoolPromise) {
          const CX = await hX._WorkerPoolPromise;
          return await new Promise(((aX, nX) => {
            CX.push(((CX, AX) => {
              const oX = XX => {
                  CX.removeEventListener("error", oX), CX.removeEventListener("message", iX), nX(XX), AX()
                },
                iX = XX => {
                  "decoded" === XX.data.action && (CX.removeEventListener("error", oX), CX.removeEventListener("message", iX), XX.data.success ? aX(XX.data.decodedData) : nX({
                    message: XX.data.bA
                  }), AX())
                };
              CX.addEventListener("error", oX), CX.addEventListener("message", iX), CX.postMessage({
                action: "setDefaultDecoderOptions",
                options: hX.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const LX = new Uint8Array(XX.byteLength);
              LX.set(new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength)), CX.postMessage({
                action: "decode",
                data: LX,
                caps: fX,
                options: RX
              }, [LX.buffer])
            }))
          }))
        }
        if (hX._DecoderModulePromise) {
          const fX = await hX._DecoderModulePromise;
          return hX.DefaultDecoderOptions.isDirty && (hX._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = hX.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((aX, nX) => {
            fX.decode(XX, CX, RX).then((XX => {
              aX(XX)
            })).catch((XX => {
              nX({
                message: XX
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(XX, RX, CX) {
        if ((XX.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, RX), CX && (CX.transcodedFormat = XX.transcodedFormat, CX.isInGammaSpace = XX.isInGammaSpace, CX.hasAlpha = XX.hasAlpha, CX.transcoderName = XX.transcoderName);
        let fX = !0;
        switch (XX.transcodedFormat) {
          case 32856:
            RX.type = 0, RX.format = 5;
            break;
          case 33321:
            RX.type = 0, RX.format = 6;
            break;
          case 33323:
            RX.type = 0, RX.format = 7;
            break;
          default:
            RX.format = XX.transcodedFormat, fX = !1
        }
        if (RX._gammaSpace = XX.isInGammaSpace, RX.generateMipMaps = XX.mipmaps.length > 1, RX.width = XX.mipmaps[0].width, RX.height = XX.mipmaps[0].height, XX.errors) throw new Error("KTX2 container - could not transcode the data. " + XX.errors);
        for (let aX = 0; aX < XX.mipmaps.length; ++aX) {
          const CX = XX.mipmaps[aX];
          if (!CX || !CX.data) throw new Error("KTX2 container - could not transcode one of the image");
          fX ? (RX.width = CX.width, RX.height = CX.height, this._engine._uploadDataToTextureDirectly(RX, CX.data, 0, aX, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(RX, XX.transcodedFormat, CX.width, CX.height, CX.data, 0, aX)
        }
        RX._extension = ".ktx2", RX.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(XX) {
        if (XX.byteLength >= 12) {
          const RX = new Uint8Array(XX.buffer, XX.byteOffset, 12);
          if (171 === RX[0] && 75 === RX[1] && 84 === RX[2] && 88 === RX[3] && 32 === RX[4] && 50 === RX[5] && 48 === RX[6] && 187 === RX[7] && 13 === RX[8] && 10 === RX[9] && 26 === RX[10] && 10 === RX[11]) return !0
        }
        return !1
      }
    }

    function PX(XX) {
      switch (XX) {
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
    hX.URLConfig = {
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
    }, hX.DefaultNumWorkers = hX.GetDefaultNumWorkers(), hX.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(XX) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== XX && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = XX, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(XX) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== XX && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = XX, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(XX) {
        this._forceRGBA !== XX && (this._forceRGBA = XX, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(XX) {
        this._forceR8 !== XX && (this._forceR8 = XX, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(XX) {
        this._forceRG8 !== XX && (this._forceRG8 = XX, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(XX) {
        this._bypassTranscoders !== XX && (this._bypassTranscoders = XX, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const XX = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (XX.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (XX.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (XX.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (XX.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (XX.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (XX.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [AX.BC1_RGB, AX.BC3_RGBA],
            yes: {
              transcodeFormat: AX.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = XX, XX
      }
    };
    class GX {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(XX, RX, CX, fX) {
        if (Array.isArray(XX)) return;
        RX._invertVScale = !RX.invertY;
        const nX = RX.gG(),
          AX = new aX(XX, 6),
          oX = PX(AX.glInternalFormat);
        null !== oX ? (RX.format = oX, RX._useSRGBBuffer = nX._getUseSRGBBuffer(!0, !RX.generateMipMaps), RX._gammaSpace = !0) : RX.format = AX.glInternalFormat;
        const iX = AX.numberOfMipmapLevels > 1 && RX.generateMipMaps;
        nX._unpackFlipY(!0), AX.uploadLevels(RX, RX.generateMipMaps), RX.width = AX.pixelWidth, RX.height = AX.pixelHeight, nX._setCubeMapTextureParams(RX, iX, AX.numberOfMipmapLevels - 1), RX.isReady = !0, RX.onLoadedObservable.notifyObservers(RX), RX.onLoadedObservable.clear(), fX && fX()
      }
      loadData(XX, RX, CX, nX) {
        if (aX.IsValid(XX)) {
          RX._invertVScale = !RX.invertY;
          const fX = new aX(XX, 1),
            nX = PX(fX.glInternalFormat);
          null !== nX ? (RX.format = nX, RX._useSRGBBuffer = RX.gG()._getUseSRGBBuffer(!0, !RX.generateMipMaps), RX._gammaSpace = !0) : RX.format = fX.glInternalFormat, CX(fX.pixelWidth, fX.pixelHeight, RX.generateMipMaps, !0, (() => {
            fX.uploadLevels(RX, RX.generateMipMaps)
          }), fX.isInvalid)
        } else if (hX.IsValid(XX)) {
          new hX(RX.gG())._uploadAsync(XX, RX, nX).then((() => {
            CX(RX.width, RX.height, RX.generateMipMaps, !0, (() => {}), !1)
          }), (XX => {
            fX.e.Warn(`Failed to load KTX2 texture data: ${XX.message}`), CX(0, 0, !1, !1, (() => {}), !0)
          }))
        } else fX.e.Error("texture missing KTX identifier"), CX(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  54251: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    class fX {
      constructor(XX) {
        this._pendingActions = new Array, this._workerInfos = XX.map((XX => ({
          workerPromise: Promise.resolve(XX),
          idle: !0
        })))
      }
      dispose() {
        for (const XX of this._workerInfos) XX.workerPromise.then((XX => {
          XX.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(XX) {
        this._executeOnIdleWorker(XX) || this._pendingActions.push(XX)
      }
      _executeOnIdleWorker(XX) {
        for (const RX of this._workerInfos)
          if (RX.idle) return this._execute(RX, XX), !0;
        return !1
      }
      _execute(XX, RX) {
        XX.idle = !1, XX.workerPromise.then((CX => {
          RX(CX, (() => {
            const RX = this._pendingActions.shift();
            RX ? this._execute(XX, RX) : XX.idle = !0
          }))
        }))
      }
    }
    class aX extends fX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.DefaultOptions;
        super([]), this._maxWorkers = XX, this._createWorkerAsync = RX, this._options = CX
      }
      push(XX) {
        if (!this._executeOnIdleWorker(XX))
          if (this._workerInfos.length < this._maxWorkers) {
            const RX = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(RX), this._execute(RX, XX)
          } else this._pendingActions.push(XX)
      }
      _execute(XX, RX) {
        XX.timeoutId && (clearTimeout(XX.timeoutId), delete XX.timeoutId), super._execute(XX, ((CX, fX) => {
          RX(CX, (() => {
            fX(), XX.idle && (XX.timeoutId = setTimeout((() => {
              XX.workerPromise.then((XX => {
                XX.terminate()
              }));
              const RX = this._workerInfos.indexOf(XX); - 1 !== RX && this._workerInfos.splice(RX, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    aX.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);