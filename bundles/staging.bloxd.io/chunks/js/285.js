export const id = 285;
export const ids = [285, 286];
export const modules = {
  43036: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      f: () => yr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39282),
      Cr = tr(39406),
      br = tr(43042),
      kr = tr(42988),
      Sr = tr(39332);
    let Rr = (() => {
        var rr;
        let Lr, tr, kr = br.e,
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        return rr = class extends kr {
          constructor(rr, Lr, tr, sr) {
            super(rr, tr, sr), this.groundColor = (0, pr.j)(this, Sr, new Cr.d(0, 0, 0)), this.direction = ((0, pr.j)(this, Rr), (0, pr.j)(this, Nr, void 0)), (0, pr.j)(this, yr), this.direction = Lr || Kr.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(rr) {
            return this.direction = Kr.r.Normalize(rr.subtract(Kr.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(rr, Lr) {
            const tr = Kr.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", tr.x, tr.y, tr.z, 0, Lr), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Lr), this
          }
          transferToNodeMaterialEffect(rr, Lr) {
            const tr = Kr.r.Normalize(this.direction);
            return rr.setFloat3(Lr, tr.x, tr.y, tr.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Kr.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return br.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(rr, Lr) {
            rr["HEMILIGHT" + Lr] = !0
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(kr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.o)()], tr = [(0, sr.P)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "groundColor" in rr,
              get: rr => rr.groundColor,
              set: (rr, Lr) => {
                rr.groundColor = Lr
              }
            },
            metadata: Kr
          }, Sr, Rr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: rr => "direction" in rr,
              get: rr => rr.direction,
              set: (rr, Lr) => {
                rr.direction = Lr
              }
            },
            metadata: Kr
          }, Nr, yr), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      Nr = !1;

    function yr() {
      Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_3", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.HemisphericLight", Rr))
    }
  },
  39991: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39997);
    class sr {
      static GetPlanes(rr) {
        const Lr = [];
        for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
        return sr.GetPlanesToRef(rr, Lr), Lr
      }
      static GetNearPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
      }
      static GetFarPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
      }
      static GetLeftPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[0], Lr.normal.y = tr[7] + tr[4], Lr.normal.z = tr[11] + tr[8], Lr.d = tr[15] + tr[12], Lr.normalize()
      }
      static GetRightPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[0], Lr.normal.y = tr[7] - tr[4], Lr.normal.z = tr[11] - tr[8], Lr.d = tr[15] - tr[12], Lr.normalize()
      }
      static GetTopPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[1], Lr.normal.y = tr[7] - tr[5], Lr.normal.z = tr[11] - tr[9], Lr.d = tr[15] - tr[13], Lr.normalize()
      }
      static GetBottomPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[1], Lr.normal.y = tr[7] + tr[5], Lr.normal.z = tr[11] + tr[9], Lr.d = tr[15] + tr[13], Lr.normalize()
      }
      static GetPlanesToRef(rr, Lr) {
        sr.GetNearPlaneToRef(rr, Lr[0]), sr.GetFarPlaneToRef(rr, Lr[1]), sr.GetLeftPlaneToRef(rr, Lr[2]), sr.GetRightPlaneToRef(rr, Lr[3]), sr.GetTopPlaneToRef(rr, Lr[4]), sr.GetBottomPlaneToRef(rr, Lr[5])
      }
      static IsPointInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; tr++)
          if (Lr[tr].dotCoordinate(rr) < 0) return !1;
        return !0
      }
    }
  },
  39997: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(39282);
    class sr {
      constructor(rr, Lr, tr, sr) {
        this.normal = new pr.r(rr, Lr, tr), this.d = sr
      }
      VKr() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let rr = this.normal.getHashCode();
        return rr = 397 * rr ^ this.d, rr
      }
      normalize() {
        const rr = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lr = 0;
        return 0 !== rr && (Lr = 1 / rr), this.normal.x *= Lr, this.normal.y *= Lr, this.normal.z *= Lr, this.d *= Lr, this
      }
      transform(rr) {
        const Lr = sr._TmpMatrix;
        rr.invertToRef(Lr);
        const tr = Lr.m,
          pr = this.normal.x,
          Kr = this.normal.y,
          Cr = this.normal.z,
          br = this.d,
          kr = pr * tr[0] + Kr * tr[1] + Cr * tr[2] + br * tr[3],
          Sr = pr * tr[4] + Kr * tr[5] + Cr * tr[6] + br * tr[7],
          Rr = pr * tr[8] + Kr * tr[9] + Cr * tr[10] + br * tr[11],
          Nr = pr * tr[12] + Kr * tr[13] + Cr * tr[14] + br * tr[15];
        return new sr(kr, Sr, Rr, Nr)
      }
      dotCoordinate(rr) {
        return this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z + this.d
      }
      copyFromPoints(rr, Lr, tr) {
        const pr = Lr.x - rr.x,
          sr = Lr.y - rr.y,
          Kr = Lr.z - rr.z,
          Cr = tr.x - rr.x,
          br = tr.y - rr.y,
          kr = tr.z - rr.z,
          Sr = sr * kr - Kr * br,
          Rr = Kr * Cr - pr * kr,
          Nr = pr * br - sr * Cr,
          yr = Math.sqrt(Sr * Sr + Rr * Rr + Nr * Nr);
        let qr;
        return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
      }
      isFrontFacingTo(rr, Lr) {
        return pr.r.Dot(this.normal, rr) <= Lr
      }
      signedDistanceTo(rr) {
        return pr.r.Dot(rr, this.normal) + this.d
      }
      static FromArray(rr) {
        return new sr(rr[0], rr[1], rr[2], rr[3])
      }
      static FromPoints(rr, Lr, tr) {
        const pr = new sr(0, 0, 0, 0);
        return pr.copyFromPoints(rr, Lr, tr), pr
      }
      static FromPositionAndNormal(rr, Lr) {
        const tr = new sr(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(rr, Lr, tr)
      }
      static FromPositionAndNormalToRef(rr, Lr, tr) {
        return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
      }
      static SignedDistanceToPlaneFromPositionAndNormal(rr, Lr, tr) {
        const sr = -(Lr.x * rr.x + Lr.y * rr.y + Lr.z * rr.z);
        return pr.r.Dot(tr, Lr) + sr
      }
    }
    sr._TmpMatrix = pr.c.Identity()
  },
  40320: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr, Lr, tr, pr) {
        this.x = rr, this.y = Lr, this.width = tr, this.height = pr
      }
      toGlobal(rr, Lr) {
        return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
      }
      toGlobalToRef(rr, Lr, tr) {
        return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
      }
      clone() {
        return new pr(this.x, this.y, this.width, this.height)
      }
    }
  },
  41024: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029);
    const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
      ...rr
    } : null : rr.clone(Lr) : null;
    class Kr {
      static DeepCopy(rr, Lr, tr, Kr) {
        let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const br = function(rr) {
          const Lr = [];
          do {
            const tr = Object.getOwnPropertyNames(rr);
            for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
          } while (rr = Object.getPrototypeOf(rr));
          return Lr
        }(rr);
        for (const Sr of br) {
          if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
          if (Sr.endsWith("Observable")) continue;
          if (tr && -1 !== tr.indexOf(Sr)) continue;
          const br = rr[Sr],
            Rr = typeof br;
          if ("function" !== Rr) try {
            if ("object" === Rr)
              if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
              else if (br instanceof Array) {
              if (Lr[Sr] = [], br.length > 0)
                if ("object" == typeof br[0])
                  for (let rr = 0; rr < br.length; rr++) {
                    const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
                  } else Lr[Sr] = br.slice(0)
            } else Lr[Sr] = sr(br, Lr, Cr);
            else Lr[Sr] = br
          } catch (kr) {
            pr.b.Warn(kr.message)
          }
        }
      }
    }
  },
  40150: (rr, Lr, tr) => {
    function pr() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
        const Lr = 16 * Math.random() | 0;
        return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41029: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static _CheckLimit(rr, Lr) {
        let tr = pr._LogLimitOutputs[rr];
        return tr ? tr.current++ : (tr = {
          limit: Lr,
          current: 1
        }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
      }
      static _GenerateLimitMessage(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const tr = pr._LogLimitOutputs[rr];
        if (!tr || !pr.MessageLimitReached) return;
        const sr = this._Levels[Lr];
        tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
      }
      static _AddLogEntry(rr) {
        pr._LogCache = rr + pr._LogCache, pr.OnNewCacheEntry && pr.OnNewCacheEntry(rr)
      }
      static _FormatMessage(rr) {
        const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
          tr = new Date;
        return "[" + Lr(tr.getHours()) + ":" + Lr(tr.getMinutes()) + ":" + Lr(tr.getSeconds()) + "]: " + rr
      }
      static _LogDisabled(rr, Lr) {}
      static _LogEnabled() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const sr = Array.isArray(Lr) ? Lr[0] : Lr;
        if (void 0 !== tr && !pr._CheckLimit(sr, tr)) return;
        const Kr = pr._FormatMessage(sr),
          Cr = this._Levels[rr],
          br = Array.isArray(Lr) ? Lr.slice(1) : [];
        Cr.logFunc && Cr.logFunc("BJS - " + Kr, ...br);
        const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
        pr._AddLogEntry(kr), pr._GenerateLimitMessage(sr, rr)
      }
      static get LogCache() {
        return pr._LogCache
      }
      static ClearLogCache() {
        pr._LogCache = "", pr._LogLimitOutputs = {}, pr.errorsCount = 0
      }
      static set LogLevels(rr) {
        pr.Log = pr._LogDisabled, pr.Warn = pr._LogDisabled, pr.Error = pr._LogDisabled;
        const Lr = [pr.MessageLogLevel, pr.WarningLogLevel, pr.ErrorLogLevel];
        for (const tr of Lr)
          if ((rr & tr) === tr) {
            const rr = this._Levels[tr];
            pr[rr.name] = pr._LogEnabled.bind(pr, tr)
          }
      }
    }
    pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels = [{}, {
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
    }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
  },
  65495: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CreateScreenshot: () => Jr,
      CreateScreenshotAsync: () => Wr,
      CreateScreenshotForFrameGraphAsync: () => Ar,
      CreateScreenshotUsingRenderTarget: () => or,
      CreateScreenshotUsingRenderTargetAsync: () => Or,
      CreateScreenshotWithResizeAsync: () => Pr,
      RegisterScreenshotTools: () => Mr,
      ScreenshotTools: () => Ir
    });
    var pr = tr(43254),
      sr = tr(55076),
      Kr = tr(55057),
      Cr = tr(42797),
      br = tr(55062),
      kr = tr(39303),
      Sr = tr(39282);
    class Rr extends br.g {
      static _GetDefines(rr) {
        if (!rr) return null;
        return rr.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(rr, Lr) {
        rr ? (this._webGPUReady = !0, Lr.push(Promise.all([tr.e(708).then((() => tr(65716))), tr.e(709).then((() => tr(65723)))]))) : Lr.push(Promise.all([tr.e(710).then((() => tr(65729))), tr.e(711).then((() => tr(65732)))]))
      }
      constructor(rr) {
        const Lr = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: rr,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || kr.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Rr.VertexUrl,
          fragmentShader: Rr.FragmentUrl,
          uniforms: Rr.Uniforms
        };
        super({
          ...Lr,
          defines: Rr._GetDefines(Lr.engine)
        }), this.texelSize = new Sr.n(0, 0)
      }
      bind() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(rr), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Rr.VertexUrl = "fxaa", Rr.FragmentUrl = "fxaa", Rr.Uniforms = ["texelSize"];
    class Nr extends Kr.e {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sr = arguments.length > 3 ? arguments[3] : void 0,
          Kr = arguments.length > 4 ? arguments[4] : void 0,
          Cr = arguments.length > 5 ? arguments[5] : void 0,
          br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const kr = {
          uniforms: Rr.Uniforms,
          size: "number" === typeof Lr ? Lr : void 0,
          camera: tr,
          samplingMode: sr || pr.f.BILINEAR_SAMPLINGMODE,
          engine: Kr,
          reusable: Cr,
          textureType: br,
          ...Lr
        };
        super(rr, Rr.FragmentUrl, {
          effectWrapper: "number" !== typeof Lr && Lr.effectWrapper ? void 0 : new Rr(rr, Kr, kr),
          ...kr
        }), this.onApplyObservable.add((rr => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(rr, Lr, tr, pr) {
        return Cr.e.Parse((() => new Nr(rr.name, rr.options, Lr, rr.renderTargetSamplingMode, tr.zB(), rr.reusable)), rr, tr, pr)
      }
    }
    var yr = tr(41029),
      qr = tr(42866),
      Br = tr(55090),
      ar = tr(55072),
      er = tr(42678);
    const Zr = 0;
    class vr {
      constructor(rr, Lr, tr) {
        this.name = rr, this._parentTask = Lr, this._context = tr, this.disabled = !1
      }
      setInitializeFunc(rr) {
        this._initFunc = rr
      }
      setExecuteFunc(rr) {
        this._executeFunc = rr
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
    class wr extends vr {
      static IsObjectListPass(rr) {
        return void 0 !== rr.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(rr) {
        this._objectList = rr
      }
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, tr), this._engine = pr
      }
      _isValid() {
        const rr = super._isValid();
        return rr || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class xr extends vr {
      static IsRenderPass(rr) {
        return void 0 !== rr.setRenderTarget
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
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, tr), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = pr
      }
      setRenderTarget(rr) {
        this._renderTarget = rr
      }
      setRenderTargetDepth(rr) {
        this._renderTargetDepth = rr
      }
      addDependencies(rr) {
        if (void 0 !== rr)
          if (Array.isArray(rr))
            for (const Lr of rr) this._dependencies.add(Lr);
          else this._dependencies.add(rr)
      }
      collectDependencies(rr) {
        const Lr = this._dependencies.keys();
        for (let tr = Lr.next(); !0 !== tr.done; tr = Lr.next()) rr.add(tr.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const tr of this._renderTarget) void 0 !== tr && rr.add(tr);
          else rr.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && rr.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(rr) {
        const Lr = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Lr)
          for (const tr of rr) Lr.setLayerAndFaceIndex(tr.targetIndex, tr.layerIndex, tr.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const rr = super._isValid();
        return rr || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var jr = tr(39312);
    class gr {
      get name() {
        return this._name
      }
      set name(rr) {
        this._name = rr
      }
      get disabled() {
        return this._disabled
      }
      set disabled(rr) {
        this._disabled = rr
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
      constructor(rr, Lr) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new jr.c, this.onBeforeTaskExecute = new jr.c, this.onAfterTaskExecute = new jr.c, this.name = rr, this._frameGraph = Lr, this._reset()
      }
      _reset() {
        for (const rr of this._passes) rr._dispose();
        for (const rr of this._passesDisabled) rr._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(rr, Lr) {
        Lr ? this._passesDisabled.push(rr) : this._passes.push(rr)
      }
      _checkTask() {
        let rr, Lr = null,
          tr = null;
        for (const br of this._passes) {
          const pr = br._isValid();
          if (pr) throw new Error(`Pass "${br.name}" is not valid. ${pr}`);
          if (xr.IsRenderPass(br)) {
            const rr = Array.isArray(br.renderTarget) ? br.renderTarget : [br.renderTarget];
            Lr = [];
            for (const tr of rr) void 0 !== tr && Lr.push(this._frameGraph.textureManager.getTextureFromHandle(tr));
            tr = void 0 !== br.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(br.renderTargetDepth) : null
          } else wr.IsObjectListPass(br) && (rr = br.objectList)
        }
        let pr, sr = null,
          Kr = [],
          Cr = null;
        for (const br of this._passesDisabled) {
          const rr = br._isValid();
          if (rr) throw new Error(`Pass "${br.name}" is not valid. ${rr}`);
          if (xr.IsRenderPass(br)) {
            const rr = Array.isArray(br.renderTarget) ? br.renderTarget : [br.renderTarget];
            sr = [];
            for (const Lr of rr) void 0 !== Lr && sr.push(this._frameGraph.textureManager.getTextureFromHandle(Lr));
            Kr = rr, Cr = void 0 !== br.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(br.renderTargetDepth) : null
          } else wr.IsObjectListPass(br) && (pr = br.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Lr, sr)) {
            let rr = !0;
            for (const Lr of Kr)
              if (void 0 !== Lr && !this._frameGraph.textureManager.isHistoryTexture(Lr)) {
                rr = !1;
                break
              } if (!rr) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (tr !== Cr && null !== Cr) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (rr !== pr && null !== pr) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const rr = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Lr of rr) Lr._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const rr of this._passes) rr._initialize();
          for (const rr of this._passesDisabled) rr._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(rr, Lr) {
        if (null === rr || null === Lr) return rr === Lr;
        if (rr.length !== Lr.length) return !1;
        for (let tr = 0; tr < rr.length; tr++)
          if (rr[tr] !== Lr[tr]) return !1;
        return !0
      }
    }
    class cr extends gr {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(rr) {
        this.postProcess.alphaMode = rr
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(rr, Lr, tr) {
        super(rr, Lr), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = tr, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const pr = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (pr && (pr.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, pr), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), pr) {
          const rr = this._frameGraph.textureManager.getTextureAbsoluteDimensions(pr);
          this._sourceWidth = rr.width, this._sourceHeight = rr.height
        }
        const sr = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = sr.size.width, this._outputHeight = sr.size.height;
        const Kr = this._frameGraph.addRenderPass(this.name);
        if (Kr.depthReadOnly = this.depthReadOnly, Kr.stencilReadOnly = this.stencilReadOnly, Kr.addDependencies(this.sourceTexture), Kr.setRenderTarget(this.outputTexture), Kr.setRenderTargetDepth(this.depthAttachmentTexture), Kr.setExecuteFunc((rr => {
            rr.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && rr.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Lr?.(rr), this.viewport && rr.setViewport(this.viewport), rr.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && rr.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), tr?.(rr), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), rr.restoreDefaultFramebuffer(), rr.popDebugGroup()
          })), !rr) {
          const rr = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          rr.depthReadOnly = this.depthReadOnly, rr.stencilReadOnly = this.stencilReadOnly, rr.addDependencies(this.sourceTexture), rr.setRenderTarget(this.outputTexture), rr.setRenderTargetDepth(this.depthAttachmentTexture), rr.setExecuteFunc((rr => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && rr.setViewport(this.viewport), rr.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Kr
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class lr extends cr {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr || new Rr(rr, Lr.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = super.record(rr, Lr, tr);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, pr
      }
    }
    var fr = tr(55083);
    class ur extends cr {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr || new fr.e(rr, Lr.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var Hr = tr(42863),
      Er = tr(42940),
      Yr = tr(42903),
      Fr = tr(43036),
      ir = tr(39406);
    class nr {
      getRenderCamera(rr) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Lr;
          return Lr = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, rr && Lr && Lr.isRigCamera ? Lr.rigParent : Lr
        }
      }
      setRenderCamera(rr) {
        this._renderCamera = rr
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Fr.c("shared gizmo light", new Sr.r(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = ir.d.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == nr._DefaultUtilityLayer ? nr._CreateDefaultUtilityLayerFromScene(kr.c.LastCreatedScene) : nr._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(rr) {
        return nr._DefaultUtilityLayer = new nr(rr), nr._DefaultUtilityLayer.originalScene.pM.addOnce((() => {
          nr._DefaultUtilityLayer = null
        })), nr._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == nr._DefaultKeepDepthUtilityLayer ? nr._CreateDefaultKeepUtilityLayerFromScene(kr.c.LastCreatedScene) : nr._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(rr) {
        return nr._DefaultKeepDepthUtilityLayer = new nr(rr), nr._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, nr._DefaultKeepDepthUtilityLayer.originalScene.pM.addOnce((() => {
          nr._DefaultKeepDepthUtilityLayer = null
        })), nr._DefaultKeepDepthUtilityLayer
      }
      constructor(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = rr, this.handleEvents = Lr, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new jr.c, this.utilityLayerScene = new Hr.f(rr.zB(), {
          virtual: !0,
          useFloatingOrigin: rr.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = rr.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Lr && (this._originalPointerObserver = rr.onPrePointerObservable.add((Lr => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Lr.type !== Er.e.POINTERMOVE && Lr.type !== Er.e.POINTERUP && Lr.type !== Er.e.POINTERDOWN && Lr.type !== Er.e.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = rr.pointerX, this.utilityLayerScene.pointerY = rr.pointerY;
          const tr = Lr.event;
          if (rr.isPointerCaptured(tr.pointerId)) return void(this._pointerCaptures[tr.pointerId] = !1);
          const pr = tr => {
              let pr;
              if (Lr.nearInteractionPickingInfo) pr = Lr.nearInteractionPickingInfo.pickedMesh.rM() == tr ? Lr.nearInteractionPickingInfo : new Yr.e;
              else if (tr !== this.utilityLayerScene && Lr.originalPickingInfo) pr = Lr.originalPickingInfo;
              else {
                let sr = null;
                this._renderCamera && (sr = tr._activeCamera, tr._activeCamera = this._renderCamera, Lr.ray = null), pr = Lr.ray ? tr.pickWithRay(Lr.ray) : tr.iq(rr.pointerX, rr.pointerY), sr && (tr._activeCamera = sr)
              }
              return pr
            },
            sr = pr(this.utilityLayerScene);
          if (!Lr.ray && sr && (Lr.ray = sr.ray), Lr.originalPickingInfo?.aimTransform && sr && (sr.aimTransform = Lr.originalPickingInfo.aimTransform, sr.gripTransform = Lr.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Lr), this.onlyCheckPointerDownEvents && Lr.type != Er.e.POINTERDOWN) return Lr.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Er.h(Lr.type, Lr.event, sr), Lr.type), void(Lr.type === Er.e.POINTERUP && this._pointerCaptures[tr.pointerId] && (this._pointerCaptures[tr.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) sr && sr.hit && (Lr.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Er.h(Lr.type, Lr.event, sr), Lr.type), Lr.skipOnPointerObservable = !0);
          else {
            const tr = pr(rr),
              Kr = Lr.event;
            tr && sr && (0 === sr.distance && tr.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(tr.pickedMesh) ? (this._notifyObservers(Lr, tr, Kr), Lr.skipOnPointerObservable = !0) : Lr.type === Er.e.POINTERDOWN ? (this._pointerCaptures[Kr.pointerId] = !0, this._notifyObservers(Lr, tr, Kr)) : Lr.type !== Er.e.POINTERMOVE && Lr.type !== Er.e.POINTERUP || (this._lastPointerEvents[Kr.pointerId] && (this.onPointerOutObservable.notifyObservers(Kr.pointerId), delete this._lastPointerEvents[Kr.pointerId]), this._notifyObservers(Lr, tr, Kr)) : !this._pointerCaptures[Kr.pointerId] && (sr.distance < tr.distance || 0 === tr.distance) ? (this._notifyObservers(Lr, sr, Kr), Lr.skipOnPointerObservable || (Lr.skipOnPointerObservable = sr.distance > 0)) : !this._pointerCaptures[Kr.pointerId] && sr.distance >= tr.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(tr.pickedMesh) ? (this._notifyObservers(Lr, tr, Kr), Lr.skipOnPointerObservable = !0) : (Lr.type !== Er.e.POINTERMOVE && Lr.type !== Er.e.POINTERUP || this._lastPointerEvents[Kr.pointerId] && (this.onPointerOutObservable.notifyObservers(Kr.pointerId), delete this._lastPointerEvents[Kr.pointerId]), this._notifyObservers(Lr, sr, Kr))), Lr.type === Er.e.POINTERUP && this._pointerCaptures[Kr.pointerId] && (this._pointerCaptures[Kr.pointerId] = !1))
          }
        })), this._originalPointerObserver && rr.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, tr || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((rr => {
          this.shouldRender && rr == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.pM.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(rr, Lr, tr) {
        rr.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Er.h(rr.type, rr.event, Lr), rr.type), this._lastPointerEvents[tr.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const rr = this.utilityLayerScene.activeCamera.rM(),
            Lr = this.utilityLayerScene.activeCamera;
          Lr._scene = this.utilityLayerScene, Lr.leftCamera && (Lr.leftCamera._scene = this.utilityLayerScene), Lr.rightCamera && (Lr.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Lr._scene = rr, Lr.leftCamera && (Lr.leftCamera._scene = rr), Lr.rightCamera && (Lr.rightCamera._scene = rr)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.pM.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    nr._DefaultUtilityLayer = null, nr._DefaultKeepDepthUtilityLayer = null;
    const Dr = {
      FindMainCamera: function(rr) {
        return rr.findMainCamera()
      },
      FindMainObjectRenderer: function(rr) {
        return rr.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = rr.Se,
          pr = new nr(tr, Lr, !0);
        pr.utilityLayerScene.activeCamera = tr.activeCamera;
        let sr = Dr.FindMainCamera(tr.frameGraph);
        !sr && tr.cameras.length > 0 && (sr = tr.cameras[0]), sr && (pr.setRenderCamera(sr), pr.utilityLayerScene.activeCamera = sr);
        const Kr = tr.onAfterRenderObservable.add((() => {
          pr.render()
        }));
        return pr.utilityLayerScene.pM.addOnce((() => {
          tr.onAfterRenderObservable.remove(Kr)
        })), pr
      }
    };
    let Tr = null;

    function Jr(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cr = arguments.length > 6 ? arguments[6] : void 0,
        br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: Sr,
        width: Rr
      } = dr(rr, Lr, tr);
      if (!Sr || !Rr) return void yr.b.Error("Invalid 'size' parameter !");
      const Nr = Lr.rM();
      let Br = Nr.activeCamera !== Lr;
      if (Nr.frameGraph) {
        const rr = Dr.FindMainObjectRenderer(Nr.frameGraph);
        rr && (Br = rr.camera !== Lr)
      }
      Br ? or(rr, Lr, tr, (rr => {
        if (Kr) {
          const Lr = new Blob([rr]);
          qr.j.DownloadBlob(Lr), pr && pr("")
        } else pr && pr(rr)
      }), sr, 1, rr.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Cr) : rr.onEndFrameObservable.addOnce((() => {
        Tr || (Tr = document.createElement("canvas")), Tr.width = Rr, Tr.height = Sr;
        const Lr = Tr.getContext("2d"),
          tr = rr.getRenderingCanvas();
        if (!Lr || !tr) return void yr.b.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Br = tr.width,
          ar = tr.height,
          er = Tr.width,
          Zr = Tr.height,
          vr = er / Br,
          wr = Zr / ar,
          xr = br ? Math.max(vr, wr) : Math.min(vr, wr),
          jr = Br * xr,
          gr = ar * xr,
          cr = (er - jr) / 2,
          lr = (Zr - gr) / 2;
        Lr.save(), Lr.fillStyle = kr ? Nr.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Lr.fillRect(0, 0, Rr, Sr), Lr.restore(), Lr.drawImage(tr, 0, 0, Br, ar, cr, lr, jr, gr), Kr ? (qr.j.EncodeScreenshotCanvasData(Tr, void 0, sr, void 0, Cr), pr && pr("")) : qr.j.EncodeScreenshotCanvasData(Tr, pr, sr, void 0, Cr)
      }))
    }
    async function Wr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sr = arguments.length > 4 ? arguments[4] : void 0,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((kr, Sr) => {
        Jr(rr, Lr, tr, (rr => {
          "undefined" !== typeof rr ? kr(rr) : Sr(new Error("Data is undefined"))
        }), pr, br, sr, Kr, Cr)
      }))
    }
    async function Pr(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Kr = arguments.length > 5 ? arguments[5] : void 0,
        Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((br => {
        Jr(rr, Lr, {
          width: tr,
          height: pr
        }, (() => {
          br()
        }), sr, !0, Kr, Cr)
      }))
    }

    function or(rr, Lr, Kr, Cr) {
      let br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        Sr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Rr = arguments.length > 7 ? arguments[7] : void 0,
        qr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Zr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        vr = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        wr = arguments.length > 11 ? arguments[11] : void 0,
        xr = arguments.length > 12 ? arguments[12] : void 0,
        jr = arguments.length > 13 ? arguments[13] : void 0,
        gr = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        cr = arguments.length > 15 ? arguments[15] : void 0;
      const lr = Lr.rM();
      if (lr.frameGraph) return void Ar(lr.frameGraph, Lr, Kr, br, kr, Sr, Rr, wr, jr, !Cr).then((rr => {
        Cr && Cr(rr)
      }));
      const {
        height: fr,
        width: ur,
        finalWidth: Hr,
        finalHeight: Er
      } = dr(rr, Lr, Kr), Yr = {
        width: ur,
        height: fr
      };
      if (!fr || !ur) return void yr.b.Error("Invalid 'size' parameter !");
      rr.skipFrameRender = !0;
      const Fr = rr.getRenderWidth,
        ir = rr.getRenderHeight;
      rr.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && rr._currentRenderTarget ? rr._currentRenderTarget.width : ur
      }, rr.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && rr._currentRenderTarget ? rr._currentRenderTarget.height : fr
      }, rr.onResizeObservable.hasObservers() && rr.onResizeObservable.notifyObservers(rr);
      const nr = new sr.b("screenShot", Yr, lr, !1, !1, 0, !1, pr.f.BILINEAR_SAMPLINGMODE, void 0, Zr, void 0, void 0, void 0, kr);
      nr.renderList = lr.meshes.slice(), nr.samples = kr, nr.renderSprites = qr, nr.activeCamera = Lr, nr.forceLayerMaskCheck = vr, xr?.(nr);
      const Dr = jr || Br.DumpData,
        Tr = () => {
          lr.incrementRenderId(), lr.resetCachedMaterial(), (0, er.f)((() => nr.isReadyForRendering() && Lr.isReady(!0)), (() => {
            rr.onEndFrameObservable.addOnce((() => {
              Hr === ur && Er === fr ? nr.readPixels(void 0, void 0, void 0, !1).then((rr => {
                Dr(ur, fr, rr, Cr, br, Rr, !0, void 0, wr), nr.dispose()
              })) : (rr.isWebGPU ? tr.e(704).then((() => tr(65675))) : tr.e(705).then((() => tr(65680)))).then((async () => await (0, ar.e)("pass", nr.getInternalTexture(), lr, void 0, void 0, void 0, Hr, Er).then((Lr => {
                rr._readTexturePixels(Lr, Hr, Er, -1, 0, null, !0, !1, 0, 0).then((rr => {
                  Dr(Hr, Er, rr, Cr, br, Rr, !0, void 0, wr), Lr.dispose()
                }))
              }))))
            })), lr.incrementRenderId(), lr.resetCachedMaterial();
            const pr = lr.activeCamera,
              sr = lr.activeCameras,
              Kr = Lr.outputRenderTarget,
              kr = lr.spritesEnabled;
            lr.activeCamera = Lr, lr.activeCameras = null, Lr.outputRenderTarget = nr, lr.spritesEnabled = qr;
            const Sr = lr.meshes;
            lr.meshes = nr.renderList || lr.meshes;
            try {
              lr.render()
            } finally {
              lr.activeCamera = pr, lr.activeCameras = sr, Lr.outputRenderTarget = Kr, lr.spritesEnabled = kr, lr.meshes = Sr, rr.getRenderWidth = Fr, rr.getRenderHeight = ir, rr.onResizeObservable.hasObservers() && rr.onResizeObservable.notifyObservers(rr), Lr.getProjectionMatrix(!0), rr.skipFrameRender = !1
            }
          }), (() => {
            rr.skipFrameRender = !1, rr.getRenderWidth = Fr, rr.getRenderHeight = ir, cr?.()
          }), void 0, gr)
        };
      if (Sr) {
        const rr = new Nr("antialiasing", 1, lr.activeCamera);
        nr.addPostProcess(rr), rr.autoClear = !0, rr.onEffectCreatedObservable.addOnce((rr => {
          rr.isReady() ? Tr() : rr.onCompiled = () => {
            Tr()
          }
        }))
      } else Tr()
    }
    async function Or(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cr = arguments.length > 6 ? arguments[6] : void 0,
        br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Sr = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Rr = arguments.length > 10 ? arguments[10] : void 0,
        Nr = arguments.length > 11 ? arguments[11] : void 0,
        yr = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((qr, Br) => {
        or(rr, Lr, tr, (rr => {
          "undefined" !== typeof rr ? qr(rr) : Br(new Error("Data is undefined"))
        }), pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr)
      }))
    }
    async function Ar(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cr = arguments.length > 6 ? arguments[6] : void 0,
        br = arguments.length > 7 ? arguments[7] : void 0,
        kr = arguments.length > 8 ? arguments[8] : void 0,
        Sr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Rr = arguments.length > 10 ? arguments[10] : void 0;
      const Nr = rr.engine,
        yr = rr.textureManager,
        {
          height: qr,
          width: ar,
          finalWidth: er,
          finalHeight: vr
        } = dr(Nr, Lr, tr),
        wr = {
          width: ar,
          height: qr
        },
        xr = kr || Br.DumpData,
        jr = rr.tasks,
        gr = jr.length,
        cr = rr.pausedExecution,
        fr = Nr.getCaps().parallelShaderCompile;
      yr.setBackBufferTextures(0, 0, {
        size: wr,
        options: {
          createMipMaps: !1,
          samples: sr,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: wr,
        options: {
          createMipMaps: !1,
          samples: sr,
          types: [0],
          formats: [Nr.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let Hr = Zr;
      if (Kr) {
        const Lr = new lr("fxaa", rr);
        Lr.sourceTexture = Hr, Hr = Lr.outputTexture, rr.addTask(Lr)
      }
      if (er !== ar || vr !== qr) {
        const Lr = new ur("pass", rr);
        Lr.sourceTexture = Hr, Lr.targetTexture = rr.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: er,
            height: vr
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
        }), Hr = Lr.outputTexture, rr.addTask(Lr)
      }
      const Er = Dr.FindMainObjectRenderer(rr);
      let Yr = null;
      Er && (Yr = Er.camera, Er.camera = Lr), Nr.getCaps().parallelShaderCompile = void 0, await rr.buildAsync();
      const Fr = Rr ?? (yr.hasHistoryTextures ? 32 : 1);
      for (let Br = 0; Br < Fr; ++Br) rr.execute();
      rr.pausedExecution = !0, Nr.getCaps().parallelShaderCompile = fr;
      for (let Br = gr; Br < jr.length; ++Br) rr.tasks[Br].dispose();
      rr.tasks.length = gr, Er && Yr && (Er.camera = Yr);
      const ir = rr.textureManager.getTextureFromHandle(Hr);
      return ir.incrementReferences(), yr.resetBackBufferTextures(), await rr.buildAsync(), rr.pausedExecution = cr, new Promise((rr => {
        Nr._readTexturePixels(ir, er, vr, -1, 0, null, !0, !1, 0, 0).then((async Lr => {
          ir.dispose(), xr(er, vr, Lr, Sr ? void 0 : Lr => rr(Lr), pr, Cr, !0, void 0, br), Sr && rr(null)
        }))
      }))
    }

    function dr(rr, Lr, tr) {
      let pr = 0,
        sr = 0,
        Kr = 0,
        Cr = 0;
      if ("object" === typeof tr) {
        const br = tr.precision ? Math.abs(tr.precision) : 1;
        tr.width && tr.height ? (pr = tr.height * br, sr = tr.width * br) : tr.width && !tr.height ? (sr = tr.width * br, pr = Math.round(sr / rr.getAspectRatio(Lr))) : tr.height && !tr.width ? (pr = tr.height * br, sr = Math.round(pr * rr.getAspectRatio(Lr))) : (sr = Math.round(rr.getRenderWidth() * br), pr = Math.round(sr / rr.getAspectRatio(Lr))), tr.finalWidth && tr.finalHeight ? (Cr = tr.finalHeight, Kr = tr.finalWidth) : tr.finalWidth && !tr.finalHeight ? (Kr = tr.finalWidth, Cr = Math.round(Kr / rr.getAspectRatio(Lr))) : tr.finalHeight && !tr.finalWidth ? (Cr = tr.finalHeight, Kr = Math.round(Cr * rr.getAspectRatio(Lr))) : (Kr = sr, Cr = pr)
      } else isNaN(tr) || (pr = tr, sr = tr, Kr = tr, Cr = tr);
      return sr && (sr = Math.floor(sr)), pr && (pr = Math.floor(pr)), Kr && (Kr = Math.floor(Kr)), Cr && (Cr = Math.floor(Cr)), {
        height: 0 | pr,
        width: 0 | sr,
        finalWidth: 0 | Kr,
        finalHeight: 0 | Cr
      }
    }
    const Ir = {
      CreateScreenshot: Jr,
      CreateScreenshotAsync: Wr,
      CreateScreenshotWithResizeAsync: Pr,
      CreateScreenshotUsingRenderTarget: or,
      CreateScreenshotUsingRenderTargetAsync: Or,
      CreateScreenshotForFrameGraphAsync: Ar
    };
    let Xr = !1;

    function Mr() {
      if (Xr) return;
      Xr = !0;
      qr.j.CreateScreenshot = Jr, qr.j.CreateScreenshotAsync = Wr, qr.j.CreateScreenshotUsingRenderTarget = or, qr.j.CreateScreenshotUsingRenderTargetAsync = Or
    }
    Mr()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);