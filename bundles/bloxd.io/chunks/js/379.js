export const id = 379;
export const ids = [379];
export const modules = {
  56058: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _KTXTextureLoader: () => hD
    });
    var kD = FD(43127);
    class sD {
      constructor(DD, JD) {
        if (this.data = DD, this.isInvalid = !1, !sD.IsValid(DD)) return this.isInvalid = !0, void kD.b.Error("texture missing KTX identifier");
        const FD = Uint32Array.BYTES_PER_ELEMENT,
          UD = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FD),
          xD = 67305985 === UD.getUint32(0, !0);
        return this.glType = UD.getUint32(1 * FD, xD), this.glTypeSize = UD.getUint32(2 * FD, xD), this.glFormat = UD.getUint32(3 * FD, xD), this.glInternalFormat = UD.getUint32(4 * FD, xD), this.glBaseInternalFormat = UD.getUint32(5 * FD, xD), this.pixelWidth = UD.getUint32(6 * FD, xD), this.pixelHeight = UD.getUint32(7 * FD, xD), this.pixelDepth = UD.getUint32(8 * FD, xD), this.numberOfArrayElements = UD.getUint32(9 * FD, xD), this.numberOfFaces = UD.getUint32(10 * FD, xD), this.numberOfMipmapLevels = UD.getUint32(11 * FD, xD), this.bytesOfKeyValueData = UD.getUint32(12 * FD, xD), 0 !== this.glType ? (kD.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (kD.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (kD.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== JD ? (kD.b.Error("number of faces expected" + JD + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = sD.COMPRESSED_2D))
      }
      uploadLevels(DD, JD) {
        switch (this.loadType) {
          case sD.COMPRESSED_2D:
            this._upload2DCompressedLevels(DD, JD);
          case sD.TEX_2D:
          case sD.COMPRESSED_3D:
          case sD.TEX_3D:
        }
      }
      _upload2DCompressedLevels(DD, JD) {
        let FD = sD.HEADER_LEN + this.bytesOfKeyValueData,
          kD = this.pixelWidth,
          UD = this.pixelHeight;
        const xD = JD ? this.numberOfMipmapLevels : 1;
        for (let sD = 0; sD < xD; sD++) {
          const JD = new Int32Array(this.data.buffer, this.data.byteOffset + FD, 1)[0];
          FD += 4;
          for (let xD = 0; xD < this.numberOfFaces; xD++) {
            const dD = new Uint8Array(this.data.buffer, this.data.byteOffset + FD, JD);
            DD.vG()._uploadCompressedDataToTextureDirectly(DD, DD.format, kD, UD, dD, xD, sD), FD += JD, FD += 3 - (JD + 3) % 4
          }
          kD = Math.max(1, .5 * kD), UD = Math.max(1, .5 * UD)
        }
      }
      static IsValid(DD) {
        if (DD.byteLength >= 12) {
          const JD = new Uint8Array(DD.buffer, DD.byteOffset, 12);
          if (171 === JD[0] && 75 === JD[1] && 84 === JD[2] && 88 === JD[3] && 32 === JD[4] && 49 === JD[5] && 49 === JD[6] && 187 === JD[7] && 13 === JD[8] && 10 === JD[9] && 26 === JD[10] && 10 === JD[11]) return !0
        }
        return !1
      }
    }
    sD.HEADER_LEN = 64, sD.COMPRESSED_2D = 0, sD.COMPRESSED_3D = 1, sD.TEX_2D = 2, sD.TEX_3D = 3;
    class UD {
      constructor(DD) {
        this._pendingActions = new Array, this._workerInfos = DD.map((DD => ({
          workerPromise: Promise.resolve(DD),
          idle: !0
        })))
      }
      dispose() {
        for (const DD of this._workerInfos) DD.workerPromise.then((DD => {
          DD.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(DD) {
        this._executeOnIdleWorker(DD) || this._pendingActions.push(DD)
      }
      _executeOnIdleWorker(DD) {
        for (const JD of this._workerInfos)
          if (JD.idle) return this._execute(JD, DD), !0;
        return !1
      }
      _execute(DD, JD) {
        DD.idle = !1, DD.workerPromise.then((FD => {
          JD(FD, (() => {
            const JD = this._pendingActions.shift();
            JD ? this._execute(DD, JD) : DD.idle = !0
          }))
        }))
      }
    }
    class xD extends UD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xD.DefaultOptions;
        super([]), this._maxWorkers = DD, this._createWorkerAsync = JD, this._options = FD
      }
      push(DD) {
        if (!this._executeOnIdleWorker(DD))
          if (this._workerInfos.length < this._maxWorkers) {
            const JD = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(JD), this._execute(JD, DD)
          } else this._pendingActions.push(DD)
      }
      _execute(DD, JD) {
        DD.timeoutId && (clearTimeout(DD.timeoutId), delete DD.timeoutId), super._execute(DD, ((FD, kD) => {
          JD(FD, (() => {
            kD(), DD.idle && (DD.timeoutId = setTimeout((() => {
              DD.workerPromise.then((DD => {
                DD.terminate()
              }));
              const JD = this._workerInfos.indexOf(DD); - 1 !== JD && this._workerInfos.splice(JD, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    xD.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var dD, uD, pD, zD = FD(43397);

    function jD(DD, JD) {
      const FD = JD?.jsDecoderModule || KTX2DECODER;
      DD && (DD.wasmBaseUrl && (FD.Transcoder.WasmBaseUrl = DD.wasmBaseUrl), DD.wasmUASTCToASTC && (FD.LiteTranscoder_UASTC_ASTC.WasmModuleURL = DD.wasmUASTCToASTC), DD.wasmUASTCToBC7 && (FD.LiteTranscoder_UASTC_BC7.WasmModuleURL = DD.wasmUASTCToBC7), DD.wasmUASTCToRGBA_UNORM && (FD.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = DD.wasmUASTCToRGBA_UNORM), DD.wasmUASTCToRGBA_SRGB && (FD.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = DD.wasmUASTCToRGBA_SRGB), DD.wasmUASTCToR8_UNORM && (FD.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = DD.wasmUASTCToR8_UNORM), DD.wasmUASTCToRG8_UNORM && (FD.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = DD.wasmUASTCToRG8_UNORM), DD.jsMSCTranscoder && (FD.MSCTranscoder.JSModuleURL = DD.jsMSCTranscoder), DD.wasmMSCTranscoder && (FD.MSCTranscoder.WasmModuleURL = DD.wasmMSCTranscoder), DD.wasmZSTDDecoder && (FD.ZSTDDecoder.WasmModuleURL = DD.wasmZSTDDecoder)), JD && (JD.wasmUASTCToASTC && (FD.LiteTranscoder_UASTC_ASTC.WasmBinary = JD.wasmUASTCToASTC), JD.wasmUASTCToBC7 && (FD.LiteTranscoder_UASTC_BC7.WasmBinary = JD.wasmUASTCToBC7), JD.wasmUASTCToRGBA_UNORM && (FD.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = JD.wasmUASTCToRGBA_UNORM), JD.wasmUASTCToRGBA_SRGB && (FD.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = JD.wasmUASTCToRGBA_SRGB), JD.wasmUASTCToR8_UNORM && (FD.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = JD.wasmUASTCToR8_UNORM), JD.wasmUASTCToRG8_UNORM && (FD.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = JD.wasmUASTCToRG8_UNORM), JD.jsMSCTranscoder && (FD.MSCTranscoder.JSModule = JD.jsMSCTranscoder), JD.wasmMSCTranscoder && (FD.MSCTranscoder.WasmBinary = JD.wasmMSCTranscoder), JD.wasmZSTDDecoder && (FD.ZSTDDecoder.WasmBinary = JD.wasmZSTDDecoder))
    }

    function tD(DD) {
      let JD;
      "undefined" === typeof DD && "undefined" !== typeof KTX2DECODER && (DD = KTX2DECODER), onmessage = FD => {
        if (FD.data) switch (FD.data.action) {
          case "init": {
            const kD = FD.data.urls;
            kD && (kD.jsDecoderModule && "undefined" === typeof DD && (importScripts(kD.jsDecoderModule), DD = KTX2DECODER), jD(kD)), FD.data.wasmBinaries && jD(void 0, {
              ...FD.data.wasmBinaries,
              jsDecoderModule: DD
            }), JD = new DD.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            DD.KTX2Decoder.DefaultDecoderOptions = FD.data.options;
            break;
          case "decode":
            JD.decode(FD.data.data, FD.data.caps, FD.data.options).then((DD => {
              const JD = [];
              for (let FD = 0; FD < DD.mipmaps.length; ++FD) {
                const kD = DD.mipmaps[FD];
                kD && kD.data && JD.push(kD.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: DD
              }, JD)
            })).catch((DD => {
              postMessage({
                action: "decoded",
                success: !1,
                au: DD
              })
            }))
        }
      }
    }! function(DD) {
      DD[DD.ETC1S = 0] = "ETC1S", DD[DD.UASTC4x4 = 1] = "UASTC4x4", DD[DD.RGBA32 = 2] = "RGBA32"
    }(dD || (dD = {})),
    function(DD) {
      DD[DD.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", DD[DD.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", DD[DD.BC7_RGBA = 1] = "BC7_RGBA", DD[DD.BC3_RGBA = 2] = "BC3_RGBA", DD[DD.BC1_RGB = 3] = "BC1_RGB", DD[DD.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", DD[DD.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", DD[DD.ETC2_RGBA = 6] = "ETC2_RGBA", DD[DD.ETC1_RGB = 7] = "ETC1_RGB", DD[DD.RGBA32 = 8] = "RGBA32", DD[DD.R8 = 9] = "R8", DD[DD.RG8 = 10] = "RG8"
    }(uD || (uD = {})),
    function(DD) {
      DD[DD.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", DD[DD.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", DD[DD.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", DD[DD.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", DD[DD.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", DD[DD.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", DD[DD.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", DD[DD.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", DD[DD.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", DD[DD.RGBA8Format = 32856] = "RGBA8Format", DD[DD.R8Format = 33321] = "R8Format", DD[DD.RG8Format = 33323] = "RG8Format"
    }(pD || (pD = {}));
    class eD {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(DD) {
        if (eD._WorkerPoolPromise || eD._DecoderModulePromise) return;
        const JD = {
          wasmBaseUrl: zD.g.ScriptBaseUrl,
          jsDecoderModule: zD.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: zD.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: zD.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: zD.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        DD && "function" === typeof Worker && "undefined" !== typeof URL ? eD._WorkerPoolPromise = new Promise((FD => {
          const kD = `${jD}(${tD})()`,
            sD = URL.createObjectURL(new Blob([kD], {
              type: "application/javascript"
            }));
          FD(new xD(DD, (async () => await async function(DD, JD, FD) {
            return await new Promise(((kD, sD) => {
              const UD = JD => {
                  DD.removeEventListener("error", UD), DD.removeEventListener("message", xD), sD(JD)
                },
                xD = JD => {
                  "init" === JD.data.action && (DD.removeEventListener("error", UD), DD.removeEventListener("message", xD), kD(DD))
                };
              DD.addEventListener("error", UD), DD.addEventListener("message", xD), DD.postMessage({
                action: "init",
                urls: FD,
                wasmBinaries: JD
              })
            }))
          }(new Worker(sD), void 0, JD))))
        })) : "undefined" === typeof eD._KTX2DecoderModule ? eD._DecoderModulePromise = zD.g.LoadBabylonScriptAsync(JD.jsDecoderModule).then((() => (eD._KTX2DecoderModule = KTX2DECODER, eD._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, eD._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, jD(JD, eD._KTX2DecoderModule), new eD._KTX2DecoderModule.KTX2Decoder))) : (eD._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, eD._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, eD._DecoderModulePromise = Promise.resolve(new eD._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eD.DefaultNumWorkers;
        this._engine = DD;
        const FD = "object" === typeof JD && JD.workerPool || eD.WorkerPool;
        if (FD) eD._WorkerPoolPromise = Promise.resolve(FD);
        else {
          "object" === typeof JD ? eD._KTX2DecoderModule = JD?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (eD._KTX2DecoderModule = KTX2DECODER);
          const DD = "number" === typeof JD ? JD : JD.numWorkers ?? eD.DefaultNumWorkers;
          eD._Initialize(DD)
        }
      }
      async _uploadAsync(DD, JD, FD) {
        const kD = await this._decodeAsync(DD, FD);
        this._createTexture(kD, JD, FD)
      }
      async _decodeAsync(DD, JD) {
        const FD = this._engine.getCaps(),
          kD = {
            astc: !!FD.astc,
            bptc: !!FD.bptc,
            s3tc: !!FD.s3tc,
            pvrtc: !!FD.pvrtc,
            etc2: !!FD.etc2,
            etc1: !!FD.etc1
          };
        if (eD._WorkerPoolPromise) {
          const FD = await eD._WorkerPoolPromise;
          return await new Promise(((sD, UD) => {
            FD.push(((FD, xD) => {
              const dD = DD => {
                  FD.removeEventListener("error", dD), FD.removeEventListener("message", uD), UD(DD), xD()
                },
                uD = DD => {
                  "decoded" === DD.data.action && (FD.removeEventListener("error", dD), FD.removeEventListener("message", uD), DD.data.success ? sD(DD.data.decodedData) : UD({
                    message: DD.data.au
                  }), xD())
                };
              FD.addEventListener("error", dD), FD.addEventListener("message", uD), FD.postMessage({
                action: "setDefaultDecoderOptions",
                options: eD.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const pD = new Uint8Array(DD.byteLength);
              pD.set(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength)), FD.postMessage({
                action: "decode",
                data: pD,
                caps: kD,
                options: JD
              }, [pD.buffer])
            }))
          }))
        }
        if (eD._DecoderModulePromise) {
          const kD = await eD._DecoderModulePromise;
          return eD.DefaultDecoderOptions.isDirty && (eD._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = eD.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((sD, UD) => {
            kD.decode(DD, FD, JD).then((DD => {
              sD(DD)
            })).catch((DD => {
              UD({
                message: DD
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(DD, JD, FD) {
        if ((DD.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, JD), FD && (FD.transcodedFormat = DD.transcodedFormat, FD.isInGammaSpace = DD.isInGammaSpace, FD.hasAlpha = DD.hasAlpha, FD.transcoderName = DD.transcoderName);
        let kD = !0;
        switch (DD.transcodedFormat) {
          case 32856:
            JD.type = 0, JD.format = 5;
            break;
          case 33321:
            JD.type = 0, JD.format = 6;
            break;
          case 33323:
            JD.type = 0, JD.format = 7;
            break;
          default:
            JD.format = DD.transcodedFormat, kD = !1
        }
        if (JD._gammaSpace = DD.isInGammaSpace, JD.generateMipMaps = DD.mipmaps.length > 1, JD.width = DD.mipmaps[0].width, JD.height = DD.mipmaps[0].height, DD.errors) throw new Error("KTX2 container - could not transcode the data. " + DD.errors);
        for (let sD = 0; sD < DD.mipmaps.length; ++sD) {
          const FD = DD.mipmaps[sD];
          if (!FD || !FD.data) throw new Error("KTX2 container - could not transcode one of the image");
          kD ? (JD.width = FD.width, JD.height = FD.height, this._engine._uploadDataToTextureDirectly(JD, FD.data, 0, sD, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JD, DD.transcodedFormat, FD.width, FD.height, FD.data, 0, sD)
        }
        JD._extension = ".ktx2", JD.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(DD) {
        if (DD.byteLength >= 12) {
          const JD = new Uint8Array(DD.buffer, DD.byteOffset, 12);
          if (171 === JD[0] && 75 === JD[1] && 84 === JD[2] && 88 === JD[3] && 32 === JD[4] && 50 === JD[5] && 48 === JD[6] && 187 === JD[7] && 13 === JD[8] && 10 === JD[9] && 26 === JD[10] && 10 === JD[11]) return !0
        }
        return !1
      }
    }

    function yD(DD) {
      switch (DD) {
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
    eD.URLConfig = {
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
    }, eD.DefaultNumWorkers = eD.GetDefaultNumWorkers(), eD.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(DD) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== DD && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = DD, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(DD) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== DD && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = DD, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(DD) {
        this._forceRGBA !== DD && (this._forceRGBA = DD, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(DD) {
        this._forceR8 !== DD && (this._forceR8 = DD, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(DD) {
        this._forceRG8 !== DD && (this._forceRG8 = DD, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(DD) {
        this._bypassTranscoders !== DD && (this._bypassTranscoders = DD, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const DD = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (DD.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (DD.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (DD.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (DD.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (DD.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (DD.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [uD.BC1_RGB, uD.BC3_RGBA],
            yes: {
              transcodeFormat: uD.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = DD, DD
      }
    };
    class hD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, JD, FD, kD) {
        if (Array.isArray(DD)) return;
        JD._invertVScale = !JD.invertY;
        const UD = JD.vG(),
          xD = new sD(DD, 6),
          dD = yD(xD.glInternalFormat);
        null !== dD ? (JD.format = dD, JD._useSRGBBuffer = UD._getUseSRGBBuffer(!0, !JD.generateMipMaps), JD._gammaSpace = !0) : JD.format = xD.glInternalFormat;
        const uD = xD.numberOfMipmapLevels > 1 && JD.generateMipMaps;
        UD._unpackFlipY(!0), xD.uploadLevels(JD, JD.generateMipMaps), JD.width = xD.pixelWidth, JD.height = xD.pixelHeight, UD._setCubeMapTextureParams(JD, uD, xD.numberOfMipmapLevels - 1), JD.isReady = !0, JD.onLoadedObservable.notifyObservers(JD), JD.onLoadedObservable.clear(), kD && kD()
      }
      loadData(DD, JD, FD, UD) {
        if (sD.IsValid(DD)) {
          JD._invertVScale = !JD.invertY;
          const kD = new sD(DD, 1),
            UD = yD(kD.glInternalFormat);
          null !== UD ? (JD.format = UD, JD._useSRGBBuffer = JD.vG()._getUseSRGBBuffer(!0, !JD.generateMipMaps), JD._gammaSpace = !0) : JD.format = kD.glInternalFormat, FD(kD.pixelWidth, kD.pixelHeight, JD.generateMipMaps, !0, (() => {
            kD.uploadLevels(JD, JD.generateMipMaps)
          }), kD.isInvalid)
        } else if (eD.IsValid(DD)) {
          new eD(JD.vG())._uploadAsync(DD, JD, UD).then((() => {
            FD(JD.width, JD.height, JD.generateMipMaps, !0, (() => {}), !1)
          }), (DD => {
            kD.b.Warn(`Failed to load KTX2 texture data: ${DD.message}`), FD(0, 0, !1, !1, (() => {}), !0)
          }))
        } else kD.b.Error("texture missing KTX identifier"), FD(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);