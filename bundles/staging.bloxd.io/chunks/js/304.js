export const id = 304;
export const ids = [304, 305];
export const modules = {
  44358: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      d: () => ax
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40666),
      bx = gx(40779),
      Fx = gx(44362),
      fx = gx(44328),
      zx = gx(40711);
    let kx = (() => {
        var xx;
        let px, gx, fx = Fx.c,
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        return xx = class extends fx {
          constructor(xx, px, gx, Px) {
            super(xx, gx, Px), this.groundColor = (0, Zx.l)(this, zx, new bx.b(0, 0, 0)), this.direction = ((0, Zx.l)(this, kx), (0, Zx.l)(this, sx, void 0)), (0, Zx.l)(this, ax), this.direction = px || Ux.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(xx) {
            return this.direction = Ux.o.Normalize(xx.subtract(Ux.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(xx, px) {
            const gx = Ux.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", gx.x, gx.y, gx.z, 0, px), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), px), this
          }
          transferToNodeMaterialEffect(xx, px) {
            const gx = Ux.o.Normalize(this.direction);
            return xx.setFloat3(px, gx.x, gx.y, gx.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ux.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Fx.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(xx, px) {
            xx["HEMILIGHT" + px] = !0
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(fx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.p)()], gx = [(0, Px.H)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "groundColor" in xx,
              get: xx => xx.groundColor,
              set: (xx, px) => {
                xx.groundColor = px
              }
            },
            metadata: Ux
          }, zx, kx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: xx => "direction" in xx,
              get: xx => xx.direction,
              set: (xx, px) => {
                xx.direction = px
              }
            },
            metadata: Ux
          }, sx, ax), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      sx = !1;

    function ax() {
      sx || (sx = !0, fx.b.AddNodeConstructor("Light_Type_3", ((xx, px) => () => new kx(xx, Ux.o.Zero(), px))), (0, zx.f)("BABYLON.HemisphericLight", kx))
    }
  },
  41373: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41376);
    class Px {
      static GetPlanes(xx) {
        const px = [];
        for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
        return Px.GetPlanesToRef(xx, px), px
      }
      static GetNearPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[2], px.normal.y = gx[7] + gx[6], px.normal.z = gx[11] + gx[10], px.d = gx[15] + gx[14], px.normalize()
      }
      static GetFarPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[2], px.normal.y = gx[7] - gx[6], px.normal.z = gx[11] - gx[10], px.d = gx[15] - gx[14], px.normalize()
      }
      static GetLeftPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[0], px.normal.y = gx[7] + gx[4], px.normal.z = gx[11] + gx[8], px.d = gx[15] + gx[12], px.normalize()
      }
      static GetRightPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[0], px.normal.y = gx[7] - gx[4], px.normal.z = gx[11] - gx[8], px.d = gx[15] - gx[12], px.normalize()
      }
      static GetTopPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[1], px.normal.y = gx[7] - gx[5], px.normal.z = gx[11] - gx[9], px.d = gx[15] - gx[13], px.normalize()
      }
      static GetBottomPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[1], px.normal.y = gx[7] + gx[5], px.normal.z = gx[11] + gx[9], px.d = gx[15] + gx[13], px.normalize()
      }
      static GetPlanesToRef(xx, px) {
        Px.GetNearPlaneToRef(xx, px[0]), Px.GetFarPlaneToRef(xx, px[1]), Px.GetLeftPlaneToRef(xx, px[2]), Px.GetRightPlaneToRef(xx, px[3]), Px.GetTopPlaneToRef(xx, px[4]), Px.GetBottomPlaneToRef(xx, px[5])
      }
      static IsPointInFrustum(xx, px) {
        for (let gx = 0; gx < 6; gx++)
          if (px[gx].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  41376: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(40666);
    class Px {
      constructor(xx, px, gx, Px) {
        this.normal = new Zx.o(xx, px, gx), this.d = Px
      }
      dbx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let px = 0;
        return 0 !== xx && (px = 1 / xx), this.normal.x *= px, this.normal.y *= px, this.normal.z *= px, this.d *= px, this
      }
      transform(xx) {
        const px = Px._TmpMatrix;
        xx.invertToRef(px);
        const gx = px.m,
          Zx = this.normal.x,
          Ux = this.normal.y,
          bx = this.normal.z,
          Fx = this.d,
          fx = Zx * gx[0] + Ux * gx[1] + bx * gx[2] + Fx * gx[3],
          zx = Zx * gx[4] + Ux * gx[5] + bx * gx[6] + Fx * gx[7],
          kx = Zx * gx[8] + Ux * gx[9] + bx * gx[10] + Fx * gx[11],
          sx = Zx * gx[12] + Ux * gx[13] + bx * gx[14] + Fx * gx[15];
        return new Px(fx, zx, kx, sx)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, px, gx) {
        const Zx = px.x - xx.x,
          Px = px.y - xx.y,
          Ux = px.z - xx.z,
          bx = gx.x - xx.x,
          Fx = gx.y - xx.y,
          fx = gx.z - xx.z,
          zx = Px * fx - Ux * Fx,
          kx = Ux * bx - Zx * fx,
          sx = Zx * Fx - Px * bx,
          ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
        let wx;
        return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, px) {
        return Zx.o.Dot(this.normal, xx) <= px
      }
      signedDistanceTo(xx) {
        return Zx.o.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Px(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, px, gx) {
        const Zx = new Px(0, 0, 0, 0);
        return Zx.copyFromPoints(xx, px, gx), Zx
      }
      static FromPositionAndNormal(xx, px) {
        const gx = new Px(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, px, gx)
      }
      static FromPositionAndNormalToRef(xx, px, gx) {
        return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, px, gx) {
        const Px = -(px.x * xx.x + px.y * xx.y + px.z * xx.z);
        return Zx.o.Dot(gx, px) + Px
      }
    }
    Px._TmpMatrix = Zx.b.Identity()
  },
  41721: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx, Zx) {
        this.x = xx, this.y = px, this.width = gx, this.height = Zx
      }
      toGlobal(xx, px) {
        return new Zx(this.x * xx, this.y * px, this.width * xx, this.height * px)
      }
      toGlobalToRef(xx, px, gx) {
        return gx.x = this.x * xx, gx.y = this.y * px, gx.width = this.width * xx, gx.height = this.height * px, this
      }
      clone() {
        return new Zx(this.x, this.y, this.width, this.height)
      }
    }
  },
  42396: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(42401);
    const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(px) : null;
    class Ux {
      static DeepCopy(xx, px, gx, Ux) {
        let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Fx = function(xx) {
          const px = [];
          do {
            const gx = Object.getOwnPropertyNames(xx);
            for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return px
        }(xx);
        for (const zx of Fx) {
          if ("_" === zx[0] && (!Ux || -1 === Ux.indexOf(zx))) continue;
          if (zx.endsWith("Observable")) continue;
          if (gx && -1 !== gx.indexOf(zx)) continue;
          const Fx = xx[zx],
            kx = typeof Fx;
          if ("function" !== kx) try {
            if ("object" === kx)
              if (Fx instanceof Uint8Array) px[zx] = Uint8Array.from(Fx);
              else if (Fx instanceof Array) {
              if (px[zx] = [], Fx.length > 0)
                if ("object" == typeof Fx[0])
                  for (let xx = 0; xx < Fx.length; xx++) {
                    const gx = Px(Fx[xx], px, bx); - 1 === px[zx].indexOf(gx) && px[zx].push(gx)
                  } else px[zx] = Fx.slice(0)
            } else px[zx] = Px(Fx, px, bx);
            else px[zx] = Fx
          } catch (fx) {
            Zx.c.Warn(fx.message)
          }
        }
      }
    }
  },
  41539: (xx, px, gx) => {
    function Zx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const px = 16 * Math.random() | 0;
        return ("x" === xx ? px : 3 & px | 8).toString(16)
      }))
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42401: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      static _CheckLimit(xx, px) {
        let gx = Zx._LogLimitOutputs[xx];
        return gx ? gx.current++ : (gx = {
          limit: px,
          current: 1
        }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
      }
      static _GenerateLimitMessage(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = Zx._LogLimitOutputs[xx];
        if (!gx || !Zx.MessageLimitReached) return;
        const Px = this._Levels[px];
        gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
      }
      static _AddLogEntry(xx) {
        Zx._LogCache = xx + Zx._LogCache, Zx.OnNewCacheEntry && Zx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const px = xx => xx < 10 ? "0" + xx : "" + xx,
          gx = new Date;
        return "[" + px(gx.getHours()) + ":" + px(gx.getMinutes()) + ":" + px(gx.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, px) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Px = Array.isArray(px) ? px[0] : px;
        if (void 0 !== gx && !Zx._CheckLimit(Px, gx)) return;
        const Ux = Zx._FormatMessage(Px),
          bx = this._Levels[xx],
          Fx = Array.isArray(px) ? px.slice(1) : [];
        bx.logFunc && bx.logFunc("BJS - " + Ux, ...Fx);
        const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
        Zx._AddLogEntry(fx), Zx._GenerateLimitMessage(Px, xx)
      }
      static get LogCache() {
        return Zx._LogCache
      }
      static ClearLogCache() {
        Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx.errorsCount = 0
      }
      static set LogLevels(xx) {
        Zx.Log = Zx._LogDisabled, Zx.Warn = Zx._LogDisabled, Zx.Error = Zx._LogDisabled;
        const px = [Zx.MessageLogLevel, Zx.WarningLogLevel, Zx.ErrorLogLevel];
        for (const gx of px)
          if ((xx & gx) === gx) {
            const xx = this._Levels[gx];
            Zx[xx.name] = Zx._LogEnabled.bind(Zx, gx)
          }
      }
    }
    Zx.NoneLogLevel = 0, Zx.MessageLogLevel = 1, Zx.WarningLogLevel = 2, Zx.ErrorLogLevel = 4, Zx.AllLogLevel = 7, Zx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], Zx.errorsCount = 0, Zx.Log = Zx._LogEnabled.bind(Zx, Zx.MessageLogLevel), Zx.Warn = Zx._LogEnabled.bind(Zx, Zx.WarningLogLevel), Zx.Error = Zx._LogEnabled.bind(Zx, Zx.ErrorLogLevel)
  },
  67610: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CreateScreenshot: () => Qx,
      CreateScreenshotAsync: () => Kx,
      CreateScreenshotForFrameGraphAsync: () => Vx,
      CreateScreenshotUsingRenderTarget: () => tx,
      CreateScreenshotUsingRenderTargetAsync: () => Ox,
      CreateScreenshotWithResizeAsync: () => Wx,
      RegisterScreenshotTools: () => ux,
      ScreenshotTools: () => Gx
    });
    var Zx = gx(44572),
      Px = gx(57253),
      Ux = gx(57221),
      bx = gx(44143),
      Fx = gx(57230),
      fx = gx(40687),
      zx = gx(40666);
    class kx extends Fx.g {
      static _GetDefines(xx) {
        if (!xx) return null;
        return xx.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(xx, px) {
        xx ? (this._webGPUReady = !0, px.push(Promise.all([gx.e(735).then((() => gx(67847))), gx.e(736).then((() => gx(67849)))]))) : px.push(Promise.all([gx.e(737).then((() => gx(67858))), gx.e(738).then((() => gx(67860)))]))
      }
      constructor(xx) {
        const px = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fx.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: kx.VertexUrl,
          fragmentShader: kx.FragmentUrl,
          uniforms: kx.Uniforms
        };
        super({
          ...px,
          defines: kx._GetDefines(px.engine)
        }), this.texelSize = new zx.m(0, 0)
      }
      bind() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(xx), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    kx.VertexUrl = "fxaa", kx.FragmentUrl = "fxaa", kx.Uniforms = ["texelSize"];
    class sx extends Ux.e {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Px = arguments.length > 3 ? arguments[3] : void 0,
          Ux = arguments.length > 4 ? arguments[4] : void 0,
          bx = arguments.length > 5 ? arguments[5] : void 0,
          Fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const fx = {
          uniforms: kx.Uniforms,
          size: "number" === typeof px ? px : void 0,
          camera: gx,
          samplingMode: Px || Zx.e.BILINEAR_SAMPLINGMODE,
          engine: Ux,
          reusable: bx,
          textureType: Fx,
          ...px
        };
        super(xx, kx.FragmentUrl, {
          effectWrapper: "number" !== typeof px && px.effectWrapper ? void 0 : new kx(xx, Ux, fx),
          ...fx
        }), this.onApplyObservable.add((xx => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(xx, px, gx, Zx) {
        return bx.e.Parse((() => new sx(xx.name, xx.options, px, xx.renderTargetSamplingMode, gx.uN(), xx.reusable)), xx, gx, Zx)
      }
    }
    var ax = gx(42401),
      wx = gx(44214),
      Nx = gx(57260),
      lx = gx(57245),
      Ix = gx(44018);
    const cx = 0;
    class vx {
      constructor(xx, px, gx) {
        this.name = xx, this._parentTask = px, this._context = gx, this.disabled = !1
      }
      setInitializeFunc(xx) {
        this._initFunc = xx
      }
      setExecuteFunc(xx) {
        this._executeFunc = xx
      }
      _execute() {
        this.disabled || this._executeFunc(this._context)
      }
      _initialize() {
        this._initFunc?.(this._context)
      }
      _isValid() {
        return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
      }
      _dispose() {}
    }
    class dx extends vx {
      static IsObjectListPass(xx) {
        return void 0 !== xx.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(xx) {
        this._objectList = xx
      }
      constructor(xx, px, gx, Zx) {
        super(xx, px, gx), this._engine = Zx
      }
      _isValid() {
        const xx = super._isValid();
        return xx || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class Yx extends vx {
      static IsRenderPass(xx) {
        return void 0 !== xx.setRenderTarget
      }
      get renderTarget() {
        return this._renderTarget
      }
      get renderTargetDepth() {
        return this._renderTargetDepth
      }
      get frameGraphRenderTarget() {
        return this._frameGraphRenderTarget
      }
      constructor(xx, px, gx, Zx) {
        super(xx, px, gx), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Zx
      }
      setRenderTarget(xx) {
        this._renderTarget = xx
      }
      setRenderTargetDepth(xx) {
        this._renderTargetDepth = xx
      }
      addDependencies(xx) {
        if (void 0 !== xx)
          if (Array.isArray(xx))
            for (const px of xx) this._dependencies.add(px);
          else this._dependencies.add(xx)
      }
      collectDependencies(xx) {
        const px = this._dependencies.keys();
        for (let gx = px.next(); !0 !== gx.done; gx = px.next()) xx.add(gx.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const gx of this._renderTarget) void 0 !== gx && xx.add(gx);
          else xx.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && xx.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(xx) {
        const px = this.frameGraphRenderTarget.renderTargetWrapper;
        if (px)
          for (const gx of xx) px.setLayerAndFaceIndex(gx.targetIndex, gx.layerIndex, gx.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const xx = super._isValid();
        return xx || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var qx = gx(40693);
    class hx {
      get name() {
        return this._name
      }
      set name(xx) {
        this._name = xx
      }
      get disabled() {
        return this._disabled
      }
      set disabled(xx) {
        this._disabled = xx
      }
      get passes() {
        return this._passes
      }
      get passesDisabled() {
        return this._passesDisabled
      }
      getClassName() {
        return "FrameGraphTask"
      }
      initAsync() {
        return Promise.resolve()
      }
      isReady() {
        return !0
      }
      dispose() {
        this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
      }
      constructor(xx, px) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new qx.d, this.onBeforeTaskExecute = new qx.d, this.onAfterTaskExecute = new qx.d, this.name = xx, this._frameGraph = px, this._reset()
      }
      _reset() {
        for (const xx of this._passes) xx._dispose();
        for (const xx of this._passesDisabled) xx._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(xx, px) {
        px ? this._passesDisabled.push(xx) : this._passes.push(xx)
      }
      _checkTask() {
        let xx, px = null,
          gx = null;
        for (const Fx of this._passes) {
          const Zx = Fx._isValid();
          if (Zx) throw new Error(`Pass "${Fx.name}" is not valid. ${Zx}`);
          if (Yx.IsRenderPass(Fx)) {
            const xx = Array.isArray(Fx.renderTarget) ? Fx.renderTarget : [Fx.renderTarget];
            px = [];
            for (const gx of xx) void 0 !== gx && px.push(this._frameGraph.textureManager.getTextureFromHandle(gx));
            gx = void 0 !== Fx.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Fx.renderTargetDepth) : null
          } else dx.IsObjectListPass(Fx) && (xx = Fx.objectList)
        }
        let Zx, Px = null,
          Ux = [],
          bx = null;
        for (const Fx of this._passesDisabled) {
          const xx = Fx._isValid();
          if (xx) throw new Error(`Pass "${Fx.name}" is not valid. ${xx}`);
          if (Yx.IsRenderPass(Fx)) {
            const xx = Array.isArray(Fx.renderTarget) ? Fx.renderTarget : [Fx.renderTarget];
            Px = [];
            for (const px of xx) void 0 !== px && Px.push(this._frameGraph.textureManager.getTextureFromHandle(px));
            Ux = xx, bx = void 0 !== Fx.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Fx.renderTargetDepth) : null
          } else dx.IsObjectListPass(Fx) && (Zx = Fx.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(px, Px)) {
            let xx = !0;
            for (const px of Ux)
              if (void 0 !== px && !this._frameGraph.textureManager.isHistoryTexture(px)) {
                xx = !1;
                break
              } if (!xx) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (gx !== bx && null !== bx) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (xx !== Zx && null !== Zx) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const xx = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const px of xx) px._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const xx of this._passes) xx._initialize();
          for (const xx of this._passesDisabled) xx._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(xx, px) {
        if (null === xx || null === px) return xx === px;
        if (xx.length !== px.length) return !1;
        for (let gx = 0; gx < xx.length; gx++)
          if (xx[gx] !== px[gx]) return !1;
        return !0
      }
    }
    class nx extends hx {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(xx) {
        this.postProcess.alphaMode = xx
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(xx, px, gx) {
        super(xx, px), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = gx, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const Zx = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (Zx && (Zx.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Zx), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), Zx) {
          const xx = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Zx);
          this._sourceWidth = xx.width, this._sourceHeight = xx.height
        }
        const Px = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = Px.size.width, this._outputHeight = Px.size.height;
        const Ux = this._frameGraph.addRenderPass(this.name);
        if (Ux.depthReadOnly = this.depthReadOnly, Ux.stencilReadOnly = this.stencilReadOnly, Ux.addDependencies(this.sourceTexture), Ux.setRenderTarget(this.outputTexture), Ux.setRenderTargetDepth(this.depthAttachmentTexture), Ux.setExecuteFunc((xx => {
            xx.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && xx.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), px?.(xx), this.viewport && xx.setViewport(this.viewport), xx.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && xx.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), gx?.(xx), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), xx.restoreDefaultFramebuffer(), xx.popDebugGroup()
          })), !xx) {
          const xx = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          xx.depthReadOnly = this.depthReadOnly, xx.stencilReadOnly = this.stencilReadOnly, xx.addDependencies(this.sourceTexture), xx.setRenderTarget(this.outputTexture), xx.setRenderTargetDepth(this.depthAttachmentTexture), xx.setExecuteFunc((xx => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && xx.setViewport(this.viewport), xx.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Ux
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class ox extends nx {
      constructor(xx, px, gx) {
        super(xx, px, gx || new kx(xx, px.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Zx = super.record(xx, px, gx);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Zx
      }
    }
    var Lx = gx(57256);
    class Tx extends nx {
      constructor(xx, px, gx) {
        super(xx, px, gx || new Lx.f(xx, px.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var Cx = gx(44208),
      Hx = gx(44288),
      Bx = gx(44254),
      ex = gx(44358),
      Xx = gx(40779);
    class yx {
      getRenderCamera(xx) {
        if (this._renderCamera) return this._renderCamera;
        {
          let px;
          return px = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, xx && px && px.isRigCamera ? px.rigParent : px
        }
      }
      setRenderCamera(xx) {
        this._renderCamera = xx
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new ex.c("shared gizmo light", new zx.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Xx.b.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == yx._DefaultUtilityLayer ? yx._CreateDefaultUtilityLayerFromScene(fx.b.LastCreatedScene) : yx._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(xx) {
        return yx._DefaultUtilityLayer = new yx(xx), yx._DefaultUtilityLayer.originalScene.sG.addOnce((() => {
          yx._DefaultUtilityLayer = null
        })), yx._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == yx._DefaultKeepDepthUtilityLayer ? yx._CreateDefaultKeepUtilityLayerFromScene(fx.b.LastCreatedScene) : yx._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(xx) {
        return yx._DefaultKeepDepthUtilityLayer = new yx(xx), yx._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, yx._DefaultKeepDepthUtilityLayer.originalScene.sG.addOnce((() => {
          yx._DefaultKeepDepthUtilityLayer = null
        })), yx._DefaultKeepDepthUtilityLayer
      }
      constructor(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = xx, this.handleEvents = px, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new qx.d, this.utilityLayerScene = new Cx.d(xx.uN(), {
          virtual: !0,
          useFloatingOrigin: xx.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = xx.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), px && (this._originalPointerObserver = xx.onPrePointerObservable.add((px => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && px.type !== Hx.e.POINTERMOVE && px.type !== Hx.e.POINTERUP && px.type !== Hx.e.POINTERDOWN && px.type !== Hx.e.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = xx.pointerX, this.utilityLayerScene.pointerY = xx.pointerY;
          const gx = px.event;
          if (xx.isPointerCaptured(gx.pointerId)) return void(this._pointerCaptures[gx.pointerId] = !1);
          const Zx = gx => {
              let Zx;
              if (px.nearInteractionPickingInfo) Zx = px.nearInteractionPickingInfo.pickedMesh.pG() == gx ? px.nearInteractionPickingInfo : new Bx.d;
              else if (gx !== this.utilityLayerScene && px.originalPickingInfo) Zx = px.originalPickingInfo;
              else {
                let Px = null;
                this._renderCamera && (Px = gx._activeCamera, gx._activeCamera = this._renderCamera, px.ray = null), Zx = px.ray ? gx.pickWithRay(px.ray) : gx.Cw(xx.pointerX, xx.pointerY), Px && (gx._activeCamera = Px)
              }
              return Zx
            },
            Px = Zx(this.utilityLayerScene);
          if (!px.ray && Px && (px.ray = Px.ray), px.originalPickingInfo?.aimTransform && Px && (Px.aimTransform = px.originalPickingInfo.aimTransform, Px.gripTransform = px.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(px), this.onlyCheckPointerDownEvents && px.type != Hx.e.POINTERDOWN) return px.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Hx.h(px.type, px.event, Px), px.type), void(px.type === Hx.e.POINTERUP && this._pointerCaptures[gx.pointerId] && (this._pointerCaptures[gx.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Px && Px.hit && (px.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Hx.h(px.type, px.event, Px), px.type), px.skipOnPointerObservable = !0);
          else {
            const gx = Zx(xx),
              Ux = px.event;
            gx && Px && (0 === Px.distance && gx.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(gx.pickedMesh) ? (this._notifyObservers(px, gx, Ux), px.skipOnPointerObservable = !0) : px.type === Hx.e.POINTERDOWN ? (this._pointerCaptures[Ux.pointerId] = !0, this._notifyObservers(px, gx, Ux)) : px.type !== Hx.e.POINTERMOVE && px.type !== Hx.e.POINTERUP || (this._lastPointerEvents[Ux.pointerId] && (this.onPointerOutObservable.notifyObservers(Ux.pointerId), delete this._lastPointerEvents[Ux.pointerId]), this._notifyObservers(px, gx, Ux)) : !this._pointerCaptures[Ux.pointerId] && (Px.distance < gx.distance || 0 === gx.distance) ? (this._notifyObservers(px, Px, Ux), px.skipOnPointerObservable || (px.skipOnPointerObservable = Px.distance > 0)) : !this._pointerCaptures[Ux.pointerId] && Px.distance >= gx.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(gx.pickedMesh) ? (this._notifyObservers(px, gx, Ux), px.skipOnPointerObservable = !0) : (px.type !== Hx.e.POINTERMOVE && px.type !== Hx.e.POINTERUP || this._lastPointerEvents[Ux.pointerId] && (this.onPointerOutObservable.notifyObservers(Ux.pointerId), delete this._lastPointerEvents[Ux.pointerId]), this._notifyObservers(px, Px, Ux))), px.type === Hx.e.POINTERUP && this._pointerCaptures[Ux.pointerId] && (this._pointerCaptures[Ux.pointerId] = !1))
          }
        })), this._originalPointerObserver && xx.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, gx || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((xx => {
          this.shouldRender && xx == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.sG.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(xx, px, gx) {
        xx.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Hx.h(xx.type, xx.event, px), xx.type), this._lastPointerEvents[gx.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const xx = this.utilityLayerScene.activeCamera.pG(),
            px = this.utilityLayerScene.activeCamera;
          px._scene = this.utilityLayerScene, px.leftCamera && (px.leftCamera._scene = this.utilityLayerScene), px.rightCamera && (px.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), px._scene = xx, px.leftCamera && (px.leftCamera._scene = xx), px.rightCamera && (px.rightCamera._scene = xx)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.sG.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    yx._DefaultUtilityLayer = null, yx._DefaultKeepDepthUtilityLayer = null;
    const Dx = {
      FindMainCamera: function(xx) {
        return xx.findMainCamera()
      },
      FindMainObjectRenderer: function(xx) {
        return xx.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = xx.Rl,
          Zx = new yx(gx, px, !0);
        Zx.utilityLayerScene.activeCamera = gx.activeCamera;
        let Px = Dx.FindMainCamera(gx.frameGraph);
        !Px && gx.cameras.length > 0 && (Px = gx.cameras[0]), Px && (Zx.setRenderCamera(Px), Zx.utilityLayerScene.activeCamera = Px);
        const Ux = gx.onAfterRenderObservable.add((() => {
          Zx.render()
        }));
        return Zx.utilityLayerScene.sG.addOnce((() => {
          gx.onAfterRenderObservable.remove(Ux)
        })), Zx
      }
    };
    let Jx = null;

    function Qx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 ? arguments[6] : void 0,
        Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: zx,
        width: kx
      } = Mx(xx, px, gx);
      if (!zx || !kx) return void ax.c.Error("Invalid 'size' parameter !");
      const sx = px.pG();
      let Nx = sx.activeCamera !== px;
      if (sx.frameGraph) {
        const xx = Dx.FindMainObjectRenderer(sx.frameGraph);
        xx && (Nx = xx.camera !== px)
      }
      Nx ? tx(xx, px, gx, (xx => {
        if (Ux) {
          const px = new Blob([xx]);
          wx.e.DownloadBlob(px), Zx && Zx("")
        } else Zx && Zx(xx)
      }), Px, 1, xx.getCreationOptions().antialias, void 0, void 0, void 0, void 0, bx) : xx.onEndFrameObservable.addOnce((() => {
        Jx || (Jx = document.createElement("canvas")), Jx.width = kx, Jx.height = zx;
        const px = Jx.getContext("2d"),
          gx = xx.getRenderingCanvas();
        if (!px || !gx) return void ax.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Nx = gx.width,
          lx = gx.height,
          Ix = Jx.width,
          cx = Jx.height,
          vx = Ix / Nx,
          dx = cx / lx,
          Yx = Fx ? Math.max(vx, dx) : Math.min(vx, dx),
          qx = Nx * Yx,
          hx = lx * Yx,
          nx = (Ix - qx) / 2,
          ox = (cx - hx) / 2;
        px.save(), px.fillStyle = fx ? sx.clearColor.toHexString() : "rgba(0, 0, 0, 0)", px.fillRect(0, 0, kx, zx), px.restore(), px.drawImage(gx, 0, 0, Nx, lx, nx, ox, qx, hx), Ux ? (wx.e.EncodeScreenshotCanvasData(Jx, void 0, Px, void 0, bx), Zx && Zx("")) : wx.e.EncodeScreenshotCanvasData(Jx, Zx, Px, void 0, bx)
      }))
    }
    async function Kx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Px = arguments.length > 4 ? arguments[4] : void 0,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((fx, zx) => {
        Qx(xx, px, gx, (xx => {
          "undefined" !== typeof xx ? fx(xx) : zx(new Error("Data is undefined"))
        }), Zx, Fx, Px, Ux, bx)
      }))
    }
    async function Wx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ux = arguments.length > 5 ? arguments[5] : void 0,
        bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Fx => {
        Qx(xx, px, {
          width: gx,
          height: Zx
        }, (() => {
          Fx()
        }), Px, !0, Ux, bx)
      }))
    }

    function tx(xx, px, Ux, bx) {
      let Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        zx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        kx = arguments.length > 7 ? arguments[7] : void 0,
        wx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        cx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        vx = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        dx = arguments.length > 11 ? arguments[11] : void 0,
        Yx = arguments.length > 12 ? arguments[12] : void 0,
        qx = arguments.length > 13 ? arguments[13] : void 0,
        hx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        nx = arguments.length > 15 ? arguments[15] : void 0;
      const ox = px.pG();
      if (ox.frameGraph) return void Vx(ox.frameGraph, px, Ux, Fx, fx, zx, kx, dx, qx, !bx).then((xx => {
        bx && bx(xx)
      }));
      const {
        height: Lx,
        width: Tx,
        finalWidth: Cx,
        finalHeight: Hx
      } = Mx(xx, px, Ux), Bx = {
        width: Tx,
        height: Lx
      };
      if (!Lx || !Tx) return void ax.c.Error("Invalid 'size' parameter !");
      xx.skipFrameRender = !0;
      const ex = xx.getRenderWidth,
        Xx = xx.getRenderHeight;
      xx.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && xx._currentRenderTarget ? xx._currentRenderTarget.width : Tx
      }, xx.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && xx._currentRenderTarget ? xx._currentRenderTarget.height : Lx
      }, xx.onResizeObservable.hasObservers() && xx.onResizeObservable.notifyObservers(xx);
      const yx = new Px.d("screenShot", Bx, ox, !1, !1, 0, !1, Zx.e.BILINEAR_SAMPLINGMODE, void 0, cx, void 0, void 0, void 0, fx);
      yx.renderList = ox.meshes.slice(), yx.samples = fx, yx.renderSprites = wx, yx.activeCamera = px, yx.forceLayerMaskCheck = vx, Yx?.(yx);
      const Dx = qx || Nx.DumpData,
        Jx = () => {
          ox.incrementRenderId(), ox.resetCachedMaterial(), (0, Ix.c)((() => yx.isReadyForRendering() && px.isReady(!0)), (() => {
            xx.onEndFrameObservable.addOnce((() => {
              Cx === Tx && Hx === Lx ? yx.readPixels(void 0, void 0, void 0, !1).then((xx => {
                Dx(Tx, Lx, xx, bx, Fx, kx, !0, void 0, dx), yx.dispose()
              })) : (xx.isWebGPU ? gx.e(731).then((() => gx(67813))) : gx.e(732).then((() => gx(67818)))).then((async () => await (0, lx.e)("pass", yx.getInternalTexture(), ox, void 0, void 0, void 0, Cx, Hx).then((px => {
                xx._readTexturePixels(px, Cx, Hx, -1, 0, null, !0, !1, 0, 0).then((xx => {
                  Dx(Cx, Hx, xx, bx, Fx, kx, !0, void 0, dx), px.dispose()
                }))
              }))))
            })), ox.incrementRenderId(), ox.resetCachedMaterial();
            const Zx = ox.activeCamera,
              Px = ox.activeCameras,
              Ux = px.outputRenderTarget,
              fx = ox.spritesEnabled;
            ox.activeCamera = px, ox.activeCameras = null, px.outputRenderTarget = yx, ox.spritesEnabled = wx;
            const zx = ox.meshes;
            ox.meshes = yx.renderList || ox.meshes;
            try {
              ox.render()
            } finally {
              ox.activeCamera = Zx, ox.activeCameras = Px, px.outputRenderTarget = Ux, ox.spritesEnabled = fx, ox.meshes = zx, xx.getRenderWidth = ex, xx.getRenderHeight = Xx, xx.onResizeObservable.hasObservers() && xx.onResizeObservable.notifyObservers(xx), px.getProjectionMatrix(!0), xx.skipFrameRender = !1
            }
          }), (() => {
            xx.skipFrameRender = !1, xx.getRenderWidth = ex, xx.getRenderHeight = Xx, nx?.()
          }), void 0, hx)
        };
      if (zx) {
        const xx = new sx("antialiasing", 1, ox.activeCamera);
        yx.addPostProcess(xx), xx.autoClear = !0, xx.onEffectCreatedObservable.addOnce((xx => {
          xx.isReady() ? Jx() : xx.onCompiled = () => {
            Jx()
          }
        }))
      } else Jx()
    }
    async function Ox(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 ? arguments[6] : void 0,
        Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zx = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        kx = arguments.length > 10 ? arguments[10] : void 0,
        sx = arguments.length > 11 ? arguments[11] : void 0,
        ax = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((wx, Nx) => {
        tx(xx, px, gx, (xx => {
          "undefined" !== typeof xx ? wx(xx) : Nx(new Error("Data is undefined"))
        }), Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax)
      }))
    }
    async function Vx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 ? arguments[6] : void 0,
        Fx = arguments.length > 7 ? arguments[7] : void 0,
        fx = arguments.length > 8 ? arguments[8] : void 0,
        zx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        kx = arguments.length > 10 ? arguments[10] : void 0;
      const sx = xx.engine,
        ax = xx.textureManager,
        {
          height: wx,
          width: lx,
          finalWidth: Ix,
          finalHeight: vx
        } = Mx(sx, px, gx),
        dx = {
          width: lx,
          height: wx
        },
        Yx = fx || Nx.DumpData,
        qx = xx.tasks,
        hx = qx.length,
        nx = xx.pausedExecution,
        Lx = sx.getCaps().parallelShaderCompile;
      ax.setBackBufferTextures(0, 0, {
        size: dx,
        options: {
          createMipMaps: !1,
          samples: Px,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: dx,
        options: {
          createMipMaps: !1,
          samples: Px,
          types: [0],
          formats: [sx.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let Cx = cx;
      if (Ux) {
        const px = new ox("fxaa", xx);
        px.sourceTexture = Cx, Cx = px.outputTexture, xx.addTask(px)
      }
      if (Ix !== lx || vx !== wx) {
        const px = new Tx("pass", xx);
        px.sourceTexture = Cx, px.targetTexture = xx.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Ix,
            height: vx
          },
          options: {
            createMipMaps: !1,
            types: [0],
            formats: [5],
            samples: 1,
            labels: ["screenshot_final_texture"],
            useSRGBBuffers: [!1]
          },
          sizeIsPercentage: !1
        }), Cx = px.outputTexture, xx.addTask(px)
      }
      const Hx = Dx.FindMainObjectRenderer(xx);
      let Bx = null;
      Hx && (Bx = Hx.camera, Hx.camera = px), sx.getCaps().parallelShaderCompile = void 0, await xx.buildAsync();
      const ex = kx ?? (ax.hasHistoryTextures ? 32 : 1);
      for (let Nx = 0; Nx < ex; ++Nx) xx.execute();
      xx.pausedExecution = !0, sx.getCaps().parallelShaderCompile = Lx;
      for (let Nx = hx; Nx < qx.length; ++Nx) xx.tasks[Nx].dispose();
      xx.tasks.length = hx, Hx && Bx && (Hx.camera = Bx);
      const Xx = xx.textureManager.getTextureFromHandle(Cx);
      return Xx.incrementReferences(), ax.resetBackBufferTextures(), await xx.buildAsync(), xx.pausedExecution = nx, new Promise((xx => {
        sx._readTexturePixels(Xx, Ix, vx, -1, 0, null, !0, !1, 0, 0).then((async px => {
          Xx.dispose(), Yx(Ix, vx, px, zx ? void 0 : px => xx(px), Zx, bx, !0, void 0, Fx), zx && xx(null)
        }))
      }))
    }

    function Mx(xx, px, gx) {
      let Zx = 0,
        Px = 0,
        Ux = 0,
        bx = 0;
      if ("object" === typeof gx) {
        const Fx = gx.precision ? Math.abs(gx.precision) : 1;
        gx.width && gx.height ? (Zx = gx.height * Fx, Px = gx.width * Fx) : gx.width && !gx.height ? (Px = gx.width * Fx, Zx = Math.round(Px / xx.getAspectRatio(px))) : gx.height && !gx.width ? (Zx = gx.height * Fx, Px = Math.round(Zx * xx.getAspectRatio(px))) : (Px = Math.round(xx.getRenderWidth() * Fx), Zx = Math.round(Px / xx.getAspectRatio(px))), gx.finalWidth && gx.finalHeight ? (bx = gx.finalHeight, Ux = gx.finalWidth) : gx.finalWidth && !gx.finalHeight ? (Ux = gx.finalWidth, bx = Math.round(Ux / xx.getAspectRatio(px))) : gx.finalHeight && !gx.finalWidth ? (bx = gx.finalHeight, Ux = Math.round(bx * xx.getAspectRatio(px))) : (Ux = Px, bx = Zx)
      } else isNaN(gx) || (Zx = gx, Px = gx, Ux = gx, bx = gx);
      return Px && (Px = Math.floor(Px)), Zx && (Zx = Math.floor(Zx)), Ux && (Ux = Math.floor(Ux)), bx && (bx = Math.floor(bx)), {
        height: 0 | Zx,
        width: 0 | Px,
        finalWidth: 0 | Ux,
        finalHeight: 0 | bx
      }
    }
    const Gx = {
      CreateScreenshot: Qx,
      CreateScreenshotAsync: Kx,
      CreateScreenshotWithResizeAsync: Wx,
      CreateScreenshotUsingRenderTarget: tx,
      CreateScreenshotUsingRenderTargetAsync: Ox,
      CreateScreenshotForFrameGraphAsync: Vx
    };
    let Sx = !1;

    function ux() {
      if (Sx) return;
      Sx = !0;
      wx.e.CreateScreenshot = Qx, wx.e.CreateScreenshotAsync = Kx, wx.e.CreateScreenshotUsingRenderTarget = tx, wx.e.CreateScreenshotUsingRenderTargetAsync = Ox
    }
    ux()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);