export const id = 263;
export const ids = [263, 268];
export const modules = {
  54230: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(54152),
      qt = bt(41796);
    let Kt = !1;

    function Wt() {
      Kt || (Kt = !0, qt.d.prototype._sphericalPolynomialTargetSize = 0, qt.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(qt.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = dt.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((tt => {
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
  38660: (tt, jt, bt) => {
    bt.d(jt, {
      Color3: () => dt.b,
      d: () => dt.d
    });
    var dt = bt(38663);
    (0, dt.e)()
  },
  39236: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(39243);
    class qt {
      static GetPlanes(tt) {
        const jt = [];
        for (let bt = 0; bt < 6; bt++) jt.push(new dt.c(0, 0, 0, 0));
        return qt.GetPlanesToRef(tt, jt), jt
      }
      static GetNearPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[2], jt.normal.y = bt[7] + bt[6], jt.normal.z = bt[11] + bt[10], jt.d = bt[15] + bt[14], jt.normalize()
      }
      static GetFarPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[2], jt.normal.y = bt[7] - bt[6], jt.normal.z = bt[11] - bt[10], jt.d = bt[15] - bt[14], jt.normalize()
      }
      static GetLeftPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[0], jt.normal.y = bt[7] + bt[4], jt.normal.z = bt[11] + bt[8], jt.d = bt[15] + bt[12], jt.normalize()
      }
      static GetRightPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[0], jt.normal.y = bt[7] - bt[4], jt.normal.z = bt[11] - bt[8], jt.d = bt[15] - bt[12], jt.normalize()
      }
      static GetTopPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[1], jt.normal.y = bt[7] - bt[5], jt.normal.z = bt[11] - bt[9], jt.d = bt[15] - bt[13], jt.normalize()
      }
      static GetBottomPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[1], jt.normal.y = bt[7] + bt[5], jt.normal.z = bt[11] + bt[9], jt.d = bt[15] + bt[13], jt.normalize()
      }
      static GetPlanesToRef(tt, jt) {
        qt.GetNearPlaneToRef(tt, jt[0]), qt.GetFarPlaneToRef(tt, jt[1]), qt.GetLeftPlaneToRef(tt, jt[2]), qt.GetRightPlaneToRef(tt, jt[3]), qt.GetTopPlaneToRef(tt, jt[4]), qt.GetBottomPlaneToRef(tt, jt[5])
      }
      static IsPointInFrustum(tt, jt) {
        for (let bt = 0; bt < 6; bt++)
          if (jt[bt].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  39243: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(38548);
    class qt {
      constructor(tt, jt, bt, qt) {
        this.normal = new dt.o(tt, jt, bt), this.d = qt
      }
      RKt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new qt(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jt = 0;
        return 0 !== tt && (jt = 1 / tt), this.normal.x *= jt, this.normal.y *= jt, this.normal.z *= jt, this.d *= jt, this
      }
      transform(tt) {
        const jt = qt._TmpMatrix;
        tt.invertToRef(jt);
        const bt = jt.m,
          dt = this.normal.x,
          Kt = this.normal.y,
          Wt = this.normal.z,
          Dt = this.d,
          Qt = dt * bt[0] + Kt * bt[1] + Wt * bt[2] + Dt * bt[3],
          Ct = dt * bt[4] + Kt * bt[5] + Wt * bt[6] + Dt * bt[7],
          Jt = dt * bt[8] + Kt * bt[9] + Wt * bt[10] + Dt * bt[11],
          Vt = dt * bt[12] + Kt * bt[13] + Wt * bt[14] + Dt * bt[15];
        return new qt(Qt, Ct, Jt, Vt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, jt, bt) {
        const dt = jt.x - tt.x,
          qt = jt.y - tt.y,
          Kt = jt.z - tt.z,
          Wt = bt.x - tt.x,
          Dt = bt.y - tt.y,
          Qt = bt.z - tt.z,
          Ct = qt * Qt - Kt * Dt,
          Jt = Kt * Wt - dt * Qt,
          Vt = dt * Dt - qt * Wt,
          pt = Math.sqrt(Ct * Ct + Jt * Jt + Vt * Vt);
        let It;
        return It = 0 !== pt ? 1 / pt : 0, this.normal.x = Ct * It, this.normal.y = Jt * It, this.normal.z = Vt * It, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, jt) {
        return dt.o.Dot(this.normal, tt) <= jt
      }
      signedDistanceTo(tt) {
        return dt.o.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new qt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, jt, bt) {
        const dt = new qt(0, 0, 0, 0);
        return dt.copyFromPoints(tt, jt, bt), dt
      }
      static FromPositionAndNormal(tt, jt) {
        const bt = new qt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, jt, bt)
      }
      static FromPositionAndNormalToRef(tt, jt, bt) {
        return bt.normal.Tm(jt), bt.normal.normalize(), bt.d = -tt.dot(bt.normal), bt
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, jt, bt) {
        const qt = -(jt.x * tt.x + jt.y * tt.y + jt.z * tt.z);
        return dt.o.Dot(bt, jt) + qt
      }
    }
    qt._TmpMatrix = dt.c.Identity()
  },
  38543: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Matrix: () => dt.c,
      Quaternion: () => dt.e,
      RegisterMathVector: () => dt.g,
      TmpVectors: () => dt.j,
      Vector2: () => dt.n,
      sI: () => dt.o,
      Vector4: () => dt.s
    });
    var dt = bt(38548);
    (0, dt.g)()
  },
  39612: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt, bt, dt) {
        this.x = tt, this.y = jt, this.width = bt, this.height = dt
      }
      toGlobal(tt, jt) {
        return new dt(this.x * tt, this.y * jt, this.width * tt, this.height * jt)
      }
      toGlobalToRef(tt, jt, bt) {
        return bt.x = this.x * tt, bt.y = this.y * jt, bt.width = this.width * tt, bt.height = this.height * jt, this
      }
      clone() {
        return new dt(this.x, this.y, this.width, this.height)
      }
    }
  },
  54152: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(41792),
      Wt = bt(38553),
      Dt = bt(38663);
    class Qt {
      constructor(tt, jt, bt, dt) {
        this.name = tt, this.worldAxisForNormal = jt, this.worldAxisForFileX = bt, this.worldAxisForFileY = dt
      }
    }
    class Ct {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.Hx()?.HI().flushFramebuffer();
        const jt = tt.getSize().width,
          bt = tt._sphericalPolynomialTargetSize,
          dt = bt > 0 ? this._NearestPow2Floor(bt) : 0,
          qt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          Kt = dt > 0 && dt < jt && qt,
          Wt = Kt ? Math.max(0, Math.round(Math.log2(jt / dt))) : 0,
          Dt = Kt ? Math.max(1, Math.floor(jt / Math.pow(2, Wt))) : jt,
          Qt = tt.readPixels(0, Wt, void 0, !1),
          Ct = tt.readPixels(1, Wt, void 0, !1);
        let Jt, Vt;
        tt.isRenderTarget ? (Jt = tt.readPixels(3, Wt, void 0, !1), Vt = tt.readPixels(2, Wt, void 0, !1)) : (Jt = tt.readPixels(2, Wt, void 0, !1), Vt = tt.readPixels(3, Wt, void 0, !1));
        const pt = tt.readPixels(4, Wt, void 0, !1),
          It = tt.readPixels(5, Wt, void 0, !1),
          Tt = tt.gammaSpace,
          nt = dt > 0 && dt < jt && !Kt;
        return new Promise((tt => {
          Promise.all([Ct, Qt, Jt, Vt, pt, It]).then((bt => {
            let [qt, Kt, Wt, Qt, Ct, Jt] = bt, Vt = Dt;
            if (nt) {
              const tt = 4;
              qt = this._DownsampleFace(qt, jt, dt, tt), Kt = this._DownsampleFace(Kt, jt, dt, tt), Wt = this._DownsampleFace(Wt, jt, dt, tt), Qt = this._DownsampleFace(Qt, jt, dt, tt), Ct = this._DownsampleFace(Ct, jt, dt, tt), Jt = this._DownsampleFace(Jt, jt, dt, tt), Vt = dt
            }
            const pt = {
              size: Vt,
              right: Kt,
              left: qt,
              up: Wt,
              down: Qt,
              front: Ct,
              back: Jt,
              format: 5,
              type: qt instanceof Float32Array ? 1 : 0,
              gammaSpace: Tt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(pt))
          }))
        }))
      }
      static _AreaElement(tt, jt) {
        return Math.atan2(tt * jt, Math.sqrt(tt * tt + jt * jt + 1))
      }
      static _DownsampleFace(tt, jt, bt, dt) {
        const qt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          Kt = bt * bt * dt,
          Wt = new Float32Array(Kt),
          Dt = jt / bt,
          Qt = 1 / (Dt * Dt);
        for (let Jt = 0; Jt < bt; Jt++) {
          const tt = Math.floor(Jt * Dt),
            Kt = Math.floor((Jt + 1) * Dt);
          for (let Ct = 0; Ct < bt; Ct++) {
            const Vt = Math.floor(Ct * Dt),
              pt = Math.floor((Ct + 1) * Dt),
              It = (Jt * bt + Ct) * dt;
            for (let bt = 0; bt < dt; bt++) {
              let Dt = 0;
              for (let Wt = tt; Wt < Kt; Wt++)
                for (let tt = Vt; tt < pt; tt++) Dt += qt[(Wt * jt + tt) * dt + bt];
              Wt[It + bt] = Dt * Qt
            }
          }
        }
        if (tt instanceof Float32Array) return Wt;
        const Ct = new(0, tt.constructor)(Kt);
        for (let Jt = 0; Jt < Kt; Jt++) Ct[Jt] = Wt[Jt] + .5 | 0;
        return Ct
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = jt > 0 ? this._NearestPow2Floor(jt) : 0;
        if (bt > 0 && tt.size > bt) {
          const jt = 5 === tt.format ? 4 : 3,
            dt = ["right", "left", "up", "down", "front", "back"],
            qt = {};
          for (const Kt of dt) qt[Kt] = this._DownsampleFace(tt[Kt], tt.size, bt, jt);
          tt = {
            ...tt,
            ...qt,
            size: bt
          }
        }
        const dt = new Kt.e;
        let Qt = 0;
        const Ct = 2 / tt.size,
          Jt = Ct,
          Vt = .5 * Ct,
          pt = Vt - 1;
        for (let Kt = 0; Kt < 6; Kt++) {
          const jt = this._FileFaces[Kt],
            bt = tt[jt.name];
          let It = pt;
          const Tt = 5 === tt.format ? 4 : 3;
          for (let Kt = 0; Kt < tt.size; Kt++) {
            let nt = pt;
            for (let Jt = 0; Jt < tt.size; Jt++) {
              const pt = jt.worldAxisForFileX.scale(nt).add(jt.worldAxisForFileY.scale(It)).add(jt.worldAxisForNormal);
              pt.normalize();
              const ot = this._AreaElement(nt - Vt, It - Vt) - this._AreaElement(nt - Vt, It + Vt) - this._AreaElement(nt + Vt, It - Vt) + this._AreaElement(nt + Vt, It + Vt);
              let rt = bt[Kt * tt.size * Tt + Jt * Tt + 0],
                it = bt[Kt * tt.size * Tt + Jt * Tt + 1],
                Rt = bt[Kt * tt.size * Tt + Jt * Tt + 2];
              isNaN(rt) && (rt = 0), isNaN(it) && (it = 0), isNaN(Rt) && (Rt = 0), 0 === tt.type && (rt /= 255, it /= 255, Rt /= 255), tt.gammaSpace && (rt = Math.pow((0, qt.Clamp)(rt), Wt.i), it = Math.pow((0, qt.Clamp)(it), Wt.i), Rt = Math.pow((0, qt.Clamp)(Rt), Wt.i));
              const zt = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(rt, it, Rt);
                if (tt > zt) {
                  const jt = zt / tt;
                  rt *= jt, it *= jt, Rt *= jt
                }
              } else rt = (0, qt.Clamp)(rt, 0, zt), it = (0, qt.Clamp)(it, 0, zt), Rt = (0, qt.Clamp)(Rt, 0, zt);
              const lt = new Dt.b(rt, it, Rt);
              dt.addLight(pt, lt, ot), Qt += ot, nt += Ct
            }
            It += Jt
          }
        }
        const It = 6 * (4 * Math.PI) / 6 / Qt;
        return dt.scaleInPlace(It), dt.convertIncidentRadianceToIrradiance(), dt.convertIrradianceToLambertianRadiance(), Kt.i.FromHarmonics(dt)
      }
    }
    Ct._FileFaces = [new Qt("right", new dt.o(1, 0, 0), new dt.o(0, 0, -1), new dt.o(0, -1, 0)), new Qt("left", new dt.o(-1, 0, 0), new dt.o(0, 0, 1), new dt.o(0, -1, 0)), new Qt("up", new dt.o(0, 1, 0), new dt.o(1, 0, 0), new dt.o(0, 0, 1)), new Qt("down", new dt.o(0, -1, 0), new dt.o(1, 0, 0), new dt.o(0, 0, -1)), new Qt("front", new dt.o(0, 0, 1), new dt.o(1, 0, 0), new dt.o(0, -1, 0)), new Qt("back", new dt.o(0, 0, -1), new dt.o(-1, 0, 0), new dt.o(0, -1, 0))], Ct.MAX_HDRI_VALUE = 4096, Ct.PRESERVE_CLAMPED_COLORS = !1
  },
  53984: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt.h,
      h: () => dt.q
    });
    var dt = bt(41846);
    (0, dt.v)()
  },
  39409: (tt, jt, bt) => {
    function dt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const jt = 16 * Math.random() | 0;
        return ("x" === tt ? jt : 3 & jt | 8).toString(16)
      }))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  54197: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(54187),
      qt = bt(54206);
    class Kt {
      static ExpandRGBDTexture(tt) {
        const jt = tt._texture;
        if (!jt || !tt.isRGBD) return;
        const qt = jt.HI(),
          Kt = qt.getCaps(),
          Wt = jt.isReady;
        let Dt = !1;
        Kt.textureHalfFloatRender && Kt.textureHalfFloatLinearFiltering ? (Dt = !0, jt.type = 2) : Kt.textureFloatRender && Kt.textureFloatLinearFiltering && (Dt = !0, jt.type = 1), Dt && (jt.isReady = !1, jt._isRGBD = !1, jt.invertY = !1);
        const Qt = async () => {
          const Kt = qt.isWebGPU,
            Wt = Kt ? 1 : 0;
          jt.isReady = !1, Kt ? await bt.e(661).then((() => bt(64781))) : await bt.e(643).then((() => bt(64790)));
          const Dt = new dt.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qt, !1, void 0, jt.type, void 0, null, !1, void 0, Wt);
          Dt.externalTextureSamplerBinding = !0;
          const Qt = qt.createRenderTargetTexture(jt.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: jt.samplingMode,
            type: jt.type,
            format: 5
          });
          Dt.onEffectCreatedObservable.addOnce((bt => {
            bt.executeWhenCompiled((() => {
              Dt.onApply = tt => {
                tt._bindTexture("textureSampler", jt), tt.setFloat2("scale", 1, 1)
              }, tt.Hx()?.postProcessManager.directRender([Dt], Qt, !0), qt.restoreDefaultFramebuffer(), qt._releaseTexture(jt), Dt && Dt.dispose(), Qt._swapAndDie(jt), jt.isReady = !0
            }))
          }))
        };
        Dt && (Wt ? Qt() : tt.onLoadObservable.addOnce(Qt))
      }
      static async EncodeTextureToRGBD(tt, jt) {
        let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return jt.HI().isWebGPU ? await bt.e(662).then((() => bt(64804))) : await bt.e(644).then((() => bt(64796))), await (0, qt.d)("rgbdEncode", tt, jt, dt, 1, 5)
      }
    }
  },
  64646: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AsyncLoop: () => dt.b,
      RegisterTools: () => dt.c,
      Tools: () => dt.e,
      className: () => dt.g
    });
    var dt = bt(41912);
    (0, dt.c)()
  },
  54240: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    class dt {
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
        for (const jt of this._workerInfos)
          if (jt.idle) return this._execute(jt, tt), !0;
        return !1
      }
      _execute(tt, jt) {
        tt.idle = !1, tt.workerPromise.then((bt => {
          jt(bt, (() => {
            const jt = this._pendingActions.shift();
            jt ? this._execute(tt, jt) : tt.idle = !0
          }))
        }))
      }
    }
    class qt extends dt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt.DefaultOptions;
        super([]), this._maxWorkers = tt, this._createWorkerAsync = jt, this._options = bt
      }
      push(tt) {
        if (!this._executeOnIdleWorker(tt))
          if (this._workerInfos.length < this._maxWorkers) {
            const jt = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(jt), this._execute(jt, tt)
          } else this._pendingActions.push(tt)
      }
      _execute(tt, jt) {
        tt.timeoutId && (clearTimeout(tt.timeoutId), delete tt.timeoutId), super._execute(tt, ((bt, dt) => {
          jt(bt, (() => {
            dt(), tt.idle && (tt.timeoutId = setTimeout((() => {
              tt.workerPromise.then((tt => {
                tt.terminate()
              }));
              const jt = this._workerInfos.indexOf(tt); - 1 !== jt && this._workerInfos.splice(jt, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    qt.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  64682: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AbstractThreeMfSerializer: () => LD,
      BVHExporter: () => SW,
      ContentTypeFileName: () => nD,
      DefaultXmlSerializerFormatOptions: () => XW,
      DefaultXmlSerializerNumberOptions: () => gW,
      EXT_lights_area: () => iq,
      EXT_mesh_gpu_instancing: () => Pd,
      EXT_texture_avif: () => DW,
      EXT_texture_webp: () => dW,
      GLTF2Export: () => xd,
      GLTFData: () => Ct,
      GetXmlFieldMeta: () => xW,
      GetXmlName: () => hW,
      IsQualifiedName: () => MW,
      KHR_draco_mesh_compression: () => tq,
      KHR_interactivity: () => Vq,
      KHR_lights_punctual: () => aq,
      KHR_materials_anisotropy: () => Bq,
      KHR_materials_clearcoat: () => Sq,
      KHR_materials_coat: () => eq,
      KHR_materials_diffuse_roughness: () => hK,
      KHR_materials_diffuse_transmission: () => Pq,
      KHR_materials_dispersion: () => Eq,
      KHR_materials_emissive_strength: () => kq,
      KHR_materials_fuzz: () => pK,
      KHR_materials_ior: () => tK,
      KHR_materials_iridescence: () => qK,
      KHR_materials_openpbr: () => gK,
      KHR_materials_sheen: () => aK,
      KHR_materials_specular: () => oK,
      KHR_materials_transmission: () => zK,
      KHR_materials_unlit: () => vK,
      KHR_materials_volume: () => HK,
      KHR_materials_volume_scatter: () => eK,
      KHR_texture_basisu: () => AK,
      KHR_texture_transform: () => yK,
      Known3mfRelationshipTypes: () => oD,
      KnownI3mfContentType: () => JD,
      Matrix3d: () => BD,
      MatrixFormatter: () => YD,
      ModelFileName: () => ID,
      NumberFormatter: () => yW,
      OBJExport: () => Wt,
      Object3dDirName: () => pD,
      OpenXmlContentTypesNamespace: () => QD,
      OpenXmlRelationshipsNamespace: () => CD,
      RegisterEXT_lights_area: () => zq,
      RegisterEXT_mesh_gpu_instancing: () => gd,
      RegisterEXT_texture_avif: () => QW,
      RegisterEXT_texture_webp: () => KW,
      RegisterKHR_draco_mesh_compression: () => bq,
      RegisterKHR_interactivity: () => Iq,
      RegisterKHR_lights_punctual: () => Cq,
      RegisterKHR_materials_anisotropy: () => Nq,
      RegisterKHR_materials_clearcoat: () => Hq,
      RegisterKHR_materials_coat: () => Gq,
      RegisterKHR_materials_diffuse_roughness: () => PK,
      RegisterKHR_materials_diffuse_transmission: () => gq,
      RegisterKHR_materials_dispersion: () => yq,
      RegisterKHR_materials_emissive_strength: () => wq,
      RegisterKHR_materials_fuzz: () => TK,
      RegisterKHR_materials_ior: () => bK,
      RegisterKHR_materials_iridescence: () => WK,
      RegisterKHR_materials_openpbr: () => EK,
      RegisterKHR_materials_sheen: () => CK,
      RegisterKHR_materials_specular: () => iK,
      RegisterKHR_materials_transmission: () => BK,
      RegisterKHR_materials_unlit: () => SK,
      RegisterKHR_materials_volume: () => sK,
      RegisterKHR_materials_volume_scatter: () => GK,
      RegisterKHR_texture_basisu: () => jW,
      RegisterKHR_texture_transform: () => kK,
      RelationshipDirName: () => VD,
      RelationshipFileName: () => TD,
      ResolveFormatOptions: () => FW,
      ResolveNumberOptions: () => EW,
      STLExport: () => CW,
      ST_ObjectType: () => aD,
      ST_Unit: () => DD,
      StringXmlWriter: () => dD,
      ThreeDimModelNamespace: () => KD,
      ThreeMf: () => kD,
      ThreeMfBase: () => hD,
      ThreeMfBaseMaterials: () => xD,
      ThreeMfBuild: () => ZD,
      ThreeMfComponent: () => GD,
      ThreeMfComponents: () => UD,
      ThreeMfComponentsBuilder: () => gD,
      ThreeMfContentType: () => iD,
      ThreeMfContentTypes: () => rD,
      ThreeMfDocument: () => lD,
      ThreeMfDocumentBuilder: () => yD,
      ThreeMfItem: () => PD,
      ThreeMfMaterialBuilder: () => ED,
      ThreeMfMesh: () => HD,
      ThreeMfMeshBuilder: () => XD,
      ThreeMfMeta: () => vD,
      ThreeMfMetadataGroup: () => OD,
      ThreeMfModel: () => ND,
      ThreeMfModelBuilder: () => FD,
      ThreeMfObject: () => MD,
      ThreeMfObjectBuilder: () => uD,
      ThreeMfRelationship: () => zD,
      ThreeMfRelationships: () => RD,
      ThreeMfResources: () => SD,
      ThreeMfSerializer: () => AD,
      ThreeMfSerializerGlobalConfiguration: () => fD,
      ThreeMfTriangle: () => eD,
      ThreeMfTriangles: () => mD,
      ThreeMfVertex: () => sD,
      ThreeMfVertices: () => cD,
      ToQualifiedString: () => uW,
      TokenType: () => jD,
      TriangleSetsNamespace: () => WD,
      USDZExportAsync: () => vW,
      Utf8XmlWriterToBytes: () => qD,
      XmlAttr: () => UW,
      XmlBuilder: () => bD,
      XmlElem: () => GW,
      XmlIgnore: () => eW,
      XmlName: () => mW,
      XmlNameToParts: () => PW,
      XmlSerializer: () => AW,
      _ConvertToGLTFPBRMetallicRoughness: () => vb,
      _SolveMetallic: () => Nb,
      __IGLTFExporterExtension: () => Dt
    });
    var dt = bt(38543),
      qt = bt(64646),
      Kt = bt(42101);
    class Wt {
      static OBJ(tt, jt, bt, Wt) {
        const Dt = [];
        let Qt = 1,
          Ct = 1;
        jt && (bt || (bt = "mat"), Dt.push("mtllib " + bt + ".mtl"));
        for (let Jt = 0; Jt < tt.length; Jt++) {
          const bt = tt[Jt],
            Vt = bt.name || `mesh${Jt}}`;
          Dt.push(`o ${Vt}`);
          let pt = null;
          if (Wt) {
            const tt = bt.computeWorldMatrix(!0);
            pt = new dt.Matrix, tt.invertToRef(pt), bt.bakeTransformIntoVertices(tt)
          }
          if (jt) {
            const tt = bt.material;
            tt && Dt.push("usemtl " + tt.id)
          }
          const It = bt.geometry;
          if (!It) {
            qt.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Tt = It.getVerticesData("position"),
            nt = It.getVerticesData("normal"),
            ot = It.getVerticesData("uv"),
            rt = It.WWt();
          let it = 0,
            Rt = 0;
          if (!Tt || !rt) {
            qt.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const zt = tt[0].Hx().useRightHandedSystem ? 1 : -1;
          for (let tt = 0; tt < Tt.length; tt += 3) Dt.push("v " + Tt[tt] * zt + " " + Tt[tt + 1] + " " + Tt[tt + 2]), it++;
          if (null != nt)
            for (let tt = 0; tt < nt.length; tt += 3) Dt.push("vn " + nt[tt] * zt + " " + nt[tt + 1] + " " + nt[tt + 2]);
          if (null != ot)
            for (let tt = 0; tt < ot.length; tt += 2) Dt.push("vt " + ot[tt] + " " + ot[tt + 1]), Rt++;
          const lt = ["", "", ""],
            Bt = (bt.material || bt.Hx().defaultMaterial)._getEffectiveOrientation(bt),
            [Yt, Nt] = Bt === Kt.e.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let tt = 0; tt < rt.length; tt += 3) {
            const jt = [String(rt[tt] + Qt), String(rt[tt + Yt] + Qt), String(rt[tt + Nt] + Qt)],
              bt = [String(rt[tt] + Ct), String(rt[tt + Yt] + Ct), String(rt[tt + Nt] + Ct)],
              dt = jt,
              qt = null != ot ? bt : lt,
              Kt = null != nt ? jt : lt;
            Dt.push("f " + dt[0] + "/" + qt[0] + "/" + Kt[0] + " " + dt[1] + "/" + qt[1] + "/" + Kt[1] + " " + dt[2] + "/" + qt[2] + "/" + Kt[2])
          }
          Wt && pt && bt.bakeTransformIntoVertices(pt), Qt += it, Ct += Rt
        }
        return Dt.join("\n")
      }
      static MTL(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const bt = [],
          dt = tt.material;
        bt.push("newmtl " + jt), bt.push("  Ns " + dt.specularPower.toFixed(4)), bt.push("  Ni 1.5000"), bt.push("  d " + dt.alpha.toFixed(4)), bt.push("  Tr 0.0000"), bt.push("  Tf 1.0000 1.0000 1.0000"), bt.push("  illum 2"), bt.push("  Ka " + dt.ambientColor.r.toFixed(4) + " " + dt.ambientColor.g.toFixed(4) + " " + dt.ambientColor.b.toFixed(4)), bt.push("  Kd " + dt.diffuseColor.r.toFixed(4) + " " + dt.diffuseColor.g.toFixed(4) + " " + dt.diffuseColor.b.toFixed(4)), bt.push("  Ks " + dt.specularColor.r.toFixed(4) + " " + dt.specularColor.g.toFixed(4) + " " + dt.specularColor.b.toFixed(4)), bt.push("  Ke " + dt.emissiveColor.r.toFixed(4) + " " + dt.emissiveColor.g.toFixed(4) + " " + dt.emissiveColor.b.toFixed(4));
        dt.ambientTexture && bt.push("  map_Ka " + dt.ambientTexture.name), dt.diffuseTexture && bt.push("  map_Kd " + dt.diffuseTexture.name), dt.specularTexture && bt.push("  map_Ks " + dt.specularTexture.name), dt.bumpTexture && bt.push("  map_bump -imfchan z " + dt.bumpTexture.name), dt.opacityTexture && bt.push("  map_d " + dt.opacityTexture.name);
        return bt.join("\n")
      }
    }
    var Dt = 0,
      Qt = bt(53984);
    class Ct {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const tt in this.files) {
          const jt = this.files[tt],
            bt = new Blob([jt], {
              type: (0, Qt.e)(tt)
            });
          qt.Tools.Download(bt, tt)
        }
      }
    }
    var Jt = bt(42994),
      Vt = bt(42942),
      pt = bt(53972),
      It = bt(42960),
      Tt = bt(41641),
      nt = bt(38570),
      ot = bt(38660),
      rt = bt(38584);
    const it = rt.HighestCommonFactor,
      Rt = {
        ...rt,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: it
      };
    var zt = bt(54206),
      lt = bt(42979),
      Bt = bt(53946),
      Yt = bt(53951),
      Nt = bt(54222);
    (0, Nt.RegisterDumpTools)();
    var vt = bt(41802),
      Ot = bt(41805),
      St = bt(40187),
      Mt = bt(41921),
      Ht = bt(42298),
      ct = bt(54197);
    let st = 0;
    const mt = (tt, jt, bt, dt) => {
        if (!tt[bt]) {
          const qt = tt.useDelayedTextureLoading;
          tt.useDelayedTextureLoading = !1;
          const Kt = tt._blockEntityCollection;
          tt._blockEntityCollection = !1;
          const Wt = Ht.g.CreateFromBase64String(jt, dt + st++, tt, !0, !1, Ht.g.BILINEAR_SAMPLINGMODE);
          tt._blockEntityCollection = Kt;
          const Dt = tt.HI().getLoadedTexturesCache(),
            Qt = Dt.indexOf(Wt.getInternalTexture()); - 1 !== Qt && Dt.splice(Qt, 1), Wt.isRGBD = !0, Wt.wrapU = Ht.g.CLAMP_ADDRESSMODE, Wt.wrapV = Ht.g.CLAMP_ADDRESSMODE, tt[bt] = Wt, tt.useDelayedTextureLoading = qt, ct.b.ExpandRGBDTexture(Wt);
          const Ct = tt.HI().MI.add((() => {
            Wt.isRGBD = !0;
            const jt = tt.onBeforeRenderObservable.add((() => {
              Wt.isReady() && (tt.onBeforeRenderObservable.remove(jt), ct.b.ExpandRGBDTexture(Wt))
            }))
          }));
          tt.Zx.add((() => {
            tt.HI().MI.remove(Ct)
          }))
        }
        return tt[bt]
      },
      et = tt => mt(tt, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Ut = tt => mt(tt, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Gt = tt => mt(tt, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var xt = bt(41904),
      ht = bt(38548),
      Zt = bt(41955),
      Pt = bt(42096),
      ut = bt(42170);
    class gt extends Pt.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Xt = (() => {
      var tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
      let Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt = ut.e,
        zt = [],
        lt = [],
        Bt = [],
        Yt = [],
        Nt = [],
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [];
      return tt = class extends Rt {
        get useEnergyConservation() {
          return (0, vt.c)(this, jt, "f")
        }
        set useEnergyConservation(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, vt.c)(this, bt, "f")
        }
        set useSmithVisibilityHeightCorrelated(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get useSphericalHarmonics() {
          return (0, vt.c)(this, dt, "f")
        }
        set useSphericalHarmonics(tt) {
          (0, vt.e)(this, dt, tt, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, vt.c)(this, qt, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(tt) {
          (0, vt.e)(this, qt, tt, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, vt.c)(this, Kt, "f")
        }
        set mixIblRadianceWithIrradiance(tt) {
          (0, vt.e)(this, Kt, tt, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, vt.c)(this, Wt, "f")
        }
        set useLegacySpecularEnergyConservation(tt) {
          (0, vt.e)(this, Wt, tt, "f")
        }
        get baseDiffuseModel() {
          return (0, vt.c)(this, Dt, "f")
        }
        set baseDiffuseModel(tt) {
          (0, vt.e)(this, Dt, tt, "f")
        }
        get dielectricSpecularModel() {
          return (0, vt.c)(this, Qt, "f")
        }
        set dielectricSpecularModel(tt) {
          (0, vt.e)(this, Qt, tt, "f")
        }
        get conductorSpecularModel() {
          return (0, vt.c)(this, Ct, "f")
        }
        set conductorSpecularModel(tt) {
          (0, vt.e)(this, Ct, tt, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Jt) {
          let Vt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Jt, "PBRBRDF", 90, new gt, Vt), this._useEnergyConservation = tt.DEFAULT_USE_ENERGY_CONSERVATION, jt.set(this, (0, vt.l)(this, zt, tt.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, vt.l)(this, lt), tt.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), bt.set(this, (0, vt.l)(this, Bt, tt.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, vt.l)(this, Yt), tt.DEFAULT_USE_SPHERICAL_HARMONICS), dt.set(this, (0, vt.l)(this, Nt, tt.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, vt.l)(this, St), tt.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), qt.set(this, (0, vt.l)(this, Mt, tt.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, vt.l)(this, Ht), tt.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Kt.set(this, (0, vt.l)(this, ct, tt.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, vt.l)(this, st), tt.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Wt.set(this, (0, vt.l)(this, mt, tt.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, vt.l)(this, et), tt.DEFAULT_DIFFUSE_MODEL), Dt.set(this, (0, vt.l)(this, Ut, tt.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, vt.l)(this, Gt), tt.DEFAULT_DIELECTRIC_SPECULAR_MODEL), Qt.set(this, (0, vt.l)(this, xt, tt.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, vt.l)(this, ht), tt.DEFAULT_CONDUCTOR_SPECULAR_MODEL), Ct.set(this, (0, vt.l)(this, Zt, tt.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, vt.l)(this, Pt), this._internalMarkAllSubMeshesAsMiscDirty = Jt._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(tt) {
          tt.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, tt.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, tt.SPHERICAL_HARMONICS = this._useSphericalHarmonics, tt.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, tt.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, tt.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, tt.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, tt.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, tt.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, qt = new WeakMap, Kt = new WeakMap, Wt = new WeakMap, Dt = new WeakMap, Qt = new WeakMap, Ct = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rt[Symbol.metadata] ?? null) : void 0;
        Jt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], Vt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], pt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], It = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], Tt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], nt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], ot = [(0, Ot.J)("baseDiffuseModel"), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], rt = [(0, Ot.J)("dielectricSpecularModel"), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], it = [(0, Ot.J)("conductorSpecularModel"), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], (0, vt.i)(tt, null, Jt, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: tt => "useEnergyConservation" in tt,
            get: tt => tt.useEnergyConservation,
            set: (tt, jt) => {
              tt.useEnergyConservation = jt
            }
          },
          metadata: jt
        }, zt, lt), (0, vt.i)(tt, null, Vt, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSmithVisibilityHeightCorrelated" in tt,
            get: tt => tt.useSmithVisibilityHeightCorrelated,
            set: (tt, jt) => {
              tt.useSmithVisibilityHeightCorrelated = jt
            }
          },
          metadata: jt
        }, Bt, Yt), (0, vt.i)(tt, null, pt, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSphericalHarmonics" in tt,
            get: tt => tt.useSphericalHarmonics,
            set: (tt, jt) => {
              tt.useSphericalHarmonics = jt
            }
          },
          metadata: jt
        }, Nt, St), (0, vt.i)(tt, null, It, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSpecularGlossinessInputEnergyConservation" in tt,
            get: tt => tt.useSpecularGlossinessInputEnergyConservation,
            set: (tt, jt) => {
              tt.useSpecularGlossinessInputEnergyConservation = jt
            }
          },
          metadata: jt
        }, Mt, Ht), (0, vt.i)(tt, null, Tt, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: tt => "mixIblRadianceWithIrradiance" in tt,
            get: tt => tt.mixIblRadianceWithIrradiance,
            set: (tt, jt) => {
              tt.mixIblRadianceWithIrradiance = jt
            }
          },
          metadata: jt
        }, ct, st), (0, vt.i)(tt, null, nt, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLegacySpecularEnergyConservation" in tt,
            get: tt => tt.useLegacySpecularEnergyConservation,
            set: (tt, jt) => {
              tt.useLegacySpecularEnergyConservation = jt
            }
          },
          metadata: jt
        }, mt, et), (0, vt.i)(tt, null, ot, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseDiffuseModel" in tt,
            get: tt => tt.baseDiffuseModel,
            set: (tt, jt) => {
              tt.baseDiffuseModel = jt
            }
          },
          metadata: jt
        }, Ut, Gt), (0, vt.i)(tt, null, rt, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: tt => "dielectricSpecularModel" in tt,
            get: tt => tt.dielectricSpecularModel,
            set: (tt, jt) => {
              tt.dielectricSpecularModel = jt
            }
          },
          metadata: jt
        }, xt, ht), (0, vt.i)(tt, null, it, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: tt => "conductorSpecularModel" in tt,
            get: tt => tt.conductorSpecularModel,
            set: (tt, jt) => {
              tt.conductorSpecularModel = jt
            }
          },
          metadata: jt
        }, Zt, Pt), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt.DEFAULT_USE_ENERGY_CONSERVATION = !0, tt.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, tt.DEFAULT_USE_SPHERICAL_HARMONICS = !0, tt.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, tt.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, tt.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, tt.DEFAULT_DIFFUSE_MODEL = 0, tt.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, tt.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, tt
    })();
    var Et = bt(42082),
      Ft = bt(38663),
      yt = bt(42088),
      Lt = bt(41929),
      kt = bt(42159),
      ft = bt(42153),
      wt = bt(42162),
      At = bt(42136);
    class tj extends Pt.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let jj = (() => {
      var tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
      let Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt = ut.e,
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [],
        gt = [],
        Xt = [],
        Et = [],
        yt = [],
        Lt = [],
        kt = [],
        wt = [],
        jj = [],
        bj = [],
        dj = [],
        qj = [],
        Kj = [],
        Wj = [],
        Dj = [],
        aj = [];
      return tt = class extends Nt {
        get isEnabled() {
          return (0, vt.c)(this, jt, "f")
        }
        set isEnabled(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        get indexOfRefraction() {
          return (0, vt.c)(this, bt, "f")
        }
        set indexOfRefraction(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get texture() {
          return (0, vt.c)(this, dt, "f")
        }
        set texture(tt) {
          (0, vt.e)(this, dt, tt, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, vt.c)(this, qt, "f")
        }
        set useRoughnessFromMainTexture(tt) {
          (0, vt.e)(this, qt, tt, "f")
        }
        get textureRoughness() {
          return (0, vt.c)(this, Kt, "f")
        }
        set textureRoughness(tt) {
          (0, vt.e)(this, Kt, tt, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, vt.c)(this, Wt, "f")
        }
        set remapF0OnInterfaceChange(tt) {
          (0, vt.e)(this, Wt, tt, "f")
        }
        get bumpTexture() {
          return (0, vt.c)(this, Dt, "f")
        }
        set bumpTexture(tt) {
          (0, vt.e)(this, Dt, tt, "f")
        }
        get isTintEnabled() {
          return (0, vt.c)(this, Qt, "f")
        }
        set isTintEnabled(tt) {
          (0, vt.e)(this, Qt, tt, "f")
        }
        get tintTexture() {
          return (0, vt.c)(this, Ct, "f")
        }
        set tintTexture(tt) {
          (0, vt.e)(this, Ct, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Jt) {
          let Vt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Jt, "PBRClearCoat", 100, new tj, Vt), this._isEnabled = !1, jt.set(this, (0, vt.l)(this, St, !1)), this.intensity = ((0, vt.l)(this, Mt), (0, vt.l)(this, Ht, 1)), this.roughness = ((0, vt.l)(this, ct), (0, vt.l)(this, st, 0)), this._indexOfRefraction = ((0, vt.l)(this, mt), tt._DefaultIndexOfRefraction), bt.set(this, (0, vt.l)(this, et, tt._DefaultIndexOfRefraction)), this._texture = ((0, vt.l)(this, Ut), null), dt.set(this, (0, vt.l)(this, Gt, null)), this._useRoughnessFromMainTexture = ((0, vt.l)(this, xt), !0), qt.set(this, (0, vt.l)(this, ht, !0)), this._textureRoughness = ((0, vt.l)(this, Zt), null), Kt.set(this, (0, vt.l)(this, Pt, null)), this._remapF0OnInterfaceChange = ((0, vt.l)(this, gt), !0), Wt.set(this, (0, vt.l)(this, Xt, !0)), this._bumpTexture = ((0, vt.l)(this, Et), null), Dt.set(this, (0, vt.l)(this, yt, null)), this._isTintEnabled = ((0, vt.l)(this, Lt), !1), Qt.set(this, (0, vt.l)(this, kt, !1)), this.tintColor = ((0, vt.l)(this, wt), (0, vt.l)(this, jj, Ft.b.White())), this.tintColorAtDistance = ((0, vt.l)(this, bj), (0, vt.l)(this, dj, 1)), this.tintThickness = ((0, vt.l)(this, qj), (0, vt.l)(this, Kj, 1)), this._tintTexture = ((0, vt.l)(this, Wj), null), Ct.set(this, (0, vt.l)(this, Dj, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vt.l)(this, aj), this._internalMarkAllSubMeshesAsTexturesDirty = Jt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, jt, bt) {
          if (!this._isEnabled) return !0;
          const dt = this._material._disableBumpMap;
          if (tt._areTexturesDirty && jt.texturesEnabled) {
            if (this._texture && ft.c.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && ft.c.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (bt.getCaps().standardDerivatives && this._bumpTexture && ft.c.ClearCoatBumpTextureEnabled && !dt && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && ft.c.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(jt, bt) {
          this._isEnabled ? (jt.CLEARCOAT = !0, jt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, jt.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, jt._areTexturesDirty && bt.texturesEnabled && (this._texture && ft.c.ClearCoatTextureEnabled ? (0, At.U)(this._texture, jt, "CLEARCOAT_TEXTURE") : jt.CLEARCOAT_TEXTURE = !1, this._textureRoughness && ft.c.ClearCoatTextureEnabled ? (0, At.U)(this._textureRoughness, jt, "CLEARCOAT_TEXTURE_ROUGHNESS") : jt.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && ft.c.ClearCoatBumpTextureEnabled ? (0, At.U)(this._bumpTexture, jt, "CLEARCOAT_BUMP") : jt.CLEARCOAT_BUMP = !1, jt.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === tt._DefaultIndexOfRefraction, this._isTintEnabled ? (jt.CLEARCOAT_TINT = !0, this._tintTexture && ft.c.ClearCoatTintTextureEnabled ? ((0, At.U)(this._tintTexture, jt, "CLEARCOAT_TINT_TEXTURE"), jt.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : jt.CLEARCOAT_TINT_TEXTURE = !1) : (jt.CLEARCOAT_TINT = !1, jt.CLEARCOAT_TINT_TEXTURE = !1))) : (jt.CLEARCOAT = !1, jt.CLEARCOAT_TEXTURE = !1, jt.CLEARCOAT_TEXTURE_ROUGHNESS = !1, jt.CLEARCOAT_BUMP = !1, jt.CLEARCOAT_TINT = !1, jt.CLEARCOAT_TINT_TEXTURE = !1, jt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, jt.CLEARCOAT_DEFAULTIOR = !1, jt.CLEARCOAT_TEXTUREDIRECTUV = 0, jt.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, jt.CLEARCOAT_BUMPDIRECTUV = 0, jt.CLEARCOAT_REMAP_F0 = !1, jt.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, jt.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(tt, jt, bt, dt) {
          if (!this._isEnabled) return;
          const qt = dt.materialDefines,
            Kt = this._material.isFrozen,
            Wt = this._material._disableBumpMap,
            Dt = this._material._invertNormalMapX,
            Qt = this._material._invertNormalMapY;
          if (!tt.useUbo || !Kt || !tt.isSync) {
            (this._texture || this._textureRoughness) && ft.c.ClearCoatTextureEnabled && (tt.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, At.x)(this._texture, tt, "clearCoat"), this._textureRoughness && !qt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, At.x)(this._textureRoughness, tt, "clearCoatRoughness")), this._bumpTexture && bt.getCaps().standardDerivatives && ft.c.ClearCoatTextureEnabled && !Wt && (tt.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, At.x)(this._bumpTexture, tt, "clearCoatBump"), jt._mirroredCameraPosition ? tt.updateFloat2("vClearCoatTangentSpaceParams", Dt ? 1 : -1, Qt ? 1 : -1) : tt.updateFloat2("vClearCoatTangentSpaceParams", Dt ? -1 : 1, Qt ? -1 : 1)), this._tintTexture && ft.c.ClearCoatTintTextureEnabled && (tt.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, At.x)(this._tintTexture, tt, "clearCoatTint")), tt.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const dt = 1 - this._indexOfRefraction,
              Kt = 1 + this._indexOfRefraction,
              Ct = Math.pow(-dt / Kt, 2),
              Jt = 1 / this._indexOfRefraction;
            tt.updateFloat4("vClearCoatRefractionParams", Ct, Jt, dt, Kt), this._isTintEnabled && (tt.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), tt.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          jt.texturesEnabled && (this._texture && ft.c.ClearCoatTextureEnabled && tt.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !qt.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && ft.c.ClearCoatTextureEnabled && tt.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && bt.getCaps().standardDerivatives && ft.c.ClearCoatBumpTextureEnabled && !Wt && tt.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && ft.c.ClearCoatTintTextureEnabled && tt.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(tt, jt, bt) {
          return tt.CLEARCOAT_BUMP && jt.addFallback(bt++, "CLEARCOAT_BUMP"), tt.CLEARCOAT_TINT && jt.addFallback(bt++, "CLEARCOAT_TINT"), tt.CLEARCOAT && jt.addFallback(bt++, "CLEARCOAT"), bt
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
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, qt = new WeakMap, Kt = new WeakMap, Wt = new WeakMap, Dt = new WeakMap, Qt = new WeakMap, Ct = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Nt[Symbol.metadata] ?? null) : void 0;
        Jt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Vt = [(0, Ot.J)()], pt = [(0, Ot.J)()], It = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], it = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, Ot.n)()], lt = [(0, Ot.J)()], Bt = [(0, Ot.J)()], Yt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], (0, vt.i)(tt, null, Jt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, jt) => {
              tt.isEnabled = jt
            }
          },
          metadata: jt
        }, St, Mt), (0, vt.i)(tt, null, It, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "indexOfRefraction" in tt,
            get: tt => tt.indexOfRefraction,
            set: (tt, jt) => {
              tt.indexOfRefraction = jt
            }
          },
          metadata: jt
        }, et, Ut), (0, vt.i)(tt, null, Tt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, jt) => {
              tt.texture = jt
            }
          },
          metadata: jt
        }, Gt, xt), (0, vt.i)(tt, null, nt, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMainTexture" in tt,
            get: tt => tt.useRoughnessFromMainTexture,
            set: (tt, jt) => {
              tt.useRoughnessFromMainTexture = jt
            }
          },
          metadata: jt
        }, ht, Zt), (0, vt.i)(tt, null, ot, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "textureRoughness" in tt,
            get: tt => tt.textureRoughness,
            set: (tt, jt) => {
              tt.textureRoughness = jt
            }
          },
          metadata: jt
        }, Pt, gt), (0, vt.i)(tt, null, rt, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: tt => "remapF0OnInterfaceChange" in tt,
            get: tt => tt.remapF0OnInterfaceChange,
            set: (tt, jt) => {
              tt.remapF0OnInterfaceChange = jt
            }
          },
          metadata: jt
        }, Xt, Et), (0, vt.i)(tt, null, it, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "bumpTexture" in tt,
            get: tt => tt.bumpTexture,
            set: (tt, jt) => {
              tt.bumpTexture = jt
            }
          },
          metadata: jt
        }, yt, Lt), (0, vt.i)(tt, null, Rt, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isTintEnabled" in tt,
            get: tt => tt.isTintEnabled,
            set: (tt, jt) => {
              tt.isTintEnabled = jt
            }
          },
          metadata: jt
        }, kt, wt), (0, vt.i)(tt, null, Yt, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintTexture" in tt,
            get: tt => tt.tintTexture,
            set: (tt, jt) => {
              tt.tintTexture = jt
            }
          },
          metadata: jt
        }, Dj, aj), (0, vt.i)(null, null, Vt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, jt) => {
              tt.intensity = jt
            }
          },
          metadata: jt
        }, Ht, ct), (0, vt.i)(null, null, pt, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughness" in tt,
            get: tt => tt.roughness,
            set: (tt, jt) => {
              tt.roughness = jt
            }
          },
          metadata: jt
        }, st, mt), (0, vt.i)(null, null, zt, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColor" in tt,
            get: tt => tt.tintColor,
            set: (tt, jt) => {
              tt.tintColor = jt
            }
          },
          metadata: jt
        }, jj, bj), (0, vt.i)(null, null, lt, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColorAtDistance" in tt,
            get: tt => tt.tintColorAtDistance,
            set: (tt, jt) => {
              tt.tintColorAtDistance = jt
            }
          },
          metadata: jt
        }, dj, qj), (0, vt.i)(null, null, Bt, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintThickness" in tt,
            get: tt => tt.tintThickness,
            set: (tt, jt) => {
              tt.tintThickness = jt
            }
          },
          metadata: jt
        }, Kj, Wj), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt._DefaultIndexOfRefraction = 1.5, tt
    })();
    class bj extends Pt.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let dj = (() => {
      var tt, jt, bt, dt;
      let qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt = ut.e,
        pt = [],
        It = [],
        Tt = [],
        nt = [],
        ot = [],
        rt = [],
        it = [],
        Rt = [],
        zt = [],
        lt = [],
        Bt = [],
        Yt = [],
        Nt = [],
        St = [];
      return tt = class extends Vt {
        get isEnabled() {
          return (0, vt.c)(this, jt, "f")
        }
        set isEnabled(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        get texture() {
          return (0, vt.c)(this, bt, "f")
        }
        set texture(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get thicknessTexture() {
          return (0, vt.c)(this, dt, "f")
        }
        set thicknessTexture(tt) {
          (0, vt.e)(this, dt, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(qt) {
          let Kt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(qt, "PBRIridescence", 110, new bj, Kt), this._isEnabled = !1, jt.set(this, (0, vt.l)(this, pt, !1)), this.intensity = ((0, vt.l)(this, It), (0, vt.l)(this, Tt, 1)), this.minimumThickness = ((0, vt.l)(this, nt), (0, vt.l)(this, ot, tt._DefaultMinimumThickness)), this.maximumThickness = ((0, vt.l)(this, rt), (0, vt.l)(this, it, tt._DefaultMaximumThickness)), this.indexOfRefraction = ((0, vt.l)(this, Rt), (0, vt.l)(this, zt, tt._DefaultIndexOfRefraction)), this._texture = ((0, vt.l)(this, lt), null), bt.set(this, (0, vt.l)(this, Bt, null)), this._thicknessTexture = ((0, vt.l)(this, Yt), null), dt.set(this, (0, vt.l)(this, Nt, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vt.l)(this, St), this._internalMarkAllSubMeshesAsTexturesDirty = qt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, jt) {
          if (!this._isEnabled) return !0;
          if (tt._areTexturesDirty && jt.texturesEnabled) {
            if (this._texture && ft.c.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && ft.c.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(tt, jt) {
          this._isEnabled ? (tt.IRIDESCENCE = !0, tt._areTexturesDirty && jt.texturesEnabled && (this._texture && ft.c.IridescenceTextureEnabled ? (0, At.U)(this._texture, tt, "IRIDESCENCE_TEXTURE") : tt.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && ft.c.IridescenceTextureEnabled ? (0, At.U)(this._thicknessTexture, tt, "IRIDESCENCE_THICKNESS_TEXTURE") : tt.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (tt.IRIDESCENCE = !1, tt.IRIDESCENCE_TEXTURE = !1, tt.IRIDESCENCE_THICKNESS_TEXTURE = !1, tt.IRIDESCENCE_TEXTUREDIRECTUV = 0, tt.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(tt, jt) {
          if (!this._isEnabled) return;
          const bt = this._material.isFrozen;
          tt.useUbo && bt && tt.isSync || ((this._texture || this._thicknessTexture) && ft.c.IridescenceTextureEnabled && (tt.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, At.x)(this._texture, tt, "iridescence"), this._thicknessTexture && (0, At.x)(this._thicknessTexture, tt, "iridescenceThickness")), tt.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), jt.texturesEnabled && (this._texture && ft.c.IridescenceTextureEnabled && tt.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && ft.c.IridescenceTextureEnabled && tt.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(tt, jt, bt) {
          return tt.IRIDESCENCE && jt.addFallback(bt++, "IRIDESCENCE"), bt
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
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Vt[Symbol.metadata] ?? null) : void 0;
        qt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, Ot.J)()], Wt = [(0, Ot.J)()], Dt = [(0, Ot.J)()], Qt = [(0, Ot.J)()], Ct = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], (0, vt.i)(tt, null, qt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, jt) => {
              tt.isEnabled = jt
            }
          },
          metadata: jt
        }, pt, It), (0, vt.i)(tt, null, Ct, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, jt) => {
              tt.texture = jt
            }
          },
          metadata: jt
        }, Bt, Yt), (0, vt.i)(tt, null, Jt, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "thicknessTexture" in tt,
            get: tt => tt.thicknessTexture,
            set: (tt, jt) => {
              tt.thicknessTexture = jt
            }
          },
          metadata: jt
        }, Nt, St), (0, vt.i)(null, null, Kt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, jt) => {
              tt.intensity = jt
            }
          },
          metadata: jt
        }, Tt, nt), (0, vt.i)(null, null, Wt, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "minimumThickness" in tt,
            get: tt => tt.minimumThickness,
            set: (tt, jt) => {
              tt.minimumThickness = jt
            }
          },
          metadata: jt
        }, ot, rt), (0, vt.i)(null, null, Dt, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "maximumThickness" in tt,
            get: tt => tt.maximumThickness,
            set: (tt, jt) => {
              tt.maximumThickness = jt
            }
          },
          metadata: jt
        }, it, Rt), (0, vt.i)(null, null, Qt, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "indexOfRefraction" in tt,
            get: tt => tt.indexOfRefraction,
            set: (tt, jt) => {
              tt.indexOfRefraction = jt
            }
          },
          metadata: jt
        }, zt, lt), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt._DefaultMinimumThickness = 100, tt._DefaultMaximumThickness = 400, tt._DefaultIndexOfRefraction = 1.3, tt
    })();
    class qj extends Pt.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let Kj = (() => {
      var tt, jt, bt, dt;
      let qt, Kt, Wt, Dt, Qt, Ct = ut.e,
        Jt = [],
        Vt = [],
        pt = [],
        It = [],
        Tt = [],
        nt = [],
        ot = [],
        rt = [],
        it = [],
        Rt = [];
      return tt = class extends Ct {
        get isEnabled() {
          return (0, vt.c)(this, jt, "f")
        }
        set isEnabled(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        set angle(tt) {
          this.direction.x = Math.cos(tt), this.direction.y = Math.sin(tt)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, vt.c)(this, bt, "f")
        }
        set texture(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get legacy() {
          return (0, vt.c)(this, dt, "f")
        }
        set legacy(tt) {
          (0, vt.e)(this, dt, tt, "f")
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
          let qt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(tt, "PBRAnisotropic", 110, new qj, qt), this._isEnabled = !1, jt.set(this, (0, vt.l)(this, Jt, !1)), this.intensity = ((0, vt.l)(this, Vt), (0, vt.l)(this, pt, 1)), this.direction = ((0, vt.l)(this, It), (0, vt.l)(this, Tt, new ht.n(1, 0))), this._texture = ((0, vt.l)(this, nt), null), bt.set(this, (0, vt.l)(this, ot, null)), this._legacy = ((0, vt.l)(this, rt), !1), dt.set(this, (0, vt.l)(this, it, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vt.l)(this, Rt), this._internalMarkAllSubMeshesAsTexturesDirty = tt._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = tt._dirtyCallbacks[16]
        }
        isReadyForSubMesh(tt, jt) {
          return !this._isEnabled || !(tt._areTexturesDirty && jt.texturesEnabled && this._texture && ft.c.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(tt, jt, bt) {
          this._isEnabled ? (tt.ANISOTROPIC = this._isEnabled, this._isEnabled && !bt.isVerticesDataPresent(Zt.m.TangentKind) && (tt._needUVs = !0, tt.MAINUV1 = !0), tt._areTexturesDirty && jt.texturesEnabled && (this._texture && ft.c.AnisotropicTextureEnabled ? (0, At.U)(this._texture, tt, "ANISOTROPIC_TEXTURE") : tt.ANISOTROPIC_TEXTURE = !1), tt._areMiscDirty && (tt.ANISOTROPIC_LEGACY = this._legacy)) : (tt.ANISOTROPIC = !1, tt.ANISOTROPIC_TEXTURE = !1, tt.ANISOTROPIC_TEXTUREDIRECTUV = 0, tt.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(tt, jt) {
          if (!this._isEnabled) return;
          const bt = this._material.isFrozen;
          tt.useUbo && bt && tt.isSync || (this._texture && ft.c.AnisotropicTextureEnabled && (tt.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, At.x)(this._texture, tt, "anisotropy")), tt.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), jt.texturesEnabled && this._texture && ft.c.AnisotropicTextureEnabled && tt.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(tt, jt, bt) {
          return tt.ANISOTROPIC && jt.addFallback(bt++, "ANISOTROPIC"), bt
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
        parse(tt, jt, bt) {
          super.parse(tt, jt, bt), void 0 === tt.legacy && (this.legacy = !0)
        }
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ct[Symbol.metadata] ?? null) : void 0;
        qt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, Ot.J)()], Wt = [(0, Ot.G)()], Dt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Qt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], (0, vt.i)(tt, null, qt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, jt) => {
              tt.isEnabled = jt
            }
          },
          metadata: jt
        }, Jt, Vt), (0, vt.i)(tt, null, Dt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, jt) => {
              tt.texture = jt
            }
          },
          metadata: jt
        }, ot, rt), (0, vt.i)(tt, null, Qt, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: tt => "legacy" in tt,
            get: tt => tt.legacy,
            set: (tt, jt) => {
              tt.legacy = jt
            }
          },
          metadata: jt
        }, it, Rt), (0, vt.i)(null, null, Kt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, jt) => {
              tt.intensity = jt
            }
          },
          metadata: jt
        }, pt, It), (0, vt.i)(null, null, Wt, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: tt => "direction" in tt,
            get: tt => tt.direction,
            set: (tt, jt) => {
              tt.direction = jt
            }
          },
          metadata: jt
        }, Tt, nt), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt
    })();
    class Wj extends Pt.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let Dj = (() => {
      var tt, jt, bt, dt, qt, Kt, Wt, Dt;
      let Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt = ut.e,
        it = [],
        Rt = [],
        zt = [],
        lt = [],
        Bt = [],
        Yt = [],
        Nt = [],
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [];
      return tt = class extends rt {
        get isEnabled() {
          return (0, vt.c)(this, jt, "f")
        }
        set isEnabled(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, vt.c)(this, bt, "f")
        }
        set linkSheenWithAlbedo(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get texture() {
          return (0, vt.c)(this, dt, "f")
        }
        set texture(tt) {
          (0, vt.e)(this, dt, tt, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, vt.c)(this, qt, "f")
        }
        set useRoughnessFromMainTexture(tt) {
          (0, vt.e)(this, qt, tt, "f")
        }
        get roughness() {
          return (0, vt.c)(this, Kt, "f")
        }
        set roughness(tt) {
          (0, vt.e)(this, Kt, tt, "f")
        }
        get textureRoughness() {
          return (0, vt.c)(this, Wt, "f")
        }
        set textureRoughness(tt) {
          (0, vt.e)(this, Wt, tt, "f")
        }
        get albedoScaling() {
          return (0, vt.c)(this, Dt, "f")
        }
        set albedoScaling(tt) {
          (0, vt.e)(this, Dt, tt, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(tt) {
          let Qt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(tt, "Sheen", 120, new Wj, Qt), this._isEnabled = !1, jt.set(this, (0, vt.l)(this, it, !1)), this._linkSheenWithAlbedo = ((0, vt.l)(this, Rt), !1), bt.set(this, (0, vt.l)(this, zt, !1)), this.intensity = ((0, vt.l)(this, lt), (0, vt.l)(this, Bt, 1)), this.color = ((0, vt.l)(this, Yt), (0, vt.l)(this, Nt, Ft.b.White())), this._texture = ((0, vt.l)(this, St), null), dt.set(this, (0, vt.l)(this, Mt, null)), this._useRoughnessFromMainTexture = ((0, vt.l)(this, Ht), !0), qt.set(this, (0, vt.l)(this, ct, !0)), this._roughness = ((0, vt.l)(this, st), null), Kt.set(this, (0, vt.l)(this, mt, null)), this._textureRoughness = ((0, vt.l)(this, et), null), Wt.set(this, (0, vt.l)(this, Ut, null)), this._albedoScaling = ((0, vt.l)(this, Gt), !1), Dt.set(this, (0, vt.l)(this, xt, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vt.l)(this, ht), this._internalMarkAllSubMeshesAsTexturesDirty = tt._dirtyCallbacks[1]
        }
        isReadyForSubMesh(tt, jt) {
          if (!this._isEnabled) return !0;
          if (tt._areTexturesDirty && jt.texturesEnabled) {
            if (this._texture && ft.c.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && ft.c.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(tt, jt) {
          this._isEnabled ? (tt.SHEEN = !0, tt.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, tt.SHEEN_ROUGHNESS = null !== this._roughness, tt.SHEEN_ALBEDOSCALING = this._albedoScaling, tt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, tt._areTexturesDirty && jt.texturesEnabled && (this._texture && ft.c.SheenTextureEnabled ? ((0, At.U)(this._texture, tt, "SHEEN_TEXTURE"), tt.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : tt.SHEEN_TEXTURE = !1, this._textureRoughness && ft.c.SheenTextureEnabled ? (0, At.U)(this._textureRoughness, tt, "SHEEN_TEXTURE_ROUGHNESS") : tt.SHEEN_TEXTURE_ROUGHNESS = !1)) : (tt.SHEEN = !1, tt.SHEEN_TEXTURE = !1, tt.SHEEN_TEXTURE_ROUGHNESS = !1, tt.SHEEN_LINKWITHALBEDO = !1, tt.SHEEN_ROUGHNESS = !1, tt.SHEEN_ALBEDOSCALING = !1, tt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, tt.SHEEN_GAMMATEXTURE = !1, tt.SHEEN_TEXTUREDIRECTUV = 0, tt.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(tt, jt, bt, dt) {
          if (!this._isEnabled) return;
          const qt = dt.materialDefines,
            Kt = this._material.isFrozen;
          tt.useUbo && Kt && tt.isSync || ((this._texture || this._textureRoughness) && ft.c.SheenTextureEnabled && (tt.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, At.x)(this._texture, tt, "sheen"), this._textureRoughness && !qt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, At.x)(this._textureRoughness, tt, "sheenRoughness")), tt.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && tt.updateFloat("vSheenRoughness", this._roughness)), jt.texturesEnabled && (this._texture && ft.c.SheenTextureEnabled && tt.setTexture("sheenSampler", this._texture), this._textureRoughness && !qt.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && ft.c.SheenTextureEnabled && tt.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(tt, jt, bt) {
          return tt.SHEEN && jt.addFallback(bt++, "SHEEN"), bt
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
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, qt = new WeakMap, Kt = new WeakMap, Wt = new WeakMap, Dt = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(rt[Symbol.metadata] ?? null) : void 0;
        Qt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Ct = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, Ot.J)()], Vt = [(0, Ot.n)()], pt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], It = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], (0, vt.i)(tt, null, Qt, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, jt) => {
              tt.isEnabled = jt
            }
          },
          metadata: jt
        }, it, Rt), (0, vt.i)(tt, null, Ct, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: tt => "linkSheenWithAlbedo" in tt,
            get: tt => tt.linkSheenWithAlbedo,
            set: (tt, jt) => {
              tt.linkSheenWithAlbedo = jt
            }
          },
          metadata: jt
        }, zt, lt), (0, vt.i)(tt, null, pt, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: tt => "texture" in tt,
            get: tt => tt.texture,
            set: (tt, jt) => {
              tt.texture = jt
            }
          },
          metadata: jt
        }, Mt, Ht), (0, vt.i)(tt, null, It, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMainTexture" in tt,
            get: tt => tt.useRoughnessFromMainTexture,
            set: (tt, jt) => {
              tt.useRoughnessFromMainTexture = jt
            }
          },
          metadata: jt
        }, ct, st), (0, vt.i)(tt, null, Tt, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughness" in tt,
            get: tt => tt.roughness,
            set: (tt, jt) => {
              tt.roughness = jt
            }
          },
          metadata: jt
        }, mt, et), (0, vt.i)(tt, null, nt, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "textureRoughness" in tt,
            get: tt => tt.textureRoughness,
            set: (tt, jt) => {
              tt.textureRoughness = jt
            }
          },
          metadata: jt
        }, Ut, Gt), (0, vt.i)(tt, null, ot, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: tt => "albedoScaling" in tt,
            get: tt => tt.albedoScaling,
            set: (tt, jt) => {
              tt.albedoScaling = jt
            }
          },
          metadata: jt
        }, xt, ht), (0, vt.i)(null, null, Jt, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "intensity" in tt,
            get: tt => tt.intensity,
            set: (tt, jt) => {
              tt.intensity = jt
            }
          },
          metadata: jt
        }, Bt, Yt), (0, vt.i)(null, null, Vt, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: tt => "color" in tt,
            get: tt => tt.color,
            set: (tt, jt) => {
              tt.color = jt
            }
          },
          metadata: jt
        }, Nt, St), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt
    })();
    class aj extends Pt.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let Qj = (() => {
      var tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot;
      let rt, it, Rt, zt, lt, Bt, Yt, Nt, St, Mt, Ht, ct, st, mt, et, Ut, Gt, xt, Zt, Pt, gt, Xt, Et, yt, Lt, kt, wt, tj, jj, bj, dj = ut.e,
        qj = [],
        Kj = [],
        Wj = [],
        Dj = [],
        Qj = [],
        Cj = [],
        Jj = [],
        Vj = [],
        pj = [],
        Ij = [],
        Tj = [],
        nj = [],
        oj = [],
        rj = [],
        ij = [],
        Rj = [],
        zj = [],
        lj = [],
        Bj = [],
        Yj = [],
        Nj = [],
        vj = [],
        Oj = [],
        Sj = [],
        Mj = [],
        Hj = [],
        cj = [],
        sj = [],
        mj = [],
        ej = [],
        Uj = [],
        Gj = [],
        xj = [],
        hj = [],
        Zj = [],
        Pj = [],
        uj = [],
        gj = [],
        Xj = [],
        Ej = [],
        Fj = [],
        yj = [],
        Lj = [],
        kj = [],
        fj = [],
        wj = [],
        Aj = [],
        tb = [],
        jb = [],
        bb = [],
        db = [],
        qb = [],
        Kb = [],
        Wb = [],
        Db = [],
        ab = [],
        Qb = [],
        Cb = [],
        Jb = [],
        Vb = [];
      return tt = class extends dj {
        get isRefractionEnabled() {
          return (0, vt.c)(this, jt, "f")
        }
        set isRefractionEnabled(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        get isTranslucencyEnabled() {
          return (0, vt.c)(this, bt, "f")
        }
        set isTranslucencyEnabled(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get isDispersionEnabled() {
          return (0, vt.c)(this, dt, "f")
        }
        set isDispersionEnabled(tt) {
          (0, vt.e)(this, dt, tt, "f")
        }
        get isScatteringEnabled() {
          return (0, vt.c)(this, qt, "f")
        }
        set isScatteringEnabled(tt) {
          (0, vt.e)(this, qt, tt, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(tt) {
          this._scene.enableSubSurfaceForPrePass() && tt && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(tt))
        }
        get useAlbedoToTintRefraction() {
          return (0, vt.c)(this, Kt, "f")
        }
        set useAlbedoToTintRefraction(tt) {
          (0, vt.e)(this, Kt, tt, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, vt.c)(this, Wt, "f")
        }
        set useAlbedoToTintTranslucency(tt) {
          (0, vt.e)(this, Wt, tt, "f")
        }
        get thicknessTexture() {
          return (0, vt.c)(this, Dt, "f")
        }
        set thicknessTexture(tt) {
          (0, vt.e)(this, Dt, tt, "f")
        }
        get refractionTexture() {
          return (0, vt.c)(this, Qt, "f")
        }
        set refractionTexture(tt) {
          (0, vt.e)(this, Qt, tt, "f")
        }
        get indexOfRefraction() {
          return (0, vt.c)(this, Ct, "f")
        }
        set indexOfRefraction(tt) {
          (0, vt.e)(this, Ct, tt, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(tt) {
          const jt = tt >= 1 ? tt : -1;
          this._volumeIndexOfRefraction !== jt && (this._volumeIndexOfRefraction = jt, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, vt.c)(this, Jt, "f")
        }
        set invertRefractionY(tt) {
          (0, vt.e)(this, Jt, tt, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, vt.c)(this, Vt, "f")
        }
        set linkRefractionWithTransparency(tt) {
          (0, vt.e)(this, Vt, tt, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, vt.c)(this, pt, "f")
        }
        set useMaskFromThicknessTexture(tt) {
          (0, vt.e)(this, pt, tt, "f")
        }
        get refractionIntensityTexture() {
          return (0, vt.c)(this, It, "f")
        }
        set refractionIntensityTexture(tt) {
          (0, vt.e)(this, It, tt, "f")
        }
        get translucencyIntensityTexture() {
          return (0, vt.c)(this, Tt, "f")
        }
        set translucencyIntensityTexture(tt) {
          (0, vt.e)(this, Tt, tt, "f")
        }
        get translucencyColorTexture() {
          return (0, vt.c)(this, nt, "f")
        }
        set translucencyColorTexture(tt) {
          (0, vt.e)(this, nt, tt, "f")
        }
        get useGltfStyleTextures() {
          return (0, vt.c)(this, ot, "f")
        }
        set useGltfStyleTextures(tt) {
          (0, vt.e)(this, ot, tt, "f")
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
        constructor(rt) {
          let it = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(rt, "PBRSubSurface", 130, new aj, it), this._isRefractionEnabled = !1, jt.set(this, (0, vt.l)(this, qj, !1)), this._isTranslucencyEnabled = ((0, vt.l)(this, Kj), !1), bt.set(this, (0, vt.l)(this, Wj, !1)), this._isDispersionEnabled = ((0, vt.l)(this, Dj), !1), dt.set(this, (0, vt.l)(this, Qj, !1)), this._isScatteringEnabled = ((0, vt.l)(this, Cj), !1), qt.set(this, (0, vt.l)(this, Jj, !1)), this._scatteringDiffusionProfileIndex = ((0, vt.l)(this, Vj), (0, vt.l)(this, pj, 0)), this.refractionIntensity = ((0, vt.l)(this, Ij), (0, vt.l)(this, Tj, 1)), this.translucencyIntensity = ((0, vt.l)(this, nj), (0, vt.l)(this, oj, 1)), this._useAlbedoToTintRefraction = ((0, vt.l)(this, rj), !1), Kt.set(this, (0, vt.l)(this, ij, !1)), this._useAlbedoToTintTranslucency = ((0, vt.l)(this, Rj), !1), Wt.set(this, (0, vt.l)(this, zj, !1)), this._thicknessTexture = ((0, vt.l)(this, lj), null), Dt.set(this, (0, vt.l)(this, Bj, null)), this._refractionTexture = ((0, vt.l)(this, Yj), null), Qt.set(this, (0, vt.l)(this, Nj, null)), this._indexOfRefraction = ((0, vt.l)(this, vj), 1.5), Ct.set(this, (0, vt.l)(this, Oj, 1.5)), this._volumeIndexOfRefraction = ((0, vt.l)(this, Sj), (0, vt.l)(this, Mj, -1)), this._invertRefractionY = ((0, vt.l)(this, Hj), !1), Jt.set(this, (0, vt.l)(this, cj, !1)), this._linkRefractionWithTransparency = ((0, vt.l)(this, sj), !1), Vt.set(this, (0, vt.l)(this, mj, !1)), this.minimumThickness = ((0, vt.l)(this, ej), (0, vt.l)(this, Uj, 0)), this.maximumThickness = ((0, vt.l)(this, Gj), (0, vt.l)(this, xj, 1)), this.useThicknessAsDepth = ((0, vt.l)(this, hj), (0, vt.l)(this, Zj, !1)), this.tintColor = ((0, vt.l)(this, Pj), (0, vt.l)(this, uj, Ft.b.White())), this.tintColorAtDistance = ((0, vt.l)(this, gj), (0, vt.l)(this, Xj, 1)), this.dispersion = ((0, vt.l)(this, Ej), (0, vt.l)(this, Fj, 0)), this.diffusionDistance = ((0, vt.l)(this, yj), (0, vt.l)(this, Lj, Ft.b.White())), this._useMaskFromThicknessTexture = ((0, vt.l)(this, kj), !1), pt.set(this, (0, vt.l)(this, fj, !1)), this._refractionIntensityTexture = ((0, vt.l)(this, wj), null), It.set(this, (0, vt.l)(this, Aj, null)), this._translucencyIntensityTexture = ((0, vt.l)(this, tb), null), Tt.set(this, (0, vt.l)(this, jb, null)), this.translucencyColor = ((0, vt.l)(this, bb), (0, vt.l)(this, db, null)), this._translucencyColorTexture = ((0, vt.l)(this, qb), null), nt.set(this, (0, vt.l)(this, Kb, null)), this._useGltfStyleTextures = ((0, vt.l)(this, Wb), !0), ot.set(this, (0, vt.l)(this, Db, !0)), this.applyAlbedoAfterSubSurface = ((0, vt.l)(this, ab), (0, vt.l)(this, Qb, tt.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, vt.l)(this, Cb), (0, vt.l)(this, Jb, tt.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, vt.l)(this, Vb), this._scene = rt.Hx(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = rt._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = rt._dirtyCallbacks[32]
        }
        isReadyForSubMesh(tt, jt) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (tt._areTexturesDirty && jt.texturesEnabled) {
            if (this._thicknessTexture && ft.c.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && ft.c.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && ft.c.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && ft.c.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const tt = this._getRefractionTexture(jt);
            if (tt && ft.c.RefractionTextureEnabled && !tt.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(tt, jt) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return tt.SUBSURFACE = !1, tt.SS_DISPERSION = !1, tt.SS_TRANSLUCENCY = !1, tt.SS_SCATTERING = !1, tt.SS_REFRACTION = !1, tt.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_THICKNESSANDMASK_TEXTURE = !1, tt.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, tt.SS_HAS_THICKNESS = !1, tt.SS_REFRACTIONINTENSITY_TEXTURE = !1, tt.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, tt.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, tt.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, tt.SS_REFRACTIONMAP_3D = !1, tt.SS_REFRACTIONMAP_OPPOSITEZ = !1, tt.SS_LODINREFRACTIONALPHA = !1, tt.SS_GAMMAREFRACTION = !1, tt.SS_RGBDREFRACTION = !1, tt.SS_LINEARSPECULARREFRACTION = !1, tt.SS_LINKREFRACTIONTOTRANSPARENCY = !1, tt.SS_ALBEDOFORREFRACTIONTINT = !1, tt.SS_ALBEDOFORTRANSLUCENCYTINT = !1, tt.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, tt.SS_USE_THICKNESS_AS_DEPTH = !1, tt.SS_USE_GLTF_TEXTURES = !1, tt.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, tt.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, tt.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(tt.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (tt._areTexturesDirty) {
            if (tt.SUBSURFACE = !0, tt.SS_DISPERSION = this._isDispersionEnabled, tt.SS_TRANSLUCENCY = this._isTranslucencyEnabled, tt.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, tt.SS_SCATTERING = this._isScatteringEnabled, tt.SS_THICKNESSANDMASK_TEXTURE = !1, tt.SS_REFRACTIONINTENSITY_TEXTURE = !1, tt.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, tt.SS_HAS_THICKNESS = !1, tt.SS_USE_GLTF_TEXTURES = !1, tt.SS_REFRACTION = !1, tt.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, tt.SS_REFRACTIONMAP_3D = !1, tt.SS_GAMMAREFRACTION = !1, tt.SS_RGBDREFRACTION = !1, tt.SS_LINEARSPECULARREFRACTION = !1, tt.SS_REFRACTIONMAP_OPPOSITEZ = !1, tt.SS_LODINREFRACTIONALPHA = !1, tt.SS_LINKREFRACTIONTOTRANSPARENCY = !1, tt.SS_ALBEDOFORREFRACTIONTINT = !1, tt.SS_ALBEDOFORTRANSLUCENCYTINT = !1, tt.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, tt.SS_USE_THICKNESS_AS_DEPTH = !1, tt.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, tt.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, tt._areTexturesDirty && jt.texturesEnabled && (this._thicknessTexture && ft.c.ThicknessTextureEnabled && (0, At.U)(this._thicknessTexture, tt, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && ft.c.RefractionIntensityTextureEnabled && (0, At.U)(this._refractionIntensityTexture, tt, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && ft.c.TranslucencyIntensityTextureEnabled && (0, At.U)(this._translucencyIntensityTexture, tt, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && ft.c.TranslucencyColorTextureEnabled && ((0, At.U)(this._translucencyColorTexture, tt, "SS_TRANSLUCENCYCOLOR_TEXTURE"), tt.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), tt.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, tt.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, tt.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, tt.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && jt.texturesEnabled) {
              const bt = this._getRefractionTexture(jt);
              bt && ft.c.RefractionTextureEnabled && (tt.SS_REFRACTION = !0, tt.SS_REFRACTIONMAP_3D = bt.isCube, tt.SS_GAMMAREFRACTION = bt.gammaSpace, tt.SS_RGBDREFRACTION = bt.isRGBD, tt.SS_LINEARSPECULARREFRACTION = bt.linearSpecularLOD, tt.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && bt.isCube ? !bt.invertZ : bt.invertZ, tt.SS_LODINREFRACTIONALPHA = bt.lodLevelInAlpha, tt.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, tt.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, tt.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = bt.isCube && bt.boundingBoxSize, tt.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (tt.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(tt, jt, bt, dt) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) tt.updateFloat2("vThicknessParam", 0, 0);
            else {
              dt.getRenderingMesh().getWorldMatrix().decompose(ht.j.sI[0]);
              const jt = Math.max(Math.abs(ht.j.sI[0].x), Math.abs(ht.j.sI[0].y), Math.abs(ht.j.sI[0].z));
              tt.updateFloat2("vThicknessParam", this.minimumThickness * jt, (this.maximumThickness - this.minimumThickness) * jt)
            }
        }
        bindForSubMesh(tt, jt, bt, dt) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const qt = dt.materialDefines,
            Kt = this._material.isFrozen,
            Wt = this._material.realTimeFiltering,
            Dt = qt.LODBASEDMICROSFURACE,
            Qt = this._getRefractionTexture(jt);
          if (!tt.useUbo || !Kt || !tt.isSync) {
            if (this._thicknessTexture && ft.c.ThicknessTextureEnabled && (tt.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, At.x)(this._thicknessTexture, tt, "thickness")), this._refractionIntensityTexture && ft.c.RefractionIntensityTextureEnabled && qt.SS_REFRACTIONINTENSITY_TEXTURE && (tt.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, At.x)(this._refractionIntensityTexture, tt, "refractionIntensity")), this._translucencyColorTexture && ft.c.TranslucencyColorTextureEnabled && qt.SS_TRANSLUCENCYCOLOR_TEXTURE && (tt.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, At.x)(this._translucencyColorTexture, tt, "translucencyColor")), this._translucencyIntensityTexture && ft.c.TranslucencyIntensityTextureEnabled && qt.SS_TRANSLUCENCYINTENSITY_TEXTURE && (tt.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, At.x)(this._translucencyIntensityTexture, tt, "translucencyIntensity")), Qt && ft.c.RefractionTextureEnabled) {
              tt.ajt("refractionMatrix", Qt.getRefractionTextureMatrix());
              let jt = 1;
              Qt.isCube || Qt.depth && (jt = Qt.depth);
              const bt = Qt.getSize().width,
                dt = this.volumeIndexOfRefraction;
              if (tt.updateFloat4("vRefractionInfos", Qt.level, 1 / dt, jt, this._invertRefractionY ? -1 : 1), tt.updateFloat4("vRefractionMicrosurfaceInfos", bt, Qt.lodGenerationScale, Qt.lodGenerationOffset, 1 / this.indexOfRefraction), Wt && tt.updateFloat2("vRefractionFilteringInfo", bt, Math.log2(bt)), Qt.boundingBoxSize) {
                const jt = Qt;
                tt.updateVector3("vRefractionPosition", jt.boundingBoxPosition), tt.updateVector3("vRefractionSize", jt.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && tt.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), tt.updateColor3("vDiffusionDistance", this.diffusionDistance), tt.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), tt.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), tt.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), tt.updateFloat("dispersion", this.dispersion)
          }
          jt.texturesEnabled && (this._thicknessTexture && ft.c.ThicknessTextureEnabled && tt.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && ft.c.RefractionIntensityTextureEnabled && qt.SS_REFRACTIONINTENSITY_TEXTURE && tt.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && ft.c.TranslucencyIntensityTextureEnabled && qt.SS_TRANSLUCENCYINTENSITY_TEXTURE && tt.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && ft.c.TranslucencyColorTextureEnabled && qt.SS_TRANSLUCENCYCOLOR_TEXTURE && tt.setTexture("translucencyColorSampler", this._translucencyColorTexture), Qt && ft.c.RefractionTextureEnabled && (Dt ? tt.setTexture("refractionSampler", Qt) : (tt.setTexture("refractionSampler", Qt._lodTextureMid || Qt), tt.setTexture("refractionSamplerLow", Qt._lodTextureLow || Qt), tt.setTexture("refractionSamplerHigh", Qt._lodTextureHigh || Qt))))
        }
        _getRefractionTexture(tt) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? tt.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(tt) {
          ft.c.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && tt.push(this._refractionTexture)
        }
        hasTexture(tt) {
          return this._thicknessTexture === tt || (this._refractionTexture === tt || (this._refractionIntensityTexture === tt || (this._translucencyIntensityTexture === tt || this._translucencyColorTexture === tt)))
        }
        hasRenderTargetTextures() {
          return !!(ft.c.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(tt, jt, bt) {
          return tt.SS_SCATTERING && jt.addFallback(bt++, "SS_SCATTERING"), tt.SS_TRANSLUCENCY && jt.addFallback(bt++, "SS_TRANSLUCENCY"), bt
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
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, qt = new WeakMap, Kt = new WeakMap, Wt = new WeakMap, Dt = new WeakMap, Qt = new WeakMap, Ct = new WeakMap, Jt = new WeakMap, Vt = new WeakMap, pt = new WeakMap, It = new WeakMap, Tt = new WeakMap, nt = new WeakMap, ot = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(dj[Symbol.metadata] ?? null) : void 0;
        rt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], it = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, Ot.J)(), (0, Ot.f)("_markScenePrePassDirty")], lt = [(0, Ot.J)()], Bt = [(0, Ot.J)()], Yt = [(0, Ot.J)()], Nt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], St = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Ht = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], st = [(0, Ot.J)()], mt = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], et = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, Ot.J)()], Gt = [(0, Ot.J)()], xt = [(0, Ot.J)()], Zt = [(0, Ot.n)()], Pt = [(0, Ot.J)()], gt = [(0, Ot.J)()], Xt = [(0, Ot.n)()], Et = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, Ot.n)()], wt = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], tj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], jj = [(0, Ot.J)()], bj = [(0, Ot.J)()], (0, vt.i)(tt, null, rt, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isRefractionEnabled" in tt,
            get: tt => tt.isRefractionEnabled,
            set: (tt, jt) => {
              tt.isRefractionEnabled = jt
            }
          },
          metadata: jt
        }, qj, Kj), (0, vt.i)(tt, null, it, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isTranslucencyEnabled" in tt,
            get: tt => tt.isTranslucencyEnabled,
            set: (tt, jt) => {
              tt.isTranslucencyEnabled = jt
            }
          },
          metadata: jt
        }, Wj, Dj), (0, vt.i)(tt, null, Rt, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isDispersionEnabled" in tt,
            get: tt => tt.isDispersionEnabled,
            set: (tt, jt) => {
              tt.isDispersionEnabled = jt
            }
          },
          metadata: jt
        }, Qj, Cj), (0, vt.i)(tt, null, zt, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isScatteringEnabled" in tt,
            get: tt => tt.isScatteringEnabled,
            set: (tt, jt) => {
              tt.isScatteringEnabled = jt
            }
          },
          metadata: jt
        }, Jj, Vj), (0, vt.i)(tt, null, Nt, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlbedoToTintRefraction" in tt,
            get: tt => tt.useAlbedoToTintRefraction,
            set: (tt, jt) => {
              tt.useAlbedoToTintRefraction = jt
            }
          },
          metadata: jt
        }, ij, Rj), (0, vt.i)(tt, null, St, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlbedoToTintTranslucency" in tt,
            get: tt => tt.useAlbedoToTintTranslucency,
            set: (tt, jt) => {
              tt.useAlbedoToTintTranslucency = jt
            }
          },
          metadata: jt
        }, zj, lj), (0, vt.i)(tt, null, Mt, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "thicknessTexture" in tt,
            get: tt => tt.thicknessTexture,
            set: (tt, jt) => {
              tt.thicknessTexture = jt
            }
          },
          metadata: jt
        }, Bj, Yj), (0, vt.i)(tt, null, Ht, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "refractionTexture" in tt,
            get: tt => tt.refractionTexture,
            set: (tt, jt) => {
              tt.refractionTexture = jt
            }
          },
          metadata: jt
        }, Nj, vj), (0, vt.i)(tt, null, ct, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "indexOfRefraction" in tt,
            get: tt => tt.indexOfRefraction,
            set: (tt, jt) => {
              tt.indexOfRefraction = jt
            }
          },
          metadata: jt
        }, Oj, Sj), (0, vt.i)(tt, null, mt, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertRefractionY" in tt,
            get: tt => tt.invertRefractionY,
            set: (tt, jt) => {
              tt.invertRefractionY = jt
            }
          },
          metadata: jt
        }, cj, sj), (0, vt.i)(tt, null, et, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: tt => "linkRefractionWithTransparency" in tt,
            get: tt => tt.linkRefractionWithTransparency,
            set: (tt, jt) => {
              tt.linkRefractionWithTransparency = jt
            }
          },
          metadata: jt
        }, mj, ej), (0, vt.i)(tt, null, Et, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useMaskFromThicknessTexture" in tt,
            get: tt => tt.useMaskFromThicknessTexture,
            set: (tt, jt) => {
              tt.useMaskFromThicknessTexture = jt
            }
          },
          metadata: jt
        }, fj, wj), (0, vt.i)(tt, null, yt, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "refractionIntensityTexture" in tt,
            get: tt => tt.refractionIntensityTexture,
            set: (tt, jt) => {
              tt.refractionIntensityTexture = jt
            }
          },
          metadata: jt
        }, Aj, tb), (0, vt.i)(tt, null, Lt, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyIntensityTexture" in tt,
            get: tt => tt.translucencyIntensityTexture,
            set: (tt, jt) => {
              tt.translucencyIntensityTexture = jt
            }
          },
          metadata: jt
        }, jb, bb), (0, vt.i)(tt, null, wt, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyColorTexture" in tt,
            get: tt => tt.translucencyColorTexture,
            set: (tt, jt) => {
              tt.translucencyColorTexture = jt
            }
          },
          metadata: jt
        }, Kb, Wb), (0, vt.i)(tt, null, tj, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: tt => "useGltfStyleTextures" in tt,
            get: tt => tt.useGltfStyleTextures,
            set: (tt, jt) => {
              tt.useGltfStyleTextures = jt
            }
          },
          metadata: jt
        }, Db, ab), (0, vt.i)(null, null, lt, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: tt => "_scatteringDiffusionProfileIndex" in tt,
            get: tt => tt._scatteringDiffusionProfileIndex,
            set: (tt, jt) => {
              tt._scatteringDiffusionProfileIndex = jt
            }
          },
          metadata: jt
        }, pj, Ij), (0, vt.i)(null, null, Bt, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "refractionIntensity" in tt,
            get: tt => tt.refractionIntensity,
            set: (tt, jt) => {
              tt.refractionIntensity = jt
            }
          },
          metadata: jt
        }, Tj, nj), (0, vt.i)(null, null, Yt, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyIntensity" in tt,
            get: tt => tt.translucencyIntensity,
            set: (tt, jt) => {
              tt.translucencyIntensity = jt
            }
          },
          metadata: jt
        }, oj, rj), (0, vt.i)(null, null, st, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: tt => "_volumeIndexOfRefraction" in tt,
            get: tt => tt._volumeIndexOfRefraction,
            set: (tt, jt) => {
              tt._volumeIndexOfRefraction = jt
            }
          },
          metadata: jt
        }, Mj, Hj), (0, vt.i)(null, null, Ut, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "minimumThickness" in tt,
            get: tt => tt.minimumThickness,
            set: (tt, jt) => {
              tt.minimumThickness = jt
            }
          },
          metadata: jt
        }, Uj, Gj), (0, vt.i)(null, null, Gt, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: tt => "maximumThickness" in tt,
            get: tt => tt.maximumThickness,
            set: (tt, jt) => {
              tt.maximumThickness = jt
            }
          },
          metadata: jt
        }, xj, hj), (0, vt.i)(null, null, xt, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: tt => "useThicknessAsDepth" in tt,
            get: tt => tt.useThicknessAsDepth,
            set: (tt, jt) => {
              tt.useThicknessAsDepth = jt
            }
          },
          metadata: jt
        }, Zj, Pj), (0, vt.i)(null, null, Zt, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColor" in tt,
            get: tt => tt.tintColor,
            set: (tt, jt) => {
              tt.tintColor = jt
            }
          },
          metadata: jt
        }, uj, gj), (0, vt.i)(null, null, Pt, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "tintColorAtDistance" in tt,
            get: tt => tt.tintColorAtDistance,
            set: (tt, jt) => {
              tt.tintColorAtDistance = jt
            }
          },
          metadata: jt
        }, Xj, Ej), (0, vt.i)(null, null, gt, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: tt => "dispersion" in tt,
            get: tt => tt.dispersion,
            set: (tt, jt) => {
              tt.dispersion = jt
            }
          },
          metadata: jt
        }, Fj, yj), (0, vt.i)(null, null, Xt, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "diffusionDistance" in tt,
            get: tt => tt.diffusionDistance,
            set: (tt, jt) => {
              tt.diffusionDistance = jt
            }
          },
          metadata: jt
        }, Lj, kj), (0, vt.i)(null, null, kt, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "translucencyColor" in tt,
            get: tt => tt.translucencyColor,
            set: (tt, jt) => {
              tt.translucencyColor = jt
            }
          },
          metadata: jt
        }, db, qb), (0, vt.i)(null, null, jj, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: tt => "applyAlbedoAfterSubSurface" in tt,
            get: tt => tt.applyAlbedoAfterSubSurface,
            set: (tt, jt) => {
              tt.applyAlbedoAfterSubSurface = jt
            }
          },
          metadata: jt
        }, Qb, Cb), (0, vt.i)(null, null, bj, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: tt => "legacyTranslucency" in tt,
            get: tt => tt.legacyTranslucency,
            set: (tt, jt) => {
              tt.legacyTranslucency = jt
            }
          },
          metadata: jt
        }, Jb, Vb), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, tt.DEFAULT_LEGACY_TRANSLUCENCY = !1, tt
    })();
    var Cj = bt(42168),
      Jj = bt(42144),
      Vj = bt(42175),
      pj = bt(42180),
      Ij = bt(42187),
      Tj = bt(42194),
      nj = bt(42202),
      oj = bt(42209),
      rj = bt(41707);
    const ij = {
      effect: null,
      subMesh: null
    };
    class Rj extends((0, nj.b)((0, Tj.d)(Pt.d))) {}
    class zj extends((0, yt.e)(Rj)) {
      constructor(tt) {
        super(tt), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class lj extends((0, oj.d)(kt.c)) {}
    let Bj = (() => {
      var tt, jt;
      let dt, qt = lj,
        Wt = [],
        Dt = [];
      return tt = class extends qt {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(tt) {
          this._realTimeFiltering = tt, this.idt(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(tt) {
          this._realTimeFilteringQuality = tt, this.idt(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, vt.c)(this, jt, "f")
        }
        set debugMode(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        constructor(bt, dt) {
          super(bt, dt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || tt.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new ht.s(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Ft.b.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Ft.b(0, 0, 0), this._albedoColor = new Ft.b(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Ft.b(1, 1, 1), this._reflectionColor = new Ft.b(1, 1, 1), this._emissiveColor = new Ft.b(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = tt.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Mt.g(16), this._globalAmbientColor = new Ft.b(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, jt.set(this, (0, vt.l)(this, Wt, 0)), this.debugLimit = ((0, vt.l)(this, Dt), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Xt(this), this.clearCoat = new jj(this), this.iridescence = new dj(this), this.anisotropy = new Kj(this), this.sheen = new Dj(this), this.subSurface = new Qj(this), this.detailMap = new Cj.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), ft.c.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = et(this.Hx()), this.prePassConfiguration = new Et.e
        }
        get hasRenderTargetTextures() {
          return !!(ft.c.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(tt, jt, bt) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const dt = jt._drawWrapper;
          if (dt.effect && this.isFrozen && dt._wasPreviouslyReady && dt._wasPreviouslyUsingInstances === bt) return !0;
          jt.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), jt.materialDefines = new zj(this._eventInfo.defineNames));
          const qt = jt.materialDefines;
          if (this._isReadyForSubMesh(jt)) return !0;
          const Kt = this.Hx(),
            Wt = Kt.HI();
          if (qt._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Kt.texturesEnabled)) {
            if (this._albedoTexture && ft.c.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && ft.c.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && ft.c.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && ft.c.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && ft.c.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const tt = this._getReflectionTexture();
            if (tt && ft.c.ReflectionTextureEnabled) {
              if (!tt.isReadyOrNotBlocking()) return !1;
              if (tt.irradianceTexture) {
                if (!tt.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!tt.sphericalPolynomial && tt.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && ft.c.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && ft.c.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (ft.c.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Wt.getCaps().standardDerivatives && this._bumpTexture && ft.c.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && ft.c.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = qt, this._eventInfo.subMesh = jt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (qt._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (qt.AREALIGHTUSED || qt.CLUSTLIGHT_BATCH)
            for (let Vt = 0; Vt < tt.lightSources.length; Vt++)
              if (!tt.lightSources[Vt]._isReady()) return !1;
          if (Wt.getCaps().standardDerivatives || tt.isVerticesDataPresent(Zt.m.NormalKind) || (tt.createNormals(!0), St.d.Warn("PBRMaterial: Normals have been created for the mesh: " + tt.name)), !(0, At.e)(Kt, tt, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Dt = jt.effect,
            Qt = qt._areLightsDisposed,
            Ct = this._prepareEffect(tt, jt.getRenderingMesh(), qt, this.onCompiled, this.onError, bt, null);
          let Jt = !1;
          if (Ct)
            if (this._onEffectCreatedObservable && (ij.effect = Ct, ij.subMesh = jt, this._onEffectCreatedObservable.notifyObservers(ij)), this.allowShaderHotSwapping && Dt && !Ct.isReady()) {
              if (qt.markAsUnprocessed(), Jt = this.isFrozen, Qt) return qt._areLightsDisposed = !0, !1
            } else Kt.resetCachedMaterial(), jt.setEffect(Ct, qt, this._materialContext);
          return !(!jt.effect || !jt.effect.isReady()) && (qt._renderId = Kt.getRenderId(), dt._wasPreviouslyReady = !Jt, dt._wasPreviouslyUsingInstances = !!bt, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(jt, bt, dt) {
          let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(jt, bt, dt, Wt, Dt), !dt.isDirty) return null;
          dt.markAsProcessed();
          const Qt = this.Hx().HI(),
            Ct = new wt.b;
          let Jt = 0;
          dt.USESPHERICALINVERTEX && Ct.addFallback(Jt++, "USESPHERICALINVERTEX"), dt.FOG && Ct.addFallback(Jt, "FOG"), dt.SPECULARAA && Ct.addFallback(Jt, "SPECULARAA"), dt.POINTSIZE && Ct.addFallback(Jt, "POINTSIZE"), dt.LOGARITHMICDEPTH && Ct.addFallback(Jt, "LOGARITHMICDEPTH"), dt.PARALLAX && Ct.addFallback(Jt, "PARALLAX"), dt.PARALLAX_RHS && Ct.addFallback(Jt, "PARALLAX_RHS"), dt.PARALLAXOCCLUSION && Ct.addFallback(Jt++, "PARALLAXOCCLUSION"), dt.ENVIRONMENTBRDF && Ct.addFallback(Jt++, "ENVIRONMENTBRDF"), dt.TANGENT && Ct.addFallback(Jt++, "TANGENT"), dt.BUMP && Ct.addFallback(Jt++, "BUMP"), Jt = (0, At.y)(dt, Ct, this._maxSimultaneousLights, Jt), dt.SPECULARTERM && Ct.addFallback(Jt++, "SPECULARTERM"), dt.USESPHERICALFROMREFLECTIONMAP && Ct.addFallback(Jt++, "USESPHERICALFROMREFLECTIONMAP"), dt.USEIRRADIANCEMAP && Ct.addFallback(Jt++, "USEIRRADIANCEMAP"), dt.LIGHTMAP && Ct.addFallback(Jt++, "LIGHTMAP"), dt.NORMAL && Ct.addFallback(Jt++, "NORMAL"), dt.AMBIENT && Ct.addFallback(Jt++, "AMBIENT"), dt.EMISSIVE && Ct.addFallback(Jt++, "EMISSIVE"), dt.VERTEXCOLOR && Ct.addFallback(Jt++, "VERTEXCOLOR"), dt.MORPHTARGETS && Ct.addFallback(Jt++, "MORPHTARGETS"), dt.MULTIVIEW && Ct.addFallback(0, "MULTIVIEW");
          const Vt = [Zt.m.PositionKind];
          dt.NORMAL && Vt.push(Zt.m.NormalKind), dt.TANGENT && Vt.push(Zt.m.TangentKind);
          for (let tt = 1; tt <= 6; ++tt) dt["UV" + tt] && Vt.push(`uv${1===tt?"":tt}`);
          dt.VERTEXCOLOR && Vt.push(Zt.m.ColorKind), (0, At.C)(Vt, jt, dt, Ct), (0, At.G)(Vt, dt), (0, At.H)(Vt, jt, dt), (0, At.z)(Vt, jt, dt);
          let pt = "pbr";
          const It = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Tt = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, At.gb)(It, Tt, !0);
          const nt = ["Material", "Scene", "Mesh"],
            ot = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: dt.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = Ct, this._eventInfo.fallbackRank = Jt, this._eventInfo.defines = dt, this._eventInfo.uniforms = It, this._eventInfo.attributes = Vt, this._eventInfo.samplers = Tt, this._eventInfo.uniformBuffersNames = nt, this._eventInfo.customCode = void 0, this._eventInfo.mesh = jt, this._eventInfo.indexParameters = ot, this._callbackPluginEventGeneric(128, this._eventInfo), Ij.e.AddUniformsAndSamplers(It, Tt), Et.e.AddUniforms(It), Et.e.AddSamplers(Tt), (0, Jj.d)(It), this._useVertexPulling) {
            const tt = bt?.geometry;
            tt && (this._vertexPullingMetadata = (0, Vj.d)(tt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, jt) => {
              It.push(`vp_${jt}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Lt.e && (Lt.e.PrepareUniforms(It, dt), Lt.e.PrepareSamplers(Tt, dt)), (0, At.hb)({
            uniformsNames: It,
            uniformBuffersNames: nt,
            samplers: Tt,
            defines: dt,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const rt = {};
          this.customShaderNameResolve && (pt = this.customShaderNameResolve(pt, It, nt, Tt, dt, Vt, rt));
          const it = dt.toString(),
            Rt = Qt.createEffect(pt, {
              attributes: Vt,
              uniformsNames: It,
              uniformBuffersNames: nt,
              samplers: Tt,
              defines: it,
              fallbacks: Ct,
              onCompiled: qt,
              onError: Kt,
              indexParameters: ot,
              processFinalCode: rt.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: dt.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Qt);
          return this._eventInfo.customCode = void 0, Rt
        }
        _prepareDefines(jt, bt, dt) {
          let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Wt = bt.hasThinInstances,
            Dt = this.Hx(),
            Qt = Dt.HI();
          (0, At.Q)(Dt, jt, dt, !0, this._maxSimultaneousLights, this._disableLighting), dt._needNormals = !0, (0, At.$)(Dt, dt);
          const Ct = this.needAlphaBlendingForMesh(jt) && this.Hx().useOrderIndependentTransparency;
          if ((0, At.db)(Dt, dt, this.canRenderToMRT && !Ct), (0, At.ab)(Dt, dt, Ct), Ij.e.PrepareDefines(Qt.currentRenderPassId, jt, dt), dt.METALLICWORKFLOW = this.isMetallicWorkflow(), dt._areTexturesDirty) {
            dt._needUVs = !1;
            for (let tt = 1; tt <= 6; ++tt) dt["MAINUV" + tt] = !1;
            if (Dt.texturesEnabled) {
              dt.ALBEDODIRECTUV = 0, dt.BASE_WEIGHTDIRECTUV = 0, dt.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, dt.AMBIENTDIRECTUV = 0, dt.OPACITYDIRECTUV = 0, dt.EMISSIVEDIRECTUV = 0, dt.REFLECTIVITYDIRECTUV = 0, dt.MICROSURFACEMAPDIRECTUV = 0, dt.METALLIC_REFLECTANCEDIRECTUV = 0, dt.REFLECTANCEDIRECTUV = 0, dt.BUMPDIRECTUV = 0, dt.LIGHTMAPDIRECTUV = 0, Qt.getCaps().textureLOD && (dt.LODBASEDMICROSFURACE = !0), this._albedoTexture && ft.c.DiffuseTextureEnabled ? ((0, At.U)(this._albedoTexture, dt, "ALBEDO"), dt.GAMMAALBEDO = this._albedoTexture.gammaSpace) : dt.ALBEDO = !1, this._baseWeightTexture && ft.c.BaseWeightTextureEnabled ? (0, At.U)(this._baseWeightTexture, dt, "BASE_WEIGHT") : dt.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && ft.c.BaseDiffuseRoughnessTextureEnabled ? (0, At.U)(this._baseDiffuseRoughnessTexture, dt, "BASE_DIFFUSE_ROUGHNESS") : dt.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && ft.c.AmbientTextureEnabled ? ((0, At.U)(this._ambientTexture, dt, "AMBIENT"), dt.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : dt.AMBIENT = !1, this._opacityTexture && ft.c.OpacityTextureEnabled ? ((0, At.U)(this._opacityTexture, dt, "OPACITY"), dt.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : dt.OPACITY = !1;
              const tt = this._getReflectionTexture(),
                jt = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Qt.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, At.P)(Dt, tt, dt, this.realTimeFiltering, this.realTimeFilteringQuality, !jt), this._lightmapTexture && ft.c.LightmapTextureEnabled ? ((0, At.U)(this._lightmapTexture, dt, "LIGHTMAP"), dt.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, dt.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, dt.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : dt.LIGHTMAP = !1, this._emissiveTexture && ft.c.EmissiveTextureEnabled ? ((0, At.U)(this._emissiveTexture, dt, "EMISSIVE"), dt.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : dt.EMISSIVE = !1, ft.c.SpecularTextureEnabled ? (this._metallicTexture ? ((0, At.U)(this._metallicTexture, dt, "REFLECTIVITY"), dt.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, dt.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, dt.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, dt.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, dt.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, At.U)(this._reflectivityTexture, dt, "REFLECTIVITY"), dt.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, dt.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, dt.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : dt.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (dt.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, At.U)(this._metallicReflectanceTexture, dt, "METALLIC_REFLECTANCE"), dt.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : dt.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, At.U)(this._reflectanceTexture, dt, "REFLECTANCE"), dt.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : dt.REFLECTANCE = !1) : (dt.METALLIC_REFLECTANCE = !1, dt.REFLECTANCE = !1), this._microSurfaceTexture ? (0, At.U)(this._microSurfaceTexture, dt, "MICROSURFACEMAP") : dt.MICROSURFACEMAP = !1) : (dt.REFLECTIVITY = !1, dt.MICROSURFACEMAP = !1), Qt.getCaps().standardDerivatives && this._bumpTexture && ft.c.BumpTextureEnabled && !this._disableBumpMap ? ((0, At.U)(this._bumpTexture, dt, "BUMP"), this._useParallax && this._albedoTexture && ft.c.DiffuseTextureEnabled ? (dt.PARALLAX = !0, dt.PARALLAX_RHS = Dt.useRightHandedSystem, dt.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : dt.PARALLAX = !1, dt.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (dt.BUMP = !1, dt.PARALLAX = !1, dt.PARALLAX_RHS = !1, dt.PARALLAXOCCLUSION = !1, dt.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && ft.c.ReflectionTextureEnabled ? (dt.ENVIRONMENTBRDF = !0, dt.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (dt.ENVIRONMENTBRDF = !1, dt.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? dt.ALPHAFROMALBEDO = !0 : dt.ALPHAFROMALBEDO = !1
            }
            dt.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === tt.LIGHTFALLOFF_STANDARD ? (dt.USEPHYSICALLIGHTFALLOFF = !1, dt.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === tt.LIGHTFALLOFF_GLTF ? (dt.USEPHYSICALLIGHTFALLOFF = !1, dt.USEGLTFLIGHTFALLOFF = !0) : (dt.USEPHYSICALLIGHTFALLOFF = !0, dt.USEGLTFLIGHTFALLOFF = !1), dt.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? dt.TWOSIDEDLIGHTING = !0 : dt.TWOSIDEDLIGHTING = !1, dt.MIRRORED = !!Dt._mirroredCameraPosition, dt.SPECULARAA = Qt.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(dt._areTexturesDirty || dt._areMiscDirty) && (dt.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, dt.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, dt.ALPHABLEND = this.needAlphaBlendingForMesh(jt), dt.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, dt.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), dt._areTexturesDirty && (dt.TEXTURE_REPETITION_MODE = Qt.version > 1 || Qt.isWebGPU ? this.textureRepetitionMode : 0), dt._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(dt), dt.FORCENORMALFORWARD = this._forceNormalForward, dt.RADIANCEOCCLUSION = this._useRadianceOcclusion, dt.HORIZONOCCLUSION = this._useHorizonOcclusion, dt._areMiscDirty && ((0, At.X)(jt, Dt, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(jt), dt, this._applyDecalMapAfterDetailMap, this._useVertexPulling, bt, this._isVertexOutputInvariant), dt.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !jt.isVerticesDataPresent(Zt.m.NormalKind), dt.DEBUGMODE = this._debugMode), (0, At.N)(Dt, Qt, this, dt, !!qt, Kt, Wt), this._eventInfo.defines = dt, this._eventInfo.mesh = jt, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, At.L)(jt, dt, !0, !0, !0, this._transparencyMode !== tt.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(tt, jt, bt) {
          const dt = {
            clipPlane: !1,
            useInstances: !1,
            ...bt
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const bt = new zj(this._eventInfo.defineNames),
              qt = this._prepareEffect(tt, tt, bt, void 0, void 0, dt.useInstances, dt.clipPlane);
            this._onEffectCreatedObservable && (ij.effect = qt, ij.subMesh = null, this._onEffectCreatedObservable.notifyObservers(ij)), qt.isReady() ? jt && jt(this) : qt.onCompileObservable.add((() => {
              jt && jt(this)
            }))
          })()
        }
        buildUniformLayout() {
          const tt = this._uniformBuffer;
          tt.addUniform("vAlbedoInfos", 2), tt.addUniform("vBaseWeightInfos", 2), tt.addUniform("vBaseDiffuseRoughnessInfos", 2), tt.addUniform("vAmbientInfos", 4), tt.addUniform("vOpacityInfos", 2), tt.addUniform("vEmissiveInfos", 2), tt.addUniform("vLightmapInfos", 2), tt.addUniform("vReflectivityInfos", 3), tt.addUniform("vMicroSurfaceSamplerInfos", 2), tt.addUniform("vBumpInfos", 3), tt.addUniform("albedoMatrix", 16), tt.addUniform("baseWeightMatrix", 16), tt.addUniform("baseDiffuseRoughnessMatrix", 16), tt.addUniform("ambientMatrix", 16), tt.addUniform("opacityMatrix", 16), tt.addUniform("emissiveMatrix", 16), tt.addUniform("lightmapMatrix", 16), tt.addUniform("reflectivityMatrix", 16), tt.addUniform("microSurfaceSamplerMatrix", 16), tt.addUniform("bumpMatrix", 16), tt.addUniform("vTangentSpaceParams", 2), tt.addUniform("vAlbedoColor", 4), tt.addUniform("baseWeight", 1), tt.addUniform("baseDiffuseRoughness", 1), tt.addUniform("vLightingIntensity", 4), tt.addUniform("pointSize", 1), tt.addUniform("vReflectivityColor", 4), tt.addUniform("vEmissiveColor", 3), tt.addUniform("vAmbientColor", 3), tt.addUniform("vDebugMode", 2), tt.addUniform("vMetallicReflectanceFactors", 4), tt.addUniform("vMetallicReflectanceInfos", 2), tt.addUniform("metallicReflectanceMatrix", 16), tt.addUniform("vReflectanceInfos", 2), tt.addUniform("reflectanceMatrix", 16), tt.addUniform("cameraInfo", 4), tt.addUniform("vTextureRepetitionHexTilingParams", 4), (0, At.fb)(tt, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(tt, jt, bt) {
          const dt = this.Hx(),
            qt = bt.materialDefines;
          if (!qt) return;
          const Kt = bt.effect;
          if (!Kt) return;
          this._activeEffect = Kt, jt.getMeshUniformBuffer().bindToEffect(Kt, "Mesh"), jt.transferToEffect(tt);
          const Wt = dt.HI();
          this._uniformBuffer.bindToEffect(Kt, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, dt, jt, tt, this.isFrozen), Ij.e.Bind(Wt.currentRenderPassId, this._activeEffect, jt, tt, this);
          const Dt = dt.activeCamera;
          Dt ? this._uniformBuffer.updateFloat4("cameraInfo", Dt.minZ, Dt.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const Qt = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Qt[0], Qt[1], Qt[2], Qt[3]), this._eventInfo.subMesh = bt, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), qt.OBJECTSPACE_NORMALMAP && (tt.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const Ct = this._mustRebind(dt, Kt, bt, jt.visibility),
            Jt = Wt._features.needToAlwaysBindUniformBuffers;
          (0, At.g)(jt, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Vj.b)(this._activeEffect, this._vertexPullingMetadata);
          let Vt = null;
          const pt = this._uniformBuffer;
          if (Ct) {
            if (this.bindViewProjection(Kt), Vt = this._getReflectionTexture(), !pt.useUbo || !this.isFrozen || !pt.isSync || bt._drawWrapper._forceRebindOnNextCall) {
              if (dt.texturesEnabled && (this._albedoTexture && ft.c.DiffuseTextureEnabled && (pt.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, At.x)(this._albedoTexture, pt, "albedo")), this._baseWeightTexture && ft.c.BaseWeightTextureEnabled && (pt.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, At.x)(this._baseWeightTexture, pt, "baseWeight")), this._baseDiffuseRoughnessTexture && ft.c.BaseDiffuseRoughnessTextureEnabled && (pt.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, At.x)(this._baseDiffuseRoughnessTexture, pt, "baseDiffuseRoughness")), this._ambientTexture && ft.c.AmbientTextureEnabled && (pt.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, At.x)(this._ambientTexture, pt, "ambient")), this._opacityTexture && ft.c.OpacityTextureEnabled && (pt.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, At.x)(this._opacityTexture, pt, "opacity")), this._emissiveTexture && ft.c.EmissiveTextureEnabled && (pt.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, At.x)(this._emissiveTexture, pt, "emissive")), this._lightmapTexture && ft.c.LightmapTextureEnabled && (pt.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, At.x)(this._lightmapTexture, pt, "lightmap")), ft.c.SpecularTextureEnabled && (this._metallicTexture ? (pt.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, At.x)(this._metallicTexture, pt, "reflectivity")) : this._reflectivityTexture && (pt.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, At.x)(this._reflectivityTexture, pt, "reflectivity")), this._metallicReflectanceTexture && (pt.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, At.x)(this._metallicReflectanceTexture, pt, "metallicReflectance")), this._reflectanceTexture && qt.REFLECTANCE && (pt.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, At.x)(this._reflectanceTexture, pt, "reflectance")), this._microSurfaceTexture && (pt.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, At.x)(this._microSurfaceTexture, pt, "microSurfaceSampler"))), this._bumpTexture && Wt.getCaps().standardDerivatives && ft.c.BumpTextureEnabled && !this._disableBumpMap && (pt.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, At.x)(this._bumpTexture, pt, "bump"), dt._mirroredCameraPosition ? pt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : pt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, At.l)(dt, qt, pt, this._reflectionColor, Vt, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && pt.updateFloat("pointSize", this.pointSize), qt.METALLICWORKFLOW) {
                Ft.i.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Ft.i.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const tt = this.subSurface?._indexOfRefraction ?? 1.5,
                  jt = 1;
                Ft.i.Color4[0].b = tt;
                const bt = Math.pow((tt - jt) / (tt + jt), 2);
                Ft.i.Color4[0].a = bt, pt.updateDirectColor4("vReflectivityColor", Ft.i.Color4[0]), pt.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else pt.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              pt.updateColor3("vEmissiveColor", ft.c.EmissiveTextureEnabled ? this._emissiveColor : Ft.b.BlackReadOnly), !qt.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? pt.updateColor4("vAlbedoColor", this._albedoColor, 1) : pt.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), pt.updateFloat("baseWeight", this._baseWeight), pt.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * dt.environmentIntensity, this._lightingInfos.w = this._specularIntensity, pt.updateVector4("vLightingIntensity", this._lightingInfos), dt.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), pt.updateColor3("vAmbientColor", this._globalAmbientColor), pt.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            dt.texturesEnabled && (this._albedoTexture && ft.c.DiffuseTextureEnabled && pt.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && ft.c.BaseWeightTextureEnabled && pt.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && ft.c.BaseDiffuseRoughnessTextureEnabled && pt.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && ft.c.AmbientTextureEnabled && pt.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ft.c.OpacityTextureEnabled && pt.setTexture("opacitySampler", this._opacityTexture), (0, At.n)(dt, qt, pt, Vt, this.realTimeFiltering), qt.ENVIRONMENTBRDF && pt.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && ft.c.EmissiveTextureEnabled && pt.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && ft.c.LightmapTextureEnabled && pt.setTexture("lightmapSampler", this._lightmapTexture), ft.c.SpecularTextureEnabled && (this._metallicTexture ? pt.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && pt.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && pt.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && qt.REFLECTANCE && pt.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && pt.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Wt.getCaps().standardDerivatives && ft.c.BumpTextureEnabled && !this._disableBumpMap && pt.setTexture("bumpSampler", this._bumpTexture)), this.Hx().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(jt) && this.Hx().depthPeelingRenderer.bind(Kt), this._eventInfo.subMesh = bt, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Jj.g)(this._activeEffect, this, dt), this.bindEyePosition(Kt)
          } else Jt && (this._needToBindSceneUbo = !0);
          !Ct && this.isFrozen && !Jt || !dt.lightsEnabled || this._disableLighting || (0, At.r)(dt, jt, this._activeEffect, qt, this._maxSimultaneousLights), !Ct && this.isFrozen || ((dt.fogEnabled && jt.applyFog && dt.fogMode !== xt.f.FOGMODE_NONE || Vt || this.subSurface.refractionTexture || jt.receiveShadows || qt.PREPASS || qt.CLUSTLIGHT_BATCH) && this.bindView(Kt), (0, At.k)(dt, jt, this._activeEffect, !0), qt.NUM_MORPH_INFLUENCERS && (0, At.u)(jt, this._activeEffect), qt.BAKED_VERTEX_ANIMATION_TEXTURE && jt.bakedVertexAnimationManager?.bind(Kt, qt.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, At.s)(qt, this._activeEffect, dt)), this._afterBind(jt, this._activeEffect, bt), pt.update()
        }
        getAnimatables() {
          const tt = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && tt.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && tt.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && tt.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && tt.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && tt.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && tt.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && tt.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? tt.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && tt.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && tt.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && tt.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && tt.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && tt.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && tt.push(this._microSurfaceTexture), tt
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.Hx().environmentTexture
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
          const tt = this.Hx().enableSubSurfaceForPrePass();
          return tt && (tt.enabled = !0), !0
        }
        dispose(tt, jt) {
          this._breakShaderLoadedCheck = !0, jt && (this._environmentBRDFTexture && this.Hx().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(tt, jt)
        }
      }, jt = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(qt[Symbol.metadata] ?? null) : void 0;
        dt = [(0, Ot.f)("_markAllSubMeshesAsMiscDirty")], (0, vt.i)(tt, null, dt, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "debugMode" in tt,
            get: tt => tt.debugMode,
            set: (tt, jt) => {
              tt.debugMode = jt
            }
          },
          metadata: jt
        }, Wt, Dt), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt.PBRMATERIAL_OPAQUE = Kt.e.MATERIAL_OPAQUE, tt.PBRMATERIAL_ALPHATEST = Kt.e.MATERIAL_ALPHATEST, tt.PBRMATERIAL_ALPHABLEND = Kt.e.MATERIAL_ALPHABLEND, tt.PBRMATERIAL_ALPHATESTANDBLEND = Kt.e.MATERIAL_ALPHATESTANDBLEND, tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, tt.LIGHTFALLOFF_PHYSICAL = 0, tt.LIGHTFALLOFF_GLTF = 1, tt.LIGHTFALLOFF_STANDARD = 2, tt.ForceGLSL = !1, tt._ShaderLoader = new pj.e((() => [Promise.all([bt.e(636), bt.e(647)]).then((() => bt(64915))), Promise.all([bt.e(641), bt.e(637), bt.e(698), bt.e(650), bt.e(697)]).then((() => bt(64935)))]), (() => [Promise.all([bt.e(655), bt.e(657), bt.e(664)]).then((() => bt(65004))), Promise.all([bt.e(655), bt.e(658), bt.e(701), bt.e(668), bt.e(700)]).then((() => bt(65027)))])), tt
    })();
    Object.getOwnPropertyDescriptor(Bj.prototype, "decalMap") || Object.defineProperty(Bj.prototype, "decalMap", (0, rj.f)("PBRBaseMaterial", "decalMap")), (0, bt(54230).e)();
    var Yj = bt(41818);
    var Nj = bt(41912),
      vj = bt(54209),
      Oj = bt(41653),
      Sj = bt(41665),
      Mj = bt(41762);
    let Hj = !1;
    const cj = new Ft.d,
      sj = new Ft.d;
    class mj extends vj.e {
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
          for (let jt = 0; jt < this._textures.length; jt++) this._textures[jt].wrapU = tt
      }
      set wrapV(tt) {
        if (this._textures)
          for (let jt = 0; jt < this._textures.length; jt++) this._textures[jt].wrapV = tt
      }
      constructor(tt, jt, bt, dt, qt, Kt) {
        const Wt = !(!qt || !qt.generateMipMaps) && qt.generateMipMaps,
          Dt = !(!qt || !qt.generateDepthTexture) && qt.generateDepthTexture,
          Qt = qt && qt.depthTextureFormat ? qt.depthTextureFormat : 15,
          Ct = !qt || void 0 === qt.doNotChangeAspectRatio || qt.doNotChangeAspectRatio,
          Jt = !(!qt || !qt.drawOnlyOnFirstAttachmentByDefault) && qt.drawOnlyOnFirstAttachmentByDefault;
        if (super(tt, jt, dt, Wt, Ct, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), Hj || (Hj = !0, Sj.ThinEngine.prototype.restoreSingleAttachment = function() {
            const tt = this._gl;
            this.bindAttachments([tt.BACK])
          }, Sj.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const tt = this._gl;
            this.bindAttachments([tt.COLOR_ATTACHMENT0])
          }, Sj.ThinEngine.prototype.buildTextureLayout = function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const bt = this._gl,
              dt = [];
            if (jt) dt.push(bt.BACK);
            else
              for (let qt = 0; qt < tt.length; qt++) tt[qt] ? dt.push(bt["COLOR_ATTACHMENT" + qt]) : dt.push(bt.NONE);
            return dt
          }, Sj.ThinEngine.prototype.bindAttachments = function(tt) {
            const jt = this._gl,
              bt = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, bt)
              for (let dt = 0; dt < tt.length; dt++) tt[dt] !== jt.NONE && bt[dt] && (0, Mj.h)(bt[dt].format) && (this._integerMRTAttachmentsMask |= 1 << dt);
            jt.drawBuffers(tt)
          }, Sj.ThinEngine.prototype.clearAttachments = function(tt, jt, bt, dt) {
            let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Wt = this._currentRenderTarget?.textures;
            let Dt = !1;
            if (bt && tt && Wt)
              for (let Qt = 0; Qt < jt.length; Qt++) {
                const tt = Wt[Qt];
                if (jt[Qt] !== this._gl.NONE && tt && (0, Mj.h)(tt.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Dt = !0;
                  break
                }
              }
            if (!Dt || !tt || !Wt) return this.bindAttachments(jt), void this.clear(tt, bt, dt, qt, Kt);
            this.bindAttachments(jt), this._applyColorWriteState();
            for (let Qt = 0; Qt < jt.length; Qt++) {
              const bt = Wt[Qt];
              if (jt[Qt] !== this._gl.NONE && bt) {
                let jt = tt;
                if ((0, Mj.h)(bt.format)) {
                  const dt = (0, Mj.k)(bt.type);
                  jt = dt ? cj : sj;
                  const qt = dt ? 255 : 1;
                  jt.r = Math.round(tt.r * qt), jt.g = Math.round(tt.g * qt), jt.b = Math.round(tt.b * qt), jt.a = Math.round(tt.a * qt)
                }
                this._clearColorAttachment(Qt, jt, bt.format, bt.type)
              }
            }
            if (dt || qt) {
              const tt = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, dt, qt, Kt)
              } finally {
                this._integerMRTAttachmentsMask = tt
              }
            }
          }, Sj.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bt = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, tt.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(tt), jt || this.generateMipMapsMultiFramebuffer(tt), bt && (tt._MSAAFramebuffer && this._bindUnboundFramebuffer(tt._framebuffer), bt()), this._bindUnboundFramebuffer(null)
          }, Sj.ThinEngine.prototype.createMultipleRenderTarget = function(tt, jt) {
            let bt, dt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              qt = !1,
              Kt = !0,
              Wt = !1,
              Dt = !1,
              Qt = 1,
              Ct = 1,
              Jt = [],
              Vt = [],
              pt = [],
              It = [],
              Tt = [],
              nt = [],
              ot = [],
              rt = [],
              it = [],
              Rt = !1;
            const zt = this._createHardwareRenderTargetWrapper(!0, !1, tt);
            void 0 !== jt && (qt = void 0 !== jt.generateMipMaps && jt.generateMipMaps, Kt = void 0 === jt.generateDepthBuffer || jt.generateDepthBuffer, Wt = void 0 !== jt.generateStencilBuffer && jt.generateStencilBuffer, Dt = void 0 !== jt.generateDepthTexture && jt.generateDepthTexture, Qt = jt.Lat ?? 1, Ct = jt.samples ?? Ct, Jt = jt.types || Jt, Vt = jt.samplingModes || Vt, pt = jt.useSRGBBuffers || pt, It = jt.formats || It, Tt = jt.targetTypes || Tt, nt = jt.faceIndex || nt, ot = jt.layerIndex || ot, rt = jt.layerCounts || rt, it = jt.labels || it, Rt = jt.dontCreateTextures ?? !1, this.WT > 1 && (13 === jt.depthTextureFormat || 17 === jt.depthTextureFormat || 16 === jt.depthTextureFormat || 14 === jt.depthTextureFormat || 18 === jt.depthTextureFormat) && (bt = jt.depthTextureFormat)), void 0 === bt && (bt = Wt ? 13 : 14);
            const lt = this._gl,
              Bt = this._currentFramebuffer,
              Yt = lt.createFramebuffer();
            this._bindUnboundFramebuffer(Yt);
            const Nt = tt.width ?? tt,
              vt = tt.height ?? tt,
              Ot = [],
              Mt = [],
              Ht = this.WT > 1 && (13 === bt || 17 === bt || 18 === bt);
            zt.label = jt?.label ?? "MultiRenderTargetWrapper", zt._framebuffer = Yt, zt._generateDepthBuffer = Dt || Kt, zt._generateStencilBuffer = Dt ? Ht : Wt, zt._depthStencilBuffer = this._setupFramebufferDepthAttachments(zt._generateStencilBuffer, zt._generateDepthBuffer, Nt, vt, 1, bt), zt._attachments = Mt;
            for (let ct = 0; ct < Qt; ct++) {
              let tt = Vt[ct] || 3,
                jt = Jt[ct] || 0,
                bt = pt[ct] || !1;
              const dt = It[ct] || 5,
                Kt = Tt[ct] || 3553,
                Wt = rt[ct] ?? 1;
              (1 !== jt || this._caps.textureFloatLinearFiltering) && (2 !== jt || this._caps.textureHalfFloatLinearFiltering) || (tt = 1);
              const Dt = this._getSamplingParameters(tt, qt);
              1 !== jt || this._caps.textureFloat || (jt = 0, St.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), bt = bt && this._caps.supportSRGBBuffers && (this.WT > 1 || this.isWebGPU);
              const Qt = this.WT > 1,
                Ct = lt[Qt ? "COLOR_ATTACHMENT" + ct : "COLOR_ATTACHMENT" + ct + "_WEBGL"];
              if (Mt.push(Ct), -1 === Kt || Rt) continue;
              const nt = new Oj.d(this, 6);
              Ot[ct] = nt, lt.activeTexture(lt["TEXTURE" + ct]), lt.bindTexture(Kt, nt._hardwareTexture.underlyingResource), lt.texParameteri(Kt, lt.TEXTURE_MAG_FILTER, Dt.mag), lt.texParameteri(Kt, lt.TEXTURE_MIN_FILTER, Dt.min), lt.texParameteri(Kt, lt.TEXTURE_WRAP_S, lt.CLAMP_TO_EDGE), lt.texParameteri(Kt, lt.TEXTURE_WRAP_T, lt.CLAMP_TO_EDGE);
              const ot = this._getRGBABufferInternalSizedFormat(jt, dt, bt),
                Bt = this._getInternalFormat(dt),
                Yt = this._getWebGLTextureType(jt);
              if (!Qt || 35866 !== Kt && 32879 !== Kt)
                if (34067 === Kt) {
                  for (let tt = 0; tt < 6; tt++) lt.texImage2D(lt.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, ot, Nt, vt, 0, Bt, Yt, null);
                  nt.isCube = !0
                } else lt.texImage2D(lt.TEXTURE_2D, 0, ot, Nt, vt, 0, Bt, Yt, null);
              else 35866 === Kt ? nt.is2DArray = !0 : nt.is3D = !0, nt.baseDepth = nt.depth = Wt, lt.texImage3D(Kt, 0, ot, Nt, vt, Wt, 0, Bt, Yt, null);
              qt && lt.generateMipmap(Kt), this._bindTextureDirectly(Kt, null), nt.baseWidth = Nt, nt.baseHeight = vt, nt.width = Nt, nt.height = vt, nt.isReady = !0, nt.samples = 1, nt.generateMipMaps = qt, nt.samplingMode = tt, nt.type = jt, nt._useSRGBBuffer = bt, nt.format = dt, nt.label = it[ct] ?? zt.label + "-Texture" + ct, this._internalTexturesCache.push(nt)
            }
            if (Dt && this._caps.depthTextureExtension && !Rt) {
              const tt = new Oj.d(this, 14);
              let jt = 5,
                dt = lt.DEPTH_COMPONENT16,
                Kt = lt.DEPTH_COMPONENT,
                Wt = lt.UNSIGNED_SHORT,
                Dt = lt.DEPTH_ATTACHMENT;
              this.WT < 2 ? dt = lt.DEPTH_COMPONENT : 14 === bt ? (jt = 1, Wt = lt.FLOAT, dt = lt.DEPTH_COMPONENT32F) : 18 === bt ? (jt = 0, Wt = lt.FLOAT_32_UNSIGNED_INT_24_8_REV, dt = lt.DEPTH32F_STENCIL8, Kt = lt.DEPTH_STENCIL, Dt = lt.DEPTH_STENCIL_ATTACHMENT) : 16 === bt ? (jt = 0, Wt = lt.UNSIGNED_INT, dt = lt.DEPTH_COMPONENT24, Dt = lt.DEPTH_ATTACHMENT) : 13 !== bt && 17 !== bt || (jt = 12, Wt = lt.UNSIGNED_INT_24_8, dt = lt.DEPTH24_STENCIL8, Kt = lt.DEPTH_STENCIL, Dt = lt.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(lt.TEXTURE_2D, tt, !0), lt.texParameteri(lt.TEXTURE_2D, lt.TEXTURE_MAG_FILTER, lt.NEAREST), lt.texParameteri(lt.TEXTURE_2D, lt.TEXTURE_MIN_FILTER, lt.NEAREST), lt.texParameteri(lt.TEXTURE_2D, lt.TEXTURE_WRAP_S, lt.CLAMP_TO_EDGE), lt.texParameteri(lt.TEXTURE_2D, lt.TEXTURE_WRAP_T, lt.CLAMP_TO_EDGE), lt.texImage2D(lt.TEXTURE_2D, 0, dt, Nt, vt, 0, Kt, Wt, null), lt.framebufferTexture2D(lt.FRAMEBUFFER, Dt, lt.TEXTURE_2D, tt._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(lt.TEXTURE_2D, null), zt._depthStencilTexture = tt, zt._depthStencilTextureWithStencil = Ht, tt.baseWidth = Nt, tt.baseHeight = vt, tt.width = Nt, tt.height = vt, tt.isReady = !0, tt.samples = 1, tt.generateMipMaps = qt, tt.samplingMode = 1, tt.format = bt, tt.type = jt, tt.label = zt.label + "-DepthStencil", Ot[Qt] = tt, this._internalTexturesCache.push(tt)
            }
            if (zt.setTextures(Ot), dt && lt.drawBuffers(Mt), this._bindUnboundFramebuffer(Bt), zt.setLayerAndFaceIndices(ot, nt), this.resetTextureCache(), Rt) {
              if (Ct > 1) {
                const tt = lt.createFramebuffer();
                if (!tt) throw new Error("Unable to create multi sampled framebuffer");
                zt._samples = Ct, zt._MSAAFramebuffer = tt, Qt > 0 && dt && (this._bindUnboundFramebuffer(tt), lt.drawBuffers(Mt), this._bindUnboundFramebuffer(Bt))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(zt, Ct, dt);
            return zt
          }, Sj.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(tt, jt) {
            let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.WT < 2 || !tt) return 1;
            if (tt.samples === jt) return jt;
            const dt = this._gl;
            jt = Math.min(jt, this.getCaps().maxMSAASamples), tt._depthStencilBuffer && (dt.deleteRenderbuffer(tt._depthStencilBuffer), tt._depthStencilBuffer = null), tt._MSAAFramebuffer && (dt.deleteFramebuffer(tt._MSAAFramebuffer), tt._MSAAFramebuffer = null);
            const qt = tt._attachments.length;
            for (let Wt = 0; Wt < qt; Wt++) {
              const jt = tt.textures[Wt]._hardwareTexture;
              jt?.releaseMSAARenderBuffers()
            }
            if (jt > 1 && "function" === typeof dt.renderbufferStorageMultisample) {
              const Kt = dt.createFramebuffer();
              if (!Kt) throw new Error("Unable to create multi sampled framebuffer");
              tt._MSAAFramebuffer = Kt, this._bindUnboundFramebuffer(Kt);
              const Wt = [];
              for (let bt = 0; bt < qt; bt++) {
                const qt = tt.textures[bt],
                  Kt = qt._hardwareTexture,
                  Dt = dt[this.WT > 1 ? "COLOR_ATTACHMENT" + bt : "COLOR_ATTACHMENT" + bt + "_WEBGL"],
                  Qt = this._createRenderBuffer(qt.width, qt.height, jt, -1, this._getRGBABufferInternalSizedFormat(qt.type, qt.format, qt._useSRGBBuffer), Dt);
                if (!Qt) throw new Error("Unable to create multi sampled framebuffer");
                Kt.addMSAARenderBuffer(Qt), qt.samples = jt, Wt.push(Dt)
              }
              bt && dt.drawBuffers(Wt)
            } else this._bindUnboundFramebuffer(tt._framebuffer);
            const Kt = tt._depthStencilTexture ? tt._depthStencilTexture.format : void 0;
            return tt._depthStencilBuffer = this._setupFramebufferDepthAttachments(tt._generateStencilBuffer, tt._generateDepthBuffer, tt.width, tt.height, jt, Kt), this._bindUnboundFramebuffer(null), tt._samples = jt, jt
          }, Sj.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(tt) {
            const jt = tt,
              bt = this._gl;
            if (jt.isMulti)
              for (let dt = 0; dt < jt._attachments.length; dt++) {
                const tt = jt.textures[dt];
                !tt?.generateMipMaps || tt?.isCube || tt?.is3D || (this._bindTextureDirectly(bt.TEXTURE_2D, tt, !0), bt.generateMipmap(bt.TEXTURE_2D), this._bindTextureDirectly(bt.TEXTURE_2D, null))
              }
          }, Sj.ThinEngine.prototype.resolveMultiFramebuffer = function(tt) {
            const jt = tt,
              bt = this._gl;
            if (!jt._MSAAFramebuffer || !jt.isMulti) return;
            let dt = jt.resolveMSAAColors ? bt.COLOR_BUFFER_BIT : 0;
            dt |= jt._generateDepthBuffer && jt.resolveMSAADepth ? bt.DEPTH_BUFFER_BIT : 0, dt |= jt._generateStencilBuffer && jt.resolveMSAAStencil ? bt.STENCIL_BUFFER_BIT : 0;
            const qt = jt._attachments,
              Kt = qt.length;
            bt.bindFramebuffer(bt.READ_FRAMEBUFFER, jt._MSAAFramebuffer), bt.bindFramebuffer(bt.DRAW_FRAMEBUFFER, jt._framebuffer);
            for (let Wt = 0; Wt < Kt; Wt++) {
              const tt = jt.textures[Wt];
              for (let jt = 0; jt < Kt; jt++) qt[jt] = bt.NONE;
              qt[Wt] = bt[this.WT > 1 ? "COLOR_ATTACHMENT" + Wt : "COLOR_ATTACHMENT" + Wt + "_WEBGL"], bt.readBuffer(qt[Wt]), bt.drawBuffers(qt), bt.blitFramebuffer(0, 0, tt.width, tt.height, 0, 0, tt.width, tt.height, dt, bt.NEAREST)
            }
            for (let Wt = 0; Wt < Kt; Wt++) qt[Wt] = bt[this.WT > 1 ? "COLOR_ATTACHMENT" + Wt : "COLOR_ATTACHMENT" + Wt + "_WEBGL"];
            bt.drawBuffers(qt), bt.bindFramebuffer(this._gl.FRAMEBUFFER, jt._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Kt;
        const Vt = [],
          pt = [],
          It = [],
          Tt = [],
          nt = [],
          ot = [],
          rt = [],
          it = [];
        this._initTypes(bt, Vt, pt, It, Tt, nt, ot, rt, it, qt);
        const Rt = !qt || void 0 === qt.generateDepthBuffer || qt.generateDepthBuffer,
          zt = !(!qt || void 0 === qt.generateStencilBuffer) && qt.generateStencilBuffer,
          lt = qt && qt.samples ? qt.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: pt,
          generateMipMaps: Wt,
          generateDepthBuffer: Rt,
          generateStencilBuffer: zt,
          generateDepthTexture: Dt,
          depthTextureFormat: Qt,
          types: Vt,
          Lat: bt,
          useSRGBBuffers: It,
          samples: lt,
          formats: Tt,
          targetTypes: nt,
          faceIndex: ot,
          layerIndex: rt,
          layerCounts: it,
          labels: Kt,
          label: tt
        }, this._count = bt, this._drawOnlyOnFirstAttachmentByDefault = Jt, bt > 0 && (this._createInternalTextures(), this._createTextures(Kt))
      }
      _initTypes(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        for (let Jt = 0; Jt < tt; Jt++) Ct && Ct.types && void 0 !== Ct.types[Jt] ? jt.push(Ct.types[Jt]) : jt.push(Ct && Ct.defaultType ? Ct.defaultType : 0), Ct && Ct.samplingModes && void 0 !== Ct.samplingModes[Jt] ? bt.push(Ct.samplingModes[Jt]) : bt.push(Ht.g.BILINEAR_SAMPLINGMODE), Ct && Ct.useSRGBBuffers && void 0 !== Ct.useSRGBBuffers[Jt] ? dt.push(Ct.useSRGBBuffers[Jt]) : dt.push(!1), Ct && Ct.formats && void 0 !== Ct.formats[Jt] ? qt.push(Ct.formats[Jt]) : qt.push(5), Ct && Ct.targetTypes && void 0 !== Ct.targetTypes[Jt] ? Kt.push(Ct.targetTypes[Jt]) : Kt.push(3553), Ct && Ct.faceIndex && void 0 !== Ct.faceIndex[Jt] ? Wt.push(Ct.faceIndex[Jt]) : Wt.push(0), Ct && Ct.layerIndex && void 0 !== Ct.layerIndex[Jt] ? Dt.push(Ct.layerIndex[Jt]) : Dt.push(0), Ct && Ct.layerCounts && void 0 !== Ct.layerCounts[Jt] ? Qt.push(Ct.layerCounts[Jt]) : Qt.push(1)
      }
      _createInternaTextureIndexMapping() {
        const tt = {},
          jt = [];
        if (!this._renderTarget) return jt;
        const bt = this._renderTarget.textures;
        for (let dt = 0; dt < bt.length; dt++) {
          const qt = bt[dt];
          if (!qt) continue;
          const Kt = tt[qt.uniqueId];
          void 0 !== Kt ? jt[dt] = Kt : tt[qt.uniqueId] = dt
        }
        return jt
      }
      _rebuild() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || tt) return;
        const dt = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), jt && (this._releaseTextures(), this._createTextures(bt));
        const qt = this._renderTarget.textures;
        for (let Kt = 0; Kt < qt.length; Kt++) {
          const tt = this._textures[Kt];
          void 0 !== dt[Kt] && this._renderTarget.setTexture(qt[dt[Kt]], Kt), tt._texture = qt[Kt], tt._texture && (tt._noMipmap = !tt._texture.useMipMaps, tt._useSRGBBuffer = tt._texture._useSRGBBuffer)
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
        const jt = this._renderTarget.textures;
        this._textures = [];
        for (let bt = 0; bt < jt.length; bt++) {
          const dt = new Ht.g(null, this.Hx());
          tt?.[bt] && (dt.name = tt[bt]), dt._texture = jt[bt], dt._texture && (dt._noMipmap = !dt._texture.useMipMaps, dt._useSRGBBuffer = dt._texture._useSRGBBuffer), this._textures.push(dt)
        }
      }
      setInternalTexture(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === jt && (this._texture = tt), this.renderTarget.setTexture(tt, jt, bt), this.textures[jt] || (this.textures[jt] = new Ht.g(null, this.Hx()), this.textures[jt].name = this._textureNames?.[jt] ?? this.textures[jt].name), this.textures[jt]._texture = tt, this.textures[jt]._noMipmap = !tt.useMipMaps, this.textures[jt]._useSRGBBuffer = tt._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[jt] = tt.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[jt] = tt.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[jt] = tt._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[jt])) {
          let bt;
          bt = tt.is2DArray ? 35866 : tt.isCube ? 34067 : tt.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[jt] = bt
        }
      }
      setLayerAndFaceIndex(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[tt] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[tt] = jt), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[tt] = bt), this.renderTarget.setLayerAndFaceIndex(tt, jt, bt))
      }
      setLayerAndFaceIndices(tt, jt) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = tt, this._multiRenderTargetOptions.faceIndex = jt, this.renderTarget.setLayerAndFaceIndices(tt, jt))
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
      updateCount(tt, jt, bt) {
        this._multiRenderTargetOptions.Lat = tt, this._count = tt;
        const dt = [],
          qt = [],
          Kt = [],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [];
        this._textureNames = bt, this._initTypes(tt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, jt), this._multiRenderTargetOptions.types = dt, this._multiRenderTargetOptions.samplingModes = qt, this._multiRenderTargetOptions.useSRGBBuffers = Kt, this._multiRenderTargetOptions.formats = Wt, this._multiRenderTargetOptions.targetTypes = Dt, this._multiRenderTargetOptions.faceIndex = Qt, this._multiRenderTargetOptions.layerIndex = Ct, this._multiRenderTargetOptions.layerCounts = Jt, this._multiRenderTargetOptions.labels = bt, this._rebuild(!1, !0, bt)
      }
      _unbindFrameBuffer(tt, jt) {
        this._renderTarget && tt.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(jt)
        }))
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), tt ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const tt = this._renderTarget?.textures;
        if (tt) {
          for (let jt = tt.length - 1; jt >= 0; jt--) this._textures[jt]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var ej = bt(41986);
    class Uj {
      constructor(tt) {
        this.name = ej.e.NAME_GEOMETRYBUFFERRENDERER, this.xT = tt
      }
      register() {
        this.xT._gatherRenderTargetsStage.registerStep(ej.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(tt) {
        this.xT._geometryBufferRenderer && tt.push(this.xT._geometryBufferRenderer.getGBuffer())
      }
    }
    let Gj = !1;
    var xj;
    ! function(tt) {
      tt[tt.Small = 0] = "Small", tt[tt.Medium = 1] = "Medium", tt[tt.Large = 2] = "Large", tt[tt.ExtraLarge = 3] = "ExtraLarge"
    }(xj || (xj = {}));
    const hj = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      Zj = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Pj {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(tt) {
        if (tt && this._enableMeshBlendTag && !this._scene.HI().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(tt, jt) {
        tt === Pj.POSITION_TEXTURE_TYPE ? (this._positionIndex = jt, this._enablePosition = !0) : tt === Pj.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = jt, this._enableVelocity = !0) : tt === Pj.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = jt, this._enableVelocityLinear = !0) : tt === Pj.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = jt, this._enableReflectivity = !0) : tt === Pj.DEPTH_TEXTURE_TYPE ? (this._depthIndex = jt, this._enableDepth = !0) : tt === Pj.NORMAL_TEXTURE_TYPE ? (this._normalIndex = jt, this._enableNormal = !0) : tt === Pj.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = jt, this._enableScreenspaceDepth = !0) : tt === Pj.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = jt, this._enableIrradiance = !0) : tt === Pj.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = jt, this._enableObjectId = !0) : tt === Pj.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = jt, this._enableMeshBlendTag = !0)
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
          case Pj.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Pj.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Pj.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Pj.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Pj.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Pj.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Pj.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Pj.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Pj.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Pj.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const tt = this._scene.HI(),
            jt = Math.min(tt.getCaps().maxDrawBuffers ?? 1, 8),
            bt = this._assignRenderTargetIndices()[0] + 1;
          if (tt.getCaps().drawBuffersExtension && bt > jt) throw new Error(`GeometryBufferRenderer: ${bt} color attachments were requested, but this engine supports at most ${jt}`)
        }
        this._enableObjectId = tt, tt || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(tt) {
        if (this._enableMeshBlendTag !== tt) {
          if (tt) {
            const tt = this._scene.HI();
            if (! function(tt) {
                return "NATIVE" !== tt.shaderPlatformName && (tt.isWebGPU || 2 === tt.WT)
              }(tt)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !tt.isWebGPU && !tt.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const jt = Math.min(tt.getCaps().maxDrawBuffers ?? 1, 8),
                bt = this._assignRenderTargetIndices()[0] + 1;
              if (tt.getCaps().drawBuffersExtension && bt > jt) throw new Error(`GeometryBufferRenderer: ${bt} color attachments were requested, but this engine supports at most ${jt}`)
            }
          }
          this._enableMeshBlendTag = tt, tt || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get xT() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        var qt;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Ft.d(0, 0, 0, 0), this._clearDepthColor = new Ft.d(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = tt, this._ratioOrDimensions = jt, this._useUbo = tt.HI().supportsUniformBuffers, this._depthFormat = bt, this._textureTypesAndFormats = dt || {}, this._initShaderSourceAsync(), qt = Pj, Gj || (Gj = !0, Object.defineProperty(xt.f.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(tt) {
            tt && tt.isSupported && (this._geometryBufferRenderer = tt)
          },
          enumerable: !0,
          configurable: !0
        }), xt.f.prototype.enableGeometryBufferRenderer = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            bt = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new qt(this, tt, jt, bt), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, xt.f.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, qt._SceneComponentInitialization = tt => {
          let jt = tt._getComponent(ej.e.NAME_GEOMETRYBUFFERRENDERER);
          jt || (jt = new Uj(tt), tt.cqt(jt))
        }), Pj._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.HI().isWebGPU && !Pj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([bt.e(656).then((() => bt(65227))), Promise.all([bt.e(655), bt.e(667)]).then((() => bt(65232)))])) : await Promise.all([bt.e(639).then((() => bt(65236))), bt.e(638).then((() => bt(65240)))]), this._shadersLoaded = !0
      }
      isReady(tt, jt) {
        if (!this._shadersLoaded) return !1;
        const bt = tt.UI();
        if (bt && bt.disableDepthWrite) return !1;
        if (function(tt) {
            return tt._isGaussianSplatting || "GaussianSplattingMesh" === (jt = tt.getClassName()) || "GaussianSplattingStream" === jt;
            var jt
          }(tt.getMesh())) return !1;
        const dt = [],
          qt = [Zt.m.PositionKind],
          Kt = tt.getMesh();
        Kt.isVerticesDataPresent(Zt.m.NormalKind) && (dt.push("#define HAS_NORMAL_ATTRIBUTE"), qt.push(Zt.m.NormalKind));
        let Wt = !1,
          Dt = !1;
        if (bt) {
          let tt = !1;
          if (bt.needAlphaTestingForMesh(Kt) && bt.getAlphaTestTexture() && (dt.push("#define ALPHATEST"), dt.push(`#define ALPHATEST_UV${bt.getAlphaTestTexture().coordinatesIndex+1}`), tt = !0), (bt.bumpTexture || bt.normalTexture || bt.geometryNormalTexture) && ft.c.BumpTextureEnabled) {
            const jt = bt.bumpTexture || bt.normalTexture || bt.geometryNormalTexture;
            dt.push("#define BUMP"), dt.push(`#define BUMP_UV${jt.coordinatesIndex+1}`), tt = !0
          }
          if (this._enableReflectivity) {
            let jt = !1;
            if ("PBRMetallicRoughnessMaterial" === bt.getClassName()) bt.metallicRoughnessTexture && (dt.push("#define ORMTEXTURE"), dt.push(`#define REFLECTIVITY_UV${bt.metallicRoughnessTexture.coordinatesIndex+1}`), dt.push("#define METALLICWORKFLOW"), tt = !0, jt = !0), null != bt.metallic && (dt.push("#define METALLIC"), dt.push("#define METALLICWORKFLOW"), jt = !0), null != bt.roughness && (dt.push("#define ROUGHNESS"), dt.push("#define METALLICWORKFLOW"), jt = !0), jt && (bt.baseTexture && (dt.push("#define ALBEDOTEXTURE"), dt.push(`#define ALBEDO_UV${bt.baseTexture.coordinatesIndex+1}`), bt.baseTexture.gammaSpace && dt.push("#define GAMMAALBEDO"), tt = !0), bt.baseColor && dt.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === bt.getClassName()) bt.specularGlossinessTexture ? (dt.push("#define SPECULARGLOSSINESSTEXTURE"), dt.push(`#define REFLECTIVITY_UV${bt.specularGlossinessTexture.coordinatesIndex+1}`), tt = !0, bt.specularGlossinessTexture.gammaSpace && dt.push("#define GAMMAREFLECTIVITYTEXTURE")) : bt.specularColor && dt.push("#define REFLECTIVITYCOLOR"), null != bt.glossiness && dt.push("#define GLOSSINESS");
            else if ("PBRMaterial" === bt.getClassName()) bt.metallicTexture && (dt.push("#define ORMTEXTURE"), dt.push(`#define REFLECTIVITY_UV${bt.metallicTexture.coordinatesIndex+1}`), dt.push("#define METALLICWORKFLOW"), tt = !0, jt = !0), null != bt.metallic && (dt.push("#define METALLIC"), dt.push("#define METALLICWORKFLOW"), jt = !0), null != bt.roughness && (dt.push("#define ROUGHNESS"), dt.push("#define METALLICWORKFLOW"), jt = !0), jt ? (bt.albedoTexture && (dt.push("#define ALBEDOTEXTURE"), dt.push(`#define ALBEDO_UV${bt.albedoTexture.coordinatesIndex+1}`), bt.albedoTexture.gammaSpace && dt.push("#define GAMMAALBEDO"), tt = !0), bt.albedoColor && dt.push("#define ALBEDOCOLOR")) : (bt.reflectivityTexture ? (dt.push("#define SPECULARGLOSSINESSTEXTURE"), dt.push(`#define REFLECTIVITY_UV${bt.reflectivityTexture.coordinatesIndex+1}`), bt.reflectivityTexture.gammaSpace && dt.push("#define GAMMAREFLECTIVITYTEXTURE"), tt = !0) : bt.reflectivityColor && dt.push("#define REFLECTIVITYCOLOR"), null != bt.microSurface && dt.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === bt.getClassName()) bt.specularTexture && (dt.push("#define REFLECTIVITYTEXTURE"), dt.push(`#define REFLECTIVITY_UV${bt.specularTexture.coordinatesIndex+1}`), bt.specularTexture.gammaSpace && dt.push("#define GAMMAREFLECTIVITYTEXTURE"), tt = !0), bt.specularColor && dt.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === bt.getClassName()) {
              const jt = bt;
              dt.push("#define METALLIC"), dt.push("#define ROUGHNESS"), jt._useRoughnessFromMetallicTextureGreen && jt.baseMetalnessTexture ? (dt.push("#define ORMTEXTURE"), dt.push(`#define REFLECTIVITY_UV${jt.baseMetalnessTexture.coordinatesIndex+1}`), tt = !0) : jt.baseMetalnessTexture ? (dt.push("#define METALLIC_TEXTURE"), dt.push(`#define METALLIC_UV${jt.baseMetalnessTexture.coordinatesIndex+1}`), tt = !0) : jt.specularRoughnessTexture && (dt.push("#define ROUGHNESS_TEXTURE"), dt.push(`#define ROUGHNESS_UV${jt.specularRoughnessTexture.coordinatesIndex+1}`), tt = !0), jt.baseColorTexture && (dt.push("#define ALBEDOTEXTURE"), dt.push(`#define ALBEDO_UV${jt.baseColorTexture.coordinatesIndex+1}`), jt.baseColorTexture.gammaSpace && dt.push("#define GAMMAALBEDO"), tt = !0), jt.baseColor && dt.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (dt.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === bt.getClassName())) {
            const jt = bt;
            jt.subsurfaceWeight > 0 && jt.subsurfaceWeightTexture && (dt.push("#define SUBSURFACE_WEIGHT"), dt.push(`#define SUBSURFACEWEIGHT_UV${jt.subsurfaceWeightTexture.coordinatesIndex+1}`), tt = !0), jt.transmissionWeight > 0 && jt.transmissionWeightTexture && (dt.push("#define TRANSMISSION_WEIGHT"), dt.push(`#define TRANSMISSIONWEIGHT_UV${jt.transmissionWeightTexture.coordinatesIndex+1}`), tt = !0)
          }
          tt && (dt.push("#define NEED_UV"), Kt.isVerticesDataPresent(Zt.m.UVKind) && (qt.push(Zt.m.UVKind), dt.push("#define UV1"), Wt = !0), Kt.isVerticesDataPresent(Zt.m.UV2Kind) && (qt.push(Zt.m.UV2Kind), dt.push("#define UV2"), Dt = !0))
        }
        if (this._enableDepth && (dt.push("#define DEPTH"), dt.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (dt.push("#define NORMAL"), dt.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (dt.push("#define POSITION"), dt.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (dt.push("#define VELOCITY"), dt.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Kt) && dt.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (dt.push("#define VELOCITY_LINEAR"), dt.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Kt) && dt.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (dt.push("#define REFLECTIVITY"), dt.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (dt.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), dt.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          dt.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), dt.push("#define IRRADIANCE");
          const tt = this._scene;
          if (tt.environmentTexture) {
            const jt = {};
            let qt = !1,
              Kt = 0;
            "OpenPBRMaterial" !== bt.getClassName() && "StandardMaterial" !== bt.getClassName() && "PBRMetallicRoughnessMaterial" !== bt.getClassName() && "PBRSpecularGlossinessMaterial" !== bt.getClassName() && "PBRMaterial" !== bt.getClassName() || (qt = !!bt.realtimeFiltering, Kt = bt.realtimeFilteringQuality || 0), (0, At.P)(tt, tt.environmentTexture, jt, qt, Kt, !0);
            for (const tt in jt) jt[tt] && dt.push("#define " + tt);
            jt.USEIRRADIANCEMAP || dt.push("#define SPHERICAL_HARMONICS");
            const Wt = tt.postProcessRenderPipelineManager.supportedPipelines.find((tt => "IBLShadowsRenderPipeline" === tt.getClassName()));
            if (Wt) {
              const tt = Wt;
              tt._getAccumulatedTexture() && (dt.push("#define IBL_SHADOW_TEXTURE"), tt.coloredShadows && dt.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (dt.push("#define OBJECT_ID"), dt.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (dt.push("#define MESH_BLEND_TAG"), dt.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && dt.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && dt.push("#define ENCODE_NORMAL"), Kt.useBones && Kt.computeBonesUsingShaders && Kt.skeleton ? (qt.push(Zt.m.MatricesIndicesKind), qt.push(Zt.m.MatricesWeightsKind), Kt.numBoneInfluencers > 4 && (qt.push(Zt.m.MatricesIndicesExtraKind), qt.push(Zt.m.MatricesWeightsExtraKind)), dt.push("#define NUM_BONE_INFLUENCERS " + Kt.numBoneInfluencers), dt.push("#define BONETEXTURE " + Kt.skeleton.isUsingTextureForMatrices), dt.push("#define BonesPerMesh " + (Kt.skeleton.bones.length + 1))) : (dt.push("#define NUM_BONE_INFLUENCERS 0"), dt.push("#define BONETEXTURE false"), dt.push("#define BonesPerMesh 0"));
        const Qt = Kt.morphTargetManager ? (0, At.J)(Kt.morphTargetManager, dt, qt, Kt, !0, !0, !1, Wt, Dt, !1) : 0;
        jt && (dt.push("#define INSTANCES"), (0, At.ib)(qt, this._enableVelocity || this._enableVelocityLinear), tt.getRenderingMesh().hasThinInstances && dt.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? dt.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : dt.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, Jj.o)(bt, this._scene, dt);
        const Ct = this._scene.HI(),
          Jt = tt._getDrawWrapper(void 0, !0),
          Vt = Jt.defines,
          pt = dt.join("\n");
        return Vt !== pt && Jt.setEffect(Ct.createEffect("geometry", {
          attributes: qt,
          uniformsNames: Zj,
          samplers: hj,
          defines: pt,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: Qt
          },
          shaderLanguage: this.shaderLanguage
        }, Ct), pt), Jt.effect.isReady()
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
          this._scene.HI().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.xT.HI()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.xT.HI().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const tt = [],
          jt = [];
        let bt = 0;
        return this._enableDepth && (this._depthIndex = bt, bt++, tt.push("gBuffer_Depth"), jt.push(this._textureTypesAndFormats[Pj.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = bt, bt++, tt.push("gBuffer_Normal"), jt.push(this._textureTypesAndFormats[Pj.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = bt, bt++, tt.push("gBuffer_Position"), jt.push(this._textureTypesAndFormats[Pj.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = bt, bt++, tt.push("gBuffer_Velocity"), jt.push(this._textureTypesAndFormats[Pj.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = bt, bt++, tt.push("gBuffer_VelocityLinear"), jt.push(this._textureTypesAndFormats[Pj.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = bt, bt++, tt.push("gBuffer_Reflectivity"), jt.push(this._textureTypesAndFormats[Pj.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = bt, bt++, tt.push("gBuffer_ScreenspaceDepth"), jt.push(this._textureTypesAndFormats[Pj.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = bt, bt++, tt.push("gBuffer_Irradiance"), jt.push(this._textureTypesAndFormats[Pj.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = bt, bt++, tt.push("gBuffer_ObjectId"), jt.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = bt, bt++, tt.push("gBuffer_MeshBlendTag"), jt.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [bt, tt, jt]
      }
      _createRenderTargets() {
        const tt = this._scene.HI(),
          [jt, bt, dt] = this._assignRenderTargetIndices(),
          qt = Math.min(tt.getCaps().maxDrawBuffers ?? 1, 8);
        if (tt.getCaps().drawBuffersExtension && jt > qt) throw new Error(`GeometryBufferRenderer: ${jt} color attachments were requested, but this engine supports at most ${qt}`);
        let Wt = 0;
        tt._caps.textureFloat && tt._caps.textureFloatLinearFiltering ? Wt = 1 : tt._caps.textureHalfFloat && tt._caps.textureHalfFloatLinearFiltering && (Wt = 2);
        const Dt = this._getRenderTargetDimensions(),
          Qt = [],
          Ct = [],
          Jt = [];
        for (const Kt of dt) Kt ? (Qt.push(Kt.textureType), Ct.push(Kt.textureFormat), Jt.push(Kt.samplingMode ?? 2)) : (Qt.push(Wt), Ct.push(5), Jt.push(2));
        if (this._normalsAreUnsigned = 11 === Qt[Pj.NORMAL_TEXTURE_TYPE] || 13 === Qt[Pj.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new mj("gBuffer", Dt, jt, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: Qt,
            formats: Ct,
            samplingModes: Jt,
            depthTextureFormat: this._depthFormat
          }, bt.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = Ht.g.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = Ht.g.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Vt = [!0],
          pt = [!1],
          It = [!0];
        for (let Kt = 1; Kt < jt; ++Kt) Vt.push(!0), It.push(!1), pt.push(!0);
        const Tt = tt.buildTextureLayout(Vt),
          nt = tt.buildTextureLayout(pt),
          ot = tt.buildTextureLayout(It);
        this._multiRenderTarget.onClearObservable.add((tt => {
          const jt = this.useSpecificClearForDepthTexture ? nt : Tt;
          tt.clearAttachments(this._clearColor, jt, !0, !0, !0), this.useSpecificClearForDepthTexture && tt.clearAttachments(this._clearDepthColor, ot, !0, !1, !1), tt.bindAttachments(Tt)
        })), this._resizeObserver = tt.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const rt = tt => {
          const jt = tt.getRenderingMesh(),
            bt = tt.getEffectiveMesh(),
            dt = this._scene,
            qt = dt.HI(),
            Wt = tt.UI();
          if (!Wt) return;
          if (bt._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[bt.uniqueId] && (this._previousTransformationMatrices[bt.uniqueId] = {
              OJ: ht.c.Identity(),
              viewProjection: dt.getTransformMatrix()
            }, jt.skeleton)) {
            const tt = jt.skeleton.getTransformMatrices(jt);
            this._previousBonesTransformationMatrices[jt.uniqueId] = this._copyBonesTransformationMatrices(tt, new Float32Array(tt.length))
          }
          const Dt = jt._getInstancesRenderList(tt._id, !!tt.getReplacementMesh());
          if (Dt.mustReturn) return;
          const Qt = qt.getCaps().instancedArrays && (null !== Dt.visibleInstances[tt._id] || jt.hasThinInstances),
            Ct = bt.getWorldMatrix();
          if (this.isReady(tt, Qt)) {
            const Jt = tt._getDrawWrapper();
            if (!Jt) return;
            const Vt = Jt.effect;
            let pt;
            qt.enableEffect(Jt), Qt || jt._bind(tt, Vt, Wt.fillMode), this._useUbo ? ((0, At.w)(Vt, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Vt.setMatrix("viewProjection", dt.getTransformMatrix()), Vt.setMatrix("view", dt.getViewMatrix()), this._scene.bindEyePosition(Vt, "vEyePosition"));
            if (jt._instanceDataStorage.isFrozen || !Wt.backFaceCulling && null === Wt.sideOrientation) pt = jt._effectiveSideOrientation;
            else {
              const tt = bt._getWorldMatrixDeterminant();
              pt = Wt._getEffectiveOrientation(jt), tt < 0 && (pt = pt === Kt.e.ClockWiseSideOrientation ? Kt.e.CounterClockWiseSideOrientation : Kt.e.ClockWiseSideOrientation)
            }
            if (Wt._preBind(Jt, pt), Wt.needAlphaTestingForMesh(bt)) {
              const tt = Wt.getAlphaTestTexture();
              tt && (Vt.setTexture("diffuseSampler", tt), Vt.setMatrix("diffuseMatrix", tt.getTextureMatrix()), Vt.setFloat("alphaCutOff", Wt.alphaCutOff ?? .4))
            }
            if ((Wt.bumpTexture || Wt.normalTexture || Wt.geometryNormalTexture) && dt.HI().getCaps().standardDerivatives && ft.c.BumpTextureEnabled) {
              const tt = Wt.bumpTexture || Wt.normalTexture || Wt.geometryNormalTexture;
              Vt.setFloat3("vBumpInfos", tt.coordinatesIndex, 1 / tt.level, Wt.parallaxScaleBias), Vt.setMatrix("bumpMatrix", tt.getTextureMatrix()), Vt.setTexture("bumpSampler", tt), Vt.setFloat2("vTangentSpaceParams", Wt.invertNormalMapX ? -1 : 1, Wt.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Wt.getClassName()) null !== Wt.metallicRoughnessTexture && (Vt.setTexture("reflectivitySampler", Wt.metallicRoughnessTexture), Vt.setMatrix("reflectivityMatrix", Wt.metallicRoughnessTexture.getTextureMatrix())), null !== Wt.metallic && Vt.setFloat("metallic", Wt.metallic), null !== Wt.roughness && Vt.setFloat("glossiness", 1 - Wt.roughness), null !== Wt.baseTexture && (Vt.setTexture("albedoSampler", Wt.baseTexture), Vt.setMatrix("albedoMatrix", Wt.baseTexture.getTextureMatrix())), null !== Wt.baseColor && Vt.setColor3("albedoColor", Wt.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Wt.getClassName()) null !== Wt.specularGlossinessTexture ? (Vt.setTexture("reflectivitySampler", Wt.specularGlossinessTexture), Vt.setMatrix("reflectivityMatrix", Wt.specularGlossinessTexture.getTextureMatrix())) : null !== Wt.specularColor && Vt.setColor3("reflectivityColor", Wt.specularColor), null !== Wt.glossiness && Vt.setFloat("glossiness", Wt.glossiness);
            else if ("PBRMaterial" === Wt.getClassName()) null !== Wt.metallicTexture && (Vt.setTexture("reflectivitySampler", Wt.metallicTexture), Vt.setMatrix("reflectivityMatrix", Wt.metallicTexture.getTextureMatrix())), null !== Wt.metallic && Vt.setFloat("metallic", Wt.metallic), null !== Wt.roughness && Vt.setFloat("glossiness", 1 - Wt.roughness), null !== Wt.roughness || null !== Wt.metallic || null !== Wt.metallicTexture ? (null !== Wt.albedoTexture && (Vt.setTexture("albedoSampler", Wt.albedoTexture), Vt.setMatrix("albedoMatrix", Wt.albedoTexture.getTextureMatrix())), null !== Wt.albedoColor && Vt.setColor3("albedoColor", Wt.albedoColor)) : (null !== Wt.reflectivityTexture ? (Vt.setTexture("reflectivitySampler", Wt.reflectivityTexture), Vt.setMatrix("reflectivityMatrix", Wt.reflectivityTexture.getTextureMatrix())) : null !== Wt.reflectivityColor && Vt.setColor3("reflectivityColor", Wt.reflectivityColor), null !== Wt.microSurface && Vt.setFloat("glossiness", Wt.microSurface));
            else if ("StandardMaterial" === Wt.getClassName()) null !== Wt.specularTexture && (Vt.setTexture("reflectivitySampler", Wt.specularTexture), Vt.setMatrix("reflectivityMatrix", Wt.specularTexture.getTextureMatrix())), null !== Wt.specularColor && Vt.setColor3("reflectivityColor", Wt.specularColor);
            else if ("OpenPBRMaterial" === Wt.getClassName()) {
              const tt = Wt;
              tt._useRoughnessFromMetallicTextureGreen && tt.baseMetalnessTexture ? (Vt.setTexture("reflectivitySampler", tt.baseMetalnessTexture), Vt.setMatrix("reflectivityMatrix", tt.baseMetalnessTexture.getTextureMatrix())) : tt.baseMetalnessTexture ? (Vt.setTexture("metallicSampler", tt.baseMetalnessTexture), Vt.setMatrix("metallicMatrix", tt.baseMetalnessTexture.getTextureMatrix())) : tt.specularRoughnessTexture && (Vt.setTexture("roughnessSampler", tt.specularRoughnessTexture), Vt.setMatrix("roughnessMatrix", tt.specularRoughnessTexture.getTextureMatrix())), Vt.setFloat("metallic", tt.baseMetalness), Vt.setFloat("glossiness", 1 - tt.specularRoughness), null !== tt.baseColorTexture && (Vt.setTexture("albedoSampler", tt.baseColorTexture), Vt.setMatrix("albedoMatrix", tt.baseColorTexture.getTextureMatrix())), null !== tt.baseColor && Vt.setColor3("albedoColor", tt.baseColor)
            }
            if (this._enableIrradiance && dt.environmentTexture) {
              const tt = dt.environmentTexture,
                jt = dt.postProcessRenderPipelineManager.supportedPipelines.find((tt => "IBLShadowsRenderPipeline" === tt.getClassName()));
              if (jt) {
                const tt = jt._getAccumulatedTexture();
                tt && (Vt.setTexture("iblShadowSampler", tt), Vt.setFloat2("shadowTextureSize", tt.getSize().width, tt.getSize().height))
              }
              if (Vt.setMatrix("reflectionMatrix", tt.getReflectionTextureMatrix()), Vt.setFloat2("vReflectionInfos", tt.level * dt.iblIntensity, 0), Vt.setTexture("reflectionSampler", tt), tt.irradianceTexture && (Vt.setTexture("irradianceSampler", tt.irradianceTexture), tt.irradianceTexture._dominantDirection && Vt.setVector3("vReflectionDominantDirection", tt.irradianceTexture._dominantDirection)), tt.sphericalPolynomial) {
                const jt = tt.sphericalPolynomial;
                if (jt.preScaledHarmonics) {
                  const tt = jt.preScaledHarmonics;
                  Vt.setVector3("vSphericalL00", tt.l00), Vt.setVector3("vSphericalL1_1", tt.l1_1), Vt.setVector3("vSphericalL10", tt.l10), Vt.setVector3("vSphericalL11", tt.l11), Vt.setVector3("vSphericalL2_2", tt.l2_2), Vt.setVector3("vSphericalL2_1", tt.l2_1), Vt.setVector3("vSphericalL20", tt.l20), Vt.setVector3("vSphericalL21", tt.l21), Vt.setVector3("vSphericalL22", tt.l22)
                } else Vt.setFloat3("vSphericalX", jt.x.x, jt.x.y, jt.x.z), Vt.setFloat3("vSphericalY", jt.y.x, jt.y.y, jt.y.z), Vt.setFloat3("vSphericalZ", jt.z.x, jt.z.y, jt.z.z), Vt.setFloat3("vSphericalXX_ZZ", jt.xx.x - jt.zz.x, jt.xx.y - jt.zz.y, jt.xx.z - jt.zz.z), Vt.setFloat3("vSphericalYY_ZZ", jt.yy.x - jt.zz.x, jt.yy.y - jt.zz.y, jt.yy.z - jt.zz.z), Vt.setFloat3("vSphericalZZ", jt.zz.x, jt.zz.y, jt.zz.z), Vt.setFloat3("vSphericalXY", jt.xy.x, jt.xy.y, jt.xy.z), Vt.setFloat3("vSphericalYZ", jt.yz.x, jt.yz.y, jt.yz.z), Vt.setFloat3("vSphericalZX", jt.zx.x, jt.zx.y, jt.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Wt.getClassName()) {
                const tt = Wt;
                Vt.setFloat("vSubsurfaceWeight", tt.subsurfaceWeight), tt.subsurfaceWeightTexture && (Vt.setTexture("subsurfaceWeightSampler", tt.subsurfaceWeightTexture), Vt.setMatrix("subsurfaceWeightMatrix", tt.subsurfaceWeightTexture.getTextureMatrix())), Vt.setFloat("vTransmissionWeight", tt.transmissionWeight), tt.transmissionWeightTexture && (Vt.setTexture("transmissionWeightSampler", tt.transmissionWeightTexture), Vt.setMatrix("transmissionWeightMatrix", tt.transmissionWeightTexture.getTextureMatrix())), Vt.setFloat("vTransmissionScatterAnisotropy", tt.transmissionScatterAnisotropy), Vt.setFloat("vSubsurfaceScatterAnisotropy", tt.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, Jj.g)(Vt, Wt, this._scene), jt.useBones && jt.computeBonesUsingShaders && jt.skeleton) {
              const tt = jt.skeleton;
              if (tt.isUsingTextureForMatrices && Vt.getUniformIndex("boneTextureInfo") > -1) {
                const bt = tt.getTransformMatrixTexture(jt);
                Vt.setTexture("boneSampler", bt), Vt.setFloat2("boneTextureInfo", tt._textureWidth, tt._textureHeight)
              } else Vt.setMatrices("mBones", jt.skeleton.getTransformMatrices(jt));
              (this._enableVelocity || this._enableVelocityLinear) && Vt.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[jt.uniqueId])
            }
            if ((0, At.u)(jt, Vt), jt.morphTargetManager && jt.morphTargetManager.isUsingTextureForTargets && jt.morphTargetManager._bind(Vt), (this._enableVelocity || this._enableVelocityLinear) && (Vt.setMatrix("previousWorld", this._previousTransformationMatrices[bt.uniqueId].OJ), Vt.setMatrix("previousViewProjection", this._previousTransformationMatrices[bt.uniqueId].viewProjection)), this._enableObjectId) {
              let tt = jt.uniqueId;
              if (this.objectIdProvider) tt = (0, Ij.m)(jt, this.objectIdProvider);
              else if (tt > 16777215) throw new Error(`Invalid geometry object ID ${tt} for mesh "${jt.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Vt.setFloat("objectId", tt)
            }
            if (this._enableMeshBlendTag) {
              const tt = this.meshBlendTagProvider ? (0, Ij.i)(jt, this.meshBlendTagProvider) : jt.meshBlendingTag;
              Vt.setInt("meshBlendTag", tt)
            }
            Qt && jt.hasThinInstances && Vt.setMatrix("world", Ct), jt._processRendering(bt, tt, Vt, Wt.fillMode, Dt, Qt, ((tt, jt) => {
              tt || Vt.setMatrix("world", jt)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[bt.uniqueId].OJ = Ct.clone(), this._previousTransformationMatrices[bt.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), jt.skeleton && this._copyBonesTransformationMatrices(jt.skeleton.getTransformMatrices(jt), this._previousBonesTransformationMatrices[bt.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (jt, bt, dt) => {
          if ((dt || 0 === bt) && jt.kN)
            for (let qt = 0; qt < jt.kN.length; ++qt) {
              const bt = jt.kN[qt],
                dt = bt.UI(),
                Kt = bt.getRenderingMesh();
              if (!dt) continue;
              const Wt = Kt._getInstancesRenderList(bt._id, !!bt.getReplacementMesh()),
                Dt = tt.getCaps().instancedArrays && (null !== Wt.visibleInstances[bt._id] || Kt.hasThinInstances);
              if (!this.isReady(bt, Dt)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (jt, bt, dt, qt) => {
          let Kt;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.HI().bindAttachments(this._attachmentsFromPrePass)
          }
          if (qt.length) {
            for (tt.setColorWrite(!1), Kt = 0; Kt < qt.length; Kt++) rt(qt.data[Kt]);
            tt.setColorWrite(!0)
          }
          for (Kt = 0; Kt < jt.length; Kt++) rt(jt.data[Kt]);
          for (tt.setDepthWrite(!1), Kt = 0; Kt < bt.length; Kt++) rt(bt.data[Kt]);
          if (this.renderTransparentMeshes)
            for (Kt = 0; Kt < dt.length; Kt++) rt(dt.data[Kt]);
          tt.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const tt = this._scene.HI();
        return {
          width: Math.max(1, Math.floor(tt.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(tt.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(tt, jt) {
        for (let bt = 0; bt < tt.length; bt++) jt[bt] = tt[bt];
        return jt
      }
    }
    Pj.ForceGLSL = !1, Pj.DEPTH_TEXTURE_TYPE = 0, Pj.NORMAL_TEXTURE_TYPE = 1, Pj.POSITION_TEXTURE_TYPE = 2, Pj.VELOCITY_TEXTURE_TYPE = 3, Pj.REFLECTIVITY_TEXTURE_TYPE = 4, Pj.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Pj.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Pj.IRRADIANCE_TEXTURE_TYPE = 7, Pj.OBJECT_ID_TEXTURE_TYPE = 8, Pj.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Pj._SceneComponentInitialization = tt => {
      throw (0, rj.m)("GeometryBufferRendererSceneComponent")
    };
    var uj = bt(38591);
    const gj = {
      effect: null,
      subMesh: null
    };

    function Xj(tt) {
      if ("number" === typeof tt) return 1;
      if (tt instanceof ht.n) return 2;
      if (tt instanceof ht.o || tt instanceof Ft.b) return 3;
      if (tt instanceof ht.s || tt instanceof Ft.d) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class Ej {
      populateVectorFromLinkedProperties(tt) {
        const jt = Xj(tt);
        for (const bt in this.linkedProperties) {
          const tt = this.linkedProperties[bt],
            dt = tt.numComponents;
          if (jt < dt || tt.targetUniformComponentOffset > jt - dt) return void(1 == dt ? St.d.Error(`Float property ${tt.name} has an offset that is too large.`) : St.d.Error(`Vector${dt} property ${tt.name} won't fit in Vector${jt} or has an offset that is too large.`));
          "number" === typeof tt.value ? Ej._tmpArray[tt.targetUniformComponentOffset] = tt.value : tt.value.toArray(Ej._tmpArray, tt.targetUniformComponentOffset)
        }
        tt.wC(Ej._tmpArray)
      }
      constructor(tt, jt) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = tt, this.numComponents = jt
      }
    }
    Ej._tmpArray = [0, 0, 0, 0];
    class Fj {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = tt, this.targetUniformName = bt, this.defaultValue = jt, this.value = jt, this.targetUniformComponentNum = dt, this.targetUniformComponentOffset = qt, this.requiredDefine = Kt
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : Xj(this.defaultValue)
      }
    }
    class yj {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(tt, jt, bt) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = tt, this.samplerPrefix = jt, this.textureDefine = bt
      }
    }
    class Lj extends((0, nj.b)((0, Tj.d)(Pt.d))) {}
    class kj extends(function(tt) {
      return class extends tt {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(Lj)) {}
    class fj extends((0, yt.e)(kj)) {
      constructor(tt) {
        super(tt), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class wj extends((0, oj.d)(kt.c)) {}
    let Aj = (() => {
        var tt, jt, dt, qt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, ct, st, mt, et, xt, Pt, ut, gt, Xt, yt, kt, tj, jj, bj, dj, qj, Kj, Wj, Dj, aj, Qj, Cj, Tj, nj, oj, rj, ij, Rj, zj, lj, Bj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, uj, Xj, Lj, kj, Aj, tb, jb, bb, db, qb, Kb, Wb, Db, ab, Qb, Cb, Jb, Vb, pb, Ib, Tb, nb, ob, rb, ib, Rb, zb, lb, Bb, Yb, Nb, vb, Ob, Sb, Mb;
        let Hb, cb, sb, mb, eb, Ub, Gb, xb, hb, Zb, Pb, ub, gb, Xb, Eb, Fb, yb, Lb, kb, fb, wb, Ab, td, jd, bd, dd, qd, Kd, Wd, Dd, Qd, Cd, Jd, Vd, pd, Id, Td, nd, od, rd, Rd, zd, ld, Bd, Yd, Nd, vd, Od, Sd, Md, Hd, cd, sd, md, ed, Ud, Gd, xd, hd, Zd, Pd, ud, gd, Xd, Ed, Fd, yd, Ld, kd, fd, wd, Ad, tq, jq, bq, dq, qq, Kq, Wq, Dq, aq, Qq, Cq, Jq, Vq, pq, Iq, Tq, nq, oq, rq, iq, Rq, zq, lq, Bq, Yq, Nq, vq, Oq, Sq, Mq, Hq, cq, sq, mq = wj,
          eq = [],
          Uq = [],
          Gq = [],
          xq = [],
          hq = [],
          Zq = [],
          Pq = [],
          uq = [],
          gq = [],
          Xq = [],
          Eq = [],
          Fq = [],
          yq = [],
          Lq = [],
          kq = [],
          fq = [],
          wq = [],
          Aq = [],
          tK = [],
          jK = [],
          bK = [],
          dK = [],
          qK = [],
          KK = [],
          WK = [],
          DK = [],
          aK = [],
          QK = [],
          CK = [],
          JK = [],
          VK = [],
          pK = [],
          IK = [],
          TK = [],
          nK = [],
          oK = [],
          rK = [],
          iK = [],
          RK = [],
          zK = [],
          lK = [],
          BK = [],
          YK = [],
          NK = [],
          vK = [],
          OK = [],
          SK = [],
          MK = [],
          HK = [],
          cK = [],
          sK = [],
          mK = [],
          eK = [],
          UK = [],
          GK = [],
          xK = [],
          hK = [],
          ZK = [],
          PK = [],
          uK = [],
          gK = [],
          XK = [],
          EK = [],
          FK = [],
          yK = [],
          LK = [],
          kK = [],
          fK = [],
          wK = [],
          AK = [],
          tW = [],
          jW = [],
          bW = [],
          dW = [],
          qW = [],
          KW = [],
          WW = [],
          DW = [],
          aW = [],
          QW = [],
          CW = [],
          JW = [],
          VW = [],
          pW = [],
          IW = [],
          TW = [],
          nW = [],
          oW = [],
          rW = [],
          iW = [],
          RW = [],
          zW = [],
          lW = [],
          BW = [],
          YW = [],
          NW = [],
          vW = [],
          OW = [],
          SW = [],
          MW = [],
          HW = [],
          cW = [],
          sW = [],
          mW = [],
          eW = [],
          UW = [],
          GW = [],
          xW = [],
          hW = [],
          ZW = [],
          PW = [],
          uW = [],
          gW = [],
          XW = [],
          EW = [],
          FW = [],
          yW = [],
          LW = [],
          kW = [],
          fW = [],
          wW = [],
          AW = [],
          tD = [],
          jD = [],
          bD = [],
          dD = [],
          qD = [],
          KD = [],
          WD = [],
          DD = [],
          aD = [],
          QD = [],
          CD = [],
          JD = [],
          VD = [],
          pD = [],
          ID = [],
          TD = [],
          nD = [],
          oD = [],
          rD = [],
          iD = [],
          RD = [],
          zD = [],
          lD = [],
          BD = [],
          YD = [],
          ND = [],
          vD = [],
          OD = [],
          SD = [],
          MD = [],
          HD = [],
          cD = [],
          sD = [],
          mD = [],
          eD = [],
          UD = [],
          GD = [],
          xD = [],
          hD = [],
          ZD = [],
          PD = [],
          uD = [],
          gD = [],
          XD = [],
          ED = [],
          FD = [],
          yD = [],
          LD = [],
          kD = [],
          fD = [],
          wD = [],
          AD = [],
          ta = [],
          ja = [],
          ba = [],
          da = [],
          qa = [],
          Ka = [],
          Wa = [],
          Da = [],
          aa = [],
          Qa = [],
          Ca = [],
          Ja = [],
          Va = [],
          pa = [],
          Ia = [],
          Ta = [],
          na = [],
          oa = [],
          ra = [],
          ia = [],
          Ra = [],
          za = [],
          la = [],
          Ba = [],
          Ya = [],
          Na = [],
          va = [],
          Oa = [],
          Sa = [],
          Ma = [],
          Ha = [];
        return tt = class extends mq {
          get baseWeight() {
            return (0, vt.c)(this, jt, "f")
          }
          set baseWeight(tt) {
            (0, vt.e)(this, jt, tt, "f")
          }
          get baseWeightTexture() {
            return (0, vt.c)(this, dt, "f")
          }
          set baseWeightTexture(tt) {
            (0, vt.e)(this, dt, tt, "f")
          }
          get baseColor() {
            return (0, vt.c)(this, qt, "f")
          }
          set baseColor(tt) {
            (0, vt.e)(this, qt, tt, "f")
          }
          get baseColorTexture() {
            return (0, vt.c)(this, Wt, "f")
          }
          set baseColorTexture(tt) {
            (0, vt.e)(this, Wt, tt, "f")
          }
          get baseDiffuseRoughness() {
            return (0, vt.c)(this, Dt, "f")
          }
          set baseDiffuseRoughness(tt) {
            (0, vt.e)(this, Dt, tt, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, vt.c)(this, Qt, "f")
          }
          set baseDiffuseRoughnessTexture(tt) {
            (0, vt.e)(this, Qt, tt, "f")
          }
          get baseMetalness() {
            return (0, vt.c)(this, Ct, "f")
          }
          set baseMetalness(tt) {
            (0, vt.e)(this, Ct, tt, "f")
          }
          get baseMetalnessTexture() {
            return (0, vt.c)(this, Jt, "f")
          }
          set baseMetalnessTexture(tt) {
            (0, vt.e)(this, Jt, tt, "f")
          }
          get specularWeight() {
            return (0, vt.c)(this, Vt, "f")
          }
          set specularWeight(tt) {
            (0, vt.e)(this, Vt, tt, "f")
          }
          get specularWeightTexture() {
            return (0, vt.c)(this, pt, "f")
          }
          set specularWeightTexture(tt) {
            (0, vt.e)(this, pt, tt, "f")
          }
          get specularColor() {
            return (0, vt.c)(this, It, "f")
          }
          set specularColor(tt) {
            (0, vt.e)(this, It, tt, "f")
          }
          get specularColorTexture() {
            return (0, vt.c)(this, Tt, "f")
          }
          set specularColorTexture(tt) {
            (0, vt.e)(this, Tt, tt, "f")
          }
          get specularRoughness() {
            return (0, vt.c)(this, nt, "f")
          }
          set specularRoughness(tt) {
            (0, vt.e)(this, nt, tt, "f")
          }
          get specularRoughnessTexture() {
            return (0, vt.c)(this, ot, "f")
          }
          set specularRoughnessTexture(tt) {
            (0, vt.e)(this, ot, tt, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, vt.c)(this, rt, "f")
          }
          set specularRoughnessAnisotropy(tt) {
            (0, vt.e)(this, rt, tt, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, vt.c)(this, it, "f")
          }
          set specularRoughnessAnisotropyTexture(tt) {
            (0, vt.e)(this, it, tt, "f")
          }
          get specularIor() {
            return (0, vt.c)(this, Rt, "f")
          }
          set specularIor(tt) {
            (0, vt.e)(this, Rt, tt, "f")
          }
          get transmissionWeight() {
            return (0, vt.c)(this, zt, "f")
          }
          set transmissionWeight(tt) {
            (0, vt.e)(this, zt, tt, "f")
          }
          get transmissionWeightTexture() {
            return (0, vt.c)(this, lt, "f")
          }
          set transmissionWeightTexture(tt) {
            (0, vt.e)(this, lt, tt, "f")
          }
          get transmissionColor() {
            return (0, vt.c)(this, Bt, "f")
          }
          set transmissionColor(tt) {
            (0, vt.e)(this, Bt, tt, "f")
          }
          get transmissionColorTexture() {
            return (0, vt.c)(this, Yt, "f")
          }
          set transmissionColorTexture(tt) {
            (0, vt.e)(this, Yt, tt, "f")
          }
          get transmissionDepth() {
            return (0, vt.c)(this, Nt, "f")
          }
          set transmissionDepth(tt) {
            (0, vt.e)(this, Nt, tt, "f")
          }
          get transmissionDepthTexture() {
            return (0, vt.c)(this, ct, "f")
          }
          set transmissionDepthTexture(tt) {
            (0, vt.e)(this, ct, tt, "f")
          }
          get transmissionScatter() {
            return (0, vt.c)(this, st, "f")
          }
          set transmissionScatter(tt) {
            (0, vt.e)(this, st, tt, "f")
          }
          get transmissionScatterTexture() {
            return (0, vt.c)(this, mt, "f")
          }
          set transmissionScatterTexture(tt) {
            (0, vt.e)(this, mt, tt, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, vt.c)(this, et, "f")
          }
          set transmissionScatterAnisotropy(tt) {
            (0, vt.e)(this, et, tt, "f")
          }
          get transmissionDispersionScale() {
            return (0, vt.c)(this, xt, "f")
          }
          set transmissionDispersionScale(tt) {
            (0, vt.e)(this, xt, tt, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, vt.c)(this, Pt, "f")
          }
          set transmissionDispersionScaleTexture(tt) {
            (0, vt.e)(this, Pt, tt, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, vt.c)(this, ut, "f")
          }
          set transmissionDispersionAbbeNumber(tt) {
            (0, vt.e)(this, ut, tt, "f")
          }
          get subsurfaceWeight() {
            return (0, vt.c)(this, gt, "f")
          }
          set subsurfaceWeight(tt) {
            (0, vt.e)(this, gt, tt, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, vt.c)(this, Xt, "f")
          }
          set subsurfaceWeightTexture(tt) {
            (0, vt.e)(this, Xt, tt, "f")
          }
          get subsurfaceColor() {
            return (0, vt.c)(this, yt, "f")
          }
          set subsurfaceColor(tt) {
            (0, vt.e)(this, yt, tt, "f")
          }
          get subsurfaceColorTexture() {
            return (0, vt.c)(this, kt, "f")
          }
          set subsurfaceColorTexture(tt) {
            (0, vt.e)(this, kt, tt, "f")
          }
          get subsurfaceRadius() {
            return (0, vt.c)(this, tj, "f")
          }
          set subsurfaceRadius(tt) {
            (0, vt.e)(this, tj, tt, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, vt.c)(this, jj, "f")
          }
          set subsurfaceRadiusScale(tt) {
            (0, vt.e)(this, jj, tt, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, vt.c)(this, bj, "f")
          }
          set subsurfaceRadiusScaleTexture(tt) {
            (0, vt.e)(this, bj, tt, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, vt.c)(this, dj, "f")
          }
          set subsurfaceScatterAnisotropy(tt) {
            (0, vt.e)(this, dj, tt, "f")
          }
          get coatWeight() {
            return (0, vt.c)(this, qj, "f")
          }
          set coatWeight(tt) {
            (0, vt.e)(this, qj, tt, "f")
          }
          get coatWeightTexture() {
            return (0, vt.c)(this, Kj, "f")
          }
          set coatWeightTexture(tt) {
            (0, vt.e)(this, Kj, tt, "f")
          }
          get coatColor() {
            return (0, vt.c)(this, Wj, "f")
          }
          set coatColor(tt) {
            (0, vt.e)(this, Wj, tt, "f")
          }
          get coatColorTexture() {
            return (0, vt.c)(this, Dj, "f")
          }
          set coatColorTexture(tt) {
            (0, vt.e)(this, Dj, tt, "f")
          }
          get coatRoughness() {
            return (0, vt.c)(this, aj, "f")
          }
          set coatRoughness(tt) {
            (0, vt.e)(this, aj, tt, "f")
          }
          get coatRoughnessTexture() {
            return (0, vt.c)(this, Qj, "f")
          }
          set coatRoughnessTexture(tt) {
            (0, vt.e)(this, Qj, tt, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, vt.c)(this, Cj, "f")
          }
          set coatRoughnessAnisotropy(tt) {
            (0, vt.e)(this, Cj, tt, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, vt.c)(this, Tj, "f")
          }
          set coatRoughnessAnisotropyTexture(tt) {
            (0, vt.e)(this, Tj, tt, "f")
          }
          get coatIor() {
            return (0, vt.c)(this, nj, "f")
          }
          set coatIor(tt) {
            (0, vt.e)(this, nj, tt, "f")
          }
          get coatDarkening() {
            return (0, vt.c)(this, oj, "f")
          }
          set coatDarkening(tt) {
            (0, vt.e)(this, oj, tt, "f")
          }
          get coatDarkeningTexture() {
            return (0, vt.c)(this, rj, "f")
          }
          set coatDarkeningTexture(tt) {
            (0, vt.e)(this, rj, tt, "f")
          }
          get fuzzWeight() {
            return (0, vt.c)(this, ij, "f")
          }
          set fuzzWeight(tt) {
            (0, vt.e)(this, ij, tt, "f")
          }
          get fuzzWeightTexture() {
            return (0, vt.c)(this, Rj, "f")
          }
          set fuzzWeightTexture(tt) {
            (0, vt.e)(this, Rj, tt, "f")
          }
          get fuzzColor() {
            return (0, vt.c)(this, zj, "f")
          }
          set fuzzColor(tt) {
            (0, vt.e)(this, zj, tt, "f")
          }
          get fuzzColorTexture() {
            return (0, vt.c)(this, lj, "f")
          }
          set fuzzColorTexture(tt) {
            (0, vt.e)(this, lj, tt, "f")
          }
          get fuzzRoughness() {
            return (0, vt.c)(this, Bj, "f")
          }
          set fuzzRoughness(tt) {
            (0, vt.e)(this, Bj, tt, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, vt.c)(this, vj, "f")
          }
          set fuzzRoughnessTexture(tt) {
            (0, vt.e)(this, vj, tt, "f")
          }
          get geometryThinWalled() {
            return (0, vt.c)(this, Oj, "f")
          }
          set geometryThinWalled(tt) {
            (0, vt.e)(this, Oj, tt, "f")
          }
          get geometryNormalTexture() {
            return (0, vt.c)(this, Sj, "f")
          }
          set geometryNormalTexture(tt) {
            (0, vt.e)(this, Sj, tt, "f")
          }
          get geometryTangent() {
            return (0, vt.c)(this, Mj, "f")
          }
          set geometryTangent(tt) {
            (0, vt.e)(this, Mj, tt, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(tt) {
            this.geometryTangent = new ht.n(Math.cos(tt), Math.sin(tt))
          }
          get geometryTangentTexture() {
            return (0, vt.c)(this, Hj, "f")
          }
          set geometryTangentTexture(tt) {
            (0, vt.e)(this, Hj, tt, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, vt.c)(this, cj, "f")
          }
          set geometryCoatNormalTexture(tt) {
            (0, vt.e)(this, cj, tt, "f")
          }
          get geometryCoatTangent() {
            return (0, vt.c)(this, sj, "f")
          }
          set geometryCoatTangent(tt) {
            (0, vt.e)(this, sj, tt, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(tt) {
            this.geometryCoatTangent = new ht.n(Math.cos(tt), Math.sin(tt))
          }
          get geometryCoatTangentTexture() {
            return (0, vt.c)(this, mj, "f")
          }
          set geometryCoatTangentTexture(tt) {
            (0, vt.e)(this, mj, tt, "f")
          }
          get geometryOpacity() {
            return (0, vt.c)(this, ej, "f")
          }
          set geometryOpacity(tt) {
            (0, vt.e)(this, ej, tt, "f")
          }
          get geometryOpacityTexture() {
            return (0, vt.c)(this, Uj, "f")
          }
          set geometryOpacityTexture(tt) {
            (0, vt.e)(this, Uj, tt, "f")
          }
          get geometryThickness() {
            return (0, vt.c)(this, Gj, "f")
          }
          set geometryThickness(tt) {
            (0, vt.e)(this, Gj, tt, "f")
          }
          get geometryThicknessTexture() {
            return (0, vt.c)(this, xj, "f")
          }
          set geometryThicknessTexture(tt) {
            (0, vt.e)(this, xj, tt, "f")
          }
          get emissionLuminance() {
            return (0, vt.c)(this, hj, "f")
          }
          set emissionLuminance(tt) {
            (0, vt.e)(this, hj, tt, "f")
          }
          get emissionColor() {
            return (0, vt.c)(this, Zj, "f")
          }
          set emissionColor(tt) {
            (0, vt.e)(this, Zj, tt, "f")
          }
          get emissionColorTexture() {
            return (0, vt.c)(this, uj, "f")
          }
          set emissionColorTexture(tt) {
            (0, vt.e)(this, uj, tt, "f")
          }
          get thinFilmWeight() {
            return (0, vt.c)(this, Xj, "f")
          }
          set thinFilmWeight(tt) {
            (0, vt.e)(this, Xj, tt, "f")
          }
          get thinFilmWeightTexture() {
            return (0, vt.c)(this, Lj, "f")
          }
          set thinFilmWeightTexture(tt) {
            (0, vt.e)(this, Lj, tt, "f")
          }
          get thinFilmThickness() {
            return (0, vt.c)(this, kj, "f")
          }
          set thinFilmThickness(tt) {
            (0, vt.e)(this, kj, tt, "f")
          }
          get thinFilmThicknessMin() {
            return (0, vt.c)(this, Aj, "f")
          }
          set thinFilmThicknessMin(tt) {
            (0, vt.e)(this, Aj, tt, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, vt.c)(this, tb, "f")
          }
          set thinFilmThicknessTexture(tt) {
            (0, vt.e)(this, tb, tt, "f")
          }
          get thinFilmIor() {
            return (0, vt.c)(this, jb, "f")
          }
          set thinFilmIor(tt) {
            (0, vt.e)(this, jb, tt, "f")
          }
          get ambientOcclusionTexture() {
            return (0, vt.c)(this, bb, "f")
          }
          set ambientOcclusionTexture(tt) {
            (0, vt.e)(this, bb, tt, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(tt) {
            this._sssQuality !== tt && (this._sssQuality = tt, this.idt(1))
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
            return (0, vt.c)(this, db, "f")
          }
          set directIntensity(tt) {
            (0, vt.e)(this, db, tt, "f")
          }
          get environmentIntensity() {
            return (0, vt.c)(this, qb, "f")
          }
          set environmentIntensity(tt) {
            (0, vt.e)(this, qb, tt, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, vt.c)(this, Kb, "f")
          }
          set useSpecularWeightFromTextureAlpha(tt) {
            (0, vt.e)(this, Kb, tt, "f")
          }
          get forceAlphaTest() {
            return (0, vt.c)(this, Wb, "f")
          }
          set forceAlphaTest(tt) {
            (0, vt.e)(this, Wb, tt, "f")
          }
          get alphaCutOff() {
            return (0, vt.c)(this, Db, "f")
          }
          set alphaCutOff(tt) {
            (0, vt.e)(this, Db, tt, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, vt.c)(this, ab, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(tt) {
            (0, vt.e)(this, ab, tt, "f")
          }
          get useAmbientInGrayScale() {
            return (0, vt.c)(this, Qb, "f")
          }
          set useAmbientInGrayScale(tt) {
            (0, vt.e)(this, Qb, tt, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Ft.b.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Kt.e.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(tt) {
            tt !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? Kt.e.LIGHTFALLOFF_PHYSICAL : Kt.e.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Kt.e.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(tt) {
            tt !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? Kt.e.LIGHTFALLOFF_GLTF : Kt.e.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, vt.c)(this, Cb, "f")
          }
          set useObjectSpaceNormalMap(tt) {
            (0, vt.e)(this, Cb, tt, "f")
          }
          get useParallax() {
            return (0, vt.c)(this, Jb, "f")
          }
          set useParallax(tt) {
            (0, vt.e)(this, Jb, tt, "f")
          }
          get useParallaxOcclusion() {
            return (0, vt.c)(this, Vb, "f")
          }
          set useParallaxOcclusion(tt) {
            (0, vt.e)(this, Vb, tt, "f")
          }
          get parallaxScaleBias() {
            return (0, vt.c)(this, pb, "f")
          }
          set parallaxScaleBias(tt) {
            (0, vt.e)(this, pb, tt, "f")
          }
          get disableLighting() {
            return (0, vt.c)(this, Ib, "f")
          }
          set disableLighting(tt) {
            (0, vt.e)(this, Ib, tt, "f")
          }
          get forceIrradianceInFragment() {
            return (0, vt.c)(this, Tb, "f")
          }
          set forceIrradianceInFragment(tt) {
            (0, vt.e)(this, Tb, tt, "f")
          }
          get maxSimultaneousLights() {
            return (0, vt.c)(this, nb, "f")
          }
          set maxSimultaneousLights(tt) {
            (0, vt.e)(this, nb, tt, "f")
          }
          get invertNormalMapX() {
            return (0, vt.c)(this, ob, "f")
          }
          set invertNormalMapX(tt) {
            (0, vt.e)(this, ob, tt, "f")
          }
          get invertNormalMapY() {
            return (0, vt.c)(this, rb, "f")
          }
          set invertNormalMapY(tt) {
            (0, vt.e)(this, rb, tt, "f")
          }
          get twoSidedLighting() {
            return (0, vt.c)(this, ib, "f")
          }
          set twoSidedLighting(tt) {
            (0, vt.e)(this, ib, tt, "f")
          }
          get useAlphaFresnel() {
            return (0, vt.c)(this, Rb, "f")
          }
          set useAlphaFresnel(tt) {
            (0, vt.e)(this, Rb, tt, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, vt.c)(this, zb, "f")
          }
          set useLinearAlphaFresnel(tt) {
            (0, vt.e)(this, zb, tt, "f")
          }
          get environmentBRDFTexture() {
            return (0, vt.c)(this, lb, "f")
          }
          set environmentBRDFTexture(tt) {
            (0, vt.e)(this, lb, tt, "f")
          }
          get forceNormalForward() {
            return (0, vt.c)(this, Bb, "f")
          }
          set forceNormalForward(tt) {
            (0, vt.e)(this, Bb, tt, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, vt.c)(this, Yb, "f")
          }
          set enableSpecularAntiAliasing(tt) {
            (0, vt.e)(this, Yb, tt, "f")
          }
          get useHorizonOcclusion() {
            return (0, vt.c)(this, Nb, "f")
          }
          set useHorizonOcclusion(tt) {
            (0, vt.e)(this, Nb, tt, "f")
          }
          get useRadianceOcclusion() {
            return (0, vt.c)(this, vb, "f")
          }
          set useRadianceOcclusion(tt) {
            (0, vt.e)(this, vb, tt, "f")
          }
          get unlit() {
            return (0, vt.c)(this, Ob, "f")
          }
          set unlit(tt) {
            (0, vt.e)(this, Ob, tt, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, vt.c)(this, Sb, "f")
          }
          set applyDecalMapAfterDetailMap(tt) {
            (0, vt.e)(this, Sb, tt, "f")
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
            this._refractionHighQualityBlur !== tt && (this._refractionHighQualityBlur = tt, this.idt(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(tt) {
            this._realTimeFiltering = tt, this.idt(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(tt) {
            this._realTimeFilteringQuality = tt, this.idt(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(tt) {
            this._fuzzSampleNumber = tt, this.idt(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, vt.c)(this, Mb, "f")
          }
          set debugMode(tt) {
            (0, vt.e)(this, Mb, tt, "f")
          }
          constructor(bt, Ot) {
            super(bt, Ot, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || tt.ForceGLSL), jt.set(this, ((0, vt.l)(this, eq), (0, vt.l)(this, Uq, void 0))), this._baseWeight = ((0, vt.l)(this, Gq), new Fj("base_weight", 1, "vBaseWeight", 1)), dt.set(this, (0, vt.l)(this, xq, void 0)), this._baseWeightTexture = ((0, vt.l)(this, hq), new yj("base_weight", "baseWeight", "BASE_WEIGHT")), qt.set(this, (0, vt.l)(this, Zq, void 0)), this._baseColor = ((0, vt.l)(this, Pq), new Fj("base_color", Ft.b.White(), "vBaseColor", 4)), Wt.set(this, (0, vt.l)(this, uq, void 0)), this._baseColorTexture = ((0, vt.l)(this, gq), new yj("base_color", "baseColor", "BASE_COLOR")), Dt.set(this, (0, vt.l)(this, Xq, void 0)), this._baseDiffuseRoughness = ((0, vt.l)(this, Eq), new Fj("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), Qt.set(this, (0, vt.l)(this, Fq, void 0)), this._baseDiffuseRoughnessTexture = ((0, vt.l)(this, yq), new yj("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), Ct.set(this, (0, vt.l)(this, Lq, void 0)), this._baseMetalness = ((0, vt.l)(this, kq), new Fj("base_metalness", 0, "vReflectanceInfo", 4, 0)), Jt.set(this, (0, vt.l)(this, fq, void 0)), this._baseMetalnessTexture = ((0, vt.l)(this, wq), new yj("base_metalness", "baseMetalness", "BASE_METALNESS")), Vt.set(this, (0, vt.l)(this, Aq, void 0)), this._specularWeight = ((0, vt.l)(this, tK), new Fj("specular_weight", 1, "vReflectanceInfo", 4, 3)), pt.set(this, (0, vt.l)(this, jK, void 0)), this._specularWeightTexture = ((0, vt.l)(this, bK), new yj("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), It.set(this, (0, vt.l)(this, dK, void 0)), this._specularColor = ((0, vt.l)(this, qK), new Fj("specular_color", Ft.b.White(), "vSpecularColor", 4)), Tt.set(this, (0, vt.l)(this, KK, void 0)), this._specularColorTexture = ((0, vt.l)(this, WK), new yj("specular_color", "specularColor", "SPECULAR_COLOR")), nt.set(this, (0, vt.l)(this, DK, void 0)), this._specularRoughness = ((0, vt.l)(this, aK), new Fj("specular_roughness", .3, "vReflectanceInfo", 4, 1)), ot.set(this, (0, vt.l)(this, QK, void 0)), this._specularRoughnessTexture = ((0, vt.l)(this, CK), new yj("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), rt.set(this, (0, vt.l)(this, JK, void 0)), this._specularRoughnessAnisotropy = ((0, vt.l)(this, VK), new Fj("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), it.set(this, (0, vt.l)(this, pK, void 0)), this._specularRoughnessAnisotropyTexture = ((0, vt.l)(this, IK), new yj("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), Rt.set(this, (0, vt.l)(this, TK, void 0)), this._specularIor = ((0, vt.l)(this, nK), new Fj("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), zt.set(this, (0, vt.l)(this, oK, void 0)), this._transmissionWeight = ((0, vt.l)(this, rK), new Fj("transmission_weight", 0, "vTransmissionWeight", 1)), lt.set(this, (0, vt.l)(this, iK, void 0)), this._transmissionWeightTexture = ((0, vt.l)(this, RK), new yj("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), Bt.set(this, (0, vt.l)(this, zK, void 0)), this._transmissionColor = ((0, vt.l)(this, lK), new Fj("transmission_color", Ft.b.White(), "vTransmissionColor", 3, 0)), Yt.set(this, (0, vt.l)(this, BK, void 0)), this._transmissionColorTexture = ((0, vt.l)(this, YK), new yj("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Nt.set(this, (0, vt.l)(this, NK, void 0)), this._transmissionDepth = ((0, vt.l)(this, vK), new Fj("transmission_depth", 0, "vTransmissionDepth", 1, 0)), ct.set(this, (0, vt.l)(this, OK, void 0)), this._transmissionDepthTexture = ((0, vt.l)(this, SK), new yj("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), st.set(this, (0, vt.l)(this, MK, void 0)), this._transmissionScatter = ((0, vt.l)(this, HK), new Fj("transmission_scatter", Ft.b.Black(), "vTransmissionScatter", 3, 0)), mt.set(this, (0, vt.l)(this, cK, void 0)), this._transmissionScatterTexture = ((0, vt.l)(this, sK), new yj("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), et.set(this, (0, vt.l)(this, mK, void 0)), this._transmissionScatterAnisotropy = ((0, vt.l)(this, eK), new Fj("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), xt.set(this, (0, vt.l)(this, UK, void 0)), this._transmissionDispersionScale = ((0, vt.l)(this, GK), new Fj("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Pt.set(this, (0, vt.l)(this, xK, void 0)), this._transmissionDispersionScaleTexture = ((0, vt.l)(this, hK), new yj("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), ut.set(this, (0, vt.l)(this, ZK, void 0)), this._transmissionDispersionAbbeNumber = ((0, vt.l)(this, PK), new Fj("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), gt.set(this, (0, vt.l)(this, uK, void 0)), this._subsurfaceWeight = ((0, vt.l)(this, gK), new Fj("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Xt.set(this, (0, vt.l)(this, XK, void 0)), this._subsurfaceWeightTexture = ((0, vt.l)(this, EK), new yj("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), yt.set(this, (0, vt.l)(this, FK, void 0)), this._subsurfaceColor = ((0, vt.l)(this, yK), new Fj("subsurface_color", new Ft.b(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), kt.set(this, (0, vt.l)(this, LK, void 0)), this._subsurfaceColorTexture = ((0, vt.l)(this, kK), new yj("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), tj.set(this, (0, vt.l)(this, fK, void 0)), this._subsurfaceRadius = ((0, vt.l)(this, wK), new Fj("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), jj.set(this, (0, vt.l)(this, AK, void 0)), this._subsurfaceRadiusScale = ((0, vt.l)(this, tW), new Fj("subsurface_radius_scale", new Ft.b(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), bj.set(this, (0, vt.l)(this, jW, void 0)), this._subsurfaceRadiusScaleTexture = ((0, vt.l)(this, bW), new yj("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), dj.set(this, (0, vt.l)(this, dW, void 0)), this._subsurfaceScatterAnisotropy = ((0, vt.l)(this, qW), new Fj("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), qj.set(this, (0, vt.l)(this, KW, void 0)), this._coatWeight = ((0, vt.l)(this, WW), new Fj("coat_weight", 0, "vCoatWeight", 1, 0)), Kj.set(this, (0, vt.l)(this, DW, void 0)), this._coatWeightTexture = ((0, vt.l)(this, aW), new yj("coat_weight", "coatWeight", "COAT_WEIGHT")), Wj.set(this, (0, vt.l)(this, QW, void 0)), this._coatColor = ((0, vt.l)(this, CW), new Fj("coat_color", Ft.b.White(), "vCoatColor", 3, 0)), Dj.set(this, (0, vt.l)(this, JW, void 0)), this._coatColorTexture = ((0, vt.l)(this, VW), new yj("coat_color", "coatColor", "COAT_COLOR")), aj.set(this, (0, vt.l)(this, pW, void 0)), this._coatRoughness = ((0, vt.l)(this, IW), new Fj("coat_roughness", 0, "vCoatRoughness", 1, 0)), Qj.set(this, (0, vt.l)(this, TW, void 0)), this._coatRoughnessTexture = ((0, vt.l)(this, nW), new yj("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), Cj.set(this, (0, vt.l)(this, oW, void 0)), this._coatRoughnessAnisotropy = ((0, vt.l)(this, rW), new Fj("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), Tj.set(this, (0, vt.l)(this, iW, void 0)), this._coatRoughnessAnisotropyTexture = ((0, vt.l)(this, RW), new yj("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), nj.set(this, (0, vt.l)(this, zW, void 0)), this._coatIor = ((0, vt.l)(this, lW), new Fj("coat_ior", 1.5, "vCoatIor", 1, 0)), oj.set(this, (0, vt.l)(this, BW, void 0)), this._coatDarkening = ((0, vt.l)(this, YW), new Fj("coat_darkening", 1, "vCoatDarkening", 1, 0)), rj.set(this, (0, vt.l)(this, NW, void 0)), this._coatDarkeningTexture = ((0, vt.l)(this, vW), new yj("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, ij.set(this, (0, vt.l)(this, OW, void 0)), this._fuzzWeight = ((0, vt.l)(this, SW), new Fj("fuzz_weight", 0, "vFuzzWeight", 1, 0)), Rj.set(this, (0, vt.l)(this, MW, void 0)), this._fuzzWeightTexture = ((0, vt.l)(this, HW), new yj("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), zj.set(this, (0, vt.l)(this, cW, void 0)), this._fuzzColor = ((0, vt.l)(this, sW), new Fj("fuzz_color", Ft.b.White(), "vFuzzColor", 3, 0)), lj.set(this, (0, vt.l)(this, mW, void 0)), this._fuzzColorTexture = ((0, vt.l)(this, eW), new yj("fuzz_color", "fuzzColor", "FUZZ_COLOR")), Bj.set(this, (0, vt.l)(this, UW, void 0)), this._fuzzRoughness = ((0, vt.l)(this, GW), new Fj("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), vj.set(this, (0, vt.l)(this, xW, void 0)), this._fuzzRoughnessTexture = ((0, vt.l)(this, hW), new yj("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Oj.set(this, (0, vt.l)(this, ZW, void 0)), this._geometryThinWalled = ((0, vt.l)(this, PW), new Fj("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), Sj.set(this, (0, vt.l)(this, uW, void 0)), this._geometryNormalTexture = ((0, vt.l)(this, gW), new yj("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), Mj.set(this, (0, vt.l)(this, XW, void 0)), this._geometryTangent = ((0, vt.l)(this, EW), new Fj("geometry_tangent", new ht.n(1, 0), "vSpecularAnisotropy", 3, 0)), Hj.set(this, (0, vt.l)(this, FW, void 0)), this._geometryTangentTexture = ((0, vt.l)(this, yW), new yj("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), cj.set(this, (0, vt.l)(this, LW, void 0)), this._geometryCoatNormalTexture = ((0, vt.l)(this, kW), new yj("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), sj.set(this, (0, vt.l)(this, fW, void 0)), this._geometryCoatTangent = ((0, vt.l)(this, wW), new Fj("geometry_coat_tangent", new ht.n(1, 0), "vGeometryCoatTangent", 2, 0)), mj.set(this, (0, vt.l)(this, AW, void 0)), this._geometryCoatTangentTexture = ((0, vt.l)(this, tD), new yj("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), ej.set(this, (0, vt.l)(this, jD, void 0)), this._geometryOpacity = ((0, vt.l)(this, bD), new Fj("geometry_opacity", 1, "vBaseColor", 4, 3)), Uj.set(this, (0, vt.l)(this, dD, void 0)), this._geometryOpacityTexture = ((0, vt.l)(this, qD), new yj("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), Gj.set(this, (0, vt.l)(this, KD, void 0)), this._geometryThickness = ((0, vt.l)(this, WD), new Fj("geometry_thickness", 0, "vGeometryThickness", 1, 0)), xj.set(this, (0, vt.l)(this, DD, void 0)), this._geometryThicknessTexture = ((0, vt.l)(this, aD), new yj("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), hj.set(this, (0, vt.l)(this, QD, void 0)), this._emissionLuminance = ((0, vt.l)(this, CD), new Fj("emission_luminance", 1, "vLightingIntensity", 4, 1)), Zj.set(this, (0, vt.l)(this, JD, void 0)), this._emissionColor = ((0, vt.l)(this, VD), new Fj("emission_color", Ft.b.Black(), "vEmissionColor", 3)), uj.set(this, (0, vt.l)(this, pD, void 0)), this._emissionColorTexture = ((0, vt.l)(this, ID), new yj("emission_color", "emissionColor", "EMISSION_COLOR")), Xj.set(this, (0, vt.l)(this, TD, void 0)), this._thinFilmWeight = ((0, vt.l)(this, nD), new Fj("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), Lj.set(this, (0, vt.l)(this, oD, void 0)), this._thinFilmWeightTexture = ((0, vt.l)(this, rD), new yj("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), kj.set(this, (0, vt.l)(this, iD, void 0)), this._thinFilmThickness = ((0, vt.l)(this, RD), new Fj("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), Aj.set(this, (0, vt.l)(this, zD, void 0)), this._thinFilmThicknessMin = ((0, vt.l)(this, lD), new Fj("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), tb.set(this, (0, vt.l)(this, BD, void 0)), this._thinFilmThicknessTexture = ((0, vt.l)(this, YD), new yj("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), jb.set(this, (0, vt.l)(this, ND, void 0)), this._thinFilmIor = ((0, vt.l)(this, vD), new Fj("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), bb.set(this, (0, vt.l)(this, OD, void 0)), this._ambientOcclusionTexture = ((0, vt.l)(this, SD), new yj("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = tt.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, db.set(this, (0, vt.l)(this, MD, 1)), qb.set(this, ((0, vt.l)(this, HD), (0, vt.l)(this, cD, 1))), Kb.set(this, ((0, vt.l)(this, sD), (0, vt.l)(this, mD, !1))), Wb.set(this, ((0, vt.l)(this, eD), (0, vt.l)(this, UD, !1))), Db.set(this, ((0, vt.l)(this, GD), (0, vt.l)(this, xD, .4))), ab.set(this, ((0, vt.l)(this, hD), (0, vt.l)(this, ZD, !1))), Qb.set(this, ((0, vt.l)(this, PD), (0, vt.l)(this, uD, !1))), Cb.set(this, ((0, vt.l)(this, gD), (0, vt.l)(this, XD, !1))), Jb.set(this, ((0, vt.l)(this, ED), (0, vt.l)(this, FD, !1))), Vb.set(this, ((0, vt.l)(this, yD), (0, vt.l)(this, LD, !1))), pb.set(this, ((0, vt.l)(this, kD), (0, vt.l)(this, fD, .05))), Ib.set(this, ((0, vt.l)(this, wD), (0, vt.l)(this, AD, !1))), Tb.set(this, ((0, vt.l)(this, ta), (0, vt.l)(this, ja, !1))), nb.set(this, ((0, vt.l)(this, ba), (0, vt.l)(this, da, 4))), ob.set(this, ((0, vt.l)(this, qa), (0, vt.l)(this, Ka, !1))), rb.set(this, ((0, vt.l)(this, Wa), (0, vt.l)(this, Da, !1))), ib.set(this, ((0, vt.l)(this, aa), (0, vt.l)(this, Qa, !1))), Rb.set(this, ((0, vt.l)(this, Ca), (0, vt.l)(this, Ja, !1))), zb.set(this, ((0, vt.l)(this, Va), (0, vt.l)(this, pa, !1))), lb.set(this, ((0, vt.l)(this, Ia), (0, vt.l)(this, Ta, null))), Bb.set(this, ((0, vt.l)(this, na), (0, vt.l)(this, oa, !1))), Yb.set(this, ((0, vt.l)(this, ra), (0, vt.l)(this, ia, !1))), Nb.set(this, ((0, vt.l)(this, Ra), (0, vt.l)(this, za, !0))), vb.set(this, ((0, vt.l)(this, la), (0, vt.l)(this, Ba, !0))), Ob.set(this, ((0, vt.l)(this, Ya), (0, vt.l)(this, Na, !1))), Sb.set(this, ((0, vt.l)(this, va), (0, vt.l)(this, Oa, !1))), this._lightingInfos = ((0, vt.l)(this, Sa), new ht.s(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Kt.e.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Mt.g(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Mb.set(this, (0, vt.l)(this, Ma, 0)), this.debugLimit = ((0, vt.l)(this, Ha), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Kt.e.MATERIAL_OPAQUE, this.Hx() && !this.Hx()?.HI().isWebGPU && this.Hx().HI().WT < 2 && St.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), tt._noiseTextures[this.Hx().uniqueId] || (tt._noiseTextures[this.Hx().uniqueId] = new Ht.g(Nj.e.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.Hx(), !1, !0, 1), this.Hx().Zx.addOnce((() => {
              tt._noiseTextures[this.Hx().uniqueId]?.dispose(), delete tt._noiseTextures[this.Hx().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), ft.c.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), ft.c.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Gt(this.Hx()), this._environmentFuzzBRDFTexture = Ut(this.Hx()), this.prePassConfiguration = new Et.e, this._propertyList = {};
            for (const tt of Object.getOwnPropertyNames(this)) {
              const jt = this[tt];
              jt instanceof Fj && (this._propertyList[tt] = jt)
            }
            Object.keys(this._propertyList).forEach((tt => {
              const jt = this._propertyList[tt];
              let bt = this._uniformsList[jt.targetUniformName];
              bt ? bt.numComponents !== jt.targetUniformComponentNum ? St.d.Error(`Uniform ${jt.targetUniformName} already exists of size ${bt.numComponents}, but trying to set it to ${jt.targetUniformComponentNum}.`) : bt.requiredDefine !== jt.requiredDefine && (bt.requiredDefine = void 0) : (bt = new Ej(jt.targetUniformName, jt.targetUniformComponentNum), bt.requiredDefine = jt.requiredDefine, this._uniformsList[jt.targetUniformName] = bt), "" === bt.firstLinkedKey && (bt.firstLinkedKey = jt.name), bt.linkedProperties[jt.name] = jt
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const tt of Object.getOwnPropertyNames(this)) {
              const jt = this[tt];
              jt instanceof yj && (this._samplersList[tt] = jt)
            }
            for (const tt in this._samplersList) {
              const jt = this._samplersList[tt].textureDefine;
              this._samplerDefines[jt] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[jt + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[jt + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(ft.c.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(ft.c.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== Kt.e.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(jt) {
            let bt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const qt = Yj.e.Clone((() => new tt(jt, this.Hx())), this, {
              cloneTexturesOnlyOnce: bt
            });
            return qt.id = jt, qt.name = jt, this.stencil.copyTo(qt.stencil), this._clonePlugins(qt, dt), qt
          }
          serialize() {
            const tt = super.serialize();
            return tt.customType = "BABYLON.OpenPBRMaterial", tt
          }
          static Parse(jt, bt, dt) {
            const qt = Yj.e.Parse((() => new tt(jt.name, bt)), jt, bt, dt);
            return jt.stencil && qt.stencil.parse(jt.stencil, bt, dt), Kt.e._ParsePlugins(jt, qt, bt, dt), qt
          }
          forceCompilation(tt, jt, bt) {
            const dt = {
              clipPlane: !1,
              useInstances: !1,
              ...bt
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const bt = new fj({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                qt = this._prepareEffect(tt, tt, bt, void 0, void 0, dt.useInstances, dt.clipPlane);
              this._onEffectCreatedObservable && (gj.effect = qt, gj.subMesh = null, this._onEffectCreatedObservable.notifyObservers(gj)), qt.isReady() ? jt && jt(this) : qt.onCompileObservable.add((() => {
                jt && jt(this)
              }))
            })()
          }
          isReadyForSubMesh(jt, bt, dt) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const qt = bt._drawWrapper;
            if (qt.effect && this.isFrozen && qt._wasPreviouslyReady && qt._wasPreviouslyUsingInstances === dt) return !0;
            bt.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), bt.materialDefines = new fj({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Kt = bt.materialDefines;
            if (this._isReadyForSubMesh(bt)) return !0;
            const Wt = this.Hx(),
              Dt = Wt.HI();
            if (Kt._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Wt.texturesEnabled)) {
              for (const tt in this._samplersList) {
                const jt = this._samplersList[tt];
                if (jt.value && !jt.value.isReadyOrNotBlocking()) return !1
              }
              const jt = this._getRadianceTexture();
              if (jt && ft.c.ReflectionTextureEnabled) {
                if (!jt.isReadyOrNotBlocking()) return !1;
                if (jt.irradianceTexture) {
                  if (!jt.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!jt.sphericalPolynomial && jt.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && ft.c.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && ft.c.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && ft.c.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (tt._noiseTextures[Wt.uniqueId] && !tt._noiseTextures[Wt.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Kt, this._eventInfo.subMesh = bt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Kt._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Kt.AREALIGHTUSED)
              for (let tt = 0; tt < jt.lightSources.length; tt++)
                if (!jt.lightSources[tt]._isReady()) return !1;
            if (Dt.getCaps().standardDerivatives || jt.isVerticesDataPresent(Zt.m.NormalKind) || (jt.createNormals(!0), St.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + jt.name)), !(0, At.e)(Wt, jt, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const Qt = bt.effect,
              Ct = Kt._areLightsDisposed,
              Jt = this._prepareEffect(jt, bt.getRenderingMesh(), Kt, this.onCompiled, this.onError, dt, null);
            let Vt = !1;
            if (Jt)
              if (this._onEffectCreatedObservable && (gj.effect = Jt, gj.subMesh = bt, this._onEffectCreatedObservable.notifyObservers(gj)), this.allowShaderHotSwapping && Qt && !Jt.isReady()) {
                if (Kt.markAsUnprocessed(), Vt = this.isFrozen, Ct) return Kt._areLightsDisposed = !0, !1
              } else Wt.resetCachedMaterial(), bt.setEffect(Jt, Kt, this._materialContext);
            return !(!bt.effect || !bt.effect.isReady()) && (Kt._renderId = Wt.getRenderId(), qt._wasPreviouslyReady = !Vt, qt._wasPreviouslyUsingInstances = !!dt, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const tt = this._uniformBuffer;
            tt.addUniform("vTangentSpaceParams", 2), tt.addUniform("vLightingIntensity", 4), tt.addUniform("pointSize", 1), tt.addUniform("vDebugMode", 2), tt.addUniform("renderTargetSize", 2), tt.addUniform("cameraInfo", 4), tt.addUniform("vTextureRepetitionHexTilingParams", 4), tt.addUniform("backgroundRefractionMatrix", 16), tt.addUniform("vBackgroundRefractionInfos", 3), (0, At.fb)(tt, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((jt => {
              tt.addUniform(jt.name, jt.numComponents)
            })), Object.values(this._samplersList).forEach((jt => {
              tt.addUniform(jt.samplerInfoName, 2), tt.addUniform(jt.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(tt, jt, bt, dt) {
            if (0 === this.geometryThickness) tt.updateFloat("vGeometryThickness", 0);
            else {
              dt.getRenderingMesh().getWorldMatrix().decompose(ht.j.sI[0]);
              const jt = Math.max(Math.abs(ht.j.sI[0].x), Math.abs(ht.j.sI[0].y), Math.abs(ht.j.sI[0].z));
              tt.updateFloat("vGeometryThickness", this.geometryThickness * jt)
            }
          }
          bindForSubMesh(jt, bt, dt) {
            const qt = this.Hx(),
              Kt = dt.materialDefines;
            if (!Kt) return;
            const Wt = dt.effect;
            if (!Wt) return;
            this._activeEffect = Wt, bt.getMeshUniformBuffer().bindToEffect(Wt, "Mesh"), bt.transferToEffect(jt);
            const Dt = qt.HI();
            this._uniformBuffer.bindToEffect(Wt, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, qt, bt, jt, this.isFrozen), Ij.e.Bind(Dt.currentRenderPassId, this._activeEffect, bt, jt, this);
            const Qt = qt.activeCamera;
            Qt ? this._uniformBuffer.updateFloat4("cameraInfo", Qt.minZ, Qt.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Ct = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Ct[0], Ct[1], Ct[2], Ct[3]), this._eventInfo.subMesh = dt, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Kt.OBJECTSPACE_NORMALMAP && (jt.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Jt = this._mustRebind(qt, Wt, dt, bt.visibility),
              Vt = Dt._features.needToAlwaysBindUniformBuffers;
            (0, At.g)(bt, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Vj.b)(this._activeEffect, this._vertexPullingMetadata);
            const pt = this._uniformBuffer;
            if (Jt) {
              this.bindViewProjection(Wt);
              const jt = this._getRadianceTexture();
              if (!pt.useUbo || !this.isFrozen || !pt.isSync || dt._drawWrapper._forceRebindOnNextCall) {
                if (qt.texturesEnabled) {
                  for (const tt in this._samplersList) {
                    const jt = this._samplersList[tt];
                    jt.value && (pt.updateFloat2(jt.samplerInfoName, jt.value.coordinatesIndex, jt.value.level), (0, At.x)(jt.value, pt, jt.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (qt._mirroredCameraPosition ? pt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : pt.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, At.l)(qt, Kt, pt, Ft.b.White(), jt, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && pt.updateFloat("pointSize", this.pointSize);
                const tt = this._uniformsArray;
                for (let jt = 0, bt = tt.length; jt < bt; jt++) {
                  const bt = tt[jt];
                  (void 0 === bt.requiredDefine || Kt[bt.requiredDefine]) && (4 === bt.numComponents ? (bt.populateVectorFromLinkedProperties(ht.j.Vector4[0]), pt.updateVector4(bt.name, ht.j.Vector4[0])) : 3 === bt.numComponents ? (bt.populateVectorFromLinkedProperties(ht.j.sI[0]), pt.updateVector3(bt.name, ht.j.sI[0])) : 2 === bt.numComponents ? (bt.populateVectorFromLinkedProperties(ht.j.Vector2[0]), pt.updateFloat2(bt.name, ht.j.Vector2[0].x, ht.j.Vector2[0].y)) : 1 === bt.numComponents && pt.updateFloat(bt.name, bt.linkedProperties[bt.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * qt.environmentIntensity, this._lightingInfos.w = 1, pt.updateVector4("vLightingIntensity", this._lightingInfos), pt.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (qt.texturesEnabled) {
                for (const tt in this._samplersList) {
                  const jt = this._samplersList[tt];
                  jt.value && pt.setTexture(jt.samplerName, jt.value)
                }
                if ((0, At.n)(qt, Kt, pt, jt, this.realTimeFiltering), Kt.ENVIRONMENTBRDF && pt.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Kt.FUZZENVIRONMENTBRDF && pt.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Kt.REFRACTED_BACKGROUND && (pt.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), pt.ajt("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), ht.j.sI[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), pt.updateVector3("vBackgroundRefractionInfos", ht.j.sI[1])), (Kt.ANISOTROPIC || Kt.FUZZ || Kt.REFRACTED_BACKGROUND || Kt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && pt.setTexture("blueNoiseSampler", tt._noiseTextures[this.Hx().uniqueId]), Kt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const tt = this.sssIrradianceTexture.getSize().width,
                    jt = this.sssIrradianceTexture.getSize().height;
                  pt.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), pt.setTexture("sceneDepthSampler", this.sssDepthTexture), pt.updateFloat2("renderTargetSize", tt, jt)
                }
              }
              this.Hx().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(bt) && this.Hx().depthPeelingRenderer.bind(Wt), this._eventInfo.subMesh = dt, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Jj.g)(this._activeEffect, this, qt), this.bindEyePosition(Wt)
            } else Vt && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, qt, qt.HI(), dt), !Jt && this.isFrozen && !Vt || !qt.lightsEnabled || this._disableLighting || (0, At.r)(qt, bt, this._activeEffect, Kt, this._maxSimultaneousLights), !Jt && this.isFrozen || (this.bindView(Wt), (0, At.k)(qt, bt, this._activeEffect, !0), Kt.NUM_MORPH_INFLUENCERS && (0, At.u)(bt, this._activeEffect), Kt.BAKED_VERTEX_ANIMATION_TEXTURE && bt.bakedVertexAnimationManager?.bind(Wt, Kt.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, At.s)(Kt, this._activeEffect, qt)), this._afterBind(bt, this._activeEffect, dt), pt.update()
          }
          getAnimatables() {
            const tt = super.getAnimatables();
            for (const jt in this._samplersList) {
              const bt = this._samplersList[jt];
              bt.value && bt.value.animations && bt.value.animations.length > 0 && tt.push(bt.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && tt.push(this._radianceTexture), tt
          }
          getActiveTextures() {
            const tt = super.getActiveTextures();
            for (const jt in this._samplersList) {
              const bt = this._samplersList[jt];
              bt.value && tt.push(bt.value)
            }
            return this._radianceTexture && tt.push(this._radianceTexture), tt
          }
          hasTexture(tt) {
            if (super.hasTexture(tt)) return !0;
            for (const jt in this._samplersList) {
              if (this._samplersList[jt].value === tt) return !0
            }
            return this._radianceTexture === tt
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(tt, jt) {
            if (this._breakShaderLoadedCheck = !0, jt) {
              this._environmentBRDFTexture && this.Hx().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.Hx().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const tt in this._samplersList) {
                const jt = this._samplersList[tt];
                jt.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(tt, jt)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.Hx().environmentTexture
          }
          _prepareEffect(jt, bt, dt) {
            let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(jt, bt, dt, Wt, Dt), !dt.isDirty) return null;
            dt.markAsProcessed();
            const Qt = this.Hx().HI(),
              Ct = new wt.b;
            let Jt = 0;
            dt.USESPHERICALINVERTEX && Ct.addFallback(Jt++, "USESPHERICALINVERTEX"), dt.FOG && Ct.addFallback(Jt, "FOG"), dt.SPECULARAA && Ct.addFallback(Jt, "SPECULARAA"), dt.POINTSIZE && Ct.addFallback(Jt, "POINTSIZE"), dt.LOGARITHMICDEPTH && Ct.addFallback(Jt, "LOGARITHMICDEPTH"), dt.PARALLAX && Ct.addFallback(Jt, "PARALLAX"), dt.PARALLAX_RHS && Ct.addFallback(Jt, "PARALLAX_RHS"), dt.PARALLAXOCCLUSION && Ct.addFallback(Jt++, "PARALLAXOCCLUSION"), dt.ENVIRONMENTBRDF && Ct.addFallback(Jt++, "ENVIRONMENTBRDF"), dt.TANGENT && Ct.addFallback(Jt++, "TANGENT"), Jt = (0, At.y)(dt, Ct, this._maxSimultaneousLights, Jt), dt.SPECULARTERM && Ct.addFallback(Jt++, "SPECULARTERM"), dt.USESPHERICALFROMREFLECTIONMAP && Ct.addFallback(Jt++, "USESPHERICALFROMREFLECTIONMAP"), dt.USEIRRADIANCEMAP && Ct.addFallback(Jt++, "USEIRRADIANCEMAP"), dt.NORMAL && Ct.addFallback(Jt++, "NORMAL"), dt.VERTEXCOLOR && Ct.addFallback(Jt++, "VERTEXCOLOR"), dt.MORPHTARGETS && Ct.addFallback(Jt++, "MORPHTARGETS"), dt.MULTIVIEW && Ct.addFallback(0, "MULTIVIEW");
            const Vt = [Zt.m.PositionKind];
            dt.NORMAL && Vt.push(Zt.m.NormalKind), dt.TANGENT && Vt.push(Zt.m.TangentKind);
            for (let tt = 1; tt <= 6; ++tt) dt["UV" + tt] && Vt.push(`uv${1===tt?"":tt}`);
            dt.VERTEXCOLOR && Vt.push(Zt.m.ColorKind), (0, At.C)(Vt, jt, dt, Ct), (0, At.G)(Vt, dt), (0, At.H)(Vt, jt, dt), (0, At.z)(Vt, jt, dt);
            let pt = "openpbr";
            const It = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const tt in this._uniformsList) It.push(tt);
            const Tt = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            dt.FUZZENVIRONMENTBRDF && Tt.push("environmentFuzzBrdfSampler"), dt.REFRACTED_BACKGROUND && Tt.push("backgroundRefractionSampler"), (dt.ANISOTROPIC || dt.FUZZ || dt.REFRACTED_BACKGROUND || dt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Tt.push("blueNoiseSampler"), dt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Tt.push("sceneIrradianceSampler"), Tt.push("sceneDepthSampler"));
            for (const tt in this._samplersList) {
              const jt = this._samplersList[tt];
              Tt.push(jt.samplerName), It.push(jt.samplerInfoName), It.push(jt.samplerMatrixName)
            }(0, At.gb)(It, Tt, !0);
            const nt = ["Material", "Scene", "Mesh"],
              ot = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: dt.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = Ct, this._eventInfo.fallbackRank = Jt, this._eventInfo.defines = dt, this._eventInfo.uniforms = It, this._eventInfo.attributes = Vt, this._eventInfo.samplers = Tt, this._eventInfo.uniformBuffersNames = nt, this._eventInfo.customCode = void 0, this._eventInfo.mesh = jt, this._eventInfo.indexParameters = ot, this._callbackPluginEventGeneric(128, this._eventInfo), Ij.e.AddUniformsAndSamplers(It, Tt), Et.e.AddUniforms(It), Et.e.AddSamplers(Tt), (0, Jj.d)(It), this._useVertexPulling) {
              const tt = bt?.geometry;
              tt && (this._vertexPullingMetadata = (0, Vj.d)(tt), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((tt, jt) => {
                It.push(`vp_${jt}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Lt.e && (Lt.e.PrepareUniforms(It, dt), Lt.e.PrepareSamplers(Tt, dt)), (0, At.hb)({
              uniformsNames: It,
              uniformBuffersNames: nt,
              samplers: Tt,
              defines: dt,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const rt = {};
            this.customShaderNameResolve && (pt = this.customShaderNameResolve(pt, It, nt, Tt, dt, Vt, rt));
            const it = dt.toString(),
              Rt = Qt.createEffect(pt, {
                attributes: Vt,
                uniformsNames: It,
                uniformBuffersNames: nt,
                samplers: Tt,
                defines: it,
                fallbacks: Ct,
                onCompiled: qt,
                onError: Kt,
                indexParameters: ot,
                processFinalCode: rt.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: dt.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: tt._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, Qt);
            return this._eventInfo.customCode = void 0, Rt
          }
          _prepareDefines(jt, bt, dt) {
            let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Wt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Dt = bt.hasThinInstances,
              Qt = this.Hx(),
              Ct = Qt.HI();
            (0, At.Q)(Qt, jt, dt, !0, this._maxSimultaneousLights, this._disableLighting), dt._needNormals = !0, (0, At.$)(Qt, dt);
            const Jt = this.needAlphaBlendingForMesh(jt) && this.Hx().useOrderIndependentTransparency;
            if ((0, At.db)(Qt, dt, this.canRenderToMRT && !Jt), (0, At.ab)(Qt, dt, Jt), Ij.e.PrepareDefines(Ct.currentRenderPassId, jt, dt), dt._areTexturesDirty) {
              dt._needUVs = !1;
              for (let tt = 1; tt <= 6; ++tt) dt["MAINUV" + tt] = !1;
              if (Qt.texturesEnabled) {
                for (const bt in this._samplersList) {
                  const tt = this._samplersList[bt];
                  tt.value ? ((0, At.U)(tt.value, dt, tt.textureDefine), dt[tt.textureDefine + "_GAMMA"] = tt.value.gammaSpace) : dt[tt.textureDefine] = !1
                }
                const tt = this._getRadianceTexture(),
                  jt = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Ct.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, At.P)(Qt, tt, dt, this.realTimeFiltering, this.realTimeFilteringQuality, !jt), this._baseMetalnessTexture && (dt.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), dt.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, dt.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, dt.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, dt.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, dt.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, dt.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, dt.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, dt.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, dt.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, dt.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, dt.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && ft.c.DiffuseTextureEnabled ? (dt.PARALLAX = !0, dt.PARALLAX_RHS = Qt.useRightHandedSystem, dt.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : dt.PARALLAX = !1, dt.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (dt.PARALLAX = !1, dt.PARALLAX_RHS = !1, dt.PARALLAXOCCLUSION = !1, dt.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && ft.c.ReflectionTextureEnabled ? (dt.ENVIRONMENTBRDF = !0, dt.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (dt.ENVIRONMENTBRDF = !1, dt.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? dt.FUZZENVIRONMENTBRDF = !0 : dt.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  dt.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && ft.c.RefractionTextureEnabled, dt.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, dt.REFRACTED_LIGHTS = !0;
                  const tt = this._getRadianceTexture();
                  tt ? (dt.REFRACTED_ENVIRONMENT = ft.c.RefractionTextureEnabled, dt.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.Hx().useRightHandedSystem ? !tt.invertZ : tt.invertZ, dt.REFRACTED_ENVIRONMENT_LOCAL_CUBE = tt.isCube && tt.boundingBoxSize) : dt.REFRACTED_ENVIRONMENT = !1
                } else dt.REFRACTED_BACKGROUND = !1, dt.REFRACTED_LIGHTS = !1, dt.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? dt.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : dt.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Kt.e.LIGHTFALLOFF_STANDARD ? (dt.USEPHYSICALLIGHTFALLOFF = !1, dt.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Kt.e.LIGHTFALLOFF_GLTF ? (dt.USEPHYSICALLIGHTFALLOFF = !1, dt.USEGLTFLIGHTFALLOFF = !0) : (dt.USEPHYSICALLIGHTFALLOFF = !0, dt.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? dt.TWOSIDEDLIGHTING = !0 : dt.TWOSIDEDLIGHTING = !1, dt.MIRRORED = !!Qt._mirroredCameraPosition, dt.SPECULARAA = Ct.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(dt._areTexturesDirty || dt._areMiscDirty) && (dt.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, dt.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, dt.ALPHABLEND = this.needAlphaBlendingForMesh(jt)), dt._areTexturesDirty && (dt.TEXTURE_REPETITION_MODE = Ct.version > 1 || Ct.isWebGPU ? this.textureRepetitionMode : 0), dt._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(dt), dt.FORCENORMALFORWARD = this._forceNormalForward, dt.RADIANCEOCCLUSION = this._useRadianceOcclusion, dt.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && tt._noiseTextures[Qt.uniqueId] && ft.c.ReflectionTextureEnabled ? (dt.ANISOTROPIC = !0, jt.isVerticesDataPresent(Zt.m.TangentKind) || (dt._needUVs = !0, dt.MAINUV1 = !0), this._useGltfStyleAnisotropy && (dt.USE_GLTF_STYLE_ANISOTROPY = !0), dt.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, dt.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (dt.ANISOTROPIC = !1, dt.USE_GLTF_STYLE_ANISOTROPY = !1, dt.ANISOTROPIC_BASE = !1, dt.ANISOTROPIC_COAT = !1), dt.THIN_FILM = this.thinFilmWeight > 0, dt.IRIDESCENCE = this.thinFilmWeight > 0, dt.DISPERSION = this.transmissionDispersionScale > 0, dt.SCATTERING = this.hasScattering;
            if (dt.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, dt.TRANSMISSION_SLAB = this.transmissionWeight > 0, dt.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, dt.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !dt.PREPASS && (dt.SUBSURFACE_SLAB || dt.TRANSMISSION_SLAB_VOLUME)) {
              let tt = !1;
              if (!this.sssIrradianceTexture && Qt.geometryBufferRenderer) {
                const jt = Qt.geometryBufferRenderer.getTextureIndex(Pj.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = Qt.geometryBufferRenderer.getGBuffer().textures[jt], tt = !0
              }
              if (!this.sssDepthTexture && Qt.geometryBufferRenderer) {
                const jt = Qt.geometryBufferRenderer.getTextureIndex(Pj.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = Qt.geometryBufferRenderer.getGBuffer().textures[jt], tt = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (dt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, tt && (dt.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            dt.FUZZ = this.fuzzWeight > 0 && ft.c.ReflectionTextureEnabled, dt.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, dt.FUZZ ? (jt.isVerticesDataPresent(Zt.m.TangentKind) || (dt._needUVs = !0, dt.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Ut(this.Hx()), dt.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, dt.FUZZENVIRONMENTBRDF = !1, dt.FUZZ_IBL_SAMPLES = 0), dt._areMiscDirty && ((0, At.X)(jt, Qt, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(jt), dt, this._applyDecalMapAfterDetailMap, this._useVertexPulling, bt, this._isVertexOutputInvariant), dt.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !jt.isVerticesDataPresent(Zt.m.NormalKind), dt.DEBUGMODE = this._debugMode), (0, At.N)(Qt, Ct, this, dt, !!qt, Wt, Dt), this._eventInfo.defines = dt, this._eventInfo.mesh = jt, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, At.L)(jt, dt, !0, !0, !0, this._transparencyMode !== Kt.e.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, jt = new WeakMap, dt = new WeakMap, qt = new WeakMap, Wt = new WeakMap, Dt = new WeakMap, Qt = new WeakMap, Ct = new WeakMap, Jt = new WeakMap, Vt = new WeakMap, pt = new WeakMap, It = new WeakMap, Tt = new WeakMap, nt = new WeakMap, ot = new WeakMap, rt = new WeakMap, it = new WeakMap, Rt = new WeakMap, zt = new WeakMap, lt = new WeakMap, Bt = new WeakMap, Yt = new WeakMap, Nt = new WeakMap, ct = new WeakMap, st = new WeakMap, mt = new WeakMap, et = new WeakMap, xt = new WeakMap, Pt = new WeakMap, ut = new WeakMap, gt = new WeakMap, Xt = new WeakMap, yt = new WeakMap, kt = new WeakMap, tj = new WeakMap, jj = new WeakMap, bj = new WeakMap, dj = new WeakMap, qj = new WeakMap, Kj = new WeakMap, Wj = new WeakMap, Dj = new WeakMap, aj = new WeakMap, Qj = new WeakMap, Cj = new WeakMap, Tj = new WeakMap, nj = new WeakMap, oj = new WeakMap, rj = new WeakMap, ij = new WeakMap, Rj = new WeakMap, zj = new WeakMap, lj = new WeakMap, Bj = new WeakMap, vj = new WeakMap, Oj = new WeakMap, Sj = new WeakMap, Mj = new WeakMap, Hj = new WeakMap, cj = new WeakMap, sj = new WeakMap, mj = new WeakMap, ej = new WeakMap, Uj = new WeakMap, Gj = new WeakMap, xj = new WeakMap, hj = new WeakMap, Zj = new WeakMap, uj = new WeakMap, Xj = new WeakMap, Lj = new WeakMap, kj = new WeakMap, Aj = new WeakMap, tb = new WeakMap, jb = new WeakMap, bb = new WeakMap, db = new WeakMap, qb = new WeakMap, Kb = new WeakMap, Wb = new WeakMap, Db = new WeakMap, ab = new WeakMap, Qb = new WeakMap, Cb = new WeakMap, Jb = new WeakMap, Vb = new WeakMap, pb = new WeakMap, Ib = new WeakMap, Tb = new WeakMap, nb = new WeakMap, ob = new WeakMap, rb = new WeakMap, ib = new WeakMap, Rb = new WeakMap, zb = new WeakMap, lb = new WeakMap, Bb = new WeakMap, Yb = new WeakMap, Nb = new WeakMap, vb = new WeakMap, Ob = new WeakMap, Sb = new WeakMap, Mb = new WeakMap, (() => {
          const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(mq[Symbol.metadata] ?? null) : void 0;
          Hb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], cb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], sb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], mb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], eb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Ub = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Gb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], xb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], hb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Zb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Pb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], ub = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], gb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Xb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Eb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Fb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], yb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Lb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], kb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], fb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], wb = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Ab = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], td = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], jd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], bd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], dd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], qd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Kd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Wd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Dd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Qd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Cd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Jd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Vd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], pd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Id = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Td = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], nd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], od = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], rd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Rd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], zd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], ld = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Bd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Yd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Nd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], vd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Od = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Sd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Md = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Hd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], cd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], sd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], md = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], ed = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Ud = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Gd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], xd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], hd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Zd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Pd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], ud = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], gd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Xd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Ed = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Fd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], yd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Ld = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], kd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], fd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], wd = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], Ad = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], tq = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], jq = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], bq = [(0, Ot.c)("_markAllSubMeshesAsTexturesDirty")], dq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], qq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Kq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Wq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Dq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], aq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Qq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Cq = [(0, Ot.J)()], Jq = [(0, Ot.J)()], Vq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], pq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Iq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Tq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], nq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsLightsDirty")], oq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], rq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsLightsDirty")], iq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Rq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], zq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], lq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Bq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Yq = [(0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Nq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], vq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Oq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Sq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Mq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], Hq = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], cq = [(0, Ot.f)("_markAllSubMeshesAsMiscDirty")], sq = [(0, Ot.J)()], (0, vt.i)(tt, null, Hb, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseWeight" in tt,
              get: tt => tt.baseWeight,
              set: (tt, jt) => {
                tt.baseWeight = jt
              }
            },
            metadata: jt
          }, Uq, Gq), (0, vt.i)(tt, null, cb, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseWeightTexture" in tt,
              get: tt => tt.baseWeightTexture,
              set: (tt, jt) => {
                tt.baseWeightTexture = jt
              }
            },
            metadata: jt
          }, xq, hq), (0, vt.i)(tt, null, sb, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseColor" in tt,
              get: tt => tt.baseColor,
              set: (tt, jt) => {
                tt.baseColor = jt
              }
            },
            metadata: jt
          }, Zq, Pq), (0, vt.i)(tt, null, mb, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseColorTexture" in tt,
              get: tt => tt.baseColorTexture,
              set: (tt, jt) => {
                tt.baseColorTexture = jt
              }
            },
            metadata: jt
          }, uq, gq), (0, vt.i)(tt, null, eb, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseDiffuseRoughness" in tt,
              get: tt => tt.baseDiffuseRoughness,
              set: (tt, jt) => {
                tt.baseDiffuseRoughness = jt
              }
            },
            metadata: jt
          }, Xq, Eq), (0, vt.i)(tt, null, Ub, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseDiffuseRoughnessTexture" in tt,
              get: tt => tt.baseDiffuseRoughnessTexture,
              set: (tt, jt) => {
                tt.baseDiffuseRoughnessTexture = jt
              }
            },
            metadata: jt
          }, Fq, yq), (0, vt.i)(tt, null, Gb, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseMetalness" in tt,
              get: tt => tt.baseMetalness,
              set: (tt, jt) => {
                tt.baseMetalness = jt
              }
            },
            metadata: jt
          }, Lq, kq), (0, vt.i)(tt, null, xb, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "baseMetalnessTexture" in tt,
              get: tt => tt.baseMetalnessTexture,
              set: (tt, jt) => {
                tt.baseMetalnessTexture = jt
              }
            },
            metadata: jt
          }, fq, wq), (0, vt.i)(tt, null, hb, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularWeight" in tt,
              get: tt => tt.specularWeight,
              set: (tt, jt) => {
                tt.specularWeight = jt
              }
            },
            metadata: jt
          }, Aq, tK), (0, vt.i)(tt, null, Zb, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularWeightTexture" in tt,
              get: tt => tt.specularWeightTexture,
              set: (tt, jt) => {
                tt.specularWeightTexture = jt
              }
            },
            metadata: jt
          }, jK, bK), (0, vt.i)(tt, null, Pb, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularColor" in tt,
              get: tt => tt.specularColor,
              set: (tt, jt) => {
                tt.specularColor = jt
              }
            },
            metadata: jt
          }, dK, qK), (0, vt.i)(tt, null, ub, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularColorTexture" in tt,
              get: tt => tt.specularColorTexture,
              set: (tt, jt) => {
                tt.specularColorTexture = jt
              }
            },
            metadata: jt
          }, KK, WK), (0, vt.i)(tt, null, gb, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughness" in tt,
              get: tt => tt.specularRoughness,
              set: (tt, jt) => {
                tt.specularRoughness = jt
              }
            },
            metadata: jt
          }, DK, aK), (0, vt.i)(tt, null, Xb, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughnessTexture" in tt,
              get: tt => tt.specularRoughnessTexture,
              set: (tt, jt) => {
                tt.specularRoughnessTexture = jt
              }
            },
            metadata: jt
          }, QK, CK), (0, vt.i)(tt, null, Eb, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughnessAnisotropy" in tt,
              get: tt => tt.specularRoughnessAnisotropy,
              set: (tt, jt) => {
                tt.specularRoughnessAnisotropy = jt
              }
            },
            metadata: jt
          }, JK, VK), (0, vt.i)(tt, null, Fb, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularRoughnessAnisotropyTexture" in tt,
              get: tt => tt.specularRoughnessAnisotropyTexture,
              set: (tt, jt) => {
                tt.specularRoughnessAnisotropyTexture = jt
              }
            },
            metadata: jt
          }, pK, IK), (0, vt.i)(tt, null, yb, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: tt => "specularIor" in tt,
              get: tt => tt.specularIor,
              set: (tt, jt) => {
                tt.specularIor = jt
              }
            },
            metadata: jt
          }, TK, nK), (0, vt.i)(tt, null, Lb, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionWeight" in tt,
              get: tt => tt.transmissionWeight,
              set: (tt, jt) => {
                tt.transmissionWeight = jt
              }
            },
            metadata: jt
          }, oK, rK), (0, vt.i)(tt, null, kb, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionWeightTexture" in tt,
              get: tt => tt.transmissionWeightTexture,
              set: (tt, jt) => {
                tt.transmissionWeightTexture = jt
              }
            },
            metadata: jt
          }, iK, RK), (0, vt.i)(tt, null, fb, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionColor" in tt,
              get: tt => tt.transmissionColor,
              set: (tt, jt) => {
                tt.transmissionColor = jt
              }
            },
            metadata: jt
          }, zK, lK), (0, vt.i)(tt, null, wb, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionColorTexture" in tt,
              get: tt => tt.transmissionColorTexture,
              set: (tt, jt) => {
                tt.transmissionColorTexture = jt
              }
            },
            metadata: jt
          }, BK, YK), (0, vt.i)(tt, null, Ab, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDepth" in tt,
              get: tt => tt.transmissionDepth,
              set: (tt, jt) => {
                tt.transmissionDepth = jt
              }
            },
            metadata: jt
          }, NK, vK), (0, vt.i)(tt, null, td, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDepthTexture" in tt,
              get: tt => tt.transmissionDepthTexture,
              set: (tt, jt) => {
                tt.transmissionDepthTexture = jt
              }
            },
            metadata: jt
          }, OK, SK), (0, vt.i)(tt, null, jd, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionScatter" in tt,
              get: tt => tt.transmissionScatter,
              set: (tt, jt) => {
                tt.transmissionScatter = jt
              }
            },
            metadata: jt
          }, MK, HK), (0, vt.i)(tt, null, bd, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionScatterTexture" in tt,
              get: tt => tt.transmissionScatterTexture,
              set: (tt, jt) => {
                tt.transmissionScatterTexture = jt
              }
            },
            metadata: jt
          }, cK, sK), (0, vt.i)(tt, null, dd, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionScatterAnisotropy" in tt,
              get: tt => tt.transmissionScatterAnisotropy,
              set: (tt, jt) => {
                tt.transmissionScatterAnisotropy = jt
              }
            },
            metadata: jt
          }, mK, eK), (0, vt.i)(tt, null, qd, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDispersionScale" in tt,
              get: tt => tt.transmissionDispersionScale,
              set: (tt, jt) => {
                tt.transmissionDispersionScale = jt
              }
            },
            metadata: jt
          }, UK, GK), (0, vt.i)(tt, null, Kd, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDispersionScaleTexture" in tt,
              get: tt => tt.transmissionDispersionScaleTexture,
              set: (tt, jt) => {
                tt.transmissionDispersionScaleTexture = jt
              }
            },
            metadata: jt
          }, xK, hK), (0, vt.i)(tt, null, Wd, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: tt => "transmissionDispersionAbbeNumber" in tt,
              get: tt => tt.transmissionDispersionAbbeNumber,
              set: (tt, jt) => {
                tt.transmissionDispersionAbbeNumber = jt
              }
            },
            metadata: jt
          }, ZK, PK), (0, vt.i)(tt, null, Dd, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceWeight" in tt,
              get: tt => tt.subsurfaceWeight,
              set: (tt, jt) => {
                tt.subsurfaceWeight = jt
              }
            },
            metadata: jt
          }, uK, gK), (0, vt.i)(tt, null, Qd, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceWeightTexture" in tt,
              get: tt => tt.subsurfaceWeightTexture,
              set: (tt, jt) => {
                tt.subsurfaceWeightTexture = jt
              }
            },
            metadata: jt
          }, XK, EK), (0, vt.i)(tt, null, Cd, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceColor" in tt,
              get: tt => tt.subsurfaceColor,
              set: (tt, jt) => {
                tt.subsurfaceColor = jt
              }
            },
            metadata: jt
          }, FK, yK), (0, vt.i)(tt, null, Jd, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceColorTexture" in tt,
              get: tt => tt.subsurfaceColorTexture,
              set: (tt, jt) => {
                tt.subsurfaceColorTexture = jt
              }
            },
            metadata: jt
          }, LK, kK), (0, vt.i)(tt, null, Vd, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceRadius" in tt,
              get: tt => tt.subsurfaceRadius,
              set: (tt, jt) => {
                tt.subsurfaceRadius = jt
              }
            },
            metadata: jt
          }, fK, wK), (0, vt.i)(tt, null, pd, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceRadiusScale" in tt,
              get: tt => tt.subsurfaceRadiusScale,
              set: (tt, jt) => {
                tt.subsurfaceRadiusScale = jt
              }
            },
            metadata: jt
          }, AK, tW), (0, vt.i)(tt, null, Id, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceRadiusScaleTexture" in tt,
              get: tt => tt.subsurfaceRadiusScaleTexture,
              set: (tt, jt) => {
                tt.subsurfaceRadiusScaleTexture = jt
              }
            },
            metadata: jt
          }, jW, bW), (0, vt.i)(tt, null, Td, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "subsurfaceScatterAnisotropy" in tt,
              get: tt => tt.subsurfaceScatterAnisotropy,
              set: (tt, jt) => {
                tt.subsurfaceScatterAnisotropy = jt
              }
            },
            metadata: jt
          }, dW, qW), (0, vt.i)(tt, null, nd, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatWeight" in tt,
              get: tt => tt.coatWeight,
              set: (tt, jt) => {
                tt.coatWeight = jt
              }
            },
            metadata: jt
          }, KW, WW), (0, vt.i)(tt, null, od, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatWeightTexture" in tt,
              get: tt => tt.coatWeightTexture,
              set: (tt, jt) => {
                tt.coatWeightTexture = jt
              }
            },
            metadata: jt
          }, DW, aW), (0, vt.i)(tt, null, rd, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatColor" in tt,
              get: tt => tt.coatColor,
              set: (tt, jt) => {
                tt.coatColor = jt
              }
            },
            metadata: jt
          }, QW, CW), (0, vt.i)(tt, null, Rd, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatColorTexture" in tt,
              get: tt => tt.coatColorTexture,
              set: (tt, jt) => {
                tt.coatColorTexture = jt
              }
            },
            metadata: jt
          }, JW, VW), (0, vt.i)(tt, null, zd, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughness" in tt,
              get: tt => tt.coatRoughness,
              set: (tt, jt) => {
                tt.coatRoughness = jt
              }
            },
            metadata: jt
          }, pW, IW), (0, vt.i)(tt, null, ld, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughnessTexture" in tt,
              get: tt => tt.coatRoughnessTexture,
              set: (tt, jt) => {
                tt.coatRoughnessTexture = jt
              }
            },
            metadata: jt
          }, TW, nW), (0, vt.i)(tt, null, Bd, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughnessAnisotropy" in tt,
              get: tt => tt.coatRoughnessAnisotropy,
              set: (tt, jt) => {
                tt.coatRoughnessAnisotropy = jt
              }
            },
            metadata: jt
          }, oW, rW), (0, vt.i)(tt, null, Yd, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatRoughnessAnisotropyTexture" in tt,
              get: tt => tt.coatRoughnessAnisotropyTexture,
              set: (tt, jt) => {
                tt.coatRoughnessAnisotropyTexture = jt
              }
            },
            metadata: jt
          }, iW, RW), (0, vt.i)(tt, null, Nd, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatIor" in tt,
              get: tt => tt.coatIor,
              set: (tt, jt) => {
                tt.coatIor = jt
              }
            },
            metadata: jt
          }, zW, lW), (0, vt.i)(tt, null, vd, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatDarkening" in tt,
              get: tt => tt.coatDarkening,
              set: (tt, jt) => {
                tt.coatDarkening = jt
              }
            },
            metadata: jt
          }, BW, YW), (0, vt.i)(tt, null, Od, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "coatDarkeningTexture" in tt,
              get: tt => tt.coatDarkeningTexture,
              set: (tt, jt) => {
                tt.coatDarkeningTexture = jt
              }
            },
            metadata: jt
          }, NW, vW), (0, vt.i)(tt, null, Sd, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzWeight" in tt,
              get: tt => tt.fuzzWeight,
              set: (tt, jt) => {
                tt.fuzzWeight = jt
              }
            },
            metadata: jt
          }, OW, SW), (0, vt.i)(tt, null, Md, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzWeightTexture" in tt,
              get: tt => tt.fuzzWeightTexture,
              set: (tt, jt) => {
                tt.fuzzWeightTexture = jt
              }
            },
            metadata: jt
          }, MW, HW), (0, vt.i)(tt, null, Hd, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzColor" in tt,
              get: tt => tt.fuzzColor,
              set: (tt, jt) => {
                tt.fuzzColor = jt
              }
            },
            metadata: jt
          }, cW, sW), (0, vt.i)(tt, null, cd, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzColorTexture" in tt,
              get: tt => tt.fuzzColorTexture,
              set: (tt, jt) => {
                tt.fuzzColorTexture = jt
              }
            },
            metadata: jt
          }, mW, eW), (0, vt.i)(tt, null, sd, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzRoughness" in tt,
              get: tt => tt.fuzzRoughness,
              set: (tt, jt) => {
                tt.fuzzRoughness = jt
              }
            },
            metadata: jt
          }, UW, GW), (0, vt.i)(tt, null, md, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "fuzzRoughnessTexture" in tt,
              get: tt => tt.fuzzRoughnessTexture,
              set: (tt, jt) => {
                tt.fuzzRoughnessTexture = jt
              }
            },
            metadata: jt
          }, xW, hW), (0, vt.i)(tt, null, ed, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryThinWalled" in tt,
              get: tt => tt.geometryThinWalled,
              set: (tt, jt) => {
                tt.geometryThinWalled = jt
              }
            },
            metadata: jt
          }, ZW, PW), (0, vt.i)(tt, null, Ud, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryNormalTexture" in tt,
              get: tt => tt.geometryNormalTexture,
              set: (tt, jt) => {
                tt.geometryNormalTexture = jt
              }
            },
            metadata: jt
          }, uW, gW), (0, vt.i)(tt, null, Gd, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryTangent" in tt,
              get: tt => tt.geometryTangent,
              set: (tt, jt) => {
                tt.geometryTangent = jt
              }
            },
            metadata: jt
          }, XW, EW), (0, vt.i)(tt, null, xd, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryTangentTexture" in tt,
              get: tt => tt.geometryTangentTexture,
              set: (tt, jt) => {
                tt.geometryTangentTexture = jt
              }
            },
            metadata: jt
          }, FW, yW), (0, vt.i)(tt, null, hd, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryCoatNormalTexture" in tt,
              get: tt => tt.geometryCoatNormalTexture,
              set: (tt, jt) => {
                tt.geometryCoatNormalTexture = jt
              }
            },
            metadata: jt
          }, LW, kW), (0, vt.i)(tt, null, Zd, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryCoatTangent" in tt,
              get: tt => tt.geometryCoatTangent,
              set: (tt, jt) => {
                tt.geometryCoatTangent = jt
              }
            },
            metadata: jt
          }, fW, wW), (0, vt.i)(tt, null, Pd, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryCoatTangentTexture" in tt,
              get: tt => tt.geometryCoatTangentTexture,
              set: (tt, jt) => {
                tt.geometryCoatTangentTexture = jt
              }
            },
            metadata: jt
          }, AW, tD), (0, vt.i)(tt, null, ud, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryOpacity" in tt,
              get: tt => tt.geometryOpacity,
              set: (tt, jt) => {
                tt.geometryOpacity = jt
              }
            },
            metadata: jt
          }, jD, bD), (0, vt.i)(tt, null, gd, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryOpacityTexture" in tt,
              get: tt => tt.geometryOpacityTexture,
              set: (tt, jt) => {
                tt.geometryOpacityTexture = jt
              }
            },
            metadata: jt
          }, dD, qD), (0, vt.i)(tt, null, Xd, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryThickness" in tt,
              get: tt => tt.geometryThickness,
              set: (tt, jt) => {
                tt.geometryThickness = jt
              }
            },
            metadata: jt
          }, KD, WD), (0, vt.i)(tt, null, Ed, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "geometryThicknessTexture" in tt,
              get: tt => tt.geometryThicknessTexture,
              set: (tt, jt) => {
                tt.geometryThicknessTexture = jt
              }
            },
            metadata: jt
          }, DD, aD), (0, vt.i)(tt, null, Fd, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissionLuminance" in tt,
              get: tt => tt.emissionLuminance,
              set: (tt, jt) => {
                tt.emissionLuminance = jt
              }
            },
            metadata: jt
          }, QD, CD), (0, vt.i)(tt, null, yd, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissionColor" in tt,
              get: tt => tt.emissionColor,
              set: (tt, jt) => {
                tt.emissionColor = jt
              }
            },
            metadata: jt
          }, JD, VD), (0, vt.i)(tt, null, Ld, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "emissionColorTexture" in tt,
              get: tt => tt.emissionColorTexture,
              set: (tt, jt) => {
                tt.emissionColorTexture = jt
              }
            },
            metadata: jt
          }, pD, ID), (0, vt.i)(tt, null, kd, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmWeight" in tt,
              get: tt => tt.thinFilmWeight,
              set: (tt, jt) => {
                tt.thinFilmWeight = jt
              }
            },
            metadata: jt
          }, TD, nD), (0, vt.i)(tt, null, fd, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmWeightTexture" in tt,
              get: tt => tt.thinFilmWeightTexture,
              set: (tt, jt) => {
                tt.thinFilmWeightTexture = jt
              }
            },
            metadata: jt
          }, oD, rD), (0, vt.i)(tt, null, wd, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmThickness" in tt,
              get: tt => tt.thinFilmThickness,
              set: (tt, jt) => {
                tt.thinFilmThickness = jt
              }
            },
            metadata: jt
          }, iD, RD), (0, vt.i)(tt, null, Ad, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmThicknessMin" in tt,
              get: tt => tt.thinFilmThicknessMin,
              set: (tt, jt) => {
                tt.thinFilmThicknessMin = jt
              }
            },
            metadata: jt
          }, zD, lD), (0, vt.i)(tt, null, tq, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmThicknessTexture" in tt,
              get: tt => tt.thinFilmThicknessTexture,
              set: (tt, jt) => {
                tt.thinFilmThicknessTexture = jt
              }
            },
            metadata: jt
          }, BD, YD), (0, vt.i)(tt, null, jq, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: tt => "thinFilmIor" in tt,
              get: tt => tt.thinFilmIor,
              set: (tt, jt) => {
                tt.thinFilmIor = jt
              }
            },
            metadata: jt
          }, ND, vD), (0, vt.i)(tt, null, bq, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "ambientOcclusionTexture" in tt,
              get: tt => tt.ambientOcclusionTexture,
              set: (tt, jt) => {
                tt.ambientOcclusionTexture = jt
              }
            },
            metadata: jt
          }, OD, SD), (0, vt.i)(tt, null, dq, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: tt => "directIntensity" in tt,
              get: tt => tt.directIntensity,
              set: (tt, jt) => {
                tt.directIntensity = jt
              }
            },
            metadata: jt
          }, MD, HD), (0, vt.i)(tt, null, qq, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: tt => "environmentIntensity" in tt,
              get: tt => tt.environmentIntensity,
              set: (tt, jt) => {
                tt.environmentIntensity = jt
              }
            },
            metadata: jt
          }, cD, sD), (0, vt.i)(tt, null, Kq, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: tt => "useSpecularWeightFromTextureAlpha" in tt,
              get: tt => tt.useSpecularWeightFromTextureAlpha,
              set: (tt, jt) => {
                tt.useSpecularWeightFromTextureAlpha = jt
              }
            },
            metadata: jt
          }, mD, eD), (0, vt.i)(tt, null, Wq, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceAlphaTest" in tt,
              get: tt => tt.forceAlphaTest,
              set: (tt, jt) => {
                tt.forceAlphaTest = jt
              }
            },
            metadata: jt
          }, UD, GD), (0, vt.i)(tt, null, Dq, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: tt => "alphaCutOff" in tt,
              get: tt => tt.alphaCutOff,
              set: (tt, jt) => {
                tt.alphaCutOff = jt
              }
            },
            metadata: jt
          }, xD, hD), (0, vt.i)(tt, null, aq, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAmbientOcclusionFromMetallicTextureRed" in tt,
              get: tt => tt.useAmbientOcclusionFromMetallicTextureRed,
              set: (tt, jt) => {
                tt.useAmbientOcclusionFromMetallicTextureRed = jt
              }
            },
            metadata: jt
          }, ZD, PD), (0, vt.i)(tt, null, Qq, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAmbientInGrayScale" in tt,
              get: tt => tt.useAmbientInGrayScale,
              set: (tt, jt) => {
                tt.useAmbientInGrayScale = jt
              }
            },
            metadata: jt
          }, uD, gD), (0, vt.i)(tt, null, Cq, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: tt => "usePhysicalLightFalloff" in tt,
              get: tt => tt.usePhysicalLightFalloff
            },
            metadata: jt
          }, null, eq), (0, vt.i)(tt, null, Jq, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: tt => "useGLTFLightFalloff" in tt,
              get: tt => tt.useGLTFLightFalloff
            },
            metadata: jt
          }, null, eq), (0, vt.i)(tt, null, Vq, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "useObjectSpaceNormalMap" in tt,
              get: tt => tt.useObjectSpaceNormalMap,
              set: (tt, jt) => {
                tt.useObjectSpaceNormalMap = jt
              }
            },
            metadata: jt
          }, XD, ED), (0, vt.i)(tt, null, pq, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallax" in tt,
              get: tt => tt.useParallax,
              set: (tt, jt) => {
                tt.useParallax = jt
              }
            },
            metadata: jt
          }, FD, yD), (0, vt.i)(tt, null, Iq, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useParallaxOcclusion" in tt,
              get: tt => tt.useParallaxOcclusion,
              set: (tt, jt) => {
                tt.useParallaxOcclusion = jt
              }
            },
            metadata: jt
          }, LD, kD), (0, vt.i)(tt, null, Tq, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: tt => "parallaxScaleBias" in tt,
              get: tt => tt.parallaxScaleBias,
              set: (tt, jt) => {
                tt.parallaxScaleBias = jt
              }
            },
            metadata: jt
          }, fD, wD), (0, vt.i)(tt, null, nq, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "disableLighting" in tt,
              get: tt => tt.disableLighting,
              set: (tt, jt) => {
                tt.disableLighting = jt
              }
            },
            metadata: jt
          }, AD, ta), (0, vt.i)(tt, null, oq, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceIrradianceInFragment" in tt,
              get: tt => tt.forceIrradianceInFragment,
              set: (tt, jt) => {
                tt.forceIrradianceInFragment = jt
              }
            },
            metadata: jt
          }, ja, ba), (0, vt.i)(tt, null, rq, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: tt => "maxSimultaneousLights" in tt,
              get: tt => tt.maxSimultaneousLights,
              set: (tt, jt) => {
                tt.maxSimultaneousLights = jt
              }
            },
            metadata: jt
          }, da, qa), (0, vt.i)(tt, null, iq, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapX" in tt,
              get: tt => tt.invertNormalMapX,
              set: (tt, jt) => {
                tt.invertNormalMapX = jt
              }
            },
            metadata: jt
          }, Ka, Wa), (0, vt.i)(tt, null, Rq, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: tt => "invertNormalMapY" in tt,
              get: tt => tt.invertNormalMapY,
              set: (tt, jt) => {
                tt.invertNormalMapY = jt
              }
            },
            metadata: jt
          }, Da, aa), (0, vt.i)(tt, null, zq, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: tt => "twoSidedLighting" in tt,
              get: tt => tt.twoSidedLighting,
              set: (tt, jt) => {
                tt.twoSidedLighting = jt
              }
            },
            metadata: jt
          }, Qa, Ca), (0, vt.i)(tt, null, lq, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: tt => "useAlphaFresnel" in tt,
              get: tt => tt.useAlphaFresnel,
              set: (tt, jt) => {
                tt.useAlphaFresnel = jt
              }
            },
            metadata: jt
          }, Ja, Va), (0, vt.i)(tt, null, Bq, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: tt => "useLinearAlphaFresnel" in tt,
              get: tt => tt.useLinearAlphaFresnel,
              set: (tt, jt) => {
                tt.useLinearAlphaFresnel = jt
              }
            },
            metadata: jt
          }, pa, Ia), (0, vt.i)(tt, null, Yq, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: tt => "environmentBRDFTexture" in tt,
              get: tt => tt.environmentBRDFTexture,
              set: (tt, jt) => {
                tt.environmentBRDFTexture = jt
              }
            },
            metadata: jt
          }, Ta, na), (0, vt.i)(tt, null, Nq, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: tt => "forceNormalForward" in tt,
              get: tt => tt.forceNormalForward,
              set: (tt, jt) => {
                tt.forceNormalForward = jt
              }
            },
            metadata: jt
          }, oa, ra), (0, vt.i)(tt, null, vq, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: tt => "enableSpecularAntiAliasing" in tt,
              get: tt => tt.enableSpecularAntiAliasing,
              set: (tt, jt) => {
                tt.enableSpecularAntiAliasing = jt
              }
            },
            metadata: jt
          }, ia, Ra), (0, vt.i)(tt, null, Oq, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useHorizonOcclusion" in tt,
              get: tt => tt.useHorizonOcclusion,
              set: (tt, jt) => {
                tt.useHorizonOcclusion = jt
              }
            },
            metadata: jt
          }, za, la), (0, vt.i)(tt, null, Sq, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: tt => "useRadianceOcclusion" in tt,
              get: tt => tt.useRadianceOcclusion,
              set: (tt, jt) => {
                tt.useRadianceOcclusion = jt
              }
            },
            metadata: jt
          }, Ba, Ya), (0, vt.i)(tt, null, Mq, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: tt => "unlit" in tt,
              get: tt => tt.unlit,
              set: (tt, jt) => {
                tt.unlit = jt
              }
            },
            metadata: jt
          }, Na, va), (0, vt.i)(tt, null, Hq, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: tt => "applyDecalMapAfterDetailMap" in tt,
              get: tt => tt.applyDecalMapAfterDetailMap,
              set: (tt, jt) => {
                tt.applyDecalMapAfterDetailMap = jt
              }
            },
            metadata: jt
          }, Oa, Sa), (0, vt.i)(tt, null, cq, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "debugMode" in tt,
              get: tt => tt.debugMode,
              set: (tt, jt) => {
                tt.debugMode = jt
              }
            },
            metadata: jt
          }, Ma, Ha), (0, vt.i)(tt, null, sq, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: tt => "transparencyMode" in tt,
              get: tt => tt.transparencyMode
            },
            metadata: jt
          }, null, eq), jt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jt
          })
        })(), tt.SSS_QUALITY_LOW = 0, tt.SSS_QUALITY_MEDIUM = 1, tt.SSS_QUALITY_HIGH = 2, tt._noiseTextures = {}, tt.ForceGLSL = !1, tt._ShaderLoader = new pj.e((() => [Promise.all([bt.e(636), bt.e(699)]).then((() => bt(65124))), Promise.all([bt.e(641), bt.e(637), bt.e(698), bt.e(703)]).then((() => bt(65132)))]), (() => [Promise.all([bt.e(655), bt.e(657), bt.e(702)]).then((() => bt(65183))), Promise.all([bt.e(655), bt.e(658), bt.e(701), bt.e(704)]).then((() => bt(65192)))])), tt
      })(),
      tb = !1;
    tb || (tb = !0, (0, Lt.h)(), (0, uj.g)("BABYLON.OpenPBRMaterial", Aj));
    var jb = bt(38578);
    class bb {
      constructor(tt) {
        this.name = ej.e.NAME_PROCEDURALTEXTURE, this.xT = tt
      }
      register() {
        this.xT._beforeClearStage.registerStep(ej.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.xT.proceduralTexturesEnabled) {
          Nj.e.StartPerformanceCounter("Procedural textures", this.xT.proceduralTextures.length > 0);
          for (let tt = 0; tt < this.xT.proceduralTextures.length; tt++) {
            const jt = this.xT.proceduralTextures[tt];
            jt._shouldRender() && jt.render()
          }
          Nj.e.EndPerformanceCounter("Procedural textures", this.xT.proceduralTextures.length > 0)
        }
      }
    }
    var db = bt(42131);
    let qb = (() => {
      var tt;
      let jt, dt, qt, Wt, Dt, Qt = Ht.g,
        Ct = [],
        Jt = [],
        Vt = [],
        pt = [],
        It = [],
        Tt = [],
        ot = [],
        rt = [],
        it = [];
      return tt = class extends Qt {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(tt, jt, bt, dt) {
          let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, dt, !Kt), this.isEnabled = ((0, vt.l)(this, Ct), (0, vt.l)(this, Jt, !0)), this.autoClear = ((0, vt.l)(this, Vt), (0, vt.l)(this, pt, !0)), this.onGenerated = (0, vt.l)(this, It), this.onGeneratedObservable = new jb.d, this.onBeforeGenerationObservable = new jb.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, vt.l)(this, Tt, void 0), this._drawWrapper = (0, vt.l)(this, ot), this._textures = {}, this._size = (0, vt.l)(this, rt, void 0), this._textureType = (0, vt.l)(this, it), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === qt || qt instanceof Ht.g ? (this._options = {}, this._fallbackTexture = qt) : (this._options = qt, this._fallbackTexture = qt.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let Qt = (dt = this.Hx() || nt.d.LastCreatedScene)._getComponent(ej.e.NAME_PROCEDURALTEXTURE);
          Qt || (Qt = new bb(dt), dt.cqt(Qt)), this._options.skipSceneRegistration || dt.proceduralTextures.push(this), this._fullEngine = dt.HI(), this.name = tt, this.isRenderTarget = !0, this._size = jt, this._textureType = Dt, this._generateMipMaps = Kt, this._drawWrapper = new db.d(this._fullEngine), this.setFragment(bt);
          const Rt = this._createRtWrapper(Wt, jt, Kt, Dt);
          this._texture = Rt.texture;
          const zt = [];
          zt.push(1, 1), zt.push(-1, 1), zt.push(-1, -1), zt.push(1, -1), this._vertexBuffers[Zt.m.PositionKind] = new Zt.m(this._fullEngine, zt, Zt.m.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(tt, jt, bt, dt) {
          return tt ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(jt, {
            generateMipMaps: bt,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: dt,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(jt, {
            generateMipMaps: bt,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: dt,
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
            jt = [];
          jt.push(0), jt.push(1), jt.push(2), jt.push(0), jt.push(2), jt.push(3), this._indexBuffer = tt.createIndexBuffer(jt)
        }
        _rebuild() {
          const tt = this._vertexBuffers[Zt.m.PositionKind];
          tt && tt._rebuild(), this._createIndexBuffer(), this.refreshRate === vj.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = vj.e.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(tt) {
          if (this.isReady()) return void tt(this);
          const jt = this.getEffect();
          jt && jt.executeWhenCompiled((() => {
            tt(this)
          }))
        }
        isReady() {
          const tt = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const jt = this._getDefines();
          if (this._drawWrapper.effect && jt === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const dt = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== jt && (this._cachedDefines = jt, this._drawWrapper.effect = tt.createEffect(dt, [Zt.m.PositionKind], this._uniforms, this._samplers, jt, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([bt.e(707).then((() => bt(65258))), this._options.extraInitializationsAsync()]) : await Promise.all([bt.e(708).then((() => bt(65261))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await bt.e(707).then((() => bt(65258))) : await bt.e(708).then((() => bt(65261)))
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
        resize(tt, jt) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const bt = this._texture.isCube;
          this._rtWrapper.dispose();
          const dt = this._createRtWrapper(bt, tt, jt, this._textureType);
          this._texture = dt.texture, this._size = tt, this._generateMipMaps = jt
        }
        _checkUniform(tt) {
          -1 === this._uniforms.indexOf(tt) && this._uniforms.push(tt)
        }
        setTexture(tt, jt) {
          return -1 === this._samplers.indexOf(tt) && this._samplers.push(tt), this._textures[tt] = jt, this
        }
        setFloat(tt, jt) {
          return this._checkUniform(tt), this._floats[tt] = jt, this
        }
        setInt(tt, jt) {
          return this._checkUniform(tt), this._ints[tt] = jt, this
        }
        setFloats(tt, jt) {
          return this._checkUniform(tt), this._floatsArrays[tt] = jt, this
        }
        setColor3(tt, jt) {
          return this._checkUniform(tt), this._colors3[tt] = jt, this
        }
        setColor4(tt, jt) {
          return this._checkUniform(tt), this._colors4[tt] = jt, this
        }
        setVector2(tt, jt) {
          return this._checkUniform(tt), this._vectors2[tt] = jt, this
        }
        setVector3(tt, jt) {
          return this._checkUniform(tt), this._vectors3[tt] = jt, this
        }
        setVector4(tt, jt) {
          return this._checkUniform(tt), this._vectors4[tt] = jt, this
        }
        setMatrix(tt, jt) {
          return this._checkUniform(tt), this._matrices[tt] = jt, this
        }
        render(tt) {
          const jt = this.Hx();
          if (!jt) return;
          const bt = this._fullEngine;
          if (bt.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), bt.setState(!1), !this.nodeMaterialSource) {
            for (const tt in this._textures) this._drawWrapper.effect.setTexture(tt, this._textures[tt]);
            for (const tt in this._ints) this._drawWrapper.effect.setInt(tt, this._ints[tt]);
            for (const tt in this._floats) this._drawWrapper.effect.setFloat(tt, this._floats[tt]);
            for (const tt in this._floatsArrays) this._drawWrapper.effect.setArray(tt, this._floatsArrays[tt]);
            for (const tt in this._colors3) this._drawWrapper.effect.setColor3(tt, this._colors3[tt]);
            for (const tt in this._colors4) {
              const jt = this._colors4[tt];
              this._drawWrapper.effect.setFloat4(tt, jt.r, jt.g, jt.b, jt.a)
            }
            for (const tt in this._vectors2) this._drawWrapper.effect.setVector2(tt, this._vectors2[tt]);
            for (const tt in this._vectors3) this._drawWrapper.effect.setVector3(tt, this._vectors3[tt]);
            for (const tt in this._vectors4) this._drawWrapper.effect.setVector4(tt, this._vectors4[tt]);
            for (const tt in this._matrices) this._drawWrapper.effect.setMatrix(tt, this._matrices[tt])
          }
          if (!this._texture || !this._rtWrapper) return;
          bt._enableGPUDebugMarkers && bt._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const dt = bt.currentViewport;
          if (this.isCube)
            for (let qt = 0; qt < 6; qt++) bt.bindFramebuffer(this._rtWrapper, qt, void 0, void 0, !0), bt.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", qt), this.autoClear && bt.clear(jt.clearColor, !0, !1, !1), bt.drawElementsType(Kt.e.TriangleFillMode, 0, 6), bt.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let tt = 1;
            this._rtWrapper.is3D ? tt = this._rtWrapper.depth : this._rtWrapper.is2DArray && (tt = this._rtWrapper.layers);
            for (let dt = 0; dt < tt; dt++) {
              if (bt.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, dt), bt.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== tt ? dt / (tt - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", dt);
                for (const tt in this._textures) this._drawWrapper.effect.setTexture(tt, this._textures[tt])
              }
              this.autoClear && bt.clear(jt.clearColor, !0, !1, !1), bt.drawElementsType(Kt.e.TriangleFillMode, 0, 6), bt.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          dt && bt.setViewport(dt), this.isCube && bt.generateMipMapsForCubemap(this._texture, !0), bt._enableGPUDebugMarkers && bt._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const jt = this.getSize(),
            bt = new tt(this.name, jt.width, this._fragment, this.Hx(), this._fallbackTexture, this._generateMipMaps);
          return bt.hasAlpha = this.hasAlpha, bt.level = this.level, bt.coordinatesMode = this.coordinatesMode, bt
        }
        dispose() {
          const tt = this.Hx();
          if (!tt) return;
          const jt = tt.proceduralTextures.indexOf(this);
          jt >= 0 && tt.proceduralTextures.splice(jt, 1);
          const bt = this._vertexBuffers[Zt.m.PositionKind];
          bt && (bt.dispose(), this._vertexBuffers[Zt.m.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qt[Symbol.metadata] ?? null) : void 0;
        jt = [(0, Ot.J)()], dt = [(0, Ot.J)()], qt = [(0, Ot.J)()], Wt = [(0, Ot.J)()], Dt = [(0, Ot.J)()], (0, vt.i)(tt, null, Dt, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: tt => "refreshRate" in tt,
            get: tt => tt.refreshRate
          },
          metadata: bt
        }, null, Ct), (0, vt.i)(null, null, jt, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: tt => "isEnabled" in tt,
            get: tt => tt.isEnabled,
            set: (tt, jt) => {
              tt.isEnabled = jt
            }
          },
          metadata: bt
        }, Jt, Vt), (0, vt.i)(null, null, dt, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: tt => "autoClear" in tt,
            get: tt => tt.autoClear,
            set: (tt, jt) => {
              tt.autoClear = jt
            }
          },
          metadata: bt
        }, pt, It), (0, vt.i)(null, null, qt, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: tt => "_generateMipMaps" in tt,
            get: tt => tt._generateMipMaps,
            set: (tt, jt) => {
              tt._generateMipMaps = jt
            }
          },
          metadata: bt
        }, Tt, ot), (0, vt.i)(null, null, Wt, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: tt => "_size" in tt,
            get: tt => tt._size,
            set: (tt, jt) => {
              tt._size = jt
            }
          },
          metadata: bt
        }, rt, it), bt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bt
        })
      })(), tt
    })();

    function Kb(tt) {
      return "texture" in tt
    }

    function Wb(tt) {
      return "value" in tt
    }
    async function Db(tt, jt, dt) {
      const qt = [jt.red, jt.green, jt.blue, jt.alpha],
        Kt = [],
        Wt = [];
      for (let bt = 0; bt < 4; bt++) {
        const tt = qt[bt];
        if (tt)
          if (Kb(tt)) {
            if (tt.sourceChannel < 0 || tt.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let jt = Kt.indexOf(tt.texture); - 1 === jt && (jt = Kt.length, Kt.push(tt.texture)), Wt[bt] = jt
          } else {
            if (!Wb(tt)) throw new Error("Invalid channel input configuration");
            if (tt.value < 0 || tt.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Wt[bt] = -1
          }
        else Wt[bt] = -1
      }
      let Dt = jt.outputSize;
      if (!Dt && Kt.length > 0) {
        let tt = 0;
        for (const jt of Kt) {
          const bt = jt.getSize(),
            dt = Math.max(bt.width, bt.height);
          dt > tt && (tt = dt, Dt = bt.width === bt.height ? tt : bt)
        }
      }
      Dt = Dt || 512;
      const Qt = [],
        Ct = new Set;
      for (let bt = 0; bt < 4; bt++) {
        const tt = qt[bt],
          jt = ["RED", "GREEN", "BLUE", "ALPHA"][bt];
        if (tt && Kb(tt)) {
          Qt.push(`${jt}_FROM_TEXTURE`);
          const tt = Wt[bt];
          Ct.add(tt)
        }
      }
      Ct.forEach((tt => {
        Qt.push(`USE_TEXTURE${tt}`)
      }));
      const Jt = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: dt.HI().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            dt.HI().isWebGPU ? await Promise.all([bt.e(705).then((() => bt(65247)))]) : await Promise.all([bt.e(706).then((() => bt(65252)))])
          },
          skipSceneRegistration: !0
        },
        Vt = new qb(tt, Dt, "textureMerger", dt, Jt);
      Vt.refreshRate = -1, Vt.defines = Qt.length > 0 ? "#define " + Qt.join("\n#define ") + "\n" : "";
      for (let bt = 0; bt < Kt.length; bt++) pt = Kt[bt], (It = Vt).uOffset = pt.uOffset, It.vOffset = pt.vOffset, It.uScale = pt.uScale, It.vScale = pt.vScale, It.uAng = pt.uAng, It.vAng = pt.vAng, It.wAng = pt.wAng, It.uRotationCenter = pt.uRotationCenter, It.vRotationCenter = pt.vRotationCenter, Vt.setTexture(`inputTexture${bt}`, Kt[bt]);
      var pt, It;
      for (let bt = 0; bt < 4; bt++) {
        const tt = qt[bt],
          jt = ["red", "green", "blue", "alpha"][bt];
        if (tt && Kb(tt)) {
          const dt = Wt[bt];
          Vt.setInt(`${jt}TextureIndex`, dt), Vt.setInt(`${jt}SourceChannel`, tt.sourceChannel)
        } else {
          let dt;
          dt = tt && Wb(tt) ? tt.value : 3 === bt ? 1 : 0, Vt.setFloat(`${jt}ConstantValue`, dt)
        }
      }
      return await new Promise(((tt, jt) => {
        Vt.executeWhenReady((() => {
          try {
            Vt.render(), tt(Vt)
          } catch (bt) {
            jt(bt instanceof Error ? bt : new Error(String(bt)))
          }
        }))
      }))
    }

    function ab(tt, jt) {
      return {
        texture: tt,
        sourceChannel: jt
      }
    }

    function Qb(tt) {
      return {
        value: tt
      }
    }

    function Cb(tt, jt, bt, dt) {
      return {
        red: tt,
        green: jt,
        blue: bt,
        alpha: dt
      }
    }
    var Jb = bt(41646),
      Vb = bt(41750),
      pb = bt(38566),
      Ib = bt(41786),
      Tb = bt(41738);
    class nb {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class ob extends Jb.d {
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
        return !!this._options?.enableMultiview || this.WT > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new nb;
        super(null), void 0 === tt.deterministicLockstep && (tt.deterministicLockstep = !1), void 0 !== tt.timeStep && (this._timeStep = tt.timeStep), void 0 === tt.lockstepMaxSteps && (tt.lockstepMaxSteps = 4), this._options = tt, pb.b.SetMatrixPrecision(!!tt.useHighPrecisionMatrix), this._caps = {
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
        }, tt.renderingCanvas && (this._renderingCanvas = tt.renderingCanvas), St.d.Log(`Babylon.js v${Jb.d.Version} - Null engine`);
        const jt = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (jt.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (jt.Blob = function() {})
      }
      createVertexBuffer(tt) {
        const jt = new Vb.e;
        return jt.references = 1, jt
      }
      createIndexBuffer(tt) {
        const jt = new Vb.e;
        return jt.references = 1, jt
      }
      clear(tt, jt, bt) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(tt, jt, bt) {
        this._cachedViewport = tt
      }
      createUniformBuffer(tt) {
        const jt = new Vb.e;
        return jt.references = 1, jt.EJ = tt instanceof Array ? tt.length * Float32Array.BYTES_PER_ELEMENT : tt.byteLength, jt
      }
      createDynamicUniformBuffer(tt) {
        return this.createUniformBuffer(tt)
      }
      updateUniformBuffer(tt, jt, bt, dt) {}
      bindUniformBufferBase(tt, jt, bt) {}
      bindUniformBlock(tt, jt, bt) {}
      createShaderProgram(tt, jt, bt, dt, qt) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(tt, jt) {
        return []
      }
      getAttributes(tt, jt) {
        return []
      }
      bindSamplers(tt) {
        this._currentEffect = null
      }
      enableEffect(tt) {
        tt = null !== tt && (0, Tb.c)(tt) ? tt.effect : tt, this._currentEffect = tt, tt && (tt.onBind && tt.onBind(tt), tt._onBindObservable && tt._onBindObservable.notifyObservers(tt))
      }
      setStateCullFaceType(tt, jt) {}
      setState(tt) {}
      setIntArray(tt, jt) {
        return !0
      }
      setIntArray2(tt, jt) {
        return !0
      }
      setIntArray3(tt, jt) {
        return !0
      }
      setIntArray4(tt, jt) {
        return !0
      }
      setFloatArray(tt, jt) {
        return !0
      }
      setFloatArray2(tt, jt) {
        return !0
      }
      setFloatArray3(tt, jt) {
        return !0
      }
      setFloatArray4(tt, jt) {
        return !0
      }
      setArray(tt, jt) {
        return !0
      }
      setArray2(tt, jt) {
        return !0
      }
      setArray3(tt, jt) {
        return !0
      }
      setArray4(tt, jt) {
        return !0
      }
      setMatrices(tt, jt) {
        return !0
      }
      setMatrix3x3(tt, jt) {
        return !0
      }
      setMatrix2x2(tt, jt) {
        return !0
      }
      setFloat(tt, jt) {
        return !0
      }
      setFloat2(tt, jt, bt) {
        return !0
      }
      setFloat3(tt, jt, bt, dt) {
        return !0
      }
      setBool(tt, jt) {
        return !0
      }
      setFloat4(tt, jt, bt, dt, qt) {
        return !0
      }
      setAlphaMode(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[bt] !== tt && (this.alphaState.setAlphaBlend(0 !== tt, 0), jt || this.setDepthWrite(0 === tt), this._alphaMode[bt] = tt)
      }
      bindBuffers(tt, jt, bt) {}
      wipeCaches(tt) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, tt && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(tt, jt, bt, dt) {}
      drawElementsType(tt, jt, bt, dt) {}
      drawArraysType(tt, jt, bt, dt) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(tt) {}
      createTexture(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Wt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Dt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const Qt = new Oj.d(this, 1),
          Ct = String(tt);
        return Qt.url = Ct, Qt.generateMipMaps = !jt, Qt.samplingMode = qt, Qt.invertY = bt, Qt.baseWidth = this._options.textureSize, Qt.baseHeight = this._options.textureSize, Qt.width = this._options.textureSize, Qt.height = this._options.textureSize, Dt && (Qt.format = Dt), Wt && (Qt._buffer = Wt), Qt.isReady = !0, Kt && setTimeout((() => {
          Kt(Qt)
        })), this._internalTexturesCache.push(Qt), Qt
      }
      _createHardwareRenderTargetWrapper(tt, jt, bt) {
        const dt = new Ib.c(tt, jt, bt, this);
        return this._renderTargetWrapperCache.push(dt), dt
      }
      createRenderTargetTexture(tt, jt) {
        const bt = this._createHardwareRenderTargetWrapper(!1, !1, tt),
          dt = {};
        void 0 !== jt && "object" === typeof jt ? (dt.generateMipMaps = jt.generateMipMaps, dt.generateDepthBuffer = void 0 === jt.generateDepthBuffer || jt.generateDepthBuffer, dt.generateStencilBuffer = dt.generateDepthBuffer && jt.generateStencilBuffer, dt.type = void 0 === jt.type ? 0 : jt.type, dt.samplingMode = void 0 === jt.samplingMode ? 3 : jt.samplingMode) : (dt.generateMipMaps = jt, dt.generateDepthBuffer = !0, dt.generateStencilBuffer = !1, dt.type = 0, dt.samplingMode = 3);
        const qt = new Oj.d(this, 5);
        bt.setTexture(qt);
        const Kt = tt.width || tt,
          Wt = tt.height || tt;
        return bt._generateDepthBuffer = dt.generateDepthBuffer, bt._generateStencilBuffer = !!dt.generateStencilBuffer, qt.baseWidth = Kt, qt.baseHeight = Wt, qt.width = Kt, qt.height = Wt, qt.isReady = !0, qt.samples = 1, qt.generateMipMaps = !!dt.generateMipMaps, qt.samplingMode = dt.samplingMode, qt.type = dt.type, this._internalTexturesCache.push(qt), bt
      }
      createMultiviewRenderTargetTexture(tt, jt) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const bt = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: tt,
            height: jt
          }),
          dt = new Oj.d(this, 5, !0);
        return dt.baseWidth = tt, dt.baseHeight = jt, dt.width = tt, dt.height = jt, dt.isMultiview = !0, dt.isReady = !0, dt.format = 5, dt.samples = 1, bt.setTextures(dt), bt
      }
      bindMultiviewFramebuffer(tt) {
        this.bindFramebuffer(tt, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(tt, jt) {
        const bt = this._createHardwareRenderTargetWrapper(!1, !0, tt),
          dt = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...jt
          };
        dt.generateStencilBuffer = dt.generateDepthBuffer && dt.generateStencilBuffer, (1 !== dt.type || this._caps.textureFloatLinearFiltering) && (2 !== dt.type || this._caps.textureHalfFloatLinearFiltering) || (dt.samplingMode = 1), bt._generateDepthBuffer = dt.generateDepthBuffer, bt._generateStencilBuffer = !!dt.generateStencilBuffer;
        const qt = new Oj.d(this, 5);
        return qt.baseWidth = tt, qt.baseHeight = tt, qt.width = tt, qt.height = tt, qt.isReady = !0, qt.isCube = !0, qt.samples = 1, qt.generateMipMaps = !!dt.generateMipMaps, qt.samplingMode = dt.samplingMode, qt.type = dt.type, this._internalTexturesCache.push(qt), bt
      }
      updateTextureSamplingMode(tt, jt) {
        jt.samplingMode = tt
      }
      createRawTexture(tt, jt, bt, dt, qt, Kt, Wt) {
        let Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Qt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Ct = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Jt = new Oj.d(this, 3);
        return Jt.baseWidth = jt, Jt.baseHeight = bt, Jt.width = jt, Jt.height = bt, Jt.format = dt, Jt.generateMipMaps = qt, Jt.samplingMode = Wt, Jt.invertY = Kt, Jt._compression = Dt, Jt.type = Qt, Jt._useSRGBBuffer = Ct, this._doNotHandleContextLost || (Jt._bufferView = tt), Jt
      }
      updateRawTexture(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        tt && (tt._bufferView = jt, tt.format = bt, tt.invertY = dt, tt._compression = qt, tt.type = Kt, tt._useSRGBBuffer = Wt)
      }
      bindFramebuffer(tt, jt, bt, dt, qt) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = tt, this._currentFramebuffer = null, this._cachedViewport && !qt && this.setViewport(this._cachedViewport, bt, dt)
      }
      unBindFramebuffer(tt) {
        let jt = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, jt && jt(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(tt) {
        const jt = new Vb.e;
        return jt.references = 1, jt.EJ = 1, jt
      }
      updateDynamicTexture(tt, jt, bt) {}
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
      updateDynamicIndexBuffer(tt, jt) {}
      updateDynamicVertexBuffer(tt, jt, bt, dt) {}
      _bindTextureDirectly(tt, jt) {
        return this._boundTexturesCache[this._activeChannel] !== jt && (this._boundTexturesCache[this._activeChannel] = jt, !0)
      }
      _bindTexture(tt, jt) {
        tt < 0 || this._bindTextureDirectly(0, jt)
      }
      _deleteBuffer(tt) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(tt) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(tt, jt, bt, dt, qt) {}
      _uploadDataToTextureDirectly(tt, jt) {}
      _uploadArrayBufferViewToTexture(tt, jt) {}
      _uploadImageToTexture(tt, jt) {}
    }
    bt(41837), bt(41887), bt(41829);
    async function rb(tt) {
      const jt = tt.getInternalTexture();
      if (!jt || 1 !== jt.source) return null;
      if (jt.invertY) {
        const jt = tt.Hx()?.HI();
        if (!(jt instanceof ob)) return null
      }
      const bt = jt._buffer;
      let dt, Kt = tt.mimeType;
      try {
        bt ? ArrayBuffer.isView(bt) ? dt = bt.buffer.slice(bt.byteOffset, bt.byteOffset + bt.byteLength) : bt instanceof ArrayBuffer ? dt = bt : bt instanceof Blob ? (dt = await bt.arrayBuffer(), Kt = bt.type || Kt) : "string" === typeof bt ? (dt = await qt.Tools.LoadFileAsync(bt), Kt = (0, Qt.e)(bt) || Kt) : "undefined" !== typeof HTMLImageElement && bt instanceof HTMLImageElement && (dt = await qt.Tools.LoadFileAsync(bt.src), Kt = (0, Qt.e)(bt.src) || Kt) : (dt = await qt.Tools.LoadFileAsync(jt.url), Kt = (0, Qt.e)(jt.url) || Kt)
      } catch {
        return null
      }
      if (dt && !Kt && jt.url) {
        const tt = jt.url.match(/^data:([^;,]+)/);
        Kt = tt ? tt[1] : (0, Qt.e)(jt.url)
      }
      return dt && Kt ? {
        data: dt,
        mimeType: Kt
      } : null
    }
    const ib = 1e-6,
      Rb = new ot.Color3(.04, .04, .04),
      zb = 1024,
      lb = ot.Color3.White(),
      Bb = ot.Color3.BlackReadOnly;

    function Yb(tt) {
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

    function Nb(tt, jt, bt) {
      if (jt < Rb.r) return 0;
      const dt = Rb.r,
        qt = tt * bt / (1 - Rb.r) + jt - 2 * Rb.r,
        Kt = qt * qt - 4 * dt * (Rb.r - jt);
      return Rt.Clamp((-qt + Math.sqrt(Kt)) / (2 * dt), 0, 1)
    }

    function vb(tt) {
      const jt = tt.diffuseColor.toLinearSpace(tt.Hx().HI().useExactSrgbConversions).scale(.5),
        bt = tt.alpha,
        dt = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ht.n(0, 1),
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ht.n(0, .1),
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ht.n(0, .1),
            qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ht.n(1300, .1);
          return function(tt, jt, bt, dt, qt) {
            return (1 - tt) * (1 - tt) * (1 - tt) * jt + 3 * (1 - tt) * (1 - tt) * tt * bt + 3 * (1 - tt) * tt * tt * dt + tt * tt * tt * qt
          }(Math.pow(tt / qt.x, .333333), jt.y, bt.y, dt.y, qt.y)
        }(Rt.Clamp(tt.specularPower, 0, zb));
      return {
        baseColorFactor: [jt.r, jt.g, jt.b, bt],
        metallicFactor: 0,
        roughnessFactor: dt
      }
    }

    function Ob(tt, jt) {
      jt.needAlphaBlending() ? tt.alphaMode = "BLEND" : jt.needAlphaTesting() && (tt.alphaMode = "MASK", tt.alphaCutoff = jt.alphaCutOff)
    }

    function Sb(tt, jt, bt) {
      const dt = new Uint8Array(tt * jt * 4);
      for (let qt = 0; qt < dt.length; qt += 4) dt[qt] = dt[qt + 1] = dt[qt + 2] = dt[qt + 3] = 255;
      return Bt.d.CreateRGBATexture(dt, tt, jt, bt)
    }

    function Mb(tt) {
      if (tt instanceof Uint8Array) {
        const jt = tt.length,
          bt = new Float32Array(tt.length);
        for (let dt = 0; dt < jt; ++dt) bt[dt] = tt[dt] / 255;
        return bt
      }
      if (tt instanceof Float32Array) return tt;
      throw new Error("Unsupported pixel format!")
    }
    class Hb {
      constructor(tt) {
        this._exporter = tt, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(tt) {
        return tt ? this._textureMap.get(tt.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(tt, jt) {
        const bt = vb(tt),
          dt = {
            name: tt.name
          };
        if (null == tt.backFaceCulling || tt.backFaceCulling || (tt.twoSidedLighting || qt.Tools.Warn(tt.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), dt.doubleSided = !0), jt) {
          const jt = [],
            qt = tt.diffuseTexture;
          qt && jt.push(this.exportTextureAsync(qt).then((tt => {
            tt && (bt.baseColorTexture = tt)
          })));
          const Kt = tt.bumpTexture;
          Kt && jt.push(this.exportTextureAsync(Kt).then((tt => {
            tt && (dt.normalTexture = tt, 1 !== Kt.level && (dt.normalTexture.scale = Kt.level))
          })));
          const Wt = tt.emissiveTexture;
          Wt && (dt.emissiveFactor = [1, 1, 1], jt.push(this.exportTextureAsync(Wt).then((tt => {
            tt && (dt.emissiveTexture = tt)
          }))));
          const Dt = tt.ambientTexture;
          Dt && jt.push(this.exportTextureAsync(Dt).then((tt => {
            if (tt) {
              const jt = {
                index: tt.index
              };
              dt.occlusionTexture = jt
            }
          }))), jt.length > 0 && (this._exporter._materialNeedsUVsSet.add(tt), await Promise.all(jt))
        }(tt.alpha < 1 || tt.opacityTexture) && (tt.alphaMode === Yt.c.ALPHA_COMBINE ? dt.alphaMode = "BLEND" : qt.Tools.Warn(tt.name + ": glTF 2.0 does not support alpha mode: " + tt.alphaMode.toString())), tt.emissiveColor && !tt.emissiveColor.equalsWithEpsilon(Bb, ib) && (dt.emissiveFactor = tt.emissiveColor.RKt()), dt.pbrMetallicRoughness = bt, Ob(dt, tt), await this._finishMaterialAsync(dt, tt);
        const Kt = this._exporter._materials;
        return Kt.push(dt), Kt.length - 1
      }
      async _finishMaterialAsync(tt, jt) {
        const bt = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", tt, jt),
          dt = [];
        for (const qt of bt) dt.push(this.exportTextureAsync(qt));
        await Promise.all(dt), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", tt, jt)
      }
      _resizeTexturesToSameDimensions(tt, jt, bt) {
        const dt = tt ? tt.getSize() : {
            width: 0,
            height: 0
          },
          qt = jt ? jt.getSize() : {
            width: 0,
            height: 0
          };
        let Kt, Wt;
        return dt.width < qt.width ? (Kt = tt && tt instanceof lt.b ? zt.j.CreateResizedCopy(tt, qt.width, qt.height, !0) : Sb(qt.width, qt.height, bt), Wt = jt) : dt.width > qt.width ? (Wt = jt && jt instanceof lt.b ? zt.j.CreateResizedCopy(jt, dt.width, dt.height, !0) : Sb(dt.width, dt.height, bt), Kt = tt) : (Kt = tt, Wt = jt), {
          texture1: Kt,
          texture2: Wt
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(tt, jt, bt) {
        const dt = new Array;
        if (!tt && !jt) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const qt = tt ? tt.Hx() : jt ? jt.Hx() : null;
        if (qt) {
          const Kt = this._resizeTexturesToSameDimensions(tt, jt, qt),
            Wt = Kt.texture1?.getSize();
          let Dt, Qt;
          const Ct = Wt.width,
            Jt = Wt.height,
            Vt = await Kt.texture1.readPixels(),
            pt = await Kt.texture2.readPixels();
          if (!Vt) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Dt = Mb(Vt), !pt) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          Qt = Mb(pt);
          const It = Qt.byteLength,
            Tt = new Uint8Array(It),
            nt = new Uint8Array(It),
            rt = 4,
            it = new ot.Color3(0, 0, 0);
          let Rt = 0,
            zt = 0;
          for (let tt = 0; tt < Jt; ++tt)
            for (let jt = 0; jt < Ct; ++jt) {
              const dt = (Ct * tt + jt) * rt,
                Wt = {
                  diffuseColor: new ot.Color3(Dt[dt], Dt[dt + 1], Dt[dt + 2]).toLinearSpace(qt.HI().useExactSrgbConversions).multiply(bt.diffuseColor),
                  specularColor: new ot.Color3(Qt[dt], Qt[dt + 1], Qt[dt + 2]).toLinearSpace(qt.HI().useExactSrgbConversions).multiply(bt.specularColor),
                  glossiness: Qt[dt + 3] * bt.glossiness
                },
                Jt = this._convertSpecularGlossinessToMetallicRoughness(Wt);
              it.r = Math.max(it.r, Jt.baseColor.r), it.g = Math.max(it.g, Jt.baseColor.g), it.b = Math.max(it.b, Jt.baseColor.b), Rt = Math.max(Rt, Jt.metallic), zt = Math.max(zt, Jt.roughness), nt[dt] = 255 * Jt.baseColor.r, nt[dt + 1] = 255 * Jt.baseColor.g, nt[dt + 2] = 255 * Jt.baseColor.b, nt[dt + 3] = Kt.texture1.hasAlpha ? 255 * Dt[dt + 3] : 255, Tt[dt] = 0, Tt[dt + 1] = 255 * Jt.roughness, Tt[dt + 2] = 255 * Jt.metallic, Tt[dt + 3] = 255
            }
          const lt = {
            baseColor: it,
            metallic: Rt,
            roughness: zt
          };
          let Bt = !1,
            Yt = !1;
          for (let tt = 0; tt < Jt; ++tt)
            for (let jt = 0; jt < Ct; ++jt) {
              const bt = (Ct * tt + jt) * rt;
              nt[bt] /= lt.baseColor.r > ib ? lt.baseColor.r : 1, nt[bt + 1] /= lt.baseColor.g > ib ? lt.baseColor.g : 1, nt[bt + 2] /= lt.baseColor.b > ib ? lt.baseColor.b : 1;
              const dt = ot.Color3.FromInts(nt[bt], nt[bt + 1], nt[bt + 2]).toGammaSpace(qt.HI().useExactSrgbConversions);
              nt[bt] = 255 * dt.r, nt[bt + 1] = 255 * dt.g, nt[bt + 2] = 255 * dt.b, dt.equalsWithEpsilon(lb, ib) || (Yt = !0), Tt[bt + 1] /= lt.roughness > ib ? lt.roughness : 1, Tt[bt + 2] /= lt.metallic > ib ? lt.metallic : 1;
              ot.Color3.FromInts(255, Tt[bt + 1], Tt[bt + 2]).equalsWithEpsilon(lb, ib) || (Bt = !0)
            }
          return Bt && dt.push((0, Nt.EncodeImageAsync)(Tt, Ct, Jt).then((tt => {
            lt.metallicRoughnessTextureData = tt
          }))), Yt && dt.push((0, Nt.EncodeImageAsync)(nt, Ct, Jt).then((tt => {
            lt.baseColorTextureData = tt
          }))), await Promise.all(dt).then((() => lt))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(tt) {
        const jt = this._getPerceivedBrightness(tt.diffuseColor),
          bt = this._getPerceivedBrightness(tt.specularColor),
          dt = 1 - this._getMaxComponent(tt.specularColor),
          qt = Nb(jt, bt, dt),
          Kt = tt.diffuseColor.scale(dt / (1 - Rb.r) / Math.max(1 - qt, ib)),
          Wt = tt.specularColor.subtract(Rb.scale(1 - qt)).scale(1 / Math.max(qt, ib));
        let Dt = ot.Color3.Lerp(Kt, Wt, qt * qt);
        Dt = Dt.clampToRef(0, 1, Dt);
        return {
          baseColor: Dt,
          metallic: qt,
          roughness: 1 - tt.glossiness
        }
      }
      _getPerceivedBrightness(tt) {
        return Math.sqrt(.299 * tt.r * tt.r + .587 * tt.g * tt.g + .114 * tt.b * tt.b)
      }
      _getMaxComponent(tt) {
        return Math.max(tt.r, Math.max(tt.g, tt.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = [],
          Jt = {
            baseColor: tt,
            metallic: jt,
            roughness: bt
          };
        if (Qt)
          if (Wt instanceof Aj) {
            if (Wt.geometryOpacityTexture) {
              const tt = dt && dt.getInternalTexture() ? dt.getInternalTexture().uniqueId : 0,
                jt = Wt.geometryOpacityTexture && Wt.geometryOpacityTexture.getInternalTexture() ? Wt.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                bt = Number(`${tt}${jt}`),
                qt = this._textureMap.get(bt);
              qt ? Dt.baseColorTexture = qt : Ct.push(Db("baseColorOpacityTexture", Cb(dt ? ab(dt, 0) : Qb(1), dt ? ab(dt, 1) : Qb(1), dt ? ab(dt, 2) : Qb(1), ab(Wt.geometryOpacityTexture, 0)), Wt.Hx()).then((async tt => {
                const jt = await this.exportTextureAsync(tt, bt);
                jt && (Dt.baseColorTexture = jt)
              })))
            } else dt && Ct.push(this.exportTextureAsync(dt).then((tt => {
              tt && (Dt.baseColorTexture = tt)
            })));
            if (Wt._useMetallicFromMetallicTextureBlue && qt) Ct.push(this.exportTextureAsync(qt).then((tt => {
              tt && (Dt.metallicRoughnessTexture = tt)
            })));
            else if (Kt || qt) {
              const tt = qt && qt.getInternalTexture() ? qt.getInternalTexture().uniqueId : 0,
                jt = Kt && Kt.getInternalTexture() ? Kt.getInternalTexture().uniqueId : 0,
                bt = Number(`${tt}${jt}`),
                dt = this._textureMap.get(bt);
              dt ? Dt.metallicRoughnessTexture = dt : Ct.push(Db("MetalRoughTexture", Cb(Wt.ambientOcclusionTexture ? ab(Wt.ambientOcclusionTexture, 0) : Qb(1), Kt ? ab(Kt, 0) : Qb(1), qt ? ab(qt, 0) : Qb(1)), Wt.Hx()).then((async tt => {
                const jt = await this.exportTextureAsync(tt, bt);
                jt && (Dt.metallicRoughnessTexture = jt)
              })))
            }
          } else dt && Ct.push(this.exportTextureAsync(dt).then((tt => {
            tt && (Dt.baseColorTexture = tt)
          }))), qt && Ct.push(this.exportTextureAsync(qt).then((tt => {
            tt && (Dt.metallicRoughnessTexture = tt)
          })));
        return Ct.length > 0 && (this._exporter._materialNeedsUVsSet.add(Wt), await Promise.all(Ct)), Jt
      }
      _getTextureSampler(tt) {
        const jt = {};
        if (!tt || !(tt instanceof lt.b)) return jt;
        const bt = this._getGLTFTextureWrapMode(tt.wrapU);
        10497 !== bt && (jt.wrapS = bt);
        const dt = this._getGLTFTextureWrapMode(tt.wrapV);
        switch (10497 !== dt && (jt.wrapT = dt), tt.samplingMode) {
          case lt.b.LINEAR_LINEAR:
            jt.magFilter = 9729, jt.minFilter = 9729;
            break;
          case lt.b.LINEAR_NEAREST:
            jt.magFilter = 9729, jt.minFilter = 9728;
            break;
          case lt.b.NEAREST_LINEAR:
            jt.magFilter = 9728, jt.minFilter = 9729;
            break;
          case lt.b.NEAREST_LINEAR_MIPLINEAR:
            jt.magFilter = 9728, jt.minFilter = 9987;
            break;
          case lt.b.NEAREST_NEAREST:
            jt.magFilter = 9728, jt.minFilter = 9728;
            break;
          case lt.b.NEAREST_LINEAR_MIPNEAREST:
            jt.magFilter = 9728, jt.minFilter = 9985;
            break;
          case lt.b.LINEAR_NEAREST_MIPNEAREST:
            jt.magFilter = 9729, jt.minFilter = 9984;
            break;
          case lt.b.LINEAR_NEAREST_MIPLINEAR:
            jt.magFilter = 9729, jt.minFilter = 9986;
            break;
          case lt.b.NEAREST_NEAREST_MIPLINEAR:
            jt.magFilter = 9728, jt.minFilter = 9986;
            break;
          case lt.b.LINEAR_LINEAR_MIPLINEAR:
            jt.magFilter = 9729, jt.minFilter = 9987;
            break;
          case lt.b.LINEAR_LINEAR_MIPNEAREST:
            jt.magFilter = 9729, jt.minFilter = 9985;
            break;
          case lt.b.NEAREST_NEAREST_MIPNEAREST:
            jt.magFilter = 9728, jt.minFilter = 9984
        }
        return jt
      }
      _getGLTFTextureWrapMode(tt) {
        switch (tt) {
          case lt.b.WRAP_ADDRESSMODE:
            return 10497;
          case lt.b.CLAMP_ADDRESSMODE:
            return 33071;
          case lt.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return qt.Tools.Error(`Unsupported Texture Wrap Mode ${tt}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(tt, jt, bt) {
        const dt = {
            diffuseColor: tt._albedoColor,
            specularColor: tt._reflectivityColor,
            glossiness: tt._microSurface
          },
          qt = tt._albedoTexture,
          Kt = tt._reflectivityTexture,
          Wt = tt._useMicroSurfaceFromReflectivityMapAlpha;
        if (Kt && !Wt) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((qt || Kt) && bt) {
          this._exporter._materialNeedsUVsSet.add(tt);
          const bt = this._exportTextureSampler(qt || Kt),
            Wt = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(qt, Kt, dt),
            Dt = this._exporter._textures;
          if (Wt.baseColorTextureData) {
            const tt = await this._exportImageAsync(`baseColor${Dt.length}`, Wt.baseColorTextureData);
            jt.baseColorTexture = this._exportTextureInfo(tt, bt, qt?.coordinatesIndex)
          }
          if (Wt.metallicRoughnessTextureData) {
            const tt = await this._exportImageAsync(`metallicRoughness${Dt.length}`, Wt.metallicRoughnessTextureData);
            jt.metallicRoughnessTexture = this._exportTextureInfo(tt, bt, Kt?.coordinatesIndex)
          }
          return Wt
        }
        return this._convertSpecularGlossinessToMetallicRoughness(dt)
      }
      async exportPBRMaterialAsync(tt, jt) {
        const bt = {},
          dt = {
            name: tt.name
          },
          qt = tt.isMetallicWorkflow();
        if (qt) {
          const jt = tt._albedoColor,
            dt = tt.alpha;
          jt && (bt.baseColorFactor = [jt.r, jt.g, jt.b, dt])
        }
        const Kt = qt ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(tt._albedoColor, tt._metallic, tt._roughness, tt._albedoTexture, tt._metallicTexture, tt._metallicTexture, tt, bt, jt) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(tt, bt, jt);
        await this._setMetallicRoughnessPbrMaterialAsync(Kt, tt, dt, bt, jt), await this._finishMaterialAsync(dt, tt);
        const Wt = this._exporter._materials;
        return Wt.push(dt), Wt.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(tt, jt, bt, dt, Kt) {
        if (Ob(bt, jt), tt.baseColor.equalsWithEpsilon(lb, ib) && Rt.WithinEpsilon(jt.alpha, 1, ib) || (dt.baseColorFactor = [tt.baseColor.r, tt.baseColor.g, tt.baseColor.b, jt.alpha]), null != tt.metallic && 1 !== tt.metallic && (dt.metallicFactor = tt.metallic), null != tt.roughness && 1 !== tt.roughness && (dt.roughnessFactor = tt.roughness), null == jt.backFaceCulling || jt.backFaceCulling || (jt._twoSidedLighting || qt.Tools.Warn(jt.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), bt.doubleSided = !0), Kt) {
          const tt = [],
            qt = jt instanceof Bj ? jt._bumpTexture : jt.geometryNormalTexture;
          qt && tt.push(this.exportTextureAsync(qt).then((tt => {
            tt && (bt.normalTexture = tt, 1 !== qt.level && (bt.normalTexture.scale = qt.level))
          })));
          const Kt = jt instanceof Bj ? jt._ambientTexture : jt.ambientOcclusionTexture;
          Kt && tt.push(new Promise((async tt => {
            if (jt instanceof Aj && dt.metallicRoughnessTexture) {
              const jt = this._exportTextureSampler(Kt),
                bt = this._exporter._textures[dt.metallicRoughnessTexture.index].source,
                qt = this._exportTextureInfo(bt, jt, Kt.coordinatesIndex);
              return this._textureMap.set(Kt.uniqueId, qt), this._exporter._extensionsPostExportTextures("exporter", qt, Kt), tt(qt)
            }
            return tt(await this.exportTextureAsync(Kt))
          })).then((async tt => {
            if (tt) {
              const dt = {
                index: tt.index,
                texCoord: tt.texCoord,
                extensions: tt.extensions
              };
              bt.occlusionTexture = dt, dt.strength = jt instanceof Bj ? jt._ambientTextureStrength : jt.ambientOcclusionTexture.level
            }
          })));
          const Wt = jt instanceof Bj ? jt._emissiveTexture : jt.emissionColorTexture;
          Wt && tt.push(this.exportTextureAsync(Wt).then((tt => {
            tt && (bt.emissiveTexture = tt)
          }))), tt.length > 0 && (this._exporter._materialNeedsUVsSet.add(jt), await Promise.all(tt))
        }
        const Wt = jt instanceof Bj ? jt._emissiveColor : jt.emissionColor;
        Wt.equalsWithEpsilon(Bb, ib) || (bt.emissiveFactor = Wt.RKt()), bt.pbrMetallicRoughness = dt
      }
      async exportOpenPBRMaterialAsync(tt, jt) {
        const bt = {},
          dt = {
            name: tt.name
          },
          qt = tt.baseColor,
          Kt = tt.geometryOpacity;
        qt && (bt.baseColorFactor = [qt.r, qt.g, qt.b, Kt]);
        const Wt = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(tt.baseColor, tt.baseMetalness, tt.specularRoughness, tt.baseColorTexture, tt.baseMetalnessTexture, tt.specularRoughnessTexture, tt, bt, jt);
        await this._setMetallicRoughnessPbrMaterialAsync(Wt, tt, dt, bt, jt), await this._finishMaterialAsync(dt, tt);
        const Dt = this._exporter._materials;
        return Dt.push(dt), Dt.length - 1
      }
      async exportTextureAsync(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = this._textureMap.get(jt ?? tt.uniqueId);
        if (bt) return bt;
        const dt = this._exportTextureSampler(tt),
          qt = await this._exportTextureImageAsync(tt);
        return bt = this._exportTextureInfo(qt, dt, tt.coordinatesIndex), this._textureMap.set(jt ?? tt.uniqueId, bt), this._exporter._extensionsPostExportTextures("exporter", bt, tt), bt
      }
      async _exportTextureImageAsync(tt) {
        const jt = tt.mimeType ?? "none",
          bt = this._internalTextureToImage,
          dt = tt.getInternalTexture().uniqueId;
        bt[dt] = bt[dt] || {};
        let Kt = bt[dt][jt];
        return void 0 === Kt && (Kt = (async () => {
          const bt = await rb(tt);
          if (bt && Yb(bt.mimeType) && ("none" === jt || bt.mimeType === jt)) return await this._exportImageAsync(tt.name, new Blob([bt.data], {
            type: bt.mimeType
          }));
          let dt = "image/png";
          "none" !== jt && (Yb(jt) ? dt = jt : (dt = "image/png", qt.Tools.Warn(`Unsupported media type: ${jt}. Exporting texture as PNG.`)));
          const Kt = tt.getSize(),
            Wt = await (0, zt.h)(tt),
            Dt = await (0, Nt.EncodeImageAsync)(Wt, Kt.width, Kt.height, dt);
          return await this._exportImageAsync(tt.name, Dt)
        })(), bt[dt][jt] = Kt), await Kt
      }
      async _exportImageAsync(tt, jt) {
        const bt = this._exporter._images;
        let dt;
        if (this._exporter._shouldUseGlb) {
          dt = {
            name: tt,
            mimeType: jt.type,
            bufferView: void 0
          };
          const bt = await jt.arrayBuffer(),
            qt = this._exporter._bufferManager.createBufferView(new Uint8Array(bt));
          this._exporter._bufferManager.setBufferView(dt, qt)
        } else {
          const Kt = tt.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Wt = function(tt) {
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
            }(jt.type);
          let Dt = Kt + Wt;
          bt.some((tt => tt.uri === Dt)) && (Dt = `${Kt}_${qt.Tools.RandomId()}${Wt}`), dt = {
            name: tt,
            uri: Dt
          }, this._exporter._imageData[Dt] = jt
        }
        return bt.push(dt), bt.length - 1
      }
      _exportTextureInfo(tt, jt, bt) {
        const dt = this._exporter._textures;
        let qt = dt.findIndex((bt => bt.sampler == jt && bt.source === tt)); - 1 === qt && (qt = dt.length, dt.push({
          source: tt,
          sampler: jt
        }));
        const Kt = {
          index: qt
        };
        return bt && (Kt.texCoord = bt), Kt
      }
      _exportTextureSampler(tt) {
        const jt = this._getTextureSampler(tt),
          bt = this._exporter._samplers,
          dt = bt.findIndex((tt => tt.minFilter === jt.minFilter && tt.magFilter === jt.magFilter && tt.wrapS === jt.wrapS && tt.wrapT === jt.wrapT));
        return -1 !== dt ? dt : (bt.push(jt), bt.length - 1)
      }
    }
    var cb = bt(41873),
      sb = bt(42022);
    (0, sb.e)();
    var mb = bt(38553);
    const eb = dt.Matrix.Compose(new dt.sI(-1, 1, 1), dt.Quaternion.Identity(), dt.sI.Zero());

    function Ub(tt, jt) {
      if (!(tt instanceof Vt.c)) return !1;
      if (jt) {
        if (!tt.getWorldMatrix().equalsWithEpsilon(dt.Matrix.IdentityReadOnly, mb.b)) return !1
      } else {
        if (!tt.getWorldMatrix().multiplyToRef(eb, dt.TmpVectors.Matrix[0]).equalsWithEpsilon(dt.Matrix.IdentityReadOnly, mb.b)) return !1
      }
      return !(tt instanceof pt.e && tt.geometry)
    }
    const Gb = dt.sI.ZeroReadOnly,
      xb = dt.Quaternion.Identity(),
      hb = dt.sI.OneReadOnly,
      Zb = new dt.sI(-1, 1, 1);

    function Pb(tt, jt) {
      const {
        byteOffset: bt,
        byteStride: dt,
        type: qt,
        normalized: Kt
      } = tt, Wt = tt.getSize(), Dt = jt.reduce(((tt, jt) => jt.getTotalVertices() > tt ? jt.getTotalVertices() : tt), -Number.MAX_VALUE);
      return {
        byteOffset: bt,
        byteStride: dt,
        componentCount: Wt,
        type: qt,
        count: Dt * Wt,
        normalized: Kt,
        totalVertices: Dt,
        kind: tt.getKind()
      }
    }

    function ub(tt) {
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

    function gb(tt) {
      switch (tt) {
        case Jt.g.PositionKind:
        case Jt.g.NormalKind:
        case Jt.g.TangentKind:
        case Jt.g.ColorKind:
        case Jt.g.MatricesIndicesKind:
        case Jt.g.MatricesIndicesExtraKind:
        case Jt.g.MatricesWeightsKind:
        case Jt.g.MatricesWeightsExtraKind:
        case Jt.g.UVKind:
        case Jt.g.UV2Kind:
        case Jt.g.UV3Kind:
        case Jt.g.UV4Kind:
        case Jt.g.UV5Kind:
        case Jt.g.UV6Kind:
          return !0
      }
      return !1
    }

    function Xb(tt) {
      const jt = Math.sqrt(tt.x * tt.x + tt.y * tt.y + tt.z * tt.z);
      jt > 0 && (tt.x /= jt, tt.y /= jt, tt.z /= jt)
    }

    function Eb(tt) {
      return tt.x *= -1, tt
    }

    function Fb(tt) {
      if (tt.x * tt.x + tt.y * tt.y > .5) {
        const jt = Math.abs(tt.x),
          bt = Math.abs(tt.y);
        if (jt > bt) {
          const bt = Math.sign(tt.x);
          tt.x = jt, tt.y *= -bt, tt.z *= -bt, tt.w *= bt
        } else {
          const jt = Math.sign(tt.y);
          tt.x *= -jt, tt.y = bt, tt.z *= jt, tt.w *= -jt
        }
      } else {
        const jt = Math.abs(tt.z),
          bt = Math.abs(tt.w);
        if (jt > bt) {
          const bt = Math.sign(tt.z);
          tt.x *= -bt, tt.y *= bt, tt.z = jt, tt.w *= -bt
        } else {
          const jt = Math.sign(tt.w);
          tt.x *= jt, tt.y *= -jt, tt.z *= -jt, tt.w = bt
        }
      }
      return tt
    }

    function yb(tt) {
      tt.ljt(-tt.z, tt.w, tt.x, -tt.y)
    }

    function Lb(tt, jt) {
      const bt = dt.sI.FromArrayToRef(jt.translation || [0, 0, 0], 0, dt.TmpVectors.sI[0]),
        qt = dt.Quaternion.FromArrayToRef(jt.rotation || [0, 0, 0, 1], 0, dt.TmpVectors.Quaternion[0]),
        Kt = dt.Matrix.ComposeToRef(hb, qt, bt, dt.TmpVectors.Matrix[0]),
        Wt = dt.sI.FromArrayToRef(tt.translation || [0, 0, 0], 0, dt.TmpVectors.sI[2]),
        Dt = dt.Quaternion.FromArrayToRef(tt.rotation || [0, 0, 0, 1], 0, dt.TmpVectors.Quaternion[1]),
        Qt = dt.Matrix.ComposeToRef(hb, Dt, Wt, dt.TmpVectors.Matrix[1]);
      Kt.multiplyToRef(Qt, Qt), Qt.decompose(void 0, qt, bt), bt.equalsWithEpsilon(Gb, mb.b) ? delete jt.translation : jt.translation = bt.RKt(), qt.equalsWithEpsilon(xb, mb.b) ? delete jt.rotation : jt.rotation = qt.RKt(), jt.scale && delete jt.scale
    }

    function kb(tt, jt) {
      if (!(jt instanceof Vt.c)) return !1;
      if (!(1 === jt.getChildren().length && 0 === tt.getChildren().length && tt.parent === jt)) return !1;
      const bt = tt.Hx(),
        dt = tt instanceof sb.i && !bt.useRightHandedSystem ? Zb : hb;
      return !!jt.iJ.equalsWithEpsilon(dt, mb.b) || (St.d.Warn(`Cannot collapse node ${tt.name} into parent node ${jt.name} with modified scaling.`), !1)
    }

    function fb(tt) {
      if (tt instanceof Array) {
        const jt = new Float32Array(tt);
        return new Uint8Array(jt.buffer, jt.byteOffset, jt.byteLength)
      }
      return ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt)
    }

    function wb(tt, jt) {
      for (const [bt, dt] of Object.entries(tt)) {
        const qt = jt[bt];
        (Array.isArray(dt) && Array.isArray(qt) && Ab(dt, qt) || dt === qt) && delete tt[bt]
      }
      return tt
    }

    function Ab(tt, jt) {
      return tt.length === jt.length && tt.every(((tt, bt) => tt === jt[bt]))
    }
    const td = new Map([
      [Int8Array, (tt, jt, bt) => tt.setInt8(jt, bt)],
      [Uint8Array, (tt, jt, bt) => tt.setUint8(jt, bt)],
      [Uint8ClampedArray, (tt, jt, bt) => tt.setUint8(jt, bt)],
      [Int16Array, (tt, jt, bt) => tt.setInt16(jt, bt, !0)],
      [Uint16Array, (tt, jt, bt) => tt.setUint16(jt, bt, !0)],
      [Int32Array, (tt, jt, bt) => tt.setInt32(jt, bt, !0)],
      [Uint32Array, (tt, jt, bt) => tt.setUint32(jt, bt, !0)],
      [Float32Array, (tt, jt, bt) => tt.setFloat32(jt, bt, !0)],
      [Float64Array, (tt, jt, bt) => tt.setFloat64(jt, bt, !0)]
    ]);
    class jd {
      writeTypedArray(tt) {
        this._checkGrowBuffer(tt.byteLength);
        const jt = td.get(tt.constructor);
        for (let bt = 0; bt < tt.length; bt++) jt(this._dataView, this._byteOffset, tt[bt]), this._byteOffset += tt.BYTES_PER_ELEMENT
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
        const jt = this.byteOffset + tt;
        if (jt > this._data.byteLength) {
          const tt = new Uint8Array(2 * jt);
          tt.set(this._data), this._data = tt, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function bd(tt) {
      return tt % 4 === 0 ? 4 : tt % 2 === 0 ? 2 : 1
    }
    class dd {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(tt) {
        let jt = 0;
        this._bufferViewToData.forEach((tt => {
          jt += tt.byteLength
        }));
        const bt = new jd(jt),
          dt = Array.from(this._bufferViewToData.keys()).sort(((tt, jt) => bd(jt.byteLength) - bd(tt.byteLength)));
        for (const qt of dt) {
          qt.byteOffset = bt.byteOffset, tt.push(qt);
          const jt = tt.length - 1,
            dt = this.getPropertiesWithBufferView(qt);
          for (const tt of dt) tt.bufferView = jt;
          bt.writeTypedArray(this._bufferViewToData.get(qt)), this._bufferViewToData.delete(qt)
        }
        return bt.getOutputData()
      }
      createBufferView(tt, jt) {
        const bt = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: tt.byteLength,
          byteStride: jt
        };
        return this._bufferViewToData.set(bt, tt), bt
      }
      createAccessor(tt, jt, bt, dt, qt, Kt, Wt) {
        this._verifyBufferView(tt);
        const Dt = {
          bufferView: void 0,
          componentType: bt,
          count: dt,
          type: jt,
          min: Kt?.min,
          max: Kt?.max,
          normalized: Wt,
          byteOffset: qt
        };
        return this.setBufferView(Dt, tt), this._accessorToBufferView.set(Dt, tt), Dt
      }
      setBufferView(tt, jt) {
        this._verifyBufferView(jt);
        this.getPropertiesWithBufferView(jt).push(tt)
      }
      removeBufferView(tt) {
        const jt = this.getPropertiesWithBufferView(tt);
        for (const bt of jt) void 0 !== bt.bufferView && delete bt.bufferView;
        this._bufferViewToData.delete(tt), this._bufferViewToProperties.delete(tt), this._accessorToBufferView.forEach(((jt, bt) => {
          jt === tt && (void 0 !== bt.byteOffset && delete bt.byteOffset, this._accessorToBufferView.delete(bt))
        }))
      }
      getBufferView(tt) {
        const jt = this._accessorToBufferView.get(tt);
        return this._verifyBufferView(jt), jt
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
    var qd = bt(42030);
    (0, qd.f)();
    var Kd = bt(42272);
    (0, Kd.c)();
    var Wd = bt(42075),
      Dd = bt(42930);
    (0, Dd.f)();
    let Qd = (() => {
      var tt;
      let jt, bt, dt = [],
        qt = [],
        Kt = [],
        Wt = [];
      return tt = class {
        get influence() {
          return this._influence
        }
        set influence(tt) {
          if (this._influence === tt) return;
          const jt = this._influence;
          this._influence = tt, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === jt || 0 === tt)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(tt) {
          this._animationPropertiesOverride = tt
        }
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = tt, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new jb.d, this._onDataLayoutChanged = new jb.d, this.id = (0, vt.l)(this, dt, void 0), this.morphTargetManager = ((0, vt.l)(this, qt), (0, vt.l)(this, Kt, null)), this._animationPropertiesOverride = ((0, vt.l)(this, Wt), null), this.id = tt, this.morphTargetManager = Dt, this._scene = bt || nt.d.LastCreatedScene, this.influence = jt, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        wat(tt) {
          const jt = this.hasPositions;
          this._positions = tt, jt !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(tt) {
          const jt = this.hasNormals;
          this._normals = tt, jt !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(tt) {
          const jt = this.hasTangents;
          this._tangents = tt, jt !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(tt) {
          const jt = this.hasUVs;
          this._uvs = tt, jt !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(tt) {
          const jt = this.hasUV2s;
          this._uv2s = tt, jt !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(tt) {
          const jt = this.hasColors;
          this._colors = tt, jt !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const jt = Yj.e.Clone((() => new tt(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return jt._positions = this._positions, jt._normals = this._normals, jt._tangents = this._tangents, jt._uvs = this._uvs, jt._uv2s = this._uv2s, jt._colors = this._colors, jt
        }
        serialize() {
          const tt = {};
          return tt.name = this.name, tt.influence = this.influence, null != this.id && (tt.id = this.id), tt.uniqueId = this.uniqueId, tt.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (tt.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (tt.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (tt.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (tt.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (tt.colors = Array.prototype.slice.call(this.getColors())), Yj.e.AppendSerializedAnimations(this, tt), tt
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(jt, bt) {
          let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const qt = new tt(jt.name, jt.influence, bt, dt);
          if (qt.wat(jt.positions), null != jt.id && (qt.id = jt.id), jt.normals && qt.setNormals(jt.normals), jt.tangents && qt.setTangents(jt.tangents), jt.uvs && qt.setUVs(jt.uvs), jt.uv2s && qt.setUV2s(jt.uv2s), jt.colors && qt.setColors(jt.colors), jt.animations) {
            for (let tt = 0; tt < jt.animations.length; tt++) {
              const bt = jt.animations[tt],
                dt = (0, uj.c)("BABYLON.Animation");
              dt && qt.animations.push(dt.Parse(bt))
            }
            jt.autoAnimate && bt && bt.beginAnimation(qt, jt.autoAnimateFrom, jt.autoAnimateTo, jt.autoAnimateLoop, jt.autoAnimateSpeed || 1)
          }
          return qt
        }
        static FromMesh(jt, bt, dt) {
          bt || (bt = jt.name);
          const qt = new tt(bt, dt, jt.Hx(), jt.morphTargetManager);
          return qt.wat(jt.getVerticesData(Zt.m.PositionKind)), jt.isVerticesDataPresent(Zt.m.NormalKind) && qt.setNormals(jt.getVerticesData(Zt.m.NormalKind)), jt.isVerticesDataPresent(Zt.m.TangentKind) && qt.setTangents(jt.getVerticesData(Zt.m.TangentKind)), jt.isVerticesDataPresent(Zt.m.UVKind) && qt.setUVs(jt.getVerticesData(Zt.m.UVKind)), jt.isVerticesDataPresent(Zt.m.UV2Kind) && qt.setUV2s(jt.getVerticesData(Zt.m.UV2Kind)), jt.isVerticesDataPresent(Zt.m.ColorKind) && qt.setColors(jt.getVerticesData(Zt.m.ColorKind)), qt
        }
      }, (() => {
        const Dt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [(0, Ot.J)()], bt = [(0, Ot.J)()], (0, vt.i)(null, null, jt, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: tt => "id" in tt,
            get: tt => tt.id,
            set: (tt, jt) => {
              tt.id = jt
            }
          },
          metadata: Dt
        }, dt, qt), (0, vt.i)(null, null, bt, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: tt => "morphTargetManager" in tt,
            get: tt => tt.morphTargetManager,
            set: (tt, jt) => {
              tt.morphTargetManager = jt
            }
          },
          metadata: Dt
        }, Kt, Wt), Dt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Dt
        })
      })(), tt
    })();
    var Cd, Jd = bt(42999),
      Vd = bt(42073);
    ! function(tt) {
      tt[tt.INTANGENT = 0] = "INTANGENT", tt[tt.OUTTANGENT = 1] = "OUTTANGENT"
    }(Cd || (Cd = {}));
    class pd {
      static _IsTransformable(tt) {
        return tt && (tt instanceof Vt.c || tt instanceof qd.d || tt instanceof Vd.c)
      }
      static _CreateNodeAnimation(tt, jt, bt, dt, Kt) {
        if (this._IsTransformable(tt)) {
          const Wt = [],
            Dt = [],
            Qt = jt.getKeys(),
            Ct = pd._CalculateMinMaxKeyFrames(Qt),
            Jt = pd._DeduceInterpolation(Qt, bt, dt),
            Vt = Jt.interpolationType,
            pt = Jt.shouldBakeAnimation;
          if (pt ? pd._CreateBakedAnimation(tt, jt, bt, Ct.min, Ct.max, jt.framePerSecond, Kt, Wt, Dt, Ct, dt) : "LINEAR" === Vt || "STEP" === Vt ? pd._CreateLinearOrStepAnimation(tt, jt, bt, Wt, Dt, dt) : "CUBICSPLINE" === Vt ? pd._CreateCubicSplineAnimation(tt, jt, bt, Wt, Dt, dt) : pd._CreateBakedAnimation(tt, jt, bt, Ct.min, Ct.max, jt.framePerSecond, Kt, Wt, Dt, Ct, dt), Wt.length && Dt.length) {
            return {
              inputs: Wt,
              outputs: Dt,
              samplerInterpolation: Vt,
              inputsMin: pt ? Ct.min : qt.Tools.FloatRound(Ct.min / jt.framePerSecond),
              inputsMax: pt ? Ct.max : qt.Tools.FloatRound(Ct.max / jt.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(tt) {
        let jt = null,
          bt = "VEC3",
          dt = !1;
        const Kt = tt.targetProperty.split(".");
        switch (Kt[0]) {
          case "iJ":
            jt = "scale";
            break;
          case "position":
            jt = "translation";
            break;
          case "rotation":
            bt = "VEC4", jt = "rotation";
            break;
          case "rotationQuaternion":
            bt = "VEC4", dt = !0, jt = "rotation";
            break;
          case "influence":
            bt = "SCALAR", jt = "weights";
            break;
          default:
            qt.Tools.Error(`Unsupported animatable property ${Kt[0]}`)
        }
        return jt ? {
          animationChannelTargetPath: jt,
          dataAccessorType: bt,
          useQuaternion: dt
        } : (qt.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        let Vt;
        if (pd._IsTransformable(tt) && tt.animations)
          for (const pt of tt.animations) {
            if (Jt && !Jt(pt)) continue;
            const qt = pd._DeduceAnimationInfo(pt);
            qt && (Vt = {
              name: pt.name,
              samplers: [],
              channels: []
            }, pd._AddAnimation(`${pt.name}`, pt.hasRunningRuntimeAnimations ? jt : Vt, tt, pt, qt.dataAccessorType, qt.animationChannelTargetPath, dt, Kt, Wt, Dt, qt.useQuaternion, Qt, Ct), Vt.samplers.length && Vt.channels.length && bt.push(Vt))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        let Vt;
        if (tt instanceof Jd.c) {
          const qt = tt.morphTargetManager;
          if (qt)
            for (let pt = 0; pt < qt.numTargets; ++pt) {
              const It = qt.getTarget(pt);
              for (const Tt of It.animations) {
                if (Jt && !Jt(Tt)) continue;
                const It = new Dd.b(`${Tt.name}`, "influence", Tt.framePerSecond, Tt.dataType, Tt.zb, Tt.enableBlending),
                  nt = [],
                  ot = Tt.getKeys();
                for (let tt = 0; tt < ot.length; ++tt) {
                  const jt = ot[tt];
                  for (let tt = 0; tt < qt.numTargets; ++tt) tt == pt ? nt.push(jt) : nt.push({
                    frame: jt.frame,
                    value: 0
                  })
                }
                It.setKeys(nt, !0);
                const rt = pd._DeduceAnimationInfo(It);
                rt && (Vt = {
                  name: It.name,
                  samplers: [],
                  channels: []
                }, pd._AddAnimation(Tt.name, Tt.hasRunningRuntimeAnimations ? jt : Vt, tt, It, rt.dataAccessorType, rt.animationChannelTargetPath, dt, Kt, Wt, Dt, rt.useQuaternion, Qt, Ct, qt.numTargets), Vt.samplers.length && Vt.channels.length && bt.push(Vt))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        let Jt;
        if (tt.animationGroups) {
          const Vt = tt.animationGroups;
          for (const pt of Vt) {
            const Vt = new Map,
              It = new Map,
              Tt = new Set,
              nt = pt.to - pt.from;
            Jt = {
              name: pt.name,
              channels: [],
              samplers: []
            };
            for (let jt = 0; jt < pt.targetedAnimations.length; ++jt) {
              const Ct = pt.targetedAnimations[jt],
                nt = Ct.target,
                ot = Ct.animation;
              if (Qt && !Qt(ot)) continue;
              const rt = Dt.has(nt);
              if (this._IsTransformable(nt) || 1 === nt.length && this._IsTransformable(nt[0])) {
                const tt = pd._DeduceAnimationInfo(Ct.animation);
                if (tt) {
                  const jt = this._IsTransformable(nt) ? nt : this._IsTransformable(nt[0]) ? nt[0] : null;
                  jt && pd._AddAnimation(`${ot.name}`, Jt, jt, ot, tt.dataAccessorType, tt.animationChannelTargetPath, bt, dt, qt, Kt, tt.useQuaternion, Wt, rt)
                }
              } else if (nt instanceof Qd || 1 === nt.length && nt[0] instanceof Qd) {
                if (pd._DeduceAnimationInfo(Ct.animation)) {
                  const jt = nt instanceof Qd ? nt : nt[0];
                  if (jt) {
                    const bt = tt.morphTargetManagers.find((tt => {
                      for (let bt = 0; bt < tt.numTargets; ++bt)
                        if (tt.getTarget(bt) === jt) return !0;
                      return !1
                    }));
                    if (bt) {
                      const dt = tt.meshes.find((tt => tt.morphTargetManager === bt));
                      dt && (Vt.has(dt) || Vt.set(dt, new Map), Vt.get(dt)?.set(jt, ot), Tt.add(dt), It.set(dt, ot))
                    }
                  }
                }
              }
            }
            Tt.forEach((tt => {
              const jt = tt.morphTargetManager;
              let Dt = null;
              const Qt = [],
                Ct = It.get(tt).getKeys(),
                Tt = Ct.length;
              for (let bt = 0; bt < Tt; ++bt)
                for (let dt = 0; dt < jt.numTargets; ++dt) {
                  const qt = jt.getTarget(dt),
                    Kt = Vt.get(tt);
                  if (Kt) {
                    const jt = Kt.get(qt);
                    jt ? (Dt || (Dt = new Dd.b(`${pt.name}_${tt.name}_MorphWeightAnimation`, "influence", jt.framePerSecond, Dd.b.ANIMATIONTYPE_FLOAT, jt.zb, jt.enableBlending)), Qt.push(jt.getKeys()[bt])) : Qt.push({
                      frame: pt.from + nt / Tt * bt,
                      value: qt.influence,
                      inTangent: Ct[0].inTangent ? 0 : void 0,
                      outTangent: Ct[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Dt.setKeys(Qt, !0);
              const ot = pd._DeduceAnimationInfo(Dt);
              ot && pd._AddAnimation(`${pt.name}_${tt.name}_MorphWeightAnimation`, Jt, tt, Dt, ot.dataAccessorType, ot.animationChannelTargetPath, bt, dt, qt, Kt, ot.useQuaternion, Wt, !1, jt?.numTargets)
            })), Jt.channels.length && Jt.samplers.length && (Ct?.set(pt, jt.length), jt.push(Jt))
          }
        }
      }
      static _AddAnimation(tt, jt, bt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt) {
        const nt = pd._CreateNodeAnimation(bt, qt, Wt, Vt, pt);
        let ot, rt, it, Rt, zt, lt;
        if (nt) {
          if (Tt) {
            let tt, jt = 0;
            const bt = [];
            for (; nt.inputs.length > 0;) tt = nt.inputs.shift(), jt % Tt == 0 && bt.push(tt), jt++;
            nt.inputs = bt
          }
          const tt = Dt.get(bt),
            qt = new Float32Array(nt.inputs);
          ot = Qt.createBufferView(qt), rt = Qt.createAccessor(ot, "SCALAR", 5126, nt.inputs.length, void 0, {
            min: [nt.inputsMin],
            max: [nt.inputsMax]
          }), Jt.push(rt), it = Jt.length - 1;
          const Ct = new dt.Quaternion,
            Vt = new dt.sI,
            pt = new dt.sI,
            Bt = bt instanceof qd.d,
            Yt = ub(Kt),
            Nt = new Float32Array(nt.outputs.length * Yt);
          nt.outputs.forEach((function(tt, jt) {
            let bt = tt;
            switch (Wt) {
              case "translation":
                It && (dt.sI.FromArrayToRef(tt, 0, pt), Eb(pt), pt.toArray(bt));
                break;
              case "rotation":
                4 === tt.length ? dt.Quaternion.FromArrayToRef(tt, 0, Ct) : (bt = new Array(4), dt.sI.FromArrayToRef(tt, 0, Vt), dt.Quaternion.FromEulerVectorToRef(Vt, Ct)), It && (Fb(Ct), Bt && yb(Ct)), Ct.toArray(bt)
            }
            Nt.set(bt, jt * Yt)
          })), ot = Qt.createBufferView(Nt), rt = Qt.createAccessor(ot, Kt, 5126, nt.outputs.length), Jt.push(rt), Rt = Jt.length - 1, zt = {
            interpolation: nt.samplerInterpolation,
            input: it,
            output: Rt
          }, jt.samplers.push(zt), lt = {
            sampler: jt.samplers.length - 1,
            target: {
              node: tt,
              path: Wt
            }
          }, jt.channels.push(lt)
        }
      }
      static _CreateBakedAnimation(tt, jt, bt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt) {
        let It;
        const Tt = dt.Quaternion.Identity();
        let nt, ot, rt, it, Rt, zt = null,
          lt = null;
        Vt.min = qt.Tools.FloatRound(Kt / Dt);
        const Bt = jt.getKeys();
        for (let dt = 0, Yt = Bt.length; dt < Yt; ++dt) {
          if (ot = Bt[dt], dt + 1 < Yt)
            if (rt = Bt[dt + 1], ot.value.equals && ot.value.equals(rt.value) || ot.value === rt.value) {
              if (0 !== dt) continue;
              Rt = ot.frame
            } else Rt = rt.frame;
          else {
            if (it = Bt[dt - 1], ot.value.equals && ot.value.equals(it.value) || ot.value === it.value) continue;
            Rt = Wt
          }
          if (Rt)
            for (let dt = ot.frame; dt <= Rt; dt += Qt) {
              if (nt = qt.Tools.FloatRound(dt / Dt), nt === zt) continue;
              zt = nt, lt = nt;
              const Kt = {
                key: 0,
                repeatCount: 0,
                zb: jt.zb
              };
              It = jt._interpolate(dt, Kt), pd._SetInterpolatedValue(tt, It, nt, jt, bt, Tt, Ct, Jt, pt)
            }
        }
        lt && (Vt.max = lt)
      }
      static _ConvertFactorToVector3OrQuaternion(tt, jt, bt, Kt, Wt) {
        const Dt = pd._GetBasePositionRotationOrScale(jt, Kt, Wt),
          Qt = bt.targetProperty.split("."),
          Ct = Qt ? Qt[1] : "",
          Jt = Wt ? dt.Quaternion.FromArray(Dt).normalize() : dt.sI.FromArray(Dt);
        switch (Ct) {
          case "x":
          case "y":
          case "z":
            Jt[Ct] = tt;
            break;
          case "w":
            Jt.w = tt;
            break;
          default:
            qt.Tools.Error(`glTFAnimation: Unsupported component name "${Ct}"!`)
        }
        return Jt
      }
      static _SetInterpolatedValue(tt, jt, bt, qt, Kt, Wt, Dt, Qt, Ct) {
        let Jt;
        Dt.push(bt), "weights" !== Kt ? (qt.dataType === Dd.b.ANIMATIONTYPE_FLOAT && (jt = this._ConvertFactorToVector3OrQuaternion(jt, tt, qt, Kt, Ct)), "rotation" === Kt ? (Ct ? Wt = jt : (Jt = jt, dt.Quaternion.RotationYawPitchRollToRef(Jt.y, Jt.x, Jt.z, Wt)), Qt.push(Wt.RKt())) : (Jt = jt, Qt.push(Jt.RKt()))) : Qt.push([jt])
      }
      static _CreateLinearOrStepAnimation(tt, jt, bt, dt, qt, Kt) {
        for (const Wt of jt.getKeys()) dt.push(Wt.frame / jt.framePerSecond), pd._AddKeyframeValue(Wt, jt, qt, bt, tt, Kt)
      }
      static _CreateCubicSplineAnimation(tt, jt, bt, dt, qt, Kt) {
        jt.getKeys().forEach((function(Wt) {
          dt.push(Wt.frame / jt.framePerSecond), pd._AddSplineTangent(Cd.INTANGENT, qt, bt, "CUBICSPLINE", Wt, Kt), pd._AddKeyframeValue(Wt, jt, qt, bt, tt, Kt), pd._AddSplineTangent(Cd.OUTTANGENT, qt, bt, "CUBICSPLINE", Wt, Kt)
        }))
      }
      static _GetBasePositionRotationOrScale(tt, jt, bt) {
        let qt;
        if ("rotation" === jt)
          if (bt) {
            qt = (tt.rotationQuaternion ?? dt.Quaternion.Identity()).RKt()
          } else {
            qt = (tt.rotation ?? dt.sI.Zero()).RKt()
          }
        else if ("translation" === jt) {
          qt = (tt.position ?? dt.sI.Zero()).RKt()
        } else {
          qt = (tt.iJ ?? dt.sI.One()).RKt()
        }
        return qt
      }
      static _AddKeyframeValue(tt, jt, bt, Kt, Wt, Dt) {
        let Qt;
        const Ct = jt.dataType;
        if (Ct === Dd.b.ANIMATIONTYPE_VECTOR3) {
          let jt = tt.value.RKt();
          if ("rotation" === Kt) {
            const tt = dt.sI.FromArray(jt);
            jt = dt.Quaternion.RotationYawPitchRoll(tt.y, tt.x, tt.z).RKt()
          }
          bt.push(jt)
        } else if (Ct === Dd.b.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Kt) bt.push([tt.value]);
          else if (Qt = this._ConvertFactorToVector3OrQuaternion(tt.value, Wt, jt, Kt, Dt), Qt) {
            if ("rotation" === Kt) {
              const tt = Dt ? Qt : dt.Quaternion.RotationYawPitchRoll(Qt.y, Qt.x, Qt.z).normalize();
              bt.push(tt.RKt())
            }
            bt.push(Qt.RKt())
          }
        } else Ct === Dd.b.ANIMATIONTYPE_QUATERNION ? bt.push(tt.value.normalize().RKt()) : qt.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(tt, jt, bt) {
        let dt, qt, Kt = !1;
        if ("rotation" === jt && !bt) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Wt = 0, Dt = tt.length; Wt < Dt; ++Wt)
          if (qt = tt[Wt], qt.inTangent || qt.outTangent)
            if (dt) {
              if ("CUBICSPLINE" !== dt) {
                dt = "LINEAR", Kt = !0;
                break
              }
            } else dt = "CUBICSPLINE";
        else if (dt) {
          if ("CUBICSPLINE" === dt || qt.interpolation && 1 === qt.interpolation && "STEP" !== dt) {
            dt = "LINEAR", Kt = !0;
            break
          }
        } else dt = qt.interpolation && 1 === qt.interpolation ? "STEP" : "LINEAR";
        return dt || (dt = "LINEAR"), {
          interpolationType: dt,
          shouldBakeAnimation: Kt
        }
      }
      static _AddSplineTangent(tt, jt, bt, qt, Kt, Wt) {
        let Dt;
        const Qt = tt === Cd.INTANGENT ? Kt.inTangent : Kt.outTangent;
        if ("CUBICSPLINE" === qt) {
          if ("rotation" === bt)
            if (Qt)
              if (Wt) Dt = Qt.RKt();
              else {
                const tt = Qt;
                Dt = dt.Quaternion.RotationYawPitchRoll(tt.y, tt.x, tt.z).RKt()
              }
          else Dt = [0, 0, 0, 0];
          else Dt = "weights" === bt ? Qt ? [Qt] : [0] : Qt ? Qt.RKt() : [0, 0, 0];
          jt.push(Dt)
        }
      }
      static _CalculateMinMaxKeyFrames(tt) {
        let jt = 1 / 0,
          bt = -1 / 0;
        return tt.forEach((function(tt) {
          jt = Math.min(jt, tt.frame), bt = Math.max(bt, tt.frame)
        })), {
          min: jt,
          max: bt
        }
      }
    }

    function Id(tt, jt, bt, Kt, Wt, Dt) {
      const Qt = {
          attributes: {},
          influence: tt.influence,
          name: tt.name
        },
        Ct = jt.geometry;
      if (!Ct) return qt.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), Qt;
      const Vt = Dt ? -1 : 1,
        pt = dt.sI.Zero();
      let It, Tt;
      if (tt.hasPositions) {
        const Kt = tt.getPositions(),
          Dt = Ct.getVerticesData(Jt.g.PositionKind);
        if (Dt) {
          const tt = new Float32Array(Dt.length),
            jt = [1 / 0, 1 / 0, 1 / 0],
            qt = [-1 / 0, -1 / 0, -1 / 0];
          Tt = Dt.length / 3, It = 0;
          for (let bt = It; bt < Tt; ++bt) {
            const Wt = dt.sI.FromArray(Dt, 3 * bt);
            dt.sI.FromArray(Kt, 3 * bt).subtractToRef(Wt, pt), pt.x *= Vt, jt[0] = Math.min(jt[0], pt.x), qt[0] = Math.max(qt[0], pt.x), jt[1] = Math.min(jt[1], pt.y), qt[1] = Math.max(qt[1], pt.y), jt[2] = Math.min(jt[2], pt.z), qt[2] = Math.max(qt[2], pt.z), tt[3 * bt] = pt.x, tt[3 * bt + 1] = pt.y, tt[3 * bt + 2] = pt.z
          }
          const Ct = bt.createBufferView(tt, 12),
            Jt = bt.createAccessor(Ct, "VEC3", 5126, Kt.length / 3, 0, {
              min: jt,
              max: qt
            });
          Wt.push(Jt), Qt.attributes.POSITION = Wt.length - 1
        } else qt.Tools.Warn(`Morph target positions for mesh ${jt.name} were not exported. Mesh does not have position vertex data`)
      }
      if (tt.hasNormals) {
        const Kt = tt.getNormals(),
          Dt = Ct.getVerticesData(Jt.g.NormalKind);
        if (Dt) {
          const tt = new Float32Array(Dt.length);
          Tt = Dt.length / 3, It = 0;
          for (let bt = It; bt < Tt; ++bt) {
            const jt = dt.sI.FromArray(Dt, 3 * bt).normalize();
            dt.sI.FromArray(Kt, 3 * bt).normalize().subtractToRef(jt, pt), tt[3 * bt] = pt.x * Vt, tt[3 * bt + 1] = pt.y, tt[3 * bt + 2] = pt.z
          }
          const jt = bt.createBufferView(tt, 12),
            qt = bt.createAccessor(jt, "VEC3", 5126, Kt.length / 3, 0);
          Wt.push(qt), Qt.attributes.NORMAL = Wt.length - 1
        } else qt.Tools.Warn(`Morph target normals for mesh ${jt.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (tt.hasTangents) {
        const Kt = tt.getTangents(),
          Dt = Ct.getVerticesData(Jt.g.TangentKind);
        if (Dt) {
          Tt = Dt.length / 4;
          const tt = new Float32Array(3 * Tt);
          It = 0;
          for (let bt = It; bt < Tt; ++bt) {
            const jt = dt.sI.FromArray(Dt, 4 * bt);
            Xb(jt);
            const qt = dt.sI.FromArray(Kt, 3 * bt);
            Xb(qt), qt.subtractToRef(jt, pt), tt[3 * bt] = pt.x * Vt, tt[3 * bt + 1] = pt.y, tt[3 * bt + 2] = pt.z
          }
          const jt = bt.createBufferView(tt, 12),
            qt = bt.createAccessor(jt, "VEC3", 5126, Tt, 0);
          Wt.push(qt), Qt.attributes.TANGENT = Wt.length - 1
        } else qt.Tools.Warn(`Morph target tangents for mesh ${jt.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (tt.hasColors) {
        const Kt = tt.getColors(),
          Dt = Ct.getVerticesData(Jt.g.ColorKind),
          Vt = Ct.getVertexBuffer(Jt.g.ColorKind);
        if (Dt && Vt) {
          const tt = Vt.getSize();
          Tt = Dt.length / tt;
          const jt = new Float32Array(Tt * tt);
          It = 0;
          for (let bt = It; bt < Tt; ++bt)
            if (3 === tt) {
              const qt = dt.sI.FromArray(Dt, bt * tt);
              dt.sI.FromArray(Kt, bt * tt).subtractToRef(qt, pt), jt[3 * bt] = pt.x, jt[3 * bt + 1] = pt.y, jt[3 * bt + 2] = pt.z
            } else if (4 === tt) {
            const qt = new dt.Vector4,
              Wt = dt.Vector4.FromArray(Dt, bt * tt);
            dt.Vector4.FromArray(Kt, bt * tt).subtractToRef(Wt, qt), jt[4 * bt] = qt.x, jt[4 * bt + 1] = qt.y, jt[4 * bt + 2] = qt.z, jt[4 * bt + 3] = qt.w
          } else qt.Tools.Warn(`Unsupported number of components for color attribute: ${tt}`);
          const Ct = bt.createBufferView(jt, 4 * tt),
            Jt = bt.createAccessor(Ct, 3 === tt ? "VEC3" : "VEC4", 5126, Tt, 0);
          Wt.push(Jt), Qt.attributes.COLOR_0 = Wt.length - 1
        } else qt.Tools.Warn(`Morph target colors for mesh ${jt.name} were not exported. Mesh does not have colors vertex data`)
      }
      return Qt
    }
    var Td = bt(53929);
    class nd {}
    nd.DEFAULT_COLOR = Ft.b.White(), nd.DEFAULT_WIDTH_ATTENUATED = 1, nd.DEFAULT_WIDTH = .1;
    var od = bt(42921);
    class rd {
      constructor(tt) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = tt
      }
      moveTo(tt, jt) {
        this._currentPath = new od.k(tt, jt), this._tempPaths.push(this._currentPath)
      }
      lineTo(tt, jt) {
        this._currentPath.addLineTo(tt, jt)
      }
      quadraticCurveTo(tt, jt, bt, dt) {
        this._currentPath.addQuadraticCurveTo(tt, jt, bt, dt, this._resolution)
      }
      bezierCurveTo(tt, jt, bt, dt, qt, Kt) {
        this._currentPath.addBezierCurveTo(tt, jt, bt, dt, qt, Kt, this._resolution)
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

    function Rd(tt, jt, bt, dt, qt, Kt) {
      const Wt = Kt.glyphs[tt] || Kt.glyphs["?"];
      if (!Wt) return null;
      const Dt = new rd(qt);
      if (Wt.o) {
        const tt = Wt.o.split(" ");
        for (let qt = 0, Kt = tt.length; qt < Kt;) {
          switch (tt[qt++]) {
            case "m": {
              const Kt = parseInt(tt[qt++]) * jt + bt,
                Wt = parseInt(tt[qt++]) * jt + dt;
              Dt.moveTo(Kt, Wt);
              break
            }
            case "l": {
              const Kt = parseInt(tt[qt++]) * jt + bt,
                Wt = parseInt(tt[qt++]) * jt + dt;
              Dt.lineTo(Kt, Wt);
              break
            }
            case "q": {
              const Kt = parseInt(tt[qt++]) * jt + bt,
                Wt = parseInt(tt[qt++]) * jt + dt,
                Qt = parseInt(tt[qt++]) * jt + bt,
                Ct = parseInt(tt[qt++]) * jt + dt;
              Dt.quadraticCurveTo(Qt, Ct, Kt, Wt);
              break
            }
            case "b": {
              const Kt = parseInt(tt[qt++]) * jt + bt,
                Wt = parseInt(tt[qt++]) * jt + dt,
                Qt = parseInt(tt[qt++]) * jt + bt,
                Ct = parseInt(tt[qt++]) * jt + dt,
                Jt = parseInt(tt[qt++]) * jt + bt,
                Vt = parseInt(tt[qt++]) * jt + dt;
              Dt.bezierCurveTo(Qt, Ct, Jt, Vt, Kt, Wt);
              break
            }
          }
        }
      }
      return Dt.extractHoles(), {
        offsetX: Wt.ha * jt,
        shapePath: Dt
      }
    }

    function zd(tt, jt, bt, dt) {
      const qt = Array.from(tt),
        Kt = jt / dt.resolution,
        Wt = (dt.boundingBox.yMax - dt.boundingBox.yMin + dt.underlineThickness) * Kt,
        Dt = [];
      let Qt = 0,
        Ct = 0;
      for (let Jt = 0; Jt < qt.length; Jt++) {
        const tt = qt[Jt];
        if ("\n" === tt) Qt = 0, Ct -= Wt;
        else {
          const jt = Rd(tt, Kt, Qt, Ct, bt, dt);
          jt && (Qt += jt.offsetX, Dt.push(jt.shapePath))
        }
      }
      return Dt
    }
    class ld {
      static ConvertPoints(tt, jt) {
        if (tt.length && Array.isArray(tt) && "number" === typeof tt[0]) return [tt];
        if (tt.length && Array.isArray(tt[0]) && "number" === typeof tt[0][0]) return tt;
        if (tt.length && !Array.isArray(tt[0]) && tt[0] instanceof ht.o) {
          const jt = [];
          for (let bt = 0; bt < tt.length; bt++) {
            const dt = tt[bt];
            jt.push(dt.x, dt.y, dt.z)
          }
          return [jt]
        }
        if (tt.length > 0 && Array.isArray(tt[0]) && tt[0].length > 0 && tt[0][0] instanceof ht.o) {
          const jt = [],
            bt = tt;
          for (const tt of bt) jt.push(tt.flatMap((tt => [tt.x, tt.y, tt.z])));
          return jt
        }
        if (tt instanceof Float32Array) {
          if (jt?.floatArrayStride) {
            const bt = [],
              dt = 3 * jt.floatArrayStride;
            for (let jt = 0; jt < tt.length; jt += dt) {
              const qt = new Array(dt);
              for (let bt = 0; bt < dt; bt++) qt[bt] = tt[jt + bt];
              bt.push(qt)
            }
            return bt
          }
          return [Array.from(tt)]
        }
        if (tt.length && tt[0] instanceof Float32Array) {
          const jt = [];
          for (const bt of tt) jt.push(Array.from(bt));
          return jt
        }
        return []
      }
      static OmitZeroLengthPredicate(tt, jt, bt) {
        const dt = [];
        return jt.subtract(tt).lengthSquared() > 0 && dt.push([tt, jt]), bt.subtract(jt).lengthSquared() > 0 && dt.push([jt, bt]), tt.subtract(bt).lengthSquared() > 0 && dt.push([bt, tt]), 0 === dt.length ? null : dt
      }
      static OmitDuplicatesPredicate(tt, jt, bt, dt) {
        const qt = [];
        return ld._SearchInPoints(tt, jt, dt) || qt.push([tt, jt]), ld._SearchInPoints(jt, bt, dt) || qt.push([jt, bt]), ld._SearchInPoints(bt, tt, dt) || qt.push([bt, tt]), 0 === qt.length ? null : qt
      }
      static _SearchInPoints(tt, jt, bt) {
        for (const dt of bt)
          for (let bt = 0; bt < dt.length; bt++)
            if (dt[bt]?.equals(tt) && (dt[bt + 1]?.equals(jt) || dt[bt - 1]?.equals(jt))) return !0;
        return !1
      }
      static MeshesToLines(tt, jt) {
        const bt = [];
        for (let dt = 0; dt < tt.length; dt++) {
          const qt = tt[dt],
            Kt = qt.getVerticesData(Zt.m.PositionKind),
            Wt = qt.WWt();
          if (Kt && Wt)
            for (let tt = 0, Dt = 0; tt < Wt.length; tt++) {
              const Qt = 3 * Wt[Dt++],
                Ct = 3 * Wt[Dt++],
                Jt = 3 * Wt[Dt++],
                Vt = new ht.o(Kt[Qt], Kt[Qt + 1], Kt[Qt + 2]),
                pt = new ht.o(Kt[Ct], Kt[Ct + 1], Kt[Ct + 2]),
                It = new ht.o(Kt[Jt], Kt[Jt + 1], Kt[Jt + 2]);
              if (jt) {
                const Dt = jt(Vt, pt, It, bt, tt, Qt, qt, dt, Kt, Wt);
                if (Dt)
                  for (const tt of Dt) bt.push(tt)
              } else bt.push([Vt, pt], [pt, It], [It, Vt])
            }
        }
        return bt
      }
      static ToVector3Array(tt) {
        if (Array.isArray(tt[0])) {
          const jt = [],
            bt = tt;
          for (const tt of bt) {
            const bt = [];
            for (let jt = 0; jt < tt.length; jt += 3) bt.push(new ht.o(tt[jt], tt[jt + 1], tt[jt + 2]));
            jt.push(bt)
          }
          return jt
        }
        const jt = tt,
          bt = [];
        for (let dt = 0; dt < jt.length; dt += 3) bt.push(new ht.o(jt[dt], jt[dt + 1], jt[dt + 2]));
        return bt
      }
      static ToNumberArray(tt) {
        return tt.flatMap((tt => [tt.x, tt.y, tt.z]))
      }
      static GetPointsCountInfo(tt) {
        const jt = new Array(tt.length);
        let bt = 0;
        for (let dt = tt.length; dt--;) jt[dt] = tt[dt].length / 3, bt += jt[dt];
        return {
          total: bt,
          counts: jt
        }
      }
      static GetLineLength(tt) {
        if (0 === tt.length) return 0;
        let jt;
        jt = "number" === typeof tt[0] ? ld.ToVector3Array(tt) : tt;
        const bt = ht.j.sI[0];
        let dt = 0;
        for (let qt = 0; qt < jt.length - 1; qt++) {
          const tt = jt[qt];
          dt += jt[qt + 1].subtractToRef(tt, bt).length()
        }
        return dt
      }
      static GetLineLengthArray(tt, jt) {
        const bt = jt ? new Float32Array(jt, 0, tt.length / 3) : new Float32Array(tt.length / 3);
        let dt = 0;
        for (let qt = 0, Kt = tt.length / 3 - 1; qt < Kt; qt++) {
          let jt = tt[3 * qt + 0],
            Kt = tt[3 * qt + 1],
            Wt = tt[3 * qt + 2];
          jt -= tt[3 * qt + 3], Kt -= tt[3 * qt + 4], Wt -= tt[3 * qt + 5];
          dt += Math.sqrt(jt * jt + Kt * Kt + Wt * Wt), bt[qt + 1] = dt
        }
        return bt
      }
      static SegmentizeSegmentByCount(tt, jt, bt) {
        const dt = [],
          qt = jt.subtract(tt),
          Kt = ht.j.sI[0];
        Kt.Ett(bt);
        const Wt = ht.j.sI[1];
        qt.divideToRef(Kt, Wt);
        let Dt = tt.clone();
        dt.push(Dt);
        for (let Qt = 0; Qt < bt; Qt++) Dt = Dt.clone(), dt.push(Dt.addInPlace(Wt));
        return dt
      }
      static SegmentizeLineBySegmentLength(tt, jt) {
        const bt = tt[0] instanceof ht.o ? ld.GetLineSegments(tt) : "number" === typeof tt[0] ? ld.GetLineSegments(ld.ToVector3Array(tt)) : tt,
          dt = [];
        for (const qt of bt)
          if (qt.length > jt) {
            const tt = ld.SegmentizeSegmentByCount(qt.point1, qt.point2, Math.ceil(qt.length / jt));
            for (const jt of tt) dt.push(jt)
          } else dt.push(qt.point1), dt.push(qt.point2);
        return dt
      }
      static SegmentizeLineBySegmentCount(tt, jt) {
        const bt = "number" === typeof tt[0] ? ld.ToVector3Array(tt) : tt,
          dt = ld.GetLineLength(bt) / jt;
        return ld.SegmentizeLineBySegmentLength(bt, dt)
      }
      static GetLineSegments(tt) {
        const jt = [];
        for (let bt = 0; bt < tt.length - 1; bt++) {
          const dt = tt[bt],
            qt = tt[bt + 1],
            Kt = qt.subtract(dt).length();
          jt.push({
            point1: dt,
            point2: qt,
            length: Kt
          })
        }
        return jt
      }
      static GetMinMaxSegmentLength(tt) {
        const jt = ld.GetLineSegments(tt).sort((tt => tt.length));
        return {
          min: jt[0].length,
          max: jt[jt.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qt = jt * bt;
        let Kt = 0,
          Wt = 0;
        const Dt = tt.length;
        for (let Ct = 0; Ct < Dt; Ct++) {
          if (qt <= Kt + tt[Ct].length) {
            Wt = Ct;
            break
          }
          Kt += tt[Ct].length
        }
        const Qt = (qt - Kt) / tt[Wt].length;
        return tt[Wt].point2.subtractToRef(tt[Wt].point1, ht.j.sI[0]), ht.j.sI[0].scaleToRef(Qt, ht.j.sI[1]), dt || ht.j.sI[1].addInPlace(tt[Wt].point1), ht.j.sI[1].clone()
      }
      static GetCircleLinePoints(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / jt;
        const Kt = [];
        for (let Wt = 0; Wt <= jt; Wt++) Kt.push(new ht.o(Math.cos(Wt * qt) * tt, Math.sin(Wt * qt) * dt, bt));
        return Kt
      }
      static GetBezierLinePoints(tt, jt, bt, dt) {
        return od.i.CreateQuadraticBezier(tt, jt, bt, dt).getPoints().flatMap((tt => [tt.x, tt.y, tt.z]))
      }
      static GetArrowCap(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [tt.clone(), tt.add(jt.multiplyByFloats(bt, bt, bt))],
          widths: [dt, qt, Kt, Wt]
        }
      }
      static GetPointsFromText(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Wt = [],
          Dt = zd(tt, jt, bt, dt);
        for (const Qt of Dt) {
          for (const tt of Qt.paths) {
            const jt = [],
              bt = tt.getPoints();
            for (const tt of bt) jt.push(tt.x, tt.y, qt);
            Wt.push(jt)
          }
          if (Kt)
            for (const tt of Qt.holes) {
              const jt = [],
                bt = tt.getPoints();
              for (const tt of bt) jt.push(tt.x, tt.y, qt);
              Wt.push(jt)
            }
        }
        return Wt
      }
      static Color3toRGBAUint8(tt) {
        const jt = new Uint8Array(4 * tt.length);
        for (let bt = 0, dt = 0; bt < tt.length; bt++) jt[dt++] = 255 * tt[bt].r, jt[dt++] = 255 * tt[bt].g, jt[dt++] = 255 * tt[bt].b, jt[dt++] = 255;
        return jt
      }
      static CreateColorsTexture(tt, jt, bt, dt) {
        const qt = dt.HI().getCaps().maxTextureSize ?? 1,
          Kt = jt.length > qt ? qt : jt.length,
          Wt = Math.ceil(jt.length / qt);
        Wt > 1 && (jt = [...jt, ...Array(Kt * Wt - jt.length).fill(jt[0])]);
        const Dt = ld.Color3toRGBAUint8(jt),
          Qt = new Bt.d(Dt, Kt, Wt, Jb.d.TEXTUREFORMAT_RGBA, dt, !1, !0, bt);
        return Qt.name = tt, Qt
      }
      static PrepareEmptyColorsTexture(tt) {
        if (!nd.EmptyColorsTexture) {
          const jt = new Uint8Array(4);
          nd.EmptyColorsTexture = new Bt.d(jt, 1, 1, Jb.d.TEXTUREFORMAT_RGBA, tt, !1, !1, Bt.d.NEAREST_NEAREST), nd.EmptyColorsTexture.name = "grlEmptyColorsTexture", nd.EmptyColorsTexture.Zx.addOnce((() => {
            nd.EmptyColorsTexture = null
          }))
        }
        return nd.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        nd.EmptyColorsTexture?.dispose(), nd.EmptyColorsTexture = null
      }
      static BooleanToNumber(tt) {
        return tt ? 1 : 0
      }
    }
    class Bd extends Pt.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class Yd extends ut.e {
      isCompatible(tt) {
        return !0
      }
      constructor(tt, jt, bt) {
        bt = bt || {
          color: nd.DEFAULT_COLOR
        };
        const dt = new Bd;
        dt.GREASED_LINE_HAS_COLOR = !!bt.color && !bt.useColors, dt.GREASED_LINE_SIZE_ATTENUATION = bt.sizeAttenuation ?? !1, dt.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === bt.colorDistributionType, dt.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (jt ?? tt.Hx()).useRightHandedSystem, dt.GREASED_LINE_CAMERA_FACING = bt.cameraFacing ?? !0, super(tt, Yd.GREASED_LINE_MATERIAL_NAME, 200, dt, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = bt?.forceGLSL || Yd.ForceGLSL, this._scene = jt ?? tt.Hx(), this._engine = this._scene.HI(), this._cameraFacing = bt.cameraFacing ?? !0, this.visibility = bt.visibility ?? 1, this.useDash = bt.useDash ?? !1, this.dashRatio = bt.dashRatio ?? .5, this.dashOffset = bt.dashOffset ?? 0, this.width = bt.width ? bt.width : bt.sizeAttenuation ? nd.DEFAULT_WIDTH_ATTENUATED : nd.DEFAULT_WIDTH, this._sizeAttenuation = bt.sizeAttenuation ?? !1, this.colorMode = bt.colorMode ?? 0, this._color = bt.color ?? null, this.useColors = bt.useColors ?? !1, this._colorsDistributionType = bt.colorDistributionType ?? 0, this.colorsSampling = bt.colorsSampling ?? Bt.d.NEAREST_NEAREST, this._colors = bt.colors ?? null, this.dashCount = bt.dashCount ?? 1, this.resolution = bt.resolution ?? new ht.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), bt.colorsTexture ? this.colorsTexture = bt.colorsTexture : this._colors ? this.colorsTexture = ld.CreateColorsTexture(`${tt.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? nd.DEFAULT_COLOR, ld.PrepareEmptyColorsTexture(this._scene)), this._engine.Zx.add((() => {
          ld.DisposeEmptyColorsTexture()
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
        const jt = [{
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
        return this._cameraFacing && jt.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === tt && jt.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: jt,
          vertex: this._cameraFacing && this._isGLSL(tt) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(tt) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(tt) {
        if (this._cameraFacing) {
          tt.ajt("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || tt.ajt("viewProjection", this._scene.getTransformMatrix());
          const jt = ht.j.Vector4[0];
          jt.x = this._aspect, jt.y = this._resolution.x, jt.z = this._resolution.y, jt.w = this.width, tt.updateVector4("grl_aspect_resolution_lineWidth", jt)
        }
        const jt = ht.j.Vector4[0];
        jt.x = ld.BooleanToNumber(this.useDash), jt.y = this._dashArray, jt.z = this.dashOffset, jt.w = this.dashRatio, tt.updateVector4("grl_dashOptions", jt);
        const bt = ht.j.Vector4[1];
        bt.x = this.colorMode, bt.y = this.visibility, bt.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, bt.w = ld.BooleanToNumber(this.useColors), tt.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", bt), this._color && tt.updateColor3("grl_singleColor", this._color);
        const dt = this.colorsTexture ?? nd.EmptyColorsTexture;
        tt.setTexture("grl_colors", dt), tt.updateFloat2("grl_textureSize", dt?.getSize().width ?? 1, dt?.getSize().height ?? 1)
      }
      prepareDefines(tt, jt, bt) {
        tt.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, tt.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, tt.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, tt.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = jt.useRightHandedSystem, tt.GREASED_LINE_CAMERA_FACING = this._cameraFacing, tt.GREASED_LINE_USE_OFFSETS = !!bt.offsets
      }
      getClassName() {
        return Yd.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(jt) ? function(tt, jt) {
          if ("vertex" === tt) {
            const tt = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return jt && (tt["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), tt
          }
          return "fragment" === tt ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(tt, this._cameraFacing) : function(tt, jt) {
          if ("vertex" === tt) {
            const tt = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return jt && (tt["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), tt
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = this._colors?.length ?? 0;
        if (this._colors = tt, null !== tt && 0 !== tt.length) {
          if (!jt || bt)
            if (this.colorsTexture && dt === tt.length && !bt) {
              const jt = ld.Color3toRGBAUint8(tt);
              this.colorsTexture.update(jt)
            } else this.colorsTexture?.dispose(), this.colorsTexture = ld.CreateColorsTexture(`${this._material.name}-colors-texture`, tt, this.colorsSampling, this._scene)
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== tt || null !== this._color && null === tt ? (this._color = tt, jt || this.markAllDefinesAsDirty()) : this._color = tt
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
          jt = {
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
        return this._colors && (jt.colors = this._colors), this._color && (jt.color = this._color), tt.greasedLineMaterialOptions = jt, tt
      }
      parse(tt, jt, bt) {
        super.parse(tt, jt, bt);
        const dt = tt.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), dt.color && this.setColor(dt.color, !0), dt.colorDistributionType && (this.colorsDistributionType = dt.colorDistributionType), dt.colors && (this.colors = dt.colors), dt.colorsSampling && (this.colorsSampling = dt.colorsSampling), dt.colorMode && (this.colorMode = dt.colorMode), dt.useColors && (this.useColors = dt.useColors), dt.visibility && (this.visibility = dt.visibility), dt.useDash && (this.useDash = dt.useDash), dt.dashCount && (this.dashCount = dt.dashCount), dt.dashRatio && (this.dashRatio = dt.dashRatio), dt.dashOffset && (this.dashOffset = dt.dashOffset), dt.width && (this.width = dt.width), dt.sizeAttenuation && (this.sizeAttenuation = dt.sizeAttenuation), dt.resolution && (this.resolution = dt.resolution), this.colors ? this.colorsTexture = ld.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, jt) : ld.PrepareEmptyColorsTexture(jt), this.markAllDefinesAsDirty()
      }
      copyTo(tt) {
        const jt = tt;
        jt.colorsTexture?.dispose(), this._colors && (jt.colorsTexture = ld.CreateColorsTexture(`${jt._material.name}-colors-texture`, this._colors, jt.colorsSampling, this._scene)), jt.setColor(this.color, !0), jt.colorsDistributionType = this.colorsDistributionType, jt.colorsSampling = this.colorsSampling, jt.colorMode = this.colorMode, jt.useColors = this.useColors, jt.visibility = this.visibility, jt.useDash = this.useDash, jt.dashCount = this.dashCount, jt.dashRatio = this.dashRatio, jt.dashOffset = this.dashOffset, jt.width = this.width, jt.sizeAttenuation = this.sizeAttenuation, jt.resolution = this.resolution, jt.markAllDefinesAsDirty()
      }
      _isGLSL(tt) {
        return 0 === tt || this._forceGLSL
      }
    }
    Yd.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", Yd.ForceGLSL = !1;
    var Nd = bt(42224),
      vd = bt(42237),
      Od = bt(40185),
      Sd = bt(42289),
      Md = bt(41657);
    class Hd extends Sd.q {
      constructor(tt, jt, dt) {
        const qt = jt.HI(),
          Kt = qt.isWebGPU && !(dt.forceGLSL || Hd.ForceGLSL),
          Wt = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        jt.useRightHandedSystem && Wt.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Dt = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        dt.cameraFacing ? (Wt.push("GREASED_LINE_CAMERA_FACING"), Dt.push("grl_previousAndSide", "grl_nextAndCounters")) : (Dt.push("grl_slopes"), Dt.push("grl_counters"));
        const Qt = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Kt || Qt.push("world", "viewProjection", "view", "projection"), super(tt, jt, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Kt ? ["Scene", "Mesh"] : void 0,
            attributes: Dt,
            uniforms: Qt,
            samplers: Kt ? [] : ["grlColors"],
            defines: Wt,
            extraInitializationsAsync: async () => {
              Kt ? await Promise.all([bt.e(653).then((() => bt(65268))), bt.e(709).then((() => bt(65275)))]) : await Promise.all([bt.e(646).then((() => bt(65281))), bt.e(710).then((() => bt(65285)))])
            },
            shaderLanguage: Kt ? 1 : 0
          }), this._color = Ft.b.White(), this._colorsDistributionType = 0, this._colorsTexture = null, dt = dt || {
            color: nd.DEFAULT_COLOR
          }, this.visibility = dt.visibility ?? 1, this.useDash = dt.useDash ?? !1, this.dashRatio = dt.dashRatio ?? .5, this.dashOffset = dt.dashOffset ?? 0, this.dashCount = dt.dashCount ?? 1, this.width = dt.width ? dt.width : dt.sizeAttenuation && dt.cameraFacing ? nd.DEFAULT_WIDTH_ATTENUATED : nd.DEFAULT_WIDTH, this.sizeAttenuation = dt.sizeAttenuation ?? !1, this.color = dt.color ?? Ft.b.White(), this.useColors = dt.useColors ?? !1, this.colorsDistributionType = dt.colorDistributionType ?? 0, this.colorsSampling = dt.colorsSampling ?? Bt.d.NEAREST_NEAREST, this.colorMode = dt.colorMode ?? 0, this._colors = dt.colors ?? null, this._cameraFacing = dt.cameraFacing ?? !0, this.resolution = dt.resolution ?? new ht.n(qt.getRenderWidth(), qt.getRenderHeight()), dt.colorsTexture ? this.colorsTexture = dt.colorsTexture : this._colors ? this.colorsTexture = ld.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, jt) : (this._color = this._color ?? nd.DEFAULT_COLOR, this.colorsTexture = ld.PrepareEmptyColorsTexture(jt)), Kt) {
          const tt = new Md.b;
          tt.setParameters(), tt.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", tt)
        }
        qt.Zx.add((() => {
          ld.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== nd.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new ht.n(this._colorMode, this._colorsDistributionType))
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = this._colors?.length ?? 0;
        if (this._colors = tt, null !== tt && 0 !== tt.length) {
          if (!jt || bt)
            if (this._colorsTexture && dt === tt.length && !bt) {
              const jt = ld.Color3toRGBAUint8(tt);
              this._colorsTexture.update(jt)
            } else this._colorsTexture && this._colorsTexture !== nd.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = ld.CreateColorsTexture(`${this.name}-colors-texture`, tt, this.colorsSampling, this.Hx())
        } else {
          this._colorsTexture && this._colorsTexture !== nd.EmptyColorsTexture && this._colorsTexture.dispose();
          const tt = this.Hx();
          tt && (this.colorsTexture = ld.PrepareEmptyColorsTexture(tt))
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
        this._useColors = tt, this.setFloat("grlUseColors", ld.BooleanToNumber(tt))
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
        this._useDash = tt, this.setFloat("grlUseDash", ld.BooleanToNumber(tt))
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
        this._sizeAttenuation = tt, this.setFloat("grlSizeAttenuation", ld.BooleanToNumber(tt))
      }
      get color() {
        return this._color
      }
      set color(tt) {
        this.setColor(tt)
      }
      setColor(tt) {
        tt = tt ?? nd.DEFAULT_COLOR, this._color = tt, this.setColor3("grlColor", tt)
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
          jt = {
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
        return this._colors && (jt.colors = this._colors), tt.greasedLineMaterialOptions = jt, tt
      }
      parse(tt, jt, bt) {
        const dt = tt.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), dt.color && (this.color = dt.color), dt.colorDistributionType && (this.colorsDistributionType = dt.colorDistributionType), dt.colorsSampling && (this.colorsSampling = dt.colorsSampling), dt.colorMode && (this.colorMode = dt.colorMode), dt.useColors && (this.useColors = dt.useColors), dt.visibility && (this.visibility = dt.visibility), dt.useDash && (this.useDash = dt.useDash), dt.dashCount && (this.dashCount = dt.dashCount), dt.dashRatio && (this.dashRatio = dt.dashRatio), dt.dashOffset && (this.dashOffset = dt.dashOffset), dt.width && (this.width = dt.width), dt.sizeAttenuation && (this.sizeAttenuation = dt.sizeAttenuation), dt.resolution && (this.resolution = dt.resolution), dt.colors ? this.colorsTexture = ld.CreateColorsTexture(`${this.name}-colors-texture`, dt.colors, this.colorsSampling, this.Hx()) : this.colorsTexture = ld.PrepareEmptyColorsTexture(jt), this._cameraFacing = dt.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var cd, sd, md;
    Hd.ForceGLSL = !1,
      function(tt) {
        tt[tt.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", tt[tt.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(cd || (cd = {})),
      function(tt) {
        tt[tt.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", tt[tt.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", tt[tt.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(sd || (sd = {})),
      function(tt) {
        tt[tt.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", tt[tt.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", tt[tt.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", tt[tt.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", tt[tt.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(md || (md = {}));
    class ed extends Nd.d {
      constructor(tt, jt, bt) {
        super(tt, jt, null, null, !1, !1), this.name = tt, this._options = bt, this._lazy = !1, this._updatable = !1, this._engine = jt.HI(), this._lazy = bt.lazy ?? !1, this._updatable = bt.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = bt.colorPointers ?? [], this._widths = bt.widths ?? new Array(bt.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(tt) {
        let jt = 0;
        for (const dt of this._points) jt += dt.length;
        const bt = jt / 3 * 2 - this._widths.length;
        for (let dt = 0; dt < bt; dt++) this._widths.push(tt)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.eI && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(tt, jt) {
        for (const bt of tt) this._points.push(bt);
        this._lazy || this.setPoints(this._points, jt)
      }
      dispose(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(tt, jt)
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
        this.material instanceof Hd && this.material.setDefine("GREASED_LINE_USE_OFFSETS", tt?.length > 0), this._offsets = tt, this._offsetsBuffer ? this._offsetsBuffer.update(tt) : this._createOffsetsBuffer(tt)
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
        if (this.material && this.material instanceof Hd) return this.material;
        const tt = this.material?.pluginManager?.getPlugin(Yd.GREASED_LINE_MATERIAL_NAME);
        return tt || void 0
      }
      get points() {
        const tt = [];
        return Od.d.DeepCopy(this._points, tt), tt
      }
      setPoints(tt, jt) {
        this._points = ld.ConvertPoints(tt, jt?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), jt?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, jt)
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
        const jt = new vd.d;
        return jt.positions = this._vertexPositions, jt.indices = this._indices, jt.uvs = this._uvs, tt && (jt.normals = [], vd.d.ComputeNormals(this._vertexPositions, this._indices, jt.normals)), jt.applyToMesh(this, this._options.updatable), jt
      }
      _createOffsetsBuffer(tt) {
        const jt = this._scene.HI(),
          bt = new Zt.b(jt, tt, this._updatable, 3);
        this.setVerticesBuffer(bt.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = bt
      }
    }
    class Ud {
      constructor(tt, jt) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = tt, this.wasAddedByNoopNode = jt
      }
      getIndicesAccessor(tt, jt, bt, dt, qt) {
        return this._indicesAccessorMap.get(tt)?.get(jt)?.get(bt)?.get(dt)?.get(qt)
      }
      setIndicesAccessor(tt, jt, bt, dt, qt, Kt) {
        let Wt = this._indicesAccessorMap.get(tt);
        Wt || (Wt = new Map, this._indicesAccessorMap.set(tt, Wt));
        let Dt = Wt.get(jt);
        Dt || (Dt = new Map, Wt.set(jt, Dt));
        let Qt = Dt.get(bt);
        Qt || (Qt = new Map, Dt.set(bt, Qt));
        let Ct = Qt.get(dt);
        Ct || (Ct = new Map, Qt.set(dt, Ct)), Ct.set(qt, Kt)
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
      setVertexBufferView(tt, jt) {
        this._vertexBufferViewMap.set(tt, jt)
      }
      setRemappedBufferView(tt, jt, bt) {
        this._remappedBufferView.set(tt, new Map), this._remappedBufferView.get(tt).set(jt, bt)
      }
      getRemappedBufferView(tt, jt) {
        return this._remappedBufferView.get(tt)?.get(jt)
      }
      getVertexAccessor(tt, jt, bt) {
        return this._vertexAccessorMap.get(tt)?.get(jt)?.get(bt)
      }
      setVertexAccessor(tt, jt, bt, dt) {
        let qt = this._vertexAccessorMap.get(tt);
        qt || (qt = new Map, this._vertexAccessorMap.set(tt, qt));
        let Kt = qt.get(jt);
        Kt || (Kt = new Map, qt.set(jt, Kt)), Kt.set(bt, dt)
      }
      hasVertexColorAlpha(tt) {
        return this._vertexMapColorAlpha.get(tt) || !1
      }
      setHasVertexColorAlpha(tt, jt) {
        return this._vertexMapColorAlpha.set(tt, jt)
      }
      getMesh(tt) {
        return this._meshMap.get(tt)
      }
      setMesh(tt, jt) {
        this._meshMap.set(tt, jt)
      }
      bindMorphDataToMesh(tt, jt) {
        const bt = this._meshMorphTargetMap.get(tt) || [];
        this._meshMorphTargetMap.set(tt, bt), -1 === bt.indexOf(jt) && bt.push(jt)
      }
      getMorphTargetsFromMesh(tt) {
        return this._meshMorphTargetMap.get(tt)
      }
    }
    class Gd {
      _ApplyExtension(tt, jt, bt, dt) {
        if (bt >= jt.length) return Promise.resolve(tt);
        const qt = dt(jt[bt], tt);
        return qt ? qt.then((async tt => tt ? await this._ApplyExtension(tt, jt, bt + 1, dt) : null)) : this._ApplyExtension(tt, jt, bt + 1, dt)
      }
      _ApplyExtensions(tt, jt) {
        const bt = [];
        for (const dt of Gd._ExtensionNames) bt.push(this._extensions[dt]);
        return this._ApplyExtension(tt, bt, 0, jt)
      }
      _extensionsPostExportNodeAsync(tt, jt, bt, dt, qt) {
        return this._ApplyExtensions(jt, ((jt, Kt) => jt.postExportNodeAsync && jt.postExportNodeAsync(tt, Kt, bt, dt, qt, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(tt, jt, bt) {
        return this._ApplyExtensions(jt, ((jt, dt) => jt.postExportMaterialAsync && jt.postExportMaterialAsync(tt, dt, bt)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        return await Promise.all(Gd._ExtensionNames.map((async qt => {
          const Kt = this._extensions[qt];
          if (Kt.postExportMaterialAdditionalTexturesAsync) {
            const qt = await Kt.postExportMaterialAdditionalTexturesAsync(tt, jt, bt);
            dt.push(...qt)
          }
        }))), dt
      }
      _extensionsPostExportTextures(tt, jt, bt) {
        for (const dt of Gd._ExtensionNames) {
          const qt = this._extensions[dt];
          qt.postExportTexture && qt.postExportTexture(tt, jt, bt)
        }
      }
      _extensionsPostExportMeshPrimitive(tt) {
        for (const jt of Gd._ExtensionNames) {
          const bt = this._extensions[jt];
          bt.postExportMeshPrimitive && bt.postExportMeshPrimitive(tt, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const tt of Gd._ExtensionNames) {
          const jt = this._extensions[tt];
          jt.preGenerateBinaryAsync && await jt.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(tt) {
        for (const jt of Gd._ExtensionNames) {
          const bt = this._extensions[jt];
          bt.enabled && tt(bt)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((tt => {
          var jt, bt, dt;
          tt.wasUsed && ((jt = this._glTF).extensionsUsed || (jt.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(tt.name) && this._glTF.extensionsUsed.push(tt.name), tt.required && ((bt = this._glTF).extensionsRequired || (bt.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(tt.name) && this._glTF.extensionsRequired.push(tt.name)), (dt = this._glTF).extensions || (dt.extensions = {}), tt.onExporting && tt.onExporting())
        }))
      }
      _loadExtensions() {
        for (const tt of Gd._ExtensionNames) {
          const jt = Gd._ExtensionFactories[tt](this);
          this._extensions[tt] = jt
        }
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nt.d.LastCreatedScene,
          jt = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Tt.c.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Hb(this), this._extensions = {}, this._bufferManager = new dd, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !tt) throw new Error("No scene available to export");
        this._babylonScene = tt, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: tt => tt?.iG?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...jt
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
      static RegisterExtension(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        Gd.UnregisterExtension(tt) && qt.Tools.Warn(`Extension with the name ${tt} already exists`), Gd._ExtensionFactories[tt] = jt;
        const dt = bt ?? 0;
        Gd._ExtensionOrders[tt] = dt;
        let Kt = Gd._ExtensionNames.length;
        for (let qt = 0; qt < Gd._ExtensionNames.length; qt++) {
          const tt = Gd._ExtensionNames[qt];
          if (dt < Gd._ExtensionOrders[tt]) {
            Kt = qt;
            break
          }
        }
        Gd._ExtensionNames.splice(Kt, 0, tt)
      }
      static UnregisterExtension(tt) {
        if (!Gd._ExtensionFactories[tt]) return !1;
        delete Gd._ExtensionFactories[tt], delete Gd._ExtensionOrders[tt];
        const jt = Gd._ExtensionNames.indexOf(tt);
        return -1 !== jt && Gd._ExtensionNames.splice(jt, 1), !0
      }
      _generateJSON(tt, jt, bt) {
        const dt = {
          byteLength: tt
        };
        return dt.byteLength && (this._glTF.buffers = [dt]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.xT = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (dt.uri = jt + ".bin"), bt ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(tt) {
        const jt = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const bt = this._generateJSON(jt.byteLength, tt, !0),
          dt = new Blob([jt], {
            type: "application/octet-stream"
          }),
          qt = tt + ".gltf",
          Kt = tt + ".bin",
          Wt = new Ct;
        if (Wt.files[qt] = bt, Wt.files[Kt] = dt, this._imageData)
          for (const Dt in this._imageData) Wt.files[Dt] = this._imageData[Dt];
        return Wt
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(tt) {
        const jt = tt % 4;
        return 0 === jt ? jt : 4 - jt
      }
      async generateGLBAsync(tt) {
        this._shouldUseGlb = !0;
        const jt = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const bt = this._generateJSON(jt.byteLength),
          dt = tt + ".glb";
        let qt, Kt = bt.length;
        if ("undefined" !== typeof TextEncoder) {
          qt = (new TextEncoder).encode(bt), Kt = qt.length
        }
        const Wt = this._getPadding(Kt),
          Dt = this._getPadding(jt.byteLength),
          Qt = 28 + Kt + Wt + jt.byteLength + Dt,
          Jt = new jd(Qt);
        if (Jt.writeUInt32(1179937895), Jt.writeUInt32(2), Jt.writeUInt32(Qt), Jt.writeUInt32(Kt + Wt), Jt.writeUInt32(1313821514), qt) Jt.writeTypedArray(qt);
        else {
          const tt = "_".charCodeAt(0);
          for (let jt = 0; jt < Kt; ++jt) {
            const dt = bt.charCodeAt(jt);
            dt != bt.codePointAt(jt) ? Jt.writeUInt8(tt) : Jt.writeUInt8(dt)
          }
        }
        for (let Ct = 0; Ct < Wt; ++Ct) Jt.writeUInt8(32);
        Jt.writeUInt32(jt.byteLength + Dt), Jt.writeUInt32(5130562), Jt.writeTypedArray(jt);
        for (let Ct = 0; Ct < Dt; ++Ct) Jt.writeUInt8(0);
        const Vt = new Ct;
        return Vt.files[dt] = new Blob([Jt.getOutputData()], {
          type: "application/octet-stream"
        }), Vt
      }
      _setNodeTransformation(tt, jt, bt) {
        if (jt.getPivotPoint().equalsWithEpsilon(Gb, mb.b) || qt.Tools.Warn("Pivot points are not supported in the glTF serializer"), !jt.position.equalsWithEpsilon(Gb, mb.b)) {
          const qt = dt.TmpVectors.sI[0].Tm(jt.position);
          bt && Eb(qt), tt.translation = qt.RKt()
        }
        jt.iJ.equalsWithEpsilon(hb, mb.b) || (tt.scale = jt.iJ.RKt());
        const Kt = jt.rotationQuaternion?.clone() || dt.Quaternion.FromEulerAngles(jt.rotation.x, jt.rotation.y, jt.rotation.z);
        Kt.equalsWithEpsilon(xb, mb.b) || (bt && Fb(Kt), tt.rotation = Kt.normalize().RKt())
      }
      _setCameraTransformation(tt, jt, bt) {
        const qt = dt.TmpVectors.sI[0],
          Kt = dt.TmpVectors.Quaternion[0],
          Wt = jt.getWorldMatrix();
        if (jt.parent) {
          const tt = jt.parent.getWorldMatrix().invertToRef(dt.TmpVectors.Matrix[0]);
          Wt.multiplyToRef(tt, dt.TmpVectors.Matrix[1]).decompose(void 0, Kt, qt)
        } else Wt.decompose(void 0, Kt, qt);
        qt.equalsWithEpsilon(Gb, mb.b) || (bt && Eb(qt), tt.translation = qt.RKt()), bt && Fb(Kt), this._babylonScene.useRightHandedSystem || yb(Kt), Kt.equalsWithEpsilon(xb, mb.b) || (tt.rotation = Kt.RKt())
      }
      _listAvailableCameras() {
        for (const tt of this._babylonScene.cameras) {
          const jt = {
            type: tt.mode === qd.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (tt.name && (jt.name = tt.name), "perspective" === jt.type) jt.perspective = {
            aspectRatio: tt.HI().getAspectRatio(tt),
            yfov: tt.fovMode === qd.d.FOVMODE_VERTICAL_FIXED ? tt.fov : tt.fov * tt.HI().getAspectRatio(tt),
            znear: tt.minZ,
            zfar: tt.maxZ
          };
          else if ("orthographic" === jt.type) {
            const bt = tt.orthoLeft && tt.orthoRight ? .5 * (tt.orthoRight - tt.orthoLeft) : .5 * tt.HI().getRenderWidth(),
              dt = tt.orthoBottom && tt.orthoTop ? .5 * (tt.orthoTop - tt.orthoBottom) : .5 * tt.HI().getRenderHeight();
            jt.orthographic = {
              xmag: bt,
              ymag: dt,
              znear: tt.minZ,
              zfar: tt.maxZ
            }
          }
          this._camerasMap.set(tt, jt)
        }
      }
      _exportAndAssignCameras() {
        const tt = Array.from(this._camerasMap.values());
        for (const jt of tt) {
          const tt = this._nodesCameraMap.get(jt);
          if (void 0 !== tt) {
            this._cameras.push(jt);
            for (const jt of tt) jt.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const tt of this._babylonScene.skeletons) {
          if (tt.bones.length <= 0) continue;
          const jt = {
            joints: []
          };
          this._skinMap.set(tt, jt)
        }
      }
      _exportAndAssignSkeletons(tt) {
        for (const bt of this._babylonScene.skeletons) {
          if (bt.bones.length <= 0) continue;
          const Kt = this._skinMap.get(bt);
          if (void 0 == Kt) continue;
          const Wt = {};
          let Dt = -1;
          for (let tt = 0; tt < bt.bones.length; ++tt) {
            const jt = bt.bones[tt],
              dt = jt.getIndex() ?? tt; - 1 !== dt && (Wt[dt] = jt, dt > Dt && (Dt = dt))
          }
          const Qt = [];
          for (let bt = 0; bt <= Dt; ++bt) {
            const Dt = Wt[bt],
              Ct = Dt.getTransformNode(),
              Jt = Ct ? this._nodeMap.get(Ct) : void 0;
            if (void 0 === Jt) {
              qt.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Kt.joints.push(Jt);
            const Vt = Dt.getAbsoluteInverseBindMatrix().clone();
            tt.has(Ct) && (jt = Vt, eb.invertToRef(dt.TmpVectors.Matrix[0]).multiplyToRef(jt, jt).multiplyToRef(eb, jt)), Qt.push(Vt)
          }
          const Ct = this._nodesSkinMap.get(Kt);
          if (Kt.joints.length > 0 && void 0 !== Ct) {
            const tt = new Float32Array(16 * Qt.length);
            Qt.forEach(((jt, bt) => {
              tt.set(jt.m, 16 * bt)
            }));
            const jt = this._bufferManager.createBufferView(tt);
            this._accessors.push(this._bufferManager.createAccessor(jt, "MAT4", 5126, Qt.length)), Kt.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Kt);
            const bt = this._skins.length - 1;
            for (const dt of Ct) dt.skin = bt
          }
        }
        var jt
      }
      async _exportSceneAsync() {
        const tt = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const jt = this._options.metadataSelector(this._babylonScene.metadata);
          jt && (tt.extras = jt)
        }
        const jt = new Array,
          bt = new Array,
          dt = new Array,
          qt = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Kt;
        if (qt && !this._options.includeCoordinateSystemConversionNodes)
          for (const Ct of this._babylonScene.animationGroups)
            for (const tt of Ct.targetedAnimations) {
              const jt = tt.target;
              jt instanceof Vt.c && !jt.parent && (Kt ?? (Kt = new Set)).add(jt)
            }
        for (const Ct of this._babylonScene.rootNodes) {
          const tt = Ct.animations,
            Wt = !!tt && tt.length > 0 || Kt?.has(Ct);
          qt && !this._options.includeCoordinateSystemConversionNodes && Ub(Ct, this._babylonScene.useRightHandedSystem) && !Wt ? dt.push(...Ct.getChildren()) : this._babylonScene.useRightHandedSystem ? jt.push(Ct) : bt.push(Ct)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Wt = new Ud(!0, !1);
        tt.nodes.push(...await this._exportNodesAsync(bt, Wt));
        const Dt = new Ud(!1, !1);
        tt.nodes.push(...await this._exportNodesAsync(jt, Dt));
        const Qt = new Ud(!1, !0);
        tt.nodes.push(...await this._exportNodesAsync(dt, Qt)), tt.nodes.length && this._scenes.push(tt), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Wt.getNodesSet()), this._babylonScene.animationGroups.length && pd._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Wt.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(tt) {
        return this._nodeMap.get(tt)
      }
      _getAnimationIndex(tt) {
        return this._animationGroupMap.get(tt)
      }
      _getCameraIndex(tt) {
        const jt = this._camerasMap.get(tt);
        if (!jt) return;
        const bt = this._cameras.indexOf(jt);
        return bt >= 0 ? bt : void 0
      }
      _getMaterialIndex(tt) {
        return this._materialMap.get(tt)
      }
      _getRootIndex(tt, jt) {
        switch (tt) {
          case "nodes":
            return this._getNodeIndex(jt);
          case "animations":
            return this._getAnimationIndex(jt);
          case "cameras":
            return this._getCameraIndex(jt);
          case "materials":
            return this._getMaterialIndex(jt);
          case "meshes": {
            const tt = this._getNodeIndex(jt);
            return void 0 === tt ? void 0 : this._nodes[tt]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(jt)?.index;
          case "images": {
            const tt = this._materialExporter.getTextureInfo(jt)?.index;
            if (void 0 === tt) return;
            const bt = this._textures[tt];
            for (const jt of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const tt = bt?.extensions?.[jt]?.source;
              if ("number" === typeof tt) return tt
            }
            return bt?.source
          }
          case "samplers": {
            const tt = this._materialExporter.getTextureInfo(jt)?.index;
            return void 0 === tt ? void 0 : this._textures[tt]?.sampler
          }
          case "skins": {
            const tt = this._skinMap.get(jt),
              bt = tt ? this._skins.indexOf(tt) : -1;
            return bt >= 0 ? bt : void 0
          }
          case "scenes":
            return jt === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(tt, jt, bt) {
        const dt = this._nodes[tt];
        if (!dt) throw new Error(`Cannot write ${jt}: glTF node ${tt} does not exist.`);
        dt.extensions || (dt.extensions = {}), dt.extensions[jt] = bt
      }
      _shouldExportNode(tt) {
        let jt = this._shouldExportNodeMap.get(tt);
        return void 0 === jt && (jt = this._options.shouldExportNode(tt), this._shouldExportNodeMap.set(tt, jt)), jt
      }
      async _exportNodesAsync(tt, jt) {
        const bt = new Array;
        this._exportBuffers(tt, jt);
        for (const dt of tt) await this._exportNodeAsync(dt, bt, jt);
        return bt
      }
      _collectBuffers(tt, jt, bt, dt, qt) {
        if (this._shouldExportNode(tt) && tt instanceof pt.e && tt.geometry) {
          const Kt = tt.geometry.getVertexBuffers();
          if (Kt)
            for (const dt in Kt) {
              if (!gb(dt)) continue;
              const Wt = Kt[dt];
              qt.setHasVertexColorAlpha(Wt, tt.hasVertexAlpha);
              const Dt = Wt._buffer,
                Qt = jt.get(Dt) || [];
              jt.set(Dt, Qt), -1 === Qt.indexOf(Wt) && Qt.push(Wt);
              const Ct = bt.get(Wt) || [];
              bt.set(Wt, Ct), -1 === Ct.indexOf(tt) && Ct.push(tt)
            }
          const Wt = tt.morphTargetManager;
          if (Wt)
            for (let jt = 0; jt < Wt.numTargets; jt++) {
              const bt = Wt.getTarget(jt),
                qt = dt.get(bt) || [];
              dt.set(bt, qt), -1 === qt.indexOf(tt) && qt.push(tt)
            }
        }
        for (const Kt of tt.getChildren()) this._collectBuffers(Kt, jt, bt, dt, qt)
      }
      _exportBuffers(tt, jt) {
        const bt = new Map,
          dt = new Map,
          qt = new Map;
        for (const Dt of tt) this._collectBuffers(Dt, bt, dt, qt, jt);
        const Kt = Array.from(bt.keys());
        for (const Dt of Kt) {
          const tt = Dt.getData();
          if (!tt) throw new Error("Buffer data is not available");
          const qt = bt.get(Dt);
          if (!qt) continue;
          const Kt = qt[0].byteStride;
          if (qt.some((tt => tt.byteStride !== Kt))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Wt = fb(tt).slice();
          for (const jt of qt) {
            const tt = dt.get(jt),
              {
                byteOffset: bt,
                byteStride: qt,
                componentCount: Kt,
                type: Dt,
                count: Qt,
                normalized: Ct,
                kind: Vt
              } = Pb(jt, tt);
            switch (Vt) {
              case Jt.g.NormalKind:
              case Jt.g.TangentKind:
                (0, cb.g)(Wt, bt, qt, Kt, Dt, Qt, Ct, (tt => {
                  const jt = Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1] + tt[2] * tt[2]);
                  if (jt > 0) {
                    const bt = 1 / jt;
                    tt[0] *= bt, tt[1] *= bt, tt[2] *= bt
                  }
                }));
                break;
              case Jt.g.ColorKind: {
                const jt = tt.filter((tt => tt.material instanceof Wd.StandardMaterial || null == tt.material)).length;
                if (0 == jt) break;
                if (jt != tt.length) {
                  St.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Dt == Jt.g.UNSIGNED_BYTE && St.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const dt = new ot.Color3,
                  Vt = new ot.d,
                  pt = this._babylonScene.HI().useExactSrgbConversions;
                (0, cb.g)(Wt, bt, qt, Kt, Dt, Qt, Ct, (tt => {
                  3 === tt.length ? (dt.wC(tt, 0), dt.toLinearSpaceToRef(dt, pt), dt.toArray(tt, 0)) : (Vt.wC(tt, 0), Vt.toLinearSpaceToRef(Vt, pt), Vt.toArray(tt, 0))
                }))
              }
            }
          }
          if (jt.convertToRightHanded) {
            for (const tt of qt) {
              const jt = dt.get(tt),
                {
                  byteOffset: bt,
                  byteStride: qt,
                  componentCount: Kt,
                  type: Dt,
                  count: Qt,
                  normalized: Ct,
                  kind: Vt
                } = Pb(tt, jt);
              switch (Vt) {
                case Jt.g.PositionKind:
                case Jt.g.NormalKind:
                case Jt.g.TangentKind:
                  (0, cb.g)(Wt, bt, qt, Kt, Dt, Qt, Ct, (tt => {
                    tt[0] = -tt[0]
                  }))
              }
            }
            jt.convertedToRightHandedBuffers.set(Dt, Wt)
          }
          const Qt = this._bufferManager.createBufferView(Wt, Kt);
          jt.setVertexBufferView(Dt, Qt);
          const Ct = new Map;
          for (const jt of qt) {
            const tt = dt.get(jt),
              {
                kind: bt,
                totalVertices: qt
              } = Pb(jt, tt);
            switch (bt) {
              case Jt.g.MatricesIndicesKind:
              case Jt.g.MatricesIndicesExtraKind:
                if (jt.type == Jt.g.FLOAT) {
                  const tt = jt.getFloatData(qt);
                  null !== tt && Ct.set(jt, tt)
                }
            }
          }
          0 !== Ct.size && St.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Vt = Array.from(Ct.keys());
          for (const bt of Vt) {
            const tt = Ct.get(bt);
            if (!tt) continue;
            const dt = tt.some((tt => tt >= 256)),
              qt = new(dt ? Uint16Array : Uint8Array)(tt.length);
            for (let jt = 0; jt < tt.length; jt++) qt[jt] = tt[jt];
            const Kt = this._bufferManager.createBufferView(qt, 4 * (dt ? 2 : 1));
            jt.setRemappedBufferView(Dt, bt, Kt)
          }
        }
        const Wt = Array.from(qt.keys());
        for (const Dt of Wt) {
          const tt = qt.get(Dt);
          if (!tt) continue;
          const bt = Id(Dt, tt[0], this._bufferManager, this._bufferViews, this._accessors, jt.convertToRightHanded);
          for (const dt of tt) jt.bindMorphDataToMesh(dt, bt)
        }
      }
      async _exportNodeAsync(tt, jt, bt) {
        let dt = this._nodeMap.get(tt);
        if (void 0 !== dt) return void(jt.includes(dt) || jt.push(dt));
        const qt = await this._createNodeAsync(tt, bt);
        if (qt) {
          dt = this._nodes.length, this._nodes.push(qt), this._nodeMap.set(tt, dt), bt.pushExportedNode(tt), jt.push(dt);
          const Kt = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Wt = [];
          this._babylonScene.animationGroups.length || (pd._CreateMorphTargetAnimationFromMorphTargetAnimations(tt, Kt, Wt, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, bt.convertToRightHanded, this._options.shouldExportAnimation), tt.animations.length && pd._CreateNodeAnimationFromNodeAnimations(tt, Kt, Wt, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, bt.convertToRightHanded, this._options.shouldExportAnimation)), Kt.channels.length && Kt.samplers.length && this._animations.push(Kt), Wt.forEach((tt => {
            tt.channels.length && tt.samplers.length && this._animations.push(tt)
          }))
        }
        const Kt = qt ? [] : jt;
        for (const Wt of tt.getChildren()) await this._exportNodeAsync(Wt, Kt, bt);
        qt && Kt.length && (qt.children = Kt)
      }
      async _createNodeAsync(tt, jt) {
        if (!this._shouldExportNode(tt)) return null;
        const bt = {};
        if (tt.name && (bt.name = tt.name), tt.metadata) {
          const jt = this._options.metadataSelector(tt.metadata);
          jt && (bt.extras = jt)
        }
        if (tt instanceof Vt.c && (this._setNodeTransformation(bt, tt, jt.convertToRightHanded), tt instanceof pt.e)) {
          const dt = tt instanceof It.b ? tt.VWt : tt;
          if (dt.kN && dt.kN.length > 0 && (bt.mesh = await this._exportMeshAsync(dt, jt)), tt.skeleton) {
            const jt = this._skinMap.get(tt.skeleton);
            void 0 !== jt && (void 0 === this._nodesSkinMap.get(jt) && this._nodesSkinMap.set(jt, []), this._nodesSkinMap.get(jt)?.push(bt))
          }
        }
        if (tt instanceof sb.i) {
          const dt = this._camerasMap.get(tt);
          if (dt) {
            void 0 === this._nodesCameraMap.get(dt) && this._nodesCameraMap.set(dt, []), this._setCameraTransformation(bt, tt, jt.convertToRightHanded);
            const qt = tt.parent;
            if (null !== qt && kb(tt, qt)) {
              const tt = this._nodeMap.get(qt);
              if (void 0 !== tt) {
                const jt = this._nodes[tt];
                return Lb(bt, jt), this._nodesCameraMap.get(dt)?.push(jt), null
              }
            }
            this._nodesCameraMap.get(dt)?.push(bt)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", bt, tt, this._nodeMap, jt.convertToRightHanded) ? bt : (St.d.Warn(`Not exporting node ${tt.name}`), null)
      }
      _exportIndices(tt, jt, bt, dt, qt, Wt, Dt, Qt, Ct) {
        let Jt = null;
        Ct.mode = function(tt) {
          switch (tt) {
            case Kt.e.TriangleFillMode:
              return 4;
            case Kt.e.TriangleStripDrawMode:
              return 5;
            case Kt.e.TriangleFanDrawMode:
              return 6;
            case Kt.e.PointListDrawMode:
            case Kt.e.PointFillMode:
              return 0;
            case Kt.e.LineLoopDrawMode:
              return 2;
            case Kt.e.LineListDrawMode:
              return 1;
            case Kt.e.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${tt}`)
        }(Wt);
        const Vt = Dt !== Kt.e.CounterClockWiseSideOrientation && function(tt) {
          switch (tt) {
            case Kt.e.TriangleFillMode:
            case Kt.e.TriangleStripDrawMode:
            case Kt.e.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Wt);
        if (Vt) {
          if (Wt === Kt.e.TriangleStripDrawMode || Wt === Kt.e.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Dt = jt ? new Uint32Array(dt) : new Uint16Array(dt);
          if (tt)
            for (let jt = 0; jt + 2 < dt; jt += 3) Dt[jt] = tt[bt + jt] + qt, Dt[jt + 1] = tt[bt + jt + 2] + qt, Dt[jt + 2] = tt[bt + jt + 1] + qt;
          else
            for (let tt = 0; tt + 2 < dt; tt += 3) Dt[tt] = tt, Dt[tt + 1] = tt + 2, Dt[tt + 2] = tt + 1;
          Jt = Dt
        } else if (tt && 0 !== qt) {
          const Kt = jt ? new Uint32Array(dt) : new Uint16Array(dt);
          for (let jt = 0; jt < dt; jt++) Kt[jt] = tt[bt + jt] + qt;
          Jt = Kt
        } else tt && (Jt = function(tt, jt, bt, dt) {
          let qt = tt;
          return 0 === jt && bt === tt.length || (qt = Array.isArray(tt) ? tt.slice(jt, jt + bt) : tt.subarray(jt, jt + bt)), qt instanceof Int32Array ? new Uint32Array(qt.buffer, qt.byteOffset, qt.length) : Array.isArray(qt) ? dt ? new Uint32Array(qt) : new Uint16Array(qt) : qt
        }(tt, bt, dt, jt));
        if (Jt) {
          let Kt = Qt.getIndicesAccessor(tt, bt, dt, qt, Vt);
          if (void 0 === Kt) {
            const Wt = this._bufferManager.createBufferView(Jt),
              Dt = jt ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Wt, "SCALAR", Dt, dt, 0)), Kt = this._accessors.length - 1, Qt.setIndicesAccessor(tt, bt, dt, qt, Vt, Kt)
          }
          Ct.indices = Kt
        }
      }
      _exportVertexBuffer(tt, jt, bt, dt, qt, Kt) {
        const Wt = tt.getKind();
        if (!gb(Wt)) return;
        if (Wt.startsWith("uv") && !this._options.exportUnusedUVs && (!jt || !this._materialNeedsUVsSet.has(jt))) return;
        let Dt = qt.getVertexAccessor(tt, bt, dt);
        if (void 0 === Dt) {
          const jt = qt.convertedToRightHandedBuffers.get(tt._buffer) || tt._buffer.getData(),
            Kt = Wt === Jt.g.PositionKind ? function(tt, jt, bt, dt) {
              const {
                byteOffset: qt,
                byteStride: Kt,
                type: Wt,
                normalized: Dt
              } = jt, Qt = jt.getSize(), Ct = new Array(Qt).fill(1 / 0), Jt = new Array(Qt).fill(-1 / 0);
              return (0, cb.g)(tt, qt + bt * Kt, Kt, Qt, Wt, dt * Qt, Dt, (tt => {
                for (let jt = 0; jt < Qt; jt++) Ct[jt] = Math.min(Ct[jt], tt[jt]), Jt[jt] = Math.max(Jt[jt], tt[jt])
              })), {
                min: Ct,
                max: Jt
              }
            }(jt, tt, bt, dt) : void 0,
            Qt = (Wt === Jt.g.MatricesIndicesKind || Wt === Jt.g.MatricesIndicesExtraKind) && tt.type === Jt.g.FLOAT,
            Ct = Qt ? Jt.g.UNSIGNED_BYTE : tt.type,
            Vt = Qt ? void 0 : tt.normalized,
            pt = Qt ? qt.getRemappedBufferView(tt._buffer, tt) : qt.getVertexBufferView(tt._buffer),
            It = tt.byteOffset + bt * tt.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(pt, function(tt, jt) {
            if (tt == Jt.g.ColorKind) return jt ? "VEC4" : "VEC3";
            switch (tt) {
              case Jt.g.PositionKind:
              case Jt.g.NormalKind:
                return "VEC3";
              case Jt.g.TangentKind:
              case Jt.g.MatricesIndicesKind:
              case Jt.g.MatricesIndicesExtraKind:
              case Jt.g.MatricesWeightsKind:
              case Jt.g.MatricesWeightsExtraKind:
                return "VEC4";
              case Jt.g.UVKind:
              case Jt.g.UV2Kind:
              case Jt.g.UV3Kind:
              case Jt.g.UV4Kind:
              case Jt.g.UV5Kind:
              case Jt.g.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${tt}`)
          }(Wt, qt.hasVertexColorAlpha(tt)), Ct, dt, It, Kt, Vt)), Dt = this._accessors.length - 1, qt.setVertexAccessor(tt, bt, dt, Dt)
        }
        Kt.attributes[function(tt) {
          switch (tt) {
            case Jt.g.PositionKind:
              return "POSITION";
            case Jt.g.NormalKind:
              return "NORMAL";
            case Jt.g.TangentKind:
              return "TANGENT";
            case Jt.g.ColorKind:
              return "COLOR_0";
            case Jt.g.UVKind:
              return "TEXCOORD_0";
            case Jt.g.UV2Kind:
              return "TEXCOORD_1";
            case Jt.g.UV3Kind:
              return "TEXCOORD_2";
            case Jt.g.UV4Kind:
              return "TEXCOORD_3";
            case Jt.g.UV5Kind:
              return "TEXCOORD_4";
            case Jt.g.UV6Kind:
              return "TEXCOORD_5";
            case Jt.g.MatricesIndicesKind:
              return "JOINTS_0";
            case Jt.g.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Jt.g.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Jt.g.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${tt}`)
        }(Wt)] = Dt
      }
      async _exportMaterialAsync(tt, jt, bt, dt) {
        let qt = this._materialMap.get(tt);
        if (void 0 === qt) {
          const dt = jt && Object.keys(jt).some((tt => tt.startsWith("uv")));
          if ((tt = tt instanceof Kd.b ? tt.rjt[bt.materialIndex] : tt) instanceof Bj) qt = await this._materialExporter.exportPBRMaterialAsync(tt, dt);
          else if (tt instanceof Wd.StandardMaterial) qt = await this._materialExporter.exportStandardMaterialAsync(tt, dt);
          else {
            if (!(tt instanceof Aj)) return void St.d.Warn(`Unsupported material '${tt.name}' with type ${tt.getClassName()}`);
            qt = await this._materialExporter.exportOpenPBRMaterialAsync(tt, dt)
          }
          this._materialMap.set(tt, qt)
        }
        dt.material = qt
      }
      async _exportMeshAsync(tt, jt) {
        let bt = jt.getMesh(tt);
        if (void 0 !== bt) return bt;
        const dt = {
          primitives: []
        };
        bt = this._meshes.length, this._meshes.push(dt), jt.setMesh(tt, bt);
        const qt = tt.isUnIndexed ? null : tt.WWt(),
          Wt = tt.geometry?.getVertexBuffers(),
          Dt = jt.getMorphTargetsFromMesh(tt),
          Qt = tt instanceof Td.c,
          Ct = tt instanceof ed,
          Jt = tt.kN;
        if (Wt && Jt && Jt.length > 0)
          for (const Vt of Jt) {
            const bt = {
                attributes: {}
              },
              Jt = Vt.UI() || this._babylonScene.defaultMaterial;
            if (Ct) {
              const jt = {
                  name: Jt.name
                },
                dt = tt,
                qt = ot.Color3.White(),
                Kt = dt.material?.alpha ?? 1,
                Wt = dt.greasedLineMaterial?.color ?? qt;
              (!Wt.equalsWithEpsilon(qt, mb.b) || Kt < 1) && (jt.pbrMetallicRoughness = {
                baseColorFactor: [...Wt.RKt(), Kt]
              }), this._materials.push(jt), bt.material = this._materials.length - 1
            } else if (Qt) {
              const jt = {
                  name: Jt.name
                },
                dt = tt;
              (!dt.color.equalsWithEpsilon(ot.Color3.White(), mb.b) || dt.alpha < 1) && (jt.pbrMetallicRoughness = {
                baseColorFactor: [...dt.color.RKt(), dt.alpha]
              }), this._materials.push(jt), bt.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Jt, Wt, Vt, bt);
            const pt = Qt || Ct ? Kt.e.LineListDrawMode : tt.overrideRenderingFillMode ?? Jt.fillMode;
            let It = Jt._getEffectiveOrientation(tt);
            jt.wasAddedByNoopNode && !tt.Hx().useRightHandedSystem && (It = It === Kt.e.ClockWiseSideOrientation ? Kt.e.CounterClockWiseSideOrientation : Kt.e.ClockWiseSideOrientation), this._exportIndices(qt, qt ? (0, cb.b)(qt, Vt.indexCount, Vt.indexStart, Vt.verticesStart) : Vt.verticesCount > 65535, qt ? Vt.indexStart : Vt.verticesStart, qt ? Vt.indexCount : Vt.verticesCount, -Vt.verticesStart, pt, It, jt, bt);
            for (const tt of Object.values(Wt)) this._exportVertexBuffer(tt, Jt, Vt.verticesStart, Vt.verticesCount, jt, bt);
            if (Dt) {
              bt.targets = [];
              for (const tt of Dt) bt.targets.push(tt.attributes)
            }
            dt.primitives.push(bt), this._extensionsPostExportMeshPrimitive(bt)
          }
        if (Dt) {
          dt.weights = [], dt.extras || (dt.extras = {}), dt.extras.targetNames = [];
          for (const tt of Dt) dt.weights.push(tt.influence), dt.extras.targetNames.push(tt.name)
        }
        return bt
      }
    }
    Gd._ExtensionNames = new Array, Gd._ExtensionFactories = {}, Gd._ExtensionOrders = {};
    class xd {
      static async GLTFAsync(tt, jt, bt) {
        bt && bt.exportWithoutWaitingForScene || await tt.whenReadyAsync();
        const dt = new Gd(tt, bt),
          qt = await dt.generateGLTFAsync(jt.replace(/\.[^/.]+$/, ""));
        return dt.dispose(), qt
      }
      static async GLBAsync(tt, jt, bt) {
        bt && bt.exportWithoutWaitingForScene || await tt.whenReadyAsync();
        const dt = new Gd(tt, bt),
          qt = await dt.generateGLBAsync(jt.replace(/\.[^/.]+$/, ""));
        return dt.dispose(), qt
      }
    }
    const hd = "EXT_mesh_gpu_instancing";

    function Zd(tt, jt) {
      const bt = new Float32Array(3 * jt);
      for (let dt = 0; dt < jt; dt++) bt[3 * dt + 0] = tt[4 * dt + 0], bt[3 * dt + 1] = tt[4 * dt + 1], bt[3 * dt + 2] = tt[4 * dt + 2];
      return bt
    }
    class Pd {
      constructor(tt) {
        this.name = hd, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(tt, jt, bt, dt, qt, Kt) {
        return await new Promise((tt => {
          if (jt && bt instanceof Nd.d && bt.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const tt = ht.o.Zero(),
              dt = ht.e.Identity(),
              Wt = ht.o.One(),
              Dt = bt.thinInstanceGetWorldMatrices(),
              Qt = ht.j.sI[2],
              Ct = ht.j.Quaternion[1],
              Jt = ht.j.sI[3];
            let Vt = !1,
              pt = !1,
              It = !1;
            const Tt = new Float32Array(3 * bt.tjt),
              nt = new Float32Array(4 * bt.tjt),
              ot = new Float32Array(3 * bt.tjt);
            let rt = 0;
            for (const jt of Dt) jt.decompose(Jt, Ct, Qt), qt && (Eb(Qt), Fb(Ct)), Tt.set(Qt.RKt(), 3 * rt), nt.set(Ct.normalize().RKt(), 4 * rt), ot.set(Jt.RKt(), 3 * rt), Vt = Vt || !Qt.equalsWithEpsilon(tt), pt = pt || !Ct.equalsWithEpsilon(dt), It = It || !Jt.equalsWithEpsilon(Wt), rt++;
            const it = {
              attributes: {}
            };
            Vt && (it.attributes.TRANSLATION = this._buildAccessor(Tt, "VEC3", bt.tjt, Kt)), pt && (it.attributes.ROTATION = this._buildAccessor(nt, "VEC4", bt.tjt, Kt)), It && (it.attributes.SCALE = this._buildAccessor(ot, "VEC3", bt.tjt, Kt));
            let Rt = bt._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (Rt) {
              const tt = bt.tjt,
                jt = "VEC3";
              bt.hasVertexAlpha && Rt.length === 4 * tt ? (this._instanceColorWarned || (St.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), Rt = Zd(Rt, tt)) : Rt.length === 4 * tt && (Rt = Zd(Rt, tt)), Rt.length === 3 * tt && (it.attributes._COLOR_0 = this._buildAccessor(Rt, jt, tt, Kt))
            }
            jt.extensions = jt.extensions || {}, jt.extensions[hd] = it
          }
          tt(jt)
        }))
      }
      _buildAccessor(tt, jt, bt, dt) {
        const qt = dt.createBufferView(tt),
          Kt = dt.createAccessor(qt, jt, 5126, bt);
        return this._exporter._accessors.push(Kt), this._exporter._accessors.length - 1
      }
    }
    let ud = !1;

    function gd() {
      ud || (ud = !0, Gd.RegisterExtension(hd, (tt => new Pd(tt))))
    }
    bt(42303);
    gd();
    var Xd = bt(54240);

    function Ed(tt, jt, bt, dt) {
      const qt = tt;
      let Kt = null,
        Wt = null,
        Dt = null,
        Qt = null;
      const Ct = {},
        Jt = jt.find((tt => "POSITION" === tt.dracoName));
      if (!Jt) throw new Error("Draco: Missing position attribute for encoding.");
      if (!bt) {
        const tt = Jt.data.length / Jt.size;
        bt = new(tt > 65535 ? Uint32Array : Uint16Array)(tt);
        for (let jt = 0; jt < tt; jt++) bt[jt] = jt
      }
      try {
        Kt = new qt.Encoder, Wt = new qt.MeshBuilder, Dt = new qt.Mesh, Wt.AddFacesToMesh(Dt, bt.length / 3, bt);
        const tt = new Map([
          [Float32Array, (tt, jt, bt, dt, qt, Kt) => tt.AddFloatAttribute(jt, bt, dt, qt, Kt)],
          [Uint32Array, (tt, jt, bt, dt, qt, Kt) => tt.AddUInt32Attribute(jt, bt, dt, qt, Kt)],
          [Uint16Array, (tt, jt, bt, dt, qt, Kt) => tt.AddUInt16Attribute(jt, bt, dt, qt, Kt)],
          [Uint8Array, (tt, jt, bt, dt, qt, Kt) => tt.AddUInt8Attribute(jt, bt, dt, qt, Kt)],
          [Int32Array, (tt, jt, bt, dt, qt, Kt) => tt.AddInt32Attribute(jt, bt, dt, qt, Kt)],
          [Int16Array, (tt, jt, bt, dt, qt, Kt) => tt.AddInt16Attribute(jt, bt, dt, qt, Kt)],
          [Int8Array, (tt, jt, bt, dt, qt, Kt) => tt.AddInt8Attribute(jt, bt, dt, qt, Kt)]
        ]);
        for (const bt of jt) {
          bt.data instanceof Uint8ClampedArray && (bt.data = new Uint8Array(bt.data));
          const jt = tt.get(bt.data.constructor),
            Qt = bt.data.length / bt.size;
          Ct[bt.kind] = jt(Wt, Dt, qt[bt.dracoName], Qt, bt.size, bt.data), dt.quantizationBits && dt.quantizationBits[bt.dracoName] && Kt.SetAttributeQuantization(qt[bt.dracoName], dt.quantizationBits[bt.dracoName])
        }
        dt.method && Kt.SetEncodingMethod(qt[dt.method]), void 0 !== dt.encodeSpeed && void 0 !== dt.decodeSpeed && Kt.SetSpeedOptions(dt.encodeSpeed, dt.decodeSpeed), Qt = new qt.DracoInt8Array;
        const Jt = Kt.EncodeMeshToDracoBuffer(Dt, Qt);
        if (Jt <= 0) throw new Error("Draco: Failed to encode.");
        const Vt = new Int8Array(Jt);
        for (let jt = 0; jt < Jt; jt++) Vt[jt] = Qt.GetValue(jt);
        return {
          data: Vt,
          attributeIds: Ct
        }
      } finally {
        Dt && qt.destroy(Dt), Wt && qt.destroy(Wt), Kt && qt.destroy(Kt), Qt && qt.destroy(Qt)
      }
    }

    function Fd() {
      let tt;
      onmessage = jt => {
        const bt = jt.data;
        switch (bt.id) {
          case "init": {
            bt.url && importScripts(bt.url);
            const jt = bt.wasmBinary ? {
              wasmBinary: bt.wasmBinary
            } : {};
            tt = DracoEncoderModule(jt), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!tt) throw new Error("Draco: Encoder module is not available.");
            tt.then((tt => {
              const jt = Ed(tt, bt.attributes, bt.indices, bt.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: jt
              }, jt ? [jt.data.buffer] : void 0)
            })).catch((tt => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: tt.message
              })
            }))
        }
      }
    }
    class yd {
      constructor(tt) {
        if (tt.workerPool) return void(this._workerPoolPromise = Promise.resolve(tt.workerPool));
        const jt = tt.wasmBinary,
          bt = tt.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          dt = bt && "function" === typeof Worker && "function" === typeof URL,
          qt = dt || !tt.jsModule,
          Kt = tt.wasmUrl && tt.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: qt ? Nj.e.GetBabylonScriptURL(tt.wasmUrl, !0) : "",
            wasmBinaryPromise: jt ? Promise.resolve(jt) : Nj.e.LoadFileAsync(Nj.e.GetBabylonScriptURL(tt.wasmBinaryUrl, !0))
          } : {
            url: qt ? Nj.e.GetBabylonScriptURL(tt.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        dt ? this._workerPoolPromise = Kt.wasmBinaryPromise.then((tt => {
          const jt = this._getWorkerContent(),
            dt = URL.createObjectURL(new Blob([jt], {
              type: "application/javascript"
            }));
          return new Xd.e(bt, (() => async function(tt, jt, bt) {
            return await new Promise(((dt, qt) => {
              const Kt = jt => {
                  tt.removeEventListener("error", Kt), tt.removeEventListener("message", Wt), qt(jt)
                },
                Wt = jt => {
                  "initDone" === jt.data.id && (tt.removeEventListener("error", Kt), tt.removeEventListener("message", Wt), dt(tt))
                };
              if (tt.addEventListener("error", Kt), tt.addEventListener("message", Wt), jt) {
                const dt = jt.slice(0);
                tt.postMessage({
                  id: "init",
                  url: bt,
                  wasmBinary: dt
                }, [dt])
              } else tt.postMessage({
                id: "init",
                url: bt
              })
            }))
          }(new Worker(dt), tt, Kt.url)))
        })) : this._modulePromise = Kt.wasmBinaryPromise.then((async jt => {
          if (!this._isModuleAvailable() && !tt.jsModule) {
            if (!Kt.url) throw new Error("Draco codec module is not available");
            await Nj.e.LoadBabylonScriptAsync(Kt.url)
          }
          return await this._createModuleAsync(jt, tt.jsModule)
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

    function Ld() {
      const tt = tt => !!tt && "object" === typeof tt;
      for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
      return bt.reduce(((jt, bt) => {
        const dt = Object.keys(bt);
        for (const qt of dt) {
          const dt = jt[qt],
            Kt = bt[qt];
          Array.isArray(dt) && Array.isArray(Kt) ? jt[qt] = dt.concat(Kt) : tt(dt) && tt(Kt) ? jt[qt] = Ld(dt, Kt) : jt[qt] = Kt
        }
        return jt
      }), {})
    }

    function kd(tt) {
      return tt === Zt.m.PositionKind ? "POSITION" : tt === Zt.m.NormalKind ? "NORMAL" : tt === Zt.m.ColorKind ? "COLOR" : tt.startsWith(Zt.m.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const fd = {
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
    class wd extends yd {
      static get DefaultAvailable() {
        return !!((tt = wd.DefaultConfiguration).wasmUrl && (tt.wasmBinary || tt.wasmBinaryUrl) && "object" === typeof WebAssembly || tt.fallbackUrl);
        var tt
      }
      static get Default() {
        return wd._Default ?? (wd._Default = new wd), wd._Default
      }
      static ResetDefault(tt) {
        wd._Default && (tt || wd._Default.dispose(), wd._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(tt, jt) {
        return {
          module: await (jt || DracoEncoderModule)({
            wasmBinary: tt
          })
        }
      }
      _getWorkerContent() {
        return `${Ed}(${Fd})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wd.DefaultConfiguration)
      }
      async _encodeAsync(tt, jt, bt) {
        const dt = bt ? Ld(fd, bt) : fd;
        if (this._workerPoolPromise) {
          const bt = await this._workerPoolPromise;
          return await new Promise(((qt, Kt) => {
            bt.push(((bt, Wt) => {
              const Dt = tt => {
                  bt.removeEventListener("error", Dt), bt.removeEventListener("message", Qt), Kt(tt), Wt()
                },
                Qt = tt => {
                  "encodeMeshSuccess" === tt.data.id ? (bt.removeEventListener("error", Dt), bt.removeEventListener("message", Qt), qt(tt.data.encodedMeshData), Wt()) : "encodeMeshError" === tt.data.id && (bt.removeEventListener("error", Dt), bt.removeEventListener("message", Qt), Kt(new Error(tt.data.errorMessage)), Wt())
                };
              bt.addEventListener("error", Dt), bt.addEventListener("message", Qt);
              const Ct = [];
              for (const jt of tt) Ct.push(jt.data.buffer);
              jt && Ct.push(jt.buffer), bt.postMessage({
                id: "encodeMesh",
                attributes: tt,
                indices: jt,
                options: dt
              }, Ct)
            }))
          }))
        }
        if (this._modulePromise) {
          return Ed((await this._modulePromise).module, tt, jt, dt)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(tt, jt) {
        if (0 == tt.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        tt instanceof Nd.d && tt.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === jt?.method && (St.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), jt.method = "MESH_SEQUENTIAL_ENCODING");
        const bt = function(tt) {
            let jt = tt.WWt(void 0, !0);
            return !jt || jt instanceof Uint32Array || jt instanceof Uint16Array || (jt = ((0, cb.b)(jt, jt.length) ? Uint32Array : Uint16Array).from(jt)), jt
          }(tt),
          dt = function(tt, jt) {
            const bt = [];
            for (const dt of tt.getVerticesDataKinds()) {
              if (jt?.includes(dt)) {
                if (dt === Zt.m.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const qt = tt.getVertexBuffer(dt),
                Kt = qt.getSize(),
                Wt = (0, cb.r)(qt.getData(), Kt, qt.type, qt.byteOffset, qt.byteStride, tt.getTotalVertices(), !0);
              bt.push({
                kind: dt,
                dracoName: kd(dt),
                size: Kt,
                data: Wt
              })
            }
            return bt
          }(tt, jt?.excludedAttributes);
        return await this._encodeAsync(dt, bt, jt)
      }
    }
    wd.DefaultConfiguration = {
      wasmUrl: `${Nj.e._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Nj.e._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Nj.e._DefaultCdnUrl}/draco_encoder.js`
    }, wd._Default = null;
    const Ad = "KHR_draco_mesh_compression";
    class tq {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = Ad, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === tt.options.meshCompressionMethod && wd.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(tt, jt, bt) {
        if (!this.enabled) return;
        if (4 !== tt.mode && 5 !== tt.mode) return void St.d.Warn("Cannot compress primitive with mode " + tt.mode + ".");
        const dt = [],
          qt = [];
        let Kt = null;
        if (void 0 !== tt.indices) {
          const Wt = bt[tt.indices],
            Dt = jt.getBufferView(Wt);
          Kt = jt.getData(Dt).slice(), dt.push(Dt), qt.push(Wt)
        }
        const Wt = [];
        for (const [Jt, Vt] of Object.entries(tt.attributes)) {
          const tt = bt[Vt],
            Kt = jt.getBufferView(tt),
            Qt = ub(tt.type),
            Ct = (0, cb.r)(jt.getData(Kt), Qt, tt.componentType, tt.byteOffset || 0, Kt.byteStride || (0, cb.o)(tt.componentType) * Qt, tt.count, !0);
          Wt.push({
            kind: Jt,
            dracoName: (Dt = Jt, "POSITION" === Dt ? "POSITION" : "NORMAL" === Dt ? "NORMAL" : Dt.startsWith("COLOR") ? "COLOR" : Dt.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: ub(tt.type),
            data: Ct
          }), dt.push(Kt), qt.push(tt)
        }
        var Dt;
        const Qt = {
            method: tt.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          Ct = wd.Default._encodeAsync(Wt, Kt, Qt).then((bt => {
            const Kt = {
                bufferView: -1,
                attributes: bt.attributeIds
              },
              Wt = jt.createBufferView(bt.data);
            jt.setBufferView(Kt, Wt);
            for (const tt of dt) this._bufferViewsUsed.add(tt);
            for (const tt of qt) this._accessorsUsed.add(tt);
            tt.extensions || (tt.extensions = {}), tt.extensions[Ad] = Kt
          })).catch((tt => {
            St.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + tt.message)
          }));
        this._encodePromises.push(Ct), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(tt) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((jt => {
          tt.getPropertiesWithBufferView(jt).every((tt => this._accessorsUsed.has(tt))) && tt.removeBufferView(jt)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let jq = !1;

    function bq() {
      jq || (jq = !0, Gd.RegisterExtension(Ad, (tt => new tq(tt))))
    }
    bq();
    var dq = bt(53922);
    const qq = "KHR_lights_punctual",
      Kq = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Wq = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Dq = ht.o.Backward();
    class aq {
      constructor(tt) {
        this.name = qq, this.enabled = !0, this.required = !1, this._exporter = tt
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[qq] = this._lights
      }
      async postExportNodeAsync(tt, jt, bt, dt, qt) {
        return await new Promise((Kt => {
          if (!(bt instanceof Vd.c)) return void Kt(jt);
          const Wt = bt.getTypeID() == Vd.c.LIGHTTYPEID_POINTLIGHT ? "point" : bt.getTypeID() == Vd.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : bt.getTypeID() == Vd.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Wt || !(bt instanceof dq.e)) return St.d.Warn(`${tt}: Light ${bt.name} is not supported in ${qq}`), void Kt(jt);
          if (bt.falloffType !== Vd.c.FALLOFF_GLTF && St.d.Warn(`${tt}: Light falloff for ${bt.name} does not match the ${qq} specification!`), !bt.position.Aat(0, 0, 0)) {
            const tt = ht.j.sI[0].Tm(bt.position);
            qt && Eb(tt), jt.translation = tt.RKt()
          }
          if ("point" !== Wt) {
            const tt = bt.direction.normalizeToRef(ht.j.sI[0]);
            qt && Eb(tt);
            const dt = ht.e.FromUnitVectorsToRef(Dq, tt, ht.j.Quaternion[0]);
            ht.e.IsIdentity(dt) || (jt.rotation = dt.RKt())
          }
          const Dt = {
            type: Wt,
            name: bt.name,
            color: bt.diffuse.RKt(),
            intensity: bt.intensity,
            range: bt.range
          };
          if (wb(Dt, Kq), "spot" === Wt) {
            const tt = bt;
            Dt.spot = {
              innerConeAngle: tt.innerAngle / 2,
              outerConeAngle: tt.angle / 2
            }, wb(Dt.spot, Wq)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Dt);
          const Qt = {
              light: this._lights.lights.length - 1
            },
            Ct = bt.parent;
          if (Ct && kb(bt, Ct)) {
            const tt = dt.get(Ct);
            if (tt) {
              const bt = this._exporter._nodes[tt];
              return Lb(jt, bt), bt.extensions || (bt.extensions = {}), bt.extensions[qq] = Qt, void Kt(null)
            }
          }
          jt.extensions || (jt.extensions = {}), jt.extensions[qq] = Qt, Kt(jt)
        }))
      }
    }
    let Qq = !1;

    function Cq() {
      Qq || (Qq = !0, Gd.RegisterExtension(qq, (tt => new aq(tt))))
    }
    Cq();
    const Jq = "KHR_interactivity";
    class Vq {
      constructor(tt) {
        this._exporter = tt, this.name = Jq, this.enabled = !!tt.options.khrInteractivity, this.required = tt.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var tt, jt, bt;
        const dt = this._exporter.options.khrInteractivity;
        if (!dt) return;
        const qt = dt.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: tt => this._exporter._getNodeIndex(tt),
          getAnimationIndex: tt => this._exporter._getAnimationIndex(tt),
          getCameraIndex: tt => this._exporter._getCameraIndex(tt),
          getMaterialIndex: tt => this._exporter._getMaterialIndex(tt),
          getRootIndex: (tt, jt) => this._exporter._getRootIndex(tt, jt),
          setNodeExtension: (tt, jt, bt) => this._exporter._setNodeExtension(tt, jt, bt)
        });
        this._exporter._glTF.extensions[Jq] = qt;
        for (const Kt of dt.additionalExtensionsUsed)(tt = this._exporter._glTF).extensionsUsed || (tt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Kt) && this._exporter._glTF.extensionsUsed.push(Kt);
        for (const Kt of dt.additionalExtensionsRequired)(jt = this._exporter._glTF).extensionsUsed || (jt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Kt) && this._exporter._glTF.extensionsUsed.push(Kt), (bt = this._exporter._glTF).extensionsRequired || (bt.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Kt) && this._exporter._glTF.extensionsRequired.push(Kt)
      }
    }
    let pq = !1;

    function Iq() {
      pq || (pq = !0, Gd.RegisterExtension(Jq, (tt => new Vq(tt)), 200))
    }
    Iq();
    const Tq = "EXT_lights_area",
      nq = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      oq = {
        aspect: 1
      },
      rq = ht.o.Backward();
    class iq {
      constructor(tt) {
        this.name = Tq, this.enabled = !0, this.required = !1, this._exporter = tt
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Tq] = this._lights
      }
      async postExportNodeAsync(tt, jt, bt, dt, qt) {
        return await new Promise((Kt => {
          if (!(bt instanceof Vd.c)) return void Kt(jt);
          const Wt = bt.getTypeID() == Vd.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Wt) return St.d.Warn(`${tt}: Light ${bt.name} is not supported in ${Tq}`), void Kt(jt);
          const Dt = bt;
          if (Dt.falloffType !== Vd.c.FALLOFF_GLTF && St.d.Warn(`${tt}: Light falloff for ${bt.name} does not match the ${Tq} specification!`), !Dt.position.Aat(0, 0, 0)) {
            const tt = ht.j.sI[0].Tm(Dt.position);
            qt && Eb(tt), jt.translation = tt.RKt()
          }
          const Qt = ht.o.Forward();
          qt && Eb(Qt);
          const Ct = ht.e.FromUnitVectorsToRef(rq, Qt, ht.j.Quaternion[0]);
          ht.e.IsIdentity(Ct) || (jt.rotation = Ct.RKt());
          const Jt = {
            type: Wt,
            name: Dt.name,
            color: Dt.diffuse.RKt(),
            intensity: Dt.intensity,
            size: Dt.height,
            rect: {
              aspect: Dt.width / Dt.height
            }
          };
          wb(Jt, nq), Jt.rect && wb(Jt.rect, oq), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Jt);
          const Vt = {
              light: this._lights.lights.length - 1
            },
            pt = bt.parent;
          if (pt && kb(Dt, pt)) {
            const tt = dt.get(pt);
            if (tt) {
              const bt = this._exporter._nodes[tt];
              return Lb(jt, bt), bt.extensions || (bt.extensions = {}), bt.extensions[Tq] = Vt, void Kt(null)
            }
          }
          jt.extensions || (jt.extensions = {}), jt.extensions[Tq] = Vt, Kt(jt)
        }))
      }
    }
    let Rq = !1;

    function zq() {
      Rq || (Rq = !0, Gd.RegisterExtension(Tq, (tt => new iq(tt))))
    }
    zq();
    const lq = "KHR_materials_anisotropy";
    class Bq {
      constructor(tt) {
        this.name = lq, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof Bj) {
          if (bt.anisotropy.isEnabled && !bt.anisotropy.legacy) return bt.anisotropy.texture && dt.push(bt.anisotropy.texture), dt
        } else if (bt instanceof Aj && bt.specularRoughnessAnisotropy > 0) {
          const tt = function(tt) {
            const jt = tt.specularRoughnessAnisotropyTexture,
              bt = tt.geometryTangentTexture;
            return `${jt&&jt.getInternalTexture()?jt.getInternalTexture().uniqueId:"NoStrength"}_${bt&&bt.getInternalTexture()?bt.getInternalTexture().uniqueId:"NoTangent"}`
          }(bt);
          if (this._anisoTexturesMap[tt]) dt.push(this._anisoTexturesMap[tt]);
          else {
            const jt = await async function(tt) {
              const jt = tt.Hx(),
                bt = tt.specularRoughnessAnisotropyTexture,
                dt = tt.geometryTangentTexture;
              return bt || dt ? await Db("AnisotropyTexture", Cb(dt ? ab(dt, 0) : Qb(1), dt ? ab(dt, 1) : Qb(0), bt ? ab(bt, 0) : Qb(1)), jt) : null
            }(bt);
            jt && (dt.push(jt), this._anisoTexturesMap[tt] = jt)
          }
          return dt
        }
        return []
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          var dt;
          if (bt instanceof Bj) {
            if (!bt.anisotropy.isEnabled || bt.anisotropy.legacy) return void tt(jt);
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            const dt = this._exporter._materialExporter.getTextureInfo(bt.anisotropy.texture),
              qt = {
                anisotropyStrength: bt.anisotropy.intensity,
                anisotropyRotation: bt.anisotropy.angle,
                anisotropyTexture: dt ?? void 0
              };
            null !== qt.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[lq] = qt
          } else if (bt instanceof Aj && bt.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            let qt = bt.specularRoughnessTexture;
            bt._useRoughnessFromMetallicTextureGreen && (qt = bt.baseMetalnessTexture);
            const Kt = this._anisoTexturesMap[bt.id];
            if (!qt && !Kt) {
              let dt = bt.specularRoughness,
                qt = bt.specularRoughnessAnisotropy;
              if (!bt._useGltfStyleAnisotropy) {
                const tt = function(tt, jt) {
                  const bt = tt * tt,
                    dt = bt * Math.sqrt(2 / (1 + (1 - jt) * (1 - jt))),
                    qt = (1 - jt) * dt;
                  return {
                    newBaseRoughness: Math.sqrt(qt),
                    newAnisotropyStrength: Math.min(Math.sqrt((dt - bt) / Math.max(1 - bt, 1e-4)), 1)
                  }
                }(bt.specularRoughness, bt.specularRoughnessAnisotropy);
                dt = tt.newBaseRoughness, qt = tt.newAnisotropyStrength
              }
              jt.pbrMetallicRoughness && (jt.pbrMetallicRoughness.roughnessFactor = dt);
              const Kt = {
                anisotropyStrength: qt,
                anisotropyRotation: bt.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return jt.extensions[lq] = Kt, tt(jt)
            }
            const Wt = Kt ? this._exporter._materialExporter.getTextureInfo(Kt) : null,
              Dt = {
                anisotropyStrength: bt.specularRoughnessAnisotropy,
                anisotropyRotation: bt.geometryTangentAngle,
                anisotropyTexture: Wt || void 0,
                extensions: {}
              };
            bt._useGltfStyleAnisotropy || (jt.extensions.KHR_materials_openpbr = {}, (dt = this._exporter._glTF).extensionsUsed || (dt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[lq] = Dt
          }
          tt(jt)
        }))
      }
    }
    let Yq = !1;

    function Nq() {
      Yq || (Yq = !0, Gd.RegisterExtension(lq, (tt => new Bq(tt))))
    }
    Nq();
    const vq = "KHR_materials_clearcoat";

    function Oq(tt, jt) {
      const bt = new Ht.g(jt.name, jt.Hx());
      return bt._texture = tt, bt.coordinatesIndex = jt.coordinatesIndex, jt instanceof Ht.g && (bt.uOffset = jt.uOffset, bt.vOffset = jt.vOffset, bt.uScale = jt.uScale, bt.vScale = jt.vScale, bt.wAng = jt.wAng), bt.wrapU = jt.wrapU, bt.wrapV = jt.wrapV, bt
    }
    class Sq {
      constructor(tt) {
        this.name = vq, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = tt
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
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof Bj) {
          if (bt.clearCoat.isEnabled) return bt.clearCoat.texture && dt.push(bt.clearCoat.texture), !bt.clearCoat.useRoughnessFromMainTexture && bt.clearCoat.textureRoughness && dt.push(bt.clearCoat.textureRoughness), bt.clearCoat.bumpTexture && dt.push(bt.clearCoat.bumpTexture), dt
        } else if (bt instanceof Aj && bt.coatWeight > 0) {
          let tt = !1;
          if (bt.coatWeightTexture ? bt.coatRoughnessTexture ? bt._useCoatRoughnessFromGreenChannel && bt.coatWeightTexture.getInternalTexture() === bt.coatRoughnessTexture.getInternalTexture() ? (dt.push(bt.coatWeightTexture), dt.push(bt.coatRoughnessTexture)) : tt = !0 : dt.push(bt.coatWeightTexture) : bt.coatRoughnessTexture && (bt._useCoatRoughnessFromGreenChannel ? dt.push(bt.coatRoughnessTexture) : tt = !0), tt) {
            const tt = function(tt) {
              const jt = tt.coatWeightTexture,
                bt = jt && jt.getInternalTexture() ? jt.getInternalTexture().uniqueId : "NoCoat",
                dt = tt.coatRoughnessTexture;
              return `${bt}_${dt&&dt.getInternalTexture()?dt.getInternalTexture().uniqueId:"NoRoughness"}`
            }(bt);
            if (!this._cachedInternalTexturesMap[tt]) {
              const jt = await async function(tt) {
                const jt = tt.Hx(),
                  bt = tt.coatWeightTexture,
                  dt = tt.coatRoughnessTexture;
                return bt || dt ? (await Db("CoatTexture", Cb(bt ? ab(bt, 0) : Qb(1), dt ? ab(dt, tt._useCoatRoughnessFromGreenChannel ? 1 : 0) : Qb(1)), jt)).getInternalTexture() : null
              }(bt);
              jt && (this._cachedInternalTexturesMap[tt] = jt)
            }
            this._cachedInternalTexturesMap[tt] && (bt.coatWeightTexture && (this._mergedTexturesMap[bt.coatWeightTexture.uniqueId] = Oq(this._cachedInternalTexturesMap[tt], bt.coatWeightTexture), dt.push(this._mergedTexturesMap[bt.coatWeightTexture.uniqueId])), bt.coatRoughnessTexture && (this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId] = Oq(this._cachedInternalTexturesMap[tt], bt.coatRoughnessTexture), dt.push(this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId])))
          }
          return bt.geometryCoatNormalTexture && dt.push(bt.geometryCoatNormalTexture), dt
        }
        return []
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          if (bt instanceof Bj) {
            if (!bt.clearCoat.isEnabled) return void tt(jt);
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            const dt = this._exporter._materialExporter.getTextureInfo(bt.clearCoat.texture);
            let qt;
            qt = bt.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(bt.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(bt.clearCoat.textureRoughness), bt.clearCoat.isTintEnabled && Nj.e.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${bt.name}`), bt.clearCoat.remapF0OnInterfaceChange && Nj.e.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${bt.name}`);
            const Kt = this._exporter._materialExporter.getTextureInfo(bt.clearCoat.bumpTexture),
              Wt = {
                clearcoatFactor: bt.clearCoat.intensity,
                clearcoatTexture: dt ?? void 0,
                clearcoatRoughnessFactor: bt.clearCoat.roughness,
                clearcoatRoughnessTexture: qt ?? void 0,
                clearcoatNormalTexture: Kt ?? void 0
              };
            null === Wt.clearcoatTexture && null === Wt.clearcoatRoughnessTexture && null === Wt.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[vq] = Wt
          } else if (bt instanceof Aj) {
            if (0 == bt.coatWeight) return void tt(jt);
            let dt, qt, Kt, Wt;
            this._wasUsed = !0, jt.extensions = jt.extensions || {}, bt.coatWeightTexture && (dt = this._mergedTexturesMap[bt.coatWeightTexture.uniqueId], qt = this._exporter._materialExporter.getTextureInfo(dt)), bt.coatRoughnessTexture && (Kt = this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId], Wt = this._exporter._materialExporter.getTextureInfo(Kt)), bt.coatColorTexture && Nj.e.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${bt.name}`);
            const Dt = this._exporter._materialExporter.getTextureInfo(bt.geometryCoatNormalTexture),
              Qt = {
                clearcoatFactor: bt.coatWeight,
                clearcoatTexture: qt ?? void 0,
                clearcoatRoughnessFactor: bt.coatRoughness,
                clearcoatRoughnessTexture: Wt ?? void 0,
                clearcoatNormalTexture: Dt ?? void 0
              };
            null === Qt.clearcoatTexture && null === Qt.clearcoatRoughnessTexture && null === Qt.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[vq] = Qt
          }
          tt(jt)
        }))
      }
    }
    let Mq = !1;

    function Hq() {
      Mq || (Mq = !0, Gd.RegisterExtension(vq, (tt => new Sq(tt))))
    }
    Hq();
    const cq = "KHR_materials_coat";

    function sq(tt) {
      const jt = tt.coatRoughnessAnisotropyTexture,
        bt = tt.geometryCoatTangentTexture;
      return `${jt&&jt.getInternalTexture()?jt.getInternalTexture().uniqueId:"NoStrength"}_${bt&&bt.getInternalTexture()?bt.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function mq(tt, jt) {
      const bt = new Ht.g(jt.name, jt.Hx());
      return bt._texture = tt, bt.coordinatesIndex = jt.coordinatesIndex, jt instanceof Ht.g && (bt.uOffset = jt.uOffset, bt.vOffset = jt.vOffset, bt.uScale = jt.uScale, bt.vScale = jt.vScale, bt.wAng = jt.wAng), bt.wrapU = jt.wrapU, bt.wrapV = jt.wrapV, bt
    }
    class eq {
      constructor(tt) {
        this.name = cq, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = tt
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
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof Bj) {
          if (bt.clearCoat.isEnabled) return bt.clearCoat.texture && dt.push(bt.clearCoat.texture), !bt.clearCoat.useRoughnessFromMainTexture && bt.clearCoat.textureRoughness && dt.push(bt.clearCoat.textureRoughness), bt.clearCoat.bumpTexture && dt.push(bt.clearCoat.bumpTexture), bt.clearCoat.tintTexture && dt.push(bt.clearCoat.tintTexture), dt
        } else if (bt instanceof Aj && bt.coatWeight > 0) {
          let tt = !1;
          if (bt.coatWeightTexture ? bt.coatRoughnessTexture ? bt._useCoatRoughnessFromGreenChannel && bt.coatWeightTexture.getInternalTexture() === bt.coatRoughnessTexture.getInternalTexture() ? (dt.push(bt.coatWeightTexture), dt.push(bt.coatRoughnessTexture)) : tt = !0 : dt.push(bt.coatWeightTexture) : bt.coatRoughnessTexture && (bt._useCoatRoughnessFromGreenChannel ? dt.push(bt.coatRoughnessTexture) : tt = !0), tt) {
            const tt = function(tt) {
              const jt = tt.coatWeightTexture,
                bt = jt && jt.getInternalTexture() ? jt.getInternalTexture().uniqueId : "NoCoat",
                dt = tt.coatRoughnessTexture;
              return `${bt}_${dt&&dt.getInternalTexture()?dt.getInternalTexture().uniqueId:"NoRoughness"}`
            }(bt);
            if (!this._cachedInternalTexturesMap[tt]) {
              const jt = await async function(tt) {
                const jt = tt.Hx(),
                  bt = tt.coatWeightTexture,
                  dt = tt.coatRoughnessTexture;
                return bt || dt ? (await Db("CoatTexture", Cb(bt ? ab(bt, 0) : Qb(1), dt ? ab(dt, tt._useCoatRoughnessFromGreenChannel ? 1 : 0) : Qb(1)), jt)).getInternalTexture() : null
              }(bt);
              jt && (this._cachedInternalTexturesMap[tt] = jt)
            }
            this._cachedInternalTexturesMap[tt] && (bt.coatWeightTexture && (this._mergedTexturesMap[bt.coatWeightTexture.uniqueId] = mq(this._cachedInternalTexturesMap[tt], bt.coatWeightTexture), dt.push(this._mergedTexturesMap[bt.coatWeightTexture.uniqueId])), bt.coatRoughnessTexture && (this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId] = mq(this._cachedInternalTexturesMap[tt], bt.coatRoughnessTexture), dt.push(this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId])))
          }
          if (bt.geometryCoatNormalTexture && dt.push(bt.geometryCoatNormalTexture), bt.coatColorTexture && dt.push(bt.coatColorTexture), bt.coatRoughnessAnisotropy > 0) {
            const tt = sq(bt);
            if (this._mergedTexturesMap[tt]) dt.push(this._mergedTexturesMap[tt]);
            else {
              const jt = await async function(tt) {
                const jt = tt.Hx(),
                  bt = tt.coatRoughnessAnisotropyTexture,
                  dt = tt.geometryCoatTangentTexture;
                return bt || dt ? await Db("AnisotropyTexture", Cb(dt ? ab(dt, 0) : Qb(1), dt ? ab(dt, 1) : Qb(0), bt ? ab(bt, 0) : Qb(1)), jt) : null
              }(bt);
              jt && (dt.push(jt), this._mergedTexturesMap[tt] = jt)
            }
            return dt
          }
          return dt
        }
        return []
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          var dt;
          if (bt instanceof Bj) {
            if (!bt.clearCoat.isEnabled) return void tt(jt);
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            const dt = this._exporter._materialExporter.getTextureInfo(bt.clearCoat.texture);
            let qt, Kt;
            qt = bt.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(bt.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(bt.clearCoat.textureRoughness), bt.clearCoat.isTintEnabled && (Kt = this._exporter._materialExporter.getTextureInfo(bt.clearCoat.tintTexture));
            const Wt = this._exporter._materialExporter.getTextureInfo(bt.clearCoat.bumpTexture),
              Dt = bt.clearCoat.indexOfRefraction,
              Qt = {
                coatFactor: bt.clearCoat.intensity,
                coatTexture: dt ?? void 0,
                coatRoughnessFactor: bt.clearCoat.roughness,
                coatRoughnessTexture: qt ?? void 0,
                coatNormalTexture: Wt ?? void 0,
                coatColorFactor: bt.clearCoat.tintColor.RKt(),
                coatColorTexture: Kt ?? void 0,
                coatIor: 1.5 !== Dt ? Dt : void 0
              };
            null === Qt.coatTexture && null === Qt.coatRoughnessTexture && null === Qt.coatRoughnessTexture && null === Qt.coatColorTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[cq] = Qt
          } else if (bt instanceof Aj) {
            if (0 == bt.coatWeight) return void tt(jt);
            let qt, Kt, Wt, Dt;
            this._wasUsed = !0, jt.extensions = jt.extensions || {}, bt.coatWeightTexture && (qt = this._mergedTexturesMap[bt.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[bt.coatWeightTexture.uniqueId] : bt.coatWeightTexture, Kt = this._exporter._materialExporter.getTextureInfo(qt)), bt.coatRoughnessTexture && (Wt = this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[bt.coatRoughnessTexture.uniqueId] : bt.coatRoughnessTexture, Dt = this._exporter._materialExporter.getTextureInfo(Wt));
            const Qt = this._exporter._materialExporter.getTextureInfo(bt.geometryCoatNormalTexture),
              Ct = this._exporter._materialExporter.getTextureInfo(bt.coatColorTexture),
              Jt = bt.coatIor,
              Vt = bt.coatDarkening,
              pt = bt.coatRoughnessTexture,
              It = sq(bt),
              Tt = this._mergedTexturesMap[It];
            let nt, ot = 0,
              rt = 0;
            if (bt.coatRoughnessAnisotropy > 0) {
              if (pt || Tt) {
                const tt = Tt ? this._exporter._materialExporter.getTextureInfo(Tt) : null;
                ot = bt.coatRoughnessAnisotropy, rt = bt.geometryCoatTangentAngle, nt = tt || void 0
              } else {
                let tt = bt.coatRoughness,
                  dt = bt.coatRoughnessAnisotropy;
                if (!bt._useGltfStyleAnisotropy) {
                  const jt = function(tt, jt) {
                    const bt = tt * tt,
                      dt = bt * Math.sqrt(2 / (1 + (1 - jt) * (1 - jt))),
                      qt = (1 - jt) * dt;
                    return {
                      newBaseRoughness: Math.sqrt(qt),
                      newAnisotropyStrength: Math.min(Math.sqrt((dt - bt) / Math.max(1 - bt, 1e-4)), 1)
                    }
                  }(bt.coatRoughness, bt.coatRoughnessAnisotropy);
                  tt = jt.newBaseRoughness, dt = jt.newAnisotropyStrength
                }
                jt.pbrMetallicRoughness && (jt.pbrMetallicRoughness.roughnessFactor = tt), ot = dt, rt = bt.geometryCoatTangentAngle + .5 * Math.PI, nt = void 0
              }
              bt._useGltfStyleAnisotropy || (jt.extensions.KHR_materials_openpbr = {}, (dt = this._exporter._glTF).extensionsUsed || (dt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const it = {
              coatFactor: bt.coatWeight,
              coatTexture: Kt ?? void 0,
              coatRoughnessFactor: bt.coatRoughness,
              coatRoughnessTexture: Dt ?? void 0,
              coatNormalTexture: Qt ?? void 0,
              coatColorFactor: bt.coatColor.RKt(),
              coatColorTexture: Ct ?? void 0,
              coatIor: 1.5 !== Jt ? Jt : void 0,
              coatDarkeningFactor: 1 !== Vt ? Vt : void 0,
              coatAnisotropyRotation: rt,
              coatAnisotropyStrength: ot,
              coatAnisotropyTexture: nt
            };
            null === it.coatTexture && null === it.coatRoughnessTexture && null === it.coatRoughnessTexture && null === it.coatAnisotropyTexture && null === it.coatColorTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[cq] = it
          }
          tt(jt)
        }))
      }
    }
    let Uq = !1;

    function Gq() {
      Uq || (Uq = !0, Gd.RegisterExtension(cq, (tt => new eq(tt))))
    }
    Gq();
    let xq = (() => {
      var tt, jt, bt, dt, qt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, St, Mt, Ht, ct, st, mt, Ut, Gt, xt, ht, Zt, Pt, ut, gt, Xt, Et, yt, Lt, kt, ft, wt, At, tj, jj, bj, dj, qj, Kj, Wj, Dj, aj, Qj, Cj, Jj, Vj, pj, Ij, Tj, nj, oj, rj, ij, Rj;
      let zj, lj, Nj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, Pj, uj, gj, Xj, Ej, Fj, yj, Lj, kj, fj, wj, Aj, tb, jb, bb, db, qb, Kb, Wb, Db, ab, Qb, Cb, Jb, Vb, pb, Ib, Tb, nb, ob, rb, ib, Rb, zb, lb, Bb, Yb, Nb, vb, Ob, Sb, Mb, Hb, cb, sb, mb, eb, Ub, Gb, xb, hb, Zb = Bj,
        Pb = [],
        ub = [],
        gb = [],
        Xb = [],
        Eb = [],
        Fb = [],
        yb = [],
        Lb = [],
        kb = [],
        fb = [],
        wb = [],
        Ab = [],
        td = [],
        jd = [],
        bd = [],
        dd = [],
        qd = [],
        Kd = [],
        Wd = [],
        Dd = [],
        Qd = [],
        Cd = [],
        Jd = [],
        Vd = [],
        pd = [],
        Id = [],
        Td = [],
        nd = [],
        od = [],
        rd = [],
        Rd = [],
        zd = [],
        ld = [],
        Bd = [],
        Yd = [],
        Nd = [],
        vd = [],
        Od = [],
        Sd = [],
        Md = [],
        Hd = [],
        cd = [],
        sd = [],
        md = [],
        ed = [],
        Ud = [],
        Gd = [],
        xd = [],
        hd = [],
        Zd = [],
        Pd = [],
        ud = [],
        gd = [],
        Xd = [],
        Ed = [],
        Fd = [],
        yd = [],
        Ld = [],
        kd = [],
        fd = [],
        wd = [],
        Ad = [],
        tq = [],
        jq = [],
        bq = [],
        dq = [],
        qq = [],
        Kq = [],
        Wq = [],
        Dq = [],
        aq = [],
        Qq = [],
        Cq = [],
        Jq = [],
        Vq = [],
        pq = [],
        Iq = [],
        Tq = [],
        nq = [],
        oq = [],
        rq = [],
        iq = [],
        Rq = [],
        zq = [],
        lq = [],
        Bq = [],
        Yq = [],
        Nq = [],
        vq = [],
        Oq = [],
        Sq = [],
        Mq = [],
        Hq = [],
        cq = [],
        sq = [],
        mq = [],
        eq = [],
        Uq = [],
        Gq = [],
        xq = [],
        hq = [],
        Zq = [],
        Pq = [],
        uq = [],
        gq = [],
        Xq = [],
        Eq = [],
        Fq = [],
        yq = [],
        Lq = [],
        kq = [],
        fq = [],
        wq = [],
        Aq = [],
        tK = [],
        jK = [],
        bK = [],
        dK = [],
        qK = [],
        KK = [],
        WK = [],
        DK = [],
        aK = [],
        QK = [],
        CK = [],
        JK = [],
        VK = [],
        pK = [],
        IK = [],
        TK = [],
        nK = [],
        oK = [],
        rK = [];
      return tt = class extends Zb {
        get directIntensity() {
          return (0, vt.c)(this, jt, "f")
        }
        set directIntensity(tt) {
          (0, vt.e)(this, jt, tt, "f")
        }
        get emissiveIntensity() {
          return (0, vt.c)(this, bt, "f")
        }
        set emissiveIntensity(tt) {
          (0, vt.e)(this, bt, tt, "f")
        }
        get environmentIntensity() {
          return (0, vt.c)(this, dt, "f")
        }
        set environmentIntensity(tt) {
          (0, vt.e)(this, dt, tt, "f")
        }
        get specularIntensity() {
          return (0, vt.c)(this, qt, "f")
        }
        set specularIntensity(tt) {
          (0, vt.e)(this, qt, tt, "f")
        }
        get disableBumpMap() {
          return (0, vt.c)(this, Wt, "f")
        }
        set disableBumpMap(tt) {
          (0, vt.e)(this, Wt, tt, "f")
        }
        get albedoTexture() {
          return (0, vt.c)(this, Dt, "f")
        }
        set albedoTexture(tt) {
          (0, vt.e)(this, Dt, tt, "f")
        }
        get baseWeightTexture() {
          return (0, vt.c)(this, Qt, "f")
        }
        set baseWeightTexture(tt) {
          (0, vt.e)(this, Qt, tt, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, vt.c)(this, Ct, "f")
        }
        set baseDiffuseRoughnessTexture(tt) {
          (0, vt.e)(this, Ct, tt, "f")
        }
        get ambientTexture() {
          return (0, vt.c)(this, Jt, "f")
        }
        set ambientTexture(tt) {
          (0, vt.e)(this, Jt, tt, "f")
        }
        get ambientTextureStrength() {
          return (0, vt.c)(this, Vt, "f")
        }
        set ambientTextureStrength(tt) {
          (0, vt.e)(this, Vt, tt, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, vt.c)(this, pt, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(tt) {
          (0, vt.e)(this, pt, tt, "f")
        }
        get opacityTexture() {
          return (0, vt.c)(this, It, "f")
        }
        set opacityTexture(tt) {
          (0, vt.e)(this, It, tt, "f")
        }
        get reflectionTexture() {
          return (0, vt.c)(this, Tt, "f")
        }
        set reflectionTexture(tt) {
          (0, vt.e)(this, Tt, tt, "f")
        }
        get emissiveTexture() {
          return (0, vt.c)(this, nt, "f")
        }
        set emissiveTexture(tt) {
          (0, vt.e)(this, nt, tt, "f")
        }
        get reflectivityTexture() {
          return (0, vt.c)(this, ot, "f")
        }
        set reflectivityTexture(tt) {
          (0, vt.e)(this, ot, tt, "f")
        }
        get metallicTexture() {
          return (0, vt.c)(this, rt, "f")
        }
        set metallicTexture(tt) {
          (0, vt.e)(this, rt, tt, "f")
        }
        get metallic() {
          return (0, vt.c)(this, it, "f")
        }
        set metallic(tt) {
          (0, vt.e)(this, it, tt, "f")
        }
        get roughness() {
          return (0, vt.c)(this, Rt, "f")
        }
        set roughness(tt) {
          (0, vt.e)(this, Rt, tt, "f")
        }
        get metallicF0Factor() {
          return (0, vt.c)(this, zt, "f")
        }
        set metallicF0Factor(tt) {
          (0, vt.e)(this, zt, tt, "f")
        }
        get metallicReflectanceColor() {
          return (0, vt.c)(this, lt, "f")
        }
        set metallicReflectanceColor(tt) {
          (0, vt.e)(this, lt, tt, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, vt.c)(this, Bt, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(tt) {
          (0, vt.e)(this, Bt, tt, "f")
        }
        get metallicReflectanceTexture() {
          return (0, vt.c)(this, Yt, "f")
        }
        set metallicReflectanceTexture(tt) {
          (0, vt.e)(this, Yt, tt, "f")
        }
        get reflectanceTexture() {
          return (0, vt.c)(this, Nt, "f")
        }
        set reflectanceTexture(tt) {
          (0, vt.e)(this, Nt, tt, "f")
        }
        get microSurfaceTexture() {
          return (0, vt.c)(this, St, "f")
        }
        set microSurfaceTexture(tt) {
          (0, vt.e)(this, St, tt, "f")
        }
        get bumpTexture() {
          return (0, vt.c)(this, Mt, "f")
        }
        set bumpTexture(tt) {
          (0, vt.e)(this, Mt, tt, "f")
        }
        get lightmapTexture() {
          return (0, vt.c)(this, Ht, "f")
        }
        set lightmapTexture(tt) {
          (0, vt.e)(this, Ht, tt, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(tt) {
          this.subSurface.refractionTexture = tt, tt ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, vt.c)(this, ct, "f")
        }
        set ambientColor(tt) {
          (0, vt.e)(this, ct, tt, "f")
        }
        get albedoColor() {
          return (0, vt.c)(this, st, "f")
        }
        set albedoColor(tt) {
          (0, vt.e)(this, st, tt, "f")
        }
        get baseWeight() {
          return (0, vt.c)(this, mt, "f")
        }
        set baseWeight(tt) {
          (0, vt.e)(this, mt, tt, "f")
        }
        get baseDiffuseRoughness() {
          return (0, vt.c)(this, Ut, "f")
        }
        set baseDiffuseRoughness(tt) {
          (0, vt.e)(this, Ut, tt, "f")
        }
        get reflectivityColor() {
          return (0, vt.c)(this, Gt, "f")
        }
        set reflectivityColor(tt) {
          (0, vt.e)(this, Gt, tt, "f")
        }
        get reflectionColor() {
          return (0, vt.c)(this, xt, "f")
        }
        set reflectionColor(tt) {
          (0, vt.e)(this, xt, tt, "f")
        }
        get emissiveColor() {
          return (0, vt.c)(this, ht, "f")
        }
        set emissiveColor(tt) {
          (0, vt.e)(this, ht, tt, "f")
        }
        get microSurface() {
          return (0, vt.c)(this, Zt, "f")
        }
        set microSurface(tt) {
          (0, vt.e)(this, Zt, tt, "f")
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
          return (0, vt.c)(this, Pt, "f")
        }
        set useLightmapAsShadowmap(tt) {
          (0, vt.e)(this, Pt, tt, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, vt.c)(this, ut, "f")
        }
        set useAlphaFromAlbedoTexture(tt) {
          (0, vt.e)(this, ut, tt, "f")
        }
        get forceAlphaTest() {
          return (0, vt.c)(this, gt, "f")
        }
        set forceAlphaTest(tt) {
          (0, vt.e)(this, gt, tt, "f")
        }
        get alphaCutOff() {
          return (0, vt.c)(this, Xt, "f")
        }
        set alphaCutOff(tt) {
          (0, vt.e)(this, Xt, tt, "f")
        }
        get useSpecularOverAlpha() {
          return (0, vt.c)(this, Et, "f")
        }
        set useSpecularOverAlpha(tt) {
          (0, vt.e)(this, Et, tt, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, vt.c)(this, yt, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(tt) {
          (0, vt.e)(this, yt, tt, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, vt.c)(this, Lt, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(tt) {
          (0, vt.e)(this, Lt, tt, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, vt.c)(this, kt, "f")
        }
        set useRoughnessFromMetallicTextureGreen(tt) {
          (0, vt.e)(this, kt, tt, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, vt.c)(this, ft, "f")
        }
        set useMetallnessFromMetallicTextureBlue(tt) {
          (0, vt.e)(this, ft, tt, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, vt.c)(this, wt, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(tt) {
          (0, vt.e)(this, wt, tt, "f")
        }
        get useAmbientInGrayScale() {
          return (0, vt.c)(this, At, "f")
        }
        set useAmbientInGrayScale(tt) {
          (0, vt.e)(this, At, tt, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, vt.c)(this, tj, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(tt) {
          (0, vt.e)(this, tj, tt, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === Bj.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(tt) {
          tt !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? Bj.LIGHTFALLOFF_PHYSICAL : Bj.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === Bj.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(tt) {
          tt !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = tt ? Bj.LIGHTFALLOFF_GLTF : Bj.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, vt.c)(this, jj, "f")
        }
        set useRadianceOverAlpha(tt) {
          (0, vt.e)(this, jj, tt, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, vt.c)(this, bj, "f")
        }
        set useObjectSpaceNormalMap(tt) {
          (0, vt.e)(this, bj, tt, "f")
        }
        get useParallax() {
          return (0, vt.c)(this, dj, "f")
        }
        set useParallax(tt) {
          (0, vt.e)(this, dj, tt, "f")
        }
        get useParallaxOcclusion() {
          return (0, vt.c)(this, qj, "f")
        }
        set useParallaxOcclusion(tt) {
          (0, vt.e)(this, qj, tt, "f")
        }
        get parallaxScaleBias() {
          return (0, vt.c)(this, Kj, "f")
        }
        set parallaxScaleBias(tt) {
          (0, vt.e)(this, Kj, tt, "f")
        }
        get disableLighting() {
          return (0, vt.c)(this, Wj, "f")
        }
        set disableLighting(tt) {
          (0, vt.e)(this, Wj, tt, "f")
        }
        get forceIrradianceInFragment() {
          return (0, vt.c)(this, Dj, "f")
        }
        set forceIrradianceInFragment(tt) {
          (0, vt.e)(this, Dj, tt, "f")
        }
        get maxSimultaneousLights() {
          return (0, vt.c)(this, aj, "f")
        }
        set maxSimultaneousLights(tt) {
          (0, vt.e)(this, aj, tt, "f")
        }
        get invertNormalMapX() {
          return (0, vt.c)(this, Qj, "f")
        }
        set invertNormalMapX(tt) {
          (0, vt.e)(this, Qj, tt, "f")
        }
        get invertNormalMapY() {
          return (0, vt.c)(this, Cj, "f")
        }
        set invertNormalMapY(tt) {
          (0, vt.e)(this, Cj, tt, "f")
        }
        get twoSidedLighting() {
          return (0, vt.c)(this, Jj, "f")
        }
        set twoSidedLighting(tt) {
          (0, vt.e)(this, Jj, tt, "f")
        }
        get useAlphaFresnel() {
          return (0, vt.c)(this, Vj, "f")
        }
        set useAlphaFresnel(tt) {
          (0, vt.e)(this, Vj, tt, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, vt.c)(this, pj, "f")
        }
        set useLinearAlphaFresnel(tt) {
          (0, vt.e)(this, pj, tt, "f")
        }
        get environmentBRDFTexture() {
          return (0, vt.c)(this, Ij, "f")
        }
        set environmentBRDFTexture(tt) {
          (0, vt.e)(this, Ij, tt, "f")
        }
        get forceNormalForward() {
          return (0, vt.c)(this, Tj, "f")
        }
        set forceNormalForward(tt) {
          (0, vt.e)(this, Tj, tt, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, vt.c)(this, nj, "f")
        }
        set enableSpecularAntiAliasing(tt) {
          (0, vt.e)(this, nj, tt, "f")
        }
        get useHorizonOcclusion() {
          return (0, vt.c)(this, oj, "f")
        }
        set useHorizonOcclusion(tt) {
          (0, vt.e)(this, oj, tt, "f")
        }
        get useRadianceOcclusion() {
          return (0, vt.c)(this, rj, "f")
        }
        set useRadianceOcclusion(tt) {
          (0, vt.e)(this, rj, tt, "f")
        }
        get unlit() {
          return (0, vt.c)(this, ij, "f")
        }
        set unlit(tt) {
          (0, vt.e)(this, ij, tt, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, vt.c)(this, Rj, "f")
        }
        set applyDecalMapAfterDetailMap(tt) {
          (0, vt.e)(this, Rj, tt, "f")
        }
        constructor(Kt, Ot) {
          super(Kt, Ot, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), jt.set(this, ((0, vt.l)(this, Pb), (0, vt.l)(this, ub, 1))), bt.set(this, ((0, vt.l)(this, gb), (0, vt.l)(this, Xb, 1))), dt.set(this, ((0, vt.l)(this, Eb), (0, vt.l)(this, Fb, 1))), qt.set(this, ((0, vt.l)(this, yb), (0, vt.l)(this, Lb, 1))), Wt.set(this, ((0, vt.l)(this, kb), (0, vt.l)(this, fb, !1))), Dt.set(this, ((0, vt.l)(this, wb), (0, vt.l)(this, Ab, void 0))), Qt.set(this, ((0, vt.l)(this, td), (0, vt.l)(this, jd, void 0))), Ct.set(this, ((0, vt.l)(this, bd), (0, vt.l)(this, dd, void 0))), Jt.set(this, ((0, vt.l)(this, qd), (0, vt.l)(this, Kd, void 0))), Vt.set(this, ((0, vt.l)(this, Wd), (0, vt.l)(this, Dd, 1))), pt.set(this, ((0, vt.l)(this, Qd), (0, vt.l)(this, Cd, tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), It.set(this, ((0, vt.l)(this, Jd), (0, vt.l)(this, Vd, void 0))), Tt.set(this, ((0, vt.l)(this, pd), (0, vt.l)(this, Id, void 0))), nt.set(this, ((0, vt.l)(this, Td), (0, vt.l)(this, nd, void 0))), ot.set(this, ((0, vt.l)(this, od), (0, vt.l)(this, rd, void 0))), rt.set(this, ((0, vt.l)(this, Rd), (0, vt.l)(this, zd, void 0))), it.set(this, ((0, vt.l)(this, ld), (0, vt.l)(this, Bd, void 0))), Rt.set(this, ((0, vt.l)(this, Yd), (0, vt.l)(this, Nd, void 0))), zt.set(this, ((0, vt.l)(this, vd), (0, vt.l)(this, Od, 1))), lt.set(this, ((0, vt.l)(this, Sd), (0, vt.l)(this, Md, Ft.b.White()))), Bt.set(this, ((0, vt.l)(this, Hd), (0, vt.l)(this, cd, !1))), Yt.set(this, ((0, vt.l)(this, sd), (0, vt.l)(this, md, void 0))), Nt.set(this, ((0, vt.l)(this, ed), (0, vt.l)(this, Ud, void 0))), St.set(this, ((0, vt.l)(this, Gd), (0, vt.l)(this, xd, void 0))), Mt.set(this, ((0, vt.l)(this, hd), (0, vt.l)(this, Zd, void 0))), Ht.set(this, ((0, vt.l)(this, Pd), (0, vt.l)(this, ud, void 0))), ct.set(this, ((0, vt.l)(this, gd), (0, vt.l)(this, Xd, new Ft.b(0, 0, 0)))), st.set(this, ((0, vt.l)(this, Ed), (0, vt.l)(this, Fd, new Ft.b(1, 1, 1)))), mt.set(this, ((0, vt.l)(this, yd), (0, vt.l)(this, Ld, 1))), Ut.set(this, ((0, vt.l)(this, kd), (0, vt.l)(this, fd, void 0))), Gt.set(this, ((0, vt.l)(this, wd), (0, vt.l)(this, Ad, new Ft.b(1, 1, 1)))), xt.set(this, ((0, vt.l)(this, tq), (0, vt.l)(this, jq, new Ft.b(1, 1, 1)))), ht.set(this, ((0, vt.l)(this, bq), (0, vt.l)(this, dq, new Ft.b(0, 0, 0)))), Zt.set(this, ((0, vt.l)(this, qq), (0, vt.l)(this, Kq, 1))), Pt.set(this, ((0, vt.l)(this, Wq), (0, vt.l)(this, Dq, !1))), ut.set(this, ((0, vt.l)(this, aq), (0, vt.l)(this, Qq, !1))), gt.set(this, ((0, vt.l)(this, Cq), (0, vt.l)(this, Jq, !1))), Xt.set(this, ((0, vt.l)(this, Vq), (0, vt.l)(this, pq, .4))), Et.set(this, ((0, vt.l)(this, Iq), (0, vt.l)(this, Tq, !0))), yt.set(this, ((0, vt.l)(this, nq), (0, vt.l)(this, oq, !1))), Lt.set(this, ((0, vt.l)(this, rq), (0, vt.l)(this, iq, !0))), kt.set(this, ((0, vt.l)(this, Rq), (0, vt.l)(this, zq, !1))), ft.set(this, ((0, vt.l)(this, lq), (0, vt.l)(this, Bq, !1))), wt.set(this, ((0, vt.l)(this, Yq), (0, vt.l)(this, Nq, !1))), At.set(this, ((0, vt.l)(this, vq), (0, vt.l)(this, Oq, !1))), tj.set(this, ((0, vt.l)(this, Sq), (0, vt.l)(this, Mq, !1))), jj.set(this, ((0, vt.l)(this, Hq), (0, vt.l)(this, cq, !0))), bj.set(this, ((0, vt.l)(this, sq), (0, vt.l)(this, mq, !1))), dj.set(this, ((0, vt.l)(this, eq), (0, vt.l)(this, Uq, !1))), qj.set(this, ((0, vt.l)(this, Gq), (0, vt.l)(this, xq, !1))), Kj.set(this, ((0, vt.l)(this, hq), (0, vt.l)(this, Zq, .05))), Wj.set(this, ((0, vt.l)(this, Pq), (0, vt.l)(this, uq, !1))), Dj.set(this, ((0, vt.l)(this, gq), (0, vt.l)(this, Xq, !1))), aj.set(this, ((0, vt.l)(this, Eq), (0, vt.l)(this, Fq, 4))), Qj.set(this, ((0, vt.l)(this, yq), (0, vt.l)(this, Lq, !1))), Cj.set(this, ((0, vt.l)(this, kq), (0, vt.l)(this, fq, !1))), Jj.set(this, ((0, vt.l)(this, wq), (0, vt.l)(this, Aq, !1))), Vj.set(this, ((0, vt.l)(this, tK), (0, vt.l)(this, jK, !1))), pj.set(this, ((0, vt.l)(this, bK), (0, vt.l)(this, dK, !1))), Ij.set(this, ((0, vt.l)(this, qK), (0, vt.l)(this, KK, null))), Tj.set(this, ((0, vt.l)(this, WK), (0, vt.l)(this, DK, !1))), nj.set(this, ((0, vt.l)(this, aK), (0, vt.l)(this, QK, !1))), oj.set(this, ((0, vt.l)(this, CK), (0, vt.l)(this, JK, !0))), rj.set(this, ((0, vt.l)(this, VK), (0, vt.l)(this, pK, !0))), ij.set(this, ((0, vt.l)(this, IK), (0, vt.l)(this, TK, !1))), Rj.set(this, ((0, vt.l)(this, nK), (0, vt.l)(this, oK, !1))), (0, vt.l)(this, rK), this._environmentBRDFTexture = et(this.Hx())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(jt) {
          let bt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const qt = Yj.e.Clone((() => new tt(jt, this.Hx())), this, {
            cloneTexturesOnlyOnce: bt
          });
          return qt.id = jt, qt.name = jt, this.stencil.copyTo(qt.stencil), this._clonePlugins(qt, dt), qt
        }
        serialize() {
          const tt = super.serialize();
          return tt.customType = "BABYLON.PBRMaterial", tt
        }
        static Parse(jt, bt, dt) {
          const qt = Yj.e.Parse((() => new tt(jt.name, bt)), jt, bt, dt);
          return jt.stencil && qt.stencil.parse(jt.stencil, bt, dt), Kt.e._ParsePlugins(jt, qt, bt, dt), jt.clearCoat && qt.clearCoat.parse(jt.clearCoat, bt, dt), jt.anisotropy && qt.anisotropy.parse(jt.anisotropy, bt, dt), jt.brdf && qt.brdf.parse(jt.brdf, bt, dt), jt.sheen && qt.sheen.parse(jt.sheen, bt, dt), jt.subSurface && qt.subSurface.parse(jt.subSurface, bt, dt), jt.iridescence && qt.iridescence.parse(jt.iridescence, bt, dt), qt
        }
      }, jt = new WeakMap, bt = new WeakMap, dt = new WeakMap, qt = new WeakMap, Wt = new WeakMap, Dt = new WeakMap, Qt = new WeakMap, Ct = new WeakMap, Jt = new WeakMap, Vt = new WeakMap, pt = new WeakMap, It = new WeakMap, Tt = new WeakMap, nt = new WeakMap, ot = new WeakMap, rt = new WeakMap, it = new WeakMap, Rt = new WeakMap, zt = new WeakMap, lt = new WeakMap, Bt = new WeakMap, Yt = new WeakMap, Nt = new WeakMap, St = new WeakMap, Mt = new WeakMap, Ht = new WeakMap, ct = new WeakMap, st = new WeakMap, mt = new WeakMap, Ut = new WeakMap, Gt = new WeakMap, xt = new WeakMap, ht = new WeakMap, Zt = new WeakMap, Pt = new WeakMap, ut = new WeakMap, gt = new WeakMap, Xt = new WeakMap, Et = new WeakMap, yt = new WeakMap, Lt = new WeakMap, kt = new WeakMap, ft = new WeakMap, wt = new WeakMap, At = new WeakMap, tj = new WeakMap, jj = new WeakMap, bj = new WeakMap, dj = new WeakMap, qj = new WeakMap, Kj = new WeakMap, Wj = new WeakMap, Dj = new WeakMap, aj = new WeakMap, Qj = new WeakMap, Cj = new WeakMap, Jj = new WeakMap, Vj = new WeakMap, pj = new WeakMap, Ij = new WeakMap, Tj = new WeakMap, nj = new WeakMap, oj = new WeakMap, rj = new WeakMap, ij = new WeakMap, Rj = new WeakMap, (() => {
        const jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zb[Symbol.metadata] ?? null) : void 0;
        zj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], lj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Nj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], vj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Oj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Sj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Mj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Hj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], cj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], sj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], mj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], ej = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Uj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Gj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], xj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], hj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Zj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Pj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], uj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], gj = [(0, Ot.n)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Xj = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Ej = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Fj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], yj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Lj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], kj = [(0, Ot.D)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty", null)], fj = [(0, Ot.n)("ambient"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], wj = [(0, Ot.n)("albedo"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Aj = [(0, Ot.J)("baseWeight"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], tb = [(0, Ot.J)("baseDiffuseRoughness"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], jb = [(0, Ot.n)("reflectivity"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], bb = [(0, Ot.n)("reflection"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], db = [(0, Ot.n)("emissive"), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], qb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Kb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Wb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Db = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], ab = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesAndMiscDirty")], Qb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Cb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Jb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Vb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], pb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Ib = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Tb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], nb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], ob = [(0, Ot.J)()], rb = [(0, Ot.J)()], ib = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Rb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], zb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], lb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Bb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Yb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsLightsDirty")], Nb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], vb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsLightsDirty")], Ob = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Sb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Mb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Hb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], cb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], sb = [(0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], mb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], eb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Ub = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], Gb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsTexturesDirty")], xb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], hb = [(0, Ot.J)(), (0, Ot.f)("_markAllSubMeshesAsMiscDirty")], (0, vt.i)(tt, null, zj, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "directIntensity" in tt,
            get: tt => tt.directIntensity,
            set: (tt, jt) => {
              tt.directIntensity = jt
            }
          },
          metadata: jt
        }, ub, gb), (0, vt.i)(tt, null, lj, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "emissiveIntensity" in tt,
            get: tt => tt.emissiveIntensity,
            set: (tt, jt) => {
              tt.emissiveIntensity = jt
            }
          },
          metadata: jt
        }, Xb, Eb), (0, vt.i)(tt, null, Nj, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "environmentIntensity" in tt,
            get: tt => tt.environmentIntensity,
            set: (tt, jt) => {
              tt.environmentIntensity = jt
            }
          },
          metadata: jt
        }, Fb, yb), (0, vt.i)(tt, null, vj, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: tt => "specularIntensity" in tt,
            get: tt => tt.specularIntensity,
            set: (tt, jt) => {
              tt.specularIntensity = jt
            }
          },
          metadata: jt
        }, Lb, kb), (0, vt.i)(tt, null, Oj, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableBumpMap" in tt,
            get: tt => tt.disableBumpMap,
            set: (tt, jt) => {
              tt.disableBumpMap = jt
            }
          },
          metadata: jt
        }, fb, wb), (0, vt.i)(tt, null, Sj, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "albedoTexture" in tt,
            get: tt => tt.albedoTexture,
            set: (tt, jt) => {
              tt.albedoTexture = jt
            }
          },
          metadata: jt
        }, Ab, td), (0, vt.i)(tt, null, Mj, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseWeightTexture" in tt,
            get: tt => tt.baseWeightTexture,
            set: (tt, jt) => {
              tt.baseWeightTexture = jt
            }
          },
          metadata: jt
        }, jd, bd), (0, vt.i)(tt, null, Hj, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseDiffuseRoughnessTexture" in tt,
            get: tt => tt.baseDiffuseRoughnessTexture,
            set: (tt, jt) => {
              tt.baseDiffuseRoughnessTexture = jt
            }
          },
          metadata: jt
        }, dd, qd), (0, vt.i)(tt, null, cj, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientTexture" in tt,
            get: tt => tt.ambientTexture,
            set: (tt, jt) => {
              tt.ambientTexture = jt
            }
          },
          metadata: jt
        }, Kd, Wd), (0, vt.i)(tt, null, sj, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientTextureStrength" in tt,
            get: tt => tt.ambientTextureStrength,
            set: (tt, jt) => {
              tt.ambientTextureStrength = jt
            }
          },
          metadata: jt
        }, Dd, Qd), (0, vt.i)(tt, null, mj, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientTextureImpactOnAnalyticalLights" in tt,
            get: tt => tt.ambientTextureImpactOnAnalyticalLights,
            set: (tt, jt) => {
              tt.ambientTextureImpactOnAnalyticalLights = jt
            }
          },
          metadata: jt
        }, Cd, Jd), (0, vt.i)(tt, null, ej, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "opacityTexture" in tt,
            get: tt => tt.opacityTexture,
            set: (tt, jt) => {
              tt.opacityTexture = jt
            }
          },
          metadata: jt
        }, Vd, pd), (0, vt.i)(tt, null, Uj, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectionTexture" in tt,
            get: tt => tt.reflectionTexture,
            set: (tt, jt) => {
              tt.reflectionTexture = jt
            }
          },
          metadata: jt
        }, Id, Td), (0, vt.i)(tt, null, Gj, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "emissiveTexture" in tt,
            get: tt => tt.emissiveTexture,
            set: (tt, jt) => {
              tt.emissiveTexture = jt
            }
          },
          metadata: jt
        }, nd, od), (0, vt.i)(tt, null, xj, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectivityTexture" in tt,
            get: tt => tt.reflectivityTexture,
            set: (tt, jt) => {
              tt.reflectivityTexture = jt
            }
          },
          metadata: jt
        }, rd, Rd), (0, vt.i)(tt, null, hj, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicTexture" in tt,
            get: tt => tt.metallicTexture,
            set: (tt, jt) => {
              tt.metallicTexture = jt
            }
          },
          metadata: jt
        }, zd, ld), (0, vt.i)(tt, null, Zj, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallic" in tt,
            get: tt => tt.metallic,
            set: (tt, jt) => {
              tt.metallic = jt
            }
          },
          metadata: jt
        }, Bd, Yd), (0, vt.i)(tt, null, Pj, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "roughness" in tt,
            get: tt => tt.roughness,
            set: (tt, jt) => {
              tt.roughness = jt
            }
          },
          metadata: jt
        }, Nd, vd), (0, vt.i)(tt, null, uj, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicF0Factor" in tt,
            get: tt => tt.metallicF0Factor,
            set: (tt, jt) => {
              tt.metallicF0Factor = jt
            }
          },
          metadata: jt
        }, Od, Sd), (0, vt.i)(tt, null, gj, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicReflectanceColor" in tt,
            get: tt => tt.metallicReflectanceColor,
            set: (tt, jt) => {
              tt.metallicReflectanceColor = jt
            }
          },
          metadata: jt
        }, Md, Hd), (0, vt.i)(tt, null, Xj, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useOnlyMetallicFromMetallicReflectanceTexture" in tt,
            get: tt => tt.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (tt, jt) => {
              tt.useOnlyMetallicFromMetallicReflectanceTexture = jt
            }
          },
          metadata: jt
        }, cd, sd), (0, vt.i)(tt, null, Ej, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "metallicReflectanceTexture" in tt,
            get: tt => tt.metallicReflectanceTexture,
            set: (tt, jt) => {
              tt.metallicReflectanceTexture = jt
            }
          },
          metadata: jt
        }, md, ed), (0, vt.i)(tt, null, Fj, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectanceTexture" in tt,
            get: tt => tt.reflectanceTexture,
            set: (tt, jt) => {
              tt.reflectanceTexture = jt
            }
          },
          metadata: jt
        }, Ud, Gd), (0, vt.i)(tt, null, yj, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "microSurfaceTexture" in tt,
            get: tt => tt.microSurfaceTexture,
            set: (tt, jt) => {
              tt.microSurfaceTexture = jt
            }
          },
          metadata: jt
        }, xd, hd), (0, vt.i)(tt, null, Lj, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "bumpTexture" in tt,
            get: tt => tt.bumpTexture,
            set: (tt, jt) => {
              tt.bumpTexture = jt
            }
          },
          metadata: jt
        }, Zd, Pd), (0, vt.i)(tt, null, kj, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "lightmapTexture" in tt,
            get: tt => tt.lightmapTexture,
            set: (tt, jt) => {
              tt.lightmapTexture = jt
            }
          },
          metadata: jt
        }, ud, gd), (0, vt.i)(tt, null, fj, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "ambientColor" in tt,
            get: tt => tt.ambientColor,
            set: (tt, jt) => {
              tt.ambientColor = jt
            }
          },
          metadata: jt
        }, Xd, Ed), (0, vt.i)(tt, null, wj, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "albedoColor" in tt,
            get: tt => tt.albedoColor,
            set: (tt, jt) => {
              tt.albedoColor = jt
            }
          },
          metadata: jt
        }, Fd, yd), (0, vt.i)(tt, null, Aj, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseWeight" in tt,
            get: tt => tt.baseWeight,
            set: (tt, jt) => {
              tt.baseWeight = jt
            }
          },
          metadata: jt
        }, Ld, kd), (0, vt.i)(tt, null, tb, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: tt => "baseDiffuseRoughness" in tt,
            get: tt => tt.baseDiffuseRoughness,
            set: (tt, jt) => {
              tt.baseDiffuseRoughness = jt
            }
          },
          metadata: jt
        }, fd, wd), (0, vt.i)(tt, null, jb, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectivityColor" in tt,
            get: tt => tt.reflectivityColor,
            set: (tt, jt) => {
              tt.reflectivityColor = jt
            }
          },
          metadata: jt
        }, Ad, tq), (0, vt.i)(tt, null, bb, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "reflectionColor" in tt,
            get: tt => tt.reflectionColor,
            set: (tt, jt) => {
              tt.reflectionColor = jt
            }
          },
          metadata: jt
        }, jq, bq), (0, vt.i)(tt, null, db, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: tt => "emissiveColor" in tt,
            get: tt => tt.emissiveColor,
            set: (tt, jt) => {
              tt.emissiveColor = jt
            }
          },
          metadata: jt
        }, dq, qq), (0, vt.i)(tt, null, qb, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: tt => "microSurface" in tt,
            get: tt => tt.microSurface,
            set: (tt, jt) => {
              tt.microSurface = jt
            }
          },
          metadata: jt
        }, Kq, Wq), (0, vt.i)(tt, null, Kb, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLightmapAsShadowmap" in tt,
            get: tt => tt.useLightmapAsShadowmap,
            set: (tt, jt) => {
              tt.useLightmapAsShadowmap = jt
            }
          },
          metadata: jt
        }, Dq, aq), (0, vt.i)(tt, null, Wb, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlphaFromAlbedoTexture" in tt,
            get: tt => tt.useAlphaFromAlbedoTexture,
            set: (tt, jt) => {
              tt.useAlphaFromAlbedoTexture = jt
            }
          },
          metadata: jt
        }, Qq, Cq), (0, vt.i)(tt, null, Db, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceAlphaTest" in tt,
            get: tt => tt.forceAlphaTest,
            set: (tt, jt) => {
              tt.forceAlphaTest = jt
            }
          },
          metadata: jt
        }, Jq, Vq), (0, vt.i)(tt, null, ab, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: tt => "alphaCutOff" in tt,
            get: tt => tt.alphaCutOff,
            set: (tt, jt) => {
              tt.alphaCutOff = jt
            }
          },
          metadata: jt
        }, pq, Iq), (0, vt.i)(tt, null, Qb, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useSpecularOverAlpha" in tt,
            get: tt => tt.useSpecularOverAlpha,
            set: (tt, jt) => {
              tt.useSpecularOverAlpha = jt
            }
          },
          metadata: jt
        }, Tq, nq), (0, vt.i)(tt, null, Cb, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useMicroSurfaceFromReflectivityMapAlpha" in tt,
            get: tt => tt.useMicroSurfaceFromReflectivityMapAlpha,
            set: (tt, jt) => {
              tt.useMicroSurfaceFromReflectivityMapAlpha = jt
            }
          },
          metadata: jt
        }, oq, rq), (0, vt.i)(tt, null, Jb, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMetallicTextureAlpha" in tt,
            get: tt => tt.useRoughnessFromMetallicTextureAlpha,
            set: (tt, jt) => {
              tt.useRoughnessFromMetallicTextureAlpha = jt
            }
          },
          metadata: jt
        }, iq, Rq), (0, vt.i)(tt, null, Vb, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRoughnessFromMetallicTextureGreen" in tt,
            get: tt => tt.useRoughnessFromMetallicTextureGreen,
            set: (tt, jt) => {
              tt.useRoughnessFromMetallicTextureGreen = jt
            }
          },
          metadata: jt
        }, zq, lq), (0, vt.i)(tt, null, pb, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: tt => "useMetallnessFromMetallicTextureBlue" in tt,
            get: tt => tt.useMetallnessFromMetallicTextureBlue,
            set: (tt, jt) => {
              tt.useMetallnessFromMetallicTextureBlue = jt
            }
          },
          metadata: jt
        }, Bq, Yq), (0, vt.i)(tt, null, Ib, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAmbientOcclusionFromMetallicTextureRed" in tt,
            get: tt => tt.useAmbientOcclusionFromMetallicTextureRed,
            set: (tt, jt) => {
              tt.useAmbientOcclusionFromMetallicTextureRed = jt
            }
          },
          metadata: jt
        }, Nq, vq), (0, vt.i)(tt, null, Tb, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAmbientInGrayScale" in tt,
            get: tt => tt.useAmbientInGrayScale,
            set: (tt, jt) => {
              tt.useAmbientInGrayScale = jt
            }
          },
          metadata: jt
        }, Oq, Sq), (0, vt.i)(tt, null, nb, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAutoMicroSurfaceFromReflectivityMap" in tt,
            get: tt => tt.useAutoMicroSurfaceFromReflectivityMap,
            set: (tt, jt) => {
              tt.useAutoMicroSurfaceFromReflectivityMap = jt
            }
          },
          metadata: jt
        }, Mq, Hq), (0, vt.i)(tt, null, ob, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: tt => "usePhysicalLightFalloff" in tt,
            get: tt => tt.usePhysicalLightFalloff
          },
          metadata: jt
        }, null, Pb), (0, vt.i)(tt, null, rb, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: tt => "useGLTFLightFalloff" in tt,
            get: tt => tt.useGLTFLightFalloff
          },
          metadata: jt
        }, null, Pb), (0, vt.i)(tt, null, ib, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRadianceOverAlpha" in tt,
            get: tt => tt.useRadianceOverAlpha,
            set: (tt, jt) => {
              tt.useRadianceOverAlpha = jt
            }
          },
          metadata: jt
        }, cq, sq), (0, vt.i)(tt, null, Rb, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "useObjectSpaceNormalMap" in tt,
            get: tt => tt.useObjectSpaceNormalMap,
            set: (tt, jt) => {
              tt.useObjectSpaceNormalMap = jt
            }
          },
          metadata: jt
        }, mq, eq), (0, vt.i)(tt, null, zb, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: tt => "useParallax" in tt,
            get: tt => tt.useParallax,
            set: (tt, jt) => {
              tt.useParallax = jt
            }
          },
          metadata: jt
        }, Uq, Gq), (0, vt.i)(tt, null, lb, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: tt => "useParallaxOcclusion" in tt,
            get: tt => tt.useParallaxOcclusion,
            set: (tt, jt) => {
              tt.useParallaxOcclusion = jt
            }
          },
          metadata: jt
        }, xq, hq), (0, vt.i)(tt, null, Bb, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: tt => "parallaxScaleBias" in tt,
            get: tt => tt.parallaxScaleBias,
            set: (tt, jt) => {
              tt.parallaxScaleBias = jt
            }
          },
          metadata: jt
        }, Zq, Pq), (0, vt.i)(tt, null, Yb, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: tt => "disableLighting" in tt,
            get: tt => tt.disableLighting,
            set: (tt, jt) => {
              tt.disableLighting = jt
            }
          },
          metadata: jt
        }, uq, gq), (0, vt.i)(tt, null, Nb, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceIrradianceInFragment" in tt,
            get: tt => tt.forceIrradianceInFragment,
            set: (tt, jt) => {
              tt.forceIrradianceInFragment = jt
            }
          },
          metadata: jt
        }, Xq, Eq), (0, vt.i)(tt, null, vb, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: tt => "maxSimultaneousLights" in tt,
            get: tt => tt.maxSimultaneousLights,
            set: (tt, jt) => {
              tt.maxSimultaneousLights = jt
            }
          },
          metadata: jt
        }, Fq, yq), (0, vt.i)(tt, null, Ob, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertNormalMapX" in tt,
            get: tt => tt.invertNormalMapX,
            set: (tt, jt) => {
              tt.invertNormalMapX = jt
            }
          },
          metadata: jt
        }, Lq, kq), (0, vt.i)(tt, null, Sb, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: tt => "invertNormalMapY" in tt,
            get: tt => tt.invertNormalMapY,
            set: (tt, jt) => {
              tt.invertNormalMapY = jt
            }
          },
          metadata: jt
        }, fq, wq), (0, vt.i)(tt, null, Mb, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: tt => "twoSidedLighting" in tt,
            get: tt => tt.twoSidedLighting,
            set: (tt, jt) => {
              tt.twoSidedLighting = jt
            }
          },
          metadata: jt
        }, Aq, tK), (0, vt.i)(tt, null, Hb, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: tt => "useAlphaFresnel" in tt,
            get: tt => tt.useAlphaFresnel,
            set: (tt, jt) => {
              tt.useAlphaFresnel = jt
            }
          },
          metadata: jt
        }, jK, bK), (0, vt.i)(tt, null, cb, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: tt => "useLinearAlphaFresnel" in tt,
            get: tt => tt.useLinearAlphaFresnel,
            set: (tt, jt) => {
              tt.useLinearAlphaFresnel = jt
            }
          },
          metadata: jt
        }, dK, qK), (0, vt.i)(tt, null, sb, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: tt => "environmentBRDFTexture" in tt,
            get: tt => tt.environmentBRDFTexture,
            set: (tt, jt) => {
              tt.environmentBRDFTexture = jt
            }
          },
          metadata: jt
        }, KK, WK), (0, vt.i)(tt, null, mb, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: tt => "forceNormalForward" in tt,
            get: tt => tt.forceNormalForward,
            set: (tt, jt) => {
              tt.forceNormalForward = jt
            }
          },
          metadata: jt
        }, DK, aK), (0, vt.i)(tt, null, eb, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: tt => "enableSpecularAntiAliasing" in tt,
            get: tt => tt.enableSpecularAntiAliasing,
            set: (tt, jt) => {
              tt.enableSpecularAntiAliasing = jt
            }
          },
          metadata: jt
        }, QK, CK), (0, vt.i)(tt, null, Ub, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: tt => "useHorizonOcclusion" in tt,
            get: tt => tt.useHorizonOcclusion,
            set: (tt, jt) => {
              tt.useHorizonOcclusion = jt
            }
          },
          metadata: jt
        }, JK, VK), (0, vt.i)(tt, null, Gb, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: tt => "useRadianceOcclusion" in tt,
            get: tt => tt.useRadianceOcclusion,
            set: (tt, jt) => {
              tt.useRadianceOcclusion = jt
            }
          },
          metadata: jt
        }, pK, IK), (0, vt.i)(tt, null, xb, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: tt => "unlit" in tt,
            get: tt => tt.unlit,
            set: (tt, jt) => {
              tt.unlit = jt
            }
          },
          metadata: jt
        }, TK, nK), (0, vt.i)(tt, null, hb, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: tt => "applyDecalMapAfterDetailMap" in tt,
            get: tt => tt.applyDecalMapAfterDetailMap,
            set: (tt, jt) => {
              tt.applyDecalMapAfterDetailMap = jt
            }
          },
          metadata: jt
        }, oK, rK), jt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jt
        })
      })(), tt.PBRMATERIAL_OPAQUE = Bj.PBRMATERIAL_OPAQUE, tt.PBRMATERIAL_ALPHATEST = Bj.PBRMATERIAL_ALPHATEST, tt.PBRMATERIAL_ALPHABLEND = Bj.PBRMATERIAL_ALPHABLEND, tt.PBRMATERIAL_ALPHATESTANDBLEND = Bj.PBRMATERIAL_ALPHATESTANDBLEND, tt.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = Bj.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, tt
    })();
    const hq = "KHR_materials_diffuse_transmission";

    function Zq(tt, jt) {
      const bt = jt.subSurface;
      let dt = null;
      return bt.translucencyIntensityTexture ? dt = bt.translucencyIntensityTexture : bt.thicknessTexture && bt.useMaskFromThicknessTexture && (dt = bt.thicknessTexture), dt && !bt.useGltfStyleTextures ? (St.d.Warn(`${tt}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${jt.name}`, 1), null) : dt
    }
    class Pq {
      constructor(tt) {
        this.name = hq, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof xq && this._isExtensionEnabled(bt)) {
          const jt = Zq(tt, bt);
          return jt && dt.push(jt), bt.subSurface.translucencyColorTexture && dt.push(bt.subSurface.translucencyColorTexture), dt
        }
        return dt
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const jt = tt.subSurface;
        return !!jt.isTranslucencyEnabled && (!tt.unlit && !jt.useAlbedoToTintTranslucency && jt.useGltfStyleTextures && 1 === jt.volumeIndexOfRefraction && 0 === jt.minimumThickness && 0 === jt.maximumThickness)
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((dt => {
          if (bt instanceof xq && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0;
            const dt = bt.subSurface,
              qt = Zq(tt, bt),
              Kt = 0 == dt.translucencyIntensity ? void 0 : dt.translucencyIntensity,
              Wt = this._exporter._materialExporter.getTextureInfo(qt) ?? void 0,
              Dt = !dt.translucencyColor || dt.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : dt.translucencyColor.RKt(),
              Qt = this._exporter._materialExporter.getTextureInfo(dt.translucencyColorTexture) ?? void 0,
              Ct = {
                diffuseTransmissionFactor: Kt,
                diffuseTransmissionTexture: Wt,
                diffuseTransmissionColorFactor: Dt,
                diffuseTransmissionColorTexture: Qt
              };
            (Wt || Qt) && this._exporter._materialNeedsUVsSet.add(bt), jt.extensions = jt.extensions || {}, jt.extensions[hq] = Ct
          }
          dt(jt)
        }))
      }
    }
    let uq = !1;

    function gq() {
      uq || (uq = !0, Gd.RegisterExtension(hq, (tt => new Pq(tt))))
    }
    gq();
    const Xq = "KHR_materials_dispersion";
    class Eq {
      constructor() {
        this.name = Xq, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const jt = tt.subSurface;
        return !(!jt.isRefractionEnabled && !jt.isDispersionEnabled)
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          if (bt instanceof xq && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0;
            const tt = {
              dispersion: bt.subSurface.dispersion
            };
            jt.extensions = jt.extensions || {}, jt.extensions[Xq] = tt
          }
          tt(jt)
        }))
      }
    }
    let Fq = !1;

    function yq() {
      Fq || (Fq = !0, Gd.RegisterExtension(Xq, (() => new Eq)))
    }
    yq();
    const Lq = "KHR_materials_emissive_strength";
    class kq {
      constructor() {
        this.name = Lq, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(tt, jt, bt) {
        return await new Promise((tt => {
          if (!(bt instanceof xq)) return tt(jt);
          const dt = bt.emissiveColor.scale(bt.emissiveIntensity),
            qt = Math.max(...dt.RKt());
          if (qt > 1) {
            jt.emissiveFactor = dt.scale(1 / qt).RKt(), this._wasUsed = !0;
            const tt = {
              emissiveStrength: qt
            };
            jt.extensions || (jt.extensions = {}), jt.extensions[Lq] = tt
          } else jt.emissiveFactor = dt.RKt();
          return tt(jt)
        }))
      }
    }
    let fq = !1;

    function wq() {
      fq || (fq = !0, Gd.RegisterExtension(Lq, (() => new kq)))
    }
    wq();
    const Aq = "KHR_materials_ior";
    class tK {
      constructor() {
        this.name = Aq, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(tt) {
        return !tt.unlit && (tt instanceof Aj ? 1.5 != tt.specularIor : tt instanceof xq && (void 0 != tt.indexOfRefraction && 1.5 != tt.indexOfRefraction))
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          if (bt instanceof xq && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0;
            const tt = {
              ior: bt.indexOfRefraction
            };
            jt.extensions = jt.extensions || {}, jt.extensions[Aq] = tt
          } else if (bt instanceof Aj && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0;
            const tt = {
              ior: bt.specularIor
            };
            jt.extensions = jt.extensions || {}, jt.extensions[Aq] = tt
          }
          tt(jt)
        }))
      }
    }
    let jK = !1;

    function bK() {
      jK || (jK = !0, Gd.RegisterExtension(Aq, (() => new tK)))
    }
    bK();
    const dK = "KHR_materials_iridescence";
    class qK {
      constructor(tt) {
        this.name = dK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof Bj) {
          if (bt.iridescence.isEnabled) return bt.iridescence.texture && dt.push(bt.iridescence.texture), bt.iridescence.thicknessTexture && bt.iridescence.thicknessTexture !== bt.iridescence.texture && dt.push(bt.iridescence.thicknessTexture), dt
        } else if (bt instanceof Aj && bt.thinFilmWeight > 0) return bt.thinFilmWeightTexture && dt.push(bt.thinFilmWeightTexture), bt.thinFilmThicknessTexture && bt.thinFilmThicknessTexture !== bt.thinFilmWeightTexture && dt.push(bt.thinFilmThicknessTexture), dt;
        return []
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          if (bt instanceof Bj) {
            if (!bt.iridescence.isEnabled) return void tt(jt);
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            const dt = this._exporter._materialExporter.getTextureInfo(bt.iridescence.texture),
              qt = this._exporter._materialExporter.getTextureInfo(bt.iridescence.thicknessTexture),
              Kt = {
                iridescenceFactor: bt.iridescence.intensity,
                iridescenceIor: bt.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: bt.iridescence.minimumThickness,
                iridescenceThicknessMaximum: bt.iridescence.maximumThickness,
                iridescenceTexture: dt ?? void 0,
                iridescenceThicknessTexture: qt ?? void 0
              };
            null === Kt.iridescenceTexture && null === Kt.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[dK] = Kt
          } else if (bt instanceof Aj) {
            if (bt.thinFilmWeight <= 0) return void tt(jt);
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            const dt = this._exporter._materialExporter.getTextureInfo(bt.thinFilmWeightTexture),
              qt = this._exporter._materialExporter.getTextureInfo(bt.thinFilmThicknessTexture),
              Kt = {
                iridescenceFactor: bt.thinFilmWeight,
                iridescenceIor: bt.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * bt.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * bt.thinFilmThickness,
                iridescenceTexture: dt ?? void 0,
                iridescenceThicknessTexture: qt ?? void 0
              };
            null === Kt.iridescenceTexture && null === Kt.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[dK] = Kt
          }
          tt(jt)
        }))
      }
    }
    let KK = !1;

    function WK() {
      KK || (KK = !0, Gd.RegisterExtension(dK, (tt => new qK(tt))))
    }
    WK();
    const DK = "KHR_materials_sheen";
    class aK {
      constructor(tt) {
        this.name = DK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        return bt instanceof xq && bt.sheen.isEnabled && bt.sheen.texture ? [bt.sheen.texture] : []
      }
      async postExportMaterialAsync(tt, jt, bt) {
        return await new Promise((tt => {
          if (bt instanceof xq) {
            if (!bt.sheen.isEnabled) return void tt(jt);
            this._wasUsed = !0, null == jt.extensions && (jt.extensions = {});
            const dt = {
              sheenColorFactor: bt.sheen.color.RKt(),
              sheenRoughnessFactor: bt.sheen.roughness ?? 0
            };
            null === dt.sheenColorTexture && null === dt.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(bt), bt.sheen.texture && (dt.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(bt.sheen.texture) ?? void 0), bt.sheen.textureRoughness && !bt.sheen.useRoughnessFromMainTexture ? dt.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(bt.sheen.textureRoughness) ?? void 0 : bt.sheen.texture && bt.sheen.useRoughnessFromMainTexture && (dt.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(bt.sheen.texture) ?? void 0), jt.extensions[DK] = dt
          }
          tt(jt)
        }))
      }
    }
    let QK = !1;

    function CK() {
      QK || (QK = !0, Gd.RegisterExtension(DK, (tt => new aK(tt))))
    }
    CK();
    const JK = "KHR_materials_fuzz";

    function VK(tt, jt) {
      const bt = new Ht.g(jt.name, jt.Hx());
      return bt._texture = tt, bt.coordinatesIndex = jt.coordinatesIndex, jt instanceof Ht.g && (bt.uOffset = jt.uOffset, bt.vOffset = jt.vOffset, bt.uScale = jt.uScale, bt.vScale = jt.vScale, bt.wAng = jt.wAng), bt.wrapU = jt.wrapU, bt.wrapV = jt.wrapV, bt
    }
    class pK {
      constructor(tt) {
        this.name = JK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = tt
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
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        if (bt instanceof Aj) {
          const tt = [];
          if (bt.fuzzWeight > 0) {
            bt.fuzzWeightTexture && tt.push(bt.fuzzWeightTexture);
            let jt = !1;
            if (bt.fuzzRoughnessTexture && (bt._useFuzzRoughnessFromTextureAlpha ? tt.push(bt.fuzzRoughnessTexture) : jt = !0), bt.fuzzColorTexture && !jt && tt.push(bt.fuzzColorTexture), jt) {
              const jt = function(tt) {
                const jt = tt.fuzzColorTexture,
                  bt = jt && jt.getInternalTexture() ? jt.getInternalTexture().uniqueId : "NoFuzzColor",
                  dt = tt.fuzzRoughnessTexture;
                return `FuzzColor_${bt}_FuzzRoughness_${dt&&dt.getInternalTexture()?dt.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(bt);
              if (!this._cachedInternalTexturesMap[jt]) {
                const tt = await async function(tt) {
                  const jt = tt.Hx(),
                    bt = tt.fuzzColorTexture,
                    dt = tt.fuzzRoughnessTexture;
                  return bt || dt ? (await Db("FuzzTexture", Cb(bt ? ab(bt, 0) : Qb(1), bt ? ab(bt, 1) : Qb(1), bt ? ab(bt, 2) : Qb(1), dt ? ab(dt, tt._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : Qb(1)), jt)).getInternalTexture() : null
                }(bt);
                tt && (this._cachedInternalTexturesMap[jt] = tt)
              }
              this._cachedInternalTexturesMap[jt] && (bt.fuzzColorTexture && (this._mergedTexturesMap[bt.fuzzColorTexture.uniqueId] = VK(this._cachedInternalTexturesMap[jt], bt.fuzzColorTexture), tt.push(this._mergedTexturesMap[bt.fuzzColorTexture.uniqueId])), bt.fuzzRoughnessTexture && (this._mergedTexturesMap[bt.fuzzRoughnessTexture.uniqueId] = VK(this._cachedInternalTexturesMap[jt], bt.fuzzRoughnessTexture), tt.push(this._mergedTexturesMap[bt.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return tt
        }
        return []
      }
      async postExportMaterialAsync(tt, jt, bt) {
        return await new Promise((tt => {
          if (bt instanceof Aj) {
            if (0 == bt.fuzzWeight) return void tt(jt);
            this._wasUsed = !0, null == jt.extensions && (jt.extensions = {});
            const dt = {
              fuzzFactor: bt.fuzzWeight,
              fuzzColorFactor: bt.fuzzColor.RKt(),
              fuzzRoughnessFactor: bt.fuzzRoughness
            };
            let qt, Kt;
            bt.fuzzWeightTexture && (dt.fuzzTexture = this._exporter._materialExporter.getTextureInfo(bt.fuzzWeightTexture) ?? void 0), bt.fuzzColorTexture && (qt = this._mergedTexturesMap[bt.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[bt.fuzzColorTexture.uniqueId] : bt.fuzzColorTexture, dt.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(qt) ?? void 0), bt.fuzzRoughnessTexture && (Kt = this._mergedTexturesMap[bt.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[bt.fuzzRoughnessTexture.uniqueId] : bt.fuzzRoughnessTexture, dt.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Kt) ?? void 0), null === dt.fuzzColorTexture && null === dt.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[JK] = dt
          }
          tt(jt)
        }))
      }
    }
    let IK = !1;

    function TK() {
      IK || (IK = !0, Gd.RegisterExtension(JK, (tt => new pK(tt))))
    }
    TK();
    const nK = "KHR_materials_specular";
    class oK {
      constructor(tt) {
        this.name = nK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        return bt instanceof xq && this._isExtensionEnabled(bt) ? (bt.metallicReflectanceTexture && dt.push(bt.metallicReflectanceTexture), bt.reflectanceTexture && dt.push(bt.reflectanceTexture), dt) : dt
      }
      _isExtensionEnabled(tt) {
        return !tt.unlit && (void 0 != tt.metallicF0Factor && 1 != tt.metallicF0Factor || void 0 != tt.metallicReflectanceColor && !tt.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(tt))
      }
      _hasTexturesExtension(tt) {
        return null != tt.metallicReflectanceTexture || null != tt.reflectanceTexture
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          var dt;
          if (bt instanceof xq && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0, jt.extensions = jt.extensions || {};
            const tt = this._exporter._materialExporter.getTextureInfo(bt.metallicReflectanceTexture) ?? void 0,
              dt = this._exporter._materialExporter.getTextureInfo(bt.reflectanceTexture) ?? void 0,
              qt = {
                specularFactor: 1 == bt.metallicF0Factor ? void 0 : bt.metallicF0Factor,
                specularTexture: tt,
                specularColorFactor: bt.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : bt.metallicReflectanceColor.RKt(),
                specularColorTexture: dt
              };
            this._hasTexturesExtension(bt) && this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[nK] = qt
          } else if (bt instanceof Aj) {
            jt.extensions = jt.extensions || {};
            const qt = this._exporter._materialExporter.getTextureInfo(bt.specularWeightTexture) ?? void 0,
              Kt = this._exporter._materialExporter.getTextureInfo(bt.specularColorTexture) ?? void 0,
              Wt = 1 == bt.specularWeight ? void 0 : bt.specularWeight,
              Dt = bt.specularColor.equalsFloats(1, 1, 1) ? void 0 : bt.specularColor.RKt();
            if (!Kt && !qt && void 0 === Wt && void 0 === Dt) return tt(jt);
            this._wasUsed = !0;
            const Qt = {
                specularEdgeColorEnabled: !0
              },
              Ct = {
                specularFactor: Wt,
                specularTexture: qt,
                specularColorFactor: Dt,
                specularColorTexture: Kt,
                extensions: {}
              };
            Ct.extensions.EXT_materials_specular_edge_color = Qt, (dt = this._exporter._glTF).extensionsUsed || (dt.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (qt || Kt) && this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[nK] = Ct
          }
          tt(jt)
        }))
      }
    }
    let rK = !1;

    function iK() {
      rK || (rK = !0, Gd.RegisterExtension(nK, (tt => new oK(tt))))
    }
    iK();
    const RK = "KHR_materials_transmission";
    class zK {
      constructor(tt) {
        this.name = RK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof xq) {
          if (this._isExtensionEnabled(bt)) return bt.subSurface.refractionIntensityTexture && bt.subSurface.useGltfStyleTextures && dt.push(bt.subSurface.refractionIntensityTexture), dt
        } else bt instanceof Aj && (bt.transmissionWeight > 0 && bt.transmissionWeightTexture && (dt.push(bt.transmissionWeightTexture), bt.transmissionColorTexture && dt.push(bt.transmissionColorTexture)), bt.subsurfaceWeight > 0 && bt.subsurfaceWeightTexture && dt.push(bt.subsurfaceWeightTexture));
        return dt
      }
      _isExtensionEnabled(tt) {
        if (tt instanceof Aj && !tt.unlit) return tt.transmissionWeight > 0 || tt.subsurfaceWeight > 0;
        if (tt instanceof xq && !tt.unlit) {
          const jt = tt.subSurface;
          return jt.isRefractionEnabled && void 0 != jt.refractionIntensity && 0 != jt.refractionIntensity || null != jt.refractionIntensityTexture && jt.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(tt, jt, bt) {
        if (!this._isExtensionEnabled(bt)) return jt;
        if (bt instanceof xq) {
          this._wasUsed = !0;
          const dt = bt.subSurface,
            qt = {
              transmissionFactor: 0 === dt.refractionIntensity ? void 0 : dt.refractionIntensity
            };
          if (dt.refractionIntensityTexture)
            if (dt.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(bt);
              const tt = this._exporter._materialExporter.getTextureInfo(dt.refractionIntensityTexture);
              tt && (qt.transmissionTexture = tt)
            } else St.d.Warn(`${tt}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          jt.extensions || (jt.extensions = {}), jt.extensions[RK] = qt
        } else if (bt instanceof Aj) {
          this._wasUsed = !0;
          const tt = {
            transmissionFactor: (1 - bt.transmissionWeight) * bt.subsurfaceWeight + bt.transmissionWeight
          };
          if (bt.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(bt);
            const jt = this._exporter._materialExporter.getTextureInfo(bt.transmissionWeightTexture);
            jt && (tt.transmissionTexture = jt)
          } else if (bt.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(bt);
            const jt = this._exporter._materialExporter.getTextureInfo(bt.subsurfaceWeightTexture);
            jt && (tt.transmissionTexture = jt)
          }
          if (0 == bt.transmissionDepth && (!bt.transmissionColor.equals(Ft.b.White()) || bt.transmissionColorTexture) && jt.pbrMetallicRoughness && (jt.pbrMetallicRoughness.baseColorFactor || (jt.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), jt.pbrMetallicRoughness.baseColorFactor[0] *= bt.transmissionColor.r, jt.pbrMetallicRoughness.baseColorFactor[1] *= bt.transmissionColor.g, jt.pbrMetallicRoughness.baseColorFactor[2] *= bt.transmissionColor.b, bt.transmissionColorTexture && !jt.pbrMetallicRoughness.baseColorTexture)) {
            const tt = this._exporter._materialExporter.getTextureInfo(bt.transmissionColorTexture);
            tt && (jt.pbrMetallicRoughness.baseColorTexture = tt, this._exporter._materialNeedsUVsSet.add(bt))
          }
          jt.extensions || (jt.extensions = {}), jt.extensions[RK] = tt
        }
        return jt
      }
    }
    let lK = !1;

    function BK() {
      lK || (lK = !0, Gd.RegisterExtension(RK, (tt => new zK(tt))))
    }
    BK();
    var YK = bt(42078);
    const NK = "KHR_materials_unlit";
    class vK {
      constructor() {
        this.name = NK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          let dt = !1;
          bt instanceof xq ? dt = bt.unlit : bt instanceof YK.h && (dt = bt.disableLighting), dt && (this._wasUsed = !0, null == jt.extensions && (jt.extensions = {}), jt.extensions[NK] = {}), tt(jt)
        }))
      }
    }
    let OK = !1;

    function SK() {
      OK || (OK = !0, Gd.RegisterExtension(NK, (() => new vK)))
    }
    SK();
    const MK = "KHR_materials_volume";
    class HK {
      constructor(tt) {
        this.name = MK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof xq) {
          if (this._isExtensionEnabled(bt)) return bt.subSurface.thicknessTexture && dt.push(bt.subSurface.thicknessTexture), dt
        } else bt instanceof Aj && (bt.transmissionWeight > 0 || bt.subsurfaceWeight > 0) && bt.geometryThicknessTexture && dt.push(bt.geometryThicknessTexture);
        return dt
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const jt = tt.subSurface;
        return !(!jt.isRefractionEnabled && !jt.isTranslucencyEnabled) && (void 0 != jt.maximumThickness && 0 != jt.maximumThickness || void 0 != jt.tintColorAtDistance && jt.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != jt.tintColor && jt.tintColor != Ft.b.White() || this._hasTexturesExtension(tt))
      }
      _hasTexturesExtension(tt) {
        return null != tt.subSurface.thicknessTexture
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          if (bt instanceof xq && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0;
            const tt = bt.subSurface,
              dt = {
                thicknessFactor: 0 == tt.maximumThickness ? void 0 : tt.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(tt.thicknessTexture) ?? void 0,
                attenuationDistance: tt.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : tt.tintColorAtDistance,
                attenuationColor: tt.tintColor.equalsFloats(1, 1, 1) ? void 0 : tt.tintColor.RKt()
              };
            this._hasTexturesExtension(bt) && this._exporter._materialNeedsUVsSet.add(bt), jt.extensions = jt.extensions || {}, jt.extensions[MK] = dt
          } else if (bt instanceof Aj) {
            const tt = bt.transmissionWeight > 0 && !bt.geometryThinWalled,
              dt = bt.subsurfaceWeight > 0 && !bt.geometryThinWalled;
            if (tt || dt) {
              this._wasUsed = !0;
              const qt = bt.geometryThickness,
                Kt = this._exporter._materialExporter.getTextureInfo(bt.geometryThicknessTexture) ?? void 0;
              let Wt;
              Kt && this._exporter._materialNeedsUVsSet.add(bt);
              const Dt = Ft.b.White().RKt();
              if (tt && bt.transmissionDepth > 0) {
                const tt = 1 / bt.transmissionDepth;
                let jt = new ht.o(-Math.log(bt.transmissionColor.r) * tt, -Math.log(bt.transmissionColor.g) * tt, -Math.log(bt.transmissionColor.b) * tt);
                const dt = new ht.o(bt.transmissionScatter.r * tt, bt.transmissionScatter.g * tt, bt.transmissionScatter.b * tt),
                  qt = jt.subtract(dt),
                  Kt = Math.min(qt.x, qt.y, qt.z);
                Kt < 0 && (qt.x = qt.x - Kt, qt.y = qt.y - Kt, qt.z = qt.z - Kt), jt = qt.add(dt);
                Wt = 1 / Math.max(jt.x, jt.y, jt.z), Dt[0] = Math.exp(-jt.x * Wt), Dt[1] = Math.exp(-jt.y * Wt), Dt[2] = Math.exp(-jt.z * Wt)
              } else Wt = Number.MAX_VALUE, Dt[0] = 1, Dt[1] = 1, Dt[2] = 1;
              let Qt = 1;
              const Ct = Ft.b.White().RKt();
              if (dt) {
                const tt = bt.subsurfaceRadius,
                  jt = bt.subsurfaceRadiusScale,
                  dt = new ht.o(jt.r, jt.g, jt.b).multiplyByFloats(tt, tt, tt),
                  qt = new ht.o(1 / Math.max(dt.x, 1e-6), 1 / Math.max(dt.y, 1e-6), 1 / Math.max(dt.z, 1e-6));
                Qt = 1 / Math.max(qt.x, qt.y, qt.z), Ct[0] = Math.exp(-qt.x * Qt), Ct[1] = Math.exp(-qt.y * Qt), Ct[2] = Math.exp(-qt.z * Qt)
              }
              const Jt = (1 - bt.transmissionWeight) * bt.subsurfaceWeight,
                Vt = Jt + bt.transmissionWeight,
                pt = 1 / Math.max(Vt, 1e-6),
                It = bt.transmissionWeight * pt,
                Tt = Jt * pt,
                nt = Dt.map(((tt, jt) => tt * It + Ct[jt] * Tt)),
                ot = {
                  thicknessFactor: qt,
                  thicknessTexture: Kt,
                  attenuationDistance: Wt * It + Qt * Tt,
                  attenuationColor: nt
                };
              jt.extensions = jt.extensions || {}, jt.extensions[MK] = ot
            }
          }
          tt(jt)
        }))
      }
    }
    let cK = !1;

    function sK() {
      cK || (cK = !0, Gd.RegisterExtension(MK, (tt => new HK(tt))))
    }
    sK();
    const mK = "KHR_materials_volume_scatter";
    class eK {
      constructor(tt) {
        this.name = mK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        return bt instanceof Aj && (bt.transmissionWeight > 0 && bt.transmissionScatterTexture && dt.push(bt.transmissionScatterTexture), bt.subsurfaceWeight > 0 && bt.subsurfaceColorTexture && dt.push(bt.subsurfaceColorTexture)), dt
      }
      _isExtensionEnabled(tt) {
        if (tt.unlit) return !1;
        const jt = tt.transmissionWeight > 0 && !tt.geometryThinWalled && tt.transmissionDepth > 0 && !tt.transmissionScatter.equals(Ft.b.Black()),
          bt = tt.subsurfaceWeight > 0 && !tt.geometryThinWalled;
        return !(!jt && !bt)
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          if (bt instanceof Aj && this._isExtensionEnabled(bt)) {
            this._wasUsed = !0;
            let tt = ht.o.Zero(),
              dt = 0;
            if (bt.transmissionWeight > 0) {
              tt = function(tt) {
                const jt = new ht.o(Math.sqrt(1 - tt.x), Math.sqrt(1 - tt.y), Math.sqrt(1 - tt.z)),
                  bt = new ht.o(1, 1, 1),
                  dt = bt.subtract(jt),
                  qt = bt.subtract(new ht.o(.139, .139, .139).multiplyInPlace(jt)),
                  Kt = bt.add(new ht.o(1.17, 1.17, 1.17).multiplyInPlace(jt));
                return dt.multiplyInPlace(qt).divideInPlace(Kt)
              }(new ht.o(bt.transmissionScatter.r, bt.transmissionScatter.g, bt.transmissionScatter.b)), dt = bt.transmissionScatterAnisotropy
            }
            const qt = ht.o.Zero();
            let Kt = 0;
            bt.subsurfaceWeight > 0 && (qt.set(bt.subsurfaceColor.r, bt.subsurfaceColor.g, bt.subsurfaceColor.b), Kt = bt.subsurfaceScatterAnisotropy);
            const Wt = (1 - bt.transmissionWeight) * bt.subsurfaceWeight,
              Dt = Wt + bt.transmissionWeight,
              Qt = 1 / Math.max(Dt, 1e-6),
              Ct = bt.transmissionWeight * Qt,
              Jt = Wt * Qt,
              Vt = {
                multiscatterColorFactor: tt.multiplyByFloats(Ct, Ct, Ct).addInPlace(qt.multiplyByFloats(Jt, Jt, Jt)).RKt(),
                scatterAnisotropy: dt * Ct + Kt * Jt
              };
            if (bt.subsurfaceWeight > 0 && bt.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(bt);
              const tt = this._exporter._materialExporter.getTextureInfo(bt.subsurfaceColorTexture);
              tt && (Vt.multiscatterColorTexture = tt)
            } else if (bt.transmissionWeight > 0 && bt.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(bt);
              const tt = this._exporter._materialExporter.getTextureInfo(bt.transmissionScatterTexture);
              tt && (Vt.multiscatterColorTexture = tt)
            }
            jt.extensions = jt.extensions || {}, jt.extensions[mK] = Vt
          }
          tt(jt)
        }))
      }
    }
    let UK = !1;

    function GK() {
      UK || (UK = !0, Gd.RegisterExtension(mK, (tt => new eK(tt)), 101))
    }
    GK();
    const xK = "KHR_materials_diffuse_roughness";
    class hK {
      constructor(tt) {
        this.name = xK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(tt, jt, bt) {
        const dt = [];
        if (bt instanceof Bj) {
          if (bt._baseDiffuseRoughness) return bt._baseDiffuseRoughnessTexture && dt.push(bt._baseDiffuseRoughnessTexture), dt
        } else if (bt instanceof Aj && bt.baseDiffuseRoughness) return bt.baseDiffuseRoughnessTexture && dt.push(bt.baseDiffuseRoughnessTexture), dt;
        return []
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          let dt = null,
            qt = null;
          if (bt instanceof Bj ? (dt = bt._baseDiffuseRoughness, qt = bt._baseDiffuseRoughnessTexture) : bt instanceof Aj && (dt = bt.baseDiffuseRoughness, qt = bt.baseDiffuseRoughnessTexture), !dt) return void tt(jt);
          this._wasUsed = !0, jt.extensions = jt.extensions || {};
          const Kt = {
            diffuseRoughnessFactor: dt,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(qt) ?? void 0
          };
          null !== Kt.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(bt), jt.extensions[xK] = Kt, tt(jt)
        }))
      }
    }
    let ZK = !1;

    function PK() {
      ZK || (ZK = !0, Gd.RegisterExtension(xK, (tt => new hK(tt))))
    }
    PK();
    const uK = "KHR_materials_openpbr";
    class gK {
      constructor() {
        this.name = uK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(tt, jt, bt) {
        return new Promise((tt => {
          bt instanceof Aj && (this._wasUsed = !0, jt.extensions = jt.extensions || {}, jt.extensions[uK] = {}), tt(jt)
        }))
      }
    }
    let XK = !1;

    function EK() {
      XK || (XK = !0, Gd.RegisterExtension(uK, (() => new gK)))
    }
    EK();
    const FK = "KHR_texture_transform";
    class yK {
      constructor() {
        this.name = FK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(tt, jt, bt) {
        if (bt.Hx() || Nj.e.Warn(`${tt}: "scene" is not defined for Babylon texture ${bt.name}!`), (0 !== bt.uAng || 0 !== bt.vAng) && (Nj.e.Warn(`${tt}: Texture ${bt.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== bt.uRotationCenter || 0 !== bt.vRotationCenter)) return;
        const dt = {};
        let qt = !1;
        if (0 === bt.uOffset && 0 === bt.vOffset || (dt.offset = [bt.uOffset, bt.vOffset], qt = !0), 1 === bt.uScale && 1 === bt.vScale || (dt.scale = [bt.uScale, bt.vScale], qt = !0), 0 !== bt.wAng) {
          if (0 !== bt.uRotationCenter || 0 !== bt.vRotationCenter) {
            if (bt.homogeneousRotationInUVTransform && bt.uScale !== bt.vScale) return void Nj.e.Warn(`${tt}: Texture ${bt.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${FK}.`);
            Nj.e.Warn(`${tt}: Texture ${bt.name} with non-origin rotation center will be exported using an adjusted offset with ${FK}.`), dt.offset = function(tt) {
              const {
                uOffset: jt,
                vOffset: bt,
                uRotationCenter: dt,
                vRotationCenter: qt,
                uScale: Kt,
                vScale: Wt,
                wAng: Dt
              } = tt, Qt = Math.cos(Dt), Ct = Math.sin(Dt), Jt = dt * Kt, Vt = qt * Wt;
              return [jt + (Jt * (1 - Qt) + Vt * Ct), bt + (Vt * (1 - Qt) - Jt * Ct)]
            }(bt)
          }
          dt.rotation = -bt.wAng, qt = !0
        }
        0 !== bt.coordinatesIndex && (dt.texCoord = bt.coordinatesIndex, qt = !0), qt && (this._wasUsed = !0, jt.extensions || (jt.extensions = {}), jt.extensions[FK] = dt)
      }
    }
    let LK = !1;

    function kK() {
      LK || (LK = !0, Gd.RegisterExtension(FK, (() => new yK)))
    }
    kK();
    var fK = bt(41846);
    const wK = "KHR_texture_basisu";
    class AK {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = wK, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      postExportTexture(tt, jt) {
        const bt = this._exporter._textures[jt.index],
          dt = bt.source;
        if (void 0 === dt) return;
        const qt = this._exporter._images[dt];
        "image/ktx2" === (qt.mimeType || (0, fK.h)(qt.uri)) && (bt.source = void 0, bt.extensions || (bt.extensions = {}), bt.extensions[wK] = {
          source: dt
        }, this._wasUsed = !0)
      }
    }
    let tW = !1;

    function jW() {
      tW || (tW = !0, Gd.RegisterExtension(wK, (tt => new AK(tt))))
    }
    jW();
    const bW = "EXT_texture_webp";
    class dW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = bW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      postExportTexture(tt, jt) {
        const bt = this._exporter._textures[jt.index],
          dt = bt.source;
        if (void 0 === dt) return;
        const qt = this._exporter._images[dt];
        "image/webp" === (qt.mimeType || (0, fK.h)(qt.uri)) && (bt.source = void 0, bt.extensions || (bt.extensions = {}), bt.extensions[bW] = {
          source: dt
        }, this._wasUsed = !0)
      }
    }
    let qW = !1;

    function KW() {
      qW || (qW = !0, Gd.RegisterExtension(bW, (tt => new dW(tt))))
    }
    KW();
    const WW = "EXT_texture_avif";
    class DW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(tt) {
        this.name = WW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
      }
      dispose() {}
      postExportTexture(tt, jt) {
        const bt = this._exporter._textures[jt.index],
          dt = bt.source;
        if (void 0 === dt) return;
        const qt = this._exporter._images[dt];
        "image/avif" === (qt.mimeType || (0, fK.h)(qt.uri)) && (bt.source = void 0, bt.extensions || (bt.extensions = {}), bt.extensions[WW] = {
          source: dt
        }, this._wasUsed = !0)
      }
    }
    let aW = !1;

    function QW() {
      aW || (aW = !0, Gd.RegisterExtension(WW, (tt => new DW(tt))))
    }
    QW();
    class CW {
      static CreateSTL(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Qt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const Ct = function(tt, jt, bt) {
            const qt = [3 * tt[bt], 3 * tt[bt + 1], 3 * tt[bt + 2]],
              Kt = [new dt.sI(jt[qt[0]], jt[qt[0] + 2], jt[qt[0] + 1]), new dt.sI(jt[qt[1]], jt[qt[1] + 2], jt[qt[1] + 1]), new dt.sI(jt[qt[2]], jt[qt[2] + 2], jt[qt[2] + 1])],
              Wt = Kt[0].subtract(Kt[1]),
              Dt = Kt[2].subtract(Kt[1]);
            return {
              v: Kt,
              n: dt.sI.Cross(Dt, Wt).normalize()
            }
          },
          Vt = function(tt, jt, bt, dt) {
            return jt = pt(tt, jt, bt.x, dt), jt = pt(tt, jt, bt.y, dt), pt(tt, jt, bt.z, dt)
          },
          pt = function(tt, jt, bt, dt) {
            return tt.setFloat32(jt, bt, dt), jt + 4
          },
          Tt = function(tt) {
            if (Dt) {
              let jt = tt;
              tt instanceof It.b && (jt = tt.VWt);
              const bt = jt.getVerticesData(Jt.g.PositionKind, !0, !0);
              if (!bt) return [];
              const qt = dt.sI.Zero();
              let Kt;
              for (Kt = 0; Kt < bt.length; Kt += 3) dt.sI.TransformCoordinatesFromFloatsToRef(bt[Kt], bt[Kt + 1], bt[Kt + 2], tt.computeWorldMatrix(!0), qt).toArray(bt, Kt);
              return bt
            }
            return tt.getVerticesData(Jt.g.PositionKind) || []
          };
        Dt && (Wt = !0);
        let nt = "",
          ot = 0,
          rt = 0;
        if (qt) {
          for (let bt = 0; bt < tt.length; bt++) {
            const jt = tt[bt].WWt();
            ot += jt ? jt.length / 3 : 0
          }
          const jt = new ArrayBuffer(84 + 50 * ot);
          nt = new DataView(jt), rt += 80, nt.setUint32(rt, ot, Kt), rt += 4
        } else Qt || (nt = "solid stlmesh\r\n");
        for (let dt = 0; dt < tt.length; dt++) {
          const jt = tt[dt];
          !qt && Qt && (nt += "solid " + jt.name + "\r\n"), !Wt && jt instanceof Jd.c && jt.bakeCurrentTransformIntoVertices();
          const bt = Tt(jt),
            Dt = jt.WWt() || [];
          for (let tt = 0; tt < Dt.length; tt += 3) {
            const jt = Ct(Dt, bt, tt);
            qt ? (rt = Vt(nt, rt, jt.n, Kt), rt = Vt(nt, rt, jt.v[0], Kt), rt = Vt(nt, rt, jt.v[1], Kt), rt = Vt(nt, rt, jt.v[2], Kt), rt += 2) : (nt += "\tfacet normal " + jt.n.x + " " + jt.n.y + " " + jt.n.z + "\r\n", nt += "\t\touter loop\r\n", nt += "\t\t\tvertex " + jt.v[0].x + " " + jt.v[0].y + " " + jt.v[0].z + "\r\n", nt += "\t\t\tvertex " + jt.v[1].x + " " + jt.v[1].y + " " + jt.v[1].z + "\r\n", nt += "\t\t\tvertex " + jt.v[2].x + " " + jt.v[2].y + " " + jt.v[2].z + "\r\n", nt += "\t\tendloop\r\n", nt += "\tendfacet\r\n")
          }!qt && Qt && (nt += "endsolid " + name + "\r\n")
        }
        if (qt || Qt || (nt += "endsolid stlmesh"), jt) {
          const tt = document.createElement("a"),
            jt = new Blob([nt], {
              type: "application/octet-stream"
            });
          tt.href = window.URL.createObjectURL(jt), tt.download = bt + ".stl", tt.click()
        }
        return nt
      }
    }

    function JW(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const qt = [];
      for (let Kt = 0; Kt < tt.length / bt; Kt++) {
        const Wt = tt[Kt * bt] * (dt ? -1 : 1),
          Dt = tt[Kt * bt + 1],
          Qt = tt[Kt * bt + 2];
        qt.push(`(${Wt.toPrecision(jt.precision)}, ${Dt.toPrecision(jt.precision)}, ${Qt.toPrecision(jt.precision)})`)
      }
      return qt.join(", ")
    }

    function VW(tt, jt) {
      const bt = [];
      for (let dt = 0; dt < tt.length / 2; dt++) {
        const qt = tt[2 * dt],
          Kt = tt[2 * dt + 1];
        bt.push(`(${qt.toPrecision(jt.precision)}, ${(1-Kt).toPrecision(jt.precision)})`)
      }
      return bt.join(", ")
    }

    function pW(tt, jt, bt, dt) {
      const qt = tt.getVerticesData(Jt.g.PositionKind),
        Kt = tt.getVerticesData(Jt.g.NormalKind);
      if (qt && Kt) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${bt}"\n\t\tint[] faceVertexCounts = [${function(tt){const jt=tt.WWt()?.length?tt.getTotalIndices():tt.getTotalVertices();return Array(jt/3).fill(3).join(", ")}(tt)}]\n\t\tint[] faceVertexIndices = [${function(tt){const jt=tt.WWt(),bt=jt?.length??tt.getTotalVertices(),dt=[];if(null!==jt)for(let qt=0;qt<bt;qt++)dt.push(jt[qt]);else for(let qt=0;qt<bt;qt++)dt.push(qt);return dt.join(", ")}(tt)}]\n\t\tnormal3f[] normals = [${JW(Kt,jt,void 0,dt)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${JW(qt,jt,void 0,dt)}]\n        ${function(tt,jt){let bt="";for(let qt=0;qt<4;qt++){const dt=qt>0?qt:"",Kt=tt.getVerticesData(Jt.g.UVKind+(dt?dt+1:""));Kt&&(bt+=`\n\t\ttexCoord2f[] primvars:st${dt} = [${VW(Kt,jt)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const dt=tt.getVerticesData(Jt.g.ColorKind);return dt&&(bt+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        JW(dt, jt, dt.length / tt.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),bt}(tt,jt)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function IW(tt, jt, bt, dt) {
      return `\n        def "Geometry"\n        {\n        ${pW(tt,jt,bt,dt)}\n        }\n        `
    }

    function TW(tt) {
      let jt = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return jt += tt, fflate.strToU8(jt)
    }

    function nW(tt) {
      const jt = tt.m;
      return `( ${oW(jt,0)}, ${oW(jt,4)}, ${oW(jt,8)}, ${oW(jt,12)} )`
    }

    function oW(tt, jt) {
      return `(${tt[jt+0]}, ${tt[jt+1]}, ${tt[jt+2]}, ${tt[jt+3]})`
    }

    function rW(tt, jt) {
      const bt = "Object_" + tt.uniqueId,
        dt = nW(jt);
      return `def Xform "${bt}" (\n\tprepend references = @./geometries/Geometry_${tt.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${dt}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${tt.material.uniqueId}>\n}\n\n`
    }

    function iW(tt) {
      switch (tt) {
        case Yt.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case Yt.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case Yt.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function RW(tt) {
      return `(${tt.x}, ${tt.y})`
    }

    function zW(tt) {
      return `(${tt.r}, ${tt.g}, ${tt.b})`
    }

    function lW(tt) {
      return "image/jpeg" === tt || "image/png" === tt
    }

    function BW(tt, jt, bt, qt, Kt, Wt) {
      const Dt = tt.getInternalTexture().uniqueId + "_" + tt.invertY,
        Ct = tt.mimeType || (0, Qt.e)(tt.getInternalTexture()?.url ?? ""),
        Jt = lW(Ct) ? Ct : "image/png",
        Vt = "image/jpeg" === Jt ? "jpg" : "png";
      Kt[Dt] = {
        texture: tt,
        mimeType: Jt,
        ext: Vt
      };
      const pt = tt.coordinatesIndex > 0 ? "st" + tt.coordinatesIndex : "st",
        It = new dt.Vector2(tt.uScale, tt.vScale),
        Tt = new dt.Vector2(tt.uOffset, tt.vOffset),
        nt = tt.wAng,
        ot = Math.sin(nt),
        rt = Math.cos(nt);
      return Tt.y = 1 - Tt.y - It.y, Tt.x += ot * It.x, Tt.y += (1 - rt) * It.y, `\n    def Shader "PrimvarReader_${bt}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${pt}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${bt}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${jt.uniqueId}/PrimvarReader_${bt}.outputs:result>\n        float inputs:rotation = ${(nt*(180/Math.PI)).toFixed(Wt.precision)}\n        float2 inputs:scale = ${RW(It)}\n        float2 inputs:translation = ${RW(Tt)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${tt.uniqueId}_${bt}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Dt}.${Vt}@\n        float2 inputs:st.connect = </Root/Materials/Material_${jt.uniqueId}/Transform2d_${bt}.outputs:result>\n        ${qt?"float4 inputs:scale = "+function(tt){return`(${tt.r}, ${tt.g}, ${tt.b}, 1.0)`}(qt):""}\n        token inputs:sourceColorSpace = "${tt.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${iW(tt.wrapU)}"\n        token inputs:wrapT = "${iW(tt.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${jt.needAlphaBlending()||jt.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function YW(tt, jt, bt) {
      const dt = "\t\t\t",
        qt = [],
        Kt = [],
        {
          diffuseMap: Wt,
          diffuse: Dt,
          alphaCutOff: Qt,
          emissiveMap: Ct,
          emissive: Jt,
          normalMap: Vt,
          roughnessMap: pt,
          roughnessChannel: It,
          roughness: Tt,
          metalnessMap: nt,
          metalnessChannel: rt,
          metalness: it,
          aoMap: Rt,
          aoMapChannel: zt,
          aoMapIntensity: lt,
          alphaMap: Bt,
          ior: Yt,
          clearCoatEnabled: Nt,
          clearCoat: vt,
          clearCoatMap: Ot,
          clearCoatRoughness: St,
          clearCoatRoughnessMap: Mt
        } = function(tt) {
          const jt = {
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
          return tt instanceof Wd.StandardMaterial ? {
            ...jt,
            diffuseMap: tt.diffuseTexture,
            diffuse: tt.diffuseColor,
            alphaCutOff: tt.alphaCutOff,
            emissiveMap: tt.emissiveTexture,
            emissive: tt.emissiveColor,
            roughness: 1,
            alphaMap: tt.opacityTexture
          } : tt instanceof Bj ? {
            ...jt,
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
          } : jt
        }(tt);
      return null !== Wt ? (qt.push(`${dt}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Wt.uniqueId}_diffuse.outputs:rgb>`), tt.needAlphaBlending() ? qt.push(`${dt}float inputs:opacity.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Wt.uniqueId}_diffuse.outputs:a>`) : tt.needAlphaTesting() && (qt.push(`${dt}float inputs:opacity.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Wt.uniqueId}_diffuse.outputs:a>`), qt.push(`${dt}float inputs:opacityThreshold = ${Qt}`)), Kt.push(BW(Wt, tt, "diffuse", Dt, jt, bt))) : qt.push(`${dt}color3f inputs:diffuseColor = ${zW(Dt||ot.Color3.White())}`), null !== Ct ? (qt.push(`${dt}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Ct.uniqueId}_emissive.outputs:rgb>`), Kt.push(BW(Ct, tt, "emissive", Jt, jt, bt))) : Jt && Jt.toLuminance() > 0 && qt.push(`${dt}color3f inputs:emissiveColor = ${zW(Jt)}`), null !== Vt && (qt.push(`${dt}normal3f inputs:normal.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Vt.uniqueId}_normal.outputs:rgb>`), Kt.push(BW(Vt, tt, "normal", null, jt, bt))), null !== Rt && (qt.push(`${dt}float inputs:occlusion.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Rt.uniqueId}_occlusion.outputs:${zt}>`), Kt.push(BW(Rt, tt, "occlusion", new ot.Color3(lt, lt, lt), jt, bt))), null !== pt ? (qt.push(`${dt}float inputs:roughness.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${pt.uniqueId}_roughness.outputs:${It}>`), Kt.push(BW(pt, tt, "roughness", new ot.Color3(Tt, Tt, Tt), jt, bt))) : qt.push(`${dt}float inputs:roughness = ${Tt}`), null !== nt ? (qt.push(`${dt}float inputs:metallic.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${nt.uniqueId}_metallic.outputs:${rt}>`), Kt.push(BW(nt, tt, "metallic", new ot.Color3(it, it, it), jt, bt))) : qt.push(`${dt}float inputs:metallic = ${it}`), null !== Bt ? (qt.push(`${dt}float inputs:opacity.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Bt.uniqueId}_opacity.outputs:r>`), qt.push(`${dt}float inputs:opacityThreshold = 0.0001`), Kt.push(BW(Bt, tt, "opacity", null, jt, bt))) : qt.push(`${dt}float inputs:opacity = ${tt.alpha}`), Nt && (null !== Ot ? (qt.push(`${dt}float inputs:clearcoat.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Ot.uniqueId}_clearcoat.outputs:r>`), Kt.push(BW(Ot, tt, "clearcoat", new ot.Color3(vt, vt, vt), jt, bt))) : qt.push(`${dt}float inputs:clearcoat = ${vt}`), null !== Mt ? (qt.push(`${dt}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${tt.uniqueId}/Texture_${Mt.uniqueId}_clearcoatRoughness.outputs:g>`), Kt.push(BW(Mt, tt, "clearcoatRoughness", new ot.Color3(St, St, St), jt, bt))) : qt.push(`${dt}float inputs:clearcoatRoughness = ${St}`)), qt.push(`${dt}float inputs:ior = ${Yt}`), `\n\tdef Material "Material_${tt.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${qt.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${tt.uniqueId}/PreviewSurface.outputs:surface>\n\n${Kt.join("\n")}\n\n\t}\n`
    }

    function NW(tt) {
      tt.computeWorldMatrix(!0);
      const jt = tt.getWorldMatrix().clone(),
        bt = tt.Hx().useRightHandedSystem;
      let dt = tt.material?._getEffectiveOrientation(tt) ?? tt.sideOrientation,
        Wt = !bt,
        Dt = tt.parent;
      for (; Dt;) {
        if (Ub(Dt, bt) && null === Dt.parent) {
          bt || (jt.multiplyToRef(Dt.getWorldMatrix().invert(), jt), dt = dt === Kt.e.ClockWiseSideOrientation ? Kt.e.CounterClockWiseSideOrientation : Kt.e.ClockWiseSideOrientation), Wt = !1;
          break
        }
        Dt = Dt.parent
      }
      return jt.determinant() < 0 && qt.Tools.Warn(`Mesh ${tt.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: jt,
        windingOrder: dt === Kt.e.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Wt
      }
    }
    async function vW(tt, jt, bt) {
      const Kt = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...jt
      };
      "undefined" === typeof fflate && await qt.Tools.LoadScriptAsync(Kt.fflateUrl);
      const Wt = {};
      Wt[Kt.modelFileName] = null;
      let Dt = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Dt += function(tt) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===tt.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${tt.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${tt.planeAnchoringAlignment}"`:""}\n            `
      }(Kt);
      const Qt = {};
      for (const dt of tt.meshes) {
        if (0 === dt.getTotalVertices()) continue;
        const tt = dt,
          jt = tt.geometry,
          Ct = tt.material;
        if (!Ct || !jt || bt && !bt(tt)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(Ct.getClassName())) {
          const bt = "geometries/Geometry_" + jt.uniqueId + ".usda",
            {
              matrix: dt,
              windingOrder: qt,
              convertToRightHanded: Jt
            } = NW(tt);
          if (!(bt in Wt)) {
            const tt = IW(jt, Kt, qt, Jt);
            Wt[bt] = TW(tt)
          }
          Ct.uniqueId in Qt || (Qt[Ct.uniqueId] = Ct), Dt += rW(tt, dt)
        } else qt.Tools.Warn("USDZExportAsync does not support this material type: " + Ct.getClassName())
      }
      tt.activeCamera && Kt.exportCamera && (Dt += function(tt, jt) {
        const bt = "Camera_" + tt.uniqueId,
          qt = nW(dt.Matrix.RotationY(Math.PI).multiply(tt.getWorldMatrix()));
        if (tt.mode === Yt.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${bt}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${qt}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${tt.minZ.toPrecision(jt.precision)}, ${tt.maxZ.toPrecision(jt.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(tt.orthoLeft||1)+Math.abs(tt.orthoRight||1))).toPrecision(jt.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(tt.orthoTop||1)+Math.abs(tt.orthoBottom||1))).toPrecision(jt.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const dt = tt.HI().getAspectRatio(tt),
            Kt = jt.cameraSensorWidth || 35;
          return `def Camera "${bt}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${qt}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${tt.minZ.toPrecision(jt.precision)}, ${tt.maxZ.toPrecision(jt.precision)})\n\t\t\tfloat focalLength = ${(Kt/(2*Math.tan(.5*tt.fov))).toPrecision(jt.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Kt*dt).toPrecision(jt.precision)}\n\t\t\tfloat verticalAperture = ${(Kt/dt).toPrecision(jt.precision)}            \n\t\t}\n\t\n\t`
        }
      }(tt.activeCamera, Kt)), Dt += "\n            }\n        }";
      const Ct = {};
      Dt += function(tt, jt, bt) {
        const dt = [];
        for (const qt in tt) {
          const Kt = tt[qt];
          dt.push(YW(Kt, jt, bt))
        }
        return `\n    def "Materials"\n{\n${dt.join("")}\n}\n\n`
      }(Qt, Ct, Kt), Dt += "\n    }", Wt[Kt.modelFileName] = fflate.strToU8(Dt);
      for (const dt in Ct) {
        const {
          texture: tt,
          ext: jt,
          mimeType: bt
        } = Ct[dt], qt = await rb(tt);
        if (qt && lW(qt.mimeType) && qt.mimeType === bt) Wt[`textures/Texture_${dt}.${jt}`] = new Uint8Array(qt.data);
        else {
          const qt = tt.getSize(),
            Kt = await (0, zt.h)(tt),
            Dt = await Nt.DumpTools.DumpDataAsync(qt.width, qt.height, Kt, bt, void 0, !1, !0);
          Wt[`textures/Texture_${dt}.${jt}`] = new Uint8Array(Dt).slice()
        }
      }
      let Jt = 0;
      for (const dt in Wt) {
        const tt = Wt[dt];
        if (!tt) continue;
        Jt += 34 + dt.length;
        const jt = 63 & Jt;
        if (4 !== jt) {
          const bt = new Uint8Array(64 - jt);
          Wt[dt] = [tt, {
            extra: {
              12345: bt
            }
          }]
        }
        Jt = tt.length
      }
      return fflate.zipSync(Wt, {
        level: 0
      })
    }
    var OW = bt(42939);
    class SW {
      static Export(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (!tt || 0 === tt.bones.length) throw new Error("Invalid or empty skeleton provided");
        let dt = jt;
        jt && 0 !== jt.length || (dt = tt.animations.map((tt => tt.name)));
        let qt = null;
        for (const Ct of dt) {
          const jt = tt.getAnimationRange(Ct);
          jt && (qt = qt ? new OW.e("animation-range", Math.min(qt.from, jt.from), Math.max(qt.to, jt.to)) : jt)
        }
        if (!qt && (tt.animations.length > 0 && (qt = tt.getAnimationRange(tt.animations[0].name)), !qt)) throw new Error("No animation range found in skeleton");
        const Kt = bt || 1 / (tt.animations[0]?.framePerSecond || 30),
          Wt = this._BuildBoneHierarchy(tt, dt);
        let Dt = 0;
        for (const Ct of Wt) Ct.positionKeys.length > 0 && (Dt = Math.max(Dt, Ct.positionKeys.length)), Ct.rotationKeys.length > 0 && (Dt = Math.max(Dt, Ct.rotationKeys.length));
        0 === Dt && (Dt = Math.floor((qt.to - qt.from) / Kt) + 1);
        let Qt = "";
        return Qt += "HIERARCHY\n", Qt += this._ExportHierarchy(Wt, 0), Qt += "MOTION\n", Qt += `Frames: ${Dt}\n`, Qt += `Frame Time: ${Kt.toFixed(6)}\n`, Qt += this._ExportMotionData(Wt, Dt, 0, dt), Qt
      }
      static _BuildBoneHierarchy(tt, jt) {
        const bt = new Map,
          dt = [];
        for (const qt of tt.bones) {
          const tt = {
            bone: qt,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          bt.set(qt, tt)
        }
        for (const qt of tt.bones) {
          const tt = bt.get(qt);
          if (qt.animations.length > 0)
            for (const bt of qt.animations) jt.includes(bt.name) && ("position" === bt.targetProperty ? (tt.hasPositionChannels = !0, tt.positionKeys.push(...bt.getKeys())) : "rotationQuaternion" === bt.targetProperty && (tt.hasRotationChannels = !0, tt.rotationKeys.push(...bt.getKeys())));
          if (qt.getParent()) {
            const jt = bt.get(qt.getParent());
            jt && jt.children.push(tt)
          } else dt.push(tt)
        }
        return dt
      }
      static _ExportHierarchy(tt, jt) {
        let bt = "";
        const dt = "    ".repeat(jt);
        for (const qt of tt) {
          const tt = qt.bone;
          if (this._IsEndSite(qt)) {
            bt += `${dt}End Site\n`, bt += `${dt}{\n`;
            const jt = this._GetBoneOffset(tt);
            bt += `${dt}    OFFSET ${jt.x.toFixed(6)} ${jt.y.toFixed(6)} ${jt.z.toFixed(6)}\n`, bt += `${dt}}\n`
          } else {
            bt += `${0===jt?"ROOT":`${dt}JOINT`} ${tt.name}\n`, bt += `${dt}{\n`;
            const Kt = this._GetBoneOffset(tt);
            bt += `${dt}    OFFSET ${Kt.x.toFixed(6)} ${Kt.y.toFixed(6)} ${Kt.z.toFixed(6)}\n`;
            const Wt = [];
            qt.hasPositionChannels && Wt.push("Xposition", "Yposition", "Zposition"), qt.hasRotationChannels && Wt.push("Zrotation", "Xrotation", "Yrotation"), Wt.length > 0 && (bt += `${dt}    CHANNELS ${Wt.length} ${Wt.join(" ")}\n`), qt.children.length > 0 && (bt += this._ExportHierarchy(qt.children, jt + 1)), bt += `${dt}}\n`
          }
        }
        return bt
      }
      static _IsEndSite(tt) {
        return 0 === tt.children.length
      }
      static _GetBoneOffset(tt) {
        try {
          if (!tt.getParent()) return tt.getRestMatrix().getTranslation();
          return tt.getLocalMatrix().getTranslation()
        } catch (jt) {
          return dt.sI.Zero()
        }
      }
      static _ExportMotionData(tt, jt, bt, dt) {
        let qt = "";
        for (let Kt = 0; Kt < jt; Kt++) {
          const jt = [];
          this._CollectFrameValues(tt, Kt + bt, jt, dt), qt += jt.map((tt => tt.toFixed(6))).join(" ") + "\n"
        }
        return qt
      }
      static _CollectFrameValues(tt, jt, bt, dt) {
        for (const qt of tt)
          if (!this._IsEndSite(qt)) {
            if (qt.hasPositionChannels) {
              const tt = this._GetPositionAtFrameIndex(qt.positionKeys, jt);
              bt.push(tt.x, tt.y, tt.z)
            }
            if (qt.hasRotationChannels) {
              const tt = this._GetRotationAtFrameIndex(qt.rotationKeys, jt),
                dt = this._QuaternionToEuler(tt);
              bt.push(dt.z, dt.x, dt.y)
            }
            qt.children.length > 0 && this._CollectFrameValues(qt.children, jt, bt, dt)
          }
      }
      static _GetPositionAtFrameIndex(tt, jt) {
        if (0 === tt.length) return dt.sI.Zero();
        return tt[Math.max(0, Math.min(jt, tt.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(tt, jt) {
        if (0 === tt.length) return dt.Quaternion.Identity();
        return tt[Math.max(0, Math.min(jt, tt.length - 1))].value.clone()
      }
      static _QuaternionToEuler(tt) {
        const jt = new dt.Matrix;
        tt.toRotationMatrix(jt);
        const bt = jt.m;
        let Kt, Wt, Dt;
        const Qt = Math.sqrt(bt[0] * bt[0] + bt[1] * bt[1]);
        return Qt > mb.b ? (Kt = Math.atan2(bt[6], bt[10]), Wt = Math.atan2(-bt[2], Qt), Dt = Math.atan2(bt[1], bt[0])) : (Kt = Math.atan2(-bt[9], bt[5]), Wt = Math.atan2(-bt[2], Qt), Dt = 0), new dt.sI(qt.Tools.ToDegrees(Kt), qt.Tools.ToDegrees(Wt), qt.Tools.ToDegrees(Dt))
      }
    }

    function MW(tt) {
      return "string" === typeof tt?.name
    }
    const HW = Symbol("__xml:meta$__"),
      cW = Symbol("__xml:name$__");

    function sW(tt, jt) {
      Object.prototype.hasOwnProperty.call(tt.metadata, HW) || (tt.metadata[HW] = []), tt.metadata[HW].push(jt)
    }

    function mW(tt) {
      return (jt, bt) => {
        jt[cW] = tt
      }
    }

    function eW() {
      return (tt, jt) => sW(jt, {
        kind: "none",
        prop: String(jt.name),
        ignore: !0
      })
    }

    function UW(tt) {
      return (jt, bt) => sW(bt, {
        kind: "attr",
        prop: String(bt.name),
        ...tt
      })
    }

    function GW(tt) {
      return (jt, bt) => sW(bt, {
        kind: "elem",
        prop: String(bt.name),
        ...tt
      })
    }

    function xW(tt) {
      const jt = "function" === typeof tt ? tt : tt?.constructor,
        bt = jt?.[Symbol.metadata];
      if (!bt) return [];
      const dt = [];
      let qt = bt;
      for (; qt;) Object.prototype.hasOwnProperty.call(qt, HW) && dt.push(...qt[HW]), qt = Object.getPrototypeOf(qt);
      return dt
    }

    function hW(tt) {
      const jt = tt?.constructor?.[cW];
      return jt || void 0
    }

    function ZW(tt) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(tt)
    }

    function PW(tt) {
      if (MW(tt)) return tt;
      const jt = (tt ?? "").trim();
      if (!jt) return {
        name: ""
      };
      const bt = jt.indexOf(":");
      if (-1 === bt) return {
        name: jt
      };
      if (-1 !== jt.indexOf(":", bt + 1)) return {
        name: jt
      };
      const dt = jt.slice(0, bt),
        qt = jt.slice(bt + 1);
      return ZW(dt) && ZW(qt) ? {
        ns: dt,
        name: qt
      } : {
        name: jt
      }
    }

    function uW(tt, jt) {
      return jt ? `${jt}:${tt}` : tt
    }
    const gW = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      XW = Object.freeze({
        number: gW
      });

    function EW(tt) {
      const jt = tt?.eps ?? gW.eps;
      return {
        eps: jt,
        maxDecimalsCap: tt?.maxDecimalsCap ?? gW.maxDecimalsCap,
        trimTrailingZeros: tt?.trimTrailingZeros ?? gW.trimTrailingZeros,
        fixedDecimals: tt?.fixedDecimals,
        allowScientific: tt?.allowScientific ?? gW.allowScientific,
        snapNearZero: tt?.snapNearZero ?? gW.snapNearZero,
        zeroThreshold: tt?.zeroThreshold ?? jt,
        perAttributeEps: tt?.perAttributeEps
      }
    }

    function FW(tt) {
      return {
        number: EW(tt?.number)
      }
    }
    class yW {
      constructor(tt) {
        if (this.o = tt, this._o = tt.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(tt) {
        if (!Number.isFinite(tt)) throw new Error(`Cannot format non-finite number: ${tt}`);
        const jt = this._o,
          bt = this._clampInt(jt.maxDecimalsCap ?? 15, 0, 20),
          dt = jt.trimTrailingZeros ?? !0,
          qt = jt.snapNearZero ?? !0,
          Kt = jt.zeroThreshold ?? jt.eps,
          Wt = 1 / jt.eps;
        let Dt, Qt = Math.round(tt * Wt) / Wt;
        if (Object.is(Qt, -0) && (Qt = 0), qt && Math.abs(Qt) <= Kt && (Qt = 0), Dt = void 0 !== jt.fixedDecimals ? this._clampInt(jt.fixedDecimals, 0, bt) : this._clampInt(Math.ceil(-Math.log10(jt.eps)), 0, bt), jt.allowScientific, 0 === Dt) return String(Math.trunc(Qt));
        let Ct = Qt.toFixed(Dt);
        if (dt && void 0 === jt.fixedDecimals && (Ct = Ct.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(Ct)) throw new Error(`Scientific notation not allowed in XML output: ${Ct}`);
        return Ct
      }
      _clampInt(tt, jt, bt) {
        return Number.isFinite(tt) ? (tt = Math.trunc(tt), Math.max(jt, Math.min(bt, tt))) : jt
      }
    }

    function LW(tt) {
      return tt instanceof Date
    }

    function kW(tt) {
      return "string" === typeof tt
    }

    function fW(tt) {
      return "string" === typeof tt || "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || LW(tt)
    }

    function wW(tt) {
      return "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || LW(tt)
    }
    class AW {
      constructor(tt, jt) {
        this._ns = new Map, this._prefixCount = 0, this._builder = tt, this._format = FW(jt), this._nFmt = new yW(this._format)
      }
      withNamespace() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        for (const dt of jt) this._assignNamespace(dt);
        return this
      }
      serialize(tt, jt) {
        if (!(jt = jt ?? hW(tt))) throw new Error("can not find name for given object");
        const bt = PW(jt);
        bt.ns && this._assignNamespace(bt.ns, "xmlns"), this._gatherNamespaces(tt, new WeakSet);
        const dt = this._builder.ele(null, bt.name);
        for (const [qt, Kt] of Array.from(this._ns.entries())) dt.att("xmlns", Kt, qt);
        this._writeObjectContent(dt, tt, (new WeakSet).add(tt)), this._builder.end()
      }
      _writeObject(tt, jt, bt) {
        if (bt.has(jt)) return;
        if (bt.add(jt), Array.isArray(jt)) {
          for (const dt of jt) wW(dt) || (kW(dt) ? this._builder.text(dt) : this._writeObject(tt, dt, bt));
          return
        }
        const dt = hW(jt);
        if (!dt) return;
        const qt = PW(dt),
          Kt = this._getPrefix(qt),
          Wt = uW(qt.name, Kt);
        tt.ele(null, Wt), this._writeObjectContent(tt, jt, bt), this._builder.end()
      }
      _getPrefix(tt) {
        if (tt.ns) {
          const jt = this._ns.get(tt.ns.toLowerCase());
          if ("xmlns" !== jt) return jt
        }
      }
      _writeObjectContent(tt, jt, bt) {
        const dt = xW(jt) ?? [],
          qt = new Map;
        for (const Wt of dt) {
          const tt = qt.get(Wt.prop) ?? [];
          tt.push(Wt), qt.set(Wt.prop, tt)
        }
        const Kt = Object.keys(jt).sort(((tt, jt) => {
          const bt = (qt.get(tt) ?? []).some((tt => "attr" === tt.kind));
          return bt === (qt.get(jt) ?? []).some((tt => "attr" === tt.kind)) ? 0 : bt ? -1 : 1
        }));
        for (const Wt of Kt) {
          const dt = jt[Wt];
          if (null === dt || void 0 === dt) continue;
          const Kt = qt.get(Wt);
          if (Kt) {
            if (Kt.some((tt => !0 === tt.ignore || "none" === tt.kind))) continue;
            for (const jt of Kt) {
              const bt = jt.name ?? jt.prop.toLowerCase();
              if (bt) switch (jt.kind) {
                case "attr": {
                  let qt = null;
                  if ("number" === typeof dt && this._nFmt && (qt = this._nFmt.toString(dt)), jt.formatter) {
                    qt = new jt.formatter(this._format).toString(dt)
                  }
                  if (qt = qt ?? dt.toString(), qt) {
                    const jt = PW(bt),
                      dt = this._getPrefix(jt),
                      Kt = uW(jt.name, dt);
                    tt.att(null, Kt, qt)
                  }
                  break
                }
              }
            }
          } else wW(dt) || (kW(dt) ? this._builder.text(dt) : this._writeObject(tt, dt, bt))
        }
      }
      _gatherNamespaces(tt, jt) {
        if (jt.has(tt)) return;
        if (jt.add(tt), Array.isArray(tt)) {
          for (const bt of tt) fW(bt) || this._gatherNamespaces(bt, jt);
          return
        }
        const bt = hW(tt);
        bt && this._assignNamespace(bt);
        const dt = xW(tt) ?? [],
          qt = new Map;
        for (const Wt of dt) {
          const tt = qt.get(Wt.prop) ?? [];
          tt.push(Wt), qt.set(Wt.prop, tt)
        }
        const Kt = [];
        for (const Wt of Object.keys(tt)) {
          const jt = tt[Wt];
          if (null === jt || void 0 === jt) continue;
          const bt = qt.get(Wt);
          if (bt) {
            if (bt.some((tt => !0 === tt.ignore || "none" === tt.kind))) continue;
            for (const tt of bt) tt.name && this._assignNamespace(tt.name)
          }
          Kt.push(jt)
        }
        for (const Wt of Kt) fW(Wt) || this._gatherNamespaces(Wt, jt)
      }
      _assignNamespace(tt, jt) {
        const bt = PW(tt);
        if (bt?.ns) {
          const tt = bt.ns.toLowerCase();
          this._ns.get(tt) || this._ns.set(tt, jt ?? this._buildNsPrefix(tt))
        } else if ("xmlns" === jt) {
          const tt = bt.name.toLowerCase();
          this._ns.get(tt) || this._ns.set(tt, jt ?? this._buildNsPrefix(tt))
        }
      }
      _buildNsPrefix(tt) {
        let jt, bt = !1;
        do {
          jt = "ns" + this._prefixCount++;
          for (const tt of Array.from(this._ns.values()))
            if (tt === jt) {
              bt = !0;
              break
            }
        } while (bt);
        return jt
      }
    }
    class tD {}
    var jD;
    tD.OpenTag = "<", tD.CloseTag = ">", tD.Slash = "/", tD.Question = "?", tD.Quote = '"', tD.Equal = "=", tD.Space = " ", tD.Semicolon = ":", tD.Dec = "<?xml", tD.Xml = "xml", tD.Xmlns = "xmlns", tD.Xsi = "xsi", tD.VersionKeyword = "version", tD.EncodingKeyword = "encoding", tD.StandaloneKeyword = "standalone",
      function(tt) {
        tt[tt.Declaration = 0] = "Declaration", tt[tt.Tag = 1] = "Tag", tt[tt.Attribute = 2] = "Attribute", tt[tt.Text = 3] = "Text"
      }(jD || (jD = {}));
    class bD {
      constructor(tt) {
        this._ctxStack = [], this._d = 0, this._w = tt
      }
      dec(tt, jt, bt) {
        return this._w.write(tD.Dec), this._writeAttStr(tD.VersionKeyword, tt), jt && this._writeAttStr(tD.EncodingKeyword, jt), void 0 !== bt && this._writeAttStr(tD.StandaloneKeyword, bt ? "yes" : "no"), this._w.write(tD.Question, tD.CloseTag), this
      }
      att(tt, jt, bt) {
        const dt = this._peekContext();
        if (!dt) throw new Error("att() without open element");
        if (dt.closed) throw new Error(`att() after start tag closed for <${dt.name}>`);
        if (this._isXmlnsDecl(tt, jt)) {
          if (jt === tD.Xmlns) dt.defaultNs = bt, this._registerNamespace(dt, "", bt), this._writeAttStr(tD.Xmlns, bt);
          else if (tt) this._registerNamespace(dt, jt, bt), this._writeAttStr(`${tt}:${jt}`, bt);
          else {
            const tt = jt.slice(6);
            this._registerNamespace(dt, tt, bt), this._writeAttStr(jt, bt)
          }
          return dt.lastToken = jD.Attribute, this
        }
        let qt = jt;
        if (tt) {
          qt = `${this._ensurePrefixDeclared(dt,tt)}:${jt}`
        }
        return dt.lastToken = jD.Attribute, this._writeAttStr(qt, bt), this
      }
      ele(tt, jt) {
        const bt = this._peekContext();
        bt && this._closeOpenTagIfNeeded(bt);
        let dt = jt;
        if (tt) {
          dt = `${this._lookupPrefix(tt)??tt}:${jt}`
        }
        return this._pushContext(dt, ++this._d), this._w.write(tD.OpenTag, dt), this
      }
      text(tt) {
        const jt = this._peekContext();
        if (!jt) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(jt), jt.lastToken = jD.Text, this._w.write(this._escText(tt)), this
      }
      end() {
        const tt = this._popContext();
        return tt && (this._d--, tt.closed ? this._w.write(tD.OpenTag, tD.Slash, tt.name, tD.CloseTag) : this._w.write(tD.Slash, tD.CloseTag)), this
      }
      _pushContext(tt, jt) {
        const bt = new bD.Context(tt, jt);
        return this._ctxStack.push(bt), bt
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
      _writeAttStr(tt, jt) {
        this._w.write(tD.Space, tt, tD.Equal, tD.Quote, this._escAttr(jt), tD.Quote)
      }
      _lookupPrefix(tt) {
        let jt = this._ctxStack.length - 1;
        if (jt >= 0)
          do {
            const bt = this._ctxStack[jt--],
              dt = bt.ns2prefix?.get(tt);
            if (dt) return dt
          } while (jt >= 0)
      }
      _escText(tt) {
        return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(tt) {
        return this._escText(tt).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(tt, jt) {
        if (tt) return tt === tD.Xmlns;
        const bt = jt.length,
          dt = tD.Xmlns.length;
        return bt >= dt && (jt.startsWith(tD.Xmlns) && (jt.length == dt || jt[dt] == tD.Semicolon))
      }
      _registerNamespace(tt, jt, bt) {
        if (jt === tD.Xml || jt === tD.Xmlns) throw new Error(`reserved prefix '${jt}'`);
        const dt = tt.prefix2ns.get(jt);
        if (dt && dt !== bt) throw new Error(`prefix '${jt}' already bound to a different namespace`);
        tt.ns2prefix.get(bt) || tt.ns2prefix.set(bt, jt), tt.prefix2ns.set(jt, bt)
      }
      _allocPrefix(tt) {
        let jt = 1;
        for (;;) {
          const bt = "ns" + jt++;
          if (!tt.prefix2ns.has(bt)) return bt
        }
      }
      _ensurePrefixDeclared(tt, jt) {
        const bt = this._lookupPrefix(jt);
        if (bt) return bt;
        if (tt.closed) throw new Error(`can not declare namespace after start tag closed for <${tt.name}>`);
        const dt = this._allocPrefix(tt);
        return this._writeAttStr(`${tD.Xmlns}:${dt}`, jt), this._registerNamespace(tt, dt, jt), dt
      }
      _closeOpenTagIfNeeded(tt) {
        tt.closed || (this._w.write(tD.CloseTag), tt.closed = !0)
      }
    }
    bD.Context = class {
      constructor(tt, jt) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = tt, this.depth = jt
      }
    };
    class dD {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        if (0 === jt.length) return this;
        const dt = jt.join("");
        return this._chunks.push(dt), this.count += dt.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class qD {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = tt, this._opts = jt, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        if (0 === jt.length) return this;
        const dt = jt.join("");
        if (0 === dt.length) return this;
        this._pending += dt, this._pendingChars += dt.length;
        const qt = this._opts.flushChars ?? 65536;
        return this._pendingChars >= qt && this.flush(), this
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
    const KD = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      WD = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var DD, aD;
    ! function(tt) {
      tt.micron = "micron", tt.millimeter = "millimeter", tt.centimeter = "centimeter", tt.inch = "inch", tt.foot = "foot", tt.meter = "meter"
    }(DD || (DD = {})),
    function(tt) {
      tt.model = "model", tt.solidsupport = "solidsupport", tt.support = "support", tt.surface = "surface", tt.other = "other"
    }(aD || (aD = {}));
    const QD = "http://schemas.openxmlformats.org/package/2006/content-types",
      CD = "http://schemas.openxmlformats.org/package/2006/relationships";
    var JD;
    ! function(tt) {
      tt.Relationships = "application/vnd.openxmlformats-package.relationships+xml", tt.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", tt.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", tt.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", tt.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", tt.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", tt.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", tt.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", tt.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", tt.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", tt.Png = "image/png", tt.Jpeg = "image/jpeg", tt.Tiff = "image/tiff", tt.Xml = "application/xml"
    }(JD || (JD = {}));
    const VD = "_rels/",
      pD = "3D/",
      ID = "3dmodel.model",
      TD = ".rels",
      nD = "[Content_Types].xml";
    class oD {
      static IsKnown(tt) {
        return oD.Known.has(tt)
      }
      static IsThreeDimModel(tt) {
        return tt === oD.ThreeDimModel
      }
    }
    oD.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", oD.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", oD.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", oD.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", oD.Known = new Set([oD.ThreeDimModel, oD.Thumbnail, oD.PrintTicket, oD.MustPreserve]);
    let rD = (() => {
        let tt, jt, bt = [mW({
            ns: QD,
            name: "Types"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.items = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfContentTypes"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      iD = (() => {
        let tt, jt, bt, dt, qt = [mW({
            ns: QD,
            name: "Default"
          })],
          Kt = [],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [];
        jt = class {
          constructor(tt, jt) {
            this.ext = (0, vt.l)(this, Wt, void 0), this.ct = ((0, vt.l)(this, Dt), (0, vt.l)(this, Qt, void 0)), (0, vt.l)(this, Ct), this.ext = tt, this.ct = jt
          }
        };
        return (0, vt.n)(jt, "ThreeMfContentType"), (() => {
          const Jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: {
              ns: QD,
              name: "Extension"
            }
          })], dt = [UW({
            name: {
              ns: QD,
              name: "ContentType"
            }
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: tt => "ext" in tt,
              get: tt => tt.ext,
              set: (tt, jt) => {
                tt.ext = jt
              }
            },
            metadata: Jt
          }, Wt, Dt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: tt => "ct" in tt,
              get: tt => tt.ct,
              set: (tt, jt) => {
                tt.ct = jt
              }
            },
            metadata: Jt
          }, Qt, Ct), (0, vt.i)(null, tt = {
            value: jt
          }, qt, {
            kind: "class",
            name: jt.name,
            metadata: Jt
          }, null, Kt), jt = tt.value, Jt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Jt
          }), (0, vt.l)(jt, Kt)
        })(), jt
      })(),
      RD = (() => {
        let tt, jt, bt = [mW({
            ns: CD,
            name: "Relationships"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.items = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfRelationships"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      zD = (() => {
        let tt, jt, bt, dt, qt, Kt = [mW({
            ns: CD,
            name: "Relationship"
          })],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        jt = class {
          constructor(tt, jt, bt) {
            this.id = (0, vt.l)(this, Dt, void 0), this.type = ((0, vt.l)(this, Qt), (0, vt.l)(this, Ct, void 0)), this.target = ((0, vt.l)(this, Jt), (0, vt.l)(this, Vt, void 0)), (0, vt.l)(this, pt), this.id = tt, this.type = jt, this.target = bt
          }
        };
        return (0, vt.n)(jt, "ThreeMfRelationship"), (() => {
          const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "Id"
          })], dt = [UW({
            name: "Type"
          })], qt = [UW({
            name: "Target"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: tt => "id" in tt,
              get: tt => tt.id,
              set: (tt, jt) => {
                tt.id = jt
              }
            },
            metadata: It
          }, Dt, Qt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: tt => "type" in tt,
              get: tt => tt.type,
              set: (tt, jt) => {
                tt.type = jt
              }
            },
            metadata: It
          }, Ct, Jt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: tt => "target" in tt,
              get: tt => tt.target,
              set: (tt, jt) => {
                tt.target = jt
              }
            },
            metadata: It
          }, Vt, pt), (0, vt.i)(null, tt = {
            value: jt
          }, Kt, {
            kind: "class",
            name: jt.name,
            metadata: It
          }, null, Wt), jt = tt.value, It && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: It
          }), (0, vt.l)(jt, Wt)
        })(), jt
      })();
    class lD {
      constructor(tt, jt, bt) {
        this.contentTypes = tt, this.relationships = jt, this.model = bt
      }
    }
    class BD {
      static Zero() {
        return new BD([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(tt) {
        this.values = tt
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class YD {
      constructor(tt) {
        this.o = tt, this._f = new yW(tt)
      }
      toString(tt) {
        return tt.values.map((tt => this._f.toString(tt))).join(" ")
      }
    }
    let ND = (() => {
        let tt, jt, bt, dt, qt, Kt = [mW({
            ns: KD,
            name: "model"
          })],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        jt = class {
          constructor() {
            this.unit = (0, vt.l)(this, Dt, DD.millimeter), this.requiredextensions = ((0, vt.l)(this, Qt), (0, vt.l)(this, Ct, void 0)), this.recommendedextensions = ((0, vt.l)(this, Jt), (0, vt.l)(this, Vt, void 0)), this.metadata = (0, vt.l)(this, pt)
          }
        };
        return (0, vt.n)(jt, "ThreeMfModel"), (() => {
          const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "unit"
          })], dt = [UW({
            name: "requiredextensions"
          })], qt = [UW({
            name: "recommendedextensions"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: tt => "unit" in tt,
              get: tt => tt.unit,
              set: (tt, jt) => {
                tt.unit = jt
              }
            },
            metadata: It
          }, Dt, Qt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: tt => "requiredextensions" in tt,
              get: tt => tt.requiredextensions,
              set: (tt, jt) => {
                tt.requiredextensions = jt
              }
            },
            metadata: It
          }, Ct, Jt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: tt => "recommendedextensions" in tt,
              get: tt => tt.recommendedextensions,
              set: (tt, jt) => {
                tt.recommendedextensions = jt
              }
            },
            metadata: It
          }, Vt, pt), (0, vt.i)(null, tt = {
            value: jt
          }, Kt, {
            kind: "class",
            name: jt.name,
            metadata: It
          }, null, Wt), jt = tt.value, It && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: It
          })
        })(), jt.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, vt.l)(jt, Wt), jt
      })(),
      vD = (() => {
        let tt, jt, bt, dt, qt, Kt = [mW({
            ns: KD,
            name: "meta"
          })],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        jt = class {
          constructor(tt, jt, bt, dt) {
            this.name = (0, vt.l)(this, Dt, void 0), this.preserve = ((0, vt.l)(this, Qt), (0, vt.l)(this, Ct, void 0)), this.type = ((0, vt.l)(this, Jt), (0, vt.l)(this, Vt, void 0)), this.value = (0, vt.l)(this, pt), this.name = tt, this.value = jt, this.preserve = bt, this.type = dt
          }
        };
        return (0, vt.n)(jt, "ThreeMfMeta"), (() => {
          const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "name"
          })], dt = [UW({
            name: "preserve"
          })], qt = [UW({
            name: "type"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, jt) => {
                tt.name = jt
              }
            },
            metadata: It
          }, Dt, Qt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: tt => "preserve" in tt,
              get: tt => tt.preserve,
              set: (tt, jt) => {
                tt.preserve = jt
              }
            },
            metadata: It
          }, Ct, Jt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: tt => "type" in tt,
              get: tt => tt.type,
              set: (tt, jt) => {
                tt.type = jt
              }
            },
            metadata: It
          }, Vt, pt), (0, vt.i)(null, tt = {
            value: jt
          }, Kt, {
            kind: "class",
            name: jt.name,
            metadata: It
          }, null, Wt), jt = tt.value, It && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: It
          }), (0, vt.l)(jt, Wt)
        })(), jt
      })(),
      OD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "metadatagroup"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfMetadataGroup"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      SD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "resources"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.object = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfResources"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      MD = (() => {
        let tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct = [mW({
            ns: KD,
            name: "object"
          })],
          Jt = [],
          Vt = [],
          pt = [],
          It = [],
          Tt = [],
          nt = [],
          ot = [],
          rt = [],
          it = [],
          Rt = [],
          zt = [],
          lt = [],
          Bt = [],
          Yt = [],
          Nt = [];
        jt = class {
          constructor(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aD.model;
            this.id = (0, vt.l)(this, Vt, void 0), this.type = ((0, vt.l)(this, pt), (0, vt.l)(this, It, void 0)), this.thumbnail = ((0, vt.l)(this, Tt), (0, vt.l)(this, nt, void 0)), this.partnumber = ((0, vt.l)(this, ot), (0, vt.l)(this, rt, void 0)), this.name = ((0, vt.l)(this, it), (0, vt.l)(this, Rt, void 0)), this.pid = ((0, vt.l)(this, zt), (0, vt.l)(this, lt, void 0)), this.pindex = ((0, vt.l)(this, Bt), (0, vt.l)(this, Yt, void 0)), this.metadatagroup = (0, vt.l)(this, Nt), this.id = tt, this.type = jt
          }
        };
        return (0, vt.n)(jt, "ThreeMfObject"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "id"
          })], dt = [UW({
            name: "type"
          })], qt = [UW({
            name: "thumbnail"
          })], Kt = [UW({
            name: "partnumber"
          })], Wt = [UW({
            name: "name"
          })], Dt = [UW({
            name: "pid"
          })], Qt = [UW({
            name: "pindex"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: tt => "id" in tt,
              get: tt => tt.id,
              set: (tt, jt) => {
                tt.id = jt
              }
            },
            metadata: Ot
          }, Vt, pt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: tt => "type" in tt,
              get: tt => tt.type,
              set: (tt, jt) => {
                tt.type = jt
              }
            },
            metadata: Ot
          }, It, Tt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: tt => "thumbnail" in tt,
              get: tt => tt.thumbnail,
              set: (tt, jt) => {
                tt.thumbnail = jt
              }
            },
            metadata: Ot
          }, nt, ot), (0, vt.i)(null, null, Kt, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: tt => "partnumber" in tt,
              get: tt => tt.partnumber,
              set: (tt, jt) => {
                tt.partnumber = jt
              }
            },
            metadata: Ot
          }, rt, it), (0, vt.i)(null, null, Wt, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, jt) => {
                tt.name = jt
              }
            },
            metadata: Ot
          }, Rt, zt), (0, vt.i)(null, null, Dt, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: tt => "pid" in tt,
              get: tt => tt.pid,
              set: (tt, jt) => {
                tt.pid = jt
              }
            },
            metadata: Ot
          }, lt, Bt), (0, vt.i)(null, null, Qt, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: tt => "pindex" in tt,
              get: tt => tt.pindex,
              set: (tt, jt) => {
                tt.pindex = jt
              }
            },
            metadata: Ot
          }, Yt, Nt), (0, vt.i)(null, tt = {
            value: jt
          }, Ct, {
            kind: "class",
            name: jt.name,
            metadata: Ot
          }, null, Jt), jt = tt.value, Ot && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          }), (0, vt.l)(jt, Jt)
        })(), jt
      })(),
      HD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "mesh"
          })],
          dt = [];
        jt = class {
          constructor(tt, jt) {
            this.vertices = tt ?? new cD, this.triangles = jt ?? new mD
          }
        };
        return (0, vt.n)(jt, "ThreeMfMesh"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      cD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "vertices"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfVertices"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      sD = (() => {
        let tt, jt, bt, dt, qt, Kt = [mW({
            ns: KD,
            name: "vertex"
          })],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        jt = class {
          constructor() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, vt.l)(this, Dt, void 0), this.y = ((0, vt.l)(this, Qt), (0, vt.l)(this, Ct, void 0)), this.z = ((0, vt.l)(this, Jt), (0, vt.l)(this, Vt, void 0)), (0, vt.l)(this, pt), this.x = tt, this.y = jt, this.z = bt
          }
        };
        return (0, vt.n)(jt, "ThreeMfVertex"), (() => {
          const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "x"
          })], dt = [UW({
            name: "y"
          })], qt = [UW({
            name: "z"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: tt => "x" in tt,
              get: tt => tt.x,
              set: (tt, jt) => {
                tt.x = jt
              }
            },
            metadata: It
          }, Dt, Qt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: tt => "y" in tt,
              get: tt => tt.y,
              set: (tt, jt) => {
                tt.y = jt
              }
            },
            metadata: It
          }, Ct, Jt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: tt => "z" in tt,
              get: tt => tt.z,
              set: (tt, jt) => {
                tt.z = jt
              }
            },
            metadata: It
          }, Vt, pt), (0, vt.i)(null, tt = {
            value: jt
          }, Kt, {
            kind: "class",
            name: jt.name,
            metadata: It
          }, null, Wt), jt = tt.value, It && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: It
          }), (0, vt.l)(jt, Wt)
        })(), jt
      })(),
      mD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "triangles"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfTriangles"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      eD = (() => {
        let tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct = [mW({
            ns: KD,
            name: "triangle"
          })],
          Jt = [],
          Vt = [],
          pt = [],
          It = [],
          Tt = [],
          nt = [],
          ot = [],
          rt = [],
          it = [],
          Rt = [],
          zt = [],
          lt = [],
          Bt = [],
          Yt = [],
          Nt = [];
        jt = class {
          constructor(tt, jt, bt) {
            this.v1 = (0, vt.l)(this, Vt, void 0), this.v2 = ((0, vt.l)(this, pt), (0, vt.l)(this, It, void 0)), this.v3 = ((0, vt.l)(this, Tt), (0, vt.l)(this, nt, void 0)), this.p1 = ((0, vt.l)(this, ot), (0, vt.l)(this, rt, void 0)), this.p2 = ((0, vt.l)(this, it), (0, vt.l)(this, Rt, void 0)), this.p3 = ((0, vt.l)(this, zt), (0, vt.l)(this, lt, void 0)), this.pid = ((0, vt.l)(this, Bt), (0, vt.l)(this, Yt, void 0)), (0, vt.l)(this, Nt), this.v1 = tt, this.v2 = jt, this.v3 = bt
          }
        };
        return (0, vt.n)(jt, "ThreeMfTriangle"), (() => {
          const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "v1"
          })], dt = [UW({
            name: "v2"
          })], qt = [UW({
            name: "v3"
          })], Kt = [UW({
            name: "p1"
          })], Wt = [UW({
            name: "p2"
          })], Dt = [UW({
            name: "p3"
          })], Qt = [UW({
            name: "pid"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: tt => "v1" in tt,
              get: tt => tt.v1,
              set: (tt, jt) => {
                tt.v1 = jt
              }
            },
            metadata: Ot
          }, Vt, pt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: tt => "v2" in tt,
              get: tt => tt.v2,
              set: (tt, jt) => {
                tt.v2 = jt
              }
            },
            metadata: Ot
          }, It, Tt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: tt => "v3" in tt,
              get: tt => tt.v3,
              set: (tt, jt) => {
                tt.v3 = jt
              }
            },
            metadata: Ot
          }, nt, ot), (0, vt.i)(null, null, Kt, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: tt => "p1" in tt,
              get: tt => tt.p1,
              set: (tt, jt) => {
                tt.p1 = jt
              }
            },
            metadata: Ot
          }, rt, it), (0, vt.i)(null, null, Wt, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: tt => "p2" in tt,
              get: tt => tt.p2,
              set: (tt, jt) => {
                tt.p2 = jt
              }
            },
            metadata: Ot
          }, Rt, zt), (0, vt.i)(null, null, Dt, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: tt => "p3" in tt,
              get: tt => tt.p3,
              set: (tt, jt) => {
                tt.p3 = jt
              }
            },
            metadata: Ot
          }, lt, Bt), (0, vt.i)(null, null, Qt, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: tt => "pid" in tt,
              get: tt => tt.pid,
              set: (tt, jt) => {
                tt.pid = jt
              }
            },
            metadata: Ot
          }, Yt, Nt), (0, vt.i)(null, tt = {
            value: jt
          }, Ct, {
            kind: "class",
            name: jt.name,
            metadata: Ot
          }, null, Jt), jt = tt.value, Ot && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ot
          }), (0, vt.l)(jt, Jt)
        })(), jt
      })(),
      UD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "components"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.component = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfComponents"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      GD = (() => {
        let tt, jt, bt, dt, qt = [mW({
            ns: KD,
            name: "component"
          })],
          Kt = [],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [];
        jt = class {
          constructor(tt, jt) {
            this.objectid = (0, vt.l)(this, Wt, void 0), this.transform = ((0, vt.l)(this, Dt), (0, vt.l)(this, Qt, void 0)), (0, vt.l)(this, Ct), this.objectid = tt, this.transform = jt
          }
        };
        return (0, vt.n)(jt, "ThreeMfComponent"), (() => {
          const Jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "objectid"
          })], dt = [UW({
            name: "transform",
            formatter: YD
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: tt => "objectid" in tt,
              get: tt => tt.objectid,
              set: (tt, jt) => {
                tt.objectid = jt
              }
            },
            metadata: Jt
          }, Wt, Dt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: tt => "transform" in tt,
              get: tt => tt.transform,
              set: (tt, jt) => {
                tt.transform = jt
              }
            },
            metadata: Jt
          }, Qt, Ct), (0, vt.i)(null, tt = {
            value: jt
          }, qt, {
            kind: "class",
            name: jt.name,
            metadata: Jt
          }, null, Kt), jt = tt.value, Jt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Jt
          }), (0, vt.l)(jt, Kt)
        })(), jt
      })(),
      xD = (() => {
        let tt, jt, bt, dt = [mW({
            ns: KD,
            name: "basematerials"
          })],
          qt = [],
          Kt = [],
          Wt = [];
        jt = class {
          constructor(tt) {
            this.id = (0, vt.l)(this, Kt, void 0), this.base = ((0, vt.l)(this, Wt), []), this.id = tt
          }
        };
        return (0, vt.n)(jt, "ThreeMfBaseMaterials"), (() => {
          const Dt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "id"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: tt => "id" in tt,
              get: tt => tt.id,
              set: (tt, jt) => {
                tt.id = jt
              }
            },
            metadata: Dt
          }, Kt, Wt), (0, vt.i)(null, tt = {
            value: jt
          }, dt, {
            kind: "class",
            name: jt.name,
            metadata: Dt
          }, null, qt), jt = tt.value, Dt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Dt
          }), (0, vt.l)(jt, qt)
        })(), jt
      })(),
      hD = (() => {
        let tt, jt, bt, dt, qt = [mW({
            ns: KD,
            name: "base"
          })],
          Kt = [],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [];
        jt = class {
          constructor(tt, jt) {
            this.name = (0, vt.l)(this, Wt, void 0), this.displaycolor = ((0, vt.l)(this, Dt), (0, vt.l)(this, Qt, void 0)), (0, vt.l)(this, Ct), this.name = tt, this.displaycolor = jt
          }
        };
        return (0, vt.n)(jt, "ThreeMfBase"), (() => {
          const Jt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "name"
          })], dt = [UW({
            name: "displaycolor"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: tt => "name" in tt,
              get: tt => tt.name,
              set: (tt, jt) => {
                tt.name = jt
              }
            },
            metadata: Jt
          }, Wt, Dt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: tt => "displaycolor" in tt,
              get: tt => tt.displaycolor,
              set: (tt, jt) => {
                tt.displaycolor = jt
              }
            },
            metadata: Jt
          }, Qt, Ct), (0, vt.i)(null, tt = {
            value: jt
          }, qt, {
            kind: "class",
            name: jt.name,
            metadata: Jt
          }, null, Kt), jt = tt.value, Jt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Jt
          }), (0, vt.l)(jt, Kt)
        })(), jt
      })(),
      ZD = (() => {
        let tt, jt, bt = [mW({
            ns: KD,
            name: "build"
          })],
          dt = [];
        jt = class {
          constructor() {
            this.item = []
          }
        };
        return (0, vt.n)(jt, "ThreeMfBuild"), (() => {
          const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vt.i)(null, tt = {
            value: jt
          }, bt, {
            kind: "class",
            name: jt.name,
            metadata: qt
          }, null, dt), jt = tt.value, qt && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qt
          }), (0, vt.l)(jt, dt)
        })(), jt
      })(),
      PD = (() => {
        let tt, jt, bt, dt, qt, Kt = [mW({
            ns: KD,
            name: "item"
          })],
          Wt = [],
          Dt = [],
          Qt = [],
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        jt = class {
          constructor(tt, jt, bt) {
            this.objectid = (0, vt.l)(this, Dt, void 0), this.transform = ((0, vt.l)(this, Qt), (0, vt.l)(this, Ct, void 0)), this.partnumber = ((0, vt.l)(this, Jt), (0, vt.l)(this, Vt, void 0)), this.metadatagroup = (0, vt.l)(this, pt), this.objectid = tt, this.transform = jt, this.partnumber = bt
          }
        };
        return (0, vt.n)(jt, "ThreeMfItem"), (() => {
          const It = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          bt = [UW({
            name: "objectid"
          })], dt = [UW({
            name: "transform",
            formatter: YD
          })], qt = [UW({
            name: "partnumber"
          })], (0, vt.i)(null, null, bt, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: tt => "objectid" in tt,
              get: tt => tt.objectid,
              set: (tt, jt) => {
                tt.objectid = jt
              }
            },
            metadata: It
          }, Dt, Qt), (0, vt.i)(null, null, dt, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: tt => "transform" in tt,
              get: tt => tt.transform,
              set: (tt, jt) => {
                tt.transform = jt
              }
            },
            metadata: It
          }, Ct, Jt), (0, vt.i)(null, null, qt, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: tt => "partnumber" in tt,
              get: tt => tt.partnumber,
              set: (tt, jt) => {
                tt.partnumber = jt
              }
            },
            metadata: It
          }, Vt, pt), (0, vt.i)(null, tt = {
            value: jt
          }, Kt, {
            kind: "class",
            name: jt.name,
            metadata: It
          }, null, Wt), jt = tt.value, It && Object.defineProperty(jt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: It
          }), (0, vt.l)(jt, Wt)
        })(), jt
      })();
    class uD {
      constructor(tt, jt) {
        this._object = new MD(tt, jt)
      }
      withName(tt) {
        return this._object.name = tt, this
      }
      withThumbnail(tt) {
        return this._object.thumbnail = tt, this
      }
      withProperty(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = tt, this._object.id = jt, this
      }
      build() {
        return this._object
      }
      reset(tt, jt) {
        this._object = new MD(tt, jt)
      }
    }
    class gD extends uD {
      constructor(tt) {
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aD.model), this._object.content = new UD
      }
      withComponent(tt, jt) {
        return this._object.content.component.push(new GD(tt, jt)), this
      }
    }
    class XD extends uD {
      constructor(tt) {
        super(tt, aD.model)
      }
      withPostProcessHandlers(tt, jt) {
        return this._vh = tt, this._th = jt, this
      }
      withData(tt) {
        return this._object.content = this._buildMesh(tt), this
      }
      withMaterial(tt, jt) {
        return this._object.pid = tt, this._object.pindex = jt, this
      }
      _buildMesh(tt) {
        const jt = this._buildVertices(tt.positions),
          bt = this._buildTriangle(tt.indices);
        return new HD(jt, bt)
      }
      _buildVertices(tt) {
        const jt = new cD;
        if (tt)
          for (let bt = 0; bt < tt.length;) {
            const dt = tt[bt++],
              qt = tt[bt++],
              Kt = tt[bt++];
            let Wt = new sD(dt, qt, Kt);
            this._vh && (Wt = this._vh(Wt)), jt.vertex.push(Wt)
          }
        return jt
      }
      _buildTriangle(tt) {
        const jt = new mD;
        if (tt)
          for (let bt = 0; bt < tt.length;) {
            const dt = tt[bt++],
              qt = tt[bt++],
              Kt = tt[bt++];
            let Wt = new eD(dt, qt, Kt);
            this._th && (Wt = this._th(Wt)), jt.triangle.push(Wt)
          }
        return jt
      }
    }
    class ED {
      constructor(tt) {
        this._m = new xD(tt)
      }
      withColor(tt, jt) {
        this._m.base = this._m.base ?? [];
        let bt = this._m.base.find((jt => jt.name.toLowerCase() === tt.toLowerCase()));
        return bt ? (bt.displaycolor = this._rgbaToHex(jt), this) : (bt = new hD(tt, this._rgbaToHex(jt)), this._m.base.push(bt), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(tt) {
        const jt = tt => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(tt, 1 / 2.2)))),
          bt = jt(tt.r).toString(16).padStart(2, "0").toUpperCase(),
          dt = jt(tt.g).toString(16).padStart(2, "0").toUpperCase(),
          qt = jt(tt.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof tt.a) {
          return `#${bt}${dt}${qt}${Math.round(Math.min(255,Math.max(0,255*tt.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${bt}${dt}${qt}`
      }
    }
    class FD {
      constructor() {
        this._model = new ND, this._objects = new Map
      }
      withMetaData(tt, jt, bt, dt) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new vD(tt, jt, bt, dt)), this
      }
      withMaterial(tt) {
        return tt instanceof ED && (tt = tt.build()), tt && (this._model.resources = this._model.resources ?? new SD, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(tt)), this
      }
      withMesh(tt) {
        return tt instanceof XD && (tt = tt.build()), this._model.resources = this._model.resources ?? new SD, this._model.resources.object.push(tt), this
      }
      withComponents(tt) {
        return tt instanceof gD && (tt = tt.build()), this._model.resources = this._model.resources ?? new SD, this._model.resources.object.push(tt), this
      }
      withBuild(tt, jt, bt) {
        return this._model.build = this._model.build ?? new ZD, this._model.build.item?.push(new PD(tt, jt, bt)), this
      }
      withUnit(tt) {
        return this._model.unit = tt, this
      }
      reset() {
        return this._model = new ND, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    FD.KnownMetaSet = new Set(ND.KnownMeta.map((tt => tt.toLowerCase())));
    class yD {
      withContentType(tt) {
        this._cts || (this._cts = new rD);
        const jt = this._cts.items;
        return jt.some((jt => jt.ext === tt.ext && jt.ct === tt.ct)) || jt.push(tt), this
      }
      withRelationship(tt) {
        this._rs || (this._rs = new RD);
        const jt = this._rs.items;
        return jt.some((jt => jt.id === tt.id)) || jt.push(tt), this.withContentType(new iD("rels", JD.Relationships)), this
      }
      withModel(tt) {
        return tt instanceof FD && (tt = tt.build()), this._m = tt, this.withContentType(new iD("model", JD.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const tt = `${pD}${ID}`;
        if (!this._rs) {
          const jt = `/${tt}`;
          this.withRelationship(new zD("rel0", oD.ThreeDimModel, jt))
        }
        return new lD(this._cts, this._rs, this._m)
      }
    }
    class LD {
      constructor(tt) {
        this._o = tt
      }
      get options() {
        return this._o
      }
      async serializeAsync(tt) {
        const jt = await this.ensureZipLibReadyAsync();
        if (!jt) return;
        const bt = jt.Zip,
          dt = jt.ZipDeflate;
        if (!bt || !dt) throw new Error("fflate Zip / ZipDeflate not available");
        const qt = function(tt, jt, bt) {
          const qt = new dt(jt, {
            level: 6
          });
          tt.add(qt);
          const Kt = function(tt) {
              return {
                push: (jt, bt) => tt.push(jt, bt)
              }
            }(qt),
            Wt = new qD(Kt),
            Dt = new bD(Wt).dec("1.0", "UTF-8");
          new AW(Dt).serialize(bt), Wt.finish()
        };
        for (var Kt = arguments.length, Wt = new Array(Kt > 1 ? Kt - 1 : 0), Dt = 1; Dt < Kt; Dt++) Wt[Dt - 1] = arguments[Dt];
        const Qt = this.toDocument(...Wt);
        if (!Qt) return;
        const Ct = new bt(tt);
        qt(Ct, nD, Qt.contentTypes), qt(Ct, `${VD}${TD}`, Qt.relationships), qt(Ct, `${pD}${ID}`, Qt.model), Ct.end()
      }
      toDocument() {
        const tt = (new FD).withUnit(this._o?.unit ?? DD.millimeter);
        if (this.options.metadata)
          for (const qt in this.options.metadata) tt.withMetaData(qt, this.options.metadata[qt]);
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return (new yD).withModel(this.toModel(tt, ...bt)).build()
      }
    }
    class kD {
      static async SerializeToMemoryAsync(tt) {
        const jt = new Array;
        let bt = 0;
        for (var dt = arguments.length, qt = new Array(dt > 1 ? dt - 1 : 0), Kt = 1; Kt < dt; Kt++) qt[Kt - 1] = arguments[Kt];
        if (await tt.serializeAsync((function(tt, dt, qt) {
            jt.push(dt), bt += dt.length
          }), ...qt), !bt) return;
        const Wt = new Uint8Array(bt);
        let Dt = 0;
        for (const Qt of jt) Wt.set(Qt, Dt), Dt += Qt.length;
        return Wt
      }
    }
    class fD {}
    fD.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class wD {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = tt, this._to = jt, this._step = bt, this._i = tt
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
    class AD extends LD {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...AD.DefaultOptions,
          ...tt
        })
      }
      toModel(tt) {
        for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
        bt = bt.filter((tt => tt instanceof Jd.c || tt instanceof It.b));
        const qt = new wD,
          Kt = tt,
          Wt = new Map,
          Dt = this.options.exportInstances ? [] : null;
        for (let Qt = 0; Qt < bt.length; Qt++) {
          const tt = bt[Qt];
          if (tt instanceof It.b) {
            Dt?.push(tt);
            continue
          }
          const jt = tt.name || `mesh${Qt}`,
            dt = tt.getWorldMatrix(),
            Ct = this._handleBabylonTo3mfMatrixTransformToRef(dt, BD.Zero()),
            Jt = tt.kN;
          if (void 0 === Jt) continue;
          const Vt = 1 == Jt.length;
          for (let bt = 0; bt < Jt.length; bt++) {
            const dt = Jt[bt],
              Dt = this._extractSubMesh(tt, dt);
            if (Dt) {
              const tt = Vt ? `${jt}` : `${jt}_${bt}`,
                Qt = new XD(qt.next()).withData(Dt).withName(tt).build();
              Kt.withMesh(Qt), Kt.withBuild(Qt.id, Ct), Wt.set(dt, Qt)
            }
          }
        }
        if (Dt && Dt.length) {
          const tt = this._groupBy(Dt, (tt => tt.VWt));
          for (const [jt, bt] of Array.from(tt.entries()))
            if (bt && bt.length)
              for (let tt = 0; tt < bt.length; tt++) {
                const dt = bt[tt].getWorldMatrix(),
                  qt = jt.kN;
                for (let tt = 0; tt < qt.length; tt++) {
                  const jt = qt[tt],
                    bt = Wt.get(jt);
                  bt && Kt.withBuild(bt.id, this._handleBabylonTo3mfMatrixTransformToRef(dt, BD.Zero()))
                }
              }
        }
        return Kt.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const tt = globalThis;
          return tt.fflate || await qt.Tools.LoadScriptAsync(fD.FFLATEUrl), tt.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(tt, jt) {
        const bt = tt.WWt();
        if (!bt) return;
        const dt = tt.getVerticesData(AD._PositionKind);
        if (!dt) return;
        if (0 == jt.indexStart && jt.indexCount == bt.length) return {
          positions: dt,
          indices: bt
        };
        const qt = jt.indexStart,
          Kt = new Map,
          Wt = [],
          Dt = new Uint32Array(jt.indexCount);
        for (let Qt = 0; Qt < jt.indexCount; Qt++) {
          const tt = bt[qt + Qt];
          let jt = Kt.get(tt);
          if (void 0 === jt) {
            jt = Kt.size, Kt.set(tt, jt);
            const bt = 3 * tt;
            Wt.push(dt[bt], dt[bt + 1], dt[bt + 2])
          }
          Dt[Qt] = jt
        }
        return {
          positions: new Float32Array(Wt),
          indices: Dt
        }
      }
      _groupBy(tt, jt) {
        const bt = new Map;
        for (const dt of tt) {
          const tt = jt(dt),
            qt = bt.get(tt);
          qt ? qt.push(dt) : bt.set(tt, [dt])
        }
        return bt
      }
      _handleBabylonTo3mfMatrixTransformToRef(tt, jt) {
        const bt = tt.multiplyToRef(AD._R_BJS_TO_3MF, ht.c.Zero()).m;
        return jt.values = [bt[0], bt[1], bt[2], bt[4], bt[5], bt[6], bt[8], bt[9], bt[10], bt[12], bt[13], bt[14]], jt
      }
    }
    AD.DefaultOptions = {
      unit: DD.meter,
      exportInstances: !1
    }, AD._PositionKind = "position", AD._R_BJS_TO_3MF = ht.c.RotationX(Math.PI / 2).multiply(ht.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);