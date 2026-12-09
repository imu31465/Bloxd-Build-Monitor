export const id = 674;
export const ids = [674];
export const modules = {
  57960: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _ENVTextureLoader: () => Mt
    });
    var Lt = ht(44771),
      Rt = ht(41225),
      At = ht(41267),
      bt = ht(44818),
      Ut = ht(44681),
      Gt = ht(44821),
      et = (ht(44923), ht(57969)),
      kt = ht(42964),
      mt = (ht(57980), ht(57996), ht(44897));
    const Tt = "image/png",
      Ot = [134, 22, 135, 150, 246, 214, 150, 54];

    function rt(tt) {
      const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      let ht = 0;
      for (let bt = 0; bt < Ot.length; bt++)
        if (pt.getUint8(ht++) !== Ot[bt]) return kt.c.Error("Not a babylon environment map"), null;
      let Lt, Rt = "";
      for (; Lt = pt.getUint8(ht++);) Rt += String.fromCharCode(Lt);
      let At = JSON.parse(Rt);
      return At = ft(At), At.binaryDataPosition = ht, At.specular && (At.specular.lodGenerationScale = At.specular.lodGenerationScale || .8), At
    }

    function ft(tt) {
      if (tt.version > 2) throw new Error(`Unsupported babylon environment map version "${tt.version}". Latest supported version is "2".`);
      return 2 === tt.version ? tt : tt = {
        ...tt,
        version: 2,
        imageType: Tt
      }
    }

    function Kt(tt, pt) {
      const ht = (pt = ft(pt)).specular;
      let Lt = Math.log2(pt.width);
      if (Lt = Math.round(Lt) + 1, ht.mipmaps.length !== 6 * Lt) throw new Error(`Unsupported specular mipmaps number "${ht.mipmaps.length}"`);
      const Rt = new Array(Lt);
      for (let At = 0; At < Lt; At++) {
        Rt[At] = new Array(6);
        for (let Lt = 0; Lt < 6; Lt++) {
          const bt = ht.mipmaps[6 * At + Lt];
          Rt[At][Lt] = new Uint8Array(tt.buffer, tt.byteOffset + pt.binaryDataPosition + bt.position, bt.length)
        }
      }
      return Rt
    }

    function it(tt, pt) {
      pt = ft(pt);
      const ht = new Array(6),
        Lt = pt.irradiance?.irradianceTexture;
      if (Lt) {
        if (6 !== Lt.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Lt.faces.length}"`);
        for (let Rt = 0; Rt < 6; Rt++) {
          const At = Lt.faces[Rt];
          ht[Rt] = new Uint8Array(tt.buffer, tt.byteOffset + pt.binaryDataPosition + At.position, At.length)
        }
      }
      return ht
    }

    function qt(tt, pt, ht) {
      const Lt = (ht = ft(ht)).specular;
      if (!Lt) return Promise.resolve([]);
      tt._lodGenerationScale = Lt.lodGenerationScale;
      const At = [],
        bt = Kt(pt, ht);
      At.push(It(tt, bt, ht.imageType));
      const Ut = ht.irradiance?.irradianceTexture;
      if (Ut) {
        const Lt = it(pt, ht);
        let bt = null;
        ht.irradiance?.irradianceTexture?.dominantDirection && (bt = Rt.s.FromArray(ht.irradiance.irradianceTexture.dominantDirection)), At.push(Qt(tt, Lt, Ut.size, ht.imageType, bt))
      }
      return Promise.all(At)
    }
    async function ot(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
      return await new Promise(((mt, Tt) => {
        if (ht) {
          const ht = pt.createTexture(null, !0, !0, null, 1, null, (tt => {
            Tt(tt)
          }), tt);
          Lt?.onEffectCreatedObservable.addOnce((Ut => {
            Ut.executeWhenCompiled((() => {
              Lt.externalTextureSamplerBinding = !0, Lt.onApply = Lt => {
                Lt._bindTexture("textureSampler", ht), Lt.setFloat2("scale", 1, pt._features.needsInvertingBitmap && tt instanceof ImageBitmap ? -1 : 1)
              }, pt.scenes.length && (pt.scenes[0].postProcessManager.directRender([Lt], et, !0, At, bt), pt.restoreDefaultFramebuffer(), ht.dispose(), URL.revokeObjectURL(Rt), mt())
            }))
          }))
        } else {
          if (pt._uploadImageToTexture(kt, tt, At, bt), Ut) {
            const ht = Gt[bt];
            ht && pt._uploadImageToTexture(ht._texture, tt, At, 0)
          }
          mt()
        }
      }))
    }
    async function It(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tt;
      const Lt = tt.Vr();
      tt.format = 5, tt.type = 0, tt.generateMipMaps = !0, tt._cachedAnisotropicFilteringLevel = null, Lt.updateTextureSamplingMode(3, tt), await Yt(tt, pt, !0, ht), tt.isReady = !0
    }
    async function Qt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Tt,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const At = tt.Vr(),
        bt = new Ut.d(At, 5),
        et = new Gt.c(At, bt);
      tt._irradianceTexture = et, et._dominantDirection = Rt, bt.isCube = !0, bt.format = 5, bt.type = 0, bt.generateMipMaps = !0, bt._cachedAnisotropicFilteringLevel = null, bt.generateMipMaps = !0, bt.width = ht, bt.height = ht, At.updateTextureSamplingMode(3, bt), await Yt(bt, [pt], !1, Lt), At.generateMipMapsForCubemap(bt), bt.isReady = !0
    }
    async function Yt(tt, pt, Rt) {
      let bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Tt;
      if (!(0, Lt.j)(tt.width)) throw new Error("Texture size must be a power of two");
      const kt = (0, At.ILog2)(tt.width) + 1,
        Ot = tt.Vr();
      let rt = !1,
        ft = !1,
        Kt = null,
        it = null,
        qt = null;
      const It = Ot.getCaps();
      It.textureLOD ? Ot._features.supportRenderAndCopyToLodForFloatTextures ? It.textureHalfFloatRender && It.textureHalfFloatLinearFiltering ? (rt = !0, tt.type = 2) : It.textureFloatRender && It.textureFloatLinearFiltering && (rt = !0, tt.type = 1) : rt = !1 : (rt = !1, ft = Rt);
      let Qt = 0;
      if (rt) Ot.isWebGPU ? (Qt = 1, await ht.e(708).then((() => ht(68555)))) : await ht.e(690).then((() => ht(68562))), Kt = new et.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Ot, !1, void 0, tt.type, void 0, null, !1, void 0, Qt), tt._isRGBD = !1, tt.invertY = !1, it = Ot.createRenderTargetCubeTexture(tt.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: tt.type,
        format: 5
      });
      else if (tt._isRGBD = !0, tt.invertY = !0, ft) {
        const pt = 3;
        qt = {};
        const ht = tt._lodGenerationScale,
          Lt = tt._lodGenerationOffset;
        for (let Rt = 0; Rt < pt; Rt++) {
          const At = (kt - 1) * ht + Lt,
            bt = Lt + (At - Lt) * (1 - Rt / (pt - 1)),
            et = Math.round(Math.min(Math.max(bt, 0), At)),
            mt = new Ut.d(Ot, 2);
          mt.isCube = !0, mt.invertY = !0, mt.generateMipMaps = !1, Ot.updateTextureSamplingMode(2, mt);
          const Tt = new Gt.c(null);
          switch (Tt._isCube = !0, Tt._texture = mt, qt[et] = Tt, Rt) {
            case 0:
              tt._lodTextureLow = Tt;
              break;
            case 1:
              tt._lodTextureMid = Tt;
              break;
            case 2:
              tt._lodTextureHigh = Tt
          }
        }
      }
      const Yt = [];
      for (let ht = 0; ht < pt.length; ht++)
        for (let Lt = 0; Lt < 6; Lt++) {
          const Rt = pt[ht][Lt],
            At = (0, mt.k)(Rt),
            Ut = new Blob([At], {
              type: bt
            }),
            Gt = URL.createObjectURL(Ut);
          let et;
          if (Ot._features.forceBitmapOverHTMLImageElement) et = Ot.createImageBitmap(Ut, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async pt => await ot(pt, Ot, rt, Kt, Gt, Lt, ht, ft, qt, it, tt)));
          else {
            const pt = new Image;
            pt.src = Gt, et = new Promise(((Rt, At) => {
              pt.onload = () => {
                ot(pt, Ot, rt, Kt, Gt, Lt, ht, ft, qt, it, tt).then((() => Rt())).catch((tt => {
                  At(tt)
                }))
              }, pt.onerror = tt => {
                At(tt)
              }
            }))
          }
          Yt.push(et)
        }
      if (await Promise.all(Yt), pt.length < kt) {
        let ht;
        const Lt = Math.pow(2, kt - 1 - pt.length),
          Rt = Lt * Lt * 4;
        switch (tt.type) {
          case 0:
            ht = new Uint8Array(Rt);
            break;
          case 2:
            ht = new Uint16Array(Rt);
            break;
          case 1:
            ht = new Float32Array(Rt)
        }
        for (let At = pt.length; At < kt; At++)
          for (let pt = 0; pt < 6; pt++) Ot._uploadArrayBufferViewToTexture(it?.texture || tt, ht, pt, At)
      }
      if (it) {
        const pt = tt._irradianceTexture;
        tt._irradianceTexture = null, Ot._releaseTexture(tt), it._swapAndDie(tt), tt._irradianceTexture = pt
      }
      Kt && Kt.dispose(), ft && (tt._lodTextureHigh && tt._lodTextureHigh._texture && (tt._lodTextureHigh._texture.isReady = !0), tt._lodTextureMid && tt._lodTextureMid._texture && (tt._lodTextureMid._texture.isReady = !0), tt._lodTextureLow && tt._lodTextureLow._texture && (tt._lodTextureLow._texture.isReady = !0))
    }

    function Bt(tt, pt) {
      const ht = (pt = ft(pt)).irradiance;
      if (!ht) return;
      const Lt = new bt.f;
      Rt.s.FromArrayToRef(ht.x, 0, Lt.x), Rt.s.FromArrayToRef(ht.y, 0, Lt.y), Rt.s.FromArrayToRef(ht.z, 0, Lt.z), Rt.s.FromArrayToRef(ht.xx, 0, Lt.xx), Rt.s.FromArrayToRef(ht.yy, 0, Lt.yy), Rt.s.FromArrayToRef(ht.zz, 0, Lt.zz), Rt.s.FromArrayToRef(ht.yz, 0, Lt.yz), Rt.s.FromArrayToRef(ht.zx, 0, Lt.zx), Rt.s.FromArrayToRef(ht.xy, 0, Lt.xy), tt._sphericalPolynomial = Lt
    }
    var Dt = ht(58e3);
    class Mt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, pt, ht, Lt, Rt) {
        if (Array.isArray(tt)) return;
        const At = rt(tt);
        if (At) {
          pt.width = At.width, pt.height = At.width;
          try {
            (0, Dt.c)(), Bt(pt, At), qt(pt, tt, At).then((() => {
              pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
            }), (tt => {
              Rt?.("Can not upload environment levels", tt)
            }))
          } catch (bt) {
            Rt?.("Can not upload environment file", bt)
          }
        } else Rt && Rt("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  58e3: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(57939),
      Rt = ht(44821);
    let At = !1;

    function bt() {
      At || (At = !0, Rt.c.prototype._sphericalPolynomialTargetSize = 0, Rt.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Rt.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Lt.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((tt => {
              this._texture._sphericalPolynomial = tt, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(tt) {
          this._texture && (this._texture._sphericalPolynomial = tt)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  57939: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et
    });
    var Lt = ht(41225),
      Rt = ht(41267),
      At = ht(44818),
      bt = ht(41232),
      Ut = ht(41329);
    class Gt {
      constructor(tt, pt, ht, Lt) {
        this.name = tt, this.worldAxisForNormal = pt, this.worldAxisForFileX = ht, this.worldAxisForFileY = Lt
      }
    }
    class et {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.bJ()?.Vr().flushFramebuffer();
        const pt = tt.getSize().width,
          ht = tt._sphericalPolynomialTargetSize,
          Lt = ht > 0 ? this._NearestPow2Floor(ht) : 0,
          Rt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          At = Lt > 0 && Lt < pt && Rt,
          bt = At ? Math.max(0, Math.round(Math.log2(pt / Lt))) : 0,
          Ut = At ? Math.max(1, Math.floor(pt / Math.pow(2, bt))) : pt,
          Gt = tt.readPixels(0, bt, void 0, !1),
          et = tt.readPixels(1, bt, void 0, !1);
        let kt, mt;
        tt.isRenderTarget ? (kt = tt.readPixels(3, bt, void 0, !1), mt = tt.readPixels(2, bt, void 0, !1)) : (kt = tt.readPixels(2, bt, void 0, !1), mt = tt.readPixels(3, bt, void 0, !1));
        const Tt = tt.readPixels(4, bt, void 0, !1),
          Ot = tt.readPixels(5, bt, void 0, !1),
          rt = tt.gammaSpace,
          ft = Lt > 0 && Lt < pt && !At;
        return new Promise((tt => {
          Promise.all([et, Gt, kt, mt, Tt, Ot]).then((ht => {
            let [Rt, At, bt, Gt, et, kt] = ht, mt = Ut;
            if (ft) {
              const tt = 4;
              Rt = this._DownsampleFace(Rt, pt, Lt, tt), At = this._DownsampleFace(At, pt, Lt, tt), bt = this._DownsampleFace(bt, pt, Lt, tt), Gt = this._DownsampleFace(Gt, pt, Lt, tt), et = this._DownsampleFace(et, pt, Lt, tt), kt = this._DownsampleFace(kt, pt, Lt, tt), mt = Lt
            }
            const Tt = {
              size: mt,
              right: At,
              left: Rt,
              up: bt,
              down: Gt,
              front: et,
              back: kt,
              format: 5,
              type: Rt instanceof Float32Array ? 1 : 0,
              gammaSpace: rt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(Tt))
          }))
        }))
      }
      static _AreaElement(tt, pt) {
        return Math.atan2(tt * pt, Math.sqrt(tt * tt + pt * pt + 1))
      }
      static _DownsampleFace(tt, pt, ht, Lt) {
        const Rt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          At = ht * ht * Lt,
          bt = new Float32Array(At),
          Ut = pt / ht,
          Gt = 1 / (Ut * Ut);
        for (let kt = 0; kt < ht; kt++) {
          const tt = Math.floor(kt * Ut),
            At = Math.floor((kt + 1) * Ut);
          for (let et = 0; et < ht; et++) {
            const mt = Math.floor(et * Ut),
              Tt = Math.floor((et + 1) * Ut),
              Ot = (kt * ht + et) * Lt;
            for (let ht = 0; ht < Lt; ht++) {
              let Ut = 0;
              for (let bt = tt; bt < At; bt++)
                for (let tt = mt; tt < Tt; tt++) Ut += Rt[(bt * pt + tt) * Lt + ht];
              bt[Ot + ht] = Ut * Gt
            }
          }
        }
        if (tt instanceof Float32Array) return bt;
        const et = new(0, tt.constructor)(At);
        for (let kt = 0; kt < At; kt++) et[kt] = bt[kt] + .5 | 0;
        return et
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = pt > 0 ? this._NearestPow2Floor(pt) : 0;
        if (ht > 0 && tt.size > ht) {
          const pt = 5 === tt.format ? 4 : 3,
            Lt = ["right", "left", "up", "down", "front", "back"],
            Rt = {};
          for (const At of Lt) Rt[At] = this._DownsampleFace(tt[At], tt.size, ht, pt);
          tt = {
            ...tt,
            ...Rt,
            size: ht
          }
        }
        const Lt = new At.b;
        let Gt = 0;
        const et = 2 / tt.size,
          kt = et,
          mt = .5 * et,
          Tt = mt - 1;
        for (let At = 0; At < 6; At++) {
          const pt = this._FileFaces[At],
            ht = tt[pt.name];
          let Ot = Tt;
          const rt = 5 === tt.format ? 4 : 3;
          for (let At = 0; At < tt.size; At++) {
            let ft = Tt;
            for (let kt = 0; kt < tt.size; kt++) {
              const Tt = pt.worldAxisForFileX.scale(ft).add(pt.worldAxisForFileY.scale(Ot)).add(pt.worldAxisForNormal);
              Tt.normalize();
              const Kt = this._AreaElement(ft - mt, Ot - mt) - this._AreaElement(ft - mt, Ot + mt) - this._AreaElement(ft + mt, Ot - mt) + this._AreaElement(ft + mt, Ot + mt);
              let it = ht[At * tt.size * rt + kt * rt + 0],
                qt = ht[At * tt.size * rt + kt * rt + 1],
                ot = ht[At * tt.size * rt + kt * rt + 2];
              isNaN(it) && (it = 0), isNaN(qt) && (qt = 0), isNaN(ot) && (ot = 0), 0 === tt.type && (it /= 255, qt /= 255, ot /= 255), tt.gammaSpace && (it = Math.pow((0, Rt.Clamp)(it), bt.i), qt = Math.pow((0, Rt.Clamp)(qt), bt.i), ot = Math.pow((0, Rt.Clamp)(ot), bt.i));
              const It = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(it, qt, ot);
                if (tt > It) {
                  const pt = It / tt;
                  it *= pt, qt *= pt, ot *= pt
                }
              } else it = (0, Rt.Clamp)(it, 0, It), qt = (0, Rt.Clamp)(qt, 0, It), ot = (0, Rt.Clamp)(ot, 0, It);
              const Qt = new Ut.c(it, qt, ot);
              Lt.addLight(Tt, Qt, Kt), Gt += Kt, ft += et
            }
            Ot += kt
          }
        }
        const Ot = 6 * (4 * Math.PI) / 6 / Gt;
        return Lt.scaleInPlace(Ot), Lt.convertIncidentRadianceToIrradiance(), Lt.convertIrradianceToLambertianRadiance(), At.f.FromHarmonics(Lt)
      }
    }
    et._FileFaces = [new Gt("right", new Lt.s(1, 0, 0), new Lt.s(0, 0, -1), new Lt.s(0, -1, 0)), new Gt("left", new Lt.s(-1, 0, 0), new Lt.s(0, 0, 1), new Lt.s(0, -1, 0)), new Gt("up", new Lt.s(0, 1, 0), new Lt.s(1, 0, 0), new Lt.s(0, 0, 1)), new Gt("down", new Lt.s(0, -1, 0), new Lt.s(1, 0, 0), new Lt.s(0, 0, -1)), new Gt("front", new Lt.s(0, 0, 1), new Lt.s(1, 0, 0), new Lt.s(0, -1, 0)), new Gt("back", new Lt.s(0, 0, -1), new Lt.s(-1, 0, 0), new Lt.s(0, -1, 0))], et.MAX_HDRI_VALUE = 4096, et.PRESERVE_CLAMPED_COLORS = !1
  },
  57980: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(57969),
      Rt = ht(57983);
    class At {
      static ExpandRGBDTexture(tt) {
        const pt = tt._texture;
        if (!pt || !tt.isRGBD) return;
        const Rt = pt.Vr(),
          At = Rt.getCaps(),
          bt = pt.isReady;
        let Ut = !1;
        At.textureHalfFloatRender && At.textureHalfFloatLinearFiltering ? (Ut = !0, pt.type = 2) : At.textureFloatRender && At.textureFloatLinearFiltering && (Ut = !0, pt.type = 1), Ut && (pt.isReady = !1, pt._isRGBD = !1, pt.invertY = !1);
        const Gt = async () => {
          const At = Rt.isWebGPU,
            bt = At ? 1 : 0;
          pt.isReady = !1, At ? await ht.e(708).then((() => ht(68555))) : await ht.e(690).then((() => ht(68562)));
          const Ut = new Lt.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Rt, !1, void 0, pt.type, void 0, null, !1, void 0, bt);
          Ut.externalTextureSamplerBinding = !0;
          const Gt = Rt.createRenderTargetTexture(pt.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: pt.samplingMode,
            type: pt.type,
            format: 5
          });
          Ut.onEffectCreatedObservable.addOnce((ht => {
            ht.executeWhenCompiled((() => {
              Ut.onApply = tt => {
                tt._bindTexture("textureSampler", pt), tt.setFloat2("scale", 1, 1)
              }, tt.bJ()?.postProcessManager.directRender([Ut], Gt, !0), Rt.restoreDefaultFramebuffer(), Rt._releaseTexture(pt), Ut && Ut.dispose(), Gt._swapAndDie(pt), pt.isReady = !0
            }))
          }))
        };
        Ut && (bt ? Gt() : tt.onLoadObservable.addOnce(Gt))
      }
      static async EncodeTextureToRGBD(tt, pt) {
        let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return pt.Vr().isWebGPU ? await ht.e(709).then((() => ht(68580))) : await ht.e(691).then((() => ht(68572))), await (0, Rt.d)("rgbdEncode", tt, pt, Lt, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);