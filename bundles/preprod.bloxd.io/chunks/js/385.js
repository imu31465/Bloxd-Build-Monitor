export const id = 385;
export const ids = [385];
export const modules = {
  56757: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _KTXTextureLoader: () => DI
    });
    var pI = iI(43461);
    class rI {
      constructor(II, JI) {
        if (this.data = II, this.isInvalid = !1, !rI.IsValid(II)) return this.isInvalid = !0, void pI.e.Error("texture missing KTX identifier");
        const iI = Uint32Array.BYTES_PER_ELEMENT,
          mI = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * iI),
          EI = 67305985 === mI.getUint32(0, !0);
        return this.glType = mI.getUint32(1 * iI, EI), this.glTypeSize = mI.getUint32(2 * iI, EI), this.glFormat = mI.getUint32(3 * iI, EI), this.glInternalFormat = mI.getUint32(4 * iI, EI), this.glBaseInternalFormat = mI.getUint32(5 * iI, EI), this.pixelWidth = mI.getUint32(6 * iI, EI), this.pixelHeight = mI.getUint32(7 * iI, EI), this.pixelDepth = mI.getUint32(8 * iI, EI), this.numberOfArrayElements = mI.getUint32(9 * iI, EI), this.numberOfFaces = mI.getUint32(10 * iI, EI), this.numberOfMipmapLevels = mI.getUint32(11 * iI, EI), this.bytesOfKeyValueData = mI.getUint32(12 * iI, EI), 0 !== this.glType ? (pI.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (pI.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (pI.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== JI ? (pI.e.Error("number of faces expected" + JI + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = rI.COMPRESSED_2D))
      }
      uploadLevels(II, JI) {
        switch (this.loadType) {
          case rI.COMPRESSED_2D:
            this._upload2DCompressedLevels(II, JI);
          case rI.TEX_2D:
          case rI.COMPRESSED_3D:
          case rI.TEX_3D:
        }
      }
      _upload2DCompressedLevels(II, JI) {
        let iI = rI.HEADER_LEN + this.bytesOfKeyValueData,
          pI = this.pixelWidth,
          mI = this.pixelHeight;
        const EI = JI ? this.numberOfMipmapLevels : 1;
        for (let rI = 0; rI < EI; rI++) {
          const JI = new Int32Array(this.data.buffer, this.data.byteOffset + iI, 1)[0];
          iI += 4;
          for (let EI = 0; EI < this.numberOfFaces; EI++) {
            const gI = new Uint8Array(this.data.buffer, this.data.byteOffset + iI, JI);
            II.DH()._uploadCompressedDataToTextureDirectly(II, II.format, pI, mI, gI, EI, rI), iI += JI, iI += 3 - (JI + 3) % 4
          }
          pI = Math.max(1, .5 * pI), mI = Math.max(1, .5 * mI)
        }
      }
      static IsValid(II) {
        if (II.byteLength >= 12) {
          const JI = new Uint8Array(II.buffer, II.byteOffset, 12);
          if (171 === JI[0] && 75 === JI[1] && 84 === JI[2] && 88 === JI[3] && 32 === JI[4] && 49 === JI[5] && 49 === JI[6] && 187 === JI[7] && 13 === JI[8] && 10 === JI[9] && 26 === JI[10] && 10 === JI[11]) return !0
        }
        return !1
      }
    }
    rI.HEADER_LEN = 64, rI.COMPRESSED_2D = 0, rI.COMPRESSED_3D = 1, rI.TEX_2D = 2, rI.TEX_3D = 3;
    class mI {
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
        for (const JI of this._workerInfos)
          if (JI.idle) return this._execute(JI, II), !0;
        return !1
      }
      _execute(II, JI) {
        II.idle = !1, II.workerPromise.then((iI => {
          JI(iI, (() => {
            const JI = this._pendingActions.shift();
            JI ? this._execute(II, JI) : II.idle = !0
          }))
        }))
      }
    }
    class EI extends mI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EI.DefaultOptions;
        super([]), this._maxWorkers = II, this._createWorkerAsync = JI, this._options = iI
      }
      push(II) {
        if (!this._executeOnIdleWorker(II))
          if (this._workerInfos.length < this._maxWorkers) {
            const JI = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(JI), this._execute(JI, II)
          } else this._pendingActions.push(II)
      }
      _execute(II, JI) {
        II.timeoutId && (clearTimeout(II.timeoutId), delete II.timeoutId), super._execute(II, ((iI, pI) => {
          JI(iI, (() => {
            pI(), II.idle && (II.timeoutId = setTimeout((() => {
              II.workerPromise.then((II => {
                II.terminate()
              }));
              const JI = this._workerInfos.indexOf(II); - 1 !== JI && this._workerInfos.splice(JI, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    EI.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var gI, wI, MI, uI = iI(43740);

    function xI(II, JI) {
      const iI = JI?.jsDecoderModule || KTX2DECODER;
      II && (II.wasmBaseUrl && (iI.Transcoder.WasmBaseUrl = II.wasmBaseUrl), II.wasmUASTCToASTC && (iI.LiteTranscoder_UASTC_ASTC.WasmModuleURL = II.wasmUASTCToASTC), II.wasmUASTCToBC7 && (iI.LiteTranscoder_UASTC_BC7.WasmModuleURL = II.wasmUASTCToBC7), II.wasmUASTCToRGBA_UNORM && (iI.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = II.wasmUASTCToRGBA_UNORM), II.wasmUASTCToRGBA_SRGB && (iI.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = II.wasmUASTCToRGBA_SRGB), II.wasmUASTCToR8_UNORM && (iI.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = II.wasmUASTCToR8_UNORM), II.wasmUASTCToRG8_UNORM && (iI.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = II.wasmUASTCToRG8_UNORM), II.jsMSCTranscoder && (iI.MSCTranscoder.JSModuleURL = II.jsMSCTranscoder), II.wasmMSCTranscoder && (iI.MSCTranscoder.WasmModuleURL = II.wasmMSCTranscoder), II.wasmZSTDDecoder && (iI.ZSTDDecoder.WasmModuleURL = II.wasmZSTDDecoder)), JI && (JI.wasmUASTCToASTC && (iI.LiteTranscoder_UASTC_ASTC.WasmBinary = JI.wasmUASTCToASTC), JI.wasmUASTCToBC7 && (iI.LiteTranscoder_UASTC_BC7.WasmBinary = JI.wasmUASTCToBC7), JI.wasmUASTCToRGBA_UNORM && (iI.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = JI.wasmUASTCToRGBA_UNORM), JI.wasmUASTCToRGBA_SRGB && (iI.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = JI.wasmUASTCToRGBA_SRGB), JI.wasmUASTCToR8_UNORM && (iI.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = JI.wasmUASTCToR8_UNORM), JI.wasmUASTCToRG8_UNORM && (iI.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = JI.wasmUASTCToRG8_UNORM), JI.jsMSCTranscoder && (iI.MSCTranscoder.JSModule = JI.jsMSCTranscoder), JI.wasmMSCTranscoder && (iI.MSCTranscoder.WasmBinary = JI.wasmMSCTranscoder), JI.wasmZSTDDecoder && (iI.ZSTDDecoder.WasmBinary = JI.wasmZSTDDecoder))
    }

    function kI(II) {
      let JI;
      "undefined" === typeof II && "undefined" !== typeof KTX2DECODER && (II = KTX2DECODER), onmessage = iI => {
        if (iI.data) switch (iI.data.action) {
          case "init": {
            const pI = iI.data.urls;
            pI && (pI.jsDecoderModule && "undefined" === typeof II && (importScripts(pI.jsDecoderModule), II = KTX2DECODER), xI(pI)), iI.data.wasmBinaries && xI(void 0, {
              ...iI.data.wasmBinaries,
              jsDecoderModule: II
            }), JI = new II.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            II.KTX2Decoder.DefaultDecoderOptions = iI.data.options;
            break;
          case "decode":
            JI.decode(iI.data.data, iI.data.caps, iI.data.options).then((II => {
              const JI = [];
              for (let iI = 0; iI < II.mipmaps.length; ++iI) {
                const pI = II.mipmaps[iI];
                pI && pI.data && JI.push(pI.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: II
              }, JI)
            })).catch((II => {
              postMessage({
                action: "decoded",
                success: !1,
                ME: II
              })
            }))
        }
      }
    }! function(II) {
      II[II.ETC1S = 0] = "ETC1S", II[II.UASTC4x4 = 1] = "UASTC4x4", II[II.RGBA32 = 2] = "RGBA32"
    }(gI || (gI = {})),
    function(II) {
      II[II.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", II[II.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", II[II.BC7_RGBA = 1] = "BC7_RGBA", II[II.BC3_RGBA = 2] = "BC3_RGBA", II[II.BC1_RGB = 3] = "BC1_RGB", II[II.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", II[II.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", II[II.ETC2_RGBA = 6] = "ETC2_RGBA", II[II.ETC1_RGB = 7] = "ETC1_RGB", II[II.RGBA32 = 8] = "RGBA32", II[II.R8 = 9] = "R8", II[II.RG8 = 10] = "RG8"
    }(wI || (wI = {})),
    function(II) {
      II[II.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", II[II.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", II[II.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", II[II.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", II[II.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", II[II.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", II[II.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", II[II.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", II[II.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", II[II.RGBA8Format = 32856] = "RGBA8Format", II[II.R8Format = 33321] = "R8Format", II[II.RG8Format = 33323] = "RG8Format"
    }(MI || (MI = {}));
    class eI {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(II) {
        if (eI._WorkerPoolPromise || eI._DecoderModulePromise) return;
        const JI = {
          wasmBaseUrl: uI.c.ScriptBaseUrl,
          jsDecoderModule: uI.c.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: uI.c.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: uI.c.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: uI.c.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: uI.c.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: uI.c.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: uI.c.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: uI.c.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: uI.c.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: uI.c.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        II && "function" === typeof Worker && "undefined" !== typeof URL ? eI._WorkerPoolPromise = new Promise((iI => {
          const pI = `${xI}(${kI})()`,
            rI = URL.createObjectURL(new Blob([pI], {
              type: "application/javascript"
            }));
          iI(new EI(II, (async () => await async function(II, JI, iI) {
            return await new Promise(((pI, rI) => {
              const mI = JI => {
                  II.removeEventListener("error", mI), II.removeEventListener("message", EI), rI(JI)
                },
                EI = JI => {
                  "init" === JI.data.action && (II.removeEventListener("error", mI), II.removeEventListener("message", EI), pI(II))
                };
              II.addEventListener("error", mI), II.addEventListener("message", EI), II.postMessage({
                action: "init",
                urls: iI,
                wasmBinaries: JI
              })
            }))
          }(new Worker(rI), void 0, JI))))
        })) : "undefined" === typeof eI._KTX2DecoderModule ? eI._DecoderModulePromise = uI.c.LoadBabylonScriptAsync(JI.jsDecoderModule).then((() => (eI._KTX2DecoderModule = KTX2DECODER, eI._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, eI._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, xI(JI, eI._KTX2DecoderModule), new eI._KTX2DecoderModule.KTX2Decoder))) : (eI._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, eI._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, eI._DecoderModulePromise = Promise.resolve(new eI._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.DefaultNumWorkers;
        this._engine = II;
        const iI = "object" === typeof JI && JI.workerPool || eI.WorkerPool;
        if (iI) eI._WorkerPoolPromise = Promise.resolve(iI);
        else {
          "object" === typeof JI ? eI._KTX2DecoderModule = JI?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (eI._KTX2DecoderModule = KTX2DECODER);
          const II = "number" === typeof JI ? JI : JI.numWorkers ?? eI.DefaultNumWorkers;
          eI._Initialize(II)
        }
      }
      async _uploadAsync(II, JI, iI) {
        const pI = await this._decodeAsync(II, iI);
        this._createTexture(pI, JI, iI)
      }
      async _decodeAsync(II, JI) {
        const iI = this._engine.getCaps(),
          pI = {
            astc: !!iI.astc,
            bptc: !!iI.bptc,
            s3tc: !!iI.s3tc,
            pvrtc: !!iI.pvrtc,
            etc2: !!iI.etc2,
            etc1: !!iI.etc1
          };
        if (eI._WorkerPoolPromise) {
          const iI = await eI._WorkerPoolPromise;
          return await new Promise(((rI, mI) => {
            iI.push(((iI, EI) => {
              const gI = II => {
                  iI.removeEventListener("error", gI), iI.removeEventListener("message", wI), mI(II), EI()
                },
                wI = II => {
                  "decoded" === II.data.action && (iI.removeEventListener("error", gI), iI.removeEventListener("message", wI), II.data.success ? rI(II.data.decodedData) : mI({
                    message: II.data.ME
                  }), EI())
                };
              iI.addEventListener("error", gI), iI.addEventListener("message", wI), iI.postMessage({
                action: "setDefaultDecoderOptions",
                options: eI.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const MI = new Uint8Array(II.byteLength);
              MI.set(new Uint8Array(II.buffer, II.byteOffset, II.byteLength)), iI.postMessage({
                action: "decode",
                data: MI,
                caps: pI,
                options: JI
              }, [MI.buffer])
            }))
          }))
        }
        if (eI._DecoderModulePromise) {
          const pI = await eI._DecoderModulePromise;
          return eI.DefaultDecoderOptions.isDirty && (eI._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = eI.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((rI, mI) => {
            pI.decode(II, iI, JI).then((II => {
              rI(II)
            })).catch((II => {
              mI({
                message: II
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(II, JI, iI) {
        if ((II.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, JI), iI && (iI.transcodedFormat = II.transcodedFormat, iI.isInGammaSpace = II.isInGammaSpace, iI.hasAlpha = II.hasAlpha, iI.transcoderName = II.transcoderName);
        let pI = !0;
        switch (II.transcodedFormat) {
          case 32856:
            JI.type = 0, JI.format = 5;
            break;
          case 33321:
            JI.type = 0, JI.format = 6;
            break;
          case 33323:
            JI.type = 0, JI.format = 7;
            break;
          default:
            JI.format = II.transcodedFormat, pI = !1
        }
        if (JI._gammaSpace = II.isInGammaSpace, JI.generateMipMaps = II.mipmaps.length > 1, JI.width = II.mipmaps[0].width, JI.height = II.mipmaps[0].height, II.errors) throw new Error("KTX2 container - could not transcode the data. " + II.errors);
        for (let rI = 0; rI < II.mipmaps.length; ++rI) {
          const iI = II.mipmaps[rI];
          if (!iI || !iI.data) throw new Error("KTX2 container - could not transcode one of the image");
          pI ? (JI.width = iI.width, JI.height = iI.height, this._engine._uploadDataToTextureDirectly(JI, iI.data, 0, rI, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JI, II.transcodedFormat, iI.width, iI.height, iI.data, 0, rI)
        }
        JI._extension = ".ktx2", JI.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(II) {
        if (II.byteLength >= 12) {
          const JI = new Uint8Array(II.buffer, II.byteOffset, 12);
          if (171 === JI[0] && 75 === JI[1] && 84 === JI[2] && 88 === JI[3] && 32 === JI[4] && 50 === JI[5] && 48 === JI[6] && 187 === JI[7] && 13 === JI[8] && 10 === JI[9] && 26 === JI[10] && 10 === JI[11]) return !0
        }
        return !1
      }
    }

    function PI(II) {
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
    eI.URLConfig = {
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
    }, eI.DefaultNumWorkers = eI.GetDefaultNumWorkers(), eI.DefaultDecoderOptions = new class {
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
            transcodeFormat: [wI.BC1_RGB, wI.BC3_RGBA],
            yes: {
              transcodeFormat: wI.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = II, II
      }
    };
    class DI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, JI, iI, pI) {
        if (Array.isArray(II)) return;
        JI._invertVScale = !JI.invertY;
        const mI = JI.DH(),
          EI = new rI(II, 6),
          gI = PI(EI.glInternalFormat);
        null !== gI ? (JI.format = gI, JI._useSRGBBuffer = mI._getUseSRGBBuffer(!0, !JI.generateMipMaps), JI._gammaSpace = !0) : JI.format = EI.glInternalFormat;
        const wI = EI.numberOfMipmapLevels > 1 && JI.generateMipMaps;
        mI._unpackFlipY(!0), EI.uploadLevels(JI, JI.generateMipMaps), JI.width = EI.pixelWidth, JI.height = EI.pixelHeight, mI._setCubeMapTextureParams(JI, wI, EI.numberOfMipmapLevels - 1), JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), pI && pI()
      }
      loadData(II, JI, iI, mI) {
        if (rI.IsValid(II)) {
          JI._invertVScale = !JI.invertY;
          const pI = new rI(II, 1),
            mI = PI(pI.glInternalFormat);
          null !== mI ? (JI.format = mI, JI._useSRGBBuffer = JI.DH()._getUseSRGBBuffer(!0, !JI.generateMipMaps), JI._gammaSpace = !0) : JI.format = pI.glInternalFormat, iI(pI.pixelWidth, pI.pixelHeight, JI.generateMipMaps, !0, (() => {
            pI.uploadLevels(JI, JI.generateMipMaps)
          }), pI.isInvalid)
        } else if (eI.IsValid(II)) {
          new eI(JI.DH())._uploadAsync(II, JI, mI).then((() => {
            iI(JI.width, JI.height, JI.generateMipMaps, !0, (() => {}), !1)
          }), (II => {
            pI.e.Warn(`Failed to load KTX2 texture data: ${II.message}`), iI(0, 0, !1, !1, (() => {}), !0)
          }))
        } else pI.e.Error("texture missing KTX identifier"), iI(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);