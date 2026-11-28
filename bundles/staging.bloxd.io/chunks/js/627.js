export const id = 627;
export const ids = [627];
export const modules = {
  54388: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      _ENVTextureLoader: () => EJ
    });
    var eJ = cJ(41890),
      sJ = cJ(38579),
      nJ = cJ(38615),
      WJ = cJ(41937),
      PJ = cJ(41796),
      xJ = cJ(41946),
      FJ = (cJ(42035), cJ(54390)),
      iJ = cJ(40256),
      hJ = (cJ(54400), cJ(54424), cJ(42014));
    const SJ = "image/png",
      RJ = [134, 22, 135, 150, 246, 214, 150, 54];

    function CJ(JJ) {
      const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
      let cJ = 0;
      for (let WJ = 0; WJ < RJ.length; WJ++)
        if (ZJ.getUint8(cJ++) !== RJ[WJ]) return iJ.b.Error("Not a babylon environment map"), null;
      let eJ, sJ = "";
      for (; eJ = ZJ.getUint8(cJ++);) sJ += String.fromCharCode(eJ);
      let nJ = JSON.parse(sJ);
      return nJ = tJ(nJ), nJ.binaryDataPosition = cJ, nJ.specular && (nJ.specular.lodGenerationScale = nJ.specular.lodGenerationScale || .8), nJ
    }

    function tJ(JJ) {
      if (JJ.version > 2) throw new Error(`Unsupported babylon environment map version "${JJ.version}". Latest supported version is "2".`);
      return 2 === JJ.version ? JJ : JJ = {
        ...JJ,
        version: 2,
        imageType: SJ
      }
    }

    function gJ(JJ, ZJ) {
      const cJ = (ZJ = tJ(ZJ)).specular;
      let eJ = Math.log2(ZJ.width);
      if (eJ = Math.round(eJ) + 1, cJ.mipmaps.length !== 6 * eJ) throw new Error(`Unsupported specular mipmaps number "${cJ.mipmaps.length}"`);
      const sJ = new Array(eJ);
      for (let nJ = 0; nJ < eJ; nJ++) {
        sJ[nJ] = new Array(6);
        for (let eJ = 0; eJ < 6; eJ++) {
          const WJ = cJ.mipmaps[6 * nJ + eJ];
          sJ[nJ][eJ] = new Uint8Array(JJ.buffer, JJ.byteOffset + ZJ.binaryDataPosition + WJ.position, WJ.length)
        }
      }
      return sJ
    }

    function pJ(JJ, ZJ) {
      ZJ = tJ(ZJ);
      const cJ = new Array(6),
        eJ = ZJ.irradiance?.irradianceTexture;
      if (eJ) {
        if (6 !== eJ.faces.length) throw new Error(`Incorrect irradiance texture faces number "${eJ.faces.length}"`);
        for (let sJ = 0; sJ < 6; sJ++) {
          const nJ = eJ.faces[sJ];
          cJ[sJ] = new Uint8Array(JJ.buffer, JJ.byteOffset + ZJ.binaryDataPosition + nJ.position, nJ.length)
        }
      }
      return cJ
    }

    function qJ(JJ, ZJ, cJ) {
      const eJ = (cJ = tJ(cJ)).specular;
      if (!eJ) return Promise.resolve([]);
      JJ._lodGenerationScale = eJ.lodGenerationScale;
      const nJ = [],
        WJ = gJ(ZJ, cJ);
      nJ.push(IJ(JJ, WJ, cJ.imageType));
      const PJ = cJ.irradiance?.irradianceTexture;
      if (PJ) {
        const eJ = pJ(ZJ, cJ);
        let WJ = null;
        cJ.irradiance?.irradianceTexture?.dominantDirection && (WJ = sJ.o.FromArray(cJ.irradiance.irradianceTexture.dominantDirection)), nJ.push(wJ(JJ, eJ, PJ.size, cJ.imageType, WJ))
      }
      return Promise.all(nJ)
    }
    async function jJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
      return await new Promise(((hJ, SJ) => {
        if (cJ) {
          const cJ = ZJ.createTexture(null, !0, !0, null, 1, null, (JJ => {
            SJ(JJ)
          }), JJ);
          eJ?.onEffectCreatedObservable.addOnce((PJ => {
            PJ.executeWhenCompiled((() => {
              eJ.externalTextureSamplerBinding = !0, eJ.onApply = eJ => {
                eJ._bindTexture("textureSampler", cJ), eJ.setFloat2("scale", 1, ZJ._features.needsInvertingBitmap && JJ instanceof ImageBitmap ? -1 : 1)
              }, ZJ.scenes.length && (ZJ.scenes[0].postProcessManager.directRender([eJ], FJ, !0, nJ, WJ), ZJ.restoreDefaultFramebuffer(), cJ.dispose(), URL.revokeObjectURL(sJ), hJ())
            }))
          }))
        } else {
          if (ZJ._uploadImageToTexture(iJ, JJ, nJ, WJ), PJ) {
            const cJ = xJ[WJ];
            cJ && ZJ._uploadImageToTexture(cJ._texture, JJ, nJ, 0)
          }
          hJ()
        }
      }))
    }
    async function IJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SJ;
      const eJ = JJ.TC();
      JJ.format = 5, JJ.type = 0, JJ.generateMipMaps = !0, JJ._cachedAnisotropicFilteringLevel = null, eJ.updateTextureSamplingMode(3, JJ), await LJ(JJ, ZJ, !0, cJ), JJ.isReady = !0
    }
    async function wJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : SJ,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const nJ = JJ.TC(),
        WJ = new PJ.d(nJ, 5),
        FJ = new xJ.c(nJ, WJ);
      JJ._irradianceTexture = FJ, FJ._dominantDirection = sJ, WJ.isCube = !0, WJ.format = 5, WJ.type = 0, WJ.generateMipMaps = !0, WJ._cachedAnisotropicFilteringLevel = null, WJ.generateMipMaps = !0, WJ.width = cJ, WJ.height = cJ, nJ.updateTextureSamplingMode(3, WJ), await LJ(WJ, [ZJ], !1, eJ), nJ.generateMipMapsForCubemap(WJ), WJ.isReady = !0
    }
    async function LJ(JJ, ZJ, sJ) {
      let WJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : SJ;
      if (!(0, eJ.i)(JJ.width)) throw new Error("Texture size must be a power of two");
      const iJ = (0, nJ.ILog2)(JJ.width) + 1,
        RJ = JJ.TC();
      let CJ = !1,
        tJ = !1,
        gJ = null,
        pJ = null,
        qJ = null;
      const IJ = RJ.getCaps();
      IJ.textureLOD ? RJ._features.supportRenderAndCopyToLodForFloatTextures ? IJ.textureHalfFloatRender && IJ.textureHalfFloatLinearFiltering ? (CJ = !0, JJ.type = 2) : IJ.textureFloatRender && IJ.textureFloatLinearFiltering && (CJ = !0, JJ.type = 1) : CJ = !1 : (CJ = !1, tJ = sJ);
      let wJ = 0;
      if (CJ) RJ.isWebGPU ? (wJ = 1, await cJ.e(661).then((() => cJ(65005)))) : await cJ.e(643).then((() => cJ(65012))), gJ = new FJ.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, RJ, !1, void 0, JJ.type, void 0, null, !1, void 0, wJ), JJ._isRGBD = !1, JJ.invertY = !1, pJ = RJ.createRenderTargetCubeTexture(JJ.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: JJ.type,
        format: 5
      });
      else if (JJ._isRGBD = !0, JJ.invertY = !0, tJ) {
        const ZJ = 3;
        qJ = {};
        const cJ = JJ._lodGenerationScale,
          eJ = JJ._lodGenerationOffset;
        for (let sJ = 0; sJ < ZJ; sJ++) {
          const nJ = (iJ - 1) * cJ + eJ,
            WJ = eJ + (nJ - eJ) * (1 - sJ / (ZJ - 1)),
            FJ = Math.round(Math.min(Math.max(WJ, 0), nJ)),
            hJ = new PJ.d(RJ, 2);
          hJ.isCube = !0, hJ.invertY = !0, hJ.generateMipMaps = !1, RJ.updateTextureSamplingMode(2, hJ);
          const SJ = new xJ.c(null);
          switch (SJ._isCube = !0, SJ._texture = hJ, qJ[FJ] = SJ, sJ) {
            case 0:
              JJ._lodTextureLow = SJ;
              break;
            case 1:
              JJ._lodTextureMid = SJ;
              break;
            case 2:
              JJ._lodTextureHigh = SJ
          }
        }
      }
      const LJ = [];
      for (let cJ = 0; cJ < ZJ.length; cJ++)
        for (let eJ = 0; eJ < 6; eJ++) {
          const sJ = ZJ[cJ][eJ],
            nJ = (0, hJ.j)(sJ),
            PJ = new Blob([nJ], {
              type: WJ
            }),
            xJ = URL.createObjectURL(PJ);
          let FJ;
          if (RJ._features.forceBitmapOverHTMLImageElement) FJ = RJ.createImageBitmap(PJ, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async ZJ => await jJ(ZJ, RJ, CJ, gJ, xJ, eJ, cJ, tJ, qJ, pJ, JJ)));
          else {
            const ZJ = new Image;
            ZJ.src = xJ, FJ = new Promise(((sJ, nJ) => {
              ZJ.onload = () => {
                jJ(ZJ, RJ, CJ, gJ, xJ, eJ, cJ, tJ, qJ, pJ, JJ).then((() => sJ())).catch((JJ => {
                  nJ(JJ)
                }))
              }, ZJ.onerror = JJ => {
                nJ(JJ)
              }
            }))
          }
          LJ.push(FJ)
        }
      if (await Promise.all(LJ), ZJ.length < iJ) {
        let cJ;
        const eJ = Math.pow(2, iJ - 1 - ZJ.length),
          sJ = eJ * eJ * 4;
        switch (JJ.type) {
          case 0:
            cJ = new Uint8Array(sJ);
            break;
          case 2:
            cJ = new Uint16Array(sJ);
            break;
          case 1:
            cJ = new Float32Array(sJ)
        }
        for (let nJ = ZJ.length; nJ < iJ; nJ++)
          for (let ZJ = 0; ZJ < 6; ZJ++) RJ._uploadArrayBufferViewToTexture(pJ?.texture || JJ, cJ, ZJ, nJ)
      }
      if (pJ) {
        const ZJ = JJ._irradianceTexture;
        JJ._irradianceTexture = null, RJ._releaseTexture(JJ), pJ._swapAndDie(JJ), JJ._irradianceTexture = ZJ
      }
      gJ && gJ.dispose(), tJ && (JJ._lodTextureHigh && JJ._lodTextureHigh._texture && (JJ._lodTextureHigh._texture.isReady = !0), JJ._lodTextureMid && JJ._lodTextureMid._texture && (JJ._lodTextureMid._texture.isReady = !0), JJ._lodTextureLow && JJ._lodTextureLow._texture && (JJ._lodTextureLow._texture.isReady = !0))
    }

    function AJ(JJ, ZJ) {
      const cJ = (ZJ = tJ(ZJ)).irradiance;
      if (!cJ) return;
      const eJ = new WJ.f;
      sJ.o.FromArrayToRef(cJ.x, 0, eJ.x), sJ.o.FromArrayToRef(cJ.y, 0, eJ.y), sJ.o.FromArrayToRef(cJ.z, 0, eJ.z), sJ.o.FromArrayToRef(cJ.xx, 0, eJ.xx), sJ.o.FromArrayToRef(cJ.yy, 0, eJ.yy), sJ.o.FromArrayToRef(cJ.zz, 0, eJ.zz), sJ.o.FromArrayToRef(cJ.yz, 0, eJ.yz), sJ.o.FromArrayToRef(cJ.zx, 0, eJ.zx), sJ.o.FromArrayToRef(cJ.xy, 0, eJ.xy), JJ._sphericalPolynomial = eJ
    }
    var bJ = cJ(54433);
    class EJ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(JJ, ZJ, cJ, eJ, sJ) {
        if (Array.isArray(JJ)) return;
        const nJ = CJ(JJ);
        if (nJ) {
          ZJ.width = nJ.width, ZJ.height = nJ.width;
          try {
            (0, bJ.b)(), AJ(ZJ, nJ), qJ(ZJ, JJ, nJ).then((() => {
              ZJ.isReady = !0, ZJ.onLoadedObservable.notifyObservers(ZJ), ZJ.onLoadedObservable.clear(), eJ && eJ()
            }), (JJ => {
              sJ?.("Can not upload environment levels", JJ)
            }))
          } catch (WJ) {
            sJ?.("Can not upload environment file", WJ)
          }
        } else sJ && sJ("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54433: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(54367),
      sJ = cJ(41946);
    let nJ = !1;

    function WJ() {
      nJ || (nJ = !0, sJ.c.prototype._sphericalPolynomialTargetSize = 0, sJ.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(sJ.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = eJ.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((JJ => {
              this._texture._sphericalPolynomial = JJ, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(JJ) {
          this._texture && (this._texture._sphericalPolynomial = JJ)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  54367: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(41937),
      WJ = cJ(38584),
      PJ = cJ(38702);
    class xJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.name = JJ, this.worldAxisForNormal = ZJ, this.worldAxisForFileX = cJ, this.worldAxisForFileY = eJ
      }
    }
    class FJ {
      static _NearestPow2Floor(JJ) {
        return JJ <= 1 ? 1 : 1 << Math.floor(Math.log2(JJ))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(JJ) {
        if (!JJ.isCube) return null;
        JJ.rM()?.TC().flushFramebuffer();
        const ZJ = JJ.getSize().width,
          cJ = JJ._sphericalPolynomialTargetSize,
          eJ = cJ > 0 ? this._NearestPow2Floor(cJ) : 0,
          sJ = !JJ.noMipmap && !0 === JJ._texture?.generateMipMaps,
          nJ = eJ > 0 && eJ < ZJ && sJ,
          WJ = nJ ? Math.max(0, Math.round(Math.log2(ZJ / eJ))) : 0,
          PJ = nJ ? Math.max(1, Math.floor(ZJ / Math.pow(2, WJ))) : ZJ,
          xJ = JJ.readPixels(0, WJ, void 0, !1),
          FJ = JJ.readPixels(1, WJ, void 0, !1);
        let iJ, hJ;
        JJ.isRenderTarget ? (iJ = JJ.readPixels(3, WJ, void 0, !1), hJ = JJ.readPixels(2, WJ, void 0, !1)) : (iJ = JJ.readPixels(2, WJ, void 0, !1), hJ = JJ.readPixels(3, WJ, void 0, !1));
        const SJ = JJ.readPixels(4, WJ, void 0, !1),
          RJ = JJ.readPixels(5, WJ, void 0, !1),
          CJ = JJ.gammaSpace,
          tJ = eJ > 0 && eJ < ZJ && !nJ;
        return new Promise((JJ => {
          Promise.all([FJ, xJ, iJ, hJ, SJ, RJ]).then((cJ => {
            let [sJ, nJ, WJ, xJ, FJ, iJ] = cJ, hJ = PJ;
            if (tJ) {
              const JJ = 4;
              sJ = this._DownsampleFace(sJ, ZJ, eJ, JJ), nJ = this._DownsampleFace(nJ, ZJ, eJ, JJ), WJ = this._DownsampleFace(WJ, ZJ, eJ, JJ), xJ = this._DownsampleFace(xJ, ZJ, eJ, JJ), FJ = this._DownsampleFace(FJ, ZJ, eJ, JJ), iJ = this._DownsampleFace(iJ, ZJ, eJ, JJ), hJ = eJ
            }
            const SJ = {
              size: hJ,
              right: nJ,
              left: sJ,
              up: WJ,
              down: xJ,
              front: FJ,
              back: iJ,
              format: 5,
              type: sJ instanceof Float32Array ? 1 : 0,
              gammaSpace: CJ
            };
            JJ(this.ConvertCubeMapToSphericalPolynomial(SJ))
          }))
        }))
      }
      static _AreaElement(JJ, ZJ) {
        return Math.atan2(JJ * ZJ, Math.sqrt(JJ * JJ + ZJ * ZJ + 1))
      }
      static _DownsampleFace(JJ, ZJ, cJ, eJ) {
        const sJ = JJ instanceof Float32Array ? JJ : Float32Array.from(JJ),
          nJ = cJ * cJ * eJ,
          WJ = new Float32Array(nJ),
          PJ = ZJ / cJ,
          xJ = 1 / (PJ * PJ);
        for (let iJ = 0; iJ < cJ; iJ++) {
          const JJ = Math.floor(iJ * PJ),
            nJ = Math.floor((iJ + 1) * PJ);
          for (let FJ = 0; FJ < cJ; FJ++) {
            const hJ = Math.floor(FJ * PJ),
              SJ = Math.floor((FJ + 1) * PJ),
              RJ = (iJ * cJ + FJ) * eJ;
            for (let cJ = 0; cJ < eJ; cJ++) {
              let PJ = 0;
              for (let WJ = JJ; WJ < nJ; WJ++)
                for (let JJ = hJ; JJ < SJ; JJ++) PJ += sJ[(WJ * ZJ + JJ) * eJ + cJ];
              WJ[RJ + cJ] = PJ * xJ
            }
          }
        }
        if (JJ instanceof Float32Array) return WJ;
        const FJ = new(0, JJ.constructor)(nJ);
        for (let iJ = 0; iJ < nJ; iJ++) FJ[iJ] = WJ[iJ] + .5 | 0;
        return FJ
      }
      static ConvertCubeMapToSphericalPolynomial(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = ZJ > 0 ? this._NearestPow2Floor(ZJ) : 0;
        if (cJ > 0 && JJ.size > cJ) {
          const ZJ = 5 === JJ.format ? 4 : 3,
            eJ = ["right", "left", "up", "down", "front", "back"],
            sJ = {};
          for (const nJ of eJ) sJ[nJ] = this._DownsampleFace(JJ[nJ], JJ.size, cJ, ZJ);
          JJ = {
            ...JJ,
            ...sJ,
            size: cJ
          }
        }
        const eJ = new nJ.b;
        let xJ = 0;
        const FJ = 2 / JJ.size,
          iJ = FJ,
          hJ = .5 * FJ,
          SJ = hJ - 1;
        for (let nJ = 0; nJ < 6; nJ++) {
          const ZJ = this._FileFaces[nJ],
            cJ = JJ[ZJ.name];
          let RJ = SJ;
          const CJ = 5 === JJ.format ? 4 : 3;
          for (let nJ = 0; nJ < JJ.size; nJ++) {
            let tJ = SJ;
            for (let iJ = 0; iJ < JJ.size; iJ++) {
              const SJ = ZJ.worldAxisForFileX.scale(tJ).add(ZJ.worldAxisForFileY.scale(RJ)).add(ZJ.worldAxisForNormal);
              SJ.normalize();
              const gJ = this._AreaElement(tJ - hJ, RJ - hJ) - this._AreaElement(tJ - hJ, RJ + hJ) - this._AreaElement(tJ + hJ, RJ - hJ) + this._AreaElement(tJ + hJ, RJ + hJ);
              let pJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 0],
                qJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 1],
                jJ = cJ[nJ * JJ.size * CJ + iJ * CJ + 2];
              isNaN(pJ) && (pJ = 0), isNaN(qJ) && (qJ = 0), isNaN(jJ) && (jJ = 0), 0 === JJ.type && (pJ /= 255, qJ /= 255, jJ /= 255), JJ.gammaSpace && (pJ = Math.pow((0, sJ.Clamp)(pJ), WJ.f), qJ = Math.pow((0, sJ.Clamp)(qJ), WJ.f), jJ = Math.pow((0, sJ.Clamp)(jJ), WJ.f));
              const IJ = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const JJ = Math.max(pJ, qJ, jJ);
                if (JJ > IJ) {
                  const ZJ = IJ / JJ;
                  pJ *= ZJ, qJ *= ZJ, jJ *= ZJ
                }
              } else pJ = (0, sJ.Clamp)(pJ, 0, IJ), qJ = (0, sJ.Clamp)(qJ, 0, IJ), jJ = (0, sJ.Clamp)(jJ, 0, IJ);
              const wJ = new PJ.b(pJ, qJ, jJ);
              eJ.addLight(SJ, wJ, gJ), xJ += gJ, tJ += FJ
            }
            RJ += iJ
          }
        }
        const RJ = 6 * (4 * Math.PI) / 6 / xJ;
        return eJ.scaleInPlace(RJ), eJ.convertIncidentRadianceToIrradiance(), eJ.convertIrradianceToLambertianRadiance(), nJ.f.FromHarmonics(eJ)
      }
    }
    FJ._FileFaces = [new xJ("right", new eJ.o(1, 0, 0), new eJ.o(0, 0, -1), new eJ.o(0, -1, 0)), new xJ("left", new eJ.o(-1, 0, 0), new eJ.o(0, 0, 1), new eJ.o(0, -1, 0)), new xJ("up", new eJ.o(0, 1, 0), new eJ.o(1, 0, 0), new eJ.o(0, 0, 1)), new xJ("down", new eJ.o(0, -1, 0), new eJ.o(1, 0, 0), new eJ.o(0, 0, -1)), new xJ("front", new eJ.o(0, 0, 1), new eJ.o(1, 0, 0), new eJ.o(0, -1, 0)), new xJ("back", new eJ.o(0, 0, -1), new eJ.o(-1, 0, 0), new eJ.o(0, -1, 0))], FJ.MAX_HDRI_VALUE = 4096, FJ.PRESERVE_CLAMPED_COLORS = !1
  },
  54400: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(54390),
      sJ = cJ(54407);
    class nJ {
      static ExpandRGBDTexture(JJ) {
        const ZJ = JJ._texture;
        if (!ZJ || !JJ.isRGBD) return;
        const sJ = ZJ.TC(),
          nJ = sJ.getCaps(),
          WJ = ZJ.isReady;
        let PJ = !1;
        nJ.textureHalfFloatRender && nJ.textureHalfFloatLinearFiltering ? (PJ = !0, ZJ.type = 2) : nJ.textureFloatRender && nJ.textureFloatLinearFiltering && (PJ = !0, ZJ.type = 1), PJ && (ZJ.isReady = !1, ZJ._isRGBD = !1, ZJ.invertY = !1);
        const xJ = async () => {
          const nJ = sJ.isWebGPU,
            WJ = nJ ? 1 : 0;
          ZJ.isReady = !1, nJ ? await cJ.e(661).then((() => cJ(65005))) : await cJ.e(643).then((() => cJ(65012)));
          const PJ = new eJ.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sJ, !1, void 0, ZJ.type, void 0, null, !1, void 0, WJ);
          PJ.externalTextureSamplerBinding = !0;
          const xJ = sJ.createRenderTargetTexture(ZJ.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: ZJ.samplingMode,
            type: ZJ.type,
            format: 5
          });
          PJ.onEffectCreatedObservable.addOnce((cJ => {
            cJ.executeWhenCompiled((() => {
              PJ.onApply = JJ => {
                JJ._bindTexture("textureSampler", ZJ), JJ.setFloat2("scale", 1, 1)
              }, JJ.rM()?.postProcessManager.directRender([PJ], xJ, !0), sJ.restoreDefaultFramebuffer(), sJ._releaseTexture(ZJ), PJ && PJ.dispose(), xJ._swapAndDie(ZJ), ZJ.isReady = !0
            }))
          }))
        };
        PJ && (WJ ? xJ() : JJ.onLoadObservable.addOnce(xJ))
      }
      static async EncodeTextureToRGBD(JJ, ZJ) {
        let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return ZJ.TC().isWebGPU ? await cJ.e(662).then((() => cJ(65023))) : await cJ.e(644).then((() => cJ(65020))), await (0, sJ.c)("rgbdEncode", JJ, ZJ, eJ, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);