export const id = 308;
export const ids = [308];
export const modules = {
  53957: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      f: () => Dt,
      j: () => Wt,
      n: () => Ct
    });
    var dt = bt(38660),
      qt = bt(40221),
      Kt = bt(40213);

    function Wt(tt, jt, bt, dt) {
      const qt = Kt.z;
      jt.fill(0), tt.gravity.toArray(jt, qt.gravity), tt.colorDead.toArray(jt, qt.colorDead), bt[qt.ramp] = tt.useRampGradients ? 1 : 0;
      const Wt = tt.getColorGradients(),
        Dt = pt(tt, Wt, "colour", dt);
      bt[qt.colorCount] = Dt;
      for (let Kt = 0; Kt < Dt; Kt++) {
        var Qt;
        const tt = Wt[It(Wt, Kt)];
        jt[qt.colorPositions + Kt] = tt.gradient, tt.color1.toArray(jt, qt.color1 + 4 * Kt), (null !== (Qt = tt.color2) && void 0 !== Qt ? Qt : tt.color1).toArray(jt, qt.color2 + 4 * Kt)
      }
      const Ct = tt.getVelocityGradients(),
        Jt = pt(tt, Ct, "Vn", dt);
      bt[qt.velocityCount] = Jt;
      for (let Kt = 0; Kt < Jt; Kt++) it(jt, qt.Vn + 4 * Kt, Ct[It(Ct, Kt)]);
      const Vt = tt.useRampGradients ? tt.getColorRemapGradients() : null,
        Tt = pt(tt, Vt, "colour remap", dt);
      bt[qt.remapCount] = Tt;
      for (let Kt = 0; Kt < Tt; Kt++) it(jt, qt.remap + 4 * Kt, Vt[It(Vt, Kt)])
    }

    function Dt() {
      return {
        key: [],
        texels: new Uint8Array(4 * Kt.m)
      }
    }
    const Qt = [];

    function Ct(tt, jt) {
      return Jt(tt, Qt), !rt(Qt, jt.key) && (jt.key.length = 0, jt.key.push(...Qt), jt.key.length > 0 && function(tt, jt) {
        for (let bt = 0; bt < Kt.m; bt++) qt.k.GetCurrentGradient(bt / Kt.m, tt, ((tt, jt, bt) => {
          dt.Color3.LerpToRef(tt.color, jt.color, bt, Vt)
        })), jt[4 * bt] = 255 * Vt.r, jt[4 * bt + 1] = 255 * Vt.g, jt[4 * bt + 2] = 255 * Vt.b, jt[4 * bt + 3] = 255
      }(tt.getRampGradients(), jt.texels), !0)
    }

    function Jt(tt, jt) {
      jt.length = 0;
      const bt = tt.useRampGradients ? tt.getRampGradients() : null;
      if (null !== bt && void 0 !== bt && bt.length) {
        jt.push(bt.length);
        for (const tt of bt) jt.push(tt.gradient, tt.color.r, tt.color.g, tt.color.b)
      }
    }
    const Vt = new dt.Color3;

    function pt(tt, jt, bt, dt) {
      return jt ? jt.length > Kt.d ? (dt(`particleStops:${bt}`, `GPU particles use the first 2 and last ${Kt.d-2} of more than ${Kt.d} ${bt} gradient stops (${tt.name})`), Kt.d) : jt.length : 0
    }

    function It(tt, jt) {
      return jt < 2 || tt.length <= Kt.d ? jt : tt.length - Kt.d + jt
    }
    const Tt = new Float32Array(Kt.s),
      nt = new Uint32Array(Tt.buffer);

    function ot(tt, jt, bt) {
      return Wt(tt, Tt, nt, bt), jt && rt(nt, jt) ? null : nt.slice()
    }

    function rt(tt, jt) {
      if (tt.length !== jt.length) return !1;
      for (let bt = 0; bt < tt.length; bt++)
        if (tt[bt] !== jt[bt]) return !1;
      return !0
    }

    function it(tt, jt, bt) {
      var dt;
      tt[jt] = bt.gradient, tt[jt + 1] = bt.factor1, tt[jt + 2] = null !== (dt = bt.factor2) && void 0 !== dt ? dt : bt.factor1
    }
  },
  42987: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      const dt = jt * jt * 4,
        qt = tt[0].layers,
        Kt = qt * (tt.length - 1) + tt[tt.length - 1].layers,
        Wt = new Uint8Array(Kt * dt);
      tt.forEach(((jt, bt) => {
        const Kt = bt + 1 < tt.length ? Math.min(jt.layers, qt) : jt.layers;
        Wt.set(new Uint8Array(jt.pixels.buffer, jt.pixels.byteOffset, Kt * dt), bt * qt * dt)
      }));
      const Dt = Math.max(1, Math.min(Kt, bt || Kt));
      if (Dt === Kt) return [{
        pixels: Wt,
        layers: Kt
      }];
      const Qt = [];
      for (let Ct = 0; Ct < Kt; Ct += Dt) {
        const tt = Math.min(Kt, Ct + Dt);
        Qt.push({
          pixels: Wt.slice(Ct * dt, tt * dt),
          layers: tt - Ct
        })
      }
      return Qt
    }
    bt.d(jt, {
      c: () => dt,
      g: () => Kt
    });
    const qt = new WeakMap;

    function Kt(tt, jt, bt) {
      var dt, Kt;
      const Wt = null !== (dt = qt.get(tt)) && void 0 !== dt ? dt : new Map;
      qt.set(tt, Wt);
      const Dt = null !== (Kt = Wt.get(jt[0])) && void 0 !== Kt ? Kt : [];
      Wt.set(jt[0], Dt);
      const Qt = Dt.find((tt => tt.urls.length === jt.length && tt.urls.every(((tt, bt) => tt === jt[bt]))));
      if (Qt) return Qt.built;
      const Ct = {
        urls: [...jt],
        built: bt()
      };
      return Dt.push(Ct), Ct.built.catch((() => {
        Dt.splice(Dt.indexOf(Ct), 1)
      })), Ct.built
    }
  },
  53955: (tt, jt, bt) => {
    function dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const jt = new Set;
      return (bt, dt) => {
        jt.has(bt) || (jt.add(bt), console.warn(tt + dt))
      }
    }
    bt.d(jt, {
      e: () => dt
    })
  },
  54e3: (tt, jt, bt) => {
    bt.d(jt, {
      createLiteRendererAsync: () => ha,
      liteBabylonBackend: () => Zt,
      setPipelineFailureHook: () => aj
    });
    var dt = bt(38660),
      qt = bt(38989),
      Kt = bt(39401),
      Wt = bt(38729),
      Dt = bt(39414);
    class Qt extends Dt.b {
      constructor() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        super(...jt), this.color = new dt.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: jt[0].Hx().getUniqueId(),
          shaderPath: "color",
          fillMode: 4,
          sideOrientation: null,
          alphaMode: 2,
          forceDepthWrite: !1,
          disableDepthWrite: !1,
          backFaceCulling: !0,
          cullBackFaces: !0,
          depthFunction: 0,
          zOffset: 0,
          zOffsetUnits: 0,
          disableColorWrite: !1,
          getClassName: () => "ShaderMaterial",
          needAlphaBlendingForMesh: tt => tt.visibility < 1 || tt.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const Ct = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Jt = tt => 1 << Ct.indexOf(tt),
      Vt = Jt("VERTEXCOLOR"),
      pt = Jt("INSTANCES"),
      It = Jt("THIN_INSTANCES"),
      Tt = Jt("INSTANCESCOLOR"),
      nt = Jt("FOG"),
      ot = Jt("LITE_FRONT_LAYER");

    function rt(tt, jt, bt, dt) {
      let qt = 0;
      return tt.isVerticesDataPresent("color") && (qt |= Vt), "none" !== jt && (qt |= pt), "thin" === jt && (qt |= It, tt.isVerticesDataPresent("instanceColor") && (qt |= Tt)), dt.fogEnabled && tt.applyFog && 0 !== dt.fogMode && (qt |= nt), bt >= 1 && (qt |= ot), qt
    }

    function it(tt, jt) {
      tt.updateColor4("color", jt.color, jt.alpha)
    }
    var Rt = bt(39345),
      zt = bt(38806),
      lt = bt(38739),
      Bt = bt(38681),
      Yt = bt(39324),
      Nt = bt(39336),
      vt = bt(38715),
      Ot = bt(38723),
      St = bt(38736);
    const Mt = Bt.e.GLSL;
    class Ht {
      constructor(tt, jt) {
        this.name = tt, this.xT = jt, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.Zx = {
          addOnce: tt => {
            this.disposers.push(tt)
          }
        }, this.uniqueId = jt.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      Hx() {
        return this.xT
      }
      getClassName() {
        return "LiteMaterial"
      }
      freeze() {
        this.checkReadyOnlyOnce = !0
      }
      unfreeze() {
        this.checkReadyOnlyOnce = !1
      }
      markDirty() {}
      get fillMode() {
        return this.model.fillMode
      }
      needAlphaBlendingForMesh(tt) {
        return (0, vt.S)(this.model, tt.visibility, tt.hasVertexAlpha)
      }
      needAlphaTestingForMesh(tt) {
        return (0, vt.W)(this.model, tt.visibility, tt.hasVertexAlpha)
      }
      dispose() {
        (0, zt.n)(this);
        for (const tt of this.disposers.splice(0)) tt()
      }
      get model() {
        return (0, vt.ab)(this)
      }
    }
    const ct = new WeakSet;

    function st(tt) {
      return ct.has(tt)
    }

    function mt(tt) {
      ct.add(tt)
    }
    const et = {
      create: (tt, jt) => ((0, lt.m)(tt, new Ht(tt.name, jt)), Ot.d.defines()),
      write: () => {},
      addFeature: (tt, jt) => {
        const bt = tt.mirror;
        jt.feature === Nt.j && jt.state.dirLightCount > 0 && (tt.disableLighting = !0, (0, vt.$)(tt)), "BLOXD_LIGHTING" in jt.defines && (0, zt.k)(bt), jt.feature === Yt.g && ((0, Rt.k)(jt.state, Mt), function(tt, jt) {
          const bt = tt.Hx().HI();
          setTimeout((() => {
            bt.atlasArrays(jt.sources).then((bt => {
              (0, Rt.e)(tt, jt, bt.map((tt => ({
                atlas: tt,
                layers: tt.layers
              }))), bt[0].layerWidth, Mt)
            })).catch((tt => {
              console.error("Failed to build the atlas's texture arrays", tt)
            }))
          }))
        }(bt, jt.state))
      },
      texture: (tt, jt, bt) => {
        let {
          data: dt,
          sets: qt
        } = bt;
        var Kt;
        (mt(tt), dt) && (tt.uvSet = null !== (Kt = null === qt || void 0 === qt ? void 0 : qt.coordinatesIndex) && void 0 !== Kt ? Kt : 0, (0, lt.W)(tt.matrix, null !== qt && void 0 !== qt ? qt : {}))
      },
      cube: mt,
      canvas: (tt, jt, bt) => {
        let {
          width: dt,
          height: qt,
          mipmaps: Kt,
          samplingMode: Wt = St.g.trilinear,
          hasAlpha: Dt = !1,
          wrap: Qt = St.c.clamp
        } = bt;
        const Ct = tt.HI().createCanvas(dt, qt),
          Jt = new St.h("2d", {
            kind: "canvas",
            width: dt,
            height: qt,
            canvas: Ct
          }, {
            samplingMode: Wt,
            wrapU: Qt,
            wrapV: Qt,
            noMipmap: !Kt,
            invertY: !0
          });
        return Jt.hasAlpha = Dt, mt(Jt), Jt
      }
    };
    var Ut = bt(38822),
      Gt = bt(38578);
    class xt {
      constructor(tt, jt, bt) {
        this.engine = tt, this.clearColor = jt, this.ambientColor = bt, this.onBeforeRenderObservable = new Gt.d, this.onBeforeCameraRenderObservable = new Gt.d, this.onAfterRenderObservable = new Gt.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.Dv = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      HI() {
        return this.engine
      }
      getUniqueId() {
        return ++this.lastId
      }
      getFrameId() {
        return this.frameId
      }
      getAnimationRatio() {
        return this.animationRatio
      }
      addPendingData(tt) {
        this.pending.push(tt)
      }
      removePendingData(tt) {
        const jt = this.pending.indexOf(tt); - 1 !== jt && this.pending.splice(jt, 1)
      }
      getWaitingItemsCount() {
        return this.pending.length
      }
      isReady() {
        return 0 === this.pending.length
      }
      getActiveMeshes() {
        return []
      }
      render() {
        this.frameId++, this.animationRatio = .06 * Math.max(1, Math.min(this.engine.getDeltaTime(), 1e3)), this.draw(), this.onAfterRenderObservable.notifyObservers(this)
      }
    }

    function ht() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const Zt = {
      Dqt: ht,
      wKt: (tt, jt) => {
        const bt = new xt(tt.engine, dt.d.FromArray(jt.clearColor), dt.Color3.FromArray(jt.ambientColor));
        (0, Wt.c)(et, bt), tt.xT = bt,
          function(tt, jt) {
            const bt = Object.assign((0, Ut.j)(tt, "camera"), {
              layerMask: 268435455
            });
            tt.model.nodes.setWorldSource(bt.row, tt.model.view.worldMatrix), tt.camera = jt.activeCamera = bt
          }(tt, bt), (0, qt.f)(tt, ((tt, jt, bt) => (0, Kt.e)(tt, jt, bt, Dt.b)))
      },
      yKt: () => {},
      setBabylonFog: () => {},
      tWt: ht,
      qWt: () => {},
      linesFromArrays: (tt, jt, bt) => (0, Kt.e)(tt, jt, bt, Qt),
      hT: () => {},
      dWt: ht
    };
    var Pt = bt(54065),
      ut = bt(54078),
      gt = bt(54091);
    class Xt {
      constructor(tt) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const jt = new Promise((tt => {
          this.refused = tt
        }));
        this.deviceLost = Promise.race([tt, jt]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(tt) {
        (function(tt) {
          const {
            name: jt,
            message: bt
          } = null !== tt && void 0 !== tt ? tt : {};
          return "InvalidStateError" === jt && "string" === typeof bt && bt.startsWith("GPUDevice.")
        })(tt) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: tt.message,
          framesRefused: !0
        }))
      }
    }
    var Et = bt(42987),
      Ft = bt(40229);

    function yt(tt) {
      return Math.max(4, 4 * Math.ceil(tt / 4))
    }

    function Lt(tt, jt, bt, dt) {
      const qt = tt.createBuffer({
        label: dt,
        size: yt(jt.byteLength),
        usage: bt,
        mappedAtCreation: !0
      });
      return new Uint8Array(qt.getMappedRange(), 0, jt.byteLength).set(new Uint8Array(jt.buffer, jt.byteOffset, jt.byteLength)), qt.unmap(), qt
    }

    function kt(tt, jt) {
      return Math.floor(Math.log2(Math.max(tt, jt))) + 1
    }

    function ft(tt, jt, bt, dt, qt, Kt) {
      const Wt = tt.createTexture({
          label: Kt,
          size: {
            width: bt,
            height: dt,
            depthOrArrayLayers: qt
          },
          format: "rgba8unorm",
          mipLevelCount: kt(bt, dt),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Dt = (jt, bt, dt, Kt) => {
          tt.queue.writeTexture({
            texture: Wt,
            mipLevel: bt
          }, jt, {
            bytesPerRow: 4 * dt,
            rowsPerImage: Kt
          }, {
            width: dt,
            height: Kt,
            depthOrArrayLayers: qt
          })
        };
      Dt(jt, 0, bt, dt);
      let Qt = 1;
      for (const Ct of function*(tt, jt, bt, dt) {
          let qt = tt,
            Kt = jt,
            Wt = bt;
          for (; Kt > 1 || Wt > 1;) {
            const tt = Math.max(1, Kt >> 1),
              jt = Math.max(1, Wt >> 1),
              bt = new Uint8Array(tt * jt * dt * 4),
              Dt = 4 * Kt;
            let Qt = 0;
            for (let Ct = 0; Ct < dt; Ct++) {
              const dt = Ct * Dt * Wt;
              for (let Ct = 0; Ct < jt; Ct++) {
                const jt = dt + Math.min(2 * Ct, Wt - 1) * Dt,
                  Jt = dt + Math.min(2 * Ct + 1, Wt - 1) * Dt;
                for (let dt = 0; dt < tt; dt++) {
                  const tt = 4 * Math.min(2 * dt, Kt - 1),
                    Wt = 4 * Math.min(2 * dt + 1, Kt - 1);
                  for (let dt = 0; dt < 4; dt++) bt[Qt++] = qt[jt + tt + dt] + qt[jt + Wt + dt] + qt[Jt + tt + dt] + qt[Jt + Wt + dt] + 2 >> 2
                }
              }
            }
            yield {
              data: bt,
              width: tt,
              height: jt
            }, qt = bt, Kt = tt, Wt = jt
          }
        }(jt, bt, dt, qt)) Dt(Ct.data, Qt++, Ct.width, Ct.height);
      return Wt
    }
    const wt = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function At(tt) {
      if (tt.startsWith("data:")) {
        const jt = tt.search(/[;,]/);
        return `data:${jt>5?tt.slice(5,jt):""} URL of ${tt.length} characters`
      }
      return tt.length > 80 ? `${tt.slice(0,80)}...` : tt
    }
    async function tj(tt) {
      const jt = await fetch(tt);
      if (!jt.ok) throw new Error(`${At(tt)}: ${jt.status} ${jt.statusText}`);
      return createImageBitmap(await jt.blob(), wt)
    }
    async function jj(tt) {
      const jt = await tj(tt),
        bt = new OffscreenCanvas(jt.width, jt.height),
        dt = bt.getContext("2d", {
          willReadFrequently: !0
        });
      if (!dt) throw new Error("No 2D context to decode an image");
      dt.drawImage(jt, 0, 0);
      const {
        data: qt
      } = dt.getImageData(0, 0, jt.width, jt.height);
      return jt.close(), {
        pixels: new Uint8Array(qt.buffer, qt.byteOffset, qt.byteLength),
        width: bt.width,
        height: bt.height
      }
    }

    function bj(tt, jt) {
      return (0, Et.g)(tt, jt.urls, (async () => {
        const bt = await Promise.all(jt.urls.map((async (tt, bt) => {
            var dt, qt, Kt, Wt, Dt;
            return null !== (Wt = null !== (qt = null === (Kt = jt.pixels) || void 0 === Kt ? void 0 : Kt[bt]) && void 0 !== qt ? qt : null, Dt = jt.layerWidth, dt = null !== Wt && void 0 !== Wt && Wt.byteLength && Dt && Wt.byteLength % (Dt * Dt * 4) === 0 ? {
              pixels: Wt,
              layerWidth: Dt,
              layers: Wt.byteLength / (Dt * Dt * 4)
            } : null) && void 0 !== dt ? dt : await async function(tt) {
              const {
                pixels: jt,
                width: bt
              } = await jj(tt);
              return {
                pixels: jt,
                layerWidth: bt,
                layers: jt.byteLength / (bt * bt * 4)
              }
            }(tt)
          }))),
          dt = bt[0].layerWidth;
        return (0, Et.c)(bt, dt, tt.limits.maxTextureArrayLayers).map(((bt, qt) => {
          let {
            pixels: Kt,
            layers: Wt
          } = bt;
          return {
            texture: ft(tt, Kt, dt, dt, Wt, `atlas-${qt}-${At(jt.urls[0])}`),
            layerWidth: dt,
            layers: Wt
          }
        }))
      }))
    }
    const dj = new Map([
        [0, "zero"],
        [1, "one"],
        [768, "src"],
        [769, "one-minus-src"],
        [770, "src-alpha"],
        [771, "one-minus-src-alpha"],
        [772, "dst-alpha"],
        [773, "one-minus-dst-alpha"],
        [774, "dst"],
        [775, "one-minus-dst"],
        [776, "src-alpha-saturated"]
      ]),
      qj = new Map([
        [1, [770, 1, "add"]],
        [2, [770, 771, "add"]],
        [3, [0, 769, "add"]],
        [4, [774, 0, "add"]],
        [5, [770, 769, "add"]],
        [6, [1, 1, "add"]],
        [7, [1, 771, "add"]],
        [8, [1, 771, "add"]],
        [10, [1, 769, "add"]],
        [11, [1, 1, "add"]],
        [14, [1, 771, "add"]],
        [15, [1, 1, "add"]],
        [17, [770, 771, "add"]],
        [18, [1, 1, "min"]],
        [19, [1, 1, "max"]]
      ]);

    function Kj(tt) {
      for (const jt of (0, Ft.k)(tt))
        if (!qj.has((0, Ft.i)(jt))) return !1;
      return !0
    }

    function Wj(tt) {
      const jt = qj.get(tt);
      if (!jt) return null;
      const [bt, dt, qt] = jt;
      return {
        srcFactor: dj.get(bt),
        dstFactor: dj.get(dt),
        operation: qt
      }
    }
    let Dj = null;

    function aj(tt) {
      Dj = tt
    }
    const Qj = new WeakSet;

    function Cj(tt) {
      return Qj.has(tt)
    }

    function Jj(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Kt;
      Cj(tt) || (null === (Kt = Dj) || void 0 === Kt || Kt(jt, bt, dt, qt))
    }
    class Vj {
      constructor(tt) {
        this.resources = tt, this.matrixKey = {
          EJ: 0
        }, this.attributesKey = {
          EJ: 0
        }, this.inputs = Object.create(null);
        for (let jt = 0; jt < 4; jt++) this.inputs[`world${jt}`] = new Tj(this.matrixKey, 16 * jt, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(tt, jt) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, tt, !0), jt && this.resources.vertexBufferCreated(this.attributesKey, jt, !0)
      }
    }
    class pj extends Vj {
      constructor(tt, jt, bt) {
        super(tt), this.mesh = jt, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const dt = this.inputs;
        let qt = 0;
        for (const {
            size: Wt
          }
          of bt) qt += Wt;
        for (const {
            name: Wt,
            offset: Dt,
            size: Qt,
            type: Ct
          }
          of bt) dt[Wt] = new Tj(this.attributesKey, 4 * Dt, 4 * qt, Qt, !0, Ct);
        this.rowStride = qt, tt.Stt.set(jt, this);
        const Kt = jt.isVerticesDataPresent;
        jt.isVerticesDataPresent = (tt, bt) => tt in dt || Kt.call(jt, tt, bt)
      }
      attach(tt, jt) {
        this.matrices = tt, this.attributes = jt, this.bind(tt, jt), this.mirror(tt, tt.length, tt.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      Qjt(tt) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, tt ? 64 * tt : void 0)
      }
      Cjt() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(tt, jt) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * tt, 16 * jt)
      }
      attributeRows(tt, jt) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, tt * this.rowStride, jt * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(tt, jt, bt) {
        const dt = this.mesh._thinInstanceDataStorage;
        dt.matrixData = tt, dt.matrixBufferSize = jt, dt.worldMatrices = null, dt.instancesCount = bt
      }
    }
    class Ij extends Vj {
      constructor(tt, jt, bt) {
        var dt, qt, Kt, Wt;
        super(tt), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (dt = null === bt || void 0 === bt ? void 0 : bt.interleavedKinds) && void 0 !== dt ? dt : null, this.offsets = null !== (qt = null === bt || void 0 === bt ? void 0 : bt.interleavedOffsets) && void 0 !== qt ? qt : [], this.rowStride = null !== (Kt = null === bt || void 0 === bt ? void 0 : bt.interleavedRowStride) && void 0 !== Kt ? Kt : 0, null === (Wt = this.layout) || void 0 === Wt || Wt.forEach(((tt, jt) => {
          this.inputs[tt] = new Tj(this.attributesKey, 4 * this.offsets[jt], 4 * this.rowStride, bt.strides[tt])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), tt.batchUploads.set(jt, this), jt.Zx.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(tt) {
        const jt = this.packedBatch;
        return jt.renderSelf ? 0 === tt ? this.packedSource : jt.instances[tt - 1] : jt.instances[tt]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(tt, jt, bt, dt) {
        const qt = (jt.renderSelf ? 1 : 0) + jt.rows.length;
        if (this.frame = dt, this.count = qt, this.packedSource = tt, this.packedBatch = jt, 0 === qt) return;
        if (tt.getWorldMatrix(), 16 * qt > this.matrices.length) {
          let tt = this.matrices.length / 16;
          for (; tt < qt;) tt *= 2;
          this.matrices = new Float32Array(16 * tt), this.attributes &&= new Float32Array(tt * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Kt = 0;
        jt.renderSelf && this.packRow(Kt++, tt, jt.row, bt);
        for (let Wt = 0; Wt < jt.rows.length; Wt++) this.packRow(Kt++, jt.instances[Wt], jt.rows[Wt], bt);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * qt), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, qt * this.rowStride)
      }
      packRow(tt, jt, bt, dt) {
        const qt = this.matrices;
        if (bt < 0) qt.set(jt.getWorldMatrix().m, 16 * tt);
        else
          for (let Ct = 0; Ct < 16; Ct++) qt[16 * tt + Ct] = dt[16 * bt + Ct];
        const Kt = this.attributes;
        if (!Kt) return;
        const Wt = jt.qE,
          Dt = this.layout;
        for (let Ct = 0; Ct < Dt.length; Ct++) {
          var Qt;
          const jt = null !== (Qt = Wt[Dt[Ct]]) && void 0 !== Qt ? Qt : 0,
            bt = tt * this.rowStride + this.offsets[Ct];
          jt.toArray ? jt.toArray(Kt, bt) : jt.copyToArray ? jt.copyToArray(Kt, bt) : Kt[bt] = jt
        }
      }
    }
    class Tj {
      constructor(tt, jt, bt, dt) {
        let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = tt, this.byteOffset = jt, this.byteStride = bt, this.size = dt, this.instanced = qt, this.type = Kt, this.normalized = Wt
      }
      getBuffer() {
        return this.key
      }
      getSize() {
        return this.size
      }
      getIsInstanced() {
        return this.instanced
      }
    }
    const nj = "CANVAS_ALPHA_ONE",
      oj = `override ${nj}: bool = false;`,
      rj = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function ij(tt, jt, bt) {
      var dt;
      let qt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Kt = null !== (dt = jt._colorFormat) && void 0 !== dt ? dt : "bgra8unorm",
        Wt = qt ? 15 : 0;
      return bt ? {
        ...tt,
        targets: [{
          format: Kt,
          blend: {
            color: bt,
            alpha: rj
          },
          writeMask: Wt
        }]
      } : {
        ...tt,
        constants: {
          ...tt.constants,
          [nj]: 1
        },
        targets: [{
          format: Kt,
          writeMask: Wt
        }]
      }
    }

    function Rj(tt, jt) {
      tt._renderables.push(jt)
    }

    function zj(tt) {
      return tt._device
    }

    function lj(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = tt._frameGraph) || void 0 === bt ? void 0 : bt._tasks) && void 0 !== jt ? jt : []
    }

    function Bj(tt) {
      return tt._currentEncoder
    }

    function Yj(tt) {
      return tt.createBindGroupLayout({
        label: "lite-scene-equivalent",
        entries: [{
          binding: 0,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      })
    }
    const Nj = "greater-equal",
      vj = 2e5,
      Oj = 1e5,
      Sj = new WeakMap;

    function Mj(tt, jt) {
      let bt = Sj.get(tt);
      if (!bt) {
        bt = {
          module: tt.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, Sj.set(tt, bt)
      }
      const dt = `${jt._colorFormat}|${jt._depthStencilFormat}|${jt._sampleCount}`;
      let qt = bt.pipelines.get(dt);
      if (!qt) {
        var Kt;
        const {
          module: Wt
        } = bt;
        qt = tt.createRenderPipeline({
          label: `placeholder ${dt}`,
          layout: tt.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Wt,
            entryPoint: "v"
          },
          fragment: {
            module: Wt,
            entryPoint: "f",
            targets: [{
              format: null !== (Kt = jt._colorFormat) && void 0 !== Kt ? Kt : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: jt._depthStencilFormat ? {
            format: jt._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: jt._sampleCount
          }
        }), bt.pipelines.set(dt, qt)
      }
      return qt
    }

    function Hj(tt, jt, bt) {
      const dt = jt.eye,
        qt = jt.viewMatrix;
      tt[0] = dt[0] + qt[2] * bt, tt[1] = dt[1] + qt[6] * bt, tt[2] = dt[2] + qt[10] * bt
    }
    var cj = bt(39460),
      sj = bt(53955),
      mj = bt(38694);
    const ej = Math.PI,
      Uj = ej / 1.95,
      Gj = [5e-4 / 94, 125e-7, 5e-4 / 18],
      xj = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((tt => {
        let [jt, bt] = tt;
        return .434 * ej * Math.pow(2 * ej / jt, 2) * bt
      }));

    function hj(tt, jt, bt) {
      const {
        up: dt,
        mieDirectionalG: qt
      } = tt, Kt = 1 - uj(1 - Math.exp(jt[1] / 45e4), 0, 1), Wt = tt.rayleigh - (1 - Kt), Dt = Math.hypot(jt[0], jt[1], jt[2]), Qt = Dt > 0 ? 1 / Dt : 0, Ct = bt.sunDir;
      for (let It = 0; It < 3; It++) Ct[It] = jt[It] * Qt;
      const Jt = Ct[0] * dt[0] + Ct[1] * dt[1] + Ct[2] * dt[2],
        Vt = 1e3 * Math.max(0, 1 - Math.exp(-(Uj - Math.acos(uj(Jt, -1, 1))) / 1.5));
      bt.sunE = Vt;
      const pt = .2 * tt.turbidity * 1e-17 * tt.mieCoefficient;
      for (let It = 0; It < 3; It++) {
        const tt = Gj[It] * Wt,
          jt = xj[It] * pt,
          dt = Vt / (tt + jt);
        bt.inScatterR[It] = tt * dt, bt.inScatterM[It] = jt * dt, bt.extinctionBeta[It] = 8400 * tt + 1250 * jt
      }
      return bt.sunsetMix = uj(Math.pow(1 - Jt, 5), 0, 1), bt.sunDiscE = 19e3 * Vt, bt.mieScale = (1 - qt * qt) / (4 * ej), bt.mieBase = 1 + qt * qt, bt.mieSlope = 2 * qt, bt
    }
    const Zj = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const Pj = 1 / function(tt) {
      const {
        A: jt,
        B: bt,
        C: dt,
        D: qt,
        E: Kt,
        F: Wt
      } = Zj;
      return (tt * (jt * tt + dt * bt) + qt * Kt) / (tt * (jt * tt + bt) + qt * Wt) - Kt / Wt
    }(1e3);

    function uj(tt, jt, bt) {
      return Math.min(Math.max(tt, jt), bt)
    }
    const gj = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Xj(tt, jt) {
      const bt = new Map(jt),
        dt = [],
        qt = [],
        Kt = () => 0 === qt.length || qt[qt.length - 1].active;
      let Wt = null;
      const Dt = () => {
        const tt = [...bt].filter((tt => {
            let [, jt] = tt;
            return !0 !== jt
          })),
          jt = tt.map((tt => {
            let [jt] = tt;
            return jt
          })).join("|");
        Wt = tt.length ? new RegExp(`\\b(${jt})\\b`, "g") : null
      };
      Dt();
      for (const Qt of tt.split("\n")) {
        const tt = gj.exec(Qt);
        if (!tt) {
          Kt() && dt.push(Wt ? Ej(Qt, Wt, bt) : Qt);
          continue
        }
        const jt = tt[1],
          Ct = tt[2].trim();
        if ("ifdef" === jt || "ifndef" === jt || "if" === jt) {
          const tt = Kt(),
            dt = "if" === jt ? Fj(Ct, bt) : bt.has(Ct) === ("ifdef" === jt);
          qt.push({
            active: tt && dt,
            parentActive: tt,
            taken: dt
          })
        } else if ("elif" === jt || "else" === jt) {
          const tt = qt[qt.length - 1];
          if (!tt) throw new Error(`#${jt} without #if`);
          const dt = !tt.taken && ("else" === jt || Fj(Ct, bt));
          tt.active = tt.parentActive && dt, tt.taken = tt.taken || dt
        } else if ("endif" === jt) {
          if (!qt.pop()) throw new Error("#endif without #if")
        } else if (Kt()) {
          const [tt, ...dt] = Ct.split(/\s+/);
          "undef" === jt ? bt.delete(tt) : bt.set(tt, !dt.length || dt.join(" ")), Dt()
        }
      }
      if (qt.length) throw new Error("Unterminated #if");
      return dt.join("\n")
    }

    function Ej(tt, jt, bt) {
      return tt.replace(jt, (tt => {
        const jt = bt.get(tt);
        return "string" === typeof jt ? jt : tt
      }))
    }

    function Fj(tt, jt) {
      var bt;
      const dt = null !== (bt = tt.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== bt ? bt : [];
      let qt = 0;
      const Kt = () => dt[qt],
        Wt = () => dt[qt++],
        Dt = tt => {
          const bt = /^\d/.test(tt) ? tt : jt.get(tt);
          return "string" === typeof bt ? parseInt(bt) : Number.NaN
        },
        Qt = () => {
          const tt = Wt();
          if ("!" === tt) return !Qt();
          if ("(" === tt) {
            const tt = Jt();
            return Wt(), tt
          }
          if ("defined" === tt) {
            const tt = "(" === Kt();
            tt && Wt();
            const bt = Wt();
            return tt && Wt(), jt.has(bt)
          }
          const bt = Kt();
          if ("==" === bt || "!=" === bt || ">" === bt || "<" === bt || ">=" === bt || "<=" === bt) {
            Wt();
            const jt = Dt(tt),
              dt = Dt(Wt());
            if (Number.isNaN(jt) || Number.isNaN(dt)) return !1;
            switch (bt) {
              case "==":
                return jt === dt;
              case "!=":
                return jt !== dt;
              case ">":
                return jt > dt;
              case "<":
                return jt < dt;
              case ">=":
                return jt >= dt;
              default:
                return jt <= dt
            }
          }
          return jt.has(tt)
        },
        Ct = () => {
          let tt = Qt();
          for (;
            "&&" === Kt();) {
            Wt();
            const jt = Qt();
            tt = tt && jt
          }
          return tt
        },
        Jt = () => {
          let tt = Ct();
          for (;
            "||" === Kt();) {
            Wt();
            const jt = Ct();
            tt = tt || jt
          }
          return tt
        },
        Vt = Jt();
      if (qt !== dt.length) throw new Error(`Cannot evaluate #if ${tt}`);
      return Vt
    }
    var yj = bt(38791),
      Lj = bt(38892),
      kj = bt(38898),
      fj = bt(42657),
      wj = bt(40255);
    const Aj = 32,
      tb = [10, 3, 10],
      jb = [21, 7, 21],
      bb = jb[0] * jb[1] * jb[2],
      db = 0,
      qb = 1,
      Kb = 2,
      Wb = 3,
      Db = 64,
      ab = 512,
      Qb = 4 * bb,
      Cb = 1536,
      Jb = Qb + bb * Cb,
      Vb = 1073741824,
      pb = Jb + 1;

    function Ib(tt, jt) {
      const bt = tt % jt;
      return bt < 0 ? bt + jt : bt
    }

    function Tb(tt, jt, bt) {
      return dt = Ib(tt, jb[0]), qt = Ib(jt, jb[1]), Kt = Ib(bt, jb[2]), dt + jb[0] * (qt + jb[1] * Kt);
      var dt, qt, Kt
    }

    function nb(tt, jt, bt) {
      return tt + 8 * (jt + 8 * bt)
    }

    function ob(tt, jt, bt) {
      return tt + 4 * (jt + 4 * bt)
    }
    const rb = 65535,
      ib = 0,
      Rb = 1,
      zb = 2,
      lb = 3;

    function Bb(tt) {
      return Math.ceil(tt * tt / 32)
    }
    const Yb = 8192,
      Nb = 1 << 18,
      vb = 65536,
      Ob = 294912,
      Sb = 128,
      Mb = 4096,
      Hb = 16,
      cb = 16385,
      sb = 81921,
      mb = 147457,
      eb = 4194304;
    const Ub = [0, 0, 0],
      Gb = [0, 0, 0];

    function xb(tt, jt, bt, dt) {
      ! function(tt, jt, bt) {
        const [dt, qt, Kt] = [tt[0], tt[1], tt[2]];
        let Wt, Dt, Qt;
        Math.abs(qt) < .99 ? (Wt = Kt, Dt = 0, Qt = -dt) : (Wt = -qt, Dt = dt, Qt = 0);
        const Ct = Math.hypot(Wt, Dt, Qt);
        jt[0] = Wt / Ct, jt[1] = Dt / Ct, jt[2] = Qt / Ct, bt[0] = qt * jt[2] - Kt * jt[1], bt[1] = Kt * jt[0] - dt * jt[2], bt[2] = dt * jt[1] - qt * jt[0]
      }(dt, Ub, Gb);
      const qt = 1 / 32;
      for (const [Kt, Wt] of [
          [0, Ub],
          [4, Gb]
        ]) {
        for (let bt = 0; bt < 3; bt++) tt[jt + Kt + bt] = Wt[bt] * qt;
        tt[jt + Kt + 3] = -(Wt[0] * bt[0] + Wt[1] * bt[1] + Wt[2] * bt[2]) * qt
      }
    }
    class hb {
      constructor() {
        this.words = new Uint32Array(mb), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      IJ(tt, jt) {
        this.parts = 0, this.refs = 0, this.view = tt, this.viewAt = jt;
        const bt = tt[jt + 1] * tt[jt + 6] - tt[jt + 2] * tt[jt + 5],
          dt = tt[jt + 2] * tt[jt + 4] - tt[jt] * tt[jt + 6],
          qt = tt[jt] * tt[jt + 5] - tt[jt + 1] * tt[jt + 4],
          Kt = Math.hypot(bt, dt, qt) || 1;
        this.light[0] = bt / Kt, this.light[1] = dt / Kt, this.light[2] = qt / Kt
      }
      add(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= Mb || ! function(tt, jt, bt) {
            const dt = tt[jt],
              qt = tt[jt + 1],
              Kt = tt[jt + 2],
              Wt = tt[jt + 3],
              Dt = tt[jt + 4],
              Qt = tt[jt + 5],
              Ct = tt[jt + 6],
              Jt = tt[jt + 7],
              Vt = tt[jt + 8],
              pt = tt[jt + 9],
              It = tt[jt + 10],
              Tt = tt[jt + 11],
              nt = tt[jt + 12],
              ot = tt[jt + 13],
              rt = tt[jt + 14],
              it = tt[jt + 15],
              Rt = dt * Qt - qt * Dt,
              zt = dt * Ct - Kt * Dt,
              lt = dt * Jt - Wt * Dt,
              Bt = qt * Ct - Kt * Qt,
              Yt = qt * Jt - Wt * Qt,
              Nt = Kt * Jt - Wt * Ct,
              vt = Vt * ot - pt * nt,
              Ot = Vt * rt - It * nt,
              St = Vt * it - Tt * nt,
              Mt = pt * rt - It * ot,
              Ht = pt * it - Tt * ot,
              ct = It * it - Tt * rt,
              st = Rt * ct - zt * Ht + lt * Mt + Bt * St - Yt * Ot + Nt * vt;
            if (!(Math.abs(st) > 1e-12)) return !1;
            const mt = 1 / st;
            return bt[0] = (Qt * ct - Ct * Ht + Jt * Mt) * mt, bt[1] = (Kt * Ht - qt * ct - Wt * Mt) * mt, bt[2] = (ot * Nt - rt * Yt + it * Bt) * mt, bt[3] = (It * Yt - pt * Nt - Tt * Bt) * mt, bt[4] = (Ct * St - Dt * ct - Jt * Ot) * mt, bt[5] = (dt * ct - Kt * St + Wt * Ot) * mt, bt[6] = (rt * lt - nt * Nt - it * zt) * mt, bt[7] = (Vt * Nt - It * lt + Tt * zt) * mt, bt[8] = (Dt * Ht - Qt * St + Jt * vt) * mt, bt[9] = (qt * St - dt * Ht - Wt * vt) * mt, bt[10] = (nt * Yt - ot * lt + it * Rt) * mt, bt[11] = (pt * lt - Vt * Yt - Tt * Rt) * mt, bt[12] = (Qt * Ot - Dt * Mt - Ct * vt) * mt, bt[13] = (dt * Mt - qt * Ot + Kt * vt) * mt, bt[14] = (ot * zt - nt * Bt - rt * Rt) * mt, bt[15] = (Vt * Bt - pt * zt + It * Rt) * mt, !0
          }(jt, bt, this.inverse)) return;
        const {
          view: dt,
          viewAt: qt
        } = this, Kt = bt;
        let Wt = 1 / 0,
          Dt = 1 / 0,
          Qt = -1 / 0,
          Ct = -1 / 0,
          Jt = -1 / 0;
        const [Vt, pt, It] = this.light;
        for (let lt = 0; lt < 8; lt++) {
          const bt = 1 & lt ? tt.hi[0] : tt.lo[0],
            Tt = 2 & lt ? tt.hi[1] : tt.lo[1],
            nt = 4 & lt ? tt.hi[2] : tt.lo[2],
            ot = bt * jt[Kt] + Tt * jt[Kt + 4] + nt * jt[Kt + 8] + jt[Kt + 12],
            rt = bt * jt[Kt + 1] + Tt * jt[Kt + 5] + nt * jt[Kt + 9] + jt[Kt + 13],
            it = bt * jt[Kt + 2] + Tt * jt[Kt + 6] + nt * jt[Kt + 10] + jt[Kt + 14],
            Rt = dt[qt] * ot + dt[qt + 1] * rt + dt[qt + 2] * it + dt[qt + 3],
            zt = dt[qt + 4] * ot + dt[qt + 5] * rt + dt[qt + 6] * it + dt[qt + 7];
          Wt = Math.min(Wt, Rt), Dt = Math.min(Dt, zt), Qt = Math.max(Qt, Rt), Ct = Math.max(Ct, zt), Jt = Math.max(Jt, Vt * ot + pt * rt + It * it)
        }
        if (Qt < -1 || Ct < -1 || Wt >= 1 || Dt >= 1) return;
        const Tt = this.parts++,
          nt = this.rects;
        nt[4 * Tt] = Zb(Wt), nt[4 * Tt + 1] = Zb(Dt), nt[4 * Tt + 2] = Zb(Qt), nt[4 * Tt + 3] = Zb(Ct);
        const ot = this.inverse,
          {
            cell: rt,
            dims: it,
            lo: Rt
          } = tt,
          zt = sb + Tt * Hb;
        for (let lt = 0; lt < 3; lt++) this.floats[zt + 4 * lt] = ot[lt] / rt, this.floats[zt + 4 * lt + 1] = ot[4 + lt] / rt, this.floats[zt + 4 * lt + 2] = ot[8 + lt] / rt, this.floats[zt + 4 * lt + 3] = (ot[12 + lt] - Rt[lt]) / rt;
        this.words[zt + 12] = tt.at, this.floats[zt + 13] = Jt + .001 * (1 + Math.abs(Jt)), this.words[zt + 14] = it[0] | it[1] << 8 | it[2] << 16
      }
      finish() {
        const tt = Sb,
          {
            counts: jt,
            rects: bt,
            words: dt
          } = this;
        jt.fill(0);
        let qt = 0,
          Kt = 0;
        for (; Kt < this.parts; Kt++) {
          const dt = 4 * Kt,
            Wt = (bt[dt + 2] - bt[dt] + 1) * (bt[dt + 3] - bt[dt + 1] + 1);
          if (qt + Wt > 65536) break;
          qt += Wt;
          for (let qt = bt[dt + 1]; qt <= bt[dt + 3]; qt++)
            for (let Kt = bt[dt]; Kt <= bt[dt + 2]; Kt++) jt[qt * tt + Kt]++
        }
        let Wt = 0;
        for (let Qt = 0; Qt < 16384; Qt++) dt[Qt] = Wt, Wt += jt[Qt], jt[Qt] = dt[Qt];
        dt[16384] = Wt;
        for (let Qt = 0; Qt < Kt; Qt++) {
          const qt = 4 * Qt;
          for (let Kt = bt[qt + 1]; Kt <= bt[qt + 3]; Kt++)
            for (let Wt = bt[qt]; Wt <= bt[qt + 2]; Wt++) dt[cb + jt[Kt * tt + Wt]++] = Qt
        }
        const Dt = this.floats;
        for (let Qt = 0; Qt < 16384; Qt++) {
          const tt = cb + dt[Qt],
            jt = tt + Math.min(dt[Qt + 1] - dt[Qt], 64);
          for (let bt = tt + 1; bt < jt; bt++) {
            const jt = dt[bt],
              qt = Dt[81934 + jt * Hb];
            let Kt = bt - 1;
            for (; Kt >= tt && Dt[81934 + dt[Kt] * Hb] < qt; Kt--) dt[Kt + 1] = dt[Kt];
            dt[Kt + 1] = jt
          }
        }
        this.refs = qt
      }
    }

    function Zb(tt) {
      return Math.min(127, Math.max(0, Math.floor((.5 * tt + .5) * Sb)))
    }

    function Pb(tt, jt, bt, dt, qt) {
      for (let Kt = 0; Kt < 4; Kt++)
        for (let Wt = 0; Wt < 4; Wt++) qt[4 * Kt + Wt] = tt[jt + 4 * Kt] * bt[dt + Wt] + tt[jt + 4 * Kt + 1] * bt[dt + 4 + Wt] + tt[jt + 4 * Kt + 2] * bt[dt + 8 + Wt] + tt[jt + 4 * Kt + 3] * bt[dt + 12 + Wt]
    }

    function ub(tt, jt, bt, dt, qt) {
      const Kt = tt[0] - jt,
        Wt = tt[1] - bt,
        Dt = tt[2] - dt,
        Qt = tt[3] - jt,
        Ct = tt[4] - bt,
        Jt = tt[5] - dt,
        Vt = tt[6] - jt,
        pt = tt[7] - bt,
        It = tt[8] - dt;
      if (Math.min(Kt, Qt, Vt) > qt || Math.max(Kt, Qt, Vt) < -qt) return !1;
      if (Math.min(Wt, Ct, pt) > qt || Math.max(Wt, Ct, pt) < -qt) return !1;
      if (Math.min(Dt, Jt, It) > qt || Math.max(Dt, Jt, It) < -qt) return !1;
      const Tt = Qt - Kt,
        nt = Ct - Wt,
        ot = Jt - Dt,
        rt = Vt - Qt,
        it = pt - Ct,
        Rt = It - Jt,
        zt = nt * Rt - ot * it,
        lt = ot * rt - Tt * Rt,
        Bt = Tt * it - nt * rt;
      if (Math.abs(zt * Kt + lt * Wt + Bt * Dt) > qt * (Math.abs(zt) + Math.abs(lt) + Math.abs(Bt))) return !1;
      const Yt = [Tt, nt, ot, rt, it, Rt, Kt - Vt, Wt - pt, Dt - It];
      for (let Nt = 0; Nt < 3; Nt++) {
        const tt = Yt[3 * Nt],
          jt = Yt[3 * Nt + 1],
          bt = Yt[3 * Nt + 2];
        for (let dt = 0; dt < 3; dt++) {
          const Tt = 0 === dt ? 0 : 1 === dt ? bt : -jt,
            nt = 0 === dt ? -bt : 1 === dt ? 0 : tt,
            ot = 0 === dt ? jt : 1 === dt ? -tt : 0,
            rt = Tt * Kt + nt * Wt + ot * Dt,
            it = Tt * Qt + nt * Ct + ot * Jt,
            Rt = Tt * Vt + nt * pt + ot * It,
            zt = qt * (Math.abs(Tt) + Math.abs(nt) + Math.abs(ot));
          if (Math.min(rt, it, Rt) > zt || Math.max(rt, it, Rt) < -zt) return !1
        }
      }
      return !0
    }
    const gb = new Float32Array(1);
    new Uint32Array(gb.buffer);
    var Xb = bt(40257);

    function Eb(tt) {
      const [jt, bt, dt] = Xb.r;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${tt.group}) @binding(${tt.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${jt-1}, ${bt-1}, ${dt-1});\n}\n`
    }

    function Fb(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [qt, Kt, Wt] = jb, [Dt, Qt, Ct] = tb, Jt = Math.log2(Aj), Vt = dt ? "var<private> bloxdSpCrossed: bool;\n" : "", pt = dt ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${tt.group}) @binding(${tt.XV}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${tt.group}) @binding(${tt.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${bt?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Vt}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Rb}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${zb}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${bt?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${lb}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${qt}, ${Kt}, ${Wt});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${qt} * (s.y + ${Kt} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Dt}, ${Qt}, ${Ct}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Jt}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Wb}u) {\n\t\treturn named && state == ${Kb}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Qb}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Jb}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${jt?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${jt?`\t\tif (exits && step > 0 && step % ${kb} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Jt}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${db}u || kind == ${qb}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Kb}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Qb}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${pt}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const yb = {
      group: 0,
      uniform: 0,
      XV: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Lb() {
      const tt = yb;
      return `${Eb(tt)}${Fb(tt,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${Xb.d}>,\n}\n@group(${tt.group}) @binding(${tt.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${tt.group}) @binding(${tt.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${Xb.m})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${Xb.d}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${Xb.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const kb = 2;
    const fb = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function wb(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const dt = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${jt.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        qt = "trace" === bt || "lit" === bt,
        Kt = "maskEdge" === bt ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Wt = qt ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${jt.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${jt.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===bt?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Kt};\n`;
      return `${dt}${tt.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${qt?function(){const[tt,jt,bt]=Xb.r;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${tt}.0, ${jt}.0, ${bt}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Wt}}\n`:""}${tt.airShadow?`fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${jt.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${jt.renderOffset});\n}\n`:""}`
    }
    const Ab = "bloxdSpOwnTexture";

    function td(tt) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${tt.texture}) - 1u)))`
    }
    const jd = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${cj.d.map((tt=>{let[jt,bt]=tt;return`\tbloxdSpOut.${jt} = (bloxdSpWord & ${bt}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function bd(tt) {
      return `bloxdSpFlags(${tt})`
    }
    const dd = `${fj.m}.eyePosition`;

    function qd(tt, jt, bt, dt, qt) {
      const Kt = tt.indexOf(jt);
      if (Kt < 0 || tt.indexOf(jt, Kt + 1) >= 0) throw new Error(`Lite's ${qt} program changed at the shader pack ${dt} hook: ${Kt<0?"no":"more than one"} anchor (lite/${qt}ShaderPack.ts)`);
      return tt.slice(0, Kt) + bt + tt.slice(Kt + jt.length)
    }

    function Kd(tt) {
      return tt.sunShadow || tt.airShadow
    }

    function Wd(tt, jt) {
      return jt && Kd(tt)
    }
    const Dd = {
      group: fj.f,
      ...fj.p
    };

    function Qd(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!Kd(tt)) return "";
      if (jt) {
        const jt = Dd,
          qt = "trace" === bt || "lit" === bt;
        let Kt = "";
        tt.sunShadow && (Kt = qt ? `${Fb(jt,!0,"lit"===bt)}${dt=jt,`@group(${dt.group}) @binding(${dt.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${dt.group}) @binding(${dt.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(tt, jt, bt) {
          const dt = `@group(${tt}) @binding(${jt}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return bt ? `${dt}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${fb}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((tt=>`\t{\n\t\tlet o = vec2i(${tt});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : dt
        }(jt.group, fj.r, "maskEdge" === bt));
        const Wt = {
          shadowDirection: `${fj.m}.shadowDirection`,
          renderOffset: `${fj.m}.renderOffset`,
          eyePosition: `${fj.m}.eyePosition`
        };
        return `${Eb(jt)}${Kt}${function(tt){const[jt,bt,dt]=Xb.r;return`@group(${tt.group}) @binding(${tt.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${tt.group}) @binding(${tt.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${jt}.0, ${bt}.0, ${dt}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(jt)}${wb(tt,Wt,bt)}`
      }
      var dt;
      return `${tt.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${tt.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function Cd(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!jt) return "";
      const Kt = (Wt = "fragmentInputs.vPositionW", Dt = tt.sunShadow ? {
        normal: bt,
        flags: dt
      } : null, `\n\tbloxdSpShadowPosition = ${Wt};\n${Dt?`\tbloxdSpShadowNormal = normalize(${Dt.normal});\n\tbloxdSpShadowEmissive = (${Dt.flags} & ${cj.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Dt.flags} & ${cj.e}u) != 0u;\n`:""}`);
      var Wt, Dt;
      return tt.sunShadow && ("mask" === qt || "maskEdge" === qt) ? `${Kt}${Qt="fragmentInputs.position",Ct="maskEdge"===qt,`\n\tbloxdSpShadowPixel = vec2i(${Qt}.xy);\n${Ct?`\tbloxdSpShadowZ = ${Qt}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${Qt}.z), dpdy(${Qt}.z));\n`:""}`}` : Kt;
      var Qt, Ct
    }
    const Jd = "bloxdSpTextureRotation",
      Vd = "bloxdSpTextureLayers",
      pd = `@group(${fj.f}) @binding(${fj.u}) var<storage, read> ${Vd}: array<u32>;\n`;

    function Id(tt) {
      return `\tvertexOutputs.vPackTexture = ${Vd}[min(u32(${tt}), arrayLength(&${Vd}) - 1u)];\n`
    }

    function Td(tt) {
      return void 0 !== tt.uv
    }

    function nd(tt) {
      if (!tt) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
      if (Td(tt)) return function(tt) {
        const {
          texture: jt,
          cells: bt,
          layers: dt
        } = tt, qt = `textureDimensions(${jt}, bloxdSpLevel)`, Kt = bt ? `max(vec2u(vec2f(${qt}) / ${bt}), vec2u(1u))` : qt, Wt = bt ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Kt};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${bt}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${bt}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${jt}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${qt} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Kt};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${jt}, bloxdSpAt, bloxdSpLevel);\n}\n`;
        let Dt;
        if (bt)
          if (1 === dt.length) Dt = `\treturn bloxdSpOwnTexel(${dt[0]}, bloxdSpUv, bloxdSpLevel);\n`;
          else {
            const tt = dt.length - 1;
            Dt = `\tvar bloxdSpColour = bloxdSpOwnTexel(${dt[tt]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
            for (let jt = tt - 1; jt >= 0; jt--) Dt += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${dt[jt]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
            Dt += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
          }
        else Dt = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
        return `${tt.id?`var<private> ${Ab}: u32;\n`:""}${Wt}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${td(tt)};\n\treturn ${Kt};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${tt.id?Ab:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${td(tt)};\n${Dt}}\n`
      }(tt);
      const jt = tt,
        bt = tt => {
          const bt = tt > 0 ? `bloxdSpLayer - ${jt.layers*tt}u` : "bloxdSpLayer";
          return `return textureSampleLevel(textureAtlas${tt}, ${jt.sampler}, bloxdSpTurned, ${bt}, round(bloxdSpMipLevel));`
        };
      let dt = "";
      for (let Kt = 0; Kt < jt.count - 1; Kt++) dt += `\tif (bloxdSpLayer < ${jt.layers*(Kt+1)}u) {\n\t\t${bt(Kt)}\n\t}\n`;
      const qt = jt.frame ? `${jt.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
      return `var<private> ${Jd}: u32;\n${pd}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Jd} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Jd} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Jd} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${qt}${dt}\t${bt(jt.count-1)}\n}\n`
    }

    function od(tt, jt, bt) {
      return !!tt.surface && "bloxdDefaultSurface" !== tt.surface && function(tt, jt) {
        return "liquid" === jt || !tt
      }(jt, bt)
    }

    function rd(tt, jt) {
      return tt.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${jt.vertexLocalPosition}, ${bd(jt.vertexFlags)});\n\t\tlet bloxdSpVertex = ${tt.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
    }

    function Rd(tt, jt, bt, dt, qt) {
      if (!tt.surface) return "";
      const Kt = (tt, jt) => `\n\tlet bloxdSpTexelUV = ${tt};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${jt}) - 1u));`;
      let Wt = "",
        Dt = "0u, 0u, vec2f(0.0), 0.0";
      const Qt = dt && Td(dt) ? dt : null,
        Ct = dt && !Td(dt) ? dt : null;
      if (Qt) {
        Wt = `${Qt.id?`\n\tlet bloxdSpTexture = ${Qt.id};\n\t${Ab} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${Qt.uv};${Kt(function(tt,jt){var bt;return`${null!==(bt=tt.levelUv)&&void 0!==bt?bt:tt.cells?`${jt} / ${tt.cells}`:jt} * vec2f(textureDimensions(${tt.texture}))`}(Qt,"bloxdSpUv"),Qt.texture)}`, Dt = (Qt.id ? `${Ab}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
      } else Ct && (Wt = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${Jd} = bloxdSpTexture >> 16u;${Kt(`fragmentInputs.vMainUV1 * ${(0,yj.ob)(Ct.width)}`,"textureAtlas0")}`, Dt = `bloxdSpTexture & 0xffffu, ${Jd}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
      const Jt = qt.overlayColour,
        Vt = Jt ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
        pt = "bloxdDefaultSurface" !== tt.surface || Jt ? `\n\tbaseColor = vec4f(${Vt}, baseColor.a);` : "",
        It = od(tt, jt, bt) ? `\n\t${qt.alphaOut} = bloxdSpSurface.alpha;` : "";
      return `${Wt}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${qt.alpha}, ${qt.enchantTier}, ${qt.enchantColour}, ${qt.enchantSpeed}, ${null!==Jt&&void 0!==Jt?Jt:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${qt.normal}, ${qt.localPosition}, ${bd(qt.flags)}, ${Dt});\n\tlet bloxdSpSurface = ${tt.surface}(bloxdSpSurfaceIn);${pt}${It}\n`
    }
    const zd = "bloxdSpLightIn";

    function ld(tt, jt, bt, dt) {
      if (!tt.light) return "";
      const {
        lambert: qt,
        diffuse: Kt,
        emissive: Wt,
        ambient: Dt,
        fogColour: Qt,
        fogAlpha: Ct,
        normal: Jt,
        glow: Vt
      } = dt, pt = [`${yj.m}.rgb`, `${yj.m}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", yj.i], It = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

      function Tt(tt, jt) {
        return null === Vt ? tt : `mix(${tt}, ${jt}, ${Vt})`
      }
      const nt = (jt ? pt.map(((tt, jt) => Tt(tt, It[jt]))) : It).join(", "),
        ot = bt ? Tt(qt, "0.0") : "0.0";
      return `\tvar ${zd} = BloxdLightIn(vec3f(0.0), ${ot}, ${Kt}, ${Tt(Wt,"vec3f(1.0)")}, ${Dt}, ${nt}, ${Qt}, ${Ct}, fragmentInputs.vPositionW, ${Jt}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${zd}.litColour = bloxdLitColour(bloxdSpSurface, ${zd});\n`
    }

    function Bd(tt) {
      return tt.light ? `\n\t{\n\t\tlet bloxdSpLight = ${tt.light}(bloxdSpSurface, ${zd});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
    }
    const Yd = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
      Nd = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
      vd = "\treturn color;\n}",
      Od = {
        vertexFlags: "vertexOutputs.vBlockFlags",
        vertexLocalPosition: "vec3f(0.0)",
        flags: "fragmentInputs.vBlockFlags",
        normal: "normalize(fragmentInputs.vNormalW)",
        alpha: "alpha",
        alphaOut: "alpha",
        lambert: "fragmentInputs.vTerrainLambert",
        diffuse: "material.vDiffuseColor.rgb",
        emissive: "material.emissiveAndLevel.xyz",
        ambient: "ambient",
        fogColour: "select(vec3f(0.0), uniforms.vFogColor, uniforms.vFogInfos.x != 0.0)",
        fogAlpha: "1.0 - fog",
        enchantTier: "0u",
        enchantColour: "vec4f(0.0)",
        enchantSpeed: "0.0",
        localPosition: "vec3f(0.0)",
        overlayColour: null,
        glow: null
      };
    const Sd = Object.freeze({});

    function Md(tt) {
      var jt;
      return !(null === (jt = (0, wj.f)(tt)) || void 0 === jt || !jt.sceneDepth)
    }

    function Hd(tt) {
      const jt = (0, wj.f)(tt);
      return !!jt && od(jt.hooks, jt.strict, jt.program)
    }

    function cd(tt, jt, bt, dt) {
      return qd(tt, jt, bt, dt, "terrain")
    }

    function sd(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
      const Kt = function(tt) {
          return (0, wj.e)(tt.packVariant, tt.liquid ? "liquid" : "terrain")
        }(tt),
        {
          hooks: Wt
        } = Kt,
        Dt = Wd(Kt, dt),
        Qt = "edge" === qt ? "maskEdge" : "plain" === qt ? "mask" : "trace",
        Ct = rd(Wt, Od);
      Ct && (jt = cd(jt, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${Ct}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
      const Jt = "atlas" === tt.texture ? {
          count: tt.atlasCount,
          layers: tt.atlasLayers,
          width: tt.qtt,
          sampler: "atlasSampler",
          frame: tt.animated ? bt : null
        } : null,
        Vt = `${Kt.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${Cd(Kt,Dt,Od.normal,Od.flags,Qt)}${Rd(Wt,Kt.strict,Kt.program,Jt,Od)}`;
      Vt && (jt = cd(jt, Yd, `${Yd.slice(0,-1)}${Vt}`, "surface"));
      const pt = Bd(Wt);
      return pt && (jt = cd(jt, Nd, `${ld(Wt,tt.lighting,tt.dirLightCount>0,Od)}${Nd}`, "light input"), jt = cd(jt, vd, `${pt.slice(1)}${vd}`, "light")), `${(0,fj.y)()}${Kt.sceneDepth?`@group(${fj.f}) @binding(${fj.o}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${dd};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Qd(Kt,Dt,Qt)}${nd(Jt)}${jd}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Kt.code}${jt}`
    }
    const md = Bt.e.WGSL;

    function ed(tt) {
      return void 0 !== tt.packVariant
    }
    const Ud = {
        DWt: 0,
        aWt: 4,
        QWt: 8,
        CWt: 12,
        fogInfos: 16,
        fogColour: 20,
        outputHeight: 23,
        sceneAmbient: 24,
        dirLights: 28,
        aoLevels: 44
      },
      Gd = Ud.aoLevels + 4,
      xd = {
        diffuse: 0,
        ambientAndCutoff: 4,
        emissiveAndLevel: 8,
        anim: 12
      },
      hd = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
      Zd = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
      Pd = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
      ud = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
      gd = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
      Xd = {
        position: 0,
        normal: 1,
        color: 2,
        uv: 3,
        packedLight: 5,
        blockFlagWords: 7
      },
      Ed = 0,
      Fd = 3,
      yd = 4,
      Ld = 5,
      kd = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${Lj.c}, ${Lj.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${Lj.c}, ${Lj.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
      fd = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((tt=>kj.d>>tt&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
    const wd = {
      BJ: "material.anim.x",
      stride: "material.anim.y",
      count: "material.anim.z",
      perTexture: tt => `animDataPerTex[${tt}]`
    };

    function Ad(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wd;
      return `\n\tlet atlasIdxIn = ${tt};\n\tlet animTick = ${bt.BJ};\n\tlet animTickStride = ${bt.stride};\n\tlet numAnimTextures = ${bt.count};\n\t${(0,Yt.c)(Bt.e.WGSL,bt.perTexture)}\n\t${jt}animLayer;\n`
    }

    function tq(tt) {
      const jt = (jt, bt) => {
        const dt = jt > 0 ? `fragmentInputs.texAtlasIndex - ${tt.atlasLayers.toFixed(1)} * ${jt.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
        return `${bt?"textureSampleLevel":"textureSample"}(textureAtlas${jt}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${dt}))${bt?", atlasLod":""})`
      };
      if (1 === tt.atlasCount) return `baseColor = ${jt(0,!1)};`;
      let bt = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,yj.ob)(tt.qtt)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
      for (let dt = 0; dt < tt.atlasCount; dt++) {
        const qt = tt.atlasLayers * (dt + 1) - .5;
        bt += `${dt>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,yj.ob)(qt)}) {\n\t\tbaseColor = ${jt(dt,!0)};\n\t}`
      }
      return bt
    }

    function jq(tt) {
      return `terrain-${tt.texture}${"atlas"===tt.texture?tt.atlasCount:""}${tt.animated?"-anim":""}${tt.alphaTest?"-test":""}${tt.lighting?"-lit":""}-dir${tt.dirLightCount}${tt.packed?"-packed":""}${ed(tt)?`-sp${tt.packVariant}`:""}${tt.liquid?"-liquid":""}${tt.resting?"-rest":""}`
    }

    function bq(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      const dt = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
        const bt = "none" !== tt.texture,
          dt = "atlas" === tt.texture,
          qt = tt.dirLightCount > 0,
          Kt = ed(tt);
        if (tt.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${tt.dirLightCount}`);
        let Wt = 1,
          Dt = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
        if (dt) {
          tt.animated && (Dt += `@group(2) @binding(${Wt++}) var<storage, read> animDataPerTex: array<f32>;\n`), Dt += `@group(2) @binding(${Wt++}) var atlasSampler: sampler;\n`;
          for (let jt = 0; jt < tt.atlasCount; jt++) Dt += `@group(2) @binding(${Wt++}) var textureAtlas${jt}: texture_2d_array<f32>;\n`
        } else "single" === tt.texture && (Dt += `@group(2) @binding(${Wt++}) var diffuseSamplerSampler: sampler;\n`, Dt += `@group(2) @binding(${Wt++}) var diffuseSampler: texture_2d<f32>;\n`);
        const Qt = function(tt) {
            const jt = Xd,
              bt = "none" !== tt.texture,
              dt = "atlas" === tt.texture,
              qt = ed(tt);
            return tt.packed ? {
              declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${bt?"uv: vec2f,":""}\n\t${dt?"texAtlasIndices: f32,":""}\n\t${tt.lighting?"aPackedLightLevels: f32,":""}\n\t${qt?"blockFlagWords: vec2u,":""}\n}\n${kd}\n${fd}\n${"single"===tt.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
              parameter: "packedInputs: PackedVertexInputs",
              decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${bt?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===tt.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${dt?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${tt.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${qt?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n`
            } : {
              declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${jt.position}) position: vec3f,\n\t@location(${jt.normal}) normal: vec4f,\n\t@location(${jt.color}) color: vec4f,\n\t${bt?`@location(${jt.uv}) uv: vec2f,`:""}\n\t${tt.lighting?`@location(${jt.packedLight}) aPackedLightLevels: f32,`:""}\n\t${qt?`@location(${jt.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
              parameter: "vertexInputs: VertexInputs",
              decode: ""
            }
          }(tt),
          Ct = `\n${Pd}\n${hd}\n${Zd}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Dt}\n${oj}\n${Qt.declarations}\nstruct Varyings {\n\t${"none"===jt?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${tt.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${qt?"@location(5) vTerrainLambert: f32,":""}\n\t${bt?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${dt?"@location(7) texAtlasIndex: f32,":""}\n\t${tt.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Kt?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Kt&&dt?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${tt.resting?"":(0,yj.t)(md)}\n${gd}\n\n@vertex\nfn mainVertex(${Qt.parameter}) -> Varyings {\n\t${Qt.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Kt?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${cj.b.placed}u;`:""}\n\t${Kt&&dt?Id("vertexInputs.texAtlasIndices").trim():""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${tt.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${bt?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${dt?function(tt){return tt?Ad("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(tt.animated):""}\n\t${"single"===tt.texture&&tt.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,yj.bb)(md)}\n\t${(0,yj.K)(md,tt.dirLightCount)}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${tt.resting?"":ud}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${dt?tq(tt):""}\n\t${"single"===tt.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${bt?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${tt.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${qt?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${nj}));\n\t${ed(tt)?(0,yj.lb)(Bt.e.WGSL):(0,yj.T)(md)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
          Jt = new Set;
        tt.lighting && Jt.add("BLOXD_LIGHTING");
        qt && Jt.add("BLOXD_TERRAIN_DIRECTIONAL");
        return Xj(Ct, new Map([...Jt].map((tt => [tt, !0]))))
      }(tt, bt);
      if (!ed(tt)) return dt;
      const qt = sd(tt, dt, Ad, jt, bt);
      return "none" === bt ? qt : `${qt}${function(tt){const jt="none"!==tt.texture&&tt.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${tt.resting?"":ud}\n\t${tt.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${jt&&"atlas"===tt.texture?tq(tt):""}\n\t${jt&&"single"===tt.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${jt?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${cj.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(tt)}`
    }
    const dq = new Map([
      ["float", {
        wgsl: "f32",
        align: 1,
        floats: 1
      }],
      ["vec2", {
        wgsl: "vec2f",
        align: 2,
        floats: 2
      }],
      ["vec3", {
        wgsl: "vec3f",
        align: 4,
        floats: 3
      }],
      ["vec4", {
        wgsl: "vec4f",
        align: 4,
        floats: 4
      }],
      ["mat4", {
        wgsl: "mat4x4f",
        align: 4,
        floats: 16
      }]
    ]);

    function qq(tt, jt) {
      const bt = new Map;
      let dt = 0;
      const qt = [],
        Kt = [],
        Wt = [];
      for (const Ct of jt) {
        var Dt, Qt;
        const jt = null !== (Dt = Ct.type.trim().split(/\s+/).pop()) && void 0 !== Dt ? Dt : Ct.type,
          Jt = dq.get(jt);
        if (!Jt) throw new Error(`Lite: no uniform layout for ${Ct.name}: ${Ct.type}`);
        const Vt = null !== (Qt = Ct.arraySize) && void 0 !== Qt ? Qt : 0,
          pt = Vt ? 4 : Jt.align;
        dt = Math.ceil(dt / pt) * pt;
        const It = Vt ? 4 * Math.ceil(Jt.floats / 4) : Jt.floats;
        if (bt.set(Ct.name, {
            offset: dt,
            floats: Jt.floats,
            arraySize: Vt,
            stride: It
          }), Vt && Jt.floats <= 2) {
          const jt = `${tt}_${Wt.length}_strided`;
          Kt.push(`struct ${jt} {\n\t@size(16) el: ${Jt.wgsl},\n}`), Wt.push(Ct.name), qt.push(`\t@align(16) ${Ct.name}: array<${jt}, ${Vt}>,`)
        } else Vt ? qt.push(`\t@align(16) ${Ct.name}: array<${Jt.wgsl}, ${Vt}>,`) : qt.push(`\t${Ct.name}: ${Jt.wgsl},`);
        dt += Vt ? It * Vt : Jt.floats
      }
      return {
        slots: bt,
        floats: Math.max(4, 4 * Math.ceil(dt / 4)),
        wgsl: `${Kt.join("\n")}\nstruct ${tt} {\n${qt.join("\n")}\n}\n`,
        stridedArrays: Wt
      }
    }
    const Kq = [{
        name: "vDiffuseColor",
        type: "vec4"
      }, {
        name: "vDiffuseInfos",
        type: "vec2"
      }, {
        name: "alphaCutOff",
        type: "float"
      }, {
        name: "vEmissiveColor",
        type: "vec3"
      }, {
        name: "vAmbientColor",
        type: "vec3"
      }, {
        name: "vSpecularColor",
        type: "vec4"
      }, {
        name: "diffuseMatrix",
        type: "mat4"
      }, {
        name: "vReflectionInfos",
        type: "vec2"
      }, {
        name: "reflectionMatrix",
        type: "mat4"
      }],
      Wq = [{
        name: "vOpacityInfos",
        type: "vec2"
      }, {
        name: "opacityMatrix",
        type: "mat4"
      }],
      Dq = [{
        name: "vEmissiveInfos",
        type: "vec2"
      }, {
        name: "emissiveMatrix",
        type: "mat4"
      }];

    function aq(tt, jt) {
      return `#if defined(${tt}) && ${tt}DIRECTUV == 0\nvarying v${jt}UV: vec2f;\n#endif`
    }

    function Qq(tt, jt, bt) {
      return `#if defined(${tt}) && ${tt}DIRECTUV == 0\nif (uniforms.v${jt}Infos.x==0.)\n{vertexOutputs.v${jt}UV= (uniforms.${bt}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${jt}UV= (uniforms.${bt}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
    }

    function Cq(tt, jt, bt) {
      return `#ifdef ${tt}\n#if ${tt}DIRECTUV == 1\n#define v${jt}UV vMainUV1\n#elif ${tt}DIRECTUV == 2\n#define v${jt}UV vMainUV2\n#else\nvarying v${jt}UV: vec2f;\n#endif\nvar ${bt}SamplerSampler: sampler;\nvar ${bt}Sampler: texture_2d<f32>;\n#endif`
    }
    const Jq = {
        lights: 0,
        lightStride: 12,
        fogInfos: 96,
        fogColour: 100,
        outputHeight: 103,
        animTick: 104,
        timeMs: 105
      },
      Vq = 256,
      pq = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
      Iq = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
      Tq = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
      nq = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
      oq = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
      rq = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
      iq = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
      Rq = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Iq}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${aq("OPACITY","Opacity")}\n${aq("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${iq}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${Tq}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Qq("OPACITY","Opacity","opacity")}\n${Qq("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${nq}\n#define CUSTOM_VERTEX_MAIN_END\n${oq}\n}\n`;
    const zq = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${Cq("OPACITY","Opacity","opacity")}\n${Cq("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${iq}\n${rq}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((tt,jt)=>function(tt){const jt=`
    frame.lights[LITE_LIGHT$ {
        tt
      }
      _SLOT] `;return`
    #ifdef LIGHT$ {
      tt
    }\
    nvar diffuse$ {
      tt
    }: vec4f = $ {
      jt
    }.vLightDiffuse;\
    n #define CUSTOM_LIGHT$ {
      tt
    }
    _COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
      jt
    }.vLightData, diffuse$ {
      tt
    }.rgb, $ {
      jt
    }.vLightSpecular.rgb, diffuse$ {
      tt
    }.a, glossiness);\
    nshadow = 1.;\
    naggShadow += shadow;\
    nnumLights += 1.0;\
    ndiffuseBase += info.diffuse * shadow;\
    n #endif`}(jt))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, lq = /^([gimus]+)!/, Bq = new Set;

    function Yq(tt) {
      Bq.has(tt) || (Bq.add(tt), console.warn(`Lite: no place for plugin code at ${tt} in the standard shader: it is left out`))
    }

    function Nq(tt, jt) {
      let bt = tt;
      const dt = new Map;
      for (const [Kt, Wt] of jt) {
        var qt;
        dt.set(Kt, `${null!==(qt=dt.get(Kt))&&void 0!==qt?qt:""}${Wt}\n`)
      }
      for (const [Kt, Wt] of dt) {
        if (!Kt.startsWith("!")) {
          const tt = `#define ${Kt}`;
          if (!bt.includes(tt)) {
            Yq(Kt);
            continue
          }
          bt = bt.replace(tt, (() => `\n${Wt}\n${tt}`));
          continue
        }
        let tt = Kt.substring(1),
          jt = "g";
        if (tt.startsWith("!")) jt = "", tt = tt.substring(1);
        else {
          const bt = lq.exec(tt);
          bt && (jt = bt[1], tt = tt.substring(jt.length + 1))
        }
        const dt = new RegExp(tt, jt.includes("g") ? jt : `${jt}g`);
        let qt = dt.exec(bt);
        for (qt || Yq(Kt); qt;) {
          const tt = qt,
            jt = Wt.replace(/\$(\d+)/g, ((jt, bt) => Number(bt) < tt.length ? tt[Number(bt)] : ""));
          bt = bt.substring(0, tt.index) + jt + bt.substring(tt.index + tt[0].length), dt.lastIndex = tt.index + jt.length, qt = dt.exec(bt)
        }
      }
      return bt
    }
    const vq = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
      Oq = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
      Sq = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

    function Mq(tt) {
      const jt = {
        attributes: [],
        varyings: [],
        uniforms: [],
        textures: [],
        samplers: new Set,
        body: ""
      };
      let bt = tt.replace(vq, ((tt, bt, dt, qt, Kt, Wt) => ("attribute" === bt ? jt.attributes.push({
        name: Kt,
        type: Wt
      }) : void 0 === bt ? jt.varyings.push({
        name: Kt,
        type: Wt,
        interpolation: cq(Wt, dt, qt)
      }) : jt.uniforms.push({
        name: Kt,
        type: Hq(Wt)
      }), "")));
      return bt = bt.replace(Oq, ((tt, bt) => (jt.samplers.add(bt), ""))), bt = bt.replace(Sq, ((tt, bt, dt) => (jt.textures.push({
        name: bt,
        type: dt
      }), ""))), jt.body = bt, jt
    }

    function Hq(tt) {
      const jt = tt.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
        bt = new Map([
          ["f32", "float"],
          ["vec2f", "vec2"],
          ["vec3f", "vec3"],
          ["vec4f", "vec4"],
          ["mat4x4f", "mat4"]
        ]).get(jt);
      if (!bt) throw new Error(`Lite: unsupported uniform type ${tt}`);
      return bt
    }

    function cq(tt, jt, bt) {
      return void 0 === jt && void 0 === bt ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(tt.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === jt ? "@interpolate(flat) " : `@interpolate(${null!==jt&&void 0!==jt?jt:"perspective"}, ${null!==bt&&void 0!==bt?bt:"center"}) `
    }

    function sq(tt) {
      return Gq({
        defines: tt.defines,
        vertex: Nq(Rq, tt.vertexCode),
        fragment: Nq(zq, tt.fragmentCode),
        members: [...Kq, ...tt.defines.has("OPACITY") ? Wq : [], ...tt.defines.has("EMISSIVE") ? Dq : [], ...tt.pluginUniforms],
        structName: "StandardUniforms"
      })
    }

    function mq(tt) {
      const jt = tt.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
      if (jt === tt) throw new Error("Lite: fragment main has no return");
      return jt
    }
    const eq = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Iq}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${Tq}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${nq}\n${oq}\n}\n`,
      Uq = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${rq}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

    function Gq(tt) {
      const jt = tt.defines,
        bt = Mq(Xj(tt.vertex, jt)),
        dt = Mq(Xj(tt.fragment, jt)),
        qt = new Map;
      for (const Rt of [...bt.varyings, ...dt.varyings]) qt.has(Rt.name) || qt.set(Rt.name, Rt);
      const Kt = [...qt.values()].map(((tt, jt) => `\t@location(${jt}) ${tt.interpolation}${tt.name}: ${tt.type},`)),
        Wt = [...tt.members];
      for (const Rt of [...bt.uniforms, ...dt.uniforms]) Wt.some((tt => tt.name === Rt.name)) || Wt.push(Rt);
      const Dt = qq(tt.structName, Wt),
        Qt = [],
        Ct = [];
      let Jt = 1;
      const Vt = new Set;
      for (const Rt of [...bt.textures, ...dt.textures]) {
        if (Vt.has(Rt.name)) continue;
        Vt.add(Rt.name);
        const tt = `${Rt.name}Sampler`,
          jt = Jt++,
          bt = Jt++,
          dt = Rt.type.startsWith("texture_2d_array") ? "2d-array" : Rt.type.startsWith("texture_cube") ? "cube" : "2d";
        Qt.push({
          name: Rt.name,
          binding: jt,
          samplerBinding: bt,
          dimension: dt
        }), Ct.push(`@group(2) @binding(${jt}) var ${Rt.name}: ${Rt.type};`), Ct.push(`@group(2) @binding(${bt}) var ${tt}: sampler;`)
      }
      for (const Rt of [...bt.samplers, ...dt.samplers])
        if (!Vt.has(Rt.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${Rt} has no texture`);
      const pt = [Pd, pq, Dt.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${tt.structName};`, ...Ct].join("\n"),
        It = bt.attributes,
        Tt = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...bt.attributes.map(((tt, jt) => `\t@location(${jt}) ${tt.name}: ${tt.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
        nt = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Kt, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
        ot = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...dt.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Kt, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", oj, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${nj}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
        rt = tt => {
          for (const jt of Dt.stridedArrays) tt = tt.replace(new RegExp(`\\b${jt}\\s*\\[(.*?)\\]`, "g"), `${jt}[$1].el`);
          return tt
        };
      return {
        vertex: `${pt}\n${Tt}\n${nt}\n${rt(bt.body)}`,
        fragment: `diagnostic(off, derivative_uniformity);\n${pt}\n${ot}\n${mq((it=rt(dt.body),it.includes("fragmentInputs.position")?it.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):it))}`,
        attributes: It,
        material: Dt,
        textures: Qt
      };
      var it
    }
    const xq = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
      hq = tt => ({
        name: tt,
        type: "vec3"
      }),
      Zq = tt => ({
        name: tt,
        type: "float"
      }),
      Pq = qq("EarthSkyUniforms", [hq("viewFrom"), Zq("exposureScale"), hq("zenithOffset"), Zq("fogOn"), hq("up"), Zq("ditherOn"), hq("sun"), Zq("turbidity"), hq("tint"), Zq("rayleigh"), hq("sunDir"), Zq("mieStrength"), hq("inScatterR"), Zq("mieFocus"), hq("inScatterM"), Zq("sunE"), hq("extinctionBeta"), Zq("sunsetMix"), Zq("mieScale"), Zq("mieBase"), Zq("mieSlope"), Zq("sunDiscE"), Zq("exposure")]),
      uq = `${Pd}\n${pq}\n${Pq.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`,
      gq = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${xq.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
      Xq = `\n${oj}\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Object.entries(Zj).map((tt=>{let[jt,bt]=tt;return`const TONE_${jt}: f32 = ${bt};`})).join(" ")}\n\n// The rest of main's prelude, as it was, for sky pack overrides that use it; the default calls none of it\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_WHITE: f32 = 1000.0;\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\n// A sky shader pack can replace earthSkyRadiance (the scattering, over EarthSkyInput) or earthSkyColour (the tonemap) by\n// name. The prelude, EarthSkyInput and both signatures are main's, so a pack written against main compiles unchanged.\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\n// The default reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\t// cos(acos(x)) is x: the Rayleigh and Mie optical lengths share this denominator\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n\tlet zenithAngle = acos(cosZenith);\n\tlet opticalLength = 1.0 / (cosZenith + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / PI), -1.253));\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = dot(input.view, sky.sunDir);\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\n// The contract for overrides: exposure is SkyMaterial's luminance (main passes sky.exposure), as Babylon's tonemap reads it.\n// The default tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with it.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${Pj};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\nfn fogFactor(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = frame.vFogInfos.y;\n\tlet fogEnd = frame.vFogInfos.z;\n\tlet fogDensity = frame.vFogInfos.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\tlet toSky = input.worldPosition - sky.viewFrom;\n\tlet radiance = earthSkyRadiance(EarthSkyInput(normalize(toSky), normalize(toSky + sky.zenithOffset), sky.sun, sky.up, sky.turbidity, sky.rayleigh, sky.mieStrength, sky.mieFocus));\n\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(earthSkyColour(radiance, sky.exposure) * input.tint + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${nj}) { colour.a = 1.0; }\n\treturn colour;\n}\n`;
    var Eq = bt(38543);
    const Fq = new Eq.sI,
      yq = new Eq.sI,
      Lq = new Eq.Quaternion,
      kq = new Float64Array(3),
      fq = new class {
        constructor() {
          this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
        }
      },
      wq = new Float64Array(16);

    function Aq(tt, jt, bt) {
      const dt = bt.worldMatrix;
      var qt;
      tt.updateFloat3("viewFrom", dt[12], dt[13], dt[14]), tt.updateFloatsFrom("zenithOffset", jt.cameraOffset, 0, 3), tt.updateFloatsFrom("up", jt.up, 0, 3), jt.luminance > 0 && (tt.updateFloat("exposure", jt.luminance), tt.updateFloat("exposureScale", (qt = jt.luminance, Math.log2(2 / Math.pow(qt, 4))))), tt.updateFloat("turbidity", jt.turbidity), tt.updateFloat("rayleigh", jt.rayleigh), tt.updateFloat("mieStrength", jt.mieCoefficient), tt.updateFloat("mieFocus", jt.mieDirectionalG), tt.updateFloatsFrom("tint", jt.tint, 0, 3), tt.updateFloat("fogOn", jt.fog && bt.fogEnabled && 0 !== bt.fogMode ? 1 : 0), tt.updateFloat("ditherOn", jt.dithering ? 1 : 0);
      const Kt = jt.sunPosition;
      if (Fq.set(Kt[0], Kt[1], Kt[2]), !jt.useSunPosition) {
        const tt = Math.PI * (jt.inclination - .5),
          bt = 2 * Math.PI * (jt.azimuth - .5);
        Fq.set(jt.distance * Math.cos(bt) * Math.cos(tt), jt.distance * Math.sin(-tt), jt.distance * Math.sin(bt) * Math.cos(tt)), Eq.Quaternion.FromUnitVectorsToRef(Eq.sI.UpReadOnly, yq.set(jt.up[0], jt.up[1], jt.up[2]), Lq), Fq.rotateByQuaternionToRef(Lq, Fq)
      }
      tt.updateVector3("sun", Fq), kq[0] = Fq.x, kq[1] = Fq.y, kq[2] = Fq.z;
      const Wt = hj(jt, kq, fq);
      tt.updateFloatsFrom("sunDir", Wt.sunDir, 0, 3), tt.updateFloat("sunE", Wt.sunE), tt.updateFloatsFrom("inScatterR", Wt.inScatterR, 0, 3), tt.updateFloatsFrom("inScatterM", Wt.inScatterM, 0, 3), tt.updateFloatsFrom("extinctionBeta", Wt.extinctionBeta, 0, 3), tt.updateFloat("sunsetMix", Wt.sunsetMix), tt.updateFloat("sunDiscE", Wt.sunDiscE), tt.updateFloat("mieScale", Wt.mieScale), tt.updateFloat("mieBase", Wt.mieBase), tt.updateFloat("mieSlope", Wt.mieSlope)
    }

    function tK(tt, jt) {
      const bt = wq;
      bt[0] = jt.far, bt[5] = jt.far, bt[10] = jt.far, bt[15] = 1;
      const dt = tt.infiniteDistance;
      for (let qt = 0; qt < 3; qt++) bt[12 + qt] = tt.position[qt] + (dt ? jt.worldMatrix[12 + qt] : 0);
      return wq
    }
    class jK {
      constructor() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
      }
      reset() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
      }
      bind(tt, jt, bt, dt, qt) {
        bt !== this.pipeline && (tt.setPipeline(bt), this.pipeline = bt), tt.setBindGroup(1, dt, [qt]);
        const Kt = jt.material.bindGroup;
        Kt !== this.materialGroup && (tt.setBindGroup(2, Kt), this.materialGroup = Kt);
        const Wt = jt.program.packGroup;
        Wt && Wt !== this.packGroup && (tt.setBindGroup(fj.f, Wt), this.packGroup = Wt);
        const {
          vertexBuffers: Dt,
          vertexOffsets: Qt
        } = this;
        for (let Ct = 0; Ct < jt.vertexBuffers.length; Ct++) Dt[Ct] === jt.vertexBuffers[Ct] && Qt[Ct] === jt.vertexOffsets[Ct] || (tt.setVertexBuffer(Ct, jt.vertexBuffers[Ct], jt.vertexOffsets[Ct]), Dt[Ct] = jt.vertexBuffers[Ct], Qt[Ct] = jt.vertexOffsets[Ct]);
        jt.indexBuffer && jt.indexBuffer !== this.indexBuffer && (tt.setIndexBuffer(jt.indexBuffer, jt.indexFormat), this.indexBuffer = jt.indexBuffer)
      }
    }
    class bK {
      constructor(tt, jt, bt, dt) {
        this.modelMeshes = tt, this.Ftt = jt, this.maker = bt, this.warnOnce = dt, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (tt, jt) => {
          (jt < -1 || jt > 1) && this.warnOnce(`group:${jt}`, `rendering group ${jt} is not drawn`)
        }
      }
      clear() {
        this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
      }
      collect(tt) {
        this.collectGroup(tt, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(tt, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(tt, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Ftt.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(dK), this.transparentDraws.sort(qK)
      }
      collectGroup(tt, jt, bt, dt, qt) {
        const Kt = this.modelMeshes.group(jt),
          Wt = this.Ftt.group(jt),
          Dt = 0 === jt ? null === Wt || void 0 === Wt ? void 0 : Wt.opaque : void 0;
        this.collectList(tt, null === Kt || void 0 === Kt ? void 0 : Kt.opaque, Dt || null === Wt || void 0 === Wt ? void 0 : Wt.opaque, jt, !1, bt, qt), Dt && (this.Ftt.drawn += this.maker.bundleDraws(tt, Dt, jt)), this.collectList(tt, null === Kt || void 0 === Kt ? void 0 : Kt.alphaTest, void 0, jt, !1, bt, qt), this.collectList(tt, null === Kt || void 0 === Kt ? void 0 : Kt.transparent, null === Wt || void 0 === Wt ? void 0 : Wt.transparent, jt, !0, dt, qt)
      }
      collectList(tt, jt, bt, dt, qt, Kt, Wt) {
        var Dt;
        const Qt = Kt.length;
        jt && this.maker.pushDraws(tt, jt.units, jt.units.length, dt, qt, Kt, jt.rows), bt && (this.Ftt.drawn += this.maker.pushDraws(tt, bt, bt.length, dt, qt, Kt));
        const Ct = qt ? null === (Dt = this.modelMeshes.group(dt)) || void 0 === Dt ? void 0 : Dt.text : void 0;
        Ct && this.maker.pushDraws(tt, Ct.units, Ct.units.length, dt, !0, Kt, Ct.rows), Wt && KK(Kt, Qt)
      }
    }

    function dK(tt, jt) {
      return tt.program.id - jt.program.id || tt.material.owner.uniqueId - jt.material.owner.uniqueId
    }

    function qK(tt, jt) {
      return tt.material.owner.uniqueId - jt.material.owner.uniqueId
    }

    function KK(tt, jt) {
      for (let bt = jt + 1; bt < tt.length; bt++) {
        const dt = tt[bt];
        let qt = bt - 1;
        for (; qt >= jt && qK(tt[qt], dt) > 0; qt--) tt[qt + 1] = tt[qt];
        tt[qt + 1] = dt
      }
    }
    const WK = {};

    function DK(tt) {
      return tt.hasThinInstances ? "thin" : tt.JWt || tt._userInstancedBuffersStorage ? "instanced" : "none"
    }

    function aK(tt, jt, bt) {
      return tt ? (bt._needUVs = !0, tt.optimizeUVAllocation && (0, St.I)(tt.matrix) ? (bt[`${jt}DIRECTUV`] = tt.uvSet + 1, bt[`MAINUV${tt.uvSet+1}`] = !0) : bt[`${jt}DIRECTUV`] = 0, !0) : (bt[`${jt}DIRECTUV`] = 0, !1)
    }

    function QK(tt) {
      const jt = new Map;
      for (const bt in tt) {
        if (95 === bt.charCodeAt(0)) continue;
        const dt = tt[bt],
          qt = typeof dt;
        "number" === qt || "string" === qt ? jt.set(bt, String(dt)) : dt && "function" !== qt && jt.set(bt, !0)
      }
      return jt
    }

    function CK(tt) {
      const jt = {
        markAllAsDirty: () => {}
      };
      for (const {
          defines: bt
        }
        of tt.features)
        for (const tt in bt) jt[tt] = bt[tt];
      return jt
    }

    function JK(tt) {
      const jt = tt.parts.geometry;
      return null !== jt && void 0 !== jt && jt.live ? jt : null
    }

    function VK(tt) {
      var jt;
      return null !== (jt = JK(tt)) && void 0 !== jt ? jt : WK
    }
    class pK {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
        this.resources = tt, this.warnOnce = jt, this.programWithModel = bt, this.packFailed = dt, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
      }
      programFor(tt, jt, bt, dt, qt) {
        const Kt = jt.owner;
        let Wt = this.drawStates.get(jt);
        if (!Wt) {
          const tt = jt.parts.materials[jt.range];
          if (!tt) return this.warnOnce("model", `${bt.name} on ${Kt.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
          Wt = {
            defines: CK(tt),
            model: tt,
            modelVersion: -1,
            definesKey: "",
            program: null,
            instancing: qt,
            groupId: dt,
            geometry: null,
            instanceLayout: null,
            definesBits: 0,
            packVariant: 0
          }, this.drawStates.set(jt, Wt)
        }
        if (this.programCurrent(Wt, jt, qt, dt)) return Wt.program;
        const {
          model: Dt
        } = Wt, Qt = VK(jt), Ct = this.instanceLayout(Kt, qt), Jt = this.definesBits(Kt);
        if (!this.prepareModelDefines(tt, Kt, Dt, Wt.defines, dt, qt)) return null;
        Wt.instancing = qt, Wt.groupId = dt, Wt.modelVersion = Dt.version, Wt.geometry = Qt, Wt.instanceLayout = Ct, Wt.definesBits = Jt;
        const Vt = function(tt) {
          let jt = "";
          for (const [bt, dt] of tt) jt += !0 === dt ? `${bt};` : `${bt}=${dt};`;
          return jt
        }(QK(Wt.defines));
        return Vt === Wt.definesKey && Wt.packVariant === this.modelPackVariant && Wt.program && !this.packFailed(Wt.program) || (Wt.definesKey = Vt, Wt.packVariant = this.modelPackVariant, Wt.program = this.programWithModel(Dt, Wt.defines, Vt)), Wt.program
      }
      programCurrent(tt, jt, bt, dt) {
        return null !== tt.program && !this.packFailed(tt.program) && tt.instancing === bt && tt.groupId === dt && this.definesHold(tt, jt, bt)
      }
      definesHold(tt, jt, bt) {
        return tt.modelVersion === tt.model.version && tt.geometry === VK(jt) && tt.instanceLayout === this.instanceLayout(jt.owner, bt) && tt.definesBits === this.definesBits(jt.owner) && tt.packVariant === this.modelPackVariant
      }
      modelPackKind(tt) {
        var jt;
        return 0 === this.modelPackVariant ? null : null !== (jt = (0, vt.A)(tt, Nt.j.name)) && void 0 !== jt && jt.active ? "placed" : tt.item ? "item" : tt.lifeform ? "lifeform" : tt.box ? "box" : null
      }
      instanceLayout(tt, jt) {
        var bt, dt, qt;
        return "thin" === jt ? null !== (qt = this.resources.Stt.get(tt)) && void 0 !== qt ? qt : null : "instanced" === jt && null !== (bt = null === (dt = tt._userInstancedBuffersStorage) || void 0 === dt ? void 0 : dt.interleavedKinds) && void 0 !== bt ? bt : null
      }
      definesBits(tt) {
        const jt = this.view;
        return (tt.visibility < 1 ? 1 : 0) | (tt.hasVertexAlpha ? 2 : 0) | (tt.applyFog ? 4 : 0) | (tt.useVertexColors ? 8 : 0) | (tt.nonUniformScaling ? 16 : 0) | (jt.fogEnabled && 0 !== jt.fogMode ? 32 : 0) | (jt.lightsEnabled ? 64 : 0) | jt.lightCount << 7
      }
      prepareLightDefines(tt, jt, bt) {
        let dt = 0;
        if (this.view.lightsEnabled && !jt) {
          const jt = Math.min(bt, 4);
          for (; dt < this.view.lightCount && (tt[`LIGHT${dt}`] = !0, tt[`LITE_LIGHT${dt}_SLOT`] = dt, dt++, tt._needNormals = !0, dt !== jt););
        }
        for (let qt = dt; qt < 4; qt++) tt[`LIGHT${qt}`] = !1, tt[`LITE_LIGHT${qt}_SLOT`] = void 0
      }
      prepareModelDefines(tt, jt, bt, dt, qt, Kt) {
        const {
          features: Wt
        } = bt;
        dt._needNormals = !1, dt._needUVs = !1;
        const Dt = this.view;
        this.prepareLightDefines(dt, bt.disableLighting, bt.maxSimultaneousLights), dt.MAINUV1 = !1, dt.MAINUV2 = !1;
        const Qt = bt.diffuseTexture;
        Qt ? (dt._needUVs = !0, dt.DIFFUSE = !0, Qt.optimizeUVAllocation && (0, St.I)(Qt.matrix) ? (dt.DIFFUSEDIRECTUV = Qt.uvSet + 1, dt[`MAINUV${Qt.uvSet+1}`] = !0) : dt.DIFFUSEDIRECTUV = 0, Qt.uvSet > 1 && this.warnOnce(`uvset:${bt.name}`, `${bt.name} samples UV set ${Qt.uvSet+1}, which is not supported`)) : (dt.DIFFUSE = !1, dt.DIFFUSEDIRECTUV = 0);
        const Ct = bt.opacityTexture,
          Jt = bt.emissiveTexture;
        dt.OPACITY = aK(Ct, "OPACITY", dt), dt.OPACITYRGB = null !== Ct && Ct.getAlphaFromRGB, dt.EMISSIVE = aK(Jt, "EMISSIVE", dt), (Ct && Ct.uvSet > 1 || Jt && Jt.uvSet > 1) && this.warnOnce(`uvset:${bt.name}`, `${bt.name} samples a UV set past 2, which is not supported`);
        const Vt = bt.reflectionTexture,
          pt = null !== Vt;
        if (pt) {
          if (!this.resources.boundTexture(Vt)) return !1;
          dt._needNormals = !0
        }
        dt.REFLECTION = pt, dt.REFLECTIONMAP_3D = pt, dt.REFLECTIONMAP_SKYBOX = pt, dt.REFLECTIONMAP_OPPOSITEZ = pt && (tt.useRightHandedSystem ? !Vt.invertZ : Vt.invertZ), dt.ROUGHNESS = pt && bt.roughness > 0, dt.REFLECTIONOVERALPHA = pt && bt.useReflectionOverAlpha, dt.LITE_REFLECTION_LUMINANCE = pt && "cube" === Vt.source.kind && Vt.source.luminance, (jt.skeleton || jt.morphTargetManager) && this.warnOnce(`skin:${jt.name}`, `${jt.name} has bones or morph targets, which are not supported`), dt.FOG = bt.fogEnabled && jt.applyFog && Dt.fogEnabled && 0 !== Dt.fogMode, dt.NONUNIFORMSCALING = jt.nonUniformScaling;
        const {
          visibility: It,
          hasVertexAlpha: Tt
        } = jt;
        dt.ALPHATEST = (0, vt.W)(bt, It, Tt), dt.ALPHAFROMDIFFUSE = (0, vt.gb)(bt), dt.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== bt.transparencyMode, dt.ALPHABLEND = null === bt.transparencyMode || (0, vt.S)(bt, It, Tt), dt.PREMULTIPLYALPHA = 7 === bt.alphaMode || 8 === bt.alphaMode, dt.EMISSIVEASILLUMINATION = bt.useEmissiveAsIllumination, dt.LINKEMISSIVEWITHDIFFUSE = bt.linkEmissiveWithDiffuse, dt.TWOSIDEDLIGHTING = !bt.backFaceCulling && bt.twoSidedLighting, dt.INSTANCES = "none" !== Kt, dt.THIN_INSTANCES = "thin" === Kt, dt.LITE_FRONT_LAYER = qt >= 1;
        for (const {
            feature: Yt,
            state: Nt,
            active: vt
          }
          of Wt) {
          var nt, ot;
          if (vt) null === (nt = (ot = (0, mj.i)(Yt)).prepareDefinesBeforeAttributes) || void 0 === nt || nt.call(ot, Nt, dt, tt, jt)
        }
        this.modelPackKind(bt) && (dt._needNormals = !0), dt.NORMAL = dt._needNormals && jt.isVerticesDataPresent("normal"), dt.UV1 = dt._needUVs && jt.isVerticesDataPresent("uv"), dt.UV2 = dt._needUVs && jt.isVerticesDataPresent("uv2");
        const rt = jt.useVertexColors && jt.isVerticesDataPresent("color");
        dt.VERTEXCOLOR = rt, dt.VERTEXALPHA = jt.hasVertexAlpha && rt, dt.INSTANCESCOLOR = "none" !== Kt && jt.isVerticesDataPresent("instanceColor");
        for (const {
            feature: Yt,
            state: Nt,
            active: vt
          }
          of Wt) {
          var it, Rt;
          if (vt) null === (it = (Rt = (0, mj.i)(Yt)).prepareDefines) || void 0 === it || it.call(Rt, Nt, dt, tt, jt, bt)
        }
        const zt = tt.HI();
        for (const {
            feature: Yt,
            state: Nt,
            active: vt
          }
          of Wt) {
          var lt, Bt;
          if (vt && !1 === (null === (lt = (Bt = (0, mj.i)(Yt)).isReadyForSubMesh) || void 0 === lt ? void 0 : lt.call(Bt, Nt, dt, tt, zt))) return !1
        }
        return !0
      }
    }

    function IK(tt, jt, bt) {
      return tt.codeVersion !== jt.version && function(tt, jt) {
        const bt = [],
          dt = [];
        for (const {
            feature: pt,
            state: It,
            active: Tt
          }
          of jt.features) {
          var qt, Kt, Wt, Dt;
          if (Tt) TK(null === (qt = (Kt = (0, mj.i)(pt)).getCustomCode) || void 0 === qt ? void 0 : qt.call(Kt, It, "vertex", Bt.e.WGSL), bt), TK(null === (Wt = (Dt = (0, mj.i)(pt)).getCustomCode) || void 0 === Wt ? void 0 : Wt.call(Dt, It, "fragment", Bt.e.WGSL), dt)
        }
        const Qt = [];
        for (const {
            feature: pt,
            state: It
          }
          of jt.features) {
          var Ct, Jt;
          const tt = null === (Ct = (Jt = (0, mj.i)(pt)).getUniforms) || void 0 === Ct ? void 0 : Ct.call(Jt, It, Bt.e.WGSL);
          for (const jt of null !== (Vt = null === tt || void 0 === tt ? void 0 : tt.ubo) && void 0 !== Vt ? Vt : []) {
            var Vt;
            jt.size && jt.type && Qt.push({
              name: jt.name,
              type: jt.type,
              arraySize: jt.arraySize
            })
          }
        }
        tt.vertexCode = bt, tt.fragmentCode = dt, tt.pluginUniforms = Qt, tt.codeKey = JSON.stringify([bt, dt, Qt]), tt.codeVersion = jt.version
      }(tt, jt), `${bt}#${tt.codeKey}`
    }

    function TK(tt, jt) {
      if (tt)
        for (const bt in tt) tt[bt] && jt.push([bt, tt[bt]])
    }
    const nK = new Map([
      [512, "never"],
      [513, "greater"],
      [514, "equal"],
      [515, "greater-equal"],
      [516, "less"],
      [517, "not-equal"],
      [518, "less-equal"],
      [519, "always"]
    ]);
    class oK {
      constructor(tt) {
        this.warnOnce = tt, this.states = new Map
      }
      renderState(tt, jt, bt, dt) {
        var qt;
        let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
          Wt = null !== (qt = tt.sideOrientation) && void 0 !== qt ? qt : jt.sideOrientation;
        jt._getWorldMatrixDeterminant() < 0 && (Wt = 0 === Wt ? 1 : 0);
        const Dt = "triangle-list" === Kt,
          Qt = bt ? tt.alphaMode : 0,
          Ct = (!bt || (0 === Qt || tt.forceDepthWrite)) && !tt.disableDepthWrite,
          Jt = Dt && tt.backFaceCulling ? tt.cullBackFaces ? "back" : "front" : "none",
          Vt = Dt && 0 !== Wt ? "ccw" : "cw",
          pt = tt.depthFunction,
          It = Dt ? tt.zOffset : 0,
          Tt = Dt ? tt.zOffsetUnits : 0,
          nt = !tt.disableColorWrite;
        return dt && dt.alphaMode === Qt && dt.depthWrite === Ct && dt.depthFunction === pt && dt.cullMode === Jt && dt.frontFace === Vt && dt.zOffset === It && dt.zOffsetUnits === Tt && dt.colourWrite === nt && dt.topology === Kt ? dt : this.stateFor(Qt, Ct, pt, Jt, Vt, It, Tt, nt, Kt)
      }
      stateFor(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = `${tt}|${jt}|${bt}|${dt}|${qt}|${Kt}|${Wt}|${Dt}|${Qt}`;
        let Jt = this.states.get(Ct);
        if (!Jt) {
          var Vt;
          const pt = tt ? Wj(tt) : null;
          tt && !pt && this.warnOnce(`alpha:${tt}`, `alpha mode ${tt} is not supported`), Jt = {
            key: Ct,
            alphaMode: tt,
            depthFunction: bt,
            zOffset: Kt,
            zOffsetUnits: Wt,
            topology: Qt,
            blend: pt,
            depthWrite: jt,
            depthCompare: bt && null !== (Vt = nK.get(bt)) && void 0 !== Vt ? Vt : null,
            cullMode: dt,
            frontFace: qt,
            depthBias: -Wt,
            depthBiasSlopeScale: -Kt,
            colourWrite: Dt
          }, this.states.set(Ct, Jt)
        }
        return Jt
      }
    }
    var rK = bt(38816);

    function iK(tt) {
      if (!tt.frozen) return -1;
      let jt = tt.version;
      for (const {
          feature: bt,
          state: dt,
          active: qt
        }
        of tt.features) {
        if (!qt || !bt.bind) continue;
        const tt = (0, mj.i)(bt).uniformsVersion;
        if (!tt) return -1;
        jt += tt(dt)
      }
      return jt
    }
    class RK {
      constructor(tt, jt, bt) {
        this.slots = tt, this.data = jt, this.textures = bt, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
      }
      updateFloat(tt, jt) {
        this.write4(tt, jt, 0, 0, 0, 1)
      }
      updateFloat2(tt, jt, bt) {
        this.write4(tt, jt, bt, 0, 0, 2)
      }
      updateFloat3(tt, jt, bt, dt) {
        this.write4(tt, jt, bt, dt, 0, 3)
      }
      updateFloat4(tt, jt, bt, dt, qt) {
        this.write4(tt, jt, bt, dt, qt, 4)
      }
      updateVector3(tt, jt) {
        this.write4(tt, jt.x, jt.y, jt.z, 0, 3)
      }
      updateVector4(tt, jt) {
        this.write4(tt, jt.x, jt.y, jt.z, jt.w, 4)
      }
      updateColor3(tt, jt) {
        this.write4(tt, jt.r, jt.g, jt.b, 0, 3)
      }
      updateColor4(tt, jt, bt) {
        this.write4(tt, jt.r, jt.g, jt.b, bt, 4)
      }
      updateFloatsFrom(tt, jt, bt, dt) {
        const qt = this.slots.get(tt);
        if (!qt) return;
        const Kt = this.data,
          Wt = qt.offset;
        for (let Dt = 0; Dt < dt; Dt++) Kt[Wt + Dt] = jt[bt + Dt]
      }
      updateFloat3TimesFloats(tt, jt, bt, dt) {
        const qt = this.slots.get(tt);
        if (!qt) return;
        const Kt = this.data,
          Wt = qt.offset;
        Kt[Wt] = jt[bt] * dt[0], Kt[Wt + 1] = jt[bt + 1] * dt[1], Kt[Wt + 2] = jt[bt + 2] * dt[2]
      }
      ajt(tt, jt) {
        const bt = this.slots.get(tt);
        bt && this.data.set(jt.m, bt.offset)
      }
      updateMatrixFloats(tt, jt) {
        const bt = this.slots.get(tt);
        bt && this.data.set(jt, bt.offset)
      }
      updateFloatArray(tt, jt) {
        const bt = this.slots.get(tt);
        if (!bt) return;
        if (!bt.arraySize || bt.stride === bt.floats) return void this.data.set(jt, bt.offset);
        const dt = Math.min(jt.length, bt.floats * bt.arraySize);
        for (let qt = 0; qt < dt; qt++) this.data[bt.offset + Math.floor(qt / bt.floats) * bt.stride + qt % bt.floats] = jt[qt]
      }
      updateArray(tt, jt) {
        this.updateFloatArray(tt, jt)
      }
      setTexture(tt, jt) {
        this.textures.set(tt, jt), this.expected.delete(tt)
      }
      expectTexture(tt) {
        this.textures.set(tt, null), this.expected.add(tt)
      }
      write4(tt, jt, bt, dt, qt, Kt) {
        const Wt = this.slots.get(tt);
        if (!Wt) return;
        const Dt = this.data,
          Qt = Wt.offset;
        Dt[Qt] = jt, Kt > 1 && (Dt[Qt + 1] = bt), Kt > 2 && (Dt[Qt + 2] = dt), Kt > 3 && (Dt[Qt + 3] = qt)
      }
    }

    function zK(tt, jt) {
      const bt = Jq,
        dt = rK.e,
        qt = tt.lights,
        Kt = Math.min(tt.lightCount, 8);
      for (let Wt = 0; Wt < Kt; Wt++) {
        const tt = bt.lights + Wt * bt.lightStride,
          Kt = Wt * rK.b;
        jt[tt] = qt[Kt + dt.vector], jt[tt + 1] = qt[Kt + dt.vector + 1], jt[tt + 2] = qt[Kt + dt.vector + 2], jt[tt + 3] = qt[Kt + dt.kind] === rK.d.directional ? 1 : 0, jt[tt + 4] = qt[Kt + dt.diffuse], jt[tt + 5] = qt[Kt + dt.diffuse + 1], jt[tt + 6] = qt[Kt + dt.diffuse + 2], jt[tt + 7] = qt[Kt + dt.range], jt[tt + 8] = qt[Kt + dt.specular], jt[tt + 9] = qt[Kt + dt.specular + 1], jt[tt + 10] = qt[Kt + dt.specular + 2], jt[tt + 11] = qt[Kt + dt.range]
      }
      jt[bt.fogInfos] = tt.fogMode, jt[bt.fogInfos + 1] = tt.fogStart, jt[bt.fogInfos + 2] = tt.fogEnd, jt[bt.fogInfos + 3] = tt.fogDensity, jt[bt.fogColour] = tt.fogColour[0], jt[bt.fogColour + 1] = tt.fogColour[1], jt[bt.fogColour + 2] = tt.fogColour[2], jt[bt.outputHeight] = tt.renderHeight, jt[bt.animTick] = tt.animTick, jt[bt.timeMs] = tt.timeMs
    }
    class lK {
      constructor(tt) {
        this.instancesOf = tt
      }
      refreshModelUniforms(tt, jt, bt, dt) {
        const qt = iK(bt);
        if (qt >= 0 && qt === jt.heldVersion && jt.textures.get("diffuseSampler") === bt.diffuseTexture && jt.textures.get("reflectionCubeSampler") === bt.reflectionTexture && jt.textures.get("opacitySampler") === bt.opacityTexture && jt.textures.get("emissiveSampler") === bt.emissiveTexture) return !0;
        if (qt < 0)
          for (const Kt of this.instancesOf(bt)) Kt.heldVersion = -1;
        return this.writeModelUniforms(tt, jt, bt, dt), jt.heldVersion = qt, !1
      }
      writeModelUniforms(tt, jt, bt, dt) {
        const {
          ubo: qt
        } = jt, Kt = bt.diffuseTexture, Wt = bt.diffuseColor;
        qt.updateFloat4("vDiffuseColor", Wt[0], Wt[1], Wt[2], bt.alpha), Kt && (qt.updateFloat2("vDiffuseInfos", Kt.uvSet, Kt.level), qt.updateMatrixFloats("diffuseMatrix", Kt.matrix)), qt.updateFloat("alphaCutOff", bt.alphaCutOff), qt.updateFloatsFrom("vEmissiveColor", bt.emissiveColor, 0, 3), qt.updateFloat3TimesFloats("vAmbientColor", dt.ambientColour, 0, bt.ambientColor);
        const Dt = bt.specularColor;
        qt.updateFloat4("vSpecularColor", Dt[0], Dt[1], Dt[2], bt.specularPower), qt.setTexture("diffuseSampler", Kt);
        const Qt = bt.opacityTexture;
        Qt && (qt.updateFloat2("vOpacityInfos", Qt.uvSet, Qt.level), qt.updateMatrixFloats("opacityMatrix", Qt.matrix)), qt.setTexture("opacitySampler", Qt);
        const Ct = bt.emissiveTexture;
        Ct && (qt.updateFloat2("vEmissiveInfos", Ct.uvSet, Ct.level), qt.updateMatrixFloats("emissiveMatrix", Ct.matrix)), qt.setTexture("emissiveSampler", Ct);
        const Jt = bt.reflectionTexture;
        Jt && qt.updateMatrixFloats("reflectionMatrix", Jt.matrix), qt.updateFloat2("vReflectionInfos", Jt ? Jt.level * tt.iblIntensity : 0, bt.roughness), qt.setTexture("reflectionCubeSampler", Jt);
        const Vt = tt.HI();
        for (const {
            feature: Tt,
            state: nt,
            active: ot
          }
          of bt.features) {
          var pt, It;
          if (ot) null === (pt = (It = (0, mj.i)(Tt)).bind) || void 0 === pt || pt.call(It, nt, qt, tt, Vt)
        }
      }
    }

    function BK(tt) {
      const jt = tt.replace(/\s+/g, "");
      return /u32|^vec\du$/.test(jt) ? "u32" : /i32|^vec\di$/.test(jt) ? "i32" : "f32"
    }

    function YK(tt, jt) {
      const bt = tt.getSize(),
        dt = BK(jt),
        qt = tt => 4 === bt ? `${tt}x4` : 2 === bt ? `${tt}x2` : null;
      if ("f32" === dt) {
        if (5126 === tt.type) return 1 === bt ? "float32" : bt >= 2 && bt <= 4 ? `float32x${bt}` : null;
        if (!tt.normalized) return null;
        switch (tt.type) {
          case 5121:
            return qt("unorm8");
          case 5120:
            return qt("snorm8");
          case 5123:
            return qt("unorm16");
          case 5122:
            return qt("snorm16")
        }
        return null
      }
      const Kt = "u32" === dt ? "uint" : "sint";
      switch (tt.type) {
        case 5125:
        case 5124:
          return 1 === bt ? `${Kt}32` : bt <= 4 ? `${Kt}32x${bt}` : null;
        case 5121:
        case 5120:
          return qt(`${Kt}8`);
        case 5123:
        case 5122:
          return qt(`${Kt}16`)
      }
      return null
    }

    function NK(tt) {
      var jt;
      const bt = /(8|16|32)(?:x(\d))?$/.exec(tt);
      return bt ? Number(bt[1]) / 8 * Number(null !== (jt = bt[2]) && void 0 !== jt ? jt : 1) : 4
    }
    class vK {
      constructor(tt, jt, bt) {
        this.resources = tt, this.limits = jt, this.warnOnce = bt, this.layouts = new Map
      }
      resolveInputs(tt, jt, bt, dt) {
        const qt = [],
          Kt = bt.program.attributes,
          Wt = [];
        for (let Jt = 0; Jt < Kt.length; Jt++) {
          const bt = Kt[Jt],
            Dt = bt.optional ? null : this.resources.vertexInput(tt, bt.name, dt);
          if (!Dt) {
            const tt = BK(bt.type),
              jt = "u32" === tt ? "uint32x4" : "i32" === tt ? "sint32x4" : "float32x4";
            Wt.push(null);
            const dt = qt.find((tt => null === tt.data));
            dt ? dt.attributes.push({
              shaderLocation: Jt,
              offset: 0,
              format: jt
            }) : qt.push({
              data: null,
              base: 0,
              stride: 0,
              step: "vertex",
              attributes: [{
                shaderLocation: Jt,
                offset: 0,
                format: jt
              }]
            });
            continue
          }
          const Qt = Dt.getBuffer();
          Wt.push(Dt);
          const Ct = YK(Dt, bt.type);
          if (!Ct) return this.warnOnce(`format:${jt}:${bt.name}`, `${jt}'s ${bt.name} (type ${Dt.type}, size ${Dt.getSize()}) has no WebGPU vertex format`), null;
          const Vt = Dt.getIsInstanced() ? "instance" : "vertex",
            pt = Dt.byteStride,
            It = NK(Ct),
            Tt = qt.find((tt => tt.data === Qt && tt.stride === pt && tt.step === Vt && Dt.byteOffset >= tt.base && Dt.byteOffset - tt.base + It <= pt));
          Tt ? Tt.attributes.push({
            shaderLocation: Jt,
            offset: Dt.byteOffset - Tt.base,
            format: Ct
          }) : qt.push({
            data: Qt,
            base: Dt.byteOffset,
            stride: pt,
            step: Vt,
            attributes: [{
              shaderLocation: Jt,
              offset: 0,
              format: Ct
            }]
          })
        }
        if (qt.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${jt}`, `${jt} needs ${qt.length} vertex buffers`), null;
        let Dt = "";
        for (const Jt of qt) {
          Dt += `${Jt.stride}${"instance"===Jt.step?"i":"v"}`;
          for (const tt of Jt.attributes) Dt += `,${tt.shaderLocation}:${tt.offset}:${tt.format}`;
          Dt += ";"
        }
        let Qt = this.layouts.get(Dt);
        Qt || (Qt = {
          key: Dt,
          buffers: qt.map((tt => ({
            arrayStride: tt.stride,
            stepMode: tt.step,
            attributes: tt.attributes
          }))),
          instanceEnds: qt.map((tt => {
            let jt = -1;
            if ("instance" === tt.step)
              for (const bt of tt.attributes) jt = Math.max(jt, bt.offset + NK(bt.format));
            return jt
          }))
        }, this.layouts.set(Dt, Qt));
        const Ct = qt.map((tt => tt.base));
        return {
          program: bt,
          sources: Wt,
          layout: Qt,
          slotData: qt.map((tt => tt.data)),
          ftt: Ct,
          buffers: [],
          offsets: Ct,
          ends: [],
          state: null,
          pipelineKey: "",
          pipeline: null,
          pipelineTarget: "",
          geometry: null,
          instanceLayout: null,
          draw: null,
          retained: null,
          gpuVersion: -1,
          fitInstances: 0
        }
      }
    }

    function OK(tt, jt, bt, dt) {
      const qt = jt.program.program.attributes;
      for (let Kt = 0; Kt < qt.length; Kt++) {
        if ((qt[Kt].optional ? null : bt.vertexInput(tt, qt[Kt].name, dt)) !== jt.sources[Kt]) return !1
      }
      return !0
    }
    const SK = 64;
    class MK {
      constructor(tt, jt, bt, dt) {
        this.device = tt, this.layout = jt, this.frameBuffer = bt, this.label = dt, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
      }
      ensure(tt) {
        if (tt * SK <= this.data.length) return !1;
        let jt = 2 * this.data.length;
        for (; tt * SK > jt;) jt *= 2;
        const bt = new Float32Array(jt);
        return bt.set(this.data), this.data = bt, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
      }
      write(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qt = this.data,
          Kt = tt * SK;
        let Wt = qt[Kt + 16] !== bt;
        for (let Dt = 0; Dt < 16 && !Wt; Dt++) Wt = qt[Kt + Dt] !== jt[dt + Dt];
        if (Wt) {
          for (let tt = 0; tt < 16; tt++) qt[Kt + tt] = jt[dt + tt];
          qt[Kt + 16] = bt
        }
        return Wt
      }
      upload(tt, jt) {
        this.device.queue.writeBuffer(this.buffer, tt * Vq, this.data, tt * SK, (jt - tt) * SK)
      }
      createBuffer() {
        return this.device.createBuffer({
          label: this.label,
          size: this.data.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      createBindGroup() {
        return this.device.createBindGroup({
          label: this.label,
          layout: this.layout,
          entries: [{
            binding: 0,
            resource: {
              buffer: this.frameBuffer
            }
          }, {
            binding: 1,
            resource: {
              buffer: this.buffer,
              size: 80
            }
          }]
        })
      }
    }

    function HK(tt) {
      return tt.gpu[St.f.lite] ??= tt.materials.map(((jt, bt) => ({
        parts: tt,
        range: bt,
        owner: tt.owner
      })))
    }

    function cK(tt) {
      var jt, bt, dt;
      return null !== (jt = null !== (bt = null === (dt = tt.parts.materials[tt.range]) || void 0 === dt ? void 0 : dt.mirror) && void 0 !== bt ? bt : tt.owner.material) && void 0 !== jt ? jt : null
    }
    const sK = ["opaque", "alphaTest", "transparent", "text"];

    function mK(tt) {
      for (const jt of sK) tt[jt].units.length = 0, tt[jt].rows.length = 0
    }
    class eK {
      constructor() {
        this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, sj.e)("Lite: ")
      }
      attach(tt, jt) {
        this.model = tt, this.mirror = jt
      }
      get worlds() {
        return this.model.nodes.OJ
      }
      get visibility() {
        return this.model.meshes.visibility
      }
      group(tt) {
        return this.groups.get(tt)
      }
      forEachGroup(tt) {
        this.groups.forEach(tt)
      }
      forEachSelected(tt) {
        for (const [jt, bt] of this.groups)
          for (const dt of sK)
            for (const qt of bt[dt].units) tt(qt.owner, "text" === dt ? "transparent" : dt, jt)
      }
      select(tt, jt) {
        this.frame++, this.selectedCount = 0, this.groups.forEach(mK);
        const {
          model: bt,
          mirror: dt
        } = this;
        if (!bt || !dt || !tt) return;
        this.rows.length < bt.nodes.EJ && (this.rows = new Int32Array(bt.nodes.EJ));
        const qt = this.rows,
          Kt = bt.meshes;
        for (let Dt = 0; Dt < Kt.looseCount; Dt++) {
          const tt = Kt.loose[Dt],
            bt = dt.nodes[tt];
          bt && !bt.isBlocked && bt.isEnabled() && !bt.iJ.hasAZeroComponent && Kt.selects(tt, jt.frustum) && (this.activate(bt, tt), this.selectedCount++)
        }
        const Wt = Kt.selectTextPlanes(jt.frustum, qt);
        for (let Dt = 0; Dt < Wt; Dt++) {
          const jt = qt[Dt],
            Kt = dt.nodes[jt],
            Wt = bt.meshes.parts[jt];
          if (!Kt.isVisible || !(Kt.visibility > 0) || 0 === (Kt.layerMask & tt.layerMask) || !Wt) continue;
          const Qt = this.groupOf(bt.meshes.layer[jt]).text;
          for (const tt of HK(Wt)) Qt.units.push(tt), Qt.rows.push(jt);
          this.selectedCount++
        }
      }
      instanceBatch(tt) {
        const jt = this.batchOf(tt);
        return jt.dispatched || (jt.dispatched = jt.renderSelf = !0, jt.row = this.rowOf(tt)), jt
      }
      rowOf(tt) {
        return tt.row
      }
      activate(tt, jt) {
        if (!tt.Xx) {
          const bt = tt;
          if (bt.JWt) {
            const tt = this.batchOf(bt);
            tt.dispatched = !0, tt.renderSelf = !0, tt.row = jt
          }
          return void this.dispatch(bt, jt, jt)
        }
        const bt = tt,
          dt = bt.VWt;
        if (dt._getWorldMatrixDeterminant() >= 0 !== bt._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${dt.name}`, `A mirrored InstancedMesh of ${dt.name} is not drawn yet`);
        const qt = this.batchOf(dt);
        qt.instances.push(bt), qt.rows.push(jt), qt.dispatched || (qt.dispatched = !0, this.dispatch(dt, jt, this.rowOf(dt)))
      }
      batchOf(tt) {
        let jt = this.batches.get(tt);
        return jt || (jt = {
          frame: 0,
          dispatched: !1,
          renderSelf: !1,
          row: -1,
          instances: [],
          rows: []
        }, this.batches.set(tt, jt)), jt.frame !== this.frame && (jt.frame = this.frame, jt.dispatched = !1, jt.renderSelf = !1, jt.instances.length = 0, jt.rows.length = 0), jt
      }
      dispatch(tt, jt, bt) {
        const {
          layer: dt,
          parts: qt
        } = this.model.meshes;
        if (!qt[jt]) return;
        const Kt = this.groupOf(dt[jt]),
          Wt = tt;
        for (const Dt of HK(qt[jt])) {
          const tt = cK(Dt);
          if (!tt) continue;
          const jt = tt.needAlphaBlendingForMesh(Wt) ? Kt.transparent : tt.needAlphaTestingForMesh(Wt) ? Kt.alphaTest : Kt.opaque;
          jt.units.push(Dt), jt.rows.push(bt)
        }
      }
      groupOf(tt) {
        let jt = this.groups.get(tt);
        return jt || (jt = {
          opaque: {
            units: [],
            rows: []
          },
          alphaTest: {
            units: [],
            rows: []
          },
          transparent: {
            units: [],
            rows: []
          },
          text: {
            units: [],
            rows: []
          }
        }, this.groups.set(tt, jt)), jt
      }
    }

    function UK(tt) {
      tt.opaque.length = 0, tt.transparent.length = 0
    }
    class GK {
      constructor() {
        this.ED = new Map, this.enabled = [], this.groups = new Map, this.tJ = [], this.warned = new Set, this.selected = 0, this.drawn = 0
      }
      add(tt) {
        if (this.ED.has(tt)) return;
        const jt = {
          mesh: tt,
          observer: tt.onEffectiveEnabledStateChangedObservable.add((tt => {
            this.TY(jt, tt)
          })),
          index: -1,
          steady: null
        };
        this.ED.set(tt, jt), this.TY(jt, tt.isEnabled())
      }
      remove(tt) {
        const jt = this.ED.get(tt);
        jt && (jt.observer.remove(!0), this.TY(jt, !1), this.ED.delete(tt))
      }
      dropSteady() {
        for (const tt of this.ED.values()) tt.steady = null
      }
      base(tt) {
        return this.ED.get(tt)
      }
      drawStats() {
        return {
          drawn: this.drawn,
          selected: this.selected,
          ED: this.ED.size
        }
      }
      forEachSelected(tt) {
        for (const [jt, bt] of this.groups) {
          for (const dt of bt.opaque) tt(dt.owner, "opaque", jt);
          for (const dt of bt.transparent) tt(dt.owner, "transparent", jt)
        }
        for (const jt of this.tJ) tt(jt.mesh, "opaque", 0)
      }
      group(tt) {
        return this.groups.get(tt)
      }
      forEachGroup(tt) {
        this.groups.forEach(tt)
      }
      select(tt, jt) {
        if (this.drawn = 0, this.selected = 0, this.tJ.length = 0, this.groups.forEach(UK), !tt) return;
        const bt = this.enabled;
        for (let dt = 0; dt < bt.length; dt++) {
          const qt = bt[dt];
          if (qt.steady && jt(qt, tt)) {
            this.selected++, this.tJ.push(qt);
            continue
          }
          const Kt = qt.mesh;
          if (Kt.isBlocked || Kt.iJ.hasAZeroComponent) continue;
          if (!Kt.isVisible || Kt.visibility <= 0 || 0 === (Kt.layerMask & tt.layerMask)) continue;
          if (Kt.JWt) {
            this.warned.has(Kt.name) || (this.warned.add(Kt.name), console.warn(`Lite: thin instance base ${Kt.name} has InstancedMeshes and is not drawn`));
            continue
          }
          const {
            parts: Wt
          } = Kt;
          if (!Wt) continue;
          Kt.computeWorldMatrix(), this.selected++;
          const Dt = this.listsFor(Kt.renderingGroupId);
          for (const tt of HK(Wt)) {
            const jt = cK(tt);
            jt && (jt.needAlphaBlendingForMesh(Kt) ? Dt.transparent.push(tt) : Dt.opaque.push(tt))
          }
        }
      }
      TY(tt, jt) {
        if (jt === tt.index >= 0) return;
        tt.steady = null;
        const bt = this.enabled;
        if (jt) tt.index = bt.length, bt.push(tt);
        else {
          const jt = bt.pop();
          jt !== tt && (bt[tt.index] = jt, jt.index = tt.index), tt.index = -1
        }
      }
      listsFor(tt) {
        let jt = this.groups.get(tt);
        return jt || (jt = {
          opaque: [],
          transparent: []
        }, this.groups.set(tt, jt)), jt
      }
    }
    var xK = bt(41163);
    class hK {
      constructor() {
        this.bundle = null, this.stale = !0, this.ED = new Set
      }
    }
    class ZK {
      constructor(tt, jt, bt) {
        this.device = tt, this.slots = jt, this.host = bt, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new hK, this.kU = new hK, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new jK, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = tt => {
          tt.seen !== this.frame && (tt.draw && (tt.draw = null, this.args[5 * tt.slot + 1] = 0, this.argsDirty = !0, this.kU.stale ||= tt.kU), this.frame - tt.seen > 120 && (this.records.delete(tt.unit), this.freeSlots.push(tt.slot), tt.recorded && (this.bundleOf(tt).stale = !0)))
        }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(tt) {
          var jt, bt;
          let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (jt = null === (bt = globalThis.navigator) || void 0 === bt ? void 0 : bt.userAgent) && void 0 !== jt ? jt : "";
          const qt = tt.adapterInfo;
          return "intel" === (null === qt || void 0 === qt ? void 0 : qt.vendor) && "gen-12lp" === qt.architecture && dt.includes("Windows")
        }(tt), (0, xK.L)(this.direct)
      }
      hN() {
        this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, xK.L)(this.directThisFrame)
      }
      add(tt, jt, bt, dt) {
        let qt = this.records.get(tt);
        return qt || (qt = this.createRecord(tt), this.records.set(tt, qt)), qt.recorded && uK(qt, jt) || (this.bundleOf(qt).stale = !0), this.place(qt, jt, bt, dt), qt
      }
      bundleOf(tt) {
        return tt.kU ? this.kU : this.main
      }
      addAgain(tt, jt, bt, dt) {
        tt.recorded || (this.bundleOf(tt).stale = !0), this.place(tt, jt, bt, dt)
      }
      place(tt, jt, bt, dt) {
        tt.seen = this.frame, tt.kU && null === tt.draw && (this.kU.stale = !0), tt.draw = jt, this.drawn++, bt && this.slots.write(tt.slot, bt, dt) && (this.slotsFrom = Math.min(this.slotsFrom, tt.slot), this.slotsTo = Math.max(this.slotsTo, tt.slot));
        const qt = this.args,
          Kt = 5 * tt.slot;
        qt[Kt] === jt.count && qt[Kt + 1] === jt.instances && qt[Kt + 2] === jt.first || (qt[Kt] = jt.count, qt[Kt + 1] = jt.instances, qt[Kt + 2] = jt.first, this.argsDirty = !0, this.kU.stale ||= tt.kU)
      }
      rJ() {
        this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
      }
      forEachDrawn(tt) {
        for (const jt of this.records.values()) jt.draw && jt.seen === this.frame && !jt.kU && tt(jt.draw, this.slots.data, jt.slot * Vq / 4)
      }
      resourceDestroyed(tt) {
        this.main.stale ||= this.main.ED.has(tt), this.kU.stale ||= this.kU.ED.has(tt)
      }
      execute(tt, jt, bt) {
        if (0 === this.drawn) return 0;
        if (this.directThisFrame) return this.encode(tt, jt, bt, "direct"), this.drawn;
        const dt = this.host.sceneGroup(jt);
        if (!dt) return this.main.bundle = null, this.kU.bundle = null, this.recordedSceneGroup = null, this.encode(tt, jt, bt, "direct"), this.drawn;
        this.recordedTarget === bt && this.recordedSceneGroup === dt || (this.recordedTarget = bt, this.recordedSceneGroup = dt, this.main.stale = !0, this.kU.stale = !0);
        const qt = this.main,
          Kt = this.kU;
        let Wt = !1;
        !qt.stale && qt.bundle || (qt.bundle = this.record(jt, bt, dt, "indirect"), Wt = !0);
        const Dt = (0, xK.p)();
        return (Kt.stale || this.rangedEpoch !== Dt) && (this.rangedEpoch = Dt, Kt.bundle = this.drawsRanged() ? this.record(jt, bt, dt, "kU") : this.noRangedBundle(), Wt = !0), Wt && (this.bundles = Kt.bundle ? [qt.bundle, Kt.bundle] : [qt.bundle]), tt.executeBundles(this.bundles), tt.setBindGroup(0, dt), this.drawn
      }
      record(tt, jt, bt, dt) {
        const qt = this.device.createRenderBundleEncoder({
          label: "kU" === dt ? "thin-bases-ranged" : "thin-bases",
          colorFormats: tt._colorFormat ? [tt._colorFormat] : [],
          depthStencilFormat: tt._depthStencilFormat,
          sampleCount: tt._sampleCount
        });
        return qt.setBindGroup(0, bt), this.encode(qt, tt, jt, dt), qt.finish()
      }
      noRangedBundle() {
        for (const tt of this.records.values()) tt.kU && (tt.recorded = !1);
        return this.kU.ED.clear(), this.kU.stale = !1, null
      }
      drawsRanged() {
        for (const tt of this.records.values())
          if (tt.kU && tt.draw) return !0;
        return !1
      }
      encode(tt, jt, bt, dt) {
        const qt = [];
        for (const Qt of this.records.values()) "direct" !== dt && Qt.kU !== ("kU" === dt) || (Qt.recorded = !1, Qt.draw && qt.push(Qt));
        qt.sort(gK);
        const Kt = "direct" === dt ? null : "kU" === dt ? this.kU : this.main;
        null === Kt || void 0 === Kt || Kt.ED.clear(), this.binder.reset();
        let Wt = !1;
        for (const Qt of qt) {
          var Dt;
          const qt = Qt.draw,
            Ct = this.host.pipelineFor(qt, jt, bt);
          if (!Ct) {
            this.host.pipelineCompiling(qt, bt) ? Wt = !0 : Kt && this.keep(Qt, qt, Kt.ED);
            continue
          }
          let Jt;
          if (Qt.kU && "indirect" !== dt) {
            const tt = Qt.unit.owner;
            Jt = "direct" === dt && (0, xK.A)(tt) || (0, xK.s)(tt) || void 0
          }
          if (Kt && this.keep(Qt, qt, Kt.ED), 0 === (null === (Dt = Jt) || void 0 === Dt ? void 0 : Dt.count)) continue;
          this.binder.bind(tt, qt, Ct, this.slots.bindGroup, Qt.slot * Vq);
          const Vt = 5 * Qt.slot;
          if ("indirect" === dt) {
            qt.indexBuffer ? tt.drawIndexedIndirect(this.argsBuffer, 4 * Vt) : tt.drawIndirect(this.argsBuffer, 4 * Vt);
            continue
          }
          const pt = this.args;
          Jt ? PK(tt, null !== qt.indexBuffer, pt, Vt, Jt) : qt.indexBuffer ? tt.drawIndexed(pt[Vt], pt[Vt + 1], pt[Vt + 2], 0, 0) : tt.draw(pt[Vt], pt[Vt + 1], pt[Vt + 2], 0)
        }
        Kt && (Kt.stale = Wt)
      }
      keep(tt, jt, bt) {
        tt.recorded = !0, tt.pipelineKey = jt.pipelineKey, tt.materialGroup = jt.material.bindGroup, tt.vertexBuffers.length = 0, tt.vertexBuffers.push(...jt.vertexBuffers), tt.vertexOffsets = jt.vertexOffsets, tt.indexBuffer = jt.indexBuffer, tt.indexFormat = jt.indexFormat;
        for (const dt of jt.vertexBuffers) bt.add(dt);
        jt.indexBuffer && bt.add(jt.indexBuffer), bt.add(jt.material.buffer);
        for (const dt of jt.material.bound) dt && bt.add(dt)
      }
      createRecord(tt) {
        let jt = this.freeSlots.pop();
        return void 0 === jt && (jt = this.slotCount++, this.grow()), {
          unit: tt,
          slot: jt,
          kU: void 0 !== (0, xK.s)(tt.owner),
          seen: -1,
          draw: null,
          recorded: !1,
          pipelineKey: "",
          materialGroup: null,
          vertexBuffers: [],
          vertexOffsets: [],
          indexBuffer: null,
          indexFormat: "uint16"
        }
      }
      grow() {
        if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.kU.stale = !0), 5 * this.slotCount > this.args.length) {
          const tt = new Uint32Array(2 * this.args.length);
          tt.set(this.args), this.args = tt, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
        }
      }
      createArgsBuffer() {
        return this.device.createBuffer({
          label: "thin-bases-args",
          size: this.args.byteLength,
          usage: GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_DST
        })
      }
    }

    function PK(tt, jt, bt, dt, qt) {
      const Kt = bt[dt + 1],
        Wt = qt.data;
      for (let Dt = 0; Dt < qt.count; Dt++) {
        const qt = Math.min(Wt[2 * Dt], Kt),
          Qt = Math.min(Wt[2 * Dt + 1], Kt - qt);
        0 !== Qt && (jt ? tt.drawIndexed(bt[dt], Qt, bt[dt + 2], 0, qt) : tt.draw(bt[dt], Qt, bt[dt + 2], qt))
      }
    }

    function uK(tt, jt) {
      if (tt.pipelineKey !== jt.pipelineKey || tt.materialGroup !== jt.material.bindGroup || tt.indexBuffer !== jt.indexBuffer || tt.indexFormat !== jt.indexFormat || tt.vertexOffsets !== jt.vertexOffsets || tt.vertexBuffers.length !== jt.vertexBuffers.length) return !1;
      for (let bt = 0; bt < tt.vertexBuffers.length; bt++)
        if (tt.vertexBuffers[bt] !== jt.vertexBuffers[bt]) return !1;
      return !0
    }

    function gK(tt, jt) {
      return dK(tt.draw, jt.draw)
    }
    const XK = new WeakMap,
      EK = {
        depth: !1,
        sunShadow: !1
      };

    function FK(tt, jt) {
      let bt = XK.get(tt);
      bt || (bt = new Map, XK.set(tt, bt));
      const dt = `${jt.depth?"-depth":""}${jt.sunShadow?"-shadow":""}${jt.shadowMask?"-mask":""}`;
      let qt = bt.get(dt);
      if (!qt) {
        const Kt = [{
          binding: fj.e,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform",
            minBindingSize: fj.j
          }
        }, {
          binding: fj.u,
          visibility: GPUShaderStage.VERTEX,
          buffer: {
            type: "read-only-storage"
          }
        }];
        jt.depth && Kt.push({
          binding: fj.o,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), jt.sunShadow && Kt.push(... function() {
          const tt = GPUShaderStage.FRAGMENT,
            jt = fj.p;
          return [{
            binding: jt.uniform,
            visibility: tt,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: jt.XV,
            visibility: tt,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: jt.special,
            visibility: tt,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: jt.volume,
            visibility: tt,
            texture: {
              sampleType: "float",
              viewDimension: "3d"
            }
          }, {
            binding: jt.sampler,
            visibility: tt,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: jt.entities,
            visibility: tt,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: jt.entityGrids,
            visibility: tt,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }()), jt.shadowMask && Kt.push({
          binding: fj.r,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), qt = tt.createBindGroupLayout({
          label: `${jt.depth?"terrain-":""}shader-pack-inputs${dt}`,
          entries: Kt
        }), bt.set(dt, qt)
      }
      return qt
    }

    function yK(tt) {
      return FK(tt, EK)
    }

    function LK(tt, jt) {
      if (!jt) return !1;
      const bt = (0, wj.f)(tt);
      return !!bt && Wd(bt, jt)
    }

    function kK(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ed(jt)) return [];
      return [FK(tt, {
        depth: Md(jt.packVariant),
        sunShadow: LK(jt.packVariant, bt),
        shadowMask: dt
      })]
    }
    class fK {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.device = tt, this.sunShadow = bt, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(fj.j), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = tt.createBuffer({
          label: "shader-pack-inputs",
          size: fj.j,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const dt = (0, fj.w)(jt);
        this.textures = tt.createBuffer({
          label: "shader-pack-textures",
          size: dt.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), tt.queue.writeBuffer(this.textures, 0, dt), this.bindGroup = tt.createBindGroup({
          label: "shader-pack-inputs",
          layout: yK(tt),
          entries: this.entries()
        })
      }
      entries() {
        return [{
          binding: fj.e,
          resource: {
            buffer: this.buffer
          }
        }, {
          binding: fj.u,
          resource: {
            buffer: this.textures
          }
        }]
      }
      write(tt, jt, bt) {
        (0, fj.A)(this.data, {
          seconds: tt.seconds(),
          lit: bt,
          renderOffset: tt.renderOffset(),
          sjt: tt.sjt(),
          eyePosition: jt,
          shadowDirection: tt.shadowDirection()
        }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
      }
      bindGroupFor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const dt = jt ? this.sunShadow : null;
        if ((jt || bt) && !dt) throw new Error("A shader pack program binds sun shadows on a page without them");
        if (!tt && !dt) return this.bindGroup;
        (tt && tt !== this.depthView || bt && bt !== this.maskView) && (this.depthView = null !== tt && void 0 !== tt ? tt : this.depthView, this.maskView = null !== bt && void 0 !== bt ? bt : this.maskView, this.groups.clear());
        const qt = (tt ? 1 : 0) | (dt ? 2 : 0) | (bt ? 4 : 0);
        let Kt = this.groups.get(qt);
        if (!Kt) {
          const jt = this.entries();
          tt && jt.push({
            binding: fj.o,
            resource: tt
          }), dt && jt.push(...dt.entries()), bt && jt.push({
            binding: fj.r,
            resource: bt
          }), Kt = this.device.createBindGroup({
            label: `${tt||bt?"terrain-":""}shader-pack-inputs${tt?"-depth":""}${dt?"-shadow":""}${bt?"-mask":""}`,
            layout: FK(this.device, {
              depth: !!tt,
              sunShadow: !!dt,
              shadowMask: !!bt
            }),
            entries: jt
          }), this.groups.set(qt, Kt)
        }
        return Kt
      }
      bind(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        tt.setBindGroup(fj.f, this.bindGroupFor(jt, bt, dt))
      }
    }

    function wK(tt, jt, bt) {
      if (tt.gpuVersion === jt.gpuBuffersVersion) return !0;
      let dt;
      do {
        if (dt = jt.gpuBuffersVersion, !AK(tt, jt, bt)) return !1
      } while (jt.gpuBuffersVersion !== dt);
      return tt.gpuVersion = dt, tt.fitInstances = 0, !0
    }

    function AK(tt, jt, bt) {
      let dt = null;
      for (let Kt = 0; Kt < tt.slotData.length; Kt++) {
        var qt;
        const Wt = tt.slotData[Kt],
          Dt = Wt ? jt.gpuBuffer(Wt) : bt;
        if (!Dt) return !1;
        Wt && tt.layout.instanceEnds[Kt] < 0 && jt.cover(Wt, Number.POSITIVE_INFINITY), tt.buffers[Kt] = Dt;
        const Qt = tt.ftt[Kt] + (Wt ? jt.gpuOffset(Wt) : 0);
        Qt !== (null !== (qt = dt) && void 0 !== qt ? qt : tt.offsets)[Kt] && (dt ??= tt.offsets.slice(), dt[Kt] = Qt), tt.ends[Kt] = Wt ? jt.gpuEnd(Wt) : Dt.size
      }
      return dt && (tt.offsets = dt), !0
    }

    function tW(tt, jt, bt, dt) {
      if (jt <= tt.fitInstances) return null;
      const {
        layout: qt,
        ends: Kt,
        offsets: Wt,
        slotData: Dt,
        ftt: Qt
      } = tt;
      let Ct = !1;
      for (let Jt = 0; Jt < qt.buffers.length; Jt++) {
        const tt = qt.instanceEnds[Jt];
        if (tt < 0) continue;
        const dt = (jt - 1) * qt.buffers[Jt].arrayStride + tt;
        if (Kt[Jt] - Wt[Jt] < dt) return {
          index: Jt,
          needed: dt
        };
        const Vt = Dt[Jt];
        Vt && bt.cover(Vt, Qt[Jt] + dt) && (Ct = !0)
      }
      return Ct && wK(tt, bt, dt), tt.fitInstances = jt, null
    }
    var jW = bt(39315),
      bW = bt(39354);
    const dW = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
      qW = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
      KW = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
      WW = `((vertexInputs.aPackedLightLevels >> 16u) | ${cj.b.placed}u)`,
      DW = "u32(vertexInputs.aShaderPackItem.x)",
      aW = `${cj.b.lifeform}u`;

    function QW(tt) {
      return "item" === tt.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
    }
    const CW = "bloxdSpEnchant",
      JW = "floor(finalWorld[3].xyz)";

    function VW(tt, jt, bt) {
      return "placed" === jt.kind && tt.reads[bt].includes("bloxdFragmentBlockPosition")
    }

    function pW(tt, jt) {
      let [bt, dt] = tt;
      return bt === jt.point && dt === jt.code
    }

    function IW(tt, jt) {
      var bt;
      return null === (bt = tt.find((tt => tt[jt]))) || void 0 === bt ? void 0 : bt[jt]
    }

    function TW(tt, jt) {
      const bt = IW(tt, "texture"),
        dt = IW(tt, "enchantTier"),
        qt = IW(tt, "glow"),
        Kt = IW(tt, "overlay"),
        Wt = Kt ? jt.filter((tt => pW(tt, Kt))).length : 0;
      return Kt && 1 === Wt ? {
        texture: bt,
        overlay: Kt,
        enchantTier: dt,
        glow: qt
      } : {
        texture: bt,
        enchantTier: dt,
        glow: qt
      }
    }

    function nW(tt) {
      if ("item" === tt.kind) {
        return {
          vertexFlags: `(${DW} & 0xffffu)`,
          varying: "vPackItem",
          value: DW,
          flags: "(fragmentInputs.vPackItem & 0xffffu)",
          enchantTier: "(fragmentInputs.vPackItem >> 16u)"
        }
      }
      return tt.defines.BLOXD_LIGHT_WORD ? {
        vertexFlags: WW,
        varying: "vPackFlags",
        value: WW,
        flags: "fragmentInputs.vPackFlags",
        enchantTier: "0u"
      } : null
    }

    function oW(tt) {
      return "lifeform" === tt.kind ? aW : "0u"
    }

    function rW(tt) {
      return !!tt.BLOXD_PLUGIN_ENCHANTMENT
    }

    function iW(tt, jt) {
      const {
        enchantTier: bt
      } = jt;
      return bt && rW(jt.defines) && "lifeform" === jt.kind && NW(tt, "enchantTier") ? bt : null
    }

    function RW(tt, jt) {
      return rW(jt.defines) && NW(tt, "enchantSpeed")
    }

    function zW(tt) {
      const {
        overlay: jt,
        defines: bt
      } = tt;
      if (!jt || !bt.DIFFUSE) return null;
      const dt = bt.VERTEXCOLOR || bt.INSTANCESCOLOR && bt.INSTANCES;
      return `vec4f(${jt.colour}.rgb * uniforms.vDiffuseInfos.y${dt?" * fragmentInputs.vColor.rgb":""}, ${jt.colour}.a)`
    }
    const lW = "fragmentInputs.vPackTexture";

    function BW(tt) {
      const {
        atlas: jt,
        defines: bt,
        texture: dt
      } = tt;
      if (jt || !bt.DIFFUSE) return null;
      if (dt) return {
        texture: "diffuseSampler",
        ...dt
      };
      const qt = {
        texture: "diffuseSampler",
        cells: null,
        layers: [],
        uv: `fragmentInputs.${1===bt.DIFFUSEDIRECTUV?"vMainUV1":2===bt.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
      };
      if ("box" !== tt.kind) return qt;
      if (!bt.BLOXD_PLUGIN_ANIMATED) return {
        ...qt,
        id: lW
      };
      const Kt = Bt.e.WGSL,
        Wt = (0, Bt.Cb)(Kt, "uAnimStatesNum"),
        Dt = (0, Bt.cb)(Kt, (0, jW.e)(Kt), Wt),
        Qt = "fragmentInputs.vMainUV1";
      return {
        texture: "diffuseSampler",
        cells: `vec2f(1.0, ${Wt})`,
        layers: [Dt],
        uv: `vec2f(${Qt}.x, ${Qt}.y * ${Wt} - ${Dt})`,
        levelUv: Qt,
        id: lW
      }
    }

    function YW(tt, jt) {
      return "box" === jt.kind && !!tt.hooks.surface && null !== BW(jt)
    }

    function NW(tt, jt) {
      return tt.reads.fragment.includes(jt)
    }

    function vW(tt) {
      return !!tt.BLOXD_LIGHTING && !tt.BLOXD_UNLIT
    }

    function OW(tt, jt, bt, dt) {
      const qt = tt.filter((tt => {
        let [bt, dt] = tt;
        return "CUSTOM_FRAGMENT_BEFORE_FOG" === bt && dt === jt
      }));
      if (1 !== qt.length) throw new Error(`A model program for shader packs has ${0===qt.length?"no":"more than one"} ${dt} code before fog (lite/modelShaderPack.ts)`);
      return tt.map((tt => tt === qt[0] ? [tt[0], bt] : tt))
    }

    function SW(tt, jt, bt, dt) {
      const {
        hooks: qt
      } = tt, {
        kind: Kt,
        defines: Wt
      } = jt, Dt = [...bt];
      var Qt;
      jt.atlas && qt.surface && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Id("atlasIdxIn")]), "item" === Kt && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Bt.h)(Bt.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), YW(tt, jt) && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Bt.h)(Bt.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (Qt = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Vd}[min(u32(${Qt}) - 1u, arrayLength(&${Vd}) - 1u)], ${Qt} > 0.5);\n`)]);
      const Ct = nW(jt);
      Ct && (qt.surface || qt.light) && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Ct.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${Ct.varying} = ${Ct.value};`]);
      let Jt = dt;
      if (VW(tt, jt, "fragment") && (Dt.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${JW});`]), Jt = [...Jt, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), NW(tt, "localPosition") && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${QW(jt)};`]), rW(Wt) && qt.surface) {
        RW(tt, jt) && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
        const bt = iW(tt, jt);
        bt && Dt.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${bt});`]);
        const dt = (0, Bt.rb)(Bt.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
        Jt = [...OW(Jt, (0, bW.i)(Bt.e.WGSL), dt, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, bW.c)(CW)]]
      }
      const {
        overlay: Vt
      } = jt;
      Vt && zW(jt) && qt.surface && (Jt = Jt.filter((tt => !pW(tt, Vt))));
      const pt = qt.light ? function(tt) {
        return "placed" === tt.kind ? {
          name: "terrain",
          engine: (0, yj.T)(Bt.e.WGSL),
          pack: (0, yj.lb)(Bt.e.WGSL)
        } : tt.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
          name: "entity",
          engine: (0, yj.L)(Bt.e.WGSL),
          pack: (0, yj.eb)(Bt.e.WGSL)
        } : null
      }(jt) : null;
      if (pt && (Jt = OW(Jt, pt.engine, pt.pack, `${pt.name} light`), "placed" !== Kt && vW(Wt))) {
        const tt = Wt.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Bt.Cb)(Bt.e.WGSL, "uEntityLightLevels") : (0, Bt.Lb)(Bt.e.WGSL, "aLightLevels");
        Dt.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${yj.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, yj.hb)(Bt.e.WGSL, tt)])
      }
      return {
        vertexCode: Dt,
        fragmentCode: Jt
      }
    }

    function MW(tt, jt, bt, dt) {
      return qd(tt, jt, bt, dt, "model")
    }
    const HW = "\t@builtin(position) position: vec4f,\n";

    function cW(tt, jt) {
      const bt = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(tt)[0];
      return `${bt}${jt}${tt.slice(bt.length)}`
    }

    function sW(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const {
        hooks: qt
      } = jt, Kt = Wd(jt, dt), {
        kind: Wt,
        defines: Dt
      } = bt, Qt = function(tt, jt) {
        var bt, dt, qt, Kt;
        const {
          defines: Wt
        } = jt, Dt = nW(jt), Qt = !!Wt.FOG, Ct = rW(Wt), Jt = null !== (bt = null === Dt || void 0 === Dt ? void 0 : Dt.enchantTier) && void 0 !== bt ? bt : iW(tt, jt) ? "fragmentInputs.vPackEnchantTier" : "0u", Vt = "lifeform" === jt.kind && !Wt.ALPHAFROMDIFFUSE;
        return {
          vertexFlags: null !== (dt = null === Dt || void 0 === Dt ? void 0 : Dt.vertexFlags) && void 0 !== dt ? dt : oW(jt),
          vertexLocalPosition: QW(jt),
          flags: null !== (qt = null === Dt || void 0 === Dt ? void 0 : Dt.flags) && void 0 !== qt ? qt : oW(jt),
          normal: "normalW",
          alpha: Vt ? "alpha * baseColor.a" : "alpha",
          alphaOut: Vt ? "baseColor.a" : "alpha",
          lambert: "diffuseBase.r",
          diffuse: "diffuseColor",
          emissive: "emissiveColor",
          ambient: "uniforms.vAmbientColor",
          fogColour: Qt ? "frame.vFogColor" : "vec3f(0.0)",
          fogAlpha: Qt ? "1.0 - fog" : "0.0",
          enchantTier: Jt,
          enchantColour: Ct ? `${CW}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
          enchantSpeed: RW(tt, jt) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
          localPosition: NW(tt, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
          overlayColour: zW(jt),
          glow: null !== (Kt = jt.glow) && void 0 !== Kt ? Kt : null
        }
      }(jt, bt), Ct = tt.textures.filter((tt => /^textureAtlas\d+$/.test(tt.name))).length, Jt = bt.atlas && Ct > 0 ? {
        count: Ct,
        layers: bt.atlas.layers,
        width: bt.atlas.width,
        sampler: "textureAtlas0Sampler",
        frame: tt.material.slots.has("uAnimDataPerTex") ? (jt, bt) => Ad(jt, bt, function(tt) {
          const jt = tt.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
          return {
            BJ: "frame.animTick",
            stride: "uniforms.uAnimData.y",
            count: "uniforms.uAnimData.z",
            perTexture: tt => `uniforms.uAnimDataPerTex[${tt}]${jt}`
          }
        }(tt)) : null
      } : null, Vt = "placed" === Wt ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", pt = null !== Jt && void 0 !== Jt ? Jt : BW(bt), It = function(tt, bt) {
        let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return `${(0,fj.y)()}${Qd(jt,bt)}${dt}${nd(tt)}${jd}${Vt}${jt.code}`
      };
      let {
        vertex: Tt,
        fragment: nt
      } = tt;
      const ot = rd(qt, Qt);
      if (ot) {
        const tt = VW(jt, bt, "vertex") ? `\tbloxdSpCell = ${JW};\n` : "";
        Tt = MW(Tt, dW, `${tt}${ot.slice(1)}${dW}`, "vertex")
      }
      const rt = `${Cd(jt,Kt,function(tt,jt){return jt.TWOSIDEDLIGHTING?tt:`select(-(${tt}), ${tt}, fragmentInputs.frontFacing)`}(Qt.normal,Dt),Qt.flags)}${Rd(qt,jt.strict,jt.program,pt,Qt)}`;
      rt && (nt = MW(nt, qW, `${rt.slice(1)}${qW}`, "surface")), Kt && jt.sunShadow && !Dt.TWOSIDEDLIGHTING && (nt = MW(nt, HW, `${HW}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
      const it = Bd(qt);
      if (it) {
        const tt = ld(qt, vW(Dt), !0, Qt);
        nt = MW(nt, KW, `${tt}${it.slice(1)}${KW}`, "light")
      }
      const Rt = YW(jt, bt) ? pd : "";
      return {
        ...tt,
        vertex: cW(Tt, It(Jt, !1, Rt)),
        fragment: cW(nt, It(pt, Kt))
      }
    }
    const mW = {
      name: "earthSky",
      uniqueId: -1
    };
    class eW {
      constructor(tt, jt) {
        this.resources = tt, this.epoch = jt, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
      }
      release() {
        for (const tt of this.instances.values()) tt.released = !0, this.resources.destroyBuffer(tt.buffer);
        this.instances.clear()
      }
    }

    function UW(tt) {
      return tt.failed && null !== tt.packGroup
    }
    class GW {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new GK,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new eK;
        this.device = tt, this.resources = jt, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Ftt = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new jK, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyProgram = null, this.earthSkyUniforms = null, this.earthSkyFrom = null, this.drawDefines = void 0, this.modelUniforms = new lK((tt => this.modelSlot(tt).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, sj.e)("Lite: "), this.renderStates = new oK(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (tt, jt) => this.keepSteady(tt, jt), this.lists = void 0, this.slotCount = 0, this.Ftt = dt, this.modelMeshes = qt, this.lists = new bK(qt, dt, this, this.warnOnce), this.drawDefines = new pK(jt, this.warnOnce, ((tt, jt, bt) => this.programWithModel(tt, jt, bt)), UW), this.vertexLayouts = new vK(jt, tt.limits, this.warnOnce), this.sceneLayout = Yj(tt), this.frameLayout = tt.createBindGroupLayout({
          label: "meshes-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: 1,
            visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            buffer: {
              type: "uniform",
              hasDynamicOffset: !0,
              minBindingSize: 80
            }
          }]
        }), this.frameBuffer = tt.createBuffer({
          label: "meshes-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.meshSlots = new MK(tt, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = tt.createBuffer({
          label: "meshes-zero-attribute",
          size: 16,
          usage: GPUBufferUsage.VERTEX
        }), this.thinBundle = new ZK(tt, new MK(tt, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
          pipelineFor: (tt, jt, bt) => this.pipelineFor(tt, jt, bt),
          pipelineCompiling: (tt, jt) => !tt.program.failed && !1 !== this.pipelines.get(`${tt.pipelineKey}|${jt}`),
          sceneGroup: tt => {
            const jt = bt(tt);
            return jt || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), jt
          }
        }), jt.onDestroy = tt => {
          this.thinBundle.resourceDestroyed(tt)
        }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
      }
      renderable(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const qt = {
          order: tt,
          isTransparent: jt,
          _direct: !jt,
          bind: (tt, jt) => this.createBinding(qt, jt, bt, dt)
        };
        return qt
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      prepare(tt, jt, bt) {
        var dt;
        let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this.frame++, this.view = jt, this.drawDefines.view = jt, this.thinBundle.hN(), this.writeFrameUniforms();
        const Kt = null !== (dt = null === qt || void 0 === qt ? void 0 : qt.defineFor("model")) && void 0 !== dt ? dt : 0;
        this.drawDefines.modelPackVariant = Kt, qt && 0 !== Kt && (this.packInputs ??= new fK(this.device, qt.textureLayers(), this.sunShadow), this.packInputs.write(qt, jt.eye, qt.sT())), this.lists.clear(), this.slotCount = 0;
        const Wt = tt.activeCamera;
        this.Ftt.select(Wt, this.keepSteadyBase), this.modelMeshes.select(Wt, jt), bt && this.pushEarthSky(bt), this.lists.collect(tt), this.thinBundle.rJ(), this.uploadMeshSlots()
      }
      pushDraws(tt, jt, bt, dt, qt, Kt) {
        let Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Dt = Kt.length;
        for (let Qt = 0; Qt < bt; Qt++) {
          const bt = jt[Qt];
          let Dt = this.retainedDraw(tt, bt, dt, qt);
          if (void 0 === Dt && (Dt = this.drawFor(tt, bt, dt, qt), this.retain(bt, Dt)), Dt) {
            const tt = bt.owner,
              jt = Wt ? Wt[Qt] : -1;
            Dt.slotOffset = jt < 0 ? this.writeMeshSlot(tt.getWorldMatrix().m, tt.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[jt], 16 * jt), Kt.push(Dt)
          }
        }
        return Kt.length - Dt
      }
      bundleDraws(tt, jt, bt) {
        let dt = 0;
        for (const qt of jt) {
          let jt = this.retainedDraw(tt, qt, bt, !1);
          const Kt = void 0 !== jt;
          if (void 0 === jt && (jt = this.drawFor(tt, qt, bt, !1), this.retain(qt, jt)), jt) {
            const tt = qt.owner,
              bt = this.thinBundle.add(qt, jt, tt.getWorldMatrix().m, tt.visibility);
            Kt && this.steadyFrom(qt, jt, bt), dt++
          }
        }
        return dt
      }
      steadyFrom(tt, jt, bt) {
        const dt = tt.owner,
          qt = this.Ftt.base(dt),
          Kt = dt.material,
          {
            drawState: Wt,
            instance: Dt
          } = jt.inputs.retained;
        if (!qt || !Kt || 1 !== tt.parts.materials.length || cK(tt) !== Kt) return;
        const Qt = qt.steady ??= {
          unit: tt,
          material: Kt,
          visibility: 1,
          draw: jt,
          record: bt,
          drawState: Wt,
          instance: Dt,
          bindGroup: null,
          gpuVersion: -1,
          fitInstances: 0,
          worldFlag: -1,
          handedFrame: -1,
          phase: this.steadyPhase++ % 8
        };
        Qt.unit = tt, Qt.material = Kt, Qt.visibility = dt.visibility, Qt.draw = jt, Qt.record = bt, Qt.drawState = Wt, Qt.instance = Dt, Qt.bindGroup = Dt.bindGroup, Qt.gpuVersion = this.resources.gpuBuffersVersion, Qt.fitInstances = jt.inputs.fitInstances, Qt.worldFlag = dt.getWorldMatrix().updateFlag, Qt.handedFrame = this.frame
      }
      keepSteady(tt, jt) {
        const bt = tt.steady;
        if (bt.handedFrame !== this.frame - 1 || (this.frame + bt.phase) % 8 === 0) return !1;
        const dt = tt.mesh,
          {
            unit: qt,
            draw: Kt,
            instance: Wt,
            drawState: Dt
          } = bt,
          Qt = dt.forcedInstanceCount || dt.tjt;
        if (!dt.isVisible || dt.JWt || dt.visibility !== bt.visibility || 0 === (dt.layerMask & jt.layerMask) || dt.material !== bt.material || 0 !== dt.renderingGroupId || dt.hasVertexAlpha || !this.drawDefines.definesHold(Dt, qt, Dt.instancing) || bt.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Kt.inputs, qt, Dt.instancing, Kt.program) || Kt.program.failed || Wt.released || Qt <= 0 || Qt > bt.fitInstances) return !1;
        if (Wt.frame !== this.frame && this.bindMaterial(Wt, this.modelUniforms.refreshModelUniforms(dt.Hx(), Wt, Wt.model, this.view)), !Wt.bindable || Wt.bindGroup !== bt.bindGroup) return !1;
        const Ct = dt.computeWorldMatrix(),
          Jt = Ct.updateFlag !== bt.worldFlag;
        return bt.worldFlag = Ct.updateFlag, Kt.instances = Qt, this.thinBundle.addAgain(bt.record, Kt, Jt ? Ct.m : null, bt.visibility), bt.handedFrame = this.frame, this.Ftt.drawn++, !0
      }
      retainedDraw(tt, jt, bt, dt) {
        const qt = this.inputs.get(jt),
          Kt = null === qt || void 0 === qt ? void 0 : qt.retained;
        if (!qt || !Kt) return;
        const {
          drawState: Wt,
          program: Dt,
          instance: Qt,
          instancing: Ct
        } = Kt, Jt = jt.owner;
        if (DK(Jt) !== Ct) return;
        const Vt = this.instanceCount(Jt, Ct);
        if (Vt <= 0) return null;
        if (Qt.released || Dt.failed || Wt.program !== Dt || !this.drawDefines.programCurrent(Wt, jt, Ct, bt) || !this.inputsStamped(qt, jt, Ct, Dt) || Jt.isUnIndexed !== Kt.unIndexed || this.indexKey(jt) !== Kt.indexData) return;
        if (Kt.indexBuffer && Kt.gpuVersion !== this.resources.gpuBuffersVersion) {
          const tt = this.resources.gpuBuffer(Kt.indexData);
          if (!tt) return;
          Kt.indexBuffer = tt, Kt.gpuVersion = this.resources.gpuBuffersVersion
        }
        let pt = !1;
        if (Qt.frame !== this.frame && (pt = this.modelUniforms.refreshModelUniforms(tt, Qt, Qt.model, this.view)), !this.bindMaterial(Qt, pt) || !this.withGpuBuffers(qt) || !this.instanceBuffersFit(Jt.name, qt, Vt)) return null;
        const It = this.makeDraw(Dt, qt, this.renderStates.renderState(Wt.model, Jt, dt, qt.state), Qt, Vt);
        return this.setRange(It, jt, Kt.indexBuffer, Kt.indexData), It
      }
      retain(tt, jt) {
        const bt = this.drawDefines.drawStates.get(tt);
        if (!jt || !bt || bt.program !== jt.program) {
          const jt = this.inputs.get(tt);
          return void(jt && (jt.retained = null))
        }
        const dt = tt.owner,
          qt = bt.instancing,
          Kt = this.indexKey(tt),
          Wt = jt.inputs.retained;
        Wt ? (Wt.drawState = bt, Wt.instancing = qt, Wt.program = jt.program, Wt.instance = jt.material, Wt.indexData = Kt, Wt.unIndexed = dt.isUnIndexed, Wt.indexBuffer = jt.indexBuffer, Wt.gpuVersion = this.resources.gpuBuffersVersion) : jt.inputs.retained = {
          drawState: bt,
          instancing: qt,
          program: jt.program,
          instance: jt.material,
          indexData: Kt,
          unIndexed: dt.isUnIndexed,
          indexBuffer: jt.indexBuffer,
          gpuVersion: this.resources.gpuBuffersVersion
        }
      }
      drawFor(tt, jt, bt, dt) {
        const qt = jt.owner,
          Kt = cK(jt);
        if (!Kt) return null;
        const Wt = Kt.getClassName();
        let Dt = null;
        if (function(tt) {
            return "LinesMesh" === tt.getClassName()
          }(qt)) {
          if (! function(tt) {
              return "ShaderMaterial" === tt.getClassName() && "color" === tt.shaderPath
            }(Kt)) return this.warnOnce(`lines:${Wt}`, `A LinesMesh with a ${Wt} is not drawn yet (${Kt.name})`), null;
          Dt = qt
        } else if ("StandardMaterial" !== Wt && "LiteMaterial" !== Wt) return this.warnOnce(`class:${Wt}`, `${Wt} is not drawn yet (${Kt.name})`), null;
        const Qt = DK(qt),
          Ct = this.instanceCount(qt, Qt);
        if (Ct <= 0) return null;
        const Jt = Dt ? this.lineProgramFor(qt, bt, Qt) : this.drawDefines.programFor(tt, jt, Kt, bt, Qt);
        if (!Jt || Jt.failed) return null;
        const Vt = Dt ? null : this.drawDefines.drawStates.get(jt).model,
          pt = Vt ? this.modelInstance(Vt, Jt) : this.materialInstance(qt, Jt);
        let It = !1;
        if (pt.frame !== this.frame && (Dt ? it(pt.ubo, Dt) : It = this.modelUniforms.refreshModelUniforms(tt, pt, pt.model, this.view)), !this.bindMaterial(pt, It)) return null;
        const Tt = this.meshInputs(jt, Jt, Qt);
        if (!Tt || !this.instanceBuffersFit(qt.name, Tt, Ct)) return null;
        const nt = this.indexKey(jt);
        let ot = null;
        if (nt && !qt.isUnIndexed && (ot = this.resources.gpuBuffer(nt), !ot)) return null;
        const rt = this.renderStates.renderState(null !== Vt && void 0 !== Vt ? Vt : Kt, qt, dt, Tt.state, Dt ? "line-list" : "triangle-list"),
          Rt = this.makeDraw(Jt, Tt, rt, pt, Ct);
        return this.setRange(Rt, jt, ot, nt), Rt
      }
      indexKey(tt) {
        const jt = JK(tt);
        return jt ? this.resources.modelIndex(jt) : null
      }
      setRange(tt, jt, bt, dt) {
        bt && (tt.indexBuffer = bt, tt.indexFormat = this.resources.indexFormat(dt));
        const qt = 4 * jt.range + (bt ? 0 : 2);
        tt.unit = jt, tt.first = jt.parts.Dn[qt], tt.count = jt.parts.Dn[qt + 1]
      }
      makeDraw(tt, jt, bt, dt, qt) {
        jt.state !== bt && (jt.state = bt, jt.pipelineKey = `${tt.id}|${jt.layout.key}|${bt.key}`, jt.pipeline = null);
        const Kt = jt.draw ??= {
          program: tt,
          inputs: jt,
          pipelineKey: "",
          layout: jt.layout,
          state: bt,
          material: dt,
          slotOffset: 0,
          vertexBuffers: jt.buffers,
          vertexOffsets: jt.offsets,
          indexBuffer: null,
          indexFormat: "uint16",
          first: 0,
          count: 0,
          instances: qt,
          unit: null
        };
        return Kt.program = tt, Kt.pipelineKey = jt.pipelineKey, Kt.state = bt, Kt.material = dt, Kt.vertexOffsets = jt.offsets, Kt.indexBuffer = null, Kt.instances = qt, Kt
      }
      instanceCount(tt, jt) {
        switch (jt) {
          case "thin":
            return tt.forcedInstanceCount || tt.tjt;
          case "instanced":
            return this.prepareInstances(tt);
          case "none":
            return 1
        }
      }
      prepareInstances(tt) {
        const jt = function(tt, jt) {
          const bt = jt._userInstancedBuffersStorage,
            dt = tt.batchUploads.get(jt);
          if (dt) {
            var qt;
            if (dt.layout === (null !== (qt = null === bt || void 0 === bt ? void 0 : bt.interleavedKinds) && void 0 !== qt ? qt : null)) return dt;
            dt.release()
          }
          return new Ij(tt, jt, bt)
        }(this.resources, tt);
        return jt.frame !== this.frame && jt.pack(tt, this.modelMeshes.instanceBatch(tt), this.modelMeshes.worlds, this.frame), jt.count
      }
      programWithModel(tt, jt, bt) {
        const dt = this.modelSlot(tt),
          qt = IK(dt, tt, bt),
          Kt = this.drawDefines.modelPackKind(tt),
          Wt = Kt ? function(tt, jt, bt, dt) {
            const qt = (0, vt.A)(tt, Yt.g.name),
              Kt = [];
            for (const {
                feature: Qt,
                state: Ct,
                active: Jt
              }
              of tt.features) {
              var Wt, Dt;
              const tt = Jt ? null === (Wt = (Dt = (0, mj.i)(Qt)).JI) || void 0 === Wt ? void 0 : Wt.call(Dt, Ct) : void 0;
              tt && Kt.push(tt)
            }
            return {
              kind: jt,
              atlas: null !== qt && void 0 !== qt && qt.active ? (0, Yt.b)(qt.state) : null,
              defines: bt,
              ...TW(Kt, dt)
            }
          }(tt, Kt, jt, dt.fragmentCode) : null;
        if (Wt && function(tt) {
            const jt = tt.defines;
            return (null === tt.atlas || !!jt.DIFFUSE && 1 === jt.DIFFUSEDIRECTUV) && !!jt.NORMAL && !jt.REFLECTION && !jt.EMISSIVEASILLUMINATION && !jt.LINKEMISSIVEWITHDIFFUSE
          }(Wt)) {
          const bt = this.modelPackProgram(tt, jt, `${qt}#${Kt}#sp${this.drawDefines.modelPackVariant}`, dt, Wt);
          if (bt && !bt.failed) return bt
        }
        const Dt = this.programs.get(qt);
        if (Dt || this.unbuildable.has(qt)) return null !== Dt && void 0 !== Dt ? Dt : null;
        let Qt;
        try {
          Qt = sq({
            defines: QK(jt),
            vertexCode: dt.vertexCode,
            fragmentCode: dt.fragmentCode,
            pluginUniforms: dt.pluginUniforms
          })
        } catch (Ct) {
          return this.unbuildable.add(qt), this.warnOnce(`build:${qt}`, `could not build a program for ${tt.name}: ${String(Ct)}`), null
        }
        return this.createProgram(qt, Qt, "standard")
      }
      modelPackProgram(tt, jt, bt, dt, qt) {
        const Kt = this.programs.get(bt);
        if (Kt || this.unbuildable.has(bt)) return null !== Kt && void 0 !== Kt ? Kt : null;
        const Wt = this.drawDefines.modelPackVariant;
        let Dt;
        try {
          const tt = function(tt) {
              return (0, wj.e)(tt, "model")
            }(Wt),
            bt = SW(tt, qt, dt.vertexCode, dt.fragmentCode);
          Dt = sW(sq({
            defines: QK(jt),
            ...bt,
            pluginUniforms: dt.pluginUniforms
          }), tt, qt, !!this.sunShadow)
        } catch (Jt) {
          return this.unbuildable.add(bt), this.warnOnce(`build:${bt}`, `could not build a shader pack program for ${tt.name}, which draws without the pack: ${String(Jt)}`), null
        }
        const Qt = LK(Wt, !!this.sunShadow),
          Ct = {
            group: this.packInputs.bindGroupFor(null, Qt),
            layout: FK(this.device, {
              depth: !1,
              sunShadow: Qt
            })
          };
        return this.createProgram(bt, Dt, function(tt) {
          return `standard-sp${tt}`
        }(Wt), Ct)
      }
      lineProgramFor(tt, jt, bt) {
        const dt = rt(tt, bt, jt, this.view);
        let qt = this.linePrograms.get(dt);
        var Kt;
        return qt || (qt = this.createProgram(`lines#${dt}`, (Kt = function(tt) {
          const jt = new Map;
          for (let bt = 0; bt < Ct.length; bt++) tt & 1 << bt && jt.set(Ct[bt], !0);
          return jt
        }(dt), Gq({
          defines: Kt,
          vertex: eq,
          fragment: Uq,
          members: [],
          structName: "MaterialUniforms"
        })), "color"), this.linePrograms.set(dt, qt)), qt
      }
      createProgram(tt, jt, bt) {
        var dt;
        let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Kt = this.nextProgramId++,
          Wt = `${bt}-${Kt}`,
          Dt = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          Qt = [{
            binding: 0,
            visibility: Dt,
            buffer: {
              type: "uniform"
            }
          }];
        for (const Vt of jt.textures) Qt.push({
          binding: Vt.binding,
          visibility: Dt,
          texture: {
            viewDimension: Vt.dimension
          }
        }), Qt.push({
          binding: Vt.samplerBinding,
          visibility: Dt,
          sampler: {}
        });
        const Ct = this.device.createBindGroupLayout({
            label: Wt,
            entries: Qt
          }),
          Jt = {
            key: tt,
            id: Kt,
            kind: bt,
            program: jt,
            vertex: this.device.createShaderModule({
              label: `${Wt}-vertex`,
              code: jt.vertex
            }),
            fragment: this.device.createShaderModule({
              label: `${Wt}-fragment`,
              code: jt.fragment
            }),
            materialLayout: Ct,
            pipelineLayout: this.device.createPipelineLayout({
              label: Wt,
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, Ct, ...qt ? [qt.layout] : []]
            }),
            packGroup: null !== (dt = null === qt || void 0 === qt ? void 0 : qt.group) && void 0 !== dt ? dt : null,
            failed: !1
          };
        return this.programs.set(tt, Jt), Jt
      }
      writeFrameUniforms() {
        const tt = this.frameUniforms;
        zK(this.view, tt), this.device.queue.writeBuffer(this.frameBuffer, 0, tt)
      }
      materialInstance(tt, jt) {
        let bt = this.materials.get(tt);
        if (!bt) {
          const jt = new Map;
          this.materials.set(tt, jt);
          const {
            resources: dt,
            materials: qt
          } = this;
          tt.Zx.addOnce((() => {
            for (const tt of jt.values()) tt.released = !0, dt.destroyBuffer(tt.buffer);
            qt.delete(tt)
          })), bt = jt
        }
        let dt = bt.get(jt.key);
        return dt || (dt = this.newMaterialInstance(tt, null, jt), bt.set(jt.key, dt)), dt
      }
      modelInstance(tt, jt) {
        const bt = this.modelSlot(tt);
        let dt = bt.instances.get(jt.key);
        return dt || (dt = this.newMaterialInstance(tt, tt, jt), bt.instances.set(jt.key, dt)), dt
      }
      modelSlot(tt) {
        var jt;
        let bt = tt.gpu[St.f.lite];
        return (null === (jt = bt) || void 0 === jt ? void 0 : jt.epoch) !== this.resources.epoch && (bt = new eW(this.resources, this.resources.epoch), tt.gpu[St.f.lite] = bt), bt
      }
      newMaterialInstance(tt, jt, bt) {
        const dt = bt.program.material.floats,
          qt = new Float32Array(dt),
          Kt = new Map;
        return {
          owner: tt,
          model: jt,
          program: bt,
          data: qt,
          uploaded: new Float32Array(dt).fill(Number.NaN),
          buffer: this.device.createBuffer({
            label: `${tt.name}-uniforms`,
            size: Math.max(16, 4 * dt),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          textures: Kt,
          ubo: new RK(bt.program.material.slots, qt, Kt),
          bindGroup: null,
          bound: new Array(2 * bt.program.textures.length).fill(null),
          frame: -1,
          bindable: !1,
          released: !1,
          heldVersion: -1
        }
      }
      pushEarthSky(tt) {
        var jt;
        const bt = this.earthSkyProgram ??= this.createProgram("earthSky", {
            vertex: uq + gq,
            fragment: uq + Xq,
            attributes: [],
            material: Pq,
            textures: []
          }, "earthSky"),
          dt = this.earthSkyUniforms ??= this.newMaterialInstance(mW, null, bt);
        this.earthSkyFrom !== tt && (this.earthSkyFrom = tt, dt.data.fill(0)), Aq(dt.ubo, tt, this.view);
        const qt = this.vertexInputs(bt, mW, "earthSky", bt, null);
        if (bt.failed || !qt || !this.bindMaterial(dt, !1)) return;
        const Kt = null !== (jt = qt.state) && void 0 !== jt ? jt : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
          Wt = this.makeDraw(bt, qt, Kt, dt, 1);
        Wt.count = xq.length;
        const Dt = tK(tt, this.view);
        Wt.slotOffset = this.writeMeshSlot(Dt, 1), this.lists.skyDraws.push(Wt)
      }
      uploadIfChanged(tt) {
        const {
          data: jt,
          uploaded: bt
        } = tt;
        for (let dt = 0; dt < jt.length; dt++)
          if (jt[dt] !== bt[dt]) return bt.set(jt), void this.device.queue.writeBuffer(tt.buffer, 0, jt)
      }
      bindMaterial(tt, jt) {
        return tt.frame !== this.frame && (tt.frame = this.frame, jt || this.uploadIfChanged(tt), tt.bindable = this.bindTextures(tt)), tt.bindable
      }
      bindTextures(tt) {
        const {
          program: jt,
          bound: bt
        } = tt, dt = jt.program.textures;
        let qt = !tt.bindGroup,
          Kt = !0;
        for (let Wt = 0; Wt < dt.length; Wt++) {
          const jt = tt.textures.get(dt[Wt].name),
            Dt = jt ? this.resources.boundTexture(jt) : null;
          Dt ? bt[2 * Wt] === Dt.view && bt[2 * Wt + 1] === Dt.sampler || (bt[2 * Wt] = Dt.view, bt[2 * Wt + 1] = Dt.sampler, qt = !0) : (jt || tt.ubo.expected.has(dt[Wt].name) || this.warnOnce(`texture:${tt.owner.name}:${dt[Wt].name}`, `${tt.owner.name} has no ${dt[Wt].name}`), Kt = !1)
        }
        if (!Kt) return qt && (tt.bindGroup = null), !1;
        if (qt) {
          const qt = [{
            binding: 0,
            resource: {
              buffer: tt.buffer
            }
          }];
          for (let tt = 0; tt < dt.length; tt++) qt.push({
            binding: dt[tt].binding,
            resource: bt[2 * tt]
          }), qt.push({
            binding: dt[tt].samplerBinding,
            resource: bt[2 * tt + 1]
          });
          tt.bindGroup = this.device.createBindGroup({
            label: `${tt.owner.name}-material`,
            layout: jt.materialLayout,
            entries: qt
          })
        }
        return !0
      }
      writeMeshSlot(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, tt, jt, bt), this.slotCount++ * Vq
      }
      uploadMeshSlots() {
        this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
      }
      vertexInputs(tt, jt, bt, dt, qt) {
        let Kt = this.inputs.get(tt);
        if (!Kt || Kt.program !== dt || !OK(jt, Kt, this.resources, qt)) {
          var Wt;
          if (Kt = null !== (Wt = this.vertexLayouts.resolveInputs(jt, bt, dt, qt)) && void 0 !== Wt ? Wt : void 0, !Kt) return null;
          this.inputs.set(tt, Kt)
        }
        return this.withGpuBuffers(Kt)
      }
      meshInputs(tt, jt, bt) {
        const dt = this.inputs.get(tt);
        if (dt && this.inputsStamped(dt, tt, bt, jt)) return this.withGpuBuffers(dt);
        const qt = tt.owner,
          Kt = JK(tt),
          Wt = this.vertexInputs(tt, qt, qt.name, jt, Kt);
        return Wt && (Wt.geometry = VK(tt), Wt.instanceLayout = this.drawDefines.instanceLayout(qt, bt)), Wt
      }
      inputsStamped(tt, jt, bt, dt) {
        return function(tt, jt, bt, dt) {
          return tt.program === bt && tt.geometry === VK(jt) && tt.instanceLayout === dt
        }(tt, jt, dt, this.drawDefines.instanceLayout(jt.owner, bt))
      }
      withGpuBuffers(tt) {
        return wK(tt, this.resources, this.zeroBuffer) ? tt : null
      }
      instanceBuffersFit(tt, jt, bt) {
        const dt = tW(jt, bt, this.resources, this.zeroBuffer);
        if (dt) {
          const qt = jt.ends[dt.index] - jt.offsets[dt.index] + jt.ftt[dt.index];
          return this.warnOnce(`overrun:${tt}`, `${tt} draws ${bt} instances from a ${qt}-byte buffer (${dt.needed} needed)`), !1
        }
        return !0
      }
      createBinding(tt, jt, bt, dt) {
        const qt = `${jt._colorFormat}|${jt._depthStencilFormat}|${jt._depthCompare}|${jt._sampleCount}`,
          Kt = Mj(this.device, jt);
        if (tt === this.skyLastRenderable) {
          let bt = null;
          return {
            renderable: tt,
            pipeline: Kt,
            draw: tt => bt ? this.drawSky(tt, jt, qt, bt) : 0,
            update: tt => {
              bt = tt
            }
          }
        }
        return {
          renderable: tt,
          pipeline: Kt,
          draw: tt => (dt ? dt.execute(tt, jt, qt) : 0) + this.drawList(tt, jt, qt, bt)
        }
      }
      drawSky(tt, jt, bt, dt) {
        const qt = this.lists.skyDraws,
          Kt = qt.length > 0;
        if (Kt) {
          var Wt;
          const bt = (null !== (Wt = jt._depthCompare) && void 0 !== Wt ? Wt : Nj).startsWith("greater") ? 0 : 1;
          tt.setViewport(0, 0, dt.targetWidth, dt.targetHeight, bt, bt)
        }
        const Dt = this.drawList(tt, jt, bt, qt);
        return Kt && tt.setViewport(0, 0, dt.targetWidth, dt.targetHeight, 0, 1), Dt
      }
      drawList(tt, jt, bt, dt) {
        let qt = 0;
        const Kt = this.binder;
        Kt.reset();
        for (const Wt of dt) {
          const dt = this.pipelineFor(Wt, jt, bt);
          dt && (Kt.bind(tt, Wt, dt, this.meshSlots.bindGroup, Wt.slotOffset), Wt.indexBuffer ? tt.drawIndexed(Wt.count, Wt.instances, Wt.first, 0, 0) : tt.draw(Wt.count, Wt.instances, Wt.first, 0), qt++)
        }
        return qt
      }
      pipelineFor(tt, jt, bt) {
        var dt, qt;
        if (tt.program.failed) return null;
        const Kt = tt.inputs;
        if (Kt.pipeline && Kt.pipelineTarget === bt) return Kt.pipeline;
        const Wt = `${tt.pipelineKey}|${bt}`,
          Dt = this.pipelines.get(Wt);
        if (void 0 !== Dt) return Dt && (Kt.pipeline = Dt, Kt.pipelineTarget = bt), Dt || null;
        this.pipelines.set(Wt, null);
        const {
          program: Qt,
          layout: Ct,
          state: Jt
        } = tt, Vt = {
          label: `standard-${Qt.id}`,
          layout: Qt.pipelineLayout,
          vertex: {
            module: Qt.vertex,
            entryPoint: "main",
            buffers: Ct.buffers
          },
          fragment: ij({
            module: Qt.fragment,
            entryPoint: "main"
          }, jt, Jt.blend, Jt.colourWrite),
          depthStencil: jt._depthStencilFormat ? {
            format: jt._depthStencilFormat,
            depthCompare: null !== (dt = null !== (qt = Jt.depthCompare) && void 0 !== qt ? qt : jt._depthCompare) && void 0 !== dt ? dt : Nj,
            depthWriteEnabled: Jt.depthWrite,
            depthBias: Jt.depthBias,
            depthBiasSlopeScale: Jt.depthBiasSlopeScale
          } : void 0,
          multisample: {
            count: jt._sampleCount
          },
          primitive: {
            topology: Jt.topology,
            frontFace: Jt.frontFace,
            cullMode: Jt.cullMode
          }
        };
        return this.compiling++, this.device.createRenderPipelineAsync(Vt).then((tt => {
          this.compiling--, this.pipelines.set(Wt, tt)
        }), (tt => {
          this.compiling--, this.reportFailure(Qt, Wt, tt)
        })), null
      }
      forEachSunShadowCaster(tt) {
        const jt = this.caster,
          bt = (bt, dt, qt) => {
            const Kt = bt.unit && function(tt) {
              const jt = tt.material.model;
              return null !== jt && (jt.lifeform || jt.item) && jt.castsSunShadow && "triangle-list" === tt.state.topology
            }(bt) ? JK(bt.unit) : null;
            if (!Kt) return;
            const Wt = bt.unit.owner;
            switch (jt.geometry = Kt, jt.skip = Wt.noSunShadowVertices, jt.indexed = null !== bt.indexBuffer, jt.first = bt.first, jt.count = bt.count, jt.OJ = dt, jt.worldAt = qt, jt.instances = null, jt.instanceCount = 1, jt.thin = !1, DK(Wt)) {
              case "thin": {
                const tt = Wt._thinInstanceDataStorage.matrixData;
                if (!tt) return;
                jt.instances = tt, jt.instanceCount = Math.min(bt.instances, tt.length / 16), jt.thin = !0;
                break
              }
              case "instanced": {
                const tt = this.resources.batchUploads.get(Wt);
                if (!tt || tt.frame !== this.frame || !this.writeBatchCasters(tt)) return;
                break
              }
            }
            tt(jt)
          };
        for (const dt of this.lists.opaqueDraws) bt(dt, this.meshSlots.data, dt.slotOffset / 4);
        this.thinBundle.forEachDrawn(bt)
      }
      writeBatchCasters(tt) {
        const {
          caster: jt
        } = this, bt = tt.packedMatrices, dt = tt.count;
        jt.instances = bt, jt.instanceCount = dt;
        let qt = -1;
        for (let Kt = 0; Kt < dt; Kt++) {
          const jt = xW(tt.packedRowMesh(Kt));
          jt && qt < 0 ? (this.casterWorlds.length < 16 * dt && (this.casterWorlds = new Float32Array(bt.length)), this.casterWorlds.set(bt.subarray(0, 16 * Kt)), qt = Kt) : !jt && qt >= 0 && (this.casterWorlds.set(bt.subarray(16 * Kt, 16 * Kt + 16), 16 * qt), qt++)
        }
        return qt >= 0 && (jt.instances = this.casterWorlds, jt.instanceCount = qt), jt.instanceCount > 0
      }
      async reportFailure(tt, jt, bt) {
        const dt = [];
        let qt = !0;
        for (const [Kt, Wt] of [
            ["vertex", tt.vertex],
            ["fragment", tt.fragment]
          ]) {
          const tt = await Wt.getCompilationInfo();
          for (const jt of tt.messages) qt &&= "error" !== jt.type, dt.push(`${Kt}:${jt.lineNum}:${jt.linePos} ${jt.type}: ${jt.message}`)
        }
        if (qt && !tt.packGroup) return this.pipelines.set(jt, !1), console.error(`Lite: pipeline ${jt} failed`, bt), void Jj(this.device, "mesh", tt.kind, bt);
        tt.failed || (tt.failed = !0, console.error(`Lite: program ${tt.id} failed`, bt, dt.join("\n"), {
          program: tt.program,
          key: tt.key
        }), Jj(this.device, "mesh", tt.kind, bt, qt ? null : dt[0]))
      }
    }

    function xW(tt) {
      var jt, bt;
      const dt = null === (jt = tt.qE) || void 0 === jt || null === (bt = jt.aShaderPackItem) || void 0 === bt ? void 0 : bt.x;
      return void 0 !== dt && 0 !== (dt & cj.e)
    }
    var hW = bt(54052),
      ZW = bt(54054),
      PW = bt(54056),
      uW = bt(54007);
    const gW = [0, 3, 1, 4, 2, 5];

    function XW(tt, jt, bt, dt, qt) {
      const Kt = bt[0].width;
      try {
        return qt ? function(tt, jt, bt) {
          const dt = (0, uW.c)(tt, bt, bt, 6);
          for (let qt = 0; qt < 6; qt++)(0, uW.f)(tt, dt, qt, jt[gW[qt]], {
            invertY: !1
          });
          return dt.texture
        }(tt, bt, Kt) : function(tt, jt, bt, dt) {
          const qt = tt.createTexture({
            label: "sink-cube",
            size: {
              width: bt,
              height: bt,
              depthOrArrayLayers: 6
            },
            format: dt,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          });
          for (let Kt = 0; Kt < 6; Kt++) tt.queue.copyExternalImageToTexture({
            source: jt[gW[Kt]]
          }, {
            texture: qt,
            origin: {
              x: 0,
              y: 0,
              z: Kt
            }
          }, {
            width: bt,
            height: bt
          });
          return qt
        }(jt, bt, Kt, 1 === dt ? "r8unorm" : "rgba8unorm")
      } finally {
        EW(bt)
      }
    }

    function EW(tt) {
      for (const jt of null !== tt && void 0 !== tt ? tt : []) null === jt || void 0 === jt || jt.close()
    }
    async function FW(tt) {
      const jt = [],
        bt = [];
      if (await Promise.all(tt.map(((tt, dt) => (jt[dt] = null, tt.then((tt => {
          jt[dt] = tt
        }), (tt => {
          bt.push(tt)
        })))))), bt.length > 0) throw EW(jt), bt[0];
      return jt
    }
    class yW {
      constructor(tt) {
        this.EJ = tt, this.starts = [], this.lengths = [], this.used = 0, tt > 0 && (this.starts.push(0), this.lengths.push(tt))
      }
      allocate(tt) {
        const {
          starts: jt,
          lengths: bt
        } = this;
        for (let dt = 0; dt < jt.length; dt++) {
          if (bt[dt] < tt) continue;
          const qt = jt[dt];
          return bt[dt] === tt ? (jt.splice(dt, 1), bt.splice(dt, 1)) : (jt[dt] += tt, bt[dt] -= tt), this.used += tt, qt
        }
        return -1
      }
      free(tt, jt) {
        this.used -= jt;
        const bt = Math.min(tt + jt, this.EJ);
        bt > tt && this.release(tt, bt - tt)
      }
      grow(tt) {
        const jt = this.EJ;
        this.EJ = tt, this.release(jt, tt - jt)
      }
      truncate(tt) {
        const {
          starts: jt,
          lengths: bt
        } = this;
        for (let dt = jt.length - 1; dt >= 0 && jt[dt] + bt[dt] > tt; dt--) jt[dt] >= tt ? (jt.splice(dt, 1), bt.splice(dt, 1)) : bt[dt] = tt - jt[dt];
        this.EJ = tt
      }
      release(tt, jt) {
        const {
          starts: bt,
          lengths: dt
        } = this;
        let qt = 0,
          Kt = bt.length;
        for (; qt < Kt;) {
          const jt = qt + Kt >> 1;
          bt[jt] < tt ? qt = jt + 1 : Kt = jt
        }
        const Wt = qt,
          Dt = Wt > 0 && bt[Wt - 1] + dt[Wt - 1] === tt,
          Qt = Wt < bt.length && tt + jt === bt[Wt];
        Dt && Qt ? (dt[Wt - 1] += jt + dt[Wt], bt.splice(Wt, 1), dt.splice(Wt, 1)) : Dt ? dt[Wt - 1] += jt : Qt ? (bt[Wt] = tt, dt[Wt] += jt) : (bt.splice(Wt, 0, tt), dt.splice(Wt, 0, jt))
      }
    }
    const LW = 256;
    class kW {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
        this.device = tt, this.onReplaced = jt, this.mergeGap = bt, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Dn = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
        const qt = Math.max(LW, Math.ceil(dt / LW) * LW);
        this.bytes = new Uint8Array(qt), this.words = new Uint32Array(this.bytes.buffer), this.Dn = new yW(qt / LW)
      }
      get buffer() {
        return this.gpu ??= this.createGpu(this.bytes.byteLength)
      }
      static slotBytes(tt) {
        return Math.max(1, Math.ceil(tt / LW)) * LW
      }
      allocate(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt;
        const dt = kW.slotBytes(tt),
          qt = dt / LW;
        let Kt = this.Dn.allocate(qt);
        Kt < 0 && (this.grow(this.Dn.EJ + qt), Kt = this.Dn.allocate(qt));
        const Wt = Kt * LW;
        return this.growTo(Wt + Math.max(bt, dt)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Wt, Wt + dt), jt && this.bytes.set(new Uint8Array(jt.buffer, jt.byteOffset, Math.min(jt.byteLength, dt)), Wt), this.markDirty(Wt, Wt + dt), Wt
      }
      growTo(tt) {
        const jt = Math.ceil(tt / LW);
        jt > this.Dn.EJ && this.grow(jt)
      }
      free(tt, jt) {
        this.freed.push(tt, jt)
      }
      write(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (dt <= 0) return;
        dt <= 1024 && 0 === (3 & (tt | bt | dt)) ? this.copyWords(tt >> 2, jt.buffer, bt >> 2, dt >> 2) : this.bytes.set(new Uint8Array(jt.buffer, bt, dt), tt);
        let Kt = tt + dt;
        if (qt) {
          const jt = tt + 4 * Math.ceil(dt / 4);
          this.bytes.fill(0, Kt, jt), Kt = jt
        }
        this.markDirty(tt, Kt)
      }
      copyWords(tt, jt, bt, dt) {
        let qt = this.sourceWords.get(jt);
        qt || (qt = new Uint32Array(jt, 0, jt.byteLength >> 2), this.sourceWords.set(jt, qt));
        const Kt = this.words;
        for (let Wt = 0; Wt < dt; Wt++) Kt[tt + Wt] = qt[bt + Wt]
      }
      move(tt, jt, bt) {
        this.bytes.copyWithin(jt, tt, tt + bt), this.markDirty(jt, jt + bt)
      }
      flush() {
        for (const jt of this.retired) this.onReplaced(jt), jt.destroy();
        this.retired.length = 0;
        const tt = this.dirtyStarts.length;
        if (tt > 0) {
          const {
            dirtyStarts: jt,
            dirtyEnds: bt,
            order: dt
          } = this;
          dt.length = tt;
          for (let Dt = 0; Dt < tt; Dt++) dt[Dt] = Dt;
          tt > 1 && dt.sort(((tt, bt) => jt[tt] - jt[bt]));
          const qt = this.mergeGap;
          let Kt = jt[dt[0]],
            Wt = bt[dt[0]];
          for (let Dt = 1; Dt < tt; Dt++) {
            const tt = dt[Dt];
            jt[tt] - Wt <= qt ? Wt = Math.max(Wt, bt[tt]) : (this.send(Kt, Wt), Kt = jt[tt], Wt = bt[tt])
          }
          this.send(Kt, Wt), jt.length = 0, bt.length = 0
        }
        this.holding = !1
      }
      rJ() {
        this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
        const tt = this.freed;
        for (let jt = 0; jt < tt.length; jt += 2) this.Dn.free(tt[jt] / LW, tt[jt + 1] / LW);
        tt.length = 0
      }
      send(tt, jt) {
        this.device.queue.writeBuffer(this.gpu, tt, this.bytes.buffer, tt, jt - tt);
        for (const bt of this.replaced) {
          const dt = Math.min(jt, bt.size);
          dt > tt && this.device.queue.writeBuffer(bt, tt, this.bytes.buffer, tt, dt - tt)
        }
      }
      markDirty(tt, jt) {
        tt &= -4, jt = jt + 3 & -4, this.holding ? (this.dirtyStarts.push(tt), this.dirtyEnds.push(jt)) : this.send(tt, jt)
      }
      grow(tt) {
        const jt = this.Dn.EJ,
          bt = Math.max(2 * jt, tt),
          dt = new Uint8Array(bt * LW);
        dt.set(this.bytes);
        const qt = this.gpu;
        this.gpu = this.createGpu(dt.byteLength), this.bytes = dt, this.words = new Uint32Array(dt.buffer), this.Dn.grow(bt), qt && (this.replaced.push(qt), this.onReplaced(qt)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, jt * LW)
      }
      createGpu(tt) {
        return this.device.createBuffer({
          label: "sink-dynamic-arena",
          size: tt,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
        })
      }
    }

    function fW(tt) {
      return Array.isArray(tt) ? new Float32Array(tt) : tt
    }

    function wW(tt, jt, bt, dt, qt) {
      const Kt = yt(qt),
        Wt = Math.min(qt, dt.byteLength);
      if (Kt === Wt && dt.byteOffset % 4 === 0) return void tt.queue.writeBuffer(jt, bt, dt.buffer, dt.byteOffset, Kt);
      const Dt = new Uint8Array(Kt);
      Dt.set(new Uint8Array(dt.buffer, dt.byteOffset, Wt)), tt.queue.writeBuffer(jt, bt, Dt)
    }

    function AW(tt, jt, bt) {
      const dt = "linear",
        qt = "nearest";
      let Kt = qt,
        Wt = qt,
        Dt = "nearest",
        Qt = !jt;
      switch (tt) {
        case 11:
          Kt = dt, Wt = dt;
          break;
        case 3:
          Kt = dt, Wt = dt, Dt = jt ? "linear" : "nearest";
          break;
        case 8:
          Dt = jt ? "linear" : "nearest";
          break;
        case 4:
          break;
        case 5:
          Wt = dt;
          break;
        case 6:
          Wt = dt, Dt = jt ? "linear" : "nearest";
          break;
        case 7:
          Wt = dt, Qt = !0;
          break;
        case 9:
          Kt = dt;
          break;
        case 10:
          Kt = dt, Dt = jt ? "linear" : "nearest";
          break;
        case 2:
          Kt = dt, Wt = dt, bt > 1 ? (Dt = "linear", Qt = !1) : Qt = !0;
          break;
        case 12:
          Kt = dt, Qt = !0;
          break;
        default:
          Qt = !0
      }
      return bt > 1 && !Qt ? {
        magFilter: dt,
        minFilter: dt,
        mipmapFilter: "linear",
        maxAnisotropy: bt
      } : {
        magFilter: Kt,
        minFilter: Wt,
        mipmapFilter: Dt,
        ...Qt ? {
          lodMinClamp: 0,
          lodMaxClamp: 0
        } : {}
      }
    }

    function tD(tt) {
      return 0 === tt ? "clamp-to-edge" : 2 === tt ? "mirror-repeat" : "repeat"
    }
    class jD {
      constructor(tt, jt) {
        let {
          vertexArena: bt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.engine = tt, this.device = jt, this.buffers = new WeakMap, this.Stt = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = bt ? this.createArena() : null
      }
      createArena() {
        return new kW(this.device, (tt => {
          var jt;
          null === (jt = this.onDestroy) || void 0 === jt || jt.call(this, tt), this.gpuBuffersVersion++
        }))
      }
      rebind(tt, jt) {
        this.engine = tt, this.device = jt, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
        for (const bt of this.liveUploads) bt.rebind();
        for (const bt of this.rebindWaiters.splice(0)) bt()
      }
      flushUploads() {
        var tt;
        null === (tt = this.arena) || void 0 === tt || tt.flush()
      }
      endUploadFrame() {
        var tt;
        null === (tt = this.arena) || void 0 === tt || tt.rJ()
      }
      vertexBufferCreated(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bt ? "sink-dynamic-vertices" : "sink-vertices";
        this.bufferDeleted(tt);
        const qt = fW(jt);
        tt.EJ = qt.byteLength, this.buffers.set(tt, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: bt && null !== this.arena,
          pending: qt,
          ownsPending: !1,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: dt
        })
      }
      vertexBufferUpdated(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        const qt = this.buffers.get(tt);
        if (!qt) return;
        const Kt = fW(jt),
          Wt = void 0 === dt ? Kt.byteLength : Math.min(dt, Kt.byteLength);
        this.update(qt, Kt, bt, Wt)
      }
      vertexBufferFloatsUpdated(tt, jt, bt, dt) {
        const qt = this.buffers.get(tt);
        if (!qt) return;
        const Kt = bt * Float32Array.BYTES_PER_ELEMENT,
          Wt = (dt - bt) * Float32Array.BYTES_PER_ELEMENT;
        qt.slot >= 0 && Wt > 0 && Kt + Wt <= qt.size ? this.writeSlot(qt, Kt, jt, jt.byteOffset + Kt, Wt, !1) : qt.gpu && Wt > 0 && Kt + Wt <= qt.gpu.size ? this.device.queue.writeBuffer(qt.gpu, Kt, jt.buffer, jt.byteOffset + Kt, Wt) : this.update(qt, jt.subarray(bt, dt), Kt, Wt)
      }
      indexBufferCreated(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
        this.bufferDeleted(tt);
        const dt = function(tt) {
          if (tt instanceof Uint16Array || tt instanceof Uint32Array) return tt;
          for (let jt = 0; jt < tt.length; jt++)
            if (tt[jt] >= 65535) return new Uint32Array(tt);
          return new Uint16Array(tt)
        }(jt);
        tt.is32Bits = 4 === dt.BYTES_PER_ELEMENT, tt.EJ = dt.byteLength, this.buffers.set(tt, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: !1,
          pending: dt,
          ownsPending: dt !== jt,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: bt
        })
      }
      bufferDeleted(tt) {
        const jt = this.buffers.get(tt);
        null !== jt && void 0 !== jt && jt.gpu ? (this.destroyBuffer(jt.gpu), this.gpuBuffersVersion++) : jt && jt.slot >= 0 && (this.arena.free(jt.slot, jt.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(tt)
      }
      update(tt, jt, bt, dt) {
        if (tt.slot >= 0) this.updateSlot(tt, jt, bt, dt);
        else if (tt.gpu) {
          if (bt + yt(dt) > tt.gpu.size) {
            const jt = this.device.createBuffer({
                label: tt.label,
                size: yt(Math.max(2 * tt.gpu.size, bt + dt)),
                usage: tt.usage | GPUBufferUsage.COPY_SRC
              }),
              qt = this.device.createCommandEncoder();
            qt.copyBufferToBuffer(tt.gpu, 0, jt, 0, tt.gpu.size), this.device.queue.submit([qt.finish()]), this.destroyBuffer(tt.gpu), this.gpuBuffersVersion++, tt.gpu = jt
          }
          wW(this.device, tt.gpu, bt, jt, dt)
        } else {
          const Kt = new Uint8Array(jt.buffer, jt.byteOffset, dt),
            Wt = tt.pending;
          if (Wt && tt.ownsPending && bt + dt <= Wt.byteLength) new Uint8Array(Wt.buffer, Wt.byteOffset, Wt.byteLength).set(Kt, bt);
          else if (Wt && 0 === bt && dt === Wt.byteLength && jt.byteLength === dt) tt.pending = jt, tt.ownsPending = !1;
          else {
            var qt;
            const jt = new Uint8Array(Math.max(null !== (qt = null === Wt || void 0 === Wt ? void 0 : Wt.byteLength) && void 0 !== qt ? qt : 0, bt + dt));
            Wt && jt.set(new Uint8Array(Wt.buffer, Wt.byteOffset, Wt.byteLength)), jt.set(Kt, bt), tt.pending = jt, tt.ownsPending = !0
          }
        }
      }
      updateSlot(tt, jt, bt, dt) {
        const qt = this.arena;
        bt + yt(dt) > tt.size && (tt.size = yt(Math.max(2 * tt.size, bt + dt)), qt.growTo(tt.slot + tt.size), this.gpuBuffersVersion++), 0 === dt ? this.writeSlot(tt, bt, dD, 0, 4, !1) : this.writeSlot(tt, bt, jt, jt.byteOffset, dt, !0)
      }
      writeSlot(tt, jt, bt, dt, qt, Kt) {
        const Wt = jt + (Kt ? yt(qt) : qt);
        Wt > tt.slotBytes && this.moveSlot(tt, Wt), this.arena.write(tt.slot + jt, bt, dt, qt, Kt)
      }
      moveSlot(tt, jt) {
        const bt = this.arena,
          dt = kW.slotBytes(Math.max(jt, Math.min(2 * tt.slotBytes, tt.size))),
          qt = bt.allocate(dt, null, tt.size);
        bt.move(tt.slot, qt, tt.slotBytes), bt.free(tt.slot, tt.slotBytes), tt.slot = qt, tt.slotBytes = dt, this.gpuBuffersVersion++
      }
      cover(tt, jt) {
        const bt = this.buffers.get(tt);
        if (!bt || bt.slot < 0) return !1;
        const dt = Math.min(jt, bt.size);
        return !(dt <= bt.slotBytes) && (this.moveSlot(bt, dt), !0)
      }
      destroyBuffer(tt) {
        var jt;
        null === (jt = this.onDestroy) || void 0 === jt || jt.call(this, tt), tt.destroy()
      }
      gpuBuffer(tt) {
        const jt = this.buffers.get(tt);
        if (!jt) return null;
        if (jt.slot >= 0) return this.arena.buffer;
        if (jt.arena && jt.pending) {
          const tt = jt.pending,
            bt = this.arena;
          return jt.size = yt(tt.byteLength), jt.slotBytes = kW.slotBytes(function(tt) {
            const jt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength);
            let bt = jt.length;
            if (tt.byteOffset % 4 === 0) {
              for (; bt % 4 !== 0 && 0 === jt[bt - 1];) bt--;
              if (bt % 4 === 0) {
                const jt = new Uint32Array(tt.buffer, tt.byteOffset, bt / 4);
                let dt = jt.length;
                for (; dt > 0 && 0 === jt[dt - 1];) dt--;
                bt = 4 * dt
              }
            }
            for (; bt > 0 && 0 === jt[bt - 1];) bt--;
            return bt
          }(tt)), jt.slot = bt.allocate(jt.slotBytes, tt, jt.size), jt.pending = null, bt.buffer
        }
        if (!jt.gpu && jt.pending) {
          const tt = jt.pending;
          jt.gpu = this.device.createBuffer({
            label: jt.label,
            size: yt(tt.byteLength),
            usage: jt.usage
          }), wW(this.device, jt.gpu, 0, tt, tt.byteLength), jt.pending = null
        }
        return jt.gpu
      }
      gpuOffset(tt) {
        var jt, bt;
        const dt = null !== (jt = null === (bt = this.buffers.get(tt)) || void 0 === bt ? void 0 : bt.slot) && void 0 !== jt ? jt : -1;
        return dt < 0 ? 0 : dt
      }
      gpuEnd(tt) {
        var jt, bt;
        const dt = this.buffers.get(tt);
        return dt ? dt.slot >= 0 ? dt.slot + dt.size : null !== (jt = null === (bt = dt.gpu) || void 0 === bt ? void 0 : bt.size) && void 0 !== jt ? jt : 0 : 0
      }
      vertexInput(tt, jt, bt) {
        var dt, qt, Kt, Wt;
        return null !== (dt = null !== (qt = bt && this.modelInput(bt, jt)) && void 0 !== qt ? qt : null === (Kt = null !== (Wt = this.Stt.get(tt)) && void 0 !== Wt ? Wt : this.batchUploads.get(tt)) || void 0 === Kt ? void 0 : Kt.inputs[jt]) && void 0 !== dt ? dt : null
      }
      modelInput(tt, jt) {
        const bt = this.geometrySlot(tt);
        let dt = bt.inputs.get(jt);
        if (void 0 === dt) {
          const qt = tt.vertexAttributes.find((tt => tt.kind === jt));
          dt = qt ? new Tj(this.modelKey(bt, qt.data, !1), qt.offset, qt.stride, qt.components, !1, qt.glType, qt.isNormalized) : null, bt.inputs.set(jt, dt)
        }
        return dt
      }
      modelIndex(tt) {
        return tt.indexData && this.modelKey(this.geometrySlot(tt), tt.indexData, !0)
      }
      geometrySlot(tt) {
        var jt;
        let bt = tt.gpu[St.f.lite];
        if ((null === (jt = bt) || void 0 === jt ? void 0 : jt.epoch) !== this.epoch) {
          const jt = new Map,
            dt = () => {
              for (const tt of jt.values()) this.bufferDeleted(tt)
            },
            qt = tt => {
              const bt = jt.get(tt);
              bt && this.vertexBufferUpdated(bt, tt)
            };
          bt = {
            keys: jt,
            inputs: new Map,
            release: dt,
            updated: qt,
            epoch: this.epoch
          }, tt.gpu[St.f.lite] = bt
        }
        return bt
      }
      modelKey(tt, jt, bt) {
        let dt = tt.keys.get(jt);
        if (!dt) {
          if (bt) {
            const tt = {
              EJ: 0,
              is32Bits: !1
            };
            this.indexBufferCreated(tt, jt, "model-indices"), dt = tt
          } else dt = {
            EJ: 0
          }, this.vertexBufferCreated(dt, jt, !1, "model-vertices");
          tt.keys.set(jt, dt)
        }
        return dt
      }
      indexFormat(tt) {
        return tt.is32Bits ? "uint32" : "uint16"
      }
      get texturesLoading() {
        return this.pending
      }
      releaseSlot(tt, jt) {
        --tt.refs > 0 || (this.releaseTexture(tt), EW(tt.images), null !== jt && this.textures.delete(jt))
      }
      load(tt, jt) {
        const {
          epoch: bt
        } = this, dt = jt.decoded = async function(tt) {
          if ("cube" === tt.kind) return async function(tt) {
            if (6 !== tt.length) throw new Error(`${tt.length} files where six faces were expected`);
            const jt = await FW(tt.map((tt => tj(tt)))),
              bt = jt[0].width;
            return FW(jt.map((async tt => {
              if (tt.width === bt && tt.height === bt) return tt;
              try {
                return await createImageBitmap(tt, {
                  ...wt,
                  resizeWidth: bt,
                  resizeHeight: bt
                })
              } finally {
                tt.close()
              }
            })))
          }(tt.files);
          if ("data" === tt.kind && tt.data) return [await createImageBitmap(new Blob([tt.data]), wt)];
          return [await tj(bD(tt))]
        }(tt.source).then((tt => {
          0 === jt.refs || bt !== this.epoch ? EW(tt) : jt.images = tt
        }));
        this.track(jt, bD(tt.source), dt, (() => {
          jt.wanted && !jt.failed && jt.refs > 0 && this.upload(tt, jt)
        }))
      }
      canvasUpdated(tt, jt, bt) {
        const {
          state: dt
        } = this.textureSlot(tt);
        dt.dynamicSource = {
          invertY: jt,
          premultiplied: bt
        }, dt.dynamic && this.pushDynamic(tt.source, dt)
      }
      async atlasArrays(tt) {
        const {
          device: jt,
          epoch: bt
        } = this;
        let dt;
        try {
          dt = await bj(jt, tt)
        } catch (Kt) {
          if (bt === this.epoch) {
            if (!Cj(jt)) throw Kt;
            await new Promise((tt => {
              this.rebindWaiters.push(tt)
            }))
          }
          return this.atlasArrays(tt)
        }
        if (dt.forEach(((jt, bt) => {
            this.atlasSources.has(jt) || this.atlasSources.set(jt, {
              sources: tt,
              index: bt,
              stride: dt[0].layers
            })
          })), bt !== this.epoch) return dt;
        const qt = (0, hW.c)(this.engine, {
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        });
        for (const Wt of dt) this.atlasBindings.has(Wt) || this.atlasBindings.set(Wt, {
          view: Wt.texture.createView({
            dimension: "2d-array"
          }),
          sampler: qt
        });
        return dt
      }
      boundTexture(tt) {
        const jt = this.atlasBindings.get(tt);
        if (jt) return jt;
        const bt = this.atlasSources.get(tt);
        if (bt) return this.rebuildAtlas(tt, bt), null;
        const dt = tt;
        if (dt.released) return null;
        const qt = this.textureSlot(dt, !0),
          {
            state: Kt
          } = qt;
        if (!Kt.view && (Kt.wanted = !0, Kt.loading || Kt.failed || this.upload(dt, Kt), !Kt.view)) return null;
        const Wt = this.chosenSampler(dt, qt),
          Dt = qt.bound;
        return Dt && Dt.view === Kt.view && Dt.sampler === Wt ? Dt : (qt.bound = {
          view: Kt.view,
          sampler: Wt
        }, qt.bound)
      }
      rebuildAtlas(tt, jt) {
        let {
          sources: bt,
          index: dt,
          stride: qt
        } = jt;
        if (this.atlasRebuilds.has(tt)) return;
        this.atlasRebuilds.add(tt);
        const {
          epoch: Kt
        } = this;
        this.atlasArrays(bt).then((jt => {
          jt[0].layers === qt && jt[dt] ? Kt === this.epoch && this.atlasBindings.set(tt, this.atlasBindings.get(jt[dt])) : console.error(`Lite: the new device splits the atlas ${At(bt.urls[0])} into other arrays than its materials read`)
        }), (tt => {
          console.error(`Lite: could not build the atlas ${At(bt.urls[0])} again on a new device`, tt)
        }))
      }
      textureLoaded(tt) {
        var jt, bt;
        return null !== (jt = null === (bt = this.heldSlot(tt)) || void 0 === bt ? void 0 : bt.state.decoded) && void 0 !== jt ? jt : null
      }
      textureFailed(tt) {
        var jt;
        return !0 === (null === (jt = this.heldSlot(tt)) || void 0 === jt ? void 0 : jt.state.failed)
      }
      heldSlot(tt) {
        const jt = tt.gpu[St.f.lite];
        return (null === jt || void 0 === jt ? void 0 : jt.epoch) === this.epoch ? jt : void 0
      }
      chosenSampler(tt, jt) {
        const {
          samplingMode: bt,
          wrapU: dt,
          wrapV: qt
        } = tt.sampler, Kt = jt.state.hasMips, Wt = function(tt, jt) {
          const {
            bilinear: bt,
            trilinear: dt
          } = St.g;
          return !jt && tt !== bt || 11 !== tt && tt !== dt && tt !== bt ? 1 : 4
        }(bt, Kt), Dt = jt.sampler;
        if (Dt && Dt.samplingMode === bt && Dt.hasMips === Kt && Dt.anisotropy === Wt && Dt.wrapU === dt && Dt.wrapV === qt) return Dt.sampler;
        const Qt = this.samplerFor(bt, Kt, Wt, dt, qt);
        return jt.sampler = {
          samplingMode: bt,
          hasMips: Kt,
          anisotropy: Wt,
          wrapU: dt,
          wrapV: qt,
          sampler: Qt
        }, Qt
      }
      releaseTexture(tt) {
        var jt, bt;
        tt.view && (null === (bt = this.onDestroy) || void 0 === bt || bt.call(this, tt.view));
        null === (jt = tt.destroy) || void 0 === jt || jt.call(tt)
      }
      textureSlot(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = tt.gpu[St.f.lite];
        if ((null === bt || void 0 === bt ? void 0 : bt.epoch) === this.epoch) return bt;
        const dt = function(tt) {
          let {
            source: jt,
            sampler: bt
          } = tt;
          return "canvas" === jt.kind ? null : `${jt.kind}|${bD(jt)}|${bt.noMipmap}|${bt.samplingMode}|${bt.invertY}`
        }(tt);
        let qt = null === dt ? void 0 : this.textures.get(dt);
        var Kt;
        qt || (qt = {
          refs: 0,
          view: null,
          destroy: null,
          loading: !1,
          decoded: null,
          failed: !1,
          wanted: !1,
          hasMips: !1,
          images: null,
          dynamic: null,
          dynamicSource: null !== (Kt = null === bt || void 0 === bt ? void 0 : bt.state.dynamicSource) && void 0 !== Kt ? Kt : null
        }, null !== dt && (this.textures.set(dt, qt), this.load(tt, qt), jt && !bt && this.firstBindDecodes++));
        qt.refs++;
        const Wt = qt,
          {
            epoch: Dt
          } = this,
          Qt = {
            state: qt,
            bound: null,
            sampler: null,
            release: () => {
              Dt === this.epoch && this.releaseSlot(Wt, dt)
            },
            epoch: Dt
          };
        return tt.gpu[St.f.lite] = Qt, Qt
      }
      samplerFor(tt, jt, bt, dt, qt) {
        const Kt = `${tt}|${jt}|${bt}|${dt}|${qt}`;
        let Wt = this.samplers.get(Kt);
        if (!Wt) {
          const Dt = {
            ...AW(tt, jt, bt),
            addressModeU: tD(dt),
            addressModeV: tD(qt)
          };
          Wt = (0, hW.c)(this.engine, Dt), this.samplers.set(Kt, Wt)
        }
        return Wt
      }
      upload(tt, jt) {
        const {
          source: bt,
          sampler: dt
        } = tt;
        jt.hasMips = !dt.noMipmap, "canvas" === bt.kind ? this.createDynamic(bt, jt) : "cube" === bt.kind ? this.uploadCube(jt, bt.luminance) : this.uploadImage(jt, !0 === dt.invertY, bt.url)
      }
      uploadImage(tt, jt, bt) {
        const [dt] = tt.images;
        tt.images = null;
        const {
          epoch: qt
        } = this, Kt = (0, ZW.e)(this.engine, dt, {
          mipMaps: tt.hasMips,
          invertY: jt,
          srgb: !1
        }).then((jt => {
          dt.close(), 0 !== tt.refs && qt === this.epoch ? (tt.view = jt.view, tt.destroy = jt.texture.destroy.bind(jt.texture)) : jt.texture.destroy()
        }));
        this.track(tt, bt, Kt)
      }
      track(tt, jt, bt, dt) {
        const {
          epoch: qt
        } = this;
        tt.loading = !0, this.pending++, bt.catch((bt => {
          qt === this.epoch && (tt.failed = !0, console.warn(`Lite: could not load texture ${At(jt)}`, bt))
        })).finally((() => {
          qt === this.epoch && (tt.loading = !1, this.pending--, null === dt || void 0 === dt || dt())
        }))
      }
      uploadCube(tt, jt) {
        const bt = tt.images;
        tt.images = null;
        const dt = XW(this.engine, this.device, bt, (0, St.t)(jt), tt.hasMips);
        tt.view = dt.createView({
          dimension: "cube"
        }), tt.destroy = () => {
          dt.destroy()
        }
      }
      createDynamic(tt, jt) {
        const {
          canvas: bt
        } = tt, dt = (0, PW.c)(this.engine, Math.max(1, bt.width), Math.max(1, bt.height), {
          mipMaps: jt.hasMips,
          srgb: !1
        });
        jt.dynamic = dt, jt.view = dt.view, jt.destroy = () => {
          dt.texture.destroy()
        }, this.pushDynamic(tt, jt)
      }
      pushDynamic(tt, jt) {
        const bt = jt.dynamicSource,
          dt = jt.dynamic,
          {
            canvas: qt
          } = tt;
        if (bt && dt && 0 !== qt.width && 0 !== qt.height) return qt.width !== dt.width || qt.height !== dt.height ? (this.releaseTexture(jt), jt.dynamic = null, jt.view = null, void this.createDynamic(tt, jt)) : void(0, PW.g)(this.engine, dt, qt, {
          invertY: bt.invertY,
          premultiplyAlpha: bt.premultiplied
        })
      }
    }

    function bD(tt) {
      return "cube" === tt.kind ? tt.rootUrl : "canvas" === tt.kind ? "canvas" : tt.url
    }
    const dD = new Uint8Array(4);
    var qD = bt(40252);

    function KD(tt) {
      const jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
      tt._colorAttachment.storeOp = tt._targetSignature._sampleCount > 1 ? jt : "store";
      const bt = tt._renderPassDescriptor.depthStencilAttachment;
      bt && (bt.depthStoreOp = jt, bt.stencilStoreOp && (bt.stencilStoreOp = jt))
    }
    var WD = bt(39243),
      DD = bt(38773),
      aD = bt(38844),
      QD = bt(41168);
    const CD = new Float64Array([1, 1, 1]),
      JD = new Float64Array([0, 1, 0]),
      VD = new Float64Array(4),
      pD = new Float32Array(16),
      ID = new Float64Array(3),
      TD = new Float64Array(4);

    function nD(tt, jt, bt) {
      tt.fov = jt.fov, tt.near = jt.near, tt.far = jt.far, tt.renderWidth = bt.renderWidth, tt.renderHeight = bt.renderHeight, (0, aD.s)(jt.holderRotation, 0, VD, 0), (0, aD.d)(CD, 0, VD, 0, jt.holderPosition, 0, pD);
      const dt = jt.J9;
      ID[0] = dt[0], ID[1] = dt[1], ID[2] = dt[2] + 1;
      const qt = tt.viewMatrix;
      (0, aD.m)(dt, ID, JD, qt), (0, aD.i)(qt, 0, qt), (0, aD.n)(qt, pD, 0, qt), (0, aD.i)(qt, 0, qt);
      const Kt = tt.worldMatrix;
      (0, aD.i)(qt, 0, Kt), tt.eye[0] = Kt[12], tt.eye[1] = Kt[13], tt.eye[2] = Kt[14], TD[0] = tt.fov, TD[1] = tt.renderWidth / tt.renderHeight, TD[2] = tt.near, TD[3] = tt.far, (0, aD.r)(TD, tt.projectionMatrix), (0, aD.n)(qt, tt.projectionMatrix, 0, tt.viewProjectionMatrix), (0, QD.e)(tt.viewProjectionMatrix, tt.frustum)
    }

    function oD(tt, jt) {
      let bt = tt.frustumPlanes;
      bt || (bt = tt.frustumPlanes = Array.from({
        length: 6
      }, (() => new WD.c(0, 0, 0, 0))));
      for (let dt = 0; dt < 6; dt++) {
        const tt = bt[dt].normal;
        tt._x = jt[4 * dt], tt._y = jt[4 * dt + 1], tt._z = jt[4 * dt + 2], tt._isDirty = !0, bt[dt].d = jt[4 * dt + 3]
      }
    }

    function rD(tt, jt) {
      const bt = jt.clearColor;
      tt.clearColour[0] = bt.r, tt.clearColour[1] = bt.g, tt.clearColour[2] = bt.b, tt.clearColour[3] = bt.a;
      const dt = jt.ambientColor;
      tt.ambientColour[0] = dt.r, tt.ambientColour[1] = dt.g, tt.ambientColour[2] = dt.b, tt.animationRatio = jt.animationRatio, tt.frameId = jt.frameId, tt.version++
    }

    function iD(tt) {
      const jt = tt.model.view;
      return jt.animTick = (0, DD.c)(), jt.timeMs = performance.now(), rD(jt, tt.xT), tt.model.update(jt.frameId), jt
    }

    function RD(tt) {
      const jt = tt.xT,
        {
          view: bt,
          W9: dt
        } = tt.model;
      return nD(bt, dt, jt.HI()), jt.onBeforeRenderObservable.notifyObservers(jt), oD(jt, bt.frustum), jt.onBeforeCameraRenderObservable.notifyObservers(jt.activeCamera), iD(tt)
    }
    var zD = bt(38808),
      lD = bt(38915),
      BD = bt(39306);

    function YD(tt) {
      var jt, bt;
      const dt = (0, vt.ab)(tt);
      if (!dt || dt.diffuseTexture && (0, BD.i)(tt)) return null;
      const qt = null === (jt = (0, vt.A)(dt, Yt.g.name)) || void 0 === jt ? void 0 : jt.state,
        Kt = null === (bt = (0, vt.A)(dt, jW.b.name)) || void 0 === bt ? void 0 : bt.state,
        Wt = new Float32Array(16);
      return function(tt, jt, bt, dt) {
        var qt, Kt;
        const Wt = xd;
        dt.set(tt.diffuseColor, Wt.diffuse), dt[Wt.diffuse + 3] = tt.alpha, dt.set(tt.ambientColor, Wt.ambientAndCutoff), dt[Wt.ambientAndCutoff + 3] = tt.alphaCutOff, dt.set(tt.emissiveColor, Wt.emissiveAndLevel), dt[Wt.emissiveAndLevel + 3] = null !== (qt = null === (Kt = tt.diffuseTexture) || void 0 === Kt ? void 0 : Kt.level) && void 0 !== qt ? qt : 1, null !== jt && void 0 !== jt && jt.animDataPerTex ? (dt[Wt.anim + 1] = DD.b, dt[Wt.anim + 2] = jt.animDataPerTex.length / 3 - 1) : bt && (dt[Wt.anim + 1] = bt.numAnimStates, dt[Wt.anim + 2] = bt.ticksPerAnimState)
      }(dt, qt, Kt, Wt), {
        model: dt,
        atlas: qt,
        texture: qt ? "atlas" : dt.diffuseTexture ? "single" : "none",
        animated: qt ? !!qt.animDataPerTex : !!Kt,
        liquid: (0, BD.l)(tt),
        customRenderMat: (0, BD.i)(tt),
        uniformData: Wt
      }
    }
    var ND = bt(3992);
    class vD {
      constructor(tt) {
        this.units = tt, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
      }
      get ready() {
        return this.bufferReady && (!this.twin || this.twinReady)
      }
      destroy() {
        var tt;
        this.buffer.destroy(), null === (tt = this.twin) || void 0 === tt || tt.destroy()
      }
    }
    class OD {
      constructor(tt, jt) {
        this.arena = tt, this.Dn = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Dn = new yW(jt);
        const bt = new vD(jt);
        bt.buffer = this.createBuffer(bt, !1), this.backings.push(bt), this.refresh()
      }
      get EJ() {
        return this.Dn.EJ
      }
      get canGrow() {
        return this.growable && !this.dropped
      }
      get live() {
        return !this.dropped
      }
      get hasTwin() {
        return null !== this.backings[this.backings.length - 1].twin
      }
      get allocatedBytes() {
        let tt = 0;
        for (const jt of this.backings) tt += jt.units * (this.arena.unitBytes + (jt.twin ? this.arena.twinUnitBytes : 0));
        return tt
      }
      holds(tt) {
        return tt.start + tt.length <= this.usable
      }
      lost(tt) {
        return this.dropped || tt.start + tt.length > this.EJ
      }
      write(tt, jt) {
        const {
          device: bt,
          unitBytes: dt
        } = this.arena;
        for (const qt of this.backings) {
          const Kt = (qt.units - tt.start) * dt;
          Kt > 0 && bt.queue.writeBuffer(qt.buffer, tt.start * dt, jt, 0, Math.min(jt.byteLength, Kt))
        }
      }
      writeLight(tt, jt) {
        const {
          device: bt,
          twinUnitBytes: dt,
          verticesPerUnit: qt
        } = this.arena, {
          light: Kt,
          count: Wt
        } = this.arena.twinLight(jt, Math.min(jt.length, tt.length * qt));
        for (const Dt of this.backings) {
          Dt.twin || (Dt.twin = this.createBuffer(Dt, !0));
          const jt = (Dt.units - tt.start) * qt;
          jt > 0 && bt.queue.writeBuffer(Dt.twin, tt.start * dt, Kt, 0, Math.min(Wt, jt))
        }
      }
      grow(tt) {
        this.arena.assertNotDrawing();
        const {
          device: jt,
          unitBytes: bt,
          label: dt
        } = this.arena, qt = this.backings[this.backings.length - 1], Kt = new vD(tt), Wt = jt.createCommandEncoder({
          label: `${dt}-grow`
        });
        Kt.buffer = this.createBuffer(Kt, !1), Wt.copyBufferToBuffer(qt.buffer, 0, Kt.buffer, 0, qt.units * bt), qt.twin && (Kt.twin = this.createBuffer(Kt, !0), Wt.copyBufferToBuffer(qt.twin, 0, Kt.twin, 0, qt.units * this.arena.twinUnitBytes)), jt.queue.submit([Wt.finish()]), this.backings.push(Kt), this.Dn.grow(tt)
      }
      retire() {
        this.dropped = !0, this.refresh()
      }
      drop() {
        if (!this.dropped) {
          this.dropped = !0;
          for (const tt of this.backings) tt.destroy();
          this.refresh(), this.arena.remove(this)
        }
      }
      createBuffer(tt, jt) {
        const {
          device: bt,
          unitBytes: dt,
          twinUnitBytes: qt,
          usage: Kt,
          label: Wt
        } = this.arena;
        bt.pushErrorScope("out-of-memory");
        const Dt = bt.createBuffer({
          label: jt ? `${Wt}-light` : Wt,
          size: tt.units * (jt ? qt : dt),
          usage: (jt ? this.arena.twinUsage : Kt) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        return this.arena.awaitingVerdict++, bt.popErrorScope().then((bt => {
          this.arena.awaitingVerdict--, this.settle(tt, jt, !bt, !0)
        }), (bt => {
          this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Wt} buffer, taken as failed: ${String(bt)}`), this.settle(tt, jt, !1, !1)
        })), Dt
      }
      settle(tt, jt, bt, dt) {
        const qt = this.backings.indexOf(tt);
        if (!(this.dropped || qt < 0)) {
          if (!bt) {
            if (dt && this.arena.ranOutOfMemory(tt.units, tt.units * (jt ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === qt) return void this.drop();
            for (const tt of this.backings.splice(qt)) tt.destroy();
            return this.Dn.truncate(this.backings[qt - 1].units), this.growable = !1, void this.promote()
          }
          jt ? tt.twinReady = !0 : (tt.bufferReady = !0, this.arena.allocatedBuffer(tt.units)), this.promote()
        }
      }
      promote() {
        const {
          backings: tt
        } = this;
        let jt = 0;
        for (; jt + 1 < tt.length && tt[jt].ready && tt[jt + 1].ready;) jt++;
        for (const bt of tt.splice(0, jt)) bt.destroy();
        this.refresh()
      }
      refresh() {
        const tt = this.backings[0];
        this.buffer = tt.buffer, this.twin = tt.twinReady ? tt.twin : null, this.usable = !this.dropped && tt.bufferReady ? tt.units : 0
      }
    }
    class SD {
      constructor(tt, jt, bt, dt) {
        let {
          verticesPerUnit: qt = 1,
          twinUsage: Kt = GPUBufferUsage.VERTEX
        } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.device = tt, this.unitBytes = jt, this.usage = bt, this.label = dt, this.pages = [], this.oJ = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, sj.e)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), jt % 4 !== 0) throw new Error(`${dt}: ${jt}-byte units cannot keep every range four-byte aligned`);
        this.verticesPerUnit = qt, this.twinUsage = Kt, this.twinValueBytes = qt > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * qt
      }
      twinLight(tt, jt) {
        if (4 === this.twinValueBytes) return this.widened.length < jt && (this.widened = new Float32Array(Math.max(jt, 2 * this.widened.length))), this.widened.set(tt.subarray(0, jt)), {
          light: this.widened,
          count: jt
        };
        const bt = jt % this.verticesPerUnit;
        if (0 === bt) return {
          light: tt,
          count: jt
        };
        const dt = jt - bt + this.verticesPerUnit;
        return this.padded.length < dt && (this.padded = new Uint16Array(Math.max(dt, 2 * this.padded.length))), this.padded.set(tt.subarray(0, jt)), this.padded.fill(0, jt, dt), {
          light: this.padded,
          count: dt
        }
      }
      allocate(tt) {
        if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), tt > this.limit) return null;
        this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
        for (const qt of this.pages) {
          const jt = qt.Dn.allocate(tt);
          if (jt >= 0) return {
            page: qt,
            start: jt,
            length: tt
          }
        }
        const jt = this.pages[this.pages.length - 1];
        if (null !== jt && void 0 !== jt && jt.canGrow) {
          const bt = Math.min(this.ceiling, Math.max(2 * jt.EJ, jt.EJ + tt));
          if (bt - jt.EJ >= tt) return jt.grow(bt), {
            page: jt,
            start: jt.Dn.allocate(tt),
            length: tt
          }
        }
        jt && jt !== this.pages[0] && 0 === jt.Dn.used && jt.drop();
        const bt = Math.floor(1048576 / this.unitBytes),
          dt = new OD(this, Math.max(tt, Math.min(this.ceiling, bt)));
        return this.pages.push(dt), {
          page: dt,
          start: dt.Dn.allocate(tt),
          length: tt
        }
      }
      free(tt) {
        this.assertNotDrawing();
        const {
          page: jt
        } = tt;
        jt.Dn.free(tt.start, tt.length), 0 === jt.Dn.used && jt !== this.pages[0] && jt !== this.pages[this.pages.length - 1] && jt.drop()
      }
      retire() {
        for (const tt of this.pages) tt.retire()
      }
      remove(tt) {
        const jt = this.pages.indexOf(tt);
        jt >= 0 && this.pages.splice(jt, 1)
      }
      ranOutOfMemory(tt, jt) {
        this.warnOnce("outOfMemory", `out of GPU memory for a ${jt}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, tt), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, tt) / 2));
        const bt = performance.now();
        bt >= this.shortageUntil && (this.forgetFailedAt = bt + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = bt + 1e3)
      }
      allocatedBuffer(tt) {
        tt >= this.failed && (this.failed = 1 / 0);
        const jt = Math.min(2 * tt, Math.floor((tt + this.failed) / 2));
        this.ceiling = Math.min(this.limit, Math.max(this.ceiling, jt))
      }
      stats() {
        let tt = 0,
          jt = 0,
          bt = 0,
          dt = 0;
        for (const qt of this.pages) tt += qt.EJ, jt += qt.Dn.used, bt += qt.hasTwin ? qt.EJ * this.twinUnitBytes : 0, dt += qt.allocatedBytes;
        return {
          pages: this.pages.length,
          capacityBytes: tt * this.unitBytes,
          usedBytes: jt * this.unitBytes,
          twinBytes: bt,
          allocatedBytes: dt
        }
      }
      assertNotDrawing() {}
      pageLimit() {
        const {
          maxBufferSize: tt,
          maxStorageBufferBindingSize: jt
        } = this.device.limits;
        let bt = Math.floor(Math.min(67108864, tt) / this.unitBytes);
        return this.usage & GPUBufferUsage.STORAGE && (bt = Math.min(bt, Math.floor(jt / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (bt = Math.min(bt, Math.floor(jt / this.twinUnitBytes))), bt
      }
    }
    const MD = 16383;

    function HD(tt, jt, bt, dt, qt) {
      let Kt = 0;
      for (let Wt = bt; Wt < dt; Wt += MD) tt.drawIndexed(6 * Math.min(MD, dt - Wt), 1, 0, jt + 4 * Wt, qt), Kt++;
      return Kt
    }
    class cD {
      constructor(tt, jt) {
        this.recordsGroup = jt, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
        const bt = Lj.d.strideWithoutAtlas;
        this.vertexArena = new SD(tt, bt, GPUBufferUsage.VERTEX, `terrain-vertices-${bt}`), this.quadArena = new SD(tt, lD.c, GPUBufferUsage.STORAGE, "terrain-quads", {
          verticesPerUnit: 4,
          twinUsage: GPUBufferUsage.STORAGE
        });
        const dt = (0, kj.f)(new Uint16Array(98298), MD);
        this.quadPattern = tt.createBuffer({
          label: "terrain-quad-pattern",
          size: dt.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }), tt.queue.writeBuffer(this.quadPattern, 0, dt)
      }
      retire() {
        this.vertexArena.retire(), this.quadArena.retire()
      }
      set(tt, jt) {
        const bt = jt.packedVertices,
          dt = bt ? this.quadArena.allocate(tt.faceCount) : this.vertexArena.allocate(tt.vertexCount);
        if (!dt) return !1;
        tt.vertices = dt;
        const qt = bt ? new Uint8Array(bt.buffer, bt.byteOffset, bt.byteLength) : new Uint8Array(jt.vertices);
        return dt.page.write(dt, qt), !0
      }
      setLight(tt, jt) {
        const {
          vertices: bt
        } = tt;
        bt && 0 !== jt.length && bt.page.live && (jt.length < tt.vertexCount ? bt.page.arena.warnOnce("shortLight", `a part's ${jt.length} light values are fewer than its ${tt.vertexCount} vertices, so its light is left as it was`) : (bt.page.writeLight(bt, jt), tt.lit = !0))
      }
      lightFullSky(tt, jt) {
        this.fullSky.length < jt && (this.fullSky = new Uint16Array(Math.max(jt, 4096)).fill(ND.e));
        for (const bt of tt) {
          const tt = bt.vertices;
          tt.page.live && (tt.page.writeLight(tt, this.fullSky), bt.lit = !0)
        }
      }
      backed(tt) {
        const {
          vertices: jt
        } = tt;
        return !!jt && jt.page.holds(jt)
      }
      lost(tt) {
        const {
          vertices: jt
        } = tt;
        return !!jt && jt.page.lost(jt)
      }
      release(tt) {
        tt.vertices && tt.vertices.page.arena.free(tt.vertices), tt.vertices = null, tt.lit = !1
      }
      setDrawing(tt) {
        this.forgetBound()
      }
      draw(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jt.faceCount;
        const Kt = jt.vertices,
          Wt = Kt.page,
          Dt = bt ? Wt.twin : null;
        if (!Wt.holds(Kt) || bt && !Dt) return 0;
        const {
          verticesPerUnit: Qt
        } = Wt.arena;
        let Ct = Kt.start * Qt;
        this.boundPattern || (tt.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
        const Jt = dt + qt;
        if (Qt > 1) return Wt.buffer === this.boundRecords && Dt === this.boundRecordsLight || (tt.setBindGroup(1, this.recordsGroup(Wt.buffer, Dt)), this.boundRecords = Wt.buffer, this.boundRecordsLight = Dt), HD(tt, Ct, dt, Jt, jt.slot);
        Wt.buffer !== this.boundVertices && (tt.setVertexBuffer(0, Wt.buffer), this.boundVertices = Wt.buffer), Dt && Dt !== this.boundLight && (tt.setVertexBuffer(1, Dt), this.boundLight = Dt);
        const Vt = jt.faceCount;
        return Jt <= Vt ? HD(tt, Ct, dt, Jt, jt.slot) : HD(tt, Ct, dt, Vt, jt.slot) + HD(tt, Ct, Math.max(dt, Vt) - Vt, Jt - Vt, jt.slot)
      }
      get buffersAwaitingVerdict() {
        let tt = 0;
        for (const jt of this.arenas()) tt += jt.awaitingVerdict;
        return tt
      }* arenas() {
        yield this.vertexArena, yield this.quadArena
      }
      forgetBound() {
        this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
      }
    }
    class sD {
      constructor(tt, jt, bt, dt) {
        this.device = tt, this.splitBefore = jt, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = tt.createBuffer({
          label: "scene-depth-unproject",
          size: 8,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const qt = tt.createShaderModule({
          label: "scene-depth-copy",
          code: (Kt = bt._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Kt?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
        });
        var Kt;
        tt.createRenderPipelineAsync({
          label: "scene-depth-copy",
          layout: "auto",
          vertex: {
            module: qt,
            entryPoint: "copyVertex"
          },
          fragment: {
            module: qt,
            entryPoint: "copyFragment",
            targets: [{
              format: "r32float"
            }]
          }
        }).then((tt => {
          this.pipeline = tt, this.building = !1
        }), (tt => {
          this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", tt)
        })), bt._executeWithTransmission = () => this.execute(bt, dt)
      }
      get compiling() {
        return this.building
      }
      setWanted(tt) {
        this.wanted = tt
      }
      setPlanes(tt, jt) {
        tt === this.near && jt === this.far || (this.near = tt, this.far = jt, this.unproject[0] = tt / (jt - tt), this.unproject[1] = jt * tt / (jt - tt), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
      }
      get view() {
        var tt, jt;
        return null !== (tt = null === (jt = this.copy) || void 0 === jt ? void 0 : jt.view) && void 0 !== tt ? tt : null
      }
      execute(tt, jt) {
        var bt;
        null === (bt = this.retired) || void 0 === bt || bt.destroy(), this.retired = null;
        const dt = Bj(jt),
          qt = tt._transparentBindings,
          Kt = this.wanted && this.pipeline ? this.splitIndex(qt) : -1,
          Wt = tt._colorAttachment,
          Dt = Wt.resolveTarget;
        Kt >= 0 && (Wt.resolveTarget = void 0, KD(tt, !0));
        let Qt = dt.beginRenderPass(tt._renderPassDescriptor);
        Qt.setBindGroup(0, tt._sceneBG);
        let Ct = this.drawList(Qt, jt, tt._opaqueBindings, 0, tt._opaqueBindings.length);
        if (Ct += this.drawList(Qt, jt, tt._directBindings, 0, tt._directBindings.length), Ct += this.drawList(Qt, jt, qt, 0, Kt >= 0 ? Kt : qt.length), Qt.end(), Kt < 0) return Ct;
        KD(tt);
        const Jt = tt._renderPassDescriptor.depthStencilAttachment,
          {
            depthLoadOp: Vt,
            stencilLoadOp: pt
          } = Jt,
          It = Wt.loadOp;
        Wt.resolveTarget = Dt;
        try {
          this.copyDepth(dt, tt), Wt.loadOp = "load", Jt.depthLoadOp = "load", pt && (Jt.stencilLoadOp = "load"), Qt = dt.beginRenderPass(tt._renderPassDescriptor), Qt.setBindGroup(0, tt._sceneBG), Ct += this.drawList(Qt, jt, qt, Kt, qt.length), Qt.end()
        } finally {
          Wt.loadOp = It, Jt.depthLoadOp = Vt, Jt.stencilLoadOp = pt
        }
        return Ct
      }
      splitIndex(tt) {
        for (let jt = 0; jt < tt.length; jt++)
          if (tt[jt].renderable === this.splitBefore) return jt;
        return -1
      }
      drawList(tt, jt, bt, dt, qt) {
        let Kt = null,
          Wt = 0;
        for (let Dt = dt; Dt < qt; Dt++) {
          const dt = bt[Dt],
            qt = dt.renderable.mesh;
          qt && !1 === qt.visible || (dt.pipeline !== Kt && (tt.setPipeline(dt.pipeline), Kt = dt.pipeline), Wt += dt.draw(tt, jt))
        }
        return Wt
      }
      copyDepth(tt, jt) {
        var bt, dt;
        const qt = (null !== (bt = jt._config.depth) && void 0 !== bt ? bt : jt._config.rt)._depthTexture,
          Kt = (null === (dt = this.copy) || void 0 === dt ? void 0 : dt.source) === qt ? this.copy : this.remakeCopy(qt),
          Wt = tt.beginRenderPass(Kt.pass);
        Wt.setPipeline(this.pipeline), Wt.setBindGroup(0, Kt.bindGroup), Wt.draw(3), Wt.end()
      }
      remakeCopy(tt) {
        var jt, bt;
        this.retired = null !== (jt = null === (bt = this.copy) || void 0 === bt ? void 0 : bt.texture) && void 0 !== jt ? jt : null;
        const dt = this.device.createTexture({
            label: "scene-depth",
            size: [tt.width, tt.height],
            format: "r32float",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          qt = dt.createView(),
          Kt = this.device.createBindGroup({
            label: "scene-depth-copy",
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: tt.createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.unprojectBuffer
              }
            }]
          }),
          Wt = {
            label: "scene-depth-copy",
            colorAttachments: [{
              view: qt,
              loadOp: "clear",
              storeOp: "store",
              clearValue: [0, 0, 0, 0]
            }]
          };
        return this.copy = {
          source: tt,
          texture: dt,
          view: qt,
          bindGroup: Kt,
          pass: Wt
        }, this.copy
      }
    }
    const mD = "rgba8unorm";

    function eD(tt) {
      return tt ? 15 : 1
    }
    class UD {
      constructor(tt, jt, bt, dt) {
        this.device = tt, this.terrain = dt, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = jt._targetSignature._sampleCount > 1, this.cameraBuffer = tt.createBuffer({
          label: "sun-shadow-mask-camera",
          size: 64,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.layout = tt.createBindGroupLayout({
          label: "sun-shadow-mask",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.FRAGMENT,
            texture: {
              sampleType: "unfilterable-float"
            }
          }, {
            binding: 1,
            visibility: GPUShaderStage.FRAGMENT,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: 2,
            visibility: GPUShaderStage.FRAGMENT,
            texture: {
              sampleType: "float"
            }
          }]
        });
        const qt = tt.createBindGroupLayout({
          label: "sun-shadow-mask-empty",
          entries: []
        });
        this.empty = tt.createBindGroup({
          label: "sun-shadow-mask-empty",
          layout: qt,
          entries: []
        });
        const Kt = tt.createShaderModule({
          label: "sun-shadow-mask",
          code: (Wt = this.edge, `${(0,fj.y)()}${Qd({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Wt?fb:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${eD(Wt)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Wt?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
        });
        var Wt;
        tt.createRenderPipelineAsync({
          label: "sun-shadow-mask",
          layout: tt.createPipelineLayout({
            bindGroupLayouts: [this.layout, qt, qt, FK(tt, {
              depth: !1,
              sunShadow: !0
            })]
          }),
          vertex: {
            module: Kt,
            entryPoint: "maskVertex"
          },
          fragment: {
            module: Kt,
            entryPoint: "maskFragment",
            targets: [{
              format: this.maskFormat
            }]
          }
        }).then((tt => {
          this.pipeline = tt, this.building = !1
        }), (tt => {
          this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", tt)
        }));
        const Dt = jt._executeWithTransmission;
        jt._executeWithTransmission = tt => this.execute(jt, bt, (() => Dt ? Dt(tt) : function(tt, jt) {
          const bt = Bj(jt).beginRenderPass(tt._renderPassDescriptor);
          bt.setBindGroup(0, tt._sceneBG);
          let dt = GD(bt, jt, tt._opaqueBindings);
          return dt += GD(bt, jt, tt._directBindings), dt += GD(bt, jt, tt._transparentBindings), bt.end(), dt
        }(jt, bt)))
      }
      get compiling() {
        return this.building
      }
      get view() {
        var tt, jt;
        return null !== (tt = null === (jt = this.targets) || void 0 === jt ? void 0 : jt.maskView) && void 0 !== tt ? tt : null
      }
      get maskFormat() {
        return this.edge ? "rg32float" : "r8unorm"
      }
      prepare(tt) {
        ! function(tt, jt) {
          const bt = tt.worldMatrix,
            dt = tt.projectionMatrix,
            qt = 1 / dt[0],
            Kt = 1 / dt[5],
            Wt = tt.far * tt.near / (tt.far - tt.near);
          jt[0] = tt.eye[0], jt[1] = tt.eye[1], jt[2] = tt.eye[2], jt[3] = 2 ** -23 / Wt, jt[4] = bt[0] * qt, jt[5] = bt[1] * qt, jt[6] = bt[2] * qt, jt[7] = Wt, jt[8] = bt[4] * Kt, jt[9] = bt[5] * Kt, jt[10] = bt[6] * Kt, jt[11] = tt.near / (tt.far - tt.near), jt[12] = bt[8], jt[13] = bt[9], jt[14] = bt[10], jt[15] = 0
        }(tt, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
      }
      execute(tt, jt, bt) {
        if (this.retire(), !this.terrain.readsMask) return bt();
        const dt = this.targetsFor(tt),
          qt = Bj(jt),
          Kt = tt._renderPassDescriptor.depthStencilAttachment;
        this.edge || (dt.prepass.depthStencilAttachment.view = Kt.view);
        const Wt = this.terrain.drawPrepass(qt, dt.prepass, tt._sceneBG);
        if (0 === Wt) return bt();
        if (this.trace(qt, dt), this.edge) return Wt + 1 + bt();
        const {
          depthLoadOp: Dt,
          stencilLoadOp: Qt
        } = Kt;
        Kt.depthLoadOp = "load", Qt && (Kt.stencilLoadOp = "load");
        try {
          return Wt + 1 + bt()
        } finally {
          Kt.depthLoadOp = Dt, Kt.stencilLoadOp = Qt
        }
      }
      trace(tt, jt) {
        const bt = this.terrain.sunShadowGroup(),
          dt = tt.beginRenderPass(jt.trace);
        this.pipeline && bt && (dt.setPipeline(this.pipeline), dt.setBindGroup(0, jt.bindGroup), dt.setBindGroup(1, this.empty), dt.setBindGroup(2, this.empty), dt.setBindGroup(3, bt), dt.draw(3)), dt.end()
      }
      retire() {
        const tt = this.retired;
        var jt;
        tt && (tt.mask.destroy(), tt.normals.destroy(), null === (jt = tt.depth) || void 0 === jt || jt.destroy(), this.retired = null)
      }
      targetsFor(tt) {
        var jt, bt;
        const dt = (null !== (jt = tt._config.depth) && void 0 !== jt ? jt : tt._config.rt)._depthTexture;
        return (null === (bt = this.targets) || void 0 === bt ? void 0 : bt.source) === dt ? this.targets : this.remake(tt, dt)
      }
      remake(tt, jt) {
        var bt;
        this.retired = this.targets;
        const dt = [jt.width, jt.height],
          qt = this.device.createTexture({
            label: "sun-shadow-mask",
            size: dt,
            format: this.maskFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          Kt = this.device.createTexture({
            label: "sun-shadow-prepass-normals",
            size: dt,
            format: mD,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          Wt = null !== (bt = tt._targetSignature._depthStencilFormat) && void 0 !== bt ? bt : jt.format,
          Dt = this.edge ? this.device.createTexture({
            label: "sun-shadow-prepass-depth",
            size: dt,
            format: Wt,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }) : null,
          Qt = tt._renderPassDescriptor.depthStencilAttachment,
          Ct = Wt.includes("stencil"),
          Jt = {
            label: "sun-shadow-prepass",
            colorAttachments: [{
              view: Kt.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [.5, 1, .5, 0]
            }],
            depthStencilAttachment: {
              view: Dt ? Dt.createView() : Qt.view,
              depthClearValue: Qt.depthClearValue,
              depthLoadOp: "clear",
              depthStoreOp: "store",
              ...Ct ? {
                stencilClearValue: Qt.stencilClearValue,
                stencilLoadOp: "clear",
                stencilStoreOp: "store"
              } : {}
            }
          },
          Vt = this.device.createBindGroup({
            label: "sun-shadow-mask",
            layout: this.layout,
            entries: [{
              binding: 0,
              resource: (null !== Dt && void 0 !== Dt ? Dt : jt).createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.cameraBuffer
              }
            }, {
              binding: 2,
              resource: Kt.createView()
            }]
          }),
          pt = {
            label: "sun-shadow-mask",
            colorAttachments: [{
              view: qt.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [eD(this.edge), 0, 0, 0]
            }]
          };
        return this.targets = {
          source: jt,
          mask: qt,
          maskView: qt.createView(),
          normals: Kt,
          depth: Dt,
          bindGroup: Vt,
          prepass: Jt,
          trace: pt
        }, this.targets
      }
    }

    function GD(tt, jt, bt) {
      let dt = null,
        qt = 0;
      for (const Kt of bt) {
        const bt = Kt.renderable.mesh;
        bt && !1 === bt.visible || (Kt.pipeline !== dt && (tt.setPipeline(Kt.pipeline), dt = Kt.pipeline), qt += Kt.draw(tt, jt))
      }
      return qt
    }
    const xD = 6e4,
      hD = {
        status: "ok"
      },
      ZD = {
        status: "skipped"
      };
    async function PD(tt, jt) {
      const {
        isCancelled: bt
      } = tt;
      if (bt()) return {
        status: "Gt"
      };
      const {
        target: dt
      } = jt;
      if (!dt) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
        status: "skipped"
      };
      const qt = [],
        Kt = Promise.all(Array.from(new Set(tt.materials), (async bt => {
          qt.push(await async function(tt, jt, bt, dt) {
            const qt = {
              lighting: tt.lighting,
              dirLightCount: Math.min(tt.dirLightCount, 4),
              JI: tt.runtime
            };
            try {
              const Kt = jt.material(dt);
              return Kt && ed(jt.programKey(Kt, !1, qt)) ? (await Kt.ready, tt.isCancelled() ? hD : Kt.bindGroupLayout ? await async function(tt, jt, bt, dt) {
                const {
                  device: qt
                } = tt;
                let Kt, Wt;
                qt.pushErrorScope("validation");
                try {
                  Kt = tt.pipelineBuild(jt, bt, dt)
                } finally {
                  Wt = qt.popErrorScope().catch((() => null))
                }
                const [Dt, Qt] = await Promise.all([Wt, Kt.built.then((() => null), (tt => null !== tt && void 0 !== tt ? tt : new Error("pipeline failed")))]);
                if (!Dt && !Qt) return hD;
                const Ct = await uD(Kt.module),
                  Jt = Ct.length > 0 ? Ct.map((tt => `${Kt.name} ${tt.lineNum}:${tt.linePos}: ${tt.message}`)).join("\n") : `${Kt.name}: ${gD(null!==Qt&&void 0!==Qt?Qt:Dt)}`;
                return {
                  status: "failed",
                  material: jt.model.name,
                  message: Jt
                }
              }(jt, Kt, jt.programKey(Kt, "none" !== Kt.texture, qt), bt): (console.warn(`Shader pack: skipped the compile check for "${dt.name}", whose textures failed to load`), ZD)) : hD
            } catch (Kt) {
              return {
                status: "failed",
                material: dt.name,
                message: gD(Kt)
              }
            }
          }(tt, jt, dt, bt))
        }))),
        Wt = function(tt, jt) {
          let bt, dt, qt = !1;
          const Kt = new Promise((Kt => {
            var Wt;
            bt = setTimeout((() => {
              Kt("timeout")
            }), null !== (Wt = jt.timeoutMs) && void 0 !== Wt ? Wt : xD), dt = setInterval((() => {
              jt.isCancelled() && Kt("Gt")
            }), 50), tt.lost.then((() => {
              qt = !0, Kt("lost")
            }))
          }));
          return {
            signal: Kt,
            lost: () => qt,
            dispose: () => {
              clearTimeout(bt), clearInterval(dt)
            }
          }
        }(jt.device, tt);
      let Dt;
      try {
        Dt = await Promise.race([Kt.then((() => "done")), Wt.signal])
      } finally {
        Wt.dispose()
      }
      if ("Gt" === Dt || bt()) return {
        status: "Gt"
      };
      const Qt = qt.find((tt => "failed" === tt.status));
      return Qt && "lost" !== Dt && !Wt.lost() && await new Promise((tt => {
        setTimeout(tt, 0)
      })), "lost" === Dt || Wt.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
        status: "skipped"
      }) : Qt ? {
        status: "failed",
        failure: {
          material: Qt.material,
          message: Qt.message
        }
      } : "timeout" === Dt ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(Ct=tt.timeoutMs)&&void 0!==Ct?Ct:xD)/1e3} s`), {
        status: "skipped"
      }) : qt.some((tt => "skipped" === tt.status)) ? {
        status: "skipped"
      } : {
        status: "ok"
      };
      var Ct
    }
    async function uD(tt) {
      if (!tt) return [];
      try {
        return (await tt.getCompilationInfo()).messages.filter((tt => "error" === tt.type))
      } catch {
        return []
      }
    }

    function gD(tt) {
      var jt;
      return null !== (jt = null === tt || void 0 === tt ? void 0 : tt.message) && void 0 !== jt ? jt : String(tt)
    }

    function XD(tt, jt, bt, dt, qt) {
      ed(jt) ? uD(dt).then((jt => {
        const [dt] = jt;
        Jj(tt, "terrain", bt, qt, dt ? `${dt.lineNum}:${dt.linePos} error: ${dt.message}` : null)
      })) : Jj(tt, "terrain", bt, qt)
    }
    var ED = bt(38917),
      FD = bt(38925),
      yD = bt(38938),
      LD = bt(3985);

    function kD(tt, jt, bt, dt, qt) {
      const Kt = Math.hypot(bt[0], bt[1], bt[2]);
      if (!(Kt > 0)) return;
      const Wt = [bt[0] / Kt, bt[1] / Kt, bt[2] / Kt],
        Dt = [Math.floor(jt[0]), Math.floor(jt[1]), Math.floor(jt[2])],
        Qt = [0, 0, 0],
        Ct = [1 / 0, 1 / 0, 1 / 0],
        Jt = [1 / 0, 1 / 0, 1 / 0];
      for (let It = 0; It < 3; It++) Wt[It] > 0 ? (Qt[It] = 1, Ct[It] = (Dt[It] + 1 - jt[It]) / Wt[It], Jt[It] = 1 / Wt[It]) : Wt[It] < 0 && (Qt[It] = -1, Ct[It] = (Dt[It] - jt[It]) / Wt[It], Jt[It] = -1 / Wt[It]);
      const {
        VJ: Vt
      } = tt;
      let pt = tt.Y1(Dt[0], Dt[1], Dt[2]);
      for (;;) {
        const jt = Ct[0] < Ct[1] ? Ct[0] < Ct[2] ? 0 : 2 : Ct[1] < Ct[2] ? 1 : 2;
        if (Ct[jt] > dt) return;
        const bt = Qt[jt] > 0 ? Dt[jt] + 1 : Dt[jt];
        Dt[jt] += Qt[jt], Ct[jt] += Jt[jt];
        const Kt = tt.Y1(Dt[0], Dt[1], Dt[2]),
          Wt = Kt !== pt && !(tt.opaque[pt] && tt.opaque[Kt]);
        if (Wt) {
          const dt = [Dt[0], Dt[1], Dt[2]];
          dt[jt] = bt;
          const Kt = Math.floor(dt[0] / Vt),
            Wt = Math.floor(dt[1] / Vt),
            Qt = Math.floor(dt[2] / Vt);
          !tt.isDrawn(Kt, Wt, Qt) && tt.hasParts(Kt, Wt, Qt) && qt.add(`${Kt},${Wt},${Qt}`)
        }
        if (Wt && tt.occluders[Kt]) return;
        pt = Kt
      }
    }

    function fD(tt, jt) {
      return tt.group - jt.group || tt.nearest - jt.nearest
    }
    class wD {
      constructor(tt, jt) {
        this.device = tt, this.jB = jt, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
      }
      createBuffer() {
        return this.device.createBuffer({
          label: "terrain-chunk-slots",
          size: this.data.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      allocate() {
        var tt;
        const jt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.next++;
        if (8 * jt >= this.data.length) {
          const tt = new Float32Array(2 * this.data.length);
          tt.set(this.data), this.data = tt, this.words = new Uint32Array(tt.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.jB()
        }
        return jt
      }
      release(tt) {
        this.free.push(tt)
      }
      set(tt, jt, bt, dt, qt) {
        const Kt = 8 * tt + Ed;
        this.data[Kt] = jt, this.data[Kt + 1] = bt, this.data[Kt + 2] = dt, this.setVisibility(tt, qt)
      }
      setVisibility(tt, jt) {
        this.data[8 * tt + Fd] = jt, this.markDirty(tt, tt)
      }
      setFaces(tt, jt, bt) {
        const dt = 8 * tt;
        this.words[dt + yd] = jt, this.words[dt + Ld] = bt, this.markDirty(tt, tt)
      }
      markDirty(tt, jt) {
        this.dirtyMin = Math.min(this.dirtyMin, tt), this.dirtyMax = Math.max(this.dirtyMax, jt)
      }
      flush() {
        if (this.dirtyMax < this.dirtyMin) return;
        this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
      }
    }
    const AD = Xd,
      ta = !0;
    const ja = {
        arrayStride: 4,
        stepMode: "vertex",
        attributes: [{
          shaderLocation: AD.packedLight,
          offset: 0,
          format: "float32"
        }]
      },
      ba = {
        srcFactor: "src-alpha",
        dstFactor: "one-minus-src-alpha",
        operation: "add"
      };
    class da {
      constructor(tt) {
        this.device = tt, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(Gd), this.dirLightUniforms = this.frameUniforms.subarray(Ud.dirLights, Ud.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, sj.e)(), this.faceGroups = !0, this.visibilityGraph = ta, this.visCull = ta, this.visCheck = !1, this.visCullMinDistance = yD.e, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Da, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.JI = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new cD(tt, ((tt, jt) => this.recordsGroup(tt, jt))), this.slots = new wD(tt, (() => {
          this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
        })), this.sceneLayout = Yj(tt), this.frameLayout = tt.createBindGroupLayout({
          label: "terrain-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: 1,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: 2,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: 3,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }), this.frameBuffer = tt.createBuffer({
          label: "terrain-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = tt.createSampler({
          label: "terrain",
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        }), this.opaqueRenderable = {
          order: 100,
          isTransparent: !1,
          _direct: !0,
          bind: (tt, jt) => this.createBinding(this.opaqueRenderable, jt, !1)
        }, this.transparentRenderable = {
          order: 200,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (tt, jt) => this.createBinding(this.transparentRenderable, jt, !0)
        }
      }
      retire() {
        this.geometry.retire()
      }
      installSceneDepth(tt, jt) {
        this.sceneDepth = new sD(this.device, this.transparentRenderable, tt, jt)
      }
      createFrameBindGroup() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.device.createBindGroup({
          label: "terrain-frame",
          layout: this.frameLayout,
          entries: [{
            binding: 0,
            resource: {
              buffer: this.frameBuffer
            }
          }, {
            binding: 1,
            resource: {
              buffer: this.slots.buffer
            }
          }, {
            binding: 2,
            resource: {
              buffer: null !== tt && void 0 !== tt ? tt : this.slots.buffer
            }
          }, {
            binding: 3,
            resource: {
              buffer: null !== jt && void 0 !== jt ? jt : this.slots.buffer
            }
          }]
        })
      }
      recordsGroup(tt, jt) {
        const bt = null !== jt && void 0 !== jt ? jt : tt;
        let dt = this.recordsGroups.get(bt);
        return dt || (dt = this.createFrameBindGroup(tt, jt), this.recordsGroups.set(bt, dt)), dt
      }
      setChunkMesh(tt, jt, bt) {
        var dt;
        let qt = this.chunks.get(tt);
        qt ? this.geometry.release(qt) : (qt = {
          mesh: tt,
          slot: this.slots.allocate(),
          origin: [bt[0], bt[1], bt[2]],
          material: null,
          vertices: null,
          lit: !1,
          faceCount: 0,
          vertexCount: 0,
          packed: !1,
          lostRemeshes: 0,
          lostRetryAt: 0,
          visibility: tt.visibility,
          distance: 0,
          faceGroups: null,
          planePX: 0,
          planeNX: 0,
          planePY: 0,
          planeNY: 0,
          planePZ: 0,
          planeNZ: 0,
          faceMask: -1,
          faceEpoch: -1,
          rangeCount: 1,
          first0: 0,
          count0: 0,
          first1: 0,
          count1: 0,
          ci: NaN,
          cj: NaN,
          ck: NaN,
          key: NaN
        }, this.chunks.set(tt, qt), this.writeSlot(qt)), qt.material = tt.material ? this.materialFor(tt.material) : null, qt.packed = !!jt.packedVertices, qt.vertexCount = (0, lD.e)(jt), qt.faceCount = qt.vertexCount / 4;
        const Kt = null !== (dt = jt.faceGroups) && void 0 !== dt ? dt : null;
        if (qt.faceGroups = Kt, Kt) {
          const tt = ED.j;
          qt.planePX = Kt[tt], qt.planeNX = Kt[tt + 1], qt.planePY = Kt[tt + 2], qt.planeNY = Kt[tt + 3], qt.planePZ = Kt[tt + 4], qt.planeNZ = Kt[tt + 5]
        }
        this.drawWhole(qt), 0 !== qt.faceCount && (this.geometry.set(qt, jt) ? (qt.packed && this.slots.setFaces(qt.slot, qt.vertices.start + qt.faceCount, qt.faceCount), jt.II && this.setChunkMeshLight(tt, jt.II)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${qt.vertexCount} vertices is more than a buffer may hold, and is left out.`))
      }
      setChunkMeshLight(tt, jt) {
        const bt = this.chunks.get(tt);
        bt && this.geometry.setLight(bt, jt)
      }
      drawStats() {
        let tt = this.transparent.length;
        for (const jt of this.opaqueBatches) tt += jt.meshes.length;
        return {
          drawn: tt,
          loaded: this.chunks.size,
          triangles: this.submittedTriangles,
          visCulled: this.visCulledParts,
          visCulledTriangles: this.visCulledTriangles,
          visViolations: this.visViolations,
          visSweeps: this.visSweeps,
          visPassable: this.visPassable.size
        }
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      get buffersAwaitingVerdict() {
        return this.geometry.buffersAwaitingVerdict
      }
      removeChunkMesh(tt) {
        const jt = this.chunks.get(tt);
        jt && (this.geometry.release(jt), this.slots.release(jt.slot), this.chunks.delete(tt))
      }
      remeshLost(tt, jt) {
        this.geometry.release(jt), jt.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** jt.lostRemeshes++);
        const bt = tt.OJ,
          [dt, qt, Kt] = bt.sqt(jt.origin[0], jt.origin[1], jt.origin[2]),
          Wt = bt.nT.oT(dt, qt, Kt);
        Wt && (Wt.IT = !0, Wt.iT = !0, bt.TT(Wt, !1))
      }
      chooseFaceRanges(tt, jt, bt) {
        const dt = this.faceRanges;
        tt.faceMask = bt, tt.rangeCount = (0, FD.n)(jt, bt, dt), tt.first0 = dt[0], tt.count0 = dt[1], tt.first1 = dt[2], tt.count1 = dt[3]
      }
      drawWhole(tt) {
        tt.faceMask = -1, tt.faceEpoch = -1, tt.rangeCount = 1, tt.first0 = 0, tt.count0 = tt.faceCount
      }
      writeSlot(tt) {
        const [jt, bt, dt] = this.originOffset;
        this.slots.set(tt.slot, tt.origin[0] - jt, tt.origin[1] - bt, tt.origin[2] - dt, tt.visibility)
      }
      materialFor(tt) {
        const jt = this.materials.get(tt);
        if (jt) return jt;
        const bt = YD(tt);
        if (!bt) return this.warnOnce(`material:${tt.name}`, `Lite terrain cannot draw material "${tt.name}"; its chunks are skipped.`), null;
        const {
          model: dt,
          atlas: qt,
          texture: Kt,
          animated: Wt,
          uniformData: Dt
        } = bt, Qt = {
          id: this.materials.size,
          model: dt,
          texture: Kt,
          animated: Wt,
          uniformData: Dt,
          uniformBuffer: this.device.createBuffer({
            label: `terrain-material-${tt.name}`,
            size: Dt.byteLength,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          liquid: bt.liquid,
          customRenderMat: bt.customRenderMat,
          atlasCount: 0,
          qtt: 0,
          atlasLayers: 0,
          bindGroup: null,
          bindGroupLayout: null,
          ready: Promise.resolve(),
          pipelineIds: [null, null, null, null]
        };
        return this.materials.set(tt, Qt), this.device.queue.writeBuffer(Qt.uniformBuffer, 0, Dt), Qt.ready = this.createMaterialBindGroup(Qt, qt).catch((jt => {
          console.error(`Lite terrain failed to load the textures of material "${tt.name}"`, jt)
        })), Qt
      }
      materialLayout(tt) {
        const jt = function(tt) {
            const jt = ["uniforms"];
            if ("atlas" === tt.texture) {
              tt.animated && jt.push("animData"), jt.push("sampler");
              for (let bt = 0; bt < tt.atlasCount; bt++) jt.push("textureArray")
            } else "single" === tt.texture && jt.push("sampler", "texture");
            return jt
          }(tt),
          bt = jt.join(",");
        let dt = this.materialLayouts.get(bt);
        if (!dt) {
          const tt = GPUShaderStage.FRAGMENT;
          dt = this.device.createBindGroupLayout({
            label: `terrain-material-${bt}`,
            entries: jt.map(((jt, bt) => {
              switch (jt) {
                case "uniforms":
                  return {
                    binding: bt, visibility: GPUShaderStage.VERTEX | tt, buffer: {
                      type: "uniform"
                    }
                  };
                case "animData":
                  return {
                    binding: bt, visibility: GPUShaderStage.VERTEX | tt, buffer: {
                      type: "read-only-storage"
                    }
                  };
                case "sampler":
                  return {
                    binding: bt, visibility: tt, sampler: {
                      type: "filtering"
                    }
                  };
                case "texture":
                  return {
                    binding: bt, visibility: tt, texture: {
                      sampleType: "float",
                      viewDimension: "2d"
                    }
                  };
                case "textureArray":
                  return {
                    binding: bt, visibility: tt, texture: {
                      sampleType: "float",
                      viewDimension: "2d-array"
                    }
                  }
              }
            }))
          }), this.materialLayouts.set(bt, dt)
        }
        return dt
      }
      async createMaterialBindGroup(tt, jt) {
        const bt = [{
          buffer: tt.uniformBuffer
        }];
        if (jt) {
          const dt = await bj(this.device, jt.sources);
          tt.atlasCount = dt.length, tt.qtt = dt[0].layerWidth, tt.atlasLayers = dt[0].layers, jt.animDataPerTex && bt.push({
            buffer: Lt(this.device, Float32Array.from(jt.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
          }), bt.push(this.sampler);
          for (const tt of dt) bt.push(tt.texture.createView({
            dimension: "2d-array"
          }))
        } else if ("single" === tt.texture) {
          const {
            url: jt
          } = tt.model.diffuseTexture.source, {
            pixels: dt,
            width: qt,
            height: Kt
          } = await jj(jt);
          bt.push(this.sampler), bt.push(ft(this.device, dt, qt, Kt, 1, `terrain-${jt}`).createView({
            dimension: "2d"
          }))
        }
        const dt = this.materialLayout(this.programKey(tt, !1));
        tt.bindGroupLayout = dt, tt.bindGroup = this.device.createBindGroup({
          label: `terrain-material-${tt.model.name}`,
          layout: dt,
          entries: bt.map(((tt, jt) => ({
            binding: jt,
            resource: tt
          })))
        })
      }
      programKey(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const dt = bt ? bt.lighting : this.lighting,
          qt = bt ? bt.JI : this.JI,
          Kt = {
            texture: tt.texture,
            atlasCount: tt.atlasCount,
            qtt: tt.qtt,
            atlasLayers: tt.atlasLayers,
            animated: tt.animated,
            alphaTest: tt.model.transparencyMode === vt.q.alphaTest,
            lighting: dt,
            dirLightCount: bt ? bt.dirLightCount : this.dirLightCount,
            packed: jt
          };
        if (!qt) return Kt;
        const Wt = this.shaderPackFields(tt, qt),
          Dt = "atlas" === tt.texture && tt.model.transparencyMode === vt.q.opaque && Hd(Wt.packVariant);
        return {
          ...Kt,
          ...Wt,
          alphaTest: Kt.alphaTest || Dt
        }
      }
      shaderPackFields(tt, jt) {
        const bt = this.packVariant(tt, jt);
        return void 0 === bt ? Sd : {
          packVariant: bt,
          liquid: tt.liquid
        }
      }
      packVariant(tt, jt) {
        return tt.customRenderMat ? void 0 : function(tt, jt) {
          const bt = tt ? tt.defineFor(jt ? "liquid" : "terrain") : 0;
          return 0 === bt ? void 0 : bt
        }(jt, tt.liquid)
      }
      isBlended(tt) {
        return tt.model.transparencyMode === vt.q.alphaBlend
      }
      shaderModule(tt, jt) {
        let bt = this.modules.get(tt);
        return bt || (bt = this.device.createShaderModule({
          label: jt,
          code: tt
        }), this.modules.set(tt, bt)), bt
      }
      pipelineFor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!tt.bindGroupLayout) return null;
        if (!dt) return this.pipelineOf(tt, jt, bt);
        const qt = this.pipelineIdNow(tt, jt, !0, bt),
          Kt = this.pipelines.get(qt);
        if (Kt) return Kt;
        const Wt = this.pipelineOf(tt, jt, bt);
        return Wt && void 0 === Kt && this.startPipeline(qt, tt, {
          ...this.programKey(tt, jt),
          resting: dt
        }, bt), Wt
      }
      pipelineOf(tt, jt, bt) {
        const dt = this.pipelineIdNow(tt, jt, !1, bt),
          qt = this.pipelines.get(dt);
        return void 0 !== qt ? qt : (this.startPipeline(dt, tt, this.programKey(tt, jt), bt), null)
      }
      pipelineIdNow(tt, jt, bt, dt) {
        const {
          lighting: qt,
          dirLightCount: Kt
        } = this, {
          transparencyMode: Wt,
          backFaceCulling: Dt
        } = tt.model, Qt = this.packVariant(tt, this.JI), Ct = (jt ? 2 : 0) + (bt ? 1 : 0), Jt = tt.pipelineIds[Ct];
        if (null !== Jt && Jt.lighting === qt && Jt.dirLightCount === Kt && Jt.packVariant === Qt && Jt.transparencyMode === Wt && Jt.cull === Dt && Jt.atlasCount === tt.atlasCount && Jt.qtt === tt.qtt && Jt.atlasLayers === tt.atlasLayers && Jt.colorFormat === dt._colorFormat && Jt.depthStencilFormat === dt._depthStencilFormat && Jt.sampleCount === dt._sampleCount) return Jt.id;
        const Vt = this.programKey(tt, jt),
          pt = this.pipelineId(tt, bt ? {
            ...Vt,
            resting: bt
          } : Vt, dt);
        return tt.pipelineIds[Ct] = {
          id: pt,
          lighting: qt,
          dirLightCount: Kt,
          packVariant: Qt,
          transparencyMode: Wt,
          cull: Dt,
          atlasCount: tt.atlasCount,
          qtt: tt.qtt,
          atlasLayers: tt.atlasLayers,
          colorFormat: dt._colorFormat,
          depthStencilFormat: dt._depthStencilFormat,
          sampleCount: dt._sampleCount
        }, pt
      }
      pipelineId(tt, jt, bt) {
        return qa(jt, this.isBlended(tt), tt.model.backFaceCulling, bt)
      }
      pipelineBuild(tt, jt, bt) {
        var dt;
        const qt = this.pipelineId(tt, jt, bt);
        return null !== (dt = this.builds.get(qt)) && void 0 !== dt ? dt : this.startPipeline(qt, tt, jt, bt)
      }
      startPipeline(tt, jt, bt, dt) {
        var qt;
        this.pipelines.set(tt, null);
        const Kt = jq(bt),
          Wt = this.isBlended(jt),
          Dt = this.shadowMask && dt._depthStencilFormat ? function(tt, jt, bt, dt) {
            if (void 0 === tt.packVariant || tt.liquid || jt) return "none";
            const qt = (0, wj.f)(tt.packVariant);
            return null === qt || void 0 === qt || !qt.sunShadow || !Wd(qt, bt) || qt.discards || tt.alphaTest && Hd(tt.packVariant) ? "none" : dt ? "edge" : "plain"
          }(bt, Wt, !!this.sunShadow, dt._sampleCount > 1) : "none";
        let Qt;
        try {
          Qt = bq(bt, !!this.sunShadow, Dt)
        } catch (ot) {
          if (!ed(bt)) throw ot;
          return this.failedPackBuild(tt, bt, Kt, ot)
        }
        const Ct = this.shaderModule(Qt, Kt),
          Jt = [];
        bt.packed || (Jt.push(function(tt, jt) {
          const bt = [{
            shaderLocation: AD.position,
            offset: Lj.d.Wq,
            format: "float32x3"
          }, {
            shaderLocation: AD.normal,
            offset: Lj.d.normalOffset,
            format: "snorm8x4"
          }, {
            shaderLocation: AD.color,
            offset: Lj.d.colorOffset,
            format: "unorm8x4"
          }];
          return tt && bt.push({
            shaderLocation: AD.uv,
            offset: Lj.d.uvOffset,
            format: "float32x2"
          }), jt && bt.push({
            shaderLocation: AD.blockFlagWords,
            offset: Lj.d.normalOffset,
            format: "uint32x2"
          }), {
            arrayStride: Lj.d.strideWithoutAtlas,
            stepMode: "vertex",
            attributes: bt
          }
        }("none" !== bt.texture, ed(bt))), bt.lighting && Jt.push(ja));
        const Vt = jt.model.backFaceCulling,
          pt = {
            label: Kt,
            layout: this.device.createPipelineLayout({
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, jt.bindGroupLayout, ...kK(this.device, bt, !!this.sunShadow, "none" !== Dt)]
            }),
            vertex: {
              module: Ct,
              entryPoint: "mainVertex",
              buffers: Jt
            },
            fragment: ij({
              module: Ct,
              entryPoint: "mainFragment"
            }, dt, Wt ? ba : null),
            depthStencil: dt._depthStencilFormat ? {
              format: dt._depthStencilFormat,
              depthCompare: null !== (qt = dt._depthCompare) && void 0 !== qt ? qt : Nj,
              depthWriteEnabled: !0
            } : void 0,
            multisample: {
              count: dt._sampleCount
            },
            primitive: {
              topology: "triangle-list",
              frontFace: "ccw",
              cullMode: Vt ? "back" : "none"
            }
          },
          It = bt.resting ? 0 : 1;
        this.compiling += It;
        const Tt = "none" === Dt ? this.device.createRenderPipelineAsync(pt) : this.startMaskPipelines(Ct, pt, "edge" === Dt);
        Tt.then((jt => {
          this.compiling -= It, this.pipelines.set(tt, jt)
        }), (tt => {
          this.compiling -= It, console.error(`Lite terrain pipeline ${Kt} failed`, tt), XD(this.device, bt, Kt, Ct, tt)
        }));
        const nt = {
          name: Kt,
          module: Ct,
          built: Tt
        };
        return this.builds.set(tt, nt), nt
      }
      startMaskPipelines(tt, jt, bt) {
        const dt = jt.depthStencil,
          qt = this.device.createRenderPipelineAsync(bt ? jt : {
            ...jt,
            depthStencil: {
              ...dt,
              depthCompare: "equal",
              depthWriteEnabled: !1
            }
          }),
          Kt = this.device.createRenderPipelineAsync({
            ...jt,
            label: `${jt.label}-prepass`,
            fragment: {
              module: tt,
              entryPoint: "prepassFragment",
              targets: [{
                format: mD
              }]
            },
            multisample: {
              count: 1
            }
          });
        return Promise.all([qt, Kt]).then((tt => {
          let [jt, bt] = tt;
          return this.prepassOf.set(jt, bt), this.maskPipelines++, jt
        }))
      }
      failedPackBuild(tt, jt, bt, dt) {
        console.error(`Lite terrain pipeline ${bt} failed`, dt), XD(this.device, jt, bt, null, dt);
        const qt = Promise.reject(dt);
        qt.catch((() => {}));
        const Kt = {
          name: bt,
          module: null,
          built: qt
        };
        return this.builds.set(tt, Kt), Kt
      }
      checkShaderPack(tt) {
        return PD(tt, {
          device: this.device,
          target: this.target,
          material: tt => this.materialFor(tt),
          programKey: (tt, jt, bt) => this.programKey(tt, jt, bt),
          pipelineBuild: (tt, jt, bt) => this.pipelineBuild(tt, jt, bt)
        })
      }
      createBinding(tt, jt, bt) {
        return this.target = jt, {
          renderable: tt,
          pipeline: Mj(this.device, jt),
          draw: tt => {
            this.geometry.setDrawing(!0);
            try {
              return bt ? this.drawTransparent(tt, jt) : this.drawOpaque(tt, jt)
            } finally {
              this.geometry.setDrawing(!1)
            }
          }
        }
      }
      prepare(tt, jt) {
        var bt, dt, qt, Kt;
        const {
          BV: Wt
        } = tt;
        this.lighting = tt.sT;
        const Dt = (0, zD.q)(jt);
        this.dirLightCount = Math.min(Dt, 4), this.JI = null !== (bt = Wt.JI) && void 0 !== bt ? bt : null, Dt > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(tt, jt), this.animateMaterials(jt.animTick);
        const Qt = Wt.ZV,
          Ct = Qt[0] !== this.originOffset[0] || Qt[1] !== this.originOffset[1] || Qt[2] !== this.originOffset[2];
        Ct && (this.originOffset[0] = Qt[0], this.originOffset[1] = Qt[1], this.originOffset[2] = Qt[2]);
        const Jt = jt.eye;
        this.eye[0] = Jt[0], this.eye[1] = Jt[1], this.eye[2] = Jt[2], this.writeShaderPackInputs();
        const Vt = jt.projectionMatrix,
          pt = 0 === Vt[15];
        let It = 0;
        (Ct || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
        let {
          faceEpoch: Tt
        } = this;
        Hj(this.transparentRenderable._worldCenter, jt, Oj), this.resetBatches(pt), this.transparent.length = 0, this.unlit.length = 0;
        const nt = Wt.OJ.pJ,
          ot = nt / 2 * Math.sqrt(3);
        let rt = 0;
        const it = !!this.JI && Md(this.JI.defineFor("liquid"));
        let Rt = !1;
        const zt = null !== (dt = null === (qt = Wt.ZN) || void 0 === qt ? void 0 : qt.visibility) && void 0 !== dt ? dt : null,
          lt = this.visCull && pt && 0 === this.compiling && null !== zt && Wt.OJ.NKt[0] >= this.visCullMinDistance ? this.target : null,
          Bt = this.visPassable,
          Yt = this.visCandidates,
          Nt = this.visCandidateBatches;
        Bt.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
        let vt = 0;
        this.visCulledParts = 0, this.visCulledTriangles = 0;
        let Ot = 0;
        const St = (tt, bt) => {
          if (!bt) return this.transparent.push(tt), void(Ot += 2 * tt.faceCount);
          if (null !== tt.faceGroups && bt.faceCull) {
            if (0 === It && (It = (0, FD.d)(Vt, jt.renderWidth, jt.renderHeight), It !== this.faceFocalPx && (this.faceFocalPx = It, Tt = ++this.faceEpoch)), tt.faceEpoch !== Tt) {
              tt.faceEpoch = Tt;
              const jt = Math.sqrt(tt.distance) + ot,
                bt = (0, FD.k)(tt.planePX, tt.planeNX, tt.planePY, tt.planeNY, tt.planePZ, tt.planeNZ, this.eye[0] - (tt.origin[0] - this.originOffset[0]), this.eye[1] - (tt.origin[1] - this.originOffset[1]), this.eye[2] - (tt.origin[2] - this.originOffset[2]), (0, FD.g)(jt, It));
              bt !== tt.faceMask && this.chooseFaceRanges(tt, tt.faceGroups, bt)
            }
            if (0 === tt.rangeCount) return
          } else - 1 !== tt.faceMask && this.drawWhole(tt);
          bt.meshes.push(tt), Ot += 2 * ((tt.rangeCount > 0 ? tt.count0 : 0) + (tt.rangeCount > 1 ? tt.count1 : 0))
        };
        for (const Ht of this.chunks.values()) {
          Ct && this.writeSlot(Ht);
          const tt = Ht.mesh.visibility;
          tt !== Ht.visibility && (Ht.visibility = tt, this.slots.setVisibility(Ht.slot, tt));
          const {
            material: bt
          } = Ht;
          this.geometry.lost(Ht) && performance.now() >= Ht.lostRetryAt && this.remeshLost(Wt, Ht);
          const dt = !(null === bt || void 0 === bt || !bt.bindGroup) && this.geometry.backed(Ht),
            qt = dt && this.lighting && !Ht.vertices.page.twin;
          if (lt && (Number.isNaN(Ht.key) && (Ht.ci = Math.floor(Ht.origin[0] / nt), Ht.cj = Math.floor(Ht.origin[1] / nt), Ht.ck = Math.floor(Ht.origin[2] / nt), Ht.key = (0, LD.g)(Ht.ci, Ht.cj, Ht.ck)), (!dt || tt < 1 || qt || !this.batchDraws(bt, Ht.packed, lt)) && this.visSeeThrough(Ht, lt) && Bt.add(Ht.key)), !dt) continue;
          qt || (Ht.lostRemeshes = 0);
          const Kt = Ht.origin[0] - this.originOffset[0],
            Dt = Ht.origin[1] - this.originOffset[1],
            Qt = Ht.origin[2] - this.originOffset[2];
          if (!(0, QD.c)(jt.frustum, Kt, Dt, Qt, nt)) continue;
          const Jt = Kt + nt / 2 - this.eye[0],
            Vt = Dt + nt / 2 - this.eye[1],
            It = Qt + nt / 2 - this.eye[2];
          if (Ht.distance = Jt * Jt + Vt * Vt + It * It, this.lighting && !Ht.lit && (rt = Math.max(rt, Ht.vertexCount), this.unlit.push(Ht)), qt) continue;
          const Tt = this.isBlended(bt) ? null : this.batchFor(bt, Ht.packed, Ht.vertices.page, 1 === tt, pt);
          lt ? (Yt[vt] = Ht, Nt[vt++] = Tt) : St(Ht, Tt)
        }
        const Mt = lt ? this.sweepVisibility(tt, jt, zt) : null;
        null === (Kt = (0, xK.E)(Wt)) || void 0 === Kt || Kt.update(jt.frustum, this.originOffset, nt, Mt);
        for (let Ht = 0; Ht < vt; Ht++) {
          const tt = Yt[Ht];
          !Mt || Mt.isDrawn(tt.ci, tt.cj, tt.ck) ? St(tt, Nt[Ht]) : (this.visCulledParts++, this.visCulledTriangles += 2 * tt.faceCount)
        }
        for (const Ht of this.transparent) Rt ||= it && Ht.material.liquid && !Ht.material.customRenderMat;
        this.submittedTriangles = Ot, Mt && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(tt, jt, Mt)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(Rt) : Rt && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && rt > 0 && this.geometry.lightFullSky(this.unlit, rt);
        for (const Ht of this.opaqueBatches) this.chunkSorter.sort(Ht.meshes, 1) || Ht.meshes.sort(Ka);
        this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(Wa)
      }
      sweepVisibility(tt, jt, bt) {
        const {
          OJ: dt
        } = tt.BV, qt = dt.pJ, Kt = this.visPassable, Wt = this.eye[0] + this.originOffset[0], Dt = this.eye[1] + this.originOffset[1], Qt = this.eye[2] + this.originOffset[2];
        if (!bt.eyeClear(Wt, Dt, Qt, jt.near, jt.projectionMatrix, dt)) return null;
        const [Ct, Jt] = dt.NKt, Vt = bt.update(Wt, Dt, Qt, qt, Ct, Jt, Kt);
        return this.visSweeps = bt.sweeps, Vt ? bt : null
      }
      visSeeThrough(tt, jt) {
        const {
          material: bt
        } = tt;
        return (!bt || !this.isBlended(bt)) && (tt.mesh.visibility < 1 || !(null !== bt && void 0 !== bt && bt.bindGroup) || tt.faceCount > 0 && (!this.geometry.backed(tt) || this.lighting && !tt.vertices.page.twin) || !this.batchDraws(bt, tt.packed, jt))
      }
      batchDraws(tt, jt, bt) {
        var dt;
        const qt = jt ? 2 : 0;
        if (tt === this.visDrawsMaterial && function(tt, jt) {
            return 0 !== (tt & 1 << jt)
          }(this.visDrawsBits, qt)) return 0 !== (this.visDrawsBits & 2 << qt);
        let Kt = null !== (dt = this.visBatchDraws.get(tt)) && void 0 !== dt ? dt : 0;
        if (!(Kt & 1 << qt)) {
          Kt |= 1 << qt | (!!tt.bindGroupLayout && this.canDraw(tt, jt) && !!this.pipelines.get(this.pipelineIdNow(tt, jt, !1, bt)) ? 2 << qt : 0), this.visBatchDraws.set(tt, Kt)
        }
        return this.visDrawsMaterial = tt, this.visDrawsBits = Kt, 0 !== (Kt & 2 << qt)
      }
      runVisCheck(tt, jt, bt) {
        const {
          BV: dt
        } = tt, {
          OJ: qt
        } = dt, Kt = qt.pJ, Wt = new Set;
        for (const It of this.chunks.values()) Wt.add(It.key);
        const Dt = Eq.Matrix.FromArray(jt.viewProjectionMatrix).invert(),
          [Qt, Ct, Jt] = this.originOffset,
          Vt = new Eq.sI,
          pt = function(tt, jt, bt, dt) {
            const qt = new Set;
            for (let Kt = 0; Kt < 27; Kt++)
              for (let Wt = 0; Wt < 48; Wt++) {
                const Dt = bt((Wt + .5) / 48 * 2 - 1, (Kt + .5) / 27 * 2 - 1);
                kD(tt, jt, [Dt[0] - jt[0], Dt[1] - jt[1], Dt[2] - jt[2]], dt, qt)
              }
            return qt
          }({
            Y1: (tt, jt, bt) => qt.Y1(tt, jt, bt),
            occluders: bt.occluders,
            opaque: bt.opaque,
            VJ: Kt,
            isDrawn: (tt, jt, dt) => bt.isDrawn(tt, jt, dt),
            hasParts: (tt, jt, bt) => Wt.has((0, LD.g)(tt, jt, bt))
          }, [this.eye[0] + Qt, this.eye[1] + Ct, this.eye[2] + Jt], ((tt, jt) => (Eq.sI.TransformCoordinatesFromFloatsToRef(tt, jt, .5, Dt, Vt), [Vt.x + Qt, Vt.y + Ct, Vt.z + Jt])), (qt.NKt[0] + 1) * Kt);
        this.visViolations = pt.size;
        for (const It of pt) this.warnOnce(`vis:${It}`, `Lite terrain cave culling skipped chunk ${It}, which a ray from the eye reaches.`)
      }
      writeShaderPackInputs() {
        var tt;
        null !== (tt = this.JI) && void 0 !== tt && tt.isRunning() && (this.shaderPackInputs ??= new fK(this.device, this.JI.textureLayers(), this.sunShadow), this.shaderPackInputs.write(this.JI, this.eye, this.lighting))
      }
      bindShaderPackInputs(tt, jt, bt) {
        var dt, qt, Kt, Wt;
        let Dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Qt = this.packVariant(jt, bt);
        if (void 0 === Qt) return;
        this.shaderPackInputs || (this.shaderPackInputs = new fK(this.device, bt.textureLayers(), this.sunShadow), this.shaderPackInputs.write(bt, this.eye, this.lighting));
        const Ct = Md(Qt) ? null !== (dt = null === (qt = this.sceneDepth) || void 0 === qt ? void 0 : qt.view) && void 0 !== dt ? dt : this.standIn() : null,
          Jt = Dt ? null !== (Kt = null === (Wt = this.shadowMask) || void 0 === Wt ? void 0 : Wt.view) && void 0 !== Kt ? Kt : this.standIn() : null;
        this.shaderPackInputs.bind(tt, Ct, LK(Qt, !!this.sunShadow), Jt)
      }
      standIn() {
        return this.depthStandIn ??= this.device.createTexture({
          label: "scene-depth-stand-in",
          size: [1, 1],
          format: "r32float",
          usage: GPUTextureUsage.TEXTURE_BINDING
        }).createView()
      }
      sunShadowGroup() {
        var tt, jt;
        return null !== (tt = null === (jt = this.shaderPackInputs) || void 0 === jt ? void 0 : jt.bindGroupFor(null, !0)) && void 0 !== tt ? tt : null
      }
      resetBatches(tt) {
        const jt = this.opaqueBatches;
        let bt = 0;
        for (const dt of jt) dt.meshes.length > 0 && (dt.meshes.length = 0, dt.faceCull = this.batchFaceCull(dt.material, tt), jt[bt++] = dt);
        jt.length = bt
      }
      orderBatches() {
        const tt = this.opaqueBatches;
        for (let jt = 0; jt < tt.length; jt++) {
          const bt = tt[jt];
          bt.group = jt;
          for (let dt = 0; dt < jt; dt++) {
            const jt = tt[dt];
            if (jt.material === bt.material && jt.packed === bt.packed) {
              bt.group = jt.group;
              break
            }
          }
          bt.nearest = bt.meshes.length > 0 ? bt.meshes[0].distance : 1 / 0
        }
        tt.sort(fD)
      }
      batchFor(tt, jt, bt, dt, qt) {
        for (const Wt of this.opaqueBatches)
          if (Wt.material === tt && Wt.packed === jt && Wt.page === bt && Wt.resting === dt) return Wt;
        const Kt = {
          material: tt,
          packed: jt,
          page: bt,
          resting: dt,
          meshes: [],
          group: 0,
          nearest: 0,
          faceCull: this.batchFaceCull(tt, qt)
        };
        return this.opaqueBatches.push(Kt), Kt
      }
      batchFaceCull(tt, jt) {
        return !(!jt || !(0, ED.n)(tt.model)) && (!this.JI || ! function(tt) {
          var jt;
          return !(null === (jt = (0, wj.f)(tt)) || void 0 === jt || !jt.movesVertices)
        }(this.packVariant(tt, this.JI)))
      }
      writeFrameUniforms(tt, jt) {
        const bt = this.frameUniforms,
          dt = Ud;
        if ((0, zD.s)(tt, bt), bt[dt.fogInfos] = jt.fogEnabled ? jt.fogMode : 0, bt[dt.fogInfos + 1] = jt.fogStart, bt[dt.fogInfos + 2] = jt.fogEnd, bt[dt.fogInfos + 3] = jt.fogDensity, bt.set(jt.fogColour, dt.fogColour), bt[dt.outputHeight] = jt.renderHeight, bt.set(jt.ambientColour, dt.sceneAmbient), (0, zD.p)(jt, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
          const jt = (0, lD.i)(tt.tT, tt.vI, tt.OI);
          for (let tt = 0; tt < 4; tt++) bt[dt.aoLevels + tt] = jt[tt] / 255;
          this.aoLevelsWritten = !0
        }
        this.device.queue.writeBuffer(this.frameBuffer, 0, bt)
      }
      animateMaterials(tt) {
        const jt = xd.anim;
        for (const bt of this.materials.values()) bt.animated && (bt.uniformData[jt] = tt, this.device.queue.writeBuffer(bt.uniformBuffer, 4 * jt, bt.uniformData, jt, 1))
      }
      canDraw(tt, jt) {
        return !("atlas" === tt.texture && !jt) || (this.warnOnce(`stride:${tt.id}`, `Lite terrain: material "${tt.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
      }
      drawOpaque(tt, jt) {
        let bt = 0;
        tt.setBindGroup(1, this.frameBindGroup);
        for (const dt of this.opaqueBatches) {
          if (!dt.meshes.length || !this.canDraw(dt.material, dt.packed)) continue;
          const qt = this.pipelineFor(dt.material, dt.packed, jt, dt.resting);
          qt && (tt.setPipeline(qt), tt.setBindGroup(2, dt.material.bindGroup), this.JI && this.bindShaderPackInputs(tt, dt.material, this.JI, this.prepassOf.has(qt)), bt += this.drawBatch(tt, dt))
        }
        return bt
      }
      get readsMask() {
        return this.maskPipelines > 0
      }
      drawPrepass(tt, jt, bt) {
        const dt = this.target,
          qt = this.JI;
        if (!dt || !qt || 0 === this.maskPipelines) return 0;
        let Kt = 0,
          Wt = null;
        this.geometry.setDrawing(!0);
        try {
          for (const Dt of this.opaqueBatches) {
            if (!Dt.meshes.length || !this.canDraw(Dt.material, Dt.packed)) continue;
            const Qt = this.pipelineFor(Dt.material, Dt.packed, dt, Dt.resting),
              Ct = Qt && this.prepassOf.get(Qt);
            Ct && (Wt || (Wt = tt.beginRenderPass(jt), Wt.setBindGroup(0, bt), Wt.setBindGroup(1, this.frameBindGroup)), Wt.setPipeline(Ct), Wt.setBindGroup(2, Dt.material.bindGroup), this.bindShaderPackInputs(Wt, Dt.material, qt, !0), Kt += this.drawBatch(Wt, Dt))
          }
        } finally {
          var Dt;
          null === (Dt = Wt) || void 0 === Dt || Dt.end(), this.geometry.setDrawing(!1)
        }
        return Kt
      }
      drawBatch(tt, jt) {
        let bt = 0;
        for (const dt of jt.meshes) {
          const {
            rangeCount: jt
          } = dt;
          jt > 0 && (bt += this.geometry.draw(tt, dt, this.lighting, dt.first0, dt.count0), jt > 1 && (bt += this.geometry.draw(tt, dt, this.lighting, dt.first1, dt.count1)))
        }
        return bt
      }
      drawTransparent(tt, jt) {
        let bt = 0,
          dt = null,
          qt = null;
        tt.setBindGroup(1, this.frameBindGroup);
        for (const Kt of this.transparent) {
          const Wt = Kt.material;
          if (!this.canDraw(Wt, Kt.packed)) continue;
          const Dt = this.pipelineFor(Wt, Kt.packed, jt);
          Dt && (Dt !== dt && (tt.setPipeline(Dt), dt = Dt, this.JI && this.bindShaderPackInputs(tt, Wt, this.JI)), Wt !== qt && (tt.setBindGroup(2, Wt.bindGroup), qt = Wt), bt += this.geometry.draw(tt, Kt, this.lighting))
        }
        return bt
      }
    }

    function qa(tt, jt, bt, dt) {
      return `${jq(tt)}|${tt.atlasLayers}|${tt.qtt}|${jt}|${bt}|${dt._colorFormat}|${dt._depthStencilFormat}|${dt._sampleCount}`
    }

    function Ka(tt, jt) {
      return tt.distance - jt.distance
    }

    function Wa(tt, jt) {
      return jt.distance - tt.distance
    }
    class Da {
      constructor() {
        this.left = []
      }
      sort(tt, jt) {
        for (let bt = 0; bt < tt.length; bt++) {
          const jt = tt[bt].distance;
          if (jt - jt !== 0) return !1
        }
        return this.sortRange(tt, 0, tt.length, jt), !0
      }
      sortRange(tt, jt, bt, dt) {
        if (bt - jt <= 16) {
          for (let qt = jt + 1; qt < bt; qt++) {
            const bt = tt[qt],
              Kt = dt * bt.distance;
            let Wt = qt - 1;
            for (; Wt >= jt && dt * tt[Wt].distance > Kt; Wt--) tt[Wt + 1] = tt[Wt];
            tt[Wt + 1] = bt
          }
          return
        }
        const qt = jt + bt >>> 1;
        if (this.sortRange(tt, jt, qt, dt), this.sortRange(tt, qt, bt, dt), dt * tt[qt - 1].distance <= dt * tt[qt].distance) return;
        const {
          left: Kt
        } = this, Wt = qt - jt;
        for (let Jt = 0; Jt < Wt; Jt++) Kt[Jt] = tt[jt + Jt];
        let Dt = 0,
          Qt = qt,
          Ct = jt;
        for (; Dt < Wt && Qt < bt;) tt[Ct++] = dt * tt[Qt].distance < dt * Kt[Dt].distance ? tt[Qt++] : Kt[Dt++];
        for (; Dt < Wt;) tt[Ct++] = Kt[Dt++]
      }
    }
    const aa = Math.ceil(102);

    function Qa(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jt;
      const Kt = Math.min(jt, bt),
        Wt = new Uint32Array(Bb(dt));
      for (let Dt = 0; Dt < dt; Dt++) {
        const jt = Math.floor(Dt * Kt / dt),
          bt = Math.max(jt + 1, Math.floor((Dt + 1) * Kt / dt));
        for (let Qt = 0; Qt < dt; Qt++) {
          const Ct = Math.floor(Qt * Kt / dt),
            Jt = Math.max(Ct + 1, Math.floor((Qt + 1) * Kt / dt));
          let Vt = 0;
          for (let dt = jt; dt < bt; dt++)
            for (let jt = Ct; jt < Jt; jt++) tt[dt * qt + jt] >= aa && Vt++;
          if (2 * Vt >= (bt - jt) * (Jt - Ct)) {
            const tt = Qt + dt * Dt;
            Wt[tt >>> 5] |= 1 << (31 & tt)
          }
        }
      }
      return Wt
    }

    function Ca(tt) {
      return Math.max(1, Math.min(16, tt))
    }
    class Ja {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
        this.sink = tt, this.loadTexture = jt, this.warn = bt, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
      }
      update(tt, jt) {
        return (tt.lL !== this.builtVersion || this.blockCaster.length !== jt) && (this.build(tt, jt), !0)
      }
      build(tt, jt) {
        this.builtVersion = tt.lL;
        const bt = new Uint16Array(jt),
          dt = new Map;
        for (let qt = 1; qt < jt; qt++) {
          const jt = this.classify(tt, qt, dt);
          if (null === jt || jt === rb) {
            bt[qt] = null === jt ? 0 : rb;
            continue
          }
          let Kt = this.byKey.get(jt.key);
          void 0 === Kt && (Kt = this.allocate(jt), this.byKey.set(jt.key, Kt)), bt[qt] = Kt
        }
        this.blockCaster = bt, this.pending = Promise.all(this.loads).then((() => {}))
      }
      option(tt, jt) {
        const bt = tt.Rtt[jt];
        if ("function" !== typeof bt) return bt;
        try {
          return bt()
        } catch (dt) {
          return this.warnOnce(`Sun shadows: no caster option for block ${jt}: ${dt instanceof Error?dt.message:String(dt)}`), null
        }
      }
      classify(tt, jt, bt) {
        const dt = this.option(tt, jt);
        if ("none" === dt) return null;
        if (dt && dt.planes.length > 0) {
          const tt = dt.planes.slice(0, 4);
          return {
            kind: "planes",
            key: `planes:${JSON.stringify(tt)}`,
            planes: tt
          }
        }
        if (tt.Rp[jt]) return null;
        const qt = tt.lp[jt] ? tt.cL(jt) : null;
        if (qt && qt.length >= 6) {
          const tt = function(tt) {
            const jt = new Uint32Array(16);
            for (let bt = 0; bt + 6 <= tt.length; bt += 6) {
              const dt = [0, 1, 2].map((jt => Math.max(0, Math.ceil(8 * tt[bt + jt] - .5)))),
                qt = [0, 1, 2].map((jt => Math.min(7, Math.floor(8 * tt[bt + jt + 3] - .5))));
              for (let tt = dt[2]; tt <= qt[2]; tt++)
                for (let bt = dt[1]; bt <= qt[1]; bt++)
                  for (let Kt = dt[0]; Kt <= qt[0]; Kt++) {
                    const dt = Kt + 8 * (bt + 8 * tt);
                    jt[dt >>> 5] |= 1 << (31 & dt)
                  }
            }
            return jt
          }(qt);
          return function(tt) {
            return tt.every((tt => 4294967295 === tt))
          }(tt) ? rb : tt.every((tt => 0 === tt)) ? null : {
            kind: "shape",
            key: `shape:${tt.join(",")}`,
            mask: tt
          }
        }
        if (tt.IH[jt] || !tt.jT[jt]) return null;
        const Kt = [0, 1, 2, 3, 4, 5].map((dt => {
          const qt = tt.bT[6 * jt + dt];
          let Kt = bt.get(qt);
          return void 0 === Kt && (Kt = function(tt) {
            if (!tt || tt.VT) return null;
            const {
              dtt: jt,
              qtt: bt,
              btt: dt
            } = tt;
            if (!jt || !bt || !(bt > 0) || void 0 === dt || !(dt >= 0)) return null;
            const qt = jt[0],
              Kt = bt * bt * 4;
            if (!qt || qt.byteLength < Kt) return null;
            const Wt = Math.floor(qt.byteLength / Kt),
              Dt = jt[Math.floor(dt / Wt)];
            if (!Dt) return null;
            const Qt = new Uint8Array(Dt.buffer, Dt.byteOffset, Dt.byteLength),
              Ct = dt % Wt * Kt;
            if (Ct + Kt > Qt.length) return null;
            const Jt = new Uint8Array(bt * bt);
            let Vt = !1;
            for (let pt = 0; pt < Jt.length; pt++) Jt[pt] = Qt[Ct + 4 * pt + 3], Vt ||= Jt[pt] < aa;
            return Vt ? {
              alpha: Jt,
              width: bt
            } : null
          }(tt.JT(qt)), bt.set(qt, Kt)), Kt
        }));
        if (Kt.every((tt => null === tt))) return rb;
        const Wt = Ca(Math.max(...Kt.map((tt => {
            var jt;
            return null !== (jt = null === tt || void 0 === tt ? void 0 : tt.width) && void 0 !== jt ? jt : 1
          })))),
          Dt = new Uint32Array(Bb(Wt)).fill(4294967295),
          Qt = Kt.map((tt => null === tt ? Dt : Qa(tt.alpha, tt.width, tt.width, Wt)));
        return {
          kind: "cutout",
          key: `cutout:${Wt}:${Qt.map((tt=>tt.join(","))).join("|")}`,
          size: Wt,
          faces: Qt
        }
      }
      allocate(tt) {
        if (this.nextCaster >= Yb) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
        const jt = this.nextCaster++;
        if (this.writeCaster(jt, ib, 0, 0, 0), "shape" === tt.kind) {
          const bt = this.allocateMask(tt.mask.length);
          bt >= 0 && (this.sink(bt, tt.mask), this.writeCaster(jt, Rb, bt, 0, 8))
        } else if ("cutout" === tt.kind) {
          const bt = Bb(tt.size),
            dt = this.allocateMask(6 * bt);
          if (dt >= 0) {
            const qt = new Uint32Array(6 * bt);
            tt.faces.forEach(((tt, jt) => {
              qt.set(tt, jt * bt)
            })), this.sink(dt, qt), this.writeCaster(jt, lb, dt, 0, tt.size)
          }
        } else this.planesLoading++, this.loads.push(this.loadPlanes(jt, tt.planes).finally((() => {
          this.planesLoading--
        })));
        return jt
      }
      async loadPlanes(tt, jt) {
        const bt = await Promise.all(jt.map((tt => this.texture(tt.texture))));
        if (bt.some((tt => null === tt))) return;
        const dt = bt,
          qt = Ca(Math.max(...dt.map((tt => Math.min(tt.width, tt.height))))),
          Kt = Bb(qt),
          Wt = this.allocateMask(jt.length * (4 + Kt));
        if (Wt < 0) return;
        const Dt = new Uint32Array(jt.length * (4 + Kt)),
          Qt = 4 * jt.length;
        jt.forEach(((tt, jt) => {
          const bt = Wt + Qt + jt * Kt;
          Dt.set(function(tt, jt) {
            const [bt, dt] = tt.tangent, qt = Math.hypot(bt, dt) || 1, Kt = bt / qt, Wt = dt / qt, Dt = tt.centre[0] * Wt - tt.centre[1] * Kt, Qt = new Uint32Array(4);
            return new Float32Array(Qt.buffer, 0, 3).set([Kt, Wt, Dt]), Qt[3] = jt, Qt
          }(tt, bt), 4 * jt), Dt.set(Qa(dt[jt].alpha, dt[jt].width, dt[jt].height, qt), Qt + jt * Kt)
        })), this.sink(Wt, Dt), this.writeCaster(tt, zb, Wt, jt.length, qt)
      }
      texture(tt) {
        let jt = this.textures.get(tt);
        return jt || (jt = this.loadTexture(tt).catch((jt => (this.warn(`Sun shadows: no mask for ${tt}: ${jt instanceof Error?jt.message:String(jt)}`), null))), this.textures.set(tt, jt)), jt
      }
      allocateMask(tt) {
        if (this.nextMaskWord + tt > Nb) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
        const jt = 32768 + this.nextMaskWord;
        return this.nextMaskWord += tt, jt
      }
      writeCaster(tt, jt, bt, dt, qt) {
        this.sink(0 + 4 * tt, Uint32Array.of(jt, bt, dt, qt))
      }
      warnOnce(tt) {
        this.warned.has(tt) || (this.warned.add(tt), this.warn(tt))
      }
    }
    var Va = bt(3960);

    function pa(tt) {
      return !tt.IT && !tt.pM && !tt.EI
    }

    function Ia() {
      return {
        bricks: new Uint32Array(Cb),
        cells: new Uint16Array(32768),
        special: new Uint8Array(ab)
      }
    }
    class Ta {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
        this.casters = tt, this.writeVoxels = jt, this.writePool = bt, this.warn = dt, this.eyeChunk = null, this.slotChunk = new Array(bb).fill(null), this.slotVersion = new Float64Array(bb).fill(-1), this.slotPool = new Array(bb).fill(null), this.starved = new Uint8Array(bb), this.queue = [], this.queued = new Uint8Array(bb), this.queueSorted = !0, this.freePool = new Uint32Array(vb), this.freeCount = vb, this.casterTable = null, this.warnedPool = !1, this.scratch = Ia(), this.victimScratch = Ia(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * bb), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
        for (let qt = 0; qt < vb; qt++) this.freePool[qt] = 65535 - qt
      }
      get queuedCount() {
        return this.queue.length
      }
      get poolInUse() {
        return vb - this.freeCount
      }
      chunkAdded(tt) {
        if (null === this.eyeChunk || !this.inRadius(tt.i, tt.j, tt.k)) return;
        const jt = Tb(tt.i, tt.j, tt.k);
        this.slotChunk[jt] = tt, this.slotVersion[jt] = -1, this.enqueue(jt)
      }
      update(tt, jt, bt) {
        const dt = this.casters.blockCaster;
        if (dt !== this.casterTable) {
          this.casterTable = dt;
          for (let tt = 0; tt < bb; tt++) this.slotVersion[tt] = -1, this.slotChunk[tt] && this.enqueue(tt)
        }
        const qt = Math.floor(tt[0] / 32),
          Kt = Math.floor(tt[1] / 32),
          Wt = Math.floor(tt[2] / 32);
        (null === this.eyeChunk || this.eyeChunk[0] !== qt || this.eyeChunk[1] !== Kt || this.eyeChunk[2] !== Wt) && (this.eyeChunk = [qt, Kt, Wt], this.follow(jt), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
        for (let Dt = 0; Dt < bb; Dt++) {
          const tt = this.slotChunk[Dt];
          tt && (tt.bM || tt.LI !== this.slotVersion[Dt]) && this.enqueue(Dt)
        }
        this.drain(bt), this.windowTopStale && this.writeWindowTop()
      }
      writeRecord(tt, jt) {
        this.records.set(jt, 4 * tt), this.windowTopStale = !0, this.writeVoxels(4 * tt, jt)
      }
      writeWindowTop() {
        this.windowTopStale = !1;
        const tt = this.records;
        let jt = -1 / 0;
        for (let dt = 0; dt < tt.length; dt += 4) {
          const bt = 255 & tt[dt + 3];
          bt !== Kb && bt !== Wb || !this.inRadius(tt[dt], tt[dt + 1], tt[dt + 2]) || (jt = Math.max(jt, tt[dt + 1] * Aj + (tt[dt + 3] >>> 8)))
        }
        const bt = jt === -1 / 0 ? 1 : jt + Vb;
        bt !== this.windowTop[0] && (this.windowTop[0] = bt, this.writeVoxels(Jb, this.windowTop))
      }
      follow(tt) {
        const jt = this.eyeChunk,
          [bt, dt, qt] = tb;
        for (let Wt = -qt; Wt <= qt; Wt++)
          for (let qt = -dt; qt <= dt; qt++)
            for (let dt = -bt; dt <= bt; dt++) {
              var Kt;
              const bt = jt[0] + dt,
                Dt = jt[1] + qt,
                Qt = jt[2] + Wt,
                Ct = Tb(bt, Dt, Qt),
                Jt = this.slotChunk[Ct];
              if (Jt && !Jt.bM && Jt.i === bt && Jt.j === Dt && Jt.k === Qt) continue;
              const Vt = null !== (Kt = tt(bt, Dt, Qt)) && void 0 !== Kt ? Kt : null;
              Jt && (Jt.i !== bt || Jt.j !== Dt || Jt.k !== Qt) && this.slotPool[Ct] && (this.release(Ct), this.record.fill(0), this.writeRecord(Ct, this.record)), this.slotChunk[Ct] = Vt, this.slotVersion[Ct] = -1, (Vt || Jt) && this.enqueue(Ct)
            }
      }
      requeueStarved() {
        for (let tt = 0; tt < bb; tt++) this.starved[tt] && this.slotChunk[tt] && this.enqueue(tt)
      }
      enqueue(tt) {
        this.queued[tt] || (this.queued[tt] = 1, this.queue.push(tt), this.queueSorted = !1)
      }
      drain(tt) {
        if (0 === this.queue.length) return;
        if (!this.queueSorted) {
          const tt = new Map;
          for (const jt of this.queue) tt.set(jt, this.slotDistance(jt));
          this.queue.sort(((jt, bt) => tt.get(bt) - tt.get(jt))), this.queueSorted = !0
        }
        const jt = performance.now();
        let bt = 0;
        const dt = [];
        for (; this.queue.length > 0 && (0 === bt || performance.now() - jt < tt);) {
          const tt = this.queue.pop(),
            jt = this.slotChunk[tt];
          !jt || jt.bM || pa(jt) ? (this.queued[tt] = 0, this.encodeSlot(tt), bt++) : dt.push(tt)
        }
        for (let qt = dt.length - 1; qt >= 0; qt--) this.queue.push(dt[qt])
      }
      slotDistance(tt) {
        const jt = this.slotChunk[tt],
          bt = this.eyeChunk;
        return jt ? Math.max(Math.abs(jt.i - bt[0]), Math.abs(jt.j - bt[1]), Math.abs(jt.k - bt[2])) : 0
      }
      inRadius(tt, jt, bt) {
        const dt = this.eyeChunk,
          [qt, Kt, Wt] = tb;
        return Math.abs(tt - dt[0]) <= qt && Math.abs(jt - dt[1]) <= Kt && Math.abs(bt - dt[2]) <= Wt
      }
      release(tt) {
        const jt = this.slotPool[tt];
        if (jt) {
          for (let tt = jt.length - 1; tt >= 0; tt--) this.freePool[this.freeCount++] = jt[tt];
          this.slotPool[tt] = null
        }
      }
      encodeSlot(tt) {
        var jt, bt, dt, qt, Kt;
        let Wt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
          Dt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Qt = null !== (jt = null === (bt = this.slotPool[tt]) || void 0 === bt ? void 0 : bt.length) && void 0 !== jt ? jt : 0;
        this.release(tt), this.starved[tt] = 0;
        const Ct = this.slotChunk[tt],
          Jt = this.record;
        if (!Ct || Ct.bM || !Ct.XV) return this.slotChunk[tt] = null, this.slotVersion[tt] = -1, Jt.fill(0), this.writeRecord(tt, Jt), void(Qt > 0 && this.requeueStarved());
        this.slotVersion[tt] = Ct.LI;
        const Vt = this.encodeBricks(Ct, tt, Wt, Dt);
        Jt[0] = Ct.i, Jt[1] = Ct.j, Jt[2] = Ct.k, Jt[3] = Vt, this.writeRecord(tt, Jt), null === (dt = this.encoded) || void 0 === dt || dt.call(this, Ct), Dt && (null !== (qt = null === (Kt = this.slotPool[tt]) || void 0 === Kt ? void 0 : Kt.length) && void 0 !== qt ? qt : 0) < Qt && this.requeueStarved()
      }
      encodeBricks(tt, jt, bt, dt) {
        if (tt.nI) return qb;
        const qt = this.casters.blockCaster,
          {
            data: Kt,
            stride: Wt,
            offset: Dt
          } = tt.XV,
          [Qt, Ct, Jt] = Wt,
          Vt = Aj,
          {
            bricks: pt,
            cells: It,
            special: Tt
          } = bt;
        pt.fill(0), Tt.fill(0);
        let nt = 0,
          ot = 0,
          rt = 0;
        for (let it = 0; it < Vt; it++) {
          const jt = it >> 2,
            bt = 3 & it,
            dt = tt.Zp[it],
            Wt = dt === Va.e ? -1 : dt < qt.length ? qt[dt] : 0;
          if (0 !== Wt)
            for (let tt = 0; tt < Vt; tt++) {
              const dt = tt >> 2,
                Rt = 3 & tt;
              let zt = Dt + tt * Qt + it * Ct;
              for (let tt = 0; tt < Vt; tt++, zt += Jt) {
                let Dt = Wt;
                if (Dt < 0) {
                  const tt = Kt[zt];
                  if (Dt = tt < qt.length ? qt[tt] : 0, 0 === Dt) continue
                }
                const Qt = nb(dt, jt, tt >> 2),
                  Ct = ob(Rt, bt, 3 & tt);
                pt[3 * Qt + (Ct >>> 5)] |= 1 << (31 & Ct), It[Qt * Db + Ct] = Dt, nt++, rt = it, Dt === rb ? ot++ : Tt[Qt] = 1
              }
            }
        }
        return 0 === nt ? qb : 32768 === ot ? Kb | rt << 8 : (this.writePoolEntries(jt, bt, dt), this.writeVoxels(Qb + jt * Cb, pt), Wb | rt << 8)
      }
      writePoolEntries(tt, jt, bt) {
        const {
          bricks: dt,
          cells: qt,
          special: Kt
        } = jt, Wt = this.entry;
        let Dt = 0;
        for (let Jt = 0; Jt < ab; Jt++) Dt += Kt[Jt];
        if (0 === Dt) return;
        bt && this.freeCount < Dt && this.evictBeyond(tt, Dt);
        const Qt = new Uint32Array(bt ? Math.min(Dt, this.freeCount) : 0);
        let Ct = 0;
        for (let Jt = 0; Jt < ab; Jt++) {
          if (!Kt[Jt]) continue;
          const bt = 3 * Jt;
          if (Ct === Qt.length) {
            this.dropSpecials(jt, Jt), this.starved[tt] = 1;
            continue
          }
          const Dt = this.freePool[--this.freeCount];
          Qt[Ct++] = Dt;
          for (let tt = 0; tt < Db; tt++) {
            const jt = dt[bt + (tt >>> 5)] >>> (31 & tt) & 1 ? qt[Jt * Db + tt] : 0;
            1 & tt ? Wt[tt >> 1] |= jt << 16 : Wt[tt >> 1] = jt
          }
          dt[bt + 2] = Dt + 1, this.writePool(Ob + 32 * Dt, Wt)
        }
        Qt.length > 0 && (this.slotPool[tt] = Qt)
      }
      evictBeyond(tt, jt) {
        const bt = this.slotDistance(tt),
          dt = [];
        for (let qt = 0; qt < bb; qt++) qt !== tt && this.slotPool[qt] && this.slotDistance(qt) > bt && dt.push(qt);
        dt.sort(((tt, jt) => this.slotDistance(jt) - this.slotDistance(tt)));
        for (const qt of dt) {
          if (this.freeCount >= jt) return;
          const tt = this.slotChunk[qt];
          tt && !tt.bM && tt.XV && (tt.LI === this.slotVersion[qt] || pa(tt)) && this.encodeSlot(qt, this.victimScratch, !1)
        }
      }
      dropSpecials(tt, jt) {
        this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
        const bt = 3 * jt;
        for (let dt = 0; dt < Db; dt++) tt.cells[jt * Db + dt] !== rb && (tt.bricks[bt + (dt >>> 5)] &= ~(1 << (31 & dt)))
      }
    }
    var na = bt(38853);
    class oa {
      constructor(tt) {
        this.device = tt, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new hb, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.OJ = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = tt.createBuffer({
          label: "sun-shadow-entities",
          size: 589828,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.gridBuffer = tt.createBuffer({
          label: "sun-shadow-entity-grids",
          size: 16777216,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      update(tt, jt, bt) {
        this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
        const {
          frame: dt
        } = this;
        dt.IJ(tt, jt), bt.forEachSunShadowCaster((tt => {
          this.add(tt)
        })), dt.finish();
        const qt = 0 === dt.parts;
        if (qt && this.uploadedEmpty) return;
        this.uploadedEmpty = qt;
        const {
          queue: Kt
        } = this.device, {
          words: Wt
        } = dt;
        Kt.writeBuffer(this.frameBuffer, 0, Wt, 0, 16385), dt.refs > 0 && Kt.writeBuffer(this.frameBuffer, 65540, Wt, cb, dt.refs), qt || Kt.writeBuffer(this.frameBuffer, 327684, Wt, sb, dt.parts * Hb)
      }
      add(tt) {
        const jt = this.gridFor(tt);
        if (!jt) return;
        const {
          frame: bt
        } = this, {
          OJ: dt,
          worldAt: qt,
          instances: Kt,
          instanceCount: Wt,
          thin: Dt
        } = tt;
        if (Kt)
          for (let Qt = 0; Qt < Wt; Qt++) Dt ? (Pb(Kt, 16 * Qt, dt, qt, this.OJ), bt.add(jt, this.OJ)) : bt.add(jt, Kt, 16 * Qt);
        else bt.add(jt, dt, qt)
      }
      gridFor(tt) {
        let {
          geometry: jt,
          indexed: bt,
          first: dt,
          count: qt,
          skip: Kt
        } = tt, Wt = this.grids.get(jt);
        Wt || (Wt = new Map, this.grids.set(jt, Wt));
        const Dt = `${bt?dt:-1-dt}:${qt}:${null!==Kt&&void 0!==Kt?Kt:""}`;
        let Qt = Wt.get(Dt);
        if (void 0 !== Qt || this.gridsFull) return Qt;
        const Ct = performance.now();
        if (this.bakeDeadline < 0) this.bakeDeadline = Ct + 2;
        else if (Ct > this.bakeDeadline) return;
        return Qt = this.bake(jt, bt, dt, qt, Kt), void 0 !== Qt && Wt.set(Dt, Qt), Qt
      }
      bake(tt, jt, bt, dt, qt) {
        const Kt = tt.vertexAttributes.find((tt => "position" === tt.kind)),
          Wt = Kt ? function(tt, jt, bt, dt) {
            let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Kt = tt => jt ? jt[bt + tt] : bt + tt,
              Wt = tt => null !== qt && [0, 1, 2].some((jt => {
                const bt = Kt(tt + jt);
                return bt >= qt[0] && bt < qt[1]
              })),
              Dt = [1 / 0, 1 / 0, 1 / 0],
              Qt = [-1 / 0, -1 / 0, -1 / 0];
            for (let it = 0; it + 2 < dt; it += 3)
              if (!Wt(it))
                for (let jt = 0; jt < 3; jt++) {
                  const bt = Kt(it + jt);
                  for (let jt = 0; jt < 3; jt++) Dt[jt] = Math.min(Dt[jt], tt[3 * bt + jt]), Qt[jt] = Math.max(Qt[jt], tt[3 * bt + jt])
                }
            const Ct = Math.max(Qt[0] - Dt[0], Qt[1] - Dt[1], Qt[2] - Dt[2]);
            if (!(Ct > 0)) return null;
            const Jt = Ct / 64,
              Vt = [0, 0, 0],
              pt = [0, 0, 0],
              It = [0, 0, 0];
            for (let it = 0; it < 3; it++) Vt[it] = Math.min(65, Math.ceil((Qt[it] - Dt[it]) / Jt) + 1), pt[it] = Dt[it] - Jt / 2, It[it] = pt[it] + Vt[it] * Jt;
            const Tt = new Uint32Array(Math.ceil(Vt[0] * Vt[1] * Vt[2] / 32)),
              nt = new Float64Array(9),
              ot = [0, 0, 0],
              rt = [0, 0, 0];
            for (let it = 0; it + 2 < dt; it += 3)
              if (!Wt(it)) {
                for (let jt = 0; jt < 3; jt++) {
                  const bt = Kt(it + jt);
                  for (let dt = 0; dt < 3; dt++) nt[3 * jt + dt] = tt[3 * bt + dt]
                }
                for (let tt = 0; tt < 3; tt++) {
                  const jt = Math.min(nt[tt], nt[3 + tt], nt[6 + tt]),
                    bt = Math.max(nt[tt], nt[3 + tt], nt[6 + tt]);
                  ot[tt] = Math.max(0, Math.floor((jt - pt[tt]) / Jt - 1e-6)), rt[tt] = Math.min(Vt[tt] - 1, Math.floor((bt - pt[tt]) / Jt + 1e-6))
                }
                for (let tt = ot[2]; tt <= rt[2]; tt++)
                  for (let jt = ot[1]; jt <= rt[1]; jt++)
                    for (let bt = ot[0]; bt <= rt[0]; bt++)
                      if (ub(nt, pt[0] + (bt + .5) * Jt, pt[1] + (jt + .5) * Jt, pt[2] + (tt + .5) * Jt, Jt / 2)) {
                        const dt = bt + Vt[0] * (jt + Vt[1] * tt);
                        Tt[dt >>> 5] |= 1 << (31 & dt)
                      }
              } return {
              words: Tt,
              lo: pt,
              hi: It,
              cell: Jt,
              dims: Vt
            }
          }((0, na.k)(Kt, tt.vertexCount), jt ? tt.indexData : null, bt, dt, qt) : null;
        if (!Wt) return null;
        const {
          words: Dt,
          ...Qt
        } = Wt;
        if (this.gridTop + Dt.length > eb) return void(this.gridsFull = !0);
        const Ct = this.gridTop;
        return this.gridTop += Dt.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * Ct, Dt), {
          ...Qt,
          at: Ct
        }
      }
    }
    const ra = Math.cos(1 * Math.PI / 180);

    function ia(tt, jt) {
      return tt[0] * jt[0] + tt[1] * jt[1] + tt[2] * jt[2] < ra
    }
    async function Ra(tt) {
      const {
        pixels: jt,
        width: bt,
        height: dt
      } = await jj(tt), qt = new Uint8Array(bt * dt);
      for (let Kt = 0; Kt < qt.length; Kt++) qt[Kt] = jt[4 * Kt + 3];
      return {
        width: bt,
        height: dt,
        alpha: qt
      }
    }
    class za {
      constructor(tt, jt) {
        this.device = tt, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(Xb.p), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = tt.createBuffer({
          label: "sun-shadow",
          size: 128,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.voxelBuffer = tt.createBuffer({
          label: "sun-shadow-voxels",
          size: 4 * pb,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.special = tt.createBuffer({
          label: "sun-shadow-special",
          size: 9568256,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const [bt, dt, qt] = Xb.r;
        this.volume = tt.createTexture({
          label: "sun-shadow-volume",
          size: {
            width: bt,
            height: dt,
            depthOrArrayLayers: qt
          },
          dimension: "3d",
          format: "rgba8unorm",
          usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
        }), this.volumeView = this.volume.createView({
          label: "sun-shadow-volume"
        }), this.volumeSampler = tt.createSampler({
          label: "sun-shadow-volume",
          magFilter: "linear",
          minFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat",
          addressModeW: "repeat"
        }), this.work = tt.createBuffer({
          label: "sun-shadow-volume-work",
          size: Xb.p,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.entities = jt ? new oa(tt) : null, this.entityStandIn = jt ? null : tt.createBuffer({
          label: "sun-shadow-entities-stand-in",
          size: 16,
          usage: GPUBufferUsage.STORAGE
        })
      }
      dispose() {
        var tt;
        null === (tt = this.stopWindow) || void 0 === tt || tt.call(this)
      }
      get tracesEntities() {
        return null !== this.entities
      }
      describePendingWork() {
        var tt, jt;
        const bt = [];
        !this.volumePassStarted || this.volumePass || this.volumePassFailed || bt.push("Lite sun shadow volume pipeline compiling");
        const dt = null !== (tt = null === (jt = this.casters) || void 0 === jt ? void 0 : jt.planesLoading) && void 0 !== tt ? tt : 0;
        return dt > 0 && bt.push(`${dt} Lite sun shadow plane casters loading their textures`), bt
      }
      entries() {
        var tt, jt, bt, dt;
        const qt = fj.p;
        return [{
          binding: qt.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: qt.XV,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: qt.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: qt.volume,
          resource: this.volumeView
        }, {
          binding: qt.sampler,
          resource: this.volumeSampler
        }, {
          binding: qt.entities,
          resource: {
            buffer: null !== (tt = null === (jt = this.entities) || void 0 === jt ? void 0 : jt.frameBuffer) && void 0 !== tt ? tt : this.entityStandIn
          }
        }, {
          binding: qt.entityGrids,
          resource: {
            buffer: null !== (bt = null === (dt = this.entities) || void 0 === dt ? void 0 : dt.gridBuffer) && void 0 !== bt ? bt : this.entityStandIn
          }
        }]
      }
      prepare(tt, jt, bt) {
        var dt;
        this.entitiesThisFrame = !1;
        const qt = null !== (dt = null === bt || void 0 === bt ? void 0 : bt.sunShadowReach()) && void 0 !== dt ? dt : {
          sunShadow: !1,
          airShadow: !1
        };
        if (!bt || !qt.sunShadow && !qt.airShadow) return void(this.volumeHolds = null);
        if (tt.OJ.pJ !== Aj) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${tt.OJ.pJ}; everything is lit.`)));
        const Kt = this.start(tt);
        this.casters.update(tt.DJ, tt.DJ.lp.length);
        const Wt = tt.ZV;
        for (let pt = 0; pt < 3; pt++) this.eye[pt] = jt[pt] + Wt[pt];
        const Dt = (0, Xb.A)(this.eye);
        this.staleNear = Dt;
        const Qt = tt.OJ.nT;
        Kt.update(this.eye, ((tt, jt, bt) => Qt.oT(tt, jt, bt)), 1);
        const Ct = (0, Xb.u)(bt.sjt()),
          Jt = Kt.eyeChunk,
          Vt = this.uniformInts;
        for (let pt = 0; pt < 3; pt++) Vt[pt] = Jt[pt], Vt[4 + pt] = Dt[pt];
        this.entitiesThisFrame = null !== this.entities && qt.sunShadow, this.entitiesThisFrame && xb(this.uniformFloats, 8, jt, Ct), null !== this.volumeHolds && (this.castersWritten || ia(Ct, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Dt, Ct, Jt)
      }
      markStale(tt) {
        const jt = this.staleNear,
          bt = Aj,
          dt = [tt.i * bt, tt.j * bt, tt.k * bt];
        for (let Kt = 0; Kt < 3; Kt++)
          if (dt[Kt] + bt <= jt[Kt] - bt || dt[Kt] >= jt[Kt] + Xb.r[Kt] + bt) return;
        if (this.staleAll) return void(this.staleAllSwept = this.swept);
        const qt = this.stale;
        for (let Kt = 0; Kt < qt.length; Kt += 4)
          if (qt[Kt] === tt.i && qt[Kt + 1] === tt.j && qt[Kt + 2] === tt.k) return void(qt[Kt + 3] = this.swept);
        if (16 === qt.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
        qt.push(tt.i, tt.j, tt.k, this.swept)
      }
      writeStale() {
        const tt = this.swept,
          jt = this.stale;
        this.staleAll && tt - this.staleAllSwept >= Xb.j && (this.staleAll = !1, jt.length = 0);
        let bt = 0;
        for (let qt = 0; qt < jt.length; qt += 4)
          if (tt - jt[qt + 3] < Xb.j) {
            for (let tt = 0; tt < 4; tt++) jt[bt + tt] = jt[qt + tt];
            bt += 4
          } jt.length = bt;
        const dt = this.uniformInts;
        dt[3] = this.staleAll ? 5 : bt / 4;
        for (let qt = 0; qt < 4; qt++)
          for (let tt = 0; tt < 3; tt++) dt[16 + 4 * qt + tt] = 4 * qt < bt ? jt[4 * qt + tt] * Aj : 0
      }
      writeUniform() {
        const tt = this.uniformInts;
        let jt = this.uniformWritten;
        if (jt) {
          let bt = !0;
          for (let dt = 0; dt < tt.length && bt; dt++) bt = tt[dt] === jt[dt];
          if (bt) return
        }
        jt ??= this.uniformWritten = new Int32Array(tt.length), jt.set(tt), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
      }
      traceEntities(tt) {
        this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, tt)
      }
      computeVolume(tt, jt, bt) {
        const dt = this.buildVolumePass();
        if (!dt) return void(this.volumeHolds = null);
        const qt = (0, Xb.w)(this.volumeHolds, tt);
        this.volumeHolds = tt;
        const Kt = 1 === qt.length && qt[0].size.every(((tt, jt) => tt === Xb.r[jt])),
          Wt = this.sweptChunk,
          Dt = this.sweptLight,
          Qt = jt[0] !== Dt[0] || jt[1] !== Dt[1] || jt[2] !== Dt[2],
          Ct = bt[0] !== Wt[0] || bt[1] !== Wt[1] || bt[2] !== Wt[2],
          Jt = Qt && ia(jt, Dt);
        if ((Kt || this.written || Ct || Jt) && (this.fastLeft = Xb.j), Kt || this.written || Qt || Ct) {
          this.written = !1;
          for (let tt = 0; tt < 3; tt++) Wt[tt] = bt[tt], Dt[tt] = jt[tt];
          this.sweepLeft = Kt ? 0 : Xb.j
        }
        if (Kt ? this.swept += Xb.j : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, qt.push(...(0, Xb.D)(tt, this.slice)), this.slice = (this.slice + 1) % Xb.j, this.swept++), 0 === qt.length) return;
        const Vt = (0, Xb.G)(this.workData, jt, qt);
        this.device.queue.writeBuffer(this.work, 0, this.workData);
        const pt = this.device.createCommandEncoder({
            label: "sun-shadow-volume"
          }),
          It = pt.beginComputePass({
            label: "sun-shadow-volume"
          });
        It.setPipeline(dt.pipeline), It.setBindGroup(yb.group, dt.bindGroup), It.dispatchWorkgroups(Math.ceil(Vt / Xb.m)), It.end(), this.device.queue.submit([pt.finish()])
      }
      buildVolumePass() {
        if (this.volumePass || this.volumePassStarted) return this.volumePass;
        this.volumePassStarted = !0;
        const tt = yb,
          jt = GPUShaderStage.COMPUTE,
          bt = this.device.createBindGroupLayout({
            label: "sun-shadow-volume",
            entries: [{
              binding: tt.uniform,
              visibility: jt,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: tt.XV,
              visibility: jt,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: tt.special,
              visibility: jt,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: tt.work,
              visibility: jt,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: tt.volume,
              visibility: jt,
              storageTexture: {
                access: "write-only",
                format: "rgba8unorm",
                viewDimension: "3d"
              }
            }]
          }),
          dt = this.device.createBindGroup({
            label: "sun-shadow-volume",
            layout: bt,
            entries: [{
              binding: tt.uniform,
              resource: {
                buffer: this.uniform
              }
            }, {
              binding: tt.XV,
              resource: {
                buffer: this.voxelBuffer
              }
            }, {
              binding: tt.special,
              resource: {
                buffer: this.special
              }
            }, {
              binding: tt.work,
              resource: {
                buffer: this.work
              }
            }, {
              binding: tt.volume,
              resource: this.volumeView
            }]
          });
        return this.device.createComputePipelineAsync({
          label: "sun-shadow-volume",
          layout: this.device.createPipelineLayout({
            label: "sun-shadow-volume",
            bindGroupLayouts: [bt]
          }),
          compute: {
            module: this.device.createShaderModule({
              label: "sun-shadow-volume",
              code: Lb()
            }),
            entryPoint: "main"
          }
        }).then((tt => {
          this.volumePass = {
            pipeline: tt,
            bindGroup: dt
          }
        }), (tt => {
          this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(tt)}`)
        })), null
      }
      start(tt) {
        if (this.window) return this.window;
        const jt = (tt, jt) => {
          this.written = !0, this.device.queue.writeBuffer(this.special, 4 * tt, jt)
        };
        this.casters = new Ja(((tt, bt) => {
          this.castersWritten = !0, jt(tt, bt)
        }), Ra);
        const bt = new Ta(this.casters, ((tt, jt) => {
          this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * tt, jt)
        }), jt);
        bt.encoded = tt => {
          this.markStale(tt)
        };
        const dt = tt => {
          bt.chunkAdded(tt)
        };
        return tt.OJ.on("chunkAdded", dt), this.stopWindow = () => {
          tt.OJ.removeListener("chunkAdded", dt)
        }, this.window = bt, bt
      }
    }
    var la = bt(40208),
      Ba = bt(40213);
    const Ya = 0,
      Na = 3,
      va = 4,
      Oa = 5;

    function Sa(tt, jt, bt, dt) {
      tt.drawOffset(jt, dt + Ya), jt[dt + Na] = tt.drawTime(), bt[dt + va] = tt.ring.drawStart(), bt[dt + Oa] = tt.ring.drawCount()
    }
    const Ma = `\n${Pd}\n\nconst MAX_STOPS = ${Ba.d}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Ba.d/4}>,\n\tcolor1: array<vec4f, ${Ba.d}>,\n\tcolor2: array<vec4f, ${Ba.d}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Ba.d}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Ba.d}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
    var Ha = bt(53957);
    class ca {
      constructor(tt, jt, bt, dt) {
        this.device = tt, this.system = jt, this.frameIndex = bt, this.bindings = dt, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Ha.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (tt, jt) => {
          this.device.queue.writeBuffer(this.ring, tt * Ba.h * 4, this.system.ring.records, tt * Ba.h, (jt - tt) * Ba.h)
        };
        const {
          name: qt
        } = jt;
        this.ring = tt.createBuffer({
          label: `particles-${qt}`,
          size: jt.ring.records.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.uniforms = tt.createBuffer({
          label: `particles-uniforms-${qt}`,
          size: 4 * Ba.s,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      writeUniforms(tt) {
        const jt = (0, Ha.c)(this.system, this.uniformBits, tt);
        jt && (this.uniformBits = jt, this.device.queue.writeBuffer(this.uniforms, 0, jt))
      }
      bind() {
        const {
          system: tt
        } = this, jt = this.texture;
        (0, Ha.n)(tt, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
          label: `particles-ramp-${tt.name}`,
          size: [Ba.m, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
          texture: this.ramp
        }, this.rampTexels.texels, {
          bytesPerRow: 4 * Ba.m
        }, [Ba.m, 1]));
        const bt = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
        this.bindGroup && this.boundView === jt.view && this.boundSampler === jt.sampler && this.boundRamp === bt || (this.boundView = jt.view, this.boundSampler = jt.sampler, this.boundRamp = bt, this.bindGroup = this.device.createBindGroup({
          label: `particles-${tt.name}`,
          layout: this.bindings.layout,
          entries: [{
            binding: 0,
            resource: {
              buffer: this.uniforms
            }
          }, {
            binding: 1,
            resource: {
              buffer: this.ring
            }
          }, {
            binding: 2,
            resource: jt.sampler
          }, {
            binding: 3,
            resource: jt.view
          }, {
            binding: 4,
            resource: this.bindings.rampSampler
          }, {
            binding: 5,
            resource: bt
          }]
        }))
      }
      destroy() {
        var tt;
        this.ring.destroy(), this.uniforms.destroy(), null === (tt = this.ramp) || void 0 === tt || tt.destroy()
      }
    }
    class sa {
      constructor(tt, jt) {
        this.device = tt, this.resources = jt, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, sj.e)(), this.build(), this.renderable = {
          order: 251,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (tt, jt) => (this.bindTarget(jt), {
            renderable: this.renderable,
            pipeline: Mj(this.device, jt),
            draw: tt => jt === this.preparedTarget ? this.draw(tt) : 0
          })
        }
      }
      rebind(tt) {
        this.device = tt, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
        for (const [jt, bt] of this.systems) {
          const dt = new ca(tt, jt, bt.frameIndex, this.bindings),
            qt = jt.ring.drawCount();
          qt > 0 && dt.upload(0, qt), this.systems.set(jt, dt)
        }
      }
      build() {
        const {
          device: tt
        } = this, jt = tt.createBindGroupLayout({
          label: "particles-system",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: 1,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: 2,
            visibility: GPUShaderStage.FRAGMENT,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: 3,
            visibility: GPUShaderStage.FRAGMENT,
            texture: {
              sampleType: "float"
            }
          }, {
            binding: 4,
            visibility: GPUShaderStage.FRAGMENT,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: 5,
            visibility: GPUShaderStage.FRAGMENT,
            texture: {
              sampleType: "float"
            }
          }]
        });
        this.frameLayout = tt.createBindGroupLayout({
          label: "particles-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "uniform",
              hasDynamicOffset: !0
            }
          }]
        }), this.pipelineLayout = tt.createPipelineLayout({
          bindGroupLayouts: [Yj(tt), jt, this.frameLayout]
        }), this.module = tt.createShaderModule({
          label: "particles",
          code: Ma
        });
        const bt = tt.createTexture({
          label: "particles-no-ramp",
          size: [1, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        });
        tt.queue.writeTexture({
          texture: bt
        }, new Uint8Array([255, 255, 255, 255]), {
          bytesPerRow: 4
        }, [1, 1]), this.bindings = {
          layout: jt,
          rampSampler: tt.createSampler({
            label: "particles-ramp",
            magFilter: "nearest",
            minFilter: "nearest",
            addressModeU: "repeat",
            addressModeV: "repeat"
          }),
          whiteRamp: bt.createView()
        }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
      }
      get IWt() {
        return this.systems.size
      }
      reset() {
        for (const tt of this.systems.keys()) tt.reset()
      }
      describePendingWork() {
        return (0, la.g)(this.systems.keys(), "Lite")
      }
      EX(tt, jt) {
        const bt = new la.e(tt, jt, this);
        return this.systems.set(bt, new ca(this.device, bt, this.allocateFrameIndex(), this.bindings)), bt
      }
      zjt(tt, jt) {
        for (const bt of this.systems.keys()) bt.zjt(tt, jt)
      }
      canDraw(tt) {
        const jt = this.systems.get(tt),
          bt = tt.texture ? this.resources.boundTexture(tt.texture) : null;
        if (!jt || !bt || !this.targetPipelines) return !1;
        if (jt.texture = bt, jt.pipelines.length = 0, !Kj(tt.blendMode)) return this.warnOnce(`blend:${tt.blendMode}`, `particle blend mode ${tt.blendMode} is not drawn (${tt.name})`), !0;
        const dt = (0, Ft.k)(tt.blendMode);
        for (const qt of dt) {
          const tt = this.pipelineFor(qt);
          if (!1 === tt) return jt.pipelines.length = 0, !0;
          tt && jt.pipelines.push(tt)
        }
        return jt.pipelines.length === dt.length
      }
      disposeStopped(tt) {
        tt.dispose()
      }
      remove(tt) {
        const jt = this.systems.get(tt);
        jt && (this.systems.delete(tt), jt.destroy(), this.freeFrameIndices.push(jt.frameIndex))
      }
      prepare(tt) {
        const jt = tt.animationRatio || 1;
        Hj(this.renderable._worldCenter, tt, vj), this.preparedTarget = this.target, this.draws.length = 0;
        let bt = 0;
        for (const dt of this.systems.values()) {
          const tt = dt.system;
          if (!tt.animateIfActive(jt)) continue;
          if (tt.ring.takeUploads(dt.upload), !tt.hasLiveParticles() || 0 === dt.pipelines.length) continue;
          dt.writeUniforms(this.warnOnce), dt.bind();
          const qt = 64 * dt.frameIndex;
          dt.count = tt.ring.drawCount(), Sa(tt, this.frameData, this.frameBits, qt), bt = Math.max(bt, qt + 64), this.draws.push(dt)
        }
        bt > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, bt)
      }
      draw(tt) {
        let jt = 0,
          bt = null;
        for (const dt of this.draws) {
          tt.setBindGroup(1, dt.bindGroup), tt.setBindGroup(2, this.frameBindGroup, [256 * dt.frameIndex]);
          for (const qt of dt.pipelines) qt !== bt && (tt.setPipeline(qt), bt = qt), tt.draw(4, dt.count), jt++
        }
        return jt
      }
      bindTarget(tt) {
        this.target = tt;
        const jt = `${tt._colorFormat}|${tt._depthStencilFormat}|${tt._depthCompare}|${tt._sampleCount}`;
        let bt = this.pipelines.get(jt);
        bt || (bt = new Map, this.pipelines.set(jt, bt)), this.targetPipelines = bt
      }
      pipelineFor(tt) {
        var jt;
        const bt = this.targetPipelines,
          dt = bt.get(tt);
        if (void 0 !== dt) return dt;
        bt.set(tt, null);
        const qt = this.target,
          Kt = tt === Ft.c,
          Wt = null !== (jt = qt._depthCompare) && void 0 !== jt ? jt : Nj,
          {
            device: Dt
          } = this;
        return Dt.createRenderPipelineAsync({
          label: `particles-${tt}`,
          layout: this.pipelineLayout,
          vertex: {
            module: this.module,
            entryPoint: "mainVertex"
          },
          fragment: ij({
            module: this.module,
            entryPoint: "mainFragment",
            constants: {
              MULTIPLY_PASS: Kt ? 1 : 0
            }
          }, qt, Wj((0, Ft.i)(tt))),
          primitive: {
            topology: "triangle-strip",
            cullMode: "none"
          },
          depthStencil: qt._depthStencilFormat ? {
            format: qt._depthStencilFormat,
            depthCompare: Wt,
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: qt._sampleCount
          }
        }).then((jt => {
          bt.set(tt, jt)
        }), (jt => {
          bt.set(tt, !1), console.error("Lite particle pipeline failed", jt), Jj(Dt, "particles", `blend-${tt}`, jt)
        })), null
      }
      allocateFrameIndex() {
        const tt = this.freeFrameIndices.pop();
        if (void 0 !== tt) return tt;
        const jt = this.nextFrameIndex++;
        if (64 * (jt + 1) > this.frameData.length) {
          const tt = new Float32Array(2 * this.frameData.length);
          tt.set(this.frameData), this.frameData = tt, this.frameBits = new Uint32Array(tt.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
        }
        return jt
      }
      createFrameBuffer() {
        return this.device.createBuffer({
          label: "particles-frames",
          size: this.frameData.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      createFrameBindGroup() {
        return this.device.createBindGroup({
          label: "particles-frames",
          layout: this.frameLayout,
          entries: [{
            binding: 0,
            resource: {
              buffer: this.frameBuffer,
              size: 32
            }
          }]
        })
      }
    }
    class ma {
      constructor(tt, jt, bt, dt, qt) {
        this.lite = tt, this.canvas = jt, this.info = bt, this.resources = qt, this.Pqt = !1, this.needPOTTextures = !1, this.Ntt = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
          reset: () => {
            this.lastFrameTime = null
          }
        }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = jt.width, this.renderHeight = jt.height, this.caps = {
          maxTextureSize: dt.maxTextureDimension2D,
          texture2DArrayMaxLayerCount: dt.maxTextureArrayLayers
        }
      }
      getCaps() {
        return this.caps
      }
      detach() {
        this.lite = null
      }
      rebind(tt) {
        this.lite = tt, (0, Pt.k)(tt, this.renderWidth, this.renderHeight)
      }
      getRenderWidth() {
        return this.renderWidth
      }
      getRenderHeight() {
        return this.renderHeight
      }
      getHardwareScalingLevel() {
        return 1
      }
      setSize(tt, jt) {
        if (this.renderWidth === tt && this.renderHeight === jt) return !1;
        const bt = this.renderWidth,
          dt = this.renderHeight;
        this.renderWidth = tt, this.renderHeight = jt;
        const qt = this.lite;
        if (null === qt) return !0;
        try {
          (0, Pt.k)(qt, tt, jt)
        } catch (Kt) {
          if (Kt instanceof DOMException && "InvalidStateError" === Kt.name) {
            this.renderWidth = bt, this.renderHeight = dt;
            try {
              (0, Pt.k)(qt, bt, dt)
            } catch {
              this.canvas.width = bt, this.canvas.height = dt
            }
            return console.warn("WebGPU could not allocate render targets for resize", tt, jt, Kt.message), !1
          }
          throw Kt
        }
        return !0
      }
      resize() {}
      getRenderingCanvas() {
        return this.canvas
      }
      getInfo() {
        return this.info
      }
      hN() {
        const tt = performance.now();
        this.deltaTime = null === this.lastFrameTime ? 0 : tt - this.lastFrameTime, this.lastFrameTime = tt
      }
      getDeltaTime() {
        return this.deltaTime
      }
      createCanvas(tt, jt) {
        const bt = document.createElement("canvas");
        return bt.width = tt, bt.height = jt, bt
      }
      Stt(tt, jt) {
        var bt;
        return null !== (bt = this.resources.Stt.get(tt)) && void 0 !== bt ? bt : new pj(this.resources, tt, jt)
      }
      atlasArrays(tt) {
        return this.resources.atlasArrays(tt)
      }
    }
    class ea {
      constructor() {
        this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
      }
      copyFromView(tt) {
        this.fov = tt.fov, this.nearPlane = tt.near, this.farPlane = tt.far;
        const jt = tt.worldMatrix;
        for (let bt = 0; bt < 16; bt++)
          if (this.worldMatrix[bt] !== jt[bt]) return this.worldMatrix.set(jt), void this.worldMatrixVersion++
      }
    }
    class Ua {
      constructor(tt, jt, bt, dt) {
        this.canvas = jt, this.options = bt, this.zdt = void 0, this.backendName = "WebGPU (Lite)", this.Ftt = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new ea, this.lastFrameTime = 0, this.engine = void 0, this.xT = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.refusals = void 0, this.halted = !1, this.zJ = null, this.firstTerrain = null, this.trialFrames = 0, this.install(tt);
        const {
          resources: qt,
          meshes: Kt
        } = tt;
        this.resources = qt, this.particles = tt.particles, this.zdt = new ma(tt.engine, jt, dt, tt.device.limits, qt), (0, St.E)({
          ED: tt => {
            st(tt) && qt.textureSlot(tt)
          },
          loaded: tt => st(tt) ? qt.textureLoaded(tt) : null,
          canvasUpdated: (tt, jt, bt) => {
            st(tt) && qt.canvasUpdated(tt, jt, bt)
          }
        }), this.Ftt = Kt.Ftt, this.modelMeshes = Kt.modelMeshes
      }
      get gpuDevice() {
        return this.device
      }
      get deviceLost() {
        return this.refusals.deviceLost
      }
      get terrain() {
        return this.liteTerrain
      }
      install(tt) {
        this.engine = tt.engine, this.xT = tt.xT, this.sceneTask = tt.sceneTask, this.device = tt.device, this.liteTerrain = tt.terrain, this.meshes = tt.meshes, this.sunShadow = tt.sunShadow;
        const jt = new Xt(tt.device.lost);
        this.refusals = jt, jt.deviceLost.then((() => {
          var jt;
          jt = tt.device, Qj.add(jt)
        })), tt.xT.camera = this.camera
      }
      async rebuild() {
        var tt, jt, bt, dt, qt;
        const Kt = await Za();
        this.halted = !0, this.liteTerrain.retire(), null === (tt = this.sunShadow) || void 0 === tt || tt.dispose(), this.zdt.detach();
        try {
          (0, ut.b)(this.engine)
        } catch (Jt) {
          console.warn("Lite: disposing the lost device's engine threw", Jt)
        }
        const Wt = {
            width: this.zdt.renderWidth,
            height: this.zdt.renderHeight
          },
          Dt = await Pa(this.canvas, this.options, Wt, Kt),
          Qt = zj(Dt),
          Ct = ua(Qt);
        try {
          this.resources.rebind(Dt, Qt), this.particles.rebind(Qt), this.Ftt.dropSteady();
          const tt = {
              resources: this.resources,
              particles: this.particles,
              Ftt: this.Ftt,
              modelMeshes: this.modelMeshes
            },
            jt = await ga(Dt, Qt, this.options, tt),
            bt = Ct();
          if (null !== bt) throw new Error(`WebGPU device lost while Lite was rebuilding (${bt.reason}): ${bt.message}`);
          const {
            r: dt,
            g: qt,
            b: Kt
          } = this.xT.clearColor;
          this.install(jt), this.setClearColour(dt, qt, Kt), this.zdt.rebind(Dt)
        } catch (Jt) {
          throw Qt.destroy(), Jt
        }
        return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (jt = this.zJ) || void 0 === jt || jt.resize(), null === (bt = this.zJ) || void 0 === bt || null === (dt = bt.BV) || void 0 === dt || null === (qt = dt.ZN) || void 0 === qt || qt.remeshForRendererRebuild(), {
          terrainDrawn: this.whenTerrainDrawn()
        }
      }
      whenTerrainDrawn() {
        return new Promise(((tt, jt) => {
          this.firstTerrain = {
            drawn: tt,
            failed: jt
          }
        }))
      }
      get castsEntitySunShadows() {
        var tt, jt;
        return null !== (tt = null === (jt = this.sunShadow) || void 0 === jt ? void 0 : jt.tracesEntities) && void 0 !== tt && tt
      }
      get sampleCount() {
        return this.engine.msaaSamples
      }
      attach(tt) {
        this.zJ = tt, this.modelMeshes.attach(tt.model, tt.sceneMirror);
        const jt = tt.xT;
        this.setClearColour(jt.clearColor.r, jt.clearColor.g, jt.clearColor.b), jt.draw = () => {
          this.drawFrame(tt, jt)
        }
      }
      get oJ() {
        return !this.refusals.lost && !this.halted
      }
      render(tt) {
        if (this.oJ) {
          try {
            this.zdt.hN(), tt.xT.render()
          } catch (jt) {
            throw this.refusals.frameFailed(jt), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(jt), this.firstTerrain = null), jt
          }
          this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
        }
      }
      lastFrameDrawCalls() {
        return this.engine.drawCallCount
      }
      describePendingWork() {
        var tt, jt, bt, dt;
        const qt = [...this.particles.describePendingWork(), ...null !== (tt = null === (jt = this.sunShadow) || void 0 === jt ? void 0 : jt.describePendingWork()) && void 0 !== tt ? tt : []],
          Kt = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (bt = this.terrain.sceneDepth) && void 0 !== bt && bt.compiling ? 1 : 0) + (null !== (dt = this.terrain.shadowMask) && void 0 !== dt && dt.compiling ? 1 : 0);
        Kt > 0 && qt.push(`${Kt} Lite pipelines compiling`);
        const Wt = this.terrain.buffersAwaitingVerdict;
        Wt > 0 && qt.push(`${Wt} Lite terrain buffers awaiting their out-of-memory verdict`);
        const Dt = this.resources.texturesLoading;
        return Dt > 0 && qt.push(`${Dt} Lite textures loading`), qt
      }
      prepareTexture(tt) {
        return null !== this.resources.boundTexture(tt) || this.resources.textureFailed(tt)
      }
      drawFrame(tt, jt) {
        var bt, dt, qt, Kt, Wt, Dt;
        const Qt = RD(tt);
        this.camera.copyFromView(Qt), this.setClearColour(Qt.clearColour[0], Qt.clearColour[1], Qt.clearColour[2]), null === (bt = this.sunShadow) || void 0 === bt || bt.prepare(tt.BV, Qt.eye, null !== (dt = tt.BV.JI) && void 0 !== dt ? dt : null), this.terrain.prepare(tt, Qt), null === (qt = this.terrain.sceneDepth) || void 0 === qt || qt.setPlanes(Qt.near, Qt.far), null === (Kt = this.terrain.shadowMask) || void 0 === Kt || Kt.prepare(Qt), KD(this.sceneTask), this.meshes.prepare(jt, Qt, tt.model.earthSky, null !== (Wt = tt.BV.JI) && void 0 !== Wt ? Wt : null), this.particles.prepare(Qt);
        const Ct = performance.now();
        this.resources.flushUploads(), null === (Dt = this.sunShadow) || void 0 === Dt || Dt.traceEntities(this.meshes);
        try {
          (0, Pt.g)(this.engine, this.lastFrameTime > 0 ? Ct - this.lastFrameTime : 0)
        } finally {
          this.resources.endUploadFrame()
        }
        this.lastFrameTime = Ct, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(Ct), this.firstTerrain = null)
      }
      setClearColour(tt, jt, bt) {
        const dt = this.xT.clearColor;
        dt.r = tt, dt.g = jt, dt.b = bt, dt.a = 1
      }
    }

    function Ga(tt) {
      const jt = {};
      for (const bt in tt.limits) {
        const dt = tt.limits[bt];
        "number" === typeof dt && (jt[bt] = dt)
      }
      return jt
    }
    const xa = "WebGPU device lost while Lite was starting";
    async function ha(tt, jt) {
      const bt = await Za(),
        dt = bt.info,
        qt = {
          vendor: (null === dt || void 0 === dt ? void 0 : dt.vendor) || "unknown vendor",
          renderer: (null === dt || void 0 === dt ? void 0 : dt.architecture) || "unknown renderer",
          version: (null === dt || void 0 === dt ? void 0 : dt.description) || "unknown version"
        };
      tt.style.background = "black";
      const Kt = await Pa(tt, jt, jt.bufferSize, bt),
        Wt = zj(Kt),
        Dt = ua(Wt);
      try {
        const bt = new Ua(await ga(Kt, Wt, jt, null), tt, jt, qt),
          dt = Dt();
        if (null !== dt) {
          const {
            reason: tt,
            message: jt
          } = dt;
          throw Object.assign(new Error(`${xa} (${tt}): ${jt}`), {
            fallbackReason: xa
          })
        }
        return bt
      } catch (Qt) {
        throw Wt.destroy(), null === Dt() ? Qt : (0, qD.f)(Qt, "device")
      }
    }
    async function Za() {
      const tt = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!tt) throw (0, qD.f)(new Error("No WebGPU adapter"), "no_adapter");
      return tt
    }
    async function Pa(tt, jt, bt, dt) {
      let qt;
      try {
        qt = await (0, Pt.d)(tt, {
          msaaSamples: jt.dqt ? 4 : 1,
          requiredLimits: Ga(dt),
          alphaMode: "premultiplied"
        })
      } catch (Wt) {
        throw (0, qD.f)(Wt, "#47" === (null === (Kt = Wt) || void 0 === Kt ? void 0 : Kt.message) ? "no_adapter" : "device")
      }
      var Kt;
      return null !== bt && (0, Pt.k)(qt, bt.width, bt.height), qt
    }

    function ua(tt) {
      let jt = null;
      return tt.lost.then((tt => {
        jt = tt, console.error(`WebGPU device lost (${tt.reason}): ${tt.message}`)
      })), () => jt
    }
    async function ga(tt, jt, bt, dt) {
      var qt, Kt;
      let {
        sceneDepth: Wt,
        sunShadow: Dt
      } = bt;
      const Qt = (0, gt.b)(tt),
        Ct = null !== (qt = null === dt || void 0 === dt ? void 0 : dt.resources) && void 0 !== qt ? qt : new jD(tt, jt),
        Jt = new da(jt),
        Vt = new GW(jt, Ct, (tt => function(tt, jt) {
          for (const dt of lj(tt)) {
            var bt;
            if (dt._targetSignature === jt) return null !== (bt = dt._sceneBG) && void 0 !== bt ? bt : null
          }
          return null
        }(Qt, tt)), null === dt || void 0 === dt ? void 0 : dt.Ftt, null === dt || void 0 === dt ? void 0 : dt.modelMeshes),
        pt = null !== (Kt = null === dt || void 0 === dt ? void 0 : dt.particles) && void 0 !== Kt ? Kt : new sa(jt, Ct);
      for (const nt of function(tt, jt, bt) {
          return [jt.opaqueRenderable, tt.opaqueRenderable, tt.skyLastRenderable, bt.renderable, jt.transparentRenderable, tt.transparentRenderable, tt.frontRenderable]
        }(Vt, Jt, pt)) Rj(Qt, nt);
      const It = function(tt) {
        for (const jt of lj(tt))
          if ("xT" === jt.name) return jt;
        throw new Error("Lite: the scene has no render task named scene")
      }(Qt);
      Wt && Jt.installSceneDepth(It, tt);
      const Tt = Dt ? new za(jt, Dt.entities) : null;
      return Jt.sunShadow = Tt, Tt && null !== Dt && void 0 !== Dt && Dt.entities && (Jt.shadowMask = new UD(jt, It, tt, Jt)), Vt.sunShadow = Tt, await (0, gt.f)(Qt), {
        engine: tt,
        xT: Qt,
        sceneTask: It,
        device: jt,
        terrain: Jt,
        meshes: Vt,
        sunShadow: Tt,
        resources: Ct,
        particles: pt
      }
    }
  },
  42657: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Tt,
      e: () => qt,
      f: () => dt,
      j: () => pt,
      m: () => Jt,
      n: () => ot,
      o: () => Kt,
      p: () => Dt,
      r: () => Qt,
      u: () => Wt,
      w: () => nt,
      y: () => It
    });
    const dt = 3,
      qt = 0,
      Kt = 1,
      Wt = 2,
      Dt = {
        uniform: 3,
        XV: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Qt = 10,
      Ct = "BloxdPackInputs",
      Jt = "bloxdPackInputs",
      Vt = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      pt = 80;

    function It() {
      const tt = Vt.map((tt => {
        let {
          name: jt,
          type: bt
        } = tt;
        return `    ${jt}: ${bt},\n`
      })).join("");
      return `struct ${Ct} {\n${tt}}\n@group(${dt}) @binding(${qt}) var<uniform> ${Jt}: ${Ct};\n`
    }

    function Tt(tt, jt) {
      const bt = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, pt),
        [dt, qt, Kt, Wt, Dt, Qt] = Vt;
      bt.setFloat32(dt.offset, jt.seconds, !0), bt.setUint32(qt.offset, jt.lit ? 1 : 0, !0);
      for (let Ct = 0; Ct < 3; Ct++) bt.setInt32(Kt.offset + 4 * Ct, jt.renderOffset[Ct], !0), bt.setFloat32(Wt.offset + 4 * Ct, jt.sjt[Ct], !0), bt.setFloat32(Dt.offset + 4 * Ct, jt.eyePosition[Ct], !0), bt.setFloat32(Qt.offset + 4 * Ct, jt.shadowDirection[Ct], !0)
    }

    function nt(tt) {
      const jt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, bt) => {
        let {
          id: dt,
          rotation: qt
        } = tt;
        jt[bt] = 65535 & dt | (3 & qt) << 16
      })), jt
    }
    const ot = {
      off: 0,
      strict: 1,
      allow: 2
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);