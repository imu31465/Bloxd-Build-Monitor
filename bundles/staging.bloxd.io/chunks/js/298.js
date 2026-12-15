export const id = 298;
export const ids = [298];
export const modules = {
  43487: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      openMobLineupPreview: () => aO,
      openMobPreview: () => XO,
      openPetPreview: () => CO
    });
    var kO = EO(42043),
      LO = EO(42346),
      zO = EO(43492),
      nO = EO(42645),
      dO = EO(42652),
      BO = EO(42522),
      HO = EO(43507),
      QO = EO(44369),
      hO = EO(44373),
      VO = EO(41094),
      tO = EO(43514),
      gO = EO(43527),
      wO = EO(43544),
      bO = EO(43551),
      DO = EO(43686),
      UO = EO(43564),
      RO = EO(3154),
      KO = EO(44376),
      cO = EO(3080);
    const FO = new Map;

    function fO(OO, yO) {
      const EO = function(OO) {
        return OO.flatMap((OO => {
          var yO;
          let [EO, kO] = OO;
          const LO = void 0 === kO || null === (yO = (0, cO.j)(EO, kO)) || void 0 === yO ? void 0 : yO.attachments;
          return null !== LO && void 0 !== LO ? LO : []
        }))
      }(yO).map((yO => function(OO, yO) {
        const {
          modelGlb: EO,
          texture: kO
        } = yO, LO = (0, DO.i)(yO), zO = `${(0,UO.e)(EO,kO)}|${LO.keepTransforms}`;
        let nO = FO.get(zO);
        return nO || (nO = (0, KO.f)(OO, EO, kO, LO).then(KO.h, (OO => {
          throw FO.delete(zO), OO
        })), FO.set(zO, nO)), nO
      }(OO, yO).then((OO => ({
        attachment: yO,
        nodes: OO
      })), (OO => (console.error(`Mob preview: could not load ${yO.modelGlb}`, OO), null)))));
      return Promise.all(EO).then((OO => OO.filter((OO => null !== OO))))
    }
    var GO = EO(6687),
      ZO = EO(44001),
      vO = EO(43948),
      JO = EO(44006),
      pO = EO(43929);
    EO(44382), EO(42706), EO(44389);
    const mO = Math.PI - Math.PI / 16,
      jO = 6,
      sO = Math.PI / 4;
    let oO = null;
    const iO = {},
      lO = new Map;

    function TO() {
      if (null !== oO) return oO;
      const OO = document.createElement("canvas");
      OO.classList.add("MobPreviewCanvas");
      const yO = new kO.e(OO, !0, {
        preserveDrawingBuffer: !0
      });
      yO.kS = (0, RO.h)().uh.engine.kS;
      const EO = new LO.d(yO);
      EO.clearColor = new nO.f(0, 0, 0, 0), EO.ambientColor = new nO.c(1, 1, 1);
      const HO = new zO.b("XV", Math.PI / 2, Math.PI / 2, 1, dO.m.Zero(), EO),
        QO = new BO.c("light", new dO.m(-.1, 1, -.3), EO);
      return QO.diffuse = new nO.c(1, 1, 1), QO.specular = new nO.c(1, 1, 1), QO.groundColor = new nO.c(.5, .5, .5), EO.onBeforeCameraRenderObservable.add((() => {
        const OO = (0, RO.h)();
        OO.qh && OO.uh.eW.flushWithoutCulling()
      })), oO = {
        engine: yO,
        TO: EO,
        canvas: OO,
        camera: HO
      }, oO
    }

    function uO(OO) {
      return iO[OO] ??= (0, bO.q)(OO, TO().TO, !0).catch((yO => {
        throw delete iO[OO], yO
      })), iO[OO]
    }

    function qO(OO) {
      let yO = lO.get(OO);
      return yO || (yO = JO.q[OO].loadModel(TO().TO, !1).then((OO => (OO.JF(!1), OO)), (yO => {
        throw lO.delete(OO), yO
      })), lO.set(OO, yO)), yO
    }

    function xO(OO) {
      var yO, EO, kO;
      let {
        mobType: LO,
        variation: zO,
        animation: nO
      } = OO, BO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, DO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, cO = arguments.length > 3 ? arguments[3] : void 0;
      const FO = null !== (yO = null === BO || void 0 === BO ? void 0 : BO.size) && void 0 !== yO ? yO : 1,
        jO = null !== (EO = null === BO || void 0 === BO ? void 0 : BO.cosmetics) && void 0 !== EO ? EO : [],
        sO = null !== (kO = null === BO || void 0 === BO ? void 0 : BO.JG) && void 0 !== kO ? kO : null;
      let oO = !1,
        iO = null,
        lO = null;
      const {
        engine: xO,
        TO: NO
      } = TO(), IO = NO.onBeforeRenderObservable.add((() => {
        var OO;
        null === (OO = lO) || void 0 === OO || OO.render(xO.getDeltaTime())
      })), YO = null === sO ? null : qO(sO).catch((OO => (console.error(`Mob preview: could not load ${sO}`, OO), null)));
      return Promise.all([uO(LO), YO, fO(TO().TO, jO)]).then((OO => {
        var yO, EO, kO, fO;
        let [uO, qO, xO] = OO;
        if (oO) return;
        const NO = (0, RO.h)().uh.eW,
          {
            hitBoxDimensions: IO
          } = (0, QO.b)(LO),
          YO = GO.d / Math.max(IO.height, IO.width);
        if (iO = (0, bO.i)(LO, YO * FO, !0, !0), NO.setPosition(iO, DO, -IO.height * YO / 2 + (null !== (yO = null === BO || void 0 === BO ? void 0 : BO.lift) && void 0 !== yO ? yO : 0) * GO.f, 0), NO.setRotationEulerY(iO, mO), uO.meshApi instanceof vO.b && jO.length > 0) {
          for (const [OO, yO] of jO) uO.meshApi.updatePlayerCosmetic(null, iO, OO, yO, !0);
          ! function(OO, yO) {
            const EO = (0, RO.h)().uh.eW;
            for (const {
                attachment: zO,
                nodes: nO
              }
              of OO) {
              const OO = nO.get(zO.modelNode);
              if (!OO) {
                console.error(`Mob preview: attachment node ${zO.modelNode} not found in ${zO.modelGlb}`);
                continue
              }
              let dO = null;
              try {
                dO = (0, UO.b)(OO, `${OO.name}Worn`), (0, KO.m)(dO, zO, EO, yO)
              } catch (LO) {
                var kO;
                console.error(`Mob preview: could not wear ${zO.modelNode} of ${zO.modelGlb}`, LO), null === (kO = dO) || void 0 === kO || kO.dispose()
              }
            }
          }(xO, iO)
        } else uO.meshApi.updateVariation(iO, LO, null !== zO && void 0 !== zO ? zO : "default");
        null !== sO && null !== qO && function(OO, yO, EO, kO) {
          var LO;
          const zO = JO.q[OO],
            nO = (0, gO.l)();
          (0, gO.g)(zO, null === (LO = (0, ZO.b)(EO).meshMetadata.heldItemPositionParams) || void 0 === LO ? void 0 : LO.itemOffset, nO);
          const BO = pO.c * nO.ih.y,
            QO = nO.usesQuaternion ? nO.quaternion : dO.f.FromEulerVector(nO.rotation),
            hO = new HO.d(`${yO.name}Hand`, TO().TO);
          hO.position.bS((0, wO.d)(nO.position, QO, BO, zO.heldModelOffsetY())), hO.rotationQuaternion = QO, hO.ih.set(nO.ih.x, BO, nO.ih.z), yO.clone(`${yO.name}Held`, hO).JF(!0);
          const VO = (0, RO.h)().uh.eW;
          VO.attachTransformNode(hO, kO, VO.getNamedNode(kO, "ArmRightMesh"))
        }(sO, qO, LO, iO), NO.set(iO, "aOpacity", 1);
        const XO = null !== (EO = (0, ZO.b)(LO).meshMetadata.lifeformTypeForModelOverride) && void 0 !== EO ? EO : LO;
        lO = new tO.c, lO.thinInstMgr = NO, lO.jW = iO, lO.gM = NO.mN(iO, 0), lO.modelLifeformType = XO, lO.nodeNameAliases = null !== (kO = null === (fO = (0, hO.e)(XO)) || void 0 === fO ? void 0 : fO.nodeNameAliases) && void 0 !== kO ? kO : null, lO.startAnimation(nO, VO.g.Movement), null === cO || void 0 === cO || cO()
      })).catch((OO => {
        console.error(`Mob preview: could not load ${LO}`, OO)
      })), () => {
        oO = !0, NO.onBeforeRenderObservable.remove(IO), null !== iO && (0, RO.h)().uh.eW.delete(iO)
      }
    }

    function NO(OO) {
      let {
        mobType: yO,
        variation: EO,
        metaInfo: kO,
        tamed: LO
      } = OO, zO = !1, nO = null, dO = 0;
      const BO = (0, RO.h)(),
        HO = BO.uh.eW,
        QO = OO => {
          dO += sO * (OO / 1e3) % (2 * Math.PI), HO.setRotationEulerY(nO, dO)
        };
      return uO(yO).then((OO => {
        if (zO) return;
        nO = (0, bO.i)(yO, jO, !0, !0), HO.setPosition(nO, 0, -jO, 0), OO.meshApi.updateVariation(nO, yO, EO);
        const dO = {
          wool: "Sheared" !== kO,
          saddle: "Saddled" === kO,
          antlers: "Antlers" === kO,
          collar: LO
        };
        for (const [yO, EO] of Object.entries(dO)) HO.hasGroup(nO, yO) && OO.meshApi.setMeshGroupVisibility(nO, yO, EO);
        HO.set(nO, "aOpacity", 1), BO.on("renderTickBegin", QO)
      })).catch((OO => {
        console.error(`Pet preview: could not load ${yO}`, OO)
      })), () => {
        zO = !0, BO.off("renderTickBegin", QO), null !== nO && HO.delete(nO)
      }
    }
    class IO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = yO, this.remove = null;
        const {
          engine: kO,
          TO: LO,
          canvas: zO,
          camera: nO
        } = TO();
        OO.appendChild(zO), nO.fov = EO, nO.radius = GO.f / (2 * Math.tan(EO / 2)), kO.resize(), kO.runRenderLoop((() => {
          LO.render()
        }))
      }
      show(OO) {
        var yO;
        null === (yO = this.remove) || void 0 === yO || yO.call(this), this.remove = this.place(OO)
      }
      resize(OO, yO) {
        const {
          engine: EO,
          canvas: kO
        } = TO();
        kO.width = OO, kO.height = yO, EO.resize()
      }
      close() {
        var OO;
        TO().engine.stopRenderLoop(), null === (OO = this.remove) || void 0 === OO || OO.call(this), this.remove = null
      }
    }
    class YO {
      constructor(OO) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new IO(OO, (() => () => {}), .3)
      }
      show(OO) {
        OO.figures !== this.view.figures && this.preload(OO.figures), this.view = OO, this.place()
      }
      resize(OO, yO) {
        this.preview.resize(OO, yO), this.aspect = OO / yO, this.place()
      }
      close() {
        this.preview.close();
        for (const OO of this.placed) null === OO || void 0 === OO || OO.remove();
        this.placed = [], this.drawnView = null
      }
      preload(OO) {
        const yO = () => {};
        uO("NPC").catch(yO);
        for (const {
            JG: EO,
            cosmetics: kO
          }
          of OO) null !== EO && qO(EO).catch(yO), fO(TO().TO, kO).catch(yO)
      }
      place() {
        const {
          figures: OO,
          shown: yO
        } = this.view, EO = OO.map(((EO, kO) => {
          var LO;
          const zO = null !== (LO = this.placed[kO]) && void 0 !== LO ? LO : null;
          if (!yO[kO]) return null === zO || void 0 === zO || zO.remove(), null;
          const nO = (dO = (kO + .5) / OO.length, BO = this.aspect, (.5 - dO) * GO.f * BO);
          var dO, BO;
          if (null !== zO && zO.figure === EO && zO.x === nO) return zO;
          null === zO || void 0 === zO || zO.remove();
          const HO = {
            figure: EO,
            x: nO,
            placed: !1,
            remove: () => {}
          };
          return HO.remove = function(OO, yO, EO) {
            return xO({
              mobType: "NPC",
              variation: null,
              animation: OO.animation
            }, OO, yO, EO)
          }(EO, nO, (() => {
            HO.placed = !0, this.checkDrawn()
          })), HO
        }));
        for (const kO of this.placed.slice(OO.length)) null === kO || void 0 === kO || kO.remove();
        this.placed = EO, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: OO
        } = this;
        this.placed.every(((yO, EO) => !OO.shown[EO] || !0 === (null === yO || void 0 === yO ? void 0 : yO.placed))) && this.drawnView !== OO && (this.drawnView = OO, TO().TO.onAfterRenderObservable.addOnce((() => {
          var yO;
          this.view === OO && this.drawnView === OO && (null === (yO = OO.onDrawn) || void 0 === yO || yO.call(OO))
        })))
      }
    }

    function XO(OO) {
      return new IO(OO, xO)
    }

    function aO(OO) {
      return new YO(OO)
    }

    function CO(OO) {
      return new IO(OO, NO)
    }
  },
  40645: (OO, yO, EO) => {
    function kO(OO) {
      let yO = zO[OO];
      const EO = OO.split(" ");
      if (EO.splice(EO.length - 2, 2), EO.length > 0) {
        const OO = EO.join(" "),
          kO = LO[OO];
        kO && (yO = kO)
      }
      return yO
    }
    EO.d(yO, {
      d: () => zO,
      h: () => kO
    });
    const LO = {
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
      zO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);