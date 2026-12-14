export const id = 366;
export const ids = [366];
export const modules = {
  55361: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      _KTXTextureLoader: () => FY
    });
    var lY = bY(42441);
    class HY {
      constructor(YY, QY) {
        if (this.data = YY, this.isInvalid = !1, !HY.IsValid(YY)) return this.isInvalid = !0, void lY.e.Error("texture missing KTX identifier");
        const bY = Uint32Array.BYTES_PER_ELEMENT,
          vY = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * bY),
          qY = 67305985 === vY.getUint32(0, !0);
        return this.glType = vY.getUint32(1 * bY, qY), this.glTypeSize = vY.getUint32(2 * bY, qY), this.glFormat = vY.getUint32(3 * bY, qY), this.glInternalFormat = vY.getUint32(4 * bY, qY), this.glBaseInternalFormat = vY.getUint32(5 * bY, qY), this.pixelWidth = vY.getUint32(6 * bY, qY), this.pixelHeight = vY.getUint32(7 * bY, qY), this.pixelDepth = vY.getUint32(8 * bY, qY), this.numberOfArrayElements = vY.getUint32(9 * bY, qY), this.numberOfFaces = vY.getUint32(10 * bY, qY), this.numberOfMipmapLevels = vY.getUint32(11 * bY, qY), this.bytesOfKeyValueData = vY.getUint32(12 * bY, qY), 0 !== this.glType ? (lY.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (lY.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (lY.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== QY ? (lY.e.Error("number of faces expected" + QY + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = HY.COMPRESSED_2D))
      }
      uploadLevels(YY, QY) {
        switch (this.loadType) {
          case HY.COMPRESSED_2D:
            this._upload2DCompressedLevels(YY, QY);
          case HY.TEX_2D:
          case HY.COMPRESSED_3D:
          case HY.TEX_3D:
        }
      }
      _upload2DCompressedLevels(YY, QY) {
        let bY = HY.HEADER_LEN + this.bytesOfKeyValueData,
          lY = this.pixelWidth,
          vY = this.pixelHeight;
        const qY = QY ? this.numberOfMipmapLevels : 1;
        for (let HY = 0; HY < qY; HY++) {
          const QY = new Int32Array(this.data.buffer, this.data.byteOffset + bY, 1)[0];
          bY += 4;
          for (let qY = 0; qY < this.numberOfFaces; qY++) {
            const BY = new Uint8Array(this.data.buffer, this.data.byteOffset + bY, QY);
            YY.GK()._uploadCompressedDataToTextureDirectly(YY, YY.format, lY, vY, BY, qY, HY), bY += QY, bY += 3 - (QY + 3) % 4
          }
          lY = Math.max(1, .5 * lY), vY = Math.max(1, .5 * vY)
        }
      }
      static IsValid(YY) {
        if (YY.byteLength >= 12) {
          const QY = new Uint8Array(YY.buffer, YY.byteOffset, 12);
          if (171 === QY[0] && 75 === QY[1] && 84 === QY[2] && 88 === QY[3] && 32 === QY[4] && 49 === QY[5] && 49 === QY[6] && 187 === QY[7] && 13 === QY[8] && 10 === QY[9] && 26 === QY[10] && 10 === QY[11]) return !0
        }
        return !1
      }
    }
    HY.HEADER_LEN = 64, HY.COMPRESSED_2D = 0, HY.COMPRESSED_3D = 1, HY.TEX_2D = 2, HY.TEX_3D = 3;
    class vY {
      constructor(YY) {
        this._pendingActions = new Array, this._workerInfos = YY.map((YY => ({
          workerPromise: Promise.resolve(YY),
          idle: !0
        })))
      }
      dispose() {
        for (const YY of this._workerInfos) YY.workerPromise.then((YY => {
          YY.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(YY) {
        this._executeOnIdleWorker(YY) || this._pendingActions.push(YY)
      }
      _executeOnIdleWorker(YY) {
        for (const QY of this._workerInfos)
          if (QY.idle) return this._execute(QY, YY), !0;
        return !1
      }
      _execute(YY, QY) {
        YY.idle = !1, YY.workerPromise.then((bY => {
          QY(bY, (() => {
            const QY = this._pendingActions.shift();
            QY ? this._execute(YY, QY) : YY.idle = !0
          }))
        }))
      }
    }
    class qY extends vY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qY.DefaultOptions;
        super([]), this._maxWorkers = YY, this._createWorkerAsync = QY, this._options = bY
      }
      push(YY) {
        if (!this._executeOnIdleWorker(YY))
          if (this._workerInfos.length < this._maxWorkers) {
            const QY = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(QY), this._execute(QY, YY)
          } else this._pendingActions.push(YY)
      }
      _execute(YY, QY) {
        YY.timeoutId && (clearTimeout(YY.timeoutId), delete YY.timeoutId), super._execute(YY, ((bY, lY) => {
          QY(bY, (() => {
            lY(), YY.idle && (YY.timeoutId = setTimeout((() => {
              YY.workerPromise.then((YY => {
                YY.terminate()
              }));
              const QY = this._workerInfos.indexOf(YY); - 1 !== QY && this._workerInfos.splice(QY, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    qY.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var BY, VY, yY, pY = bY(42706);

    function ZY(YY, QY) {
      const bY = QY?.jsDecoderModule || KTX2DECODER;
      YY && (YY.wasmBaseUrl && (bY.Transcoder.WasmBaseUrl = YY.wasmBaseUrl), YY.wasmUASTCToASTC && (bY.LiteTranscoder_UASTC_ASTC.WasmModuleURL = YY.wasmUASTCToASTC), YY.wasmUASTCToBC7 && (bY.LiteTranscoder_UASTC_BC7.WasmModuleURL = YY.wasmUASTCToBC7), YY.wasmUASTCToRGBA_UNORM && (bY.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = YY.wasmUASTCToRGBA_UNORM), YY.wasmUASTCToRGBA_SRGB && (bY.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = YY.wasmUASTCToRGBA_SRGB), YY.wasmUASTCToR8_UNORM && (bY.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = YY.wasmUASTCToR8_UNORM), YY.wasmUASTCToRG8_UNORM && (bY.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = YY.wasmUASTCToRG8_UNORM), YY.jsMSCTranscoder && (bY.MSCTranscoder.JSModuleURL = YY.jsMSCTranscoder), YY.wasmMSCTranscoder && (bY.MSCTranscoder.WasmModuleURL = YY.wasmMSCTranscoder), YY.wasmZSTDDecoder && (bY.ZSTDDecoder.WasmModuleURL = YY.wasmZSTDDecoder)), QY && (QY.wasmUASTCToASTC && (bY.LiteTranscoder_UASTC_ASTC.WasmBinary = QY.wasmUASTCToASTC), QY.wasmUASTCToBC7 && (bY.LiteTranscoder_UASTC_BC7.WasmBinary = QY.wasmUASTCToBC7), QY.wasmUASTCToRGBA_UNORM && (bY.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = QY.wasmUASTCToRGBA_UNORM), QY.wasmUASTCToRGBA_SRGB && (bY.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = QY.wasmUASTCToRGBA_SRGB), QY.wasmUASTCToR8_UNORM && (bY.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = QY.wasmUASTCToR8_UNORM), QY.wasmUASTCToRG8_UNORM && (bY.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = QY.wasmUASTCToRG8_UNORM), QY.jsMSCTranscoder && (bY.MSCTranscoder.JSModule = QY.jsMSCTranscoder), QY.wasmMSCTranscoder && (bY.MSCTranscoder.WasmBinary = QY.wasmMSCTranscoder), QY.wasmZSTDDecoder && (bY.ZSTDDecoder.WasmBinary = QY.wasmZSTDDecoder))
    }

    function fY(YY) {
      let QY;
      "undefined" === typeof YY && "undefined" !== typeof KTX2DECODER && (YY = KTX2DECODER), onmessage = bY => {
        if (bY.data) switch (bY.data.action) {
          case "init": {
            const lY = bY.data.urls;
            lY && (lY.jsDecoderModule && "undefined" === typeof YY && (importScripts(lY.jsDecoderModule), YY = KTX2DECODER), ZY(lY)), bY.data.wasmBinaries && ZY(void 0, {
              ...bY.data.wasmBinaries,
              jsDecoderModule: YY
            }), QY = new YY.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            YY.KTX2Decoder.DefaultDecoderOptions = bY.data.options;
            break;
          case "decode":
            QY.decode(bY.data.data, bY.data.caps, bY.data.options).then((YY => {
              const QY = [];
              for (let bY = 0; bY < YY.mipmaps.length; ++bY) {
                const lY = YY.mipmaps[bY];
                lY && lY.data && QY.push(lY.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: YY
              }, QY)
            })).catch((YY => {
              postMessage({
                action: "decoded",
                success: !1,
                vB: YY
              })
            }))
        }
      }
    }! function(YY) {
      YY[YY.ETC1S = 0] = "ETC1S", YY[YY.UASTC4x4 = 1] = "UASTC4x4", YY[YY.RGBA32 = 2] = "RGBA32"
    }(BY || (BY = {})),
    function(YY) {
      YY[YY.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", YY[YY.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", YY[YY.BC7_RGBA = 1] = "BC7_RGBA", YY[YY.BC3_RGBA = 2] = "BC3_RGBA", YY[YY.BC1_RGB = 3] = "BC1_RGB", YY[YY.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", YY[YY.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", YY[YY.ETC2_RGBA = 6] = "ETC2_RGBA", YY[YY.ETC1_RGB = 7] = "ETC1_RGB", YY[YY.RGBA32 = 8] = "RGBA32", YY[YY.R8 = 9] = "R8", YY[YY.RG8 = 10] = "RG8"
    }(VY || (VY = {})),
    function(YY) {
      YY[YY.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", YY[YY.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", YY[YY.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", YY[YY.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", YY[YY.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", YY[YY.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", YY[YY.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", YY[YY.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", YY[YY.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", YY[YY.RGBA8Format = 32856] = "RGBA8Format", YY[YY.R8Format = 33321] = "R8Format", YY[YY.RG8Format = 33323] = "RG8Format"
    }(yY || (yY = {}));
    class CY {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(YY) {
        if (CY._WorkerPoolPromise || CY._DecoderModulePromise) return;
        const QY = {
          wasmBaseUrl: pY.f.ScriptBaseUrl,
          jsDecoderModule: pY.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: pY.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: pY.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: pY.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: pY.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: pY.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: pY.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: pY.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: pY.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: pY.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        YY && "function" === typeof Worker && "undefined" !== typeof URL ? CY._WorkerPoolPromise = new Promise((bY => {
          const lY = `${ZY}(${fY})()`,
            HY = URL.createObjectURL(new Blob([lY], {
              type: "application/javascript"
            }));
          bY(new qY(YY, (async () => await async function(YY, QY, bY) {
            return await new Promise(((lY, HY) => {
              const vY = QY => {
                  YY.removeEventListener("error", vY), YY.removeEventListener("message", qY), HY(QY)
                },
                qY = QY => {
                  "init" === QY.data.action && (YY.removeEventListener("error", vY), YY.removeEventListener("message", qY), lY(YY))
                };
              YY.addEventListener("error", vY), YY.addEventListener("message", qY), YY.postMessage({
                action: "init",
                urls: bY,
                wasmBinaries: QY
              })
            }))
          }(new Worker(HY), void 0, QY))))
        })) : "undefined" === typeof CY._KTX2DecoderModule ? CY._DecoderModulePromise = pY.f.LoadBabylonScriptAsync(QY.jsDecoderModule).then((() => (CY._KTX2DecoderModule = KTX2DECODER, CY._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, CY._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ZY(QY, CY._KTX2DecoderModule), new CY._KTX2DecoderModule.KTX2Decoder))) : (CY._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, CY._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, CY._DecoderModulePromise = Promise.resolve(new CY._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CY.DefaultNumWorkers;
        this._engine = YY;
        const bY = "object" === typeof QY && QY.workerPool || CY.WorkerPool;
        if (bY) CY._WorkerPoolPromise = Promise.resolve(bY);
        else {
          "object" === typeof QY ? CY._KTX2DecoderModule = QY?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (CY._KTX2DecoderModule = KTX2DECODER);
          const YY = "number" === typeof QY ? QY : QY.numWorkers ?? CY.DefaultNumWorkers;
          CY._Initialize(YY)
        }
      }
      async _uploadAsync(YY, QY, bY) {
        const lY = await this._decodeAsync(YY, bY);
        this._createTexture(lY, QY, bY)
      }
      async _decodeAsync(YY, QY) {
        const bY = this._engine.getCaps(),
          lY = {
            astc: !!bY.astc,
            bptc: !!bY.bptc,
            s3tc: !!bY.s3tc,
            pvrtc: !!bY.pvrtc,
            etc2: !!bY.etc2,
            etc1: !!bY.etc1
          };
        if (CY._WorkerPoolPromise) {
          const bY = await CY._WorkerPoolPromise;
          return await new Promise(((HY, vY) => {
            bY.push(((bY, qY) => {
              const BY = YY => {
                  bY.removeEventListener("error", BY), bY.removeEventListener("message", VY), vY(YY), qY()
                },
                VY = YY => {
                  "decoded" === YY.data.action && (bY.removeEventListener("error", BY), bY.removeEventListener("message", VY), YY.data.success ? HY(YY.data.decodedData) : vY({
                    message: YY.data.vB
                  }), qY())
                };
              bY.addEventListener("error", BY), bY.addEventListener("message", VY), bY.postMessage({
                action: "setDefaultDecoderOptions",
                options: CY.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const yY = new Uint8Array(YY.byteLength);
              yY.set(new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength)), bY.postMessage({
                action: "decode",
                data: yY,
                caps: lY,
                options: QY
              }, [yY.buffer])
            }))
          }))
        }
        if (CY._DecoderModulePromise) {
          const lY = await CY._DecoderModulePromise;
          return CY.DefaultDecoderOptions.isDirty && (CY._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = CY.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((HY, vY) => {
            lY.decode(YY, bY, QY).then((YY => {
              HY(YY)
            })).catch((YY => {
              vY({
                message: YY
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(YY, QY, bY) {
        if ((YY.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, QY), bY && (bY.transcodedFormat = YY.transcodedFormat, bY.isInGammaSpace = YY.isInGammaSpace, bY.hasAlpha = YY.hasAlpha, bY.transcoderName = YY.transcoderName);
        let lY = !0;
        switch (YY.transcodedFormat) {
          case 32856:
            QY.type = 0, QY.format = 5;
            break;
          case 33321:
            QY.type = 0, QY.format = 6;
            break;
          case 33323:
            QY.type = 0, QY.format = 7;
            break;
          default:
            QY.format = YY.transcodedFormat, lY = !1
        }
        if (QY._gammaSpace = YY.isInGammaSpace, QY.generateMipMaps = YY.mipmaps.length > 1, QY.width = YY.mipmaps[0].width, QY.height = YY.mipmaps[0].height, YY.errors) throw new Error("KTX2 container - could not transcode the data. " + YY.errors);
        for (let HY = 0; HY < YY.mipmaps.length; ++HY) {
          const bY = YY.mipmaps[HY];
          if (!bY || !bY.data) throw new Error("KTX2 container - could not transcode one of the image");
          lY ? (QY.width = bY.width, QY.height = bY.height, this._engine._uploadDataToTextureDirectly(QY, bY.data, 0, HY, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(QY, YY.transcodedFormat, bY.width, bY.height, bY.data, 0, HY)
        }
        QY._extension = ".ktx2", QY.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(YY) {
        if (YY.byteLength >= 12) {
          const QY = new Uint8Array(YY.buffer, YY.byteOffset, 12);
          if (171 === QY[0] && 75 === QY[1] && 84 === QY[2] && 88 === QY[3] && 32 === QY[4] && 50 === QY[5] && 48 === QY[6] && 187 === QY[7] && 13 === QY[8] && 10 === QY[9] && 26 === QY[10] && 10 === QY[11]) return !0
        }
        return !1
      }
    }

    function oY(YY) {
      switch (YY) {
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
    CY.URLConfig = {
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
    }, CY.DefaultNumWorkers = CY.GetDefaultNumWorkers(), CY.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(YY) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== YY && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = YY, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(YY) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== YY && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = YY, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(YY) {
        this._forceRGBA !== YY && (this._forceRGBA = YY, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(YY) {
        this._forceR8 !== YY && (this._forceR8 = YY, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(YY) {
        this._forceRG8 !== YY && (this._forceRG8 = YY, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(YY) {
        this._bypassTranscoders !== YY && (this._bypassTranscoders = YY, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const YY = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (YY.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (YY.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (YY.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (YY.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (YY.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (YY.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [VY.BC1_RGB, VY.BC3_RGBA],
            yes: {
              transcodeFormat: VY.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = YY, YY
      }
    };
    class FY {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(YY, QY, bY, lY) {
        if (Array.isArray(YY)) return;
        QY._invertVScale = !QY.invertY;
        const vY = QY.GK(),
          qY = new HY(YY, 6),
          BY = oY(qY.glInternalFormat);
        null !== BY ? (QY.format = BY, QY._useSRGBBuffer = vY._getUseSRGBBuffer(!0, !QY.generateMipMaps), QY._gammaSpace = !0) : QY.format = qY.glInternalFormat;
        const VY = qY.numberOfMipmapLevels > 1 && QY.generateMipMaps;
        vY._unpackFlipY(!0), qY.uploadLevels(QY, QY.generateMipMaps), QY.width = qY.pixelWidth, QY.height = qY.pixelHeight, vY._setCubeMapTextureParams(QY, VY, qY.numberOfMipmapLevels - 1), QY.isReady = !0, QY.onLoadedObservable.notifyObservers(QY), QY.onLoadedObservable.clear(), lY && lY()
      }
      loadData(YY, QY, bY, vY) {
        if (HY.IsValid(YY)) {
          QY._invertVScale = !QY.invertY;
          const lY = new HY(YY, 1),
            vY = oY(lY.glInternalFormat);
          null !== vY ? (QY.format = vY, QY._useSRGBBuffer = QY.GK()._getUseSRGBBuffer(!0, !QY.generateMipMaps), QY._gammaSpace = !0) : QY.format = lY.glInternalFormat, bY(lY.pixelWidth, lY.pixelHeight, QY.generateMipMaps, !0, (() => {
            lY.uploadLevels(QY, QY.generateMipMaps)
          }), lY.isInvalid)
        } else if (CY.IsValid(YY)) {
          new CY(QY.GK())._uploadAsync(YY, QY, vY).then((() => {
            bY(QY.width, QY.height, QY.generateMipMaps, !0, (() => {}), !1)
          }), (YY => {
            lY.e.Warn(`Failed to load KTX2 texture data: ${YY.message}`), bY(0, 0, !1, !1, (() => {}), !0)
          }))
        } else lY.e.Error("texture missing KTX identifier"), bY(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);