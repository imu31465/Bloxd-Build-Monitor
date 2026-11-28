export const id = 272;
export const ids = [272, 273];
export const modules = {
  42070: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      e: () => pt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(38663),
      Dt = bt(42073),
      Qt = bt(42037),
      Ct = bt(38591);
    let Jt = (() => {
        var tt;
        let jt, bt, Qt = Dt.c,
          Ct = [],
          Jt = [],
          Vt = [],
          pt = [];
        return tt = class extends Qt {
          constructor(tt, jt, bt, qt) {
            super(tt, bt, qt), this.groundColor = (0, dt.l)(this, Ct, new Wt.b(0, 0, 0)), this.direction = ((0, dt.l)(this, Jt), (0, dt.l)(this, Vt, void 0)), (0, dt.l)(this, pt), this.direction = jt || Kt.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(tt) {
            return this.direction = Kt.o.Normalize(tt.subtract(Kt.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(tt, jt) {
            const bt = Kt.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", bt.x, bt.y, bt.z, 0, jt), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), jt), this
          }
          transferToNodeMaterialEffect(tt, jt) {
            const bt = Kt.o.Normalize(this.direction);
            return tt.setFloat3(jt, bt.x, bt.y, bt.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Kt.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Dt.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(tt, jt) {
            tt["HEMILIGHT" + jt] = !0
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.n)()], bt = [(0, qt.I)()], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "groundColor" in tt,
              get: tt => tt.groundColor,
              set: (tt, jt) => {
                tt.groundColor = jt
              }
            },
            metadata: Kt
          }, Ct, Jt), (0, dt.i)(null, null, bt, {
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
            metadata: Kt
          }, Vt, pt), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt
      })(),
      Vt = !1;

    function pt() {
      Vt || (Vt = !0, Qt.b.AddNodeConstructor("Light_Type_3", ((tt, jt) => () => new Jt(tt, Kt.o.Zero(), jt))), (0, Ct.g)("BABYLON.HemisphericLight", Jt))
    }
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
  40185: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187);
    const qt = (tt, jt, bt) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : bt && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(jt) : null;
    class Kt {
      static DeepCopy(tt, jt, bt, Kt) {
        let Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Dt = function(tt) {
          const jt = [];
          do {
            const bt = Object.getOwnPropertyNames(tt);
            for (const tt of bt) - 1 === jt.indexOf(tt) && jt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return jt
        }(tt);
        for (const Ct of Dt) {
          if ("_" === Ct[0] && (!Kt || -1 === Kt.indexOf(Ct))) continue;
          if (Ct.endsWith("Observable")) continue;
          if (bt && -1 !== bt.indexOf(Ct)) continue;
          const Dt = tt[Ct],
            Jt = typeof Dt;
          if ("function" !== Jt) try {
            if ("object" === Jt)
              if (Dt instanceof Uint8Array) jt[Ct] = Uint8Array.from(Dt);
              else if (Dt instanceof Array) {
              if (jt[Ct] = [], Dt.length > 0)
                if ("object" == typeof Dt[0])
                  for (let tt = 0; tt < Dt.length; tt++) {
                    const bt = qt(Dt[tt], jt, Wt); - 1 === jt[Ct].indexOf(bt) && jt[Ct].push(bt)
                  } else jt[Ct] = Dt.slice(0)
            } else jt[Ct] = qt(Dt, jt, Wt);
            else jt[Ct] = Dt
          } catch (Qt) {
            dt.d.Warn(Qt.message)
          }
        }
      }
    }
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
  40187: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static _CheckLimit(tt, jt) {
        let bt = dt._LogLimitOutputs[tt];
        return bt ? bt.current++ : (bt = {
          limit: jt,
          current: 1
        }, dt._LogLimitOutputs[tt] = bt), bt.current <= bt.limit
      }
      static _GenerateLimitMessage(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bt = dt._LogLimitOutputs[tt];
        if (!bt || !dt.MessageLimitReached) return;
        const qt = this._Levels[jt];
        bt.current === bt.limit && dt[qt.name](dt.MessageLimitReached.replace(/%LIMIT%/g, "" + bt.limit).replace(/%TYPE%/g, qt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        dt._LogCache = tt + dt._LogCache, dt.OnNewCacheEntry && dt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const jt = tt => tt < 10 ? "0" + tt : "" + tt,
          bt = new Date;
        return "[" + jt(bt.getHours()) + ":" + jt(bt.getMinutes()) + ":" + jt(bt.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, jt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const qt = Array.isArray(jt) ? jt[0] : jt;
        if (void 0 !== bt && !dt._CheckLimit(qt, bt)) return;
        const Kt = dt._FormatMessage(qt),
          Wt = this._Levels[tt],
          Dt = Array.isArray(jt) ? jt.slice(1) : [];
        Wt.logFunc && Wt.logFunc("BJS - " + Kt, ...Dt);
        const Qt = `<div style='color:${Wt.color}'>${Kt}</div><br>`;
        dt._AddLogEntry(Qt), dt._GenerateLimitMessage(qt, tt)
      }
      static get LogCache() {
        return dt._LogCache
      }
      static ClearLogCache() {
        dt._LogCache = "", dt._LogLimitOutputs = {}, dt.errorsCount = 0
      }
      static set LogLevels(tt) {
        dt.Log = dt._LogDisabled, dt.Warn = dt._LogDisabled, dt.Error = dt._LogDisabled;
        const jt = [dt.MessageLogLevel, dt.WarningLogLevel, dt.ErrorLogLevel];
        for (const bt of jt)
          if ((tt & bt) === bt) {
            const tt = this._Levels[bt];
            dt[tt.name] = dt._LogEnabled.bind(dt, bt)
          }
      }
    }
    dt.NoneLogLevel = 0, dt.MessageLogLevel = 1, dt.WarningLogLevel = 2, dt.ErrorLogLevel = 4, dt.AllLogLevel = 7, dt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", dt._LogCache = "", dt._LogLimitOutputs = {}, dt._Levels = [{}, {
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
    }], dt.errorsCount = 0, dt.Log = dt._LogEnabled.bind(dt, dt.MessageLogLevel), dt.Warn = dt._LogEnabled.bind(dt, dt.WarningLogLevel), dt.Error = dt._LogEnabled.bind(dt, dt.ErrorLogLevel)
  },
  64652: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CreateScreenshot: () => Gt,
      CreateScreenshotAsync: () => xt,
      CreateScreenshotForFrameGraphAsync: () => ut,
      CreateScreenshotUsingRenderTarget: () => Zt,
      CreateScreenshotUsingRenderTargetAsync: () => Pt,
      CreateScreenshotWithResizeAsync: () => ht,
      RegisterScreenshotTools: () => Ft,
      ScreenshotTools: () => Xt
    });
    var dt = bt(42298),
      qt = bt(54209),
      Kt = bt(54187),
      Wt = bt(41818),
      Dt = bt(54194),
      Qt = bt(38570),
      Ct = bt(38548);
    class Jt extends Dt.g {
      static _GetDefines(tt) {
        if (!tt) return null;
        return tt.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(tt, jt) {
        tt ? (this._webGPUReady = !0, jt.push(Promise.all([bt.e(693).then((() => bt(64896))), bt.e(694).then((() => bt(64905)))]))) : jt.push(Promise.all([bt.e(695).then((() => bt(64908))), bt.e(696).then((() => bt(64913)))]))
      }
      constructor(tt) {
        const jt = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Qt.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Jt.VertexUrl,
          fragmentShader: Jt.FragmentUrl,
          uniforms: Jt.Uniforms
        };
        super({
          ...jt,
          defines: Jt._GetDefines(jt.engine)
        }), this.texelSize = new Ct.n(0, 0)
      }
      bind() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(tt), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Jt.VertexUrl = "fxaa", Jt.FragmentUrl = "fxaa", Jt.Uniforms = ["texelSize"];
    class Vt extends Kt.b {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          qt = arguments.length > 3 ? arguments[3] : void 0,
          Kt = arguments.length > 4 ? arguments[4] : void 0,
          Wt = arguments.length > 5 ? arguments[5] : void 0,
          Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Qt = {
          uniforms: Jt.Uniforms,
          size: "number" === typeof jt ? jt : void 0,
          camera: bt,
          samplingMode: qt || dt.g.BILINEAR_SAMPLINGMODE,
          engine: Kt,
          reusable: Wt,
          textureType: Dt,
          ...jt
        };
        super(tt, Jt.FragmentUrl, {
          effectWrapper: "number" !== typeof jt && jt.effectWrapper ? void 0 : new Jt(tt, Kt, Qt),
          ...Qt
        }), this.onApplyObservable.add((tt => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(tt, jt, bt, dt) {
        return Wt.e.Parse((() => new Vt(tt.name, tt.options, jt, tt.renderTargetSamplingMode, bt.HI(), tt.reusable)), tt, bt, dt)
      }
    }
    var pt = bt(40187),
      It = bt(41912),
      Tt = bt(54222),
      nt = bt(54206),
      ot = bt(41713);
    const rt = 0;
    class it {
      constructor(tt, jt, bt) {
        this.name = tt, this._parentTask = jt, this._context = bt, this.disabled = !1
      }
      setInitializeFunc(tt) {
        this._initFunc = tt
      }
      setExecuteFunc(tt) {
        this._executeFunc = tt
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
    class Rt extends it {
      static IsObjectListPass(tt) {
        return void 0 !== tt.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(tt) {
        this._objectList = tt
      }
      constructor(tt, jt, bt, dt) {
        super(tt, jt, bt), this._engine = dt
      }
      _isValid() {
        const tt = super._isValid();
        return tt || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class zt extends it {
      static IsRenderPass(tt) {
        return void 0 !== tt.setRenderTarget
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
      constructor(tt, jt, bt, dt) {
        super(tt, jt, bt), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = dt
      }
      setRenderTarget(tt) {
        this._renderTarget = tt
      }
      setRenderTargetDepth(tt) {
        this._renderTargetDepth = tt
      }
      addDependencies(tt) {
        if (void 0 !== tt)
          if (Array.isArray(tt))
            for (const jt of tt) this._dependencies.add(jt);
          else this._dependencies.add(tt)
      }
      collectDependencies(tt) {
        const jt = this._dependencies.keys();
        for (let bt = jt.next(); !0 !== bt.done; bt = jt.next()) tt.add(bt.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const bt of this._renderTarget) void 0 !== bt && tt.add(bt);
          else tt.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && tt.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(tt) {
        const jt = this.frameGraphRenderTarget.renderTargetWrapper;
        if (jt)
          for (const bt of tt) jt.setLayerAndFaceIndex(bt.targetIndex, bt.layerIndex, bt.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const tt = super._isValid();
        return tt || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var lt = bt(38578);
    class Bt {
      get name() {
        return this._name
      }
      set name(tt) {
        this._name = tt
      }
      get disabled() {
        return this._disabled
      }
      set disabled(tt) {
        this._disabled = tt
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
      constructor(tt, jt) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new lt.d, this.onBeforeTaskExecute = new lt.d, this.onAfterTaskExecute = new lt.d, this.name = tt, this._frameGraph = jt, this._reset()
      }
      _reset() {
        for (const tt of this._passes) tt._dispose();
        for (const tt of this._passesDisabled) tt._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(tt, jt) {
        jt ? this._passesDisabled.push(tt) : this._passes.push(tt)
      }
      _checkTask() {
        let tt, jt = null,
          bt = null;
        for (const Dt of this._passes) {
          const dt = Dt._isValid();
          if (dt) throw new Error(`Pass "${Dt.name}" is not valid. ${dt}`);
          if (zt.IsRenderPass(Dt)) {
            const tt = Array.isArray(Dt.renderTarget) ? Dt.renderTarget : [Dt.renderTarget];
            jt = [];
            for (const bt of tt) void 0 !== bt && jt.push(this._frameGraph.textureManager.getTextureFromHandle(bt));
            bt = void 0 !== Dt.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Dt.renderTargetDepth) : null
          } else Rt.IsObjectListPass(Dt) && (tt = Dt.objectList)
        }
        let dt, qt = null,
          Kt = [],
          Wt = null;
        for (const Dt of this._passesDisabled) {
          const tt = Dt._isValid();
          if (tt) throw new Error(`Pass "${Dt.name}" is not valid. ${tt}`);
          if (zt.IsRenderPass(Dt)) {
            const tt = Array.isArray(Dt.renderTarget) ? Dt.renderTarget : [Dt.renderTarget];
            qt = [];
            for (const jt of tt) void 0 !== jt && qt.push(this._frameGraph.textureManager.getTextureFromHandle(jt));
            Kt = tt, Wt = void 0 !== Dt.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Dt.renderTargetDepth) : null
          } else Rt.IsObjectListPass(Dt) && (dt = Dt.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(jt, qt)) {
            let tt = !0;
            for (const jt of Kt)
              if (void 0 !== jt && !this._frameGraph.textureManager.isHistoryTexture(jt)) {
                tt = !1;
                break
              } if (!tt) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (bt !== Wt && null !== Wt) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (tt !== dt && null !== dt) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const tt = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const jt of tt) jt._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const tt of this._passes) tt._initialize();
          for (const tt of this._passesDisabled) tt._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(tt, jt) {
        if (null === tt || null === jt) return tt === jt;
        if (tt.length !== jt.length) return !1;
        for (let bt = 0; bt < tt.length; bt++)
          if (tt[bt] !== jt[bt]) return !1;
        return !0
      }
    }
    class Yt extends Bt {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(tt) {
        this.postProcess.alphaMode = tt
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(tt, jt, bt) {
        super(tt, jt), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = bt, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const dt = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (dt && (dt.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, dt), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), dt) {
          const tt = this._frameGraph.textureManager.getTextureAbsoluteDimensions(dt);
          this._sourceWidth = tt.width, this._sourceHeight = tt.height
        }
        const qt = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = qt.size.width, this._outputHeight = qt.size.height;
        const Kt = this._frameGraph.addRenderPass(this.name);
        if (Kt.depthReadOnly = this.depthReadOnly, Kt.stencilReadOnly = this.stencilReadOnly, Kt.addDependencies(this.sourceTexture), Kt.setRenderTarget(this.outputTexture), Kt.setRenderTargetDepth(this.depthAttachmentTexture), Kt.setExecuteFunc((tt => {
            tt.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && tt.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), jt?.(tt), this.viewport && tt.setViewport(this.viewport), tt.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && tt.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), bt?.(tt), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), tt.restoreDefaultFramebuffer(), tt.popDebugGroup()
          })), !tt) {
          const tt = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          tt.depthReadOnly = this.depthReadOnly, tt.stencilReadOnly = this.stencilReadOnly, tt.addDependencies(this.sourceTexture), tt.setRenderTarget(this.outputTexture), tt.setRenderTargetDepth(this.depthAttachmentTexture), tt.setExecuteFunc((tt => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && tt.setViewport(this.viewport), tt.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Kt
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Nt extends Yt {
      constructor(tt, jt, bt) {
        super(tt, jt, bt || new Jt(tt, jt.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = super.record(tt, jt, bt);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, dt
      }
    }
    var vt = bt(54217);
    class Ot extends Yt {
      constructor(tt, jt, bt) {
        super(tt, jt, bt || new vt.e(tt, jt.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var St = bt(41904),
      Mt = bt(41990),
      Ht = bt(41947),
      ct = bt(42070),
      st = bt(38663);
    class mt {
      getRenderCamera(tt) {
        if (this._renderCamera) return this._renderCamera;
        {
          let jt;
          return jt = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, tt && jt && jt.isRigCamera ? jt.rigParent : jt
        }
      }
      setRenderCamera(tt) {
        this._renderCamera = tt
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new ct.d("shared gizmo light", new Ct.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = st.b.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == mt._DefaultUtilityLayer ? mt._CreateDefaultUtilityLayerFromScene(Qt.d.LastCreatedScene) : mt._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(tt) {
        return mt._DefaultUtilityLayer = new mt(tt), mt._DefaultUtilityLayer.originalScene.Zx.addOnce((() => {
          mt._DefaultUtilityLayer = null
        })), mt._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == mt._DefaultKeepDepthUtilityLayer ? mt._CreateDefaultKeepUtilityLayerFromScene(Qt.d.LastCreatedScene) : mt._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(tt) {
        return mt._DefaultKeepDepthUtilityLayer = new mt(tt), mt._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, mt._DefaultKeepDepthUtilityLayer.originalScene.Zx.addOnce((() => {
          mt._DefaultKeepDepthUtilityLayer = null
        })), mt._DefaultKeepDepthUtilityLayer
      }
      constructor(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = tt, this.handleEvents = jt, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new lt.d, this.utilityLayerScene = new St.f(tt.HI(), {
          virtual: !0,
          useFloatingOrigin: tt.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = tt.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), jt && (this._originalPointerObserver = tt.onPrePointerObservable.add((jt => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && jt.type !== Mt.d.POINTERMOVE && jt.type !== Mt.d.POINTERUP && jt.type !== Mt.d.POINTERDOWN && jt.type !== Mt.d.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = tt.pointerX, this.utilityLayerScene.pointerY = tt.pointerY;
          const bt = jt.event;
          if (tt.isPointerCaptured(bt.pointerId)) return void(this._pointerCaptures[bt.pointerId] = !1);
          const dt = bt => {
              let dt;
              if (jt.nearInteractionPickingInfo) dt = jt.nearInteractionPickingInfo.pickedMesh.Hx() == bt ? jt.nearInteractionPickingInfo : new Ht.b;
              else if (bt !== this.utilityLayerScene && jt.originalPickingInfo) dt = jt.originalPickingInfo;
              else {
                let qt = null;
                this._renderCamera && (qt = bt._activeCamera, bt._activeCamera = this._renderCamera, jt.ray = null), dt = jt.ray ? bt.pickWithRay(jt.ray) : bt.ap(tt.pointerX, tt.pointerY), qt && (bt._activeCamera = qt)
              }
              return dt
            },
            qt = dt(this.utilityLayerScene);
          if (!jt.ray && qt && (jt.ray = qt.ray), jt.originalPickingInfo?.aimTransform && qt && (qt.aimTransform = jt.originalPickingInfo.aimTransform, qt.gripTransform = jt.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(jt), this.onlyCheckPointerDownEvents && jt.type != Mt.d.POINTERDOWN) return jt.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Mt.j(jt.type, jt.event, qt), jt.type), void(jt.type === Mt.d.POINTERUP && this._pointerCaptures[bt.pointerId] && (this._pointerCaptures[bt.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) qt && qt.hit && (jt.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Mt.j(jt.type, jt.event, qt), jt.type), jt.skipOnPointerObservable = !0);
          else {
            const bt = dt(tt),
              Kt = jt.event;
            bt && qt && (0 === qt.distance && bt.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(bt.pickedMesh) ? (this._notifyObservers(jt, bt, Kt), jt.skipOnPointerObservable = !0) : jt.type === Mt.d.POINTERDOWN ? (this._pointerCaptures[Kt.pointerId] = !0, this._notifyObservers(jt, bt, Kt)) : jt.type !== Mt.d.POINTERMOVE && jt.type !== Mt.d.POINTERUP || (this._lastPointerEvents[Kt.pointerId] && (this.onPointerOutObservable.notifyObservers(Kt.pointerId), delete this._lastPointerEvents[Kt.pointerId]), this._notifyObservers(jt, bt, Kt)) : !this._pointerCaptures[Kt.pointerId] && (qt.distance < bt.distance || 0 === bt.distance) ? (this._notifyObservers(jt, qt, Kt), jt.skipOnPointerObservable || (jt.skipOnPointerObservable = qt.distance > 0)) : !this._pointerCaptures[Kt.pointerId] && qt.distance >= bt.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(bt.pickedMesh) ? (this._notifyObservers(jt, bt, Kt), jt.skipOnPointerObservable = !0) : (jt.type !== Mt.d.POINTERMOVE && jt.type !== Mt.d.POINTERUP || this._lastPointerEvents[Kt.pointerId] && (this.onPointerOutObservable.notifyObservers(Kt.pointerId), delete this._lastPointerEvents[Kt.pointerId]), this._notifyObservers(jt, qt, Kt))), jt.type === Mt.d.POINTERUP && this._pointerCaptures[Kt.pointerId] && (this._pointerCaptures[Kt.pointerId] = !1))
          }
        })), this._originalPointerObserver && tt.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, bt || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((tt => {
          this.shouldRender && tt == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.Zx.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(tt, jt, bt) {
        tt.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Mt.j(tt.type, tt.event, jt), tt.type), this._lastPointerEvents[bt.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const tt = this.utilityLayerScene.activeCamera.Hx(),
            jt = this.utilityLayerScene.activeCamera;
          jt._scene = this.utilityLayerScene, jt.leftCamera && (jt.leftCamera._scene = this.utilityLayerScene), jt.rightCamera && (jt.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), jt._scene = tt, jt.leftCamera && (jt.leftCamera._scene = tt), jt.rightCamera && (jt.rightCamera._scene = tt)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.Zx.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    mt._DefaultUtilityLayer = null, mt._DefaultKeepDepthUtilityLayer = null;
    const et = {
      FindMainCamera: function(tt) {
        return tt.findMainCamera()
      },
      FindMainObjectRenderer: function(tt) {
        return tt.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = tt.xT,
          dt = new mt(bt, jt, !0);
        dt.utilityLayerScene.activeCamera = bt.activeCamera;
        let qt = et.FindMainCamera(bt.frameGraph);
        !qt && bt.cameras.length > 0 && (qt = bt.cameras[0]), qt && (dt.setRenderCamera(qt), dt.utilityLayerScene.activeCamera = qt);
        const Kt = bt.onAfterRenderObservable.add((() => {
          dt.render()
        }));
        return dt.utilityLayerScene.Zx.addOnce((() => {
          bt.onAfterRenderObservable.remove(Kt)
        })), dt
      }
    };
    let Ut = null;

    function Gt(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Wt = arguments.length > 6 ? arguments[6] : void 0,
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: Ct,
        width: Jt
      } = gt(tt, jt, bt);
      if (!Ct || !Jt) return void pt.d.Error("Invalid 'size' parameter !");
      const Vt = jt.Hx();
      let Tt = Vt.activeCamera !== jt;
      if (Vt.frameGraph) {
        const tt = et.FindMainObjectRenderer(Vt.frameGraph);
        tt && (Tt = tt.camera !== jt)
      }
      Tt ? Zt(tt, jt, bt, (tt => {
        if (Kt) {
          const jt = new Blob([tt]);
          It.e.DownloadBlob(jt), dt && dt("")
        } else dt && dt(tt)
      }), qt, 1, tt.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Wt) : tt.onEndFrameObservable.addOnce((() => {
        Ut || (Ut = document.createElement("canvas")), Ut.width = Jt, Ut.height = Ct;
        const jt = Ut.getContext("2d"),
          bt = tt.getRenderingCanvas();
        if (!jt || !bt) return void pt.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Tt = bt.width,
          nt = bt.height,
          ot = Ut.width,
          rt = Ut.height,
          it = ot / Tt,
          Rt = rt / nt,
          zt = Dt ? Math.max(it, Rt) : Math.min(it, Rt),
          lt = Tt * zt,
          Bt = nt * zt,
          Yt = (ot - lt) / 2,
          Nt = (rt - Bt) / 2;
        jt.save(), jt.fillStyle = Qt ? Vt.clearColor.toHexString() : "rgba(0, 0, 0, 0)", jt.fillRect(0, 0, Jt, Ct), jt.restore(), jt.drawImage(bt, 0, 0, Tt, nt, Yt, Nt, lt, Bt), Kt ? (It.e.EncodeScreenshotCanvasData(Ut, void 0, qt, void 0, Wt), dt && dt("")) : It.e.EncodeScreenshotCanvasData(Ut, dt, qt, void 0, Wt)
      }))
    }
    async function xt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        qt = arguments.length > 4 ? arguments[4] : void 0,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((Qt, Ct) => {
        Gt(tt, jt, bt, (tt => {
          "undefined" !== typeof tt ? Qt(tt) : Ct(new Error("Data is undefined"))
        }), dt, Dt, qt, Kt, Wt)
      }))
    }
    async function ht(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Kt = arguments.length > 5 ? arguments[5] : void 0,
        Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Dt => {
        Gt(tt, jt, {
          width: bt,
          height: dt
        }, (() => {
          Dt()
        }), qt, !0, Kt, Wt)
      }))
    }

    function Zt(tt, jt, Kt, Wt) {
      let Dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Qt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        Ct = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Jt = arguments.length > 7 ? arguments[7] : void 0,
        It = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        rt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        it = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        Rt = arguments.length > 11 ? arguments[11] : void 0,
        zt = arguments.length > 12 ? arguments[12] : void 0,
        lt = arguments.length > 13 ? arguments[13] : void 0,
        Bt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Yt = arguments.length > 15 ? arguments[15] : void 0;
      const Nt = jt.Hx();
      if (Nt.frameGraph) return void ut(Nt.frameGraph, jt, Kt, Dt, Qt, Ct, Jt, Rt, lt, !Wt).then((tt => {
        Wt && Wt(tt)
      }));
      const {
        height: vt,
        width: Ot,
        finalWidth: St,
        finalHeight: Mt
      } = gt(tt, jt, Kt), Ht = {
        width: Ot,
        height: vt
      };
      if (!vt || !Ot) return void pt.d.Error("Invalid 'size' parameter !");
      tt.skipFrameRender = !0;
      const ct = tt.getRenderWidth,
        st = tt.getRenderHeight;
      tt.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && tt._currentRenderTarget ? tt._currentRenderTarget.width : Ot
      }, tt.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && tt._currentRenderTarget ? tt._currentRenderTarget.height : vt
      }, tt.onResizeObservable.hasObservers() && tt.onResizeObservable.notifyObservers(tt);
      const mt = new qt.e("screenShot", Ht, Nt, !1, !1, 0, !1, dt.g.BILINEAR_SAMPLINGMODE, void 0, rt, void 0, void 0, void 0, Qt);
      mt.renderList = Nt.meshes.slice(), mt.samples = Qt, mt.renderSprites = It, mt.activeCamera = jt, mt.forceLayerMaskCheck = it, zt?.(mt);
      const et = lt || Tt.DumpData,
        Ut = () => {
          Nt.incrementRenderId(), Nt.resetCachedMaterial(), (0, ot.g)((() => mt.isReadyForRendering() && jt.isReady(!0)), (() => {
            tt.onEndFrameObservable.addOnce((() => {
              St === Ot && Mt === vt ? mt.readPixels(void 0, void 0, void 0, !1).then((tt => {
                et(Ot, vt, tt, Wt, Dt, Jt, !0, void 0, Rt), mt.dispose()
              })) : (tt.isWebGPU ? bt.e(689).then((() => bt(64838))) : bt.e(690).then((() => bt(64841)))).then((async () => await (0, nt.d)("pass", mt.getInternalTexture(), Nt, void 0, void 0, void 0, St, Mt).then((jt => {
                tt._readTexturePixels(jt, St, Mt, -1, 0, null, !0, !1, 0, 0).then((tt => {
                  et(St, Mt, tt, Wt, Dt, Jt, !0, void 0, Rt), jt.dispose()
                }))
              }))))
            })), Nt.incrementRenderId(), Nt.resetCachedMaterial();
            const dt = Nt.activeCamera,
              qt = Nt.activeCameras,
              Kt = jt.outputRenderTarget,
              Qt = Nt.spritesEnabled;
            Nt.activeCamera = jt, Nt.activeCameras = null, jt.outputRenderTarget = mt, Nt.spritesEnabled = It;
            const Ct = Nt.meshes;
            Nt.meshes = mt.renderList || Nt.meshes;
            try {
              Nt.render()
            } finally {
              Nt.activeCamera = dt, Nt.activeCameras = qt, jt.outputRenderTarget = Kt, Nt.spritesEnabled = Qt, Nt.meshes = Ct, tt.getRenderWidth = ct, tt.getRenderHeight = st, tt.onResizeObservable.hasObservers() && tt.onResizeObservable.notifyObservers(tt), jt.getProjectionMatrix(!0), tt.skipFrameRender = !1
            }
          }), (() => {
            tt.skipFrameRender = !1, tt.getRenderWidth = ct, tt.getRenderHeight = st, Yt?.()
          }), void 0, Bt)
        };
      if (Ct) {
        const tt = new Vt("antialiasing", 1, Nt.activeCamera);
        mt.addPostProcess(tt), tt.autoClear = !0, tt.onEffectCreatedObservable.addOnce((tt => {
          tt.isReady() ? Ut() : tt.onCompiled = () => {
            Ut()
          }
        }))
      } else Ut()
    }
    async function Pt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Wt = arguments.length > 6 ? arguments[6] : void 0,
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ct = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Jt = arguments.length > 10 ? arguments[10] : void 0,
        Vt = arguments.length > 11 ? arguments[11] : void 0,
        pt = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((It, Tt) => {
        Zt(tt, jt, bt, (tt => {
          "undefined" !== typeof tt ? It(tt) : Tt(new Error("Data is undefined"))
        }), dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt)
      }))
    }
    async function ut(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Wt = arguments.length > 6 ? arguments[6] : void 0,
        Dt = arguments.length > 7 ? arguments[7] : void 0,
        Qt = arguments.length > 8 ? arguments[8] : void 0,
        Ct = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Jt = arguments.length > 10 ? arguments[10] : void 0;
      const Vt = tt.engine,
        pt = tt.textureManager,
        {
          height: It,
          width: nt,
          finalWidth: ot,
          finalHeight: it
        } = gt(Vt, jt, bt),
        Rt = {
          width: nt,
          height: It
        },
        zt = Qt || Tt.DumpData,
        lt = tt.tasks,
        Bt = lt.length,
        Yt = tt.pausedExecution,
        vt = Vt.getCaps().parallelShaderCompile;
      pt.setBackBufferTextures(0, 0, {
        size: Rt,
        options: {
          createMipMaps: !1,
          samples: qt,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: Rt,
        options: {
          createMipMaps: !1,
          samples: qt,
          types: [0],
          formats: [Vt.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let St = rt;
      if (Kt) {
        const jt = new Nt("fxaa", tt);
        jt.sourceTexture = St, St = jt.outputTexture, tt.addTask(jt)
      }
      if (ot !== nt || it !== It) {
        const jt = new Ot("pass", tt);
        jt.sourceTexture = St, jt.targetTexture = tt.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: ot,
            height: it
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
        }), St = jt.outputTexture, tt.addTask(jt)
      }
      const Mt = et.FindMainObjectRenderer(tt);
      let Ht = null;
      Mt && (Ht = Mt.camera, Mt.camera = jt), Vt.getCaps().parallelShaderCompile = void 0, await tt.buildAsync();
      const ct = Jt ?? (pt.hasHistoryTextures ? 32 : 1);
      for (let Tt = 0; Tt < ct; ++Tt) tt.execute();
      tt.pausedExecution = !0, Vt.getCaps().parallelShaderCompile = vt;
      for (let Tt = Bt; Tt < lt.length; ++Tt) tt.tasks[Tt].dispose();
      tt.tasks.length = Bt, Mt && Ht && (Mt.camera = Ht);
      const st = tt.textureManager.getTextureFromHandle(St);
      return st.incrementReferences(), pt.resetBackBufferTextures(), await tt.buildAsync(), tt.pausedExecution = Yt, new Promise((tt => {
        Vt._readTexturePixels(st, ot, it, -1, 0, null, !0, !1, 0, 0).then((async jt => {
          st.dispose(), zt(ot, it, jt, Ct ? void 0 : jt => tt(jt), dt, Wt, !0, void 0, Dt), Ct && tt(null)
        }))
      }))
    }

    function gt(tt, jt, bt) {
      let dt = 0,
        qt = 0,
        Kt = 0,
        Wt = 0;
      if ("object" === typeof bt) {
        const Dt = bt.precision ? Math.abs(bt.precision) : 1;
        bt.width && bt.height ? (dt = bt.height * Dt, qt = bt.width * Dt) : bt.width && !bt.height ? (qt = bt.width * Dt, dt = Math.round(qt / tt.getAspectRatio(jt))) : bt.height && !bt.width ? (dt = bt.height * Dt, qt = Math.round(dt * tt.getAspectRatio(jt))) : (qt = Math.round(tt.getRenderWidth() * Dt), dt = Math.round(qt / tt.getAspectRatio(jt))), bt.finalWidth && bt.finalHeight ? (Wt = bt.finalHeight, Kt = bt.finalWidth) : bt.finalWidth && !bt.finalHeight ? (Kt = bt.finalWidth, Wt = Math.round(Kt / tt.getAspectRatio(jt))) : bt.finalHeight && !bt.finalWidth ? (Wt = bt.finalHeight, Kt = Math.round(Wt * tt.getAspectRatio(jt))) : (Kt = qt, Wt = dt)
      } else isNaN(bt) || (dt = bt, qt = bt, Kt = bt, Wt = bt);
      return qt && (qt = Math.floor(qt)), dt && (dt = Math.floor(dt)), Kt && (Kt = Math.floor(Kt)), Wt && (Wt = Math.floor(Wt)), {
        height: 0 | dt,
        width: 0 | qt,
        finalWidth: 0 | Kt,
        finalHeight: 0 | Wt
      }
    }
    const Xt = {
      CreateScreenshot: Gt,
      CreateScreenshotAsync: xt,
      CreateScreenshotWithResizeAsync: ht,
      CreateScreenshotUsingRenderTarget: Zt,
      CreateScreenshotUsingRenderTargetAsync: Pt,
      CreateScreenshotForFrameGraphAsync: ut
    };
    let Et = !1;

    function Ft() {
      if (Et) return;
      Et = !0;
      It.e.CreateScreenshot = Gt, It.e.CreateScreenshotAsync = xt, It.e.CreateScreenshotUsingRenderTarget = Zt, It.e.CreateScreenshotUsingRenderTargetAsync = Pt
    }
    Ft()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);