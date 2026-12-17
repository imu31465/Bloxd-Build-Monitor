export const id = 177;
export const ids = [177];
export const modules = {
  44725: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      openMobLineupPreview: () => mO,
      openMobPreview: () => BO,
      openPetPreview: () => FO
    });
    var TO = MO(43017),
      SO = MO(43310),
      HO = MO(44728),
      IO = MO(43621),
      uO = MO(43627),
      kO = MO(43497),
      aO = MO(44733),
      QO = MO(45634),
      LO = MO(45637),
      gO = MO(41766),
      zO = MO(44742),
      EO = MO(44756),
      PO = MO(44772),
      xO = MO(44777),
      XO = MO(44944),
      pO = MO(44788),
      wO = MO(3320),
      CO = MO(45646),
      ZO = MO(3269);
    const KO = new Map;

    function UO(OO, DO) {
      const MO = function(OO) {
        return OO.flatMap((OO => {
          var DO;
          let [MO, TO] = OO;
          const SO = void 0 === TO || null === (DO = (0, ZO.e)(MO, TO)) || void 0 === DO ? void 0 : DO.attachments;
          return null !== SO && void 0 !== SO ? SO : []
        }))
      }(DO).map((DO => function(OO, DO) {
        const {
          modelGlb: MO,
          texture: TO
        } = DO, SO = (0, XO.g)(DO), HO = `${(0,pO.i)(MO,TO)}|${SO.keepTransforms}`;
        let IO = KO.get(HO);
        return IO || (IO = (0, CO.h)(OO, MO, TO, SO).then(CO.l, (OO => {
          throw KO.delete(HO), OO
        })), KO.set(HO, IO)), IO
      }(OO, DO).then((OO => ({
        attachment: DO,
        nodes: OO
      })), (OO => (console.error(`Mob preview: could not load ${DO.modelGlb}`, OO), null)))));
      return Promise.all(MO).then((OO => OO.filter((OO => null !== OO))))
    }
    var sO = MO(7180),
      AO = MO(45238),
      RO = MO(45190),
      jO = MO(45244),
      eO = MO(45171);
    MO(45655), MO(43692), MO(45663);
    const yO = Math.PI - Math.PI / 16,
      iO = 6,
      YO = Math.PI / 4;
    let WO = null;
    const fO = {},
      NO = new Map;

    function lO() {
      if (null !== WO) return WO;
      const OO = document.createElement("canvas");
      OO.classList.add("MobPreviewCanvas");
      const DO = new TO.d(OO, !0, {
        preserveDrawingBuffer: !0
      });
      DO.YF = (0, wO.f)().YL.engine.YF;
      const MO = new SO.e(DO);
      MO.clearColor = new IO.e(0, 0, 0, 0), MO.ambientColor = new IO.d(1, 1, 1);
      const aO = new HO.d("lg", Math.PI / 2, Math.PI / 2, 1, uO.k.Zero(), MO),
        QO = new kO.c("light", new uO.k(-.1, 1, -.3), MO);
      return QO.diffuse = new IO.d(1, 1, 1), QO.specular = new IO.d(1, 1, 1), QO.groundColor = new IO.d(.5, .5, .5), MO.onBeforeCameraRenderObservable.add((() => {
        const OO = (0, wO.f)();
        OO.WL && OO.YL.jF.flushWithoutCulling()
      })), WO = {
        engine: DO,
        TO: MO,
        canvas: OO,
        camera: aO
      }, WO
    }

    function dO(OO) {
      return fO[OO] ??= (0, xO.l)(OO, lO().TO, !0).catch((DO => {
        throw delete fO[OO], DO
      })), fO[OO]
    }

    function qO(OO) {
      let DO = NO.get(OO);
      return DO || (DO = jO.o[OO].loadModel(lO().TO, !1).then((OO => (OO.eZ(!1), OO)), (DO => {
        throw NO.delete(OO), DO
      })), NO.set(OO, DO)), DO
    }

    function hO(OO) {
      var DO, MO, TO;
      let {
        mobType: SO,
        variation: HO,
        animation: IO
      } = OO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, XO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ZO = arguments.length > 3 ? arguments[3] : void 0;
      const KO = null !== (DO = null === kO || void 0 === kO ? void 0 : kO.size) && void 0 !== DO ? DO : 1,
        iO = null !== (MO = null === kO || void 0 === kO ? void 0 : kO.cosmetics) && void 0 !== MO ? MO : [],
        YO = null !== (TO = null === kO || void 0 === kO ? void 0 : kO.lK) && void 0 !== TO ? TO : null;
      let WO = !1,
        fO = null,
        NO = null;
      const {
        engine: hO,
        TO: rO
      } = lO(), cO = rO.onBeforeRenderObservable.add((() => {
        var OO;
        null === (OO = NO) || void 0 === OO || OO.render(hO.getDeltaTime())
      })), JO = null === YO ? null : qO(YO).catch((OO => (console.error(`Mob preview: could not load ${YO}`, OO), null)));
      return Promise.all([dO(SO), JO, UO(lO().TO, iO)]).then((OO => {
        var DO, MO, TO, UO;
        let [dO, qO, hO] = OO;
        if (WO) return;
        const rO = (0, wO.f)().YL.jF,
          {
            hitBoxDimensions: cO
          } = (0, QO.e)(SO),
          JO = sO.e / Math.max(cO.height, cO.width);
        if (fO = (0, xO.f)(SO, JO * KO, !0, !0), rO.setPosition(fO, XO, -cO.height * JO / 2 + (null !== (DO = null === kO || void 0 === kO ? void 0 : kO.lift) && void 0 !== DO ? DO : 0) * sO.f, 0), rO.setRotationEulerY(fO, yO), dO.meshApi instanceof RO.b && iO.length > 0) {
          for (const [OO, DO] of iO) dO.meshApi.updatePlayerCosmetic(null, fO, OO, DO, !0);
          ! function(OO, DO) {
            const MO = (0, wO.f)().YL.jF;
            for (const {
                attachment: HO,
                nodes: IO
              }
              of OO) {
              const OO = IO.get(HO.modelNode);
              if (!OO) {
                console.error(`Mob preview: attachment node ${HO.modelNode} not found in ${HO.modelGlb}`);
                continue
              }
              let uO = null;
              try {
                uO = (0, pO.d)(OO, `${OO.name}Worn`), (0, CO.r)(uO, HO, MO, DO)
              } catch (SO) {
                var TO;
                console.error(`Mob preview: could not wear ${HO.modelNode} of ${HO.modelGlb}`, SO), null === (TO = uO) || void 0 === TO || TO.dispose()
              }
            }
          }(hO, fO)
        } else dO.meshApi.updateVariation(fO, SO, null !== HO && void 0 !== HO ? HO : "default");
        null !== YO && null !== qO && function(OO, DO, MO, TO) {
          var SO;
          const HO = jO.o[OO],
            IO = (0, EO.m)();
          (0, EO.h)(HO, null === (SO = (0, AO.e)(MO).meshMetadata.heldItemPositionParams) || void 0 === SO ? void 0 : SO.itemOffset, IO);
          const kO = eO.d * IO.yL.y,
            QO = IO.usesQuaternion ? IO.quaternion : uO.g.FromEulerVector(IO.rotation),
            LO = new aO.d(`${DO.name}Hand`, lO().TO);
          LO.position.lF((0, PO.c)(IO.position, QO, kO, HO.heldModelOffsetY())), LO.rotationQuaternion = QO, LO.yL.set(IO.yL.x, kO, IO.yL.z), DO.clone(`${DO.name}Held`, LO).eZ(!0);
          const gO = (0, wO.f)().YL.jF;
          gO.attachTransformNode(LO, TO, gO.getNamedNode(TO, "ArmRightMesh"))
        }(YO, qO, SO, fO), rO.set(fO, "aOpacity", 1);
        const BO = null !== (MO = (0, AO.e)(SO).meshMetadata.lifeformTypeForModelOverride) && void 0 !== MO ? MO : SO;
        NO = new zO.e, NO.thinInstMgr = rO, NO.kF = fO, NO.dF = rO.fW(fO, 0), NO.modelLifeformType = BO, NO.nodeNameAliases = null !== (TO = null === (UO = (0, LO.c)(BO)) || void 0 === UO ? void 0 : UO.nodeNameAliases) && void 0 !== TO ? TO : null, NO.startAnimation(IO, gO.d.Movement), null === ZO || void 0 === ZO || ZO()
      })).catch((OO => {
        console.error(`Mob preview: could not load ${SO}`, OO)
      })), () => {
        WO = !0, rO.onBeforeRenderObservable.remove(cO), null !== fO && (0, wO.f)().YL.jF.delete(fO)
      }
    }

    function rO(OO) {
      let {
        mobType: DO,
        variation: MO,
        metaInfo: TO,
        tamed: SO
      } = OO, HO = !1, IO = null, uO = 0;
      const kO = (0, wO.f)(),
        aO = kO.YL.jF,
        QO = OO => {
          uO += YO * (OO / 1e3) % (2 * Math.PI), aO.setRotationEulerY(IO, uO)
        };
      return dO(DO).then((OO => {
        if (HO) return;
        IO = (0, xO.f)(DO, iO, !0, !0), aO.setPosition(IO, 0, -iO, 0), OO.meshApi.updateVariation(IO, DO, MO);
        const uO = {
          wool: "Sheared" !== TO,
          saddle: "Saddled" === TO,
          antlers: "Antlers" === TO,
          collar: SO
        };
        for (const [DO, MO] of Object.entries(uO)) aO.hasGroup(IO, DO) && OO.meshApi.setMeshGroupVisibility(IO, DO, MO);
        aO.set(IO, "aOpacity", 1), kO.on("renderTickBegin", QO)
      })).catch((OO => {
        console.error(`Pet preview: could not load ${DO}`, OO)
      })), () => {
        HO = !0, kO.off("renderTickBegin", QO), null !== IO && aO.delete(IO)
      }
    }
    class cO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = DO, this.remove = null;
        const {
          engine: TO,
          TO: SO,
          canvas: HO,
          camera: IO
        } = lO();
        OO.appendChild(HO), IO.fov = MO, IO.radius = sO.f / (2 * Math.tan(MO / 2)), TO.resize(), TO.runRenderLoop((() => {
          SO.render()
        }))
      }
      show(OO) {
        var DO;
        null === (DO = this.remove) || void 0 === DO || DO.call(this), this.remove = this.place(OO)
      }
      resize(OO, DO) {
        const {
          engine: MO,
          canvas: TO
        } = lO();
        TO.width = OO, TO.height = DO, MO.resize()
      }
      close() {
        var OO;
        lO().engine.stopRenderLoop(), null === (OO = this.remove) || void 0 === OO || OO.call(this), this.remove = null
      }
    }
    class JO {
      constructor(OO) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new cO(OO, (() => () => {}), .3)
      }
      show(OO) {
        OO.figures !== this.view.figures && this.preload(OO.figures), this.view = OO, this.place()
      }
      resize(OO, DO) {
        this.preview.resize(OO, DO), this.aspect = OO / DO, this.place()
      }
      close() {
        this.preview.close();
        for (const OO of this.placed) null === OO || void 0 === OO || OO.remove();
        this.placed = [], this.drawnView = null
      }
      preload(OO) {
        const DO = () => {};
        dO("NPC").catch(DO);
        for (const {
            lK: MO,
            cosmetics: TO
          }
          of OO) null !== MO && qO(MO).catch(DO), UO(lO().TO, TO).catch(DO)
      }
      place() {
        const {
          figures: OO,
          shown: DO
        } = this.view, MO = OO.map(((MO, TO) => {
          var SO;
          const HO = null !== (SO = this.placed[TO]) && void 0 !== SO ? SO : null;
          if (!DO[TO]) return null === HO || void 0 === HO || HO.remove(), null;
          const IO = (uO = (TO + .5) / OO.length, kO = this.aspect, (.5 - uO) * sO.f * kO);
          var uO, kO;
          if (null !== HO && HO.figure === MO && HO.x === IO) return HO;
          null === HO || void 0 === HO || HO.remove();
          const aO = {
            figure: MO,
            x: IO,
            placed: !1,
            remove: () => {}
          };
          return aO.remove = function(OO, DO, MO) {
            return hO({
              mobType: "NPC",
              variation: null,
              animation: OO.animation
            }, OO, DO, MO)
          }(MO, IO, (() => {
            aO.placed = !0, this.checkDrawn()
          })), aO
        }));
        for (const TO of this.placed.slice(OO.length)) null === TO || void 0 === TO || TO.remove();
        this.placed = MO, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: OO
        } = this;
        this.placed.every(((DO, MO) => !OO.shown[MO] || !0 === (null === DO || void 0 === DO ? void 0 : DO.placed))) && this.drawnView !== OO && (this.drawnView = OO, lO().TO.onAfterRenderObservable.addOnce((() => {
          var DO;
          this.view === OO && this.drawnView === OO && (null === (DO = OO.onDrawn) || void 0 === DO || DO.call(OO))
        })))
      }
    }

    function BO(OO) {
      return new cO(OO, hO)
    }

    function mO(OO) {
      return new JO(OO)
    }

    function FO(OO) {
      return new cO(OO, rO)
    }
  },
  9569: (OO, DO, MO) => {
    function TO(OO) {
      let DO = HO[OO];
      const MO = OO.split(" ");
      if (MO.splice(MO.length - 2, 2), MO.length > 0) {
        const OO = MO.join(" "),
          TO = SO[OO];
        TO && (DO = TO)
      }
      return DO
    }
    MO.d(DO, {
      d: () => HO,
      f: () => TO
    });
    const SO = {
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
      HO = {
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