export const id = 311;
export const ids = [311];
export const modules = {
  44802: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      openMobLineupPreview: () => vD,
      openMobPreview: () => gD,
      openPetPreview: () => PD
    });
    var kD = FD(43101),
      sD = FD(43382),
      UD = FD(44809),
      xD = FD(43680),
      dD = FD(43682),
      uD = FD(43555),
      pD = FD(44820),
      zD = FD(45655),
      jD = FD(45660),
      tD = FD(41799),
      eD = FD(44823),
      yD = FD(44841),
      hD = FD(44855),
      rD = FD(44858),
      GD = FD(44978),
      BD = FD(44868),
      LD = FD(3278),
      SD = FD(45667),
      fD = FD(2428);
    const nD = new Map;

    function qD(DD, JD) {
      const FD = function(DD) {
        return DD.flatMap((DD => {
          var JD;
          let [FD, kD] = DD;
          const sD = void 0 === kD || null === (JD = (0, fD.m)(FD, kD)) || void 0 === JD ? void 0 : JD.attachments;
          return null !== sD && void 0 !== sD ? sD : []
        }))
      }(JD).map((JD => function(DD, JD) {
        const {
          modelGlb: FD,
          texture: kD
        } = JD, sD = (0, GD.f)(JD), UD = `${(0,BD.k)(FD,kD)}|${sD.keepTransforms}`;
        let xD = nD.get(UD);
        return xD || (xD = (0, SD.c)(DD, FD, kD, sD).then(SD.d, (DD => {
          throw nD.delete(UD), DD
        })), nD.set(UD, xD)), xD
      }(DD, JD).then((DD => ({
        attachment: JD,
        nodes: DD
      })), (DD => (console.error(`Mob preview: could not load ${JD.modelGlb}`, DD), null)))));
      return Promise.all(FD).then((DD => DD.filter((DD => null !== DD))))
    }
    var ID = FD(6920),
      cD = FD(45273),
      CD = FD(45232),
      ZD = FD(45279),
      VD = FD(45215);
    FD(45672), FD(43745), FD(45679);
    const bD = Math.PI - Math.PI / 16,
      TD = 6,
      iD = Math.PI / 4;
    let mD = null;
    const KD = {},
      ED = new Map;

    function YD() {
      if (null !== mD) return mD;
      const DD = document.createElement("canvas");
      DD.classList.add("MobPreviewCanvas");
      const JD = new kD.d(DD, !0, {
        preserveDrawingBuffer: !0
      });
      JD.YH = (0, LD.e)().Kj.engine.YH;
      const FD = new sD.d(JD);
      FD.clearColor = new xD.f(0, 0, 0, 0), FD.ambientColor = new xD.d(1, 1, 1);
      const pD = new UD.d("Qt", Math.PI / 2, Math.PI / 2, 1, dD.g.Zero(), FD),
        zD = new uD.b("light", new dD.g(-.1, 1, -.3), FD);
      return zD.diffuse = new xD.d(1, 1, 1), zD.specular = new xD.d(1, 1, 1), zD.groundColor = new xD.d(.5, .5, .5), FD.onBeforeCameraRenderObservable.add((() => {
        const DD = (0, LD.e)();
        DD.Ej && DD.Kj.iH.flushWithoutCulling()
      })), mD = {
        engine: JD,
        OF: FD,
        canvas: DD,
        camera: pD
      }, mD
    }

    function MD(DD) {
      return KD[DD] ??= (0, rD.n)(DD, YD().OF, !0).catch((JD => {
        throw delete KD[DD], JD
      })), KD[DD]
    }

    function ND(DD) {
      let JD = ED.get(DD);
      return JD || (JD = ZD.t[DD].loadModel(YD().OF, !1).then((DD => (DD.pI(!1), DD)), (JD => {
        throw ED.delete(DD), JD
      })), ED.set(DD, JD)), JD
    }

    function aD(DD) {
      var JD, FD, kD;
      let {
        mobType: sD,
        variation: UD,
        animation: xD
      } = DD, uD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, GD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, fD = arguments.length > 3 ? arguments[3] : void 0;
      const nD = null !== (JD = null === uD || void 0 === uD ? void 0 : uD.size) && void 0 !== JD ? JD : 1,
        TD = null !== (FD = null === uD || void 0 === uD ? void 0 : uD.cosmetics) && void 0 !== FD ? FD : [],
        iD = null !== (kD = null === uD || void 0 === uD ? void 0 : uD.ZC) && void 0 !== kD ? kD : null;
      let mD = !1,
        KD = null,
        ED = null;
      const {
        engine: aD,
        OF: RD
      } = YD(), HD = RD.onBeforeRenderObservable.add((() => {
        var DD;
        null === (DD = ED) || void 0 === DD || DD.render(aD.getDeltaTime())
      })), oD = null === iD ? null : ND(iD).catch((DD => (console.error(`Mob preview: could not load ${iD}`, DD), null)));
      return Promise.all([MD(sD), oD, qD(YD().OF, TD)]).then((DD => {
        var JD, FD, kD, qD;
        let [MD, ND, aD] = DD;
        if (mD) return;
        const RD = (0, LD.e)().Kj.iH,
          {
            hitBoxDimensions: HD
          } = (0, zD.b)(sD),
          oD = ID.d / Math.max(HD.height, HD.width);
        if (KD = (0, rD.h)(sD, oD * nD, !0, !0), RD.setPosition(KD, GD, -HD.height * oD / 2 + (null !== (JD = null === uD || void 0 === uD ? void 0 : uD.lift) && void 0 !== JD ? JD : 0) * ID.h, 0), RD.setRotationEulerY(KD, bD), MD.meshApi instanceof CD.b && TD.length > 0) {
          for (const [DD, JD] of TD) MD.meshApi.updatePlayerCosmetic(null, KD, DD, JD, !0);
          ! function(DD, JD) {
            const FD = (0, LD.e)().Kj.iH;
            for (const {
                attachment: UD,
                nodes: xD
              }
              of DD) {
              const DD = xD.get(UD.modelNode);
              if (!DD) {
                console.error(`Mob preview: attachment node ${UD.modelNode} not found in ${UD.modelGlb}`);
                continue
              }
              let dD = null;
              try {
                dD = (0, BD.c)(DD, `${DD.name}Worn`), (0, SD.l)(dD, UD, FD, JD)
              } catch (sD) {
                var kD;
                console.error(`Mob preview: could not wear ${UD.modelNode} of ${UD.modelGlb}`, sD), null === (kD = dD) || void 0 === kD || kD.dispose()
              }
            }
          }(aD, KD)
        } else MD.meshApi.updateVariation(KD, sD, null !== UD && void 0 !== UD ? UD : "default");
        null !== iD && null !== ND && function(DD, JD, FD, kD) {
          var sD;
          const UD = ZD.t[DD],
            xD = (0, yD.i)();
          (0, yD.g)(UD, null === (sD = (0, cD.d)(FD).meshMetadata.heldItemPositionParams) || void 0 === sD ? void 0 : sD.itemOffset, xD);
          const uD = VD.e * xD.ij.y,
            zD = xD.usesQuaternion ? xD.quaternion : dD.e.FromEulerVector(xD.rotation),
            jD = new pD.e(`${JD.name}Hand`, YD().OF);
          jD.position.lH((0, hD.d)(xD.position, zD, uD, UD.heldModelOffsetY())), jD.rotationQuaternion = zD, jD.ij.set(xD.ij.x, uD, xD.ij.z), JD.clone(`${JD.name}Held`, jD).pI(!0);
          const tD = (0, LD.e)().Kj.iH;
          tD.attachTransformNode(jD, kD, tD.getNamedNode(kD, "ArmRightMesh"))
        }(iD, ND, sD, KD), RD.set(KD, "aOpacity", 1);
        const gD = null !== (FD = (0, cD.d)(sD).meshMetadata.lifeformTypeForModelOverride) && void 0 !== FD ? FD : sD;
        ED = new eD.e, ED.thinInstMgr = RD, ED.ZH = KD, ED.WH = RD.vY(KD, 0), ED.modelLifeformType = gD, ED.nodeNameAliases = null !== (kD = null === (qD = (0, jD.c)(gD)) || void 0 === qD ? void 0 : qD.nodeNameAliases) && void 0 !== kD ? kD : null, ED.startAnimation(xD, tD.f.Movement), null === fD || void 0 === fD || fD()
      })).catch((DD => {
        console.error(`Mob preview: could not load ${sD}`, DD)
      })), () => {
        mD = !0, RD.onBeforeRenderObservable.remove(HD), null !== KD && (0, LD.e)().Kj.iH.delete(KD)
      }
    }

    function RD(DD) {
      let {
        mobType: JD,
        variation: FD,
        metaInfo: kD,
        tamed: sD
      } = DD, UD = !1, xD = null, dD = 0;
      const uD = (0, LD.e)(),
        pD = uD.Kj.iH,
        zD = DD => {
          dD += iD * (DD / 1e3) % (2 * Math.PI), pD.setRotationEulerY(xD, dD)
        };
      return MD(JD).then((DD => {
        if (UD) return;
        xD = (0, rD.h)(JD, TD, !0, !0), pD.setPosition(xD, 0, -TD, 0), DD.meshApi.updateVariation(xD, JD, FD);
        const dD = {
          wool: "Sheared" !== kD,
          saddle: "Saddled" === kD,
          antlers: "Antlers" === kD,
          collar: sD
        };
        for (const [JD, FD] of Object.entries(dD)) pD.hasGroup(xD, JD) && DD.meshApi.setMeshGroupVisibility(xD, JD, FD);
        pD.set(xD, "aOpacity", 1), uD.on("renderTickBegin", zD)
      })).catch((DD => {
        console.error(`Pet preview: could not load ${JD}`, DD)
      })), () => {
        UD = !0, uD.off("renderTickBegin", zD), null !== xD && pD.delete(xD)
      }
    }
    class HD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = JD, this.remove = null;
        const {
          engine: kD,
          OF: sD,
          canvas: UD,
          camera: xD
        } = YD();
        DD.appendChild(UD), xD.fov = FD, xD.radius = ID.h / (2 * Math.tan(FD / 2)), kD.resize(), kD.runRenderLoop((() => {
          sD.render()
        }))
      }
      show(DD) {
        var JD;
        null === (JD = this.remove) || void 0 === JD || JD.call(this), this.remove = this.place(DD)
      }
      resize(DD, JD) {
        const {
          engine: FD,
          canvas: kD
        } = YD();
        kD.width = DD, kD.height = JD, FD.resize()
      }
      close() {
        var DD;
        YD().engine.stopRenderLoop(), null === (DD = this.remove) || void 0 === DD || DD.call(this), this.remove = null
      }
    }
    class oD {
      constructor(DD) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new HD(DD, (() => () => {}), .3)
      }
      show(DD) {
        DD.figures !== this.view.figures && this.preload(DD.figures), this.view = DD, this.place()
      }
      resize(DD, JD) {
        this.preview.resize(DD, JD), this.aspect = DD / JD, this.place()
      }
      close() {
        this.preview.close();
        for (const DD of this.placed) null === DD || void 0 === DD || DD.remove();
        this.placed = [], this.drawnView = null
      }
      preload(DD) {
        const JD = () => {};
        MD("NPC").catch(JD);
        for (const {
            ZC: FD,
            cosmetics: kD
          }
          of DD) null !== FD && ND(FD).catch(JD), qD(YD().OF, kD).catch(JD)
      }
      place() {
        const {
          figures: DD,
          shown: JD
        } = this.view, FD = DD.map(((FD, kD) => {
          var sD;
          const UD = null !== (sD = this.placed[kD]) && void 0 !== sD ? sD : null;
          if (!JD[kD]) return null === UD || void 0 === UD || UD.remove(), null;
          const xD = (dD = (kD + .5) / DD.length, uD = this.aspect, (.5 - dD) * ID.h * uD);
          var dD, uD;
          if (null !== UD && UD.figure === FD && UD.x === xD) return UD;
          null === UD || void 0 === UD || UD.remove();
          const pD = {
            figure: FD,
            x: xD,
            placed: !1,
            remove: () => {}
          };
          return pD.remove = function(DD, JD, FD) {
            return aD({
              mobType: "NPC",
              variation: null,
              animation: DD.animation
            }, DD, JD, FD)
          }(FD, xD, (() => {
            pD.placed = !0, this.checkDrawn()
          })), pD
        }));
        for (const kD of this.placed.slice(DD.length)) null === kD || void 0 === kD || kD.remove();
        this.placed = FD, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: DD
        } = this;
        this.placed.every(((JD, FD) => !DD.shown[FD] || !0 === (null === JD || void 0 === JD ? void 0 : JD.placed))) && this.drawnView !== DD && (this.drawnView = DD, YD().OF.onAfterRenderObservable.addOnce((() => {
          var JD;
          this.view === DD && this.drawnView === DD && (null === (JD = DD.onDrawn) || void 0 === JD || JD.call(DD))
        })))
      }
    }

    function gD(DD) {
      return new HD(DD, aD)
    }

    function vD(DD) {
      return new oD(DD)
    }

    function PD(DD) {
      return new HD(DD, RD)
    }
  },
  41385: (DD, JD, FD) => {
    function kD(DD) {
      let JD = UD[DD];
      const FD = DD.split(" ");
      if (FD.splice(FD.length - 2, 2), FD.length > 0) {
        const DD = FD.join(" "),
          kD = sD[DD];
        kD && (JD = kD)
      }
      return JD
    }
    FD.d(JD, {
      e: () => UD,
      h: () => kD
    });
    const sD = {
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
      UD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);