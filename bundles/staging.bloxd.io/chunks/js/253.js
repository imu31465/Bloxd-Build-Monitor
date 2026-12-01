export const id = 253;
export const ids = [253];
export const modules = {
  54958: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      e: () => Jx,
      f: () => cx,
      i: () => Sx
    });
    var rx = Ox(39549),
      Kx = Ox(41099),
      hx = Ox(41094);

    function cx(xx, Hx, Ox, rx) {
      const Kx = hx.t;
      Hx.fill(0), xx.gravity.toArray(Hx, Kx.gravity), xx.colorDead.toArray(Hx, Kx.colorDead), Ox[Kx.ramp] = xx.useRampGradients ? 1 : 0;
      const cx = xx.getColorGradients(),
        Jx = ix(xx, cx, "colour", rx);
      Ox[Kx.colorCount] = Jx;
      for (let hx = 0; hx < Jx; hx++) {
        var tx;
        const xx = cx[Xx(cx, hx)];
        Hx[Kx.colorPositions + hx] = xx.gradient, xx.color1.toArray(Hx, Kx.color1 + 4 * hx), (null !== (tx = xx.color2) && void 0 !== tx ? tx : xx.color1).toArray(Hx, Kx.color2 + 4 * hx)
      }
      const Sx = xx.getVelocityGradients(),
        Dx = ix(xx, Sx, "sN", rx);
      Ox[Kx.velocityCount] = Dx;
      for (let hx = 0; hx < Dx; hx++) fx(Hx, Kx.sN + 4 * hx, Sx[Xx(Sx, hx)]);
      const ox = xx.useRampGradients ? xx.getColorRemapGradients() : null,
        Ix = ix(xx, ox, "colour remap", rx);
      Ox[Kx.remapCount] = Ix;
      for (let hx = 0; hx < Ix; hx++) fx(Hx, Kx.remap + 4 * hx, ox[Xx(ox, hx)])
    }

    function Jx() {
      return {
        key: [],
        texels: new Uint8Array(4 * hx.m)
      }
    }
    const tx = [];

    function Sx(xx, Hx) {
      return Dx(xx, tx), !Ax(tx, Hx.key) && (Hx.key.length = 0, Hx.key.push(...tx), Hx.key.length > 0 && function(xx, Hx) {
        for (let Ox = 0; Ox < hx.m; Ox++) Kx.j.GetCurrentGradient(Ox / hx.m, xx, ((xx, Hx, Ox) => {
          rx.Color3.LerpToRef(xx.color, Hx.color, Ox, ox)
        })), Hx[4 * Ox] = 255 * ox.r, Hx[4 * Ox + 1] = 255 * ox.g, Hx[4 * Ox + 2] = 255 * ox.b, Hx[4 * Ox + 3] = 255
      }(xx.getRampGradients(), Hx.texels), !0)
    }

    function Dx(xx, Hx) {
      Hx.length = 0;
      const Ox = xx.useRampGradients ? xx.getRampGradients() : null;
      if (null !== Ox && void 0 !== Ox && Ox.length) {
        Hx.push(Ox.length);
        for (const xx of Ox) Hx.push(xx.gradient, xx.color.r, xx.color.g, xx.color.b)
      }
    }
    const ox = new rx.Color3;

    function ix(xx, Hx, Ox, rx) {
      return Hx ? Hx.length > hx.e ? (rx(`particleStops:${Ox}`, `GPU particles use the first 2 and last ${hx.e-2} of more than ${hx.e} ${Ox} gradient stops (${xx.name})`), hx.e) : Hx.length : 0
    }

    function Xx(xx, Hx) {
      return Hx < 2 || xx.length <= hx.e ? Hx : xx.length - hx.e + Hx
    }
    const Ix = new Float32Array(hx.p),
      jx = new Uint32Array(Ix.buffer);

    function Nx(xx, Hx, Ox) {
      return cx(xx, Ix, jx, Ox), Hx && Ax(jx, Hx) ? null : jx.slice()
    }

    function Ax(xx, Hx) {
      if (xx.length !== Hx.length) return !1;
      for (let Ox = 0; Ox < xx.length; Ox++)
        if (xx[Ox] !== Hx[Ox]) return !1;
      return !0
    }

    function fx(xx, Hx, Ox) {
      var rx;
      xx[Hx] = Ox.gradient, xx[Hx + 1] = Ox.factor1, xx[Hx + 2] = null !== (rx = Ox.factor2) && void 0 !== rx ? rx : Ox.factor1
    }
  },
  43754: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      const rx = Hx * Hx * 4,
        Kx = xx[0].layers,
        hx = Kx * (xx.length - 1) + xx[xx.length - 1].layers,
        cx = new Uint8Array(hx * rx);
      xx.forEach(((Hx, Ox) => {
        const hx = Ox + 1 < xx.length ? Math.min(Hx.layers, Kx) : Hx.layers;
        cx.set(new Uint8Array(Hx.pixels.buffer, Hx.pixels.byteOffset, hx * rx), Ox * Kx * rx)
      }));
      const Jx = Math.max(1, Math.min(hx, Ox || hx));
      if (Jx === hx) return [{
        pixels: cx,
        layers: hx
      }];
      const tx = [];
      for (let Sx = 0; Sx < hx; Sx += Jx) {
        const xx = Math.min(hx, Sx + Jx);
        tx.push({
          pixels: cx.slice(Sx * rx, xx * rx),
          layers: xx - Sx
        })
      }
      return tx
    }
    Ox.d(Hx, {
      b: () => rx,
      c: () => hx
    });
    const Kx = new WeakMap;

    function hx(xx, Hx, Ox) {
      var rx, hx;
      const cx = null !== (rx = Kx.get(xx)) && void 0 !== rx ? rx : new Map;
      Kx.set(xx, cx);
      const Jx = null !== (hx = cx.get(Hx[0])) && void 0 !== hx ? hx : [];
      cx.set(Hx[0], Jx);
      const tx = Jx.find((xx => xx.urls.length === Hx.length && xx.urls.every(((xx, Ox) => xx === Hx[Ox]))));
      if (tx) return tx.built;
      const Sx = {
        urls: [...Hx],
        built: Ox()
      };
      return Jx.push(Sx), Sx.built.catch((() => {
        Jx.splice(Jx.indexOf(Sx), 1)
      })), Sx.built
    }
  },
  54949: (xx, Hx, Ox) => {
    function rx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Hx = new Set;
      return (Ox, rx) => {
        Hx.has(Ox) || (Hx.add(Ox), console.warn(xx + rx))
      }
    }
    Ox.d(Hx, {
      b: () => rx
    })
  },
  55006: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      createLiteRendererAsync: () => et,
      liteBabylonBackend: () => Ex,
      setPipelineFailureHook: () => JH
    });
    var rx = Ox(39549),
      Kx = Ox(39886),
      hx = Ox(40266),
      cx = Ox(39610),
      Jx = Ox(40274);
    class tx extends Jx.c {
      constructor() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        super(...Hx), this.color = new rx.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Hx[0].qL().getUniqueId(),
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
          needAlphaBlendingForMesh: xx => xx.visibility < 1 || xx.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const Sx = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Dx = xx => 1 << Sx.indexOf(xx),
      ox = Dx("VERTEXCOLOR"),
      ix = Dx("INSTANCES"),
      Xx = Dx("THIN_INSTANCES"),
      Ix = Dx("INSTANCESCOLOR"),
      jx = Dx("FOG"),
      Nx = Dx("LITE_FRONT_LAYER");

    function Ax(xx, Hx, Ox, rx) {
      let Kx = 0;
      return xx.isVerticesDataPresent("color") && (Kx |= ox), "none" !== Hx && (Kx |= ix), "thin" === Hx && (Kx |= Xx, xx.isVerticesDataPresent("instanceColor") && (Kx |= Ix)), rx.fogEnabled && xx.applyFog && 0 !== rx.fogMode && (Kx |= jx), Ox >= 1 && (Kx |= Nx), Kx
    }

    function fx(xx, Hx) {
      xx.updateColor4("color", Hx.color, Hx.alpha)
    }
    var Tx = Ox(40197),
      ax = Ox(39699);
    var Px = Ox(39621),
      zx = Ox(39576),
      Wx = Ox(40179),
      Yx = Ox(40192),
      Fx = Ox(39600),
      ux = Ox(39605),
      dx = Ox(39612);
    const Gx = zx.b.GLSL;
    class bx {
      constructor(xx, Hx) {
        this.name = xx, this.oN = Hx, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.gL = {
          addOnce: xx => {
            this.disposers.push(xx)
          }
        }, this.uniqueId = Hx.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      qL() {
        return this.oN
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
      needAlphaBlendingForMesh(xx) {
        return (0, Fx.V)(this.model, xx.visibility, xx.hasVertexAlpha)
      }
      needAlphaTestingForMesh(xx) {
        return (0, Fx.Z)(this.model, xx.visibility, xx.hasVertexAlpha)
      }
      dispose() {
        (0, ax.l)(this);
        for (const xx of this.disposers.splice(0)) xx()
      }
      get model() {
        return (0, Fx.fb)(this)
      }
    }
    const Mx = new WeakSet;

    function Qx(xx) {
      return Mx.has(xx)
    }

    function mx(xx) {
      Mx.add(xx)
    }
    const sx = {
      create: (xx, Hx) => ((0, Px.p)(xx, new bx(xx.name, Hx)), ux.c.defines()),
      write: () => {},
      addFeature: (xx, Hx) => {
        const Ox = xx.mirror;
        Hx.feature === Yx.g && Hx.state.dirLightCount > 0 && (xx.disableLighting = !0, (0, Fx.db)(xx)), "BLOXD_LIGHTING" in Hx.defines && (0, ax.j)(Ox), Hx.feature === Wx.g && ((0, Tx.p)(Hx.state, Gx), function(xx, Hx) {
          const Ox = xx.qL().rj();
          setTimeout((() => {
            Ox.atlasArrays(Hx.sources).then((Ox => {
              (0, Tx.e)(xx, Hx, Ox.map((xx => ({
                atlas: xx,
                layers: xx.layers
              }))), Ox[0].layerWidth, Gx)
            })).catch((xx => {
              console.error("Failed to build the atlas's texture arrays", xx)
            }))
          }))
        }(Ox, Hx.state))
      },
      texture: (xx, Hx, Ox) => {
        let {
          data: rx,
          sets: Kx
        } = Ox;
        var hx;
        (mx(xx), rx) && (xx.uvSet = null !== (hx = null === Kx || void 0 === Kx ? void 0 : Kx.coordinatesIndex) && void 0 !== hx ? hx : 0, (0, Px.fb)(xx.matrix, null !== Kx && void 0 !== Kx ? Kx : {}))
      },
      cube: mx,
      canvas: (xx, Hx, Ox) => {
        let {
          width: rx,
          height: Kx,
          mipmaps: hx,
          samplingMode: cx = dx.l.trilinear,
          hasAlpha: Jx = !1,
          wrap: tx = dx.d.clamp
        } = Ox;
        const Sx = function(xx) {
            return xx.getContext("2d", {
              willReadFrequently: !0
            }), xx
          }(xx.rj().createCanvas(rx, Kx)),
          Dx = new dx.p("2d", {
            kind: "canvas",
            width: rx,
            height: Kx,
            canvas: Sx
          }, {
            samplingMode: cx,
            wrapU: tx,
            wrapV: tx,
            noMipmap: !hx,
            invertY: !0
          });
        return Dx.hasAlpha = Jx, mx(Dx), Dx
      }
    };
    var nx = Ox(39710),
      lx = Ox(39463);
    class ex {
      constructor(xx, Hx, Ox) {
        this.engine = xx, this.clearColor = Hx, this.ambientColor = Ox, this.onBeforeRenderObservable = new lx.c, this.onBeforeCameraRenderObservable = new lx.c, this.onAfterRenderObservable = new lx.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.QG = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      rj() {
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
      addPendingData(xx) {
        this.pending.push(xx)
      }
      removePendingData(xx) {
        const Hx = this.pending.indexOf(xx); - 1 !== Hx && this.pending.splice(Hx, 1)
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

    function px() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const Ex = {
      PKx: px,
      atx: (xx, Hx) => {
        const Ox = new ex(xx.engine, rx.e.FromArray(Hx.clearColor), rx.Color3.FromArray(Hx.ambientColor));
        (0, cx.b)(sx, Ox), xx.oN = Ox,
          function(xx, Hx) {
            const Ox = Object.assign((0, nx.k)(xx, "camera"), {
              layerMask: 268435455
            });
            xx.model.nodes.setWorldSource(Ox.row, xx.model.view.worldMatrix), xx.camera = Hx.activeCamera = Ox
          }(xx, Ox), (0, Kx.i)(xx, ((xx, Hx, Ox) => (0, hx.k)(xx, Hx, Ox, Jx.c)))
      },
      Ntx: () => {},
      setBabylonFog: () => {},
      ztx: px,
      utx: () => {},
      linesFromArrays: (xx, Hx, Ox) => (0, hx.k)(xx, Hx, Ox, tx),
      iN: () => {},
      Ftx: px
    };
    var Rx = Ox(55073),
      Ux = Ox(55081),
      qx = Ox(55088);
    class Lx {
      constructor(xx) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Hx = new Promise((xx => {
          this.refused = xx
        }));
        this.deviceLost = Promise.race([xx, Hx]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(xx) {
        (function(xx) {
          const {
            name: Hx,
            message: Ox
          } = null !== xx && void 0 !== xx ? xx : {};
          return "InvalidStateError" === Hx && "string" === typeof Ox && Ox.startsWith("GPUDevice.")
        })(xx) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: xx.message,
          framesRefused: !0
        }))
      }
    }
    var Vx = Ox(43754),
      wx = Ox(41115);

    function Bx(xx) {
      return Math.max(4, 4 * Math.ceil(xx / 4))
    }

    function Zx(xx, Hx, Ox, rx) {
      const Kx = xx.createBuffer({
        label: rx,
        size: Bx(Hx.byteLength),
        usage: Ox,
        mappedAtCreation: !0
      });
      return new Uint8Array(Kx.getMappedRange(), 0, Hx.byteLength).set(new Uint8Array(Hx.buffer, Hx.byteOffset, Hx.byteLength)), Kx.unmap(), Kx
    }

    function gx(xx, Hx) {
      return Math.floor(Math.log2(Math.max(xx, Hx))) + 1
    }

    function Cx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = xx.createTexture({
          label: hx,
          size: {
            width: Ox,
            height: rx,
            depthOrArrayLayers: Kx
          },
          format: "rgba8unorm",
          mipLevelCount: gx(Ox, rx),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Jx = (Hx, Ox, rx, hx) => {
          xx.queue.writeTexture({
            texture: cx,
            mipLevel: Ox
          }, Hx, {
            bytesPerRow: 4 * rx,
            rowsPerImage: hx
          }, {
            width: rx,
            height: hx,
            depthOrArrayLayers: Kx
          })
        };
      Jx(Hx, 0, Ox, rx);
      let tx = 1;
      for (const Sx of function*(xx, Hx, Ox, rx) {
          let Kx = xx,
            hx = Hx,
            cx = Ox;
          for (; hx > 1 || cx > 1;) {
            const xx = Math.max(1, hx >> 1),
              Hx = Math.max(1, cx >> 1),
              Ox = new Uint8Array(xx * Hx * rx * 4),
              Jx = 4 * hx;
            let tx = 0;
            for (let Sx = 0; Sx < rx; Sx++) {
              const rx = Sx * Jx * cx;
              for (let Sx = 0; Sx < Hx; Sx++) {
                const Hx = rx + Math.min(2 * Sx, cx - 1) * Jx,
                  Dx = rx + Math.min(2 * Sx + 1, cx - 1) * Jx;
                for (let rx = 0; rx < xx; rx++) {
                  const xx = 4 * Math.min(2 * rx, hx - 1),
                    cx = 4 * Math.min(2 * rx + 1, hx - 1);
                  for (let rx = 0; rx < 4; rx++) Ox[tx++] = Kx[Hx + xx + rx] + Kx[Hx + cx + rx] + Kx[Dx + xx + rx] + Kx[Dx + cx + rx] + 2 >> 2
                }
              }
            }
            yield {
              data: Ox,
              width: xx,
              height: Hx
            }, Kx = Ox, hx = xx, cx = Hx
          }
        }(Hx, Ox, rx, Kx)) Jx(Sx.data, tx++, Sx.width, Sx.height);
      return cx
    }
    const kx = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function yx(xx) {
      if (xx.startsWith("data:")) {
        const Hx = xx.search(/[;,]/);
        return `data:${Hx>5?xx.slice(5,Hx):""} URL of ${xx.length} characters`
      }
      return xx.length > 80 ? `${xx.slice(0,80)}...` : xx
    }
    async function vx(xx) {
      const Hx = await fetch(xx);
      if (!Hx.ok) throw new Error(`${yx(xx)}: ${Hx.status} ${Hx.statusText}`);
      return createImageBitmap(await Hx.blob(), kx)
    }
    async function xH(xx) {
      const Hx = await vx(xx),
        Ox = new OffscreenCanvas(Hx.width, Hx.height),
        rx = Ox.getContext("2d", {
          willReadFrequently: !0
        });
      if (!rx) throw new Error("No 2D context to decode an image");
      rx.drawImage(Hx, 0, 0);
      const {
        data: Kx
      } = rx.getImageData(0, 0, Hx.width, Hx.height);
      return Hx.close(), {
        pixels: new Uint8Array(Kx.buffer, Kx.byteOffset, Kx.byteLength),
        width: Ox.width,
        height: Ox.height
      }
    }

    function HH(xx, Hx) {
      return (0, Vx.c)(xx, Hx.urls, (async () => {
        const Ox = await Promise.all(Hx.urls.map((async (xx, Ox) => {
            var rx, Kx, hx, cx, Jx;
            return null !== (cx = null !== (Kx = null === (hx = Hx.pixels) || void 0 === hx ? void 0 : hx[Ox]) && void 0 !== Kx ? Kx : null, Jx = Hx.layerWidth, rx = null !== cx && void 0 !== cx && cx.byteLength && Jx && cx.byteLength % (Jx * Jx * 4) === 0 ? {
              pixels: cx,
              layerWidth: Jx,
              layers: cx.byteLength / (Jx * Jx * 4)
            } : null) && void 0 !== rx ? rx : await async function(xx) {
              const {
                pixels: Hx,
                width: Ox
              } = await xH(xx);
              return {
                pixels: Hx,
                layerWidth: Ox,
                layers: Hx.byteLength / (Ox * Ox * 4)
              }
            }(xx)
          }))),
          rx = Ox[0].layerWidth;
        return (0, Vx.b)(Ox, rx, xx.limits.maxTextureArrayLayers).map(((Ox, Kx) => {
          let {
            pixels: hx,
            layers: cx
          } = Ox;
          return {
            texture: Cx(xx, hx, rx, rx, cx, `atlas-${Kx}-${yx(Hx.urls[0])}`),
            layerWidth: rx,
            layers: cx
          }
        }))
      }))
    }
    const OH = new Map([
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
      rH = new Map([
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

    function KH(xx) {
      for (const Hx of (0, wx.h)(xx))
        if (!rH.has((0, wx.g)(Hx))) return !1;
      return !0
    }

    function hH(xx) {
      const Hx = rH.get(xx);
      if (!Hx) return null;
      const [Ox, rx, Kx] = Hx;
      return {
        srcFactor: OH.get(Ox),
        dstFactor: OH.get(rx),
        operation: Kx
      }
    }
    let cH = null;

    function JH(xx) {
      cH = xx
    }
    const tH = new WeakSet;

    function SH(xx) {
      return tH.has(xx)
    }

    function DH(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var hx;
      SH(xx) || (null === (hx = cH) || void 0 === hx || hx(Hx, Ox, rx, Kx))
    }
    class oH {
      constructor(xx) {
        this.resources = xx, this.matrixKey = {
          ji: 0
        }, this.attributesKey = {
          ji: 0
        }, this.inputs = Object.create(null);
        for (let Hx = 0; Hx < 4; Hx++) this.inputs[`world${Hx}`] = new IH(this.matrixKey, 16 * Hx, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(xx, Hx) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, xx, !0), Hx && this.resources.vertexBufferCreated(this.attributesKey, Hx, !0)
      }
    }
    class iH extends oH {
      constructor(xx, Hx, Ox) {
        super(xx), this.mesh = Hx, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const rx = this.inputs;
        let Kx = 0;
        for (const {
            size: cx
          }
          of Ox) Kx += cx;
        for (const {
            name: cx,
            offset: Jx,
            size: tx,
            type: Sx
          }
          of Ox) rx[cx] = new IH(this.attributesKey, 4 * Jx, 4 * Kx, tx, !0, Sx);
        this.rowStride = Kx, xx.vxx.set(Hx, this);
        const hx = Hx.isVerticesDataPresent;
        Hx.isVerticesDataPresent = (xx, Ox) => xx in rx || hx.call(Hx, xx, Ox)
      }
      attach(xx, Hx) {
        this.matrices = xx, this.attributes = Hx, this.bind(xx, Hx), this.mirror(xx, xx.length, xx.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      mHx(xx) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, xx ? 64 * xx : void 0)
      }
      sHx() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(xx, Hx) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * xx, 16 * Hx)
      }
      attributeRows(xx, Hx) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, xx * this.rowStride, Hx * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(xx, Hx, Ox) {
        const rx = this.mesh._thinInstanceDataStorage;
        rx.matrixData = xx, rx.matrixBufferSize = Hx, rx.worldMatrices = null, rx.instancesCount = Ox
      }
    }
    class XH extends oH {
      constructor(xx, Hx, Ox) {
        var rx, Kx, hx, cx;
        super(xx), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.interleavedKinds) && void 0 !== rx ? rx : null, this.offsets = null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.interleavedOffsets) && void 0 !== Kx ? Kx : [], this.rowStride = null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.interleavedRowStride) && void 0 !== hx ? hx : 0, null === (cx = this.layout) || void 0 === cx || cx.forEach(((xx, Hx) => {
          this.inputs[xx] = new IH(this.attributesKey, 4 * this.offsets[Hx], 4 * this.rowStride, Ox.strides[xx])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), xx.batchUploads.set(Hx, this), Hx.gL.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(xx) {
        const Hx = this.packedBatch;
        return Hx.renderSelf ? 0 === xx ? this.packedSource : Hx.instances[xx - 1] : Hx.instances[xx]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(xx, Hx, Ox, rx) {
        const Kx = (Hx.renderSelf ? 1 : 0) + Hx.rows.length;
        if (this.frame = rx, this.count = Kx, this.packedSource = xx, this.packedBatch = Hx, 0 === Kx) return;
        if (xx.getWorldMatrix(), 16 * Kx > this.matrices.length) {
          let xx = this.matrices.length / 16;
          for (; xx < Kx;) xx *= 2;
          this.matrices = new Float32Array(16 * xx), this.attributes &&= new Float32Array(xx * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let hx = 0;
        Hx.renderSelf && this.packRow(hx++, xx, Hx.row, Ox);
        for (let cx = 0; cx < Hx.rows.length; cx++) this.packRow(hx++, Hx.instances[cx], Hx.rows[cx], Ox);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * Kx), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, Kx * this.rowStride)
      }
      packRow(xx, Hx, Ox, rx) {
        const Kx = this.matrices;
        if (Ox < 0) Kx.set(Hx.getWorldMatrix().m, 16 * xx);
        else
          for (let Sx = 0; Sx < 16; Sx++) Kx[16 * xx + Sx] = rx[16 * Ox + Sx];
        const hx = this.attributes;
        if (!hx) return;
        const cx = Hx.yV,
          Jx = this.layout;
        for (let Sx = 0; Sx < Jx.length; Sx++) {
          var tx;
          const Hx = null !== (tx = cx[Jx[Sx]]) && void 0 !== tx ? tx : 0,
            Ox = xx * this.rowStride + this.offsets[Sx];
          Hx.toArray ? Hx.toArray(hx, Ox) : Hx.copyToArray ? Hx.copyToArray(hx, Ox) : hx[Ox] = Hx
        }
      }
    }
    class IH {
      constructor(xx, Hx, Ox, rx) {
        let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = xx, this.byteOffset = Hx, this.byteStride = Ox, this.size = rx, this.instanced = Kx, this.type = hx, this.normalized = cx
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
    const jH = "CANVAS_ALPHA_ONE",
      NH = `override ${jH}: bool = false;`,
      AH = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function fH(xx, Hx, Ox) {
      var rx;
      let Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const hx = null !== (rx = Hx._colorFormat) && void 0 !== rx ? rx : "bgra8unorm",
        cx = Kx ? 15 : 0;
      return Ox ? {
        ...xx,
        targets: [{
          format: hx,
          blend: {
            color: Ox,
            alpha: AH
          },
          writeMask: cx
        }]
      } : {
        ...xx,
        constants: {
          ...xx.constants,
          [jH]: 1
        },
        targets: [{
          format: hx,
          writeMask: cx
        }]
      }
    }

    function TH(xx, Hx) {
      xx._renderables.push(Hx)
    }

    function aH(xx) {
      return xx._device
    }

    function PH(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = xx._frameGraph) || void 0 === Ox ? void 0 : Ox._tasks) && void 0 !== Hx ? Hx : []
    }

    function zH(xx) {
      return xx._currentEncoder
    }

    function WH(xx) {
      return xx.createBindGroupLayout({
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
    const YH = "greater-equal",
      FH = 2e5,
      uH = 1e5,
      dH = new WeakMap;

    function GH(xx, Hx) {
      let Ox = dH.get(xx);
      if (!Ox) {
        Ox = {
          module: xx.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, dH.set(xx, Ox)
      }
      const rx = `${Hx._colorFormat}|${Hx._depthStencilFormat}|${Hx._sampleCount}`;
      let Kx = Ox.pipelines.get(rx);
      if (!Kx) {
        var hx;
        const {
          module: cx
        } = Ox;
        Kx = xx.createRenderPipeline({
          label: `placeholder ${rx}`,
          layout: xx.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: cx,
            entryPoint: "v"
          },
          fragment: {
            module: cx,
            entryPoint: "f",
            targets: [{
              format: null !== (hx = Hx._colorFormat) && void 0 !== hx ? hx : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Hx._depthStencilFormat ? {
            format: Hx._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Hx._sampleCount
          }
        }), Ox.pipelines.set(rx, Kx)
      }
      return Kx
    }

    function bH(xx, Hx, Ox) {
      const rx = Hx.eye,
        Kx = Hx.viewMatrix;
      xx[0] = rx[0] + Kx[2] * Ox, xx[1] = rx[1] + Kx[6] * Ox, xx[2] = rx[2] + Kx[10] * Ox
    }
    var MH = Ox(40307),
      QH = Ox(54949),
      mH = Ox(39585);
    const sH = Math.PI,
      nH = sH / 1.95,
      lH = [5e-4 / 94, 125e-7, 5e-4 / 18],
      eH = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((xx => {
        let [Hx, Ox] = xx;
        return .434 * sH * Math.pow(2 * sH / Hx, 2) * Ox
      }));

    function pH(xx, Hx, Ox) {
      const {
        up: rx,
        mieDirectionalG: Kx
      } = xx, hx = 1 - UH(1 - Math.exp(Hx[1] / 45e4), 0, 1), cx = xx.rayleigh - (1 - hx), Jx = Math.hypot(Hx[0], Hx[1], Hx[2]), tx = Jx > 0 ? 1 / Jx : 0, Sx = Ox.sunDir;
      for (let Xx = 0; Xx < 3; Xx++) Sx[Xx] = Hx[Xx] * tx;
      const Dx = Sx[0] * rx[0] + Sx[1] * rx[1] + Sx[2] * rx[2],
        ox = 1e3 * Math.max(0, 1 - Math.exp(-(nH - Math.acos(UH(Dx, -1, 1))) / 1.5));
      Ox.sunE = ox;
      const ix = .2 * xx.turbidity * 1e-17 * xx.mieCoefficient;
      for (let Xx = 0; Xx < 3; Xx++) {
        const xx = lH[Xx] * cx,
          Hx = eH[Xx] * ix,
          rx = ox / (xx + Hx);
        Ox.inScatterR[Xx] = xx * rx, Ox.inScatterM[Xx] = Hx * rx, Ox.extinctionBeta[Xx] = 8400 * xx + 1250 * Hx
      }
      return Ox.sunsetMix = UH(Math.pow(1 - Dx, 5), 0, 1), Ox.sunDiscE = 19e3 * ox, Ox.mieScale = (1 - Kx * Kx) / (4 * sH), Ox.mieBase = 1 + Kx * Kx, Ox.mieSlope = 2 * Kx, Ox
    }
    const EH = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const RH = 1 / function(xx) {
      const {
        A: Hx,
        B: Ox,
        C: rx,
        D: Kx,
        E: hx,
        F: cx
      } = EH;
      return (xx * (Hx * xx + rx * Ox) + Kx * hx) / (xx * (Hx * xx + Ox) + Kx * cx) - hx / cx
    }(1e3);

    function UH(xx, Hx, Ox) {
      return Math.min(Math.max(xx, Hx), Ox)
    }
    const qH = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function LH(xx, Hx) {
      const Ox = new Map(Hx),
        rx = [],
        Kx = [],
        hx = () => 0 === Kx.length || Kx[Kx.length - 1].active;
      let cx = null;
      const Jx = () => {
        const xx = [...Ox].filter((xx => {
            let [, Hx] = xx;
            return !0 !== Hx
          })),
          Hx = xx.map((xx => {
            let [Hx] = xx;
            return Hx
          })).join("|");
        cx = xx.length ? new RegExp(`\\b(${Hx})\\b`, "g") : null
      };
      Jx();
      for (const tx of xx.split("\n")) {
        const xx = qH.exec(tx);
        if (!xx) {
          hx() && rx.push(cx ? VH(tx, cx, Ox) : tx);
          continue
        }
        const Hx = xx[1],
          Sx = xx[2].trim();
        if ("ifdef" === Hx || "ifndef" === Hx || "if" === Hx) {
          const xx = hx(),
            rx = "if" === Hx ? wH(Sx, Ox) : Ox.has(Sx) === ("ifdef" === Hx);
          Kx.push({
            active: xx && rx,
            parentActive: xx,
            taken: rx
          })
        } else if ("elif" === Hx || "else" === Hx) {
          const xx = Kx[Kx.length - 1];
          if (!xx) throw new Error(`#${Hx} without #if`);
          const rx = !xx.taken && ("else" === Hx || wH(Sx, Ox));
          xx.active = xx.parentActive && rx, xx.taken = xx.taken || rx
        } else if ("endif" === Hx) {
          if (!Kx.pop()) throw new Error("#endif without #if")
        } else if (hx()) {
          const [xx, ...rx] = Sx.split(/\s+/);
          "undef" === Hx ? Ox.delete(xx) : Ox.set(xx, !rx.length || rx.join(" ")), Jx()
        }
      }
      if (Kx.length) throw new Error("Unterminated #if");
      return rx.join("\n")
    }

    function VH(xx, Hx, Ox) {
      return xx.replace(Hx, (xx => {
        const Hx = Ox.get(xx);
        return "string" === typeof Hx ? Hx : xx
      }))
    }

    function wH(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = xx.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== Ox ? Ox : [];
      let Kx = 0;
      const hx = () => rx[Kx],
        cx = () => rx[Kx++],
        Jx = xx => {
          const Ox = /^\d/.test(xx) ? xx : Hx.get(xx);
          return "string" === typeof Ox ? parseInt(Ox) : Number.NaN
        },
        tx = () => {
          const xx = cx();
          if ("!" === xx) return !tx();
          if ("(" === xx) {
            const xx = Dx();
            return cx(), xx
          }
          if ("defined" === xx) {
            const xx = "(" === hx();
            xx && cx();
            const Ox = cx();
            return xx && cx(), Hx.has(Ox)
          }
          const Ox = hx();
          if ("==" === Ox || "!=" === Ox || ">" === Ox || "<" === Ox || ">=" === Ox || "<=" === Ox) {
            cx();
            const Hx = Jx(xx),
              rx = Jx(cx());
            if (Number.isNaN(Hx) || Number.isNaN(rx)) return !1;
            switch (Ox) {
              case "==":
                return Hx === rx;
              case "!=":
                return Hx !== rx;
              case ">":
                return Hx > rx;
              case "<":
                return Hx < rx;
              case ">=":
                return Hx >= rx;
              default:
                return Hx <= rx
            }
          }
          return Hx.has(xx)
        },
        Sx = () => {
          let xx = tx();
          for (;
            "&&" === hx();) {
            cx();
            const Hx = tx();
            xx = xx && Hx
          }
          return xx
        },
        Dx = () => {
          let xx = Sx();
          for (;
            "||" === hx();) {
            cx();
            const Hx = Sx();
            xx = xx || Hx
          }
          return xx
        },
        ox = Dx();
      if (Kx !== rx.length) throw new Error(`Cannot evaluate #if ${xx}`);
      return ox
    }
    var BH = Ox(39682),
      ZH = Ox(39778),
      gH = Ox(39781),
      CH = Ox(38629),
      kH = Ox(41144);
    const yH = 32,
      vH = [10, 3, 10],
      xO = [21, 7, 21],
      HO = xO[0] * xO[1] * xO[2],
      OO = 0,
      rO = 1,
      KO = 2,
      hO = 3,
      cO = 64,
      JO = 512,
      tO = 4 * HO,
      SO = 1536,
      DO = tO + HO * SO,
      oO = 1073741824,
      iO = DO + 1;

    function XO(xx, Hx) {
      const Ox = xx % Hx;
      return Ox < 0 ? Ox + Hx : Ox
    }

    function IO(xx, Hx, Ox) {
      return rx = XO(xx, xO[0]), Kx = XO(Hx, xO[1]), hx = XO(Ox, xO[2]), rx + xO[0] * (Kx + xO[1] * hx);
      var rx, Kx, hx
    }

    function jO(xx, Hx, Ox) {
      return xx + 8 * (Hx + 8 * Ox)
    }

    function NO(xx, Hx, Ox) {
      return xx + 4 * (Hx + 4 * Ox)
    }
    const AO = 65535,
      fO = 0,
      TO = 1,
      aO = 2,
      PO = 3;

    function zO(xx) {
      return Math.ceil(xx * xx / 32)
    }
    const WO = 8192,
      YO = 1 << 18,
      FO = 65536,
      uO = 294912,
      dO = 128,
      GO = 4096,
      bO = 16,
      MO = 16385,
      QO = 81921,
      mO = 147457,
      sO = 4194304;
    const nO = [0, 0, 0],
      lO = [0, 0, 0];

    function eO(xx, Hx, Ox, rx) {
      ! function(xx, Hx, Ox) {
        const [rx, Kx, hx] = [xx[0], xx[1], xx[2]];
        let cx, Jx, tx;
        Math.abs(Kx) < .99 ? (cx = hx, Jx = 0, tx = -rx) : (cx = -Kx, Jx = rx, tx = 0);
        const Sx = Math.hypot(cx, Jx, tx);
        Hx[0] = cx / Sx, Hx[1] = Jx / Sx, Hx[2] = tx / Sx, Ox[0] = Kx * Hx[2] - hx * Hx[1], Ox[1] = hx * Hx[0] - rx * Hx[2], Ox[2] = rx * Hx[1] - Kx * Hx[0]
      }(rx, nO, lO);
      const Kx = 1 / 32;
      for (const [hx, cx] of [
          [0, nO],
          [4, lO]
        ]) {
        for (let Ox = 0; Ox < 3; Ox++) xx[Hx + hx + Ox] = cx[Ox] * Kx;
        xx[Hx + hx + 3] = -(cx[0] * Ox[0] + cx[1] * Ox[1] + cx[2] * Ox[2]) * Kx
      }
    }
    class pO {
      constructor() {
        this.words = new Uint32Array(mO), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      qo(xx, Hx) {
        this.parts = 0, this.refs = 0, this.view = xx, this.viewAt = Hx;
        const Ox = xx[Hx + 1] * xx[Hx + 6] - xx[Hx + 2] * xx[Hx + 5],
          rx = xx[Hx + 2] * xx[Hx + 4] - xx[Hx] * xx[Hx + 6],
          Kx = xx[Hx] * xx[Hx + 5] - xx[Hx + 1] * xx[Hx + 4],
          hx = Math.hypot(Ox, rx, Kx) || 1;
        this.light[0] = Ox / hx, this.light[1] = rx / hx, this.light[2] = Kx / hx
      }
      add(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= GO || ! function(xx, Hx, Ox) {
            const rx = xx[Hx],
              Kx = xx[Hx + 1],
              hx = xx[Hx + 2],
              cx = xx[Hx + 3],
              Jx = xx[Hx + 4],
              tx = xx[Hx + 5],
              Sx = xx[Hx + 6],
              Dx = xx[Hx + 7],
              ox = xx[Hx + 8],
              ix = xx[Hx + 9],
              Xx = xx[Hx + 10],
              Ix = xx[Hx + 11],
              jx = xx[Hx + 12],
              Nx = xx[Hx + 13],
              Ax = xx[Hx + 14],
              fx = xx[Hx + 15],
              Tx = rx * tx - Kx * Jx,
              ax = rx * Sx - hx * Jx,
              Px = rx * Dx - cx * Jx,
              zx = Kx * Sx - hx * tx,
              Wx = Kx * Dx - cx * tx,
              Yx = hx * Dx - cx * Sx,
              Fx = ox * Nx - ix * jx,
              ux = ox * Ax - Xx * jx,
              dx = ox * fx - Ix * jx,
              Gx = ix * Ax - Xx * Nx,
              bx = ix * fx - Ix * Nx,
              Mx = Xx * fx - Ix * Ax,
              Qx = Tx * Mx - ax * bx + Px * Gx + zx * dx - Wx * ux + Yx * Fx;
            if (!(Math.abs(Qx) > 1e-12)) return !1;
            const mx = 1 / Qx;
            return Ox[0] = (tx * Mx - Sx * bx + Dx * Gx) * mx, Ox[1] = (hx * bx - Kx * Mx - cx * Gx) * mx, Ox[2] = (Nx * Yx - Ax * Wx + fx * zx) * mx, Ox[3] = (Xx * Wx - ix * Yx - Ix * zx) * mx, Ox[4] = (Sx * dx - Jx * Mx - Dx * ux) * mx, Ox[5] = (rx * Mx - hx * dx + cx * ux) * mx, Ox[6] = (Ax * Px - jx * Yx - fx * ax) * mx, Ox[7] = (ox * Yx - Xx * Px + Ix * ax) * mx, Ox[8] = (Jx * bx - tx * dx + Dx * Fx) * mx, Ox[9] = (Kx * dx - rx * bx - cx * Fx) * mx, Ox[10] = (jx * Wx - Nx * Px + fx * Tx) * mx, Ox[11] = (ix * Px - ox * Wx - Ix * Tx) * mx, Ox[12] = (tx * ux - Jx * Gx - Sx * Fx) * mx, Ox[13] = (rx * Gx - Kx * ux + hx * Fx) * mx, Ox[14] = (Nx * ax - jx * zx - Ax * Tx) * mx, Ox[15] = (ox * zx - ix * ax + Xx * Tx) * mx, !0
          }(Hx, Ox, this.inverse)) return;
        const {
          view: rx,
          viewAt: Kx
        } = this, hx = Ox;
        let cx = 1 / 0,
          Jx = 1 / 0,
          tx = -1 / 0,
          Sx = -1 / 0,
          Dx = -1 / 0;
        const [ox, ix, Xx] = this.light;
        for (let Px = 0; Px < 8; Px++) {
          const Ox = 1 & Px ? xx.hi[0] : xx.lo[0],
            Ix = 2 & Px ? xx.hi[1] : xx.lo[1],
            jx = 4 & Px ? xx.hi[2] : xx.lo[2],
            Nx = Ox * Hx[hx] + Ix * Hx[hx + 4] + jx * Hx[hx + 8] + Hx[hx + 12],
            Ax = Ox * Hx[hx + 1] + Ix * Hx[hx + 5] + jx * Hx[hx + 9] + Hx[hx + 13],
            fx = Ox * Hx[hx + 2] + Ix * Hx[hx + 6] + jx * Hx[hx + 10] + Hx[hx + 14],
            Tx = rx[Kx] * Nx + rx[Kx + 1] * Ax + rx[Kx + 2] * fx + rx[Kx + 3],
            ax = rx[Kx + 4] * Nx + rx[Kx + 5] * Ax + rx[Kx + 6] * fx + rx[Kx + 7];
          cx = Math.min(cx, Tx), Jx = Math.min(Jx, ax), tx = Math.max(tx, Tx), Sx = Math.max(Sx, ax), Dx = Math.max(Dx, ox * Nx + ix * Ax + Xx * fx)
        }
        if (tx < -1 || Sx < -1 || cx >= 1 || Jx >= 1) return;
        const Ix = this.parts++,
          jx = this.rects;
        jx[4 * Ix] = EO(cx), jx[4 * Ix + 1] = EO(Jx), jx[4 * Ix + 2] = EO(tx), jx[4 * Ix + 3] = EO(Sx);
        const Nx = this.inverse,
          {
            cell: Ax,
            dims: fx,
            lo: Tx
          } = xx,
          ax = QO + Ix * bO;
        for (let Px = 0; Px < 3; Px++) this.floats[ax + 4 * Px] = Nx[Px] / Ax, this.floats[ax + 4 * Px + 1] = Nx[4 + Px] / Ax, this.floats[ax + 4 * Px + 2] = Nx[8 + Px] / Ax, this.floats[ax + 4 * Px + 3] = (Nx[12 + Px] - Tx[Px]) / Ax;
        this.words[ax + 12] = xx.at, this.floats[ax + 13] = Dx + .001 * (1 + Math.abs(Dx)), this.words[ax + 14] = fx[0] | fx[1] << 8 | fx[2] << 16
      }
      finish() {
        const xx = dO,
          {
            counts: Hx,
            rects: Ox,
            words: rx
          } = this;
        Hx.fill(0);
        let Kx = 0,
          hx = 0;
        for (; hx < this.parts; hx++) {
          const rx = 4 * hx,
            cx = (Ox[rx + 2] - Ox[rx] + 1) * (Ox[rx + 3] - Ox[rx + 1] + 1);
          if (Kx + cx > 65536) break;
          Kx += cx;
          for (let Kx = Ox[rx + 1]; Kx <= Ox[rx + 3]; Kx++)
            for (let hx = Ox[rx]; hx <= Ox[rx + 2]; hx++) Hx[Kx * xx + hx]++
        }
        let cx = 0;
        for (let tx = 0; tx < 16384; tx++) rx[tx] = cx, cx += Hx[tx], Hx[tx] = rx[tx];
        rx[16384] = cx;
        for (let tx = 0; tx < hx; tx++) {
          const Kx = 4 * tx;
          for (let hx = Ox[Kx + 1]; hx <= Ox[Kx + 3]; hx++)
            for (let cx = Ox[Kx]; cx <= Ox[Kx + 2]; cx++) rx[MO + Hx[hx * xx + cx]++] = tx
        }
        const Jx = this.floats;
        for (let tx = 0; tx < 16384; tx++) {
          const xx = MO + rx[tx],
            Hx = xx + Math.min(rx[tx + 1] - rx[tx], 64);
          for (let Ox = xx + 1; Ox < Hx; Ox++) {
            const Hx = rx[Ox],
              Kx = Jx[81934 + Hx * bO];
            let hx = Ox - 1;
            for (; hx >= xx && Jx[81934 + rx[hx] * bO] < Kx; hx--) rx[hx + 1] = rx[hx];
            rx[hx + 1] = Hx
          }
        }
        this.refs = Kx
      }
    }

    function EO(xx) {
      return Math.min(127, Math.max(0, Math.floor((.5 * xx + .5) * dO)))
    }

    function RO(xx, Hx, Ox, rx, Kx) {
      for (let hx = 0; hx < 4; hx++)
        for (let cx = 0; cx < 4; cx++) Kx[4 * hx + cx] = xx[Hx + 4 * hx] * Ox[rx + cx] + xx[Hx + 4 * hx + 1] * Ox[rx + 4 + cx] + xx[Hx + 4 * hx + 2] * Ox[rx + 8 + cx] + xx[Hx + 4 * hx + 3] * Ox[rx + 12 + cx]
    }

    function UO(xx, Hx, Ox, rx, Kx) {
      const hx = xx[0] - Hx,
        cx = xx[1] - Ox,
        Jx = xx[2] - rx,
        tx = xx[3] - Hx,
        Sx = xx[4] - Ox,
        Dx = xx[5] - rx,
        ox = xx[6] - Hx,
        ix = xx[7] - Ox,
        Xx = xx[8] - rx;
      if (Math.min(hx, tx, ox) > Kx || Math.max(hx, tx, ox) < -Kx) return !1;
      if (Math.min(cx, Sx, ix) > Kx || Math.max(cx, Sx, ix) < -Kx) return !1;
      if (Math.min(Jx, Dx, Xx) > Kx || Math.max(Jx, Dx, Xx) < -Kx) return !1;
      const Ix = tx - hx,
        jx = Sx - cx,
        Nx = Dx - Jx,
        Ax = ox - tx,
        fx = ix - Sx,
        Tx = Xx - Dx,
        ax = jx * Tx - Nx * fx,
        Px = Nx * Ax - Ix * Tx,
        zx = Ix * fx - jx * Ax;
      if (Math.abs(ax * hx + Px * cx + zx * Jx) > Kx * (Math.abs(ax) + Math.abs(Px) + Math.abs(zx))) return !1;
      const Wx = [Ix, jx, Nx, Ax, fx, Tx, hx - ox, cx - ix, Jx - Xx];
      for (let Yx = 0; Yx < 3; Yx++) {
        const xx = Wx[3 * Yx],
          Hx = Wx[3 * Yx + 1],
          Ox = Wx[3 * Yx + 2];
        for (let rx = 0; rx < 3; rx++) {
          const Ix = 0 === rx ? 0 : 1 === rx ? Ox : -Hx,
            jx = 0 === rx ? -Ox : 1 === rx ? 0 : xx,
            Nx = 0 === rx ? Hx : 1 === rx ? -xx : 0,
            Ax = Ix * hx + jx * cx + Nx * Jx,
            fx = Ix * tx + jx * Sx + Nx * Dx,
            Tx = Ix * ox + jx * ix + Nx * Xx,
            ax = Kx * (Math.abs(Ix) + Math.abs(jx) + Math.abs(Nx));
          if (Math.min(Ax, fx, Tx) > ax || Math.max(Ax, fx, Tx) < -ax) return !1
        }
      }
      return !0
    }
    const qO = new Float32Array(1);
    new Uint32Array(qO.buffer);
    var LO = Ox(41153);

    function VO(xx) {
      const [Hx, Ox, rx] = LO.o;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${xx.group}) @binding(${xx.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Hx-1}, ${Ox-1}, ${rx-1});\n}\n`
    }

    function wO(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Kx, hx, cx] = xO, [Jx, tx, Sx] = vH, Dx = Math.log2(yH), ox = rx ? "var<private> bloxdSpCrossed: bool;\n" : "", ix = rx ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${xx.group}) @binding(${xx.aX}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${xx.group}) @binding(${xx.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${Ox?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${ox}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${TO}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${aO}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${Ox?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${PO}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${Kx}, ${hx}, ${cx});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${Kx} * (s.y + ${hx} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Jx}, ${tx}, ${Sx}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Dx}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${hO}u) {\n\t\treturn named && state == ${KO}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${tO}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${DO}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Hx?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Hx?`\t\tif (exits && step > 0 && step % ${gO} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Dx}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${OO}u || kind == ${rO}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${KO}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${tO}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${ix}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const BO = {
      group: 0,
      uniform: 0,
      aX: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function ZO() {
      const xx = BO;
      return `${VO(xx)}${wO(xx,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${LO.c}>,\n}\n@group(${xx.group}) @binding(${xx.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${xx.group}) @binding(${xx.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${LO.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${LO.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${LO.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const gO = 2;
    const CO = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function kO(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const rx = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Hx.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        Kx = "trace" === Ox || "lit" === Ox,
        hx = "maskEdge" === Ox ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        cx = Kx ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Hx.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Hx.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===Ox?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${hx};\n`;
      return `${rx}${xx.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Kx?function(){const[xx,Hx,Ox]=LO.o;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${xx}.0, ${Hx}.0, ${Ox}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${cx}}\n`:""}${xx.airShadow?`fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Hx.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Hx.renderOffset});\n}\n`:""}`
    }
    const yO = "bloxdSpOwnTexture";

    function vO(xx) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${xx.texture}) - 1u)))`
    }
    const xr = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${MH.i.map((xx=>{let[Hx,Ox]=xx;return`\tbloxdSpOut.${Hx} = (bloxdSpWord & ${Ox}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Hr(xx) {
      return `bloxdSpFlags(${xx})`
    }
    const Or = `${CH.j}.eyePosition`;

    function rr(xx, Hx, Ox, rx, Kx) {
      const hx = xx.indexOf(Hx);
      if (hx < 0 || xx.indexOf(Hx, hx + 1) >= 0) throw new Error(`Lite's ${Kx} program changed at the shader pack ${rx} hook: ${hx<0?"no":"more than one"} anchor (lite/${Kx}ShaderPack.ts)`);
      return xx.slice(0, hx) + Ox + xx.slice(hx + Hx.length)
    }

    function Kr(xx) {
      return xx.sunShadow || xx.airShadow
    }

    function hr(xx, Hx) {
      return Hx && Kr(xx)
    }
    const cr = {
      group: CH.g,
      ...CH.r
    };

    function Jr(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!Kr(xx)) return "";
      if (Hx) {
        const Hx = cr,
          Kx = "trace" === Ox || "lit" === Ox;
        let hx = "";
        xx.sunShadow && (hx = Kx ? `${wO(Hx,!0,"lit"===Ox)}${rx=Hx,`@group(${rx.group}) @binding(${rx.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${rx.group}) @binding(${rx.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(xx, Hx, Ox) {
          const rx = `@group(${xx}) @binding(${Hx}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return Ox ? `${rx}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${CO}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((xx=>`\t{\n\t\tlet o = vec2i(${xx});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : rx
        }(Hx.group, CH.t, "maskEdge" === Ox));
        const cx = {
          shadowDirection: `${CH.j}.shadowDirection`,
          renderOffset: `${CH.j}.renderOffset`,
          eyePosition: `${CH.j}.eyePosition`
        };
        return `${VO(Hx)}${hx}${function(xx){const[Hx,Ox,rx]=LO.o;return`@group(${xx.group}) @binding(${xx.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${xx.group}) @binding(${xx.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Hx}.0, ${Ox}.0, ${rx}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Hx)}${kO(xx,cx,Ox)}`
      }
      var rx;
      return `${xx.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${xx.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function tr(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Hx) return "";
      const hx = (cx = "fragmentInputs.vPositionW", Jx = xx.sunShadow ? {
        normal: Ox,
        flags: rx
      } : null, `\n\tbloxdSpShadowPosition = ${cx};\n${Jx?`\tbloxdSpShadowNormal = normalize(${Jx.normal});\n\tbloxdSpShadowEmissive = (${Jx.flags} & ${MH.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Jx.flags} & ${MH.l}u) != 0u;\n`:""}`);
      var cx, Jx;
      return xx.sunShadow && ("mask" === Kx || "maskEdge" === Kx) ? `${hx}${tx="fragmentInputs.position",Sx="maskEdge"===Kx,`\n\tbloxdSpShadowPixel = vec2i(${tx}.xy);\n${Sx?`\tbloxdSpShadowZ = ${tx}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${tx}.z), dpdy(${tx}.z));\n`:""}`}` : hx;
      var tx, Sx
    }
    const Sr = "bloxdSpTextureRotation",
      Dr = "bloxdSpTextureLayers",
      or = `@group(${CH.g}) @binding(${CH.x}) var<storage, read> ${Dr}: array<u32>;\n`;

    function ir(xx) {
      return `\tvertexOutputs.vPackTexture = ${Dr}[min(u32(${xx}), arrayLength(&${Dr}) - 1u)];\n`
    }

    function Xr(xx) {
      return void 0 !== xx.uv
    }

    function Ir(xx) {
      if (!xx) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
      if (Xr(xx)) return function(xx) {
        const {
          texture: Hx,
          cells: Ox,
          layers: rx
        } = xx, Kx = `textureDimensions(${Hx}, bloxdSpLevel)`, hx = Ox ? `max(vec2u(vec2f(${Kx}) / ${Ox}), vec2u(1u))` : Kx, cx = Ox ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${hx};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${Ox}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${Ox}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Hx}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${Kx} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${hx};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Hx}, bloxdSpAt, bloxdSpLevel);\n}\n`;
        let Jx;
        if (Ox)
          if (1 === rx.length) Jx = `\treturn bloxdSpOwnTexel(${rx[0]}, bloxdSpUv, bloxdSpLevel);\n`;
          else {
            const xx = rx.length - 1;
            Jx = `\tvar bloxdSpColour = bloxdSpOwnTexel(${rx[xx]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
            for (let Hx = xx - 1; Hx >= 0; Hx--) Jx += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${rx[Hx]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
            Jx += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
          }
        else Jx = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
        return `${xx.id?`var<private> ${yO}: u32;\n`:""}${cx}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${vO(xx)};\n\treturn ${hx};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${xx.id?yO:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${vO(xx)};\n${Jx}}\n`
      }(xx);
      const Hx = xx,
        Ox = xx => {
          const Ox = xx > 0 ? `bloxdSpLayer - ${Hx.layers*xx}u` : "bloxdSpLayer";
          return `return textureSampleLevel(textureAtlas${xx}, ${Hx.sampler}, bloxdSpTurned, ${Ox}, round(bloxdSpMipLevel));`
        };
      let rx = "";
      for (let hx = 0; hx < Hx.count - 1; hx++) rx += `\tif (bloxdSpLayer < ${Hx.layers*(hx+1)}u) {\n\t\t${Ox(hx)}\n\t}\n`;
      const Kx = Hx.frame ? `${Hx.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
      return `var<private> ${Sr}: u32;\n${or}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Sr} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Sr} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Sr} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${Kx}${rx}\t${Ox(Hx.count-1)}\n}\n`
    }

    function jr(xx, Hx, Ox) {
      return !!xx.surface && "bloxdDefaultSurface" !== xx.surface && function(xx, Hx) {
        return "liquid" === Hx || !xx
      }(Hx, Ox)
    }

    function Nr(xx, Hx) {
      return xx.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Hx.vertexLocalPosition}, ${Hr(Hx.vertexFlags)});\n\t\tlet bloxdSpVertex = ${xx.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
    }

    function Ar(xx, Hx, Ox, rx, Kx) {
      if (!xx.surface) return "";
      const hx = (xx, Hx) => `\n\tlet bloxdSpTexelUV = ${xx};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Hx}) - 1u));`;
      let cx = "",
        Jx = "0u, 0u, vec2f(0.0), 0.0";
      const tx = rx && Xr(rx) ? rx : null,
        Sx = rx && !Xr(rx) ? rx : null;
      if (tx) {
        cx = `${tx.id?`\n\tlet bloxdSpTexture = ${tx.id};\n\t${yO} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${tx.uv};${hx(function(xx,Hx){var Ox;return`${null!==(Ox=xx.levelUv)&&void 0!==Ox?Ox:xx.cells?`${Hx} / ${xx.cells}`:Hx} * vec2f(textureDimensions(${xx.texture}))`}(tx,"bloxdSpUv"),tx.texture)}`, Jx = (tx.id ? `${yO}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
      } else Sx && (cx = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${Sr} = bloxdSpTexture >> 16u;${hx(`fragmentInputs.vMainUV1 * ${(0,BH.vb)(Sx.width)}`,"textureAtlas0")}`, Jx = `bloxdSpTexture & 0xffffu, ${Sr}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
      const Dx = Kx.overlayColour,
        ox = Dx ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
        ix = "bloxdDefaultSurface" !== xx.surface || Dx ? `\n\tbaseColor = vec4f(${ox}, baseColor.a);` : "",
        Xx = jr(xx, Hx, Ox) ? `\n\t${Kx.alphaOut} = bloxdSpSurface.alpha;` : "";
      return `${cx}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Kx.alpha}, ${Kx.enchantTier}, ${Kx.enchantColour}, ${Kx.enchantSpeed}, ${null!==Dx&&void 0!==Dx?Dx:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Kx.normal}, ${Kx.localPosition}, ${Hr(Kx.flags)}, ${Jx});\n\tlet bloxdSpSurface = ${xx.surface}(bloxdSpSurfaceIn);${ix}${Xx}\n`
    }
    const fr = "bloxdSpLightIn";

    function Tr(xx, Hx, Ox, rx) {
      if (!xx.light) return "";
      const {
        lambert: Kx,
        diffuse: hx,
        emissive: cx,
        ambient: Jx,
        fogColour: tx,
        fogAlpha: Sx,
        normal: Dx,
        glow: ox
      } = rx, ix = [`${BH.l}.rgb`, `${BH.l}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", BH.h], Xx = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

      function Ix(xx, Hx) {
        return null === ox ? xx : `mix(${xx}, ${Hx}, ${ox})`
      }
      const jx = (Hx ? ix.map(((xx, Hx) => Ix(xx, Xx[Hx]))) : Xx).join(", "),
        Nx = Ox ? Ix(Kx, "0.0") : "0.0";
      return `\tvar ${fr} = BloxdLightIn(vec3f(0.0), ${Nx}, ${hx}, ${Ix(cx,"vec3f(1.0)")}, ${Jx}, ${jx}, ${tx}, ${Sx}, fragmentInputs.vPositionW, ${Dx}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${fr}.litColour = bloxdLitColour(bloxdSpSurface, ${fr});\n`
    }

    function ar(xx) {
      return xx.light ? `\n\t{\n\t\tlet bloxdSpLight = ${xx.light}(bloxdSpSurface, ${fr});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
    }
    const Pr = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
      zr = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
      Wr = "\treturn color;\n}",
      Yr = {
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
    const Fr = Object.freeze({});

    function ur(xx) {
      var Hx;
      return !(null === (Hx = (0, kH.h)(xx)) || void 0 === Hx || !Hx.sceneDepth)
    }

    function dr(xx) {
      const Hx = (0, kH.h)(xx);
      return !!Hx && jr(Hx.hooks, Hx.strict, Hx.program)
    }

    function Gr(xx, Hx, Ox, rx) {
      return rr(xx, Hx, Ox, rx, "terrain")
    }

    function br(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
      const hx = function(xx) {
          return (0, kH.e)(xx.packVariant, xx.liquid ? "liquid" : "terrain")
        }(xx),
        {
          hooks: cx
        } = hx,
        Jx = hr(hx, rx),
        tx = "edge" === Kx ? "maskEdge" : "plain" === Kx ? "mask" : "trace",
        Sx = Nr(cx, Yr);
      Sx && (Hx = Gr(Hx, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${Sx}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
      const Dx = "atlas" === xx.texture ? {
          count: xx.atlasCount,
          layers: xx.atlasLayers,
          width: xx.Mxx,
          sampler: "atlasSampler",
          frame: xx.animated ? Ox : null
        } : null,
        ox = `${hx.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${tr(hx,Jx,Yr.normal,Yr.flags,tx)}${Ar(cx,hx.strict,hx.program,Dx,Yr)}`;
      ox && (Hx = Gr(Hx, Pr, `${Pr.slice(0,-1)}${ox}`, "surface"));
      const ix = ar(cx);
      return ix && (Hx = Gr(Hx, zr, `${Tr(cx,xx.lighting,xx.dirLightCount>0,Yr)}${zr}`, "light input"), Hx = Gr(Hx, Wr, `${ix.slice(1)}${Wr}`, "light")), `${(0,CH.A)()}${hx.sceneDepth?`@group(${CH.g}) @binding(${CH.q}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${Or};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Jr(hx,Jx,tx)}${Ir(Dx)}${xr}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${hx.code}${Hx}`
    }
    const Mr = zx.b.WGSL;

    function Qr(xx) {
      return void 0 !== xx.packVariant
    }
    const mr = {
        dtx: 0,
        Gtx: 4,
        btx: 8,
        Mtx: 12,
        fogInfos: 16,
        fogColour: 20,
        outputHeight: 23,
        sceneAmbient: 24,
        dirLights: 28,
        aoLevels: 44
      },
      sr = mr.aoLevels + 4,
      nr = {
        diffuse: 0,
        ambientAndCutoff: 4,
        emissiveAndLevel: 8,
        anim: 12
      },
      lr = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
      er = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
      pr = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
      Er = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
      Rr = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
      Ur = {
        position: 0,
        normal: 1,
        color: 2,
        uv: 3,
        packedLight: 5,
        blockFlagWords: 7
      },
      qr = 0,
      Lr = 3,
      Vr = 4,
      wr = 5,
      Br = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${ZH.c}, ${ZH.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${ZH.c}, ${ZH.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
      Zr = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((xx=>gH.b>>xx&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
    const gr = {
      xi: "material.anim.x",
      stride: "material.anim.y",
      count: "material.anim.z",
      perTexture: xx => `animDataPerTex[${xx}]`
    };

    function Cr(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gr;
      return `\n\tlet atlasIdxIn = ${xx};\n\tlet animTick = ${Ox.xi};\n\tlet animTickStride = ${Ox.stride};\n\tlet numAnimTextures = ${Ox.count};\n\t${(0,Wx.f)(zx.b.WGSL,Ox.perTexture)}\n\t${Hx}animLayer;\n`
    }

    function kr(xx) {
      const Hx = (Hx, Ox) => {
        const rx = Hx > 0 ? `fragmentInputs.texAtlasIndex - ${xx.atlasLayers.toFixed(1)} * ${Hx.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
        return `${Ox?"textureSampleLevel":"textureSample"}(textureAtlas${Hx}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${rx}))${Ox?", atlasLod":""})`
      };
      if (1 === xx.atlasCount) return `baseColor = ${Hx(0,!1)};`;
      let Ox = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,BH.vb)(xx.Mxx)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
      for (let rx = 0; rx < xx.atlasCount; rx++) {
        const Kx = xx.atlasLayers * (rx + 1) - .5;
        Ox += `${rx>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,BH.vb)(Kx)}) {\n\t\tbaseColor = ${Hx(rx,!0)};\n\t}`
      }
      return Ox
    }

    function yr(xx) {
      return `terrain-${xx.texture}${"atlas"===xx.texture?xx.atlasCount:""}${xx.animated?"-anim":""}${xx.alphaTest?"-test":""}${xx.lighting?"-lit":""}-dir${xx.dirLightCount}${xx.packed?"-packed":""}${Qr(xx)?`-sp${xx.packVariant}`:""}${xx.liquid?"-liquid":""}${xx.resting?"-rest":""}`
    }

    function vr(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      const rx = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
        const Ox = "none" !== xx.texture,
          rx = "atlas" === xx.texture,
          Kx = xx.dirLightCount > 0,
          hx = Qr(xx);
        if (xx.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${xx.dirLightCount}`);
        let cx = 1,
          Jx = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
        if (rx) {
          xx.animated && (Jx += `@group(2) @binding(${cx++}) var<storage, read> animDataPerTex: array<f32>;\n`), Jx += `@group(2) @binding(${cx++}) var atlasSampler: sampler;\n`;
          for (let Hx = 0; Hx < xx.atlasCount; Hx++) Jx += `@group(2) @binding(${cx++}) var textureAtlas${Hx}: texture_2d_array<f32>;\n`
        } else "single" === xx.texture && (Jx += `@group(2) @binding(${cx++}) var diffuseSamplerSampler: sampler;\n`, Jx += `@group(2) @binding(${cx++}) var diffuseSampler: texture_2d<f32>;\n`);
        const tx = function(xx) {
            const Hx = Ur,
              Ox = "none" !== xx.texture,
              rx = "atlas" === xx.texture,
              Kx = Qr(xx),
              hx = xx.dirLightCount > 0;
            return xx.packed ? {
              declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${Ox?"uv: vec2f,":""}\n\t${rx?"texAtlasIndices: f32,":""}\n\t${xx.lighting?"aPackedLightLevels: f32,":""}\n\t${Kx?"blockFlagWords: vec2u,":""}\n}\n${Br}\n${Zr}\n${"single"===xx.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
              parameter: "packedInputs: PackedVertexInputs",
              decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${Ox?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===xx.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${rx?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${xx.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${Kx?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${hx?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
            } : {
              declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Hx.position}) position: vec3f,\n\t@location(${Hx.normal}) normal: vec4f,\n\t@location(${Hx.color}) color: vec4f,\n\t${Ox?`@location(${Hx.uv}) uv: vec2f,`:""}\n\t${xx.lighting?`@location(${Hx.packedLight}) aPackedLightLevels: f32,`:""}\n\t${Kx?`@location(${Hx.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
              parameter: "vertexInputs: VertexInputs",
              decode: hx ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
            }
          }(xx),
          Sx = `\n${pr}\n${lr}\n${er}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Jx}\n${NH}\n${tx.declarations}\nstruct Varyings {\n\t${"none"===Hx?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${xx.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${Kx?"@location(5) vTerrainLambert: f32,":""}\n\t${Ox?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${rx?"@location(7) texAtlasIndex: f32,":""}\n\t${xx.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${hx?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${hx&&rx?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${xx.resting?"":(0,BH.s)(Mr)}\n${Rr}\n\n@vertex\nfn mainVertex(${tx.parameter}) -> Varyings {\n\t${tx.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${hx?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${MH.e.placed}u;`:""}\n\t${hx&&rx?ir("vertexInputs.texAtlasIndices").trim():""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${xx.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${Ox?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${rx?function(xx){return xx?Cr("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(xx.animated):""}\n\t${"single"===xx.texture&&xx.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,BH.cb)(Mr)}\n\t${(0,BH.K)(Mr,xx.dirLightCount)}\n\t${Kx?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${xx.resting?"":Er}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${rx?kr(xx):""}\n\t${"single"===xx.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Ox?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${xx.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${Kx?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${jH}));\n\t${Qr(xx)?(0,BH.ob)(zx.b.WGSL):(0,BH.S)(Mr)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
          Dx = new Set;
        xx.lighting && Dx.add("BLOXD_LIGHTING");
        Kx && Dx.add("BLOXD_TERRAIN_DIRECTIONAL");
        return LH(Sx, new Map([...Dx].map((xx => [xx, !0]))))
      }(xx, Ox);
      if (!Qr(xx)) return rx;
      const Kx = br(xx, rx, Cr, Hx, Ox);
      return "none" === Ox ? Kx : `${Kx}${function(xx){const Hx="none"!==xx.texture&&xx.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${xx.resting?"":Er}\n\t${xx.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Hx&&"atlas"===xx.texture?kr(xx):""}\n\t${Hx&&"single"===xx.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Hx?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${MH.e.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(xx)}`
    }
    const xK = new Map([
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

    function HK(xx, Hx) {
      const Ox = new Map;
      let rx = 0;
      const Kx = [],
        hx = [],
        cx = [];
      for (const Sx of Hx) {
        var Jx, tx;
        const Hx = null !== (Jx = Sx.type.trim().split(/\s+/).pop()) && void 0 !== Jx ? Jx : Sx.type,
          Dx = xK.get(Hx);
        if (!Dx) throw new Error(`Lite: no uniform layout for ${Sx.name}: ${Sx.type}`);
        const ox = null !== (tx = Sx.arraySize) && void 0 !== tx ? tx : 0,
          ix = ox ? 4 : Dx.align;
        rx = Math.ceil(rx / ix) * ix;
        const Xx = ox ? 4 * Math.ceil(Dx.floats / 4) : Dx.floats;
        if (Ox.set(Sx.name, {
            offset: rx,
            floats: Dx.floats,
            arraySize: ox,
            stride: Xx
          }), ox && Dx.floats <= 2) {
          const Hx = `${xx}_${cx.length}_strided`;
          hx.push(`struct ${Hx} {\n\t@size(16) el: ${Dx.wgsl},\n}`), cx.push(Sx.name), Kx.push(`\t@align(16) ${Sx.name}: array<${Hx}, ${ox}>,`)
        } else ox ? Kx.push(`\t@align(16) ${Sx.name}: array<${Dx.wgsl}, ${ox}>,`) : Kx.push(`\t${Sx.name}: ${Dx.wgsl},`);
        rx += ox ? Xx * ox : Dx.floats
      }
      return {
        slots: Ox,
        floats: Math.max(4, 4 * Math.ceil(rx / 4)),
        wgsl: `${hx.join("\n")}\nstruct ${xx} {\n${Kx.join("\n")}\n}\n`,
        stridedArrays: cx
      }
    }
    const OK = [{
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
      rK = [{
        name: "vOpacityInfos",
        type: "vec2"
      }, {
        name: "opacityMatrix",
        type: "mat4"
      }],
      KK = [{
        name: "vEmissiveInfos",
        type: "vec2"
      }, {
        name: "emissiveMatrix",
        type: "mat4"
      }];

    function hK(xx, Hx) {
      return `#if defined(${xx}) && ${xx}DIRECTUV == 0\nvarying v${Hx}UV: vec2f;\n#endif`
    }

    function cK(xx, Hx, Ox) {
      return `#if defined(${xx}) && ${xx}DIRECTUV == 0\nif (uniforms.v${Hx}Infos.x==0.)\n{vertexOutputs.v${Hx}UV= (uniforms.${Ox}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Hx}UV= (uniforms.${Ox}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
    }

    function JK(xx, Hx, Ox) {
      return `#ifdef ${xx}\n#if ${xx}DIRECTUV == 1\n#define v${Hx}UV vMainUV1\n#elif ${xx}DIRECTUV == 2\n#define v${Hx}UV vMainUV2\n#else\nvarying v${Hx}UV: vec2f;\n#endif\nvar ${Ox}SamplerSampler: sampler;\nvar ${Ox}Sampler: texture_2d<f32>;\n#endif`
    }
    const tK = {
        lights: 0,
        lightStride: 12,
        fogInfos: 96,
        fogColour: 100,
        outputHeight: 103,
        animTick: 104,
        timeMs: 105
      },
      SK = 256,
      DK = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
      oK = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
      iK = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
      XK = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
      IK = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
      jK = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
      NK = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
      AK = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${oK}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${hK("OPACITY","Opacity")}\n${hK("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${NK}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${iK}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${cK("OPACITY","Opacity","opacity")}\n${cK("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${XK}\n#define CUSTOM_VERTEX_MAIN_END\n${IK}\n}\n`;
    const fK = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${JK("OPACITY","Opacity","opacity")}\n${JK("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${NK}\n${jK}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((xx,Hx)=>function(xx){const Hx=`
    frame.lights[LITE_LIGHT$ {
        xx
      }
      _SLOT] `;return`
    #ifdef LIGHT$ {
      xx
    }\
    nvar diffuse$ {
      xx
    }: vec4f = $ {
      Hx
    }.vLightDiffuse;\
    n #define CUSTOM_LIGHT$ {
      xx
    }
    _COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
      Hx
    }.vLightData, diffuse$ {
      xx
    }.rgb, $ {
      Hx
    }.vLightSpecular.rgb, diffuse$ {
      xx
    }.a, glossiness);\
    nshadow = 1.;\
    naggShadow += shadow;\
    nnumLights += 1.0;\
    ndiffuseBase += info.diffuse * shadow;\
    n #endif`}(Hx))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, TK = /^([gimus]+)!/, aK = new Set;

    function PK(xx) {
      aK.has(xx) || (aK.add(xx), console.warn(`Lite: no place for plugin code at ${xx} in the standard shader: it is left out`))
    }

    function zK(xx, Hx) {
      let Ox = xx;
      const rx = new Map;
      for (const [hx, cx] of Hx) {
        var Kx;
        rx.set(hx, `${null!==(Kx=rx.get(hx))&&void 0!==Kx?Kx:""}${cx}\n`)
      }
      for (const [hx, cx] of rx) {
        if (!hx.startsWith("!")) {
          const xx = `#define ${hx}`;
          if (!Ox.includes(xx)) {
            PK(hx);
            continue
          }
          Ox = Ox.replace(xx, (() => `\n${cx}\n${xx}`));
          continue
        }
        let xx = hx.substring(1),
          Hx = "g";
        if (xx.startsWith("!")) Hx = "", xx = xx.substring(1);
        else {
          const Ox = TK.exec(xx);
          Ox && (Hx = Ox[1], xx = xx.substring(Hx.length + 1))
        }
        const rx = new RegExp(xx, Hx.includes("g") ? Hx : `${Hx}g`);
        let Kx = rx.exec(Ox);
        for (Kx || PK(hx); Kx;) {
          const xx = Kx,
            Hx = cx.replace(/\$(\d+)/g, ((Hx, Ox) => Number(Ox) < xx.length ? xx[Number(Ox)] : ""));
          Ox = Ox.substring(0, xx.index) + Hx + Ox.substring(xx.index + xx[0].length), rx.lastIndex = xx.index + Hx.length, Kx = rx.exec(Ox)
        }
      }
      return Ox
    }
    const WK = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
      YK = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
      FK = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

    function uK(xx) {
      const Hx = {
        attributes: [],
        varyings: [],
        uniforms: [],
        textures: [],
        samplers: new Set,
        body: ""
      };
      let Ox = xx.replace(WK, ((xx, Ox, rx, Kx, hx, cx) => ("attribute" === Ox ? Hx.attributes.push({
        name: hx,
        type: cx
      }) : void 0 === Ox ? Hx.varyings.push({
        name: hx,
        type: cx,
        interpolation: GK(cx, rx, Kx)
      }) : Hx.uniforms.push({
        name: hx,
        type: dK(cx)
      }), "")));
      return Ox = Ox.replace(YK, ((xx, Ox) => (Hx.samplers.add(Ox), ""))), Ox = Ox.replace(FK, ((xx, Ox, rx) => (Hx.textures.push({
        name: Ox,
        type: rx
      }), ""))), Hx.body = Ox, Hx
    }

    function dK(xx) {
      const Hx = xx.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
        Ox = new Map([
          ["f32", "float"],
          ["vec2f", "vec2"],
          ["vec3f", "vec3"],
          ["vec4f", "vec4"],
          ["mat4x4f", "mat4"]
        ]).get(Hx);
      if (!Ox) throw new Error(`Lite: unsupported uniform type ${xx}`);
      return Ox
    }

    function GK(xx, Hx, Ox) {
      return void 0 === Hx && void 0 === Ox ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(xx.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Hx ? "@interpolate(flat) " : `@interpolate(${null!==Hx&&void 0!==Hx?Hx:"perspective"}, ${null!==Ox&&void 0!==Ox?Ox:"center"}) `
    }

    function bK(xx) {
      return sK({
        defines: xx.defines,
        vertex: zK(AK, xx.vertexCode),
        fragment: zK(fK, xx.fragmentCode),
        members: [...OK, ...xx.defines.has("OPACITY") ? rK : [], ...xx.defines.has("EMISSIVE") ? KK : [], ...xx.pluginUniforms],
        structName: "StandardUniforms"
      })
    }

    function MK(xx) {
      const Hx = xx.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
      if (Hx === xx) throw new Error("Lite: fragment main has no return");
      return Hx
    }
    const QK = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${oK}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${iK}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${XK}\n${IK}\n}\n`,
      mK = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${jK}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

    function sK(xx) {
      const Hx = xx.defines,
        Ox = uK(LH(xx.vertex, Hx)),
        rx = uK(LH(xx.fragment, Hx)),
        Kx = new Map;
      for (const Tx of [...Ox.varyings, ...rx.varyings]) Kx.has(Tx.name) || Kx.set(Tx.name, Tx);
      const hx = [...Kx.values()].map(((xx, Hx) => `\t@location(${Hx}) ${xx.interpolation}${xx.name}: ${xx.type},`)),
        cx = [...xx.members];
      for (const Tx of [...Ox.uniforms, ...rx.uniforms]) cx.some((xx => xx.name === Tx.name)) || cx.push(Tx);
      const Jx = HK(xx.structName, cx),
        tx = [],
        Sx = [];
      let Dx = 1;
      const ox = new Set;
      for (const Tx of [...Ox.textures, ...rx.textures]) {
        if (ox.has(Tx.name)) continue;
        ox.add(Tx.name);
        const xx = `${Tx.name}Sampler`,
          Hx = Dx++,
          Ox = Dx++,
          rx = Tx.type.startsWith("texture_2d_array") ? "2d-array" : Tx.type.startsWith("texture_cube") ? "cube" : "2d";
        tx.push({
          name: Tx.name,
          binding: Hx,
          samplerBinding: Ox,
          dimension: rx
        }), Sx.push(`@group(2) @binding(${Hx}) var ${Tx.name}: ${Tx.type};`), Sx.push(`@group(2) @binding(${Ox}) var ${xx}: sampler;`)
      }
      for (const Tx of [...Ox.samplers, ...rx.samplers])
        if (!ox.has(Tx.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${Tx} has no texture`);
      const ix = [pr, DK, Jx.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${xx.structName};`, ...Sx].join("\n"),
        Xx = Ox.attributes,
        Ix = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...Ox.attributes.map(((xx, Hx) => `\t@location(${Hx}) ${xx.name}: ${xx.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
        jx = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...hx, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
        Nx = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...rx.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...hx, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", NH, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${jH}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
        Ax = xx => {
          for (const Hx of Jx.stridedArrays) xx = xx.replace(new RegExp(`\\b${Hx}\\s*\\[(.*?)\\]`, "g"), `${Hx}[$1].el`);
          return xx
        };
      return {
        vertex: `${ix}\n${Ix}\n${jx}\n${Ax(Ox.body)}`,
        fragment: `diagnostic(off, derivative_uniformity);\n${ix}\n${Nx}\n${MK((fx=Ax(rx.body),fx.includes("fragmentInputs.position")?fx.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):fx))}`,
        attributes: Xx,
        material: Jx,
        textures: tx
      };
      var fx
    }
    const nK = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
      lK = xx => ({
        name: xx,
        type: "vec3"
      }),
      eK = xx => ({
        name: xx,
        type: "float"
      }),
      pK = HK("EarthSkyUniforms", [lK("viewFrom"), eK("exposureScale"), lK("zenithOffset"), eK("fogOn"), lK("up"), eK("ditherOn"), lK("sun"), eK("turbidity"), lK("tint"), eK("rayleigh"), lK("sunDir"), eK("mieStrength"), lK("inScatterR"), eK("mieFocus"), lK("inScatterM"), eK("sunE"), lK("extinctionBeta"), eK("sunsetMix"), eK("mieScale"), eK("mieBase"), eK("mieSlope"), eK("sunDiscE"), eK("exposure")]),
      EK = `${pr}\n${DK}\n${pK.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`,
      RK = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${nK.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
      UK = `\n${NH}\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Object.entries(EH).map((xx=>{let[Hx,Ox]=xx;return`const TONE_${Hx}: f32 = ${Ox};`})).join(" ")}\n\n// The rest of main's prelude, as it was, for sky pack overrides that use it; the default calls none of it\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_WHITE: f32 = 1000.0;\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\n// A sky shader pack can replace earthSkyRadiance (the scattering, over EarthSkyInput) or earthSkyColour (the tonemap) by\n// name. The prelude, EarthSkyInput and both signatures are main's, so a pack written against main compiles unchanged.\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\n// The default reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\t// cos(acos(x)) is x: the Rayleigh and Mie optical lengths share this denominator\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n\tlet zenithAngle = acos(cosZenith);\n\tlet opticalLength = 1.0 / (cosZenith + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / PI), -1.253));\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = dot(input.view, sky.sunDir);\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\n// The contract for overrides: exposure is SkyMaterial's luminance (main passes sky.exposure), as Babylon's tonemap reads it.\n// The default tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with it.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${RH};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\nfn fogFactor(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = frame.vFogInfos.y;\n\tlet fogEnd = frame.vFogInfos.z;\n\tlet fogDensity = frame.vFogInfos.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\tlet toSky = input.worldPosition - sky.viewFrom;\n\tlet radiance = earthSkyRadiance(EarthSkyInput(normalize(toSky), normalize(toSky + sky.zenithOffset), sky.sun, sky.up, sky.turbidity, sky.rayleigh, sky.mieStrength, sky.mieFocus));\n\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(earthSkyColour(radiance, sky.exposure) * input.tint + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${jH}) { colour.a = 1.0; }\n\treturn colour;\n}\n`;
    var qK = Ox(39424);
    const LK = new qK.hj,
      VK = new qK.hj,
      wK = new qK.Quaternion,
      BK = new Float64Array(3),
      ZK = new class {
        constructor() {
          this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
        }
      },
      gK = new Float64Array(16);

    function CK(xx, Hx, Ox) {
      const rx = Ox.worldMatrix;
      var Kx;
      xx.updateFloat3("viewFrom", rx[12], rx[13], rx[14]), xx.updateFloatsFrom("zenithOffset", Hx.cameraOffset, 0, 3), xx.updateFloatsFrom("up", Hx.up, 0, 3), Hx.luminance > 0 && (xx.updateFloat("exposure", Hx.luminance), xx.updateFloat("exposureScale", (Kx = Hx.luminance, Math.log2(2 / Math.pow(Kx, 4))))), xx.updateFloat("turbidity", Hx.turbidity), xx.updateFloat("rayleigh", Hx.rayleigh), xx.updateFloat("mieStrength", Hx.mieCoefficient), xx.updateFloat("mieFocus", Hx.mieDirectionalG), xx.updateFloatsFrom("tint", Hx.tint, 0, 3), xx.updateFloat("fogOn", Hx.fog && Ox.fogEnabled && 0 !== Ox.fogMode ? 1 : 0), xx.updateFloat("ditherOn", Hx.dithering ? 1 : 0);
      const hx = Hx.sunPosition;
      if (LK.set(hx[0], hx[1], hx[2]), !Hx.useSunPosition) {
        const xx = Math.PI * (Hx.inclination - .5),
          Ox = 2 * Math.PI * (Hx.azimuth - .5);
        LK.set(Hx.distance * Math.cos(Ox) * Math.cos(xx), Hx.distance * Math.sin(-xx), Hx.distance * Math.sin(Ox) * Math.cos(xx)), qK.Quaternion.FromUnitVectorsToRef(qK.hj.UpReadOnly, VK.set(Hx.up[0], Hx.up[1], Hx.up[2]), wK), LK.rotateByQuaternionToRef(wK, LK)
      }
      xx.updateVector3("sun", LK), BK[0] = LK.x, BK[1] = LK.y, BK[2] = LK.z;
      const cx = pH(Hx, BK, ZK);
      xx.updateFloatsFrom("sunDir", cx.sunDir, 0, 3), xx.updateFloat("sunE", cx.sunE), xx.updateFloatsFrom("inScatterR", cx.inScatterR, 0, 3), xx.updateFloatsFrom("inScatterM", cx.inScatterM, 0, 3), xx.updateFloatsFrom("extinctionBeta", cx.extinctionBeta, 0, 3), xx.updateFloat("sunsetMix", cx.sunsetMix), xx.updateFloat("sunDiscE", cx.sunDiscE), xx.updateFloat("mieScale", cx.mieScale), xx.updateFloat("mieBase", cx.mieBase), xx.updateFloat("mieSlope", cx.mieSlope)
    }

    function kK(xx, Hx) {
      const Ox = gK;
      Ox[0] = Hx.far, Ox[5] = Hx.far, Ox[10] = Hx.far, Ox[15] = 1;
      const rx = xx.infiniteDistance;
      for (let Kx = 0; Kx < 3; Kx++) Ox[12 + Kx] = xx.position[Kx] + (rx ? Hx.worldMatrix[12 + Kx] : 0);
      return gK
    }
    class yK {
      constructor() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
      }
      reset() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
      }
      bind(xx, Hx, Ox, rx, Kx) {
        Ox !== this.pipeline && (xx.setPipeline(Ox), this.pipeline = Ox), xx.setBindGroup(1, rx, [Kx]);
        const hx = Hx.material.bindGroup;
        hx !== this.materialGroup && (xx.setBindGroup(2, hx), this.materialGroup = hx);
        const cx = Hx.program.packGroup;
        cx && cx !== this.packGroup && (xx.setBindGroup(CH.g, cx), this.packGroup = cx);
        const {
          vertexBuffers: Jx,
          vertexOffsets: tx
        } = this;
        for (let Sx = 0; Sx < Hx.vertexBuffers.length; Sx++) Jx[Sx] === Hx.vertexBuffers[Sx] && tx[Sx] === Hx.vertexOffsets[Sx] || (xx.setVertexBuffer(Sx, Hx.vertexBuffers[Sx], Hx.vertexOffsets[Sx]), Jx[Sx] = Hx.vertexBuffers[Sx], tx[Sx] = Hx.vertexOffsets[Sx]);
        Hx.indexBuffer && Hx.indexBuffer !== this.indexBuffer && (xx.setIndexBuffer(Hx.indexBuffer, Hx.indexFormat), this.indexBuffer = Hx.indexBuffer)
      }
    }
    class vK {
      constructor(xx, Hx, Ox, rx) {
        this.modelMeshes = xx, this.AHx = Hx, this.maker = Ox, this.warnOnce = rx, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (xx, Hx) => {
          (Hx < -1 || Hx > 1) && this.warnOnce(`group:${Hx}`, `rendering group ${Hx} is not drawn`)
        }
      }
      clear() {
        this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
      }
      collect(xx) {
        this.collectGroup(xx, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(xx, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(xx, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.AHx.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(xh), this.transparentDraws.sort(Hh)
      }
      collectGroup(xx, Hx, Ox, rx, Kx) {
        const hx = this.modelMeshes.group(Hx),
          cx = this.AHx.group(Hx),
          Jx = 0 === Hx ? null === cx || void 0 === cx ? void 0 : cx.opaque : void 0;
        this.collectList(xx, null === hx || void 0 === hx ? void 0 : hx.opaque, Jx || null === cx || void 0 === cx ? void 0 : cx.opaque, Hx, !1, Ox, Kx), Jx && (this.AHx.drawn += this.maker.bundleDraws(xx, Jx, Hx)), this.collectList(xx, null === hx || void 0 === hx ? void 0 : hx.alphaTest, void 0, Hx, !1, Ox, Kx), this.collectList(xx, null === hx || void 0 === hx ? void 0 : hx.transparent, null === cx || void 0 === cx ? void 0 : cx.transparent, Hx, !0, rx, Kx)
      }
      collectList(xx, Hx, Ox, rx, Kx, hx, cx) {
        var Jx;
        const tx = hx.length;
        Hx && this.maker.pushDraws(xx, Hx.units, Hx.units.length, rx, Kx, hx, Hx.rows), Ox && (this.AHx.drawn += this.maker.pushDraws(xx, Ox, Ox.length, rx, Kx, hx));
        const Sx = Kx ? null === (Jx = this.modelMeshes.group(rx)) || void 0 === Jx ? void 0 : Jx.text : void 0;
        Sx && this.maker.pushDraws(xx, Sx.units, Sx.units.length, rx, !0, hx, Sx.rows), cx && Oh(hx, tx)
      }
    }

    function xh(xx, Hx) {
      return xx.program.id - Hx.program.id || xx.material.owner.uniqueId - Hx.material.owner.uniqueId
    }

    function Hh(xx, Hx) {
      return xx.material.owner.uniqueId - Hx.material.owner.uniqueId
    }

    function Oh(xx, Hx) {
      for (let Ox = Hx + 1; Ox < xx.length; Ox++) {
        const rx = xx[Ox];
        let Kx = Ox - 1;
        for (; Kx >= Hx && Hh(xx[Kx], rx) > 0; Kx--) xx[Kx + 1] = xx[Kx];
        xx[Kx + 1] = rx
      }
    }
    const rh = {};

    function Kh(xx) {
      return xx.hasThinInstances ? "thin" : xx.Qtx || xx._userInstancedBuffersStorage ? "instanced" : "none"
    }

    function hh(xx, Hx, Ox) {
      return xx ? (Ox._needUVs = !0, xx.optimizeUVAllocation && (0, dx.G)(xx.matrix) ? (Ox[`${Hx}DIRECTUV`] = xx.uvSet + 1, Ox[`MAINUV${xx.uvSet+1}`] = !0) : Ox[`${Hx}DIRECTUV`] = 0, !0) : (Ox[`${Hx}DIRECTUV`] = 0, !1)
    }

    function ch(xx) {
      const Hx = new Map;
      for (const Ox in xx) {
        if (95 === Ox.charCodeAt(0)) continue;
        const rx = xx[Ox],
          Kx = typeof rx;
        "number" === Kx || "string" === Kx ? Hx.set(Ox, String(rx)) : rx && "function" !== Kx && Hx.set(Ox, !0)
      }
      return Hx
    }

    function Jh(xx) {
      const Hx = {
        markAllAsDirty: () => {}
      };
      for (const {
          defines: Ox
        }
        of xx.features)
        for (const xx in Ox) Hx[xx] = Ox[xx];
      return Hx
    }

    function th(xx) {
      const Hx = xx.parts.geometry;
      return null !== Hx && void 0 !== Hx && Hx.live ? Hx : null
    }

    function Sh(xx) {
      var Hx;
      return null !== (Hx = th(xx)) && void 0 !== Hx ? Hx : rh
    }
    class Dh {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
        this.resources = xx, this.warnOnce = Hx, this.programWithModel = Ox, this.packFailed = rx, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
      }
      programFor(xx, Hx, Ox, rx, Kx) {
        const hx = Hx.owner;
        let cx = this.drawStates.get(Hx);
        if (!cx) {
          const xx = Hx.parts.materials[Hx.range];
          if (!xx) return this.warnOnce("model", `${Ox.name} on ${hx.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
          cx = {
            defines: Jh(xx),
            model: xx,
            modelVersion: -1,
            definesKey: "",
            program: null,
            instancing: Kx,
            groupId: rx,
            geometry: null,
            instanceLayout: null,
            definesBits: 0,
            packVariant: 0
          }, this.drawStates.set(Hx, cx)
        }
        if (this.programCurrent(cx, Hx, Kx, rx)) return cx.program;
        const {
          model: Jx
        } = cx, tx = Sh(Hx), Sx = this.instanceLayout(hx, Kx), Dx = this.definesBits(hx);
        if (!this.prepareModelDefines(xx, hx, Jx, cx.defines, rx, Kx)) return null;
        cx.instancing = Kx, cx.groupId = rx, cx.modelVersion = Jx.version, cx.geometry = tx, cx.instanceLayout = Sx, cx.definesBits = Dx;
        const ox = function(xx) {
          let Hx = "";
          for (const [Ox, rx] of xx) Hx += !0 === rx ? `${Ox};` : `${Ox}=${rx};`;
          return Hx
        }(ch(cx.defines));
        return ox === cx.definesKey && cx.packVariant === this.modelPackVariant && cx.program && !this.packFailed(cx.program) || (cx.definesKey = ox, cx.packVariant = this.modelPackVariant, cx.program = this.programWithModel(Jx, cx.defines, ox)), cx.program
      }
      programCurrent(xx, Hx, Ox, rx) {
        return null !== xx.program && !this.packFailed(xx.program) && xx.instancing === Ox && xx.groupId === rx && this.definesHold(xx, Hx, Ox)
      }
      definesHold(xx, Hx, Ox) {
        return xx.modelVersion === xx.model.version && xx.geometry === Sh(Hx) && xx.instanceLayout === this.instanceLayout(Hx.owner, Ox) && xx.definesBits === this.definesBits(Hx.owner) && xx.packVariant === this.modelPackVariant
      }
      modelPackKind(xx) {
        var Hx;
        return 0 === this.modelPackVariant ? null : null !== (Hx = (0, Fx.A)(xx, Yx.g.name)) && void 0 !== Hx && Hx.active ? "placed" : xx.item ? "item" : xx.lifeform ? "lifeform" : xx.box ? "box" : null
      }
      instanceLayout(xx, Hx) {
        var Ox, rx, Kx;
        return "thin" === Hx ? null !== (Kx = this.resources.vxx.get(xx)) && void 0 !== Kx ? Kx : null : "instanced" === Hx && null !== (Ox = null === (rx = xx._userInstancedBuffersStorage) || void 0 === rx ? void 0 : rx.interleavedKinds) && void 0 !== Ox ? Ox : null
      }
      definesBits(xx) {
        const Hx = this.view;
        return (xx.visibility < 1 ? 1 : 0) | (xx.hasVertexAlpha ? 2 : 0) | (xx.applyFog ? 4 : 0) | (xx.useVertexColors ? 8 : 0) | (xx.nonUniformScaling ? 16 : 0) | (Hx.fogEnabled && 0 !== Hx.fogMode ? 32 : 0) | (Hx.lightsEnabled ? 64 : 0) | Hx.lightCount << 7
      }
      prepareLightDefines(xx, Hx, Ox) {
        let rx = 0;
        if (this.view.lightsEnabled && !Hx) {
          const Hx = Math.min(Ox, 4);
          for (; rx < this.view.lightCount && (xx[`LIGHT${rx}`] = !0, xx[`LITE_LIGHT${rx}_SLOT`] = rx, rx++, xx._needNormals = !0, rx !== Hx););
        }
        for (let Kx = rx; Kx < 4; Kx++) xx[`LIGHT${Kx}`] = !1, xx[`LITE_LIGHT${Kx}_SLOT`] = void 0
      }
      prepareModelDefines(xx, Hx, Ox, rx, Kx, hx) {
        const {
          features: cx
        } = Ox;
        rx._needNormals = !1, rx._needUVs = !1;
        const Jx = this.view;
        this.prepareLightDefines(rx, Ox.disableLighting, Ox.maxSimultaneousLights), rx.MAINUV1 = !1, rx.MAINUV2 = !1;
        const tx = Ox.diffuseTexture;
        tx ? (rx._needUVs = !0, rx.DIFFUSE = !0, tx.optimizeUVAllocation && (0, dx.G)(tx.matrix) ? (rx.DIFFUSEDIRECTUV = tx.uvSet + 1, rx[`MAINUV${tx.uvSet+1}`] = !0) : rx.DIFFUSEDIRECTUV = 0, tx.uvSet > 1 && this.warnOnce(`uvset:${Ox.name}`, `${Ox.name} samples UV set ${tx.uvSet+1}, which is not supported`)) : (rx.DIFFUSE = !1, rx.DIFFUSEDIRECTUV = 0);
        const Sx = Ox.opacityTexture,
          Dx = Ox.emissiveTexture;
        rx.OPACITY = hh(Sx, "OPACITY", rx), rx.OPACITYRGB = null !== Sx && Sx.getAlphaFromRGB, rx.EMISSIVE = hh(Dx, "EMISSIVE", rx), (Sx && Sx.uvSet > 1 || Dx && Dx.uvSet > 1) && this.warnOnce(`uvset:${Ox.name}`, `${Ox.name} samples a UV set past 2, which is not supported`);
        const ox = Ox.reflectionTexture,
          ix = null !== ox;
        if (ix) {
          if (!this.resources.boundTexture(ox)) return !1;
          rx._needNormals = !0
        }
        rx.REFLECTION = ix, rx.REFLECTIONMAP_3D = ix, rx.REFLECTIONMAP_SKYBOX = ix, rx.REFLECTIONMAP_OPPOSITEZ = ix && (xx.useRightHandedSystem ? !ox.invertZ : ox.invertZ), rx.ROUGHNESS = ix && Ox.roughness > 0, rx.REFLECTIONOVERALPHA = ix && Ox.useReflectionOverAlpha, rx.LITE_REFLECTION_LUMINANCE = ix && "cube" === ox.source.kind && ox.source.luminance, (Hx.skeleton || Hx.morphTargetManager) && this.warnOnce(`skin:${Hx.name}`, `${Hx.name} has bones or morph targets, which are not supported`), rx.FOG = Ox.fogEnabled && Hx.applyFog && Jx.fogEnabled && 0 !== Jx.fogMode, rx.NONUNIFORMSCALING = Hx.nonUniformScaling;
        const {
          visibility: Xx,
          hasVertexAlpha: Ix
        } = Hx;
        rx.ALPHATEST = (0, Fx.Z)(Ox, Xx, Ix), rx.ALPHAFROMDIFFUSE = (0, Fx.mb)(Ox), rx.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== Ox.transparencyMode, rx.ALPHABLEND = null === Ox.transparencyMode || (0, Fx.V)(Ox, Xx, Ix), rx.PREMULTIPLYALPHA = 7 === Ox.alphaMode || 8 === Ox.alphaMode, rx.EMISSIVEASILLUMINATION = Ox.useEmissiveAsIllumination, rx.LINKEMISSIVEWITHDIFFUSE = Ox.linkEmissiveWithDiffuse, rx.TWOSIDEDLIGHTING = !Ox.backFaceCulling && Ox.twoSidedLighting, rx.INSTANCES = "none" !== hx, rx.THIN_INSTANCES = "thin" === hx, rx.LITE_FRONT_LAYER = Kx >= 1;
        for (const {
            feature: Wx,
            state: Yx,
            active: Fx
          }
          of cx) {
          var jx, Nx;
          if (Fx) null === (jx = (Nx = (0, mH.m)(Wx)).prepareDefinesBeforeAttributes) || void 0 === jx || jx.call(Nx, Yx, rx, xx, Hx)
        }
        this.modelPackKind(Ox) && (rx._needNormals = !0), rx.NORMAL = rx._needNormals && Hx.isVerticesDataPresent("normal"), rx.UV1 = rx._needUVs && Hx.isVerticesDataPresent("uv"), rx.UV2 = rx._needUVs && Hx.isVerticesDataPresent("uv2");
        const Ax = Hx.useVertexColors && Hx.isVerticesDataPresent("color");
        rx.VERTEXCOLOR = Ax, rx.VERTEXALPHA = Hx.hasVertexAlpha && Ax, rx.INSTANCESCOLOR = "none" !== hx && Hx.isVerticesDataPresent("instanceColor");
        for (const {
            feature: Wx,
            state: Yx,
            active: Fx
          }
          of cx) {
          var fx, Tx;
          if (Fx) null === (fx = (Tx = (0, mH.m)(Wx)).prepareDefines) || void 0 === fx || fx.call(Tx, Yx, rx, xx, Hx, Ox)
        }
        const ax = xx.rj();
        for (const {
            feature: Wx,
            state: Yx,
            active: Fx
          }
          of cx) {
          var Px, zx;
          if (Fx && !1 === (null === (Px = (zx = (0, mH.m)(Wx)).isReadyForSubMesh) || void 0 === Px ? void 0 : Px.call(zx, Yx, rx, xx, ax))) return !1
        }
        return !0
      }
    }

    function oh(xx, Hx, Ox) {
      return xx.codeVersion !== Hx.version && function(xx, Hx) {
        const Ox = [],
          rx = [];
        for (const {
            feature: ix,
            state: Xx,
            active: Ix
          }
          of Hx.features) {
          var Kx, hx, cx, Jx;
          if (Ix) ih(null === (Kx = (hx = (0, mH.m)(ix)).getCustomCode) || void 0 === Kx ? void 0 : Kx.call(hx, Xx, "vertex", zx.b.WGSL), Ox), ih(null === (cx = (Jx = (0, mH.m)(ix)).getCustomCode) || void 0 === cx ? void 0 : cx.call(Jx, Xx, "fragment", zx.b.WGSL), rx)
        }
        const tx = [];
        for (const {
            feature: ix,
            state: Xx
          }
          of Hx.features) {
          var Sx, Dx;
          const xx = null === (Sx = (Dx = (0, mH.m)(ix)).getUniforms) || void 0 === Sx ? void 0 : Sx.call(Dx, Xx, zx.b.WGSL);
          for (const Hx of null !== (ox = null === xx || void 0 === xx ? void 0 : xx.ubo) && void 0 !== ox ? ox : []) {
            var ox;
            Hx.size && Hx.type && tx.push({
              name: Hx.name,
              type: Hx.type,
              arraySize: Hx.arraySize
            })
          }
        }
        xx.vertexCode = Ox, xx.fragmentCode = rx, xx.pluginUniforms = tx, xx.codeKey = JSON.stringify([Ox, rx, tx]), xx.codeVersion = Hx.version
      }(xx, Hx), `${Ox}#${xx.codeKey}`
    }

    function ih(xx, Hx) {
      if (xx)
        for (const Ox in xx) xx[Ox] && Hx.push([Ox, xx[Ox]])
    }
    const Xh = new Map([
      [512, "never"],
      [513, "greater"],
      [514, "equal"],
      [515, "greater-equal"],
      [516, "less"],
      [517, "not-equal"],
      [518, "less-equal"],
      [519, "always"]
    ]);
    class Ih {
      constructor(xx) {
        this.warnOnce = xx, this.states = new Map
      }
      renderState(xx, Hx, Ox, rx) {
        var Kx;
        let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
          cx = null !== (Kx = xx.sideOrientation) && void 0 !== Kx ? Kx : Hx.sideOrientation;
        Hx._getWorldMatrixDeterminant() < 0 && (cx = 0 === cx ? 1 : 0);
        const Jx = "triangle-list" === hx,
          tx = Ox ? xx.alphaMode : 0,
          Sx = (!Ox || (0 === tx || xx.forceDepthWrite)) && !xx.disableDepthWrite,
          Dx = Jx && xx.backFaceCulling ? xx.cullBackFaces ? "back" : "front" : "none",
          ox = Jx && 0 !== cx ? "ccw" : "cw",
          ix = xx.depthFunction,
          Xx = Jx ? xx.zOffset : 0,
          Ix = Jx ? xx.zOffsetUnits : 0,
          jx = !xx.disableColorWrite;
        return rx && rx.alphaMode === tx && rx.depthWrite === Sx && rx.depthFunction === ix && rx.cullMode === Dx && rx.frontFace === ox && rx.zOffset === Xx && rx.zOffsetUnits === Ix && rx.colourWrite === jx && rx.topology === hx ? rx : this.stateFor(tx, Sx, ix, Dx, ox, Xx, Ix, jx, hx)
      }
      stateFor(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = `${xx}|${Hx}|${Ox}|${rx}|${Kx}|${hx}|${cx}|${Jx}|${tx}`;
        let Dx = this.states.get(Sx);
        if (!Dx) {
          var ox;
          const ix = xx ? hH(xx) : null;
          xx && !ix && this.warnOnce(`alpha:${xx}`, `alpha mode ${xx} is not supported`), Dx = {
            key: Sx,
            alphaMode: xx,
            depthFunction: Ox,
            zOffset: hx,
            zOffsetUnits: cx,
            topology: tx,
            blend: ix,
            depthWrite: Hx,
            depthCompare: Ox && null !== (ox = Xh.get(Ox)) && void 0 !== ox ? ox : null,
            cullMode: rx,
            frontFace: Kx,
            depthBias: -cx,
            depthBiasSlopeScale: -hx,
            colourWrite: Jx
          }, this.states.set(Sx, Dx)
        }
        return Dx
      }
    }
    var jh = Ox(39705);

    function Nh(xx) {
      if (!xx.frozen) return -1;
      let Hx = xx.version;
      for (const {
          feature: Ox,
          state: rx,
          active: Kx
        }
        of xx.features) {
        if (!Kx || !Ox.bind) continue;
        const xx = (0, mH.m)(Ox).uniformsVersion;
        if (!xx) return -1;
        Hx += xx(rx)
      }
      return Hx
    }
    class Ah {
      constructor(xx, Hx, Ox) {
        this.slots = xx, this.data = Hx, this.textures = Ox, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
      }
      updateFloat(xx, Hx) {
        this.write4(xx, Hx, 0, 0, 0, 1)
      }
      updateFloat2(xx, Hx, Ox) {
        this.write4(xx, Hx, Ox, 0, 0, 2)
      }
      updateFloat3(xx, Hx, Ox, rx) {
        this.write4(xx, Hx, Ox, rx, 0, 3)
      }
      updateFloat4(xx, Hx, Ox, rx, Kx) {
        this.write4(xx, Hx, Ox, rx, Kx, 4)
      }
      updateVector3(xx, Hx) {
        this.write4(xx, Hx.x, Hx.y, Hx.z, 0, 3)
      }
      updateVector4(xx, Hx) {
        this.write4(xx, Hx.x, Hx.y, Hx.z, Hx.w, 4)
      }
      updateColor3(xx, Hx) {
        this.write4(xx, Hx.r, Hx.g, Hx.b, 0, 3)
      }
      updateColor4(xx, Hx, Ox) {
        this.write4(xx, Hx.r, Hx.g, Hx.b, Ox, 4)
      }
      updateFloatsFrom(xx, Hx, Ox, rx) {
        const Kx = this.slots.get(xx);
        if (!Kx) return;
        const hx = this.data,
          cx = Kx.offset;
        for (let Jx = 0; Jx < rx; Jx++) hx[cx + Jx] = Hx[Ox + Jx]
      }
      updateFloat3TimesFloats(xx, Hx, Ox, rx) {
        const Kx = this.slots.get(xx);
        if (!Kx) return;
        const hx = this.data,
          cx = Kx.offset;
        hx[cx] = Hx[Ox] * rx[0], hx[cx + 1] = Hx[Ox + 1] * rx[1], hx[cx + 2] = Hx[Ox + 2] * rx[2]
      }
      MHx(xx, Hx) {
        const Ox = this.slots.get(xx);
        Ox && this.data.set(Hx.m, Ox.offset)
      }
      updateMatrixFloats(xx, Hx) {
        const Ox = this.slots.get(xx);
        Ox && this.data.set(Hx, Ox.offset)
      }
      updateFloatArray(xx, Hx) {
        const Ox = this.slots.get(xx);
        if (!Ox) return;
        if (!Ox.arraySize || Ox.stride === Ox.floats) return void this.data.set(Hx, Ox.offset);
        const rx = Math.min(Hx.length, Ox.floats * Ox.arraySize);
        for (let Kx = 0; Kx < rx; Kx++) this.data[Ox.offset + Math.floor(Kx / Ox.floats) * Ox.stride + Kx % Ox.floats] = Hx[Kx]
      }
      updateArray(xx, Hx) {
        this.updateFloatArray(xx, Hx)
      }
      setTexture(xx, Hx) {
        this.textures.set(xx, Hx), this.expected.delete(xx)
      }
      expectTexture(xx) {
        this.textures.set(xx, null), this.expected.add(xx)
      }
      write4(xx, Hx, Ox, rx, Kx, hx) {
        const cx = this.slots.get(xx);
        if (!cx) return;
        const Jx = this.data,
          tx = cx.offset;
        Jx[tx] = Hx, hx > 1 && (Jx[tx + 1] = Ox), hx > 2 && (Jx[tx + 2] = rx), hx > 3 && (Jx[tx + 3] = Kx)
      }
    }

    function fh(xx, Hx) {
      const Ox = tK,
        rx = jh.g,
        Kx = xx.lights,
        hx = Math.min(xx.lightCount, 8);
      for (let cx = 0; cx < hx; cx++) {
        const xx = Ox.lights + cx * Ox.lightStride,
          hx = cx * jh.c;
        Hx[xx] = Kx[hx + rx.vector], Hx[xx + 1] = Kx[hx + rx.vector + 1], Hx[xx + 2] = Kx[hx + rx.vector + 2], Hx[xx + 3] = Kx[hx + rx.kind] === jh.f.directional ? 1 : 0, Hx[xx + 4] = Kx[hx + rx.diffuse], Hx[xx + 5] = Kx[hx + rx.diffuse + 1], Hx[xx + 6] = Kx[hx + rx.diffuse + 2], Hx[xx + 7] = Kx[hx + rx.range], Hx[xx + 8] = Kx[hx + rx.specular], Hx[xx + 9] = Kx[hx + rx.specular + 1], Hx[xx + 10] = Kx[hx + rx.specular + 2], Hx[xx + 11] = Kx[hx + rx.range]
      }
      Hx[Ox.fogInfos] = xx.fogMode, Hx[Ox.fogInfos + 1] = xx.fogStart, Hx[Ox.fogInfos + 2] = xx.fogEnd, Hx[Ox.fogInfos + 3] = xx.fogDensity, Hx[Ox.fogColour] = xx.fogColour[0], Hx[Ox.fogColour + 1] = xx.fogColour[1], Hx[Ox.fogColour + 2] = xx.fogColour[2], Hx[Ox.outputHeight] = xx.renderHeight, Hx[Ox.animTick] = xx.animTick, Hx[Ox.timeMs] = xx.timeMs
    }
    class Th {
      constructor(xx) {
        this.instancesOf = xx
      }
      refreshModelUniforms(xx, Hx, Ox, rx) {
        const Kx = Nh(Ox);
        if (Kx >= 0 && Kx === Hx.heldVersion && Hx.textures.get("diffuseSampler") === Ox.diffuseTexture && Hx.textures.get("reflectionCubeSampler") === Ox.reflectionTexture && Hx.textures.get("opacitySampler") === Ox.opacityTexture && Hx.textures.get("emissiveSampler") === Ox.emissiveTexture) return !0;
        if (Kx < 0)
          for (const hx of this.instancesOf(Ox)) hx.heldVersion = -1;
        return this.writeModelUniforms(xx, Hx, Ox, rx), Hx.heldVersion = Kx, !1
      }
      writeModelUniforms(xx, Hx, Ox, rx) {
        const {
          ubo: Kx
        } = Hx, hx = Ox.diffuseTexture, cx = Ox.diffuseColor;
        Kx.updateFloat4("vDiffuseColor", cx[0], cx[1], cx[2], Ox.alpha), hx && (Kx.updateFloat2("vDiffuseInfos", hx.uvSet, hx.level), Kx.updateMatrixFloats("diffuseMatrix", hx.matrix)), Kx.updateFloat("alphaCutOff", Ox.alphaCutOff), Kx.updateFloatsFrom("vEmissiveColor", Ox.emissiveColor, 0, 3), Kx.updateFloat3TimesFloats("vAmbientColor", rx.ambientColour, 0, Ox.ambientColor);
        const Jx = Ox.specularColor;
        Kx.updateFloat4("vSpecularColor", Jx[0], Jx[1], Jx[2], Ox.specularPower), Kx.setTexture("diffuseSampler", hx);
        const tx = Ox.opacityTexture;
        tx && (Kx.updateFloat2("vOpacityInfos", tx.uvSet, tx.level), Kx.updateMatrixFloats("opacityMatrix", tx.matrix)), Kx.setTexture("opacitySampler", tx);
        const Sx = Ox.emissiveTexture;
        Sx && (Kx.updateFloat2("vEmissiveInfos", Sx.uvSet, Sx.level), Kx.updateMatrixFloats("emissiveMatrix", Sx.matrix)), Kx.setTexture("emissiveSampler", Sx);
        const Dx = Ox.reflectionTexture;
        Dx && Kx.updateMatrixFloats("reflectionMatrix", Dx.matrix), Kx.updateFloat2("vReflectionInfos", Dx ? Dx.level * xx.iblIntensity : 0, Ox.roughness), Kx.setTexture("reflectionCubeSampler", Dx);
        const ox = xx.rj();
        for (const {
            feature: Ix,
            state: jx,
            active: Nx
          }
          of Ox.features) {
          var ix, Xx;
          if (Nx) null === (ix = (Xx = (0, mH.m)(Ix)).bind) || void 0 === ix || ix.call(Xx, jx, Kx, xx, ox)
        }
      }
    }

    function ah(xx) {
      const Hx = xx.replace(/\s+/g, "");
      return /u32|^vec\du$/.test(Hx) ? "u32" : /i32|^vec\di$/.test(Hx) ? "i32" : "f32"
    }

    function Ph(xx, Hx) {
      const Ox = xx.getSize(),
        rx = ah(Hx),
        Kx = xx => 4 === Ox ? `${xx}x4` : 2 === Ox ? `${xx}x2` : null;
      if ("f32" === rx) {
        if (5126 === xx.type) return 1 === Ox ? "float32" : Ox >= 2 && Ox <= 4 ? `float32x${Ox}` : null;
        if (!xx.normalized) return null;
        switch (xx.type) {
          case 5121:
            return Kx("unorm8");
          case 5120:
            return Kx("snorm8");
          case 5123:
            return Kx("unorm16");
          case 5122:
            return Kx("snorm16")
        }
        return null
      }
      const hx = "u32" === rx ? "uint" : "sint";
      switch (xx.type) {
        case 5125:
        case 5124:
          return 1 === Ox ? `${hx}32` : Ox <= 4 ? `${hx}32x${Ox}` : null;
        case 5121:
        case 5120:
          return Kx(`${hx}8`);
        case 5123:
        case 5122:
          return Kx(`${hx}16`)
      }
      return null
    }

    function zh(xx) {
      var Hx;
      const Ox = /(8|16|32)(?:x(\d))?$/.exec(xx);
      return Ox ? Number(Ox[1]) / 8 * Number(null !== (Hx = Ox[2]) && void 0 !== Hx ? Hx : 1) : 4
    }
    class Wh {
      constructor(xx, Hx, Ox) {
        this.resources = xx, this.limits = Hx, this.warnOnce = Ox, this.layouts = new Map
      }
      resolveInputs(xx, Hx, Ox, rx) {
        const Kx = [],
          hx = Ox.program.attributes,
          cx = [];
        for (let Dx = 0; Dx < hx.length; Dx++) {
          const Ox = hx[Dx],
            Jx = Ox.optional ? null : this.resources.vertexInput(xx, Ox.name, rx);
          if (!Jx) {
            const xx = ah(Ox.type),
              Hx = "u32" === xx ? "uint32x4" : "i32" === xx ? "sint32x4" : "float32x4";
            cx.push(null);
            const rx = Kx.find((xx => null === xx.data));
            rx ? rx.attributes.push({
              shaderLocation: Dx,
              offset: 0,
              format: Hx
            }) : Kx.push({
              data: null,
              base: 0,
              stride: 0,
              step: "vertex",
              attributes: [{
                shaderLocation: Dx,
                offset: 0,
                format: Hx
              }]
            });
            continue
          }
          const tx = Jx.getBuffer();
          cx.push(Jx);
          const Sx = Ph(Jx, Ox.type);
          if (!Sx) return this.warnOnce(`format:${Hx}:${Ox.name}`, `${Hx}'s ${Ox.name} (type ${Jx.type}, size ${Jx.getSize()}) has no WebGPU vertex format`), null;
          const ox = Jx.getIsInstanced() ? "instance" : "vertex",
            ix = Jx.byteStride,
            Xx = zh(Sx),
            Ix = Kx.find((xx => xx.data === tx && xx.stride === ix && xx.step === ox && Jx.byteOffset >= xx.base && Jx.byteOffset - xx.base + Xx <= ix));
          Ix ? Ix.attributes.push({
            shaderLocation: Dx,
            offset: Jx.byteOffset - Ix.base,
            format: Sx
          }) : Kx.push({
            data: tx,
            base: Jx.byteOffset,
            stride: ix,
            step: ox,
            attributes: [{
              shaderLocation: Dx,
              offset: 0,
              format: Sx
            }]
          })
        }
        if (Kx.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Hx}`, `${Hx} needs ${Kx.length} vertex buffers`), null;
        let Jx = "";
        for (const Dx of Kx) {
          Jx += `${Dx.stride}${"instance"===Dx.step?"i":"v"}`;
          for (const xx of Dx.attributes) Jx += `,${xx.shaderLocation}:${xx.offset}:${xx.format}`;
          Jx += ";"
        }
        let tx = this.layouts.get(Jx);
        tx || (tx = {
          key: Jx,
          buffers: Kx.map((xx => ({
            arrayStride: xx.stride,
            stepMode: xx.step,
            attributes: xx.attributes
          }))),
          instanceEnds: Kx.map((xx => {
            let Hx = -1;
            if ("instance" === xx.step)
              for (const Ox of xx.attributes) Hx = Math.max(Hx, Ox.offset + zh(Ox.format));
            return Hx
          }))
        }, this.layouts.set(Jx, tx));
        const Sx = Kx.map((xx => xx.base));
        return {
          program: Ox,
          sources: cx,
          layout: tx,
          slotData: Kx.map((xx => xx.data)),
          aHx: Sx,
          buffers: [],
          offsets: Sx,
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

    function Yh(xx, Hx, Ox, rx) {
      const Kx = Hx.program.program.attributes;
      for (let hx = 0; hx < Kx.length; hx++) {
        if ((Kx[hx].optional ? null : Ox.vertexInput(xx, Kx[hx].name, rx)) !== Hx.sources[hx]) return !1
      }
      return !0
    }
    const Fh = 64;
    class uh {
      constructor(xx, Hx, Ox, rx) {
        this.device = xx, this.layout = Hx, this.frameBuffer = Ox, this.label = rx, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
      }
      ensure(xx) {
        if (xx * Fh <= this.data.length) return !1;
        let Hx = 2 * this.data.length;
        for (; xx * Fh > Hx;) Hx *= 2;
        const Ox = new Float32Array(Hx);
        return Ox.set(this.data), this.data = Ox, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
      }
      write(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kx = this.data,
          hx = xx * Fh;
        let cx = Kx[hx + 16] !== Ox;
        for (let Jx = 0; Jx < 16 && !cx; Jx++) cx = Kx[hx + Jx] !== Hx[rx + Jx];
        if (cx) {
          for (let xx = 0; xx < 16; xx++) Kx[hx + xx] = Hx[rx + xx];
          Kx[hx + 16] = Ox
        }
        return cx
      }
      upload(xx, Hx) {
        this.device.queue.writeBuffer(this.buffer, xx * SK, this.data, xx * Fh, (Hx - xx) * Fh)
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

    function dh(xx) {
      return xx.gpu[dx.h.lite] ??= xx.materials.map(((Hx, Ox) => ({
        parts: xx,
        range: Ox,
        owner: xx.owner
      })))
    }

    function Gh(xx) {
      var Hx, Ox, rx;
      return null !== (Hx = null !== (Ox = null === (rx = xx.parts.materials[xx.range]) || void 0 === rx ? void 0 : rx.mirror) && void 0 !== Ox ? Ox : xx.owner.material) && void 0 !== Hx ? Hx : null
    }
    const bh = ["opaque", "alphaTest", "transparent", "text"];

    function Mh(xx) {
      for (const Hx of bh) xx[Hx].units.length = 0, xx[Hx].rows.length = 0
    }
    class Qh {
      constructor() {
        this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, QH.b)("Lite: ")
      }
      attach(xx, Hx) {
        this.model = xx, this.mirror = Hx
      }
      get worlds() {
        return this.model.nodes.Ki
      }
      get visibility() {
        return this.model.meshes.visibility
      }
      group(xx) {
        return this.groups.get(xx)
      }
      forEachGroup(xx) {
        this.groups.forEach(xx)
      }
      forEachSelected(xx) {
        for (const [Hx, Ox] of this.groups)
          for (const rx of bh)
            for (const Kx of Ox[rx].units) xx(Kx.owner, "text" === rx ? "transparent" : rx, Hx)
      }
      select(xx, Hx) {
        this.frame++, this.selectedCount = 0, this.groups.forEach(Mh);
        const {
          model: Ox,
          mirror: rx
        } = this;
        if (!Ox || !rx || !xx) return;
        this.rows.length < Ox.nodes.ji && (this.rows = new Int32Array(Ox.nodes.ji));
        const Kx = this.rows,
          hx = Ox.meshes;
        for (let Jx = 0; Jx < hx.looseCount; Jx++) {
          const xx = hx.loose[Jx],
            Ox = rx.nodes[xx];
          Ox && !Ox.isBlocked && Ox.isEnabled() && !Ox.Co.hasAZeroComponent && hx.selects(xx, Hx.frustum) && (this.activate(Ox, xx), this.selectedCount++)
        }
        const cx = hx.selectTextPlanes(Hx.frustum, Kx);
        for (let Jx = 0; Jx < cx; Jx++) {
          const Hx = Kx[Jx],
            hx = rx.nodes[Hx],
            cx = Ox.meshes.parts[Hx];
          if (!hx.isVisible || !(hx.visibility > 0) || 0 === (hx.layerMask & xx.layerMask) || !cx) continue;
          const tx = this.groupOf(Ox.meshes.layer[Hx]).text;
          for (const xx of dh(cx)) tx.units.push(xx), tx.rows.push(Hx);
          this.selectedCount++
        }
      }
      instanceBatch(xx) {
        const Hx = this.batchOf(xx);
        return Hx.dispatched || (Hx.dispatched = Hx.renderSelf = !0, Hx.row = this.rowOf(xx)), Hx
      }
      rowOf(xx) {
        return xx.row
      }
      activate(xx, Hx) {
        if (!xx.HV) {
          const Ox = xx;
          if (Ox.Qtx) {
            const xx = this.batchOf(Ox);
            xx.dispatched = !0, xx.renderSelf = !0, xx.row = Hx
          }
          return void this.dispatch(Ox, Hx, Hx)
        }
        const Ox = xx,
          rx = Ox.mtx;
        if (rx._getWorldMatrixDeterminant() >= 0 !== Ox._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${rx.name}`, `A mirrored InstancedMesh of ${rx.name} is not drawn yet`);
        const Kx = this.batchOf(rx);
        Kx.instances.push(Ox), Kx.rows.push(Hx), Kx.dispatched || (Kx.dispatched = !0, this.dispatch(rx, Hx, this.rowOf(rx)))
      }
      batchOf(xx) {
        let Hx = this.batches.get(xx);
        return Hx || (Hx = {
          frame: 0,
          dispatched: !1,
          renderSelf: !1,
          row: -1,
          instances: [],
          rows: []
        }, this.batches.set(xx, Hx)), Hx.frame !== this.frame && (Hx.frame = this.frame, Hx.dispatched = !1, Hx.renderSelf = !1, Hx.instances.length = 0, Hx.rows.length = 0), Hx
      }
      dispatch(xx, Hx, Ox) {
        const {
          layer: rx,
          parts: Kx
        } = this.model.meshes;
        if (!Kx[Hx]) return;
        const hx = this.groupOf(rx[Hx]),
          cx = xx;
        for (const Jx of dh(Kx[Hx])) {
          const xx = Gh(Jx);
          if (!xx) continue;
          const Hx = xx.needAlphaBlendingForMesh(cx) ? hx.transparent : xx.needAlphaTestingForMesh(cx) ? hx.alphaTest : hx.opaque;
          Hx.units.push(Jx), Hx.rows.push(Ox)
        }
      }
      groupOf(xx) {
        let Hx = this.groups.get(xx);
        return Hx || (Hx = {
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
        }, this.groups.set(xx, Hx)), Hx
      }
    }

    function mh(xx) {
      xx.opaque.length = 0, xx.transparent.length = 0
    }
    class sh {
      constructor() {
        this.UJ = new Map, this.enabled = [], this.groups = new Map, this.Wo = [], this.warned = new Set, this.selected = 0, this.drawn = 0
      }
      add(xx) {
        if (this.UJ.has(xx)) return;
        const Hx = {
          mesh: xx,
          observer: xx.onEffectiveEnabledStateChangedObservable.add((xx => {
            this.aY(Hx, xx)
          })),
          index: -1,
          steady: null
        };
        this.UJ.set(xx, Hx), this.aY(Hx, xx.isEnabled())
      }
      remove(xx) {
        const Hx = this.UJ.get(xx);
        Hx && (Hx.observer.remove(!0), this.aY(Hx, !1), this.UJ.delete(xx))
      }
      dropSteady() {
        for (const xx of this.UJ.values()) xx.steady = null
      }
      base(xx) {
        return this.UJ.get(xx)
      }
      drawStats() {
        return {
          drawn: this.drawn,
          selected: this.selected,
          UJ: this.UJ.size
        }
      }
      forEachSelected(xx) {
        for (const [Hx, Ox] of this.groups) {
          for (const rx of Ox.opaque) xx(rx.owner, "opaque", Hx);
          for (const rx of Ox.transparent) xx(rx.owner, "transparent", Hx)
        }
        for (const Hx of this.Wo) xx(Hx.mesh, "opaque", 0)
      }
      group(xx) {
        return this.groups.get(xx)
      }
      forEachGroup(xx) {
        this.groups.forEach(xx)
      }
      select(xx, Hx) {
        if (this.drawn = 0, this.selected = 0, this.Wo.length = 0, this.groups.forEach(mh), !xx) return;
        const Ox = this.enabled;
        for (let rx = 0; rx < Ox.length; rx++) {
          const Kx = Ox[rx];
          if (Kx.steady && Hx(Kx, xx)) {
            this.selected++, this.Wo.push(Kx);
            continue
          }
          const hx = Kx.mesh;
          if (hx.isBlocked || hx.Co.hasAZeroComponent) continue;
          if (!hx.isVisible || hx.visibility <= 0 || 0 === (hx.layerMask & xx.layerMask)) continue;
          if (hx.Qtx) {
            this.warned.has(hx.name) || (this.warned.add(hx.name), console.warn(`Lite: thin instance base ${hx.name} has InstancedMeshes and is not drawn`));
            continue
          }
          const {
            parts: cx
          } = hx;
          if (!cx) continue;
          hx.computeWorldMatrix(), this.selected++;
          const Jx = this.listsFor(hx.renderingGroupId);
          for (const xx of dh(cx)) {
            const Hx = Gh(xx);
            Hx && (Hx.needAlphaBlendingForMesh(hx) ? Jx.transparent.push(xx) : Jx.opaque.push(xx))
          }
        }
      }
      aY(xx, Hx) {
        if (Hx === xx.index >= 0) return;
        xx.steady = null;
        const Ox = this.enabled;
        if (Hx) xx.index = Ox.length, Ox.push(xx);
        else {
          const Hx = Ox.pop();
          Hx !== xx && (Ox[xx.index] = Hx, Hx.index = xx.index), xx.index = -1
        }
      }
      listsFor(xx) {
        let Hx = this.groups.get(xx);
        return Hx || (Hx = {
          opaque: [],
          transparent: []
        }, this.groups.set(xx, Hx)), Hx
      }
    }
    var nh = Ox(42080);
    class lh {
      constructor() {
        this.bundle = null, this.stale = !0, this.UJ = new Set
      }
    }
    class eh {
      constructor(xx, Hx, Ox) {
        this.device = xx, this.slots = Hx, this.host = Ox, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new lh, this.PU = new lh, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new yK, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = xx => {
          xx.seen !== this.frame && (xx.draw && (xx.draw = null, this.args[5 * xx.slot + 1] = 0, this.argsDirty = !0, this.PU.stale ||= xx.PU), this.frame - xx.seen > 120 && (this.records.delete(xx.unit), this.freeSlots.push(xx.slot), xx.recorded && (this.bundleOf(xx).stale = !0)))
        }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(xx) {
          var Hx, Ox;
          let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Hx = null === (Ox = globalThis.navigator) || void 0 === Ox ? void 0 : Ox.userAgent) && void 0 !== Hx ? Hx : "";
          const Kx = xx.adapterInfo;
          return "intel" === (null === Kx || void 0 === Kx ? void 0 : Kx.vendor) && "gen-12lp" === Kx.architecture && rx.includes("Windows")
        }(xx), (0, nh.I)(this.direct)
      }
      hG() {
        this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, nh.I)(this.directThisFrame)
      }
      add(xx, Hx, Ox, rx) {
        let Kx = this.records.get(xx);
        return Kx || (Kx = this.createRecord(xx), this.records.set(xx, Kx)), Kx.recorded && Eh(Kx, Hx) || (this.bundleOf(Kx).stale = !0), this.place(Kx, Hx, Ox, rx), Kx
      }
      bundleOf(xx) {
        return xx.PU ? this.PU : this.main
      }
      addAgain(xx, Hx, Ox, rx) {
        xx.recorded || (this.bundleOf(xx).stale = !0), this.place(xx, Hx, Ox, rx)
      }
      place(xx, Hx, Ox, rx) {
        xx.seen = this.frame, xx.PU && null === xx.draw && (this.PU.stale = !0), xx.draw = Hx, this.drawn++, Ox && this.slots.write(xx.slot, Ox, rx) && (this.slotsFrom = Math.min(this.slotsFrom, xx.slot), this.slotsTo = Math.max(this.slotsTo, xx.slot));
        const Kx = this.args,
          hx = 5 * xx.slot;
        Kx[hx] === Hx.count && Kx[hx + 1] === Hx.instances && Kx[hx + 2] === Hx.first || (Kx[hx] = Hx.count, Kx[hx + 1] = Hx.instances, Kx[hx + 2] = Hx.first, this.argsDirty = !0, this.PU.stale ||= xx.PU)
      }
      Zo() {
        this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
      }
      forEachDrawn(xx) {
        for (const Hx of this.records.values()) Hx.draw && Hx.seen === this.frame && !Hx.PU && xx(Hx.draw, this.slots.data, Hx.slot * SK / 4)
      }
      resourceDestroyed(xx) {
        this.main.stale ||= this.main.UJ.has(xx), this.PU.stale ||= this.PU.UJ.has(xx)
      }
      execute(xx, Hx, Ox) {
        if (0 === this.drawn) return 0;
        if (this.directThisFrame) return this.encode(xx, Hx, Ox, "direct"), this.drawn;
        const rx = this.host.sceneGroup(Hx);
        if (!rx) return this.main.bundle = null, this.PU.bundle = null, this.recordedSceneGroup = null, this.encode(xx, Hx, Ox, "direct"), this.drawn;
        this.recordedTarget === Ox && this.recordedSceneGroup === rx || (this.recordedTarget = Ox, this.recordedSceneGroup = rx, this.main.stale = !0, this.PU.stale = !0);
        const Kx = this.main,
          hx = this.PU;
        let cx = !1;
        !Kx.stale && Kx.bundle || (Kx.bundle = this.record(Hx, Ox, rx, "indirect"), cx = !0);
        const Jx = (0, nh.l)();
        return (hx.stale || this.rangedEpoch !== Jx) && (this.rangedEpoch = Jx, hx.bundle = this.drawsRanged() ? this.record(Hx, Ox, rx, "PU") : this.noRangedBundle(), cx = !0), cx && (this.bundles = hx.bundle ? [Kx.bundle, hx.bundle] : [Kx.bundle]), xx.executeBundles(this.bundles), xx.setBindGroup(0, rx), this.drawn
      }
      record(xx, Hx, Ox, rx) {
        const Kx = this.device.createRenderBundleEncoder({
          label: "PU" === rx ? "thin-bases-ranged" : "thin-bases",
          colorFormats: xx._colorFormat ? [xx._colorFormat] : [],
          depthStencilFormat: xx._depthStencilFormat,
          sampleCount: xx._sampleCount
        });
        return Kx.setBindGroup(0, Ox), this.encode(Kx, xx, Hx, rx), Kx.finish()
      }
      noRangedBundle() {
        for (const xx of this.records.values()) xx.PU && (xx.recorded = !1);
        return this.PU.UJ.clear(), this.PU.stale = !1, null
      }
      drawsRanged() {
        for (const xx of this.records.values())
          if (xx.PU && xx.draw) return !0;
        return !1
      }
      encode(xx, Hx, Ox, rx) {
        const Kx = [];
        for (const tx of this.records.values()) "direct" !== rx && tx.PU !== ("PU" === rx) || (tx.recorded = !1, tx.draw && Kx.push(tx));
        Kx.sort(Rh);
        const hx = "direct" === rx ? null : "PU" === rx ? this.PU : this.main;
        null === hx || void 0 === hx || hx.UJ.clear(), this.binder.reset();
        let cx = !1;
        for (const tx of Kx) {
          var Jx;
          const Kx = tx.draw,
            Sx = this.host.pipelineFor(Kx, Hx, Ox);
          if (!Sx) {
            this.host.pipelineCompiling(Kx, Ox) ? cx = !0 : hx && this.keep(tx, Kx, hx.UJ);
            continue
          }
          let Dx;
          if (tx.PU && "indirect" !== rx) {
            const xx = tx.unit.owner;
            Dx = "direct" === rx && (0, nh.u)(xx) || (0, nh.n)(xx) || void 0
          }
          if (hx && this.keep(tx, Kx, hx.UJ), 0 === (null === (Jx = Dx) || void 0 === Jx ? void 0 : Jx.count)) continue;
          this.binder.bind(xx, Kx, Sx, this.slots.bindGroup, tx.slot * SK);
          const ox = 5 * tx.slot;
          if ("indirect" === rx) {
            Kx.indexBuffer ? xx.drawIndexedIndirect(this.argsBuffer, 4 * ox) : xx.drawIndirect(this.argsBuffer, 4 * ox);
            continue
          }
          const ix = this.args;
          Dx ? ph(xx, null !== Kx.indexBuffer, ix, ox, Dx) : Kx.indexBuffer ? xx.drawIndexed(ix[ox], ix[ox + 1], ix[ox + 2], 0, 0) : xx.draw(ix[ox], ix[ox + 1], ix[ox + 2], 0)
        }
        hx && (hx.stale = cx)
      }
      keep(xx, Hx, Ox) {
        xx.recorded = !0, xx.pipelineKey = Hx.pipelineKey, xx.materialGroup = Hx.material.bindGroup, xx.vertexBuffers.length = 0, xx.vertexBuffers.push(...Hx.vertexBuffers), xx.vertexOffsets = Hx.vertexOffsets, xx.indexBuffer = Hx.indexBuffer, xx.indexFormat = Hx.indexFormat;
        for (const rx of Hx.vertexBuffers) Ox.add(rx);
        Hx.indexBuffer && Ox.add(Hx.indexBuffer), Ox.add(Hx.material.buffer);
        for (const rx of Hx.material.bound) rx && Ox.add(rx)
      }
      createRecord(xx) {
        let Hx = this.freeSlots.pop();
        return void 0 === Hx && (Hx = this.slotCount++, this.grow()), {
          unit: xx,
          slot: Hx,
          PU: void 0 !== (0, nh.n)(xx.owner),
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
        if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.PU.stale = !0), 5 * this.slotCount > this.args.length) {
          const xx = new Uint32Array(2 * this.args.length);
          xx.set(this.args), this.args = xx, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

    function ph(xx, Hx, Ox, rx, Kx) {
      const hx = Ox[rx + 1],
        cx = Kx.data;
      for (let Jx = 0; Jx < Kx.count; Jx++) {
        const Kx = Math.min(cx[2 * Jx], hx),
          tx = Math.min(cx[2 * Jx + 1], hx - Kx);
        0 !== tx && (Hx ? xx.drawIndexed(Ox[rx], tx, Ox[rx + 2], 0, Kx) : xx.draw(Ox[rx], tx, Ox[rx + 2], Kx))
      }
    }

    function Eh(xx, Hx) {
      if (xx.pipelineKey !== Hx.pipelineKey || xx.materialGroup !== Hx.material.bindGroup || xx.indexBuffer !== Hx.indexBuffer || xx.indexFormat !== Hx.indexFormat || xx.vertexOffsets !== Hx.vertexOffsets || xx.vertexBuffers.length !== Hx.vertexBuffers.length) return !1;
      for (let Ox = 0; Ox < xx.vertexBuffers.length; Ox++)
        if (xx.vertexBuffers[Ox] !== Hx.vertexBuffers[Ox]) return !1;
      return !0
    }

    function Rh(xx, Hx) {
      return xh(xx.draw, Hx.draw)
    }
    const Uh = new WeakMap,
      qh = {
        depth: !1,
        sunShadow: !1
      };

    function Lh(xx, Hx) {
      let Ox = Uh.get(xx);
      Ox || (Ox = new Map, Uh.set(xx, Ox));
      const rx = `${Hx.depth?"-depth":""}${Hx.sunShadow?"-shadow":""}${Hx.shadowMask?"-mask":""}`;
      let Kx = Ox.get(rx);
      if (!Kx) {
        const hx = [{
          binding: CH.d,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform",
            minBindingSize: CH.h
          }
        }, {
          binding: CH.x,
          visibility: GPUShaderStage.VERTEX,
          buffer: {
            type: "read-only-storage"
          }
        }];
        Hx.depth && hx.push({
          binding: CH.q,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), Hx.sunShadow && hx.push(... function() {
          const xx = GPUShaderStage.FRAGMENT,
            Hx = CH.r;
          return [{
            binding: Hx.uniform,
            visibility: xx,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: Hx.aX,
            visibility: xx,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: Hx.special,
            visibility: xx,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: Hx.volume,
            visibility: xx,
            texture: {
              sampleType: "float",
              viewDimension: "3d"
            }
          }, {
            binding: Hx.sampler,
            visibility: xx,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: Hx.entities,
            visibility: xx,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: Hx.entityGrids,
            visibility: xx,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }()), Hx.shadowMask && hx.push({
          binding: CH.t,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), Kx = xx.createBindGroupLayout({
          label: `${Hx.depth?"terrain-":""}shader-pack-inputs${rx}`,
          entries: hx
        }), Ox.set(rx, Kx)
      }
      return Kx
    }

    function Vh(xx) {
      return Lh(xx, qh)
    }

    function wh(xx, Hx) {
      if (!Hx) return !1;
      const Ox = (0, kH.h)(xx);
      return !!Ox && hr(Ox, Hx)
    }

    function Bh(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!Qr(Hx)) return [];
      return [Lh(xx, {
        depth: ur(Hx.packVariant),
        sunShadow: wh(Hx.packVariant, Ox),
        shadowMask: rx
      })]
    }
    class Zh {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.device = xx, this.sunShadow = Ox, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(CH.h), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = xx.createBuffer({
          label: "shader-pack-inputs",
          size: CH.h,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const rx = (0, CH.z)(Hx);
        this.textures = xx.createBuffer({
          label: "shader-pack-textures",
          size: rx.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), xx.queue.writeBuffer(this.textures, 0, rx), this.bindGroup = xx.createBindGroup({
          label: "shader-pack-inputs",
          layout: Vh(xx),
          entries: this.entries()
        })
      }
      entries() {
        return [{
          binding: CH.d,
          resource: {
            buffer: this.buffer
          }
        }, {
          binding: CH.x,
          resource: {
            buffer: this.textures
          }
        }]
      }
      write(xx, Hx, Ox) {
        (0, CH.D)(this.data, {
          seconds: xx.seconds(),
          lit: Ox,
          renderOffset: xx.renderOffset(),
          rOx: xx.rOx(),
          eyePosition: Hx,
          shadowDirection: xx.shadowDirection()
        }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
      }
      bindGroupFor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const rx = Hx ? this.sunShadow : null;
        if ((Hx || Ox) && !rx) throw new Error("A shader pack program binds sun shadows on a page without them");
        if (!xx && !rx) return this.bindGroup;
        (xx && xx !== this.depthView || Ox && Ox !== this.maskView) && (this.depthView = null !== xx && void 0 !== xx ? xx : this.depthView, this.maskView = null !== Ox && void 0 !== Ox ? Ox : this.maskView, this.groups.clear());
        const Kx = (xx ? 1 : 0) | (rx ? 2 : 0) | (Ox ? 4 : 0);
        let hx = this.groups.get(Kx);
        if (!hx) {
          const Hx = this.entries();
          xx && Hx.push({
            binding: CH.q,
            resource: xx
          }), rx && Hx.push(...rx.entries()), Ox && Hx.push({
            binding: CH.t,
            resource: Ox
          }), hx = this.device.createBindGroup({
            label: `${xx||Ox?"terrain-":""}shader-pack-inputs${xx?"-depth":""}${rx?"-shadow":""}${Ox?"-mask":""}`,
            layout: Lh(this.device, {
              depth: !!xx,
              sunShadow: !!rx,
              shadowMask: !!Ox
            }),
            entries: Hx
          }), this.groups.set(Kx, hx)
        }
        return hx
      }
      bind(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        xx.setBindGroup(CH.g, this.bindGroupFor(Hx, Ox, rx))
      }
    }

    function gh(xx, Hx, Ox) {
      if (xx.gpuVersion === Hx.gpuBuffersVersion) return !0;
      let rx;
      do {
        if (rx = Hx.gpuBuffersVersion, !Ch(xx, Hx, Ox)) return !1
      } while (Hx.gpuBuffersVersion !== rx);
      return xx.gpuVersion = rx, xx.fitInstances = 0, !0
    }

    function Ch(xx, Hx, Ox) {
      let rx = null;
      for (let hx = 0; hx < xx.slotData.length; hx++) {
        var Kx;
        const cx = xx.slotData[hx],
          Jx = cx ? Hx.gpuBuffer(cx) : Ox;
        if (!Jx) return !1;
        cx && xx.layout.instanceEnds[hx] < 0 && Hx.cover(cx, Number.POSITIVE_INFINITY), xx.buffers[hx] = Jx;
        const tx = xx.aHx[hx] + (cx ? Hx.gpuOffset(cx) : 0);
        tx !== (null !== (Kx = rx) && void 0 !== Kx ? Kx : xx.offsets)[hx] && (rx ??= xx.offsets.slice(), rx[hx] = tx), xx.ends[hx] = cx ? Hx.gpuEnd(cx) : Jx.size
      }
      return rx && (xx.offsets = rx), !0
    }

    function kh(xx, Hx, Ox, rx) {
      if (Hx <= xx.fitInstances) return null;
      const {
        layout: Kx,
        ends: hx,
        offsets: cx,
        slotData: Jx,
        aHx: tx
      } = xx;
      let Sx = !1;
      for (let Dx = 0; Dx < Kx.buffers.length; Dx++) {
        const xx = Kx.instanceEnds[Dx];
        if (xx < 0) continue;
        const rx = (Hx - 1) * Kx.buffers[Dx].arrayStride + xx;
        if (hx[Dx] - cx[Dx] < rx) return {
          index: Dx,
          needed: rx
        };
        const ox = Jx[Dx];
        ox && Ox.cover(ox, tx[Dx] + rx) && (Sx = !0)
      }
      return Sx && gh(xx, Ox, rx), xx.fitInstances = Hx, null
    }
    var yh = Ox(40176),
      vh = Ox(40204);
    const xc = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
      Hc = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
      Oc = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
      rc = `((vertexInputs.aPackedLightLevels >> 16u) | ${MH.e.placed}u)`,
      Kc = "u32(vertexInputs.aShaderPackItem.x)",
      hc = `${MH.e.lifeform}u`;

    function cc(xx) {
      return "item" === xx.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
    }
    const Jc = "bloxdSpEnchant",
      tc = "floor(finalWorld[3].xyz)";

    function Sc(xx, Hx, Ox) {
      return "placed" === Hx.kind && xx.reads[Ox].includes("bloxdFragmentBlockPosition")
    }

    function Dc(xx, Hx) {
      let [Ox, rx] = xx;
      return Ox === Hx.point && rx === Hx.code
    }

    function oc(xx, Hx) {
      var Ox;
      return null === (Ox = xx.find((xx => xx[Hx]))) || void 0 === Ox ? void 0 : Ox[Hx]
    }

    function ic(xx, Hx) {
      const Ox = oc(xx, "texture"),
        rx = oc(xx, "enchantTier"),
        Kx = oc(xx, "glow"),
        hx = oc(xx, "overlay"),
        cx = hx ? Hx.filter((xx => Dc(xx, hx))).length : 0;
      return hx && 1 === cx ? {
        texture: Ox,
        overlay: hx,
        enchantTier: rx,
        glow: Kx
      } : {
        texture: Ox,
        enchantTier: rx,
        glow: Kx
      }
    }

    function Xc(xx) {
      if ("item" === xx.kind) {
        return {
          vertexFlags: `(${Kc} & 0xffffu)`,
          varying: "vPackItem",
          value: Kc,
          flags: "(fragmentInputs.vPackItem & 0xffffu)",
          enchantTier: "(fragmentInputs.vPackItem >> 16u)"
        }
      }
      return xx.defines.BLOXD_LIGHT_WORD ? {
        vertexFlags: rc,
        varying: "vPackFlags",
        value: rc,
        flags: "fragmentInputs.vPackFlags",
        enchantTier: "0u"
      } : null
    }

    function Ic(xx) {
      return "lifeform" === xx.kind ? hc : "0u"
    }

    function jc(xx) {
      return !!xx.BLOXD_PLUGIN_ENCHANTMENT
    }

    function Nc(xx, Hx) {
      const {
        enchantTier: Ox
      } = Hx;
      return Ox && jc(Hx.defines) && "lifeform" === Hx.kind && zc(xx, "enchantTier") ? Ox : null
    }

    function Ac(xx, Hx) {
      return jc(Hx.defines) && zc(xx, "enchantSpeed")
    }

    function fc(xx) {
      const {
        overlay: Hx,
        defines: Ox
      } = xx;
      if (!Hx || !Ox.DIFFUSE) return null;
      const rx = Ox.VERTEXCOLOR || Ox.INSTANCESCOLOR && Ox.INSTANCES;
      return `vec4f(${Hx.colour}.rgb * uniforms.vDiffuseInfos.y${rx?" * fragmentInputs.vColor.rgb":""}, ${Hx.colour}.a)`
    }
    const Tc = "fragmentInputs.vPackTexture";

    function ac(xx) {
      const {
        atlas: Hx,
        defines: Ox,
        texture: rx
      } = xx;
      if (Hx || !Ox.DIFFUSE) return null;
      if (rx) return {
        texture: "diffuseSampler",
        ...rx
      };
      const Kx = {
        texture: "diffuseSampler",
        cells: null,
        layers: [],
        uv: `fragmentInputs.${1===Ox.DIFFUSEDIRECTUV?"vMainUV1":2===Ox.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
      };
      if ("box" !== xx.kind) return Kx;
      if (!Ox.BLOXD_PLUGIN_ANIMATED) return {
        ...Kx,
        id: Tc
      };
      const hx = zx.b.WGSL,
        cx = (0, zx.Ab)(hx, "uAnimStatesNum"),
        Jx = (0, zx.gb)(hx, (0, yh.c)(hx), cx),
        tx = "fragmentInputs.vMainUV1";
      return {
        texture: "diffuseSampler",
        cells: `vec2f(1.0, ${cx})`,
        layers: [Jx],
        uv: `vec2f(${tx}.x, ${tx}.y * ${cx} - ${Jx})`,
        levelUv: tx,
        id: Tc
      }
    }

    function Pc(xx, Hx) {
      return "box" === Hx.kind && !!xx.hooks.surface && null !== ac(Hx)
    }

    function zc(xx, Hx) {
      return xx.reads.fragment.includes(Hx)
    }

    function Wc(xx) {
      return !!xx.BLOXD_LIGHTING && !xx.BLOXD_UNLIT
    }

    function Yc(xx, Hx, Ox, rx) {
      const Kx = xx.filter((xx => {
        let [Ox, rx] = xx;
        return "CUSTOM_FRAGMENT_BEFORE_FOG" === Ox && rx === Hx
      }));
      if (1 !== Kx.length) throw new Error(`A model program for shader packs has ${0===Kx.length?"no":"more than one"} ${rx} code before fog (lite/modelShaderPack.ts)`);
      return xx.map((xx => xx === Kx[0] ? [xx[0], Ox] : xx))
    }

    function Fc(xx, Hx, Ox, rx) {
      const {
        hooks: Kx
      } = xx, {
        kind: hx,
        defines: cx
      } = Hx, Jx = [...Ox];
      var tx;
      Hx.atlas && Kx.surface && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", ir("atlasIdxIn")]), "item" === hx && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", (0, zx.d)(zx.b.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), Pc(xx, Hx) && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", (0, zx.d)(zx.b.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (tx = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Dr}[min(u32(${tx}) - 1u, arrayLength(&${Dr}) - 1u)], ${tx} > 0.5);\n`)]);
      const Sx = Xc(Hx);
      Sx && (Kx.surface || Kx.light) && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Sx.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${Sx.varying} = ${Sx.value};`]);
      let Dx = rx;
      if (Sc(xx, Hx, "fragment") && (Jx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${tc});`]), Dx = [...Dx, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), zc(xx, "localPosition") && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${cc(Hx)};`]), jc(cx) && Kx.surface) {
        Ac(xx, Hx) && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
        const Ox = Nc(xx, Hx);
        Ox && Jx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${Ox});`]);
        const rx = (0, zx.nb)(zx.b.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
        Dx = [...Yc(Dx, (0, vh.j)(zx.b.WGSL), rx, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, vh.c)(Jc)]]
      }
      const {
        overlay: ox
      } = Hx;
      ox && fc(Hx) && Kx.surface && (Dx = Dx.filter((xx => !Dc(xx, ox))));
      const ix = Kx.light ? function(xx) {
        return "placed" === xx.kind ? {
          name: "terrain",
          engine: (0, BH.S)(zx.b.WGSL),
          pack: (0, BH.ob)(zx.b.WGSL)
        } : xx.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
          name: "entity",
          engine: (0, BH.M)(zx.b.WGSL),
          pack: (0, BH.ib)(zx.b.WGSL)
        } : null
      }(Hx) : null;
      if (ix && (Dx = Yc(Dx, ix.engine, ix.pack, `${ix.name} light`), "placed" !== hx && Wc(cx))) {
        const xx = cx.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, zx.Ab)(zx.b.WGSL, "uEntityLightLevels") : (0, zx.Gb)(zx.b.WGSL, "aLightLevels");
        Jx.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${BH.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, BH.lb)(zx.b.WGSL, xx)])
      }
      return {
        vertexCode: Jx,
        fragmentCode: Dx
      }
    }

    function uc(xx, Hx, Ox, rx) {
      return rr(xx, Hx, Ox, rx, "model")
    }
    const dc = "\t@builtin(position) position: vec4f,\n";

    function Gc(xx, Hx) {
      const Ox = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(xx)[0];
      return `${Ox}${Hx}${xx.slice(Ox.length)}`
    }

    function bc(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const {
        hooks: Kx
      } = Hx, hx = hr(Hx, rx), {
        kind: cx,
        defines: Jx
      } = Ox, tx = function(xx, Hx) {
        var Ox, rx, Kx, hx;
        const {
          defines: cx
        } = Hx, Jx = Xc(Hx), tx = !!cx.FOG, Sx = jc(cx), Dx = null !== (Ox = null === Jx || void 0 === Jx ? void 0 : Jx.enchantTier) && void 0 !== Ox ? Ox : Nc(xx, Hx) ? "fragmentInputs.vPackEnchantTier" : "0u", ox = "lifeform" === Hx.kind && !cx.ALPHAFROMDIFFUSE;
        return {
          vertexFlags: null !== (rx = null === Jx || void 0 === Jx ? void 0 : Jx.vertexFlags) && void 0 !== rx ? rx : Ic(Hx),
          vertexLocalPosition: cc(Hx),
          flags: null !== (Kx = null === Jx || void 0 === Jx ? void 0 : Jx.flags) && void 0 !== Kx ? Kx : Ic(Hx),
          normal: "normalW",
          alpha: ox ? "alpha * baseColor.a" : "alpha",
          alphaOut: ox ? "baseColor.a" : "alpha",
          lambert: "diffuseBase.r",
          diffuse: "diffuseColor",
          emissive: "emissiveColor",
          ambient: "uniforms.vAmbientColor",
          fogColour: tx ? "frame.vFogColor" : "vec3f(0.0)",
          fogAlpha: tx ? "1.0 - fog" : "0.0",
          enchantTier: Dx,
          enchantColour: Sx ? `${Jc}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
          enchantSpeed: Ac(xx, Hx) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
          localPosition: zc(xx, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
          overlayColour: fc(Hx),
          glow: null !== (hx = Hx.glow) && void 0 !== hx ? hx : null
        }
      }(Hx, Ox), Sx = xx.textures.filter((xx => /^textureAtlas\d+$/.test(xx.name))).length, Dx = Ox.atlas && Sx > 0 ? {
        count: Sx,
        layers: Ox.atlas.layers,
        width: Ox.atlas.width,
        sampler: "textureAtlas0Sampler",
        frame: xx.material.slots.has("uAnimDataPerTex") ? (Hx, Ox) => Cr(Hx, Ox, function(xx) {
          const Hx = xx.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
          return {
            xi: "frame.animTick",
            stride: "uniforms.uAnimData.y",
            count: "uniforms.uAnimData.z",
            perTexture: xx => `uniforms.uAnimDataPerTex[${xx}]${Hx}`
          }
        }(xx)) : null
      } : null, ox = "placed" === cx ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", ix = null !== Dx && void 0 !== Dx ? Dx : ac(Ox), Xx = function(xx, Ox) {
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return `${(0,CH.A)()}${Jr(Hx,Ox)}${rx}${Ir(xx)}${xr}${ox}${Hx.code}`
      };
      let {
        vertex: Ix,
        fragment: jx
      } = xx;
      const Nx = Nr(Kx, tx);
      if (Nx) {
        const xx = Sc(Hx, Ox, "vertex") ? `\tbloxdSpCell = ${tc};\n` : "";
        Ix = uc(Ix, xc, `${xx}${Nx.slice(1)}${xc}`, "vertex")
      }
      const Ax = `${tr(Hx,hx,function(xx,Hx){return Hx.TWOSIDEDLIGHTING?xx:`select(-(${xx}), ${xx}, fragmentInputs.frontFacing)`}(tx.normal,Jx),tx.flags)}${Ar(Kx,Hx.strict,Hx.program,ix,tx)}`;
      Ax && (jx = uc(jx, Hc, `${Ax.slice(1)}${Hc}`, "surface")), hx && Hx.sunShadow && !Jx.TWOSIDEDLIGHTING && (jx = uc(jx, dc, `${dc}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
      const fx = ar(Kx);
      if (fx) {
        const xx = Tr(Kx, Wc(Jx), !0, tx);
        jx = uc(jx, Oc, `${xx}${fx.slice(1)}${Oc}`, "light")
      }
      const Tx = Pc(Hx, Ox) ? or : "";
      return {
        ...xx,
        vertex: Gc(Ix, Xx(Dx, !1, Tx)),
        fragment: Gc(jx, Xx(ix, hx))
      }
    }
    const Mc = {
      name: "earthSky",
      uniqueId: -1
    };
    class Qc {
      constructor(xx, Hx) {
        this.resources = xx, this.epoch = Hx, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
      }
      release() {
        for (const xx of this.instances.values()) xx.released = !0, this.resources.destroyBuffer(xx.buffer);
        this.instances.clear()
      }
    }

    function mc(xx) {
      return xx.failed && null !== xx.packGroup
    }
    class sc {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new sh,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Qh;
        this.device = xx, this.resources = Hx, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.AHx = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new yK, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyProgram = null, this.earthSkyUniforms = null, this.earthSkyFrom = null, this.drawDefines = void 0, this.modelUniforms = new Th((xx => this.modelSlot(xx).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, QH.b)("Lite: "), this.renderStates = new Ih(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (xx, Hx) => this.keepSteady(xx, Hx), this.lists = void 0, this.slotCount = 0, this.AHx = rx, this.modelMeshes = Kx, this.lists = new vK(Kx, rx, this, this.warnOnce), this.drawDefines = new Dh(Hx, this.warnOnce, ((xx, Hx, Ox) => this.programWithModel(xx, Hx, Ox)), mc), this.vertexLayouts = new Wh(Hx, xx.limits, this.warnOnce), this.sceneLayout = WH(xx), this.frameLayout = xx.createBindGroupLayout({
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
        }), this.frameBuffer = xx.createBuffer({
          label: "meshes-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.meshSlots = new uh(xx, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = xx.createBuffer({
          label: "meshes-zero-attribute",
          size: 16,
          usage: GPUBufferUsage.VERTEX
        }), this.thinBundle = new eh(xx, new uh(xx, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
          pipelineFor: (xx, Hx, Ox) => this.pipelineFor(xx, Hx, Ox),
          pipelineCompiling: (xx, Hx) => !xx.program.failed && !1 !== this.pipelines.get(`${xx.pipelineKey}|${Hx}`),
          sceneGroup: xx => {
            const Hx = Ox(xx);
            return Hx || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Hx
          }
        }), Hx.onDestroy = xx => {
          this.thinBundle.resourceDestroyed(xx)
        }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
      }
      renderable(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Kx = {
          order: xx,
          isTransparent: Hx,
          _direct: !Hx,
          bind: (xx, Hx) => this.createBinding(Kx, Hx, Ox, rx)
        };
        return Kx
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      prepare(xx, Hx, Ox) {
        var rx;
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this.frame++, this.view = Hx, this.drawDefines.view = Hx, this.thinBundle.hG(), this.writeFrameUniforms();
        const hx = null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.defineFor("model")) && void 0 !== rx ? rx : 0;
        this.drawDefines.modelPackVariant = hx, Kx && 0 !== hx && (this.packInputs ??= new Zh(this.device, Kx.textureLayers(), this.sunShadow), this.packInputs.write(Kx, Hx.eye, Kx.cN())), this.lists.clear(), this.slotCount = 0;
        const cx = xx.activeCamera;
        this.AHx.select(cx, this.keepSteadyBase), this.modelMeshes.select(cx, Hx), Ox && this.pushEarthSky(Ox), this.lists.collect(xx), this.thinBundle.Zo(), this.uploadMeshSlots()
      }
      pushDraws(xx, Hx, Ox, rx, Kx, hx) {
        let cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Jx = hx.length;
        for (let tx = 0; tx < Ox; tx++) {
          const Ox = Hx[tx];
          let Jx = this.retainedDraw(xx, Ox, rx, Kx);
          if (void 0 === Jx && (Jx = this.drawFor(xx, Ox, rx, Kx), this.retain(Ox, Jx)), Jx) {
            const xx = Ox.owner,
              Hx = cx ? cx[tx] : -1;
            Jx.slotOffset = Hx < 0 ? this.writeMeshSlot(xx.getWorldMatrix().m, xx.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Hx], 16 * Hx), hx.push(Jx)
          }
        }
        return hx.length - Jx
      }
      bundleDraws(xx, Hx, Ox) {
        let rx = 0;
        for (const Kx of Hx) {
          let Hx = this.retainedDraw(xx, Kx, Ox, !1);
          const hx = void 0 !== Hx;
          if (void 0 === Hx && (Hx = this.drawFor(xx, Kx, Ox, !1), this.retain(Kx, Hx)), Hx) {
            const xx = Kx.owner,
              Ox = this.thinBundle.add(Kx, Hx, xx.getWorldMatrix().m, xx.visibility);
            hx && this.steadyFrom(Kx, Hx, Ox), rx++
          }
        }
        return rx
      }
      steadyFrom(xx, Hx, Ox) {
        const rx = xx.owner,
          Kx = this.AHx.base(rx),
          hx = rx.material,
          {
            drawState: cx,
            instance: Jx
          } = Hx.inputs.retained;
        if (!Kx || !hx || 1 !== xx.parts.materials.length || Gh(xx) !== hx) return;
        const tx = Kx.steady ??= {
          unit: xx,
          material: hx,
          visibility: 1,
          draw: Hx,
          record: Ox,
          drawState: cx,
          instance: Jx,
          bindGroup: null,
          gpuVersion: -1,
          fitInstances: 0,
          worldFlag: -1,
          handedFrame: -1,
          phase: this.steadyPhase++ % 8
        };
        tx.unit = xx, tx.material = hx, tx.visibility = rx.visibility, tx.draw = Hx, tx.record = Ox, tx.drawState = cx, tx.instance = Jx, tx.bindGroup = Jx.bindGroup, tx.gpuVersion = this.resources.gpuBuffersVersion, tx.fitInstances = Hx.inputs.fitInstances, tx.worldFlag = rx.getWorldMatrix().updateFlag, tx.handedFrame = this.frame
      }
      keepSteady(xx, Hx) {
        const Ox = xx.steady;
        if (Ox.handedFrame !== this.frame - 1 || (this.frame + Ox.phase) % 8 === 0) return !1;
        const rx = xx.mesh,
          {
            unit: Kx,
            draw: hx,
            instance: cx,
            drawState: Jx
          } = Ox,
          tx = rx.forcedInstanceCount || rx.WHx;
        if (!rx.isVisible || rx.Qtx || rx.visibility !== Ox.visibility || 0 === (rx.layerMask & Hx.layerMask) || rx.material !== Ox.material || 0 !== rx.renderingGroupId || rx.hasVertexAlpha || !this.drawDefines.definesHold(Jx, Kx, Jx.instancing) || Ox.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(hx.inputs, Kx, Jx.instancing, hx.program) || hx.program.failed || cx.released || tx <= 0 || tx > Ox.fitInstances) return !1;
        if (cx.frame !== this.frame && this.bindMaterial(cx, this.modelUniforms.refreshModelUniforms(rx.qL(), cx, cx.model, this.view)), !cx.bindable || cx.bindGroup !== Ox.bindGroup) return !1;
        const Sx = rx.computeWorldMatrix(),
          Dx = Sx.updateFlag !== Ox.worldFlag;
        return Ox.worldFlag = Sx.updateFlag, hx.instances = tx, this.thinBundle.addAgain(Ox.record, hx, Dx ? Sx.m : null, Ox.visibility), Ox.handedFrame = this.frame, this.AHx.drawn++, !0
      }
      retainedDraw(xx, Hx, Ox, rx) {
        const Kx = this.inputs.get(Hx),
          hx = null === Kx || void 0 === Kx ? void 0 : Kx.retained;
        if (!Kx || !hx) return;
        const {
          drawState: cx,
          program: Jx,
          instance: tx,
          instancing: Sx
        } = hx, Dx = Hx.owner;
        if (Kh(Dx) !== Sx) return;
        const ox = this.instanceCount(Dx, Sx);
        if (ox <= 0) return null;
        if (tx.released || Jx.failed || cx.program !== Jx || !this.drawDefines.programCurrent(cx, Hx, Sx, Ox) || !this.inputsStamped(Kx, Hx, Sx, Jx) || Dx.isUnIndexed !== hx.unIndexed || this.indexKey(Hx) !== hx.indexData) return;
        if (hx.indexBuffer && hx.gpuVersion !== this.resources.gpuBuffersVersion) {
          const xx = this.resources.gpuBuffer(hx.indexData);
          if (!xx) return;
          hx.indexBuffer = xx, hx.gpuVersion = this.resources.gpuBuffersVersion
        }
        let ix = !1;
        if (tx.frame !== this.frame && (ix = this.modelUniforms.refreshModelUniforms(xx, tx, tx.model, this.view)), !this.bindMaterial(tx, ix) || !this.withGpuBuffers(Kx) || !this.instanceBuffersFit(Dx.name, Kx, ox)) return null;
        const Xx = this.makeDraw(Jx, Kx, this.renderStates.renderState(cx.model, Dx, rx, Kx.state), tx, ox);
        return this.setRange(Xx, Hx, hx.indexBuffer, hx.indexData), Xx
      }
      retain(xx, Hx) {
        const Ox = this.drawDefines.drawStates.get(xx);
        if (!Hx || !Ox || Ox.program !== Hx.program) {
          const Hx = this.inputs.get(xx);
          return void(Hx && (Hx.retained = null))
        }
        const rx = xx.owner,
          Kx = Ox.instancing,
          hx = this.indexKey(xx),
          cx = Hx.inputs.retained;
        cx ? (cx.drawState = Ox, cx.instancing = Kx, cx.program = Hx.program, cx.instance = Hx.material, cx.indexData = hx, cx.unIndexed = rx.isUnIndexed, cx.indexBuffer = Hx.indexBuffer, cx.gpuVersion = this.resources.gpuBuffersVersion) : Hx.inputs.retained = {
          drawState: Ox,
          instancing: Kx,
          program: Hx.program,
          instance: Hx.material,
          indexData: hx,
          unIndexed: rx.isUnIndexed,
          indexBuffer: Hx.indexBuffer,
          gpuVersion: this.resources.gpuBuffersVersion
        }
      }
      drawFor(xx, Hx, Ox, rx) {
        const Kx = Hx.owner,
          hx = Gh(Hx);
        if (!hx) return null;
        const cx = hx.getClassName();
        let Jx = null;
        if (function(xx) {
            return "LinesMesh" === xx.getClassName()
          }(Kx)) {
          if (! function(xx) {
              return "ShaderMaterial" === xx.getClassName() && "color" === xx.shaderPath
            }(hx)) return this.warnOnce(`lines:${cx}`, `A LinesMesh with a ${cx} is not drawn yet (${hx.name})`), null;
          Jx = Kx
        } else if ("StandardMaterial" !== cx && "LiteMaterial" !== cx) return this.warnOnce(`class:${cx}`, `${cx} is not drawn yet (${hx.name})`), null;
        const tx = Kh(Kx),
          Sx = this.instanceCount(Kx, tx);
        if (Sx <= 0) return null;
        const Dx = Jx ? this.lineProgramFor(Kx, Ox, tx) : this.drawDefines.programFor(xx, Hx, hx, Ox, tx);
        if (!Dx || Dx.failed) return null;
        const ox = Jx ? null : this.drawDefines.drawStates.get(Hx).model,
          ix = ox ? this.modelInstance(ox, Dx) : this.materialInstance(Kx, Dx);
        let Xx = !1;
        if (ix.frame !== this.frame && (Jx ? fx(ix.ubo, Jx) : Xx = this.modelUniforms.refreshModelUniforms(xx, ix, ix.model, this.view)), !this.bindMaterial(ix, Xx)) return null;
        const Ix = this.meshInputs(Hx, Dx, tx);
        if (!Ix || !this.instanceBuffersFit(Kx.name, Ix, Sx)) return null;
        const jx = this.indexKey(Hx);
        let Nx = null;
        if (jx && !Kx.isUnIndexed && (Nx = this.resources.gpuBuffer(jx), !Nx)) return null;
        const Ax = this.renderStates.renderState(null !== ox && void 0 !== ox ? ox : hx, Kx, rx, Ix.state, Jx ? "line-list" : "triangle-list"),
          Tx = this.makeDraw(Dx, Ix, Ax, ix, Sx);
        return this.setRange(Tx, Hx, Nx, jx), Tx
      }
      indexKey(xx) {
        const Hx = th(xx);
        return Hx ? this.resources.modelIndex(Hx) : null
      }
      setRange(xx, Hx, Ox, rx) {
        Ox && (xx.indexBuffer = Ox, xx.indexFormat = this.resources.indexFormat(rx));
        const Kx = 4 * Hx.range + (Ox ? 0 : 2);
        xx.unit = Hx, xx.first = Hx.parts.bN[Kx], xx.count = Hx.parts.bN[Kx + 1]
      }
      makeDraw(xx, Hx, Ox, rx, Kx) {
        Hx.state !== Ox && (Hx.state = Ox, Hx.pipelineKey = `${xx.id}|${Hx.layout.key}|${Ox.key}`, Hx.pipeline = null);
        const hx = Hx.draw ??= {
          program: xx,
          inputs: Hx,
          pipelineKey: "",
          layout: Hx.layout,
          state: Ox,
          material: rx,
          slotOffset: 0,
          vertexBuffers: Hx.buffers,
          vertexOffsets: Hx.offsets,
          indexBuffer: null,
          indexFormat: "uint16",
          first: 0,
          count: 0,
          instances: Kx,
          unit: null
        };
        return hx.program = xx, hx.pipelineKey = Hx.pipelineKey, hx.state = Ox, hx.material = rx, hx.vertexOffsets = Hx.offsets, hx.indexBuffer = null, hx.instances = Kx, hx
      }
      instanceCount(xx, Hx) {
        switch (Hx) {
          case "thin":
            return xx.forcedInstanceCount || xx.WHx;
          case "instanced":
            return this.prepareInstances(xx);
          case "none":
            return 1
        }
      }
      prepareInstances(xx) {
        const Hx = function(xx, Hx) {
          const Ox = Hx._userInstancedBuffersStorage,
            rx = xx.batchUploads.get(Hx);
          if (rx) {
            var Kx;
            if (rx.layout === (null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.interleavedKinds) && void 0 !== Kx ? Kx : null)) return rx;
            rx.release()
          }
          return new XH(xx, Hx, Ox)
        }(this.resources, xx);
        return Hx.frame !== this.frame && Hx.pack(xx, this.modelMeshes.instanceBatch(xx), this.modelMeshes.worlds, this.frame), Hx.count
      }
      programWithModel(xx, Hx, Ox) {
        const rx = this.modelSlot(xx),
          Kx = oh(rx, xx, Ox),
          hx = this.drawDefines.modelPackKind(xx),
          cx = hx ? function(xx, Hx, Ox, rx) {
            const Kx = (0, Fx.A)(xx, Wx.g.name),
              hx = [];
            for (const {
                feature: tx,
                state: Sx,
                active: Dx
              }
              of xx.features) {
              var cx, Jx;
              const xx = Dx ? null === (cx = (Jx = (0, mH.m)(tx)).eI) || void 0 === cx ? void 0 : cx.call(Jx, Sx) : void 0;
              xx && hx.push(xx)
            }
            return {
              kind: Hx,
              atlas: null !== Kx && void 0 !== Kx && Kx.active ? (0, Wx.b)(Kx.state) : null,
              defines: Ox,
              ...ic(hx, rx)
            }
          }(xx, hx, Hx, rx.fragmentCode) : null;
        if (cx && function(xx) {
            const Hx = xx.defines;
            return (null === xx.atlas || !!Hx.DIFFUSE && 1 === Hx.DIFFUSEDIRECTUV) && !!Hx.NORMAL && !Hx.REFLECTION && !Hx.EMISSIVEASILLUMINATION && !Hx.LINKEMISSIVEWITHDIFFUSE
          }(cx)) {
          const Ox = this.modelPackProgram(xx, Hx, `${Kx}#${hx}#sp${this.drawDefines.modelPackVariant}`, rx, cx);
          if (Ox && !Ox.failed) return Ox
        }
        const Jx = this.programs.get(Kx);
        if (Jx || this.unbuildable.has(Kx)) return null !== Jx && void 0 !== Jx ? Jx : null;
        let tx;
        try {
          tx = bK({
            defines: ch(Hx),
            vertexCode: rx.vertexCode,
            fragmentCode: rx.fragmentCode,
            pluginUniforms: rx.pluginUniforms
          })
        } catch (Sx) {
          return this.unbuildable.add(Kx), this.warnOnce(`build:${Kx}`, `could not build a program for ${xx.name}: ${String(Sx)}`), null
        }
        return this.createProgram(Kx, tx, "standard")
      }
      modelPackProgram(xx, Hx, Ox, rx, Kx) {
        const hx = this.programs.get(Ox);
        if (hx || this.unbuildable.has(Ox)) return null !== hx && void 0 !== hx ? hx : null;
        const cx = this.drawDefines.modelPackVariant;
        let Jx;
        try {
          const xx = function(xx) {
              return (0, kH.e)(xx, "model")
            }(cx),
            Ox = Fc(xx, Kx, rx.vertexCode, rx.fragmentCode);
          Jx = bc(bK({
            defines: ch(Hx),
            ...Ox,
            pluginUniforms: rx.pluginUniforms
          }), xx, Kx, !!this.sunShadow)
        } catch (Dx) {
          return this.unbuildable.add(Ox), this.warnOnce(`build:${Ox}`, `could not build a shader pack program for ${xx.name}, which draws without the pack: ${String(Dx)}`), null
        }
        const tx = wh(cx, !!this.sunShadow),
          Sx = {
            group: this.packInputs.bindGroupFor(null, tx),
            layout: Lh(this.device, {
              depth: !1,
              sunShadow: tx
            })
          };
        return this.createProgram(Ox, Jx, function(xx) {
          return `standard-sp${xx}`
        }(cx), Sx)
      }
      lineProgramFor(xx, Hx, Ox) {
        const rx = Ax(xx, Ox, Hx, this.view);
        let Kx = this.linePrograms.get(rx);
        var hx;
        return Kx || (Kx = this.createProgram(`lines#${rx}`, (hx = function(xx) {
          const Hx = new Map;
          for (let Ox = 0; Ox < Sx.length; Ox++) xx & 1 << Ox && Hx.set(Sx[Ox], !0);
          return Hx
        }(rx), sK({
          defines: hx,
          vertex: QK,
          fragment: mK,
          members: [],
          structName: "MaterialUniforms"
        })), "color"), this.linePrograms.set(rx, Kx)), Kx
      }
      createProgram(xx, Hx, Ox) {
        var rx;
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const hx = this.nextProgramId++,
          cx = `${Ox}-${hx}`,
          Jx = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          tx = [{
            binding: 0,
            visibility: Jx,
            buffer: {
              type: "uniform"
            }
          }];
        for (const ox of Hx.textures) tx.push({
          binding: ox.binding,
          visibility: Jx,
          texture: {
            viewDimension: ox.dimension
          }
        }), tx.push({
          binding: ox.samplerBinding,
          visibility: Jx,
          sampler: {}
        });
        const Sx = this.device.createBindGroupLayout({
            label: cx,
            entries: tx
          }),
          Dx = {
            key: xx,
            id: hx,
            kind: Ox,
            program: Hx,
            vertex: this.device.createShaderModule({
              label: `${cx}-vertex`,
              code: Hx.vertex
            }),
            fragment: this.device.createShaderModule({
              label: `${cx}-fragment`,
              code: Hx.fragment
            }),
            materialLayout: Sx,
            pipelineLayout: this.device.createPipelineLayout({
              label: cx,
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, Sx, ...Kx ? [Kx.layout] : []]
            }),
            packGroup: null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.group) && void 0 !== rx ? rx : null,
            failed: !1
          };
        return this.programs.set(xx, Dx), Dx
      }
      writeFrameUniforms() {
        const xx = this.frameUniforms;
        fh(this.view, xx), this.device.queue.writeBuffer(this.frameBuffer, 0, xx)
      }
      materialInstance(xx, Hx) {
        let Ox = this.materials.get(xx);
        if (!Ox) {
          const Hx = new Map;
          this.materials.set(xx, Hx);
          const {
            resources: rx,
            materials: Kx
          } = this;
          xx.gL.addOnce((() => {
            for (const xx of Hx.values()) xx.released = !0, rx.destroyBuffer(xx.buffer);
            Kx.delete(xx)
          })), Ox = Hx
        }
        let rx = Ox.get(Hx.key);
        return rx || (rx = this.newMaterialInstance(xx, null, Hx), Ox.set(Hx.key, rx)), rx
      }
      modelInstance(xx, Hx) {
        const Ox = this.modelSlot(xx);
        let rx = Ox.instances.get(Hx.key);
        return rx || (rx = this.newMaterialInstance(xx, xx, Hx), Ox.instances.set(Hx.key, rx)), rx
      }
      modelSlot(xx) {
        var Hx;
        let Ox = xx.gpu[dx.h.lite];
        return (null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx.epoch) !== this.resources.epoch && (Ox = new Qc(this.resources, this.resources.epoch), xx.gpu[dx.h.lite] = Ox), Ox
      }
      newMaterialInstance(xx, Hx, Ox) {
        const rx = Ox.program.material.floats,
          Kx = new Float32Array(rx),
          hx = new Map;
        return {
          owner: xx,
          model: Hx,
          program: Ox,
          data: Kx,
          uploaded: new Float32Array(rx).fill(Number.NaN),
          buffer: this.device.createBuffer({
            label: `${xx.name}-uniforms`,
            size: Math.max(16, 4 * rx),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          textures: hx,
          ubo: new Ah(Ox.program.material.slots, Kx, hx),
          bindGroup: null,
          bound: new Array(2 * Ox.program.textures.length).fill(null),
          frame: -1,
          bindable: !1,
          released: !1,
          heldVersion: -1
        }
      }
      pushEarthSky(xx) {
        var Hx;
        const Ox = this.earthSkyProgram ??= this.createProgram("earthSky", {
            vertex: EK + RK,
            fragment: EK + UK,
            attributes: [],
            material: pK,
            textures: []
          }, "earthSky"),
          rx = this.earthSkyUniforms ??= this.newMaterialInstance(Mc, null, Ox);
        this.earthSkyFrom !== xx && (this.earthSkyFrom = xx, rx.data.fill(0)), CK(rx.ubo, xx, this.view);
        const Kx = this.vertexInputs(Ox, Mc, "earthSky", Ox, null);
        if (Ox.failed || !Kx || !this.bindMaterial(rx, !1)) return;
        const hx = null !== (Hx = Kx.state) && void 0 !== Hx ? Hx : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
          cx = this.makeDraw(Ox, Kx, hx, rx, 1);
        cx.count = nK.length;
        const Jx = kK(xx, this.view);
        cx.slotOffset = this.writeMeshSlot(Jx, 1), this.lists.skyDraws.push(cx)
      }
      uploadIfChanged(xx) {
        const {
          data: Hx,
          uploaded: Ox
        } = xx;
        for (let rx = 0; rx < Hx.length; rx++)
          if (Hx[rx] !== Ox[rx]) return Ox.set(Hx), void this.device.queue.writeBuffer(xx.buffer, 0, Hx)
      }
      bindMaterial(xx, Hx) {
        return xx.frame !== this.frame && (xx.frame = this.frame, Hx || this.uploadIfChanged(xx), xx.bindable = this.bindTextures(xx)), xx.bindable
      }
      bindTextures(xx) {
        const {
          program: Hx,
          bound: Ox
        } = xx, rx = Hx.program.textures;
        let Kx = !xx.bindGroup,
          hx = !0;
        for (let cx = 0; cx < rx.length; cx++) {
          const Hx = xx.textures.get(rx[cx].name),
            Jx = Hx ? this.resources.boundTexture(Hx) : null;
          Jx ? Ox[2 * cx] === Jx.view && Ox[2 * cx + 1] === Jx.sampler || (Ox[2 * cx] = Jx.view, Ox[2 * cx + 1] = Jx.sampler, Kx = !0) : (Hx || xx.ubo.expected.has(rx[cx].name) || this.warnOnce(`texture:${xx.owner.name}:${rx[cx].name}`, `${xx.owner.name} has no ${rx[cx].name}`), hx = !1)
        }
        if (!hx) return Kx && (xx.bindGroup = null), !1;
        if (Kx) {
          const Kx = [{
            binding: 0,
            resource: {
              buffer: xx.buffer
            }
          }];
          for (let xx = 0; xx < rx.length; xx++) Kx.push({
            binding: rx[xx].binding,
            resource: Ox[2 * xx]
          }), Kx.push({
            binding: rx[xx].samplerBinding,
            resource: Ox[2 * xx + 1]
          });
          xx.bindGroup = this.device.createBindGroup({
            label: `${xx.owner.name}-material`,
            layout: Hx.materialLayout,
            entries: Kx
          })
        }
        return !0
      }
      writeMeshSlot(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, xx, Hx, Ox), this.slotCount++ * SK
      }
      uploadMeshSlots() {
        this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
      }
      vertexInputs(xx, Hx, Ox, rx, Kx) {
        let hx = this.inputs.get(xx);
        if (!hx || hx.program !== rx || !Yh(Hx, hx, this.resources, Kx)) {
          var cx;
          if (hx = null !== (cx = this.vertexLayouts.resolveInputs(Hx, Ox, rx, Kx)) && void 0 !== cx ? cx : void 0, !hx) return null;
          this.inputs.set(xx, hx)
        }
        return this.withGpuBuffers(hx)
      }
      meshInputs(xx, Hx, Ox) {
        const rx = this.inputs.get(xx);
        if (rx && this.inputsStamped(rx, xx, Ox, Hx)) return this.withGpuBuffers(rx);
        const Kx = xx.owner,
          hx = th(xx),
          cx = this.vertexInputs(xx, Kx, Kx.name, Hx, hx);
        return cx && (cx.geometry = Sh(xx), cx.instanceLayout = this.drawDefines.instanceLayout(Kx, Ox)), cx
      }
      inputsStamped(xx, Hx, Ox, rx) {
        return function(xx, Hx, Ox, rx) {
          return xx.program === Ox && xx.geometry === Sh(Hx) && xx.instanceLayout === rx
        }(xx, Hx, rx, this.drawDefines.instanceLayout(Hx.owner, Ox))
      }
      withGpuBuffers(xx) {
        return gh(xx, this.resources, this.zeroBuffer) ? xx : null
      }
      instanceBuffersFit(xx, Hx, Ox) {
        const rx = kh(Hx, Ox, this.resources, this.zeroBuffer);
        if (rx) {
          const Kx = Hx.ends[rx.index] - Hx.offsets[rx.index] + Hx.aHx[rx.index];
          return this.warnOnce(`overrun:${xx}`, `${xx} draws ${Ox} instances from a ${Kx}-byte buffer (${rx.needed} needed)`), !1
        }
        return !0
      }
      createBinding(xx, Hx, Ox, rx) {
        const Kx = `${Hx._colorFormat}|${Hx._depthStencilFormat}|${Hx._depthCompare}|${Hx._sampleCount}`,
          hx = GH(this.device, Hx);
        if (xx === this.skyLastRenderable) {
          let Ox = null;
          return {
            renderable: xx,
            pipeline: hx,
            draw: xx => Ox ? this.drawSky(xx, Hx, Kx, Ox) : 0,
            update: xx => {
              Ox = xx
            }
          }
        }
        return {
          renderable: xx,
          pipeline: hx,
          draw: xx => (rx ? rx.execute(xx, Hx, Kx) : 0) + this.drawList(xx, Hx, Kx, Ox)
        }
      }
      drawSky(xx, Hx, Ox, rx) {
        const Kx = this.lists.skyDraws,
          hx = Kx.length > 0;
        if (hx) {
          var cx;
          const Ox = (null !== (cx = Hx._depthCompare) && void 0 !== cx ? cx : YH).startsWith("greater") ? 0 : 1;
          xx.setViewport(0, 0, rx.targetWidth, rx.targetHeight, Ox, Ox)
        }
        const Jx = this.drawList(xx, Hx, Ox, Kx);
        return hx && xx.setViewport(0, 0, rx.targetWidth, rx.targetHeight, 0, 1), Jx
      }
      drawList(xx, Hx, Ox, rx) {
        let Kx = 0;
        const hx = this.binder;
        hx.reset();
        for (const cx of rx) {
          const rx = this.pipelineFor(cx, Hx, Ox);
          rx && (hx.bind(xx, cx, rx, this.meshSlots.bindGroup, cx.slotOffset), cx.indexBuffer ? xx.drawIndexed(cx.count, cx.instances, cx.first, 0, 0) : xx.draw(cx.count, cx.instances, cx.first, 0), Kx++)
        }
        return Kx
      }
      pipelineFor(xx, Hx, Ox) {
        var rx, Kx;
        if (xx.program.failed) return null;
        const hx = xx.inputs;
        if (hx.pipeline && hx.pipelineTarget === Ox) return hx.pipeline;
        const cx = `${xx.pipelineKey}|${Ox}`,
          Jx = this.pipelines.get(cx);
        if (void 0 !== Jx) return Jx && (hx.pipeline = Jx, hx.pipelineTarget = Ox), Jx || null;
        this.pipelines.set(cx, null);
        const {
          program: tx,
          layout: Sx,
          state: Dx
        } = xx, ox = {
          label: `standard-${tx.id}`,
          layout: tx.pipelineLayout,
          vertex: {
            module: tx.vertex,
            entryPoint: "main",
            buffers: Sx.buffers
          },
          fragment: fH({
            module: tx.fragment,
            entryPoint: "main"
          }, Hx, Dx.blend, Dx.colourWrite),
          depthStencil: Hx._depthStencilFormat ? {
            format: Hx._depthStencilFormat,
            depthCompare: null !== (rx = null !== (Kx = Dx.depthCompare) && void 0 !== Kx ? Kx : Hx._depthCompare) && void 0 !== rx ? rx : YH,
            depthWriteEnabled: Dx.depthWrite,
            depthBias: Dx.depthBias,
            depthBiasSlopeScale: Dx.depthBiasSlopeScale
          } : void 0,
          multisample: {
            count: Hx._sampleCount
          },
          primitive: {
            topology: Dx.topology,
            frontFace: Dx.frontFace,
            cullMode: Dx.cullMode
          }
        };
        return this.compiling++, this.device.createRenderPipelineAsync(ox).then((xx => {
          this.compiling--, this.pipelines.set(cx, xx)
        }), (xx => {
          this.compiling--, this.reportFailure(tx, cx, xx)
        })), null
      }
      forEachSunShadowCaster(xx) {
        const Hx = this.caster,
          Ox = (Ox, rx, Kx) => {
            const hx = Ox.unit && function(xx) {
              const Hx = xx.material.model;
              return null !== Hx && (Hx.lifeform || Hx.item) && Hx.castsSunShadow && "triangle-list" === xx.state.topology
            }(Ox) ? th(Ox.unit) : null;
            if (!hx) return;
            const cx = Ox.unit.owner;
            switch (Hx.geometry = hx, Hx.skip = cx.noSunShadowVertices, Hx.indexed = null !== Ox.indexBuffer, Hx.first = Ox.first, Hx.count = Ox.count, Hx.Ki = rx, Hx.worldAt = Kx, Hx.instances = null, Hx.instanceCount = 1, Hx.thin = !1, Kh(cx)) {
              case "thin": {
                const xx = cx._thinInstanceDataStorage.matrixData;
                if (!xx) return;
                Hx.instances = xx, Hx.instanceCount = Math.min(Ox.instances, xx.length / 16), Hx.thin = !0;
                break
              }
              case "instanced": {
                const xx = this.resources.batchUploads.get(cx);
                if (!xx || xx.frame !== this.frame || !this.writeBatchCasters(xx)) return;
                break
              }
            }
            xx(Hx)
          };
        for (const rx of this.lists.opaqueDraws) Ox(rx, this.meshSlots.data, rx.slotOffset / 4);
        this.thinBundle.forEachDrawn(Ox)
      }
      writeBatchCasters(xx) {
        const {
          caster: Hx
        } = this, Ox = xx.packedMatrices, rx = xx.count;
        Hx.instances = Ox, Hx.instanceCount = rx;
        let Kx = -1;
        for (let hx = 0; hx < rx; hx++) {
          const Hx = nc(xx.packedRowMesh(hx));
          Hx && Kx < 0 ? (this.casterWorlds.length < 16 * rx && (this.casterWorlds = new Float32Array(Ox.length)), this.casterWorlds.set(Ox.subarray(0, 16 * hx)), Kx = hx) : !Hx && Kx >= 0 && (this.casterWorlds.set(Ox.subarray(16 * hx, 16 * hx + 16), 16 * Kx), Kx++)
        }
        return Kx >= 0 && (Hx.instances = this.casterWorlds, Hx.instanceCount = Kx), Hx.instanceCount > 0
      }
      async reportFailure(xx, Hx, Ox) {
        const rx = [];
        let Kx = !0;
        for (const [hx, cx] of [
            ["vertex", xx.vertex],
            ["fragment", xx.fragment]
          ]) {
          const xx = await cx.getCompilationInfo();
          for (const Hx of xx.messages) Kx &&= "error" !== Hx.type, rx.push(`${hx}:${Hx.lineNum}:${Hx.linePos} ${Hx.type}: ${Hx.message}`)
        }
        if (Kx && !xx.packGroup) return this.pipelines.set(Hx, !1), console.error(`Lite: pipeline ${Hx} failed`, Ox), void DH(this.device, "mesh", xx.kind, Ox);
        xx.failed || (xx.failed = !0, console.error(`Lite: program ${xx.id} failed`, Ox, rx.join("\n"), {
          program: xx.program,
          key: xx.key
        }), DH(this.device, "mesh", xx.kind, Ox, Kx ? null : rx[0]))
      }
    }

    function nc(xx) {
      var Hx, Ox;
      const rx = null === (Hx = xx.yV) || void 0 === Hx || null === (Ox = Hx.aShaderPackItem) || void 0 === Ox ? void 0 : Ox.x;
      return void 0 !== rx && 0 !== (rx & MH.l)
    }
    var lc = Ox(55047),
      ec = Ox(55056),
      pc = Ox(55065),
      Ec = Ox(55013);
    const Rc = [0, 3, 1, 4, 2, 5];

    function Uc(xx, Hx, Ox, rx, Kx) {
      const hx = Ox[0].width;
      try {
        return Kx ? function(xx, Hx, Ox) {
          const rx = (0, Ec.c)(xx, Ox, Ox, 6);
          for (let Kx = 0; Kx < 6; Kx++)(0, Ec.g)(xx, rx, Kx, Hx[Rc[Kx]], {
            invertY: !1
          });
          return rx.texture
        }(xx, Ox, hx) : function(xx, Hx, Ox, rx) {
          const Kx = xx.createTexture({
            label: "sink-cube",
            size: {
              width: Ox,
              height: Ox,
              depthOrArrayLayers: 6
            },
            format: rx,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          });
          for (let hx = 0; hx < 6; hx++) xx.queue.copyExternalImageToTexture({
            source: Hx[Rc[hx]]
          }, {
            texture: Kx,
            origin: {
              x: 0,
              y: 0,
              z: hx
            }
          }, {
            width: Ox,
            height: Ox
          });
          return Kx
        }(Hx, Ox, hx, 1 === rx ? "r8unorm" : "rgba8unorm")
      } finally {
        qc(Ox)
      }
    }

    function qc(xx) {
      for (const Hx of null !== xx && void 0 !== xx ? xx : []) null === Hx || void 0 === Hx || Hx.close()
    }
    async function Lc(xx) {
      const Hx = [],
        Ox = [];
      if (await Promise.all(xx.map(((xx, rx) => (Hx[rx] = null, xx.then((xx => {
          Hx[rx] = xx
        }), (xx => {
          Ox.push(xx)
        })))))), Ox.length > 0) throw qc(Hx), Ox[0];
      return Hx
    }
    class Vc {
      constructor(xx) {
        this.ji = xx, this.starts = [], this.lengths = [], this.used = 0, xx > 0 && (this.starts.push(0), this.lengths.push(xx))
      }
      allocate(xx) {
        const {
          starts: Hx,
          lengths: Ox
        } = this;
        for (let rx = 0; rx < Hx.length; rx++) {
          if (Ox[rx] < xx) continue;
          const Kx = Hx[rx];
          return Ox[rx] === xx ? (Hx.splice(rx, 1), Ox.splice(rx, 1)) : (Hx[rx] += xx, Ox[rx] -= xx), this.used += xx, Kx
        }
        return -1
      }
      free(xx, Hx) {
        this.used -= Hx;
        const Ox = Math.min(xx + Hx, this.ji);
        Ox > xx && this.release(xx, Ox - xx)
      }
      grow(xx) {
        const Hx = this.ji;
        this.ji = xx, this.release(Hx, xx - Hx)
      }
      truncate(xx) {
        const {
          starts: Hx,
          lengths: Ox
        } = this;
        for (let rx = Hx.length - 1; rx >= 0 && Hx[rx] + Ox[rx] > xx; rx--) Hx[rx] >= xx ? (Hx.splice(rx, 1), Ox.splice(rx, 1)) : Ox[rx] = xx - Hx[rx];
        this.ji = xx
      }
      release(xx, Hx) {
        const {
          starts: Ox,
          lengths: rx
        } = this;
        let Kx = 0,
          hx = Ox.length;
        for (; Kx < hx;) {
          const Hx = Kx + hx >> 1;
          Ox[Hx] < xx ? Kx = Hx + 1 : hx = Hx
        }
        const cx = Kx,
          Jx = cx > 0 && Ox[cx - 1] + rx[cx - 1] === xx,
          tx = cx < Ox.length && xx + Hx === Ox[cx];
        Jx && tx ? (rx[cx - 1] += Hx + rx[cx], Ox.splice(cx, 1), rx.splice(cx, 1)) : Jx ? rx[cx - 1] += Hx : tx ? (Ox[cx] = xx, rx[cx] += Hx) : (Ox.splice(cx, 0, xx), rx.splice(cx, 0, Hx))
      }
    }
    const wc = 256;
    class Bc {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
        this.device = xx, this.onReplaced = Hx, this.mergeGap = Ox, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.bN = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
        const Kx = Math.max(wc, Math.ceil(rx / wc) * wc);
        this.bytes = new Uint8Array(Kx), this.words = new Uint32Array(this.bytes.buffer), this.bN = new Vc(Kx / wc)
      }
      get buffer() {
        return this.gpu ??= this.createGpu(this.bytes.byteLength)
      }
      static slotBytes(xx) {
        return Math.max(1, Math.ceil(xx / wc)) * wc
      }
      allocate(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx;
        const rx = Bc.slotBytes(xx),
          Kx = rx / wc;
        let hx = this.bN.allocate(Kx);
        hx < 0 && (this.grow(this.bN.ji + Kx), hx = this.bN.allocate(Kx));
        const cx = hx * wc;
        return this.growTo(cx + Math.max(Ox, rx)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, cx, cx + rx), Hx && this.bytes.set(new Uint8Array(Hx.buffer, Hx.byteOffset, Math.min(Hx.byteLength, rx)), cx), this.markDirty(cx, cx + rx), cx
      }
      growTo(xx) {
        const Hx = Math.ceil(xx / wc);
        Hx > this.bN.ji && this.grow(Hx)
      }
      free(xx, Hx) {
        this.freed.push(xx, Hx)
      }
      write(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (rx <= 0) return;
        rx <= 1024 && 0 === (3 & (xx | Ox | rx)) ? this.copyWords(xx >> 2, Hx.buffer, Ox >> 2, rx >> 2) : this.bytes.set(new Uint8Array(Hx.buffer, Ox, rx), xx);
        let hx = xx + rx;
        if (Kx) {
          const Hx = xx + 4 * Math.ceil(rx / 4);
          this.bytes.fill(0, hx, Hx), hx = Hx
        }
        this.markDirty(xx, hx)
      }
      copyWords(xx, Hx, Ox, rx) {
        let Kx = this.sourceWords.get(Hx);
        Kx || (Kx = new Uint32Array(Hx, 0, Hx.byteLength >> 2), this.sourceWords.set(Hx, Kx));
        const hx = this.words;
        for (let cx = 0; cx < rx; cx++) hx[xx + cx] = Kx[Ox + cx]
      }
      move(xx, Hx, Ox) {
        this.bytes.copyWithin(Hx, xx, xx + Ox), this.markDirty(Hx, Hx + Ox)
      }
      flush() {
        for (const Hx of this.retired) this.onReplaced(Hx), Hx.destroy();
        this.retired.length = 0;
        const xx = this.dirtyStarts.length;
        if (xx > 0) {
          const {
            dirtyStarts: Hx,
            dirtyEnds: Ox,
            order: rx
          } = this;
          rx.length = xx;
          for (let Jx = 0; Jx < xx; Jx++) rx[Jx] = Jx;
          xx > 1 && rx.sort(((xx, Ox) => Hx[xx] - Hx[Ox]));
          const Kx = this.mergeGap;
          let hx = Hx[rx[0]],
            cx = Ox[rx[0]];
          for (let Jx = 1; Jx < xx; Jx++) {
            const xx = rx[Jx];
            Hx[xx] - cx <= Kx ? cx = Math.max(cx, Ox[xx]) : (this.send(hx, cx), hx = Hx[xx], cx = Ox[xx])
          }
          this.send(hx, cx), Hx.length = 0, Ox.length = 0
        }
        this.holding = !1
      }
      Zo() {
        this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
        const xx = this.freed;
        for (let Hx = 0; Hx < xx.length; Hx += 2) this.bN.free(xx[Hx] / wc, xx[Hx + 1] / wc);
        xx.length = 0
      }
      send(xx, Hx) {
        this.device.queue.writeBuffer(this.gpu, xx, this.bytes.buffer, xx, Hx - xx);
        for (const Ox of this.replaced) {
          const rx = Math.min(Hx, Ox.size);
          rx > xx && this.device.queue.writeBuffer(Ox, xx, this.bytes.buffer, xx, rx - xx)
        }
      }
      markDirty(xx, Hx) {
        xx &= -4, Hx = Hx + 3 & -4, this.holding ? (this.dirtyStarts.push(xx), this.dirtyEnds.push(Hx)) : this.send(xx, Hx)
      }
      grow(xx) {
        const Hx = this.bN.ji,
          Ox = Math.max(2 * Hx, xx),
          rx = new Uint8Array(Ox * wc);
        rx.set(this.bytes);
        const Kx = this.gpu;
        this.gpu = this.createGpu(rx.byteLength), this.bytes = rx, this.words = new Uint32Array(rx.buffer), this.bN.grow(Ox), Kx && (this.replaced.push(Kx), this.onReplaced(Kx)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Hx * wc)
      }
      createGpu(xx) {
        return this.device.createBuffer({
          label: "sink-dynamic-arena",
          size: xx,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
        })
      }
    }

    function Zc(xx) {
      return Array.isArray(xx) ? new Float32Array(xx) : xx
    }

    function gc(xx, Hx, Ox, rx, Kx) {
      const hx = Bx(Kx),
        cx = Math.min(Kx, rx.byteLength);
      if (hx === cx && rx.byteOffset % 4 === 0) return void xx.queue.writeBuffer(Hx, Ox, rx.buffer, rx.byteOffset, hx);
      const Jx = new Uint8Array(hx);
      Jx.set(new Uint8Array(rx.buffer, rx.byteOffset, cx)), xx.queue.writeBuffer(Hx, Ox, Jx)
    }

    function Cc(xx, Hx, Ox) {
      const rx = "linear",
        Kx = "nearest";
      let hx = Kx,
        cx = Kx,
        Jx = "nearest",
        tx = !Hx;
      switch (xx) {
        case 11:
          hx = rx, cx = rx;
          break;
        case 3:
          hx = rx, cx = rx, Jx = Hx ? "linear" : "nearest";
          break;
        case 8:
          Jx = Hx ? "linear" : "nearest";
          break;
        case 4:
          break;
        case 5:
          cx = rx;
          break;
        case 6:
          cx = rx, Jx = Hx ? "linear" : "nearest";
          break;
        case 7:
          cx = rx, tx = !0;
          break;
        case 9:
          hx = rx;
          break;
        case 10:
          hx = rx, Jx = Hx ? "linear" : "nearest";
          break;
        case 2:
          hx = rx, cx = rx, Ox > 1 ? (Jx = "linear", tx = !1) : tx = !0;
          break;
        case 12:
          hx = rx, tx = !0;
          break;
        default:
          tx = !0
      }
      return Ox > 1 && !tx ? {
        magFilter: rx,
        minFilter: rx,
        mipmapFilter: "linear",
        maxAnisotropy: Ox
      } : {
        magFilter: hx,
        minFilter: cx,
        mipmapFilter: Jx,
        ...tx ? {
          lodMinClamp: 0,
          lodMaxClamp: 0
        } : {}
      }
    }

    function kc(xx) {
      return 0 === xx ? "clamp-to-edge" : 2 === xx ? "mirror-repeat" : "repeat"
    }
    class yc {
      constructor(xx, Hx) {
        let {
          vertexArena: Ox = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.engine = xx, this.device = Hx, this.buffers = new WeakMap, this.vxx = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = Ox ? this.createArena() : null
      }
      createArena() {
        return new Bc(this.device, (xx => {
          var Hx;
          null === (Hx = this.onDestroy) || void 0 === Hx || Hx.call(this, xx), this.gpuBuffersVersion++
        }))
      }
      rebind(xx, Hx) {
        this.engine = xx, this.device = Hx, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
        for (const Ox of this.liveUploads) Ox.rebind();
        for (const Ox of this.rebindWaiters.splice(0)) Ox()
      }
      flushUploads() {
        var xx;
        null === (xx = this.arena) || void 0 === xx || xx.flush()
      }
      endUploadFrame() {
        var xx;
        null === (xx = this.arena) || void 0 === xx || xx.Zo()
      }
      vertexBufferCreated(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ox ? "sink-dynamic-vertices" : "sink-vertices";
        this.bufferDeleted(xx);
        const Kx = Zc(Hx);
        xx.ji = Kx.byteLength, this.buffers.set(xx, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: Ox && null !== this.arena,
          pending: Kx,
          ownsPending: !1,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: rx
        })
      }
      vertexBufferUpdated(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        const Kx = this.buffers.get(xx);
        if (!Kx) return;
        const hx = Zc(Hx),
          cx = void 0 === rx ? hx.byteLength : Math.min(rx, hx.byteLength);
        this.update(Kx, hx, Ox, cx)
      }
      vertexBufferFloatsUpdated(xx, Hx, Ox, rx) {
        const Kx = this.buffers.get(xx);
        if (!Kx) return;
        const hx = Ox * Float32Array.BYTES_PER_ELEMENT,
          cx = (rx - Ox) * Float32Array.BYTES_PER_ELEMENT;
        Kx.slot >= 0 && cx > 0 && hx + cx <= Kx.size ? this.writeSlot(Kx, hx, Hx, Hx.byteOffset + hx, cx, !1) : Kx.gpu && cx > 0 && hx + cx <= Kx.gpu.size ? this.device.queue.writeBuffer(Kx.gpu, hx, Hx.buffer, Hx.byteOffset + hx, cx) : this.update(Kx, Hx.subarray(Ox, rx), hx, cx)
      }
      indexBufferCreated(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
        this.bufferDeleted(xx);
        const rx = function(xx) {
          if (xx instanceof Uint16Array || xx instanceof Uint32Array) return xx;
          for (let Hx = 0; Hx < xx.length; Hx++)
            if (xx[Hx] >= 65535) return new Uint32Array(xx);
          return new Uint16Array(xx)
        }(Hx);
        xx.is32Bits = 4 === rx.BYTES_PER_ELEMENT, xx.ji = rx.byteLength, this.buffers.set(xx, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: !1,
          pending: rx,
          ownsPending: rx !== Hx,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: Ox
        })
      }
      bufferDeleted(xx) {
        const Hx = this.buffers.get(xx);
        null !== Hx && void 0 !== Hx && Hx.gpu ? (this.destroyBuffer(Hx.gpu), this.gpuBuffersVersion++) : Hx && Hx.slot >= 0 && (this.arena.free(Hx.slot, Hx.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(xx)
      }
      update(xx, Hx, Ox, rx) {
        if (xx.slot >= 0) this.updateSlot(xx, Hx, Ox, rx);
        else if (xx.gpu) {
          if (Ox + Bx(rx) > xx.gpu.size) {
            const Hx = this.device.createBuffer({
                label: xx.label,
                size: Bx(Math.max(2 * xx.gpu.size, Ox + rx)),
                usage: xx.usage | GPUBufferUsage.COPY_SRC
              }),
              Kx = this.device.createCommandEncoder();
            Kx.copyBufferToBuffer(xx.gpu, 0, Hx, 0, xx.gpu.size), this.device.queue.submit([Kx.finish()]), this.destroyBuffer(xx.gpu), this.gpuBuffersVersion++, xx.gpu = Hx
          }
          gc(this.device, xx.gpu, Ox, Hx, rx)
        } else {
          const hx = new Uint8Array(Hx.buffer, Hx.byteOffset, rx),
            cx = xx.pending;
          if (cx && xx.ownsPending && Ox + rx <= cx.byteLength) new Uint8Array(cx.buffer, cx.byteOffset, cx.byteLength).set(hx, Ox);
          else if (cx && 0 === Ox && rx === cx.byteLength && Hx.byteLength === rx) xx.pending = Hx, xx.ownsPending = !1;
          else {
            var Kx;
            const Hx = new Uint8Array(Math.max(null !== (Kx = null === cx || void 0 === cx ? void 0 : cx.byteLength) && void 0 !== Kx ? Kx : 0, Ox + rx));
            cx && Hx.set(new Uint8Array(cx.buffer, cx.byteOffset, cx.byteLength)), Hx.set(hx, Ox), xx.pending = Hx, xx.ownsPending = !0
          }
        }
      }
      updateSlot(xx, Hx, Ox, rx) {
        const Kx = this.arena;
        Ox + Bx(rx) > xx.size && (xx.size = Bx(Math.max(2 * xx.size, Ox + rx)), Kx.growTo(xx.slot + xx.size), this.gpuBuffersVersion++), 0 === rx ? this.writeSlot(xx, Ox, xJ, 0, 4, !1) : this.writeSlot(xx, Ox, Hx, Hx.byteOffset, rx, !0)
      }
      writeSlot(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Hx + (hx ? Bx(Kx) : Kx);
        cx > xx.slotBytes && this.moveSlot(xx, cx), this.arena.write(xx.slot + Hx, Ox, rx, Kx, hx)
      }
      moveSlot(xx, Hx) {
        const Ox = this.arena,
          rx = Bc.slotBytes(Math.max(Hx, Math.min(2 * xx.slotBytes, xx.size))),
          Kx = Ox.allocate(rx, null, xx.size);
        Ox.move(xx.slot, Kx, xx.slotBytes), Ox.free(xx.slot, xx.slotBytes), xx.slot = Kx, xx.slotBytes = rx, this.gpuBuffersVersion++
      }
      cover(xx, Hx) {
        const Ox = this.buffers.get(xx);
        if (!Ox || Ox.slot < 0) return !1;
        const rx = Math.min(Hx, Ox.size);
        return !(rx <= Ox.slotBytes) && (this.moveSlot(Ox, rx), !0)
      }
      destroyBuffer(xx) {
        var Hx;
        null === (Hx = this.onDestroy) || void 0 === Hx || Hx.call(this, xx), xx.destroy()
      }
      gpuBuffer(xx) {
        const Hx = this.buffers.get(xx);
        if (!Hx) return null;
        if (Hx.slot >= 0) return this.arena.buffer;
        if (Hx.arena && Hx.pending) {
          const xx = Hx.pending,
            Ox = this.arena;
          return Hx.size = Bx(xx.byteLength), Hx.slotBytes = Bc.slotBytes(function(xx) {
            const Hx = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength);
            let Ox = Hx.length;
            if (xx.byteOffset % 4 === 0) {
              for (; Ox % 4 !== 0 && 0 === Hx[Ox - 1];) Ox--;
              if (Ox % 4 === 0) {
                const Hx = new Uint32Array(xx.buffer, xx.byteOffset, Ox / 4);
                let rx = Hx.length;
                for (; rx > 0 && 0 === Hx[rx - 1];) rx--;
                Ox = 4 * rx
              }
            }
            for (; Ox > 0 && 0 === Hx[Ox - 1];) Ox--;
            return Ox
          }(xx)), Hx.slot = Ox.allocate(Hx.slotBytes, xx, Hx.size), Hx.pending = null, Ox.buffer
        }
        if (!Hx.gpu && Hx.pending) {
          const xx = Hx.pending;
          Hx.gpu = this.device.createBuffer({
            label: Hx.label,
            size: Bx(xx.byteLength),
            usage: Hx.usage
          }), gc(this.device, Hx.gpu, 0, xx, xx.byteLength), Hx.pending = null
        }
        return Hx.gpu
      }
      gpuOffset(xx) {
        var Hx, Ox;
        const rx = null !== (Hx = null === (Ox = this.buffers.get(xx)) || void 0 === Ox ? void 0 : Ox.slot) && void 0 !== Hx ? Hx : -1;
        return rx < 0 ? 0 : rx
      }
      gpuEnd(xx) {
        var Hx, Ox;
        const rx = this.buffers.get(xx);
        return rx ? rx.slot >= 0 ? rx.slot + rx.size : null !== (Hx = null === (Ox = rx.gpu) || void 0 === Ox ? void 0 : Ox.size) && void 0 !== Hx ? Hx : 0 : 0
      }
      vertexInput(xx, Hx, Ox) {
        var rx, Kx, hx, cx;
        return null !== (rx = null !== (Kx = Ox && this.modelInput(Ox, Hx)) && void 0 !== Kx ? Kx : null === (hx = null !== (cx = this.vxx.get(xx)) && void 0 !== cx ? cx : this.batchUploads.get(xx)) || void 0 === hx ? void 0 : hx.inputs[Hx]) && void 0 !== rx ? rx : null
      }
      modelInput(xx, Hx) {
        const Ox = this.geometrySlot(xx);
        let rx = Ox.inputs.get(Hx);
        if (void 0 === rx) {
          const Kx = xx.vertexAttributes.find((xx => xx.kind === Hx));
          rx = Kx ? new IH(this.modelKey(Ox, Kx.data, !1), Kx.offset, Kx.stride, Kx.components, !1, Kx.glType, Kx.isNormalized) : null, Ox.inputs.set(Hx, rx)
        }
        return rx
      }
      modelIndex(xx) {
        return xx.indexData && this.modelKey(this.geometrySlot(xx), xx.indexData, !0)
      }
      geometrySlot(xx) {
        var Hx;
        let Ox = xx.gpu[dx.h.lite];
        if ((null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx.epoch) !== this.epoch) {
          const Hx = new Map,
            rx = () => {
              for (const xx of Hx.values()) this.bufferDeleted(xx)
            },
            Kx = xx => {
              const Ox = Hx.get(xx);
              Ox && this.vertexBufferUpdated(Ox, xx)
            };
          Ox = {
            keys: Hx,
            inputs: new Map,
            release: rx,
            updated: Kx,
            epoch: this.epoch
          }, xx.gpu[dx.h.lite] = Ox
        }
        return Ox
      }
      modelKey(xx, Hx, Ox) {
        let rx = xx.keys.get(Hx);
        if (!rx) {
          if (Ox) {
            const xx = {
              ji: 0,
              is32Bits: !1
            };
            this.indexBufferCreated(xx, Hx, "model-indices"), rx = xx
          } else rx = {
            ji: 0
          }, this.vertexBufferCreated(rx, Hx, !1, "model-vertices");
          xx.keys.set(Hx, rx)
        }
        return rx
      }
      indexFormat(xx) {
        return xx.is32Bits ? "uint32" : "uint16"
      }
      get texturesLoading() {
        return this.pending
      }
      releaseSlot(xx, Hx) {
        --xx.refs > 0 || (this.releaseTexture(xx), qc(xx.images), null !== Hx && this.textures.delete(Hx))
      }
      load(xx, Hx) {
        const {
          epoch: Ox
        } = this, rx = Hx.decoded = async function(xx) {
          if ("cube" === xx.kind) return async function(xx) {
            if (6 !== xx.length) throw new Error(`${xx.length} files where six faces were expected`);
            const Hx = await Lc(xx.map((xx => vx(xx)))),
              Ox = Hx[0].width;
            return Lc(Hx.map((async xx => {
              if (xx.width === Ox && xx.height === Ox) return xx;
              try {
                return await createImageBitmap(xx, {
                  ...kx,
                  resizeWidth: Ox,
                  resizeHeight: Ox
                })
              } finally {
                xx.close()
              }
            })))
          }(xx.files);
          if ("data" === xx.kind && xx.data) return [await createImageBitmap(new Blob([xx.data]), kx)];
          return [await vx(vc(xx))]
        }(xx.source).then((xx => {
          0 === Hx.refs || Ox !== this.epoch ? qc(xx) : Hx.images = xx
        }));
        this.track(Hx, vc(xx.source), rx, (() => {
          Hx.wanted && !Hx.failed && Hx.refs > 0 && this.upload(xx, Hx)
        }))
      }
      canvasUpdated(xx, Hx, Ox) {
        const {
          state: rx
        } = this.textureSlot(xx);
        rx.dynamicSource = {
          invertY: Hx,
          premultiplied: Ox
        }, rx.dynamic && this.pushDynamic(xx.source, rx)
      }
      async atlasArrays(xx) {
        const {
          device: Hx,
          epoch: Ox
        } = this;
        let rx;
        try {
          rx = await HH(Hx, xx)
        } catch (hx) {
          if (Ox === this.epoch) {
            if (!SH(Hx)) throw hx;
            await new Promise((xx => {
              this.rebindWaiters.push(xx)
            }))
          }
          return this.atlasArrays(xx)
        }
        if (rx.forEach(((Hx, Ox) => {
            this.atlasSources.has(Hx) || this.atlasSources.set(Hx, {
              sources: xx,
              index: Ox,
              stride: rx[0].layers
            })
          })), Ox !== this.epoch) return rx;
        const Kx = (0, lc.c)(this.engine, {
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        });
        for (const cx of rx) this.atlasBindings.has(cx) || this.atlasBindings.set(cx, {
          view: cx.texture.createView({
            dimension: "2d-array"
          }),
          sampler: Kx
        });
        return rx
      }
      boundTexture(xx) {
        const Hx = this.atlasBindings.get(xx);
        if (Hx) return Hx;
        const Ox = this.atlasSources.get(xx);
        if (Ox) return this.rebuildAtlas(xx, Ox), null;
        const rx = xx;
        if (rx.released) return null;
        const Kx = this.textureSlot(rx, !0),
          {
            state: hx
          } = Kx;
        if (!hx.view && (hx.wanted = !0, hx.loading || hx.failed || this.upload(rx, hx), !hx.view)) return null;
        const cx = this.chosenSampler(rx, Kx),
          Jx = Kx.bound;
        return Jx && Jx.view === hx.view && Jx.sampler === cx ? Jx : (Kx.bound = {
          view: hx.view,
          sampler: cx
        }, Kx.bound)
      }
      rebuildAtlas(xx, Hx) {
        let {
          sources: Ox,
          index: rx,
          stride: Kx
        } = Hx;
        if (this.atlasRebuilds.has(xx)) return;
        this.atlasRebuilds.add(xx);
        const {
          epoch: hx
        } = this;
        this.atlasArrays(Ox).then((Hx => {
          Hx[0].layers === Kx && Hx[rx] ? hx === this.epoch && this.atlasBindings.set(xx, this.atlasBindings.get(Hx[rx])) : console.error(`Lite: the new device splits the atlas ${yx(Ox.urls[0])} into other arrays than its materials read`)
        }), (xx => {
          console.error(`Lite: could not build the atlas ${yx(Ox.urls[0])} again on a new device`, xx)
        }))
      }
      textureLoaded(xx) {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = this.heldSlot(xx)) || void 0 === Ox ? void 0 : Ox.state.decoded) && void 0 !== Hx ? Hx : null
      }
      textureFailed(xx) {
        var Hx;
        return !0 === (null === (Hx = this.heldSlot(xx)) || void 0 === Hx ? void 0 : Hx.state.failed)
      }
      heldSlot(xx) {
        const Hx = xx.gpu[dx.h.lite];
        return (null === Hx || void 0 === Hx ? void 0 : Hx.epoch) === this.epoch ? Hx : void 0
      }
      chosenSampler(xx, Hx) {
        const {
          samplingMode: Ox,
          wrapU: rx,
          wrapV: Kx
        } = xx.sampler, hx = Hx.state.hasMips, cx = function(xx, Hx) {
          const {
            bilinear: Ox,
            trilinear: rx
          } = dx.l;
          return !Hx && xx !== Ox || 11 !== xx && xx !== rx && xx !== Ox ? 1 : 4
        }(Ox, hx), Jx = Hx.sampler;
        if (Jx && Jx.samplingMode === Ox && Jx.hasMips === hx && Jx.anisotropy === cx && Jx.wrapU === rx && Jx.wrapV === Kx) return Jx.sampler;
        const tx = this.samplerFor(Ox, hx, cx, rx, Kx);
        return Hx.sampler = {
          samplingMode: Ox,
          hasMips: hx,
          anisotropy: cx,
          wrapU: rx,
          wrapV: Kx,
          sampler: tx
        }, tx
      }
      releaseTexture(xx) {
        var Hx, Ox;
        xx.view && (null === (Ox = this.onDestroy) || void 0 === Ox || Ox.call(this, xx.view));
        null === (Hx = xx.destroy) || void 0 === Hx || Hx.call(xx)
      }
      textureSlot(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = xx.gpu[dx.h.lite];
        if ((null === Ox || void 0 === Ox ? void 0 : Ox.epoch) === this.epoch) return Ox;
        const rx = function(xx) {
          let {
            source: Hx,
            sampler: Ox
          } = xx;
          return "canvas" === Hx.kind ? null : `${Hx.kind}|${vc(Hx)}|${Ox.noMipmap}|${Ox.samplingMode}|${Ox.invertY}`
        }(xx);
        let Kx = null === rx ? void 0 : this.textures.get(rx);
        var hx;
        Kx || (Kx = {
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
          dynamicSource: null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.state.dynamicSource) && void 0 !== hx ? hx : null
        }, null !== rx && (this.textures.set(rx, Kx), this.load(xx, Kx), Hx && !Ox && this.firstBindDecodes++));
        Kx.refs++;
        const cx = Kx,
          {
            epoch: Jx
          } = this,
          tx = {
            state: Kx,
            bound: null,
            sampler: null,
            release: () => {
              Jx === this.epoch && this.releaseSlot(cx, rx)
            },
            epoch: Jx
          };
        return xx.gpu[dx.h.lite] = tx, tx
      }
      samplerFor(xx, Hx, Ox, rx, Kx) {
        const hx = `${xx}|${Hx}|${Ox}|${rx}|${Kx}`;
        let cx = this.samplers.get(hx);
        if (!cx) {
          const Jx = {
            ...Cc(xx, Hx, Ox),
            addressModeU: kc(rx),
            addressModeV: kc(Kx)
          };
          cx = (0, lc.c)(this.engine, Jx), this.samplers.set(hx, cx)
        }
        return cx
      }
      upload(xx, Hx) {
        const {
          source: Ox,
          sampler: rx
        } = xx;
        Hx.hasMips = !rx.noMipmap, "canvas" === Ox.kind ? this.createDynamic(Ox, Hx) : "cube" === Ox.kind ? this.uploadCube(Hx, Ox.luminance) : this.uploadImage(Hx, !0 === rx.invertY, Ox.url)
      }
      uploadImage(xx, Hx, Ox) {
        const [rx] = xx.images;
        xx.images = null;
        const {
          epoch: Kx
        } = this, hx = (0, ec.c)(this.engine, rx, {
          mipMaps: xx.hasMips,
          invertY: Hx,
          srgb: !1
        }).then((Hx => {
          rx.close(), 0 !== xx.refs && Kx === this.epoch ? (xx.view = Hx.view, xx.destroy = Hx.texture.destroy.bind(Hx.texture)) : Hx.texture.destroy()
        }));
        this.track(xx, Ox, hx)
      }
      track(xx, Hx, Ox, rx) {
        const {
          epoch: Kx
        } = this;
        xx.loading = !0, this.pending++, Ox.catch((Ox => {
          Kx === this.epoch && (xx.failed = !0, console.warn(`Lite: could not load texture ${yx(Hx)}`, Ox))
        })).finally((() => {
          Kx === this.epoch && (xx.loading = !1, this.pending--, null === rx || void 0 === rx || rx())
        }))
      }
      uploadCube(xx, Hx) {
        const Ox = xx.images;
        xx.images = null;
        const rx = Uc(this.engine, this.device, Ox, (0, dx.B)(Hx), xx.hasMips);
        xx.view = rx.createView({
          dimension: "cube"
        }), xx.destroy = () => {
          rx.destroy()
        }
      }
      createDynamic(xx, Hx) {
        const {
          canvas: Ox
        } = xx, rx = (0, pc.b)(this.engine, Math.max(1, Ox.width), Math.max(1, Ox.height), {
          mipMaps: Hx.hasMips,
          srgb: !1
        });
        Hx.dynamic = rx, Hx.view = rx.view, Hx.destroy = () => {
          rx.texture.destroy()
        }, this.pushDynamic(xx, Hx)
      }
      pushDynamic(xx, Hx) {
        const Ox = Hx.dynamicSource,
          rx = Hx.dynamic,
          {
            canvas: Kx
          } = xx;
        if (Ox && rx && 0 !== Kx.width && 0 !== Kx.height) return Kx.width !== rx.width || Kx.height !== rx.height ? (this.releaseTexture(Hx), Hx.dynamic = null, Hx.view = null, void this.createDynamic(xx, Hx)) : void(0, pc.d)(this.engine, rx, Kx, {
          invertY: Ox.invertY,
          premultiplyAlpha: Ox.premultiplied
        })
      }
    }

    function vc(xx) {
      return "cube" === xx.kind ? xx.rootUrl : "canvas" === xx.kind ? "canvas" : xx.url
    }
    const xJ = new Uint8Array(4);
    var HJ = Ox(41138);

    function OJ(xx) {
      const Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
      xx._colorAttachment.storeOp = xx._targetSignature._sampleCount > 1 ? Hx : "store";
      const Ox = xx._renderPassDescriptor.depthStencilAttachment;
      Ox && (Ox.depthStoreOp = Hx, Ox.stencilStoreOp && (Ox.stencilStoreOp = Hx))
    }
    var rJ = Ox(40114),
      KJ = Ox(39656),
      hJ = Ox(39734),
      cJ = Ox(42086);
    const JJ = new Float64Array([1, 1, 1]),
      tJ = new Float64Array([0, 1, 0]),
      SJ = new Float64Array(4),
      DJ = new Float32Array(16),
      oJ = new Float64Array(3),
      iJ = new Float64Array(4);

    function XJ(xx, Hx, Ox) {
      xx.fov = Hx.fov, xx.near = Hx.near, xx.far = Hx.far, xx.renderWidth = Ox.renderWidth, xx.renderHeight = Ox.renderHeight, (0, hJ.o)(Hx.holderRotation, 0, SJ, 0), (0, hJ.b)(JJ, 0, SJ, 0, Hx.holderPosition, 0, DJ);
      const rx = Hx.Sxx;
      oJ[0] = rx[0], oJ[1] = rx[1], oJ[2] = rx[2] + 1;
      const Kx = xx.viewMatrix;
      (0, hJ.i)(rx, oJ, tJ, Kx), (0, hJ.h)(Kx, 0, Kx), (0, hJ.l)(Kx, DJ, 0, Kx), (0, hJ.h)(Kx, 0, Kx);
      const hx = xx.worldMatrix;
      (0, hJ.h)(Kx, 0, hx), xx.eye[0] = hx[12], xx.eye[1] = hx[13], xx.eye[2] = hx[14], iJ[0] = xx.fov, iJ[1] = xx.renderWidth / xx.renderHeight, iJ[2] = xx.near, iJ[3] = xx.far, (0, hJ.n)(iJ, xx.projectionMatrix), (0, hJ.l)(Kx, xx.projectionMatrix, 0, xx.viewProjectionMatrix), (0, cJ.e)(xx.viewProjectionMatrix, xx.frustum)
    }

    function IJ(xx, Hx) {
      let Ox = xx.frustumPlanes;
      Ox || (Ox = xx.frustumPlanes = Array.from({
        length: 6
      }, (() => new rJ.b(0, 0, 0, 0))));
      for (let rx = 0; rx < 6; rx++) {
        const xx = Ox[rx].normal;
        xx._x = Hx[4 * rx], xx._y = Hx[4 * rx + 1], xx._z = Hx[4 * rx + 2], xx._isDirty = !0, Ox[rx].d = Hx[4 * rx + 3]
      }
    }

    function jJ(xx, Hx) {
      const Ox = Hx.clearColor;
      xx.clearColour[0] = Ox.r, xx.clearColour[1] = Ox.g, xx.clearColour[2] = Ox.b, xx.clearColour[3] = Ox.a;
      const rx = Hx.ambientColor;
      xx.ambientColour[0] = rx.r, xx.ambientColour[1] = rx.g, xx.ambientColour[2] = rx.b, xx.animationRatio = Hx.animationRatio, xx.frameId = Hx.frameId, xx.version++
    }

    function NJ(xx) {
      const Hx = xx.model.view;
      return Hx.animTick = (0, KJ.e)(), Hx.timeMs = performance.now(), jJ(Hx, xx.oN), xx.model.update(Hx.frameId), Hx
    }

    function AJ(xx) {
      const Hx = xx.oN,
        {
          view: Ox,
          txx: rx
        } = xx.model;
      return XJ(Ox, rx, Hx.rj()), Hx.onBeforeRenderObservable.notifyObservers(Hx), IJ(Hx, Ox.frustum), Hx.onBeforeCameraRenderObservable.notifyObservers(Hx.activeCamera), NJ(xx)
    }
    var fJ = Ox(39702),
      TJ = Ox(39801),
      aJ = Ox(40167);

    function PJ(xx) {
      var Hx, Ox;
      const rx = (0, Fx.fb)(xx);
      if (!rx || rx.diffuseTexture && (0, aJ.h)(xx)) return null;
      const Kx = null === (Hx = (0, Fx.A)(rx, Wx.g.name)) || void 0 === Hx ? void 0 : Hx.state,
        hx = null === (Ox = (0, Fx.A)(rx, yh.b.name)) || void 0 === Ox ? void 0 : Ox.state,
        cx = new Float32Array(16);
      return function(xx, Hx, Ox, rx, Kx) {
        var hx, cx;
        const Jx = nr;
        Kx.set(xx.diffuseColor, Jx.diffuse), Kx[Jx.diffuse + 3] = xx.alpha, Kx.set(xx.ambientColor, Jx.ambientAndCutoff), Kx[Jx.ambientAndCutoff + 3] = xx.alphaCutOff, Kx.set(xx.emissiveColor, Jx.emissiveAndLevel), Kx[Jx.emissiveAndLevel + 3] = null !== (hx = null === (cx = xx.diffuseTexture) || void 0 === cx ? void 0 : cx.level) && void 0 !== hx ? hx : 1, Kx[Jx.anim + 3] = rx ? 1 : 0, null !== Hx && void 0 !== Hx && Hx.animDataPerTex ? (Kx[Jx.anim + 1] = KJ.c, Kx[Jx.anim + 2] = Hx.animDataPerTex.length / 3 - 1) : Ox && (Kx[Jx.anim + 1] = Ox.numAnimStates, Kx[Jx.anim + 2] = Ox.ticksPerAnimState)
      }(rx, Kx, hx, (0, aJ.n)(xx), cx), {
        model: rx,
        atlas: Kx,
        texture: Kx ? "atlas" : rx.diffuseTexture ? "single" : "none",
        animated: Kx ? !!Kx.animDataPerTex : !!hx,
        liquid: (0, aJ.k)(xx),
        customRenderMat: (0, aJ.h)(xx),
        uniformData: cx
      }
    }
    var zJ = Ox(4222);
    class WJ {
      constructor(xx) {
        this.units = xx, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
      }
      get ready() {
        return this.bufferReady && (!this.twin || this.twinReady)
      }
      destroy() {
        var xx;
        this.buffer.destroy(), null === (xx = this.twin) || void 0 === xx || xx.destroy()
      }
    }
    class YJ {
      constructor(xx, Hx) {
        this.arena = xx, this.bN = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.bN = new Vc(Hx);
        const Ox = new WJ(Hx);
        Ox.buffer = this.createBuffer(Ox, !1), this.backings.push(Ox), this.refresh()
      }
      get ji() {
        return this.bN.ji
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
        let xx = 0;
        for (const Hx of this.backings) xx += Hx.units * (this.arena.unitBytes + (Hx.twin ? this.arena.twinUnitBytes : 0));
        return xx
      }
      holds(xx) {
        return xx.start + xx.length <= this.usable
      }
      lost(xx) {
        return this.dropped || xx.start + xx.length > this.ji
      }
      write(xx, Hx) {
        const {
          device: Ox,
          unitBytes: rx
        } = this.arena;
        for (const Kx of this.backings) {
          const hx = (Kx.units - xx.start) * rx;
          hx > 0 && Ox.queue.writeBuffer(Kx.buffer, xx.start * rx, Hx, 0, Math.min(Hx.byteLength, hx))
        }
      }
      writeLight(xx, Hx) {
        const {
          device: Ox,
          twinUnitBytes: rx,
          verticesPerUnit: Kx
        } = this.arena, {
          light: hx,
          count: cx
        } = this.arena.twinLight(Hx, Math.min(Hx.length, xx.length * Kx));
        for (const Jx of this.backings) {
          Jx.twin || (Jx.twin = this.createBuffer(Jx, !0));
          const Hx = (Jx.units - xx.start) * Kx;
          Hx > 0 && Ox.queue.writeBuffer(Jx.twin, xx.start * rx, hx, 0, Math.min(cx, Hx))
        }
      }
      grow(xx) {
        this.arena.assertNotDrawing();
        const {
          device: Hx,
          unitBytes: Ox,
          label: rx
        } = this.arena, Kx = this.backings[this.backings.length - 1], hx = new WJ(xx), cx = Hx.createCommandEncoder({
          label: `${rx}-grow`
        });
        hx.buffer = this.createBuffer(hx, !1), cx.copyBufferToBuffer(Kx.buffer, 0, hx.buffer, 0, Kx.units * Ox), Kx.twin && (hx.twin = this.createBuffer(hx, !0), cx.copyBufferToBuffer(Kx.twin, 0, hx.twin, 0, Kx.units * this.arena.twinUnitBytes)), Hx.queue.submit([cx.finish()]), this.backings.push(hx), this.bN.grow(xx)
      }
      retire() {
        this.dropped = !0, this.refresh()
      }
      drop() {
        if (!this.dropped) {
          this.dropped = !0;
          for (const xx of this.backings) xx.destroy();
          this.refresh(), this.arena.remove(this)
        }
      }
      createBuffer(xx, Hx) {
        const {
          device: Ox,
          unitBytes: rx,
          twinUnitBytes: Kx,
          usage: hx,
          label: cx
        } = this.arena;
        Ox.pushErrorScope("out-of-memory");
        const Jx = Ox.createBuffer({
          label: Hx ? `${cx}-light` : cx,
          size: xx.units * (Hx ? Kx : rx),
          usage: (Hx ? this.arena.twinUsage : hx) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        return this.arena.awaitingVerdict++, Ox.popErrorScope().then((Ox => {
          this.arena.awaitingVerdict--, this.settle(xx, Hx, !Ox, !0)
        }), (Ox => {
          this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${cx} buffer, taken as failed: ${String(Ox)}`), this.settle(xx, Hx, !1, !1)
        })), Jx
      }
      settle(xx, Hx, Ox, rx) {
        const Kx = this.backings.indexOf(xx);
        if (!(this.dropped || Kx < 0)) {
          if (!Ox) {
            if (rx && this.arena.ranOutOfMemory(xx.units, xx.units * (Hx ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === Kx) return void this.drop();
            for (const xx of this.backings.splice(Kx)) xx.destroy();
            return this.bN.truncate(this.backings[Kx - 1].units), this.growable = !1, void this.promote()
          }
          Hx ? xx.twinReady = !0 : (xx.bufferReady = !0, this.arena.allocatedBuffer(xx.units)), this.promote()
        }
      }
      promote() {
        const {
          backings: xx
        } = this;
        let Hx = 0;
        for (; Hx + 1 < xx.length && xx[Hx].ready && xx[Hx + 1].ready;) Hx++;
        for (const Ox of xx.splice(0, Hx)) Ox.destroy();
        this.refresh()
      }
      refresh() {
        const xx = this.backings[0];
        this.buffer = xx.buffer, this.twin = xx.twinReady ? xx.twin : null, this.usable = !this.dropped && xx.bufferReady ? xx.units : 0
      }
    }
    class FJ {
      constructor(xx, Hx, Ox, rx) {
        let {
          verticesPerUnit: Kx = 1,
          twinUsage: hx = GPUBufferUsage.VERTEX
        } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.device = xx, this.unitBytes = Hx, this.usage = Ox, this.label = rx, this.pages = [], this.Bo = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, QH.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Hx % 4 !== 0) throw new Error(`${rx}: ${Hx}-byte units cannot keep every range four-byte aligned`);
        this.verticesPerUnit = Kx, this.twinUsage = hx, this.twinValueBytes = Kx > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * Kx
      }
      twinLight(xx, Hx) {
        if (4 === this.twinValueBytes) return this.widened.length < Hx && (this.widened = new Float32Array(Math.max(Hx, 2 * this.widened.length))), this.widened.set(xx.subarray(0, Hx)), {
          light: this.widened,
          count: Hx
        };
        const Ox = Hx % this.verticesPerUnit;
        if (0 === Ox) return {
          light: xx,
          count: Hx
        };
        const rx = Hx - Ox + this.verticesPerUnit;
        return this.padded.length < rx && (this.padded = new Uint16Array(Math.max(rx, 2 * this.padded.length))), this.padded.set(xx.subarray(0, Hx)), this.padded.fill(0, Hx, rx), {
          light: this.padded,
          count: rx
        }
      }
      allocate(xx) {
        if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), xx > this.limit) return null;
        this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
        for (const Kx of this.pages) {
          const Hx = Kx.bN.allocate(xx);
          if (Hx >= 0) return {
            page: Kx,
            start: Hx,
            length: xx
          }
        }
        const Hx = this.pages[this.pages.length - 1];
        if (null !== Hx && void 0 !== Hx && Hx.canGrow) {
          const Ox = Math.min(this.ceiling, Math.max(2 * Hx.ji, Hx.ji + xx));
          if (Ox - Hx.ji >= xx) return Hx.grow(Ox), {
            page: Hx,
            start: Hx.bN.allocate(xx),
            length: xx
          }
        }
        Hx && Hx !== this.pages[0] && 0 === Hx.bN.used && Hx.drop();
        const Ox = Math.floor(1048576 / this.unitBytes),
          rx = new YJ(this, Math.max(xx, Math.min(this.ceiling, Ox)));
        return this.pages.push(rx), {
          page: rx,
          start: rx.bN.allocate(xx),
          length: xx
        }
      }
      free(xx) {
        this.assertNotDrawing();
        const {
          page: Hx
        } = xx;
        Hx.bN.free(xx.start, xx.length), 0 === Hx.bN.used && Hx !== this.pages[0] && Hx !== this.pages[this.pages.length - 1] && Hx.drop()
      }
      retire() {
        for (const xx of this.pages) xx.retire()
      }
      remove(xx) {
        const Hx = this.pages.indexOf(xx);
        Hx >= 0 && this.pages.splice(Hx, 1)
      }
      ranOutOfMemory(xx, Hx) {
        this.warnOnce("outOfMemory", `out of GPU memory for a ${Hx}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, xx), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, xx) / 2));
        const Ox = performance.now();
        Ox >= this.shortageUntil && (this.forgetFailedAt = Ox + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = Ox + 1e3)
      }
      allocatedBuffer(xx) {
        xx >= this.failed && (this.failed = 1 / 0);
        const Hx = Math.min(2 * xx, Math.floor((xx + this.failed) / 2));
        this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Hx))
      }
      stats() {
        let xx = 0,
          Hx = 0,
          Ox = 0,
          rx = 0;
        for (const Kx of this.pages) xx += Kx.ji, Hx += Kx.bN.used, Ox += Kx.hasTwin ? Kx.ji * this.twinUnitBytes : 0, rx += Kx.allocatedBytes;
        return {
          pages: this.pages.length,
          capacityBytes: xx * this.unitBytes,
          usedBytes: Hx * this.unitBytes,
          twinBytes: Ox,
          allocatedBytes: rx
        }
      }
      assertNotDrawing() {}
      pageLimit() {
        const {
          maxBufferSize: xx,
          maxStorageBufferBindingSize: Hx
        } = this.device.limits;
        let Ox = Math.floor(Math.min(67108864, xx) / this.unitBytes);
        return this.usage & GPUBufferUsage.STORAGE && (Ox = Math.min(Ox, Math.floor(Hx / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (Ox = Math.min(Ox, Math.floor(Hx / this.twinUnitBytes))), Ox
      }
    }
    const uJ = 16383;

    function dJ(xx, Hx, Ox, rx, Kx) {
      let hx = 0;
      for (let cx = Ox; cx < rx; cx += uJ) xx.drawIndexed(6 * Math.min(uJ, rx - cx), 1, 0, Hx + 4 * cx, Kx), hx++;
      return hx
    }
    class GJ {
      constructor(xx, Hx) {
        this.recordsGroup = Hx, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
        const Ox = ZH.d.strideWithoutAtlas;
        this.vertexArena = new FJ(xx, Ox, GPUBufferUsage.VERTEX, `terrain-vertices-${Ox}`), this.quadArena = new FJ(xx, TJ.b, GPUBufferUsage.STORAGE, "terrain-quads", {
          verticesPerUnit: 4,
          twinUsage: GPUBufferUsage.STORAGE
        });
        const rx = (0, gH.e)(new Uint16Array(98298), uJ);
        this.quadPattern = xx.createBuffer({
          label: "terrain-quad-pattern",
          size: rx.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }), xx.queue.writeBuffer(this.quadPattern, 0, rx)
      }
      retire() {
        this.vertexArena.retire(), this.quadArena.retire()
      }
      set(xx, Hx) {
        const Ox = Hx.packedVertices,
          rx = Ox ? this.quadArena.allocate(xx.faceCount) : this.vertexArena.allocate(xx.vertexCount);
        if (!rx) return !1;
        xx.vertices = rx;
        const Kx = Ox ? new Uint8Array(Ox.buffer, Ox.byteOffset, Ox.byteLength) : new Uint8Array(Hx.vertices);
        return rx.page.write(rx, Kx), !0
      }
      setLight(xx, Hx) {
        const {
          vertices: Ox
        } = xx;
        Ox && 0 !== Hx.length && Ox.page.live && (Hx.length < xx.vertexCount ? Ox.page.arena.warnOnce("shortLight", `a part's ${Hx.length} light values are fewer than its ${xx.vertexCount} vertices, so its light is left as it was`) : (Ox.page.writeLight(Ox, Hx), xx.lit = !0))
      }
      lightFullSky(xx, Hx) {
        this.fullSky.length < Hx && (this.fullSky = new Uint16Array(Math.max(Hx, 4096)).fill(zJ.k));
        for (const Ox of xx) {
          const xx = Ox.vertices;
          xx.page.live && (xx.page.writeLight(xx, this.fullSky), Ox.lit = !0)
        }
      }
      backed(xx) {
        const {
          vertices: Hx
        } = xx;
        return !!Hx && Hx.page.holds(Hx)
      }
      lost(xx) {
        const {
          vertices: Hx
        } = xx;
        return !!Hx && Hx.page.lost(Hx)
      }
      release(xx) {
        xx.vertices && xx.vertices.page.arena.free(xx.vertices), xx.vertices = null, xx.lit = !1
      }
      setDrawing(xx) {
        this.forgetBound()
      }
      draw(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Hx.faceCount;
        const hx = Hx.vertices,
          cx = hx.page,
          Jx = Ox ? cx.twin : null;
        if (!cx.holds(hx) || Ox && !Jx) return 0;
        const {
          verticesPerUnit: tx
        } = cx.arena;
        let Sx = hx.start * tx;
        this.boundPattern || (xx.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
        const Dx = rx + Kx;
        if (tx > 1) return cx.buffer === this.boundRecords && Jx === this.boundRecordsLight || (xx.setBindGroup(1, this.recordsGroup(cx.buffer, Jx)), this.boundRecords = cx.buffer, this.boundRecordsLight = Jx), dJ(xx, Sx, rx, Dx, Hx.slot);
        cx.buffer !== this.boundVertices && (xx.setVertexBuffer(0, cx.buffer), this.boundVertices = cx.buffer), Jx && Jx !== this.boundLight && (xx.setVertexBuffer(1, Jx), this.boundLight = Jx);
        const ox = Hx.faceCount;
        return Dx <= ox ? dJ(xx, Sx, rx, Dx, Hx.slot) : dJ(xx, Sx, rx, ox, Hx.slot) + dJ(xx, Sx, Math.max(rx, ox) - ox, Dx - ox, Hx.slot)
      }
      get buffersAwaitingVerdict() {
        let xx = 0;
        for (const Hx of this.arenas()) xx += Hx.awaitingVerdict;
        return xx
      }* arenas() {
        yield this.vertexArena, yield this.quadArena
      }
      forgetBound() {
        this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
      }
    }
    class bJ {
      constructor(xx, Hx, Ox, rx) {
        this.device = xx, this.splitBefore = Hx, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = xx.createBuffer({
          label: "scene-depth-unproject",
          size: 8,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const Kx = xx.createShaderModule({
          label: "scene-depth-copy",
          code: (hx = Ox._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${hx?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
        });
        var hx;
        xx.createRenderPipelineAsync({
          label: "scene-depth-copy",
          layout: "auto",
          vertex: {
            module: Kx,
            entryPoint: "copyVertex"
          },
          fragment: {
            module: Kx,
            entryPoint: "copyFragment",
            targets: [{
              format: "r32float"
            }]
          }
        }).then((xx => {
          this.pipeline = xx, this.building = !1
        }), (xx => {
          this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", xx)
        })), Ox._executeWithTransmission = () => this.execute(Ox, rx)
      }
      get compiling() {
        return this.building
      }
      setWanted(xx) {
        this.wanted = xx
      }
      setPlanes(xx, Hx) {
        xx === this.near && Hx === this.far || (this.near = xx, this.far = Hx, this.unproject[0] = xx / (Hx - xx), this.unproject[1] = Hx * xx / (Hx - xx), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
      }
      get view() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.copy) || void 0 === Hx ? void 0 : Hx.view) && void 0 !== xx ? xx : null
      }
      execute(xx, Hx) {
        var Ox;
        null === (Ox = this.retired) || void 0 === Ox || Ox.destroy(), this.retired = null;
        const rx = zH(Hx),
          Kx = xx._transparentBindings,
          hx = this.wanted && this.pipeline ? this.splitIndex(Kx) : -1,
          cx = xx._colorAttachment,
          Jx = cx.resolveTarget;
        hx >= 0 && (cx.resolveTarget = void 0, OJ(xx, !0));
        let tx = rx.beginRenderPass(xx._renderPassDescriptor);
        tx.setBindGroup(0, xx._sceneBG);
        let Sx = this.drawList(tx, Hx, xx._opaqueBindings, 0, xx._opaqueBindings.length);
        if (Sx += this.drawList(tx, Hx, xx._directBindings, 0, xx._directBindings.length), Sx += this.drawList(tx, Hx, Kx, 0, hx >= 0 ? hx : Kx.length), tx.end(), hx < 0) return Sx;
        OJ(xx);
        const Dx = xx._renderPassDescriptor.depthStencilAttachment,
          {
            depthLoadOp: ox,
            stencilLoadOp: ix
          } = Dx,
          Xx = cx.loadOp;
        cx.resolveTarget = Jx;
        try {
          this.copyDepth(rx, xx), cx.loadOp = "load", Dx.depthLoadOp = "load", ix && (Dx.stencilLoadOp = "load"), tx = rx.beginRenderPass(xx._renderPassDescriptor), tx.setBindGroup(0, xx._sceneBG), Sx += this.drawList(tx, Hx, Kx, hx, Kx.length), tx.end()
        } finally {
          cx.loadOp = Xx, Dx.depthLoadOp = ox, Dx.stencilLoadOp = ix
        }
        return Sx
      }
      splitIndex(xx) {
        for (let Hx = 0; Hx < xx.length; Hx++)
          if (xx[Hx].renderable === this.splitBefore) return Hx;
        return -1
      }
      drawList(xx, Hx, Ox, rx, Kx) {
        let hx = null,
          cx = 0;
        for (let Jx = rx; Jx < Kx; Jx++) {
          const rx = Ox[Jx],
            Kx = rx.renderable.mesh;
          Kx && !1 === Kx.visible || (rx.pipeline !== hx && (xx.setPipeline(rx.pipeline), hx = rx.pipeline), cx += rx.draw(xx, Hx))
        }
        return cx
      }
      copyDepth(xx, Hx) {
        var Ox, rx;
        const Kx = (null !== (Ox = Hx._config.depth) && void 0 !== Ox ? Ox : Hx._config.rt)._depthTexture,
          hx = (null === (rx = this.copy) || void 0 === rx ? void 0 : rx.source) === Kx ? this.copy : this.remakeCopy(Kx),
          cx = xx.beginRenderPass(hx.pass);
        cx.setPipeline(this.pipeline), cx.setBindGroup(0, hx.bindGroup), cx.draw(3), cx.end()
      }
      remakeCopy(xx) {
        var Hx, Ox;
        this.retired = null !== (Hx = null === (Ox = this.copy) || void 0 === Ox ? void 0 : Ox.texture) && void 0 !== Hx ? Hx : null;
        const rx = this.device.createTexture({
            label: "scene-depth",
            size: [xx.width, xx.height],
            format: "r32float",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          Kx = rx.createView(),
          hx = this.device.createBindGroup({
            label: "scene-depth-copy",
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: xx.createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.unprojectBuffer
              }
            }]
          }),
          cx = {
            label: "scene-depth-copy",
            colorAttachments: [{
              view: Kx,
              loadOp: "clear",
              storeOp: "store",
              clearValue: [0, 0, 0, 0]
            }]
          };
        return this.copy = {
          source: xx,
          texture: rx,
          view: Kx,
          bindGroup: hx,
          pass: cx
        }, this.copy
      }
    }
    const MJ = "rgba8unorm";

    function QJ(xx) {
      return xx ? 15 : 1
    }
    class mJ {
      constructor(xx, Hx, Ox, rx) {
        this.device = xx, this.terrain = rx, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Hx._targetSignature._sampleCount > 1, this.cameraBuffer = xx.createBuffer({
          label: "sun-shadow-mask-camera",
          size: 64,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.layout = xx.createBindGroupLayout({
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
        const Kx = xx.createBindGroupLayout({
          label: "sun-shadow-mask-empty",
          entries: []
        });
        this.empty = xx.createBindGroup({
          label: "sun-shadow-mask-empty",
          layout: Kx,
          entries: []
        });
        const hx = xx.createShaderModule({
          label: "sun-shadow-mask",
          code: (cx = this.edge, `${(0,CH.A)()}${Jr({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${cx?CO:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${QJ(cx)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${cx?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
        });
        var cx;
        xx.createRenderPipelineAsync({
          label: "sun-shadow-mask",
          layout: xx.createPipelineLayout({
            bindGroupLayouts: [this.layout, Kx, Kx, Lh(xx, {
              depth: !1,
              sunShadow: !0
            })]
          }),
          vertex: {
            module: hx,
            entryPoint: "maskVertex"
          },
          fragment: {
            module: hx,
            entryPoint: "maskFragment",
            targets: [{
              format: this.maskFormat
            }]
          }
        }).then((xx => {
          this.pipeline = xx, this.building = !1
        }), (xx => {
          this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", xx)
        }));
        const Jx = Hx._executeWithTransmission;
        Hx._executeWithTransmission = xx => this.execute(Hx, Ox, (() => Jx ? Jx(xx) : function(xx, Hx) {
          const Ox = zH(Hx).beginRenderPass(xx._renderPassDescriptor);
          Ox.setBindGroup(0, xx._sceneBG);
          let rx = sJ(Ox, Hx, xx._opaqueBindings);
          return rx += sJ(Ox, Hx, xx._directBindings), rx += sJ(Ox, Hx, xx._transparentBindings), Ox.end(), rx
        }(Hx, Ox)))
      }
      get compiling() {
        return this.building
      }
      get view() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.targets) || void 0 === Hx ? void 0 : Hx.maskView) && void 0 !== xx ? xx : null
      }
      get maskFormat() {
        return this.edge ? "rg32float" : "r8unorm"
      }
      prepare(xx) {
        ! function(xx, Hx) {
          const Ox = xx.worldMatrix,
            rx = xx.projectionMatrix,
            Kx = 1 / rx[0],
            hx = 1 / rx[5],
            cx = xx.far * xx.near / (xx.far - xx.near);
          Hx[0] = xx.eye[0], Hx[1] = xx.eye[1], Hx[2] = xx.eye[2], Hx[3] = 2 ** -23 / cx, Hx[4] = Ox[0] * Kx, Hx[5] = Ox[1] * Kx, Hx[6] = Ox[2] * Kx, Hx[7] = cx, Hx[8] = Ox[4] * hx, Hx[9] = Ox[5] * hx, Hx[10] = Ox[6] * hx, Hx[11] = xx.near / (xx.far - xx.near), Hx[12] = Ox[8], Hx[13] = Ox[9], Hx[14] = Ox[10], Hx[15] = 0
        }(xx, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
      }
      execute(xx, Hx, Ox) {
        if (this.retire(), !this.terrain.readsMask) return Ox();
        const rx = this.targetsFor(xx),
          Kx = zH(Hx),
          hx = xx._renderPassDescriptor.depthStencilAttachment;
        this.edge || (rx.prepass.depthStencilAttachment.view = hx.view);
        const cx = this.terrain.drawPrepass(Kx, rx.prepass, xx._sceneBG);
        if (0 === cx) return Ox();
        if (this.trace(Kx, rx), this.edge) return cx + 1 + Ox();
        const {
          depthLoadOp: Jx,
          stencilLoadOp: tx
        } = hx;
        hx.depthLoadOp = "load", tx && (hx.stencilLoadOp = "load");
        try {
          return cx + 1 + Ox()
        } finally {
          hx.depthLoadOp = Jx, hx.stencilLoadOp = tx
        }
      }
      trace(xx, Hx) {
        const Ox = this.terrain.sunShadowGroup(),
          rx = xx.beginRenderPass(Hx.trace);
        this.pipeline && Ox && (rx.setPipeline(this.pipeline), rx.setBindGroup(0, Hx.bindGroup), rx.setBindGroup(1, this.empty), rx.setBindGroup(2, this.empty), rx.setBindGroup(3, Ox), rx.draw(3)), rx.end()
      }
      retire() {
        const xx = this.retired;
        var Hx;
        xx && (xx.mask.destroy(), xx.normals.destroy(), null === (Hx = xx.depth) || void 0 === Hx || Hx.destroy(), this.retired = null)
      }
      targetsFor(xx) {
        var Hx, Ox;
        const rx = (null !== (Hx = xx._config.depth) && void 0 !== Hx ? Hx : xx._config.rt)._depthTexture;
        return (null === (Ox = this.targets) || void 0 === Ox ? void 0 : Ox.source) === rx ? this.targets : this.remake(xx, rx)
      }
      remake(xx, Hx) {
        var Ox;
        this.retired = this.targets;
        const rx = [Hx.width, Hx.height],
          Kx = this.device.createTexture({
            label: "sun-shadow-mask",
            size: rx,
            format: this.maskFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          hx = this.device.createTexture({
            label: "sun-shadow-prepass-normals",
            size: rx,
            format: MJ,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          cx = null !== (Ox = xx._targetSignature._depthStencilFormat) && void 0 !== Ox ? Ox : Hx.format,
          Jx = this.edge ? this.device.createTexture({
            label: "sun-shadow-prepass-depth",
            size: rx,
            format: cx,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }) : null,
          tx = xx._renderPassDescriptor.depthStencilAttachment,
          Sx = cx.includes("stencil"),
          Dx = {
            label: "sun-shadow-prepass",
            colorAttachments: [{
              view: hx.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [.5, 1, .5, 0]
            }],
            depthStencilAttachment: {
              view: Jx ? Jx.createView() : tx.view,
              depthClearValue: tx.depthClearValue,
              depthLoadOp: "clear",
              depthStoreOp: "store",
              ...Sx ? {
                stencilClearValue: tx.stencilClearValue,
                stencilLoadOp: "clear",
                stencilStoreOp: "store"
              } : {}
            }
          },
          ox = this.device.createBindGroup({
            label: "sun-shadow-mask",
            layout: this.layout,
            entries: [{
              binding: 0,
              resource: (null !== Jx && void 0 !== Jx ? Jx : Hx).createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.cameraBuffer
              }
            }, {
              binding: 2,
              resource: hx.createView()
            }]
          }),
          ix = {
            label: "sun-shadow-mask",
            colorAttachments: [{
              view: Kx.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [QJ(this.edge), 0, 0, 0]
            }]
          };
        return this.targets = {
          source: Hx,
          mask: Kx,
          maskView: Kx.createView(),
          normals: hx,
          depth: Jx,
          bindGroup: ox,
          prepass: Dx,
          trace: ix
        }, this.targets
      }
    }

    function sJ(xx, Hx, Ox) {
      let rx = null,
        Kx = 0;
      for (const hx of Ox) {
        const Ox = hx.renderable.mesh;
        Ox && !1 === Ox.visible || (hx.pipeline !== rx && (xx.setPipeline(hx.pipeline), rx = hx.pipeline), Kx += hx.draw(xx, Hx))
      }
      return Kx
    }
    const nJ = 6e4,
      lJ = {
        status: "ok"
      },
      eJ = {
        status: "skipped"
      };
    async function pJ(xx, Hx) {
      const {
        isCancelled: Ox
      } = xx;
      if (Ox()) return {
        status: "rH"
      };
      const {
        target: rx
      } = Hx;
      if (!rx) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
        status: "skipped"
      };
      const Kx = [],
        hx = Promise.all(Array.from(new Set(xx.materials), (async Ox => {
          Kx.push(await async function(xx, Hx, Ox, rx) {
            const Kx = {
              lighting: xx.lighting,
              dirLightCount: Math.min(xx.dirLightCount, 4),
              eI: xx.runtime
            };
            try {
              const hx = Hx.material(rx);
              return hx && Qr(Hx.programKey(hx, !1, Kx)) ? (await hx.ready, xx.isCancelled() ? lJ : hx.bindGroupLayout ? await async function(xx, Hx, Ox, rx) {
                const {
                  device: Kx
                } = xx;
                let hx, cx;
                Kx.pushErrorScope("validation");
                try {
                  hx = xx.pipelineBuild(Hx, Ox, rx)
                } finally {
                  cx = Kx.popErrorScope().catch((() => null))
                }
                const [Jx, tx] = await Promise.all([cx, hx.built.then((() => null), (xx => null !== xx && void 0 !== xx ? xx : new Error("pipeline failed")))]);
                if (!Jx && !tx) return lJ;
                const Sx = await EJ(hx.module),
                  Dx = Sx.length > 0 ? Sx.map((xx => `${hx.name} ${xx.lineNum}:${xx.linePos}: ${xx.message}`)).join("\n") : `${hx.name}: ${RJ(null!==tx&&void 0!==tx?tx:Jx)}`;
                return {
                  status: "failed",
                  material: Hx.model.name,
                  message: Dx
                }
              }(Hx, hx, Hx.programKey(hx, "none" !== hx.texture, Kx), Ox): (console.warn(`Shader pack: skipped the compile check for "${rx.name}", whose textures failed to load`), eJ)) : lJ
            } catch (hx) {
              return {
                status: "failed",
                material: rx.name,
                message: RJ(hx)
              }
            }
          }(xx, Hx, rx, Ox))
        }))),
        cx = function(xx, Hx) {
          let Ox, rx, Kx = !1;
          const hx = new Promise((hx => {
            var cx;
            Ox = setTimeout((() => {
              hx("timeout")
            }), null !== (cx = Hx.timeoutMs) && void 0 !== cx ? cx : nJ), rx = setInterval((() => {
              Hx.isCancelled() && hx("rH")
            }), 50), xx.lost.then((() => {
              Kx = !0, hx("lost")
            }))
          }));
          return {
            signal: hx,
            lost: () => Kx,
            dispose: () => {
              clearTimeout(Ox), clearInterval(rx)
            }
          }
        }(Hx.device, xx);
      let Jx;
      try {
        Jx = await Promise.race([hx.then((() => "done")), cx.signal])
      } finally {
        cx.dispose()
      }
      if ("rH" === Jx || Ox()) return {
        status: "rH"
      };
      const tx = Kx.find((xx => "failed" === xx.status));
      return tx && "lost" !== Jx && !cx.lost() && await new Promise((xx => {
        setTimeout(xx, 0)
      })), "lost" === Jx || cx.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
        status: "skipped"
      }) : tx ? {
        status: "failed",
        failure: {
          material: tx.material,
          message: tx.message
        }
      } : "timeout" === Jx ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(Sx=xx.timeoutMs)&&void 0!==Sx?Sx:nJ)/1e3} s`), {
        status: "skipped"
      }) : Kx.some((xx => "skipped" === xx.status)) ? {
        status: "skipped"
      } : {
        status: "ok"
      };
      var Sx
    }
    async function EJ(xx) {
      if (!xx) return [];
      try {
        return (await xx.getCompilationInfo()).messages.filter((xx => "error" === xx.type))
      } catch {
        return []
      }
    }

    function RJ(xx) {
      var Hx;
      return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.message) && void 0 !== Hx ? Hx : String(xx)
    }

    function UJ(xx, Hx, Ox, rx, Kx) {
      Qr(Hx) ? EJ(rx).then((Hx => {
        const [rx] = Hx;
        DH(xx, "terrain", Ox, Kx, rx ? `${rx.lineNum}:${rx.linePos} error: ${rx.message}` : null)
      })) : DH(xx, "terrain", Ox, Kx)
    }
    var qJ = Ox(39809),
      LJ = Ox(39822),
      VJ = Ox(39835),
      wJ = Ox(4208);

    function BJ(xx, Hx, Ox, rx, Kx) {
      const hx = Math.hypot(Ox[0], Ox[1], Ox[2]);
      if (!(hx > 0)) return;
      const cx = [Ox[0] / hx, Ox[1] / hx, Ox[2] / hx],
        Jx = [Math.floor(Hx[0]), Math.floor(Hx[1]), Math.floor(Hx[2])],
        tx = [0, 0, 0],
        Sx = [1 / 0, 1 / 0, 1 / 0],
        Dx = [1 / 0, 1 / 0, 1 / 0];
      for (let Xx = 0; Xx < 3; Xx++) cx[Xx] > 0 ? (tx[Xx] = 1, Sx[Xx] = (Jx[Xx] + 1 - Hx[Xx]) / cx[Xx], Dx[Xx] = 1 / cx[Xx]) : cx[Xx] < 0 && (tx[Xx] = -1, Sx[Xx] = (Jx[Xx] - Hx[Xx]) / cx[Xx], Dx[Xx] = -1 / cx[Xx]);
      const {
        Ro: ox
      } = xx;
      let ix = xx.x_(Jx[0], Jx[1], Jx[2]);
      for (;;) {
        const Hx = Sx[0] < Sx[1] ? Sx[0] < Sx[2] ? 0 : 2 : Sx[1] < Sx[2] ? 1 : 2;
        if (Sx[Hx] > rx) return;
        const Ox = tx[Hx] > 0 ? Jx[Hx] + 1 : Jx[Hx];
        Jx[Hx] += tx[Hx], Sx[Hx] += Dx[Hx];
        const hx = xx.x_(Jx[0], Jx[1], Jx[2]),
          cx = hx !== ix && !(xx.opaque[ix] && xx.opaque[hx]);
        if (cx) {
          const rx = [Jx[0], Jx[1], Jx[2]];
          rx[Hx] = Ox;
          const hx = Math.floor(rx[0] / ox),
            cx = Math.floor(rx[1] / ox),
            tx = Math.floor(rx[2] / ox);
          !xx.isDrawn(hx, cx, tx) && xx.hasParts(hx, cx, tx) && Kx.add(`${hx},${cx},${tx}`)
        }
        if (cx && xx.occluders[hx]) return;
        ix = hx
      }
    }

    function ZJ(xx, Hx) {
      return xx.group - Hx.group || xx.nearest - Hx.nearest
    }
    class gJ {
      constructor(xx, Hx) {
        this.device = xx, this.cW = Hx, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
      }
      createBuffer() {
        return this.device.createBuffer({
          label: "terrain-chunk-slots",
          size: this.data.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      allocate() {
        var xx;
        const Hx = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.next++;
        if (8 * Hx >= this.data.length) {
          const xx = new Float32Array(2 * this.data.length);
          xx.set(this.data), this.data = xx, this.words = new Uint32Array(xx.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.cW()
        }
        return Hx
      }
      release(xx) {
        this.free.push(xx)
      }
      set(xx, Hx, Ox, rx, Kx) {
        const hx = 8 * xx + qr;
        this.data[hx] = Hx, this.data[hx + 1] = Ox, this.data[hx + 2] = rx, this.setVisibility(xx, Kx)
      }
      setVisibility(xx, Hx) {
        this.data[8 * xx + Lr] = Hx, this.markDirty(xx, xx)
      }
      setFaces(xx, Hx, Ox) {
        const rx = 8 * xx;
        this.words[rx + Vr] = Hx, this.words[rx + wr] = Ox, this.markDirty(xx, xx)
      }
      markDirty(xx, Hx) {
        this.dirtyMin = Math.min(this.dirtyMin, xx), this.dirtyMax = Math.max(this.dirtyMax, Hx)
      }
      flush() {
        if (this.dirtyMax < this.dirtyMin) return;
        this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
      }
    }
    const CJ = Ur,
      kJ = !0;
    const yJ = {
        arrayStride: 4,
        stepMode: "vertex",
        attributes: [{
          shaderLocation: CJ.packedLight,
          offset: 0,
          format: "float32"
        }]
      },
      vJ = {
        srcFactor: "src-alpha",
        dstFactor: "one-minus-src-alpha",
        operation: "add"
      };
    class xt {
      constructor(xx) {
        this.device = xx, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(sr), this.dirLightUniforms = this.frameUniforms.subarray(mr.dirLights, mr.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, QH.b)(), this.faceGroups = !0, this.visibilityGraph = kJ, this.visCull = kJ, this.visCheck = !1, this.visCullMinDistance = VJ.i, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Kt, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.eI = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new GJ(xx, ((xx, Hx) => this.recordsGroup(xx, Hx))), this.slots = new gJ(xx, (() => {
          this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
        })), this.sceneLayout = WH(xx), this.frameLayout = xx.createBindGroupLayout({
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
        }), this.frameBuffer = xx.createBuffer({
          label: "terrain-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = xx.createSampler({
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
          bind: (xx, Hx) => this.createBinding(this.opaqueRenderable, Hx, !1)
        }, this.transparentRenderable = {
          order: 200,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (xx, Hx) => this.createBinding(this.transparentRenderable, Hx, !0)
        }
      }
      retire() {
        this.geometry.retire()
      }
      installSceneDepth(xx, Hx) {
        this.sceneDepth = new bJ(this.device, this.transparentRenderable, xx, Hx)
      }
      createFrameBindGroup() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
              buffer: null !== xx && void 0 !== xx ? xx : this.slots.buffer
            }
          }, {
            binding: 3,
            resource: {
              buffer: null !== Hx && void 0 !== Hx ? Hx : this.slots.buffer
            }
          }]
        })
      }
      recordsGroup(xx, Hx) {
        const Ox = null !== Hx && void 0 !== Hx ? Hx : xx;
        let rx = this.recordsGroups.get(Ox);
        return rx || (rx = this.createFrameBindGroup(xx, Hx), this.recordsGroups.set(Ox, rx)), rx
      }
      setChunkMesh(xx, Hx, Ox) {
        var rx;
        let Kx = this.chunks.get(xx);
        Kx ? this.geometry.release(Kx) : (Kx = {
          mesh: xx,
          slot: this.slots.allocate(),
          origin: [Ox[0], Ox[1], Ox[2]],
          material: null,
          vertices: null,
          lit: !1,
          faceCount: 0,
          vertexCount: 0,
          packed: !1,
          lostRemeshes: 0,
          lostRetryAt: 0,
          visibility: xx.visibility,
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
        }, this.chunks.set(xx, Kx), this.writeSlot(Kx)), Kx.material = xx.material ? this.materialFor(xx.material) : null, Kx.packed = !!Hx.packedVertices, Kx.vertexCount = (0, TJ.d)(Hx), Kx.faceCount = Kx.vertexCount / 4;
        const hx = null !== (rx = Hx.faceGroups) && void 0 !== rx ? rx : null;
        if (Kx.faceGroups = hx, hx) {
          const xx = qJ.k;
          Kx.planePX = hx[xx], Kx.planeNX = hx[xx + 1], Kx.planePY = hx[xx + 2], Kx.planeNY = hx[xx + 3], Kx.planePZ = hx[xx + 4], Kx.planeNZ = hx[xx + 5]
        }
        this.drawWhole(Kx), 0 !== Kx.faceCount && (this.geometry.set(Kx, Hx) ? (Kx.packed && this.slots.setFaces(Kx.slot, Kx.vertices.start + Kx.faceCount, Kx.faceCount), Hx.RI && this.setChunkMeshLight(xx, Hx.RI)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${Kx.vertexCount} vertices is more than a buffer may hold, and is left out.`))
      }
      setChunkMeshLight(xx, Hx) {
        const Ox = this.chunks.get(xx);
        Ox && this.geometry.setLight(Ox, Hx)
      }
      drawStats() {
        let xx = this.transparent.length;
        for (const Hx of this.opaqueBatches) xx += Hx.meshes.length;
        return {
          drawn: xx,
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
      removeChunkMesh(xx) {
        const Hx = this.chunks.get(xx);
        Hx && (this.geometry.release(Hx), this.slots.release(Hx.slot), this.chunks.delete(xx))
      }
      remeshLost(xx, Hx) {
        this.geometry.release(Hx), Hx.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** Hx.lostRemeshes++);
        const Ox = xx.Ki,
          [rx, Kx, hx] = Ox.CKx(Hx.origin[0], Hx.origin[1], Hx.origin[2]),
          cx = Ox.Lj.Vj(rx, Kx, hx);
        cx && (cx.Uj = !0, cx.Bj = !0, Ox.qj(cx, !1))
      }
      chooseFaceRanges(xx, Hx, Ox) {
        const rx = this.faceRanges;
        xx.faceMask = Ox, xx.rangeCount = (0, LJ.t)(Hx, Ox, rx), xx.first0 = rx[0], xx.count0 = rx[1], xx.first1 = rx[2], xx.count1 = rx[3]
      }
      drawWhole(xx) {
        xx.faceMask = -1, xx.faceEpoch = -1, xx.rangeCount = 1, xx.first0 = 0, xx.count0 = xx.faceCount
      }
      writeSlot(xx) {
        const [Hx, Ox, rx] = this.originOffset;
        this.slots.set(xx.slot, xx.origin[0] - Hx, xx.origin[1] - Ox, xx.origin[2] - rx, xx.visibility)
      }
      materialFor(xx) {
        const Hx = this.materials.get(xx);
        if (Hx) return Hx;
        const Ox = PJ(xx);
        if (!Ox) return this.warnOnce(`material:${xx.name}`, `Lite terrain cannot draw material "${xx.name}"; its chunks are skipped.`), null;
        const {
          model: rx,
          atlas: Kx,
          texture: hx,
          animated: cx,
          uniformData: Jx
        } = Ox, tx = {
          id: this.materials.size,
          model: rx,
          texture: hx,
          animated: cx,
          uniformData: Jx,
          uniformBuffer: this.device.createBuffer({
            label: `terrain-material-${xx.name}`,
            size: Jx.byteLength,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          liquid: Ox.liquid,
          customRenderMat: Ox.customRenderMat,
          atlasCount: 0,
          Mxx: 0,
          atlasLayers: 0,
          bindGroup: null,
          bindGroupLayout: null,
          ready: Promise.resolve(),
          pipelineIds: [null, null, null, null]
        };
        return this.materials.set(xx, tx), this.device.queue.writeBuffer(tx.uniformBuffer, 0, Jx), tx.ready = this.createMaterialBindGroup(tx, Kx).catch((Hx => {
          console.error(`Lite terrain failed to load the textures of material "${xx.name}"`, Hx)
        })), tx
      }
      materialLayout(xx) {
        const Hx = function(xx) {
            const Hx = ["uniforms"];
            if ("atlas" === xx.texture) {
              xx.animated && Hx.push("animData"), Hx.push("sampler");
              for (let Ox = 0; Ox < xx.atlasCount; Ox++) Hx.push("textureArray")
            } else "single" === xx.texture && Hx.push("sampler", "texture");
            return Hx
          }(xx),
          Ox = Hx.join(",");
        let rx = this.materialLayouts.get(Ox);
        if (!rx) {
          const xx = GPUShaderStage.FRAGMENT;
          rx = this.device.createBindGroupLayout({
            label: `terrain-material-${Ox}`,
            entries: Hx.map(((Hx, Ox) => {
              switch (Hx) {
                case "uniforms":
                  return {
                    binding: Ox, visibility: GPUShaderStage.VERTEX | xx, buffer: {
                      type: "uniform"
                    }
                  };
                case "animData":
                  return {
                    binding: Ox, visibility: GPUShaderStage.VERTEX | xx, buffer: {
                      type: "read-only-storage"
                    }
                  };
                case "sampler":
                  return {
                    binding: Ox, visibility: xx, sampler: {
                      type: "filtering"
                    }
                  };
                case "texture":
                  return {
                    binding: Ox, visibility: xx, texture: {
                      sampleType: "float",
                      viewDimension: "2d"
                    }
                  };
                case "textureArray":
                  return {
                    binding: Ox, visibility: xx, texture: {
                      sampleType: "float",
                      viewDimension: "2d-array"
                    }
                  }
              }
            }))
          }), this.materialLayouts.set(Ox, rx)
        }
        return rx
      }
      async createMaterialBindGroup(xx, Hx) {
        const Ox = [{
          buffer: xx.uniformBuffer
        }];
        if (Hx) {
          const rx = await HH(this.device, Hx.sources);
          xx.atlasCount = rx.length, xx.Mxx = rx[0].layerWidth, xx.atlasLayers = rx[0].layers, Hx.animDataPerTex && Ox.push({
            buffer: Zx(this.device, Float32Array.from(Hx.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
          }), Ox.push(this.sampler);
          for (const xx of rx) Ox.push(xx.texture.createView({
            dimension: "2d-array"
          }))
        } else if ("single" === xx.texture) {
          const {
            url: Hx
          } = xx.model.diffuseTexture.source, {
            pixels: rx,
            width: Kx,
            height: hx
          } = await xH(Hx);
          Ox.push(this.sampler), Ox.push(Cx(this.device, rx, Kx, hx, 1, `terrain-${Hx}`).createView({
            dimension: "2d"
          }))
        }
        const rx = this.materialLayout(this.programKey(xx, !1));
        xx.bindGroupLayout = rx, xx.bindGroup = this.device.createBindGroup({
          label: `terrain-material-${xx.model.name}`,
          layout: rx,
          entries: Ox.map(((xx, Hx) => ({
            binding: Hx,
            resource: xx
          })))
        })
      }
      programKey(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const rx = Ox ? Ox.lighting : this.lighting,
          Kx = Ox ? Ox.eI : this.eI,
          hx = {
            texture: xx.texture,
            atlasCount: xx.atlasCount,
            Mxx: xx.Mxx,
            atlasLayers: xx.atlasLayers,
            animated: xx.animated,
            alphaTest: xx.model.transparencyMode === Fx.p.alphaTest,
            lighting: rx,
            dirLightCount: Ox ? Ox.dirLightCount : this.dirLightCount,
            packed: Hx
          };
        if (!Kx) return hx;
        const cx = this.shaderPackFields(xx, Kx),
          Jx = "atlas" === xx.texture && xx.model.transparencyMode === Fx.p.opaque && dr(cx.packVariant);
        return {
          ...hx,
          ...cx,
          alphaTest: hx.alphaTest || Jx
        }
      }
      shaderPackFields(xx, Hx) {
        const Ox = this.packVariant(xx, Hx);
        return void 0 === Ox ? Fr : {
          packVariant: Ox,
          liquid: xx.liquid
        }
      }
      packVariant(xx, Hx) {
        return xx.customRenderMat ? void 0 : function(xx, Hx) {
          const Ox = xx ? xx.defineFor(Hx ? "liquid" : "terrain") : 0;
          return 0 === Ox ? void 0 : Ox
        }(Hx, xx.liquid)
      }
      isBlended(xx) {
        return xx.model.transparencyMode === Fx.p.alphaBlend
      }
      shaderModule(xx, Hx) {
        let Ox = this.modules.get(xx);
        return Ox || (Ox = this.device.createShaderModule({
          label: Hx,
          code: xx
        }), this.modules.set(xx, Ox)), Ox
      }
      pipelineFor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!xx.bindGroupLayout) return null;
        if (!rx) return this.pipelineOf(xx, Hx, Ox);
        const Kx = this.pipelineIdNow(xx, Hx, !0, Ox),
          hx = this.pipelines.get(Kx);
        if (hx) return hx;
        const cx = this.pipelineOf(xx, Hx, Ox);
        return cx && void 0 === hx && this.startPipeline(Kx, xx, {
          ...this.programKey(xx, Hx),
          resting: rx
        }, Ox), cx
      }
      pipelineOf(xx, Hx, Ox) {
        const rx = this.pipelineIdNow(xx, Hx, !1, Ox),
          Kx = this.pipelines.get(rx);
        return void 0 !== Kx ? Kx : (this.startPipeline(rx, xx, this.programKey(xx, Hx), Ox), null)
      }
      pipelineIdNow(xx, Hx, Ox, rx) {
        const {
          lighting: Kx,
          dirLightCount: hx
        } = this, {
          transparencyMode: cx,
          backFaceCulling: Jx
        } = xx.model, tx = this.packVariant(xx, this.eI), Sx = (Hx ? 2 : 0) + (Ox ? 1 : 0), Dx = xx.pipelineIds[Sx];
        if (null !== Dx && Dx.lighting === Kx && Dx.dirLightCount === hx && Dx.packVariant === tx && Dx.transparencyMode === cx && Dx.cull === Jx && Dx.atlasCount === xx.atlasCount && Dx.Mxx === xx.Mxx && Dx.atlasLayers === xx.atlasLayers && Dx.colorFormat === rx._colorFormat && Dx.depthStencilFormat === rx._depthStencilFormat && Dx.sampleCount === rx._sampleCount) return Dx.id;
        const ox = this.programKey(xx, Hx),
          ix = this.pipelineId(xx, Ox ? {
            ...ox,
            resting: Ox
          } : ox, rx);
        return xx.pipelineIds[Sx] = {
          id: ix,
          lighting: Kx,
          dirLightCount: hx,
          packVariant: tx,
          transparencyMode: cx,
          cull: Jx,
          atlasCount: xx.atlasCount,
          Mxx: xx.Mxx,
          atlasLayers: xx.atlasLayers,
          colorFormat: rx._colorFormat,
          depthStencilFormat: rx._depthStencilFormat,
          sampleCount: rx._sampleCount
        }, ix
      }
      pipelineId(xx, Hx, Ox) {
        return Ht(Hx, this.isBlended(xx), xx.model.backFaceCulling, Ox)
      }
      pipelineBuild(xx, Hx, Ox) {
        var rx;
        const Kx = this.pipelineId(xx, Hx, Ox);
        return null !== (rx = this.builds.get(Kx)) && void 0 !== rx ? rx : this.startPipeline(Kx, xx, Hx, Ox)
      }
      startPipeline(xx, Hx, Ox, rx) {
        var Kx;
        this.pipelines.set(xx, null);
        const hx = yr(Ox),
          cx = this.isBlended(Hx),
          Jx = this.shadowMask && rx._depthStencilFormat ? function(xx, Hx, Ox, rx) {
            if (void 0 === xx.packVariant || xx.liquid || Hx) return "none";
            const Kx = (0, kH.h)(xx.packVariant);
            return null === Kx || void 0 === Kx || !Kx.sunShadow || !hr(Kx, Ox) || Kx.discards || xx.alphaTest && dr(xx.packVariant) ? "none" : rx ? "edge" : "plain"
          }(Ox, cx, !!this.sunShadow, rx._sampleCount > 1) : "none";
        let tx;
        try {
          tx = vr(Ox, !!this.sunShadow, Jx)
        } catch (Nx) {
          if (!Qr(Ox)) throw Nx;
          return this.failedPackBuild(xx, Ox, hx, Nx)
        }
        const Sx = this.shaderModule(tx, hx),
          Dx = [];
        Ox.packed || (Dx.push(function(xx, Hx) {
          const Ox = [{
            shaderLocation: CJ.position,
            offset: ZH.d.HK,
            format: "float32x3"
          }, {
            shaderLocation: CJ.normal,
            offset: ZH.d.normalOffset,
            format: "snorm8x4"
          }, {
            shaderLocation: CJ.color,
            offset: ZH.d.colorOffset,
            format: "unorm8x4"
          }];
          return xx && Ox.push({
            shaderLocation: CJ.uv,
            offset: ZH.d.uvOffset,
            format: "float32x2"
          }), Hx && Ox.push({
            shaderLocation: CJ.blockFlagWords,
            offset: ZH.d.normalOffset,
            format: "uint32x2"
          }), {
            arrayStride: ZH.d.strideWithoutAtlas,
            stepMode: "vertex",
            attributes: Ox
          }
        }("none" !== Ox.texture, Qr(Ox))), Ox.lighting && Dx.push(yJ));
        const ox = Hx.model.backFaceCulling,
          ix = {
            label: hx,
            layout: this.device.createPipelineLayout({
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, Hx.bindGroupLayout, ...Bh(this.device, Ox, !!this.sunShadow, "none" !== Jx)]
            }),
            vertex: {
              module: Sx,
              entryPoint: "mainVertex",
              buffers: Dx
            },
            fragment: fH({
              module: Sx,
              entryPoint: "mainFragment"
            }, rx, cx ? vJ : null),
            depthStencil: rx._depthStencilFormat ? {
              format: rx._depthStencilFormat,
              depthCompare: null !== (Kx = rx._depthCompare) && void 0 !== Kx ? Kx : YH,
              depthWriteEnabled: !0
            } : void 0,
            multisample: {
              count: rx._sampleCount
            },
            primitive: {
              topology: "triangle-list",
              frontFace: "ccw",
              cullMode: ox ? "back" : "none"
            }
          },
          Xx = Ox.resting ? 0 : 1;
        this.compiling += Xx;
        const Ix = "none" === Jx ? this.device.createRenderPipelineAsync(ix) : this.startMaskPipelines(Sx, ix, "edge" === Jx);
        Ix.then((Hx => {
          this.compiling -= Xx, this.pipelines.set(xx, Hx)
        }), (xx => {
          this.compiling -= Xx, console.error(`Lite terrain pipeline ${hx} failed`, xx), UJ(this.device, Ox, hx, Sx, xx)
        }));
        const jx = {
          name: hx,
          module: Sx,
          built: Ix
        };
        return this.builds.set(xx, jx), jx
      }
      startMaskPipelines(xx, Hx, Ox) {
        const rx = Hx.depthStencil,
          Kx = this.device.createRenderPipelineAsync(Ox ? Hx : {
            ...Hx,
            depthStencil: {
              ...rx,
              depthCompare: "equal",
              depthWriteEnabled: !1
            }
          }),
          hx = this.device.createRenderPipelineAsync({
            ...Hx,
            label: `${Hx.label}-prepass`,
            fragment: {
              module: xx,
              entryPoint: "prepassFragment",
              targets: [{
                format: MJ
              }]
            },
            multisample: {
              count: 1
            }
          });
        return Promise.all([Kx, hx]).then((xx => {
          let [Hx, Ox] = xx;
          return this.prepassOf.set(Hx, Ox), this.maskPipelines++, Hx
        }))
      }
      failedPackBuild(xx, Hx, Ox, rx) {
        console.error(`Lite terrain pipeline ${Ox} failed`, rx), UJ(this.device, Hx, Ox, null, rx);
        const Kx = Promise.reject(rx);
        Kx.catch((() => {}));
        const hx = {
          name: Ox,
          module: null,
          built: Kx
        };
        return this.builds.set(xx, hx), hx
      }
      checkShaderPack(xx) {
        return pJ(xx, {
          device: this.device,
          target: this.target,
          material: xx => this.materialFor(xx),
          programKey: (xx, Hx, Ox) => this.programKey(xx, Hx, Ox),
          pipelineBuild: (xx, Hx, Ox) => this.pipelineBuild(xx, Hx, Ox)
        })
      }
      createBinding(xx, Hx, Ox) {
        return this.target = Hx, {
          renderable: xx,
          pipeline: GH(this.device, Hx),
          draw: xx => {
            this.geometry.setDrawing(!0);
            try {
              return Ox ? this.drawTransparent(xx, Hx) : this.drawOpaque(xx, Hx)
            } finally {
              this.geometry.setDrawing(!1)
            }
          }
        }
      }
      prepare(xx, Hx) {
        var Ox, rx, Kx, hx;
        const {
          xX: cx
        } = xx;
        this.lighting = xx.cN;
        const Jx = (0, fJ.B)(Hx);
        this.dirLightCount = Math.min(Jx, 4), this.eI = null !== (Ox = cx.eI) && void 0 !== Ox ? Ox : null, Jx > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(xx, Hx), this.animateMaterials(Hx.animTick);
        const tx = cx.NX,
          Sx = tx[0] !== this.originOffset[0] || tx[1] !== this.originOffset[1] || tx[2] !== this.originOffset[2];
        Sx && (this.originOffset[0] = tx[0], this.originOffset[1] = tx[1], this.originOffset[2] = tx[2]);
        const Dx = Hx.eye;
        this.eye[0] = Dx[0], this.eye[1] = Dx[1], this.eye[2] = Dx[2], this.writeShaderPackInputs();
        const ox = Hx.projectionMatrix,
          ix = 0 === ox[15];
        let Xx = 0;
        (Sx || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
        let {
          faceEpoch: Ix
        } = this;
        bH(this.transparentRenderable._worldCenter, Hx, uH), this.resetBatches(ix), this.transparent.length = 0, this.unlit.length = 0;
        const jx = cx.Ki.Uo,
          Nx = jx / 2 * Math.sqrt(3);
        let Ax = 0;
        const fx = !!this.eI && ur(this.eI.defineFor("liquid"));
        let Tx = !1;
        const ax = null !== (rx = null === (Kx = cx.JG) || void 0 === Kx ? void 0 : Kx.visibility) && void 0 !== rx ? rx : null,
          Px = this.visCull && ix && 0 === this.compiling && null !== ax && cx.Ki.BJx[0] >= this.visCullMinDistance ? this.target : null,
          zx = this.visPassable,
          Wx = this.visCandidates,
          Yx = this.visCandidateBatches;
        zx.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
        let Fx = 0;
        this.visCulledParts = 0, this.visCulledTriangles = 0;
        let ux = 0;
        const dx = (xx, Ox) => {
          if (!Ox) return this.transparent.push(xx), void(ux += 2 * xx.faceCount);
          if (null !== xx.faceGroups && Ox.faceCull) {
            if (0 === Xx && (Xx = (0, LJ.d)(ox, Hx.renderWidth, Hx.renderHeight), Xx !== this.faceFocalPx && (this.faceFocalPx = Xx, Ix = ++this.faceEpoch)), xx.faceEpoch !== Ix) {
              xx.faceEpoch = Ix;
              const Hx = Math.sqrt(xx.distance) + Nx,
                Ox = (0, LJ.l)(xx.planePX, xx.planeNX, xx.planePY, xx.planeNY, xx.planePZ, xx.planeNZ, this.eye[0] - (xx.origin[0] - this.originOffset[0]), this.eye[1] - (xx.origin[1] - this.originOffset[1]), this.eye[2] - (xx.origin[2] - this.originOffset[2]), (0, LJ.h)(Hx, Xx));
              Ox !== xx.faceMask && this.chooseFaceRanges(xx, xx.faceGroups, Ox)
            }
            if (0 === xx.rangeCount) return
          } else - 1 !== xx.faceMask && this.drawWhole(xx);
          Ox.meshes.push(xx), ux += 2 * ((xx.rangeCount > 0 ? xx.count0 : 0) + (xx.rangeCount > 1 ? xx.count1 : 0))
        };
        for (const bx of this.chunks.values()) {
          Sx && this.writeSlot(bx);
          const xx = bx.mesh.visibility;
          xx !== bx.visibility && (bx.visibility = xx, this.slots.setVisibility(bx.slot, xx));
          const {
            material: Ox
          } = bx;
          this.geometry.lost(bx) && performance.now() >= bx.lostRetryAt && this.remeshLost(cx, bx);
          const rx = !(null === Ox || void 0 === Ox || !Ox.bindGroup) && this.geometry.backed(bx),
            Kx = rx && this.lighting && !bx.vertices.page.twin;
          if (Px && (Number.isNaN(bx.key) && (bx.ci = Math.floor(bx.origin[0] / jx), bx.cj = Math.floor(bx.origin[1] / jx), bx.ck = Math.floor(bx.origin[2] / jx), bx.key = (0, wJ.f)(bx.ci, bx.cj, bx.ck)), (!rx || xx < 1 || Kx || !this.batchDraws(Ox, bx.packed, Px)) && this.visSeeThrough(bx, Px) && zx.add(bx.key)), !rx) continue;
          Kx || (bx.lostRemeshes = 0);
          const hx = bx.origin[0] - this.originOffset[0],
            Jx = bx.origin[1] - this.originOffset[1],
            tx = bx.origin[2] - this.originOffset[2];
          if (!(0, cJ.c)(Hx.frustum, hx, Jx, tx, jx)) continue;
          const Dx = hx + jx / 2 - this.eye[0],
            ox = Jx + jx / 2 - this.eye[1],
            Xx = tx + jx / 2 - this.eye[2];
          if (bx.distance = Dx * Dx + ox * ox + Xx * Xx, this.lighting && !bx.lit && (Ax = Math.max(Ax, bx.vertexCount), this.unlit.push(bx)), Kx) continue;
          const Ix = this.isBlended(Ox) ? null : this.batchFor(Ox, bx.packed, bx.vertices.page, 1 === xx, ix);
          Px ? (Wx[Fx] = bx, Yx[Fx++] = Ix) : dx(bx, Ix)
        }
        const Gx = Px ? this.sweepVisibility(xx, Hx, ax) : null;
        null === (hx = (0, nh.x)(cx)) || void 0 === hx || hx.update(Hx.frustum, this.originOffset, jx, Gx);
        for (let bx = 0; bx < Fx; bx++) {
          const xx = Wx[bx];
          !Gx || Gx.isDrawn(xx.ci, xx.cj, xx.ck) ? dx(xx, Yx[bx]) : (this.visCulledParts++, this.visCulledTriangles += 2 * xx.faceCount)
        }
        for (const bx of this.transparent) Tx ||= fx && bx.material.liquid && !bx.material.customRenderMat;
        this.submittedTriangles = ux, Gx && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(xx, Hx, Gx)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(Tx) : Tx && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Ax > 0 && this.geometry.lightFullSky(this.unlit, Ax);
        for (const bx of this.opaqueBatches) this.chunkSorter.sort(bx.meshes, 1) || bx.meshes.sort(Ot);
        this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(rt)
      }
      sweepVisibility(xx, Hx, Ox) {
        const {
          Ki: rx
        } = xx.xX, Kx = rx.Uo, hx = this.visPassable, cx = this.eye[0] + this.originOffset[0], Jx = this.eye[1] + this.originOffset[1], tx = this.eye[2] + this.originOffset[2];
        if (!Ox.eyeClear(cx, Jx, tx, Hx.near, Hx.projectionMatrix, rx)) return null;
        const [Sx, Dx] = rx.BJx, ox = Ox.update(cx, Jx, tx, Kx, Sx, Dx, hx);
        return this.visSweeps = Ox.sweeps, ox ? Ox : null
      }
      visSeeThrough(xx, Hx) {
        const {
          material: Ox
        } = xx;
        return (!Ox || !this.isBlended(Ox)) && (xx.mesh.visibility < 1 || !(null !== Ox && void 0 !== Ox && Ox.bindGroup) || xx.faceCount > 0 && (!this.geometry.backed(xx) || this.lighting && !xx.vertices.page.twin) || !this.batchDraws(Ox, xx.packed, Hx))
      }
      batchDraws(xx, Hx, Ox) {
        var rx;
        const Kx = Hx ? 2 : 0;
        if (xx === this.visDrawsMaterial && function(xx, Hx) {
            return 0 !== (xx & 1 << Hx)
          }(this.visDrawsBits, Kx)) return 0 !== (this.visDrawsBits & 2 << Kx);
        let hx = null !== (rx = this.visBatchDraws.get(xx)) && void 0 !== rx ? rx : 0;
        if (!(hx & 1 << Kx)) {
          hx |= 1 << Kx | (!!xx.bindGroupLayout && this.canDraw(xx, Hx) && !!this.pipelines.get(this.pipelineIdNow(xx, Hx, !1, Ox)) ? 2 << Kx : 0), this.visBatchDraws.set(xx, hx)
        }
        return this.visDrawsMaterial = xx, this.visDrawsBits = hx, 0 !== (hx & 2 << Kx)
      }
      runVisCheck(xx, Hx, Ox) {
        const {
          xX: rx
        } = xx, {
          Ki: Kx
        } = rx, hx = Kx.Uo, cx = new Set;
        for (const Xx of this.chunks.values()) cx.add(Xx.key);
        const Jx = qK.Matrix.FromArray(Hx.viewProjectionMatrix).invert(),
          [tx, Sx, Dx] = this.originOffset,
          ox = new qK.hj,
          ix = function(xx, Hx, Ox, rx) {
            const Kx = new Set;
            for (let hx = 0; hx < 27; hx++)
              for (let cx = 0; cx < 48; cx++) {
                const Jx = Ox((cx + .5) / 48 * 2 - 1, (hx + .5) / 27 * 2 - 1);
                BJ(xx, Hx, [Jx[0] - Hx[0], Jx[1] - Hx[1], Jx[2] - Hx[2]], rx, Kx)
              }
            return Kx
          }({
            x_: (xx, Hx, Ox) => Kx.x_(xx, Hx, Ox),
            occluders: Ox.occluders,
            opaque: Ox.opaque,
            Ro: hx,
            isDrawn: (xx, Hx, rx) => Ox.isDrawn(xx, Hx, rx),
            hasParts: (xx, Hx, Ox) => cx.has((0, wJ.f)(xx, Hx, Ox))
          }, [this.eye[0] + tx, this.eye[1] + Sx, this.eye[2] + Dx], ((xx, Hx) => (qK.hj.TransformCoordinatesFromFloatsToRef(xx, Hx, .5, Jx, ox), [ox.x + tx, ox.y + Sx, ox.z + Dx])), (Kx.BJx[0] + 1) * hx);
        this.visViolations = ix.size;
        for (const Xx of ix) this.warnOnce(`vis:${Xx}`, `Lite terrain cave culling skipped chunk ${Xx}, which a ray from the eye reaches.`)
      }
      writeShaderPackInputs() {
        var xx;
        null !== (xx = this.eI) && void 0 !== xx && xx.isRunning() && (this.shaderPackInputs ??= new Zh(this.device, this.eI.textureLayers(), this.sunShadow), this.shaderPackInputs.write(this.eI, this.eye, this.lighting))
      }
      bindShaderPackInputs(xx, Hx, Ox) {
        var rx, Kx, hx, cx;
        let Jx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const tx = this.packVariant(Hx, Ox);
        if (void 0 === tx) return;
        this.shaderPackInputs || (this.shaderPackInputs = new Zh(this.device, Ox.textureLayers(), this.sunShadow), this.shaderPackInputs.write(Ox, this.eye, this.lighting));
        const Sx = ur(tx) ? null !== (rx = null === (Kx = this.sceneDepth) || void 0 === Kx ? void 0 : Kx.view) && void 0 !== rx ? rx : this.standIn() : null,
          Dx = Jx ? null !== (hx = null === (cx = this.shadowMask) || void 0 === cx ? void 0 : cx.view) && void 0 !== hx ? hx : this.standIn() : null;
        this.shaderPackInputs.bind(xx, Sx, wh(tx, !!this.sunShadow), Dx)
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
        var xx, Hx;
        return null !== (xx = null === (Hx = this.shaderPackInputs) || void 0 === Hx ? void 0 : Hx.bindGroupFor(null, !0)) && void 0 !== xx ? xx : null
      }
      resetBatches(xx) {
        const Hx = this.opaqueBatches;
        let Ox = 0;
        for (const rx of Hx) rx.meshes.length > 0 && (rx.meshes.length = 0, rx.faceCull = this.batchFaceCull(rx.material, xx), Hx[Ox++] = rx);
        Hx.length = Ox
      }
      orderBatches() {
        const xx = this.opaqueBatches;
        for (let Hx = 0; Hx < xx.length; Hx++) {
          const Ox = xx[Hx];
          Ox.group = Hx;
          for (let rx = 0; rx < Hx; rx++) {
            const Hx = xx[rx];
            if (Hx.material === Ox.material && Hx.packed === Ox.packed) {
              Ox.group = Hx.group;
              break
            }
          }
          Ox.nearest = Ox.meshes.length > 0 ? Ox.meshes[0].distance : 1 / 0
        }
        xx.sort(ZJ)
      }
      batchFor(xx, Hx, Ox, rx, Kx) {
        for (const cx of this.opaqueBatches)
          if (cx.material === xx && cx.packed === Hx && cx.page === Ox && cx.resting === rx) return cx;
        const hx = {
          material: xx,
          packed: Hx,
          page: Ox,
          resting: rx,
          meshes: [],
          group: 0,
          nearest: 0,
          faceCull: this.batchFaceCull(xx, Kx)
        };
        return this.opaqueBatches.push(hx), hx
      }
      batchFaceCull(xx, Hx) {
        return !(!Hx || !(0, qJ.p)(xx.model)) && (!this.eI || ! function(xx) {
          var Hx;
          return !(null === (Hx = (0, kH.h)(xx)) || void 0 === Hx || !Hx.movesVertices)
        }(this.packVariant(xx, this.eI)))
      }
      writeFrameUniforms(xx, Hx) {
        const Ox = this.frameUniforms,
          rx = mr;
        if ((0, fJ.E)(xx, Ox), Ox[rx.fogInfos] = Hx.fogEnabled ? Hx.fogMode : 0, Ox[rx.fogInfos + 1] = Hx.fogStart, Ox[rx.fogInfos + 2] = Hx.fogEnd, Ox[rx.fogInfos + 3] = Hx.fogDensity, Ox.set(Hx.fogColour, rx.fogColour), Ox[rx.outputHeight] = Hx.renderHeight, Ox.set(Hx.ambientColour, rx.sceneAmbient), (0, fJ.w)(Hx, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
          const Hx = (0, TJ.f)(xx.Fj, xx.vI, xx.xj);
          for (let xx = 0; xx < 4; xx++) Ox[rx.aoLevels + xx] = Hx[xx] / 255;
          this.aoLevelsWritten = !0
        }
        this.device.queue.writeBuffer(this.frameBuffer, 0, Ox)
      }
      animateMaterials(xx) {
        const Hx = nr.anim;
        for (const Ox of this.materials.values()) Ox.animated && (Ox.uniformData[Hx] = xx, this.device.queue.writeBuffer(Ox.uniformBuffer, 4 * Hx, Ox.uniformData, Hx, 1))
      }
      canDraw(xx, Hx) {
        return !("atlas" === xx.texture && !Hx) || (this.warnOnce(`stride:${xx.id}`, `Lite terrain: material "${xx.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
      }
      drawOpaque(xx, Hx) {
        let Ox = 0;
        xx.setBindGroup(1, this.frameBindGroup);
        for (const rx of this.opaqueBatches) {
          if (!rx.meshes.length || !this.canDraw(rx.material, rx.packed)) continue;
          const Kx = this.pipelineFor(rx.material, rx.packed, Hx, rx.resting);
          Kx && (xx.setPipeline(Kx), xx.setBindGroup(2, rx.material.bindGroup), this.eI && this.bindShaderPackInputs(xx, rx.material, this.eI, this.prepassOf.has(Kx)), Ox += this.drawBatch(xx, rx))
        }
        return Ox
      }
      get readsMask() {
        return this.maskPipelines > 0
      }
      drawPrepass(xx, Hx, Ox) {
        const rx = this.target,
          Kx = this.eI;
        if (!rx || !Kx || 0 === this.maskPipelines) return 0;
        let hx = 0,
          cx = null;
        this.geometry.setDrawing(!0);
        try {
          for (const Jx of this.opaqueBatches) {
            if (!Jx.meshes.length || !this.canDraw(Jx.material, Jx.packed)) continue;
            const tx = this.pipelineFor(Jx.material, Jx.packed, rx, Jx.resting),
              Sx = tx && this.prepassOf.get(tx);
            Sx && (cx || (cx = xx.beginRenderPass(Hx), cx.setBindGroup(0, Ox), cx.setBindGroup(1, this.frameBindGroup)), cx.setPipeline(Sx), cx.setBindGroup(2, Jx.material.bindGroup), this.bindShaderPackInputs(cx, Jx.material, Kx, !0), hx += this.drawBatch(cx, Jx))
          }
        } finally {
          var Jx;
          null === (Jx = cx) || void 0 === Jx || Jx.end(), this.geometry.setDrawing(!1)
        }
        return hx
      }
      drawBatch(xx, Hx) {
        let Ox = 0;
        for (const rx of Hx.meshes) {
          const {
            rangeCount: Hx
          } = rx;
          Hx > 0 && (Ox += this.geometry.draw(xx, rx, this.lighting, rx.first0, rx.count0), Hx > 1 && (Ox += this.geometry.draw(xx, rx, this.lighting, rx.first1, rx.count1)))
        }
        return Ox
      }
      drawTransparent(xx, Hx) {
        let Ox = 0,
          rx = null,
          Kx = null;
        xx.setBindGroup(1, this.frameBindGroup);
        for (const hx of this.transparent) {
          const cx = hx.material;
          if (!this.canDraw(cx, hx.packed)) continue;
          const Jx = this.pipelineFor(cx, hx.packed, Hx);
          Jx && (Jx !== rx && (xx.setPipeline(Jx), rx = Jx, this.eI && this.bindShaderPackInputs(xx, cx, this.eI)), cx !== Kx && (xx.setBindGroup(2, cx.bindGroup), Kx = cx), Ox += this.geometry.draw(xx, hx, this.lighting))
        }
        return Ox
      }
    }

    function Ht(xx, Hx, Ox, rx) {
      return `${yr(xx)}|${xx.atlasLayers}|${xx.Mxx}|${Hx}|${Ox}|${rx._colorFormat}|${rx._depthStencilFormat}|${rx._sampleCount}`
    }

    function Ot(xx, Hx) {
      return xx.distance - Hx.distance
    }

    function rt(xx, Hx) {
      return Hx.distance - xx.distance
    }
    class Kt {
      constructor() {
        this.left = []
      }
      sort(xx, Hx) {
        for (let Ox = 0; Ox < xx.length; Ox++) {
          const Hx = xx[Ox].distance;
          if (Hx - Hx !== 0) return !1
        }
        return this.sortRange(xx, 0, xx.length, Hx), !0
      }
      sortRange(xx, Hx, Ox, rx) {
        if (Ox - Hx <= 16) {
          for (let Kx = Hx + 1; Kx < Ox; Kx++) {
            const Ox = xx[Kx],
              hx = rx * Ox.distance;
            let cx = Kx - 1;
            for (; cx >= Hx && rx * xx[cx].distance > hx; cx--) xx[cx + 1] = xx[cx];
            xx[cx + 1] = Ox
          }
          return
        }
        const Kx = Hx + Ox >>> 1;
        if (this.sortRange(xx, Hx, Kx, rx), this.sortRange(xx, Kx, Ox, rx), rx * xx[Kx - 1].distance <= rx * xx[Kx].distance) return;
        const {
          left: hx
        } = this, cx = Kx - Hx;
        for (let Dx = 0; Dx < cx; Dx++) hx[Dx] = xx[Hx + Dx];
        let Jx = 0,
          tx = Kx,
          Sx = Hx;
        for (; Jx < cx && tx < Ox;) xx[Sx++] = rx * xx[tx].distance < rx * hx[Jx].distance ? xx[tx++] : hx[Jx++];
        for (; Jx < cx;) xx[Sx++] = hx[Jx++]
      }
    }
    const ht = Math.ceil(102);

    function ct(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Hx;
      const hx = Math.min(Hx, Ox),
        cx = new Uint32Array(zO(rx));
      for (let Jx = 0; Jx < rx; Jx++) {
        const Hx = Math.floor(Jx * hx / rx),
          Ox = Math.max(Hx + 1, Math.floor((Jx + 1) * hx / rx));
        for (let tx = 0; tx < rx; tx++) {
          const Sx = Math.floor(tx * hx / rx),
            Dx = Math.max(Sx + 1, Math.floor((tx + 1) * hx / rx));
          let ox = 0;
          for (let rx = Hx; rx < Ox; rx++)
            for (let Hx = Sx; Hx < Dx; Hx++) xx[rx * Kx + Hx] >= ht && ox++;
          if (2 * ox >= (Ox - Hx) * (Dx - Sx)) {
            const xx = tx + rx * Jx;
            cx[xx >>> 5] |= 1 << (31 & xx)
          }
        }
      }
      return cx
    }

    function Jt(xx) {
      return Math.max(1, Math.min(16, xx))
    }
    class tt {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
        this.sink = xx, this.loadTexture = Hx, this.warn = Ox, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
      }
      update(xx, Hx) {
        return (xx.Yk !== this.builtVersion || this.blockCaster.length !== Hx) && (this.build(xx, Hx), !0)
      }
      build(xx, Hx) {
        this.builtVersion = xx.Yk;
        const Ox = new Uint16Array(Hx),
          rx = new Map;
        for (let Kx = 1; Kx < Hx; Kx++) {
          const Hx = this.classify(xx, Kx, rx);
          if (null === Hx || Hx === AO) {
            Ox[Kx] = null === Hx ? 0 : AO;
            continue
          }
          let hx = this.byKey.get(Hx.key);
          void 0 === hx && (hx = this.allocate(Hx), this.byKey.set(Hx.key, hx)), Ox[Kx] = hx
        }
        this.blockCaster = Ox, this.pending = Promise.all(this.loads).then((() => {}))
      }
      option(xx, Hx) {
        const Ox = xx.wxx[Hx];
        if ("function" !== typeof Ox) return Ox;
        try {
          return Ox()
        } catch (rx) {
          return this.warnOnce(`Sun shadows: no caster option for block ${Hx}: ${rx instanceof Error?rx.message:String(rx)}`), null
        }
      }
      classify(xx, Hx, Ox) {
        const rx = this.option(xx, Hx);
        if ("none" === rx) return null;
        if (rx && rx.planes.length > 0) {
          const xx = rx.planes.slice(0, 4);
          return {
            kind: "planes",
            key: `planes:${JSON.stringify(xx)}`,
            planes: xx
          }
        }
        if (xx.CX[Hx]) return null;
        const Kx = xx.yX[Hx] ? xx.Vk(Hx) : null;
        if (Kx && Kx.length >= 6) {
          const xx = function(xx) {
            const Hx = new Uint32Array(16);
            for (let Ox = 0; Ox + 6 <= xx.length; Ox += 6) {
              const rx = [0, 1, 2].map((Hx => Math.max(0, Math.ceil(8 * xx[Ox + Hx] - .5)))),
                Kx = [0, 1, 2].map((Hx => Math.min(7, Math.floor(8 * xx[Ox + Hx + 3] - .5))));
              for (let xx = rx[2]; xx <= Kx[2]; xx++)
                for (let Ox = rx[1]; Ox <= Kx[1]; Ox++)
                  for (let hx = rx[0]; hx <= Kx[0]; hx++) {
                    const rx = hx + 8 * (Ox + 8 * xx);
                    Hx[rx >>> 5] |= 1 << (31 & rx)
                  }
            }
            return Hx
          }(Kx);
          return function(xx) {
            return xx.every((xx => 4294967295 === xx))
          }(xx) ? AO : xx.every((xx => 0 === xx)) ? null : {
            kind: "shape",
            key: `shape:${xx.join(",")}`,
            mask: xx
          }
        }
        if (xx.qm[Hx] || !xx.uj[Hx]) return null;
        const hx = [0, 1, 2, 3, 4, 5].map((rx => {
          const Kx = xx.Gj[6 * Hx + rx];
          let hx = Ox.get(Kx);
          return void 0 === hx && (hx = function(xx) {
            if (!xx || xx.Ej) return null;
            const {
              bxx: Hx,
              Mxx: Ox,
              Gxx: rx
            } = xx;
            if (!Hx || !Ox || !(Ox > 0) || void 0 === rx || !(rx >= 0)) return null;
            const Kx = Hx[0],
              hx = Ox * Ox * 4;
            if (!Kx || Kx.byteLength < hx) return null;
            const cx = Math.floor(Kx.byteLength / hx),
              Jx = Hx[Math.floor(rx / cx)];
            if (!Jx) return null;
            const tx = new Uint8Array(Jx.buffer, Jx.byteOffset, Jx.byteLength),
              Sx = rx % cx * hx;
            if (Sx + hx > tx.length) return null;
            const Dx = new Uint8Array(Ox * Ox);
            let ox = !1;
            for (let ix = 0; ix < Dx.length; ix++) Dx[ix] = tx[Sx + 4 * ix + 3], ox ||= Dx[ix] < ht;
            return ox ? {
              alpha: Dx,
              width: Ox
            } : null
          }(xx.pj(Kx)), Ox.set(Kx, hx)), hx
        }));
        if (hx.every((xx => null === xx))) return AO;
        const cx = Jt(Math.max(...hx.map((xx => {
            var Hx;
            return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.width) && void 0 !== Hx ? Hx : 1
          })))),
          Jx = new Uint32Array(zO(cx)).fill(4294967295),
          tx = hx.map((xx => null === xx ? Jx : ct(xx.alpha, xx.width, xx.width, cx)));
        return {
          kind: "cutout",
          key: `cutout:${cx}:${tx.map((xx=>xx.join(","))).join("|")}`,
          size: cx,
          faces: tx
        }
      }
      allocate(xx) {
        if (this.nextCaster >= WO) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
        const Hx = this.nextCaster++;
        if (this.writeCaster(Hx, fO, 0, 0, 0), "shape" === xx.kind) {
          const Ox = this.allocateMask(xx.mask.length);
          Ox >= 0 && (this.sink(Ox, xx.mask), this.writeCaster(Hx, TO, Ox, 0, 8))
        } else if ("cutout" === xx.kind) {
          const Ox = zO(xx.size),
            rx = this.allocateMask(6 * Ox);
          if (rx >= 0) {
            const Kx = new Uint32Array(6 * Ox);
            xx.faces.forEach(((xx, Hx) => {
              Kx.set(xx, Hx * Ox)
            })), this.sink(rx, Kx), this.writeCaster(Hx, PO, rx, 0, xx.size)
          }
        } else this.planesLoading++, this.loads.push(this.loadPlanes(Hx, xx.planes).finally((() => {
          this.planesLoading--
        })));
        return Hx
      }
      async loadPlanes(xx, Hx) {
        const Ox = await Promise.all(Hx.map((xx => this.texture(xx.texture))));
        if (Ox.some((xx => null === xx))) return;
        const rx = Ox,
          Kx = Jt(Math.max(...rx.map((xx => Math.min(xx.width, xx.height))))),
          hx = zO(Kx),
          cx = this.allocateMask(Hx.length * (4 + hx));
        if (cx < 0) return;
        const Jx = new Uint32Array(Hx.length * (4 + hx)),
          tx = 4 * Hx.length;
        Hx.forEach(((xx, Hx) => {
          const Ox = cx + tx + Hx * hx;
          Jx.set(function(xx, Hx) {
            const [Ox, rx] = xx.tangent, Kx = Math.hypot(Ox, rx) || 1, hx = Ox / Kx, cx = rx / Kx, Jx = xx.centre[0] * cx - xx.centre[1] * hx, tx = new Uint32Array(4);
            return new Float32Array(tx.buffer, 0, 3).set([hx, cx, Jx]), tx[3] = Hx, tx
          }(xx, Ox), 4 * Hx), Jx.set(ct(rx[Hx].alpha, rx[Hx].width, rx[Hx].height, Kx), tx + Hx * hx)
        })), this.sink(cx, Jx), this.writeCaster(xx, aO, cx, Hx.length, Kx)
      }
      texture(xx) {
        let Hx = this.textures.get(xx);
        return Hx || (Hx = this.loadTexture(xx).catch((Hx => (this.warn(`Sun shadows: no mask for ${xx}: ${Hx instanceof Error?Hx.message:String(Hx)}`), null))), this.textures.set(xx, Hx)), Hx
      }
      allocateMask(xx) {
        if (this.nextMaskWord + xx > YO) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
        const Hx = 32768 + this.nextMaskWord;
        return this.nextMaskWord += xx, Hx
      }
      writeCaster(xx, Hx, Ox, rx, Kx) {
        this.sink(0 + 4 * xx, Uint32Array.of(Hx, Ox, rx, Kx))
      }
      warnOnce(xx) {
        this.warned.has(xx) || (this.warned.add(xx), this.warn(xx))
      }
    }
    var St = Ox(4182);

    function Dt(xx) {
      return !xx.Uj && !xx.gM && !xx.Aj
    }

    function ot() {
      return {
        bricks: new Uint32Array(SO),
        cells: new Uint16Array(32768),
        special: new Uint8Array(JO)
      }
    }
    class it {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
        this.casters = xx, this.writeVoxels = Hx, this.writePool = Ox, this.warn = rx, this.eyeChunk = null, this.slotChunk = new Array(HO).fill(null), this.slotVersion = new Float64Array(HO).fill(-1), this.slotPool = new Array(HO).fill(null), this.starved = new Uint8Array(HO), this.queue = [], this.queued = new Uint8Array(HO), this.queueSorted = !0, this.freePool = new Uint32Array(FO), this.freeCount = FO, this.casterTable = null, this.warnedPool = !1, this.scratch = ot(), this.victimScratch = ot(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * HO), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
        for (let Kx = 0; Kx < FO; Kx++) this.freePool[Kx] = 65535 - Kx
      }
      get queuedCount() {
        return this.queue.length
      }
      get poolInUse() {
        return FO - this.freeCount
      }
      chunkAdded(xx) {
        if (null === this.eyeChunk || !this.inRadius(xx.i, xx.j, xx.k)) return;
        const Hx = IO(xx.i, xx.j, xx.k);
        this.slotChunk[Hx] = xx, this.slotVersion[Hx] = -1, this.enqueue(Hx)
      }
      update(xx, Hx, Ox) {
        const rx = this.casters.blockCaster;
        if (rx !== this.casterTable) {
          this.casterTable = rx;
          for (let xx = 0; xx < HO; xx++) this.slotVersion[xx] = -1, this.slotChunk[xx] && this.enqueue(xx)
        }
        const Kx = Math.floor(xx[0] / 32),
          hx = Math.floor(xx[1] / 32),
          cx = Math.floor(xx[2] / 32);
        (null === this.eyeChunk || this.eyeChunk[0] !== Kx || this.eyeChunk[1] !== hx || this.eyeChunk[2] !== cx) && (this.eyeChunk = [Kx, hx, cx], this.follow(Hx), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
        for (let Jx = 0; Jx < HO; Jx++) {
          const xx = this.slotChunk[Jx];
          xx && (xx.pM || xx.aj !== this.slotVersion[Jx]) && this.enqueue(Jx)
        }
        this.drain(Ox), this.windowTopStale && this.writeWindowTop()
      }
      writeRecord(xx, Hx) {
        this.records.set(Hx, 4 * xx), this.windowTopStale = !0, this.writeVoxels(4 * xx, Hx)
      }
      writeWindowTop() {
        this.windowTopStale = !1;
        const xx = this.records;
        let Hx = -1 / 0;
        for (let rx = 0; rx < xx.length; rx += 4) {
          const Ox = 255 & xx[rx + 3];
          Ox !== KO && Ox !== hO || !this.inRadius(xx[rx], xx[rx + 1], xx[rx + 2]) || (Hx = Math.max(Hx, xx[rx + 1] * yH + (xx[rx + 3] >>> 8)))
        }
        const Ox = Hx === -1 / 0 ? 1 : Hx + oO;
        Ox !== this.windowTop[0] && (this.windowTop[0] = Ox, this.writeVoxels(DO, this.windowTop))
      }
      follow(xx) {
        const Hx = this.eyeChunk,
          [Ox, rx, Kx] = vH;
        for (let cx = -Kx; cx <= Kx; cx++)
          for (let Kx = -rx; Kx <= rx; Kx++)
            for (let rx = -Ox; rx <= Ox; rx++) {
              var hx;
              const Ox = Hx[0] + rx,
                Jx = Hx[1] + Kx,
                tx = Hx[2] + cx,
                Sx = IO(Ox, Jx, tx),
                Dx = this.slotChunk[Sx];
              if (Dx && !Dx.pM && Dx.i === Ox && Dx.j === Jx && Dx.k === tx) continue;
              const ox = null !== (hx = xx(Ox, Jx, tx)) && void 0 !== hx ? hx : null;
              Dx && (Dx.i !== Ox || Dx.j !== Jx || Dx.k !== tx) && this.slotPool[Sx] && (this.release(Sx), this.record.fill(0), this.writeRecord(Sx, this.record)), this.slotChunk[Sx] = ox, this.slotVersion[Sx] = -1, (ox || Dx) && this.enqueue(Sx)
            }
      }
      requeueStarved() {
        for (let xx = 0; xx < HO; xx++) this.starved[xx] && this.slotChunk[xx] && this.enqueue(xx)
      }
      enqueue(xx) {
        this.queued[xx] || (this.queued[xx] = 1, this.queue.push(xx), this.queueSorted = !1)
      }
      drain(xx) {
        if (0 === this.queue.length) return;
        if (!this.queueSorted) {
          const xx = new Map;
          for (const Hx of this.queue) xx.set(Hx, this.slotDistance(Hx));
          this.queue.sort(((Hx, Ox) => xx.get(Ox) - xx.get(Hx))), this.queueSorted = !0
        }
        const Hx = performance.now();
        let Ox = 0;
        const rx = [];
        for (; this.queue.length > 0 && (0 === Ox || performance.now() - Hx < xx);) {
          const xx = this.queue.pop(),
            Hx = this.slotChunk[xx];
          !Hx || Hx.pM || Dt(Hx) ? (this.queued[xx] = 0, this.encodeSlot(xx), Ox++) : rx.push(xx)
        }
        for (let Kx = rx.length - 1; Kx >= 0; Kx--) this.queue.push(rx[Kx])
      }
      slotDistance(xx) {
        const Hx = this.slotChunk[xx],
          Ox = this.eyeChunk;
        return Hx ? Math.max(Math.abs(Hx.i - Ox[0]), Math.abs(Hx.j - Ox[1]), Math.abs(Hx.k - Ox[2])) : 0
      }
      inRadius(xx, Hx, Ox) {
        const rx = this.eyeChunk,
          [Kx, hx, cx] = vH;
        return Math.abs(xx - rx[0]) <= Kx && Math.abs(Hx - rx[1]) <= hx && Math.abs(Ox - rx[2]) <= cx
      }
      release(xx) {
        const Hx = this.slotPool[xx];
        if (Hx) {
          for (let xx = Hx.length - 1; xx >= 0; xx--) this.freePool[this.freeCount++] = Hx[xx];
          this.slotPool[xx] = null
        }
      }
      encodeSlot(xx) {
        var Hx, Ox, rx, Kx, hx;
        let cx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
          Jx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const tx = null !== (Hx = null === (Ox = this.slotPool[xx]) || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : 0;
        this.release(xx), this.starved[xx] = 0;
        const Sx = this.slotChunk[xx],
          Dx = this.record;
        if (!Sx || Sx.pM || !Sx.aX) return this.slotChunk[xx] = null, this.slotVersion[xx] = -1, Dx.fill(0), this.writeRecord(xx, Dx), void(tx > 0 && this.requeueStarved());
        this.slotVersion[xx] = Sx.aj;
        const ox = this.encodeBricks(Sx, xx, cx, Jx);
        Dx[0] = Sx.i, Dx[1] = Sx.j, Dx[2] = Sx.k, Dx[3] = ox, this.writeRecord(xx, Dx), null === (rx = this.encoded) || void 0 === rx || rx.call(this, Sx), Jx && (null !== (Kx = null === (hx = this.slotPool[xx]) || void 0 === hx ? void 0 : hx.length) && void 0 !== Kx ? Kx : 0) < tx && this.requeueStarved()
      }
      encodeBricks(xx, Hx, Ox, rx) {
        if (xx.qI) return rO;
        const Kx = this.casters.blockCaster,
          {
            data: hx,
            stride: cx,
            offset: Jx
          } = xx.aX,
          [tx, Sx, Dx] = cx,
          ox = yH,
          {
            bricks: ix,
            cells: Xx,
            special: Ix
          } = Ox;
        ix.fill(0), Ix.fill(0);
        let jx = 0,
          Nx = 0,
          Ax = 0;
        for (let fx = 0; fx < ox; fx++) {
          const Hx = fx >> 2,
            Ox = 3 & fx,
            rx = xx.II[fx],
            cx = rx === St.d ? -1 : rx < Kx.length ? Kx[rx] : 0;
          if (0 !== cx)
            for (let xx = 0; xx < ox; xx++) {
              const rx = xx >> 2,
                Tx = 3 & xx;
              let ax = Jx + xx * tx + fx * Sx;
              for (let xx = 0; xx < ox; xx++, ax += Dx) {
                let Jx = cx;
                if (Jx < 0) {
                  const xx = hx[ax];
                  if (Jx = xx < Kx.length ? Kx[xx] : 0, 0 === Jx) continue
                }
                const tx = jO(rx, Hx, xx >> 2),
                  Sx = NO(Tx, Ox, 3 & xx);
                ix[3 * tx + (Sx >>> 5)] |= 1 << (31 & Sx), Xx[tx * cO + Sx] = Jx, jx++, Ax = fx, Jx === AO ? Nx++ : Ix[tx] = 1
              }
            }
        }
        return 0 === jx ? rO : 32768 === Nx ? KO | Ax << 8 : (this.writePoolEntries(Hx, Ox, rx), this.writeVoxels(tO + Hx * SO, ix), hO | Ax << 8)
      }
      writePoolEntries(xx, Hx, Ox) {
        const {
          bricks: rx,
          cells: Kx,
          special: hx
        } = Hx, cx = this.entry;
        let Jx = 0;
        for (let Dx = 0; Dx < JO; Dx++) Jx += hx[Dx];
        if (0 === Jx) return;
        Ox && this.freeCount < Jx && this.evictBeyond(xx, Jx);
        const tx = new Uint32Array(Ox ? Math.min(Jx, this.freeCount) : 0);
        let Sx = 0;
        for (let Dx = 0; Dx < JO; Dx++) {
          if (!hx[Dx]) continue;
          const Ox = 3 * Dx;
          if (Sx === tx.length) {
            this.dropSpecials(Hx, Dx), this.starved[xx] = 1;
            continue
          }
          const Jx = this.freePool[--this.freeCount];
          tx[Sx++] = Jx;
          for (let xx = 0; xx < cO; xx++) {
            const Hx = rx[Ox + (xx >>> 5)] >>> (31 & xx) & 1 ? Kx[Dx * cO + xx] : 0;
            1 & xx ? cx[xx >> 1] |= Hx << 16 : cx[xx >> 1] = Hx
          }
          rx[Ox + 2] = Jx + 1, this.writePool(uO + 32 * Jx, cx)
        }
        tx.length > 0 && (this.slotPool[xx] = tx)
      }
      evictBeyond(xx, Hx) {
        const Ox = this.slotDistance(xx),
          rx = [];
        for (let Kx = 0; Kx < HO; Kx++) Kx !== xx && this.slotPool[Kx] && this.slotDistance(Kx) > Ox && rx.push(Kx);
        rx.sort(((xx, Hx) => this.slotDistance(Hx) - this.slotDistance(xx)));
        for (const Kx of rx) {
          if (this.freeCount >= Hx) return;
          const xx = this.slotChunk[Kx];
          xx && !xx.pM && xx.aX && (xx.aj === this.slotVersion[Kx] || Dt(xx)) && this.encodeSlot(Kx, this.victimScratch, !1)
        }
      }
      dropSpecials(xx, Hx) {
        this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
        const Ox = 3 * Hx;
        for (let rx = 0; rx < cO; rx++) xx.cells[Hx * cO + rx] !== AO && (xx.bricks[Ox + (rx >>> 5)] &= ~(1 << (31 & rx)))
      }
    }
    var Xt = Ox(39739);
    class It {
      constructor(xx) {
        this.device = xx, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new pO, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Ki = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = xx.createBuffer({
          label: "sun-shadow-entities",
          size: 589828,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.gridBuffer = xx.createBuffer({
          label: "sun-shadow-entity-grids",
          size: 16777216,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      update(xx, Hx, Ox) {
        this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
        const {
          frame: rx
        } = this;
        rx.qo(xx, Hx), Ox.forEachSunShadowCaster((xx => {
          this.add(xx)
        })), rx.finish();
        const Kx = 0 === rx.parts;
        if (Kx && this.uploadedEmpty) return;
        this.uploadedEmpty = Kx;
        const {
          queue: hx
        } = this.device, {
          words: cx
        } = rx;
        hx.writeBuffer(this.frameBuffer, 0, cx, 0, 16385), rx.refs > 0 && hx.writeBuffer(this.frameBuffer, 65540, cx, MO, rx.refs), Kx || hx.writeBuffer(this.frameBuffer, 327684, cx, QO, rx.parts * bO)
      }
      add(xx) {
        const Hx = this.gridFor(xx);
        if (!Hx) return;
        const {
          frame: Ox
        } = this, {
          Ki: rx,
          worldAt: Kx,
          instances: hx,
          instanceCount: cx,
          thin: Jx
        } = xx;
        if (hx)
          for (let tx = 0; tx < cx; tx++) Jx ? (RO(hx, 16 * tx, rx, Kx, this.Ki), Ox.add(Hx, this.Ki)) : Ox.add(Hx, hx, 16 * tx);
        else Ox.add(Hx, rx, Kx)
      }
      gridFor(xx) {
        let {
          geometry: Hx,
          indexed: Ox,
          first: rx,
          count: Kx,
          skip: hx
        } = xx, cx = this.grids.get(Hx);
        cx || (cx = new Map, this.grids.set(Hx, cx));
        const Jx = `${Ox?rx:-1-rx}:${Kx}:${null!==hx&&void 0!==hx?hx:""}`;
        let tx = cx.get(Jx);
        if (void 0 !== tx || this.gridsFull) return tx;
        const Sx = performance.now();
        if (this.bakeDeadline < 0) this.bakeDeadline = Sx + 2;
        else if (Sx > this.bakeDeadline) return;
        return tx = this.bake(Hx, Ox, rx, Kx, hx), void 0 !== tx && cx.set(Jx, tx), tx
      }
      bake(xx, Hx, Ox, rx, Kx) {
        const hx = xx.vertexAttributes.find((xx => "position" === xx.kind)),
          cx = hx ? function(xx, Hx, Ox, rx) {
            let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const hx = xx => Hx ? Hx[Ox + xx] : Ox + xx,
              cx = xx => null !== Kx && [0, 1, 2].some((Hx => {
                const Ox = hx(xx + Hx);
                return Ox >= Kx[0] && Ox < Kx[1]
              })),
              Jx = [1 / 0, 1 / 0, 1 / 0],
              tx = [-1 / 0, -1 / 0, -1 / 0];
            for (let fx = 0; fx + 2 < rx; fx += 3)
              if (!cx(fx))
                for (let Hx = 0; Hx < 3; Hx++) {
                  const Ox = hx(fx + Hx);
                  for (let Hx = 0; Hx < 3; Hx++) Jx[Hx] = Math.min(Jx[Hx], xx[3 * Ox + Hx]), tx[Hx] = Math.max(tx[Hx], xx[3 * Ox + Hx])
                }
            const Sx = Math.max(tx[0] - Jx[0], tx[1] - Jx[1], tx[2] - Jx[2]);
            if (!(Sx > 0)) return null;
            const Dx = Sx / 64,
              ox = [0, 0, 0],
              ix = [0, 0, 0],
              Xx = [0, 0, 0];
            for (let fx = 0; fx < 3; fx++) ox[fx] = Math.min(65, Math.ceil((tx[fx] - Jx[fx]) / Dx) + 1), ix[fx] = Jx[fx] - Dx / 2, Xx[fx] = ix[fx] + ox[fx] * Dx;
            const Ix = new Uint32Array(Math.ceil(ox[0] * ox[1] * ox[2] / 32)),
              jx = new Float64Array(9),
              Nx = [0, 0, 0],
              Ax = [0, 0, 0];
            for (let fx = 0; fx + 2 < rx; fx += 3)
              if (!cx(fx)) {
                for (let Hx = 0; Hx < 3; Hx++) {
                  const Ox = hx(fx + Hx);
                  for (let rx = 0; rx < 3; rx++) jx[3 * Hx + rx] = xx[3 * Ox + rx]
                }
                for (let xx = 0; xx < 3; xx++) {
                  const Hx = Math.min(jx[xx], jx[3 + xx], jx[6 + xx]),
                    Ox = Math.max(jx[xx], jx[3 + xx], jx[6 + xx]);
                  Nx[xx] = Math.max(0, Math.floor((Hx - ix[xx]) / Dx - 1e-6)), Ax[xx] = Math.min(ox[xx] - 1, Math.floor((Ox - ix[xx]) / Dx + 1e-6))
                }
                for (let xx = Nx[2]; xx <= Ax[2]; xx++)
                  for (let Hx = Nx[1]; Hx <= Ax[1]; Hx++)
                    for (let Ox = Nx[0]; Ox <= Ax[0]; Ox++)
                      if (UO(jx, ix[0] + (Ox + .5) * Dx, ix[1] + (Hx + .5) * Dx, ix[2] + (xx + .5) * Dx, Dx / 2)) {
                        const rx = Ox + ox[0] * (Hx + ox[1] * xx);
                        Ix[rx >>> 5] |= 1 << (31 & rx)
                      }
              } return {
              words: Ix,
              lo: ix,
              hi: Xx,
              cell: Dx,
              dims: ox
            }
          }((0, Xt.g)(hx, xx.vertexCount), Hx ? xx.indexData : null, Ox, rx, Kx) : null;
        if (!cx) return null;
        const {
          words: Jx,
          ...tx
        } = cx;
        if (this.gridTop + Jx.length > sO) return void(this.gridsFull = !0);
        const Sx = this.gridTop;
        return this.gridTop += Jx.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * Sx, Jx), {
          ...tx,
          at: Sx
        }
      }
    }
    const jt = Math.cos(1 * Math.PI / 180);

    function Nt(xx, Hx) {
      return xx[0] * Hx[0] + xx[1] * Hx[1] + xx[2] * Hx[2] < jt
    }
    async function At(xx) {
      const {
        pixels: Hx,
        width: Ox,
        height: rx
      } = await xH(xx), Kx = new Uint8Array(Ox * rx);
      for (let hx = 0; hx < Kx.length; hx++) Kx[hx] = Hx[4 * hx + 3];
      return {
        width: Ox,
        height: rx,
        alpha: Kx
      }
    }
    class ft {
      constructor(xx, Hx) {
        this.device = xx, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(LO.l), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = xx.createBuffer({
          label: "sun-shadow",
          size: 128,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.voxelBuffer = xx.createBuffer({
          label: "sun-shadow-voxels",
          size: 4 * iO,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.special = xx.createBuffer({
          label: "sun-shadow-special",
          size: 9568256,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const [Ox, rx, Kx] = LO.o;
        this.volume = xx.createTexture({
          label: "sun-shadow-volume",
          size: {
            width: Ox,
            height: rx,
            depthOrArrayLayers: Kx
          },
          dimension: "3d",
          format: "rgba8unorm",
          usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
        }), this.volumeView = this.volume.createView({
          label: "sun-shadow-volume"
        }), this.volumeSampler = xx.createSampler({
          label: "sun-shadow-volume",
          magFilter: "linear",
          minFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat",
          addressModeW: "repeat"
        }), this.work = xx.createBuffer({
          label: "sun-shadow-volume-work",
          size: LO.l,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.entities = Hx ? new It(xx) : null, this.entityStandIn = Hx ? null : xx.createBuffer({
          label: "sun-shadow-entities-stand-in",
          size: 16,
          usage: GPUBufferUsage.STORAGE
        })
      }
      dispose() {
        var xx;
        null === (xx = this.stopWindow) || void 0 === xx || xx.call(this)
      }
      get tracesEntities() {
        return null !== this.entities
      }
      describePendingWork() {
        var xx, Hx;
        const Ox = [];
        !this.volumePassStarted || this.volumePass || this.volumePassFailed || Ox.push("Lite sun shadow volume pipeline compiling");
        const rx = null !== (xx = null === (Hx = this.casters) || void 0 === Hx ? void 0 : Hx.planesLoading) && void 0 !== xx ? xx : 0;
        return rx > 0 && Ox.push(`${rx} Lite sun shadow plane casters loading their textures`), Ox
      }
      entries() {
        var xx, Hx, Ox, rx;
        const Kx = CH.r;
        return [{
          binding: Kx.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: Kx.aX,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: Kx.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: Kx.volume,
          resource: this.volumeView
        }, {
          binding: Kx.sampler,
          resource: this.volumeSampler
        }, {
          binding: Kx.entities,
          resource: {
            buffer: null !== (xx = null === (Hx = this.entities) || void 0 === Hx ? void 0 : Hx.frameBuffer) && void 0 !== xx ? xx : this.entityStandIn
          }
        }, {
          binding: Kx.entityGrids,
          resource: {
            buffer: null !== (Ox = null === (rx = this.entities) || void 0 === rx ? void 0 : rx.gridBuffer) && void 0 !== Ox ? Ox : this.entityStandIn
          }
        }]
      }
      prepare(xx, Hx, Ox) {
        var rx;
        this.entitiesThisFrame = !1;
        const Kx = null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.sunShadowReach()) && void 0 !== rx ? rx : {
          sunShadow: !1,
          airShadow: !1
        };
        if (!Ox || !Kx.sunShadow && !Kx.airShadow) return void(this.volumeHolds = null);
        if (xx.Ki.Uo !== yH) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${xx.Ki.Uo}; everything is lit.`)));
        const hx = this.start(xx);
        this.casters.update(xx.Qo, xx.Qo.yX.length);
        const cx = xx.NX;
        for (let ix = 0; ix < 3; ix++) this.eye[ix] = Hx[ix] + cx[ix];
        const Jx = (0, LO.v)(this.eye);
        this.staleNear = Jx;
        const tx = xx.Ki.Lj;
        hx.update(this.eye, ((xx, Hx, Ox) => tx.Vj(xx, Hx, Ox)), 1);
        const Sx = (0, LO.q)(Ox.rOx()),
          Dx = hx.eyeChunk,
          ox = this.uniformInts;
        for (let ix = 0; ix < 3; ix++) ox[ix] = Dx[ix], ox[4 + ix] = Jx[ix];
        this.entitiesThisFrame = null !== this.entities && Kx.sunShadow, this.entitiesThisFrame && eO(this.uniformFloats, 8, Hx, Sx), null !== this.volumeHolds && (this.castersWritten || Nt(Sx, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Jx, Sx, Dx)
      }
      markStale(xx) {
        const Hx = this.staleNear,
          Ox = yH,
          rx = [xx.i * Ox, xx.j * Ox, xx.k * Ox];
        for (let hx = 0; hx < 3; hx++)
          if (rx[hx] + Ox <= Hx[hx] - Ox || rx[hx] >= Hx[hx] + LO.o[hx] + Ox) return;
        if (this.staleAll) return void(this.staleAllSwept = this.swept);
        const Kx = this.stale;
        for (let hx = 0; hx < Kx.length; hx += 4)
          if (Kx[hx] === xx.i && Kx[hx + 1] === xx.j && Kx[hx + 2] === xx.k) return void(Kx[hx + 3] = this.swept);
        if (16 === Kx.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
        Kx.push(xx.i, xx.j, xx.k, this.swept)
      }
      writeStale() {
        const xx = this.swept,
          Hx = this.stale;
        this.staleAll && xx - this.staleAllSwept >= LO.i && (this.staleAll = !1, Hx.length = 0);
        let Ox = 0;
        for (let Kx = 0; Kx < Hx.length; Kx += 4)
          if (xx - Hx[Kx + 3] < LO.i) {
            for (let xx = 0; xx < 4; xx++) Hx[Ox + xx] = Hx[Kx + xx];
            Ox += 4
          } Hx.length = Ox;
        const rx = this.uniformInts;
        rx[3] = this.staleAll ? 5 : Ox / 4;
        for (let Kx = 0; Kx < 4; Kx++)
          for (let xx = 0; xx < 3; xx++) rx[16 + 4 * Kx + xx] = 4 * Kx < Ox ? Hx[4 * Kx + xx] * yH : 0
      }
      writeUniform() {
        const xx = this.uniformInts;
        let Hx = this.uniformWritten;
        if (Hx) {
          let Ox = !0;
          for (let rx = 0; rx < xx.length && Ox; rx++) Ox = xx[rx] === Hx[rx];
          if (Ox) return
        }
        Hx ??= this.uniformWritten = new Int32Array(xx.length), Hx.set(xx), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
      }
      traceEntities(xx) {
        this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, xx)
      }
      computeVolume(xx, Hx, Ox) {
        const rx = this.buildVolumePass();
        if (!rx) return void(this.volumeHolds = null);
        const Kx = (0, LO.u)(this.volumeHolds, xx);
        this.volumeHolds = xx;
        const hx = 1 === Kx.length && Kx[0].size.every(((xx, Hx) => xx === LO.o[Hx])),
          cx = this.sweptChunk,
          Jx = this.sweptLight,
          tx = Hx[0] !== Jx[0] || Hx[1] !== Jx[1] || Hx[2] !== Jx[2],
          Sx = Ox[0] !== cx[0] || Ox[1] !== cx[1] || Ox[2] !== cx[2],
          Dx = tx && Nt(Hx, Jx);
        if ((hx || this.written || Sx || Dx) && (this.fastLeft = LO.i), hx || this.written || tx || Sx) {
          this.written = !1;
          for (let xx = 0; xx < 3; xx++) cx[xx] = Ox[xx], Jx[xx] = Hx[xx];
          this.sweepLeft = hx ? 0 : LO.i
        }
        if (hx ? this.swept += LO.i : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Kx.push(...(0, LO.z)(xx, this.slice)), this.slice = (this.slice + 1) % LO.i, this.swept++), 0 === Kx.length) return;
        const ox = (0, LO.A)(this.workData, Hx, Kx);
        this.device.queue.writeBuffer(this.work, 0, this.workData);
        const ix = this.device.createCommandEncoder({
            label: "sun-shadow-volume"
          }),
          Xx = ix.beginComputePass({
            label: "sun-shadow-volume"
          });
        Xx.setPipeline(rx.pipeline), Xx.setBindGroup(BO.group, rx.bindGroup), Xx.dispatchWorkgroups(Math.ceil(ox / LO.k)), Xx.end(), this.device.queue.submit([ix.finish()])
      }
      buildVolumePass() {
        if (this.volumePass || this.volumePassStarted) return this.volumePass;
        this.volumePassStarted = !0;
        const xx = BO,
          Hx = GPUShaderStage.COMPUTE,
          Ox = this.device.createBindGroupLayout({
            label: "sun-shadow-volume",
            entries: [{
              binding: xx.uniform,
              visibility: Hx,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: xx.aX,
              visibility: Hx,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: xx.special,
              visibility: Hx,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: xx.work,
              visibility: Hx,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: xx.volume,
              visibility: Hx,
              storageTexture: {
                access: "write-only",
                format: "rgba8unorm",
                viewDimension: "3d"
              }
            }]
          }),
          rx = this.device.createBindGroup({
            label: "sun-shadow-volume",
            layout: Ox,
            entries: [{
              binding: xx.uniform,
              resource: {
                buffer: this.uniform
              }
            }, {
              binding: xx.aX,
              resource: {
                buffer: this.voxelBuffer
              }
            }, {
              binding: xx.special,
              resource: {
                buffer: this.special
              }
            }, {
              binding: xx.work,
              resource: {
                buffer: this.work
              }
            }, {
              binding: xx.volume,
              resource: this.volumeView
            }]
          });
        return this.device.createComputePipelineAsync({
          label: "sun-shadow-volume",
          layout: this.device.createPipelineLayout({
            label: "sun-shadow-volume",
            bindGroupLayouts: [Ox]
          }),
          compute: {
            module: this.device.createShaderModule({
              label: "sun-shadow-volume",
              code: ZO()
            }),
            entryPoint: "main"
          }
        }).then((xx => {
          this.volumePass = {
            pipeline: xx,
            bindGroup: rx
          }
        }), (xx => {
          this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(xx)}`)
        })), null
      }
      start(xx) {
        if (this.window) return this.window;
        const Hx = (xx, Hx) => {
          this.written = !0, this.device.queue.writeBuffer(this.special, 4 * xx, Hx)
        };
        this.casters = new tt(((xx, Ox) => {
          this.castersWritten = !0, Hx(xx, Ox)
        }), At);
        const Ox = new it(this.casters, ((xx, Hx) => {
          this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * xx, Hx)
        }), Hx);
        Ox.encoded = xx => {
          this.markStale(xx)
        };
        const rx = xx => {
          Ox.chunkAdded(xx)
        };
        return xx.Ki.on("chunkAdded", rx), this.stopWindow = () => {
          xx.Ki.removeListener("chunkAdded", rx)
        }, this.window = Ox, Ox
      }
    }
    var Tt = Ox(41088),
      Pt = Ox(41094);
    const zt = 0,
      Wt = 3,
      Yt = 4,
      Ft = 5;

    function ut(xx, Hx, Ox, rx) {
      xx.drawOffset(Hx, rx + zt), Hx[rx + Wt] = xx.drawTime(), Ox[rx + Yt] = xx.ring.drawStart(), Ox[rx + Ft] = xx.ring.drawCount()
    }
    const dt = `\n${pr}\n\nconst MAX_STOPS = ${Pt.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Pt.e/4}>,\n\tcolor1: array<vec4f, ${Pt.e}>,\n\tcolor2: array<vec4f, ${Pt.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Pt.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Pt.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
    var Gt = Ox(54958);
    class bt {
      constructor(xx, Hx, Ox, rx) {
        this.device = xx, this.system = Hx, this.frameIndex = Ox, this.bindings = rx, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Gt.e)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (xx, Hx) => {
          this.device.queue.writeBuffer(this.ring, xx * Pt.i * 4, this.system.ring.records, xx * Pt.i, (Hx - xx) * Pt.i)
        };
        const {
          name: Kx
        } = Hx;
        this.ring = xx.createBuffer({
          label: `particles-${Kx}`,
          size: Hx.ring.records.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.uniforms = xx.createBuffer({
          label: `particles-uniforms-${Kx}`,
          size: 4 * Pt.p,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      writeUniforms(xx) {
        const Hx = (0, Gt.c)(this.system, this.uniformBits, xx);
        Hx && (this.uniformBits = Hx, this.device.queue.writeBuffer(this.uniforms, 0, Hx))
      }
      bind() {
        const {
          system: xx
        } = this, Hx = this.texture;
        (0, Gt.i)(xx, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
          label: `particles-ramp-${xx.name}`,
          size: [Pt.m, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
          texture: this.ramp
        }, this.rampTexels.texels, {
          bytesPerRow: 4 * Pt.m
        }, [Pt.m, 1]));
        const Ox = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
        this.bindGroup && this.boundView === Hx.view && this.boundSampler === Hx.sampler && this.boundRamp === Ox || (this.boundView = Hx.view, this.boundSampler = Hx.sampler, this.boundRamp = Ox, this.bindGroup = this.device.createBindGroup({
          label: `particles-${xx.name}`,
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
            resource: Hx.sampler
          }, {
            binding: 3,
            resource: Hx.view
          }, {
            binding: 4,
            resource: this.bindings.rampSampler
          }, {
            binding: 5,
            resource: Ox
          }]
        }))
      }
      destroy() {
        var xx;
        this.ring.destroy(), this.uniforms.destroy(), null === (xx = this.ramp) || void 0 === xx || xx.destroy()
      }
    }
    class Mt {
      constructor(xx, Hx) {
        this.device = xx, this.resources = Hx, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, QH.b)(), this.build(), this.renderable = {
          order: 251,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (xx, Hx) => (this.bindTarget(Hx), {
            renderable: this.renderable,
            pipeline: GH(this.device, Hx),
            draw: xx => Hx === this.preparedTarget ? this.draw(xx) : 0
          })
        }
      }
      rebind(xx) {
        this.device = xx, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
        for (const [Hx, Ox] of this.systems) {
          const rx = new bt(xx, Hx, Ox.frameIndex, this.bindings),
            Kx = Hx.ring.drawCount();
          Kx > 0 && rx.upload(0, Kx), this.systems.set(Hx, rx)
        }
      }
      build() {
        const {
          device: xx
        } = this, Hx = xx.createBindGroupLayout({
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
        this.frameLayout = xx.createBindGroupLayout({
          label: "particles-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "uniform",
              hasDynamicOffset: !0
            }
          }]
        }), this.pipelineLayout = xx.createPipelineLayout({
          bindGroupLayouts: [WH(xx), Hx, this.frameLayout]
        }), this.module = xx.createShaderModule({
          label: "particles",
          code: dt
        });
        const Ox = xx.createTexture({
          label: "particles-no-ramp",
          size: [1, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        });
        xx.queue.writeTexture({
          texture: Ox
        }, new Uint8Array([255, 255, 255, 255]), {
          bytesPerRow: 4
        }, [1, 1]), this.bindings = {
          layout: Hx,
          rampSampler: xx.createSampler({
            label: "particles-ramp",
            magFilter: "nearest",
            minFilter: "nearest",
            addressModeU: "repeat",
            addressModeV: "repeat"
          }),
          whiteRamp: Ox.createView()
        }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
      }
      get ntx() {
        return this.systems.size
      }
      reset() {
        for (const xx of this.systems.keys()) xx.reset()
      }
      describePendingWork() {
        return (0, Tt.e)(this.systems.keys(), "Lite")
      }
      RV(xx, Hx) {
        const Ox = new Tt.b(xx, Hx, this);
        return this.systems.set(Ox, new bt(this.device, Ox, this.allocateFrameIndex(), this.bindings)), Ox
      }
      wHx(xx, Hx) {
        for (const Ox of this.systems.keys()) Ox.wHx(xx, Hx)
      }
      canDraw(xx) {
        const Hx = this.systems.get(xx),
          Ox = xx.texture ? this.resources.boundTexture(xx.texture) : null;
        if (!Hx || !Ox || !this.targetPipelines) return !1;
        if (Hx.texture = Ox, Hx.pipelines.length = 0, !KH(xx.blendMode)) return this.warnOnce(`blend:${xx.blendMode}`, `particle blend mode ${xx.blendMode} is not drawn (${xx.name})`), !0;
        const rx = (0, wx.h)(xx.blendMode);
        for (const Kx of rx) {
          const xx = this.pipelineFor(Kx);
          if (!1 === xx) return Hx.pipelines.length = 0, !0;
          xx && Hx.pipelines.push(xx)
        }
        return Hx.pipelines.length === rx.length
      }
      disposeStopped(xx) {
        xx.dispose()
      }
      remove(xx) {
        const Hx = this.systems.get(xx);
        Hx && (this.systems.delete(xx), Hx.destroy(), this.freeFrameIndices.push(Hx.frameIndex))
      }
      prepare(xx) {
        const Hx = xx.animationRatio || 1;
        bH(this.renderable._worldCenter, xx, FH), this.preparedTarget = this.target, this.draws.length = 0;
        let Ox = 0;
        for (const rx of this.systems.values()) {
          const xx = rx.system;
          if (!xx.animateIfActive(Hx)) continue;
          if (xx.ring.takeUploads(rx.upload), !xx.hasLiveParticles() || 0 === rx.pipelines.length) continue;
          rx.writeUniforms(this.warnOnce), rx.bind();
          const Kx = 64 * rx.frameIndex;
          rx.count = xx.ring.drawCount(), ut(xx, this.frameData, this.frameBits, Kx), Ox = Math.max(Ox, Kx + 64), this.draws.push(rx)
        }
        Ox > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, Ox)
      }
      draw(xx) {
        let Hx = 0,
          Ox = null;
        for (const rx of this.draws) {
          xx.setBindGroup(1, rx.bindGroup), xx.setBindGroup(2, this.frameBindGroup, [256 * rx.frameIndex]);
          for (const Kx of rx.pipelines) Kx !== Ox && (xx.setPipeline(Kx), Ox = Kx), xx.draw(4, rx.count), Hx++
        }
        return Hx
      }
      bindTarget(xx) {
        this.target = xx;
        const Hx = `${xx._colorFormat}|${xx._depthStencilFormat}|${xx._depthCompare}|${xx._sampleCount}`;
        let Ox = this.pipelines.get(Hx);
        Ox || (Ox = new Map, this.pipelines.set(Hx, Ox)), this.targetPipelines = Ox
      }
      pipelineFor(xx) {
        var Hx;
        const Ox = this.targetPipelines,
          rx = Ox.get(xx);
        if (void 0 !== rx) return rx;
        Ox.set(xx, null);
        const Kx = this.target,
          hx = xx === wx.e,
          cx = null !== (Hx = Kx._depthCompare) && void 0 !== Hx ? Hx : YH,
          {
            device: Jx
          } = this;
        return Jx.createRenderPipelineAsync({
          label: `particles-${xx}`,
          layout: this.pipelineLayout,
          vertex: {
            module: this.module,
            entryPoint: "mainVertex"
          },
          fragment: fH({
            module: this.module,
            entryPoint: "mainFragment",
            constants: {
              MULTIPLY_PASS: hx ? 1 : 0
            }
          }, Kx, hH((0, wx.g)(xx))),
          primitive: {
            topology: "triangle-strip",
            cullMode: "none"
          },
          depthStencil: Kx._depthStencilFormat ? {
            format: Kx._depthStencilFormat,
            depthCompare: cx,
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Kx._sampleCount
          }
        }).then((Hx => {
          Ox.set(xx, Hx)
        }), (Hx => {
          Ox.set(xx, !1), console.error("Lite particle pipeline failed", Hx), DH(Jx, "particles", `blend-${xx}`, Hx)
        })), null
      }
      allocateFrameIndex() {
        const xx = this.freeFrameIndices.pop();
        if (void 0 !== xx) return xx;
        const Hx = this.nextFrameIndex++;
        if (64 * (Hx + 1) > this.frameData.length) {
          const xx = new Float32Array(2 * this.frameData.length);
          xx.set(this.frameData), this.frameData = xx, this.frameBits = new Uint32Array(xx.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
        }
        return Hx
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
    class Qt {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.lite = xx, this.canvas = Hx, this.info = Ox, this.resources = Kx, this.hhx = !1, this.needPOTTextures = !1, this.Cxx = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
          reset: () => {
            this.lastFrameTime = null
          }
        }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Hx.width, this.renderHeight = Hx.height, this.caps = {
          maxTextureSize: rx.maxTextureDimension2D,
          texture2DArrayMaxLayerCount: rx.maxTextureArrayLayers
        }
      }
      getCaps() {
        return this.caps
      }
      detach() {
        this.lite = null
      }
      rebind(xx) {
        this.lite = xx, (0, Rx.o)(xx, this.renderWidth, this.renderHeight)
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
      setSize(xx, Hx) {
        if (this.renderWidth === xx && this.renderHeight === Hx) return !1;
        const Ox = this.renderWidth,
          rx = this.renderHeight;
        this.renderWidth = xx, this.renderHeight = Hx;
        const Kx = this.lite;
        if (null === Kx) return !0;
        try {
          (0, Rx.o)(Kx, xx, Hx)
        } catch (hx) {
          if (hx instanceof DOMException && "InvalidStateError" === hx.name) {
            this.renderWidth = Ox, this.renderHeight = rx;
            try {
              (0, Rx.o)(Kx, Ox, rx)
            } catch {
              this.canvas.width = Ox, this.canvas.height = rx
            }
            return console.warn("WebGPU could not allocate render targets for resize", xx, Hx, hx.message), !1
          }
          throw hx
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
      hG() {
        const xx = performance.now();
        this.deltaTime = null === this.lastFrameTime ? 0 : xx - this.lastFrameTime, this.lastFrameTime = xx
      }
      getDeltaTime() {
        return this.deltaTime
      }
      createCanvas(xx, Hx) {
        const Ox = document.createElement("canvas");
        return Ox.width = xx, Ox.height = Hx, Ox
      }
      vxx(xx, Hx) {
        var Ox;
        return null !== (Ox = this.resources.vxx.get(xx)) && void 0 !== Ox ? Ox : new iH(this.resources, xx, Hx)
      }
      atlasArrays(xx) {
        return this.resources.atlasArrays(xx)
      }
    }
    class mt {
      constructor() {
        this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
      }
      copyFromView(xx) {
        this.fov = xx.fov, this.nearPlane = xx.near, this.farPlane = xx.far;
        const Hx = xx.worldMatrix;
        for (let Ox = 0; Ox < 16; Ox++)
          if (this.worldMatrix[Ox] !== Hx[Ox]) return this.worldMatrix.set(Hx), void this.worldMatrixVersion++
      }
    }
    class st {
      constructor(xx, Hx, Ox, rx) {
        this.canvas = Hx, this.options = Ox, this.Rrx = void 0, this.backendName = "WebGPU (Lite)", this.AHx = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new mt, this.lastFrameTime = 0, this.engine = void 0, this.oN = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.refusals = void 0, this.halted = !1, this.yo = null, this.firstTerrain = null, this.trialFrames = 0, this.install(xx);
        const {
          resources: Kx,
          meshes: hx
        } = xx;
        this.resources = Kx, this.particles = xx.particles, this.Rrx = new Qt(xx.engine, Hx, rx, xx.device.limits, Kx), (0, dx.E)({
          UJ: xx => {
            Qx(xx) && Kx.textureSlot(xx)
          },
          loaded: xx => Qx(xx) ? Kx.textureLoaded(xx) : null,
          canvasUpdated: (xx, Hx, Ox) => {
            Qx(xx) && Kx.canvasUpdated(xx, Hx, Ox)
          }
        }), this.AHx = hx.AHx, this.modelMeshes = hx.modelMeshes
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
      install(xx) {
        this.engine = xx.engine, this.oN = xx.oN, this.sceneTask = xx.sceneTask, this.device = xx.device, this.liteTerrain = xx.terrain, this.meshes = xx.meshes, this.sunShadow = xx.sunShadow;
        const Hx = new Lx(xx.device.lost);
        this.refusals = Hx, Hx.deviceLost.then((() => {
          var Hx;
          Hx = xx.device, tH.add(Hx)
        })), xx.oN.camera = this.camera
      }
      async rebuild() {
        var xx, Hx, Ox, rx, Kx;
        const hx = await pt();
        this.halted = !0, this.liteTerrain.retire(), null === (xx = this.sunShadow) || void 0 === xx || xx.dispose(), this.Rrx.detach();
        try {
          (0, Ux.c)(this.engine)
        } catch (Dx) {
          console.warn("Lite: disposing the lost device's engine threw", Dx)
        }
        const cx = {
            width: this.Rrx.renderWidth,
            height: this.Rrx.renderHeight
          },
          Jx = await Et(this.canvas, this.options, cx, hx),
          tx = aH(Jx),
          Sx = Rt(tx);
        try {
          this.resources.rebind(Jx, tx), this.particles.rebind(tx), this.AHx.dropSteady();
          const xx = {
              resources: this.resources,
              particles: this.particles,
              AHx: this.AHx,
              modelMeshes: this.modelMeshes
            },
            Hx = await Ut(Jx, tx, this.options, xx),
            Ox = Sx();
          if (null !== Ox) throw new Error(`WebGPU device lost while Lite was rebuilding (${Ox.reason}): ${Ox.message}`);
          const {
            r: rx,
            g: Kx,
            b: hx
          } = this.oN.clearColor;
          this.install(Hx), this.setClearColour(rx, Kx, hx), this.Rrx.rebind(Jx)
        } catch (Dx) {
          throw tx.destroy(), Dx
        }
        return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Hx = this.yo) || void 0 === Hx || Hx.resize(), null === (Ox = this.yo) || void 0 === Ox || null === (rx = Ox.xX) || void 0 === rx || null === (Kx = rx.JG) || void 0 === Kx || Kx.remeshForRendererRebuild(), {
          terrainDrawn: this.whenTerrainDrawn()
        }
      }
      whenTerrainDrawn() {
        return new Promise(((xx, Hx) => {
          this.firstTerrain = {
            drawn: xx,
            failed: Hx
          }
        }))
      }
      get castsEntitySunShadows() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.sunShadow) || void 0 === Hx ? void 0 : Hx.tracesEntities) && void 0 !== xx && xx
      }
      get sampleCount() {
        return this.engine.msaaSamples
      }
      attach(xx) {
        this.yo = xx, this.modelMeshes.attach(xx.model, xx.sceneMirror);
        const Hx = xx.oN;
        this.setClearColour(Hx.clearColor.r, Hx.clearColor.g, Hx.clearColor.b), Hx.draw = () => {
          this.drawFrame(xx, Hx)
        }
      }
      get Bo() {
        return !this.refusals.lost && !this.halted
      }
      render(xx) {
        if (this.Bo) {
          try {
            this.Rrx.hG(), xx.oN.render()
          } catch (Hx) {
            throw this.refusals.frameFailed(Hx), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Hx), this.firstTerrain = null), Hx
          }
          this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
        }
      }
      lastFrameDrawCalls() {
        return this.engine.drawCallCount
      }
      describePendingWork() {
        var xx, Hx, Ox, rx;
        const Kx = [...this.particles.describePendingWork(), ...null !== (xx = null === (Hx = this.sunShadow) || void 0 === Hx ? void 0 : Hx.describePendingWork()) && void 0 !== xx ? xx : []],
          hx = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (Ox = this.terrain.sceneDepth) && void 0 !== Ox && Ox.compiling ? 1 : 0) + (null !== (rx = this.terrain.shadowMask) && void 0 !== rx && rx.compiling ? 1 : 0);
        hx > 0 && Kx.push(`${hx} Lite pipelines compiling`);
        const cx = this.terrain.buffersAwaitingVerdict;
        cx > 0 && Kx.push(`${cx} Lite terrain buffers awaiting their out-of-memory verdict`);
        const Jx = this.resources.texturesLoading;
        return Jx > 0 && Kx.push(`${Jx} Lite textures loading`), Kx
      }
      prepareTexture(xx) {
        return null !== this.resources.boundTexture(xx) || this.resources.textureFailed(xx)
      }
      drawFrame(xx, Hx) {
        var Ox, rx, Kx, hx, cx, Jx;
        const tx = AJ(xx);
        this.camera.copyFromView(tx), this.setClearColour(tx.clearColour[0], tx.clearColour[1], tx.clearColour[2]), null === (Ox = this.sunShadow) || void 0 === Ox || Ox.prepare(xx.xX, tx.eye, null !== (rx = xx.xX.eI) && void 0 !== rx ? rx : null), this.terrain.prepare(xx, tx), null === (Kx = this.terrain.sceneDepth) || void 0 === Kx || Kx.setPlanes(tx.near, tx.far), null === (hx = this.terrain.shadowMask) || void 0 === hx || hx.prepare(tx), OJ(this.sceneTask), this.meshes.prepare(Hx, tx, xx.model.earthSky, null !== (cx = xx.xX.eI) && void 0 !== cx ? cx : null), this.particles.prepare(tx);
        const Sx = performance.now();
        this.resources.flushUploads(), null === (Jx = this.sunShadow) || void 0 === Jx || Jx.traceEntities(this.meshes);
        try {
          (0, Rx.m)(this.engine, this.lastFrameTime > 0 ? Sx - this.lastFrameTime : 0)
        } finally {
          this.resources.endUploadFrame()
        }
        this.lastFrameTime = Sx, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(Sx), this.firstTerrain = null)
      }
      setClearColour(xx, Hx, Ox) {
        const rx = this.oN.clearColor;
        rx.r = xx, rx.g = Hx, rx.b = Ox, rx.a = 1
      }
    }

    function nt(xx) {
      const Hx = {};
      for (const Ox in xx.limits) {
        const rx = xx.limits[Ox];
        "number" === typeof rx && (Hx[Ox] = rx)
      }
      return Hx
    }
    const lt = "WebGPU device lost while Lite was starting";
    async function et(xx, Hx) {
      const Ox = await pt(),
        rx = Ox.info,
        Kx = {
          vendor: (null === rx || void 0 === rx ? void 0 : rx.vendor) || "unknown vendor",
          renderer: (null === rx || void 0 === rx ? void 0 : rx.architecture) || "unknown renderer",
          version: (null === rx || void 0 === rx ? void 0 : rx.description) || "unknown version"
        };
      xx.style.background = "black";
      const hx = await Et(xx, Hx, Hx.bufferSize, Ox),
        cx = aH(hx),
        Jx = Rt(cx);
      try {
        const Ox = new st(await Ut(hx, cx, Hx, null), xx, Hx, Kx),
          rx = Jx();
        if (null !== rx) {
          const {
            reason: xx,
            message: Hx
          } = rx;
          throw Object.assign(new Error(`${lt} (${xx}): ${Hx}`), {
            fallbackReason: lt
          })
        }
        return Ox
      } catch (tx) {
        throw cx.destroy(), null === Jx() ? tx : (0, HJ.c)(tx, "device")
      }
    }
    async function pt() {
      const xx = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!xx) throw (0, HJ.c)(new Error("No WebGPU adapter"), "no_adapter");
      return xx
    }
    async function Et(xx, Hx, Ox, rx) {
      let Kx;
      try {
        Kx = await (0, Rx.f)(xx, {
          msaaSamples: Hx.AKx ? 4 : 1,
          requiredLimits: nt(rx),
          alphaMode: "premultiplied"
        })
      } catch (cx) {
        throw (0, HJ.c)(cx, "#47" === (null === (hx = cx) || void 0 === hx ? void 0 : hx.message) ? "no_adapter" : "device")
      }
      var hx;
      return null !== Ox && (0, Rx.o)(Kx, Ox.width, Ox.height), Kx
    }

    function Rt(xx) {
      let Hx = null;
      return xx.lost.then((xx => {
        Hx = xx, console.error(`WebGPU device lost (${xx.reason}): ${xx.message}`)
      })), () => Hx
    }
    async function Ut(xx, Hx, Ox, rx) {
      var Kx, hx;
      let {
        sceneDepth: cx,
        sunShadow: Jx
      } = Ox;
      const tx = (0, qx.d)(xx),
        Sx = null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.resources) && void 0 !== Kx ? Kx : new yc(xx, Hx),
        Dx = new xt(Hx),
        ox = new sc(Hx, Sx, (xx => function(xx, Hx) {
          for (const rx of PH(xx)) {
            var Ox;
            if (rx._targetSignature === Hx) return null !== (Ox = rx._sceneBG) && void 0 !== Ox ? Ox : null
          }
          return null
        }(tx, xx)), null === rx || void 0 === rx ? void 0 : rx.AHx, null === rx || void 0 === rx ? void 0 : rx.modelMeshes),
        ix = null !== (hx = null === rx || void 0 === rx ? void 0 : rx.particles) && void 0 !== hx ? hx : new Mt(Hx, Sx);
      for (const jx of function(xx, Hx, Ox) {
          return [Hx.opaqueRenderable, xx.opaqueRenderable, xx.skyLastRenderable, Ox.renderable, Hx.transparentRenderable, xx.transparentRenderable, xx.frontRenderable]
        }(ox, Dx, ix)) TH(tx, jx);
      const Xx = function(xx) {
        for (const Hx of PH(xx))
          if ("oN" === Hx.name) return Hx;
        throw new Error("Lite: the scene has no render task named scene")
      }(tx);
      cx && Dx.installSceneDepth(Xx, xx);
      const Ix = Jx ? new ft(Hx, Jx.entities) : null;
      return Dx.sunShadow = Ix, Ix && null !== Jx && void 0 !== Jx && Jx.entities && (Dx.shadowMask = new mJ(Hx, Xx, xx, Dx)), ox.sunShadow = Ix, await (0, qx.e)(tx), {
        engine: xx,
        oN: tx,
        sceneTask: Xx,
        device: Hx,
        terrain: Dx,
        meshes: ox,
        sunShadow: Ix,
        resources: Sx,
        particles: ix
      }
    }
  },
  38629: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Xx,
      D: () => Ix,
      d: () => Kx,
      g: () => rx,
      h: () => ix,
      j: () => Dx,
      m: () => Nx,
      q: () => hx,
      r: () => Jx,
      t: () => tx,
      x: () => cx,
      z: () => jx
    });
    const rx = 3,
      Kx = 0,
      hx = 1,
      cx = 2,
      Jx = {
        uniform: 3,
        aX: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      tx = 10,
      Sx = "BloxdPackInputs",
      Dx = "bloxdPackInputs",
      ox = [{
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
      ix = 80;

    function Xx() {
      const xx = ox.map((xx => {
        let {
          name: Hx,
          type: Ox
        } = xx;
        return `    ${Hx}: ${Ox},\n`
      })).join("");
      return `struct ${Sx} {\n${xx}}\n@group(${rx}) @binding(${Kx}) var<uniform> ${Dx}: ${Sx};\n`
    }

    function Ix(xx, Hx) {
      const Ox = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ix),
        [rx, Kx, hx, cx, Jx, tx] = ox;
      Ox.setFloat32(rx.offset, Hx.seconds, !0), Ox.setUint32(Kx.offset, Hx.lit ? 1 : 0, !0);
      for (let Sx = 0; Sx < 3; Sx++) Ox.setInt32(hx.offset + 4 * Sx, Hx.renderOffset[Sx], !0), Ox.setFloat32(cx.offset + 4 * Sx, Hx.rOx[Sx], !0), Ox.setFloat32(Jx.offset + 4 * Sx, Hx.eyePosition[Sx], !0), Ox.setFloat32(tx.offset + 4 * Sx, Hx.shadowDirection[Sx], !0)
    }

    function jx(xx) {
      const Hx = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, Ox) => {
        let {
          id: rx,
          rotation: Kx
        } = xx;
        Hx[Ox] = 65535 & rx | (3 & Kx) << 16
      })), Hx
    }
    const Nx = {
      off: 0,
      strict: 1,
      allow: 2
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);