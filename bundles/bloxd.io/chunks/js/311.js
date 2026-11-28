export const id = 311;
export const ids = [311];
export const modules = {
  43051: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      openMobLineupPreview: () => rJ,
      openMobPreview: () => BJ,
      openPetPreview: () => mJ
    });
    var eJ = cJ(41786),
      sJ = cJ(42033),
      nJ = cJ(43053),
      WJ = cJ(38699),
      PJ = cJ(38576),
      xJ = cJ(42198),
      FJ = cJ(43073),
      iJ = cJ(39962),
      hJ = cJ(38668),
      SJ = cJ(38643),
      RJ = cJ(38570),
      CJ = cJ(39866),
      tJ = cJ(39862),
      gJ = cJ(39591),
      pJ = cJ(38671),
      qJ = cJ(2396),
      jJ = cJ(43081),
      IJ = cJ(3198);
    const wJ = new Map;

    function LJ(JJ, ZJ) {
      const cJ = function(JJ) {
        return JJ.flatMap((JJ => {
          var ZJ;
          let [cJ, eJ] = JJ;
          const sJ = void 0 === eJ || null === (ZJ = (0, IJ.k)(cJ, eJ)) || void 0 === ZJ ? void 0 : ZJ.attachments;
          return null !== sJ && void 0 !== sJ ? sJ : []
        }))
      }(ZJ).map((ZJ => function(JJ, ZJ) {
        let {
          modelGlb: cJ,
          texture: eJ,
          animation: sJ
        } = ZJ;
        const nJ = void 0 !== sJ,
          WJ = `${(0,pJ.f)(cJ,eJ)}|${nJ}`;
        let PJ = wJ.get(WJ);
        return PJ || (PJ = (0, jJ.e)(JJ, cJ, eJ, {
          keepTransforms: nJ,
          backFaceCulling: !1
        }).then(jJ.g, (JJ => {
          throw wJ.delete(WJ), JJ
        })), wJ.set(WJ, PJ)), PJ
      }(JJ, ZJ).then((JJ => ({
        attachment: ZJ,
        nodes: JJ
      })), (JJ => (console.error(`Mob preview: could not load ${ZJ.modelGlb}`, JJ), null)))));
      return Promise.all(cJ).then((JJ => JJ.filter((JJ => null !== JJ))))
    }
    var AJ = cJ(39639),
      bJ = cJ(39613),
      EJ = cJ(39285),
      HJ = cJ(39123);
    cJ(43084), cJ(42458), cJ(43089);
    const aJ = 22,
      vJ = 13,
      zJ = Math.PI - Math.PI / 16,
      QJ = 6,
      VJ = Math.PI / 4;
    let GJ = null;
    const kJ = {},
      dJ = new Map;

    function MJ() {
      if (null !== GJ) return GJ;
      const JJ = document.createElement("canvas");
      JJ.classList.add("MobPreviewCanvas");
      const ZJ = new eJ.d(JJ, !0, {
        preserveDrawingBuffer: !0
      });
      ZJ.YeJ = (0, qJ.e)().Dh.engine.YeJ;
      const cJ = new sJ.c(ZJ);
      cJ.clearColor = new WJ.b(0, 0, 0, 0), cJ.ambientColor = new WJ.Color3(1, 1, 1);
      const FJ = new nJ.d("Cp", Math.PI / 2, Math.PI / 2, aJ, PJ.Jt.Zero(), cJ),
        iJ = new xJ.b("light", new PJ.Jt(-.1, 1, -.3), cJ);
      return iJ.diffuse = new WJ.Color3(1, 1, 1), iJ.specular = new WJ.Color3(1, 1, 1), iJ.groundColor = new WJ.Color3(.5, .5, .5), GJ = {
        engine: ZJ,
        hg: cJ,
        canvas: JJ,
        camera: FJ
      }, GJ
    }

    function YJ(JJ) {
      return kJ[JJ] ??= (0, gJ.p)(JJ, MJ().hg, !0).catch((ZJ => {
        throw delete kJ[JJ], ZJ
      })), kJ[JJ]
    }

    function uJ(JJ) {
      let ZJ = dJ.get(JJ);
      return ZJ || (ZJ = EJ.v[JJ].loadModel(MJ().hg, !1).then((JJ => (JJ.Xw(!1), JJ)), (ZJ => {
        throw dJ.delete(JJ), ZJ
      })), dJ.set(JJ, ZJ)), ZJ
    }

    function OJ() {
      return 2 * aJ * Math.tan(MJ().camera.fov / 2)
    }

    function KJ(JJ) {
      var ZJ, cJ, eJ;
      let {
        mobType: sJ,
        variation: nJ,
        animation: WJ
      } = JJ, xJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, IJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const wJ = null !== (ZJ = null === xJ || void 0 === xJ ? void 0 : xJ.size) && void 0 !== ZJ ? ZJ : 1,
        aJ = null !== (cJ = null === xJ || void 0 === xJ ? void 0 : xJ.cosmetics) && void 0 !== cJ ? cJ : [],
        QJ = null !== (eJ = null === xJ || void 0 === xJ ? void 0 : xJ.WE) && void 0 !== eJ ? eJ : null;
      let VJ = !1,
        GJ = null,
        kJ = null;
      const {
        engine: dJ,
        hg: KJ
      } = MJ(), lJ = KJ.onBeforeRenderObservable.add((() => {
        var JJ;
        null === (JJ = kJ) || void 0 === JJ || JJ.render(dJ.getDeltaTime())
      })), NJ = null === QJ ? null : uJ(QJ).catch((JJ => (console.error(`Mob preview: could not load ${QJ}`, JJ), null)));
      return Promise.all([YJ(sJ), NJ, LJ(MJ().hg, aJ)]).then((JJ => {
        var ZJ, cJ, eJ, LJ;
        let [dJ, YJ, uJ] = JJ;
        if (VJ) return;
        const KJ = (0, qJ.e)().Dh.ZY,
          {
            hitBoxDimensions: lJ
          } = (0, iJ.b)(sJ),
          NJ = vJ / Math.max(lJ.height, lJ.width);
        if (GJ = (0, gJ.j)(sJ, NJ * wJ, !0, !0), KJ.setPosition(GJ, IJ, -lJ.height * NJ / 2 + (null !== (ZJ = null === xJ || void 0 === xJ ? void 0 : xJ.lift) && void 0 !== ZJ ? ZJ : 0) * OJ(), 0), KJ.setRotationEulerY(GJ, zJ), dJ.meshApi instanceof bJ.b && aJ.length > 0) {
          for (const [JJ, ZJ] of aJ) dJ.meshApi.updatePlayerCosmetic(null, GJ, JJ, ZJ, !0);
          ! function(JJ, ZJ) {
            const cJ = (0, qJ.e)().Dh.ZY;
            for (const {
                attachment: eJ,
                nodes: sJ
              }
              of JJ) {
              const JJ = sJ.get(eJ.modelNode);
              JJ ? (0, jJ.l)((0, pJ.d)(JJ, `${JJ.name}Worn`), eJ, cJ, ZJ) : console.error(`Mob preview: attachment node ${eJ.modelNode} not found in ${eJ.modelGlb}`)
            }
          }(uJ, GJ)
        } else dJ.meshApi.updateVariation(GJ, sJ, null !== nJ && void 0 !== nJ ? nJ : "default");
        null !== QJ && null !== YJ && function(JJ, ZJ, cJ, eJ) {
          var sJ;
          const nJ = EJ.v[JJ],
            WJ = (0, CJ.l)();
          (0, CJ.g)(nJ, null === (sJ = (0, AJ.c)(cJ).meshMetadata.heldItemPositionParams) || void 0 === sJ ? void 0 : sJ.itemOffset, WJ);
          const xJ = HJ.c * WJ.Nh.y,
            iJ = WJ.usesQuaternion ? WJ.quaternion : PJ.Quaternion.FromEulerVector(WJ.rotation),
            hJ = new FJ.c(`${ZJ.name}Hand`, MJ().hg);
          hJ.position.yV((0, tJ.b)(WJ.position, iJ, xJ, nJ.heldModelOffsetY())), hJ.rotationQuaternion = iJ, hJ.Nh.set(WJ.Nh.x, xJ, WJ.Nh.z), ZJ.clone(`${ZJ.name}Held`, hJ).Xw(!0);
          const SJ = (0, qJ.e)().Dh.ZY;
          SJ.attachTransformNode(hJ, eJ, SJ.getNamedNode(eJ, "ArmRightMesh"))
        }(QJ, YJ, sJ, GJ), KJ.set(GJ, "aOpacity", 1);
        const yJ = null !== (cJ = (0, AJ.c)(sJ).meshMetadata.lifeformTypeForModelOverride) && void 0 !== cJ ? cJ : sJ;
        kJ = new RJ.AnimatorState, kJ.thinInstMgr = KJ, kJ.FY = GJ, kJ.FeJ = KJ.weJ(GJ, 0), kJ.modelLifeformType = yJ, kJ.nodeNameAliases = null !== (eJ = null === (LJ = (0, hJ.d)(yJ)) || void 0 === LJ ? void 0 : LJ.nodeNameAliases) && void 0 !== eJ ? eJ : null, kJ.startAnimation(WJ, SJ.c.Movement)
      })).catch((JJ => {
        console.error(`Mob preview: could not load ${sJ}`, JJ)
      })), () => {
        VJ = !0, KJ.onBeforeRenderObservable.remove(lJ), null !== GJ && (0, qJ.e)().Dh.ZY.delete(GJ)
      }
    }

    function lJ(JJ, ZJ) {
      return KJ({
        mobType: "NPC",
        variation: null,
        animation: JJ.animation
      }, JJ, ZJ)
    }

    function NJ(JJ) {
      let {
        mobType: ZJ,
        variation: cJ,
        metaInfo: eJ,
        tamed: sJ
      } = JJ, nJ = !1, WJ = null, PJ = 0;
      const xJ = (0, qJ.e)(),
        FJ = xJ.Dh.ZY,
        iJ = JJ => {
          PJ += VJ * (JJ / 1e3) % (2 * Math.PI), FJ.setRotationEulerY(WJ, PJ)
        };
      return YJ(ZJ).then((JJ => {
        if (nJ) return;
        WJ = (0, gJ.j)(ZJ, QJ, !0, !0), FJ.setPosition(WJ, 0, -QJ, 0), JJ.meshApi.updateVariation(WJ, ZJ, cJ);
        const PJ = {
          wool: "Sheared" !== eJ,
          saddle: "Saddled" === eJ,
          antlers: "Antlers" === eJ,
          collar: sJ
        };
        for (const [ZJ, cJ] of Object.entries(PJ)) FJ.hasGroup(WJ, ZJ) && JJ.meshApi.setMeshGroupVisibility(WJ, ZJ, cJ);
        FJ.set(WJ, "aOpacity", 1), xJ.on("renderTickBegin", iJ)
      })).catch((JJ => {
        console.error(`Pet preview: could not load ${ZJ}`, JJ)
      })), () => {
        nJ = !0, xJ.off("renderTickBegin", iJ), null !== WJ && FJ.delete(WJ)
      }
    }
    class yJ {
      constructor(JJ, ZJ) {
        this.place = ZJ, this.remove = null;
        const {
          engine: cJ,
          hg: eJ,
          canvas: sJ
        } = MJ();
        JJ.appendChild(sJ), cJ.resize(), cJ.runRenderLoop((() => {
          eJ.render()
        }))
      }
      show(JJ) {
        var ZJ;
        null === (ZJ = this.remove) || void 0 === ZJ || ZJ.call(this), this.remove = this.place(JJ)
      }
      resize(JJ, ZJ) {
        const {
          engine: cJ,
          canvas: eJ
        } = MJ();
        eJ.width = JJ, eJ.height = ZJ, cJ.resize()
      }
      close() {
        var JJ;
        MJ().engine.stopRenderLoop(), null === (JJ = this.remove) || void 0 === JJ || JJ.call(this), this.remove = null
      }
    }
    class DJ {
      constructor(JJ) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new yJ(JJ, (() => () => {}))
      }
      show(JJ) {
        JJ.figures !== this.view.figures && this.preload(JJ.figures), this.view = JJ, this.place()
      }
      resize(JJ, ZJ) {
        this.preview.resize(JJ, ZJ), this.aspect = JJ / ZJ, this.place()
      }
      close() {
        this.preview.close();
        for (const JJ of this.placed) null === JJ || void 0 === JJ || JJ.remove();
        this.placed = []
      }
      preload(JJ) {
        const ZJ = () => {};
        YJ("NPC").catch(ZJ);
        for (const {
            WE: cJ,
            cosmetics: eJ
          }
          of JJ) null !== cJ && uJ(cJ).catch(ZJ), LJ(MJ().hg, eJ).catch(ZJ)
      }
      place() {
        const {
          figures: JJ,
          shown: ZJ
        } = this.view, cJ = JJ.map(((cJ, eJ) => {
          var sJ;
          const nJ = null !== (sJ = this.placed[eJ]) && void 0 !== sJ ? sJ : null;
          if (!ZJ[eJ]) return null === nJ || void 0 === nJ || nJ.remove(), null;
          const WJ = (PJ = (eJ + .5) / JJ.length, xJ = this.aspect, (.5 - PJ) * OJ() * xJ);
          var PJ, xJ;
          return null !== nJ && nJ.figure === cJ && nJ.x === WJ ? nJ : (null === nJ || void 0 === nJ || nJ.remove(), {
            figure: cJ,
            x: WJ,
            remove: lJ(cJ, WJ)
          })
        }));
        for (const eJ of this.placed.slice(JJ.length)) null === eJ || void 0 === eJ || eJ.remove();
        this.placed = cJ
      }
    }

    function BJ(JJ) {
      return new yJ(JJ, KJ)
    }

    function rJ(JJ) {
      return new DJ(JJ)
    }

    function mJ(JJ) {
      return new yJ(JJ, NJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);