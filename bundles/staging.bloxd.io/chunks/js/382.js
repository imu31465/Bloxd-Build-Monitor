export const id = 382;
export const ids = [382];
export const modules = {
  56338: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _KTXTextureLoader: () => WU
    });
    var nU = eU(43397);
    class FU {
      constructor(UU, jU) {
        if (this.data = UU, this.isInvalid = !1, !FU.IsValid(UU)) return this.isInvalid = !0, void nU.d.Error("texture missing KTX identifier");
        const eU = Uint32Array.BYTES_PER_ELEMENT,
          OU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * eU),
          pU = 67305985 === OU.getUint32(0, !0);
        return this.glType = OU.getUint32(1 * eU, pU), this.glTypeSize = OU.getUint32(2 * eU, pU), this.glFormat = OU.getUint32(3 * eU, pU), this.glInternalFormat = OU.getUint32(4 * eU, pU), this.glBaseInternalFormat = OU.getUint32(5 * eU, pU), this.pixelWidth = OU.getUint32(6 * eU, pU), this.pixelHeight = OU.getUint32(7 * eU, pU), this.pixelDepth = OU.getUint32(8 * eU, pU), this.numberOfArrayElements = OU.getUint32(9 * eU, pU), this.numberOfFaces = OU.getUint32(10 * eU, pU), this.numberOfMipmapLevels = OU.getUint32(11 * eU, pU), this.bytesOfKeyValueData = OU.getUint32(12 * eU, pU), 0 !== this.glType ? (nU.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (nU.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (nU.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== jU ? (nU.d.Error("number of faces expected" + jU + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = FU.COMPRESSED_2D))
      }
      uploadLevels(UU, jU) {
        switch (this.loadType) {
          case FU.COMPRESSED_2D:
            this._upload2DCompressedLevels(UU, jU);
          case FU.TEX_2D:
          case FU.COMPRESSED_3D:
          case FU.TEX_3D:
        }
      }
      _upload2DCompressedLevels(UU, jU) {
        let eU = FU.HEADER_LEN + this.bytesOfKeyValueData,
          nU = this.pixelWidth,
          OU = this.pixelHeight;
        const pU = jU ? this.numberOfMipmapLevels : 1;
        for (let FU = 0; FU < pU; FU++) {
          const jU = new Int32Array(this.data.buffer, this.data.byteOffset + eU, 1)[0];
          eU += 4;
          for (let pU = 0; pU < this.numberOfFaces; pU++) {
            const KU = new Uint8Array(this.data.buffer, this.data.byteOffset + eU, jU);
            UU.ZH()._uploadCompressedDataToTextureDirectly(UU, UU.format, nU, OU, KU, pU, FU), eU += jU, eU += 3 - (jU + 3) % 4
          }
          nU = Math.max(1, .5 * nU), OU = Math.max(1, .5 * OU)
        }
      }
      static IsValid(UU) {
        if (UU.byteLength >= 12) {
          const jU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
          if (171 === jU[0] && 75 === jU[1] && 84 === jU[2] && 88 === jU[3] && 32 === jU[4] && 49 === jU[5] && 49 === jU[6] && 187 === jU[7] && 13 === jU[8] && 10 === jU[9] && 26 === jU[10] && 10 === jU[11]) return !0
        }
        return !1
      }
    }
    FU.HEADER_LEN = 64, FU.COMPRESSED_2D = 0, FU.COMPRESSED_3D = 1, FU.TEX_2D = 2, FU.TEX_3D = 3;
    class OU {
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
        for (const jU of this._workerInfos)
          if (jU.idle) return this._execute(jU, UU), !0;
        return !1
      }
      _execute(UU, jU) {
        UU.idle = !1, UU.workerPromise.then((eU => {
          jU(eU, (() => {
            const jU = this._pendingActions.shift();
            jU ? this._execute(UU, jU) : UU.idle = !0
          }))
        }))
      }
    }
    class pU extends OU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.DefaultOptions;
        super([]), this._maxWorkers = UU, this._createWorkerAsync = jU, this._options = eU
      }
      push(UU) {
        if (!this._executeOnIdleWorker(UU))
          if (this._workerInfos.length < this._maxWorkers) {
            const jU = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(jU), this._execute(jU, UU)
          } else this._pendingActions.push(UU)
      }
      _execute(UU, jU) {
        UU.timeoutId && (clearTimeout(UU.timeoutId), delete UU.timeoutId), super._execute(UU, ((eU, nU) => {
          jU(eU, (() => {
            nU(), UU.idle && (UU.timeoutId = setTimeout((() => {
              UU.workerPromise.then((UU => {
                UU.terminate()
              }));
              const jU = this._workerInfos.indexOf(UU); - 1 !== jU && this._workerInfos.splice(jU, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    pU.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var KU, TU, wU, qU = eU(43673);

    function uU(UU, jU) {
      const eU = jU?.jsDecoderModule || KTX2DECODER;
      UU && (UU.wasmBaseUrl && (eU.Transcoder.WasmBaseUrl = UU.wasmBaseUrl), UU.wasmUASTCToASTC && (eU.LiteTranscoder_UASTC_ASTC.WasmModuleURL = UU.wasmUASTCToASTC), UU.wasmUASTCToBC7 && (eU.LiteTranscoder_UASTC_BC7.WasmModuleURL = UU.wasmUASTCToBC7), UU.wasmUASTCToRGBA_UNORM && (eU.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = UU.wasmUASTCToRGBA_UNORM), UU.wasmUASTCToRGBA_SRGB && (eU.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = UU.wasmUASTCToRGBA_SRGB), UU.wasmUASTCToR8_UNORM && (eU.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = UU.wasmUASTCToR8_UNORM), UU.wasmUASTCToRG8_UNORM && (eU.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = UU.wasmUASTCToRG8_UNORM), UU.jsMSCTranscoder && (eU.MSCTranscoder.JSModuleURL = UU.jsMSCTranscoder), UU.wasmMSCTranscoder && (eU.MSCTranscoder.WasmModuleURL = UU.wasmMSCTranscoder), UU.wasmZSTDDecoder && (eU.ZSTDDecoder.WasmModuleURL = UU.wasmZSTDDecoder)), jU && (jU.wasmUASTCToASTC && (eU.LiteTranscoder_UASTC_ASTC.WasmBinary = jU.wasmUASTCToASTC), jU.wasmUASTCToBC7 && (eU.LiteTranscoder_UASTC_BC7.WasmBinary = jU.wasmUASTCToBC7), jU.wasmUASTCToRGBA_UNORM && (eU.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = jU.wasmUASTCToRGBA_UNORM), jU.wasmUASTCToRGBA_SRGB && (eU.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = jU.wasmUASTCToRGBA_SRGB), jU.wasmUASTCToR8_UNORM && (eU.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = jU.wasmUASTCToR8_UNORM), jU.wasmUASTCToRG8_UNORM && (eU.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = jU.wasmUASTCToRG8_UNORM), jU.jsMSCTranscoder && (eU.MSCTranscoder.JSModule = jU.jsMSCTranscoder), jU.wasmMSCTranscoder && (eU.MSCTranscoder.WasmBinary = jU.wasmMSCTranscoder), jU.wasmZSTDDecoder && (eU.ZSTDDecoder.WasmBinary = jU.wasmZSTDDecoder))
    }

    function AU(UU) {
      let jU;
      "undefined" === typeof UU && "undefined" !== typeof KTX2DECODER && (UU = KTX2DECODER), onmessage = eU => {
        if (eU.data) switch (eU.data.action) {
          case "init": {
            const nU = eU.data.urls;
            nU && (nU.jsDecoderModule && "undefined" === typeof UU && (importScripts(nU.jsDecoderModule), UU = KTX2DECODER), uU(nU)), eU.data.wasmBinaries && uU(void 0, {
              ...eU.data.wasmBinaries,
              jsDecoderModule: UU
            }), jU = new UU.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            UU.KTX2Decoder.DefaultDecoderOptions = eU.data.options;
            break;
          case "decode":
            jU.decode(eU.data.data, eU.data.caps, eU.data.options).then((UU => {
              const jU = [];
              for (let eU = 0; eU < UU.mipmaps.length; ++eU) {
                const nU = UU.mipmaps[eU];
                nU && nU.data && jU.push(nU.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: UU
              }, jU)
            })).catch((UU => {
              postMessage({
                action: "decoded",
                success: !1,
                DK: UU
              })
            }))
        }
      }
    }! function(UU) {
      UU[UU.ETC1S = 0] = "ETC1S", UU[UU.UASTC4x4 = 1] = "UASTC4x4", UU[UU.RGBA32 = 2] = "RGBA32"
    }(KU || (KU = {})),
    function(UU) {
      UU[UU.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", UU[UU.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", UU[UU.BC7_RGBA = 1] = "BC7_RGBA", UU[UU.BC3_RGBA = 2] = "BC3_RGBA", UU[UU.BC1_RGB = 3] = "BC1_RGB", UU[UU.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", UU[UU.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", UU[UU.ETC2_RGBA = 6] = "ETC2_RGBA", UU[UU.ETC1_RGB = 7] = "ETC1_RGB", UU[UU.RGBA32 = 8] = "RGBA32", UU[UU.R8 = 9] = "R8", UU[UU.RG8 = 10] = "RG8"
    }(TU || (TU = {})),
    function(UU) {
      UU[UU.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", UU[UU.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", UU[UU.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", UU[UU.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", UU[UU.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", UU[UU.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", UU[UU.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", UU[UU.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", UU[UU.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", UU[UU.RGBA8Format = 32856] = "RGBA8Format", UU[UU.R8Format = 33321] = "R8Format", UU[UU.RG8Format = 33323] = "RG8Format"
    }(wU || (wU = {}));
    class lU {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(UU) {
        if (lU._WorkerPoolPromise || lU._DecoderModulePromise) return;
        const jU = {
          wasmBaseUrl: qU.f.ScriptBaseUrl,
          jsDecoderModule: qU.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: qU.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: qU.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: qU.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: qU.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: qU.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: qU.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: qU.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: qU.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: qU.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        UU && "function" === typeof Worker && "undefined" !== typeof URL ? lU._WorkerPoolPromise = new Promise((eU => {
          const nU = `${uU}(${AU})()`,
            FU = URL.createObjectURL(new Blob([nU], {
              type: "application/javascript"
            }));
          eU(new pU(UU, (async () => await async function(UU, jU, eU) {
            return await new Promise(((nU, FU) => {
              const OU = jU => {
                  UU.removeEventListener("error", OU), UU.removeEventListener("message", pU), FU(jU)
                },
                pU = jU => {
                  "init" === jU.data.action && (UU.removeEventListener("error", OU), UU.removeEventListener("message", pU), nU(UU))
                };
              UU.addEventListener("error", OU), UU.addEventListener("message", pU), UU.postMessage({
                action: "init",
                urls: eU,
                wasmBinaries: jU
              })
            }))
          }(new Worker(FU), void 0, jU))))
        })) : "undefined" === typeof lU._KTX2DecoderModule ? lU._DecoderModulePromise = qU.f.LoadBabylonScriptAsync(jU.jsDecoderModule).then((() => (lU._KTX2DecoderModule = KTX2DECODER, lU._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, lU._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, uU(jU, lU._KTX2DecoderModule), new lU._KTX2DecoderModule.KTX2Decoder))) : (lU._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, lU._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, lU._DecoderModulePromise = Promise.resolve(new lU._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lU.DefaultNumWorkers;
        this._engine = UU;
        const eU = "object" === typeof jU && jU.workerPool || lU.WorkerPool;
        if (eU) lU._WorkerPoolPromise = Promise.resolve(eU);
        else {
          "object" === typeof jU ? lU._KTX2DecoderModule = jU?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (lU._KTX2DecoderModule = KTX2DECODER);
          const UU = "number" === typeof jU ? jU : jU.numWorkers ?? lU.DefaultNumWorkers;
          lU._Initialize(UU)
        }
      }
      async _uploadAsync(UU, jU, eU) {
        const nU = await this._decodeAsync(UU, eU);
        this._createTexture(nU, jU, eU)
      }
      async _decodeAsync(UU, jU) {
        const eU = this._engine.getCaps(),
          nU = {
            astc: !!eU.astc,
            bptc: !!eU.bptc,
            s3tc: !!eU.s3tc,
            pvrtc: !!eU.pvrtc,
            etc2: !!eU.etc2,
            etc1: !!eU.etc1
          };
        if (lU._WorkerPoolPromise) {
          const eU = await lU._WorkerPoolPromise;
          return await new Promise(((FU, OU) => {
            eU.push(((eU, pU) => {
              const KU = UU => {
                  eU.removeEventListener("error", KU), eU.removeEventListener("message", TU), OU(UU), pU()
                },
                TU = UU => {
                  "decoded" === UU.data.action && (eU.removeEventListener("error", KU), eU.removeEventListener("message", TU), UU.data.success ? FU(UU.data.decodedData) : OU({
                    message: UU.data.DK
                  }), pU())
                };
              eU.addEventListener("error", KU), eU.addEventListener("message", TU), eU.postMessage({
                action: "setDefaultDecoderOptions",
                options: lU.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const wU = new Uint8Array(UU.byteLength);
              wU.set(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength)), eU.postMessage({
                action: "decode",
                data: wU,
                caps: nU,
                options: jU
              }, [wU.buffer])
            }))
          }))
        }
        if (lU._DecoderModulePromise) {
          const nU = await lU._DecoderModulePromise;
          return lU.DefaultDecoderOptions.isDirty && (lU._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = lU.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((FU, OU) => {
            nU.decode(UU, eU, jU).then((UU => {
              FU(UU)
            })).catch((UU => {
              OU({
                message: UU
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(UU, jU, eU) {
        if ((UU.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, jU), eU && (eU.transcodedFormat = UU.transcodedFormat, eU.isInGammaSpace = UU.isInGammaSpace, eU.hasAlpha = UU.hasAlpha, eU.transcoderName = UU.transcoderName);
        let nU = !0;
        switch (UU.transcodedFormat) {
          case 32856:
            jU.type = 0, jU.format = 5;
            break;
          case 33321:
            jU.type = 0, jU.format = 6;
            break;
          case 33323:
            jU.type = 0, jU.format = 7;
            break;
          default:
            jU.format = UU.transcodedFormat, nU = !1
        }
        if (jU._gammaSpace = UU.isInGammaSpace, jU.generateMipMaps = UU.mipmaps.length > 1, jU.width = UU.mipmaps[0].width, jU.height = UU.mipmaps[0].height, UU.errors) throw new Error("KTX2 container - could not transcode the data. " + UU.errors);
        for (let FU = 0; FU < UU.mipmaps.length; ++FU) {
          const eU = UU.mipmaps[FU];
          if (!eU || !eU.data) throw new Error("KTX2 container - could not transcode one of the image");
          nU ? (jU.width = eU.width, jU.height = eU.height, this._engine._uploadDataToTextureDirectly(jU, eU.data, 0, FU, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(jU, UU.transcodedFormat, eU.width, eU.height, eU.data, 0, FU)
        }
        jU._extension = ".ktx2", jU.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(UU) {
        if (UU.byteLength >= 12) {
          const jU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
          if (171 === jU[0] && 75 === jU[1] && 84 === jU[2] && 88 === jU[3] && 32 === jU[4] && 50 === jU[5] && 48 === jU[6] && 187 === jU[7] && 13 === jU[8] && 10 === jU[9] && 26 === jU[10] && 10 === jU[11]) return !0
        }
        return !1
      }
    }

    function JU(UU) {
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
    lU.URLConfig = {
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
    }, lU.DefaultNumWorkers = lU.GetDefaultNumWorkers(), lU.DefaultDecoderOptions = new class {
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
            transcodeFormat: [TU.BC1_RGB, TU.BC3_RGBA],
            yes: {
              transcodeFormat: TU.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = UU, UU
      }
    };
    class WU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, jU, eU, nU) {
        if (Array.isArray(UU)) return;
        jU._invertVScale = !jU.invertY;
        const OU = jU.ZH(),
          pU = new FU(UU, 6),
          KU = JU(pU.glInternalFormat);
        null !== KU ? (jU.format = KU, jU._useSRGBBuffer = OU._getUseSRGBBuffer(!0, !jU.generateMipMaps), jU._gammaSpace = !0) : jU.format = pU.glInternalFormat;
        const TU = pU.numberOfMipmapLevels > 1 && jU.generateMipMaps;
        OU._unpackFlipY(!0), pU.uploadLevels(jU, jU.generateMipMaps), jU.width = pU.pixelWidth, jU.height = pU.pixelHeight, OU._setCubeMapTextureParams(jU, TU, pU.numberOfMipmapLevels - 1), jU.isReady = !0, jU.onLoadedObservable.notifyObservers(jU), jU.onLoadedObservable.clear(), nU && nU()
      }
      loadData(UU, jU, eU, OU) {
        if (FU.IsValid(UU)) {
          jU._invertVScale = !jU.invertY;
          const nU = new FU(UU, 1),
            OU = JU(nU.glInternalFormat);
          null !== OU ? (jU.format = OU, jU._useSRGBBuffer = jU.ZH()._getUseSRGBBuffer(!0, !jU.generateMipMaps), jU._gammaSpace = !0) : jU.format = nU.glInternalFormat, eU(nU.pixelWidth, nU.pixelHeight, jU.generateMipMaps, !0, (() => {
            nU.uploadLevels(jU, jU.generateMipMaps)
          }), nU.isInvalid)
        } else if (lU.IsValid(UU)) {
          new lU(jU.ZH())._uploadAsync(UU, jU, OU).then((() => {
            eU(jU.width, jU.height, jU.generateMipMaps, !0, (() => {}), !1)
          }), (UU => {
            nU.d.Warn(`Failed to load KTX2 texture data: ${UU.message}`), eU(0, 0, !1, !1, (() => {}), !0)
          }))
        } else nU.d.Error("texture missing KTX identifier"), eU(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);