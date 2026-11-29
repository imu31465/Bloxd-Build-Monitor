export const id = 272;
export const ids = [272, 273];
export const modules = {
  42217: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      d: () => hX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38547),
      AX = CX(38664),
      oX = CX(42222),
      iX = CX(42184),
      LX = CX(38593);
    let cX = (() => {
        var XX;
        let RX, CX, iX = oX.b,
          LX = [],
          cX = [],
          dX = [],
          hX = [];
        return XX = class extends iX {
          constructor(XX, RX, CX, aX) {
            super(XX, CX, aX), this.groundColor = (0, fX.k)(this, LX, new AX.b(0, 0, 0)), this.direction = ((0, fX.k)(this, cX), (0, fX.k)(this, dX, void 0)), (0, fX.k)(this, hX), this.direction = RX || nX.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(XX) {
            return this.direction = nX.r.Normalize(XX.subtract(nX.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(XX, RX) {
            const CX = nX.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", CX.x, CX.y, CX.z, 0, RX), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), RX), this
          }
          transferToNodeMaterialEffect(XX, RX) {
            const CX = nX.r.Normalize(this.direction);
            return XX.setFloat3(RX, CX.x, CX.y, CX.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = nX.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return oX.b.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(XX, RX) {
            XX["HEMILIGHT" + RX] = !0
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(iX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.j)()], CX = [(0, aX.G)()], (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "groundColor" in XX,
              get: XX => XX.groundColor,
              set: (XX, RX) => {
                XX.groundColor = RX
              }
            },
            metadata: nX
          }, LX, cX), (0, fX.j)(null, null, CX, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: XX => "direction" in XX,
              get: XX => XX.direction,
              set: (XX, RX) => {
                XX.direction = RX
              }
            },
            metadata: nX
          }, dX, hX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      dX = !1;

    function hX() {
      dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_3", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.HemisphericLight", cX))
    }
  },
  39261: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(39263);
    class aX {
      static GetPlanes(XX) {
        const RX = [];
        for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
        return aX.GetPlanesToRef(XX, RX), RX
      }
      static GetNearPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
      }
      static GetFarPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
      }
      static GetLeftPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
      }
      static GetRightPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[0], RX.normal.y = CX[7] - CX[4], RX.normal.z = CX[11] - CX[8], RX.d = CX[15] - CX[12], RX.normalize()
      }
      static GetTopPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[1], RX.normal.y = CX[7] - CX[5], RX.normal.z = CX[11] - CX[9], RX.d = CX[15] - CX[13], RX.normalize()
      }
      static GetBottomPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[1], RX.normal.y = CX[7] + CX[5], RX.normal.z = CX[11] + CX[9], RX.d = CX[15] + CX[13], RX.normalize()
      }
      static GetPlanesToRef(XX, RX) {
        aX.GetNearPlaneToRef(XX, RX[0]), aX.GetFarPlaneToRef(XX, RX[1]), aX.GetLeftPlaneToRef(XX, RX[2]), aX.GetRightPlaneToRef(XX, RX[3]), aX.GetTopPlaneToRef(XX, RX[4]), aX.GetBottomPlaneToRef(XX, RX[5])
      }
      static IsPointInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; CX++)
          if (RX[CX].dotCoordinate(XX) < 0) return !1;
        return !0
      }
    }
  },
  39263: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38547);
    class aX {
      constructor(XX, RX, CX, aX) {
        this.normal = new fX.r(XX, RX, CX), this.d = aX
      }
      CaX() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let XX = this.normal.getHashCode();
        return XX = 397 * XX ^ this.d, XX
      }
      normalize() {
        const XX = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RX = 0;
        return 0 !== XX && (RX = 1 / XX), this.normal.x *= RX, this.normal.y *= RX, this.normal.z *= RX, this.d *= RX, this
      }
      transform(XX) {
        const RX = aX._TmpMatrix;
        XX.invertToRef(RX);
        const CX = RX.m,
          fX = this.normal.x,
          nX = this.normal.y,
          AX = this.normal.z,
          oX = this.d,
          iX = fX * CX[0] + nX * CX[1] + AX * CX[2] + oX * CX[3],
          LX = fX * CX[4] + nX * CX[5] + AX * CX[6] + oX * CX[7],
          cX = fX * CX[8] + nX * CX[9] + AX * CX[10] + oX * CX[11],
          dX = fX * CX[12] + nX * CX[13] + AX * CX[14] + oX * CX[15];
        return new aX(iX, LX, cX, dX)
      }
      dotCoordinate(XX) {
        return this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z + this.d
      }
      copyFromPoints(XX, RX, CX) {
        const fX = RX.x - XX.x,
          aX = RX.y - XX.y,
          nX = RX.z - XX.z,
          AX = CX.x - XX.x,
          oX = CX.y - XX.y,
          iX = CX.z - XX.z,
          LX = aX * iX - nX * oX,
          cX = nX * AX - fX * iX,
          dX = fX * oX - aX * AX,
          hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
        let PX;
        return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
      }
      isFrontFacingTo(XX, RX) {
        return fX.r.Dot(this.normal, XX) <= RX
      }
      signedDistanceTo(XX) {
        return fX.r.Dot(XX, this.normal) + this.d
      }
      static FromArray(XX) {
        return new aX(XX[0], XX[1], XX[2], XX[3])
      }
      static FromPoints(XX, RX, CX) {
        const fX = new aX(0, 0, 0, 0);
        return fX.copyFromPoints(XX, RX, CX), fX
      }
      static FromPositionAndNormal(XX, RX) {
        const CX = new aX(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(XX, RX, CX)
      }
      static FromPositionAndNormalToRef(XX, RX, CX) {
        return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
      }
      static SignedDistanceToPlaneFromPositionAndNormal(XX, RX, CX) {
        const aX = -(RX.x * XX.x + RX.y * XX.y + RX.z * XX.z);
        return fX.r.Dot(CX, RX) + aX
      }
    }
    aX._TmpMatrix = fX.b.Identity()
  },
  39618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX, fX) {
        this.x = XX, this.y = RX, this.width = CX, this.height = fX
      }
      toGlobal(XX, RX) {
        return new fX(this.x * XX, this.y * RX, this.width * XX, this.height * RX)
      }
      toGlobalToRef(XX, RX, CX) {
        return CX.x = this.x * XX, CX.y = this.y * RX, CX.width = this.width * XX, CX.height = this.height * RX, this
      }
      clone() {
        return new fX(this.x, this.y, this.width, this.height)
      }
    }
  },
  40274: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278);
    const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
      ...XX
    } : null : XX.clone(RX) : null;
    class nX {
      static DeepCopy(XX, RX, CX, nX) {
        let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const oX = function(XX) {
          const RX = [];
          do {
            const CX = Object.getOwnPropertyNames(XX);
            for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
          } while (XX = Object.getPrototypeOf(XX));
          return RX
        }(XX);
        for (const LX of oX) {
          if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
          if (LX.endsWith("Observable")) continue;
          if (CX && -1 !== CX.indexOf(LX)) continue;
          const oX = XX[LX],
            cX = typeof oX;
          if ("function" !== cX) try {
            if ("object" === cX)
              if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
              else if (oX instanceof Array) {
              if (RX[LX] = [], oX.length > 0)
                if ("object" == typeof oX[0])
                  for (let XX = 0; XX < oX.length; XX++) {
                    const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
                  } else RX[LX] = oX.slice(0)
            } else RX[LX] = aX(oX, RX, AX);
            else RX[LX] = oX
          } catch (iX) {
            fX.e.Warn(iX.message)
          }
        }
      }
    }
  },
  39424: (XX, RX, CX) => {
    function fX() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
        const RX = 16 * Math.random() | 0;
        return ("x" === XX ? RX : 3 & RX | 8).toString(16)
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  40278: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      static _CheckLimit(XX, RX) {
        let CX = fX._LogLimitOutputs[XX];
        return CX ? CX.current++ : (CX = {
          limit: RX,
          current: 1
        }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
      }
      static _GenerateLimitMessage(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const CX = fX._LogLimitOutputs[XX];
        if (!CX || !fX.MessageLimitReached) return;
        const aX = this._Levels[RX];
        CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
      }
      static _AddLogEntry(XX) {
        fX._LogCache = XX + fX._LogCache, fX.OnNewCacheEntry && fX.OnNewCacheEntry(XX)
      }
      static _FormatMessage(XX) {
        const RX = XX => XX < 10 ? "0" + XX : "" + XX,
          CX = new Date;
        return "[" + RX(CX.getHours()) + ":" + RX(CX.getMinutes()) + ":" + RX(CX.getSeconds()) + "]: " + XX
      }
      static _LogDisabled(XX, RX) {}
      static _LogEnabled() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const aX = Array.isArray(RX) ? RX[0] : RX;
        if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
        const nX = fX._FormatMessage(aX),
          AX = this._Levels[XX],
          oX = Array.isArray(RX) ? RX.slice(1) : [];
        AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
        const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
        fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
      }
      static get LogCache() {
        return fX._LogCache
      }
      static ClearLogCache() {
        fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
      }
      static set LogLevels(XX) {
        fX.Log = fX._LogDisabled, fX.Warn = fX._LogDisabled, fX.Error = fX._LogDisabled;
        const RX = [fX.MessageLogLevel, fX.WarningLogLevel, fX.ErrorLogLevel];
        for (const CX of RX)
          if ((XX & CX) === CX) {
            const XX = this._Levels[CX];
            fX[XX.name] = fX._LogEnabled.bind(fX, CX)
          }
      }
    }
    fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels = [{}, {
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
    }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
  },
  64774: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CreateScreenshot: () => kX,
      CreateScreenshotAsync: () => mX,
      CreateScreenshotForFrameGraphAsync: () => lX,
      CreateScreenshotUsingRenderTarget: () => KX,
      CreateScreenshotUsingRenderTargetAsync: () => qX,
      CreateScreenshotWithResizeAsync: () => vX,
      RegisterScreenshotTools: () => wX,
      ScreenshotTools: () => DX
    });
    var fX = CX(42447),
      aX = CX(54215),
      nX = CX(54192),
      AX = CX(41994),
      oX = CX(54194),
      iX = CX(38574),
      LX = CX(38547);
    class cX extends oX.e {
      static _GetDefines(XX) {
        if (!XX) return null;
        return XX.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(XX, RX) {
        XX ? (this._webGPUReady = !0, RX.push(Promise.all([CX.e(693).then((() => CX(65026))), CX.e(694).then((() => CX(65033)))]))) : RX.push(Promise.all([CX.e(695).then((() => CX(65035))), CX.e(696).then((() => CX(65037)))]))
      }
      constructor(XX) {
        const RX = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: XX,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || iX.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: cX.VertexUrl,
          fragmentShader: cX.FragmentUrl,
          uniforms: cX.Uniforms
        };
        super({
          ...RX,
          defines: cX._GetDefines(RX.engine)
        }), this.texelSize = new LX.n(0, 0)
      }
      bind() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(XX), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    cX.VertexUrl = "fxaa", cX.FragmentUrl = "fxaa", cX.Uniforms = ["texelSize"];
    class dX extends nX.b {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aX = arguments.length > 3 ? arguments[3] : void 0,
          nX = arguments.length > 4 ? arguments[4] : void 0,
          AX = arguments.length > 5 ? arguments[5] : void 0,
          oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const iX = {
          uniforms: cX.Uniforms,
          size: "number" === typeof RX ? RX : void 0,
          camera: CX,
          samplingMode: aX || fX.e.BILINEAR_SAMPLINGMODE,
          engine: nX,
          reusable: AX,
          textureType: oX,
          ...RX
        };
        super(XX, cX.FragmentUrl, {
          effectWrapper: "number" !== typeof RX && RX.effectWrapper ? void 0 : new cX(XX, nX, iX),
          ...iX
        }), this.onApplyObservable.add((XX => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(XX, RX, CX, fX) {
        return AX.d.Parse((() => new dX(XX.name, XX.options, RX, XX.renderTargetSamplingMode, CX.gG(), XX.reusable)), XX, CX, fX)
      }
    }
    var hX = CX(40278),
      PX = CX(42064),
      GX = CX(54226),
      NX = CX(54209),
      eX = CX(41873);
    const bX = 0;
    class QX {
      constructor(XX, RX, CX) {
        this.name = XX, this._parentTask = RX, this._context = CX, this.disabled = !1
      }
      setInitializeFunc(XX) {
        this._initFunc = XX
      }
      setExecuteFunc(XX) {
        this._executeFunc = XX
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
    class TX extends QX {
      static IsObjectListPass(XX) {
        return void 0 !== XX.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(XX) {
        this._objectList = XX
      }
      constructor(XX, RX, CX, fX) {
        super(XX, RX, CX), this._engine = fX
      }
      _isValid() {
        const XX = super._isValid();
        return XX || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class uX extends QX {
      static IsRenderPass(XX) {
        return void 0 !== XX.setRenderTarget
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
      constructor(XX, RX, CX, fX) {
        super(XX, RX, CX), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = fX
      }
      setRenderTarget(XX) {
        this._renderTarget = XX
      }
      setRenderTargetDepth(XX) {
        this._renderTargetDepth = XX
      }
      addDependencies(XX) {
        if (void 0 !== XX)
          if (Array.isArray(XX))
            for (const RX of XX) this._dependencies.add(RX);
          else this._dependencies.add(XX)
      }
      collectDependencies(XX) {
        const RX = this._dependencies.keys();
        for (let CX = RX.next(); !0 !== CX.done; CX = RX.next()) XX.add(CX.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const CX of this._renderTarget) void 0 !== CX && XX.add(CX);
          else XX.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && XX.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(XX) {
        const RX = this.frameGraphRenderTarget.renderTargetWrapper;
        if (RX)
          for (const CX of XX) RX.setLayerAndFaceIndex(CX.targetIndex, CX.layerIndex, CX.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const XX = super._isValid();
        return XX || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var jX = CX(38580);
    class SX {
      get name() {
        return this._name
      }
      set name(XX) {
        this._name = XX
      }
      get disabled() {
        return this._disabled
      }
      set disabled(XX) {
        this._disabled = XX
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
      constructor(XX, RX) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new jX.d, this.onBeforeTaskExecute = new jX.d, this.onAfterTaskExecute = new jX.d, this.name = XX, this._frameGraph = RX, this._reset()
      }
      _reset() {
        for (const XX of this._passes) XX._dispose();
        for (const XX of this._passesDisabled) XX._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(XX, RX) {
        RX ? this._passesDisabled.push(XX) : this._passes.push(XX)
      }
      _checkTask() {
        let XX, RX = null,
          CX = null;
        for (const oX of this._passes) {
          const fX = oX._isValid();
          if (fX) throw new Error(`Pass "${oX.name}" is not valid. ${fX}`);
          if (uX.IsRenderPass(oX)) {
            const XX = Array.isArray(oX.renderTarget) ? oX.renderTarget : [oX.renderTarget];
            RX = [];
            for (const CX of XX) void 0 !== CX && RX.push(this._frameGraph.textureManager.getTextureFromHandle(CX));
            CX = void 0 !== oX.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(oX.renderTargetDepth) : null
          } else TX.IsObjectListPass(oX) && (XX = oX.objectList)
        }
        let fX, aX = null,
          nX = [],
          AX = null;
        for (const oX of this._passesDisabled) {
          const XX = oX._isValid();
          if (XX) throw new Error(`Pass "${oX.name}" is not valid. ${XX}`);
          if (uX.IsRenderPass(oX)) {
            const XX = Array.isArray(oX.renderTarget) ? oX.renderTarget : [oX.renderTarget];
            aX = [];
            for (const RX of XX) void 0 !== RX && aX.push(this._frameGraph.textureManager.getTextureFromHandle(RX));
            nX = XX, AX = void 0 !== oX.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(oX.renderTargetDepth) : null
          } else TX.IsObjectListPass(oX) && (fX = oX.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(RX, aX)) {
            let XX = !0;
            for (const RX of nX)
              if (void 0 !== RX && !this._frameGraph.textureManager.isHistoryTexture(RX)) {
                XX = !1;
                break
              } if (!XX) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (CX !== AX && null !== AX) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (XX !== fX && null !== fX) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const XX = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const RX of XX) RX._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const XX of this._passes) XX._initialize();
          for (const XX of this._passesDisabled) XX._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(XX, RX) {
        if (null === XX || null === RX) return XX === RX;
        if (XX.length !== RX.length) return !1;
        for (let CX = 0; CX < XX.length; CX++)
          if (XX[CX] !== RX[CX]) return !1;
        return !0
      }
    }
    class zX extends SX {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(XX) {
        this.postProcess.alphaMode = XX
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(XX, RX, CX) {
        super(XX, RX), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = CX, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const fX = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (fX && (fX.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, fX), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), fX) {
          const XX = this._frameGraph.textureManager.getTextureAbsoluteDimensions(fX);
          this._sourceWidth = XX.width, this._sourceHeight = XX.height
        }
        const aX = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = aX.size.width, this._outputHeight = aX.size.height;
        const nX = this._frameGraph.addRenderPass(this.name);
        if (nX.depthReadOnly = this.depthReadOnly, nX.stencilReadOnly = this.stencilReadOnly, nX.addDependencies(this.sourceTexture), nX.setRenderTarget(this.outputTexture), nX.setRenderTargetDepth(this.depthAttachmentTexture), nX.setExecuteFunc((XX => {
            XX.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && XX.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), RX?.(XX), this.viewport && XX.setViewport(this.viewport), XX.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && XX.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), CX?.(XX), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), XX.restoreDefaultFramebuffer(), XX.popDebugGroup()
          })), !XX) {
          const XX = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          XX.depthReadOnly = this.depthReadOnly, XX.stencilReadOnly = this.stencilReadOnly, XX.addDependencies(this.sourceTexture), XX.setRenderTarget(this.outputTexture), XX.setRenderTargetDepth(this.depthAttachmentTexture), XX.setExecuteFunc((XX => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && XX.setViewport(this.viewport), XX.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return nX
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class WX extends zX {
      constructor(XX, RX, CX) {
        super(XX, RX, CX || new cX(XX, RX.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = super.record(XX, RX, CX);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, fX
      }
    }
    var ZX = CX(54223);
    class JX extends zX {
      constructor(XX, RX, CX) {
        super(XX, RX, CX || new ZX.i(XX, RX.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var pX = CX(42062),
      BX = CX(42147),
      VX = CX(42108),
      MX = CX(42217),
      UX = CX(38664);
    class FX {
      getRenderCamera(XX) {
        if (this._renderCamera) return this._renderCamera;
        {
          let RX;
          return RX = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, XX && RX && RX.isRigCamera ? RX.rigParent : RX
        }
      }
      setRenderCamera(XX) {
        this._renderCamera = XX
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new MX.c("shared gizmo light", new LX.r(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = UX.b.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == FX._DefaultUtilityLayer ? FX._CreateDefaultUtilityLayerFromScene(iX.b.LastCreatedScene) : FX._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(XX) {
        return FX._DefaultUtilityLayer = new FX(XX), FX._DefaultUtilityLayer.originalScene.vx.addOnce((() => {
          FX._DefaultUtilityLayer = null
        })), FX._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == FX._DefaultKeepDepthUtilityLayer ? FX._CreateDefaultKeepUtilityLayerFromScene(iX.b.LastCreatedScene) : FX._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(XX) {
        return FX._DefaultKeepDepthUtilityLayer = new FX(XX), FX._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, FX._DefaultKeepDepthUtilityLayer.originalScene.vx.addOnce((() => {
          FX._DefaultKeepDepthUtilityLayer = null
        })), FX._DefaultKeepDepthUtilityLayer
      }
      constructor(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = XX, this.handleEvents = RX, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new jX.d, this.utilityLayerScene = new pX.g(XX.gG(), {
          virtual: !0,
          useFloatingOrigin: XX.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = XX.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), RX && (this._originalPointerObserver = XX.onPrePointerObservable.add((RX => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && RX.type !== BX.e.POINTERMOVE && RX.type !== BX.e.POINTERUP && RX.type !== BX.e.POINTERDOWN && RX.type !== BX.e.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = XX.pointerX, this.utilityLayerScene.pointerY = XX.pointerY;
          const CX = RX.event;
          if (XX.isPointerCaptured(CX.pointerId)) return void(this._pointerCaptures[CX.pointerId] = !1);
          const fX = CX => {
              let fX;
              if (RX.nearInteractionPickingInfo) fX = RX.nearInteractionPickingInfo.pickedMesh.Bx() == CX ? RX.nearInteractionPickingInfo : new VX.e;
              else if (CX !== this.utilityLayerScene && RX.originalPickingInfo) fX = RX.originalPickingInfo;
              else {
                let aX = null;
                this._renderCamera && (aX = CX._activeCamera, CX._activeCamera = this._renderCamera, RX.ray = null), fX = RX.ray ? CX.pickWithRay(RX.ray) : CX.UP(XX.pointerX, XX.pointerY), aX && (CX._activeCamera = aX)
              }
              return fX
            },
            aX = fX(this.utilityLayerScene);
          if (!RX.ray && aX && (RX.ray = aX.ray), RX.originalPickingInfo?.aimTransform && aX && (aX.aimTransform = RX.originalPickingInfo.aimTransform, aX.gripTransform = RX.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(RX), this.onlyCheckPointerDownEvents && RX.type != BX.e.POINTERDOWN) return RX.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new BX.h(RX.type, RX.event, aX), RX.type), void(RX.type === BX.e.POINTERUP && this._pointerCaptures[CX.pointerId] && (this._pointerCaptures[CX.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) aX && aX.hit && (RX.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new BX.h(RX.type, RX.event, aX), RX.type), RX.skipOnPointerObservable = !0);
          else {
            const CX = fX(XX),
              nX = RX.event;
            CX && aX && (0 === aX.distance && CX.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(CX.pickedMesh) ? (this._notifyObservers(RX, CX, nX), RX.skipOnPointerObservable = !0) : RX.type === BX.e.POINTERDOWN ? (this._pointerCaptures[nX.pointerId] = !0, this._notifyObservers(RX, CX, nX)) : RX.type !== BX.e.POINTERMOVE && RX.type !== BX.e.POINTERUP || (this._lastPointerEvents[nX.pointerId] && (this.onPointerOutObservable.notifyObservers(nX.pointerId), delete this._lastPointerEvents[nX.pointerId]), this._notifyObservers(RX, CX, nX)) : !this._pointerCaptures[nX.pointerId] && (aX.distance < CX.distance || 0 === CX.distance) ? (this._notifyObservers(RX, aX, nX), RX.skipOnPointerObservable || (RX.skipOnPointerObservable = aX.distance > 0)) : !this._pointerCaptures[nX.pointerId] && aX.distance >= CX.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(CX.pickedMesh) ? (this._notifyObservers(RX, CX, nX), RX.skipOnPointerObservable = !0) : (RX.type !== BX.e.POINTERMOVE && RX.type !== BX.e.POINTERUP || this._lastPointerEvents[nX.pointerId] && (this.onPointerOutObservable.notifyObservers(nX.pointerId), delete this._lastPointerEvents[nX.pointerId]), this._notifyObservers(RX, aX, nX))), RX.type === BX.e.POINTERUP && this._pointerCaptures[nX.pointerId] && (this._pointerCaptures[nX.pointerId] = !1))
          }
        })), this._originalPointerObserver && XX.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, CX || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((XX => {
          this.shouldRender && XX == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.vx.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(XX, RX, CX) {
        XX.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new BX.h(XX.type, XX.event, RX), XX.type), this._lastPointerEvents[CX.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const XX = this.utilityLayerScene.activeCamera.Bx(),
            RX = this.utilityLayerScene.activeCamera;
          RX._scene = this.utilityLayerScene, RX.leftCamera && (RX.leftCamera._scene = this.utilityLayerScene), RX.rightCamera && (RX.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), RX._scene = XX, RX.leftCamera && (RX.leftCamera._scene = XX), RX.rightCamera && (RX.rightCamera._scene = XX)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.vx.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    FX._DefaultUtilityLayer = null, FX._DefaultKeepDepthUtilityLayer = null;
    const xX = {
      FindMainCamera: function(XX) {
        return XX.findMainCamera()
      },
      FindMainObjectRenderer: function(XX) {
        return XX.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = XX.fe,
          fX = new FX(CX, RX, !0);
        fX.utilityLayerScene.activeCamera = CX.activeCamera;
        let aX = xX.FindMainCamera(CX.frameGraph);
        !aX && CX.cameras.length > 0 && (aX = CX.cameras[0]), aX && (fX.setRenderCamera(aX), fX.utilityLayerScene.activeCamera = aX);
        const nX = CX.onAfterRenderObservable.add((() => {
          fX.render()
        }));
        return fX.utilityLayerScene.vx.addOnce((() => {
          CX.onAfterRenderObservable.remove(nX)
        })), fX
      }
    };
    let yX = null;

    function kX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AX = arguments.length > 6 ? arguments[6] : void 0,
        oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: LX,
        width: cX
      } = YX(XX, RX, CX);
      if (!LX || !cX) return void hX.e.Error("Invalid 'size' parameter !");
      const dX = RX.Bx();
      let GX = dX.activeCamera !== RX;
      if (dX.frameGraph) {
        const XX = xX.FindMainObjectRenderer(dX.frameGraph);
        XX && (GX = XX.camera !== RX)
      }
      GX ? KX(XX, RX, CX, (XX => {
        if (nX) {
          const RX = new Blob([XX]);
          PX.h.DownloadBlob(RX), fX && fX("")
        } else fX && fX(XX)
      }), aX, 1, XX.getCreationOptions().antialias, void 0, void 0, void 0, void 0, AX) : XX.onEndFrameObservable.addOnce((() => {
        yX || (yX = document.createElement("canvas")), yX.width = cX, yX.height = LX;
        const RX = yX.getContext("2d"),
          CX = XX.getRenderingCanvas();
        if (!RX || !CX) return void hX.e.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const GX = CX.width,
          NX = CX.height,
          eX = yX.width,
          bX = yX.height,
          QX = eX / GX,
          TX = bX / NX,
          uX = oX ? Math.max(QX, TX) : Math.min(QX, TX),
          jX = GX * uX,
          SX = NX * uX,
          zX = (eX - jX) / 2,
          WX = (bX - SX) / 2;
        RX.save(), RX.fillStyle = iX ? dX.clearColor.toHexString() : "rgba(0, 0, 0, 0)", RX.fillRect(0, 0, cX, LX), RX.restore(), RX.drawImage(CX, 0, 0, GX, NX, zX, WX, jX, SX), nX ? (PX.h.EncodeScreenshotCanvasData(yX, void 0, aX, void 0, AX), fX && fX("")) : PX.h.EncodeScreenshotCanvasData(yX, fX, aX, void 0, AX)
      }))
    }
    async function mX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aX = arguments.length > 4 ? arguments[4] : void 0,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((iX, LX) => {
        kX(XX, RX, CX, (XX => {
          "undefined" !== typeof XX ? iX(XX) : LX(new Error("Data is undefined"))
        }), fX, oX, aX, nX, AX)
      }))
    }
    async function vX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        nX = arguments.length > 5 ? arguments[5] : void 0,
        AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((oX => {
        kX(XX, RX, {
          width: CX,
          height: fX
        }, (() => {
          oX()
        }), aX, !0, nX, AX)
      }))
    }

    function KX(XX, RX, nX, AX) {
      let oX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        iX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        LX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        cX = arguments.length > 7 ? arguments[7] : void 0,
        PX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        bX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        QX = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        TX = arguments.length > 11 ? arguments[11] : void 0,
        uX = arguments.length > 12 ? arguments[12] : void 0,
        jX = arguments.length > 13 ? arguments[13] : void 0,
        SX = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        zX = arguments.length > 15 ? arguments[15] : void 0;
      const WX = RX.Bx();
      if (WX.frameGraph) return void lX(WX.frameGraph, RX, nX, oX, iX, LX, cX, TX, jX, !AX).then((XX => {
        AX && AX(XX)
      }));
      const {
        height: ZX,
        width: JX,
        finalWidth: pX,
        finalHeight: BX
      } = YX(XX, RX, nX), VX = {
        width: JX,
        height: ZX
      };
      if (!ZX || !JX) return void hX.e.Error("Invalid 'size' parameter !");
      XX.skipFrameRender = !0;
      const MX = XX.getRenderWidth,
        UX = XX.getRenderHeight;
      XX.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && XX._currentRenderTarget ? XX._currentRenderTarget.width : JX
      }, XX.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && XX._currentRenderTarget ? XX._currentRenderTarget.height : ZX
      }, XX.onResizeObservable.hasObservers() && XX.onResizeObservable.notifyObservers(XX);
      const FX = new aX.c("screenShot", VX, WX, !1, !1, 0, !1, fX.e.BILINEAR_SAMPLINGMODE, void 0, bX, void 0, void 0, void 0, iX);
      FX.renderList = WX.meshes.slice(), FX.samples = iX, FX.renderSprites = PX, FX.activeCamera = RX, FX.forceLayerMaskCheck = QX, uX?.(FX);
      const xX = jX || GX.DumpData,
        yX = () => {
          WX.incrementRenderId(), WX.resetCachedMaterial(), (0, eX.f)((() => FX.isReadyForRendering() && RX.isReady(!0)), (() => {
            XX.onEndFrameObservable.addOnce((() => {
              pX === JX && BX === ZX ? FX.readPixels(void 0, void 0, void 0, !1).then((XX => {
                xX(JX, ZX, XX, AX, oX, cX, !0, void 0, TX), FX.dispose()
              })) : (XX.isWebGPU ? CX.e(689).then((() => CX(64961))) : CX.e(690).then((() => CX(64969)))).then((async () => await (0, NX.e)("pass", FX.getInternalTexture(), WX, void 0, void 0, void 0, pX, BX).then((RX => {
                XX._readTexturePixels(RX, pX, BX, -1, 0, null, !0, !1, 0, 0).then((XX => {
                  xX(pX, BX, XX, AX, oX, cX, !0, void 0, TX), RX.dispose()
                }))
              }))))
            })), WX.incrementRenderId(), WX.resetCachedMaterial();
            const fX = WX.activeCamera,
              aX = WX.activeCameras,
              nX = RX.outputRenderTarget,
              iX = WX.spritesEnabled;
            WX.activeCamera = RX, WX.activeCameras = null, RX.outputRenderTarget = FX, WX.spritesEnabled = PX;
            const LX = WX.meshes;
            WX.meshes = FX.renderList || WX.meshes;
            try {
              WX.render()
            } finally {
              WX.activeCamera = fX, WX.activeCameras = aX, RX.outputRenderTarget = nX, WX.spritesEnabled = iX, WX.meshes = LX, XX.getRenderWidth = MX, XX.getRenderHeight = UX, XX.onResizeObservable.hasObservers() && XX.onResizeObservable.notifyObservers(XX), RX.getProjectionMatrix(!0), XX.skipFrameRender = !1
            }
          }), (() => {
            XX.skipFrameRender = !1, XX.getRenderWidth = MX, XX.getRenderHeight = UX, zX?.()
          }), void 0, SX)
        };
      if (LX) {
        const XX = new dX("antialiasing", 1, WX.activeCamera);
        FX.addPostProcess(XX), XX.autoClear = !0, XX.onEffectCreatedObservable.addOnce((XX => {
          XX.isReady() ? yX() : XX.onCompiled = () => {
            yX()
          }
        }))
      } else yX()
    }
    async function qX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AX = arguments.length > 6 ? arguments[6] : void 0,
        oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        LX = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        cX = arguments.length > 10 ? arguments[10] : void 0,
        dX = arguments.length > 11 ? arguments[11] : void 0,
        hX = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((PX, GX) => {
        KX(XX, RX, CX, (XX => {
          "undefined" !== typeof XX ? PX(XX) : GX(new Error("Data is undefined"))
        }), fX, aX, nX, AX, oX, iX, LX, cX, dX, hX)
      }))
    }
    async function lX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AX = arguments.length > 6 ? arguments[6] : void 0,
        oX = arguments.length > 7 ? arguments[7] : void 0,
        iX = arguments.length > 8 ? arguments[8] : void 0,
        LX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        cX = arguments.length > 10 ? arguments[10] : void 0;
      const dX = XX.engine,
        hX = XX.textureManager,
        {
          height: PX,
          width: NX,
          finalWidth: eX,
          finalHeight: QX
        } = YX(dX, RX, CX),
        TX = {
          width: NX,
          height: PX
        },
        uX = iX || GX.DumpData,
        jX = XX.tasks,
        SX = jX.length,
        zX = XX.pausedExecution,
        ZX = dX.getCaps().parallelShaderCompile;
      hX.setBackBufferTextures(0, 0, {
        size: TX,
        options: {
          createMipMaps: !1,
          samples: aX,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: TX,
        options: {
          createMipMaps: !1,
          samples: aX,
          types: [0],
          formats: [dX.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let pX = bX;
      if (nX) {
        const RX = new WX("fxaa", XX);
        RX.sourceTexture = pX, pX = RX.outputTexture, XX.addTask(RX)
      }
      if (eX !== NX || QX !== PX) {
        const RX = new JX("pass", XX);
        RX.sourceTexture = pX, RX.targetTexture = XX.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: eX,
            height: QX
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
        }), pX = RX.outputTexture, XX.addTask(RX)
      }
      const BX = xX.FindMainObjectRenderer(XX);
      let VX = null;
      BX && (VX = BX.camera, BX.camera = RX), dX.getCaps().parallelShaderCompile = void 0, await XX.buildAsync();
      const MX = cX ?? (hX.hasHistoryTextures ? 32 : 1);
      for (let GX = 0; GX < MX; ++GX) XX.execute();
      XX.pausedExecution = !0, dX.getCaps().parallelShaderCompile = ZX;
      for (let GX = SX; GX < jX.length; ++GX) XX.tasks[GX].dispose();
      XX.tasks.length = SX, BX && VX && (BX.camera = VX);
      const UX = XX.textureManager.getTextureFromHandle(pX);
      return UX.incrementReferences(), hX.resetBackBufferTextures(), await XX.buildAsync(), XX.pausedExecution = zX, new Promise((XX => {
        dX._readTexturePixels(UX, eX, QX, -1, 0, null, !0, !1, 0, 0).then((async RX => {
          UX.dispose(), uX(eX, QX, RX, LX ? void 0 : RX => XX(RX), fX, AX, !0, void 0, oX), LX && XX(null)
        }))
      }))
    }

    function YX(XX, RX, CX) {
      let fX = 0,
        aX = 0,
        nX = 0,
        AX = 0;
      if ("object" === typeof CX) {
        const oX = CX.precision ? Math.abs(CX.precision) : 1;
        CX.width && CX.height ? (fX = CX.height * oX, aX = CX.width * oX) : CX.width && !CX.height ? (aX = CX.width * oX, fX = Math.round(aX / XX.getAspectRatio(RX))) : CX.height && !CX.width ? (fX = CX.height * oX, aX = Math.round(fX * XX.getAspectRatio(RX))) : (aX = Math.round(XX.getRenderWidth() * oX), fX = Math.round(aX / XX.getAspectRatio(RX))), CX.finalWidth && CX.finalHeight ? (AX = CX.finalHeight, nX = CX.finalWidth) : CX.finalWidth && !CX.finalHeight ? (nX = CX.finalWidth, AX = Math.round(nX / XX.getAspectRatio(RX))) : CX.finalHeight && !CX.finalWidth ? (AX = CX.finalHeight, nX = Math.round(AX * XX.getAspectRatio(RX))) : (nX = aX, AX = fX)
      } else isNaN(CX) || (fX = CX, aX = CX, nX = CX, AX = CX);
      return aX && (aX = Math.floor(aX)), fX && (fX = Math.floor(fX)), nX && (nX = Math.floor(nX)), AX && (AX = Math.floor(AX)), {
        height: 0 | fX,
        width: 0 | aX,
        finalWidth: 0 | nX,
        finalHeight: 0 | AX
      }
    }
    const DX = {
      CreateScreenshot: kX,
      CreateScreenshotAsync: mX,
      CreateScreenshotWithResizeAsync: vX,
      CreateScreenshotUsingRenderTarget: KX,
      CreateScreenshotUsingRenderTargetAsync: qX,
      CreateScreenshotForFrameGraphAsync: lX
    };
    let IX = !1;

    function wX() {
      if (IX) return;
      IX = !0;
      PX.h.CreateScreenshot = kX, PX.h.CreateScreenshotAsync = mX, PX.h.CreateScreenshotUsingRenderTarget = KX, PX.h.CreateScreenshotUsingRenderTargetAsync = qX
    }
    wX()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);