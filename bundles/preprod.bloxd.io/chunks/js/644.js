export const id = 644;
export const ids = [644];
export const modules = {
  55547: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      _ENVTextureLoader: () => OV
    });
    var tV = PV(43274),
      pV = PV(39969),
      fV = PV(40003),
      IV = PV(43320),
      SV = PV(43171),
      gV = PV(43328),
      jV = (PV(43431), PV(55549)),
      ZV = PV(41666),
      cV = (PV(55558), PV(55584), PV(43405));
    const bV = "image/png",
      kV = [134, 22, 135, 150, 246, 214, 150, 54];

    function LV(VV) {
      const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      let PV = 0;
      for (let IV = 0; IV < kV.length; IV++)
        if (XV.getUint8(PV++) !== kV[IV]) return ZV.d.Error("Not a babylon environment map"), null;
      let tV, pV = "";
      for (; tV = XV.getUint8(PV++);) pV += String.fromCharCode(tV);
      let fV = JSON.parse(pV);
      return fV = TV(fV), fV.binaryDataPosition = PV, fV.specular && (fV.specular.lodGenerationScale = fV.specular.lodGenerationScale || .8), fV
    }

    function TV(VV) {
      if (VV.version > 2) throw new Error(`Unsupported babylon environment map version "${VV.version}". Latest supported version is "2".`);
      return 2 === VV.version ? VV : VV = {
        ...VV,
        version: 2,
        imageType: bV
      }
    }

    function wV(VV, XV) {
      const PV = (XV = TV(XV)).specular;
      let tV = Math.log2(XV.width);
      if (tV = Math.round(tV) + 1, PV.mipmaps.length !== 6 * tV) throw new Error(`Unsupported specular mipmaps number "${PV.mipmaps.length}"`);
      const pV = new Array(tV);
      for (let fV = 0; fV < tV; fV++) {
        pV[fV] = new Array(6);
        for (let tV = 0; tV < 6; tV++) {
          const IV = PV.mipmaps[6 * fV + tV];
          pV[fV][tV] = new Uint8Array(VV.buffer, VV.byteOffset + XV.binaryDataPosition + IV.position, IV.length)
        }
      }
      return pV
    }

    function nV(VV, XV) {
      XV = TV(XV);
      const PV = new Array(6),
        tV = XV.irradiance?.irradianceTexture;
      if (tV) {
        if (6 !== tV.faces.length) throw new Error(`Incorrect irradiance texture faces number "${tV.faces.length}"`);
        for (let pV = 0; pV < 6; pV++) {
          const fV = tV.faces[pV];
          PV[pV] = new Uint8Array(VV.buffer, VV.byteOffset + XV.binaryDataPosition + fV.position, fV.length)
        }
      }
      return PV
    }

    function eV(VV, XV, PV) {
      const tV = (PV = TV(PV)).specular;
      if (!tV) return Promise.resolve([]);
      VV._lodGenerationScale = tV.lodGenerationScale;
      const fV = [],
        IV = wV(XV, PV);
      fV.push(YV(VV, IV, PV.imageType));
      const SV = PV.irradiance?.irradianceTexture;
      if (SV) {
        const tV = nV(XV, PV);
        let IV = null;
        PV.irradiance?.irradianceTexture?.dominantDirection && (IV = pV.o.FromArray(PV.irradiance.irradianceTexture.dominantDirection)), fV.push(UV(VV, tV, SV.size, PV.imageType, IV))
      }
      return Promise.all(fV)
    }
    async function sV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
      return await new Promise(((cV, bV) => {
        if (PV) {
          const PV = XV.createTexture(null, !0, !0, null, 1, null, (VV => {
            bV(VV)
          }), VV);
          tV?.onEffectCreatedObservable.addOnce((SV => {
            SV.executeWhenCompiled((() => {
              tV.externalTextureSamplerBinding = !0, tV.onApply = tV => {
                tV._bindTexture("textureSampler", PV), tV.setFloat2("scale", 1, XV._features.needsInvertingBitmap && VV instanceof ImageBitmap ? -1 : 1)
              }, XV.scenes.length && (XV.scenes[0].postProcessManager.directRender([tV], jV, !0, fV, IV), XV.restoreDefaultFramebuffer(), PV.dispose(), URL.revokeObjectURL(pV), cV())
            }))
          }))
        } else {
          if (XV._uploadImageToTexture(ZV, VV, fV, IV), SV) {
            const PV = gV[IV];
            PV && XV._uploadImageToTexture(PV._texture, VV, fV, 0)
          }
          cV()
        }
      }))
    }
    async function YV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bV;
      const tV = VV.QL();
      VV.format = 5, VV.type = 0, VV.generateMipMaps = !0, VV._cachedAnisotropicFilteringLevel = null, tV.updateTextureSamplingMode(3, VV), await CV(VV, XV, !0, PV), VV.isReady = !0
    }
    async function UV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bV,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const fV = VV.QL(),
        IV = new SV.e(fV, 5),
        jV = new gV.b(fV, IV);
      VV._irradianceTexture = jV, jV._dominantDirection = pV, IV.isCube = !0, IV.format = 5, IV.type = 0, IV.generateMipMaps = !0, IV._cachedAnisotropicFilteringLevel = null, IV.generateMipMaps = !0, IV.width = PV, IV.height = PV, fV.updateTextureSamplingMode(3, IV), await CV(IV, [XV], !1, tV), fV.generateMipMapsForCubemap(IV), IV.isReady = !0
    }
    async function CV(VV, XV, pV) {
      let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bV;
      if (!(0, tV.d)(VV.width)) throw new Error("Texture size must be a power of two");
      const ZV = (0, fV.ILog2)(VV.width) + 1,
        kV = VV.QL();
      let LV = !1,
        TV = !1,
        wV = null,
        nV = null,
        eV = null;
      const YV = kV.getCaps();
      YV.textureLOD ? kV._features.supportRenderAndCopyToLodForFloatTextures ? YV.textureHalfFloatRender && YV.textureHalfFloatLinearFiltering ? (LV = !0, VV.type = 2) : YV.textureFloatRender && YV.textureFloatLinearFiltering && (LV = !0, VV.type = 1) : LV = !1 : (LV = !1, TV = pV);
      let UV = 0;
      if (LV) kV.isWebGPU ? (UV = 1, await PV.e(678).then((() => PV(65996)))) : await PV.e(660).then((() => PV(66e3))), wV = new jV.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, kV, !1, void 0, VV.type, void 0, null, !1, void 0, UV), VV._isRGBD = !1, VV.invertY = !1, nV = kV.createRenderTargetCubeTexture(VV.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: VV.type,
        format: 5
      });
      else if (VV._isRGBD = !0, VV.invertY = !0, TV) {
        const XV = 3;
        eV = {};
        const PV = VV._lodGenerationScale,
          tV = VV._lodGenerationOffset;
        for (let pV = 0; pV < XV; pV++) {
          const fV = (ZV - 1) * PV + tV,
            IV = tV + (fV - tV) * (1 - pV / (XV - 1)),
            jV = Math.round(Math.min(Math.max(IV, 0), fV)),
            cV = new SV.e(kV, 2);
          cV.isCube = !0, cV.invertY = !0, cV.generateMipMaps = !1, kV.updateTextureSamplingMode(2, cV);
          const bV = new gV.b(null);
          switch (bV._isCube = !0, bV._texture = cV, eV[jV] = bV, pV) {
            case 0:
              VV._lodTextureLow = bV;
              break;
            case 1:
              VV._lodTextureMid = bV;
              break;
            case 2:
              VV._lodTextureHigh = bV
          }
        }
      }
      const CV = [];
      for (let PV = 0; PV < XV.length; PV++)
        for (let tV = 0; tV < 6; tV++) {
          const pV = XV[PV][tV],
            fV = (0, cV.k)(pV),
            SV = new Blob([fV], {
              type: IV
            }),
            gV = URL.createObjectURL(SV);
          let jV;
          if (kV._features.forceBitmapOverHTMLImageElement) jV = kV.createImageBitmap(SV, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async XV => await sV(XV, kV, LV, wV, gV, tV, PV, TV, eV, nV, VV)));
          else {
            const XV = new Image;
            XV.src = gV, jV = new Promise(((pV, fV) => {
              XV.onload = () => {
                sV(XV, kV, LV, wV, gV, tV, PV, TV, eV, nV, VV).then((() => pV())).catch((VV => {
                  fV(VV)
                }))
              }, XV.onerror = VV => {
                fV(VV)
              }
            }))
          }
          CV.push(jV)
        }
      if (await Promise.all(CV), XV.length < ZV) {
        let PV;
        const tV = Math.pow(2, ZV - 1 - XV.length),
          pV = tV * tV * 4;
        switch (VV.type) {
          case 0:
            PV = new Uint8Array(pV);
            break;
          case 2:
            PV = new Uint16Array(pV);
            break;
          case 1:
            PV = new Float32Array(pV)
        }
        for (let fV = XV.length; fV < ZV; fV++)
          for (let XV = 0; XV < 6; XV++) kV._uploadArrayBufferViewToTexture(nV?.texture || VV, PV, XV, fV)
      }
      if (nV) {
        const XV = VV._irradianceTexture;
        VV._irradianceTexture = null, kV._releaseTexture(VV), nV._swapAndDie(VV), VV._irradianceTexture = XV
      }
      wV && wV.dispose(), TV && (VV._lodTextureHigh && VV._lodTextureHigh._texture && (VV._lodTextureHigh._texture.isReady = !0), VV._lodTextureMid && VV._lodTextureMid._texture && (VV._lodTextureMid._texture.isReady = !0), VV._lodTextureLow && VV._lodTextureLow._texture && (VV._lodTextureLow._texture.isReady = !0))
    }

    function lV(VV, XV) {
      const PV = (XV = TV(XV)).irradiance;
      if (!PV) return;
      const tV = new IV.f;
      pV.o.FromArrayToRef(PV.x, 0, tV.x), pV.o.FromArrayToRef(PV.y, 0, tV.y), pV.o.FromArrayToRef(PV.z, 0, tV.z), pV.o.FromArrayToRef(PV.xx, 0, tV.xx), pV.o.FromArrayToRef(PV.yy, 0, tV.yy), pV.o.FromArrayToRef(PV.zz, 0, tV.zz), pV.o.FromArrayToRef(PV.yz, 0, tV.yz), pV.o.FromArrayToRef(PV.zx, 0, tV.zx), pV.o.FromArrayToRef(PV.xy, 0, tV.xy), VV._sphericalPolynomial = tV
    }
    var EV = PV(55587);
    class OV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, XV, PV, tV, pV) {
        if (Array.isArray(VV)) return;
        const fV = LV(VV);
        if (fV) {
          XV.width = fV.width, XV.height = fV.width;
          try {
            (0, EV.b)(), lV(XV, fV), eV(XV, VV, fV).then((() => {
              XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), tV && tV()
            }), (VV => {
              pV?.("Can not upload environment levels", VV)
            }))
          } catch (IV) {
            pV?.("Can not upload environment file", IV)
          }
        } else pV && pV("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55587: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(55521),
      pV = PV(43328);
    let fV = !1;

    function IV() {
      fV || (fV = !0, pV.b.prototype._sphericalPolynomialTargetSize = 0, pV.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(pV.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tV.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((VV => {
              this._texture._sphericalPolynomial = VV, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(VV) {
          this._texture && (this._texture._sphericalPolynomial = VV)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  55521: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(43320),
      IV = PV(39975),
      SV = PV(40089);
    class gV {
      constructor(VV, XV, PV, tV) {
        this.name = VV, this.worldAxisForNormal = XV, this.worldAxisForFileX = PV, this.worldAxisForFileY = tV
      }
    }
    class jV {
      static _NearestPow2Floor(VV) {
        return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(VV) {
        if (!VV.isCube) return null;
        VV.xJ()?.QL().flushFramebuffer();
        const XV = VV.getSize().width,
          PV = VV._sphericalPolynomialTargetSize,
          tV = PV > 0 ? this._NearestPow2Floor(PV) : 0,
          pV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
          fV = tV > 0 && tV < XV && pV,
          IV = fV ? Math.max(0, Math.round(Math.log2(XV / tV))) : 0,
          SV = fV ? Math.max(1, Math.floor(XV / Math.pow(2, IV))) : XV,
          gV = VV.readPixels(0, IV, void 0, !1),
          jV = VV.readPixels(1, IV, void 0, !1);
        let ZV, cV;
        VV.isRenderTarget ? (ZV = VV.readPixels(3, IV, void 0, !1), cV = VV.readPixels(2, IV, void 0, !1)) : (ZV = VV.readPixels(2, IV, void 0, !1), cV = VV.readPixels(3, IV, void 0, !1));
        const bV = VV.readPixels(4, IV, void 0, !1),
          kV = VV.readPixels(5, IV, void 0, !1),
          LV = VV.gammaSpace,
          TV = tV > 0 && tV < XV && !fV;
        return new Promise((VV => {
          Promise.all([jV, gV, ZV, cV, bV, kV]).then((PV => {
            let [pV, fV, IV, gV, jV, ZV] = PV, cV = SV;
            if (TV) {
              const VV = 4;
              pV = this._DownsampleFace(pV, XV, tV, VV), fV = this._DownsampleFace(fV, XV, tV, VV), IV = this._DownsampleFace(IV, XV, tV, VV), gV = this._DownsampleFace(gV, XV, tV, VV), jV = this._DownsampleFace(jV, XV, tV, VV), ZV = this._DownsampleFace(ZV, XV, tV, VV), cV = tV
            }
            const bV = {
              size: cV,
              right: fV,
              left: pV,
              up: IV,
              down: gV,
              front: jV,
              back: ZV,
              format: 5,
              type: pV instanceof Float32Array ? 1 : 0,
              gammaSpace: LV
            };
            VV(this.ConvertCubeMapToSphericalPolynomial(bV))
          }))
        }))
      }
      static _AreaElement(VV, XV) {
        return Math.atan2(VV * XV, Math.sqrt(VV * VV + XV * XV + 1))
      }
      static _DownsampleFace(VV, XV, PV, tV) {
        const pV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
          fV = PV * PV * tV,
          IV = new Float32Array(fV),
          SV = XV / PV,
          gV = 1 / (SV * SV);
        for (let ZV = 0; ZV < PV; ZV++) {
          const VV = Math.floor(ZV * SV),
            fV = Math.floor((ZV + 1) * SV);
          for (let jV = 0; jV < PV; jV++) {
            const cV = Math.floor(jV * SV),
              bV = Math.floor((jV + 1) * SV),
              kV = (ZV * PV + jV) * tV;
            for (let PV = 0; PV < tV; PV++) {
              let SV = 0;
              for (let IV = VV; IV < fV; IV++)
                for (let VV = cV; VV < bV; VV++) SV += pV[(IV * XV + VV) * tV + PV];
              IV[kV + PV] = SV * gV
            }
          }
        }
        if (VV instanceof Float32Array) return IV;
        const jV = new(0, VV.constructor)(fV);
        for (let ZV = 0; ZV < fV; ZV++) jV[ZV] = IV[ZV] + .5 | 0;
        return jV
      }
      static ConvertCubeMapToSphericalPolynomial(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = XV > 0 ? this._NearestPow2Floor(XV) : 0;
        if (PV > 0 && VV.size > PV) {
          const XV = 5 === VV.format ? 4 : 3,
            tV = ["right", "left", "up", "down", "front", "back"],
            pV = {};
          for (const fV of tV) pV[fV] = this._DownsampleFace(VV[fV], VV.size, PV, XV);
          VV = {
            ...VV,
            ...pV,
            size: PV
          }
        }
        const tV = new fV.c;
        let gV = 0;
        const jV = 2 / VV.size,
          ZV = jV,
          cV = .5 * jV,
          bV = cV - 1;
        for (let fV = 0; fV < 6; fV++) {
          const XV = this._FileFaces[fV],
            PV = VV[XV.name];
          let kV = bV;
          const LV = 5 === VV.format ? 4 : 3;
          for (let fV = 0; fV < VV.size; fV++) {
            let TV = bV;
            for (let ZV = 0; ZV < VV.size; ZV++) {
              const bV = XV.worldAxisForFileX.scale(TV).add(XV.worldAxisForFileY.scale(kV)).add(XV.worldAxisForNormal);
              bV.normalize();
              const wV = this._AreaElement(TV - cV, kV - cV) - this._AreaElement(TV - cV, kV + cV) - this._AreaElement(TV + cV, kV - cV) + this._AreaElement(TV + cV, kV + cV);
              let nV = PV[fV * VV.size * LV + ZV * LV + 0],
                eV = PV[fV * VV.size * LV + ZV * LV + 1],
                sV = PV[fV * VV.size * LV + ZV * LV + 2];
              isNaN(nV) && (nV = 0), isNaN(eV) && (eV = 0), isNaN(sV) && (sV = 0), 0 === VV.type && (nV /= 255, eV /= 255, sV /= 255), VV.gammaSpace && (nV = Math.pow((0, pV.Clamp)(nV), IV.l), eV = Math.pow((0, pV.Clamp)(eV), IV.l), sV = Math.pow((0, pV.Clamp)(sV), IV.l));
              const YV = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const VV = Math.max(nV, eV, sV);
                if (VV > YV) {
                  const XV = YV / VV;
                  nV *= XV, eV *= XV, sV *= XV
                }
              } else nV = (0, pV.Clamp)(nV, 0, YV), eV = (0, pV.Clamp)(eV, 0, YV), sV = (0, pV.Clamp)(sV, 0, YV);
              const UV = new SV.d(nV, eV, sV);
              tV.addLight(bV, UV, wV), gV += wV, TV += jV
            }
            kV += ZV
          }
        }
        const kV = 6 * (4 * Math.PI) / 6 / gV;
        return tV.scaleInPlace(kV), tV.convertIncidentRadianceToIrradiance(), tV.convertIrradianceToLambertianRadiance(), fV.f.FromHarmonics(tV)
      }
    }
    jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, -1)), new gV("front", new tV.o(0, 0, 1), new tV.o(1, 0, 0), new tV.o(0, -1, 0)), new gV("back", new tV.o(0, 0, -1), new tV.o(-1, 0, 0), new tV.o(0, -1, 0))], jV.MAX_HDRI_VALUE = 4096, jV.PRESERVE_CLAMPED_COLORS = !1
  },
  55558: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(55549),
      pV = PV(55567);
    class fV {
      static ExpandRGBDTexture(VV) {
        const XV = VV._texture;
        if (!XV || !VV.isRGBD) return;
        const pV = XV.QL(),
          fV = pV.getCaps(),
          IV = XV.isReady;
        let SV = !1;
        fV.textureHalfFloatRender && fV.textureHalfFloatLinearFiltering ? (SV = !0, XV.type = 2) : fV.textureFloatRender && fV.textureFloatLinearFiltering && (SV = !0, XV.type = 1), SV && (XV.isReady = !1, XV._isRGBD = !1, XV.invertY = !1);
        const gV = async () => {
          const fV = pV.isWebGPU,
            IV = fV ? 1 : 0;
          XV.isReady = !1, fV ? await PV.e(678).then((() => PV(65996))) : await PV.e(660).then((() => PV(66e3)));
          const SV = new tV.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, pV, !1, void 0, XV.type, void 0, null, !1, void 0, IV);
          SV.externalTextureSamplerBinding = !0;
          const gV = pV.createRenderTargetTexture(XV.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: XV.samplingMode,
            type: XV.type,
            format: 5
          });
          SV.onEffectCreatedObservable.addOnce((PV => {
            PV.executeWhenCompiled((() => {
              SV.onApply = VV => {
                VV._bindTexture("textureSampler", XV), VV.setFloat2("scale", 1, 1)
              }, VV.xJ()?.postProcessManager.directRender([SV], gV, !0), pV.restoreDefaultFramebuffer(), pV._releaseTexture(XV), SV && SV.dispose(), gV._swapAndDie(XV), XV.isReady = !0
            }))
          }))
        };
        SV && (IV ? gV() : VV.onLoadObservable.addOnce(gV))
      }
      static async EncodeTextureToRGBD(VV, XV) {
        let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return XV.QL().isWebGPU ? await PV.e(679).then((() => PV(66012))) : await PV.e(661).then((() => PV(66008))), await (0, pV.d)("rgbdEncode", VV, XV, tV, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);