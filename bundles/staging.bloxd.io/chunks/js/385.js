export const id = 385;
export const ids = [385];
export const modules = {
  55989: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _KTXTextureLoader: () => Ew
    });
    var Fw = Uw(42929);
    class Dw {
      constructor(ww, Pw) {
        if (this.data = ww, this.isInvalid = !1, !Dw.IsValid(ww)) return this.isInvalid = !0, void Fw.b.Error("texture missing KTX identifier");
        const Uw = Uint32Array.BYTES_PER_ELEMENT,
          uw = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Uw),
          jw = 67305985 === uw.getUint32(0, !0);
        return this.glType = uw.getUint32(1 * Uw, jw), this.glTypeSize = uw.getUint32(2 * Uw, jw), this.glFormat = uw.getUint32(3 * Uw, jw), this.glInternalFormat = uw.getUint32(4 * Uw, jw), this.glBaseInternalFormat = uw.getUint32(5 * Uw, jw), this.pixelWidth = uw.getUint32(6 * Uw, jw), this.pixelHeight = uw.getUint32(7 * Uw, jw), this.pixelDepth = uw.getUint32(8 * Uw, jw), this.numberOfArrayElements = uw.getUint32(9 * Uw, jw), this.numberOfFaces = uw.getUint32(10 * Uw, jw), this.numberOfMipmapLevels = uw.getUint32(11 * Uw, jw), this.bytesOfKeyValueData = uw.getUint32(12 * Uw, jw), 0 !== this.glType ? (Fw.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Fw.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Fw.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Pw ? (Fw.b.Error("number of faces expected" + Pw + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Dw.COMPRESSED_2D))
      }
      uploadLevels(ww, Pw) {
        switch (this.loadType) {
          case Dw.COMPRESSED_2D:
            this._upload2DCompressedLevels(ww, Pw);
          case Dw.TEX_2D:
          case Dw.COMPRESSED_3D:
          case Dw.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ww, Pw) {
        let Uw = Dw.HEADER_LEN + this.bytesOfKeyValueData,
          Fw = this.pixelWidth,
          uw = this.pixelHeight;
        const jw = Pw ? this.numberOfMipmapLevels : 1;
        for (let Dw = 0; Dw < jw; Dw++) {
          const Pw = new Int32Array(this.data.buffer, this.data.byteOffset + Uw, 1)[0];
          Uw += 4;
          for (let jw = 0; jw < this.numberOfFaces; jw++) {
            const pw = new Uint8Array(this.data.buffer, this.data.byteOffset + Uw, Pw);
            ww.jW()._uploadCompressedDataToTextureDirectly(ww, ww.format, Fw, uw, pw, jw, Dw), Uw += Pw, Uw += 3 - (Pw + 3) % 4
          }
          Fw = Math.max(1, .5 * Fw), uw = Math.max(1, .5 * uw)
        }
      }
      static IsValid(ww) {
        if (ww.byteLength >= 12) {
          const Pw = new Uint8Array(ww.buffer, ww.byteOffset, 12);
          if (171 === Pw[0] && 75 === Pw[1] && 84 === Pw[2] && 88 === Pw[3] && 32 === Pw[4] && 49 === Pw[5] && 49 === Pw[6] && 187 === Pw[7] && 13 === Pw[8] && 10 === Pw[9] && 26 === Pw[10] && 10 === Pw[11]) return !0
        }
        return !1
      }
    }
    Dw.HEADER_LEN = 64, Dw.COMPRESSED_2D = 0, Dw.COMPRESSED_3D = 1, Dw.TEX_2D = 2, Dw.TEX_3D = 3;
    class uw {
      constructor(ww) {
        this._pendingActions = new Array, this._workerInfos = ww.map((ww => ({
          workerPromise: Promise.resolve(ww),
          idle: !0
        })))
      }
      dispose() {
        for (const ww of this._workerInfos) ww.workerPromise.then((ww => {
          ww.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ww) {
        this._executeOnIdleWorker(ww) || this._pendingActions.push(ww)
      }
      _executeOnIdleWorker(ww) {
        for (const Pw of this._workerInfos)
          if (Pw.idle) return this._execute(Pw, ww), !0;
        return !1
      }
      _execute(ww, Pw) {
        ww.idle = !1, ww.workerPromise.then((Uw => {
          Pw(Uw, (() => {
            const Pw = this._pendingActions.shift();
            Pw ? this._execute(ww, Pw) : ww.idle = !0
          }))
        }))
      }
    }
    class jw extends uw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jw.DefaultOptions;
        super([]), this._maxWorkers = ww, this._createWorkerAsync = Pw, this._options = Uw
      }
      push(ww) {
        if (!this._executeOnIdleWorker(ww))
          if (this._workerInfos.length < this._maxWorkers) {
            const Pw = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Pw), this._execute(Pw, ww)
          } else this._pendingActions.push(ww)
      }
      _execute(ww, Pw) {
        ww.timeoutId && (clearTimeout(ww.timeoutId), delete ww.timeoutId), super._execute(ww, ((Uw, Fw) => {
          Pw(Uw, (() => {
            Fw(), ww.idle && (ww.timeoutId = setTimeout((() => {
              ww.workerPromise.then((ww => {
                ww.terminate()
              }));
              const Pw = this._workerInfos.indexOf(ww); - 1 !== Pw && this._workerInfos.splice(Pw, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    jw.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var pw, ow, Lw, Kw = Uw(43206);

    function tw(ww, Pw) {
      const Uw = Pw?.jsDecoderModule || KTX2DECODER;
      ww && (ww.wasmBaseUrl && (Uw.Transcoder.WasmBaseUrl = ww.wasmBaseUrl), ww.wasmUASTCToASTC && (Uw.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ww.wasmUASTCToASTC), ww.wasmUASTCToBC7 && (Uw.LiteTranscoder_UASTC_BC7.WasmModuleURL = ww.wasmUASTCToBC7), ww.wasmUASTCToRGBA_UNORM && (Uw.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ww.wasmUASTCToRGBA_UNORM), ww.wasmUASTCToRGBA_SRGB && (Uw.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ww.wasmUASTCToRGBA_SRGB), ww.wasmUASTCToR8_UNORM && (Uw.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ww.wasmUASTCToR8_UNORM), ww.wasmUASTCToRG8_UNORM && (Uw.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ww.wasmUASTCToRG8_UNORM), ww.jsMSCTranscoder && (Uw.MSCTranscoder.JSModuleURL = ww.jsMSCTranscoder), ww.wasmMSCTranscoder && (Uw.MSCTranscoder.WasmModuleURL = ww.wasmMSCTranscoder), ww.wasmZSTDDecoder && (Uw.ZSTDDecoder.WasmModuleURL = ww.wasmZSTDDecoder)), Pw && (Pw.wasmUASTCToASTC && (Uw.LiteTranscoder_UASTC_ASTC.WasmBinary = Pw.wasmUASTCToASTC), Pw.wasmUASTCToBC7 && (Uw.LiteTranscoder_UASTC_BC7.WasmBinary = Pw.wasmUASTCToBC7), Pw.wasmUASTCToRGBA_UNORM && (Uw.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Pw.wasmUASTCToRGBA_UNORM), Pw.wasmUASTCToRGBA_SRGB && (Uw.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Pw.wasmUASTCToRGBA_SRGB), Pw.wasmUASTCToR8_UNORM && (Uw.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Pw.wasmUASTCToR8_UNORM), Pw.wasmUASTCToRG8_UNORM && (Uw.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Pw.wasmUASTCToRG8_UNORM), Pw.jsMSCTranscoder && (Uw.MSCTranscoder.JSModule = Pw.jsMSCTranscoder), Pw.wasmMSCTranscoder && (Uw.MSCTranscoder.WasmBinary = Pw.wasmMSCTranscoder), Pw.wasmZSTDDecoder && (Uw.ZSTDDecoder.WasmBinary = Pw.wasmZSTDDecoder))
    }

    function ew(ww) {
      let Pw;
      "undefined" === typeof ww && "undefined" !== typeof KTX2DECODER && (ww = KTX2DECODER), onmessage = Uw => {
        if (Uw.data) switch (Uw.data.action) {
          case "init": {
            const Fw = Uw.data.urls;
            Fw && (Fw.jsDecoderModule && "undefined" === typeof ww && (importScripts(Fw.jsDecoderModule), ww = KTX2DECODER), tw(Fw)), Uw.data.wasmBinaries && tw(void 0, {
              ...Uw.data.wasmBinaries,
              jsDecoderModule: ww
            }), Pw = new ww.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ww.KTX2Decoder.DefaultDecoderOptions = Uw.data.options;
            break;
          case "decode":
            Pw.decode(Uw.data.data, Uw.data.caps, Uw.data.options).then((ww => {
              const Pw = [];
              for (let Uw = 0; Uw < ww.mipmaps.length; ++Uw) {
                const Fw = ww.mipmaps[Uw];
                Fw && Fw.data && Pw.push(Fw.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ww
              }, Pw)
            })).catch((ww => {
              postMessage({
                action: "decoded",
                success: !1,
                Uj: ww
              })
            }))
        }
      }
    }! function(ww) {
      ww[ww.ETC1S = 0] = "ETC1S", ww[ww.UASTC4x4 = 1] = "UASTC4x4", ww[ww.RGBA32 = 2] = "RGBA32"
    }(pw || (pw = {})),
    function(ww) {
      ww[ww.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ww[ww.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ww[ww.BC7_RGBA = 1] = "BC7_RGBA", ww[ww.BC3_RGBA = 2] = "BC3_RGBA", ww[ww.BC1_RGB = 3] = "BC1_RGB", ww[ww.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ww[ww.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ww[ww.ETC2_RGBA = 6] = "ETC2_RGBA", ww[ww.ETC1_RGB = 7] = "ETC1_RGB", ww[ww.RGBA32 = 8] = "RGBA32", ww[ww.R8 = 9] = "R8", ww[ww.RG8 = 10] = "RG8"
    }(ow || (ow = {})),
    function(ww) {
      ww[ww.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ww[ww.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ww[ww.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ww[ww.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ww[ww.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ww[ww.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ww[ww.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ww[ww.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ww[ww.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ww[ww.RGBA8Format = 32856] = "RGBA8Format", ww[ww.R8Format = 33321] = "R8Format", ww[ww.RG8Format = 33323] = "RG8Format"
    }(Lw || (Lw = {}));
    class Qw {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ww) {
        if (Qw._WorkerPoolPromise || Qw._DecoderModulePromise) return;
        const Pw = {
          wasmBaseUrl: Kw.f.ScriptBaseUrl,
          jsDecoderModule: Kw.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Kw.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Kw.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ww && "function" === typeof Worker && "undefined" !== typeof URL ? Qw._WorkerPoolPromise = new Promise((Uw => {
          const Fw = `${tw}(${ew})()`,
            Dw = URL.createObjectURL(new Blob([Fw], {
              type: "application/javascript"
            }));
          Uw(new jw(ww, (async () => await async function(ww, Pw, Uw) {
            return await new Promise(((Fw, Dw) => {
              const uw = Pw => {
                  ww.removeEventListener("error", uw), ww.removeEventListener("message", jw), Dw(Pw)
                },
                jw = Pw => {
                  "init" === Pw.data.action && (ww.removeEventListener("error", uw), ww.removeEventListener("message", jw), Fw(ww))
                };
              ww.addEventListener("error", uw), ww.addEventListener("message", jw), ww.postMessage({
                action: "init",
                urls: Uw,
                wasmBinaries: Pw
              })
            }))
          }(new Worker(Dw), void 0, Pw))))
        })) : "undefined" === typeof Qw._KTX2DecoderModule ? Qw._DecoderModulePromise = Kw.f.LoadBabylonScriptAsync(Pw.jsDecoderModule).then((() => (Qw._KTX2DecoderModule = KTX2DECODER, Qw._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Qw._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, tw(Pw, Qw._KTX2DecoderModule), new Qw._KTX2DecoderModule.KTX2Decoder))) : (Qw._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Qw._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Qw._DecoderModulePromise = Promise.resolve(new Qw._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qw.DefaultNumWorkers;
        this._engine = ww;
        const Uw = "object" === typeof Pw && Pw.workerPool || Qw.WorkerPool;
        if (Uw) Qw._WorkerPoolPromise = Promise.resolve(Uw);
        else {
          "object" === typeof Pw ? Qw._KTX2DecoderModule = Pw?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Qw._KTX2DecoderModule = KTX2DECODER);
          const ww = "number" === typeof Pw ? Pw : Pw.numWorkers ?? Qw.DefaultNumWorkers;
          Qw._Initialize(ww)
        }
      }
      async _uploadAsync(ww, Pw, Uw) {
        const Fw = await this._decodeAsync(ww, Uw);
        this._createTexture(Fw, Pw, Uw)
      }
      async _decodeAsync(ww, Pw) {
        const Uw = this._engine.getCaps(),
          Fw = {
            astc: !!Uw.astc,
            bptc: !!Uw.bptc,
            s3tc: !!Uw.s3tc,
            pvrtc: !!Uw.pvrtc,
            etc2: !!Uw.etc2,
            etc1: !!Uw.etc1
          };
        if (Qw._WorkerPoolPromise) {
          const Uw = await Qw._WorkerPoolPromise;
          return await new Promise(((Dw, uw) => {
            Uw.push(((Uw, jw) => {
              const pw = ww => {
                  Uw.removeEventListener("error", pw), Uw.removeEventListener("message", ow), uw(ww), jw()
                },
                ow = ww => {
                  "decoded" === ww.data.action && (Uw.removeEventListener("error", pw), Uw.removeEventListener("message", ow), ww.data.success ? Dw(ww.data.decodedData) : uw({
                    message: ww.data.Uj
                  }), jw())
                };
              Uw.addEventListener("error", pw), Uw.addEventListener("message", ow), Uw.postMessage({
                action: "setDefaultDecoderOptions",
                options: Qw.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Lw = new Uint8Array(ww.byteLength);
              Lw.set(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength)), Uw.postMessage({
                action: "decode",
                data: Lw,
                caps: Fw,
                options: Pw
              }, [Lw.buffer])
            }))
          }))
        }
        if (Qw._DecoderModulePromise) {
          const Fw = await Qw._DecoderModulePromise;
          return Qw.DefaultDecoderOptions.isDirty && (Qw._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Qw.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Dw, uw) => {
            Fw.decode(ww, Uw, Pw).then((ww => {
              Dw(ww)
            })).catch((ww => {
              uw({
                message: ww
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ww, Pw, Uw) {
        if ((ww.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Pw), Uw && (Uw.transcodedFormat = ww.transcodedFormat, Uw.isInGammaSpace = ww.isInGammaSpace, Uw.hasAlpha = ww.hasAlpha, Uw.transcoderName = ww.transcoderName);
        let Fw = !0;
        switch (ww.transcodedFormat) {
          case 32856:
            Pw.type = 0, Pw.format = 5;
            break;
          case 33321:
            Pw.type = 0, Pw.format = 6;
            break;
          case 33323:
            Pw.type = 0, Pw.format = 7;
            break;
          default:
            Pw.format = ww.transcodedFormat, Fw = !1
        }
        if (Pw._gammaSpace = ww.isInGammaSpace, Pw.generateMipMaps = ww.mipmaps.length > 1, Pw.width = ww.mipmaps[0].width, Pw.height = ww.mipmaps[0].height, ww.errors) throw new Error("KTX2 container - could not transcode the data. " + ww.errors);
        for (let Dw = 0; Dw < ww.mipmaps.length; ++Dw) {
          const Uw = ww.mipmaps[Dw];
          if (!Uw || !Uw.data) throw new Error("KTX2 container - could not transcode one of the image");
          Fw ? (Pw.width = Uw.width, Pw.height = Uw.height, this._engine._uploadDataToTextureDirectly(Pw, Uw.data, 0, Dw, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Pw, ww.transcodedFormat, Uw.width, Uw.height, Uw.data, 0, Dw)
        }
        Pw._extension = ".ktx2", Pw.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ww) {
        if (ww.byteLength >= 12) {
          const Pw = new Uint8Array(ww.buffer, ww.byteOffset, 12);
          if (171 === Pw[0] && 75 === Pw[1] && 84 === Pw[2] && 88 === Pw[3] && 32 === Pw[4] && 50 === Pw[5] && 48 === Pw[6] && 187 === Pw[7] && 13 === Pw[8] && 10 === Pw[9] && 26 === Pw[10] && 10 === Pw[11]) return !0
        }
        return !1
      }
    }

    function hw(ww) {
      switch (ww) {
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
    Qw.URLConfig = {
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
    }, Qw.DefaultNumWorkers = Qw.GetDefaultNumWorkers(), Qw.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ww) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ww && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ww, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ww) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ww && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ww, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ww) {
        this._forceRGBA !== ww && (this._forceRGBA = ww, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ww) {
        this._forceR8 !== ww && (this._forceR8 = ww, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ww) {
        this._forceRG8 !== ww && (this._forceRG8 = ww, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ww) {
        this._bypassTranscoders !== ww && (this._bypassTranscoders = ww, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ww = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ww.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ww.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ww.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ww.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ww.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ww.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [ow.BC1_RGB, ow.BC3_RGBA],
            yes: {
              transcodeFormat: ow.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ww, ww
      }
    };
    class Ew {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, Pw, Uw, Fw) {
        if (Array.isArray(ww)) return;
        Pw._invertVScale = !Pw.invertY;
        const uw = Pw.jW(),
          jw = new Dw(ww, 6),
          pw = hw(jw.glInternalFormat);
        null !== pw ? (Pw.format = pw, Pw._useSRGBBuffer = uw._getUseSRGBBuffer(!0, !Pw.generateMipMaps), Pw._gammaSpace = !0) : Pw.format = jw.glInternalFormat;
        const ow = jw.numberOfMipmapLevels > 1 && Pw.generateMipMaps;
        uw._unpackFlipY(!0), jw.uploadLevels(Pw, Pw.generateMipMaps), Pw.width = jw.pixelWidth, Pw.height = jw.pixelHeight, uw._setCubeMapTextureParams(Pw, ow, jw.numberOfMipmapLevels - 1), Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), Fw && Fw()
      }
      loadData(ww, Pw, Uw, uw) {
        if (Dw.IsValid(ww)) {
          Pw._invertVScale = !Pw.invertY;
          const Fw = new Dw(ww, 1),
            uw = hw(Fw.glInternalFormat);
          null !== uw ? (Pw.format = uw, Pw._useSRGBBuffer = Pw.jW()._getUseSRGBBuffer(!0, !Pw.generateMipMaps), Pw._gammaSpace = !0) : Pw.format = Fw.glInternalFormat, Uw(Fw.pixelWidth, Fw.pixelHeight, Pw.generateMipMaps, !0, (() => {
            Fw.uploadLevels(Pw, Pw.generateMipMaps)
          }), Fw.isInvalid)
        } else if (Qw.IsValid(ww)) {
          new Qw(Pw.jW())._uploadAsync(ww, Pw, uw).then((() => {
            Uw(Pw.width, Pw.height, Pw.generateMipMaps, !0, (() => {}), !1)
          }), (ww => {
            Fw.b.Warn(`Failed to load KTX2 texture data: ${ww.message}`), Uw(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Fw.b.Error("texture missing KTX identifier"), Uw(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);