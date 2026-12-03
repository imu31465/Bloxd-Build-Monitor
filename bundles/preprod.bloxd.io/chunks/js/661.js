export const id = 661;
export const ids = [661];
export const modules = {
  56676: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _ENVTextureLoader: () => vI
    });
    var WI = sI(43554),
      QI = sI(40244),
      TI = sI(40271),
      eI = sI(43612),
      gI = sI(43459),
      MI = sI(43621),
      OI = (sI(43714), sI(56678)),
      lI = sI(41907),
      AI = (sI(56694), sI(56713), sI(43690));
    const cI = "image/png",
      zI = [134, 22, 135, 150, 246, 214, 150, 54];

    function JI(II) {
      const RI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let sI = 0;
      for (let eI = 0; eI < zI.length; eI++)
        if (RI.getUint8(sI++) !== zI[eI]) return lI.c.Error("Not a babylon environment map"), null;
      let WI, QI = "";
      for (; WI = RI.getUint8(sI++);) QI += String.fromCharCode(WI);
      let TI = JSON.parse(QI);
      return TI = qI(TI), TI.binaryDataPosition = sI, TI.specular && (TI.specular.lodGenerationScale = TI.specular.lodGenerationScale || .8), TI
    }

    function qI(II) {
      if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
      return 2 === II.version ? II : II = {
        ...II,
        version: 2,
        imageType: cI
      }
    }

    function XI(II, RI) {
      const sI = (RI = qI(RI)).specular;
      let WI = Math.log2(RI.width);
      if (WI = Math.round(WI) + 1, sI.mipmaps.length !== 6 * WI) throw new Error(`Unsupported specular mipmaps number "${sI.mipmaps.length}"`);
      const QI = new Array(WI);
      for (let TI = 0; TI < WI; TI++) {
        QI[TI] = new Array(6);
        for (let WI = 0; WI < 6; WI++) {
          const eI = sI.mipmaps[6 * TI + WI];
          QI[TI][WI] = new Uint8Array(II.buffer, II.byteOffset + RI.binaryDataPosition + eI.position, eI.length)
        }
      }
      return QI
    }

    function wI(II, RI) {
      RI = qI(RI);
      const sI = new Array(6),
        WI = RI.irradiance?.irradianceTexture;
      if (WI) {
        if (6 !== WI.faces.length) throw new Error(`Incorrect irradiance texture faces number "${WI.faces.length}"`);
        for (let QI = 0; QI < 6; QI++) {
          const TI = WI.faces[QI];
          sI[QI] = new Uint8Array(II.buffer, II.byteOffset + RI.binaryDataPosition + TI.position, TI.length)
        }
      }
      return sI
    }

    function EI(II, RI, sI) {
      const WI = (sI = qI(sI)).specular;
      if (!WI) return Promise.resolve([]);
      II._lodGenerationScale = WI.lodGenerationScale;
      const TI = [],
        eI = XI(RI, sI);
      TI.push(bI(II, eI, sI.imageType));
      const gI = sI.irradiance?.irradianceTexture;
      if (gI) {
        const WI = wI(RI, sI);
        let eI = null;
        sI.irradiance?.irradianceTexture?.dominantDirection && (eI = QI.n.FromArray(sI.irradiance.irradianceTexture.dominantDirection)), TI.push(xI(II, WI, gI.size, sI.imageType, eI))
      }
      return Promise.all(TI)
    }
    async function kI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
      return await new Promise(((AI, cI) => {
        if (sI) {
          const sI = RI.createTexture(null, !0, !0, null, 1, null, (II => {
            cI(II)
          }), II);
          WI?.onEffectCreatedObservable.addOnce((gI => {
            gI.executeWhenCompiled((() => {
              WI.externalTextureSamplerBinding = !0, WI.onApply = WI => {
                WI._bindTexture("textureSampler", sI), WI.setFloat2("scale", 1, RI._features.needsInvertingBitmap && II instanceof ImageBitmap ? -1 : 1)
              }, RI.scenes.length && (RI.scenes[0].postProcessManager.directRender([WI], OI, !0, TI, eI), RI.restoreDefaultFramebuffer(), sI.dispose(), URL.revokeObjectURL(QI), AI())
            }))
          }))
        } else {
          if (RI._uploadImageToTexture(lI, II, TI, eI), gI) {
            const sI = MI[eI];
            sI && RI._uploadImageToTexture(sI._texture, II, TI, 0)
          }
          AI()
        }
      }))
    }
    async function bI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cI;
      const WI = II.iJ();
      II.format = 5, II.type = 0, II.generateMipMaps = !0, II._cachedAnisotropicFilteringLevel = null, WI.updateTextureSamplingMode(3, II), await SI(II, RI, !0, sI), II.isReady = !0
    }
    async function xI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cI,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const TI = II.iJ(),
        eI = new gI.c(TI, 5),
        OI = new MI.b(TI, eI);
      II._irradianceTexture = OI, OI._dominantDirection = QI, eI.isCube = !0, eI.format = 5, eI.type = 0, eI.generateMipMaps = !0, eI._cachedAnisotropicFilteringLevel = null, eI.generateMipMaps = !0, eI.width = sI, eI.height = sI, TI.updateTextureSamplingMode(3, eI), await SI(eI, [RI], !1, WI), TI.generateMipMapsForCubemap(eI), eI.isReady = !0
    }
    async function SI(II, RI, QI) {
      let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cI;
      if (!(0, WI.f)(II.width)) throw new Error("Texture size must be a power of two");
      const lI = (0, TI.ILog2)(II.width) + 1,
        zI = II.iJ();
      let JI = !1,
        qI = !1,
        XI = null,
        wI = null,
        EI = null;
      const bI = zI.getCaps();
      bI.textureLOD ? zI._features.supportRenderAndCopyToLodForFloatTextures ? bI.textureHalfFloatRender && bI.textureHalfFloatLinearFiltering ? (JI = !0, II.type = 2) : bI.textureFloatRender && bI.textureFloatLinearFiltering && (JI = !0, II.type = 1) : JI = !1 : (JI = !1, qI = QI);
      let xI = 0;
      if (JI) zI.isWebGPU ? (xI = 1, await sI.e(695).then((() => sI(67219)))) : await sI.e(677).then((() => sI(67228))), XI = new OI.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, zI, !1, void 0, II.type, void 0, null, !1, void 0, xI), II._isRGBD = !1, II.invertY = !1, wI = zI.createRenderTargetCubeTexture(II.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: II.type,
        format: 5
      });
      else if (II._isRGBD = !0, II.invertY = !0, qI) {
        const RI = 3;
        EI = {};
        const sI = II._lodGenerationScale,
          WI = II._lodGenerationOffset;
        for (let QI = 0; QI < RI; QI++) {
          const TI = (lI - 1) * sI + WI,
            eI = WI + (TI - WI) * (1 - QI / (RI - 1)),
            OI = Math.round(Math.min(Math.max(eI, 0), TI)),
            AI = new gI.c(zI, 2);
          AI.isCube = !0, AI.invertY = !0, AI.generateMipMaps = !1, zI.updateTextureSamplingMode(2, AI);
          const cI = new MI.b(null);
          switch (cI._isCube = !0, cI._texture = AI, EI[OI] = cI, QI) {
            case 0:
              II._lodTextureLow = cI;
              break;
            case 1:
              II._lodTextureMid = cI;
              break;
            case 2:
              II._lodTextureHigh = cI
          }
        }
      }
      const SI = [];
      for (let sI = 0; sI < RI.length; sI++)
        for (let WI = 0; WI < 6; WI++) {
          const QI = RI[sI][WI],
            TI = (0, AI.j)(QI),
            gI = new Blob([TI], {
              type: eI
            }),
            MI = URL.createObjectURL(gI);
          let OI;
          if (zI._features.forceBitmapOverHTMLImageElement) OI = zI.createImageBitmap(gI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async RI => await kI(RI, zI, JI, XI, MI, WI, sI, qI, EI, wI, II)));
          else {
            const RI = new Image;
            RI.src = MI, OI = new Promise(((QI, TI) => {
              RI.onload = () => {
                kI(RI, zI, JI, XI, MI, WI, sI, qI, EI, wI, II).then((() => QI())).catch((II => {
                  TI(II)
                }))
              }, RI.onerror = II => {
                TI(II)
              }
            }))
          }
          SI.push(OI)
        }
      if (await Promise.all(SI), RI.length < lI) {
        let sI;
        const WI = Math.pow(2, lI - 1 - RI.length),
          QI = WI * WI * 4;
        switch (II.type) {
          case 0:
            sI = new Uint8Array(QI);
            break;
          case 2:
            sI = new Uint16Array(QI);
            break;
          case 1:
            sI = new Float32Array(QI)
        }
        for (let TI = RI.length; TI < lI; TI++)
          for (let RI = 0; RI < 6; RI++) zI._uploadArrayBufferViewToTexture(wI?.texture || II, sI, RI, TI)
      }
      if (wI) {
        const RI = II._irradianceTexture;
        II._irradianceTexture = null, zI._releaseTexture(II), wI._swapAndDie(II), II._irradianceTexture = RI
      }
      XI && XI.dispose(), qI && (II._lodTextureHigh && II._lodTextureHigh._texture && (II._lodTextureHigh._texture.isReady = !0), II._lodTextureMid && II._lodTextureMid._texture && (II._lodTextureMid._texture.isReady = !0), II._lodTextureLow && II._lodTextureLow._texture && (II._lodTextureLow._texture.isReady = !0))
    }

    function HI(II, RI) {
      const sI = (RI = qI(RI)).irradiance;
      if (!sI) return;
      const WI = new eI.f;
      QI.n.FromArrayToRef(sI.x, 0, WI.x), QI.n.FromArrayToRef(sI.y, 0, WI.y), QI.n.FromArrayToRef(sI.z, 0, WI.z), QI.n.FromArrayToRef(sI.xx, 0, WI.xx), QI.n.FromArrayToRef(sI.yy, 0, WI.yy), QI.n.FromArrayToRef(sI.zz, 0, WI.zz), QI.n.FromArrayToRef(sI.yz, 0, WI.yz), QI.n.FromArrayToRef(sI.zx, 0, WI.zx), QI.n.FromArrayToRef(sI.xy, 0, WI.xy), II._sphericalPolynomial = WI
    }
    var pI = sI(56721);
    class vI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, RI, sI, WI, QI) {
        if (Array.isArray(II)) return;
        const TI = JI(II);
        if (TI) {
          RI.width = TI.width, RI.height = TI.width;
          try {
            (0, pI.b)(), HI(RI, TI), EI(RI, II, TI).then((() => {
              RI.isReady = !0, RI.onLoadedObservable.notifyObservers(RI), RI.onLoadedObservable.clear(), WI && WI()
            }), (II => {
              QI?.("Can not upload environment levels", II)
            }))
          } catch (eI) {
            QI?.("Can not upload environment file", eI)
          }
        } else QI && QI("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56721: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(56655),
      QI = sI(43621);
    let TI = !1;

    function eI() {
      TI || (TI = !0, QI.b.prototype._sphericalPolynomialTargetSize = 0, QI.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(QI.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = WI.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((II => {
              this._texture._sphericalPolynomial = II, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(II) {
          this._texture && (this._texture._sphericalPolynomial = II)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  56655: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(43612),
      eI = sI(40249),
      gI = sI(40354);
    class MI {
      constructor(II, RI, sI, WI) {
        this.name = II, this.worldAxisForNormal = RI, this.worldAxisForFileX = sI, this.worldAxisForFileY = WI
      }
    }
    class OI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.rU()?.iJ().flushFramebuffer();
        const RI = II.getSize().width,
          sI = II._sphericalPolynomialTargetSize,
          WI = sI > 0 ? this._NearestPow2Floor(sI) : 0,
          QI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          TI = WI > 0 && WI < RI && QI,
          eI = TI ? Math.max(0, Math.round(Math.log2(RI / WI))) : 0,
          gI = TI ? Math.max(1, Math.floor(RI / Math.pow(2, eI))) : RI,
          MI = II.readPixels(0, eI, void 0, !1),
          OI = II.readPixels(1, eI, void 0, !1);
        let lI, AI;
        II.isRenderTarget ? (lI = II.readPixels(3, eI, void 0, !1), AI = II.readPixels(2, eI, void 0, !1)) : (lI = II.readPixels(2, eI, void 0, !1), AI = II.readPixels(3, eI, void 0, !1));
        const cI = II.readPixels(4, eI, void 0, !1),
          zI = II.readPixels(5, eI, void 0, !1),
          JI = II.gammaSpace,
          qI = WI > 0 && WI < RI && !TI;
        return new Promise((II => {
          Promise.all([OI, MI, lI, AI, cI, zI]).then((sI => {
            let [QI, TI, eI, MI, OI, lI] = sI, AI = gI;
            if (qI) {
              const II = 4;
              QI = this._DownsampleFace(QI, RI, WI, II), TI = this._DownsampleFace(TI, RI, WI, II), eI = this._DownsampleFace(eI, RI, WI, II), MI = this._DownsampleFace(MI, RI, WI, II), OI = this._DownsampleFace(OI, RI, WI, II), lI = this._DownsampleFace(lI, RI, WI, II), AI = WI
            }
            const cI = {
              size: AI,
              right: TI,
              left: QI,
              up: eI,
              down: MI,
              front: OI,
              back: lI,
              format: 5,
              type: QI instanceof Float32Array ? 1 : 0,
              gammaSpace: JI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(cI))
          }))
        }))
      }
      static _AreaElement(II, RI) {
        return Math.atan2(II * RI, Math.sqrt(II * II + RI * RI + 1))
      }
      static _DownsampleFace(II, RI, sI, WI) {
        const QI = II instanceof Float32Array ? II : Float32Array.from(II),
          TI = sI * sI * WI,
          eI = new Float32Array(TI),
          gI = RI / sI,
          MI = 1 / (gI * gI);
        for (let lI = 0; lI < sI; lI++) {
          const II = Math.floor(lI * gI),
            TI = Math.floor((lI + 1) * gI);
          for (let OI = 0; OI < sI; OI++) {
            const AI = Math.floor(OI * gI),
              cI = Math.floor((OI + 1) * gI),
              zI = (lI * sI + OI) * WI;
            for (let sI = 0; sI < WI; sI++) {
              let gI = 0;
              for (let eI = II; eI < TI; eI++)
                for (let II = AI; II < cI; II++) gI += QI[(eI * RI + II) * WI + sI];
              eI[zI + sI] = gI * MI
            }
          }
        }
        if (II instanceof Float32Array) return eI;
        const OI = new(0, II.constructor)(TI);
        for (let lI = 0; lI < TI; lI++) OI[lI] = eI[lI] + .5 | 0;
        return OI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = RI > 0 ? this._NearestPow2Floor(RI) : 0;
        if (sI > 0 && II.size > sI) {
          const RI = 5 === II.format ? 4 : 3,
            WI = ["right", "left", "up", "down", "front", "back"],
            QI = {};
          for (const TI of WI) QI[TI] = this._DownsampleFace(II[TI], II.size, sI, RI);
          II = {
            ...II,
            ...QI,
            size: sI
          }
        }
        const WI = new TI.d;
        let MI = 0;
        const OI = 2 / II.size,
          lI = OI,
          AI = .5 * OI,
          cI = AI - 1;
        for (let TI = 0; TI < 6; TI++) {
          const RI = this._FileFaces[TI],
            sI = II[RI.name];
          let zI = cI;
          const JI = 5 === II.format ? 4 : 3;
          for (let TI = 0; TI < II.size; TI++) {
            let qI = cI;
            for (let lI = 0; lI < II.size; lI++) {
              const cI = RI.worldAxisForFileX.scale(qI).add(RI.worldAxisForFileY.scale(zI)).add(RI.worldAxisForNormal);
              cI.normalize();
              const XI = this._AreaElement(qI - AI, zI - AI) - this._AreaElement(qI - AI, zI + AI) - this._AreaElement(qI + AI, zI - AI) + this._AreaElement(qI + AI, zI + AI);
              let wI = sI[TI * II.size * JI + lI * JI + 0],
                EI = sI[TI * II.size * JI + lI * JI + 1],
                kI = sI[TI * II.size * JI + lI * JI + 2];
              isNaN(wI) && (wI = 0), isNaN(EI) && (EI = 0), isNaN(kI) && (kI = 0), 0 === II.type && (wI /= 255, EI /= 255, kI /= 255), II.gammaSpace && (wI = Math.pow((0, QI.Clamp)(wI), eI.g), EI = Math.pow((0, QI.Clamp)(EI), eI.g), kI = Math.pow((0, QI.Clamp)(kI), eI.g));
              const bI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(wI, EI, kI);
                if (II > bI) {
                  const RI = bI / II;
                  wI *= RI, EI *= RI, kI *= RI
                }
              } else wI = (0, QI.Clamp)(wI, 0, bI), EI = (0, QI.Clamp)(EI, 0, bI), kI = (0, QI.Clamp)(kI, 0, bI);
              const xI = new gI.e(wI, EI, kI);
              WI.addLight(cI, xI, XI), MI += XI, qI += OI
            }
            zI += lI
          }
        }
        const zI = 6 * (4 * Math.PI) / 6 / MI;
        return WI.scaleInPlace(zI), WI.convertIncidentRadianceToIrradiance(), WI.convertIrradianceToLambertianRadiance(), TI.f.FromHarmonics(WI)
      }
    }
    OI._FileFaces = [new MI("right", new WI.n(1, 0, 0), new WI.n(0, 0, -1), new WI.n(0, -1, 0)), new MI("left", new WI.n(-1, 0, 0), new WI.n(0, 0, 1), new WI.n(0, -1, 0)), new MI("up", new WI.n(0, 1, 0), new WI.n(1, 0, 0), new WI.n(0, 0, 1)), new MI("down", new WI.n(0, -1, 0), new WI.n(1, 0, 0), new WI.n(0, 0, -1)), new MI("front", new WI.n(0, 0, 1), new WI.n(1, 0, 0), new WI.n(0, -1, 0)), new MI("back", new WI.n(0, 0, -1), new WI.n(-1, 0, 0), new WI.n(0, -1, 0))], OI.MAX_HDRI_VALUE = 4096, OI.PRESERVE_CLAMPED_COLORS = !1
  },
  56694: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(56678),
      QI = sI(56700);
    class TI {
      static ExpandRGBDTexture(II) {
        const RI = II._texture;
        if (!RI || !II.isRGBD) return;
        const QI = RI.iJ(),
          TI = QI.getCaps(),
          eI = RI.isReady;
        let gI = !1;
        TI.textureHalfFloatRender && TI.textureHalfFloatLinearFiltering ? (gI = !0, RI.type = 2) : TI.textureFloatRender && TI.textureFloatLinearFiltering && (gI = !0, RI.type = 1), gI && (RI.isReady = !1, RI._isRGBD = !1, RI.invertY = !1);
        const MI = async () => {
          const TI = QI.isWebGPU,
            eI = TI ? 1 : 0;
          RI.isReady = !1, TI ? await sI.e(695).then((() => sI(67219))) : await sI.e(677).then((() => sI(67228)));
          const gI = new WI.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QI, !1, void 0, RI.type, void 0, null, !1, void 0, eI);
          gI.externalTextureSamplerBinding = !0;
          const MI = QI.createRenderTargetTexture(RI.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: RI.samplingMode,
            type: RI.type,
            format: 5
          });
          gI.onEffectCreatedObservable.addOnce((sI => {
            sI.executeWhenCompiled((() => {
              gI.onApply = II => {
                II._bindTexture("textureSampler", RI), II.setFloat2("scale", 1, 1)
              }, II.rU()?.postProcessManager.directRender([gI], MI, !0), QI.restoreDefaultFramebuffer(), QI._releaseTexture(RI), gI && gI.dispose(), MI._swapAndDie(RI), RI.isReady = !0
            }))
          }))
        };
        gI && (eI ? MI() : II.onLoadObservable.addOnce(MI))
      }
      static async EncodeTextureToRGBD(II, RI) {
        let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return RI.iJ().isWebGPU ? await sI.e(696).then((() => sI(67245))) : await sI.e(678).then((() => sI(67240))), await (0, QI.d)("rgbdEncode", II, RI, WI, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);