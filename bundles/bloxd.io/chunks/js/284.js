export const id = 284;
export const ids = [284];
export const modules = {
  42630: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      openMobLineupPreview: () => mx,
      openMobPreview: () => ex,
      openPetPreview: () => Lx
    });
    var Kx = Hx(41346),
      rx = Hx(41626),
      vx = Hx(42637),
      Bx = Hx(41937),
      ox = Hx(41945),
      fx = Hx(41821),
      cx = Hx(42647),
      Tx = Hx(43533),
      px = Hx(43541),
      hx = Hx(40411),
      Px = Hx(42656),
      Zx = Hx(42670),
      jx = Hx(42688),
      Yx = Hx(42694),
      Sx = Hx(42829),
      dx = Hx(42711),
      Gx = Hx(3130),
      ux = Hx(43544),
      ax = Hx(3058);
    const Rx = new Map;

    function tx(xx, Ex) {
      const Hx = function(xx) {
        return xx.flatMap((xx => {
          var Ex;
          let [Hx, Kx] = xx;
          const rx = void 0 === Kx || null === (Ex = (0, ax.m)(Hx, Kx)) || void 0 === Ex ? void 0 : Ex.attachments;
          return null !== rx && void 0 !== rx ? rx : []
        }))
      }(Ex).map((Ex => function(xx, Ex) {
        const {
          modelGlb: Hx,
          texture: Kx
        } = Ex, rx = (0, Sx.d)(Ex), vx = `${(0,dx.i)(Hx,Kx)}|${rx.keepTransforms}`;
        let Bx = Rx.get(vx);
        return Bx || (Bx = (0, ux.g)(xx, Hx, Kx, rx).then(ux.k, (xx => {
          throw Rx.delete(vx), xx
        })), Rx.set(vx, Bx)), Bx
      }(xx, Ex).then((xx => ({
        attachment: Ex,
        nodes: xx
      })), (xx => (console.error(`Mob preview: could not load ${Ex.modelGlb}`, xx), null)))));
      return Promise.all(Hx).then((xx => xx.filter((xx => null !== xx))))
    }
    var Ax = Hx(6595),
      bx = Hx(43133),
      Qx = Hx(43082),
      nx = Hx(43136),
      wx = Hx(43069);
    Hx(43548), Hx(41986), Hx(43551);
    const Dx = Math.PI - Math.PI / 16,
      Fx = 6,
      Xx = Math.PI / 4;
    let qx = null;
    const gx = {},
      Vx = new Map;

    function Ix() {
      if (null !== qx) return qx;
      const xx = document.createElement("canvas");
      xx.classList.add("MobPreviewCanvas");
      const Ex = new Kx.d(xx, !0, {
        preserveDrawingBuffer: !0
      });
      Ex.uC = (0, Gx.e)().Op.engine.uC;
      const Hx = new rx.c(Ex);
      Hx.clearColor = new Bx.h(0, 0, 0, 0), Hx.ambientColor = new Bx.e(1, 1, 1);
      const cx = new vx.e("sh", Math.PI / 2, Math.PI / 2, 1, ox.l.Zero(), Hx),
        Tx = new fx.b("light", new ox.l(-.1, 1, -.3), Hx);
      return Tx.diffuse = new Bx.e(1, 1, 1), Tx.specular = new Bx.e(1, 1, 1), Tx.groundColor = new Bx.e(.5, .5, .5), Hx.onBeforeCameraRenderObservable.add((() => {
        const xx = (0, Gx.e)();
        xx.Wp && xx.Op.YC.flushWithoutCulling()
      })), qx = {
        engine: Ex,
        xx: Hx,
        canvas: xx,
        camera: cx
      }, qx
    }

    function lx(xx) {
      return gx[xx] ??= (0, Yx.l)(xx, Ix().xx, !0).catch((Ex => {
        throw delete gx[xx], Ex
      })), gx[xx]
    }

    function yx(xx) {
      let Ex = Vx.get(xx);
      return Ex || (Ex = nx.v[xx].loadModel(Ix().xx, !1).then((xx => (xx.JQ(!1), xx)), (Ex => {
        throw Vx.delete(xx), Ex
      })), Vx.set(xx, Ex)), Ex
    }

    function Ux(xx) {
      var Ex, Hx, Kx;
      let {
        mobType: rx,
        variation: vx,
        animation: Bx
      } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Sx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ax = arguments.length > 3 ? arguments[3] : void 0;
      const Rx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== Ex ? Ex : 1,
        Fx = null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.cosmetics) && void 0 !== Hx ? Hx : [],
        Xx = null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.dD) && void 0 !== Kx ? Kx : null;
      let qx = !1,
        gx = null,
        Vx = null;
      const {
        engine: Ux,
        xx: kx
      } = Ix(), Mx = kx.onBeforeRenderObservable.add((() => {
        var xx;
        null === (xx = Vx) || void 0 === xx || xx.render(Ux.getDeltaTime())
      })), Jx = null === Xx ? null : yx(Xx).catch((xx => (console.error(`Mob preview: could not load ${Xx}`, xx), null)));
      return Promise.all([lx(rx), Jx, tx(Ix().xx, Fx)]).then((xx => {
        var Ex, Hx, Kx, tx;
        let [lx, yx, Ux] = xx;
        if (qx) return;
        const kx = (0, Gx.e)().Op.YC,
          {
            hitBoxDimensions: Mx
          } = (0, Tx.b)(rx),
          Jx = Ax.c / Math.max(Mx.height, Mx.width);
        if (gx = (0, Yx.f)(rx, Jx * Rx, !0, !0), kx.setPosition(gx, Sx, -Mx.height * Jx / 2 + (null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.lift) && void 0 !== Ex ? Ex : 0) * Ax.f, 0), kx.setRotationEulerY(gx, Dx), lx.meshApi instanceof Qx.d && Fx.length > 0) {
          for (const [xx, Ex] of Fx) lx.meshApi.updatePlayerCosmetic(null, gx, xx, Ex, !0);
          ! function(xx, Ex) {
            const Hx = (0, Gx.e)().Op.YC;
            for (const {
                attachment: vx,
                nodes: Bx
              }
              of xx) {
              const xx = Bx.get(vx.modelNode);
              if (!xx) {
                console.error(`Mob preview: attachment node ${vx.modelNode} not found in ${vx.modelGlb}`);
                continue
              }
              let ox = null;
              try {
                ox = (0, dx.c)(xx, `${xx.name}Worn`), (0, ux.o)(ox, vx, Hx, Ex)
              } catch (rx) {
                var Kx;
                console.error(`Mob preview: could not wear ${vx.modelNode} of ${vx.modelGlb}`, rx), null === (Kx = ox) || void 0 === Kx || Kx.dispose()
              }
            }
          }(Ux, gx)
        } else lx.meshApi.updateVariation(gx, rx, null !== vx && void 0 !== vx ? vx : "default");
        null !== Xx && null !== yx && function(xx, Ex, Hx, Kx) {
          var rx;
          const vx = nx.v[xx],
            Bx = (0, Zx.m)();
          (0, Zx.h)(vx, null === (rx = (0, bx.e)(Hx).meshMetadata.heldItemPositionParams) || void 0 === rx ? void 0 : rx.itemOffset, Bx);
          const fx = wx.d * Bx.mp.y,
            Tx = Bx.usesQuaternion ? Bx.quaternion : ox.e.FromEulerVector(Bx.rotation),
            px = new cx.e(`${Ex.name}Hand`, Ix().xx);
          px.position.bC((0, jx.c)(Bx.position, Tx, fx, vx.heldModelOffsetY())), px.rotationQuaternion = Tx, px.mp.set(Bx.mp.x, fx, Bx.mp.z), Ex.clone(`${Ex.name}Held`, px).JQ(!0);
          const hx = (0, Gx.e)().Op.YC;
          hx.attachTransformNode(px, Kx, hx.getNamedNode(Kx, "ArmRightMesh"))
        }(Xx, yx, rx, gx), kx.set(gx, "aOpacity", 1);
        const ex = null !== (Hx = (0, bx.e)(rx).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Hx ? Hx : rx;
        Vx = new Px.b, Vx.thinInstMgr = kx, Vx.ZC = gx, Vx.nC = kx.HJ(gx, 0), Vx.modelLifeformType = ex, Vx.nodeNameAliases = null !== (Kx = null === (tx = (0, px.d)(ex)) || void 0 === tx ? void 0 : tx.nodeNameAliases) && void 0 !== Kx ? Kx : null, Vx.startAnimation(Bx, hx.e.Movement), null === ax || void 0 === ax || ax()
      })).catch((xx => {
        console.error(`Mob preview: could not load ${rx}`, xx)
      })), () => {
        qx = !0, kx.onBeforeRenderObservable.remove(Mx), null !== gx && (0, Gx.e)().Op.YC.delete(gx)
      }
    }

    function kx(xx) {
      let {
        mobType: Ex,
        variation: Hx,
        metaInfo: Kx,
        tamed: rx
      } = xx, vx = !1, Bx = null, ox = 0;
      const fx = (0, Gx.e)(),
        cx = fx.Op.YC,
        Tx = xx => {
          ox += Xx * (xx / 1e3) % (2 * Math.PI), cx.setRotationEulerY(Bx, ox)
        };
      return lx(Ex).then((xx => {
        if (vx) return;
        Bx = (0, Yx.f)(Ex, Fx, !0, !0), cx.setPosition(Bx, 0, -Fx, 0), xx.meshApi.updateVariation(Bx, Ex, Hx);
        const ox = {
          wool: "Sheared" !== Kx,
          saddle: "Saddled" === Kx,
          antlers: "Antlers" === Kx,
          collar: rx
        };
        for (const [Ex, Hx] of Object.entries(ox)) cx.hasGroup(Bx, Ex) && xx.meshApi.setMeshGroupVisibility(Bx, Ex, Hx);
        cx.set(Bx, "aOpacity", 1), fx.on("renderTickBegin", Tx)
      })).catch((xx => {
        console.error(`Pet preview: could not load ${Ex}`, xx)
      })), () => {
        vx = !0, fx.off("renderTickBegin", Tx), null !== Bx && cx.delete(Bx)
      }
    }
    class Mx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = Ex, this.remove = null;
        const {
          engine: Kx,
          xx: rx,
          canvas: vx,
          camera: Bx
        } = Ix();
        xx.appendChild(vx), Bx.fov = Hx, Bx.radius = Ax.f / (2 * Math.tan(Hx / 2)), Kx.resize(), Kx.runRenderLoop((() => {
          rx.render()
        }))
      }
      show(xx) {
        var Ex;
        null === (Ex = this.remove) || void 0 === Ex || Ex.call(this), this.remove = this.place(xx)
      }
      resize(xx, Ex) {
        const {
          engine: Hx,
          canvas: Kx
        } = Ix();
        Kx.width = xx, Kx.height = Ex, Hx.resize()
      }
      close() {
        var xx;
        Ix().engine.stopRenderLoop(), null === (xx = this.remove) || void 0 === xx || xx.call(this), this.remove = null
      }
    }
    class Jx {
      constructor(xx) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Mx(xx, (() => () => {}), .3)
      }
      show(xx) {
        xx.figures !== this.view.figures && this.preload(xx.figures), this.view = xx, this.place()
      }
      resize(xx, Ex) {
        this.preview.resize(xx, Ex), this.aspect = xx / Ex, this.place()
      }
      close() {
        this.preview.close();
        for (const xx of this.placed) null === xx || void 0 === xx || xx.remove();
        this.placed = [], this.drawnView = null
      }
      preload(xx) {
        const Ex = () => {};
        lx("NPC").catch(Ex);
        for (const {
            dD: Hx,
            cosmetics: Kx
          }
          of xx) null !== Hx && yx(Hx).catch(Ex), tx(Ix().xx, Kx).catch(Ex)
      }
      place() {
        const {
          figures: xx,
          shown: Ex
        } = this.view, Hx = xx.map(((Hx, Kx) => {
          var rx;
          const vx = null !== (rx = this.placed[Kx]) && void 0 !== rx ? rx : null;
          if (!Ex[Kx]) return null === vx || void 0 === vx || vx.remove(), null;
          const Bx = (ox = (Kx + .5) / xx.length, fx = this.aspect, (.5 - ox) * Ax.f * fx);
          var ox, fx;
          if (null !== vx && vx.figure === Hx && vx.x === Bx) return vx;
          null === vx || void 0 === vx || vx.remove();
          const cx = {
            figure: Hx,
            x: Bx,
            placed: !1,
            remove: () => {}
          };
          return cx.remove = function(xx, Ex, Hx) {
            return Ux({
              mobType: "NPC",
              variation: null,
              animation: xx.animation
            }, xx, Ex, Hx)
          }(Hx, Bx, (() => {
            cx.placed = !0, this.checkDrawn()
          })), cx
        }));
        for (const Kx of this.placed.slice(xx.length)) null === Kx || void 0 === Kx || Kx.remove();
        this.placed = Hx, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: xx
        } = this;
        this.placed.every(((Ex, Hx) => !xx.shown[Hx] || !0 === (null === Ex || void 0 === Ex ? void 0 : Ex.placed))) && this.drawnView !== xx && (this.drawnView = xx, Ix().xx.onAfterRenderObservable.addOnce((() => {
          var Ex;
          this.view === xx && this.drawnView === xx && (null === (Ex = xx.onDrawn) || void 0 === Ex || Ex.call(xx))
        })))
      }
    }

    function ex(xx) {
      return new Mx(xx, Ux)
    }

    function mx(xx) {
      return new Jx(xx)
    }

    function Lx(xx) {
      return new Mx(xx, kx)
    }
  },
  39928: (xx, Ex, Hx) => {
    function Kx(xx) {
      let Ex = vx[xx];
      const Hx = xx.split(" ");
      if (Hx.splice(Hx.length - 2, 2), Hx.length > 0) {
        const xx = Hx.join(" "),
          Kx = rx[xx];
        Kx && (Ex = Kx)
      }
      return Ex
    }
    Hx.d(Ex, {
      c: () => vx,
      e: () => Kx
    });
    const rx = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      vx = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);