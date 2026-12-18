export const id = 177;
export const ids = [177];
export const modules = {
  44603: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      openMobLineupPreview: () => Be,
      openMobPreview: () => re,
      openPetPreview: () => Ce
    });
    var Me = Ne(42924),
      qe = Ne(43232),
      ye = Ne(44610),
      Ye = Ne(43520),
      te = Ne(43529),
      le = Ne(43409),
      se = Ne(44614),
      Qe = Ne(45424),
      xe = Ne(45428),
      Re = Ne(41730),
      Le = Ne(44619),
      me = Ne(44629),
      he = Ne(44649),
      ue = Ne(44652),
      He = Ne(44806),
      Xe = Ne(44666),
      de = Ne(3377),
      Ve = Ne(45432),
      Fe = Ne(3302);
    const Se = new Map;

    function Ze(ee, Pe) {
      const Ne = function(ee) {
        return ee.flatMap((ee => {
          var Pe;
          let [Ne, Me] = ee;
          const qe = void 0 === Me || null === (Pe = (0, Fe.j)(Ne, Me)) || void 0 === Pe ? void 0 : Pe.attachments;
          return null !== qe && void 0 !== qe ? qe : []
        }))
      }(Pe).map((Pe => function(ee, Pe) {
        const {
          modelGlb: Ne,
          texture: Me
        } = Pe, qe = (0, He.g)(Pe), ye = `${(0,Xe.j)(Ne,Me)}|${qe.keepTransforms}`;
        let Ye = Se.get(ye);
        return Ye || (Ye = (0, Ve.h)(ee, Ne, Me, qe).then(Ve.l, (ee => {
          throw Se.delete(ye), ee
        })), Se.set(ye, Ye)), Ye
      }(ee, Pe).then((ee => ({
        attachment: Pe,
        nodes: ee
      })), (ee => (console.error(`Mob preview: could not load ${Pe.modelGlb}`, ee), null)))));
      return Promise.all(Ne).then((ee => ee.filter((ee => null !== ee))))
    }
    var je = Ne(7245),
      Ke = Ne(45084),
      ze = Ne(45036),
      We = Ne(45087),
      ke = Ne(45021);
    Ne(45435), Ne(43577), Ne(45439);
    const De = Math.PI - Math.PI / 16,
      Je = 6,
      ve = Math.PI / 4;
    let pe = null;
    const Ae = {},
      ne = new Map;

    function Ue() {
      if (null !== pe) return pe;
      const ee = document.createElement("canvas");
      ee.classList.add("MobPreviewCanvas");
      const Pe = new Me.c(ee, !0, {
        preserveDrawingBuffer: !0
      });
      Pe.mC = (0, de.g)().yR.engine.mC;
      const Ne = new qe.c(Pe);
      Ne.clearColor = new Ye.g(0, 0, 0, 0), Ne.ambientColor = new Ye.d(1, 1, 1);
      const se = new ye.d("uL", Math.PI / 2, Math.PI / 2, 1, te.k.Zero(), Ne),
        Qe = new le.c("light", new te.k(-.1, 1, -.3), Ne);
      return Qe.diffuse = new Ye.d(1, 1, 1), Qe.specular = new Ye.d(1, 1, 1), Qe.groundColor = new Ye.d(.5, .5, .5), Ne.onBeforeCameraRenderObservable.add((() => {
        const ee = (0, de.g)();
        ee.YR && ee.yR.YC.flushWithoutCulling()
      })), pe = {
        engine: Pe,
        AN: Ne,
        canvas: ee,
        camera: se
      }, pe
    }

    function we(ee) {
      return Ae[ee] ??= (0, ue.p)(ee, Ue().AN, !0).catch((Pe => {
        throw delete Ae[ee], Pe
      })), Ae[ee]
    }

    function Ee(ee) {
      let Pe = ne.get(ee);
      return Pe || (Pe = We.u[ee].loadModel(Ue().AN, !1).then((ee => (ee.bZ(!1), ee)), (Pe => {
        throw ne.delete(ee), Pe
      })), ne.set(ee, Pe)), Pe
    }

    function Te(ee) {
      var Pe, Ne, Me;
      let {
        mobType: qe,
        variation: ye,
        animation: Ye
      } = ee, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, He = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Fe = arguments.length > 3 ? arguments[3] : void 0;
      const Se = null !== (Pe = null === le || void 0 === le ? void 0 : le.size) && void 0 !== Pe ? Pe : 1,
        Je = null !== (Ne = null === le || void 0 === le ? void 0 : le.cosmetics) && void 0 !== Ne ? Ne : [],
        ve = null !== (Me = null === le || void 0 === le ? void 0 : le.aK) && void 0 !== Me ? Me : null;
      let pe = !1,
        Ae = null,
        ne = null;
      const {
        engine: Te,
        AN: oe
      } = Ue(), ge = oe.onBeforeRenderObservable.add((() => {
        var ee;
        null === (ee = ne) || void 0 === ee || ee.render(Te.getDeltaTime())
      })), Ge = null === ve ? null : Ee(ve).catch((ee => (console.error(`Mob preview: could not load ${ve}`, ee), null)));
      return Promise.all([we(qe), Ge, Ze(Ue().AN, Je)]).then((ee => {
        var Pe, Ne, Me, Ze;
        let [we, Ee, Te] = ee;
        if (pe) return;
        const oe = (0, de.g)().yR.YC,
          {
            hitBoxDimensions: ge
          } = (0, Qe.d)(qe),
          Ge = je.d / Math.max(ge.height, ge.width);
        if (Ae = (0, ue.g)(qe, Ge * Se, !0, !0), oe.setPosition(Ae, He, -ge.height * Ge / 2 + (null !== (Pe = null === le || void 0 === le ? void 0 : le.lift) && void 0 !== Pe ? Pe : 0) * je.f, 0), oe.setRotationEulerY(Ae, De), we.meshApi instanceof ze.e && Je.length > 0) {
          for (const [ee, Pe] of Je) we.meshApi.updatePlayerCosmetic(null, Ae, ee, Pe, !0);
          ! function(ee, Pe) {
            const Ne = (0, de.g)().yR.YC;
            for (const {
                attachment: ye,
                nodes: Ye
              }
              of ee) {
              const ee = Ye.get(ye.modelNode);
              if (!ee) {
                console.error(`Mob preview: attachment node ${ye.modelNode} not found in ${ye.modelGlb}`);
                continue
              }
              let te = null;
              try {
                te = (0, Xe.d)(ee, `${ee.name}Worn`), (0, Ve.r)(te, ye, Ne, Pe)
              } catch (qe) {
                var Me;
                console.error(`Mob preview: could not wear ${ye.modelNode} of ${ye.modelGlb}`, qe), null === (Me = te) || void 0 === Me || Me.dispose()
              }
            }
          }(Te, Ae)
        } else we.meshApi.updateVariation(Ae, qe, null !== ye && void 0 !== ye ? ye : "default");
        null !== ve && null !== Ee && function(ee, Pe, Ne, Me) {
          var qe;
          const ye = We.u[ee],
            Ye = (0, me.i)();
          (0, me.g)(ye, null === (qe = (0, Ke.c)(Ne).meshMetadata.heldItemPositionParams) || void 0 === qe ? void 0 : qe.itemOffset, Ye);
          const le = ke.c * Ye.MR.y,
            Qe = Ye.usesQuaternion ? Ye.quaternion : te.g.FromEulerVector(Ye.rotation),
            xe = new se.b(`${Pe.name}Hand`, Ue().AN);
          xe.position.hC((0, he.b)(Ye.position, Qe, le, ye.heldModelOffsetY())), xe.rotationQuaternion = Qe, xe.MR.set(Ye.MR.x, le, Ye.MR.z), Pe.clone(`${Pe.name}Held`, xe).bZ(!0);
          const Re = (0, de.g)().yR.YC;
          Re.attachTransformNode(xe, Me, Re.getNamedNode(Me, "ArmRightMesh"))
        }(ve, Ee, qe, Ae), oe.set(Ae, "aOpacity", 1);
        const re = null !== (Ne = (0, Ke.c)(qe).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Ne ? Ne : qe;
        ne = new Le.b, ne.thinInstMgr = oe, ne.eC = Ae, ne.uC = oe.WU(Ae, 0), ne.modelLifeformType = re, ne.nodeNameAliases = null !== (Me = null === (Ze = (0, xe.e)(re)) || void 0 === Ze ? void 0 : Ze.nodeNameAliases) && void 0 !== Me ? Me : null, ne.startAnimation(Ye, Re.e.Movement), null === Fe || void 0 === Fe || Fe()
      })).catch((ee => {
        console.error(`Mob preview: could not load ${qe}`, ee)
      })), () => {
        pe = !0, oe.onBeforeRenderObservable.remove(ge), null !== Ae && (0, de.g)().yR.YC.delete(Ae)
      }
    }

    function oe(ee) {
      let {
        mobType: Pe,
        variation: Ne,
        metaInfo: Me,
        tamed: qe
      } = ee, ye = !1, Ye = null, te = 0;
      const le = (0, de.g)(),
        se = le.yR.YC,
        Qe = ee => {
          te += ve * (ee / 1e3) % (2 * Math.PI), se.setRotationEulerY(Ye, te)
        };
      return we(Pe).then((ee => {
        if (ye) return;
        Ye = (0, ue.g)(Pe, Je, !0, !0), se.setPosition(Ye, 0, -Je, 0), ee.meshApi.updateVariation(Ye, Pe, Ne);
        const te = {
          wool: "Sheared" !== Me,
          saddle: "Saddled" === Me,
          antlers: "Antlers" === Me,
          collar: qe
        };
        for (const [Pe, Ne] of Object.entries(te)) se.hasGroup(Ye, Pe) && ee.meshApi.setMeshGroupVisibility(Ye, Pe, Ne);
        se.set(Ye, "aOpacity", 1), le.on("renderTickBegin", Qe)
      })).catch((ee => {
        console.error(`Pet preview: could not load ${Pe}`, ee)
      })), () => {
        ye = !0, le.off("renderTickBegin", Qe), null !== Ye && se.delete(Ye)
      }
    }
    class ge {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = Pe, this.remove = null;
        const {
          engine: Me,
          AN: qe,
          canvas: ye,
          camera: Ye
        } = Ue();
        ee.appendChild(ye), Ye.fov = Ne, Ye.radius = je.f / (2 * Math.tan(Ne / 2)), Me.resize(), Me.runRenderLoop((() => {
          qe.render()
        }))
      }
      show(ee) {
        var Pe;
        null === (Pe = this.remove) || void 0 === Pe || Pe.call(this), this.remove = this.place(ee)
      }
      resize(ee, Pe) {
        const {
          engine: Ne,
          canvas: Me
        } = Ue();
        Me.width = ee, Me.height = Pe, Ne.resize()
      }
      close() {
        var ee;
        Ue().engine.stopRenderLoop(), null === (ee = this.remove) || void 0 === ee || ee.call(this), this.remove = null
      }
    }
    class Ge {
      constructor(ee) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new ge(ee, (() => () => {}), .3)
      }
      show(ee) {
        ee.figures !== this.view.figures && this.preload(ee.figures), this.view = ee, this.place()
      }
      resize(ee, Pe) {
        this.preview.resize(ee, Pe), this.aspect = ee / Pe, this.place()
      }
      close() {
        this.preview.close();
        for (const ee of this.placed) null === ee || void 0 === ee || ee.remove();
        this.placed = [], this.drawnView = null
      }
      preload(ee) {
        const Pe = () => {};
        we("NPC").catch(Pe);
        for (const {
            aK: Ne,
            cosmetics: Me
          }
          of ee) null !== Ne && Ee(Ne).catch(Pe), Ze(Ue().AN, Me).catch(Pe)
      }
      place() {
        const {
          figures: ee,
          shown: Pe
        } = this.view, Ne = ee.map(((Ne, Me) => {
          var qe;
          const ye = null !== (qe = this.placed[Me]) && void 0 !== qe ? qe : null;
          if (!Pe[Me]) return null === ye || void 0 === ye || ye.remove(), null;
          const Ye = (te = (Me + .5) / ee.length, le = this.aspect, (.5 - te) * je.f * le);
          var te, le;
          if (null !== ye && ye.figure === Ne && ye.x === Ye) return ye;
          null === ye || void 0 === ye || ye.remove();
          const se = {
            figure: Ne,
            x: Ye,
            placed: !1,
            remove: () => {}
          };
          return se.remove = function(ee, Pe, Ne) {
            return Te({
              mobType: "NPC",
              variation: null,
              animation: ee.animation
            }, ee, Pe, Ne)
          }(Ne, Ye, (() => {
            se.placed = !0, this.checkDrawn()
          })), se
        }));
        for (const Me of this.placed.slice(ee.length)) null === Me || void 0 === Me || Me.remove();
        this.placed = Ne, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ee
        } = this;
        this.placed.every(((Pe, Ne) => !ee.shown[Ne] || !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.placed))) && this.drawnView !== ee && (this.drawnView = ee, Ue().AN.onAfterRenderObservable.addOnce((() => {
          var Pe;
          this.view === ee && this.drawnView === ee && (null === (Pe = ee.onDrawn) || void 0 === Pe || Pe.call(ee))
        })))
      }
    }

    function re(ee) {
      return new ge(ee, Te)
    }

    function Be(ee) {
      return new Ge(ee)
    }

    function Ce(ee) {
      return new ge(ee, oe)
    }
  },
  9722: (ee, Pe, Ne) => {
    function Me(ee) {
      let Pe = ye[ee];
      const Ne = ee.split(" ");
      if (Ne.splice(Ne.length - 2, 2), Ne.length > 0) {
        const ee = Ne.join(" "),
          Me = qe[ee];
        Me && (Pe = Me)
      }
      return Pe
    }
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me
    });
    const qe = {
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
      ye = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);