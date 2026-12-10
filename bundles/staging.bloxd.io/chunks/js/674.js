export const id = 674;
export const ids = [674];
export const modules = {
  57683: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _ENVTextureLoader: () => Fs
    });
    var us = Gs(44436),
      ns = Gs(41092),
      cs = Gs(41124),
      Es = Gs(44502),
      Ks = Gs(44356),
      bs = Gs(44504),
      os = (Gs(44595), Gs(57691)),
      Zs = Gs(42727),
      Us = (Gs(57698), Gs(57724), Gs(44572));
    const Ps = "image/png",
      xs = [134, 22, 135, 150, 246, 214, 150, 54];

    function qs(ss) {
      const ws = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let Gs = 0;
      for (let Es = 0; Es < xs.length; Es++)
        if (ws.getUint8(Gs++) !== xs[Es]) return Zs.c.Error("Not a babylon environment map"), null;
      let us, ns = "";
      for (; us = ws.getUint8(Gs++);) ns += String.fromCharCode(us);
      let cs = JSON.parse(ns);
      return cs = ks(cs), cs.binaryDataPosition = Gs, cs.specular && (cs.specular.lodGenerationScale = cs.specular.lodGenerationScale || .8), cs
    }

    function ks(ss) {
      if (ss.version > 2) throw new Error(`Unsupported babylon environment map version "${ss.version}". Latest supported version is "2".`);
      return 2 === ss.version ? ss : ss = {
        ...ss,
        version: 2,
        imageType: Ps
      }
    }

    function Qs(ss, ws) {
      const Gs = (ws = ks(ws)).specular;
      let us = Math.log2(ws.width);
      if (us = Math.round(us) + 1, Gs.mipmaps.length !== 6 * us) throw new Error(`Unsupported specular mipmaps number "${Gs.mipmaps.length}"`);
      const ns = new Array(us);
      for (let cs = 0; cs < us; cs++) {
        ns[cs] = new Array(6);
        for (let us = 0; us < 6; us++) {
          const Es = Gs.mipmaps[6 * cs + us];
          ns[cs][us] = new Uint8Array(ss.buffer, ss.byteOffset + ws.binaryDataPosition + Es.position, Es.length)
        }
      }
      return ns
    }

    function Ms(ss, ws) {
      ws = ks(ws);
      const Gs = new Array(6),
        us = ws.irradiance?.irradianceTexture;
      if (us) {
        if (6 !== us.faces.length) throw new Error(`Incorrect irradiance texture faces number "${us.faces.length}"`);
        for (let ns = 0; ns < 6; ns++) {
          const cs = us.faces[ns];
          Gs[ns] = new Uint8Array(ss.buffer, ss.byteOffset + ws.binaryDataPosition + cs.position, cs.length)
        }
      }
      return Gs
    }

    function ls(ss, ws, Gs) {
      const us = (Gs = ks(Gs)).specular;
      if (!us) return Promise.resolve([]);
      ss._lodGenerationScale = us.lodGenerationScale;
      const cs = [],
        Es = Qs(ws, Gs);
      cs.push(ms(ss, Es, Gs.imageType));
      const Ks = Gs.irradiance?.irradianceTexture;
      if (Ks) {
        const us = Ms(ws, Gs);
        let Es = null;
        Gs.irradiance?.irradianceTexture?.dominantDirection && (Es = ns.o.FromArray(Gs.irradiance.irradianceTexture.dominantDirection)), cs.push(gs(ss, us, Ks.size, Gs.imageType, Es))
      }
      return Promise.all(cs)
    }
    async function Cs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
      return await new Promise(((Us, Ps) => {
        if (Gs) {
          const Gs = ws.createTexture(null, !0, !0, null, 1, null, (ss => {
            Ps(ss)
          }), ss);
          us?.onEffectCreatedObservable.addOnce((Ks => {
            Ks.executeWhenCompiled((() => {
              us.externalTextureSamplerBinding = !0, us.onApply = us => {
                us._bindTexture("textureSampler", Gs), us.setFloat2("scale", 1, ws._features.needsInvertingBitmap && ss instanceof ImageBitmap ? -1 : 1)
              }, ws.scenes.length && (ws.scenes[0].postProcessManager.directRender([us], os, !0, cs, Es), ws.restoreDefaultFramebuffer(), Gs.dispose(), URL.revokeObjectURL(ns), Us())
            }))
          }))
        } else {
          if (ws._uploadImageToTexture(Zs, ss, cs, Es), Ks) {
            const Gs = bs[Es];
            Gs && ws._uploadImageToTexture(Gs._texture, ss, cs, 0)
          }
          Us()
        }
      }))
    }
    async function ms(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps;
      const us = ss.NP();
      ss.format = 5, ss.type = 0, ss.generateMipMaps = !0, ss._cachedAnisotropicFilteringLevel = null, us.updateTextureSamplingMode(3, ss), await rs(ss, ws, !0, Gs), ss.isReady = !0
    }
    async function gs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ps,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const cs = ss.NP(),
        Es = new Ks.d(cs, 5),
        os = new bs.d(cs, Es);
      ss._irradianceTexture = os, os._dominantDirection = ns, Es.isCube = !0, Es.format = 5, Es.type = 0, Es.generateMipMaps = !0, Es._cachedAnisotropicFilteringLevel = null, Es.generateMipMaps = !0, Es.width = Gs, Es.height = Gs, cs.updateTextureSamplingMode(3, Es), await rs(Es, [ws], !1, us), cs.generateMipMapsForCubemap(Es), Es.isReady = !0
    }
    async function rs(ss, ws, ns) {
      let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ps;
      if (!(0, us.h)(ss.width)) throw new Error("Texture size must be a power of two");
      const Zs = (0, cs.ILog2)(ss.width) + 1,
        xs = ss.NP();
      let qs = !1,
        ks = !1,
        Qs = null,
        Ms = null,
        ls = null;
      const ms = xs.getCaps();
      ms.textureLOD ? xs._features.supportRenderAndCopyToLodForFloatTextures ? ms.textureHalfFloatRender && ms.textureHalfFloatLinearFiltering ? (qs = !0, ss.type = 2) : ms.textureFloatRender && ms.textureFloatLinearFiltering && (qs = !0, ss.type = 1) : qs = !1 : (qs = !1, ks = ns);
      let gs = 0;
      if (qs) xs.isWebGPU ? (gs = 1, await Gs.e(708).then((() => Gs(68362)))) : await Gs.e(690).then((() => Gs(68367))), Qs = new os.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, xs, !1, void 0, ss.type, void 0, null, !1, void 0, gs), ss._isRGBD = !1, ss.invertY = !1, Ms = xs.createRenderTargetCubeTexture(ss.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ss.type,
        format: 5
      });
      else if (ss._isRGBD = !0, ss.invertY = !0, ks) {
        const ws = 3;
        ls = {};
        const Gs = ss._lodGenerationScale,
          us = ss._lodGenerationOffset;
        for (let ns = 0; ns < ws; ns++) {
          const cs = (Zs - 1) * Gs + us,
            Es = us + (cs - us) * (1 - ns / (ws - 1)),
            os = Math.round(Math.min(Math.max(Es, 0), cs)),
            Us = new Ks.d(xs, 2);
          Us.isCube = !0, Us.invertY = !0, Us.generateMipMaps = !1, xs.updateTextureSamplingMode(2, Us);
          const Ps = new bs.d(null);
          switch (Ps._isCube = !0, Ps._texture = Us, ls[os] = Ps, ns) {
            case 0:
              ss._lodTextureLow = Ps;
              break;
            case 1:
              ss._lodTextureMid = Ps;
              break;
            case 2:
              ss._lodTextureHigh = Ps
          }
        }
      }
      const rs = [];
      for (let Gs = 0; Gs < ws.length; Gs++)
        for (let us = 0; us < 6; us++) {
          const ns = ws[Gs][us],
            cs = (0, Us.i)(ns),
            Ks = new Blob([cs], {
              type: Es
            }),
            bs = URL.createObjectURL(Ks);
          let os;
          if (xs._features.forceBitmapOverHTMLImageElement) os = xs.createImageBitmap(Ks, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async ws => await Cs(ws, xs, qs, Qs, bs, us, Gs, ks, ls, Ms, ss)));
          else {
            const ws = new Image;
            ws.src = bs, os = new Promise(((ns, cs) => {
              ws.onload = () => {
                Cs(ws, xs, qs, Qs, bs, us, Gs, ks, ls, Ms, ss).then((() => ns())).catch((ss => {
                  cs(ss)
                }))
              }, ws.onerror = ss => {
                cs(ss)
              }
            }))
          }
          rs.push(os)
        }
      if (await Promise.all(rs), ws.length < Zs) {
        let Gs;
        const us = Math.pow(2, Zs - 1 - ws.length),
          ns = us * us * 4;
        switch (ss.type) {
          case 0:
            Gs = new Uint8Array(ns);
            break;
          case 2:
            Gs = new Uint16Array(ns);
            break;
          case 1:
            Gs = new Float32Array(ns)
        }
        for (let cs = ws.length; cs < Zs; cs++)
          for (let ws = 0; ws < 6; ws++) xs._uploadArrayBufferViewToTexture(Ms?.texture || ss, Gs, ws, cs)
      }
      if (Ms) {
        const ws = ss._irradianceTexture;
        ss._irradianceTexture = null, xs._releaseTexture(ss), Ms._swapAndDie(ss), ss._irradianceTexture = ws
      }
      Qs && Qs.dispose(), ks && (ss._lodTextureHigh && ss._lodTextureHigh._texture && (ss._lodTextureHigh._texture.isReady = !0), ss._lodTextureMid && ss._lodTextureMid._texture && (ss._lodTextureMid._texture.isReady = !0), ss._lodTextureLow && ss._lodTextureLow._texture && (ss._lodTextureLow._texture.isReady = !0))
    }

    function Ds(ss, ws) {
      const Gs = (ws = ks(ws)).irradiance;
      if (!Gs) return;
      const us = new Es.e;
      ns.o.FromArrayToRef(Gs.x, 0, us.x), ns.o.FromArrayToRef(Gs.y, 0, us.y), ns.o.FromArrayToRef(Gs.z, 0, us.z), ns.o.FromArrayToRef(Gs.xx, 0, us.xx), ns.o.FromArrayToRef(Gs.yy, 0, us.yy), ns.o.FromArrayToRef(Gs.zz, 0, us.zz), ns.o.FromArrayToRef(Gs.yz, 0, us.yz), ns.o.FromArrayToRef(Gs.zx, 0, us.zx), ns.o.FromArrayToRef(Gs.xy, 0, us.xy), ss._sphericalPolynomial = us
    }
    var ys = Gs(57728);
    class Fs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, ws, Gs, us, ns) {
        if (Array.isArray(ss)) return;
        const cs = qs(ss);
        if (cs) {
          ws.width = cs.width, ws.height = cs.width;
          try {
            (0, ys.b)(), Ds(ws, cs), ls(ws, ss, cs).then((() => {
              ws.isReady = !0, ws.onLoadedObservable.notifyObservers(ws), ws.onLoadedObservable.clear(), us && us()
            }), (ss => {
              ns?.("Can not upload environment levels", ss)
            }))
          } catch (Es) {
            ns?.("Can not upload environment file", Es)
          }
        } else ns && ns("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  57728: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(57658),
      ns = Gs(44504);
    let cs = !1;

    function Es() {
      cs || (cs = !0, ns.d.prototype._sphericalPolynomialTargetSize = 0, ns.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(ns.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = us.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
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
  57658: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(44502),
      Es = Gs(41096),
      Ks = Gs(41193);
    class bs {
      constructor(ss, ws, Gs, us) {
        this.name = ss, this.worldAxisForNormal = ws, this.worldAxisForFileX = Gs, this.worldAxisForFileY = us
      }
    }
    class os {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.RY()?.NP().flushFramebuffer();
        const ws = ss.getSize().width,
          Gs = ss._sphericalPolynomialTargetSize,
          us = Gs > 0 ? this._NearestPow2Floor(Gs) : 0,
          ns = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          cs = us > 0 && us < ws && ns,
          Es = cs ? Math.max(0, Math.round(Math.log2(ws / us))) : 0,
          Ks = cs ? Math.max(1, Math.floor(ws / Math.pow(2, Es))) : ws,
          bs = ss.readPixels(0, Es, void 0, !1),
          os = ss.readPixels(1, Es, void 0, !1);
        let Zs, Us;
        ss.isRenderTarget ? (Zs = ss.readPixels(3, Es, void 0, !1), Us = ss.readPixels(2, Es, void 0, !1)) : (Zs = ss.readPixels(2, Es, void 0, !1), Us = ss.readPixels(3, Es, void 0, !1));
        const Ps = ss.readPixels(4, Es, void 0, !1),
          xs = ss.readPixels(5, Es, void 0, !1),
          qs = ss.gammaSpace,
          ks = us > 0 && us < ws && !cs;
        return new Promise((ss => {
          Promise.all([os, bs, Zs, Us, Ps, xs]).then((Gs => {
            let [ns, cs, Es, bs, os, Zs] = Gs, Us = Ks;
            if (ks) {
              const ss = 4;
              ns = this._DownsampleFace(ns, ws, us, ss), cs = this._DownsampleFace(cs, ws, us, ss), Es = this._DownsampleFace(Es, ws, us, ss), bs = this._DownsampleFace(bs, ws, us, ss), os = this._DownsampleFace(os, ws, us, ss), Zs = this._DownsampleFace(Zs, ws, us, ss), Us = us
            }
            const Ps = {
              size: Us,
              right: cs,
              left: ns,
              up: Es,
              down: bs,
              front: os,
              back: Zs,
              format: 5,
              type: ns instanceof Float32Array ? 1 : 0,
              gammaSpace: qs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ps))
          }))
        }))
      }
      static _AreaElement(ss, ws) {
        return Math.atan2(ss * ws, Math.sqrt(ss * ss + ws * ws + 1))
      }
      static _DownsampleFace(ss, ws, Gs, us) {
        const ns = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          cs = Gs * Gs * us,
          Es = new Float32Array(cs),
          Ks = ws / Gs,
          bs = 1 / (Ks * Ks);
        for (let Zs = 0; Zs < Gs; Zs++) {
          const ss = Math.floor(Zs * Ks),
            cs = Math.floor((Zs + 1) * Ks);
          for (let os = 0; os < Gs; os++) {
            const Us = Math.floor(os * Ks),
              Ps = Math.floor((os + 1) * Ks),
              xs = (Zs * Gs + os) * us;
            for (let Gs = 0; Gs < us; Gs++) {
              let Ks = 0;
              for (let Es = ss; Es < cs; Es++)
                for (let ss = Us; ss < Ps; ss++) Ks += ns[(Es * ws + ss) * us + Gs];
              Es[xs + Gs] = Ks * bs
            }
          }
        }
        if (ss instanceof Float32Array) return Es;
        const os = new(0, ss.constructor)(cs);
        for (let Zs = 0; Zs < cs; Zs++) os[Zs] = Es[Zs] + .5 | 0;
        return os
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = ws > 0 ? this._NearestPow2Floor(ws) : 0;
        if (Gs > 0 && ss.size > Gs) {
          const ws = 5 === ss.format ? 4 : 3,
            us = ["right", "left", "up", "down", "front", "back"],
            ns = {};
          for (const cs of us) ns[cs] = this._DownsampleFace(ss[cs], ss.size, Gs, ws);
          ss = {
            ...ss,
            ...ns,
            size: Gs
          }
        }
        const us = new cs.c;
        let bs = 0;
        const os = 2 / ss.size,
          Zs = os,
          Us = .5 * os,
          Ps = Us - 1;
        for (let cs = 0; cs < 6; cs++) {
          const ws = this._FileFaces[cs],
            Gs = ss[ws.name];
          let xs = Ps;
          const qs = 5 === ss.format ? 4 : 3;
          for (let cs = 0; cs < ss.size; cs++) {
            let ks = Ps;
            for (let Zs = 0; Zs < ss.size; Zs++) {
              const Ps = ws.worldAxisForFileX.scale(ks).add(ws.worldAxisForFileY.scale(xs)).add(ws.worldAxisForNormal);
              Ps.normalize();
              const Qs = this._AreaElement(ks - Us, xs - Us) - this._AreaElement(ks - Us, xs + Us) - this._AreaElement(ks + Us, xs - Us) + this._AreaElement(ks + Us, xs + Us);
              let Ms = Gs[cs * ss.size * qs + Zs * qs + 0],
                ls = Gs[cs * ss.size * qs + Zs * qs + 1],
                Cs = Gs[cs * ss.size * qs + Zs * qs + 2];
              isNaN(Ms) && (Ms = 0), isNaN(ls) && (ls = 0), isNaN(Cs) && (Cs = 0), 0 === ss.type && (Ms /= 255, ls /= 255, Cs /= 255), ss.gammaSpace && (Ms = Math.pow((0, ns.Clamp)(Ms), Es.j), ls = Math.pow((0, ns.Clamp)(ls), Es.j), Cs = Math.pow((0, ns.Clamp)(Cs), Es.j));
              const ms = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ms, ls, Cs);
                if (ss > ms) {
                  const ws = ms / ss;
                  Ms *= ws, ls *= ws, Cs *= ws
                }
              } else Ms = (0, ns.Clamp)(Ms, 0, ms), ls = (0, ns.Clamp)(ls, 0, ms), Cs = (0, ns.Clamp)(Cs, 0, ms);
              const gs = new Ks.d(Ms, ls, Cs);
              us.addLight(Ps, gs, Qs), bs += Qs, ks += os
            }
            xs += Zs
          }
        }
        const xs = 6 * (4 * Math.PI) / 6 / bs;
        return us.scaleInPlace(xs), us.convertIncidentRadianceToIrradiance(), us.convertIrradianceToLambertianRadiance(), cs.e.FromHarmonics(us)
      }
    }
    os._FileFaces = [new bs("right", new us.o(1, 0, 0), new us.o(0, 0, -1), new us.o(0, -1, 0)), new bs("left", new us.o(-1, 0, 0), new us.o(0, 0, 1), new us.o(0, -1, 0)), new bs("up", new us.o(0, 1, 0), new us.o(1, 0, 0), new us.o(0, 0, 1)), new bs("down", new us.o(0, -1, 0), new us.o(1, 0, 0), new us.o(0, 0, -1)), new bs("front", new us.o(0, 0, 1), new us.o(1, 0, 0), new us.o(0, -1, 0)), new bs("back", new us.o(0, 0, -1), new us.o(-1, 0, 0), new us.o(0, -1, 0))], os.MAX_HDRI_VALUE = 4096, os.PRESERVE_CLAMPED_COLORS = !1
  },
  57698: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(57691),
      ns = Gs(57707);
    class cs {
      static ExpandRGBDTexture(ss) {
        const ws = ss._texture;
        if (!ws || !ss.isRGBD) return;
        const ns = ws.NP(),
          cs = ns.getCaps(),
          Es = ws.isReady;
        let Ks = !1;
        cs.textureHalfFloatRender && cs.textureHalfFloatLinearFiltering ? (Ks = !0, ws.type = 2) : cs.textureFloatRender && cs.textureFloatLinearFiltering && (Ks = !0, ws.type = 1), Ks && (ws.isReady = !1, ws._isRGBD = !1, ws.invertY = !1);
        const bs = async () => {
          const cs = ns.isWebGPU,
            Es = cs ? 1 : 0;
          ws.isReady = !1, cs ? await Gs.e(708).then((() => Gs(68362))) : await Gs.e(690).then((() => Gs(68367)));
          const Ks = new us.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ns, !1, void 0, ws.type, void 0, null, !1, void 0, Es);
          Ks.externalTextureSamplerBinding = !0;
          const bs = ns.createRenderTargetTexture(ws.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: ws.samplingMode,
            type: ws.type,
            format: 5
          });
          Ks.onEffectCreatedObservable.addOnce((Gs => {
            Gs.executeWhenCompiled((() => {
              Ks.onApply = ss => {
                ss._bindTexture("textureSampler", ws), ss.setFloat2("scale", 1, 1)
              }, ss.RY()?.postProcessManager.directRender([Ks], bs, !0), ns.restoreDefaultFramebuffer(), ns._releaseTexture(ws), Ks && Ks.dispose(), bs._swapAndDie(ws), ws.isReady = !0
            }))
          }))
        };
        Ks && (Es ? bs() : ss.onLoadObservable.addOnce(bs))
      }
      static async EncodeTextureToRGBD(ss, ws) {
        let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return ws.NP().isWebGPU ? await Gs.e(709).then((() => Gs(68380))) : await Gs.e(691).then((() => Gs(68375))), await (0, ns.c)("rgbdEncode", ss, ws, us, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);