export const id = 310;
export const ids = [310, 311];
export const modules = {
  45025: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      c: () => dN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(41365),
      KN = eN(45031),
      HN = eN(44993),
      FN = eN(41304);
    let fN = (() => {
        var NN;
        let nN, eN, HN = KN.e,
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        return NN = class extends HN {
          constructor(NN, nN, eN, ON) {
            super(NN, eN, ON), this.groundColor = (0, tN.m)(this, FN, new uN.d(0, 0, 0)), this.direction = ((0, tN.m)(this, fN), (0, tN.m)(this, rN, void 0)), (0, tN.m)(this, dN), this.direction = nN || VN.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(NN) {
            return this.direction = VN.q.Normalize(NN.subtract(VN.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(NN, nN) {
            const eN = VN.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", eN.x, eN.y, eN.z, 0, nN), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), nN), this
          }
          transferToNodeMaterialEffect(NN, nN) {
            const eN = VN.q.Normalize(this.direction);
            return NN.setFloat3(nN, eN.x, eN.y, eN.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = VN.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return KN.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(NN, nN) {
            NN["HEMILIGHT" + nN] = !0
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(HN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.h)()], eN = [(0, ON.w)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "groundColor" in NN,
              get: NN => NN.groundColor,
              set: (NN, nN) => {
                NN.groundColor = nN
              }
            },
            metadata: VN
          }, FN, fN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: NN => "direction" in NN,
              get: NN => NN.direction,
              set: (NN, nN) => {
                NN.direction = nN
              }
            },
            metadata: VN
          }, rN, dN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      rN = !1;

    function dN() {
      rN || (rN = !0, HN.e.AddNodeConstructor("Light_Type_3", ((NN, nN) => () => new fN(NN, VN.q.Zero(), nN))), (0, FN.e)("BABYLON.HemisphericLight", fN))
    }
  },
  41956: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41965);
    class ON {
      static GetPlanes(NN) {
        const nN = [];
        for (let eN = 0; eN < 6; eN++) nN.push(new tN.e(0, 0, 0, 0));
        return ON.GetPlanesToRef(NN, nN), nN
      }
      static GetNearPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[2], nN.normal.y = eN[7] + eN[6], nN.normal.z = eN[11] + eN[10], nN.d = eN[15] + eN[14], nN.normalize()
      }
      static GetFarPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[2], nN.normal.y = eN[7] - eN[6], nN.normal.z = eN[11] - eN[10], nN.d = eN[15] - eN[14], nN.normalize()
      }
      static GetLeftPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[0], nN.normal.y = eN[7] + eN[4], nN.normal.z = eN[11] + eN[8], nN.d = eN[15] + eN[12], nN.normalize()
      }
      static GetRightPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[0], nN.normal.y = eN[7] - eN[4], nN.normal.z = eN[11] - eN[8], nN.d = eN[15] - eN[12], nN.normalize()
      }
      static GetTopPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[1], nN.normal.y = eN[7] - eN[5], nN.normal.z = eN[11] - eN[9], nN.d = eN[15] - eN[13], nN.normalize()
      }
      static GetBottomPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[1], nN.normal.y = eN[7] + eN[5], nN.normal.z = eN[11] + eN[9], nN.d = eN[15] + eN[13], nN.normalize()
      }
      static GetPlanesToRef(NN, nN) {
        ON.GetNearPlaneToRef(NN, nN[0]), ON.GetFarPlaneToRef(NN, nN[1]), ON.GetLeftPlaneToRef(NN, nN[2]), ON.GetRightPlaneToRef(NN, nN[3]), ON.GetTopPlaneToRef(NN, nN[4]), ON.GetBottomPlaneToRef(NN, nN[5])
      }
      static IsPointInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; eN++)
          if (nN[eN].dotCoordinate(NN) < 0) return !1;
        return !0
      }
    }
  },
  41965: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41256);
    class ON {
      constructor(NN, nN, eN, ON) {
        this.normal = new tN.q(NN, nN, eN), this.d = ON
      }
      muN() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ON(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let NN = this.normal.getHashCode();
        return NN = 397 * NN ^ this.d, NN
      }
      normalize() {
        const NN = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let nN = 0;
        return 0 !== NN && (nN = 1 / NN), this.normal.x *= nN, this.normal.y *= nN, this.normal.z *= nN, this.d *= nN, this
      }
      transform(NN) {
        const nN = ON._TmpMatrix;
        NN.invertToRef(nN);
        const eN = nN.m,
          tN = this.normal.x,
          VN = this.normal.y,
          uN = this.normal.z,
          KN = this.d,
          HN = tN * eN[0] + VN * eN[1] + uN * eN[2] + KN * eN[3],
          FN = tN * eN[4] + VN * eN[5] + uN * eN[6] + KN * eN[7],
          fN = tN * eN[8] + VN * eN[9] + uN * eN[10] + KN * eN[11],
          rN = tN * eN[12] + VN * eN[13] + uN * eN[14] + KN * eN[15];
        return new ON(HN, FN, fN, rN)
      }
      dotCoordinate(NN) {
        return this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z + this.d
      }
      copyFromPoints(NN, nN, eN) {
        const tN = nN.x - NN.x,
          ON = nN.y - NN.y,
          VN = nN.z - NN.z,
          uN = eN.x - NN.x,
          KN = eN.y - NN.y,
          HN = eN.z - NN.z,
          FN = ON * HN - VN * KN,
          fN = VN * uN - tN * HN,
          rN = tN * KN - ON * uN,
          dN = Math.sqrt(FN * FN + fN * fN + rN * rN);
        let LN;
        return LN = 0 !== dN ? 1 / dN : 0, this.normal.x = FN * LN, this.normal.y = fN * LN, this.normal.z = rN * LN, this.d = -(this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z), this
      }
      isFrontFacingTo(NN, nN) {
        return tN.q.Dot(this.normal, NN) <= nN
      }
      signedDistanceTo(NN) {
        return tN.q.Dot(NN, this.normal) + this.d
      }
      static FromArray(NN) {
        return new ON(NN[0], NN[1], NN[2], NN[3])
      }
      static FromPoints(NN, nN, eN) {
        const tN = new ON(0, 0, 0, 0);
        return tN.copyFromPoints(NN, nN, eN), tN
      }
      static FromPositionAndNormal(NN, nN) {
        const eN = new ON(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(NN, nN, eN)
      }
      static FromPositionAndNormalToRef(NN, nN, eN) {
        return eN.normal.bS(nN), eN.normal.normalize(), eN.d = -NN.dot(eN.normal), eN
      }
      static SignedDistanceToPlaneFromPositionAndNormal(NN, nN, eN) {
        const ON = -(nN.x * NN.x + nN.y * NN.y + nN.z * NN.z);
        return tN.q.Dot(eN, nN) + ON
      }
    }
    ON._TmpMatrix = tN.d.Identity()
  },
  42293: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN, eN, tN) {
        this.x = NN, this.y = nN, this.width = eN, this.height = tN
      }
      toGlobal(NN, nN) {
        return new tN(this.x * NN, this.y * nN, this.width * NN, this.height * nN)
      }
      toGlobalToRef(NN, nN, eN) {
        return eN.x = this.x * NN, eN.y = this.y * nN, eN.width = this.width * NN, eN.height = this.height * nN, this
      }
      clone() {
        return new tN(this.x, this.y, this.width, this.height)
      }
    }
  },
  42986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(42991);
    const ON = (NN, nN, eN) => NN ? NN.getClassName && "Mesh" === NN.getClassName() ? null : !NN.getClassName || "SubMesh" !== NN.getClassName() && "PhysicsBody" !== NN.getClassName() ? NN.clone ? NN.clone() : Array.isArray(NN) ? NN.slice() : eN && "object" === typeof NN ? {
      ...NN
    } : null : NN.clone(nN) : null;
    class VN {
      static DeepCopy(NN, nN, eN, VN) {
        let uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KN = function(NN) {
          const nN = [];
          do {
            const eN = Object.getOwnPropertyNames(NN);
            for (const NN of eN) - 1 === nN.indexOf(NN) && nN.push(NN)
          } while (NN = Object.getPrototypeOf(NN));
          return nN
        }(NN);
        for (const FN of KN) {
          if ("_" === FN[0] && (!VN || -1 === VN.indexOf(FN))) continue;
          if (FN.endsWith("Observable")) continue;
          if (eN && -1 !== eN.indexOf(FN)) continue;
          const KN = NN[FN],
            fN = typeof KN;
          if ("function" !== fN) try {
            if ("object" === fN)
              if (KN instanceof Uint8Array) nN[FN] = Uint8Array.from(KN);
              else if (KN instanceof Array) {
              if (nN[FN] = [], KN.length > 0)
                if ("object" == typeof KN[0])
                  for (let NN = 0; NN < KN.length; NN++) {
                    const eN = ON(KN[NN], nN, uN); - 1 === nN[FN].indexOf(eN) && nN[FN].push(eN)
                  } else nN[FN] = KN.slice(0)
            } else nN[FN] = ON(KN, nN, uN);
            else nN[FN] = KN
          } catch (HN) {
            tN.c.Warn(HN.message)
          }
        }
      }
    }
  },
  42121: (NN, nN, eN) => {
    function tN() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (NN => {
        const nN = 16 * Math.random() | 0;
        return ("x" === NN ? nN : 3 & nN | 8).toString(16)
      }))
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  42991: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static _CheckLimit(NN, nN) {
        let eN = tN._LogLimitOutputs[NN];
        return eN ? eN.current++ : (eN = {
          limit: nN,
          current: 1
        }, tN._LogLimitOutputs[NN] = eN), eN.current <= eN.limit
      }
      static _GenerateLimitMessage(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = tN._LogLimitOutputs[NN];
        if (!eN || !tN.MessageLimitReached) return;
        const ON = this._Levels[nN];
        eN.current === eN.limit && tN[ON.name](tN.MessageLimitReached.replace(/%LIMIT%/g, "" + eN.limit).replace(/%TYPE%/g, ON.name ?? ""))
      }
      static _AddLogEntry(NN) {
        tN._LogCache = NN + tN._LogCache, tN.OnNewCacheEntry && tN.OnNewCacheEntry(NN)
      }
      static _FormatMessage(NN) {
        const nN = NN => NN < 10 ? "0" + NN : "" + NN,
          eN = new Date;
        return "[" + nN(eN.getHours()) + ":" + nN(eN.getMinutes()) + ":" + nN(eN.getSeconds()) + "]: " + NN
      }
      static _LogDisabled(NN, nN) {}
      static _LogEnabled() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const ON = Array.isArray(nN) ? nN[0] : nN;
        if (void 0 !== eN && !tN._CheckLimit(ON, eN)) return;
        const VN = tN._FormatMessage(ON),
          uN = this._Levels[NN],
          KN = Array.isArray(nN) ? nN.slice(1) : [];
        uN.logFunc && uN.logFunc("BJS - " + VN, ...KN);
        const HN = `<div style='color:${uN.color}'>${VN}</div><br>`;
        tN._AddLogEntry(HN), tN._GenerateLimitMessage(ON, NN)
      }
      static get LogCache() {
        return tN._LogCache
      }
      static ClearLogCache() {
        tN._LogCache = "", tN._LogLimitOutputs = {}, tN.errorsCount = 0
      }
      static set LogLevels(NN) {
        tN.Log = tN._LogDisabled, tN.Warn = tN._LogDisabled, tN.Error = tN._LogDisabled;
        const nN = [tN.MessageLogLevel, tN.WarningLogLevel, tN.ErrorLogLevel];
        for (const eN of nN)
          if ((NN & eN) === eN) {
            const NN = this._Levels[eN];
            tN[NN.name] = tN._LogEnabled.bind(tN, eN)
          }
      }
    }
    tN.NoneLogLevel = 0, tN.MessageLogLevel = 1, tN.WarningLogLevel = 2, tN.ErrorLogLevel = 4, tN.AllLogLevel = 7, tN.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tN._LogCache = "", tN._LogLimitOutputs = {}, tN._Levels = [{}, {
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
    }], tN.errorsCount = 0, tN.Log = tN._LogEnabled.bind(tN, tN.MessageLogLevel), tN.Warn = tN._LogEnabled.bind(tN, tN.WarningLogLevel), tN.Error = tN._LogEnabled.bind(tN, tN.ErrorLogLevel)
  },
  68497: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CreateScreenshot: () => pN,
      CreateScreenshotAsync: () => vN,
      CreateScreenshotForFrameGraphAsync: () => UN,
      CreateScreenshotUsingRenderTarget: () => SN,
      CreateScreenshotUsingRenderTargetAsync: () => kN,
      CreateScreenshotWithResizeAsync: () => IN,
      RegisterScreenshotTools: () => aN,
      ScreenshotTools: () => lN
    });
    var tN = eN(45237),
      ON = eN(58050),
      VN = eN(58031),
      uN = eN(44795),
      KN = eN(58033),
      HN = eN(41274),
      FN = eN(41256);
    class fN extends KN.f {
      static _GetDefines(NN) {
        if (!NN) return null;
        return NN.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(NN, nN) {
        NN ? (this._webGPUReady = !0, nN.push(Promise.all([eN.e(741).then((() => eN(68762))), eN.e(742).then((() => eN(68764)))]))) : nN.push(Promise.all([eN.e(743).then((() => eN(68772))), eN.e(744).then((() => eN(68779)))]))
      }
      constructor(NN) {
        const nN = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: NN,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || HN.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: fN.VertexUrl,
          fragmentShader: fN.FragmentUrl,
          uniforms: fN.Uniforms
        };
        super({
          ...nN,
          defines: fN._GetDefines(nN.engine)
        }), this.texelSize = new FN.p(0, 0)
      }
      bind() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(NN), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    fN.VertexUrl = "fxaa", fN.FragmentUrl = "fxaa", fN.Uniforms = ["texelSize"];
    class rN extends VN.d {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ON = arguments.length > 3 ? arguments[3] : void 0,
          VN = arguments.length > 4 ? arguments[4] : void 0,
          uN = arguments.length > 5 ? arguments[5] : void 0,
          KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const HN = {
          uniforms: fN.Uniforms,
          size: "number" === typeof nN ? nN : void 0,
          camera: eN,
          samplingMode: ON || tN.d.BILINEAR_SAMPLINGMODE,
          engine: VN,
          reusable: uN,
          textureType: KN,
          ...nN
        };
        super(NN, fN.FragmentUrl, {
          effectWrapper: "number" !== typeof nN && nN.effectWrapper ? void 0 : new fN(NN, VN, HN),
          ...HN
        }), this.onApplyObservable.add((NN => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(NN, nN, eN, tN) {
        return uN.b.Parse((() => new rN(NN.name, NN.options, nN, NN.renderTargetSamplingMode, eN.zB(), NN.reusable)), NN, eN, tN)
      }
    }
    var dN = eN(42991),
      LN = eN(44874),
      BN = eN(58061),
      jN = eN(58041),
      TN = eN(44668);
    const hN = 0;
    class RN {
      constructor(NN, nN, eN) {
        this.name = NN, this._parentTask = nN, this._context = eN, this.disabled = !1
      }
      setInitializeFunc(NN) {
        this._initFunc = NN
      }
      setExecuteFunc(NN) {
        this._executeFunc = NN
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
    class XN extends RN {
      static IsObjectListPass(NN) {
        return void 0 !== NN.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(NN) {
        this._objectList = NN
      }
      constructor(NN, nN, eN, tN) {
        super(NN, nN, eN), this._engine = tN
      }
      _isValid() {
        const NN = super._isValid();
        return NN || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class YN extends RN {
      static IsRenderPass(NN) {
        return void 0 !== NN.setRenderTarget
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
      constructor(NN, nN, eN, tN) {
        super(NN, nN, eN), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = tN
      }
      setRenderTarget(NN) {
        this._renderTarget = NN
      }
      setRenderTargetDepth(NN) {
        this._renderTargetDepth = NN
      }
      addDependencies(NN) {
        if (void 0 !== NN)
          if (Array.isArray(NN))
            for (const nN of NN) this._dependencies.add(nN);
          else this._dependencies.add(NN)
      }
      collectDependencies(NN) {
        const nN = this._dependencies.keys();
        for (let eN = nN.next(); !0 !== eN.done; eN = nN.next()) NN.add(eN.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const eN of this._renderTarget) void 0 !== eN && NN.add(eN);
          else NN.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && NN.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(NN) {
        const nN = this.frameGraphRenderTarget.renderTargetWrapper;
        if (nN)
          for (const eN of NN) nN.setLayerAndFaceIndex(eN.targetIndex, eN.layerIndex, eN.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const NN = super._isValid();
        return NN || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var gN = eN(41280);
    class JN {
      get name() {
        return this._name
      }
      set name(NN) {
        this._name = NN
      }
      get disabled() {
        return this._disabled
      }
      set disabled(NN) {
        this._disabled = NN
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
      constructor(NN, nN) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new gN.c, this.onBeforeTaskExecute = new gN.c, this.onAfterTaskExecute = new gN.c, this.name = NN, this._frameGraph = nN, this._reset()
      }
      _reset() {
        for (const NN of this._passes) NN._dispose();
        for (const NN of this._passesDisabled) NN._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(NN, nN) {
        nN ? this._passesDisabled.push(NN) : this._passes.push(NN)
      }
      _checkTask() {
        let NN, nN = null,
          eN = null;
        for (const KN of this._passes) {
          const tN = KN._isValid();
          if (tN) throw new Error(`Pass "${KN.name}" is not valid. ${tN}`);
          if (YN.IsRenderPass(KN)) {
            const NN = Array.isArray(KN.renderTarget) ? KN.renderTarget : [KN.renderTarget];
            nN = [];
            for (const eN of NN) void 0 !== eN && nN.push(this._frameGraph.textureManager.getTextureFromHandle(eN));
            eN = void 0 !== KN.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(KN.renderTargetDepth) : null
          } else XN.IsObjectListPass(KN) && (NN = KN.objectList)
        }
        let tN, ON = null,
          VN = [],
          uN = null;
        for (const KN of this._passesDisabled) {
          const NN = KN._isValid();
          if (NN) throw new Error(`Pass "${KN.name}" is not valid. ${NN}`);
          if (YN.IsRenderPass(KN)) {
            const NN = Array.isArray(KN.renderTarget) ? KN.renderTarget : [KN.renderTarget];
            ON = [];
            for (const nN of NN) void 0 !== nN && ON.push(this._frameGraph.textureManager.getTextureFromHandle(nN));
            VN = NN, uN = void 0 !== KN.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(KN.renderTargetDepth) : null
          } else XN.IsObjectListPass(KN) && (tN = KN.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(nN, ON)) {
            let NN = !0;
            for (const nN of VN)
              if (void 0 !== nN && !this._frameGraph.textureManager.isHistoryTexture(nN)) {
                NN = !1;
                break
              } if (!NN) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (eN !== uN && null !== uN) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (NN !== tN && null !== tN) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const NN = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const nN of NN) nN._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const NN of this._passes) NN._initialize();
          for (const NN of this._passesDisabled) NN._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(NN, nN) {
        if (null === NN || null === nN) return NN === nN;
        if (NN.length !== nN.length) return !1;
        for (let eN = 0; eN < NN.length; eN++)
          if (NN[eN] !== nN[eN]) return !1;
        return !0
      }
    }
    class iN extends JN {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(NN) {
        this.postProcess.alphaMode = NN
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(NN, nN, eN) {
        super(NN, nN), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = eN, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const tN = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (tN && (tN.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, tN), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), tN) {
          const NN = this._frameGraph.textureManager.getTextureAbsoluteDimensions(tN);
          this._sourceWidth = NN.width, this._sourceHeight = NN.height
        }
        const ON = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = ON.size.width, this._outputHeight = ON.size.height;
        const VN = this._frameGraph.addRenderPass(this.name);
        if (VN.depthReadOnly = this.depthReadOnly, VN.stencilReadOnly = this.stencilReadOnly, VN.addDependencies(this.sourceTexture), VN.setRenderTarget(this.outputTexture), VN.setRenderTargetDepth(this.depthAttachmentTexture), VN.setExecuteFunc((NN => {
            NN.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && NN.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), nN?.(NN), this.viewport && NN.setViewport(this.viewport), NN.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && NN.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), eN?.(NN), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), NN.restoreDefaultFramebuffer(), NN.popDebugGroup()
          })), !NN) {
          const NN = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          NN.depthReadOnly = this.depthReadOnly, NN.stencilReadOnly = this.stencilReadOnly, NN.addDependencies(this.sourceTexture), NN.setRenderTarget(this.outputTexture), NN.setRenderTargetDepth(this.depthAttachmentTexture), NN.setExecuteFunc((NN => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && NN.setViewport(this.viewport), NN.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return VN
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class wN extends iN {
      constructor(NN, nN, eN) {
        super(NN, nN, eN || new fN(NN, nN.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = super.record(NN, nN, eN);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, tN
      }
    }
    var ZN = eN(58058);
    class bN extends iN {
      constructor(NN, nN, eN) {
        super(NN, nN, eN || new ZN.d(NN, nN.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var GN = eN(44867),
      sN = eN(44947),
      cN = eN(44909),
      oN = eN(45025),
      yN = eN(41365);
    class CN {
      getRenderCamera(NN) {
        if (this._renderCamera) return this._renderCamera;
        {
          let nN;
          return nN = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, NN && nN && nN.isRigCamera ? nN.rigParent : nN
        }
      }
      setRenderCamera(NN) {
        this._renderCamera = NN
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new oN.b("shared gizmo light", new FN.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = yN.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == CN._DefaultUtilityLayer ? CN._CreateDefaultUtilityLayerFromScene(HN.e.LastCreatedScene) : CN._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(NN) {
        return CN._DefaultUtilityLayer = new CN(NN), CN._DefaultUtilityLayer.originalScene.xW.addOnce((() => {
          CN._DefaultUtilityLayer = null
        })), CN._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == CN._DefaultKeepDepthUtilityLayer ? CN._CreateDefaultKeepUtilityLayerFromScene(HN.e.LastCreatedScene) : CN._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(NN) {
        return CN._DefaultKeepDepthUtilityLayer = new CN(NN), CN._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, CN._DefaultKeepDepthUtilityLayer.originalScene.xW.addOnce((() => {
          CN._DefaultKeepDepthUtilityLayer = null
        })), CN._DefaultKeepDepthUtilityLayer
      }
      constructor(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = NN, this.handleEvents = nN, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new gN.c, this.utilityLayerScene = new GN.h(NN.zB(), {
          virtual: !0,
          useFloatingOrigin: NN.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = NN.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), nN && (this._originalPointerObserver = NN.onPrePointerObservable.add((nN => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && nN.type !== sN.c.POINTERMOVE && nN.type !== sN.c.POINTERUP && nN.type !== sN.c.POINTERDOWN && nN.type !== sN.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = NN.pointerX, this.utilityLayerScene.pointerY = NN.pointerY;
          const eN = nN.event;
          if (NN.isPointerCaptured(eN.pointerId)) return void(this._pointerCaptures[eN.pointerId] = !1);
          const tN = eN => {
              let tN;
              if (nN.nearInteractionPickingInfo) tN = nN.nearInteractionPickingInfo.pickedMesh.UW() == eN ? nN.nearInteractionPickingInfo : new cN.d;
              else if (eN !== this.utilityLayerScene && nN.originalPickingInfo) tN = nN.originalPickingInfo;
              else {
                let ON = null;
                this._renderCamera && (ON = eN._activeCamera, eN._activeCamera = this._renderCamera, nN.ray = null), tN = nN.ray ? eN.pickWithRay(nN.ray) : eN.oL(NN.pointerX, NN.pointerY), ON && (eN._activeCamera = ON)
              }
              return tN
            },
            ON = tN(this.utilityLayerScene);
          if (!nN.ray && ON && (nN.ray = ON.ray), nN.originalPickingInfo?.aimTransform && ON && (ON.aimTransform = nN.originalPickingInfo.aimTransform, ON.gripTransform = nN.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(nN), this.onlyCheckPointerDownEvents && nN.type != sN.c.POINTERDOWN) return nN.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new sN.e(nN.type, nN.event, ON), nN.type), void(nN.type === sN.c.POINTERUP && this._pointerCaptures[eN.pointerId] && (this._pointerCaptures[eN.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) ON && ON.hit && (nN.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new sN.e(nN.type, nN.event, ON), nN.type), nN.skipOnPointerObservable = !0);
          else {
            const eN = tN(NN),
              VN = nN.event;
            eN && ON && (0 === ON.fL && eN.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(eN.pickedMesh) ? (this._notifyObservers(nN, eN, VN), nN.skipOnPointerObservable = !0) : nN.type === sN.c.POINTERDOWN ? (this._pointerCaptures[VN.pointerId] = !0, this._notifyObservers(nN, eN, VN)) : nN.type !== sN.c.POINTERMOVE && nN.type !== sN.c.POINTERUP || (this._lastPointerEvents[VN.pointerId] && (this.onPointerOutObservable.notifyObservers(VN.pointerId), delete this._lastPointerEvents[VN.pointerId]), this._notifyObservers(nN, eN, VN)) : !this._pointerCaptures[VN.pointerId] && (ON.fL < eN.fL || 0 === eN.fL) ? (this._notifyObservers(nN, ON, VN), nN.skipOnPointerObservable || (nN.skipOnPointerObservable = ON.fL > 0)) : !this._pointerCaptures[VN.pointerId] && ON.fL >= eN.fL && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(eN.pickedMesh) ? (this._notifyObservers(nN, eN, VN), nN.skipOnPointerObservable = !0) : (nN.type !== sN.c.POINTERMOVE && nN.type !== sN.c.POINTERUP || this._lastPointerEvents[VN.pointerId] && (this.onPointerOutObservable.notifyObservers(VN.pointerId), delete this._lastPointerEvents[VN.pointerId]), this._notifyObservers(nN, ON, VN))), nN.type === sN.c.POINTERUP && this._pointerCaptures[VN.pointerId] && (this._pointerCaptures[VN.pointerId] = !1))
          }
        })), this._originalPointerObserver && NN.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, eN || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((NN => {
          this.shouldRender && NN == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.xW.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(NN, nN, eN) {
        NN.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new sN.e(NN.type, NN.event, nN), NN.type), this._lastPointerEvents[eN.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const NN = this.utilityLayerScene.activeCamera.UW(),
            nN = this.utilityLayerScene.activeCamera;
          nN._scene = this.utilityLayerScene, nN.leftCamera && (nN.leftCamera._scene = this.utilityLayerScene), nN.rightCamera && (nN.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), nN._scene = NN, nN.leftCamera && (nN.leftCamera._scene = NN), nN.rightCamera && (nN.rightCamera._scene = NN)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.xW.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    CN._DefaultUtilityLayer = null, CN._DefaultKeepDepthUtilityLayer = null;
    const MN = {
      FindMainCamera: function(NN) {
        return NN.findMainCamera()
      },
      FindMainObjectRenderer: function(NN) {
        return NN.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = NN.VT,
          tN = new CN(eN, nN, !0);
        tN.utilityLayerScene.activeCamera = eN.activeCamera;
        let ON = MN.FindMainCamera(eN.frameGraph);
        !ON && eN.cameras.length > 0 && (ON = eN.cameras[0]), ON && (tN.setRenderCamera(ON), tN.utilityLayerScene.activeCamera = ON);
        const VN = eN.onAfterRenderObservable.add((() => {
          tN.render()
        }));
        return tN.utilityLayerScene.xW.addOnce((() => {
          eN.onAfterRenderObservable.remove(VN)
        })), tN
      }
    };
    let DN = null;

    function pN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 ? arguments[6] : void 0,
        KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: FN,
        width: fN
      } = QN(NN, nN, eN);
      if (!FN || !fN) return void dN.c.Error("Invalid 'size' parameter !");
      const rN = nN.UW();
      let BN = rN.activeCamera !== nN;
      if (rN.frameGraph) {
        const NN = MN.FindMainObjectRenderer(rN.frameGraph);
        NN && (BN = NN.camera !== nN)
      }
      BN ? SN(NN, nN, eN, (NN => {
        if (VN) {
          const nN = new Blob([NN]);
          LN.l.DownloadBlob(nN), tN && tN("")
        } else tN && tN(NN)
      }), ON, 1, NN.getCreationOptions().antialias, void 0, void 0, void 0, void 0, uN) : NN.onEndFrameObservable.addOnce((() => {
        DN || (DN = document.createElement("canvas")), DN.width = fN, DN.height = FN;
        const nN = DN.getContext("2d"),
          eN = NN.getRenderingCanvas();
        if (!nN || !eN) return void dN.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const BN = eN.width,
          jN = eN.height,
          TN = DN.width,
          hN = DN.height,
          RN = TN / BN,
          XN = hN / jN,
          YN = KN ? Math.max(RN, XN) : Math.min(RN, XN),
          gN = BN * YN,
          JN = jN * YN,
          iN = (TN - gN) / 2,
          wN = (hN - JN) / 2;
        nN.save(), nN.fillStyle = HN ? rN.clearColor.toHexString() : "rgba(0, 0, 0, 0)", nN.fillRect(0, 0, fN, FN), nN.restore(), nN.drawImage(eN, 0, 0, BN, jN, iN, wN, gN, JN), VN ? (LN.l.EncodeScreenshotCanvasData(DN, void 0, ON, void 0, uN), tN && tN("")) : LN.l.EncodeScreenshotCanvasData(DN, tN, ON, void 0, uN)
      }))
    }
    async function vN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ON = arguments.length > 4 ? arguments[4] : void 0,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((HN, FN) => {
        pN(NN, nN, eN, (NN => {
          "undefined" !== typeof NN ? HN(NN) : FN(new Error("Data is undefined"))
        }), tN, KN, ON, VN, uN)
      }))
    }
    async function IN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        VN = arguments.length > 5 ? arguments[5] : void 0,
        uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((KN => {
        pN(NN, nN, {
          width: eN,
          height: tN
        }, (() => {
          KN()
        }), ON, !0, VN, uN)
      }))
    }

    function SN(NN, nN, VN, uN) {
      let KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        HN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        FN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fN = arguments.length > 7 ? arguments[7] : void 0,
        LN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        hN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        RN = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        XN = arguments.length > 11 ? arguments[11] : void 0,
        YN = arguments.length > 12 ? arguments[12] : void 0,
        gN = arguments.length > 13 ? arguments[13] : void 0,
        JN = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        iN = arguments.length > 15 ? arguments[15] : void 0;
      const wN = nN.UW();
      if (wN.frameGraph) return void UN(wN.frameGraph, nN, VN, KN, HN, FN, fN, XN, gN, !uN).then((NN => {
        uN && uN(NN)
      }));
      const {
        height: ZN,
        width: bN,
        finalWidth: GN,
        finalHeight: sN
      } = QN(NN, nN, VN), cN = {
        width: bN,
        height: ZN
      };
      if (!ZN || !bN) return void dN.c.Error("Invalid 'size' parameter !");
      NN.skipFrameRender = !0;
      const oN = NN.getRenderWidth,
        yN = NN.getRenderHeight;
      NN.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && NN._currentRenderTarget ? NN._currentRenderTarget.width : bN
      }, NN.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && NN._currentRenderTarget ? NN._currentRenderTarget.height : ZN
      }, NN.onResizeObservable.hasObservers() && NN.onResizeObservable.notifyObservers(NN);
      const CN = new ON.e("screenShot", cN, wN, !1, !1, 0, !1, tN.d.BILINEAR_SAMPLINGMODE, void 0, hN, void 0, void 0, void 0, HN);
      CN.renderList = wN.meshes.slice(), CN.samples = HN, CN.renderSprites = LN, CN.activeCamera = nN, CN.forceLayerMaskCheck = RN, YN?.(CN);
      const MN = gN || BN.DumpData,
        DN = () => {
          wN.incrementRenderId(), wN.resetCachedMaterial(), (0, TN.f)((() => CN.isReadyForRendering() && nN.isReady(!0)), (() => {
            NN.onEndFrameObservable.addOnce((() => {
              GN === bN && sN === ZN ? CN.readPixels(void 0, void 0, void 0, !1).then((NN => {
                MN(bN, ZN, NN, uN, KN, fN, !0, void 0, XN), CN.dispose()
              })) : (NN.isWebGPU ? eN.e(737).then((() => eN(68735))) : eN.e(738).then((() => eN(68740)))).then((async () => await (0, jN.c)("pass", CN.getInternalTexture(), wN, void 0, void 0, void 0, GN, sN).then((nN => {
                NN._readTexturePixels(nN, GN, sN, -1, 0, null, !0, !1, 0, 0).then((NN => {
                  MN(GN, sN, NN, uN, KN, fN, !0, void 0, XN), nN.dispose()
                }))
              }))))
            })), wN.incrementRenderId(), wN.resetCachedMaterial();
            const tN = wN.activeCamera,
              ON = wN.activeCameras,
              VN = nN.outputRenderTarget,
              HN = wN.spritesEnabled;
            wN.activeCamera = nN, wN.activeCameras = null, nN.outputRenderTarget = CN, wN.spritesEnabled = LN;
            const FN = wN.meshes;
            wN.meshes = CN.renderList || wN.meshes;
            try {
              wN.render()
            } finally {
              wN.activeCamera = tN, wN.activeCameras = ON, nN.outputRenderTarget = VN, wN.spritesEnabled = HN, wN.meshes = FN, NN.getRenderWidth = oN, NN.getRenderHeight = yN, NN.onResizeObservable.hasObservers() && NN.onResizeObservable.notifyObservers(NN), nN.getProjectionMatrix(!0), NN.skipFrameRender = !1
            }
          }), (() => {
            NN.skipFrameRender = !1, NN.getRenderWidth = oN, NN.getRenderHeight = yN, iN?.()
          }), void 0, JN)
        };
      if (FN) {
        const NN = new rN("antialiasing", 1, wN.activeCamera);
        CN.addPostProcess(NN), NN.autoClear = !0, NN.onEffectCreatedObservable.addOnce((NN => {
          NN.isReady() ? DN() : NN.onCompiled = () => {
            DN()
          }
        }))
      } else DN()
    }
    async function kN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 ? arguments[6] : void 0,
        KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        FN = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        fN = arguments.length > 10 ? arguments[10] : void 0,
        rN = arguments.length > 11 ? arguments[11] : void 0,
        dN = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((LN, BN) => {
        SN(NN, nN, eN, (NN => {
          "undefined" !== typeof NN ? LN(NN) : BN(new Error("Data is undefined"))
        }), tN, ON, VN, uN, KN, HN, FN, fN, rN, dN)
      }))
    }
    async function UN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 ? arguments[6] : void 0,
        KN = arguments.length > 7 ? arguments[7] : void 0,
        HN = arguments.length > 8 ? arguments[8] : void 0,
        FN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        fN = arguments.length > 10 ? arguments[10] : void 0;
      const rN = NN.engine,
        dN = NN.textureManager,
        {
          height: LN,
          width: jN,
          finalWidth: TN,
          finalHeight: RN
        } = QN(rN, nN, eN),
        XN = {
          width: jN,
          height: LN
        },
        YN = HN || BN.DumpData,
        gN = NN.tasks,
        JN = gN.length,
        iN = NN.pausedExecution,
        ZN = rN.getCaps().parallelShaderCompile;
      dN.setBackBufferTextures(0, 0, {
        size: XN,
        options: {
          createMipMaps: !1,
          samples: ON,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: XN,
        options: {
          createMipMaps: !1,
          samples: ON,
          types: [0],
          formats: [rN.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let GN = hN;
      if (VN) {
        const nN = new wN("fxaa", NN);
        nN.sourceTexture = GN, GN = nN.outputTexture, NN.addTask(nN)
      }
      if (TN !== jN || RN !== LN) {
        const nN = new bN("pass", NN);
        nN.sourceTexture = GN, nN.targetTexture = NN.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: TN,
            height: RN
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
        }), GN = nN.outputTexture, NN.addTask(nN)
      }
      const sN = MN.FindMainObjectRenderer(NN);
      let cN = null;
      sN && (cN = sN.camera, sN.camera = nN), rN.getCaps().parallelShaderCompile = void 0, await NN.buildAsync();
      const oN = fN ?? (dN.hasHistoryTextures ? 32 : 1);
      for (let BN = 0; BN < oN; ++BN) NN.execute();
      NN.pausedExecution = !0, rN.getCaps().parallelShaderCompile = ZN;
      for (let BN = JN; BN < gN.length; ++BN) NN.tasks[BN].dispose();
      NN.tasks.length = JN, sN && cN && (sN.camera = cN);
      const yN = NN.textureManager.getTextureFromHandle(GN);
      return yN.incrementReferences(), dN.resetBackBufferTextures(), await NN.buildAsync(), NN.pausedExecution = iN, new Promise((NN => {
        rN._readTexturePixels(yN, TN, RN, -1, 0, null, !0, !1, 0, 0).then((async nN => {
          yN.dispose(), YN(TN, RN, nN, FN ? void 0 : nN => NN(nN), tN, uN, !0, void 0, KN), FN && NN(null)
        }))
      }))
    }

    function QN(NN, nN, eN) {
      let tN = 0,
        ON = 0,
        VN = 0,
        uN = 0;
      if ("object" === typeof eN) {
        const KN = eN.precision ? Math.abs(eN.precision) : 1;
        eN.width && eN.height ? (tN = eN.height * KN, ON = eN.width * KN) : eN.width && !eN.height ? (ON = eN.width * KN, tN = Math.round(ON / NN.getAspectRatio(nN))) : eN.height && !eN.width ? (tN = eN.height * KN, ON = Math.round(tN * NN.getAspectRatio(nN))) : (ON = Math.round(NN.getRenderWidth() * KN), tN = Math.round(ON / NN.getAspectRatio(nN))), eN.finalWidth && eN.finalHeight ? (uN = eN.finalHeight, VN = eN.finalWidth) : eN.finalWidth && !eN.finalHeight ? (VN = eN.finalWidth, uN = Math.round(VN / NN.getAspectRatio(nN))) : eN.finalHeight && !eN.finalWidth ? (uN = eN.finalHeight, VN = Math.round(uN * NN.getAspectRatio(nN))) : (VN = ON, uN = tN)
      } else isNaN(eN) || (tN = eN, ON = eN, VN = eN, uN = eN);
      return ON && (ON = Math.floor(ON)), tN && (tN = Math.floor(tN)), VN && (VN = Math.floor(VN)), uN && (uN = Math.floor(uN)), {
        height: 0 | tN,
        width: 0 | ON,
        finalWidth: 0 | VN,
        finalHeight: 0 | uN
      }
    }
    const lN = {
      CreateScreenshot: pN,
      CreateScreenshotAsync: vN,
      CreateScreenshotWithResizeAsync: IN,
      CreateScreenshotUsingRenderTarget: SN,
      CreateScreenshotUsingRenderTargetAsync: kN,
      CreateScreenshotForFrameGraphAsync: UN
    };
    let xN = !1;

    function aN() {
      if (xN) return;
      xN = !0;
      LN.l.CreateScreenshot = pN, LN.l.CreateScreenshotAsync = vN, LN.l.CreateScreenshotUsingRenderTarget = SN, LN.l.CreateScreenshotUsingRenderTargetAsync = kN
    }
    aN()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);