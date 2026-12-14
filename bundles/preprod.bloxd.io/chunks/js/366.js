export const id = 366;
export const ids = [366];
export const modules = {
  55198: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _KTXTextureLoader: () => Cp
    });
    var Zp = gp(42162);
    class Tp {
      constructor(pp, op) {
        if (this.data = pp, this.isInvalid = !1, !Tp.IsValid(pp)) return this.isInvalid = !0, void Zp.c.Error("texture missing KTX identifier");
        const gp = Uint32Array.BYTES_PER_ELEMENT,
          zp = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * gp),
          Op = 67305985 === zp.getUint32(0, !0);
        return this.glType = zp.getUint32(1 * gp, Op), this.glTypeSize = zp.getUint32(2 * gp, Op), this.glFormat = zp.getUint32(3 * gp, Op), this.glInternalFormat = zp.getUint32(4 * gp, Op), this.glBaseInternalFormat = zp.getUint32(5 * gp, Op), this.pixelWidth = zp.getUint32(6 * gp, Op), this.pixelHeight = zp.getUint32(7 * gp, Op), this.pixelDepth = zp.getUint32(8 * gp, Op), this.numberOfArrayElements = zp.getUint32(9 * gp, Op), this.numberOfFaces = zp.getUint32(10 * gp, Op), this.numberOfMipmapLevels = zp.getUint32(11 * gp, Op), this.bytesOfKeyValueData = zp.getUint32(12 * gp, Op), 0 !== this.glType ? (Zp.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Zp.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Zp.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== op ? (Zp.c.Error("number of faces expected" + op + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Tp.COMPRESSED_2D))
      }
      uploadLevels(pp, op) {
        switch (this.loadType) {
          case Tp.COMPRESSED_2D:
            this._upload2DCompressedLevels(pp, op);
          case Tp.TEX_2D:
          case Tp.COMPRESSED_3D:
          case Tp.TEX_3D:
        }
      }
      _upload2DCompressedLevels(pp, op) {
        let gp = Tp.HEADER_LEN + this.bytesOfKeyValueData,
          Zp = this.pixelWidth,
          zp = this.pixelHeight;
        const Op = op ? this.numberOfMipmapLevels : 1;
        for (let Tp = 0; Tp < Op; Tp++) {
          const op = new Int32Array(this.data.buffer, this.data.byteOffset + gp, 1)[0];
          gp += 4;
          for (let Op = 0; Op < this.numberOfFaces; Op++) {
            const Dp = new Uint8Array(this.data.buffer, this.data.byteOffset + gp, op);
            pp.kU()._uploadCompressedDataToTextureDirectly(pp, pp.format, Zp, zp, Dp, Op, Tp), gp += op, gp += 3 - (op + 3) % 4
          }
          Zp = Math.max(1, .5 * Zp), zp = Math.max(1, .5 * zp)
        }
      }
      static IsValid(pp) {
        if (pp.byteLength >= 12) {
          const op = new Uint8Array(pp.buffer, pp.byteOffset, 12);
          if (171 === op[0] && 75 === op[1] && 84 === op[2] && 88 === op[3] && 32 === op[4] && 49 === op[5] && 49 === op[6] && 187 === op[7] && 13 === op[8] && 10 === op[9] && 26 === op[10] && 10 === op[11]) return !0
        }
        return !1
      }
    }
    Tp.HEADER_LEN = 64, Tp.COMPRESSED_2D = 0, Tp.COMPRESSED_3D = 1, Tp.TEX_2D = 2, Tp.TEX_3D = 3;
    class zp {
      constructor(pp) {
        this._pendingActions = new Array, this._workerInfos = pp.map((pp => ({
          workerPromise: Promise.resolve(pp),
          idle: !0
        })))
      }
      dispose() {
        for (const pp of this._workerInfos) pp.workerPromise.then((pp => {
          pp.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(pp) {
        this._executeOnIdleWorker(pp) || this._pendingActions.push(pp)
      }
      _executeOnIdleWorker(pp) {
        for (const op of this._workerInfos)
          if (op.idle) return this._execute(op, pp), !0;
        return !1
      }
      _execute(pp, op) {
        pp.idle = !1, pp.workerPromise.then((gp => {
          op(gp, (() => {
            const op = this._pendingActions.shift();
            op ? this._execute(pp, op) : pp.idle = !0
          }))
        }))
      }
    }
    class Op extends zp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Op.DefaultOptions;
        super([]), this._maxWorkers = pp, this._createWorkerAsync = op, this._options = gp
      }
      push(pp) {
        if (!this._executeOnIdleWorker(pp))
          if (this._workerInfos.length < this._maxWorkers) {
            const op = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(op), this._execute(op, pp)
          } else this._pendingActions.push(pp)
      }
      _execute(pp, op) {
        pp.timeoutId && (clearTimeout(pp.timeoutId), delete pp.timeoutId), super._execute(pp, ((gp, Zp) => {
          op(gp, (() => {
            Zp(), pp.idle && (pp.timeoutId = setTimeout((() => {
              pp.workerPromise.then((pp => {
                pp.terminate()
              }));
              const op = this._workerInfos.indexOf(pp); - 1 !== op && this._workerInfos.splice(op, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Op.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Dp, ap, Bp, Ip = gp(42436);

    function lp(pp, op) {
      const gp = op?.jsDecoderModule || KTX2DECODER;
      pp && (pp.wasmBaseUrl && (gp.Transcoder.WasmBaseUrl = pp.wasmBaseUrl), pp.wasmUASTCToASTC && (gp.LiteTranscoder_UASTC_ASTC.WasmModuleURL = pp.wasmUASTCToASTC), pp.wasmUASTCToBC7 && (gp.LiteTranscoder_UASTC_BC7.WasmModuleURL = pp.wasmUASTCToBC7), pp.wasmUASTCToRGBA_UNORM && (gp.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = pp.wasmUASTCToRGBA_UNORM), pp.wasmUASTCToRGBA_SRGB && (gp.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = pp.wasmUASTCToRGBA_SRGB), pp.wasmUASTCToR8_UNORM && (gp.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = pp.wasmUASTCToR8_UNORM), pp.wasmUASTCToRG8_UNORM && (gp.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = pp.wasmUASTCToRG8_UNORM), pp.jsMSCTranscoder && (gp.MSCTranscoder.JSModuleURL = pp.jsMSCTranscoder), pp.wasmMSCTranscoder && (gp.MSCTranscoder.WasmModuleURL = pp.wasmMSCTranscoder), pp.wasmZSTDDecoder && (gp.ZSTDDecoder.WasmModuleURL = pp.wasmZSTDDecoder)), op && (op.wasmUASTCToASTC && (gp.LiteTranscoder_UASTC_ASTC.WasmBinary = op.wasmUASTCToASTC), op.wasmUASTCToBC7 && (gp.LiteTranscoder_UASTC_BC7.WasmBinary = op.wasmUASTCToBC7), op.wasmUASTCToRGBA_UNORM && (gp.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = op.wasmUASTCToRGBA_UNORM), op.wasmUASTCToRGBA_SRGB && (gp.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = op.wasmUASTCToRGBA_SRGB), op.wasmUASTCToR8_UNORM && (gp.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = op.wasmUASTCToR8_UNORM), op.wasmUASTCToRG8_UNORM && (gp.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = op.wasmUASTCToRG8_UNORM), op.jsMSCTranscoder && (gp.MSCTranscoder.JSModule = op.jsMSCTranscoder), op.wasmMSCTranscoder && (gp.MSCTranscoder.WasmBinary = op.wasmMSCTranscoder), op.wasmZSTDDecoder && (gp.ZSTDDecoder.WasmBinary = op.wasmZSTDDecoder))
    }

    function bp(pp) {
      let op;
      "undefined" === typeof pp && "undefined" !== typeof KTX2DECODER && (pp = KTX2DECODER), onmessage = gp => {
        if (gp.data) switch (gp.data.action) {
          case "init": {
            const Zp = gp.data.urls;
            Zp && (Zp.jsDecoderModule && "undefined" === typeof pp && (importScripts(Zp.jsDecoderModule), pp = KTX2DECODER), lp(Zp)), gp.data.wasmBinaries && lp(void 0, {
              ...gp.data.wasmBinaries,
              jsDecoderModule: pp
            }), op = new pp.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            pp.KTX2Decoder.DefaultDecoderOptions = gp.data.options;
            break;
          case "decode":
            op.decode(gp.data.data, gp.data.caps, gp.data.options).then((pp => {
              const op = [];
              for (let gp = 0; gp < pp.mipmaps.length; ++gp) {
                const Zp = pp.mipmaps[gp];
                Zp && Zp.data && op.push(Zp.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: pp
              }, op)
            })).catch((pp => {
              postMessage({
                action: "decoded",
                success: !1,
                dD: pp
              })
            }))
        }
      }
    }! function(pp) {
      pp[pp.ETC1S = 0] = "ETC1S", pp[pp.UASTC4x4 = 1] = "UASTC4x4", pp[pp.RGBA32 = 2] = "RGBA32"
    }(Dp || (Dp = {})),
    function(pp) {
      pp[pp.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", pp[pp.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", pp[pp.BC7_RGBA = 1] = "BC7_RGBA", pp[pp.BC3_RGBA = 2] = "BC3_RGBA", pp[pp.BC1_RGB = 3] = "BC1_RGB", pp[pp.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", pp[pp.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", pp[pp.ETC2_RGBA = 6] = "ETC2_RGBA", pp[pp.ETC1_RGB = 7] = "ETC1_RGB", pp[pp.RGBA32 = 8] = "RGBA32", pp[pp.R8 = 9] = "R8", pp[pp.RG8 = 10] = "RG8"
    }(ap || (ap = {})),
    function(pp) {
      pp[pp.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", pp[pp.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", pp[pp.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", pp[pp.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", pp[pp.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", pp[pp.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", pp[pp.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", pp[pp.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", pp[pp.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", pp[pp.RGBA8Format = 32856] = "RGBA8Format", pp[pp.R8Format = 33321] = "R8Format", pp[pp.RG8Format = 33323] = "RG8Format"
    }(Bp || (Bp = {}));
    class jp {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(pp) {
        if (jp._WorkerPoolPromise || jp._DecoderModulePromise) return;
        const op = {
          wasmBaseUrl: Ip.f.ScriptBaseUrl,
          jsDecoderModule: Ip.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Ip.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Ip.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        pp && "function" === typeof Worker && "undefined" !== typeof URL ? jp._WorkerPoolPromise = new Promise((gp => {
          const Zp = `${lp}(${bp})()`,
            Tp = URL.createObjectURL(new Blob([Zp], {
              type: "application/javascript"
            }));
          gp(new Op(pp, (async () => await async function(pp, op, gp) {
            return await new Promise(((Zp, Tp) => {
              const zp = op => {
                  pp.removeEventListener("error", zp), pp.removeEventListener("message", Op), Tp(op)
                },
                Op = op => {
                  "init" === op.data.action && (pp.removeEventListener("error", zp), pp.removeEventListener("message", Op), Zp(pp))
                };
              pp.addEventListener("error", zp), pp.addEventListener("message", Op), pp.postMessage({
                action: "init",
                urls: gp,
                wasmBinaries: op
              })
            }))
          }(new Worker(Tp), void 0, op))))
        })) : "undefined" === typeof jp._KTX2DecoderModule ? jp._DecoderModulePromise = Ip.f.LoadBabylonScriptAsync(op.jsDecoderModule).then((() => (jp._KTX2DecoderModule = KTX2DECODER, jp._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, jp._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, lp(op, jp._KTX2DecoderModule), new jp._KTX2DecoderModule.KTX2Decoder))) : (jp._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, jp._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, jp._DecoderModulePromise = Promise.resolve(new jp._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jp.DefaultNumWorkers;
        this._engine = pp;
        const gp = "object" === typeof op && op.workerPool || jp.WorkerPool;
        if (gp) jp._WorkerPoolPromise = Promise.resolve(gp);
        else {
          "object" === typeof op ? jp._KTX2DecoderModule = op?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (jp._KTX2DecoderModule = KTX2DECODER);
          const pp = "number" === typeof op ? op : op.numWorkers ?? jp.DefaultNumWorkers;
          jp._Initialize(pp)
        }
      }
      async _uploadAsync(pp, op, gp) {
        const Zp = await this._decodeAsync(pp, gp);
        this._createTexture(Zp, op, gp)
      }
      async _decodeAsync(pp, op) {
        const gp = this._engine.getCaps(),
          Zp = {
            astc: !!gp.astc,
            bptc: !!gp.bptc,
            s3tc: !!gp.s3tc,
            pvrtc: !!gp.pvrtc,
            etc2: !!gp.etc2,
            etc1: !!gp.etc1
          };
        if (jp._WorkerPoolPromise) {
          const gp = await jp._WorkerPoolPromise;
          return await new Promise(((Tp, zp) => {
            gp.push(((gp, Op) => {
              const Dp = pp => {
                  gp.removeEventListener("error", Dp), gp.removeEventListener("message", ap), zp(pp), Op()
                },
                ap = pp => {
                  "decoded" === pp.data.action && (gp.removeEventListener("error", Dp), gp.removeEventListener("message", ap), pp.data.success ? Tp(pp.data.decodedData) : zp({
                    message: pp.data.dD
                  }), Op())
                };
              gp.addEventListener("error", Dp), gp.addEventListener("message", ap), gp.postMessage({
                action: "setDefaultDecoderOptions",
                options: jp.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Bp = new Uint8Array(pp.byteLength);
              Bp.set(new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength)), gp.postMessage({
                action: "decode",
                data: Bp,
                caps: Zp,
                options: op
              }, [Bp.buffer])
            }))
          }))
        }
        if (jp._DecoderModulePromise) {
          const Zp = await jp._DecoderModulePromise;
          return jp.DefaultDecoderOptions.isDirty && (jp._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = jp.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Tp, zp) => {
            Zp.decode(pp, gp, op).then((pp => {
              Tp(pp)
            })).catch((pp => {
              zp({
                message: pp
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(pp, op, gp) {
        if ((pp.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, op), gp && (gp.transcodedFormat = pp.transcodedFormat, gp.isInGammaSpace = pp.isInGammaSpace, gp.hasAlpha = pp.hasAlpha, gp.transcoderName = pp.transcoderName);
        let Zp = !0;
        switch (pp.transcodedFormat) {
          case 32856:
            op.type = 0, op.format = 5;
            break;
          case 33321:
            op.type = 0, op.format = 6;
            break;
          case 33323:
            op.type = 0, op.format = 7;
            break;
          default:
            op.format = pp.transcodedFormat, Zp = !1
        }
        if (op._gammaSpace = pp.isInGammaSpace, op.generateMipMaps = pp.mipmaps.length > 1, op.width = pp.mipmaps[0].width, op.height = pp.mipmaps[0].height, pp.errors) throw new Error("KTX2 container - could not transcode the data. " + pp.errors);
        for (let Tp = 0; Tp < pp.mipmaps.length; ++Tp) {
          const gp = pp.mipmaps[Tp];
          if (!gp || !gp.data) throw new Error("KTX2 container - could not transcode one of the image");
          Zp ? (op.width = gp.width, op.height = gp.height, this._engine._uploadDataToTextureDirectly(op, gp.data, 0, Tp, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(op, pp.transcodedFormat, gp.width, gp.height, gp.data, 0, Tp)
        }
        op._extension = ".ktx2", op.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(pp) {
        if (pp.byteLength >= 12) {
          const op = new Uint8Array(pp.buffer, pp.byteOffset, 12);
          if (171 === op[0] && 75 === op[1] && 84 === op[2] && 88 === op[3] && 32 === op[4] && 50 === op[5] && 48 === op[6] && 187 === op[7] && 13 === op[8] && 10 === op[9] && 26 === op[10] && 10 === op[11]) return !0
        }
        return !1
      }
    }

    function qp(pp) {
      switch (pp) {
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
    jp.URLConfig = {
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
    }, jp.DefaultNumWorkers = jp.GetDefaultNumWorkers(), jp.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(pp) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== pp && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = pp, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(pp) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== pp && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = pp, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(pp) {
        this._forceRGBA !== pp && (this._forceRGBA = pp, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(pp) {
        this._forceR8 !== pp && (this._forceR8 = pp, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(pp) {
        this._forceRG8 !== pp && (this._forceRG8 = pp, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(pp) {
        this._bypassTranscoders !== pp && (this._bypassTranscoders = pp, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const pp = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (pp.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (pp.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (pp.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (pp.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (pp.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (pp.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [ap.BC1_RGB, ap.BC3_RGBA],
            yes: {
              transcodeFormat: ap.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = pp, pp
      }
    };
    class Cp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(pp, op, gp, Zp) {
        if (Array.isArray(pp)) return;
        op._invertVScale = !op.invertY;
        const zp = op.kU(),
          Op = new Tp(pp, 6),
          Dp = qp(Op.glInternalFormat);
        null !== Dp ? (op.format = Dp, op._useSRGBBuffer = zp._getUseSRGBBuffer(!0, !op.generateMipMaps), op._gammaSpace = !0) : op.format = Op.glInternalFormat;
        const ap = Op.numberOfMipmapLevels > 1 && op.generateMipMaps;
        zp._unpackFlipY(!0), Op.uploadLevels(op, op.generateMipMaps), op.width = Op.pixelWidth, op.height = Op.pixelHeight, zp._setCubeMapTextureParams(op, ap, Op.numberOfMipmapLevels - 1), op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), Zp && Zp()
      }
      loadData(pp, op, gp, zp) {
        if (Tp.IsValid(pp)) {
          op._invertVScale = !op.invertY;
          const Zp = new Tp(pp, 1),
            zp = qp(Zp.glInternalFormat);
          null !== zp ? (op.format = zp, op._useSRGBBuffer = op.kU()._getUseSRGBBuffer(!0, !op.generateMipMaps), op._gammaSpace = !0) : op.format = Zp.glInternalFormat, gp(Zp.pixelWidth, Zp.pixelHeight, op.generateMipMaps, !0, (() => {
            Zp.uploadLevels(op, op.generateMipMaps)
          }), Zp.isInvalid)
        } else if (jp.IsValid(pp)) {
          new jp(op.kU())._uploadAsync(pp, op, zp).then((() => {
            gp(op.width, op.height, op.generateMipMaps, !0, (() => {}), !1)
          }), (pp => {
            Zp.c.Warn(`Failed to load KTX2 texture data: ${pp.message}`), gp(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Zp.c.Error("texture missing KTX identifier"), gp(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);