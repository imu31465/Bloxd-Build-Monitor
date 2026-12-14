export const id = 298;
export const ids = [298];
export const modules = {
  43803: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      openMobLineupPreview: () => nY,
      openMobPreview: () => sY,
      openPetPreview: () => MY
    });
    var lY = bY(42412),
      HY = bY(42690),
      vY = bY(43811),
      qY = bY(42991),
      BY = bY(42996),
      VY = bY(42880),
      yY = bY(43822),
      pY = bY(44706),
      ZY = bY(44712),
      fY = bY(41402),
      CY = bY(43829),
      oY = bY(43843),
      FY = bY(43863),
      xY = bY(43867),
      KY = bY(43988),
      eY = bY(43876),
      DY = bY(3213),
      GY = bY(44717),
      AY = bY(3148);
    const LY = new Map;

    function mY(YY, QY) {
      const bY = function(YY) {
        return YY.flatMap((YY => {
          var QY;
          let [bY, lY] = YY;
          const HY = void 0 === lY || null === (QY = (0, AY.k)(bY, lY)) || void 0 === QY ? void 0 : QY.attachments;
          return null !== HY && void 0 !== HY ? HY : []
        }))
      }(QY).map((QY => function(YY, QY) {
        const {
          modelGlb: bY,
          texture: lY
        } = QY, HY = (0, KY.g)(QY), vY = `${(0,eY.j)(bY,lY)}|${HY.keepTransforms}`;
        let qY = LY.get(vY);
        return qY || (qY = (0, GY.e)(YY, bY, lY, HY).then(GY.f, (YY => {
          throw LY.delete(vY), YY
        })), LY.set(vY, qY)), qY
      }(YY, QY).then((YY => ({
        attachment: QY,
        nodes: YY
      })), (YY => (console.error(`Mob preview: could not load ${QY.modelGlb}`, YY), null)))));
      return Promise.all(bY).then((YY => YY.filter((YY => null !== YY))))
    }
    var PY = bY(6883),
      rY = bY(44319),
      jY = bY(44253),
      cY = bY(44321),
      hY = bY(44239);
    bY(44719), bY(43059), bY(44726);
    const wY = Math.PI - Math.PI / 16,
      dY = 6,
      gY = Math.PI / 4;
    let zY = null;
    const iY = {},
      uY = new Map;

    function OY() {
      if (null !== zY) return zY;
      const YY = document.createElement("canvas");
      YY.classList.add("MobPreviewCanvas");
      const QY = new lY.c(YY, !0, {
        preserveDrawingBuffer: !0
      });
      QY.B3 = (0, DY.d)().DZ.engine.B3;
      const bY = new HY.e(QY);
      bY.clearColor = new qY.g(0, 0, 0, 0), bY.ambientColor = new qY.d(1, 1, 1);
      const yY = new vY.d("Wf", Math.PI / 2, Math.PI / 2, 1, BY.l.Zero(), bY),
        pY = new VY.c("light", new BY.l(-.1, 1, -.3), bY);
      return pY.diffuse = new qY.d(1, 1, 1), pY.specular = new qY.d(1, 1, 1), pY.groundColor = new qY.d(.5, .5, .5), bY.onBeforeCameraRenderObservable.add((() => {
        const YY = (0, DY.d)();
        YY.GZ && YY.DZ.O4.flushWithoutCulling()
      })), zY = {
        engine: QY,
        KB: bY,
        canvas: YY,
        camera: yY
      }, zY
    }

    function WY(YY) {
      return iY[YY] ??= (0, xY.q)(YY, OY().KB, !0).catch((QY => {
        throw delete iY[YY], QY
      })), iY[YY]
    }

    function tY(YY) {
      let QY = uY.get(YY);
      return QY || (QY = cY.s[YY].loadModel(OY().KB, !1).then((YY => (YY.sG(!1), YY)), (QY => {
        throw uY.delete(YY), QY
      })), uY.set(YY, QY)), QY
    }

    function EY(YY) {
      var QY, bY, lY;
      let {
        mobType: HY,
        variation: vY,
        animation: qY
      } = YY, VY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, KY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, AY = arguments.length > 3 ? arguments[3] : void 0;
      const LY = null !== (QY = null === VY || void 0 === VY ? void 0 : VY.size) && void 0 !== QY ? QY : 1,
        dY = null !== (bY = null === VY || void 0 === VY ? void 0 : VY.cosmetics) && void 0 !== bY ? bY : [],
        gY = null !== (lY = null === VY || void 0 === VY ? void 0 : VY.Um) && void 0 !== lY ? lY : null;
      let zY = !1,
        iY = null,
        uY = null;
      const {
        engine: EY,
        KB: UY
      } = OY(), NY = UY.onBeforeRenderObservable.add((() => {
        var YY;
        null === (YY = uY) || void 0 === YY || YY.render(EY.getDeltaTime())
      })), IY = null === gY ? null : tY(gY).catch((YY => (console.error(`Mob preview: could not load ${gY}`, YY), null)));
      return Promise.all([WY(HY), IY, mY(OY().KB, dY)]).then((YY => {
        var QY, bY, lY, mY;
        let [WY, tY, EY] = YY;
        if (zY) return;
        const UY = (0, DY.d)().DZ.O4,
          {
            hitBoxDimensions: NY
          } = (0, pY.c)(HY),
          IY = PY.e / Math.max(NY.height, NY.width);
        if (iY = (0, xY.g)(HY, IY * LY, !0, !0), UY.setPosition(iY, KY, -NY.height * IY / 2 + (null !== (QY = null === VY || void 0 === VY ? void 0 : VY.lift) && void 0 !== QY ? QY : 0) * PY.g, 0), UY.setRotationEulerY(iY, wY), WY.meshApi instanceof jY.c && dY.length > 0) {
          for (const [YY, QY] of dY) WY.meshApi.updatePlayerCosmetic(null, iY, YY, QY, !0);
          ! function(YY, QY) {
            const bY = (0, DY.d)().DZ.O4;
            for (const {
                attachment: vY,
                nodes: qY
              }
              of YY) {
              const YY = qY.get(vY.modelNode);
              if (!YY) {
                console.error(`Mob preview: attachment node ${vY.modelNode} not found in ${vY.modelGlb}`);
                continue
              }
              let BY = null;
              try {
                BY = (0, eY.e)(YY, `${YY.name}Worn`), (0, GY.n)(BY, vY, bY, QY)
              } catch (HY) {
                var lY;
                console.error(`Mob preview: could not wear ${vY.modelNode} of ${vY.modelGlb}`, HY), null === (lY = BY) || void 0 === lY || lY.dispose()
              }
            }
          }(EY, iY)
        } else WY.meshApi.updateVariation(iY, HY, null !== vY && void 0 !== vY ? vY : "default");
        null !== gY && null !== tY && function(YY, QY, bY, lY) {
          var HY;
          const vY = cY.s[YY],
            qY = (0, oY.j)();
          (0, oY.e)(vY, null === (HY = (0, rY.d)(bY).meshMetadata.heldItemPositionParams) || void 0 === HY ? void 0 : HY.itemOffset, qY);
          const VY = hY.c * qY.KZ.y,
            pY = qY.usesQuaternion ? qY.quaternion : BY.i.FromEulerVector(qY.rotation),
            ZY = new yY.d(`${QY.name}Hand`, OY().KB);
          ZY.position.K3((0, FY.c)(qY.position, pY, VY, vY.heldModelOffsetY())), ZY.rotationQuaternion = pY, ZY.KZ.set(qY.KZ.x, VY, qY.KZ.z), QY.clone(`${QY.name}Held`, ZY).sG(!0);
          const fY = (0, DY.d)().DZ.O4;
          fY.attachTransformNode(ZY, lY, fY.getNamedNode(lY, "ArmRightMesh"))
        }(gY, tY, HY, iY), UY.set(iY, "aOpacity", 1);
        const sY = null !== (bY = (0, rY.d)(HY).meshMetadata.lifeformTypeForModelOverride) && void 0 !== bY ? bY : HY;
        uY = new CY.e, uY.thinInstMgr = UY, uY.K4 = iY, uY.J3 = UY.eT(iY, 0), uY.modelLifeformType = sY, uY.nodeNameAliases = null !== (lY = null === (mY = (0, ZY.d)(sY)) || void 0 === mY ? void 0 : mY.nodeNameAliases) && void 0 !== lY ? lY : null, uY.startAnimation(qY, fY.g.Movement), null === AY || void 0 === AY || AY()
      })).catch((YY => {
        console.error(`Mob preview: could not load ${HY}`, YY)
      })), () => {
        zY = !0, UY.onBeforeRenderObservable.remove(NY), null !== iY && (0, DY.d)().DZ.O4.delete(iY)
      }
    }

    function UY(YY) {
      let {
        mobType: QY,
        variation: bY,
        metaInfo: lY,
        tamed: HY
      } = YY, vY = !1, qY = null, BY = 0;
      const VY = (0, DY.d)(),
        yY = VY.DZ.O4,
        pY = YY => {
          BY += gY * (YY / 1e3) % (2 * Math.PI), yY.setRotationEulerY(qY, BY)
        };
      return WY(QY).then((YY => {
        if (vY) return;
        qY = (0, xY.g)(QY, dY, !0, !0), yY.setPosition(qY, 0, -dY, 0), YY.meshApi.updateVariation(qY, QY, bY);
        const BY = {
          wool: "Sheared" !== lY,
          saddle: "Saddled" === lY,
          antlers: "Antlers" === lY,
          collar: HY
        };
        for (const [QY, bY] of Object.entries(BY)) yY.hasGroup(qY, QY) && YY.meshApi.setMeshGroupVisibility(qY, QY, bY);
        yY.set(qY, "aOpacity", 1), VY.on("renderTickBegin", pY)
      })).catch((YY => {
        console.error(`Pet preview: could not load ${QY}`, YY)
      })), () => {
        vY = !0, VY.off("renderTickBegin", pY), null !== qY && yY.delete(qY)
      }
    }
    class NY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = QY, this.remove = null;
        const {
          engine: lY,
          KB: HY,
          canvas: vY,
          camera: qY
        } = OY();
        YY.appendChild(vY), qY.fov = bY, qY.radius = PY.g / (2 * Math.tan(bY / 2)), lY.resize(), lY.runRenderLoop((() => {
          HY.render()
        }))
      }
      show(YY) {
        var QY;
        null === (QY = this.remove) || void 0 === QY || QY.call(this), this.remove = this.place(YY)
      }
      resize(YY, QY) {
        const {
          engine: bY,
          canvas: lY
        } = OY();
        lY.width = YY, lY.height = QY, bY.resize()
      }
      close() {
        var YY;
        OY().engine.stopRenderLoop(), null === (YY = this.remove) || void 0 === YY || YY.call(this), this.remove = null
      }
    }
    class IY {
      constructor(YY) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new NY(YY, (() => () => {}), .3)
      }
      show(YY) {
        YY.figures !== this.view.figures && this.preload(YY.figures), this.view = YY, this.place()
      }
      resize(YY, QY) {
        this.preview.resize(YY, QY), this.aspect = YY / QY, this.place()
      }
      close() {
        this.preview.close();
        for (const YY of this.placed) null === YY || void 0 === YY || YY.remove();
        this.placed = [], this.drawnView = null
      }
      preload(YY) {
        const QY = () => {};
        WY("NPC").catch(QY);
        for (const {
            Um: bY,
            cosmetics: lY
          }
          of YY) null !== bY && tY(bY).catch(QY), mY(OY().KB, lY).catch(QY)
      }
      place() {
        const {
          figures: YY,
          shown: QY
        } = this.view, bY = YY.map(((bY, lY) => {
          var HY;
          const vY = null !== (HY = this.placed[lY]) && void 0 !== HY ? HY : null;
          if (!QY[lY]) return null === vY || void 0 === vY || vY.remove(), null;
          const qY = (BY = (lY + .5) / YY.length, VY = this.aspect, (.5 - BY) * PY.g * VY);
          var BY, VY;
          if (null !== vY && vY.figure === bY && vY.x === qY) return vY;
          null === vY || void 0 === vY || vY.remove();
          const yY = {
            figure: bY,
            x: qY,
            placed: !1,
            remove: () => {}
          };
          return yY.remove = function(YY, QY, bY) {
            return EY({
              mobType: "NPC",
              variation: null,
              animation: YY.animation
            }, YY, QY, bY)
          }(bY, qY, (() => {
            yY.placed = !0, this.checkDrawn()
          })), yY
        }));
        for (const lY of this.placed.slice(YY.length)) null === lY || void 0 === lY || lY.remove();
        this.placed = bY, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: YY
        } = this;
        this.placed.every(((QY, bY) => !YY.shown[bY] || !0 === (null === QY || void 0 === QY ? void 0 : QY.placed))) && this.drawnView !== YY && (this.drawnView = YY, OY().KB.onAfterRenderObservable.addOnce((() => {
          var QY;
          this.view === YY && this.drawnView === YY && (null === (QY = YY.onDrawn) || void 0 === QY || QY.call(YY))
        })))
      }
    }

    function sY(YY) {
      return new NY(YY, EY)
    }

    function nY(YY) {
      return new IY(YY)
    }

    function MY(YY) {
      return new NY(YY, UY)
    }
  },
  40981: (YY, QY, bY) => {
    function lY(YY) {
      let QY = vY[YY];
      const bY = YY.split(" ");
      if (bY.splice(bY.length - 2, 2), bY.length > 0) {
        const YY = bY.join(" "),
          lY = HY[YY];
        lY && (QY = lY)
      }
      return QY
    }
    bY.d(QY, {
      d: () => vY,
      e: () => lY
    });
    const HY = {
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
      vY = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);