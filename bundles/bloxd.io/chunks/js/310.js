export const id = 310;
export const ids = [310, 311];
export const modules = {
  45082: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => Tt
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(41225),
      bt = ht(41329),
      Ut = ht(45084),
      Gt = ht(45047),
      et = ht(41278);
    let kt = (() => {
        var tt;
        let pt, ht, Gt = Ut.d,
          et = [],
          kt = [],
          mt = [],
          Tt = [];
        return tt = class extends Gt {
          constructor(tt, pt, ht, Rt) {
            super(tt, ht, Rt), this.groundColor = (0, Lt.l)(this, et, new bt.c(0, 0, 0)), this.direction = ((0, Lt.l)(this, kt), (0, Lt.l)(this, mt, void 0)), (0, Lt.l)(this, Tt), this.direction = pt || At.s.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(tt) {
            return this.direction = At.s.Normalize(tt.subtract(At.s.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(tt, pt) {
            const ht = At.s.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", ht.x, ht.y, ht.z, 0, pt), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), pt), this
          }
          transferToNodeMaterialEffect(tt, pt) {
            const ht = At.s.Normalize(this.direction);
            return tt.setFloat3(pt, ht.x, ht.y, ht.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = At.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Ut.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(tt, pt) {
            tt["HEMILIGHT" + pt] = !0
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.m)()], ht = [(0, Rt.H)()], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: tt => "groundColor" in tt,
              get: tt => tt.groundColor,
              set: (tt, pt) => {
                tt.groundColor = pt
              }
            },
            metadata: At
          }, et, kt), (0, Lt.h)(null, null, ht, {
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
            metadata: At
          }, mt, Tt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt
      })(),
      mt = !1;

    function Tt() {
      mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
    }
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
  42956: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964);
    const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(pt) : null;
    class At {
      static DeepCopy(tt, pt, ht, At) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ut = function(tt) {
          const pt = [];
          do {
            const ht = Object.getOwnPropertyNames(tt);
            for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return pt
        }(tt);
        for (const et of Ut) {
          if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
          if (et.endsWith("Observable")) continue;
          if (ht && -1 !== ht.indexOf(et)) continue;
          const Ut = tt[et],
            kt = typeof Ut;
          if ("function" !== kt) try {
            if ("object" === kt)
              if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
              else if (Ut instanceof Array) {
              if (pt[et] = [], Ut.length > 0)
                if ("object" == typeof Ut[0])
                  for (let tt = 0; tt < Ut.length; tt++) {
                    const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
                  } else pt[et] = Ut.slice(0)
            } else pt[et] = Rt(Ut, pt, bt);
            else pt[et] = Ut
          } catch (Gt) {
            Lt.c.Warn(Gt.message)
          }
        }
      }
    }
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
  42964: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      static _CheckLimit(tt, pt) {
        let ht = Lt._LogLimitOutputs[tt];
        return ht ? ht.current++ : (ht = {
          limit: pt,
          current: 1
        }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
      }
      static _GenerateLimitMessage(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = Lt._LogLimitOutputs[tt];
        if (!ht || !Lt.MessageLimitReached) return;
        const Rt = this._Levels[pt];
        ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const pt = tt => tt < 10 ? "0" + tt : "" + tt,
          ht = new Date;
        return "[" + pt(ht.getHours()) + ":" + pt(ht.getMinutes()) + ":" + pt(ht.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, pt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Rt = Array.isArray(pt) ? pt[0] : pt;
        if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
        const At = Lt._FormatMessage(Rt),
          bt = this._Levels[tt],
          Ut = Array.isArray(pt) ? pt.slice(1) : [];
        bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
        const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
        Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
      }
      static get LogCache() {
        return Lt._LogCache
      }
      static ClearLogCache() {
        Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
      }
      static set LogLevels(tt) {
        Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
        const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
        for (const ht of pt)
          if ((tt & ht) === ht) {
            const tt = this._Levels[ht];
            Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
          }
      }
    }
    Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels = [{}, {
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
    }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
  },
  68400: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CreateScreenshot: () => gt,
      CreateScreenshotAsync: () => Ft,
      CreateScreenshotForFrameGraphAsync: () => yt,
      CreateScreenshotUsingRenderTarget: () => vt,
      CreateScreenshotUsingRenderTargetAsync: () => Zt,
      CreateScreenshotWithResizeAsync: () => nt,
      RegisterScreenshotTools: () => Ht,
      ScreenshotTools: () => wt
    });
    var Lt = ht(45318),
      Rt = ht(57985),
      At = ht(57969),
      bt = ht(44854),
      Ut = ht(57978),
      Gt = ht(41251),
      et = ht(41225);
    class kt extends Ut.g {
      static _GetDefines(tt) {
        if (!tt) return null;
        return tt.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(tt, pt) {
        tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(741).then((() => ht(68658))), ht.e(742).then((() => ht(68665)))]))) : pt.push(Promise.all([ht.e(743).then((() => ht(68670))), ht.e(744).then((() => ht(68672)))]))
      }
      constructor(tt) {
        const pt = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: tt,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Gt.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: kt.VertexUrl,
          fragmentShader: kt.FragmentUrl,
          uniforms: kt.Uniforms
        };
        super({
          ...pt,
          defines: kt._GetDefines(pt.engine)
        }), this.texelSize = new et.p(0, 0)
      }
      bind() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(tt), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    kt.VertexUrl = "fxaa", kt.FragmentUrl = "fxaa", kt.Uniforms = ["texelSize"];
    class mt extends At.b {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Rt = arguments.length > 3 ? arguments[3] : void 0,
          At = arguments.length > 4 ? arguments[4] : void 0,
          bt = arguments.length > 5 ? arguments[5] : void 0,
          Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Gt = {
          uniforms: kt.Uniforms,
          size: "number" === typeof pt ? pt : void 0,
          camera: ht,
          samplingMode: Rt || Lt.d.BILINEAR_SAMPLINGMODE,
          engine: At,
          reusable: bt,
          textureType: Ut,
          ...pt
        };
        super(tt, kt.FragmentUrl, {
          effectWrapper: "number" !== typeof pt && pt.effectWrapper ? void 0 : new kt(tt, At, Gt),
          ...Gt
        }), this.onApplyObservable.add((tt => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(tt, pt, ht, Lt) {
        return bt.d.Parse((() => new mt(tt.name, tt.options, pt, tt.renderTargetSamplingMode, ht.Vr(), tt.reusable)), tt, ht, Lt)
      }
    }
    var Tt = ht(42964),
      Ot = ht(44928),
      rt = ht(57996),
      ft = ht(57983),
      Kt = ht(44734);
    const it = 0;
    class qt {
      constructor(tt, pt, ht) {
        this.name = tt, this._parentTask = pt, this._context = ht, this.disabled = !1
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
    class ot extends qt {
      static IsObjectListPass(tt) {
        return void 0 !== tt.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(tt) {
        this._objectList = tt
      }
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, ht), this._engine = Lt
      }
      _isValid() {
        const tt = super._isValid();
        return tt || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class It extends qt {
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
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, ht), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Lt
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
            for (const pt of tt) this._dependencies.add(pt);
          else this._dependencies.add(tt)
      }
      collectDependencies(tt) {
        const pt = this._dependencies.keys();
        for (let ht = pt.next(); !0 !== ht.done; ht = pt.next()) tt.add(ht.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const ht of this._renderTarget) void 0 !== ht && tt.add(ht);
          else tt.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && tt.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(tt) {
        const pt = this.frameGraphRenderTarget.renderTargetWrapper;
        if (pt)
          for (const ht of tt) pt.setLayerAndFaceIndex(ht.targetIndex, ht.layerIndex, ht.faceIndex)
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
    var Qt = ht(41258);
    class Yt {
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
      constructor(tt, pt) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new Qt.c, this.onBeforeTaskExecute = new Qt.c, this.onAfterTaskExecute = new Qt.c, this.name = tt, this._frameGraph = pt, this._reset()
      }
      _reset() {
        for (const tt of this._passes) tt._dispose();
        for (const tt of this._passesDisabled) tt._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(tt, pt) {
        pt ? this._passesDisabled.push(tt) : this._passes.push(tt)
      }
      _checkTask() {
        let tt, pt = null,
          ht = null;
        for (const Ut of this._passes) {
          const Lt = Ut._isValid();
          if (Lt) throw new Error(`Pass "${Ut.name}" is not valid. ${Lt}`);
          if (It.IsRenderPass(Ut)) {
            const tt = Array.isArray(Ut.renderTarget) ? Ut.renderTarget : [Ut.renderTarget];
            pt = [];
            for (const ht of tt) void 0 !== ht && pt.push(this._frameGraph.textureManager.getTextureFromHandle(ht));
            ht = void 0 !== Ut.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Ut.renderTargetDepth) : null
          } else ot.IsObjectListPass(Ut) && (tt = Ut.objectList)
        }
        let Lt, Rt = null,
          At = [],
          bt = null;
        for (const Ut of this._passesDisabled) {
          const tt = Ut._isValid();
          if (tt) throw new Error(`Pass "${Ut.name}" is not valid. ${tt}`);
          if (It.IsRenderPass(Ut)) {
            const tt = Array.isArray(Ut.renderTarget) ? Ut.renderTarget : [Ut.renderTarget];
            Rt = [];
            for (const pt of tt) void 0 !== pt && Rt.push(this._frameGraph.textureManager.getTextureFromHandle(pt));
            At = tt, bt = void 0 !== Ut.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Ut.renderTargetDepth) : null
          } else ot.IsObjectListPass(Ut) && (Lt = Ut.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(pt, Rt)) {
            let tt = !0;
            for (const pt of At)
              if (void 0 !== pt && !this._frameGraph.textureManager.isHistoryTexture(pt)) {
                tt = !1;
                break
              } if (!tt) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (ht !== bt && null !== bt) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (tt !== Lt && null !== Lt) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const tt = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const pt of tt) pt._execute()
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
      _checkSameRenderTarget(tt, pt) {
        if (null === tt || null === pt) return tt === pt;
        if (tt.length !== pt.length) return !1;
        for (let ht = 0; ht < tt.length; ht++)
          if (tt[ht] !== pt[ht]) return !1;
        return !0
      }
    }
    class Bt extends Yt {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(tt) {
        this.postProcess.alphaMode = tt
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(tt, pt, ht) {
        super(tt, pt), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = ht, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const Lt = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (Lt && (Lt.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Lt), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), Lt) {
          const tt = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Lt);
          this._sourceWidth = tt.width, this._sourceHeight = tt.height
        }
        const Rt = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = Rt.size.width, this._outputHeight = Rt.size.height;
        const At = this._frameGraph.addRenderPass(this.name);
        if (At.depthReadOnly = this.depthReadOnly, At.stencilReadOnly = this.stencilReadOnly, At.addDependencies(this.sourceTexture), At.setRenderTarget(this.outputTexture), At.setRenderTargetDepth(this.depthAttachmentTexture), At.setExecuteFunc((tt => {
            tt.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && tt.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), pt?.(tt), this.viewport && tt.setViewport(this.viewport), tt.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && tt.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), ht?.(tt), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), tt.restoreDefaultFramebuffer(), tt.popDebugGroup()
          })), !tt) {
          const tt = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          tt.depthReadOnly = this.depthReadOnly, tt.stencilReadOnly = this.stencilReadOnly, tt.addDependencies(this.sourceTexture), tt.setRenderTarget(this.outputTexture), tt.setRenderTargetDepth(this.depthAttachmentTexture), tt.setExecuteFunc((tt => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && tt.setViewport(this.viewport), tt.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return At
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Dt extends Bt {
      constructor(tt, pt, ht) {
        super(tt, pt, ht || new kt(tt, pt.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = super.record(tt, pt, ht);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Lt
      }
    }
    var Mt = ht(57991);
    class Ct extends Bt {
      constructor(tt, pt, ht) {
        super(tt, pt, ht || new Mt.e(tt, pt.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var jt = ht(44923),
      lt = ht(45013),
      Xt = ht(44971),
      st = ht(45082),
      dt = ht(41329);
    class Wt {
      getRenderCamera(tt) {
        if (this._renderCamera) return this._renderCamera;
        {
          let pt;
          return pt = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, tt && pt && pt.isRigCamera ? pt.rigParent : pt
        }
      }
      setRenderCamera(tt) {
        this._renderCamera = tt
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new st.b("shared gizmo light", new et.s(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = dt.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == Wt._DefaultUtilityLayer ? Wt._CreateDefaultUtilityLayerFromScene(Gt.d.LastCreatedScene) : Wt._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(tt) {
        return Wt._DefaultUtilityLayer = new Wt(tt), Wt._DefaultUtilityLayer.originalScene.iJ.addOnce((() => {
          Wt._DefaultUtilityLayer = null
        })), Wt._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == Wt._DefaultKeepDepthUtilityLayer ? Wt._CreateDefaultKeepUtilityLayerFromScene(Gt.d.LastCreatedScene) : Wt._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(tt) {
        return Wt._DefaultKeepDepthUtilityLayer = new Wt(tt), Wt._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, Wt._DefaultKeepDepthUtilityLayer.originalScene.iJ.addOnce((() => {
          Wt._DefaultKeepDepthUtilityLayer = null
        })), Wt._DefaultKeepDepthUtilityLayer
      }
      constructor(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = tt, this.handleEvents = pt, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new Qt.c, this.utilityLayerScene = new jt.g(tt.Vr(), {
          virtual: !0,
          useFloatingOrigin: tt.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = tt.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), pt && (this._originalPointerObserver = tt.onPrePointerObservable.add((pt => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && pt.type !== lt.b.POINTERMOVE && pt.type !== lt.b.POINTERUP && pt.type !== lt.b.POINTERDOWN && pt.type !== lt.b.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = tt.pointerX, this.utilityLayerScene.pointerY = tt.pointerY;
          const ht = pt.event;
          if (tt.isPointerCaptured(ht.pointerId)) return void(this._pointerCaptures[ht.pointerId] = !1);
          const Lt = ht => {
              let Lt;
              if (pt.nearInteractionPickingInfo) Lt = pt.nearInteractionPickingInfo.pickedMesh.bJ() == ht ? pt.nearInteractionPickingInfo : new Xt.c;
              else if (ht !== this.utilityLayerScene && pt.originalPickingInfo) Lt = pt.originalPickingInfo;
              else {
                let Rt = null;
                this._renderCamera && (Rt = ht._activeCamera, ht._activeCamera = this._renderCamera, pt.ray = null), Lt = pt.ray ? ht.pickWithRay(pt.ray) : ht.BO(tt.pointerX, tt.pointerY), Rt && (ht._activeCamera = Rt)
              }
              return Lt
            },
            Rt = Lt(this.utilityLayerScene);
          if (!pt.ray && Rt && (pt.ray = Rt.ray), pt.originalPickingInfo?.aimTransform && Rt && (Rt.aimTransform = pt.originalPickingInfo.aimTransform, Rt.gripTransform = pt.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(pt), this.onlyCheckPointerDownEvents && pt.type != lt.b.POINTERDOWN) return pt.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new lt.f(pt.type, pt.event, Rt), pt.type), void(pt.type === lt.b.POINTERUP && this._pointerCaptures[ht.pointerId] && (this._pointerCaptures[ht.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Rt && Rt.hit && (pt.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new lt.f(pt.type, pt.event, Rt), pt.type), pt.skipOnPointerObservable = !0);
          else {
            const ht = Lt(tt),
              At = pt.event;
            ht && Rt && (0 === Rt.LO && ht.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(ht.pickedMesh) ? (this._notifyObservers(pt, ht, At), pt.skipOnPointerObservable = !0) : pt.type === lt.b.POINTERDOWN ? (this._pointerCaptures[At.pointerId] = !0, this._notifyObservers(pt, ht, At)) : pt.type !== lt.b.POINTERMOVE && pt.type !== lt.b.POINTERUP || (this._lastPointerEvents[At.pointerId] && (this.onPointerOutObservable.notifyObservers(At.pointerId), delete this._lastPointerEvents[At.pointerId]), this._notifyObservers(pt, ht, At)) : !this._pointerCaptures[At.pointerId] && (Rt.LO < ht.LO || 0 === ht.LO) ? (this._notifyObservers(pt, Rt, At), pt.skipOnPointerObservable || (pt.skipOnPointerObservable = Rt.LO > 0)) : !this._pointerCaptures[At.pointerId] && Rt.LO >= ht.LO && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(ht.pickedMesh) ? (this._notifyObservers(pt, ht, At), pt.skipOnPointerObservable = !0) : (pt.type !== lt.b.POINTERMOVE && pt.type !== lt.b.POINTERUP || this._lastPointerEvents[At.pointerId] && (this.onPointerOutObservable.notifyObservers(At.pointerId), delete this._lastPointerEvents[At.pointerId]), this._notifyObservers(pt, Rt, At))), pt.type === lt.b.POINTERUP && this._pointerCaptures[At.pointerId] && (this._pointerCaptures[At.pointerId] = !1))
          }
        })), this._originalPointerObserver && tt.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, ht || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((tt => {
          this.shouldRender && tt == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.iJ.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(tt, pt, ht) {
        tt.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new lt.f(tt.type, tt.event, pt), tt.type), this._lastPointerEvents[ht.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const tt = this.utilityLayerScene.activeCamera.bJ(),
            pt = this.utilityLayerScene.activeCamera;
          pt._scene = this.utilityLayerScene, pt.leftCamera && (pt.leftCamera._scene = this.utilityLayerScene), pt.rightCamera && (pt.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), pt._scene = tt, pt.leftCamera && (pt.leftCamera._scene = tt), pt.rightCamera && (pt.rightCamera._scene = tt)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.iJ.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    Wt._DefaultUtilityLayer = null, Wt._DefaultKeepDepthUtilityLayer = null;
    const ut = {
      FindMainCamera: function(tt) {
        return tt.findMainCamera()
      },
      FindMainObjectRenderer: function(tt) {
        return tt.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = tt.bK,
          Lt = new Wt(ht, pt, !0);
        Lt.utilityLayerScene.activeCamera = ht.activeCamera;
        let Rt = ut.FindMainCamera(ht.frameGraph);
        !Rt && ht.cameras.length > 0 && (Rt = ht.cameras[0]), Rt && (Lt.setRenderCamera(Rt), Lt.utilityLayerScene.activeCamera = Rt);
        const At = ht.onAfterRenderObservable.add((() => {
          Lt.render()
        }));
        return Lt.utilityLayerScene.iJ.addOnce((() => {
          ht.onAfterRenderObservable.remove(At)
        })), Lt
      }
    };
    let Pt = null;

    function gt(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 ? arguments[6] : void 0,
        Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: et,
        width: kt
      } = Nt(tt, pt, ht);
      if (!et || !kt) return void Tt.c.Error("Invalid 'size' parameter !");
      const mt = pt.bJ();
      let rt = mt.activeCamera !== pt;
      if (mt.frameGraph) {
        const tt = ut.FindMainObjectRenderer(mt.frameGraph);
        tt && (rt = tt.camera !== pt)
      }
      rt ? vt(tt, pt, ht, (tt => {
        if (At) {
          const pt = new Blob([tt]);
          Ot.j.DownloadBlob(pt), Lt && Lt("")
        } else Lt && Lt(tt)
      }), Rt, 1, tt.getCreationOptions().antialias, void 0, void 0, void 0, void 0, bt) : tt.onEndFrameObservable.addOnce((() => {
        Pt || (Pt = document.createElement("canvas")), Pt.width = kt, Pt.height = et;
        const pt = Pt.getContext("2d"),
          ht = tt.getRenderingCanvas();
        if (!pt || !ht) return void Tt.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const rt = ht.width,
          ft = ht.height,
          Kt = Pt.width,
          it = Pt.height,
          qt = Kt / rt,
          ot = it / ft,
          It = Ut ? Math.max(qt, ot) : Math.min(qt, ot),
          Qt = rt * It,
          Yt = ft * It,
          Bt = (Kt - Qt) / 2,
          Dt = (it - Yt) / 2;
        pt.save(), pt.fillStyle = Gt ? mt.clearColor.toHexString() : "rgba(0, 0, 0, 0)", pt.fillRect(0, 0, kt, et), pt.restore(), pt.drawImage(ht, 0, 0, rt, ft, Bt, Dt, Qt, Yt), At ? (Ot.j.EncodeScreenshotCanvasData(Pt, void 0, Rt, void 0, bt), Lt && Lt("")) : Ot.j.EncodeScreenshotCanvasData(Pt, Lt, Rt, void 0, bt)
      }))
    }
    async function Ft(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Rt = arguments.length > 4 ? arguments[4] : void 0,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((Gt, et) => {
        gt(tt, pt, ht, (tt => {
          "undefined" !== typeof tt ? Gt(tt) : et(new Error("Data is undefined"))
        }), Lt, Ut, Rt, At, bt)
      }))
    }
    async function nt(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        At = arguments.length > 5 ? arguments[5] : void 0,
        bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Ut => {
        gt(tt, pt, {
          width: ht,
          height: Lt
        }, (() => {
          Ut()
        }), Rt, !0, At, bt)
      }))
    }

    function vt(tt, pt, At, bt) {
      let Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        et = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        kt = arguments.length > 7 ? arguments[7] : void 0,
        Ot = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        it = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        qt = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        ot = arguments.length > 11 ? arguments[11] : void 0,
        It = arguments.length > 12 ? arguments[12] : void 0,
        Qt = arguments.length > 13 ? arguments[13] : void 0,
        Yt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Bt = arguments.length > 15 ? arguments[15] : void 0;
      const Dt = pt.bJ();
      if (Dt.frameGraph) return void yt(Dt.frameGraph, pt, At, Ut, Gt, et, kt, ot, Qt, !bt).then((tt => {
        bt && bt(tt)
      }));
      const {
        height: Mt,
        width: Ct,
        finalWidth: jt,
        finalHeight: lt
      } = Nt(tt, pt, At), Xt = {
        width: Ct,
        height: Mt
      };
      if (!Mt || !Ct) return void Tt.c.Error("Invalid 'size' parameter !");
      tt.skipFrameRender = !0;
      const st = tt.getRenderWidth,
        dt = tt.getRenderHeight;
      tt.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && tt._currentRenderTarget ? tt._currentRenderTarget.width : Ct
      }, tt.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && tt._currentRenderTarget ? tt._currentRenderTarget.height : Mt
      }, tt.onResizeObservable.hasObservers() && tt.onResizeObservable.notifyObservers(tt);
      const Wt = new Rt.e("screenShot", Xt, Dt, !1, !1, 0, !1, Lt.d.BILINEAR_SAMPLINGMODE, void 0, it, void 0, void 0, void 0, Gt);
      Wt.renderList = Dt.meshes.slice(), Wt.samples = Gt, Wt.renderSprites = Ot, Wt.activeCamera = pt, Wt.forceLayerMaskCheck = qt, It?.(Wt);
      const ut = Qt || rt.DumpData,
        Pt = () => {
          Dt.incrementRenderId(), Dt.resetCachedMaterial(), (0, Kt.e)((() => Wt.isReadyForRendering() && pt.isReady(!0)), (() => {
            tt.onEndFrameObservable.addOnce((() => {
              jt === Ct && lt === Mt ? Wt.readPixels(void 0, void 0, void 0, !1).then((tt => {
                ut(Ct, Mt, tt, bt, Ut, kt, !0, void 0, ot), Wt.dispose()
              })) : (tt.isWebGPU ? ht.e(737).then((() => ht(68621))) : ht.e(738).then((() => ht(68629)))).then((async () => await (0, ft.d)("pass", Wt.getInternalTexture(), Dt, void 0, void 0, void 0, jt, lt).then((pt => {
                tt._readTexturePixels(pt, jt, lt, -1, 0, null, !0, !1, 0, 0).then((tt => {
                  ut(jt, lt, tt, bt, Ut, kt, !0, void 0, ot), pt.dispose()
                }))
              }))))
            })), Dt.incrementRenderId(), Dt.resetCachedMaterial();
            const Lt = Dt.activeCamera,
              Rt = Dt.activeCameras,
              At = pt.outputRenderTarget,
              Gt = Dt.spritesEnabled;
            Dt.activeCamera = pt, Dt.activeCameras = null, pt.outputRenderTarget = Wt, Dt.spritesEnabled = Ot;
            const et = Dt.meshes;
            Dt.meshes = Wt.renderList || Dt.meshes;
            try {
              Dt.render()
            } finally {
              Dt.activeCamera = Lt, Dt.activeCameras = Rt, pt.outputRenderTarget = At, Dt.spritesEnabled = Gt, Dt.meshes = et, tt.getRenderWidth = st, tt.getRenderHeight = dt, tt.onResizeObservable.hasObservers() && tt.onResizeObservable.notifyObservers(tt), pt.getProjectionMatrix(!0), tt.skipFrameRender = !1
            }
          }), (() => {
            tt.skipFrameRender = !1, tt.getRenderWidth = st, tt.getRenderHeight = dt, Bt?.()
          }), void 0, Yt)
        };
      if (et) {
        const tt = new mt("antialiasing", 1, Dt.activeCamera);
        Wt.addPostProcess(tt), tt.autoClear = !0, tt.onEffectCreatedObservable.addOnce((tt => {
          tt.isReady() ? Pt() : tt.onCompiled = () => {
            Pt()
          }
        }))
      } else Pt()
    }
    async function Zt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 ? arguments[6] : void 0,
        Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        et = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        kt = arguments.length > 10 ? arguments[10] : void 0,
        mt = arguments.length > 11 ? arguments[11] : void 0,
        Tt = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((Ot, rt) => {
        vt(tt, pt, ht, (tt => {
          "undefined" !== typeof tt ? Ot(tt) : rt(new Error("Data is undefined"))
        }), Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt)
      }))
    }
    async function yt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 ? arguments[6] : void 0,
        Ut = arguments.length > 7 ? arguments[7] : void 0,
        Gt = arguments.length > 8 ? arguments[8] : void 0,
        et = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        kt = arguments.length > 10 ? arguments[10] : void 0;
      const mt = tt.engine,
        Tt = tt.textureManager,
        {
          height: Ot,
          width: ft,
          finalWidth: Kt,
          finalHeight: qt
        } = Nt(mt, pt, ht),
        ot = {
          width: ft,
          height: Ot
        },
        It = Gt || rt.DumpData,
        Qt = tt.tasks,
        Yt = Qt.length,
        Bt = tt.pausedExecution,
        Mt = mt.getCaps().parallelShaderCompile;
      Tt.setBackBufferTextures(0, 0, {
        size: ot,
        options: {
          createMipMaps: !1,
          samples: Rt,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: ot,
        options: {
          createMipMaps: !1,
          samples: Rt,
          types: [0],
          formats: [mt.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let jt = it;
      if (At) {
        const pt = new Dt("fxaa", tt);
        pt.sourceTexture = jt, jt = pt.outputTexture, tt.addTask(pt)
      }
      if (Kt !== ft || qt !== Ot) {
        const pt = new Ct("pass", tt);
        pt.sourceTexture = jt, pt.targetTexture = tt.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Kt,
            height: qt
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
        }), jt = pt.outputTexture, tt.addTask(pt)
      }
      const lt = ut.FindMainObjectRenderer(tt);
      let Xt = null;
      lt && (Xt = lt.camera, lt.camera = pt), mt.getCaps().parallelShaderCompile = void 0, await tt.buildAsync();
      const st = kt ?? (Tt.hasHistoryTextures ? 32 : 1);
      for (let rt = 0; rt < st; ++rt) tt.execute();
      tt.pausedExecution = !0, mt.getCaps().parallelShaderCompile = Mt;
      for (let rt = Yt; rt < Qt.length; ++rt) tt.tasks[rt].dispose();
      tt.tasks.length = Yt, lt && Xt && (lt.camera = Xt);
      const dt = tt.textureManager.getTextureFromHandle(jt);
      return dt.incrementReferences(), Tt.resetBackBufferTextures(), await tt.buildAsync(), tt.pausedExecution = Bt, new Promise((tt => {
        mt._readTexturePixels(dt, Kt, qt, -1, 0, null, !0, !1, 0, 0).then((async pt => {
          dt.dispose(), It(Kt, qt, pt, et ? void 0 : pt => tt(pt), Lt, bt, !0, void 0, Ut), et && tt(null)
        }))
      }))
    }

    function Nt(tt, pt, ht) {
      let Lt = 0,
        Rt = 0,
        At = 0,
        bt = 0;
      if ("object" === typeof ht) {
        const Ut = ht.precision ? Math.abs(ht.precision) : 1;
        ht.width && ht.height ? (Lt = ht.height * Ut, Rt = ht.width * Ut) : ht.width && !ht.height ? (Rt = ht.width * Ut, Lt = Math.round(Rt / tt.getAspectRatio(pt))) : ht.height && !ht.width ? (Lt = ht.height * Ut, Rt = Math.round(Lt * tt.getAspectRatio(pt))) : (Rt = Math.round(tt.getRenderWidth() * Ut), Lt = Math.round(Rt / tt.getAspectRatio(pt))), ht.finalWidth && ht.finalHeight ? (bt = ht.finalHeight, At = ht.finalWidth) : ht.finalWidth && !ht.finalHeight ? (At = ht.finalWidth, bt = Math.round(At / tt.getAspectRatio(pt))) : ht.finalHeight && !ht.finalWidth ? (bt = ht.finalHeight, At = Math.round(bt * tt.getAspectRatio(pt))) : (At = Rt, bt = Lt)
      } else isNaN(ht) || (Lt = ht, Rt = ht, At = ht, bt = ht);
      return Rt && (Rt = Math.floor(Rt)), Lt && (Lt = Math.floor(Lt)), At && (At = Math.floor(At)), bt && (bt = Math.floor(bt)), {
        height: 0 | Lt,
        width: 0 | Rt,
        finalWidth: 0 | At,
        finalHeight: 0 | bt
      }
    }
    const wt = {
      CreateScreenshot: gt,
      CreateScreenshotAsync: Ft,
      CreateScreenshotWithResizeAsync: nt,
      CreateScreenshotUsingRenderTarget: vt,
      CreateScreenshotUsingRenderTargetAsync: Zt,
      CreateScreenshotForFrameGraphAsync: yt
    };
    let xt = !1;

    function Ht() {
      if (xt) return;
      xt = !0;
      Ot.j.CreateScreenshot = gt, Ot.j.CreateScreenshotAsync = Ft, Ot.j.CreateScreenshotUsingRenderTarget = vt, Ot.j.CreateScreenshotUsingRenderTargetAsync = Zt
    }
    Ht()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);