export const id = 278;
export const ids = [278, 279];
export const modules = {
  42641: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      e: () => as
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(39168),
      ls = fs(42644),
      Fs = fs(42601),
      vs = fs(39095);
    let Us = (() => {
        var ss;
        let Qs, fs, Fs = ls.c,
          vs = [],
          Us = [],
          Hs = [],
          as = [];
        return ss = class extends Fs {
          constructor(ss, Qs, fs, ws) {
            super(ss, fs, ws), this.groundColor = (0, Ts.l)(this, vs, new Ks.d(0, 0, 0)), this.direction = ((0, Ts.l)(this, Us), (0, Ts.l)(this, Hs, void 0)), (0, Ts.l)(this, as), this.direction = Qs || Ds.m.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(ss) {
            return this.direction = Ds.m.Normalize(ss.subtract(Ds.m.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(ss, Qs) {
            const fs = Ds.m.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", fs.x, fs.y, fs.z, 0, Qs), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Qs), this
          }
          transferToNodeMaterialEffect(ss, Qs) {
            const fs = Ds.m.Normalize(this.direction);
            return ss.setFloat3(Qs, fs.x, fs.y, fs.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ds.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return ls.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(ss, Qs) {
            ss["HEMILIGHT" + Qs] = !0
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.p)()], fs = [(0, ws.F)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "groundColor" in ss,
              get: ss => ss.groundColor,
              set: (ss, Qs) => {
                ss.groundColor = Qs
              }
            },
            metadata: Ds
          }, vs, Us), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: ss => "direction" in ss,
              get: ss => ss.direction,
              set: (ss, Qs) => {
                ss.direction = Qs
              }
            },
            metadata: Ds
          }, Hs, as), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss
      })(),
      Hs = !1;

    function as() {
      Hs || (Hs = !0, Fs.b.AddNodeConstructor("Light_Type_3", ((ss, Qs) => () => new Us(ss, Ds.m.Zero(), Qs))), (0, vs.h)("BABYLON.HemisphericLight", Us))
    }
  },
  39764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39771);
    class ws {
      static GetPlanes(ss) {
        const Qs = [];
        for (let fs = 0; fs < 6; fs++) Qs.push(new Ts.c(0, 0, 0, 0));
        return ws.GetPlanesToRef(ss, Qs), Qs
      }
      static GetNearPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[2], Qs.normal.y = fs[7] + fs[6], Qs.normal.z = fs[11] + fs[10], Qs.d = fs[15] + fs[14], Qs.normalize()
      }
      static GetFarPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[2], Qs.normal.y = fs[7] - fs[6], Qs.normal.z = fs[11] - fs[10], Qs.d = fs[15] - fs[14], Qs.normalize()
      }
      static GetLeftPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[0], Qs.normal.y = fs[7] + fs[4], Qs.normal.z = fs[11] + fs[8], Qs.d = fs[15] + fs[12], Qs.normalize()
      }
      static GetRightPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[0], Qs.normal.y = fs[7] - fs[4], Qs.normal.z = fs[11] - fs[8], Qs.d = fs[15] - fs[12], Qs.normalize()
      }
      static GetTopPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[1], Qs.normal.y = fs[7] - fs[5], Qs.normal.z = fs[11] - fs[9], Qs.d = fs[15] - fs[13], Qs.normalize()
      }
      static GetBottomPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[1], Qs.normal.y = fs[7] + fs[5], Qs.normal.z = fs[11] + fs[9], Qs.d = fs[15] + fs[13], Qs.normalize()
      }
      static GetPlanesToRef(ss, Qs) {
        ws.GetNearPlaneToRef(ss, Qs[0]), ws.GetFarPlaneToRef(ss, Qs[1]), ws.GetLeftPlaneToRef(ss, Qs[2]), ws.GetRightPlaneToRef(ss, Qs[3]), ws.GetTopPlaneToRef(ss, Qs[4]), ws.GetBottomPlaneToRef(ss, Qs[5])
      }
      static IsPointInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; fs++)
          if (Qs[fs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  39771: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39049);
    class ws {
      constructor(ss, Qs, fs, ws) {
        this.normal = new Ts.m(ss, Qs, fs), this.d = ws
      }
      aDs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ws(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qs = 0;
        return 0 !== ss && (Qs = 1 / ss), this.normal.x *= Qs, this.normal.y *= Qs, this.normal.z *= Qs, this.d *= Qs, this
      }
      transform(ss) {
        const Qs = ws._TmpMatrix;
        ss.invertToRef(Qs);
        const fs = Qs.m,
          Ts = this.normal.x,
          Ds = this.normal.y,
          Ks = this.normal.z,
          ls = this.d,
          Fs = Ts * fs[0] + Ds * fs[1] + Ks * fs[2] + ls * fs[3],
          vs = Ts * fs[4] + Ds * fs[5] + Ks * fs[6] + ls * fs[7],
          Us = Ts * fs[8] + Ds * fs[9] + Ks * fs[10] + ls * fs[11],
          Hs = Ts * fs[12] + Ds * fs[13] + Ks * fs[14] + ls * fs[15];
        return new ws(Fs, vs, Us, Hs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Qs, fs) {
        const Ts = Qs.x - ss.x,
          ws = Qs.y - ss.y,
          Ds = Qs.z - ss.z,
          Ks = fs.x - ss.x,
          ls = fs.y - ss.y,
          Fs = fs.z - ss.z,
          vs = ws * Fs - Ds * ls,
          Us = Ds * Ks - Ts * Fs,
          Hs = Ts * ls - ws * Ks,
          as = Math.sqrt(vs * vs + Us * Us + Hs * Hs);
        let Bs;
        return Bs = 0 !== as ? 1 / as : 0, this.normal.x = vs * Bs, this.normal.y = Us * Bs, this.normal.z = Hs * Bs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Qs) {
        return Ts.m.Dot(this.normal, ss) <= Qs
      }
      signedDistanceTo(ss) {
        return Ts.m.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ws(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Qs, fs) {
        const Ts = new ws(0, 0, 0, 0);
        return Ts.copyFromPoints(ss, Qs, fs), Ts
      }
      static FromPositionAndNormal(ss, Qs) {
        const fs = new ws(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Qs, fs)
      }
      static FromPositionAndNormalToRef(ss, Qs, fs) {
        return fs.normal.RJ(Qs), fs.normal.normalize(), fs.d = -ss.dot(fs.normal), fs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Qs, fs) {
        const ws = -(Qs.x * ss.x + Qs.y * ss.y + Qs.z * ss.z);
        return Ts.m.Dot(fs, Qs) + ws
      }
    }
    ws._TmpMatrix = Ts.c.Identity()
  },
  40111: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs, Ts) {
        this.x = ss, this.y = Qs, this.width = fs, this.height = Ts
      }
      toGlobal(ss, Qs) {
        return new Ts(this.x * ss, this.y * Qs, this.width * ss, this.height * Qs)
      }
      toGlobalToRef(ss, Qs, fs) {
        return fs.x = this.x * ss, fs.y = this.y * Qs, fs.width = this.width * ss, fs.height = this.height * Qs, this
      }
      clone() {
        return new Ts(this.x, this.y, this.width, this.height)
      }
    }
  },
  40750: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759);
    const ws = (ss, Qs, fs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : fs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Qs) : null;
    class Ds {
      static DeepCopy(ss, Qs, fs, Ds) {
        let Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ls = function(ss) {
          const Qs = [];
          do {
            const fs = Object.getOwnPropertyNames(ss);
            for (const ss of fs) - 1 === Qs.indexOf(ss) && Qs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Qs
        }(ss);
        for (const vs of ls) {
          if ("_" === vs[0] && (!Ds || -1 === Ds.indexOf(vs))) continue;
          if (vs.endsWith("Observable")) continue;
          if (fs && -1 !== fs.indexOf(vs)) continue;
          const ls = ss[vs],
            Us = typeof ls;
          if ("function" !== Us) try {
            if ("object" === Us)
              if (ls instanceof Uint8Array) Qs[vs] = Uint8Array.from(ls);
              else if (ls instanceof Array) {
              if (Qs[vs] = [], ls.length > 0)
                if ("object" == typeof ls[0])
                  for (let ss = 0; ss < ls.length; ss++) {
                    const fs = ws(ls[ss], Qs, Ks); - 1 === Qs[vs].indexOf(fs) && Qs[vs].push(fs)
                  } else Qs[vs] = ls.slice(0)
            } else Qs[vs] = ws(ls, Qs, Ks);
            else Qs[vs] = ls
          } catch (Fs) {
            Ts.e.Warn(Fs.message)
          }
        }
      }
    }
  },
  39913: (ss, Qs, fs) => {
    function Ts() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Qs = 16 * Math.random() | 0;
        return ("x" === ss ? Qs : 3 & Qs | 8).toString(16)
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  40759: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      static _CheckLimit(ss, Qs) {
        let fs = Ts._LogLimitOutputs[ss];
        return fs ? fs.current++ : (fs = {
          limit: Qs,
          current: 1
        }, Ts._LogLimitOutputs[ss] = fs), fs.current <= fs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const fs = Ts._LogLimitOutputs[ss];
        if (!fs || !Ts.MessageLimitReached) return;
        const ws = this._Levels[Qs];
        fs.current === fs.limit && Ts[ws.name](Ts.MessageLimitReached.replace(/%LIMIT%/g, "" + fs.limit).replace(/%TYPE%/g, ws.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ts._LogCache = ss + Ts._LogCache, Ts.OnNewCacheEntry && Ts.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Qs = ss => ss < 10 ? "0" + ss : "" + ss,
          fs = new Date;
        return "[" + Qs(fs.getHours()) + ":" + Qs(fs.getMinutes()) + ":" + Qs(fs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Qs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const ws = Array.isArray(Qs) ? Qs[0] : Qs;
        if (void 0 !== fs && !Ts._CheckLimit(ws, fs)) return;
        const Ds = Ts._FormatMessage(ws),
          Ks = this._Levels[ss],
          ls = Array.isArray(Qs) ? Qs.slice(1) : [];
        Ks.logFunc && Ks.logFunc("BJS - " + Ds, ...ls);
        const Fs = `<div style='color:${Ks.color}'>${Ds}</div><br>`;
        Ts._AddLogEntry(Fs), Ts._GenerateLimitMessage(ws, ss)
      }
      static get LogCache() {
        return Ts._LogCache
      }
      static ClearLogCache() {
        Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ts.Log = Ts._LogDisabled, Ts.Warn = Ts._LogDisabled, Ts.Error = Ts._LogDisabled;
        const Qs = [Ts.MessageLogLevel, Ts.WarningLogLevel, Ts.ErrorLogLevel];
        for (const fs of Qs)
          if ((ss & fs) === fs) {
            const ss = this._Levels[fs];
            Ts[ss.name] = Ts._LogEnabled.bind(Ts, fs)
          }
      }
    }
    Ts.NoneLogLevel = 0, Ts.MessageLogLevel = 1, Ts.WarningLogLevel = 2, Ts.ErrorLogLevel = 4, Ts.AllLogLevel = 7, Ts.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts._Levels = [{}, {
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
    }], Ts.errorsCount = 0, Ts.Log = Ts._LogEnabled.bind(Ts, Ts.MessageLogLevel), Ts.Warn = Ts._LogEnabled.bind(Ts, Ts.WarningLogLevel), Ts.Error = Ts._LogEnabled.bind(Ts, Ts.ErrorLogLevel)
  },
  65131: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CreateScreenshot: () => qs,
      CreateScreenshotAsync: () => ms,
      CreateScreenshotForFrameGraphAsync: () => zs,
      CreateScreenshotUsingRenderTarget: () => Vs,
      CreateScreenshotUsingRenderTargetAsync: () => Es,
      CreateScreenshotWithResizeAsync: () => is,
      RegisterScreenshotTools: () => Ws,
      ScreenshotTools: () => gs
    });
    var Ts = fs(42862),
      ws = fs(54671),
      Ds = fs(54651),
      Ks = fs(42422),
      ls = fs(54657),
      Fs = fs(39074),
      vs = fs(39049);
    class Us extends ls.g {
      static _GetDefines(ss) {
        if (!ss) return null;
        return ss.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(ss, Qs) {
        ss ? (this._webGPUReady = !0, Qs.push(Promise.all([fs.e(698).then((() => fs(65374))), fs.e(699).then((() => fs(65383)))]))) : Qs.push(Promise.all([fs.e(700).then((() => fs(65386))), fs.e(701).then((() => fs(65391)))]))
      }
      constructor(ss) {
        const Qs = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ss,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Fs.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Us.VertexUrl,
          fragmentShader: Us.FragmentUrl,
          uniforms: Us.Uniforms
        };
        super({
          ...Qs,
          defines: Us._GetDefines(Qs.engine)
        }), this.texelSize = new vs.k(0, 0)
      }
      bind() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(ss), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Us.VertexUrl = "fxaa", Us.FragmentUrl = "fxaa", Us.Uniforms = ["texelSize"];
    class Hs extends Ds.b {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ws = arguments.length > 3 ? arguments[3] : void 0,
          Ds = arguments.length > 4 ? arguments[4] : void 0,
          Ks = arguments.length > 5 ? arguments[5] : void 0,
          ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Fs = {
          uniforms: Us.Uniforms,
          size: "number" === typeof Qs ? Qs : void 0,
          camera: fs,
          samplingMode: ws || Ts.f.BILINEAR_SAMPLINGMODE,
          engine: Ds,
          reusable: Ks,
          textureType: ls,
          ...Qs
        };
        super(ss, Us.FragmentUrl, {
          effectWrapper: "number" !== typeof Qs && Qs.effectWrapper ? void 0 : new Us(ss, Ds, Fs),
          ...Fs
        }), this.onApplyObservable.add((ss => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(ss, Qs, fs, Ts) {
        return Ks.e.Parse((() => new Hs(ss.name, ss.options, Qs, ss.renderTargetSamplingMode, fs.tO(), ss.reusable)), ss, fs, Ts)
      }
    }
    var as = fs(40759),
      Bs = fs(42490),
      Os = fs(54687),
      As = fs(54669),
      Ms = fs(42290);
    const ys = 0;
    class es {
      constructor(ss, Qs, fs) {
        this.name = ss, this._parentTask = Qs, this._context = fs, this.disabled = !1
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
    class ns extends es {
      static IsObjectListPass(ss) {
        return void 0 !== ss.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(ss) {
        this._objectList = ss
      }
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, fs), this._engine = Ts
      }
      _isValid() {
        const ss = super._isValid();
        return ss || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class Ns extends es {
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
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, fs), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Ts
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
            for (const Qs of ss) this._dependencies.add(Qs);
          else this._dependencies.add(ss)
      }
      collectDependencies(ss) {
        const Qs = this._dependencies.keys();
        for (let fs = Qs.next(); !0 !== fs.done; fs = Qs.next()) ss.add(fs.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const fs of this._renderTarget) void 0 !== fs && ss.add(fs);
          else ss.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && ss.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(ss) {
        const Qs = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Qs)
          for (const fs of ss) Qs.setLayerAndFaceIndex(fs.targetIndex, fs.layerIndex, fs.faceIndex)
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
    var cs = fs(39081);
    class Gs {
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
      constructor(ss, Qs) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new cs.e, this.onBeforeTaskExecute = new cs.e, this.onAfterTaskExecute = new cs.e, this.name = ss, this._frameGraph = Qs, this._reset()
      }
      _reset() {
        for (const ss of this._passes) ss._dispose();
        for (const ss of this._passesDisabled) ss._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(ss, Qs) {
        Qs ? this._passesDisabled.push(ss) : this._passes.push(ss)
      }
      _checkTask() {
        let ss, Qs = null,
          fs = null;
        for (const ls of this._passes) {
          const Ts = ls._isValid();
          if (Ts) throw new Error(`Pass "${ls.name}" is not valid. ${Ts}`);
          if (Ns.IsRenderPass(ls)) {
            const ss = Array.isArray(ls.renderTarget) ? ls.renderTarget : [ls.renderTarget];
            Qs = [];
            for (const fs of ss) void 0 !== fs && Qs.push(this._frameGraph.textureManager.getTextureFromHandle(fs));
            fs = void 0 !== ls.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(ls.renderTargetDepth) : null
          } else ns.IsObjectListPass(ls) && (ss = ls.objectList)
        }
        let Ts, ws = null,
          Ds = [],
          Ks = null;
        for (const ls of this._passesDisabled) {
          const ss = ls._isValid();
          if (ss) throw new Error(`Pass "${ls.name}" is not valid. ${ss}`);
          if (Ns.IsRenderPass(ls)) {
            const ss = Array.isArray(ls.renderTarget) ? ls.renderTarget : [ls.renderTarget];
            ws = [];
            for (const Qs of ss) void 0 !== Qs && ws.push(this._frameGraph.textureManager.getTextureFromHandle(Qs));
            Ds = ss, Ks = void 0 !== ls.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(ls.renderTargetDepth) : null
          } else ns.IsObjectListPass(ls) && (Ts = ls.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Qs, ws)) {
            let ss = !0;
            for (const Qs of Ds)
              if (void 0 !== Qs && !this._frameGraph.textureManager.isHistoryTexture(Qs)) {
                ss = !1;
                break
              } if (!ss) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (fs !== Ks && null !== Ks) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (ss !== Ts && null !== Ts) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const ss = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Qs of ss) Qs._execute()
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
      _checkSameRenderTarget(ss, Qs) {
        if (null === ss || null === Qs) return ss === Qs;
        if (ss.length !== Qs.length) return !1;
        for (let fs = 0; fs < ss.length; fs++)
          if (ss[fs] !== Qs[fs]) return !1;
        return !0
      }
    }
    class Cs extends Gs {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(ss) {
        this.postProcess.alphaMode = ss
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(ss, Qs, fs) {
        super(ss, Qs), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = fs, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const Ts = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (Ts && (Ts.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Ts), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), Ts) {
          const ss = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Ts);
          this._sourceWidth = ss.width, this._sourceHeight = ss.height
        }
        const ws = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = ws.size.width, this._outputHeight = ws.size.height;
        const Ds = this._frameGraph.addRenderPass(this.name);
        if (Ds.depthReadOnly = this.depthReadOnly, Ds.stencilReadOnly = this.stencilReadOnly, Ds.addDependencies(this.sourceTexture), Ds.setRenderTarget(this.outputTexture), Ds.setRenderTargetDepth(this.depthAttachmentTexture), Ds.setExecuteFunc((ss => {
            ss.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ss.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Qs?.(ss), this.viewport && ss.setViewport(this.viewport), ss.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && ss.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), fs?.(ss), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ss.restoreDefaultFramebuffer(), ss.popDebugGroup()
          })), !ss) {
          const ss = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          ss.depthReadOnly = this.depthReadOnly, ss.stencilReadOnly = this.stencilReadOnly, ss.addDependencies(this.sourceTexture), ss.setRenderTarget(this.outputTexture), ss.setRenderTargetDepth(this.depthAttachmentTexture), ss.setExecuteFunc((ss => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ss.setViewport(this.viewport), ss.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Ds
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class ks extends Cs {
      constructor(ss, Qs, fs) {
        super(ss, Qs, fs || new Us(ss, Qs.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = super.record(ss, Qs, fs);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Ts
      }
    }
    var hs = fs(54679);
    class Zs extends Cs {
      constructor(ss, Qs, fs) {
        super(ss, Qs, fs || new hs.f(ss, Qs.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var Ls = fs(42486),
      ds = fs(42568),
      ts = fs(42529),
      rs = fs(42641),
      us = fs(39168);
    class Is {
      getRenderCamera(ss) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Qs;
          return Qs = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ss && Qs && Qs.isRigCamera ? Qs.rigParent : Qs
        }
      }
      setRenderCamera(ss) {
        this._renderCamera = ss
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new rs.c("shared gizmo light", new vs.m(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = us.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == Is._DefaultUtilityLayer ? Is._CreateDefaultUtilityLayerFromScene(Fs.c.LastCreatedScene) : Is._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(ss) {
        return Is._DefaultUtilityLayer = new Is(ss), Is._DefaultUtilityLayer.originalScene.sV.addOnce((() => {
          Is._DefaultUtilityLayer = null
        })), Is._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == Is._DefaultKeepDepthUtilityLayer ? Is._CreateDefaultKeepUtilityLayerFromScene(Fs.c.LastCreatedScene) : Is._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(ss) {
        return Is._DefaultKeepDepthUtilityLayer = new Is(ss), Is._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, Is._DefaultKeepDepthUtilityLayer.originalScene.sV.addOnce((() => {
          Is._DefaultKeepDepthUtilityLayer = null
        })), Is._DefaultKeepDepthUtilityLayer
      }
      constructor(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = ss, this.handleEvents = Qs, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new cs.e, this.utilityLayerScene = new Ls.d(ss.tO(), {
          virtual: !0,
          useFloatingOrigin: ss.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = ss.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Qs && (this._originalPointerObserver = ss.onPrePointerObservable.add((Qs => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Qs.type !== ds.b.POINTERMOVE && Qs.type !== ds.b.POINTERUP && Qs.type !== ds.b.POINTERDOWN && Qs.type !== ds.b.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = ss.pointerX, this.utilityLayerScene.pointerY = ss.pointerY;
          const fs = Qs.event;
          if (ss.isPointerCaptured(fs.pointerId)) return void(this._pointerCaptures[fs.pointerId] = !1);
          const Ts = fs => {
              let Ts;
              if (Qs.nearInteractionPickingInfo) Ts = Qs.nearInteractionPickingInfo.pickedMesh.Rm() == fs ? Qs.nearInteractionPickingInfo : new ts.c;
              else if (fs !== this.utilityLayerScene && Qs.originalPickingInfo) Ts = Qs.originalPickingInfo;
              else {
                let ws = null;
                this._renderCamera && (ws = fs._activeCamera, fs._activeCamera = this._renderCamera, Qs.ray = null), Ts = Qs.ray ? fs.pickWithRay(Qs.ray) : fs.aB(ss.pointerX, ss.pointerY), ws && (fs._activeCamera = ws)
              }
              return Ts
            },
            ws = Ts(this.utilityLayerScene);
          if (!Qs.ray && ws && (Qs.ray = ws.ray), Qs.originalPickingInfo?.aimTransform && ws && (ws.aimTransform = Qs.originalPickingInfo.aimTransform, ws.gripTransform = Qs.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Qs), this.onlyCheckPointerDownEvents && Qs.type != ds.b.POINTERDOWN) return Qs.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new ds.d(Qs.type, Qs.event, ws), Qs.type), void(Qs.type === ds.b.POINTERUP && this._pointerCaptures[fs.pointerId] && (this._pointerCaptures[fs.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) ws && ws.hit && (Qs.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new ds.d(Qs.type, Qs.event, ws), Qs.type), Qs.skipOnPointerObservable = !0);
          else {
            const fs = Ts(ss),
              Ds = Qs.event;
            fs && ws && (0 === ws.distance && fs.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(fs.pickedMesh) ? (this._notifyObservers(Qs, fs, Ds), Qs.skipOnPointerObservable = !0) : Qs.type === ds.b.POINTERDOWN ? (this._pointerCaptures[Ds.pointerId] = !0, this._notifyObservers(Qs, fs, Ds)) : Qs.type !== ds.b.POINTERMOVE && Qs.type !== ds.b.POINTERUP || (this._lastPointerEvents[Ds.pointerId] && (this.onPointerOutObservable.notifyObservers(Ds.pointerId), delete this._lastPointerEvents[Ds.pointerId]), this._notifyObservers(Qs, fs, Ds)) : !this._pointerCaptures[Ds.pointerId] && (ws.distance < fs.distance || 0 === fs.distance) ? (this._notifyObservers(Qs, ws, Ds), Qs.skipOnPointerObservable || (Qs.skipOnPointerObservable = ws.distance > 0)) : !this._pointerCaptures[Ds.pointerId] && ws.distance >= fs.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(fs.pickedMesh) ? (this._notifyObservers(Qs, fs, Ds), Qs.skipOnPointerObservable = !0) : (Qs.type !== ds.b.POINTERMOVE && Qs.type !== ds.b.POINTERUP || this._lastPointerEvents[Ds.pointerId] && (this.onPointerOutObservable.notifyObservers(Ds.pointerId), delete this._lastPointerEvents[Ds.pointerId]), this._notifyObservers(Qs, ws, Ds))), Qs.type === ds.b.POINTERUP && this._pointerCaptures[Ds.pointerId] && (this._pointerCaptures[Ds.pointerId] = !1))
          }
        })), this._originalPointerObserver && ss.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, fs || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ss => {
          this.shouldRender && ss == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.sV.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(ss, Qs, fs) {
        ss.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new ds.d(ss.type, ss.event, Qs), ss.type), this._lastPointerEvents[fs.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const ss = this.utilityLayerScene.activeCamera.Rm(),
            Qs = this.utilityLayerScene.activeCamera;
          Qs._scene = this.utilityLayerScene, Qs.leftCamera && (Qs.leftCamera._scene = this.utilityLayerScene), Qs.rightCamera && (Qs.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Qs._scene = ss, Qs.leftCamera && (Qs.leftCamera._scene = ss), Qs.rightCamera && (Qs.rightCamera._scene = ss)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.sV.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    Is._DefaultUtilityLayer = null, Is._DefaultKeepDepthUtilityLayer = null;
    const ps = {
      FindMainCamera: function(ss) {
        return ss.findMainCamera()
      },
      FindMainObjectRenderer: function(ss) {
        return ss.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = ss.qA,
          Ts = new Is(fs, Qs, !0);
        Ts.utilityLayerScene.activeCamera = fs.activeCamera;
        let ws = ps.FindMainCamera(fs.frameGraph);
        !ws && fs.cameras.length > 0 && (ws = fs.cameras[0]), ws && (Ts.setRenderCamera(ws), Ts.utilityLayerScene.activeCamera = ws);
        const Ds = fs.onAfterRenderObservable.add((() => {
          Ts.render()
        }));
        return Ts.utilityLayerScene.sV.addOnce((() => {
          fs.onAfterRenderObservable.remove(Ds)
        })), Ts
      }
    };
    let xs = null;

    function qs(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 ? arguments[6] : void 0,
        ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: vs,
        width: Us
      } = Ys(ss, Qs, fs);
      if (!vs || !Us) return void as.e.Error("Invalid 'size' parameter !");
      const Hs = Qs.Rm();
      let Os = Hs.activeCamera !== Qs;
      if (Hs.frameGraph) {
        const ss = ps.FindMainObjectRenderer(Hs.frameGraph);
        ss && (Os = ss.camera !== Qs)
      }
      Os ? Vs(ss, Qs, fs, (ss => {
        if (Ds) {
          const Qs = new Blob([ss]);
          Bs.k.DownloadBlob(Qs), Ts && Ts("")
        } else Ts && Ts(ss)
      }), ws, 1, ss.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Ks) : ss.onEndFrameObservable.addOnce((() => {
        xs || (xs = document.createElement("canvas")), xs.width = Us, xs.height = vs;
        const Qs = xs.getContext("2d"),
          fs = ss.getRenderingCanvas();
        if (!Qs || !fs) return void as.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Os = fs.width,
          As = fs.height,
          Ms = xs.width,
          ys = xs.height,
          es = Ms / Os,
          ns = ys / As,
          Ns = ls ? Math.max(es, ns) : Math.min(es, ns),
          cs = Os * Ns,
          Gs = As * Ns,
          Cs = (Ms - cs) / 2,
          ks = (ys - Gs) / 2;
        Qs.save(), Qs.fillStyle = Fs ? Hs.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Qs.fillRect(0, 0, Us, vs), Qs.restore(), Qs.drawImage(fs, 0, 0, Os, As, Cs, ks, cs, Gs), Ds ? (Bs.k.EncodeScreenshotCanvasData(xs, void 0, ws, void 0, Ks), Ts && Ts("")) : Bs.k.EncodeScreenshotCanvasData(xs, Ts, ws, void 0, Ks)
      }))
    }
    async function ms(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ws = arguments.length > 4 ? arguments[4] : void 0,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((Fs, vs) => {
        qs(ss, Qs, fs, (ss => {
          "undefined" !== typeof ss ? Fs(ss) : vs(new Error("Data is undefined"))
        }), Ts, ls, ws, Ds, Ks)
      }))
    }
    async function is(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Ds = arguments.length > 5 ? arguments[5] : void 0,
        Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((ls => {
        qs(ss, Qs, {
          width: fs,
          height: Ts
        }, (() => {
          ls()
        }), ws, !0, Ds, Ks)
      }))
    }

    function Vs(ss, Qs, Ds, Ks) {
      let ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        vs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Us = arguments.length > 7 ? arguments[7] : void 0,
        Bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ys = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        es = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        ns = arguments.length > 11 ? arguments[11] : void 0,
        Ns = arguments.length > 12 ? arguments[12] : void 0,
        cs = arguments.length > 13 ? arguments[13] : void 0,
        Gs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Cs = arguments.length > 15 ? arguments[15] : void 0;
      const ks = Qs.Rm();
      if (ks.frameGraph) return void zs(ks.frameGraph, Qs, Ds, ls, Fs, vs, Us, ns, cs, !Ks).then((ss => {
        Ks && Ks(ss)
      }));
      const {
        height: hs,
        width: Zs,
        finalWidth: Ls,
        finalHeight: ds
      } = Ys(ss, Qs, Ds), ts = {
        width: Zs,
        height: hs
      };
      if (!hs || !Zs) return void as.e.Error("Invalid 'size' parameter !");
      ss.skipFrameRender = !0;
      const rs = ss.getRenderWidth,
        us = ss.getRenderHeight;
      ss.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.width : Zs
      }, ss.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && ss._currentRenderTarget ? ss._currentRenderTarget.height : hs
      }, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss);
      const Is = new ws.c("screenShot", ts, ks, !1, !1, 0, !1, Ts.f.BILINEAR_SAMPLINGMODE, void 0, ys, void 0, void 0, void 0, Fs);
      Is.renderList = ks.meshes.slice(), Is.samples = Fs, Is.renderSprites = Bs, Is.activeCamera = Qs, Is.forceLayerMaskCheck = es, Ns?.(Is);
      const ps = cs || Os.DumpData,
        xs = () => {
          ks.incrementRenderId(), ks.resetCachedMaterial(), (0, Ms.g)((() => Is.isReadyForRendering() && Qs.isReady(!0)), (() => {
            ss.onEndFrameObservable.addOnce((() => {
              Ls === Zs && ds === hs ? Is.readPixels(void 0, void 0, void 0, !1).then((ss => {
                ps(Zs, hs, ss, Ks, ls, Us, !0, void 0, ns), Is.dispose()
              })) : (ss.isWebGPU ? fs.e(694).then((() => fs(65342))) : fs.e(695).then((() => fs(65348)))).then((async () => await (0, As.b)("pass", Is.getInternalTexture(), ks, void 0, void 0, void 0, Ls, ds).then((Qs => {
                ss._readTexturePixels(Qs, Ls, ds, -1, 0, null, !0, !1, 0, 0).then((ss => {
                  ps(Ls, ds, ss, Ks, ls, Us, !0, void 0, ns), Qs.dispose()
                }))
              }))))
            })), ks.incrementRenderId(), ks.resetCachedMaterial();
            const Ts = ks.activeCamera,
              ws = ks.activeCameras,
              Ds = Qs.outputRenderTarget,
              Fs = ks.spritesEnabled;
            ks.activeCamera = Qs, ks.activeCameras = null, Qs.outputRenderTarget = Is, ks.spritesEnabled = Bs;
            const vs = ks.meshes;
            ks.meshes = Is.renderList || ks.meshes;
            try {
              ks.render()
            } finally {
              ks.activeCamera = Ts, ks.activeCameras = ws, Qs.outputRenderTarget = Ds, ks.spritesEnabled = Fs, ks.meshes = vs, ss.getRenderWidth = rs, ss.getRenderHeight = us, ss.onResizeObservable.hasObservers() && ss.onResizeObservable.notifyObservers(ss), Qs.getProjectionMatrix(!0), ss.skipFrameRender = !1
            }
          }), (() => {
            ss.skipFrameRender = !1, ss.getRenderWidth = rs, ss.getRenderHeight = us, Cs?.()
          }), void 0, Gs)
        };
      if (vs) {
        const ss = new Hs("antialiasing", 1, ks.activeCamera);
        Is.addPostProcess(ss), ss.autoClear = !0, ss.onEffectCreatedObservable.addOnce((ss => {
          ss.isReady() ? xs() : ss.onCompiled = () => {
            xs()
          }
        }))
      } else xs()
    }
    async function Es(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 ? arguments[6] : void 0,
        ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        vs = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Us = arguments.length > 10 ? arguments[10] : void 0,
        Hs = arguments.length > 11 ? arguments[11] : void 0,
        as = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((Bs, Os) => {
        Vs(ss, Qs, fs, (ss => {
          "undefined" !== typeof ss ? Bs(ss) : Os(new Error("Data is undefined"))
        }), Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as)
      }))
    }
    async function zs(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 ? arguments[6] : void 0,
        ls = arguments.length > 7 ? arguments[7] : void 0,
        Fs = arguments.length > 8 ? arguments[8] : void 0,
        vs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Us = arguments.length > 10 ? arguments[10] : void 0;
      const Hs = ss.engine,
        as = ss.textureManager,
        {
          height: Bs,
          width: As,
          finalWidth: Ms,
          finalHeight: es
        } = Ys(Hs, Qs, fs),
        ns = {
          width: As,
          height: Bs
        },
        Ns = Fs || Os.DumpData,
        cs = ss.tasks,
        Gs = cs.length,
        Cs = ss.pausedExecution,
        hs = Hs.getCaps().parallelShaderCompile;
      as.setBackBufferTextures(0, 0, {
        size: ns,
        options: {
          createMipMaps: !1,
          samples: ws,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: ns,
        options: {
          createMipMaps: !1,
          samples: ws,
          types: [0],
          formats: [Hs.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let Ls = ys;
      if (Ds) {
        const Qs = new ks("fxaa", ss);
        Qs.sourceTexture = Ls, Ls = Qs.outputTexture, ss.addTask(Qs)
      }
      if (Ms !== As || es !== Bs) {
        const Qs = new Zs("pass", ss);
        Qs.sourceTexture = Ls, Qs.targetTexture = ss.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Ms,
            height: es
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
        }), Ls = Qs.outputTexture, ss.addTask(Qs)
      }
      const ds = ps.FindMainObjectRenderer(ss);
      let ts = null;
      ds && (ts = ds.camera, ds.camera = Qs), Hs.getCaps().parallelShaderCompile = void 0, await ss.buildAsync();
      const rs = Us ?? (as.hasHistoryTextures ? 32 : 1);
      for (let Os = 0; Os < rs; ++Os) ss.execute();
      ss.pausedExecution = !0, Hs.getCaps().parallelShaderCompile = hs;
      for (let Os = Gs; Os < cs.length; ++Os) ss.tasks[Os].dispose();
      ss.tasks.length = Gs, ds && ts && (ds.camera = ts);
      const us = ss.textureManager.getTextureFromHandle(Ls);
      return us.incrementReferences(), as.resetBackBufferTextures(), await ss.buildAsync(), ss.pausedExecution = Cs, new Promise((ss => {
        Hs._readTexturePixels(us, Ms, es, -1, 0, null, !0, !1, 0, 0).then((async Qs => {
          us.dispose(), Ns(Ms, es, Qs, vs ? void 0 : Qs => ss(Qs), Ts, Ks, !0, void 0, ls), vs && ss(null)
        }))
      }))
    }

    function Ys(ss, Qs, fs) {
      let Ts = 0,
        ws = 0,
        Ds = 0,
        Ks = 0;
      if ("object" === typeof fs) {
        const ls = fs.precision ? Math.abs(fs.precision) : 1;
        fs.width && fs.height ? (Ts = fs.height * ls, ws = fs.width * ls) : fs.width && !fs.height ? (ws = fs.width * ls, Ts = Math.round(ws / ss.getAspectRatio(Qs))) : fs.height && !fs.width ? (Ts = fs.height * ls, ws = Math.round(Ts * ss.getAspectRatio(Qs))) : (ws = Math.round(ss.getRenderWidth() * ls), Ts = Math.round(ws / ss.getAspectRatio(Qs))), fs.finalWidth && fs.finalHeight ? (Ks = fs.finalHeight, Ds = fs.finalWidth) : fs.finalWidth && !fs.finalHeight ? (Ds = fs.finalWidth, Ks = Math.round(Ds / ss.getAspectRatio(Qs))) : fs.finalHeight && !fs.finalWidth ? (Ks = fs.finalHeight, Ds = Math.round(Ks * ss.getAspectRatio(Qs))) : (Ds = ws, Ks = Ts)
      } else isNaN(fs) || (Ts = fs, ws = fs, Ds = fs, Ks = fs);
      return ws && (ws = Math.floor(ws)), Ts && (Ts = Math.floor(Ts)), Ds && (Ds = Math.floor(Ds)), Ks && (Ks = Math.floor(Ks)), {
        height: 0 | Ts,
        width: 0 | ws,
        finalWidth: 0 | Ds,
        finalHeight: 0 | Ks
      }
    }
    const gs = {
      CreateScreenshot: qs,
      CreateScreenshotAsync: ms,
      CreateScreenshotWithResizeAsync: is,
      CreateScreenshotUsingRenderTarget: Vs,
      CreateScreenshotUsingRenderTargetAsync: Es,
      CreateScreenshotForFrameGraphAsync: zs
    };
    let bs = !1;

    function Ws() {
      if (bs) return;
      bs = !0;
      Bs.k.CreateScreenshot = qs, Bs.k.CreateScreenshotAsync = ms, Bs.k.CreateScreenshotUsingRenderTarget = Vs, Bs.k.CreateScreenshotUsingRenderTargetAsync = Es
    }
    Ws()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);