export const id = 177;
export const ids = [177];
export const modules = {
  45066: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      openMobLineupPreview: () => mU,
      openMobPreview: () => CU,
      openPetPreview: () => kU
    });
    var nU = eU(43370),
      FU = eU(43657),
      OU = eU(45072),
      pU = eU(43960),
      KU = eU(43966),
      TU = eU(43845),
      wU = eU(45085),
      qU = eU(45933),
      uU = eU(45941),
      AU = eU(42159),
      lU = eU(45088),
      JU = eU(45101),
      WU = eU(45117),
      aU = eU(45122),
      zU = eU(45256),
      fU = eU(45137),
      tU = eU(3454),
      HU = eU(45943),
      DU = eU(3368);
    const RU = new Map;

    function LU(UU, jU) {
      const eU = function(UU) {
        return UU.flatMap((UU => {
          var jU;
          let [eU, nU] = UU;
          const FU = void 0 === nU || null === (jU = (0, DU.l)(eU, nU)) || void 0 === jU ? void 0 : jU.attachments;
          return null !== FU && void 0 !== FU ? FU : []
        }))
      }(jU).map((jU => function(UU, jU) {
        const {
          modelGlb: eU,
          texture: nU
        } = jU, FU = (0, zU.g)(jU), OU = `${(0,fU.j)(eU,nU)}|${FU.keepTransforms}`;
        let pU = RU.get(OU);
        return pU || (pU = (0, HU.h)(UU, eU, nU, FU).then(HU.i, (UU => {
          throw RU.delete(OU), UU
        })), RU.set(OU, pU)), pU
      }(UU, jU).then((UU => ({
        attachment: jU,
        nodes: UU
      })), (UU => (console.error(`Mob preview: could not load ${jU.modelGlb}`, UU), null)))));
      return Promise.all(eU).then((UU => UU.filter((UU => null !== UU))))
    }
    var SU = eU(7348),
      cU = eU(45584),
      NU = eU(45536),
      XU = eU(45588),
      oU = eU(45516);
    eU(45951), eU(44035), eU(45953);
    const EU = Math.PI - Math.PI / 16,
      BU = 6,
      ZU = Math.PI / 4;
    let rU = null;
    const YU = {},
      IU = new Map;

    function GU() {
      if (null !== rU) return rU;
      const UU = document.createElement("canvas");
      UU.classList.add("MobPreviewCanvas");
      const jU = new nU.b(UU, !0, {
        preserveDrawingBuffer: !0
      });
      jU.Kx = (0, tU.h)().hu.engine.Kx;
      const eU = new FU.c(jU);
      eU.clearColor = new pU.e(0, 0, 0, 0), eU.ambientColor = new pU.c(1, 1, 1);
      const wU = new OU.b("jl", Math.PI / 2, Math.PI / 2, 1, KU.h.Zero(), eU),
        qU = new TU.b("light", new KU.h(-.1, 1, -.3), eU);
      return qU.diffuse = new pU.c(1, 1, 1), qU.specular = new pU.c(1, 1, 1), qU.groundColor = new pU.c(.5, .5, .5), eU.onBeforeCameraRenderObservable.add((() => {
        const UU = (0, tU.h)();
        UU.Vu && UU.hu.YM.flushWithoutCulling()
      })), rU = {
        engine: jU,
        OF: eU,
        canvas: UU,
        camera: wU
      }, rU
    }

    function hU(UU) {
      return YU[UU] ??= (0, aU.k)(UU, GU().OF, !0).catch((jU => {
        throw delete YU[UU], jU
      })), YU[UU]
    }

    function VU(UU) {
      let jU = IU.get(UU);
      return jU || (jU = XU.p[UU].loadModel(GU().OF, !1).then((UU => (UU.iL(!1), UU)), (jU => {
        throw IU.delete(UU), jU
      })), IU.set(UU, jU)), jU
    }

    function yU(UU) {
      var jU, eU, nU;
      let {
        mobType: FU,
        variation: OU,
        animation: pU
      } = UU, TU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, zU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, DU = arguments.length > 3 ? arguments[3] : void 0;
      const RU = null !== (jU = null === TU || void 0 === TU ? void 0 : TU.size) && void 0 !== jU ? jU : 1,
        BU = null !== (eU = null === TU || void 0 === TU ? void 0 : TU.cosmetics) && void 0 !== eU ? eU : [],
        ZU = null !== (nU = null === TU || void 0 === TU ? void 0 : TU.yN) && void 0 !== nU ? nU : null;
      let rU = !1,
        YU = null,
        IU = null;
      const {
        engine: yU,
        OF: iU
      } = GU(), gU = iU.onBeforeRenderObservable.add((() => {
        var UU;
        null === (UU = IU) || void 0 === UU || UU.render(yU.getDeltaTime())
      })), QU = null === ZU ? null : VU(ZU).catch((UU => (console.error(`Mob preview: could not load ${ZU}`, UU), null)));
      return Promise.all([hU(FU), QU, LU(GU().OF, BU)]).then((UU => {
        var jU, eU, nU, LU;
        let [hU, VU, yU] = UU;
        if (rU) return;
        const iU = (0, tU.h)().hu.YM,
          {
            hitBoxDimensions: gU
          } = (0, qU.b)(FU),
          QU = SU.b / Math.max(gU.height, gU.width);
        if (YU = (0, aU.d)(FU, QU * RU, !0, !0), iU.setPosition(YU, zU, -gU.height * QU / 2 + (null !== (jU = null === TU || void 0 === TU ? void 0 : TU.lift) && void 0 !== jU ? jU : 0) * SU.c, 0), iU.setRotationEulerY(YU, EU), hU.meshApi instanceof NU.e && BU.length > 0) {
          for (const [UU, jU] of BU) hU.meshApi.updatePlayerCosmetic(null, YU, UU, jU, !0);
          ! function(UU, jU) {
            const eU = (0, tU.h)().hu.YM;
            for (const {
                attachment: OU,
                nodes: pU
              }
              of UU) {
              const UU = pU.get(OU.modelNode);
              if (!UU) {
                console.error(`Mob preview: attachment node ${OU.modelNode} not found in ${OU.modelGlb}`);
                continue
              }
              let KU = null;
              try {
                KU = (0, fU.d)(UU, `${UU.name}Worn`), (0, HU.m)(KU, OU, eU, jU)
              } catch (FU) {
                var nU;
                console.error(`Mob preview: could not wear ${OU.modelNode} of ${OU.modelGlb}`, FU), null === (nU = KU) || void 0 === nU || nU.dispose()
              }
            }
          }(yU, YU)
        } else hU.meshApi.updateVariation(YU, FU, null !== OU && void 0 !== OU ? OU : "default");
        null !== ZU && null !== VU && function(UU, jU, eU, nU) {
          var FU;
          const OU = XU.p[UU],
            pU = (0, JU.m)();
          (0, JU.h)(OU, null === (FU = (0, cU.e)(eU).meshMetadata.heldItemPositionParams) || void 0 === FU ? void 0 : FU.itemOffset, pU);
          const TU = oU.b * pU.Iu.y,
            qU = pU.usesQuaternion ? pU.quaternion : KU.e.FromEulerVector(pU.rotation),
            uU = new wU.b(`${jU.name}Hand`, GU().OF);
          uU.position.Ix((0, WU.d)(pU.position, qU, TU, OU.heldModelOffsetY())), uU.rotationQuaternion = qU, uU.Iu.set(pU.Iu.x, TU, pU.Iu.z), jU.clone(`${jU.name}Held`, uU).iL(!0);
          const AU = (0, tU.h)().hu.YM;
          AU.attachTransformNode(uU, nU, AU.getNamedNode(nU, "ArmRightMesh"))
        }(ZU, VU, FU, YU), iU.set(YU, "aOpacity", 1);
        const CU = null !== (eU = (0, cU.e)(FU).meshMetadata.lifeformTypeForModelOverride) && void 0 !== eU ? eU : FU;
        IU = new lU.d, IU.thinInstMgr = iU, IU.rM = YU, IU.Cx = iU.sG(YU, 0), IU.modelLifeformType = CU, IU.nodeNameAliases = null !== (nU = null === (LU = (0, uU.d)(CU)) || void 0 === LU ? void 0 : LU.nodeNameAliases) && void 0 !== nU ? nU : null, IU.startAnimation(pU, AU.e.Movement), null === DU || void 0 === DU || DU()
      })).catch((UU => {
        console.error(`Mob preview: could not load ${FU}`, UU)
      })), () => {
        rU = !0, iU.onBeforeRenderObservable.remove(gU), null !== YU && (0, tU.h)().hu.YM.delete(YU)
      }
    }

    function iU(UU) {
      let {
        mobType: jU,
        variation: eU,
        metaInfo: nU,
        tamed: FU
      } = UU, OU = !1, pU = null, KU = 0;
      const TU = (0, tU.h)(),
        wU = TU.hu.YM,
        qU = UU => {
          KU += ZU * (UU / 1e3) % (2 * Math.PI), wU.setRotationEulerY(pU, KU)
        };
      return hU(jU).then((UU => {
        if (OU) return;
        pU = (0, aU.d)(jU, BU, !0, !0), wU.setPosition(pU, 0, -BU, 0), UU.meshApi.updateVariation(pU, jU, eU);
        const KU = {
          wool: "Sheared" !== nU,
          saddle: "Saddled" === nU,
          antlers: "Antlers" === nU,
          collar: FU
        };
        for (const [jU, eU] of Object.entries(KU)) wU.hasGroup(pU, jU) && UU.meshApi.setMeshGroupVisibility(pU, jU, eU);
        wU.set(pU, "aOpacity", 1), TU.on("renderTickBegin", qU)
      })).catch((UU => {
        console.error(`Pet preview: could not load ${jU}`, UU)
      })), () => {
        OU = !0, TU.off("renderTickBegin", qU), null !== pU && wU.delete(pU)
      }
    }
    class gU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = jU, this.remove = null;
        const {
          engine: nU,
          OF: FU,
          canvas: OU,
          camera: pU
        } = GU();
        UU.appendChild(OU), pU.fov = eU, pU.radius = SU.c / (2 * Math.tan(eU / 2)), nU.resize(), nU.runRenderLoop((() => {
          FU.render()
        }))
      }
      show(UU) {
        var jU;
        null === (jU = this.remove) || void 0 === jU || jU.call(this), this.remove = this.place(UU)
      }
      resize(UU, jU) {
        const {
          engine: eU,
          canvas: nU
        } = GU();
        nU.width = UU, nU.height = jU, eU.resize()
      }
      close() {
        var UU;
        GU().engine.stopRenderLoop(), null === (UU = this.remove) || void 0 === UU || UU.call(this), this.remove = null
      }
    }
    class QU {
      constructor(UU) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new gU(UU, (() => () => {}), .3)
      }
      show(UU) {
        UU.figures !== this.view.figures && this.preload(UU.figures), this.view = UU, this.place()
      }
      resize(UU, jU) {
        this.preview.resize(UU, jU), this.aspect = UU / jU, this.place()
      }
      close() {
        this.preview.close();
        for (const UU of this.placed) null === UU || void 0 === UU || UU.remove();
        this.placed = [], this.drawnView = null
      }
      preload(UU) {
        const jU = () => {};
        hU("NPC").catch(jU);
        for (const {
            yN: eU,
            cosmetics: nU
          }
          of UU) null !== eU && VU(eU).catch(jU), LU(GU().OF, nU).catch(jU)
      }
      place() {
        const {
          figures: UU,
          shown: jU
        } = this.view, eU = UU.map(((eU, nU) => {
          var FU;
          const OU = null !== (FU = this.placed[nU]) && void 0 !== FU ? FU : null;
          if (!jU[nU]) return null === OU || void 0 === OU || OU.remove(), null;
          const pU = (KU = (nU + .5) / UU.length, TU = this.aspect, (.5 - KU) * SU.c * TU);
          var KU, TU;
          if (null !== OU && OU.figure === eU && OU.x === pU) return OU;
          null === OU || void 0 === OU || OU.remove();
          const wU = {
            figure: eU,
            x: pU,
            placed: !1,
            remove: () => {}
          };
          return wU.remove = function(UU, jU, eU) {
            return yU({
              mobType: "NPC",
              variation: null,
              animation: UU.animation
            }, UU, jU, eU)
          }(eU, pU, (() => {
            wU.placed = !0, this.checkDrawn()
          })), wU
        }));
        for (const nU of this.placed.slice(UU.length)) null === nU || void 0 === nU || nU.remove();
        this.placed = eU, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: UU
        } = this;
        this.placed.every(((jU, eU) => !UU.shown[eU] || !0 === (null === jU || void 0 === jU ? void 0 : jU.placed))) && this.drawnView !== UU && (this.drawnView = UU, GU().OF.onAfterRenderObservable.addOnce((() => {
          var jU;
          this.view === UU && this.drawnView === UU && (null === (jU = UU.onDrawn) || void 0 === jU || jU.call(UU))
        })))
      }
    }

    function CU(UU) {
      return new gU(UU, yU)
    }

    function mU(UU) {
      return new QU(UU)
    }

    function kU(UU) {
      return new gU(UU, iU)
    }
  },
  9933: (UU, jU, eU) => {
    function nU(UU) {
      let jU = OU[UU];
      const eU = UU.split(" ");
      if (eU.splice(eU.length - 2, 2), eU.length > 0) {
        const UU = eU.join(" "),
          nU = FU[UU];
        nU && (jU = nU)
      }
      return jU
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU
    });
    const FU = {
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
      OU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);