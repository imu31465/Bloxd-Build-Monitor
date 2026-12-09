export const id = 670;
export const ids = [670];
export const modules = {
  57598: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _ENVTextureLoader: () => Fe
    });
    var le = je(44362),
      Me = je(40916),
      ae = je(40951),
      Re = je(44404),
      ne = je(44266),
      Ye = je(44410),
      re = (je(44513), je(57604)),
      oe = je(42668),
      Ke = (je(57620), je(57636), je(44487));
    const ie = "image/png",
      Ae = [134, 22, 135, 150, 246, 214, 150, 54];

    function we(ee) {
      const Qe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let je = 0;
      for (let Re = 0; Re < Ae.length; Re++)
        if (Qe.getUint8(je++) !== Ae[Re]) return oe.d.Error("Not a babylon environment map"), null;
      let le, Me = "";
      for (; le = Qe.getUint8(je++);) Me += String.fromCharCode(le);
      let ae = JSON.parse(Me);
      return ae = fe(ae), ae.binaryDataPosition = je, ae.specular && (ae.specular.lodGenerationScale = ae.specular.lodGenerationScale || .8), ae
    }

    function fe(ee) {
      if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
      return 2 === ee.version ? ee : ee = {
        ...ee,
        version: 2,
        imageType: ie
      }
    }

    function Ne(ee, Qe) {
      const je = (Qe = fe(Qe)).specular;
      let le = Math.log2(Qe.width);
      if (le = Math.round(le) + 1, je.mipmaps.length !== 6 * le) throw new Error(`Unsupported specular mipmaps number "${je.mipmaps.length}"`);
      const Me = new Array(le);
      for (let ae = 0; ae < le; ae++) {
        Me[ae] = new Array(6);
        for (let le = 0; le < 6; le++) {
          const Re = je.mipmaps[6 * ae + le];
          Me[ae][le] = new Uint8Array(ee.buffer, ee.byteOffset + Qe.binaryDataPosition + Re.position, Re.length)
        }
      }
      return Me
    }

    function Pe(ee, Qe) {
      Qe = fe(Qe);
      const je = new Array(6),
        le = Qe.irradiance?.irradianceTexture;
      if (le) {
        if (6 !== le.faces.length) throw new Error(`Incorrect irradiance texture faces number "${le.faces.length}"`);
        for (let Me = 0; Me < 6; Me++) {
          const ae = le.faces[Me];
          je[Me] = new Uint8Array(ee.buffer, ee.byteOffset + Qe.binaryDataPosition + ae.position, ae.length)
        }
      }
      return je
    }

    function me(ee, Qe, je) {
      const le = (je = fe(je)).specular;
      if (!le) return Promise.resolve([]);
      ee._lodGenerationScale = le.lodGenerationScale;
      const ae = [],
        Re = Ne(Qe, je);
      ae.push(ce(ee, Re, je.imageType));
      const ne = je.irradiance?.irradianceTexture;
      if (ne) {
        const le = Pe(Qe, je);
        let Re = null;
        je.irradiance?.irradianceTexture?.dominantDirection && (Re = Me.q.FromArray(je.irradiance.irradianceTexture.dominantDirection)), ae.push(ve(ee, le, ne.size, je.imageType, Re))
      }
      return Promise.all(ae)
    }
    async function pe(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
      return await new Promise(((Ke, ie) => {
        if (je) {
          const je = Qe.createTexture(null, !0, !0, null, 1, null, (ee => {
            ie(ee)
          }), ee);
          le?.onEffectCreatedObservable.addOnce((ne => {
            ne.executeWhenCompiled((() => {
              le.externalTextureSamplerBinding = !0, le.onApply = le => {
                le._bindTexture("textureSampler", je), le.setFloat2("scale", 1, Qe._features.needsInvertingBitmap && ee instanceof ImageBitmap ? -1 : 1)
              }, Qe.scenes.length && (Qe.scenes[0].postProcessManager.directRender([le], re, !0, ae, Re), Qe.restoreDefaultFramebuffer(), je.dispose(), URL.revokeObjectURL(Me), Ke())
            }))
          }))
        } else {
          if (Qe._uploadImageToTexture(oe, ee, ae, Re), ne) {
            const je = Ye[Re];
            je && Qe._uploadImageToTexture(je._texture, ee, ae, 0)
          }
          Ke()
        }
      }))
    }
    async function ce(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ie;
      const le = ee.Dw();
      ee.format = 5, ee.type = 0, ee.generateMipMaps = !0, ee._cachedAnisotropicFilteringLevel = null, le.updateTextureSamplingMode(3, ee), await Se(ee, Qe, !0, je), ee.isReady = !0
    }
    async function ve(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ie,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ae = ee.Dw(),
        Re = new ne.c(ae, 5),
        re = new Ye.c(ae, Re);
      ee._irradianceTexture = re, re._dominantDirection = Me, Re.isCube = !0, Re.format = 5, Re.type = 0, Re.generateMipMaps = !0, Re._cachedAnisotropicFilteringLevel = null, Re.generateMipMaps = !0, Re.width = je, Re.height = je, ae.updateTextureSamplingMode(3, Re), await Se(Re, [Qe], !1, le), ae.generateMipMapsForCubemap(Re), Re.isReady = !0
    }
    async function Se(ee, Qe, Me) {
      let Re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ie;
      if (!(0, le.i)(ee.width)) throw new Error("Texture size must be a power of two");
      const oe = (0, ae.ILog2)(ee.width) + 1,
        Ae = ee.Dw();
      let we = !1,
        fe = !1,
        Ne = null,
        Pe = null,
        me = null;
      const ce = Ae.getCaps();
      ce.textureLOD ? Ae._features.supportRenderAndCopyToLodForFloatTextures ? ce.textureHalfFloatRender && ce.textureHalfFloatLinearFiltering ? (we = !0, ee.type = 2) : ce.textureFloatRender && ce.textureFloatLinearFiltering && (we = !0, ee.type = 1) : we = !1 : (we = !1, fe = Me);
      let ve = 0;
      if (we) Ae.isWebGPU ? (ve = 1, await je.e(704).then((() => je(68310)))) : await je.e(686).then((() => je(68315))), Ne = new re.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Ae, !1, void 0, ee.type, void 0, null, !1, void 0, ve), ee._isRGBD = !1, ee.invertY = !1, Pe = Ae.createRenderTargetCubeTexture(ee.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ee.type,
        format: 5
      });
      else if (ee._isRGBD = !0, ee.invertY = !0, fe) {
        const Qe = 3;
        me = {};
        const je = ee._lodGenerationScale,
          le = ee._lodGenerationOffset;
        for (let Me = 0; Me < Qe; Me++) {
          const ae = (oe - 1) * je + le,
            Re = le + (ae - le) * (1 - Me / (Qe - 1)),
            re = Math.round(Math.min(Math.max(Re, 0), ae)),
            Ke = new ne.c(Ae, 2);
          Ke.isCube = !0, Ke.invertY = !0, Ke.generateMipMaps = !1, Ae.updateTextureSamplingMode(2, Ke);
          const ie = new Ye.c(null);
          switch (ie._isCube = !0, ie._texture = Ke, me[re] = ie, Me) {
            case 0:
              ee._lodTextureLow = ie;
              break;
            case 1:
              ee._lodTextureMid = ie;
              break;
            case 2:
              ee._lodTextureHigh = ie
          }
        }
      }
      const Se = [];
      for (let je = 0; je < Qe.length; je++)
        for (let le = 0; le < 6; le++) {
          const Me = Qe[je][le],
            ae = (0, Ke.m)(Me),
            ne = new Blob([ae], {
              type: Re
            }),
            Ye = URL.createObjectURL(ne);
          let re;
          if (Ae._features.forceBitmapOverHTMLImageElement) re = Ae.createImageBitmap(ne, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Qe => await pe(Qe, Ae, we, Ne, Ye, le, je, fe, me, Pe, ee)));
          else {
            const Qe = new Image;
            Qe.src = Ye, re = new Promise(((Me, ae) => {
              Qe.onload = () => {
                pe(Qe, Ae, we, Ne, Ye, le, je, fe, me, Pe, ee).then((() => Me())).catch((ee => {
                  ae(ee)
                }))
              }, Qe.onerror = ee => {
                ae(ee)
              }
            }))
          }
          Se.push(re)
        }
      if (await Promise.all(Se), Qe.length < oe) {
        let je;
        const le = Math.pow(2, oe - 1 - Qe.length),
          Me = le * le * 4;
        switch (ee.type) {
          case 0:
            je = new Uint8Array(Me);
            break;
          case 2:
            je = new Uint16Array(Me);
            break;
          case 1:
            je = new Float32Array(Me)
        }
        for (let ae = Qe.length; ae < oe; ae++)
          for (let Qe = 0; Qe < 6; Qe++) Ae._uploadArrayBufferViewToTexture(Pe?.texture || ee, je, Qe, ae)
      }
      if (Pe) {
        const Qe = ee._irradianceTexture;
        ee._irradianceTexture = null, Ae._releaseTexture(ee), Pe._swapAndDie(ee), ee._irradianceTexture = Qe
      }
      Ne && Ne.dispose(), fe && (ee._lodTextureHigh && ee._lodTextureHigh._texture && (ee._lodTextureHigh._texture.isReady = !0), ee._lodTextureMid && ee._lodTextureMid._texture && (ee._lodTextureMid._texture.isReady = !0), ee._lodTextureLow && ee._lodTextureLow._texture && (ee._lodTextureLow._texture.isReady = !0))
    }

    function he(ee, Qe) {
      const je = (Qe = fe(Qe)).irradiance;
      if (!je) return;
      const le = new Re.e;
      Me.q.FromArrayToRef(je.x, 0, le.x), Me.q.FromArrayToRef(je.y, 0, le.y), Me.q.FromArrayToRef(je.z, 0, le.z), Me.q.FromArrayToRef(je.xx, 0, le.xx), Me.q.FromArrayToRef(je.yy, 0, le.yy), Me.q.FromArrayToRef(je.zz, 0, le.zz), Me.q.FromArrayToRef(je.yz, 0, le.yz), Me.q.FromArrayToRef(je.zx, 0, le.zx), Me.q.FromArrayToRef(je.xy, 0, le.xy), ee._sphericalPolynomial = le
    }
    var Ge = je(57638);
    class Fe {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Qe, je, le, Me) {
        if (Array.isArray(ee)) return;
        const ae = we(ee);
        if (ae) {
          Qe.width = ae.width, Qe.height = ae.width;
          try {
            (0, Ge.b)(), he(Qe, ae), me(Qe, ee, ae).then((() => {
              Qe.isReady = !0, Qe.onLoadedObservable.notifyObservers(Qe), Qe.onLoadedObservable.clear(), le && le()
            }), (ee => {
              Me?.("Can not upload environment levels", ee)
            }))
          } catch (Re) {
            Me?.("Can not upload environment file", Re)
          }
        } else Me && Me("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  57638: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re
    });
    var le = je(57578),
      Me = je(44410);
    let ae = !1;

    function Re() {
      ae || (ae = !0, Me.c.prototype._sphericalPolynomialTargetSize = 0, Me.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Me.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = le.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ee => {
              this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(ee) {
          this._texture && (this._texture._sphericalPolynomial = ee)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  57578: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(44404),
      Re = je(40920),
      ne = je(41046);
    class Ye {
      constructor(ee, Qe, je, le) {
        this.name = ee, this.worldAxisForNormal = Qe, this.worldAxisForFileX = je, this.worldAxisForFileY = le
      }
    }
    class re {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.yE()?.Dw().flushFramebuffer();
        const Qe = ee.getSize().width,
          je = ee._sphericalPolynomialTargetSize,
          le = je > 0 ? this._NearestPow2Floor(je) : 0,
          Me = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          ae = le > 0 && le < Qe && Me,
          Re = ae ? Math.max(0, Math.round(Math.log2(Qe / le))) : 0,
          ne = ae ? Math.max(1, Math.floor(Qe / Math.pow(2, Re))) : Qe,
          Ye = ee.readPixels(0, Re, void 0, !1),
          re = ee.readPixels(1, Re, void 0, !1);
        let oe, Ke;
        ee.isRenderTarget ? (oe = ee.readPixels(3, Re, void 0, !1), Ke = ee.readPixels(2, Re, void 0, !1)) : (oe = ee.readPixels(2, Re, void 0, !1), Ke = ee.readPixels(3, Re, void 0, !1));
        const ie = ee.readPixels(4, Re, void 0, !1),
          Ae = ee.readPixels(5, Re, void 0, !1),
          we = ee.gammaSpace,
          fe = le > 0 && le < Qe && !ae;
        return new Promise((ee => {
          Promise.all([re, Ye, oe, Ke, ie, Ae]).then((je => {
            let [Me, ae, Re, Ye, re, oe] = je, Ke = ne;
            if (fe) {
              const ee = 4;
              Me = this._DownsampleFace(Me, Qe, le, ee), ae = this._DownsampleFace(ae, Qe, le, ee), Re = this._DownsampleFace(Re, Qe, le, ee), Ye = this._DownsampleFace(Ye, Qe, le, ee), re = this._DownsampleFace(re, Qe, le, ee), oe = this._DownsampleFace(oe, Qe, le, ee), Ke = le
            }
            const ie = {
              size: Ke,
              right: ae,
              left: Me,
              up: Re,
              down: Ye,
              front: re,
              back: oe,
              format: 5,
              type: Me instanceof Float32Array ? 1 : 0,
              gammaSpace: we
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(ie))
          }))
        }))
      }
      static _AreaElement(ee, Qe) {
        return Math.atan2(ee * Qe, Math.sqrt(ee * ee + Qe * Qe + 1))
      }
      static _DownsampleFace(ee, Qe, je, le) {
        const Me = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          ae = je * je * le,
          Re = new Float32Array(ae),
          ne = Qe / je,
          Ye = 1 / (ne * ne);
        for (let oe = 0; oe < je; oe++) {
          const ee = Math.floor(oe * ne),
            ae = Math.floor((oe + 1) * ne);
          for (let re = 0; re < je; re++) {
            const Ke = Math.floor(re * ne),
              ie = Math.floor((re + 1) * ne),
              Ae = (oe * je + re) * le;
            for (let je = 0; je < le; je++) {
              let ne = 0;
              for (let Re = ee; Re < ae; Re++)
                for (let ee = Ke; ee < ie; ee++) ne += Me[(Re * Qe + ee) * le + je];
              Re[Ae + je] = ne * Ye
            }
          }
        }
        if (ee instanceof Float32Array) return Re;
        const re = new(0, ee.constructor)(ae);
        for (let oe = 0; oe < ae; oe++) re[oe] = Re[oe] + .5 | 0;
        return re
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = Qe > 0 ? this._NearestPow2Floor(Qe) : 0;
        if (je > 0 && ee.size > je) {
          const Qe = 5 === ee.format ? 4 : 3,
            le = ["right", "left", "up", "down", "front", "back"],
            Me = {};
          for (const ae of le) Me[ae] = this._DownsampleFace(ee[ae], ee.size, je, Qe);
          ee = {
            ...ee,
            ...Me,
            size: je
          }
        }
        const le = new ae.c;
        let Ye = 0;
        const re = 2 / ee.size,
          oe = re,
          Ke = .5 * re,
          ie = Ke - 1;
        for (let ae = 0; ae < 6; ae++) {
          const Qe = this._FileFaces[ae],
            je = ee[Qe.name];
          let Ae = ie;
          const we = 5 === ee.format ? 4 : 3;
          for (let ae = 0; ae < ee.size; ae++) {
            let fe = ie;
            for (let oe = 0; oe < ee.size; oe++) {
              const ie = Qe.worldAxisForFileX.scale(fe).add(Qe.worldAxisForFileY.scale(Ae)).add(Qe.worldAxisForNormal);
              ie.normalize();
              const Ne = this._AreaElement(fe - Ke, Ae - Ke) - this._AreaElement(fe - Ke, Ae + Ke) - this._AreaElement(fe + Ke, Ae - Ke) + this._AreaElement(fe + Ke, Ae + Ke);
              let Pe = je[ae * ee.size * we + oe * we + 0],
                me = je[ae * ee.size * we + oe * we + 1],
                pe = je[ae * ee.size * we + oe * we + 2];
              isNaN(Pe) && (Pe = 0), isNaN(me) && (me = 0), isNaN(pe) && (pe = 0), 0 === ee.type && (Pe /= 255, me /= 255, pe /= 255), ee.gammaSpace && (Pe = Math.pow((0, Me.Clamp)(Pe), Re.g), me = Math.pow((0, Me.Clamp)(me), Re.g), pe = Math.pow((0, Me.Clamp)(pe), Re.g));
              const ce = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(Pe, me, pe);
                if (ee > ce) {
                  const Qe = ce / ee;
                  Pe *= Qe, me *= Qe, pe *= Qe
                }
              } else Pe = (0, Me.Clamp)(Pe, 0, ce), me = (0, Me.Clamp)(me, 0, ce), pe = (0, Me.Clamp)(pe, 0, ce);
              const ve = new ne.d(Pe, me, pe);
              le.addLight(ie, ve, Ne), Ye += Ne, fe += re
            }
            Ae += oe
          }
        }
        const Ae = 6 * (4 * Math.PI) / 6 / Ye;
        return le.scaleInPlace(Ae), le.convertIncidentRadianceToIrradiance(), le.convertIrradianceToLambertianRadiance(), ae.e.FromHarmonics(le)
      }
    }
    re._FileFaces = [new Ye("right", new le.q(1, 0, 0), new le.q(0, 0, -1), new le.q(0, -1, 0)), new Ye("left", new le.q(-1, 0, 0), new le.q(0, 0, 1), new le.q(0, -1, 0)), new Ye("up", new le.q(0, 1, 0), new le.q(1, 0, 0), new le.q(0, 0, 1)), new Ye("down", new le.q(0, -1, 0), new le.q(1, 0, 0), new le.q(0, 0, -1)), new Ye("front", new le.q(0, 0, 1), new le.q(1, 0, 0), new le.q(0, -1, 0)), new Ye("back", new le.q(0, 0, -1), new le.q(-1, 0, 0), new le.q(0, -1, 0))], re.MAX_HDRI_VALUE = 4096, re.PRESERVE_CLAMPED_COLORS = !1
  },
  57620: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(57604),
      Me = je(57622);
    class ae {
      static ExpandRGBDTexture(ee) {
        const Qe = ee._texture;
        if (!Qe || !ee.isRGBD) return;
        const Me = Qe.Dw(),
          ae = Me.getCaps(),
          Re = Qe.isReady;
        let ne = !1;
        ae.textureHalfFloatRender && ae.textureHalfFloatLinearFiltering ? (ne = !0, Qe.type = 2) : ae.textureFloatRender && ae.textureFloatLinearFiltering && (ne = !0, Qe.type = 1), ne && (Qe.isReady = !1, Qe._isRGBD = !1, Qe.invertY = !1);
        const Ye = async () => {
          const ae = Me.isWebGPU,
            Re = ae ? 1 : 0;
          Qe.isReady = !1, ae ? await je.e(704).then((() => je(68310))) : await je.e(686).then((() => je(68315)));
          const ne = new le.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Me, !1, void 0, Qe.type, void 0, null, !1, void 0, Re);
          ne.externalTextureSamplerBinding = !0;
          const Ye = Me.createRenderTargetTexture(Qe.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Qe.samplingMode,
            type: Qe.type,
            format: 5
          });
          ne.onEffectCreatedObservable.addOnce((je => {
            je.executeWhenCompiled((() => {
              ne.onApply = ee => {
                ee._bindTexture("textureSampler", Qe), ee.setFloat2("scale", 1, 1)
              }, ee.yE()?.postProcessManager.directRender([ne], Ye, !0), Me.restoreDefaultFramebuffer(), Me._releaseTexture(Qe), ne && ne.dispose(), Ye._swapAndDie(Qe), Qe.isReady = !0
            }))
          }))
        };
        ne && (Re ? Ye() : ee.onLoadObservable.addOnce(Ye))
      }
      static async EncodeTextureToRGBD(ee, Qe) {
        let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Qe.Dw().isWebGPU ? await je.e(705).then((() => je(68328))) : await je.e(687).then((() => je(68326))), await (0, Me.d)("rgbdEncode", ee, Qe, le, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);