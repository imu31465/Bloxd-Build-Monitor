export const id = 380;
export const ids = [380];
export const modules = {
  55826: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _KTXTextureLoader: () => Jk
    });
    var Xk = Ck(44041);
    class Sk {
      constructor(kk, ek) {
        if (this.data = kk, this.isInvalid = !1, !Sk.IsValid(kk)) return this.isInvalid = !0, void Xk.c.Error("texture missing KTX identifier");
        const Ck = Uint32Array.BYTES_PER_ELEMENT,
          Tk = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ck),
          wk = 67305985 === Tk.getUint32(0, !0);
        return this.glType = Tk.getUint32(1 * Ck, wk), this.glTypeSize = Tk.getUint32(2 * Ck, wk), this.glFormat = Tk.getUint32(3 * Ck, wk), this.glInternalFormat = Tk.getUint32(4 * Ck, wk), this.glBaseInternalFormat = Tk.getUint32(5 * Ck, wk), this.pixelWidth = Tk.getUint32(6 * Ck, wk), this.pixelHeight = Tk.getUint32(7 * Ck, wk), this.pixelDepth = Tk.getUint32(8 * Ck, wk), this.numberOfArrayElements = Tk.getUint32(9 * Ck, wk), this.numberOfFaces = Tk.getUint32(10 * Ck, wk), this.numberOfMipmapLevels = Tk.getUint32(11 * Ck, wk), this.bytesOfKeyValueData = Tk.getUint32(12 * Ck, wk), 0 !== this.glType ? (Xk.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Xk.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Xk.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== ek ? (Xk.c.Error("number of faces expected" + ek + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Sk.COMPRESSED_2D))
      }
      uploadLevels(kk, ek) {
        switch (this.loadType) {
          case Sk.COMPRESSED_2D:
            this._upload2DCompressedLevels(kk, ek);
          case Sk.TEX_2D:
          case Sk.COMPRESSED_3D:
          case Sk.TEX_3D:
        }
      }
      _upload2DCompressedLevels(kk, ek) {
        let Ck = Sk.HEADER_LEN + this.bytesOfKeyValueData,
          Xk = this.pixelWidth,
          Tk = this.pixelHeight;
        const wk = ek ? this.numberOfMipmapLevels : 1;
        for (let Sk = 0; Sk < wk; Sk++) {
          const ek = new Int32Array(this.data.buffer, this.data.byteOffset + Ck, 1)[0];
          Ck += 4;
          for (let wk = 0; wk < this.numberOfFaces; wk++) {
            const ik = new Uint8Array(this.data.buffer, this.data.byteOffset + Ck, ek);
            kk.xJ()._uploadCompressedDataToTextureDirectly(kk, kk.format, Xk, Tk, ik, wk, Sk), Ck += ek, Ck += 3 - (ek + 3) % 4
          }
          Xk = Math.max(1, .5 * Xk), Tk = Math.max(1, .5 * Tk)
        }
      }
      static IsValid(kk) {
        if (kk.byteLength >= 12) {
          const ek = new Uint8Array(kk.buffer, kk.byteOffset, 12);
          if (171 === ek[0] && 75 === ek[1] && 84 === ek[2] && 88 === ek[3] && 32 === ek[4] && 49 === ek[5] && 49 === ek[6] && 187 === ek[7] && 13 === ek[8] && 10 === ek[9] && 26 === ek[10] && 10 === ek[11]) return !0
        }
        return !1
      }
    }
    Sk.HEADER_LEN = 64, Sk.COMPRESSED_2D = 0, Sk.COMPRESSED_3D = 1, Sk.TEX_2D = 2, Sk.TEX_3D = 3;
    class Tk {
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
        for (const ek of this._workerInfos)
          if (ek.idle) return this._execute(ek, kk), !0;
        return !1
      }
      _execute(kk, ek) {
        kk.idle = !1, kk.workerPromise.then((Ck => {
          ek(Ck, (() => {
            const ek = this._pendingActions.shift();
            ek ? this._execute(kk, ek) : kk.idle = !0
          }))
        }))
      }
    }
    class wk extends Tk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wk.DefaultOptions;
        super([]), this._maxWorkers = kk, this._createWorkerAsync = ek, this._options = Ck
      }
      push(kk) {
        if (!this._executeOnIdleWorker(kk))
          if (this._workerInfos.length < this._maxWorkers) {
            const ek = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ek), this._execute(ek, kk)
          } else this._pendingActions.push(kk)
      }
      _execute(kk, ek) {
        kk.timeoutId && (clearTimeout(kk.timeoutId), delete kk.timeoutId), super._execute(kk, ((Ck, Xk) => {
          ek(Ck, (() => {
            Xk(), kk.idle && (kk.timeoutId = setTimeout((() => {
              kk.workerPromise.then((kk => {
                kk.terminate()
              }));
              const ek = this._workerInfos.indexOf(kk); - 1 !== ek && this._workerInfos.splice(ek, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    wk.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var ik, Gk, Vk, Yk = Ck(44267);

    function dk(kk, ek) {
      const Ck = ek?.jsDecoderModule || KTX2DECODER;
      kk && (kk.wasmBaseUrl && (Ck.Transcoder.WasmBaseUrl = kk.wasmBaseUrl), kk.wasmUASTCToASTC && (Ck.LiteTranscoder_UASTC_ASTC.WasmModuleURL = kk.wasmUASTCToASTC), kk.wasmUASTCToBC7 && (Ck.LiteTranscoder_UASTC_BC7.WasmModuleURL = kk.wasmUASTCToBC7), kk.wasmUASTCToRGBA_UNORM && (Ck.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = kk.wasmUASTCToRGBA_UNORM), kk.wasmUASTCToRGBA_SRGB && (Ck.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = kk.wasmUASTCToRGBA_SRGB), kk.wasmUASTCToR8_UNORM && (Ck.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = kk.wasmUASTCToR8_UNORM), kk.wasmUASTCToRG8_UNORM && (Ck.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = kk.wasmUASTCToRG8_UNORM), kk.jsMSCTranscoder && (Ck.MSCTranscoder.JSModuleURL = kk.jsMSCTranscoder), kk.wasmMSCTranscoder && (Ck.MSCTranscoder.WasmModuleURL = kk.wasmMSCTranscoder), kk.wasmZSTDDecoder && (Ck.ZSTDDecoder.WasmModuleURL = kk.wasmZSTDDecoder)), ek && (ek.wasmUASTCToASTC && (Ck.LiteTranscoder_UASTC_ASTC.WasmBinary = ek.wasmUASTCToASTC), ek.wasmUASTCToBC7 && (Ck.LiteTranscoder_UASTC_BC7.WasmBinary = ek.wasmUASTCToBC7), ek.wasmUASTCToRGBA_UNORM && (Ck.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = ek.wasmUASTCToRGBA_UNORM), ek.wasmUASTCToRGBA_SRGB && (Ck.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = ek.wasmUASTCToRGBA_SRGB), ek.wasmUASTCToR8_UNORM && (Ck.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = ek.wasmUASTCToR8_UNORM), ek.wasmUASTCToRG8_UNORM && (Ck.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = ek.wasmUASTCToRG8_UNORM), ek.jsMSCTranscoder && (Ck.MSCTranscoder.JSModule = ek.jsMSCTranscoder), ek.wasmMSCTranscoder && (Ck.MSCTranscoder.WasmBinary = ek.wasmMSCTranscoder), ek.wasmZSTDDecoder && (Ck.ZSTDDecoder.WasmBinary = ek.wasmZSTDDecoder))
    }

    function uk(kk) {
      let ek;
      "undefined" === typeof kk && "undefined" !== typeof KTX2DECODER && (kk = KTX2DECODER), onmessage = Ck => {
        if (Ck.data) switch (Ck.data.action) {
          case "init": {
            const Xk = Ck.data.urls;
            Xk && (Xk.jsDecoderModule && "undefined" === typeof kk && (importScripts(Xk.jsDecoderModule), kk = KTX2DECODER), dk(Xk)), Ck.data.wasmBinaries && dk(void 0, {
              ...Ck.data.wasmBinaries,
              jsDecoderModule: kk
            }), ek = new kk.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            kk.KTX2Decoder.DefaultDecoderOptions = Ck.data.options;
            break;
          case "decode":
            ek.decode(Ck.data.data, Ck.data.caps, Ck.data.options).then((kk => {
              const ek = [];
              for (let Ck = 0; Ck < kk.mipmaps.length; ++Ck) {
                const Xk = kk.mipmaps[Ck];
                Xk && Xk.data && ek.push(Xk.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: kk
              }, ek)
            })).catch((kk => {
              postMessage({
                action: "decoded",
                success: !1,
                Qw: kk
              })
            }))
        }
      }
    }! function(kk) {
      kk[kk.ETC1S = 0] = "ETC1S", kk[kk.UASTC4x4 = 1] = "UASTC4x4", kk[kk.RGBA32 = 2] = "RGBA32"
    }(ik || (ik = {})),
    function(kk) {
      kk[kk.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", kk[kk.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", kk[kk.BC7_RGBA = 1] = "BC7_RGBA", kk[kk.BC3_RGBA = 2] = "BC3_RGBA", kk[kk.BC1_RGB = 3] = "BC1_RGB", kk[kk.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", kk[kk.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", kk[kk.ETC2_RGBA = 6] = "ETC2_RGBA", kk[kk.ETC1_RGB = 7] = "ETC1_RGB", kk[kk.RGBA32 = 8] = "RGBA32", kk[kk.R8 = 9] = "R8", kk[kk.RG8 = 10] = "RG8"
    }(Gk || (Gk = {})),
    function(kk) {
      kk[kk.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", kk[kk.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", kk[kk.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", kk[kk.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", kk[kk.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", kk[kk.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", kk[kk.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", kk[kk.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", kk[kk.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", kk[kk.RGBA8Format = 32856] = "RGBA8Format", kk[kk.R8Format = 33321] = "R8Format", kk[kk.RG8Format = 33323] = "RG8Format"
    }(Vk || (Vk = {}));
    class Kk {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(kk) {
        if (Kk._WorkerPoolPromise || Kk._DecoderModulePromise) return;
        const ek = {
          wasmBaseUrl: Yk.g.ScriptBaseUrl,
          jsDecoderModule: Yk.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Yk.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Yk.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        kk && "function" === typeof Worker && "undefined" !== typeof URL ? Kk._WorkerPoolPromise = new Promise((Ck => {
          const Xk = `${dk}(${uk})()`,
            Sk = URL.createObjectURL(new Blob([Xk], {
              type: "application/javascript"
            }));
          Ck(new wk(kk, (async () => await async function(kk, ek, Ck) {
            return await new Promise(((Xk, Sk) => {
              const Tk = ek => {
                  kk.removeEventListener("error", Tk), kk.removeEventListener("message", wk), Sk(ek)
                },
                wk = ek => {
                  "init" === ek.data.action && (kk.removeEventListener("error", Tk), kk.removeEventListener("message", wk), Xk(kk))
                };
              kk.addEventListener("error", Tk), kk.addEventListener("message", wk), kk.postMessage({
                action: "init",
                urls: Ck,
                wasmBinaries: ek
              })
            }))
          }(new Worker(Sk), void 0, ek))))
        })) : "undefined" === typeof Kk._KTX2DecoderModule ? Kk._DecoderModulePromise = Yk.g.LoadBabylonScriptAsync(ek.jsDecoderModule).then((() => (Kk._KTX2DecoderModule = KTX2DECODER, Kk._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Kk._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, dk(ek, Kk._KTX2DecoderModule), new Kk._KTX2DecoderModule.KTX2Decoder))) : (Kk._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Kk._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Kk._DecoderModulePromise = Promise.resolve(new Kk._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kk.DefaultNumWorkers;
        this._engine = kk;
        const Ck = "object" === typeof ek && ek.workerPool || Kk.WorkerPool;
        if (Ck) Kk._WorkerPoolPromise = Promise.resolve(Ck);
        else {
          "object" === typeof ek ? Kk._KTX2DecoderModule = ek?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Kk._KTX2DecoderModule = KTX2DECODER);
          const kk = "number" === typeof ek ? ek : ek.numWorkers ?? Kk.DefaultNumWorkers;
          Kk._Initialize(kk)
        }
      }
      async _uploadAsync(kk, ek, Ck) {
        const Xk = await this._decodeAsync(kk, Ck);
        this._createTexture(Xk, ek, Ck)
      }
      async _decodeAsync(kk, ek) {
        const Ck = this._engine.getCaps(),
          Xk = {
            astc: !!Ck.astc,
            bptc: !!Ck.bptc,
            s3tc: !!Ck.s3tc,
            pvrtc: !!Ck.pvrtc,
            etc2: !!Ck.etc2,
            etc1: !!Ck.etc1
          };
        if (Kk._WorkerPoolPromise) {
          const Ck = await Kk._WorkerPoolPromise;
          return await new Promise(((Sk, Tk) => {
            Ck.push(((Ck, wk) => {
              const ik = kk => {
                  Ck.removeEventListener("error", ik), Ck.removeEventListener("message", Gk), Tk(kk), wk()
                },
                Gk = kk => {
                  "decoded" === kk.data.action && (Ck.removeEventListener("error", ik), Ck.removeEventListener("message", Gk), kk.data.success ? Sk(kk.data.decodedData) : Tk({
                    message: kk.data.Qw
                  }), wk())
                };
              Ck.addEventListener("error", ik), Ck.addEventListener("message", Gk), Ck.postMessage({
                action: "setDefaultDecoderOptions",
                options: Kk.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Vk = new Uint8Array(kk.byteLength);
              Vk.set(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength)), Ck.postMessage({
                action: "decode",
                data: Vk,
                caps: Xk,
                options: ek
              }, [Vk.buffer])
            }))
          }))
        }
        if (Kk._DecoderModulePromise) {
          const Xk = await Kk._DecoderModulePromise;
          return Kk.DefaultDecoderOptions.isDirty && (Kk._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Kk.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Sk, Tk) => {
            Xk.decode(kk, Ck, ek).then((kk => {
              Sk(kk)
            })).catch((kk => {
              Tk({
                message: kk
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(kk, ek, Ck) {
        if ((kk.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, ek), Ck && (Ck.transcodedFormat = kk.transcodedFormat, Ck.isInGammaSpace = kk.isInGammaSpace, Ck.hasAlpha = kk.hasAlpha, Ck.transcoderName = kk.transcoderName);
        let Xk = !0;
        switch (kk.transcodedFormat) {
          case 32856:
            ek.type = 0, ek.format = 5;
            break;
          case 33321:
            ek.type = 0, ek.format = 6;
            break;
          case 33323:
            ek.type = 0, ek.format = 7;
            break;
          default:
            ek.format = kk.transcodedFormat, Xk = !1
        }
        if (ek._gammaSpace = kk.isInGammaSpace, ek.generateMipMaps = kk.mipmaps.length > 1, ek.width = kk.mipmaps[0].width, ek.height = kk.mipmaps[0].height, kk.errors) throw new Error("KTX2 container - could not transcode the data. " + kk.errors);
        for (let Sk = 0; Sk < kk.mipmaps.length; ++Sk) {
          const Ck = kk.mipmaps[Sk];
          if (!Ck || !Ck.data) throw new Error("KTX2 container - could not transcode one of the image");
          Xk ? (ek.width = Ck.width, ek.height = Ck.height, this._engine._uploadDataToTextureDirectly(ek, Ck.data, 0, Sk, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ek, kk.transcodedFormat, Ck.width, Ck.height, Ck.data, 0, Sk)
        }
        ek._extension = ".ktx2", ek.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(kk) {
        if (kk.byteLength >= 12) {
          const ek = new Uint8Array(kk.buffer, kk.byteOffset, 12);
          if (171 === ek[0] && 75 === ek[1] && 84 === ek[2] && 88 === ek[3] && 32 === ek[4] && 50 === ek[5] && 48 === ek[6] && 187 === ek[7] && 13 === ek[8] && 10 === ek[9] && 26 === ek[10] && 10 === ek[11]) return !0
        }
        return !1
      }
    }

    function Qk(kk) {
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
    Kk.URLConfig = {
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
    }, Kk.DefaultNumWorkers = Kk.GetDefaultNumWorkers(), Kk.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Gk.BC1_RGB, Gk.BC3_RGBA],
            yes: {
              transcodeFormat: Gk.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = kk, kk
      }
    };
    class Jk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, ek, Ck, Xk) {
        if (Array.isArray(kk)) return;
        ek._invertVScale = !ek.invertY;
        const Tk = ek.xJ(),
          wk = new Sk(kk, 6),
          ik = Qk(wk.glInternalFormat);
        null !== ik ? (ek.format = ik, ek._useSRGBBuffer = Tk._getUseSRGBBuffer(!0, !ek.generateMipMaps), ek._gammaSpace = !0) : ek.format = wk.glInternalFormat;
        const Gk = wk.numberOfMipmapLevels > 1 && ek.generateMipMaps;
        Tk._unpackFlipY(!0), wk.uploadLevels(ek, ek.generateMipMaps), ek.width = wk.pixelWidth, ek.height = wk.pixelHeight, Tk._setCubeMapTextureParams(ek, Gk, wk.numberOfMipmapLevels - 1), ek.isReady = !0, ek.onLoadedObservable.notifyObservers(ek), ek.onLoadedObservable.clear(), Xk && Xk()
      }
      loadData(kk, ek, Ck, Tk) {
        if (Sk.IsValid(kk)) {
          ek._invertVScale = !ek.invertY;
          const Xk = new Sk(kk, 1),
            Tk = Qk(Xk.glInternalFormat);
          null !== Tk ? (ek.format = Tk, ek._useSRGBBuffer = ek.xJ()._getUseSRGBBuffer(!0, !ek.generateMipMaps), ek._gammaSpace = !0) : ek.format = Xk.glInternalFormat, Ck(Xk.pixelWidth, Xk.pixelHeight, ek.generateMipMaps, !0, (() => {
            Xk.uploadLevels(ek, ek.generateMipMaps)
          }), Xk.isInvalid)
        } else if (Kk.IsValid(kk)) {
          new Kk(ek.xJ())._uploadAsync(kk, ek, Tk).then((() => {
            Ck(ek.width, ek.height, ek.generateMipMaps, !0, (() => {}), !1)
          }), (kk => {
            Xk.c.Warn(`Failed to load KTX2 texture data: ${kk.message}`), Ck(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Xk.c.Error("texture missing KTX identifier"), Ck(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);