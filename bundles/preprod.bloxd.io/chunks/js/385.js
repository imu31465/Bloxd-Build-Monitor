export const id = 385;
export const ids = [385];
export const modules = {
  55644: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _KTXTextureLoader: () => he
    });
    var Me = Ne(42956);
    class qe {
      constructor(ee, Pe) {
        if (this.data = ee, this.isInvalid = !1, !qe.IsValid(ee)) return this.isInvalid = !0, void Me.c.Error("texture missing KTX identifier");
        const Ne = Uint32Array.BYTES_PER_ELEMENT,
          ye = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ne),
          Ye = 67305985 === ye.getUint32(0, !0);
        return this.glType = ye.getUint32(1 * Ne, Ye), this.glTypeSize = ye.getUint32(2 * Ne, Ye), this.glFormat = ye.getUint32(3 * Ne, Ye), this.glInternalFormat = ye.getUint32(4 * Ne, Ye), this.glBaseInternalFormat = ye.getUint32(5 * Ne, Ye), this.pixelWidth = ye.getUint32(6 * Ne, Ye), this.pixelHeight = ye.getUint32(7 * Ne, Ye), this.pixelDepth = ye.getUint32(8 * Ne, Ye), this.numberOfArrayElements = ye.getUint32(9 * Ne, Ye), this.numberOfFaces = ye.getUint32(10 * Ne, Ye), this.numberOfMipmapLevels = ye.getUint32(11 * Ne, Ye), this.bytesOfKeyValueData = ye.getUint32(12 * Ne, Ye), 0 !== this.glType ? (Me.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Me.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Me.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Pe ? (Me.c.Error("number of faces expected" + Pe + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = qe.COMPRESSED_2D))
      }
      uploadLevels(ee, Pe) {
        switch (this.loadType) {
          case qe.COMPRESSED_2D:
            this._upload2DCompressedLevels(ee, Pe);
          case qe.TEX_2D:
          case qe.COMPRESSED_3D:
          case qe.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ee, Pe) {
        let Ne = qe.HEADER_LEN + this.bytesOfKeyValueData,
          Me = this.pixelWidth,
          ye = this.pixelHeight;
        const Ye = Pe ? this.numberOfMipmapLevels : 1;
        for (let qe = 0; qe < Ye; qe++) {
          const Pe = new Int32Array(this.data.buffer, this.data.byteOffset + Ne, 1)[0];
          Ne += 4;
          for (let Ye = 0; Ye < this.numberOfFaces; Ye++) {
            const te = new Uint8Array(this.data.buffer, this.data.byteOffset + Ne, Pe);
            ee.IH()._uploadCompressedDataToTextureDirectly(ee, ee.format, Me, ye, te, Ye, qe), Ne += Pe, Ne += 3 - (Pe + 3) % 4
          }
          Me = Math.max(1, .5 * Me), ye = Math.max(1, .5 * ye)
        }
      }
      static IsValid(ee) {
        if (ee.byteLength >= 12) {
          const Pe = new Uint8Array(ee.buffer, ee.byteOffset, 12);
          if (171 === Pe[0] && 75 === Pe[1] && 84 === Pe[2] && 88 === Pe[3] && 32 === Pe[4] && 49 === Pe[5] && 49 === Pe[6] && 187 === Pe[7] && 13 === Pe[8] && 10 === Pe[9] && 26 === Pe[10] && 10 === Pe[11]) return !0
        }
        return !1
      }
    }
    qe.HEADER_LEN = 64, qe.COMPRESSED_2D = 0, qe.COMPRESSED_3D = 1, qe.TEX_2D = 2, qe.TEX_3D = 3;
    class ye {
      constructor(ee) {
        this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
          workerPromise: Promise.resolve(ee),
          idle: !0
        })))
      }
      dispose() {
        for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
          ee.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ee) {
        this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
      }
      _executeOnIdleWorker(ee) {
        for (const Pe of this._workerInfos)
          if (Pe.idle) return this._execute(Pe, ee), !0;
        return !1
      }
      _execute(ee, Pe) {
        ee.idle = !1, ee.workerPromise.then((Ne => {
          Pe(Ne, (() => {
            const Pe = this._pendingActions.shift();
            Pe ? this._execute(ee, Pe) : ee.idle = !0
          }))
        }))
      }
    }
    class Ye extends ye {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ye.DefaultOptions;
        super([]), this._maxWorkers = ee, this._createWorkerAsync = Pe, this._options = Ne
      }
      push(ee) {
        if (!this._executeOnIdleWorker(ee))
          if (this._workerInfos.length < this._maxWorkers) {
            const Pe = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Pe), this._execute(Pe, ee)
          } else this._pendingActions.push(ee)
      }
      _execute(ee, Pe) {
        ee.timeoutId && (clearTimeout(ee.timeoutId), delete ee.timeoutId), super._execute(ee, ((Ne, Me) => {
          Pe(Ne, (() => {
            Me(), ee.idle && (ee.timeoutId = setTimeout((() => {
              ee.workerPromise.then((ee => {
                ee.terminate()
              }));
              const Pe = this._workerInfos.indexOf(ee); - 1 !== Pe && this._workerInfos.splice(Pe, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Ye.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var te, le, se, Qe = Ne(43243);

    function xe(ee, Pe) {
      const Ne = Pe?.jsDecoderModule || KTX2DECODER;
      ee && (ee.wasmBaseUrl && (Ne.Transcoder.WasmBaseUrl = ee.wasmBaseUrl), ee.wasmUASTCToASTC && (Ne.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ee.wasmUASTCToASTC), ee.wasmUASTCToBC7 && (Ne.LiteTranscoder_UASTC_BC7.WasmModuleURL = ee.wasmUASTCToBC7), ee.wasmUASTCToRGBA_UNORM && (Ne.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ee.wasmUASTCToRGBA_UNORM), ee.wasmUASTCToRGBA_SRGB && (Ne.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ee.wasmUASTCToRGBA_SRGB), ee.wasmUASTCToR8_UNORM && (Ne.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ee.wasmUASTCToR8_UNORM), ee.wasmUASTCToRG8_UNORM && (Ne.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ee.wasmUASTCToRG8_UNORM), ee.jsMSCTranscoder && (Ne.MSCTranscoder.JSModuleURL = ee.jsMSCTranscoder), ee.wasmMSCTranscoder && (Ne.MSCTranscoder.WasmModuleURL = ee.wasmMSCTranscoder), ee.wasmZSTDDecoder && (Ne.ZSTDDecoder.WasmModuleURL = ee.wasmZSTDDecoder)), Pe && (Pe.wasmUASTCToASTC && (Ne.LiteTranscoder_UASTC_ASTC.WasmBinary = Pe.wasmUASTCToASTC), Pe.wasmUASTCToBC7 && (Ne.LiteTranscoder_UASTC_BC7.WasmBinary = Pe.wasmUASTCToBC7), Pe.wasmUASTCToRGBA_UNORM && (Ne.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Pe.wasmUASTCToRGBA_UNORM), Pe.wasmUASTCToRGBA_SRGB && (Ne.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Pe.wasmUASTCToRGBA_SRGB), Pe.wasmUASTCToR8_UNORM && (Ne.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Pe.wasmUASTCToR8_UNORM), Pe.wasmUASTCToRG8_UNORM && (Ne.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Pe.wasmUASTCToRG8_UNORM), Pe.jsMSCTranscoder && (Ne.MSCTranscoder.JSModule = Pe.jsMSCTranscoder), Pe.wasmMSCTranscoder && (Ne.MSCTranscoder.WasmBinary = Pe.wasmMSCTranscoder), Pe.wasmZSTDDecoder && (Ne.ZSTDDecoder.WasmBinary = Pe.wasmZSTDDecoder))
    }

    function Re(ee) {
      let Pe;
      "undefined" === typeof ee && "undefined" !== typeof KTX2DECODER && (ee = KTX2DECODER), onmessage = Ne => {
        if (Ne.data) switch (Ne.data.action) {
          case "init": {
            const Me = Ne.data.urls;
            Me && (Me.jsDecoderModule && "undefined" === typeof ee && (importScripts(Me.jsDecoderModule), ee = KTX2DECODER), xe(Me)), Ne.data.wasmBinaries && xe(void 0, {
              ...Ne.data.wasmBinaries,
              jsDecoderModule: ee
            }), Pe = new ee.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ee.KTX2Decoder.DefaultDecoderOptions = Ne.data.options;
            break;
          case "decode":
            Pe.decode(Ne.data.data, Ne.data.caps, Ne.data.options).then((ee => {
              const Pe = [];
              for (let Ne = 0; Ne < ee.mipmaps.length; ++Ne) {
                const Me = ee.mipmaps[Ne];
                Me && Me.data && Pe.push(Me.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ee
              }, Pe)
            })).catch((ee => {
              postMessage({
                action: "decoded",
                success: !1,
                Rt: ee
              })
            }))
        }
      }
    }! function(ee) {
      ee[ee.ETC1S = 0] = "ETC1S", ee[ee.UASTC4x4 = 1] = "UASTC4x4", ee[ee.RGBA32 = 2] = "RGBA32"
    }(te || (te = {})),
    function(ee) {
      ee[ee.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ee[ee.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ee[ee.BC7_RGBA = 1] = "BC7_RGBA", ee[ee.BC3_RGBA = 2] = "BC3_RGBA", ee[ee.BC1_RGB = 3] = "BC1_RGB", ee[ee.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ee[ee.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ee[ee.ETC2_RGBA = 6] = "ETC2_RGBA", ee[ee.ETC1_RGB = 7] = "ETC1_RGB", ee[ee.RGBA32 = 8] = "RGBA32", ee[ee.R8 = 9] = "R8", ee[ee.RG8 = 10] = "RG8"
    }(le || (le = {})),
    function(ee) {
      ee[ee.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ee[ee.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ee[ee.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ee[ee.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ee[ee.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ee[ee.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ee[ee.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ee[ee.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ee[ee.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ee[ee.RGBA8Format = 32856] = "RGBA8Format", ee[ee.R8Format = 33321] = "R8Format", ee[ee.RG8Format = 33323] = "RG8Format"
    }(se || (se = {}));
    class Le {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ee) {
        if (Le._WorkerPoolPromise || Le._DecoderModulePromise) return;
        const Pe = {
          wasmBaseUrl: Qe.f.ScriptBaseUrl,
          jsDecoderModule: Qe.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Qe.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Qe.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ee && "function" === typeof Worker && "undefined" !== typeof URL ? Le._WorkerPoolPromise = new Promise((Ne => {
          const Me = `${xe}(${Re})()`,
            qe = URL.createObjectURL(new Blob([Me], {
              type: "application/javascript"
            }));
          Ne(new Ye(ee, (async () => await async function(ee, Pe, Ne) {
            return await new Promise(((Me, qe) => {
              const ye = Pe => {
                  ee.removeEventListener("error", ye), ee.removeEventListener("message", Ye), qe(Pe)
                },
                Ye = Pe => {
                  "init" === Pe.data.action && (ee.removeEventListener("error", ye), ee.removeEventListener("message", Ye), Me(ee))
                };
              ee.addEventListener("error", ye), ee.addEventListener("message", Ye), ee.postMessage({
                action: "init",
                urls: Ne,
                wasmBinaries: Pe
              })
            }))
          }(new Worker(qe), void 0, Pe))))
        })) : "undefined" === typeof Le._KTX2DecoderModule ? Le._DecoderModulePromise = Qe.f.LoadBabylonScriptAsync(Pe.jsDecoderModule).then((() => (Le._KTX2DecoderModule = KTX2DECODER, Le._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Le._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, xe(Pe, Le._KTX2DecoderModule), new Le._KTX2DecoderModule.KTX2Decoder))) : (Le._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Le._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Le._DecoderModulePromise = Promise.resolve(new Le._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Le.DefaultNumWorkers;
        this._engine = ee;
        const Ne = "object" === typeof Pe && Pe.workerPool || Le.WorkerPool;
        if (Ne) Le._WorkerPoolPromise = Promise.resolve(Ne);
        else {
          "object" === typeof Pe ? Le._KTX2DecoderModule = Pe?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Le._KTX2DecoderModule = KTX2DECODER);
          const ee = "number" === typeof Pe ? Pe : Pe.numWorkers ?? Le.DefaultNumWorkers;
          Le._Initialize(ee)
        }
      }
      async _uploadAsync(ee, Pe, Ne) {
        const Me = await this._decodeAsync(ee, Ne);
        this._createTexture(Me, Pe, Ne)
      }
      async _decodeAsync(ee, Pe) {
        const Ne = this._engine.getCaps(),
          Me = {
            astc: !!Ne.astc,
            bptc: !!Ne.bptc,
            s3tc: !!Ne.s3tc,
            pvrtc: !!Ne.pvrtc,
            etc2: !!Ne.etc2,
            etc1: !!Ne.etc1
          };
        if (Le._WorkerPoolPromise) {
          const Ne = await Le._WorkerPoolPromise;
          return await new Promise(((qe, ye) => {
            Ne.push(((Ne, Ye) => {
              const te = ee => {
                  Ne.removeEventListener("error", te), Ne.removeEventListener("message", le), ye(ee), Ye()
                },
                le = ee => {
                  "decoded" === ee.data.action && (Ne.removeEventListener("error", te), Ne.removeEventListener("message", le), ee.data.success ? qe(ee.data.decodedData) : ye({
                    message: ee.data.Rt
                  }), Ye())
                };
              Ne.addEventListener("error", te), Ne.addEventListener("message", le), Ne.postMessage({
                action: "setDefaultDecoderOptions",
                options: Le.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const se = new Uint8Array(ee.byteLength);
              se.set(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength)), Ne.postMessage({
                action: "decode",
                data: se,
                caps: Me,
                options: Pe
              }, [se.buffer])
            }))
          }))
        }
        if (Le._DecoderModulePromise) {
          const Me = await Le._DecoderModulePromise;
          return Le.DefaultDecoderOptions.isDirty && (Le._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Le.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((qe, ye) => {
            Me.decode(ee, Ne, Pe).then((ee => {
              qe(ee)
            })).catch((ee => {
              ye({
                message: ee
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ee, Pe, Ne) {
        if ((ee.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Pe), Ne && (Ne.transcodedFormat = ee.transcodedFormat, Ne.isInGammaSpace = ee.isInGammaSpace, Ne.hasAlpha = ee.hasAlpha, Ne.transcoderName = ee.transcoderName);
        let Me = !0;
        switch (ee.transcodedFormat) {
          case 32856:
            Pe.type = 0, Pe.format = 5;
            break;
          case 33321:
            Pe.type = 0, Pe.format = 6;
            break;
          case 33323:
            Pe.type = 0, Pe.format = 7;
            break;
          default:
            Pe.format = ee.transcodedFormat, Me = !1
        }
        if (Pe._gammaSpace = ee.isInGammaSpace, Pe.generateMipMaps = ee.mipmaps.length > 1, Pe.width = ee.mipmaps[0].width, Pe.height = ee.mipmaps[0].height, ee.errors) throw new Error("KTX2 container - could not transcode the data. " + ee.errors);
        for (let qe = 0; qe < ee.mipmaps.length; ++qe) {
          const Ne = ee.mipmaps[qe];
          if (!Ne || !Ne.data) throw new Error("KTX2 container - could not transcode one of the image");
          Me ? (Pe.width = Ne.width, Pe.height = Ne.height, this._engine._uploadDataToTextureDirectly(Pe, Ne.data, 0, qe, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Pe, ee.transcodedFormat, Ne.width, Ne.height, Ne.data, 0, qe)
        }
        Pe._extension = ".ktx2", Pe.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ee) {
        if (ee.byteLength >= 12) {
          const Pe = new Uint8Array(ee.buffer, ee.byteOffset, 12);
          if (171 === Pe[0] && 75 === Pe[1] && 84 === Pe[2] && 88 === Pe[3] && 32 === Pe[4] && 50 === Pe[5] && 48 === Pe[6] && 187 === Pe[7] && 13 === Pe[8] && 10 === Pe[9] && 26 === Pe[10] && 10 === Pe[11]) return !0
        }
        return !1
      }
    }

    function me(ee) {
      switch (ee) {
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
    Le.URLConfig = {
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
    }, Le.DefaultNumWorkers = Le.GetDefaultNumWorkers(), Le.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ee) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ee && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ee, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ee) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ee && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ee, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ee) {
        this._forceRGBA !== ee && (this._forceRGBA = ee, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ee) {
        this._forceR8 !== ee && (this._forceR8 = ee, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ee) {
        this._forceRG8 !== ee && (this._forceRG8 = ee, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ee) {
        this._bypassTranscoders !== ee && (this._bypassTranscoders = ee, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ee = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ee.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ee.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ee.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ee.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ee.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ee.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [le.BC1_RGB, le.BC3_RGBA],
            yes: {
              transcodeFormat: le.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ee, ee
      }
    };
    class he {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Pe, Ne, Me) {
        if (Array.isArray(ee)) return;
        Pe._invertVScale = !Pe.invertY;
        const ye = Pe.IH(),
          Ye = new qe(ee, 6),
          te = me(Ye.glInternalFormat);
        null !== te ? (Pe.format = te, Pe._useSRGBBuffer = ye._getUseSRGBBuffer(!0, !Pe.generateMipMaps), Pe._gammaSpace = !0) : Pe.format = Ye.glInternalFormat;
        const le = Ye.numberOfMipmapLevels > 1 && Pe.generateMipMaps;
        ye._unpackFlipY(!0), Ye.uploadLevels(Pe, Pe.generateMipMaps), Pe.width = Ye.pixelWidth, Pe.height = Ye.pixelHeight, ye._setCubeMapTextureParams(Pe, le, Ye.numberOfMipmapLevels - 1), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), Me && Me()
      }
      loadData(ee, Pe, Ne, ye) {
        if (qe.IsValid(ee)) {
          Pe._invertVScale = !Pe.invertY;
          const Me = new qe(ee, 1),
            ye = me(Me.glInternalFormat);
          null !== ye ? (Pe.format = ye, Pe._useSRGBBuffer = Pe.IH()._getUseSRGBBuffer(!0, !Pe.generateMipMaps), Pe._gammaSpace = !0) : Pe.format = Me.glInternalFormat, Ne(Me.pixelWidth, Me.pixelHeight, Pe.generateMipMaps, !0, (() => {
            Me.uploadLevels(Pe, Pe.generateMipMaps)
          }), Me.isInvalid)
        } else if (Le.IsValid(ee)) {
          new Le(Pe.IH())._uploadAsync(ee, Pe, ye).then((() => {
            Ne(Pe.width, Pe.height, Pe.generateMipMaps, !0, (() => {}), !1)
          }), (ee => {
            Me.c.Warn(`Failed to load KTX2 texture data: ${ee.message}`), Ne(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Me.c.Error("texture missing KTX identifier"), Ne(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);