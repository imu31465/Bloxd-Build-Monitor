export const id = 298;
export const ids = [298, 299];
export const modules = {
  44019: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      e: () => WU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40401),
      pU = FU(40516),
      nU = FU(44027),
      NU = FU(43979),
      dU = FU(40440);
    let AU = (() => {
        var UU;
        let uU, FU, NU = nU.c,
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        return UU = class extends NU {
          constructor(UU, uU, FU, aU) {
            super(UU, FU, aU), this.groundColor = (0, tU.l)(this, dU, new pU.c(0, 0, 0)), this.direction = ((0, tU.l)(this, AU), (0, tU.l)(this, oU, void 0)), (0, tU.l)(this, WU), this.direction = uU || gU.p.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(UU) {
            return this.direction = gU.p.Normalize(UU.subtract(gU.p.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(UU, uU) {
            const FU = gU.p.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", FU.x, FU.y, FU.z, 0, uU), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), uU), this
          }
          transferToNodeMaterialEffect(UU, uU) {
            const FU = gU.p.Normalize(this.direction);
            return UU.setFloat3(uU, FU.x, FU.y, FU.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = gU.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return nU.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(UU, uU) {
            UU["HEMILIGHT" + uU] = !0
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(NU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.m)()], FU = [(0, aU.I)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "groundColor" in UU,
              get: UU => UU.groundColor,
              set: (UU, uU) => {
                UU.groundColor = uU
              }
            },
            metadata: gU
          }, dU, AU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: UU => "direction" in UU,
              get: UU => UU.direction,
              set: (UU, uU) => {
                UU.direction = uU
              }
            },
            metadata: gU
          }, oU, WU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      oU = !1;

    function WU() {
      oU || (oU = !0, NU.b.AddNodeConstructor("Light_Type_3", ((UU, uU) => () => new AU(UU, gU.p.Zero(), uU))), (0, dU.f)("BABYLON.HemisphericLight", AU))
    }
  },
  41077: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(41083);
    class aU {
      static GetPlanes(UU) {
        const uU = [];
        for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
        return aU.GetPlanesToRef(UU, uU), uU
      }
      static GetNearPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
      }
      static GetFarPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
      }
      static GetLeftPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
      }
      static GetRightPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
      }
      static GetTopPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
      }
      static GetBottomPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
      }
      static GetPlanesToRef(UU, uU) {
        aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
      }
      static IsPointInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; FU++)
          if (uU[FU].dotCoordinate(UU) < 0) return !1;
        return !0
      }
    }
  },
  41083: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(40401);
    class aU {
      constructor(UU, uU, FU, aU) {
        this.normal = new tU.p(UU, uU, FU), this.d = aU
      }
      opU() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let UU = this.normal.getHashCode();
        return UU = 397 * UU ^ this.d, UU
      }
      normalize() {
        const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let uU = 0;
        return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
      }
      transform(UU) {
        const uU = aU._TmpMatrix;
        UU.invertToRef(uU);
        const FU = uU.m,
          tU = this.normal.x,
          gU = this.normal.y,
          pU = this.normal.z,
          nU = this.d,
          NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
          dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
          AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
          oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
        return new aU(NU, dU, AU, oU)
      }
      dotCoordinate(UU) {
        return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
      }
      copyFromPoints(UU, uU, FU) {
        const tU = uU.x - UU.x,
          aU = uU.y - UU.y,
          gU = uU.z - UU.z,
          pU = FU.x - UU.x,
          nU = FU.y - UU.y,
          NU = FU.z - UU.z,
          dU = aU * NU - gU * nU,
          AU = gU * pU - tU * NU,
          oU = tU * nU - aU * pU,
          WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
        let KU;
        return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
      }
      isFrontFacingTo(UU, uU) {
        return tU.p.Dot(this.normal, UU) <= uU
      }
      signedDistanceTo(UU) {
        return tU.p.Dot(UU, this.normal) + this.d
      }
      static FromArray(UU) {
        return new aU(UU[0], UU[1], UU[2], UU[3])
      }
      static FromPoints(UU, uU, FU) {
        const tU = new aU(0, 0, 0, 0);
        return tU.copyFromPoints(UU, uU, FU), tU
      }
      static FromPositionAndNormal(UU, uU) {
        const FU = new aU(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(UU, uU, FU)
      }
      static FromPositionAndNormalToRef(UU, uU, FU) {
        return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
      }
      static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
        const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
        return tU.p.Dot(FU, uU) + aU
      }
    }
    aU._TmpMatrix = tU.e.Identity()
  },
  41436: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor(UU, uU, FU, tU) {
        this.x = UU, this.y = uU, this.width = FU, this.height = tU
      }
      toGlobal(UU, uU) {
        return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
      }
      toGlobalToRef(UU, uU, FU) {
        return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
      }
      clone() {
        return new tU(this.x, this.y, this.width, this.height)
      }
    }
  },
  42042: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(42047);
    const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
      ...UU
    } : null : UU.clone(uU) : null;
    class gU {
      static DeepCopy(UU, uU, FU, gU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nU = function(UU) {
          const uU = [];
          do {
            const FU = Object.getOwnPropertyNames(UU);
            for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
          } while (UU = Object.getPrototypeOf(UU));
          return uU
        }(UU);
        for (const dU of nU) {
          if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
          if (dU.endsWith("Observable")) continue;
          if (FU && -1 !== FU.indexOf(dU)) continue;
          const nU = UU[dU],
            AU = typeof nU;
          if ("function" !== AU) try {
            if ("object" === AU)
              if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
              else if (nU instanceof Array) {
              if (uU[dU] = [], nU.length > 0)
                if ("object" == typeof nU[0])
                  for (let UU = 0; UU < nU.length; UU++) {
                    const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
                  } else uU[dU] = nU.slice(0)
            } else uU[dU] = aU(nU, uU, pU);
            else uU[dU] = nU
          } catch (NU) {
            tU.c.Warn(NU.message)
          }
        }
      }
    }
  },
  41232: (UU, uU, FU) => {
    function tU() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
        const uU = 16 * Math.random() | 0;
        return ("x" === UU ? uU : 3 & uU | 8).toString(16)
      }))
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  42047: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static _CheckLimit(UU, uU) {
        let FU = tU._LogLimitOutputs[UU];
        return FU ? FU.current++ : (FU = {
          limit: uU,
          current: 1
        }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
      }
      static _GenerateLimitMessage(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FU = tU._LogLimitOutputs[UU];
        if (!FU || !tU.MessageLimitReached) return;
        const aU = this._Levels[uU];
        FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
      }
      static _AddLogEntry(UU) {
        tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
      }
      static _FormatMessage(UU) {
        const uU = UU => UU < 10 ? "0" + UU : "" + UU,
          FU = new Date;
        return "[" + uU(FU.getHours()) + ":" + uU(FU.getMinutes()) + ":" + uU(FU.getSeconds()) + "]: " + UU
      }
      static _LogDisabled(UU, uU) {}
      static _LogEnabled() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = Array.isArray(uU) ? uU[0] : uU;
        if (void 0 !== FU && !tU._CheckLimit(aU, FU)) return;
        const gU = tU._FormatMessage(aU),
          pU = this._Levels[UU],
          nU = Array.isArray(uU) ? uU.slice(1) : [];
        pU.logFunc && pU.logFunc("BJS - " + gU, ...nU);
        const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
        tU._AddLogEntry(NU), tU._GenerateLimitMessage(aU, UU)
      }
      static get LogCache() {
        return tU._LogCache
      }
      static ClearLogCache() {
        tU._LogCache = "", tU._LogLimitOutputs = {}, tU.errorsCount = 0
      }
      static set LogLevels(UU) {
        tU.Log = tU._LogDisabled, tU.Warn = tU._LogDisabled, tU.Error = tU._LogDisabled;
        const uU = [tU.MessageLogLevel, tU.WarningLogLevel, tU.ErrorLogLevel];
        for (const FU of uU)
          if ((UU & FU) === FU) {
            const UU = this._Levels[FU];
            tU[UU.name] = tU._LogEnabled.bind(tU, FU)
          }
      }
    }
    tU.NoneLogLevel = 0, tU.MessageLogLevel = 1, tU.WarningLogLevel = 2, tU.ErrorLogLevel = 4, tU.AllLogLevel = 7, tU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tU._LogCache = "", tU._LogLimitOutputs = {}, tU._Levels = [{}, {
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
    }], tU.errorsCount = 0, tU.Log = tU._LogEnabled.bind(tU, tU.MessageLogLevel), tU.Warn = tU._LogEnabled.bind(tU, tU.WarningLogLevel), tU.Error = tU._LogEnabled.bind(tU, tU.ErrorLogLevel)
  },
  67273: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CreateScreenshot: () => rU,
      CreateScreenshotAsync: () => IU,
      CreateScreenshotForFrameGraphAsync: () => XU,
      CreateScreenshotUsingRenderTarget: () => BU,
      CreateScreenshotUsingRenderTargetAsync: () => MU,
      CreateScreenshotWithResizeAsync: () => kU,
      RegisterScreenshotTools: () => OU,
      ScreenshotTools: () => fU
    });
    var tU = FU(44262),
      aU = FU(56883),
      gU = FU(56862),
      pU = FU(43795),
      nU = FU(56871),
      NU = FU(40425),
      dU = FU(40401);
    class AU extends nU.e {
      static _GetDefines(UU) {
        if (!UU) return null;
        return UU.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(UU, uU) {
        UU ? (this._webGPUReady = !0, uU.push(Promise.all([FU.e(728).then((() => FU(67552))), FU.e(729).then((() => FU(67558)))]))) : uU.push(Promise.all([FU.e(730).then((() => FU(67560))), FU.e(731).then((() => FU(67563)))]))
      }
      constructor(UU) {
        const uU = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || NU.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: AU.VertexUrl,
          fragmentShader: AU.FragmentUrl,
          uniforms: AU.Uniforms
        };
        super({
          ...uU,
          defines: AU._GetDefines(uU.engine)
        }), this.texelSize = new dU.n(0, 0)
      }
      bind() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(UU), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    AU.VertexUrl = "fxaa", AU.FragmentUrl = "fxaa", AU.Uniforms = ["texelSize"];
    class oU extends gU.c {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aU = arguments.length > 3 ? arguments[3] : void 0,
          gU = arguments.length > 4 ? arguments[4] : void 0,
          pU = arguments.length > 5 ? arguments[5] : void 0,
          nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const NU = {
          uniforms: AU.Uniforms,
          size: "number" === typeof uU ? uU : void 0,
          camera: FU,
          samplingMode: aU || tU.h.BILINEAR_SAMPLINGMODE,
          engine: gU,
          reusable: pU,
          textureType: nU,
          ...uU
        };
        super(UU, AU.FragmentUrl, {
          effectWrapper: "number" !== typeof uU && uU.effectWrapper ? void 0 : new AU(UU, gU, NU),
          ...NU
        }), this.onApplyObservable.add((UU => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(UU, uU, FU, tU) {
        return pU.b.Parse((() => new oU(UU.name, UU.options, uU, UU.renderTargetSamplingMode, FU.uL(), UU.reusable)), UU, FU, tU)
      }
    }
    var WU = FU(42047),
      KU = FU(43859),
      xU = FU(56888),
      LU = FU(56880),
      eU = FU(43664);
    const bU = 0;
    class qU {
      constructor(UU, uU, FU) {
        this.name = UU, this._parentTask = uU, this._context = FU, this.disabled = !1
      }
      setInitializeFunc(UU) {
        this._initFunc = UU
      }
      setExecuteFunc(UU) {
        this._executeFunc = UU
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
    class CU extends qU {
      static IsObjectListPass(UU) {
        return void 0 !== UU.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(UU) {
        this._objectList = UU
      }
      constructor(UU, uU, FU, tU) {
        super(UU, uU, FU), this._engine = tU
      }
      _isValid() {
        const UU = super._isValid();
        return UU || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class vU extends qU {
      static IsRenderPass(UU) {
        return void 0 !== UU.setRenderTarget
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
      constructor(UU, uU, FU, tU) {
        super(UU, uU, FU), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = tU
      }
      setRenderTarget(UU) {
        this._renderTarget = UU
      }
      setRenderTargetDepth(UU) {
        this._renderTargetDepth = UU
      }
      addDependencies(UU) {
        if (void 0 !== UU)
          if (Array.isArray(UU))
            for (const uU of UU) this._dependencies.add(uU);
          else this._dependencies.add(UU)
      }
      collectDependencies(UU) {
        const uU = this._dependencies.keys();
        for (let FU = uU.next(); !0 !== FU.done; FU = uU.next()) UU.add(FU.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const FU of this._renderTarget) void 0 !== FU && UU.add(FU);
          else UU.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && UU.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(UU) {
        const uU = this.frameGraphRenderTarget.renderTargetWrapper;
        if (uU)
          for (const FU of UU) uU.setLayerAndFaceIndex(FU.targetIndex, FU.layerIndex, FU.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const UU = super._isValid();
        return UU || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var iU = FU(40427);
    class sU {
      get name() {
        return this._name
      }
      set name(UU) {
        this._name = UU
      }
      get disabled() {
        return this._disabled
      }
      set disabled(UU) {
        this._disabled = UU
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
      constructor(UU, uU) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new iU.c, this.onBeforeTaskExecute = new iU.c, this.onAfterTaskExecute = new iU.c, this.name = UU, this._frameGraph = uU, this._reset()
      }
      _reset() {
        for (const UU of this._passes) UU._dispose();
        for (const UU of this._passesDisabled) UU._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(UU, uU) {
        uU ? this._passesDisabled.push(UU) : this._passes.push(UU)
      }
      _checkTask() {
        let UU, uU = null,
          FU = null;
        for (const nU of this._passes) {
          const tU = nU._isValid();
          if (tU) throw new Error(`Pass "${nU.name}" is not valid. ${tU}`);
          if (vU.IsRenderPass(nU)) {
            const UU = Array.isArray(nU.renderTarget) ? nU.renderTarget : [nU.renderTarget];
            uU = [];
            for (const FU of UU) void 0 !== FU && uU.push(this._frameGraph.textureManager.getTextureFromHandle(FU));
            FU = void 0 !== nU.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(nU.renderTargetDepth) : null
          } else CU.IsObjectListPass(nU) && (UU = nU.objectList)
        }
        let tU, aU = null,
          gU = [],
          pU = null;
        for (const nU of this._passesDisabled) {
          const UU = nU._isValid();
          if (UU) throw new Error(`Pass "${nU.name}" is not valid. ${UU}`);
          if (vU.IsRenderPass(nU)) {
            const UU = Array.isArray(nU.renderTarget) ? nU.renderTarget : [nU.renderTarget];
            aU = [];
            for (const uU of UU) void 0 !== uU && aU.push(this._frameGraph.textureManager.getTextureFromHandle(uU));
            gU = UU, pU = void 0 !== nU.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(nU.renderTargetDepth) : null
          } else CU.IsObjectListPass(nU) && (tU = nU.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(uU, aU)) {
            let UU = !0;
            for (const uU of gU)
              if (void 0 !== uU && !this._frameGraph.textureManager.isHistoryTexture(uU)) {
                UU = !1;
                break
              } if (!UU) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (FU !== pU && null !== pU) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (UU !== tU && null !== tU) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const UU = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const uU of UU) uU._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const UU of this._passes) UU._initialize();
          for (const UU of this._passesDisabled) UU._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(UU, uU) {
        if (null === UU || null === uU) return UU === uU;
        if (UU.length !== uU.length) return !1;
        for (let FU = 0; FU < UU.length; FU++)
          if (UU[FU] !== uU[FU]) return !1;
        return !0
      }
    }
    class GU extends sU {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(UU) {
        this.postProcess.alphaMode = UU
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(UU, uU, FU) {
        super(UU, uU), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = FU, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const tU = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (tU && (tU.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, tU), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), tU) {
          const UU = this._frameGraph.textureManager.getTextureAbsoluteDimensions(tU);
          this._sourceWidth = UU.width, this._sourceHeight = UU.height
        }
        const aU = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = aU.size.width, this._outputHeight = aU.size.height;
        const gU = this._frameGraph.addRenderPass(this.name);
        if (gU.depthReadOnly = this.depthReadOnly, gU.stencilReadOnly = this.stencilReadOnly, gU.addDependencies(this.sourceTexture), gU.setRenderTarget(this.outputTexture), gU.setRenderTargetDepth(this.depthAttachmentTexture), gU.setExecuteFunc((UU => {
            UU.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && UU.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), uU?.(UU), this.viewport && UU.setViewport(this.viewport), UU.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && UU.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), FU?.(UU), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), UU.restoreDefaultFramebuffer(), UU.popDebugGroup()
          })), !UU) {
          const UU = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          UU.depthReadOnly = this.depthReadOnly, UU.stencilReadOnly = this.stencilReadOnly, UU.addDependencies(this.sourceTexture), UU.setRenderTarget(this.outputTexture), UU.setRenderTargetDepth(this.depthAttachmentTexture), UU.setExecuteFunc((UU => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && UU.setViewport(this.viewport), UU.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return gU
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class PU extends GU {
      constructor(UU, uU, FU) {
        super(UU, uU, FU || new AU(UU, uU.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = super.record(UU, uU, FU);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, tU
      }
    }
    var hU = FU(56886);
    class EU extends GU {
      constructor(UU, uU, FU) {
        super(UU, uU, FU || new hU.h(UU, uU.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var yU = FU(43850),
      cU = FU(43936),
      zU = FU(43899),
      JU = FU(44019),
      SU = FU(40516);
    class ZU {
      getRenderCamera(UU) {
        if (this._renderCamera) return this._renderCamera;
        {
          let uU;
          return uU = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, UU && uU && uU.isRigCamera ? uU.rigParent : uU
        }
      }
      setRenderCamera(UU) {
        this._renderCamera = UU
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new JU.c("shared gizmo light", new dU.p(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = SU.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == ZU._DefaultUtilityLayer ? ZU._CreateDefaultUtilityLayerFromScene(NU.e.LastCreatedScene) : ZU._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(UU) {
        return ZU._DefaultUtilityLayer = new ZU(UU), ZU._DefaultUtilityLayer.originalScene.EY.addOnce((() => {
          ZU._DefaultUtilityLayer = null
        })), ZU._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == ZU._DefaultKeepDepthUtilityLayer ? ZU._CreateDefaultKeepUtilityLayerFromScene(NU.e.LastCreatedScene) : ZU._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(UU) {
        return ZU._DefaultKeepDepthUtilityLayer = new ZU(UU), ZU._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, ZU._DefaultKeepDepthUtilityLayer.originalScene.EY.addOnce((() => {
          ZU._DefaultKeepDepthUtilityLayer = null
        })), ZU._DefaultKeepDepthUtilityLayer
      }
      constructor(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = UU, this.handleEvents = uU, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new iU.c, this.utilityLayerScene = new yU.g(UU.uL(), {
          virtual: !0,
          useFloatingOrigin: UU.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = UU.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), uU && (this._originalPointerObserver = UU.onPrePointerObservable.add((uU => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && uU.type !== cU.d.POINTERMOVE && uU.type !== cU.d.POINTERUP && uU.type !== cU.d.POINTERDOWN && uU.type !== cU.d.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = UU.pointerX, this.utilityLayerScene.pointerY = UU.pointerY;
          const FU = uU.event;
          if (UU.isPointerCaptured(FU.pointerId)) return void(this._pointerCaptures[FU.pointerId] = !1);
          const tU = FU => {
              let tU;
              if (uU.nearInteractionPickingInfo) tU = uU.nearInteractionPickingInfo.pickedMesh.vY() == FU ? uU.nearInteractionPickingInfo : new zU.b;
              else if (FU !== this.utilityLayerScene && uU.originalPickingInfo) tU = uU.originalPickingInfo;
              else {
                let aU = null;
                this._renderCamera && (aU = FU._activeCamera, FU._activeCamera = this._renderCamera, uU.ray = null), tU = uU.ray ? FU.pickWithRay(uU.ray) : FU.hK(UU.pointerX, UU.pointerY), aU && (FU._activeCamera = aU)
              }
              return tU
            },
            aU = tU(this.utilityLayerScene);
          if (!uU.ray && aU && (uU.ray = aU.ray), uU.originalPickingInfo?.aimTransform && aU && (aU.aimTransform = uU.originalPickingInfo.aimTransform, aU.gripTransform = uU.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(uU), this.onlyCheckPointerDownEvents && uU.type != cU.d.POINTERDOWN) return uU.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new cU.i(uU.type, uU.event, aU), uU.type), void(uU.type === cU.d.POINTERUP && this._pointerCaptures[FU.pointerId] && (this._pointerCaptures[FU.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) aU && aU.hit && (uU.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new cU.i(uU.type, uU.event, aU), uU.type), uU.skipOnPointerObservable = !0);
          else {
            const FU = tU(UU),
              gU = uU.event;
            FU && aU && (0 === aU.distance && FU.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(FU.pickedMesh) ? (this._notifyObservers(uU, FU, gU), uU.skipOnPointerObservable = !0) : uU.type === cU.d.POINTERDOWN ? (this._pointerCaptures[gU.pointerId] = !0, this._notifyObservers(uU, FU, gU)) : uU.type !== cU.d.POINTERMOVE && uU.type !== cU.d.POINTERUP || (this._lastPointerEvents[gU.pointerId] && (this.onPointerOutObservable.notifyObservers(gU.pointerId), delete this._lastPointerEvents[gU.pointerId]), this._notifyObservers(uU, FU, gU)) : !this._pointerCaptures[gU.pointerId] && (aU.distance < FU.distance || 0 === FU.distance) ? (this._notifyObservers(uU, aU, gU), uU.skipOnPointerObservable || (uU.skipOnPointerObservable = aU.distance > 0)) : !this._pointerCaptures[gU.pointerId] && aU.distance >= FU.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(FU.pickedMesh) ? (this._notifyObservers(uU, FU, gU), uU.skipOnPointerObservable = !0) : (uU.type !== cU.d.POINTERMOVE && uU.type !== cU.d.POINTERUP || this._lastPointerEvents[gU.pointerId] && (this.onPointerOutObservable.notifyObservers(gU.pointerId), delete this._lastPointerEvents[gU.pointerId]), this._notifyObservers(uU, aU, gU))), uU.type === cU.d.POINTERUP && this._pointerCaptures[gU.pointerId] && (this._pointerCaptures[gU.pointerId] = !1))
          }
        })), this._originalPointerObserver && UU.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, FU || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((UU => {
          this.shouldRender && UU == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.EY.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(UU, uU, FU) {
        UU.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new cU.i(UU.type, UU.event, uU), UU.type), this._lastPointerEvents[FU.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const UU = this.utilityLayerScene.activeCamera.vY(),
            uU = this.utilityLayerScene.activeCamera;
          uU._scene = this.utilityLayerScene, uU.leftCamera && (uU.leftCamera._scene = this.utilityLayerScene), uU.rightCamera && (uU.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), uU._scene = UU, uU.leftCamera && (uU.leftCamera._scene = UU), uU.rightCamera && (uU.rightCamera._scene = UU)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.EY.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    ZU._DefaultUtilityLayer = null, ZU._DefaultKeepDepthUtilityLayer = null;
    const jU = {
      FindMainCamera: function(UU) {
        return UU.findMainCamera()
      },
      FindMainObjectRenderer: function(UU) {
        return UU.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = UU.de,
          tU = new ZU(FU, uU, !0);
        tU.utilityLayerScene.activeCamera = FU.activeCamera;
        let aU = jU.FindMainCamera(FU.frameGraph);
        !aU && FU.cameras.length > 0 && (aU = FU.cameras[0]), aU && (tU.setRenderCamera(aU), tU.utilityLayerScene.activeCamera = aU);
        const gU = FU.onAfterRenderObservable.add((() => {
          tU.render()
        }));
        return tU.utilityLayerScene.EY.addOnce((() => {
          FU.onAfterRenderObservable.remove(gU)
        })), tU
      }
    };
    let QU = null;

    function rU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 ? arguments[6] : void 0,
        nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: dU,
        width: AU
      } = RU(UU, uU, FU);
      if (!dU || !AU) return void WU.c.Error("Invalid 'size' parameter !");
      const oU = uU.vY();
      let xU = oU.activeCamera !== uU;
      if (oU.frameGraph) {
        const UU = jU.FindMainObjectRenderer(oU.frameGraph);
        UU && (xU = UU.camera !== uU)
      }
      xU ? BU(UU, uU, FU, (UU => {
        if (gU) {
          const uU = new Blob([UU]);
          KU.i.DownloadBlob(uU), tU && tU("")
        } else tU && tU(UU)
      }), aU, 1, UU.getCreationOptions().antialias, void 0, void 0, void 0, void 0, pU) : UU.onEndFrameObservable.addOnce((() => {
        QU || (QU = document.createElement("canvas")), QU.width = AU, QU.height = dU;
        const uU = QU.getContext("2d"),
          FU = UU.getRenderingCanvas();
        if (!uU || !FU) return void WU.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const xU = FU.width,
          LU = FU.height,
          eU = QU.width,
          bU = QU.height,
          qU = eU / xU,
          CU = bU / LU,
          vU = nU ? Math.max(qU, CU) : Math.min(qU, CU),
          iU = xU * vU,
          sU = LU * vU,
          GU = (eU - iU) / 2,
          PU = (bU - sU) / 2;
        uU.save(), uU.fillStyle = NU ? oU.clearColor.toHexString() : "rgba(0, 0, 0, 0)", uU.fillRect(0, 0, AU, dU), uU.restore(), uU.drawImage(FU, 0, 0, xU, LU, GU, PU, iU, sU), gU ? (KU.i.EncodeScreenshotCanvasData(QU, void 0, aU, void 0, pU), tU && tU("")) : KU.i.EncodeScreenshotCanvasData(QU, tU, aU, void 0, pU)
      }))
    }
    async function IU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aU = arguments.length > 4 ? arguments[4] : void 0,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((NU, dU) => {
        rU(UU, uU, FU, (UU => {
          "undefined" !== typeof UU ? NU(UU) : dU(new Error("Data is undefined"))
        }), tU, nU, aU, gU, pU)
      }))
    }
    async function kU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        gU = arguments.length > 5 ? arguments[5] : void 0,
        pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((nU => {
        rU(UU, uU, {
          width: FU,
          height: tU
        }, (() => {
          nU()
        }), aU, !0, gU, pU)
      }))
    }

    function BU(UU, uU, gU, pU) {
      let nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        NU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        AU = arguments.length > 7 ? arguments[7] : void 0,
        KU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        bU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        qU = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        CU = arguments.length > 11 ? arguments[11] : void 0,
        vU = arguments.length > 12 ? arguments[12] : void 0,
        iU = arguments.length > 13 ? arguments[13] : void 0,
        sU = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        GU = arguments.length > 15 ? arguments[15] : void 0;
      const PU = uU.vY();
      if (PU.frameGraph) return void XU(PU.frameGraph, uU, gU, nU, NU, dU, AU, CU, iU, !pU).then((UU => {
        pU && pU(UU)
      }));
      const {
        height: hU,
        width: EU,
        finalWidth: yU,
        finalHeight: cU
      } = RU(UU, uU, gU), zU = {
        width: EU,
        height: hU
      };
      if (!hU || !EU) return void WU.c.Error("Invalid 'size' parameter !");
      UU.skipFrameRender = !0;
      const JU = UU.getRenderWidth,
        SU = UU.getRenderHeight;
      UU.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && UU._currentRenderTarget ? UU._currentRenderTarget.width : EU
      }, UU.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && UU._currentRenderTarget ? UU._currentRenderTarget.height : hU
      }, UU.onResizeObservable.hasObservers() && UU.onResizeObservable.notifyObservers(UU);
      const ZU = new aU.d("screenShot", zU, PU, !1, !1, 0, !1, tU.h.BILINEAR_SAMPLINGMODE, void 0, bU, void 0, void 0, void 0, NU);
      ZU.renderList = PU.meshes.slice(), ZU.samples = NU, ZU.renderSprites = KU, ZU.activeCamera = uU, ZU.forceLayerMaskCheck = qU, vU?.(ZU);
      const jU = iU || xU.DumpData,
        QU = () => {
          PU.incrementRenderId(), PU.resetCachedMaterial(), (0, eU.c)((() => ZU.isReadyForRendering() && uU.isReady(!0)), (() => {
            UU.onEndFrameObservable.addOnce((() => {
              yU === EU && cU === hU ? ZU.readPixels(void 0, void 0, void 0, !1).then((UU => {
                jU(EU, hU, UU, pU, nU, AU, !0, void 0, CU), ZU.dispose()
              })) : (UU.isWebGPU ? FU.e(724).then((() => FU(67520))) : FU.e(725).then((() => FU(67524)))).then((async () => await (0, LU.c)("pass", ZU.getInternalTexture(), PU, void 0, void 0, void 0, yU, cU).then((uU => {
                UU._readTexturePixels(uU, yU, cU, -1, 0, null, !0, !1, 0, 0).then((UU => {
                  jU(yU, cU, UU, pU, nU, AU, !0, void 0, CU), uU.dispose()
                }))
              }))))
            })), PU.incrementRenderId(), PU.resetCachedMaterial();
            const tU = PU.activeCamera,
              aU = PU.activeCameras,
              gU = uU.outputRenderTarget,
              NU = PU.spritesEnabled;
            PU.activeCamera = uU, PU.activeCameras = null, uU.outputRenderTarget = ZU, PU.spritesEnabled = KU;
            const dU = PU.meshes;
            PU.meshes = ZU.renderList || PU.meshes;
            try {
              PU.render()
            } finally {
              PU.activeCamera = tU, PU.activeCameras = aU, uU.outputRenderTarget = gU, PU.spritesEnabled = NU, PU.meshes = dU, UU.getRenderWidth = JU, UU.getRenderHeight = SU, UU.onResizeObservable.hasObservers() && UU.onResizeObservable.notifyObservers(UU), uU.getProjectionMatrix(!0), UU.skipFrameRender = !1
            }
          }), (() => {
            UU.skipFrameRender = !1, UU.getRenderWidth = JU, UU.getRenderHeight = SU, GU?.()
          }), void 0, sU)
        };
      if (dU) {
        const UU = new oU("antialiasing", 1, PU.activeCamera);
        ZU.addPostProcess(UU), UU.autoClear = !0, UU.onEffectCreatedObservable.addOnce((UU => {
          UU.isReady() ? QU() : UU.onCompiled = () => {
            QU()
          }
        }))
      } else QU()
    }
    async function MU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 ? arguments[6] : void 0,
        nU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        dU = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        AU = arguments.length > 10 ? arguments[10] : void 0,
        oU = arguments.length > 11 ? arguments[11] : void 0,
        WU = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((KU, xU) => {
        BU(UU, uU, FU, (UU => {
          "undefined" !== typeof UU ? KU(UU) : xU(new Error("Data is undefined"))
        }), tU, aU, gU, pU, nU, NU, dU, AU, oU, WU)
      }))
    }
    async function XU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 ? arguments[6] : void 0,
        nU = arguments.length > 7 ? arguments[7] : void 0,
        NU = arguments.length > 8 ? arguments[8] : void 0,
        dU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        AU = arguments.length > 10 ? arguments[10] : void 0;
      const oU = UU.engine,
        WU = UU.textureManager,
        {
          height: KU,
          width: LU,
          finalWidth: eU,
          finalHeight: qU
        } = RU(oU, uU, FU),
        CU = {
          width: LU,
          height: KU
        },
        vU = NU || xU.DumpData,
        iU = UU.tasks,
        sU = iU.length,
        GU = UU.pausedExecution,
        hU = oU.getCaps().parallelShaderCompile;
      WU.setBackBufferTextures(0, 0, {
        size: CU,
        options: {
          createMipMaps: !1,
          samples: aU,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: CU,
        options: {
          createMipMaps: !1,
          samples: aU,
          types: [0],
          formats: [oU.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let yU = bU;
      if (gU) {
        const uU = new PU("fxaa", UU);
        uU.sourceTexture = yU, yU = uU.outputTexture, UU.addTask(uU)
      }
      if (eU !== LU || qU !== KU) {
        const uU = new EU("pass", UU);
        uU.sourceTexture = yU, uU.targetTexture = UU.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: eU,
            height: qU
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
        }), yU = uU.outputTexture, UU.addTask(uU)
      }
      const cU = jU.FindMainObjectRenderer(UU);
      let zU = null;
      cU && (zU = cU.camera, cU.camera = uU), oU.getCaps().parallelShaderCompile = void 0, await UU.buildAsync();
      const JU = AU ?? (WU.hasHistoryTextures ? 32 : 1);
      for (let xU = 0; xU < JU; ++xU) UU.execute();
      UU.pausedExecution = !0, oU.getCaps().parallelShaderCompile = hU;
      for (let xU = sU; xU < iU.length; ++xU) UU.tasks[xU].dispose();
      UU.tasks.length = sU, cU && zU && (cU.camera = zU);
      const SU = UU.textureManager.getTextureFromHandle(yU);
      return SU.incrementReferences(), WU.resetBackBufferTextures(), await UU.buildAsync(), UU.pausedExecution = GU, new Promise((UU => {
        oU._readTexturePixels(SU, eU, qU, -1, 0, null, !0, !1, 0, 0).then((async uU => {
          SU.dispose(), vU(eU, qU, uU, dU ? void 0 : uU => UU(uU), tU, pU, !0, void 0, nU), dU && UU(null)
        }))
      }))
    }

    function RU(UU, uU, FU) {
      let tU = 0,
        aU = 0,
        gU = 0,
        pU = 0;
      if ("object" === typeof FU) {
        const nU = FU.precision ? Math.abs(FU.precision) : 1;
        FU.width && FU.height ? (tU = FU.height * nU, aU = FU.width * nU) : FU.width && !FU.height ? (aU = FU.width * nU, tU = Math.round(aU / UU.getAspectRatio(uU))) : FU.height && !FU.width ? (tU = FU.height * nU, aU = Math.round(tU * UU.getAspectRatio(uU))) : (aU = Math.round(UU.getRenderWidth() * nU), tU = Math.round(aU / UU.getAspectRatio(uU))), FU.finalWidth && FU.finalHeight ? (pU = FU.finalHeight, gU = FU.finalWidth) : FU.finalWidth && !FU.finalHeight ? (gU = FU.finalWidth, pU = Math.round(gU / UU.getAspectRatio(uU))) : FU.finalHeight && !FU.finalWidth ? (pU = FU.finalHeight, gU = Math.round(pU * UU.getAspectRatio(uU))) : (gU = aU, pU = tU)
      } else isNaN(FU) || (tU = FU, aU = FU, gU = FU, pU = FU);
      return aU && (aU = Math.floor(aU)), tU && (tU = Math.floor(tU)), gU && (gU = Math.floor(gU)), pU && (pU = Math.floor(pU)), {
        height: 0 | tU,
        width: 0 | aU,
        finalWidth: 0 | gU,
        finalHeight: 0 | pU
      }
    }
    const fU = {
      CreateScreenshot: rU,
      CreateScreenshotAsync: IU,
      CreateScreenshotWithResizeAsync: kU,
      CreateScreenshotUsingRenderTarget: BU,
      CreateScreenshotUsingRenderTargetAsync: MU,
      CreateScreenshotForFrameGraphAsync: XU
    };
    let lU = !1;

    function OU() {
      if (lU) return;
      lU = !0;
      KU.i.CreateScreenshot = rU, KU.i.CreateScreenshotAsync = IU, KU.i.CreateScreenshotUsingRenderTarget = BU, KU.i.CreateScreenshotUsingRenderTargetAsync = MU
    }
    OU()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);