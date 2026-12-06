export const id = 297;
export const ids = [297, 298];
export const modules = {
  43808: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      h: () => Ds
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(40170),
      Ps = ts(40282),
      Os = ts(43814),
      zs = ts(43787),
      hs = ts(40220);
    let ps = (() => {
        var ss;
        let Cs, ts, zs = Os.c,
          hs = [],
          ps = [],
          xs = [],
          Ds = [];
        return ss = class extends zs {
          constructor(ss, Cs, ts, os) {
            super(ss, ts, os), this.groundColor = (0, ks.k)(this, hs, new Ps.c(0, 0, 0)), this.direction = ((0, ks.k)(this, ps), (0, ks.k)(this, xs, void 0)), (0, ks.k)(this, Ds), this.direction = Cs || Es.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Es.r.Normalize(ss.subtract(Es.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Cs) {
            const ts = Es.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", ts.x, ts.y, ts.z, 0, Cs), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Cs), this
          }
          transferToNodeMaterialEffect(ss, Cs) {
            const ts = Es.r.Normalize(this.direction);
            return ss.setFloat3(Cs, ts.x, ts.y, ts.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Es.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Os.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Cs) {
            ss["HEMILIGHT" + Cs] = !0
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.f)()], ts = [(0, os.A)()], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Cs) => {
                ss.groundColor = Cs
              }
            },
            metadata: Es
          }, hs, ps), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Cs) => {
                ss.direction = Cs
              }
            },
            metadata: Es
          }, xs, Ds), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss
      })(),
      xs = !1;

    function Ds() {
      xs || (xs = !0, zs.e.AddNodeConstructor("Light_Type_3", ((ss, Cs) => () => new ps(ss, Es.r.Zero(), Cs))), (0, hs.g)("BABYLON.HemisphericLight", ps))
    }
  },
  40833: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40841);
    class os {
      static GetPlanes(ss) {
        const Cs = [];
        for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
        return os.GetPlanesToRef(ss, Cs), Cs
      }
      static GetNearPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
      }
      static GetFarPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
      }
      static GetLeftPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
      }
      static GetRightPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[0], Cs.normal.y = ts[7] - ts[4], Cs.normal.z = ts[11] - ts[8], Cs.d = ts[15] - ts[12], Cs.normalize()
      }
      static GetTopPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[1], Cs.normal.y = ts[7] - ts[5], Cs.normal.z = ts[11] - ts[9], Cs.d = ts[15] - ts[13], Cs.normalize()
      }
      static GetBottomPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
      }
      static GetPlanesToRef(ss, Cs) {
        os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
      }
      static IsPointInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ts++)
          if (Cs[ts].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40841: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(40170);
    class os {
      constructor(ss, Cs, ts, os) {
        this.normal = new ks.r(ss, Cs, ts), this.d = os
      }
      xOs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Cs = 0;
        return 0 !== ss && (Cs = 1 / ss), this.normal.x *= Cs, this.normal.y *= Cs, this.normal.z *= Cs, this.d *= Cs, this
      }
      transform(ss) {
        const Cs = os._TmpMatrix;
        ss.invertToRef(Cs);
        const ts = Cs.m,
          ks = this.normal.x,
          Es = this.normal.y,
          Ps = this.normal.z,
          Os = this.d,
          zs = ks * ts[0] + Es * ts[1] + Ps * ts[2] + Os * ts[3],
          hs = ks * ts[4] + Es * ts[5] + Ps * ts[6] + Os * ts[7],
          ps = ks * ts[8] + Es * ts[9] + Ps * ts[10] + Os * ts[11],
          xs = ks * ts[12] + Es * ts[13] + Ps * ts[14] + Os * ts[15];
        return new os(zs, hs, ps, xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Cs, ts) {
        const ks = Cs.x - ss.x,
          os = Cs.y - ss.y,
          Es = Cs.z - ss.z,
          Ps = ts.x - ss.x,
          Os = ts.y - ss.y,
          zs = ts.z - ss.z,
          hs = os * zs - Es * Os,
          ps = Es * Ps - ks * zs,
          xs = ks * Os - os * Ps,
          Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
        let qs;
        return qs = 0 !== Ds ? 1 / Ds : 0, this.normal.x = hs * qs, this.normal.y = ps * qs, this.normal.z = xs * qs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Cs) {
        return ks.r.Dot(this.normal, ss) <= Cs
      }
      signedDistanceTo(ss) {
        return ks.r.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new os(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Cs, ts) {
        const ks = new os(0, 0, 0, 0);
        return ks.copyFromPoints(ss, Cs, ts), ks
      }
      static FromPositionAndNormal(ss, Cs) {
        const ts = new os(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Cs, ts)
      }
      static FromPositionAndNormalToRef(ss, Cs, ts) {
        return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
        const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
        return ks.r.Dot(ts, Cs) + os
      }
    }
    os._TmpMatrix = ks.b.Identity()
  },
  41185: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
      constructor(ss, Cs, ts, ks) {
        this.x = ss, this.y = Cs, this.width = ts, this.height = ks
      }
      toGlobal(ss, Cs) {
        return new ks(this.x * ss, this.y * Cs, this.width * ss, this.height * Cs)
      }
      toGlobalToRef(ss, Cs, ts) {
        return ts.x = this.x * ss, ts.y = this.y * Cs, ts.width = this.width * ss, ts.height = this.height * Cs, this
      }
      clone() {
        return new ks(this.x, this.y, this.width, this.height)
      }
    }
  },
  41868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872);
    const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Cs) : null;
    class Es {
      static DeepCopy(ss, Cs, ts, Es) {
        let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Os = function(ss) {
          const Cs = [];
          do {
            const ts = Object.getOwnPropertyNames(ss);
            for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Cs
        }(ss);
        for (const hs of Os) {
          if ("_" === hs[0] && (!Es || -1 === Es.indexOf(hs))) continue;
          if (hs.endsWith("Observable")) continue;
          if (ts && -1 !== ts.indexOf(hs)) continue;
          const Os = ss[hs],
            ps = typeof Os;
          if ("function" !== ps) try {
            if ("object" === ps)
              if (Os instanceof Uint8Array) Cs[hs] = Uint8Array.from(Os);
              else if (Os instanceof Array) {
              if (Cs[hs] = [], Os.length > 0)
                if ("object" == typeof Os[0])
                  for (let ss = 0; ss < Os.length; ss++) {
                    const ts = os(Os[ss], Cs, Ps); - 1 === Cs[hs].indexOf(ts) && Cs[hs].push(ts)
                  } else Cs[hs] = Os.slice(0)
            } else Cs[hs] = os(Os, Cs, Ps);
            else Cs[hs] = Os
          } catch (zs) {
            ks.e.Warn(zs.message)
          }
        }
      }
    }
  },
  40984: (ss, Cs, ts) => {
    function ks() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Cs = 16 * Math.random() | 0;
        return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
      }))
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  41872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static _CheckLimit(ss, Cs) {
        let ts = ks._LogLimitOutputs[ss];
        return ts ? ts.current++ : (ts = {
          limit: Cs,
          current: 1
        }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
      }
      static _GenerateLimitMessage(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = ks._LogLimitOutputs[ss];
        if (!ts || !ks.MessageLimitReached) return;
        const os = this._Levels[Cs];
        ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
      }
      static _AddLogEntry(ss) {
        ks._LogCache = ss + ks._LogCache, ks.OnNewCacheEntry && ks.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
          ts = new Date;
        return "[" + Cs(ts.getHours()) + ":" + Cs(ts.getMinutes()) + ":" + Cs(ts.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Cs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const os = Array.isArray(Cs) ? Cs[0] : Cs;
        if (void 0 !== ts && !ks._CheckLimit(os, ts)) return;
        const Es = ks._FormatMessage(os),
          Ps = this._Levels[ss],
          Os = Array.isArray(Cs) ? Cs.slice(1) : [];
        Ps.logFunc && Ps.logFunc("BJS - " + Es, ...Os);
        const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
        ks._AddLogEntry(zs), ks._GenerateLimitMessage(os, ss)
      }
      static get LogCache() {
        return ks._LogCache
      }
      static ClearLogCache() {
        ks._LogCache = "", ks._LogLimitOutputs = {}, ks.errorsCount = 0
      }
      static set LogLevels(ss) {
        ks.Log = ks._LogDisabled, ks.Warn = ks._LogDisabled, ks.Error = ks._LogDisabled;
        const Cs = [ks.MessageLogLevel, ks.WarningLogLevel, ks.ErrorLogLevel];
        for (const ts of Cs)
          if ((ss & ts) === ts) {
            const ss = this._Levels[ts];
            ks[ss.name] = ks._LogEnabled.bind(ks, ts)
          }
      }
    }
    ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels = [{}, {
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
    }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
  },
  67145: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CreateScreenshot: () => Ls,
      CreateScreenshotAsync: () => gs,
      CreateScreenshotForFrameGraphAsync: () => is,
      CreateScreenshotUsingRenderTarget: () => ys,
      CreateScreenshotUsingRenderTargetAsync: () => Ws,
      CreateScreenshotWithResizeAsync: () => Us,
      RegisterScreenshotTools: () => Is,
      ScreenshotTools: () => Zs
    });
    var ks = ts(44036),
      os = ts(56701),
      Es = ts(56679),
      Ps = ts(43608),
      Os = ts(56683),
      zs = ts(40194),
      hs = ts(40170);
    class ps extends Os.c {
      static _GetDefines(ss) {
        if (!ss) return null;
        return ss.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ss, Cs) {
        ss ? (this._webGPUReady = !0, Cs.push(Promise.all([ts.e(727).then((() => ts(67386))), ts.e(728).then((() => ts(67388)))]))) : Cs.push(Promise.all([ts.e(729).then((() => ts(67391))), ts.e(730).then((() => ts(67395)))]))
      }
      constructor(ss) {
        const Cs = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || zs.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: ps.VertexUrl,
          fragmentShader: ps.FragmentUrl,
          uniforms: ps.Uniforms
        };
        super({
          ...Cs,
          defines: ps._GetDefines(Cs.engine)
        }), this.texelSize = new hs.n(0, 0)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ss), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    ps.VertexUrl = "fxaa", ps.FragmentUrl = "fxaa", ps.Uniforms = ["texelSize"];
    class xs extends Es.d {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          os = arguments.length > 3 ? arguments[3] : void 0,
          Es = arguments.length > 4 ? arguments[4] : void 0,
          Ps = arguments.length > 5 ? arguments[5] : void 0,
          Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const zs = {
          uniforms: ps.Uniforms,
          size: "number" === typeof Cs ? Cs : void 0,
          camera: ts,
          samplingMode: os || ks.f.BILINEAR_SAMPLINGMODE,
          engine: Es,
          reusable: Ps,
          textureType: Os,
          ...Cs
        };
        super(ss, ps.FragmentUrl, {
          effectWrapper: "number" !== typeof Cs && Cs.effectWrapper ? void 0 : new ps(ss, Es, zs),
          ...zs
        }), this.onApplyObservable.add((ss => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ss, Cs, ts, ks) {
        return Ps.c.Parse((() => new xs(ss.name, ss.options, Cs, ss.renderTargetSamplingMode, ts.zH(), ss.reusable)), ss, ts, ks)
      }
    }
    var Ds = ts(41872),
      qs = ts(43686),
      fs = ts(56713),
      Hs = ts(56694),
      Ts = ts(43478);
    const Ms = 0;
    class ws {
      constructor(ss, Cs, ts) {
        this.name = ss, this._parentTask = Cs, this._context = ts, this.disabled = !1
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
    class Xs extends ws {
      static IsObjectListPass(ss) {
        return void 0 !== ss.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ss) {
        this._objectList = ss
      }
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, ts), this._engine = ks
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class As extends ws {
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
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, ts), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = ks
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
            for (const Cs of ss) this._dependencies.add(Cs);
          else this._dependencies.add(ss)
      }
      collectDependencies(ss) {
        const Cs = this._dependencies.keys();
        for (let ts = Cs.next(); !0 !== ts.done; ts = Cs.next()) ss.add(ts.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const ts of this._renderTarget) void 0 !== ts && ss.add(ts);
          else ss.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ss.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ss) {
        const Cs = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Cs)
          for (const ts of ss) Cs.setLayerAndFaceIndex(ts.targetIndex, ts.layerIndex, ts.faceIndex)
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
    var Ss = ts(40199);
    class us {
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
      constructor(ss, Cs) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new Ss.e, this.onBeforeTaskExecute = new Ss.e, this.onAfterTaskExecute = new Ss.e, this.name = ss, this._frameGraph = Cs, this._reset()
      }
      _reset() {
        for (const ss of this._passes) ss._dispose();
        for (const ss of this._passesDisabled) ss._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ss, Cs) {
        Cs ? this._passesDisabled.push(ss) : this._passes.push(ss)
      }
      _checkTask() {
        let ss, Cs = null,
          ts = null;
        for (const Os of this._passes) {
          const ks = Os._isValid();
          if (ks) throw new Error(`Pass "${Os.name}" is not valid. ${ks}`);
          if (As.IsRenderPass(Os)) {
            const ss = Array.isArray(Os.renderTarget) ? Os.renderTarget : [Os.renderTarget];
            Cs = [];
            for (const ts of ss) void 0 !== ts && Cs.push(this._frameGraph.textureManager.getTextureFromHandle(ts));
            ts = void 0 !== Os.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Os.renderTargetDepth) : null
          } else Xs.IsObjectListPass(Os) && (ss = Os.objectList)
        }
        let ks, os = null,
          Es = [],
          Ps = null;
        for (const Os of this._passesDisabled) {
          const ss = Os._isValid();
          if (ss) throw new Error(`Pass "${Os.name}" is not valid. ${ss}`);
          if (As.IsRenderPass(Os)) {
            const ss = Array.isArray(Os.renderTarget) ? Os.renderTarget : [Os.renderTarget];
            os = [];
            for (const Cs of ss) void 0 !== Cs && os.push(this._frameGraph.textureManager.getTextureFromHandle(Cs));
            Es = ss, Ps = void 0 !== Os.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Os.renderTargetDepth) : null
          } else Xs.IsObjectListPass(Os) && (ks = Os.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Cs, os)) {
            let ss = !0;
            for (const Cs of Es)
              if (void 0 !== Cs && !this._frameGraph.textureManager.isHistoryTexture(Cs)) {
                ss = !1;
                break
              } if (!ss) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (ts !== Ps && null !== Ps) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ss !== ks && null !== ks) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ss = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Cs of ss) Cs._execute()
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
      _checkSameRenderTarget(ss, Cs) {
        if (null === ss || null === Cs) return ss === Cs;
        if (ss.length !== Cs.length) return !1;
        for (let ts = 0; ts < ss.length; ts++)
          if (ss[ts] !== Cs[ts]) return !1;
        return !0
      }
    }
    class ns extends us {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ss) {
        this.postProcess.alphaMode = ss
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ss, Cs, ts) {
        super(ss, Cs), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = ts, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const ks = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (ks && (ks.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, ks), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), ks) {
          const ss = this._frameGraph.textureManager.getTextureAbsoluteDimensions(ks);
          this._sourceWidth = ss.width, this._sourceHeight = ss.height
        }
        const os = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = os.size.width, this._outputHeight = os.size.height;
        const Es = this._frameGraph.addRenderPass(this.name);
        if (Es.depthReadOnly = this.depthReadOnly, Es.stencilReadOnly = this.stencilReadOnly, Es.addDependencies(this.sourceTexture), Es.setRenderTarget(this.outputTexture), Es.setRenderTargetDepth(this.depthAttachmentTexture), Es.setExecuteFunc((ss => {
            ss.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ss.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Cs?.(ss), this.viewport && ss.setViewport(this.viewport), ss.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ss.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), ts?.(ss), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ss.restoreDefaultFramebuffer(), ss.popDebugGroup()
          })), !ss) {
          const ss = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ss.depthReadOnly = this.depthReadOnly, ss.stencilReadOnly = this.stencilReadOnly, ss.addDependencies(this.sourceTexture), ss.setRenderTarget(this.outputTexture), ss.setRenderTargetDepth(this.depthAttachmentTexture), ss.setExecuteFunc((ss => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ss.setViewport(this.viewport), ss.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Es
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class vs extends ns {
      constructor(ss, Cs, ts) {
        super(ss, Cs, ts || new ps(ss, Cs.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = super.record(ss, Cs, ts);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, ks
      }
    }
    var ls = ts(56705);
    class Vs extends ns {
      constructor(ss, Cs, ts) {
        super(ss, Cs, ts || new ls.e(ss, Cs.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var Gs = ts(43680),
      as = ts(43744),
      Fs = ts(43714),
      Bs = ts(43808),
      bs = ts(40282);
    class cs {
      getRenderCamera(ss) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Cs;
          return Cs = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ss && Cs && Cs.isRigCamera ? Cs.rigParent : Cs
        }
      }
      setRenderCamera(ss) {
        this._renderCamera = ss
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Bs.e("shared gizmo light", new hs.r(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = bs.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == cs._DefaultUtilityLayer ? cs._CreateDefaultUtilityLayerFromScene(zs.e.LastCreatedScene) : cs._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ss) {
        return cs._DefaultUtilityLayer = new cs(ss), cs._DefaultUtilityLayer.originalScene.mY.addOnce((() => {
          cs._DefaultUtilityLayer = null
        })), cs._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == cs._DefaultKeepDepthUtilityLayer ? cs._CreateDefaultKeepUtilityLayerFromScene(zs.e.LastCreatedScene) : cs._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ss) {
        return cs._DefaultKeepDepthUtilityLayer = new cs(ss), cs._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, cs._DefaultKeepDepthUtilityLayer.originalScene.mY.addOnce((() => {
          cs._DefaultKeepDepthUtilityLayer = null
        })), cs._DefaultKeepDepthUtilityLayer
      }
      constructor(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ss, this.handleEvents = Cs, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new Ss.e, this.utilityLayerScene = new Gs.h(ss.zH(), {
          virtual: !0,
          useFloatingOrigin: ss.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ss.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Cs && (this._originalPointerObserver = ss.onPrePointerObservable.add((Cs => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Cs.type !== as.c.POINTERMOVE && Cs.type !== as.c.POINTERUP && Cs.type !== as.c.POINTERDOWN && Cs.type !== as.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ss.pointerX, this.utilityLayerScene.pointerY = ss.pointerY;
          const ts = Cs.event;
          if (ss.isPointerCaptured(ts.pointerId)) return void(this._pointerCaptures[ts.pointerId] = !1);
          const ks = ts => {
              let ks;
              if (Cs.nearInteractionPickingInfo) ks = Cs.nearInteractionPickingInfo.pickedMesh.JY() == ts ? Cs.nearInteractionPickingInfo : new Fs.c;
              else if (ts !== this.utilityLayerScene && Cs.originalPickingInfo) ks = Cs.originalPickingInfo;
              else {
                let os = null;
                this._renderCamera && (os = ts._activeCamera, ts._activeCamera = this._renderCamera, Cs.ray = null), ks = Cs.ray ? ts.pickWithRay(Cs.ray) : ts.Uq(ss.pointerX, ss.pointerY), os && (ts._activeCamera = os)
              }
              return ks
            },
            os = ks(this.utilityLayerScene);
          if (!Cs.ray && os && (Cs.ray = os.ray), Cs.originalPickingInfo?.aimTransform && os && (os.aimTransform = Cs.originalPickingInfo.aimTransform, os.gripTransform = Cs.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Cs), this.onlyCheckPointerDownEvents && Cs.type != as.c.POINTERDOWN) return Cs.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new as.h(Cs.type, Cs.event, os), Cs.type), void(Cs.type === as.c.POINTERUP && this._pointerCaptures[ts.pointerId] && (this._pointerCaptures[ts.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) os && os.hit && (Cs.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new as.h(Cs.type, Cs.event, os), Cs.type), Cs.skipOnPointerObservable = !0);
          else {
            const ts = ks(ss),
              Es = Cs.event;
            ts && os && (0 === os.distance && ts.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(ts.pickedMesh) ? (this._notifyObservers(Cs, ts, Es), Cs.skipOnPointerObservable = !0) : Cs.type === as.c.POINTERDOWN ? (this._pointerCaptures[Es.pointerId] = !0, this._notifyObservers(Cs, ts, Es)) : Cs.type !== as.c.POINTERMOVE && Cs.type !== as.c.POINTERUP || (this._lastPointerEvents[Es.pointerId] && (this.onPointerOutObservable.notifyObservers(Es.pointerId), delete this._lastPointerEvents[Es.pointerId]), this._notifyObservers(Cs, ts, Es)) : !this._pointerCaptures[Es.pointerId] && (os.distance < ts.distance || 0 === ts.distance) ? (this._notifyObservers(Cs, os, Es), Cs.skipOnPointerObservable || (Cs.skipOnPointerObservable = os.distance > 0)) : !this._pointerCaptures[Es.pointerId] && os.distance >= ts.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(ts.pickedMesh) ? (this._notifyObservers(Cs, ts, Es), Cs.skipOnPointerObservable = !0) : (Cs.type !== as.c.POINTERMOVE && Cs.type !== as.c.POINTERUP || this._lastPointerEvents[Es.pointerId] && (this.onPointerOutObservable.notifyObservers(Es.pointerId), delete this._lastPointerEvents[Es.pointerId]), this._notifyObservers(Cs, os, Es))), Cs.type === as.c.POINTERUP && this._pointerCaptures[Es.pointerId] && (this._pointerCaptures[Es.pointerId] = !1))
          }
        })), this._originalPointerObserver && ss.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, ts || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ss => {
          this.shouldRender && ss == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.mY.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ss, Cs, ts) {
        ss.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new as.h(ss.type, ss.event, Cs), ss.type), this._lastPointerEvents[ts.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ss = this.utilityLayerScene.activeCamera.JY(),
            Cs = this.utilityLayerScene.activeCamera;
          Cs._scene = this.utilityLayerScene, Cs.leftCamera && (Cs.leftCamera._scene = this.utilityLayerScene), Cs.rightCamera && (Cs.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Cs._scene = ss, Cs.leftCamera && (Cs.leftCamera._scene = ss), Cs.rightCamera && (Cs.rightCamera._scene = ss)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.mY.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    cs._DefaultUtilityLayer = null, cs._DefaultKeepDepthUtilityLayer = null;
    const Ks = {
      FindMainCamera: function(ss) {
        return ss.findMainCamera()
      },
      FindMainObjectRenderer: function(ss) {
        return ss.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = ss.fT,
          ks = new cs(ts, Cs, !0);
        ks.utilityLayerScene.activeCamera = ts.activeCamera;
        let os = Ks.FindMainCamera(ts.frameGraph);
        !os && ts.cameras.length > 0 && (os = ts.cameras[0]), os && (ks.setRenderCamera(os), ks.utilityLayerScene.activeCamera = os);
        const Es = ts.onAfterRenderObservable.add((() => {
          ks.render()
        }));
        return ks.utilityLayerScene.mY.addOnce((() => {
          ts.onAfterRenderObservable.remove(Es)
        })), ks
      }
    };
    let Rs = null;

    function Ls(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 ? arguments[6] : void 0,
        Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: hs,
        width: ps
      } = rs(ss, Cs, ts);
      if (!hs || !ps) return void Ds.e.Error("Invalid 'size' parameter !");
      const xs = Cs.JY();
      let fs = xs.activeCamera !== Cs;
      if (xs.frameGraph) {
        const ss = Ks.FindMainObjectRenderer(xs.frameGraph);
        ss && (fs = ss.camera !== Cs)
      }
      fs ? ys(ss, Cs, ts, (ss => {
        if (Es) {
          const Cs = new Blob([ss]);
          qs.h.DownloadBlob(Cs), ks && ks("")
        } else ks && ks(ss)
      }), os, 1, ss.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Ps) : ss.onEndFrameObservable.addOnce((() => {
        Rs || (Rs = document.createElement("canvas")), Rs.width = ps, Rs.height = hs;
        const Cs = Rs.getContext("2d"),
          ts = ss.getRenderingCanvas();
        if (!Cs || !ts) return void Ds.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const fs = ts.width,
          Hs = ts.height,
          Ts = Rs.width,
          Ms = Rs.height,
          ws = Ts / fs,
          Xs = Ms / Hs,
          As = Os ? Math.max(ws, Xs) : Math.min(ws, Xs),
          Ss = fs * As,
          us = Hs * As,
          ns = (Ts - Ss) / 2,
          vs = (Ms - us) / 2;
        Cs.save(), Cs.fillStyle = zs ? xs.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Cs.fillRect(0, 0, ps, hs), Cs.restore(), Cs.drawImage(ts, 0, 0, fs, Hs, ns, vs, Ss, us), Es ? (qs.h.EncodeScreenshotCanvasData(Rs, void 0, os, void 0, Ps), ks && ks("")) : qs.h.EncodeScreenshotCanvasData(Rs, ks, os, void 0, Ps)
      }))
    }
    async function gs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        os = arguments.length > 4 ? arguments[4] : void 0,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((zs, hs) => {
        Ls(ss, Cs, ts, (ss => {
          "undefined" !== typeof ss ? zs(ss) : hs(new Error("Data is undefined"))
        }), ks, Os, os, Es, Ps)
      }))
    }
    async function Us(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Es = arguments.length > 5 ? arguments[5] : void 0,
        Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Os => {
        Ls(ss, Cs, {
          width: ts,
          height: ks
        }, (() => {
          Os()
        }), os, !0, Es, Ps)
      }))
    }

    function ys(ss, Cs, Es, Ps) {
      let Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        hs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ps = arguments.length > 7 ? arguments[7] : void 0,
        qs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ms = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ws = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        Xs = arguments.length > 11 ? arguments[11] : void 0,
        As = arguments.length > 12 ? arguments[12] : void 0,
        Ss = arguments.length > 13 ? arguments[13] : void 0,
        us = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        ns = arguments.length > 15 ? arguments[15] : void 0;
      const vs = Cs.JY();
      if (vs.frameGraph) return void is(vs.frameGraph, Cs, Es, Os, zs, hs, ps, Xs, Ss, !Ps).then((ss => {
        Ps && Ps(ss)
      }));
      const {
        height: ls,
        width: Vs,
        finalWidth: Gs,
        finalHeight: as
      } = rs(ss, Cs, Es), Fs = {
        width: Vs,
        height: ls
      };
      if (!ls || !Vs) return void Ds.e.Error("Invalid 'size' parameter !");
      ss.skipFrameRender = !0;
      const Bs = ss.getRenderWidth,
        bs = ss.getRenderHeight;
      ss.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.width : Vs
      }, ss.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.height : ls
      }, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss);
      const cs = new os.b("screenShot", Fs, vs, !1, !1, 0, !1, ks.f.BILINEAR_SAMPLINGMODE, void 0, Ms, void 0, void 0, void 0, zs);
      cs.renderList = vs.meshes.slice(), cs.samples = zs, cs.renderSprites = qs, cs.activeCamera = Cs, cs.forceLayerMaskCheck = ws, As?.(cs);
      const Ks = Ss || fs.DumpData,
        Rs = () => {
          vs.incrementRenderId(), vs.resetCachedMaterial(), (0, Ts.e)((() => cs.isReadyForRendering() && Cs.isReady(!0)), (() => {
            ss.onEndFrameObservable.addOnce((() => {
              Gs === Vs && as === ls ? cs.readPixels(void 0, void 0, void 0, !1).then((ss => {
                Ks(Vs, ls, ss, Ps, Os, ps, !0, void 0, Xs), cs.dispose()
              })) : (ss.isWebGPU ? ts.e(723).then((() => ts(67345))) : ts.e(724).then((() => ts(67353)))).then((async () => await (0, Hs.d)("pass", cs.getInternalTexture(), vs, void 0, void 0, void 0, Gs, as).then((Cs => {
                ss._readTexturePixels(Cs, Gs, as, -1, 0, null, !0, !1, 0, 0).then((ss => {
                  Ks(Gs, as, ss, Ps, Os, ps, !0, void 0, Xs), Cs.dispose()
                }))
              }))))
            })), vs.incrementRenderId(), vs.resetCachedMaterial();
            const ks = vs.activeCamera,
              os = vs.activeCameras,
              Es = Cs.outputRenderTarget,
              zs = vs.spritesEnabled;
            vs.activeCamera = Cs, vs.activeCameras = null, Cs.outputRenderTarget = cs, vs.spritesEnabled = qs;
            const hs = vs.meshes;
            vs.meshes = cs.renderList || vs.meshes;
            try {
              vs.render()
            } finally {
              vs.activeCamera = ks, vs.activeCameras = os, Cs.outputRenderTarget = Es, vs.spritesEnabled = zs, vs.meshes = hs, ss.getRenderWidth = Bs, ss.getRenderHeight = bs, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss), Cs.getProjectionMatrix(!0), ss.skipFrameRender = !1
            }
          }), (() => {
            ss.skipFrameRender = !1, ss.getRenderWidth = Bs, ss.getRenderHeight = bs, ns?.()
          }), void 0, us)
        };
      if (hs) {
        const ss = new xs("antialiasing", 1, vs.activeCamera);
        cs.addPostProcess(ss), ss.autoClear = !0, ss.onEffectCreatedObservable.addOnce((ss => {
          ss.isReady() ? Rs() : ss.onCompiled = () => {
            Rs()
          }
        }))
      } else Rs()
    }
    async function Ws(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 ? arguments[6] : void 0,
        Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        hs = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        ps = arguments.length > 10 ? arguments[10] : void 0,
        xs = arguments.length > 11 ? arguments[11] : void 0,
        Ds = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((qs, fs) => {
        ys(ss, Cs, ts, (ss => {
          "undefined" !== typeof ss ? qs(ss) : fs(new Error("Data is undefined"))
        }), ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds)
      }))
    }
    async function is(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 ? arguments[6] : void 0,
        Os = arguments.length > 7 ? arguments[7] : void 0,
        zs = arguments.length > 8 ? arguments[8] : void 0,
        hs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ps = arguments.length > 10 ? arguments[10] : void 0;
      const xs = ss.engine,
        Ds = ss.textureManager,
        {
          height: qs,
          width: Hs,
          finalWidth: Ts,
          finalHeight: ws
        } = rs(xs, Cs, ts),
        Xs = {
          width: Hs,
          height: qs
        },
        As = zs || fs.DumpData,
        Ss = ss.tasks,
        us = Ss.length,
        ns = ss.pausedExecution,
        ls = xs.getCaps().parallelShaderCompile;
      Ds.setBackBufferTextures(0, 0, {
        size: Xs,
        options: {
          createMipMaps: !1,
          samples: os,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: Xs,
        options: {
          createMipMaps: !1,
          samples: os,
          types: [0],
          formats: [xs.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let Gs = Ms;
      if (Es) {
        const Cs = new vs("fxaa", ss);
        Cs.sourceTexture = Gs, Gs = Cs.outputTexture, ss.addTask(Cs)
      }
      if (Ts !== Hs || ws !== qs) {
        const Cs = new Vs("pass", ss);
        Cs.sourceTexture = Gs, Cs.targetTexture = ss.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Ts,
            height: ws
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
        }), Gs = Cs.outputTexture, ss.addTask(Cs)
      }
      const as = Ks.FindMainObjectRenderer(ss);
      let Fs = null;
      as && (Fs = as.camera, as.camera = Cs), xs.getCaps().parallelShaderCompile = void 0, await ss.buildAsync();
      const Bs = ps ?? (Ds.hasHistoryTextures ? 32 : 1);
      for (let fs = 0; fs < Bs; ++fs) ss.execute();
      ss.pausedExecution = !0, xs.getCaps().parallelShaderCompile = ls;
      for (let fs = us; fs < Ss.length; ++fs) ss.tasks[fs].dispose();
      ss.tasks.length = us, as && Fs && (as.camera = Fs);
      const bs = ss.textureManager.getTextureFromHandle(Gs);
      return bs.incrementReferences(), Ds.resetBackBufferTextures(), await ss.buildAsync(), ss.pausedExecution = ns, new Promise((ss => {
        xs._readTexturePixels(bs, Ts, ws, -1, 0, null, !0, !1, 0, 0).then((async Cs => {
          bs.dispose(), As(Ts, ws, Cs, hs ? void 0 : Cs => ss(Cs), ks, Ps, !0, void 0, Os), hs && ss(null)
        }))
      }))
    }

    function rs(ss, Cs, ts) {
      let ks = 0,
        os = 0,
        Es = 0,
        Ps = 0;
      if ("object" === typeof ts) {
        const Os = ts.precision ? Math.abs(ts.precision) : 1;
        ts.width && ts.height ? (ks = ts.height * Os, os = ts.width * Os) : ts.width && !ts.height ? (os = ts.width * Os, ks = Math.round(os / ss.getAspectRatio(Cs))) : ts.height && !ts.width ? (ks = ts.height * Os, os = Math.round(ks * ss.getAspectRatio(Cs))) : (os = Math.round(ss.getRenderWidth() * Os), ks = Math.round(os / ss.getAspectRatio(Cs))), ts.finalWidth && ts.finalHeight ? (Ps = ts.finalHeight, Es = ts.finalWidth) : ts.finalWidth && !ts.finalHeight ? (Es = ts.finalWidth, Ps = Math.round(Es / ss.getAspectRatio(Cs))) : ts.finalHeight && !ts.finalWidth ? (Ps = ts.finalHeight, Es = Math.round(Ps * ss.getAspectRatio(Cs))) : (Es = os, Ps = ks)
      } else isNaN(ts) || (ks = ts, os = ts, Es = ts, Ps = ts);
      return os && (os = Math.floor(os)), ks && (ks = Math.floor(ks)), Es && (Es = Math.floor(Es)), Ps && (Ps = Math.floor(Ps)), {
        height: 0 | ks,
        width: 0 | os,
        finalWidth: 0 | Es,
        finalHeight: 0 | Ps
      }
    }
    const Zs = {
      CreateScreenshot: Ls,
      CreateScreenshotAsync: gs,
      CreateScreenshotWithResizeAsync: Us,
      CreateScreenshotUsingRenderTarget: ys,
      CreateScreenshotUsingRenderTargetAsync: Ws,
      CreateScreenshotForFrameGraphAsync: is
    };
    let Qs = !1;

    function Is() {
      if (Qs) return;
      Qs = !0;
      qs.h.CreateScreenshot = Ls, qs.h.CreateScreenshotAsync = gs, qs.h.CreateScreenshotUsingRenderTarget = ys, qs.h.CreateScreenshotUsingRenderTargetAsync = Ws
    }
    Is()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);