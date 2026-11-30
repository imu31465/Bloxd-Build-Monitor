export const id = 637;
export const ids = [637];
export const modules = {
  54727: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _KTXTextureLoader: () => QC
    });
    var oC = lC(40814);
    class aC {
      constructor(CC, DC) {
        if (this.data = CC, this.isInvalid = !1, !aC.IsValid(CC)) return this.isInvalid = !0, void oC.c.Error("texture missing KTX identifier");
        const lC = Uint32Array.BYTES_PER_ELEMENT,
          PC = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * lC),
          AC = 67305985 === PC.getUint32(0, !0);
        return this.glType = PC.getUint32(1 * lC, AC), this.glTypeSize = PC.getUint32(2 * lC, AC), this.glFormat = PC.getUint32(3 * lC, AC), this.glInternalFormat = PC.getUint32(4 * lC, AC), this.glBaseInternalFormat = PC.getUint32(5 * lC, AC), this.pixelWidth = PC.getUint32(6 * lC, AC), this.pixelHeight = PC.getUint32(7 * lC, AC), this.pixelDepth = PC.getUint32(8 * lC, AC), this.numberOfArrayElements = PC.getUint32(9 * lC, AC), this.numberOfFaces = PC.getUint32(10 * lC, AC), this.numberOfMipmapLevels = PC.getUint32(11 * lC, AC), this.bytesOfKeyValueData = PC.getUint32(12 * lC, AC), 0 !== this.glType ? (oC.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (oC.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (oC.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== DC ? (oC.c.Error("number of faces expected" + DC + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = aC.COMPRESSED_2D))
      }
      uploadLevels(CC, DC) {
        switch (this.loadType) {
          case aC.COMPRESSED_2D:
            this._upload2DCompressedLevels(CC, DC);
          case aC.TEX_2D:
          case aC.COMPRESSED_3D:
          case aC.TEX_3D:
        }
      }
      _upload2DCompressedLevels(CC, DC) {
        let lC = aC.HEADER_LEN + this.bytesOfKeyValueData,
          oC = this.pixelWidth,
          PC = this.pixelHeight;
        const AC = DC ? this.numberOfMipmapLevels : 1;
        for (let aC = 0; aC < AC; aC++) {
          const DC = new Int32Array(this.data.buffer, this.data.byteOffset + lC, 1)[0];
          lC += 4;
          for (let AC = 0; AC < this.numberOfFaces; AC++) {
            const KC = new Uint8Array(this.data.buffer, this.data.byteOffset + lC, DC);
            CC.eQ()._uploadCompressedDataToTextureDirectly(CC, CC.format, oC, PC, KC, AC, aC), lC += DC, lC += 3 - (DC + 3) % 4
          }
          oC = Math.max(1, .5 * oC), PC = Math.max(1, .5 * PC)
        }
      }
      static IsValid(CC) {
        if (CC.byteLength >= 12) {
          const DC = new Uint8Array(CC.buffer, CC.byteOffset, 12);
          if (171 === DC[0] && 75 === DC[1] && 84 === DC[2] && 88 === DC[3] && 32 === DC[4] && 49 === DC[5] && 49 === DC[6] && 187 === DC[7] && 13 === DC[8] && 10 === DC[9] && 26 === DC[10] && 10 === DC[11]) return !0
        }
        return !1
      }
    }
    aC.HEADER_LEN = 64, aC.COMPRESSED_2D = 0, aC.COMPRESSED_3D = 1, aC.TEX_2D = 2, aC.TEX_3D = 3;
    var PC, AC, KC, LC = lC(54730),
      vC = lC(42651);

    function bC(CC, DC) {
      const lC = DC?.jsDecoderModule || KTX2DECODER;
      CC && (CC.wasmBaseUrl && (lC.Transcoder.WasmBaseUrl = CC.wasmBaseUrl), CC.wasmUASTCToASTC && (lC.LiteTranscoder_UASTC_ASTC.WasmModuleURL = CC.wasmUASTCToASTC), CC.wasmUASTCToBC7 && (lC.LiteTranscoder_UASTC_BC7.WasmModuleURL = CC.wasmUASTCToBC7), CC.wasmUASTCToRGBA_UNORM && (lC.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = CC.wasmUASTCToRGBA_UNORM), CC.wasmUASTCToRGBA_SRGB && (lC.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = CC.wasmUASTCToRGBA_SRGB), CC.wasmUASTCToR8_UNORM && (lC.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = CC.wasmUASTCToR8_UNORM), CC.wasmUASTCToRG8_UNORM && (lC.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = CC.wasmUASTCToRG8_UNORM), CC.jsMSCTranscoder && (lC.MSCTranscoder.JSModuleURL = CC.jsMSCTranscoder), CC.wasmMSCTranscoder && (lC.MSCTranscoder.WasmModuleURL = CC.wasmMSCTranscoder), CC.wasmZSTDDecoder && (lC.ZSTDDecoder.WasmModuleURL = CC.wasmZSTDDecoder)), DC && (DC.wasmUASTCToASTC && (lC.LiteTranscoder_UASTC_ASTC.WasmBinary = DC.wasmUASTCToASTC), DC.wasmUASTCToBC7 && (lC.LiteTranscoder_UASTC_BC7.WasmBinary = DC.wasmUASTCToBC7), DC.wasmUASTCToRGBA_UNORM && (lC.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = DC.wasmUASTCToRGBA_UNORM), DC.wasmUASTCToRGBA_SRGB && (lC.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = DC.wasmUASTCToRGBA_SRGB), DC.wasmUASTCToR8_UNORM && (lC.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = DC.wasmUASTCToR8_UNORM), DC.wasmUASTCToRG8_UNORM && (lC.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = DC.wasmUASTCToRG8_UNORM), DC.jsMSCTranscoder && (lC.MSCTranscoder.JSModule = DC.jsMSCTranscoder), DC.wasmMSCTranscoder && (lC.MSCTranscoder.WasmBinary = DC.wasmMSCTranscoder), DC.wasmZSTDDecoder && (lC.ZSTDDecoder.WasmBinary = DC.wasmZSTDDecoder))
    }

    function cC(CC) {
      let DC;
      "undefined" === typeof CC && "undefined" !== typeof KTX2DECODER && (CC = KTX2DECODER), onmessage = lC => {
        if (lC.data) switch (lC.data.action) {
          case "init": {
            const oC = lC.data.urls;
            oC && (oC.jsDecoderModule && "undefined" === typeof CC && (importScripts(oC.jsDecoderModule), CC = KTX2DECODER), bC(oC)), lC.data.wasmBinaries && bC(void 0, {
              ...lC.data.wasmBinaries,
              jsDecoderModule: CC
            }), DC = new CC.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            CC.KTX2Decoder.DefaultDecoderOptions = lC.data.options;
            break;
          case "decode":
            DC.decode(lC.data.data, lC.data.caps, lC.data.options).then((CC => {
              const DC = [];
              for (let lC = 0; lC < CC.mipmaps.length; ++lC) {
                const oC = CC.mipmaps[lC];
                oC && oC.data && DC.push(oC.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: CC
              }, DC)
            })).catch((CC => {
              postMessage({
                action: "decoded",
                success: !1,
                IA: CC
              })
            }))
        }
      }
    }! function(CC) {
      CC[CC.ETC1S = 0] = "ETC1S", CC[CC.UASTC4x4 = 1] = "UASTC4x4", CC[CC.RGBA32 = 2] = "RGBA32"
    }(PC || (PC = {})),
    function(CC) {
      CC[CC.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", CC[CC.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", CC[CC.BC7_RGBA = 1] = "BC7_RGBA", CC[CC.BC3_RGBA = 2] = "BC3_RGBA", CC[CC.BC1_RGB = 3] = "BC1_RGB", CC[CC.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", CC[CC.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", CC[CC.ETC2_RGBA = 6] = "ETC2_RGBA", CC[CC.ETC1_RGB = 7] = "ETC1_RGB", CC[CC.RGBA32 = 8] = "RGBA32", CC[CC.R8 = 9] = "R8", CC[CC.RG8 = 10] = "RG8"
    }(AC || (AC = {})),
    function(CC) {
      CC[CC.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", CC[CC.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", CC[CC.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", CC[CC.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", CC[CC.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", CC[CC.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", CC[CC.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", CC[CC.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", CC[CC.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", CC[CC.RGBA8Format = 32856] = "RGBA8Format", CC[CC.R8Format = 33321] = "R8Format", CC[CC.RG8Format = 33323] = "RG8Format"
    }(KC || (KC = {}));
    class hC {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(CC) {
        if (hC._WorkerPoolPromise || hC._DecoderModulePromise) return;
        const DC = {
          wasmBaseUrl: vC.j.ScriptBaseUrl,
          jsDecoderModule: vC.j.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: vC.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: vC.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: vC.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: vC.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: vC.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: vC.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: vC.j.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: vC.j.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: vC.j.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        CC && "function" === typeof Worker && "undefined" !== typeof URL ? hC._WorkerPoolPromise = new Promise((lC => {
          const oC = `${bC}(${cC})()`,
            aC = URL.createObjectURL(new Blob([oC], {
              type: "application/javascript"
            }));
          lC(new LC.d(CC, (async () => await async function(CC, DC, lC) {
            return await new Promise(((oC, aC) => {
              const PC = DC => {
                  CC.removeEventListener("error", PC), CC.removeEventListener("message", AC), aC(DC)
                },
                AC = DC => {
                  "init" === DC.data.action && (CC.removeEventListener("error", PC), CC.removeEventListener("message", AC), oC(CC))
                };
              CC.addEventListener("error", PC), CC.addEventListener("message", AC), CC.postMessage({
                action: "init",
                urls: lC,
                wasmBinaries: DC
              })
            }))
          }(new Worker(aC), void 0, DC))))
        })) : "undefined" === typeof hC._KTX2DecoderModule ? hC._DecoderModulePromise = vC.j.LoadBabylonScriptAsync(DC.jsDecoderModule).then((() => (hC._KTX2DecoderModule = KTX2DECODER, hC._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, hC._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, bC(DC, hC._KTX2DecoderModule), new hC._KTX2DecoderModule.KTX2Decoder))) : (hC._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, hC._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, hC._DecoderModulePromise = Promise.resolve(new hC._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hC.DefaultNumWorkers;
        this._engine = CC;
        const lC = "object" === typeof DC && DC.workerPool || hC.WorkerPool;
        if (lC) hC._WorkerPoolPromise = Promise.resolve(lC);
        else {
          "object" === typeof DC ? hC._KTX2DecoderModule = DC?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (hC._KTX2DecoderModule = KTX2DECODER);
          const CC = "number" === typeof DC ? DC : DC.numWorkers ?? hC.DefaultNumWorkers;
          hC._Initialize(CC)
        }
      }
      async _uploadAsync(CC, DC, lC) {
        const oC = await this._decodeAsync(CC, lC);
        this._createTexture(oC, DC, lC)
      }
      async _decodeAsync(CC, DC) {
        const lC = this._engine.getCaps(),
          oC = {
            astc: !!lC.astc,
            bptc: !!lC.bptc,
            s3tc: !!lC.s3tc,
            pvrtc: !!lC.pvrtc,
            etc2: !!lC.etc2,
            etc1: !!lC.etc1
          };
        if (hC._WorkerPoolPromise) {
          const lC = await hC._WorkerPoolPromise;
          return await new Promise(((aC, PC) => {
            lC.push(((lC, AC) => {
              const KC = CC => {
                  lC.removeEventListener("error", KC), lC.removeEventListener("message", LC), PC(CC), AC()
                },
                LC = CC => {
                  "decoded" === CC.data.action && (lC.removeEventListener("error", KC), lC.removeEventListener("message", LC), CC.data.success ? aC(CC.data.decodedData) : PC({
                    message: CC.data.IA
                  }), AC())
                };
              lC.addEventListener("error", KC), lC.addEventListener("message", LC), lC.postMessage({
                action: "setDefaultDecoderOptions",
                options: hC.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const vC = new Uint8Array(CC.byteLength);
              vC.set(new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength)), lC.postMessage({
                action: "decode",
                data: vC,
                caps: oC,
                options: DC
              }, [vC.buffer])
            }))
          }))
        }
        if (hC._DecoderModulePromise) {
          const oC = await hC._DecoderModulePromise;
          return hC.DefaultDecoderOptions.isDirty && (hC._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = hC.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((aC, PC) => {
            oC.decode(CC, lC, DC).then((CC => {
              aC(CC)
            })).catch((CC => {
              PC({
                message: CC
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(CC, DC, lC) {
        if ((CC.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, DC), lC && (lC.transcodedFormat = CC.transcodedFormat, lC.isInGammaSpace = CC.isInGammaSpace, lC.hasAlpha = CC.hasAlpha, lC.transcoderName = CC.transcoderName);
        let oC = !0;
        switch (CC.transcodedFormat) {
          case 32856:
            DC.type = 0, DC.format = 5;
            break;
          case 33321:
            DC.type = 0, DC.format = 6;
            break;
          case 33323:
            DC.type = 0, DC.format = 7;
            break;
          default:
            DC.format = CC.transcodedFormat, oC = !1
        }
        if (DC._gammaSpace = CC.isInGammaSpace, DC.generateMipMaps = CC.mipmaps.length > 1, DC.width = CC.mipmaps[0].width, DC.height = CC.mipmaps[0].height, CC.errors) throw new Error("KTX2 container - could not transcode the data. " + CC.errors);
        for (let aC = 0; aC < CC.mipmaps.length; ++aC) {
          const lC = CC.mipmaps[aC];
          if (!lC || !lC.data) throw new Error("KTX2 container - could not transcode one of the image");
          oC ? (DC.width = lC.width, DC.height = lC.height, this._engine._uploadDataToTextureDirectly(DC, lC.data, 0, aC, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(DC, CC.transcodedFormat, lC.width, lC.height, lC.data, 0, aC)
        }
        DC._extension = ".ktx2", DC.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(CC) {
        if (CC.byteLength >= 12) {
          const DC = new Uint8Array(CC.buffer, CC.byteOffset, 12);
          if (171 === DC[0] && 75 === DC[1] && 84 === DC[2] && 88 === DC[3] && 32 === DC[4] && 50 === DC[5] && 48 === DC[6] && 187 === DC[7] && 13 === DC[8] && 10 === DC[9] && 26 === DC[10] && 10 === DC[11]) return !0
        }
        return !1
      }
    }

    function kC(CC) {
      switch (CC) {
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
    hC.URLConfig = {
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
    }, hC.DefaultNumWorkers = hC.GetDefaultNumWorkers(), hC.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(CC) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== CC && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = CC, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(CC) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== CC && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = CC, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(CC) {
        this._forceRGBA !== CC && (this._forceRGBA = CC, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(CC) {
        this._forceR8 !== CC && (this._forceR8 = CC, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(CC) {
        this._forceRG8 !== CC && (this._forceRG8 = CC, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(CC) {
        this._bypassTranscoders !== CC && (this._bypassTranscoders = CC, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const CC = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (CC.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (CC.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (CC.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (CC.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (CC.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (CC.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [AC.BC1_RGB, AC.BC3_RGBA],
            yes: {
              transcodeFormat: AC.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = CC, CC
      }
    };
    class QC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, DC, lC, oC) {
        if (Array.isArray(CC)) return;
        DC._invertVScale = !DC.invertY;
        const PC = DC.eQ(),
          AC = new aC(CC, 6),
          KC = kC(AC.glInternalFormat);
        null !== KC ? (DC.format = KC, DC._useSRGBBuffer = PC._getUseSRGBBuffer(!0, !DC.generateMipMaps), DC._gammaSpace = !0) : DC.format = AC.glInternalFormat;
        const LC = AC.numberOfMipmapLevels > 1 && DC.generateMipMaps;
        PC._unpackFlipY(!0), AC.uploadLevels(DC, DC.generateMipMaps), DC.width = AC.pixelWidth, DC.height = AC.pixelHeight, PC._setCubeMapTextureParams(DC, LC, AC.numberOfMipmapLevels - 1), DC.isReady = !0, DC.onLoadedObservable.notifyObservers(DC), DC.onLoadedObservable.clear(), oC && oC()
      }
      loadData(CC, DC, lC, PC) {
        if (aC.IsValid(CC)) {
          DC._invertVScale = !DC.invertY;
          const oC = new aC(CC, 1),
            PC = kC(oC.glInternalFormat);
          null !== PC ? (DC.format = PC, DC._useSRGBBuffer = DC.eQ()._getUseSRGBBuffer(!0, !DC.generateMipMaps), DC._gammaSpace = !0) : DC.format = oC.glInternalFormat, lC(oC.pixelWidth, oC.pixelHeight, DC.generateMipMaps, !0, (() => {
            oC.uploadLevels(DC, DC.generateMipMaps)
          }), oC.isInvalid)
        } else if (hC.IsValid(CC)) {
          new hC(DC.eQ())._uploadAsync(CC, DC, PC).then((() => {
            lC(DC.width, DC.height, DC.generateMipMaps, !0, (() => {}), !1)
          }), (CC => {
            oC.c.Warn(`Failed to load KTX2 texture data: ${CC.message}`), lC(0, 0, !1, !1, (() => {}), !0)
          }))
        } else oC.c.Error("texture missing KTX identifier"), lC(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  54730: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    class oC {
      constructor(CC) {
        this._pendingActions = new Array, this._workerInfos = CC.map((CC => ({
          workerPromise: Promise.resolve(CC),
          idle: !0
        })))
      }
      dispose() {
        for (const CC of this._workerInfos) CC.workerPromise.then((CC => {
          CC.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(CC) {
        this._executeOnIdleWorker(CC) || this._pendingActions.push(CC)
      }
      _executeOnIdleWorker(CC) {
        for (const DC of this._workerInfos)
          if (DC.idle) return this._execute(DC, CC), !0;
        return !1
      }
      _execute(CC, DC) {
        CC.idle = !1, CC.workerPromise.then((lC => {
          DC(lC, (() => {
            const DC = this._pendingActions.shift();
            DC ? this._execute(CC, DC) : CC.idle = !0
          }))
        }))
      }
    }
    class aC extends oC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.DefaultOptions;
        super([]), this._maxWorkers = CC, this._createWorkerAsync = DC, this._options = lC
      }
      push(CC) {
        if (!this._executeOnIdleWorker(CC))
          if (this._workerInfos.length < this._maxWorkers) {
            const DC = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(DC), this._execute(DC, CC)
          } else this._pendingActions.push(CC)
      }
      _execute(CC, DC) {
        CC.timeoutId && (clearTimeout(CC.timeoutId), delete CC.timeoutId), super._execute(CC, ((lC, oC) => {
          DC(lC, (() => {
            oC(), CC.idle && (CC.timeoutId = setTimeout((() => {
              CC.workerPromise.then((CC => {
                CC.terminate()
              }));
              const DC = this._workerInfos.indexOf(CC); - 1 !== DC && this._workerInfos.splice(DC, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    aC.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);