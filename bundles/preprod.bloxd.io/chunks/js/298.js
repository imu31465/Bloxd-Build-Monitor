export const id = 298;
export const ids = [298];
export const modules = {
  43549: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      openMobLineupPreview: () => Qp,
      openMobPreview: () => xp,
      openPetPreview: () => Ep
    });
    var Zp = gp(42133),
      Tp = gp(42425),
      zp = gp(43555),
      Op = gp(42738),
      Dp = gp(42747),
      ap = gp(42625),
      Bp = gp(43565),
      Ip = gp(44455),
      lp = gp(44464),
      bp = gp(41204),
      jp = gp(43570),
      qp = gp(43585),
      Cp = gp(43600),
      ip = gp(43603),
      Up = gp(43744),
      rp = gp(43613),
      dp = gp(3329),
      Vp = gp(44467),
      vp = gp(3257);
    const Sp = new Map;

    function Rp(pp, op) {
      const gp = function(pp) {
        return pp.flatMap((pp => {
          var op;
          let [gp, Zp] = pp;
          const Tp = void 0 === Zp || null === (op = (0, vp.j)(gp, Zp)) || void 0 === op ? void 0 : op.attachments;
          return null !== Tp && void 0 !== Tp ? Tp : []
        }))
      }(op).map((op => function(pp, op) {
        const {
          modelGlb: gp,
          texture: Zp
        } = op, Tp = (0, Up.d)(op), zp = `${(0,rp.e)(gp,Zp)}|${Tp.keepTransforms}`;
        let Op = Sp.get(zp);
        return Op || (Op = (0, Vp.e)(pp, gp, Zp, Tp).then(Vp.i, (pp => {
          throw Sp.delete(zp), pp
        })), Sp.set(zp, Op)), Op
      }(pp, op).then((pp => ({
        attachment: op,
        nodes: pp
      })), (pp => (console.error(`Mob preview: could not load ${op.modelGlb}`, pp), null)))));
      return Promise.all(gp).then((pp => pp.filter((pp => null !== pp))))
    }
    var Fp = gp(6849),
      Ap = gp(44066),
      yp = gp(44017),
      sp = gp(44071),
      Jp = gp(44004);
    gp(44471), gp(42812), gp(44475);
    const Lp = Math.PI - Math.PI / 16,
      kp = 6,
      Mp = Math.PI / 4;
    let np = null;
    const Xp = {},
      mp = new Map;

    function Wp() {
      if (null !== np) return np;
      const pp = document.createElement("canvas");
      pp.classList.add("MobPreviewCanvas");
      const op = new Zp.c(pp, !0, {
        preserveDrawingBuffer: !0
      });
      op.Bx = (0, dp.g)().sl.engine.Bx;
      const gp = new Tp.e(op);
      gp.clearColor = new Op.e(0, 0, 0, 0), gp.ambientColor = new Op.c(1, 1, 1);
      const Bp = new zp.b("Xb", Math.PI / 2, Math.PI / 2, 1, Dp.j.Zero(), gp),
        Ip = new ap.c("light", new Dp.j(-.1, 1, -.3), gp);
      return Ip.diffuse = new Op.c(1, 1, 1), Ip.specular = new Op.c(1, 1, 1), Ip.groundColor = new Op.c(.5, .5, .5), gp.onBeforeCameraRenderObservable.add((() => {
        const pp = (0, dp.g)();
        pp.Jl && pp.sl.fY.flushWithoutCulling()
      })), np = {
        engine: op,
        ip: gp,
        canvas: pp,
        camera: Bp
      }, np
    }

    function cp(pp) {
      return Xp[pp] ??= (0, ip.o)(pp, Wp().ip, !0).catch((op => {
        throw delete Xp[pp], op
      })), Xp[pp]
    }

    function Gp(pp) {
      let op = mp.get(pp);
      return op || (op = sp.q[pp].loadModel(Wp().ip, !1).then((pp => (pp.dF(!1), pp)), (op => {
        throw mp.delete(pp), op
      })), mp.set(pp, op)), op
    }

    function wp(pp) {
      var op, gp, Zp;
      let {
        mobType: Tp,
        variation: zp,
        animation: Op
      } = pp, ap = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Up = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, vp = arguments.length > 3 ? arguments[3] : void 0;
      const Sp = null !== (op = null === ap || void 0 === ap ? void 0 : ap.size) && void 0 !== op ? op : 1,
        kp = null !== (gp = null === ap || void 0 === ap ? void 0 : ap.cosmetics) && void 0 !== gp ? gp : [],
        Mp = null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.Fy) && void 0 !== Zp ? Zp : null;
      let np = !1,
        Xp = null,
        mp = null;
      const {
        engine: wp,
        ip: Pp
      } = Wp(), Hp = Pp.onBeforeRenderObservable.add((() => {
        var pp;
        null === (pp = mp) || void 0 === pp || pp.render(wp.getDeltaTime())
      })), Yp = null === Mp ? null : Gp(Mp).catch((pp => (console.error(`Mob preview: could not load ${Mp}`, pp), null)));
      return Promise.all([cp(Tp), Yp, Rp(Wp().ip, kp)]).then((pp => {
        var op, gp, Zp, Rp;
        let [cp, Gp, wp] = pp;
        if (np) return;
        const Pp = (0, dp.g)().sl.fY,
          {
            hitBoxDimensions: Hp
          } = (0, Ip.d)(Tp),
          Yp = Fp.d / Math.max(Hp.height, Hp.width);
        if (Xp = (0, ip.g)(Tp, Yp * Sp, !0, !0), Pp.setPosition(Xp, Up, -Hp.height * Yp / 2 + (null !== (op = null === ap || void 0 === ap ? void 0 : ap.lift) && void 0 !== op ? op : 0) * Fp.e, 0), Pp.setRotationEulerY(Xp, Lp), cp.meshApi instanceof yp.e && kp.length > 0) {
          for (const [pp, op] of kp) cp.meshApi.updatePlayerCosmetic(null, Xp, pp, op, !0);
          ! function(pp, op) {
            const gp = (0, dp.g)().sl.fY;
            for (const {
                attachment: zp,
                nodes: Op
              }
              of pp) {
              const pp = Op.get(zp.modelNode);
              if (!pp) {
                console.error(`Mob preview: attachment node ${zp.modelNode} not found in ${zp.modelGlb}`);
                continue
              }
              let Dp = null;
              try {
                Dp = (0, rp.c)(pp, `${pp.name}Worn`), (0, Vp.m)(Dp, zp, gp, op)
              } catch (Tp) {
                var Zp;
                console.error(`Mob preview: could not wear ${zp.modelNode} of ${zp.modelGlb}`, Tp), null === (Zp = Dp) || void 0 === Zp || Zp.dispose()
              }
            }
          }(wp, Xp)
        } else cp.meshApi.updateVariation(Xp, Tp, null !== zp && void 0 !== zp ? zp : "default");
        null !== Mp && null !== Gp && function(pp, op, gp, Zp) {
          var Tp;
          const zp = sp.q[pp],
            Op = (0, qp.o)();
          (0, qp.i)(zp, null === (Tp = (0, Ap.c)(gp).meshMetadata.heldItemPositionParams) || void 0 === Tp ? void 0 : Tp.itemOffset, Op);
          const ap = Jp.c * Op.Al.y,
            Ip = Op.usesQuaternion ? Op.quaternion : Dp.d.FromEulerVector(Op.rotation),
            lp = new Bp.d(`${op.name}Hand`, Wp().ip);
          lp.position.Ix((0, Cp.d)(Op.position, Ip, ap, zp.heldModelOffsetY())), lp.rotationQuaternion = Ip, lp.Al.set(Op.Al.x, ap, Op.Al.z), op.clone(`${op.name}Held`, lp).dF(!0);
          const bp = (0, dp.g)().sl.fY;
          bp.attachTransformNode(lp, Zp, bp.getNamedNode(Zp, "ArmRightMesh"))
        }(Mp, Gp, Tp, Xp), Pp.set(Xp, "aOpacity", 1);
        const xp = null !== (gp = (0, Ap.c)(Tp).meshMetadata.lifeformTypeForModelOverride) && void 0 !== gp ? gp : Tp;
        mp = new jp.d, mp.thinInstMgr = Pp, mp.EY = Xp, mp.Cx = Pp.iG(Xp, 0), mp.modelLifeformType = xp, mp.nodeNameAliases = null !== (Zp = null === (Rp = (0, lp.d)(xp)) || void 0 === Rp ? void 0 : Rp.nodeNameAliases) && void 0 !== Zp ? Zp : null, mp.startAnimation(Op, bp.d.Movement), null === vp || void 0 === vp || vp()
      })).catch((pp => {
        console.error(`Mob preview: could not load ${Tp}`, pp)
      })), () => {
        np = !0, Pp.onBeforeRenderObservable.remove(Hp), null !== Xp && (0, dp.g)().sl.fY.delete(Xp)
      }
    }

    function Pp(pp) {
      let {
        mobType: op,
        variation: gp,
        metaInfo: Zp,
        tamed: Tp
      } = pp, zp = !1, Op = null, Dp = 0;
      const ap = (0, dp.g)(),
        Bp = ap.sl.fY,
        Ip = pp => {
          Dp += Mp * (pp / 1e3) % (2 * Math.PI), Bp.setRotationEulerY(Op, Dp)
        };
      return cp(op).then((pp => {
        if (zp) return;
        Op = (0, ip.g)(op, kp, !0, !0), Bp.setPosition(Op, 0, -kp, 0), pp.meshApi.updateVariation(Op, op, gp);
        const Dp = {
          wool: "Sheared" !== Zp,
          saddle: "Saddled" === Zp,
          antlers: "Antlers" === Zp,
          collar: Tp
        };
        for (const [op, gp] of Object.entries(Dp)) Bp.hasGroup(Op, op) && pp.meshApi.setMeshGroupVisibility(Op, op, gp);
        Bp.set(Op, "aOpacity", 1), ap.on("renderTickBegin", Ip)
      })).catch((pp => {
        console.error(`Pet preview: could not load ${op}`, pp)
      })), () => {
        zp = !0, ap.off("renderTickBegin", Ip), null !== Op && Bp.delete(Op)
      }
    }
    class Hp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = op, this.remove = null;
        const {
          engine: Zp,
          ip: Tp,
          canvas: zp,
          camera: Op
        } = Wp();
        pp.appendChild(zp), Op.fov = gp, Op.radius = Fp.e / (2 * Math.tan(gp / 2)), Zp.resize(), Zp.runRenderLoop((() => {
          Tp.render()
        }))
      }
      show(pp) {
        var op;
        null === (op = this.remove) || void 0 === op || op.call(this), this.remove = this.place(pp)
      }
      resize(pp, op) {
        const {
          engine: gp,
          canvas: Zp
        } = Wp();
        Zp.width = pp, Zp.height = op, gp.resize()
      }
      close() {
        var pp;
        Wp().engine.stopRenderLoop(), null === (pp = this.remove) || void 0 === pp || pp.call(this), this.remove = null
      }
    }
    class Yp {
      constructor(pp) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Hp(pp, (() => () => {}), .3)
      }
      show(pp) {
        pp.figures !== this.view.figures && this.preload(pp.figures), this.view = pp, this.place()
      }
      resize(pp, op) {
        this.preview.resize(pp, op), this.aspect = pp / op, this.place()
      }
      close() {
        this.preview.close();
        for (const pp of this.placed) null === pp || void 0 === pp || pp.remove();
        this.placed = [], this.drawnView = null
      }
      preload(pp) {
        const op = () => {};
        cp("NPC").catch(op);
        for (const {
            Fy: gp,
            cosmetics: Zp
          }
          of pp) null !== gp && Gp(gp).catch(op), Rp(Wp().ip, Zp).catch(op)
      }
      place() {
        const {
          figures: pp,
          shown: op
        } = this.view, gp = pp.map(((gp, Zp) => {
          var Tp;
          const zp = null !== (Tp = this.placed[Zp]) && void 0 !== Tp ? Tp : null;
          if (!op[Zp]) return null === zp || void 0 === zp || zp.remove(), null;
          const Op = (Dp = (Zp + .5) / pp.length, ap = this.aspect, (.5 - Dp) * Fp.e * ap);
          var Dp, ap;
          if (null !== zp && zp.figure === gp && zp.x === Op) return zp;
          null === zp || void 0 === zp || zp.remove();
          const Bp = {
            figure: gp,
            x: Op,
            placed: !1,
            remove: () => {}
          };
          return Bp.remove = function(pp, op, gp) {
            return wp({
              mobType: "NPC",
              variation: null,
              animation: pp.animation
            }, pp, op, gp)
          }(gp, Op, (() => {
            Bp.placed = !0, this.checkDrawn()
          })), Bp
        }));
        for (const Zp of this.placed.slice(pp.length)) null === Zp || void 0 === Zp || Zp.remove();
        this.placed = gp, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: pp
        } = this;
        this.placed.every(((op, gp) => !pp.shown[gp] || !0 === (null === op || void 0 === op ? void 0 : op.placed))) && this.drawnView !== pp && (this.drawnView = pp, Wp().ip.onAfterRenderObservable.addOnce((() => {
          var op;
          this.view === pp && this.drawnView === pp && (null === (op = pp.onDrawn) || void 0 === op || op.call(pp))
        })))
      }
    }

    function xp(pp) {
      return new Hp(pp, wp)
    }

    function Qp(pp) {
      return new Yp(pp)
    }

    function Ep(pp) {
      return new Hp(pp, Pp)
    }
  },
  40769: (pp, op, gp) => {
    function Zp(pp) {
      let op = zp[pp];
      const gp = pp.split(" ");
      if (gp.splice(gp.length - 2, 2), gp.length > 0) {
        const pp = gp.join(" "),
          Zp = Tp[pp];
        Zp && (op = Zp)
      }
      return op
    }
    gp.d(op, {
      c: () => zp,
      f: () => Zp
    });
    const Tp = {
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
      zp = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);