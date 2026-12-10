export const id = 674;
export const ids = [674];
export const modules = {
  58029: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _ENVTextureLoader: () => ZN
    });
    var tN = eN(44715),
      ON = eN(41256),
      VN = eN(41289),
      uN = eN(44771),
      KN = eN(44616),
      HN = eN(44778),
      FN = (eN(44867), eN(58031)),
      fN = eN(42991),
      rN = (eN(58038), eN(58061), eN(44833));
    const dN = "image/png",
      LN = [134, 22, 135, 150, 246, 214, 150, 54];

    function BN(NN) {
      const nN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
      let eN = 0;
      for (let uN = 0; uN < LN.length; uN++)
        if (nN.getUint8(eN++) !== LN[uN]) return fN.c.Error("Not a babylon environment map"), null;
      let tN, ON = "";
      for (; tN = nN.getUint8(eN++);) ON += String.fromCharCode(tN);
      let VN = JSON.parse(ON);
      return VN = jN(VN), VN.binaryDataPosition = eN, VN.specular && (VN.specular.lodGenerationScale = VN.specular.lodGenerationScale || .8), VN
    }

    function jN(NN) {
      if (NN.version > 2) throw new Error(`Unsupported babylon environment map version "${NN.version}". Latest supported version is "2".`);
      return 2 === NN.version ? NN : NN = {
        ...NN,
        version: 2,
        imageType: dN
      }
    }

    function TN(NN, nN) {
      const eN = (nN = jN(nN)).specular;
      let tN = Math.log2(nN.width);
      if (tN = Math.round(tN) + 1, eN.mipmaps.length !== 6 * tN) throw new Error(`Unsupported specular mipmaps number "${eN.mipmaps.length}"`);
      const ON = new Array(tN);
      for (let VN = 0; VN < tN; VN++) {
        ON[VN] = new Array(6);
        for (let tN = 0; tN < 6; tN++) {
          const uN = eN.mipmaps[6 * VN + tN];
          ON[VN][tN] = new Uint8Array(NN.buffer, NN.byteOffset + nN.binaryDataPosition + uN.position, uN.length)
        }
      }
      return ON
    }

    function hN(NN, nN) {
      nN = jN(nN);
      const eN = new Array(6),
        tN = nN.irradiance?.irradianceTexture;
      if (tN) {
        if (6 !== tN.faces.length) throw new Error(`Incorrect irradiance texture faces number "${tN.faces.length}"`);
        for (let ON = 0; ON < 6; ON++) {
          const VN = tN.faces[ON];
          eN[ON] = new Uint8Array(NN.buffer, NN.byteOffset + nN.binaryDataPosition + VN.position, VN.length)
        }
      }
      return eN
    }

    function RN(NN, nN, eN) {
      const tN = (eN = jN(eN)).specular;
      if (!tN) return Promise.resolve([]);
      NN._lodGenerationScale = tN.lodGenerationScale;
      const VN = [],
        uN = TN(nN, eN);
      VN.push(YN(NN, uN, eN.imageType));
      const KN = eN.irradiance?.irradianceTexture;
      if (KN) {
        const tN = hN(nN, eN);
        let uN = null;
        eN.irradiance?.irradianceTexture?.dominantDirection && (uN = ON.q.FromArray(eN.irradiance.irradianceTexture.dominantDirection)), VN.push(gN(NN, tN, KN.size, eN.imageType, uN))
      }
      return Promise.all(VN)
    }
    async function XN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
      return await new Promise(((rN, dN) => {
        if (eN) {
          const eN = nN.createTexture(null, !0, !0, null, 1, null, (NN => {
            dN(NN)
          }), NN);
          tN?.onEffectCreatedObservable.addOnce((KN => {
            KN.executeWhenCompiled((() => {
              tN.externalTextureSamplerBinding = !0, tN.onApply = tN => {
                tN._bindTexture("textureSampler", eN), tN.setFloat2("scale", 1, nN._features.needsInvertingBitmap && NN instanceof ImageBitmap ? -1 : 1)
              }, nN.scenes.length && (nN.scenes[0].postProcessManager.directRender([tN], FN, !0, VN, uN), nN.restoreDefaultFramebuffer(), eN.dispose(), URL.revokeObjectURL(ON), rN())
            }))
          }))
        } else {
          if (nN._uploadImageToTexture(fN, NN, VN, uN), KN) {
            const eN = HN[uN];
            eN && nN._uploadImageToTexture(eN._texture, NN, VN, 0)
          }
          rN()
        }
      }))
    }
    async function YN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dN;
      const tN = NN.zB();
      NN.format = 5, NN.type = 0, NN.generateMipMaps = !0, NN._cachedAnisotropicFilteringLevel = null, tN.updateTextureSamplingMode(3, NN), await JN(NN, nN, !0, eN), NN.isReady = !0
    }
    async function gN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dN,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const VN = NN.zB(),
        uN = new KN.c(VN, 5),
        FN = new HN.c(VN, uN);
      NN._irradianceTexture = FN, FN._dominantDirection = ON, uN.isCube = !0, uN.format = 5, uN.type = 0, uN.generateMipMaps = !0, uN._cachedAnisotropicFilteringLevel = null, uN.generateMipMaps = !0, uN.width = eN, uN.height = eN, VN.updateTextureSamplingMode(3, uN), await JN(uN, [nN], !1, tN), VN.generateMipMapsForCubemap(uN), uN.isReady = !0
    }
    async function JN(NN, nN, ON) {
      let uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dN;
      if (!(0, tN.j)(NN.width)) throw new Error("Texture size must be a power of two");
      const fN = (0, VN.ILog2)(NN.width) + 1,
        LN = NN.zB();
      let BN = !1,
        jN = !1,
        TN = null,
        hN = null,
        RN = null;
      const YN = LN.getCaps();
      YN.textureLOD ? LN._features.supportRenderAndCopyToLodForFloatTextures ? YN.textureHalfFloatRender && YN.textureHalfFloatLinearFiltering ? (BN = !0, NN.type = 2) : YN.textureFloatRender && YN.textureFloatLinearFiltering && (BN = !0, NN.type = 1) : BN = !1 : (BN = !1, jN = ON);
      let gN = 0;
      if (BN) LN.isWebGPU ? (gN = 1, await eN.e(708).then((() => eN(68682)))) : await eN.e(690).then((() => eN(68686))), TN = new FN.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, LN, !1, void 0, NN.type, void 0, null, !1, void 0, gN), NN._isRGBD = !1, NN.invertY = !1, hN = LN.createRenderTargetCubeTexture(NN.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: NN.type,
        format: 5
      });
      else if (NN._isRGBD = !0, NN.invertY = !0, jN) {
        const nN = 3;
        RN = {};
        const eN = NN._lodGenerationScale,
          tN = NN._lodGenerationOffset;
        for (let ON = 0; ON < nN; ON++) {
          const VN = (fN - 1) * eN + tN,
            uN = tN + (VN - tN) * (1 - ON / (nN - 1)),
            FN = Math.round(Math.min(Math.max(uN, 0), VN)),
            rN = new KN.c(LN, 2);
          rN.isCube = !0, rN.invertY = !0, rN.generateMipMaps = !1, LN.updateTextureSamplingMode(2, rN);
          const dN = new HN.c(null);
          switch (dN._isCube = !0, dN._texture = rN, RN[FN] = dN, ON) {
            case 0:
              NN._lodTextureLow = dN;
              break;
            case 1:
              NN._lodTextureMid = dN;
              break;
            case 2:
              NN._lodTextureHigh = dN
          }
        }
      }
      const JN = [];
      for (let eN = 0; eN < nN.length; eN++)
        for (let tN = 0; tN < 6; tN++) {
          const ON = nN[eN][tN],
            VN = (0, rN.n)(ON),
            KN = new Blob([VN], {
              type: uN
            }),
            HN = URL.createObjectURL(KN);
          let FN;
          if (LN._features.forceBitmapOverHTMLImageElement) FN = LN.createImageBitmap(KN, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async nN => await XN(nN, LN, BN, TN, HN, tN, eN, jN, RN, hN, NN)));
          else {
            const nN = new Image;
            nN.src = HN, FN = new Promise(((ON, VN) => {
              nN.onload = () => {
                XN(nN, LN, BN, TN, HN, tN, eN, jN, RN, hN, NN).then((() => ON())).catch((NN => {
                  VN(NN)
                }))
              }, nN.onerror = NN => {
                VN(NN)
              }
            }))
          }
          JN.push(FN)
        }
      if (await Promise.all(JN), nN.length < fN) {
        let eN;
        const tN = Math.pow(2, fN - 1 - nN.length),
          ON = tN * tN * 4;
        switch (NN.type) {
          case 0:
            eN = new Uint8Array(ON);
            break;
          case 2:
            eN = new Uint16Array(ON);
            break;
          case 1:
            eN = new Float32Array(ON)
        }
        for (let VN = nN.length; VN < fN; VN++)
          for (let nN = 0; nN < 6; nN++) LN._uploadArrayBufferViewToTexture(hN?.texture || NN, eN, nN, VN)
      }
      if (hN) {
        const nN = NN._irradianceTexture;
        NN._irradianceTexture = null, LN._releaseTexture(NN), hN._swapAndDie(NN), NN._irradianceTexture = nN
      }
      TN && TN.dispose(), jN && (NN._lodTextureHigh && NN._lodTextureHigh._texture && (NN._lodTextureHigh._texture.isReady = !0), NN._lodTextureMid && NN._lodTextureMid._texture && (NN._lodTextureMid._texture.isReady = !0), NN._lodTextureLow && NN._lodTextureLow._texture && (NN._lodTextureLow._texture.isReady = !0))
    }

    function iN(NN, nN) {
      const eN = (nN = jN(nN)).irradiance;
      if (!eN) return;
      const tN = new uN.i;
      ON.q.FromArrayToRef(eN.x, 0, tN.x), ON.q.FromArrayToRef(eN.y, 0, tN.y), ON.q.FromArrayToRef(eN.z, 0, tN.z), ON.q.FromArrayToRef(eN.xx, 0, tN.xx), ON.q.FromArrayToRef(eN.yy, 0, tN.yy), ON.q.FromArrayToRef(eN.zz, 0, tN.zz), ON.q.FromArrayToRef(eN.yz, 0, tN.yz), ON.q.FromArrayToRef(eN.zx, 0, tN.zx), ON.q.FromArrayToRef(eN.xy, 0, tN.xy), NN._sphericalPolynomial = tN
    }
    var wN = eN(58066);
    class ZN {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(NN, nN, eN, tN, ON) {
        if (Array.isArray(NN)) return;
        const VN = BN(NN);
        if (VN) {
          nN.width = VN.width, nN.height = VN.width;
          try {
            (0, wN.d)(), iN(nN, VN), RN(nN, NN, VN).then((() => {
              nN.isReady = !0, nN.onLoadedObservable.notifyObservers(nN), nN.onLoadedObservable.clear(), tN && tN()
            }), (NN => {
              ON?.("Can not upload environment levels", NN)
            }))
          } catch (uN) {
            ON?.("Can not upload environment file", uN)
          }
        } else ON && ON("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  58066: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(58012),
      ON = eN(44778);
    let VN = !1;

    function uN() {
      VN || (VN = !0, ON.c.prototype._sphericalPolynomialTargetSize = 0, ON.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(ON.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tN.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((NN => {
              this._texture._sphericalPolynomial = NN, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(NN) {
          this._texture && (this._texture._sphericalPolynomial = NN)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  58012: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(44771),
      uN = eN(41263),
      KN = eN(41365);
    class HN {
      constructor(NN, nN, eN, tN) {
        this.name = NN, this.worldAxisForNormal = nN, this.worldAxisForFileX = eN, this.worldAxisForFileY = tN
      }
    }
    class FN {
      static _NearestPow2Floor(NN) {
        return NN <= 1 ? 1 : 1 << Math.floor(Math.log2(NN))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(NN) {
        if (!NN.isCube) return null;
        NN.UW()?.zB().flushFramebuffer();
        const nN = NN.getSize().width,
          eN = NN._sphericalPolynomialTargetSize,
          tN = eN > 0 ? this._NearestPow2Floor(eN) : 0,
          ON = !NN.noMipmap && !0 === NN._texture?.generateMipMaps,
          VN = tN > 0 && tN < nN && ON,
          uN = VN ? Math.max(0, Math.round(Math.log2(nN / tN))) : 0,
          KN = VN ? Math.max(1, Math.floor(nN / Math.pow(2, uN))) : nN,
          HN = NN.readPixels(0, uN, void 0, !1),
          FN = NN.readPixels(1, uN, void 0, !1);
        let fN, rN;
        NN.isRenderTarget ? (fN = NN.readPixels(3, uN, void 0, !1), rN = NN.readPixels(2, uN, void 0, !1)) : (fN = NN.readPixels(2, uN, void 0, !1), rN = NN.readPixels(3, uN, void 0, !1));
        const dN = NN.readPixels(4, uN, void 0, !1),
          LN = NN.readPixels(5, uN, void 0, !1),
          BN = NN.gammaSpace,
          jN = tN > 0 && tN < nN && !VN;
        return new Promise((NN => {
          Promise.all([FN, HN, fN, rN, dN, LN]).then((eN => {
            let [ON, VN, uN, HN, FN, fN] = eN, rN = KN;
            if (jN) {
              const NN = 4;
              ON = this._DownsampleFace(ON, nN, tN, NN), VN = this._DownsampleFace(VN, nN, tN, NN), uN = this._DownsampleFace(uN, nN, tN, NN), HN = this._DownsampleFace(HN, nN, tN, NN), FN = this._DownsampleFace(FN, nN, tN, NN), fN = this._DownsampleFace(fN, nN, tN, NN), rN = tN
            }
            const dN = {
              size: rN,
              right: VN,
              left: ON,
              up: uN,
              down: HN,
              front: FN,
              back: fN,
              format: 5,
              type: ON instanceof Float32Array ? 1 : 0,
              gammaSpace: BN
            };
            NN(this.ConvertCubeMapToSphericalPolynomial(dN))
          }))
        }))
      }
      static _AreaElement(NN, nN) {
        return Math.atan2(NN * nN, Math.sqrt(NN * NN + nN * nN + 1))
      }
      static _DownsampleFace(NN, nN, eN, tN) {
        const ON = NN instanceof Float32Array ? NN : Float32Array.from(NN),
          VN = eN * eN * tN,
          uN = new Float32Array(VN),
          KN = nN / eN,
          HN = 1 / (KN * KN);
        for (let fN = 0; fN < eN; fN++) {
          const NN = Math.floor(fN * KN),
            VN = Math.floor((fN + 1) * KN);
          for (let FN = 0; FN < eN; FN++) {
            const rN = Math.floor(FN * KN),
              dN = Math.floor((FN + 1) * KN),
              LN = (fN * eN + FN) * tN;
            for (let eN = 0; eN < tN; eN++) {
              let KN = 0;
              for (let uN = NN; uN < VN; uN++)
                for (let NN = rN; NN < dN; NN++) KN += ON[(uN * nN + NN) * tN + eN];
              uN[LN + eN] = KN * HN
            }
          }
        }
        if (NN instanceof Float32Array) return uN;
        const FN = new(0, NN.constructor)(VN);
        for (let fN = 0; fN < VN; fN++) FN[fN] = uN[fN] + .5 | 0;
        return FN
      }
      static ConvertCubeMapToSphericalPolynomial(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = nN > 0 ? this._NearestPow2Floor(nN) : 0;
        if (eN > 0 && NN.size > eN) {
          const nN = 5 === NN.format ? 4 : 3,
            tN = ["right", "left", "up", "down", "front", "back"],
            ON = {};
          for (const VN of tN) ON[VN] = this._DownsampleFace(NN[VN], NN.size, eN, nN);
          NN = {
            ...NN,
            ...ON,
            size: eN
          }
        }
        const tN = new VN.e;
        let HN = 0;
        const FN = 2 / NN.size,
          fN = FN,
          rN = .5 * FN,
          dN = rN - 1;
        for (let VN = 0; VN < 6; VN++) {
          const nN = this._FileFaces[VN],
            eN = NN[nN.name];
          let LN = dN;
          const BN = 5 === NN.format ? 4 : 3;
          for (let VN = 0; VN < NN.size; VN++) {
            let jN = dN;
            for (let fN = 0; fN < NN.size; fN++) {
              const dN = nN.worldAxisForFileX.scale(jN).add(nN.worldAxisForFileY.scale(LN)).add(nN.worldAxisForNormal);
              dN.normalize();
              const TN = this._AreaElement(jN - rN, LN - rN) - this._AreaElement(jN - rN, LN + rN) - this._AreaElement(jN + rN, LN - rN) + this._AreaElement(jN + rN, LN + rN);
              let hN = eN[VN * NN.size * BN + fN * BN + 0],
                RN = eN[VN * NN.size * BN + fN * BN + 1],
                XN = eN[VN * NN.size * BN + fN * BN + 2];
              isNaN(hN) && (hN = 0), isNaN(RN) && (RN = 0), isNaN(XN) && (XN = 0), 0 === NN.type && (hN /= 255, RN /= 255, XN /= 255), NN.gammaSpace && (hN = Math.pow((0, ON.Clamp)(hN), uN.k), RN = Math.pow((0, ON.Clamp)(RN), uN.k), XN = Math.pow((0, ON.Clamp)(XN), uN.k));
              const YN = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const NN = Math.max(hN, RN, XN);
                if (NN > YN) {
                  const nN = YN / NN;
                  hN *= nN, RN *= nN, XN *= nN
                }
              } else hN = (0, ON.Clamp)(hN, 0, YN), RN = (0, ON.Clamp)(RN, 0, YN), XN = (0, ON.Clamp)(XN, 0, YN);
              const gN = new KN.d(hN, RN, XN);
              tN.addLight(dN, gN, TN), HN += TN, jN += FN
            }
            LN += fN
          }
        }
        const LN = 6 * (4 * Math.PI) / 6 / HN;
        return tN.scaleInPlace(LN), tN.convertIncidentRadianceToIrradiance(), tN.convertIrradianceToLambertianRadiance(), VN.i.FromHarmonics(tN)
      }
    }
    FN._FileFaces = [new HN("right", new tN.q(1, 0, 0), new tN.q(0, 0, -1), new tN.q(0, -1, 0)), new HN("left", new tN.q(-1, 0, 0), new tN.q(0, 0, 1), new tN.q(0, -1, 0)), new HN("up", new tN.q(0, 1, 0), new tN.q(1, 0, 0), new tN.q(0, 0, 1)), new HN("down", new tN.q(0, -1, 0), new tN.q(1, 0, 0), new tN.q(0, 0, -1)), new HN("front", new tN.q(0, 0, 1), new tN.q(1, 0, 0), new tN.q(0, -1, 0)), new HN("back", new tN.q(0, 0, -1), new tN.q(-1, 0, 0), new tN.q(0, -1, 0))], FN.MAX_HDRI_VALUE = 4096, FN.PRESERVE_CLAMPED_COLORS = !1
  },
  58038: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(58031),
      ON = eN(58041);
    class VN {
      static ExpandRGBDTexture(NN) {
        const nN = NN._texture;
        if (!nN || !NN.isRGBD) return;
        const ON = nN.zB(),
          VN = ON.getCaps(),
          uN = nN.isReady;
        let KN = !1;
        VN.textureHalfFloatRender && VN.textureHalfFloatLinearFiltering ? (KN = !0, nN.type = 2) : VN.textureFloatRender && VN.textureFloatLinearFiltering && (KN = !0, nN.type = 1), KN && (nN.isReady = !1, nN._isRGBD = !1, nN.invertY = !1);
        const HN = async () => {
          const VN = ON.isWebGPU,
            uN = VN ? 1 : 0;
          nN.isReady = !1, VN ? await eN.e(708).then((() => eN(68682))) : await eN.e(690).then((() => eN(68686)));
          const KN = new tN.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ON, !1, void 0, nN.type, void 0, null, !1, void 0, uN);
          KN.externalTextureSamplerBinding = !0;
          const HN = ON.createRenderTargetTexture(nN.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: nN.samplingMode,
            type: nN.type,
            format: 5
          });
          KN.onEffectCreatedObservable.addOnce((eN => {
            eN.executeWhenCompiled((() => {
              KN.onApply = NN => {
                NN._bindTexture("textureSampler", nN), NN.setFloat2("scale", 1, 1)
              }, NN.UW()?.postProcessManager.directRender([KN], HN, !0), ON.restoreDefaultFramebuffer(), ON._releaseTexture(nN), KN && KN.dispose(), HN._swapAndDie(nN), nN.isReady = !0
            }))
          }))
        };
        KN && (uN ? HN() : NN.onLoadObservable.addOnce(HN))
      }
      static async EncodeTextureToRGBD(NN, nN) {
        let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return nN.zB().isWebGPU ? await eN.e(709).then((() => eN(68697))) : await eN.e(691).then((() => eN(68691))), await (0, ON.c)("rgbdEncode", NN, nN, tN, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);