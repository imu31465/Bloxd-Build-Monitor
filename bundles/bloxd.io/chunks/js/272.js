export const id = 272;
export const ids = [272, 273];
export const modules = {
  42205: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      g: () => SJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(38702),
      PJ = cJ(42213),
      xJ = cJ(42162),
      FJ = cJ(38627);
    let iJ = (() => {
        var JJ;
        let ZJ, cJ, xJ = PJ.c,
          FJ = [],
          iJ = [],
          hJ = [],
          SJ = [];
        return JJ = class extends xJ {
          constructor(JJ, ZJ, cJ, sJ) {
            super(JJ, cJ, sJ), this.groundColor = (0, eJ.i)(this, FJ, new WJ.b(0, 0, 0)), this.direction = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, hJ, void 0)), (0, eJ.i)(this, SJ), this.direction = ZJ || nJ.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(JJ) {
            return this.direction = nJ.o.Normalize(JJ.subtract(nJ.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(JJ, ZJ) {
            const cJ = nJ.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", cJ.x, cJ.y, cJ.z, 0, ZJ), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), ZJ), this
          }
          transferToNodeMaterialEffect(JJ, ZJ) {
            const cJ = nJ.o.Normalize(this.direction);
            return JJ.setFloat3(ZJ, cJ.x, cJ.y, cJ.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return PJ.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(JJ, ZJ) {
            JJ["HEMILIGHT" + ZJ] = !0
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(xJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.l)()], cJ = [(0, sJ.F)()], (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "groundColor" in JJ,
              get: JJ => JJ.groundColor,
              set: (JJ, ZJ) => {
                JJ.groundColor = ZJ
              }
            },
            metadata: nJ
          }, FJ, iJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: JJ => "direction" in JJ,
              get: JJ => JJ.direction,
              set: (JJ, ZJ) => {
                JJ.direction = ZJ
              }
            },
            metadata: nJ
          }, hJ, SJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      hJ = !1;

    function SJ() {
      hJ || (hJ = !0, xJ.c.AddNodeConstructor("Light_Type_3", ((JJ, ZJ) => () => new iJ(JJ, nJ.o.Zero(), ZJ))), (0, FJ.f)("BABYLON.HemisphericLight", iJ))
    }
  },
  39259: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(39268);
    class sJ {
      static GetPlanes(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
        return sJ.GetPlanesToRef(JJ, ZJ), ZJ
      }
      static GetNearPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[2], ZJ.normal.y = cJ[7] + cJ[6], ZJ.normal.z = cJ[11] + cJ[10], ZJ.d = cJ[15] + cJ[14], ZJ.normalize()
      }
      static GetFarPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[2], ZJ.normal.y = cJ[7] - cJ[6], ZJ.normal.z = cJ[11] - cJ[10], ZJ.d = cJ[15] - cJ[14], ZJ.normalize()
      }
      static GetLeftPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[0], ZJ.normal.y = cJ[7] + cJ[4], ZJ.normal.z = cJ[11] + cJ[8], ZJ.d = cJ[15] + cJ[12], ZJ.normalize()
      }
      static GetRightPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[0], ZJ.normal.y = cJ[7] - cJ[4], ZJ.normal.z = cJ[11] - cJ[8], ZJ.d = cJ[15] - cJ[12], ZJ.normalize()
      }
      static GetTopPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[1], ZJ.normal.y = cJ[7] - cJ[5], ZJ.normal.z = cJ[11] - cJ[9], ZJ.d = cJ[15] - cJ[13], ZJ.normalize()
      }
      static GetBottomPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[1], ZJ.normal.y = cJ[7] + cJ[5], ZJ.normal.z = cJ[11] + cJ[9], ZJ.d = cJ[15] + cJ[13], ZJ.normalize()
      }
      static GetPlanesToRef(JJ, ZJ) {
        sJ.GetNearPlaneToRef(JJ, ZJ[0]), sJ.GetFarPlaneToRef(JJ, ZJ[1]), sJ.GetLeftPlaneToRef(JJ, ZJ[2]), sJ.GetRightPlaneToRef(JJ, ZJ[3]), sJ.GetTopPlaneToRef(JJ, ZJ[4]), sJ.GetBottomPlaneToRef(JJ, ZJ[5])
      }
      static IsPointInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; cJ++)
          if (ZJ[cJ].dotCoordinate(JJ) < 0) return !1;
        return !0
      }
    }
  },
  39268: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(38579);
    class sJ {
      constructor(JJ, ZJ, cJ, sJ) {
        this.normal = new eJ.o(JJ, ZJ, cJ), this.d = sJ
      }
      gsJ() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sJ(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let JJ = this.normal.getHashCode();
        return JJ = 397 * JJ ^ this.d, JJ
      }
      normalize() {
        const JJ = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ZJ = 0;
        return 0 !== JJ && (ZJ = 1 / JJ), this.normal.x *= ZJ, this.normal.y *= ZJ, this.normal.z *= ZJ, this.d *= ZJ, this
      }
      transform(JJ) {
        const ZJ = sJ._TmpMatrix;
        JJ.invertToRef(ZJ);
        const cJ = ZJ.m,
          eJ = this.normal.x,
          nJ = this.normal.y,
          WJ = this.normal.z,
          PJ = this.d,
          xJ = eJ * cJ[0] + nJ * cJ[1] + WJ * cJ[2] + PJ * cJ[3],
          FJ = eJ * cJ[4] + nJ * cJ[5] + WJ * cJ[6] + PJ * cJ[7],
          iJ = eJ * cJ[8] + nJ * cJ[9] + WJ * cJ[10] + PJ * cJ[11],
          hJ = eJ * cJ[12] + nJ * cJ[13] + WJ * cJ[14] + PJ * cJ[15];
        return new sJ(xJ, FJ, iJ, hJ)
      }
      dotCoordinate(JJ) {
        return this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z + this.d
      }
      copyFromPoints(JJ, ZJ, cJ) {
        const eJ = ZJ.x - JJ.x,
          sJ = ZJ.y - JJ.y,
          nJ = ZJ.z - JJ.z,
          WJ = cJ.x - JJ.x,
          PJ = cJ.y - JJ.y,
          xJ = cJ.z - JJ.z,
          FJ = sJ * xJ - nJ * PJ,
          iJ = nJ * WJ - eJ * xJ,
          hJ = eJ * PJ - sJ * WJ,
          SJ = Math.sqrt(FJ * FJ + iJ * iJ + hJ * hJ);
        let RJ;
        return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
      }
      isFrontFacingTo(JJ, ZJ) {
        return eJ.o.Dot(this.normal, JJ) <= ZJ
      }
      signedDistanceTo(JJ) {
        return eJ.o.Dot(JJ, this.normal) + this.d
      }
      static FromArray(JJ) {
        return new sJ(JJ[0], JJ[1], JJ[2], JJ[3])
      }
      static FromPoints(JJ, ZJ, cJ) {
        const eJ = new sJ(0, 0, 0, 0);
        return eJ.copyFromPoints(JJ, ZJ, cJ), eJ
      }
      static FromPositionAndNormal(JJ, ZJ) {
        const cJ = new sJ(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(JJ, ZJ, cJ)
      }
      static FromPositionAndNormalToRef(JJ, ZJ, cJ) {
        return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
      }
      static SignedDistanceToPlaneFromPositionAndNormal(JJ, ZJ, cJ) {
        const sJ = -(ZJ.x * JJ.x + ZJ.y * JJ.y + ZJ.z * JJ.z);
        return eJ.o.Dot(cJ, ZJ) + sJ
      }
    }
    sJ._TmpMatrix = eJ.e.Identity()
  },
  39584: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.x = JJ, this.y = ZJ, this.width = cJ, this.height = eJ
      }
      toGlobal(JJ, ZJ) {
        return new eJ(this.x * JJ, this.y * ZJ, this.width * JJ, this.height * ZJ)
      }
      toGlobalToRef(JJ, ZJ, cJ) {
        return cJ.x = this.x * JJ, cJ.y = this.y * ZJ, cJ.width = this.width * JJ, cJ.height = this.height * ZJ, this
      }
      clone() {
        return new eJ(this.x, this.y, this.width, this.height)
      }
    }
  },
  40249: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256);
    const sJ = (JJ, ZJ, cJ) => JJ ? JJ.getClassName && "Mesh" === JJ.getClassName() ? null : !JJ.getClassName || "SubMesh" !== JJ.getClassName() && "PhysicsBody" !== JJ.getClassName() ? JJ.clone ? JJ.clone() : Array.isArray(JJ) ? JJ.slice() : cJ && "object" === typeof JJ ? {
      ...JJ
    } : null : JJ.clone(ZJ) : null;
    class nJ {
      static DeepCopy(JJ, ZJ, cJ, nJ) {
        let WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PJ = function(JJ) {
          const ZJ = [];
          do {
            const cJ = Object.getOwnPropertyNames(JJ);
            for (const JJ of cJ) - 1 === ZJ.indexOf(JJ) && ZJ.push(JJ)
          } while (JJ = Object.getPrototypeOf(JJ));
          return ZJ
        }(JJ);
        for (const FJ of PJ) {
          if ("_" === FJ[0] && (!nJ || -1 === nJ.indexOf(FJ))) continue;
          if (FJ.endsWith("Observable")) continue;
          if (cJ && -1 !== cJ.indexOf(FJ)) continue;
          const PJ = JJ[FJ],
            iJ = typeof PJ;
          if ("function" !== iJ) try {
            if ("object" === iJ)
              if (PJ instanceof Uint8Array) ZJ[FJ] = Uint8Array.from(PJ);
              else if (PJ instanceof Array) {
              if (ZJ[FJ] = [], PJ.length > 0)
                if ("object" == typeof PJ[0])
                  for (let JJ = 0; JJ < PJ.length; JJ++) {
                    const cJ = sJ(PJ[JJ], ZJ, WJ); - 1 === ZJ[FJ].indexOf(cJ) && ZJ[FJ].push(cJ)
                  } else ZJ[FJ] = PJ.slice(0)
            } else ZJ[FJ] = sJ(PJ, ZJ, WJ);
            else ZJ[FJ] = PJ
          } catch (xJ) {
            eJ.b.Warn(xJ.message)
          }
        }
      }
    }
  },
  39407: (JJ, ZJ, cJ) => {
    function eJ() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (JJ => {
        const ZJ = 16 * Math.random() | 0;
        return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
      }))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  40256: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      static _CheckLimit(JJ, ZJ) {
        let cJ = eJ._LogLimitOutputs[JJ];
        return cJ ? cJ.current++ : (cJ = {
          limit: ZJ,
          current: 1
        }, eJ._LogLimitOutputs[JJ] = cJ), cJ.current <= cJ.limit
      }
      static _GenerateLimitMessage(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const cJ = eJ._LogLimitOutputs[JJ];
        if (!cJ || !eJ.MessageLimitReached) return;
        const sJ = this._Levels[ZJ];
        cJ.current === cJ.limit && eJ[sJ.name](eJ.MessageLimitReached.replace(/%LIMIT%/g, "" + cJ.limit).replace(/%TYPE%/g, sJ.name ?? ""))
      }
      static _AddLogEntry(JJ) {
        eJ._LogCache = JJ + eJ._LogCache, eJ.OnNewCacheEntry && eJ.OnNewCacheEntry(JJ)
      }
      static _FormatMessage(JJ) {
        const ZJ = JJ => JJ < 10 ? "0" + JJ : "" + JJ,
          cJ = new Date;
        return "[" + ZJ(cJ.getHours()) + ":" + ZJ(cJ.getMinutes()) + ":" + ZJ(cJ.getSeconds()) + "]: " + JJ
      }
      static _LogDisabled(JJ, ZJ) {}
      static _LogEnabled() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const sJ = Array.isArray(ZJ) ? ZJ[0] : ZJ;
        if (void 0 !== cJ && !eJ._CheckLimit(sJ, cJ)) return;
        const nJ = eJ._FormatMessage(sJ),
          WJ = this._Levels[JJ],
          PJ = Array.isArray(ZJ) ? ZJ.slice(1) : [];
        WJ.logFunc && WJ.logFunc("BJS - " + nJ, ...PJ);
        const xJ = `<div style='color:${WJ.color}'>${nJ}</div><br>`;
        eJ._AddLogEntry(xJ), eJ._GenerateLimitMessage(sJ, JJ)
      }
      static get LogCache() {
        return eJ._LogCache
      }
      static ClearLogCache() {
        eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ.errorsCount = 0
      }
      static set LogLevels(JJ) {
        eJ.Log = eJ._LogDisabled, eJ.Warn = eJ._LogDisabled, eJ.Error = eJ._LogDisabled;
        const ZJ = [eJ.MessageLogLevel, eJ.WarningLogLevel, eJ.ErrorLogLevel];
        for (const cJ of ZJ)
          if ((JJ & cJ) === cJ) {
            const JJ = this._Levels[cJ];
            eJ[JJ.name] = eJ._LogEnabled.bind(eJ, cJ)
          }
      }
    }
    eJ.NoneLogLevel = 0, eJ.MessageLogLevel = 1, eJ.WarningLogLevel = 2, eJ.ErrorLogLevel = 4, eJ.AllLogLevel = 7, eJ.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ._Levels = [{}, {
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
    }], eJ.errorsCount = 0, eJ.Log = eJ._LogEnabled.bind(eJ, eJ.MessageLogLevel), eJ.Warn = eJ._LogEnabled.bind(eJ, eJ.WarningLogLevel), eJ.Error = eJ._LogEnabled.bind(eJ, eJ.ErrorLogLevel)
  },
  64876: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CreateScreenshot: () => MJ,
      CreateScreenshotAsync: () => YJ,
      CreateScreenshotForFrameGraphAsync: () => lJ,
      CreateScreenshotUsingRenderTarget: () => OJ,
      CreateScreenshotUsingRenderTargetAsync: () => KJ,
      CreateScreenshotWithResizeAsync: () => uJ,
      RegisterScreenshotTools: () => BJ,
      ScreenshotTools: () => yJ
    });
    var eJ = cJ(42449),
      sJ = cJ(54413),
      nJ = cJ(54390),
      WJ = cJ(41968),
      PJ = cJ(54393),
      xJ = cJ(38604),
      FJ = cJ(38579);
    class iJ extends PJ.e {
      static _GetDefines(JJ) {
        if (!JJ) return null;
        return JJ.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(JJ, ZJ) {
        JJ ? (this._webGPUReady = !0, ZJ.push(Promise.all([cJ.e(693).then((() => cJ(65112))), cJ.e(694).then((() => cJ(65120)))]))) : ZJ.push(Promise.all([cJ.e(695).then((() => cJ(65127))), cJ.e(696).then((() => cJ(65132)))]))
      }
      constructor(JJ) {
        const ZJ = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: JJ,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || xJ.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: iJ.VertexUrl,
          fragmentShader: iJ.FragmentUrl,
          uniforms: iJ.Uniforms
        };
        super({
          ...ZJ,
          defines: iJ._GetDefines(ZJ.engine)
        }), this.texelSize = new FJ.n(0, 0)
      }
      bind() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(JJ), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    iJ.VertexUrl = "fxaa", iJ.FragmentUrl = "fxaa", iJ.Uniforms = ["texelSize"];
    class hJ extends nJ.d {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sJ = arguments.length > 3 ? arguments[3] : void 0,
          nJ = arguments.length > 4 ? arguments[4] : void 0,
          WJ = arguments.length > 5 ? arguments[5] : void 0,
          PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const xJ = {
          uniforms: iJ.Uniforms,
          size: "number" === typeof ZJ ? ZJ : void 0,
          camera: cJ,
          samplingMode: sJ || eJ.f.BILINEAR_SAMPLINGMODE,
          engine: nJ,
          reusable: WJ,
          textureType: PJ,
          ...ZJ
        };
        super(JJ, iJ.FragmentUrl, {
          effectWrapper: "number" !== typeof ZJ && ZJ.effectWrapper ? void 0 : new iJ(JJ, nJ, xJ),
          ...xJ
        }), this.onApplyObservable.add((JJ => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(JJ, ZJ, cJ, eJ) {
        return WJ.e.Parse((() => new hJ(JJ.name, JJ.options, ZJ, JJ.renderTargetSamplingMode, cJ.TC(), JJ.reusable)), JJ, cJ, eJ)
      }
    }
    var SJ = cJ(40256),
      RJ = cJ(42042),
      CJ = cJ(54424),
      tJ = cJ(54407),
      gJ = cJ(41849);
    const pJ = 0;
    class qJ {
      constructor(JJ, ZJ, cJ) {
        this.name = JJ, this._parentTask = ZJ, this._context = cJ, this.disabled = !1
      }
      setInitializeFunc(JJ) {
        this._initFunc = JJ
      }
      setExecuteFunc(JJ) {
        this._executeFunc = JJ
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
    class jJ extends qJ {
      static IsObjectListPass(JJ) {
        return void 0 !== JJ.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(JJ) {
        this._objectList = JJ
      }
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, cJ), this._engine = eJ
      }
      _isValid() {
        const JJ = super._isValid();
        return JJ || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class IJ extends qJ {
      static IsRenderPass(JJ) {
        return void 0 !== JJ.setRenderTarget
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
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, cJ), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = eJ
      }
      setRenderTarget(JJ) {
        this._renderTarget = JJ
      }
      setRenderTargetDepth(JJ) {
        this._renderTargetDepth = JJ
      }
      addDependencies(JJ) {
        if (void 0 !== JJ)
          if (Array.isArray(JJ))
            for (const ZJ of JJ) this._dependencies.add(ZJ);
          else this._dependencies.add(JJ)
      }
      collectDependencies(JJ) {
        const ZJ = this._dependencies.keys();
        for (let cJ = ZJ.next(); !0 !== cJ.done; cJ = ZJ.next()) JJ.add(cJ.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const cJ of this._renderTarget) void 0 !== cJ && JJ.add(cJ);
          else JJ.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && JJ.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(JJ) {
        const ZJ = this.frameGraphRenderTarget.renderTargetWrapper;
        if (ZJ)
          for (const cJ of JJ) ZJ.setLayerAndFaceIndex(cJ.targetIndex, cJ.layerIndex, cJ.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const JJ = super._isValid();
        return JJ || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var wJ = cJ(38612);
    class LJ {
      get name() {
        return this._name
      }
      set name(JJ) {
        this._name = JJ
      }
      get disabled() {
        return this._disabled
      }
      set disabled(JJ) {
        this._disabled = JJ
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
      constructor(JJ, ZJ) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new wJ.e, this.onBeforeTaskExecute = new wJ.e, this.onAfterTaskExecute = new wJ.e, this.name = JJ, this._frameGraph = ZJ, this._reset()
      }
      _reset() {
        for (const JJ of this._passes) JJ._dispose();
        for (const JJ of this._passesDisabled) JJ._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(JJ, ZJ) {
        ZJ ? this._passesDisabled.push(JJ) : this._passes.push(JJ)
      }
      _checkTask() {
        let JJ, ZJ = null,
          cJ = null;
        for (const PJ of this._passes) {
          const eJ = PJ._isValid();
          if (eJ) throw new Error(`Pass "${PJ.name}" is not valid. ${eJ}`);
          if (IJ.IsRenderPass(PJ)) {
            const JJ = Array.isArray(PJ.renderTarget) ? PJ.renderTarget : [PJ.renderTarget];
            ZJ = [];
            for (const cJ of JJ) void 0 !== cJ && ZJ.push(this._frameGraph.textureManager.getTextureFromHandle(cJ));
            cJ = void 0 !== PJ.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(PJ.renderTargetDepth) : null
          } else jJ.IsObjectListPass(PJ) && (JJ = PJ.objectList)
        }
        let eJ, sJ = null,
          nJ = [],
          WJ = null;
        for (const PJ of this._passesDisabled) {
          const JJ = PJ._isValid();
          if (JJ) throw new Error(`Pass "${PJ.name}" is not valid. ${JJ}`);
          if (IJ.IsRenderPass(PJ)) {
            const JJ = Array.isArray(PJ.renderTarget) ? PJ.renderTarget : [PJ.renderTarget];
            sJ = [];
            for (const ZJ of JJ) void 0 !== ZJ && sJ.push(this._frameGraph.textureManager.getTextureFromHandle(ZJ));
            nJ = JJ, WJ = void 0 !== PJ.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(PJ.renderTargetDepth) : null
          } else jJ.IsObjectListPass(PJ) && (eJ = PJ.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(ZJ, sJ)) {
            let JJ = !0;
            for (const ZJ of nJ)
              if (void 0 !== ZJ && !this._frameGraph.textureManager.isHistoryTexture(ZJ)) {
                JJ = !1;
                break
              } if (!JJ) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (cJ !== WJ && null !== WJ) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (JJ !== eJ && null !== eJ) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const JJ = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const ZJ of JJ) ZJ._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const JJ of this._passes) JJ._initialize();
          for (const JJ of this._passesDisabled) JJ._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(JJ, ZJ) {
        if (null === JJ || null === ZJ) return JJ === ZJ;
        if (JJ.length !== ZJ.length) return !1;
        for (let cJ = 0; cJ < JJ.length; cJ++)
          if (JJ[cJ] !== ZJ[cJ]) return !1;
        return !0
      }
    }
    class AJ extends LJ {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(JJ) {
        this.postProcess.alphaMode = JJ
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = cJ, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const eJ = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (eJ && (eJ.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, eJ), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), eJ) {
          const JJ = this._frameGraph.textureManager.getTextureAbsoluteDimensions(eJ);
          this._sourceWidth = JJ.width, this._sourceHeight = JJ.height
        }
        const sJ = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = sJ.size.width, this._outputHeight = sJ.size.height;
        const nJ = this._frameGraph.addRenderPass(this.name);
        if (nJ.depthReadOnly = this.depthReadOnly, nJ.stencilReadOnly = this.stencilReadOnly, nJ.addDependencies(this.sourceTexture), nJ.setRenderTarget(this.outputTexture), nJ.setRenderTargetDepth(this.depthAttachmentTexture), nJ.setExecuteFunc((JJ => {
            JJ.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && JJ.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), ZJ?.(JJ), this.viewport && JJ.setViewport(this.viewport), JJ.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && JJ.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), cJ?.(JJ), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), JJ.restoreDefaultFramebuffer(), JJ.popDebugGroup()
          })), !JJ) {
          const JJ = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          JJ.depthReadOnly = this.depthReadOnly, JJ.stencilReadOnly = this.stencilReadOnly, JJ.addDependencies(this.sourceTexture), JJ.setRenderTarget(this.outputTexture), JJ.setRenderTargetDepth(this.depthAttachmentTexture), JJ.setExecuteFunc((JJ => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && JJ.setViewport(this.viewport), JJ.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return nJ
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class bJ extends AJ {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, cJ || new iJ(JJ, ZJ.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const eJ = super.record(JJ, ZJ, cJ);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, eJ
      }
    }
    var EJ = cJ(54416);
    class HJ extends AJ {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, cJ || new EJ.f(JJ, ZJ.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var aJ = cJ(42035),
      vJ = cJ(42123),
      zJ = cJ(42083),
      QJ = cJ(42205),
      VJ = cJ(38702);
    class GJ {
      getRenderCamera(JJ) {
        if (this._renderCamera) return this._renderCamera;
        {
          let ZJ;
          return ZJ = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, JJ && ZJ && ZJ.isRigCamera ? ZJ.rigParent : ZJ
        }
      }
      setRenderCamera(JJ) {
        this._renderCamera = JJ
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new QJ.d("shared gizmo light", new FJ.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = VJ.b.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == GJ._DefaultUtilityLayer ? GJ._CreateDefaultUtilityLayerFromScene(xJ.d.LastCreatedScene) : GJ._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(JJ) {
        return GJ._DefaultUtilityLayer = new GJ(JJ), GJ._DefaultUtilityLayer.originalScene.XM.addOnce((() => {
          GJ._DefaultUtilityLayer = null
        })), GJ._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == GJ._DefaultKeepDepthUtilityLayer ? GJ._CreateDefaultKeepUtilityLayerFromScene(xJ.d.LastCreatedScene) : GJ._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(JJ) {
        return GJ._DefaultKeepDepthUtilityLayer = new GJ(JJ), GJ._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, GJ._DefaultKeepDepthUtilityLayer.originalScene.XM.addOnce((() => {
          GJ._DefaultKeepDepthUtilityLayer = null
        })), GJ._DefaultKeepDepthUtilityLayer
      }
      constructor(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = JJ, this.handleEvents = ZJ, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new wJ.e, this.utilityLayerScene = new aJ.h(JJ.TC(), {
          virtual: !0,
          useFloatingOrigin: JJ.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = JJ.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), ZJ && (this._originalPointerObserver = JJ.onPrePointerObservable.add((ZJ => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && ZJ.type !== vJ.c.POINTERMOVE && ZJ.type !== vJ.c.POINTERUP && ZJ.type !== vJ.c.POINTERDOWN && ZJ.type !== vJ.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = JJ.pointerX, this.utilityLayerScene.pointerY = JJ.pointerY;
          const cJ = ZJ.event;
          if (JJ.isPointerCaptured(cJ.pointerId)) return void(this._pointerCaptures[cJ.pointerId] = !1);
          const eJ = cJ => {
              let eJ;
              if (ZJ.nearInteractionPickingInfo) eJ = ZJ.nearInteractionPickingInfo.pickedMesh.rM() == cJ ? ZJ.nearInteractionPickingInfo : new zJ.b;
              else if (cJ !== this.utilityLayerScene && ZJ.originalPickingInfo) eJ = ZJ.originalPickingInfo;
              else {
                let sJ = null;
                this._renderCamera && (sJ = cJ._activeCamera, cJ._activeCamera = this._renderCamera, ZJ.ray = null), eJ = ZJ.ray ? cJ.pickWithRay(ZJ.ray) : cJ.GR(JJ.pointerX, JJ.pointerY), sJ && (cJ._activeCamera = sJ)
              }
              return eJ
            },
            sJ = eJ(this.utilityLayerScene);
          if (!ZJ.ray && sJ && (ZJ.ray = sJ.ray), ZJ.originalPickingInfo?.aimTransform && sJ && (sJ.aimTransform = ZJ.originalPickingInfo.aimTransform, sJ.gripTransform = ZJ.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(ZJ), this.onlyCheckPointerDownEvents && ZJ.type != vJ.c.POINTERDOWN) return ZJ.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new vJ.f(ZJ.type, ZJ.event, sJ), ZJ.type), void(ZJ.type === vJ.c.POINTERUP && this._pointerCaptures[cJ.pointerId] && (this._pointerCaptures[cJ.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) sJ && sJ.hit && (ZJ.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new vJ.f(ZJ.type, ZJ.event, sJ), ZJ.type), ZJ.skipOnPointerObservable = !0);
          else {
            const cJ = eJ(JJ),
              nJ = ZJ.event;
            cJ && sJ && (0 === sJ.distance && cJ.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(cJ.pickedMesh) ? (this._notifyObservers(ZJ, cJ, nJ), ZJ.skipOnPointerObservable = !0) : ZJ.type === vJ.c.POINTERDOWN ? (this._pointerCaptures[nJ.pointerId] = !0, this._notifyObservers(ZJ, cJ, nJ)) : ZJ.type !== vJ.c.POINTERMOVE && ZJ.type !== vJ.c.POINTERUP || (this._lastPointerEvents[nJ.pointerId] && (this.onPointerOutObservable.notifyObservers(nJ.pointerId), delete this._lastPointerEvents[nJ.pointerId]), this._notifyObservers(ZJ, cJ, nJ)) : !this._pointerCaptures[nJ.pointerId] && (sJ.distance < cJ.distance || 0 === cJ.distance) ? (this._notifyObservers(ZJ, sJ, nJ), ZJ.skipOnPointerObservable || (ZJ.skipOnPointerObservable = sJ.distance > 0)) : !this._pointerCaptures[nJ.pointerId] && sJ.distance >= cJ.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(cJ.pickedMesh) ? (this._notifyObservers(ZJ, cJ, nJ), ZJ.skipOnPointerObservable = !0) : (ZJ.type !== vJ.c.POINTERMOVE && ZJ.type !== vJ.c.POINTERUP || this._lastPointerEvents[nJ.pointerId] && (this.onPointerOutObservable.notifyObservers(nJ.pointerId), delete this._lastPointerEvents[nJ.pointerId]), this._notifyObservers(ZJ, sJ, nJ))), ZJ.type === vJ.c.POINTERUP && this._pointerCaptures[nJ.pointerId] && (this._pointerCaptures[nJ.pointerId] = !1))
          }
        })), this._originalPointerObserver && JJ.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, cJ || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((JJ => {
          this.shouldRender && JJ == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.XM.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(JJ, ZJ, cJ) {
        JJ.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new vJ.f(JJ.type, JJ.event, ZJ), JJ.type), this._lastPointerEvents[cJ.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const JJ = this.utilityLayerScene.activeCamera.rM(),
            ZJ = this.utilityLayerScene.activeCamera;
          ZJ._scene = this.utilityLayerScene, ZJ.leftCamera && (ZJ.leftCamera._scene = this.utilityLayerScene), ZJ.rightCamera && (ZJ.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), ZJ._scene = JJ, ZJ.leftCamera && (ZJ.leftCamera._scene = JJ), ZJ.rightCamera && (ZJ.rightCamera._scene = JJ)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.XM.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    GJ._DefaultUtilityLayer = null, GJ._DefaultKeepDepthUtilityLayer = null;
    const kJ = {
      FindMainCamera: function(JJ) {
        return JJ.findMainCamera()
      },
      FindMainObjectRenderer: function(JJ) {
        return JJ.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = JJ.hg,
          eJ = new GJ(cJ, ZJ, !0);
        eJ.utilityLayerScene.activeCamera = cJ.activeCamera;
        let sJ = kJ.FindMainCamera(cJ.frameGraph);
        !sJ && cJ.cameras.length > 0 && (sJ = cJ.cameras[0]), sJ && (eJ.setRenderCamera(sJ), eJ.utilityLayerScene.activeCamera = sJ);
        const nJ = cJ.onAfterRenderObservable.add((() => {
          eJ.render()
        }));
        return eJ.utilityLayerScene.XM.addOnce((() => {
          cJ.onAfterRenderObservable.remove(nJ)
        })), eJ
      }
    };
    let dJ = null;

    function MJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WJ = arguments.length > 6 ? arguments[6] : void 0,
        PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: FJ,
        width: iJ
      } = NJ(JJ, ZJ, cJ);
      if (!FJ || !iJ) return void SJ.b.Error("Invalid 'size' parameter !");
      const hJ = ZJ.rM();
      let CJ = hJ.activeCamera !== ZJ;
      if (hJ.frameGraph) {
        const JJ = kJ.FindMainObjectRenderer(hJ.frameGraph);
        JJ && (CJ = JJ.camera !== ZJ)
      }
      CJ ? OJ(JJ, ZJ, cJ, (JJ => {
        if (nJ) {
          const ZJ = new Blob([JJ]);
          RJ.h.DownloadBlob(ZJ), eJ && eJ("")
        } else eJ && eJ(JJ)
      }), sJ, 1, JJ.getCreationOptions().antialias, void 0, void 0, void 0, void 0, WJ) : JJ.onEndFrameObservable.addOnce((() => {
        dJ || (dJ = document.createElement("canvas")), dJ.width = iJ, dJ.height = FJ;
        const ZJ = dJ.getContext("2d"),
          cJ = JJ.getRenderingCanvas();
        if (!ZJ || !cJ) return void SJ.b.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const CJ = cJ.width,
          tJ = cJ.height,
          gJ = dJ.width,
          pJ = dJ.height,
          qJ = gJ / CJ,
          jJ = pJ / tJ,
          IJ = PJ ? Math.max(qJ, jJ) : Math.min(qJ, jJ),
          wJ = CJ * IJ,
          LJ = tJ * IJ,
          AJ = (gJ - wJ) / 2,
          bJ = (pJ - LJ) / 2;
        ZJ.save(), ZJ.fillStyle = xJ ? hJ.clearColor.toHexString() : "rgba(0, 0, 0, 0)", ZJ.fillRect(0, 0, iJ, FJ), ZJ.restore(), ZJ.drawImage(cJ, 0, 0, CJ, tJ, AJ, bJ, wJ, LJ), nJ ? (RJ.h.EncodeScreenshotCanvasData(dJ, void 0, sJ, void 0, WJ), eJ && eJ("")) : RJ.h.EncodeScreenshotCanvasData(dJ, eJ, sJ, void 0, WJ)
      }))
    }
    async function YJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sJ = arguments.length > 4 ? arguments[4] : void 0,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((xJ, FJ) => {
        MJ(JJ, ZJ, cJ, (JJ => {
          "undefined" !== typeof JJ ? xJ(JJ) : FJ(new Error("Data is undefined"))
        }), eJ, PJ, sJ, nJ, WJ)
      }))
    }
    async function uJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        nJ = arguments.length > 5 ? arguments[5] : void 0,
        WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((PJ => {
        MJ(JJ, ZJ, {
          width: cJ,
          height: eJ
        }, (() => {
          PJ()
        }), sJ, !0, nJ, WJ)
      }))
    }

    function OJ(JJ, ZJ, nJ, WJ) {
      let PJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        xJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        FJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        iJ = arguments.length > 7 ? arguments[7] : void 0,
        RJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        pJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        qJ = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        jJ = arguments.length > 11 ? arguments[11] : void 0,
        IJ = arguments.length > 12 ? arguments[12] : void 0,
        wJ = arguments.length > 13 ? arguments[13] : void 0,
        LJ = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        AJ = arguments.length > 15 ? arguments[15] : void 0;
      const bJ = ZJ.rM();
      if (bJ.frameGraph) return void lJ(bJ.frameGraph, ZJ, nJ, PJ, xJ, FJ, iJ, jJ, wJ, !WJ).then((JJ => {
        WJ && WJ(JJ)
      }));
      const {
        height: EJ,
        width: HJ,
        finalWidth: aJ,
        finalHeight: vJ
      } = NJ(JJ, ZJ, nJ), zJ = {
        width: HJ,
        height: EJ
      };
      if (!EJ || !HJ) return void SJ.b.Error("Invalid 'size' parameter !");
      JJ.skipFrameRender = !0;
      const QJ = JJ.getRenderWidth,
        VJ = JJ.getRenderHeight;
      JJ.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && JJ._currentRenderTarget ? JJ._currentRenderTarget.width : HJ
      }, JJ.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && JJ._currentRenderTarget ? JJ._currentRenderTarget.height : EJ
      }, JJ.onResizeObservable.hasObservers() && JJ.onResizeObservable.notifyObservers(JJ);
      const GJ = new sJ.d("screenShot", zJ, bJ, !1, !1, 0, !1, eJ.f.BILINEAR_SAMPLINGMODE, void 0, pJ, void 0, void 0, void 0, xJ);
      GJ.renderList = bJ.meshes.slice(), GJ.samples = xJ, GJ.renderSprites = RJ, GJ.activeCamera = ZJ, GJ.forceLayerMaskCheck = qJ, IJ?.(GJ);
      const kJ = wJ || CJ.DumpData,
        dJ = () => {
          bJ.incrementRenderId(), bJ.resetCachedMaterial(), (0, gJ.f)((() => GJ.isReadyForRendering() && ZJ.isReady(!0)), (() => {
            JJ.onEndFrameObservable.addOnce((() => {
              aJ === HJ && vJ === EJ ? GJ.readPixels(void 0, void 0, void 0, !1).then((JJ => {
                kJ(HJ, EJ, JJ, WJ, PJ, iJ, !0, void 0, jJ), GJ.dispose()
              })) : (JJ.isWebGPU ? cJ.e(689).then((() => cJ(65060))) : cJ.e(690).then((() => cJ(65068)))).then((async () => await (0, tJ.c)("pass", GJ.getInternalTexture(), bJ, void 0, void 0, void 0, aJ, vJ).then((ZJ => {
                JJ._readTexturePixels(ZJ, aJ, vJ, -1, 0, null, !0, !1, 0, 0).then((JJ => {
                  kJ(aJ, vJ, JJ, WJ, PJ, iJ, !0, void 0, jJ), ZJ.dispose()
                }))
              }))))
            })), bJ.incrementRenderId(), bJ.resetCachedMaterial();
            const eJ = bJ.activeCamera,
              sJ = bJ.activeCameras,
              nJ = ZJ.outputRenderTarget,
              xJ = bJ.spritesEnabled;
            bJ.activeCamera = ZJ, bJ.activeCameras = null, ZJ.outputRenderTarget = GJ, bJ.spritesEnabled = RJ;
            const FJ = bJ.meshes;
            bJ.meshes = GJ.renderList || bJ.meshes;
            try {
              bJ.render()
            } finally {
              bJ.activeCamera = eJ, bJ.activeCameras = sJ, ZJ.outputRenderTarget = nJ, bJ.spritesEnabled = xJ, bJ.meshes = FJ, JJ.getRenderWidth = QJ, JJ.getRenderHeight = VJ, JJ.onResizeObservable.hasObservers() && JJ.onResizeObservable.notifyObservers(JJ), ZJ.getProjectionMatrix(!0), JJ.skipFrameRender = !1
            }
          }), (() => {
            JJ.skipFrameRender = !1, JJ.getRenderWidth = QJ, JJ.getRenderHeight = VJ, AJ?.()
          }), void 0, LJ)
        };
      if (FJ) {
        const JJ = new hJ("antialiasing", 1, bJ.activeCamera);
        GJ.addPostProcess(JJ), JJ.autoClear = !0, JJ.onEffectCreatedObservable.addOnce((JJ => {
          JJ.isReady() ? dJ() : JJ.onCompiled = () => {
            dJ()
          }
        }))
      } else dJ()
    }
    async function KJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WJ = arguments.length > 6 ? arguments[6] : void 0,
        PJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        FJ = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        iJ = arguments.length > 10 ? arguments[10] : void 0,
        hJ = arguments.length > 11 ? arguments[11] : void 0,
        SJ = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((RJ, CJ) => {
        OJ(JJ, ZJ, cJ, (JJ => {
          "undefined" !== typeof JJ ? RJ(JJ) : CJ(new Error("Data is undefined"))
        }), eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ)
      }))
    }
    async function lJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        WJ = arguments.length > 6 ? arguments[6] : void 0,
        PJ = arguments.length > 7 ? arguments[7] : void 0,
        xJ = arguments.length > 8 ? arguments[8] : void 0,
        FJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        iJ = arguments.length > 10 ? arguments[10] : void 0;
      const hJ = JJ.engine,
        SJ = JJ.textureManager,
        {
          height: RJ,
          width: tJ,
          finalWidth: gJ,
          finalHeight: qJ
        } = NJ(hJ, ZJ, cJ),
        jJ = {
          width: tJ,
          height: RJ
        },
        IJ = xJ || CJ.DumpData,
        wJ = JJ.tasks,
        LJ = wJ.length,
        AJ = JJ.pausedExecution,
        EJ = hJ.getCaps().parallelShaderCompile;
      SJ.setBackBufferTextures(0, 0, {
        size: jJ,
        options: {
          createMipMaps: !1,
          samples: sJ,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: jJ,
        options: {
          createMipMaps: !1,
          samples: sJ,
          types: [0],
          formats: [hJ.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let aJ = pJ;
      if (nJ) {
        const ZJ = new bJ("fxaa", JJ);
        ZJ.sourceTexture = aJ, aJ = ZJ.outputTexture, JJ.addTask(ZJ)
      }
      if (gJ !== tJ || qJ !== RJ) {
        const ZJ = new HJ("pass", JJ);
        ZJ.sourceTexture = aJ, ZJ.targetTexture = JJ.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: gJ,
            height: qJ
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
        }), aJ = ZJ.outputTexture, JJ.addTask(ZJ)
      }
      const vJ = kJ.FindMainObjectRenderer(JJ);
      let zJ = null;
      vJ && (zJ = vJ.camera, vJ.camera = ZJ), hJ.getCaps().parallelShaderCompile = void 0, await JJ.buildAsync();
      const QJ = iJ ?? (SJ.hasHistoryTextures ? 32 : 1);
      for (let CJ = 0; CJ < QJ; ++CJ) JJ.execute();
      JJ.pausedExecution = !0, hJ.getCaps().parallelShaderCompile = EJ;
      for (let CJ = LJ; CJ < wJ.length; ++CJ) JJ.tasks[CJ].dispose();
      JJ.tasks.length = LJ, vJ && zJ && (vJ.camera = zJ);
      const VJ = JJ.textureManager.getTextureFromHandle(aJ);
      return VJ.incrementReferences(), SJ.resetBackBufferTextures(), await JJ.buildAsync(), JJ.pausedExecution = AJ, new Promise((JJ => {
        hJ._readTexturePixels(VJ, gJ, qJ, -1, 0, null, !0, !1, 0, 0).then((async ZJ => {
          VJ.dispose(), IJ(gJ, qJ, ZJ, FJ ? void 0 : ZJ => JJ(ZJ), eJ, WJ, !0, void 0, PJ), FJ && JJ(null)
        }))
      }))
    }

    function NJ(JJ, ZJ, cJ) {
      let eJ = 0,
        sJ = 0,
        nJ = 0,
        WJ = 0;
      if ("object" === typeof cJ) {
        const PJ = cJ.precision ? Math.abs(cJ.precision) : 1;
        cJ.width && cJ.height ? (eJ = cJ.height * PJ, sJ = cJ.width * PJ) : cJ.width && !cJ.height ? (sJ = cJ.width * PJ, eJ = Math.round(sJ / JJ.getAspectRatio(ZJ))) : cJ.height && !cJ.width ? (eJ = cJ.height * PJ, sJ = Math.round(eJ * JJ.getAspectRatio(ZJ))) : (sJ = Math.round(JJ.getRenderWidth() * PJ), eJ = Math.round(sJ / JJ.getAspectRatio(ZJ))), cJ.finalWidth && cJ.finalHeight ? (WJ = cJ.finalHeight, nJ = cJ.finalWidth) : cJ.finalWidth && !cJ.finalHeight ? (nJ = cJ.finalWidth, WJ = Math.round(nJ / JJ.getAspectRatio(ZJ))) : cJ.finalHeight && !cJ.finalWidth ? (WJ = cJ.finalHeight, nJ = Math.round(WJ * JJ.getAspectRatio(ZJ))) : (nJ = sJ, WJ = eJ)
      } else isNaN(cJ) || (eJ = cJ, sJ = cJ, nJ = cJ, WJ = cJ);
      return sJ && (sJ = Math.floor(sJ)), eJ && (eJ = Math.floor(eJ)), nJ && (nJ = Math.floor(nJ)), WJ && (WJ = Math.floor(WJ)), {
        height: 0 | eJ,
        width: 0 | sJ,
        finalWidth: 0 | nJ,
        finalHeight: 0 | WJ
      }
    }
    const yJ = {
      CreateScreenshot: MJ,
      CreateScreenshotAsync: YJ,
      CreateScreenshotWithResizeAsync: uJ,
      CreateScreenshotUsingRenderTarget: OJ,
      CreateScreenshotUsingRenderTargetAsync: KJ,
      CreateScreenshotForFrameGraphAsync: lJ
    };
    let DJ = !1;

    function BJ() {
      if (DJ) return;
      DJ = !0;
      RJ.h.CreateScreenshot = MJ, RJ.h.CreateScreenshotAsync = YJ, RJ.h.CreateScreenshotUsingRenderTarget = OJ, RJ.h.CreateScreenshotUsingRenderTargetAsync = KJ
    }
    BJ()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);