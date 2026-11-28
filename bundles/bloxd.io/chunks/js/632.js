export const id = 632;
export const ids = [632];
export const modules = {
  54450: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _KTXTextureLoader: () => CJ
    });
    var eJ = cJ(40256);
    class sJ {
      constructor(JJ, ZJ) {
        if (this.data = JJ, this.isInvalid = !1, !sJ.IsValid(JJ)) return this.isInvalid = !0, void eJ.b.Error("texture missing KTX identifier");
        const cJ = Uint32Array.BYTES_PER_ELEMENT,
          nJ = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * cJ),
          WJ = 67305985 === nJ.getUint32(0, !0);
        return this.glType = nJ.getUint32(1 * cJ, WJ), this.glTypeSize = nJ.getUint32(2 * cJ, WJ), this.glFormat = nJ.getUint32(3 * cJ, WJ), this.glInternalFormat = nJ.getUint32(4 * cJ, WJ), this.glBaseInternalFormat = nJ.getUint32(5 * cJ, WJ), this.pixelWidth = nJ.getUint32(6 * cJ, WJ), this.pixelHeight = nJ.getUint32(7 * cJ, WJ), this.pixelDepth = nJ.getUint32(8 * cJ, WJ), this.numberOfArrayElements = nJ.getUint32(9 * cJ, WJ), this.numberOfFaces = nJ.getUint32(10 * cJ, WJ), this.numberOfMipmapLevels = nJ.getUint32(11 * cJ, WJ), this.bytesOfKeyValueData = nJ.getUint32(12 * cJ, WJ), 0 !== this.glType ? (eJ.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (eJ.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (eJ.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== ZJ ? (eJ.b.Error("number of faces expected" + ZJ + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = sJ.COMPRESSED_2D))
      }
      uploadLevels(JJ, ZJ) {
        switch (this.loadType) {
          case sJ.COMPRESSED_2D:
            this._upload2DCompressedLevels(JJ, ZJ);
          case sJ.TEX_2D:
          case sJ.COMPRESSED_3D:
          case sJ.TEX_3D:
        }
      }
      _upload2DCompressedLevels(JJ, ZJ) {
        let cJ = sJ.HEADER_LEN + this.bytesOfKeyValueData,
          eJ = this.pixelWidth,
          nJ = this.pixelHeight;
        const WJ = ZJ ? this.numberOfMipmapLevels : 1;
        for (let sJ = 0; sJ < WJ; sJ++) {
          const ZJ = new Int32Array(this.data.buffer, this.data.byteOffset + cJ, 1)[0];
          cJ += 4;
          for (let WJ = 0; WJ < this.numberOfFaces; WJ++) {
            const PJ = new Uint8Array(this.data.buffer, this.data.byteOffset + cJ, ZJ);
            JJ.TC()._uploadCompressedDataToTextureDirectly(JJ, JJ.format, eJ, nJ, PJ, WJ, sJ), cJ += ZJ, cJ += 3 - (ZJ + 3) % 4
          }
          eJ = Math.max(1, .5 * eJ), nJ = Math.max(1, .5 * nJ)
        }
      }
      static IsValid(JJ) {
        if (JJ.byteLength >= 12) {
          const ZJ = new Uint8Array(JJ.buffer, JJ.byteOffset, 12);
          if (171 === ZJ[0] && 75 === ZJ[1] && 84 === ZJ[2] && 88 === ZJ[3] && 32 === ZJ[4] && 49 === ZJ[5] && 49 === ZJ[6] && 187 === ZJ[7] && 13 === ZJ[8] && 10 === ZJ[9] && 26 === ZJ[10] && 10 === ZJ[11]) return !0
        }
        return !1
      }
    }
    sJ.HEADER_LEN = 64, sJ.COMPRESSED_2D = 0, sJ.COMPRESSED_3D = 1, sJ.TEX_2D = 2, sJ.TEX_3D = 3;
    var nJ, WJ, PJ, xJ = cJ(54453),
      FJ = cJ(42042);

    function iJ(JJ, ZJ) {
      const cJ = ZJ?.jsDecoderModule || KTX2DECODER;
      JJ && (JJ.wasmBaseUrl && (cJ.Transcoder.WasmBaseUrl = JJ.wasmBaseUrl), JJ.wasmUASTCToASTC && (cJ.LiteTranscoder_UASTC_ASTC.WasmModuleURL = JJ.wasmUASTCToASTC), JJ.wasmUASTCToBC7 && (cJ.LiteTranscoder_UASTC_BC7.WasmModuleURL = JJ.wasmUASTCToBC7), JJ.wasmUASTCToRGBA_UNORM && (cJ.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = JJ.wasmUASTCToRGBA_UNORM), JJ.wasmUASTCToRGBA_SRGB && (cJ.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = JJ.wasmUASTCToRGBA_SRGB), JJ.wasmUASTCToR8_UNORM && (cJ.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = JJ.wasmUASTCToR8_UNORM), JJ.wasmUASTCToRG8_UNORM && (cJ.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = JJ.wasmUASTCToRG8_UNORM), JJ.jsMSCTranscoder && (cJ.MSCTranscoder.JSModuleURL = JJ.jsMSCTranscoder), JJ.wasmMSCTranscoder && (cJ.MSCTranscoder.WasmModuleURL = JJ.wasmMSCTranscoder), JJ.wasmZSTDDecoder && (cJ.ZSTDDecoder.WasmModuleURL = JJ.wasmZSTDDecoder)), ZJ && (ZJ.wasmUASTCToASTC && (cJ.LiteTranscoder_UASTC_ASTC.WasmBinary = ZJ.wasmUASTCToASTC), ZJ.wasmUASTCToBC7 && (cJ.LiteTranscoder_UASTC_BC7.WasmBinary = ZJ.wasmUASTCToBC7), ZJ.wasmUASTCToRGBA_UNORM && (cJ.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = ZJ.wasmUASTCToRGBA_UNORM), ZJ.wasmUASTCToRGBA_SRGB && (cJ.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = ZJ.wasmUASTCToRGBA_SRGB), ZJ.wasmUASTCToR8_UNORM && (cJ.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = ZJ.wasmUASTCToR8_UNORM), ZJ.wasmUASTCToRG8_UNORM && (cJ.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = ZJ.wasmUASTCToRG8_UNORM), ZJ.jsMSCTranscoder && (cJ.MSCTranscoder.JSModule = ZJ.jsMSCTranscoder), ZJ.wasmMSCTranscoder && (cJ.MSCTranscoder.WasmBinary = ZJ.wasmMSCTranscoder), ZJ.wasmZSTDDecoder && (cJ.ZSTDDecoder.WasmBinary = ZJ.wasmZSTDDecoder))
    }

    function hJ(JJ) {
      let ZJ;
      "undefined" === typeof JJ && "undefined" !== typeof KTX2DECODER && (JJ = KTX2DECODER), onmessage = cJ => {
        if (cJ.data) switch (cJ.data.action) {
          case "init": {
            const eJ = cJ.data.urls;
            eJ && (eJ.jsDecoderModule && "undefined" === typeof JJ && (importScripts(eJ.jsDecoderModule), JJ = KTX2DECODER), iJ(eJ)), cJ.data.wasmBinaries && iJ(void 0, {
              ...cJ.data.wasmBinaries,
              jsDecoderModule: JJ
            }), ZJ = new JJ.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            JJ.KTX2Decoder.DefaultDecoderOptions = cJ.data.options;
            break;
          case "decode":
            ZJ.decode(cJ.data.data, cJ.data.caps, cJ.data.options).then((JJ => {
              const ZJ = [];
              for (let cJ = 0; cJ < JJ.mipmaps.length; ++cJ) {
                const eJ = JJ.mipmaps[cJ];
                eJ && eJ.data && ZJ.push(eJ.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: JJ
              }, ZJ)
            })).catch((JJ => {
              postMessage({
                action: "decoded",
                success: !1,
                HW: JJ
              })
            }))
        }
      }
    }! function(JJ) {
      JJ[JJ.ETC1S = 0] = "ETC1S", JJ[JJ.UASTC4x4 = 1] = "UASTC4x4", JJ[JJ.RGBA32 = 2] = "RGBA32"
    }(nJ || (nJ = {})),
    function(JJ) {
      JJ[JJ.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", JJ[JJ.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", JJ[JJ.BC7_RGBA = 1] = "BC7_RGBA", JJ[JJ.BC3_RGBA = 2] = "BC3_RGBA", JJ[JJ.BC1_RGB = 3] = "BC1_RGB", JJ[JJ.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", JJ[JJ.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", JJ[JJ.ETC2_RGBA = 6] = "ETC2_RGBA", JJ[JJ.ETC1_RGB = 7] = "ETC1_RGB", JJ[JJ.RGBA32 = 8] = "RGBA32", JJ[JJ.R8 = 9] = "R8", JJ[JJ.RG8 = 10] = "RG8"
    }(WJ || (WJ = {})),
    function(JJ) {
      JJ[JJ.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", JJ[JJ.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", JJ[JJ.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", JJ[JJ.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", JJ[JJ.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", JJ[JJ.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", JJ[JJ.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", JJ[JJ.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", JJ[JJ.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", JJ[JJ.RGBA8Format = 32856] = "RGBA8Format", JJ[JJ.R8Format = 33321] = "R8Format", JJ[JJ.RG8Format = 33323] = "RG8Format"
    }(PJ || (PJ = {}));
    class SJ {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(JJ) {
        if (SJ._WorkerPoolPromise || SJ._DecoderModulePromise) return;
        const ZJ = {
          wasmBaseUrl: FJ.h.ScriptBaseUrl,
          jsDecoderModule: FJ.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: FJ.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: FJ.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        JJ && "function" === typeof Worker && "undefined" !== typeof URL ? SJ._WorkerPoolPromise = new Promise((cJ => {
          const eJ = `${iJ}(${hJ})()`,
            sJ = URL.createObjectURL(new Blob([eJ], {
              type: "application/javascript"
            }));
          cJ(new xJ.c(JJ, (async () => await async function(JJ, ZJ, cJ) {
            return await new Promise(((eJ, sJ) => {
              const nJ = ZJ => {
                  JJ.removeEventListener("error", nJ), JJ.removeEventListener("message", WJ), sJ(ZJ)
                },
                WJ = ZJ => {
                  "init" === ZJ.data.action && (JJ.removeEventListener("error", nJ), JJ.removeEventListener("message", WJ), eJ(JJ))
                };
              JJ.addEventListener("error", nJ), JJ.addEventListener("message", WJ), JJ.postMessage({
                action: "init",
                urls: cJ,
                wasmBinaries: ZJ
              })
            }))
          }(new Worker(sJ), void 0, ZJ))))
        })) : "undefined" === typeof SJ._KTX2DecoderModule ? SJ._DecoderModulePromise = FJ.h.LoadBabylonScriptAsync(ZJ.jsDecoderModule).then((() => (SJ._KTX2DecoderModule = KTX2DECODER, SJ._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, SJ._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, iJ(ZJ, SJ._KTX2DecoderModule), new SJ._KTX2DecoderModule.KTX2Decoder))) : (SJ._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, SJ._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, SJ._DecoderModulePromise = Promise.resolve(new SJ._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SJ.DefaultNumWorkers;
        this._engine = JJ;
        const cJ = "object" === typeof ZJ && ZJ.workerPool || SJ.WorkerPool;
        if (cJ) SJ._WorkerPoolPromise = Promise.resolve(cJ);
        else {
          "object" === typeof ZJ ? SJ._KTX2DecoderModule = ZJ?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (SJ._KTX2DecoderModule = KTX2DECODER);
          const JJ = "number" === typeof ZJ ? ZJ : ZJ.numWorkers ?? SJ.DefaultNumWorkers;
          SJ._Initialize(JJ)
        }
      }
      async _uploadAsync(JJ, ZJ, cJ) {
        const eJ = await this._decodeAsync(JJ, cJ);
        this._createTexture(eJ, ZJ, cJ)
      }
      async _decodeAsync(JJ, ZJ) {
        const cJ = this._engine.getCaps(),
          eJ = {
            astc: !!cJ.astc,
            bptc: !!cJ.bptc,
            s3tc: !!cJ.s3tc,
            pvrtc: !!cJ.pvrtc,
            etc2: !!cJ.etc2,
            etc1: !!cJ.etc1
          };
        if (SJ._WorkerPoolPromise) {
          const cJ = await SJ._WorkerPoolPromise;
          return await new Promise(((sJ, nJ) => {
            cJ.push(((cJ, WJ) => {
              const PJ = JJ => {
                  cJ.removeEventListener("error", PJ), cJ.removeEventListener("message", xJ), nJ(JJ), WJ()
                },
                xJ = JJ => {
                  "decoded" === JJ.data.action && (cJ.removeEventListener("error", PJ), cJ.removeEventListener("message", xJ), JJ.data.success ? sJ(JJ.data.decodedData) : nJ({
                    message: JJ.data.HW
                  }), WJ())
                };
              cJ.addEventListener("error", PJ), cJ.addEventListener("message", xJ), cJ.postMessage({
                action: "setDefaultDecoderOptions",
                options: SJ.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const FJ = new Uint8Array(JJ.byteLength);
              FJ.set(new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength)), cJ.postMessage({
                action: "decode",
                data: FJ,
                caps: eJ,
                options: ZJ
              }, [FJ.buffer])
            }))
          }))
        }
        if (SJ._DecoderModulePromise) {
          const eJ = await SJ._DecoderModulePromise;
          return SJ.DefaultDecoderOptions.isDirty && (SJ._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = SJ.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((sJ, nJ) => {
            eJ.decode(JJ, cJ, ZJ).then((JJ => {
              sJ(JJ)
            })).catch((JJ => {
              nJ({
                message: JJ
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(JJ, ZJ, cJ) {
        if ((JJ.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, ZJ), cJ && (cJ.transcodedFormat = JJ.transcodedFormat, cJ.isInGammaSpace = JJ.isInGammaSpace, cJ.hasAlpha = JJ.hasAlpha, cJ.transcoderName = JJ.transcoderName);
        let eJ = !0;
        switch (JJ.transcodedFormat) {
          case 32856:
            ZJ.type = 0, ZJ.format = 5;
            break;
          case 33321:
            ZJ.type = 0, ZJ.format = 6;
            break;
          case 33323:
            ZJ.type = 0, ZJ.format = 7;
            break;
          default:
            ZJ.format = JJ.transcodedFormat, eJ = !1
        }
        if (ZJ._gammaSpace = JJ.isInGammaSpace, ZJ.generateMipMaps = JJ.mipmaps.length > 1, ZJ.width = JJ.mipmaps[0].width, ZJ.height = JJ.mipmaps[0].height, JJ.errors) throw new Error("KTX2 container - could not transcode the data. " + JJ.errors);
        for (let sJ = 0; sJ < JJ.mipmaps.length; ++sJ) {
          const cJ = JJ.mipmaps[sJ];
          if (!cJ || !cJ.data) throw new Error("KTX2 container - could not transcode one of the image");
          eJ ? (ZJ.width = cJ.width, ZJ.height = cJ.height, this._engine._uploadDataToTextureDirectly(ZJ, cJ.data, 0, sJ, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ZJ, JJ.transcodedFormat, cJ.width, cJ.height, cJ.data, 0, sJ)
        }
        ZJ._extension = ".ktx2", ZJ.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(JJ) {
        if (JJ.byteLength >= 12) {
          const ZJ = new Uint8Array(JJ.buffer, JJ.byteOffset, 12);
          if (171 === ZJ[0] && 75 === ZJ[1] && 84 === ZJ[2] && 88 === ZJ[3] && 32 === ZJ[4] && 50 === ZJ[5] && 48 === ZJ[6] && 187 === ZJ[7] && 13 === ZJ[8] && 10 === ZJ[9] && 26 === ZJ[10] && 10 === ZJ[11]) return !0
        }
        return !1
      }
    }

    function RJ(JJ) {
      switch (JJ) {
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
    SJ.URLConfig = {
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
    }, SJ.DefaultNumWorkers = SJ.GetDefaultNumWorkers(), SJ.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(JJ) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== JJ && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = JJ, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(JJ) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== JJ && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = JJ, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(JJ) {
        this._forceRGBA !== JJ && (this._forceRGBA = JJ, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(JJ) {
        this._forceR8 !== JJ && (this._forceR8 = JJ, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(JJ) {
        this._forceRG8 !== JJ && (this._forceRG8 = JJ, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(JJ) {
        this._bypassTranscoders !== JJ && (this._bypassTranscoders = JJ, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const JJ = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (JJ.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (JJ.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (JJ.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (JJ.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (JJ.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (JJ.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [WJ.BC1_RGB, WJ.BC3_RGBA],
            yes: {
              transcodeFormat: WJ.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = JJ, JJ
      }
    };
    class CJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(JJ, ZJ, cJ, eJ) {
        if (Array.isArray(JJ)) return;
        ZJ._invertVScale = !ZJ.invertY;
        const nJ = ZJ.TC(),
          WJ = new sJ(JJ, 6),
          PJ = RJ(WJ.glInternalFormat);
        null !== PJ ? (ZJ.format = PJ, ZJ._useSRGBBuffer = nJ._getUseSRGBBuffer(!0, !ZJ.generateMipMaps), ZJ._gammaSpace = !0) : ZJ.format = WJ.glInternalFormat;
        const xJ = WJ.numberOfMipmapLevels > 1 && ZJ.generateMipMaps;
        nJ._unpackFlipY(!0), WJ.uploadLevels(ZJ, ZJ.generateMipMaps), ZJ.width = WJ.pixelWidth, ZJ.height = WJ.pixelHeight, nJ._setCubeMapTextureParams(ZJ, xJ, WJ.numberOfMipmapLevels - 1), ZJ.isReady = !0, ZJ.onLoadedObservable.notifyObservers(ZJ), ZJ.onLoadedObservable.clear(), eJ && eJ()
      }
      loadData(JJ, ZJ, cJ, nJ) {
        if (sJ.IsValid(JJ)) {
          ZJ._invertVScale = !ZJ.invertY;
          const eJ = new sJ(JJ, 1),
            nJ = RJ(eJ.glInternalFormat);
          null !== nJ ? (ZJ.format = nJ, ZJ._useSRGBBuffer = ZJ.TC()._getUseSRGBBuffer(!0, !ZJ.generateMipMaps), ZJ._gammaSpace = !0) : ZJ.format = eJ.glInternalFormat, cJ(eJ.pixelWidth, eJ.pixelHeight, ZJ.generateMipMaps, !0, (() => {
            eJ.uploadLevels(ZJ, ZJ.generateMipMaps)
          }), eJ.isInvalid)
        } else if (SJ.IsValid(JJ)) {
          new SJ(ZJ.TC())._uploadAsync(JJ, ZJ, nJ).then((() => {
            cJ(ZJ.width, ZJ.height, ZJ.generateMipMaps, !0, (() => {}), !1)
          }), (JJ => {
            eJ.b.Warn(`Failed to load KTX2 texture data: ${JJ.message}`), cJ(0, 0, !1, !1, (() => {}), !0)
          }))
        } else eJ.b.Error("texture missing KTX identifier"), cJ(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  54453: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    class eJ {
      constructor(JJ) {
        this._pendingActions = new Array, this._workerInfos = JJ.map((JJ => ({
          workerPromise: Promise.resolve(JJ),
          idle: !0
        })))
      }
      dispose() {
        for (const JJ of this._workerInfos) JJ.workerPromise.then((JJ => {
          JJ.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(JJ) {
        this._executeOnIdleWorker(JJ) || this._pendingActions.push(JJ)
      }
      _executeOnIdleWorker(JJ) {
        for (const ZJ of this._workerInfos)
          if (ZJ.idle) return this._execute(ZJ, JJ), !0;
        return !1
      }
      _execute(JJ, ZJ) {
        JJ.idle = !1, JJ.workerPromise.then((cJ => {
          ZJ(cJ, (() => {
            const ZJ = this._pendingActions.shift();
            ZJ ? this._execute(JJ, ZJ) : JJ.idle = !0
          }))
        }))
      }
    }
    class sJ extends eJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.DefaultOptions;
        super([]), this._maxWorkers = JJ, this._createWorkerAsync = ZJ, this._options = cJ
      }
      push(JJ) {
        if (!this._executeOnIdleWorker(JJ))
          if (this._workerInfos.length < this._maxWorkers) {
            const ZJ = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ZJ), this._execute(ZJ, JJ)
          } else this._pendingActions.push(JJ)
      }
      _execute(JJ, ZJ) {
        JJ.timeoutId && (clearTimeout(JJ.timeoutId), delete JJ.timeoutId), super._execute(JJ, ((cJ, eJ) => {
          ZJ(cJ, (() => {
            eJ(), JJ.idle && (JJ.timeoutId = setTimeout((() => {
              JJ.workerPromise.then((JJ => {
                JJ.terminate()
              }));
              const ZJ = this._workerInfos.indexOf(JJ); - 1 !== ZJ && this._workerInfos.splice(ZJ, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    sJ.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);