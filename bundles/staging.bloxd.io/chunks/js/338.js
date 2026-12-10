export const id = 338;
export const ids = [338];
export const modules = {
  53840: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _KTXTextureLoader: () => Nr
    });
    var mr = or(41230);
    class xr {
      constructor(rr, Wr) {
        if (this.data = rr, this.isInvalid = !1, !xr.IsValid(rr)) return this.isInvalid = !0, void mr.c.Error("texture missing KTX identifier");
        const or = Uint32Array.BYTES_PER_ELEMENT,
          Vr = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * or),
          Zr = 67305985 === Vr.getUint32(0, !0);
        return this.glType = Vr.getUint32(1 * or, Zr), this.glTypeSize = Vr.getUint32(2 * or, Zr), this.glFormat = Vr.getUint32(3 * or, Zr), this.glInternalFormat = Vr.getUint32(4 * or, Zr), this.glBaseInternalFormat = Vr.getUint32(5 * or, Zr), this.pixelWidth = Vr.getUint32(6 * or, Zr), this.pixelHeight = Vr.getUint32(7 * or, Zr), this.pixelDepth = Vr.getUint32(8 * or, Zr), this.numberOfArrayElements = Vr.getUint32(9 * or, Zr), this.numberOfFaces = Vr.getUint32(10 * or, Zr), this.numberOfMipmapLevels = Vr.getUint32(11 * or, Zr), this.bytesOfKeyValueData = Vr.getUint32(12 * or, Zr), 0 !== this.glType ? (mr.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (mr.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (mr.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Wr ? (mr.c.Error("number of faces expected" + Wr + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = xr.COMPRESSED_2D))
      }
      uploadLevels(rr, Wr) {
        switch (this.loadType) {
          case xr.COMPRESSED_2D:
            this._upload2DCompressedLevels(rr, Wr);
          case xr.TEX_2D:
          case xr.COMPRESSED_3D:
          case xr.TEX_3D:
        }
      }
      _upload2DCompressedLevels(rr, Wr) {
        let or = xr.HEADER_LEN + this.bytesOfKeyValueData,
          mr = this.pixelWidth,
          Vr = this.pixelHeight;
        const Zr = Wr ? this.numberOfMipmapLevels : 1;
        for (let xr = 0; xr < Zr; xr++) {
          const Wr = new Int32Array(this.data.buffer, this.data.byteOffset + or, 1)[0];
          or += 4;
          for (let Zr = 0; Zr < this.numberOfFaces; Zr++) {
            const dr = new Uint8Array(this.data.buffer, this.data.byteOffset + or, Wr);
            rr.pD()._uploadCompressedDataToTextureDirectly(rr, rr.format, mr, Vr, dr, Zr, xr), or += Wr, or += 3 - (Wr + 3) % 4
          }
          mr = Math.max(1, .5 * mr), Vr = Math.max(1, .5 * Vr)
        }
      }
      static IsValid(rr) {
        if (rr.byteLength >= 12) {
          const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
          if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 49 === Wr[5] && 49 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
        }
        return !1
      }
    }
    xr.HEADER_LEN = 64, xr.COMPRESSED_2D = 0, xr.COMPRESSED_3D = 1, xr.TEX_2D = 2, xr.TEX_3D = 3;
    class Vr {
      constructor(rr) {
        this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
          workerPromise: Promise.resolve(rr),
          idle: !0
        })))
      }
      dispose() {
        for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
          rr.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(rr) {
        this._executeOnIdleWorker(rr) || this._pendingActions.push(rr)
      }
      _executeOnIdleWorker(rr) {
        for (const Wr of this._workerInfos)
          if (Wr.idle) return this._execute(Wr, rr), !0;
        return !1
      }
      _execute(rr, Wr) {
        rr.idle = !1, rr.workerPromise.then((or => {
          Wr(or, (() => {
            const Wr = this._pendingActions.shift();
            Wr ? this._execute(rr, Wr) : rr.idle = !0
          }))
        }))
      }
    }
    class Zr extends Vr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zr.DefaultOptions;
        super([]), this._maxWorkers = rr, this._createWorkerAsync = Wr, this._options = or
      }
      push(rr) {
        if (!this._executeOnIdleWorker(rr))
          if (this._workerInfos.length < this._maxWorkers) {
            const Wr = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Wr), this._execute(Wr, rr)
          } else this._pendingActions.push(rr)
      }
      _execute(rr, Wr) {
        rr.timeoutId && (clearTimeout(rr.timeoutId), delete rr.timeoutId), super._execute(rr, ((or, mr) => {
          Wr(or, (() => {
            mr(), rr.idle && (rr.timeoutId = setTimeout((() => {
              rr.workerPromise.then((rr => {
                rr.terminate()
              }));
              const Wr = this._workerInfos.indexOf(rr); - 1 !== Wr && this._workerInfos.splice(Wr, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Zr.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var dr, Rr, gr, Xr = or(41513);

    function nr(rr, Wr) {
      const or = Wr?.jsDecoderModule || KTX2DECODER;
      rr && (rr.wasmBaseUrl && (or.Transcoder.WasmBaseUrl = rr.wasmBaseUrl), rr.wasmUASTCToASTC && (or.LiteTranscoder_UASTC_ASTC.WasmModuleURL = rr.wasmUASTCToASTC), rr.wasmUASTCToBC7 && (or.LiteTranscoder_UASTC_BC7.WasmModuleURL = rr.wasmUASTCToBC7), rr.wasmUASTCToRGBA_UNORM && (or.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = rr.wasmUASTCToRGBA_UNORM), rr.wasmUASTCToRGBA_SRGB && (or.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = rr.wasmUASTCToRGBA_SRGB), rr.wasmUASTCToR8_UNORM && (or.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = rr.wasmUASTCToR8_UNORM), rr.wasmUASTCToRG8_UNORM && (or.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = rr.wasmUASTCToRG8_UNORM), rr.jsMSCTranscoder && (or.MSCTranscoder.JSModuleURL = rr.jsMSCTranscoder), rr.wasmMSCTranscoder && (or.MSCTranscoder.WasmModuleURL = rr.wasmMSCTranscoder), rr.wasmZSTDDecoder && (or.ZSTDDecoder.WasmModuleURL = rr.wasmZSTDDecoder)), Wr && (Wr.wasmUASTCToASTC && (or.LiteTranscoder_UASTC_ASTC.WasmBinary = Wr.wasmUASTCToASTC), Wr.wasmUASTCToBC7 && (or.LiteTranscoder_UASTC_BC7.WasmBinary = Wr.wasmUASTCToBC7), Wr.wasmUASTCToRGBA_UNORM && (or.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Wr.wasmUASTCToRGBA_UNORM), Wr.wasmUASTCToRGBA_SRGB && (or.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Wr.wasmUASTCToRGBA_SRGB), Wr.wasmUASTCToR8_UNORM && (or.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Wr.wasmUASTCToR8_UNORM), Wr.wasmUASTCToRG8_UNORM && (or.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Wr.wasmUASTCToRG8_UNORM), Wr.jsMSCTranscoder && (or.MSCTranscoder.JSModule = Wr.jsMSCTranscoder), Wr.wasmMSCTranscoder && (or.MSCTranscoder.WasmBinary = Wr.wasmMSCTranscoder), Wr.wasmZSTDDecoder && (or.ZSTDDecoder.WasmBinary = Wr.wasmZSTDDecoder))
    }

    function Sr(rr) {
      let Wr;
      "undefined" === typeof rr && "undefined" !== typeof KTX2DECODER && (rr = KTX2DECODER), onmessage = or => {
        if (or.data) switch (or.data.action) {
          case "init": {
            const mr = or.data.urls;
            mr && (mr.jsDecoderModule && "undefined" === typeof rr && (importScripts(mr.jsDecoderModule), rr = KTX2DECODER), nr(mr)), or.data.wasmBinaries && nr(void 0, {
              ...or.data.wasmBinaries,
              jsDecoderModule: rr
            }), Wr = new rr.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            rr.KTX2Decoder.DefaultDecoderOptions = or.data.options;
            break;
          case "decode":
            Wr.decode(or.data.data, or.data.caps, or.data.options).then((rr => {
              const Wr = [];
              for (let or = 0; or < rr.mipmaps.length; ++or) {
                const mr = rr.mipmaps[or];
                mr && mr.data && Wr.push(mr.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: rr
              }, Wr)
            })).catch((rr => {
              postMessage({
                action: "decoded",
                success: !1,
                LZ: rr
              })
            }))
        }
      }
    }! function(rr) {
      rr[rr.ETC1S = 0] = "ETC1S", rr[rr.UASTC4x4 = 1] = "UASTC4x4", rr[rr.RGBA32 = 2] = "RGBA32"
    }(dr || (dr = {})),
    function(rr) {
      rr[rr.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", rr[rr.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", rr[rr.BC7_RGBA = 1] = "BC7_RGBA", rr[rr.BC3_RGBA = 2] = "BC3_RGBA", rr[rr.BC1_RGB = 3] = "BC1_RGB", rr[rr.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", rr[rr.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", rr[rr.ETC2_RGBA = 6] = "ETC2_RGBA", rr[rr.ETC1_RGB = 7] = "ETC1_RGB", rr[rr.RGBA32 = 8] = "RGBA32", rr[rr.R8 = 9] = "R8", rr[rr.RG8 = 10] = "RG8"
    }(Rr || (Rr = {})),
    function(rr) {
      rr[rr.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", rr[rr.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", rr[rr.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", rr[rr.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", rr[rr.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", rr[rr.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", rr[rr.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", rr[rr.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", rr[rr.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", rr[rr.RGBA8Format = 32856] = "RGBA8Format", rr[rr.R8Format = 33321] = "R8Format", rr[rr.RG8Format = 33323] = "RG8Format"
    }(gr || (gr = {}));
    class Er {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(rr) {
        if (Er._WorkerPoolPromise || Er._DecoderModulePromise) return;
        const Wr = {
          wasmBaseUrl: Xr.g.ScriptBaseUrl,
          jsDecoderModule: Xr.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Xr.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Xr.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        rr && "function" === typeof Worker && "undefined" !== typeof URL ? Er._WorkerPoolPromise = new Promise((or => {
          const mr = `${nr}(${Sr})()`,
            xr = URL.createObjectURL(new Blob([mr], {
              type: "application/javascript"
            }));
          or(new Zr(rr, (async () => await async function(rr, Wr, or) {
            return await new Promise(((mr, xr) => {
              const Vr = Wr => {
                  rr.removeEventListener("error", Vr), rr.removeEventListener("message", Zr), xr(Wr)
                },
                Zr = Wr => {
                  "init" === Wr.data.action && (rr.removeEventListener("error", Vr), rr.removeEventListener("message", Zr), mr(rr))
                };
              rr.addEventListener("error", Vr), rr.addEventListener("message", Zr), rr.postMessage({
                action: "init",
                urls: or,
                wasmBinaries: Wr
              })
            }))
          }(new Worker(xr), void 0, Wr))))
        })) : "undefined" === typeof Er._KTX2DecoderModule ? Er._DecoderModulePromise = Xr.g.LoadBabylonScriptAsync(Wr.jsDecoderModule).then((() => (Er._KTX2DecoderModule = KTX2DECODER, Er._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Er._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, nr(Wr, Er._KTX2DecoderModule), new Er._KTX2DecoderModule.KTX2Decoder))) : (Er._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Er._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Er._DecoderModulePromise = Promise.resolve(new Er._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Er.DefaultNumWorkers;
        this._engine = rr;
        const or = "object" === typeof Wr && Wr.workerPool || Er.WorkerPool;
        if (or) Er._WorkerPoolPromise = Promise.resolve(or);
        else {
          "object" === typeof Wr ? Er._KTX2DecoderModule = Wr?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Er._KTX2DecoderModule = KTX2DECODER);
          const rr = "number" === typeof Wr ? Wr : Wr.numWorkers ?? Er.DefaultNumWorkers;
          Er._Initialize(rr)
        }
      }
      async _uploadAsync(rr, Wr, or) {
        const mr = await this._decodeAsync(rr, or);
        this._createTexture(mr, Wr, or)
      }
      async _decodeAsync(rr, Wr) {
        const or = this._engine.getCaps(),
          mr = {
            astc: !!or.astc,
            bptc: !!or.bptc,
            s3tc: !!or.s3tc,
            pvrtc: !!or.pvrtc,
            etc2: !!or.etc2,
            etc1: !!or.etc1
          };
        if (Er._WorkerPoolPromise) {
          const or = await Er._WorkerPoolPromise;
          return await new Promise(((xr, Vr) => {
            or.push(((or, Zr) => {
              const dr = rr => {
                  or.removeEventListener("error", dr), or.removeEventListener("message", Rr), Vr(rr), Zr()
                },
                Rr = rr => {
                  "decoded" === rr.data.action && (or.removeEventListener("error", dr), or.removeEventListener("message", Rr), rr.data.success ? xr(rr.data.decodedData) : Vr({
                    message: rr.data.LZ
                  }), Zr())
                };
              or.addEventListener("error", dr), or.addEventListener("message", Rr), or.postMessage({
                action: "setDefaultDecoderOptions",
                options: Er.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const gr = new Uint8Array(rr.byteLength);
              gr.set(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength)), or.postMessage({
                action: "decode",
                data: gr,
                caps: mr,
                options: Wr
              }, [gr.buffer])
            }))
          }))
        }
        if (Er._DecoderModulePromise) {
          const mr = await Er._DecoderModulePromise;
          return Er.DefaultDecoderOptions.isDirty && (Er._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Er.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((xr, Vr) => {
            mr.decode(rr, or, Wr).then((rr => {
              xr(rr)
            })).catch((rr => {
              Vr({
                message: rr
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(rr, Wr, or) {
        if ((rr.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Wr), or && (or.transcodedFormat = rr.transcodedFormat, or.isInGammaSpace = rr.isInGammaSpace, or.hasAlpha = rr.hasAlpha, or.transcoderName = rr.transcoderName);
        let mr = !0;
        switch (rr.transcodedFormat) {
          case 32856:
            Wr.type = 0, Wr.format = 5;
            break;
          case 33321:
            Wr.type = 0, Wr.format = 6;
            break;
          case 33323:
            Wr.type = 0, Wr.format = 7;
            break;
          default:
            Wr.format = rr.transcodedFormat, mr = !1
        }
        if (Wr._gammaSpace = rr.isInGammaSpace, Wr.generateMipMaps = rr.mipmaps.length > 1, Wr.width = rr.mipmaps[0].width, Wr.height = rr.mipmaps[0].height, rr.errors) throw new Error("KTX2 container - could not transcode the data. " + rr.errors);
        for (let xr = 0; xr < rr.mipmaps.length; ++xr) {
          const or = rr.mipmaps[xr];
          if (!or || !or.data) throw new Error("KTX2 container - could not transcode one of the image");
          mr ? (Wr.width = or.width, Wr.height = or.height, this._engine._uploadDataToTextureDirectly(Wr, or.data, 0, xr, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Wr, rr.transcodedFormat, or.width, or.height, or.data, 0, xr)
        }
        Wr._extension = ".ktx2", Wr.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(rr) {
        if (rr.byteLength >= 12) {
          const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
          if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 50 === Wr[5] && 48 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
        }
        return !1
      }
    }

    function Br(rr) {
      switch (rr) {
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
    Er.URLConfig = {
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
    }, Er.DefaultNumWorkers = Er.GetDefaultNumWorkers(), Er.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(rr) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== rr && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = rr, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(rr) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== rr && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = rr, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(rr) {
        this._forceRGBA !== rr && (this._forceRGBA = rr, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(rr) {
        this._forceR8 !== rr && (this._forceR8 = rr, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(rr) {
        this._forceRG8 !== rr && (this._forceRG8 = rr, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(rr) {
        this._bypassTranscoders !== rr && (this._bypassTranscoders = rr, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const rr = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (rr.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (rr.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (rr.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (rr.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (rr.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (rr.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Rr.BC1_RGB, Rr.BC3_RGBA],
            yes: {
              transcodeFormat: Rr.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = rr, rr
      }
    };
    class Nr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(rr, Wr, or, mr) {
        if (Array.isArray(rr)) return;
        Wr._invertVScale = !Wr.invertY;
        const Vr = Wr.pD(),
          Zr = new xr(rr, 6),
          dr = Br(Zr.glInternalFormat);
        null !== dr ? (Wr.format = dr, Wr._useSRGBBuffer = Vr._getUseSRGBBuffer(!0, !Wr.generateMipMaps), Wr._gammaSpace = !0) : Wr.format = Zr.glInternalFormat;
        const Rr = Zr.numberOfMipmapLevels > 1 && Wr.generateMipMaps;
        Vr._unpackFlipY(!0), Zr.uploadLevels(Wr, Wr.generateMipMaps), Wr.width = Zr.pixelWidth, Wr.height = Zr.pixelHeight, Vr._setCubeMapTextureParams(Wr, Rr, Zr.numberOfMipmapLevels - 1), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
      }
      loadData(rr, Wr, or, Vr) {
        if (xr.IsValid(rr)) {
          Wr._invertVScale = !Wr.invertY;
          const mr = new xr(rr, 1),
            Vr = Br(mr.glInternalFormat);
          null !== Vr ? (Wr.format = Vr, Wr._useSRGBBuffer = Wr.pD()._getUseSRGBBuffer(!0, !Wr.generateMipMaps), Wr._gammaSpace = !0) : Wr.format = mr.glInternalFormat, or(mr.pixelWidth, mr.pixelHeight, Wr.generateMipMaps, !0, (() => {
            mr.uploadLevels(Wr, Wr.generateMipMaps)
          }), mr.isInvalid)
        } else if (Er.IsValid(rr)) {
          new Er(Wr.pD())._uploadAsync(rr, Wr, Vr).then((() => {
            or(Wr.width, Wr.height, Wr.generateMipMaps, !0, (() => {}), !1)
          }), (rr => {
            mr.c.Warn(`Failed to load KTX2 texture data: ${rr.message}`), or(0, 0, !1, !1, (() => {}), !0)
          }))
        } else mr.c.Error("texture missing KTX identifier"), or(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);