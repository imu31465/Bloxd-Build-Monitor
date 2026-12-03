export const id = 666;
export const ids = [666];
export const modules = {
  56731: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _KTXTextureLoader: () => JI
    });
    var WI = sI(41907);
    class QI {
      constructor(II, RI) {
        if (this.data = II, this.isInvalid = !1, !QI.IsValid(II)) return this.isInvalid = !0, void WI.c.Error("texture missing KTX identifier");
        const sI = Uint32Array.BYTES_PER_ELEMENT,
          TI = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * sI),
          eI = 67305985 === TI.getUint32(0, !0);
        return this.glType = TI.getUint32(1 * sI, eI), this.glTypeSize = TI.getUint32(2 * sI, eI), this.glFormat = TI.getUint32(3 * sI, eI), this.glInternalFormat = TI.getUint32(4 * sI, eI), this.glBaseInternalFormat = TI.getUint32(5 * sI, eI), this.pixelWidth = TI.getUint32(6 * sI, eI), this.pixelHeight = TI.getUint32(7 * sI, eI), this.pixelDepth = TI.getUint32(8 * sI, eI), this.numberOfArrayElements = TI.getUint32(9 * sI, eI), this.numberOfFaces = TI.getUint32(10 * sI, eI), this.numberOfMipmapLevels = TI.getUint32(11 * sI, eI), this.bytesOfKeyValueData = TI.getUint32(12 * sI, eI), 0 !== this.glType ? (WI.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (WI.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (WI.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== RI ? (WI.c.Error("number of faces expected" + RI + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = QI.COMPRESSED_2D))
      }
      uploadLevels(II, RI) {
        switch (this.loadType) {
          case QI.COMPRESSED_2D:
            this._upload2DCompressedLevels(II, RI);
          case QI.TEX_2D:
          case QI.COMPRESSED_3D:
          case QI.TEX_3D:
        }
      }
      _upload2DCompressedLevels(II, RI) {
        let sI = QI.HEADER_LEN + this.bytesOfKeyValueData,
          WI = this.pixelWidth,
          TI = this.pixelHeight;
        const eI = RI ? this.numberOfMipmapLevels : 1;
        for (let QI = 0; QI < eI; QI++) {
          const RI = new Int32Array(this.data.buffer, this.data.byteOffset + sI, 1)[0];
          sI += 4;
          for (let eI = 0; eI < this.numberOfFaces; eI++) {
            const gI = new Uint8Array(this.data.buffer, this.data.byteOffset + sI, RI);
            II.iJ()._uploadCompressedDataToTextureDirectly(II, II.format, WI, TI, gI, eI, QI), sI += RI, sI += 3 - (RI + 3) % 4
          }
          WI = Math.max(1, .5 * WI), TI = Math.max(1, .5 * TI)
        }
      }
      static IsValid(II) {
        if (II.byteLength >= 12) {
          const RI = new Uint8Array(II.buffer, II.byteOffset, 12);
          if (171 === RI[0] && 75 === RI[1] && 84 === RI[2] && 88 === RI[3] && 32 === RI[4] && 49 === RI[5] && 49 === RI[6] && 187 === RI[7] && 13 === RI[8] && 10 === RI[9] && 26 === RI[10] && 10 === RI[11]) return !0
        }
        return !1
      }
    }
    QI.HEADER_LEN = 64, QI.COMPRESSED_2D = 0, QI.COMPRESSED_3D = 1, QI.TEX_2D = 2, QI.TEX_3D = 3;
    var TI, eI, gI, MI = sI(56735),
      OI = sI(43721);

    function lI(II, RI) {
      const sI = RI?.jsDecoderModule || KTX2DECODER;
      II && (II.wasmBaseUrl && (sI.Transcoder.WasmBaseUrl = II.wasmBaseUrl), II.wasmUASTCToASTC && (sI.LiteTranscoder_UASTC_ASTC.WasmModuleURL = II.wasmUASTCToASTC), II.wasmUASTCToBC7 && (sI.LiteTranscoder_UASTC_BC7.WasmModuleURL = II.wasmUASTCToBC7), II.wasmUASTCToRGBA_UNORM && (sI.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = II.wasmUASTCToRGBA_UNORM), II.wasmUASTCToRGBA_SRGB && (sI.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = II.wasmUASTCToRGBA_SRGB), II.wasmUASTCToR8_UNORM && (sI.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = II.wasmUASTCToR8_UNORM), II.wasmUASTCToRG8_UNORM && (sI.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = II.wasmUASTCToRG8_UNORM), II.jsMSCTranscoder && (sI.MSCTranscoder.JSModuleURL = II.jsMSCTranscoder), II.wasmMSCTranscoder && (sI.MSCTranscoder.WasmModuleURL = II.wasmMSCTranscoder), II.wasmZSTDDecoder && (sI.ZSTDDecoder.WasmModuleURL = II.wasmZSTDDecoder)), RI && (RI.wasmUASTCToASTC && (sI.LiteTranscoder_UASTC_ASTC.WasmBinary = RI.wasmUASTCToASTC), RI.wasmUASTCToBC7 && (sI.LiteTranscoder_UASTC_BC7.WasmBinary = RI.wasmUASTCToBC7), RI.wasmUASTCToRGBA_UNORM && (sI.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = RI.wasmUASTCToRGBA_UNORM), RI.wasmUASTCToRGBA_SRGB && (sI.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = RI.wasmUASTCToRGBA_SRGB), RI.wasmUASTCToR8_UNORM && (sI.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = RI.wasmUASTCToR8_UNORM), RI.wasmUASTCToRG8_UNORM && (sI.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = RI.wasmUASTCToRG8_UNORM), RI.jsMSCTranscoder && (sI.MSCTranscoder.JSModule = RI.jsMSCTranscoder), RI.wasmMSCTranscoder && (sI.MSCTranscoder.WasmBinary = RI.wasmMSCTranscoder), RI.wasmZSTDDecoder && (sI.ZSTDDecoder.WasmBinary = RI.wasmZSTDDecoder))
    }

    function AI(II) {
      let RI;
      "undefined" === typeof II && "undefined" !== typeof KTX2DECODER && (II = KTX2DECODER), onmessage = sI => {
        if (sI.data) switch (sI.data.action) {
          case "init": {
            const WI = sI.data.urls;
            WI && (WI.jsDecoderModule && "undefined" === typeof II && (importScripts(WI.jsDecoderModule), II = KTX2DECODER), lI(WI)), sI.data.wasmBinaries && lI(void 0, {
              ...sI.data.wasmBinaries,
              jsDecoderModule: II
            }), RI = new II.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            II.KTX2Decoder.DefaultDecoderOptions = sI.data.options;
            break;
          case "decode":
            RI.decode(sI.data.data, sI.data.caps, sI.data.options).then((II => {
              const RI = [];
              for (let sI = 0; sI < II.mipmaps.length; ++sI) {
                const WI = II.mipmaps[sI];
                WI && WI.data && RI.push(WI.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: II
              }, RI)
            })).catch((II => {
              postMessage({
                action: "decoded",
                success: !1,
                BM: II
              })
            }))
        }
      }
    }! function(II) {
      II[II.ETC1S = 0] = "ETC1S", II[II.UASTC4x4 = 1] = "UASTC4x4", II[II.RGBA32 = 2] = "RGBA32"
    }(TI || (TI = {})),
    function(II) {
      II[II.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", II[II.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", II[II.BC7_RGBA = 1] = "BC7_RGBA", II[II.BC3_RGBA = 2] = "BC3_RGBA", II[II.BC1_RGB = 3] = "BC1_RGB", II[II.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", II[II.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", II[II.ETC2_RGBA = 6] = "ETC2_RGBA", II[II.ETC1_RGB = 7] = "ETC1_RGB", II[II.RGBA32 = 8] = "RGBA32", II[II.R8 = 9] = "R8", II[II.RG8 = 10] = "RG8"
    }(eI || (eI = {})),
    function(II) {
      II[II.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", II[II.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", II[II.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", II[II.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", II[II.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", II[II.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", II[II.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", II[II.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", II[II.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", II[II.RGBA8Format = 32856] = "RGBA8Format", II[II.R8Format = 33321] = "R8Format", II[II.RG8Format = 33323] = "RG8Format"
    }(gI || (gI = {}));
    class cI {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(II) {
        if (cI._WorkerPoolPromise || cI._DecoderModulePromise) return;
        const RI = {
          wasmBaseUrl: OI.j.ScriptBaseUrl,
          jsDecoderModule: OI.j.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: OI.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: OI.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: OI.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: OI.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: OI.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: OI.j.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: OI.j.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: OI.j.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: OI.j.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        II && "function" === typeof Worker && "undefined" !== typeof URL ? cI._WorkerPoolPromise = new Promise((sI => {
          const WI = `${lI}(${AI})()`,
            QI = URL.createObjectURL(new Blob([WI], {
              type: "application/javascript"
            }));
          sI(new MI.c(II, (async () => await async function(II, RI, sI) {
            return await new Promise(((WI, QI) => {
              const TI = RI => {
                  II.removeEventListener("error", TI), II.removeEventListener("message", eI), QI(RI)
                },
                eI = RI => {
                  "init" === RI.data.action && (II.removeEventListener("error", TI), II.removeEventListener("message", eI), WI(II))
                };
              II.addEventListener("error", TI), II.addEventListener("message", eI), II.postMessage({
                action: "init",
                urls: sI,
                wasmBinaries: RI
              })
            }))
          }(new Worker(QI), void 0, RI))))
        })) : "undefined" === typeof cI._KTX2DecoderModule ? cI._DecoderModulePromise = OI.j.LoadBabylonScriptAsync(RI.jsDecoderModule).then((() => (cI._KTX2DecoderModule = KTX2DECODER, cI._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, cI._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, lI(RI, cI._KTX2DecoderModule), new cI._KTX2DecoderModule.KTX2Decoder))) : (cI._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, cI._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, cI._DecoderModulePromise = Promise.resolve(new cI._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI.DefaultNumWorkers;
        this._engine = II;
        const sI = "object" === typeof RI && RI.workerPool || cI.WorkerPool;
        if (sI) cI._WorkerPoolPromise = Promise.resolve(sI);
        else {
          "object" === typeof RI ? cI._KTX2DecoderModule = RI?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (cI._KTX2DecoderModule = KTX2DECODER);
          const II = "number" === typeof RI ? RI : RI.numWorkers ?? cI.DefaultNumWorkers;
          cI._Initialize(II)
        }
      }
      async _uploadAsync(II, RI, sI) {
        const WI = await this._decodeAsync(II, sI);
        this._createTexture(WI, RI, sI)
      }
      async _decodeAsync(II, RI) {
        const sI = this._engine.getCaps(),
          WI = {
            astc: !!sI.astc,
            bptc: !!sI.bptc,
            s3tc: !!sI.s3tc,
            pvrtc: !!sI.pvrtc,
            etc2: !!sI.etc2,
            etc1: !!sI.etc1
          };
        if (cI._WorkerPoolPromise) {
          const sI = await cI._WorkerPoolPromise;
          return await new Promise(((QI, TI) => {
            sI.push(((sI, eI) => {
              const gI = II => {
                  sI.removeEventListener("error", gI), sI.removeEventListener("message", MI), TI(II), eI()
                },
                MI = II => {
                  "decoded" === II.data.action && (sI.removeEventListener("error", gI), sI.removeEventListener("message", MI), II.data.success ? QI(II.data.decodedData) : TI({
                    message: II.data.BM
                  }), eI())
                };
              sI.addEventListener("error", gI), sI.addEventListener("message", MI), sI.postMessage({
                action: "setDefaultDecoderOptions",
                options: cI.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const OI = new Uint8Array(II.byteLength);
              OI.set(new Uint8Array(II.buffer, II.byteOffset, II.byteLength)), sI.postMessage({
                action: "decode",
                data: OI,
                caps: WI,
                options: RI
              }, [OI.buffer])
            }))
          }))
        }
        if (cI._DecoderModulePromise) {
          const WI = await cI._DecoderModulePromise;
          return cI.DefaultDecoderOptions.isDirty && (cI._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = cI.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((QI, TI) => {
            WI.decode(II, sI, RI).then((II => {
              QI(II)
            })).catch((II => {
              TI({
                message: II
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(II, RI, sI) {
        if ((II.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, RI), sI && (sI.transcodedFormat = II.transcodedFormat, sI.isInGammaSpace = II.isInGammaSpace, sI.hasAlpha = II.hasAlpha, sI.transcoderName = II.transcoderName);
        let WI = !0;
        switch (II.transcodedFormat) {
          case 32856:
            RI.type = 0, RI.format = 5;
            break;
          case 33321:
            RI.type = 0, RI.format = 6;
            break;
          case 33323:
            RI.type = 0, RI.format = 7;
            break;
          default:
            RI.format = II.transcodedFormat, WI = !1
        }
        if (RI._gammaSpace = II.isInGammaSpace, RI.generateMipMaps = II.mipmaps.length > 1, RI.width = II.mipmaps[0].width, RI.height = II.mipmaps[0].height, II.errors) throw new Error("KTX2 container - could not transcode the data. " + II.errors);
        for (let QI = 0; QI < II.mipmaps.length; ++QI) {
          const sI = II.mipmaps[QI];
          if (!sI || !sI.data) throw new Error("KTX2 container - could not transcode one of the image");
          WI ? (RI.width = sI.width, RI.height = sI.height, this._engine._uploadDataToTextureDirectly(RI, sI.data, 0, QI, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(RI, II.transcodedFormat, sI.width, sI.height, sI.data, 0, QI)
        }
        RI._extension = ".ktx2", RI.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(II) {
        if (II.byteLength >= 12) {
          const RI = new Uint8Array(II.buffer, II.byteOffset, 12);
          if (171 === RI[0] && 75 === RI[1] && 84 === RI[2] && 88 === RI[3] && 32 === RI[4] && 50 === RI[5] && 48 === RI[6] && 187 === RI[7] && 13 === RI[8] && 10 === RI[9] && 26 === RI[10] && 10 === RI[11]) return !0
        }
        return !1
      }
    }

    function zI(II) {
      switch (II) {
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
    cI.URLConfig = {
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
    }, cI.DefaultNumWorkers = cI.GetDefaultNumWorkers(), cI.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(II) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== II && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = II, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(II) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== II && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = II, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(II) {
        this._forceRGBA !== II && (this._forceRGBA = II, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(II) {
        this._forceR8 !== II && (this._forceR8 = II, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(II) {
        this._forceRG8 !== II && (this._forceRG8 = II, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(II) {
        this._bypassTranscoders !== II && (this._bypassTranscoders = II, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const II = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (II.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (II.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (II.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (II.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (II.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (II.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [eI.BC1_RGB, eI.BC3_RGBA],
            yes: {
              transcodeFormat: eI.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = II, II
      }
    };
    class JI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, RI, sI, WI) {
        if (Array.isArray(II)) return;
        RI._invertVScale = !RI.invertY;
        const TI = RI.iJ(),
          eI = new QI(II, 6),
          gI = zI(eI.glInternalFormat);
        null !== gI ? (RI.format = gI, RI._useSRGBBuffer = TI._getUseSRGBBuffer(!0, !RI.generateMipMaps), RI._gammaSpace = !0) : RI.format = eI.glInternalFormat;
        const MI = eI.numberOfMipmapLevels > 1 && RI.generateMipMaps;
        TI._unpackFlipY(!0), eI.uploadLevels(RI, RI.generateMipMaps), RI.width = eI.pixelWidth, RI.height = eI.pixelHeight, TI._setCubeMapTextureParams(RI, MI, eI.numberOfMipmapLevels - 1), RI.isReady = !0, RI.onLoadedObservable.notifyObservers(RI), RI.onLoadedObservable.clear(), WI && WI()
      }
      loadData(II, RI, sI, TI) {
        if (QI.IsValid(II)) {
          RI._invertVScale = !RI.invertY;
          const WI = new QI(II, 1),
            TI = zI(WI.glInternalFormat);
          null !== TI ? (RI.format = TI, RI._useSRGBBuffer = RI.iJ()._getUseSRGBBuffer(!0, !RI.generateMipMaps), RI._gammaSpace = !0) : RI.format = WI.glInternalFormat, sI(WI.pixelWidth, WI.pixelHeight, RI.generateMipMaps, !0, (() => {
            WI.uploadLevels(RI, RI.generateMipMaps)
          }), WI.isInvalid)
        } else if (cI.IsValid(II)) {
          new cI(RI.iJ())._uploadAsync(II, RI, TI).then((() => {
            sI(RI.width, RI.height, RI.generateMipMaps, !0, (() => {}), !1)
          }), (II => {
            WI.c.Warn(`Failed to load KTX2 texture data: ${II.message}`), sI(0, 0, !1, !1, (() => {}), !0)
          }))
        } else WI.c.Error("texture missing KTX identifier"), sI(0, 0, !1, !1, (() => {}), !0)
      }
    }
  },
  56735: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    class WI {
      constructor(II) {
        this._pendingActions = new Array, this._workerInfos = II.map((II => ({
          workerPromise: Promise.resolve(II),
          idle: !0
        })))
      }
      dispose() {
        for (const II of this._workerInfos) II.workerPromise.then((II => {
          II.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(II) {
        this._executeOnIdleWorker(II) || this._pendingActions.push(II)
      }
      _executeOnIdleWorker(II) {
        for (const RI of this._workerInfos)
          if (RI.idle) return this._execute(RI, II), !0;
        return !1
      }
      _execute(II, RI) {
        II.idle = !1, II.workerPromise.then((sI => {
          RI(sI, (() => {
            const RI = this._pendingActions.shift();
            RI ? this._execute(II, RI) : II.idle = !0
          }))
        }))
      }
    }
    class QI extends WI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI.DefaultOptions;
        super([]), this._maxWorkers = II, this._createWorkerAsync = RI, this._options = sI
      }
      push(II) {
        if (!this._executeOnIdleWorker(II))
          if (this._workerInfos.length < this._maxWorkers) {
            const RI = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(RI), this._execute(RI, II)
          } else this._pendingActions.push(II)
      }
      _execute(II, RI) {
        II.timeoutId && (clearTimeout(II.timeoutId), delete II.timeoutId), super._execute(II, ((sI, WI) => {
          RI(sI, (() => {
            WI(), II.idle && (II.timeoutId = setTimeout((() => {
              II.workerPromise.then((II => {
                II.terminate()
              }));
              const RI = this._workerInfos.indexOf(II); - 1 !== RI && this._workerInfos.splice(RI, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    QI.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);