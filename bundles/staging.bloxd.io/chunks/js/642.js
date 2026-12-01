export const id = 642;
export const ids = [642];
export const modules = {
  55458: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _ENVTextureLoader: () => ve
    });
    var Be = Pe(42944),
      fe = Pe(39549),
      Ee = Pe(39582),
      Ne = Pe(42996),
      Qe = Pe(42853),
      Fe = Pe(43001),
      ge = (Pe(43100), Pe(55465)),
      Ue = Pe(41287),
      Ke = (Pe(55473), Pe(55493), Pe(43080));
    const ke = "image/png",
      ie = [134, 22, 135, 150, 246, 214, 150, 54];

    function de(ee) {
      const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let Pe = 0;
      for (let Ne = 0; Ne < ie.length; Ne++)
        if (Me.getUint8(Pe++) !== ie[Ne]) return Ue.d.Error("Not a babylon environment map"), null;
      let Be, fe = "";
      for (; Be = Me.getUint8(Pe++);) fe += String.fromCharCode(Be);
      let Ee = JSON.parse(fe);
      return Ee = me(Ee), Ee.binaryDataPosition = Pe, Ee.specular && (Ee.specular.lodGenerationScale = Ee.specular.lodGenerationScale || .8), Ee
    }

    function me(ee) {
      if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
      return 2 === ee.version ? ee : ee = {
        ...ee,
        version: 2,
        imageType: ke
      }
    }

    function Oe(ee, Me) {
      const Pe = (Me = me(Me)).specular;
      let Be = Math.log2(Me.width);
      if (Be = Math.round(Be) + 1, Pe.mipmaps.length !== 6 * Be) throw new Error(`Unsupported specular mipmaps number "${Pe.mipmaps.length}"`);
      const fe = new Array(Be);
      for (let Ee = 0; Ee < Be; Ee++) {
        fe[Ee] = new Array(6);
        for (let Be = 0; Be < 6; Be++) {
          const Ne = Pe.mipmaps[6 * Ee + Be];
          fe[Ee][Be] = new Uint8Array(ee.buffer, ee.byteOffset + Me.binaryDataPosition + Ne.position, Ne.length)
        }
      }
      return fe
    }

    function Re(ee, Me) {
      Me = me(Me);
      const Pe = new Array(6),
        Be = Me.irradiance?.irradianceTexture;
      if (Be) {
        if (6 !== Be.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Be.faces.length}"`);
        for (let fe = 0; fe < 6; fe++) {
          const Ee = Be.faces[fe];
          Pe[fe] = new Uint8Array(ee.buffer, ee.byteOffset + Me.binaryDataPosition + Ee.position, Ee.length)
        }
      }
      return Pe
    }

    function ue(ee, Me, Pe) {
      const Be = (Pe = me(Pe)).specular;
      if (!Be) return Promise.resolve([]);
      ee._lodGenerationScale = Be.lodGenerationScale;
      const Ee = [],
        Ne = Oe(Me, Pe);
      Ee.push(Se(ee, Ne, Pe.imageType));
      const Qe = Pe.irradiance?.irradianceTexture;
      if (Qe) {
        const Be = Re(Me, Pe);
        let Ne = null;
        Pe.irradiance?.irradianceTexture?.dominantDirection && (Ne = fe.v.FromArray(Pe.irradiance.irradianceTexture.dominantDirection)), Ee.push(re(ee, Be, Qe.size, Pe.imageType, Ne))
      }
      return Promise.all(Ee)
    }
    async function Ze(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
      return await new Promise(((Ke, ke) => {
        if (Pe) {
          const Pe = Me.createTexture(null, !0, !0, null, 1, null, (ee => {
            ke(ee)
          }), ee);
          Be?.onEffectCreatedObservable.addOnce((Qe => {
            Qe.executeWhenCompiled((() => {
              Be.externalTextureSamplerBinding = !0, Be.onApply = Be => {
                Be._bindTexture("textureSampler", Pe), Be.setFloat2("scale", 1, Me._features.needsInvertingBitmap && ee instanceof ImageBitmap ? -1 : 1)
              }, Me.scenes.length && (Me.scenes[0].postProcessManager.directRender([Be], ge, !0, Ee, Ne), Me.restoreDefaultFramebuffer(), Pe.dispose(), URL.revokeObjectURL(fe), Ke())
            }))
          }))
        } else {
          if (Me._uploadImageToTexture(Ue, ee, Ee, Ne), Qe) {
            const Pe = Fe[Ne];
            Pe && Me._uploadImageToTexture(Pe._texture, ee, Ee, 0)
          }
          Ke()
        }
      }))
    }
    async function Se(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ke;
      const Be = ee.xd();
      ee.format = 5, ee.type = 0, ee.generateMipMaps = !0, ee._cachedAnisotropicFilteringLevel = null, Be.updateTextureSamplingMode(3, ee), await Ie(ee, Me, !0, Pe), ee.isReady = !0
    }
    async function re(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ke,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Ee = ee.xd(),
        Ne = new Qe.b(Ee, 5),
        ge = new Fe.b(Ee, Ne);
      ee._irradianceTexture = ge, ge._dominantDirection = fe, Ne.isCube = !0, Ne.format = 5, Ne.type = 0, Ne.generateMipMaps = !0, Ne._cachedAnisotropicFilteringLevel = null, Ne.generateMipMaps = !0, Ne.width = Pe, Ne.height = Pe, Ee.updateTextureSamplingMode(3, Ne), await Ie(Ne, [Me], !1, Be), Ee.generateMipMapsForCubemap(Ne), Ne.isReady = !0
    }
    async function Ie(ee, Me, fe) {
      let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ke;
      if (!(0, Be.h)(ee.width)) throw new Error("Texture size must be a power of two");
      const Ue = (0, Ee.ILog2)(ee.width) + 1,
        ie = ee.xd();
      let de = !1,
        me = !1,
        Oe = null,
        Re = null,
        ue = null;
      const Se = ie.getCaps();
      Se.textureLOD ? ie._features.supportRenderAndCopyToLodForFloatTextures ? Se.textureHalfFloatRender && Se.textureHalfFloatLinearFiltering ? (de = !0, ee.type = 2) : Se.textureFloatRender && Se.textureFloatLinearFiltering && (de = !0, ee.type = 1) : de = !1 : (de = !1, me = fe);
      let re = 0;
      if (de) ie.isWebGPU ? (re = 1, await Pe.e(676).then((() => Pe(66129)))) : await Pe.e(658).then((() => Pe(66131))), Oe = new ge.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ie, !1, void 0, ee.type, void 0, null, !1, void 0, re), ee._isRGBD = !1, ee.invertY = !1, Re = ie.createRenderTargetCubeTexture(ee.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ee.type,
        format: 5
      });
      else if (ee._isRGBD = !0, ee.invertY = !0, me) {
        const Me = 3;
        ue = {};
        const Pe = ee._lodGenerationScale,
          Be = ee._lodGenerationOffset;
        for (let fe = 0; fe < Me; fe++) {
          const Ee = (Ue - 1) * Pe + Be,
            Ne = Be + (Ee - Be) * (1 - fe / (Me - 1)),
            ge = Math.round(Math.min(Math.max(Ne, 0), Ee)),
            Ke = new Qe.b(ie, 2);
          Ke.isCube = !0, Ke.invertY = !0, Ke.generateMipMaps = !1, ie.updateTextureSamplingMode(2, Ke);
          const ke = new Fe.b(null);
          switch (ke._isCube = !0, ke._texture = Ke, ue[ge] = ke, fe) {
            case 0:
              ee._lodTextureLow = ke;
              break;
            case 1:
              ee._lodTextureMid = ke;
              break;
            case 2:
              ee._lodTextureHigh = ke
          }
        }
      }
      const Ie = [];
      for (let Pe = 0; Pe < Me.length; Pe++)
        for (let Be = 0; Be < 6; Be++) {
          const fe = Me[Pe][Be],
            Ee = (0, Ke.k)(fe),
            Qe = new Blob([Ee], {
              type: Ne
            }),
            Fe = URL.createObjectURL(Qe);
          let ge;
          if (ie._features.forceBitmapOverHTMLImageElement) ge = ie.createImageBitmap(Qe, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Me => await Ze(Me, ie, de, Oe, Fe, Be, Pe, me, ue, Re, ee)));
          else {
            const Me = new Image;
            Me.src = Fe, ge = new Promise(((fe, Ee) => {
              Me.onload = () => {
                Ze(Me, ie, de, Oe, Fe, Be, Pe, me, ue, Re, ee).then((() => fe())).catch((ee => {
                  Ee(ee)
                }))
              }, Me.onerror = ee => {
                Ee(ee)
              }
            }))
          }
          Ie.push(ge)
        }
      if (await Promise.all(Ie), Me.length < Ue) {
        let Pe;
        const Be = Math.pow(2, Ue - 1 - Me.length),
          fe = Be * Be * 4;
        switch (ee.type) {
          case 0:
            Pe = new Uint8Array(fe);
            break;
          case 2:
            Pe = new Uint16Array(fe);
            break;
          case 1:
            Pe = new Float32Array(fe)
        }
        for (let Ee = Me.length; Ee < Ue; Ee++)
          for (let Me = 0; Me < 6; Me++) ie._uploadArrayBufferViewToTexture(Re?.texture || ee, Pe, Me, Ee)
      }
      if (Re) {
        const Me = ee._irradianceTexture;
        ee._irradianceTexture = null, ie._releaseTexture(ee), Re._swapAndDie(ee), ee._irradianceTexture = Me
      }
      Oe && Oe.dispose(), me && (ee._lodTextureHigh && ee._lodTextureHigh._texture && (ee._lodTextureHigh._texture.isReady = !0), ee._lodTextureMid && ee._lodTextureMid._texture && (ee._lodTextureMid._texture.isReady = !0), ee._lodTextureLow && ee._lodTextureLow._texture && (ee._lodTextureLow._texture.isReady = !0))
    }

    function De(ee, Me) {
      const Pe = (Me = me(Me)).irradiance;
      if (!Pe) return;
      const Be = new Ne.h;
      fe.v.FromArrayToRef(Pe.x, 0, Be.x), fe.v.FromArrayToRef(Pe.y, 0, Be.y), fe.v.FromArrayToRef(Pe.z, 0, Be.z), fe.v.FromArrayToRef(Pe.xx, 0, Be.xx), fe.v.FromArrayToRef(Pe.yy, 0, Be.yy), fe.v.FromArrayToRef(Pe.zz, 0, Be.zz), fe.v.FromArrayToRef(Pe.yz, 0, Be.yz), fe.v.FromArrayToRef(Pe.zx, 0, Be.zx), fe.v.FromArrayToRef(Pe.xy, 0, Be.xy), ee._sphericalPolynomial = Be
    }
    var be = Pe(55501);
    class ve {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ee, Me, Pe, Be, fe) {
        if (Array.isArray(ee)) return;
        const Ee = de(ee);
        if (Ee) {
          Me.width = Ee.width, Me.height = Ee.width;
          try {
            (0, be.c)(), De(Me, Ee), ue(Me, ee, Ee).then((() => {
              Me.isReady = !0, Me.onLoadedObservable.notifyObservers(Me), Me.onLoadedObservable.clear(), Be && Be()
            }), (ee => {
              fe?.("Can not upload environment levels", ee)
            }))
          } catch (Ne) {
            fe?.("Can not upload environment file", Ne)
          }
        } else fe && fe("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55501: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(55434),
      fe = Pe(43001);
    let Ee = !1;

    function Ne() {
      Ee || (Ee = !0, fe.b.prototype._sphericalPolynomialTargetSize = 0, fe.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(fe.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Be.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ee => {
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
  55434: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(42996),
      Ne = Pe(39558),
      Qe = Pe(39674);
    class Fe {
      constructor(ee, Me, Pe, Be) {
        this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
      }
    }
    class ge {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.oW()?.xd().flushFramebuffer();
        const Me = ee.getSize().width,
          Pe = ee._sphericalPolynomialTargetSize,
          Be = Pe > 0 ? this._NearestPow2Floor(Pe) : 0,
          fe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          Ee = Be > 0 && Be < Me && fe,
          Ne = Ee ? Math.max(0, Math.round(Math.log2(Me / Be))) : 0,
          Qe = Ee ? Math.max(1, Math.floor(Me / Math.pow(2, Ne))) : Me,
          Fe = ee.readPixels(0, Ne, void 0, !1),
          ge = ee.readPixels(1, Ne, void 0, !1);
        let Ue, Ke;
        ee.isRenderTarget ? (Ue = ee.readPixels(3, Ne, void 0, !1), Ke = ee.readPixels(2, Ne, void 0, !1)) : (Ue = ee.readPixels(2, Ne, void 0, !1), Ke = ee.readPixels(3, Ne, void 0, !1));
        const ke = ee.readPixels(4, Ne, void 0, !1),
          ie = ee.readPixels(5, Ne, void 0, !1),
          de = ee.gammaSpace,
          me = Be > 0 && Be < Me && !Ee;
        return new Promise((ee => {
          Promise.all([ge, Fe, Ue, Ke, ke, ie]).then((Pe => {
            let [fe, Ee, Ne, Fe, ge, Ue] = Pe, Ke = Qe;
            if (me) {
              const ee = 4;
              fe = this._DownsampleFace(fe, Me, Be, ee), Ee = this._DownsampleFace(Ee, Me, Be, ee), Ne = this._DownsampleFace(Ne, Me, Be, ee), Fe = this._DownsampleFace(Fe, Me, Be, ee), ge = this._DownsampleFace(ge, Me, Be, ee), Ue = this._DownsampleFace(Ue, Me, Be, ee), Ke = Be
            }
            const ke = {
              size: Ke,
              right: Ee,
              left: fe,
              up: Ne,
              down: Fe,
              front: ge,
              back: Ue,
              format: 5,
              type: fe instanceof Float32Array ? 1 : 0,
              gammaSpace: de
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(ke))
          }))
        }))
      }
      static _AreaElement(ee, Me) {
        return Math.atan2(ee * Me, Math.sqrt(ee * ee + Me * Me + 1))
      }
      static _DownsampleFace(ee, Me, Pe, Be) {
        const fe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          Ee = Pe * Pe * Be,
          Ne = new Float32Array(Ee),
          Qe = Me / Pe,
          Fe = 1 / (Qe * Qe);
        for (let Ue = 0; Ue < Pe; Ue++) {
          const ee = Math.floor(Ue * Qe),
            Ee = Math.floor((Ue + 1) * Qe);
          for (let ge = 0; ge < Pe; ge++) {
            const Ke = Math.floor(ge * Qe),
              ke = Math.floor((ge + 1) * Qe),
              ie = (Ue * Pe + ge) * Be;
            for (let Pe = 0; Pe < Be; Pe++) {
              let Qe = 0;
              for (let Ne = ee; Ne < Ee; Ne++)
                for (let ee = Ke; ee < ke; ee++) Qe += fe[(Ne * Me + ee) * Be + Pe];
              Ne[ie + Pe] = Qe * Fe
            }
          }
        }
        if (ee instanceof Float32Array) return Ne;
        const ge = new(0, ee.constructor)(Ee);
        for (let Ue = 0; Ue < Ee; Ue++) ge[Ue] = Ne[Ue] + .5 | 0;
        return ge
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = Me > 0 ? this._NearestPow2Floor(Me) : 0;
        if (Pe > 0 && ee.size > Pe) {
          const Me = 5 === ee.format ? 4 : 3,
            Be = ["right", "left", "up", "down", "front", "back"],
            fe = {};
          for (const Ee of Be) fe[Ee] = this._DownsampleFace(ee[Ee], ee.size, Pe, Me);
          ee = {
            ...ee,
            ...fe,
            size: Pe
          }
        }
        const Be = new Ee.e;
        let Fe = 0;
        const ge = 2 / ee.size,
          Ue = ge,
          Ke = .5 * ge,
          ke = Ke - 1;
        for (let Ee = 0; Ee < 6; Ee++) {
          const Me = this._FileFaces[Ee],
            Pe = ee[Me.name];
          let ie = ke;
          const de = 5 === ee.format ? 4 : 3;
          for (let Ee = 0; Ee < ee.size; Ee++) {
            let me = ke;
            for (let Ue = 0; Ue < ee.size; Ue++) {
              const ke = Me.worldAxisForFileX.scale(me).add(Me.worldAxisForFileY.scale(ie)).add(Me.worldAxisForNormal);
              ke.normalize();
              const Oe = this._AreaElement(me - Ke, ie - Ke) - this._AreaElement(me - Ke, ie + Ke) - this._AreaElement(me + Ke, ie - Ke) + this._AreaElement(me + Ke, ie + Ke);
              let Re = Pe[Ee * ee.size * de + Ue * de + 0],
                ue = Pe[Ee * ee.size * de + Ue * de + 1],
                Ze = Pe[Ee * ee.size * de + Ue * de + 2];
              isNaN(Re) && (Re = 0), isNaN(ue) && (ue = 0), isNaN(Ze) && (Ze = 0), 0 === ee.type && (Re /= 255, ue /= 255, Ze /= 255), ee.gammaSpace && (Re = Math.pow((0, fe.Clamp)(Re), Ne.i), ue = Math.pow((0, fe.Clamp)(ue), Ne.i), Ze = Math.pow((0, fe.Clamp)(Ze), Ne.i));
              const Se = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(Re, ue, Ze);
                if (ee > Se) {
                  const Me = Se / ee;
                  Re *= Me, ue *= Me, Ze *= Me
                }
              } else Re = (0, fe.Clamp)(Re, 0, Se), ue = (0, fe.Clamp)(ue, 0, Se), Ze = (0, fe.Clamp)(Ze, 0, Se);
              const re = new Qe.b(Re, ue, Ze);
              Be.addLight(ke, re, Oe), Fe += Oe, me += ge
            }
            ie += Ue
          }
        }
        const ie = 6 * (4 * Math.PI) / 6 / Fe;
        return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
      }
    }
    ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, -1)), new Fe("front", new Be.v(0, 0, 1), new Be.v(1, 0, 0), new Be.v(0, -1, 0)), new Fe("back", new Be.v(0, 0, -1), new Be.v(-1, 0, 0), new Be.v(0, -1, 0))], ge.MAX_HDRI_VALUE = 4096, ge.PRESERVE_CLAMPED_COLORS = !1
  },
  55473: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(55465),
      fe = Pe(55475);
    class Ee {
      static ExpandRGBDTexture(ee) {
        const Me = ee._texture;
        if (!Me || !ee.isRGBD) return;
        const fe = Me.xd(),
          Ee = fe.getCaps(),
          Ne = Me.isReady;
        let Qe = !1;
        Ee.textureHalfFloatRender && Ee.textureHalfFloatLinearFiltering ? (Qe = !0, Me.type = 2) : Ee.textureFloatRender && Ee.textureFloatLinearFiltering && (Qe = !0, Me.type = 1), Qe && (Me.isReady = !1, Me._isRGBD = !1, Me.invertY = !1);
        const Fe = async () => {
          const Ee = fe.isWebGPU,
            Ne = Ee ? 1 : 0;
          Me.isReady = !1, Ee ? await Pe.e(676).then((() => Pe(66129))) : await Pe.e(658).then((() => Pe(66131)));
          const Qe = new Be.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, fe, !1, void 0, Me.type, void 0, null, !1, void 0, Ne);
          Qe.externalTextureSamplerBinding = !0;
          const Fe = fe.createRenderTargetTexture(Me.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Me.samplingMode,
            type: Me.type,
            format: 5
          });
          Qe.onEffectCreatedObservable.addOnce((Pe => {
            Pe.executeWhenCompiled((() => {
              Qe.onApply = ee => {
                ee._bindTexture("textureSampler", Me), ee.setFloat2("scale", 1, 1)
              }, ee.oW()?.postProcessManager.directRender([Qe], Fe, !0), fe.restoreDefaultFramebuffer(), fe._releaseTexture(Me), Qe && Qe.dispose(), Fe._swapAndDie(Me), Me.isReady = !0
            }))
          }))
        };
        Qe && (Ne ? Fe() : ee.onLoadObservable.addOnce(Fe))
      }
      static async EncodeTextureToRGBD(ee, Me) {
        let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Me.xd().isWebGPU ? await Pe.e(677).then((() => Pe(66151))) : await Pe.e(659).then((() => Pe(66142))), await (0, fe.c)("rgbdEncode", ee, Me, Be, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);