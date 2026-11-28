export const id = 311;
export const ids = [311];
export const modules = {
  42909: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      openMobLineupPreview: () => yt,
      openMobPreview: () => Ft,
      openPetPreview: () => Lt
    });
    var dt = bt(41641),
      qt = bt(41896),
      Kt = bt(42918),
      Wt = bt(38660),
      Dt = bt(38543),
      Qt = bt(42063),
      Ct = bt(42942),
      Jt = bt(39931),
      Vt = bt(38625),
      pt = bt(38603),
      It = bt(38535),
      Tt = bt(39829),
      nt = bt(39826),
      ot = bt(39614),
      rt = bt(38630),
      it = bt(2381),
      Rt = bt(42951),
      zt = bt(3099);
    const lt = new Map;

    function Bt(tt, jt) {
      const bt = function(tt) {
        return tt.flatMap((tt => {
          var jt;
          let [bt, dt] = tt;
          const qt = void 0 === dt || null === (jt = (0, zt.n)(bt, dt)) || void 0 === jt ? void 0 : jt.attachments;
          return null !== qt && void 0 !== qt ? qt : []
        }))
      }(jt).map((jt => function(tt, jt) {
        let {
          modelGlb: bt,
          texture: dt,
          animation: qt
        } = jt;
        const Kt = void 0 !== qt,
          Wt = `${(0,rt.k)(bt,dt)}|${Kt}`;
        let Dt = lt.get(Wt);
        return Dt || (Dt = (0, Rt.e)(tt, bt, dt, {
          keepTransforms: Kt,
          backFaceCulling: !1
        }).then(Rt.f, (tt => {
          throw lt.delete(Wt), tt
        })), lt.set(Wt, Dt)), Dt
      }(tt, jt).then((tt => ({
        attachment: jt,
        nodes: tt
      })), (tt => (console.error(`Mob preview: could not load ${jt.modelGlb}`, tt), null)))));
      return Promise.all(bt).then((tt => tt.filter((tt => null !== tt))))
    }
    var Yt = bt(39673),
      Nt = bt(39643),
      vt = bt(39264),
      Ot = bt(39087);
    bt(42960), bt(42303), bt(42963);
    const St = 22,
      Mt = 13,
      Ht = Math.PI - Math.PI / 16,
      ct = 6,
      st = Math.PI / 4;
    let mt = null;
    const et = {},
      Ut = new Map;

    function Gt() {
      if (null !== mt) return mt;
      const tt = document.createElement("canvas");
      tt.classList.add("MobPreviewCanvas");
      const jt = new dt.c(tt, !0, {
        preserveDrawingBuffer: !0
      });
      jt.Pqt = (0, it.g)().zJ.engine.Pqt;
      const bt = new qt.c(jt);
      bt.clearColor = new Wt.d(0, 0, 0, 0), bt.ambientColor = new Wt.Color3(1, 1, 1);
      const Ct = new Kt.c("jo", Math.PI / 2, Math.PI / 2, St, Dt.sI.Zero(), bt),
        Jt = new Qt.c("light", new Dt.sI(-.1, 1, -.3), bt);
      return Jt.diffuse = new Wt.Color3(1, 1, 1), Jt.specular = new Wt.Color3(1, 1, 1), Jt.groundColor = new Wt.Color3(.5, .5, .5), mt = {
        engine: jt,
        xT: bt,
        canvas: tt,
        camera: Ct
      }, mt
    }

    function xt(tt) {
      return et[tt] ??= (0, ot.q)(tt, Gt().xT, !0).catch((jt => {
        throw delete et[tt], jt
      })), et[tt]
    }

    function ht(tt) {
      let jt = Ut.get(tt);
      return jt || (jt = vt.D[tt].loadModel(Gt().xT, !1).then((tt => (tt.TY(!1), tt)), (jt => {
        throw Ut.delete(tt), jt
      })), Ut.set(tt, jt)), jt
    }

    function Zt() {
      return 2 * St * Math.tan(Gt().camera.fov / 2)
    }

    function Pt(tt) {
      var jt, bt, dt;
      let {
        mobType: qt,
        variation: Kt,
        animation: Wt
      } = tt, Qt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, zt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const lt = null !== (jt = null === Qt || void 0 === Qt ? void 0 : Qt.size) && void 0 !== jt ? jt : 1,
        St = null !== (bt = null === Qt || void 0 === Qt ? void 0 : Qt.cosmetics) && void 0 !== bt ? bt : [],
        ct = null !== (dt = null === Qt || void 0 === Qt ? void 0 : Qt.oN) && void 0 !== dt ? dt : null;
      let st = !1,
        mt = null,
        et = null;
      const {
        engine: Ut,
        xT: Pt
      } = Gt(), ut = Pt.onBeforeRenderObservable.add((() => {
        var tt;
        null === (tt = et) || void 0 === tt || tt.render(Ut.getDeltaTime())
      })), gt = null === ct ? null : ht(ct).catch((tt => (console.error(`Mob preview: could not load ${ct}`, tt), null)));
      return Promise.all([xt(qt), gt, Bt(Gt().xT, St)]).then((tt => {
        var jt, bt, dt, Bt;
        let [Ut, xt, ht] = tt;
        if (st) return;
        const Pt = (0, it.g)().zJ.bZ,
          {
            hitBoxDimensions: ut
          } = (0, Jt.d)(qt),
          gt = Mt / Math.max(ut.height, ut.width);
        if (mt = (0, ot.e)(qt, gt * lt, !0, !0), Pt.setPosition(mt, zt, -ut.height * gt / 2 + (null !== (jt = null === Qt || void 0 === Qt ? void 0 : Qt.lift) && void 0 !== jt ? jt : 0) * Zt(), 0), Pt.setRotationEulerY(mt, Ht), Ut.meshApi instanceof Nt.b && St.length > 0) {
          for (const [tt, jt] of St) Ut.meshApi.updatePlayerCosmetic(null, mt, tt, jt, !0);
          ! function(tt, jt) {
            const bt = (0, it.g)().zJ.bZ;
            for (const {
                attachment: dt,
                nodes: qt
              }
              of tt) {
              const tt = qt.get(dt.modelNode);
              tt ? (0, Rt.j)((0, rt.e)(tt, `${tt.name}Worn`), dt, bt, jt) : console.error(`Mob preview: attachment node ${dt.modelNode} not found in ${dt.modelGlb}`)
            }
          }(ht, mt)
        } else Ut.meshApi.updateVariation(mt, qt, null !== Kt && void 0 !== Kt ? Kt : "default");
        null !== ct && null !== xt && function(tt, jt, bt, dt) {
          var qt;
          const Kt = vt.D[tt],
            Wt = (0, Tt.h)();
          (0, Tt.f)(Kt, null === (qt = (0, Yt.c)(bt).meshMetadata.heldItemPositionParams) || void 0 === qt ? void 0 : qt.itemOffset, Wt);
          const Qt = Ot.b * Wt.iJ.y,
            Jt = Wt.usesQuaternion ? Wt.quaternion : Dt.Quaternion.FromEulerVector(Wt.rotation),
            Vt = new Ct.c(`${jt.name}Hand`, Gt().xT);
          Vt.position.Tm((0, nt.e)(Wt.position, Jt, Qt, Kt.heldModelOffsetY())), Vt.rotationQuaternion = Jt, Vt.iJ.set(Wt.iJ.x, Qt, Wt.iJ.z), jt.clone(`${jt.name}Held`, Vt).TY(!0);
          const pt = (0, it.g)().zJ.bZ;
          pt.attachTransformNode(Vt, dt, pt.getNamedNode(dt, "ArmRightMesh"))
        }(ct, xt, qt, mt), Pt.set(mt, "aOpacity", 1);
        const Xt = null !== (bt = (0, Yt.c)(qt).meshMetadata.lifeformTypeForModelOverride) && void 0 !== bt ? bt : qt;
        et = new It.AnimatorState, et.thinInstMgr = Pt, et.iZ = mt, et.pqt = Pt.Nqt(mt, 0), et.modelLifeformType = Xt, et.nodeNameAliases = null !== (dt = null === (Bt = (0, Vt.e)(Xt)) || void 0 === Bt ? void 0 : Bt.nodeNameAliases) && void 0 !== dt ? dt : null, et.startAnimation(Wt, pt.e.Movement)
      })).catch((tt => {
        console.error(`Mob preview: could not load ${qt}`, tt)
      })), () => {
        st = !0, Pt.onBeforeRenderObservable.remove(ut), null !== mt && (0, it.g)().zJ.bZ.delete(mt)
      }
    }

    function ut(tt, jt) {
      return Pt({
        mobType: "NPC",
        variation: null,
        animation: tt.animation
      }, tt, jt)
    }

    function gt(tt) {
      let {
        mobType: jt,
        variation: bt,
        metaInfo: dt,
        tamed: qt
      } = tt, Kt = !1, Wt = null, Dt = 0;
      const Qt = (0, it.g)(),
        Ct = Qt.zJ.bZ,
        Jt = tt => {
          Dt += st * (tt / 1e3) % (2 * Math.PI), Ct.setRotationEulerY(Wt, Dt)
        };
      return xt(jt).then((tt => {
        if (Kt) return;
        Wt = (0, ot.e)(jt, ct, !0, !0), Ct.setPosition(Wt, 0, -ct, 0), tt.meshApi.updateVariation(Wt, jt, bt);
        const Dt = {
          wool: "Sheared" !== dt,
          saddle: "Saddled" === dt,
          antlers: "Antlers" === dt,
          collar: qt
        };
        for (const [jt, bt] of Object.entries(Dt)) Ct.hasGroup(Wt, jt) && tt.meshApi.setMeshGroupVisibility(Wt, jt, bt);
        Ct.set(Wt, "aOpacity", 1), Qt.on("renderTickBegin", Jt)
      })).catch((tt => {
        console.error(`Pet preview: could not load ${jt}`, tt)
      })), () => {
        Kt = !0, Qt.off("renderTickBegin", Jt), null !== Wt && Ct.delete(Wt)
      }
    }
    class Xt {
      constructor(tt, jt) {
        this.place = jt, this.remove = null;
        const {
          engine: bt,
          xT: dt,
          canvas: qt
        } = Gt();
        tt.appendChild(qt), bt.resize(), bt.runRenderLoop((() => {
          dt.render()
        }))
      }
      show(tt) {
        var jt;
        null === (jt = this.remove) || void 0 === jt || jt.call(this), this.remove = this.place(tt)
      }
      resize(tt, jt) {
        const {
          engine: bt,
          canvas: dt
        } = Gt();
        dt.width = tt, dt.height = jt, bt.resize()
      }
      close() {
        var tt;
        Gt().engine.stopRenderLoop(), null === (tt = this.remove) || void 0 === tt || tt.call(this), this.remove = null
      }
    }
    class Et {
      constructor(tt) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new Xt(tt, (() => () => {}))
      }
      show(tt) {
        tt.figures !== this.view.figures && this.preload(tt.figures), this.view = tt, this.place()
      }
      resize(tt, jt) {
        this.preview.resize(tt, jt), this.aspect = tt / jt, this.place()
      }
      close() {
        this.preview.close();
        for (const tt of this.placed) null === tt || void 0 === tt || tt.remove();
        this.placed = []
      }
      preload(tt) {
        const jt = () => {};
        xt("NPC").catch(jt);
        for (const {
            oN: bt,
            cosmetics: dt
          }
          of tt) null !== bt && ht(bt).catch(jt), Bt(Gt().xT, dt).catch(jt)
      }
      place() {
        const {
          figures: tt,
          shown: jt
        } = this.view, bt = tt.map(((bt, dt) => {
          var qt;
          const Kt = null !== (qt = this.placed[dt]) && void 0 !== qt ? qt : null;
          if (!jt[dt]) return null === Kt || void 0 === Kt || Kt.remove(), null;
          const Wt = (Dt = (dt + .5) / tt.length, Qt = this.aspect, (.5 - Dt) * Zt() * Qt);
          var Dt, Qt;
          return null !== Kt && Kt.figure === bt && Kt.x === Wt ? Kt : (null === Kt || void 0 === Kt || Kt.remove(), {
            figure: bt,
            x: Wt,
            remove: ut(bt, Wt)
          })
        }));
        for (const dt of this.placed.slice(tt.length)) null === dt || void 0 === dt || dt.remove();
        this.placed = bt
      }
    }

    function Ft(tt) {
      return new Xt(tt, Pt)
    }

    function yt(tt) {
      return new Et(tt)
    }

    function Lt(tt) {
      return new Xt(tt, gt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);