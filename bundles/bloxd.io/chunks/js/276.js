export const id = 276;
export const ids = [276];
export const modules = {
  57226: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      c: () => rb,
      e: () => Sb,
      g: () => mb
    });
    var Yb = Qb(40741),
      Vb = Qb(42390),
      Hb = Qb(42385);

    function Sb(bb, Lb, Qb, Yb) {
      const Vb = Hb.r;
      Lb.fill(0), bb.gravity.toArray(Lb, Vb.gravity), bb.colorDead.toArray(Lb, Vb.colorDead), Qb[Vb.ramp] = bb.useRampGradients ? 1 : 0;
      const Sb = bb.getColorGradients(),
        rb = wb(bb, Sb, "colour", Yb);
      Qb[Vb.colorCount] = rb;
      for (let Hb = 0; Hb < rb; Hb++) {
        var fb;
        const bb = Sb[Xb(Sb, Hb)];
        Lb[Vb.colorPositions + Hb] = bb.gradient, bb.color1.toArray(Lb, Vb.color1 + 4 * Hb), (null !== (fb = bb.color2) && void 0 !== fb ? fb : bb.color1).toArray(Lb, Vb.color2 + 4 * Hb)
      }
      const mb = bb.getVelocityGradients(),
        Ab = wb(bb, mb, "Xk", Yb);
      Qb[Vb.velocityCount] = Ab;
      for (let Hb = 0; Hb < Ab; Hb++) ab(Lb, Vb.Xk + 4 * Hb, mb[Xb(mb, Hb)]);
      const Fb = bb.useRampGradients ? bb.getColorRemapGradients() : null,
        Gb = wb(bb, Fb, "colour remap", Yb);
      Qb[Vb.remapCount] = Gb;
      for (let Hb = 0; Hb < Gb; Hb++) ab(Lb, Vb.remap + 4 * Hb, Fb[Xb(Fb, Hb)])
    }

    function rb() {
      return {
        key: [],
        texels: new Uint8Array(4 * Hb.m)
      }
    }
    const fb = [];

    function mb(bb, Lb) {
      return Ab(bb, fb), !ib(fb, Lb.key) && (Lb.key.length = 0, Lb.key.push(...fb), Lb.key.length > 0 && function(bb, Lb) {
        for (let Qb = 0; Qb < Hb.m; Qb++) Vb.j.GetCurrentGradient(Qb / Hb.m, bb, ((bb, Lb, Qb) => {
          Yb.Color3.LerpToRef(bb.color, Lb.color, Qb, Fb)
        })), Lb[4 * Qb] = 255 * Fb.r, Lb[4 * Qb + 1] = 255 * Fb.g, Lb[4 * Qb + 2] = 255 * Fb.b, Lb[4 * Qb + 3] = 255
      }(bb.getRampGradients(), Lb.texels), !0)
    }

    function Ab(bb, Lb) {
      Lb.length = 0;
      const Qb = bb.useRampGradients ? bb.getRampGradients() : null;
      if (null !== Qb && void 0 !== Qb && Qb.length) {
        Lb.push(Qb.length);
        for (const bb of Qb) Lb.push(bb.gradient, bb.color.r, bb.color.g, bb.color.b)
      }
    }
    const Fb = new Yb.Color3;

    function wb(bb, Lb, Qb, Yb) {
      return Lb ? Lb.length > Hb.c ? (Yb(`particleStops:${Qb}`, `GPU particles use the first 2 and last ${Hb.c-2} of more than ${Hb.c} ${Qb} gradient stops (${bb.name})`), Hb.c) : Lb.length : 0
    }

    function Xb(bb, Lb) {
      return Lb < 2 || bb.length <= Hb.c ? Lb : bb.length - Hb.c + Lb
    }
    const Gb = new Float32Array(Hb.p),
      Tb = new Uint32Array(Gb.buffer);

    function kb(bb, Lb, Qb) {
      return Sb(bb, Gb, Tb, Qb), Lb && ib(Tb, Lb) ? null : Tb.slice()
    }

    function ib(bb, Lb) {
      if (bb.length !== Lb.length) return !1;
      for (let Qb = 0; Qb < bb.length; Qb++)
        if (bb[Qb] !== Lb[Qb]) return !1;
      return !0
    }

    function ab(bb, Lb, Qb) {
      var Yb;
      bb[Lb] = Qb.gradient, bb[Lb + 1] = Qb.factor1, bb[Lb + 2] = null !== (Yb = Qb.factor2) && void 0 !== Yb ? Yb : Qb.factor1
    }
  },
  45262: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      const Yb = Lb * Lb * 4,
        Vb = bb[0].layers,
        Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
        Sb = new Uint8Array(Hb * Yb);
      bb.forEach(((Lb, Qb) => {
        const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
        Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
      }));
      const rb = Math.max(1, Math.min(Hb, Qb || Hb));
      if (rb === Hb) return [{
        pixels: Sb,
        layers: Hb
      }];
      const fb = [];
      for (let mb = 0; mb < Hb; mb += rb) {
        const bb = Math.min(Hb, mb + rb);
        fb.push({
          pixels: Sb.slice(mb * Yb, bb * Yb),
          layers: bb - mb
        })
      }
      return fb
    }
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Hb
    });
    const Vb = new WeakMap;

    function Hb(bb, Lb, Qb) {
      var Yb, Hb;
      const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
      Vb.set(bb, Sb);
      const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
      Sb.set(Lb[0], rb);
      const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
      if (fb) return fb.built;
      const mb = {
        urls: [...Lb],
        built: Qb()
      };
      return rb.push(mb), mb.built.catch((() => {
        rb.splice(rb.indexOf(mb), 1)
      })), mb.built
    }
  },
  57223: (bb, Lb, Qb) => {
    function Yb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Lb = new Set;
      return (Qb, Yb) => {
        Lb.has(Qb) || (Lb.add(Qb), console.warn(bb + Yb))
      }
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  57273: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      createLiteRendererAsync: () => UA,
      liteBabylonBackend: () => tb,
      setPipelineFailureHook: () => rL
    });
    var Yb = Qb(40741),
      Vb = Qb(41076),
      Hb = Qb(41502),
      Sb = Qb(40806),
      rb = Qb(41512);
    class fb extends rb.d {
      constructor() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        super(...Lb), this.color = new Yb.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Lb[0].N_().getUniqueId(),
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
          needAlphaBlendingForMesh: bb => bb.visibility < 1 || bb.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const mb = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Ab = bb => 1 << mb.indexOf(bb),
      Fb = Ab("VERTEXCOLOR"),
      wb = Ab("INSTANCES"),
      Xb = Ab("THIN_INSTANCES"),
      Gb = Ab("INSTANCESCOLOR"),
      Tb = Ab("FOG"),
      kb = Ab("LITE_FRONT_LAYER");

    function ib(bb, Lb, Qb, Yb) {
      let Vb = 0;
      return bb.isVerticesDataPresent("color") && (Vb |= Fb), "none" !== Lb && (Vb |= wb), "thin" === Lb && (Vb |= Xb, bb.isVerticesDataPresent("instanceColor") && (Vb |= Gb)), Yb.fogEnabled && bb.applyFog && 0 !== Yb.fogMode && (Vb |= Tb), Qb >= 1 && (Vb |= kb), Vb
    }

    function ab(bb, Lb) {
      bb.updateColor4("color", Lb.color, Lb.alpha)
    }
    var lb = Qb(41437),
      Nb = Qb(40872);
    var sb = Qb(40822),
      xb = Qb(40765),
      zb = Qb(41420),
      Pb = Qb(41432),
      gb = Qb(40792),
      Jb = Qb(40800),
      eb = Qb(40811);
    const Kb = xb.d.GLSL;
    class pb {
      constructor(bb, Lb) {
        this.name = bb, this.hT = Lb, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.x_ = {
          addOnce: bb => {
            this.disposers.push(bb)
          }
        }, this.uniqueId = Lb.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      N_() {
        return this.hT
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
      needAlphaBlendingForMesh(bb) {
        return (0, gb.X)(this.model, bb.visibility, bb.hasVertexAlpha)
      }
      needAlphaTestingForMesh(bb) {
        return (0, gb.Z)(this.model, bb.visibility, bb.hasVertexAlpha)
      }
      dispose() {
        (0, Nb.n)(this);
        for (const bb of this.disposers.splice(0)) bb()
      }
      get model() {
        return (0, gb.cb)(this)
      }
    }
    const Mb = new WeakSet;

    function ob(bb) {
      return Mb.has(bb)
    }

    function jb(bb) {
      Mb.add(bb)
    }
    const Ib = {
      create: (bb, Lb) => ((0, sb.n)(bb, new pb(bb.name, Lb)), Jb.b.defines()),
      write: () => {},
      addFeature: (bb, Lb) => {
        const Qb = bb.mirror;
        Lb.feature === Pb.g && Lb.state.dirLightCount > 0 && (bb.disableLighting = !0, (0, gb.bb)(bb)), "BLOXD_LIGHTING" in Lb.defines && (0, Nb.j)(Qb), Lb.feature === zb.f && ((0, lb.g)(Lb.state, Kb), function(bb, Lb) {
          const Qb = bb.N_().MG();
          setTimeout((() => {
            Qb.atlasArrays(Lb.sources).then((Qb => {
              (0, lb.b)(bb, Lb, Qb.map((bb => ({
                atlas: bb,
                layers: bb.layers
              }))), Qb[0].layerWidth, Kb)
            })).catch((bb => {
              console.error("Failed to build the atlas's texture arrays", bb)
            }))
          }))
        }(Qb, Lb.state))
      },
      texture: (bb, Lb, Qb) => {
        let {
          data: Yb,
          sets: Vb
        } = Qb;
        var Hb;
        (jb(bb), Yb) && (bb.uvSet = null !== (Hb = null === Vb || void 0 === Vb ? void 0 : Vb.coordinatesIndex) && void 0 !== Hb ? Hb : 0, (0, sb._)(bb.matrix, null !== Vb && void 0 !== Vb ? Vb : {}))
      },
      cube: jb,
      canvas: (bb, Lb, Qb) => {
        let {
          width: Yb,
          height: Vb,
          mipmaps: Hb,
          samplingMode: Sb = eb.k.trilinear,
          hasAlpha: rb = !1,
          wrap: fb = eb.d.clamp
        } = Qb;
        const mb = function(bb) {
            return bb.getContext("2d", {
              willReadFrequently: !0
            }), bb
          }(bb.MG().createCanvas(Yb, Vb)),
          Ab = new eb.n("2d", {
            kind: "canvas",
            width: Yb,
            height: Vb,
            canvas: mb
          }, {
            samplingMode: Sb,
            wrapU: fb,
            wrapV: fb,
            noMipmap: !Hb,
            invertY: !0
          });
        return Ab.hasAlpha = rb, jb(Ab), Ab
      }
    };
    var Eb = Qb(40886),
      Ob = Qb(40655);
    class Bb {
      constructor(bb, Lb, Qb) {
        this.engine = bb, this.clearColor = Lb, this.ambientColor = Qb, this.onBeforeRenderObservable = new Ob.c, this.onBeforeCameraRenderObservable = new Ob.c, this.onAfterRenderObservable = new Ob.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.YC = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      MG() {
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
      addPendingData(bb) {
        this.pending.push(bb)
      }
      removePendingData(bb) {
        const Lb = this.pending.indexOf(bb); - 1 !== Lb && this.pending.splice(Lb, 1)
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

    function hb() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const tb = {
      eSb: hb,
      nAb: (bb, Lb) => {
        const Qb = new Bb(bb.engine, Yb.c.FromArray(Lb.clearColor), Yb.Color3.FromArray(Lb.ambientColor));
        (0, Sb.b)(Ib, Qb), bb.hT = Qb,
          function(bb, Lb) {
            const Qb = Object.assign((0, Eb.g)(bb, "camera"), {
              layerMask: 268435455
            });
            bb.model.nodes.setWorldSource(Qb.row, bb.model.view.worldMatrix), bb.camera = Lb.activeCamera = Qb
          }(bb, Qb), (0, Vb.j)(bb, ((bb, Lb, Qb) => (0, Hb.i)(bb, Lb, Qb, rb.d)))
      },
      WAb: () => {},
      setBabylonFog: () => {},
      RAb: hb,
      YFb: () => {},
      linesFromArrays: (bb, Lb, Qb) => (0, Hb.i)(bb, Lb, Qb, fb),
      tT: () => {},
      QFb: hb
    };
    var Cb = Qb(57331),
      qb = Qb(57344),
      ub = Qb(57355);
    class cb {
      constructor(bb) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Lb = new Promise((bb => {
          this.refused = bb
        }));
        this.deviceLost = Promise.race([bb, Lb]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(bb) {
        (function(bb) {
          const {
            name: Lb,
            message: Qb
          } = null !== bb && void 0 !== bb ? bb : {};
          return "InvalidStateError" === Lb && "string" === typeof Qb && Qb.startsWith("GPUDevice.")
        })(bb) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: bb.message,
          framesRefused: !0
        }))
      }
    }
    var yb = Qb(45262),
      Wb = Qb(42398);

    function Db(bb) {
      return Math.max(4, 4 * Math.ceil(bb / 4))
    }

    function Ub(bb, Lb, Qb, Yb) {
      const Vb = bb.createBuffer({
        label: Yb,
        size: Db(Lb.byteLength),
        usage: Qb,
        mappedAtCreation: !0
      });
      return new Uint8Array(Vb.getMappedRange(), 0, Lb.byteLength).set(new Uint8Array(Lb.buffer, Lb.byteOffset, Lb.byteLength)), Vb.unmap(), Vb
    }

    function Zb(bb, Lb) {
      return Math.floor(Math.log2(Math.max(bb, Lb))) + 1
    }

    function nb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.createTexture({
          label: Hb,
          size: {
            width: Qb,
            height: Yb,
            depthOrArrayLayers: Vb
          },
          format: "rgba8unorm",
          mipLevelCount: Zb(Qb, Yb),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        rb = (Lb, Qb, Yb, Hb) => {
          bb.queue.writeTexture({
            texture: Sb,
            mipLevel: Qb
          }, Lb, {
            bytesPerRow: 4 * Yb,
            rowsPerImage: Hb
          }, {
            width: Yb,
            height: Hb,
            depthOrArrayLayers: Vb
          })
        };
      rb(Lb, 0, Qb, Yb);
      let fb = 1;
      for (const mb of function*(bb, Lb, Qb, Yb) {
          let Vb = bb,
            Hb = Lb,
            Sb = Qb;
          for (; Hb > 1 || Sb > 1;) {
            const bb = Math.max(1, Hb >> 1),
              Lb = Math.max(1, Sb >> 1),
              Qb = new Uint8Array(bb * Lb * Yb * 4),
              rb = 4 * Hb;
            let fb = 0;
            for (let mb = 0; mb < Yb; mb++) {
              const Yb = mb * rb * Sb;
              for (let mb = 0; mb < Lb; mb++) {
                const Lb = Yb + Math.min(2 * mb, Sb - 1) * rb,
                  Ab = Yb + Math.min(2 * mb + 1, Sb - 1) * rb;
                for (let Yb = 0; Yb < bb; Yb++) {
                  const bb = 4 * Math.min(2 * Yb, Hb - 1),
                    Sb = 4 * Math.min(2 * Yb + 1, Hb - 1);
                  for (let Yb = 0; Yb < 4; Yb++) Qb[fb++] = Vb[Lb + bb + Yb] + Vb[Lb + Sb + Yb] + Vb[Ab + bb + Yb] + Vb[Ab + Sb + Yb] + 2 >> 2
                }
              }
            }
            yield {
              data: Qb,
              width: bb,
              height: Lb
            }, Vb = Qb, Hb = bb, Sb = Lb
          }
        }(Lb, Qb, Yb, Vb)) rb(mb.data, fb++, mb.width, mb.height);
      return Sb
    }
    const vb = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function Rb(bb) {
      if (bb.startsWith("data:")) {
        const Lb = bb.search(/[;,]/);
        return `data:${Lb>5?bb.slice(5,Lb):""} URL of ${bb.length} characters`
      }
      return bb.length > 80 ? `${bb.slice(0,80)}...` : bb
    }
    async function db(bb) {
      const Lb = await fetch(bb);
      if (!Lb.ok) throw new Error(`${Rb(bb)}: ${Lb.status} ${Lb.statusText}`);
      return createImageBitmap(await Lb.blob(), vb)
    }
    async function bL(bb) {
      const Lb = await db(bb),
        Qb = new OffscreenCanvas(Lb.width, Lb.height),
        Yb = Qb.getContext("2d", {
          willReadFrequently: !0
        });
      if (!Yb) throw new Error("No 2D context to decode an image");
      Yb.drawImage(Lb, 0, 0);
      const {
        data: Vb
      } = Yb.getImageData(0, 0, Lb.width, Lb.height);
      return Lb.close(), {
        pixels: new Uint8Array(Vb.buffer, Vb.byteOffset, Vb.byteLength),
        width: Qb.width,
        height: Qb.height
      }
    }

    function LL(bb, Lb) {
      return (0, yb.e)(bb, Lb.urls, (async () => {
        const Qb = await Promise.all(Lb.urls.map((async (bb, Qb) => {
            var Yb, Vb, Hb, Sb, rb;
            return null !== (Sb = null !== (Vb = null === (Hb = Lb.pixels) || void 0 === Hb ? void 0 : Hb[Qb]) && void 0 !== Vb ? Vb : null, rb = Lb.layerWidth, Yb = null !== Sb && void 0 !== Sb && Sb.byteLength && rb && Sb.byteLength % (rb * rb * 4) === 0 ? {
              pixels: Sb,
              layerWidth: rb,
              layers: Sb.byteLength / (rb * rb * 4)
            } : null) && void 0 !== Yb ? Yb : await async function(bb) {
              const {
                pixels: Lb,
                width: Qb
              } = await bL(bb);
              return {
                pixels: Lb,
                layerWidth: Qb,
                layers: Lb.byteLength / (Qb * Qb * 4)
              }
            }(bb)
          }))),
          Yb = Qb[0].layerWidth;
        return (0, yb.b)(Qb, Yb, bb.limits.maxTextureArrayLayers).map(((Qb, Vb) => {
          let {
            pixels: Hb,
            layers: Sb
          } = Qb;
          return {
            texture: nb(bb, Hb, Yb, Yb, Sb, `atlas-${Vb}-${Rb(Lb.urls[0])}`),
            layerWidth: Yb,
            layers: Sb
          }
        }))
      }))
    }
    const QL = new Map([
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
      YL = new Map([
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

    function VL(bb) {
      for (const Lb of (0, Wb.n)(bb))
        if (!YL.has((0, Wb.j)(Lb))) return !1;
      return !0
    }

    function HL(bb) {
      const Lb = YL.get(bb);
      if (!Lb) return null;
      const [Qb, Yb, Vb] = Lb;
      return {
        srcFactor: QL.get(Qb),
        dstFactor: QL.get(Yb),
        operation: Vb
      }
    }
    let SL = null;

    function rL(bb) {
      SL = bb
    }
    const fL = new WeakSet;

    function mL(bb) {
      return fL.has(bb)
    }

    function AL(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Hb;
      mL(bb) || (null === (Hb = SL) || void 0 === Hb || Hb(Lb, Qb, Yb, Vb))
    }
    class FL {
      constructor(bb) {
        this.resources = bb, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let Lb = 0; Lb < 4; Lb++) this.inputs[`world${Lb}`] = new GL(this.matrixKey, 16 * Lb, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(bb, Lb) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, bb, !0), Lb && this.resources.vertexBufferCreated(this.attributesKey, Lb, !0)
      }
    }
    class wL extends FL {
      constructor(bb, Lb, Qb) {
        super(bb), this.mesh = Lb, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const Yb = this.inputs;
        let Vb = 0;
        for (const {
            size: Sb
          }
          of Qb) Vb += Sb;
        for (const {
            name: Sb,
            offset: rb,
            size: fb,
            type: mb
          }
          of Qb) Yb[Sb] = new GL(this.attributesKey, 4 * rb, 4 * Vb, fb, !0, mb);
        this.rowStride = Vb, bb.HYb.set(Lb, this);
        const Hb = Lb.isVerticesDataPresent;
        Lb.isVerticesDataPresent = (bb, Qb) => bb in Yb || Hb.call(Lb, bb, Qb)
      }
      attach(bb, Lb) {
        this.matrices = bb, this.attributes = Lb, this.bind(bb, Lb), this.mirror(bb, bb.length, bb.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      BYb(bb) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, bb ? 64 * bb : void 0)
      }
      hYb() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(bb, Lb) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * bb, 16 * Lb)
      }
      attributeRows(bb, Lb) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, bb * this.rowStride, Lb * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(bb, Lb, Qb) {
        const Yb = this.mesh._thinInstanceDataStorage;
        Yb.matrixData = bb, Yb.matrixBufferSize = Lb, Yb.worldMatrices = null, Yb.instancesCount = Qb
      }
    }
    class XL extends FL {
      constructor(bb, Lb, Qb) {
        var Yb, Vb, Hb, Sb;
        super(bb), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.interleavedKinds) && void 0 !== Yb ? Yb : null, this.offsets = null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.interleavedOffsets) && void 0 !== Vb ? Vb : [], this.rowStride = null !== (Hb = null === Qb || void 0 === Qb ? void 0 : Qb.interleavedRowStride) && void 0 !== Hb ? Hb : 0, null === (Sb = this.layout) || void 0 === Sb || Sb.forEach(((bb, Lb) => {
          this.inputs[bb] = new GL(this.attributesKey, 4 * this.offsets[Lb], 4 * this.rowStride, Qb.strides[bb])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), bb.batchUploads.set(Lb, this), Lb.x_.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(bb) {
        const Lb = this.packedBatch;
        return Lb.renderSelf ? 0 === bb ? this.packedSource : Lb.instances[bb - 1] : Lb.instances[bb]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(bb, Lb, Qb, Yb) {
        const Vb = (Lb.renderSelf ? 1 : 0) + Lb.rows.length;
        if (this.frame = Yb, this.count = Vb, this.packedSource = bb, this.packedBatch = Lb, 0 === Vb) return;
        if (bb.getWorldMatrix(), 16 * Vb > this.matrices.length) {
          let bb = this.matrices.length / 16;
          for (; bb < Vb;) bb *= 2;
          this.matrices = new Float32Array(16 * bb), this.attributes &&= new Float32Array(bb * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Hb = 0;
        Lb.renderSelf && this.packRow(Hb++, bb, Lb.row, Qb);
        for (let Sb = 0; Sb < Lb.rows.length; Sb++) this.packRow(Hb++, Lb.instances[Sb], Lb.rows[Sb], Qb);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * Vb), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, Vb * this.rowStride)
      }
      packRow(bb, Lb, Qb, Yb) {
        const Vb = this.matrices;
        if (Qb < 0) Vb.set(Lb.getWorldMatrix().m, 16 * bb);
        else
          for (let mb = 0; mb < 16; mb++) Vb[16 * bb + mb] = Yb[16 * Qb + mb];
        const Hb = this.attributes;
        if (!Hb) return;
        const Sb = Lb.o9,
          rb = this.layout;
        for (let mb = 0; mb < rb.length; mb++) {
          var fb;
          const Lb = null !== (fb = Sb[rb[mb]]) && void 0 !== fb ? fb : 0,
            Qb = bb * this.rowStride + this.offsets[mb];
          Lb.toArray ? Lb.toArray(Hb, Qb) : Lb.copyToArray ? Lb.copyToArray(Hb, Qb) : Hb[Qb] = Lb
        }
      }
    }
    class GL {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = bb, this.byteOffset = Lb, this.byteStride = Qb, this.size = Yb, this.instanced = Vb, this.type = Hb, this.normalized = Sb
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
    const TL = "CANVAS_ALPHA_ONE",
      kL = `override ${TL}: bool = false;`,
      iL = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function aL(bb, Lb, Qb) {
      var Yb;
      let Vb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : iL;
      const Sb = null !== (Yb = Lb._colorFormat) && void 0 !== Yb ? Yb : "bgra8unorm",
        rb = Vb ? 15 : 0;
      return Qb ? {
        ...bb,
        targets: [{
          format: Sb,
          blend: {
            color: Qb,
            alpha: Hb
          },
          writeMask: rb
        }]
      } : {
        ...bb,
        constants: {
          ...bb.constants,
          [TL]: 1
        },
        targets: [{
          format: Sb,
          writeMask: rb
        }]
      }
    }

    function lL(bb, Lb) {
      bb._renderables.push(Lb)
    }

    function NL(bb) {
      return bb._device
    }

    function sL(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = bb._frameGraph) || void 0 === Qb ? void 0 : Qb._tasks) && void 0 !== Lb ? Lb : []
    }

    function xL(bb) {
      return bb._currentEncoder
    }

    function zL(bb) {
      return bb.createBindGroupLayout({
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
    const PL = "greater-equal",
      gL = 2e5,
      JL = 1e5,
      eL = new WeakMap;

    function KL(bb, Lb) {
      let Qb = eL.get(bb);
      if (!Qb) {
        Qb = {
          module: bb.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, eL.set(bb, Qb)
      }
      const Yb = `${Lb._colorFormat}|${Lb._depthStencilFormat}|${Lb._sampleCount}`;
      let Vb = Qb.pipelines.get(Yb);
      if (!Vb) {
        var Hb;
        const {
          module: Sb
        } = Qb;
        Vb = bb.createRenderPipeline({
          label: `placeholder ${Yb}`,
          layout: bb.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Sb,
            entryPoint: "v"
          },
          fragment: {
            module: Sb,
            entryPoint: "f",
            targets: [{
              format: null !== (Hb = Lb._colorFormat) && void 0 !== Hb ? Hb : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Lb._depthStencilFormat ? {
            format: Lb._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Lb._sampleCount
          }
        }), Qb.pipelines.set(Yb, Vb)
      }
      return Vb
    }

    function pL(bb, Lb, Qb) {
      const Yb = Lb.eye,
        Vb = Lb.viewMatrix;
      bb[0] = Yb[0] + Vb[2] * Qb, bb[1] = Yb[1] + Vb[6] * Qb, bb[2] = Yb[2] + Vb[10] * Qb
    }
    var ML = Qb(41546),
      oL = Qb(57223),
      jL = Qb(40775),
      IL = Qb(39531),
      EL = Qb(42430);
    const OL = Math.PI,
      BL = OL / 1.95,
      hL = [5e-4 / 94, 125e-7, 5e-4 / 18],
      tL = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((bb => {
        let [Lb, Qb] = bb;
        return .434 * OL * Math.pow(2 * OL / Lb, 2) * Qb
      }));

    function CL(bb, Lb, Qb) {
      const {
        up: Yb,
        mieDirectionalG: Vb
      } = bb, Hb = 1 - cL(1 - Math.exp(Lb[1] / 45e4), 0, 1), Sb = bb.rayleigh - (1 - Hb), rb = Math.hypot(Lb[0], Lb[1], Lb[2]), fb = rb > 0 ? 1 / rb : 0, mb = Qb.sunDir;
      for (let Xb = 0; Xb < 3; Xb++) mb[Xb] = Lb[Xb] * fb;
      const Ab = mb[0] * Yb[0] + mb[1] * Yb[1] + mb[2] * Yb[2],
        Fb = 1e3 * Math.max(0, 1 - Math.exp(-(BL - Math.acos(cL(Ab, -1, 1))) / 1.5));
      Qb.sunE = Fb;
      const wb = .2 * bb.turbidity * 1e-17 * bb.mieCoefficient;
      for (let Xb = 0; Xb < 3; Xb++) {
        const bb = hL[Xb] * Sb,
          Lb = tL[Xb] * wb,
          Yb = Fb / (bb + Lb);
        Qb.inScatterR[Xb] = bb * Yb, Qb.inScatterM[Xb] = Lb * Yb, Qb.extinctionBeta[Xb] = 8400 * bb + 1250 * Lb
      }
      return Qb.sunsetMix = cL(Math.pow(1 - Ab, 5), 0, 1), Qb.sunDiscE = 19e3 * Fb, Qb.mieScale = (1 - Vb * Vb) / (4 * OL), Qb.mieBase = 1 + Vb * Vb, Qb.mieSlope = 2 * Vb, Qb
    }
    const qL = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const uL = 1 / function(bb) {
      const {
        A: Lb,
        B: Qb,
        C: Yb,
        D: Vb,
        E: Hb,
        F: Sb
      } = qL;
      return (bb * (Lb * bb + Yb * Qb) + Vb * Hb) / (bb * (Lb * bb + Qb) + Vb * Sb) - Hb / Sb
    }(1e3);

    function cL(bb, Lb, Qb) {
      return Math.min(Math.max(bb, Lb), Qb)
    }
    const yL = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      WL = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${yL};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      DL = WL.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function UL(bb, Lb) {
      return Lb ? `${Lb}${bb[0].toUpperCase()}${bb.slice(1)}` : bb
    }

    function ZL(bb) {
      return WL.replace(new RegExp(`\\b(${DL.join("|")})\\b`, "g"), (Lb => UL(Lb, bb)))
    }

    function nL(bb, Lb, Qb) {
      return {
        position: Lb,
        exposure: `${bb}.exposure`,
        turbidity: `${bb}.turbidity`,
        rayleigh: `${bb}.rayleigh`,
        zenithOffset: `${bb}.zenithOffset`,
        tint: Qb
      }
    }
    const vL = [128, 64],
      RL = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function dL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !Yb;
      const Hb = bb => UL(bb, Yb),
        {
          position: Sb,
          exposure: rb,
          turbidity: fb,
          rayleigh: mb,
          zenithOffset: Ab,
          tint: Fb
        } = Lb,
        wb = `let radiance = ${Hb("earthSkyRadiance")}(${Hb("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${Ab}), ${bb}.sun, ${bb}.up, ${fb}, ${mb}, ${bb}.mieStrength, ${bb}.mieFocus));`;
      if (!Vb) return `\tlet toSky = ${Sb} - ${bb}.viewFrom;\n\t${wb}\n\t${Qb} = ${Hb("earthSkyColour")}(radiance, ${rb}) * ${Fb};\n`;
      const [Xb, Gb] = vL, {
        texture: Tb,
        sampler: kb
      } = !0 === Vb ? RL : Vb;
      return `\tlet toSky = ${Sb} - ${bb}.viewFrom;\n\tlet cosTheta = dot(toSky, ${bb}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${Ab};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${bb}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${Tb}, ${kb}, (uv * vec2f(${Xb-1}.0, ${Gb-1}.0) + 0.5) / vec2f(${Xb}.0, ${Gb}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Hb("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${wb}\n\t\tlutColour = ${Hb("earthSkyColour")}(radiance, ${rb});\n\t}\n\t${Qb} = lutColour * ${Fb};\n`
    }

    function bQ(bb, Lb) {
      return `fn ${bb}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Lb}.y;\n\tlet fogEnd = ${Lb}.z;\n\tlet fogDensity = ${Lb}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Lb}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${Lb}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${Lb}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var LQ = Qb(8663);
    const QQ = new Map([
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

    function YQ(bb, Lb) {
      const Qb = new Map;
      let Yb = 0;
      const Vb = [],
        Hb = [],
        Sb = [];
      for (const mb of Lb) {
        var rb, fb;
        const Lb = null !== (rb = mb.type.trim().split(/\s+/).pop()) && void 0 !== rb ? rb : mb.type,
          Ab = QQ.get(Lb);
        if (!Ab) throw new Error(`Lite: no uniform layout for ${mb.name}: ${mb.type}`);
        const Fb = null !== (fb = mb.arraySize) && void 0 !== fb ? fb : 0,
          wb = Fb ? 4 : Ab.align;
        Yb = Math.ceil(Yb / wb) * wb;
        const Xb = Fb ? 4 * Math.ceil(Ab.floats / 4) : Ab.floats;
        if (Qb.set(mb.name, {
            offset: Yb,
            floats: Ab.floats,
            arraySize: Fb,
            stride: Xb
          }), Fb && Ab.floats <= 2) {
          const Lb = `${bb}_${Sb.length}_strided`;
          Hb.push(`struct ${Lb} {\n\t@size(16) el: ${Ab.wgsl},\n}`), Sb.push(mb.name), Vb.push(`\t@align(16) ${mb.name}: array<${Lb}, ${Fb}>,`)
        } else Fb ? Vb.push(`\t@align(16) ${mb.name}: array<${Ab.wgsl}, ${Fb}>,`) : Vb.push(`\t${mb.name}: ${Ab.wgsl},`);
        Yb += Fb ? Xb * Fb : Ab.floats
      }
      return {
        slots: Qb,
        floats: Math.max(4, 4 * Math.ceil(Yb / 4)),
        wgsl: `${Hb.join("\n")}\nstruct ${bb} {\n${Vb.join("\n")}\n}\n`,
        stridedArrays: Sb
      }
    }
    const VQ = [{
        name: "fogColour",
        type: "vec3"
      }, {
        name: "sunOpacity",
        type: "float"
      }, {
        name: "skyLightColour",
        type: "vec3"
      }, {
        name: "moonOpacity",
        type: "float"
      }, {
        name: "ambientLightColour",
        type: "vec3"
      }, {
        name: "starOpacity",
        type: "float"
      }],
      HQ = "BloxdSpSkyUniforms",
      SQ = [{
        name: "viewFrom",
        type: "vec3"
      }, {
        name: "zenithOffset",
        type: "vec3"
      }, {
        name: "up",
        type: "vec3"
      }, {
        name: "sun",
        type: "vec3"
      }, {
        name: "tint",
        type: "vec3"
      }, {
        name: "exposure",
        type: "float"
      }, {
        name: "turbidity",
        type: "float"
      }, {
        name: "rayleigh",
        type: "float"
      }, {
        name: "mieStrength",
        type: "float"
      }, {
        name: "mieFocus",
        type: "float"
      }, {
        name: "fogOn",
        type: "float"
      }, {
        name: "boxCentre",
        type: "vec3"
      }, {
        name: "boxHalf",
        type: "float"
      }, {
        name: "clear",
        type: "vec3"
      }, {
        name: "kind",
        type: "float"
      }, {
        name: "cubeMatrix",
        type: "mat4"
      }, {
        name: "cubeLevel",
        type: "float"
      }, {
        name: "cubeOppositeZ",
        type: "float"
      }, {
        name: "cubeLuminance",
        type: "float"
      }, {
        name: "fogInfos",
        type: "vec4"
      }, ...VQ],
      rQ = YQ(HQ, [...SQ, {
        name: "sunDir",
        type: "vec3"
      }]),
      fQ = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      mQ = 0,
      AQ = 1,
      FQ = 2,
      wQ = "bloxdSpSky",
      XQ = "bloxdSpScatter",
      GQ = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function TQ(bb, Lb) {
      const Qb = `${IL.m}.lit != 0u`,
        Yb = {
          ...Lb,
          luminance: `${bb}.exposure`,
          turbidity: `${bb}.turbidity`,
          rayleigh: `${bb}.rayleigh`,
          yCameraOffset: `${bb}.zenithOffset.y`,
          fogColour: `${bb}.fogColour`,
          sunOpacity: `${bb}.sunOpacity`,
          moonOpacity: `${bb}.moonOpacity`,
          starOpacity: `${bb}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${bb}.skyLightColour, ${Qb})`,
          ambientLightColour: `select(vec3f(1.0), ${bb}.ambientLightColour, ${Qb})`
        };
      return `BloxdSkyIn(${GQ.map((bb=>Yb[bb])).join(", ")})`
    }

    function kQ(bb, Lb, Qb) {
      const Yb = function(bb, Lb) {
          return {
            position: `${bb}.position`,
            exposure: `${bb}.luminance`,
            turbidity: `${bb}.turbidity`,
            rayleigh: `${bb}.rayleigh`,
            zenithOffset: `vec3f(${Lb}.zenithOffset.x, ${bb}.yCameraOffset, ${Lb}.zenithOffset.z)`,
            tint: `${bb}.tint`
          }
        }("bloxdSpIn", bb),
        Vb = nL(bb, Yb.position, Yb.tint),
        Hb = Object.keys(Yb).filter((bb => Yb[bb] !== Vb[bb])).map((bb => `all(vec3f(${Yb[bb]}) == vec3f(${Vb[bb]}))`)),
        Sb = dL(bb, Vb, "let bloxdSpPlain", !0 === Qb ? "" : Lb, Qb);
      return `fn ${LQ.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Hb.join(" && ")}) {\n${Sb.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${dL(bb,Yb,"let bloxdSpColour",Lb)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const iQ = "bloxdSpSkyPixel";

    function aQ(bb, Lb) {
      return bb ? `\n\t${iQ} = ${Lb};\n` : ""
    }
    const lQ = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${wQ}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${wQ}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${wQ}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${wQ}.cubeLevel;\n`;

    function NQ(bb, Lb) {
      if (!bb) return "";
      const Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!Lb) return `fn ${LQ.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${LQ.g}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${Qb}`;
      const Yb = IL.h,
        Vb = IL.x,
        Hb = wQ;
      return `${rQ.wgsl}@group(${Yb}) @binding(${Vb.lookup}) var ${fQ.texture}: texture_2d<f32>;\n@group(${Yb}) @binding(${Vb.lookupSampler}) var ${fQ.sampler}: sampler;\n@group(${Yb}) @binding(${Vb.uniform}) var<uniform> ${Hb}: ${HQ};\n@group(${Yb}) @binding(${Vb.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${Yb}) @binding(${Vb.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${iQ}: vec2f;\n${ZL(XQ)}${bQ("bloxdSpSkyFog",`${Hb}.fogInfos`)}\n${kQ(wQ,XQ,fQ)}${Qb}fn ${LQ.g}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Hb}.kind == ${AQ}.0) {\n${function(bb){return`\t\tlet bloxdSpFrom = ${wQ}.viewFrom - ${wQ}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${wQ}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${wQ}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${TQ(wQ,{position:`${wQ}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:iQ,tint:`${wQ}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${bb}(bloxdSpIn).colour;\n`}(bb)}\t}\n\tif (${Hb}.kind == ${FQ}.0) {\n${lQ}\t}\n\treturn ${Hb}.clear;\n}\n`
    }
    const sQ = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function xQ(bb, Lb) {
      const Qb = new Map(Lb),
        Yb = [],
        Vb = [],
        Hb = () => 0 === Vb.length || Vb[Vb.length - 1].active;
      let Sb = null;
      const rb = () => {
        const bb = [...Qb].filter((bb => {
            let [, Lb] = bb;
            return !0 !== Lb
          })),
          Lb = bb.map((bb => {
            let [Lb] = bb;
            return Lb
          })).join("|");
        Sb = bb.length ? new RegExp(`\\b(${Lb})\\b`, "g") : null
      };
      rb();
      for (const fb of bb.split("\n")) {
        const bb = sQ.exec(fb);
        if (!bb) {
          Hb() && Yb.push(Sb ? zQ(fb, Sb, Qb) : fb);
          continue
        }
        const Lb = bb[1],
          mb = bb[2].trim();
        if ("ifdef" === Lb || "ifndef" === Lb || "if" === Lb) {
          const bb = Hb(),
            Yb = "if" === Lb ? PQ(mb, Qb) : Qb.has(mb) === ("ifdef" === Lb);
          Vb.push({
            active: bb && Yb,
            parentActive: bb,
            taken: Yb
          })
        } else if ("elif" === Lb || "else" === Lb) {
          const bb = Vb[Vb.length - 1];
          if (!bb) throw new Error(`#${Lb} without #if`);
          const Yb = !bb.taken && ("else" === Lb || PQ(mb, Qb));
          bb.active = bb.parentActive && Yb, bb.taken = bb.taken || Yb
        } else if ("endif" === Lb) {
          if (!Vb.pop()) throw new Error("#endif without #if")
        } else if (Hb()) {
          const [bb, ...Yb] = mb.split(/\s+/);
          "undef" === Lb ? Qb.delete(bb) : Qb.set(bb, !Yb.length || Yb.join(" ")), rb()
        }
      }
      if (Vb.length) throw new Error("Unterminated #if");
      return Yb.join("\n")
    }

    function zQ(bb, Lb, Qb) {
      return bb.replace(Lb, (bb => {
        const Lb = Qb.get(bb);
        return "string" === typeof Lb ? Lb : bb
      }))
    }

    function PQ(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = bb.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== Qb ? Qb : [];
      let Vb = 0;
      const Hb = () => Yb[Vb],
        Sb = () => Yb[Vb++],
        rb = bb => {
          const Qb = /^\d/.test(bb) ? bb : Lb.get(bb);
          return "string" === typeof Qb ? parseInt(Qb) : Number.NaN
        },
        fb = () => {
          const bb = Sb();
          if ("!" === bb) return !fb();
          if ("(" === bb) {
            const bb = Ab();
            return Sb(), bb
          }
          if ("defined" === bb) {
            const bb = "(" === Hb();
            bb && Sb();
            const Qb = Sb();
            return bb && Sb(), Lb.has(Qb)
          }
          const Qb = Hb();
          if ("==" === Qb || "!=" === Qb || ">" === Qb || "<" === Qb || ">=" === Qb || "<=" === Qb) {
            Sb();
            const Lb = rb(bb),
              Yb = rb(Sb());
            if (Number.isNaN(Lb) || Number.isNaN(Yb)) return !1;
            switch (Qb) {
              case "==":
                return Lb === Yb;
              case "!=":
                return Lb !== Yb;
              case ">":
                return Lb > Yb;
              case "<":
                return Lb < Yb;
              case ">=":
                return Lb >= Yb;
              default:
                return Lb <= Yb
            }
          }
          return Lb.has(bb)
        },
        mb = () => {
          let bb = fb();
          for (;
            "&&" === Hb();) {
            Sb();
            const Lb = fb();
            bb = bb && Lb
          }
          return bb
        },
        Ab = () => {
          let bb = mb();
          for (;
            "||" === Hb();) {
            Sb();
            const Lb = mb();
            bb = bb || Lb
          }
          return bb
        },
        Fb = Ab();
      if (Vb !== Yb.length) throw new Error(`Cannot evaluate #if ${bb}`);
      return Fb
    }
    var gQ = Qb(40863),
      JQ = Qb(40976),
      eQ = Qb(40981);
    const KQ = 32,
      pQ = [10, 3, 10],
      MQ = [21, 7, 21],
      oQ = MQ[0] * MQ[1] * MQ[2],
      jQ = 0,
      IQ = 1,
      EQ = 2,
      OQ = 3,
      BQ = 64,
      hQ = 512,
      tQ = 4 * oQ,
      CQ = 1536,
      qQ = tQ + oQ * CQ,
      uQ = 1073741824,
      cQ = qQ + 1;

    function yQ(bb, Lb) {
      const Qb = bb % Lb;
      return Qb < 0 ? Qb + Lb : Qb
    }

    function WQ(bb, Lb, Qb) {
      return Yb = yQ(bb, MQ[0]), Vb = yQ(Lb, MQ[1]), Hb = yQ(Qb, MQ[2]), Yb + MQ[0] * (Vb + MQ[1] * Hb);
      var Yb, Vb, Hb
    }

    function DQ(bb, Lb, Qb) {
      return bb + 8 * (Lb + 8 * Qb)
    }

    function UQ(bb, Lb, Qb) {
      return bb + 4 * (Lb + 4 * Qb)
    }
    const ZQ = 65535,
      nQ = 0,
      vQ = 1,
      RQ = 2,
      dQ = 3;

    function bY(bb) {
      return Math.ceil(bb * bb / 32)
    }
    const LY = 8192,
      QY = 1 << 18,
      YY = 65536,
      VY = 294912,
      HY = 128,
      SY = 4096,
      rY = 16,
      fY = 16385,
      mY = 81921,
      AY = 147457,
      FY = 4194304;
    const wY = [0, 0, 0],
      XY = [0, 0, 0];

    function GY(bb, Lb, Qb, Yb) {
      ! function(bb, Lb, Qb) {
        const [Yb, Vb, Hb] = [bb[0], bb[1], bb[2]];
        let Sb, rb, fb;
        Math.abs(Vb) < .99 ? (Sb = Hb, rb = 0, fb = -Yb) : (Sb = -Vb, rb = Yb, fb = 0);
        const mb = Math.hypot(Sb, rb, fb);
        Lb[0] = Sb / mb, Lb[1] = rb / mb, Lb[2] = fb / mb, Qb[0] = Vb * Lb[2] - Hb * Lb[1], Qb[1] = Hb * Lb[0] - Yb * Lb[2], Qb[2] = Yb * Lb[1] - Vb * Lb[0]
      }(Yb, wY, XY);
      const Vb = 1 / 32;
      for (const [Hb, Sb] of [
          [0, wY],
          [4, XY]
        ]) {
        for (let Qb = 0; Qb < 3; Qb++) bb[Lb + Hb + Qb] = Sb[Qb] * Vb;
        bb[Lb + Hb + 3] = -(Sb[0] * Qb[0] + Sb[1] * Qb[1] + Sb[2] * Qb[2]) * Vb
      }
    }
    class TY {
      constructor() {
        this.words = new Uint32Array(AY), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      NF(bb, Lb) {
        this.parts = 0, this.refs = 0, this.view = bb, this.viewAt = Lb;
        const Qb = bb[Lb + 1] * bb[Lb + 6] - bb[Lb + 2] * bb[Lb + 5],
          Yb = bb[Lb + 2] * bb[Lb + 4] - bb[Lb] * bb[Lb + 6],
          Vb = bb[Lb] * bb[Lb + 5] - bb[Lb + 1] * bb[Lb + 4],
          Hb = Math.hypot(Qb, Yb, Vb) || 1;
        this.light[0] = Qb / Hb, this.light[1] = Yb / Hb, this.light[2] = Vb / Hb
      }
      add(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= SY || ! function(bb, Lb, Qb) {
            const Yb = bb[Lb],
              Vb = bb[Lb + 1],
              Hb = bb[Lb + 2],
              Sb = bb[Lb + 3],
              rb = bb[Lb + 4],
              fb = bb[Lb + 5],
              mb = bb[Lb + 6],
              Ab = bb[Lb + 7],
              Fb = bb[Lb + 8],
              wb = bb[Lb + 9],
              Xb = bb[Lb + 10],
              Gb = bb[Lb + 11],
              Tb = bb[Lb + 12],
              kb = bb[Lb + 13],
              ib = bb[Lb + 14],
              ab = bb[Lb + 15],
              lb = Yb * fb - Vb * rb,
              Nb = Yb * mb - Hb * rb,
              sb = Yb * Ab - Sb * rb,
              xb = Vb * mb - Hb * fb,
              zb = Vb * Ab - Sb * fb,
              Pb = Hb * Ab - Sb * mb,
              gb = Fb * kb - wb * Tb,
              Jb = Fb * ib - Xb * Tb,
              eb = Fb * ab - Gb * Tb,
              Kb = wb * ib - Xb * kb,
              pb = wb * ab - Gb * kb,
              Mb = Xb * ab - Gb * ib,
              ob = lb * Mb - Nb * pb + sb * Kb + xb * eb - zb * Jb + Pb * gb;
            if (!(Math.abs(ob) > 1e-12)) return !1;
            const jb = 1 / ob;
            return Qb[0] = (fb * Mb - mb * pb + Ab * Kb) * jb, Qb[1] = (Hb * pb - Vb * Mb - Sb * Kb) * jb, Qb[2] = (kb * Pb - ib * zb + ab * xb) * jb, Qb[3] = (Xb * zb - wb * Pb - Gb * xb) * jb, Qb[4] = (mb * eb - rb * Mb - Ab * Jb) * jb, Qb[5] = (Yb * Mb - Hb * eb + Sb * Jb) * jb, Qb[6] = (ib * sb - Tb * Pb - ab * Nb) * jb, Qb[7] = (Fb * Pb - Xb * sb + Gb * Nb) * jb, Qb[8] = (rb * pb - fb * eb + Ab * gb) * jb, Qb[9] = (Vb * eb - Yb * pb - Sb * gb) * jb, Qb[10] = (Tb * zb - kb * sb + ab * lb) * jb, Qb[11] = (wb * sb - Fb * zb - Gb * lb) * jb, Qb[12] = (fb * Jb - rb * Kb - mb * gb) * jb, Qb[13] = (Yb * Kb - Vb * Jb + Hb * gb) * jb, Qb[14] = (kb * Nb - Tb * xb - ib * lb) * jb, Qb[15] = (Fb * xb - wb * Nb + Xb * lb) * jb, !0
          }(Lb, Qb, this.inverse)) return;
        const {
          view: Yb,
          viewAt: Vb
        } = this, Hb = Qb;
        let Sb = 1 / 0,
          rb = 1 / 0,
          fb = -1 / 0,
          mb = -1 / 0,
          Ab = -1 / 0;
        const [Fb, wb, Xb] = this.light;
        for (let sb = 0; sb < 8; sb++) {
          const Qb = 1 & sb ? bb.hi[0] : bb.lo[0],
            Gb = 2 & sb ? bb.hi[1] : bb.lo[1],
            Tb = 4 & sb ? bb.hi[2] : bb.lo[2],
            kb = Qb * Lb[Hb] + Gb * Lb[Hb + 4] + Tb * Lb[Hb + 8] + Lb[Hb + 12],
            ib = Qb * Lb[Hb + 1] + Gb * Lb[Hb + 5] + Tb * Lb[Hb + 9] + Lb[Hb + 13],
            ab = Qb * Lb[Hb + 2] + Gb * Lb[Hb + 6] + Tb * Lb[Hb + 10] + Lb[Hb + 14],
            lb = Yb[Vb] * kb + Yb[Vb + 1] * ib + Yb[Vb + 2] * ab + Yb[Vb + 3],
            Nb = Yb[Vb + 4] * kb + Yb[Vb + 5] * ib + Yb[Vb + 6] * ab + Yb[Vb + 7];
          Sb = Math.min(Sb, lb), rb = Math.min(rb, Nb), fb = Math.max(fb, lb), mb = Math.max(mb, Nb), Ab = Math.max(Ab, Fb * kb + wb * ib + Xb * ab)
        }
        if (fb < -1 || mb < -1 || Sb >= 1 || rb >= 1) return;
        const Gb = this.parts++,
          Tb = this.rects;
        Tb[4 * Gb] = kY(Sb), Tb[4 * Gb + 1] = kY(rb), Tb[4 * Gb + 2] = kY(fb), Tb[4 * Gb + 3] = kY(mb);
        const kb = this.inverse,
          {
            cell: ib,
            dims: ab,
            lo: lb
          } = bb,
          Nb = mY + Gb * rY;
        for (let sb = 0; sb < 3; sb++) this.floats[Nb + 4 * sb] = kb[sb] / ib, this.floats[Nb + 4 * sb + 1] = kb[4 + sb] / ib, this.floats[Nb + 4 * sb + 2] = kb[8 + sb] / ib, this.floats[Nb + 4 * sb + 3] = (kb[12 + sb] - lb[sb]) / ib;
        this.words[Nb + 12] = bb.at, this.floats[Nb + 13] = Ab + .001 * (1 + Math.abs(Ab)), this.words[Nb + 14] = ab[0] | ab[1] << 8 | ab[2] << 16
      }
      finish() {
        const bb = HY,
          {
            counts: Lb,
            rects: Qb,
            words: Yb
          } = this;
        Lb.fill(0);
        let Vb = 0,
          Hb = 0;
        for (; Hb < this.parts; Hb++) {
          const Yb = 4 * Hb,
            Sb = (Qb[Yb + 2] - Qb[Yb] + 1) * (Qb[Yb + 3] - Qb[Yb + 1] + 1);
          if (Vb + Sb > 65536) break;
          Vb += Sb;
          for (let Vb = Qb[Yb + 1]; Vb <= Qb[Yb + 3]; Vb++)
            for (let Hb = Qb[Yb]; Hb <= Qb[Yb + 2]; Hb++) Lb[Vb * bb + Hb]++
        }
        let Sb = 0;
        for (let fb = 0; fb < 16384; fb++) Yb[fb] = Sb, Sb += Lb[fb], Lb[fb] = Yb[fb];
        Yb[16384] = Sb;
        for (let fb = 0; fb < Hb; fb++) {
          const Vb = 4 * fb;
          for (let Hb = Qb[Vb + 1]; Hb <= Qb[Vb + 3]; Hb++)
            for (let Sb = Qb[Vb]; Sb <= Qb[Vb + 2]; Sb++) Yb[fY + Lb[Hb * bb + Sb]++] = fb
        }
        const rb = this.floats;
        for (let fb = 0; fb < 16384; fb++) {
          const bb = fY + Yb[fb],
            Lb = bb + Math.min(Yb[fb + 1] - Yb[fb], 64);
          for (let Qb = bb + 1; Qb < Lb; Qb++) {
            const Lb = Yb[Qb],
              Vb = rb[81934 + Lb * rY];
            let Hb = Qb - 1;
            for (; Hb >= bb && rb[81934 + Yb[Hb] * rY] < Vb; Hb--) Yb[Hb + 1] = Yb[Hb];
            Yb[Hb + 1] = Lb
          }
        }
        this.refs = Vb
      }
    }

    function kY(bb) {
      return Math.min(127, Math.max(0, Math.floor((.5 * bb + .5) * HY)))
    }

    function iY(bb, Lb, Qb, Yb, Vb) {
      for (let Hb = 0; Hb < 4; Hb++)
        for (let Sb = 0; Sb < 4; Sb++) Vb[4 * Hb + Sb] = bb[Lb + 4 * Hb] * Qb[Yb + Sb] + bb[Lb + 4 * Hb + 1] * Qb[Yb + 4 + Sb] + bb[Lb + 4 * Hb + 2] * Qb[Yb + 8 + Sb] + bb[Lb + 4 * Hb + 3] * Qb[Yb + 12 + Sb]
    }

    function aY(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb[0] - Lb,
        Sb = bb[1] - Qb,
        rb = bb[2] - Yb,
        fb = bb[3] - Lb,
        mb = bb[4] - Qb,
        Ab = bb[5] - Yb,
        Fb = bb[6] - Lb,
        wb = bb[7] - Qb,
        Xb = bb[8] - Yb;
      if (Math.min(Hb, fb, Fb) > Vb || Math.max(Hb, fb, Fb) < -Vb) return !1;
      if (Math.min(Sb, mb, wb) > Vb || Math.max(Sb, mb, wb) < -Vb) return !1;
      if (Math.min(rb, Ab, Xb) > Vb || Math.max(rb, Ab, Xb) < -Vb) return !1;
      const Gb = fb - Hb,
        Tb = mb - Sb,
        kb = Ab - rb,
        ib = Fb - fb,
        ab = wb - mb,
        lb = Xb - Ab,
        Nb = Tb * lb - kb * ab,
        sb = kb * ib - Gb * lb,
        xb = Gb * ab - Tb * ib;
      if (Math.abs(Nb * Hb + sb * Sb + xb * rb) > Vb * (Math.abs(Nb) + Math.abs(sb) + Math.abs(xb))) return !1;
      const zb = [Gb, Tb, kb, ib, ab, lb, Hb - Fb, Sb - wb, rb - Xb];
      for (let Pb = 0; Pb < 3; Pb++) {
        const bb = zb[3 * Pb],
          Lb = zb[3 * Pb + 1],
          Qb = zb[3 * Pb + 2];
        for (let Yb = 0; Yb < 3; Yb++) {
          const Gb = 0 === Yb ? 0 : 1 === Yb ? Qb : -Lb,
            Tb = 0 === Yb ? -Qb : 1 === Yb ? 0 : bb,
            kb = 0 === Yb ? Lb : 1 === Yb ? -bb : 0,
            ib = Gb * Hb + Tb * Sb + kb * rb,
            ab = Gb * fb + Tb * mb + kb * Ab,
            lb = Gb * Fb + Tb * wb + kb * Xb,
            Nb = Vb * (Math.abs(Gb) + Math.abs(Tb) + Math.abs(kb));
          if (Math.min(ib, ab, lb) > Nb || Math.max(ib, ab, lb) < -Nb) return !1
        }
      }
      return !0
    }
    const lY = new Float32Array(1);
    new Uint32Array(lY.buffer);
    var NY = Qb(42446);

    function sY(bb) {
      const [Lb, Qb, Yb] = NY.m;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${bb.group}) @binding(${bb.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Lb-1}, ${Qb-1}, ${Yb-1});\n}\n`
    }

    function xY(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Vb, Hb, Sb] = MQ, [rb, fb, mb] = pQ, Ab = Math.log2(KQ), Fb = Yb ? "var<private> bloxdSpCrossed: bool;\n" : "", wb = Yb ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${bb.group}) @binding(${bb.Uw}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${bb.group}) @binding(${bb.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${Qb?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Fb}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${vQ}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${RQ}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${Qb?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${dQ}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${Vb}, ${Hb}, ${Sb});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${Vb} * (s.y + ${Hb} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${rb}, ${fb}, ${mb}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Ab}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${OQ}u) {\n\t\treturn named && state == ${EQ}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${tQ}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${qQ}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Lb?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Lb?`\t\tif (exits && step > 0 && step % ${gY} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Ab}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${jQ}u || kind == ${IQ}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${EQ}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${tQ}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${wb}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const zY = {
      group: 0,
      uniform: 0,
      Uw: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function PY() {
      const bb = zY;
      return `${sY(bb)}${xY(bb,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${NY.b}>,\n}\n@group(${bb.group}) @binding(${bb.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${bb.group}) @binding(${bb.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${NY.e})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${NY.b}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${NY.c}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const gY = 2;
    const JY = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function eY(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const Yb = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Lb.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        Vb = "trace" === Qb || "lit" === Qb,
        Hb = "maskEdge" === Qb ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Sb = Vb ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Lb.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Lb.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===Qb?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Hb};\n`,
        rb = bb.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Vb?function(){const[bb,Lb,Qb]=NY.m;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${bb}.0, ${Lb}.0, ${Qb}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Sb}}\n` : "",
        fb = bb.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Lb.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Lb.renderOffset});\n}\n${function(bb){const[Lb,Qb,Yb]=NY.m;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${Lb}.0, ${Qb}.0, ${Yb}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${bb.eyePosition} - vec3f(bloxdSpLo - ${bb.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${bb.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(Lb)}` : "";
      return `${Yb}${rb}${fb}`
    }
    const KY = "bloxdSpOwnTexture";

    function pY(bb) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${bb.texture}) - 1u)))`
    }
    const MY = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((bb => {
        const Lb = (bb, Lb) => 0 === bb ? `-bloxdSpStep.${Lb}` : 1 === bb ? "0.0" : `bloxdSpStep.${Lb}`;
        return `vec2f(${Lb(bb%3,"x")}, ${Lb(Math.floor(bb/3),"y")})`
      })),
      oY = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const jY = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${ML.c.map((bb=>{let[Lb,Qb]=bb;return`\tbloxdSpOut.${Lb} = (bloxdSpWord & ${Qb}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function IY(bb) {
      return `bloxdSpFlags(${bb})`
    }
    const EY = `${IL.m}.eyePosition`;

    function OY(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.indexOf(Lb);
      if (Hb < 0 || bb.indexOf(Lb, Hb + 1) >= 0) throw new Error(`Lite's ${Vb} program changed at the shader pack ${Yb} hook: ${Hb<0?"no":"more than one"} anchor (lite/${Vb}ShaderPack.ts)`);
      return bb.slice(0, Hb) + Qb + bb.slice(Hb + Lb.length)
    }

    function BY(bb) {
      return bb.sunShadow || bb.airShadow
    }

    function hY(bb, Lb) {
      return Lb && BY(bb)
    }
    const tY = {
      group: IL.h,
      ...IL.y
    };

    function CY(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!BY(bb)) return "";
      if (Lb) {
        const Lb = tY,
          Vb = "trace" === Qb || "lit" === Qb;
        let Hb = "";
        bb.sunShadow && (Hb = Vb ? `${xY(Lb,!0,"lit"===Qb)}${Yb=Lb,`@group(${Yb.group}) @binding(${Yb.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${Yb.group}) @binding(${Yb.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(bb, Lb, Qb) {
          const Yb = `@group(${bb}) @binding(${Lb}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return Qb ? `${Yb}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${JY}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((bb=>`\t{\n\t\tlet o = vec2i(${bb});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : Yb
        }(Lb.group, IL.B, "maskEdge" === Qb));
        const Sb = {
          shadowDirection: `${IL.m}.shadowDirection`,
          renderOffset: `${IL.m}.renderOffset`,
          eyePosition: `${IL.m}.eyePosition`
        };
        return `${sY(Lb)}${Hb}${function(bb){const[Lb,Qb,Yb]=NY.m;return`@group(${bb.group}) @binding(${bb.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${bb.group}) @binding(${bb.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Lb}.0, ${Qb}.0, ${Yb}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Lb)}${eY(bb,Sb,Qb)}`
      }
      var Yb;
      return `${bb.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${bb.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function qY(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Lb) return "";
      const Hb = (Sb = "fragmentInputs.vPositionW", rb = bb.sunShadow ? {
        normal: Qb,
        flags: Yb
      } : null, `\n\tbloxdSpShadowPosition = ${Sb};\n${rb?`\tbloxdSpShadowNormal = normalize(${rb.normal});\n\tbloxdSpShadowEmissive = (${rb.flags} & ${ML.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${rb.flags} & ${ML.g}u) != 0u;\n`:""}`);
      var Sb, rb;
      return bb.sunShadow && ("mask" === Vb || "maskEdge" === Vb) ? `${Hb}${fb="fragmentInputs.position",mb="maskEdge"===Vb,`\n\tbloxdSpShadowPixel = vec2i(${fb}.xy);\n${mb?`\tbloxdSpShadowZ = ${fb}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${fb}.z), dpdy(${fb}.z));\n`:""}`}` : Hb;
      var fb, mb
    }
    const uY = "bloxdSpTextureRotation",
      cY = "bloxdSpTextureLayers",
      yY = "bloxdSpOwnLayer",
      WY = `@group(${IL.h}) @binding(${IL.F}) var<storage, read> ${cY}: array<u32>;\n`;

    function DY(bb) {
      const Lb = "vertexOutputs.vPackTexture";
      return `\t${Lb} = ${cY}[min(u32(${bb}), arrayLength(&${cY}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Lb} |= select(0u, 0x80000000u, (${Lb} & 0xffffu) == u32(${bb}) + 1u);\n`:""}`
    }

    function UY(bb) {
      return void 0 !== bb.uv
    }

    function ZY(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Qb = function(bb) {
        if (!bb) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (UY(bb)) return function(bb) {
          const {
            texture: Lb,
            cells: Qb,
            layers: Yb
          } = bb, Vb = `textureDimensions(${Lb}, bloxdSpLevel)`, Hb = Qb ? `max(vec2u(vec2f(${Vb}) / ${Qb}), vec2u(1u))` : Vb, Sb = Qb ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Hb};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${Qb}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${Qb}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Lb}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${Vb} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Hb};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Lb}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let rb;
          if (Qb)
            if (1 === Yb.length) rb = `\treturn bloxdSpOwnTexel(${Yb[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const bb = Yb.length - 1;
              rb = `\tvar bloxdSpColour = bloxdSpOwnTexel(${Yb[bb]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let Lb = bb - 1; Lb >= 0; Lb--) rb += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${Yb[Lb]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              rb += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else rb = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${bb.id?`var<private> ${KY}: u32;\n`:""}${Sb}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${pY(bb)};\n\treturn ${Hb};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${bb.id?KY:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${pY(bb)};\n${rb}}\n`
        }(bb);
        const Lb = bb,
          Qb = bb => {
            const Qb = bb > 0 ? `bloxdSpLayer - ${Lb.layers*bb}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${bb}, ${Lb.sampler}, bloxdSpTurned, ${Qb}, round(bloxdSpMipLevel));`
          };
        let Yb = "";
        for (let Hb = 0; Hb < Lb.count - 1; Hb++) Yb += `\tif (bloxdSpLayer < ${Lb.layers*(Hb+1)}u) {\n\t\t${Qb(Hb)}\n\t}\n`;
        const Vb = Lb.ownLayer ? `var<private> ${KY}: u32;\nvar<private> ${yY}: f32;\n` : "";
        return `var<private> ${uY}: u32;\n${Vb}${WY}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${uY} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${uY} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${uY} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${nY(Lb)}${Yb}\t${Qb(Lb.count-1)}\n}\n`
      }(bb);
      return Lb.includes("bloxdTexelNeighbourhood") ? `${Qb}${bb&&!UY(bb)?function(bb,Lb,Qb){const Yb=MY.map(((bb,Lb)=>`\tlet bloxdSpTurned${Lb} = bloxdSpTurn(bloxdSpUv + ${bb});\n`)),Vb=(Lb,Qb)=>{const Yb=Lb>0?`bloxdSpLayer - ${bb.layers*Lb}u`:"bloxdSpLayer",Vb=MY.map(((Vb,Hb)=>`${Qb}\ttextureSampleLevel(textureAtlas${Lb}, ${bb.sampler}, bloxdSpTurned${Hb}, ${Yb}, bloxdSpLevel),\n`));return`${Qb}return array<vec4f, 9>(\n${Vb.join("")}${Qb});\n`};let Hb="";for(let Sb=0;Sb<bb.count-1;Sb++)Hb+=`\
      tif(bloxdSpLayer < $ {
          bb.layers * (Sb + 1)
        }
        u) {
        \
        n$ {
          Vb(Sb, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          Qb
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        oY
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        Yb.join("")
      }
      $ {
        Lb
      }
      $ {
        Hb
      }
      $ {
        Vb(bb.count - 1, "\t")
      }
    }\
    n`}(bb,nY(bb),uY):function(){const bb=MY.map((bb=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      bb
    }, bloxdSpMipLevel), \n`));return`
    $ {
      oY
    }\
    treturn array < vec4f, 9 > (\n$ {
        bb.join("")
      }\
      t);\
    n
  }\
  n`}()}`: Qb
}

function nY(bb) {
  if (!bb.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const Lb = bb.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return bb.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${yY}));\n\tif (bloxdSpTextureId != ${KY}) {${Lb.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Lb}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function vY(bb, Lb, Qb) {
  return !!bb.surface && "bloxdDefaultSurface" !== bb.surface && function(bb, Lb) {
    return "liquid" === Lb || !bb
  }(Lb, Qb)
}

function RY(bb, Lb) {
  return bb.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Lb.vertexLocalPosition}, ${IY(Lb.vertexFlags)});\n\t\tlet bloxdSpVertex = ${bb.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function dY(bb, Lb, Qb, Yb, Vb) {
  if (!bb.surface) return "";
  const Hb = (bb, Lb) => `\n\tlet bloxdSpTexelUV = ${bb};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Lb}) - 1u));`;
  let Sb = "",
    rb = "0u, 0u, vec2f(0.0), 0.0";
  const fb = Yb && UY(Yb) ? Yb : null,
    mb = Yb && !UY(Yb) ? Yb : null;
  if (fb) {
    Sb = `${fb.id?`\n\tlet bloxdSpTexture = ${fb.id};\n\t${KY} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${fb.uv};${Hb(function(bb,Lb){var Qb;return`${null!==(Qb=bb.levelUv)&&void 0!==Qb?Qb:bb.cells?`${Lb} / ${bb.cells}`:Lb} * vec2f(textureDimensions(${bb.texture}))`}(fb,"bloxdSpUv"),fb.texture)}`, rb = (fb.id ? `${KY}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (mb) {
    Sb = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${mb.ownLayer?`\n\t${uY} = (bloxdSpTexture >> 16u) & 3u;\n\t${KY} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${yY} = ${mb.ownLayer};`:`\n\t${uY} = bloxdSpTexture >> 16u;`}${Hb(`fragmentInputs.vMainUV1 * ${(0,gQ.zb)(mb.width)}`,"textureAtlas0")}`, rb = `bloxdSpTexture & 0xffffu, ${uY}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const Ab = Vb.overlayColour,
    Fb = Ab ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    wb = "bloxdDefaultSurface" !== bb.surface || Ab ? `\n\tbaseColor = vec4f(${Fb}, baseColor.a);` : "",
    Xb = vY(bb, Lb, Qb) ? `\n\t${Vb.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Sb}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Vb.alpha}, ${Vb.enchantTier}, ${Vb.enchantColour}, ${Vb.enchantSpeed}, ${null!==Ab&&void 0!==Ab?Ab:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Vb.normal}, ${Vb.localPosition}, ${IY(Vb.flags)}, ${rb});\n\tlet bloxdSpSurface = ${bb.surface}(bloxdSpSurfaceIn);${wb}${Xb}\n`
}
const bV = "bloxdSpLightIn";

function LV(bb, Lb, Qb, Yb) {
  if (!bb.light) return "";
  const {
    lambert: Vb,
    diffuse: Hb,
    emissive: Sb,
    ambient: rb,
    fogColour: fb,
    fogAlpha: mb,
    normal: Ab,
    glow: Fb
  } = Yb, wb = [`${gQ.j}.rgb`, `${gQ.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", gQ.g], Xb = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function Gb(bb, Lb) {
    return null === Fb ? bb : `mix(${bb}, ${Lb}, ${Fb})`
  }
  const Tb = (Lb ? wb.map(((bb, Lb) => Gb(bb, Xb[Lb]))) : Xb).join(", "),
    kb = Qb ? Gb(Vb, "0.0") : "0.0";
  return `\tvar ${bV} = BloxdLightIn(vec3f(0.0), ${kb}, ${Hb}, ${Gb(Sb,"vec3f(1.0)")}, ${rb}, ${Tb}, ${fb}, ${mb}, fragmentInputs.vPositionW, ${Ab}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${bV}.litColour = bloxdLitColour(bloxdSpSurface, ${bV});\n`
}

function QV(bb) {
  return bb.light ? `\n\t{\n\t\tlet bloxdSpLight = ${bb.light}(bloxdSpSurface, ${bV});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const YV = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  VV = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  HV = "\treturn color;\n}",
  SV = {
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
const rV = Object.freeze({});

function fV(bb) {
  var Lb;
  return !(null === (Lb = (0, EL.e)(bb)) || void 0 === Lb || !Lb.sceneDepth)
}

function mV(bb) {
  const Lb = (0, EL.e)(bb);
  return !!Lb && vY(Lb.hooks, Lb.strict, Lb.program)
}

function AV(bb) {
  return bb.animated && FV(bb).texel
}

function FV(bb) {
  return (0, EL.d)(bb.packVariant, bb.liquid ? "liquid" : "terrain")
}

function wV(bb, Lb, Qb, Yb) {
  return OY(bb, Lb, Qb, Yb, "terrain")
}

function XV(bb, Lb, Qb) {
  let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Hb = FV(bb),
    {
      hooks: Sb
    } = Hb,
    rb = hY(Hb, Yb),
    fb = "edge" === Vb ? "maskEdge" : "plain" === Vb ? "mask" : "trace",
    mb = RY(Sb, SV);
  mb && (Lb = wV(Lb, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${mb}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const Ab = "atlas" === bb.texture ? {
      count: bb.atlasCount,
      layers: bb.atlasLayers,
      width: bb.BQb,
      sampler: "atlasSampler",
      frame: bb.animated ? Qb : null,
      ownLayer: AV(bb) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Fb = `${aQ(Hb.sky,"fragmentInputs.position.xy")}${Hb.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${qY(Hb,rb,SV.normal,SV.flags,fb)}${dY(Sb,Hb.strict,Hb.program,Ab,SV)}`;
  Fb && (Lb = wV(Lb, YV, `${YV.slice(0,-1)}${Fb}`, "surface"));
  const wb = QV(Sb);
  wb && (Lb = wV(Lb, VV, `${LV(Sb,bb.lighting,bb.dirLightCount>0,SV)}${VV}`, "light input"), Lb = wV(Lb, HV, `${wb.slice(1)}${HV}`, "light"));
  const Xb = `${Hb.sceneDepth?`@group(${IL.h}) @binding(${IL.v}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${EY};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${CY(Hb,rb,fb)}${NQ(Hb.sky,!0,Hb.stars)}${ZY(Ab,Hb.code)}`;
  return `${(0,IL.M)()}${Xb}${jY}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Hb.code}${Lb}`
}
const GV = xb.d.WGSL;

function TV(bb) {
  return void 0 !== bb.packVariant
}
const kV = {
    VFb: 0,
    HFb: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  iV = kV.aoLevels + 4,
  aV = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  lV = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  NV = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  sV = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  xV = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  zV = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  PV = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  gV = 0,
  JV = 3,
  eV = 4,
  KV = 5,
  pV = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${JQ.e}, ${JQ.e}, corner == 0u || corner == 3u);\n\tlet dv = select(-${JQ.e}, ${JQ.e}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  MV = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((bb=>eQ.e>>bb&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const oV = {
  pF: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: bb => `animDataPerTex[${bb}]`
};

function jV(bb, Lb) {
  let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oV;
  return `\n\tlet atlasIdxIn = ${bb};\n\tlet animTick = ${Qb.pF};\n\tlet animTickStride = ${Qb.stride};\n\tlet numAnimTextures = ${Qb.count};\n\t${(0,zb.e)(xb.d.WGSL,Qb.perTexture)}\n\t${Lb}animLayer;\n`
}

function IV(bb) {
  const Lb = (Lb, Qb) => {
    const Yb = Lb > 0 ? `fragmentInputs.texAtlasIndex - ${bb.atlasLayers.toFixed(1)} * ${Lb.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${Qb?"textureSampleLevel":"textureSample"}(textureAtlas${Lb}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${Yb}))${Qb?", atlasLod":""})`
  };
  if (1 === bb.atlasCount) return `baseColor = ${Lb(0,!1)};`;
  let Qb = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,gQ.zb)(bb.BQb)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let Yb = 0; Yb < bb.atlasCount; Yb++) {
    const Vb = bb.atlasLayers * (Yb + 1) - .5;
    Qb += `${Yb>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,gQ.zb)(Vb)}) {\n\t\tbaseColor = ${Lb(Yb,!0)};\n\t}`
  }
  return Qb
}

function EV(bb) {
  return `terrain-${bb.texture}${"atlas"===bb.texture?bb.atlasCount:""}${bb.animated?"-anim":""}${bb.alphaTest?"-test":""}${bb.lighting?"-lit":""}-dir${bb.dirLightCount}${bb.packed?"-packed":""}${TV(bb)?`-sp${bb.packVariant}`:""}${bb.liquid?"-liquid":""}${bb.resting?"-rest":""}`
}

function OV(bb) {
  let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const Yb = function(bb) {
    let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const Qb = "none" !== bb.texture,
      Yb = "atlas" === bb.texture,
      Vb = bb.dirLightCount > 0,
      Hb = TV(bb);
    if (bb.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${bb.dirLightCount}`);
    let Sb = 1,
      rb = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (Yb) {
      bb.animated && (rb += `@group(2) @binding(${Sb++}) var<storage, read> animDataPerTex: array<f32>;\n`), rb += `@group(2) @binding(${Sb++}) var atlasSampler: sampler;\n`;
      for (let Lb = 0; Lb < bb.atlasCount; Lb++) rb += `@group(2) @binding(${Sb++}) var textureAtlas${Lb}: texture_2d_array<f32>;\n`
    } else "single" === bb.texture && (rb += `@group(2) @binding(${Sb++}) var diffuseSamplerSampler: sampler;\n`, rb += `@group(2) @binding(${Sb++}) var diffuseSampler: texture_2d<f32>;\n`);
    const fb = function(bb) {
        const Lb = PV,
          Qb = "none" !== bb.texture,
          Yb = "atlas" === bb.texture,
          Vb = TV(bb),
          Hb = bb.dirLightCount > 0;
        return bb.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${Qb?"uv: vec2f,":""}\n\t${Yb?"texAtlasIndices: f32,":""}\n\t${bb.lighting?"aPackedLightLevels: f32,":""}\n\t${Vb?"blockFlagWords: vec2u,":""}\n}\n${pV}\n${MV}\n${"single"===bb.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${Qb?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===bb.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${Yb?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${bb.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${Vb?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Hb?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Lb.position}) position: vec3f,\n\t@location(${Lb.normal}) normal: vec4f,\n\t@location(${Lb.color}) color: vec4f,\n\t${Qb?`@location(${Lb.uv}) uv: vec2f,`:""}\n\t${bb.lighting?`@location(${Lb.packedLight}) aPackedLightLevels: f32,`:""}\n\t${Vb?`@location(${Lb.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Hb ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(bb),
      mb = `\n${sV}\n${lV}\n${NV}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${rb}\n${kL}\n${fb.declarations}\nstruct Varyings {\n\t${"none"===Lb?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${bb.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${Vb?"@location(5) vTerrainLambert: f32,":""}\n\t${Qb?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${Yb?"@location(7) texAtlasIndex: f32,":""}\n\t${bb.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Hb?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Hb&&Yb?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${bb.resting?"":(0,gQ.s)(GV)}\n${zV}\n\n@vertex\nfn mainVertex(${fb.parameter}) -> Varyings {\n\t${fb.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Hb?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${ML.b.placed}u;`:""}\n\t${Hb&&Yb?function(bb){return DY("vertexInputs.texAtlasIndices",AV(bb)).trim()}(bb):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${bb.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${Qb?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${Yb?function(bb){return bb?jV("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(bb.animated):""}\n\t${"single"===bb.texture&&bb.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,gQ.jb)(GV)}\n\t${(0,gQ.M)(GV,bb.dirLightCount)}\n\t${Vb?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${bb.resting?"":xV}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Yb?IV(bb):""}\n\t${"single"===bb.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Qb?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${bb.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${Vb?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${TL}));\n\t${TV(bb)?(0,gQ.ub)(xb.d.WGSL):(0,gQ.X)(GV)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      Ab = new Set;
    bb.lighting && Ab.add("BLOXD_LIGHTING");
    Vb && Ab.add("BLOXD_TERRAIN_DIRECTIONAL");
    return xQ(mb, new Map([...Ab].map((bb => [bb, !0]))))
  }(bb, Qb);
  if (!TV(bb)) return Yb;
  const Vb = XV(bb, Yb, jV, Lb, Qb);
  return "none" === Qb ? Vb : `${Vb}${function(bb){const Lb="none"!==bb.texture&&bb.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${bb.resting?"":xV}\n\t${bb.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Lb&&"atlas"===bb.texture?IV(bb):""}\n\t${Lb&&"single"===bb.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Lb?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${ML.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(bb)}`
}
const BV = [{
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
  hV = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  tV = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function CV(bb, Lb) {
  return `#if defined(${bb}) && ${bb}DIRECTUV == 0\nvarying v${Lb}UV: vec2f;\n#endif`
}

function qV(bb, Lb, Qb) {
  return `#if defined(${bb}) && ${bb}DIRECTUV == 0\nif (uniforms.v${Lb}Infos.x==0.)\n{vertexOutputs.v${Lb}UV= (uniforms.${Qb}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Lb}UV= (uniforms.${Qb}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function uV(bb, Lb, Qb) {
  return `#ifdef ${bb}\n#if ${bb}DIRECTUV == 1\n#define v${Lb}UV vMainUV1\n#elif ${bb}DIRECTUV == 2\n#define v${Lb}UV vMainUV2\n#else\nvarying v${Lb}UV: vec2f;\n#endif\nvar ${Qb}SamplerSampler: sampler;\nvar ${Qb}Sampler: texture_2d<f32>;\n#endif`
}
const cV = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  yV = 256,
  WV = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  DV = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  UV = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  ZV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  nV = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  vV = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  RV = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  dV = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${DV}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${CV("OPACITY","Opacity")}\n${CV("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${RV}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${UV}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${qV("OPACITY","Opacity","opacity")}\n${qV("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ZV}\n#define CUSTOM_VERTEX_MAIN_END\n${nV}\n}\n`;
const bH = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${uV("OPACITY","Opacity","opacity")}\n${uV("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${RV}\n${vV}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((bb,Lb)=>function(bb){const Lb=`
frame.lights[LITE_LIGHT$ {
    bb
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  bb
}\
nvar diffuse$ {
  bb
}: vec4f = $ {
  Lb
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  bb
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  Lb
}.vLightData, diffuse$ {
  bb
}.rgb, $ {
  Lb
}.vLightSpecular.rgb, diffuse$ {
  bb
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(Lb))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, LH = /^([gimus]+)!/, QH = new Set;

function YH(bb) {
  QH.has(bb) || (QH.add(bb), console.warn(`Lite: no place for plugin code at ${bb} in the standard shader: it is left out`))
}

function VH(bb, Lb) {
  let Qb = bb;
  const Yb = new Map;
  for (const [Hb, Sb] of Lb) {
    var Vb;
    Yb.set(Hb, `${null!==(Vb=Yb.get(Hb))&&void 0!==Vb?Vb:""}${Sb}\n`)
  }
  for (const [Hb, Sb] of Yb) {
    if (!Hb.startsWith("!")) {
      const bb = `#define ${Hb}`;
      if (!Qb.includes(bb)) {
        YH(Hb);
        continue
      }
      Qb = Qb.replace(bb, (() => `\n${Sb}\n${bb}`));
      continue
    }
    let bb = Hb.substring(1),
      Lb = "g";
    if (bb.startsWith("!")) Lb = "", bb = bb.substring(1);
    else {
      const Qb = LH.exec(bb);
      Qb && (Lb = Qb[1], bb = bb.substring(Lb.length + 1))
    }
    const Yb = new RegExp(bb, Lb.includes("g") ? Lb : `${Lb}g`);
    let Vb = Yb.exec(Qb);
    for (Vb || YH(Hb); Vb;) {
      const bb = Vb,
        Lb = Sb.replace(/\$(\d+)/g, ((Lb, Qb) => Number(Qb) < bb.length ? bb[Number(Qb)] : ""));
      Qb = Qb.substring(0, bb.index) + Lb + Qb.substring(bb.index + bb[0].length), Yb.lastIndex = bb.index + Lb.length, Vb = Yb.exec(Qb)
    }
  }
  return Qb
}
const HH = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  SH = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  rH = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function fH(bb) {
  const Lb = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let Qb = bb.replace(HH, ((bb, Qb, Yb, Vb, Hb, Sb) => ("attribute" === Qb ? Lb.attributes.push({
    name: Hb,
    type: Sb
  }) : void 0 === Qb ? Lb.varyings.push({
    name: Hb,
    type: Sb,
    interpolation: AH(Sb, Yb, Vb)
  }) : Lb.uniforms.push({
    name: Hb,
    type: mH(Sb)
  }), "")));
  return Qb = Qb.replace(SH, ((bb, Qb) => (Lb.samplers.add(Qb), ""))), Qb = Qb.replace(rH, ((bb, Qb, Yb) => (Lb.textures.push({
    name: Qb,
    type: Yb
  }), ""))), Lb.body = Qb, Lb
}

function mH(bb) {
  const Lb = bb.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    Qb = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(Lb);
  if (!Qb) throw new Error(`Lite: unsupported uniform type ${bb}`);
  return Qb
}

function AH(bb, Lb, Qb) {
  return void 0 === Lb && void 0 === Qb ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(bb.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Lb ? "@interpolate(flat) " : `@interpolate(${null!==Lb&&void 0!==Lb?Lb:"perspective"}, ${null!==Qb&&void 0!==Qb?Qb:"center"}) `
}

function FH(bb) {
  return TH({
    defines: bb.defines,
    vertex: VH(dV, bb.vertexCode),
    fragment: VH(bH, bb.fragmentCode),
    members: [...BV, ...bb.defines.has("OPACITY") ? hV : [], ...bb.defines.has("EMISSIVE") ? tV : [], ...bb.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function wH(bb) {
  const Lb = bb.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (Lb === bb) throw new Error("Lite: fragment main has no return");
  return Lb
}
const XH = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${DV}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${UV}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ZV}\n${nV}\n}\n`,
  GH = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${vV}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function TH(bb) {
  const Lb = bb.defines,
    Qb = fH(xQ(bb.vertex, Lb)),
    Yb = fH(xQ(bb.fragment, Lb)),
    Vb = new Map;
  for (const lb of [...Qb.varyings, ...Yb.varyings]) Vb.has(lb.name) || Vb.set(lb.name, lb);
  const Hb = [...Vb.values()].map(((bb, Lb) => `\t@location(${Lb}) ${bb.interpolation}${bb.name}: ${bb.type},`)),
    Sb = [...bb.members];
  for (const lb of [...Qb.uniforms, ...Yb.uniforms]) Sb.some((bb => bb.name === lb.name)) || Sb.push(lb);
  const rb = YQ(bb.structName, Sb),
    fb = [],
    mb = [];
  let Ab = 1;
  const Fb = new Set;
  for (const lb of [...Qb.textures, ...Yb.textures]) {
    if (Fb.has(lb.name)) continue;
    Fb.add(lb.name);
    const bb = `${lb.name}Sampler`,
      Lb = Ab++,
      Qb = Ab++,
      Yb = lb.type.startsWith("texture_2d_array") ? "2d-array" : lb.type.startsWith("texture_cube") ? "cube" : "2d";
    fb.push({
      name: lb.name,
      binding: Lb,
      samplerBinding: Qb,
      dimension: Yb
    }), mb.push(`@group(2) @binding(${Lb}) var ${lb.name}: ${lb.type};`), mb.push(`@group(2) @binding(${Qb}) var ${bb}: sampler;`)
  }
  for (const lb of [...Qb.samplers, ...Yb.samplers])
    if (!Fb.has(lb.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${lb} has no texture`);
  const wb = [sV, WV, rb.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${bb.structName};`, ...mb].join("\n"),
    Xb = Qb.attributes,
    Gb = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...Qb.attributes.map(((bb, Lb) => `\t@location(${Lb}) ${bb.name}: ${bb.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    Tb = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Hb, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    kb = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Yb.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Hb, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", kL, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${TL}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    ib = bb => {
      for (const Lb of rb.stridedArrays) bb = bb.replace(new RegExp(`\\b${Lb}\\s*\\[(.*?)\\]`, "g"), `${Lb}[$1].el`);
      return bb
    };
  return {
    vertex: `${wb}\n${Gb}\n${Tb}\n${ib(Qb.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${wb}\n${kb}\n${wH((ab=ib(Yb.body),ab.includes("fragmentInputs.position")?ab.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):ab))}`,
    attributes: Xb,
    material: rb,
    textures: fb
  };
  var ab
}
const kH = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  iH = bb => ({
    name: bb,
    type: "vec3"
  }),
  aH = bb => ({
    name: bb,
    type: "float"
  }),
  lH = [iH("viewFrom"), aH("exposureScale"), iH("zenithOffset"), aH("fogOn"), iH("up"), aH("ditherOn"), iH("sun"), aH("turbidity"), iH("tint"), aH("rayleigh"), iH("sunDir"), aH("mieStrength"), iH("inScatterR"), aH("mieFocus"), iH("inScatterM"), aH("sunE"), iH("extinctionBeta"), aH("sunsetMix"), aH("mieScale"), aH("mieBase"), aH("mieSlope"), aH("sunDiscE"), aH("exposure")],
  NH = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  sH = YQ("EarthSkyUniforms", [...lH, aH("stars")]),
  xH = YQ("EarthSkyUniforms", [...lH, ...VQ]),
  zH = "starsCovered",
  PH = "EARTH_SKY_GATE_OPEN",
  gH = YQ("EarthSkyUniforms", [...lH, aH(zH), ...VQ]),
  JH = "cone",
  eH = {
    name: JH,
    type: "vec4",
    arraySize: 2
  },
  KH = YQ("EarthSkyUniforms", [...lH, aH(zH), ...VQ, eH]),
  pH = YQ("EarthSkyUniforms", [...lH, aH("stars"), eH]),
  [MH, oH, jH, IH] = ["input.position.x", "input.position.y", `sky.${JH}[0]`, `sky.${JH}[1]`],
  EH = `dot(${IH}.yzw, vec3f(${MH}, ${oH}, 1.0))`,
  OH = `${EH} * abs(${EH}) > ${MH} * (${jH}.x * ${MH} + ${jH}.y * ${oH} + ${jH}.w) + ${oH} * (${jH}.z * ${oH} + ${IH}.x) + 1.0`;

function BH(bb) {
  return `${sV}\n${WV}\n${bb.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const hH = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${kH.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  tH = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  CH = Object.entries(qL).map((bb => {
    let [Lb, Qb] = bb;
    return `const TONE_${Lb}: f32 = ${Qb};`
  })).join(" "),
  qH = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  uH = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  cH = `@group(2) @binding(${uH.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${uH.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function yH(bb, Lb) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${yL};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${bb};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${Lb};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function WH() {
  const [bb, Lb] = vL;
  return `${sH.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${tH}\n${CH}\n${qH}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${yH("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${bb-1}.0, ${Lb-1}.0))) * ${uL}, 1.0);\n}\n`
}
const DH = `@group(2) @binding(${NH.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${NH.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  UH = `override ${PH}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function ZH(bb, Lb) {
  let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${kL}\n${Lb?DH:""}${tH}\n${cH}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${CH}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${qH}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${yH("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${uL};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${bQ("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${bb}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===Lb?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${TL}) { colour.a = ${Qb}; }\n\treturn colour;\n}\n`
}

function nH(bb) {
  return `earthSky-sp${bb}`
}

function vH(bb) {
  let {
    stars: Lb = !0,
    cover: Qb = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === bb) {
    const bb = BH(sH),
      Qb = dL("sky", nL("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      Yb = [uH, NH];
    return {
      vertex: bb + hH,
      fragment: bb + ZH(Qb, Lb ? "add" : "read"),
      attributes: [],
      material: sH,
      textures: Yb
    }
  }
  const Yb = (0, EL.d)(bb, "sky"),
    Vb = Qb ? KH : Yb.stars ? gH : xH,
    Hb = BH(Vb),
    Sb = TQ("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    rb = `\tlet skyColour = ${Yb.hooks.light}(${Sb}).colour;\n`,
    {
      scattering: fb,
      defaultLight: mb
    } = {
      scattering: ZL(XQ),
      defaultLight: kQ("sky", XQ, !0)
    },
    Ab = Yb.stars ? UH : "",
    Fb = `${PH} && sky.${zH} != 0.0`,
    wb = Qb ? `(${Fb}) || ${OH}` : Fb,
    Xb = Yb.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${wb})` : "1.0";
  return {
    vertex: Hb + hH,
    fragment: `${(0,IL.M)()}${fb}${mb}${Ab}${Yb.code}${Hb}${ZH(rb,null,Xb)}`,
    attributes: [],
    material: Vb,
    textures: [uH]
  }
}

function RH() {
  let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const Lb = bb ? pH : sH,
    Qb = BH(Lb);
  return {
    vertex: Qb + hH,
    fragment: Qb + `${DH}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${bb?`select(1.0, 0.0, ${OH})`:"1.0"});\n}\n`,
    attributes: [],
    material: Lb,
    textures: [NH]
  }
}
const dH = {
  color: {
    srcFactor: "dst-alpha",
    dstFactor: "one",
    operation: "add"
  },
  alpha: {
    srcFactor: "one",
    dstFactor: "zero",
    operation: "add"
  }
};
class bS {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(bb, Lb, Qb, Yb, Vb) {
    Qb !== this.pipeline && (bb.setPipeline(Qb), this.pipeline = Qb), bb.setBindGroup(1, Yb, [Vb]);
    const Hb = Lb.material.bindGroup;
    Hb !== this.materialGroup && (bb.setBindGroup(2, Hb), this.materialGroup = Hb);
    const Sb = Lb.program.packGroup;
    Sb && Sb !== this.packGroup && (bb.setBindGroup(IL.h, Sb), this.packGroup = Sb);
    const {
      vertexBuffers: rb,
      vertexOffsets: fb
    } = this;
    for (let mb = 0; mb < Lb.vertexBuffers.length; mb++) rb[mb] === Lb.vertexBuffers[mb] && fb[mb] === Lb.vertexOffsets[mb] || (bb.setVertexBuffer(mb, Lb.vertexBuffers[mb], Lb.vertexOffsets[mb]), rb[mb] = Lb.vertexBuffers[mb], fb[mb] = Lb.vertexOffsets[mb]);
    Lb.indexBuffer && Lb.indexBuffer !== this.indexBuffer && (bb.setIndexBuffer(Lb.indexBuffer, Lb.indexFormat), this.indexBuffer = Lb.indexBuffer)
  }
}
class LS {
  constructor(bb, Lb, Qb, Yb) {
    this.modelMeshes = bb, this.zYb = Lb, this.maker = Qb, this.warnOnce = Yb, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (bb, Lb) => {
      (Lb < -1 || Lb > 1) && this.warnOnce(`group:${Lb}`, `rendering group ${Lb} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(bb) {
    this.collectGroup(bb, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(bb, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(bb, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.zYb.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(QS), this.transparentDraws.sort(YS)
  }
  collectGroup(bb, Lb, Qb, Yb, Vb) {
    const Hb = this.modelMeshes.group(Lb),
      Sb = this.zYb.group(Lb),
      rb = 0 === Lb ? null === Sb || void 0 === Sb ? void 0 : Sb.opaque : void 0;
    this.collectList(bb, null === Hb || void 0 === Hb ? void 0 : Hb.opaque, rb || null === Sb || void 0 === Sb ? void 0 : Sb.opaque, Lb, !1, Qb, Vb), rb && (this.zYb.drawn += this.maker.bundleDraws(bb, rb, Lb)), this.collectList(bb, null === Hb || void 0 === Hb ? void 0 : Hb.alphaTest, void 0, Lb, !1, Qb, Vb), this.collectList(bb, null === Hb || void 0 === Hb ? void 0 : Hb.transparent, null === Sb || void 0 === Sb ? void 0 : Sb.transparent, Lb, !0, Yb, Vb)
  }
  collectList(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
    var rb;
    const fb = Hb.length;
    Lb && this.maker.pushDraws(bb, Lb.units, Lb.units.length, Yb, Vb, Hb, Lb.rows), Qb && (this.zYb.drawn += this.maker.pushDraws(bb, Qb, Qb.length, Yb, Vb, Hb));
    const mb = Vb ? null === (rb = this.modelMeshes.group(Yb)) || void 0 === rb ? void 0 : rb.text : void 0;
    mb && this.maker.pushDraws(bb, mb.units, mb.units.length, Yb, !0, Hb, mb.rows), Sb && VS(Hb, fb)
  }
}

function QS(bb, Lb) {
  return bb.program.id - Lb.program.id || bb.material.owner.uniqueId - Lb.material.owner.uniqueId
}

function YS(bb, Lb) {
  return bb.material.owner.uniqueId - Lb.material.owner.uniqueId
}

function VS(bb, Lb) {
  for (let Qb = Lb + 1; Qb < bb.length; Qb++) {
    const Yb = bb[Qb];
    let Vb = Qb - 1;
    for (; Vb >= Lb && YS(bb[Vb], Yb) > 0; Vb--) bb[Vb + 1] = bb[Vb];
    bb[Vb + 1] = Yb
  }
}
const HS = {};

function SS(bb) {
  return bb.hasThinInstances ? "thin" : bb.SFb || bb._userInstancedBuffersStorage ? "instanced" : "none"
}

function rS(bb, Lb, Qb) {
  return bb ? (Qb._needUVs = !0, bb.optimizeUVAllocation && (0, eb.Q)(bb.matrix) ? (Qb[`${Lb}DIRECTUV`] = bb.uvSet + 1, Qb[`MAINUV${bb.uvSet+1}`] = !0) : Qb[`${Lb}DIRECTUV`] = 0, !0) : (Qb[`${Lb}DIRECTUV`] = 0, !1)
}

function fS(bb) {
  const Lb = new Map;
  for (const Qb in bb) {
    if (95 === Qb.charCodeAt(0)) continue;
    const Yb = bb[Qb],
      Vb = typeof Yb;
    "number" === Vb || "string" === Vb ? Lb.set(Qb, String(Yb)) : Yb && "function" !== Vb && Lb.set(Qb, !0)
  }
  return Lb
}

function mS(bb) {
  let Lb = "";
  for (const [Qb, Yb] of bb) Lb += !0 === Yb ? `${Qb};` : `${Qb}=${Yb};`;
  return Lb
}

function AS(bb) {
  const Lb = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: Qb
    }
    of bb.features)
    for (const bb in Qb) Lb[bb] = Qb[bb];
  return Lb
}

function FS(bb) {
  const Lb = bb.parts.geometry;
  return null !== Lb && void 0 !== Lb && Lb.live ? Lb : null
}

function wS(bb) {
  var Lb;
  return null !== (Lb = FS(bb)) && void 0 !== Lb ? Lb : HS
}
class XS {
  constructor(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = bb, this.warnOnce = Lb, this.programWithModel = Qb, this.packFailed = Yb, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(bb, Lb, Qb, Yb, Vb) {
    const Hb = Lb.owner;
    let Sb = this.drawStates.get(Lb);
    if (!Sb) {
      const bb = Lb.parts.materials[Lb.range];
      if (!bb) return this.warnOnce("model", `${Qb.name} on ${Hb.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Sb = {
        defines: AS(bb),
        model: bb,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: Vb,
        groupId: Yb,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(Lb, Sb)
    }
    if (this.programCurrent(Sb, Lb, Vb, Yb)) return Sb.program;
    const {
      model: rb
    } = Sb, fb = wS(Lb), mb = this.instanceLayout(Hb, Vb), Ab = this.definesBits(Hb);
    if (!this.prepareModelDefines(bb, Hb, rb, Sb.defines, Yb, Vb)) return null;
    Sb.instancing = Vb, Sb.groupId = Yb, Sb.modelVersion = rb.version, Sb.geometry = fb, Sb.instanceLayout = mb, Sb.definesBits = Ab;
    const Fb = mS(fS(Sb.defines));
    return Fb === Sb.definesKey && Sb.packVariant === this.modelPackVariant && Sb.program && !this.packFailed(Sb.program) || (Sb.definesKey = Fb, Sb.packVariant = this.modelPackVariant, Sb.program = this.programWithModel(rb, Sb.defines, Fb)), Sb.program
  }
  programCurrent(bb, Lb, Qb, Yb) {
    return null !== bb.program && !this.packFailed(bb.program) && bb.instancing === Qb && bb.groupId === Yb && this.definesHold(bb, Lb, Qb)
  }
  definesHold(bb, Lb, Qb) {
    return bb.modelVersion === bb.model.version && bb.geometry === wS(Lb) && bb.instanceLayout === this.instanceLayout(Lb.owner, Qb) && bb.definesBits === this.definesBits(Lb.owner) && bb.packVariant === this.modelPackVariant
  }
  modelPackKind(bb) {
    var Lb;
    return 0 === this.modelPackVariant ? null : null !== (Lb = (0, gb.z)(bb, Pb.g.name)) && void 0 !== Lb && Lb.active ? "placed" : bb.item ? "item" : bb.lifeform ? "lifeform" : bb.box ? "box" : null
  }
  instanceLayout(bb, Lb) {
    var Qb, Yb, Vb;
    return "thin" === Lb ? null !== (Vb = this.resources.HYb.get(bb)) && void 0 !== Vb ? Vb : null : "instanced" === Lb && null !== (Qb = null === (Yb = bb._userInstancedBuffersStorage) || void 0 === Yb ? void 0 : Yb.interleavedKinds) && void 0 !== Qb ? Qb : null
  }
  definesBits(bb) {
    const Lb = this.view;
    return (bb.visibility < 1 ? 1 : 0) | (bb.hasVertexAlpha ? 2 : 0) | (bb.applyFog ? 4 : 0) | (bb.useVertexColors ? 8 : 0) | (bb.nonUniformScaling ? 16 : 0) | (Lb.fogEnabled && 0 !== Lb.fogMode ? 32 : 0) | (Lb.lightsEnabled ? 64 : 0) | Lb.lightCount << 7
  }
  prepareLightDefines(bb, Lb, Qb) {
    let Yb = 0;
    if (this.view.lightsEnabled && !Lb) {
      const Lb = Math.min(Qb, 4);
      for (; Yb < this.view.lightCount && (bb[`LIGHT${Yb}`] = !0, bb[`LITE_LIGHT${Yb}_SLOT`] = Yb, Yb++, bb._needNormals = !0, Yb !== Lb););
    }
    for (let Vb = Yb; Vb < 4; Vb++) bb[`LIGHT${Vb}`] = !1, bb[`LITE_LIGHT${Vb}_SLOT`] = void 0
  }
  prepareModelDefines(bb, Lb, Qb, Yb, Vb, Hb) {
    const {
      features: Sb
    } = Qb;
    Yb._needNormals = !1, Yb._needUVs = !1;
    const rb = this.view;
    this.prepareLightDefines(Yb, Qb.disableLighting, Qb.maxSimultaneousLights), Yb.MAINUV1 = !1, Yb.MAINUV2 = !1;
    const fb = Qb.diffuseTexture;
    fb ? (Yb._needUVs = !0, Yb.DIFFUSE = !0, fb.optimizeUVAllocation && (0, eb.Q)(fb.matrix) ? (Yb.DIFFUSEDIRECTUV = fb.uvSet + 1, Yb[`MAINUV${fb.uvSet+1}`] = !0) : Yb.DIFFUSEDIRECTUV = 0, fb.uvSet > 1 && this.warnOnce(`uvset:${Qb.name}`, `${Qb.name} samples UV set ${fb.uvSet+1}, which is not supported`)) : (Yb.DIFFUSE = !1, Yb.DIFFUSEDIRECTUV = 0);
    const mb = Qb.opacityTexture,
      Ab = Qb.emissiveTexture;
    Yb.OPACITY = rS(mb, "OPACITY", Yb), Yb.OPACITYRGB = null !== mb && mb.getAlphaFromRGB, Yb.EMISSIVE = rS(Ab, "EMISSIVE", Yb), (mb && mb.uvSet > 1 || Ab && Ab.uvSet > 1) && this.warnOnce(`uvset:${Qb.name}`, `${Qb.name} samples a UV set past 2, which is not supported`);
    const Fb = Qb.reflectionTexture,
      wb = null !== Fb;
    if (wb) {
      if (!this.resources.boundTexture(Fb)) return !1;
      Yb._needNormals = !0
    }
    Yb.REFLECTION = wb, Yb.REFLECTIONMAP_3D = wb, Yb.REFLECTIONMAP_SKYBOX = wb, Yb.REFLECTIONMAP_OPPOSITEZ = wb && (bb.useRightHandedSystem ? !Fb.invertZ : Fb.invertZ), Yb.ROUGHNESS = wb && Qb.roughness > 0, Yb.REFLECTIONOVERALPHA = wb && Qb.useReflectionOverAlpha, Yb.LITE_REFLECTION_LUMINANCE = wb && "cube" === Fb.source.kind && Fb.source.luminance, (Lb.skeleton || Lb.morphTargetManager) && this.warnOnce(`skin:${Lb.name}`, `${Lb.name} has bones or morph targets, which are not supported`), Yb.FOG = Qb.fogEnabled && Lb.applyFog && rb.fogEnabled && 0 !== rb.fogMode, Yb.NONUNIFORMSCALING = Lb.nonUniformScaling;
    const {
      visibility: Xb,
      hasVertexAlpha: Gb
    } = Lb;
    Yb.ALPHATEST = (0, gb.Z)(Qb, Xb, Gb), Yb.ALPHAFROMDIFFUSE = (0, gb.lb)(Qb), Yb.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== Qb.transparencyMode, Yb.ALPHABLEND = null === Qb.transparencyMode || (0, gb.X)(Qb, Xb, Gb), Yb.PREMULTIPLYALPHA = 7 === Qb.alphaMode || 8 === Qb.alphaMode, Yb.EMISSIVEASILLUMINATION = Qb.useEmissiveAsIllumination, Yb.LINKEMISSIVEWITHDIFFUSE = Qb.linkEmissiveWithDiffuse, Yb.TWOSIDEDLIGHTING = !Qb.backFaceCulling && Qb.twoSidedLighting, Yb.INSTANCES = "none" !== Hb, Yb.THIN_INSTANCES = "thin" === Hb, Yb.LITE_FRONT_LAYER = Vb >= 1;
    for (const {
        feature: zb,
        state: Pb,
        active: gb
      }
      of Sb) {
      var Tb, kb;
      if (gb) null === (Tb = (kb = (0, jL.g)(zb)).prepareDefinesBeforeAttributes) || void 0 === Tb || Tb.call(kb, Pb, Yb, bb, Lb)
    }
    this.modelPackKind(Qb) && (Yb._needNormals = !0), Yb.NORMAL = Yb._needNormals && Lb.isVerticesDataPresent("normal"), Yb.UV1 = Yb._needUVs && Lb.isVerticesDataPresent("uv"), Yb.UV2 = Yb._needUVs && Lb.isVerticesDataPresent("uv2");
    const ib = Lb.useVertexColors && Lb.isVerticesDataPresent("color");
    Yb.VERTEXCOLOR = ib, Yb.VERTEXALPHA = Lb.hasVertexAlpha && ib, Yb.INSTANCESCOLOR = "none" !== Hb && Lb.isVerticesDataPresent("instanceColor");
    for (const {
        feature: zb,
        state: Pb,
        active: gb
      }
      of Sb) {
      var ab, lb;
      if (gb) null === (ab = (lb = (0, jL.g)(zb)).prepareDefines) || void 0 === ab || ab.call(lb, Pb, Yb, bb, Lb, Qb)
    }
    const Nb = bb.MG();
    for (const {
        feature: zb,
        state: Pb,
        active: gb
      }
      of Sb) {
      var sb, xb;
      if (gb && !1 === (null === (sb = (xb = (0, jL.g)(zb)).isReadyForSubMesh) || void 0 === sb ? void 0 : sb.call(xb, Pb, Yb, bb, Nb))) return !1
    }
    return !0
  }
}

function GS(bb, Lb, Qb) {
  return bb.codeVersion !== Lb.version && function(bb, Lb) {
    const Qb = [],
      Yb = [];
    for (const {
        feature: wb,
        state: Xb,
        active: Gb
      }
      of Lb.features) {
      var Vb, Hb, Sb, rb;
      if (Gb) TS(null === (Vb = (Hb = (0, jL.g)(wb)).getCustomCode) || void 0 === Vb ? void 0 : Vb.call(Hb, Xb, "vertex", xb.d.WGSL), Qb), TS(null === (Sb = (rb = (0, jL.g)(wb)).getCustomCode) || void 0 === Sb ? void 0 : Sb.call(rb, Xb, "fragment", xb.d.WGSL), Yb)
    }
    const fb = [];
    for (const {
        feature: wb,
        state: Xb
      }
      of Lb.features) {
      var mb, Ab;
      const bb = null === (mb = (Ab = (0, jL.g)(wb)).getUniforms) || void 0 === mb ? void 0 : mb.call(Ab, Xb, xb.d.WGSL);
      for (const Lb of null !== (Fb = null === bb || void 0 === bb ? void 0 : bb.ubo) && void 0 !== Fb ? Fb : []) {
        var Fb;
        Lb.size && Lb.type && fb.push({
          name: Lb.name,
          type: Lb.type,
          arraySize: Lb.arraySize
        })
      }
    }
    bb.vertexCode = Qb, bb.fragmentCode = Yb, bb.pluginUniforms = fb, bb.codeKey = JSON.stringify([Qb, Yb, fb]), bb.codeVersion = Lb.version
  }(bb, Lb), `${Qb}#${bb.codeKey}`
}

function TS(bb, Lb) {
  if (bb)
    for (const Qb in bb) bb[Qb] && Lb.push([Qb, bb[Qb]])
}
const kS = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class iS {
  constructor(bb) {
    this.warnOnce = bb, this.states = new Map
  }
  renderState(bb, Lb, Qb, Yb) {
    var Vb;
    let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Sb = null !== (Vb = bb.sideOrientation) && void 0 !== Vb ? Vb : Lb.sideOrientation;
    Lb._getWorldMatrixDeterminant() < 0 && (Sb = 0 === Sb ? 1 : 0);
    const rb = "triangle-list" === Hb,
      fb = Qb ? bb.alphaMode : 0,
      mb = (!Qb || (0 === fb || bb.forceDepthWrite)) && !bb.disableDepthWrite,
      Ab = rb && bb.backFaceCulling ? bb.cullBackFaces ? "back" : "front" : "none",
      Fb = rb && 0 !== Sb ? "ccw" : "cw",
      wb = bb.depthFunction,
      Xb = rb ? bb.zOffset : 0,
      Gb = rb ? bb.zOffsetUnits : 0,
      Tb = !bb.disableColorWrite;
    return Yb && Yb.alphaMode === fb && Yb.depthWrite === mb && Yb.depthFunction === wb && Yb.cullMode === Ab && Yb.frontFace === Fb && Yb.zOffset === Xb && Yb.zOffsetUnits === Gb && Yb.colourWrite === Tb && Yb.topology === Hb ? Yb : this.stateFor(fb, mb, wb, Ab, Fb, Xb, Gb, Tb, Hb)
  }
  stateFor(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
    const mb = `${bb}|${Lb}|${Qb}|${Yb}|${Vb}|${Hb}|${Sb}|${rb}|${fb}`;
    let Ab = this.states.get(mb);
    if (!Ab) {
      var Fb;
      const wb = bb ? HL(bb) : null;
      bb && !wb && this.warnOnce(`alpha:${bb}`, `alpha mode ${bb} is not supported`), Ab = {
        key: mb,
        alphaMode: bb,
        depthFunction: Qb,
        zOffset: Hb,
        zOffsetUnits: Sb,
        topology: fb,
        blend: wb,
        depthWrite: Lb,
        depthCompare: Qb && null !== (Fb = kS.get(Qb)) && void 0 !== Fb ? Fb : null,
        cullMode: Yb,
        frontFace: Vb,
        depthBias: -Sb,
        depthBiasSlopeScale: -Hb,
        colourWrite: rb
      }, this.states.set(mb, Ab)
    }
    return Ab
  }
}
var aS = Qb(40879);

function lS(bb) {
  if (!bb.frozen) return -1;
  let Lb = bb.version;
  for (const {
      feature: Qb,
      state: Yb,
      active: Vb
    }
    of bb.features) {
    if (!Vb || !Qb.bind) continue;
    const bb = (0, jL.g)(Qb).uniformsVersion;
    if (!bb) return -1;
    Lb += bb(Yb)
  }
  return Lb
}
class NS {
  constructor(bb, Lb, Qb) {
    this.slots = bb, this.data = Lb, this.textures = Qb, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(bb, Lb) {
    this.write4(bb, Lb, 0, 0, 0, 1)
  }
  updateFloat2(bb, Lb, Qb) {
    this.write4(bb, Lb, Qb, 0, 0, 2)
  }
  updateFloat3(bb, Lb, Qb, Yb) {
    this.write4(bb, Lb, Qb, Yb, 0, 3)
  }
  updateFloat4(bb, Lb, Qb, Yb, Vb) {
    this.write4(bb, Lb, Qb, Yb, Vb, 4)
  }
  updateVector3(bb, Lb) {
    this.write4(bb, Lb.x, Lb.y, Lb.z, 0, 3)
  }
  updateVector4(bb, Lb) {
    this.write4(bb, Lb.x, Lb.y, Lb.z, Lb.w, 4)
  }
  updateColor3(bb, Lb) {
    this.write4(bb, Lb.r, Lb.g, Lb.b, 0, 3)
  }
  updateColor4(bb, Lb, Qb) {
    this.write4(bb, Lb.r, Lb.g, Lb.b, Qb, 4)
  }
  updateFloatsFrom(bb, Lb, Qb, Yb) {
    const Vb = this.slots.get(bb);
    if (!Vb) return;
    const Hb = this.data,
      Sb = Vb.offset;
    for (let rb = 0; rb < Yb; rb++) Hb[Sb + rb] = Lb[Qb + rb]
  }
  updateFloat3TimesFloats(bb, Lb, Qb, Yb) {
    const Vb = this.slots.get(bb);
    if (!Vb) return;
    const Hb = this.data,
      Sb = Vb.offset;
    Hb[Sb] = Lb[Qb] * Yb[0], Hb[Sb + 1] = Lb[Qb + 1] * Yb[1], Hb[Sb + 2] = Lb[Qb + 2] * Yb[2]
  }
  OYb(bb, Lb) {
    const Qb = this.slots.get(bb);
    Qb && this.data.set(Lb.m, Qb.offset)
  }
  updateMatrixFloats(bb, Lb) {
    const Qb = this.slots.get(bb);
    Qb && this.data.set(Lb, Qb.offset)
  }
  updateFloatArray(bb, Lb) {
    const Qb = this.slots.get(bb);
    if (!Qb) return;
    if (!Qb.arraySize || Qb.stride === Qb.floats) return void this.data.set(Lb, Qb.offset);
    const Yb = Math.min(Lb.length, Qb.floats * Qb.arraySize);
    for (let Vb = 0; Vb < Yb; Vb++) this.data[Qb.offset + Math.floor(Vb / Qb.floats) * Qb.stride + Vb % Qb.floats] = Lb[Vb]
  }
  updateArray(bb, Lb) {
    this.updateFloatArray(bb, Lb)
  }
  setTexture(bb, Lb) {
    this.textures.set(bb, Lb), this.expected.delete(bb)
  }
  expectTexture(bb) {
    this.textures.set(bb, null), this.expected.add(bb)
  }
  write4(bb, Lb, Qb, Yb, Vb, Hb) {
    const Sb = this.slots.get(bb);
    if (!Sb) return;
    const rb = this.data,
      fb = Sb.offset;
    rb[fb] = Lb, Hb > 1 && (rb[fb + 1] = Qb), Hb > 2 && (rb[fb + 2] = Yb), Hb > 3 && (rb[fb + 3] = Vb)
  }
}

function sS(bb, Lb) {
  const Qb = cV,
    Yb = aS.h,
    Vb = bb.lights,
    Hb = Math.min(bb.lightCount, 8);
  for (let Sb = 0; Sb < Hb; Sb++) {
    const bb = Qb.lights + Sb * Qb.lightStride,
      Hb = Sb * aS.d;
    Lb[bb] = Vb[Hb + Yb.vector], Lb[bb + 1] = Vb[Hb + Yb.vector + 1], Lb[bb + 2] = Vb[Hb + Yb.vector + 2], Lb[bb + 3] = Vb[Hb + Yb.kind] === aS.g.directional ? 1 : 0, Lb[bb + 4] = Vb[Hb + Yb.diffuse], Lb[bb + 5] = Vb[Hb + Yb.diffuse + 1], Lb[bb + 6] = Vb[Hb + Yb.diffuse + 2], Lb[bb + 7] = Vb[Hb + Yb.range], Lb[bb + 8] = Vb[Hb + Yb.specular], Lb[bb + 9] = Vb[Hb + Yb.specular + 1], Lb[bb + 10] = Vb[Hb + Yb.specular + 2], Lb[bb + 11] = Vb[Hb + Yb.range]
  }
  Lb[Qb.fogInfos] = bb.fogMode, Lb[Qb.fogInfos + 1] = bb.fogStart, Lb[Qb.fogInfos + 2] = bb.fogEnd, Lb[Qb.fogInfos + 3] = bb.fogDensity, Lb[Qb.fogColour] = bb.fogColour[0], Lb[Qb.fogColour + 1] = bb.fogColour[1], Lb[Qb.fogColour + 2] = bb.fogColour[2], Lb[Qb.outputHeight] = bb.renderHeight, Lb[Qb.animTick] = bb.animTick, Lb[Qb.timeMs] = bb.timeMs
}
class xS {
  constructor(bb) {
    this.instancesOf = bb
  }
  refreshModelUniforms(bb, Lb, Qb, Yb) {
    const Vb = lS(Qb);
    if (Vb >= 0 && Vb === Lb.heldVersion && Lb.textures.get("diffuseSampler") === Qb.diffuseTexture && Lb.textures.get("reflectionCubeSampler") === Qb.reflectionTexture && Lb.textures.get("opacitySampler") === Qb.opacityTexture && Lb.textures.get("emissiveSampler") === Qb.emissiveTexture) return !0;
    if (Vb < 0)
      for (const Hb of this.instancesOf(Qb)) Hb.heldVersion = -1;
    return this.writeModelUniforms(bb, Lb, Qb, Yb), Lb.heldVersion = Vb, !1
  }
  writeModelUniforms(bb, Lb, Qb, Yb) {
    const {
      ubo: Vb
    } = Lb, Hb = Qb.diffuseTexture, Sb = Qb.diffuseColor;
    Vb.updateFloat4("vDiffuseColor", Sb[0], Sb[1], Sb[2], Qb.alpha), Hb && (Vb.updateFloat2("vDiffuseInfos", Hb.uvSet, Hb.level), Vb.updateMatrixFloats("diffuseMatrix", Hb.matrix)), Vb.updateFloat("alphaCutOff", Qb.alphaCutOff), Vb.updateFloatsFrom("vEmissiveColor", Qb.emissiveColor, 0, 3), Vb.updateFloat3TimesFloats("vAmbientColor", Yb.ambientColour, 0, Qb.ambientColor);
    const rb = Qb.specularColor;
    Vb.updateFloat4("vSpecularColor", rb[0], rb[1], rb[2], Qb.specularPower), Vb.setTexture("diffuseSampler", Hb);
    const fb = Qb.opacityTexture;
    fb && (Vb.updateFloat2("vOpacityInfos", fb.uvSet, fb.level), Vb.updateMatrixFloats("opacityMatrix", fb.matrix)), Vb.setTexture("opacitySampler", fb);
    const mb = Qb.emissiveTexture;
    mb && (Vb.updateFloat2("vEmissiveInfos", mb.uvSet, mb.level), Vb.updateMatrixFloats("emissiveMatrix", mb.matrix)), Vb.setTexture("emissiveSampler", mb);
    const Ab = Qb.reflectionTexture;
    Ab && Vb.updateMatrixFloats("reflectionMatrix", Ab.matrix), Vb.updateFloat2("vReflectionInfos", Ab ? Ab.level * bb.iblIntensity : 0, Qb.roughness), Vb.setTexture("reflectionCubeSampler", Ab);
    const Fb = bb.MG();
    for (const {
        feature: Gb,
        state: Tb,
        active: kb
      }
      of Qb.features) {
      var wb, Xb;
      if (kb) null === (wb = (Xb = (0, jL.g)(Gb)).bind) || void 0 === wb || wb.call(Xb, Tb, Vb, bb, Fb)
    }
  }
}

function zS(bb) {
  const Lb = bb.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(Lb) ? "u32" : /i32|^vec\di$/.test(Lb) ? "i32" : "f32"
}

function PS(bb, Lb) {
  const Qb = bb.getSize(),
    Yb = zS(Lb),
    Vb = bb => 4 === Qb ? `${bb}x4` : 2 === Qb ? `${bb}x2` : null;
  if ("f32" === Yb) {
    if (5126 === bb.type) return 1 === Qb ? "float32" : Qb >= 2 && Qb <= 4 ? `float32x${Qb}` : null;
    if (!bb.normalized) return null;
    switch (bb.type) {
      case 5121:
        return Vb("unorm8");
      case 5120:
        return Vb("snorm8");
      case 5123:
        return Vb("unorm16");
      case 5122:
        return Vb("snorm16")
    }
    return null
  }
  const Hb = "u32" === Yb ? "uint" : "sint";
  switch (bb.type) {
    case 5125:
    case 5124:
      return 1 === Qb ? `${Hb}32` : Qb <= 4 ? `${Hb}32x${Qb}` : null;
    case 5121:
    case 5120:
      return Vb(`${Hb}8`);
    case 5123:
    case 5122:
      return Vb(`${Hb}16`)
  }
  return null
}

function gS(bb) {
  var Lb;
  const Qb = /(8|16|32)(?:x(\d))?$/.exec(bb);
  return Qb ? Number(Qb[1]) / 8 * Number(null !== (Lb = Qb[2]) && void 0 !== Lb ? Lb : 1) : 4
}
class JS {
  constructor(bb, Lb, Qb) {
    this.resources = bb, this.limits = Lb, this.warnOnce = Qb, this.layouts = new Map
  }
  resolveInputs(bb, Lb, Qb, Yb) {
    const Vb = [],
      Hb = Qb.program.attributes,
      Sb = [];
    for (let Ab = 0; Ab < Hb.length; Ab++) {
      const Qb = Hb[Ab],
        rb = Qb.optional ? null : this.resources.vertexInput(bb, Qb.name, Yb);
      if (!rb) {
        const bb = zS(Qb.type),
          Lb = "u32" === bb ? "uint32x4" : "i32" === bb ? "sint32x4" : "float32x4";
        Sb.push(null);
        const Yb = Vb.find((bb => null === bb.data));
        Yb ? Yb.attributes.push({
          shaderLocation: Ab,
          offset: 0,
          format: Lb
        }) : Vb.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: Ab,
            offset: 0,
            format: Lb
          }]
        });
        continue
      }
      const fb = rb.getBuffer();
      Sb.push(rb);
      const mb = PS(rb, Qb.type);
      if (!mb) return this.warnOnce(`format:${Lb}:${Qb.name}`, `${Lb}'s ${Qb.name} (type ${rb.type}, size ${rb.getSize()}) has no WebGPU vertex format`), null;
      const Fb = rb.getIsInstanced() ? "instance" : "vertex",
        wb = rb.byteStride,
        Xb = gS(mb),
        Gb = Vb.find((bb => bb.data === fb && bb.stride === wb && bb.step === Fb && rb.byteOffset >= bb.base && rb.byteOffset - bb.base + Xb <= wb));
      Gb ? Gb.attributes.push({
        shaderLocation: Ab,
        offset: rb.byteOffset - Gb.base,
        format: mb
      }) : Vb.push({
        data: fb,
        base: rb.byteOffset,
        stride: wb,
        step: Fb,
        attributes: [{
          shaderLocation: Ab,
          offset: 0,
          format: mb
        }]
      })
    }
    if (Vb.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Lb}`, `${Lb} needs ${Vb.length} vertex buffers`), null;
    let rb = "";
    for (const Ab of Vb) {
      rb += `${Ab.stride}${"instance"===Ab.step?"i":"v"}`;
      for (const bb of Ab.attributes) rb += `,${bb.shaderLocation}:${bb.offset}:${bb.format}`;
      rb += ";"
    }
    let fb = this.layouts.get(rb);
    fb || (fb = {
      key: rb,
      buffers: Vb.map((bb => ({
        arrayStride: bb.stride,
        stepMode: bb.step,
        attributes: bb.attributes
      }))),
      instanceEnds: Vb.map((bb => {
        let Lb = -1;
        if ("instance" === bb.step)
          for (const Qb of bb.attributes) Lb = Math.max(Lb, Qb.offset + gS(Qb.format));
        return Lb
      }))
    }, this.layouts.set(rb, fb));
    const mb = Vb.map((bb => bb.base));
    return {
      program: Qb,
      sources: Sb,
      layout: fb,
      slotData: Vb.map((bb => bb.data)),
      sZ: mb,
      buffers: [],
      offsets: mb,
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

function eS(bb, Lb, Qb, Yb) {
  const Vb = Lb.program.program.attributes;
  for (let Hb = 0; Hb < Vb.length; Hb++) {
    if ((Vb[Hb].optional ? null : Qb.vertexInput(bb, Vb[Hb].name, Yb)) !== Lb.sources[Hb]) return !1
  }
  return !0
}
var KS = Qb(40620);
const pS = new KS.jG,
  MS = new KS.jG,
  oS = new KS.Quaternion,
  jS = new Float64Array(3),
  IS = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  ES = new WeakMap,
  OS = new Float64Array(16);

function BS(bb, Lb, Qb) {
  var Yb;
  const Vb = Qb.worldMatrix;
  bb.updateFloat3("viewFrom", Vb[12], Vb[13], Vb[14]), bb.updateFloatsFrom("zenithOffset", Lb.cameraOffset, 0, 3), bb.updateFloatsFrom("up", Lb.up, 0, 3), Lb.luminance > 0 && ES.set(Lb, Lb.luminance);
  const Hb = null !== (Yb = ES.get(Lb)) && void 0 !== Yb ? Yb : 0;
  var Sb;
  bb.updateFloat("exposure", Hb), bb.updateFloat("exposureScale", Hb > 0 ? (Sb = Hb, Math.log2(2 / Math.pow(Sb, 4))) : 0), bb.updateFloat("turbidity", Lb.turbidity), bb.updateFloat("rayleigh", Lb.rayleigh), bb.updateFloat("mieStrength", Lb.mieCoefficient), bb.updateFloat("mieFocus", Lb.mieDirectionalG), bb.updateFloatsFrom("tint", Lb.tint, 0, 3), bb.updateFloat("fogOn", Lb.fog && Qb.fogEnabled && 0 !== Qb.fogMode ? 1 : 0), bb.updateFloat("ditherOn", Lb.dithering ? 1 : 0);
  const rb = Lb.sunPosition;
  if (pS.set(rb[0], rb[1], rb[2]), !Lb.useSunPosition) {
    const bb = Math.PI * (Lb.inclination - .5),
      Qb = 2 * Math.PI * (Lb.azimuth - .5);
    pS.set(Lb.distance * Math.cos(Qb) * Math.cos(bb), Lb.distance * Math.sin(-bb), Lb.distance * Math.sin(Qb) * Math.cos(bb)), KS.Quaternion.FromUnitVectorsToRef(KS.jG.UpReadOnly, MS.set(Lb.up[0], Lb.up[1], Lb.up[2]), oS), pS.rotateByQuaternionToRef(oS, pS)
  }
  bb.updateVector3("sun", pS), jS[0] = pS.x, jS[1] = pS.y, jS[2] = pS.z;
  const fb = CL(Lb, jS, IS);
  bb.updateFloatsFrom("sunDir", fb.sunDir, 0, 3), bb.updateFloat("sunE", fb.sunE), bb.updateFloatsFrom("inScatterR", fb.inScatterR, 0, 3), bb.updateFloatsFrom("inScatterM", fb.inScatterM, 0, 3), bb.updateFloatsFrom("extinctionBeta", fb.extinctionBeta, 0, 3), bb.updateFloat("sunsetMix", fb.sunsetMix), bb.updateFloat("sunDiscE", fb.sunDiscE), bb.updateFloat("mieScale", fb.mieScale), bb.updateFloat("mieBase", fb.mieBase), bb.updateFloat("mieSlope", fb.mieSlope)
}

function hS(bb, Lb) {
  const Qb = Lb.fogEnabled && 0 !== Lb.fogMode ? 1 : 0,
    Yb = Lb.fogColour;
  bb.updateFloat3("fogColour", Yb[0] * Qb, Yb[1] * Qb, Yb[2] * Qb), bb.updateFloatsFrom("skyLightColour", Lb.skyLightColour, 0, 3), bb.updateFloatsFrom("ambientLightColour", Lb.ambientLightColour, 0, 3);
  const Vb = Lb.HSb;
  bb.updateFloat("sunOpacity", Vb[0]), bb.updateFloat("moonOpacity", Vb[1]), bb.updateFloat("starOpacity", Vb[2])
}

function tS(bb, Lb) {
  const Qb = OS;
  Qb[0] = Lb.far, Qb[5] = Lb.far, Qb[10] = Lb.far, Qb[15] = 1;
  const Yb = bb.infiniteDistance;
  for (let Vb = 0; Vb < 3; Vb++) Qb[12 + Vb] = bb.position[Vb] + (Yb ? Lb.worldMatrix[12 + Vb] : 0);
  return OS
}
var CS;
const qS = "earth-sky-lut",
  uS = new WeakMap;

function cS(bb) {
  let Lb = uS.get(bb);
  if (!Lb) {
    const Qb = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    Lb = {
      view: bb.createTexture({
        label: qS,
        size: [...vL],
        format: "rgba16float",
        usage: Qb
      }).createView(),
      sampler: bb.createSampler({
        label: qS,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, uS.set(bb, Lb)
  }
  return Lb
}

function yS() {
  const {
    lookup: bb,
    lookupSampler: Lb
  } = IL.x, Qb = GPUShaderStage.FRAGMENT;
  return [{
    binding: bb,
    visibility: Qb,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: Lb,
    visibility: Qb,
    sampler: {
      type: "filtering"
    }
  }]
}

function WS(bb) {
  const {
    view: Lb,
    sampler: Qb
  } = cS(bb), {
    lookup: Yb,
    lookupSampler: Vb
  } = IL.x;
  return [{
    binding: Yb,
    resource: Lb
  }, {
    binding: Vb,
    resource: Qb
  }]
}
const DS = [...new Set((null !== (CS = WH().match(/\bsky\.\w+/g)) && void 0 !== CS ? CS : []).map((bb => bb.slice(4))))].map((bb => sH.slots.get(bb)));
class US {
  constructor(bb, Lb) {
    this.device = bb, this.handle = {}, this.drawn = new Float32Array(sH.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const Qb = cS(bb);
    this.target = Qb.view, Lb.bindEngineTexture(this.handle, Qb), this.layout = bb.createBindGroupLayout({
      label: qS,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(bb, Lb) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: Qb
    } = this;
    if (DS.every((Lb => {
        let {
          offset: Yb,
          floats: Vb
        } = Lb;
        for (let Hb = Yb; Hb < Yb + Vb; Hb++)
          if (bb[Hb] !== Qb[Hb]) return !1;
        return !0
      }))) return;
    let Yb = this.groups.get(Lb);
    Yb || (Yb = this.device.createBindGroup({
      label: qS,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: Lb
        }
      }]
    }), this.groups.set(Lb, Yb)), this.pending = {
      data: bb,
      group: Yb
    }
  }
  encode(bb) {
    const {
      pending: Lb,
      pipeline: Qb
    } = this;
    if (!Lb || !Qb) return;
    this.pending = null, this.drawn.set(Lb.data.subarray(0, this.drawn.length));
    const Yb = bb.beginRenderPass({
      label: qS,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    Yb.setPipeline(Qb), Yb.setBindGroup(0, Lb.group), Yb.draw(3), Yb.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const bb = this.device.createShaderModule({
      label: qS,
      code: WH()
    });
    this.device.createRenderPipelineAsync({
      label: qS,
      layout: this.device.createPipelineLayout({
        label: qS,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: bb,
        entryPoint: "vs"
      },
      fragment: {
        module: bb,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((bb => {
      this.pipeline = bb
    }), (bb => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", bb), AL(this.device, "mesh", qS, bb)
    }))
  }
}
var ZS = Qb(41078),
  nS = Qb(40919);
const vS = new Float64Array(9),
  RS = new Float64Array(3),
  dS = new Float64Array(4);

function br(bb, Lb) {
  return vS[3 * bb] * vS[3 * Lb] + vS[3 * bb + 1] * vS[3 * Lb + 1] + vS[3 * bb + 2] * vS[3 * Lb + 2]
}

function Lr(bb, Lb, Qb) {
  return RS[bb] * RS[Lb] - br(bb, Lb) / Qb
}

function Qr(bb, Lb, Qb, Yb, Vb) {
  const Hb = Math.sqrt(Lb * Lb - bb * Qb),
    Sb = Math.floor((Lb - Hb) / Qb) - 2,
    rb = Math.ceil((Lb + Hb) / Qb) + 2,
    fb = Qb > 0 && Sb <= rb;
  dS[Vb] = fb ? Math.min(Math.max(Sb, 0), Yb) : 0, dS[Vb + 1] = fb ? Math.min(Math.max(rb, 0), Yb) : Yb
}

function Yr(bb, Lb, Qb, Yb, Vb, Hb) {
  bb[4 * Lb] = Qb, bb[4 * Lb + 1] = Yb, bb[4 * Lb + 2] = Vb, bb[4 * Lb + 3] = Hb
}

function Vr(bb, Lb, Qb, Yb, Vb) {
  const Hb = Lb;
  if (Hb[1] || Hb[3] || Hb[4] || Hb[7] || Hb[12] || Hb[13] || Hb[15] || !(Hb[0] && Hb[5] && Hb[11] && Yb > 0 && Vb > 0)) return !1;
  const Sb = 1 / Hb[11],
    rb = 2 / (Hb[0] * Yb),
    fb = -2 / (Hb[5] * Vb),
    mb = -(1 + Hb[8] * Sb) / Hb[0],
    Ab = (1 - Hb[9] * Sb) / Hb[5];
  for (let Tb = 0; Tb < 3; Tb++) vS[Tb] = Qb[Tb] * rb, vS[3 + Tb] = Qb[4 + Tb] * fb, vS[6 + Tb] = Qb[Tb] * mb + Qb[4 + Tb] * Ab + Qb[8 + Tb] * Sb;
  const Fb = br(2, 2),
    wb = Math.cos(bb.angle) * Math.sqrt(Fb);
  if (!(wb > 0)) return !1;
  const Xb = bb.uniform,
    Gb = bb.screen;
  Gb[0] = br(0, 0) / Fb, Gb[1] = 2 * br(0, 1) / Fb, Gb[2] = br(1, 1) / Fb, Gb[3] = 2 * br(0, 2) / Fb, Gb[4] = 2 * br(1, 2) / Fb;
  for (let Tb = 0; Tb < 3; Tb++) RS[Tb] = (vS[3 * Tb] * Xb[0] + vS[3 * Tb + 1] * Xb[1] + vS[3 * Tb + 2] * Xb[2]) / wb, Gb[5 + Tb] = RS[Tb];
  return function(bb, Lb, Qb, Yb) {
    const Vb = Lr(0, 0, bb),
      Hb = Lr(0, 1, bb),
      Sb = Lr(1, 1, bb),
      rb = Lr(0, 2, bb),
      fb = Lr(1, 2, bb),
      mb = Lr(2, 2, bb),
      Ab = Vb * Sb - Hb ** 2;
    Qr(Sb * mb - fb ** 2, Hb * fb - rb * Sb, Ab, Lb, 0), Qr(Vb * mb - rb ** 2, Hb * rb - Vb * fb, Ab, Qb, 2);
    const Fb = dS[0],
      wb = dS[1],
      Xb = dS[2],
      Gb = dS[3];
    Yr(Yb, 0, 0, 0, Lb, Xb), Yr(Yb, 1, 0, Gb, Lb, Qb - Gb), Yr(Yb, 2, 0, Xb, Fb, Gb - Xb), Yr(Yb, 3, wb, Xb, Lb - wb, Gb - Xb), Yr(Yb, 4, Fb, Xb, wb - Fb, Gb - Xb)
  }(Fb, Yb, Vb, bb.cut), bb.width = Yb, bb.height = Vb, !0
}
class Hr {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function Sr(bb, Lb, Qb, Yb, Vb) {
  const Hb = bb[Lb + 12] - Qb[0],
    Sb = bb[Lb + 13] - Qb[1],
    rb = bb[Lb + 14] - Qb[2],
    fb = Math.hypot(Hb, Sb, rb),
    mb = Math.hypot(bb[Lb], bb[Lb + 1], bb[Lb + 2]),
    Ab = Math.hypot(bb[Lb + 4], bb[Lb + 5], bb[Lb + 6]);
  return fb > 0 && mb > 0 && Ab > 0 && (Vb.angle = Math.atan(Math.hypot(mb, Ab) / (2 * fb)) + Yb, Vb.pad = Yb, Vb.ringTan = 1.6 * Math.min(mb, Ab) / (2 * fb), Vb.uniform[0] = Hb / fb, Vb.uniform[1] = Sb / fb, Vb.uniform[2] = rb / fb, Vb.uniform[3] = Math.cos(Vb.angle), !0)
}

function rr(bb, Lb, Qb) {
  const Yb = Math.min(Math.abs(bb[0]) * Lb, Math.abs(bb[5]) * Qb) / 2;
  return Yb > 0 ? Math.atan(1 / Yb) : Math.PI / 2
}

function fr(bb, Lb) {
  const Qb = bb.angle + Lb;
  return Lb <= bb.pad && Qb < Math.PI / 2 && Math.tan(Qb) <= bb.ringTan
}

function mr(bb, Lb) {
  const Qb = bb.uniform,
    Yb = -Math.sin(bb.angle);
  for (let Vb = 8; Vb < 24; Vb += 4)
    if (Lb[Vb] * Qb[0] + Lb[Vb + 1] * Qb[1] + Lb[Vb + 2] * Qb[2] < Yb) return !1;
  return !0
}
const Ar = (bb, Lb) => ({
    srcFactor: bb,
    dstFactor: Lb,
    operation: "add"
  }),
  Fr = new WeakMap,
  wr = {
    color: dH.color,
    alpha: Ar("one", "one-minus-src-alpha")
  };
class Xr {
  constructor() {
    this.geometry = (0, nS.j)(function() {
      const bb = (0, ZS.j)({
          width: 1,
          height: 1
        }),
        {
          positions: Lb,
          normals: Qb,
          uvs: Yb,
          indices: Vb
        } = bb,
        Hb = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Sb of [1, 1.6])
        for (let Vb = 0; Vb < 4; Vb++) Lb.push(bb.positions[3 * Vb] * Sb, bb.positions[3 * Vb + 1] * Sb, 0), Qb.push(0, 0, -1), Yb.push((bb.uvs[2 * Vb] - .5) * Sb + .5, (bb.uvs[2 * Vb + 1] - .5) * Sb + .5), Hb.push(1, 1, 1, 0);
      for (let Sb = 0; Sb < 4; Sb++) {
        const bb = (Sb + 1) % 4;
        Vb.push(4 + Sb, 8 + Sb, 8 + bb, 4 + Sb, 8 + bb, 4 + bb)
      }
      return {
        positions: Lb,
        normals: Qb,
        uvs: Yb,
        indices: Vb,
        named: {
          color: Hb
        }
      }
    }()), this.cone = new Hr, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new Hr, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  wX(bb, Lb, Qb) {
    this.projection.set(Qb.projectionMatrix);
    const Yb = rr(Qb.projectionMatrix, Qb.renderWidth, Qb.renderHeight),
      Vb = this.eye;
    for (let Sb = 0; Sb < 3; Sb++) Vb[Sb] = Qb.worldMatrix[12 + Sb];
    this.width = Qb.renderWidth, this.height = Qb.renderHeight, this.sighted = null;
    let Hb = null;
    for (const Sb of bb) {
      const bb = Sb.material.model,
        rb = Sb.slotOffset / 4,
        fb = this.spare;
      if (null !== bb && void 0 !== bb && bb.skyBody && bb.alpha * Lb[rb + 16] > 0 && (this.sighted ??= Sb, Sr(Lb, rb, Vb, Yb, fb) && mr(fb, Qb.frustum) && fr(fb, Yb))) {
        if (Hb) return null;
        Hb = Sb, this.spare = this.cone, this.cone = fb, this.opaque = bb.alpha * Lb[rb + 16] >= 1
      }
    }
    return Hb && Vr(this.cone, Qb.projectionMatrix, Qb.worldMatrix, Qb.renderWidth, Qb.renderHeight) ? Hb : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(bb, Lb, Qb) {
    const Yb = this.madeOf;
    return Yb[0] === bb && Yb[1] === Lb && Yb[2] === Qb.program && Yb[3] === Qb.state || (Yb.splice(0, 4, bb, Lb, Qb.program, Qb.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(bb, Lb) {
    (this.building ? Lb && this.complete : this.warmOn.has(bb)) ? this.warmOn.add(bb): (this.warmOn.delete(bb), this.cold = !0)
  }
  secondKey(bb) {
    let Lb = this.secondKeys.get(bb);
    return Lb || (Lb = {}, this.secondKeys.set(bb, Lb)), Lb
  }
  warm(bb) {
    for (const Lb of bb) this.warmDraw(Lb)
  }
  warmDraw(bb) {
    let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    bb ? Lb.push(bb) : this.complete = !1
  }
  set(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
    for (const rb of bb) rb === Vb ? this.list.push(Hb, Sb) : this.list.push(rb === bb[0] ? Lb : rb === Qb ? Yb : rb);
    this.twins.set(Lb, bb[0]), this.needs.push(Lb, bb[0]), Yb && (this.twins.set(Yb, Qb), this.needs.push(Yb, Qb)), this.needs.push(Hb, Sb)
  }
  setNight(bb, Lb, Qb, Yb) {
    this.list.push(bb[0], Yb, Lb);
    for (const Vb of bb) Vb !== bb[0] && Vb !== Lb && Vb !== Qb && this.list.push(Vb);
    this.needs.push(bb[0], Lb, Yb)
  }
  draw(bb, Lb) {
    if (0 === this.twins.size) return Lb(this.list);
    const {
      cut: Qb,
      width: Yb,
      height: Vb
    } = this.cone, Hb = this.one;
    let Sb = 0;
    for (const rb of this.list) {
      const fb = this.twins.get(rb);
      if (Hb[0] = rb, fb) {
        for (let Yb = 0; Yb < Qb.length; Yb += 4) Qb[Yb + 2] > 0 && Qb[Yb + 3] > 0 && (bb.setScissorRect(Qb[Yb], Qb[Yb + 1], Qb[Yb + 2], Qb[Yb + 3]), Hb[0] = Yb < 16 ? fb : rb, Sb += Lb(Hb));
        bb.setScissorRect(0, 0, Yb, Vb)
      } else Sb += Lb(Hb)
    }
    return Sb
  }
  fits(bb) {
    const {
      targetWidth: Lb,
      targetHeight: Qb
    } = bb;
    return Lb === this.cone.width && Qb === this.cone.height && fr(this.cone, rr(this.projection, Lb, Qb))
  }
  aheadOn(bb) {
    return this.ahead && bb.targetWidth === this.width && bb.targetHeight === this.height
  }
}
class Gr {
  constructor(bb, Lb) {
    this.device = bb, this.resources = Lb, this.version = 0, this.data = new Float32Array(rQ.floats), this.ubo = new NS(rQ.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(bb, Lb, Qb, Yb) {
    var Vb;
    if (! function(bb) {
        return !!bb && LQ.c.some((Lb => {
          var Qb;
          return !(null === (Qb = (0, EL.e)(bb.defineFor(Lb))) || void 0 === Qb || !Qb.sky)
        }))
      }(Yb)) return;
    const Hb = this.ubo;
    let Sb = mQ;
    Lb && (BS(Hb, Lb, bb), hS(Hb, bb), Hb.updateFloat4("fogInfos", bb.fogMode, bb.fogStart, bb.fogEnd, bb.fogDensity), Hb.updateFloatsFrom("boxCentre", tS(Lb, bb), 12, 3), Hb.updateFloat("boxHalf", bb.far / 2), Sb = AQ);
    let rb = null;
    !Lb && Qb && (rb = this.resources.boundTexture(Qb), rb && (Hb.updateMatrixFloats("cubeMatrix", Qb.matrix), Hb.updateFloat("cubeLevel", Qb.level), Hb.updateFloat("cubeOppositeZ", Qb.invertZ ? 1 : 0), Hb.updateFloat("cubeLuminance", "cube" === Qb.source.kind && Qb.source.luminance ? 1 : 0), Sb = FQ)), Hb.updateFloatsFrom("clear", bb.clearColour, 0, 3), Hb.updateFloat("kind", Sb), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (Vb = rb) && void 0 !== Vb ? Vb : this.standInCube())
  }
  entries() {
    var bb;
    const Lb = IL.x,
      Qb = null !== (bb = this.cube) && void 0 !== bb ? bb : this.standInCube();
    return [{
      binding: Lb.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: Lb.cube,
      resource: Qb.view
    }, {
      binding: Lb.sampler,
      resource: Qb.sampler
    }, ...WS(this.device)]
  }
  bindCube(bb) {
    var Lb;
    (null === (Lb = this.cube) || void 0 === Lb ? void 0 : Lb.view) === bb.view && this.cube.sampler === bb.sampler || (this.cube = bb, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * rQ.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const bb = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: bb.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: "shader-pack-sky-stand-in"
        })
      }
    }
    return this.standIn
  }
}
var Tr = Qb(42437);
const kr = new WeakMap,
  ir = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  ar = new WeakMap;

function lr(bb) {
  let Lb = ar.get(bb);
  if (!Lb) {
    const Qb = IL.r,
      Yb = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      Vb = bb.createTexture({
        label: "shader-pack-noise",
        size: [Qb, Qb],
        format: "rgba8unorm",
        usage: Yb
      });
    bb.queue.writeTexture({
      texture: Vb
    }, (0, IL.Q)(), {
      bytesPerRow: 4 * Qb
    }, [Qb, Qb]);
    const Hb = bb.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    Lb = {
      view: Vb.createView(),
      sampler: Hb
    }, ar.set(bb, Lb)
  }
  return Lb
}
const Nr = {
  tile: new WeakMap,
  reach: new WeakMap
};

function sr(bb, Lb) {
  let Qb = Nr[Lb].get(bb);
  if (!Qb) {
    const Yb = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [Vb, Hb] = "tile" === Lb ? ["sky-cells", "r32float"] : ["sky-cell-reach", Tr.e.reach.format];
    Qb = bb.createTexture({
      label: Vb,
      size: [Tr.e.size, Tr.e.size],
      format: Hb,
      usage: Yb
    }).createView(), Nr[Lb].set(bb, Qb)
  }
  return Qb
}

function xr(bb) {
  return sr(bb, "tile")
}

function zr(bb) {
  return sr(bb, "reach")
}

function Pr(bb) {
  return `${bb.depth?"-depth":""}${bb.sunShadow?"-shadow":""}${bb.shadowMask?"-mask":""}${bb.sky?"-sky":""}${bb.noise?"-noise":""}${bb.cells?"-cells":""}${"reach"===bb.cells?"-reach":""}`
}

function gr(bb) {
  let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${bb.depth||Lb&&bb.shadowMask?"terrain-":""}shader-pack-inputs${Pr(bb)}`
}

function Jr(bb, Lb) {
  let Qb = kr.get(bb);
  Qb || (Qb = new Map, kr.set(bb, Qb));
  const Yb = Pr(Lb);
  let Vb = Qb.get(Yb);
  if (!Vb) {
    const Hb = [{
      binding: IL.d,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: IL.i
      }
    }, {
      binding: IL.F,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (Lb.depth && Hb.push({
        binding: IL.v,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Lb.sunShadow && Hb.push(... function() {
        const bb = GPUShaderStage.FRAGMENT,
          Lb = IL.y;
        return [{
          binding: Lb.uniform,
          visibility: bb,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: Lb.Uw,
          visibility: bb,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Lb.special,
          visibility: bb,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Lb.volume,
          visibility: bb,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: Lb.sampler,
          visibility: bb,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: Lb.entities,
          visibility: bb,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Lb.entityGrids,
          visibility: bb,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), Lb.shadowMask && Hb.push({
        binding: IL.B,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Lb.sky && Hb.push(... function() {
        const bb = GPUShaderStage.FRAGMENT,
          Lb = IL.x;
        return [{
          binding: Lb.uniform,
          visibility: bb,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * rQ.floats
          }
        }, {
          binding: Lb.cube,
          visibility: bb,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: Lb.sampler,
          visibility: bb,
          sampler: {
            type: "filtering"
          }
        }, ...yS()]
      }()), Lb.noise && Hb.push(... function() {
        const bb = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: IL.q.texture,
          visibility: bb,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: IL.q.sampler,
          visibility: bb,
          sampler: {
            type: "filtering"
          }
        }]
      }()), Lb.cells) {
      const bb = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Hb.push({
        binding: Tr.e.texture,
        visibility: bb,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === Lb.cells && Hb.push({
        binding: Tr.e.reach.texture,
        visibility: bb,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    Vb = bb.createBindGroupLayout({
      label: gr(Lb),
      entries: Hb
    }), Qb.set(Yb, Vb)
  }
  return Vb
}

function er(bb) {
  return Jr(bb, ir)
}

function Kr(bb, Lb) {
  if (!Lb) return !1;
  const Qb = (0, EL.e)(bb);
  return !!Qb && hY(Qb, Lb)
}

function pr(bb) {
  var Lb;
  return !(null === (Lb = (0, EL.e)(bb)) || void 0 === Lb || !Lb.sky)
}

function Mr(bb) {
  var Lb;
  return !(null === (Lb = (0, EL.e)(bb)) || void 0 === Lb || !Lb.noise)
}

function or(bb) {
  const Lb = (0, EL.e)(bb);
  return null !== Lb && void 0 !== Lb && Lb.skyCellReach ? "reach" : !(null === Lb || void 0 === Lb || !Lb.skyCells) && "tile"
}

function jr(bb, Lb) {
  let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!TV(Lb)) return [];
  return [Jr(bb, {
    depth: fV(Lb.packVariant),
    sunShadow: Kr(Lb.packVariant, Qb),
    shadowMask: Yb,
    sky: pr(Lb.packVariant),
    noise: Mr(Lb.packVariant),
    cells: or(Lb.packVariant)
  })]
}
class Ir {
  constructor(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = bb, this.sunShadow = Qb, this.sky = Yb, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(IL.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = bb.createBuffer({
      label: "shader-pack-inputs",
      size: IL.i,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Vb = (0, IL.I)(Lb);
    this.textures = bb.createBuffer({
      label: "shader-pack-textures",
      size: Vb.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), bb.queue.writeBuffer(this.textures, 0, Vb), this.bindGroup = bb.createBindGroup({
      label: "shader-pack-inputs",
      layout: er(bb),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: IL.d,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: IL.F,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(bb, Lb, Qb) {
    (0, IL.S)(this.data, {
      seconds: bb.seconds(),
      lit: Qb,
      renderOffset: bb.renderOffset(),
      sunDirection: bb.sunDirection(),
      eyePosition: Lb,
      shadowDirection: bb.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(bb, Lb) {
    var Qb;
    let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const rb = Lb ? this.sunShadow : null;
    if ((Lb || Yb) && !rb) throw new Error("A shader pack program binds sun shadows on a page without them");
    const fb = Vb ? this.sky : null;
    if (Vb && !fb) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!bb && !rb && !fb && !Hb && !Sb) return this.bindGroup;
    bb && this.depthView !== bb && (this.depthView = bb, this.forgetGroups((bb => bb.depth))), Yb && this.maskView !== Yb && (this.maskView = Yb, this.forgetGroups((bb => !!bb.shadowMask))), fb && this.skyVersion !== fb.version && (this.skyVersion = fb.version, this.forgetGroups((bb => !!bb.sky)));
    const mb = (bb ? 1 : 0) | (rb ? 2 : 0) | (Yb ? 4 : 0) | (fb ? 8 : 0) | (Hb ? 16 : 0) | (Sb ? 32 : 0) | ("reach" === Sb ? 64 : 0);
    let Ab = null === (Qb = this.partsBindGroups[mb]) || void 0 === Qb ? void 0 : Qb.group;
    if (!Ab) {
      const Lb = {
          depth: !!bb,
          sunShadow: !!rb,
          shadowMask: !!Yb,
          sky: Vb,
          noise: Hb,
          cells: Sb
        },
        Qb = this.entries();
      if (bb && Qb.push({
          binding: IL.v,
          resource: bb
        }), rb && Qb.push(...rb.entries()), Yb && Qb.push({
          binding: IL.B,
          resource: Yb
        }), fb && Qb.push(...fb.entries()), Hb) {
        const {
          view: bb,
          sampler: Lb
        } = lr(this.device);
        Qb.push({
          binding: IL.q.texture,
          resource: bb
        }, {
          binding: IL.q.sampler,
          resource: Lb
        })
      }
      Sb && Qb.push({
        binding: Tr.e.texture,
        resource: xr(this.device)
      }), "reach" === Sb && Qb.push({
        binding: Tr.e.reach.texture,
        resource: zr(this.device)
      }), Ab = this.device.createBindGroup({
        label: gr(Lb, !0),
        layout: Jr(this.device, Lb),
        entries: Qb
      }), this.partsBindGroups[mb] = {
        parts: Lb,
        group: Ab
      }
    }
    return Ab
  }
  forgetGroups(bb) {
    for (const [Lb, Qb] of this.partsBindGroups.entries()) Qb && bb(Qb.parts) && (this.partsBindGroups[Lb] = void 0)
  }
  bind(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    bb.setBindGroup(IL.h, this.bindGroupFor(Lb, Qb, Yb, Vb, Hb, Sb))
  }
}
const Er = {
  name: "earthSky",
  uniqueId: -1
};
class Or {
  constructor(bb, Lb, Qb) {
    this.meshes = bb, this.device = Lb, this.resources = Qb, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new Xr, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const bb = this.skyPackVariant,
      Lb = nH(bb),
      Qb = this.meshes.programOnce(Lb, Lb, {
        ...ir,
        noise: Mr(bb),
        cells: or(bb)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => vH(bb)));
    return Qb && !Qb.failed ? Qb : this.plainEarthSky(!1)
  }
  plainEarthSky(bb) {
    return bb ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", vH(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", vH(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const bb = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(nH(this.skyPackVariant));
    return bb && !bb.failed ? bb.key : "earthSky"
  }
  pushEarthSky(bb, Lb) {
    this.earthSkyLut ??= new US(this.device, this.resources);
    const Qb = this.meshes.lists.skyDraws[0],
      Yb = Qb && function(bb) {
        var Lb;
        const Qb = bb.material.model,
          Yb = null === Qb || void 0 === Qb ? void 0 : Qb.reflectionTexture,
          Vb = null === (Lb = bb.unit) || void 0 === Lb ? void 0 : Lb.owner;
        if (null === Qb || void 0 === Qb || !Qb.stars || !Yb || "cube" !== Yb.source.kind || !Yb.source.luminance || Yb.invertZ || !Vb) return !1;
        return function(bb) {
          for (let Lb = 0; Lb < 16; Lb++)
            if (bb[Lb] !== (Lb % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(Yb.matrix) && Vb.infiniteDistance && function(bb) {
          const Lb = bb[0];
          return Lb > 0 && bb[5] === Lb && bb[10] === Lb && 0 === bb[1] && 0 === bb[2] && 0 === bb[4] && 0 === bb[6] && 0 === bb[8] && 0 === bb[9]
        }(Vb.getWorldMatrix().m) && !(Qb.fogEnabled && Vb.applyFog)
      }(Qb) ? Qb : null;
    let Vb = null;
    if (Yb) {
      const bb = Yb.material.model.reflectionTexture;
      Vb = this.starsAt ??= {
        cube: bb,
        brightness: 0
      }, Vb.cube = bb, Vb.brightness = function(bb, Lb) {
        var Qb, Yb;
        const Vb = bb.material.model;
        return Vb.reflectionTexture.level * Lb * Vb.alpha * (null !== (Qb = null === (Yb = bb.unit) || void 0 === Yb ? void 0 : Yb.owner.visibility) && void 0 !== Qb ? Qb : 1)
      }(Yb, Lb)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(bb, Yb, Vb);
    const Hb = !!Vb && Vb.brightness > 0,
      Sb = this.earthSkyDraw(this.plainEarthSky(Hb), bb, Vb);
    if (!Sb) return;
    this.placeEarthSky(Sb, bb);
    const rb = this.meshes.compiling > 0 || !Sb.inputs.pipeline;
    !Hb && rb ? this.standIn(Sb, this.plainEarthSky(!0), bb, Vb) : rb && this.earthSkyStarless && this.standIn(Sb, this.earthSkyStarless, bb, null), Yb && this.meshes.lists.skyDraws.shift(), Sb.warms = Yb, this.meshes.lists.skyDraws.unshift(Sb)
  }
  pushPackSky(bb, Lb, Qb) {
    const Yb = this.packSkyProgram(),
      Vb = Yb.program.material.slots.has(zH),
      Hb = Lb && Qb.brightness > 0 && Vb ? this.starsProgram(!1) : null,
      Sb = Hb && this.earthSkyDraw(Hb, bb, Qb),
      rb = this.earthSkyDraw(Yb, bb, null);
    if (!rb) return;
    this.placeEarthSky(rb, bb);
    const fb = Sb && this.earthSkyDraw(Yb, bb, null, !0);
    fb && (fb.slotOffset = Sb.slotOffset = rb.slotOffset, fb.whileCompiling = rb, fb.needs = Sb, Sb.whileCompiling = Lb, Sb.needs = fb, this.meshes.lists.skyDraws[0] = Sb), this.meshes.lists.skyDraws.unshift(fb || rb), Vb && this.pushSkyBodyCover(bb, Yb, fb ? Sb : null, Qb)
  }
  pushSkyBodyCover(bb, Lb, Qb, Yb) {
    const Vb = this.skyBodyCover,
      Hb = this.meshes.lists.skyDraws,
      Sb = Vb.wX(Hb, this.meshes.meshSlots.data, this.meshes.view),
      rb = Vb.sighted;
    if (!rb && !Yb) return;
    if (this.coverProgram(Lb), !Sb) {
      if (rb && (Vb.ahead = !0, Vb.warming("ahead", Lb, rb))) {
        if (Vb.warmDraw(this.bodyCoverDraw(rb, rb.program, 2)), this.ringedProgram(rb)) {
          const Hb = this.coverDraws(bb, Lb, Qb, Yb, rb);
          Vb.warm(Qb ? Hb : [Hb[0], Hb[2], Hb[3]]), this.warmCoverGate(bb, Lb, Qb)
        }
        Qb || this.warmDusk(bb, Lb)
      }
      return
    }
    const fb = null !== Qb && Vb.opaque,
      mb = Vb.warming(fb ? "once" : Qb ? "pass" : "day", Lb, Sb);
    if (fb) {
      const rb = this.bodyCoverDraw(Sb, Sb.program, 2);
      return void(rb && (rb.count = 6, Vb.setNight(Hb, Qb, Sb, rb), mb && this.ringedProgram(Sb) && (Vb.warm(this.coverDraws(bb, Lb, Qb, Yb, Sb)), this.warmCoverGate(bb, Lb, Qb))))
    }
    const Ab = this.coverDraws(bb, Lb, Qb, Yb, Sb),
      Fb = Ab[0],
      wb = Ab[1],
      Xb = Ab[2],
      Gb = Ab[3];
    Fb && Xb && Gb && (wb || !Qb) && (Fb.slotOffset = Hb[0].slotOffset, wb && (wb.slotOffset = Fb.slotOffset), Vb.set(Hb, Fb, Qb, wb, Sb, Xb, Gb), mb && (Vb.warmDraw(this.bodyCoverDraw(Sb, Sb.program, 2)), this.warmCoverGate(bb, Lb, Qb))), mb && !Qb && (Vb.ahead ||= !this.ringedProgram(Sb), this.warmDusk(bb, Lb))
  }
  warmCoverGate(bb, Lb, Qb) {
    const Yb = this.coverProgram(Lb);
    this.skyBodyCover.warmDraw(Yb && this.earthSkyDraw(Yb, bb, null, null === Qb, this.skyBodyCover.cone.screen))
  }
  warmDusk(bb, Lb) {
    const Qb = this.skyBodyCover;
    Qb.warmDraw(this.earthSkyDraw(this.starsProgram(!1), bb, null), Qb.dusk), Qb.warmDraw(this.earthSkyDraw(this.starsProgram(!0), bb, null, !1, Qb.cone.screen), Qb.dusk), Qb.warmDraw(this.earthSkyDraw(Lb, bb, null, !0), Qb.dusk)
  }
  coverDraws(bb, Lb, Qb, Yb, Vb) {
    const Hb = this.coverProgram(Lb),
      Sb = this.skyBodyCover.cone.screen,
      rb = this.coverMade;
    rb[0] = Hb && this.earthSkyDraw(Hb, bb, null, null !== Qb, Sb), rb[1] = Qb && this.earthSkyDraw(this.starsProgram(!0), bb, Yb, !1, Sb);
    const fb = this.ringedProgram(Vb);
    return rb[2] = fb && this.bodyCoverDraw(Vb, fb, 0), rb[3] = fb && rb[2] && this.bodyCoverDraw(Vb, fb, 1), rb
  }
  coverProgram(bb) {
    var Lb;
    if ((null === (Lb = this.covered) || void 0 === Lb ? void 0 : Lb[0]) !== bb) {
      const Lb = this.meshes.programOnce(`${bb.key}-cover`, `${bb.key}-cover`, bb.packParts, "the sky's cover of the sun and moon", (() => vH(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [bb, Lb], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(bb) {
    return bb ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", RH(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", RH(), "earthSky")
  }
  ringedProgram(bb) {
    const Lb = this.ringedPrograms.get(bb.program);
    if (void 0 !== Lb) return Lb;
    const Qb = this.meshes.drawDefines.drawStates.get(bb.unit);
    if (!Qb) return null;
    const Yb = Qb.defines,
      Vb = {
        ...Yb,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Hb = Yb.ALPHABLEND && !(Yb.ALPHATEST || Yb.VERTEXCOLOR || Yb.INSTANCES || Yb.PREMULTIPLYALPHA) ? this.meshes.programWithModel(Qb.model, Vb, mS(fS(Vb))) : null;
    return this.ringedPrograms.set(bb.program, Hb), Hb
  }
  bodyCoverDraw(bb, Lb, Qb) {
    const Yb = this.skyBodyCover.geometry,
      Vb = bb.material.model,
      Hb = this.meshes.modelInstance(Vb, Lb),
      Sb = Hb.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(bb.unit.owner.N_(), Hb, Vb, this.meshes.view),
      rb = 1 === Qb ? this.skyBodyCover.secondKey(Hb) : Hb,
      fb = this.meshes.bindMaterial(Hb, Sb) && this.meshes.vertexInputs(rb, Yb, "skyBodyCover", Lb, Yb),
      mb = this.resources.modelIndex(Yb),
      Ab = this.resources.gpuBuffer(mb);
    if (!fb || !Ab) return null;
    const Fb = this.meshes.makeDraw(Lb, fb, function(bb) {
      let Lb = Fr.get(bb);
      if (!Lb) {
        const Qb = Ar("dst-alpha", "one-minus-dst-alpha");
        Lb = [{
          ...bb,
          key: `${bb.key}|cover-body1`,
          blend: Ar("zero", "one"),
          blendAlpha: Ar("zero", "src-alpha")
        }, {
          ...bb,
          key: `${bb.key}|cover-body2`,
          blend: Qb,
          blendAlpha: Ar("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...bb,
          key: `${bb.key}|cover-night`,
          blend: Qb,
          blendAlpha: Ar("zero", "zero"),
          canvasAlphaOne: !0
        }], Fr.set(bb, Lb)
      }
      return Lb
    }(bb.state)[Qb], Hb, 1);
    return Fb.indexBuffer = Ab, Fb.indexFormat = this.resources.indexFormat(mb), Fb.count = 30, Fb.slotOffset = bb.slotOffset, Fb
  }
  placeEarthSky(bb, Lb) {
    this.earthSkyLut.update(bb.material.data, bb.material.buffer);
    const Qb = tS(Lb, this.meshes.view);
    bb.slotOffset = this.meshes.writeMeshSlot(Qb, 1), bb.whileCompiling = null, bb.warms = null
  }
  standIn(bb, Lb, Qb, Yb) {
    const Vb = Lb === bb.program ? null : this.earthSkyDraw(Lb, Qb, Yb);
    Vb && (Vb.slotOffset = bb.slotOffset, Vb.whileCompiling = Vb.needs = Vb.warms = null, bb.whileCompiling = Vb)
  }
  earthSkyDraw(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Hb = Yb ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Sb = Hb.get(bb);
    Sb || (Sb = this.meshes.newMaterialInstance(Er, null, bb), Sb.ubo.setTexture(uH.name, this.earthSkyLut.handle), Hb.set(bb, Sb)), BS(Sb.ubo, Lb, this.meshes.view), Vb && Sb.ubo.updateFloatsFrom(JH, Vb, 0, 8), "earthSky" === bb.kind ? (Sb.ubo.updateFloat("stars", Qb ? Qb.brightness : 0), Sb.ubo.setTexture(NH.name, Qb ? Qb.cube : this.noStarsCube())) : (hS(Sb.ubo, this.meshes.view), Sb.ubo.updateFloat(zH, Yb ? 1 : 0));
    const rb = this.meshes.vertexInputs(Sb, Er, "earthSky", bb, null);
    if (bb.failed || !rb || !this.meshes.bindMaterial(Sb, !1)) return null;
    let fb = rb.state;
    if (!fb)
      if (fb = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), bb === this.earthSkyStarsOnly || bb === this.earthSkyStarsCover) {
        const {
          color: Lb,
          alpha: Qb
        } = bb === this.earthSkyStarsOnly ? dH : wr;
        fb = {
          ...fb,
          key: `${fb.key}|stars`,
          blend: Lb,
          blendAlpha: Qb
        }
      } else Yb && (fb = {
        ...fb,
        key: `${fb.key}|open`,
        gateOpen: !0
      });
    const mb = this.meshes.makeDraw(bb, rb, fb, Sb, 1);
    return mb.count = kH.length, mb
  }
  noStarsCube() {
    if (!this.noStars) {
      const bb = "earth-sky-no-stars",
        Lb = this.device.createTexture({
          label: bb,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: Lb.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: bb
        })
      })
    }
    return this.noStars
  }
}
const Br = "sky-cells",
  hr = new WeakMap;

function tr(bb, Lb) {
  return bb.createBindGroupLayout({
    label: Br,
    entries: Lb
  })
}
class Cr {
  constructor(bb) {
    this.device = bb, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const Lb = GPUShaderStage.COMPUTE,
      {
        out: Qb
      } = Tr.e.bindings,
      Yb = tr(bb, [{
        binding: Qb,
        visibility: Lb,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      Vb = tr(bb, [{
        binding: IL.d,
        visibility: Lb,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: IL.q.texture,
        visibility: Lb,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: IL.q.sampler,
        visibility: Lb,
        sampler: {
          type: "filtering"
        }
      }]),
      Hb = tr(bb, []);
    this.layout = bb.createPipelineLayout({
      label: Br,
      bindGroupLayouts: [Yb, Hb, Hb, Vb]
    });
    const Sb = bb.createBuffer({
        label: Br,
        size: IL.i,
        usage: GPUBufferUsage.UNIFORM
      }),
      rb = lr(bb);
    this.groups = {
      own: bb.createBindGroup({
        label: Br,
        layout: Yb,
        entries: [{
          binding: Qb,
          resource: xr(bb)
        }]
      }),
      empty: bb.createBindGroup({
        label: Br,
        layout: Hb,
        entries: []
      }),
      pack: bb.createBindGroup({
        label: Br,
        layout: Vb,
        entries: [{
          binding: IL.d,
          resource: {
            buffer: Sb
          }
        }, {
          binding: IL.q.texture,
          resource: rb.view
        }, {
          binding: IL.q.sampler,
          resource: rb.sampler
        }]
      })
    }
  }
  update(bb) {
    var Lb, Qb;
    const Yb = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.skyCellsCodeId()) && void 0 !== Lb ? Lb : 0;
    this.readsReach = 0 !== Yb && !0 === (null === bb || void 0 === bb ? void 0 : bb.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), Yb !== this.codeId && (this.codeId = Yb, this.pipeline = null, this.failed = !1, 0 === Yb || this.baked || this.build(Yb));
    const Vb = this.baked ? null : this.pipeline;
    (Vb || (this.baked || this.failed) && this.reachDue && null !== (Qb = this.reach) && void 0 !== Qb && Qb.pipeline) && this.submit(Vb), hr.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var bb;
    return this.readsReach && this.reached !== this.tile && !(null !== (bb = this.reach) && void 0 !== bb && bb.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(bb) {
    var Lb;
    const {
      own: Qb,
      empty: Yb,
      pack: Vb
    } = this.groups, Hb = this.device.createCommandEncoder({
      label: Br
    }), Sb = Hb.beginComputePass({
      label: Br
    });
    bb && (Sb.setPipeline(bb), Sb.setBindGroup(0, Qb), Sb.setBindGroup(1, Yb), Sb.setBindGroup(2, Yb), Sb.setBindGroup(IL.h, Vb), Sb.dispatchWorkgroups(Tr.e.workgroups, Tr.e.workgroups), this.tile = this.codeId);
    const rb = this.reachDue ? null === (Lb = this.reach) || void 0 === Lb ? void 0 : Lb.pipeline : null;
    rb && (Sb.setPipeline(rb), Sb.setBindGroup(0, this.reach.group), Sb.dispatchWorkgroups(Tr.e.reach.workgroups, Tr.e.reach.workgroups), this.reached = this.tile), Sb.end(), this.device.queue.submit([Hb.finish()])
  }
  build(bb) {
    const Lb = (0, EL.e)(bb).code,
      Qb = this.device.createShaderModule({
        label: Br,
        code: (0, IL.M)() + Lb + Tr.c
      }),
      Yb = Tr.e.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Br}-${Yb}`,
      layout: this.layout,
      compute: {
        module: Qb,
        entryPoint: Yb
      }
    }).then((Lb => {
      this.codeId === bb && (this.pipeline = Lb)
    }), (Lb => {
      this.codeId === bb && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", Lb), AL(this.device, "mesh", Br, Lb))
    }))
  }
  buildReach() {
    const {
      bindings: bb,
      entry: Lb
    } = Tr.e.reach, Qb = GPUShaderStage.COMPUTE, Yb = tr(this.device, [{
      binding: bb.values,
      visibility: Qb,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: bb.out,
      visibility: Qb,
      storageTexture: {
        access: "write-only",
        format: Tr.e.reach.format
      }
    }]), Vb = [{
      binding: bb.values,
      resource: xr(this.device)
    }, {
      binding: bb.out,
      resource: zr(this.device)
    }], Hb = {
      group: this.device.createBindGroup({
        label: Br,
        layout: Yb,
        entries: Vb
      }),
      pipeline: null,
      failed: !1
    }, Sb = this.device.createShaderModule({
      label: `${Br}-reach`,
      code: Tr.d
    }), rb = this.device.createPipelineLayout({
      label: `${Br}-reach`,
      bindGroupLayouts: [Yb]
    });
    return this.device.createComputePipelineAsync({
      label: `${Br}-${Lb}`,
      layout: rb,
      compute: {
        module: Sb,
        entryPoint: Lb
      }
    }).then((bb => {
      Hb.pipeline = bb
    }), (bb => {
      Hb.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", bb), AL(this.device, "mesh", `${Br}-reach`, bb)
    })), Hb
  }
}
const qr = 64;
class ur {
  constructor(bb, Lb, Qb, Yb) {
    this.device = bb, this.layout = Lb, this.frameBuffer = Qb, this.label = Yb, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(bb) {
    if (bb * qr <= this.data.length) return !1;
    let Lb = 2 * this.data.length;
    for (; bb * qr > Lb;) Lb *= 2;
    const Qb = new Float32Array(Lb);
    return Qb.set(this.data), this.data = Qb, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const Vb = this.data,
      Hb = bb * qr;
    let Sb = Vb[Hb + 16] !== Qb;
    for (let rb = 0; rb < 16 && !Sb; rb++) Sb = Vb[Hb + rb] !== Lb[Yb + rb];
    if (Sb) {
      for (let bb = 0; bb < 16; bb++) Vb[Hb + bb] = Lb[Yb + bb];
      Vb[Hb + 16] = Qb
    }
    return Sb
  }
  upload(bb, Lb) {
    this.device.queue.writeBuffer(this.buffer, bb * yV, this.data, bb * qr, (Lb - bb) * qr)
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

function cr(bb) {
  return bb.gpu[eb.g.lite] ??= bb.materials.map(((Lb, Qb) => ({
    parts: bb,
    range: Qb,
    owner: bb.owner
  })))
}

function yr(bb) {
  var Lb, Qb, Yb;
  return null !== (Lb = null !== (Qb = null === (Yb = bb.parts.materials[bb.range]) || void 0 === Yb ? void 0 : Yb.mirror) && void 0 !== Qb ? Qb : bb.owner.material) && void 0 !== Lb ? Lb : null
}
const Wr = ["opaque", "alphaTest", "transparent", "text"];

function Dr(bb) {
  for (const Lb of Wr) bb[Lb].units.length = 0, bb[Lb].rows.length = 0
}
class Ur {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, oL.e)("Lite: ")
  }
  attach(bb, Lb) {
    this.model = bb, this.mirror = Lb
  }
  get worlds() {
    return this.model.nodes.IF
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(bb) {
    return this.groups.get(bb)
  }
  forEachGroup(bb) {
    this.groups.forEach(bb)
  }
  forEachSelected(bb) {
    for (const [Lb, Qb] of this.groups)
      for (const Yb of Wr)
        for (const Vb of Qb[Yb].units) bb(Vb.owner, "text" === Yb ? "transparent" : Yb, Lb)
  }
  select(bb, Lb) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(Dr);
    const {
      model: Qb,
      mirror: Yb
    } = this;
    if (!Qb || !Yb || !bb) return;
    this.rows.length < Qb.nodes.capacity && (this.rows = new Int32Array(Qb.nodes.capacity));
    const Vb = this.rows,
      Hb = Qb.meshes;
    for (let rb = 0; rb < Hb.looseCount; rb++) {
      const bb = Hb.loose[rb],
        Qb = Yb.nodes[bb];
      Qb && !Qb.isBlocked && Qb.isEnabled() && !Qb.gF.hasAZeroComponent && Hb.selects(bb, Lb.frustum) && (this.activate(Qb, bb), this.selectedCount++)
    }
    const Sb = Hb.selectTextPlanes(Lb.frustum, Vb);
    for (let rb = 0; rb < Sb; rb++) {
      const Lb = Vb[rb],
        Hb = Yb.nodes[Lb],
        Sb = Qb.meshes.parts[Lb];
      if (!Hb.isVisible || !(Hb.visibility > 0) || 0 === (Hb.layerMask & bb.layerMask) || !Sb) continue;
      const fb = this.groupOf(Qb.meshes.layer[Lb]).text;
      for (const bb of cr(Sb)) fb.units.push(bb), fb.rows.push(Lb);
      this.selectedCount++
    }
  }
  instanceBatch(bb) {
    const Lb = this.batchOf(bb);
    return Lb.dispatched || (Lb.dispatched = Lb.renderSelf = !0, Lb.row = this.rowOf(bb)), Lb
  }
  rowOf(bb) {
    return bb.row
  }
  activate(bb, Lb) {
    if (!bb.P_) {
      const Qb = bb;
      if (Qb.SFb) {
        const bb = this.batchOf(Qb);
        bb.dispatched = !0, bb.renderSelf = !0, bb.row = Lb
      }
      return void this.dispatch(Qb, Lb, Lb)
    }
    const Qb = bb,
      Yb = Qb.rFb;
    if (Yb._getWorldMatrixDeterminant() >= 0 !== Qb._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Yb.name}`, `A mirrored InstancedMesh of ${Yb.name} is not drawn yet`);
    const Vb = this.batchOf(Yb);
    Vb.instances.push(Qb), Vb.rows.push(Lb), Vb.dispatched || (Vb.dispatched = !0, this.dispatch(Yb, Lb, this.rowOf(Yb)))
  }
  batchOf(bb) {
    let Lb = this.batches.get(bb);
    return Lb || (Lb = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(bb, Lb)), Lb.frame !== this.frame && (Lb.frame = this.frame, Lb.dispatched = !1, Lb.renderSelf = !1, Lb.instances.length = 0, Lb.rows.length = 0), Lb
  }
  dispatch(bb, Lb, Qb) {
    const {
      layer: Yb,
      parts: Vb
    } = this.model.meshes;
    if (!Vb[Lb]) return;
    const Hb = this.groupOf(Yb[Lb]),
      Sb = bb;
    for (const rb of cr(Vb[Lb])) {
      const bb = yr(rb);
      if (!bb) continue;
      const Lb = bb.needAlphaBlendingForMesh(Sb) ? Hb.transparent : bb.needAlphaTestingForMesh(Sb) ? Hb.alphaTest : Hb.opaque;
      Lb.units.push(rb), Lb.rows.push(Qb)
    }
  }
  groupOf(bb) {
    let Lb = this.groups.get(bb);
    return Lb || (Lb = {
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
    }, this.groups.set(bb, Lb)), Lb
  }
}

function Zr(bb) {
  bb.opaque.length = 0, bb.transparent.length = 0
}
class nr {
  constructor() {
    this.zA = new Map, this.enabled = [], this.groups = new Map, this.SF = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(bb) {
    if (this.zA.has(bb)) return;
    const Lb = {
      mesh: bb,
      observer: bb.onEffectiveEnabledStateChangedObservable.add((bb => {
        this.NK(Lb, bb)
      })),
      index: -1,
      steady: null
    };
    this.zA.set(bb, Lb), this.NK(Lb, bb.isEnabled())
  }
  remove(bb) {
    const Lb = this.zA.get(bb);
    Lb && (Lb.observer.remove(!0), this.NK(Lb, !1), this.zA.delete(bb))
  }
  dropSteady() {
    for (const bb of this.zA.values()) bb.steady = null
  }
  base(bb) {
    return this.zA.get(bb)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      zA: this.zA.size
    }
  }
  forEachSelected(bb) {
    for (const [Lb, Qb] of this.groups) {
      for (const Yb of Qb.opaque) bb(Yb.owner, "opaque", Lb);
      for (const Yb of Qb.transparent) bb(Yb.owner, "transparent", Lb)
    }
    for (const Lb of this.SF) bb(Lb.mesh, "opaque", 0)
  }
  group(bb) {
    return this.groups.get(bb)
  }
  forEachGroup(bb) {
    this.groups.forEach(bb)
  }
  select(bb, Lb) {
    if (this.drawn = 0, this.selected = 0, this.SF.length = 0, this.groups.forEach(Zr), !bb) return;
    const Qb = this.enabled;
    for (let Yb = 0; Yb < Qb.length; Yb++) {
      const Vb = Qb[Yb];
      if (Vb.steady && Lb(Vb, bb)) {
        this.selected++, this.SF.push(Vb);
        continue
      }
      const Hb = Vb.mesh;
      if (Hb.isBlocked || Hb.gF.hasAZeroComponent) continue;
      if (!Hb.isVisible || Hb.visibility <= 0 || 0 === (Hb.layerMask & bb.layerMask)) continue;
      if (Hb.SFb) {
        this.warned.has(Hb.name) || (this.warned.add(Hb.name), console.warn(`Lite: thin instance base ${Hb.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Sb
      } = Hb;
      if (!Sb) continue;
      Hb.computeWorldMatrix(), this.selected++;
      const rb = this.listsFor(Hb.renderingGroupId);
      for (const bb of cr(Sb)) {
        const Lb = yr(bb);
        Lb && (Lb.needAlphaBlendingForMesh(Hb) ? rb.transparent.push(bb) : rb.opaque.push(bb))
      }
    }
  }
  NK(bb, Lb) {
    if (Lb === bb.index >= 0) return;
    bb.steady = null;
    const Qb = this.enabled;
    if (Lb) bb.index = Qb.length, Qb.push(bb);
    else {
      const Lb = Qb.pop();
      Lb !== bb && (Qb[bb.index] = Lb, Lb.index = bb.index), bb.index = -1
    }
  }
  listsFor(bb) {
    let Lb = this.groups.get(bb);
    return Lb || (Lb = {
      opaque: [],
      transparent: []
    }, this.groups.set(bb, Lb)), Lb
  }
}
var vr = Qb(43483);
class Rr {
  constructor() {
    this.bundle = null, this.stale = !0, this.zA = new Set
  }
}
class dr {
  constructor(bb, Lb, Qb) {
    this.device = bb, this.slots = Lb, this.host = Qb, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new Rr, this.fn = new Rr, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new bS, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = bb => {
      bb.seen !== this.frame && (bb.draw && (bb.draw = null, this.args[5 * bb.slot + 1] = 0, this.argsDirty = !0, this.fn.stale ||= bb.fn), this.frame - bb.seen > 120 && (this.records.delete(bb.unit), this.freeSlots.push(bb.slot), bb.recorded && (this.bundleOf(bb).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(bb) {
      var Lb, Qb;
      let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Lb = null === (Qb = globalThis.navigator) || void 0 === Qb ? void 0 : Qb.userAgent) && void 0 !== Lb ? Lb : "";
      const Vb = bb.adapterInfo;
      return "intel" === (null === Vb || void 0 === Vb ? void 0 : Vb.vendor) && "gen-12lp" === Vb.architecture && Yb.includes("Windows")
    }(bb), (0, vr.y)(this.direct)
  }
  WE() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, vr.y)(this.directThisFrame)
  }
  add(bb, Lb, Qb, Yb) {
    let Vb = this.records.get(bb);
    return Vb || (Vb = this.createRecord(bb), this.records.set(bb, Vb)), Vb.recorded && Lf(Vb, Lb) || (this.bundleOf(Vb).stale = !0), this.place(Vb, Lb, Qb, Yb), Vb
  }
  bundleOf(bb) {
    return bb.fn ? this.fn : this.main
  }
  addAgain(bb, Lb, Qb, Yb) {
    bb.recorded || (this.bundleOf(bb).stale = !0), this.place(bb, Lb, Qb, Yb)
  }
  place(bb, Lb, Qb, Yb) {
    bb.seen = this.frame, bb.fn && null === bb.draw && (this.fn.stale = !0), bb.draw = Lb, this.drawn++, Qb && this.slots.write(bb.slot, Qb, Yb) && (this.slotsFrom = Math.min(this.slotsFrom, bb.slot), this.slotsTo = Math.max(this.slotsTo, bb.slot));
    const Vb = this.args,
      Hb = 5 * bb.slot;
    Vb[Hb] === Lb.count && Vb[Hb + 1] === Lb.instances && Vb[Hb + 2] === Lb.first || (Vb[Hb] = Lb.count, Vb[Hb + 1] = Lb.instances, Vb[Hb + 2] = Lb.first, this.argsDirty = !0, this.fn.stale ||= bb.fn)
  }
  PF() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(bb) {
    for (const Lb of this.records.values()) Lb.draw && Lb.seen === this.frame && !Lb.fn && bb(Lb.draw, this.slots.data, Lb.slot * yV / 4)
  }
  resourceDestroyed(bb) {
    this.main.stale ||= this.main.zA.has(bb), this.fn.stale ||= this.fn.zA.has(bb)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.fn.stale = !0
  }
  execute(bb, Lb, Qb) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(bb, Lb, Qb, "direct"), this.drawn;
    const Yb = this.host.sceneGroup(Lb);
    if (!Yb) return this.main.bundle = null, this.fn.bundle = null, this.recordedSceneGroup = null, this.encode(bb, Lb, Qb, "direct"), this.drawn;
    this.recordedTarget === Qb && this.recordedSceneGroup === Yb || (this.recordedTarget = Qb, this.recordedSceneGroup = Yb, this.main.stale = !0, this.fn.stale = !0);
    const Vb = this.main,
      Hb = this.fn;
    let Sb = !1;
    !Vb.stale && Vb.bundle || (Vb.bundle = this.record(Lb, Qb, Yb, "indirect"), Sb = !0);
    const rb = (0, vr.h)();
    return (Hb.stale || this.rangedEpoch !== rb) && (this.rangedEpoch = rb, Hb.bundle = this.drawsRanged() ? this.record(Lb, Qb, Yb, "fn") : this.noRangedBundle(), Sb = !0), Sb && (this.bundles = Hb.bundle ? [Vb.bundle, Hb.bundle] : [Vb.bundle]), bb.executeBundles(this.bundles), bb.setBindGroup(0, Yb), this.drawn
  }
  record(bb, Lb, Qb, Yb) {
    const Vb = this.device.createRenderBundleEncoder({
      label: "fn" === Yb ? "thin-bases-ranged" : "thin-bases",
      colorFormats: bb._colorFormat ? [bb._colorFormat] : [],
      depthStencilFormat: bb._depthStencilFormat,
      sampleCount: bb._sampleCount
    });
    return Vb.setBindGroup(0, Qb), this.encode(Vb, bb, Lb, Yb), Vb.finish()
  }
  noRangedBundle() {
    for (const bb of this.records.values()) bb.fn && (bb.recorded = !1);
    return this.fn.zA.clear(), this.fn.stale = !1, null
  }
  drawsRanged() {
    for (const bb of this.records.values())
      if (bb.fn && bb.draw) return !0;
    return !1
  }
  encode(bb, Lb, Qb, Yb) {
    const Vb = [];
    for (const fb of this.records.values()) "direct" !== Yb && fb.fn !== ("fn" === Yb) || (fb.recorded = !1, fb.draw && Vb.push(fb));
    Vb.sort(Qf);
    const Hb = "direct" === Yb ? null : "fn" === Yb ? this.fn : this.main;
    null === Hb || void 0 === Hb || Hb.zA.clear(), this.binder.reset();
    let Sb = !1;
    for (const fb of Vb) {
      var rb;
      const Vb = fb.draw,
        mb = this.host.pipelineFor(Vb, Lb, Qb);
      if (!mb) {
        this.host.pipelineCompiling(Vb, Qb) ? Sb = !0 : Hb && this.keep(fb, Vb, Hb.zA);
        continue
      }
      let Ab;
      if (fb.fn && "indirect" !== Yb) {
        const bb = fb.unit.owner;
        Ab = "direct" === Yb && (0, vr.m)(bb) || (0, vr.i)(bb) || void 0
      }
      if (Hb && this.keep(fb, Vb, Hb.zA), 0 === (null === (rb = Ab) || void 0 === rb ? void 0 : rb.count)) continue;
      this.binder.bind(bb, Vb, mb, this.slots.bindGroup, fb.slot * yV);
      const Fb = 5 * fb.slot;
      if ("indirect" === Yb) {
        Vb.indexBuffer ? bb.drawIndexedIndirect(this.argsBuffer, 4 * Fb) : bb.drawIndirect(this.argsBuffer, 4 * Fb);
        continue
      }
      const wb = this.args;
      Ab ? bf(bb, null !== Vb.indexBuffer, wb, Fb, Ab) : Vb.indexBuffer ? bb.drawIndexed(wb[Fb], wb[Fb + 1], wb[Fb + 2], 0, 0) : bb.draw(wb[Fb], wb[Fb + 1], wb[Fb + 2], 0)
    }
    Hb && (Hb.stale = Sb)
  }
  keep(bb, Lb, Qb) {
    bb.recorded = !0, bb.pipelineKey = Lb.pipelineKey, bb.materialGroup = Lb.material.bindGroup, bb.vertexBuffers.length = 0, bb.vertexBuffers.push(...Lb.vertexBuffers), bb.vertexOffsets = Lb.vertexOffsets, bb.indexBuffer = Lb.indexBuffer, bb.indexFormat = Lb.indexFormat;
    for (const Yb of Lb.vertexBuffers) Qb.add(Yb);
    Lb.indexBuffer && Qb.add(Lb.indexBuffer), Qb.add(Lb.material.buffer);
    for (const Yb of Lb.material.bound) Yb && Qb.add(Yb)
  }
  createRecord(bb) {
    let Lb = this.freeSlots.pop();
    return void 0 === Lb && (Lb = this.slotCount++, this.grow()), {
      unit: bb,
      slot: Lb,
      fn: void 0 !== (0, vr.i)(bb.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.fn.stale = !0), 5 * this.slotCount > this.args.length) {
      const bb = new Uint32Array(2 * this.args.length);
      bb.set(this.args), this.args = bb, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function bf(bb, Lb, Qb, Yb, Vb) {
  const Hb = Qb[Yb + 1],
    Sb = Vb.data;
  for (let rb = 0; rb < Vb.count; rb++) {
    const Vb = Math.min(Sb[2 * rb], Hb),
      fb = Math.min(Sb[2 * rb + 1], Hb - Vb);
    0 !== fb && (Lb ? bb.drawIndexed(Qb[Yb], fb, Qb[Yb + 2], 0, Vb) : bb.draw(Qb[Yb], fb, Qb[Yb + 2], Vb))
  }
}

function Lf(bb, Lb) {
  if (bb.pipelineKey !== Lb.pipelineKey || bb.materialGroup !== Lb.material.bindGroup || bb.indexBuffer !== Lb.indexBuffer || bb.indexFormat !== Lb.indexFormat || bb.vertexOffsets !== Lb.vertexOffsets || bb.vertexBuffers.length !== Lb.vertexBuffers.length) return !1;
  for (let Qb = 0; Qb < bb.vertexBuffers.length; Qb++)
    if (bb.vertexBuffers[Qb] !== Lb.vertexBuffers[Qb]) return !1;
  return !0
}

function Qf(bb, Lb) {
  return QS(bb.draw, Lb.draw)
}

function Yf(bb, Lb, Qb) {
  if (bb.gpuVersion === Lb.gpuBuffersVersion) return !0;
  let Yb;
  do {
    if (Yb = Lb.gpuBuffersVersion, !Vf(bb, Lb, Qb)) return !1
  } while (Lb.gpuBuffersVersion !== Yb);
  return bb.gpuVersion = Yb, bb.fitInstances = 0, !0
}

function Vf(bb, Lb, Qb) {
  let Yb = null;
  for (let Hb = 0; Hb < bb.slotData.length; Hb++) {
    var Vb;
    const Sb = bb.slotData[Hb],
      rb = Sb ? Lb.gpuBuffer(Sb) : Qb;
    if (!rb) return !1;
    Sb && bb.layout.instanceEnds[Hb] < 0 && Lb.cover(Sb, Number.POSITIVE_INFINITY), bb.buffers[Hb] = rb;
    const fb = bb.sZ[Hb] + (Sb ? Lb.gpuOffset(Sb) : 0);
    fb !== (null !== (Vb = Yb) && void 0 !== Vb ? Vb : bb.offsets)[Hb] && (Yb ??= bb.offsets.slice(), Yb[Hb] = fb), bb.ends[Hb] = Sb ? Lb.gpuEnd(Sb) : rb.size
  }
  return Yb && (bb.offsets = Yb), !0
}

function Hf(bb, Lb, Qb, Yb) {
  if (Lb <= bb.fitInstances) return null;
  const {
    layout: Vb,
    ends: Hb,
    offsets: Sb,
    slotData: rb,
    sZ: fb
  } = bb;
  let mb = !1;
  for (let Ab = 0; Ab < Vb.buffers.length; Ab++) {
    const bb = Vb.instanceEnds[Ab];
    if (bb < 0) continue;
    const Yb = (Lb - 1) * Vb.buffers[Ab].arrayStride + bb;
    if (Hb[Ab] - Sb[Ab] < Yb) return {
      index: Ab,
      needed: Yb
    };
    const Fb = rb[Ab];
    Fb && Qb.cover(Fb, fb[Ab] + Yb) && (mb = !0)
  }
  return mb && Yf(bb, Qb, Yb), bb.fitInstances = Lb, null
}
var Sf = Qb(41415),
  rf = Qb(41442);
const ff = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  mf = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  Af = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  Ff = "atlasIdxIn",
  wf = `((vertexInputs.aPackedLightLevels >> 16u) | ${ML.b.placed}u)`,
  Xf = "u32(vertexInputs.aShaderPackItem.x)",
  Gf = `${ML.b.lifeform}u`;

function Tf(bb) {
  return "item" === bb.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const kf = "bloxdSpEnchant",
  af = "floor(finalWorld[3].xyz)";

function lf(bb, Lb, Qb) {
  return "placed" === Lb.kind && bb.reads[Qb].includes("bloxdFragmentBlockPosition")
}

function Nf(bb, Lb) {
  let [Qb, Yb] = bb;
  return Qb === Lb.point && Yb === Lb.code
}

function sf(bb, Lb) {
  var Qb;
  return null === (Qb = bb.find((bb => bb[Lb]))) || void 0 === Qb ? void 0 : Qb[Lb]
}

function xf(bb, Lb) {
  const Qb = sf(bb, "texture"),
    Yb = sf(bb, "enchantTier"),
    Vb = sf(bb, "glow"),
    Hb = sf(bb, "overlay"),
    Sb = Hb ? Lb.filter((bb => Nf(bb, Hb))).length : 0;
  return Hb && 1 === Sb ? {
    texture: Qb,
    overlay: Hb,
    enchantTier: Yb,
    glow: Vb
  } : {
    texture: Qb,
    enchantTier: Yb,
    glow: Vb
  }
}

function zf(bb) {
  if ("item" === bb.kind) {
    return {
      vertexFlags: `(${Xf} & 0xffffu)`,
      varying: "vPackItem",
      value: Xf,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return bb.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: wf,
    varying: "vPackFlags",
    value: wf,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Pf(bb) {
  return "lifeform" === bb.kind ? Gf : "0u"
}

function gf(bb) {
  return !!bb.BLOXD_PLUGIN_ENCHANTMENT
}

function Jf(bb, Lb) {
  const {
    enchantTier: Qb
  } = Lb;
  return Qb && gf(Lb.defines) && "lifeform" === Lb.kind && jf(bb, "enchantTier") ? Qb : null
}

function ef(bb, Lb) {
  return gf(Lb.defines) && jf(bb, "enchantSpeed")
}

function Kf(bb) {
  const {
    overlay: Lb,
    defines: Qb
  } = bb;
  if (!Lb || !Qb.DIFFUSE) return null;
  const Yb = Qb.VERTEXCOLOR || Qb.INSTANCESCOLOR && Qb.INSTANCES;
  return `vec4f(${Lb.colour}.rgb * uniforms.vDiffuseInfos.y${Yb?" * fragmentInputs.vColor.rgb":""}, ${Lb.colour}.a)`
}
const pf = "fragmentInputs.vPackTexture";

function Mf(bb) {
  const {
    atlas: Lb,
    defines: Qb,
    texture: Yb
  } = bb;
  if (Lb || !Qb.DIFFUSE) return null;
  if (Yb) return {
    texture: "diffuseSampler",
    ...Yb
  };
  const Vb = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===Qb.DIFFUSEDIRECTUV?"vMainUV1":2===Qb.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== bb.kind) return Vb;
  if (!Qb.BLOXD_PLUGIN_ANIMATED) return {
    ...Vb,
    id: pf
  };
  const Hb = xb.d.WGSL,
    Sb = (0, xb.ub)(Hb, "uAnimStatesNum"),
    rb = (0, xb._)(Hb, (0, Sf.c)(Hb), Sb),
    fb = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Sb})`,
    layers: [rb],
    uv: `vec2f(${fb}.x, ${fb}.y * ${Sb} - ${rb})`,
    levelUv: fb,
    id: pf
  }
}

function of(bb, Lb) {
  return "box" === Lb.kind && !!bb.hooks.surface && null !== Mf(Lb)
}

function jf(bb, Lb) {
  return bb.reads.fragment.includes(Lb)
}

function If(bb) {
  return !!bb.BLOXD_LIGHTING && !bb.BLOXD_UNLIT
}

function Ef(bb, Lb, Qb, Yb) {
  const Vb = bb.filter((bb => {
    let [Qb, Yb] = bb;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === Qb && Yb === Lb
  }));
  if (1 !== Vb.length) throw new Error(`A model program for shader packs has ${0===Vb.length?"no":"more than one"} ${Yb} code before fog (lite/modelShaderPack.ts)`);
  return bb.map((bb => bb === Vb[0] ? [bb[0], Qb] : bb))
}

function Of(bb, Lb, Qb, Yb) {
  const {
    hooks: Vb
  } = bb, {
    kind: Hb,
    defines: Sb
  } = Lb, rb = [...Qb];
  var fb;
  Lb.atlas && Vb.surface && rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", DY(Ff)]), "item" === Hb && rb.push(["CUSTOM_VERTEX_DEFINITIONS", (0, xb.g)(xb.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), of(bb, Lb) && rb.push(["CUSTOM_VERTEX_DEFINITIONS", (0, xb.g)(xb.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (fb = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${cY}[min(u32(${fb}) - 1u, arrayLength(&${cY}) - 1u)], ${fb} > 0.5);\n`)]);
  const mb = zf(Lb);
  mb && (Vb.surface || Vb.light) && rb.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${mb.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${mb.varying} = ${mb.value};`]);
  let Ab = Yb;
  if (lf(bb, Lb, "fragment") && (rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${af});`]), Ab = [...Ab, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), jf(bb, "localPosition") && rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${Tf(Lb)};`]), gf(Sb) && Vb.surface) {
    ef(bb, Lb) && rb.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const Qb = Jf(bb, Lb);
    Qb && rb.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${Qb});`]);
    const Yb = (0, xb.mb)(xb.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    Ab = [...Ef(Ab, (0, rf.k)(xb.d.WGSL), Yb, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, rf.e)(kf)]]
  }
  const {
    overlay: Fb
  } = Lb;
  Fb && Kf(Lb) && Vb.surface && (Ab = Ab.filter((bb => !Nf(bb, Fb))));
  const wb = Vb.light ? function(bb) {
    return "placed" === bb.kind ? {
      name: "terrain",
      engine: (0, gQ.X)(xb.d.WGSL),
      pack: (0, gQ.ub)(xb.d.WGSL)
    } : bb.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, gQ.Q)(xb.d.WGSL),
      pack: (0, gQ.pb)(xb.d.WGSL)
    } : null
  }(Lb) : null;
  if (wb && (Ab = Ef(Ab, wb.engine, wb.pack, `${wb.name} light`), "placed" !== Hb && If(Sb))) {
    const bb = Sb.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, xb.ub)(xb.d.WGSL, "uEntityLightLevels") : (0, xb.Ab)(xb.d.WGSL, "aLightLevels");
    rb.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${gQ.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, gQ.qb)(xb.d.WGSL, bb)])
  }
  return {
    vertexCode: rb,
    fragmentCode: Ab
  }
}

function Bf(bb, Lb, Qb, Yb) {
  return OY(bb, Lb, Qb, Yb, "model")
}
const hf = "\t@builtin(position) position: vec4f,\n";

function tf(bb, Lb) {
  const Qb = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(bb)[0];
  return `${Qb}${Lb}${bb.slice(Qb.length)}`
}

function Cf(bb, Lb, Qb) {
  let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: Vb
  } = Lb, Hb = hY(Lb, Yb), {
    kind: Sb,
    defines: rb
  } = Qb, fb = function(bb, Lb) {
    var Qb, Yb, Vb, Hb;
    const {
      defines: Sb
    } = Lb, rb = zf(Lb), fb = !!Sb.FOG, mb = gf(Sb), Ab = null !== (Qb = null === rb || void 0 === rb ? void 0 : rb.enchantTier) && void 0 !== Qb ? Qb : Jf(bb, Lb) ? "fragmentInputs.vPackEnchantTier" : "0u", Fb = "lifeform" === Lb.kind && !Sb.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (Yb = null === rb || void 0 === rb ? void 0 : rb.vertexFlags) && void 0 !== Yb ? Yb : Pf(Lb),
      vertexLocalPosition: Tf(Lb),
      flags: null !== (Vb = null === rb || void 0 === rb ? void 0 : rb.flags) && void 0 !== Vb ? Vb : Pf(Lb),
      normal: "normalW",
      alpha: Fb ? "alpha * baseColor.a" : "alpha",
      alphaOut: Fb ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: fb ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: fb ? "1.0 - fog" : "0.0",
      enchantTier: Ab,
      enchantColour: mb ? `${kf}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: ef(bb, Lb) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: jf(bb, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: Kf(Lb),
      glow: null !== (Hb = Lb.glow) && void 0 !== Hb ? Hb : null
    }
  }(Lb, Qb), mb = bb.material.slots.has("uAnimDataPerTex"), Ab = bb.textures.filter((bb => /^textureAtlas\d+$/.test(bb.name))).length, Fb = Qb.atlas && Ab > 0 ? {
    count: Ab,
    layers: Qb.atlas.layers,
    width: Qb.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: mb ? (Lb, Qb) => jV(Lb, Qb, function(bb) {
      const Lb = bb.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        pF: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: bb => `uniforms.uAnimDataPerTex[${bb}]${Lb}`
      }
    }(bb)) : null,
    ownLayer: mb && Lb.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, wb = "placed" === Sb ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", Xb = null !== Fb && void 0 !== Fb ? Fb : Mf(Qb), Gb = function(bb, Qb, Yb) {
    let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Hb = `${CY(Lb,Qb)}${NQ(Lb.sky,Yb,Lb.stars)}${Vb}${ZY(bb,Lb.code)}`;
    return `${(0,IL.M)()}${Hb}${jY}${wb}${Lb.code}`
  };
  let {
    vertex: Tb,
    fragment: kb
  } = bb;
  null !== Fb && void 0 !== Fb && Fb.ownLayer && (Tb = Bf(Tb, DY(Ff).trim(), DY(Ff, !0).trim(), "texture word"));
  const ib = RY(Vb, fb);
  if (ib) {
    const bb = lf(Lb, Qb, "vertex") ? `\tbloxdSpCell = ${af};\n` : "";
    Tb = Bf(Tb, ff, `${bb}${ib.slice(1)}${ff}`, "vertex")
  }
  const ab = `${aQ(Lb.sky,"input.position.xy")}${qY(Lb,Hb,function(bb,Lb){return Lb.TWOSIDEDLIGHTING?bb:`select(-(${bb}), ${bb}, fragmentInputs.frontFacing)`}(fb.normal,rb),fb.flags)}${dY(Vb,Lb.strict,Lb.program,Xb,fb)}`;
  ab && (kb = Bf(kb, mf, `${ab.slice(1)}${mf}`, "surface")), Hb && Lb.sunShadow && !rb.TWOSIDEDLIGHTING && (kb = Bf(kb, hf, `${hf}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const lb = QV(Vb);
  if (lb) {
    const bb = LV(Vb, If(rb), !0, fb);
    kb = Bf(kb, Af, `${bb}${lb.slice(1)}${Af}`, "light")
  }
  const Nb = of(Lb, Qb) ? WY : "";
  return {
    ...bb,
    vertex: tf(Tb, Gb(Fb, !1, !1, Nb)),
    fragment: tf(kb, Gb(Xb, Hb, !0))
  }
}
class qf {
  constructor(bb, Lb) {
    this.resources = bb, this.epoch = Lb, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const bb of this.instances.values()) bb.released = !0, this.resources.destroyBuffer(bb.buffer);
    this.instances.clear()
  }
}

function uf(bb) {
  return bb.failed && null !== bb.packGroup
}
class yf {
  constructor(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nr,
      Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ur;
    this.device = bb, this.resources = Lb, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.zYb = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new bS, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new xS((bb => this.modelSlot(bb).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, oL.e)("Lite: "), this.renderStates = new iS(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (bb, Lb) => this.keepSteady(bb, Lb), this.lists = void 0, this.slotCount = 0, this.zYb = Yb, this.modelMeshes = Vb, this.lists = new LS(Vb, Yb, this, this.warnOnce), this.earthSkyDraws = new Or(this, bb, Lb), this.drawDefines = new XS(Lb, this.warnOnce, ((bb, Lb, Qb) => this.programWithModel(bb, Lb, Qb)), uf), this.vertexLayouts = new JS(Lb, bb.limits, this.warnOnce), this.sceneLayout = zL(bb), this.frameLayout = bb.createBindGroupLayout({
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
    }), this.frameBuffer = bb.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new ur(bb, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = bb.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new dr(bb, new ur(bb, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (bb, Lb, Qb) => this.pipelineFor(bb, Lb, Qb),
      pipelineCompiling: (bb, Lb) => !bb.program.failed && !1 !== this.pipelines.get(`${bb.pipelineKey}|${Lb}`),
      sceneGroup: bb => {
        const Lb = Qb(bb);
        return Lb || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Lb
      }
    }), Lb.onDestroy = bb => {
      this.thinBundle.resourceDestroyed(bb)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Vb = {
      order: bb,
      isTransparent: Lb,
      _direct: !Lb,
      bind: (bb, Lb) => this.createBinding(Vb, Lb, Qb, Yb)
    };
    return Vb
  }
  get pipelinesCompiling() {
    var bb;
    return this.compiling + (null !== (bb = this.skyCells) && void 0 !== bb && bb.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(bb) {
    var Lb;
    null === (Lb = this.earthSkyDraws.earthSkyLut) || void 0 === Lb || Lb.encode(bb)
  }
  prepare(bb, Lb, Qb) {
    var Yb, Vb, Hb;
    let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = Lb, this.drawDefines.view = Lb, this.thinBundle.WE(), this.writeFrameUniforms();
    const rb = null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.defineFor("model")) && void 0 !== Yb ? Yb : 0;
    this.drawDefines.modelPackVariant = rb, this.earthSkyDraws.skyPackVariant = null !== (Vb = null === Sb || void 0 === Sb ? void 0 : Sb.defineFor("sky")) && void 0 !== Vb ? Vb : 0, !Sb || 0 === rb && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new Ir(this.device, Sb.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Sb, Lb.eye, Sb.jT()), this.refreshSkyPackGroups()), (0 !== (null !== (Hb = null === Sb || void 0 === Sb ? void 0 : Sb.skyCellsCodeId()) && void 0 !== Hb ? Hb : 0) || this.skyCells) && (this.skyCells ??= new Cr(this.device), this.skyCells.update(Sb)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const fb = bb.activeCamera;
    this.zYb.select(fb, this.keepSteadyBase), this.modelMeshes.select(fb, Lb), this.lists.collect(bb), Qb && this.earthSkyDraws.pushEarthSky(Qb, bb.iblIntensity), this.thinBundle.PF(), this.uploadMeshSlots()
  }
  pushDraws(bb, Lb, Qb, Yb, Vb, Hb) {
    let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const rb = Hb.length;
    for (let fb = 0; fb < Qb; fb++) {
      const Qb = Lb[fb];
      let rb = this.retainedDraw(bb, Qb, Yb, Vb);
      if (void 0 === rb && (rb = this.drawFor(bb, Qb, Yb, Vb), this.retain(Qb, rb)), rb) {
        const bb = Qb.owner,
          Lb = Sb ? Sb[fb] : -1;
        rb.slotOffset = Lb < 0 ? this.writeMeshSlot(bb.getWorldMatrix().m, bb.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Lb], 16 * Lb), Hb.push(rb)
      }
    }
    return Hb.length - rb
  }
  bundleDraws(bb, Lb, Qb) {
    let Yb = 0;
    for (const Vb of Lb) {
      let Lb = this.retainedDraw(bb, Vb, Qb, !1);
      const Hb = void 0 !== Lb;
      if (void 0 === Lb && (Lb = this.drawFor(bb, Vb, Qb, !1), this.retain(Vb, Lb)), Lb) {
        const bb = Vb.owner,
          Qb = this.thinBundle.add(Vb, Lb, bb.getWorldMatrix().m, bb.visibility);
        Hb && this.steadyFrom(Vb, Lb, Qb), Yb++
      }
    }
    return Yb
  }
  steadyFrom(bb, Lb, Qb) {
    const Yb = bb.owner,
      Vb = this.zYb.base(Yb),
      Hb = Yb.material,
      {
        drawState: Sb,
        instance: rb
      } = Lb.inputs.retained;
    if (!Vb || !Hb || 1 !== bb.parts.materials.length || yr(bb) !== Hb) return;
    const fb = Vb.steady ??= {
      unit: bb,
      material: Hb,
      visibility: 1,
      draw: Lb,
      record: Qb,
      drawState: Sb,
      instance: rb,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    fb.unit = bb, fb.material = Hb, fb.visibility = Yb.visibility, fb.draw = Lb, fb.record = Qb, fb.drawState = Sb, fb.instance = rb, fb.bindGroup = rb.bindGroup, fb.gpuVersion = this.resources.gpuBuffersVersion, fb.fitInstances = Lb.inputs.fitInstances, fb.worldFlag = Yb.getWorldMatrix().updateFlag, fb.handedFrame = this.frame
  }
  keepSteady(bb, Lb) {
    const Qb = bb.steady;
    if (Qb.handedFrame !== this.frame - 1 || (this.frame + Qb.phase) % 8 === 0) return !1;
    const Yb = bb.mesh,
      {
        unit: Vb,
        draw: Hb,
        instance: Sb,
        drawState: rb
      } = Qb,
      fb = Yb.forcedInstanceCount || Yb.KYb;
    if (!Yb.isVisible || Yb.SFb || Yb.visibility !== Qb.visibility || 0 === (Yb.layerMask & Lb.layerMask) || Yb.material !== Qb.material || 0 !== Yb.renderingGroupId || Yb.hasVertexAlpha || !this.drawDefines.definesHold(rb, Vb, rb.instancing) || Qb.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Hb.inputs, Vb, rb.instancing, Hb.program) || Hb.program.failed || Sb.released || fb <= 0 || fb > Qb.fitInstances) return !1;
    if (Sb.frame !== this.frame && this.bindMaterial(Sb, this.modelUniforms.refreshModelUniforms(Yb.N_(), Sb, Sb.model, this.view)), !Sb.bindable || Sb.bindGroup !== Qb.bindGroup) return !1;
    const mb = Yb.computeWorldMatrix(),
      Ab = mb.updateFlag !== Qb.worldFlag;
    return Qb.worldFlag = mb.updateFlag, Hb.instances = fb, this.thinBundle.addAgain(Qb.record, Hb, Ab ? mb.m : null, Qb.visibility), Qb.handedFrame = this.frame, this.zYb.drawn++, !0
  }
  retainedDraw(bb, Lb, Qb, Yb) {
    const Vb = this.inputs.get(Lb),
      Hb = null === Vb || void 0 === Vb ? void 0 : Vb.retained;
    if (!Vb || !Hb) return;
    const {
      drawState: Sb,
      program: rb,
      instance: fb,
      instancing: mb
    } = Hb, Ab = Lb.owner;
    if (SS(Ab) !== mb) return;
    const Fb = this.instanceCount(Ab, mb);
    if (Fb <= 0) return null;
    if (fb.released || rb.failed || Sb.program !== rb || !this.drawDefines.programCurrent(Sb, Lb, mb, Qb) || !this.inputsStamped(Vb, Lb, mb, rb) || Ab.isUnIndexed !== Hb.unIndexed || this.indexKey(Lb) !== Hb.indexData) return;
    if (Hb.indexBuffer && Hb.gpuVersion !== this.resources.gpuBuffersVersion) {
      const bb = this.resources.gpuBuffer(Hb.indexData);
      if (!bb) return;
      Hb.indexBuffer = bb, Hb.gpuVersion = this.resources.gpuBuffersVersion
    }
    let wb = !1;
    if (fb.frame !== this.frame && (wb = this.modelUniforms.refreshModelUniforms(bb, fb, fb.model, this.view)), !this.bindMaterial(fb, wb) || !this.withGpuBuffers(Vb) || !this.instanceBuffersFit(Ab.name, Vb, Fb)) return null;
    const Xb = this.makeDraw(rb, Vb, this.renderStates.renderState(Sb.model, Ab, Yb, Vb.state), fb, Fb);
    return this.setRange(Xb, Lb, Hb.indexBuffer, Hb.indexData), Xb
  }
  retain(bb, Lb) {
    const Qb = this.drawDefines.drawStates.get(bb);
    if (!Lb || !Qb || Qb.program !== Lb.program) {
      const Lb = this.inputs.get(bb);
      return void(Lb && (Lb.retained = null))
    }
    const Yb = bb.owner,
      Vb = Qb.instancing,
      Hb = this.indexKey(bb),
      Sb = Lb.inputs.retained;
    Sb ? (Sb.drawState = Qb, Sb.instancing = Vb, Sb.program = Lb.program, Sb.instance = Lb.material, Sb.indexData = Hb, Sb.unIndexed = Yb.isUnIndexed, Sb.indexBuffer = Lb.indexBuffer, Sb.gpuVersion = this.resources.gpuBuffersVersion) : Lb.inputs.retained = {
      drawState: Qb,
      instancing: Vb,
      program: Lb.program,
      instance: Lb.material,
      indexData: Hb,
      unIndexed: Yb.isUnIndexed,
      indexBuffer: Lb.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(bb, Lb, Qb, Yb) {
    const Vb = Lb.owner,
      Hb = yr(Lb);
    if (!Hb) return null;
    const Sb = Hb.getClassName();
    let rb = null;
    if (function(bb) {
        return "LinesMesh" === bb.getClassName()
      }(Vb)) {
      if (! function(bb) {
          return "ShaderMaterial" === bb.getClassName() && "color" === bb.shaderPath
        }(Hb)) return this.warnOnce(`lines:${Sb}`, `A LinesMesh with a ${Sb} is not drawn yet (${Hb.name})`), null;
      rb = Vb
    } else if ("StandardMaterial" !== Sb && "LiteMaterial" !== Sb) return this.warnOnce(`class:${Sb}`, `${Sb} is not drawn yet (${Hb.name})`), null;
    const fb = SS(Vb),
      mb = this.instanceCount(Vb, fb);
    if (mb <= 0) return null;
    const Ab = rb ? this.lineProgramFor(Vb, Qb, fb) : this.drawDefines.programFor(bb, Lb, Hb, Qb, fb);
    if (!Ab || Ab.failed) return null;
    const Fb = rb ? null : this.drawDefines.drawStates.get(Lb).model,
      wb = Fb ? this.modelInstance(Fb, Ab) : this.materialInstance(Vb, Ab);
    let Xb = !1;
    if (wb.frame !== this.frame && (rb ? ab(wb.ubo, rb) : Xb = this.modelUniforms.refreshModelUniforms(bb, wb, wb.model, this.view)), !this.bindMaterial(wb, Xb)) return null;
    const Gb = this.meshInputs(Lb, Ab, fb);
    if (!Gb || !this.instanceBuffersFit(Vb.name, Gb, mb)) return null;
    const Tb = this.indexKey(Lb);
    let kb = null;
    if (Tb && !Vb.isUnIndexed && (kb = this.resources.gpuBuffer(Tb), !kb)) return null;
    const ib = this.renderStates.renderState(null !== Fb && void 0 !== Fb ? Fb : Hb, Vb, Yb, Gb.state, rb ? "line-list" : "triangle-list"),
      lb = this.makeDraw(Ab, Gb, ib, wb, mb);
    return this.setRange(lb, Lb, kb, Tb), lb
  }
  indexKey(bb) {
    const Lb = FS(bb);
    return Lb ? this.resources.modelIndex(Lb) : null
  }
  setRange(bb, Lb, Qb, Yb) {
    Qb && (bb.indexBuffer = Qb, bb.indexFormat = this.resources.indexFormat(Yb));
    const Vb = 4 * Lb.range + (Qb ? 0 : 2);
    bb.unit = Lb, bb.first = Lb.parts.mk[Vb], bb.count = Lb.parts.mk[Vb + 1]
  }
  makeDraw(bb, Lb, Qb, Yb, Vb) {
    Lb.state !== Qb && (Lb.state = Qb, Lb.pipelineKey = `${bb.id}|${Lb.layout.key}|${Qb.key}`, Lb.pipeline = null);
    const Hb = Lb.draw ??= {
      program: bb,
      inputs: Lb,
      pipelineKey: "",
      layout: Lb.layout,
      state: Qb,
      material: Yb,
      slotOffset: 0,
      vertexBuffers: Lb.buffers,
      vertexOffsets: Lb.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: Vb,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Hb.program = bb, Hb.pipelineKey = Lb.pipelineKey, Hb.state = Qb, Hb.material = Yb, Hb.vertexOffsets = Lb.offsets, Hb.indexBuffer = null, Hb.instances = Vb, Hb
  }
  instanceCount(bb, Lb) {
    switch (Lb) {
      case "thin":
        return bb.forcedInstanceCount || bb.KYb;
      case "instanced":
        return this.prepareInstances(bb);
      case "none":
        return 1
    }
  }
  prepareInstances(bb) {
    const Lb = function(bb, Lb) {
      const Qb = Lb._userInstancedBuffersStorage,
        Yb = bb.batchUploads.get(Lb);
      if (Yb) {
        var Vb;
        if (Yb.layout === (null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.interleavedKinds) && void 0 !== Vb ? Vb : null)) return Yb;
        Yb.release()
      }
      return new XL(bb, Lb, Qb)
    }(this.resources, bb);
    return Lb.frame !== this.frame && Lb.pack(bb, this.modelMeshes.instanceBatch(bb), this.modelMeshes.worlds, this.frame), Lb.count
  }
  programWithModel(bb, Lb, Qb) {
    const Yb = this.modelSlot(bb),
      Vb = GS(Yb, bb, Qb),
      Hb = this.drawDefines.modelPackKind(bb),
      Sb = Hb ? function(bb, Lb, Qb, Yb) {
        const Vb = (0, gb.z)(bb, zb.f.name),
          Hb = [];
        for (const {
            feature: fb,
            state: mb,
            active: Ab
          }
          of bb.features) {
          var Sb, rb;
          const bb = Ab ? null === (Sb = (rb = (0, jL.g)(fb)).FG) || void 0 === Sb ? void 0 : Sb.call(rb, mb) : void 0;
          bb && Hb.push(bb)
        }
        return {
          kind: Lb,
          atlas: null !== Vb && void 0 !== Vb && Vb.active ? (0, zb.d)(Vb.state) : null,
          defines: Qb,
          ...xf(Hb, Yb)
        }
      }(bb, Hb, Lb, Yb.fragmentCode) : null;
    if (Sb && function(bb) {
        const Lb = bb.defines;
        return (null === bb.atlas || !!Lb.DIFFUSE && 1 === Lb.DIFFUSEDIRECTUV) && !!Lb.NORMAL && !Lb.REFLECTION && !Lb.EMISSIVEASILLUMINATION && !Lb.LINKEMISSIVEWITHDIFFUSE
      }(Sb)) {
      const Qb = this.modelPackProgram(bb, Lb, `${Vb}#${Hb}#sp${this.drawDefines.modelPackVariant}`, Yb, Sb);
      if (Qb && !Qb.failed) return Qb
    }
    return this.programOnce(Vb, "standard", null, `a program for ${bb.name}`, (() => FH({
      defines: fS(Lb),
      vertexCode: Yb.vertexCode,
      fragmentCode: Yb.fragmentCode,
      pluginUniforms: Yb.pluginUniforms
    })))
  }
  programOnce(bb, Lb, Qb, Yb, Vb) {
    const Hb = this.programs.get(bb);
    if (Hb || this.unbuildable.has(bb)) return null !== Hb && void 0 !== Hb ? Hb : null;
    let Sb;
    try {
      Sb = Vb()
    } catch (rb) {
      return this.unbuildable.add(bb), this.warnOnce(`build:${bb}`, `could not build ${Yb}: ${String(rb)}`), null
    }
    return this.createProgram(bb, Sb, Lb, Qb)
  }
  refreshSkyPackGroups() {
    const bb = this.shaderPackSky;
    if (!bb || bb.version === this.packSkyVersion) return;
    this.packSkyVersion = bb.version;
    let Lb = !1;
    for (const Qb of this.programs.values()) {
      const bb = Qb.packParts;
      null !== bb && void 0 !== bb && bb.sky && (Qb.packGroup = this.packInputs.bindGroupFor(null, bb.sunShadow, null, bb.sky, bb.noise, bb.cells), Lb = !0)
    }
    Lb && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(bb, Lb, Qb, Yb, Vb) {
    const Hb = this.drawDefines.modelPackVariant,
      Sb = {
        depth: !1,
        sunShadow: Kr(Hb, !!this.sunShadow),
        sky: pr(Hb),
        noise: Mr(Hb),
        cells: or(Hb)
      };
    return this.programOnce(Qb, `standard-sp${Hb}`, Sb, `a shader pack program for ${bb.name}, which draws without the pack`, (() => {
      const bb = function(bb) {
          return (0, EL.d)(bb, "model")
        }(Hb),
        Qb = Of(bb, Vb, Yb.vertexCode, Yb.fragmentCode);
      return Cf(FH({
        defines: fS(Lb),
        ...Qb,
        pluginUniforms: Yb.pluginUniforms
      }), bb, Vb, !!this.sunShadow)
    }))
  }
  lineProgramFor(bb, Lb, Qb) {
    const Yb = ib(bb, Qb, Lb, this.view);
    let Vb = this.linePrograms.get(Yb);
    var Hb;
    return Vb || (Vb = this.createProgram(`lines#${Yb}`, (Hb = function(bb) {
      const Lb = new Map;
      for (let Qb = 0; Qb < mb.length; Qb++) bb & 1 << Qb && Lb.set(mb[Qb], !0);
      return Lb
    }(Yb), TH({
      defines: Hb,
      vertex: XH,
      fragment: GH,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(Yb, Vb)), Vb
  }
  createProgram(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Vb = this.nextProgramId++,
      Hb = `${Qb}-${Vb}`,
      Sb = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      rb = [{
        binding: 0,
        visibility: Sb,
        buffer: {
          type: "uniform"
        }
      }];
    for (const Ab of Lb.textures) rb.push({
      binding: Ab.binding,
      visibility: Sb,
      texture: {
        viewDimension: Ab.dimension
      }
    }), rb.push({
      binding: Ab.samplerBinding,
      visibility: Sb,
      sampler: {}
    });
    const fb = this.device.createBindGroupLayout({
        label: Hb,
        entries: rb
      }),
      mb = {
        key: bb,
        id: Vb,
        kind: Qb,
        program: Lb,
        vertex: this.device.createShaderModule({
          label: `${Hb}-vertex`,
          code: Lb.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Hb}-fragment`,
          code: Lb.fragment
        }),
        materialLayout: fb,
        pipelineLayout: this.device.createPipelineLayout({
          label: Hb,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, fb, ...Yb ? [Jr(this.device, Yb)] : []]
        }),
        packGroup: Yb ? this.packInputs.bindGroupFor(null, Yb.sunShadow, null, Yb.sky, Yb.noise, Yb.cells) : null,
        packParts: Yb,
        failed: !1
      };
    return this.programs.set(bb, mb), mb
  }
  writeFrameUniforms() {
    const bb = this.frameUniforms;
    sS(this.view, bb), this.device.queue.writeBuffer(this.frameBuffer, 0, bb)
  }
  materialInstance(bb, Lb) {
    let Qb = this.materials.get(bb);
    if (!Qb) {
      const Lb = new Map;
      this.materials.set(bb, Lb);
      const {
        resources: Yb,
        materials: Vb
      } = this;
      bb.x_.addOnce((() => {
        for (const bb of Lb.values()) bb.released = !0, Yb.destroyBuffer(bb.buffer);
        Vb.delete(bb)
      })), Qb = Lb
    }
    let Yb = Qb.get(Lb.key);
    return Yb || (Yb = this.newMaterialInstance(bb, null, Lb), Qb.set(Lb.key, Yb)), Yb
  }
  modelInstance(bb, Lb) {
    const Qb = this.modelSlot(bb);
    let Yb = Qb.instances.get(Lb.key);
    return Yb || (Yb = this.newMaterialInstance(bb, bb, Lb), Qb.instances.set(Lb.key, Yb)), Yb
  }
  modelSlot(bb) {
    var Lb;
    let Qb = bb.gpu[eb.g.lite];
    return (null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb.epoch) !== this.resources.epoch && (Qb = new qf(this.resources, this.resources.epoch), bb.gpu[eb.g.lite] = Qb), Qb
  }
  newMaterialInstance(bb, Lb, Qb) {
    const Yb = Qb.program.material.floats,
      Vb = new Float32Array(Yb),
      Hb = new Map;
    return {
      owner: bb,
      model: Lb,
      program: Qb,
      data: Vb,
      uploaded: new Float32Array(Yb).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${bb.name}-uniforms`,
        size: Math.max(16, 4 * Yb),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Hb,
      ubo: new NS(Qb.program.material.slots, Vb, Hb),
      bindGroup: null,
      bound: new Array(2 * Qb.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(bb) {
    const {
      data: Lb,
      uploaded: Qb
    } = bb;
    for (let Yb = 0; Yb < Lb.length; Yb++)
      if (Lb[Yb] !== Qb[Yb]) return Qb.set(Lb), void this.device.queue.writeBuffer(bb.buffer, 0, Lb)
  }
  bindMaterial(bb, Lb) {
    return bb.frame !== this.frame && (bb.frame = this.frame, Lb || this.uploadIfChanged(bb), bb.bindable = this.bindTextures(bb)), bb.bindable
  }
  bindTextures(bb) {
    const {
      program: Lb,
      bound: Qb
    } = bb, Yb = Lb.program.textures;
    let Vb = !bb.bindGroup,
      Hb = !0;
    for (let Sb = 0; Sb < Yb.length; Sb++) {
      const Lb = bb.textures.get(Yb[Sb].name),
        rb = Lb ? this.resources.boundTexture(Lb) : null;
      rb ? Qb[2 * Sb] === rb.view && Qb[2 * Sb + 1] === rb.sampler || (Qb[2 * Sb] = rb.view, Qb[2 * Sb + 1] = rb.sampler, Vb = !0) : (Lb || bb.ubo.expected.has(Yb[Sb].name) || this.warnOnce(`texture:${bb.owner.name}:${Yb[Sb].name}`, `${bb.owner.name} has no ${Yb[Sb].name}`), Hb = !1)
    }
    if (!Hb) return Vb && (bb.bindGroup = null), !1;
    if (Vb) {
      const Vb = [{
        binding: 0,
        resource: {
          buffer: bb.buffer
        }
      }];
      for (let bb = 0; bb < Yb.length; bb++) Vb.push({
        binding: Yb[bb].binding,
        resource: Qb[2 * bb]
      }), Vb.push({
        binding: Yb[bb].samplerBinding,
        resource: Qb[2 * bb + 1]
      });
      bb.bindGroup = this.device.createBindGroup({
        label: `${bb.owner.name}-material`,
        layout: Lb.materialLayout,
        entries: Vb
      })
    }
    return !0
  }
  writeMeshSlot(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, bb, Lb, Qb), this.slotCount++ * yV
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(bb, Lb, Qb, Yb, Vb) {
    let Hb = this.inputs.get(bb);
    if (!Hb || Hb.program !== Yb || !eS(Lb, Hb, this.resources, Vb)) {
      var Sb;
      if (Hb = null !== (Sb = this.vertexLayouts.resolveInputs(Lb, Qb, Yb, Vb)) && void 0 !== Sb ? Sb : void 0, !Hb) return null;
      this.inputs.set(bb, Hb)
    }
    return this.withGpuBuffers(Hb)
  }
  meshInputs(bb, Lb, Qb) {
    const Yb = this.inputs.get(bb);
    if (Yb && this.inputsStamped(Yb, bb, Qb, Lb)) return this.withGpuBuffers(Yb);
    const Vb = bb.owner,
      Hb = FS(bb),
      Sb = this.vertexInputs(bb, Vb, Vb.name, Lb, Hb);
    return Sb && (Sb.geometry = wS(bb), Sb.instanceLayout = this.drawDefines.instanceLayout(Vb, Qb)), Sb
  }
  inputsStamped(bb, Lb, Qb, Yb) {
    return function(bb, Lb, Qb, Yb) {
      return bb.program === Qb && bb.geometry === wS(Lb) && bb.instanceLayout === Yb
    }(bb, Lb, Yb, this.drawDefines.instanceLayout(Lb.owner, Qb))
  }
  withGpuBuffers(bb) {
    return Yf(bb, this.resources, this.zeroBuffer) ? bb : null
  }
  instanceBuffersFit(bb, Lb, Qb) {
    const Yb = Hf(Lb, Qb, this.resources, this.zeroBuffer);
    if (Yb) {
      const Vb = Lb.ends[Yb.index] - Lb.offsets[Yb.index] + Lb.sZ[Yb.index];
      return this.warnOnce(`overrun:${bb}`, `${bb} draws ${Qb} instances from a ${Vb}-byte buffer (${Yb.needed} needed)`), !1
    }
    return !0
  }
  createBinding(bb, Lb, Qb, Yb) {
    const Vb = `${Lb._colorFormat}|${Lb._depthStencilFormat}|${Lb._depthCompare}|${Lb._sampleCount}`,
      Hb = KL(this.device, Lb);
    if (bb === this.skyLastRenderable) {
      let Qb = null;
      return {
        renderable: bb,
        pipeline: Hb,
        draw: bb => Qb ? this.drawSky(bb, Lb, Vb, Qb) : 0,
        update: bb => {
          Qb = bb
        }
      }
    }
    return {
      renderable: bb,
      pipeline: Hb,
      draw: bb => (Yb ? Yb.execute(bb, Lb, Vb) : 0) + this.drawList(bb, Lb, Vb, Qb)
    }
  }
  drawSky(bb, Lb, Qb, Yb) {
    const Vb = this.skyCovered(Lb, Qb, Yb),
      Hb = Vb ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Sb = Hb.length > 0;
    if (Sb) {
      var rb;
      const Qb = (null !== (rb = Lb._depthCompare) && void 0 !== rb ? rb : PL).startsWith("greater") ? 0 : 1;
      bb.setViewport(0, 0, Yb.targetWidth, Yb.targetHeight, Qb, Qb)
    }
    const fb = Vb ? this.earthSkyDraws.skyBodyCover.draw(bb, (Yb => this.drawList(bb, Lb, Qb, Yb))) : this.drawList(bb, Lb, Qb, Hb);
    return Sb && bb.setViewport(0, 0, Yb.targetWidth, Yb.targetHeight, 0, 1), fb
  }
  skyCovered(bb, Lb, Qb) {
    const Yb = this.earthSkyDraws.skyBodyCover,
      Vb = Yb.needs.length > 0 && Yb.fits(Qb);
    if (!Vb && !Yb.aheadOn(Qb)) return !1;
    for (const rb of this.lists.skyDraws) this.readyDraw(rb, bb, Lb);
    let Hb = Vb;
    for (const rb of Yb.needs) Hb = null !== this.pipelineFor(rb, bb, Lb) && Hb;
    let Sb = !0;
    for (const rb of Yb.warms) Sb = this.settledOn(rb, bb, Lb) && Sb;
    for (const rb of Yb.dusk) Sb = this.settledOn(rb, bb, Lb) && Sb;
    return Yb.warmedOn(Lb, Sb), Hb
  }
  settledOn(bb, Lb, Qb) {
    return null !== this.pipelineFor(bb, Lb, Qb) || bb.program.failed || !1 === this.pipelines.get(`${bb.pipelineKey}|${Qb}`)
  }
  drawList(bb, Lb, Qb, Yb) {
    let Vb = 0;
    const Hb = this.binder;
    Hb.reset();
    for (const Sb of Yb) {
      const Yb = this.readyDraw(Sb, Lb, Qb);
      Yb && (Hb.bind(bb, Yb, Yb.inputs.pipeline, this.meshSlots.bindGroup, Yb.slotOffset), Yb.indexBuffer ? bb.drawIndexed(Yb.count, Yb.instances, Yb.first, 0, 0) : bb.draw(Yb.count, Yb.instances, Yb.first, 0), Vb++)
    }
    return Vb
  }
  awaitsCells(bb) {
    var Lb;
    return !(null === (Lb = bb.packParts) || void 0 === Lb || !Lb.cells) && ! function(bb) {
      var Lb;
      return null !== (Lb = hr.get(bb)) && void 0 !== Lb && Lb
    }(this.device)
  }
  readyDraw(bb, Lb, Qb) {
    const Yb = bb.whileCompiling && this.readyDraw(bb.whileCompiling, Lb, Qb),
      Vb = !!this.pipelineFor(bb, Lb, Qb) && (!bb.needs || !!this.pipelineFor(bb.needs, Lb, Qb));
    return bb.warms && this.pipelineFor(bb.warms, Lb, Qb), Vb ? bb : Yb
  }
  pipelineFor(bb, Lb, Qb) {
    var Yb, Vb;
    if (bb.program.failed) return null;
    const Hb = this.awaitsCells(bb.program),
      Sb = bb.inputs;
    if (Sb.pipeline && Sb.pipelineTarget === Qb) return Hb ? null : Sb.pipeline;
    const rb = `${bb.pipelineKey}|${Qb}`,
      fb = this.pipelines.get(rb);
    if (void 0 !== fb) return fb && (Sb.pipeline = fb, Sb.pipelineTarget = Qb), Hb ? null : fb || null;
    this.pipelines.set(rb, null);
    const {
      program: mb,
      layout: Ab,
      state: Fb
    } = bb;
    let wb;
    Fb.canvasAlphaOne && (wb = {
      [TL]: 1
    }), Fb.gateOpen && (wb = {
      ...wb,
      [PH]: 1
    });
    const Xb = {
      label: `standard-${mb.id}`,
      layout: mb.pipelineLayout,
      vertex: {
        module: mb.vertex,
        entryPoint: "main",
        buffers: Ab.buffers
      },
      fragment: aL({
        module: mb.fragment,
        entryPoint: "main",
        constants: wb
      }, Lb, Fb.blend, Fb.colourWrite, Fb.blendAlpha),
      depthStencil: Lb._depthStencilFormat ? {
        format: Lb._depthStencilFormat,
        depthCompare: null !== (Yb = null !== (Vb = Fb.depthCompare) && void 0 !== Vb ? Vb : Lb._depthCompare) && void 0 !== Yb ? Yb : PL,
        depthWriteEnabled: Fb.depthWrite,
        depthBias: Fb.depthBias,
        depthBiasSlopeScale: Fb.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: Lb._sampleCount
      },
      primitive: {
        topology: Fb.topology,
        frontFace: Fb.frontFace,
        cullMode: Fb.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(Xb).then((bb => {
      this.compiling--, this.pipelines.set(rb, bb)
    }), (bb => {
      this.compiling--, this.reportFailure(mb, rb, bb)
    })), null
  }
  forEachSunShadowCaster(bb) {
    const Lb = this.caster,
      Qb = (Qb, Yb, Vb) => {
        const Hb = Qb.unit && function(bb) {
          const Lb = bb.material.model;
          return null !== Lb && (Lb.lifeform || Lb.item) && Lb.castsSunShadow && "triangle-list" === bb.state.topology
        }(Qb) ? FS(Qb.unit) : null;
        if (!Hb) return;
        const Sb = Qb.unit.owner;
        switch (Lb.geometry = Hb, Lb.skip = Sb.noSunShadowVertices, Lb.indexed = null !== Qb.indexBuffer, Lb.first = Qb.first, Lb.count = Qb.count, Lb.IF = Yb, Lb.worldAt = Vb, Lb.instances = null, Lb.instanceCount = 1, Lb.thin = !1, SS(Sb)) {
          case "thin": {
            const bb = Sb._thinInstanceDataStorage.matrixData;
            if (!bb) return;
            Lb.instances = bb, Lb.instanceCount = Math.min(Qb.instances, bb.length / 16), Lb.thin = !0;
            break
          }
          case "instanced": {
            const bb = this.resources.batchUploads.get(Sb);
            if (!bb || bb.frame !== this.frame || !this.writeBatchCasters(bb)) return;
            break
          }
        }
        bb(Lb)
      };
    for (const Yb of this.lists.opaqueDraws) Qb(Yb, this.meshSlots.data, Yb.slotOffset / 4);
    this.thinBundle.forEachDrawn(Qb)
  }
  writeBatchCasters(bb) {
    const {
      caster: Lb
    } = this, Qb = bb.packedMatrices, Yb = bb.count;
    Lb.instances = Qb, Lb.instanceCount = Yb;
    let Vb = -1;
    for (let Hb = 0; Hb < Yb; Hb++) {
      const Lb = Wf(bb.packedRowMesh(Hb));
      Lb && Vb < 0 ? (this.casterWorlds.length < 16 * Yb && (this.casterWorlds = new Float32Array(Qb.length)), this.casterWorlds.set(Qb.subarray(0, 16 * Hb)), Vb = Hb) : !Lb && Vb >= 0 && (this.casterWorlds.set(Qb.subarray(16 * Hb, 16 * Hb + 16), 16 * Vb), Vb++)
    }
    return Vb >= 0 && (Lb.instances = this.casterWorlds, Lb.instanceCount = Vb), Lb.instanceCount > 0
  }
  async reportFailure(bb, Lb, Qb) {
    const Yb = [];
    let Vb = !0;
    for (const [Hb, Sb] of [
        ["vertex", bb.vertex],
        ["fragment", bb.fragment]
      ]) {
      const bb = await Sb.getCompilationInfo();
      for (const Lb of bb.messages) Vb &&= "error" !== Lb.type, Yb.push(`${Hb}:${Lb.lineNum}:${Lb.linePos} ${Lb.type}: ${Lb.message}`)
    }
    if (Vb && !bb.packGroup) return this.pipelines.set(Lb, !1), console.error(`Lite: pipeline ${Lb} failed`, Qb), void AL(this.device, "mesh", bb.kind, Qb);
    bb.failed || (bb.failed = !0, console.error(`Lite: program ${bb.id} failed`, Qb, Yb.join("\n"), {
      program: bb.program,
      key: bb.key
    }), AL(this.device, "mesh", bb.kind, Qb, Vb ? null : Yb[0]))
  }
}

function Wf(bb) {
  var Lb, Qb;
  const Yb = null === (Lb = bb.o9) || void 0 === Lb || null === (Qb = Lb.aShaderPackItem) || void 0 === Qb ? void 0 : Qb.x;
  return void 0 !== Yb && 0 !== (Yb & ML.g)
}
var Df = Qb(57311),
  Uf = Qb(57316),
  Zf = Qb(57325),
  nf = Qb(57275);
const vf = [0, 3, 1, 4, 2, 5];

function Rf(bb, Lb, Qb, Yb, Vb) {
  const Hb = Qb[0].width;
  try {
    return Vb ? function(bb, Lb, Qb) {
      const Yb = (0, nf.b)(bb, Qb, Qb, 6);
      for (let Vb = 0; Vb < 6; Vb++)(0, nf.e)(bb, Yb, Vb, Lb[vf[Vb]], {
        invertY: !1
      });
      return Yb.texture
    }(bb, Qb, Hb) : function(bb, Lb, Qb, Yb) {
      const Vb = bb.createTexture({
        label: "sink-cube",
        size: {
          width: Qb,
          height: Qb,
          depthOrArrayLayers: 6
        },
        format: Yb,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Hb = 0; Hb < 6; Hb++) bb.queue.copyExternalImageToTexture({
        source: Lb[vf[Hb]]
      }, {
        texture: Vb,
        origin: {
          x: 0,
          y: 0,
          z: Hb
        }
      }, {
        width: Qb,
        height: Qb
      });
      return Vb
    }(Lb, Qb, Hb, 1 === Yb ? "r8unorm" : "rgba8unorm")
  } finally {
    df(Qb)
  }
}

function df(bb) {
  for (const Lb of null !== bb && void 0 !== bb ? bb : []) null === Lb || void 0 === Lb || Lb.close()
}
async function bm(bb) {
  const Lb = [],
    Qb = [];
  if (await Promise.all(bb.map(((bb, Yb) => (Lb[Yb] = null, bb.then((bb => {
      Lb[Yb] = bb
    }), (bb => {
      Qb.push(bb)
    })))))), Qb.length > 0) throw df(Lb), Qb[0];
  return Lb
}
class Lm {
  constructor(bb) {
    this.capacity = bb, this.starts = [], this.lengths = [], this.used = 0, bb > 0 && (this.starts.push(0), this.lengths.push(bb))
  }
  allocate(bb) {
    let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: Qb,
      lengths: Yb
    } = this;
    for (let Vb = 0; Vb < Qb.length && Qb[Vb] + bb <= Lb; Vb++) {
      if (Yb[Vb] < bb) continue;
      const Lb = Qb[Vb];
      return Yb[Vb] === bb ? (Qb.splice(Vb, 1), Yb.splice(Vb, 1)) : (Qb[Vb] += bb, Yb[Vb] -= bb), this.used += bb, Lb
    }
    return -1
  }
  free(bb, Lb) {
    this.used -= Lb;
    const Qb = Math.min(bb + Lb, this.capacity);
    Qb > bb && this.release(bb, Qb - bb)
  }
  take(bb, Lb) {
    const {
      starts: Qb,
      lengths: Yb
    } = this;
    let Vb = Qb.length - 1;
    for (; Vb >= 0 && Qb[Vb] > bb;) Vb--;
    if (Vb < 0 || bb + Lb > Qb[Vb] + Yb[Vb]) throw new Error(`RangeAllocator: [${bb}, ${bb+Lb}) is not free`);
    const Hb = Qb[Vb] + Yb[Vb];
    Qb[Vb] === bb ? Hb === bb + Lb ? (Qb.splice(Vb, 1), Yb.splice(Vb, 1)) : (Qb[Vb] = bb + Lb, Yb[Vb] = Hb - bb - Lb) : (Yb[Vb] = bb - Qb[Vb], Hb > bb + Lb && (Qb.splice(Vb + 1, 0, bb + Lb), Yb.splice(Vb + 1, 0, Hb - bb - Lb))), this.used += Lb
  }
  grow(bb) {
    const Lb = this.capacity;
    this.capacity = bb, this.release(Lb, bb - Lb)
  }
  truncate(bb) {
    const {
      starts: Lb,
      lengths: Qb
    } = this;
    for (let Yb = Lb.length - 1; Yb >= 0 && Lb[Yb] + Qb[Yb] > bb; Yb--) Lb[Yb] >= bb ? (Lb.splice(Yb, 1), Qb.splice(Yb, 1)) : Qb[Yb] = bb - Lb[Yb];
    this.capacity = bb
  }
  release(bb, Lb) {
    const {
      starts: Qb,
      lengths: Yb
    } = this;
    let Vb = 0,
      Hb = Qb.length;
    for (; Vb < Hb;) {
      const Lb = Vb + Hb >> 1;
      Qb[Lb] < bb ? Vb = Lb + 1 : Hb = Lb
    }
    const Sb = Vb,
      rb = Sb > 0 && Qb[Sb - 1] + Yb[Sb - 1] === bb,
      fb = Sb < Qb.length && bb + Lb === Qb[Sb];
    rb && fb ? (Yb[Sb - 1] += Lb + Yb[Sb], Qb.splice(Sb, 1), Yb.splice(Sb, 1)) : rb ? Yb[Sb - 1] += Lb : fb ? (Qb[Sb] = bb, Yb[Sb] += Lb) : (Qb.splice(Sb, 0, bb), Yb.splice(Sb, 0, Lb))
  }
}
const Qm = 256;
class Ym {
  constructor(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = bb, this.onReplaced = Lb, this.mergeGap = Qb, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.mk = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const Vb = Math.max(Qm, Math.ceil(Yb / Qm) * Qm);
    this.bytes = new Uint8Array(Vb), this.words = new Uint32Array(this.bytes.buffer), this.mk = new Lm(Vb / Qm)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(bb) {
    return Math.max(1, Math.ceil(bb / Qm)) * Qm
  }
  allocate(bb) {
    let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb;
    const Yb = Ym.slotBytes(bb),
      Vb = Yb / Qm;
    let Hb = this.mk.allocate(Vb);
    Hb < 0 && (this.grow(this.mk.capacity + Vb), Hb = this.mk.allocate(Vb));
    const Sb = Hb * Qm;
    return this.growTo(Sb + Math.max(Qb, Yb)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Sb, Sb + Yb), Lb && this.bytes.set(new Uint8Array(Lb.buffer, Lb.byteOffset, Math.min(Lb.byteLength, Yb)), Sb), this.markDirty(Sb, Sb + Yb), Sb
  }
  growTo(bb) {
    const Lb = Math.ceil(bb / Qm);
    Lb > this.mk.capacity && this.grow(Lb)
  }
  free(bb, Lb) {
    this.freed.push(bb, Lb)
  }
  write(bb, Lb, Qb, Yb) {
    let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (Yb <= 0) return;
    Yb <= 1024 && 0 === (3 & (bb | Qb | Yb)) ? this.copyWords(bb >> 2, Lb.buffer, Qb >> 2, Yb >> 2) : this.bytes.set(new Uint8Array(Lb.buffer, Qb, Yb), bb);
    let Hb = bb + Yb;
    if (Vb) {
      const Lb = bb + 4 * Math.ceil(Yb / 4);
      this.bytes.fill(0, Hb, Lb), Hb = Lb
    }
    this.markDirty(bb, Hb)
  }
  copyWords(bb, Lb, Qb, Yb) {
    let Vb = this.sourceWords.get(Lb);
    Vb || (Vb = new Uint32Array(Lb, 0, Lb.byteLength >> 2), this.sourceWords.set(Lb, Vb));
    const Hb = this.words;
    for (let Sb = 0; Sb < Yb; Sb++) Hb[bb + Sb] = Vb[Qb + Sb]
  }
  move(bb, Lb, Qb) {
    this.bytes.copyWithin(Lb, bb, bb + Qb), this.markDirty(Lb, Lb + Qb)
  }
  flush() {
    for (const Lb of this.retired) this.onReplaced(Lb), Lb.destroy();
    this.retired.length = 0;
    const bb = this.dirtyStarts.length;
    if (bb > 0) {
      const {
        dirtyStarts: Lb,
        dirtyEnds: Qb,
        order: Yb
      } = this;
      Yb.length = bb;
      for (let rb = 0; rb < bb; rb++) Yb[rb] = rb;
      bb > 1 && Yb.sort(((bb, Qb) => Lb[bb] - Lb[Qb]));
      const Vb = this.mergeGap;
      let Hb = Lb[Yb[0]],
        Sb = Qb[Yb[0]];
      for (let rb = 1; rb < bb; rb++) {
        const bb = Yb[rb];
        Lb[bb] - Sb <= Vb ? Sb = Math.max(Sb, Qb[bb]) : (this.send(Hb, Sb), Hb = Lb[bb], Sb = Qb[bb])
      }
      this.send(Hb, Sb), Lb.length = 0, Qb.length = 0
    }
    this.holding = !1
  }
  PF() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const bb = this.freed;
    for (let Lb = 0; Lb < bb.length; Lb += 2) this.mk.free(bb[Lb] / Qm, bb[Lb + 1] / Qm);
    bb.length = 0
  }
  send(bb, Lb) {
    this.device.queue.writeBuffer(this.gpu, bb, this.bytes.buffer, bb, Lb - bb);
    for (const Qb of this.replaced) {
      const Yb = Math.min(Lb, Qb.size);
      Yb > bb && this.device.queue.writeBuffer(Qb, bb, this.bytes.buffer, bb, Yb - bb)
    }
  }
  markDirty(bb, Lb) {
    bb &= -4, Lb = Lb + 3 & -4, this.holding ? (this.dirtyStarts.push(bb), this.dirtyEnds.push(Lb)) : this.send(bb, Lb)
  }
  grow(bb) {
    const Lb = this.mk.capacity,
      Qb = Math.max(2 * Lb, bb),
      Yb = new Uint8Array(Qb * Qm);
    Yb.set(this.bytes);
    const Vb = this.gpu;
    this.gpu = this.createGpu(Yb.byteLength), this.bytes = Yb, this.words = new Uint32Array(Yb.buffer), this.mk.grow(Qb), Vb && (this.replaced.push(Vb), this.onReplaced(Vb)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Lb * Qm)
  }
  createGpu(bb) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: bb,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Vm(bb) {
  return Array.isArray(bb) ? new Float32Array(bb) : bb
}

function Hm(bb, Lb, Qb, Yb, Vb) {
  const Hb = Db(Vb),
    Sb = Math.min(Vb, Yb.byteLength);
  if (Hb === Sb && Yb.byteOffset % 4 === 0) return void bb.queue.writeBuffer(Lb, Qb, Yb.buffer, Yb.byteOffset, Hb);
  const rb = new Uint8Array(Hb);
  rb.set(new Uint8Array(Yb.buffer, Yb.byteOffset, Sb)), bb.queue.writeBuffer(Lb, Qb, rb)
}

function Sm(bb, Lb, Qb) {
  const Yb = "linear",
    Vb = "nearest";
  let Hb = Vb,
    Sb = Vb,
    rb = "nearest",
    fb = !Lb;
  switch (bb) {
    case 11:
      Hb = Yb, Sb = Yb;
      break;
    case 3:
      Hb = Yb, Sb = Yb, rb = Lb ? "linear" : "nearest";
      break;
    case 8:
      rb = Lb ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Sb = Yb;
      break;
    case 6:
      Sb = Yb, rb = Lb ? "linear" : "nearest";
      break;
    case 7:
      Sb = Yb, fb = !0;
      break;
    case 9:
      Hb = Yb;
      break;
    case 10:
      Hb = Yb, rb = Lb ? "linear" : "nearest";
      break;
    case 2:
      Hb = Yb, Sb = Yb, Qb > 1 ? (rb = "linear", fb = !1) : fb = !0;
      break;
    case 12:
      Hb = Yb, fb = !0;
      break;
    default:
      fb = !0
  }
  return Qb > 1 && !fb ? {
    magFilter: Yb,
    minFilter: Yb,
    mipmapFilter: "linear",
    maxAnisotropy: Qb
  } : {
    magFilter: Hb,
    minFilter: Sb,
    mipmapFilter: rb,
    ...fb ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function rm(bb) {
  return 0 === bb ? "clamp-to-edge" : 2 === bb ? "mirror-repeat" : "repeat"
}
class fm {
  constructor(bb, Lb) {
    let {
      vertexArena: Qb = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = bb, this.device = Lb, this.buffers = new WeakMap, this.HYb = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = Qb ? this.createArena() : null
  }
  createArena() {
    return new Ym(this.device, (bb => {
      var Lb;
      null === (Lb = this.onDestroy) || void 0 === Lb || Lb.call(this, bb), this.gpuBuffersVersion++
    }))
  }
  rebind(bb, Lb) {
    this.engine = bb, this.device = Lb, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const Qb of this.liveUploads) Qb.rebind();
    for (const Qb of this.rebindWaiters.splice(0)) Qb()
  }
  flushUploads() {
    var bb;
    null === (bb = this.arena) || void 0 === bb || bb.flush()
  }
  endUploadFrame() {
    var bb;
    null === (bb = this.arena) || void 0 === bb || bb.PF()
  }
  vertexBufferCreated(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qb ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(bb);
    const Vb = Vm(Lb);
    bb.capacity = Vb.byteLength, this.buffers.set(bb, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: Qb && null !== this.arena,
      pending: Vb,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Yb
    })
  }
  vertexBufferUpdated(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      Yb = arguments.length > 3 ? arguments[3] : void 0;
    const Vb = this.buffers.get(bb);
    if (!Vb) return;
    const Hb = Vm(Lb),
      Sb = void 0 === Yb ? Hb.byteLength : Math.min(Yb, Hb.byteLength);
    this.update(Vb, Hb, Qb, Sb)
  }
  vertexBufferFloatsUpdated(bb, Lb, Qb, Yb) {
    const Vb = this.buffers.get(bb);
    if (!Vb) return;
    const Hb = Qb * Float32Array.BYTES_PER_ELEMENT,
      Sb = (Yb - Qb) * Float32Array.BYTES_PER_ELEMENT;
    Vb.slot >= 0 && Sb > 0 && Hb + Sb <= Vb.size ? this.writeSlot(Vb, Hb, Lb, Lb.byteOffset + Hb, Sb, !1) : Vb.gpu && Sb > 0 && Hb + Sb <= Vb.gpu.size ? this.device.queue.writeBuffer(Vb.gpu, Hb, Lb.buffer, Lb.byteOffset + Hb, Sb) : this.update(Vb, Lb.subarray(Qb, Yb), Hb, Sb)
  }
  indexBufferCreated(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(bb);
    const Yb = function(bb) {
      if (bb instanceof Uint16Array || bb instanceof Uint32Array) return bb;
      for (let Lb = 0; Lb < bb.length; Lb++)
        if (bb[Lb] >= 65535) return new Uint32Array(bb);
      return new Uint16Array(bb)
    }(Lb);
    bb.is32Bits = 4 === Yb.BYTES_PER_ELEMENT, bb.capacity = Yb.byteLength, this.buffers.set(bb, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: Yb,
      ownsPending: Yb !== Lb,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Qb
    })
  }
  bufferDeleted(bb) {
    const Lb = this.buffers.get(bb);
    null !== Lb && void 0 !== Lb && Lb.gpu ? (this.destroyBuffer(Lb.gpu), this.gpuBuffersVersion++) : Lb && Lb.slot >= 0 && (this.arena.free(Lb.slot, Lb.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(bb)
  }
  update(bb, Lb, Qb, Yb) {
    if (bb.slot >= 0) this.updateSlot(bb, Lb, Qb, Yb);
    else if (bb.gpu) {
      if (Qb + Db(Yb) > bb.gpu.size) {
        const Lb = this.device.createBuffer({
            label: bb.label,
            size: Db(Math.max(2 * bb.gpu.size, Qb + Yb)),
            usage: bb.usage | GPUBufferUsage.COPY_SRC
          }),
          Vb = this.device.createCommandEncoder();
        Vb.copyBufferToBuffer(bb.gpu, 0, Lb, 0, bb.gpu.size), this.device.queue.submit([Vb.finish()]), this.destroyBuffer(bb.gpu), this.gpuBuffersVersion++, bb.gpu = Lb
      }
      Hm(this.device, bb.gpu, Qb, Lb, Yb)
    } else {
      const Hb = new Uint8Array(Lb.buffer, Lb.byteOffset, Yb),
        Sb = bb.pending;
      if (Sb && bb.ownsPending && Qb + Yb <= Sb.byteLength) new Uint8Array(Sb.buffer, Sb.byteOffset, Sb.byteLength).set(Hb, Qb);
      else if (Sb && 0 === Qb && Yb === Sb.byteLength && Lb.byteLength === Yb) bb.pending = Lb, bb.ownsPending = !1;
      else {
        var Vb;
        const Lb = new Uint8Array(Math.max(null !== (Vb = null === Sb || void 0 === Sb ? void 0 : Sb.byteLength) && void 0 !== Vb ? Vb : 0, Qb + Yb));
        Sb && Lb.set(new Uint8Array(Sb.buffer, Sb.byteOffset, Sb.byteLength)), Lb.set(Hb, Qb), bb.pending = Lb, bb.ownsPending = !0
      }
    }
  }
  updateSlot(bb, Lb, Qb, Yb) {
    const Vb = this.arena;
    Qb + Db(Yb) > bb.size && (bb.size = Db(Math.max(2 * bb.size, Qb + Yb)), Vb.growTo(bb.slot + bb.size), this.gpuBuffersVersion++), 0 === Yb ? this.writeSlot(bb, Qb, Am, 0, 4, !1) : this.writeSlot(bb, Qb, Lb, Lb.byteOffset, Yb, !0)
  }
  writeSlot(bb, Lb, Qb, Yb, Vb, Hb) {
    const Sb = Lb + (Hb ? Db(Vb) : Vb);
    Sb > bb.slotBytes && this.moveSlot(bb, Sb), this.arena.write(bb.slot + Lb, Qb, Yb, Vb, Hb)
  }
  moveSlot(bb, Lb) {
    const Qb = this.arena,
      Yb = Ym.slotBytes(Math.max(Lb, Math.min(2 * bb.slotBytes, bb.size))),
      Vb = Qb.allocate(Yb, null, bb.size);
    Qb.move(bb.slot, Vb, bb.slotBytes), Qb.free(bb.slot, bb.slotBytes), bb.slot = Vb, bb.slotBytes = Yb, this.gpuBuffersVersion++
  }
  cover(bb, Lb) {
    const Qb = this.buffers.get(bb);
    if (!Qb || Qb.slot < 0) return !1;
    const Yb = Math.min(Lb, Qb.size);
    return !(Yb <= Qb.slotBytes) && (this.moveSlot(Qb, Yb), !0)
  }
  destroyBuffer(bb) {
    var Lb;
    null === (Lb = this.onDestroy) || void 0 === Lb || Lb.call(this, bb), bb.destroy()
  }
  gpuBuffer(bb) {
    const Lb = this.buffers.get(bb);
    if (!Lb) return null;
    if (Lb.slot >= 0) return this.arena.buffer;
    if (Lb.arena && Lb.pending) {
      const bb = Lb.pending,
        Qb = this.arena;
      return Lb.size = Db(bb.byteLength), Lb.slotBytes = Ym.slotBytes(function(bb) {
        const Lb = new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength);
        let Qb = Lb.length;
        if (bb.byteOffset % 4 === 0) {
          for (; Qb % 4 !== 0 && 0 === Lb[Qb - 1];) Qb--;
          if (Qb % 4 === 0) {
            const Lb = new Uint32Array(bb.buffer, bb.byteOffset, Qb / 4);
            let Yb = Lb.length;
            for (; Yb > 0 && 0 === Lb[Yb - 1];) Yb--;
            Qb = 4 * Yb
          }
        }
        for (; Qb > 0 && 0 === Lb[Qb - 1];) Qb--;
        return Qb
      }(bb)), Lb.slot = Qb.allocate(Lb.slotBytes, bb, Lb.size), Lb.pending = null, Qb.buffer
    }
    if (!Lb.gpu && Lb.pending) {
      const bb = Lb.pending;
      Lb.gpu = this.device.createBuffer({
        label: Lb.label,
        size: Db(bb.byteLength),
        usage: Lb.usage
      }), Hm(this.device, Lb.gpu, 0, bb, bb.byteLength), Lb.pending = null
    }
    return Lb.gpu
  }
  gpuOffset(bb) {
    var Lb, Qb;
    const Yb = null !== (Lb = null === (Qb = this.buffers.get(bb)) || void 0 === Qb ? void 0 : Qb.slot) && void 0 !== Lb ? Lb : -1;
    return Yb < 0 ? 0 : Yb
  }
  gpuEnd(bb) {
    var Lb, Qb;
    const Yb = this.buffers.get(bb);
    return Yb ? Yb.slot >= 0 ? Yb.slot + Yb.size : null !== (Lb = null === (Qb = Yb.gpu) || void 0 === Qb ? void 0 : Qb.size) && void 0 !== Lb ? Lb : 0 : 0
  }
  vertexInput(bb, Lb, Qb) {
    var Yb, Vb, Hb, Sb;
    return null !== (Yb = null !== (Vb = Qb && this.modelInput(Qb, Lb)) && void 0 !== Vb ? Vb : null === (Hb = null !== (Sb = this.HYb.get(bb)) && void 0 !== Sb ? Sb : this.batchUploads.get(bb)) || void 0 === Hb ? void 0 : Hb.inputs[Lb]) && void 0 !== Yb ? Yb : null
  }
  modelInput(bb, Lb) {
    const Qb = this.geometrySlot(bb);
    let Yb = Qb.inputs.get(Lb);
    if (void 0 === Yb) {
      const Vb = bb.vertexAttributes.find((bb => bb.kind === Lb));
      Yb = Vb ? new GL(this.modelKey(Qb, Vb.data, !1), Vb.offset, Vb.stride, Vb.components, !1, Vb.glType, Vb.isNormalized) : null, Qb.inputs.set(Lb, Yb)
    }
    return Yb
  }
  modelIndex(bb) {
    return bb.indexData && this.modelKey(this.geometrySlot(bb), bb.indexData, !0)
  }
  geometrySlot(bb) {
    var Lb;
    let Qb = bb.gpu[eb.g.lite];
    if ((null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb.epoch) !== this.epoch) {
      const Lb = new Map,
        Yb = () => {
          for (const bb of Lb.values()) this.bufferDeleted(bb)
        },
        Vb = bb => {
          const Qb = Lb.get(bb);
          Qb && this.vertexBufferUpdated(Qb, bb)
        };
      Qb = {
        keys: Lb,
        inputs: new Map,
        release: Yb,
        updated: Vb,
        epoch: this.epoch
      }, bb.gpu[eb.g.lite] = Qb
    }
    return Qb
  }
  modelKey(bb, Lb, Qb) {
    let Yb = bb.keys.get(Lb);
    if (!Yb) {
      if (Qb) {
        const bb = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(bb, Lb, "model-indices"), Yb = bb
      } else Yb = {
        capacity: 0
      }, this.vertexBufferCreated(Yb, Lb, !1, "model-vertices");
      bb.keys.set(Lb, Yb)
    }
    return Yb
  }
  indexFormat(bb) {
    return bb.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(bb, Lb) {
    --bb.refs > 0 || (this.releaseTexture(bb), df(bb.images), null !== Lb && this.textures.delete(Lb))
  }
  load(bb, Lb) {
    const {
      epoch: Qb
    } = this, Yb = Lb.decoded = async function(bb) {
      if ("cube" === bb.kind) return async function(bb) {
        if (6 !== bb.length) throw new Error(`${bb.length} files where six faces were expected`);
        const Lb = await bm(bb.map((bb => db(bb)))),
          Qb = Lb[0].width;
        return bm(Lb.map((async bb => {
          if (bb.width === Qb && bb.height === Qb) return bb;
          try {
            return await createImageBitmap(bb, {
              ...vb,
              resizeWidth: Qb,
              resizeHeight: Qb
            })
          } finally {
            bb.close()
          }
        })))
      }(bb.files);
      if ("data" === bb.kind && bb.data) return [await createImageBitmap(new Blob([bb.data]), vb)];
      return [await db(mm(bb))]
    }(bb.source).then((bb => {
      0 === Lb.refs || Qb !== this.epoch ? df(bb) : Lb.images = bb
    }));
    this.track(Lb, mm(bb.source), Yb, (() => {
      Lb.wanted && !Lb.failed && Lb.refs > 0 && this.upload(bb, Lb)
    }))
  }
  canvasUpdated(bb, Lb, Qb) {
    const {
      state: Yb
    } = this.textureSlot(bb);
    Yb.dynamicSource = {
      invertY: Lb,
      premultiplied: Qb
    }, Yb.dynamic && this.pushDynamic(bb.source, Yb)
  }
  bindEngineTexture(bb, Lb) {
    this.handleBindings.set(bb, Lb)
  }
  async atlasArrays(bb) {
    const {
      device: Lb,
      epoch: Qb
    } = this;
    let Yb;
    try {
      Yb = await LL(Lb, bb)
    } catch (Hb) {
      if (Qb === this.epoch) {
        if (!mL(Lb)) throw Hb;
        await new Promise((bb => {
          this.rebindWaiters.push(bb)
        }))
      }
      return this.atlasArrays(bb)
    }
    if (Yb.forEach(((Lb, Qb) => {
        this.atlasSources.has(Lb) || this.atlasSources.set(Lb, {
          sources: bb,
          index: Qb,
          stride: Yb[0].layers
        })
      })), Qb !== this.epoch) return Yb;
    const Vb = (0, Df.c)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Sb of Yb) this.handleBindings.has(Sb) || this.handleBindings.set(Sb, {
      view: Sb.texture.createView({
        dimension: "2d-array"
      }),
      sampler: Vb
    });
    return Yb
  }
  boundTexture(bb) {
    const Lb = this.handleBindings.get(bb);
    if (Lb) return Lb;
    const Qb = this.atlasSources.get(bb);
    if (Qb) return this.rebuildAtlas(bb, Qb), null;
    const Yb = bb;
    if (Yb.released) return null;
    const Vb = this.textureSlot(Yb, !0),
      {
        state: Hb
      } = Vb;
    if (!Hb.view && (Hb.wanted = !0, Hb.loading || Hb.failed || this.upload(Yb, Hb), !Hb.view)) return null;
    const Sb = this.chosenSampler(Yb, Vb),
      rb = Vb.bound;
    return rb && rb.view === Hb.view && rb.sampler === Sb ? rb : (Vb.bound = {
      view: Hb.view,
      sampler: Sb
    }, Vb.bound)
  }
  rebuildAtlas(bb, Lb) {
    let {
      sources: Qb,
      index: Yb,
      stride: Vb
    } = Lb;
    if (this.atlasRebuilds.has(bb)) return;
    this.atlasRebuilds.add(bb);
    const {
      epoch: Hb
    } = this;
    this.atlasArrays(Qb).then((Lb => {
      Lb[0].layers === Vb && Lb[Yb] ? Hb === this.epoch && this.handleBindings.set(bb, this.handleBindings.get(Lb[Yb])) : console.error(`Lite: the new device splits the atlas ${Rb(Qb.urls[0])} into other arrays than its materials read`)
    }), (bb => {
      console.error(`Lite: could not build the atlas ${Rb(Qb.urls[0])} again on a new device`, bb)
    }))
  }
  textureLoaded(bb) {
    var Lb, Qb;
    return null !== (Lb = null === (Qb = this.heldSlot(bb)) || void 0 === Qb ? void 0 : Qb.state.decoded) && void 0 !== Lb ? Lb : null
  }
  textureFailed(bb) {
    var Lb;
    return !0 === (null === (Lb = this.heldSlot(bb)) || void 0 === Lb ? void 0 : Lb.state.failed)
  }
  heldSlot(bb) {
    const Lb = bb.gpu[eb.g.lite];
    return (null === Lb || void 0 === Lb ? void 0 : Lb.epoch) === this.epoch ? Lb : void 0
  }
  chosenSampler(bb, Lb) {
    const {
      samplingMode: Qb,
      wrapU: Yb,
      wrapV: Vb
    } = bb.sampler, Hb = Lb.state.hasMips, Sb = function(bb, Lb) {
      const {
        bilinear: Qb,
        trilinear: Yb
      } = eb.k;
      return !Lb && bb !== Qb || 11 !== bb && bb !== Yb && bb !== Qb ? 1 : 4
    }(Qb, Hb), rb = Lb.sampler;
    if (rb && rb.samplingMode === Qb && rb.hasMips === Hb && rb.anisotropy === Sb && rb.wrapU === Yb && rb.wrapV === Vb) return rb.sampler;
    const fb = this.samplerFor(Qb, Hb, Sb, Yb, Vb);
    return Lb.sampler = {
      samplingMode: Qb,
      hasMips: Hb,
      anisotropy: Sb,
      wrapU: Yb,
      wrapV: Vb,
      sampler: fb
    }, fb
  }
  releaseTexture(bb) {
    var Lb, Qb;
    bb.view && (null === (Qb = this.onDestroy) || void 0 === Qb || Qb.call(this, bb.view));
    null === (Lb = bb.destroy) || void 0 === Lb || Lb.call(bb)
  }
  textureSlot(bb) {
    let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const Qb = bb.gpu[eb.g.lite];
    if ((null === Qb || void 0 === Qb ? void 0 : Qb.epoch) === this.epoch) return Qb;
    const Yb = function(bb) {
      let {
        source: Lb,
        sampler: Qb
      } = bb;
      return "canvas" === Lb.kind ? null : `${Lb.kind}|${mm(Lb)}|${Qb.noMipmap}|${Qb.samplingMode}|${Qb.invertY}`
    }(bb);
    let Vb = null === Yb ? void 0 : this.textures.get(Yb);
    var Hb;
    Vb || (Vb = {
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
      dynamicSource: null !== (Hb = null === Qb || void 0 === Qb ? void 0 : Qb.state.dynamicSource) && void 0 !== Hb ? Hb : null
    }, null !== Yb && (this.textures.set(Yb, Vb), this.load(bb, Vb), Lb && !Qb && this.firstBindDecodes++));
    Vb.refs++;
    const Sb = Vb,
      {
        epoch: rb
      } = this,
      fb = {
        state: Vb,
        bound: null,
        sampler: null,
        release: () => {
          rb === this.epoch && this.releaseSlot(Sb, Yb)
        },
        epoch: rb
      };
    return bb.gpu[eb.g.lite] = fb, fb
  }
  samplerFor(bb, Lb, Qb, Yb, Vb) {
    const Hb = `${bb}|${Lb}|${Qb}|${Yb}|${Vb}`;
    let Sb = this.samplers.get(Hb);
    if (!Sb) {
      const rb = {
        ...Sm(bb, Lb, Qb),
        addressModeU: rm(Yb),
        addressModeV: rm(Vb)
      };
      Sb = (0, Df.c)(this.engine, rb), this.samplers.set(Hb, Sb)
    }
    return Sb
  }
  upload(bb, Lb) {
    const {
      source: Qb,
      sampler: Yb
    } = bb;
    Lb.hasMips = !Yb.noMipmap, "canvas" === Qb.kind ? this.createDynamic(Qb, Lb) : "cube" === Qb.kind ? this.uploadCube(Lb, Qb.luminance) : this.uploadImage(Lb, !0 === Yb.invertY, Qb.url)
  }
  uploadImage(bb, Lb, Qb) {
    const [Yb] = bb.images;
    bb.images = null;
    const {
      epoch: Vb
    } = this, Hb = (0, Uf.e)(this.engine, Yb, {
      mipMaps: bb.hasMips,
      invertY: Lb,
      srgb: !1
    }).then((Lb => {
      Yb.close(), 0 !== bb.refs && Vb === this.epoch ? (bb.view = Lb.view, bb.destroy = Lb.texture.destroy.bind(Lb.texture)) : Lb.texture.destroy()
    }));
    this.track(bb, Qb, Hb)
  }
  track(bb, Lb, Qb, Yb) {
    const {
      epoch: Vb
    } = this;
    bb.loading = !0, this.pending++, Qb.catch((Qb => {
      Vb === this.epoch && (bb.failed = !0, console.warn(`Lite: could not load texture ${Rb(Lb)}`, Qb), (0, eb.ab)(Lb, Qb))
    })).finally((() => {
      Vb === this.epoch && (bb.loading = !1, this.pending--, null === Yb || void 0 === Yb || Yb())
    }))
  }
  uploadCube(bb, Lb) {
    const Qb = bb.images;
    bb.images = null;
    const Yb = Rf(this.engine, this.device, Qb, (0, eb.E)(Lb), bb.hasMips);
    bb.view = Yb.createView({
      dimension: "cube"
    }), bb.destroy = () => {
      Yb.destroy()
    }
  }
  createDynamic(bb, Lb) {
    const {
      canvas: Qb
    } = bb, Yb = (0, Zf.e)(this.engine, Math.max(1, Qb.width), Math.max(1, Qb.height), {
      mipMaps: Lb.hasMips,
      srgb: !1
    });
    Lb.dynamic = Yb, Lb.view = Yb.view, Lb.destroy = () => {
      Yb.texture.destroy()
    }, this.pushDynamic(bb, Lb)
  }
  pushDynamic(bb, Lb) {
    const Qb = Lb.dynamicSource,
      Yb = Lb.dynamic,
      {
        canvas: Vb
      } = bb;
    if (Qb && Yb && 0 !== Vb.width && 0 !== Vb.height) return Vb.width !== Yb.width || Vb.height !== Yb.height ? (this.releaseTexture(Lb), Lb.dynamic = null, Lb.view = null, void this.createDynamic(bb, Lb)) : void(0, Zf.g)(this.engine, Yb, Vb, {
      invertY: Qb.invertY,
      premultiplyAlpha: Qb.premultiplied
    })
  }
}

function mm(bb) {
  return "cube" === bb.kind ? bb.rootUrl : "canvas" === bb.kind ? "canvas" : bb.url
}
const Am = new Uint8Array(4);
var Fm = Qb(42424);

function wm(bb) {
  const Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  bb._colorAttachment.storeOp = bb._targetSignature._sampleCount > 1 ? Lb : "store";
  const Qb = bb._renderPassDescriptor.depthStencilAttachment;
  Qb && (Qb.depthStoreOp = Lb, Qb.stencilStoreOp && (Qb.stencilStoreOp = Lb))
}
var Xm = Qb(41349),
  Gm = Qb(40843),
  Tm = Qb(40877),
  km = Qb(40907),
  im = Qb(43488);
const am = new Float64Array([1, 1, 1]),
  lm = new Float64Array([0, 1, 0]),
  Nm = new Float64Array(4),
  sm = new Float32Array(16),
  xm = new Float64Array(3),
  zm = new Float64Array(4);

function Pm(bb, Lb, Qb) {
  bb.fov = Lb.fov, bb.near = Lb.near, bb.far = Lb.far, bb.renderWidth = Qb.renderWidth, bb.renderHeight = Qb.renderHeight, (0, km.t)(Lb.holderRotation, 0, Nm, 0), (0, km.e)(am, 0, Nm, 0, Lb.holderPosition, 0, sm);
  const Yb = Lb.GQb;
  xm[0] = Yb[0], xm[1] = Yb[1], xm[2] = Yb[2] + 1;
  const Vb = bb.viewMatrix;
  (0, km.l)(Yb, xm, lm, Vb), (0, km.k)(Vb, 0, Vb), (0, km.n)(Vb, sm, 0, Vb), (0, km.k)(Vb, 0, Vb);
  const Hb = bb.worldMatrix;
  (0, km.k)(Vb, 0, Hb), bb.eye[0] = Hb[12], bb.eye[1] = Hb[13], bb.eye[2] = Hb[14], zm[0] = bb.fov, zm[1] = bb.renderWidth / bb.renderHeight, zm[2] = bb.near, zm[3] = bb.far, (0, km.p)(zm, bb.projectionMatrix), (0, km.n)(Vb, bb.projectionMatrix, 0, bb.viewProjectionMatrix), (0, im.c)(bb.viewProjectionMatrix, bb.frustum)
}

function gm(bb, Lb) {
  let Qb = bb.frustumPlanes;
  Qb || (Qb = bb.frustumPlanes = Array.from({
    length: 6
  }, (() => new Xm.e(0, 0, 0, 0))));
  for (let Yb = 0; Yb < 6; Yb++) {
    const bb = Qb[Yb].normal;
    bb._x = Lb[4 * Yb], bb._y = Lb[4 * Yb + 1], bb._z = Lb[4 * Yb + 2], bb._isDirty = !0, Qb[Yb].d = Lb[4 * Yb + 3]
  }
}

function Jm(bb, Lb) {
  const Qb = Lb.clearColor;
  bb.clearColour[0] = Qb.r, bb.clearColour[1] = Qb.g, bb.clearColour[2] = Qb.b, bb.clearColour[3] = Qb.a;
  const Yb = Lb.ambientColor;
  bb.ambientColour[0] = Yb.r, bb.ambientColour[1] = Yb.g, bb.ambientColour[2] = Yb.b, bb.animationRatio = Lb.animationRatio, bb.frameId = Lb.frameId, bb.version++
}

function em(bb, Lb) {
  (0, Tm.D)(Lb, bb.skyLightColour, 0, bb.ambientLightColour, 0), bb.HSb.set(Lb.HSb)
}

function Km(bb) {
  const Lb = bb.model.view;
  return Lb.animTick = (0, Gm.f)(), Lb.timeMs = performance.now(), Jm(Lb, bb.hT), bb.gw.FG && em(Lb, bb), bb.model.update(Lb.frameId), Lb
}

function pm(bb) {
  const Lb = bb.hT,
    {
      view: Qb,
      XQb: Yb
    } = bb.model;
  return Pm(Qb, Yb, Lb.MG()), Lb.onBeforeRenderObservable.notifyObservers(Lb), gm(Lb, Qb.frustum), Lb.onBeforeCameraRenderObservable.notifyObservers(Lb.activeCamera), Km(bb)
}
var Mm = Qb(40997),
  om = Qb(41410);

function jm(bb) {
  var Lb, Qb;
  const Yb = (0, gb.cb)(bb);
  if (!Yb || Yb.diffuseTexture && (0, om.h)(bb)) return null;
  const Vb = null === (Lb = (0, gb.z)(Yb, zb.f.name)) || void 0 === Lb ? void 0 : Lb.state,
    Hb = null === (Qb = (0, gb.z)(Yb, Sf.b.name)) || void 0 === Qb ? void 0 : Qb.state,
    Sb = new Float32Array(16);
  return function(bb, Lb, Qb, Yb, Vb) {
    var Hb, Sb;
    const rb = aV;
    Vb.set(bb.diffuseColor, rb.diffuse), Vb[rb.diffuse + 3] = bb.alpha, Vb.set(bb.ambientColor, rb.ambientAndCutoff), Vb[rb.ambientAndCutoff + 3] = bb.alphaCutOff, Vb.set(bb.emissiveColor, rb.emissiveAndLevel), Vb[rb.emissiveAndLevel + 3] = null !== (Hb = null === (Sb = bb.diffuseTexture) || void 0 === Sb ? void 0 : Sb.level) && void 0 !== Hb ? Hb : 1, Vb[rb.anim + 3] = Yb ? 1 : 0, null !== Lb && void 0 !== Lb && Lb.animDataPerTex ? (Vb[rb.anim + 1] = Gm.c, Vb[rb.anim + 2] = Lb.animDataPerTex.length / 3 - 1) : Qb && (Vb[rb.anim + 1] = Qb.numAnimStates, Vb[rb.anim + 2] = Qb.ticksPerAnimState)
  }(Yb, Vb, Hb, (0, om.k)(bb), Sb), {
    model: Yb,
    atlas: Vb,
    texture: Vb ? "atlas" : Yb.diffuseTexture ? "single" : "none",
    animated: Vb ? !!Vb.animDataPerTex : !!Hb,
    liquid: (0, om.j)(bb),
    customRenderMat: (0, om.h)(bb),
    uniformData: Sb
  }
}
var Im = Qb(4968);
class Em {
  constructor(bb) {
    this.units = bb, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var bb;
    this.buffer.destroy(), null === (bb = this.twin) || void 0 === bb || bb.destroy()
  }
}
class Om {
  constructor(bb, Lb) {
    this.arena = bb, this.mk = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.mk = new Lm(Lb);
    const Qb = new Em(Lb);
    Qb.buffer = this.createBuffer(Qb, !1), this.backings.push(Qb), this.refresh()
  }
  get capacity() {
    return this.mk.capacity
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
    let bb = 0;
    for (const Lb of this.backings) bb += Lb.units * (this.arena.unitBytes + (Lb.twin ? this.arena.twinUnitBytes : 0));
    return bb
  }
  holds(bb) {
    return bb.start + bb.length <= this.usable
  }
  bindable(bb) {
    return !bb || !!this.twin
  }
  draws(bb, Lb) {
    return this.holds(bb) && this.bindable(Lb)
  }
  lost(bb) {
    return this.dropped || bb.start + bb.length > this.capacity
  }
  write(bb, Lb) {
    const {
      device: Qb,
      unitBytes: Yb
    } = this.arena;
    for (const Vb of this.backings) {
      const Hb = (Vb.units - bb.start) * Yb;
      Hb > 0 && Qb.queue.writeBuffer(Vb.buffer, bb.start * Yb, Lb, 0, Math.min(Lb.byteLength, Hb))
    }
  }
  writeLight(bb, Lb) {
    const {
      device: Qb,
      twinUnitBytes: Yb,
      verticesPerUnit: Vb
    } = this.arena, {
      light: Hb,
      count: Sb
    } = this.arena.twinLight(Lb, Math.min(Lb.length, bb.length * Vb));
    for (const rb of this.backings) {
      rb.twin || (rb.twin = this.createBuffer(rb, !0));
      const Lb = (rb.units - bb.start) * Vb;
      Lb > 0 && Qb.queue.writeBuffer(rb.twin, bb.start * Yb, Hb, 0, Math.min(Sb, Lb))
    }
  }
  grow(bb) {
    this.arena.assertNotDrawing();
    const {
      device: Lb,
      unitBytes: Qb,
      label: Yb
    } = this.arena, Vb = this.backings[this.backings.length - 1], Hb = new Em(bb), Sb = Lb.createCommandEncoder({
      label: `${Yb}-grow`
    });
    Hb.buffer = this.createBuffer(Hb, !1), Sb.copyBufferToBuffer(Vb.buffer, 0, Hb.buffer, 0, Vb.units * Qb), Vb.twin && (Hb.twin = this.createBuffer(Hb, !0), Sb.copyBufferToBuffer(Vb.twin, 0, Hb.twin, 0, Vb.units * this.arena.twinUnitBytes)), Lb.queue.submit([Sb.finish()]), this.backings.push(Hb), this.mk.grow(bb)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const bb of this.backings) bb.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(bb, Lb) {
    const {
      device: Qb,
      unitBytes: Yb,
      twinUnitBytes: Vb,
      usage: Hb,
      label: Sb
    } = this.arena;
    Qb.pushErrorScope("out-of-memory");
    const rb = Qb.createBuffer({
      label: Lb ? `${Sb}-light` : Sb,
      size: bb.units * (Lb ? Vb : Yb),
      usage: (Lb ? this.arena.twinUsage : Hb) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, Qb.popErrorScope().then((Qb => {
      this.arena.awaitingVerdict--, this.settle(bb, Lb, !Qb, !0)
    }), (Qb => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Sb} buffer, taken as failed: ${String(Qb)}`), this.settle(bb, Lb, !1, !1)
    })), rb
  }
  settle(bb, Lb, Qb, Yb) {
    const Vb = this.backings.indexOf(bb);
    if (!(this.dropped || Vb < 0)) {
      if (!Qb) {
        if (Yb && this.arena.ranOutOfMemory(bb.units, bb.units * (Lb ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === Vb) return void this.drop();
        for (const bb of this.backings.splice(Vb)) bb.destroy();
        return this.mk.truncate(this.backings[Vb - 1].units), this.growable = !1, void this.promote()
      }
      Lb ? bb.twinReady = !0 : (bb.bufferReady = !0, this.arena.allocatedBuffer(bb.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: bb
    } = this;
    let Lb = 0;
    for (; Lb + 1 < bb.length && bb[Lb].ready && bb[Lb + 1].ready;) Lb++;
    for (const Qb of bb.splice(0, Lb)) Qb.destroy();
    this.refresh()
  }
  refresh() {
    const bb = this.backings[0];
    this.buffer = bb.buffer, this.twin = bb.twinReady ? bb.twin : null, this.usable = !this.dropped && bb.bufferReady ? bb.units : 0
  }
}
class Bm {
  constructor(bb, Lb, Qb, Yb) {
    let {
      verticesPerUnit: Vb = 1,
      twinUsage: Hb = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = bb, this.unitBytes = Lb, this.usage = Qb, this.label = Yb, this.pages = [], this.zF = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, oL.e)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Lb % 4 !== 0) throw new Error(`${Yb}: ${Lb}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = Vb, this.twinUsage = Hb, this.twinValueBytes = Vb > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * Vb
  }
  twinLight(bb, Lb) {
    if (4 === this.twinValueBytes) return this.widened.length < Lb && (this.widened = new Float32Array(Math.max(Lb, 2 * this.widened.length))), this.widened.set(bb.subarray(0, Lb)), {
      light: this.widened,
      count: Lb
    };
    const Qb = Lb % this.verticesPerUnit;
    if (0 === Qb) return {
      light: bb,
      count: Lb
    };
    const Yb = Lb - Qb + this.verticesPerUnit;
    return this.padded.length < Yb && (this.padded = new Uint16Array(Math.max(Yb, 2 * this.padded.length))), this.padded.set(bb.subarray(0, Lb)), this.padded.fill(0, Lb, Yb), {
      light: this.padded,
      count: Yb
    }
  }
  allocate(bb) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), bb > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const Vb of this.pages) {
      const Lb = Vb.mk.allocate(bb);
      if (Lb >= 0) return {
        page: Vb,
        start: Lb,
        length: bb
      }
    }
    const Lb = this.pages[this.pages.length - 1];
    if (null !== Lb && void 0 !== Lb && Lb.canGrow) {
      const Qb = Math.min(this.ceiling, Math.max(2 * Lb.capacity, Lb.capacity + bb));
      if (Qb - Lb.capacity >= bb) return Lb.grow(Qb), {
        page: Lb,
        start: Lb.mk.allocate(bb),
        length: bb
      }
    }
    Lb && Lb !== this.pages[0] && 0 === Lb.mk.used && Lb.drop();
    const Qb = Math.floor(1048576 / this.unitBytes),
      Yb = new Om(this, Math.max(bb, Math.min(this.ceiling, Qb)));
    return this.pages.push(Yb), {
      page: Yb,
      start: Yb.mk.allocate(bb),
      length: bb
    }
  }
  free(bb) {
    this.assertNotDrawing(), bb.page.mk.free(bb.start, bb.length), this.dropIfEmpty(bb.page)
  }
  reallocate(bb, Lb, Qb) {
    if (this.assertNotDrawing(), !bb.page.draws(bb, Qb)) {
      this.free(bb);
      const Qb = this.allocate(Lb);
      return Qb && {
        range: Qb,
        SF: !1
      }
    }
    if (bb.page.mk.free(bb.start, bb.length), Lb <= this.limit)
      for (const Vb of this.pages) {
        const Yb = Vb.bindable(Qb) ? Vb.mk.allocate(Lb, Vb.usable) : -1;
        if (Yb >= 0) return this.dropIfEmpty(bb.page), {
          range: {
            page: Vb,
            start: Yb,
            length: Lb
          },
          SF: !1
        }
      }
    bb.page.mk.take(bb.start, bb.length);
    const Yb = this.allocate(Lb);
    return !Yb || Yb.page.draws(Yb, Qb) ? (this.free(bb), Yb && {
      range: Yb,
      SF: !1
    }) : {
      range: Yb,
      SF: !0
    }
  }
  dropIfEmpty(bb) {
    0 === bb.mk.used && bb !== this.pages[0] && bb !== this.pages[this.pages.length - 1] && bb.drop()
  }
  retire() {
    for (const bb of this.pages) bb.retire()
  }
  remove(bb) {
    const Lb = this.pages.indexOf(bb);
    Lb >= 0 && this.pages.splice(Lb, 1)
  }
  ranOutOfMemory(bb, Lb) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${Lb}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, bb), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, bb) / 2));
    const Qb = performance.now();
    Qb >= this.shortageUntil && (this.forgetFailedAt = Qb + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = Qb + 1e3)
  }
  allocatedBuffer(bb) {
    bb >= this.failed && (this.failed = 1 / 0);
    const Lb = Math.min(2 * bb, Math.floor((bb + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Lb))
  }
  stats() {
    let bb = 0,
      Lb = 0,
      Qb = 0,
      Yb = 0;
    for (const Vb of this.pages) bb += Vb.capacity, Lb += Vb.mk.used, Qb += Vb.hasTwin ? Vb.capacity * this.twinUnitBytes : 0, Yb += Vb.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: bb * this.unitBytes,
      usedBytes: Lb * this.unitBytes,
      twinBytes: Qb,
      allocatedBytes: Yb
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: bb,
      maxStorageBufferBindingSize: Lb
    } = this.device.limits;
    let Qb = Math.floor(Math.min(67108864, bb) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (Qb = Math.min(Qb, Math.floor(Lb / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (Qb = Math.min(Qb, Math.floor(Lb / this.twinUnitBytes))), Qb
  }
}
const hm = 16383;

function tm(bb, Lb, Qb, Yb, Vb) {
  let Hb = 0;
  for (let Sb = Qb; Sb < Yb; Sb += hm) bb.drawIndexed(6 * Math.min(hm, Yb - Sb), 1, 0, Lb + 4 * Sb, Vb), Hb++;
  return Hb
}
class Cm {
  constructor(bb, Lb) {
    this.recordsGroup = Lb, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const Qb = JQ.i.strideWithoutAtlas;
    this.vertexArena = new Bm(bb, Qb, GPUBufferUsage.VERTEX, `terrain-vertices-${Qb}`), this.quadArena = new Bm(bb, Mm.b, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const Yb = (0, eQ.h)(new Uint16Array(98298), hm);
    this.quadPattern = bb.createBuffer({
      label: "terrain-quad-pattern",
      size: Yb.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), bb.queue.writeBuffer(this.quadPattern, 0, Yb)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(bb, Lb, Qb, Yb, Vb) {
    const Hb = Lb.packedVertices,
      Sb = Hb ? this.quadArena : this.vertexArena,
      rb = Hb ? Qb : Yb,
      fb = bb.vertices;
    let mb;
    if (fb && fb.page.arena === Sb) mb = Sb.reallocate(fb, rb, Vb);
    else {
      const bb = Sb.allocate(rb),
        Lb = !!bb && !!fb && fb.page.draws(fb, Vb) && !bb.page.draws(bb, Vb);
      !Lb && fb && fb.page.arena.free(fb), mb = bb && {
        range: bb,
        SF: Lb
      }
    }
    if (!mb) return bb.vertices = null, bb.lit = !1, "tooBig";
    const {
      range: Ab
    } = mb, Fb = Hb ? new Uint8Array(Hb.buffer, Hb.byteOffset, Hb.byteLength) : new Uint8Array(Lb.vertices);
    return Ab.page.write(Ab, Fb), mb.SF ? Ab : (bb.vertices = Ab, bb.lit = !1, "placed")
  }
  setLight(bb, Lb) {
    const {
      vertices: Qb
    } = bb;
    Qb && 0 !== Lb.length && Qb.page.live && (Lb.length < bb.vertexCount ? Qb.page.arena.warnOnce("shortLight", `a part's ${Lb.length} light values are fewer than its ${bb.vertexCount} vertices, so its light is left as it was`) : (Qb.page.writeLight(Qb, Lb), bb.lit = !0))
  }
  lightFullSky(bb, Lb) {
    this.fullSky.length < Lb && (this.fullSky = new Uint16Array(Math.max(Lb, 4096)).fill(Im.i));
    for (const Qb of bb) {
      const bb = Qb.vertices;
      bb.page.live && (bb.page.writeLight(bb, this.fullSky), Qb.lit = !0)
    }
  }
  backed(bb) {
    const {
      vertices: Lb
    } = bb;
    return !!Lb && Lb.page.holds(Lb)
  }
  lost(bb) {
    const {
      vertices: Lb
    } = bb;
    return !!Lb && Lb.page.lost(Lb)
  }
  release(bb) {
    bb.vertices && bb.vertices.page.arena.free(bb.vertices), bb.vertices = null, bb.lit = !1
  }
  setDrawing(bb) {
    this.forgetBound()
  }
  draw(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lb.faceCount;
    const Hb = Lb.vertices,
      Sb = Hb.page,
      rb = Qb ? Sb.twin : null;
    if (!Sb.holds(Hb) || Qb && !rb) return 0;
    const {
      verticesPerUnit: fb
    } = Sb.arena;
    let mb = Hb.start * fb;
    this.boundPattern || (bb.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const Ab = Yb + Vb;
    if (fb > 1) return Sb.buffer === this.boundRecords && rb === this.boundRecordsLight || (bb.setBindGroup(1, this.recordsGroup(Sb.buffer, rb)), this.boundRecords = Sb.buffer, this.boundRecordsLight = rb), tm(bb, mb, Yb, Ab, Lb.slot);
    Sb.buffer !== this.boundVertices && (bb.setVertexBuffer(0, Sb.buffer), this.boundVertices = Sb.buffer), rb && rb !== this.boundLight && (bb.setVertexBuffer(1, rb), this.boundLight = rb);
    const Fb = Lb.faceCount;
    return Ab <= Fb ? tm(bb, mb, Yb, Ab, Lb.slot) : tm(bb, mb, Yb, Fb, Lb.slot) + tm(bb, mb, Math.max(Yb, Fb) - Fb, Ab - Fb, Lb.slot)
  }
  get buffersAwaitingVerdict() {
    let bb = 0;
    for (const Lb of this.arenas()) bb += Lb.awaitingVerdict;
    return bb
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class qm {
  constructor(bb, Lb, Qb, Yb) {
    this.device = bb, this.splitBefore = Lb, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = bb.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Vb = bb.createShaderModule({
      label: "scene-depth-copy",
      code: (Hb = Qb._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Hb?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Hb;
    bb.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: Vb,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: Vb,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((bb => {
      this.pipeline = bb, this.building = !1
    }), (bb => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", bb)
    })), Qb._executeWithTransmission = () => this.execute(Qb, Yb)
  }
  get compiling() {
    return this.building
  }
  setWanted(bb) {
    this.wanted = bb
  }
  setPlanes(bb, Lb) {
    bb === this.near && Lb === this.far || (this.near = bb, this.far = Lb, this.unproject[0] = bb / (Lb - bb), this.unproject[1] = Lb * bb / (Lb - bb), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var bb, Lb;
    return null !== (bb = null === (Lb = this.copy) || void 0 === Lb ? void 0 : Lb.view) && void 0 !== bb ? bb : null
  }
  execute(bb, Lb) {
    var Qb;
    null === (Qb = this.retired) || void 0 === Qb || Qb.destroy(), this.retired = null;
    const Yb = xL(Lb),
      Vb = bb._transparentBindings,
      Hb = this.wanted && this.pipeline ? this.splitIndex(Vb) : -1,
      Sb = bb._colorAttachment,
      rb = Sb.resolveTarget;
    Hb >= 0 && (Sb.resolveTarget = void 0, wm(bb, !0));
    let fb = Yb.beginRenderPass(bb._renderPassDescriptor);
    fb.setBindGroup(0, bb._sceneBG);
    let mb = this.drawList(fb, Lb, bb._opaqueBindings, 0, bb._opaqueBindings.length);
    if (mb += this.drawList(fb, Lb, bb._directBindings, 0, bb._directBindings.length), mb += this.drawList(fb, Lb, Vb, 0, Hb >= 0 ? Hb : Vb.length), fb.end(), Hb < 0) return mb;
    wm(bb);
    const Ab = bb._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Fb,
        stencilLoadOp: wb
      } = Ab,
      Xb = Sb.loadOp;
    Sb.resolveTarget = rb;
    try {
      this.copyDepth(Yb, bb), Sb.loadOp = "load", Ab.depthLoadOp = "load", wb && (Ab.stencilLoadOp = "load"), fb = Yb.beginRenderPass(bb._renderPassDescriptor), fb.setBindGroup(0, bb._sceneBG), mb += this.drawList(fb, Lb, Vb, Hb, Vb.length), fb.end()
    } finally {
      Sb.loadOp = Xb, Ab.depthLoadOp = Fb, Ab.stencilLoadOp = wb
    }
    return mb
  }
  splitIndex(bb) {
    for (let Lb = 0; Lb < bb.length; Lb++)
      if (bb[Lb].renderable === this.splitBefore) return Lb;
    return -1
  }
  drawList(bb, Lb, Qb, Yb, Vb) {
    let Hb = null,
      Sb = 0;
    for (let rb = Yb; rb < Vb; rb++) {
      const Yb = Qb[rb],
        Vb = Yb.renderable.mesh;
      Vb && !1 === Vb.visible || (Yb.pipeline !== Hb && (bb.setPipeline(Yb.pipeline), Hb = Yb.pipeline), Sb += Yb.draw(bb, Lb))
    }
    return Sb
  }
  copyDepth(bb, Lb) {
    var Qb, Yb;
    const Vb = (null !== (Qb = Lb._config.depth) && void 0 !== Qb ? Qb : Lb._config.rt)._depthTexture,
      Hb = (null === (Yb = this.copy) || void 0 === Yb ? void 0 : Yb.source) === Vb ? this.copy : this.remakeCopy(Vb),
      Sb = bb.beginRenderPass(Hb.pass);
    Sb.setPipeline(this.pipeline), Sb.setBindGroup(0, Hb.bindGroup), Sb.draw(3), Sb.end()
  }
  remakeCopy(bb) {
    var Lb, Qb;
    this.retired = null !== (Lb = null === (Qb = this.copy) || void 0 === Qb ? void 0 : Qb.texture) && void 0 !== Lb ? Lb : null;
    const Yb = this.device.createTexture({
        label: "scene-depth",
        size: [bb.width, bb.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Vb = Yb.createView(),
      Hb = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: bb.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      Sb = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: Vb,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: bb,
      texture: Yb,
      view: Vb,
      bindGroup: Hb,
      pass: Sb
    }, this.copy
  }
}
const um = "rgba8unorm";

function cm(bb) {
  return bb ? 15 : 1
}
class ym {
  constructor(bb, Lb, Qb, Yb) {
    this.device = bb, this.terrain = Yb, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Lb._targetSignature._sampleCount > 1, this.cameraBuffer = bb.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = bb.createBindGroupLayout({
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
    const Vb = bb.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = bb.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: Vb,
      entries: []
    });
    const Hb = bb.createShaderModule({
      label: "sun-shadow-mask",
      code: (Sb = this.edge, `${(0,IL.M)()}${CY({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Sb?JY:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${cm(Sb)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Sb?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Sb;
    bb.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: bb.createPipelineLayout({
        bindGroupLayouts: [this.layout, Vb, Vb, Jr(bb, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Hb,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Hb,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((bb => {
      this.pipeline = bb, this.building = !1
    }), (bb => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", bb)
    }));
    const rb = Lb._executeWithTransmission;
    Lb._executeWithTransmission = bb => this.execute(Lb, Qb, (() => rb ? rb(bb) : function(bb, Lb) {
      const Qb = xL(Lb).beginRenderPass(bb._renderPassDescriptor);
      Qb.setBindGroup(0, bb._sceneBG);
      let Yb = Wm(Qb, Lb, bb._opaqueBindings);
      return Yb += Wm(Qb, Lb, bb._directBindings), Yb += Wm(Qb, Lb, bb._transparentBindings), Qb.end(), Yb
    }(Lb, Qb)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var bb, Lb;
    return null !== (bb = null === (Lb = this.targets) || void 0 === Lb ? void 0 : Lb.maskView) && void 0 !== bb ? bb : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(bb) {
    ! function(bb, Lb) {
      const Qb = bb.worldMatrix,
        Yb = bb.projectionMatrix,
        Vb = 1 / Yb[0],
        Hb = 1 / Yb[5],
        Sb = bb.far * bb.near / (bb.far - bb.near);
      Lb[0] = bb.eye[0], Lb[1] = bb.eye[1], Lb[2] = bb.eye[2], Lb[3] = 2 ** -23 / Sb, Lb[4] = Qb[0] * Vb, Lb[5] = Qb[1] * Vb, Lb[6] = Qb[2] * Vb, Lb[7] = Sb, Lb[8] = Qb[4] * Hb, Lb[9] = Qb[5] * Hb, Lb[10] = Qb[6] * Hb, Lb[11] = bb.near / (bb.far - bb.near), Lb[12] = Qb[8], Lb[13] = Qb[9], Lb[14] = Qb[10], Lb[15] = 0
    }(bb, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(bb, Lb, Qb) {
    if (this.retire(), !this.terrain.readsMask) return Qb();
    const Yb = this.targetsFor(bb),
      Vb = xL(Lb),
      Hb = bb._renderPassDescriptor.depthStencilAttachment;
    this.edge || (Yb.prepass.depthStencilAttachment.view = Hb.view);
    const Sb = this.terrain.drawPrepass(Vb, Yb.prepass, bb._sceneBG);
    if (0 === Sb) return Qb();
    if (this.trace(Vb, Yb), this.edge) return Sb + 1 + Qb();
    const {
      depthLoadOp: rb,
      stencilLoadOp: fb
    } = Hb;
    Hb.depthLoadOp = "load", fb && (Hb.stencilLoadOp = "load");
    try {
      return Sb + 1 + Qb()
    } finally {
      Hb.depthLoadOp = rb, Hb.stencilLoadOp = fb
    }
  }
  trace(bb, Lb) {
    const Qb = this.terrain.sunShadowGroup(),
      Yb = bb.beginRenderPass(Lb.trace);
    this.pipeline && Qb && (Yb.setPipeline(this.pipeline), Yb.setBindGroup(0, Lb.bindGroup), Yb.setBindGroup(1, this.empty), Yb.setBindGroup(2, this.empty), Yb.setBindGroup(3, Qb), Yb.draw(3)), Yb.end()
  }
  retire() {
    const bb = this.retired;
    var Lb;
    bb && (bb.mask.destroy(), bb.normals.destroy(), null === (Lb = bb.depth) || void 0 === Lb || Lb.destroy(), this.retired = null)
  }
  targetsFor(bb) {
    var Lb, Qb;
    const Yb = (null !== (Lb = bb._config.depth) && void 0 !== Lb ? Lb : bb._config.rt)._depthTexture;
    return (null === (Qb = this.targets) || void 0 === Qb ? void 0 : Qb.source) === Yb ? this.targets : this.remake(bb, Yb)
  }
  remake(bb, Lb) {
    var Qb;
    this.retired = this.targets;
    const Yb = [Lb.width, Lb.height],
      Vb = this.device.createTexture({
        label: "sun-shadow-mask",
        size: Yb,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Hb = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: Yb,
        format: um,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Sb = null !== (Qb = bb._targetSignature._depthStencilFormat) && void 0 !== Qb ? Qb : Lb.format,
      rb = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: Yb,
        format: Sb,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      fb = bb._renderPassDescriptor.depthStencilAttachment,
      mb = Sb.includes("stencil"),
      Ab = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Hb.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: rb ? rb.createView() : fb.view,
          depthClearValue: fb.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...mb ? {
            stencilClearValue: fb.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      Fb = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== rb && void 0 !== rb ? rb : Lb).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Hb.createView()
        }]
      }),
      wb = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: Vb.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [cm(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: Lb,
      mask: Vb,
      maskView: Vb.createView(),
      normals: Hb,
      depth: rb,
      bindGroup: Fb,
      prepass: Ab,
      trace: wb
    }, this.targets
  }
}

function Wm(bb, Lb, Qb) {
  let Yb = null,
    Vb = 0;
  for (const Hb of Qb) {
    const Qb = Hb.renderable.mesh;
    Qb && !1 === Qb.visible || (Hb.pipeline !== Yb && (bb.setPipeline(Hb.pipeline), Yb = Hb.pipeline), Vb += Hb.draw(bb, Lb))
  }
  return Vb
}
const Dm = 6e4,
  Um = {
    status: "ok"
  },
  Zm = {
    status: "skipped"
  };
async function nm(bb, Lb) {
  const {
    isCancelled: Qb
  } = bb;
  if (Qb()) return {
    status: "Hb"
  };
  const {
    target: Yb
  } = Lb;
  if (!Yb) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const Vb = [],
    Hb = Promise.all(Array.from(new Set(bb.materials), (async Qb => {
      Vb.push(await async function(bb, Lb, Qb, Yb) {
        const Vb = {
          lighting: bb.lighting,
          dirLightCount: Math.min(bb.dirLightCount, 4),
          FG: bb.runtime
        };
        try {
          const Hb = Lb.material(Yb);
          return Hb && TV(Lb.programKey(Hb, !1, Vb)) ? (await Hb.ready, bb.isCancelled() ? Um : Hb.bindGroupLayout ? await async function(bb, Lb, Qb, Yb) {
            const {
              device: Vb
            } = bb;
            let Hb, Sb;
            Vb.pushErrorScope("validation");
            try {
              Hb = bb.pipelineBuild(Lb, Qb, Yb)
            } finally {
              Sb = Vb.popErrorScope().catch((() => null))
            }
            const [rb, fb] = await Promise.all([Sb, Hb.built.then((() => null), (bb => null !== bb && void 0 !== bb ? bb : new Error("pipeline failed")))]);
            if (!rb && !fb) return Um;
            const mb = await Rm(Hb.module),
              Ab = mb.length > 0 ? mb.map((bb => `${Hb.name} ${bb.lineNum}:${bb.linePos}: ${bb.message}`)).join("\n") : `${Hb.name}: ${dm(null!==fb&&void 0!==fb?fb:rb)}`;
            return {
              status: "failed",
              material: Lb.model.name,
              message: Ab
            }
          }(Lb, Hb, Lb.programKey(Hb, "none" !== Hb.texture, Vb), Qb): (console.warn(`Shader pack: skipped the compile check for "${Yb.name}", whose textures failed to load`), Zm)) : Um
        } catch (Hb) {
          return {
            status: "failed",
            material: Yb.name,
            message: dm(Hb)
          }
        }
      }(bb, Lb, Yb, Qb))
    }))),
    Sb = function(bb, Lb) {
      let Qb, Yb, Vb = !1;
      const Hb = new Promise((Hb => {
        var Sb;
        Qb = setTimeout((() => {
          Hb("timeout")
        }), null !== (Sb = Lb.timeoutMs) && void 0 !== Sb ? Sb : Dm), Yb = setInterval((() => {
          Lb.isCancelled() && Hb("Hb")
        }), 50), bb.lost.then((() => {
          Vb = !0, Hb("lost")
        }))
      }));
      return {
        signal: Hb,
        lost: () => Vb,
        dispose: () => {
          clearTimeout(Qb), clearInterval(Yb)
        }
      }
    }(Lb.device, bb);
  let rb;
  try {
    rb = await Promise.race([Hb.then((() => "done")), Sb.signal])
  } finally {
    Sb.dispose()
  }
  if ("Hb" === rb || Qb()) return {
    status: "Hb"
  };
  const fb = Vb.find((bb => "failed" === bb.status));
  return fb && "lost" !== rb && !Sb.lost() && await new Promise((bb => {
    setTimeout(bb, 0)
  })), "lost" === rb || Sb.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : fb ? {
    status: "failed",
    failure: {
      material: fb.material,
      message: fb.message
    }
  } : "timeout" === rb ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(mb=bb.timeoutMs)&&void 0!==mb?mb:Dm)/1e3} s`), {
    status: "skipped"
  }) : Vb.some((bb => "skipped" === bb.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var mb
}
async function Rm(bb) {
  if (!bb) return [];
  try {
    return (await bb.getCompilationInfo()).messages.filter((bb => "error" === bb.type))
  } catch {
    return []
  }
}

function dm(bb) {
  var Lb;
  return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.message) && void 0 !== Lb ? Lb : String(bb)
}

function bA(bb, Lb, Qb, Yb, Vb) {
  TV(Lb) ? Rm(Yb).then((Lb => {
    const [Yb] = Lb;
    AL(bb, "terrain", Qb, Vb, Yb ? `${Yb.lineNum}:${Yb.linePos} error: ${Yb.message}` : null)
  })) : AL(bb, "terrain", Qb, Vb)
}
var LA = Qb(40999),
  QA = Qb(41013),
  YA = Qb(41028),
  VA = Qb(4962);

function HA(bb, Lb, Qb, Yb, Vb) {
  const Hb = Math.hypot(Qb[0], Qb[1], Qb[2]);
  if (!(Hb > 0)) return;
  const Sb = [Qb[0] / Hb, Qb[1] / Hb, Qb[2] / Hb],
    rb = [Math.floor(Lb[0]), Math.floor(Lb[1]), Math.floor(Lb[2])],
    fb = [0, 0, 0],
    mb = [1 / 0, 1 / 0, 1 / 0],
    Ab = [1 / 0, 1 / 0, 1 / 0];
  for (let Xb = 0; Xb < 3; Xb++) Sb[Xb] > 0 ? (fb[Xb] = 1, mb[Xb] = (rb[Xb] + 1 - Lb[Xb]) / Sb[Xb], Ab[Xb] = 1 / Sb[Xb]) : Sb[Xb] < 0 && (fb[Xb] = -1, mb[Xb] = (rb[Xb] - Lb[Xb]) / Sb[Xb], Ab[Xb] = -1 / Sb[Xb]);
  const {
    aF: Fb
  } = bb;
  let wb = bb.ALb(rb[0], rb[1], rb[2]);
  for (;;) {
    const Lb = mb[0] < mb[1] ? mb[0] < mb[2] ? 0 : 2 : mb[1] < mb[2] ? 1 : 2;
    if (mb[Lb] > Yb) return;
    const Qb = fb[Lb] > 0 ? rb[Lb] + 1 : rb[Lb];
    rb[Lb] += fb[Lb], mb[Lb] += Ab[Lb];
    const Hb = bb.ALb(rb[0], rb[1], rb[2]),
      Sb = Hb !== wb && !(bb.opaque[wb] && bb.opaque[Hb]);
    if (Sb) {
      const Yb = [rb[0], rb[1], rb[2]];
      Yb[Lb] = Qb;
      const Hb = Math.floor(Yb[0] / Fb),
        Sb = Math.floor(Yb[1] / Fb),
        fb = Math.floor(Yb[2] / Fb);
      !bb.isDrawn(Hb, Sb, fb) && bb.hasParts(Hb, Sb, fb) && Vb.add(`${Hb},${Sb},${fb}`)
    }
    if (Sb && bb.occluders[Hb]) return;
    wb = Hb
  }
}

function SA(bb, Lb) {
  return bb.group - Lb.group || bb.nearest - Lb.nearest
}
class rA {
  constructor(bb, Lb) {
    this.device = bb, this.xJ = Lb, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var bb;
    const Lb = null !== (bb = this.free.pop()) && void 0 !== bb ? bb : this.next++;
    if (8 * Lb >= this.data.length) {
      const bb = new Float32Array(2 * this.data.length);
      bb.set(this.data), this.data = bb, this.words = new Uint32Array(bb.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.xJ()
    }
    return Lb
  }
  release(bb) {
    this.free.push(bb)
  }
  set(bb, Lb, Qb, Yb, Vb) {
    const Hb = 8 * bb + gV;
    this.data[Hb] = Lb, this.data[Hb + 1] = Qb, this.data[Hb + 2] = Yb, this.setVisibility(bb, Vb)
  }
  setVisibility(bb, Lb) {
    this.data[8 * bb + JV] = Lb, this.markDirty(bb, bb)
  }
  setFaces(bb, Lb, Qb) {
    const Yb = 8 * bb;
    this.words[Yb + eV] = Lb, this.words[Yb + KV] = Qb, this.markDirty(bb, bb)
  }
  markDirty(bb, Lb) {
    this.dirtyMin = Math.min(this.dirtyMin, bb), this.dirtyMax = Math.max(this.dirtyMax, Lb)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const fA = PV,
  mA = !0;
const AA = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: fA.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  FA = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class wA {
  constructor(bb) {
    this.device = bb, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(iV), this.dirLightUniforms = this.frameUniforms.subarray(kV.dirLights, kV.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, oL.e)(), this.faceGroups = !0, this.visibilityGraph = mA, this.visCull = mA, this.visCheck = !1, this.visCullMinDistance = YA.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new kA, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.FG = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Cm(bb, ((bb, Lb) => this.recordsGroup(bb, Lb))), this.slots = new rA(bb, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = zL(bb), this.frameLayout = bb.createBindGroupLayout({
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
    }), this.frameBuffer = bb.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = bb.createSampler({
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
      bind: (bb, Lb) => this.createBinding(this.opaqueRenderable, Lb, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (bb, Lb) => this.createBinding(this.transparentRenderable, Lb, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(bb, Lb) {
    this.sceneDepth = new qm(this.device, this.transparentRenderable, bb, Lb)
  }
  createFrameBindGroup() {
    let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== bb && void 0 !== bb ? bb : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== Lb && void 0 !== Lb ? Lb : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(bb, Lb) {
    const Qb = null !== Lb && void 0 !== Lb ? Lb : bb;
    let Yb = this.recordsGroups.get(Qb);
    return Yb || (Yb = this.createFrameBindGroup(bb, Lb), this.recordsGroups.set(Qb, Yb)), Yb
  }
  setChunkMesh(bb, Lb, Qb) {
    var Yb;
    let Vb = this.chunks.get(bb);
    Vb ? (this.dropPending(Vb), this.remeshOwed.delete(Vb)) : (Vb = {
      mesh: bb,
      slot: this.slots.allocate(),
      origin: [Qb[0], Qb[1], Qb[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: bb.visibility,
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
    }, this.chunks.set(bb, Vb), this.writeSlot(Vb));
    const Hb = (0, Mm.e)(Lb),
      Sb = {
        material: bb.material ? this.materialFor(bb.material) : null,
        packed: !!Lb.packedVertices,
        vertexCount: Hb,
        faceCount: Hb / 4,
        faceGroups: null !== (Yb = Lb.faceGroups) && void 0 !== Yb ? Yb : null
      };
    if (0 === Sb.faceCount) return this.geometry.release(Vb), void this.setShape(Vb, Sb);
    const rb = this.geometry.replace(Vb, Lb, Sb.faceCount, Hb, this.lighting);
    if ("tooBig" === rb) return this.setShape(Vb, Sb), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Vb.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === rb ? (Vb.pendingLosses = 0, this.setShape(Vb, Sb), this.setFaces(Vb)) : this.pending.set(Vb, {
      ...Sb,
      slot: Vb.slot,
      vertices: rb,
      lit: !1
    }), Lb.GG && this.setChunkMeshLight(bb, Lb.GG)
  }
  setChunkMeshLight(bb, Lb) {
    const Qb = this.chunks.get(bb);
    var Yb;
    Qb && this.geometry.setLight(null !== (Yb = this.pending.get(Qb)) && void 0 !== Yb ? Yb : Qb, Lb)
  }
  setShape(bb, Lb) {
    bb.material = Lb.material, bb.packed = Lb.packed, bb.vertexCount = Lb.vertexCount, bb.faceCount = Lb.faceCount;
    const {
      faceGroups: Qb
    } = Lb;
    if (bb.faceGroups = Qb, Qb) {
      const Lb = LA.q;
      bb.planePX = Qb[Lb], bb.planeNX = Qb[Lb + 1], bb.planePY = Qb[Lb + 2], bb.planeNY = Qb[Lb + 3], bb.planePZ = Qb[Lb + 4], bb.planeNZ = Qb[Lb + 5]
    }
    this.drawWhole(bb)
  }
  setFaces(bb) {
    bb.packed && this.slots.setFaces(bb.slot, bb.vertices.start + bb.faceCount, bb.faceCount)
  }
  dropPending(bb) {
    const Lb = this.pending.get(bb);
    Lb && (this.geometry.release(Lb), this.pending.delete(bb))
  }
  settlePending(bb, Lb) {
    const Qb = Lb.vertices,
      {
        page: Yb
      } = Qb;
    Yb.lost(Qb) ? (this.dropPending(bb), this.remeshOwed.add(bb)) : Yb.draws(Qb, this.lighting) ? (bb.pendingLosses = 0, this.geometry.release(bb), this.pending.delete(bb), this.setShape(bb, Lb), bb.vertices = Qb, bb.lit = Lb.lit, this.setFaces(bb)) : this.lighting && !Lb.lit && this.geometry.lightFullSky([Lb], Lb.vertexCount)
  }
  drawStats() {
    let bb = this.transparent.length;
    for (const Lb of this.opaqueBatches) bb += Lb.meshes.length;
    return {
      drawn: bb,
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
  removeChunkMesh(bb) {
    const Lb = this.chunks.get(bb);
    Lb && (this.dropPending(Lb), this.remeshOwed.delete(Lb), this.geometry.release(Lb), this.slots.release(Lb.slot), this.chunks.delete(bb))
  }
  remeshLost(bb, Lb) {
    this.geometry.release(Lb), this.remesh(bb, Lb, Lb.lostRemeshes++)
  }
  remesh(bb, Lb, Qb) {
    Lb.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** Qb);
    const Yb = bb.IF,
      [Vb, Hb, Sb] = Yb.Arb(Lb.origin[0], Lb.origin[1], Lb.origin[2]),
      rb = Yb.kT.iT(Vb, Hb, Sb);
    rb && (rb.GT = !0, rb.lT = !0, Yb.TT(rb, !1))
  }
  chooseFaceRanges(bb, Lb, Qb) {
    const Yb = this.faceRanges;
    bb.faceMask = Qb, bb.rangeCount = (0, QA.m)(Lb, Qb, Yb), bb.first0 = Yb[0], bb.count0 = Yb[1], bb.first1 = Yb[2], bb.count1 = Yb[3]
  }
  drawWhole(bb) {
    bb.faceMask = -1, bb.faceEpoch = -1, bb.rangeCount = 1, bb.first0 = 0, bb.count0 = bb.faceCount
  }
  writeSlot(bb) {
    const [Lb, Qb, Yb] = this.originOffset;
    this.slots.set(bb.slot, bb.origin[0] - Lb, bb.origin[1] - Qb, bb.origin[2] - Yb, bb.visibility)
  }
  materialFor(bb) {
    const Lb = this.materials.get(bb);
    if (Lb) return Lb;
    const Qb = jm(bb);
    if (!Qb) return this.warnOnce(`material:${bb.name}`, `Lite terrain cannot draw material "${bb.name}"; its chunks are skipped.`), null;
    const {
      model: Yb,
      atlas: Vb,
      texture: Hb,
      animated: Sb,
      uniformData: rb
    } = Qb, fb = {
      id: this.materials.size,
      model: Yb,
      texture: Hb,
      animated: Sb,
      uniformData: rb,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${bb.name}`,
        size: rb.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: Qb.liquid,
      customRenderMat: Qb.customRenderMat,
      atlasCount: 0,
      BQb: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(bb, fb), this.device.queue.writeBuffer(fb.uniformBuffer, 0, rb), fb.ready = this.createMaterialBindGroup(fb, Vb).catch((Lb => {
      console.error(`Lite terrain failed to load the textures of material "${bb.name}"`, Lb)
    })), fb
  }
  materialLayout(bb) {
    const Lb = function(bb) {
        const Lb = ["uniforms"];
        if ("atlas" === bb.texture) {
          bb.animated && Lb.push("animData"), Lb.push("sampler");
          for (let Qb = 0; Qb < bb.atlasCount; Qb++) Lb.push("textureArray")
        } else "single" === bb.texture && Lb.push("sampler", "texture");
        return Lb
      }(bb),
      Qb = Lb.join(",");
    let Yb = this.materialLayouts.get(Qb);
    if (!Yb) {
      const bb = GPUShaderStage.FRAGMENT;
      Yb = this.device.createBindGroupLayout({
        label: `terrain-material-${Qb}`,
        entries: Lb.map(((Lb, Qb) => {
          switch (Lb) {
            case "uniforms":
              return {
                binding: Qb, visibility: GPUShaderStage.VERTEX | bb, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: Qb, visibility: GPUShaderStage.VERTEX | bb, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: Qb, visibility: bb, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: Qb, visibility: bb, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: Qb, visibility: bb, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(Qb, Yb)
    }
    return Yb
  }
  async createMaterialBindGroup(bb, Lb) {
    const Qb = [{
      buffer: bb.uniformBuffer
    }];
    if (Lb) {
      const Yb = await LL(this.device, Lb.sources);
      bb.atlasCount = Yb.length, bb.BQb = Yb[0].layerWidth, bb.atlasLayers = Yb[0].layers, Lb.animDataPerTex && Qb.push({
        buffer: Ub(this.device, Float32Array.from(Lb.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), Qb.push(this.sampler);
      for (const bb of Yb) Qb.push(bb.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === bb.texture) {
      const {
        url: Lb
      } = bb.model.diffuseTexture.source, {
        pixels: Yb,
        width: Vb,
        height: Hb
      } = await bL(Lb);
      Qb.push(this.sampler), Qb.push(nb(this.device, Yb, Vb, Hb, 1, `terrain-${Lb}`).createView({
        dimension: "2d"
      }))
    }
    const Yb = this.materialLayout(this.programKey(bb, !1));
    bb.bindGroupLayout = Yb, bb.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${bb.model.name}`,
      layout: Yb,
      entries: Qb.map(((bb, Lb) => ({
        binding: Lb,
        resource: bb
      })))
    })
  }
  programKey(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const Yb = Qb ? Qb.lighting : this.lighting,
      Vb = Qb ? Qb.FG : this.FG,
      Hb = {
        texture: bb.texture,
        atlasCount: bb.atlasCount,
        BQb: bb.BQb,
        atlasLayers: bb.atlasLayers,
        animated: bb.animated,
        alphaTest: bb.model.transparencyMode === gb.t.alphaTest,
        lighting: Yb,
        dirLightCount: Qb ? Qb.dirLightCount : this.dirLightCount,
        packed: Lb
      };
    if (!Vb) return Hb;
    const Sb = this.shaderPackFields(bb, Vb),
      rb = "atlas" === bb.texture && bb.model.transparencyMode === gb.t.opaque && mV(Sb.packVariant);
    return {
      ...Hb,
      ...Sb,
      alphaTest: Hb.alphaTest || rb
    }
  }
  shaderPackFields(bb, Lb) {
    const Qb = this.packVariant(bb, Lb);
    return void 0 === Qb ? rV : {
      packVariant: Qb,
      liquid: bb.liquid
    }
  }
  packVariant(bb, Lb) {
    return bb.customRenderMat ? void 0 : function(bb, Lb) {
      const Qb = bb ? bb.defineFor(Lb ? "liquid" : "terrain") : 0;
      return 0 === Qb ? void 0 : Qb
    }(Lb, bb.liquid)
  }
  isBlended(bb) {
    return bb.model.transparencyMode === gb.t.alphaBlend
  }
  shaderModule(bb, Lb) {
    let Qb = this.modules.get(bb);
    return Qb || (Qb = this.device.createShaderModule({
      label: Lb,
      code: bb
    }), this.modules.set(bb, Qb)), Qb
  }
  pipelineFor(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!bb.bindGroupLayout) return null;
    if (!Yb) return this.pipelineOf(bb, Lb, Qb);
    const Vb = this.pipelineIdNow(bb, Lb, !0, Qb),
      Hb = this.pipelines.get(Vb);
    if (Hb) return Hb;
    const Sb = this.pipelineOf(bb, Lb, Qb);
    return Sb && void 0 === Hb && this.startPipeline(Vb, bb, {
      ...this.programKey(bb, Lb),
      resting: Yb
    }, Qb), Sb
  }
  pipelineOf(bb, Lb, Qb) {
    const Yb = this.pipelineIdNow(bb, Lb, !1, Qb),
      Vb = this.pipelines.get(Yb);
    return void 0 !== Vb ? Vb : (this.startPipeline(Yb, bb, this.programKey(bb, Lb), Qb), null)
  }
  pipelineIdNow(bb, Lb, Qb, Yb) {
    const {
      lighting: Vb,
      dirLightCount: Hb
    } = this, {
      transparencyMode: Sb,
      backFaceCulling: rb
    } = bb.model, fb = this.packVariant(bb, this.FG), mb = (Lb ? 2 : 0) + (Qb ? 1 : 0), Ab = bb.pipelineIds[mb];
    if (null !== Ab && Ab.lighting === Vb && Ab.dirLightCount === Hb && Ab.packVariant === fb && Ab.transparencyMode === Sb && Ab.cull === rb && Ab.atlasCount === bb.atlasCount && Ab.BQb === bb.BQb && Ab.atlasLayers === bb.atlasLayers && Ab.colorFormat === Yb._colorFormat && Ab.depthStencilFormat === Yb._depthStencilFormat && Ab.sampleCount === Yb._sampleCount) return Ab.id;
    const Fb = this.programKey(bb, Lb),
      wb = this.pipelineId(bb, Qb ? {
        ...Fb,
        resting: Qb
      } : Fb, Yb);
    return bb.pipelineIds[mb] = {
      id: wb,
      lighting: Vb,
      dirLightCount: Hb,
      packVariant: fb,
      transparencyMode: Sb,
      cull: rb,
      atlasCount: bb.atlasCount,
      BQb: bb.BQb,
      atlasLayers: bb.atlasLayers,
      colorFormat: Yb._colorFormat,
      depthStencilFormat: Yb._depthStencilFormat,
      sampleCount: Yb._sampleCount
    }, wb
  }
  pipelineId(bb, Lb, Qb) {
    return XA(Lb, this.isBlended(bb), bb.model.backFaceCulling, Qb)
  }
  pipelineBuild(bb, Lb, Qb) {
    var Yb;
    const Vb = this.pipelineId(bb, Lb, Qb);
    return null !== (Yb = this.builds.get(Vb)) && void 0 !== Yb ? Yb : this.startPipeline(Vb, bb, Lb, Qb)
  }
  startPipeline(bb, Lb, Qb, Yb) {
    var Vb;
    this.pipelines.set(bb, null);
    const Hb = EV(Qb),
      Sb = this.isBlended(Lb),
      rb = this.shadowMask && Yb._depthStencilFormat ? function(bb, Lb, Qb, Yb) {
        if (void 0 === bb.packVariant || bb.liquid || Lb) return "none";
        const Vb = (0, EL.e)(bb.packVariant);
        return null === Vb || void 0 === Vb || !Vb.sunShadow || !hY(Vb, Qb) || Vb.discards || bb.alphaTest && mV(bb.packVariant) ? "none" : Yb ? "edge" : "plain"
      }(Qb, Sb, !!this.sunShadow, Yb._sampleCount > 1) : "none";
    let fb;
    try {
      fb = OV(Qb, !!this.sunShadow, rb)
    } catch (kb) {
      if (!TV(Qb)) throw kb;
      return this.failedPackBuild(bb, Qb, Hb, kb)
    }
    const mb = this.shaderModule(fb, Hb),
      Ab = [];
    Qb.packed || (Ab.push(function(bb, Lb) {
      const Qb = [{
        shaderLocation: fA.position,
        offset: JQ.i.EL,
        format: "float32x3"
      }, {
        shaderLocation: fA.normal,
        offset: JQ.i.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: fA.color,
        offset: JQ.i.colorOffset,
        format: "unorm8x4"
      }];
      return bb && Qb.push({
        shaderLocation: fA.uv,
        offset: JQ.i.uvOffset,
        format: "float32x2"
      }), Lb && Qb.push({
        shaderLocation: fA.blockFlagWords,
        offset: JQ.i.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: JQ.i.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: Qb
      }
    }("none" !== Qb.texture, TV(Qb))), Qb.lighting && Ab.push(AA));
    const Fb = Lb.model.backFaceCulling,
      wb = {
        label: Hb,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Lb.bindGroupLayout, ...jr(this.device, Qb, !!this.sunShadow, "none" !== rb)]
        }),
        vertex: {
          module: mb,
          entryPoint: "mainVertex",
          buffers: Ab
        },
        fragment: aL({
          module: mb,
          entryPoint: "mainFragment"
        }, Yb, Sb ? FA : null),
        depthStencil: Yb._depthStencilFormat ? {
          format: Yb._depthStencilFormat,
          depthCompare: null !== (Vb = Yb._depthCompare) && void 0 !== Vb ? Vb : PL,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: Yb._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Fb ? "back" : "none"
        }
      },
      Xb = Qb.resting ? 0 : 1;
    this.compiling += Xb;
    const Gb = "none" === rb ? this.device.createRenderPipelineAsync(wb) : this.startMaskPipelines(mb, wb, "edge" === rb);
    Gb.then((Lb => {
      this.compiling -= Xb, this.pipelines.set(bb, Lb)
    }), (bb => {
      this.compiling -= Xb, console.error(`Lite terrain pipeline ${Hb} failed`, bb), bA(this.device, Qb, Hb, mb, bb)
    }));
    const Tb = {
      name: Hb,
      module: mb,
      built: Gb
    };
    return this.builds.set(bb, Tb), Tb
  }
  startMaskPipelines(bb, Lb, Qb) {
    const Yb = Lb.depthStencil,
      Vb = this.device.createRenderPipelineAsync(Qb ? Lb : {
        ...Lb,
        depthStencil: {
          ...Yb,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Hb = this.device.createRenderPipelineAsync({
        ...Lb,
        label: `${Lb.label}-prepass`,
        fragment: {
          module: bb,
          entryPoint: "prepassFragment",
          targets: [{
            format: um
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([Vb, Hb]).then((bb => {
      let [Lb, Qb] = bb;
      return this.prepassOf.set(Lb, Qb), this.maskPipelines++, Lb
    }))
  }
  failedPackBuild(bb, Lb, Qb, Yb) {
    console.error(`Lite terrain pipeline ${Qb} failed`, Yb), bA(this.device, Lb, Qb, null, Yb);
    const Vb = Promise.reject(Yb);
    Vb.catch((() => {}));
    const Hb = {
      name: Qb,
      module: null,
      built: Vb
    };
    return this.builds.set(bb, Hb), Hb
  }
  checkShaderPack(bb) {
    return nm(bb, {
      device: this.device,
      target: this.target,
      material: bb => this.materialFor(bb),
      programKey: (bb, Lb, Qb) => this.programKey(bb, Lb, Qb),
      pipelineBuild: (bb, Lb, Qb) => this.pipelineBuild(bb, Lb, Qb)
    })
  }
  createBinding(bb, Lb, Qb) {
    return this.target = Lb, {
      renderable: bb,
      pipeline: KL(this.device, Lb),
      draw: bb => {
        this.geometry.setDrawing(!0);
        try {
          return Qb ? this.drawTransparent(bb, Lb) : this.drawOpaque(bb, Lb)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(bb, Lb) {
    var Qb, Yb, Vb, Hb;
    const {
      gw: Sb
    } = bb;
    this.lighting = bb.jT;
    const rb = (0, Tm.x)(Lb);
    this.dirLightCount = Math.min(rb, 4), this.FG = null !== (Qb = Sb.FG) && void 0 !== Qb ? Qb : null, rb > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(bb, Lb), this.animateMaterials(Lb.animTick);
    const fb = Sb.uw,
      mb = fb[0] !== this.originOffset[0] || fb[1] !== this.originOffset[1] || fb[2] !== this.originOffset[2];
    mb && (this.originOffset[0] = fb[0], this.originOffset[1] = fb[1], this.originOffset[2] = fb[2]);
    const Ab = Lb.eye;
    this.eye[0] = Ab[0], this.eye[1] = Ab[1], this.eye[2] = Ab[2], this.writeShaderPackInputs();
    const Fb = Lb.projectionMatrix,
      wb = 0 === Fb[15];
    let Xb = 0;
    (mb || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: Gb
    } = this;
    pL(this.transparentRenderable._worldCenter, Lb, JL), this.resetBatches(wb), this.transparent.length = 0, this.unlit.length = 0;
    const Tb = Sb.IF.lF,
      kb = Tb / 2 * Math.sqrt(3);
    let ib = 0;
    const ab = !!this.FG && fV(this.FG.defineFor("liquid"));
    let lb = !1;
    const Nb = null !== (Yb = null === (Vb = Sb.LO) || void 0 === Vb ? void 0 : Vb.visibility) && void 0 !== Yb ? Yb : null,
      sb = this.visCull && wb && 0 === this.compiling && null !== Nb && Sb.IF.zAb[0] >= this.visCullMinDistance ? this.target : null,
      xb = this.visPassable,
      zb = this.visCandidates,
      Pb = this.visCandidateBatches;
    xb.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let gb = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let Jb = 0;
    const eb = (bb, Qb) => {
      if (!Qb) return this.transparent.push(bb), void(Jb += 2 * bb.faceCount);
      if (null !== bb.faceGroups && Qb.faceCull) {
        if (0 === Xb && (Xb = (0, QA.e)(Fb, Lb.renderWidth, Lb.renderHeight), Xb !== this.faceFocalPx && (this.faceFocalPx = Xb, Gb = ++this.faceEpoch)), bb.faceEpoch !== Gb) {
          bb.faceEpoch = Gb;
          const Lb = Math.sqrt(bb.distance) + kb,
            Qb = (0, QA.i)(bb.planePX, bb.planeNX, bb.planePY, bb.planeNY, bb.planePZ, bb.planeNZ, this.eye[0] - (bb.origin[0] - this.originOffset[0]), this.eye[1] - (bb.origin[1] - this.originOffset[1]), this.eye[2] - (bb.origin[2] - this.originOffset[2]), (0, QA.g)(Lb, Xb));
          Qb !== bb.faceMask && this.chooseFaceRanges(bb, bb.faceGroups, Qb)
        }
        if (0 === bb.rangeCount) return
      } else - 1 !== bb.faceMask && this.drawWhole(bb);
      Qb.meshes.push(bb), Jb += 2 * ((bb.rangeCount > 0 ? bb.count0 : 0) + (bb.rangeCount > 1 ? bb.count1 : 0))
    };
    for (const [pb, Mb] of this.pending) this.settlePending(pb, Mb);
    for (const pb of this.remeshOwed) performance.now() >= pb.lostRetryAt && (this.remeshOwed.delete(pb), this.remesh(Sb, pb, pb.pendingLosses++));
    for (const pb of this.chunks.values()) {
      mb && this.writeSlot(pb);
      const bb = pb.mesh.visibility;
      bb !== pb.visibility && (pb.visibility = bb, this.slots.setVisibility(pb.slot, bb));
      const {
        material: Qb
      } = pb;
      this.geometry.lost(pb) && performance.now() >= pb.lostRetryAt && this.remeshLost(Sb, pb);
      const Yb = !(null === Qb || void 0 === Qb || !Qb.bindGroup) && this.geometry.backed(pb),
        Vb = Yb && this.lighting && !pb.vertices.page.twin;
      if (sb && (Number.isNaN(pb.key) && (pb.ci = Math.floor(pb.origin[0] / Tb), pb.cj = Math.floor(pb.origin[1] / Tb), pb.ck = Math.floor(pb.origin[2] / Tb), pb.key = (0, VA.f)(pb.ci, pb.cj, pb.ck)), (!Yb || bb < 1 || Vb || !this.batchDraws(Qb, pb.packed, sb)) && this.visSeeThrough(pb, sb) && xb.add(pb.key)), !Yb) continue;
      Vb || (pb.lostRemeshes = 0);
      const Hb = pb.origin[0] - this.originOffset[0],
        rb = pb.origin[1] - this.originOffset[1],
        fb = pb.origin[2] - this.originOffset[2];
      if (!(0, im.b)(Lb.frustum, Hb, rb, fb, Tb)) continue;
      const Ab = Hb + Tb / 2 - this.eye[0],
        Fb = rb + Tb / 2 - this.eye[1],
        Xb = fb + Tb / 2 - this.eye[2];
      if (pb.distance = Ab * Ab + Fb * Fb + Xb * Xb, this.lighting && !pb.lit && (ib = Math.max(ib, pb.vertexCount), this.unlit.push(pb)), Vb) continue;
      const Gb = this.isBlended(Qb) ? null : this.batchFor(Qb, pb.packed, pb.vertices.page, 1 === bb, wb);
      sb ? (zb[gb] = pb, Pb[gb++] = Gb) : eb(pb, Gb)
    }
    const Kb = sb ? this.sweepVisibility(bb, Lb, Nb) : null;
    null === (Hb = (0, vr.p)(Sb)) || void 0 === Hb || Hb.update(Lb.frustum, this.originOffset, Tb, Kb);
    for (let pb = 0; pb < gb; pb++) {
      const bb = zb[pb];
      !Kb || Kb.isDrawn(bb.ci, bb.cj, bb.ck) ? eb(bb, Pb[pb]) : (this.visCulledParts++, this.visCulledTriangles += 2 * bb.faceCount)
    }
    for (const pb of this.transparent) lb ||= ab && pb.material.liquid && !pb.material.customRenderMat;
    this.submittedTriangles = Jb, Kb && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(bb, Lb, Kb)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(lb) : lb && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && ib > 0 && this.geometry.lightFullSky(this.unlit, ib);
    for (const pb of this.opaqueBatches) this.chunkSorter.sort(pb.meshes, 1) || pb.meshes.sort(GA);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(TA)
  }
  sweepVisibility(bb, Lb, Qb) {
    const {
      IF: Yb
    } = bb.gw, Vb = Yb.lF, Hb = this.visPassable, Sb = this.eye[0] + this.originOffset[0], rb = this.eye[1] + this.originOffset[1], fb = this.eye[2] + this.originOffset[2];
    if (!Qb.eyeClear(Sb, rb, fb, Lb.near, Lb.projectionMatrix, Yb)) return null;
    const [mb, Ab] = Yb.zAb, Fb = Qb.update(Sb, rb, fb, Vb, mb, Ab, Hb);
    return this.visSweeps = Qb.sweeps, Fb ? Qb : null
  }
  visSeeThrough(bb, Lb) {
    const {
      material: Qb
    } = bb;
    return (!Qb || !this.isBlended(Qb)) && (bb.mesh.visibility < 1 || !(null !== Qb && void 0 !== Qb && Qb.bindGroup) || bb.faceCount > 0 && (!this.geometry.backed(bb) || this.lighting && !bb.vertices.page.twin) || !this.batchDraws(Qb, bb.packed, Lb))
  }
  batchDraws(bb, Lb, Qb) {
    var Yb;
    const Vb = Lb ? 2 : 0;
    if (bb === this.visDrawsMaterial && function(bb, Lb) {
        return 0 !== (bb & 1 << Lb)
      }(this.visDrawsBits, Vb)) return 0 !== (this.visDrawsBits & 2 << Vb);
    let Hb = null !== (Yb = this.visBatchDraws.get(bb)) && void 0 !== Yb ? Yb : 0;
    if (!(Hb & 1 << Vb)) {
      Hb |= 1 << Vb | (!!bb.bindGroupLayout && this.canDraw(bb, Lb) && !!this.pipelines.get(this.pipelineIdNow(bb, Lb, !1, Qb)) ? 2 << Vb : 0), this.visBatchDraws.set(bb, Hb)
    }
    return this.visDrawsMaterial = bb, this.visDrawsBits = Hb, 0 !== (Hb & 2 << Vb)
  }
  runVisCheck(bb, Lb, Qb) {
    const {
      gw: Yb
    } = bb, {
      IF: Vb
    } = Yb, Hb = Vb.lF, Sb = new Set;
    for (const Xb of this.chunks.values()) Sb.add(Xb.key);
    const rb = KS.Matrix.FromArray(Lb.viewProjectionMatrix).invert(),
      [fb, mb, Ab] = this.originOffset,
      Fb = new KS.jG,
      wb = function(bb, Lb, Qb, Yb) {
        const Vb = new Set;
        for (let Hb = 0; Hb < 27; Hb++)
          for (let Sb = 0; Sb < 48; Sb++) {
            const rb = Qb((Sb + .5) / 48 * 2 - 1, (Hb + .5) / 27 * 2 - 1);
            HA(bb, Lb, [rb[0] - Lb[0], rb[1] - Lb[1], rb[2] - Lb[2]], Yb, Vb)
          }
        return Vb
      }({
        ALb: (bb, Lb, Qb) => Vb.ALb(bb, Lb, Qb),
        occluders: Qb.occluders,
        opaque: Qb.opaque,
        aF: Hb,
        isDrawn: (bb, Lb, Yb) => Qb.isDrawn(bb, Lb, Yb),
        hasParts: (bb, Lb, Qb) => Sb.has((0, VA.f)(bb, Lb, Qb))
      }, [this.eye[0] + fb, this.eye[1] + mb, this.eye[2] + Ab], ((bb, Lb) => (KS.jG.TransformCoordinatesFromFloatsToRef(bb, Lb, .5, rb, Fb), [Fb.x + fb, Fb.y + mb, Fb.z + Ab])), (Vb.zAb[0] + 1) * Hb);
    this.visViolations = wb.size;
    for (const Xb of wb) this.warnOnce(`vis:${Xb}`, `Lite terrain cave culling skipped chunk ${Xb}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const bb = this.FG;
    !bb || 0 === bb.defineFor("terrain") && 0 === bb.defineFor("liquid") || (this.shaderPackInputs ??= new Ir(this.device, bb.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(bb, this.eye, this.lighting))
  }
  bindShaderPackInputs(bb, Lb, Qb) {
    var Yb, Vb, Hb, Sb;
    let rb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const fb = this.packVariant(Lb, Qb);
    if (void 0 === fb) return;
    this.shaderPackInputs || (this.shaderPackInputs = new Ir(this.device, Qb.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(Qb, this.eye, this.lighting));
    const mb = fV(fb) ? null !== (Yb = null === (Vb = this.sceneDepth) || void 0 === Vb ? void 0 : Vb.view) && void 0 !== Yb ? Yb : this.standIn() : null,
      Ab = rb ? null !== (Hb = null === (Sb = this.shadowMask) || void 0 === Sb ? void 0 : Sb.view) && void 0 !== Hb ? Hb : this.standIn() : null;
    this.shaderPackInputs.bind(bb, mb, Kr(fb, !!this.sunShadow), Ab, pr(fb), Mr(fb), or(fb))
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
    var bb, Lb;
    return null !== (bb = null === (Lb = this.shaderPackInputs) || void 0 === Lb ? void 0 : Lb.bindGroupFor(null, !0)) && void 0 !== bb ? bb : null
  }
  resetBatches(bb) {
    const Lb = this.opaqueBatches;
    let Qb = 0;
    for (const Yb of Lb) Yb.meshes.length > 0 && (Yb.meshes.length = 0, Yb.faceCull = this.batchFaceCull(Yb.material, bb), Lb[Qb++] = Yb);
    Lb.length = Qb
  }
  orderBatches() {
    const bb = this.opaqueBatches;
    for (let Lb = 0; Lb < bb.length; Lb++) {
      const Qb = bb[Lb];
      Qb.group = Lb;
      for (let Yb = 0; Yb < Lb; Yb++) {
        const Lb = bb[Yb];
        if (Lb.material === Qb.material && Lb.packed === Qb.packed) {
          Qb.group = Lb.group;
          break
        }
      }
      Qb.nearest = Qb.meshes.length > 0 ? Qb.meshes[0].distance : 1 / 0
    }
    bb.sort(SA)
  }
  batchFor(bb, Lb, Qb, Yb, Vb) {
    for (const Sb of this.opaqueBatches)
      if (Sb.material === bb && Sb.packed === Lb && Sb.page === Qb && Sb.resting === Yb) return Sb;
    const Hb = {
      material: bb,
      packed: Lb,
      page: Qb,
      resting: Yb,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(bb, Vb)
    };
    return this.opaqueBatches.push(Hb), Hb
  }
  batchFaceCull(bb, Lb) {
    return !(!Lb || !(0, LA.x)(bb.model)) && (!this.FG || ! function(bb) {
      var Lb;
      return !(null === (Lb = (0, EL.e)(bb)) || void 0 === Lb || !Lb.movesVertices)
    }(this.packVariant(bb, this.FG)))
  }
  writeFrameUniforms(bb, Lb) {
    const Qb = this.frameUniforms,
      Yb = kV;
    if ((0, Tm.A)(bb, Qb), Qb[Yb.fogInfos] = Lb.fogEnabled ? Lb.fogMode : 0, Qb[Yb.fogInfos + 1] = Lb.fogStart, Qb[Yb.fogInfos + 2] = Lb.fogEnd, Qb[Yb.fogInfos + 3] = Lb.fogDensity, Qb.set(Lb.fogColour, Yb.fogColour), Qb[Yb.outputHeight] = Lb.renderHeight, Qb.set(Lb.ambientColour, Yb.sceneAmbient), (0, Tm.s)(Lb, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const Lb = (0, Mm.f)(bb.bT, bb.JG, bb.eG);
      for (let bb = 0; bb < 4; bb++) Qb[Yb.aoLevels + bb] = Lb[bb] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, Qb)
  }
  animateMaterials(bb) {
    const Lb = aV.anim;
    for (const Qb of this.materials.values()) Qb.animated && (Qb.uniformData[Lb] = bb, this.device.queue.writeBuffer(Qb.uniformBuffer, 4 * Lb, Qb.uniformData, Lb, 1))
  }
  canDraw(bb, Lb) {
    return !("atlas" === bb.texture && !Lb) || (this.warnOnce(`stride:${bb.id}`, `Lite terrain: material "${bb.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(bb, Lb) {
    let Qb = 0;
    bb.setBindGroup(1, this.frameBindGroup);
    for (const Yb of this.opaqueBatches) {
      if (!Yb.meshes.length || !this.canDraw(Yb.material, Yb.packed)) continue;
      const Vb = this.pipelineFor(Yb.material, Yb.packed, Lb, Yb.resting);
      Vb && (bb.setPipeline(Vb), bb.setBindGroup(2, Yb.material.bindGroup), this.FG && this.bindShaderPackInputs(bb, Yb.material, this.FG, this.prepassOf.has(Vb)), Qb += this.drawBatch(bb, Yb))
    }
    return Qb
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(bb, Lb, Qb) {
    const Yb = this.target,
      Vb = this.FG;
    if (!Yb || !Vb || 0 === this.maskPipelines) return 0;
    let Hb = 0,
      Sb = null;
    this.geometry.setDrawing(!0);
    try {
      for (const rb of this.opaqueBatches) {
        if (!rb.meshes.length || !this.canDraw(rb.material, rb.packed)) continue;
        const fb = this.pipelineFor(rb.material, rb.packed, Yb, rb.resting),
          mb = fb && this.prepassOf.get(fb);
        mb && (Sb || (Sb = bb.beginRenderPass(Lb), Sb.setBindGroup(0, Qb), Sb.setBindGroup(1, this.frameBindGroup)), Sb.setPipeline(mb), Sb.setBindGroup(2, rb.material.bindGroup), this.bindShaderPackInputs(Sb, rb.material, Vb, !0), Hb += this.drawBatch(Sb, rb))
      }
    } finally {
      var rb;
      null === (rb = Sb) || void 0 === rb || rb.end(), this.geometry.setDrawing(!1)
    }
    return Hb
  }
  drawBatch(bb, Lb) {
    let Qb = 0;
    for (const Yb of Lb.meshes) {
      const {
        rangeCount: Lb
      } = Yb;
      Lb > 0 && (Qb += this.geometry.draw(bb, Yb, this.lighting, Yb.first0, Yb.count0), Lb > 1 && (Qb += this.geometry.draw(bb, Yb, this.lighting, Yb.first1, Yb.count1)))
    }
    return Qb
  }
  drawTransparent(bb, Lb) {
    let Qb = 0,
      Yb = null,
      Vb = null;
    bb.setBindGroup(1, this.frameBindGroup);
    for (const Hb of this.transparent) {
      const Sb = Hb.material;
      if (!this.canDraw(Sb, Hb.packed)) continue;
      const rb = this.pipelineFor(Sb, Hb.packed, Lb);
      rb && (rb !== Yb && (bb.setPipeline(rb), Yb = rb, this.FG && this.bindShaderPackInputs(bb, Sb, this.FG)), Sb !== Vb && (bb.setBindGroup(2, Sb.bindGroup), Vb = Sb), Qb += this.geometry.draw(bb, Hb, this.lighting))
    }
    return Qb
  }
}

function XA(bb, Lb, Qb, Yb) {
  return `${EV(bb)}|${bb.atlasLayers}|${bb.BQb}|${Lb}|${Qb}|${Yb._colorFormat}|${Yb._depthStencilFormat}|${Yb._sampleCount}`
}

function GA(bb, Lb) {
  return bb.distance - Lb.distance
}

function TA(bb, Lb) {
  return Lb.distance - bb.distance
}
class kA {
  constructor() {
    this.left = []
  }
  sort(bb, Lb) {
    for (let Qb = 0; Qb < bb.length; Qb++) {
      const Lb = bb[Qb].distance;
      if (Lb - Lb !== 0) return !1
    }
    return this.sortRange(bb, 0, bb.length, Lb), !0
  }
  sortRange(bb, Lb, Qb, Yb) {
    if (Qb - Lb <= 16) {
      for (let Vb = Lb + 1; Vb < Qb; Vb++) {
        const Qb = bb[Vb],
          Hb = Yb * Qb.distance;
        let Sb = Vb - 1;
        for (; Sb >= Lb && Yb * bb[Sb].distance > Hb; Sb--) bb[Sb + 1] = bb[Sb];
        bb[Sb + 1] = Qb
      }
      return
    }
    const Vb = Lb + Qb >>> 1;
    if (this.sortRange(bb, Lb, Vb, Yb), this.sortRange(bb, Vb, Qb, Yb), Yb * bb[Vb - 1].distance <= Yb * bb[Vb].distance) return;
    const {
      left: Hb
    } = this, Sb = Vb - Lb;
    for (let Ab = 0; Ab < Sb; Ab++) Hb[Ab] = bb[Lb + Ab];
    let rb = 0,
      fb = Vb,
      mb = Lb;
    for (; rb < Sb && fb < Qb;) bb[mb++] = Yb * bb[fb].distance < Yb * Hb[rb].distance ? bb[fb++] : Hb[rb++];
    for (; rb < Sb;) bb[mb++] = Hb[rb++]
  }
}
const iA = Math.ceil(102);

function aA(bb, Lb, Qb, Yb) {
  let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lb;
  const Hb = Math.min(Lb, Qb),
    Sb = new Uint32Array(bY(Yb));
  for (let rb = 0; rb < Yb; rb++) {
    const Lb = Math.floor(rb * Hb / Yb),
      Qb = Math.max(Lb + 1, Math.floor((rb + 1) * Hb / Yb));
    for (let fb = 0; fb < Yb; fb++) {
      const mb = Math.floor(fb * Hb / Yb),
        Ab = Math.max(mb + 1, Math.floor((fb + 1) * Hb / Yb));
      let Fb = 0;
      for (let Yb = Lb; Yb < Qb; Yb++)
        for (let Lb = mb; Lb < Ab; Lb++) bb[Yb * Vb + Lb] >= iA && Fb++;
      if (2 * Fb >= (Qb - Lb) * (Ab - mb)) {
        const bb = fb + Yb * rb;
        Sb[bb >>> 5] |= 1 << (31 & bb)
      }
    }
  }
  return Sb
}

function lA(bb) {
  return Math.max(1, Math.min(16, bb))
}
class NA {
  constructor(bb, Lb) {
    let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = bb, this.loadTexture = Lb, this.warn = Qb, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(bb, Lb) {
    return (bb.jbb !== this.builtVersion || this.blockCaster.length !== Lb) && (this.build(bb, Lb), !0)
  }
  build(bb, Lb) {
    this.builtVersion = bb.jbb;
    const Qb = new Uint16Array(Lb),
      Yb = new Map;
    for (let Vb = 1; Vb < Lb; Vb++) {
      const Lb = this.classify(bb, Vb, Yb);
      if (null === Lb || Lb === ZQ) {
        Qb[Vb] = null === Lb ? 0 : ZQ;
        continue
      }
      let Hb = this.byKey.get(Lb.key);
      void 0 === Hb && (Hb = this.allocate(Lb), this.byKey.set(Lb.key, Hb)), Qb[Vb] = Hb
    }
    this.blockCaster = Qb, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(bb, Lb) {
    const Qb = bb.RQb[Lb];
    if ("function" !== typeof Qb) return Qb;
    try {
      return Qb()
    } catch (Yb) {
      return this.warnOnce(`Sun shadows: no caster option for block ${Lb}: ${Yb instanceof Error?Yb.message:String(Yb)}`), null
    }
  }
  classify(bb, Lb, Qb) {
    const Yb = this.option(bb, Lb);
    if ("none" === Yb) return null;
    if (Yb && Yb.planes.length > 0) {
      const bb = Yb.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(bb)}`,
        planes: bb
      }
    }
    if (bb.PX[Lb]) return null;
    const Vb = bb.gX[Lb] ? bb.Ebb(Lb) : null;
    if (Vb && Vb.length >= 6) {
      const bb = function(bb) {
        const Lb = new Uint32Array(16);
        for (let Qb = 0; Qb + 6 <= bb.length; Qb += 6) {
          const Yb = [0, 1, 2].map((Lb => Math.max(0, Math.ceil(8 * bb[Qb + Lb] - .5)))),
            Vb = [0, 1, 2].map((Lb => Math.min(7, Math.floor(8 * bb[Qb + Lb + 3] - .5))));
          for (let bb = Yb[2]; bb <= Vb[2]; bb++)
            for (let Qb = Yb[1]; Qb <= Vb[1]; Qb++)
              for (let Hb = Yb[0]; Hb <= Vb[0]; Hb++) {
                const Yb = Hb + 8 * (Qb + 8 * bb);
                Lb[Yb >>> 5] |= 1 << (31 & Yb)
              }
        }
        return Lb
      }(Vb);
      return function(bb) {
        return bb.every((bb => 4294967295 === bb))
      }(bb) ? ZQ : bb.every((bb => 0 === bb)) ? null : {
        kind: "shape",
        key: `shape:${bb.join(",")}`,
        mask: bb
      }
    }
    if (bb.Iq[Lb] || !bb.LT[Lb]) return null;
    const Hb = [0, 1, 2, 3, 4, 5].map((Yb => {
      const Vb = bb.QT[6 * Lb + Yb];
      let Hb = Qb.get(Vb);
      return void 0 === Hb && (Hb = function(bb) {
        if (!bb || bb.wT) return null;
        const {
          OQb: Lb,
          BQb: Qb,
          EQb: Yb
        } = bb;
        if (!Lb || !Qb || !(Qb > 0) || void 0 === Yb || !(Yb >= 0)) return null;
        const Vb = Lb[0],
          Hb = Qb * Qb * 4;
        if (!Vb || Vb.byteLength < Hb) return null;
        const Sb = Math.floor(Vb.byteLength / Hb),
          rb = Lb[Math.floor(Yb / Sb)];
        if (!rb) return null;
        const fb = new Uint8Array(rb.buffer, rb.byteOffset, rb.byteLength),
          mb = Yb % Sb * Hb;
        if (mb + Hb > fb.length) return null;
        const Ab = new Uint8Array(Qb * Qb);
        let Fb = !1;
        for (let wb = 0; wb < Ab.length; wb++) Ab[wb] = fb[mb + 4 * wb + 3], Fb ||= Ab[wb] < iA;
        return Fb ? {
          alpha: Ab,
          width: Qb
        } : null
      }(bb.FT(Vb)), Qb.set(Vb, Hb)), Hb
    }));
    if (Hb.every((bb => null === bb))) return ZQ;
    const Sb = lA(Math.max(...Hb.map((bb => {
        var Lb;
        return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.width) && void 0 !== Lb ? Lb : 1
      })))),
      rb = new Uint32Array(bY(Sb)).fill(4294967295),
      fb = Hb.map((bb => null === bb ? rb : aA(bb.alpha, bb.width, bb.width, Sb)));
    return {
      kind: "cutout",
      key: `cutout:${Sb}:${fb.map((bb=>bb.join(","))).join("|")}`,
      size: Sb,
      faces: fb
    }
  }
  allocate(bb) {
    if (this.nextCaster >= LY) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const Lb = this.nextCaster++;
    if (this.writeCaster(Lb, nQ, 0, 0, 0), "shape" === bb.kind) {
      const Qb = this.allocateMask(bb.mask.length);
      Qb >= 0 && (this.sink(Qb, bb.mask), this.writeCaster(Lb, vQ, Qb, 0, 8))
    } else if ("cutout" === bb.kind) {
      const Qb = bY(bb.size),
        Yb = this.allocateMask(6 * Qb);
      if (Yb >= 0) {
        const Vb = new Uint32Array(6 * Qb);
        bb.faces.forEach(((bb, Lb) => {
          Vb.set(bb, Lb * Qb)
        })), this.sink(Yb, Vb), this.writeCaster(Lb, dQ, Yb, 0, bb.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(Lb, bb.planes).finally((() => {
      this.planesLoading--
    })));
    return Lb
  }
  async loadPlanes(bb, Lb) {
    const Qb = await Promise.all(Lb.map((bb => this.texture(bb.texture))));
    if (Qb.some((bb => null === bb))) return;
    const Yb = Qb,
      Vb = lA(Math.max(...Yb.map((bb => Math.min(bb.width, bb.height))))),
      Hb = bY(Vb),
      Sb = this.allocateMask(Lb.length * (4 + Hb));
    if (Sb < 0) return;
    const rb = new Uint32Array(Lb.length * (4 + Hb)),
      fb = 4 * Lb.length;
    Lb.forEach(((bb, Lb) => {
      const Qb = Sb + fb + Lb * Hb;
      rb.set(function(bb, Lb) {
        const [Qb, Yb] = bb.tangent, Vb = Math.hypot(Qb, Yb) || 1, Hb = Qb / Vb, Sb = Yb / Vb, rb = bb.centre[0] * Sb - bb.centre[1] * Hb, fb = new Uint32Array(4);
        return new Float32Array(fb.buffer, 0, 3).set([Hb, Sb, rb]), fb[3] = Lb, fb
      }(bb, Qb), 4 * Lb), rb.set(aA(Yb[Lb].alpha, Yb[Lb].width, Yb[Lb].height, Vb), fb + Lb * Hb)
    })), this.sink(Sb, rb), this.writeCaster(bb, RQ, Sb, Lb.length, Vb)
  }
  texture(bb) {
    let Lb = this.textures.get(bb);
    return Lb || (Lb = this.loadTexture(bb).catch((Lb => (this.warn(`Sun shadows: no mask for ${bb}: ${Lb instanceof Error?Lb.message:String(Lb)}`), null))), this.textures.set(bb, Lb)), Lb
  }
  allocateMask(bb) {
    if (this.nextMaskWord + bb > QY) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const Lb = 32768 + this.nextMaskWord;
    return this.nextMaskWord += bb, Lb
  }
  writeCaster(bb, Lb, Qb, Yb, Vb) {
    this.sink(0 + 4 * bb, Uint32Array.of(Lb, Qb, Yb, Vb))
  }
  warnOnce(bb) {
    this.warned.has(bb) || (this.warned.add(bb), this.warn(bb))
  }
}
var sA = Qb(4934);

function xA(bb) {
  return !bb.GT && !bb.bq && !bb.yG
}

function zA() {
  return {
    bricks: new Uint32Array(CQ),
    cells: new Uint16Array(32768),
    special: new Uint8Array(hQ)
  }
}
class PA {
  constructor(bb, Lb, Qb) {
    let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = bb, this.writeVoxels = Lb, this.writePool = Qb, this.warn = Yb, this.eyeChunk = null, this.slotChunk = new Array(oQ).fill(null), this.slotVersion = new Float64Array(oQ).fill(-1), this.slotPool = new Array(oQ).fill(null), this.starved = new Uint8Array(oQ), this.queue = [], this.queued = new Uint8Array(oQ), this.queueSorted = !0, this.freePool = new Uint32Array(YY), this.freeCount = YY, this.casterTable = null, this.warnedPool = !1, this.scratch = zA(), this.victimScratch = zA(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * oQ), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let Vb = 0; Vb < YY; Vb++) this.freePool[Vb] = 65535 - Vb
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return YY - this.freeCount
  }
  chunkAdded(bb) {
    if (null === this.eyeChunk || !this.inRadius(bb.i, bb.j, bb.k)) return;
    const Lb = WQ(bb.i, bb.j, bb.k);
    this.slotChunk[Lb] = bb, this.slotVersion[Lb] = -1, this.enqueue(Lb)
  }
  update(bb, Lb, Qb) {
    const Yb = this.casters.blockCaster;
    if (Yb !== this.casterTable) {
      this.casterTable = Yb;
      for (let bb = 0; bb < oQ; bb++) this.slotVersion[bb] = -1, this.slotChunk[bb] && this.enqueue(bb)
    }
    const Vb = Math.floor(bb[0] / 32),
      Hb = Math.floor(bb[1] / 32),
      Sb = Math.floor(bb[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== Vb || this.eyeChunk[1] !== Hb || this.eyeChunk[2] !== Sb) && (this.eyeChunk = [Vb, Hb, Sb], this.follow(Lb), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let rb = 0; rb < oQ; rb++) {
      const bb = this.slotChunk[rb];
      bb && (bb.nC || bb.UG !== this.slotVersion[rb]) && this.enqueue(rb)
    }
    this.drain(Qb), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(bb, Lb) {
    this.records.set(Lb, 4 * bb), this.windowTopStale = !0, this.writeVoxels(4 * bb, Lb)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const bb = this.records;
    let Lb = -1 / 0;
    for (let Yb = 0; Yb < bb.length; Yb += 4) {
      const Qb = 255 & bb[Yb + 3];
      Qb !== EQ && Qb !== OQ || !this.inRadius(bb[Yb], bb[Yb + 1], bb[Yb + 2]) || (Lb = Math.max(Lb, bb[Yb + 1] * KQ + (bb[Yb + 3] >>> 8)))
    }
    const Qb = Lb === -1 / 0 ? 1 : Lb + uQ;
    Qb !== this.windowTop[0] && (this.windowTop[0] = Qb, this.writeVoxels(qQ, this.windowTop))
  }
  follow(bb) {
    const Lb = this.eyeChunk,
      [Qb, Yb, Vb] = pQ;
    for (let Sb = -Vb; Sb <= Vb; Sb++)
      for (let Vb = -Yb; Vb <= Yb; Vb++)
        for (let Yb = -Qb; Yb <= Qb; Yb++) {
          var Hb;
          const Qb = Lb[0] + Yb,
            rb = Lb[1] + Vb,
            fb = Lb[2] + Sb,
            mb = WQ(Qb, rb, fb),
            Ab = this.slotChunk[mb];
          if (Ab && !Ab.nC && Ab.i === Qb && Ab.j === rb && Ab.k === fb) continue;
          const Fb = null !== (Hb = bb(Qb, rb, fb)) && void 0 !== Hb ? Hb : null;
          Ab && (Ab.i !== Qb || Ab.j !== rb || Ab.k !== fb) && this.slotPool[mb] && (this.release(mb), this.record.fill(0), this.writeRecord(mb, this.record)), this.slotChunk[mb] = Fb, this.slotVersion[mb] = -1, (Fb || Ab) && this.enqueue(mb)
        }
  }
  requeueStarved() {
    for (let bb = 0; bb < oQ; bb++) this.starved[bb] && this.slotChunk[bb] && this.enqueue(bb)
  }
  enqueue(bb) {
    this.queued[bb] || (this.queued[bb] = 1, this.queue.push(bb), this.queueSorted = !1)
  }
  drain(bb) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const bb = new Map;
      for (const Lb of this.queue) bb.set(Lb, this.slotDistance(Lb));
      this.queue.sort(((Lb, Qb) => bb.get(Qb) - bb.get(Lb))), this.queueSorted = !0
    }
    const Lb = performance.now();
    let Qb = 0;
    const Yb = [];
    for (; this.queue.length > 0 && (0 === Qb || performance.now() - Lb < bb);) {
      const bb = this.queue.pop(),
        Lb = this.slotChunk[bb];
      !Lb || Lb.nC || xA(Lb) ? (this.queued[bb] = 0, this.encodeSlot(bb), Qb++) : Yb.push(bb)
    }
    for (let Vb = Yb.length - 1; Vb >= 0; Vb--) this.queue.push(Yb[Vb])
  }
  slotDistance(bb) {
    const Lb = this.slotChunk[bb],
      Qb = this.eyeChunk;
    return Lb ? Math.max(Math.abs(Lb.i - Qb[0]), Math.abs(Lb.j - Qb[1]), Math.abs(Lb.k - Qb[2])) : 0
  }
  inRadius(bb, Lb, Qb) {
    const Yb = this.eyeChunk,
      [Vb, Hb, Sb] = pQ;
    return Math.abs(bb - Yb[0]) <= Vb && Math.abs(Lb - Yb[1]) <= Hb && Math.abs(Qb - Yb[2]) <= Sb
  }
  release(bb) {
    const Lb = this.slotPool[bb];
    if (Lb) {
      for (let bb = Lb.length - 1; bb >= 0; bb--) this.freePool[this.freeCount++] = Lb[bb];
      this.slotPool[bb] = null
    }
  }
  encodeSlot(bb) {
    var Lb, Qb, Yb, Vb, Hb;
    let Sb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      rb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const fb = null !== (Lb = null === (Qb = this.slotPool[bb]) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0;
    this.release(bb), this.starved[bb] = 0;
    const mb = this.slotChunk[bb],
      Ab = this.record;
    if (!mb || mb.nC || !mb.Uw) return this.slotChunk[bb] = null, this.slotVersion[bb] = -1, Ab.fill(0), this.writeRecord(bb, Ab), void(fb > 0 && this.requeueStarved());
    this.slotVersion[bb] = mb.UG;
    const Fb = this.encodeBricks(mb, bb, Sb, rb);
    Ab[0] = mb.i, Ab[1] = mb.j, Ab[2] = mb.k, Ab[3] = Fb, this.writeRecord(bb, Ab), null === (Yb = this.encoded) || void 0 === Yb || Yb.call(this, mb), rb && (null !== (Vb = null === (Hb = this.slotPool[bb]) || void 0 === Hb ? void 0 : Hb.length) && void 0 !== Vb ? Vb : 0) < fb && this.requeueStarved()
  }
  encodeBricks(bb, Lb, Qb, Yb) {
    if (bb.kG) return IQ;
    const Vb = this.casters.blockCaster,
      {
        data: Hb,
        stride: Sb,
        offset: rb
      } = bb.Uw,
      [fb, mb, Ab] = Sb,
      Fb = KQ,
      {
        bricks: wb,
        cells: Xb,
        special: Gb
      } = Qb;
    wb.fill(0), Gb.fill(0);
    let Tb = 0,
      kb = 0,
      ib = 0;
    for (let ab = 0; ab < Fb; ab++) {
      const Lb = ab >> 2,
        Qb = 3 & ab,
        Yb = bb.uX[ab],
        Sb = Yb === sA.g ? -1 : Yb < Vb.length ? Vb[Yb] : 0;
      if (0 !== Sb)
        for (let bb = 0; bb < Fb; bb++) {
          const Yb = bb >> 2,
            lb = 3 & bb;
          let Nb = rb + bb * fb + ab * mb;
          for (let bb = 0; bb < Fb; bb++, Nb += Ab) {
            let rb = Sb;
            if (rb < 0) {
              const bb = Hb[Nb];
              if (rb = bb < Vb.length ? Vb[bb] : 0, 0 === rb) continue
            }
            const fb = DQ(Yb, Lb, bb >> 2),
              mb = UQ(lb, Qb, 3 & bb);
            wb[3 * fb + (mb >>> 5)] |= 1 << (31 & mb), Xb[fb * BQ + mb] = rb, Tb++, ib = ab, rb === ZQ ? kb++ : Gb[fb] = 1
          }
        }
    }
    return 0 === Tb ? IQ : 32768 === kb ? EQ | ib << 8 : (this.writePoolEntries(Lb, Qb, Yb), this.writeVoxels(tQ + Lb * CQ, wb), OQ | ib << 8)
  }
  writePoolEntries(bb, Lb, Qb) {
    const {
      bricks: Yb,
      cells: Vb,
      special: Hb
    } = Lb, Sb = this.entry;
    let rb = 0;
    for (let Ab = 0; Ab < hQ; Ab++) rb += Hb[Ab];
    if (0 === rb) return;
    Qb && this.freeCount < rb && this.evictBeyond(bb, rb);
    const fb = new Uint32Array(Qb ? Math.min(rb, this.freeCount) : 0);
    let mb = 0;
    for (let Ab = 0; Ab < hQ; Ab++) {
      if (!Hb[Ab]) continue;
      const Qb = 3 * Ab;
      if (mb === fb.length) {
        this.dropSpecials(Lb, Ab), this.starved[bb] = 1;
        continue
      }
      const rb = this.freePool[--this.freeCount];
      fb[mb++] = rb;
      for (let bb = 0; bb < BQ; bb++) {
        const Lb = Yb[Qb + (bb >>> 5)] >>> (31 & bb) & 1 ? Vb[Ab * BQ + bb] : 0;
        1 & bb ? Sb[bb >> 1] |= Lb << 16 : Sb[bb >> 1] = Lb
      }
      Yb[Qb + 2] = rb + 1, this.writePool(VY + 32 * rb, Sb)
    }
    fb.length > 0 && (this.slotPool[bb] = fb)
  }
  evictBeyond(bb, Lb) {
    const Qb = this.slotDistance(bb),
      Yb = [];
    for (let Vb = 0; Vb < oQ; Vb++) Vb !== bb && this.slotPool[Vb] && this.slotDistance(Vb) > Qb && Yb.push(Vb);
    Yb.sort(((bb, Lb) => this.slotDistance(Lb) - this.slotDistance(bb)));
    for (const Vb of Yb) {
      if (this.freeCount >= Lb) return;
      const bb = this.slotChunk[Vb];
      bb && !bb.nC && bb.Uw && (bb.UG === this.slotVersion[Vb] || xA(bb)) && this.encodeSlot(Vb, this.victimScratch, !1)
    }
  }
  dropSpecials(bb, Lb) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const Qb = 3 * Lb;
    for (let Yb = 0; Yb < BQ; Yb++) bb.cells[Lb * BQ + Yb] !== ZQ && (bb.bricks[Qb + (Yb >>> 5)] &= ~(1 << (31 & Yb)))
  }
}
class gA {
  constructor(bb) {
    this.device = bb, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new TY, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.IF = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = bb.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = bb.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(bb, Lb, Qb) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: Yb
    } = this;
    Yb.NF(bb, Lb), Qb.forEachSunShadowCaster((bb => {
      this.add(bb)
    })), Yb.finish();
    const Vb = 0 === Yb.parts;
    if (Vb && this.uploadedEmpty) return;
    this.uploadedEmpty = Vb;
    const {
      queue: Hb
    } = this.device, {
      words: Sb
    } = Yb;
    Hb.writeBuffer(this.frameBuffer, 0, Sb, 0, 16385), Yb.refs > 0 && Hb.writeBuffer(this.frameBuffer, 65540, Sb, fY, Yb.refs), Vb || Hb.writeBuffer(this.frameBuffer, 327684, Sb, mY, Yb.parts * rY)
  }
  add(bb) {
    const Lb = this.gridFor(bb);
    if (!Lb) return;
    const {
      frame: Qb
    } = this, {
      IF: Yb,
      worldAt: Vb,
      instances: Hb,
      instanceCount: Sb,
      thin: rb
    } = bb;
    if (Hb)
      for (let fb = 0; fb < Sb; fb++) rb ? (iY(Hb, 16 * fb, Yb, Vb, this.IF), Qb.add(Lb, this.IF)) : Qb.add(Lb, Hb, 16 * fb);
    else Qb.add(Lb, Yb, Vb)
  }
  gridFor(bb) {
    let {
      geometry: Lb,
      indexed: Qb,
      first: Yb,
      count: Vb,
      skip: Hb
    } = bb, Sb = this.grids.get(Lb);
    Sb || (Sb = new Map, this.grids.set(Lb, Sb));
    const rb = `${Qb?Yb:-1-Yb}:${Vb}:${null!==Hb&&void 0!==Hb?Hb:""}`;
    let fb = Sb.get(rb);
    if (void 0 !== fb || this.gridsFull) return fb;
    const mb = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = mb + 2;
    else if (mb > this.bakeDeadline) return;
    return fb = this.bake(Lb, Qb, Yb, Vb, Hb), void 0 !== fb && Sb.set(rb, fb), fb
  }
  bake(bb, Lb, Qb, Yb, Vb) {
    const Hb = bb.vertexAttributes.find((bb => "position" === bb.kind)),
      Sb = Hb ? function(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Hb = bb => Lb ? Lb[Qb + bb] : Qb + bb,
          Sb = bb => null !== Vb && [0, 1, 2].some((Lb => {
            const Qb = Hb(bb + Lb);
            return Qb >= Vb[0] && Qb < Vb[1]
          })),
          rb = [1 / 0, 1 / 0, 1 / 0],
          fb = [-1 / 0, -1 / 0, -1 / 0];
        for (let ab = 0; ab + 2 < Yb; ab += 3)
          if (!Sb(ab))
            for (let Lb = 0; Lb < 3; Lb++) {
              const Qb = Hb(ab + Lb);
              for (let Lb = 0; Lb < 3; Lb++) rb[Lb] = Math.min(rb[Lb], bb[3 * Qb + Lb]), fb[Lb] = Math.max(fb[Lb], bb[3 * Qb + Lb])
            }
        const mb = Math.max(fb[0] - rb[0], fb[1] - rb[1], fb[2] - rb[2]);
        if (!(mb > 0)) return null;
        const Ab = mb / 64,
          Fb = [0, 0, 0],
          wb = [0, 0, 0],
          Xb = [0, 0, 0];
        for (let ab = 0; ab < 3; ab++) Fb[ab] = Math.min(65, Math.ceil((fb[ab] - rb[ab]) / Ab) + 1), wb[ab] = rb[ab] - Ab / 2, Xb[ab] = wb[ab] + Fb[ab] * Ab;
        const Gb = new Uint32Array(Math.ceil(Fb[0] * Fb[1] * Fb[2] / 32)),
          Tb = new Float64Array(9),
          kb = [0, 0, 0],
          ib = [0, 0, 0];
        for (let ab = 0; ab + 2 < Yb; ab += 3)
          if (!Sb(ab)) {
            for (let Lb = 0; Lb < 3; Lb++) {
              const Qb = Hb(ab + Lb);
              for (let Yb = 0; Yb < 3; Yb++) Tb[3 * Lb + Yb] = bb[3 * Qb + Yb]
            }
            for (let bb = 0; bb < 3; bb++) {
              const Lb = Math.min(Tb[bb], Tb[3 + bb], Tb[6 + bb]),
                Qb = Math.max(Tb[bb], Tb[3 + bb], Tb[6 + bb]);
              kb[bb] = Math.max(0, Math.floor((Lb - wb[bb]) / Ab - 1e-6)), ib[bb] = Math.min(Fb[bb] - 1, Math.floor((Qb - wb[bb]) / Ab + 1e-6))
            }
            for (let bb = kb[2]; bb <= ib[2]; bb++)
              for (let Lb = kb[1]; Lb <= ib[1]; Lb++)
                for (let Qb = kb[0]; Qb <= ib[0]; Qb++)
                  if (aY(Tb, wb[0] + (Qb + .5) * Ab, wb[1] + (Lb + .5) * Ab, wb[2] + (bb + .5) * Ab, Ab / 2)) {
                    const Yb = Qb + Fb[0] * (Lb + Fb[1] * bb);
                    Gb[Yb >>> 5] |= 1 << (31 & Yb)
                  }
          } return {
          words: Gb,
          lo: wb,
          hi: Xb,
          cell: Ab,
          dims: Fb
        }
      }((0, nS.f)(Hb, bb.vertexCount), Lb ? bb.indexData : null, Qb, Yb, Vb) : null;
    if (!Sb) return null;
    const {
      words: rb,
      ...fb
    } = Sb;
    if (this.gridTop + rb.length > FY) return void(this.gridsFull = !0);
    const mb = this.gridTop;
    return this.gridTop += rb.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * mb, rb), {
      ...fb,
      at: mb
    }
  }
}
const JA = Math.cos(1 * Math.PI / 180);

function eA(bb, Lb) {
  return bb[0] * Lb[0] + bb[1] * Lb[1] + bb[2] * Lb[2] < JA
}
async function KA(bb) {
  const {
    pixels: Lb,
    width: Qb,
    height: Yb
  } = await bL(bb), Vb = new Uint8Array(Qb * Yb);
  for (let Hb = 0; Hb < Vb.length; Hb++) Vb[Hb] = Lb[4 * Hb + 3];
  return {
    width: Qb,
    height: Yb,
    alpha: Vb
  }
}
class pA {
  constructor(bb, Lb) {
    this.device = bb, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(NY.i), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = bb.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = bb.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * cQ,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = bb.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [Qb, Yb, Vb] = NY.m;
    this.volume = bb.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: Qb,
        height: Yb,
        depthOrArrayLayers: Vb
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = bb.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = bb.createBuffer({
      label: "sun-shadow-volume-work",
      size: NY.i,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = Lb ? new gA(bb) : null, this.entityStandIn = Lb ? null : bb.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var bb;
    null === (bb = this.stopWindow) || void 0 === bb || bb.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var bb, Lb;
    const Qb = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || Qb.push("Lite sun shadow volume pipeline compiling");
    const Yb = null !== (bb = null === (Lb = this.casters) || void 0 === Lb ? void 0 : Lb.planesLoading) && void 0 !== bb ? bb : 0;
    return Yb > 0 && Qb.push(`${Yb} Lite sun shadow plane casters loading their textures`), Qb
  }
  entries() {
    var bb, Lb, Qb, Yb;
    const Vb = IL.y;
    return [{
      binding: Vb.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: Vb.Uw,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: Vb.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: Vb.volume,
      resource: this.volumeView
    }, {
      binding: Vb.sampler,
      resource: this.volumeSampler
    }, {
      binding: Vb.entities,
      resource: {
        buffer: null !== (bb = null === (Lb = this.entities) || void 0 === Lb ? void 0 : Lb.frameBuffer) && void 0 !== bb ? bb : this.entityStandIn
      }
    }, {
      binding: Vb.entityGrids,
      resource: {
        buffer: null !== (Qb = null === (Yb = this.entities) || void 0 === Yb ? void 0 : Yb.gridBuffer) && void 0 !== Qb ? Qb : this.entityStandIn
      }
    }]
  }
  prepare(bb, Lb, Qb) {
    var Yb;
    this.entitiesThisFrame = !1;
    const Vb = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.sunShadowReach()) && void 0 !== Yb ? Yb : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!Qb || !Vb.sunShadow && !Vb.airShadow) return void(this.volumeHolds = null);
    if (bb.IF.lF !== KQ) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${bb.IF.lF}; everything is lit.`)));
    const Hb = this.start(bb);
    this.casters.update(bb.XF, bb.XF.gX.length);
    const Sb = bb.uw;
    for (let wb = 0; wb < 3; wb++) this.eye[wb] = Lb[wb] + Sb[wb];
    const rb = (0, NY.s)(this.eye);
    this.staleNear = rb;
    const fb = bb.IF.kT;
    Hb.update(this.eye, ((bb, Lb, Qb) => fb.iT(bb, Lb, Qb)), 1);
    const mb = (0, NY.n)(Qb.sunDirection()),
      Ab = Hb.eyeChunk,
      Fb = this.uniformInts;
    for (let wb = 0; wb < 3; wb++) Fb[wb] = Ab[wb], Fb[4 + wb] = rb[wb];
    this.entitiesThisFrame = null !== this.entities && Vb.sunShadow, this.entitiesThisFrame && GY(this.uniformFloats, 8, Lb, mb), null !== this.volumeHolds && (this.castersWritten || eA(mb, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(rb, mb, Ab)
  }
  markStale(bb) {
    const Lb = this.staleNear,
      Qb = KQ,
      Yb = [bb.i * Qb, bb.j * Qb, bb.k * Qb];
    for (let Hb = 0; Hb < 3; Hb++)
      if (Yb[Hb] + Qb <= Lb[Hb] - Qb || Yb[Hb] >= Lb[Hb] + NY.m[Hb] + Qb) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const Vb = this.stale;
    for (let Hb = 0; Hb < Vb.length; Hb += 4)
      if (Vb[Hb] === bb.i && Vb[Hb + 1] === bb.j && Vb[Hb + 2] === bb.k) return void(Vb[Hb + 3] = this.swept);
    if (16 === Vb.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    Vb.push(bb.i, bb.j, bb.k, this.swept)
  }
  writeStale() {
    const bb = this.swept,
      Lb = this.stale;
    this.staleAll && bb - this.staleAllSwept >= NY.d && (this.staleAll = !1, Lb.length = 0);
    let Qb = 0;
    for (let Vb = 0; Vb < Lb.length; Vb += 4)
      if (bb - Lb[Vb + 3] < NY.d) {
        for (let bb = 0; bb < 4; bb++) Lb[Qb + bb] = Lb[Vb + bb];
        Qb += 4
      } Lb.length = Qb;
    const Yb = this.uniformInts;
    Yb[3] = this.staleAll ? 5 : Qb / 4;
    for (let Vb = 0; Vb < 4; Vb++)
      for (let bb = 0; bb < 3; bb++) Yb[16 + 4 * Vb + bb] = 4 * Vb < Qb ? Lb[4 * Vb + bb] * KQ : 0
  }
  writeUniform() {
    const bb = this.uniformInts;
    let Lb = this.uniformWritten;
    if (Lb) {
      let Qb = !0;
      for (let Yb = 0; Yb < bb.length && Qb; Yb++) Qb = bb[Yb] === Lb[Yb];
      if (Qb) return
    }
    Lb ??= this.uniformWritten = new Int32Array(bb.length), Lb.set(bb), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(bb) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, bb)
  }
  computeVolume(bb, Lb, Qb) {
    const Yb = this.buildVolumePass();
    if (!Yb) return void(this.volumeHolds = null);
    const Vb = (0, NY.r)(this.volumeHolds, bb);
    this.volumeHolds = bb;
    const Hb = 1 === Vb.length && Vb[0].size.every(((bb, Lb) => bb === NY.m[Lb])),
      Sb = this.sweptChunk,
      rb = this.sweptLight,
      fb = Lb[0] !== rb[0] || Lb[1] !== rb[1] || Lb[2] !== rb[2],
      mb = Qb[0] !== Sb[0] || Qb[1] !== Sb[1] || Qb[2] !== Sb[2],
      Ab = fb && eA(Lb, rb);
    if ((Hb || this.written || mb || Ab) && (this.fastLeft = NY.d), Hb || this.written || fb || mb) {
      this.written = !1;
      for (let bb = 0; bb < 3; bb++) Sb[bb] = Qb[bb], rb[bb] = Lb[bb];
      this.sweepLeft = Hb ? 0 : NY.d
    }
    if (Hb ? this.swept += NY.d : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Vb.push(...(0, NY.u)(bb, this.slice)), this.slice = (this.slice + 1) % NY.d, this.swept++), 0 === Vb.length) return;
    const Fb = (0, NY.y)(this.workData, Lb, Vb);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const wb = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      Xb = wb.beginComputePass({
        label: "sun-shadow-volume"
      });
    Xb.setPipeline(Yb.pipeline), Xb.setBindGroup(zY.group, Yb.bindGroup), Xb.dispatchWorkgroups(Math.ceil(Fb / NY.e)), Xb.end(), this.device.queue.submit([wb.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const bb = zY,
      Lb = GPUShaderStage.COMPUTE,
      Qb = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: bb.uniform,
          visibility: Lb,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: bb.Uw,
          visibility: Lb,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: bb.special,
          visibility: Lb,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: bb.work,
          visibility: Lb,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: bb.volume,
          visibility: Lb,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      Yb = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: Qb,
        entries: [{
          binding: bb.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: bb.Uw,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: bb.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: bb.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: bb.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [Qb]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: PY()
        }),
        entryPoint: "main"
      }
    }).then((bb => {
      this.volumePass = {
        pipeline: bb,
        bindGroup: Yb
      }
    }), (bb => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(bb)}`)
    })), null
  }
  start(bb) {
    if (this.window) return this.window;
    const Lb = (bb, Lb) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * bb, Lb)
    };
    this.casters = new NA(((bb, Qb) => {
      this.castersWritten = !0, Lb(bb, Qb)
    }), KA);
    const Qb = new PA(this.casters, ((bb, Lb) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * bb, Lb)
    }), Lb);
    Qb.encoded = bb => {
      this.markStale(bb)
    };
    const Yb = bb => {
      Qb.chunkAdded(bb)
    };
    return bb.IF.on("chunkAdded", Yb), this.stopWindow = () => {
      bb.IF.removeListener("chunkAdded", Yb)
    }, this.window = Qb, Qb
  }
}
var MA = Qb(42378),
  oA = Qb(42385);
const jA = 0,
  IA = 3,
  EA = 4,
  OA = 5;

function BA(bb, Lb, Qb, Yb) {
  bb.drawOffset(Lb, Yb + jA), Lb[Yb + IA] = bb.drawTime(), Qb[Yb + EA] = bb.ring.drawStart(), Qb[Yb + OA] = bb.ring.drawCount()
}
const hA = `\n${sV}\n\nconst MAX_STOPS = ${oA.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${oA.c/4}>,\n\tcolor1: array<vec4f, ${oA.c}>,\n\tcolor2: array<vec4f, ${oA.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${oA.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${oA.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var tA = Qb(57226);
class CA {
  constructor(bb, Lb, Qb, Yb) {
    this.device = bb, this.system = Lb, this.frameIndex = Qb, this.bindings = Yb, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, tA.c)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (bb, Lb) => {
      this.device.queue.writeBuffer(this.ring, bb * oA.g * 4, this.system.ring.records, bb * oA.g, (Lb - bb) * oA.g)
    };
    const {
      name: Vb
    } = Lb;
    this.ring = bb.createBuffer({
      label: `particles-${Vb}`,
      size: Lb.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = bb.createBuffer({
      label: `particles-uniforms-${Vb}`,
      size: 4 * oA.p,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(bb) {
    const Lb = (0, tA.b)(this.system, this.uniformBits, bb);
    Lb && (this.uniformBits = Lb, this.device.queue.writeBuffer(this.uniforms, 0, Lb))
  }
  bind() {
    const {
      system: bb
    } = this, Lb = this.texture;
    (0, tA.g)(bb, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${bb.name}`,
      size: [oA.m, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * oA.m
    }, [oA.m, 1]));
    const Qb = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === Lb.view && this.boundSampler === Lb.sampler && this.boundRamp === Qb || (this.boundView = Lb.view, this.boundSampler = Lb.sampler, this.boundRamp = Qb, this.bindGroup = this.device.createBindGroup({
      label: `particles-${bb.name}`,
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
        resource: Lb.sampler
      }, {
        binding: 3,
        resource: Lb.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: Qb
      }]
    }))
  }
  destroy() {
    var bb;
    this.ring.destroy(), this.uniforms.destroy(), null === (bb = this.ramp) || void 0 === bb || bb.destroy()
  }
}
class qA {
  constructor(bb, Lb) {
    this.device = bb, this.resources = Lb, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, oL.e)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (bb, Lb) => (this.bindTarget(Lb), {
        renderable: this.renderable,
        pipeline: KL(this.device, Lb),
        draw: bb => Lb === this.preparedTarget ? this.draw(bb) : 0
      })
    }
  }
  rebind(bb) {
    this.device = bb, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [Lb, Qb] of this.systems) {
      const Yb = new CA(bb, Lb, Qb.frameIndex, this.bindings),
        Vb = Lb.ring.drawCount();
      Vb > 0 && Yb.upload(0, Vb), this.systems.set(Lb, Yb)
    }
  }
  build() {
    const {
      device: bb
    } = this, Lb = bb.createBindGroupLayout({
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
    this.frameLayout = bb.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = bb.createPipelineLayout({
      bindGroupLayouts: [zL(bb), Lb, this.frameLayout]
    }), this.module = bb.createShaderModule({
      label: "particles",
      code: hA
    });
    const Qb = bb.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    bb.queue.writeTexture({
      texture: Qb
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: Lb,
      rampSampler: bb.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: Qb.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get mFb() {
    return this.systems.size
  }
  reset() {
    for (const bb of this.systems.keys()) bb.reset()
  }
  describePendingWork() {
    return (0, MA.e)(this.systems.keys(), "Lite")
  }
  B5(bb, Lb) {
    const Qb = new MA.c(bb, Lb, this);
    return this.systems.set(Qb, new CA(this.device, Qb, this.allocateFrameIndex(), this.bindings)), Qb
  }
  nYb(bb, Lb) {
    for (const Qb of this.systems.keys()) Qb.nYb(bb, Lb)
  }
  canDraw(bb) {
    const Lb = this.systems.get(bb),
      Qb = bb.texture ? this.resources.boundTexture(bb.texture) : null;
    if (!Lb || !Qb || !this.targetPipelines) return !1;
    if (Lb.texture = Qb, Lb.pipelines.length = 0, !VL(bb.blendMode)) return this.warnOnce(`blend:${bb.blendMode}`, `particle blend mode ${bb.blendMode} is not drawn (${bb.name})`), !0;
    const Yb = (0, Wb.n)(bb.blendMode);
    for (const Vb of Yb) {
      const bb = this.pipelineFor(Vb);
      if (!1 === bb) return Lb.pipelines.length = 0, !0;
      bb && Lb.pipelines.push(bb)
    }
    return Lb.pipelines.length === Yb.length
  }
  disposeStopped(bb) {
    bb.dispose()
  }
  remove(bb) {
    const Lb = this.systems.get(bb);
    Lb && (this.systems.delete(bb), Lb.destroy(), this.freeFrameIndices.push(Lb.frameIndex))
  }
  prepare(bb) {
    const Lb = bb.animationRatio || 1;
    pL(this.renderable._worldCenter, bb, gL), this.preparedTarget = this.target, this.draws.length = 0;
    let Qb = 0;
    for (const Yb of this.systems.values()) {
      const bb = Yb.system;
      if (!bb.animateIfActive(Lb)) continue;
      if (bb.ring.takeUploads(Yb.upload), !bb.hasLiveParticles() || 0 === Yb.pipelines.length) continue;
      Yb.writeUniforms(this.warnOnce), Yb.bind();
      const Vb = 64 * Yb.frameIndex;
      Yb.count = bb.ring.drawCount(), BA(bb, this.frameData, this.frameBits, Vb), Qb = Math.max(Qb, Vb + 64), this.draws.push(Yb)
    }
    Qb > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, Qb)
  }
  draw(bb) {
    let Lb = 0,
      Qb = null;
    for (const Yb of this.draws) {
      bb.setBindGroup(1, Yb.bindGroup), bb.setBindGroup(2, this.frameBindGroup, [256 * Yb.frameIndex]);
      for (const Vb of Yb.pipelines) Vb !== Qb && (bb.setPipeline(Vb), Qb = Vb), bb.draw(4, Yb.count), Lb++
    }
    return Lb
  }
  bindTarget(bb) {
    this.target = bb;
    const Lb = `${bb._colorFormat}|${bb._depthStencilFormat}|${bb._depthCompare}|${bb._sampleCount}`;
    let Qb = this.pipelines.get(Lb);
    Qb || (Qb = new Map, this.pipelines.set(Lb, Qb)), this.targetPipelines = Qb
  }
  pipelineFor(bb) {
    var Lb;
    const Qb = this.targetPipelines,
      Yb = Qb.get(bb);
    if (void 0 !== Yb) return Yb;
    Qb.set(bb, null);
    const Vb = this.target,
      Hb = bb === Wb.e,
      Sb = null !== (Lb = Vb._depthCompare) && void 0 !== Lb ? Lb : PL,
      {
        device: rb
      } = this;
    return rb.createRenderPipelineAsync({
      label: `particles-${bb}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: aL({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Hb ? 1 : 0
        }
      }, Vb, HL((0, Wb.j)(bb))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: Vb._depthStencilFormat ? {
        format: Vb._depthStencilFormat,
        depthCompare: Sb,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: Vb._sampleCount
      }
    }).then((Lb => {
      Qb.set(bb, Lb)
    }), (Lb => {
      Qb.set(bb, !1), console.error("Lite particle pipeline failed", Lb), AL(rb, "particles", `blend-${bb}`, Lb)
    })), null
  }
  allocateFrameIndex() {
    const bb = this.freeFrameIndices.pop();
    if (void 0 !== bb) return bb;
    const Lb = this.nextFrameIndex++;
    if (64 * (Lb + 1) > this.frameData.length) {
      const bb = new Float32Array(2 * this.frameData.length);
      bb.set(this.frameData), this.frameData = bb, this.frameBits = new Uint32Array(bb.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return Lb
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
class uA {
  constructor(bb, Lb, Qb, Yb, Vb) {
    this.lite = bb, this.canvas = Lb, this.info = Qb, this.resources = Vb, this.Irb = !1, this.needPOTTextures = !1, this.QYb = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Lb.width, this.renderHeight = Lb.height, this.caps = {
      maxTextureSize: Yb.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: Yb.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(bb) {
    this.lite = bb, (0, Cb.q)(bb, this.renderWidth, this.renderHeight)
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
  setSize(bb, Lb) {
    if (this.renderWidth === bb && this.renderHeight === Lb) return !1;
    const Qb = this.renderWidth,
      Yb = this.renderHeight;
    this.renderWidth = bb, this.renderHeight = Lb;
    const Vb = this.lite;
    if (null === Vb) return !0;
    try {
      (0, Cb.q)(Vb, bb, Lb)
    } catch (Hb) {
      if (Hb instanceof DOMException && "InvalidStateError" === Hb.name) {
        this.renderWidth = Qb, this.renderHeight = Yb;
        try {
          (0, Cb.q)(Vb, Qb, Yb)
        } catch {
          this.canvas.width = Qb, this.canvas.height = Yb
        }
        return console.warn("WebGPU could not allocate render targets for resize", bb, Lb, Hb.message), !1
      }
      throw Hb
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
  WE() {
    const bb = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : bb - this.lastFrameTime, this.lastFrameTime = bb
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(bb, Lb) {
    const Qb = document.createElement("canvas");
    return Qb.width = bb, Qb.height = Lb, Qb
  }
  HYb(bb, Lb) {
    var Qb;
    return null !== (Qb = this.resources.HYb.get(bb)) && void 0 !== Qb ? Qb : new wL(this.resources, bb, Lb)
  }
  atlasArrays(bb) {
    return this.resources.atlasArrays(bb)
  }
}
class cA {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(bb) {
    this.fov = bb.fov, this.nearPlane = bb.near, this.farPlane = bb.far;
    const Lb = bb.worldMatrix;
    for (let Qb = 0; Qb < 16; Qb++)
      if (this.worldMatrix[Qb] !== Lb[Qb]) return this.worldMatrix.set(Lb), void this.worldMatrixVersion++
  }
}
class yA {
  constructor(bb, Lb, Qb, Yb) {
    this.canvas = Lb, this.options = Qb, this.cHb = void 0, this.backendName = "WebGPU (Lite)", this.zYb = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new cA, this.lastFrameTime = 0, this.engine = void 0, this.hT = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.eF = null, this.firstTerrain = null, this.trialFrames = 0, this.install(bb);
    const {
      resources: Vb,
      meshes: Hb
    } = bb;
    this.resources = Vb, this.particles = bb.particles, this.cHb = new uA(bb.engine, Lb, Yb, bb.device.limits, Vb), (0, eb.M)({
      zA: bb => {
        ob(bb) && Vb.textureSlot(bb)
      },
      loaded: bb => ob(bb) ? Vb.textureLoaded(bb) : null,
      canvasUpdated: (bb, Lb, Qb) => {
        ob(bb) && Vb.canvasUpdated(bb, Lb, Qb)
      }
    }), this.zYb = Hb.zYb, this.modelMeshes = Hb.modelMeshes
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
  install(bb) {
    this.engine = bb.engine, this.hT = bb.hT, this.sceneTask = bb.sceneTask, this.device = bb.device, this.liteTerrain = bb.terrain, this.meshes = bb.meshes, this.sunShadow = bb.sunShadow, this.shaderPackSky = bb.shaderPackSky;
    const Lb = new cb(bb.device.lost);
    this.refusals = Lb, Lb.deviceLost.then((() => {
      var Lb;
      Lb = bb.device, fL.add(Lb)
    })), bb.hT.camera = this.camera
  }
  async rebuild() {
    var bb, Lb, Qb, Yb, Vb;
    const Hb = await ZA();
    this.halted = !0, this.liteTerrain.retire(), null === (bb = this.sunShadow) || void 0 === bb || bb.dispose(), this.cHb.detach();
    try {
      (0, qb.c)(this.engine)
    } catch (Ab) {
      console.warn("Lite: disposing the lost device's engine threw", Ab)
    }
    const Sb = {
        width: this.cHb.renderWidth,
        height: this.cHb.renderHeight
      },
      rb = await nA(this.canvas, this.options, Sb, Hb),
      fb = NL(rb),
      mb = vA(fb);
    try {
      this.resources.rebind(rb, fb), this.particles.rebind(fb), this.zYb.dropSteady();
      const bb = {
          resources: this.resources,
          particles: this.particles,
          zYb: this.zYb,
          modelMeshes: this.modelMeshes
        },
        Lb = await RA(rb, fb, this.options, bb),
        Qb = mb();
      if (null !== Qb) throw new Error(`WebGPU device lost while Lite was rebuilding (${Qb.reason}): ${Qb.message}`);
      const {
        r: Yb,
        g: Vb,
        b: Hb
      } = this.hT.clearColor;
      this.install(Lb), this.setClearColour(Yb, Vb, Hb), this.cHb.rebind(rb)
    } catch (Ab) {
      throw fb.destroy(), Ab
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Lb = this.eF) || void 0 === Lb || Lb.resize(), null === (Qb = this.eF) || void 0 === Qb || null === (Yb = Qb.gw) || void 0 === Yb || null === (Vb = Yb.LO) || void 0 === Vb || Vb.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((bb, Lb) => {
      this.firstTerrain = {
        drawn: bb,
        failed: Lb
      }
    }))
  }
  get castsEntitySunShadows() {
    var bb, Lb;
    return null !== (bb = null === (Lb = this.sunShadow) || void 0 === Lb ? void 0 : Lb.tracesEntities) && void 0 !== bb && bb
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(bb) {
    this.eF = bb, this.modelMeshes.attach(bb.model, bb.sceneMirror);
    const Lb = bb.hT;
    this.setClearColour(Lb.clearColor.r, Lb.clearColor.g, Lb.clearColor.b), Lb.draw = () => {
      this.drawFrame(bb, Lb)
    }
  }
  get zF() {
    return !this.refusals.lost && !this.halted
  }
  render(bb) {
    if (this.zF) {
      try {
        this.cHb.WE(), bb.hT.render()
      } catch (Lb) {
        throw this.refusals.frameFailed(Lb), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Lb), this.firstTerrain = null), Lb
      }
      this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
    }
  }
  lastFrameDrawCalls() {
    return this.engine.drawCallCount
  }
  skyProgramName() {
    return this.meshes.earthSkyDraws.skyProgramName()
  }
  describePendingWork() {
    var bb, Lb, Qb, Yb;
    const Vb = [...this.particles.describePendingWork(), ...null !== (bb = null === (Lb = this.sunShadow) || void 0 === Lb ? void 0 : Lb.describePendingWork()) && void 0 !== bb ? bb : []],
      Hb = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (Qb = this.terrain.sceneDepth) && void 0 !== Qb && Qb.compiling ? 1 : 0) + (null !== (Yb = this.terrain.shadowMask) && void 0 !== Yb && Yb.compiling ? 1 : 0);
    Hb > 0 && Vb.push(`${Hb} Lite pipelines compiling`);
    const Sb = this.terrain.buffersAwaitingVerdict;
    Sb > 0 && Vb.push(`${Sb} Lite terrain buffers awaiting their out-of-memory verdict`);
    const rb = this.resources.texturesLoading;
    return rb > 0 && Vb.push(`${rb} Lite textures loading`), Vb
  }
  prepareTexture(bb) {
    return null !== this.resources.boundTexture(bb) || this.resources.textureFailed(bb)
  }
  drawFrame(bb, Lb) {
    var Qb, Yb, Vb, Hb, Sb, rb, fb;
    const mb = pm(bb);
    this.camera.copyFromView(mb), this.setClearColour(mb.clearColour[0], mb.clearColour[1], mb.clearColour[2]), null === (Qb = this.sunShadow) || void 0 === Qb || Qb.prepare(bb.gw, mb.eye, null !== (Yb = bb.gw.FG) && void 0 !== Yb ? Yb : null), this.shaderPackSky.prepare(mb, bb.model.earthSky, bb.model.skyCube, null !== (Vb = bb.gw.FG) && void 0 !== Vb ? Vb : null), this.terrain.prepare(bb, mb), null === (Hb = this.terrain.sceneDepth) || void 0 === Hb || Hb.setPlanes(mb.near, mb.far), null === (Sb = this.terrain.shadowMask) || void 0 === Sb || Sb.prepare(mb), wm(this.sceneTask), this.meshes.prepare(Lb, mb, bb.model.earthSky, null !== (rb = bb.gw.FG) && void 0 !== rb ? rb : null), this.particles.prepare(mb);
    const Ab = performance.now();
    this.resources.flushUploads(), null === (fb = this.sunShadow) || void 0 === fb || fb.traceEntities(this.meshes);
    try {
      (0, Cb.m)(this.engine, this.lastFrameTime > 0 ? Ab - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = Ab, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(Ab), this.firstTerrain = null)
  }
  setClearColour(bb, Lb, Qb) {
    const Yb = this.hT.clearColor;
    Yb.r = bb, Yb.g = Lb, Yb.b = Qb, Yb.a = 1
  }
}

function WA(bb) {
  const Lb = {};
  for (const Qb in bb.limits) {
    const Yb = bb.limits[Qb];
    "number" === typeof Yb && (Lb[Qb] = Yb)
  }
  return Lb
}
const DA = "WebGPU device lost while Lite was starting";
async function UA(bb, Lb) {
  const Qb = await ZA(),
    Yb = Qb.info,
    Vb = {
      vendor: (null === Yb || void 0 === Yb ? void 0 : Yb.vendor) || "unknown vendor",
      renderer: (null === Yb || void 0 === Yb ? void 0 : Yb.architecture) || "unknown renderer",
      version: (null === Yb || void 0 === Yb ? void 0 : Yb.description) || "unknown version"
    };
  bb.style.background = "black";
  const Hb = await nA(bb, Lb, Lb.bufferSize, Qb),
    Sb = NL(Hb),
    rb = vA(Sb);
  try {
    const Qb = new yA(await RA(Hb, Sb, Lb, null), bb, Lb, Vb),
      Yb = rb();
    if (null !== Yb) {
      const {
        reason: bb,
        message: Lb
      } = Yb;
      throw Object.assign(new Error(`${DA} (${bb}): ${Lb}`), {
        fallbackReason: DA
      })
    }
    return Qb
  } catch (fb) {
    throw Sb.destroy(), null === rb() ? fb : (0, Fm.d)(fb, "device")
  }
}
async function ZA() {
  const bb = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!bb) throw (0, Fm.d)(new Error("No WebGPU adapter"), "no_adapter");
  return bb
}
async function nA(bb, Lb, Qb, Yb) {
  let Vb;
  try {
    Vb = await (0, Cb.f)(bb, {
      msaaSamples: Lb.K4 ? 4 : 1,
      requiredLimits: WA(Yb),
      alphaMode: "premultiplied"
    })
  } catch (Sb) {
    throw (0, Fm.d)(Sb, "#47" === (null === (Hb = Sb) || void 0 === Hb ? void 0 : Hb.message) ? "no_adapter" : "device")
  }
  var Hb;
  return null !== Qb && (0, Cb.q)(Vb, Qb.width, Qb.height), Vb
}

function vA(bb) {
  let Lb = null;
  return bb.lost.then((bb => {
    Lb = bb, console.error(`WebGPU device lost (${bb.reason}): ${bb.message}`)
  })), () => Lb
}
async function RA(bb, Lb, Qb, Yb) {
  var Vb, Hb;
  let {
    sceneDepth: Sb,
    sunShadow: rb
  } = Qb;
  const fb = (0, ub.d)(bb),
    mb = null !== (Vb = null === Yb || void 0 === Yb ? void 0 : Yb.resources) && void 0 !== Vb ? Vb : new fm(bb, Lb),
    Ab = new wA(Lb),
    Fb = new yf(Lb, mb, (bb => function(bb, Lb) {
      for (const Yb of sL(bb)) {
        var Qb;
        if (Yb._targetSignature === Lb) return null !== (Qb = Yb._sceneBG) && void 0 !== Qb ? Qb : null
      }
      return null
    }(fb, bb)), null === Yb || void 0 === Yb ? void 0 : Yb.zYb, null === Yb || void 0 === Yb ? void 0 : Yb.modelMeshes),
    wb = null !== (Hb = null === Yb || void 0 === Yb ? void 0 : Yb.particles) && void 0 !== Hb ? Hb : new qA(Lb, mb);
  for (const kb of function(bb, Lb, Qb) {
      return [Lb.opaqueRenderable, bb.opaqueRenderable, bb.skyLastRenderable, Qb.renderable, Lb.transparentRenderable, bb.transparentRenderable, bb.frontRenderable]
    }(Fb, Ab, wb)) lL(fb, kb);
  ! function(bb, Lb) {
    bb._prePasses.push({
      execute: bb => (Lb(bb), 0)
    })
  }(fb, (bb => {
    Fb.encodeEarthSkyLut(bb)
  }));
  const Xb = function(bb) {
    for (const Lb of sL(bb))
      if ("hT" === Lb.name) return Lb;
    throw new Error("Lite: the scene has no render task named scene")
  }(fb);
  Sb && Ab.installSceneDepth(Xb, bb);
  const Gb = rb ? new pA(Lb, rb.entities) : null;
  Ab.sunShadow = Gb, Gb && null !== rb && void 0 !== rb && rb.entities && (Ab.shadowMask = new ym(Lb, Xb, bb, Ab)), Fb.sunShadow = Gb;
  const Tb = new Gr(Lb, mb);
  return Ab.shaderPackSky = Tb, Fb.shaderPackSky = Tb, await (0, ub.f)(fb), {
    engine: bb,
    hT: fb,
    sceneTask: Xb,
    device: Lb,
    terrain: Ab,
    meshes: Fb,
    sunShadow: Gb,
    shaderPackSky: Tb,
    resources: mb,
    particles: wb
  }
}
}, 39531: (bb, Lb, Qb) => {
  Qb.d(Lb, {
    B: () => fb,
    F: () => Sb,
    I: () => lb,
    M: () => kb,
    Q: () => ib,
    S: () => ab,
    d: () => Vb,
    h: () => Yb,
    i: () => Tb,
    m: () => Xb,
    n: () => Nb,
    q: () => Ab,
    r: () => Fb,
    v: () => Hb,
    x: () => mb,
    y: () => rb
  });
  const Yb = 3,
    Vb = 0,
    Hb = 1,
    Sb = 2,
    rb = {
      uniform: 3,
      Uw: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    fb = 10,
    mb = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    Ab = {
      texture: 14,
      sampler: 15
    },
    Fb = 256,
    wb = "BloxdPackInputs",
    Xb = "bloxdPackInputs",
    Gb = [{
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
    Tb = 80;

  function kb() {
    const bb = Gb.map((bb => {
        let {
          name: Lb,
          type: Qb
        } = bb;
        return `    ${Lb}: ${Qb},\n`
      })).join(""),
      Lb = `@group(${Yb})`,
      Qb = Ab;
    return `struct ${wb} {\n${bb}}\n${Lb} @binding(${Vb}) var<uniform> ${Xb}: ${wb};\n${Lb} @binding(${Qb.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lb} @binding(${Qb.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function ib() {
    const bb = new Uint8Array(Fb * Fb * 4);
    for (let Lb = 0; Lb < bb.length; Lb++) {
      let Qb = Lb ^ Lb >>> 16;
      Qb = Math.imul(Qb, 2146121005), Qb ^= Qb >>> 15, Qb = Math.imul(Qb, 2221713035), bb[Lb] = (Qb ^ Qb >>> 16) >>> 24
    }
    return bb
  }

  function ab(bb, Lb) {
    const Qb = new DataView(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tb),
      [Yb, Vb, Hb, Sb, rb, fb] = Gb;
    Qb.setFloat32(Yb.offset, Lb.seconds, !0), Qb.setUint32(Vb.offset, Lb.lit ? 1 : 0, !0);
    for (let mb = 0; mb < 3; mb++) Qb.setInt32(Hb.offset + 4 * mb, Lb.renderOffset[mb], !0), Qb.setFloat32(Sb.offset + 4 * mb, Lb.sunDirection[mb], !0), Qb.setFloat32(rb.offset + 4 * mb, Lb.eyePosition[mb], !0), Qb.setFloat32(fb.offset + 4 * mb, Lb.shadowDirection[mb], !0)
  }

  function lb(bb) {
    const Lb = new Uint32Array(Math.max(1, bb.length));
    return bb.forEach(((bb, Qb) => {
      let {
        id: Yb,
        rotation: Vb
      } = bb;
      Lb[Qb] = 65535 & Yb | (3 & Vb) << 16
    })), Lb
  }
  const Nb = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);