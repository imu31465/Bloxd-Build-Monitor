export const id = 303;
export const ids = [303, 307];
export const modules = {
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
  41327: (tt, pt, ht) => {
    ht.d(pt, {
      Color3: () => Lt.c,
      d: () => Lt.e
    });
    var Lt = ht(41329);
    (0, Lt.g)()
  },
  41955: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(41957);
    class Rt {
      static GetPlanes(tt) {
        const pt = [];
        for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
        return Rt.GetPlanesToRef(tt, pt), pt
      }
      static GetNearPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
      }
      static GetFarPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
      }
      static GetLeftPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
      }
      static GetRightPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
      }
      static GetTopPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
      }
      static GetBottomPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
      }
      static GetPlanesToRef(tt, pt) {
        Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
      }
      static IsPointInFrustum(tt, pt) {
        for (let ht = 0; ht < 6; ht++)
          if (pt[ht].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  41957: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(41225);
    class Rt {
      constructor(tt, pt, ht, Rt) {
        this.normal = new Lt.s(tt, pt, ht), this.d = Rt
      }
      bUt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let tt = this.normal.getHashCode();
        return tt = 397 * tt ^ this.d, tt
      }
      normalize() {
        const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let pt = 0;
        return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
      }
      transform(tt) {
        const pt = Rt._TmpMatrix;
        tt.invertToRef(pt);
        const ht = pt.m,
          Lt = this.normal.x,
          At = this.normal.y,
          bt = this.normal.z,
          Ut = this.d,
          Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
          et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
          kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
          mt = Lt * ht[12] + At * ht[13] + bt * ht[14] + Ut * ht[15];
        return new Rt(Gt, et, kt, mt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, pt, ht) {
        const Lt = pt.x - tt.x,
          Rt = pt.y - tt.y,
          At = pt.z - tt.z,
          bt = ht.x - tt.x,
          Ut = ht.y - tt.y,
          Gt = ht.z - tt.z,
          et = Rt * Gt - At * Ut,
          kt = At * bt - Lt * Gt,
          mt = Lt * Ut - Rt * bt,
          Tt = Math.sqrt(et * et + kt * kt + mt * mt);
        let Ot;
        return Ot = 0 !== Tt ? 1 / Tt : 0, this.normal.x = et * Ot, this.normal.y = kt * Ot, this.normal.z = mt * Ot, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, pt) {
        return Lt.s.Dot(this.normal, tt) <= pt
      }
      signedDistanceTo(tt) {
        return Lt.s.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new Rt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, pt, ht) {
        const Lt = new Rt(0, 0, 0, 0);
        return Lt.copyFromPoints(tt, pt, ht), Lt
      }
      static FromPositionAndNormal(tt, pt) {
        const ht = new Rt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, pt, ht)
      }
      static FromPositionAndNormalToRef(tt, pt, ht) {
        return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
        const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
        return Lt.s.Dot(ht, pt) + Rt
      }
    }
    Rt._TmpMatrix = Lt.c.Identity()
  },
  41223: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Matrix: () => Lt.c,
      Quaternion: () => Lt.g,
      RegisterMathVector: () => Lt.k,
      TmpVectors: () => Lt.n,
      Vector2: () => Lt.p,
      ar: () => Lt.s,
      Vector4: () => Lt.w
    });
    var Lt = ht(41225);
    (0, Lt.k)()
  },
  42300: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht, Lt) {
        this.x = tt, this.y = pt, this.width = ht, this.height = Lt
      }
      toGlobal(tt, pt) {
        return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
      }
      toGlobalToRef(tt, pt, ht) {
        return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
      }
      clone() {
        return new Lt(this.x, this.y, this.width, this.height)
      }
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
  57815: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt.l,
      c: () => Lt.t
    });
    var Lt = ht(44872);
    (0, Lt.z)()
  },
  42119: (tt, pt, ht) => {
    function Lt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const pt = 16 * Math.random() | 0;
        return ("x" === tt ? pt : 3 & pt | 8).toString(16)
      }))
    }
    ht.d(pt, {
      e: () => Lt
    })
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
  },
  68398: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AsyncLoop: () => Lt.b,
      RegisterTools: () => Lt.f,
      Tools: () => Lt.j,
      className: () => Lt.m
    });
    var Lt = ht(44928);
    (0, Lt.f)()
  },
  58018: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    class Lt {
      constructor(tt) {
        this._pendingActions = new Array, this._workerInfos = tt.map((tt => ({
          workerPromise: Promise.resolve(tt),
          idle: !0
        })))
      }
      dispose() {
        for (const tt of this._workerInfos) tt.workerPromise.then((tt => {
          tt.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(tt) {
        this._executeOnIdleWorker(tt) || this._pendingActions.push(tt)
      }
      _executeOnIdleWorker(tt) {
        for (const pt of this._workerInfos)
          if (pt.idle) return this._execute(pt, tt), !0;
        return !1
      }
      _execute(tt, pt) {
        tt.idle = !1, tt.workerPromise.then((ht => {
          pt(ht, (() => {
            const pt = this._pendingActions.shift();
            pt ? this._execute(tt, pt) : tt.idle = !0
          }))
        }))
      }
    }
    class Rt extends Lt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.DefaultOptions;
        super([]), this._maxWorkers = tt, this._createWorkerAsync = pt, this._options = ht
      }
      push(tt) {
        if (!this._executeOnIdleWorker(tt))
          if (this._workerInfos.length < this._maxWorkers) {
            const pt = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(pt), this._execute(pt, tt)
          } else this._pendingActions.push(tt)
      }
      _execute(tt, pt) {
        tt.timeoutId && (clearTimeout(tt.timeoutId), delete tt.timeoutId), super._execute(tt, ((ht, Lt) => {
          pt(ht, (() => {
            Lt(), tt.idle && (tt.timeoutId = setTimeout((() => {
              tt.workerPromise.then((tt => {
                tt.terminate()
              }));
              const pt = this._workerInfos.indexOf(tt); - 1 !== pt && this._workerInfos.splice(pt, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Rt.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  68425: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AbstractThreeMfSerializer: () => cU,
      BVHExporter: () => jb,
      ContentTypeFileName: () => fU,
      DefaultXmlSerializerFormatOptions: () => wb,
      DefaultXmlSerializerNumberOptions: () => Nb,
      EXT_lights_area: () => qR,
      EXT_mesh_gpu_instancing: () => ZL,
      EXT_texture_avif: () => bb,
      EXT_texture_webp: () => hb,
      GLTF2Export: () => FL,
      GLTFData: () => et,
      GetXmlFieldMeta: () => Fb,
      GetXmlName: () => nb,
      IsQualifiedName: () => lb,
      KHR_draco_mesh_compression: () => JL,
      KHR_interactivity: () => mR,
      KHR_lights_punctual: () => UR,
      KHR_materials_anisotropy: () => YR,
      KHR_materials_clearcoat: () => jR,
      KHR_materials_coat: () => uR,
      KHR_materials_diffuse_roughness: () => nA,
      KHR_materials_diffuse_transmission: () => ZR,
      KHR_materials_dispersion: () => xR,
      KHR_materials_emissive_strength: () => zR,
      KHR_materials_fuzz: () => TA,
      KHR_materials_ior: () => JR,
      KHR_materials_iridescence: () => LA,
      KHR_materials_openpbr: () => NA,
      KHR_materials_sheen: () => UA,
      KHR_materials_specular: () => KA,
      KHR_materials_transmission: () => IA,
      KHR_materials_unlit: () => MA,
      KHR_materials_volume: () => XA,
      KHR_materials_volume_scatter: () => uA,
      KHR_texture_basisu: () => SA,
      KHR_texture_transform: () => VA,
      Known3mfRelationshipTypes: () => KU,
      KnownI3mfContentType: () => kU,
      Matrix3d: () => YU,
      MatrixFormatter: () => BU,
      ModelFileName: () => OU,
      NumberFormatter: () => Vb,
      OBJExport: () => bt,
      Object3dDirName: () => TU,
      OpenXmlContentTypesNamespace: () => GU,
      OpenXmlRelationshipsNamespace: () => eU,
      RegisterEXT_lights_area: () => IR,
      RegisterEXT_mesh_gpu_instancing: () => NL,
      RegisterEXT_texture_avif: () => Gb,
      RegisterEXT_texture_webp: () => Rb,
      RegisterKHR_draco_mesh_compression: () => pR,
      RegisterKHR_interactivity: () => OR,
      RegisterKHR_lights_punctual: () => eR,
      RegisterKHR_materials_anisotropy: () => DR,
      RegisterKHR_materials_clearcoat: () => XR,
      RegisterKHR_materials_coat: () => gR,
      RegisterKHR_materials_diffuse_roughness: () => ZA,
      RegisterKHR_materials_diffuse_transmission: () => NR,
      RegisterKHR_materials_dispersion: () => VR,
      RegisterKHR_materials_emissive_strength: () => ER,
      RegisterKHR_materials_fuzz: () => rA,
      RegisterKHR_materials_ior: () => pA,
      RegisterKHR_materials_iridescence: () => AA,
      RegisterKHR_materials_openpbr: () => xA,
      RegisterKHR_materials_sheen: () => eA,
      RegisterKHR_materials_specular: () => qA,
      RegisterKHR_materials_transmission: () => YA,
      RegisterKHR_materials_unlit: () => jA,
      RegisterKHR_materials_volume: () => dA,
      RegisterKHR_materials_volume_scatter: () => gA,
      RegisterKHR_texture_basisu: () => tb,
      RegisterKHR_texture_transform: () => zA,
      RelationshipDirName: () => mU,
      RelationshipFileName: () => rU,
      ResolveFormatOptions: () => Hb,
      ResolveNumberOptions: () => xb,
      STLExport: () => eb,
      ST_ObjectType: () => UU,
      ST_Unit: () => bU,
      StringXmlWriter: () => hU,
      ThreeDimModelNamespace: () => RU,
      ThreeMf: () => zU,
      ThreeMfBase: () => nU,
      ThreeMfBaseMaterials: () => FU,
      ThreeMfBuild: () => vU,
      ThreeMfComponent: () => gU,
      ThreeMfComponents: () => PU,
      ThreeMfComponentsBuilder: () => NU,
      ThreeMfContentType: () => qU,
      ThreeMfContentTypes: () => iU,
      ThreeMfDocument: () => QU,
      ThreeMfDocumentBuilder: () => VU,
      ThreeMfItem: () => ZU,
      ThreeMfMaterialBuilder: () => xU,
      ThreeMfMesh: () => XU,
      ThreeMfMeshBuilder: () => wU,
      ThreeMfMeta: () => MU,
      ThreeMfMetadataGroup: () => CU,
      ThreeMfModel: () => DU,
      ThreeMfModelBuilder: () => HU,
      ThreeMfObject: () => lU,
      ThreeMfObjectBuilder: () => yU,
      ThreeMfRelationship: () => IU,
      ThreeMfRelationships: () => oU,
      ThreeMfResources: () => jU,
      ThreeMfSerializer: () => SU,
      ThreeMfSerializerGlobalConfiguration: () => aU,
      ThreeMfTriangle: () => uU,
      ThreeMfTriangles: () => WU,
      ThreeMfVertex: () => dU,
      ThreeMfVertices: () => sU,
      ToQualifiedString: () => yb,
      TokenType: () => tU,
      TriangleSetsNamespace: () => AU,
      USDZExportAsync: () => Mb,
      Utf8XmlWriterToBytes: () => LU,
      XmlAttr: () => Pb,
      XmlBuilder: () => pU,
      XmlElem: () => gb,
      XmlIgnore: () => ub,
      XmlName: () => Wb,
      XmlNameToParts: () => Zb,
      XmlSerializer: () => Sb,
      _ConvertToGLTFPBRMetallicRoughness: () => jh,
      _SolveMetallic: () => Ch,
      __IGLTFExporterExtension: () => Ut
    });
    var Lt = ht(41223),
      Rt = ht(68398),
      At = ht(45120);
    class bt {
      static OBJ(tt, pt, ht, bt) {
        const Ut = [];
        let Gt = 1,
          et = 1;
        pt && (ht || (ht = "mat"), Ut.push("mtllib " + ht + ".mtl"));
        for (let kt = 0; kt < tt.length; kt++) {
          const ht = tt[kt],
            mt = ht.name || `mesh${kt}}`;
          Ut.push(`o ${mt}`);
          let Tt = null;
          if (bt) {
            const tt = ht.computeWorldMatrix(!0);
            Tt = new Lt.Matrix, tt.invertToRef(Tt), ht.bakeTransformIntoVertices(tt)
          }
          if (pt) {
            const tt = ht.material;
            tt && Ut.push("usemtl " + tt.id)
          }
          const Ot = ht.geometry;
          if (!Ot) {
            Rt.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const rt = Ot.getVerticesData("position"),
            ft = Ot.getVerticesData("normal"),
            Kt = Ot.getVerticesData("uv"),
            it = Ot.UUt();
          let qt = 0,
            ot = 0;
          if (!rt || !it) {
            Rt.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const It = tt[0].bJ().useRightHandedSystem ? 1 : -1;
          for (let tt = 0; tt < rt.length; tt += 3) Ut.push("v " + rt[tt] * It + " " + rt[tt + 1] + " " + rt[tt + 2]), qt++;
          if (null != ft)
            for (let tt = 0; tt < ft.length; tt += 3) Ut.push("vn " + ft[tt] * It + " " + ft[tt + 1] + " " + ft[tt + 2]);
          if (null != Kt)
            for (let tt = 0; tt < Kt.length; tt += 2) Ut.push("vt " + Kt[tt] + " " + Kt[tt + 1]), ot++;
          const Qt = ["", "", ""],
            Yt = (ht.material || ht.bJ().defaultMaterial)._getEffectiveOrientation(ht),
            [Bt, Dt] = Yt === At.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let tt = 0; tt < it.length; tt += 3) {
            const pt = [String(it[tt] + Gt), String(it[tt + Bt] + Gt), String(it[tt + Dt] + Gt)],
              ht = [String(it[tt] + et), String(it[tt + Bt] + et), String(it[tt + Dt] + et)],
              Lt = pt,
              Rt = null != Kt ? ht : Qt,
              At = null != ft ? pt : Qt;
            Ut.push("f " + Lt[0] + "/" + Rt[0] + "/" + At[0] + " " + Lt[1] + "/" + Rt[1] + "/" + At[1] + " " + Lt[2] + "/" + Rt[2] + "/" + At[2])
          }
          bt && Tt && ht.bakeTransformIntoVertices(Tt), Gt += qt, et += ot
        }
        return Ut.join("\n")
      }
      static MTL(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const ht = [],
          Lt = tt.material;
        ht.push("newmtl " + pt), ht.push("  Ns " + Lt.specularPower.toFixed(4)), ht.push("  Ni 1.5000"), ht.push("  d " + Lt.alpha.toFixed(4)), ht.push("  Tr 0.0000"), ht.push("  Tf 1.0000 1.0000 1.0000"), ht.push("  illum 2"), ht.push("  Ka " + Lt.ambientColor.r.toFixed(4) + " " + Lt.ambientColor.g.toFixed(4) + " " + Lt.ambientColor.b.toFixed(4)), ht.push("  Kd " + Lt.diffuseColor.r.toFixed(4) + " " + Lt.diffuseColor.g.toFixed(4) + " " + Lt.diffuseColor.b.toFixed(4)), ht.push("  Ks " + Lt.specularColor.r.toFixed(4) + " " + Lt.specularColor.g.toFixed(4) + " " + Lt.specularColor.b.toFixed(4)), ht.push("  Ke " + Lt.emissiveColor.r.toFixed(4) + " " + Lt.emissiveColor.g.toFixed(4) + " " + Lt.emissiveColor.b.toFixed(4));
        Lt.ambientTexture && ht.push("  map_Ka " + Lt.ambientTexture.name), Lt.diffuseTexture && ht.push("  map_Kd " + Lt.diffuseTexture.name), Lt.specularTexture && ht.push("  map_Ks " + Lt.specularTexture.name), Lt.bumpTexture && ht.push("  map_bump -imfchan z " + Lt.bumpTexture.name), Lt.opacityTexture && ht.push("  map_d " + Lt.opacityTexture.name);
        return ht.join("\n")
      }
    }
    var Ut = 0,
      Gt = ht(57815);
    class et {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const tt in this.files) {
          const pt = this.files[tt],
            ht = new Blob([pt], {
              type: (0, Gt.b)(tt)
            });
          Rt.Tools.Download(ht, tt)
        }
      }
    }
    var kt = ht(45968),
      mt = ht(45901),
      Tt = ht(57798),
      Ot = ht(45915),
      rt = ht(44670),
      ft = ht(41251),
      Kt = ht(41327),
      it = ht(41267);
    const qt = it.HighestCommonFactor,
      ot = {
        ...it,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: qt
      };
    var It = ht(57983),
      Qt = ht(45939),
      Yt = ht(57758),
      Bt = ht(57762),
      Dt = ht(57996);
    (0, Dt.RegisterDumpTools)();
    var Mt = ht(44827),
      Ct = ht(44835),
      jt = ht(42964),
      lt = ht(44943),
      Xt = ht(45318),
      st = ht(57980);
    let dt = 0;
    const Wt = (tt, pt, ht, Lt) => {
        if (!tt[ht]) {
          const Rt = tt.useDelayedTextureLoading;
          tt.useDelayedTextureLoading = !1;
          const At = tt._blockEntityCollection;
          tt._blockEntityCollection = !1;
          const bt = Xt.d.CreateFromBase64String(pt, Lt + dt++, tt, !0, !1, Xt.d.BILINEAR_SAMPLINGMODE);
          tt._blockEntityCollection = At;
          const Ut = tt.Vr().getLoadedTexturesCache(),
            Gt = Ut.indexOf(bt.getInternalTexture()); - 1 !== Gt && Ut.splice(Gt, 1), bt.isRGBD = !0, bt.wrapU = Xt.d.CLAMP_ADDRESSMODE, bt.wrapV = Xt.d.CLAMP_ADDRESSMODE, tt[ht] = bt, tt.useDelayedTextureLoading = Rt, st.b.ExpandRGBDTexture(bt);
          const et = tt.Vr().Hr.add((() => {
            bt.isRGBD = !0;
            const pt = tt.onBeforeRenderObservable.add((() => {
              bt.isReady() && (tt.onBeforeRenderObservable.remove(pt), st.b.ExpandRGBDTexture(bt))
            }))
          }));
          tt.iJ.add((() => {
            tt.Vr().Hr.remove(et)
          }))
        }
        return tt[ht]
      },
      ut = tt => Wt(tt, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Pt = tt => Wt(tt, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      gt = tt => Wt(tt, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var Ft = ht(44923),
      nt = ht(41225),
      vt = ht(44980),
      Zt = ht(45111),
      yt = ht(45200);
    class Nt extends Zt.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let wt = (() => {
      var tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et;
      let kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot = yt.d,
        It = [],
        Qt = [],
        Yt = [],
        Bt = [],
        Dt = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [];
      return tt = class extends ot {
        get useEnergyConservation() {
          return (0, Mt.c)(this, pt, "f")
        }
        set useEnergyConservation(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, Mt.c)(this, ht, "f")
        }
        set useSmithVisibilityHeightCorrelated(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get useSphericalHarmonics() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set useSphericalHarmonics(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, Mt.c)(this, Rt, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(tt) {
          (0, Mt.e)(this, Rt, tt, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, Mt.c)(this, At, "f")
        }
        set mixIblRadianceWithIrradiance(tt) {
          (0, Mt.e)(this, At, tt, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, Mt.c)(this, bt, "f")
        }
        set useLegacySpecularEnergyConservation(tt) {
          (0, Mt.e)(this, bt, tt, "f")
        }
        get baseDiffuseModel() {
          return (0, Mt.c)(this, Ut, "f")
        }
        set baseDiffuseModel(tt) {
          (0, Mt.e)(this, Ut, tt, "f")
        }
        get dielectricSpecularModel() {
          return (0, Mt.c)(this, Gt, "f")
        }
        set dielectricSpecularModel(tt) {
          (0, Mt.e)(this, Gt, tt, "f")
        }
        get conductorSpecularModel() {
          return (0, Mt.c)(this, et, "f")
        }
        set conductorSpecularModel(tt) {
          (0, Mt.e)(this, et, tt, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(kt) {
          let mt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(kt, "PBRBRDF", 90, new Nt, mt), this._useEnergyConservation = tt.DEFAULT_USE_ENERGY_CONSERVATION, pt.set(this, (0, Mt.l)(this, It, tt.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, Mt.l)(this, Qt), tt.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), ht.set(this, (0, Mt.l)(this, Yt, tt.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, Mt.l)(this, Bt), tt.DEFAULT_USE_SPHERICAL_HARMONICS), Lt.set(this, (0, Mt.l)(this, Dt, tt.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, Mt.l)(this, jt), tt.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), Rt.set(this, (0, Mt.l)(this, lt, tt.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, Mt.l)(this, Xt), tt.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), At.set(this, (0, Mt.l)(this, st, tt.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, Mt.l)(this, dt), tt.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), bt.set(this, (0, Mt.l)(this, Wt, tt.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, Mt.l)(this, ut), tt.DEFAULT_DIFFUSE_MODEL), Ut.set(this, (0, Mt.l)(this, Pt, tt.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, Mt.l)(this, gt), tt.DEFAULT_DIELECTRIC_SPECULAR_MODEL), Gt.set(this, (0, Mt.l)(this, Ft, tt.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, Mt.l)(this, nt), tt.DEFAULT_CONDUCTOR_SPECULAR_MODEL), et.set(this, (0, Mt.l)(this, vt, tt.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, Mt.l)(this, Zt), this._internalMarkAllSubMeshesAsMiscDirty = kt._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(tt) {
          tt.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, tt.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, tt.SPHERICAL_HARMONICS = this._useSphericalHarmonics, tt.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, tt.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, tt.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, tt.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, tt.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, tt.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, Rt = new WeakMap, At = new WeakMap, bt = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, et = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(ot[Symbol.metadata] ?? null) : void 0;
        kt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], mt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], Tt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], Ot = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], rt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], ft = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], Kt = [(0, Ct.I)("baseDiffuseModel"), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], it = [(0, Ct.I)("dielectricSpecularModel"), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], qt = [(0, Ct.I)("conductorSpecularModel"), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], (0, Mt.h)(tt, null, kt, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: tt => "useEnergyConservation" in tt,
            get: tt => tt.useEnergyConservation,
            set: (tt, pt) => {
              tt.useEnergyConservation = pt
            }
          },
          metadata: pt
        }, It, Qt), (0, Mt.h)(tt, null, mt, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSmithVisibilityHeightCorrelated" in tt,
            get: tt => tt.useSmithVisibilityHeightCorrelated,
            set: (tt, pt) => {
              tt.useSmithVisibilityHeightCorrelated = pt
            }
          },
          metadata: pt
        }, Yt, Bt), (0, Mt.h)(tt, null, Tt, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSphericalHarmonics" in tt,
            get: tt => tt.useSphericalHarmonics,
            set: (tt, pt) => {
              tt.useSphericalHarmonics = pt
            }
          },
          metadata: pt
        }, Dt, jt), (0, Mt.h)(tt, null, Ot, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSpecularGlossinessInputEnergyConservation" in tt,
            get: tt => tt.useSpecularGlossinessInputEnergyConservation,
            set: (tt, pt) => {
              tt.useSpecularGlossinessInputEnergyConservation = pt
            }
          },
          metadata: pt
        }, lt, Xt), (0, Mt.h)(tt, null, rt, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: tt => "mixIblRadianceWithIrradiance" in tt,
            get: tt => tt.mixIblRadianceWithIrradiance,
            set: (tt, pt) => {
              tt.mixIblRadianceWithIrradiance = pt
            }
          },
          metadata: pt
        }, st, dt), (0, Mt.h)(tt, null, ft, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLegacySpecularEnergyConservation" in tt,
            get: tt => tt.useLegacySpecularEnergyConservation,
            set: (tt, pt) => {
              tt.useLegacySpecularEnergyConservation = pt
            }
          },
          metadata: pt
        }, Wt, ut), (0, Mt.h)(tt, null, Kt, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseDiffuseModel" in tt,
            get: tt => tt.baseDiffuseModel,
            set: (tt, pt) => {
              tt.baseDiffuseModel = pt
            }
          },
          metadata: pt
        }, Pt, gt), (0, Mt.h)(tt, null, it, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: tt => "dielectricSpecularModel" in tt,
            get: tt => tt.dielectricSpecularModel,
            set: (tt, pt) => {
              tt.dielectricSpecularModel = pt
            }
          },
          metadata: pt
        }, Ft, nt), (0, Mt.h)(tt, null, qt, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: tt => "conductorSpecularModel" in tt,
            get: tt => tt.conductorSpecularModel,
            set: (tt, pt) => {
              tt.conductorSpecularModel = pt
            }
          },
          metadata: pt
        }, vt, Zt), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt.DEFAULT_USE_ENERGY_CONSERVATION = !0, tt.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, tt.DEFAULT_USE_SPHERICAL_HARMONICS = !0, tt.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, tt.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, tt.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, tt.DEFAULT_DIFFUSE_MODEL = 0, tt.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, tt.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, tt
    })();
    var xt = ht(45099),
      Ht = ht(41329),
      Vt = ht(45103),
      ct = ht(44946),
      zt = ht(45179),
      Et = ht(45176),
      St = ht(45188),
      Jt = ht(45164);
    class tp extends Zt.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let pp = (() => {
      var tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et;
      let kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt = yt.d,
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [],
        Nt = [],
        wt = [],
        xt = [],
        Vt = [],
        ct = [],
        zt = [],
        St = [],
        pp = [],
        hp = [],
        Lp = [],
        Rp = [],
        Ap = [],
        bp = [],
        Up = [],
        Gp = [];
      return tt = class extends Dt {
        get isEnabled() {
          return (0, Mt.c)(this, pt, "f")
        }
        set isEnabled(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        get indexOfRefraction() {
          return (0, Mt.c)(this, ht, "f")
        }
        set indexOfRefraction(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get texture() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set texture(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Mt.c)(this, Rt, "f")
        }
        set useRoughnessFromMainTexture(tt) {
          (0, Mt.e)(this, Rt, tt, "f")
        }
        get textureRoughness() {
          return (0, Mt.c)(this, At, "f")
        }
        set textureRoughness(tt) {
          (0, Mt.e)(this, At, tt, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, Mt.c)(this, bt, "f")
        }
        set remapF0OnInterfaceChange(tt) {
          (0, Mt.e)(this, bt, tt, "f")
        }
        get bumpTexture() {
          return (0, Mt.c)(this, Ut, "f")
        }
        set bumpTexture(tt) {
          (0, Mt.e)(this, Ut, tt, "f")
        }
        get isTintEnabled() {
          return (0, Mt.c)(this, Gt, "f")
        }
        set isTintEnabled(tt) {
          (0, Mt.e)(this, Gt, tt, "f")
        }
        get tintTexture() {
          return (0, Mt.c)(this, et, "f")
        }
        set tintTexture(tt) {
          (0, Mt.e)(this, et, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(kt) {
          let mt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(kt, "PBRClearCoat", 100, new tp, mt), this._isEnabled = !1, pt.set(this, (0, Mt.l)(this, jt, !1)), this.intensity = ((0, Mt.l)(this, lt), (0, Mt.l)(this, Xt, 1)), this.roughness = ((0, Mt.l)(this, st), (0, Mt.l)(this, dt, 0)), this._indexOfRefraction = ((0, Mt.l)(this, Wt), tt._DefaultIndexOfRefraction), ht.set(this, (0, Mt.l)(this, ut, tt._DefaultIndexOfRefraction)), this._texture = ((0, Mt.l)(this, Pt), null), Lt.set(this, (0, Mt.l)(this, gt, null)), this._useRoughnessFromMainTexture = ((0, Mt.l)(this, Ft), !0), Rt.set(this, (0, Mt.l)(this, nt, !0)), this._textureRoughness = ((0, Mt.l)(this, vt), null), At.set(this, (0, Mt.l)(this, Zt, null)), this._remapF0OnInterfaceChange = ((0, Mt.l)(this, Nt), !0), bt.set(this, (0, Mt.l)(this, wt, !0)), this._bumpTexture = ((0, Mt.l)(this, xt), null), Ut.set(this, (0, Mt.l)(this, Vt, null)), this._isTintEnabled = ((0, Mt.l)(this, ct), !1), Gt.set(this, (0, Mt.l)(this, zt, !1)), this.tintColor = ((0, Mt.l)(this, St), (0, Mt.l)(this, pp, Ht.c.White())), this.tintColorAtDistance = ((0, Mt.l)(this, hp), (0, Mt.l)(this, Lp, 1)), this.tintThickness = ((0, Mt.l)(this, Rp), (0, Mt.l)(this, Ap, 1)), this._tintTexture = ((0, Mt.l)(this, bp), null), et.set(this, (0, Mt.l)(this, Up, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Mt.l)(this, Gp), this._internalMarkAllSubMeshesAsTexturesDirty = kt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, pt, ht) {
          if (!this._isEnabled) return !0;
          const Lt = this._material._disableBumpMap;
          if (tt._areTexturesDirty && pt.texturesEnabled) {
            if (this._texture && Et.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Et.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (ht.getCaps().standardDerivatives && this._bumpTexture && Et.b.ClearCoatBumpTextureEnabled && !Lt && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && Et.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(pt, ht) {
          this._isEnabled ? (pt.CLEARCOAT = !0, pt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, pt.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, pt._areTexturesDirty && ht.texturesEnabled && (this._texture && Et.b.ClearCoatTextureEnabled ? (0, Jt.cb)(this._texture, pt, "CLEARCOAT_TEXTURE") : pt.CLEARCOAT_TEXTURE = !1, this._textureRoughness && Et.b.ClearCoatTextureEnabled ? (0, Jt.cb)(this._textureRoughness, pt, "CLEARCOAT_TEXTURE_ROUGHNESS") : pt.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && Et.b.ClearCoatBumpTextureEnabled ? (0, Jt.cb)(this._bumpTexture, pt, "CLEARCOAT_BUMP") : pt.CLEARCOAT_BUMP = !1, pt.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === tt._DefaultIndexOfRefraction, this._isTintEnabled ? (pt.CLEARCOAT_TINT = !0, this._tintTexture && Et.b.ClearCoatTintTextureEnabled ? ((0, Jt.cb)(this._tintTexture, pt, "CLEARCOAT_TINT_TEXTURE"), pt.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : pt.CLEARCOAT_TINT_TEXTURE = !1) : (pt.CLEARCOAT_TINT = !1, pt.CLEARCOAT_TINT_TEXTURE = !1))) : (pt.CLEARCOAT = !1, pt.CLEARCOAT_TEXTURE = !1, pt.CLEARCOAT_TEXTURE_ROUGHNESS = !1, pt.CLEARCOAT_BUMP = !1, pt.CLEARCOAT_TINT = !1, pt.CLEARCOAT_TINT_TEXTURE = !1, pt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, pt.CLEARCOAT_DEFAULTIOR = !1, pt.CLEARCOAT_TEXTUREDIRECTUV = 0, pt.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, pt.CLEARCOAT_BUMPDIRECTUV = 0, pt.CLEARCOAT_REMAP_F0 = !1, pt.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, pt.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(tt, pt, ht, Lt) {
          if (!this._isEnabled) return;
          const Rt = Lt.materialDefines,
            At = this._material.isFrozen,
            bt = this._material._disableBumpMap,
            Ut = this._material._invertNormalMapX,
            Gt = this._material._invertNormalMapY;
          if (!tt.useUbo || !At || !tt.isSync) {
            (this._texture || this._textureRoughness) && Et.b.ClearCoatTextureEnabled && (tt.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Jt.y)(this._texture, tt, "clearCoat"), this._textureRoughness && !Rt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Jt.y)(this._textureRoughness, tt, "clearCoatRoughness")), this._bumpTexture && ht.getCaps().standardDerivatives && Et.b.ClearCoatTextureEnabled && !bt && (tt.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, Jt.y)(this._bumpTexture, tt, "clearCoatBump"), pt._mirroredCameraPosition ? tt.updateFloat2("vClearCoatTangentSpaceParams", Ut ? 1 : -1, Gt ? 1 : -1) : tt.updateFloat2("vClearCoatTangentSpaceParams", Ut ? -1 : 1, Gt ? -1 : 1)), this._tintTexture && Et.b.ClearCoatTintTextureEnabled && (tt.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, Jt.y)(this._tintTexture, tt, "clearCoatTint")), tt.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const Lt = 1 - this._indexOfRefraction,
              At = 1 + this._indexOfRefraction,
              et = Math.pow(-Lt / At, 2),
              kt = 1 / this._indexOfRefraction;
            tt.updateFloat4("vClearCoatRefractionParams", et, kt, Lt, At), this._isTintEnabled && (tt.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), tt.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          pt.texturesEnabled && (this._texture && Et.b.ClearCoatTextureEnabled && tt.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !Rt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && Et.b.ClearCoatTextureEnabled && tt.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && ht.getCaps().standardDerivatives && Et.b.ClearCoatBumpTextureEnabled && !bt && tt.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && Et.b.ClearCoatTintTextureEnabled && tt.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(tt) {
          return this._texture === tt || (this._textureRoughness === tt || (this._bumpTexture === tt || this._tintTexture === tt))
        }
        getActiveTextures(tt) {
          this._texture && tt.push(this._texture), this._textureRoughness && tt.push(this._textureRoughness), this._bumpTexture && tt.push(this._bumpTexture), this._tintTexture && tt.push(this._tintTexture)
        }
        getAnimatables(tt) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && tt.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && tt.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && tt.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && tt.push(this._tintTexture)
        }
        dispose(tt) {
          tt && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(tt, pt, ht) {
          return tt.CLEARCOAT_BUMP && pt.addFallback(ht++, "CLEARCOAT_BUMP"), tt.CLEARCOAT_TINT && pt.addFallback(ht++, "CLEARCOAT_TINT"), tt.CLEARCOAT && pt.addFallback(ht++, "CLEARCOAT"), ht
        }
        getSamplers(tt) {
          tt.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vClearCoatParams",
              size: 2,
              type: "vec2"
            }, {
              name: "vClearCoatRefractionParams",
              size: 4,
              type: "vec4"
            }, {
              name: "vClearCoatInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "clearCoatMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "clearCoatRoughnessMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vClearCoatBumpInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vClearCoatTangentSpaceParams",
              size: 2,
              type: "vec2"
            }, {
              name: "clearCoatBumpMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vClearCoatTintParams",
              size: 4,
              type: "vec4"
            }, {
              name: "clearCoatColorAtDistance",
              size: 1,
              type: "float"
            }, {
              name: "vClearCoatTintInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "clearCoatTintMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, Rt = new WeakMap, At = new WeakMap, bt = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, et = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dt[Symbol.metadata] ?? null) : void 0;
        kt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], mt = [(0, Ct.I)()], Tt = [(0, Ct.I)()], Ot = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ft = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], it = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], It = [(0, Ct.m)()], Qt = [(0, Ct.I)()], Yt = [(0, Ct.I)()], Bt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], (0, Mt.h)(tt, null, kt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, pt) => {
              tt.isEnabled = pt
            }
          },
          metadata: pt
        }, jt, lt), (0, Mt.h)(tt, null, Ot, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "indexOfRefraction" in tt,
            get: tt => tt.indexOfRefraction,
            set: (tt, pt) => {
              tt.indexOfRefraction = pt
            }
          },
          metadata: pt
        }, ut, Pt), (0, Mt.h)(tt, null, rt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, pt) => {
              tt.texture = pt
            }
          },
          metadata: pt
        }, gt, Ft), (0, Mt.h)(tt, null, ft, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMainTexture" in tt,
            get: tt => tt.useRoughnessFromMainTexture,
            set: (tt, pt) => {
              tt.useRoughnessFromMainTexture = pt
            }
          },
          metadata: pt
        }, nt, vt), (0, Mt.h)(tt, null, Kt, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "textureRoughness" in tt,
            get: tt => tt.textureRoughness,
            set: (tt, pt) => {
              tt.textureRoughness = pt
            }
          },
          metadata: pt
        }, Zt, Nt), (0, Mt.h)(tt, null, it, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: tt => "remapF0OnInterfaceChange" in tt,
            get: tt => tt.remapF0OnInterfaceChange,
            set: (tt, pt) => {
              tt.remapF0OnInterfaceChange = pt
            }
          },
          metadata: pt
        }, wt, xt), (0, Mt.h)(tt, null, qt, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "bumpTexture" in tt,
            get: tt => tt.bumpTexture,
            set: (tt, pt) => {
              tt.bumpTexture = pt
            }
          },
          metadata: pt
        }, Vt, ct), (0, Mt.h)(tt, null, ot, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isTintEnabled" in tt,
            get: tt => tt.isTintEnabled,
            set: (tt, pt) => {
              tt.isTintEnabled = pt
            }
          },
          metadata: pt
        }, zt, St), (0, Mt.h)(tt, null, Bt, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintTexture" in tt,
            get: tt => tt.tintTexture,
            set: (tt, pt) => {
              tt.tintTexture = pt
            }
          },
          metadata: pt
        }, Up, Gp), (0, Mt.h)(null, null, mt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, pt) => {
              tt.intensity = pt
            }
          },
          metadata: pt
        }, Xt, st), (0, Mt.h)(null, null, Tt, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughness" in tt,
            get: tt => tt.roughness,
            set: (tt, pt) => {
              tt.roughness = pt
            }
          },
          metadata: pt
        }, dt, Wt), (0, Mt.h)(null, null, It, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColor" in tt,
            get: tt => tt.tintColor,
            set: (tt, pt) => {
              tt.tintColor = pt
            }
          },
          metadata: pt
        }, pp, hp), (0, Mt.h)(null, null, Qt, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColorAtDistance" in tt,
            get: tt => tt.tintColorAtDistance,
            set: (tt, pt) => {
              tt.tintColorAtDistance = pt
            }
          },
          metadata: pt
        }, Lp, Rp), (0, Mt.h)(null, null, Yt, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintThickness" in tt,
            get: tt => tt.tintThickness,
            set: (tt, pt) => {
              tt.tintThickness = pt
            }
          },
          metadata: pt
        }, Ap, bp), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt._DefaultIndexOfRefraction = 1.5, tt
    })();
    class hp extends Zt.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let Lp = (() => {
      var tt, pt, ht, Lt;
      let Rt, At, bt, Ut, Gt, et, kt, mt = yt.d,
        Tt = [],
        Ot = [],
        rt = [],
        ft = [],
        Kt = [],
        it = [],
        qt = [],
        ot = [],
        It = [],
        Qt = [],
        Yt = [],
        Bt = [],
        Dt = [],
        jt = [];
      return tt = class extends mt {
        get isEnabled() {
          return (0, Mt.c)(this, pt, "f")
        }
        set isEnabled(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        get texture() {
          return (0, Mt.c)(this, ht, "f")
        }
        set texture(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get thicknessTexture() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set thicknessTexture(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Rt) {
          let At = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Rt, "PBRIridescence", 110, new hp, At), this._isEnabled = !1, pt.set(this, (0, Mt.l)(this, Tt, !1)), this.intensity = ((0, Mt.l)(this, Ot), (0, Mt.l)(this, rt, 1)), this.minimumThickness = ((0, Mt.l)(this, ft), (0, Mt.l)(this, Kt, tt._DefaultMinimumThickness)), this.maximumThickness = ((0, Mt.l)(this, it), (0, Mt.l)(this, qt, tt._DefaultMaximumThickness)), this.indexOfRefraction = ((0, Mt.l)(this, ot), (0, Mt.l)(this, It, tt._DefaultIndexOfRefraction)), this._texture = ((0, Mt.l)(this, Qt), null), ht.set(this, (0, Mt.l)(this, Yt, null)), this._thicknessTexture = ((0, Mt.l)(this, Bt), null), Lt.set(this, (0, Mt.l)(this, Dt, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Mt.l)(this, jt), this._internalMarkAllSubMeshesAsTexturesDirty = Rt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, pt) {
          if (!this._isEnabled) return !0;
          if (tt._areTexturesDirty && pt.texturesEnabled) {
            if (this._texture && Et.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && Et.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(tt, pt) {
          this._isEnabled ? (tt.IRIDESCENCE = !0, tt._areTexturesDirty && pt.texturesEnabled && (this._texture && Et.b.IridescenceTextureEnabled ? (0, Jt.cb)(this._texture, tt, "IRIDESCENCE_TEXTURE") : tt.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && Et.b.IridescenceTextureEnabled ? (0, Jt.cb)(this._thicknessTexture, tt, "IRIDESCENCE_THICKNESS_TEXTURE") : tt.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (tt.IRIDESCENCE = !1, tt.IRIDESCENCE_TEXTURE = !1, tt.IRIDESCENCE_THICKNESS_TEXTURE = !1, tt.IRIDESCENCE_TEXTUREDIRECTUV = 0, tt.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(tt, pt) {
          if (!this._isEnabled) return;
          const ht = this._material.isFrozen;
          tt.useUbo && ht && tt.isSync || ((this._texture || this._thicknessTexture) && Et.b.IridescenceTextureEnabled && (tt.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, Jt.y)(this._texture, tt, "iridescence"), this._thicknessTexture && (0, Jt.y)(this._thicknessTexture, tt, "iridescenceThickness")), tt.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), pt.texturesEnabled && (this._texture && Et.b.IridescenceTextureEnabled && tt.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && Et.b.IridescenceTextureEnabled && tt.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(tt) {
          return this._texture === tt || this._thicknessTexture === tt
        }
        getActiveTextures(tt) {
          this._texture && tt.push(this._texture), this._thicknessTexture && tt.push(this._thicknessTexture)
        }
        getAnimatables(tt) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && tt.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && tt.push(this._thicknessTexture)
        }
        dispose(tt) {
          tt && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(tt, pt, ht) {
          return tt.IRIDESCENCE && pt.addFallback(ht++, "IRIDESCENCE"), ht
        }
        getSamplers(tt) {
          tt.push("iridescenceSampler", "iridescenceThicknessSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vIridescenceParams",
              size: 4,
              type: "vec4"
            }, {
              name: "vIridescenceInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "iridescenceMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "iridescenceThicknessMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(mt[Symbol.metadata] ?? null) : void 0;
        Rt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], At = [(0, Ct.I)()], bt = [(0, Ct.I)()], Ut = [(0, Ct.I)()], Gt = [(0, Ct.I)()], et = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], (0, Mt.h)(tt, null, Rt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, pt) => {
              tt.isEnabled = pt
            }
          },
          metadata: pt
        }, Tt, Ot), (0, Mt.h)(tt, null, et, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, pt) => {
              tt.texture = pt
            }
          },
          metadata: pt
        }, Yt, Bt), (0, Mt.h)(tt, null, kt, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "thicknessTexture" in tt,
            get: tt => tt.thicknessTexture,
            set: (tt, pt) => {
              tt.thicknessTexture = pt
            }
          },
          metadata: pt
        }, Dt, jt), (0, Mt.h)(null, null, At, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, pt) => {
              tt.intensity = pt
            }
          },
          metadata: pt
        }, rt, ft), (0, Mt.h)(null, null, bt, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "minimumThickness" in tt,
            get: tt => tt.minimumThickness,
            set: (tt, pt) => {
              tt.minimumThickness = pt
            }
          },
          metadata: pt
        }, Kt, it), (0, Mt.h)(null, null, Ut, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "maximumThickness" in tt,
            get: tt => tt.maximumThickness,
            set: (tt, pt) => {
              tt.maximumThickness = pt
            }
          },
          metadata: pt
        }, qt, ot), (0, Mt.h)(null, null, Gt, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "indexOfRefraction" in tt,
            get: tt => tt.indexOfRefraction,
            set: (tt, pt) => {
              tt.indexOfRefraction = pt
            }
          },
          metadata: pt
        }, It, Qt), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt._DefaultMinimumThickness = 100, tt._DefaultMaximumThickness = 400, tt._DefaultIndexOfRefraction = 1.3, tt
    })();
    class Rp extends Zt.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let Ap = (() => {
      var tt, pt, ht, Lt;
      let Rt, At, bt, Ut, Gt, et = yt.d,
        kt = [],
        mt = [],
        Tt = [],
        Ot = [],
        rt = [],
        ft = [],
        Kt = [],
        it = [],
        qt = [],
        ot = [];
      return tt = class extends et {
        get isEnabled() {
          return (0, Mt.c)(this, pt, "f")
        }
        set isEnabled(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        set angle(tt) {
          this.direction.x = Math.cos(tt), this.direction.y = Math.sin(tt)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, Mt.c)(this, ht, "f")
        }
        set texture(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get legacy() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set legacy(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        _markAllSubMeshesAsMiscDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(tt) {
          let Rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(tt, "PBRAnisotropic", 110, new Rp, Rt), this._isEnabled = !1, pt.set(this, (0, Mt.l)(this, kt, !1)), this.intensity = ((0, Mt.l)(this, mt), (0, Mt.l)(this, Tt, 1)), this.direction = ((0, Mt.l)(this, Ot), (0, Mt.l)(this, rt, new nt.p(1, 0))), this._texture = ((0, Mt.l)(this, ft), null), ht.set(this, (0, Mt.l)(this, Kt, null)), this._legacy = ((0, Mt.l)(this, it), !1), Lt.set(this, (0, Mt.l)(this, qt, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Mt.l)(this, ot), this._internalMarkAllSubMeshesAsTexturesDirty = tt._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = tt._dirtyCallbacks[16]
        }
        isReadyForSubMesh(tt, pt) {
          return !this._isEnabled || !(tt._areTexturesDirty && pt.texturesEnabled && this._texture && Et.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(tt, pt, ht) {
          this._isEnabled ? (tt.ANISOTROPIC = this._isEnabled, this._isEnabled && !ht.isVerticesDataPresent(vt.l.TangentKind) && (tt._needUVs = !0, tt.MAINUV1 = !0), tt._areTexturesDirty && pt.texturesEnabled && (this._texture && Et.b.AnisotropicTextureEnabled ? (0, Jt.cb)(this._texture, tt, "ANISOTROPIC_TEXTURE") : tt.ANISOTROPIC_TEXTURE = !1), tt._areMiscDirty && (tt.ANISOTROPIC_LEGACY = this._legacy)) : (tt.ANISOTROPIC = !1, tt.ANISOTROPIC_TEXTURE = !1, tt.ANISOTROPIC_TEXTUREDIRECTUV = 0, tt.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(tt, pt) {
          if (!this._isEnabled) return;
          const ht = this._material.isFrozen;
          tt.useUbo && ht && tt.isSync || (this._texture && Et.b.AnisotropicTextureEnabled && (tt.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, Jt.y)(this._texture, tt, "anisotropy")), tt.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), pt.texturesEnabled && this._texture && Et.b.AnisotropicTextureEnabled && tt.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(tt) {
          return this._texture === tt
        }
        getActiveTextures(tt) {
          this._texture && tt.push(this._texture)
        }
        getAnimatables(tt) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && tt.push(this._texture)
        }
        dispose(tt) {
          tt && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(tt, pt, ht) {
          return tt.ANISOTROPIC && pt.addFallback(ht++, "ANISOTROPIC"), ht
        }
        getSamplers(tt) {
          tt.push("anisotropySampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vAnisotropy",
              size: 3,
              type: "vec3"
            }, {
              name: "vAnisotropyInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "anisotropyMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
        parse(tt, pt, ht) {
          super.parse(tt, pt, ht), void 0 === tt.legacy && (this.legacy = !0)
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(et[Symbol.metadata] ?? null) : void 0;
        Rt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], At = [(0, Ct.I)()], bt = [(0, Ct.D)()], Ut = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Gt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], (0, Mt.h)(tt, null, Rt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, pt) => {
              tt.isEnabled = pt
            }
          },
          metadata: pt
        }, kt, mt), (0, Mt.h)(tt, null, Ut, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, pt) => {
              tt.texture = pt
            }
          },
          metadata: pt
        }, Kt, it), (0, Mt.h)(tt, null, Gt, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: tt => "legacy" in tt,
            get: tt => tt.legacy,
            set: (tt, pt) => {
              tt.legacy = pt
            }
          },
          metadata: pt
        }, qt, ot), (0, Mt.h)(null, null, At, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, pt) => {
              tt.intensity = pt
            }
          },
          metadata: pt
        }, Tt, Ot), (0, Mt.h)(null, null, bt, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: tt => "direction" in tt,
            get: tt => tt.direction,
            set: (tt, pt) => {
              tt.direction = pt
            }
          },
          metadata: pt
        }, rt, ft), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt
    })();
    class bp extends Zt.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let Up = (() => {
      var tt, pt, ht, Lt, Rt, At, bt, Ut;
      let Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it = yt.d,
        qt = [],
        ot = [],
        It = [],
        Qt = [],
        Yt = [],
        Bt = [],
        Dt = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [];
      return tt = class extends it {
        get isEnabled() {
          return (0, Mt.c)(this, pt, "f")
        }
        set isEnabled(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, Mt.c)(this, ht, "f")
        }
        set linkSheenWithAlbedo(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get texture() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set texture(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Mt.c)(this, Rt, "f")
        }
        set useRoughnessFromMainTexture(tt) {
          (0, Mt.e)(this, Rt, tt, "f")
        }
        get roughness() {
          return (0, Mt.c)(this, At, "f")
        }
        set roughness(tt) {
          (0, Mt.e)(this, At, tt, "f")
        }
        get textureRoughness() {
          return (0, Mt.c)(this, bt, "f")
        }
        set textureRoughness(tt) {
          (0, Mt.e)(this, bt, tt, "f")
        }
        get albedoScaling() {
          return (0, Mt.c)(this, Ut, "f")
        }
        set albedoScaling(tt) {
          (0, Mt.e)(this, Ut, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(tt) {
          let Gt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(tt, "Sheen", 120, new bp, Gt), this._isEnabled = !1, pt.set(this, (0, Mt.l)(this, qt, !1)), this._linkSheenWithAlbedo = ((0, Mt.l)(this, ot), !1), ht.set(this, (0, Mt.l)(this, It, !1)), this.intensity = ((0, Mt.l)(this, Qt), (0, Mt.l)(this, Yt, 1)), this.color = ((0, Mt.l)(this, Bt), (0, Mt.l)(this, Dt, Ht.c.White())), this._texture = ((0, Mt.l)(this, jt), null), Lt.set(this, (0, Mt.l)(this, lt, null)), this._useRoughnessFromMainTexture = ((0, Mt.l)(this, Xt), !0), Rt.set(this, (0, Mt.l)(this, st, !0)), this._roughness = ((0, Mt.l)(this, dt), null), At.set(this, (0, Mt.l)(this, Wt, null)), this._textureRoughness = ((0, Mt.l)(this, ut), null), bt.set(this, (0, Mt.l)(this, Pt, null)), this._albedoScaling = ((0, Mt.l)(this, gt), !1), Ut.set(this, (0, Mt.l)(this, Ft, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Mt.l)(this, nt), this._internalMarkAllSubMeshesAsTexturesDirty = tt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, pt) {
          if (!this._isEnabled) return !0;
          if (tt._areTexturesDirty && pt.texturesEnabled) {
            if (this._texture && Et.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Et.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(tt, pt) {
          this._isEnabled ? (tt.SHEEN = !0, tt.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, tt.SHEEN_ROUGHNESS = null !== this._roughness, tt.SHEEN_ALBEDOSCALING = this._albedoScaling, tt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, tt._areTexturesDirty && pt.texturesEnabled && (this._texture && Et.b.SheenTextureEnabled ? ((0, Jt.cb)(this._texture, tt, "SHEEN_TEXTURE"), tt.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : tt.SHEEN_TEXTURE = !1, this._textureRoughness && Et.b.SheenTextureEnabled ? (0, Jt.cb)(this._textureRoughness, tt, "SHEEN_TEXTURE_ROUGHNESS") : tt.SHEEN_TEXTURE_ROUGHNESS = !1)) : (tt.SHEEN = !1, tt.SHEEN_TEXTURE = !1, tt.SHEEN_TEXTURE_ROUGHNESS = !1, tt.SHEEN_LINKWITHALBEDO = !1, tt.SHEEN_ROUGHNESS = !1, tt.SHEEN_ALBEDOSCALING = !1, tt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, tt.SHEEN_GAMMATEXTURE = !1, tt.SHEEN_TEXTUREDIRECTUV = 0, tt.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(tt, pt, ht, Lt) {
          if (!this._isEnabled) return;
          const Rt = Lt.materialDefines,
            At = this._material.isFrozen;
          tt.useUbo && At && tt.isSync || ((this._texture || this._textureRoughness) && Et.b.SheenTextureEnabled && (tt.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Jt.y)(this._texture, tt, "sheen"), this._textureRoughness && !Rt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Jt.y)(this._textureRoughness, tt, "sheenRoughness")), tt.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && tt.updateFloat("vSheenRoughness", this._roughness)), pt.texturesEnabled && (this._texture && Et.b.SheenTextureEnabled && tt.setTexture("sheenSampler", this._texture), this._textureRoughness && !Rt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && Et.b.SheenTextureEnabled && tt.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(tt) {
          return this._texture === tt || this._textureRoughness === tt
        }
        getActiveTextures(tt) {
          this._texture && tt.push(this._texture), this._textureRoughness && tt.push(this._textureRoughness)
        }
        getAnimatables(tt) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && tt.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && tt.push(this._textureRoughness)
        }
        dispose(tt) {
          tt && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(tt, pt, ht) {
          return tt.SHEEN && pt.addFallback(ht++, "SHEEN"), ht
        }
        getSamplers(tt) {
          tt.push("sheenSampler", "sheenRoughnessSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vSheenColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vSheenRoughness",
              size: 1,
              type: "float"
            }, {
              name: "vSheenInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "sheenMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "sheenRoughnessMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, Rt = new WeakMap, At = new WeakMap, bt = new WeakMap, Ut = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(it[Symbol.metadata] ?? null) : void 0;
        Gt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], et = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, Ct.I)()], mt = [(0, Ct.m)()], Tt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Ot = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ft = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], (0, Mt.h)(tt, null, Gt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, pt) => {
              tt.isEnabled = pt
            }
          },
          metadata: pt
        }, qt, ot), (0, Mt.h)(tt, null, et, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: tt => "linkSheenWithAlbedo" in tt,
            get: tt => tt.linkSheenWithAlbedo,
            set: (tt, pt) => {
              tt.linkSheenWithAlbedo = pt
            }
          },
          metadata: pt
        }, It, Qt), (0, Mt.h)(tt, null, Tt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, pt) => {
              tt.texture = pt
            }
          },
          metadata: pt
        }, lt, Xt), (0, Mt.h)(tt, null, Ot, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMainTexture" in tt,
            get: tt => tt.useRoughnessFromMainTexture,
            set: (tt, pt) => {
              tt.useRoughnessFromMainTexture = pt
            }
          },
          metadata: pt
        }, st, dt), (0, Mt.h)(tt, null, rt, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughness" in tt,
            get: tt => tt.roughness,
            set: (tt, pt) => {
              tt.roughness = pt
            }
          },
          metadata: pt
        }, Wt, ut), (0, Mt.h)(tt, null, ft, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "textureRoughness" in tt,
            get: tt => tt.textureRoughness,
            set: (tt, pt) => {
              tt.textureRoughness = pt
            }
          },
          metadata: pt
        }, Pt, gt), (0, Mt.h)(tt, null, Kt, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: tt => "albedoScaling" in tt,
            get: tt => tt.albedoScaling,
            set: (tt, pt) => {
              tt.albedoScaling = pt
            }
          },
          metadata: pt
        }, Ft, nt), (0, Mt.h)(null, null, kt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, pt) => {
              tt.intensity = pt
            }
          },
          metadata: pt
        }, Yt, Bt), (0, Mt.h)(null, null, mt, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: tt => "color" in tt,
            get: tt => tt.color,
            set: (tt, pt) => {
              tt.color = pt
            }
          },
          metadata: pt
        }, Dt, jt), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt
    })();
    class Gp extends Zt.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let ep = (() => {
      var tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt;
      let it, qt, ot, It, Qt, Yt, Bt, Dt, jt, lt, Xt, st, dt, Wt, ut, Pt, gt, Ft, vt, Zt, Nt, wt, xt, Vt, ct, zt, St, tp, pp, hp, Lp = yt.d,
        Rp = [],
        Ap = [],
        bp = [],
        Up = [],
        ep = [],
        kp = [],
        mp = [],
        Tp = [],
        Op = [],
        rp = [],
        fp = [],
        Kp = [],
        ip = [],
        qp = [],
        op = [],
        Ip = [],
        Qp = [],
        Yp = [],
        Bp = [],
        Dp = [],
        Mp = [],
        Cp = [],
        jp = [],
        lp = [],
        Xp = [],
        sp = [],
        dp = [],
        Wp = [],
        Pp = [],
        gp = [],
        Fp = [],
        np = [],
        vp = [],
        Zp = [],
        yp = [],
        Np = [],
        wp = [],
        xp = [],
        Hp = [],
        Vp = [],
        cp = [],
        zp = [],
        ap = [],
        Ep = [],
        Sp = [],
        Jp = [],
        th = [],
        ph = [],
        hh = [],
        Lh = [],
        Rh = [],
        Ah = [],
        bh = [],
        Uh = [],
        Gh = [],
        eh = [],
        kh = [],
        mh = [],
        Th = [],
        Oh = [];
      return tt = class extends Lp {
        get isRefractionEnabled() {
          return (0, Mt.c)(this, pt, "f")
        }
        set isRefractionEnabled(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        get isTranslucencyEnabled() {
          return (0, Mt.c)(this, ht, "f")
        }
        set isTranslucencyEnabled(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get isDispersionEnabled() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set isDispersionEnabled(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        get isScatteringEnabled() {
          return (0, Mt.c)(this, Rt, "f")
        }
        set isScatteringEnabled(tt) {
          (0, Mt.e)(this, Rt, tt, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(tt) {
          this._scene.enableSubSurfaceForPrePass() && tt && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(tt))
        }
        get useAlbedoToTintRefraction() {
          return (0, Mt.c)(this, At, "f")
        }
        set useAlbedoToTintRefraction(tt) {
          (0, Mt.e)(this, At, tt, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, Mt.c)(this, bt, "f")
        }
        set useAlbedoToTintTranslucency(tt) {
          (0, Mt.e)(this, bt, tt, "f")
        }
        get thicknessTexture() {
          return (0, Mt.c)(this, Ut, "f")
        }
        set thicknessTexture(tt) {
          (0, Mt.e)(this, Ut, tt, "f")
        }
        get refractionTexture() {
          return (0, Mt.c)(this, Gt, "f")
        }
        set refractionTexture(tt) {
          (0, Mt.e)(this, Gt, tt, "f")
        }
        get indexOfRefraction() {
          return (0, Mt.c)(this, et, "f")
        }
        set indexOfRefraction(tt) {
          (0, Mt.e)(this, et, tt, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(tt) {
          const pt = tt >= 1 ? tt : -1;
          this._volumeIndexOfRefraction !== pt && (this._volumeIndexOfRefraction = pt, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, Mt.c)(this, kt, "f")
        }
        set invertRefractionY(tt) {
          (0, Mt.e)(this, kt, tt, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, Mt.c)(this, mt, "f")
        }
        set linkRefractionWithTransparency(tt) {
          (0, Mt.e)(this, mt, tt, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, Mt.c)(this, Tt, "f")
        }
        set useMaskFromThicknessTexture(tt) {
          (0, Mt.e)(this, Tt, tt, "f")
        }
        get refractionIntensityTexture() {
          return (0, Mt.c)(this, Ot, "f")
        }
        set refractionIntensityTexture(tt) {
          (0, Mt.e)(this, Ot, tt, "f")
        }
        get translucencyIntensityTexture() {
          return (0, Mt.c)(this, rt, "f")
        }
        set translucencyIntensityTexture(tt) {
          (0, Mt.e)(this, rt, tt, "f")
        }
        get translucencyColorTexture() {
          return (0, Mt.c)(this, ft, "f")
        }
        set translucencyColorTexture(tt) {
          (0, Mt.e)(this, ft, tt, "f")
        }
        get useGltfStyleTextures() {
          return (0, Mt.c)(this, Kt, "f")
        }
        set useGltfStyleTextures(tt) {
          (0, Mt.e)(this, Kt, tt, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(tt) {
          this.legacyTranslucency = tt
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        _markScenePrePassDirty() {
          this._enable(this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled), this._internalMarkAllSubMeshesAsTexturesDirty(), this._internalMarkScenePrePassDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(it) {
          let qt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(it, "PBRSubSurface", 130, new Gp, qt), this._isRefractionEnabled = !1, pt.set(this, (0, Mt.l)(this, Rp, !1)), this._isTranslucencyEnabled = ((0, Mt.l)(this, Ap), !1), ht.set(this, (0, Mt.l)(this, bp, !1)), this._isDispersionEnabled = ((0, Mt.l)(this, Up), !1), Lt.set(this, (0, Mt.l)(this, ep, !1)), this._isScatteringEnabled = ((0, Mt.l)(this, kp), !1), Rt.set(this, (0, Mt.l)(this, mp, !1)), this._scatteringDiffusionProfileIndex = ((0, Mt.l)(this, Tp), (0, Mt.l)(this, Op, 0)), this.refractionIntensity = ((0, Mt.l)(this, rp), (0, Mt.l)(this, fp, 1)), this.translucencyIntensity = ((0, Mt.l)(this, Kp), (0, Mt.l)(this, ip, 1)), this._useAlbedoToTintRefraction = ((0, Mt.l)(this, qp), !1), At.set(this, (0, Mt.l)(this, op, !1)), this._useAlbedoToTintTranslucency = ((0, Mt.l)(this, Ip), !1), bt.set(this, (0, Mt.l)(this, Qp, !1)), this._thicknessTexture = ((0, Mt.l)(this, Yp), null), Ut.set(this, (0, Mt.l)(this, Bp, null)), this._refractionTexture = ((0, Mt.l)(this, Dp), null), Gt.set(this, (0, Mt.l)(this, Mp, null)), this._indexOfRefraction = ((0, Mt.l)(this, Cp), 1.5), et.set(this, (0, Mt.l)(this, jp, 1.5)), this._volumeIndexOfRefraction = ((0, Mt.l)(this, lp), (0, Mt.l)(this, Xp, -1)), this._invertRefractionY = ((0, Mt.l)(this, sp), !1), kt.set(this, (0, Mt.l)(this, dp, !1)), this._linkRefractionWithTransparency = ((0, Mt.l)(this, Wp), !1), mt.set(this, (0, Mt.l)(this, Pp, !1)), this.minimumThickness = ((0, Mt.l)(this, gp), (0, Mt.l)(this, Fp, 0)), this.maximumThickness = ((0, Mt.l)(this, np), (0, Mt.l)(this, vp, 1)), this.useThicknessAsDepth = ((0, Mt.l)(this, Zp), (0, Mt.l)(this, yp, !1)), this.tintColor = ((0, Mt.l)(this, Np), (0, Mt.l)(this, wp, Ht.c.White())), this.tintColorAtDistance = ((0, Mt.l)(this, xp), (0, Mt.l)(this, Hp, 1)), this.dispersion = ((0, Mt.l)(this, Vp), (0, Mt.l)(this, cp, 0)), this.diffusionDistance = ((0, Mt.l)(this, zp), (0, Mt.l)(this, ap, Ht.c.White())), this._useMaskFromThicknessTexture = ((0, Mt.l)(this, Ep), !1), Tt.set(this, (0, Mt.l)(this, Sp, !1)), this._refractionIntensityTexture = ((0, Mt.l)(this, Jp), null), Ot.set(this, (0, Mt.l)(this, th, null)), this._translucencyIntensityTexture = ((0, Mt.l)(this, ph), null), rt.set(this, (0, Mt.l)(this, hh, null)), this.translucencyColor = ((0, Mt.l)(this, Lh), (0, Mt.l)(this, Rh, null)), this._translucencyColorTexture = ((0, Mt.l)(this, Ah), null), ft.set(this, (0, Mt.l)(this, bh, null)), this._useGltfStyleTextures = ((0, Mt.l)(this, Uh), !0), Kt.set(this, (0, Mt.l)(this, Gh, !0)), this.applyAlbedoAfterSubSurface = ((0, Mt.l)(this, eh), (0, Mt.l)(this, kh, tt.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, Mt.l)(this, mh), (0, Mt.l)(this, Th, tt.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, Mt.l)(this, Oh), this._scene = it.bJ(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = it._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = it._dirtyCallbacks[32]
        }
        isReadyForSubMesh(tt, pt) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (tt._areTexturesDirty && pt.texturesEnabled) {
            if (this._thicknessTexture && Et.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && Et.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && Et.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && Et.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const tt = this._getRefractionTexture(pt);
            if (tt && Et.b.RefractionTextureEnabled && !tt.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(tt, pt) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return tt.SUBSURFACE = !1, tt.SS_DISPERSION = !1, tt.SS_TRANSLUCENCY = !1, tt.SS_SCATTERING = !1, tt.SS_REFRACTION = !1, tt.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_THICKNESSANDMASK_TEXTURE = !1, tt.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, tt.SS_HAS_THICKNESS = !1, tt.SS_REFRACTIONINTENSITY_TEXTURE = !1, tt.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, tt.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, tt.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, tt.SS_REFRACTIONMAP_3D = !1, tt.SS_REFRACTIONMAP_OPPOSITEZ = !1, tt.SS_LODINREFRACTIONALPHA = !1, tt.SS_GAMMAREFRACTION = !1, tt.SS_RGBDREFRACTION = !1, tt.SS_LINEARSPECULARREFRACTION = !1, tt.SS_LINKREFRACTIONTOTRANSPARENCY = !1, tt.SS_ALBEDOFORREFRACTIONTINT = !1, tt.SS_ALBEDOFORTRANSLUCENCYTINT = !1, tt.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, tt.SS_USE_THICKNESS_AS_DEPTH = !1, tt.SS_USE_GLTF_TEXTURES = !1, tt.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, tt.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, tt.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(tt.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (tt._areTexturesDirty) {
            if (tt.SUBSURFACE = !0, tt.SS_DISPERSION = this._isDispersionEnabled, tt.SS_TRANSLUCENCY = this._isTranslucencyEnabled, tt.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, tt.SS_SCATTERING = this._isScatteringEnabled, tt.SS_THICKNESSANDMASK_TEXTURE = !1, tt.SS_REFRACTIONINTENSITY_TEXTURE = !1, tt.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, tt.SS_HAS_THICKNESS = !1, tt.SS_USE_GLTF_TEXTURES = !1, tt.SS_REFRACTION = !1, tt.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_REFRACTIONMAP_3D = !1, tt.SS_GAMMAREFRACTION = !1, tt.SS_RGBDREFRACTION = !1, tt.SS_LINEARSPECULARREFRACTION = !1, tt.SS_REFRACTIONMAP_OPPOSITEZ = !1, tt.SS_LODINREFRACTIONALPHA = !1, tt.SS_LINKREFRACTIONTOTRANSPARENCY = !1, tt.SS_ALBEDOFORREFRACTIONTINT = !1, tt.SS_ALBEDOFORTRANSLUCENCYTINT = !1, tt.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, tt.SS_USE_THICKNESS_AS_DEPTH = !1, tt.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, tt.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, tt._areTexturesDirty && pt.texturesEnabled && (this._thicknessTexture && Et.b.ThicknessTextureEnabled && (0, Jt.cb)(this._thicknessTexture, tt, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && Et.b.RefractionIntensityTextureEnabled && (0, Jt.cb)(this._refractionIntensityTexture, tt, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && Et.b.TranslucencyIntensityTextureEnabled && (0, Jt.cb)(this._translucencyIntensityTexture, tt, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && Et.b.TranslucencyColorTextureEnabled && ((0, Jt.cb)(this._translucencyColorTexture, tt, "SS_TRANSLUCENCYCOLOR_TEXTURE"), tt.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), tt.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, tt.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, tt.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, tt.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && pt.texturesEnabled) {
              const ht = this._getRefractionTexture(pt);
              ht && Et.b.RefractionTextureEnabled && (tt.SS_REFRACTION = !0, tt.SS_REFRACTIONMAP_3D = ht.isCube, tt.SS_GAMMAREFRACTION = ht.gammaSpace, tt.SS_RGBDREFRACTION = ht.isRGBD, tt.SS_LINEARSPECULARREFRACTION = ht.linearSpecularLOD, tt.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && ht.isCube ? !ht.invertZ : ht.invertZ, tt.SS_LODINREFRACTIONALPHA = ht.lodLevelInAlpha, tt.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, tt.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, tt.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = ht.isCube && ht.boundingBoxSize, tt.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (tt.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(tt, pt, ht, Lt) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) tt.updateFloat2("vThicknessParam", 0, 0);
            else {
              Lt.getRenderingMesh().getWorldMatrix().decompose(nt.n.ar[0]);
              const pt = Math.max(Math.abs(nt.n.ar[0].x), Math.abs(nt.n.ar[0].y), Math.abs(nt.n.ar[0].z));
              tt.updateFloat2("vThicknessParam", this.minimumThickness * pt, (this.maximumThickness - this.minimumThickness) * pt)
            }
        }
        bindForSubMesh(tt, pt, ht, Lt) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const Rt = Lt.materialDefines,
            At = this._material.isFrozen,
            bt = this._material.realTimeFiltering,
            Ut = Rt.LODBASEDMICROSFURACE,
            Gt = this._getRefractionTexture(pt);
          if (!tt.useUbo || !At || !tt.isSync) {
            if (this._thicknessTexture && Et.b.ThicknessTextureEnabled && (tt.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, Jt.y)(this._thicknessTexture, tt, "thickness")), this._refractionIntensityTexture && Et.b.RefractionIntensityTextureEnabled && Rt.SS_REFRACTIONINTENSITY_TEXTURE && (tt.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, Jt.y)(this._refractionIntensityTexture, tt, "refractionIntensity")), this._translucencyColorTexture && Et.b.TranslucencyColorTextureEnabled && Rt.SS_TRANSLUCENCYCOLOR_TEXTURE && (tt.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, Jt.y)(this._translucencyColorTexture, tt, "translucencyColor")), this._translucencyIntensityTexture && Et.b.TranslucencyIntensityTextureEnabled && Rt.SS_TRANSLUCENCYINTENSITY_TEXTURE && (tt.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, Jt.y)(this._translucencyIntensityTexture, tt, "translucencyIntensity")), Gt && Et.b.RefractionTextureEnabled) {
              tt.kLt("refractionMatrix", Gt.getRefractionTextureMatrix());
              let pt = 1;
              Gt.isCube || Gt.depth && (pt = Gt.depth);
              const ht = Gt.getSize().width,
                Lt = this.volumeIndexOfRefraction;
              if (tt.updateFloat4("vRefractionInfos", Gt.level, 1 / Lt, pt, this._invertRefractionY ? -1 : 1), tt.updateFloat4("vRefractionMicrosurfaceInfos", ht, Gt.lodGenerationScale, Gt.lodGenerationOffset, 1 / this.indexOfRefraction), bt && tt.updateFloat2("vRefractionFilteringInfo", ht, Math.log2(ht)), Gt.boundingBoxSize) {
                const pt = Gt;
                tt.updateVector3("vRefractionPosition", pt.boundingBoxPosition), tt.updateVector3("vRefractionSize", pt.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && tt.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), tt.updateColor3("vDiffusionDistance", this.diffusionDistance), tt.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), tt.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), tt.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), tt.updateFloat("dispersion", this.dispersion)
          }
          pt.texturesEnabled && (this._thicknessTexture && Et.b.ThicknessTextureEnabled && tt.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && Et.b.RefractionIntensityTextureEnabled && Rt.SS_REFRACTIONINTENSITY_TEXTURE && tt.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && Et.b.TranslucencyIntensityTextureEnabled && Rt.SS_TRANSLUCENCYINTENSITY_TEXTURE && tt.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && Et.b.TranslucencyColorTextureEnabled && Rt.SS_TRANSLUCENCYCOLOR_TEXTURE && tt.setTexture("translucencyColorSampler", this._translucencyColorTexture), Gt && Et.b.RefractionTextureEnabled && (Ut ? tt.setTexture("refractionSampler", Gt) : (tt.setTexture("refractionSampler", Gt._lodTextureMid || Gt), tt.setTexture("refractionSamplerLow", Gt._lodTextureLow || Gt), tt.setTexture("refractionSamplerHigh", Gt._lodTextureHigh || Gt))))
        }
        _getRefractionTexture(tt) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? tt.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(tt) {
          Et.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && tt.push(this._refractionTexture)
        }
        hasTexture(tt) {
          return this._thicknessTexture === tt || (this._refractionTexture === tt || (this._refractionIntensityTexture === tt || (this._translucencyIntensityTexture === tt || this._translucencyColorTexture === tt)))
        }
        hasRenderTargetTextures() {
          return !!(Et.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(tt) {
          this._thicknessTexture && tt.push(this._thicknessTexture), this._refractionTexture && tt.push(this._refractionTexture), this._refractionIntensityTexture && tt.push(this._refractionIntensityTexture), this._translucencyColorTexture && tt.push(this._translucencyColorTexture), this._translucencyIntensityTexture && tt.push(this._translucencyIntensityTexture)
        }
        getAnimatables(tt) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && tt.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && tt.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && tt.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && tt.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && tt.push(this._translucencyIntensityTexture)
        }
        dispose(tt) {
          tt && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(tt, pt, ht) {
          return tt.SS_SCATTERING && pt.addFallback(ht++, "SS_SCATTERING"), tt.SS_TRANSLUCENCY && pt.addFallback(ht++, "SS_TRANSLUCENCY"), ht
        }
        getSamplers(tt) {
          tt.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
        }
        getUniforms() {
          return {
            ubo: [{
              name: "vRefractionMicrosurfaceInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "vRefractionFilteringInfo",
              size: 2,
              type: "vec2"
            }, {
              name: "vTranslucencyIntensityInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vRefractionInfos",
              size: 4,
              type: "vec4"
            }, {
              name: "refractionMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vThicknessInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "vRefractionIntensityInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "thicknessMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "refractionIntensityMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "translucencyIntensityMatrix",
              size: 16,
              type: "mat4"
            }, {
              name: "vThicknessParam",
              size: 2,
              type: "vec2"
            }, {
              name: "vDiffusionDistance",
              size: 3,
              type: "vec3"
            }, {
              name: "vTintColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vSubSurfaceIntensity",
              size: 3,
              type: "vec3"
            }, {
              name: "vRefractionPosition",
              size: 3,
              type: "vec3"
            }, {
              name: "vRefractionSize",
              size: 3,
              type: "vec3"
            }, {
              name: "scatteringDiffusionProfile",
              size: 1,
              type: "float"
            }, {
              name: "dispersion",
              size: 1,
              type: "float"
            }, {
              name: "vTranslucencyColor",
              size: 4,
              type: "vec4"
            }, {
              name: "vTranslucencyColorInfos",
              size: 2,
              type: "vec2"
            }, {
              name: "translucencyColorMatrix",
              size: 16,
              type: "mat4"
            }]
          }
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, Rt = new WeakMap, At = new WeakMap, bt = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, et = new WeakMap, kt = new WeakMap, mt = new WeakMap, Tt = new WeakMap, Ot = new WeakMap, rt = new WeakMap, ft = new WeakMap, Kt = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Lp[Symbol.metadata] ?? null) : void 0;
        it = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], It = [(0, Ct.I)(), (0, Ct.g)("_markScenePrePassDirty")], Qt = [(0, Ct.I)()], Yt = [(0, Ct.I)()], Bt = [(0, Ct.I)()], Dt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], jt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Xt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], st = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], dt = [(0, Ct.I)()], Wt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ut = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, Ct.I)()], gt = [(0, Ct.I)()], Ft = [(0, Ct.I)()], vt = [(0, Ct.m)()], Zt = [(0, Ct.I)()], Nt = [(0, Ct.I)()], wt = [(0, Ct.m)()], xt = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Vt = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, Ct.m)()], St = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], tp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], pp = [(0, Ct.I)()], hp = [(0, Ct.I)()], (0, Mt.h)(tt, null, it, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isRefractionEnabled" in tt,
            get: tt => tt.isRefractionEnabled,
            set: (tt, pt) => {
              tt.isRefractionEnabled = pt
            }
          },
          metadata: pt
        }, Rp, Ap), (0, Mt.h)(tt, null, qt, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isTranslucencyEnabled" in tt,
            get: tt => tt.isTranslucencyEnabled,
            set: (tt, pt) => {
              tt.isTranslucencyEnabled = pt
            }
          },
          metadata: pt
        }, bp, Up), (0, Mt.h)(tt, null, ot, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isDispersionEnabled" in tt,
            get: tt => tt.isDispersionEnabled,
            set: (tt, pt) => {
              tt.isDispersionEnabled = pt
            }
          },
          metadata: pt
        }, ep, kp), (0, Mt.h)(tt, null, It, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isScatteringEnabled" in tt,
            get: tt => tt.isScatteringEnabled,
            set: (tt, pt) => {
              tt.isScatteringEnabled = pt
            }
          },
          metadata: pt
        }, mp, Tp), (0, Mt.h)(tt, null, Dt, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlbedoToTintRefraction" in tt,
            get: tt => tt.useAlbedoToTintRefraction,
            set: (tt, pt) => {
              tt.useAlbedoToTintRefraction = pt
            }
          },
          metadata: pt
        }, op, Ip), (0, Mt.h)(tt, null, jt, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlbedoToTintTranslucency" in tt,
            get: tt => tt.useAlbedoToTintTranslucency,
            set: (tt, pt) => {
              tt.useAlbedoToTintTranslucency = pt
            }
          },
          metadata: pt
        }, Qp, Yp), (0, Mt.h)(tt, null, lt, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "thicknessTexture" in tt,
            get: tt => tt.thicknessTexture,
            set: (tt, pt) => {
              tt.thicknessTexture = pt
            }
          },
          metadata: pt
        }, Bp, Dp), (0, Mt.h)(tt, null, Xt, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "refractionTexture" in tt,
            get: tt => tt.refractionTexture,
            set: (tt, pt) => {
              tt.refractionTexture = pt
            }
          },
          metadata: pt
        }, Mp, Cp), (0, Mt.h)(tt, null, st, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "indexOfRefraction" in tt,
            get: tt => tt.indexOfRefraction,
            set: (tt, pt) => {
              tt.indexOfRefraction = pt
            }
          },
          metadata: pt
        }, jp, lp), (0, Mt.h)(tt, null, Wt, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertRefractionY" in tt,
            get: tt => tt.invertRefractionY,
            set: (tt, pt) => {
              tt.invertRefractionY = pt
            }
          },
          metadata: pt
        }, dp, Wp), (0, Mt.h)(tt, null, ut, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: tt => "linkRefractionWithTransparency" in tt,
            get: tt => tt.linkRefractionWithTransparency,
            set: (tt, pt) => {
              tt.linkRefractionWithTransparency = pt
            }
          },
          metadata: pt
        }, Pp, gp), (0, Mt.h)(tt, null, xt, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useMaskFromThicknessTexture" in tt,
            get: tt => tt.useMaskFromThicknessTexture,
            set: (tt, pt) => {
              tt.useMaskFromThicknessTexture = pt
            }
          },
          metadata: pt
        }, Sp, Jp), (0, Mt.h)(tt, null, Vt, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "refractionIntensityTexture" in tt,
            get: tt => tt.refractionIntensityTexture,
            set: (tt, pt) => {
              tt.refractionIntensityTexture = pt
            }
          },
          metadata: pt
        }, th, ph), (0, Mt.h)(tt, null, ct, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyIntensityTexture" in tt,
            get: tt => tt.translucencyIntensityTexture,
            set: (tt, pt) => {
              tt.translucencyIntensityTexture = pt
            }
          },
          metadata: pt
        }, hh, Lh), (0, Mt.h)(tt, null, St, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyColorTexture" in tt,
            get: tt => tt.translucencyColorTexture,
            set: (tt, pt) => {
              tt.translucencyColorTexture = pt
            }
          },
          metadata: pt
        }, bh, Uh), (0, Mt.h)(tt, null, tp, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: tt => "useGltfStyleTextures" in tt,
            get: tt => tt.useGltfStyleTextures,
            set: (tt, pt) => {
              tt.useGltfStyleTextures = pt
            }
          },
          metadata: pt
        }, Gh, eh), (0, Mt.h)(null, null, Qt, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: tt => "_scatteringDiffusionProfileIndex" in tt,
            get: tt => tt._scatteringDiffusionProfileIndex,
            set: (tt, pt) => {
              tt._scatteringDiffusionProfileIndex = pt
            }
          },
          metadata: pt
        }, Op, rp), (0, Mt.h)(null, null, Yt, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "refractionIntensity" in tt,
            get: tt => tt.refractionIntensity,
            set: (tt, pt) => {
              tt.refractionIntensity = pt
            }
          },
          metadata: pt
        }, fp, Kp), (0, Mt.h)(null, null, Bt, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyIntensity" in tt,
            get: tt => tt.translucencyIntensity,
            set: (tt, pt) => {
              tt.translucencyIntensity = pt
            }
          },
          metadata: pt
        }, ip, qp), (0, Mt.h)(null, null, dt, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "_volumeIndexOfRefraction" in tt,
            get: tt => tt._volumeIndexOfRefraction,
            set: (tt, pt) => {
              tt._volumeIndexOfRefraction = pt
            }
          },
          metadata: pt
        }, Xp, sp), (0, Mt.h)(null, null, Pt, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "minimumThickness" in tt,
            get: tt => tt.minimumThickness,
            set: (tt, pt) => {
              tt.minimumThickness = pt
            }
          },
          metadata: pt
        }, Fp, np), (0, Mt.h)(null, null, gt, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "maximumThickness" in tt,
            get: tt => tt.maximumThickness,
            set: (tt, pt) => {
              tt.maximumThickness = pt
            }
          },
          metadata: pt
        }, vp, Zp), (0, Mt.h)(null, null, Ft, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: tt => "useThicknessAsDepth" in tt,
            get: tt => tt.useThicknessAsDepth,
            set: (tt, pt) => {
              tt.useThicknessAsDepth = pt
            }
          },
          metadata: pt
        }, yp, Np), (0, Mt.h)(null, null, vt, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColor" in tt,
            get: tt => tt.tintColor,
            set: (tt, pt) => {
              tt.tintColor = pt
            }
          },
          metadata: pt
        }, wp, xp), (0, Mt.h)(null, null, Zt, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColorAtDistance" in tt,
            get: tt => tt.tintColorAtDistance,
            set: (tt, pt) => {
              tt.tintColorAtDistance = pt
            }
          },
          metadata: pt
        }, Hp, Vp), (0, Mt.h)(null, null, Nt, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: tt => "dispersion" in tt,
            get: tt => tt.dispersion,
            set: (tt, pt) => {
              tt.dispersion = pt
            }
          },
          metadata: pt
        }, cp, zp), (0, Mt.h)(null, null, wt, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "diffusionDistance" in tt,
            get: tt => tt.diffusionDistance,
            set: (tt, pt) => {
              tt.diffusionDistance = pt
            }
          },
          metadata: pt
        }, ap, Ep), (0, Mt.h)(null, null, zt, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyColor" in tt,
            get: tt => tt.translucencyColor,
            set: (tt, pt) => {
              tt.translucencyColor = pt
            }
          },
          metadata: pt
        }, Rh, Ah), (0, Mt.h)(null, null, pp, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: tt => "applyAlbedoAfterSubSurface" in tt,
            get: tt => tt.applyAlbedoAfterSubSurface,
            set: (tt, pt) => {
              tt.applyAlbedoAfterSubSurface = pt
            }
          },
          metadata: pt
        }, kh, mh), (0, Mt.h)(null, null, hp, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: tt => "legacyTranslucency" in tt,
            get: tt => tt.legacyTranslucency,
            set: (tt, pt) => {
              tt.legacyTranslucency = pt
            }
          },
          metadata: pt
        }, Th, Oh), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, tt.DEFAULT_LEGACY_TRANSLUCENCY = !1, tt
    })();
    var kp = ht(45192),
      mp = ht(45170),
      Tp = ht(45205),
      Op = ht(45211),
      rp = ht(45213),
      fp = ht(45217),
      Kp = ht(45224),
      ip = ht(45230),
      qp = ht(44716);
    const op = {
      effect: null,
      subMesh: null
    };
    class Ip extends((0, Kp.e)((0, fp.d)(Zt.d))) {}
    class Qp extends((0, Vt.f)(Ip)) {
      constructor(tt) {
        super(tt), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class Yp extends((0, ip.d)(zt.e)) {}
    let Bp = (() => {
      var tt, pt;
      let Lt, Rt = Yp,
        bt = [],
        Ut = [];
      return tt = class extends Rt {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(tt) {
          this._realTimeFiltering = tt, this.TAt(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(tt) {
          this._realTimeFilteringQuality = tt, this.TAt(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, Mt.c)(this, pt, "f")
        }
        set debugMode(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        constructor(ht, Lt) {
          super(ht, Lt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || tt.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new nt.w(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Ht.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Ht.c(0, 0, 0), this._albedoColor = new Ht.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Ht.c(1, 1, 1), this._reflectionColor = new Ht.c(1, 1, 1), this._emissiveColor = new Ht.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = tt.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new lt.f(16), this._globalAmbientColor = new Ht.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, pt.set(this, (0, Mt.l)(this, bt, 0)), this.debugLimit = ((0, Mt.l)(this, Ut), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new wt(this), this.clearCoat = new pp(this), this.iridescence = new Lp(this), this.anisotropy = new Ap(this), this.sheen = new Up(this), this.subSurface = new ep(this), this.detailMap = new kp.e(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Et.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = ut(this.bJ()), this.prePassConfiguration = new xt.c
        }
        get hasRenderTargetTextures() {
          return !!(Et.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === tt.PBRMATERIAL_OPAQUE || this._transparencyMode === tt.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === tt.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== tt.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(tt, pt, ht) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const Lt = pt._drawWrapper;
          if (Lt.effect && this.isFrozen && Lt._wasPreviouslyReady && Lt._wasPreviouslyUsingInstances === ht) return !0;
          pt.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), pt.materialDefines = new Qp(this._eventInfo.defineNames));
          const Rt = pt.materialDefines;
          if (this._isReadyForSubMesh(pt)) return !0;
          const At = this.bJ(),
            bt = At.Vr();
          if (Rt._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, At.texturesEnabled)) {
            if (this._albedoTexture && Et.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && Et.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && Et.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && Et.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && Et.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const tt = this._getReflectionTexture();
            if (tt && Et.b.ReflectionTextureEnabled) {
              if (!tt.isReadyOrNotBlocking()) return !1;
              if (tt.irradianceTexture) {
                if (!tt.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!tt.sphericalPolynomial && tt.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && Et.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && Et.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (Et.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (bt.getCaps().standardDerivatives && this._bumpTexture && Et.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && Et.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Rt, this._eventInfo.subMesh = pt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (Rt._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (Rt.AREALIGHTUSED || Rt.CLUSTLIGHT_BATCH)
            for (let mt = 0; mt < tt.lightSources.length; mt++)
              if (!tt.lightSources[mt]._isReady()) return !1;
          if (bt.getCaps().standardDerivatives || tt.isVerticesDataPresent(vt.l.NormalKind) || (tt.createNormals(!0), jt.c.Warn("PBRMaterial: Normals have been created for the mesh: " + tt.name)), !(0, Jt.b)(At, tt, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Ut = pt.effect,
            Gt = Rt._areLightsDisposed,
            et = this._prepareEffect(tt, pt.getRenderingMesh(), Rt, this.onCompiled, this.onError, ht, null);
          let kt = !1;
          if (et)
            if (this._onEffectCreatedObservable && (op.effect = et, op.subMesh = pt, this._onEffectCreatedObservable.notifyObservers(op)), this.allowShaderHotSwapping && Ut && !et.isReady()) {
              if (Rt.markAsUnprocessed(), kt = this.isFrozen, Gt) return Rt._areLightsDisposed = !0, !1
            } else At.resetCachedMaterial(), pt.setEffect(et, Rt, this._materialContext);
          return !(!pt.effect || !pt.effect.isReady()) && (Rt._renderId = At.getRenderId(), Lt._wasPreviouslyReady = !kt, Lt._wasPreviouslyUsingInstances = !!ht, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(pt, ht, Lt) {
          let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(pt, ht, Lt, bt, Ut), !Lt.isDirty) return null;
          Lt.markAsProcessed();
          const Gt = this.bJ().Vr(),
            et = new St.e;
          let kt = 0;
          Lt.USESPHERICALINVERTEX && et.addFallback(kt++, "USESPHERICALINVERTEX"), Lt.FOG && et.addFallback(kt, "FOG"), Lt.SPECULARAA && et.addFallback(kt, "SPECULARAA"), Lt.POINTSIZE && et.addFallback(kt, "POINTSIZE"), Lt.LOGARITHMICDEPTH && et.addFallback(kt, "LOGARITHMICDEPTH"), Lt.PARALLAX && et.addFallback(kt, "PARALLAX"), Lt.PARALLAX_RHS && et.addFallback(kt, "PARALLAX_RHS"), Lt.PARALLAXOCCLUSION && et.addFallback(kt++, "PARALLAXOCCLUSION"), Lt.ENVIRONMENTBRDF && et.addFallback(kt++, "ENVIRONMENTBRDF"), Lt.TANGENT && et.addFallback(kt++, "TANGENT"), Lt.BUMP && et.addFallback(kt++, "BUMP"), kt = (0, Jt.z)(Lt, et, this._maxSimultaneousLights, kt), Lt.SPECULARTERM && et.addFallback(kt++, "SPECULARTERM"), Lt.USESPHERICALFROMREFLECTIONMAP && et.addFallback(kt++, "USESPHERICALFROMREFLECTIONMAP"), Lt.USEIRRADIANCEMAP && et.addFallback(kt++, "USEIRRADIANCEMAP"), Lt.LIGHTMAP && et.addFallback(kt++, "LIGHTMAP"), Lt.NORMAL && et.addFallback(kt++, "NORMAL"), Lt.AMBIENT && et.addFallback(kt++, "AMBIENT"), Lt.EMISSIVE && et.addFallback(kt++, "EMISSIVE"), Lt.VERTEXCOLOR && et.addFallback(kt++, "VERTEXCOLOR"), Lt.MORPHTARGETS && et.addFallback(kt++, "MORPHTARGETS"), Lt.MULTIVIEW && et.addFallback(0, "MULTIVIEW");
          const mt = [vt.l.PositionKind];
          Lt.NORMAL && mt.push(vt.l.NormalKind), Lt.TANGENT && mt.push(vt.l.TangentKind);
          for (let tt = 1; tt <= 6; ++tt) Lt["UV" + tt] && mt.push(`uv${1===tt?"":tt}`);
          Lt.VERTEXCOLOR && mt.push(vt.l.ColorKind), (0, Jt.H)(mt, pt, Lt, et), (0, Jt.J)(mt, Lt), (0, Jt.N)(mt, pt, Lt), (0, Jt.D)(mt, pt, Lt);
          let Tt = "pbr";
          const Ot = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            rt = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, Jt.qb)(Ot, rt, !0);
          const ft = ["Material", "Scene", "Mesh"],
            Kt = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: Lt.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = et, this._eventInfo.fallbackRank = kt, this._eventInfo.defines = Lt, this._eventInfo.uniforms = Ot, this._eventInfo.attributes = mt, this._eventInfo.samplers = rt, this._eventInfo.uniformBuffersNames = ft, this._eventInfo.customCode = void 0, this._eventInfo.mesh = pt, this._eventInfo.indexParameters = Kt, this._callbackPluginEventGeneric(128, this._eventInfo), rp.c.AddUniformsAndSamplers(Ot, rt), xt.c.AddUniforms(Ot), xt.c.AddSamplers(rt), (0, mp.e)(Ot), this._useVertexPulling) {
            const tt = ht?.geometry;
            tt && (this._vertexPullingMetadata = (0, Tp.d)(tt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, pt) => {
              Ot.push(`vp_${pt}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          ct.c && (ct.c.PrepareUniforms(Ot, Lt), ct.c.PrepareSamplers(rt, Lt)), (0, Jt.sb)({
            uniformsNames: Ot,
            uniformBuffersNames: ft,
            samplers: rt,
            defines: Lt,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const it = {};
          this.customShaderNameResolve && (Tt = this.customShaderNameResolve(Tt, Ot, ft, rt, Lt, mt, it));
          const qt = Lt.toString(),
            ot = Gt.createEffect(Tt, {
              attributes: mt,
              uniformsNames: Ot,
              uniformBuffersNames: ft,
              samplers: rt,
              defines: qt,
              fallbacks: et,
              onCompiled: Rt,
              onError: At,
              indexParameters: Kt,
              processFinalCode: it.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: Lt.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Gt);
          return this._eventInfo.customCode = void 0, ot
        }
        _prepareDefines(pt, ht, Lt) {
          let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const bt = ht.hasThinInstances,
            Ut = this.bJ(),
            Gt = Ut.Vr();
          (0, Jt.ab)(Ut, pt, Lt, !0, this._maxSimultaneousLights, this._disableLighting), Lt._needNormals = !0, (0, Jt.hb)(Ut, Lt);
          const et = this.needAlphaBlendingForMesh(pt) && this.bJ().useOrderIndependentTransparency;
          if ((0, Jt.jb)(Ut, Lt, this.canRenderToMRT && !et), (0, Jt.ib)(Ut, Lt, et), rp.c.PrepareDefines(Gt.currentRenderPassId, pt, Lt), Lt.METALLICWORKFLOW = this.isMetallicWorkflow(), Lt._areTexturesDirty) {
            Lt._needUVs = !1;
            for (let tt = 1; tt <= 6; ++tt) Lt["MAINUV" + tt] = !1;
            if (Ut.texturesEnabled) {
              Lt.ALBEDODIRECTUV = 0, Lt.BASE_WEIGHTDIRECTUV = 0, Lt.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, Lt.AMBIENTDIRECTUV = 0, Lt.OPACITYDIRECTUV = 0, Lt.EMISSIVEDIRECTUV = 0, Lt.REFLECTIVITYDIRECTUV = 0, Lt.MICROSURFACEMAPDIRECTUV = 0, Lt.METALLIC_REFLECTANCEDIRECTUV = 0, Lt.REFLECTANCEDIRECTUV = 0, Lt.BUMPDIRECTUV = 0, Lt.LIGHTMAPDIRECTUV = 0, Gt.getCaps().textureLOD && (Lt.LODBASEDMICROSFURACE = !0), this._albedoTexture && Et.b.DiffuseTextureEnabled ? ((0, Jt.cb)(this._albedoTexture, Lt, "ALBEDO"), Lt.GAMMAALBEDO = this._albedoTexture.gammaSpace) : Lt.ALBEDO = !1, this._baseWeightTexture && Et.b.BaseWeightTextureEnabled ? (0, Jt.cb)(this._baseWeightTexture, Lt, "BASE_WEIGHT") : Lt.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && Et.b.BaseDiffuseRoughnessTextureEnabled ? (0, Jt.cb)(this._baseDiffuseRoughnessTexture, Lt, "BASE_DIFFUSE_ROUGHNESS") : Lt.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && Et.b.AmbientTextureEnabled ? ((0, Jt.cb)(this._ambientTexture, Lt, "AMBIENT"), Lt.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : Lt.AMBIENT = !1, this._opacityTexture && Et.b.OpacityTextureEnabled ? ((0, Jt.cb)(this._opacityTexture, Lt, "OPACITY"), Lt.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : Lt.OPACITY = !1;
              const tt = this._getReflectionTexture(),
                pt = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Gt.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, Jt.Y)(Ut, tt, Lt, this.realTimeFiltering, this.realTimeFilteringQuality, !pt), this._lightmapTexture && Et.b.LightmapTextureEnabled ? ((0, Jt.cb)(this._lightmapTexture, Lt, "LIGHTMAP"), Lt.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Lt.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, Lt.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : Lt.LIGHTMAP = !1, this._emissiveTexture && Et.b.EmissiveTextureEnabled ? ((0, Jt.cb)(this._emissiveTexture, Lt, "EMISSIVE"), Lt.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : Lt.EMISSIVE = !1, Et.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, Jt.cb)(this._metallicTexture, Lt, "REFLECTIVITY"), Lt.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, Lt.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, Lt.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, Lt.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, Lt.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, Jt.cb)(this._reflectivityTexture, Lt, "REFLECTIVITY"), Lt.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, Lt.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, Lt.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : Lt.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (Lt.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, Jt.cb)(this._metallicReflectanceTexture, Lt, "METALLIC_REFLECTANCE"), Lt.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : Lt.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, Jt.cb)(this._reflectanceTexture, Lt, "REFLECTANCE"), Lt.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : Lt.REFLECTANCE = !1) : (Lt.METALLIC_REFLECTANCE = !1, Lt.REFLECTANCE = !1), this._microSurfaceTexture ? (0, Jt.cb)(this._microSurfaceTexture, Lt, "MICROSURFACEMAP") : Lt.MICROSURFACEMAP = !1) : (Lt.REFLECTIVITY = !1, Lt.MICROSURFACEMAP = !1), Gt.getCaps().standardDerivatives && this._bumpTexture && Et.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, Jt.cb)(this._bumpTexture, Lt, "BUMP"), this._useParallax && this._albedoTexture && Et.b.DiffuseTextureEnabled ? (Lt.PARALLAX = !0, Lt.PARALLAX_RHS = Ut.useRightHandedSystem, Lt.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Lt.PARALLAX = !1, Lt.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Lt.BUMP = !1, Lt.PARALLAX = !1, Lt.PARALLAX_RHS = !1, Lt.PARALLAXOCCLUSION = !1, Lt.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Et.b.ReflectionTextureEnabled ? (Lt.ENVIRONMENTBRDF = !0, Lt.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Lt.ENVIRONMENTBRDF = !1, Lt.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? Lt.ALPHAFROMALBEDO = !0 : Lt.ALPHAFROMALBEDO = !1
            }
            Lt.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === tt.LIGHTFALLOFF_STANDARD ? (Lt.USEPHYSICALLIGHTFALLOFF = !1, Lt.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === tt.LIGHTFALLOFF_GLTF ? (Lt.USEPHYSICALLIGHTFALLOFF = !1, Lt.USEGLTFLIGHTFALLOFF = !0) : (Lt.USEPHYSICALLIGHTFALLOFF = !0, Lt.USEGLTFLIGHTFALLOFF = !1), Lt.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? Lt.TWOSIDEDLIGHTING = !0 : Lt.TWOSIDEDLIGHTING = !1, Lt.MIRRORED = !!Ut._mirroredCameraPosition, Lt.SPECULARAA = Gt.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(Lt._areTexturesDirty || Lt._areMiscDirty) && (Lt.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Lt.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Lt.ALPHABLEND = this.needAlphaBlendingForMesh(pt), Lt.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, Lt.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), Lt._areTexturesDirty && (Lt.TEXTURE_REPETITION_MODE = Gt.version > 1 || Gt.isWebGPU ? this.textureRepetitionMode : 0), Lt._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Lt), Lt.FORCENORMALFORWARD = this._forceNormalForward, Lt.RADIANCEOCCLUSION = this._useRadianceOcclusion, Lt.HORIZONOCCLUSION = this._useHorizonOcclusion, Lt._areMiscDirty && ((0, Jt.gb)(pt, Ut, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(pt), Lt, this._applyDecalMapAfterDetailMap, this._useVertexPulling, ht, this._isVertexOutputInvariant), Lt.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !pt.isVerticesDataPresent(vt.l.NormalKind), Lt.DEBUGMODE = this._debugMode), (0, Jt.V)(Ut, Gt, this, Lt, !!Rt, At, bt), this._eventInfo.defines = Lt, this._eventInfo.mesh = pt, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Jt.S)(pt, Lt, !0, !0, !0, this._transparencyMode !== tt.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(tt, pt, ht) {
          const Lt = {
            clipPlane: !1,
            useInstances: !1,
            ...ht
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const ht = new Qp(this._eventInfo.defineNames),
              Rt = this._prepareEffect(tt, tt, ht, void 0, void 0, Lt.useInstances, Lt.clipPlane);
            this._onEffectCreatedObservable && (op.effect = Rt, op.subMesh = null, this._onEffectCreatedObservable.notifyObservers(op)), Rt.isReady() ? pt && pt(this) : Rt.onCompileObservable.add((() => {
              pt && pt(this)
            }))
          })()
        }
        buildUniformLayout() {
          const tt = this._uniformBuffer;
          tt.addUniform("vAlbedoInfos", 2), tt.addUniform("vBaseWeightInfos", 2), tt.addUniform("vBaseDiffuseRoughnessInfos", 2), tt.addUniform("vAmbientInfos", 4), tt.addUniform("vOpacityInfos", 2), tt.addUniform("vEmissiveInfos", 2), tt.addUniform("vLightmapInfos", 2), tt.addUniform("vReflectivityInfos", 3), tt.addUniform("vMicroSurfaceSamplerInfos", 2), tt.addUniform("vBumpInfos", 3), tt.addUniform("albedoMatrix", 16), tt.addUniform("baseWeightMatrix", 16), tt.addUniform("baseDiffuseRoughnessMatrix", 16), tt.addUniform("ambientMatrix", 16), tt.addUniform("opacityMatrix", 16), tt.addUniform("emissiveMatrix", 16), tt.addUniform("lightmapMatrix", 16), tt.addUniform("reflectivityMatrix", 16), tt.addUniform("microSurfaceSamplerMatrix", 16), tt.addUniform("bumpMatrix", 16), tt.addUniform("vTangentSpaceParams", 2), tt.addUniform("vAlbedoColor", 4), tt.addUniform("baseWeight", 1), tt.addUniform("baseDiffuseRoughness", 1), tt.addUniform("vLightingIntensity", 4), tt.addUniform("pointSize", 1), tt.addUniform("vReflectivityColor", 4), tt.addUniform("vEmissiveColor", 3), tt.addUniform("vAmbientColor", 3), tt.addUniform("vDebugMode", 2), tt.addUniform("vMetallicReflectanceFactors", 4), tt.addUniform("vMetallicReflectanceInfos", 2), tt.addUniform("metallicReflectanceMatrix", 16), tt.addUniform("vReflectanceInfos", 2), tt.addUniform("reflectanceMatrix", 16), tt.addUniform("cameraInfo", 4), tt.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Jt.mb)(tt, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(tt, pt, ht) {
          const Lt = this.bJ(),
            Rt = ht.materialDefines;
          if (!Rt) return;
          const At = ht.effect;
          if (!At) return;
          this._activeEffect = At, pt.getMeshUniformBuffer().bindToEffect(At, "Mesh"), pt.transferToEffect(tt);
          const bt = Lt.Vr();
          this._uniformBuffer.bindToEffect(At, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Lt, pt, tt, this.isFrozen), rp.c.Bind(bt.currentRenderPassId, this._activeEffect, pt, tt, this);
          const Ut = Lt.activeCamera;
          Ut ? this._uniformBuffer.updateFloat4("cameraInfo", Ut.minZ, Ut.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const Gt = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Gt[0], Gt[1], Gt[2], Gt[3]), this._eventInfo.subMesh = ht, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Rt.OBJECTSPACE_NORMALMAP && (tt.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const et = this._mustRebind(Lt, At, ht, pt.visibility),
            kt = bt._features.needToAlwaysBindUniformBuffers;
          (0, Jt.c)(pt, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Tp.b)(this._activeEffect, this._vertexPullingMetadata);
          let mt = null;
          const Tt = this._uniformBuffer;
          if (et) {
            if (this.bindViewProjection(At), mt = this._getReflectionTexture(), !Tt.useUbo || !this.isFrozen || !Tt.isSync || ht._drawWrapper._forceRebindOnNextCall) {
              if (Lt.texturesEnabled && (this._albedoTexture && Et.b.DiffuseTextureEnabled && (Tt.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, Jt.y)(this._albedoTexture, Tt, "albedo")), this._baseWeightTexture && Et.b.BaseWeightTextureEnabled && (Tt.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, Jt.y)(this._baseWeightTexture, Tt, "baseWeight")), this._baseDiffuseRoughnessTexture && Et.b.BaseDiffuseRoughnessTextureEnabled && (Tt.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, Jt.y)(this._baseDiffuseRoughnessTexture, Tt, "baseDiffuseRoughness")), this._ambientTexture && Et.b.AmbientTextureEnabled && (Tt.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, Jt.y)(this._ambientTexture, Tt, "ambient")), this._opacityTexture && Et.b.OpacityTextureEnabled && (Tt.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Jt.y)(this._opacityTexture, Tt, "opacity")), this._emissiveTexture && Et.b.EmissiveTextureEnabled && (Tt.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Jt.y)(this._emissiveTexture, Tt, "emissive")), this._lightmapTexture && Et.b.LightmapTextureEnabled && (Tt.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Jt.y)(this._lightmapTexture, Tt, "lightmap")), Et.b.SpecularTextureEnabled && (this._metallicTexture ? (Tt.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, Jt.y)(this._metallicTexture, Tt, "reflectivity")) : this._reflectivityTexture && (Tt.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, Jt.y)(this._reflectivityTexture, Tt, "reflectivity")), this._metallicReflectanceTexture && (Tt.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, Jt.y)(this._metallicReflectanceTexture, Tt, "metallicReflectance")), this._reflectanceTexture && Rt.REFLECTANCE && (Tt.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, Jt.y)(this._reflectanceTexture, Tt, "reflectance")), this._microSurfaceTexture && (Tt.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, Jt.y)(this._microSurfaceTexture, Tt, "microSurfaceSampler"))), this._bumpTexture && bt.getCaps().standardDerivatives && Et.b.BumpTextureEnabled && !this._disableBumpMap && (Tt.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, Jt.y)(this._bumpTexture, Tt, "bump"), Lt._mirroredCameraPosition ? Tt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Tt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Jt.g)(Lt, Rt, Tt, this._reflectionColor, mt, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && Tt.updateFloat("pointSize", this.pointSize), Rt.METALLICWORKFLOW) {
                Ht.h.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Ht.h.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const tt = this.subSurface?._indexOfRefraction ?? 1.5,
                  pt = 1;
                Ht.h.Color4[0].b = tt;
                const ht = Math.pow((tt - pt) / (tt + pt), 2);
                Ht.h.Color4[0].a = ht, Tt.updateDirectColor4("vReflectivityColor", Ht.h.Color4[0]), Tt.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else Tt.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              Tt.updateColor3("vEmissiveColor", Et.b.EmissiveTextureEnabled ? this._emissiveColor : Ht.c.BlackReadOnly), !Rt.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? Tt.updateColor4("vAlbedoColor", this._albedoColor, 1) : Tt.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), Tt.updateFloat("baseWeight", this._baseWeight), Tt.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * Lt.environmentIntensity, this._lightingInfos.w = this._specularIntensity, Tt.updateVector4("vLightingIntensity", this._lightingInfos), Lt.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), Tt.updateColor3("vAmbientColor", this._globalAmbientColor), Tt.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            Lt.texturesEnabled && (this._albedoTexture && Et.b.DiffuseTextureEnabled && Tt.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && Et.b.BaseWeightTextureEnabled && Tt.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && Et.b.BaseDiffuseRoughnessTextureEnabled && Tt.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && Et.b.AmbientTextureEnabled && Tt.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && Et.b.OpacityTextureEnabled && Tt.setTexture("opacitySampler", this._opacityTexture), (0, Jt.j)(Lt, Rt, Tt, mt, this.realTimeFiltering), Rt.ENVIRONMENTBRDF && Tt.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && Et.b.EmissiveTextureEnabled && Tt.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && Et.b.LightmapTextureEnabled && Tt.setTexture("lightmapSampler", this._lightmapTexture), Et.b.SpecularTextureEnabled && (this._metallicTexture ? Tt.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && Tt.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && Tt.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && Rt.REFLECTANCE && Tt.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && Tt.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && bt.getCaps().standardDerivatives && Et.b.BumpTextureEnabled && !this._disableBumpMap && Tt.setTexture("bumpSampler", this._bumpTexture)), this.bJ().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(pt) && this.bJ().depthPeelingRenderer.bind(At), this._eventInfo.subMesh = ht, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, mp.i)(this._activeEffect, this, Lt), this.bindEyePosition(At)
          } else kt && (this._needToBindSceneUbo = !0);
          !et && this.isFrozen && !kt || !Lt.lightsEnabled || this._disableLighting || (0, Jt.n)(Lt, pt, this._activeEffect, Rt, this._maxSimultaneousLights), !et && this.isFrozen || ((Lt.fogEnabled && pt.applyFog && Lt.fogMode !== Ft.g.FOGMODE_NONE || mt || this.subSurface.refractionTexture || pt.receiveShadows || Rt.PREPASS || Rt.CLUSTLIGHT_BATCH) && this.bindView(At), (0, Jt.d)(Lt, pt, this._activeEffect, !0), Rt.NUM_MORPH_INFLUENCERS && (0, Jt.t)(pt, this._activeEffect), Rt.BAKED_VERTEX_ANIMATION_TEXTURE && pt.bakedVertexAnimationManager?.bind(At, Rt.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Jt.q)(Rt, this._activeEffect, Lt)), this._afterBind(pt, this._activeEffect, ht), Tt.update()
        }
        getAnimatables() {
          const tt = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && tt.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && tt.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && tt.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && tt.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && tt.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && tt.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && tt.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? tt.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && tt.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && tt.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && tt.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && tt.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && tt.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && tt.push(this._microSurfaceTexture), tt
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.bJ().environmentTexture
        }
        getActiveTextures() {
          const tt = super.getActiveTextures();
          return this._albedoTexture && tt.push(this._albedoTexture), this._baseWeightTexture && tt.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && tt.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && tt.push(this._ambientTexture), this._opacityTexture && tt.push(this._opacityTexture), this._reflectionTexture && tt.push(this._reflectionTexture), this._emissiveTexture && tt.push(this._emissiveTexture), this._reflectivityTexture && tt.push(this._reflectivityTexture), this._metallicTexture && tt.push(this._metallicTexture), this._metallicReflectanceTexture && tt.push(this._metallicReflectanceTexture), this._reflectanceTexture && tt.push(this._reflectanceTexture), this._microSurfaceTexture && tt.push(this._microSurfaceTexture), this._bumpTexture && tt.push(this._bumpTexture), this._lightmapTexture && tt.push(this._lightmapTexture), tt
        }
        hasTexture(tt) {
          return !!super.hasTexture(tt) || (this._albedoTexture === tt || (this._baseWeightTexture === tt || (this._baseDiffuseRoughnessTexture === tt || (this._ambientTexture === tt || (this._opacityTexture === tt || (this._reflectionTexture === tt || (this._emissiveTexture === tt || (this._reflectivityTexture === tt || (this._metallicTexture === tt || (this._metallicReflectanceTexture === tt || (this._reflectanceTexture === tt || (this._microSurfaceTexture === tt || (this._bumpTexture === tt || this._lightmapTexture === tt)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const tt = this.bJ().enableSubSurfaceForPrePass();
          return tt && (tt.enabled = !0), !0
        }
        dispose(tt, pt) {
          this._breakShaderLoadedCheck = !0, pt && (this._environmentBRDFTexture && this.bJ().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(tt, pt)
        }
      }, pt = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rt[Symbol.metadata] ?? null) : void 0;
        Lt = [(0, Ct.g)("_markAllSubMeshesAsMiscDirty")], (0, Mt.h)(tt, null, Lt, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "debugMode" in tt,
            get: tt => tt.debugMode,
            set: (tt, pt) => {
              tt.debugMode = pt
            }
          },
          metadata: pt
        }, bt, Ut), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt.PBRMATERIAL_OPAQUE = At.b.MATERIAL_OPAQUE, tt.PBRMATERIAL_ALPHATEST = At.b.MATERIAL_ALPHATEST, tt.PBRMATERIAL_ALPHABLEND = At.b.MATERIAL_ALPHABLEND, tt.PBRMATERIAL_ALPHATESTANDBLEND = At.b.MATERIAL_ALPHATESTANDBLEND, tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, tt.LIGHTFALLOFF_PHYSICAL = 0, tt.LIGHTFALLOFF_GLTF = 1, tt.LIGHTFALLOFF_STANDARD = 2, tt.ForceGLSL = !1, tt._ShaderLoader = new Op.e((() => [Promise.all([ht.e(683), ht.e(694)]).then((() => ht(68679))), Promise.all([ht.e(688), ht.e(684), ht.e(746), ht.e(697), ht.e(745)]).then((() => ht(68710)))]), (() => [Promise.all([ht.e(702), ht.e(704), ht.e(711)]).then((() => ht(68790))), Promise.all([ht.e(702), ht.e(705), ht.e(749), ht.e(715), ht.e(748)]).then((() => ht(68818)))])), tt
    })();
    Object.getOwnPropertyDescriptor(Bp.prototype, "decalMap") || Object.defineProperty(Bp.prototype, "decalMap", (0, qp.g)("PBRBaseMaterial", "decalMap")), (0, ht(58e3).c)();
    var Dp = ht(44854);
    var Mp = ht(44928),
      Cp = ht(57985),
      jp = ht(44681),
      lp = ht(44689),
      Xp = ht(44782);
    let sp = !1;
    const dp = new Ht.e,
      Wp = new Ht.e;
    class Pp extends Cp.e {
      get isSupported() {
        return this._engine?.getCaps().drawBuffersExtension ?? !1
      }
      get textures() {
        return this._textures
      }
      get count() {
        return this._count
      }
      get depthTexture() {
        return this._textures[this._textures.length - 1]
      }
      set wrapU(tt) {
        if (this._textures)
          for (let pt = 0; pt < this._textures.length; pt++) this._textures[pt].wrapU = tt
      }
      set wrapV(tt) {
        if (this._textures)
          for (let pt = 0; pt < this._textures.length; pt++) this._textures[pt].wrapV = tt
      }
      constructor(tt, pt, ht, Lt, Rt, At) {
        const bt = !(!Rt || !Rt.generateMipMaps) && Rt.generateMipMaps,
          Ut = !(!Rt || !Rt.generateDepthTexture) && Rt.generateDepthTexture,
          Gt = Rt && Rt.depthTextureFormat ? Rt.depthTextureFormat : 15,
          et = !Rt || void 0 === Rt.doNotChangeAspectRatio || Rt.doNotChangeAspectRatio,
          kt = !(!Rt || !Rt.drawOnlyOnFirstAttachmentByDefault) && Rt.drawOnlyOnFirstAttachmentByDefault;
        if (super(tt, pt, Lt, bt, et, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), sp || (sp = !0, lp.ThinEngine.prototype.restoreSingleAttachment = function() {
            const tt = this._gl;
            this.bindAttachments([tt.BACK])
          }, lp.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const tt = this._gl;
            this.bindAttachments([tt.COLOR_ATTACHMENT0])
          }, lp.ThinEngine.prototype.buildTextureLayout = function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const ht = this._gl,
              Lt = [];
            if (pt) Lt.push(ht.BACK);
            else
              for (let Rt = 0; Rt < tt.length; Rt++) tt[Rt] ? Lt.push(ht["COLOR_ATTACHMENT" + Rt]) : Lt.push(ht.NONE);
            return Lt
          }, lp.ThinEngine.prototype.bindAttachments = function(tt) {
            const pt = this._gl,
              ht = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, ht)
              for (let Lt = 0; Lt < tt.length; Lt++) tt[Lt] !== pt.NONE && ht[Lt] && (0, Xp.g)(ht[Lt].format) && (this._integerMRTAttachmentsMask |= 1 << Lt);
            pt.drawBuffers(tt)
          }, lp.ThinEngine.prototype.clearAttachments = function(tt, pt, ht, Lt) {
            let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const bt = this._currentRenderTarget?.textures;
            let Ut = !1;
            if (ht && tt && bt)
              for (let Gt = 0; Gt < pt.length; Gt++) {
                const tt = bt[Gt];
                if (pt[Gt] !== this._gl.NONE && tt && (0, Xp.g)(tt.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Ut = !0;
                  break
                }
              }
            if (!Ut || !tt || !bt) return this.bindAttachments(pt), void this.clear(tt, ht, Lt, Rt, At);
            this.bindAttachments(pt), this._applyColorWriteState();
            for (let Gt = 0; Gt < pt.length; Gt++) {
              const ht = bt[Gt];
              if (pt[Gt] !== this._gl.NONE && ht) {
                let pt = tt;
                if ((0, Xp.g)(ht.format)) {
                  const Lt = (0, Xp.h)(ht.type);
                  pt = Lt ? dp : Wp;
                  const Rt = Lt ? 255 : 1;
                  pt.r = Math.round(tt.r * Rt), pt.g = Math.round(tt.g * Rt), pt.b = Math.round(tt.b * Rt), pt.a = Math.round(tt.a * Rt)
                }
                this._clearColorAttachment(Gt, pt, ht.format, ht.type)
              }
            }
            if (Lt || Rt) {
              const tt = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, Lt, Rt, At)
              } finally {
                this._integerMRTAttachmentsMask = tt
              }
            }
          }, lp.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ht = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, tt.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(tt), pt || this.generateMipMapsMultiFramebuffer(tt), ht && (tt._MSAAFramebuffer && this._bindUnboundFramebuffer(tt._framebuffer), ht()), this._bindUnboundFramebuffer(null)
          }, lp.ThinEngine.prototype.createMultipleRenderTarget = function(tt, pt) {
            let ht, Lt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Rt = !1,
              At = !0,
              bt = !1,
              Ut = !1,
              Gt = 1,
              et = 1,
              kt = [],
              mt = [],
              Tt = [],
              Ot = [],
              rt = [],
              ft = [],
              Kt = [],
              it = [],
              qt = [],
              ot = !1;
            const It = this._createHardwareRenderTargetWrapper(!0, !1, tt);
            void 0 !== pt && (Rt = void 0 !== pt.generateMipMaps && pt.generateMipMaps, At = void 0 === pt.generateDepthBuffer || pt.generateDepthBuffer, bt = void 0 !== pt.generateStencilBuffer && pt.generateStencilBuffer, Ut = void 0 !== pt.generateDepthTexture && pt.generateDepthTexture, Gt = pt.Ekt ?? 1, et = pt.samples ?? et, kt = pt.types || kt, mt = pt.samplingModes || mt, Tt = pt.useSRGBBuffers || Tt, Ot = pt.formats || Ot, rt = pt.targetTypes || rt, ft = pt.faceIndex || ft, Kt = pt.layerIndex || Kt, it = pt.layerCounts || it, qt = pt.labels || qt, ot = pt.dontCreateTextures ?? !1, this.Mf > 1 && (13 === pt.depthTextureFormat || 17 === pt.depthTextureFormat || 16 === pt.depthTextureFormat || 14 === pt.depthTextureFormat || 18 === pt.depthTextureFormat) && (ht = pt.depthTextureFormat)), void 0 === ht && (ht = bt ? 13 : 14);
            const Qt = this._gl,
              Yt = this._currentFramebuffer,
              Bt = Qt.createFramebuffer();
            this._bindUnboundFramebuffer(Bt);
            const Dt = tt.width ?? tt,
              Mt = tt.height ?? tt,
              Ct = [],
              lt = [],
              Xt = this.Mf > 1 && (13 === ht || 17 === ht || 18 === ht);
            It.label = pt?.label ?? "MultiRenderTargetWrapper", It._framebuffer = Bt, It._generateDepthBuffer = Ut || At, It._generateStencilBuffer = Ut ? Xt : bt, It._depthStencilBuffer = this._setupFramebufferDepthAttachments(It._generateStencilBuffer, It._generateDepthBuffer, Dt, Mt, 1, ht), It._attachments = lt;
            for (let st = 0; st < Gt; st++) {
              let tt = mt[st] || 3,
                pt = kt[st] || 0,
                ht = Tt[st] || !1;
              const Lt = Ot[st] || 5,
                At = rt[st] || 3553,
                bt = it[st] ?? 1;
              (1 !== pt || this._caps.textureFloatLinearFiltering) && (2 !== pt || this._caps.textureHalfFloatLinearFiltering) || (tt = 1);
              const Ut = this._getSamplingParameters(tt, Rt);
              1 !== pt || this._caps.textureFloat || (pt = 0, jt.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), ht = ht && this._caps.supportSRGBBuffers && (this.Mf > 1 || this.isWebGPU);
              const Gt = this.Mf > 1,
                et = Qt[Gt ? "COLOR_ATTACHMENT" + st : "COLOR_ATTACHMENT" + st + "_WEBGL"];
              if (lt.push(et), -1 === At || ot) continue;
              const ft = new jp.d(this, 6);
              Ct[st] = ft, Qt.activeTexture(Qt["TEXTURE" + st]), Qt.bindTexture(At, ft._hardwareTexture.underlyingResource), Qt.texParameteri(At, Qt.TEXTURE_MAG_FILTER, Ut.mag), Qt.texParameteri(At, Qt.TEXTURE_MIN_FILTER, Ut.min), Qt.texParameteri(At, Qt.TEXTURE_WRAP_S, Qt.CLAMP_TO_EDGE), Qt.texParameteri(At, Qt.TEXTURE_WRAP_T, Qt.CLAMP_TO_EDGE);
              const Kt = this._getRGBABufferInternalSizedFormat(pt, Lt, ht),
                Yt = this._getInternalFormat(Lt),
                Bt = this._getWebGLTextureType(pt);
              if (!Gt || 35866 !== At && 32879 !== At)
                if (34067 === At) {
                  for (let tt = 0; tt < 6; tt++) Qt.texImage2D(Qt.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, Kt, Dt, Mt, 0, Yt, Bt, null);
                  ft.isCube = !0
                } else Qt.texImage2D(Qt.TEXTURE_2D, 0, Kt, Dt, Mt, 0, Yt, Bt, null);
              else 35866 === At ? ft.is2DArray = !0 : ft.is3D = !0, ft.baseDepth = ft.depth = bt, Qt.texImage3D(At, 0, Kt, Dt, Mt, bt, 0, Yt, Bt, null);
              Rt && Qt.generateMipmap(At), this._bindTextureDirectly(At, null), ft.baseWidth = Dt, ft.baseHeight = Mt, ft.width = Dt, ft.height = Mt, ft.isReady = !0, ft.samples = 1, ft.generateMipMaps = Rt, ft.samplingMode = tt, ft.type = pt, ft._useSRGBBuffer = ht, ft.format = Lt, ft.label = qt[st] ?? It.label + "-Texture" + st, this._internalTexturesCache.push(ft)
            }
            if (Ut && this._caps.depthTextureExtension && !ot) {
              const tt = new jp.d(this, 14);
              let pt = 5,
                Lt = Qt.DEPTH_COMPONENT16,
                At = Qt.DEPTH_COMPONENT,
                bt = Qt.UNSIGNED_SHORT,
                Ut = Qt.DEPTH_ATTACHMENT;
              this.Mf < 2 ? Lt = Qt.DEPTH_COMPONENT : 14 === ht ? (pt = 1, bt = Qt.FLOAT, Lt = Qt.DEPTH_COMPONENT32F) : 18 === ht ? (pt = 0, bt = Qt.FLOAT_32_UNSIGNED_INT_24_8_REV, Lt = Qt.DEPTH32F_STENCIL8, At = Qt.DEPTH_STENCIL, Ut = Qt.DEPTH_STENCIL_ATTACHMENT) : 16 === ht ? (pt = 0, bt = Qt.UNSIGNED_INT, Lt = Qt.DEPTH_COMPONENT24, Ut = Qt.DEPTH_ATTACHMENT) : 13 !== ht && 17 !== ht || (pt = 12, bt = Qt.UNSIGNED_INT_24_8, Lt = Qt.DEPTH24_STENCIL8, At = Qt.DEPTH_STENCIL, Ut = Qt.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(Qt.TEXTURE_2D, tt, !0), Qt.texParameteri(Qt.TEXTURE_2D, Qt.TEXTURE_MAG_FILTER, Qt.NEAREST), Qt.texParameteri(Qt.TEXTURE_2D, Qt.TEXTURE_MIN_FILTER, Qt.NEAREST), Qt.texParameteri(Qt.TEXTURE_2D, Qt.TEXTURE_WRAP_S, Qt.CLAMP_TO_EDGE), Qt.texParameteri(Qt.TEXTURE_2D, Qt.TEXTURE_WRAP_T, Qt.CLAMP_TO_EDGE), Qt.texImage2D(Qt.TEXTURE_2D, 0, Lt, Dt, Mt, 0, At, bt, null), Qt.framebufferTexture2D(Qt.FRAMEBUFFER, Ut, Qt.TEXTURE_2D, tt._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(Qt.TEXTURE_2D, null), It._depthStencilTexture = tt, It._depthStencilTextureWithStencil = Xt, tt.baseWidth = Dt, tt.baseHeight = Mt, tt.width = Dt, tt.height = Mt, tt.isReady = !0, tt.samples = 1, tt.generateMipMaps = Rt, tt.samplingMode = 1, tt.format = ht, tt.type = pt, tt.label = It.label + "-DepthStencil", Ct[Gt] = tt, this._internalTexturesCache.push(tt)
            }
            if (It.setTextures(Ct), Lt && Qt.drawBuffers(lt), this._bindUnboundFramebuffer(Yt), It.setLayerAndFaceIndices(Kt, ft), this.resetTextureCache(), ot) {
              if (et > 1) {
                const tt = Qt.createFramebuffer();
                if (!tt) throw new Error("Unable to create multi sampled framebuffer");
                It._samples = et, It._MSAAFramebuffer = tt, Gt > 0 && Lt && (this._bindUnboundFramebuffer(tt), Qt.drawBuffers(lt), this._bindUnboundFramebuffer(Yt))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(It, et, Lt);
            return It
          }, lp.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(tt, pt) {
            let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Mf < 2 || !tt) return 1;
            if (tt.samples === pt) return pt;
            const Lt = this._gl;
            pt = Math.min(pt, this.getCaps().maxMSAASamples), tt._depthStencilBuffer && (Lt.deleteRenderbuffer(tt._depthStencilBuffer), tt._depthStencilBuffer = null), tt._MSAAFramebuffer && (Lt.deleteFramebuffer(tt._MSAAFramebuffer), tt._MSAAFramebuffer = null);
            const Rt = tt._attachments.length;
            for (let bt = 0; bt < Rt; bt++) {
              const pt = tt.textures[bt]._hardwareTexture;
              pt?.releaseMSAARenderBuffers()
            }
            if (pt > 1 && "function" === typeof Lt.renderbufferStorageMultisample) {
              const At = Lt.createFramebuffer();
              if (!At) throw new Error("Unable to create multi sampled framebuffer");
              tt._MSAAFramebuffer = At, this._bindUnboundFramebuffer(At);
              const bt = [];
              for (let ht = 0; ht < Rt; ht++) {
                const Rt = tt.textures[ht],
                  At = Rt._hardwareTexture,
                  Ut = Lt[this.Mf > 1 ? "COLOR_ATTACHMENT" + ht : "COLOR_ATTACHMENT" + ht + "_WEBGL"],
                  Gt = this._createRenderBuffer(Rt.width, Rt.height, pt, -1, this._getRGBABufferInternalSizedFormat(Rt.type, Rt.format, Rt._useSRGBBuffer), Ut);
                if (!Gt) throw new Error("Unable to create multi sampled framebuffer");
                At.addMSAARenderBuffer(Gt), Rt.samples = pt, bt.push(Ut)
              }
              ht && Lt.drawBuffers(bt)
            } else this._bindUnboundFramebuffer(tt._framebuffer);
            const At = tt._depthStencilTexture ? tt._depthStencilTexture.format : void 0;
            return tt._depthStencilBuffer = this._setupFramebufferDepthAttachments(tt._generateStencilBuffer, tt._generateDepthBuffer, tt.width, tt.height, pt, At), this._bindUnboundFramebuffer(null), tt._samples = pt, pt
          }, lp.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(tt) {
            const pt = tt,
              ht = this._gl;
            if (pt.isMulti)
              for (let Lt = 0; Lt < pt._attachments.length; Lt++) {
                const tt = pt.textures[Lt];
                !tt?.generateMipMaps || tt?.isCube || tt?.is3D || (this._bindTextureDirectly(ht.TEXTURE_2D, tt, !0), ht.generateMipmap(ht.TEXTURE_2D), this._bindTextureDirectly(ht.TEXTURE_2D, null))
              }
          }, lp.ThinEngine.prototype.resolveMultiFramebuffer = function(tt) {
            const pt = tt,
              ht = this._gl;
            if (!pt._MSAAFramebuffer || !pt.isMulti) return;
            let Lt = pt.resolveMSAAColors ? ht.COLOR_BUFFER_BIT : 0;
            Lt |= pt._generateDepthBuffer && pt.resolveMSAADepth ? ht.DEPTH_BUFFER_BIT : 0, Lt |= pt._generateStencilBuffer && pt.resolveMSAAStencil ? ht.STENCIL_BUFFER_BIT : 0;
            const Rt = pt._attachments,
              At = Rt.length;
            ht.bindFramebuffer(ht.READ_FRAMEBUFFER, pt._MSAAFramebuffer), ht.bindFramebuffer(ht.DRAW_FRAMEBUFFER, pt._framebuffer);
            for (let bt = 0; bt < At; bt++) {
              const tt = pt.textures[bt];
              for (let pt = 0; pt < At; pt++) Rt[pt] = ht.NONE;
              Rt[bt] = ht[this.Mf > 1 ? "COLOR_ATTACHMENT" + bt : "COLOR_ATTACHMENT" + bt + "_WEBGL"], ht.readBuffer(Rt[bt]), ht.drawBuffers(Rt), ht.blitFramebuffer(0, 0, tt.width, tt.height, 0, 0, tt.width, tt.height, Lt, ht.NEAREST)
            }
            for (let bt = 0; bt < At; bt++) Rt[bt] = ht[this.Mf > 1 ? "COLOR_ATTACHMENT" + bt : "COLOR_ATTACHMENT" + bt + "_WEBGL"];
            ht.drawBuffers(Rt), ht.bindFramebuffer(this._gl.FRAMEBUFFER, pt._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = At;
        const mt = [],
          Tt = [],
          Ot = [],
          rt = [],
          ft = [],
          Kt = [],
          it = [],
          qt = [];
        this._initTypes(ht, mt, Tt, Ot, rt, ft, Kt, it, qt, Rt);
        const ot = !Rt || void 0 === Rt.generateDepthBuffer || Rt.generateDepthBuffer,
          It = !(!Rt || void 0 === Rt.generateStencilBuffer) && Rt.generateStencilBuffer,
          Qt = Rt && Rt.samples ? Rt.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: Tt,
          generateMipMaps: bt,
          generateDepthBuffer: ot,
          generateStencilBuffer: It,
          generateDepthTexture: Ut,
          depthTextureFormat: Gt,
          types: mt,
          Ekt: ht,
          useSRGBBuffers: Ot,
          samples: Qt,
          formats: rt,
          targetTypes: ft,
          faceIndex: Kt,
          layerIndex: it,
          layerCounts: qt,
          labels: At,
          label: tt
        }, this._count = ht, this._drawOnlyOnFirstAttachmentByDefault = kt, ht > 0 && (this._createInternalTextures(), this._createTextures(At))
      }
      _initTypes(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        for (let kt = 0; kt < tt; kt++) et && et.types && void 0 !== et.types[kt] ? pt.push(et.types[kt]) : pt.push(et && et.defaultType ? et.defaultType : 0), et && et.samplingModes && void 0 !== et.samplingModes[kt] ? ht.push(et.samplingModes[kt]) : ht.push(Xt.d.BILINEAR_SAMPLINGMODE), et && et.useSRGBBuffers && void 0 !== et.useSRGBBuffers[kt] ? Lt.push(et.useSRGBBuffers[kt]) : Lt.push(!1), et && et.formats && void 0 !== et.formats[kt] ? Rt.push(et.formats[kt]) : Rt.push(5), et && et.targetTypes && void 0 !== et.targetTypes[kt] ? At.push(et.targetTypes[kt]) : At.push(3553), et && et.faceIndex && void 0 !== et.faceIndex[kt] ? bt.push(et.faceIndex[kt]) : bt.push(0), et && et.layerIndex && void 0 !== et.layerIndex[kt] ? Ut.push(et.layerIndex[kt]) : Ut.push(0), et && et.layerCounts && void 0 !== et.layerCounts[kt] ? Gt.push(et.layerCounts[kt]) : Gt.push(1)
      }
      _createInternaTextureIndexMapping() {
        const tt = {},
          pt = [];
        if (!this._renderTarget) return pt;
        const ht = this._renderTarget.textures;
        for (let Lt = 0; Lt < ht.length; Lt++) {
          const Rt = ht[Lt];
          if (!Rt) continue;
          const At = tt[Rt.uniqueId];
          void 0 !== At ? pt[Lt] = At : tt[Rt.uniqueId] = Lt
        }
        return pt
      }
      _rebuild() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || tt) return;
        const Lt = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), pt && (this._releaseTextures(), this._createTextures(ht));
        const Rt = this._renderTarget.textures;
        for (let At = 0; At < Rt.length; At++) {
          const tt = this._textures[At];
          void 0 !== Lt[At] && this._renderTarget.setTexture(Rt[Lt[At]], At), tt._texture = Rt[At], tt._texture && (tt._noMipmap = !tt._texture.useMipMaps, tt._useSRGBBuffer = tt._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let tt = 0; tt < this._textures.length; tt++) this._textures[tt]._texture = null, this._textures[tt].dispose()
      }
      _createTextures(tt) {
        const pt = this._renderTarget.textures;
        this._textures = [];
        for (let ht = 0; ht < pt.length; ht++) {
          const Lt = new Xt.d(null, this.bJ());
          tt?.[ht] && (Lt.name = tt[ht]), Lt._texture = pt[ht], Lt._texture && (Lt._noMipmap = !Lt._texture.useMipMaps, Lt._useSRGBBuffer = Lt._texture._useSRGBBuffer), this._textures.push(Lt)
        }
      }
      setInternalTexture(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === pt && (this._texture = tt), this.renderTarget.setTexture(tt, pt, ht), this.textures[pt] || (this.textures[pt] = new Xt.d(null, this.bJ()), this.textures[pt].name = this._textureNames?.[pt] ?? this.textures[pt].name), this.textures[pt]._texture = tt, this.textures[pt]._noMipmap = !tt.useMipMaps, this.textures[pt]._useSRGBBuffer = tt._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[pt] = tt.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[pt] = tt.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[pt] = tt._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[pt])) {
          let ht;
          ht = tt.is2DArray ? 35866 : tt.isCube ? 34067 : tt.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[pt] = ht
        }
      }
      setLayerAndFaceIndex(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[tt] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[tt] = pt), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[tt] = ht), this.renderTarget.setLayerAndFaceIndex(tt, pt, ht))
      }
      setLayerAndFaceIndices(tt, pt) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = tt, this._multiRenderTargetOptions.faceIndex = pt, this.renderTarget.setLayerAndFaceIndices(tt, pt))
      }
      get samples() {
        return this._samples
      }
      set samples(tt) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(tt) : this._samples = tt
      }
      resize(tt) {
        this._processSizeParameter(tt), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(tt, pt, ht) {
        this._multiRenderTargetOptions.Ekt = tt, this._count = tt;
        const Lt = [],
          Rt = [],
          At = [],
          bt = [],
          Ut = [],
          Gt = [],
          et = [],
          kt = [];
        this._textureNames = ht, this._initTypes(tt, Lt, Rt, At, bt, Ut, Gt, et, kt, pt), this._multiRenderTargetOptions.types = Lt, this._multiRenderTargetOptions.samplingModes = Rt, this._multiRenderTargetOptions.useSRGBBuffers = At, this._multiRenderTargetOptions.formats = bt, this._multiRenderTargetOptions.targetTypes = Ut, this._multiRenderTargetOptions.faceIndex = Gt, this._multiRenderTargetOptions.layerIndex = et, this._multiRenderTargetOptions.layerCounts = kt, this._multiRenderTargetOptions.labels = ht, this._rebuild(!1, !0, ht)
      }
      _unbindFrameBuffer(tt, pt) {
        this._renderTarget && tt.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(pt)
        }))
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), tt ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const tt = this._renderTarget?.textures;
        if (tt) {
          for (let pt = tt.length - 1; pt >= 0; pt--) this._textures[pt]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var gp = ht(45004);
    class Fp {
      constructor(tt) {
        this.name = gp.e.NAME_GEOMETRYBUFFERRENDERER, this.bK = tt
      }
      register() {
        this.bK._gatherRenderTargetsStage.registerStep(gp.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(tt) {
        this.bK._geometryBufferRenderer && tt.push(this.bK._geometryBufferRenderer.getGBuffer())
      }
    }
    let np = !1;
    var vp;
    ! function(tt) {
      tt[tt.Small = 0] = "Small", tt[tt.Medium = 1] = "Medium", tt[tt.Large = 2] = "Large", tt[tt.ExtraLarge = 3] = "ExtraLarge"
    }(vp || (vp = {}));
    const Zp = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      yp = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Np {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(tt) {
        if (tt && this._enableMeshBlendTag && !this._scene.Vr().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = tt
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(tt) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = tt, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(tt, pt) {
        tt === Np.POSITION_TEXTURE_TYPE ? (this._positionIndex = pt, this._enablePosition = !0) : tt === Np.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = pt, this._enableVelocity = !0) : tt === Np.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = pt, this._enableVelocityLinear = !0) : tt === Np.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = pt, this._enableReflectivity = !0) : tt === Np.DEPTH_TEXTURE_TYPE ? (this._depthIndex = pt, this._enableDepth = !0) : tt === Np.NORMAL_TEXTURE_TYPE ? (this._normalIndex = pt, this._enableNormal = !0) : tt === Np.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = pt, this._enableScreenspaceDepth = !0) : tt === Np.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = pt, this._enableIrradiance = !0) : tt === Np.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = pt, this._enableObjectId = !0) : tt === Np.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = pt, this._enableMeshBlendTag = !0)
      }
      _setAttachments(tt) {
        this._attachmentsFromPrePass = tt
      }
      _linkInternalTexture(tt) {
        this._multiRenderTarget.setInternalTexture(tt, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(tt) {
        this._multiRenderTarget.renderList = tt
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(tt) {
        switch (tt) {
          case Np.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Np.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Np.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Np.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Np.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Np.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Np.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Np.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Np.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Np.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(tt) {
        this._enableDepth = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(tt) {
        this._enableNormal = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(tt) {
        this._enablePosition = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(tt) {
        this._enableVelocity = tt, tt || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = tt
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(tt) {
        this._enableVelocityLinear = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(tt) {
        this._enableReflectivity = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(tt) {
        this._enableScreenspaceDepth = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(tt) {
        this._enableIrradiance = tt, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(tt) {
        if (tt && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (tt && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (tt && !this._enableObjectId && !this._linkedWithPrePass) {
          const tt = this._scene.Vr(),
            pt = Math.min(tt.getCaps().maxDrawBuffers ?? 1, 8),
            ht = this._assignRenderTargetIndices()[0] + 1;
          if (tt.getCaps().drawBuffersExtension && ht > pt) throw new Error(`GeometryBufferRenderer: ${ht} color attachments were requested, but this engine supports at most ${pt}`)
        }
        this._enableObjectId = tt, tt || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(tt) {
        if (this._enableMeshBlendTag !== tt) {
          if (tt) {
            const tt = this._scene.Vr();
            if (! function(tt) {
                return "NATIVE" !== tt.shaderPlatformName && (tt.isWebGPU || 2 === tt.Mf)
              }(tt)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !tt.isWebGPU && !tt.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const pt = Math.min(tt.getCaps().maxDrawBuffers ?? 1, 8),
                ht = this._assignRenderTargetIndices()[0] + 1;
              if (tt.getCaps().drawBuffersExtension && ht > pt) throw new Error(`GeometryBufferRenderer: ${ht} color attachments were requested, but this engine supports at most ${pt}`)
            }
          }
          this._enableMeshBlendTag = tt, tt || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get bK() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        var Rt;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Ht.e(0, 0, 0, 0), this._clearDepthColor = new Ht.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = tt, this._ratioOrDimensions = pt, this._useUbo = tt.Vr().supportsUniformBuffers, this._depthFormat = ht, this._textureTypesAndFormats = Lt || {}, this._initShaderSourceAsync(), Rt = Np, np || (np = !0, Object.defineProperty(Ft.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(tt) {
            tt && tt.isSupported && (this._geometryBufferRenderer = tt)
          },
          enumerable: !0,
          configurable: !0
        }), Ft.g.prototype.enableGeometryBufferRenderer = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            ht = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new Rt(this, tt, pt, ht), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, Ft.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, Rt._SceneComponentInitialization = tt => {
          let pt = tt._getComponent(gp.e.NAME_GEOMETRYBUFFERRENDERER);
          pt || (pt = new Fp(tt), tt.sbt(pt))
        }), Np._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.Vr().isWebGPU && !Np.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([ht.e(703).then((() => ht(68988))), Promise.all([ht.e(702), ht.e(714)]).then((() => ht(68994)))])) : await Promise.all([ht.e(686).then((() => ht(69002))), ht.e(685).then((() => ht(69008)))]), this._shadersLoaded = !0
      }
      isReady(tt, pt) {
        if (!this._shadersLoaded) return !1;
        const ht = tt.Jr();
        if (ht && ht.disableDepthWrite) return !1;
        if (function(tt) {
            return tt._isGaussianSplatting || "GaussianSplattingMesh" === (pt = tt.getClassName()) || "GaussianSplattingStream" === pt;
            var pt
          }(tt.getMesh())) return !1;
        const Lt = [],
          Rt = [vt.l.PositionKind],
          At = tt.getMesh();
        At.isVerticesDataPresent(vt.l.NormalKind) && (Lt.push("#define HAS_NORMAL_ATTRIBUTE"), Rt.push(vt.l.NormalKind));
        let bt = !1,
          Ut = !1;
        if (ht) {
          let tt = !1;
          if (ht.needAlphaTestingForMesh(At) && ht.getAlphaTestTexture() && (Lt.push("#define ALPHATEST"), Lt.push(`#define ALPHATEST_UV${ht.getAlphaTestTexture().coordinatesIndex+1}`), tt = !0), (ht.bumpTexture || ht.normalTexture || ht.geometryNormalTexture) && Et.b.BumpTextureEnabled) {
            const pt = ht.bumpTexture || ht.normalTexture || ht.geometryNormalTexture;
            Lt.push("#define BUMP"), Lt.push(`#define BUMP_UV${pt.coordinatesIndex+1}`), tt = !0
          }
          if (this._enableReflectivity) {
            let pt = !1;
            if ("PBRMetallicRoughnessMaterial" === ht.getClassName()) ht.metallicRoughnessTexture && (Lt.push("#define ORMTEXTURE"), Lt.push(`#define REFLECTIVITY_UV${ht.metallicRoughnessTexture.coordinatesIndex+1}`), Lt.push("#define METALLICWORKFLOW"), tt = !0, pt = !0), null != ht.metallic && (Lt.push("#define METALLIC"), Lt.push("#define METALLICWORKFLOW"), pt = !0), null != ht.roughness && (Lt.push("#define ROUGHNESS"), Lt.push("#define METALLICWORKFLOW"), pt = !0), pt && (ht.baseTexture && (Lt.push("#define ALBEDOTEXTURE"), Lt.push(`#define ALBEDO_UV${ht.baseTexture.coordinatesIndex+1}`), ht.baseTexture.gammaSpace && Lt.push("#define GAMMAALBEDO"), tt = !0), ht.baseColor && Lt.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === ht.getClassName()) ht.specularGlossinessTexture ? (Lt.push("#define SPECULARGLOSSINESSTEXTURE"), Lt.push(`#define REFLECTIVITY_UV${ht.specularGlossinessTexture.coordinatesIndex+1}`), tt = !0, ht.specularGlossinessTexture.gammaSpace && Lt.push("#define GAMMAREFLECTIVITYTEXTURE")) : ht.specularColor && Lt.push("#define REFLECTIVITYCOLOR"), null != ht.glossiness && Lt.push("#define GLOSSINESS");
            else if ("PBRMaterial" === ht.getClassName()) ht.metallicTexture && (Lt.push("#define ORMTEXTURE"), Lt.push(`#define REFLECTIVITY_UV${ht.metallicTexture.coordinatesIndex+1}`), Lt.push("#define METALLICWORKFLOW"), tt = !0, pt = !0), null != ht.metallic && (Lt.push("#define METALLIC"), Lt.push("#define METALLICWORKFLOW"), pt = !0), null != ht.roughness && (Lt.push("#define ROUGHNESS"), Lt.push("#define METALLICWORKFLOW"), pt = !0), pt ? (ht.albedoTexture && (Lt.push("#define ALBEDOTEXTURE"), Lt.push(`#define ALBEDO_UV${ht.albedoTexture.coordinatesIndex+1}`), ht.albedoTexture.gammaSpace && Lt.push("#define GAMMAALBEDO"), tt = !0), ht.albedoColor && Lt.push("#define ALBEDOCOLOR")) : (ht.reflectivityTexture ? (Lt.push("#define SPECULARGLOSSINESSTEXTURE"), Lt.push(`#define REFLECTIVITY_UV${ht.reflectivityTexture.coordinatesIndex+1}`), ht.reflectivityTexture.gammaSpace && Lt.push("#define GAMMAREFLECTIVITYTEXTURE"), tt = !0) : ht.reflectivityColor && Lt.push("#define REFLECTIVITYCOLOR"), null != ht.microSurface && Lt.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === ht.getClassName()) ht.specularTexture && (Lt.push("#define REFLECTIVITYTEXTURE"), Lt.push(`#define REFLECTIVITY_UV${ht.specularTexture.coordinatesIndex+1}`), ht.specularTexture.gammaSpace && Lt.push("#define GAMMAREFLECTIVITYTEXTURE"), tt = !0), ht.specularColor && Lt.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === ht.getClassName()) {
              const pt = ht;
              Lt.push("#define METALLIC"), Lt.push("#define ROUGHNESS"), pt._useRoughnessFromMetallicTextureGreen && pt.baseMetalnessTexture ? (Lt.push("#define ORMTEXTURE"), Lt.push(`#define REFLECTIVITY_UV${pt.baseMetalnessTexture.coordinatesIndex+1}`), tt = !0) : pt.baseMetalnessTexture ? (Lt.push("#define METALLIC_TEXTURE"), Lt.push(`#define METALLIC_UV${pt.baseMetalnessTexture.coordinatesIndex+1}`), tt = !0) : pt.specularRoughnessTexture && (Lt.push("#define ROUGHNESS_TEXTURE"), Lt.push(`#define ROUGHNESS_UV${pt.specularRoughnessTexture.coordinatesIndex+1}`), tt = !0), pt.baseColorTexture && (Lt.push("#define ALBEDOTEXTURE"), Lt.push(`#define ALBEDO_UV${pt.baseColorTexture.coordinatesIndex+1}`), pt.baseColorTexture.gammaSpace && Lt.push("#define GAMMAALBEDO"), tt = !0), pt.baseColor && Lt.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (Lt.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === ht.getClassName())) {
            const pt = ht;
            pt.subsurfaceWeight > 0 && pt.subsurfaceWeightTexture && (Lt.push("#define SUBSURFACE_WEIGHT"), Lt.push(`#define SUBSURFACEWEIGHT_UV${pt.subsurfaceWeightTexture.coordinatesIndex+1}`), tt = !0), pt.transmissionWeight > 0 && pt.transmissionWeightTexture && (Lt.push("#define TRANSMISSION_WEIGHT"), Lt.push(`#define TRANSMISSIONWEIGHT_UV${pt.transmissionWeightTexture.coordinatesIndex+1}`), tt = !0)
          }
          tt && (Lt.push("#define NEED_UV"), At.isVerticesDataPresent(vt.l.UVKind) && (Rt.push(vt.l.UVKind), Lt.push("#define UV1"), bt = !0), At.isVerticesDataPresent(vt.l.UV2Kind) && (Rt.push(vt.l.UV2Kind), Lt.push("#define UV2"), Ut = !0))
        }
        if (this._enableDepth && (Lt.push("#define DEPTH"), Lt.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (Lt.push("#define NORMAL"), Lt.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (Lt.push("#define POSITION"), Lt.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (Lt.push("#define VELOCITY"), Lt.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(At) && Lt.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (Lt.push("#define VELOCITY_LINEAR"), Lt.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(At) && Lt.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (Lt.push("#define REFLECTIVITY"), Lt.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (Lt.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), Lt.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          Lt.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), Lt.push("#define IRRADIANCE");
          const tt = this._scene;
          if (tt.environmentTexture) {
            const pt = {};
            let Rt = !1,
              At = 0;
            "OpenPBRMaterial" !== ht.getClassName() && "StandardMaterial" !== ht.getClassName() && "PBRMetallicRoughnessMaterial" !== ht.getClassName() && "PBRSpecularGlossinessMaterial" !== ht.getClassName() && "PBRMaterial" !== ht.getClassName() || (Rt = !!ht.realtimeFiltering, At = ht.realtimeFilteringQuality || 0), (0, Jt.Y)(tt, tt.environmentTexture, pt, Rt, At, !0);
            for (const tt in pt) pt[tt] && Lt.push("#define " + tt);
            pt.USEIRRADIANCEMAP || Lt.push("#define SPHERICAL_HARMONICS");
            const bt = tt.postProcessRenderPipelineManager.supportedPipelines.find((tt => "IBLShadowsRenderPipeline" === tt.getClassName()));
            if (bt) {
              const tt = bt;
              tt._getAccumulatedTexture() && (Lt.push("#define IBL_SHADOW_TEXTURE"), tt.coloredShadows && Lt.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (Lt.push("#define OBJECT_ID"), Lt.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (Lt.push("#define MESH_BLEND_TAG"), Lt.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && Lt.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && Lt.push("#define ENCODE_NORMAL"), At.useBones && At.computeBonesUsingShaders && At.skeleton ? (Rt.push(vt.l.MatricesIndicesKind), Rt.push(vt.l.MatricesWeightsKind), At.numBoneInfluencers > 4 && (Rt.push(vt.l.MatricesIndicesExtraKind), Rt.push(vt.l.MatricesWeightsExtraKind)), Lt.push("#define NUM_BONE_INFLUENCERS " + At.numBoneInfluencers), Lt.push("#define BONETEXTURE " + At.skeleton.isUsingTextureForMatrices), Lt.push("#define BonesPerMesh " + (At.skeleton.bones.length + 1))) : (Lt.push("#define NUM_BONE_INFLUENCERS 0"), Lt.push("#define BONETEXTURE false"), Lt.push("#define BonesPerMesh 0"));
        const Gt = At.morphTargetManager ? (0, Jt.P)(At.morphTargetManager, Lt, Rt, At, !0, !0, !1, bt, Ut, !1) : 0;
        pt && (Lt.push("#define INSTANCES"), (0, Jt.ub)(Rt, this._enableVelocity || this._enableVelocityLinear), tt.getRenderingMesh().hasThinInstances && Lt.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? Lt.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : Lt.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, mp.n)(ht, this._scene, Lt);
        const et = this._scene.Vr(),
          kt = tt._getDrawWrapper(void 0, !0),
          mt = kt.defines,
          Tt = Lt.join("\n");
        return mt !== Tt && kt.setEffect(et.createEffect("geometry", {
          attributes: Rt,
          uniformsNames: yp,
          samplers: Zp,
          defines: Tt,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: Gt
          },
          shaderLanguage: this.shaderLanguage
        }, et), Tt), kt.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(tt) {
        if (this._enableObjectId && 1 !== tt) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== tt) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = tt
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.Vr().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.bK.Vr()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.bK.Vr().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const tt = [],
          pt = [];
        let ht = 0;
        return this._enableDepth && (this._depthIndex = ht, ht++, tt.push("gBuffer_Depth"), pt.push(this._textureTypesAndFormats[Np.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = ht, ht++, tt.push("gBuffer_Normal"), pt.push(this._textureTypesAndFormats[Np.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = ht, ht++, tt.push("gBuffer_Position"), pt.push(this._textureTypesAndFormats[Np.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = ht, ht++, tt.push("gBuffer_Velocity"), pt.push(this._textureTypesAndFormats[Np.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = ht, ht++, tt.push("gBuffer_VelocityLinear"), pt.push(this._textureTypesAndFormats[Np.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = ht, ht++, tt.push("gBuffer_Reflectivity"), pt.push(this._textureTypesAndFormats[Np.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = ht, ht++, tt.push("gBuffer_ScreenspaceDepth"), pt.push(this._textureTypesAndFormats[Np.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = ht, ht++, tt.push("gBuffer_Irradiance"), pt.push(this._textureTypesAndFormats[Np.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = ht, ht++, tt.push("gBuffer_ObjectId"), pt.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = ht, ht++, tt.push("gBuffer_MeshBlendTag"), pt.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [ht, tt, pt]
      }
      _createRenderTargets() {
        const tt = this._scene.Vr(),
          [pt, ht, Lt] = this._assignRenderTargetIndices(),
          Rt = Math.min(tt.getCaps().maxDrawBuffers ?? 1, 8);
        if (tt.getCaps().drawBuffersExtension && pt > Rt) throw new Error(`GeometryBufferRenderer: ${pt} color attachments were requested, but this engine supports at most ${Rt}`);
        let bt = 0;
        tt._caps.textureFloat && tt._caps.textureFloatLinearFiltering ? bt = 1 : tt._caps.textureHalfFloat && tt._caps.textureHalfFloatLinearFiltering && (bt = 2);
        const Ut = this._getRenderTargetDimensions(),
          Gt = [],
          et = [],
          kt = [];
        for (const At of Lt) At ? (Gt.push(At.textureType), et.push(At.textureFormat), kt.push(At.samplingMode ?? 2)) : (Gt.push(bt), et.push(5), kt.push(2));
        if (this._normalsAreUnsigned = 11 === Gt[Np.NORMAL_TEXTURE_TYPE] || 13 === Gt[Np.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new Pp("gBuffer", Ut, pt, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: Gt,
            formats: et,
            samplingModes: kt,
            depthTextureFormat: this._depthFormat
          }, ht.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = Xt.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = Xt.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const mt = [!0],
          Tt = [!1],
          Ot = [!0];
        for (let At = 1; At < pt; ++At) mt.push(!0), Ot.push(!1), Tt.push(!0);
        const rt = tt.buildTextureLayout(mt),
          ft = tt.buildTextureLayout(Tt),
          Kt = tt.buildTextureLayout(Ot);
        this._multiRenderTarget.onClearObservable.add((tt => {
          const pt = this.useSpecificClearForDepthTexture ? ft : rt;
          tt.clearAttachments(this._clearColor, pt, !0, !0, !0), this.useSpecificClearForDepthTexture && tt.clearAttachments(this._clearDepthColor, Kt, !0, !1, !1), tt.bindAttachments(rt)
        })), this._resizeObserver = tt.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const it = tt => {
          const pt = tt.getRenderingMesh(),
            ht = tt.getEffectiveMesh(),
            Lt = this._scene,
            Rt = Lt.Vr(),
            bt = tt.Jr();
          if (!bt) return;
          if (ht._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[ht.uniqueId] && (this._previousTransformationMatrices[ht.uniqueId] = {
              Zm: nt.c.Identity(),
              viewProjection: Lt.getTransformMatrix()
            }, pt.skeleton)) {
            const tt = pt.skeleton.getTransformMatrices(pt);
            this._previousBonesTransformationMatrices[pt.uniqueId] = this._copyBonesTransformationMatrices(tt, new Float32Array(tt.length))
          }
          const Ut = pt._getInstancesRenderList(tt._id, !!tt.getReplacementMesh());
          if (Ut.mustReturn) return;
          const Gt = Rt.getCaps().instancedArrays && (null !== Ut.visibleInstances[tt._id] || pt.hasThinInstances),
            et = ht.getWorldMatrix();
          if (this.isReady(tt, Gt)) {
            const kt = tt._getDrawWrapper();
            if (!kt) return;
            const mt = kt.effect;
            let Tt;
            Rt.enableEffect(kt), Gt || pt._bind(tt, mt, bt.fillMode), this._useUbo ? ((0, Jt.v)(mt, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (mt.setMatrix("viewProjection", Lt.getTransformMatrix()), mt.setMatrix("view", Lt.getViewMatrix()), this._scene.bindEyePosition(mt, "vEyePosition"));
            if (pt._instanceDataStorage.isFrozen || !bt.backFaceCulling && null === bt.sideOrientation) Tt = pt._effectiveSideOrientation;
            else {
              const tt = ht._getWorldMatrixDeterminant();
              Tt = bt._getEffectiveOrientation(pt), tt < 0 && (Tt = Tt === At.b.ClockWiseSideOrientation ? At.b.CounterClockWiseSideOrientation : At.b.ClockWiseSideOrientation)
            }
            if (bt._preBind(kt, Tt), bt.needAlphaTestingForMesh(ht)) {
              const tt = bt.getAlphaTestTexture();
              tt && (mt.setTexture("diffuseSampler", tt), mt.setMatrix("diffuseMatrix", tt.getTextureMatrix()), mt.setFloat("alphaCutOff", bt.alphaCutOff ?? .4))
            }
            if ((bt.bumpTexture || bt.normalTexture || bt.geometryNormalTexture) && Lt.Vr().getCaps().standardDerivatives && Et.b.BumpTextureEnabled) {
              const tt = bt.bumpTexture || bt.normalTexture || bt.geometryNormalTexture;
              mt.setFloat3("vBumpInfos", tt.coordinatesIndex, 1 / tt.level, bt.parallaxScaleBias), mt.setMatrix("bumpMatrix", tt.getTextureMatrix()), mt.setTexture("bumpSampler", tt), mt.setFloat2("vTangentSpaceParams", bt.invertNormalMapX ? -1 : 1, bt.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === bt.getClassName()) null !== bt.metallicRoughnessTexture && (mt.setTexture("reflectivitySampler", bt.metallicRoughnessTexture), mt.setMatrix("reflectivityMatrix", bt.metallicRoughnessTexture.getTextureMatrix())), null !== bt.metallic && mt.setFloat("metallic", bt.metallic), null !== bt.roughness && mt.setFloat("glossiness", 1 - bt.roughness), null !== bt.baseTexture && (mt.setTexture("albedoSampler", bt.baseTexture), mt.setMatrix("albedoMatrix", bt.baseTexture.getTextureMatrix())), null !== bt.baseColor && mt.setColor3("albedoColor", bt.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === bt.getClassName()) null !== bt.specularGlossinessTexture ? (mt.setTexture("reflectivitySampler", bt.specularGlossinessTexture), mt.setMatrix("reflectivityMatrix", bt.specularGlossinessTexture.getTextureMatrix())) : null !== bt.specularColor && mt.setColor3("reflectivityColor", bt.specularColor), null !== bt.glossiness && mt.setFloat("glossiness", bt.glossiness);
            else if ("PBRMaterial" === bt.getClassName()) null !== bt.metallicTexture && (mt.setTexture("reflectivitySampler", bt.metallicTexture), mt.setMatrix("reflectivityMatrix", bt.metallicTexture.getTextureMatrix())), null !== bt.metallic && mt.setFloat("metallic", bt.metallic), null !== bt.roughness && mt.setFloat("glossiness", 1 - bt.roughness), null !== bt.roughness || null !== bt.metallic || null !== bt.metallicTexture ? (null !== bt.albedoTexture && (mt.setTexture("albedoSampler", bt.albedoTexture), mt.setMatrix("albedoMatrix", bt.albedoTexture.getTextureMatrix())), null !== bt.albedoColor && mt.setColor3("albedoColor", bt.albedoColor)) : (null !== bt.reflectivityTexture ? (mt.setTexture("reflectivitySampler", bt.reflectivityTexture), mt.setMatrix("reflectivityMatrix", bt.reflectivityTexture.getTextureMatrix())) : null !== bt.reflectivityColor && mt.setColor3("reflectivityColor", bt.reflectivityColor), null !== bt.microSurface && mt.setFloat("glossiness", bt.microSurface));
            else if ("StandardMaterial" === bt.getClassName()) null !== bt.specularTexture && (mt.setTexture("reflectivitySampler", bt.specularTexture), mt.setMatrix("reflectivityMatrix", bt.specularTexture.getTextureMatrix())), null !== bt.specularColor && mt.setColor3("reflectivityColor", bt.specularColor);
            else if ("OpenPBRMaterial" === bt.getClassName()) {
              const tt = bt;
              tt._useRoughnessFromMetallicTextureGreen && tt.baseMetalnessTexture ? (mt.setTexture("reflectivitySampler", tt.baseMetalnessTexture), mt.setMatrix("reflectivityMatrix", tt.baseMetalnessTexture.getTextureMatrix())) : tt.baseMetalnessTexture ? (mt.setTexture("metallicSampler", tt.baseMetalnessTexture), mt.setMatrix("metallicMatrix", tt.baseMetalnessTexture.getTextureMatrix())) : tt.specularRoughnessTexture && (mt.setTexture("roughnessSampler", tt.specularRoughnessTexture), mt.setMatrix("roughnessMatrix", tt.specularRoughnessTexture.getTextureMatrix())), mt.setFloat("metallic", tt.baseMetalness), mt.setFloat("glossiness", 1 - tt.specularRoughness), null !== tt.baseColorTexture && (mt.setTexture("albedoSampler", tt.baseColorTexture), mt.setMatrix("albedoMatrix", tt.baseColorTexture.getTextureMatrix())), null !== tt.baseColor && mt.setColor3("albedoColor", tt.baseColor)
            }
            if (this._enableIrradiance && Lt.environmentTexture) {
              const tt = Lt.environmentTexture,
                pt = Lt.postProcessRenderPipelineManager.supportedPipelines.find((tt => "IBLShadowsRenderPipeline" === tt.getClassName()));
              if (pt) {
                const tt = pt._getAccumulatedTexture();
                tt && (mt.setTexture("iblShadowSampler", tt), mt.setFloat2("shadowTextureSize", tt.getSize().width, tt.getSize().height))
              }
              if (mt.setMatrix("reflectionMatrix", tt.getReflectionTextureMatrix()), mt.setFloat2("vReflectionInfos", tt.level * Lt.iblIntensity, 0), mt.setTexture("reflectionSampler", tt), tt.irradianceTexture && (mt.setTexture("irradianceSampler", tt.irradianceTexture), tt.irradianceTexture._dominantDirection && mt.setVector3("vReflectionDominantDirection", tt.irradianceTexture._dominantDirection)), tt.sphericalPolynomial) {
                const pt = tt.sphericalPolynomial;
                if (pt.preScaledHarmonics) {
                  const tt = pt.preScaledHarmonics;
                  mt.setVector3("vSphericalL00", tt.l00), mt.setVector3("vSphericalL1_1", tt.l1_1), mt.setVector3("vSphericalL10", tt.l10), mt.setVector3("vSphericalL11", tt.l11), mt.setVector3("vSphericalL2_2", tt.l2_2), mt.setVector3("vSphericalL2_1", tt.l2_1), mt.setVector3("vSphericalL20", tt.l20), mt.setVector3("vSphericalL21", tt.l21), mt.setVector3("vSphericalL22", tt.l22)
                } else mt.setFloat3("vSphericalX", pt.x.x, pt.x.y, pt.x.z), mt.setFloat3("vSphericalY", pt.y.x, pt.y.y, pt.y.z), mt.setFloat3("vSphericalZ", pt.z.x, pt.z.y, pt.z.z), mt.setFloat3("vSphericalXX_ZZ", pt.xx.x - pt.zz.x, pt.xx.y - pt.zz.y, pt.xx.z - pt.zz.z), mt.setFloat3("vSphericalYY_ZZ", pt.yy.x - pt.zz.x, pt.yy.y - pt.zz.y, pt.yy.z - pt.zz.z), mt.setFloat3("vSphericalZZ", pt.zz.x, pt.zz.y, pt.zz.z), mt.setFloat3("vSphericalXY", pt.xy.x, pt.xy.y, pt.xy.z), mt.setFloat3("vSphericalYZ", pt.yz.x, pt.yz.y, pt.yz.z), mt.setFloat3("vSphericalZX", pt.zx.x, pt.zx.y, pt.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === bt.getClassName()) {
                const tt = bt;
                mt.setFloat("vSubsurfaceWeight", tt.subsurfaceWeight), tt.subsurfaceWeightTexture && (mt.setTexture("subsurfaceWeightSampler", tt.subsurfaceWeightTexture), mt.setMatrix("subsurfaceWeightMatrix", tt.subsurfaceWeightTexture.getTextureMatrix())), mt.setFloat("vTransmissionWeight", tt.transmissionWeight), tt.transmissionWeightTexture && (mt.setTexture("transmissionWeightSampler", tt.transmissionWeightTexture), mt.setMatrix("transmissionWeightMatrix", tt.transmissionWeightTexture.getTextureMatrix())), mt.setFloat("vTransmissionScatterAnisotropy", tt.transmissionScatterAnisotropy), mt.setFloat("vSubsurfaceScatterAnisotropy", tt.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, mp.i)(mt, bt, this._scene), pt.useBones && pt.computeBonesUsingShaders && pt.skeleton) {
              const tt = pt.skeleton;
              if (tt.isUsingTextureForMatrices && mt.getUniformIndex("boneTextureInfo") > -1) {
                const ht = tt.getTransformMatrixTexture(pt);
                mt.setTexture("boneSampler", ht), mt.setFloat2("boneTextureInfo", tt._textureWidth, tt._textureHeight)
              } else mt.setMatrices("mBones", pt.skeleton.getTransformMatrices(pt));
              (this._enableVelocity || this._enableVelocityLinear) && mt.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[pt.uniqueId])
            }
            if ((0, Jt.t)(pt, mt), pt.morphTargetManager && pt.morphTargetManager.isUsingTextureForTargets && pt.morphTargetManager._bind(mt), (this._enableVelocity || this._enableVelocityLinear) && (mt.setMatrix("previousWorld", this._previousTransformationMatrices[ht.uniqueId].Zm), mt.setMatrix("previousViewProjection", this._previousTransformationMatrices[ht.uniqueId].viewProjection)), this._enableObjectId) {
              let tt = pt.uniqueId;
              if (this.objectIdProvider) tt = (0, rp.k)(pt, this.objectIdProvider);
              else if (tt > 16777215) throw new Error(`Invalid geometry object ID ${tt} for mesh "${pt.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              mt.setFloat("objectId", tt)
            }
            if (this._enableMeshBlendTag) {
              const tt = this.meshBlendTagProvider ? (0, rp.g)(pt, this.meshBlendTagProvider) : pt.meshBlendingTag;
              mt.setInt("meshBlendTag", tt)
            }
            Gt && pt.hasThinInstances && mt.setMatrix("world", et), pt._processRendering(ht, tt, mt, bt.fillMode, Ut, Gt, ((tt, pt) => {
              tt || mt.setMatrix("world", pt)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[ht.uniqueId].Zm = et.clone(), this._previousTransformationMatrices[ht.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), pt.skeleton && this._copyBonesTransformationMatrices(pt.skeleton.getTransformMatrices(pt), this._previousBonesTransformationMatrices[ht.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (pt, ht, Lt) => {
          if ((Lt || 0 === ht) && pt.FX)
            for (let Rt = 0; Rt < pt.FX.length; ++Rt) {
              const ht = pt.FX[Rt],
                Lt = ht.Jr(),
                At = ht.getRenderingMesh();
              if (!Lt) continue;
              const bt = At._getInstancesRenderList(ht._id, !!ht.getReplacementMesh()),
                Ut = tt.getCaps().instancedArrays && (null !== bt.visibleInstances[ht._id] || At.hasThinInstances);
              if (!this.isReady(ht, Ut)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (pt, ht, Lt, Rt) => {
          let At;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.Vr().bindAttachments(this._attachmentsFromPrePass)
          }
          if (Rt.length) {
            for (tt.setColorWrite(!1), At = 0; At < Rt.length; At++) it(Rt.data[At]);
            tt.setColorWrite(!0)
          }
          for (At = 0; At < pt.length; At++) it(pt.data[At]);
          for (tt.setDepthWrite(!1), At = 0; At < ht.length; At++) it(ht.data[At]);
          if (this.renderTransparentMeshes)
            for (At = 0; At < Lt.length; At++) it(Lt.data[At]);
          tt.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const tt = this._scene.Vr();
        return {
          width: Math.max(1, Math.floor(tt.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(tt.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(tt, pt) {
        for (let ht = 0; ht < tt.length; ht++) pt[ht] = tt[ht];
        return pt
      }
    }
    Np.ForceGLSL = !1, Np.DEPTH_TEXTURE_TYPE = 0, Np.NORMAL_TEXTURE_TYPE = 1, Np.POSITION_TEXTURE_TYPE = 2, Np.VELOCITY_TEXTURE_TYPE = 3, Np.REFLECTIVITY_TEXTURE_TYPE = 4, Np.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Np.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Np.IRRADIANCE_TEXTURE_TYPE = 7, Np.OBJECT_ID_TEXTURE_TYPE = 8, Np.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Np._SceneComponentInitialization = tt => {
      throw (0, qp.k)("GeometryBufferRendererSceneComponent")
    };
    var wp = ht(41278);
    const xp = {
      effect: null,
      subMesh: null
    };

    function Hp(tt) {
      if ("number" === typeof tt) return 1;
      if (tt instanceof nt.p) return 2;
      if (tt instanceof nt.s || tt instanceof Ht.c) return 3;
      if (tt instanceof nt.w || tt instanceof Ht.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class Vp {
      populateVectorFromLinkedProperties(tt) {
        const pt = Hp(tt);
        for (const ht in this.linkedProperties) {
          const tt = this.linkedProperties[ht],
            Lt = tt.numComponents;
          if (pt < Lt || tt.targetUniformComponentOffset > pt - Lt) return void(1 == Lt ? jt.c.Error(`Float property ${tt.name} has an offset that is too large.`) : jt.c.Error(`Vector${Lt} property ${tt.name} won't fit in Vector${pt} or has an offset that is too large.`));
          "number" === typeof tt.value ? Vp._tmpArray[tt.targetUniformComponentOffset] = tt.value : tt.value.toArray(Vp._tmpArray, tt.targetUniformComponentOffset)
        }
        tt.Gm(Vp._tmpArray)
      }
      constructor(tt, pt) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = tt, this.numComponents = pt
      }
    }
    Vp._tmpArray = [0, 0, 0, 0];
    class cp {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          At = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = tt, this.targetUniformName = ht, this.defaultValue = pt, this.value = pt, this.targetUniformComponentNum = Lt, this.targetUniformComponentOffset = Rt, this.requiredDefine = At
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : Hp(this.defaultValue)
      }
    }
    class zp {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(tt, pt, ht) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = tt, this.samplerPrefix = pt, this.textureDefine = ht
      }
    }
    class ap extends((0, Kp.e)((0, fp.d)(Zt.d))) {}
    class Ep extends(function(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(ap)) {}
    class Sp extends((0, Vt.f)(Ep)) {
      constructor(tt) {
        super(tt), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class Jp extends((0, ip.d)(zt.e)) {}
    let th = (() => {
        var tt, pt, Lt, Rt, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, st, dt, Wt, ut, Ft, Zt, yt, Nt, wt, Vt, zt, tp, pp, hp, Lp, Rp, Ap, bp, Up, Gp, ep, kp, fp, Kp, ip, qp, op, Ip, Qp, Yp, Bp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, wp, Hp, ap, Ep, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh, Mh, Ch, jh, lh, Xh, sh;
        let dh, Wh, uh, Ph, gh, Fh, nh, vh, Zh, yh, Nh, wh, xh, Hh, Vh, ch, zh, ah, Eh, Sh, Jh, tL, pL, hL, LL, RL, AL, bL, UL, GL, eL, kL, mL, TL, OL, rL, fL, KL, iL, qL, oL, IL, QL, YL, BL, DL, ML, CL, jL, lL, XL, sL, dL, WL, uL, PL, gL, FL, nL, vL, ZL, yL, NL, wL, xL, HL, VL, cL, zL, aL, EL, SL, JL, tR, pR, hR, LR, RR, AR, bR, UR, GR, eR, kR, mR, TR, OR, rR, fR, KR, iR, qR, oR, IR, QR, YR, BR, DR, MR, CR, jR, lR, XR, sR, dR, WR = Jp,
          uR = [],
          PR = [],
          gR = [],
          FR = [],
          nR = [],
          vR = [],
          ZR = [],
          yR = [],
          NR = [],
          wR = [],
          xR = [],
          HR = [],
          VR = [],
          cR = [],
          zR = [],
          aR = [],
          ER = [],
          SR = [],
          JR = [],
          tA = [],
          pA = [],
          hA = [],
          LA = [],
          RA = [],
          AA = [],
          bA = [],
          UA = [],
          GA = [],
          eA = [],
          kA = [],
          mA = [],
          TA = [],
          OA = [],
          rA = [],
          fA = [],
          KA = [],
          iA = [],
          qA = [],
          oA = [],
          IA = [],
          QA = [],
          YA = [],
          BA = [],
          DA = [],
          MA = [],
          CA = [],
          jA = [],
          lA = [],
          XA = [],
          sA = [],
          dA = [],
          WA = [],
          uA = [],
          PA = [],
          gA = [],
          FA = [],
          nA = [],
          vA = [],
          ZA = [],
          yA = [],
          NA = [],
          wA = [],
          xA = [],
          HA = [],
          VA = [],
          cA = [],
          zA = [],
          aA = [],
          EA = [],
          SA = [],
          JA = [],
          tb = [],
          pb = [],
          hb = [],
          Lb = [],
          Rb = [],
          Ab = [],
          bb = [],
          Ub = [],
          Gb = [],
          eb = [],
          kb = [],
          mb = [],
          Tb = [],
          Ob = [],
          rb = [],
          fb = [],
          Kb = [],
          ib = [],
          qb = [],
          ob = [],
          Ib = [],
          Qb = [],
          Yb = [],
          Bb = [],
          Db = [],
          Mb = [],
          Cb = [],
          jb = [],
          lb = [],
          Xb = [],
          sb = [],
          db = [],
          Wb = [],
          ub = [],
          Pb = [],
          gb = [],
          Fb = [],
          nb = [],
          vb = [],
          Zb = [],
          yb = [],
          Nb = [],
          wb = [],
          xb = [],
          Hb = [],
          Vb = [],
          cb = [],
          zb = [],
          ab = [],
          Eb = [],
          Sb = [],
          Jb = [],
          tU = [],
          pU = [],
          hU = [],
          LU = [],
          RU = [],
          AU = [],
          bU = [],
          UU = [],
          GU = [],
          eU = [],
          kU = [],
          mU = [],
          TU = [],
          OU = [],
          rU = [],
          fU = [],
          KU = [],
          iU = [],
          qU = [],
          oU = [],
          IU = [],
          QU = [],
          YU = [],
          BU = [],
          DU = [],
          MU = [],
          CU = [],
          jU = [],
          lU = [],
          XU = [],
          sU = [],
          dU = [],
          WU = [],
          uU = [],
          PU = [],
          gU = [],
          FU = [],
          nU = [],
          vU = [],
          ZU = [],
          yU = [],
          NU = [],
          wU = [],
          xU = [],
          HU = [],
          VU = [],
          cU = [],
          zU = [],
          aU = [],
          EU = [],
          SU = [],
          JU = [],
          tG = [],
          pG = [],
          hG = [],
          LG = [],
          RG = [],
          AG = [],
          bG = [],
          UG = [],
          GG = [],
          eG = [],
          kG = [],
          mG = [],
          TG = [],
          OG = [],
          rG = [],
          fG = [],
          KG = [],
          iG = [],
          qG = [],
          oG = [],
          IG = [],
          QG = [],
          YG = [],
          BG = [],
          DG = [],
          MG = [],
          CG = [],
          jG = [],
          lG = [],
          XG = [];
        return tt = class extends WR {
          get baseWeight() {
            return (0, Mt.c)(this, pt, "f")
          }
          set baseWeight(tt) {
            (0, Mt.e)(this, pt, tt, "f")
          }
          get baseWeightTexture() {
            return (0, Mt.c)(this, Lt, "f")
          }
          set baseWeightTexture(tt) {
            (0, Mt.e)(this, Lt, tt, "f")
          }
          get baseColor() {
            return (0, Mt.c)(this, Rt, "f")
          }
          set baseColor(tt) {
            (0, Mt.e)(this, Rt, tt, "f")
          }
          get baseColorTexture() {
            return (0, Mt.c)(this, bt, "f")
          }
          set baseColorTexture(tt) {
            (0, Mt.e)(this, bt, tt, "f")
          }
          get baseDiffuseRoughness() {
            return (0, Mt.c)(this, Ut, "f")
          }
          set baseDiffuseRoughness(tt) {
            (0, Mt.e)(this, Ut, tt, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, Mt.c)(this, Gt, "f")
          }
          set baseDiffuseRoughnessTexture(tt) {
            (0, Mt.e)(this, Gt, tt, "f")
          }
          get baseMetalness() {
            return (0, Mt.c)(this, et, "f")
          }
          set baseMetalness(tt) {
            (0, Mt.e)(this, et, tt, "f")
          }
          get baseMetalnessTexture() {
            return (0, Mt.c)(this, kt, "f")
          }
          set baseMetalnessTexture(tt) {
            (0, Mt.e)(this, kt, tt, "f")
          }
          get specularWeight() {
            return (0, Mt.c)(this, mt, "f")
          }
          set specularWeight(tt) {
            (0, Mt.e)(this, mt, tt, "f")
          }
          get specularWeightTexture() {
            return (0, Mt.c)(this, Tt, "f")
          }
          set specularWeightTexture(tt) {
            (0, Mt.e)(this, Tt, tt, "f")
          }
          get specularColor() {
            return (0, Mt.c)(this, Ot, "f")
          }
          set specularColor(tt) {
            (0, Mt.e)(this, Ot, tt, "f")
          }
          get specularColorTexture() {
            return (0, Mt.c)(this, rt, "f")
          }
          set specularColorTexture(tt) {
            (0, Mt.e)(this, rt, tt, "f")
          }
          get specularRoughness() {
            return (0, Mt.c)(this, ft, "f")
          }
          set specularRoughness(tt) {
            (0, Mt.e)(this, ft, tt, "f")
          }
          get specularRoughnessTexture() {
            return (0, Mt.c)(this, Kt, "f")
          }
          set specularRoughnessTexture(tt) {
            (0, Mt.e)(this, Kt, tt, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, Mt.c)(this, it, "f")
          }
          set specularRoughnessAnisotropy(tt) {
            (0, Mt.e)(this, it, tt, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, Mt.c)(this, qt, "f")
          }
          set specularRoughnessAnisotropyTexture(tt) {
            (0, Mt.e)(this, qt, tt, "f")
          }
          get specularIor() {
            return (0, Mt.c)(this, ot, "f")
          }
          set specularIor(tt) {
            (0, Mt.e)(this, ot, tt, "f")
          }
          get transmissionWeight() {
            return (0, Mt.c)(this, It, "f")
          }
          set transmissionWeight(tt) {
            (0, Mt.e)(this, It, tt, "f")
          }
          get transmissionWeightTexture() {
            return (0, Mt.c)(this, Qt, "f")
          }
          set transmissionWeightTexture(tt) {
            (0, Mt.e)(this, Qt, tt, "f")
          }
          get transmissionColor() {
            return (0, Mt.c)(this, Yt, "f")
          }
          set transmissionColor(tt) {
            (0, Mt.e)(this, Yt, tt, "f")
          }
          get transmissionColorTexture() {
            return (0, Mt.c)(this, Bt, "f")
          }
          set transmissionColorTexture(tt) {
            (0, Mt.e)(this, Bt, tt, "f")
          }
          get transmissionDepth() {
            return (0, Mt.c)(this, Dt, "f")
          }
          set transmissionDepth(tt) {
            (0, Mt.e)(this, Dt, tt, "f")
          }
          get transmissionDepthTexture() {
            return (0, Mt.c)(this, st, "f")
          }
          set transmissionDepthTexture(tt) {
            (0, Mt.e)(this, st, tt, "f")
          }
          get transmissionScatter() {
            return (0, Mt.c)(this, dt, "f")
          }
          set transmissionScatter(tt) {
            (0, Mt.e)(this, dt, tt, "f")
          }
          get transmissionScatterTexture() {
            return (0, Mt.c)(this, Wt, "f")
          }
          set transmissionScatterTexture(tt) {
            (0, Mt.e)(this, Wt, tt, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, Mt.c)(this, ut, "f")
          }
          set transmissionScatterAnisotropy(tt) {
            (0, Mt.e)(this, ut, tt, "f")
          }
          get transmissionDispersionScale() {
            return (0, Mt.c)(this, Ft, "f")
          }
          set transmissionDispersionScale(tt) {
            (0, Mt.e)(this, Ft, tt, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, Mt.c)(this, Zt, "f")
          }
          set transmissionDispersionScaleTexture(tt) {
            (0, Mt.e)(this, Zt, tt, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, Mt.c)(this, yt, "f")
          }
          set transmissionDispersionAbbeNumber(tt) {
            (0, Mt.e)(this, yt, tt, "f")
          }
          get subsurfaceWeight() {
            return (0, Mt.c)(this, Nt, "f")
          }
          set subsurfaceWeight(tt) {
            (0, Mt.e)(this, Nt, tt, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, Mt.c)(this, wt, "f")
          }
          set subsurfaceWeightTexture(tt) {
            (0, Mt.e)(this, wt, tt, "f")
          }
          get subsurfaceColor() {
            return (0, Mt.c)(this, Vt, "f")
          }
          set subsurfaceColor(tt) {
            (0, Mt.e)(this, Vt, tt, "f")
          }
          get subsurfaceColorTexture() {
            return (0, Mt.c)(this, zt, "f")
          }
          set subsurfaceColorTexture(tt) {
            (0, Mt.e)(this, zt, tt, "f")
          }
          get subsurfaceRadius() {
            return (0, Mt.c)(this, tp, "f")
          }
          set subsurfaceRadius(tt) {
            (0, Mt.e)(this, tp, tt, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, Mt.c)(this, pp, "f")
          }
          set subsurfaceRadiusScale(tt) {
            (0, Mt.e)(this, pp, tt, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, Mt.c)(this, hp, "f")
          }
          set subsurfaceRadiusScaleTexture(tt) {
            (0, Mt.e)(this, hp, tt, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, Mt.c)(this, Lp, "f")
          }
          set subsurfaceScatterAnisotropy(tt) {
            (0, Mt.e)(this, Lp, tt, "f")
          }
          get coatWeight() {
            return (0, Mt.c)(this, Rp, "f")
          }
          set coatWeight(tt) {
            (0, Mt.e)(this, Rp, tt, "f")
          }
          get coatWeightTexture() {
            return (0, Mt.c)(this, Ap, "f")
          }
          set coatWeightTexture(tt) {
            (0, Mt.e)(this, Ap, tt, "f")
          }
          get coatColor() {
            return (0, Mt.c)(this, bp, "f")
          }
          set coatColor(tt) {
            (0, Mt.e)(this, bp, tt, "f")
          }
          get coatColorTexture() {
            return (0, Mt.c)(this, Up, "f")
          }
          set coatColorTexture(tt) {
            (0, Mt.e)(this, Up, tt, "f")
          }
          get coatRoughness() {
            return (0, Mt.c)(this, Gp, "f")
          }
          set coatRoughness(tt) {
            (0, Mt.e)(this, Gp, tt, "f")
          }
          get coatRoughnessTexture() {
            return (0, Mt.c)(this, ep, "f")
          }
          set coatRoughnessTexture(tt) {
            (0, Mt.e)(this, ep, tt, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, Mt.c)(this, kp, "f")
          }
          set coatRoughnessAnisotropy(tt) {
            (0, Mt.e)(this, kp, tt, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, Mt.c)(this, fp, "f")
          }
          set coatRoughnessAnisotropyTexture(tt) {
            (0, Mt.e)(this, fp, tt, "f")
          }
          get coatIor() {
            return (0, Mt.c)(this, Kp, "f")
          }
          set coatIor(tt) {
            (0, Mt.e)(this, Kp, tt, "f")
          }
          get coatDarkening() {
            return (0, Mt.c)(this, ip, "f")
          }
          set coatDarkening(tt) {
            (0, Mt.e)(this, ip, tt, "f")
          }
          get coatDarkeningTexture() {
            return (0, Mt.c)(this, qp, "f")
          }
          set coatDarkeningTexture(tt) {
            (0, Mt.e)(this, qp, tt, "f")
          }
          get fuzzWeight() {
            return (0, Mt.c)(this, op, "f")
          }
          set fuzzWeight(tt) {
            (0, Mt.e)(this, op, tt, "f")
          }
          get fuzzWeightTexture() {
            return (0, Mt.c)(this, Ip, "f")
          }
          set fuzzWeightTexture(tt) {
            (0, Mt.e)(this, Ip, tt, "f")
          }
          get fuzzColor() {
            return (0, Mt.c)(this, Qp, "f")
          }
          set fuzzColor(tt) {
            (0, Mt.e)(this, Qp, tt, "f")
          }
          get fuzzColorTexture() {
            return (0, Mt.c)(this, Yp, "f")
          }
          set fuzzColorTexture(tt) {
            (0, Mt.e)(this, Yp, tt, "f")
          }
          get fuzzRoughness() {
            return (0, Mt.c)(this, Bp, "f")
          }
          set fuzzRoughness(tt) {
            (0, Mt.e)(this, Bp, tt, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, Mt.c)(this, Cp, "f")
          }
          set fuzzRoughnessTexture(tt) {
            (0, Mt.e)(this, Cp, tt, "f")
          }
          get geometryThinWalled() {
            return (0, Mt.c)(this, jp, "f")
          }
          set geometryThinWalled(tt) {
            (0, Mt.e)(this, jp, tt, "f")
          }
          get geometryNormalTexture() {
            return (0, Mt.c)(this, lp, "f")
          }
          set geometryNormalTexture(tt) {
            (0, Mt.e)(this, lp, tt, "f")
          }
          get geometryTangent() {
            return (0, Mt.c)(this, Xp, "f")
          }
          set geometryTangent(tt) {
            (0, Mt.e)(this, Xp, tt, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(tt) {
            this.geometryTangent = new nt.p(Math.cos(tt), Math.sin(tt))
          }
          get geometryTangentTexture() {
            return (0, Mt.c)(this, sp, "f")
          }
          set geometryTangentTexture(tt) {
            (0, Mt.e)(this, sp, tt, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, Mt.c)(this, dp, "f")
          }
          set geometryCoatNormalTexture(tt) {
            (0, Mt.e)(this, dp, tt, "f")
          }
          get geometryCoatTangent() {
            return (0, Mt.c)(this, Wp, "f")
          }
          set geometryCoatTangent(tt) {
            (0, Mt.e)(this, Wp, tt, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(tt) {
            this.geometryCoatTangent = new nt.p(Math.cos(tt), Math.sin(tt))
          }
          get geometryCoatTangentTexture() {
            return (0, Mt.c)(this, Pp, "f")
          }
          set geometryCoatTangentTexture(tt) {
            (0, Mt.e)(this, Pp, tt, "f")
          }
          get geometryOpacity() {
            return (0, Mt.c)(this, gp, "f")
          }
          set geometryOpacity(tt) {
            (0, Mt.e)(this, gp, tt, "f")
          }
          get geometryOpacityTexture() {
            return (0, Mt.c)(this, Fp, "f")
          }
          set geometryOpacityTexture(tt) {
            (0, Mt.e)(this, Fp, tt, "f")
          }
          get geometryThickness() {
            return (0, Mt.c)(this, np, "f")
          }
          set geometryThickness(tt) {
            (0, Mt.e)(this, np, tt, "f")
          }
          get geometryThicknessTexture() {
            return (0, Mt.c)(this, vp, "f")
          }
          set geometryThicknessTexture(tt) {
            (0, Mt.e)(this, vp, tt, "f")
          }
          get emissionLuminance() {
            return (0, Mt.c)(this, Zp, "f")
          }
          set emissionLuminance(tt) {
            (0, Mt.e)(this, Zp, tt, "f")
          }
          get emissionColor() {
            return (0, Mt.c)(this, yp, "f")
          }
          set emissionColor(tt) {
            (0, Mt.e)(this, yp, tt, "f")
          }
          get emissionColorTexture() {
            return (0, Mt.c)(this, wp, "f")
          }
          set emissionColorTexture(tt) {
            (0, Mt.e)(this, wp, tt, "f")
          }
          get thinFilmWeight() {
            return (0, Mt.c)(this, Hp, "f")
          }
          set thinFilmWeight(tt) {
            (0, Mt.e)(this, Hp, tt, "f")
          }
          get thinFilmWeightTexture() {
            return (0, Mt.c)(this, ap, "f")
          }
          set thinFilmWeightTexture(tt) {
            (0, Mt.e)(this, ap, tt, "f")
          }
          get thinFilmThickness() {
            return (0, Mt.c)(this, Ep, "f")
          }
          set thinFilmThickness(tt) {
            (0, Mt.e)(this, Ep, tt, "f")
          }
          get thinFilmThicknessMin() {
            return (0, Mt.c)(this, th, "f")
          }
          set thinFilmThicknessMin(tt) {
            (0, Mt.e)(this, th, tt, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, Mt.c)(this, ph, "f")
          }
          set thinFilmThicknessTexture(tt) {
            (0, Mt.e)(this, ph, tt, "f")
          }
          get thinFilmIor() {
            return (0, Mt.c)(this, hh, "f")
          }
          set thinFilmIor(tt) {
            (0, Mt.e)(this, hh, tt, "f")
          }
          get ambientOcclusionTexture() {
            return (0, Mt.c)(this, Lh, "f")
          }
          set ambientOcclusionTexture(tt) {
            (0, Mt.e)(this, Lh, tt, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(tt) {
            this._sssQuality !== tt && (this._sssQuality = tt, this.TAt(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(tt) {
            this._sssIrradianceTexture !== tt && (this._sssIrradianceTexture = tt, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(tt) {
            this._sssDepthTexture !== tt && (this._sssDepthTexture = tt, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, Mt.c)(this, Rh, "f")
          }
          set directIntensity(tt) {
            (0, Mt.e)(this, Rh, tt, "f")
          }
          get environmentIntensity() {
            return (0, Mt.c)(this, Ah, "f")
          }
          set environmentIntensity(tt) {
            (0, Mt.e)(this, Ah, tt, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, Mt.c)(this, bh, "f")
          }
          set useSpecularWeightFromTextureAlpha(tt) {
            (0, Mt.e)(this, bh, tt, "f")
          }
          get forceAlphaTest() {
            return (0, Mt.c)(this, Uh, "f")
          }
          set forceAlphaTest(tt) {
            (0, Mt.e)(this, Uh, tt, "f")
          }
          get alphaCutOff() {
            return (0, Mt.c)(this, Gh, "f")
          }
          set alphaCutOff(tt) {
            (0, Mt.e)(this, Gh, tt, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, Mt.c)(this, eh, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(tt) {
            (0, Mt.e)(this, eh, tt, "f")
          }
          get useAmbientInGrayScale() {
            return (0, Mt.c)(this, kh, "f")
          }
          set useAmbientInGrayScale(tt) {
            (0, Mt.e)(this, kh, tt, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Ht.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === At.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(tt) {
            tt !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? At.b.LIGHTFALLOFF_PHYSICAL : At.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === At.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(tt) {
            tt !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? At.b.LIGHTFALLOFF_GLTF : At.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, Mt.c)(this, mh, "f")
          }
          set useObjectSpaceNormalMap(tt) {
            (0, Mt.e)(this, mh, tt, "f")
          }
          get useParallax() {
            return (0, Mt.c)(this, Th, "f")
          }
          set useParallax(tt) {
            (0, Mt.e)(this, Th, tt, "f")
          }
          get useParallaxOcclusion() {
            return (0, Mt.c)(this, Oh, "f")
          }
          set useParallaxOcclusion(tt) {
            (0, Mt.e)(this, Oh, tt, "f")
          }
          get parallaxScaleBias() {
            return (0, Mt.c)(this, rh, "f")
          }
          set parallaxScaleBias(tt) {
            (0, Mt.e)(this, rh, tt, "f")
          }
          get disableLighting() {
            return (0, Mt.c)(this, fh, "f")
          }
          set disableLighting(tt) {
            (0, Mt.e)(this, fh, tt, "f")
          }
          get forceIrradianceInFragment() {
            return (0, Mt.c)(this, Kh, "f")
          }
          set forceIrradianceInFragment(tt) {
            (0, Mt.e)(this, Kh, tt, "f")
          }
          get maxSimultaneousLights() {
            return (0, Mt.c)(this, ih, "f")
          }
          set maxSimultaneousLights(tt) {
            (0, Mt.e)(this, ih, tt, "f")
          }
          get invertNormalMapX() {
            return (0, Mt.c)(this, qh, "f")
          }
          set invertNormalMapX(tt) {
            (0, Mt.e)(this, qh, tt, "f")
          }
          get invertNormalMapY() {
            return (0, Mt.c)(this, oh, "f")
          }
          set invertNormalMapY(tt) {
            (0, Mt.e)(this, oh, tt, "f")
          }
          get twoSidedLighting() {
            return (0, Mt.c)(this, Ih, "f")
          }
          set twoSidedLighting(tt) {
            (0, Mt.e)(this, Ih, tt, "f")
          }
          get useAlphaFresnel() {
            return (0, Mt.c)(this, Qh, "f")
          }
          set useAlphaFresnel(tt) {
            (0, Mt.e)(this, Qh, tt, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, Mt.c)(this, Yh, "f")
          }
          set useLinearAlphaFresnel(tt) {
            (0, Mt.e)(this, Yh, tt, "f")
          }
          get environmentBRDFTexture() {
            return (0, Mt.c)(this, Bh, "f")
          }
          set environmentBRDFTexture(tt) {
            (0, Mt.e)(this, Bh, tt, "f")
          }
          get forceNormalForward() {
            return (0, Mt.c)(this, Dh, "f")
          }
          set forceNormalForward(tt) {
            (0, Mt.e)(this, Dh, tt, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, Mt.c)(this, Mh, "f")
          }
          set enableSpecularAntiAliasing(tt) {
            (0, Mt.e)(this, Mh, tt, "f")
          }
          get useHorizonOcclusion() {
            return (0, Mt.c)(this, Ch, "f")
          }
          set useHorizonOcclusion(tt) {
            (0, Mt.e)(this, Ch, tt, "f")
          }
          get useRadianceOcclusion() {
            return (0, Mt.c)(this, jh, "f")
          }
          set useRadianceOcclusion(tt) {
            (0, Mt.e)(this, jh, tt, "f")
          }
          get unlit() {
            return (0, Mt.c)(this, lh, "f")
          }
          set unlit(tt) {
            (0, Mt.e)(this, lh, tt, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Mt.c)(this, Xh, "f")
          }
          set applyDecalMapAfterDetailMap(tt) {
            (0, Mt.e)(this, Xh, tt, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(tt) {
            this._backgroundRefractionTexture = tt, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(tt) {
            this._refractionHighQualityBlur !== tt && (this._refractionHighQualityBlur = tt, this.TAt(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(tt) {
            this._realTimeFiltering = tt, this.TAt(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(tt) {
            this._realTimeFilteringQuality = tt, this.TAt(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(tt) {
            this._fuzzSampleNumber = tt, this.TAt(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, Mt.c)(this, sh, "f")
          }
          set debugMode(tt) {
            (0, Mt.e)(this, sh, tt, "f")
          }
          constructor(ht, Ct) {
            super(ht, Ct, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || tt.ForceGLSL), pt.set(this, ((0, Mt.l)(this, uR), (0, Mt.l)(this, PR, void 0))), this._baseWeight = ((0, Mt.l)(this, gR), new cp("base_weight", 1, "vBaseWeight", 1)), Lt.set(this, (0, Mt.l)(this, FR, void 0)), this._baseWeightTexture = ((0, Mt.l)(this, nR), new zp("base_weight", "baseWeight", "BASE_WEIGHT")), Rt.set(this, (0, Mt.l)(this, vR, void 0)), this._baseColor = ((0, Mt.l)(this, ZR), new cp("base_color", Ht.c.White(), "vBaseColor", 4)), bt.set(this, (0, Mt.l)(this, yR, void 0)), this._baseColorTexture = ((0, Mt.l)(this, NR), new zp("base_color", "baseColor", "BASE_COLOR")), Ut.set(this, (0, Mt.l)(this, wR, void 0)), this._baseDiffuseRoughness = ((0, Mt.l)(this, xR), new cp("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), Gt.set(this, (0, Mt.l)(this, HR, void 0)), this._baseDiffuseRoughnessTexture = ((0, Mt.l)(this, VR), new zp("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), et.set(this, (0, Mt.l)(this, cR, void 0)), this._baseMetalness = ((0, Mt.l)(this, zR), new cp("base_metalness", 0, "vReflectanceInfo", 4, 0)), kt.set(this, (0, Mt.l)(this, aR, void 0)), this._baseMetalnessTexture = ((0, Mt.l)(this, ER), new zp("base_metalness", "baseMetalness", "BASE_METALNESS")), mt.set(this, (0, Mt.l)(this, SR, void 0)), this._specularWeight = ((0, Mt.l)(this, JR), new cp("specular_weight", 1, "vReflectanceInfo", 4, 3)), Tt.set(this, (0, Mt.l)(this, tA, void 0)), this._specularWeightTexture = ((0, Mt.l)(this, pA), new zp("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), Ot.set(this, (0, Mt.l)(this, hA, void 0)), this._specularColor = ((0, Mt.l)(this, LA), new cp("specular_color", Ht.c.White(), "vSpecularColor", 4)), rt.set(this, (0, Mt.l)(this, RA, void 0)), this._specularColorTexture = ((0, Mt.l)(this, AA), new zp("specular_color", "specularColor", "SPECULAR_COLOR")), ft.set(this, (0, Mt.l)(this, bA, void 0)), this._specularRoughness = ((0, Mt.l)(this, UA), new cp("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Kt.set(this, (0, Mt.l)(this, GA, void 0)), this._specularRoughnessTexture = ((0, Mt.l)(this, eA), new zp("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), it.set(this, (0, Mt.l)(this, kA, void 0)), this._specularRoughnessAnisotropy = ((0, Mt.l)(this, mA), new cp("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), qt.set(this, (0, Mt.l)(this, TA, void 0)), this._specularRoughnessAnisotropyTexture = ((0, Mt.l)(this, OA), new zp("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), ot.set(this, (0, Mt.l)(this, rA, void 0)), this._specularIor = ((0, Mt.l)(this, fA), new cp("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), It.set(this, (0, Mt.l)(this, KA, void 0)), this._transmissionWeight = ((0, Mt.l)(this, iA), new cp("transmission_weight", 0, "vTransmissionWeight", 1)), Qt.set(this, (0, Mt.l)(this, qA, void 0)), this._transmissionWeightTexture = ((0, Mt.l)(this, oA), new zp("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), Yt.set(this, (0, Mt.l)(this, IA, void 0)), this._transmissionColor = ((0, Mt.l)(this, QA), new cp("transmission_color", Ht.c.White(), "vTransmissionColor", 3, 0)), Bt.set(this, (0, Mt.l)(this, YA, void 0)), this._transmissionColorTexture = ((0, Mt.l)(this, BA), new zp("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Dt.set(this, (0, Mt.l)(this, DA, void 0)), this._transmissionDepth = ((0, Mt.l)(this, MA), new cp("transmission_depth", 0, "vTransmissionDepth", 1, 0)), st.set(this, (0, Mt.l)(this, CA, void 0)), this._transmissionDepthTexture = ((0, Mt.l)(this, jA), new zp("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), dt.set(this, (0, Mt.l)(this, lA, void 0)), this._transmissionScatter = ((0, Mt.l)(this, XA), new cp("transmission_scatter", Ht.c.Black(), "vTransmissionScatter", 3, 0)), Wt.set(this, (0, Mt.l)(this, sA, void 0)), this._transmissionScatterTexture = ((0, Mt.l)(this, dA), new zp("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), ut.set(this, (0, Mt.l)(this, WA, void 0)), this._transmissionScatterAnisotropy = ((0, Mt.l)(this, uA), new cp("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), Ft.set(this, (0, Mt.l)(this, PA, void 0)), this._transmissionDispersionScale = ((0, Mt.l)(this, gA), new cp("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Zt.set(this, (0, Mt.l)(this, FA, void 0)), this._transmissionDispersionScaleTexture = ((0, Mt.l)(this, nA), new zp("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), yt.set(this, (0, Mt.l)(this, vA, void 0)), this._transmissionDispersionAbbeNumber = ((0, Mt.l)(this, ZA), new cp("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), Nt.set(this, (0, Mt.l)(this, yA, void 0)), this._subsurfaceWeight = ((0, Mt.l)(this, NA), new cp("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), wt.set(this, (0, Mt.l)(this, wA, void 0)), this._subsurfaceWeightTexture = ((0, Mt.l)(this, xA), new zp("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Vt.set(this, (0, Mt.l)(this, HA, void 0)), this._subsurfaceColor = ((0, Mt.l)(this, VA), new cp("subsurface_color", new Ht.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), zt.set(this, (0, Mt.l)(this, cA, void 0)), this._subsurfaceColorTexture = ((0, Mt.l)(this, zA), new zp("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), tp.set(this, (0, Mt.l)(this, aA, void 0)), this._subsurfaceRadius = ((0, Mt.l)(this, EA), new cp("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), pp.set(this, (0, Mt.l)(this, SA, void 0)), this._subsurfaceRadiusScale = ((0, Mt.l)(this, JA), new cp("subsurface_radius_scale", new Ht.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), hp.set(this, (0, Mt.l)(this, tb, void 0)), this._subsurfaceRadiusScaleTexture = ((0, Mt.l)(this, pb), new zp("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), Lp.set(this, (0, Mt.l)(this, hb, void 0)), this._subsurfaceScatterAnisotropy = ((0, Mt.l)(this, Lb), new cp("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), Rp.set(this, (0, Mt.l)(this, Rb, void 0)), this._coatWeight = ((0, Mt.l)(this, Ab), new cp("coat_weight", 0, "vCoatWeight", 1, 0)), Ap.set(this, (0, Mt.l)(this, bb, void 0)), this._coatWeightTexture = ((0, Mt.l)(this, Ub), new zp("coat_weight", "coatWeight", "COAT_WEIGHT")), bp.set(this, (0, Mt.l)(this, Gb, void 0)), this._coatColor = ((0, Mt.l)(this, eb), new cp("coat_color", Ht.c.White(), "vCoatColor", 3, 0)), Up.set(this, (0, Mt.l)(this, kb, void 0)), this._coatColorTexture = ((0, Mt.l)(this, mb), new zp("coat_color", "coatColor", "COAT_COLOR")), Gp.set(this, (0, Mt.l)(this, Tb, void 0)), this._coatRoughness = ((0, Mt.l)(this, Ob), new cp("coat_roughness", 0, "vCoatRoughness", 1, 0)), ep.set(this, (0, Mt.l)(this, rb, void 0)), this._coatRoughnessTexture = ((0, Mt.l)(this, fb), new zp("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), kp.set(this, (0, Mt.l)(this, Kb, void 0)), this._coatRoughnessAnisotropy = ((0, Mt.l)(this, ib), new cp("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), fp.set(this, (0, Mt.l)(this, qb, void 0)), this._coatRoughnessAnisotropyTexture = ((0, Mt.l)(this, ob), new zp("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), Kp.set(this, (0, Mt.l)(this, Ib, void 0)), this._coatIor = ((0, Mt.l)(this, Qb), new cp("coat_ior", 1.5, "vCoatIor", 1, 0)), ip.set(this, (0, Mt.l)(this, Yb, void 0)), this._coatDarkening = ((0, Mt.l)(this, Bb), new cp("coat_darkening", 1, "vCoatDarkening", 1, 0)), qp.set(this, (0, Mt.l)(this, Db, void 0)), this._coatDarkeningTexture = ((0, Mt.l)(this, Mb), new zp("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, op.set(this, (0, Mt.l)(this, Cb, void 0)), this._fuzzWeight = ((0, Mt.l)(this, jb), new cp("fuzz_weight", 0, "vFuzzWeight", 1, 0)), Ip.set(this, (0, Mt.l)(this, lb, void 0)), this._fuzzWeightTexture = ((0, Mt.l)(this, Xb), new zp("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), Qp.set(this, (0, Mt.l)(this, sb, void 0)), this._fuzzColor = ((0, Mt.l)(this, db), new cp("fuzz_color", Ht.c.White(), "vFuzzColor", 3, 0)), Yp.set(this, (0, Mt.l)(this, Wb, void 0)), this._fuzzColorTexture = ((0, Mt.l)(this, ub), new zp("fuzz_color", "fuzzColor", "FUZZ_COLOR")), Bp.set(this, (0, Mt.l)(this, Pb, void 0)), this._fuzzRoughness = ((0, Mt.l)(this, gb), new cp("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), Cp.set(this, (0, Mt.l)(this, Fb, void 0)), this._fuzzRoughnessTexture = ((0, Mt.l)(this, nb), new zp("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), jp.set(this, (0, Mt.l)(this, vb, void 0)), this._geometryThinWalled = ((0, Mt.l)(this, Zb), new cp("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), lp.set(this, (0, Mt.l)(this, yb, void 0)), this._geometryNormalTexture = ((0, Mt.l)(this, Nb), new zp("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), Xp.set(this, (0, Mt.l)(this, wb, void 0)), this._geometryTangent = ((0, Mt.l)(this, xb), new cp("geometry_tangent", new nt.p(1, 0), "vSpecularAnisotropy", 3, 0)), sp.set(this, (0, Mt.l)(this, Hb, void 0)), this._geometryTangentTexture = ((0, Mt.l)(this, Vb), new zp("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), dp.set(this, (0, Mt.l)(this, cb, void 0)), this._geometryCoatNormalTexture = ((0, Mt.l)(this, zb), new zp("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Wp.set(this, (0, Mt.l)(this, ab, void 0)), this._geometryCoatTangent = ((0, Mt.l)(this, Eb), new cp("geometry_coat_tangent", new nt.p(1, 0), "vGeometryCoatTangent", 2, 0)), Pp.set(this, (0, Mt.l)(this, Sb, void 0)), this._geometryCoatTangentTexture = ((0, Mt.l)(this, Jb), new zp("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), gp.set(this, (0, Mt.l)(this, tU, void 0)), this._geometryOpacity = ((0, Mt.l)(this, pU), new cp("geometry_opacity", 1, "vBaseColor", 4, 3)), Fp.set(this, (0, Mt.l)(this, hU, void 0)), this._geometryOpacityTexture = ((0, Mt.l)(this, LU), new zp("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), np.set(this, (0, Mt.l)(this, RU, void 0)), this._geometryThickness = ((0, Mt.l)(this, AU), new cp("geometry_thickness", 0, "vGeometryThickness", 1, 0)), vp.set(this, (0, Mt.l)(this, bU, void 0)), this._geometryThicknessTexture = ((0, Mt.l)(this, UU), new zp("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), Zp.set(this, (0, Mt.l)(this, GU, void 0)), this._emissionLuminance = ((0, Mt.l)(this, eU), new cp("emission_luminance", 1, "vLightingIntensity", 4, 1)), yp.set(this, (0, Mt.l)(this, kU, void 0)), this._emissionColor = ((0, Mt.l)(this, mU), new cp("emission_color", Ht.c.Black(), "vEmissionColor", 3)), wp.set(this, (0, Mt.l)(this, TU, void 0)), this._emissionColorTexture = ((0, Mt.l)(this, OU), new zp("emission_color", "emissionColor", "EMISSION_COLOR")), Hp.set(this, (0, Mt.l)(this, rU, void 0)), this._thinFilmWeight = ((0, Mt.l)(this, fU), new cp("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), ap.set(this, (0, Mt.l)(this, KU, void 0)), this._thinFilmWeightTexture = ((0, Mt.l)(this, iU), new zp("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), Ep.set(this, (0, Mt.l)(this, qU, void 0)), this._thinFilmThickness = ((0, Mt.l)(this, oU), new cp("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), th.set(this, (0, Mt.l)(this, IU, void 0)), this._thinFilmThicknessMin = ((0, Mt.l)(this, QU), new cp("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), ph.set(this, (0, Mt.l)(this, YU, void 0)), this._thinFilmThicknessTexture = ((0, Mt.l)(this, BU), new zp("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), hh.set(this, (0, Mt.l)(this, DU, void 0)), this._thinFilmIor = ((0, Mt.l)(this, MU), new cp("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Lh.set(this, (0, Mt.l)(this, CU, void 0)), this._ambientOcclusionTexture = ((0, Mt.l)(this, jU), new zp("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = tt.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, Rh.set(this, (0, Mt.l)(this, lU, 1)), Ah.set(this, ((0, Mt.l)(this, XU), (0, Mt.l)(this, sU, 1))), bh.set(this, ((0, Mt.l)(this, dU), (0, Mt.l)(this, WU, !1))), Uh.set(this, ((0, Mt.l)(this, uU), (0, Mt.l)(this, PU, !1))), Gh.set(this, ((0, Mt.l)(this, gU), (0, Mt.l)(this, FU, .4))), eh.set(this, ((0, Mt.l)(this, nU), (0, Mt.l)(this, vU, !1))), kh.set(this, ((0, Mt.l)(this, ZU), (0, Mt.l)(this, yU, !1))), mh.set(this, ((0, Mt.l)(this, NU), (0, Mt.l)(this, wU, !1))), Th.set(this, ((0, Mt.l)(this, xU), (0, Mt.l)(this, HU, !1))), Oh.set(this, ((0, Mt.l)(this, VU), (0, Mt.l)(this, cU, !1))), rh.set(this, ((0, Mt.l)(this, zU), (0, Mt.l)(this, aU, .05))), fh.set(this, ((0, Mt.l)(this, EU), (0, Mt.l)(this, SU, !1))), Kh.set(this, ((0, Mt.l)(this, JU), (0, Mt.l)(this, tG, !1))), ih.set(this, ((0, Mt.l)(this, pG), (0, Mt.l)(this, hG, 4))), qh.set(this, ((0, Mt.l)(this, LG), (0, Mt.l)(this, RG, !1))), oh.set(this, ((0, Mt.l)(this, AG), (0, Mt.l)(this, bG, !1))), Ih.set(this, ((0, Mt.l)(this, UG), (0, Mt.l)(this, GG, !1))), Qh.set(this, ((0, Mt.l)(this, eG), (0, Mt.l)(this, kG, !1))), Yh.set(this, ((0, Mt.l)(this, mG), (0, Mt.l)(this, TG, !1))), Bh.set(this, ((0, Mt.l)(this, OG), (0, Mt.l)(this, rG, null))), Dh.set(this, ((0, Mt.l)(this, fG), (0, Mt.l)(this, KG, !1))), Mh.set(this, ((0, Mt.l)(this, iG), (0, Mt.l)(this, qG, !1))), Ch.set(this, ((0, Mt.l)(this, oG), (0, Mt.l)(this, IG, !0))), jh.set(this, ((0, Mt.l)(this, QG), (0, Mt.l)(this, YG, !0))), lh.set(this, ((0, Mt.l)(this, BG), (0, Mt.l)(this, DG, !1))), Xh.set(this, ((0, Mt.l)(this, MG), (0, Mt.l)(this, CG, !1))), this._lightingInfos = ((0, Mt.l)(this, jG), new nt.w(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = At.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new lt.f(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, sh.set(this, (0, Mt.l)(this, lG, 0)), this.debugLimit = ((0, Mt.l)(this, XG), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = At.b.MATERIAL_OPAQUE, this.bJ() && !this.bJ()?.Vr().isWebGPU && this.bJ().Vr().Mf < 2 && jt.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), tt._noiseTextures[this.bJ().uniqueId] || (tt._noiseTextures[this.bJ().uniqueId] = new Xt.d(Mp.j.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.bJ(), !1, !0, 1), this.bJ().iJ.addOnce((() => {
              tt._noiseTextures[this.bJ().uniqueId]?.dispose(), delete tt._noiseTextures[this.bJ().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Et.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), Et.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = gt(this.bJ()), this._environmentFuzzBRDFTexture = Pt(this.bJ()), this.prePassConfiguration = new xt.c, this._propertyList = {};
            for (const tt of Object.getOwnPropertyNames(this)) {
              const pt = this[tt];
              pt instanceof cp && (this._propertyList[tt] = pt)
            }
            Object.keys(this._propertyList).forEach((tt => {
              const pt = this._propertyList[tt];
              let ht = this._uniformsList[pt.targetUniformName];
              ht ? ht.numComponents !== pt.targetUniformComponentNum ? jt.c.Error(`Uniform ${pt.targetUniformName} already exists of size ${ht.numComponents}, but trying to set it to ${pt.targetUniformComponentNum}.`) : ht.requiredDefine !== pt.requiredDefine && (ht.requiredDefine = void 0) : (ht = new Vp(pt.targetUniformName, pt.targetUniformComponentNum), ht.requiredDefine = pt.requiredDefine, this._uniformsList[pt.targetUniformName] = ht), "" === ht.firstLinkedKey && (ht.firstLinkedKey = pt.name), ht.linkedProperties[pt.name] = pt
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const tt of Object.getOwnPropertyNames(this)) {
              const pt = this[tt];
              pt instanceof zp && (this._samplersList[tt] = pt)
            }
            for (const tt in this._samplersList) {
              const pt = this._samplersList[tt].textureDefine;
              this._samplerDefines[pt] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[pt + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[pt + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(Et.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(Et.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
          }
          get isPrePassCapable() {
            return !this.disableDepthWrite
          }
          getClassName() {
            return "OpenPBRMaterial"
          }
          get transparencyMode() {
            return this._transparencyMode
          }
          set transparencyMode(tt) {
            this._transparencyMode !== tt && (this._transparencyMode = tt, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== At.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(tt) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(tt)
          }
          clone(pt) {
            let ht = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Rt = Dp.d.Clone((() => new tt(pt, this.bJ())), this, {
              cloneTexturesOnlyOnce: ht
            });
            return Rt.id = pt, Rt.name = pt, this.stencil.copyTo(Rt.stencil), this._clonePlugins(Rt, Lt), Rt
          }
          serialize() {
            const tt = super.serialize();
            return tt.customType = "BABYLON.OpenPBRMaterial", tt
          }
          static Parse(pt, ht, Lt) {
            const Rt = Dp.d.Parse((() => new tt(pt.name, ht)), pt, ht, Lt);
            return pt.stencil && Rt.stencil.parse(pt.stencil, ht, Lt), At.b._ParsePlugins(pt, Rt, ht, Lt), Rt
          }
          forceCompilation(tt, pt, ht) {
            const Lt = {
              clipPlane: !1,
              useInstances: !1,
              ...ht
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const ht = new Sp({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                Rt = this._prepareEffect(tt, tt, ht, void 0, void 0, Lt.useInstances, Lt.clipPlane);
              this._onEffectCreatedObservable && (xp.effect = Rt, xp.subMesh = null, this._onEffectCreatedObservable.notifyObservers(xp)), Rt.isReady() ? pt && pt(this) : Rt.onCompileObservable.add((() => {
                pt && pt(this)
              }))
            })()
          }
          isReadyForSubMesh(pt, ht, Lt) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Rt = ht._drawWrapper;
            if (Rt.effect && this.isFrozen && Rt._wasPreviouslyReady && Rt._wasPreviouslyUsingInstances === Lt) return !0;
            ht.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ht.materialDefines = new Sp({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const At = ht.materialDefines;
            if (this._isReadyForSubMesh(ht)) return !0;
            const bt = this.bJ(),
              Ut = bt.Vr();
            if (At._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, bt.texturesEnabled)) {
              for (const tt in this._samplersList) {
                const pt = this._samplersList[tt];
                if (pt.value && !pt.value.isReadyOrNotBlocking()) return !1
              }
              const pt = this._getRadianceTexture();
              if (pt && Et.b.ReflectionTextureEnabled) {
                if (!pt.isReadyOrNotBlocking()) return !1;
                if (pt.irradianceTexture) {
                  if (!pt.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!pt.sphericalPolynomial && pt.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && Et.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && Et.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && Et.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (tt._noiseTextures[bt.uniqueId] && !tt._noiseTextures[bt.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = At, this._eventInfo.subMesh = ht, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (At._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (At.AREALIGHTUSED)
              for (let tt = 0; tt < pt.lightSources.length; tt++)
                if (!pt.lightSources[tt]._isReady()) return !1;
            if (Ut.getCaps().standardDerivatives || pt.isVerticesDataPresent(vt.l.NormalKind) || (pt.createNormals(!0), jt.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + pt.name)), !(0, Jt.b)(bt, pt, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const Gt = ht.effect,
              et = At._areLightsDisposed,
              kt = this._prepareEffect(pt, ht.getRenderingMesh(), At, this.onCompiled, this.onError, Lt, null);
            let mt = !1;
            if (kt)
              if (this._onEffectCreatedObservable && (xp.effect = kt, xp.subMesh = ht, this._onEffectCreatedObservable.notifyObservers(xp)), this.allowShaderHotSwapping && Gt && !kt.isReady()) {
                if (At.markAsUnprocessed(), mt = this.isFrozen, et) return At._areLightsDisposed = !0, !1
              } else bt.resetCachedMaterial(), ht.setEffect(kt, At, this._materialContext);
            return !(!ht.effect || !ht.effect.isReady()) && (At._renderId = bt.getRenderId(), Rt._wasPreviouslyReady = !mt, Rt._wasPreviouslyUsingInstances = !!Lt, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const tt = this._uniformBuffer;
            tt.addUniform("vTangentSpaceParams", 2), tt.addUniform("vLightingIntensity", 4), tt.addUniform("pointSize", 1), tt.addUniform("vDebugMode", 2), tt.addUniform("renderTargetSize", 2), tt.addUniform("cameraInfo", 4), tt.addUniform("vTextureRepetitionHexTilingParams", 4), tt.addUniform("backgroundRefractionMatrix", 16), tt.addUniform("vBackgroundRefractionInfos", 3), (0, Jt.mb)(tt, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((pt => {
              tt.addUniform(pt.name, pt.numComponents)
            })), Object.values(this._samplersList).forEach((pt => {
              tt.addUniform(pt.samplerInfoName, 2), tt.addUniform(pt.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(tt, pt, ht, Lt) {
            if (0 === this.geometryThickness) tt.updateFloat("vGeometryThickness", 0);
            else {
              Lt.getRenderingMesh().getWorldMatrix().decompose(nt.n.ar[0]);
              const pt = Math.max(Math.abs(nt.n.ar[0].x), Math.abs(nt.n.ar[0].y), Math.abs(nt.n.ar[0].z));
              tt.updateFloat("vGeometryThickness", this.geometryThickness * pt)
            }
          }
          bindForSubMesh(pt, ht, Lt) {
            const Rt = this.bJ(),
              At = Lt.materialDefines;
            if (!At) return;
            const bt = Lt.effect;
            if (!bt) return;
            this._activeEffect = bt, ht.getMeshUniformBuffer().bindToEffect(bt, "Mesh"), ht.transferToEffect(pt);
            const Ut = Rt.Vr();
            this._uniformBuffer.bindToEffect(bt, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Rt, ht, pt, this.isFrozen), rp.c.Bind(Ut.currentRenderPassId, this._activeEffect, ht, pt, this);
            const Gt = Rt.activeCamera;
            Gt ? this._uniformBuffer.updateFloat4("cameraInfo", Gt.minZ, Gt.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const et = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", et[0], et[1], et[2], et[3]), this._eventInfo.subMesh = Lt, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), At.OBJECTSPACE_NORMALMAP && (pt.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const kt = this._mustRebind(Rt, bt, Lt, ht.visibility),
              mt = Ut._features.needToAlwaysBindUniformBuffers;
            (0, Jt.c)(ht, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Tp.b)(this._activeEffect, this._vertexPullingMetadata);
            const Tt = this._uniformBuffer;
            if (kt) {
              this.bindViewProjection(bt);
              const pt = this._getRadianceTexture();
              if (!Tt.useUbo || !this.isFrozen || !Tt.isSync || Lt._drawWrapper._forceRebindOnNextCall) {
                if (Rt.texturesEnabled) {
                  for (const tt in this._samplersList) {
                    const pt = this._samplersList[tt];
                    pt.value && (Tt.updateFloat2(pt.samplerInfoName, pt.value.coordinatesIndex, pt.value.level), (0, Jt.y)(pt.value, Tt, pt.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (Rt._mirroredCameraPosition ? Tt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Tt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Jt.g)(Rt, At, Tt, Ht.c.White(), pt, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && Tt.updateFloat("pointSize", this.pointSize);
                const tt = this._uniformsArray;
                for (let pt = 0, ht = tt.length; pt < ht; pt++) {
                  const ht = tt[pt];
                  (void 0 === ht.requiredDefine || At[ht.requiredDefine]) && (4 === ht.numComponents ? (ht.populateVectorFromLinkedProperties(nt.n.Vector4[0]), Tt.updateVector4(ht.name, nt.n.Vector4[0])) : 3 === ht.numComponents ? (ht.populateVectorFromLinkedProperties(nt.n.ar[0]), Tt.updateVector3(ht.name, nt.n.ar[0])) : 2 === ht.numComponents ? (ht.populateVectorFromLinkedProperties(nt.n.Vector2[0]), Tt.updateFloat2(ht.name, nt.n.Vector2[0].x, nt.n.Vector2[0].y)) : 1 === ht.numComponents && Tt.updateFloat(ht.name, ht.linkedProperties[ht.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * Rt.environmentIntensity, this._lightingInfos.w = 1, Tt.updateVector4("vLightingIntensity", this._lightingInfos), Tt.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (Rt.texturesEnabled) {
                for (const tt in this._samplersList) {
                  const pt = this._samplersList[tt];
                  pt.value && Tt.setTexture(pt.samplerName, pt.value)
                }
                if ((0, Jt.j)(Rt, At, Tt, pt, this.realTimeFiltering), At.ENVIRONMENTBRDF && Tt.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), At.FUZZENVIRONMENTBRDF && Tt.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), At.REFRACTED_BACKGROUND && (Tt.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), Tt.kLt("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), nt.n.ar[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), Tt.updateVector3("vBackgroundRefractionInfos", nt.n.ar[1])), (At.ANISOTROPIC || At.FUZZ || At.REFRACTED_BACKGROUND || At.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Tt.setTexture("blueNoiseSampler", tt._noiseTextures[this.bJ().uniqueId]), At.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const tt = this.sssIrradianceTexture.getSize().width,
                    pt = this.sssIrradianceTexture.getSize().height;
                  Tt.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), Tt.setTexture("sceneDepthSampler", this.sssDepthTexture), Tt.updateFloat2("renderTargetSize", tt, pt)
                }
              }
              this.bJ().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(ht) && this.bJ().depthPeelingRenderer.bind(bt), this._eventInfo.subMesh = Lt, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, mp.i)(this._activeEffect, this, Rt), this.bindEyePosition(bt)
            } else mt && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, Rt, Rt.Vr(), Lt), !kt && this.isFrozen && !mt || !Rt.lightsEnabled || this._disableLighting || (0, Jt.n)(Rt, ht, this._activeEffect, At, this._maxSimultaneousLights), !kt && this.isFrozen || (this.bindView(bt), (0, Jt.d)(Rt, ht, this._activeEffect, !0), At.NUM_MORPH_INFLUENCERS && (0, Jt.t)(ht, this._activeEffect), At.BAKED_VERTEX_ANIMATION_TEXTURE && ht.bakedVertexAnimationManager?.bind(bt, At.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Jt.q)(At, this._activeEffect, Rt)), this._afterBind(ht, this._activeEffect, Lt), Tt.update()
          }
          getAnimatables() {
            const tt = super.getAnimatables();
            for (const pt in this._samplersList) {
              const ht = this._samplersList[pt];
              ht.value && ht.value.animations && ht.value.animations.length > 0 && tt.push(ht.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && tt.push(this._radianceTexture), tt
          }
          getActiveTextures() {
            const tt = super.getActiveTextures();
            for (const pt in this._samplersList) {
              const ht = this._samplersList[pt];
              ht.value && tt.push(ht.value)
            }
            return this._radianceTexture && tt.push(this._radianceTexture), tt
          }
          hasTexture(tt) {
            if (super.hasTexture(tt)) return !0;
            for (const pt in this._samplersList) {
              if (this._samplersList[pt].value === tt) return !0
            }
            return this._radianceTexture === tt
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(tt, pt) {
            if (this._breakShaderLoadedCheck = !0, pt) {
              this._environmentBRDFTexture && this.bJ().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.bJ().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const tt in this._samplersList) {
                const pt = this._samplersList[tt];
                pt.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(tt, pt)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.bJ().environmentTexture
          }
          _prepareEffect(pt, ht, Lt) {
            let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(pt, ht, Lt, bt, Ut), !Lt.isDirty) return null;
            Lt.markAsProcessed();
            const Gt = this.bJ().Vr(),
              et = new St.e;
            let kt = 0;
            Lt.USESPHERICALINVERTEX && et.addFallback(kt++, "USESPHERICALINVERTEX"), Lt.FOG && et.addFallback(kt, "FOG"), Lt.SPECULARAA && et.addFallback(kt, "SPECULARAA"), Lt.POINTSIZE && et.addFallback(kt, "POINTSIZE"), Lt.LOGARITHMICDEPTH && et.addFallback(kt, "LOGARITHMICDEPTH"), Lt.PARALLAX && et.addFallback(kt, "PARALLAX"), Lt.PARALLAX_RHS && et.addFallback(kt, "PARALLAX_RHS"), Lt.PARALLAXOCCLUSION && et.addFallback(kt++, "PARALLAXOCCLUSION"), Lt.ENVIRONMENTBRDF && et.addFallback(kt++, "ENVIRONMENTBRDF"), Lt.TANGENT && et.addFallback(kt++, "TANGENT"), kt = (0, Jt.z)(Lt, et, this._maxSimultaneousLights, kt), Lt.SPECULARTERM && et.addFallback(kt++, "SPECULARTERM"), Lt.USESPHERICALFROMREFLECTIONMAP && et.addFallback(kt++, "USESPHERICALFROMREFLECTIONMAP"), Lt.USEIRRADIANCEMAP && et.addFallback(kt++, "USEIRRADIANCEMAP"), Lt.NORMAL && et.addFallback(kt++, "NORMAL"), Lt.VERTEXCOLOR && et.addFallback(kt++, "VERTEXCOLOR"), Lt.MORPHTARGETS && et.addFallback(kt++, "MORPHTARGETS"), Lt.MULTIVIEW && et.addFallback(0, "MULTIVIEW");
            const mt = [vt.l.PositionKind];
            Lt.NORMAL && mt.push(vt.l.NormalKind), Lt.TANGENT && mt.push(vt.l.TangentKind);
            for (let tt = 1; tt <= 6; ++tt) Lt["UV" + tt] && mt.push(`uv${1===tt?"":tt}`);
            Lt.VERTEXCOLOR && mt.push(vt.l.ColorKind), (0, Jt.H)(mt, pt, Lt, et), (0, Jt.J)(mt, Lt), (0, Jt.N)(mt, pt, Lt), (0, Jt.D)(mt, pt, Lt);
            let Tt = "openpbr";
            const Ot = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const tt in this._uniformsList) Ot.push(tt);
            const rt = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            Lt.FUZZENVIRONMENTBRDF && rt.push("environmentFuzzBrdfSampler"), Lt.REFRACTED_BACKGROUND && rt.push("backgroundRefractionSampler"), (Lt.ANISOTROPIC || Lt.FUZZ || Lt.REFRACTED_BACKGROUND || Lt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && rt.push("blueNoiseSampler"), Lt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (rt.push("sceneIrradianceSampler"), rt.push("sceneDepthSampler"));
            for (const tt in this._samplersList) {
              const pt = this._samplersList[tt];
              rt.push(pt.samplerName), Ot.push(pt.samplerInfoName), Ot.push(pt.samplerMatrixName)
            }(0, Jt.qb)(Ot, rt, !0);
            const ft = ["Material", "Scene", "Mesh"],
              Kt = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: Lt.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = et, this._eventInfo.fallbackRank = kt, this._eventInfo.defines = Lt, this._eventInfo.uniforms = Ot, this._eventInfo.attributes = mt, this._eventInfo.samplers = rt, this._eventInfo.uniformBuffersNames = ft, this._eventInfo.customCode = void 0, this._eventInfo.mesh = pt, this._eventInfo.indexParameters = Kt, this._callbackPluginEventGeneric(128, this._eventInfo), rp.c.AddUniformsAndSamplers(Ot, rt), xt.c.AddUniforms(Ot), xt.c.AddSamplers(rt), (0, mp.e)(Ot), this._useVertexPulling) {
              const tt = ht?.geometry;
              tt && (this._vertexPullingMetadata = (0, Tp.d)(tt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, pt) => {
                Ot.push(`vp_${pt}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            ct.c && (ct.c.PrepareUniforms(Ot, Lt), ct.c.PrepareSamplers(rt, Lt)), (0, Jt.sb)({
              uniformsNames: Ot,
              uniformBuffersNames: ft,
              samplers: rt,
              defines: Lt,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const it = {};
            this.customShaderNameResolve && (Tt = this.customShaderNameResolve(Tt, Ot, ft, rt, Lt, mt, it));
            const qt = Lt.toString(),
              ot = Gt.createEffect(Tt, {
                attributes: mt,
                uniformsNames: Ot,
                uniformBuffersNames: ft,
                samplers: rt,
                defines: qt,
                fallbacks: et,
                onCompiled: Rt,
                onError: At,
                indexParameters: Kt,
                processFinalCode: it.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: Lt.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, Gt);
            return this._eventInfo.customCode = void 0, ot
          }
          _prepareDefines(pt, ht, Lt) {
            let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              bt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Ut = ht.hasThinInstances,
              Gt = this.bJ(),
              et = Gt.Vr();
            (0, Jt.ab)(Gt, pt, Lt, !0, this._maxSimultaneousLights, this._disableLighting), Lt._needNormals = !0, (0, Jt.hb)(Gt, Lt);
            const kt = this.needAlphaBlendingForMesh(pt) && this.bJ().useOrderIndependentTransparency;
            if ((0, Jt.jb)(Gt, Lt, this.canRenderToMRT && !kt), (0, Jt.ib)(Gt, Lt, kt), rp.c.PrepareDefines(et.currentRenderPassId, pt, Lt), Lt._areTexturesDirty) {
              Lt._needUVs = !1;
              for (let tt = 1; tt <= 6; ++tt) Lt["MAINUV" + tt] = !1;
              if (Gt.texturesEnabled) {
                for (const ht in this._samplersList) {
                  const tt = this._samplersList[ht];
                  tt.value ? ((0, Jt.cb)(tt.value, Lt, tt.textureDefine), Lt[tt.textureDefine + "_GAMMA"] = tt.value.gammaSpace) : Lt[tt.textureDefine] = !1
                }
                const tt = this._getRadianceTexture(),
                  pt = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || et.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, Jt.Y)(Gt, tt, Lt, this.realTimeFiltering, this.realTimeFilteringQuality, !pt), this._baseMetalnessTexture && (Lt.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), Lt.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, Lt.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, Lt.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, Lt.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, Lt.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, Lt.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, Lt.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, Lt.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, Lt.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, Lt.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, Lt.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && Et.b.DiffuseTextureEnabled ? (Lt.PARALLAX = !0, Lt.PARALLAX_RHS = Gt.useRightHandedSystem, Lt.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Lt.PARALLAX = !1, Lt.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Lt.PARALLAX = !1, Lt.PARALLAX_RHS = !1, Lt.PARALLAXOCCLUSION = !1, Lt.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Et.b.ReflectionTextureEnabled ? (Lt.ENVIRONMENTBRDF = !0, Lt.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Lt.ENVIRONMENTBRDF = !1, Lt.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? Lt.FUZZENVIRONMENTBRDF = !0 : Lt.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  Lt.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && Et.b.RefractionTextureEnabled, Lt.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, Lt.REFRACTED_LIGHTS = !0;
                  const tt = this._getRadianceTexture();
                  tt ? (Lt.REFRACTED_ENVIRONMENT = Et.b.RefractionTextureEnabled, Lt.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.bJ().useRightHandedSystem ? !tt.invertZ : tt.invertZ, Lt.REFRACTED_ENVIRONMENT_LOCAL_CUBE = tt.isCube && tt.boundingBoxSize) : Lt.REFRACTED_ENVIRONMENT = !1
                } else Lt.REFRACTED_BACKGROUND = !1, Lt.REFRACTED_LIGHTS = !1, Lt.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? Lt.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : Lt.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === At.b.LIGHTFALLOFF_STANDARD ? (Lt.USEPHYSICALLIGHTFALLOFF = !1, Lt.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === At.b.LIGHTFALLOFF_GLTF ? (Lt.USEPHYSICALLIGHTFALLOFF = !1, Lt.USEGLTFLIGHTFALLOFF = !0) : (Lt.USEPHYSICALLIGHTFALLOFF = !0, Lt.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? Lt.TWOSIDEDLIGHTING = !0 : Lt.TWOSIDEDLIGHTING = !1, Lt.MIRRORED = !!Gt._mirroredCameraPosition, Lt.SPECULARAA = et.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(Lt._areTexturesDirty || Lt._areMiscDirty) && (Lt.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Lt.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Lt.ALPHABLEND = this.needAlphaBlendingForMesh(pt)), Lt._areTexturesDirty && (Lt.TEXTURE_REPETITION_MODE = et.version > 1 || et.isWebGPU ? this.textureRepetitionMode : 0), Lt._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Lt), Lt.FORCENORMALFORWARD = this._forceNormalForward, Lt.RADIANCEOCCLUSION = this._useRadianceOcclusion, Lt.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && tt._noiseTextures[Gt.uniqueId] && Et.b.ReflectionTextureEnabled ? (Lt.ANISOTROPIC = !0, pt.isVerticesDataPresent(vt.l.TangentKind) || (Lt._needUVs = !0, Lt.MAINUV1 = !0), this._useGltfStyleAnisotropy && (Lt.USE_GLTF_STYLE_ANISOTROPY = !0), Lt.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, Lt.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (Lt.ANISOTROPIC = !1, Lt.USE_GLTF_STYLE_ANISOTROPY = !1, Lt.ANISOTROPIC_BASE = !1, Lt.ANISOTROPIC_COAT = !1), Lt.THIN_FILM = this.thinFilmWeight > 0, Lt.IRIDESCENCE = this.thinFilmWeight > 0, Lt.DISPERSION = this.transmissionDispersionScale > 0, Lt.SCATTERING = this.hasScattering;
            if (Lt.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, Lt.TRANSMISSION_SLAB = this.transmissionWeight > 0, Lt.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, Lt.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !Lt.PREPASS && (Lt.SUBSURFACE_SLAB || Lt.TRANSMISSION_SLAB_VOLUME)) {
              let tt = !1;
              if (!this.sssIrradianceTexture && Gt.geometryBufferRenderer) {
                const pt = Gt.geometryBufferRenderer.getTextureIndex(Np.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = Gt.geometryBufferRenderer.getGBuffer().textures[pt], tt = !0
              }
              if (!this.sssDepthTexture && Gt.geometryBufferRenderer) {
                const pt = Gt.geometryBufferRenderer.getTextureIndex(Np.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = Gt.geometryBufferRenderer.getGBuffer().textures[pt], tt = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (Lt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, tt && (Lt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            Lt.FUZZ = this.fuzzWeight > 0 && Et.b.ReflectionTextureEnabled, Lt.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, Lt.FUZZ ? (pt.isVerticesDataPresent(vt.l.TangentKind) || (Lt._needUVs = !0, Lt.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Pt(this.bJ()), Lt.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, Lt.FUZZENVIRONMENTBRDF = !1, Lt.FUZZ_IBL_SAMPLES = 0), Lt._areMiscDirty && ((0, Jt.gb)(pt, Gt, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(pt), Lt, this._applyDecalMapAfterDetailMap, this._useVertexPulling, ht, this._isVertexOutputInvariant), Lt.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !pt.isVerticesDataPresent(vt.l.NormalKind), Lt.DEBUGMODE = this._debugMode), (0, Jt.V)(Gt, et, this, Lt, !!Rt, bt, Ut), this._eventInfo.defines = Lt, this._eventInfo.mesh = pt, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Jt.S)(pt, Lt, !0, !0, !0, this._transparencyMode !== At.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, pt = new WeakMap, Lt = new WeakMap, Rt = new WeakMap, bt = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, et = new WeakMap, kt = new WeakMap, mt = new WeakMap, Tt = new WeakMap, Ot = new WeakMap, rt = new WeakMap, ft = new WeakMap, Kt = new WeakMap, it = new WeakMap, qt = new WeakMap, ot = new WeakMap, It = new WeakMap, Qt = new WeakMap, Yt = new WeakMap, Bt = new WeakMap, Dt = new WeakMap, st = new WeakMap, dt = new WeakMap, Wt = new WeakMap, ut = new WeakMap, Ft = new WeakMap, Zt = new WeakMap, yt = new WeakMap, Nt = new WeakMap, wt = new WeakMap, Vt = new WeakMap, zt = new WeakMap, tp = new WeakMap, pp = new WeakMap, hp = new WeakMap, Lp = new WeakMap, Rp = new WeakMap, Ap = new WeakMap, bp = new WeakMap, Up = new WeakMap, Gp = new WeakMap, ep = new WeakMap, kp = new WeakMap, fp = new WeakMap, Kp = new WeakMap, ip = new WeakMap, qp = new WeakMap, op = new WeakMap, Ip = new WeakMap, Qp = new WeakMap, Yp = new WeakMap, Bp = new WeakMap, Cp = new WeakMap, jp = new WeakMap, lp = new WeakMap, Xp = new WeakMap, sp = new WeakMap, dp = new WeakMap, Wp = new WeakMap, Pp = new WeakMap, gp = new WeakMap, Fp = new WeakMap, np = new WeakMap, vp = new WeakMap, Zp = new WeakMap, yp = new WeakMap, wp = new WeakMap, Hp = new WeakMap, ap = new WeakMap, Ep = new WeakMap, th = new WeakMap, ph = new WeakMap, hh = new WeakMap, Lh = new WeakMap, Rh = new WeakMap, Ah = new WeakMap, bh = new WeakMap, Uh = new WeakMap, Gh = new WeakMap, eh = new WeakMap, kh = new WeakMap, mh = new WeakMap, Th = new WeakMap, Oh = new WeakMap, rh = new WeakMap, fh = new WeakMap, Kh = new WeakMap, ih = new WeakMap, qh = new WeakMap, oh = new WeakMap, Ih = new WeakMap, Qh = new WeakMap, Yh = new WeakMap, Bh = new WeakMap, Dh = new WeakMap, Mh = new WeakMap, Ch = new WeakMap, jh = new WeakMap, lh = new WeakMap, Xh = new WeakMap, sh = new WeakMap, (() => {
          const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(WR[Symbol.metadata] ?? null) : void 0;
          dh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Wh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], uh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Ph = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], gh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Fh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], nh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], vh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Zh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], yh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Nh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], wh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], xh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Hh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Vh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], ch = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], zh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], ah = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Eh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Sh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], Jh = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], tL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], pL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], hL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], LL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], RL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], AL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], bL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], UL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], GL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], eL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], kL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], mL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], TL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], OL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], rL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], fL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], KL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], iL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], qL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], oL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], IL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], QL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], YL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], BL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], DL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], ML = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], CL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], jL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], lL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], XL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], sL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], dL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], WL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], uL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], PL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], gL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], FL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], nL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], vL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], ZL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], yL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], NL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], wL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], xL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], HL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], VL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], cL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], zL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], aL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], EL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], SL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], JL = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], tR = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], pR = [(0, Ct.d)("_markAllSubMeshesAsTexturesDirty")], hR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], LR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], RR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], AR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], bR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], UR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], GR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], eR = [(0, Ct.I)()], kR = [(0, Ct.I)()], mR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], TR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], OR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], rR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], fR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsLightsDirty")], KR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], iR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsLightsDirty")], qR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], oR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], IR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], QR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], YR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], BR = [(0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], DR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], MR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], CR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], jR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], lR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], XR = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], sR = [(0, Ct.g)("_markAllSubMeshesAsMiscDirty")], dR = [(0, Ct.I)()], (0, Mt.h)(tt, null, dh, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseWeight" in tt,
              get: tt => tt.baseWeight,
              set: (tt, pt) => {
                tt.baseWeight = pt
              }
            },
            metadata: pt
          }, PR, gR), (0, Mt.h)(tt, null, Wh, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseWeightTexture" in tt,
              get: tt => tt.baseWeightTexture,
              set: (tt, pt) => {
                tt.baseWeightTexture = pt
              }
            },
            metadata: pt
          }, FR, nR), (0, Mt.h)(tt, null, uh, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseColor" in tt,
              get: tt => tt.baseColor,
              set: (tt, pt) => {
                tt.baseColor = pt
              }
            },
            metadata: pt
          }, vR, ZR), (0, Mt.h)(tt, null, Ph, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseColorTexture" in tt,
              get: tt => tt.baseColorTexture,
              set: (tt, pt) => {
                tt.baseColorTexture = pt
              }
            },
            metadata: pt
          }, yR, NR), (0, Mt.h)(tt, null, gh, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseDiffuseRoughness" in tt,
              get: tt => tt.baseDiffuseRoughness,
              set: (tt, pt) => {
                tt.baseDiffuseRoughness = pt
              }
            },
            metadata: pt
          }, wR, xR), (0, Mt.h)(tt, null, Fh, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseDiffuseRoughnessTexture" in tt,
              get: tt => tt.baseDiffuseRoughnessTexture,
              set: (tt, pt) => {
                tt.baseDiffuseRoughnessTexture = pt
              }
            },
            metadata: pt
          }, HR, VR), (0, Mt.h)(tt, null, nh, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseMetalness" in tt,
              get: tt => tt.baseMetalness,
              set: (tt, pt) => {
                tt.baseMetalness = pt
              }
            },
            metadata: pt
          }, cR, zR), (0, Mt.h)(tt, null, vh, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseMetalnessTexture" in tt,
              get: tt => tt.baseMetalnessTexture,
              set: (tt, pt) => {
                tt.baseMetalnessTexture = pt
              }
            },
            metadata: pt
          }, aR, ER), (0, Mt.h)(tt, null, Zh, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularWeight" in tt,
              get: tt => tt.specularWeight,
              set: (tt, pt) => {
                tt.specularWeight = pt
              }
            },
            metadata: pt
          }, SR, JR), (0, Mt.h)(tt, null, yh, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularWeightTexture" in tt,
              get: tt => tt.specularWeightTexture,
              set: (tt, pt) => {
                tt.specularWeightTexture = pt
              }
            },
            metadata: pt
          }, tA, pA), (0, Mt.h)(tt, null, Nh, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularColor" in tt,
              get: tt => tt.specularColor,
              set: (tt, pt) => {
                tt.specularColor = pt
              }
            },
            metadata: pt
          }, hA, LA), (0, Mt.h)(tt, null, wh, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularColorTexture" in tt,
              get: tt => tt.specularColorTexture,
              set: (tt, pt) => {
                tt.specularColorTexture = pt
              }
            },
            metadata: pt
          }, RA, AA), (0, Mt.h)(tt, null, xh, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughness" in tt,
              get: tt => tt.specularRoughness,
              set: (tt, pt) => {
                tt.specularRoughness = pt
              }
            },
            metadata: pt
          }, bA, UA), (0, Mt.h)(tt, null, Hh, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughnessTexture" in tt,
              get: tt => tt.specularRoughnessTexture,
              set: (tt, pt) => {
                tt.specularRoughnessTexture = pt
              }
            },
            metadata: pt
          }, GA, eA), (0, Mt.h)(tt, null, Vh, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughnessAnisotropy" in tt,
              get: tt => tt.specularRoughnessAnisotropy,
              set: (tt, pt) => {
                tt.specularRoughnessAnisotropy = pt
              }
            },
            metadata: pt
          }, kA, mA), (0, Mt.h)(tt, null, ch, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughnessAnisotropyTexture" in tt,
              get: tt => tt.specularRoughnessAnisotropyTexture,
              set: (tt, pt) => {
                tt.specularRoughnessAnisotropyTexture = pt
              }
            },
            metadata: pt
          }, TA, OA), (0, Mt.h)(tt, null, zh, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularIor" in tt,
              get: tt => tt.specularIor,
              set: (tt, pt) => {
                tt.specularIor = pt
              }
            },
            metadata: pt
          }, rA, fA), (0, Mt.h)(tt, null, ah, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionWeight" in tt,
              get: tt => tt.transmissionWeight,
              set: (tt, pt) => {
                tt.transmissionWeight = pt
              }
            },
            metadata: pt
          }, KA, iA), (0, Mt.h)(tt, null, Eh, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionWeightTexture" in tt,
              get: tt => tt.transmissionWeightTexture,
              set: (tt, pt) => {
                tt.transmissionWeightTexture = pt
              }
            },
            metadata: pt
          }, qA, oA), (0, Mt.h)(tt, null, Sh, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionColor" in tt,
              get: tt => tt.transmissionColor,
              set: (tt, pt) => {
                tt.transmissionColor = pt
              }
            },
            metadata: pt
          }, IA, QA), (0, Mt.h)(tt, null, Jh, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionColorTexture" in tt,
              get: tt => tt.transmissionColorTexture,
              set: (tt, pt) => {
                tt.transmissionColorTexture = pt
              }
            },
            metadata: pt
          }, YA, BA), (0, Mt.h)(tt, null, tL, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDepth" in tt,
              get: tt => tt.transmissionDepth,
              set: (tt, pt) => {
                tt.transmissionDepth = pt
              }
            },
            metadata: pt
          }, DA, MA), (0, Mt.h)(tt, null, pL, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDepthTexture" in tt,
              get: tt => tt.transmissionDepthTexture,
              set: (tt, pt) => {
                tt.transmissionDepthTexture = pt
              }
            },
            metadata: pt
          }, CA, jA), (0, Mt.h)(tt, null, hL, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionScatter" in tt,
              get: tt => tt.transmissionScatter,
              set: (tt, pt) => {
                tt.transmissionScatter = pt
              }
            },
            metadata: pt
          }, lA, XA), (0, Mt.h)(tt, null, LL, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionScatterTexture" in tt,
              get: tt => tt.transmissionScatterTexture,
              set: (tt, pt) => {
                tt.transmissionScatterTexture = pt
              }
            },
            metadata: pt
          }, sA, dA), (0, Mt.h)(tt, null, RL, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionScatterAnisotropy" in tt,
              get: tt => tt.transmissionScatterAnisotropy,
              set: (tt, pt) => {
                tt.transmissionScatterAnisotropy = pt
              }
            },
            metadata: pt
          }, WA, uA), (0, Mt.h)(tt, null, AL, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDispersionScale" in tt,
              get: tt => tt.transmissionDispersionScale,
              set: (tt, pt) => {
                tt.transmissionDispersionScale = pt
              }
            },
            metadata: pt
          }, PA, gA), (0, Mt.h)(tt, null, bL, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDispersionScaleTexture" in tt,
              get: tt => tt.transmissionDispersionScaleTexture,
              set: (tt, pt) => {
                tt.transmissionDispersionScaleTexture = pt
              }
            },
            metadata: pt
          }, FA, nA), (0, Mt.h)(tt, null, UL, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDispersionAbbeNumber" in tt,
              get: tt => tt.transmissionDispersionAbbeNumber,
              set: (tt, pt) => {
                tt.transmissionDispersionAbbeNumber = pt
              }
            },
            metadata: pt
          }, vA, ZA), (0, Mt.h)(tt, null, GL, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceWeight" in tt,
              get: tt => tt.subsurfaceWeight,
              set: (tt, pt) => {
                tt.subsurfaceWeight = pt
              }
            },
            metadata: pt
          }, yA, NA), (0, Mt.h)(tt, null, eL, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceWeightTexture" in tt,
              get: tt => tt.subsurfaceWeightTexture,
              set: (tt, pt) => {
                tt.subsurfaceWeightTexture = pt
              }
            },
            metadata: pt
          }, wA, xA), (0, Mt.h)(tt, null, kL, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceColor" in tt,
              get: tt => tt.subsurfaceColor,
              set: (tt, pt) => {
                tt.subsurfaceColor = pt
              }
            },
            metadata: pt
          }, HA, VA), (0, Mt.h)(tt, null, mL, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceColorTexture" in tt,
              get: tt => tt.subsurfaceColorTexture,
              set: (tt, pt) => {
                tt.subsurfaceColorTexture = pt
              }
            },
            metadata: pt
          }, cA, zA), (0, Mt.h)(tt, null, TL, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceRadius" in tt,
              get: tt => tt.subsurfaceRadius,
              set: (tt, pt) => {
                tt.subsurfaceRadius = pt
              }
            },
            metadata: pt
          }, aA, EA), (0, Mt.h)(tt, null, OL, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceRadiusScale" in tt,
              get: tt => tt.subsurfaceRadiusScale,
              set: (tt, pt) => {
                tt.subsurfaceRadiusScale = pt
              }
            },
            metadata: pt
          }, SA, JA), (0, Mt.h)(tt, null, rL, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceRadiusScaleTexture" in tt,
              get: tt => tt.subsurfaceRadiusScaleTexture,
              set: (tt, pt) => {
                tt.subsurfaceRadiusScaleTexture = pt
              }
            },
            metadata: pt
          }, tb, pb), (0, Mt.h)(tt, null, fL, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceScatterAnisotropy" in tt,
              get: tt => tt.subsurfaceScatterAnisotropy,
              set: (tt, pt) => {
                tt.subsurfaceScatterAnisotropy = pt
              }
            },
            metadata: pt
          }, hb, Lb), (0, Mt.h)(tt, null, KL, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatWeight" in tt,
              get: tt => tt.coatWeight,
              set: (tt, pt) => {
                tt.coatWeight = pt
              }
            },
            metadata: pt
          }, Rb, Ab), (0, Mt.h)(tt, null, iL, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatWeightTexture" in tt,
              get: tt => tt.coatWeightTexture,
              set: (tt, pt) => {
                tt.coatWeightTexture = pt
              }
            },
            metadata: pt
          }, bb, Ub), (0, Mt.h)(tt, null, qL, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatColor" in tt,
              get: tt => tt.coatColor,
              set: (tt, pt) => {
                tt.coatColor = pt
              }
            },
            metadata: pt
          }, Gb, eb), (0, Mt.h)(tt, null, oL, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatColorTexture" in tt,
              get: tt => tt.coatColorTexture,
              set: (tt, pt) => {
                tt.coatColorTexture = pt
              }
            },
            metadata: pt
          }, kb, mb), (0, Mt.h)(tt, null, IL, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughness" in tt,
              get: tt => tt.coatRoughness,
              set: (tt, pt) => {
                tt.coatRoughness = pt
              }
            },
            metadata: pt
          }, Tb, Ob), (0, Mt.h)(tt, null, QL, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughnessTexture" in tt,
              get: tt => tt.coatRoughnessTexture,
              set: (tt, pt) => {
                tt.coatRoughnessTexture = pt
              }
            },
            metadata: pt
          }, rb, fb), (0, Mt.h)(tt, null, YL, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughnessAnisotropy" in tt,
              get: tt => tt.coatRoughnessAnisotropy,
              set: (tt, pt) => {
                tt.coatRoughnessAnisotropy = pt
              }
            },
            metadata: pt
          }, Kb, ib), (0, Mt.h)(tt, null, BL, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughnessAnisotropyTexture" in tt,
              get: tt => tt.coatRoughnessAnisotropyTexture,
              set: (tt, pt) => {
                tt.coatRoughnessAnisotropyTexture = pt
              }
            },
            metadata: pt
          }, qb, ob), (0, Mt.h)(tt, null, DL, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatIor" in tt,
              get: tt => tt.coatIor,
              set: (tt, pt) => {
                tt.coatIor = pt
              }
            },
            metadata: pt
          }, Ib, Qb), (0, Mt.h)(tt, null, ML, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatDarkening" in tt,
              get: tt => tt.coatDarkening,
              set: (tt, pt) => {
                tt.coatDarkening = pt
              }
            },
            metadata: pt
          }, Yb, Bb), (0, Mt.h)(tt, null, CL, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatDarkeningTexture" in tt,
              get: tt => tt.coatDarkeningTexture,
              set: (tt, pt) => {
                tt.coatDarkeningTexture = pt
              }
            },
            metadata: pt
          }, Db, Mb), (0, Mt.h)(tt, null, jL, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzWeight" in tt,
              get: tt => tt.fuzzWeight,
              set: (tt, pt) => {
                tt.fuzzWeight = pt
              }
            },
            metadata: pt
          }, Cb, jb), (0, Mt.h)(tt, null, lL, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzWeightTexture" in tt,
              get: tt => tt.fuzzWeightTexture,
              set: (tt, pt) => {
                tt.fuzzWeightTexture = pt
              }
            },
            metadata: pt
          }, lb, Xb), (0, Mt.h)(tt, null, XL, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzColor" in tt,
              get: tt => tt.fuzzColor,
              set: (tt, pt) => {
                tt.fuzzColor = pt
              }
            },
            metadata: pt
          }, sb, db), (0, Mt.h)(tt, null, sL, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzColorTexture" in tt,
              get: tt => tt.fuzzColorTexture,
              set: (tt, pt) => {
                tt.fuzzColorTexture = pt
              }
            },
            metadata: pt
          }, Wb, ub), (0, Mt.h)(tt, null, dL, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzRoughness" in tt,
              get: tt => tt.fuzzRoughness,
              set: (tt, pt) => {
                tt.fuzzRoughness = pt
              }
            },
            metadata: pt
          }, Pb, gb), (0, Mt.h)(tt, null, WL, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzRoughnessTexture" in tt,
              get: tt => tt.fuzzRoughnessTexture,
              set: (tt, pt) => {
                tt.fuzzRoughnessTexture = pt
              }
            },
            metadata: pt
          }, Fb, nb), (0, Mt.h)(tt, null, uL, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryThinWalled" in tt,
              get: tt => tt.geometryThinWalled,
              set: (tt, pt) => {
                tt.geometryThinWalled = pt
              }
            },
            metadata: pt
          }, vb, Zb), (0, Mt.h)(tt, null, PL, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryNormalTexture" in tt,
              get: tt => tt.geometryNormalTexture,
              set: (tt, pt) => {
                tt.geometryNormalTexture = pt
              }
            },
            metadata: pt
          }, yb, Nb), (0, Mt.h)(tt, null, gL, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryTangent" in tt,
              get: tt => tt.geometryTangent,
              set: (tt, pt) => {
                tt.geometryTangent = pt
              }
            },
            metadata: pt
          }, wb, xb), (0, Mt.h)(tt, null, FL, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryTangentTexture" in tt,
              get: tt => tt.geometryTangentTexture,
              set: (tt, pt) => {
                tt.geometryTangentTexture = pt
              }
            },
            metadata: pt
          }, Hb, Vb), (0, Mt.h)(tt, null, nL, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryCoatNormalTexture" in tt,
              get: tt => tt.geometryCoatNormalTexture,
              set: (tt, pt) => {
                tt.geometryCoatNormalTexture = pt
              }
            },
            metadata: pt
          }, cb, zb), (0, Mt.h)(tt, null, vL, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryCoatTangent" in tt,
              get: tt => tt.geometryCoatTangent,
              set: (tt, pt) => {
                tt.geometryCoatTangent = pt
              }
            },
            metadata: pt
          }, ab, Eb), (0, Mt.h)(tt, null, ZL, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryCoatTangentTexture" in tt,
              get: tt => tt.geometryCoatTangentTexture,
              set: (tt, pt) => {
                tt.geometryCoatTangentTexture = pt
              }
            },
            metadata: pt
          }, Sb, Jb), (0, Mt.h)(tt, null, yL, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryOpacity" in tt,
              get: tt => tt.geometryOpacity,
              set: (tt, pt) => {
                tt.geometryOpacity = pt
              }
            },
            metadata: pt
          }, tU, pU), (0, Mt.h)(tt, null, NL, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryOpacityTexture" in tt,
              get: tt => tt.geometryOpacityTexture,
              set: (tt, pt) => {
                tt.geometryOpacityTexture = pt
              }
            },
            metadata: pt
          }, hU, LU), (0, Mt.h)(tt, null, wL, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryThickness" in tt,
              get: tt => tt.geometryThickness,
              set: (tt, pt) => {
                tt.geometryThickness = pt
              }
            },
            metadata: pt
          }, RU, AU), (0, Mt.h)(tt, null, xL, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryThicknessTexture" in tt,
              get: tt => tt.geometryThicknessTexture,
              set: (tt, pt) => {
                tt.geometryThicknessTexture = pt
              }
            },
            metadata: pt
          }, bU, UU), (0, Mt.h)(tt, null, HL, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissionLuminance" in tt,
              get: tt => tt.emissionLuminance,
              set: (tt, pt) => {
                tt.emissionLuminance = pt
              }
            },
            metadata: pt
          }, GU, eU), (0, Mt.h)(tt, null, VL, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissionColor" in tt,
              get: tt => tt.emissionColor,
              set: (tt, pt) => {
                tt.emissionColor = pt
              }
            },
            metadata: pt
          }, kU, mU), (0, Mt.h)(tt, null, cL, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissionColorTexture" in tt,
              get: tt => tt.emissionColorTexture,
              set: (tt, pt) => {
                tt.emissionColorTexture = pt
              }
            },
            metadata: pt
          }, TU, OU), (0, Mt.h)(tt, null, zL, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmWeight" in tt,
              get: tt => tt.thinFilmWeight,
              set: (tt, pt) => {
                tt.thinFilmWeight = pt
              }
            },
            metadata: pt
          }, rU, fU), (0, Mt.h)(tt, null, aL, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmWeightTexture" in tt,
              get: tt => tt.thinFilmWeightTexture,
              set: (tt, pt) => {
                tt.thinFilmWeightTexture = pt
              }
            },
            metadata: pt
          }, KU, iU), (0, Mt.h)(tt, null, EL, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmThickness" in tt,
              get: tt => tt.thinFilmThickness,
              set: (tt, pt) => {
                tt.thinFilmThickness = pt
              }
            },
            metadata: pt
          }, qU, oU), (0, Mt.h)(tt, null, SL, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmThicknessMin" in tt,
              get: tt => tt.thinFilmThicknessMin,
              set: (tt, pt) => {
                tt.thinFilmThicknessMin = pt
              }
            },
            metadata: pt
          }, IU, QU), (0, Mt.h)(tt, null, JL, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmThicknessTexture" in tt,
              get: tt => tt.thinFilmThicknessTexture,
              set: (tt, pt) => {
                tt.thinFilmThicknessTexture = pt
              }
            },
            metadata: pt
          }, YU, BU), (0, Mt.h)(tt, null, tR, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmIor" in tt,
              get: tt => tt.thinFilmIor,
              set: (tt, pt) => {
                tt.thinFilmIor = pt
              }
            },
            metadata: pt
          }, DU, MU), (0, Mt.h)(tt, null, pR, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "ambientOcclusionTexture" in tt,
              get: tt => tt.ambientOcclusionTexture,
              set: (tt, pt) => {
                tt.ambientOcclusionTexture = pt
              }
            },
            metadata: pt
          }, CU, jU), (0, Mt.h)(tt, null, hR, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: tt => "directIntensity" in tt,
              get: tt => tt.directIntensity,
              set: (tt, pt) => {
                tt.directIntensity = pt
              }
            },
            metadata: pt
          }, lU, XU), (0, Mt.h)(tt, null, LR, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: tt => "environmentIntensity" in tt,
              get: tt => tt.environmentIntensity,
              set: (tt, pt) => {
                tt.environmentIntensity = pt
              }
            },
            metadata: pt
          }, sU, dU), (0, Mt.h)(tt, null, RR, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useSpecularWeightFromTextureAlpha" in tt,
              get: tt => tt.useSpecularWeightFromTextureAlpha,
              set: (tt, pt) => {
                tt.useSpecularWeightFromTextureAlpha = pt
              }
            },
            metadata: pt
          }, WU, uU), (0, Mt.h)(tt, null, AR, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceAlphaTest" in tt,
              get: tt => tt.forceAlphaTest,
              set: (tt, pt) => {
                tt.forceAlphaTest = pt
              }
            },
            metadata: pt
          }, PU, gU), (0, Mt.h)(tt, null, bR, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaCutOff" in tt,
              get: tt => tt.alphaCutOff,
              set: (tt, pt) => {
                tt.alphaCutOff = pt
              }
            },
            metadata: pt
          }, FU, nU), (0, Mt.h)(tt, null, UR, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAmbientOcclusionFromMetallicTextureRed" in tt,
              get: tt => tt.useAmbientOcclusionFromMetallicTextureRed,
              set: (tt, pt) => {
                tt.useAmbientOcclusionFromMetallicTextureRed = pt
              }
            },
            metadata: pt
          }, vU, ZU), (0, Mt.h)(tt, null, GR, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAmbientInGrayScale" in tt,
              get: tt => tt.useAmbientInGrayScale,
              set: (tt, pt) => {
                tt.useAmbientInGrayScale = pt
              }
            },
            metadata: pt
          }, yU, NU), (0, Mt.h)(tt, null, eR, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: tt => "usePhysicalLightFalloff" in tt,
              get: tt => tt.usePhysicalLightFalloff
            },
            metadata: pt
          }, null, uR), (0, Mt.h)(tt, null, kR, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: tt => "useGLTFLightFalloff" in tt,
              get: tt => tt.useGLTFLightFalloff
            },
            metadata: pt
          }, null, uR), (0, Mt.h)(tt, null, mR, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "useObjectSpaceNormalMap" in tt,
              get: tt => tt.useObjectSpaceNormalMap,
              set: (tt, pt) => {
                tt.useObjectSpaceNormalMap = pt
              }
            },
            metadata: pt
          }, wU, xU), (0, Mt.h)(tt, null, TR, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallax" in tt,
              get: tt => tt.useParallax,
              set: (tt, pt) => {
                tt.useParallax = pt
              }
            },
            metadata: pt
          }, HU, VU), (0, Mt.h)(tt, null, OR, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallaxOcclusion" in tt,
              get: tt => tt.useParallaxOcclusion,
              set: (tt, pt) => {
                tt.useParallaxOcclusion = pt
              }
            },
            metadata: pt
          }, cU, zU), (0, Mt.h)(tt, null, rR, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: tt => "parallaxScaleBias" in tt,
              get: tt => tt.parallaxScaleBias,
              set: (tt, pt) => {
                tt.parallaxScaleBias = pt
              }
            },
            metadata: pt
          }, aU, EU), (0, Mt.h)(tt, null, fR, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "disableLighting" in tt,
              get: tt => tt.disableLighting,
              set: (tt, pt) => {
                tt.disableLighting = pt
              }
            },
            metadata: pt
          }, SU, JU), (0, Mt.h)(tt, null, KR, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceIrradianceInFragment" in tt,
              get: tt => tt.forceIrradianceInFragment,
              set: (tt, pt) => {
                tt.forceIrradianceInFragment = pt
              }
            },
            metadata: pt
          }, tG, pG), (0, Mt.h)(tt, null, iR, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: tt => "maxSimultaneousLights" in tt,
              get: tt => tt.maxSimultaneousLights,
              set: (tt, pt) => {
                tt.maxSimultaneousLights = pt
              }
            },
            metadata: pt
          }, hG, LG), (0, Mt.h)(tt, null, qR, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapX" in tt,
              get: tt => tt.invertNormalMapX,
              set: (tt, pt) => {
                tt.invertNormalMapX = pt
              }
            },
            metadata: pt
          }, RG, AG), (0, Mt.h)(tt, null, oR, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapY" in tt,
              get: tt => tt.invertNormalMapY,
              set: (tt, pt) => {
                tt.invertNormalMapY = pt
              }
            },
            metadata: pt
          }, bG, UG), (0, Mt.h)(tt, null, IR, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "twoSidedLighting" in tt,
              get: tt => tt.twoSidedLighting,
              set: (tt, pt) => {
                tt.twoSidedLighting = pt
              }
            },
            metadata: pt
          }, GG, eG), (0, Mt.h)(tt, null, QR, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAlphaFresnel" in tt,
              get: tt => tt.useAlphaFresnel,
              set: (tt, pt) => {
                tt.useAlphaFresnel = pt
              }
            },
            metadata: pt
          }, kG, mG), (0, Mt.h)(tt, null, YR, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: tt => "useLinearAlphaFresnel" in tt,
              get: tt => tt.useLinearAlphaFresnel,
              set: (tt, pt) => {
                tt.useLinearAlphaFresnel = pt
              }
            },
            metadata: pt
          }, TG, OG), (0, Mt.h)(tt, null, BR, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "environmentBRDFTexture" in tt,
              get: tt => tt.environmentBRDFTexture,
              set: (tt, pt) => {
                tt.environmentBRDFTexture = pt
              }
            },
            metadata: pt
          }, rG, fG), (0, Mt.h)(tt, null, DR, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceNormalForward" in tt,
              get: tt => tt.forceNormalForward,
              set: (tt, pt) => {
                tt.forceNormalForward = pt
              }
            },
            metadata: pt
          }, KG, iG), (0, Mt.h)(tt, null, MR, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: tt => "enableSpecularAntiAliasing" in tt,
              get: tt => tt.enableSpecularAntiAliasing,
              set: (tt, pt) => {
                tt.enableSpecularAntiAliasing = pt
              }
            },
            metadata: pt
          }, qG, oG), (0, Mt.h)(tt, null, CR, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useHorizonOcclusion" in tt,
              get: tt => tt.useHorizonOcclusion,
              set: (tt, pt) => {
                tt.useHorizonOcclusion = pt
              }
            },
            metadata: pt
          }, IG, QG), (0, Mt.h)(tt, null, jR, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useRadianceOcclusion" in tt,
              get: tt => tt.useRadianceOcclusion,
              set: (tt, pt) => {
                tt.useRadianceOcclusion = pt
              }
            },
            metadata: pt
          }, YG, BG), (0, Mt.h)(tt, null, lR, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: tt => "unlit" in tt,
              get: tt => tt.unlit,
              set: (tt, pt) => {
                tt.unlit = pt
              }
            },
            metadata: pt
          }, DG, MG), (0, Mt.h)(tt, null, XR, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "applyDecalMapAfterDetailMap" in tt,
              get: tt => tt.applyDecalMapAfterDetailMap,
              set: (tt, pt) => {
                tt.applyDecalMapAfterDetailMap = pt
              }
            },
            metadata: pt
          }, CG, jG), (0, Mt.h)(tt, null, sR, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "debugMode" in tt,
              get: tt => tt.debugMode,
              set: (tt, pt) => {
                tt.debugMode = pt
              }
            },
            metadata: pt
          }, lG, XG), (0, Mt.h)(tt, null, dR, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "transparencyMode" in tt,
              get: tt => tt.transparencyMode
            },
            metadata: pt
          }, null, uR), pt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pt
          })
        })(), tt.SSS_QUALITY_LOW = 0, tt.SSS_QUALITY_MEDIUM = 1, tt.SSS_QUALITY_HIGH = 2, tt._noiseTextures = {}, tt.ForceGLSL = !1, tt._ShaderLoader = new Op.e((() => [Promise.all([ht.e(683), ht.e(747)]).then((() => ht(68905))), Promise.all([ht.e(688), ht.e(684), ht.e(746), ht.e(751)]).then((() => ht(68916)))]), (() => [Promise.all([ht.e(702), ht.e(704), ht.e(750)]).then((() => ht(68949))), Promise.all([ht.e(702), ht.e(705), ht.e(749), ht.e(752)]).then((() => ht(68962)))])), tt
      })(),
      ph = !1;
    ph || (ph = !0, (0, ct.g)(), (0, wp.e)("BABYLON.OpenPBRMaterial", th));
    var hh = ht(41258);
    class Lh {
      constructor(tt) {
        this.name = gp.e.NAME_PROCEDURALTEXTURE, this.bK = tt
      }
      register() {
        this.bK._beforeClearStage.registerStep(gp.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.bK.proceduralTexturesEnabled) {
          Mp.j.StartPerformanceCounter("Procedural textures", this.bK.proceduralTextures.length > 0);
          for (let tt = 0; tt < this.bK.proceduralTextures.length; tt++) {
            const pt = this.bK.proceduralTextures[tt];
            pt._shouldRender() && pt.render()
          }
          Mp.j.EndPerformanceCounter("Procedural textures", this.bK.proceduralTextures.length > 0)
        }
      }
    }
    var Rh = ht(45161);
    let Ah = (() => {
      var tt;
      let pt, Lt, Rt, bt, Ut, Gt = Xt.d,
        et = [],
        kt = [],
        mt = [],
        Tt = [],
        Ot = [],
        rt = [],
        Kt = [],
        it = [],
        qt = [];
      return tt = class extends Gt {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(tt, pt, ht, Lt) {
          let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, Lt, !At), this.isEnabled = ((0, Mt.l)(this, et), (0, Mt.l)(this, kt, !0)), this.autoClear = ((0, Mt.l)(this, mt), (0, Mt.l)(this, Tt, !0)), this.onGenerated = (0, Mt.l)(this, Ot), this.onGeneratedObservable = new hh.c, this.onBeforeGenerationObservable = new hh.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, Mt.l)(this, rt, void 0), this._drawWrapper = (0, Mt.l)(this, Kt), this._textures = {}, this._size = (0, Mt.l)(this, it, void 0), this._textureType = (0, Mt.l)(this, qt), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === Rt || Rt instanceof Xt.d ? (this._options = {}, this._fallbackTexture = Rt) : (this._options = Rt, this._fallbackTexture = Rt.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let Gt = (Lt = this.bJ() || ft.d.LastCreatedScene)._getComponent(gp.e.NAME_PROCEDURALTEXTURE);
          Gt || (Gt = new Lh(Lt), Lt.sbt(Gt)), this._options.skipSceneRegistration || Lt.proceduralTextures.push(this), this._fullEngine = Lt.Vr(), this.name = tt, this.isRenderTarget = !0, this._size = pt, this._textureType = Ut, this._generateMipMaps = At, this._drawWrapper = new Rh.c(this._fullEngine), this.setFragment(ht);
          const ot = this._createRtWrapper(bt, pt, At, Ut);
          this._texture = ot.texture;
          const It = [];
          It.push(1, 1), It.push(-1, 1), It.push(-1, -1), It.push(1, -1), this._vertexBuffers[vt.l.PositionKind] = new vt.l(this._fullEngine, It, vt.l.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(tt, pt, ht, Lt) {
          return tt ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(pt, {
            generateMipMaps: ht,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Lt,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(pt, {
            generateMipMaps: ht,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Lt,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(tt) {
          this._drawWrapper.effect = tt
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((tt => {
            this._contentData = this.readPixels(0, 0, tt), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const tt = this._fullEngine,
            pt = [];
          pt.push(0), pt.push(1), pt.push(2), pt.push(0), pt.push(2), pt.push(3), this._indexBuffer = tt.createIndexBuffer(pt)
        }
        _rebuild() {
          const tt = this._vertexBuffers[vt.l.PositionKind];
          tt && tt._rebuild(), this._createIndexBuffer(), this.refreshRate === Cp.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Cp.e.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(tt) {
          if (this.isReady()) return void tt(this);
          const pt = this.getEffect();
          pt && pt.executeWhenCompiled((() => {
            tt(this)
          }))
        }
        isReady() {
          const tt = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const pt = this._getDefines();
          if (this._drawWrapper.effect && pt === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const Lt = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== pt && (this._cachedDefines = pt, this._drawWrapper.effect = tt.createEffect(Lt, [vt.l.PositionKind], this._uniforms, this._samplers, pt, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([ht.e(755).then((() => ht(69029))), this._options.extraInitializationsAsync()]) : await Promise.all([ht.e(756).then((() => ht(69032))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await ht.e(755).then((() => ht(69029))) : await ht.e(756).then((() => ht(69032)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(tt) {
          this._fragment = tt
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(tt) {
          this._refreshRate = tt, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(tt, pt) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const ht = this._texture.isCube;
          this._rtWrapper.dispose();
          const Lt = this._createRtWrapper(ht, tt, pt, this._textureType);
          this._texture = Lt.texture, this._size = tt, this._generateMipMaps = pt
        }
        _checkUniform(tt) {
          -1 === this._uniforms.indexOf(tt) && this._uniforms.push(tt)
        }
        setTexture(tt, pt) {
          return -1 === this._samplers.indexOf(tt) && this._samplers.push(tt), this._textures[tt] = pt, this
        }
        setFloat(tt, pt) {
          return this._checkUniform(tt), this._floats[tt] = pt, this
        }
        setInt(tt, pt) {
          return this._checkUniform(tt), this._ints[tt] = pt, this
        }
        setFloats(tt, pt) {
          return this._checkUniform(tt), this._floatsArrays[tt] = pt, this
        }
        setColor3(tt, pt) {
          return this._checkUniform(tt), this._colors3[tt] = pt, this
        }
        setColor4(tt, pt) {
          return this._checkUniform(tt), this._colors4[tt] = pt, this
        }
        setVector2(tt, pt) {
          return this._checkUniform(tt), this._vectors2[tt] = pt, this
        }
        setVector3(tt, pt) {
          return this._checkUniform(tt), this._vectors3[tt] = pt, this
        }
        setVector4(tt, pt) {
          return this._checkUniform(tt), this._vectors4[tt] = pt, this
        }
        setMatrix(tt, pt) {
          return this._checkUniform(tt), this._matrices[tt] = pt, this
        }
        render(tt) {
          const pt = this.bJ();
          if (!pt) return;
          const ht = this._fullEngine;
          if (ht.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), ht.setState(!1), !this.nodeMaterialSource) {
            for (const tt in this._textures) this._drawWrapper.effect.setTexture(tt, this._textures[tt]);
            for (const tt in this._ints) this._drawWrapper.effect.setInt(tt, this._ints[tt]);
            for (const tt in this._floats) this._drawWrapper.effect.setFloat(tt, this._floats[tt]);
            for (const tt in this._floatsArrays) this._drawWrapper.effect.setArray(tt, this._floatsArrays[tt]);
            for (const tt in this._colors3) this._drawWrapper.effect.setColor3(tt, this._colors3[tt]);
            for (const tt in this._colors4) {
              const pt = this._colors4[tt];
              this._drawWrapper.effect.setFloat4(tt, pt.r, pt.g, pt.b, pt.a)
            }
            for (const tt in this._vectors2) this._drawWrapper.effect.setVector2(tt, this._vectors2[tt]);
            for (const tt in this._vectors3) this._drawWrapper.effect.setVector3(tt, this._vectors3[tt]);
            for (const tt in this._vectors4) this._drawWrapper.effect.setVector4(tt, this._vectors4[tt]);
            for (const tt in this._matrices) this._drawWrapper.effect.setMatrix(tt, this._matrices[tt])
          }
          if (!this._texture || !this._rtWrapper) return;
          ht._enableGPUDebugMarkers && ht._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const Lt = ht.currentViewport;
          if (this.isCube)
            for (let Rt = 0; Rt < 6; Rt++) ht.bindFramebuffer(this._rtWrapper, Rt, void 0, void 0, !0), ht.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", Rt), this.autoClear && ht.clear(pt.clearColor, !0, !1, !1), ht.drawElementsType(At.b.TriangleFillMode, 0, 6), ht.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let tt = 1;
            this._rtWrapper.is3D ? tt = this._rtWrapper.depth : this._rtWrapper.is2DArray && (tt = this._rtWrapper.layers);
            for (let Lt = 0; Lt < tt; Lt++) {
              if (ht.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, Lt), ht.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== tt ? Lt / (tt - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", Lt);
                for (const tt in this._textures) this._drawWrapper.effect.setTexture(tt, this._textures[tt])
              }
              this.autoClear && ht.clear(pt.clearColor, !0, !1, !1), ht.drawElementsType(At.b.TriangleFillMode, 0, 6), ht.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          Lt && ht.setViewport(Lt), this.isCube && ht.generateMipMapsForCubemap(this._texture, !0), ht._enableGPUDebugMarkers && ht._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const pt = this.getSize(),
            ht = new tt(this.name, pt.width, this._fragment, this.bJ(), this._fallbackTexture, this._generateMipMaps);
          return ht.hasAlpha = this.hasAlpha, ht.level = this.level, ht.coordinatesMode = this.coordinatesMode, ht
        }
        dispose() {
          const tt = this.bJ();
          if (!tt) return;
          const pt = tt.proceduralTextures.indexOf(this);
          pt >= 0 && tt.proceduralTextures.splice(pt, 1);
          const ht = this._vertexBuffers[vt.l.PositionKind];
          ht && (ht.dispose(), this._vertexBuffers[vt.l.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const ht = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gt[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Ct.I)()], Lt = [(0, Ct.I)()], Rt = [(0, Ct.I)()], bt = [(0, Ct.I)()], Ut = [(0, Ct.I)()], (0, Mt.h)(tt, null, Ut, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: tt => "refreshRate" in tt,
            get: tt => tt.refreshRate
          },
          metadata: ht
        }, null, et), (0, Mt.h)(null, null, pt, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, pt) => {
              tt.isEnabled = pt
            }
          },
          metadata: ht
        }, kt, mt), (0, Mt.h)(null, null, Lt, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: tt => "autoClear" in tt,
            get: tt => tt.autoClear,
            set: (tt, pt) => {
              tt.autoClear = pt
            }
          },
          metadata: ht
        }, Tt, Ot), (0, Mt.h)(null, null, Rt, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: tt => "_generateMipMaps" in tt,
            get: tt => tt._generateMipMaps,
            set: (tt, pt) => {
              tt._generateMipMaps = pt
            }
          },
          metadata: ht
        }, rt, Kt), (0, Mt.h)(null, null, bt, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: tt => "_size" in tt,
            get: tt => tt._size,
            set: (tt, pt) => {
              tt._size = pt
            }
          },
          metadata: ht
        }, it, qt), ht && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ht
        })
      })(), tt
    })();

    function bh(tt) {
      return "texture" in tt
    }

    function Uh(tt) {
      return "value" in tt
    }
    async function Gh(tt, pt, Lt) {
      const Rt = [pt.red, pt.green, pt.blue, pt.alpha],
        At = [],
        bt = [];
      for (let ht = 0; ht < 4; ht++) {
        const tt = Rt[ht];
        if (tt)
          if (bh(tt)) {
            if (tt.sourceChannel < 0 || tt.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let pt = At.indexOf(tt.texture); - 1 === pt && (pt = At.length, At.push(tt.texture)), bt[ht] = pt
          } else {
            if (!Uh(tt)) throw new Error("Invalid channel input configuration");
            if (tt.value < 0 || tt.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            bt[ht] = -1
          }
        else bt[ht] = -1
      }
      let Ut = pt.outputSize;
      if (!Ut && At.length > 0) {
        let tt = 0;
        for (const pt of At) {
          const ht = pt.getSize(),
            Lt = Math.max(ht.width, ht.height);
          Lt > tt && (tt = Lt, Ut = ht.width === ht.height ? tt : ht)
        }
      }
      Ut = Ut || 512;
      const Gt = [],
        et = new Set;
      for (let ht = 0; ht < 4; ht++) {
        const tt = Rt[ht],
          pt = ["RED", "GREEN", "BLUE", "ALPHA"][ht];
        if (tt && bh(tt)) {
          Gt.push(`${pt}_FROM_TEXTURE`);
          const tt = bt[ht];
          et.add(tt)
        }
      }
      et.forEach((tt => {
        Gt.push(`USE_TEXTURE${tt}`)
      }));
      const kt = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: Lt.Vr().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            Lt.Vr().isWebGPU ? await Promise.all([ht.e(753).then((() => ht(69013)))]) : await Promise.all([ht.e(754).then((() => ht(69020)))])
          },
          skipSceneRegistration: !0
        },
        mt = new Ah(tt, Ut, "textureMerger", Lt, kt);
      mt.refreshRate = -1, mt.defines = Gt.length > 0 ? "#define " + Gt.join("\n#define ") + "\n" : "";
      for (let ht = 0; ht < At.length; ht++) Tt = At[ht], (Ot = mt).uOffset = Tt.uOffset, Ot.vOffset = Tt.vOffset, Ot.uScale = Tt.uScale, Ot.vScale = Tt.vScale, Ot.uAng = Tt.uAng, Ot.vAng = Tt.vAng, Ot.wAng = Tt.wAng, Ot.uRotationCenter = Tt.uRotationCenter, Ot.vRotationCenter = Tt.vRotationCenter, mt.setTexture(`inputTexture${ht}`, At[ht]);
      var Tt, Ot;
      for (let ht = 0; ht < 4; ht++) {
        const tt = Rt[ht],
          pt = ["red", "green", "blue", "alpha"][ht];
        if (tt && bh(tt)) {
          const Lt = bt[ht];
          mt.setInt(`${pt}TextureIndex`, Lt), mt.setInt(`${pt}SourceChannel`, tt.sourceChannel)
        } else {
          let Lt;
          Lt = tt && Uh(tt) ? tt.value : 3 === ht ? 1 : 0, mt.setFloat(`${pt}ConstantValue`, Lt)
        }
      }
      return await new Promise(((tt, pt) => {
        mt.executeWhenReady((() => {
          try {
            mt.render(), tt(mt)
          } catch (ht) {
            pt(ht instanceof Error ? ht : new Error(String(ht)))
          }
        }))
      }))
    }

    function eh(tt, pt) {
      return {
        texture: tt,
        sourceChannel: pt
      }
    }

    function kh(tt) {
      return {
        value: tt
      }
    }

    function mh(tt, pt, ht, Lt) {
      return {
        red: tt,
        green: pt,
        blue: ht,
        alpha: Lt
      }
    }
    var Th = ht(44677),
      Oh = ht(44768),
      rh = ht(41246),
      fh = ht(44816),
      Kh = ht(44753);
    class ih {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class qh extends Th.e {
      isDeterministicLockStep() {
        return this._options.deterministicLockstep
      }
      getLockstepMaxSteps() {
        return this._options.lockstepMaxSteps
      }
      getHardwareScalingLevel() {
        return 1
      }
      get supportsUniformBuffers() {
        return !!this._options?.enableMultiview || this.Mf > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ih;
        super(null), void 0 === tt.deterministicLockstep && (tt.deterministicLockstep = !1), void 0 !== tt.timeStep && (this._timeStep = tt.timeStep), void 0 === tt.lockstepMaxSteps && (tt.lockstepMaxSteps = 4), this._options = tt, rh.d.SetMatrixPrecision(!!tt.useHighPrecisionMatrix), this._caps = {
          maxTexturesImageUnits: 16,
          maxVertexTextureImageUnits: 16,
          maxCombinedTexturesImageUnits: 32,
          maxTextureSize: 512,
          maxCubemapTextureSize: 512,
          maxDrawBuffers: 0,
          maxRenderTextureSize: 512,
          maxVertexAttribs: 16,
          maxVaryingVectors: 16,
          maxFragmentUniformVectors: 16,
          maxVertexUniformVectors: 16,
          shaderFloatPrecision: 10,
          standardDerivatives: !1,
          astc: null,
          pvrtc: null,
          etc1: null,
          etc2: null,
          bptc: null,
          maxAnisotropy: 0,
          uintIndices: !1,
          fragmentDepthSupported: !1,
          highPrecisionShaderSupported: !0,
          colorBufferFloat: !1,
          blendFloat: !1,
          supportFloatTexturesResolve: !1,
          rg11b10ufColorRenderable: !1,
          textureFloat: !1,
          textureFloatLinearFiltering: !1,
          textureFloatRender: !1,
          textureHalfFloat: !1,
          textureHalfFloatLinearFiltering: !1,
          textureHalfFloatRender: !1,
          textureLOD: !1,
          texelFetch: !1,
          drawBuffersExtension: !1,
          depthTextureExtension: !1,
          vertexArrayObject: !1,
          instancedArrays: !1,
          supportOcclusionQuery: !1,
          canUseTimestampForTimerQuery: !1,
          maxMSAASamples: 1,
          blendMinMax: !1,
          canUseGLInstanceID: !1,
          canUseGLVertexID: !1,
          supportComputeShaders: !1,
          supportSRGBBuffers: !1,
          supportTransformFeedbacks: !1,
          textureMaxLevel: !1,
          texture2DArrayMaxLayerCount: 128,
          disableMorphTargetTexture: !1,
          textureNorm16: !1,
          blendParametersPerTarget: !1,
          dualSourceBlending: !1,
          supportReadWriteStorageTextures: !1
        }, tt.enableMultiview && (this._caps.multiview = {
          framebufferTextureMultiviewOVR: () => {}
        }), this._features = {
          forceBitmapOverHTMLImageElement: !1,
          supportRenderAndCopyToLodForFloatTextures: !1,
          supportDepthStencilTexture: !1,
          supportShadowSamplers: !1,
          uniformBufferHardCheckMatrix: !1,
          allowTexturePrefiltering: !1,
          trackUbosInFrame: !1,
          checkUbosContentBeforeUpload: !1,
          supportCSM: !1,
          basisNeedsPOT: !1,
          support3DTextures: !1,
          needTypeSuffixInShaderConstants: !1,
          supportMSAA: !1,
          supportSSAO2: !1,
          supportIBLShadows: !1,
          supportExtendedTextureFormats: !1,
          supportSwitchCaseInShader: !1,
          supportSyncTextureRead: !1,
          needsInvertingBitmap: !1,
          useUBOBindingCache: !1,
          needShaderCodeInlining: !1,
          needToAlwaysBindUniformBuffers: !1,
          supportRenderPasses: !0,
          supportSpriteInstancing: !1,
          forceVertexBufferStrideAndOffsetMultiple4Bytes: !1,
          _checkNonFloatVertexBuffersDontRecreatePipelineContext: !1
        }, tt.renderingCanvas && (this._renderingCanvas = tt.renderingCanvas), jt.c.Log(`Babylon.js v${Th.e.Version} - Null engine`);
        const pt = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (pt.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (pt.Blob = function() {})
      }
      createVertexBuffer(tt) {
        const pt = new Oh.d;
        return pt.references = 1, pt
      }
      createIndexBuffer(tt) {
        const pt = new Oh.d;
        return pt.references = 1, pt
      }
      clear(tt, pt, ht) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(tt, pt, ht) {
        this._cachedViewport = tt
      }
      createUniformBuffer(tt) {
        const pt = new Oh.d;
        return pt.references = 1, pt.capacity = tt instanceof Array ? tt.length * Float32Array.BYTES_PER_ELEMENT : tt.byteLength, pt
      }
      createDynamicUniformBuffer(tt) {
        return this.createUniformBuffer(tt)
      }
      updateUniformBuffer(tt, pt, ht, Lt) {}
      bindUniformBufferBase(tt, pt, ht) {}
      bindUniformBlock(tt, pt, ht) {}
      createShaderProgram(tt, pt, ht, Lt, Rt) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(tt, pt) {
        return []
      }
      getAttributes(tt, pt) {
        return []
      }
      bindSamplers(tt) {
        this._currentEffect = null
      }
      enableEffect(tt) {
        tt = null !== tt && (0, Kh.b)(tt) ? tt.effect : tt, this._currentEffect = tt, tt && (tt.onBind && tt.onBind(tt), tt._onBindObservable && tt._onBindObservable.notifyObservers(tt))
      }
      setStateCullFaceType(tt, pt) {}
      setState(tt) {}
      setIntArray(tt, pt) {
        return !0
      }
      setIntArray2(tt, pt) {
        return !0
      }
      setIntArray3(tt, pt) {
        return !0
      }
      setIntArray4(tt, pt) {
        return !0
      }
      setFloatArray(tt, pt) {
        return !0
      }
      setFloatArray2(tt, pt) {
        return !0
      }
      setFloatArray3(tt, pt) {
        return !0
      }
      setFloatArray4(tt, pt) {
        return !0
      }
      setArray(tt, pt) {
        return !0
      }
      setArray2(tt, pt) {
        return !0
      }
      setArray3(tt, pt) {
        return !0
      }
      setArray4(tt, pt) {
        return !0
      }
      setMatrices(tt, pt) {
        return !0
      }
      setMatrix3x3(tt, pt) {
        return !0
      }
      setMatrix2x2(tt, pt) {
        return !0
      }
      setFloat(tt, pt) {
        return !0
      }
      setFloat2(tt, pt, ht) {
        return !0
      }
      setFloat3(tt, pt, ht, Lt) {
        return !0
      }
      setBool(tt, pt) {
        return !0
      }
      setFloat4(tt, pt, ht, Lt, Rt) {
        return !0
      }
      setAlphaMode(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[ht] !== tt && (this.alphaState.setAlphaBlend(0 !== tt, 0), pt || this.setDepthWrite(0 === tt), this._alphaMode[ht] = tt)
      }
      bindBuffers(tt, pt, ht) {}
      wipeCaches(tt) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, tt && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(tt, pt, ht, Lt) {}
      drawElementsType(tt, pt, ht, Lt) {}
      drawArraysType(tt, pt, ht, Lt) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(tt) {}
      createTexture(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          bt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ut = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const Gt = new jp.d(this, 1),
          et = String(tt);
        return Gt.url = et, Gt.generateMipMaps = !pt, Gt.samplingMode = Rt, Gt.invertY = ht, Gt.baseWidth = this._options.textureSize, Gt.baseHeight = this._options.textureSize, Gt.width = this._options.textureSize, Gt.height = this._options.textureSize, Ut && (Gt.format = Ut), bt && (Gt._buffer = bt), Gt.isReady = !0, At && setTimeout((() => {
          At(Gt)
        })), this._internalTexturesCache.push(Gt), Gt
      }
      _createHardwareRenderTargetWrapper(tt, pt, ht) {
        const Lt = new fh.b(tt, pt, ht, this);
        return this._renderTargetWrapperCache.push(Lt), Lt
      }
      createRenderTargetTexture(tt, pt) {
        const ht = this._createHardwareRenderTargetWrapper(!1, !1, tt),
          Lt = {};
        void 0 !== pt && "object" === typeof pt ? (Lt.generateMipMaps = pt.generateMipMaps, Lt.generateDepthBuffer = void 0 === pt.generateDepthBuffer || pt.generateDepthBuffer, Lt.generateStencilBuffer = Lt.generateDepthBuffer && pt.generateStencilBuffer, Lt.type = void 0 === pt.type ? 0 : pt.type, Lt.samplingMode = void 0 === pt.samplingMode ? 3 : pt.samplingMode) : (Lt.generateMipMaps = pt, Lt.generateDepthBuffer = !0, Lt.generateStencilBuffer = !1, Lt.type = 0, Lt.samplingMode = 3);
        const Rt = new jp.d(this, 5);
        ht.setTexture(Rt);
        const At = tt.width || tt,
          bt = tt.height || tt;
        return ht._generateDepthBuffer = Lt.generateDepthBuffer, ht._generateStencilBuffer = !!Lt.generateStencilBuffer, Rt.baseWidth = At, Rt.baseHeight = bt, Rt.width = At, Rt.height = bt, Rt.isReady = !0, Rt.samples = 1, Rt.generateMipMaps = !!Lt.generateMipMaps, Rt.samplingMode = Lt.samplingMode, Rt.type = Lt.type, this._internalTexturesCache.push(Rt), ht
      }
      createMultiviewRenderTargetTexture(tt, pt) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const ht = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: tt,
            height: pt
          }),
          Lt = new jp.d(this, 5, !0);
        return Lt.baseWidth = tt, Lt.baseHeight = pt, Lt.width = tt, Lt.height = pt, Lt.isMultiview = !0, Lt.isReady = !0, Lt.format = 5, Lt.samples = 1, ht.setTextures(Lt), ht
      }
      bindMultiviewFramebuffer(tt) {
        this.bindFramebuffer(tt, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(tt, pt) {
        const ht = this._createHardwareRenderTargetWrapper(!1, !0, tt),
          Lt = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...pt
          };
        Lt.generateStencilBuffer = Lt.generateDepthBuffer && Lt.generateStencilBuffer, (1 !== Lt.type || this._caps.textureFloatLinearFiltering) && (2 !== Lt.type || this._caps.textureHalfFloatLinearFiltering) || (Lt.samplingMode = 1), ht._generateDepthBuffer = Lt.generateDepthBuffer, ht._generateStencilBuffer = !!Lt.generateStencilBuffer;
        const Rt = new jp.d(this, 5);
        return Rt.baseWidth = tt, Rt.baseHeight = tt, Rt.width = tt, Rt.height = tt, Rt.isReady = !0, Rt.isCube = !0, Rt.samples = 1, Rt.generateMipMaps = !!Lt.generateMipMaps, Rt.samplingMode = Lt.samplingMode, Rt.type = Lt.type, this._internalTexturesCache.push(Rt), ht
      }
      updateTextureSamplingMode(tt, pt) {
        pt.samplingMode = tt
      }
      createRawTexture(tt, pt, ht, Lt, Rt, At, bt) {
        let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          et = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const kt = new jp.d(this, 3);
        return kt.baseWidth = pt, kt.baseHeight = ht, kt.width = pt, kt.height = ht, kt.format = Lt, kt.generateMipMaps = Rt, kt.samplingMode = bt, kt.invertY = At, kt._compression = Ut, kt.type = Gt, kt._useSRGBBuffer = et, this._doNotHandleContextLost || (kt._bufferView = tt), kt
      }
      updateRawTexture(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        tt && (tt._bufferView = pt, tt.format = ht, tt.invertY = Lt, tt._compression = Rt, tt.type = At, tt._useSRGBBuffer = bt)
      }
      bindFramebuffer(tt, pt, ht, Lt, Rt) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = tt, this._currentFramebuffer = null, this._cachedViewport && !Rt && this.setViewport(this._cachedViewport, ht, Lt)
      }
      unBindFramebuffer(tt) {
        let pt = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, pt && pt(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(tt) {
        const pt = new Oh.d;
        return pt.references = 1, pt.capacity = 1, pt
      }
      updateDynamicTexture(tt, pt, ht) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(tt) {}
      updateDynamicIndexBuffer(tt, pt) {}
      updateDynamicVertexBuffer(tt, pt, ht, Lt) {}
      _bindTextureDirectly(tt, pt) {
        return this._boundTexturesCache[this._activeChannel] !== pt && (this._boundTexturesCache[this._activeChannel] = pt, !0)
      }
      _bindTexture(tt, pt) {
        tt < 0 || this._bindTextureDirectly(0, pt)
      }
      _deleteBuffer(tt) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(tt) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(tt, pt, ht, Lt, Rt) {}
      _uploadDataToTextureDirectly(tt, pt) {}
      _uploadArrayBufferViewToTexture(tt, pt) {}
      _uploadImageToTexture(tt, pt) {}
    }
    ht(44868), ht(44909), ht(44866);
    async function oh(tt) {
      const pt = tt.getInternalTexture();
      if (!pt || 1 !== pt.source) return null;
      if (pt.invertY) {
        const pt = tt.bJ()?.Vr();
        if (!(pt instanceof qh)) return null
      }
      const ht = pt._buffer;
      let Lt, At = tt.mimeType;
      try {
        ht ? ArrayBuffer.isView(ht) ? Lt = ht.buffer.slice(ht.byteOffset, ht.byteOffset + ht.byteLength) : ht instanceof ArrayBuffer ? Lt = ht : ht instanceof Blob ? (Lt = await ht.arrayBuffer(), At = ht.type || At) : "string" === typeof ht ? (Lt = await Rt.Tools.LoadFileAsync(ht), At = (0, Gt.b)(ht) || At) : "undefined" !== typeof HTMLImageElement && ht instanceof HTMLImageElement && (Lt = await Rt.Tools.LoadFileAsync(ht.src), At = (0, Gt.b)(ht.src) || At) : (Lt = await Rt.Tools.LoadFileAsync(pt.url), At = (0, Gt.b)(pt.url) || At)
      } catch {
        return null
      }
      if (Lt && !At && pt.url) {
        const tt = pt.url.match(/^data:([^;,]+)/);
        At = tt ? tt[1] : (0, Gt.b)(pt.url)
      }
      return Lt && At ? {
        data: Lt,
        mimeType: At
      } : null
    }
    const Ih = 1e-6,
      Qh = new Kt.Color3(.04, .04, .04),
      Yh = 1024,
      Bh = Kt.Color3.White(),
      Dh = Kt.Color3.BlackReadOnly;

    function Mh(tt) {
      switch (tt) {
        case "image/jpeg":
        case "image/png":
        case "image/webp":
        case "image/avif":
        case "image/ktx2":
          return !0;
        default:
          return !1
      }
    }

    function Ch(tt, pt, ht) {
      if (pt < Qh.r) return 0;
      const Lt = Qh.r,
        Rt = tt * ht / (1 - Qh.r) + pt - 2 * Qh.r,
        At = Rt * Rt - 4 * Lt * (Qh.r - pt);
      return ot.Clamp((-Rt + Math.sqrt(At)) / (2 * Lt), 0, 1)
    }

    function jh(tt) {
      const pt = tt.diffuseColor.toLinearSpace(tt.bJ().Vr().useExactSrgbConversions).scale(.5),
        ht = tt.alpha,
        Lt = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nt.p(0, 1),
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nt.p(0, .1),
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nt.p(0, .1),
            Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new nt.p(1300, .1);
          return function(tt, pt, ht, Lt, Rt) {
            return (1 - tt) * (1 - tt) * (1 - tt) * pt + 3 * (1 - tt) * (1 - tt) * tt * ht + 3 * (1 - tt) * tt * tt * Lt + tt * tt * tt * Rt
          }(Math.pow(tt / Rt.x, .333333), pt.y, ht.y, Lt.y, Rt.y)
        }(ot.Clamp(tt.specularPower, 0, Yh));
      return {
        baseColorFactor: [pt.r, pt.g, pt.b, ht],
        metallicFactor: 0,
        roughnessFactor: Lt
      }
    }

    function lh(tt, pt) {
      pt.needAlphaBlending() ? tt.alphaMode = "BLEND" : pt.needAlphaTesting() && (tt.alphaMode = "MASK", tt.alphaCutoff = pt.alphaCutOff)
    }

    function Xh(tt, pt, ht) {
      const Lt = new Uint8Array(tt * pt * 4);
      for (let Rt = 0; Rt < Lt.length; Rt += 4) Lt[Rt] = Lt[Rt + 1] = Lt[Rt + 2] = Lt[Rt + 3] = 255;
      return Yt.d.CreateRGBATexture(Lt, tt, pt, ht)
    }

    function sh(tt) {
      if (tt instanceof Uint8Array) {
        const pt = tt.length,
          ht = new Float32Array(tt.length);
        for (let Lt = 0; Lt < pt; ++Lt) ht[Lt] = tt[Lt] / 255;
        return ht
      }
      if (tt instanceof Float32Array) return tt;
      throw new Error("Unsupported pixel format!")
    }
    class dh {
      constructor(tt) {
        this._exporter = tt, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(tt) {
        return tt ? this._textureMap.get(tt.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(tt, pt) {
        const ht = jh(tt),
          Lt = {
            name: tt.name
          };
        if (null == tt.backFaceCulling || tt.backFaceCulling || (tt.twoSidedLighting || Rt.Tools.Warn(tt.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Lt.doubleSided = !0), pt) {
          const pt = [],
            Rt = tt.diffuseTexture;
          Rt && pt.push(this.exportTextureAsync(Rt).then((tt => {
            tt && (ht.baseColorTexture = tt)
          })));
          const At = tt.bumpTexture;
          At && pt.push(this.exportTextureAsync(At).then((tt => {
            tt && (Lt.normalTexture = tt, 1 !== At.level && (Lt.normalTexture.scale = At.level))
          })));
          const bt = tt.emissiveTexture;
          bt && (Lt.emissiveFactor = [1, 1, 1], pt.push(this.exportTextureAsync(bt).then((tt => {
            tt && (Lt.emissiveTexture = tt)
          }))));
          const Ut = tt.ambientTexture;
          Ut && pt.push(this.exportTextureAsync(Ut).then((tt => {
            if (tt) {
              const pt = {
                index: tt.index
              };
              Lt.occlusionTexture = pt
            }
          }))), pt.length > 0 && (this._exporter._materialNeedsUVsSet.add(tt), await Promise.all(pt))
        }(tt.alpha < 1 || tt.opacityTexture) && (tt.alphaMode === Bt.d.ALPHA_COMBINE ? Lt.alphaMode = "BLEND" : Rt.Tools.Warn(tt.name + ": glTF 2.0 does not support alpha mode: " + tt.alphaMode.toString())), tt.emissiveColor && !tt.emissiveColor.equalsWithEpsilon(Dh, Ih) && (Lt.emissiveFactor = tt.emissiveColor.bUt()), Lt.pbrMetallicRoughness = ht, lh(Lt, tt), await this._finishMaterialAsync(Lt, tt);
        const At = this._exporter._materials;
        return At.push(Lt), At.length - 1
      }
      async _finishMaterialAsync(tt, pt) {
        const ht = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", tt, pt),
          Lt = [];
        for (const Rt of ht) Lt.push(this.exportTextureAsync(Rt));
        await Promise.all(Lt), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", tt, pt)
      }
      _resizeTexturesToSameDimensions(tt, pt, ht) {
        const Lt = tt ? tt.getSize() : {
            width: 0,
            height: 0
          },
          Rt = pt ? pt.getSize() : {
            width: 0,
            height: 0
          };
        let At, bt;
        return Lt.width < Rt.width ? (At = tt && tt instanceof Qt.b ? It.h.CreateResizedCopy(tt, Rt.width, Rt.height, !0) : Xh(Rt.width, Rt.height, ht), bt = pt) : Lt.width > Rt.width ? (bt = pt && pt instanceof Qt.b ? It.h.CreateResizedCopy(pt, Lt.width, Lt.height, !0) : Xh(Lt.width, Lt.height, ht), At = tt) : (At = tt, bt = pt), {
          texture1: At,
          texture2: bt
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(tt, pt, ht) {
        const Lt = new Array;
        if (!tt && !pt) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const Rt = tt ? tt.bJ() : pt ? pt.bJ() : null;
        if (Rt) {
          const At = this._resizeTexturesToSameDimensions(tt, pt, Rt),
            bt = At.texture1?.getSize();
          let Ut, Gt;
          const et = bt.width,
            kt = bt.height,
            mt = await At.texture1.readPixels(),
            Tt = await At.texture2.readPixels();
          if (!mt) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Ut = sh(mt), !Tt) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          Gt = sh(Tt);
          const Ot = Gt.byteLength,
            rt = new Uint8Array(Ot),
            ft = new Uint8Array(Ot),
            it = 4,
            qt = new Kt.Color3(0, 0, 0);
          let ot = 0,
            It = 0;
          for (let tt = 0; tt < kt; ++tt)
            for (let pt = 0; pt < et; ++pt) {
              const Lt = (et * tt + pt) * it,
                bt = {
                  diffuseColor: new Kt.Color3(Ut[Lt], Ut[Lt + 1], Ut[Lt + 2]).toLinearSpace(Rt.Vr().useExactSrgbConversions).multiply(ht.diffuseColor),
                  specularColor: new Kt.Color3(Gt[Lt], Gt[Lt + 1], Gt[Lt + 2]).toLinearSpace(Rt.Vr().useExactSrgbConversions).multiply(ht.specularColor),
                  glossiness: Gt[Lt + 3] * ht.glossiness
                },
                kt = this._convertSpecularGlossinessToMetallicRoughness(bt);
              qt.r = Math.max(qt.r, kt.baseColor.r), qt.g = Math.max(qt.g, kt.baseColor.g), qt.b = Math.max(qt.b, kt.baseColor.b), ot = Math.max(ot, kt.metallic), It = Math.max(It, kt.roughness), ft[Lt] = 255 * kt.baseColor.r, ft[Lt + 1] = 255 * kt.baseColor.g, ft[Lt + 2] = 255 * kt.baseColor.b, ft[Lt + 3] = At.texture1.hasAlpha ? 255 * Ut[Lt + 3] : 255, rt[Lt] = 0, rt[Lt + 1] = 255 * kt.roughness, rt[Lt + 2] = 255 * kt.metallic, rt[Lt + 3] = 255
            }
          const Qt = {
            baseColor: qt,
            metallic: ot,
            roughness: It
          };
          let Yt = !1,
            Bt = !1;
          for (let tt = 0; tt < kt; ++tt)
            for (let pt = 0; pt < et; ++pt) {
              const ht = (et * tt + pt) * it;
              ft[ht] /= Qt.baseColor.r > Ih ? Qt.baseColor.r : 1, ft[ht + 1] /= Qt.baseColor.g > Ih ? Qt.baseColor.g : 1, ft[ht + 2] /= Qt.baseColor.b > Ih ? Qt.baseColor.b : 1;
              const Lt = Kt.Color3.FromInts(ft[ht], ft[ht + 1], ft[ht + 2]).toGammaSpace(Rt.Vr().useExactSrgbConversions);
              ft[ht] = 255 * Lt.r, ft[ht + 1] = 255 * Lt.g, ft[ht + 2] = 255 * Lt.b, Lt.equalsWithEpsilon(Bh, Ih) || (Bt = !0), rt[ht + 1] /= Qt.roughness > Ih ? Qt.roughness : 1, rt[ht + 2] /= Qt.metallic > Ih ? Qt.metallic : 1;
              Kt.Color3.FromInts(255, rt[ht + 1], rt[ht + 2]).equalsWithEpsilon(Bh, Ih) || (Yt = !0)
            }
          return Yt && Lt.push((0, Dt.EncodeImageAsync)(rt, et, kt).then((tt => {
            Qt.metallicRoughnessTextureData = tt
          }))), Bt && Lt.push((0, Dt.EncodeImageAsync)(ft, et, kt).then((tt => {
            Qt.baseColorTextureData = tt
          }))), await Promise.all(Lt).then((() => Qt))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(tt) {
        const pt = this._getPerceivedBrightness(tt.diffuseColor),
          ht = this._getPerceivedBrightness(tt.specularColor),
          Lt = 1 - this._getMaxComponent(tt.specularColor),
          Rt = Ch(pt, ht, Lt),
          At = tt.diffuseColor.scale(Lt / (1 - Qh.r) / Math.max(1 - Rt, Ih)),
          bt = tt.specularColor.subtract(Qh.scale(1 - Rt)).scale(1 / Math.max(Rt, Ih));
        let Ut = Kt.Color3.Lerp(At, bt, Rt * Rt);
        Ut = Ut.clampToRef(0, 1, Ut);
        return {
          baseColor: Ut,
          metallic: Rt,
          roughness: 1 - tt.glossiness
        }
      }
      _getPerceivedBrightness(tt) {
        return Math.sqrt(.299 * tt.r * tt.r + .587 * tt.g * tt.g + .114 * tt.b * tt.b)
      }
      _getMaxComponent(tt) {
        return Math.max(tt.r, Math.max(tt.g, tt.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = [],
          kt = {
            baseColor: tt,
            metallic: pt,
            roughness: ht
          };
        if (Gt)
          if (bt instanceof th) {
            if (bt.geometryOpacityTexture) {
              const tt = Lt && Lt.getInternalTexture() ? Lt.getInternalTexture().uniqueId : 0,
                pt = bt.geometryOpacityTexture && bt.geometryOpacityTexture.getInternalTexture() ? bt.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                ht = Number(`${tt}${pt}`),
                Rt = this._textureMap.get(ht);
              Rt ? Ut.baseColorTexture = Rt : et.push(Gh("baseColorOpacityTexture", mh(Lt ? eh(Lt, 0) : kh(1), Lt ? eh(Lt, 1) : kh(1), Lt ? eh(Lt, 2) : kh(1), eh(bt.geometryOpacityTexture, 0)), bt.bJ()).then((async tt => {
                const pt = await this.exportTextureAsync(tt, ht);
                pt && (Ut.baseColorTexture = pt)
              })))
            } else Lt && et.push(this.exportTextureAsync(Lt).then((tt => {
              tt && (Ut.baseColorTexture = tt)
            })));
            if (bt._useMetallicFromMetallicTextureBlue && Rt) et.push(this.exportTextureAsync(Rt).then((tt => {
              tt && (Ut.metallicRoughnessTexture = tt)
            })));
            else if (At || Rt) {
              const tt = Rt && Rt.getInternalTexture() ? Rt.getInternalTexture().uniqueId : 0,
                pt = At && At.getInternalTexture() ? At.getInternalTexture().uniqueId : 0,
                ht = Number(`${tt}${pt}`),
                Lt = this._textureMap.get(ht);
              Lt ? Ut.metallicRoughnessTexture = Lt : et.push(Gh("MetalRoughTexture", mh(bt.ambientOcclusionTexture ? eh(bt.ambientOcclusionTexture, 0) : kh(1), At ? eh(At, 0) : kh(1), Rt ? eh(Rt, 0) : kh(1)), bt.bJ()).then((async tt => {
                const pt = await this.exportTextureAsync(tt, ht);
                pt && (Ut.metallicRoughnessTexture = pt)
              })))
            }
          } else Lt && et.push(this.exportTextureAsync(Lt).then((tt => {
            tt && (Ut.baseColorTexture = tt)
          }))), Rt && et.push(this.exportTextureAsync(Rt).then((tt => {
            tt && (Ut.metallicRoughnessTexture = tt)
          })));
        return et.length > 0 && (this._exporter._materialNeedsUVsSet.add(bt), await Promise.all(et)), kt
      }
      _getTextureSampler(tt) {
        const pt = {};
        if (!tt || !(tt instanceof Qt.b)) return pt;
        const ht = this._getGLTFTextureWrapMode(tt.wrapU);
        10497 !== ht && (pt.wrapS = ht);
        const Lt = this._getGLTFTextureWrapMode(tt.wrapV);
        switch (10497 !== Lt && (pt.wrapT = Lt), tt.samplingMode) {
          case Qt.b.LINEAR_LINEAR:
            pt.magFilter = 9729, pt.minFilter = 9729;
            break;
          case Qt.b.LINEAR_NEAREST:
            pt.magFilter = 9729, pt.minFilter = 9728;
            break;
          case Qt.b.NEAREST_LINEAR:
            pt.magFilter = 9728, pt.minFilter = 9729;
            break;
          case Qt.b.NEAREST_LINEAR_MIPLINEAR:
            pt.magFilter = 9728, pt.minFilter = 9987;
            break;
          case Qt.b.NEAREST_NEAREST:
            pt.magFilter = 9728, pt.minFilter = 9728;
            break;
          case Qt.b.NEAREST_LINEAR_MIPNEAREST:
            pt.magFilter = 9728, pt.minFilter = 9985;
            break;
          case Qt.b.LINEAR_NEAREST_MIPNEAREST:
            pt.magFilter = 9729, pt.minFilter = 9984;
            break;
          case Qt.b.LINEAR_NEAREST_MIPLINEAR:
            pt.magFilter = 9729, pt.minFilter = 9986;
            break;
          case Qt.b.NEAREST_NEAREST_MIPLINEAR:
            pt.magFilter = 9728, pt.minFilter = 9986;
            break;
          case Qt.b.LINEAR_LINEAR_MIPLINEAR:
            pt.magFilter = 9729, pt.minFilter = 9987;
            break;
          case Qt.b.LINEAR_LINEAR_MIPNEAREST:
            pt.magFilter = 9729, pt.minFilter = 9985;
            break;
          case Qt.b.NEAREST_NEAREST_MIPNEAREST:
            pt.magFilter = 9728, pt.minFilter = 9984
        }
        return pt
      }
      _getGLTFTextureWrapMode(tt) {
        switch (tt) {
          case Qt.b.WRAP_ADDRESSMODE:
            return 10497;
          case Qt.b.CLAMP_ADDRESSMODE:
            return 33071;
          case Qt.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return Rt.Tools.Error(`Unsupported Texture Wrap Mode ${tt}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(tt, pt, ht) {
        const Lt = {
            diffuseColor: tt._albedoColor,
            specularColor: tt._reflectivityColor,
            glossiness: tt._microSurface
          },
          Rt = tt._albedoTexture,
          At = tt._reflectivityTexture,
          bt = tt._useMicroSurfaceFromReflectivityMapAlpha;
        if (At && !bt) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((Rt || At) && ht) {
          this._exporter._materialNeedsUVsSet.add(tt);
          const ht = this._exportTextureSampler(Rt || At),
            bt = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(Rt, At, Lt),
            Ut = this._exporter._textures;
          if (bt.baseColorTextureData) {
            const tt = await this._exportImageAsync(`baseColor${Ut.length}`, bt.baseColorTextureData);
            pt.baseColorTexture = this._exportTextureInfo(tt, ht, Rt?.coordinatesIndex)
          }
          if (bt.metallicRoughnessTextureData) {
            const tt = await this._exportImageAsync(`metallicRoughness${Ut.length}`, bt.metallicRoughnessTextureData);
            pt.metallicRoughnessTexture = this._exportTextureInfo(tt, ht, At?.coordinatesIndex)
          }
          return bt
        }
        return this._convertSpecularGlossinessToMetallicRoughness(Lt)
      }
      async exportPBRMaterialAsync(tt, pt) {
        const ht = {},
          Lt = {
            name: tt.name
          },
          Rt = tt.isMetallicWorkflow();
        if (Rt) {
          const pt = tt._albedoColor,
            Lt = tt.alpha;
          pt && (ht.baseColorFactor = [pt.r, pt.g, pt.b, Lt])
        }
        const At = Rt ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(tt._albedoColor, tt._metallic, tt._roughness, tt._albedoTexture, tt._metallicTexture, tt._metallicTexture, tt, ht, pt) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(tt, ht, pt);
        await this._setMetallicRoughnessPbrMaterialAsync(At, tt, Lt, ht, pt), await this._finishMaterialAsync(Lt, tt);
        const bt = this._exporter._materials;
        return bt.push(Lt), bt.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(tt, pt, ht, Lt, At) {
        if (lh(ht, pt), tt.baseColor.equalsWithEpsilon(Bh, Ih) && ot.WithinEpsilon(pt.alpha, 1, Ih) || (Lt.baseColorFactor = [tt.baseColor.r, tt.baseColor.g, tt.baseColor.b, pt.alpha]), null != tt.metallic && 1 !== tt.metallic && (Lt.metallicFactor = tt.metallic), null != tt.roughness && 1 !== tt.roughness && (Lt.roughnessFactor = tt.roughness), null == pt.backFaceCulling || pt.backFaceCulling || (pt._twoSidedLighting || Rt.Tools.Warn(pt.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), ht.doubleSided = !0), At) {
          const tt = [],
            Rt = pt instanceof Bp ? pt._bumpTexture : pt.geometryNormalTexture;
          Rt && tt.push(this.exportTextureAsync(Rt).then((tt => {
            tt && (ht.normalTexture = tt, 1 !== Rt.level && (ht.normalTexture.scale = Rt.level))
          })));
          const At = pt instanceof Bp ? pt._ambientTexture : pt.ambientOcclusionTexture;
          At && tt.push(new Promise((async tt => {
            if (pt instanceof th && Lt.metallicRoughnessTexture) {
              const pt = this._exportTextureSampler(At),
                ht = this._exporter._textures[Lt.metallicRoughnessTexture.index].source,
                Rt = this._exportTextureInfo(ht, pt, At.coordinatesIndex);
              return this._textureMap.set(At.uniqueId, Rt), this._exporter._extensionsPostExportTextures("exporter", Rt, At), tt(Rt)
            }
            return tt(await this.exportTextureAsync(At))
          })).then((async tt => {
            if (tt) {
              const Lt = {
                index: tt.index,
                texCoord: tt.texCoord,
                extensions: tt.extensions
              };
              ht.occlusionTexture = Lt, Lt.strength = pt instanceof Bp ? pt._ambientTextureStrength : pt.ambientOcclusionTexture.level
            }
          })));
          const bt = pt instanceof Bp ? pt._emissiveTexture : pt.emissionColorTexture;
          bt && tt.push(this.exportTextureAsync(bt).then((tt => {
            tt && (ht.emissiveTexture = tt)
          }))), tt.length > 0 && (this._exporter._materialNeedsUVsSet.add(pt), await Promise.all(tt))
        }
        const bt = pt instanceof Bp ? pt._emissiveColor : pt.emissionColor;
        bt.equalsWithEpsilon(Dh, Ih) || (ht.emissiveFactor = bt.bUt()), ht.pbrMetallicRoughness = Lt
      }
      async exportOpenPBRMaterialAsync(tt, pt) {
        const ht = {},
          Lt = {
            name: tt.name
          },
          Rt = tt.baseColor,
          At = tt.geometryOpacity;
        Rt && (ht.baseColorFactor = [Rt.r, Rt.g, Rt.b, At]);
        const bt = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(tt.baseColor, tt.baseMetalness, tt.specularRoughness, tt.baseColorTexture, tt.baseMetalnessTexture, tt.specularRoughnessTexture, tt, ht, pt);
        await this._setMetallicRoughnessPbrMaterialAsync(bt, tt, Lt, ht, pt), await this._finishMaterialAsync(Lt, tt);
        const Ut = this._exporter._materials;
        return Ut.push(Lt), Ut.length - 1
      }
      async exportTextureAsync(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = this._textureMap.get(pt ?? tt.uniqueId);
        if (ht) return ht;
        const Lt = this._exportTextureSampler(tt),
          Rt = await this._exportTextureImageAsync(tt);
        return ht = this._exportTextureInfo(Rt, Lt, tt.coordinatesIndex), this._textureMap.set(pt ?? tt.uniqueId, ht), this._exporter._extensionsPostExportTextures("exporter", ht, tt), ht
      }
      async _exportTextureImageAsync(tt) {
        const pt = tt.mimeType ?? "none",
          ht = this._internalTextureToImage,
          Lt = tt.getInternalTexture().uniqueId;
        ht[Lt] = ht[Lt] || {};
        let At = ht[Lt][pt];
        return void 0 === At && (At = (async () => {
          const ht = await oh(tt);
          if (ht && Mh(ht.mimeType) && ("none" === pt || ht.mimeType === pt)) return await this._exportImageAsync(tt.name, new Blob([ht.data], {
            type: ht.mimeType
          }));
          let Lt = "image/png";
          "none" !== pt && (Mh(pt) ? Lt = pt : (Lt = "image/png", Rt.Tools.Warn(`Unsupported media type: ${pt}. Exporting texture as PNG.`)));
          const At = tt.getSize(),
            bt = await (0, It.e)(tt),
            Ut = await (0, Dt.EncodeImageAsync)(bt, At.width, At.height, Lt);
          return await this._exportImageAsync(tt.name, Ut)
        })(), ht[Lt][pt] = At), await At
      }
      async _exportImageAsync(tt, pt) {
        const ht = this._exporter._images;
        let Lt;
        if (this._exporter._shouldUseGlb) {
          Lt = {
            name: tt,
            mimeType: pt.type,
            bufferView: void 0
          };
          const ht = await pt.arrayBuffer(),
            Rt = this._exporter._bufferManager.createBufferView(new Uint8Array(ht));
          this._exporter._bufferManager.setBufferView(Lt, Rt)
        } else {
          const At = tt.replace(/\.\/|\/|\.\\|\\/g, "_"),
            bt = function(tt) {
              switch (tt) {
                case "image/jpeg":
                  return ".jpg";
                case "image/png":
                  return ".png";
                case "image/webp":
                  return ".webp";
                case "image/avif":
                  return ".avif";
                case "image/ktx2":
                  return ".ktx2"
              }
            }(pt.type);
          let Ut = At + bt;
          ht.some((tt => tt.uri === Ut)) && (Ut = `${At}_${Rt.Tools.RandomId()}${bt}`), Lt = {
            name: tt,
            uri: Ut
          }, this._exporter._imageData[Ut] = pt
        }
        return ht.push(Lt), ht.length - 1
      }
      _exportTextureInfo(tt, pt, ht) {
        const Lt = this._exporter._textures;
        let Rt = Lt.findIndex((ht => ht.sampler == pt && ht.source === tt)); - 1 === Rt && (Rt = Lt.length, Lt.push({
          source: tt,
          sampler: pt
        }));
        const At = {
          index: Rt
        };
        return ht && (At.texCoord = ht), At
      }
      _exportTextureSampler(tt) {
        const pt = this._getTextureSampler(tt),
          ht = this._exporter._samplers,
          Lt = ht.findIndex((tt => tt.minFilter === pt.minFilter && tt.magFilter === pt.magFilter && tt.wrapS === pt.wrapS && tt.wrapT === pt.wrapT));
        return -1 !== Lt ? Lt : (ht.push(pt), ht.length - 1)
      }
    }
    var Wh = ht(44897),
      uh = ht(45036);
    (0, uh.e)();
    var Ph = ht(41232);
    const gh = Lt.Matrix.Compose(new Lt.ar(-1, 1, 1), Lt.Quaternion.Identity(), Lt.ar.Zero());

    function Fh(tt, pt) {
      if (!(tt instanceof mt.e)) return !1;
      if (pt) {
        if (!tt.getWorldMatrix().equalsWithEpsilon(Lt.Matrix.IdentityReadOnly, Ph.d)) return !1
      } else {
        if (!tt.getWorldMatrix().multiplyToRef(gh, Lt.TmpVectors.Matrix[0]).equalsWithEpsilon(Lt.Matrix.IdentityReadOnly, Ph.d)) return !1
      }
      return !(tt instanceof Tt.d && tt.geometry)
    }
    const nh = Lt.ar.ZeroReadOnly,
      vh = Lt.Quaternion.Identity(),
      Zh = Lt.ar.OneReadOnly,
      yh = new Lt.ar(-1, 1, 1);

    function Nh(tt, pt) {
      const {
        byteOffset: ht,
        byteStride: Lt,
        type: Rt,
        normalized: At
      } = tt, bt = tt.getSize(), Ut = pt.reduce(((tt, pt) => pt.getTotalVertices() > tt ? pt.getTotalVertices() : tt), -Number.MAX_VALUE);
      return {
        byteOffset: ht,
        byteStride: Lt,
        componentCount: bt,
        type: Rt,
        count: Ut * bt,
        normalized: At,
        totalVertices: Ut,
        kind: tt.getKind()
      }
    }

    function wh(tt) {
      switch (tt) {
        case "MAT2":
        case "VEC4":
          return 4;
        case "MAT3":
          return 9;
        case "MAT4":
          return 16;
        case "SCALAR":
          return 1;
        case "VEC2":
          return 2;
        case "VEC3":
          return 3
      }
    }

    function xh(tt) {
      switch (tt) {
        case kt.g.PositionKind:
        case kt.g.NormalKind:
        case kt.g.TangentKind:
        case kt.g.ColorKind:
        case kt.g.MatricesIndicesKind:
        case kt.g.MatricesIndicesExtraKind:
        case kt.g.MatricesWeightsKind:
        case kt.g.MatricesWeightsExtraKind:
        case kt.g.UVKind:
        case kt.g.UV2Kind:
        case kt.g.UV3Kind:
        case kt.g.UV4Kind:
        case kt.g.UV5Kind:
        case kt.g.UV6Kind:
          return !0
      }
      return !1
    }

    function Hh(tt) {
      const pt = Math.sqrt(tt.x * tt.x + tt.y * tt.y + tt.z * tt.z);
      pt > 0 && (tt.x /= pt, tt.y /= pt, tt.z /= pt)
    }

    function Vh(tt) {
      return tt.x *= -1, tt
    }

    function ch(tt) {
      if (tt.x * tt.x + tt.y * tt.y > .5) {
        const pt = Math.abs(tt.x),
          ht = Math.abs(tt.y);
        if (pt > ht) {
          const ht = Math.sign(tt.x);
          tt.x = pt, tt.y *= -ht, tt.z *= -ht, tt.w *= ht
        } else {
          const pt = Math.sign(tt.y);
          tt.x *= -pt, tt.y = ht, tt.z *= pt, tt.w *= -pt
        }
      } else {
        const pt = Math.abs(tt.z),
          ht = Math.abs(tt.w);
        if (pt > ht) {
          const ht = Math.sign(tt.z);
          tt.x *= -ht, tt.y *= ht, tt.z = pt, tt.w *= -ht
        } else {
          const pt = Math.sign(tt.w);
          tt.x *= pt, tt.y *= -pt, tt.z *= -pt, tt.w = ht
        }
      }
      return tt
    }

    function zh(tt) {
      tt.MLt(-tt.z, tt.w, tt.x, -tt.y)
    }

    function ah(tt, pt) {
      const ht = Lt.ar.FromArrayToRef(pt.translation || [0, 0, 0], 0, Lt.TmpVectors.ar[0]),
        Rt = Lt.Quaternion.FromArrayToRef(pt.rotation || [0, 0, 0, 1], 0, Lt.TmpVectors.Quaternion[0]),
        At = Lt.Matrix.ComposeToRef(Zh, Rt, ht, Lt.TmpVectors.Matrix[0]),
        bt = Lt.ar.FromArrayToRef(tt.translation || [0, 0, 0], 0, Lt.TmpVectors.ar[2]),
        Ut = Lt.Quaternion.FromArrayToRef(tt.rotation || [0, 0, 0, 1], 0, Lt.TmpVectors.Quaternion[1]),
        Gt = Lt.Matrix.ComposeToRef(Zh, Ut, bt, Lt.TmpVectors.Matrix[1]);
      At.multiplyToRef(Gt, Gt), Gt.decompose(void 0, Rt, ht), ht.equalsWithEpsilon(nh, Ph.d) ? delete pt.translation : pt.translation = ht.bUt(), Rt.equalsWithEpsilon(vh, Ph.d) ? delete pt.rotation : pt.rotation = Rt.bUt(), pt.scale && delete pt.scale
    }

    function Eh(tt, pt) {
      if (!(pt instanceof mt.e)) return !1;
      if (!(1 === pt.getChildren().length && 0 === tt.getChildren().length && tt.parent === pt)) return !1;
      const ht = tt.bJ(),
        Lt = tt instanceof uh.i && !ht.useRightHandedSystem ? yh : Zh;
      return !!pt.sm.equalsWithEpsilon(Lt, Ph.d) || (jt.c.Warn(`Cannot collapse node ${tt.name} into parent node ${pt.name} with modified scaling.`), !1)
    }

    function Sh(tt) {
      if (tt instanceof Array) {
        const pt = new Float32Array(tt);
        return new Uint8Array(pt.buffer, pt.byteOffset, pt.byteLength)
      }
      return ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt)
    }

    function Jh(tt, pt) {
      for (const [ht, Lt] of Object.entries(tt)) {
        const Rt = pt[ht];
        (Array.isArray(Lt) && Array.isArray(Rt) && tL(Lt, Rt) || Lt === Rt) && delete tt[ht]
      }
      return tt
    }

    function tL(tt, pt) {
      return tt.length === pt.length && tt.every(((tt, ht) => tt === pt[ht]))
    }
    const pL = new Map([
      [Int8Array, (tt, pt, ht) => tt.setInt8(pt, ht)],
      [Uint8Array, (tt, pt, ht) => tt.setUint8(pt, ht)],
      [Uint8ClampedArray, (tt, pt, ht) => tt.setUint8(pt, ht)],
      [Int16Array, (tt, pt, ht) => tt.setInt16(pt, ht, !0)],
      [Uint16Array, (tt, pt, ht) => tt.setUint16(pt, ht, !0)],
      [Int32Array, (tt, pt, ht) => tt.setInt32(pt, ht, !0)],
      [Uint32Array, (tt, pt, ht) => tt.setUint32(pt, ht, !0)],
      [Float32Array, (tt, pt, ht) => tt.setFloat32(pt, ht, !0)],
      [Float64Array, (tt, pt, ht) => tt.setFloat64(pt, ht, !0)]
    ]);
    class hL {
      writeTypedArray(tt) {
        this._checkGrowBuffer(tt.byteLength);
        const pt = pL.get(tt.constructor);
        for (let ht = 0; ht < tt.length; ht++) pt(this._dataView, this._byteOffset, tt[ht]), this._byteOffset += tt.BYTES_PER_ELEMENT
      }
      constructor(tt) {
        this._data = new Uint8Array(tt), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(tt) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, tt), this._byteOffset++
      }
      writeInt8(tt) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, tt), this._byteOffset++
      }
      writeInt16(tt) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, tt, !0), this._byteOffset += 2
      }
      writeUInt16(tt) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, tt, !0), this._byteOffset += 2
      }
      writeInt32(tt) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, tt, !0), this._byteOffset += 4
      }
      writeUInt32(tt) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, tt, !0), this._byteOffset += 4
      }
      writeFloat32(tt) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, tt, !0), this._byteOffset += 4
      }
      writeFloat64(tt) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, tt, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(tt) {
        const pt = this.byteOffset + tt;
        if (pt > this._data.byteLength) {
          const tt = new Uint8Array(2 * pt);
          tt.set(this._data), this._data = tt, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function LL(tt) {
      return tt % 4 === 0 ? 4 : tt % 2 === 0 ? 2 : 1
    }
    class RL {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(tt) {
        let pt = 0;
        this._bufferViewToData.forEach((tt => {
          pt += tt.byteLength
        }));
        const ht = new hL(pt),
          Lt = Array.from(this._bufferViewToData.keys()).sort(((tt, pt) => LL(pt.byteLength) - LL(tt.byteLength)));
        for (const Rt of Lt) {
          Rt.byteOffset = ht.byteOffset, tt.push(Rt);
          const pt = tt.length - 1,
            Lt = this.getPropertiesWithBufferView(Rt);
          for (const tt of Lt) tt.bufferView = pt;
          ht.writeTypedArray(this._bufferViewToData.get(Rt)), this._bufferViewToData.delete(Rt)
        }
        return ht.getOutputData()
      }
      createBufferView(tt, pt) {
        const ht = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: tt.byteLength,
          byteStride: pt
        };
        return this._bufferViewToData.set(ht, tt), ht
      }
      createAccessor(tt, pt, ht, Lt, Rt, At, bt) {
        this._verifyBufferView(tt);
        const Ut = {
          bufferView: void 0,
          componentType: ht,
          count: Lt,
          type: pt,
          min: At?.min,
          max: At?.max,
          normalized: bt,
          byteOffset: Rt
        };
        return this.setBufferView(Ut, tt), this._accessorToBufferView.set(Ut, tt), Ut
      }
      setBufferView(tt, pt) {
        this._verifyBufferView(pt);
        this.getPropertiesWithBufferView(pt).push(tt)
      }
      removeBufferView(tt) {
        const pt = this.getPropertiesWithBufferView(tt);
        for (const ht of pt) void 0 !== ht.bufferView && delete ht.bufferView;
        this._bufferViewToData.delete(tt), this._bufferViewToProperties.delete(tt), this._accessorToBufferView.forEach(((pt, ht) => {
          pt === tt && (void 0 !== ht.byteOffset && delete ht.byteOffset, this._accessorToBufferView.delete(ht))
        }))
      }
      getBufferView(tt) {
        const pt = this._accessorToBufferView.get(tt);
        return this._verifyBufferView(pt), pt
      }
      getPropertiesWithBufferView(tt) {
        return this._verifyBufferView(tt), this._bufferViewToProperties.set(tt, this._bufferViewToProperties.get(tt) ?? []), this._bufferViewToProperties.get(tt)
      }
      getData(tt) {
        return this._verifyBufferView(tt), this._bufferViewToData.get(tt)
      }
      _verifyBufferView(tt) {
        if (void 0 === tt || !this._bufferViewToData.has(tt)) throw new Error(`BufferView ${tt} not found in BufferManager.`)
      }
    }
    var AL = ht(45044);
    (0, AL.g)();
    var bL = ht(45291);
    (0, bL.f)();
    var UL = ht(45088),
      GL = ht(45890);
    (0, GL.e)();
    let eL = (() => {
      var tt;
      let pt, ht, Lt = [],
        Rt = [],
        At = [],
        bt = [];
      return tt = class {
        get influence() {
          return this._influence
        }
        set influence(tt) {
          if (this._influence === tt) return;
          const pt = this._influence;
          this._influence = tt, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === pt || 0 === tt)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(tt) {
          this._animationPropertiesOverride = tt
        }
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = tt, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new hh.c, this._onDataLayoutChanged = new hh.c, this.id = (0, Mt.l)(this, Lt, void 0), this.morphTargetManager = ((0, Mt.l)(this, Rt), (0, Mt.l)(this, At, null)), this._animationPropertiesOverride = ((0, Mt.l)(this, bt), null), this.id = tt, this.morphTargetManager = Ut, this._scene = ht || ft.d.LastCreatedScene, this.influence = pt, this._scene && (this._uniqueId = this._scene.getUniqueId())
        }
        get uniqueId() {
          return this._uniqueId
        }
        get hasPositions() {
          return !!this._positions
        }
        get hasNormals() {
          return !!this._normals
        }
        get hasTangents() {
          return !!this._tangents
        }
        get hasUVs() {
          return !!this._uvs
        }
        get hasUV2s() {
          return !!this._uv2s
        }
        get hasColors() {
          return !!this._colors
        }
        get vertexCount() {
          return this._positions ? this._positions.length / 3 : this._normals ? this._normals.length / 3 : this._tangents ? this._tangents.length / 3 : this._uvs ? this._uvs.length / 2 : this._uv2s ? this._uv2s.length / 2 : this._colors ? this._colors.length / 4 : 0
        }
        Skt(tt) {
          const pt = this.hasPositions;
          this._positions = tt, pt !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(tt) {
          const pt = this.hasNormals;
          this._normals = tt, pt !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(tt) {
          const pt = this.hasTangents;
          this._tangents = tt, pt !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(tt) {
          const pt = this.hasUVs;
          this._uvs = tt, pt !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(tt) {
          const pt = this.hasUV2s;
          this._uv2s = tt, pt !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(tt) {
          const pt = this.hasColors;
          this._colors = tt, pt !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const pt = Dp.d.Clone((() => new tt(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return pt._positions = this._positions, pt._normals = this._normals, pt._tangents = this._tangents, pt._uvs = this._uvs, pt._uv2s = this._uv2s, pt._colors = this._colors, pt
        }
        serialize() {
          const tt = {};
          return tt.name = this.name, tt.influence = this.influence, null != this.id && (tt.id = this.id), tt.uniqueId = this.uniqueId, tt.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (tt.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (tt.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (tt.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (tt.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (tt.colors = Array.prototype.slice.call(this.getColors())), Dp.d.AppendSerializedAnimations(this, tt), tt
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(pt, ht) {
          let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const Rt = new tt(pt.name, pt.influence, ht, Lt);
          if (Rt.Skt(pt.positions), null != pt.id && (Rt.id = pt.id), pt.normals && Rt.setNormals(pt.normals), pt.tangents && Rt.setTangents(pt.tangents), pt.uvs && Rt.setUVs(pt.uvs), pt.uv2s && Rt.setUV2s(pt.uv2s), pt.colors && Rt.setColors(pt.colors), pt.animations) {
            for (let tt = 0; tt < pt.animations.length; tt++) {
              const ht = pt.animations[tt],
                Lt = (0, wp.d)("BABYLON.Animation");
              Lt && Rt.animations.push(Lt.Parse(ht))
            }
            pt.autoAnimate && ht && ht.beginAnimation(Rt, pt.autoAnimateFrom, pt.autoAnimateTo, pt.autoAnimateLoop, pt.autoAnimateSpeed || 1)
          }
          return Rt
        }
        static FromMesh(pt, ht, Lt) {
          ht || (ht = pt.name);
          const Rt = new tt(ht, Lt, pt.bJ(), pt.morphTargetManager);
          return Rt.Skt(pt.getVerticesData(vt.l.PositionKind)), pt.isVerticesDataPresent(vt.l.NormalKind) && Rt.setNormals(pt.getVerticesData(vt.l.NormalKind)), pt.isVerticesDataPresent(vt.l.TangentKind) && Rt.setTangents(pt.getVerticesData(vt.l.TangentKind)), pt.isVerticesDataPresent(vt.l.UVKind) && Rt.setUVs(pt.getVerticesData(vt.l.UVKind)), pt.isVerticesDataPresent(vt.l.UV2Kind) && Rt.setUV2s(pt.getVerticesData(vt.l.UV2Kind)), pt.isVerticesDataPresent(vt.l.ColorKind) && Rt.setColors(pt.getVerticesData(vt.l.ColorKind)), Rt
        }
      }, (() => {
        const Ut = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [(0, Ct.I)()], ht = [(0, Ct.I)()], (0, Mt.h)(null, null, pt, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: tt => "id" in tt,
            get: tt => tt.id,
            set: (tt, pt) => {
              tt.id = pt
            }
          },
          metadata: Ut
        }, Lt, Rt), (0, Mt.h)(null, null, ht, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: tt => "morphTargetManager" in tt,
            get: tt => tt.morphTargetManager,
            set: (tt, pt) => {
              tt.morphTargetManager = pt
            }
          },
          metadata: Ut
        }, At, bt), Ut && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ut
        })
      })(), tt
    })();
    var kL, mL = ht(45972),
      TL = ht(45084);
    ! function(tt) {
      tt[tt.INTANGENT = 0] = "INTANGENT", tt[tt.OUTTANGENT = 1] = "OUTTANGENT"
    }(kL || (kL = {}));
    class OL {
      static _IsTransformable(tt) {
        return tt && (tt instanceof mt.e || tt instanceof AL.c || tt instanceof TL.d)
      }
      static _CreateNodeAnimation(tt, pt, ht, Lt, At) {
        if (this._IsTransformable(tt)) {
          const bt = [],
            Ut = [],
            Gt = pt.getKeys(),
            et = OL._CalculateMinMaxKeyFrames(Gt),
            kt = OL._DeduceInterpolation(Gt, ht, Lt),
            mt = kt.interpolationType,
            Tt = kt.shouldBakeAnimation;
          if (Tt ? OL._CreateBakedAnimation(tt, pt, ht, et.min, et.max, pt.framePerSecond, At, bt, Ut, et, Lt) : "LINEAR" === mt || "STEP" === mt ? OL._CreateLinearOrStepAnimation(tt, pt, ht, bt, Ut, Lt) : "CUBICSPLINE" === mt ? OL._CreateCubicSplineAnimation(tt, pt, ht, bt, Ut, Lt) : OL._CreateBakedAnimation(tt, pt, ht, et.min, et.max, pt.framePerSecond, At, bt, Ut, et, Lt), bt.length && Ut.length) {
            return {
              inputs: bt,
              outputs: Ut,
              samplerInterpolation: mt,
              inputsMin: Tt ? et.min : Rt.Tools.FloatRound(et.min / pt.framePerSecond),
              inputsMax: Tt ? et.max : Rt.Tools.FloatRound(et.max / pt.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(tt) {
        let pt = null,
          ht = "VEC3",
          Lt = !1;
        const At = tt.targetProperty.split(".");
        switch (At[0]) {
          case "sm":
            pt = "scale";
            break;
          case "position":
            pt = "translation";
            break;
          case "rotation":
            ht = "VEC4", pt = "rotation";
            break;
          case "rotationQuaternion":
            ht = "VEC4", Lt = !0, pt = "rotation";
            break;
          case "influence":
            ht = "SCALAR", pt = "weights";
            break;
          default:
            Rt.Tools.Error(`Unsupported animatable property ${At[0]}`)
        }
        return pt ? {
          animationChannelTargetPath: pt,
          dataAccessorType: ht,
          useQuaternion: Lt
        } : (Rt.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        let mt;
        if (OL._IsTransformable(tt) && tt.animations)
          for (const Tt of tt.animations) {
            if (kt && !kt(Tt)) continue;
            const Rt = OL._DeduceAnimationInfo(Tt);
            Rt && (mt = {
              name: Tt.name,
              samplers: [],
              channels: []
            }, OL._AddAnimation(`${Tt.name}`, Tt.hasRunningRuntimeAnimations ? pt : mt, tt, Tt, Rt.dataAccessorType, Rt.animationChannelTargetPath, Lt, At, bt, Ut, Rt.useQuaternion, Gt, et), mt.samplers.length && mt.channels.length && ht.push(mt))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        let mt;
        if (tt instanceof mL.d) {
          const Rt = tt.morphTargetManager;
          if (Rt)
            for (let Tt = 0; Tt < Rt.numTargets; ++Tt) {
              const Ot = Rt.getTarget(Tt);
              for (const rt of Ot.animations) {
                if (kt && !kt(rt)) continue;
                const Ot = new GL.b(`${rt.name}`, "influence", rt.framePerSecond, rt.dataType, rt.Jh, rt.enableBlending),
                  ft = [],
                  Kt = rt.getKeys();
                for (let tt = 0; tt < Kt.length; ++tt) {
                  const pt = Kt[tt];
                  for (let tt = 0; tt < Rt.numTargets; ++tt) tt == Tt ? ft.push(pt) : ft.push({
                    frame: pt.frame,
                    value: 0
                  })
                }
                Ot.setKeys(ft, !0);
                const it = OL._DeduceAnimationInfo(Ot);
                it && (mt = {
                  name: Ot.name,
                  samplers: [],
                  channels: []
                }, OL._AddAnimation(rt.name, rt.hasRunningRuntimeAnimations ? pt : mt, tt, Ot, it.dataAccessorType, it.animationChannelTargetPath, Lt, At, bt, Ut, it.useQuaternion, Gt, et, Rt.numTargets), mt.samplers.length && mt.channels.length && ht.push(mt))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        let kt;
        if (tt.animationGroups) {
          const mt = tt.animationGroups;
          for (const Tt of mt) {
            const mt = new Map,
              Ot = new Map,
              rt = new Set,
              ft = Tt.to - Tt.from;
            kt = {
              name: Tt.name,
              channels: [],
              samplers: []
            };
            for (let pt = 0; pt < Tt.targetedAnimations.length; ++pt) {
              const et = Tt.targetedAnimations[pt],
                ft = et.target,
                Kt = et.animation;
              if (Gt && !Gt(Kt)) continue;
              const it = Ut.has(ft);
              if (this._IsTransformable(ft) || 1 === ft.length && this._IsTransformable(ft[0])) {
                const tt = OL._DeduceAnimationInfo(et.animation);
                if (tt) {
                  const pt = this._IsTransformable(ft) ? ft : this._IsTransformable(ft[0]) ? ft[0] : null;
                  pt && OL._AddAnimation(`${Kt.name}`, kt, pt, Kt, tt.dataAccessorType, tt.animationChannelTargetPath, ht, Lt, Rt, At, tt.useQuaternion, bt, it)
                }
              } else if (ft instanceof eL || 1 === ft.length && ft[0] instanceof eL) {
                if (OL._DeduceAnimationInfo(et.animation)) {
                  const pt = ft instanceof eL ? ft : ft[0];
                  if (pt) {
                    const ht = tt.morphTargetManagers.find((tt => {
                      for (let ht = 0; ht < tt.numTargets; ++ht)
                        if (tt.getTarget(ht) === pt) return !0;
                      return !1
                    }));
                    if (ht) {
                      const Lt = tt.meshes.find((tt => tt.morphTargetManager === ht));
                      Lt && (mt.has(Lt) || mt.set(Lt, new Map), mt.get(Lt)?.set(pt, Kt), rt.add(Lt), Ot.set(Lt, Kt))
                    }
                  }
                }
              }
            }
            rt.forEach((tt => {
              const pt = tt.morphTargetManager;
              let Ut = null;
              const Gt = [],
                et = Ot.get(tt).getKeys(),
                rt = et.length;
              for (let ht = 0; ht < rt; ++ht)
                for (let Lt = 0; Lt < pt.numTargets; ++Lt) {
                  const Rt = pt.getTarget(Lt),
                    At = mt.get(tt);
                  if (At) {
                    const pt = At.get(Rt);
                    pt ? (Ut || (Ut = new GL.b(`${Tt.name}_${tt.name}_MorphWeightAnimation`, "influence", pt.framePerSecond, GL.b.ANIMATIONTYPE_FLOAT, pt.Jh, pt.enableBlending)), Gt.push(pt.getKeys()[ht])) : Gt.push({
                      frame: Tt.from + ft / rt * ht,
                      value: Rt.influence,
                      inTangent: et[0].inTangent ? 0 : void 0,
                      outTangent: et[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Ut.setKeys(Gt, !0);
              const Kt = OL._DeduceAnimationInfo(Ut);
              Kt && OL._AddAnimation(`${Tt.name}_${tt.name}_MorphWeightAnimation`, kt, tt, Ut, Kt.dataAccessorType, Kt.animationChannelTargetPath, ht, Lt, Rt, At, Kt.useQuaternion, bt, !1, pt?.numTargets)
            })), kt.channels.length && kt.samplers.length && (et?.set(Tt, pt.length), pt.push(kt))
          }
        }
      }
      static _AddAnimation(tt, pt, ht, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt) {
        const ft = OL._CreateNodeAnimation(ht, Rt, bt, mt, Tt);
        let Kt, it, qt, ot, It, Qt;
        if (ft) {
          if (rt) {
            let tt, pt = 0;
            const ht = [];
            for (; ft.inputs.length > 0;) tt = ft.inputs.shift(), pt % rt == 0 && ht.push(tt), pt++;
            ft.inputs = ht
          }
          const tt = Ut.get(ht),
            Rt = new Float32Array(ft.inputs);
          Kt = Gt.createBufferView(Rt), it = Gt.createAccessor(Kt, "SCALAR", 5126, ft.inputs.length, void 0, {
            min: [ft.inputsMin],
            max: [ft.inputsMax]
          }), kt.push(it), qt = kt.length - 1;
          const et = new Lt.Quaternion,
            mt = new Lt.ar,
            Tt = new Lt.ar,
            Yt = ht instanceof AL.c,
            Bt = wh(At),
            Dt = new Float32Array(ft.outputs.length * Bt);
          ft.outputs.forEach((function(tt, pt) {
            let ht = tt;
            switch (bt) {
              case "translation":
                Ot && (Lt.ar.FromArrayToRef(tt, 0, Tt), Vh(Tt), Tt.toArray(ht));
                break;
              case "rotation":
                4 === tt.length ? Lt.Quaternion.FromArrayToRef(tt, 0, et) : (ht = new Array(4), Lt.ar.FromArrayToRef(tt, 0, mt), Lt.Quaternion.FromEulerVectorToRef(mt, et)), Ot && (ch(et), Yt && zh(et)), et.toArray(ht)
            }
            Dt.set(ht, pt * Bt)
          })), Kt = Gt.createBufferView(Dt), it = Gt.createAccessor(Kt, At, 5126, ft.outputs.length), kt.push(it), ot = kt.length - 1, It = {
            interpolation: ft.samplerInterpolation,
            input: qt,
            output: ot
          }, pt.samplers.push(It), Qt = {
            sampler: pt.samplers.length - 1,
            target: {
              node: tt,
              path: bt
            }
          }, pt.channels.push(Qt)
        }
      }
      static _CreateBakedAnimation(tt, pt, ht, At, bt, Ut, Gt, et, kt, mt, Tt) {
        let Ot;
        const rt = Lt.Quaternion.Identity();
        let ft, Kt, it, qt, ot, It = null,
          Qt = null;
        mt.min = Rt.Tools.FloatRound(At / Ut);
        const Yt = pt.getKeys();
        for (let Lt = 0, Bt = Yt.length; Lt < Bt; ++Lt) {
          if (Kt = Yt[Lt], Lt + 1 < Bt)
            if (it = Yt[Lt + 1], Kt.value.equals && Kt.value.equals(it.value) || Kt.value === it.value) {
              if (0 !== Lt) continue;
              ot = Kt.frame
            } else ot = it.frame;
          else {
            if (qt = Yt[Lt - 1], Kt.value.equals && Kt.value.equals(qt.value) || Kt.value === qt.value) continue;
            ot = bt
          }
          if (ot)
            for (let Lt = Kt.frame; Lt <= ot; Lt += Gt) {
              if (ft = Rt.Tools.FloatRound(Lt / Ut), ft === It) continue;
              It = ft, Qt = ft;
              const At = {
                key: 0,
                repeatCount: 0,
                Jh: pt.Jh
              };
              Ot = pt._interpolate(Lt, At), OL._SetInterpolatedValue(tt, Ot, ft, pt, ht, rt, et, kt, Tt)
            }
        }
        Qt && (mt.max = Qt)
      }
      static _ConvertFactorToVector3OrQuaternion(tt, pt, ht, At, bt) {
        const Ut = OL._GetBasePositionRotationOrScale(pt, At, bt),
          Gt = ht.targetProperty.split("."),
          et = Gt ? Gt[1] : "",
          kt = bt ? Lt.Quaternion.FromArray(Ut).normalize() : Lt.ar.FromArray(Ut);
        switch (et) {
          case "x":
          case "y":
          case "z":
            kt[et] = tt;
            break;
          case "w":
            kt.w = tt;
            break;
          default:
            Rt.Tools.Error(`glTFAnimation: Unsupported component name "${et}"!`)
        }
        return kt
      }
      static _SetInterpolatedValue(tt, pt, ht, Rt, At, bt, Ut, Gt, et) {
        let kt;
        Ut.push(ht), "weights" !== At ? (Rt.dataType === GL.b.ANIMATIONTYPE_FLOAT && (pt = this._ConvertFactorToVector3OrQuaternion(pt, tt, Rt, At, et)), "rotation" === At ? (et ? bt = pt : (kt = pt, Lt.Quaternion.RotationYawPitchRollToRef(kt.y, kt.x, kt.z, bt)), Gt.push(bt.bUt())) : (kt = pt, Gt.push(kt.bUt()))) : Gt.push([pt])
      }
      static _CreateLinearOrStepAnimation(tt, pt, ht, Lt, Rt, At) {
        for (const bt of pt.getKeys()) Lt.push(bt.frame / pt.framePerSecond), OL._AddKeyframeValue(bt, pt, Rt, ht, tt, At)
      }
      static _CreateCubicSplineAnimation(tt, pt, ht, Lt, Rt, At) {
        pt.getKeys().forEach((function(bt) {
          Lt.push(bt.frame / pt.framePerSecond), OL._AddSplineTangent(kL.INTANGENT, Rt, ht, "CUBICSPLINE", bt, At), OL._AddKeyframeValue(bt, pt, Rt, ht, tt, At), OL._AddSplineTangent(kL.OUTTANGENT, Rt, ht, "CUBICSPLINE", bt, At)
        }))
      }
      static _GetBasePositionRotationOrScale(tt, pt, ht) {
        let Rt;
        if ("rotation" === pt)
          if (ht) {
            Rt = (tt.rotationQuaternion ?? Lt.Quaternion.Identity()).bUt()
          } else {
            Rt = (tt.rotation ?? Lt.ar.Zero()).bUt()
          }
        else if ("translation" === pt) {
          Rt = (tt.position ?? Lt.ar.Zero()).bUt()
        } else {
          Rt = (tt.sm ?? Lt.ar.One()).bUt()
        }
        return Rt
      }
      static _AddKeyframeValue(tt, pt, ht, At, bt, Ut) {
        let Gt;
        const et = pt.dataType;
        if (et === GL.b.ANIMATIONTYPE_VECTOR3) {
          let pt = tt.value.bUt();
          if ("rotation" === At) {
            const tt = Lt.ar.FromArray(pt);
            pt = Lt.Quaternion.RotationYawPitchRoll(tt.y, tt.x, tt.z).bUt()
          }
          ht.push(pt)
        } else if (et === GL.b.ANIMATIONTYPE_FLOAT) {
          if ("weights" === At) ht.push([tt.value]);
          else if (Gt = this._ConvertFactorToVector3OrQuaternion(tt.value, bt, pt, At, Ut), Gt) {
            if ("rotation" === At) {
              const tt = Ut ? Gt : Lt.Quaternion.RotationYawPitchRoll(Gt.y, Gt.x, Gt.z).normalize();
              ht.push(tt.bUt())
            }
            ht.push(Gt.bUt())
          }
        } else et === GL.b.ANIMATIONTYPE_QUATERNION ? ht.push(tt.value.normalize().bUt()) : Rt.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(tt, pt, ht) {
        let Lt, Rt, At = !1;
        if ("rotation" === pt && !ht) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let bt = 0, Ut = tt.length; bt < Ut; ++bt)
          if (Rt = tt[bt], Rt.inTangent || Rt.outTangent)
            if (Lt) {
              if ("CUBICSPLINE" !== Lt) {
                Lt = "LINEAR", At = !0;
                break
              }
            } else Lt = "CUBICSPLINE";
        else if (Lt) {
          if ("CUBICSPLINE" === Lt || Rt.interpolation && 1 === Rt.interpolation && "STEP" !== Lt) {
            Lt = "LINEAR", At = !0;
            break
          }
        } else Lt = Rt.interpolation && 1 === Rt.interpolation ? "STEP" : "LINEAR";
        return Lt || (Lt = "LINEAR"), {
          interpolationType: Lt,
          shouldBakeAnimation: At
        }
      }
      static _AddSplineTangent(tt, pt, ht, Rt, At, bt) {
        let Ut;
        const Gt = tt === kL.INTANGENT ? At.inTangent : At.outTangent;
        if ("CUBICSPLINE" === Rt) {
          if ("rotation" === ht)
            if (Gt)
              if (bt) Ut = Gt.bUt();
              else {
                const tt = Gt;
                Ut = Lt.Quaternion.RotationYawPitchRoll(tt.y, tt.x, tt.z).bUt()
              }
          else Ut = [0, 0, 0, 0];
          else Ut = "weights" === ht ? Gt ? [Gt] : [0] : Gt ? Gt.bUt() : [0, 0, 0];
          pt.push(Ut)
        }
      }
      static _CalculateMinMaxKeyFrames(tt) {
        let pt = 1 / 0,
          ht = -1 / 0;
        return tt.forEach((function(tt) {
          pt = Math.min(pt, tt.frame), ht = Math.max(ht, tt.frame)
        })), {
          min: pt,
          max: ht
        }
      }
    }

    function rL(tt, pt, ht, At, bt, Ut) {
      const Gt = {
          attributes: {},
          influence: tt.influence,
          name: tt.name
        },
        et = pt.geometry;
      if (!et) return Rt.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), Gt;
      const mt = Ut ? -1 : 1,
        Tt = Lt.ar.Zero();
      let Ot, rt;
      if (tt.hasPositions) {
        const At = tt.getPositions(),
          Ut = et.getVerticesData(kt.g.PositionKind);
        if (Ut) {
          const tt = new Float32Array(Ut.length),
            pt = [1 / 0, 1 / 0, 1 / 0],
            Rt = [-1 / 0, -1 / 0, -1 / 0];
          rt = Ut.length / 3, Ot = 0;
          for (let ht = Ot; ht < rt; ++ht) {
            const bt = Lt.ar.FromArray(Ut, 3 * ht);
            Lt.ar.FromArray(At, 3 * ht).subtractToRef(bt, Tt), Tt.x *= mt, pt[0] = Math.min(pt[0], Tt.x), Rt[0] = Math.max(Rt[0], Tt.x), pt[1] = Math.min(pt[1], Tt.y), Rt[1] = Math.max(Rt[1], Tt.y), pt[2] = Math.min(pt[2], Tt.z), Rt[2] = Math.max(Rt[2], Tt.z), tt[3 * ht] = Tt.x, tt[3 * ht + 1] = Tt.y, tt[3 * ht + 2] = Tt.z
          }
          const et = ht.createBufferView(tt, 12),
            kt = ht.createAccessor(et, "VEC3", 5126, At.length / 3, 0, {
              min: pt,
              max: Rt
            });
          bt.push(kt), Gt.attributes.POSITION = bt.length - 1
        } else Rt.Tools.Warn(`Morph target positions for mesh ${pt.name} were not exported. Mesh does not have position vertex data`)
      }
      if (tt.hasNormals) {
        const At = tt.getNormals(),
          Ut = et.getVerticesData(kt.g.NormalKind);
        if (Ut) {
          const tt = new Float32Array(Ut.length);
          rt = Ut.length / 3, Ot = 0;
          for (let ht = Ot; ht < rt; ++ht) {
            const pt = Lt.ar.FromArray(Ut, 3 * ht).normalize();
            Lt.ar.FromArray(At, 3 * ht).normalize().subtractToRef(pt, Tt), tt[3 * ht] = Tt.x * mt, tt[3 * ht + 1] = Tt.y, tt[3 * ht + 2] = Tt.z
          }
          const pt = ht.createBufferView(tt, 12),
            Rt = ht.createAccessor(pt, "VEC3", 5126, At.length / 3, 0);
          bt.push(Rt), Gt.attributes.NORMAL = bt.length - 1
        } else Rt.Tools.Warn(`Morph target normals for mesh ${pt.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (tt.hasTangents) {
        const At = tt.getTangents(),
          Ut = et.getVerticesData(kt.g.TangentKind);
        if (Ut) {
          rt = Ut.length / 4;
          const tt = new Float32Array(3 * rt);
          Ot = 0;
          for (let ht = Ot; ht < rt; ++ht) {
            const pt = Lt.ar.FromArray(Ut, 4 * ht);
            Hh(pt);
            const Rt = Lt.ar.FromArray(At, 3 * ht);
            Hh(Rt), Rt.subtractToRef(pt, Tt), tt[3 * ht] = Tt.x * mt, tt[3 * ht + 1] = Tt.y, tt[3 * ht + 2] = Tt.z
          }
          const pt = ht.createBufferView(tt, 12),
            Rt = ht.createAccessor(pt, "VEC3", 5126, rt, 0);
          bt.push(Rt), Gt.attributes.TANGENT = bt.length - 1
        } else Rt.Tools.Warn(`Morph target tangents for mesh ${pt.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (tt.hasColors) {
        const At = tt.getColors(),
          Ut = et.getVerticesData(kt.g.ColorKind),
          mt = et.getVertexBuffer(kt.g.ColorKind);
        if (Ut && mt) {
          const tt = mt.getSize();
          rt = Ut.length / tt;
          const pt = new Float32Array(rt * tt);
          Ot = 0;
          for (let ht = Ot; ht < rt; ++ht)
            if (3 === tt) {
              const Rt = Lt.ar.FromArray(Ut, ht * tt);
              Lt.ar.FromArray(At, ht * tt).subtractToRef(Rt, Tt), pt[3 * ht] = Tt.x, pt[3 * ht + 1] = Tt.y, pt[3 * ht + 2] = Tt.z
            } else if (4 === tt) {
            const Rt = new Lt.Vector4,
              bt = Lt.Vector4.FromArray(Ut, ht * tt);
            Lt.Vector4.FromArray(At, ht * tt).subtractToRef(bt, Rt), pt[4 * ht] = Rt.x, pt[4 * ht + 1] = Rt.y, pt[4 * ht + 2] = Rt.z, pt[4 * ht + 3] = Rt.w
          } else Rt.Tools.Warn(`Unsupported number of components for color attribute: ${tt}`);
          const et = ht.createBufferView(pt, 4 * tt),
            kt = ht.createAccessor(et, 3 === tt ? "VEC3" : "VEC4", 5126, rt, 0);
          bt.push(kt), Gt.attributes.COLOR_0 = bt.length - 1
        } else Rt.Tools.Warn(`Morph target colors for mesh ${pt.name} were not exported. Mesh does not have colors vertex data`)
      }
      return Gt
    }
    var fL = ht(57743);
    class KL {}
    KL.DEFAULT_COLOR = Ht.c.White(), KL.DEFAULT_WIDTH_ATTENUATED = 1, KL.DEFAULT_WIDTH = .1;
    var iL = ht(45888);
    class qL {
      constructor(tt) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = tt
      }
      moveTo(tt, pt) {
        this._currentPath = new iL.l(tt, pt), this._tempPaths.push(this._currentPath)
      }
      lineTo(tt, pt) {
        this._currentPath.addLineTo(tt, pt)
      }
      quadraticCurveTo(tt, pt, ht, Lt) {
        this._currentPath.addQuadraticCurveTo(tt, pt, ht, Lt, this._resolution)
      }
      bezierCurveTo(tt, pt, ht, Lt, Rt, At) {
        this._currentPath.addBezierCurveTo(tt, pt, ht, Lt, Rt, At, this._resolution)
      }
      extractHoles() {
        for (const tt of this._tempPaths) tt.area() > 0 ? this._holes.push(tt) : this._paths.push(tt);
        if (!this._paths.length && this._holes.length) {
          const tt = this._holes;
          this._holes = this._paths, this._paths = tt
        }
        this._tempPaths.length = 0
      }
      get paths() {
        return this._paths
      }
      get holes() {
        return this._holes
      }
    }

    function oL(tt, pt, ht, Lt, Rt, At) {
      const bt = At.glyphs[tt] || At.glyphs["?"];
      if (!bt) return null;
      const Ut = new qL(Rt);
      if (bt.o) {
        const tt = bt.o.split(" ");
        for (let Rt = 0, At = tt.length; Rt < At;) {
          switch (tt[Rt++]) {
            case "m": {
              const At = parseInt(tt[Rt++]) * pt + ht,
                bt = parseInt(tt[Rt++]) * pt + Lt;
              Ut.moveTo(At, bt);
              break
            }
            case "l": {
              const At = parseInt(tt[Rt++]) * pt + ht,
                bt = parseInt(tt[Rt++]) * pt + Lt;
              Ut.lineTo(At, bt);
              break
            }
            case "q": {
              const At = parseInt(tt[Rt++]) * pt + ht,
                bt = parseInt(tt[Rt++]) * pt + Lt,
                Gt = parseInt(tt[Rt++]) * pt + ht,
                et = parseInt(tt[Rt++]) * pt + Lt;
              Ut.quadraticCurveTo(Gt, et, At, bt);
              break
            }
            case "b": {
              const At = parseInt(tt[Rt++]) * pt + ht,
                bt = parseInt(tt[Rt++]) * pt + Lt,
                Gt = parseInt(tt[Rt++]) * pt + ht,
                et = parseInt(tt[Rt++]) * pt + Lt,
                kt = parseInt(tt[Rt++]) * pt + ht,
                mt = parseInt(tt[Rt++]) * pt + Lt;
              Ut.bezierCurveTo(Gt, et, kt, mt, At, bt);
              break
            }
          }
        }
      }
      return Ut.extractHoles(), {
        offsetX: bt.ha * pt,
        shapePath: Ut
      }
    }

    function IL(tt, pt, ht, Lt) {
      const Rt = Array.from(tt),
        At = pt / Lt.resolution,
        bt = (Lt.boundingBox.yMax - Lt.boundingBox.yMin + Lt.underlineThickness) * At,
        Ut = [];
      let Gt = 0,
        et = 0;
      for (let kt = 0; kt < Rt.length; kt++) {
        const tt = Rt[kt];
        if ("\n" === tt) Gt = 0, et -= bt;
        else {
          const pt = oL(tt, At, Gt, et, ht, Lt);
          pt && (Gt += pt.offsetX, Ut.push(pt.shapePath))
        }
      }
      return Ut
    }
    class QL {
      static ConvertPoints(tt, pt) {
        if (tt.length && Array.isArray(tt) && "number" === typeof tt[0]) return [tt];
        if (tt.length && Array.isArray(tt[0]) && "number" === typeof tt[0][0]) return tt;
        if (tt.length && !Array.isArray(tt[0]) && tt[0] instanceof nt.s) {
          const pt = [];
          for (let ht = 0; ht < tt.length; ht++) {
            const Lt = tt[ht];
            pt.push(Lt.x, Lt.y, Lt.z)
          }
          return [pt]
        }
        if (tt.length > 0 && Array.isArray(tt[0]) && tt[0].length > 0 && tt[0][0] instanceof nt.s) {
          const pt = [],
            ht = tt;
          for (const tt of ht) pt.push(tt.flatMap((tt => [tt.x, tt.y, tt.z])));
          return pt
        }
        if (tt instanceof Float32Array) {
          if (pt?.floatArrayStride) {
            const ht = [],
              Lt = 3 * pt.floatArrayStride;
            for (let pt = 0; pt < tt.length; pt += Lt) {
              const Rt = new Array(Lt);
              for (let ht = 0; ht < Lt; ht++) Rt[ht] = tt[pt + ht];
              ht.push(Rt)
            }
            return ht
          }
          return [Array.from(tt)]
        }
        if (tt.length && tt[0] instanceof Float32Array) {
          const pt = [];
          for (const ht of tt) pt.push(Array.from(ht));
          return pt
        }
        return []
      }
      static OmitZeroLengthPredicate(tt, pt, ht) {
        const Lt = [];
        return pt.subtract(tt).lengthSquared() > 0 && Lt.push([tt, pt]), ht.subtract(pt).lengthSquared() > 0 && Lt.push([pt, ht]), tt.subtract(ht).lengthSquared() > 0 && Lt.push([ht, tt]), 0 === Lt.length ? null : Lt
      }
      static OmitDuplicatesPredicate(tt, pt, ht, Lt) {
        const Rt = [];
        return QL._SearchInPoints(tt, pt, Lt) || Rt.push([tt, pt]), QL._SearchInPoints(pt, ht, Lt) || Rt.push([pt, ht]), QL._SearchInPoints(ht, tt, Lt) || Rt.push([ht, tt]), 0 === Rt.length ? null : Rt
      }
      static _SearchInPoints(tt, pt, ht) {
        for (const Lt of ht)
          for (let ht = 0; ht < Lt.length; ht++)
            if (Lt[ht]?.equals(tt) && (Lt[ht + 1]?.equals(pt) || Lt[ht - 1]?.equals(pt))) return !0;
        return !1
      }
      static MeshesToLines(tt, pt) {
        const ht = [];
        for (let Lt = 0; Lt < tt.length; Lt++) {
          const Rt = tt[Lt],
            At = Rt.getVerticesData(vt.l.PositionKind),
            bt = Rt.UUt();
          if (At && bt)
            for (let tt = 0, Ut = 0; tt < bt.length; tt++) {
              const Gt = 3 * bt[Ut++],
                et = 3 * bt[Ut++],
                kt = 3 * bt[Ut++],
                mt = new nt.s(At[Gt], At[Gt + 1], At[Gt + 2]),
                Tt = new nt.s(At[et], At[et + 1], At[et + 2]),
                Ot = new nt.s(At[kt], At[kt + 1], At[kt + 2]);
              if (pt) {
                const Ut = pt(mt, Tt, Ot, ht, tt, Gt, Rt, Lt, At, bt);
                if (Ut)
                  for (const tt of Ut) ht.push(tt)
              } else ht.push([mt, Tt], [Tt, Ot], [Ot, mt])
            }
        }
        return ht
      }
      static ToVector3Array(tt) {
        if (Array.isArray(tt[0])) {
          const pt = [],
            ht = tt;
          for (const tt of ht) {
            const ht = [];
            for (let pt = 0; pt < tt.length; pt += 3) ht.push(new nt.s(tt[pt], tt[pt + 1], tt[pt + 2]));
            pt.push(ht)
          }
          return pt
        }
        const pt = tt,
          ht = [];
        for (let Lt = 0; Lt < pt.length; Lt += 3) ht.push(new nt.s(pt[Lt], pt[Lt + 1], pt[Lt + 2]));
        return ht
      }
      static ToNumberArray(tt) {
        return tt.flatMap((tt => [tt.x, tt.y, tt.z]))
      }
      static GetPointsCountInfo(tt) {
        const pt = new Array(tt.length);
        let ht = 0;
        for (let Lt = tt.length; Lt--;) pt[Lt] = tt[Lt].length / 3, ht += pt[Lt];
        return {
          total: ht,
          counts: pt
        }
      }
      static GetLineLength(tt) {
        if (0 === tt.length) return 0;
        let pt;
        pt = "number" === typeof tt[0] ? QL.ToVector3Array(tt) : tt;
        const ht = nt.n.ar[0];
        let Lt = 0;
        for (let Rt = 0; Rt < pt.length - 1; Rt++) {
          const tt = pt[Rt];
          Lt += pt[Rt + 1].subtractToRef(tt, ht).length()
        }
        return Lt
      }
      static GetLineLengthArray(tt, pt) {
        const ht = pt ? new Float32Array(pt, 0, tt.length / 3) : new Float32Array(tt.length / 3);
        let Lt = 0;
        for (let Rt = 0, At = tt.length / 3 - 1; Rt < At; Rt++) {
          let pt = tt[3 * Rt + 0],
            At = tt[3 * Rt + 1],
            bt = tt[3 * Rt + 2];
          pt -= tt[3 * Rt + 3], At -= tt[3 * Rt + 4], bt -= tt[3 * Rt + 5];
          Lt += Math.sqrt(pt * pt + At * At + bt * bt), ht[Rt + 1] = Lt
        }
        return ht
      }
      static SegmentizeSegmentByCount(tt, pt, ht) {
        const Lt = [],
          Rt = pt.subtract(tt),
          At = nt.n.ar[0];
        At.Eht(ht);
        const bt = nt.n.ar[1];
        Rt.divideToRef(At, bt);
        let Ut = tt.clone();
        Lt.push(Ut);
        for (let Gt = 0; Gt < ht; Gt++) Ut = Ut.clone(), Lt.push(Ut.addInPlace(bt));
        return Lt
      }
      static SegmentizeLineBySegmentLength(tt, pt) {
        const ht = tt[0] instanceof nt.s ? QL.GetLineSegments(tt) : "number" === typeof tt[0] ? QL.GetLineSegments(QL.ToVector3Array(tt)) : tt,
          Lt = [];
        for (const Rt of ht)
          if (Rt.length > pt) {
            const tt = QL.SegmentizeSegmentByCount(Rt.point1, Rt.point2, Math.ceil(Rt.length / pt));
            for (const pt of tt) Lt.push(pt)
          } else Lt.push(Rt.point1), Lt.push(Rt.point2);
        return Lt
      }
      static SegmentizeLineBySegmentCount(tt, pt) {
        const ht = "number" === typeof tt[0] ? QL.ToVector3Array(tt) : tt,
          Lt = QL.GetLineLength(ht) / pt;
        return QL.SegmentizeLineBySegmentLength(ht, Lt)
      }
      static GetLineSegments(tt) {
        const pt = [];
        for (let ht = 0; ht < tt.length - 1; ht++) {
          const Lt = tt[ht],
            Rt = tt[ht + 1],
            At = Rt.subtract(Lt).length();
          pt.push({
            point1: Lt,
            point2: Rt,
            length: At
          })
        }
        return pt
      }
      static GetMinMaxSegmentLength(tt) {
        const pt = QL.GetLineSegments(tt).sort((tt => tt.length));
        return {
          min: pt[0].length,
          max: pt[pt.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Rt = pt * ht;
        let At = 0,
          bt = 0;
        const Ut = tt.length;
        for (let et = 0; et < Ut; et++) {
          if (Rt <= At + tt[et].length) {
            bt = et;
            break
          }
          At += tt[et].length
        }
        const Gt = (Rt - At) / tt[bt].length;
        return tt[bt].point2.subtractToRef(tt[bt].point1, nt.n.ar[0]), nt.n.ar[0].scaleToRef(Gt, nt.n.ar[1]), Lt || nt.n.ar[1].addInPlace(tt[bt].point1), nt.n.ar[1].clone()
      }
      static GetCircleLinePoints(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / pt;
        const At = [];
        for (let bt = 0; bt <= pt; bt++) At.push(new nt.s(Math.cos(bt * Rt) * tt, Math.sin(bt * Rt) * Lt, ht));
        return At
      }
      static GetBezierLinePoints(tt, pt, ht, Lt) {
        return iL.i.CreateQuadraticBezier(tt, pt, ht, Lt).getPoints().flatMap((tt => [tt.x, tt.y, tt.z]))
      }
      static GetArrowCap(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [tt.clone(), tt.add(pt.multiplyByFloats(ht, ht, ht))],
          widths: [Lt, Rt, At, bt]
        }
      }
      static GetPointsFromText(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const bt = [],
          Ut = IL(tt, pt, ht, Lt);
        for (const Gt of Ut) {
          for (const tt of Gt.paths) {
            const pt = [],
              ht = tt.getPoints();
            for (const tt of ht) pt.push(tt.x, tt.y, Rt);
            bt.push(pt)
          }
          if (At)
            for (const tt of Gt.holes) {
              const pt = [],
                ht = tt.getPoints();
              for (const tt of ht) pt.push(tt.x, tt.y, Rt);
              bt.push(pt)
            }
        }
        return bt
      }
      static Color3toRGBAUint8(tt) {
        const pt = new Uint8Array(4 * tt.length);
        for (let ht = 0, Lt = 0; ht < tt.length; ht++) pt[Lt++] = 255 * tt[ht].r, pt[Lt++] = 255 * tt[ht].g, pt[Lt++] = 255 * tt[ht].b, pt[Lt++] = 255;
        return pt
      }
      static CreateColorsTexture(tt, pt, ht, Lt) {
        const Rt = Lt.Vr().getCaps().maxTextureSize ?? 1,
          At = pt.length > Rt ? Rt : pt.length,
          bt = Math.ceil(pt.length / Rt);
        bt > 1 && (pt = [...pt, ...Array(At * bt - pt.length).fill(pt[0])]);
        const Ut = QL.Color3toRGBAUint8(pt),
          Gt = new Yt.d(Ut, At, bt, Th.e.TEXTUREFORMAT_RGBA, Lt, !1, !0, ht);
        return Gt.name = tt, Gt
      }
      static PrepareEmptyColorsTexture(tt) {
        if (!KL.EmptyColorsTexture) {
          const pt = new Uint8Array(4);
          KL.EmptyColorsTexture = new Yt.d(pt, 1, 1, Th.e.TEXTUREFORMAT_RGBA, tt, !1, !1, Yt.d.NEAREST_NEAREST), KL.EmptyColorsTexture.name = "grlEmptyColorsTexture", KL.EmptyColorsTexture.iJ.addOnce((() => {
            KL.EmptyColorsTexture = null
          }))
        }
        return KL.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        KL.EmptyColorsTexture?.dispose(), KL.EmptyColorsTexture = null
      }
      static BooleanToNumber(tt) {
        return tt ? 1 : 0
      }
    }
    class YL extends Zt.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class BL extends yt.d {
      isCompatible(tt) {
        return !0
      }
      constructor(tt, pt, ht) {
        ht = ht || {
          color: KL.DEFAULT_COLOR
        };
        const Lt = new YL;
        Lt.GREASED_LINE_HAS_COLOR = !!ht.color && !ht.useColors, Lt.GREASED_LINE_SIZE_ATTENUATION = ht.sizeAttenuation ?? !1, Lt.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === ht.colorDistributionType, Lt.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (pt ?? tt.bJ()).useRightHandedSystem, Lt.GREASED_LINE_CAMERA_FACING = ht.cameraFacing ?? !0, super(tt, BL.GREASED_LINE_MATERIAL_NAME, 200, Lt, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = ht?.forceGLSL || BL.ForceGLSL, this._scene = pt ?? tt.bJ(), this._engine = this._scene.Vr(), this._cameraFacing = ht.cameraFacing ?? !0, this.visibility = ht.visibility ?? 1, this.useDash = ht.useDash ?? !1, this.dashRatio = ht.dashRatio ?? .5, this.dashOffset = ht.dashOffset ?? 0, this.width = ht.width ? ht.width : ht.sizeAttenuation ? KL.DEFAULT_WIDTH_ATTENUATED : KL.DEFAULT_WIDTH, this._sizeAttenuation = ht.sizeAttenuation ?? !1, this.colorMode = ht.colorMode ?? 0, this._color = ht.color ?? null, this.useColors = ht.useColors ?? !1, this._colorsDistributionType = ht.colorDistributionType ?? 0, this.colorsSampling = ht.colorsSampling ?? Yt.d.NEAREST_NEAREST, this._colors = ht.colors ?? null, this.dashCount = ht.dashCount ?? 1, this.resolution = ht.resolution ?? new nt.p(this._engine.getRenderWidth(), this._engine.getRenderHeight()), ht.colorsTexture ? this.colorsTexture = ht.colorsTexture : this._colors ? this.colorsTexture = QL.CreateColorsTexture(`${tt.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? KL.DEFAULT_COLOR, QL.PrepareEmptyColorsTexture(this._scene)), this._engine.iJ.add((() => {
          QL.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(tt) {
        tt.push("grl_offsets"), tt.push("grl_widths"), tt.push("grl_colorPointers"), tt.push("grl_counters"), this._cameraFacing ? (tt.push("grl_previousAndSide"), tt.push("grl_nextAndCounters")) : tt.push("grl_slopes")
      }
      getSamplers(tt) {
        tt.push("grl_colors")
      }
      getActiveTextures(tt) {
        this.colorsTexture && tt.push(this.colorsTexture)
      }
      getUniforms() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const pt = [{
          name: "grl_singleColor",
          size: 3,
          type: "vec3"
        }, {
          name: "grl_textureSize",
          size: 2,
          type: "vec2"
        }, {
          name: "grl_dashOptions",
          size: 4,
          type: "vec4"
        }, {
          name: "grl_colorMode_visibility_colorsWidth_useColors",
          size: 4,
          type: "vec4"
        }];
        return this._cameraFacing && pt.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === tt && pt.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: pt,
          vertex: this._cameraFacing && this._isGLSL(tt) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(tt) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(tt) {
        if (this._cameraFacing) {
          tt.kLt("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || tt.kLt("viewProjection", this._scene.getTransformMatrix());
          const pt = nt.n.Vector4[0];
          pt.x = this._aspect, pt.y = this._resolution.x, pt.z = this._resolution.y, pt.w = this.width, tt.updateVector4("grl_aspect_resolution_lineWidth", pt)
        }
        const pt = nt.n.Vector4[0];
        pt.x = QL.BooleanToNumber(this.useDash), pt.y = this._dashArray, pt.z = this.dashOffset, pt.w = this.dashRatio, tt.updateVector4("grl_dashOptions", pt);
        const ht = nt.n.Vector4[1];
        ht.x = this.colorMode, ht.y = this.visibility, ht.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, ht.w = QL.BooleanToNumber(this.useColors), tt.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", ht), this._color && tt.updateColor3("grl_singleColor", this._color);
        const Lt = this.colorsTexture ?? KL.EmptyColorsTexture;
        tt.setTexture("grl_colors", Lt), tt.updateFloat2("grl_textureSize", Lt?.getSize().width ?? 1, Lt?.getSize().height ?? 1)
      }
      prepareDefines(tt, pt, ht) {
        tt.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, tt.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, tt.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, tt.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = pt.useRightHandedSystem, tt.GREASED_LINE_CAMERA_FACING = this._cameraFacing, tt.GREASED_LINE_USE_OFFSETS = !!ht.offsets
      }
      getClassName() {
        return BL.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(pt) ? function(tt, pt) {
          if ("vertex" === tt) {
            const tt = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return pt && (tt["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), tt
          }
          return "fragment" === tt ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(tt, this._cameraFacing) : function(tt, pt) {
          if ("vertex" === tt) {
            const tt = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return pt && (tt["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), tt
          }
          return "fragment" === tt ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(tt, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(tt) {
        this.setColors(tt)
      }
      setColors(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = this._colors?.length ?? 0;
        if (this._colors = tt, null !== tt && 0 !== tt.length) {
          if (!pt || ht)
            if (this.colorsTexture && Lt === tt.length && !ht) {
              const pt = QL.Color3toRGBAUint8(tt);
              this.colorsTexture.update(pt)
            } else this.colorsTexture?.dispose(), this.colorsTexture = QL.CreateColorsTexture(`${this._material.name}-colors-texture`, tt, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(tt) {
        this._dashCount = tt, this._dashArray = 1 / tt
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(tt) {
        this._sizeAttenuation = tt, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(tt) {
        this.setColor(tt)
      }
      setColor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== tt || null !== this._color && null === tt ? (this._color = tt, pt || this.markAllDefinesAsDirty()) : this._color = tt
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(tt) {
        this._colorsDistributionType = tt, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(tt) {
        this._aspect = tt.x / tt.y, this._resolution = tt
      }
      serialize() {
        const tt = super.serialize(),
          pt = {
            colorDistributionType: this._colorsDistributionType,
            colorsSampling: this.colorsSampling,
            colorMode: this.colorMode,
            dashCount: this._dashCount,
            dashOffset: this.dashOffset,
            dashRatio: this.dashRatio,
            resolution: this._resolution,
            sizeAttenuation: this._sizeAttenuation,
            useColors: this.useColors,
            useDash: this.useDash,
            visibility: this.visibility,
            width: this.width
          };
        return this._colors && (pt.colors = this._colors), this._color && (pt.color = this._color), tt.greasedLineMaterialOptions = pt, tt
      }
      parse(tt, pt, ht) {
        super.parse(tt, pt, ht);
        const Lt = tt.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), Lt.color && this.setColor(Lt.color, !0), Lt.colorDistributionType && (this.colorsDistributionType = Lt.colorDistributionType), Lt.colors && (this.colors = Lt.colors), Lt.colorsSampling && (this.colorsSampling = Lt.colorsSampling), Lt.colorMode && (this.colorMode = Lt.colorMode), Lt.useColors && (this.useColors = Lt.useColors), Lt.visibility && (this.visibility = Lt.visibility), Lt.useDash && (this.useDash = Lt.useDash), Lt.dashCount && (this.dashCount = Lt.dashCount), Lt.dashRatio && (this.dashRatio = Lt.dashRatio), Lt.dashOffset && (this.dashOffset = Lt.dashOffset), Lt.width && (this.width = Lt.width), Lt.sizeAttenuation && (this.sizeAttenuation = Lt.sizeAttenuation), Lt.resolution && (this.resolution = Lt.resolution), this.colors ? this.colorsTexture = QL.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, pt) : QL.PrepareEmptyColorsTexture(pt), this.markAllDefinesAsDirty()
      }
      copyTo(tt) {
        const pt = tt;
        pt.colorsTexture?.dispose(), this._colors && (pt.colorsTexture = QL.CreateColorsTexture(`${pt._material.name}-colors-texture`, this._colors, pt.colorsSampling, this._scene)), pt.setColor(this.color, !0), pt.colorsDistributionType = this.colorsDistributionType, pt.colorsSampling = this.colorsSampling, pt.colorMode = this.colorMode, pt.useColors = this.useColors, pt.visibility = this.visibility, pt.useDash = this.useDash, pt.dashCount = this.dashCount, pt.dashRatio = this.dashRatio, pt.dashOffset = this.dashOffset, pt.width = this.width, pt.sizeAttenuation = this.sizeAttenuation, pt.resolution = this.resolution, pt.markAllDefinesAsDirty()
      }
      _isGLSL(tt) {
        return 0 === tt || this._forceGLSL
      }
    }
    BL.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", BL.ForceGLSL = !1;
    var DL = ht(45242),
      ML = ht(45254),
      CL = ht(42956),
      jL = ht(45312),
      lL = ht(44684);
    class XL extends jL.o {
      constructor(tt, pt, Lt) {
        const Rt = pt.Vr(),
          At = Rt.isWebGPU && !(Lt.forceGLSL || XL.ForceGLSL),
          bt = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        pt.useRightHandedSystem && bt.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Ut = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        Lt.cameraFacing ? (bt.push("GREASED_LINE_CAMERA_FACING"), Ut.push("grl_previousAndSide", "grl_nextAndCounters")) : (Ut.push("grl_slopes"), Ut.push("grl_counters"));
        const Gt = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (At || Gt.push("world", "viewProjection", "view", "projection"), super(tt, pt, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: At ? ["Scene", "Mesh"] : void 0,
            attributes: Ut,
            uniforms: Gt,
            samplers: At ? [] : ["grlColors"],
            defines: bt,
            extraInitializationsAsync: async () => {
              At ? await Promise.all([ht.e(700).then((() => ht(69038))), ht.e(757).then((() => ht(69040)))]) : await Promise.all([ht.e(693).then((() => ht(69043))), ht.e(758).then((() => ht(69052)))])
            },
            shaderLanguage: At ? 1 : 0
          }), this._color = Ht.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, Lt = Lt || {
            color: KL.DEFAULT_COLOR
          }, this.visibility = Lt.visibility ?? 1, this.useDash = Lt.useDash ?? !1, this.dashRatio = Lt.dashRatio ?? .5, this.dashOffset = Lt.dashOffset ?? 0, this.dashCount = Lt.dashCount ?? 1, this.width = Lt.width ? Lt.width : Lt.sizeAttenuation && Lt.cameraFacing ? KL.DEFAULT_WIDTH_ATTENUATED : KL.DEFAULT_WIDTH, this.sizeAttenuation = Lt.sizeAttenuation ?? !1, this.color = Lt.color ?? Ht.c.White(), this.useColors = Lt.useColors ?? !1, this.colorsDistributionType = Lt.colorDistributionType ?? 0, this.colorsSampling = Lt.colorsSampling ?? Yt.d.NEAREST_NEAREST, this.colorMode = Lt.colorMode ?? 0, this._colors = Lt.colors ?? null, this._cameraFacing = Lt.cameraFacing ?? !0, this.resolution = Lt.resolution ?? new nt.p(Rt.getRenderWidth(), Rt.getRenderHeight()), Lt.colorsTexture ? this.colorsTexture = Lt.colorsTexture : this._colors ? this.colorsTexture = QL.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, pt) : (this._color = this._color ?? KL.DEFAULT_COLOR, this.colorsTexture = QL.PrepareEmptyColorsTexture(pt)), At) {
          const tt = new lL.b;
          tt.setParameters(), tt.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", tt)
        }
        Rt.iJ.add((() => {
          QL.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== KL.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new nt.p(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(tt) {
        this.setColors(tt)
      }
      setColors(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = this._colors?.length ?? 0;
        if (this._colors = tt, null !== tt && 0 !== tt.length) {
          if (!pt || ht)
            if (this._colorsTexture && Lt === tt.length && !ht) {
              const pt = QL.Color3toRGBAUint8(tt);
              this._colorsTexture.update(pt)
            } else this._colorsTexture && this._colorsTexture !== KL.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = QL.CreateColorsTexture(`${this.name}-colors-texture`, tt, this.colorsSampling, this.bJ())
        } else {
          this._colorsTexture && this._colorsTexture !== KL.EmptyColorsTexture && this._colorsTexture.dispose();
          const tt = this.bJ();
          tt && (this.colorsTexture = QL.PrepareEmptyColorsTexture(tt))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(tt) {
        this._colorsTexture = tt, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(tt) {
        this._width = tt, this.setFloat("grlWidth", tt)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(tt) {
        this._useColors = tt, this.setFloat("grlUseColors", QL.BooleanToNumber(tt))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(tt) {
        this._colorsSampling = tt
      }
      get visibility() {
        return this._visibility
      }
      set visibility(tt) {
        this._visibility = tt, this.setFloat("grlVisibility", tt)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(tt) {
        this._useDash = tt, this.setFloat("grlUseDash", QL.BooleanToNumber(tt))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(tt) {
        this._dashOffset = tt, this.setFloat("grlDashOffset", tt)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(tt) {
        this._dashRatio = tt, this.setFloat("grlDashRatio", tt)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(tt) {
        this._dashCount = tt, this._dashArray = 1 / tt, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(tt) {
        this._sizeAttenuation = tt, this.setFloat("grlSizeAttenuation", QL.BooleanToNumber(tt))
      }
      get color() {
        return this._color
      }
      set color(tt) {
        this.setColor(tt)
      }
      setColor(tt) {
        tt = tt ?? KL.DEFAULT_COLOR, this._color = tt, this.setColor3("grlColor", tt)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(tt) {
        this._colorsDistributionType = tt, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(tt) {
        this._colorMode = tt, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(tt) {
        this._resolution = tt, this.setVector2("grlResolution", tt), this.setFloat("grlAspect", tt.x / tt.y)
      }
      serialize() {
        const tt = super.serialize(),
          pt = {
            colorDistributionType: this._colorsDistributionType,
            colorsSampling: this._colorsSampling,
            colorMode: this._colorMode,
            color: this._color,
            dashCount: this._dashCount,
            dashOffset: this._dashOffset,
            dashRatio: this._dashRatio,
            resolution: this._resolution,
            sizeAttenuation: this._sizeAttenuation,
            useColors: this._useColors,
            useDash: this._useDash,
            visibility: this._visibility,
            width: this._width,
            cameraFacing: this._cameraFacing
          };
        return this._colors && (pt.colors = this._colors), tt.greasedLineMaterialOptions = pt, tt
      }
      parse(tt, pt, ht) {
        const Lt = tt.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), Lt.color && (this.color = Lt.color), Lt.colorDistributionType && (this.colorsDistributionType = Lt.colorDistributionType), Lt.colorsSampling && (this.colorsSampling = Lt.colorsSampling), Lt.colorMode && (this.colorMode = Lt.colorMode), Lt.useColors && (this.useColors = Lt.useColors), Lt.visibility && (this.visibility = Lt.visibility), Lt.useDash && (this.useDash = Lt.useDash), Lt.dashCount && (this.dashCount = Lt.dashCount), Lt.dashRatio && (this.dashRatio = Lt.dashRatio), Lt.dashOffset && (this.dashOffset = Lt.dashOffset), Lt.width && (this.width = Lt.width), Lt.sizeAttenuation && (this.sizeAttenuation = Lt.sizeAttenuation), Lt.resolution && (this.resolution = Lt.resolution), Lt.colors ? this.colorsTexture = QL.CreateColorsTexture(`${this.name}-colors-texture`, Lt.colors, this.colorsSampling, this.bJ()) : this.colorsTexture = QL.PrepareEmptyColorsTexture(pt), this._cameraFacing = Lt.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var sL, dL, WL;
    XL.ForceGLSL = !1,
      function(tt) {
        tt[tt.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", tt[tt.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(sL || (sL = {})),
      function(tt) {
        tt[tt.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", tt[tt.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", tt[tt.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(dL || (dL = {})),
      function(tt) {
        tt[tt.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", tt[tt.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", tt[tt.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", tt[tt.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", tt[tt.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(WL || (WL = {}));
    class uL extends DL.b {
      constructor(tt, pt, ht) {
        super(tt, pt, null, null, !1, !1), this.name = tt, this._options = ht, this._lazy = !1, this._updatable = !1, this._engine = pt.Vr(), this._lazy = ht.lazy ?? !1, this._updatable = ht.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = ht.colorPointers ?? [], this._widths = ht.widths ?? new Array(ht.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(tt) {
        let pt = 0;
        for (const Lt of this._points) pt += Lt.length;
        const ht = pt / 3 * 2 - this._widths.length;
        for (let Lt = 0; Lt < ht; Lt++) this._widths.push(tt)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.Sr && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(tt, pt) {
        for (const ht of tt) this._points.push(ht);
        this._lazy || this.setPoints(this._points, pt)
      }
      dispose(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(tt, pt)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(tt) {
        this._uvs = tt instanceof Float32Array ? tt : new Float32Array(tt), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(tt) {
        this.material instanceof XL && this.material.setDefine("GREASED_LINE_USE_OFFSETS", tt?.length > 0), this._offsets = tt, this._offsetsBuffer ? this._offsetsBuffer.update(tt) : this._createOffsetsBuffer(tt)
      }
      get widths() {
        return this._widths
      }
      set widths(tt) {
        this._widths = tt, this._lazy || this._widthsBuffer && this._widthsBuffer.update(tt)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(tt) {
        this._colorPointers = tt, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(tt)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof XL) return this.material;
        const tt = this.material?.pluginManager?.getPlugin(BL.GREASED_LINE_MATERIAL_NAME);
        return tt || void 0
      }
      get points() {
        const tt = [];
        return CL.b.DeepCopy(this._points, tt), tt
      }
      setPoints(tt, pt) {
        this._points = QL.ConvertPoints(tt, pt?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), pt?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, pt)
      }
      _initGreasedLine() {
        this._vertexPositions = [], this._indices = [], this._uvs = []
      }
      _createLineOptions() {
        return {
          points: this._points,
          colorPointers: this._colorPointers,
          lazy: this._lazy,
          updatable: this._updatable,
          uvs: this._uvs,
          widths: this._widths,
          ribbonOptions: this._options.ribbonOptions
        }
      }
      serialize(tt) {
        super.serialize(tt), tt.type = this.getClassName(), tt.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = new ML.b;
        return pt.positions = this._vertexPositions, pt.indices = this._indices, pt.uvs = this._uvs, tt && (pt.normals = [], ML.b.ComputeNormals(this._vertexPositions, this._indices, pt.normals)), pt.applyToMesh(this, this._options.updatable), pt
      }
      _createOffsetsBuffer(tt) {
        const pt = this._scene.Vr(),
          ht = new vt.b(pt, tt, this._updatable, 3);
        this.setVerticesBuffer(ht.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = ht
      }
    }
    class PL {
      constructor(tt, pt) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = tt, this.wasAddedByNoopNode = pt
      }
      getIndicesAccessor(tt, pt, ht, Lt, Rt) {
        return this._indicesAccessorMap.get(tt)?.get(pt)?.get(ht)?.get(Lt)?.get(Rt)
      }
      setIndicesAccessor(tt, pt, ht, Lt, Rt, At) {
        let bt = this._indicesAccessorMap.get(tt);
        bt || (bt = new Map, this._indicesAccessorMap.set(tt, bt));
        let Ut = bt.get(pt);
        Ut || (Ut = new Map, bt.set(pt, Ut));
        let Gt = Ut.get(ht);
        Gt || (Gt = new Map, Ut.set(ht, Gt));
        let et = Gt.get(Lt);
        et || (et = new Map, Gt.set(Lt, et)), et.set(Rt, At)
      }
      pushExportedNode(tt) {
        this._exportedNodes.has(tt) || this._exportedNodes.add(tt)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(tt) {
        return this._vertexBufferViewMap.get(tt)
      }
      setVertexBufferView(tt, pt) {
        this._vertexBufferViewMap.set(tt, pt)
      }
      setRemappedBufferView(tt, pt, ht) {
        this._remappedBufferView.set(tt, new Map), this._remappedBufferView.get(tt).set(pt, ht)
      }
      getRemappedBufferView(tt, pt) {
        return this._remappedBufferView.get(tt)?.get(pt)
      }
      getVertexAccessor(tt, pt, ht) {
        return this._vertexAccessorMap.get(tt)?.get(pt)?.get(ht)
      }
      setVertexAccessor(tt, pt, ht, Lt) {
        let Rt = this._vertexAccessorMap.get(tt);
        Rt || (Rt = new Map, this._vertexAccessorMap.set(tt, Rt));
        let At = Rt.get(pt);
        At || (At = new Map, Rt.set(pt, At)), At.set(ht, Lt)
      }
      hasVertexColorAlpha(tt) {
        return this._vertexMapColorAlpha.get(tt) || !1
      }
      setHasVertexColorAlpha(tt, pt) {
        return this._vertexMapColorAlpha.set(tt, pt)
      }
      getMesh(tt) {
        return this._meshMap.get(tt)
      }
      setMesh(tt, pt) {
        this._meshMap.set(tt, pt)
      }
      bindMorphDataToMesh(tt, pt) {
        const ht = this._meshMorphTargetMap.get(tt) || [];
        this._meshMorphTargetMap.set(tt, ht), -1 === ht.indexOf(pt) && ht.push(pt)
      }
      getMorphTargetsFromMesh(tt) {
        return this._meshMorphTargetMap.get(tt)
      }
    }
    class gL {
      _ApplyExtension(tt, pt, ht, Lt) {
        if (ht >= pt.length) return Promise.resolve(tt);
        const Rt = Lt(pt[ht], tt);
        return Rt ? Rt.then((async tt => tt ? await this._ApplyExtension(tt, pt, ht + 1, Lt) : null)) : this._ApplyExtension(tt, pt, ht + 1, Lt)
      }
      _ApplyExtensions(tt, pt) {
        const ht = [];
        for (const Lt of gL._ExtensionNames) ht.push(this._extensions[Lt]);
        return this._ApplyExtension(tt, ht, 0, pt)
      }
      _extensionsPostExportNodeAsync(tt, pt, ht, Lt, Rt) {
        return this._ApplyExtensions(pt, ((pt, At) => pt.postExportNodeAsync && pt.postExportNodeAsync(tt, At, ht, Lt, Rt, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(tt, pt, ht) {
        return this._ApplyExtensions(pt, ((pt, Lt) => pt.postExportMaterialAsync && pt.postExportMaterialAsync(tt, Lt, ht)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        return await Promise.all(gL._ExtensionNames.map((async Rt => {
          const At = this._extensions[Rt];
          if (At.postExportMaterialAdditionalTexturesAsync) {
            const Rt = await At.postExportMaterialAdditionalTexturesAsync(tt, pt, ht);
            Lt.push(...Rt)
          }
        }))), Lt
      }
      _extensionsPostExportTextures(tt, pt, ht) {
        for (const Lt of gL._ExtensionNames) {
          const Rt = this._extensions[Lt];
          Rt.postExportTexture && Rt.postExportTexture(tt, pt, ht)
        }
      }
      _extensionsPostExportMeshPrimitive(tt) {
        for (const pt of gL._ExtensionNames) {
          const ht = this._extensions[pt];
          ht.postExportMeshPrimitive && ht.postExportMeshPrimitive(tt, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const tt of gL._ExtensionNames) {
          const pt = this._extensions[tt];
          pt.preGenerateBinaryAsync && await pt.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(tt) {
        for (const pt of gL._ExtensionNames) {
          const ht = this._extensions[pt];
          ht.enabled && tt(ht)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((tt => {
          var pt, ht, Lt;
          tt.wasUsed && ((pt = this._glTF).extensionsUsed || (pt.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(tt.name) && this._glTF.extensionsUsed.push(tt.name), tt.required && ((ht = this._glTF).extensionsRequired || (ht.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(tt.name) && this._glTF.extensionsRequired.push(tt.name)), (Lt = this._glTF).extensions || (Lt.extensions = {}), tt.onExporting && tt.onExporting())
        }))
      }
      _loadExtensions() {
        for (const tt of gL._ExtensionNames) {
          const pt = gL._ExtensionFactories[tt](this);
          this._extensions[tt] = pt
        }
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ft.d.LastCreatedScene,
          pt = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${rt.c.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new dh(this), this._extensions = {}, this._bufferManager = new RL, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !tt) throw new Error("No scene available to export");
        this._babylonScene = tt, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: tt => tt?.yV?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...pt
        }, this._loadExtensions()
      }
      dispose() {
        for (const tt in this._extensions) {
          this._extensions[tt].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        gL.UnregisterExtension(tt) && Rt.Tools.Warn(`Extension with the name ${tt} already exists`), gL._ExtensionFactories[tt] = pt;
        const Lt = ht ?? 0;
        gL._ExtensionOrders[tt] = Lt;
        let At = gL._ExtensionNames.length;
        for (let Rt = 0; Rt < gL._ExtensionNames.length; Rt++) {
          const tt = gL._ExtensionNames[Rt];
          if (Lt < gL._ExtensionOrders[tt]) {
            At = Rt;
            break
          }
        }
        gL._ExtensionNames.splice(At, 0, tt)
      }
      static UnregisterExtension(tt) {
        if (!gL._ExtensionFactories[tt]) return !1;
        delete gL._ExtensionFactories[tt], delete gL._ExtensionOrders[tt];
        const pt = gL._ExtensionNames.indexOf(tt);
        return -1 !== pt && gL._ExtensionNames.splice(pt, 1), !0
      }
      _generateJSON(tt, pt, ht) {
        const Lt = {
          byteLength: tt
        };
        return Lt.byteLength && (this._glTF.buffers = [Lt]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.bK = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (Lt.uri = pt + ".bin"), ht ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(tt) {
        const pt = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const ht = this._generateJSON(pt.byteLength, tt, !0),
          Lt = new Blob([pt], {
            type: "application/octet-stream"
          }),
          Rt = tt + ".gltf",
          At = tt + ".bin",
          bt = new et;
        if (bt.files[Rt] = ht, bt.files[At] = Lt, this._imageData)
          for (const Ut in this._imageData) bt.files[Ut] = this._imageData[Ut];
        return bt
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(tt) {
        const pt = tt % 4;
        return 0 === pt ? pt : 4 - pt
      }
      async generateGLBAsync(tt) {
        this._shouldUseGlb = !0;
        const pt = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const ht = this._generateJSON(pt.byteLength),
          Lt = tt + ".glb";
        let Rt, At = ht.length;
        if ("undefined" !== typeof TextEncoder) {
          Rt = (new TextEncoder).encode(ht), At = Rt.length
        }
        const bt = this._getPadding(At),
          Ut = this._getPadding(pt.byteLength),
          Gt = 28 + At + bt + pt.byteLength + Ut,
          kt = new hL(Gt);
        if (kt.writeUInt32(1179937895), kt.writeUInt32(2), kt.writeUInt32(Gt), kt.writeUInt32(At + bt), kt.writeUInt32(1313821514), Rt) kt.writeTypedArray(Rt);
        else {
          const tt = "_".charCodeAt(0);
          for (let pt = 0; pt < At; ++pt) {
            const Lt = ht.charCodeAt(pt);
            Lt != ht.codePointAt(pt) ? kt.writeUInt8(tt) : kt.writeUInt8(Lt)
          }
        }
        for (let et = 0; et < bt; ++et) kt.writeUInt8(32);
        kt.writeUInt32(pt.byteLength + Ut), kt.writeUInt32(5130562), kt.writeTypedArray(pt);
        for (let et = 0; et < Ut; ++et) kt.writeUInt8(0);
        const mt = new et;
        return mt.files[Lt] = new Blob([kt.getOutputData()], {
          type: "application/octet-stream"
        }), mt
      }
      _setNodeTransformation(tt, pt, ht) {
        if (pt.getPivotPoint().equalsWithEpsilon(nh, Ph.d) || Rt.Tools.Warn("Pivot points are not supported in the glTF serializer"), !pt.position.equalsWithEpsilon(nh, Ph.d)) {
          const Rt = Lt.TmpVectors.ar[0].Jw(pt.position);
          ht && Vh(Rt), tt.translation = Rt.bUt()
        }
        pt.sm.equalsWithEpsilon(Zh, Ph.d) || (tt.scale = pt.sm.bUt());
        const At = pt.rotationQuaternion?.clone() || Lt.Quaternion.FromEulerAngles(pt.rotation.x, pt.rotation.y, pt.rotation.z);
        At.equalsWithEpsilon(vh, Ph.d) || (ht && ch(At), tt.rotation = At.normalize().bUt())
      }
      _setCameraTransformation(tt, pt, ht) {
        const Rt = Lt.TmpVectors.ar[0],
          At = Lt.TmpVectors.Quaternion[0],
          bt = pt.getWorldMatrix();
        if (pt.parent) {
          const tt = pt.parent.getWorldMatrix().invertToRef(Lt.TmpVectors.Matrix[0]);
          bt.multiplyToRef(tt, Lt.TmpVectors.Matrix[1]).decompose(void 0, At, Rt)
        } else bt.decompose(void 0, At, Rt);
        Rt.equalsWithEpsilon(nh, Ph.d) || (ht && Vh(Rt), tt.translation = Rt.bUt()), ht && ch(At), this._babylonScene.useRightHandedSystem || zh(At), At.equalsWithEpsilon(vh, Ph.d) || (tt.rotation = At.bUt())
      }
      _listAvailableCameras() {
        for (const tt of this._babylonScene.cameras) {
          const pt = {
            type: tt.mode === AL.c.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (tt.name && (pt.name = tt.name), "perspective" === pt.type) pt.perspective = {
            aspectRatio: tt.Vr().getAspectRatio(tt),
            yfov: tt.fovMode === AL.c.FOVMODE_VERTICAL_FIXED ? tt.fov : tt.fov * tt.Vr().getAspectRatio(tt),
            znear: tt.minZ,
            zfar: tt.maxZ
          };
          else if ("orthographic" === pt.type) {
            const ht = tt.orthoLeft && tt.orthoRight ? .5 * (tt.orthoRight - tt.orthoLeft) : .5 * tt.Vr().getRenderWidth(),
              Lt = tt.orthoBottom && tt.orthoTop ? .5 * (tt.orthoTop - tt.orthoBottom) : .5 * tt.Vr().getRenderHeight();
            pt.orthographic = {
              xmag: ht,
              ymag: Lt,
              znear: tt.minZ,
              zfar: tt.maxZ
            }
          }
          this._camerasMap.set(tt, pt)
        }
      }
      _exportAndAssignCameras() {
        const tt = Array.from(this._camerasMap.values());
        for (const pt of tt) {
          const tt = this._nodesCameraMap.get(pt);
          if (void 0 !== tt) {
            this._cameras.push(pt);
            for (const pt of tt) pt.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const tt of this._babylonScene.skeletons) {
          if (tt.bones.length <= 0) continue;
          const pt = {
            joints: []
          };
          this._skinMap.set(tt, pt)
        }
      }
      _exportAndAssignSkeletons(tt) {
        for (const ht of this._babylonScene.skeletons) {
          if (ht.bones.length <= 0) continue;
          const At = this._skinMap.get(ht);
          if (void 0 == At) continue;
          const bt = {};
          let Ut = -1;
          for (let tt = 0; tt < ht.bones.length; ++tt) {
            const pt = ht.bones[tt],
              Lt = pt.getIndex() ?? tt; - 1 !== Lt && (bt[Lt] = pt, Lt > Ut && (Ut = Lt))
          }
          const Gt = [];
          for (let ht = 0; ht <= Ut; ++ht) {
            const Ut = bt[ht],
              et = Ut.getTransformNode(),
              kt = et ? this._nodeMap.get(et) : void 0;
            if (void 0 === kt) {
              Rt.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            At.joints.push(kt);
            const mt = Ut.getAbsoluteInverseBindMatrix().clone();
            tt.has(et) && (pt = mt, gh.invertToRef(Lt.TmpVectors.Matrix[0]).multiplyToRef(pt, pt).multiplyToRef(gh, pt)), Gt.push(mt)
          }
          const et = this._nodesSkinMap.get(At);
          if (At.joints.length > 0 && void 0 !== et) {
            const tt = new Float32Array(16 * Gt.length);
            Gt.forEach(((pt, ht) => {
              tt.set(pt.m, 16 * ht)
            }));
            const pt = this._bufferManager.createBufferView(tt);
            this._accessors.push(this._bufferManager.createAccessor(pt, "MAT4", 5126, Gt.length)), At.inverseBindMatrices = this._accessors.length - 1, this._skins.push(At);
            const ht = this._skins.length - 1;
            for (const Lt of et) Lt.skin = ht
          }
        }
        var pt
      }
      async _exportSceneAsync() {
        const tt = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const pt = this._options.metadataSelector(this._babylonScene.metadata);
          pt && (tt.extras = pt)
        }
        const pt = new Array,
          ht = new Array,
          Lt = new Array,
          Rt = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let At;
        if (Rt && !this._options.includeCoordinateSystemConversionNodes)
          for (const et of this._babylonScene.animationGroups)
            for (const tt of et.targetedAnimations) {
              const pt = tt.target;
              pt instanceof mt.e && !pt.parent && (At ?? (At = new Set)).add(pt)
            }
        for (const et of this._babylonScene.rootNodes) {
          const tt = et.animations,
            bt = !!tt && tt.length > 0 || At?.has(et);
          Rt && !this._options.includeCoordinateSystemConversionNodes && Fh(et, this._babylonScene.useRightHandedSystem) && !bt ? Lt.push(...et.getChildren()) : this._babylonScene.useRightHandedSystem ? pt.push(et) : ht.push(et)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const bt = new PL(!0, !1);
        tt.nodes.push(...await this._exportNodesAsync(ht, bt));
        const Ut = new PL(!1, !1);
        tt.nodes.push(...await this._exportNodesAsync(pt, Ut));
        const Gt = new PL(!1, !0);
        tt.nodes.push(...await this._exportNodesAsync(Lt, Gt)), tt.nodes.length && this._scenes.push(tt), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(bt.getNodesSet()), this._babylonScene.animationGroups.length && OL._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, bt.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(tt) {
        return this._nodeMap.get(tt)
      }
      _getAnimationIndex(tt) {
        return this._animationGroupMap.get(tt)
      }
      _getCameraIndex(tt) {
        const pt = this._camerasMap.get(tt);
        if (!pt) return;
        const ht = this._cameras.indexOf(pt);
        return ht >= 0 ? ht : void 0
      }
      _getMaterialIndex(tt) {
        return this._materialMap.get(tt)
      }
      _getRootIndex(tt, pt) {
        switch (tt) {
          case "nodes":
            return this._getNodeIndex(pt);
          case "animations":
            return this._getAnimationIndex(pt);
          case "cameras":
            return this._getCameraIndex(pt);
          case "materials":
            return this._getMaterialIndex(pt);
          case "meshes": {
            const tt = this._getNodeIndex(pt);
            return void 0 === tt ? void 0 : this._nodes[tt]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(pt)?.index;
          case "images": {
            const tt = this._materialExporter.getTextureInfo(pt)?.index;
            if (void 0 === tt) return;
            const ht = this._textures[tt];
            for (const pt of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const tt = ht?.extensions?.[pt]?.source;
              if ("number" === typeof tt) return tt
            }
            return ht?.source
          }
          case "samplers": {
            const tt = this._materialExporter.getTextureInfo(pt)?.index;
            return void 0 === tt ? void 0 : this._textures[tt]?.sampler
          }
          case "skins": {
            const tt = this._skinMap.get(pt),
              ht = tt ? this._skins.indexOf(tt) : -1;
            return ht >= 0 ? ht : void 0
          }
          case "scenes":
            return pt === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(tt, pt, ht) {
        const Lt = this._nodes[tt];
        if (!Lt) throw new Error(`Cannot write ${pt}: glTF node ${tt} does not exist.`);
        Lt.extensions || (Lt.extensions = {}), Lt.extensions[pt] = ht
      }
      _shouldExportNode(tt) {
        let pt = this._shouldExportNodeMap.get(tt);
        return void 0 === pt && (pt = this._options.shouldExportNode(tt), this._shouldExportNodeMap.set(tt, pt)), pt
      }
      async _exportNodesAsync(tt, pt) {
        const ht = new Array;
        this._exportBuffers(tt, pt);
        for (const Lt of tt) await this._exportNodeAsync(Lt, ht, pt);
        return ht
      }
      _collectBuffers(tt, pt, ht, Lt, Rt) {
        if (this._shouldExportNode(tt) && tt instanceof Tt.d && tt.geometry) {
          const At = tt.geometry.getVertexBuffers();
          if (At)
            for (const Lt in At) {
              if (!xh(Lt)) continue;
              const bt = At[Lt];
              Rt.setHasVertexColorAlpha(bt, tt.hasVertexAlpha);
              const Ut = bt._buffer,
                Gt = pt.get(Ut) || [];
              pt.set(Ut, Gt), -1 === Gt.indexOf(bt) && Gt.push(bt);
              const et = ht.get(bt) || [];
              ht.set(bt, et), -1 === et.indexOf(tt) && et.push(tt)
            }
          const bt = tt.morphTargetManager;
          if (bt)
            for (let pt = 0; pt < bt.numTargets; pt++) {
              const ht = bt.getTarget(pt),
                Rt = Lt.get(ht) || [];
              Lt.set(ht, Rt), -1 === Rt.indexOf(tt) && Rt.push(tt)
            }
        }
        for (const At of tt.getChildren()) this._collectBuffers(At, pt, ht, Lt, Rt)
      }
      _exportBuffers(tt, pt) {
        const ht = new Map,
          Lt = new Map,
          Rt = new Map;
        for (const Ut of tt) this._collectBuffers(Ut, ht, Lt, Rt, pt);
        const At = Array.from(ht.keys());
        for (const Ut of At) {
          const tt = Ut.getData();
          if (!tt) throw new Error("Buffer data is not available");
          const Rt = ht.get(Ut);
          if (!Rt) continue;
          const At = Rt[0].byteStride;
          if (Rt.some((tt => tt.byteStride !== At))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const bt = Sh(tt).slice();
          for (const pt of Rt) {
            const tt = Lt.get(pt),
              {
                byteOffset: ht,
                byteStride: Rt,
                componentCount: At,
                type: Ut,
                count: Gt,
                normalized: et,
                kind: mt
              } = Nh(pt, tt);
            switch (mt) {
              case kt.g.NormalKind:
              case kt.g.TangentKind:
                (0, Wh.i)(bt, ht, Rt, At, Ut, Gt, et, (tt => {
                  const pt = Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1] + tt[2] * tt[2]);
                  if (pt > 0) {
                    const ht = 1 / pt;
                    tt[0] *= ht, tt[1] *= ht, tt[2] *= ht
                  }
                }));
                break;
              case kt.g.ColorKind: {
                const pt = tt.filter((tt => tt.material instanceof UL.StandardMaterial || null == tt.material)).length;
                if (0 == pt) break;
                if (pt != tt.length) {
                  jt.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Ut == kt.g.UNSIGNED_BYTE && jt.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const Lt = new Kt.Color3,
                  mt = new Kt.d,
                  Tt = this._babylonScene.Vr().useExactSrgbConversions;
                (0, Wh.i)(bt, ht, Rt, At, Ut, Gt, et, (tt => {
                  3 === tt.length ? (Lt.Gm(tt, 0), Lt.toLinearSpaceToRef(Lt, Tt), Lt.toArray(tt, 0)) : (mt.Gm(tt, 0), mt.toLinearSpaceToRef(mt, Tt), mt.toArray(tt, 0))
                }))
              }
            }
          }
          if (pt.convertToRightHanded) {
            for (const tt of Rt) {
              const pt = Lt.get(tt),
                {
                  byteOffset: ht,
                  byteStride: Rt,
                  componentCount: At,
                  type: Ut,
                  count: Gt,
                  normalized: et,
                  kind: mt
                } = Nh(tt, pt);
              switch (mt) {
                case kt.g.PositionKind:
                case kt.g.NormalKind:
                case kt.g.TangentKind:
                  (0, Wh.i)(bt, ht, Rt, At, Ut, Gt, et, (tt => {
                    tt[0] = -tt[0]
                  }))
              }
            }
            pt.convertedToRightHandedBuffers.set(Ut, bt)
          }
          const Gt = this._bufferManager.createBufferView(bt, At);
          pt.setVertexBufferView(Ut, Gt);
          const et = new Map;
          for (const pt of Rt) {
            const tt = Lt.get(pt),
              {
                kind: ht,
                totalVertices: Rt
              } = Nh(pt, tt);
            switch (ht) {
              case kt.g.MatricesIndicesKind:
              case kt.g.MatricesIndicesExtraKind:
                if (pt.type == kt.g.FLOAT) {
                  const tt = pt.getFloatData(Rt);
                  null !== tt && et.set(pt, tt)
                }
            }
          }
          0 !== et.size && jt.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const mt = Array.from(et.keys());
          for (const ht of mt) {
            const tt = et.get(ht);
            if (!tt) continue;
            const Lt = tt.some((tt => tt >= 256)),
              Rt = new(Lt ? Uint16Array : Uint8Array)(tt.length);
            for (let pt = 0; pt < tt.length; pt++) Rt[pt] = tt[pt];
            const At = this._bufferManager.createBufferView(Rt, 4 * (Lt ? 2 : 1));
            pt.setRemappedBufferView(Ut, ht, At)
          }
        }
        const bt = Array.from(Rt.keys());
        for (const Ut of bt) {
          const tt = Rt.get(Ut);
          if (!tt) continue;
          const ht = rL(Ut, tt[0], this._bufferManager, this._bufferViews, this._accessors, pt.convertToRightHanded);
          for (const Lt of tt) pt.bindMorphDataToMesh(Lt, ht)
        }
      }
      async _exportNodeAsync(tt, pt, ht) {
        let Lt = this._nodeMap.get(tt);
        if (void 0 !== Lt) return void(pt.includes(Lt) || pt.push(Lt));
        const Rt = await this._createNodeAsync(tt, ht);
        if (Rt) {
          Lt = this._nodes.length, this._nodes.push(Rt), this._nodeMap.set(tt, Lt), ht.pushExportedNode(tt), pt.push(Lt);
          const At = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            bt = [];
          this._babylonScene.animationGroups.length || (OL._CreateMorphTargetAnimationFromMorphTargetAnimations(tt, At, bt, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, ht.convertToRightHanded, this._options.shouldExportAnimation), tt.animations.length && OL._CreateNodeAnimationFromNodeAnimations(tt, At, bt, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, ht.convertToRightHanded, this._options.shouldExportAnimation)), At.channels.length && At.samplers.length && this._animations.push(At), bt.forEach((tt => {
            tt.channels.length && tt.samplers.length && this._animations.push(tt)
          }))
        }
        const At = Rt ? [] : pt;
        for (const bt of tt.getChildren()) await this._exportNodeAsync(bt, At, ht);
        Rt && At.length && (Rt.children = At)
      }
      async _createNodeAsync(tt, pt) {
        if (!this._shouldExportNode(tt)) return null;
        const ht = {};
        if (tt.name && (ht.name = tt.name), tt.metadata) {
          const pt = this._options.metadataSelector(tt.metadata);
          pt && (ht.extras = pt)
        }
        if (tt instanceof mt.e && (this._setNodeTransformation(ht, tt, pt.convertToRightHanded), tt instanceof Tt.d)) {
          const Lt = tt instanceof Ot.b ? tt.ckt : tt;
          if (Lt.FX && Lt.FX.length > 0 && (ht.mesh = await this._exportMeshAsync(Lt, pt)), tt.skeleton) {
            const pt = this._skinMap.get(tt.skeleton);
            void 0 !== pt && (void 0 === this._nodesSkinMap.get(pt) && this._nodesSkinMap.set(pt, []), this._nodesSkinMap.get(pt)?.push(ht))
          }
        }
        if (tt instanceof uh.i) {
          const Lt = this._camerasMap.get(tt);
          if (Lt) {
            void 0 === this._nodesCameraMap.get(Lt) && this._nodesCameraMap.set(Lt, []), this._setCameraTransformation(ht, tt, pt.convertToRightHanded);
            const Rt = tt.parent;
            if (null !== Rt && Eh(tt, Rt)) {
              const tt = this._nodeMap.get(Rt);
              if (void 0 !== tt) {
                const pt = this._nodes[tt];
                return ah(ht, pt), this._nodesCameraMap.get(Lt)?.push(pt), null
              }
            }
            this._nodesCameraMap.get(Lt)?.push(ht)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", ht, tt, this._nodeMap, pt.convertToRightHanded) ? ht : (jt.c.Warn(`Not exporting node ${tt.name}`), null)
      }
      _exportIndices(tt, pt, ht, Lt, Rt, bt, Ut, Gt, et) {
        let kt = null;
        et.mode = function(tt) {
          switch (tt) {
            case At.b.TriangleFillMode:
              return 4;
            case At.b.TriangleStripDrawMode:
              return 5;
            case At.b.TriangleFanDrawMode:
              return 6;
            case At.b.PointListDrawMode:
            case At.b.PointFillMode:
              return 0;
            case At.b.LineLoopDrawMode:
              return 2;
            case At.b.LineListDrawMode:
              return 1;
            case At.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${tt}`)
        }(bt);
        const mt = Ut !== At.b.CounterClockWiseSideOrientation && function(tt) {
          switch (tt) {
            case At.b.TriangleFillMode:
            case At.b.TriangleStripDrawMode:
            case At.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(bt);
        if (mt) {
          if (bt === At.b.TriangleStripDrawMode || bt === At.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Ut = pt ? new Uint32Array(Lt) : new Uint16Array(Lt);
          if (tt)
            for (let pt = 0; pt + 2 < Lt; pt += 3) Ut[pt] = tt[ht + pt] + Rt, Ut[pt + 1] = tt[ht + pt + 2] + Rt, Ut[pt + 2] = tt[ht + pt + 1] + Rt;
          else
            for (let tt = 0; tt + 2 < Lt; tt += 3) Ut[tt] = tt, Ut[tt + 1] = tt + 2, Ut[tt + 2] = tt + 1;
          kt = Ut
        } else if (tt && 0 !== Rt) {
          const At = pt ? new Uint32Array(Lt) : new Uint16Array(Lt);
          for (let pt = 0; pt < Lt; pt++) At[pt] = tt[ht + pt] + Rt;
          kt = At
        } else tt && (kt = function(tt, pt, ht, Lt) {
          let Rt = tt;
          return 0 === pt && ht === tt.length || (Rt = Array.isArray(tt) ? tt.slice(pt, pt + ht) : tt.subarray(pt, pt + ht)), Rt instanceof Int32Array ? new Uint32Array(Rt.buffer, Rt.byteOffset, Rt.length) : Array.isArray(Rt) ? Lt ? new Uint32Array(Rt) : new Uint16Array(Rt) : Rt
        }(tt, ht, Lt, pt));
        if (kt) {
          let At = Gt.getIndicesAccessor(tt, ht, Lt, Rt, mt);
          if (void 0 === At) {
            const bt = this._bufferManager.createBufferView(kt),
              Ut = pt ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(bt, "SCALAR", Ut, Lt, 0)), At = this._accessors.length - 1, Gt.setIndicesAccessor(tt, ht, Lt, Rt, mt, At)
          }
          et.indices = At
        }
      }
      _exportVertexBuffer(tt, pt, ht, Lt, Rt, At) {
        const bt = tt.getKind();
        if (!xh(bt)) return;
        if (bt.startsWith("uv") && !this._options.exportUnusedUVs && (!pt || !this._materialNeedsUVsSet.has(pt))) return;
        let Ut = Rt.getVertexAccessor(tt, ht, Lt);
        if (void 0 === Ut) {
          const pt = Rt.convertedToRightHandedBuffers.get(tt._buffer) || tt._buffer.getData(),
            At = bt === kt.g.PositionKind ? function(tt, pt, ht, Lt) {
              const {
                byteOffset: Rt,
                byteStride: At,
                type: bt,
                normalized: Ut
              } = pt, Gt = pt.getSize(), et = new Array(Gt).fill(1 / 0), kt = new Array(Gt).fill(-1 / 0);
              return (0, Wh.i)(tt, Rt + ht * At, At, Gt, bt, Lt * Gt, Ut, (tt => {
                for (let pt = 0; pt < Gt; pt++) et[pt] = Math.min(et[pt], tt[pt]), kt[pt] = Math.max(kt[pt], tt[pt])
              })), {
                min: et,
                max: kt
              }
            }(pt, tt, ht, Lt) : void 0,
            Gt = (bt === kt.g.MatricesIndicesKind || bt === kt.g.MatricesIndicesExtraKind) && tt.type === kt.g.FLOAT,
            et = Gt ? kt.g.UNSIGNED_BYTE : tt.type,
            mt = Gt ? void 0 : tt.normalized,
            Tt = Gt ? Rt.getRemappedBufferView(tt._buffer, tt) : Rt.getVertexBufferView(tt._buffer),
            Ot = tt.byteOffset + ht * tt.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(Tt, function(tt, pt) {
            if (tt == kt.g.ColorKind) return pt ? "VEC4" : "VEC3";
            switch (tt) {
              case kt.g.PositionKind:
              case kt.g.NormalKind:
                return "VEC3";
              case kt.g.TangentKind:
              case kt.g.MatricesIndicesKind:
              case kt.g.MatricesIndicesExtraKind:
              case kt.g.MatricesWeightsKind:
              case kt.g.MatricesWeightsExtraKind:
                return "VEC4";
              case kt.g.UVKind:
              case kt.g.UV2Kind:
              case kt.g.UV3Kind:
              case kt.g.UV4Kind:
              case kt.g.UV5Kind:
              case kt.g.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${tt}`)
          }(bt, Rt.hasVertexColorAlpha(tt)), et, Lt, Ot, At, mt)), Ut = this._accessors.length - 1, Rt.setVertexAccessor(tt, ht, Lt, Ut)
        }
        At.attributes[function(tt) {
          switch (tt) {
            case kt.g.PositionKind:
              return "POSITION";
            case kt.g.NormalKind:
              return "NORMAL";
            case kt.g.TangentKind:
              return "TANGENT";
            case kt.g.ColorKind:
              return "COLOR_0";
            case kt.g.UVKind:
              return "TEXCOORD_0";
            case kt.g.UV2Kind:
              return "TEXCOORD_1";
            case kt.g.UV3Kind:
              return "TEXCOORD_2";
            case kt.g.UV4Kind:
              return "TEXCOORD_3";
            case kt.g.UV5Kind:
              return "TEXCOORD_4";
            case kt.g.UV6Kind:
              return "TEXCOORD_5";
            case kt.g.MatricesIndicesKind:
              return "JOINTS_0";
            case kt.g.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case kt.g.MatricesWeightsKind:
              return "WEIGHTS_0";
            case kt.g.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${tt}`)
        }(bt)] = Ut
      }
      async _exportMaterialAsync(tt, pt, ht, Lt) {
        let Rt = this._materialMap.get(tt);
        if (void 0 === Rt) {
          const Lt = pt && Object.keys(pt).some((tt => tt.startsWith("uv")));
          if ((tt = tt instanceof bL.c ? tt.QLt[ht.materialIndex] : tt) instanceof Bp) Rt = await this._materialExporter.exportPBRMaterialAsync(tt, Lt);
          else if (tt instanceof UL.StandardMaterial) Rt = await this._materialExporter.exportStandardMaterialAsync(tt, Lt);
          else {
            if (!(tt instanceof th)) return void jt.c.Warn(`Unsupported material '${tt.name}' with type ${tt.getClassName()}`);
            Rt = await this._materialExporter.exportOpenPBRMaterialAsync(tt, Lt)
          }
          this._materialMap.set(tt, Rt)
        }
        Lt.material = Rt
      }
      async _exportMeshAsync(tt, pt) {
        let ht = pt.getMesh(tt);
        if (void 0 !== ht) return ht;
        const Lt = {
          primitives: []
        };
        ht = this._meshes.length, this._meshes.push(Lt), pt.setMesh(tt, ht);
        const Rt = tt.isUnIndexed ? null : tt.UUt(),
          bt = tt.geometry?.getVertexBuffers(),
          Ut = pt.getMorphTargetsFromMesh(tt),
          Gt = tt instanceof fL.d,
          et = tt instanceof uL,
          kt = tt.FX;
        if (bt && kt && kt.length > 0)
          for (const mt of kt) {
            const ht = {
                attributes: {}
              },
              kt = mt.Jr() || this._babylonScene.defaultMaterial;
            if (et) {
              const pt = {
                  name: kt.name
                },
                Lt = tt,
                Rt = Kt.Color3.White(),
                At = Lt.material?.alpha ?? 1,
                bt = Lt.greasedLineMaterial?.color ?? Rt;
              (!bt.equalsWithEpsilon(Rt, Ph.d) || At < 1) && (pt.pbrMetallicRoughness = {
                baseColorFactor: [...bt.bUt(), At]
              }), this._materials.push(pt), ht.material = this._materials.length - 1
            } else if (Gt) {
              const pt = {
                  name: kt.name
                },
                Lt = tt;
              (!Lt.color.equalsWithEpsilon(Kt.Color3.White(), Ph.d) || Lt.alpha < 1) && (pt.pbrMetallicRoughness = {
                baseColorFactor: [...Lt.color.bUt(), Lt.alpha]
              }), this._materials.push(pt), ht.material = this._materials.length - 1
            } else await this._exportMaterialAsync(kt, bt, mt, ht);
            const Tt = Gt || et ? At.b.LineListDrawMode : tt.overrideRenderingFillMode ?? kt.fillMode;
            let Ot = kt._getEffectiveOrientation(tt);
            pt.wasAddedByNoopNode && !tt.bJ().useRightHandedSystem && (Ot = Ot === At.b.ClockWiseSideOrientation ? At.b.CounterClockWiseSideOrientation : At.b.ClockWiseSideOrientation), this._exportIndices(Rt, Rt ? (0, Wh.e)(Rt, mt.indexCount, mt.indexStart, mt.verticesStart) : mt.verticesCount > 65535, Rt ? mt.indexStart : mt.verticesStart, Rt ? mt.indexCount : mt.verticesCount, -mt.verticesStart, Tt, Ot, pt, ht);
            for (const tt of Object.values(bt)) this._exportVertexBuffer(tt, kt, mt.verticesStart, mt.verticesCount, pt, ht);
            if (Ut) {
              ht.targets = [];
              for (const tt of Ut) ht.targets.push(tt.attributes)
            }
            Lt.primitives.push(ht), this._extensionsPostExportMeshPrimitive(ht)
          }
        if (Ut) {
          Lt.weights = [], Lt.extras || (Lt.extras = {}), Lt.extras.targetNames = [];
          for (const tt of Ut) Lt.weights.push(tt.influence), Lt.extras.targetNames.push(tt.name)
        }
        return ht
      }
    }
    gL._ExtensionNames = new Array, gL._ExtensionFactories = {}, gL._ExtensionOrders = {};
    class FL {
      static async GLTFAsync(tt, pt, ht) {
        ht && ht.exportWithoutWaitingForScene || await tt.whenReadyAsync();
        const Lt = new gL(tt, ht),
          Rt = await Lt.generateGLTFAsync(pt.replace(/\.[^/.]+$/, ""));
        return Lt.dispose(), Rt
      }
      static async GLBAsync(tt, pt, ht) {
        ht && ht.exportWithoutWaitingForScene || await tt.whenReadyAsync();
        const Lt = new gL(tt, ht),
          Rt = await Lt.generateGLBAsync(pt.replace(/\.[^/.]+$/, ""));
        return Lt.dispose(), Rt
      }
    }
    const nL = "EXT_mesh_gpu_instancing";

    function vL(tt, pt) {
      const ht = new Float32Array(3 * pt);
      for (let Lt = 0; Lt < pt; Lt++) ht[3 * Lt + 0] = tt[4 * Lt + 0], ht[3 * Lt + 1] = tt[4 * Lt + 1], ht[3 * Lt + 2] = tt[4 * Lt + 2];
      return ht
    }
    class ZL {
      constructor(tt) {
        this.name = nL, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(tt, pt, ht, Lt, Rt, At) {
        return await new Promise((tt => {
          if (pt && ht instanceof DL.b && ht.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const tt = nt.s.Zero(),
              Lt = nt.g.Identity(),
              bt = nt.s.One(),
              Ut = ht.thinInstanceGetWorldMatrices(),
              Gt = nt.n.ar[2],
              et = nt.n.Quaternion[1],
              kt = nt.n.ar[3];
            let mt = !1,
              Tt = !1,
              Ot = !1;
            const rt = new Float32Array(3 * ht.LLt),
              ft = new Float32Array(4 * ht.LLt),
              Kt = new Float32Array(3 * ht.LLt);
            let it = 0;
            for (const pt of Ut) pt.decompose(kt, et, Gt), Rt && (Vh(Gt), ch(et)), rt.set(Gt.bUt(), 3 * it), ft.set(et.normalize().bUt(), 4 * it), Kt.set(kt.bUt(), 3 * it), mt = mt || !Gt.equalsWithEpsilon(tt), Tt = Tt || !et.equalsWithEpsilon(Lt), Ot = Ot || !kt.equalsWithEpsilon(bt), it++;
            const qt = {
              attributes: {}
            };
            mt && (qt.attributes.TRANSLATION = this._buildAccessor(rt, "VEC3", ht.LLt, At)), Tt && (qt.attributes.ROTATION = this._buildAccessor(ft, "VEC4", ht.LLt, At)), Ot && (qt.attributes.SCALE = this._buildAccessor(Kt, "VEC3", ht.LLt, At));
            let ot = ht._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (ot) {
              const tt = ht.LLt,
                pt = "VEC3";
              ht.hasVertexAlpha && ot.length === 4 * tt ? (this._instanceColorWarned || (jt.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), ot = vL(ot, tt)) : ot.length === 4 * tt && (ot = vL(ot, tt)), ot.length === 3 * tt && (qt.attributes._COLOR_0 = this._buildAccessor(ot, pt, tt, At))
            }
            pt.extensions = pt.extensions || {}, pt.extensions[nL] = qt
          }
          tt(pt)
        }))
      }
      _buildAccessor(tt, pt, ht, Lt) {
        const Rt = Lt.createBufferView(tt),
          At = Lt.createAccessor(Rt, pt, 5126, ht);
        return this._exporter._accessors.push(At), this._exporter._accessors.length - 1
      }
    }
    let yL = !1;

    function NL() {
      yL || (yL = !0, gL.RegisterExtension(nL, (tt => new ZL(tt))))
    }
    ht(45324);
    NL();
    var wL = ht(58018);

    function xL(tt, pt, ht, Lt) {
      const Rt = tt;
      let At = null,
        bt = null,
        Ut = null,
        Gt = null;
      const et = {},
        kt = pt.find((tt => "POSITION" === tt.dracoName));
      if (!kt) throw new Error("Draco: Missing position attribute for encoding.");
      if (!ht) {
        const tt = kt.data.length / kt.size;
        ht = new(tt > 65535 ? Uint32Array : Uint16Array)(tt);
        for (let pt = 0; pt < tt; pt++) ht[pt] = pt
      }
      try {
        At = new Rt.Encoder, bt = new Rt.MeshBuilder, Ut = new Rt.Mesh, bt.AddFacesToMesh(Ut, ht.length / 3, ht);
        const tt = new Map([
          [Float32Array, (tt, pt, ht, Lt, Rt, At) => tt.AddFloatAttribute(pt, ht, Lt, Rt, At)],
          [Uint32Array, (tt, pt, ht, Lt, Rt, At) => tt.AddUInt32Attribute(pt, ht, Lt, Rt, At)],
          [Uint16Array, (tt, pt, ht, Lt, Rt, At) => tt.AddUInt16Attribute(pt, ht, Lt, Rt, At)],
          [Uint8Array, (tt, pt, ht, Lt, Rt, At) => tt.AddUInt8Attribute(pt, ht, Lt, Rt, At)],
          [Int32Array, (tt, pt, ht, Lt, Rt, At) => tt.AddInt32Attribute(pt, ht, Lt, Rt, At)],
          [Int16Array, (tt, pt, ht, Lt, Rt, At) => tt.AddInt16Attribute(pt, ht, Lt, Rt, At)],
          [Int8Array, (tt, pt, ht, Lt, Rt, At) => tt.AddInt8Attribute(pt, ht, Lt, Rt, At)]
        ]);
        for (const ht of pt) {
          ht.data instanceof Uint8ClampedArray && (ht.data = new Uint8Array(ht.data));
          const pt = tt.get(ht.data.constructor),
            Gt = ht.data.length / ht.size;
          et[ht.kind] = pt(bt, Ut, Rt[ht.dracoName], Gt, ht.size, ht.data), Lt.quantizationBits && Lt.quantizationBits[ht.dracoName] && At.SetAttributeQuantization(Rt[ht.dracoName], Lt.quantizationBits[ht.dracoName])
        }
        Lt.method && At.SetEncodingMethod(Rt[Lt.method]), void 0 !== Lt.encodeSpeed && void 0 !== Lt.decodeSpeed && At.SetSpeedOptions(Lt.encodeSpeed, Lt.decodeSpeed), Gt = new Rt.DracoInt8Array;
        const kt = At.EncodeMeshToDracoBuffer(Ut, Gt);
        if (kt <= 0) throw new Error("Draco: Failed to encode.");
        const mt = new Int8Array(kt);
        for (let pt = 0; pt < kt; pt++) mt[pt] = Gt.GetValue(pt);
        return {
          data: mt,
          attributeIds: et
        }
      } finally {
        Ut && Rt.destroy(Ut), bt && Rt.destroy(bt), At && Rt.destroy(At), Gt && Rt.destroy(Gt)
      }
    }

    function HL() {
      let tt;
      onmessage = pt => {
        const ht = pt.data;
        switch (ht.id) {
          case "init": {
            ht.url && importScripts(ht.url);
            const pt = ht.wasmBinary ? {
              wasmBinary: ht.wasmBinary
            } : {};
            tt = DracoEncoderModule(pt), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!tt) throw new Error("Draco: Encoder module is not available.");
            tt.then((tt => {
              const pt = xL(tt, ht.attributes, ht.indices, ht.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: pt
              }, pt ? [pt.data.buffer] : void 0)
            })).catch((tt => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: tt.message
              })
            }))
        }
      }
    }
    class VL {
      constructor(tt) {
        if (tt.workerPool) return void(this._workerPoolPromise = Promise.resolve(tt.workerPool));
        const pt = tt.wasmBinary,
          ht = tt.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          Lt = ht && "function" === typeof Worker && "function" === typeof URL,
          Rt = Lt || !tt.jsModule,
          At = tt.wasmUrl && tt.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: Rt ? Mp.j.GetBabylonScriptURL(tt.wasmUrl, !0) : "",
            wasmBinaryPromise: pt ? Promise.resolve(pt) : Mp.j.LoadFileAsync(Mp.j.GetBabylonScriptURL(tt.wasmBinaryUrl, !0))
          } : {
            url: Rt ? Mp.j.GetBabylonScriptURL(tt.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        Lt ? this._workerPoolPromise = At.wasmBinaryPromise.then((tt => {
          const pt = this._getWorkerContent(),
            Lt = URL.createObjectURL(new Blob([pt], {
              type: "application/javascript"
            }));
          return new wL.c(ht, (() => async function(tt, pt, ht) {
            return await new Promise(((Lt, Rt) => {
              const At = pt => {
                  tt.removeEventListener("error", At), tt.removeEventListener("message", bt), Rt(pt)
                },
                bt = pt => {
                  "initDone" === pt.data.id && (tt.removeEventListener("error", At), tt.removeEventListener("message", bt), Lt(tt))
                };
              if (tt.addEventListener("error", At), tt.addEventListener("message", bt), pt) {
                const Lt = pt.slice(0);
                tt.postMessage({
                  id: "init",
                  url: ht,
                  wasmBinary: Lt
                }, [Lt])
              } else tt.postMessage({
                id: "init",
                url: ht
              })
            }))
          }(new Worker(Lt), tt, At.url)))
        })) : this._modulePromise = At.wasmBinaryPromise.then((async pt => {
          if (!this._isModuleAvailable() && !tt.jsModule) {
            if (!At.url) throw new Error("Draco codec module is not available");
            await Mp.j.LoadBabylonScriptAsync(At.url)
          }
          return await this._createModuleAsync(pt, tt.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((tt => {
          tt.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function cL() {
      const tt = tt => !!tt && "object" === typeof tt;
      for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
      return ht.reduce(((pt, ht) => {
        const Lt = Object.keys(ht);
        for (const Rt of Lt) {
          const Lt = pt[Rt],
            At = ht[Rt];
          Array.isArray(Lt) && Array.isArray(At) ? pt[Rt] = Lt.concat(At) : tt(Lt) && tt(At) ? pt[Rt] = cL(Lt, At) : pt[Rt] = At
        }
        return pt
      }), {})
    }

    function zL(tt) {
      return tt === vt.l.PositionKind ? "POSITION" : tt === vt.l.NormalKind ? "NORMAL" : tt === vt.l.ColorKind ? "COLOR" : tt.startsWith(vt.l.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const aL = {
      decodeSpeed: 5,
      encodeSpeed: 5,
      method: "MESH_EDGEBREAKER_ENCODING",
      quantizationBits: {
        POSITION: 14,
        NORMAL: 10,
        COLOR: 8,
        TEX_COORD: 12,
        GENERIC: 12
      }
    };
    class EL extends VL {
      static get DefaultAvailable() {
        return !!((tt = EL.DefaultConfiguration).wasmUrl && (tt.wasmBinary || tt.wasmBinaryUrl) && "object" === typeof WebAssembly || tt.fallbackUrl);
        var tt
      }
      static get Default() {
        return EL._Default ?? (EL._Default = new EL), EL._Default
      }
      static ResetDefault(tt) {
        EL._Default && (tt || EL._Default.dispose(), EL._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(tt, pt) {
        return {
          module: await (pt || DracoEncoderModule)({
            wasmBinary: tt
          })
        }
      }
      _getWorkerContent() {
        return `${xL}(${HL})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EL.DefaultConfiguration)
      }
      async _encodeAsync(tt, pt, ht) {
        const Lt = ht ? cL(aL, ht) : aL;
        if (this._workerPoolPromise) {
          const ht = await this._workerPoolPromise;
          return await new Promise(((Rt, At) => {
            ht.push(((ht, bt) => {
              const Ut = tt => {
                  ht.removeEventListener("error", Ut), ht.removeEventListener("message", Gt), At(tt), bt()
                },
                Gt = tt => {
                  "encodeMeshSuccess" === tt.data.id ? (ht.removeEventListener("error", Ut), ht.removeEventListener("message", Gt), Rt(tt.data.encodedMeshData), bt()) : "encodeMeshError" === tt.data.id && (ht.removeEventListener("error", Ut), ht.removeEventListener("message", Gt), At(new Error(tt.data.errorMessage)), bt())
                };
              ht.addEventListener("error", Ut), ht.addEventListener("message", Gt);
              const et = [];
              for (const pt of tt) et.push(pt.data.buffer);
              pt && et.push(pt.buffer), ht.postMessage({
                id: "encodeMesh",
                attributes: tt,
                indices: pt,
                options: Lt
              }, et)
            }))
          }))
        }
        if (this._modulePromise) {
          return xL((await this._modulePromise).module, tt, pt, Lt)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(tt, pt) {
        if (0 == tt.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        tt instanceof DL.b && tt.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === pt?.method && (jt.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), pt.method = "MESH_SEQUENTIAL_ENCODING");
        const ht = function(tt) {
            let pt = tt.UUt(void 0, !0);
            return !pt || pt instanceof Uint32Array || pt instanceof Uint16Array || (pt = ((0, Wh.e)(pt, pt.length) ? Uint32Array : Uint16Array).from(pt)), pt
          }(tt),
          Lt = function(tt, pt) {
            const ht = [];
            for (const Lt of tt.getVerticesDataKinds()) {
              if (pt?.includes(Lt)) {
                if (Lt === vt.l.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const Rt = tt.getVertexBuffer(Lt),
                At = Rt.getSize(),
                bt = (0, Wh.t)(Rt.getData(), At, Rt.type, Rt.byteOffset, Rt.byteStride, tt.getTotalVertices(), !0);
              ht.push({
                kind: Lt,
                dracoName: zL(Lt),
                size: At,
                data: bt
              })
            }
            return ht
          }(tt, pt?.excludedAttributes);
        return await this._encodeAsync(Lt, ht, pt)
      }
    }
    EL.DefaultConfiguration = {
      wasmUrl: `${Mp.j._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Mp.j._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Mp.j._DefaultCdnUrl}/draco_encoder.js`
    }, EL._Default = null;
    const SL = "KHR_draco_mesh_compression";
    class JL {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = SL, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === tt.options.meshCompressionMethod && EL.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(tt, pt, ht) {
        if (!this.enabled) return;
        if (4 !== tt.mode && 5 !== tt.mode) return void jt.c.Warn("Cannot compress primitive with mode " + tt.mode + ".");
        const Lt = [],
          Rt = [];
        let At = null;
        if (void 0 !== tt.indices) {
          const bt = ht[tt.indices],
            Ut = pt.getBufferView(bt);
          At = pt.getData(Ut).slice(), Lt.push(Ut), Rt.push(bt)
        }
        const bt = [];
        for (const [kt, mt] of Object.entries(tt.attributes)) {
          const tt = ht[mt],
            At = pt.getBufferView(tt),
            Gt = wh(tt.type),
            et = (0, Wh.t)(pt.getData(At), Gt, tt.componentType, tt.byteOffset || 0, At.byteStride || (0, Wh.p)(tt.componentType) * Gt, tt.count, !0);
          bt.push({
            kind: kt,
            dracoName: (Ut = kt, "POSITION" === Ut ? "POSITION" : "NORMAL" === Ut ? "NORMAL" : Ut.startsWith("COLOR") ? "COLOR" : Ut.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: wh(tt.type),
            data: et
          }), Lt.push(At), Rt.push(tt)
        }
        var Ut;
        const Gt = {
            method: tt.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          et = EL.Default._encodeAsync(bt, At, Gt).then((ht => {
            const At = {
                bufferView: -1,
                attributes: ht.attributeIds
              },
              bt = pt.createBufferView(ht.data);
            pt.setBufferView(At, bt);
            for (const tt of Lt) this._bufferViewsUsed.add(tt);
            for (const tt of Rt) this._accessorsUsed.add(tt);
            tt.extensions || (tt.extensions = {}), tt.extensions[SL] = At
          })).catch((tt => {
            jt.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + tt.message)
          }));
        this._encodePromises.push(et), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(tt) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((pt => {
          tt.getPropertiesWithBufferView(pt).every((tt => this._accessorsUsed.has(tt))) && tt.removeBufferView(pt)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let tR = !1;

    function pR() {
      tR || (tR = !0, gL.RegisterExtension(SL, (tt => new JL(tt))))
    }
    pR();
    var hR = ht(57741);
    const LR = "KHR_lights_punctual",
      RR = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      AR = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      bR = nt.s.Backward();
    class UR {
      constructor(tt) {
        this.name = LR, this.enabled = !0, this.required = !1, this._exporter = tt
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[LR] = this._lights
      }
      async postExportNodeAsync(tt, pt, ht, Lt, Rt) {
        return await new Promise((At => {
          if (!(ht instanceof TL.d)) return void At(pt);
          const bt = ht.getTypeID() == TL.d.LIGHTTYPEID_POINTLIGHT ? "point" : ht.getTypeID() == TL.d.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : ht.getTypeID() == TL.d.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!bt || !(ht instanceof hR.d)) return jt.c.Warn(`${tt}: Light ${ht.name} is not supported in ${LR}`), void At(pt);
          if (ht.falloffType !== TL.d.FALLOFF_GLTF && jt.c.Warn(`${tt}: Light falloff for ${ht.name} does not match the ${LR} specification!`), !ht.position.Jkt(0, 0, 0)) {
            const tt = nt.n.ar[0].Jw(ht.position);
            Rt && Vh(tt), pt.translation = tt.bUt()
          }
          if ("point" !== bt) {
            const tt = ht.direction.normalizeToRef(nt.n.ar[0]);
            Rt && Vh(tt);
            const Lt = nt.g.FromUnitVectorsToRef(bR, tt, nt.n.Quaternion[0]);
            nt.g.IsIdentity(Lt) || (pt.rotation = Lt.bUt())
          }
          const Ut = {
            type: bt,
            name: ht.name,
            color: ht.diffuse.bUt(),
            intensity: ht.intensity,
            range: ht.range
          };
          if (Jh(Ut, RR), "spot" === bt) {
            const tt = ht;
            Ut.spot = {
              innerConeAngle: tt.innerAngle / 2,
              outerConeAngle: tt.angle / 2
            }, Jh(Ut.spot, AR)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Ut);
          const Gt = {
              light: this._lights.lights.length - 1
            },
            et = ht.parent;
          if (et && Eh(ht, et)) {
            const tt = Lt.get(et);
            if (tt) {
              const ht = this._exporter._nodes[tt];
              return ah(pt, ht), ht.extensions || (ht.extensions = {}), ht.extensions[LR] = Gt, void At(null)
            }
          }
          pt.extensions || (pt.extensions = {}), pt.extensions[LR] = Gt, At(pt)
        }))
      }
    }
    let GR = !1;

    function eR() {
      GR || (GR = !0, gL.RegisterExtension(LR, (tt => new UR(tt))))
    }
    eR();
    const kR = "KHR_interactivity";
    class mR {
      constructor(tt) {
        this._exporter = tt, this.name = kR, this.enabled = !!tt.options.khrInteractivity, this.required = tt.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var tt, pt, ht;
        const Lt = this._exporter.options.khrInteractivity;
        if (!Lt) return;
        const Rt = Lt.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: tt => this._exporter._getNodeIndex(tt),
          getAnimationIndex: tt => this._exporter._getAnimationIndex(tt),
          getCameraIndex: tt => this._exporter._getCameraIndex(tt),
          getMaterialIndex: tt => this._exporter._getMaterialIndex(tt),
          getRootIndex: (tt, pt) => this._exporter._getRootIndex(tt, pt),
          setNodeExtension: (tt, pt, ht) => this._exporter._setNodeExtension(tt, pt, ht)
        });
        this._exporter._glTF.extensions[kR] = Rt;
        for (const At of Lt.additionalExtensionsUsed)(tt = this._exporter._glTF).extensionsUsed || (tt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(At) && this._exporter._glTF.extensionsUsed.push(At);
        for (const At of Lt.additionalExtensionsRequired)(pt = this._exporter._glTF).extensionsUsed || (pt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(At) && this._exporter._glTF.extensionsUsed.push(At), (ht = this._exporter._glTF).extensionsRequired || (ht.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(At) && this._exporter._glTF.extensionsRequired.push(At)
      }
    }
    let TR = !1;

    function OR() {
      TR || (TR = !0, gL.RegisterExtension(kR, (tt => new mR(tt)), 200))
    }
    OR();
    const rR = "EXT_lights_area",
      fR = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      KR = {
        aspect: 1
      },
      iR = nt.s.Backward();
    class qR {
      constructor(tt) {
        this.name = rR, this.enabled = !0, this.required = !1, this._exporter = tt
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[rR] = this._lights
      }
      async postExportNodeAsync(tt, pt, ht, Lt, Rt) {
        return await new Promise((At => {
          if (!(ht instanceof TL.d)) return void At(pt);
          const bt = ht.getTypeID() == TL.d.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!bt) return jt.c.Warn(`${tt}: Light ${ht.name} is not supported in ${rR}`), void At(pt);
          const Ut = ht;
          if (Ut.falloffType !== TL.d.FALLOFF_GLTF && jt.c.Warn(`${tt}: Light falloff for ${ht.name} does not match the ${rR} specification!`), !Ut.position.Jkt(0, 0, 0)) {
            const tt = nt.n.ar[0].Jw(Ut.position);
            Rt && Vh(tt), pt.translation = tt.bUt()
          }
          const Gt = nt.s.Forward();
          Rt && Vh(Gt);
          const et = nt.g.FromUnitVectorsToRef(iR, Gt, nt.n.Quaternion[0]);
          nt.g.IsIdentity(et) || (pt.rotation = et.bUt());
          const kt = {
            type: bt,
            name: Ut.name,
            color: Ut.diffuse.bUt(),
            intensity: Ut.intensity,
            size: Ut.height,
            rect: {
              aspect: Ut.width / Ut.height
            }
          };
          Jh(kt, fR), kt.rect && Jh(kt.rect, KR), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(kt);
          const mt = {
              light: this._lights.lights.length - 1
            },
            Tt = ht.parent;
          if (Tt && Eh(Ut, Tt)) {
            const tt = Lt.get(Tt);
            if (tt) {
              const ht = this._exporter._nodes[tt];
              return ah(pt, ht), ht.extensions || (ht.extensions = {}), ht.extensions[rR] = mt, void At(null)
            }
          }
          pt.extensions || (pt.extensions = {}), pt.extensions[rR] = mt, At(pt)
        }))
      }
    }
    let oR = !1;

    function IR() {
      oR || (oR = !0, gL.RegisterExtension(rR, (tt => new qR(tt))))
    }
    IR();
    const QR = "KHR_materials_anisotropy";
    class YR {
      constructor(tt) {
        this.name = QR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof Bp) {
          if (ht.anisotropy.isEnabled && !ht.anisotropy.legacy) return ht.anisotropy.texture && Lt.push(ht.anisotropy.texture), Lt
        } else if (ht instanceof th && ht.specularRoughnessAnisotropy > 0) {
          const tt = function(tt) {
            const pt = tt.specularRoughnessAnisotropyTexture,
              ht = tt.geometryTangentTexture;
            return `${pt&&pt.getInternalTexture()?pt.getInternalTexture().uniqueId:"NoStrength"}_${ht&&ht.getInternalTexture()?ht.getInternalTexture().uniqueId:"NoTangent"}`
          }(ht);
          if (this._anisoTexturesMap[tt]) Lt.push(this._anisoTexturesMap[tt]);
          else {
            const pt = await async function(tt) {
              const pt = tt.bJ(),
                ht = tt.specularRoughnessAnisotropyTexture,
                Lt = tt.geometryTangentTexture;
              return ht || Lt ? await Gh("AnisotropyTexture", mh(Lt ? eh(Lt, 0) : kh(1), Lt ? eh(Lt, 1) : kh(0), ht ? eh(ht, 0) : kh(1)), pt) : null
            }(ht);
            pt && (Lt.push(pt), this._anisoTexturesMap[tt] = pt)
          }
          return Lt
        }
        return []
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          var Lt;
          if (ht instanceof Bp) {
            if (!ht.anisotropy.isEnabled || ht.anisotropy.legacy) return void tt(pt);
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            const Lt = this._exporter._materialExporter.getTextureInfo(ht.anisotropy.texture),
              Rt = {
                anisotropyStrength: ht.anisotropy.intensity,
                anisotropyRotation: ht.anisotropy.angle,
                anisotropyTexture: Lt ?? void 0
              };
            null !== Rt.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[QR] = Rt
          } else if (ht instanceof th && ht.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            let Rt = ht.specularRoughnessTexture;
            ht._useRoughnessFromMetallicTextureGreen && (Rt = ht.baseMetalnessTexture);
            const At = this._anisoTexturesMap[ht.id];
            if (!Rt && !At) {
              let Lt = ht.specularRoughness,
                Rt = ht.specularRoughnessAnisotropy;
              if (!ht._useGltfStyleAnisotropy) {
                const tt = function(tt, pt) {
                  const ht = tt * tt,
                    Lt = ht * Math.sqrt(2 / (1 + (1 - pt) * (1 - pt))),
                    Rt = (1 - pt) * Lt;
                  return {
                    newBaseRoughness: Math.sqrt(Rt),
                    newAnisotropyStrength: Math.min(Math.sqrt((Lt - ht) / Math.max(1 - ht, 1e-4)), 1)
                  }
                }(ht.specularRoughness, ht.specularRoughnessAnisotropy);
                Lt = tt.newBaseRoughness, Rt = tt.newAnisotropyStrength
              }
              pt.pbrMetallicRoughness && (pt.pbrMetallicRoughness.roughnessFactor = Lt);
              const At = {
                anisotropyStrength: Rt,
                anisotropyRotation: ht.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return pt.extensions[QR] = At, tt(pt)
            }
            const bt = At ? this._exporter._materialExporter.getTextureInfo(At) : null,
              Ut = {
                anisotropyStrength: ht.specularRoughnessAnisotropy,
                anisotropyRotation: ht.geometryTangentAngle,
                anisotropyTexture: bt || void 0,
                extensions: {}
              };
            ht._useGltfStyleAnisotropy || (pt.extensions.KHR_materials_openpbr = {}, (Lt = this._exporter._glTF).extensionsUsed || (Lt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[QR] = Ut
          }
          tt(pt)
        }))
      }
    }
    let BR = !1;

    function DR() {
      BR || (BR = !0, gL.RegisterExtension(QR, (tt => new YR(tt))))
    }
    DR();
    const MR = "KHR_materials_clearcoat";

    function CR(tt, pt) {
      const ht = new Xt.d(pt.name, pt.bJ());
      return ht._texture = tt, ht.coordinatesIndex = pt.coordinatesIndex, pt instanceof Xt.d && (ht.uOffset = pt.uOffset, ht.vOffset = pt.vOffset, ht.uScale = pt.uScale, ht.vScale = pt.vScale, ht.wAng = pt.wAng), ht.wrapU = pt.wrapU, ht.wrapV = pt.wrapV, ht
    }
    class jR {
      constructor(tt) {
        this.name = MR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = tt
      }
      dispose() {
        for (const tt of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[tt].dispose()
        }
        this._mergedTexturesMap = {};
        for (const tt of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[tt].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof Bp) {
          if (ht.clearCoat.isEnabled) return ht.clearCoat.texture && Lt.push(ht.clearCoat.texture), !ht.clearCoat.useRoughnessFromMainTexture && ht.clearCoat.textureRoughness && Lt.push(ht.clearCoat.textureRoughness), ht.clearCoat.bumpTexture && Lt.push(ht.clearCoat.bumpTexture), Lt
        } else if (ht instanceof th && ht.coatWeight > 0) {
          let tt = !1;
          if (ht.coatWeightTexture ? ht.coatRoughnessTexture ? ht._useCoatRoughnessFromGreenChannel && ht.coatWeightTexture.getInternalTexture() === ht.coatRoughnessTexture.getInternalTexture() ? (Lt.push(ht.coatWeightTexture), Lt.push(ht.coatRoughnessTexture)) : tt = !0 : Lt.push(ht.coatWeightTexture) : ht.coatRoughnessTexture && (ht._useCoatRoughnessFromGreenChannel ? Lt.push(ht.coatRoughnessTexture) : tt = !0), tt) {
            const tt = function(tt) {
              const pt = tt.coatWeightTexture,
                ht = pt && pt.getInternalTexture() ? pt.getInternalTexture().uniqueId : "NoCoat",
                Lt = tt.coatRoughnessTexture;
              return `${ht}_${Lt&&Lt.getInternalTexture()?Lt.getInternalTexture().uniqueId:"NoRoughness"}`
            }(ht);
            if (!this._cachedInternalTexturesMap[tt]) {
              const pt = await async function(tt) {
                const pt = tt.bJ(),
                  ht = tt.coatWeightTexture,
                  Lt = tt.coatRoughnessTexture;
                return ht || Lt ? (await Gh("CoatTexture", mh(ht ? eh(ht, 0) : kh(1), Lt ? eh(Lt, tt._useCoatRoughnessFromGreenChannel ? 1 : 0) : kh(1)), pt)).getInternalTexture() : null
              }(ht);
              pt && (this._cachedInternalTexturesMap[tt] = pt)
            }
            this._cachedInternalTexturesMap[tt] && (ht.coatWeightTexture && (this._mergedTexturesMap[ht.coatWeightTexture.uniqueId] = CR(this._cachedInternalTexturesMap[tt], ht.coatWeightTexture), Lt.push(this._mergedTexturesMap[ht.coatWeightTexture.uniqueId])), ht.coatRoughnessTexture && (this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId] = CR(this._cachedInternalTexturesMap[tt], ht.coatRoughnessTexture), Lt.push(this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId])))
          }
          return ht.geometryCoatNormalTexture && Lt.push(ht.geometryCoatNormalTexture), Lt
        }
        return []
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          if (ht instanceof Bp) {
            if (!ht.clearCoat.isEnabled) return void tt(pt);
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            const Lt = this._exporter._materialExporter.getTextureInfo(ht.clearCoat.texture);
            let Rt;
            Rt = ht.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(ht.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(ht.clearCoat.textureRoughness), ht.clearCoat.isTintEnabled && Mp.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${ht.name}`), ht.clearCoat.remapF0OnInterfaceChange && Mp.j.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${ht.name}`);
            const At = this._exporter._materialExporter.getTextureInfo(ht.clearCoat.bumpTexture),
              bt = {
                clearcoatFactor: ht.clearCoat.intensity,
                clearcoatTexture: Lt ?? void 0,
                clearcoatRoughnessFactor: ht.clearCoat.roughness,
                clearcoatRoughnessTexture: Rt ?? void 0,
                clearcoatNormalTexture: At ?? void 0
              };
            null === bt.clearcoatTexture && null === bt.clearcoatRoughnessTexture && null === bt.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[MR] = bt
          } else if (ht instanceof th) {
            if (0 == ht.coatWeight) return void tt(pt);
            let Lt, Rt, At, bt;
            this._wasUsed = !0, pt.extensions = pt.extensions || {}, ht.coatWeightTexture && (Lt = this._mergedTexturesMap[ht.coatWeightTexture.uniqueId], Rt = this._exporter._materialExporter.getTextureInfo(Lt)), ht.coatRoughnessTexture && (At = this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId], bt = this._exporter._materialExporter.getTextureInfo(At)), ht.coatColorTexture && Mp.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${ht.name}`);
            const Ut = this._exporter._materialExporter.getTextureInfo(ht.geometryCoatNormalTexture),
              Gt = {
                clearcoatFactor: ht.coatWeight,
                clearcoatTexture: Rt ?? void 0,
                clearcoatRoughnessFactor: ht.coatRoughness,
                clearcoatRoughnessTexture: bt ?? void 0,
                clearcoatNormalTexture: Ut ?? void 0
              };
            null === Gt.clearcoatTexture && null === Gt.clearcoatRoughnessTexture && null === Gt.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[MR] = Gt
          }
          tt(pt)
        }))
      }
    }
    let lR = !1;

    function XR() {
      lR || (lR = !0, gL.RegisterExtension(MR, (tt => new jR(tt))))
    }
    XR();
    const sR = "KHR_materials_coat";

    function dR(tt) {
      const pt = tt.coatRoughnessAnisotropyTexture,
        ht = tt.geometryCoatTangentTexture;
      return `${pt&&pt.getInternalTexture()?pt.getInternalTexture().uniqueId:"NoStrength"}_${ht&&ht.getInternalTexture()?ht.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function WR(tt, pt) {
      const ht = new Xt.d(pt.name, pt.bJ());
      return ht._texture = tt, ht.coordinatesIndex = pt.coordinatesIndex, pt instanceof Xt.d && (ht.uOffset = pt.uOffset, ht.vOffset = pt.vOffset, ht.uScale = pt.uScale, ht.vScale = pt.vScale, ht.wAng = pt.wAng), ht.wrapU = pt.wrapU, ht.wrapV = pt.wrapV, ht
    }
    class uR {
      constructor(tt) {
        this.name = sR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = tt
      }
      dispose() {
        for (const tt of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[tt].dispose()
        }
        this._mergedTexturesMap = {};
        for (const tt of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[tt].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof Bp) {
          if (ht.clearCoat.isEnabled) return ht.clearCoat.texture && Lt.push(ht.clearCoat.texture), !ht.clearCoat.useRoughnessFromMainTexture && ht.clearCoat.textureRoughness && Lt.push(ht.clearCoat.textureRoughness), ht.clearCoat.bumpTexture && Lt.push(ht.clearCoat.bumpTexture), ht.clearCoat.tintTexture && Lt.push(ht.clearCoat.tintTexture), Lt
        } else if (ht instanceof th && ht.coatWeight > 0) {
          let tt = !1;
          if (ht.coatWeightTexture ? ht.coatRoughnessTexture ? ht._useCoatRoughnessFromGreenChannel && ht.coatWeightTexture.getInternalTexture() === ht.coatRoughnessTexture.getInternalTexture() ? (Lt.push(ht.coatWeightTexture), Lt.push(ht.coatRoughnessTexture)) : tt = !0 : Lt.push(ht.coatWeightTexture) : ht.coatRoughnessTexture && (ht._useCoatRoughnessFromGreenChannel ? Lt.push(ht.coatRoughnessTexture) : tt = !0), tt) {
            const tt = function(tt) {
              const pt = tt.coatWeightTexture,
                ht = pt && pt.getInternalTexture() ? pt.getInternalTexture().uniqueId : "NoCoat",
                Lt = tt.coatRoughnessTexture;
              return `${ht}_${Lt&&Lt.getInternalTexture()?Lt.getInternalTexture().uniqueId:"NoRoughness"}`
            }(ht);
            if (!this._cachedInternalTexturesMap[tt]) {
              const pt = await async function(tt) {
                const pt = tt.bJ(),
                  ht = tt.coatWeightTexture,
                  Lt = tt.coatRoughnessTexture;
                return ht || Lt ? (await Gh("CoatTexture", mh(ht ? eh(ht, 0) : kh(1), Lt ? eh(Lt, tt._useCoatRoughnessFromGreenChannel ? 1 : 0) : kh(1)), pt)).getInternalTexture() : null
              }(ht);
              pt && (this._cachedInternalTexturesMap[tt] = pt)
            }
            this._cachedInternalTexturesMap[tt] && (ht.coatWeightTexture && (this._mergedTexturesMap[ht.coatWeightTexture.uniqueId] = WR(this._cachedInternalTexturesMap[tt], ht.coatWeightTexture), Lt.push(this._mergedTexturesMap[ht.coatWeightTexture.uniqueId])), ht.coatRoughnessTexture && (this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId] = WR(this._cachedInternalTexturesMap[tt], ht.coatRoughnessTexture), Lt.push(this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId])))
          }
          if (ht.geometryCoatNormalTexture && Lt.push(ht.geometryCoatNormalTexture), ht.coatColorTexture && Lt.push(ht.coatColorTexture), ht.coatRoughnessAnisotropy > 0) {
            const tt = dR(ht);
            if (this._mergedTexturesMap[tt]) Lt.push(this._mergedTexturesMap[tt]);
            else {
              const pt = await async function(tt) {
                const pt = tt.bJ(),
                  ht = tt.coatRoughnessAnisotropyTexture,
                  Lt = tt.geometryCoatTangentTexture;
                return ht || Lt ? await Gh("AnisotropyTexture", mh(Lt ? eh(Lt, 0) : kh(1), Lt ? eh(Lt, 1) : kh(0), ht ? eh(ht, 0) : kh(1)), pt) : null
              }(ht);
              pt && (Lt.push(pt), this._mergedTexturesMap[tt] = pt)
            }
            return Lt
          }
          return Lt
        }
        return []
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          var Lt;
          if (ht instanceof Bp) {
            if (!ht.clearCoat.isEnabled) return void tt(pt);
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            const Lt = this._exporter._materialExporter.getTextureInfo(ht.clearCoat.texture);
            let Rt, At;
            Rt = ht.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(ht.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(ht.clearCoat.textureRoughness), ht.clearCoat.isTintEnabled && (At = this._exporter._materialExporter.getTextureInfo(ht.clearCoat.tintTexture));
            const bt = this._exporter._materialExporter.getTextureInfo(ht.clearCoat.bumpTexture),
              Ut = ht.clearCoat.indexOfRefraction,
              Gt = {
                coatFactor: ht.clearCoat.intensity,
                coatTexture: Lt ?? void 0,
                coatRoughnessFactor: ht.clearCoat.roughness,
                coatRoughnessTexture: Rt ?? void 0,
                coatNormalTexture: bt ?? void 0,
                coatColorFactor: ht.clearCoat.tintColor.bUt(),
                coatColorTexture: At ?? void 0,
                coatIor: 1.5 !== Ut ? Ut : void 0
              };
            null === Gt.coatTexture && null === Gt.coatRoughnessTexture && null === Gt.coatRoughnessTexture && null === Gt.coatColorTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[sR] = Gt
          } else if (ht instanceof th) {
            if (0 == ht.coatWeight) return void tt(pt);
            let Rt, At, bt, Ut;
            this._wasUsed = !0, pt.extensions = pt.extensions || {}, ht.coatWeightTexture && (Rt = this._mergedTexturesMap[ht.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[ht.coatWeightTexture.uniqueId] : ht.coatWeightTexture, At = this._exporter._materialExporter.getTextureInfo(Rt)), ht.coatRoughnessTexture && (bt = this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[ht.coatRoughnessTexture.uniqueId] : ht.coatRoughnessTexture, Ut = this._exporter._materialExporter.getTextureInfo(bt));
            const Gt = this._exporter._materialExporter.getTextureInfo(ht.geometryCoatNormalTexture),
              et = this._exporter._materialExporter.getTextureInfo(ht.coatColorTexture),
              kt = ht.coatIor,
              mt = ht.coatDarkening,
              Tt = ht.coatRoughnessTexture,
              Ot = dR(ht),
              rt = this._mergedTexturesMap[Ot];
            let ft, Kt = 0,
              it = 0;
            if (ht.coatRoughnessAnisotropy > 0) {
              if (Tt || rt) {
                const tt = rt ? this._exporter._materialExporter.getTextureInfo(rt) : null;
                Kt = ht.coatRoughnessAnisotropy, it = ht.geometryCoatTangentAngle, ft = tt || void 0
              } else {
                let tt = ht.coatRoughness,
                  Lt = ht.coatRoughnessAnisotropy;
                if (!ht._useGltfStyleAnisotropy) {
                  const pt = function(tt, pt) {
                    const ht = tt * tt,
                      Lt = ht * Math.sqrt(2 / (1 + (1 - pt) * (1 - pt))),
                      Rt = (1 - pt) * Lt;
                    return {
                      newBaseRoughness: Math.sqrt(Rt),
                      newAnisotropyStrength: Math.min(Math.sqrt((Lt - ht) / Math.max(1 - ht, 1e-4)), 1)
                    }
                  }(ht.coatRoughness, ht.coatRoughnessAnisotropy);
                  tt = pt.newBaseRoughness, Lt = pt.newAnisotropyStrength
                }
                pt.pbrMetallicRoughness && (pt.pbrMetallicRoughness.roughnessFactor = tt), Kt = Lt, it = ht.geometryCoatTangentAngle + .5 * Math.PI, ft = void 0
              }
              ht._useGltfStyleAnisotropy || (pt.extensions.KHR_materials_openpbr = {}, (Lt = this._exporter._glTF).extensionsUsed || (Lt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const qt = {
              coatFactor: ht.coatWeight,
              coatTexture: At ?? void 0,
              coatRoughnessFactor: ht.coatRoughness,
              coatRoughnessTexture: Ut ?? void 0,
              coatNormalTexture: Gt ?? void 0,
              coatColorFactor: ht.coatColor.bUt(),
              coatColorTexture: et ?? void 0,
              coatIor: 1.5 !== kt ? kt : void 0,
              coatDarkeningFactor: 1 !== mt ? mt : void 0,
              coatAnisotropyRotation: it,
              coatAnisotropyStrength: Kt,
              coatAnisotropyTexture: ft
            };
            null === qt.coatTexture && null === qt.coatRoughnessTexture && null === qt.coatRoughnessTexture && null === qt.coatAnisotropyTexture && null === qt.coatColorTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[sR] = qt
          }
          tt(pt)
        }))
      }
    }
    let PR = !1;

    function gR() {
      PR || (PR = !0, gL.RegisterExtension(sR, (tt => new uR(tt))))
    }
    gR();
    let FR = (() => {
      var tt, pt, ht, Lt, Rt, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, jt, lt, Xt, st, dt, Wt, Pt, gt, Ft, nt, vt, Zt, yt, Nt, wt, xt, Vt, ct, zt, Et, St, Jt, tp, pp, hp, Lp, Rp, Ap, bp, Up, Gp, ep, kp, mp, Tp, Op, rp, fp, Kp, ip, qp, op, Ip;
      let Qp, Yp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh, Mh, Ch, jh, lh, Xh, sh, dh, Wh, uh, Ph, gh, Fh, nh, vh, Zh, yh = Bp,
        Nh = [],
        wh = [],
        xh = [],
        Hh = [],
        Vh = [],
        ch = [],
        zh = [],
        ah = [],
        Eh = [],
        Sh = [],
        Jh = [],
        tL = [],
        pL = [],
        hL = [],
        LL = [],
        RL = [],
        AL = [],
        bL = [],
        UL = [],
        GL = [],
        eL = [],
        kL = [],
        mL = [],
        TL = [],
        OL = [],
        rL = [],
        fL = [],
        KL = [],
        iL = [],
        qL = [],
        oL = [],
        IL = [],
        QL = [],
        YL = [],
        BL = [],
        DL = [],
        ML = [],
        CL = [],
        jL = [],
        lL = [],
        XL = [],
        sL = [],
        dL = [],
        WL = [],
        uL = [],
        PL = [],
        gL = [],
        FL = [],
        nL = [],
        vL = [],
        ZL = [],
        yL = [],
        NL = [],
        wL = [],
        xL = [],
        HL = [],
        VL = [],
        cL = [],
        zL = [],
        aL = [],
        EL = [],
        SL = [],
        JL = [],
        tR = [],
        pR = [],
        hR = [],
        LR = [],
        RR = [],
        AR = [],
        bR = [],
        UR = [],
        GR = [],
        eR = [],
        kR = [],
        mR = [],
        TR = [],
        OR = [],
        rR = [],
        fR = [],
        KR = [],
        iR = [],
        qR = [],
        oR = [],
        IR = [],
        QR = [],
        YR = [],
        BR = [],
        DR = [],
        MR = [],
        CR = [],
        jR = [],
        lR = [],
        XR = [],
        sR = [],
        dR = [],
        WR = [],
        uR = [],
        PR = [],
        gR = [],
        FR = [],
        nR = [],
        vR = [],
        ZR = [],
        yR = [],
        NR = [],
        wR = [],
        xR = [],
        HR = [],
        VR = [],
        cR = [],
        zR = [],
        aR = [],
        ER = [],
        SR = [],
        JR = [],
        tA = [],
        pA = [],
        hA = [],
        LA = [],
        RA = [],
        AA = [],
        bA = [],
        UA = [],
        GA = [],
        eA = [],
        kA = [],
        mA = [],
        TA = [],
        OA = [],
        rA = [],
        fA = [],
        KA = [],
        iA = [];
      return tt = class extends yh {
        get directIntensity() {
          return (0, Mt.c)(this, pt, "f")
        }
        set directIntensity(tt) {
          (0, Mt.e)(this, pt, tt, "f")
        }
        get emissiveIntensity() {
          return (0, Mt.c)(this, ht, "f")
        }
        set emissiveIntensity(tt) {
          (0, Mt.e)(this, ht, tt, "f")
        }
        get environmentIntensity() {
          return (0, Mt.c)(this, Lt, "f")
        }
        set environmentIntensity(tt) {
          (0, Mt.e)(this, Lt, tt, "f")
        }
        get specularIntensity() {
          return (0, Mt.c)(this, Rt, "f")
        }
        set specularIntensity(tt) {
          (0, Mt.e)(this, Rt, tt, "f")
        }
        get disableBumpMap() {
          return (0, Mt.c)(this, bt, "f")
        }
        set disableBumpMap(tt) {
          (0, Mt.e)(this, bt, tt, "f")
        }
        get albedoTexture() {
          return (0, Mt.c)(this, Ut, "f")
        }
        set albedoTexture(tt) {
          (0, Mt.e)(this, Ut, tt, "f")
        }
        get baseWeightTexture() {
          return (0, Mt.c)(this, Gt, "f")
        }
        set baseWeightTexture(tt) {
          (0, Mt.e)(this, Gt, tt, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, Mt.c)(this, et, "f")
        }
        set baseDiffuseRoughnessTexture(tt) {
          (0, Mt.e)(this, et, tt, "f")
        }
        get ambientTexture() {
          return (0, Mt.c)(this, kt, "f")
        }
        set ambientTexture(tt) {
          (0, Mt.e)(this, kt, tt, "f")
        }
        get ambientTextureStrength() {
          return (0, Mt.c)(this, mt, "f")
        }
        set ambientTextureStrength(tt) {
          (0, Mt.e)(this, mt, tt, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, Mt.c)(this, Tt, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(tt) {
          (0, Mt.e)(this, Tt, tt, "f")
        }
        get opacityTexture() {
          return (0, Mt.c)(this, Ot, "f")
        }
        set opacityTexture(tt) {
          (0, Mt.e)(this, Ot, tt, "f")
        }
        get reflectionTexture() {
          return (0, Mt.c)(this, rt, "f")
        }
        set reflectionTexture(tt) {
          (0, Mt.e)(this, rt, tt, "f")
        }
        get emissiveTexture() {
          return (0, Mt.c)(this, ft, "f")
        }
        set emissiveTexture(tt) {
          (0, Mt.e)(this, ft, tt, "f")
        }
        get reflectivityTexture() {
          return (0, Mt.c)(this, Kt, "f")
        }
        set reflectivityTexture(tt) {
          (0, Mt.e)(this, Kt, tt, "f")
        }
        get metallicTexture() {
          return (0, Mt.c)(this, it, "f")
        }
        set metallicTexture(tt) {
          (0, Mt.e)(this, it, tt, "f")
        }
        get metallic() {
          return (0, Mt.c)(this, qt, "f")
        }
        set metallic(tt) {
          (0, Mt.e)(this, qt, tt, "f")
        }
        get roughness() {
          return (0, Mt.c)(this, ot, "f")
        }
        set roughness(tt) {
          (0, Mt.e)(this, ot, tt, "f")
        }
        get metallicF0Factor() {
          return (0, Mt.c)(this, It, "f")
        }
        set metallicF0Factor(tt) {
          (0, Mt.e)(this, It, tt, "f")
        }
        get metallicReflectanceColor() {
          return (0, Mt.c)(this, Qt, "f")
        }
        set metallicReflectanceColor(tt) {
          (0, Mt.e)(this, Qt, tt, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, Mt.c)(this, Yt, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(tt) {
          (0, Mt.e)(this, Yt, tt, "f")
        }
        get metallicReflectanceTexture() {
          return (0, Mt.c)(this, Bt, "f")
        }
        set metallicReflectanceTexture(tt) {
          (0, Mt.e)(this, Bt, tt, "f")
        }
        get reflectanceTexture() {
          return (0, Mt.c)(this, Dt, "f")
        }
        set reflectanceTexture(tt) {
          (0, Mt.e)(this, Dt, tt, "f")
        }
        get microSurfaceTexture() {
          return (0, Mt.c)(this, jt, "f")
        }
        set microSurfaceTexture(tt) {
          (0, Mt.e)(this, jt, tt, "f")
        }
        get bumpTexture() {
          return (0, Mt.c)(this, lt, "f")
        }
        set bumpTexture(tt) {
          (0, Mt.e)(this, lt, tt, "f")
        }
        get lightmapTexture() {
          return (0, Mt.c)(this, Xt, "f")
        }
        set lightmapTexture(tt) {
          (0, Mt.e)(this, Xt, tt, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(tt) {
          this.subSurface.refractionTexture = tt, tt ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, Mt.c)(this, st, "f")
        }
        set ambientColor(tt) {
          (0, Mt.e)(this, st, tt, "f")
        }
        get albedoColor() {
          return (0, Mt.c)(this, dt, "f")
        }
        set albedoColor(tt) {
          (0, Mt.e)(this, dt, tt, "f")
        }
        get baseWeight() {
          return (0, Mt.c)(this, Wt, "f")
        }
        set baseWeight(tt) {
          (0, Mt.e)(this, Wt, tt, "f")
        }
        get baseDiffuseRoughness() {
          return (0, Mt.c)(this, Pt, "f")
        }
        set baseDiffuseRoughness(tt) {
          (0, Mt.e)(this, Pt, tt, "f")
        }
        get reflectivityColor() {
          return (0, Mt.c)(this, gt, "f")
        }
        set reflectivityColor(tt) {
          (0, Mt.e)(this, gt, tt, "f")
        }
        get reflectionColor() {
          return (0, Mt.c)(this, Ft, "f")
        }
        set reflectionColor(tt) {
          (0, Mt.e)(this, Ft, tt, "f")
        }
        get emissiveColor() {
          return (0, Mt.c)(this, nt, "f")
        }
        set emissiveColor(tt) {
          (0, Mt.e)(this, nt, tt, "f")
        }
        get microSurface() {
          return (0, Mt.c)(this, vt, "f")
        }
        set microSurface(tt) {
          (0, Mt.e)(this, vt, tt, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(tt) {
          this.subSurface.indexOfRefraction = tt
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(tt) {
          this.subSurface.invertRefractionY = tt
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(tt) {
          this.subSurface.linkRefractionWithTransparency = tt, tt && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, Mt.c)(this, Zt, "f")
        }
        set useLightmapAsShadowmap(tt) {
          (0, Mt.e)(this, Zt, tt, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, Mt.c)(this, yt, "f")
        }
        set useAlphaFromAlbedoTexture(tt) {
          (0, Mt.e)(this, yt, tt, "f")
        }
        get forceAlphaTest() {
          return (0, Mt.c)(this, Nt, "f")
        }
        set forceAlphaTest(tt) {
          (0, Mt.e)(this, Nt, tt, "f")
        }
        get alphaCutOff() {
          return (0, Mt.c)(this, wt, "f")
        }
        set alphaCutOff(tt) {
          (0, Mt.e)(this, wt, tt, "f")
        }
        get useSpecularOverAlpha() {
          return (0, Mt.c)(this, xt, "f")
        }
        set useSpecularOverAlpha(tt) {
          (0, Mt.e)(this, xt, tt, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, Mt.c)(this, Vt, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(tt) {
          (0, Mt.e)(this, Vt, tt, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, Mt.c)(this, ct, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(tt) {
          (0, Mt.e)(this, ct, tt, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, Mt.c)(this, zt, "f")
        }
        set useRoughnessFromMetallicTextureGreen(tt) {
          (0, Mt.e)(this, zt, tt, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, Mt.c)(this, Et, "f")
        }
        set useMetallnessFromMetallicTextureBlue(tt) {
          (0, Mt.e)(this, Et, tt, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, Mt.c)(this, St, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(tt) {
          (0, Mt.e)(this, St, tt, "f")
        }
        get useAmbientInGrayScale() {
          return (0, Mt.c)(this, Jt, "f")
        }
        set useAmbientInGrayScale(tt) {
          (0, Mt.e)(this, Jt, tt, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, Mt.c)(this, tp, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(tt) {
          (0, Mt.e)(this, tp, tt, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === Bp.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(tt) {
          tt !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? Bp.LIGHTFALLOFF_PHYSICAL : Bp.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === Bp.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(tt) {
          tt !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? Bp.LIGHTFALLOFF_GLTF : Bp.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, Mt.c)(this, pp, "f")
        }
        set useRadianceOverAlpha(tt) {
          (0, Mt.e)(this, pp, tt, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, Mt.c)(this, hp, "f")
        }
        set useObjectSpaceNormalMap(tt) {
          (0, Mt.e)(this, hp, tt, "f")
        }
        get useParallax() {
          return (0, Mt.c)(this, Lp, "f")
        }
        set useParallax(tt) {
          (0, Mt.e)(this, Lp, tt, "f")
        }
        get useParallaxOcclusion() {
          return (0, Mt.c)(this, Rp, "f")
        }
        set useParallaxOcclusion(tt) {
          (0, Mt.e)(this, Rp, tt, "f")
        }
        get parallaxScaleBias() {
          return (0, Mt.c)(this, Ap, "f")
        }
        set parallaxScaleBias(tt) {
          (0, Mt.e)(this, Ap, tt, "f")
        }
        get disableLighting() {
          return (0, Mt.c)(this, bp, "f")
        }
        set disableLighting(tt) {
          (0, Mt.e)(this, bp, tt, "f")
        }
        get forceIrradianceInFragment() {
          return (0, Mt.c)(this, Up, "f")
        }
        set forceIrradianceInFragment(tt) {
          (0, Mt.e)(this, Up, tt, "f")
        }
        get maxSimultaneousLights() {
          return (0, Mt.c)(this, Gp, "f")
        }
        set maxSimultaneousLights(tt) {
          (0, Mt.e)(this, Gp, tt, "f")
        }
        get invertNormalMapX() {
          return (0, Mt.c)(this, ep, "f")
        }
        set invertNormalMapX(tt) {
          (0, Mt.e)(this, ep, tt, "f")
        }
        get invertNormalMapY() {
          return (0, Mt.c)(this, kp, "f")
        }
        set invertNormalMapY(tt) {
          (0, Mt.e)(this, kp, tt, "f")
        }
        get twoSidedLighting() {
          return (0, Mt.c)(this, mp, "f")
        }
        set twoSidedLighting(tt) {
          (0, Mt.e)(this, mp, tt, "f")
        }
        get useAlphaFresnel() {
          return (0, Mt.c)(this, Tp, "f")
        }
        set useAlphaFresnel(tt) {
          (0, Mt.e)(this, Tp, tt, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, Mt.c)(this, Op, "f")
        }
        set useLinearAlphaFresnel(tt) {
          (0, Mt.e)(this, Op, tt, "f")
        }
        get environmentBRDFTexture() {
          return (0, Mt.c)(this, rp, "f")
        }
        set environmentBRDFTexture(tt) {
          (0, Mt.e)(this, rp, tt, "f")
        }
        get forceNormalForward() {
          return (0, Mt.c)(this, fp, "f")
        }
        set forceNormalForward(tt) {
          (0, Mt.e)(this, fp, tt, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, Mt.c)(this, Kp, "f")
        }
        set enableSpecularAntiAliasing(tt) {
          (0, Mt.e)(this, Kp, tt, "f")
        }
        get useHorizonOcclusion() {
          return (0, Mt.c)(this, ip, "f")
        }
        set useHorizonOcclusion(tt) {
          (0, Mt.e)(this, ip, tt, "f")
        }
        get useRadianceOcclusion() {
          return (0, Mt.c)(this, qp, "f")
        }
        set useRadianceOcclusion(tt) {
          (0, Mt.e)(this, qp, tt, "f")
        }
        get unlit() {
          return (0, Mt.c)(this, op, "f")
        }
        set unlit(tt) {
          (0, Mt.e)(this, op, tt, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, Mt.c)(this, Ip, "f")
        }
        set applyDecalMapAfterDetailMap(tt) {
          (0, Mt.e)(this, Ip, tt, "f")
        }
        constructor(At, Ct) {
          super(At, Ct, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), pt.set(this, ((0, Mt.l)(this, Nh), (0, Mt.l)(this, wh, 1))), ht.set(this, ((0, Mt.l)(this, xh), (0, Mt.l)(this, Hh, 1))), Lt.set(this, ((0, Mt.l)(this, Vh), (0, Mt.l)(this, ch, 1))), Rt.set(this, ((0, Mt.l)(this, zh), (0, Mt.l)(this, ah, 1))), bt.set(this, ((0, Mt.l)(this, Eh), (0, Mt.l)(this, Sh, !1))), Ut.set(this, ((0, Mt.l)(this, Jh), (0, Mt.l)(this, tL, void 0))), Gt.set(this, ((0, Mt.l)(this, pL), (0, Mt.l)(this, hL, void 0))), et.set(this, ((0, Mt.l)(this, LL), (0, Mt.l)(this, RL, void 0))), kt.set(this, ((0, Mt.l)(this, AL), (0, Mt.l)(this, bL, void 0))), mt.set(this, ((0, Mt.l)(this, UL), (0, Mt.l)(this, GL, 1))), Tt.set(this, ((0, Mt.l)(this, eL), (0, Mt.l)(this, kL, tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), Ot.set(this, ((0, Mt.l)(this, mL), (0, Mt.l)(this, TL, void 0))), rt.set(this, ((0, Mt.l)(this, OL), (0, Mt.l)(this, rL, void 0))), ft.set(this, ((0, Mt.l)(this, fL), (0, Mt.l)(this, KL, void 0))), Kt.set(this, ((0, Mt.l)(this, iL), (0, Mt.l)(this, qL, void 0))), it.set(this, ((0, Mt.l)(this, oL), (0, Mt.l)(this, IL, void 0))), qt.set(this, ((0, Mt.l)(this, QL), (0, Mt.l)(this, YL, void 0))), ot.set(this, ((0, Mt.l)(this, BL), (0, Mt.l)(this, DL, void 0))), It.set(this, ((0, Mt.l)(this, ML), (0, Mt.l)(this, CL, 1))), Qt.set(this, ((0, Mt.l)(this, jL), (0, Mt.l)(this, lL, Ht.c.White()))), Yt.set(this, ((0, Mt.l)(this, XL), (0, Mt.l)(this, sL, !1))), Bt.set(this, ((0, Mt.l)(this, dL), (0, Mt.l)(this, WL, void 0))), Dt.set(this, ((0, Mt.l)(this, uL), (0, Mt.l)(this, PL, void 0))), jt.set(this, ((0, Mt.l)(this, gL), (0, Mt.l)(this, FL, void 0))), lt.set(this, ((0, Mt.l)(this, nL), (0, Mt.l)(this, vL, void 0))), Xt.set(this, ((0, Mt.l)(this, ZL), (0, Mt.l)(this, yL, void 0))), st.set(this, ((0, Mt.l)(this, NL), (0, Mt.l)(this, wL, new Ht.c(0, 0, 0)))), dt.set(this, ((0, Mt.l)(this, xL), (0, Mt.l)(this, HL, new Ht.c(1, 1, 1)))), Wt.set(this, ((0, Mt.l)(this, VL), (0, Mt.l)(this, cL, 1))), Pt.set(this, ((0, Mt.l)(this, zL), (0, Mt.l)(this, aL, void 0))), gt.set(this, ((0, Mt.l)(this, EL), (0, Mt.l)(this, SL, new Ht.c(1, 1, 1)))), Ft.set(this, ((0, Mt.l)(this, JL), (0, Mt.l)(this, tR, new Ht.c(1, 1, 1)))), nt.set(this, ((0, Mt.l)(this, pR), (0, Mt.l)(this, hR, new Ht.c(0, 0, 0)))), vt.set(this, ((0, Mt.l)(this, LR), (0, Mt.l)(this, RR, 1))), Zt.set(this, ((0, Mt.l)(this, AR), (0, Mt.l)(this, bR, !1))), yt.set(this, ((0, Mt.l)(this, UR), (0, Mt.l)(this, GR, !1))), Nt.set(this, ((0, Mt.l)(this, eR), (0, Mt.l)(this, kR, !1))), wt.set(this, ((0, Mt.l)(this, mR), (0, Mt.l)(this, TR, .4))), xt.set(this, ((0, Mt.l)(this, OR), (0, Mt.l)(this, rR, !0))), Vt.set(this, ((0, Mt.l)(this, fR), (0, Mt.l)(this, KR, !1))), ct.set(this, ((0, Mt.l)(this, iR), (0, Mt.l)(this, qR, !0))), zt.set(this, ((0, Mt.l)(this, oR), (0, Mt.l)(this, IR, !1))), Et.set(this, ((0, Mt.l)(this, QR), (0, Mt.l)(this, YR, !1))), St.set(this, ((0, Mt.l)(this, BR), (0, Mt.l)(this, DR, !1))), Jt.set(this, ((0, Mt.l)(this, MR), (0, Mt.l)(this, CR, !1))), tp.set(this, ((0, Mt.l)(this, jR), (0, Mt.l)(this, lR, !1))), pp.set(this, ((0, Mt.l)(this, XR), (0, Mt.l)(this, sR, !0))), hp.set(this, ((0, Mt.l)(this, dR), (0, Mt.l)(this, WR, !1))), Lp.set(this, ((0, Mt.l)(this, uR), (0, Mt.l)(this, PR, !1))), Rp.set(this, ((0, Mt.l)(this, gR), (0, Mt.l)(this, FR, !1))), Ap.set(this, ((0, Mt.l)(this, nR), (0, Mt.l)(this, vR, .05))), bp.set(this, ((0, Mt.l)(this, ZR), (0, Mt.l)(this, yR, !1))), Up.set(this, ((0, Mt.l)(this, NR), (0, Mt.l)(this, wR, !1))), Gp.set(this, ((0, Mt.l)(this, xR), (0, Mt.l)(this, HR, 4))), ep.set(this, ((0, Mt.l)(this, VR), (0, Mt.l)(this, cR, !1))), kp.set(this, ((0, Mt.l)(this, zR), (0, Mt.l)(this, aR, !1))), mp.set(this, ((0, Mt.l)(this, ER), (0, Mt.l)(this, SR, !1))), Tp.set(this, ((0, Mt.l)(this, JR), (0, Mt.l)(this, tA, !1))), Op.set(this, ((0, Mt.l)(this, pA), (0, Mt.l)(this, hA, !1))), rp.set(this, ((0, Mt.l)(this, LA), (0, Mt.l)(this, RA, null))), fp.set(this, ((0, Mt.l)(this, AA), (0, Mt.l)(this, bA, !1))), Kp.set(this, ((0, Mt.l)(this, UA), (0, Mt.l)(this, GA, !1))), ip.set(this, ((0, Mt.l)(this, eA), (0, Mt.l)(this, kA, !0))), qp.set(this, ((0, Mt.l)(this, mA), (0, Mt.l)(this, TA, !0))), op.set(this, ((0, Mt.l)(this, OA), (0, Mt.l)(this, rA, !1))), Ip.set(this, ((0, Mt.l)(this, fA), (0, Mt.l)(this, KA, !1))), (0, Mt.l)(this, iA), this._environmentBRDFTexture = ut(this.bJ())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(pt) {
          let ht = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Rt = Dp.d.Clone((() => new tt(pt, this.bJ())), this, {
            cloneTexturesOnlyOnce: ht
          });
          return Rt.id = pt, Rt.name = pt, this.stencil.copyTo(Rt.stencil), this._clonePlugins(Rt, Lt), Rt
        }
        serialize() {
          const tt = super.serialize();
          return tt.customType = "BABYLON.PBRMaterial", tt
        }
        static Parse(pt, ht, Lt) {
          const Rt = Dp.d.Parse((() => new tt(pt.name, ht)), pt, ht, Lt);
          return pt.stencil && Rt.stencil.parse(pt.stencil, ht, Lt), At.b._ParsePlugins(pt, Rt, ht, Lt), pt.clearCoat && Rt.clearCoat.parse(pt.clearCoat, ht, Lt), pt.anisotropy && Rt.anisotropy.parse(pt.anisotropy, ht, Lt), pt.brdf && Rt.brdf.parse(pt.brdf, ht, Lt), pt.sheen && Rt.sheen.parse(pt.sheen, ht, Lt), pt.subSurface && Rt.subSurface.parse(pt.subSurface, ht, Lt), pt.iridescence && Rt.iridescence.parse(pt.iridescence, ht, Lt), Rt
        }
      }, pt = new WeakMap, ht = new WeakMap, Lt = new WeakMap, Rt = new WeakMap, bt = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, et = new WeakMap, kt = new WeakMap, mt = new WeakMap, Tt = new WeakMap, Ot = new WeakMap, rt = new WeakMap, ft = new WeakMap, Kt = new WeakMap, it = new WeakMap, qt = new WeakMap, ot = new WeakMap, It = new WeakMap, Qt = new WeakMap, Yt = new WeakMap, Bt = new WeakMap, Dt = new WeakMap, jt = new WeakMap, lt = new WeakMap, Xt = new WeakMap, st = new WeakMap, dt = new WeakMap, Wt = new WeakMap, Pt = new WeakMap, gt = new WeakMap, Ft = new WeakMap, nt = new WeakMap, vt = new WeakMap, Zt = new WeakMap, yt = new WeakMap, Nt = new WeakMap, wt = new WeakMap, xt = new WeakMap, Vt = new WeakMap, ct = new WeakMap, zt = new WeakMap, Et = new WeakMap, St = new WeakMap, Jt = new WeakMap, tp = new WeakMap, pp = new WeakMap, hp = new WeakMap, Lp = new WeakMap, Rp = new WeakMap, Ap = new WeakMap, bp = new WeakMap, Up = new WeakMap, Gp = new WeakMap, ep = new WeakMap, kp = new WeakMap, mp = new WeakMap, Tp = new WeakMap, Op = new WeakMap, rp = new WeakMap, fp = new WeakMap, Kp = new WeakMap, ip = new WeakMap, qp = new WeakMap, op = new WeakMap, Ip = new WeakMap, (() => {
        const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(yh[Symbol.metadata] ?? null) : void 0;
        Qp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Yp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Mp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Cp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], jp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], lp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Xp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], sp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], dp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Wp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Pp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], gp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], Fp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], np = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], vp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Zp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], yp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Np = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], wp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], xp = [(0, Ct.m)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Hp = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], cp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], zp = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ap = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Ep = [(0, Ct.A)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty", null)], Sp = [(0, Ct.m)("ambient"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Jp = [(0, Ct.m)("albedo"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], th = [(0, Ct.I)("baseWeight"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ph = [(0, Ct.I)("baseDiffuseRoughness"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], hh = [(0, Ct.m)("reflectivity"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Lh = [(0, Ct.m)("reflection"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Rh = [(0, Ct.m)("emissive"), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Ah = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], bh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Uh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], Gh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], eh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], kh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], mh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Th = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Oh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], rh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], fh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Kh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], ih = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], qh = [(0, Ct.I)()], oh = [(0, Ct.I)()], Ih = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Qh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Yh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Bh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Dh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Mh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsLightsDirty")], Ch = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], jh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsLightsDirty")], lh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Xh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], sh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], dh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Wh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], uh = [(0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Ph = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], gh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], Fh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], nh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsTexturesDirty")], vh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], Zh = [(0, Ct.I)(), (0, Ct.g)("_markAllSubMeshesAsMiscDirty")], (0, Mt.h)(tt, null, Qp, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "directIntensity" in tt,
            get: tt => tt.directIntensity,
            set: (tt, pt) => {
              tt.directIntensity = pt
            }
          },
          metadata: pt
        }, wh, xh), (0, Mt.h)(tt, null, Yp, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "emissiveIntensity" in tt,
            get: tt => tt.emissiveIntensity,
            set: (tt, pt) => {
              tt.emissiveIntensity = pt
            }
          },
          metadata: pt
        }, Hh, Vh), (0, Mt.h)(tt, null, Mp, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "environmentIntensity" in tt,
            get: tt => tt.environmentIntensity,
            set: (tt, pt) => {
              tt.environmentIntensity = pt
            }
          },
          metadata: pt
        }, ch, zh), (0, Mt.h)(tt, null, Cp, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "specularIntensity" in tt,
            get: tt => tt.specularIntensity,
            set: (tt, pt) => {
              tt.specularIntensity = pt
            }
          },
          metadata: pt
        }, ah, Eh), (0, Mt.h)(tt, null, jp, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableBumpMap" in tt,
            get: tt => tt.disableBumpMap,
            set: (tt, pt) => {
              tt.disableBumpMap = pt
            }
          },
          metadata: pt
        }, Sh, Jh), (0, Mt.h)(tt, null, lp, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "albedoTexture" in tt,
            get: tt => tt.albedoTexture,
            set: (tt, pt) => {
              tt.albedoTexture = pt
            }
          },
          metadata: pt
        }, tL, pL), (0, Mt.h)(tt, null, Xp, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseWeightTexture" in tt,
            get: tt => tt.baseWeightTexture,
            set: (tt, pt) => {
              tt.baseWeightTexture = pt
            }
          },
          metadata: pt
        }, hL, LL), (0, Mt.h)(tt, null, sp, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseDiffuseRoughnessTexture" in tt,
            get: tt => tt.baseDiffuseRoughnessTexture,
            set: (tt, pt) => {
              tt.baseDiffuseRoughnessTexture = pt
            }
          },
          metadata: pt
        }, RL, AL), (0, Mt.h)(tt, null, dp, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientTexture" in tt,
            get: tt => tt.ambientTexture,
            set: (tt, pt) => {
              tt.ambientTexture = pt
            }
          },
          metadata: pt
        }, bL, UL), (0, Mt.h)(tt, null, Wp, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientTextureStrength" in tt,
            get: tt => tt.ambientTextureStrength,
            set: (tt, pt) => {
              tt.ambientTextureStrength = pt
            }
          },
          metadata: pt
        }, GL, eL), (0, Mt.h)(tt, null, Pp, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientTextureImpactOnAnalyticalLights" in tt,
            get: tt => tt.ambientTextureImpactOnAnalyticalLights,
            set: (tt, pt) => {
              tt.ambientTextureImpactOnAnalyticalLights = pt
            }
          },
          metadata: pt
        }, kL, mL), (0, Mt.h)(tt, null, gp, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "opacityTexture" in tt,
            get: tt => tt.opacityTexture,
            set: (tt, pt) => {
              tt.opacityTexture = pt
            }
          },
          metadata: pt
        }, TL, OL), (0, Mt.h)(tt, null, Fp, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectionTexture" in tt,
            get: tt => tt.reflectionTexture,
            set: (tt, pt) => {
              tt.reflectionTexture = pt
            }
          },
          metadata: pt
        }, rL, fL), (0, Mt.h)(tt, null, np, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "emissiveTexture" in tt,
            get: tt => tt.emissiveTexture,
            set: (tt, pt) => {
              tt.emissiveTexture = pt
            }
          },
          metadata: pt
        }, KL, iL), (0, Mt.h)(tt, null, vp, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectivityTexture" in tt,
            get: tt => tt.reflectivityTexture,
            set: (tt, pt) => {
              tt.reflectivityTexture = pt
            }
          },
          metadata: pt
        }, qL, oL), (0, Mt.h)(tt, null, Zp, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicTexture" in tt,
            get: tt => tt.metallicTexture,
            set: (tt, pt) => {
              tt.metallicTexture = pt
            }
          },
          metadata: pt
        }, IL, QL), (0, Mt.h)(tt, null, yp, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallic" in tt,
            get: tt => tt.metallic,
            set: (tt, pt) => {
              tt.metallic = pt
            }
          },
          metadata: pt
        }, YL, BL), (0, Mt.h)(tt, null, Np, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughness" in tt,
            get: tt => tt.roughness,
            set: (tt, pt) => {
              tt.roughness = pt
            }
          },
          metadata: pt
        }, DL, ML), (0, Mt.h)(tt, null, wp, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicF0Factor" in tt,
            get: tt => tt.metallicF0Factor,
            set: (tt, pt) => {
              tt.metallicF0Factor = pt
            }
          },
          metadata: pt
        }, CL, jL), (0, Mt.h)(tt, null, xp, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicReflectanceColor" in tt,
            get: tt => tt.metallicReflectanceColor,
            set: (tt, pt) => {
              tt.metallicReflectanceColor = pt
            }
          },
          metadata: pt
        }, lL, XL), (0, Mt.h)(tt, null, Hp, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useOnlyMetallicFromMetallicReflectanceTexture" in tt,
            get: tt => tt.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (tt, pt) => {
              tt.useOnlyMetallicFromMetallicReflectanceTexture = pt
            }
          },
          metadata: pt
        }, sL, dL), (0, Mt.h)(tt, null, Vp, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicReflectanceTexture" in tt,
            get: tt => tt.metallicReflectanceTexture,
            set: (tt, pt) => {
              tt.metallicReflectanceTexture = pt
            }
          },
          metadata: pt
        }, WL, uL), (0, Mt.h)(tt, null, cp, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectanceTexture" in tt,
            get: tt => tt.reflectanceTexture,
            set: (tt, pt) => {
              tt.reflectanceTexture = pt
            }
          },
          metadata: pt
        }, PL, gL), (0, Mt.h)(tt, null, zp, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "microSurfaceTexture" in tt,
            get: tt => tt.microSurfaceTexture,
            set: (tt, pt) => {
              tt.microSurfaceTexture = pt
            }
          },
          metadata: pt
        }, FL, nL), (0, Mt.h)(tt, null, ap, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "bumpTexture" in tt,
            get: tt => tt.bumpTexture,
            set: (tt, pt) => {
              tt.bumpTexture = pt
            }
          },
          metadata: pt
        }, vL, ZL), (0, Mt.h)(tt, null, Ep, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "lightmapTexture" in tt,
            get: tt => tt.lightmapTexture,
            set: (tt, pt) => {
              tt.lightmapTexture = pt
            }
          },
          metadata: pt
        }, yL, NL), (0, Mt.h)(tt, null, Sp, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientColor" in tt,
            get: tt => tt.ambientColor,
            set: (tt, pt) => {
              tt.ambientColor = pt
            }
          },
          metadata: pt
        }, wL, xL), (0, Mt.h)(tt, null, Jp, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "albedoColor" in tt,
            get: tt => tt.albedoColor,
            set: (tt, pt) => {
              tt.albedoColor = pt
            }
          },
          metadata: pt
        }, HL, VL), (0, Mt.h)(tt, null, th, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseWeight" in tt,
            get: tt => tt.baseWeight,
            set: (tt, pt) => {
              tt.baseWeight = pt
            }
          },
          metadata: pt
        }, cL, zL), (0, Mt.h)(tt, null, ph, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseDiffuseRoughness" in tt,
            get: tt => tt.baseDiffuseRoughness,
            set: (tt, pt) => {
              tt.baseDiffuseRoughness = pt
            }
          },
          metadata: pt
        }, aL, EL), (0, Mt.h)(tt, null, hh, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectivityColor" in tt,
            get: tt => tt.reflectivityColor,
            set: (tt, pt) => {
              tt.reflectivityColor = pt
            }
          },
          metadata: pt
        }, SL, JL), (0, Mt.h)(tt, null, Lh, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectionColor" in tt,
            get: tt => tt.reflectionColor,
            set: (tt, pt) => {
              tt.reflectionColor = pt
            }
          },
          metadata: pt
        }, tR, pR), (0, Mt.h)(tt, null, Rh, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "emissiveColor" in tt,
            get: tt => tt.emissiveColor,
            set: (tt, pt) => {
              tt.emissiveColor = pt
            }
          },
          metadata: pt
        }, hR, LR), (0, Mt.h)(tt, null, Ah, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: tt => "microSurface" in tt,
            get: tt => tt.microSurface,
            set: (tt, pt) => {
              tt.microSurface = pt
            }
          },
          metadata: pt
        }, RR, AR), (0, Mt.h)(tt, null, bh, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLightmapAsShadowmap" in tt,
            get: tt => tt.useLightmapAsShadowmap,
            set: (tt, pt) => {
              tt.useLightmapAsShadowmap = pt
            }
          },
          metadata: pt
        }, bR, UR), (0, Mt.h)(tt, null, Uh, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlphaFromAlbedoTexture" in tt,
            get: tt => tt.useAlphaFromAlbedoTexture,
            set: (tt, pt) => {
              tt.useAlphaFromAlbedoTexture = pt
            }
          },
          metadata: pt
        }, GR, eR), (0, Mt.h)(tt, null, Gh, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceAlphaTest" in tt,
            get: tt => tt.forceAlphaTest,
            set: (tt, pt) => {
              tt.forceAlphaTest = pt
            }
          },
          metadata: pt
        }, kR, mR), (0, Mt.h)(tt, null, eh, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: tt => "alphaCutOff" in tt,
            get: tt => tt.alphaCutOff,
            set: (tt, pt) => {
              tt.alphaCutOff = pt
            }
          },
          metadata: pt
        }, TR, OR), (0, Mt.h)(tt, null, kh, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSpecularOverAlpha" in tt,
            get: tt => tt.useSpecularOverAlpha,
            set: (tt, pt) => {
              tt.useSpecularOverAlpha = pt
            }
          },
          metadata: pt
        }, rR, fR), (0, Mt.h)(tt, null, mh, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useMicroSurfaceFromReflectivityMapAlpha" in tt,
            get: tt => tt.useMicroSurfaceFromReflectivityMapAlpha,
            set: (tt, pt) => {
              tt.useMicroSurfaceFromReflectivityMapAlpha = pt
            }
          },
          metadata: pt
        }, KR, iR), (0, Mt.h)(tt, null, Th, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMetallicTextureAlpha" in tt,
            get: tt => tt.useRoughnessFromMetallicTextureAlpha,
            set: (tt, pt) => {
              tt.useRoughnessFromMetallicTextureAlpha = pt
            }
          },
          metadata: pt
        }, qR, oR), (0, Mt.h)(tt, null, Oh, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMetallicTextureGreen" in tt,
            get: tt => tt.useRoughnessFromMetallicTextureGreen,
            set: (tt, pt) => {
              tt.useRoughnessFromMetallicTextureGreen = pt
            }
          },
          metadata: pt
        }, IR, QR), (0, Mt.h)(tt, null, rh, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: tt => "useMetallnessFromMetallicTextureBlue" in tt,
            get: tt => tt.useMetallnessFromMetallicTextureBlue,
            set: (tt, pt) => {
              tt.useMetallnessFromMetallicTextureBlue = pt
            }
          },
          metadata: pt
        }, YR, BR), (0, Mt.h)(tt, null, fh, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAmbientOcclusionFromMetallicTextureRed" in tt,
            get: tt => tt.useAmbientOcclusionFromMetallicTextureRed,
            set: (tt, pt) => {
              tt.useAmbientOcclusionFromMetallicTextureRed = pt
            }
          },
          metadata: pt
        }, DR, MR), (0, Mt.h)(tt, null, Kh, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAmbientInGrayScale" in tt,
            get: tt => tt.useAmbientInGrayScale,
            set: (tt, pt) => {
              tt.useAmbientInGrayScale = pt
            }
          },
          metadata: pt
        }, CR, jR), (0, Mt.h)(tt, null, ih, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAutoMicroSurfaceFromReflectivityMap" in tt,
            get: tt => tt.useAutoMicroSurfaceFromReflectivityMap,
            set: (tt, pt) => {
              tt.useAutoMicroSurfaceFromReflectivityMap = pt
            }
          },
          metadata: pt
        }, lR, XR), (0, Mt.h)(tt, null, qh, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: tt => "usePhysicalLightFalloff" in tt,
            get: tt => tt.usePhysicalLightFalloff
          },
          metadata: pt
        }, null, Nh), (0, Mt.h)(tt, null, oh, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: tt => "useGLTFLightFalloff" in tt,
            get: tt => tt.useGLTFLightFalloff
          },
          metadata: pt
        }, null, Nh), (0, Mt.h)(tt, null, Ih, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRadianceOverAlpha" in tt,
            get: tt => tt.useRadianceOverAlpha,
            set: (tt, pt) => {
              tt.useRadianceOverAlpha = pt
            }
          },
          metadata: pt
        }, sR, dR), (0, Mt.h)(tt, null, Qh, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "useObjectSpaceNormalMap" in tt,
            get: tt => tt.useObjectSpaceNormalMap,
            set: (tt, pt) => {
              tt.useObjectSpaceNormalMap = pt
            }
          },
          metadata: pt
        }, WR, uR), (0, Mt.h)(tt, null, Yh, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: tt => "useParallax" in tt,
            get: tt => tt.useParallax,
            set: (tt, pt) => {
              tt.useParallax = pt
            }
          },
          metadata: pt
        }, PR, gR), (0, Mt.h)(tt, null, Bh, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: tt => "useParallaxOcclusion" in tt,
            get: tt => tt.useParallaxOcclusion,
            set: (tt, pt) => {
              tt.useParallaxOcclusion = pt
            }
          },
          metadata: pt
        }, FR, nR), (0, Mt.h)(tt, null, Dh, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: tt => "parallaxScaleBias" in tt,
            get: tt => tt.parallaxScaleBias,
            set: (tt, pt) => {
              tt.parallaxScaleBias = pt
            }
          },
          metadata: pt
        }, vR, ZR), (0, Mt.h)(tt, null, Mh, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableLighting" in tt,
            get: tt => tt.disableLighting,
            set: (tt, pt) => {
              tt.disableLighting = pt
            }
          },
          metadata: pt
        }, yR, NR), (0, Mt.h)(tt, null, Ch, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceIrradianceInFragment" in tt,
            get: tt => tt.forceIrradianceInFragment,
            set: (tt, pt) => {
              tt.forceIrradianceInFragment = pt
            }
          },
          metadata: pt
        }, wR, xR), (0, Mt.h)(tt, null, jh, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: tt => "maxSimultaneousLights" in tt,
            get: tt => tt.maxSimultaneousLights,
            set: (tt, pt) => {
              tt.maxSimultaneousLights = pt
            }
          },
          metadata: pt
        }, HR, VR), (0, Mt.h)(tt, null, lh, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertNormalMapX" in tt,
            get: tt => tt.invertNormalMapX,
            set: (tt, pt) => {
              tt.invertNormalMapX = pt
            }
          },
          metadata: pt
        }, cR, zR), (0, Mt.h)(tt, null, Xh, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertNormalMapY" in tt,
            get: tt => tt.invertNormalMapY,
            set: (tt, pt) => {
              tt.invertNormalMapY = pt
            }
          },
          metadata: pt
        }, aR, ER), (0, Mt.h)(tt, null, sh, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: tt => "twoSidedLighting" in tt,
            get: tt => tt.twoSidedLighting,
            set: (tt, pt) => {
              tt.twoSidedLighting = pt
            }
          },
          metadata: pt
        }, SR, JR), (0, Mt.h)(tt, null, dh, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlphaFresnel" in tt,
            get: tt => tt.useAlphaFresnel,
            set: (tt, pt) => {
              tt.useAlphaFresnel = pt
            }
          },
          metadata: pt
        }, tA, pA), (0, Mt.h)(tt, null, Wh, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLinearAlphaFresnel" in tt,
            get: tt => tt.useLinearAlphaFresnel,
            set: (tt, pt) => {
              tt.useLinearAlphaFresnel = pt
            }
          },
          metadata: pt
        }, hA, LA), (0, Mt.h)(tt, null, uh, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "environmentBRDFTexture" in tt,
            get: tt => tt.environmentBRDFTexture,
            set: (tt, pt) => {
              tt.environmentBRDFTexture = pt
            }
          },
          metadata: pt
        }, RA, AA), (0, Mt.h)(tt, null, Ph, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceNormalForward" in tt,
            get: tt => tt.forceNormalForward,
            set: (tt, pt) => {
              tt.forceNormalForward = pt
            }
          },
          metadata: pt
        }, bA, UA), (0, Mt.h)(tt, null, gh, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: tt => "enableSpecularAntiAliasing" in tt,
            get: tt => tt.enableSpecularAntiAliasing,
            set: (tt, pt) => {
              tt.enableSpecularAntiAliasing = pt
            }
          },
          metadata: pt
        }, GA, eA), (0, Mt.h)(tt, null, Fh, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: tt => "useHorizonOcclusion" in tt,
            get: tt => tt.useHorizonOcclusion,
            set: (tt, pt) => {
              tt.useHorizonOcclusion = pt
            }
          },
          metadata: pt
        }, kA, mA), (0, Mt.h)(tt, null, nh, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRadianceOcclusion" in tt,
            get: tt => tt.useRadianceOcclusion,
            set: (tt, pt) => {
              tt.useRadianceOcclusion = pt
            }
          },
          metadata: pt
        }, TA, OA), (0, Mt.h)(tt, null, vh, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: tt => "unlit" in tt,
            get: tt => tt.unlit,
            set: (tt, pt) => {
              tt.unlit = pt
            }
          },
          metadata: pt
        }, rA, fA), (0, Mt.h)(tt, null, Zh, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "applyDecalMapAfterDetailMap" in tt,
            get: tt => tt.applyDecalMapAfterDetailMap,
            set: (tt, pt) => {
              tt.applyDecalMapAfterDetailMap = pt
            }
          },
          metadata: pt
        }, KA, iA), pt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pt
        })
      })(), tt.PBRMATERIAL_OPAQUE = Bp.PBRMATERIAL_OPAQUE, tt.PBRMATERIAL_ALPHATEST = Bp.PBRMATERIAL_ALPHATEST, tt.PBRMATERIAL_ALPHABLEND = Bp.PBRMATERIAL_ALPHABLEND, tt.PBRMATERIAL_ALPHATESTANDBLEND = Bp.PBRMATERIAL_ALPHATESTANDBLEND, tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = Bp.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, tt
    })();
    const nR = "KHR_materials_diffuse_transmission";

    function vR(tt, pt) {
      const ht = pt.subSurface;
      let Lt = null;
      return ht.translucencyIntensityTexture ? Lt = ht.translucencyIntensityTexture : ht.thicknessTexture && ht.useMaskFromThicknessTexture && (Lt = ht.thicknessTexture), Lt && !ht.useGltfStyleTextures ? (jt.c.Warn(`${tt}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${pt.name}`, 1), null) : Lt
    }
    class ZR {
      constructor(tt) {
        this.name = nR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof FR && this._isExtensionEnabled(ht)) {
          const pt = vR(tt, ht);
          return pt && Lt.push(pt), ht.subSurface.translucencyColorTexture && Lt.push(ht.subSurface.translucencyColorTexture), Lt
        }
        return Lt
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const pt = tt.subSurface;
        return !!pt.isTranslucencyEnabled && (!tt.unlit && !pt.useAlbedoToTintTranslucency && pt.useGltfStyleTextures && 1 === pt.volumeIndexOfRefraction && 0 === pt.minimumThickness && 0 === pt.maximumThickness)
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((Lt => {
          if (ht instanceof FR && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0;
            const Lt = ht.subSurface,
              Rt = vR(tt, ht),
              At = 0 == Lt.translucencyIntensity ? void 0 : Lt.translucencyIntensity,
              bt = this._exporter._materialExporter.getTextureInfo(Rt) ?? void 0,
              Ut = !Lt.translucencyColor || Lt.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : Lt.translucencyColor.bUt(),
              Gt = this._exporter._materialExporter.getTextureInfo(Lt.translucencyColorTexture) ?? void 0,
              et = {
                diffuseTransmissionFactor: At,
                diffuseTransmissionTexture: bt,
                diffuseTransmissionColorFactor: Ut,
                diffuseTransmissionColorTexture: Gt
              };
            (bt || Gt) && this._exporter._materialNeedsUVsSet.add(ht), pt.extensions = pt.extensions || {}, pt.extensions[nR] = et
          }
          Lt(pt)
        }))
      }
    }
    let yR = !1;

    function NR() {
      yR || (yR = !0, gL.RegisterExtension(nR, (tt => new ZR(tt))))
    }
    NR();
    const wR = "KHR_materials_dispersion";
    class xR {
      constructor() {
        this.name = wR, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const pt = tt.subSurface;
        return !(!pt.isRefractionEnabled && !pt.isDispersionEnabled)
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          if (ht instanceof FR && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0;
            const tt = {
              dispersion: ht.subSurface.dispersion
            };
            pt.extensions = pt.extensions || {}, pt.extensions[wR] = tt
          }
          tt(pt)
        }))
      }
    }
    let HR = !1;

    function VR() {
      HR || (HR = !0, gL.RegisterExtension(wR, (() => new xR)))
    }
    VR();
    const cR = "KHR_materials_emissive_strength";
    class zR {
      constructor() {
        this.name = cR, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(tt, pt, ht) {
        return await new Promise((tt => {
          if (!(ht instanceof FR)) return tt(pt);
          const Lt = ht.emissiveColor.scale(ht.emissiveIntensity),
            Rt = Math.max(...Lt.bUt());
          if (Rt > 1) {
            pt.emissiveFactor = Lt.scale(1 / Rt).bUt(), this._wasUsed = !0;
            const tt = {
              emissiveStrength: Rt
            };
            pt.extensions || (pt.extensions = {}), pt.extensions[cR] = tt
          } else pt.emissiveFactor = Lt.bUt();
          return tt(pt)
        }))
      }
    }
    let aR = !1;

    function ER() {
      aR || (aR = !0, gL.RegisterExtension(cR, (() => new zR)))
    }
    ER();
    const SR = "KHR_materials_ior";
    class JR {
      constructor() {
        this.name = SR, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(tt) {
        return !tt.unlit && (tt instanceof th ? 1.5 != tt.specularIor : tt instanceof FR && (void 0 != tt.indexOfRefraction && 1.5 != tt.indexOfRefraction))
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          if (ht instanceof FR && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0;
            const tt = {
              ior: ht.indexOfRefraction
            };
            pt.extensions = pt.extensions || {}, pt.extensions[SR] = tt
          } else if (ht instanceof th && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0;
            const tt = {
              ior: ht.specularIor
            };
            pt.extensions = pt.extensions || {}, pt.extensions[SR] = tt
          }
          tt(pt)
        }))
      }
    }
    let tA = !1;

    function pA() {
      tA || (tA = !0, gL.RegisterExtension(SR, (() => new JR)))
    }
    pA();
    const hA = "KHR_materials_iridescence";
    class LA {
      constructor(tt) {
        this.name = hA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof Bp) {
          if (ht.iridescence.isEnabled) return ht.iridescence.texture && Lt.push(ht.iridescence.texture), ht.iridescence.thicknessTexture && ht.iridescence.thicknessTexture !== ht.iridescence.texture && Lt.push(ht.iridescence.thicknessTexture), Lt
        } else if (ht instanceof th && ht.thinFilmWeight > 0) return ht.thinFilmWeightTexture && Lt.push(ht.thinFilmWeightTexture), ht.thinFilmThicknessTexture && ht.thinFilmThicknessTexture !== ht.thinFilmWeightTexture && Lt.push(ht.thinFilmThicknessTexture), Lt;
        return []
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          if (ht instanceof Bp) {
            if (!ht.iridescence.isEnabled) return void tt(pt);
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            const Lt = this._exporter._materialExporter.getTextureInfo(ht.iridescence.texture),
              Rt = this._exporter._materialExporter.getTextureInfo(ht.iridescence.thicknessTexture),
              At = {
                iridescenceFactor: ht.iridescence.intensity,
                iridescenceIor: ht.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: ht.iridescence.minimumThickness,
                iridescenceThicknessMaximum: ht.iridescence.maximumThickness,
                iridescenceTexture: Lt ?? void 0,
                iridescenceThicknessTexture: Rt ?? void 0
              };
            null === At.iridescenceTexture && null === At.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[hA] = At
          } else if (ht instanceof th) {
            if (ht.thinFilmWeight <= 0) return void tt(pt);
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            const Lt = this._exporter._materialExporter.getTextureInfo(ht.thinFilmWeightTexture),
              Rt = this._exporter._materialExporter.getTextureInfo(ht.thinFilmThicknessTexture),
              At = {
                iridescenceFactor: ht.thinFilmWeight,
                iridescenceIor: ht.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * ht.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * ht.thinFilmThickness,
                iridescenceTexture: Lt ?? void 0,
                iridescenceThicknessTexture: Rt ?? void 0
              };
            null === At.iridescenceTexture && null === At.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[hA] = At
          }
          tt(pt)
        }))
      }
    }
    let RA = !1;

    function AA() {
      RA || (RA = !0, gL.RegisterExtension(hA, (tt => new LA(tt))))
    }
    AA();
    const bA = "KHR_materials_sheen";
    class UA {
      constructor(tt) {
        this.name = bA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        return ht instanceof FR && ht.sheen.isEnabled && ht.sheen.texture ? [ht.sheen.texture] : []
      }
      async postExportMaterialAsync(tt, pt, ht) {
        return await new Promise((tt => {
          if (ht instanceof FR) {
            if (!ht.sheen.isEnabled) return void tt(pt);
            this._wasUsed = !0, null == pt.extensions && (pt.extensions = {});
            const Lt = {
              sheenColorFactor: ht.sheen.color.bUt(),
              sheenRoughnessFactor: ht.sheen.roughness ?? 0
            };
            null === Lt.sheenColorTexture && null === Lt.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ht), ht.sheen.texture && (Lt.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(ht.sheen.texture) ?? void 0), ht.sheen.textureRoughness && !ht.sheen.useRoughnessFromMainTexture ? Lt.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(ht.sheen.textureRoughness) ?? void 0 : ht.sheen.texture && ht.sheen.useRoughnessFromMainTexture && (Lt.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(ht.sheen.texture) ?? void 0), pt.extensions[bA] = Lt
          }
          tt(pt)
        }))
      }
    }
    let GA = !1;

    function eA() {
      GA || (GA = !0, gL.RegisterExtension(bA, (tt => new UA(tt))))
    }
    eA();
    const kA = "KHR_materials_fuzz";

    function mA(tt, pt) {
      const ht = new Xt.d(pt.name, pt.bJ());
      return ht._texture = tt, ht.coordinatesIndex = pt.coordinatesIndex, pt instanceof Xt.d && (ht.uOffset = pt.uOffset, ht.vOffset = pt.vOffset, ht.uScale = pt.uScale, ht.vScale = pt.vScale, ht.wAng = pt.wAng), ht.wrapU = pt.wrapU, ht.wrapV = pt.wrapV, ht
    }
    class TA {
      constructor(tt) {
        this.name = kA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = tt
      }
      dispose() {
        for (const tt of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[tt].dispose()
        }
        this._mergedTexturesMap = {};
        for (const tt of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[tt].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        if (ht instanceof th) {
          const tt = [];
          if (ht.fuzzWeight > 0) {
            ht.fuzzWeightTexture && tt.push(ht.fuzzWeightTexture);
            let pt = !1;
            if (ht.fuzzRoughnessTexture && (ht._useFuzzRoughnessFromTextureAlpha ? tt.push(ht.fuzzRoughnessTexture) : pt = !0), ht.fuzzColorTexture && !pt && tt.push(ht.fuzzColorTexture), pt) {
              const pt = function(tt) {
                const pt = tt.fuzzColorTexture,
                  ht = pt && pt.getInternalTexture() ? pt.getInternalTexture().uniqueId : "NoFuzzColor",
                  Lt = tt.fuzzRoughnessTexture;
                return `FuzzColor_${ht}_FuzzRoughness_${Lt&&Lt.getInternalTexture()?Lt.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(ht);
              if (!this._cachedInternalTexturesMap[pt]) {
                const tt = await async function(tt) {
                  const pt = tt.bJ(),
                    ht = tt.fuzzColorTexture,
                    Lt = tt.fuzzRoughnessTexture;
                  return ht || Lt ? (await Gh("FuzzTexture", mh(ht ? eh(ht, 0) : kh(1), ht ? eh(ht, 1) : kh(1), ht ? eh(ht, 2) : kh(1), Lt ? eh(Lt, tt._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : kh(1)), pt)).getInternalTexture() : null
                }(ht);
                tt && (this._cachedInternalTexturesMap[pt] = tt)
              }
              this._cachedInternalTexturesMap[pt] && (ht.fuzzColorTexture && (this._mergedTexturesMap[ht.fuzzColorTexture.uniqueId] = mA(this._cachedInternalTexturesMap[pt], ht.fuzzColorTexture), tt.push(this._mergedTexturesMap[ht.fuzzColorTexture.uniqueId])), ht.fuzzRoughnessTexture && (this._mergedTexturesMap[ht.fuzzRoughnessTexture.uniqueId] = mA(this._cachedInternalTexturesMap[pt], ht.fuzzRoughnessTexture), tt.push(this._mergedTexturesMap[ht.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return tt
        }
        return []
      }
      async postExportMaterialAsync(tt, pt, ht) {
        return await new Promise((tt => {
          if (ht instanceof th) {
            if (0 == ht.fuzzWeight) return void tt(pt);
            this._wasUsed = !0, null == pt.extensions && (pt.extensions = {});
            const Lt = {
              fuzzFactor: ht.fuzzWeight,
              fuzzColorFactor: ht.fuzzColor.bUt(),
              fuzzRoughnessFactor: ht.fuzzRoughness
            };
            let Rt, At;
            ht.fuzzWeightTexture && (Lt.fuzzTexture = this._exporter._materialExporter.getTextureInfo(ht.fuzzWeightTexture) ?? void 0), ht.fuzzColorTexture && (Rt = this._mergedTexturesMap[ht.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[ht.fuzzColorTexture.uniqueId] : ht.fuzzColorTexture, Lt.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(Rt) ?? void 0), ht.fuzzRoughnessTexture && (At = this._mergedTexturesMap[ht.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[ht.fuzzRoughnessTexture.uniqueId] : ht.fuzzRoughnessTexture, Lt.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(At) ?? void 0), null === Lt.fuzzColorTexture && null === Lt.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[kA] = Lt
          }
          tt(pt)
        }))
      }
    }
    let OA = !1;

    function rA() {
      OA || (OA = !0, gL.RegisterExtension(kA, (tt => new TA(tt))))
    }
    rA();
    const fA = "KHR_materials_specular";
    class KA {
      constructor(tt) {
        this.name = fA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        return ht instanceof FR && this._isExtensionEnabled(ht) ? (ht.metallicReflectanceTexture && Lt.push(ht.metallicReflectanceTexture), ht.reflectanceTexture && Lt.push(ht.reflectanceTexture), Lt) : Lt
      }
      _isExtensionEnabled(tt) {
        return !tt.unlit && (void 0 != tt.metallicF0Factor && 1 != tt.metallicF0Factor || void 0 != tt.metallicReflectanceColor && !tt.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(tt))
      }
      _hasTexturesExtension(tt) {
        return null != tt.metallicReflectanceTexture || null != tt.reflectanceTexture
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          var Lt;
          if (ht instanceof FR && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0, pt.extensions = pt.extensions || {};
            const tt = this._exporter._materialExporter.getTextureInfo(ht.metallicReflectanceTexture) ?? void 0,
              Lt = this._exporter._materialExporter.getTextureInfo(ht.reflectanceTexture) ?? void 0,
              Rt = {
                specularFactor: 1 == ht.metallicF0Factor ? void 0 : ht.metallicF0Factor,
                specularTexture: tt,
                specularColorFactor: ht.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : ht.metallicReflectanceColor.bUt(),
                specularColorTexture: Lt
              };
            this._hasTexturesExtension(ht) && this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[fA] = Rt
          } else if (ht instanceof th) {
            pt.extensions = pt.extensions || {};
            const Rt = this._exporter._materialExporter.getTextureInfo(ht.specularWeightTexture) ?? void 0,
              At = this._exporter._materialExporter.getTextureInfo(ht.specularColorTexture) ?? void 0,
              bt = 1 == ht.specularWeight ? void 0 : ht.specularWeight,
              Ut = ht.specularColor.equalsFloats(1, 1, 1) ? void 0 : ht.specularColor.bUt();
            if (!At && !Rt && void 0 === bt && void 0 === Ut) return tt(pt);
            this._wasUsed = !0;
            const Gt = {
                specularEdgeColorEnabled: !0
              },
              et = {
                specularFactor: bt,
                specularTexture: Rt,
                specularColorFactor: Ut,
                specularColorTexture: At,
                extensions: {}
              };
            et.extensions.EXT_materials_specular_edge_color = Gt, (Lt = this._exporter._glTF).extensionsUsed || (Lt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (Rt || At) && this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[fA] = et
          }
          tt(pt)
        }))
      }
    }
    let iA = !1;

    function qA() {
      iA || (iA = !0, gL.RegisterExtension(fA, (tt => new KA(tt))))
    }
    qA();
    const oA = "KHR_materials_transmission";
    class IA {
      constructor(tt) {
        this.name = oA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof FR) {
          if (this._isExtensionEnabled(ht)) return ht.subSurface.refractionIntensityTexture && ht.subSurface.useGltfStyleTextures && Lt.push(ht.subSurface.refractionIntensityTexture), Lt
        } else ht instanceof th && (ht.transmissionWeight > 0 && ht.transmissionWeightTexture && (Lt.push(ht.transmissionWeightTexture), ht.transmissionColorTexture && Lt.push(ht.transmissionColorTexture)), ht.subsurfaceWeight > 0 && ht.subsurfaceWeightTexture && Lt.push(ht.subsurfaceWeightTexture));
        return Lt
      }
      _isExtensionEnabled(tt) {
        if (tt instanceof th && !tt.unlit) return tt.transmissionWeight > 0 || tt.subsurfaceWeight > 0;
        if (tt instanceof FR && !tt.unlit) {
          const pt = tt.subSurface;
          return pt.isRefractionEnabled && void 0 != pt.refractionIntensity && 0 != pt.refractionIntensity || null != pt.refractionIntensityTexture && pt.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(tt, pt, ht) {
        if (!this._isExtensionEnabled(ht)) return pt;
        if (ht instanceof FR) {
          this._wasUsed = !0;
          const Lt = ht.subSurface,
            Rt = {
              transmissionFactor: 0 === Lt.refractionIntensity ? void 0 : Lt.refractionIntensity
            };
          if (Lt.refractionIntensityTexture)
            if (Lt.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(ht);
              const tt = this._exporter._materialExporter.getTextureInfo(Lt.refractionIntensityTexture);
              tt && (Rt.transmissionTexture = tt)
            } else jt.c.Warn(`${tt}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          pt.extensions || (pt.extensions = {}), pt.extensions[oA] = Rt
        } else if (ht instanceof th) {
          this._wasUsed = !0;
          const tt = {
            transmissionFactor: (1 - ht.transmissionWeight) * ht.subsurfaceWeight + ht.transmissionWeight
          };
          if (ht.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(ht);
            const pt = this._exporter._materialExporter.getTextureInfo(ht.transmissionWeightTexture);
            pt && (tt.transmissionTexture = pt)
          } else if (ht.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(ht);
            const pt = this._exporter._materialExporter.getTextureInfo(ht.subsurfaceWeightTexture);
            pt && (tt.transmissionTexture = pt)
          }
          if (0 == ht.transmissionDepth && (!ht.transmissionColor.equals(Ht.c.White()) || ht.transmissionColorTexture) && pt.pbrMetallicRoughness && (pt.pbrMetallicRoughness.baseColorFactor || (pt.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), pt.pbrMetallicRoughness.baseColorFactor[0] *= ht.transmissionColor.r, pt.pbrMetallicRoughness.baseColorFactor[1] *= ht.transmissionColor.g, pt.pbrMetallicRoughness.baseColorFactor[2] *= ht.transmissionColor.b, ht.transmissionColorTexture && !pt.pbrMetallicRoughness.baseColorTexture)) {
            const tt = this._exporter._materialExporter.getTextureInfo(ht.transmissionColorTexture);
            tt && (pt.pbrMetallicRoughness.baseColorTexture = tt, this._exporter._materialNeedsUVsSet.add(ht))
          }
          pt.extensions || (pt.extensions = {}), pt.extensions[oA] = tt
        }
        return pt
      }
    }
    let QA = !1;

    function YA() {
      QA || (QA = !0, gL.RegisterExtension(oA, (tt => new IA(tt))))
    }
    YA();
    var BA = ht(45097);
    const DA = "KHR_materials_unlit";
    class MA {
      constructor() {
        this.name = DA, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          let Lt = !1;
          ht instanceof FR ? Lt = ht.unlit : ht instanceof BA.f && (Lt = ht.disableLighting), Lt && (this._wasUsed = !0, null == pt.extensions && (pt.extensions = {}), pt.extensions[DA] = {}), tt(pt)
        }))
      }
    }
    let CA = !1;

    function jA() {
      CA || (CA = !0, gL.RegisterExtension(DA, (() => new MA)))
    }
    jA();
    const lA = "KHR_materials_volume";
    class XA {
      constructor(tt) {
        this.name = lA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof FR) {
          if (this._isExtensionEnabled(ht)) return ht.subSurface.thicknessTexture && Lt.push(ht.subSurface.thicknessTexture), Lt
        } else ht instanceof th && (ht.transmissionWeight > 0 || ht.subsurfaceWeight > 0) && ht.geometryThicknessTexture && Lt.push(ht.geometryThicknessTexture);
        return Lt
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const pt = tt.subSurface;
        return !(!pt.isRefractionEnabled && !pt.isTranslucencyEnabled) && (void 0 != pt.maximumThickness && 0 != pt.maximumThickness || void 0 != pt.tintColorAtDistance && pt.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != pt.tintColor && pt.tintColor != Ht.c.White() || this._hasTexturesExtension(tt))
      }
      _hasTexturesExtension(tt) {
        return null != tt.subSurface.thicknessTexture
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          if (ht instanceof FR && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0;
            const tt = ht.subSurface,
              Lt = {
                thicknessFactor: 0 == tt.maximumThickness ? void 0 : tt.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(tt.thicknessTexture) ?? void 0,
                attenuationDistance: tt.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : tt.tintColorAtDistance,
                attenuationColor: tt.tintColor.equalsFloats(1, 1, 1) ? void 0 : tt.tintColor.bUt()
              };
            this._hasTexturesExtension(ht) && this._exporter._materialNeedsUVsSet.add(ht), pt.extensions = pt.extensions || {}, pt.extensions[lA] = Lt
          } else if (ht instanceof th) {
            const tt = ht.transmissionWeight > 0 && !ht.geometryThinWalled,
              Lt = ht.subsurfaceWeight > 0 && !ht.geometryThinWalled;
            if (tt || Lt) {
              this._wasUsed = !0;
              const Rt = ht.geometryThickness,
                At = this._exporter._materialExporter.getTextureInfo(ht.geometryThicknessTexture) ?? void 0;
              let bt;
              At && this._exporter._materialNeedsUVsSet.add(ht);
              const Ut = Ht.c.White().bUt();
              if (tt && ht.transmissionDepth > 0) {
                const tt = 1 / ht.transmissionDepth;
                let pt = new nt.s(-Math.log(ht.transmissionColor.r) * tt, -Math.log(ht.transmissionColor.g) * tt, -Math.log(ht.transmissionColor.b) * tt);
                const Lt = new nt.s(ht.transmissionScatter.r * tt, ht.transmissionScatter.g * tt, ht.transmissionScatter.b * tt),
                  Rt = pt.subtract(Lt),
                  At = Math.min(Rt.x, Rt.y, Rt.z);
                At < 0 && (Rt.x = Rt.x - At, Rt.y = Rt.y - At, Rt.z = Rt.z - At), pt = Rt.add(Lt);
                bt = 1 / Math.max(pt.x, pt.y, pt.z), Ut[0] = Math.exp(-pt.x * bt), Ut[1] = Math.exp(-pt.y * bt), Ut[2] = Math.exp(-pt.z * bt)
              } else bt = Number.MAX_VALUE, Ut[0] = 1, Ut[1] = 1, Ut[2] = 1;
              let Gt = 1;
              const et = Ht.c.White().bUt();
              if (Lt) {
                const tt = ht.subsurfaceRadius,
                  pt = ht.subsurfaceRadiusScale,
                  Lt = new nt.s(pt.r, pt.g, pt.b).multiplyByFloats(tt, tt, tt),
                  Rt = new nt.s(1 / Math.max(Lt.x, 1e-6), 1 / Math.max(Lt.y, 1e-6), 1 / Math.max(Lt.z, 1e-6));
                Gt = 1 / Math.max(Rt.x, Rt.y, Rt.z), et[0] = Math.exp(-Rt.x * Gt), et[1] = Math.exp(-Rt.y * Gt), et[2] = Math.exp(-Rt.z * Gt)
              }
              const kt = (1 - ht.transmissionWeight) * ht.subsurfaceWeight,
                mt = kt + ht.transmissionWeight,
                Tt = 1 / Math.max(mt, 1e-6),
                Ot = ht.transmissionWeight * Tt,
                rt = kt * Tt,
                ft = Ut.map(((tt, pt) => tt * Ot + et[pt] * rt)),
                Kt = {
                  thicknessFactor: Rt,
                  thicknessTexture: At,
                  attenuationDistance: bt * Ot + Gt * rt,
                  attenuationColor: ft
                };
              pt.extensions = pt.extensions || {}, pt.extensions[lA] = Kt
            }
          }
          tt(pt)
        }))
      }
    }
    let sA = !1;

    function dA() {
      sA || (sA = !0, gL.RegisterExtension(lA, (tt => new XA(tt))))
    }
    dA();
    const WA = "KHR_materials_volume_scatter";
    class uA {
      constructor(tt) {
        this.name = WA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        return ht instanceof th && (ht.transmissionWeight > 0 && ht.transmissionScatterTexture && Lt.push(ht.transmissionScatterTexture), ht.subsurfaceWeight > 0 && ht.subsurfaceColorTexture && Lt.push(ht.subsurfaceColorTexture)), Lt
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const pt = tt.transmissionWeight > 0 && !tt.geometryThinWalled && tt.transmissionDepth > 0 && !tt.transmissionScatter.equals(Ht.c.Black()),
          ht = tt.subsurfaceWeight > 0 && !tt.geometryThinWalled;
        return !(!pt && !ht)
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          if (ht instanceof th && this._isExtensionEnabled(ht)) {
            this._wasUsed = !0;
            let tt = nt.s.Zero(),
              Lt = 0;
            if (ht.transmissionWeight > 0) {
              tt = function(tt) {
                const pt = new nt.s(Math.sqrt(1 - tt.x), Math.sqrt(1 - tt.y), Math.sqrt(1 - tt.z)),
                  ht = new nt.s(1, 1, 1),
                  Lt = ht.subtract(pt),
                  Rt = ht.subtract(new nt.s(.139, .139, .139).multiplyInPlace(pt)),
                  At = ht.add(new nt.s(1.17, 1.17, 1.17).multiplyInPlace(pt));
                return Lt.multiplyInPlace(Rt).divideInPlace(At)
              }(new nt.s(ht.transmissionScatter.r, ht.transmissionScatter.g, ht.transmissionScatter.b)), Lt = ht.transmissionScatterAnisotropy
            }
            const Rt = nt.s.Zero();
            let At = 0;
            ht.subsurfaceWeight > 0 && (Rt.set(ht.subsurfaceColor.r, ht.subsurfaceColor.g, ht.subsurfaceColor.b), At = ht.subsurfaceScatterAnisotropy);
            const bt = (1 - ht.transmissionWeight) * ht.subsurfaceWeight,
              Ut = bt + ht.transmissionWeight,
              Gt = 1 / Math.max(Ut, 1e-6),
              et = ht.transmissionWeight * Gt,
              kt = bt * Gt,
              mt = {
                multiscatterColorFactor: tt.multiplyByFloats(et, et, et).addInPlace(Rt.multiplyByFloats(kt, kt, kt)).bUt(),
                scatterAnisotropy: Lt * et + At * kt
              };
            if (ht.subsurfaceWeight > 0 && ht.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(ht);
              const tt = this._exporter._materialExporter.getTextureInfo(ht.subsurfaceColorTexture);
              tt && (mt.multiscatterColorTexture = tt)
            } else if (ht.transmissionWeight > 0 && ht.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(ht);
              const tt = this._exporter._materialExporter.getTextureInfo(ht.transmissionScatterTexture);
              tt && (mt.multiscatterColorTexture = tt)
            }
            pt.extensions = pt.extensions || {}, pt.extensions[WA] = mt
          }
          tt(pt)
        }))
      }
    }
    let PA = !1;

    function gA() {
      PA || (PA = !0, gL.RegisterExtension(WA, (tt => new uA(tt)), 101))
    }
    gA();
    const FA = "KHR_materials_diffuse_roughness";
    class nA {
      constructor(tt) {
        this.name = FA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, pt, ht) {
        const Lt = [];
        if (ht instanceof Bp) {
          if (ht._baseDiffuseRoughness) return ht._baseDiffuseRoughnessTexture && Lt.push(ht._baseDiffuseRoughnessTexture), Lt
        } else if (ht instanceof th && ht.baseDiffuseRoughness) return ht.baseDiffuseRoughnessTexture && Lt.push(ht.baseDiffuseRoughnessTexture), Lt;
        return []
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          let Lt = null,
            Rt = null;
          if (ht instanceof Bp ? (Lt = ht._baseDiffuseRoughness, Rt = ht._baseDiffuseRoughnessTexture) : ht instanceof th && (Lt = ht.baseDiffuseRoughness, Rt = ht.baseDiffuseRoughnessTexture), !Lt) return void tt(pt);
          this._wasUsed = !0, pt.extensions = pt.extensions || {};
          const At = {
            diffuseRoughnessFactor: Lt,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(Rt) ?? void 0
          };
          null !== At.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(ht), pt.extensions[FA] = At, tt(pt)
        }))
      }
    }
    let vA = !1;

    function ZA() {
      vA || (vA = !0, gL.RegisterExtension(FA, (tt => new nA(tt))))
    }
    ZA();
    const yA = "KHR_materials_openpbr";
    class NA {
      constructor() {
        this.name = yA, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(tt, pt, ht) {
        return new Promise((tt => {
          ht instanceof th && (this._wasUsed = !0, pt.extensions = pt.extensions || {}, pt.extensions[yA] = {}), tt(pt)
        }))
      }
    }
    let wA = !1;

    function xA() {
      wA || (wA = !0, gL.RegisterExtension(yA, (() => new NA)))
    }
    xA();
    const HA = "KHR_texture_transform";
    class VA {
      constructor() {
        this.name = HA, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(tt, pt, ht) {
        if (ht.bJ() || Mp.j.Warn(`${tt}: "scene" is not defined for Babylon texture ${ht.name}!`), (0 !== ht.uAng || 0 !== ht.vAng) && (Mp.j.Warn(`${tt}: Texture ${ht.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== ht.uRotationCenter || 0 !== ht.vRotationCenter)) return;
        const Lt = {};
        let Rt = !1;
        if (0 === ht.uOffset && 0 === ht.vOffset || (Lt.offset = [ht.uOffset, ht.vOffset], Rt = !0), 1 === ht.uScale && 1 === ht.vScale || (Lt.scale = [ht.uScale, ht.vScale], Rt = !0), 0 !== ht.wAng) {
          if (0 !== ht.uRotationCenter || 0 !== ht.vRotationCenter) {
            if (ht.homogeneousRotationInUVTransform && ht.uScale !== ht.vScale) return void Mp.j.Warn(`${tt}: Texture ${ht.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${HA}.`);
            Mp.j.Warn(`${tt}: Texture ${ht.name} with non-origin rotation center will be exported using an adjusted offset with ${HA}.`), Lt.offset = function(tt) {
              const {
                uOffset: pt,
                vOffset: ht,
                uRotationCenter: Lt,
                vRotationCenter: Rt,
                uScale: At,
                vScale: bt,
                wAng: Ut
              } = tt, Gt = Math.cos(Ut), et = Math.sin(Ut), kt = Lt * At, mt = Rt * bt;
              return [pt + (kt * (1 - Gt) + mt * et), ht + (mt * (1 - Gt) - kt * et)]
            }(ht)
          }
          Lt.rotation = -ht.wAng, Rt = !0
        }
        0 !== ht.coordinatesIndex && (Lt.texCoord = ht.coordinatesIndex, Rt = !0), Rt && (this._wasUsed = !0, pt.extensions || (pt.extensions = {}), pt.extensions[HA] = Lt)
      }
    }
    let cA = !1;

    function zA() {
      cA || (cA = !0, gL.RegisterExtension(HA, (() => new VA)))
    }
    zA();
    var aA = ht(44872);
    const EA = "KHR_texture_basisu";
    class SA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = EA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      postExportTexture(tt, pt) {
        const ht = this._exporter._textures[pt.index],
          Lt = ht.source;
        if (void 0 === Lt) return;
        const Rt = this._exporter._images[Lt];
        "image/ktx2" === (Rt.mimeType || (0, aA.l)(Rt.uri)) && (ht.source = void 0, ht.extensions || (ht.extensions = {}), ht.extensions[EA] = {
          source: Lt
        }, this._wasUsed = !0)
      }
    }
    let JA = !1;

    function tb() {
      JA || (JA = !0, gL.RegisterExtension(EA, (tt => new SA(tt))))
    }
    tb();
    const pb = "EXT_texture_webp";
    class hb {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = pb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      postExportTexture(tt, pt) {
        const ht = this._exporter._textures[pt.index],
          Lt = ht.source;
        if (void 0 === Lt) return;
        const Rt = this._exporter._images[Lt];
        "image/webp" === (Rt.mimeType || (0, aA.l)(Rt.uri)) && (ht.source = void 0, ht.extensions || (ht.extensions = {}), ht.extensions[pb] = {
          source: Lt
        }, this._wasUsed = !0)
      }
    }
    let Lb = !1;

    function Rb() {
      Lb || (Lb = !0, gL.RegisterExtension(pb, (tt => new hb(tt))))
    }
    Rb();
    const Ab = "EXT_texture_avif";
    class bb {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = Ab, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      postExportTexture(tt, pt) {
        const ht = this._exporter._textures[pt.index],
          Lt = ht.source;
        if (void 0 === Lt) return;
        const Rt = this._exporter._images[Lt];
        "image/avif" === (Rt.mimeType || (0, aA.l)(Rt.uri)) && (ht.source = void 0, ht.extensions || (ht.extensions = {}), ht.extensions[Ab] = {
          source: Lt
        }, this._wasUsed = !0)
      }
    }
    let Ub = !1;

    function Gb() {
      Ub || (Ub = !0, gL.RegisterExtension(Ab, (tt => new bb(tt))))
    }
    Gb();
    class eb {
      static CreateSTL(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const et = function(tt, pt, ht) {
            const Rt = [3 * tt[ht], 3 * tt[ht + 1], 3 * tt[ht + 2]],
              At = [new Lt.ar(pt[Rt[0]], pt[Rt[0] + 2], pt[Rt[0] + 1]), new Lt.ar(pt[Rt[1]], pt[Rt[1] + 2], pt[Rt[1] + 1]), new Lt.ar(pt[Rt[2]], pt[Rt[2] + 2], pt[Rt[2] + 1])],
              bt = At[0].subtract(At[1]),
              Ut = At[2].subtract(At[1]);
            return {
              v: At,
              n: Lt.ar.Cross(Ut, bt).normalize()
            }
          },
          mt = function(tt, pt, ht, Lt) {
            return pt = Tt(tt, pt, ht.x, Lt), pt = Tt(tt, pt, ht.y, Lt), Tt(tt, pt, ht.z, Lt)
          },
          Tt = function(tt, pt, ht, Lt) {
            return tt.setFloat32(pt, ht, Lt), pt + 4
          },
          rt = function(tt) {
            if (Ut) {
              let pt = tt;
              tt instanceof Ot.b && (pt = tt.ckt);
              const ht = pt.getVerticesData(kt.g.PositionKind, !0, !0);
              if (!ht) return [];
              const Rt = Lt.ar.Zero();
              let At;
              for (At = 0; At < ht.length; At += 3) Lt.ar.TransformCoordinatesFromFloatsToRef(ht[At], ht[At + 1], ht[At + 2], tt.computeWorldMatrix(!0), Rt).toArray(ht, At);
              return ht
            }
            return tt.getVerticesData(kt.g.PositionKind) || []
          };
        Ut && (bt = !0);
        let ft = "",
          Kt = 0,
          it = 0;
        if (Rt) {
          for (let ht = 0; ht < tt.length; ht++) {
            const pt = tt[ht].UUt();
            Kt += pt ? pt.length / 3 : 0
          }
          const pt = new ArrayBuffer(84 + 50 * Kt);
          ft = new DataView(pt), it += 80, ft.setUint32(it, Kt, At), it += 4
        } else Gt || (ft = "solid stlmesh\r\n");
        for (let Lt = 0; Lt < tt.length; Lt++) {
          const pt = tt[Lt];
          !Rt && Gt && (ft += "solid " + pt.name + "\r\n"), !bt && pt instanceof mL.d && pt.bakeCurrentTransformIntoVertices();
          const ht = rt(pt),
            Ut = pt.UUt() || [];
          for (let tt = 0; tt < Ut.length; tt += 3) {
            const pt = et(Ut, ht, tt);
            Rt ? (it = mt(ft, it, pt.n, At), it = mt(ft, it, pt.v[0], At), it = mt(ft, it, pt.v[1], At), it = mt(ft, it, pt.v[2], At), it += 2) : (ft += "\tfacet normal " + pt.n.x + " " + pt.n.y + " " + pt.n.z + "\r\n", ft += "\t\touter loop\r\n", ft += "\t\t\tvertex " + pt.v[0].x + " " + pt.v[0].y + " " + pt.v[0].z + "\r\n", ft += "\t\t\tvertex " + pt.v[1].x + " " + pt.v[1].y + " " + pt.v[1].z + "\r\n", ft += "\t\t\tvertex " + pt.v[2].x + " " + pt.v[2].y + " " + pt.v[2].z + "\r\n", ft += "\t\tendloop\r\n", ft += "\tendfacet\r\n")
          }!Rt && Gt && (ft += "endsolid " + name + "\r\n")
        }
        if (Rt || Gt || (ft += "endsolid stlmesh"), pt) {
          const tt = document.createElement("a"),
            pt = new Blob([ft], {
              type: "application/octet-stream"
            });
          tt.href = window.URL.createObjectURL(pt), tt.download = ht + ".stl", tt.click()
        }
        return ft
      }
    }

    function kb(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Rt = [];
      for (let At = 0; At < tt.length / ht; At++) {
        const bt = tt[At * ht] * (Lt ? -1 : 1),
          Ut = tt[At * ht + 1],
          Gt = tt[At * ht + 2];
        Rt.push(`(${bt.toPrecision(pt.precision)}, ${Ut.toPrecision(pt.precision)}, ${Gt.toPrecision(pt.precision)})`)
      }
      return Rt.join(", ")
    }

    function mb(tt, pt) {
      const ht = [];
      for (let Lt = 0; Lt < tt.length / 2; Lt++) {
        const Rt = tt[2 * Lt],
          At = tt[2 * Lt + 1];
        ht.push(`(${Rt.toPrecision(pt.precision)}, ${(1-At).toPrecision(pt.precision)})`)
      }
      return ht.join(", ")
    }

    function Tb(tt, pt, ht, Lt) {
      const Rt = tt.getVerticesData(kt.g.PositionKind),
        At = tt.getVerticesData(kt.g.NormalKind);
      if (Rt && At) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${ht}"\n\t\tint[] faceVertexCounts = [${function(tt){const pt=tt.UUt()?.length?tt.getTotalIndices():tt.getTotalVertices();return Array(pt/3).fill(3).join(", ")}(tt)}]\n\t\tint[] faceVertexIndices = [${function(tt){const pt=tt.UUt(),ht=pt?.length??tt.getTotalVertices(),Lt=[];if(null!==pt)for(let Rt=0;Rt<ht;Rt++)Lt.push(pt[Rt]);else for(let Rt=0;Rt<ht;Rt++)Lt.push(Rt);return Lt.join(", ")}(tt)}]\n\t\tnormal3f[] normals = [${kb(At,pt,void 0,Lt)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${kb(Rt,pt,void 0,Lt)}]\n        ${function(tt,pt){let ht="";for(let Rt=0;Rt<4;Rt++){const Lt=Rt>0?Rt:"",At=tt.getVerticesData(kt.g.UVKind+(Lt?Lt+1:""));At&&(ht+=`\n\t\ttexCoord2f[] primvars:st${Lt} = [${mb(At,pt)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const Lt=tt.getVerticesData(kt.g.ColorKind);return Lt&&(ht+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        kb(Lt, pt, Lt.length / tt.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),ht}(tt,pt)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function Ob(tt, pt, ht, Lt) {
      return `\n        def "Geometry"\n        {\n        ${Tb(tt,pt,ht,Lt)}\n        }\n        `
    }

    function rb(tt) {
      let pt = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return pt += tt, fflate.strToU8(pt)
    }

    function fb(tt) {
      const pt = tt.m;
      return `( ${Kb(pt,0)}, ${Kb(pt,4)}, ${Kb(pt,8)}, ${Kb(pt,12)} )`
    }

    function Kb(tt, pt) {
      return `(${tt[pt+0]}, ${tt[pt+1]}, ${tt[pt+2]}, ${tt[pt+3]})`
    }

    function ib(tt, pt) {
      const ht = "Object_" + tt.uniqueId,
        Lt = fb(pt);
      return `def Xform "${ht}" (\n\tprepend references = @./geometries/Geometry_${tt.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Lt}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${tt.material.uniqueId}>\n}\n\n`
    }

    function qb(tt) {
      switch (tt) {
        case Bt.d.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Bt.d.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Bt.d.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function ob(tt) {
      return `(${tt.x}, ${tt.y})`
    }

    function Ib(tt) {
      return `(${tt.r}, ${tt.g}, ${tt.b})`
    }

    function Qb(tt) {
      return "image/jpeg" === tt || "image/png" === tt
    }

    function Yb(tt, pt, ht, Rt, At, bt) {
      const Ut = tt.getInternalTexture().uniqueId + "_" + tt.invertY,
        et = tt.mimeType || (0, Gt.b)(tt.getInternalTexture()?.url ?? ""),
        kt = Qb(et) ? et : "image/png",
        mt = "image/jpeg" === kt ? "jpg" : "png";
      At[Ut] = {
        texture: tt,
        mimeType: kt,
        ext: mt
      };
      const Tt = tt.coordinatesIndex > 0 ? "st" + tt.coordinatesIndex : "st",
        Ot = new Lt.Vector2(tt.uScale, tt.vScale),
        rt = new Lt.Vector2(tt.uOffset, tt.vOffset),
        ft = tt.wAng,
        Kt = Math.sin(ft),
        it = Math.cos(ft);
      return rt.y = 1 - rt.y - Ot.y, rt.x += Kt * Ot.x, rt.y += (1 - it) * Ot.y, `\n    def Shader "PrimvarReader_${ht}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${Tt}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${ht}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${pt.uniqueId}/PrimvarReader_${ht}.outputs:result>\n        float inputs:rotation = ${(ft*(180/Math.PI)).toFixed(bt.precision)}\n        float2 inputs:scale = ${ob(Ot)}\n        float2 inputs:translation = ${ob(rt)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${tt.uniqueId}_${ht}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Ut}.${mt}@\n        float2 inputs:st.connect = </Root/Materials/Material_${pt.uniqueId}/Transform2d_${ht}.outputs:result>\n        ${Rt?"float4 inputs:scale = "+function(tt){return`(${tt.r}, ${tt.g}, ${tt.b}, 1.0)`}(Rt):""}\n        token inputs:sourceColorSpace = "${tt.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${qb(tt.wrapU)}"\n        token inputs:wrapT = "${qb(tt.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${pt.needAlphaBlending()||pt.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function Bb(tt, pt, ht) {
      const Lt = "\t\t\t",
        Rt = [],
        At = [],
        {
          diffuseMap: bt,
          diffuse: Ut,
          alphaCutOff: Gt,
          emissiveMap: et,
          emissive: kt,
          normalMap: mt,
          roughnessMap: Tt,
          roughnessChannel: Ot,
          roughness: rt,
          metalnessMap: ft,
          metalnessChannel: it,
          metalness: qt,
          aoMap: ot,
          aoMapChannel: It,
          aoMapIntensity: Qt,
          alphaMap: Yt,
          ior: Bt,
          clearCoatEnabled: Dt,
          clearCoat: Mt,
          clearCoatMap: Ct,
          clearCoatRoughness: jt,
          clearCoatRoughnessMap: lt
        } = function(tt) {
          const pt = {
            diffuseMap: null,
            diffuse: null,
            alphaCutOff: 0,
            emissiveMap: null,
            emissive: null,
            normalMap: null,
            roughnessMap: null,
            roughnessChannel: "a",
            roughness: 0,
            metalnessMap: null,
            metalnessChannel: "r",
            metalness: 0,
            aoMap: null,
            aoMapChannel: "rgb",
            aoMapIntensity: 0,
            alphaMap: null,
            ior: 1,
            clearCoatEnabled: !1,
            clearCoat: 0,
            clearCoatMap: null,
            clearCoatRoughness: 0,
            clearCoatRoughnessMap: null
          };
          return tt instanceof UL.StandardMaterial ? {
            ...pt,
            diffuseMap: tt.diffuseTexture,
            diffuse: tt.diffuseColor,
            alphaCutOff: tt.alphaCutOff,
            emissiveMap: tt.emissiveTexture,
            emissive: tt.emissiveColor,
            roughness: 1,
            alphaMap: tt.opacityTexture
          } : tt instanceof Bp ? {
            ...pt,
            diffuseMap: tt._albedoTexture,
            diffuse: tt._albedoColor,
            alphaCutOff: tt._alphaCutOff,
            emissiveMap: tt._emissiveTexture,
            emissive: tt._emissiveColor,
            normalMap: tt._bumpTexture,
            roughnessMap: tt._metallicTexture,
            roughnessChannel: tt._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: tt._roughness ?? 1,
            metalnessMap: tt._metallicTexture,
            metalnessChannel: tt._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: tt._metallic ?? 0,
            aoMap: tt._ambientTexture,
            aoMapChannel: tt._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: tt._ambientTextureStrength,
            alphaMap: tt._opacityTexture,
            ior: tt.subSurface.indexOfRefraction,
            clearCoatEnabled: tt.clearCoat.isEnabled,
            clearCoat: tt.clearCoat.intensity,
            clearCoatMap: tt.clearCoat.texture,
            clearCoatRoughness: tt.clearCoat.roughness,
            clearCoatRoughnessMap: tt.clearCoat.useRoughnessFromMainTexture ? tt.clearCoat.texture : tt.clearCoat.textureRoughness
          } : pt
        }(tt);
      return null !== bt ? (Rt.push(`${Lt}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${bt.uniqueId}_diffuse.outputs:rgb>`), tt.needAlphaBlending() ? Rt.push(`${Lt}float inputs:opacity.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${bt.uniqueId}_diffuse.outputs:a>`) : tt.needAlphaTesting() && (Rt.push(`${Lt}float inputs:opacity.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${bt.uniqueId}_diffuse.outputs:a>`), Rt.push(`${Lt}float inputs:opacityThreshold = ${Gt}`)), At.push(Yb(bt, tt, "diffuse", Ut, pt, ht))) : Rt.push(`${Lt}color3f inputs:diffuseColor = ${Ib(Ut||Kt.Color3.White())}`), null !== et ? (Rt.push(`${Lt}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${et.uniqueId}_emissive.outputs:rgb>`), At.push(Yb(et, tt, "emissive", kt, pt, ht))) : kt && kt.toLuminance() > 0 && Rt.push(`${Lt}color3f inputs:emissiveColor = ${Ib(kt)}`), null !== mt && (Rt.push(`${Lt}normal3f inputs:normal.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${mt.uniqueId}_normal.outputs:rgb>`), At.push(Yb(mt, tt, "normal", null, pt, ht))), null !== ot && (Rt.push(`${Lt}float inputs:occlusion.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${ot.uniqueId}_occlusion.outputs:${It}>`), At.push(Yb(ot, tt, "occlusion", new Kt.Color3(Qt, Qt, Qt), pt, ht))), null !== Tt ? (Rt.push(`${Lt}float inputs:roughness.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Tt.uniqueId}_roughness.outputs:${Ot}>`), At.push(Yb(Tt, tt, "roughness", new Kt.Color3(rt, rt, rt), pt, ht))) : Rt.push(`${Lt}float inputs:roughness = ${rt}`), null !== ft ? (Rt.push(`${Lt}float inputs:metallic.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${ft.uniqueId}_metallic.outputs:${it}>`), At.push(Yb(ft, tt, "metallic", new Kt.Color3(qt, qt, qt), pt, ht))) : Rt.push(`${Lt}float inputs:metallic = ${qt}`), null !== Yt ? (Rt.push(`${Lt}float inputs:opacity.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Yt.uniqueId}_opacity.outputs:r>`), Rt.push(`${Lt}float inputs:opacityThreshold = 0.0001`), At.push(Yb(Yt, tt, "opacity", null, pt, ht))) : Rt.push(`${Lt}float inputs:opacity = ${tt.alpha}`), Dt && (null !== Ct ? (Rt.push(`${Lt}float inputs:clearcoat.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Ct.uniqueId}_clearcoat.outputs:r>`), At.push(Yb(Ct, tt, "clearcoat", new Kt.Color3(Mt, Mt, Mt), pt, ht))) : Rt.push(`${Lt}float inputs:clearcoat = ${Mt}`), null !== lt ? (Rt.push(`${Lt}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${lt.uniqueId}_clearcoatRoughness.outputs:g>`), At.push(Yb(lt, tt, "clearcoatRoughness", new Kt.Color3(jt, jt, jt), pt, ht))) : Rt.push(`${Lt}float inputs:clearcoatRoughness = ${jt}`)), Rt.push(`${Lt}float inputs:ior = ${Bt}`), `\n\tdef Material "Material_${tt.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${Rt.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${tt.uniqueId}/PreviewSurface.outputs:surface>\n\n${At.join("\n")}\n\n\t}\n`
    }

    function Db(tt) {
      tt.computeWorldMatrix(!0);
      const pt = tt.getWorldMatrix().clone(),
        ht = tt.bJ().useRightHandedSystem;
      let Lt = tt.material?._getEffectiveOrientation(tt) ?? tt.sideOrientation,
        bt = !ht,
        Ut = tt.parent;
      for (; Ut;) {
        if (Fh(Ut, ht) && null === Ut.parent) {
          ht || (pt.multiplyToRef(Ut.getWorldMatrix().invert(), pt), Lt = Lt === At.b.ClockWiseSideOrientation ? At.b.CounterClockWiseSideOrientation : At.b.ClockWiseSideOrientation), bt = !1;
          break
        }
        Ut = Ut.parent
      }
      return pt.determinant() < 0 && Rt.Tools.Warn(`Mesh ${tt.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: pt,
        windingOrder: Lt === At.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: bt
      }
    }
    async function Mb(tt, pt, ht) {
      const At = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...pt
      };
      "undefined" === typeof fflate && await Rt.Tools.LoadScriptAsync(At.fflateUrl);
      const bt = {};
      bt[At.modelFileName] = null;
      let Ut = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Ut += function(tt) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===tt.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${tt.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${tt.planeAnchoringAlignment}"`:""}\n            `
      }(At);
      const Gt = {};
      for (const Lt of tt.meshes) {
        if (0 === Lt.getTotalVertices()) continue;
        const tt = Lt,
          pt = tt.geometry,
          et = tt.material;
        if (!et || !pt || ht && !ht(tt)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(et.getClassName())) {
          const ht = "geometries/Geometry_" + pt.uniqueId + ".usda",
            {
              matrix: Lt,
              windingOrder: Rt,
              convertToRightHanded: kt
            } = Db(tt);
          if (!(ht in bt)) {
            const tt = Ob(pt, At, Rt, kt);
            bt[ht] = rb(tt)
          }
          et.uniqueId in Gt || (Gt[et.uniqueId] = et), Ut += ib(tt, Lt)
        } else Rt.Tools.Warn("USDZExportAsync does not support this material type: " + et.getClassName())
      }
      tt.activeCamera && At.exportCamera && (Ut += function(tt, pt) {
        const ht = "Camera_" + tt.uniqueId,
          Rt = fb(Lt.Matrix.RotationY(Math.PI).multiply(tt.getWorldMatrix()));
        if (tt.mode === Bt.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${ht}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Rt}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${tt.minZ.toPrecision(pt.precision)}, ${tt.maxZ.toPrecision(pt.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(tt.orthoLeft||1)+Math.abs(tt.orthoRight||1))).toPrecision(pt.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(tt.orthoTop||1)+Math.abs(tt.orthoBottom||1))).toPrecision(pt.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const Lt = tt.Vr().getAspectRatio(tt),
            At = pt.cameraSensorWidth || 35;
          return `def Camera "${ht}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Rt}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${tt.minZ.toPrecision(pt.precision)}, ${tt.maxZ.toPrecision(pt.precision)})\n\t\t\tfloat focalLength = ${(At/(2*Math.tan(.5*tt.fov))).toPrecision(pt.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(At*Lt).toPrecision(pt.precision)}\n\t\t\tfloat verticalAperture = ${(At/Lt).toPrecision(pt.precision)}            \n\t\t}\n\t\n\t`
        }
      }(tt.activeCamera, At)), Ut += "\n            }\n        }";
      const et = {};
      Ut += function(tt, pt, ht) {
        const Lt = [];
        for (const Rt in tt) {
          const At = tt[Rt];
          Lt.push(Bb(At, pt, ht))
        }
        return `\n    def "Materials"\n{\n${Lt.join("")}\n}\n\n`
      }(Gt, et, At), Ut += "\n    }", bt[At.modelFileName] = fflate.strToU8(Ut);
      for (const Lt in et) {
        const {
          texture: tt,
          ext: pt,
          mimeType: ht
        } = et[Lt], Rt = await oh(tt);
        if (Rt && Qb(Rt.mimeType) && Rt.mimeType === ht) bt[`textures/Texture_${Lt}.${pt}`] = new Uint8Array(Rt.data);
        else {
          const Rt = tt.getSize(),
            At = await (0, It.e)(tt),
            Ut = await Dt.DumpTools.DumpDataAsync(Rt.width, Rt.height, At, ht, void 0, !1, !0);
          bt[`textures/Texture_${Lt}.${pt}`] = new Uint8Array(Ut).slice()
        }
      }
      let kt = 0;
      for (const Lt in bt) {
        const tt = bt[Lt];
        if (!tt) continue;
        kt += 34 + Lt.length;
        const pt = 63 & kt;
        if (4 !== pt) {
          const ht = new Uint8Array(64 - pt);
          bt[Lt] = [tt, {
            extra: {
              12345: ht
            }
          }]
        }
        kt = tt.length
      }
      return fflate.zipSync(bt, {
        level: 0
      })
    }
    var Cb = ht(45897);
    class jb {
      static Export(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (!tt || 0 === tt.bones.length) throw new Error("Invalid or empty skeleton provided");
        let Lt = pt;
        pt && 0 !== pt.length || (Lt = tt.animations.map((tt => tt.name)));
        let Rt = null;
        for (const et of Lt) {
          const pt = tt.getAnimationRange(et);
          pt && (Rt = Rt ? new Cb.b("animation-range", Math.min(Rt.from, pt.from), Math.max(Rt.to, pt.to)) : pt)
        }
        if (!Rt && (tt.animations.length > 0 && (Rt = tt.getAnimationRange(tt.animations[0].name)), !Rt)) throw new Error("No animation range found in skeleton");
        const At = ht || 1 / (tt.animations[0]?.framePerSecond || 30),
          bt = this._BuildBoneHierarchy(tt, Lt);
        let Ut = 0;
        for (const et of bt) et.positionKeys.length > 0 && (Ut = Math.max(Ut, et.positionKeys.length)), et.rotationKeys.length > 0 && (Ut = Math.max(Ut, et.rotationKeys.length));
        0 === Ut && (Ut = Math.floor((Rt.to - Rt.from) / At) + 1);
        let Gt = "";
        return Gt += "HIERARCHY\n", Gt += this._ExportHierarchy(bt, 0), Gt += "MOTION\n", Gt += `Frames: ${Ut}\n`, Gt += `Frame Time: ${At.toFixed(6)}\n`, Gt += this._ExportMotionData(bt, Ut, 0, Lt), Gt
      }
      static _BuildBoneHierarchy(tt, pt) {
        const ht = new Map,
          Lt = [];
        for (const Rt of tt.bones) {
          const tt = {
            bone: Rt,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          ht.set(Rt, tt)
        }
        for (const Rt of tt.bones) {
          const tt = ht.get(Rt);
          if (Rt.animations.length > 0)
            for (const ht of Rt.animations) pt.includes(ht.name) && ("position" === ht.targetProperty ? (tt.hasPositionChannels = !0, tt.positionKeys.push(...ht.getKeys())) : "rotationQuaternion" === ht.targetProperty && (tt.hasRotationChannels = !0, tt.rotationKeys.push(...ht.getKeys())));
          if (Rt.getParent()) {
            const pt = ht.get(Rt.getParent());
            pt && pt.children.push(tt)
          } else Lt.push(tt)
        }
        return Lt
      }
      static _ExportHierarchy(tt, pt) {
        let ht = "";
        const Lt = "    ".repeat(pt);
        for (const Rt of tt) {
          const tt = Rt.bone;
          if (this._IsEndSite(Rt)) {
            ht += `${Lt}End Site\n`, ht += `${Lt}{\n`;
            const pt = this._GetBoneOffset(tt);
            ht += `${Lt}    OFFSET ${pt.x.toFixed(6)} ${pt.y.toFixed(6)} ${pt.z.toFixed(6)}\n`, ht += `${Lt}}\n`
          } else {
            ht += `${0===pt?"ROOT":`${Lt}JOINT`} ${tt.name}\n`, ht += `${Lt}{\n`;
            const At = this._GetBoneOffset(tt);
            ht += `${Lt}    OFFSET ${At.x.toFixed(6)} ${At.y.toFixed(6)} ${At.z.toFixed(6)}\n`;
            const bt = [];
            Rt.hasPositionChannels && bt.push("Xposition", "Yposition", "Zposition"), Rt.hasRotationChannels && bt.push("Zrotation", "Xrotation", "Yrotation"), bt.length > 0 && (ht += `${Lt}    CHANNELS ${bt.length} ${bt.join(" ")}\n`), Rt.children.length > 0 && (ht += this._ExportHierarchy(Rt.children, pt + 1)), ht += `${Lt}}\n`
          }
        }
        return ht
      }
      static _IsEndSite(tt) {
        return 0 === tt.children.length
      }
      static _GetBoneOffset(tt) {
        try {
          if (!tt.getParent()) return tt.getRestMatrix().getTranslation();
          return tt.getLocalMatrix().getTranslation()
        } catch (pt) {
          return Lt.ar.Zero()
        }
      }
      static _ExportMotionData(tt, pt, ht, Lt) {
        let Rt = "";
        for (let At = 0; At < pt; At++) {
          const pt = [];
          this._CollectFrameValues(tt, At + ht, pt, Lt), Rt += pt.map((tt => tt.toFixed(6))).join(" ") + "\n"
        }
        return Rt
      }
      static _CollectFrameValues(tt, pt, ht, Lt) {
        for (const Rt of tt)
          if (!this._IsEndSite(Rt)) {
            if (Rt.hasPositionChannels) {
              const tt = this._GetPositionAtFrameIndex(Rt.positionKeys, pt);
              ht.push(tt.x, tt.y, tt.z)
            }
            if (Rt.hasRotationChannels) {
              const tt = this._GetRotationAtFrameIndex(Rt.rotationKeys, pt),
                Lt = this._QuaternionToEuler(tt);
              ht.push(Lt.z, Lt.x, Lt.y)
            }
            Rt.children.length > 0 && this._CollectFrameValues(Rt.children, pt, ht, Lt)
          }
      }
      static _GetPositionAtFrameIndex(tt, pt) {
        if (0 === tt.length) return Lt.ar.Zero();
        return tt[Math.max(0, Math.min(pt, tt.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(tt, pt) {
        if (0 === tt.length) return Lt.Quaternion.Identity();
        return tt[Math.max(0, Math.min(pt, tt.length - 1))].value.clone()
      }
      static _QuaternionToEuler(tt) {
        const pt = new Lt.Matrix;
        tt.toRotationMatrix(pt);
        const ht = pt.m;
        let At, bt, Ut;
        const Gt = Math.sqrt(ht[0] * ht[0] + ht[1] * ht[1]);
        return Gt > Ph.d ? (At = Math.atan2(ht[6], ht[10]), bt = Math.atan2(-ht[2], Gt), Ut = Math.atan2(ht[1], ht[0])) : (At = Math.atan2(-ht[9], ht[5]), bt = Math.atan2(-ht[2], Gt), Ut = 0), new Lt.ar(Rt.Tools.ToDegrees(At), Rt.Tools.ToDegrees(bt), Rt.Tools.ToDegrees(Ut))
      }
    }

    function lb(tt) {
      return "string" === typeof tt?.name
    }
    const Xb = Symbol("__xml:meta$__"),
      sb = Symbol("__xml:name$__");

    function db(tt, pt) {
      Object.prototype.hasOwnProperty.call(tt.metadata, Xb) || (tt.metadata[Xb] = []), tt.metadata[Xb].push(pt)
    }

    function Wb(tt) {
      return (pt, ht) => {
        pt[sb] = tt
      }
    }

    function ub() {
      return (tt, pt) => db(pt, {
        kind: "none",
        prop: String(pt.name),
        ignore: !0
      })
    }

    function Pb(tt) {
      return (pt, ht) => db(ht, {
        kind: "attr",
        prop: String(ht.name),
        ...tt
      })
    }

    function gb(tt) {
      return (pt, ht) => db(ht, {
        kind: "elem",
        prop: String(ht.name),
        ...tt
      })
    }

    function Fb(tt) {
      const pt = "function" === typeof tt ? tt : tt?.constructor,
        ht = pt?.[Symbol.metadata];
      if (!ht) return [];
      const Lt = [];
      let Rt = ht;
      for (; Rt;) Object.prototype.hasOwnProperty.call(Rt, Xb) && Lt.push(...Rt[Xb]), Rt = Object.getPrototypeOf(Rt);
      return Lt
    }

    function nb(tt) {
      const pt = tt?.constructor?.[sb];
      return pt || void 0
    }

    function vb(tt) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(tt)
    }

    function Zb(tt) {
      if (lb(tt)) return tt;
      const pt = (tt ?? "").trim();
      if (!pt) return {
        name: ""
      };
      const ht = pt.indexOf(":");
      if (-1 === ht) return {
        name: pt
      };
      if (-1 !== pt.indexOf(":", ht + 1)) return {
        name: pt
      };
      const Lt = pt.slice(0, ht),
        Rt = pt.slice(ht + 1);
      return vb(Lt) && vb(Rt) ? {
        ns: Lt,
        name: Rt
      } : {
        name: pt
      }
    }

    function yb(tt, pt) {
      return pt ? `${pt}:${tt}` : tt
    }
    const Nb = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      wb = Object.freeze({
        number: Nb
      });

    function xb(tt) {
      const pt = tt?.eps ?? Nb.eps;
      return {
        eps: pt,
        maxDecimalsCap: tt?.maxDecimalsCap ?? Nb.maxDecimalsCap,
        trimTrailingZeros: tt?.trimTrailingZeros ?? Nb.trimTrailingZeros,
        fixedDecimals: tt?.fixedDecimals,
        allowScientific: tt?.allowScientific ?? Nb.allowScientific,
        snapNearZero: tt?.snapNearZero ?? Nb.snapNearZero,
        zeroThreshold: tt?.zeroThreshold ?? pt,
        perAttributeEps: tt?.perAttributeEps
      }
    }

    function Hb(tt) {
      return {
        number: xb(tt?.number)
      }
    }
    class Vb {
      constructor(tt) {
        if (this.o = tt, this._o = tt.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(tt) {
        if (!Number.isFinite(tt)) throw new Error(`Cannot format non-finite number: ${tt}`);
        const pt = this._o,
          ht = this._clampInt(pt.maxDecimalsCap ?? 15, 0, 20),
          Lt = pt.trimTrailingZeros ?? !0,
          Rt = pt.snapNearZero ?? !0,
          At = pt.zeroThreshold ?? pt.eps,
          bt = 1 / pt.eps;
        let Ut, Gt = Math.round(tt * bt) / bt;
        if (Object.is(Gt, -0) && (Gt = 0), Rt && Math.abs(Gt) <= At && (Gt = 0), Ut = void 0 !== pt.fixedDecimals ? this._clampInt(pt.fixedDecimals, 0, ht) : this._clampInt(Math.ceil(-Math.log10(pt.eps)), 0, ht), pt.allowScientific, 0 === Ut) return String(Math.trunc(Gt));
        let et = Gt.toFixed(Ut);
        if (Lt && void 0 === pt.fixedDecimals && (et = et.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(et)) throw new Error(`Scientific notation not allowed in XML output: ${et}`);
        return et
      }
      _clampInt(tt, pt, ht) {
        return Number.isFinite(tt) ? (tt = Math.trunc(tt), Math.max(pt, Math.min(ht, tt))) : pt
      }
    }

    function cb(tt) {
      return tt instanceof Date
    }

    function zb(tt) {
      return "string" === typeof tt
    }

    function ab(tt) {
      return "string" === typeof tt || "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || cb(tt)
    }

    function Eb(tt) {
      return "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || cb(tt)
    }
    class Sb {
      constructor(tt, pt) {
        this._ns = new Map, this._prefixCount = 0, this._builder = tt, this._format = Hb(pt), this._nFmt = new Vb(this._format)
      }
      withNamespace() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        for (const Lt of pt) this._assignNamespace(Lt);
        return this
      }
      serialize(tt, pt) {
        if (!(pt = pt ?? nb(tt))) throw new Error("can not find name for given object");
        const ht = Zb(pt);
        ht.ns && this._assignNamespace(ht.ns, "xmlns"), this._gatherNamespaces(tt, new WeakSet);
        const Lt = this._builder.ele(null, ht.name);
        for (const [Rt, At] of Array.from(this._ns.entries())) Lt.att("xmlns", At, Rt);
        this._writeObjectContent(Lt, tt, (new WeakSet).add(tt)), this._builder.end()
      }
      _writeObject(tt, pt, ht) {
        if (ht.has(pt)) return;
        if (ht.add(pt), Array.isArray(pt)) {
          for (const Lt of pt) Eb(Lt) || (zb(Lt) ? this._builder.text(Lt) : this._writeObject(tt, Lt, ht));
          return
        }
        const Lt = nb(pt);
        if (!Lt) return;
        const Rt = Zb(Lt),
          At = this._getPrefix(Rt),
          bt = yb(Rt.name, At);
        tt.ele(null, bt), this._writeObjectContent(tt, pt, ht), this._builder.end()
      }
      _getPrefix(tt) {
        if (tt.ns) {
          const pt = this._ns.get(tt.ns.toLowerCase());
          if ("xmlns" !== pt) return pt
        }
      }
      _writeObjectContent(tt, pt, ht) {
        const Lt = Fb(pt) ?? [],
          Rt = new Map;
        for (const bt of Lt) {
          const tt = Rt.get(bt.prop) ?? [];
          tt.push(bt), Rt.set(bt.prop, tt)
        }
        const At = Object.keys(pt).sort(((tt, pt) => {
          const ht = (Rt.get(tt) ?? []).some((tt => "attr" === tt.kind));
          return ht === (Rt.get(pt) ?? []).some((tt => "attr" === tt.kind)) ? 0 : ht ? -1 : 1
        }));
        for (const bt of At) {
          const Lt = pt[bt];
          if (null === Lt || void 0 === Lt) continue;
          const At = Rt.get(bt);
          if (At) {
            if (At.some((tt => !0 === tt.ignore || "none" === tt.kind))) continue;
            for (const pt of At) {
              const ht = pt.name ?? pt.prop.toLowerCase();
              if (ht) switch (pt.kind) {
                case "attr": {
                  let Rt = null;
                  if ("number" === typeof Lt && this._nFmt && (Rt = this._nFmt.toString(Lt)), pt.formatter) {
                    Rt = new pt.formatter(this._format).toString(Lt)
                  }
                  if (Rt = Rt ?? Lt.toString(), Rt) {
                    const pt = Zb(ht),
                      Lt = this._getPrefix(pt),
                      At = yb(pt.name, Lt);
                    tt.att(null, At, Rt)
                  }
                  break
                }
              }
            }
          } else Eb(Lt) || (zb(Lt) ? this._builder.text(Lt) : this._writeObject(tt, Lt, ht))
        }
      }
      _gatherNamespaces(tt, pt) {
        if (pt.has(tt)) return;
        if (pt.add(tt), Array.isArray(tt)) {
          for (const ht of tt) ab(ht) || this._gatherNamespaces(ht, pt);
          return
        }
        const ht = nb(tt);
        ht && this._assignNamespace(ht);
        const Lt = Fb(tt) ?? [],
          Rt = new Map;
        for (const bt of Lt) {
          const tt = Rt.get(bt.prop) ?? [];
          tt.push(bt), Rt.set(bt.prop, tt)
        }
        const At = [];
        for (const bt of Object.keys(tt)) {
          const pt = tt[bt];
          if (null === pt || void 0 === pt) continue;
          const ht = Rt.get(bt);
          if (ht) {
            if (ht.some((tt => !0 === tt.ignore || "none" === tt.kind))) continue;
            for (const tt of ht) tt.name && this._assignNamespace(tt.name)
          }
          At.push(pt)
        }
        for (const bt of At) ab(bt) || this._gatherNamespaces(bt, pt)
      }
      _assignNamespace(tt, pt) {
        const ht = Zb(tt);
        if (ht?.ns) {
          const tt = ht.ns.toLowerCase();
          this._ns.get(tt) || this._ns.set(tt, pt ?? this._buildNsPrefix(tt))
        } else if ("xmlns" === pt) {
          const tt = ht.name.toLowerCase();
          this._ns.get(tt) || this._ns.set(tt, pt ?? this._buildNsPrefix(tt))
        }
      }
      _buildNsPrefix(tt) {
        let pt, ht = !1;
        do {
          pt = "ns" + this._prefixCount++;
          for (const tt of Array.from(this._ns.values()))
            if (tt === pt) {
              ht = !0;
              break
            }
        } while (ht);
        return pt
      }
    }
    class Jb {}
    var tU;
    Jb.OpenTag = "<", Jb.CloseTag = ">", Jb.Slash = "/", Jb.Question = "?", Jb.Quote = '"', Jb.Equal = "=", Jb.Space = " ", Jb.Semicolon = ":", Jb.Dec = "<?xml", Jb.Xml = "xml", Jb.Xmlns = "xmlns", Jb.Xsi = "xsi", Jb.VersionKeyword = "version", Jb.EncodingKeyword = "encoding", Jb.StandaloneKeyword = "standalone",
      function(tt) {
        tt[tt.Declaration = 0] = "Declaration", tt[tt.Tag = 1] = "Tag", tt[tt.Attribute = 2] = "Attribute", tt[tt.Text = 3] = "Text"
      }(tU || (tU = {}));
    class pU {
      constructor(tt) {
        this._ctxStack = [], this._d = 0, this._w = tt
      }
      dec(tt, pt, ht) {
        return this._w.write(Jb.Dec), this._writeAttStr(Jb.VersionKeyword, tt), pt && this._writeAttStr(Jb.EncodingKeyword, pt), void 0 !== ht && this._writeAttStr(Jb.StandaloneKeyword, ht ? "yes" : "no"), this._w.write(Jb.Question, Jb.CloseTag), this
      }
      att(tt, pt, ht) {
        const Lt = this._peekContext();
        if (!Lt) throw new Error("att() without open element");
        if (Lt.closed) throw new Error(`att() after start tag closed for <${Lt.name}>`);
        if (this._isXmlnsDecl(tt, pt)) {
          if (pt === Jb.Xmlns) Lt.defaultNs = ht, this._registerNamespace(Lt, "", ht), this._writeAttStr(Jb.Xmlns, ht);
          else if (tt) this._registerNamespace(Lt, pt, ht), this._writeAttStr(`${tt}:${pt}`, ht);
          else {
            const tt = pt.slice(6);
            this._registerNamespace(Lt, tt, ht), this._writeAttStr(pt, ht)
          }
          return Lt.lastToken = tU.Attribute, this
        }
        let Rt = pt;
        if (tt) {
          Rt = `${this._ensurePrefixDeclared(Lt,tt)}:${pt}`
        }
        return Lt.lastToken = tU.Attribute, this._writeAttStr(Rt, ht), this
      }
      ele(tt, pt) {
        const ht = this._peekContext();
        ht && this._closeOpenTagIfNeeded(ht);
        let Lt = pt;
        if (tt) {
          Lt = `${this._lookupPrefix(tt)??tt}:${pt}`
        }
        return this._pushContext(Lt, ++this._d), this._w.write(Jb.OpenTag, Lt), this
      }
      text(tt) {
        const pt = this._peekContext();
        if (!pt) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(pt), pt.lastToken = tU.Text, this._w.write(this._escText(tt)), this
      }
      end() {
        const tt = this._popContext();
        return tt && (this._d--, tt.closed ? this._w.write(Jb.OpenTag, Jb.Slash, tt.name, Jb.CloseTag) : this._w.write(Jb.Slash, Jb.CloseTag)), this
      }
      _pushContext(tt, pt) {
        const ht = new pU.Context(tt, pt);
        return this._ctxStack.push(ht), ht
      }
      _popContext() {
        return this._ctxStack.pop()
      }
      _peekContext() {
        return this._ctxStack[this._ctxStack.length - 1]
      }
      get _contextDepth() {
        return this._ctxStack.length
      }
      _writeAttStr(tt, pt) {
        this._w.write(Jb.Space, tt, Jb.Equal, Jb.Quote, this._escAttr(pt), Jb.Quote)
      }
      _lookupPrefix(tt) {
        let pt = this._ctxStack.length - 1;
        if (pt >= 0)
          do {
            const ht = this._ctxStack[pt--],
              Lt = ht.ns2prefix?.get(tt);
            if (Lt) return Lt
          } while (pt >= 0)
      }
      _escText(tt) {
        return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(tt) {
        return this._escText(tt).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(tt, pt) {
        if (tt) return tt === Jb.Xmlns;
        const ht = pt.length,
          Lt = Jb.Xmlns.length;
        return ht >= Lt && (pt.startsWith(Jb.Xmlns) && (pt.length == Lt || pt[Lt] == Jb.Semicolon))
      }
      _registerNamespace(tt, pt, ht) {
        if (pt === Jb.Xml || pt === Jb.Xmlns) throw new Error(`reserved prefix '${pt}'`);
        const Lt = tt.prefix2ns.get(pt);
        if (Lt && Lt !== ht) throw new Error(`prefix '${pt}' already bound to a different namespace`);
        tt.ns2prefix.get(ht) || tt.ns2prefix.set(ht, pt), tt.prefix2ns.set(pt, ht)
      }
      _allocPrefix(tt) {
        let pt = 1;
        for (;;) {
          const ht = "ns" + pt++;
          if (!tt.prefix2ns.has(ht)) return ht
        }
      }
      _ensurePrefixDeclared(tt, pt) {
        const ht = this._lookupPrefix(pt);
        if (ht) return ht;
        if (tt.closed) throw new Error(`can not declare namespace after start tag closed for <${tt.name}>`);
        const Lt = this._allocPrefix(tt);
        return this._writeAttStr(`${Jb.Xmlns}:${Lt}`, pt), this._registerNamespace(tt, Lt, pt), Lt
      }
      _closeOpenTagIfNeeded(tt) {
        tt.closed || (this._w.write(Jb.CloseTag), tt.closed = !0)
      }
    }
    pU.Context = class {
      constructor(tt, pt) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = tt, this.depth = pt
      }
    };
    class hU {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        if (0 === pt.length) return this;
        const Lt = pt.join("");
        return this._chunks.push(Lt), this.count += Lt.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class LU {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = tt, this._opts = pt, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        if (0 === pt.length) return this;
        const Lt = pt.join("");
        if (0 === Lt.length) return this;
        this._pending += Lt, this._pendingChars += Lt.length;
        const Rt = this._opts.flushChars ?? 65536;
        return this._pendingChars >= Rt && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const tt = this._encoder.encode(this._pending);
        return this._sink.push(tt), this.count += tt.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const RU = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      AU = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var bU, UU;
    ! function(tt) {
      tt.micron = "micron", tt.millimeter = "millimeter", tt.centimeter = "centimeter", tt.inch = "inch", tt.foot = "foot", tt.meter = "meter"
    }(bU || (bU = {})),
    function(tt) {
      tt.model = "model", tt.solidsupport = "solidsupport", tt.support = "support", tt.surface = "surface", tt.other = "other"
    }(UU || (UU = {}));
    const GU = "http://schemas.openxmlformats.org/package/2006/content-types",
      eU = "http://schemas.openxmlformats.org/package/2006/relationships";
    var kU;
    ! function(tt) {
      tt.Relationships = "application/vnd.openxmlformats-package.relationships+xml", tt.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", tt.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", tt.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", tt.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", tt.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", tt.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", tt.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", tt.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", tt.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", tt.Png = "image/png", tt.Jpeg = "image/jpeg", tt.Tiff = "image/tiff", tt.Xml = "application/xml"
    }(kU || (kU = {}));
    const mU = "_rels/",
      TU = "3D/",
      OU = "3dmodel.model",
      rU = ".rels",
      fU = "[Content_Types].xml";
    class KU {
      static IsKnown(tt) {
        return KU.Known.has(tt)
      }
      static IsThreeDimModel(tt) {
        return tt === KU.ThreeDimModel
      }
    }
    KU.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", KU.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", KU.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", KU.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", KU.Known = new Set([KU.ThreeDimModel, KU.Thumbnail, KU.PrintTicket, KU.MustPreserve]);
    let iU = (() => {
        let tt, pt, ht = [Wb({
            ns: GU,
            name: "Types"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfContentTypes"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      qU = (() => {
        let tt, pt, ht, Lt, Rt = [Wb({
            ns: GU,
            name: "Default"
          })],
          At = [],
          bt = [],
          Ut = [],
          Gt = [],
          et = [];
        pt = class {
          constructor(tt, pt) {
            this.ext = (0, Mt.l)(this, bt, void 0), this.ct = ((0, Mt.l)(this, Ut), (0, Mt.l)(this, Gt, void 0)), (0, Mt.l)(this, et), this.ext = tt, this.ct = pt
          }
        };
        return (0, Mt.n)(pt, "ThreeMfContentType"), (() => {
          const kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: {
              ns: GU,
              name: "Extension"
            }
          })], Lt = [Pb({
            name: {
              ns: GU,
              name: "ContentType"
            }
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: tt => "ext" in tt,
              get: tt => tt.ext,
              set: (tt, pt) => {
                tt.ext = pt
              }
            },
            metadata: kt
          }, bt, Ut), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: tt => "ct" in tt,
              get: tt => tt.ct,
              set: (tt, pt) => {
                tt.ct = pt
              }
            },
            metadata: kt
          }, Gt, et), (0, Mt.h)(null, tt = {
            value: pt
          }, Rt, {
            kind: "class",
            name: pt.name,
            metadata: kt
          }, null, At), pt = tt.value, kt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kt
          }), (0, Mt.l)(pt, At)
        })(), pt
      })(),
      oU = (() => {
        let tt, pt, ht = [Wb({
            ns: eU,
            name: "Relationships"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfRelationships"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      IU = (() => {
        let tt, pt, ht, Lt, Rt, At = [Wb({
            ns: eU,
            name: "Relationship"
          })],
          bt = [],
          Ut = [],
          Gt = [],
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        pt = class {
          constructor(tt, pt, ht) {
            this.id = (0, Mt.l)(this, Ut, void 0), this.type = ((0, Mt.l)(this, Gt), (0, Mt.l)(this, et, void 0)), this.target = ((0, Mt.l)(this, kt), (0, Mt.l)(this, mt, void 0)), (0, Mt.l)(this, Tt), this.id = tt, this.type = pt, this.target = ht
          }
        };
        return (0, Mt.n)(pt, "ThreeMfRelationship"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "Id"
          })], Lt = [Pb({
            name: "Type"
          })], Rt = [Pb({
            name: "Target"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: tt => "id" in tt,
              get: tt => tt.id,
              set: (tt, pt) => {
                tt.id = pt
              }
            },
            metadata: Ot
          }, Ut, Gt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: tt => "type" in tt,
              get: tt => tt.type,
              set: (tt, pt) => {
                tt.type = pt
              }
            },
            metadata: Ot
          }, et, kt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: tt => "target" in tt,
              get: tt => tt.target,
              set: (tt, pt) => {
                tt.target = pt
              }
            },
            metadata: Ot
          }, mt, Tt), (0, Mt.h)(null, tt = {
            value: pt
          }, At, {
            kind: "class",
            name: pt.name,
            metadata: Ot
          }, null, bt), pt = tt.value, Ot && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          }), (0, Mt.l)(pt, bt)
        })(), pt
      })();
    class QU {
      constructor(tt, pt, ht) {
        this.contentTypes = tt, this.relationships = pt, this.model = ht
      }
    }
    class YU {
      static Zero() {
        return new YU([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(tt) {
        this.values = tt
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class BU {
      constructor(tt) {
        this.o = tt, this._f = new Vb(tt)
      }
      toString(tt) {
        return tt.values.map((tt => this._f.toString(tt))).join(" ")
      }
    }
    let DU = (() => {
        let tt, pt, ht, Lt, Rt, At = [Wb({
            ns: RU,
            name: "model"
          })],
          bt = [],
          Ut = [],
          Gt = [],
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        pt = class {
          constructor() {
            this.unit = (0, Mt.l)(this, Ut, bU.millimeter), this.requiredextensions = ((0, Mt.l)(this, Gt), (0, Mt.l)(this, et, void 0)), this.recommendedextensions = ((0, Mt.l)(this, kt), (0, Mt.l)(this, mt, void 0)), this.metadata = (0, Mt.l)(this, Tt)
          }
        };
        return (0, Mt.n)(pt, "ThreeMfModel"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "unit"
          })], Lt = [Pb({
            name: "requiredextensions"
          })], Rt = [Pb({
            name: "recommendedextensions"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: tt => "unit" in tt,
              get: tt => tt.unit,
              set: (tt, pt) => {
                tt.unit = pt
              }
            },
            metadata: Ot
          }, Ut, Gt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: tt => "requiredextensions" in tt,
              get: tt => tt.requiredextensions,
              set: (tt, pt) => {
                tt.requiredextensions = pt
              }
            },
            metadata: Ot
          }, et, kt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: tt => "recommendedextensions" in tt,
              get: tt => tt.recommendedextensions,
              set: (tt, pt) => {
                tt.recommendedextensions = pt
              }
            },
            metadata: Ot
          }, mt, Tt), (0, Mt.h)(null, tt = {
            value: pt
          }, At, {
            kind: "class",
            name: pt.name,
            metadata: Ot
          }, null, bt), pt = tt.value, Ot && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          })
        })(), pt.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, Mt.l)(pt, bt), pt
      })(),
      MU = (() => {
        let tt, pt, ht, Lt, Rt, At = [Wb({
            ns: RU,
            name: "meta"
          })],
          bt = [],
          Ut = [],
          Gt = [],
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        pt = class {
          constructor(tt, pt, ht, Lt) {
            this.name = (0, Mt.l)(this, Ut, void 0), this.preserve = ((0, Mt.l)(this, Gt), (0, Mt.l)(this, et, void 0)), this.type = ((0, Mt.l)(this, kt), (0, Mt.l)(this, mt, void 0)), this.value = (0, Mt.l)(this, Tt), this.name = tt, this.value = pt, this.preserve = ht, this.type = Lt
          }
        };
        return (0, Mt.n)(pt, "ThreeMfMeta"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "name"
          })], Lt = [Pb({
            name: "preserve"
          })], Rt = [Pb({
            name: "type"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, pt) => {
                tt.name = pt
              }
            },
            metadata: Ot
          }, Ut, Gt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: tt => "preserve" in tt,
              get: tt => tt.preserve,
              set: (tt, pt) => {
                tt.preserve = pt
              }
            },
            metadata: Ot
          }, et, kt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: tt => "type" in tt,
              get: tt => tt.type,
              set: (tt, pt) => {
                tt.type = pt
              }
            },
            metadata: Ot
          }, mt, Tt), (0, Mt.h)(null, tt = {
            value: pt
          }, At, {
            kind: "class",
            name: pt.name,
            metadata: Ot
          }, null, bt), pt = tt.value, Ot && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          }), (0, Mt.l)(pt, bt)
        })(), pt
      })(),
      CU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "metadatagroup"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfMetadataGroup"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      jU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "resources"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.object = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfResources"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      lU = (() => {
        let tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et = [Wb({
            ns: RU,
            name: "object"
          })],
          kt = [],
          mt = [],
          Tt = [],
          Ot = [],
          rt = [],
          ft = [],
          Kt = [],
          it = [],
          qt = [],
          ot = [],
          It = [],
          Qt = [],
          Yt = [],
          Bt = [],
          Dt = [];
        pt = class {
          constructor(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.model;
            this.id = (0, Mt.l)(this, mt, void 0), this.type = ((0, Mt.l)(this, Tt), (0, Mt.l)(this, Ot, void 0)), this.thumbnail = ((0, Mt.l)(this, rt), (0, Mt.l)(this, ft, void 0)), this.partnumber = ((0, Mt.l)(this, Kt), (0, Mt.l)(this, it, void 0)), this.name = ((0, Mt.l)(this, qt), (0, Mt.l)(this, ot, void 0)), this.pid = ((0, Mt.l)(this, It), (0, Mt.l)(this, Qt, void 0)), this.pindex = ((0, Mt.l)(this, Yt), (0, Mt.l)(this, Bt, void 0)), this.metadatagroup = (0, Mt.l)(this, Dt), this.id = tt, this.type = pt
          }
        };
        return (0, Mt.n)(pt, "ThreeMfObject"), (() => {
          const Ct = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "id"
          })], Lt = [Pb({
            name: "type"
          })], Rt = [Pb({
            name: "thumbnail"
          })], At = [Pb({
            name: "partnumber"
          })], bt = [Pb({
            name: "name"
          })], Ut = [Pb({
            name: "pid"
          })], Gt = [Pb({
            name: "pindex"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: tt => "id" in tt,
              get: tt => tt.id,
              set: (tt, pt) => {
                tt.id = pt
              }
            },
            metadata: Ct
          }, mt, Tt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: tt => "type" in tt,
              get: tt => tt.type,
              set: (tt, pt) => {
                tt.type = pt
              }
            },
            metadata: Ct
          }, Ot, rt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: tt => "thumbnail" in tt,
              get: tt => tt.thumbnail,
              set: (tt, pt) => {
                tt.thumbnail = pt
              }
            },
            metadata: Ct
          }, ft, Kt), (0, Mt.h)(null, null, At, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: tt => "partnumber" in tt,
              get: tt => tt.partnumber,
              set: (tt, pt) => {
                tt.partnumber = pt
              }
            },
            metadata: Ct
          }, it, qt), (0, Mt.h)(null, null, bt, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, pt) => {
                tt.name = pt
              }
            },
            metadata: Ct
          }, ot, It), (0, Mt.h)(null, null, Ut, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: tt => "pid" in tt,
              get: tt => tt.pid,
              set: (tt, pt) => {
                tt.pid = pt
              }
            },
            metadata: Ct
          }, Qt, Yt), (0, Mt.h)(null, null, Gt, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: tt => "pindex" in tt,
              get: tt => tt.pindex,
              set: (tt, pt) => {
                tt.pindex = pt
              }
            },
            metadata: Ct
          }, Bt, Dt), (0, Mt.h)(null, tt = {
            value: pt
          }, et, {
            kind: "class",
            name: pt.name,
            metadata: Ct
          }, null, kt), pt = tt.value, Ct && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ct
          }), (0, Mt.l)(pt, kt)
        })(), pt
      })(),
      XU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "mesh"
          })],
          Lt = [];
        pt = class {
          constructor(tt, pt) {
            this.vertices = tt ?? new sU, this.triangles = pt ?? new WU
          }
        };
        return (0, Mt.n)(pt, "ThreeMfMesh"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      sU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "vertices"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfVertices"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      dU = (() => {
        let tt, pt, ht, Lt, Rt, At = [Wb({
            ns: RU,
            name: "vertex"
          })],
          bt = [],
          Ut = [],
          Gt = [],
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        pt = class {
          constructor() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, Mt.l)(this, Ut, void 0), this.y = ((0, Mt.l)(this, Gt), (0, Mt.l)(this, et, void 0)), this.z = ((0, Mt.l)(this, kt), (0, Mt.l)(this, mt, void 0)), (0, Mt.l)(this, Tt), this.x = tt, this.y = pt, this.z = ht
          }
        };
        return (0, Mt.n)(pt, "ThreeMfVertex"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "x"
          })], Lt = [Pb({
            name: "y"
          })], Rt = [Pb({
            name: "z"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: tt => "x" in tt,
              get: tt => tt.x,
              set: (tt, pt) => {
                tt.x = pt
              }
            },
            metadata: Ot
          }, Ut, Gt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: tt => "y" in tt,
              get: tt => tt.y,
              set: (tt, pt) => {
                tt.y = pt
              }
            },
            metadata: Ot
          }, et, kt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: tt => "z" in tt,
              get: tt => tt.z,
              set: (tt, pt) => {
                tt.z = pt
              }
            },
            metadata: Ot
          }, mt, Tt), (0, Mt.h)(null, tt = {
            value: pt
          }, At, {
            kind: "class",
            name: pt.name,
            metadata: Ot
          }, null, bt), pt = tt.value, Ot && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          }), (0, Mt.l)(pt, bt)
        })(), pt
      })(),
      WU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "triangles"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfTriangles"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      uU = (() => {
        let tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et = [Wb({
            ns: RU,
            name: "triangle"
          })],
          kt = [],
          mt = [],
          Tt = [],
          Ot = [],
          rt = [],
          ft = [],
          Kt = [],
          it = [],
          qt = [],
          ot = [],
          It = [],
          Qt = [],
          Yt = [],
          Bt = [],
          Dt = [];
        pt = class {
          constructor(tt, pt, ht) {
            this.v1 = (0, Mt.l)(this, mt, void 0), this.v2 = ((0, Mt.l)(this, Tt), (0, Mt.l)(this, Ot, void 0)), this.v3 = ((0, Mt.l)(this, rt), (0, Mt.l)(this, ft, void 0)), this.p1 = ((0, Mt.l)(this, Kt), (0, Mt.l)(this, it, void 0)), this.p2 = ((0, Mt.l)(this, qt), (0, Mt.l)(this, ot, void 0)), this.p3 = ((0, Mt.l)(this, It), (0, Mt.l)(this, Qt, void 0)), this.pid = ((0, Mt.l)(this, Yt), (0, Mt.l)(this, Bt, void 0)), (0, Mt.l)(this, Dt), this.v1 = tt, this.v2 = pt, this.v3 = ht
          }
        };
        return (0, Mt.n)(pt, "ThreeMfTriangle"), (() => {
          const Ct = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "v1"
          })], Lt = [Pb({
            name: "v2"
          })], Rt = [Pb({
            name: "v3"
          })], At = [Pb({
            name: "p1"
          })], bt = [Pb({
            name: "p2"
          })], Ut = [Pb({
            name: "p3"
          })], Gt = [Pb({
            name: "pid"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: tt => "v1" in tt,
              get: tt => tt.v1,
              set: (tt, pt) => {
                tt.v1 = pt
              }
            },
            metadata: Ct
          }, mt, Tt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: tt => "v2" in tt,
              get: tt => tt.v2,
              set: (tt, pt) => {
                tt.v2 = pt
              }
            },
            metadata: Ct
          }, Ot, rt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: tt => "v3" in tt,
              get: tt => tt.v3,
              set: (tt, pt) => {
                tt.v3 = pt
              }
            },
            metadata: Ct
          }, ft, Kt), (0, Mt.h)(null, null, At, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: tt => "p1" in tt,
              get: tt => tt.p1,
              set: (tt, pt) => {
                tt.p1 = pt
              }
            },
            metadata: Ct
          }, it, qt), (0, Mt.h)(null, null, bt, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: tt => "p2" in tt,
              get: tt => tt.p2,
              set: (tt, pt) => {
                tt.p2 = pt
              }
            },
            metadata: Ct
          }, ot, It), (0, Mt.h)(null, null, Ut, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: tt => "p3" in tt,
              get: tt => tt.p3,
              set: (tt, pt) => {
                tt.p3 = pt
              }
            },
            metadata: Ct
          }, Qt, Yt), (0, Mt.h)(null, null, Gt, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: tt => "pid" in tt,
              get: tt => tt.pid,
              set: (tt, pt) => {
                tt.pid = pt
              }
            },
            metadata: Ct
          }, Bt, Dt), (0, Mt.h)(null, tt = {
            value: pt
          }, et, {
            kind: "class",
            name: pt.name,
            metadata: Ct
          }, null, kt), pt = tt.value, Ct && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ct
          }), (0, Mt.l)(pt, kt)
        })(), pt
      })(),
      PU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "components"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.component = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfComponents"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      gU = (() => {
        let tt, pt, ht, Lt, Rt = [Wb({
            ns: RU,
            name: "component"
          })],
          At = [],
          bt = [],
          Ut = [],
          Gt = [],
          et = [];
        pt = class {
          constructor(tt, pt) {
            this.objectid = (0, Mt.l)(this, bt, void 0), this.transform = ((0, Mt.l)(this, Ut), (0, Mt.l)(this, Gt, void 0)), (0, Mt.l)(this, et), this.objectid = tt, this.transform = pt
          }
        };
        return (0, Mt.n)(pt, "ThreeMfComponent"), (() => {
          const kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "objectid"
          })], Lt = [Pb({
            name: "transform",
            formatter: BU
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: tt => "objectid" in tt,
              get: tt => tt.objectid,
              set: (tt, pt) => {
                tt.objectid = pt
              }
            },
            metadata: kt
          }, bt, Ut), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: tt => "transform" in tt,
              get: tt => tt.transform,
              set: (tt, pt) => {
                tt.transform = pt
              }
            },
            metadata: kt
          }, Gt, et), (0, Mt.h)(null, tt = {
            value: pt
          }, Rt, {
            kind: "class",
            name: pt.name,
            metadata: kt
          }, null, At), pt = tt.value, kt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kt
          }), (0, Mt.l)(pt, At)
        })(), pt
      })(),
      FU = (() => {
        let tt, pt, ht, Lt = [Wb({
            ns: RU,
            name: "basematerials"
          })],
          Rt = [],
          At = [],
          bt = [];
        pt = class {
          constructor(tt) {
            this.id = (0, Mt.l)(this, At, void 0), this.base = ((0, Mt.l)(this, bt), []), this.id = tt
          }
        };
        return (0, Mt.n)(pt, "ThreeMfBaseMaterials"), (() => {
          const Ut = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "id"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: tt => "id" in tt,
              get: tt => tt.id,
              set: (tt, pt) => {
                tt.id = pt
              }
            },
            metadata: Ut
          }, At, bt), (0, Mt.h)(null, tt = {
            value: pt
          }, Lt, {
            kind: "class",
            name: pt.name,
            metadata: Ut
          }, null, Rt), pt = tt.value, Ut && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ut
          }), (0, Mt.l)(pt, Rt)
        })(), pt
      })(),
      nU = (() => {
        let tt, pt, ht, Lt, Rt = [Wb({
            ns: RU,
            name: "base"
          })],
          At = [],
          bt = [],
          Ut = [],
          Gt = [],
          et = [];
        pt = class {
          constructor(tt, pt) {
            this.name = (0, Mt.l)(this, bt, void 0), this.displaycolor = ((0, Mt.l)(this, Ut), (0, Mt.l)(this, Gt, void 0)), (0, Mt.l)(this, et), this.name = tt, this.displaycolor = pt
          }
        };
        return (0, Mt.n)(pt, "ThreeMfBase"), (() => {
          const kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "name"
          })], Lt = [Pb({
            name: "displaycolor"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, pt) => {
                tt.name = pt
              }
            },
            metadata: kt
          }, bt, Ut), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: tt => "displaycolor" in tt,
              get: tt => tt.displaycolor,
              set: (tt, pt) => {
                tt.displaycolor = pt
              }
            },
            metadata: kt
          }, Gt, et), (0, Mt.h)(null, tt = {
            value: pt
          }, Rt, {
            kind: "class",
            name: pt.name,
            metadata: kt
          }, null, At), pt = tt.value, kt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kt
          }), (0, Mt.l)(pt, At)
        })(), pt
      })(),
      vU = (() => {
        let tt, pt, ht = [Wb({
            ns: RU,
            name: "build"
          })],
          Lt = [];
        pt = class {
          constructor() {
            this.item = []
          }
        };
        return (0, Mt.n)(pt, "ThreeMfBuild"), (() => {
          const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Mt.h)(null, tt = {
            value: pt
          }, ht, {
            kind: "class",
            name: pt.name,
            metadata: Rt
          }, null, Lt), pt = tt.value, Rt && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rt
          }), (0, Mt.l)(pt, Lt)
        })(), pt
      })(),
      ZU = (() => {
        let tt, pt, ht, Lt, Rt, At = [Wb({
            ns: RU,
            name: "item"
          })],
          bt = [],
          Ut = [],
          Gt = [],
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        pt = class {
          constructor(tt, pt, ht) {
            this.objectid = (0, Mt.l)(this, Ut, void 0), this.transform = ((0, Mt.l)(this, Gt), (0, Mt.l)(this, et, void 0)), this.partnumber = ((0, Mt.l)(this, kt), (0, Mt.l)(this, mt, void 0)), this.metadatagroup = (0, Mt.l)(this, Tt), this.objectid = tt, this.transform = pt, this.partnumber = ht
          }
        };
        return (0, Mt.n)(pt, "ThreeMfItem"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ht = [Pb({
            name: "objectid"
          })], Lt = [Pb({
            name: "transform",
            formatter: BU
          })], Rt = [Pb({
            name: "partnumber"
          })], (0, Mt.h)(null, null, ht, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: tt => "objectid" in tt,
              get: tt => tt.objectid,
              set: (tt, pt) => {
                tt.objectid = pt
              }
            },
            metadata: Ot
          }, Ut, Gt), (0, Mt.h)(null, null, Lt, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: tt => "transform" in tt,
              get: tt => tt.transform,
              set: (tt, pt) => {
                tt.transform = pt
              }
            },
            metadata: Ot
          }, et, kt), (0, Mt.h)(null, null, Rt, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: tt => "partnumber" in tt,
              get: tt => tt.partnumber,
              set: (tt, pt) => {
                tt.partnumber = pt
              }
            },
            metadata: Ot
          }, mt, Tt), (0, Mt.h)(null, tt = {
            value: pt
          }, At, {
            kind: "class",
            name: pt.name,
            metadata: Ot
          }, null, bt), pt = tt.value, Ot && Object.defineProperty(pt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          }), (0, Mt.l)(pt, bt)
        })(), pt
      })();
    class yU {
      constructor(tt, pt) {
        this._object = new lU(tt, pt)
      }
      withName(tt) {
        return this._object.name = tt, this
      }
      withThumbnail(tt) {
        return this._object.thumbnail = tt, this
      }
      withProperty(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = tt, this._object.id = pt, this
      }
      build() {
        return this._object
      }
      reset(tt, pt) {
        this._object = new lU(tt, pt)
      }
    }
    class NU extends yU {
      constructor(tt) {
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.model), this._object.content = new PU
      }
      withComponent(tt, pt) {
        return this._object.content.component.push(new gU(tt, pt)), this
      }
    }
    class wU extends yU {
      constructor(tt) {
        super(tt, UU.model)
      }
      withPostProcessHandlers(tt, pt) {
        return this._vh = tt, this._th = pt, this
      }
      withData(tt) {
        return this._object.content = this._buildMesh(tt), this
      }
      withMaterial(tt, pt) {
        return this._object.pid = tt, this._object.pindex = pt, this
      }
      _buildMesh(tt) {
        const pt = this._buildVertices(tt.positions),
          ht = this._buildTriangle(tt.indices);
        return new XU(pt, ht)
      }
      _buildVertices(tt) {
        const pt = new sU;
        if (tt)
          for (let ht = 0; ht < tt.length;) {
            const Lt = tt[ht++],
              Rt = tt[ht++],
              At = tt[ht++];
            let bt = new dU(Lt, Rt, At);
            this._vh && (bt = this._vh(bt)), pt.vertex.push(bt)
          }
        return pt
      }
      _buildTriangle(tt) {
        const pt = new WU;
        if (tt)
          for (let ht = 0; ht < tt.length;) {
            const Lt = tt[ht++],
              Rt = tt[ht++],
              At = tt[ht++];
            let bt = new uU(Lt, Rt, At);
            this._th && (bt = this._th(bt)), pt.triangle.push(bt)
          }
        return pt
      }
    }
    class xU {
      constructor(tt) {
        this._m = new FU(tt)
      }
      withColor(tt, pt) {
        this._m.base = this._m.base ?? [];
        let ht = this._m.base.find((pt => pt.name.toLowerCase() === tt.toLowerCase()));
        return ht ? (ht.displaycolor = this._rgbaToHex(pt), this) : (ht = new nU(tt, this._rgbaToHex(pt)), this._m.base.push(ht), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(tt) {
        const pt = tt => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(tt, 1 / 2.2)))),
          ht = pt(tt.r).toString(16).padStart(2, "0").toUpperCase(),
          Lt = pt(tt.g).toString(16).padStart(2, "0").toUpperCase(),
          Rt = pt(tt.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof tt.a) {
          return `#${ht}${Lt}${Rt}${Math.round(Math.min(255,Math.max(0,255*tt.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${ht}${Lt}${Rt}`
      }
    }
    class HU {
      constructor() {
        this._model = new DU, this._objects = new Map
      }
      withMetaData(tt, pt, ht, Lt) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new MU(tt, pt, ht, Lt)), this
      }
      withMaterial(tt) {
        return tt instanceof xU && (tt = tt.build()), tt && (this._model.resources = this._model.resources ?? new jU, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(tt)), this
      }
      withMesh(tt) {
        return tt instanceof wU && (tt = tt.build()), this._model.resources = this._model.resources ?? new jU, this._model.resources.object.push(tt), this
      }
      withComponents(tt) {
        return tt instanceof NU && (tt = tt.build()), this._model.resources = this._model.resources ?? new jU, this._model.resources.object.push(tt), this
      }
      withBuild(tt, pt, ht) {
        return this._model.build = this._model.build ?? new vU, this._model.build.item?.push(new ZU(tt, pt, ht)), this
      }
      withUnit(tt) {
        return this._model.unit = tt, this
      }
      reset() {
        return this._model = new DU, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    HU.KnownMetaSet = new Set(DU.KnownMeta.map((tt => tt.toLowerCase())));
    class VU {
      withContentType(tt) {
        this._cts || (this._cts = new iU);
        const pt = this._cts.items;
        return pt.some((pt => pt.ext === tt.ext && pt.ct === tt.ct)) || pt.push(tt), this
      }
      withRelationship(tt) {
        this._rs || (this._rs = new oU);
        const pt = this._rs.items;
        return pt.some((pt => pt.id === tt.id)) || pt.push(tt), this.withContentType(new qU("rels", kU.Relationships)), this
      }
      withModel(tt) {
        return tt instanceof HU && (tt = tt.build()), this._m = tt, this.withContentType(new qU("model", kU.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const tt = `${TU}${OU}`;
        if (!this._rs) {
          const pt = `/${tt}`;
          this.withRelationship(new IU("rel0", KU.ThreeDimModel, pt))
        }
        return new QU(this._cts, this._rs, this._m)
      }
    }
    class cU {
      constructor(tt) {
        this._o = tt
      }
      get options() {
        return this._o
      }
      async serializeAsync(tt) {
        const pt = await this.ensureZipLibReadyAsync();
        if (!pt) return;
        const ht = pt.Zip,
          Lt = pt.ZipDeflate;
        if (!ht || !Lt) throw new Error("fflate Zip / ZipDeflate not available");
        const Rt = function(tt, pt, ht) {
          const Rt = new Lt(pt, {
            level: 6
          });
          tt.add(Rt);
          const At = function(tt) {
              return {
                push: (pt, ht) => tt.push(pt, ht)
              }
            }(Rt),
            bt = new LU(At),
            Ut = new pU(bt).dec("1.0", "UTF-8");
          new Sb(Ut).serialize(ht), bt.finish()
        };
        for (var At = arguments.length, bt = new Array(At > 1 ? At - 1 : 0), Ut = 1; Ut < At; Ut++) bt[Ut - 1] = arguments[Ut];
        const Gt = this.toDocument(...bt);
        if (!Gt) return;
        const et = new ht(tt);
        Rt(et, fU, Gt.contentTypes), Rt(et, `${mU}${rU}`, Gt.relationships), Rt(et, `${TU}${OU}`, Gt.model), et.end()
      }
      toDocument() {
        const tt = (new HU).withUnit(this._o?.unit ?? bU.millimeter);
        if (this.options.metadata)
          for (const Rt in this.options.metadata) tt.withMetaData(Rt, this.options.metadata[Rt]);
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return (new VU).withModel(this.toModel(tt, ...ht)).build()
      }
    }
    class zU {
      static async SerializeToMemoryAsync(tt) {
        const pt = new Array;
        let ht = 0;
        for (var Lt = arguments.length, Rt = new Array(Lt > 1 ? Lt - 1 : 0), At = 1; At < Lt; At++) Rt[At - 1] = arguments[At];
        if (await tt.serializeAsync((function(tt, Lt, Rt) {
            pt.push(Lt), ht += Lt.length
          }), ...Rt), !ht) return;
        const bt = new Uint8Array(ht);
        let Ut = 0;
        for (const Gt of pt) bt.set(Gt, Ut), Ut += Gt.length;
        return bt
      }
    }
    class aU {}
    aU.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class EU {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = tt, this._to = pt, this._step = ht, this._i = tt
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const tt = this._i;
        return this._i += this._step, tt
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class SU extends cU {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...SU.DefaultOptions,
          ...tt
        })
      }
      toModel(tt) {
        for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
        ht = ht.filter((tt => tt instanceof mL.d || tt instanceof Ot.b));
        const Rt = new EU,
          At = tt,
          bt = new Map,
          Ut = this.options.exportInstances ? [] : null;
        for (let Gt = 0; Gt < ht.length; Gt++) {
          const tt = ht[Gt];
          if (tt instanceof Ot.b) {
            Ut?.push(tt);
            continue
          }
          const pt = tt.name || `mesh${Gt}`,
            Lt = tt.getWorldMatrix(),
            et = this._handleBabylonTo3mfMatrixTransformToRef(Lt, YU.Zero()),
            kt = tt.FX;
          if (void 0 === kt) continue;
          const mt = 1 == kt.length;
          for (let ht = 0; ht < kt.length; ht++) {
            const Lt = kt[ht],
              Ut = this._extractSubMesh(tt, Lt);
            if (Ut) {
              const tt = mt ? `${pt}` : `${pt}_${ht}`,
                Gt = new wU(Rt.next()).withData(Ut).withName(tt).build();
              At.withMesh(Gt), At.withBuild(Gt.id, et), bt.set(Lt, Gt)
            }
          }
        }
        if (Ut && Ut.length) {
          const tt = this._groupBy(Ut, (tt => tt.ckt));
          for (const [pt, ht] of Array.from(tt.entries()))
            if (ht && ht.length)
              for (let tt = 0; tt < ht.length; tt++) {
                const Lt = ht[tt].getWorldMatrix(),
                  Rt = pt.FX;
                for (let tt = 0; tt < Rt.length; tt++) {
                  const pt = Rt[tt],
                    ht = bt.get(pt);
                  ht && At.withBuild(ht.id, this._handleBabylonTo3mfMatrixTransformToRef(Lt, YU.Zero()))
                }
              }
        }
        return At.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const tt = globalThis;
          return tt.fflate || await Rt.Tools.LoadScriptAsync(aU.FFLATEUrl), tt.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(tt, pt) {
        const ht = tt.UUt();
        if (!ht) return;
        const Lt = tt.getVerticesData(SU._PositionKind);
        if (!Lt) return;
        if (0 == pt.indexStart && pt.indexCount == ht.length) return {
          positions: Lt,
          indices: ht
        };
        const Rt = pt.indexStart,
          At = new Map,
          bt = [],
          Ut = new Uint32Array(pt.indexCount);
        for (let Gt = 0; Gt < pt.indexCount; Gt++) {
          const tt = ht[Rt + Gt];
          let pt = At.get(tt);
          if (void 0 === pt) {
            pt = At.size, At.set(tt, pt);
            const ht = 3 * tt;
            bt.push(Lt[ht], Lt[ht + 1], Lt[ht + 2])
          }
          Ut[Gt] = pt
        }
        return {
          positions: new Float32Array(bt),
          indices: Ut
        }
      }
      _groupBy(tt, pt) {
        const ht = new Map;
        for (const Lt of tt) {
          const tt = pt(Lt),
            Rt = ht.get(tt);
          Rt ? Rt.push(Lt) : ht.set(tt, [Lt])
        }
        return ht
      }
      _handleBabylonTo3mfMatrixTransformToRef(tt, pt) {
        const ht = tt.multiplyToRef(SU._R_BJS_TO_3MF, nt.c.Zero()).m;
        return pt.values = [ht[0], ht[1], ht[2], ht[4], ht[5], ht[6], ht[8], ht[9], ht[10], ht[12], ht[13], ht[14]], pt
      }
    }
    SU.DefaultOptions = {
      unit: bU.meter,
      exportInstances: !1
    }, SU._PositionKind = "position", SU._R_BJS_TO_3MF = nt.c.RotationX(Math.PI / 2).multiply(nt.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);