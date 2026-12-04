export const id = 660;
export const ids = [660];
export const modules = {
  56703: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _ENVTextureLoader: () => cs
    });
    var Ps = qs(43453),
      as = qs(40067),
      Ys = qs(40101),
      bs = qs(43523),
      gs = qs(43358),
      vs = qs(43527),
      Fs = (qs(43633), qs(56709)),
      zs = qs(41789),
      Xs = (qs(56721), qs(56747), qs(43604));
    const ds = "image/png",
      os = [134, 22, 135, 150, 246, 214, 150, 54];

    function Bs(ss) {
      const Ms = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let qs = 0;
      for (let bs = 0; bs < os.length; bs++)
        if (Ms.getUint8(qs++) !== os[bs]) return zs.e.Error("Not a babylon environment map"), null;
      let Ps, as = "";
      for (; Ps = Ms.getUint8(qs++);) as += String.fromCharCode(Ps);
      let Ys = JSON.parse(as);
      return Ys = Os(Ys), Ys.binaryDataPosition = qs, Ys.specular && (Ys.specular.lodGenerationScale = Ys.specular.lodGenerationScale || .8), Ys
    }

    function Os(ss) {
      if (ss.version > 2) throw new Error(`Unsupported babylon environment map version "${ss.version}". Latest supported version is "2".`);
      return 2 === ss.version ? ss : ss = {
        ...ss,
        version: 2,
        imageType: ds
      }
    }

    function is(ss, Ms) {
      const qs = (Ms = Os(Ms)).specular;
      let Ps = Math.log2(Ms.width);
      if (Ps = Math.round(Ps) + 1, qs.mipmaps.length !== 6 * Ps) throw new Error(`Unsupported specular mipmaps number "${qs.mipmaps.length}"`);
      const as = new Array(Ps);
      for (let Ys = 0; Ys < Ps; Ys++) {
        as[Ys] = new Array(6);
        for (let Ps = 0; Ps < 6; Ps++) {
          const bs = qs.mipmaps[6 * Ys + Ps];
          as[Ys][Ps] = new Uint8Array(ss.buffer, ss.byteOffset + Ms.binaryDataPosition + bs.position, bs.length)
        }
      }
      return as
    }

    function Ds(ss, Ms) {
      Ms = Os(Ms);
      const qs = new Array(6),
        Ps = Ms.irradiance?.irradianceTexture;
      if (Ps) {
        if (6 !== Ps.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Ps.faces.length}"`);
        for (let as = 0; as < 6; as++) {
          const Ys = Ps.faces[as];
          qs[as] = new Uint8Array(ss.buffer, ss.byteOffset + Ms.binaryDataPosition + Ys.position, Ys.length)
        }
      }
      return qs
    }

    function ts(ss, Ms, qs) {
      const Ps = (qs = Os(qs)).specular;
      if (!Ps) return Promise.resolve([]);
      ss._lodGenerationScale = Ps.lodGenerationScale;
      const Ys = [],
        bs = is(Ms, qs);
      Ys.push(Zs(ss, bs, qs.imageType));
      const gs = qs.irradiance?.irradianceTexture;
      if (gs) {
        const Ps = Ds(Ms, qs);
        let bs = null;
        qs.irradiance?.irradianceTexture?.dominantDirection && (bs = as.l.FromArray(qs.irradiance.irradianceTexture.dominantDirection)), Ys.push(Us(ss, Ps, gs.size, qs.imageType, bs))
      }
      return Promise.all(Ys)
    }
    async function Gs(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
      return await new Promise(((Xs, ds) => {
        if (qs) {
          const qs = Ms.createTexture(null, !0, !0, null, 1, null, (ss => {
            ds(ss)
          }), ss);
          Ps?.onEffectCreatedObservable.addOnce((gs => {
            gs.executeWhenCompiled((() => {
              Ps.externalTextureSamplerBinding = !0, Ps.onApply = Ps => {
                Ps._bindTexture("textureSampler", qs), Ps.setFloat2("scale", 1, Ms._features.needsInvertingBitmap && ss instanceof ImageBitmap ? -1 : 1)
              }, Ms.scenes.length && (Ms.scenes[0].postProcessManager.directRender([Ps], Fs, !0, Ys, bs), Ms.restoreDefaultFramebuffer(), qs.dispose(), URL.revokeObjectURL(as), Xs())
            }))
          }))
        } else {
          if (Ms._uploadImageToTexture(zs, ss, Ys, bs), gs) {
            const qs = vs[bs];
            qs && Ms._uploadImageToTexture(qs._texture, ss, Ys, 0)
          }
          Xs()
        }
      }))
    }
    async function Zs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds;
      const Ps = ss.hB();
      ss.format = 5, ss.type = 0, ss.generateMipMaps = !0, ss._cachedAnisotropicFilteringLevel = null, Ps.updateTextureSamplingMode(3, ss), await Qs(ss, Ms, !0, qs), ss.isReady = !0
    }
    async function Us(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ds,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Ys = ss.hB(),
        bs = new gs.e(Ys, 5),
        Fs = new vs.d(Ys, bs);
      ss._irradianceTexture = Fs, Fs._dominantDirection = as, bs.isCube = !0, bs.format = 5, bs.type = 0, bs.generateMipMaps = !0, bs._cachedAnisotropicFilteringLevel = null, bs.generateMipMaps = !0, bs.width = qs, bs.height = qs, Ys.updateTextureSamplingMode(3, bs), await Qs(bs, [Ms], !1, Ps), Ys.generateMipMapsForCubemap(bs), bs.isReady = !0
    }
    async function Qs(ss, Ms, as) {
      let bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ds;
      if (!(0, Ps.f)(ss.width)) throw new Error("Texture size must be a power of two");
      const zs = (0, Ys.ILog2)(ss.width) + 1,
        os = ss.hB();
      let Bs = !1,
        Os = !1,
        is = null,
        Ds = null,
        ts = null;
      const Zs = os.getCaps();
      Zs.textureLOD ? os._features.supportRenderAndCopyToLodForFloatTextures ? Zs.textureHalfFloatRender && Zs.textureHalfFloatLinearFiltering ? (Bs = !0, ss.type = 2) : Zs.textureFloatRender && Zs.textureFloatLinearFiltering && (Bs = !0, ss.type = 1) : Bs = !1 : (Bs = !1, Os = as);
      let Us = 0;
      if (Bs) os.isWebGPU ? (Us = 1, await qs.e(694).then((() => qs(67423)))) : await qs.e(676).then((() => qs(67425))), is = new Fs.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, os, !1, void 0, ss.type, void 0, null, !1, void 0, Us), ss._isRGBD = !1, ss.invertY = !1, Ds = os.createRenderTargetCubeTexture(ss.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ss.type,
        format: 5
      });
      else if (ss._isRGBD = !0, ss.invertY = !0, Os) {
        const Ms = 3;
        ts = {};
        const qs = ss._lodGenerationScale,
          Ps = ss._lodGenerationOffset;
        for (let as = 0; as < Ms; as++) {
          const Ys = (zs - 1) * qs + Ps,
            bs = Ps + (Ys - Ps) * (1 - as / (Ms - 1)),
            Fs = Math.round(Math.min(Math.max(bs, 0), Ys)),
            Xs = new gs.e(os, 2);
          Xs.isCube = !0, Xs.invertY = !0, Xs.generateMipMaps = !1, os.updateTextureSamplingMode(2, Xs);
          const ds = new vs.d(null);
          switch (ds._isCube = !0, ds._texture = Xs, ts[Fs] = ds, as) {
            case 0:
              ss._lodTextureLow = ds;
              break;
            case 1:
              ss._lodTextureMid = ds;
              break;
            case 2:
              ss._lodTextureHigh = ds
          }
        }
      }
      const Qs = [];
      for (let qs = 0; qs < Ms.length; qs++)
        for (let Ps = 0; Ps < 6; Ps++) {
          const as = Ms[qs][Ps],
            Ys = (0, Xs.i)(as),
            gs = new Blob([Ys], {
              type: bs
            }),
            vs = URL.createObjectURL(gs);
          let Fs;
          if (os._features.forceBitmapOverHTMLImageElement) Fs = os.createImageBitmap(gs, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Ms => await Gs(Ms, os, Bs, is, vs, Ps, qs, Os, ts, Ds, ss)));
          else {
            const Ms = new Image;
            Ms.src = vs, Fs = new Promise(((as, Ys) => {
              Ms.onload = () => {
                Gs(Ms, os, Bs, is, vs, Ps, qs, Os, ts, Ds, ss).then((() => as())).catch((ss => {
                  Ys(ss)
                }))
              }, Ms.onerror = ss => {
                Ys(ss)
              }
            }))
          }
          Qs.push(Fs)
        }
      if (await Promise.all(Qs), Ms.length < zs) {
        let qs;
        const Ps = Math.pow(2, zs - 1 - Ms.length),
          as = Ps * Ps * 4;
        switch (ss.type) {
          case 0:
            qs = new Uint8Array(as);
            break;
          case 2:
            qs = new Uint16Array(as);
            break;
          case 1:
            qs = new Float32Array(as)
        }
        for (let Ys = Ms.length; Ys < zs; Ys++)
          for (let Ms = 0; Ms < 6; Ms++) os._uploadArrayBufferViewToTexture(Ds?.texture || ss, qs, Ms, Ys)
      }
      if (Ds) {
        const Ms = ss._irradianceTexture;
        ss._irradianceTexture = null, os._releaseTexture(ss), Ds._swapAndDie(ss), ss._irradianceTexture = Ms
      }
      is && is.dispose(), Os && (ss._lodTextureHigh && ss._lodTextureHigh._texture && (ss._lodTextureHigh._texture.isReady = !0), ss._lodTextureMid && ss._lodTextureMid._texture && (ss._lodTextureMid._texture.isReady = !0), ss._lodTextureLow && ss._lodTextureLow._texture && (ss._lodTextureLow._texture.isReady = !0))
    }

    function Ws(ss, Ms) {
      const qs = (Ms = Os(Ms)).irradiance;
      if (!qs) return;
      const Ps = new bs.g;
      as.l.FromArrayToRef(qs.x, 0, Ps.x), as.l.FromArrayToRef(qs.y, 0, Ps.y), as.l.FromArrayToRef(qs.z, 0, Ps.z), as.l.FromArrayToRef(qs.xx, 0, Ps.xx), as.l.FromArrayToRef(qs.yy, 0, Ps.yy), as.l.FromArrayToRef(qs.zz, 0, Ps.zz), as.l.FromArrayToRef(qs.yz, 0, Ps.yz), as.l.FromArrayToRef(qs.zx, 0, Ps.zx), as.l.FromArrayToRef(qs.xy, 0, Ps.xy), ss._sphericalPolynomial = Ps
    }
    var Es = qs(56751);
    class cs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Ms, qs, Ps, as) {
        if (Array.isArray(ss)) return;
        const Ys = Bs(ss);
        if (Ys) {
          Ms.width = Ys.width, Ms.height = Ys.width;
          try {
            (0, Es.c)(), Ws(Ms, Ys), ts(Ms, ss, Ys).then((() => {
              Ms.isReady = !0, Ms.onLoadedObservable.notifyObservers(Ms), Ms.onLoadedObservable.clear(), Ps && Ps()
            }), (ss => {
              as?.("Can not upload environment levels", ss)
            }))
          } catch (bs) {
            as?.("Can not upload environment file", bs)
          }
        } else as && as("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56751: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(56677),
      as = qs(43527);
    let Ys = !1;

    function bs() {
      Ys || (Ys = !0, as.d.prototype._sphericalPolynomialTargetSize = 0, as.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(as.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ps.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
              this._texture._sphericalPolynomial = ss, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(ss) {
          this._texture && (this._texture._sphericalPolynomial = ss)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  56677: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(43523),
      bs = qs(40076),
      gs = qs(40196);
    class vs {
      constructor(ss, Ms, qs, Ps) {
        this.name = ss, this.worldAxisForNormal = Ms, this.worldAxisForFileX = qs, this.worldAxisForFileY = Ps
      }
    }
    class Fs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.kN()?.hB().flushFramebuffer();
        const Ms = ss.getSize().width,
          qs = ss._sphericalPolynomialTargetSize,
          Ps = qs > 0 ? this._NearestPow2Floor(qs) : 0,
          as = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Ys = Ps > 0 && Ps < Ms && as,
          bs = Ys ? Math.max(0, Math.round(Math.log2(Ms / Ps))) : 0,
          gs = Ys ? Math.max(1, Math.floor(Ms / Math.pow(2, bs))) : Ms,
          vs = ss.readPixels(0, bs, void 0, !1),
          Fs = ss.readPixels(1, bs, void 0, !1);
        let zs, Xs;
        ss.isRenderTarget ? (zs = ss.readPixels(3, bs, void 0, !1), Xs = ss.readPixels(2, bs, void 0, !1)) : (zs = ss.readPixels(2, bs, void 0, !1), Xs = ss.readPixels(3, bs, void 0, !1));
        const ds = ss.readPixels(4, bs, void 0, !1),
          os = ss.readPixels(5, bs, void 0, !1),
          Bs = ss.gammaSpace,
          Os = Ps > 0 && Ps < Ms && !Ys;
        return new Promise((ss => {
          Promise.all([Fs, vs, zs, Xs, ds, os]).then((qs => {
            let [as, Ys, bs, vs, Fs, zs] = qs, Xs = gs;
            if (Os) {
              const ss = 4;
              as = this._DownsampleFace(as, Ms, Ps, ss), Ys = this._DownsampleFace(Ys, Ms, Ps, ss), bs = this._DownsampleFace(bs, Ms, Ps, ss), vs = this._DownsampleFace(vs, Ms, Ps, ss), Fs = this._DownsampleFace(Fs, Ms, Ps, ss), zs = this._DownsampleFace(zs, Ms, Ps, ss), Xs = Ps
            }
            const ds = {
              size: Xs,
              right: Ys,
              left: as,
              up: bs,
              down: vs,
              front: Fs,
              back: zs,
              format: 5,
              type: as instanceof Float32Array ? 1 : 0,
              gammaSpace: Bs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(ds))
          }))
        }))
      }
      static _AreaElement(ss, Ms) {
        return Math.atan2(ss * Ms, Math.sqrt(ss * ss + Ms * Ms + 1))
      }
      static _DownsampleFace(ss, Ms, qs, Ps) {
        const as = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Ys = qs * qs * Ps,
          bs = new Float32Array(Ys),
          gs = Ms / qs,
          vs = 1 / (gs * gs);
        for (let zs = 0; zs < qs; zs++) {
          const ss = Math.floor(zs * gs),
            Ys = Math.floor((zs + 1) * gs);
          for (let Fs = 0; Fs < qs; Fs++) {
            const Xs = Math.floor(Fs * gs),
              ds = Math.floor((Fs + 1) * gs),
              os = (zs * qs + Fs) * Ps;
            for (let qs = 0; qs < Ps; qs++) {
              let gs = 0;
              for (let bs = ss; bs < Ys; bs++)
                for (let ss = Xs; ss < ds; ss++) gs += as[(bs * Ms + ss) * Ps + qs];
              bs[os + qs] = gs * vs
            }
          }
        }
        if (ss instanceof Float32Array) return bs;
        const Fs = new(0, ss.constructor)(Ys);
        for (let zs = 0; zs < Ys; zs++) Fs[zs] = bs[zs] + .5 | 0;
        return Fs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = Ms > 0 ? this._NearestPow2Floor(Ms) : 0;
        if (qs > 0 && ss.size > qs) {
          const Ms = 5 === ss.format ? 4 : 3,
            Ps = ["right", "left", "up", "down", "front", "back"],
            as = {};
          for (const Ys of Ps) as[Ys] = this._DownsampleFace(ss[Ys], ss.size, qs, Ms);
          ss = {
            ...ss,
            ...as,
            size: qs
          }
        }
        const Ps = new Ys.d;
        let vs = 0;
        const Fs = 2 / ss.size,
          zs = Fs,
          Xs = .5 * Fs,
          ds = Xs - 1;
        for (let Ys = 0; Ys < 6; Ys++) {
          const Ms = this._FileFaces[Ys],
            qs = ss[Ms.name];
          let os = ds;
          const Bs = 5 === ss.format ? 4 : 3;
          for (let Ys = 0; Ys < ss.size; Ys++) {
            let Os = ds;
            for (let zs = 0; zs < ss.size; zs++) {
              const ds = Ms.worldAxisForFileX.scale(Os).add(Ms.worldAxisForFileY.scale(os)).add(Ms.worldAxisForNormal);
              ds.normalize();
              const is = this._AreaElement(Os - Xs, os - Xs) - this._AreaElement(Os - Xs, os + Xs) - this._AreaElement(Os + Xs, os - Xs) + this._AreaElement(Os + Xs, os + Xs);
              let Ds = qs[Ys * ss.size * Bs + zs * Bs + 0],
                ts = qs[Ys * ss.size * Bs + zs * Bs + 1],
                Gs = qs[Ys * ss.size * Bs + zs * Bs + 2];
              isNaN(Ds) && (Ds = 0), isNaN(ts) && (ts = 0), isNaN(Gs) && (Gs = 0), 0 === ss.type && (Ds /= 255, ts /= 255, Gs /= 255), ss.gammaSpace && (Ds = Math.pow((0, as.Clamp)(Ds), bs.i), ts = Math.pow((0, as.Clamp)(ts), bs.i), Gs = Math.pow((0, as.Clamp)(Gs), bs.i));
              const Zs = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ds, ts, Gs);
                if (ss > Zs) {
                  const Ms = Zs / ss;
                  Ds *= Ms, ts *= Ms, Gs *= Ms
                }
              } else Ds = (0, as.Clamp)(Ds, 0, Zs), ts = (0, as.Clamp)(ts, 0, Zs), Gs = (0, as.Clamp)(Gs, 0, Zs);
              const Us = new gs.c(Ds, ts, Gs);
              Ps.addLight(ds, Us, is), vs += is, Os += Fs
            }
            os += zs
          }
        }
        const os = 6 * (4 * Math.PI) / 6 / vs;
        return Ps.scaleInPlace(os), Ps.convertIncidentRadianceToIrradiance(), Ps.convertIrradianceToLambertianRadiance(), Ys.g.FromHarmonics(Ps)
      }
    }
    Fs._FileFaces = [new vs("right", new Ps.l(1, 0, 0), new Ps.l(0, 0, -1), new Ps.l(0, -1, 0)), new vs("left", new Ps.l(-1, 0, 0), new Ps.l(0, 0, 1), new Ps.l(0, -1, 0)), new vs("up", new Ps.l(0, 1, 0), new Ps.l(1, 0, 0), new Ps.l(0, 0, 1)), new vs("down", new Ps.l(0, -1, 0), new Ps.l(1, 0, 0), new Ps.l(0, 0, -1)), new vs("front", new Ps.l(0, 0, 1), new Ps.l(1, 0, 0), new Ps.l(0, -1, 0)), new vs("back", new Ps.l(0, 0, -1), new Ps.l(-1, 0, 0), new Ps.l(0, -1, 0))], Fs.MAX_HDRI_VALUE = 4096, Fs.PRESERVE_CLAMPED_COLORS = !1
  },
  56721: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(56709),
      as = qs(56727);
    class Ys {
      static ExpandRGBDTexture(ss) {
        const Ms = ss._texture;
        if (!Ms || !ss.isRGBD) return;
        const as = Ms.hB(),
          Ys = as.getCaps(),
          bs = Ms.isReady;
        let gs = !1;
        Ys.textureHalfFloatRender && Ys.textureHalfFloatLinearFiltering ? (gs = !0, Ms.type = 2) : Ys.textureFloatRender && Ys.textureFloatLinearFiltering && (gs = !0, Ms.type = 1), gs && (Ms.isReady = !1, Ms._isRGBD = !1, Ms.invertY = !1);
        const vs = async () => {
          const Ys = as.isWebGPU,
            bs = Ys ? 1 : 0;
          Ms.isReady = !1, Ys ? await qs.e(694).then((() => qs(67423))) : await qs.e(676).then((() => qs(67425)));
          const gs = new Ps.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, as, !1, void 0, Ms.type, void 0, null, !1, void 0, bs);
          gs.externalTextureSamplerBinding = !0;
          const vs = as.createRenderTargetTexture(Ms.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Ms.samplingMode,
            type: Ms.type,
            format: 5
          });
          gs.onEffectCreatedObservable.addOnce((qs => {
            qs.executeWhenCompiled((() => {
              gs.onApply = ss => {
                ss._bindTexture("textureSampler", Ms), ss.setFloat2("scale", 1, 1)
              }, ss.kN()?.postProcessManager.directRender([gs], vs, !0), as.restoreDefaultFramebuffer(), as._releaseTexture(Ms), gs && gs.dispose(), vs._swapAndDie(Ms), Ms.isReady = !0
            }))
          }))
        };
        gs && (bs ? vs() : ss.onLoadObservable.addOnce(vs))
      }
      static async EncodeTextureToRGBD(ss, Ms) {
        let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Ms.hB().isWebGPU ? await qs.e(695).then((() => qs(67435))) : await qs.e(677).then((() => qs(67429))), await (0, as.d)("rgbdEncode", ss, Ms, Ps, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);