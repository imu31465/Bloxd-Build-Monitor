export const id = 647;
export const ids = [647];
export const modules = {
  55240: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _KTXTextureLoader: () => lF
    });
    var HF = pF(41093);
    class oF {
      constructor(FF, jF) {
        if (this.data = FF, this.isInvalid = !1, !oF.IsValid(FF)) return this.isInvalid = !0, void HF.e.Error("texture missing KTX identifier");
        const pF = Uint32Array.BYTES_PER_ELEMENT,
          vF = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * pF),
          WF = 67305985 === vF.getUint32(0, !0);
        return this.glType = vF.getUint32(1 * pF, WF), this.glTypeSize = vF.getUint32(2 * pF, WF), this.glFormat = vF.getUint32(3 * pF, WF), this.glInternalFormat = vF.getUint32(4 * pF, WF), this.glBaseInternalFormat = vF.getUint32(5 * pF, WF), this.pixelWidth = vF.getUint32(6 * pF, WF), this.pixelHeight = vF.getUint32(7 * pF, WF), this.pixelDepth = vF.getUint32(8 * pF, WF), this.numberOfArrayElements = vF.getUint32(9 * pF, WF), this.numberOfFaces = vF.getUint32(10 * pF, WF), this.numberOfMipmapLevels = vF.getUint32(11 * pF, WF), this.bytesOfKeyValueData = vF.getUint32(12 * pF, WF), 0 !== this.glType ? (HF.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (HF.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (HF.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== jF ? (HF.e.Error("number of faces expected" + jF + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = oF.COMPRESSED_2D))
      }
      uploadLevels(FF, jF) {
        switch (this.loadType) {
          case oF.COMPRESSED_2D:
            this._upload2DCompressedLevels(FF, jF);
          case oF.TEX_2D:
          case oF.COMPRESSED_3D:
          case oF.TEX_3D:
        }
      }
      _upload2DCompressedLevels(FF, jF) {
        let pF = oF.HEADER_LEN + this.bytesOfKeyValueData,
          HF = this.pixelWidth,
          vF = this.pixelHeight;
        const WF = jF ? this.numberOfMipmapLevels : 1;
        for (let oF = 0; oF < WF; oF++) {
          const jF = new Int32Array(this.data.buffer, this.data.byteOffset + pF, 1)[0];
          pF += 4;
          for (let WF = 0; WF < this.numberOfFaces; WF++) {
            const tF = new Uint8Array(this.data.buffer, this.data.byteOffset + pF, jF);
            FF.Gl()._uploadCompressedDataToTextureDirectly(FF, FF.format, HF, vF, tF, WF, oF), pF += jF, pF += 3 - (jF + 3) % 4
          }
          HF = Math.max(1, .5 * HF), vF = Math.max(1, .5 * vF)
        }
      }
      static IsValid(FF) {
        if (FF.byteLength >= 12) {
          const jF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
          if (171 === jF[0] && 75 === jF[1] && 84 === jF[2] && 88 === jF[3] && 32 === jF[4] && 49 === jF[5] && 49 === jF[6] && 187 === jF[7] && 13 === jF[8] && 10 === jF[9] && 26 === jF[10] && 10 === jF[11]) return !0
        }
        return !1
      }
    }
    oF.HEADER_LEN = 64, oF.COMPRESSED_2D = 0, oF.COMPRESSED_3D = 1, oF.TEX_2D = 2, oF.TEX_3D = 3;
    var vF, WF, tF, KF = pF(55242),
      zF = pF(42910);

    function CF(FF, jF) {
      const pF = jF?.jsDecoderModule || KTX2DECODER;
      FF && (FF.wasmBaseUrl && (pF.Transcoder.WasmBaseUrl = FF.wasmBaseUrl), FF.wasmUASTCToASTC && (pF.LiteTranscoder_UASTC_ASTC.WasmModuleURL = FF.wasmUASTCToASTC), FF.wasmUASTCToBC7 && (pF.LiteTranscoder_UASTC_BC7.WasmModuleURL = FF.wasmUASTCToBC7), FF.wasmUASTCToRGBA_UNORM && (pF.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = FF.wasmUASTCToRGBA_UNORM), FF.wasmUASTCToRGBA_SRGB && (pF.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = FF.wasmUASTCToRGBA_SRGB), FF.wasmUASTCToR8_UNORM && (pF.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = FF.wasmUASTCToR8_UNORM), FF.wasmUASTCToRG8_UNORM && (pF.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = FF.wasmUASTCToRG8_UNORM), FF.jsMSCTranscoder && (pF.MSCTranscoder.JSModuleURL = FF.jsMSCTranscoder), FF.wasmMSCTranscoder && (pF.MSCTranscoder.WasmModuleURL = FF.wasmMSCTranscoder), FF.wasmZSTDDecoder && (pF.ZSTDDecoder.WasmModuleURL = FF.wasmZSTDDecoder)), jF && (jF.wasmUASTCToASTC && (pF.LiteTranscoder_UASTC_ASTC.WasmBinary = jF.wasmUASTCToASTC), jF.wasmUASTCToBC7 && (pF.LiteTranscoder_UASTC_BC7.WasmBinary = jF.wasmUASTCToBC7), jF.wasmUASTCToRGBA_UNORM && (pF.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = jF.wasmUASTCToRGBA_UNORM), jF.wasmUASTCToRGBA_SRGB && (pF.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = jF.wasmUASTCToRGBA_SRGB), jF.wasmUASTCToR8_UNORM && (pF.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = jF.wasmUASTCToR8_UNORM), jF.wasmUASTCToRG8_UNORM && (pF.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = jF.wasmUASTCToRG8_UNORM), jF.jsMSCTranscoder && (pF.MSCTranscoder.JSModule = jF.jsMSCTranscoder), jF.wasmMSCTranscoder && (pF.MSCTranscoder.WasmBinary = jF.wasmMSCTranscoder), jF.wasmZSTDDecoder && (pF.ZSTDDecoder.WasmBinary = jF.wasmZSTDDecoder))
    }

    function qF(FF) {
      let jF;
      "undefined" === typeof FF && "undefined" !== typeof KTX2DECODER && (FF = KTX2DECODER), onmessage = pF => {
        if (pF.data) switch (pF.data.action) {
          case "init": {
            const HF = pF.data.urls;
            HF && (HF.jsDecoderModule && "undefined" === typeof FF && (importScripts(HF.jsDecoderModule), FF = KTX2DECODER), CF(HF)), pF.data.wasmBinaries && CF(void 0, {
              ...pF.data.wasmBinaries,
              jsDecoderModule: FF
            }), jF = new FF.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            FF.KTX2Decoder.DefaultDecoderOptions = pF.data.options;
            break;
          case "decode":
            jF.decode(pF.data.data, pF.data.caps, pF.data.options).then((FF => {
              const jF = [];
              for (let pF = 0; pF < FF.mipmaps.length; ++pF) {
                const HF = FF.mipmaps[pF];
                HF && HF.data && jF.push(HF.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: FF
              }, jF)
            })).catch((FF => {
              postMessage({
                action: "decoded",
                success: !1,
                fW: FF
              })
            }))
        }
      }
    }! function(FF) {
      FF[FF.ETC1S = 0] = "ETC1S", FF[FF.UASTC4x4 = 1] = "UASTC4x4", FF[FF.RGBA32 = 2] = "RGBA32"
    }(vF || (vF = {})),
    function(FF) {
      FF[FF.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", FF[FF.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", FF[FF.BC7_RGBA = 1] = "BC7_RGBA", FF[FF.BC3_RGBA = 2] = "BC3_RGBA", FF[FF.BC1_RGB = 3] = "BC1_RGB", FF[FF.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", FF[FF.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", FF[FF.ETC2_RGBA = 6] = "ETC2_RGBA", FF[FF.ETC1_RGB = 7] = "ETC1_RGB", FF[FF.RGBA32 = 8] = "RGBA32", FF[FF.R8 = 9] = "R8", FF[FF.RG8 = 10] = "RG8"
    }(WF || (WF = {})),
    function(FF) {
      FF[FF.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", FF[FF.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", FF[FF.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", FF[FF.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", FF[FF.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", FF[FF.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", FF[FF.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", FF[FF.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", FF[FF.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", FF[FF.RGBA8Format = 32856] = "RGBA8Format", FF[FF.R8Format = 33321] = "R8Format", FF[FF.RG8Format = 33323] = "RG8Format"
    }(tF || (tF = {}));
    class gF {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(FF) {
        if (gF._WorkerPoolPromise || gF._DecoderModulePromise) return;
        const jF = {
          wasmBaseUrl: zF.l.ScriptBaseUrl,
          jsDecoderModule: zF.l.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: zF.l.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: zF.l.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: zF.l.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: zF.l.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        FF && "function" === typeof Worker && "undefined" !== typeof URL ? gF._WorkerPoolPromise = new Promise((pF => {
          const HF = `${CF}(${qF})()`,
            oF = URL.createObjectURL(new Blob([HF], {
              type: "application/javascript"
            }));
          pF(new KF.e(FF, (async () => await async function(FF, jF, pF) {
            return await new Promise(((HF, oF) => {
              const vF = jF => {
                  FF.removeEventListener("error", vF), FF.removeEventListener("message", WF), oF(jF)
                },
                WF = jF => {
                  "init" === jF.data.action && (FF.removeEventListener("error", vF), FF.removeEventListener("message", WF), HF(FF))
                };
              FF.addEventListener("error", vF), FF.addEventListener("message", WF), FF.postMessage({
                action: "init",
                urls: pF,
                wasmBinaries: jF
              })
            }))
          }(new Worker(oF), void 0, jF))))
        })) : "undefined" === typeof gF._KTX2DecoderModule ? gF._DecoderModulePromise = zF.l.LoadBabylonScriptAsync(jF.jsDecoderModule).then((() => (gF._KTX2DecoderModule = KTX2DECODER, gF._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, gF._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, CF(jF, gF._KTX2DecoderModule), new gF._KTX2DecoderModule.KTX2Decoder))) : (gF._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, gF._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, gF._DecoderModulePromise = Promise.resolve(new gF._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF.DefaultNumWorkers;
        this._engine = FF;
        const pF = "object" === typeof jF && jF.workerPool || gF.WorkerPool;
        if (pF) gF._WorkerPoolPromise = Promise.resolve(pF);
        else {
          "object" === typeof jF ? gF._KTX2DecoderModule = jF?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (gF._KTX2DecoderModule = KTX2DECODER);
          const FF = "number" === typeof jF ? jF : jF.numWorkers ?? gF.DefaultNumWorkers;
          gF._Initialize(FF)
        }
      }
      async _uploadAsync(FF, jF, pF) {
        const HF = await this._decodeAsync(FF, pF);
        this._createTexture(HF, jF, pF)
      }
      async _decodeAsync(FF, jF) {
        const pF = this._engine.getCaps(),
          HF = {
            astc: !!pF.astc,
            bptc: !!pF.bptc,
            s3tc: !!pF.s3tc,
            pvrtc: !!pF.pvrtc,
            etc2: !!pF.etc2,
            etc1: !!pF.etc1
          };
        if (gF._WorkerPoolPromise) {
          const pF = await gF._WorkerPoolPromise;
          return await new Promise(((oF, vF) => {
            pF.push(((pF, WF) => {
              const tF = FF => {
                  pF.removeEventListener("error", tF), pF.removeEventListener("message", KF), vF(FF), WF()
                },
                KF = FF => {
                  "decoded" === FF.data.action && (pF.removeEventListener("error", tF), pF.removeEventListener("message", KF), FF.data.success ? oF(FF.data.decodedData) : vF({
                    message: FF.data.fW
                  }), WF())
                };
              pF.addEventListener("error", tF), pF.addEventListener("message", KF), pF.postMessage({
                action: "setDefaultDecoderOptions",
                options: gF.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const zF = new Uint8Array(FF.byteLength);
              zF.set(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength)), pF.postMessage({
                action: "decode",
                data: zF,
                caps: HF,
                options: jF
              }, [zF.buffer])
            }))
          }))
        }
        if (gF._DecoderModulePromise) {
          const HF = await gF._DecoderModulePromise;
          return gF.DefaultDecoderOptions.isDirty && (gF._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = gF.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((oF, vF) => {
            HF.decode(FF, pF, jF).then((FF => {
              oF(FF)
            })).catch((FF => {
              vF({
                message: FF
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(FF, jF, pF) {
        if ((FF.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, jF), pF && (pF.transcodedFormat = FF.transcodedFormat, pF.isInGammaSpace = FF.isInGammaSpace, pF.hasAlpha = FF.hasAlpha, pF.transcoderName = FF.transcoderName);
        let HF = !0;
        switch (FF.transcodedFormat) {
          case 32856:
            jF.type = 0, jF.format = 5;
            break;
          case 33321:
            jF.type = 0, jF.format = 6;
            break;
          case 33323:
            jF.type = 0, jF.format = 7;
            break;
          default:
            jF.format = FF.transcodedFormat, HF = !1
        }
        if (jF._gammaSpace = FF.isInGammaSpace, jF.generateMipMaps = FF.mipmaps.length > 1, jF.width = FF.mipmaps[0].width, jF.height = FF.mipmaps[0].height, FF.errors) throw new Error("KTX2 container - could not transcode the data. " + FF.errors);
        for (let oF = 0; oF < FF.mipmaps.length; ++oF) {
          const pF = FF.mipmaps[oF];
          if (!pF || !pF.data) throw new Error("KTX2 container - could not transcode one of the image");
          HF ? (jF.width = pF.width, jF.height = pF.height, this._engine._uploadDataToTextureDirectly(jF, pF.data, 0, oF, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(jF, FF.transcodedFormat, pF.width, pF.height, pF.data, 0, oF)
        }
        jF._extension = ".ktx2", jF.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(FF) {
        if (FF.byteLength >= 12) {
          const jF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
          if (171 === jF[0] && 75 === jF[1] && 84 === jF[2] && 88 === jF[3] && 32 === jF[4] && 50 === jF[5] && 48 === jF[6] && 187 === jF[7] && 13 === jF[8] && 10 === jF[9] && 26 === jF[10] && 10 === jF[11]) return !0
        }
        return !1
      }
    }

    function iF(FF) {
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
    gF.URLConfig = {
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
    }, gF.DefaultNumWorkers = gF.GetDefaultNumWorkers(), gF.DefaultDecoderOptions = new class {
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
            transcodeFormat: [WF.BC1_RGB, WF.BC3_RGBA],
            yes: {
              transcodeFormat: WF.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = FF, FF
      }
    };
    class lF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, jF, pF, HF) {
        if (Array.isArray(FF)) return;
        jF._invertVScale = !jF.invertY;
        const vF = jF.Gl(),
          WF = new oF(FF, 6),
          tF = iF(WF.glInternalFormat);
        null !== tF ? (jF.format = tF, jF._useSRGBBuffer = vF._getUseSRGBBuffer(!0, !jF.generateMipMaps), jF._gammaSpace = !0) : jF.format = WF.glInternalFormat;
        const KF = WF.numberOfMipmapLevels > 1 && jF.generateMipMaps;
        vF._unpackFlipY(!0), WF.uploadLevels(jF, jF.generateMipMaps), jF.width = WF.pixelWidth, jF.height = WF.pixelHeight, vF._setCubeMapTextureParams(jF, KF, WF.numberOfMipmapLevels - 1), jF.isReady = !0, jF.onLoadedObservable.notifyObservers(jF), jF.onLoadedObservable.clear(), HF && HF()
      }
      loadData(FF, jF, pF, vF) {
        if (oF.IsValid(FF)) {
          jF._invertVScale = !jF.invertY;
          const HF = new oF(FF, 1),
            vF = iF(HF.glInternalFormat);
          null !== vF ? (jF.format = vF, jF._useSRGBBuffer = jF.Gl()._getUseSRGBBuffer(!0, !jF.generateMipMaps), jF._gammaSpace = !0) : jF.format = HF.glInternalFormat, pF(HF.pixelWidth, HF.pixelHeight, jF.generateMipMaps, !0, (() => {
            HF.uploadLevels(jF, jF.generateMipMaps)
          }), HF.isInvalid)
        } else if (gF.IsValid(FF)) {
          new gF(jF.Gl())._uploadAsync(FF, jF, vF).then((() => {
            pF(jF.width, jF.height, jF.generateMipMaps, !0, (() => {}), !1)
          }), (FF => {
            HF.e.Warn(`Failed to load KTX2 texture data: ${FF.message}`), pF(0, 0, !1, !1, (() => {}), !0)
          }))
        } else HF.e.Error("texture missing KTX identifier"), pF(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  55242: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    class HF {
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
        for (const jF of this._workerInfos)
          if (jF.idle) return this._execute(jF, FF), !0;
        return !1
      }
      _execute(FF, jF) {
        FF.idle = !1, FF.workerPromise.then((pF => {
          jF(pF, (() => {
            const jF = this._pendingActions.shift();
            jF ? this._execute(FF, jF) : FF.idle = !0
          }))
        }))
      }
    }
    class oF extends HF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.DefaultOptions;
        super([]), this._maxWorkers = FF, this._createWorkerAsync = jF, this._options = pF
      }
      push(FF) {
        if (!this._executeOnIdleWorker(FF))
          if (this._workerInfos.length < this._maxWorkers) {
            const jF = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(jF), this._execute(jF, FF)
          } else this._pendingActions.push(FF)
      }
      _execute(FF, jF) {
        FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((pF, HF) => {
          jF(pF, (() => {
            HF(), FF.idle && (FF.timeoutId = setTimeout((() => {
              FF.workerPromise.then((FF => {
                FF.terminate()
              }));
              const jF = this._workerInfos.indexOf(FF); - 1 !== jF && this._workerInfos.splice(jF, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    oF.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);