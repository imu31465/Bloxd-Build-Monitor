export const id = 298;
export const ids = [298, 299];
export const modules = {
  43970: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      c: () => Ks
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(40390),
      Xs = xs(43974),
      rs = xs(43930),
      Es = xs(40317);
    let qs = (() => {
        var ss;
        let ds, xs, rs = Xs.e,
          Es = [],
          qs = [],
          Ns = [],
          Ks = [];
        return ss = class extends rs {
          constructor(ss, ds, xs, Bs) {
            super(ss, xs, Bs), this.groundColor = (0, fs.l)(this, Es, new Ys.c(0, 0, 0)), this.direction = ((0, fs.l)(this, qs), (0, fs.l)(this, Ns, void 0)), (0, fs.l)(this, Ks), this.direction = ds || Gs.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Gs.o.Normalize(ss.subtract(Gs.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, ds) {
            const xs = Gs.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", xs.x, xs.y, xs.z, 0, ds), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ds), this
          }
          transferToNodeMaterialEffect(ss, ds) {
            const xs = Gs.o.Normalize(this.direction);
            return ss.setFloat3(ds, xs.x, xs.y, xs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Gs.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Xs.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, ds) {
            ss["HEMILIGHT" + ds] = !0
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(rs[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.p)()], xs = [(0, Bs.H)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, ds) => {
                ss.groundColor = ds
              }
            },
            metadata: Gs
          }, Es, qs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, ds) => {
                ss.direction = ds
              }
            },
            metadata: Gs
          }, Ns, Ks), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss
      })(),
      Ns = !1;

    function Ks() {
      Ns || (Ns = !0, rs.e.AddNodeConstructor("Light_Type_3", ((ss, ds) => () => new qs(ss, Gs.o.Zero(), ds))), (0, Es.e)("BABYLON.HemisphericLight", qs))
    }
  },
  40990: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(40997);
    class Bs {
      static GetPlanes(ss) {
        const ds = [];
        for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
        return Bs.GetPlanesToRef(ss, ds), ds
      }
      static GetNearPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[2], ds.normal.y = xs[7] + xs[6], ds.normal.z = xs[11] + xs[10], ds.d = xs[15] + xs[14], ds.normalize()
      }
      static GetFarPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[2], ds.normal.y = xs[7] - xs[6], ds.normal.z = xs[11] - xs[10], ds.d = xs[15] - xs[14], ds.normalize()
      }
      static GetLeftPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[0], ds.normal.y = xs[7] + xs[4], ds.normal.z = xs[11] + xs[8], ds.d = xs[15] + xs[12], ds.normalize()
      }
      static GetRightPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[0], ds.normal.y = xs[7] - xs[4], ds.normal.z = xs[11] - xs[8], ds.d = xs[15] - xs[12], ds.normalize()
      }
      static GetTopPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[1], ds.normal.y = xs[7] - xs[5], ds.normal.z = xs[11] - xs[9], ds.d = xs[15] - xs[13], ds.normalize()
      }
      static GetBottomPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[1], ds.normal.y = xs[7] + xs[5], ds.normal.z = xs[11] + xs[9], ds.d = xs[15] + xs[13], ds.normalize()
      }
      static GetPlanesToRef(ss, ds) {
        Bs.GetNearPlaneToRef(ss, ds[0]), Bs.GetFarPlaneToRef(ss, ds[1]), Bs.GetLeftPlaneToRef(ss, ds[2]), Bs.GetRightPlaneToRef(ss, ds[3]), Bs.GetTopPlaneToRef(ss, ds[4]), Bs.GetBottomPlaneToRef(ss, ds[5])
      }
      static IsPointInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; xs++)
          if (ds[xs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40997: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(40273);
    class Bs {
      constructor(ss, ds, xs, Bs) {
        this.normal = new fs.o(ss, ds, xs), this.d = Bs
      }
      cGs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Bs(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ss = this.normal.getHashCode();
        return ss = 397 * ss ^ this.d, ss
      }
      normalize() {
        const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ds = 0;
        return 0 !== ss && (ds = 1 / ss), this.normal.x *= ds, this.normal.y *= ds, this.normal.z *= ds, this.d *= ds, this
      }
      transform(ss) {
        const ds = Bs._TmpMatrix;
        ss.invertToRef(ds);
        const xs = ds.m,
          fs = this.normal.x,
          Gs = this.normal.y,
          Ys = this.normal.z,
          Xs = this.d,
          rs = fs * xs[0] + Gs * xs[1] + Ys * xs[2] + Xs * xs[3],
          Es = fs * xs[4] + Gs * xs[5] + Ys * xs[6] + Xs * xs[7],
          qs = fs * xs[8] + Gs * xs[9] + Ys * xs[10] + Xs * xs[11],
          Ns = fs * xs[12] + Gs * xs[13] + Ys * xs[14] + Xs * xs[15];
        return new Bs(rs, Es, qs, Ns)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ds, xs) {
        const fs = ds.x - ss.x,
          Bs = ds.y - ss.y,
          Gs = ds.z - ss.z,
          Ys = xs.x - ss.x,
          Xs = xs.y - ss.y,
          rs = xs.z - ss.z,
          Es = Bs * rs - Gs * Xs,
          qs = Gs * Ys - fs * rs,
          Ns = fs * Xs - Bs * Ys,
          Ks = Math.sqrt(Es * Es + qs * qs + Ns * Ns);
        let ws;
        return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ds) {
        return fs.o.Dot(this.normal, ss) <= ds
      }
      signedDistanceTo(ss) {
        return fs.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new Bs(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ds, xs) {
        const fs = new Bs(0, 0, 0, 0);
        return fs.copyFromPoints(ss, ds, xs), fs
      }
      static FromPositionAndNormal(ss, ds) {
        const xs = new Bs(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ds, xs)
      }
      static FromPositionAndNormalToRef(ss, ds, xs) {
        return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ds, xs) {
        const Bs = -(ds.x * ss.x + ds.y * ss.y + ds.z * ss.z);
        return fs.o.Dot(xs, ds) + Bs
      }
    }
    Bs._TmpMatrix = fs.d.Identity()
  },
  41336: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds, xs, fs) {
        this.x = ss, this.y = ds, this.width = xs, this.height = fs
      }
      toGlobal(ss, ds) {
        return new fs(this.x * ss, this.y * ds, this.width * ss, this.height * ds)
      }
      toGlobalToRef(ss, ds, xs) {
        return xs.x = this.x * ss, xs.y = this.y * ds, xs.width = this.width * ss, xs.height = this.height * ds, this
      }
      clone() {
        return new fs(this.x, this.y, this.width, this.height)
      }
    }
  },
  42002: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004);
    const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ds) : null;
    class Gs {
      static DeepCopy(ss, ds, xs, Gs) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Xs = function(ss) {
          const ds = [];
          do {
            const xs = Object.getOwnPropertyNames(ss);
            for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ds
        }(ss);
        for (const Es of Xs) {
          if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
          if (Es.endsWith("Observable")) continue;
          if (xs && -1 !== xs.indexOf(Es)) continue;
          const Xs = ss[Es],
            qs = typeof Xs;
          if ("function" !== qs) try {
            if ("object" === qs)
              if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
              else if (Xs instanceof Array) {
              if (ds[Es] = [], Xs.length > 0)
                if ("object" == typeof Xs[0])
                  for (let ss = 0; ss < Xs.length; ss++) {
                    const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
                  } else ds[Es] = Xs.slice(0)
            } else ds[Es] = Bs(Xs, ds, Ys);
            else ds[Es] = Xs
          } catch (rs) {
            fs.d.Warn(rs.message)
          }
        }
      }
    }
  },
  41150: (ss, ds, xs) => {
    function fs() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ds = 16 * Math.random() | 0;
        return ("x" === ss ? ds : 3 & ds | 8).toString(16)
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42004: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static _CheckLimit(ss, ds) {
        let xs = fs._LogLimitOutputs[ss];
        return xs ? xs.current++ : (xs = {
          limit: ds,
          current: 1
        }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = fs._LogLimitOutputs[ss];
        if (!xs || !fs.MessageLimitReached) return;
        const Bs = this._Levels[ds];
        xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
      }
      static _AddLogEntry(ss) {
        fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ds = ss => ss < 10 ? "0" + ss : "" + ss,
          xs = new Date;
        return "[" + ds(xs.getHours()) + ":" + ds(xs.getMinutes()) + ":" + ds(xs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ds) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const Bs = Array.isArray(ds) ? ds[0] : ds;
        if (void 0 !== xs && !fs._CheckLimit(Bs, xs)) return;
        const Gs = fs._FormatMessage(Bs),
          Ys = this._Levels[ss],
          Xs = Array.isArray(ds) ? ds.slice(1) : [];
        Ys.logFunc && Ys.logFunc("BJS - " + Gs, ...Xs);
        const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
        fs._AddLogEntry(rs), fs._GenerateLimitMessage(Bs, ss)
      }
      static get LogCache() {
        return fs._LogCache
      }
      static ClearLogCache() {
        fs._LogCache = "", fs._LogLimitOutputs = {}, fs.errorsCount = 0
      }
      static set LogLevels(ss) {
        fs.Log = fs._LogDisabled, fs.Warn = fs._LogDisabled, fs.Error = fs._LogDisabled;
        const ds = [fs.MessageLogLevel, fs.WarningLogLevel, fs.ErrorLogLevel];
        for (const xs of ds)
          if ((ss & xs) === xs) {
            const ss = this._Levels[xs];
            fs[ss.name] = fs._LogEnabled.bind(fs, xs)
          }
      }
    }
    fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels = [{}, {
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
    }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
  },
  67175: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CreateScreenshot: () => As,
      CreateScreenshotAsync: () => zs,
      CreateScreenshotForFrameGraphAsync: () => ms,
      CreateScreenshotUsingRenderTarget: () => ls,
      CreateScreenshotUsingRenderTargetAsync: () => os,
      CreateScreenshotWithResizeAsync: () => as,
      RegisterScreenshotTools: () => Ps,
      ScreenshotTools: () => Qs
    });
    var fs = xs(44225),
      Bs = xs(56714),
      Gs = xs(56704),
      Ys = xs(43740),
      Xs = xs(56708),
      rs = xs(40293),
      Es = xs(40273);
    class qs extends Xs.d {
      static _GetDefines(ss) {
        if (!ss) return null;
        return ss.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ss, ds) {
        ss ? (this._webGPUReady = !0, ds.push(Promise.all([xs.e(728).then((() => xs(67386))), xs.e(729).then((() => xs(67395)))]))) : ds.push(Promise.all([xs.e(730).then((() => xs(67403))), xs.e(731).then((() => xs(67409)))]))
      }
      constructor(ss) {
        const ds = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || rs.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: qs.VertexUrl,
          fragmentShader: qs.FragmentUrl,
          uniforms: qs.Uniforms
        };
        super({
          ...ds,
          defines: qs._GetDefines(ds.engine)
        }), this.texelSize = new Es.m(0, 0)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ss), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    qs.VertexUrl = "fxaa", qs.FragmentUrl = "fxaa", qs.Uniforms = ["texelSize"];
    class Ns extends Gs.c {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Bs = arguments.length > 3 ? arguments[3] : void 0,
          Gs = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const rs = {
          uniforms: qs.Uniforms,
          size: "number" === typeof ds ? ds : void 0,
          camera: xs,
          samplingMode: Bs || fs.i.BILINEAR_SAMPLINGMODE,
          engine: Gs,
          reusable: Ys,
          textureType: Xs,
          ...ds
        };
        super(ss, qs.FragmentUrl, {
          effectWrapper: "number" !== typeof ds && ds.effectWrapper ? void 0 : new qs(ss, Gs, rs),
          ...rs
        }), this.onApplyObservable.add((ss => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ss, ds, xs, fs) {
        return Ys.b.Parse((() => new Ns(ss.name, ss.options, ds, ss.renderTargetSamplingMode, xs.IK(), ss.reusable)), ss, xs, fs)
      }
    }
    var Ks = xs(42004),
      ws = xs(43823),
      Ls = xs(56724),
      Vs = xs(56712),
      Fs = xs(43621);
    const is = 0;
    class Os {
      constructor(ss, ds, xs) {
        this.name = ss, this._parentTask = ds, this._context = xs, this.disabled = !1
      }
      setInitializeFunc(ss) {
        this._initFunc = ss
      }
      setExecuteFunc(ss) {
        this._executeFunc = ss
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
    class ps extends Os {
      static IsObjectListPass(ss) {
        return void 0 !== ss.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ss) {
        this._objectList = ss
      }
      constructor(ss, ds, xs, fs) {
        super(ss, ds, xs), this._engine = fs
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class us extends Os {
      static IsRenderPass(ss) {
        return void 0 !== ss.setRenderTarget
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
      constructor(ss, ds, xs, fs) {
        super(ss, ds, xs), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = fs
      }
      setRenderTarget(ss) {
        this._renderTarget = ss
      }
      setRenderTargetDepth(ss) {
        this._renderTargetDepth = ss
      }
      addDependencies(ss) {
        if (void 0 !== ss)
          if (Array.isArray(ss))
            for (const ds of ss) this._dependencies.add(ds);
          else this._dependencies.add(ss)
      }
      collectDependencies(ss) {
        const ds = this._dependencies.keys();
        for (let xs = ds.next(); !0 !== xs.done; xs = ds.next()) ss.add(xs.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const xs of this._renderTarget) void 0 !== xs && ss.add(xs);
          else ss.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ss.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ss) {
        const ds = this.frameGraphRenderTarget.renderTargetWrapper;
        if (ds)
          for (const xs of ss) ds.setLayerAndFaceIndex(xs.targetIndex, xs.layerIndex, xs.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var gs = xs(40298);
    class es {
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
      }
      get disabled() {
        return this._disabled
      }
      set disabled(ss) {
        this._disabled = ss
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
      constructor(ss, ds) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new gs.c, this.onBeforeTaskExecute = new gs.c, this.onAfterTaskExecute = new gs.c, this.name = ss, this._frameGraph = ds, this._reset()
      }
      _reset() {
        for (const ss of this._passes) ss._dispose();
        for (const ss of this._passesDisabled) ss._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ss, ds) {
        ds ? this._passesDisabled.push(ss) : this._passes.push(ss)
      }
      _checkTask() {
        let ss, ds = null,
          xs = null;
        for (const Xs of this._passes) {
          const fs = Xs._isValid();
          if (fs) throw new Error(`Pass "${Xs.name}" is not valid. ${fs}`);
          if (us.IsRenderPass(Xs)) {
            const ss = Array.isArray(Xs.renderTarget) ? Xs.renderTarget : [Xs.renderTarget];
            ds = [];
            for (const xs of ss) void 0 !== xs && ds.push(this._frameGraph.textureManager.getTextureFromHandle(xs));
            xs = void 0 !== Xs.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Xs.renderTargetDepth) : null
          } else ps.IsObjectListPass(Xs) && (ss = Xs.objectList)
        }
        let fs, Bs = null,
          Gs = [],
          Ys = null;
        for (const Xs of this._passesDisabled) {
          const ss = Xs._isValid();
          if (ss) throw new Error(`Pass "${Xs.name}" is not valid. ${ss}`);
          if (us.IsRenderPass(Xs)) {
            const ss = Array.isArray(Xs.renderTarget) ? Xs.renderTarget : [Xs.renderTarget];
            Bs = [];
            for (const ds of ss) void 0 !== ds && Bs.push(this._frameGraph.textureManager.getTextureFromHandle(ds));
            Gs = ss, Ys = void 0 !== Xs.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Xs.renderTargetDepth) : null
          } else ps.IsObjectListPass(Xs) && (fs = Xs.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(ds, Bs)) {
            let ss = !0;
            for (const ds of Gs)
              if (void 0 !== ds && !this._frameGraph.textureManager.isHistoryTexture(ds)) {
                ss = !1;
                break
              } if (!ss) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (xs !== Ys && null !== Ys) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ss !== fs && null !== fs) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ss = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const ds of ss) ds._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const ss of this._passes) ss._initialize();
          for (const ss of this._passesDisabled) ss._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(ss, ds) {
        if (null === ss || null === ds) return ss === ds;
        if (ss.length !== ds.length) return !1;
        for (let xs = 0; xs < ss.length; xs++)
          if (ss[xs] !== ds[xs]) return !1;
        return !0
      }
    }
    class Rs extends es {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ss) {
        this.postProcess.alphaMode = ss
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ss, ds, xs) {
        super(ss, ds), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = xs, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const fs = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (fs && (fs.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, fs), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), fs) {
          const ss = this._frameGraph.textureManager.getTextureAbsoluteDimensions(fs);
          this._sourceWidth = ss.width, this._sourceHeight = ss.height
        }
        const Bs = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = Bs.size.width, this._outputHeight = Bs.size.height;
        const Gs = this._frameGraph.addRenderPass(this.name);
        if (Gs.depthReadOnly = this.depthReadOnly, Gs.stencilReadOnly = this.stencilReadOnly, Gs.addDependencies(this.sourceTexture), Gs.setRenderTarget(this.outputTexture), Gs.setRenderTargetDepth(this.depthAttachmentTexture), Gs.setExecuteFunc((ss => {
            ss.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ss.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), ds?.(ss), this.viewport && ss.setViewport(this.viewport), ss.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ss.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), xs?.(ss), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ss.restoreDefaultFramebuffer(), ss.popDebugGroup()
          })), !ss) {
          const ss = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ss.depthReadOnly = this.depthReadOnly, ss.stencilReadOnly = this.stencilReadOnly, ss.addDependencies(this.sourceTexture), ss.setRenderTarget(this.outputTexture), ss.setRenderTargetDepth(this.depthAttachmentTexture), ss.setExecuteFunc((ss => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ss.setViewport(this.viewport), ss.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Gs
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Ss extends Rs {
      constructor(ss, ds, xs) {
        super(ss, ds, xs || new qs(ss, ds.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = super.record(ss, ds, xs);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, fs
      }
    }
    var bs = xs(56718);
    class Ws extends Rs {
      constructor(ss, ds, xs) {
        super(ss, ds, xs || new bs.g(ss, ds.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var cs = xs(43818),
      Hs = xs(43901),
      vs = xs(43862),
      Us = xs(43970),
      Ts = xs(40390);
    class ys {
      getRenderCamera(ss) {
        if (this._renderCamera) return this._renderCamera;
        {
          let ds;
          return ds = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ss && ds && ds.isRigCamera ? ds.rigParent : ds
        }
      }
      setRenderCamera(ss) {
        this._renderCamera = ss
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Us.b("shared gizmo light", new Es.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Ts.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == ys._DefaultUtilityLayer ? ys._CreateDefaultUtilityLayerFromScene(rs.c.LastCreatedScene) : ys._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ss) {
        return ys._DefaultUtilityLayer = new ys(ss), ys._DefaultUtilityLayer.originalScene.f_.addOnce((() => {
          ys._DefaultUtilityLayer = null
        })), ys._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == ys._DefaultKeepDepthUtilityLayer ? ys._CreateDefaultKeepUtilityLayerFromScene(rs.c.LastCreatedScene) : ys._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ss) {
        return ys._DefaultKeepDepthUtilityLayer = new ys(ss), ys._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, ys._DefaultKeepDepthUtilityLayer.originalScene.f_.addOnce((() => {
          ys._DefaultKeepDepthUtilityLayer = null
        })), ys._DefaultKeepDepthUtilityLayer
      }
      constructor(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ss, this.handleEvents = ds, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new gs.c, this.utilityLayerScene = new cs.h(ss.IK(), {
          virtual: !0,
          useFloatingOrigin: ss.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ss.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), ds && (this._originalPointerObserver = ss.onPrePointerObservable.add((ds => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && ds.type !== Hs.c.POINTERMOVE && ds.type !== Hs.c.POINTERUP && ds.type !== Hs.c.POINTERDOWN && ds.type !== Hs.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ss.pointerX, this.utilityLayerScene.pointerY = ss.pointerY;
          const xs = ds.event;
          if (ss.isPointerCaptured(xs.pointerId)) return void(this._pointerCaptures[xs.pointerId] = !1);
          const fs = xs => {
              let fs;
              if (ds.nearInteractionPickingInfo) fs = ds.nearInteractionPickingInfo.pickedMesh.x_() == xs ? ds.nearInteractionPickingInfo : new vs.c;
              else if (xs !== this.utilityLayerScene && ds.originalPickingInfo) fs = ds.originalPickingInfo;
              else {
                let Bs = null;
                this._renderCamera && (Bs = xs._activeCamera, xs._activeCamera = this._renderCamera, ds.ray = null), fs = ds.ray ? xs.pickWithRay(ds.ray) : xs.RN(ss.pointerX, ss.pointerY), Bs && (xs._activeCamera = Bs)
              }
              return fs
            },
            Bs = fs(this.utilityLayerScene);
          if (!ds.ray && Bs && (ds.ray = Bs.ray), ds.originalPickingInfo?.aimTransform && Bs && (Bs.aimTransform = ds.originalPickingInfo.aimTransform, Bs.gripTransform = ds.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(ds), this.onlyCheckPointerDownEvents && ds.type != Hs.c.POINTERDOWN) return ds.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Hs.j(ds.type, ds.event, Bs), ds.type), void(ds.type === Hs.c.POINTERUP && this._pointerCaptures[xs.pointerId] && (this._pointerCaptures[xs.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Bs && Bs.hit && (ds.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Hs.j(ds.type, ds.event, Bs), ds.type), ds.skipOnPointerObservable = !0);
          else {
            const xs = fs(ss),
              Gs = ds.event;
            xs && Bs && (0 === Bs.distance && xs.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(xs.pickedMesh) ? (this._notifyObservers(ds, xs, Gs), ds.skipOnPointerObservable = !0) : ds.type === Hs.c.POINTERDOWN ? (this._pointerCaptures[Gs.pointerId] = !0, this._notifyObservers(ds, xs, Gs)) : ds.type !== Hs.c.POINTERMOVE && ds.type !== Hs.c.POINTERUP || (this._lastPointerEvents[Gs.pointerId] && (this.onPointerOutObservable.notifyObservers(Gs.pointerId), delete this._lastPointerEvents[Gs.pointerId]), this._notifyObservers(ds, xs, Gs)) : !this._pointerCaptures[Gs.pointerId] && (Bs.distance < xs.distance || 0 === xs.distance) ? (this._notifyObservers(ds, Bs, Gs), ds.skipOnPointerObservable || (ds.skipOnPointerObservable = Bs.distance > 0)) : !this._pointerCaptures[Gs.pointerId] && Bs.distance >= xs.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(xs.pickedMesh) ? (this._notifyObservers(ds, xs, Gs), ds.skipOnPointerObservable = !0) : (ds.type !== Hs.c.POINTERMOVE && ds.type !== Hs.c.POINTERUP || this._lastPointerEvents[Gs.pointerId] && (this.onPointerOutObservable.notifyObservers(Gs.pointerId), delete this._lastPointerEvents[Gs.pointerId]), this._notifyObservers(ds, Bs, Gs))), ds.type === Hs.c.POINTERUP && this._pointerCaptures[Gs.pointerId] && (this._pointerCaptures[Gs.pointerId] = !1))
          }
        })), this._originalPointerObserver && ss.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, xs || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ss => {
          this.shouldRender && ss == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.f_.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ss, ds, xs) {
        ss.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Hs.j(ss.type, ss.event, ds), ss.type), this._lastPointerEvents[xs.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ss = this.utilityLayerScene.activeCamera.x_(),
            ds = this.utilityLayerScene.activeCamera;
          ds._scene = this.utilityLayerScene, ds.leftCamera && (ds.leftCamera._scene = this.utilityLayerScene), ds.rightCamera && (ds.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), ds._scene = ss, ds.leftCamera && (ds.leftCamera._scene = ss), ds.rightCamera && (ds.rightCamera._scene = ss)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.f_.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    ys._DefaultUtilityLayer = null, ys._DefaultKeepDepthUtilityLayer = null;
    const Zs = {
      FindMainCamera: function(ss) {
        return ss.findMainCamera()
      },
      FindMainObjectRenderer: function(ss) {
        return ss.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = ss.Dw,
          fs = new ys(xs, ds, !0);
        fs.utilityLayerScene.activeCamera = xs.activeCamera;
        let Bs = Zs.FindMainCamera(xs.frameGraph);
        !Bs && xs.cameras.length > 0 && (Bs = xs.cameras[0]), Bs && (fs.setRenderCamera(Bs), fs.utilityLayerScene.activeCamera = Bs);
        const Gs = xs.onAfterRenderObservable.add((() => {
          fs.render()
        }));
        return fs.utilityLayerScene.f_.addOnce((() => {
          xs.onAfterRenderObservable.remove(Gs)
        })), fs
      }
    };
    let Cs = null;

    function As(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 ? arguments[6] : void 0,
        Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: Es,
        width: qs
      } = Is(ss, ds, xs);
      if (!Es || !qs) return void Ks.d.Error("Invalid 'size' parameter !");
      const Ns = ds.x_();
      let Ls = Ns.activeCamera !== ds;
      if (Ns.frameGraph) {
        const ss = Zs.FindMainObjectRenderer(Ns.frameGraph);
        ss && (Ls = ss.camera !== ds)
      }
      Ls ? ls(ss, ds, xs, (ss => {
        if (Gs) {
          const ds = new Blob([ss]);
          ws.f.DownloadBlob(ds), fs && fs("")
        } else fs && fs(ss)
      }), Bs, 1, ss.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Ys) : ss.onEndFrameObservable.addOnce((() => {
        Cs || (Cs = document.createElement("canvas")), Cs.width = qs, Cs.height = Es;
        const ds = Cs.getContext("2d"),
          xs = ss.getRenderingCanvas();
        if (!ds || !xs) return void Ks.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Ls = xs.width,
          Vs = xs.height,
          Fs = Cs.width,
          is = Cs.height,
          Os = Fs / Ls,
          ps = is / Vs,
          us = Xs ? Math.max(Os, ps) : Math.min(Os, ps),
          gs = Ls * us,
          es = Vs * us,
          Rs = (Fs - gs) / 2,
          Ss = (is - es) / 2;
        ds.save(), ds.fillStyle = rs ? Ns.clearColor.toHexString() : "rgba(0, 0, 0, 0)", ds.fillRect(0, 0, qs, Es), ds.restore(), ds.drawImage(xs, 0, 0, Ls, Vs, Rs, Ss, gs, es), Gs ? (ws.f.EncodeScreenshotCanvasData(Cs, void 0, Bs, void 0, Ys), fs && fs("")) : ws.f.EncodeScreenshotCanvasData(Cs, fs, Bs, void 0, Ys)
      }))
    }
    async function zs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Bs = arguments.length > 4 ? arguments[4] : void 0,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((rs, Es) => {
        As(ss, ds, xs, (ss => {
          "undefined" !== typeof ss ? rs(ss) : Es(new Error("Data is undefined"))
        }), fs, Xs, Bs, Gs, Ys)
      }))
    }
    async function as(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Gs = arguments.length > 5 ? arguments[5] : void 0,
        Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Xs => {
        As(ss, ds, {
          width: xs,
          height: fs
        }, (() => {
          Xs()
        }), Bs, !0, Gs, Ys)
      }))
    }

    function ls(ss, ds, Gs, Ys) {
      let Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        rs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        qs = arguments.length > 7 ? arguments[7] : void 0,
        ws = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        is = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Os = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        ps = arguments.length > 11 ? arguments[11] : void 0,
        us = arguments.length > 12 ? arguments[12] : void 0,
        gs = arguments.length > 13 ? arguments[13] : void 0,
        es = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Rs = arguments.length > 15 ? arguments[15] : void 0;
      const Ss = ds.x_();
      if (Ss.frameGraph) return void ms(Ss.frameGraph, ds, Gs, Xs, rs, Es, qs, ps, gs, !Ys).then((ss => {
        Ys && Ys(ss)
      }));
      const {
        height: bs,
        width: Ws,
        finalWidth: cs,
        finalHeight: Hs
      } = Is(ss, ds, Gs), vs = {
        width: Ws,
        height: bs
      };
      if (!bs || !Ws) return void Ks.d.Error("Invalid 'size' parameter !");
      ss.skipFrameRender = !0;
      const Us = ss.getRenderWidth,
        Ts = ss.getRenderHeight;
      ss.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.width : Ws
      }, ss.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.height : bs
      }, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss);
      const ys = new Bs.c("screenShot", vs, Ss, !1, !1, 0, !1, fs.i.BILINEAR_SAMPLINGMODE, void 0, is, void 0, void 0, void 0, rs);
      ys.renderList = Ss.meshes.slice(), ys.samples = rs, ys.renderSprites = ws, ys.activeCamera = ds, ys.forceLayerMaskCheck = Os, us?.(ys);
      const Zs = gs || Ls.DumpData,
        Cs = () => {
          Ss.incrementRenderId(), Ss.resetCachedMaterial(), (0, Fs.e)((() => ys.isReadyForRendering() && ds.isReady(!0)), (() => {
            ss.onEndFrameObservable.addOnce((() => {
              cs === Ws && Hs === bs ? ys.readPixels(void 0, void 0, void 0, !1).then((ss => {
                Zs(Ws, bs, ss, Ys, Xs, qs, !0, void 0, ps), ys.dispose()
              })) : (ss.isWebGPU ? xs.e(724).then((() => xs(67359))) : xs.e(725).then((() => xs(67366)))).then((async () => await (0, Vs.d)("pass", ys.getInternalTexture(), Ss, void 0, void 0, void 0, cs, Hs).then((ds => {
                ss._readTexturePixels(ds, cs, Hs, -1, 0, null, !0, !1, 0, 0).then((ss => {
                  Zs(cs, Hs, ss, Ys, Xs, qs, !0, void 0, ps), ds.dispose()
                }))
              }))))
            })), Ss.incrementRenderId(), Ss.resetCachedMaterial();
            const fs = Ss.activeCamera,
              Bs = Ss.activeCameras,
              Gs = ds.outputRenderTarget,
              rs = Ss.spritesEnabled;
            Ss.activeCamera = ds, Ss.activeCameras = null, ds.outputRenderTarget = ys, Ss.spritesEnabled = ws;
            const Es = Ss.meshes;
            Ss.meshes = ys.renderList || Ss.meshes;
            try {
              Ss.render()
            } finally {
              Ss.activeCamera = fs, Ss.activeCameras = Bs, ds.outputRenderTarget = Gs, Ss.spritesEnabled = rs, Ss.meshes = Es, ss.getRenderWidth = Us, ss.getRenderHeight = Ts, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss), ds.getProjectionMatrix(!0), ss.skipFrameRender = !1
            }
          }), (() => {
            ss.skipFrameRender = !1, ss.getRenderWidth = Us, ss.getRenderHeight = Ts, Rs?.()
          }), void 0, es)
        };
      if (Es) {
        const ss = new Ns("antialiasing", 1, Ss.activeCamera);
        ys.addPostProcess(ss), ss.autoClear = !0, ss.onEffectCreatedObservable.addOnce((ss => {
          ss.isReady() ? Cs() : ss.onCompiled = () => {
            Cs()
          }
        }))
      } else Cs()
    }
    async function os(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 ? arguments[6] : void 0,
        Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Es = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        qs = arguments.length > 10 ? arguments[10] : void 0,
        Ns = arguments.length > 11 ? arguments[11] : void 0,
        Ks = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((ws, Ls) => {
        ls(ss, ds, xs, (ss => {
          "undefined" !== typeof ss ? ws(ss) : Ls(new Error("Data is undefined"))
        }), fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks)
      }))
    }
    async function ms(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 ? arguments[6] : void 0,
        Xs = arguments.length > 7 ? arguments[7] : void 0,
        rs = arguments.length > 8 ? arguments[8] : void 0,
        Es = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        qs = arguments.length > 10 ? arguments[10] : void 0;
      const Ns = ss.engine,
        Ks = ss.textureManager,
        {
          height: ws,
          width: Vs,
          finalWidth: Fs,
          finalHeight: Os
        } = Is(Ns, ds, xs),
        ps = {
          width: Vs,
          height: ws
        },
        us = rs || Ls.DumpData,
        gs = ss.tasks,
        es = gs.length,
        Rs = ss.pausedExecution,
        bs = Ns.getCaps().parallelShaderCompile;
      Ks.setBackBufferTextures(0, 0, {
        size: ps,
        options: {
          createMipMaps: !1,
          samples: Bs,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: ps,
        options: {
          createMipMaps: !1,
          samples: Bs,
          types: [0],
          formats: [Ns.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let cs = is;
      if (Gs) {
        const ds = new Ss("fxaa", ss);
        ds.sourceTexture = cs, cs = ds.outputTexture, ss.addTask(ds)
      }
      if (Fs !== Vs || Os !== ws) {
        const ds = new Ws("pass", ss);
        ds.sourceTexture = cs, ds.targetTexture = ss.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Fs,
            height: Os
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
        }), cs = ds.outputTexture, ss.addTask(ds)
      }
      const Hs = Zs.FindMainObjectRenderer(ss);
      let vs = null;
      Hs && (vs = Hs.camera, Hs.camera = ds), Ns.getCaps().parallelShaderCompile = void 0, await ss.buildAsync();
      const Us = qs ?? (Ks.hasHistoryTextures ? 32 : 1);
      for (let Ls = 0; Ls < Us; ++Ls) ss.execute();
      ss.pausedExecution = !0, Ns.getCaps().parallelShaderCompile = bs;
      for (let Ls = es; Ls < gs.length; ++Ls) ss.tasks[Ls].dispose();
      ss.tasks.length = es, Hs && vs && (Hs.camera = vs);
      const Ts = ss.textureManager.getTextureFromHandle(cs);
      return Ts.incrementReferences(), Ks.resetBackBufferTextures(), await ss.buildAsync(), ss.pausedExecution = Rs, new Promise((ss => {
        Ns._readTexturePixels(Ts, Fs, Os, -1, 0, null, !0, !1, 0, 0).then((async ds => {
          Ts.dispose(), us(Fs, Os, ds, Es ? void 0 : ds => ss(ds), fs, Ys, !0, void 0, Xs), Es && ss(null)
        }))
      }))
    }

    function Is(ss, ds, xs) {
      let fs = 0,
        Bs = 0,
        Gs = 0,
        Ys = 0;
      if ("object" === typeof xs) {
        const Xs = xs.precision ? Math.abs(xs.precision) : 1;
        xs.width && xs.height ? (fs = xs.height * Xs, Bs = xs.width * Xs) : xs.width && !xs.height ? (Bs = xs.width * Xs, fs = Math.round(Bs / ss.getAspectRatio(ds))) : xs.height && !xs.width ? (fs = xs.height * Xs, Bs = Math.round(fs * ss.getAspectRatio(ds))) : (Bs = Math.round(ss.getRenderWidth() * Xs), fs = Math.round(Bs / ss.getAspectRatio(ds))), xs.finalWidth && xs.finalHeight ? (Ys = xs.finalHeight, Gs = xs.finalWidth) : xs.finalWidth && !xs.finalHeight ? (Gs = xs.finalWidth, Ys = Math.round(Gs / ss.getAspectRatio(ds))) : xs.finalHeight && !xs.finalWidth ? (Ys = xs.finalHeight, Gs = Math.round(Ys * ss.getAspectRatio(ds))) : (Gs = Bs, Ys = fs)
      } else isNaN(xs) || (fs = xs, Bs = xs, Gs = xs, Ys = xs);
      return Bs && (Bs = Math.floor(Bs)), fs && (fs = Math.floor(fs)), Gs && (Gs = Math.floor(Gs)), Ys && (Ys = Math.floor(Ys)), {
        height: 0 | fs,
        width: 0 | Bs,
        finalWidth: 0 | Gs,
        finalHeight: 0 | Ys
      }
    }
    const Qs = {
      CreateScreenshot: As,
      CreateScreenshotAsync: zs,
      CreateScreenshotWithResizeAsync: as,
      CreateScreenshotUsingRenderTarget: ls,
      CreateScreenshotUsingRenderTargetAsync: os,
      CreateScreenshotForFrameGraphAsync: ms
    };
    let ks = !1;

    function Ps() {
      if (ks) return;
      ks = !0;
      ws.f.CreateScreenshot = As, ws.f.CreateScreenshotAsync = zs, ws.f.CreateScreenshotUsingRenderTarget = ls, ws.f.CreateScreenshotUsingRenderTargetAsync = os
    }
    Ps()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);