export const id = 298;
export const ids = [298, 299];
export const modules = {
  43892: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI,
      g: () => cI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40244),
      eI = sI(40354),
      gI = sI(43897),
      MI = sI(43859),
      OI = sI(40277);
    let lI = (() => {
        var II;
        let RI, sI, MI = gI.d,
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        return II = class extends MI {
          constructor(II, RI, sI, QI) {
            super(II, sI, QI), this.groundColor = (0, WI.l)(this, OI, new eI.e(0, 0, 0)), this.direction = ((0, WI.l)(this, lI), (0, WI.l)(this, AI, void 0)), (0, WI.l)(this, cI), this.direction = RI || TI.n.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(II) {
            return this.direction = TI.n.Normalize(II.subtract(TI.n.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(II, RI) {
            const sI = TI.n.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", sI.x, sI.y, sI.z, 0, RI), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), RI), this
          }
          transferToNodeMaterialEffect(II, RI) {
            const sI = TI.n.Normalize(this.direction);
            return II.setFloat3(RI, sI.x, sI.y, sI.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = TI.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return gI.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(II, RI) {
            II["HEMILIGHT" + RI] = !0
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(MI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.h)()], sI = [(0, QI.z)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: II => "groundColor" in II,
              get: II => II.groundColor,
              set: (II, RI) => {
                II.groundColor = RI
              }
            },
            metadata: TI
          }, OI, lI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: II => "direction" in II,
              get: II => II.direction,
              set: (II, RI) => {
                II.direction = RI
              }
            },
            metadata: TI
          }, AI, cI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      AI = !1;

    function cI() {
      AI || (AI = !0, MI.d.AddNodeConstructor("Light_Type_3", ((II, RI) => () => new lI(II, TI.n.Zero(), RI))), (0, OI.e)("BABYLON.HemisphericLight", lI))
    }
  },
  40930: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(40938);
    class QI {
      static GetPlanes(II) {
        const RI = [];
        for (let sI = 0; sI < 6; sI++) RI.push(new WI.c(0, 0, 0, 0));
        return QI.GetPlanesToRef(II, RI), RI
      }
      static GetNearPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[2], RI.normal.y = sI[7] + sI[6], RI.normal.z = sI[11] + sI[10], RI.d = sI[15] + sI[14], RI.normalize()
      }
      static GetFarPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[2], RI.normal.y = sI[7] - sI[6], RI.normal.z = sI[11] - sI[10], RI.d = sI[15] - sI[14], RI.normalize()
      }
      static GetLeftPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[0], RI.normal.y = sI[7] + sI[4], RI.normal.z = sI[11] + sI[8], RI.d = sI[15] + sI[12], RI.normalize()
      }
      static GetRightPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[0], RI.normal.y = sI[7] - sI[4], RI.normal.z = sI[11] - sI[8], RI.d = sI[15] - sI[12], RI.normalize()
      }
      static GetTopPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[1], RI.normal.y = sI[7] - sI[5], RI.normal.z = sI[11] - sI[9], RI.d = sI[15] - sI[13], RI.normalize()
      }
      static GetBottomPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[1], RI.normal.y = sI[7] + sI[5], RI.normal.z = sI[11] + sI[9], RI.d = sI[15] + sI[13], RI.normalize()
      }
      static GetPlanesToRef(II, RI) {
        QI.GetNearPlaneToRef(II, RI[0]), QI.GetFarPlaneToRef(II, RI[1]), QI.GetLeftPlaneToRef(II, RI[2]), QI.GetRightPlaneToRef(II, RI[3]), QI.GetTopPlaneToRef(II, RI[4]), QI.GetBottomPlaneToRef(II, RI[5])
      }
      static IsPointInFrustum(II, RI) {
        for (let sI = 0; sI < 6; sI++)
          if (RI[sI].dotCoordinate(II) < 0) return !1;
        return !0
      }
    }
  },
  40938: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(40244);
    class QI {
      constructor(II, RI, sI, QI) {
        this.normal = new WI.n(II, RI, sI), this.d = QI
      }
      AeI() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new QI(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let II = this.normal.getHashCode();
        return II = 397 * II ^ this.d, II
      }
      normalize() {
        const II = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RI = 0;
        return 0 !== II && (RI = 1 / II), this.normal.x *= RI, this.normal.y *= RI, this.normal.z *= RI, this.d *= RI, this
      }
      transform(II) {
        const RI = QI._TmpMatrix;
        II.invertToRef(RI);
        const sI = RI.m,
          WI = this.normal.x,
          TI = this.normal.y,
          eI = this.normal.z,
          gI = this.d,
          MI = WI * sI[0] + TI * sI[1] + eI * sI[2] + gI * sI[3],
          OI = WI * sI[4] + TI * sI[5] + eI * sI[6] + gI * sI[7],
          lI = WI * sI[8] + TI * sI[9] + eI * sI[10] + gI * sI[11],
          AI = WI * sI[12] + TI * sI[13] + eI * sI[14] + gI * sI[15];
        return new QI(MI, OI, lI, AI)
      }
      dotCoordinate(II) {
        return this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z + this.d
      }
      copyFromPoints(II, RI, sI) {
        const WI = RI.x - II.x,
          QI = RI.y - II.y,
          TI = RI.z - II.z,
          eI = sI.x - II.x,
          gI = sI.y - II.y,
          MI = sI.z - II.z,
          OI = QI * MI - TI * gI,
          lI = TI * eI - WI * MI,
          AI = WI * gI - QI * eI,
          cI = Math.sqrt(OI * OI + lI * lI + AI * AI);
        let zI;
        return zI = 0 !== cI ? 1 / cI : 0, this.normal.x = OI * zI, this.normal.y = lI * zI, this.normal.z = AI * zI, this.d = -(this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z), this
      }
      isFrontFacingTo(II, RI) {
        return WI.n.Dot(this.normal, II) <= RI
      }
      signedDistanceTo(II) {
        return WI.n.Dot(II, this.normal) + this.d
      }
      static FromArray(II) {
        return new QI(II[0], II[1], II[2], II[3])
      }
      static FromPoints(II, RI, sI) {
        const WI = new QI(0, 0, 0, 0);
        return WI.copyFromPoints(II, RI, sI), WI
      }
      static FromPositionAndNormal(II, RI) {
        const sI = new QI(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(II, RI, sI)
      }
      static FromPositionAndNormalToRef(II, RI, sI) {
        return sI.normal.VV(RI), sI.normal.normalize(), sI.d = -II.dot(sI.normal), sI
      }
      static SignedDistanceToPlaneFromPositionAndNormal(II, RI, sI) {
        const QI = -(RI.x * II.x + RI.y * II.y + RI.z * II.z);
        return WI.n.Dot(sI, RI) + QI
      }
    }
    QI._TmpMatrix = WI.c.Identity()
  },
  41269: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      constructor(II, RI, sI, WI) {
        this.x = II, this.y = RI, this.width = sI, this.height = WI
      }
      toGlobal(II, RI) {
        return new WI(this.x * II, this.y * RI, this.width * II, this.height * RI)
      }
      toGlobalToRef(II, RI, sI) {
        return sI.x = this.x * II, sI.y = this.y * RI, sI.width = this.width * II, sI.height = this.height * RI, this
      }
      clone() {
        return new WI(this.x, this.y, this.width, this.height)
      }
    }
  },
  41901: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(41907);
    const QI = (II, RI, sI) => II ? II.getClassName && "Mesh" === II.getClassName() ? null : !II.getClassName || "SubMesh" !== II.getClassName() && "PhysicsBody" !== II.getClassName() ? II.clone ? II.clone() : Array.isArray(II) ? II.slice() : sI && "object" === typeof II ? {
      ...II
    } : null : II.clone(RI) : null;
    class TI {
      static DeepCopy(II, RI, sI, TI) {
        let eI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gI = function(II) {
          const RI = [];
          do {
            const sI = Object.getOwnPropertyNames(II);
            for (const II of sI) - 1 === RI.indexOf(II) && RI.push(II)
          } while (II = Object.getPrototypeOf(II));
          return RI
        }(II);
        for (const OI of gI) {
          if ("_" === OI[0] && (!TI || -1 === TI.indexOf(OI))) continue;
          if (OI.endsWith("Observable")) continue;
          if (sI && -1 !== sI.indexOf(OI)) continue;
          const gI = II[OI],
            lI = typeof gI;
          if ("function" !== lI) try {
            if ("object" === lI)
              if (gI instanceof Uint8Array) RI[OI] = Uint8Array.from(gI);
              else if (gI instanceof Array) {
              if (RI[OI] = [], gI.length > 0)
                if ("object" == typeof gI[0])
                  for (let II = 0; II < gI.length; II++) {
                    const sI = QI(gI[II], RI, eI); - 1 === RI[OI].indexOf(sI) && RI[OI].push(sI)
                  } else RI[OI] = gI.slice(0)
            } else RI[OI] = QI(gI, RI, eI);
            else RI[OI] = gI
          } catch (MI) {
            WI.c.Warn(MI.message)
          }
        }
      }
    }
  },
  41089: (II, RI, sI) => {
    function WI() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (II => {
        const RI = 16 * Math.random() | 0;
        return ("x" === II ? RI : 3 & RI | 8).toString(16)
      }))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  41907: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      static _CheckLimit(II, RI) {
        let sI = WI._LogLimitOutputs[II];
        return sI ? sI.current++ : (sI = {
          limit: RI,
          current: 1
        }, WI._LogLimitOutputs[II] = sI), sI.current <= sI.limit
      }
      static _GenerateLimitMessage(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const sI = WI._LogLimitOutputs[II];
        if (!sI || !WI.MessageLimitReached) return;
        const QI = this._Levels[RI];
        sI.current === sI.limit && WI[QI.name](WI.MessageLimitReached.replace(/%LIMIT%/g, "" + sI.limit).replace(/%TYPE%/g, QI.name ?? ""))
      }
      static _AddLogEntry(II) {
        WI._LogCache = II + WI._LogCache, WI.OnNewCacheEntry && WI.OnNewCacheEntry(II)
      }
      static _FormatMessage(II) {
        const RI = II => II < 10 ? "0" + II : "" + II,
          sI = new Date;
        return "[" + RI(sI.getHours()) + ":" + RI(sI.getMinutes()) + ":" + RI(sI.getSeconds()) + "]: " + II
      }
      static _LogDisabled(II, RI) {}
      static _LogEnabled() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const QI = Array.isArray(RI) ? RI[0] : RI;
        if (void 0 !== sI && !WI._CheckLimit(QI, sI)) return;
        const TI = WI._FormatMessage(QI),
          eI = this._Levels[II],
          gI = Array.isArray(RI) ? RI.slice(1) : [];
        eI.logFunc && eI.logFunc("BJS - " + TI, ...gI);
        const MI = `<div style='color:${eI.color}'>${TI}</div><br>`;
        WI._AddLogEntry(MI), WI._GenerateLimitMessage(QI, II)
      }
      static get LogCache() {
        return WI._LogCache
      }
      static ClearLogCache() {
        WI._LogCache = "", WI._LogLimitOutputs = {}, WI.errorsCount = 0
      }
      static set LogLevels(II) {
        WI.Log = WI._LogDisabled, WI.Warn = WI._LogDisabled, WI.Error = WI._LogDisabled;
        const RI = [WI.MessageLogLevel, WI.WarningLogLevel, WI.ErrorLogLevel];
        for (const sI of RI)
          if ((II & sI) === sI) {
            const II = this._Levels[sI];
            WI[II.name] = WI._LogEnabled.bind(WI, sI)
          }
      }
    }
    WI.NoneLogLevel = 0, WI.MessageLogLevel = 1, WI.WarningLogLevel = 2, WI.ErrorLogLevel = 4, WI.AllLogLevel = 7, WI.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", WI._LogCache = "", WI._LogLimitOutputs = {}, WI._Levels = [{}, {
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
    }], WI.errorsCount = 0, WI.Log = WI._LogEnabled.bind(WI, WI.MessageLogLevel), WI.Warn = WI._LogEnabled.bind(WI, WI.WarningLogLevel), WI.Error = WI._LogEnabled.bind(WI, WI.ErrorLogLevel)
  },
  67046: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CreateScreenshot: () => iI,
      CreateScreenshotAsync: () => mI,
      CreateScreenshotForFrameGraphAsync: () => tI,
      CreateScreenshotUsingRenderTarget: () => DI,
      CreateScreenshotUsingRenderTargetAsync: () => BI,
      CreateScreenshotWithResizeAsync: () => VI,
      RegisterScreenshotTools: () => GI,
      ScreenshotTools: () => YI
    });
    var WI = sI(44123),
      QI = sI(56703),
      TI = sI(56678),
      eI = sI(43645),
      gI = sI(56687),
      MI = sI(40261),
      OI = sI(40244);
    class lI extends gI.e {
      static _GetDefines(II) {
        if (!II) return null;
        return II.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(II, RI) {
        II ? (this._webGPUReady = !0, RI.push(Promise.all([sI.e(728).then((() => sI(67326))), sI.e(729).then((() => sI(67335)))]))) : RI.push(Promise.all([sI.e(730).then((() => sI(67341))), sI.e(731).then((() => sI(67345)))]))
      }
      constructor(II) {
        const RI = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || MI.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: lI.VertexUrl,
          fragmentShader: lI.FragmentUrl,
          uniforms: lI.Uniforms
        };
        super({
          ...RI,
          defines: lI._GetDefines(RI.engine)
        }), this.texelSize = new OI.j(0, 0)
      }
      bind() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(II), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    lI.VertexUrl = "fxaa", lI.FragmentUrl = "fxaa", lI.Uniforms = ["texelSize"];
    class AI extends TI.e {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          QI = arguments.length > 3 ? arguments[3] : void 0,
          TI = arguments.length > 4 ? arguments[4] : void 0,
          eI = arguments.length > 5 ? arguments[5] : void 0,
          gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const MI = {
          uniforms: lI.Uniforms,
          size: "number" === typeof RI ? RI : void 0,
          camera: sI,
          samplingMode: QI || WI.d.BILINEAR_SAMPLINGMODE,
          engine: TI,
          reusable: eI,
          textureType: gI,
          ...RI
        };
        super(II, lI.FragmentUrl, {
          effectWrapper: "number" !== typeof RI && RI.effectWrapper ? void 0 : new lI(II, TI, MI),
          ...MI
        }), this.onApplyObservable.add((II => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(II, RI, sI, WI) {
        return eI.c.Parse((() => new AI(II.name, II.options, RI, II.renderTargetSamplingMode, sI.iJ(), II.reusable)), II, sI, WI)
      }
    }
    var cI = sI(41907),
      zI = sI(43721),
      JI = sI(56713),
      qI = sI(56700),
      XI = sI(43521);
    const wI = 0;
    class EI {
      constructor(II, RI, sI) {
        this.name = II, this._parentTask = RI, this._context = sI, this.disabled = !1
      }
      setInitializeFunc(II) {
        this._initFunc = II
      }
      setExecuteFunc(II) {
        this._executeFunc = II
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
    class kI extends EI {
      static IsObjectListPass(II) {
        return void 0 !== II.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(II) {
        this._objectList = II
      }
      constructor(II, RI, sI, WI) {
        super(II, RI, sI), this._engine = WI
      }
      _isValid() {
        const II = super._isValid();
        return II || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class bI extends EI {
      static IsRenderPass(II) {
        return void 0 !== II.setRenderTarget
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
      constructor(II, RI, sI, WI) {
        super(II, RI, sI), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = WI
      }
      setRenderTarget(II) {
        this._renderTarget = II
      }
      setRenderTargetDepth(II) {
        this._renderTargetDepth = II
      }
      addDependencies(II) {
        if (void 0 !== II)
          if (Array.isArray(II))
            for (const RI of II) this._dependencies.add(RI);
          else this._dependencies.add(II)
      }
      collectDependencies(II) {
        const RI = this._dependencies.keys();
        for (let sI = RI.next(); !0 !== sI.done; sI = RI.next()) II.add(sI.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const sI of this._renderTarget) void 0 !== sI && II.add(sI);
          else II.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && II.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(II) {
        const RI = this.frameGraphRenderTarget.renderTargetWrapper;
        if (RI)
          for (const sI of II) RI.setLayerAndFaceIndex(sI.targetIndex, sI.layerIndex, sI.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const II = super._isValid();
        return II || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var xI = sI(40266);
    class SI {
      get name() {
        return this._name
      }
      set name(II) {
        this._name = II
      }
      get disabled() {
        return this._disabled
      }
      set disabled(II) {
        this._disabled = II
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
      constructor(II, RI) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new xI.d, this.onBeforeTaskExecute = new xI.d, this.onAfterTaskExecute = new xI.d, this.name = II, this._frameGraph = RI, this._reset()
      }
      _reset() {
        for (const II of this._passes) II._dispose();
        for (const II of this._passesDisabled) II._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(II, RI) {
        RI ? this._passesDisabled.push(II) : this._passes.push(II)
      }
      _checkTask() {
        let II, RI = null,
          sI = null;
        for (const gI of this._passes) {
          const WI = gI._isValid();
          if (WI) throw new Error(`Pass "${gI.name}" is not valid. ${WI}`);
          if (bI.IsRenderPass(gI)) {
            const II = Array.isArray(gI.renderTarget) ? gI.renderTarget : [gI.renderTarget];
            RI = [];
            for (const sI of II) void 0 !== sI && RI.push(this._frameGraph.textureManager.getTextureFromHandle(sI));
            sI = void 0 !== gI.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(gI.renderTargetDepth) : null
          } else kI.IsObjectListPass(gI) && (II = gI.objectList)
        }
        let WI, QI = null,
          TI = [],
          eI = null;
        for (const gI of this._passesDisabled) {
          const II = gI._isValid();
          if (II) throw new Error(`Pass "${gI.name}" is not valid. ${II}`);
          if (bI.IsRenderPass(gI)) {
            const II = Array.isArray(gI.renderTarget) ? gI.renderTarget : [gI.renderTarget];
            QI = [];
            for (const RI of II) void 0 !== RI && QI.push(this._frameGraph.textureManager.getTextureFromHandle(RI));
            TI = II, eI = void 0 !== gI.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(gI.renderTargetDepth) : null
          } else kI.IsObjectListPass(gI) && (WI = gI.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(RI, QI)) {
            let II = !0;
            for (const RI of TI)
              if (void 0 !== RI && !this._frameGraph.textureManager.isHistoryTexture(RI)) {
                II = !1;
                break
              } if (!II) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (sI !== eI && null !== eI) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (II !== WI && null !== WI) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const II = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const RI of II) RI._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const II of this._passes) II._initialize();
          for (const II of this._passesDisabled) II._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(II, RI) {
        if (null === II || null === RI) return II === RI;
        if (II.length !== RI.length) return !1;
        for (let sI = 0; sI < II.length; sI++)
          if (II[sI] !== RI[sI]) return !1;
        return !0
      }
    }
    class HI extends SI {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(II) {
        this.postProcess.alphaMode = II
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(II, RI, sI) {
        super(II, RI), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = sI, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const WI = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (WI && (WI.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, WI), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), WI) {
          const II = this._frameGraph.textureManager.getTextureAbsoluteDimensions(WI);
          this._sourceWidth = II.width, this._sourceHeight = II.height
        }
        const QI = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = QI.size.width, this._outputHeight = QI.size.height;
        const TI = this._frameGraph.addRenderPass(this.name);
        if (TI.depthReadOnly = this.depthReadOnly, TI.stencilReadOnly = this.stencilReadOnly, TI.addDependencies(this.sourceTexture), TI.setRenderTarget(this.outputTexture), TI.setRenderTargetDepth(this.depthAttachmentTexture), TI.setExecuteFunc((II => {
            II.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && II.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), RI?.(II), this.viewport && II.setViewport(this.viewport), II.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && II.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), sI?.(II), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), II.restoreDefaultFramebuffer(), II.popDebugGroup()
          })), !II) {
          const II = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          II.depthReadOnly = this.depthReadOnly, II.stencilReadOnly = this.stencilReadOnly, II.addDependencies(this.sourceTexture), II.setRenderTarget(this.outputTexture), II.setRenderTargetDepth(this.depthAttachmentTexture), II.setExecuteFunc((II => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && II.setViewport(this.viewport), II.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return TI
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class pI extends HI {
      constructor(II, RI, sI) {
        super(II, RI, sI || new lI(II, RI.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const WI = super.record(II, RI, sI);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, WI
      }
    }
    var vI = sI(56708);
    class KI extends HI {
      constructor(II, RI, sI) {
        super(II, RI, sI || new vI.e(II, RI.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var rI = sI(43714),
      dI = sI(43811),
      jI = sI(43769),
      nI = sI(43892),
      ZI = sI(40354);
    class LI {
      getRenderCamera(II) {
        if (this._renderCamera) return this._renderCamera;
        {
          let RI;
          return RI = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, II && RI && RI.isRigCamera ? RI.rigParent : RI
        }
      }
      setRenderCamera(II) {
        this._renderCamera = II
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new nI.c("shared gizmo light", new OI.n(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = ZI.e.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == LI._DefaultUtilityLayer ? LI._CreateDefaultUtilityLayerFromScene(MI.e.LastCreatedScene) : LI._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(II) {
        return LI._DefaultUtilityLayer = new LI(II), LI._DefaultUtilityLayer.originalScene.aU.addOnce((() => {
          LI._DefaultUtilityLayer = null
        })), LI._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == LI._DefaultKeepDepthUtilityLayer ? LI._CreateDefaultKeepUtilityLayerFromScene(MI.e.LastCreatedScene) : LI._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(II) {
        return LI._DefaultKeepDepthUtilityLayer = new LI(II), LI._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, LI._DefaultKeepDepthUtilityLayer.originalScene.aU.addOnce((() => {
          LI._DefaultKeepDepthUtilityLayer = null
        })), LI._DefaultKeepDepthUtilityLayer
      }
      constructor(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = II, this.handleEvents = RI, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new xI.d, this.utilityLayerScene = new rI.g(II.iJ(), {
          virtual: !0,
          useFloatingOrigin: II.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = II.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), RI && (this._originalPointerObserver = II.onPrePointerObservable.add((RI => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && RI.type !== dI.b.POINTERMOVE && RI.type !== dI.b.POINTERUP && RI.type !== dI.b.POINTERDOWN && RI.type !== dI.b.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = II.pointerX, this.utilityLayerScene.pointerY = II.pointerY;
          const sI = RI.event;
          if (II.isPointerCaptured(sI.pointerId)) return void(this._pointerCaptures[sI.pointerId] = !1);
          const WI = sI => {
              let WI;
              if (RI.nearInteractionPickingInfo) WI = RI.nearInteractionPickingInfo.pickedMesh.rU() == sI ? RI.nearInteractionPickingInfo : new jI.c;
              else if (sI !== this.utilityLayerScene && RI.originalPickingInfo) WI = RI.originalPickingInfo;
              else {
                let QI = null;
                this._renderCamera && (QI = sI._activeCamera, sI._activeCamera = this._renderCamera, RI.ray = null), WI = RI.ray ? sI.pickWithRay(RI.ray) : sI.qz(II.pointerX, II.pointerY), QI && (sI._activeCamera = QI)
              }
              return WI
            },
            QI = WI(this.utilityLayerScene);
          if (!RI.ray && QI && (RI.ray = QI.ray), RI.originalPickingInfo?.aimTransform && QI && (QI.aimTransform = RI.originalPickingInfo.aimTransform, QI.gripTransform = RI.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(RI), this.onlyCheckPointerDownEvents && RI.type != dI.b.POINTERDOWN) return RI.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new dI.d(RI.type, RI.event, QI), RI.type), void(RI.type === dI.b.POINTERUP && this._pointerCaptures[sI.pointerId] && (this._pointerCaptures[sI.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) QI && QI.hit && (RI.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new dI.d(RI.type, RI.event, QI), RI.type), RI.skipOnPointerObservable = !0);
          else {
            const sI = WI(II),
              TI = RI.event;
            sI && QI && (0 === QI.distance && sI.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(sI.pickedMesh) ? (this._notifyObservers(RI, sI, TI), RI.skipOnPointerObservable = !0) : RI.type === dI.b.POINTERDOWN ? (this._pointerCaptures[TI.pointerId] = !0, this._notifyObservers(RI, sI, TI)) : RI.type !== dI.b.POINTERMOVE && RI.type !== dI.b.POINTERUP || (this._lastPointerEvents[TI.pointerId] && (this.onPointerOutObservable.notifyObservers(TI.pointerId), delete this._lastPointerEvents[TI.pointerId]), this._notifyObservers(RI, sI, TI)) : !this._pointerCaptures[TI.pointerId] && (QI.distance < sI.distance || 0 === sI.distance) ? (this._notifyObservers(RI, QI, TI), RI.skipOnPointerObservable || (RI.skipOnPointerObservable = QI.distance > 0)) : !this._pointerCaptures[TI.pointerId] && QI.distance >= sI.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(sI.pickedMesh) ? (this._notifyObservers(RI, sI, TI), RI.skipOnPointerObservable = !0) : (RI.type !== dI.b.POINTERMOVE && RI.type !== dI.b.POINTERUP || this._lastPointerEvents[TI.pointerId] && (this.onPointerOutObservable.notifyObservers(TI.pointerId), delete this._lastPointerEvents[TI.pointerId]), this._notifyObservers(RI, QI, TI))), RI.type === dI.b.POINTERUP && this._pointerCaptures[TI.pointerId] && (this._pointerCaptures[TI.pointerId] = !1))
          }
        })), this._originalPointerObserver && II.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, sI || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((II => {
          this.shouldRender && II == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.aU.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(II, RI, sI) {
        II.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new dI.d(II.type, II.event, RI), II.type), this._lastPointerEvents[sI.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const II = this.utilityLayerScene.activeCamera.rU(),
            RI = this.utilityLayerScene.activeCamera;
          RI._scene = this.utilityLayerScene, RI.leftCamera && (RI.leftCamera._scene = this.utilityLayerScene), RI.rightCamera && (RI.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), RI._scene = II, RI.leftCamera && (RI.leftCamera._scene = II), RI.rightCamera && (RI.rightCamera._scene = II)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.aU.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    LI._DefaultUtilityLayer = null, LI._DefaultKeepDepthUtilityLayer = null;
    const CI = {
      FindMainCamera: function(II) {
        return II.findMainCamera()
      },
      FindMainObjectRenderer: function(II) {
        return II.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = II.Uq,
          WI = new LI(sI, RI, !0);
        WI.utilityLayerScene.activeCamera = sI.activeCamera;
        let QI = CI.FindMainCamera(sI.frameGraph);
        !QI && sI.cameras.length > 0 && (QI = sI.cameras[0]), QI && (WI.setRenderCamera(QI), WI.utilityLayerScene.activeCamera = QI);
        const TI = sI.onAfterRenderObservable.add((() => {
          WI.render()
        }));
        return WI.utilityLayerScene.aU.addOnce((() => {
          sI.onAfterRenderObservable.remove(TI)
        })), WI
      }
    };
    let FI = null;

    function iI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 ? arguments[6] : void 0,
        gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: OI,
        width: lI
      } = fI(II, RI, sI);
      if (!OI || !lI) return void cI.c.Error("Invalid 'size' parameter !");
      const AI = RI.rU();
      let JI = AI.activeCamera !== RI;
      if (AI.frameGraph) {
        const II = CI.FindMainObjectRenderer(AI.frameGraph);
        II && (JI = II.camera !== RI)
      }
      JI ? DI(II, RI, sI, (II => {
        if (TI) {
          const RI = new Blob([II]);
          zI.j.DownloadBlob(RI), WI && WI("")
        } else WI && WI(II)
      }), QI, 1, II.getCreationOptions().antialias, void 0, void 0, void 0, void 0, eI) : II.onEndFrameObservable.addOnce((() => {
        FI || (FI = document.createElement("canvas")), FI.width = lI, FI.height = OI;
        const RI = FI.getContext("2d"),
          sI = II.getRenderingCanvas();
        if (!RI || !sI) return void cI.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const JI = sI.width,
          qI = sI.height,
          XI = FI.width,
          wI = FI.height,
          EI = XI / JI,
          kI = wI / qI,
          bI = gI ? Math.max(EI, kI) : Math.min(EI, kI),
          xI = JI * bI,
          SI = qI * bI,
          HI = (XI - xI) / 2,
          pI = (wI - SI) / 2;
        RI.save(), RI.fillStyle = MI ? AI.clearColor.toHexString() : "rgba(0, 0, 0, 0)", RI.fillRect(0, 0, lI, OI), RI.restore(), RI.drawImage(sI, 0, 0, JI, qI, HI, pI, xI, SI), TI ? (zI.j.EncodeScreenshotCanvasData(FI, void 0, QI, void 0, eI), WI && WI("")) : zI.j.EncodeScreenshotCanvasData(FI, WI, QI, void 0, eI)
      }))
    }
    async function mI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        QI = arguments.length > 4 ? arguments[4] : void 0,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((MI, OI) => {
        iI(II, RI, sI, (II => {
          "undefined" !== typeof II ? MI(II) : OI(new Error("Data is undefined"))
        }), WI, gI, QI, TI, eI)
      }))
    }
    async function VI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        TI = arguments.length > 5 ? arguments[5] : void 0,
        eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((gI => {
        iI(II, RI, {
          width: sI,
          height: WI
        }, (() => {
          gI()
        }), QI, !0, TI, eI)
      }))
    }

    function DI(II, RI, TI, eI) {
      let gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        OI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        lI = arguments.length > 7 ? arguments[7] : void 0,
        zI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        wI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        EI = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        kI = arguments.length > 11 ? arguments[11] : void 0,
        bI = arguments.length > 12 ? arguments[12] : void 0,
        xI = arguments.length > 13 ? arguments[13] : void 0,
        SI = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        HI = arguments.length > 15 ? arguments[15] : void 0;
      const pI = RI.rU();
      if (pI.frameGraph) return void tI(pI.frameGraph, RI, TI, gI, MI, OI, lI, kI, xI, !eI).then((II => {
        eI && eI(II)
      }));
      const {
        height: vI,
        width: KI,
        finalWidth: rI,
        finalHeight: dI
      } = fI(II, RI, TI), jI = {
        width: KI,
        height: vI
      };
      if (!vI || !KI) return void cI.c.Error("Invalid 'size' parameter !");
      II.skipFrameRender = !0;
      const nI = II.getRenderWidth,
        ZI = II.getRenderHeight;
      II.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && II._currentRenderTarget ? II._currentRenderTarget.width : KI
      }, II.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && II._currentRenderTarget ? II._currentRenderTarget.height : vI
      }, II.onResizeObservable.hasObservers() && II.onResizeObservable.notifyObservers(II);
      const LI = new QI.d("screenShot", jI, pI, !1, !1, 0, !1, WI.d.BILINEAR_SAMPLINGMODE, void 0, wI, void 0, void 0, void 0, MI);
      LI.renderList = pI.meshes.slice(), LI.samples = MI, LI.renderSprites = zI, LI.activeCamera = RI, LI.forceLayerMaskCheck = EI, bI?.(LI);
      const CI = xI || JI.DumpData,
        FI = () => {
          pI.incrementRenderId(), pI.resetCachedMaterial(), (0, XI.e)((() => LI.isReadyForRendering() && RI.isReady(!0)), (() => {
            II.onEndFrameObservable.addOnce((() => {
              rI === KI && dI === vI ? LI.readPixels(void 0, void 0, void 0, !1).then((II => {
                CI(KI, vI, II, eI, gI, lI, !0, void 0, kI), LI.dispose()
              })) : (II.isWebGPU ? sI.e(724).then((() => sI(67290))) : sI.e(725).then((() => sI(67298)))).then((async () => await (0, qI.d)("pass", LI.getInternalTexture(), pI, void 0, void 0, void 0, rI, dI).then((RI => {
                II._readTexturePixels(RI, rI, dI, -1, 0, null, !0, !1, 0, 0).then((II => {
                  CI(rI, dI, II, eI, gI, lI, !0, void 0, kI), RI.dispose()
                }))
              }))))
            })), pI.incrementRenderId(), pI.resetCachedMaterial();
            const WI = pI.activeCamera,
              QI = pI.activeCameras,
              TI = RI.outputRenderTarget,
              MI = pI.spritesEnabled;
            pI.activeCamera = RI, pI.activeCameras = null, RI.outputRenderTarget = LI, pI.spritesEnabled = zI;
            const OI = pI.meshes;
            pI.meshes = LI.renderList || pI.meshes;
            try {
              pI.render()
            } finally {
              pI.activeCamera = WI, pI.activeCameras = QI, RI.outputRenderTarget = TI, pI.spritesEnabled = MI, pI.meshes = OI, II.getRenderWidth = nI, II.getRenderHeight = ZI, II.onResizeObservable.hasObservers() && II.onResizeObservable.notifyObservers(II), RI.getProjectionMatrix(!0), II.skipFrameRender = !1
            }
          }), (() => {
            II.skipFrameRender = !1, II.getRenderWidth = nI, II.getRenderHeight = ZI, HI?.()
          }), void 0, SI)
        };
      if (OI) {
        const II = new AI("antialiasing", 1, pI.activeCamera);
        LI.addPostProcess(II), II.autoClear = !0, II.onEffectCreatedObservable.addOnce((II => {
          II.isReady() ? FI() : II.onCompiled = () => {
            FI()
          }
        }))
      } else FI()
    }
    async function BI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 ? arguments[6] : void 0,
        gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        OI = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        lI = arguments.length > 10 ? arguments[10] : void 0,
        AI = arguments.length > 11 ? arguments[11] : void 0,
        cI = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((zI, JI) => {
        DI(II, RI, sI, (II => {
          "undefined" !== typeof II ? zI(II) : JI(new Error("Data is undefined"))
        }), WI, QI, TI, eI, gI, MI, OI, lI, AI, cI)
      }))
    }
    async function tI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 ? arguments[6] : void 0,
        gI = arguments.length > 7 ? arguments[7] : void 0,
        MI = arguments.length > 8 ? arguments[8] : void 0,
        OI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        lI = arguments.length > 10 ? arguments[10] : void 0;
      const AI = II.engine,
        cI = II.textureManager,
        {
          height: zI,
          width: qI,
          finalWidth: XI,
          finalHeight: EI
        } = fI(AI, RI, sI),
        kI = {
          width: qI,
          height: zI
        },
        bI = MI || JI.DumpData,
        xI = II.tasks,
        SI = xI.length,
        HI = II.pausedExecution,
        vI = AI.getCaps().parallelShaderCompile;
      cI.setBackBufferTextures(0, 0, {
        size: kI,
        options: {
          createMipMaps: !1,
          samples: QI,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: kI,
        options: {
          createMipMaps: !1,
          samples: QI,
          types: [0],
          formats: [AI.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let rI = wI;
      if (TI) {
        const RI = new pI("fxaa", II);
        RI.sourceTexture = rI, rI = RI.outputTexture, II.addTask(RI)
      }
      if (XI !== qI || EI !== zI) {
        const RI = new KI("pass", II);
        RI.sourceTexture = rI, RI.targetTexture = II.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: XI,
            height: EI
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
        }), rI = RI.outputTexture, II.addTask(RI)
      }
      const dI = CI.FindMainObjectRenderer(II);
      let jI = null;
      dI && (jI = dI.camera, dI.camera = RI), AI.getCaps().parallelShaderCompile = void 0, await II.buildAsync();
      const nI = lI ?? (cI.hasHistoryTextures ? 32 : 1);
      for (let JI = 0; JI < nI; ++JI) II.execute();
      II.pausedExecution = !0, AI.getCaps().parallelShaderCompile = vI;
      for (let JI = SI; JI < xI.length; ++JI) II.tasks[JI].dispose();
      II.tasks.length = SI, dI && jI && (dI.camera = jI);
      const ZI = II.textureManager.getTextureFromHandle(rI);
      return ZI.incrementReferences(), cI.resetBackBufferTextures(), await II.buildAsync(), II.pausedExecution = HI, new Promise((II => {
        AI._readTexturePixels(ZI, XI, EI, -1, 0, null, !0, !1, 0, 0).then((async RI => {
          ZI.dispose(), bI(XI, EI, RI, OI ? void 0 : RI => II(RI), WI, eI, !0, void 0, gI), OI && II(null)
        }))
      }))
    }

    function fI(II, RI, sI) {
      let WI = 0,
        QI = 0,
        TI = 0,
        eI = 0;
      if ("object" === typeof sI) {
        const gI = sI.precision ? Math.abs(sI.precision) : 1;
        sI.width && sI.height ? (WI = sI.height * gI, QI = sI.width * gI) : sI.width && !sI.height ? (QI = sI.width * gI, WI = Math.round(QI / II.getAspectRatio(RI))) : sI.height && !sI.width ? (WI = sI.height * gI, QI = Math.round(WI * II.getAspectRatio(RI))) : (QI = Math.round(II.getRenderWidth() * gI), WI = Math.round(QI / II.getAspectRatio(RI))), sI.finalWidth && sI.finalHeight ? (eI = sI.finalHeight, TI = sI.finalWidth) : sI.finalWidth && !sI.finalHeight ? (TI = sI.finalWidth, eI = Math.round(TI / II.getAspectRatio(RI))) : sI.finalHeight && !sI.finalWidth ? (eI = sI.finalHeight, TI = Math.round(eI * II.getAspectRatio(RI))) : (TI = QI, eI = WI)
      } else isNaN(sI) || (WI = sI, QI = sI, TI = sI, eI = sI);
      return QI && (QI = Math.floor(QI)), WI && (WI = Math.floor(WI)), TI && (TI = Math.floor(TI)), eI && (eI = Math.floor(eI)), {
        height: 0 | WI,
        width: 0 | QI,
        finalWidth: 0 | TI,
        finalHeight: 0 | eI
      }
    }
    const YI = {
      CreateScreenshot: iI,
      CreateScreenshotAsync: mI,
      CreateScreenshotWithResizeAsync: VI,
      CreateScreenshotUsingRenderTarget: DI,
      CreateScreenshotUsingRenderTargetAsync: BI,
      CreateScreenshotForFrameGraphAsync: tI
    };
    let UI = !1;

    function GI() {
      if (UI) return;
      UI = !0;
      zI.j.CreateScreenshot = iI, zI.j.CreateScreenshotAsync = mI, zI.j.CreateScreenshotUsingRenderTarget = DI, zI.j.CreateScreenshotUsingRenderTargetAsync = BI
    }
    GI()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);