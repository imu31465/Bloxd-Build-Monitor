export const id = 385;
export const ids = [385];
export const modules = {
  55909: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _KTXTextureLoader: () => Lk
    });
    var rk = jk(43185);
    class Yk {
      constructor(kk, Rk) {
        if (this.data = kk, this.isInvalid = !1, !Yk.IsValid(kk)) return this.isInvalid = !0, void rk.b.Error("texture missing KTX identifier");
        const jk = Uint32Array.BYTES_PER_ELEMENT,
          Qk = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * jk),
          wk = 67305985 === Qk.getUint32(0, !0);
        return this.glType = Qk.getUint32(1 * jk, wk), this.glTypeSize = Qk.getUint32(2 * jk, wk), this.glFormat = Qk.getUint32(3 * jk, wk), this.glInternalFormat = Qk.getUint32(4 * jk, wk), this.glBaseInternalFormat = Qk.getUint32(5 * jk, wk), this.pixelWidth = Qk.getUint32(6 * jk, wk), this.pixelHeight = Qk.getUint32(7 * jk, wk), this.pixelDepth = Qk.getUint32(8 * jk, wk), this.numberOfArrayElements = Qk.getUint32(9 * jk, wk), this.numberOfFaces = Qk.getUint32(10 * jk, wk), this.numberOfMipmapLevels = Qk.getUint32(11 * jk, wk), this.bytesOfKeyValueData = Qk.getUint32(12 * jk, wk), 0 !== this.glType ? (rk.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (rk.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (rk.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Rk ? (rk.b.Error("number of faces expected" + Rk + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Yk.COMPRESSED_2D))
      }
      uploadLevels(kk, Rk) {
        switch (this.loadType) {
          case Yk.COMPRESSED_2D:
            this._upload2DCompressedLevels(kk, Rk);
          case Yk.TEX_2D:
          case Yk.COMPRESSED_3D:
          case Yk.TEX_3D:
        }
      }
      _upload2DCompressedLevels(kk, Rk) {
        let jk = Yk.HEADER_LEN + this.bytesOfKeyValueData,
          rk = this.pixelWidth,
          Qk = this.pixelHeight;
        const wk = Rk ? this.numberOfMipmapLevels : 1;
        for (let Yk = 0; Yk < wk; Yk++) {
          const Rk = new Int32Array(this.data.buffer, this.data.byteOffset + jk, 1)[0];
          jk += 4;
          for (let wk = 0; wk < this.numberOfFaces; wk++) {
            const Tk = new Uint8Array(this.data.buffer, this.data.byteOffset + jk, Rk);
            kk.YB()._uploadCompressedDataToTextureDirectly(kk, kk.format, rk, Qk, Tk, wk, Yk), jk += Rk, jk += 3 - (Rk + 3) % 4
          }
          rk = Math.max(1, .5 * rk), Qk = Math.max(1, .5 * Qk)
        }
      }
      static IsValid(kk) {
        if (kk.byteLength >= 12) {
          const Rk = new Uint8Array(kk.buffer, kk.byteOffset, 12);
          if (171 === Rk[0] && 75 === Rk[1] && 84 === Rk[2] && 88 === Rk[3] && 32 === Rk[4] && 49 === Rk[5] && 49 === Rk[6] && 187 === Rk[7] && 13 === Rk[8] && 10 === Rk[9] && 26 === Rk[10] && 10 === Rk[11]) return !0
        }
        return !1
      }
    }
    Yk.HEADER_LEN = 64, Yk.COMPRESSED_2D = 0, Yk.COMPRESSED_3D = 1, Yk.TEX_2D = 2, Yk.TEX_3D = 3;
    class Qk {
      constructor(kk) {
        this._pendingActions = new Array, this._workerInfos = kk.map((kk => ({
          workerPromise: Promise.resolve(kk),
          idle: !0
        })))
      }
      dispose() {
        for (const kk of this._workerInfos) kk.workerPromise.then((kk => {
          kk.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(kk) {
        this._executeOnIdleWorker(kk) || this._pendingActions.push(kk)
      }
      _executeOnIdleWorker(kk) {
        for (const Rk of this._workerInfos)
          if (Rk.idle) return this._execute(Rk, kk), !0;
        return !1
      }
      _execute(kk, Rk) {
        kk.idle = !1, kk.workerPromise.then((jk => {
          Rk(jk, (() => {
            const Rk = this._pendingActions.shift();
            Rk ? this._execute(kk, Rk) : kk.idle = !0
          }))
        }))
      }
    }
    class wk extends Qk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wk.DefaultOptions;
        super([]), this._maxWorkers = kk, this._createWorkerAsync = Rk, this._options = jk
      }
      push(kk) {
        if (!this._executeOnIdleWorker(kk))
          if (this._workerInfos.length < this._maxWorkers) {
            const Rk = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Rk), this._execute(Rk, kk)
          } else this._pendingActions.push(kk)
      }
      _execute(kk, Rk) {
        kk.timeoutId && (clearTimeout(kk.timeoutId), delete kk.timeoutId), super._execute(kk, ((jk, rk) => {
          Rk(jk, (() => {
            rk(), kk.idle && (kk.timeoutId = setTimeout((() => {
              kk.workerPromise.then((kk => {
                kk.terminate()
              }));
              const Rk = this._workerInfos.indexOf(kk); - 1 !== Rk && this._workerInfos.splice(Rk, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    wk.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Tk, ck, yk, Uk = jk(43420);

    function Ak(kk, Rk) {
      const jk = Rk?.jsDecoderModule || KTX2DECODER;
      kk && (kk.wasmBaseUrl && (jk.Transcoder.WasmBaseUrl = kk.wasmBaseUrl), kk.wasmUASTCToASTC && (jk.LiteTranscoder_UASTC_ASTC.WasmModuleURL = kk.wasmUASTCToASTC), kk.wasmUASTCToBC7 && (jk.LiteTranscoder_UASTC_BC7.WasmModuleURL = kk.wasmUASTCToBC7), kk.wasmUASTCToRGBA_UNORM && (jk.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = kk.wasmUASTCToRGBA_UNORM), kk.wasmUASTCToRGBA_SRGB && (jk.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = kk.wasmUASTCToRGBA_SRGB), kk.wasmUASTCToR8_UNORM && (jk.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = kk.wasmUASTCToR8_UNORM), kk.wasmUASTCToRG8_UNORM && (jk.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = kk.wasmUASTCToRG8_UNORM), kk.jsMSCTranscoder && (jk.MSCTranscoder.JSModuleURL = kk.jsMSCTranscoder), kk.wasmMSCTranscoder && (jk.MSCTranscoder.WasmModuleURL = kk.wasmMSCTranscoder), kk.wasmZSTDDecoder && (jk.ZSTDDecoder.WasmModuleURL = kk.wasmZSTDDecoder)), Rk && (Rk.wasmUASTCToASTC && (jk.LiteTranscoder_UASTC_ASTC.WasmBinary = Rk.wasmUASTCToASTC), Rk.wasmUASTCToBC7 && (jk.LiteTranscoder_UASTC_BC7.WasmBinary = Rk.wasmUASTCToBC7), Rk.wasmUASTCToRGBA_UNORM && (jk.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Rk.wasmUASTCToRGBA_UNORM), Rk.wasmUASTCToRGBA_SRGB && (jk.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Rk.wasmUASTCToRGBA_SRGB), Rk.wasmUASTCToR8_UNORM && (jk.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Rk.wasmUASTCToR8_UNORM), Rk.wasmUASTCToRG8_UNORM && (jk.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Rk.wasmUASTCToRG8_UNORM), Rk.jsMSCTranscoder && (jk.MSCTranscoder.JSModule = Rk.jsMSCTranscoder), Rk.wasmMSCTranscoder && (jk.MSCTranscoder.WasmBinary = Rk.wasmMSCTranscoder), Rk.wasmZSTDDecoder && (jk.ZSTDDecoder.WasmBinary = Rk.wasmZSTDDecoder))
    }

    function Ck(kk) {
      let Rk;
      "undefined" === typeof kk && "undefined" !== typeof KTX2DECODER && (kk = KTX2DECODER), onmessage = jk => {
        if (jk.data) switch (jk.data.action) {
          case "init": {
            const rk = jk.data.urls;
            rk && (rk.jsDecoderModule && "undefined" === typeof kk && (importScripts(rk.jsDecoderModule), kk = KTX2DECODER), Ak(rk)), jk.data.wasmBinaries && Ak(void 0, {
              ...jk.data.wasmBinaries,
              jsDecoderModule: kk
            }), Rk = new kk.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            kk.KTX2Decoder.DefaultDecoderOptions = jk.data.options;
            break;
          case "decode":
            Rk.decode(jk.data.data, jk.data.caps, jk.data.options).then((kk => {
              const Rk = [];
              for (let jk = 0; jk < kk.mipmaps.length; ++jk) {
                const rk = kk.mipmaps[jk];
                rk && rk.data && Rk.push(rk.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: kk
              }, Rk)
            })).catch((kk => {
              postMessage({
                action: "decoded",
                success: !1,
                TT: kk
              })
            }))
        }
      }
    }! function(kk) {
      kk[kk.ETC1S = 0] = "ETC1S", kk[kk.UASTC4x4 = 1] = "UASTC4x4", kk[kk.RGBA32 = 2] = "RGBA32"
    }(Tk || (Tk = {})),
    function(kk) {
      kk[kk.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", kk[kk.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", kk[kk.BC7_RGBA = 1] = "BC7_RGBA", kk[kk.BC3_RGBA = 2] = "BC3_RGBA", kk[kk.BC1_RGB = 3] = "BC1_RGB", kk[kk.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", kk[kk.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", kk[kk.ETC2_RGBA = 6] = "ETC2_RGBA", kk[kk.ETC1_RGB = 7] = "ETC1_RGB", kk[kk.RGBA32 = 8] = "RGBA32", kk[kk.R8 = 9] = "R8", kk[kk.RG8 = 10] = "RG8"
    }(ck || (ck = {})),
    function(kk) {
      kk[kk.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", kk[kk.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", kk[kk.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", kk[kk.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", kk[kk.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", kk[kk.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", kk[kk.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", kk[kk.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", kk[kk.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", kk[kk.RGBA8Format = 32856] = "RGBA8Format", kk[kk.R8Format = 33321] = "R8Format", kk[kk.RG8Format = 33323] = "RG8Format"
    }(yk || (yk = {}));
    class Ek {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(kk) {
        if (Ek._WorkerPoolPromise || Ek._DecoderModulePromise) return;
        const Rk = {
          wasmBaseUrl: Uk.f.ScriptBaseUrl,
          jsDecoderModule: Uk.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Uk.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Uk.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        kk && "function" === typeof Worker && "undefined" !== typeof URL ? Ek._WorkerPoolPromise = new Promise((jk => {
          const rk = `${Ak}(${Ck})()`,
            Yk = URL.createObjectURL(new Blob([rk], {
              type: "application/javascript"
            }));
          jk(new wk(kk, (async () => await async function(kk, Rk, jk) {
            return await new Promise(((rk, Yk) => {
              const Qk = Rk => {
                  kk.removeEventListener("error", Qk), kk.removeEventListener("message", wk), Yk(Rk)
                },
                wk = Rk => {
                  "init" === Rk.data.action && (kk.removeEventListener("error", Qk), kk.removeEventListener("message", wk), rk(kk))
                };
              kk.addEventListener("error", Qk), kk.addEventListener("message", wk), kk.postMessage({
                action: "init",
                urls: jk,
                wasmBinaries: Rk
              })
            }))
          }(new Worker(Yk), void 0, Rk))))
        })) : "undefined" === typeof Ek._KTX2DecoderModule ? Ek._DecoderModulePromise = Uk.f.LoadBabylonScriptAsync(Rk.jsDecoderModule).then((() => (Ek._KTX2DecoderModule = KTX2DECODER, Ek._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ek._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ak(Rk, Ek._KTX2DecoderModule), new Ek._KTX2DecoderModule.KTX2Decoder))) : (Ek._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ek._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ek._DecoderModulePromise = Promise.resolve(new Ek._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ek.DefaultNumWorkers;
        this._engine = kk;
        const jk = "object" === typeof Rk && Rk.workerPool || Ek.WorkerPool;
        if (jk) Ek._WorkerPoolPromise = Promise.resolve(jk);
        else {
          "object" === typeof Rk ? Ek._KTX2DecoderModule = Rk?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Ek._KTX2DecoderModule = KTX2DECODER);
          const kk = "number" === typeof Rk ? Rk : Rk.numWorkers ?? Ek.DefaultNumWorkers;
          Ek._Initialize(kk)
        }
      }
      async _uploadAsync(kk, Rk, jk) {
        const rk = await this._decodeAsync(kk, jk);
        this._createTexture(rk, Rk, jk)
      }
      async _decodeAsync(kk, Rk) {
        const jk = this._engine.getCaps(),
          rk = {
            astc: !!jk.astc,
            bptc: !!jk.bptc,
            s3tc: !!jk.s3tc,
            pvrtc: !!jk.pvrtc,
            etc2: !!jk.etc2,
            etc1: !!jk.etc1
          };
        if (Ek._WorkerPoolPromise) {
          const jk = await Ek._WorkerPoolPromise;
          return await new Promise(((Yk, Qk) => {
            jk.push(((jk, wk) => {
              const Tk = kk => {
                  jk.removeEventListener("error", Tk), jk.removeEventListener("message", ck), Qk(kk), wk()
                },
                ck = kk => {
                  "decoded" === kk.data.action && (jk.removeEventListener("error", Tk), jk.removeEventListener("message", ck), kk.data.success ? Yk(kk.data.decodedData) : Qk({
                    message: kk.data.TT
                  }), wk())
                };
              jk.addEventListener("error", Tk), jk.addEventListener("message", ck), jk.postMessage({
                action: "setDefaultDecoderOptions",
                options: Ek.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const yk = new Uint8Array(kk.byteLength);
              yk.set(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength)), jk.postMessage({
                action: "decode",
                data: yk,
                caps: rk,
                options: Rk
              }, [yk.buffer])
            }))
          }))
        }
        if (Ek._DecoderModulePromise) {
          const rk = await Ek._DecoderModulePromise;
          return Ek.DefaultDecoderOptions.isDirty && (Ek._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Ek.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Yk, Qk) => {
            rk.decode(kk, jk, Rk).then((kk => {
              Yk(kk)
            })).catch((kk => {
              Qk({
                message: kk
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(kk, Rk, jk) {
        if ((kk.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Rk), jk && (jk.transcodedFormat = kk.transcodedFormat, jk.isInGammaSpace = kk.isInGammaSpace, jk.hasAlpha = kk.hasAlpha, jk.transcoderName = kk.transcoderName);
        let rk = !0;
        switch (kk.transcodedFormat) {
          case 32856:
            Rk.type = 0, Rk.format = 5;
            break;
          case 33321:
            Rk.type = 0, Rk.format = 6;
            break;
          case 33323:
            Rk.type = 0, Rk.format = 7;
            break;
          default:
            Rk.format = kk.transcodedFormat, rk = !1
        }
        if (Rk._gammaSpace = kk.isInGammaSpace, Rk.generateMipMaps = kk.mipmaps.length > 1, Rk.width = kk.mipmaps[0].width, Rk.height = kk.mipmaps[0].height, kk.errors) throw new Error("KTX2 container - could not transcode the data. " + kk.errors);
        for (let Yk = 0; Yk < kk.mipmaps.length; ++Yk) {
          const jk = kk.mipmaps[Yk];
          if (!jk || !jk.data) throw new Error("KTX2 container - could not transcode one of the image");
          rk ? (Rk.width = jk.width, Rk.height = jk.height, this._engine._uploadDataToTextureDirectly(Rk, jk.data, 0, Yk, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Rk, kk.transcodedFormat, jk.width, jk.height, jk.data, 0, Yk)
        }
        Rk._extension = ".ktx2", Rk.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(kk) {
        if (kk.byteLength >= 12) {
          const Rk = new Uint8Array(kk.buffer, kk.byteOffset, 12);
          if (171 === Rk[0] && 75 === Rk[1] && 84 === Rk[2] && 88 === Rk[3] && 32 === Rk[4] && 50 === Rk[5] && 48 === Rk[6] && 187 === Rk[7] && 13 === Rk[8] && 10 === Rk[9] && 26 === Rk[10] && 10 === Rk[11]) return !0
        }
        return !1
      }
    }

    function Gk(kk) {
      switch (kk) {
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
    Ek.URLConfig = {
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
    }, Ek.DefaultNumWorkers = Ek.GetDefaultNumWorkers(), Ek.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(kk) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== kk && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = kk, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(kk) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== kk && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = kk, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(kk) {
        this._forceRGBA !== kk && (this._forceRGBA = kk, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(kk) {
        this._forceR8 !== kk && (this._forceR8 = kk, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(kk) {
        this._forceRG8 !== kk && (this._forceRG8 = kk, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(kk) {
        this._bypassTranscoders !== kk && (this._bypassTranscoders = kk, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const kk = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (kk.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (kk.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (kk.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (kk.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (kk.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (kk.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [ck.BC1_RGB, ck.BC3_RGBA],
            yes: {
              transcodeFormat: ck.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = kk, kk
      }
    };
    class Lk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, Rk, jk, rk) {
        if (Array.isArray(kk)) return;
        Rk._invertVScale = !Rk.invertY;
        const Qk = Rk.YB(),
          wk = new Yk(kk, 6),
          Tk = Gk(wk.glInternalFormat);
        null !== Tk ? (Rk.format = Tk, Rk._useSRGBBuffer = Qk._getUseSRGBBuffer(!0, !Rk.generateMipMaps), Rk._gammaSpace = !0) : Rk.format = wk.glInternalFormat;
        const ck = wk.numberOfMipmapLevels > 1 && Rk.generateMipMaps;
        Qk._unpackFlipY(!0), wk.uploadLevels(Rk, Rk.generateMipMaps), Rk.width = wk.pixelWidth, Rk.height = wk.pixelHeight, Qk._setCubeMapTextureParams(Rk, ck, wk.numberOfMipmapLevels - 1), Rk.isReady = !0, Rk.onLoadedObservable.notifyObservers(Rk), Rk.onLoadedObservable.clear(), rk && rk()
      }
      loadData(kk, Rk, jk, Qk) {
        if (Yk.IsValid(kk)) {
          Rk._invertVScale = !Rk.invertY;
          const rk = new Yk(kk, 1),
            Qk = Gk(rk.glInternalFormat);
          null !== Qk ? (Rk.format = Qk, Rk._useSRGBBuffer = Rk.YB()._getUseSRGBBuffer(!0, !Rk.generateMipMaps), Rk._gammaSpace = !0) : Rk.format = rk.glInternalFormat, jk(rk.pixelWidth, rk.pixelHeight, Rk.generateMipMaps, !0, (() => {
            rk.uploadLevels(Rk, Rk.generateMipMaps)
          }), rk.isInvalid)
        } else if (Ek.IsValid(kk)) {
          new Ek(Rk.YB())._uploadAsync(kk, Rk, Qk).then((() => {
            jk(Rk.width, Rk.height, Rk.generateMipMaps, !0, (() => {}), !1)
          }), (kk => {
            rk.b.Warn(`Failed to load KTX2 texture data: ${kk.message}`), jk(0, 0, !1, !1, (() => {}), !0)
          }))
        } else rk.b.Error("texture missing KTX identifier"), jk(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);