export const id = 291;
export const ids = [291];
export const modules = {
  42392: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      openMobLineupPreview: () => vT,
      openMobPreview: () => nT,
      openPetPreview: () => JT
    });
    var dT = NT(41129),
      yT = NT(41395),
      rT = NT(42400),
      xT = NT(41695),
      YT = NT(41699),
      GT = NT(41576),
      oT = NT(42414),
      VT = NT(43252),
      hT = NT(43257),
      mT = NT(40173),
      WT = NT(42423),
      BT = NT(42440),
      FT = NT(42459),
      RT = NT(42464),
      ST = NT(42599),
      AT = NT(42476),
      DT = NT(3200),
      MT = NT(43265),
      uT = NT(3126);
    const fT = new Map;

    function kT(TT, wT) {
      const NT = function(TT) {
        return TT.flatMap((TT => {
          var wT;
          let [NT, dT] = TT;
          const yT = void 0 === dT || null === (wT = (0, uT.h)(NT, dT)) || void 0 === wT ? void 0 : wT.attachments;
          return null !== yT && void 0 !== yT ? yT : []
        }))
      }(wT).map((wT => function(TT, wT) {
        const {
          modelGlb: NT,
          texture: dT
        } = wT, yT = (0, ST.d)(wT), rT = `${(0,AT.h)(NT,dT)}|${yT.keepTransforms}`;
        let xT = fT.get(rT);
        return xT || (xT = (0, MT.e)(TT, NT, dT, yT).then(MT.g, (TT => {
          throw fT.delete(rT), TT
        })), fT.set(rT, xT)), xT
      }(TT, wT).then((TT => ({
        attachment: wT,
        nodes: TT
      })), (TT => (console.error(`Mob preview: could not load ${wT.modelGlb}`, TT), null)))));
      return Promise.all(NT).then((TT => TT.filter((TT => null !== TT))))
    }
    var XT = NT(6681),
      UT = NT(42903),
      lT = NT(42841),
      bT = NT(42907),
      gT = NT(42833);
    NT(43267), NT(41753), NT(43270);
    const eT = Math.PI - Math.PI / 16,
      LT = 6,
      ET = Math.PI / 4;
    let iT = null;
    const cT = {},
      KT = new Map;

    function jT() {
      if (null !== iT) return iT;
      const TT = document.createElement("canvas");
      TT.classList.add("MobPreviewCanvas");
      const wT = new dT.d(TT, !0, {
        preserveDrawingBuffer: !0
      });
      wT.J9 = (0, DT.e)().Hh.engine.J9;
      const NT = new yT.b(wT);
      NT.clearColor = new xT.h(0, 0, 0, 0), NT.ambientColor = new xT.e(1, 1, 1);
      const oT = new rT.d("xW", Math.PI / 2, Math.PI / 2, 1, YT.m.Zero(), NT),
        VT = new GT.c("light", new YT.m(-.1, 1, -.3), NT);
      return VT.diffuse = new xT.e(1, 1, 1), VT.specular = new xT.e(1, 1, 1), VT.groundColor = new xT.e(.5, .5, .5), NT.onBeforeCameraRenderObservable.add((() => {
        const TT = (0, DT.e)();
        TT.Tm && TT.Hh.K9.flushWithoutCulling()
      })), iT = {
        engine: wT,
        AN: NT,
        canvas: TT,
        camera: oT
      }, iT
    }

    function PT(TT) {
      return cT[TT] ??= (0, RT.q)(TT, jT().AN, !0).catch((wT => {
        throw delete cT[TT], wT
      })), cT[TT]
    }

    function qT(TT) {
      let wT = KT.get(TT);
      return wT || (wT = bT.s[TT].loadModel(jT().AN, !1).then((TT => (TT.PU(!1), TT)), (wT => {
        throw KT.delete(TT), wT
      })), KT.set(TT, wT)), wT
    }

    function zT(TT) {
      var wT, NT, dT;
      let {
        mobType: yT,
        variation: rT,
        animation: xT
      } = TT, GT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ST = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, uT = arguments.length > 3 ? arguments[3] : void 0;
      const fT = null !== (wT = null === GT || void 0 === GT ? void 0 : GT.size) && void 0 !== wT ? wT : 1,
        LT = null !== (NT = null === GT || void 0 === GT ? void 0 : GT.cosmetics) && void 0 !== NT ? NT : [],
        ET = null !== (dT = null === GT || void 0 === GT ? void 0 : GT.uE) && void 0 !== dT ? dT : null;
      let iT = !1,
        cT = null,
        KT = null;
      const {
        engine: zT,
        AN: sT
      } = jT(), aT = sT.onBeforeRenderObservable.add((() => {
        var TT;
        null === (TT = KT) || void 0 === TT || TT.render(zT.getDeltaTime())
      })), pT = null === ET ? null : qT(ET).catch((TT => (console.error(`Mob preview: could not load ${ET}`, TT), null)));
      return Promise.all([PT(yT), pT, kT(jT().AN, LT)]).then((TT => {
        var wT, NT, dT, kT;
        let [PT, qT, zT] = TT;
        if (iT) return;
        const sT = (0, DT.e)().Hh.K9,
          {
            hitBoxDimensions: aT
          } = (0, VT.e)(yT),
          pT = XT.c / Math.max(aT.height, aT.width);
        if (cT = (0, RT.h)(yT, pT * fT, !0, !0), sT.setPosition(cT, ST, -aT.height * pT / 2 + (null !== (wT = null === GT || void 0 === GT ? void 0 : GT.lift) && void 0 !== wT ? wT : 0) * XT.e, 0), sT.setRotationEulerY(cT, eT), PT.meshApi instanceof lT.c && LT.length > 0) {
          for (const [TT, wT] of LT) PT.meshApi.updatePlayerCosmetic(null, cT, TT, wT, !0);
          ! function(TT, wT) {
            const NT = (0, DT.e)().Hh.K9;
            for (const {
                attachment: rT,
                nodes: xT
              }
              of TT) {
              const TT = xT.get(rT.modelNode);
              if (!TT) {
                console.error(`Mob preview: attachment node ${rT.modelNode} not found in ${rT.modelGlb}`);
                continue
              }
              let YT = null;
              try {
                YT = (0, AT.e)(TT, `${TT.name}Worn`), (0, MT.n)(YT, rT, NT, wT)
              } catch (yT) {
                var dT;
                console.error(`Mob preview: could not wear ${rT.modelNode} of ${rT.modelGlb}`, yT), null === (dT = YT) || void 0 === dT || dT.dispose()
              }
            }
          }(zT, cT)
        } else PT.meshApi.updateVariation(cT, yT, null !== rT && void 0 !== rT ? rT : "default");
        null !== ET && null !== qT && function(TT, wT, NT, dT) {
          var yT;
          const rT = bT.s[TT],
            xT = (0, BT.j)();
          (0, BT.h)(rT, null === (yT = (0, UT.b)(NT).meshMetadata.heldItemPositionParams) || void 0 === yT ? void 0 : yT.itemOffset, xT);
          const GT = gT.c * xT.Ih.y,
            VT = xT.usesQuaternion ? xT.quaternion : YT.h.FromEulerVector(xT.rotation),
            hT = new oT.e(`${wT.name}Hand`, jT().AN);
          hT.position.I9((0, FT.b)(xT.position, VT, GT, rT.heldModelOffsetY())), hT.rotationQuaternion = VT, hT.Ih.set(xT.Ih.x, GT, xT.Ih.z), wT.clone(`${wT.name}Held`, hT).PU(!0);
          const mT = (0, DT.e)().Hh.K9;
          mT.attachTransformNode(hT, dT, mT.getNamedNode(dT, "ArmRightMesh"))
        }(ET, qT, yT, cT), sT.set(cT, "aOpacity", 1);
        const nT = null !== (NT = (0, UT.b)(yT).meshMetadata.lifeformTypeForModelOverride) && void 0 !== NT ? NT : yT;
        KT = new WT.b, KT.thinInstMgr = sT, KT.G9 = cT, KT.B3 = sT.YH(cT, 0), KT.modelLifeformType = nT, KT.nodeNameAliases = null !== (dT = null === (kT = (0, hT.d)(nT)) || void 0 === kT ? void 0 : kT.nodeNameAliases) && void 0 !== dT ? dT : null, KT.startAnimation(xT, mT.i.Movement), null === uT || void 0 === uT || uT()
      })).catch((TT => {
        console.error(`Mob preview: could not load ${yT}`, TT)
      })), () => {
        iT = !0, sT.onBeforeRenderObservable.remove(aT), null !== cT && (0, DT.e)().Hh.K9.delete(cT)
      }
    }

    function sT(TT) {
      let {
        mobType: wT,
        variation: NT,
        metaInfo: dT,
        tamed: yT
      } = TT, rT = !1, xT = null, YT = 0;
      const GT = (0, DT.e)(),
        oT = GT.Hh.K9,
        VT = TT => {
          YT += ET * (TT / 1e3) % (2 * Math.PI), oT.setRotationEulerY(xT, YT)
        };
      return PT(wT).then((TT => {
        if (rT) return;
        xT = (0, RT.h)(wT, LT, !0, !0), oT.setPosition(xT, 0, -LT, 0), TT.meshApi.updateVariation(xT, wT, NT);
        const YT = {
          wool: "Sheared" !== dT,
          saddle: "Saddled" === dT,
          antlers: "Antlers" === dT,
          collar: yT
        };
        for (const [wT, NT] of Object.entries(YT)) oT.hasGroup(xT, wT) && TT.meshApi.setMeshGroupVisibility(xT, wT, NT);
        oT.set(xT, "aOpacity", 1), GT.on("renderTickBegin", VT)
      })).catch((TT => {
        console.error(`Pet preview: could not load ${wT}`, TT)
      })), () => {
        rT = !0, GT.off("renderTickBegin", VT), null !== xT && oT.delete(xT)
      }
    }
    class aT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = wT, this.remove = null;
        const {
          engine: dT,
          AN: yT,
          canvas: rT,
          camera: xT
        } = jT();
        TT.appendChild(rT), xT.fov = NT, xT.radius = XT.e / (2 * Math.tan(NT / 2)), dT.resize(), dT.runRenderLoop((() => {
          yT.render()
        }))
      }
      show(TT) {
        var wT;
        null === (wT = this.remove) || void 0 === wT || wT.call(this), this.remove = this.place(TT)
      }
      resize(TT, wT) {
        const {
          engine: NT,
          canvas: dT
        } = jT();
        dT.width = TT, dT.height = wT, NT.resize()
      }
      close() {
        var TT;
        jT().engine.stopRenderLoop(), null === (TT = this.remove) || void 0 === TT || TT.call(this), this.remove = null
      }
    }
    class pT {
      constructor(TT) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new aT(TT, (() => () => {}), .3)
      }
      show(TT) {
        TT.figures !== this.view.figures && this.preload(TT.figures), this.view = TT, this.place()
      }
      resize(TT, wT) {
        this.preview.resize(TT, wT), this.aspect = TT / wT, this.place()
      }
      close() {
        this.preview.close();
        for (const TT of this.placed) null === TT || void 0 === TT || TT.remove();
        this.placed = [], this.drawnView = null
      }
      preload(TT) {
        const wT = () => {};
        PT("NPC").catch(wT);
        for (const {
            uE: NT,
            cosmetics: dT
          }
          of TT) null !== NT && qT(NT).catch(wT), kT(jT().AN, dT).catch(wT)
      }
      place() {
        const {
          figures: TT,
          shown: wT
        } = this.view, NT = TT.map(((NT, dT) => {
          var yT;
          const rT = null !== (yT = this.placed[dT]) && void 0 !== yT ? yT : null;
          if (!wT[dT]) return null === rT || void 0 === rT || rT.remove(), null;
          const xT = (YT = (dT + .5) / TT.length, GT = this.aspect, (.5 - YT) * XT.e * GT);
          var YT, GT;
          if (null !== rT && rT.figure === NT && rT.x === xT) return rT;
          null === rT || void 0 === rT || rT.remove();
          const oT = {
            figure: NT,
            x: xT,
            placed: !1,
            remove: () => {}
          };
          return oT.remove = function(TT, wT, NT) {
            return zT({
              mobType: "NPC",
              variation: null,
              animation: TT.animation
            }, TT, wT, NT)
          }(NT, xT, (() => {
            oT.placed = !0, this.checkDrawn()
          })), oT
        }));
        for (const dT of this.placed.slice(TT.length)) null === dT || void 0 === dT || dT.remove();
        this.placed = NT, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: TT
        } = this;
        this.placed.every(((wT, NT) => !TT.shown[NT] || !0 === (null === wT || void 0 === wT ? void 0 : wT.placed))) && this.drawnView !== TT && (this.drawnView = TT, jT().AN.onAfterRenderObservable.addOnce((() => {
          var wT;
          this.view === TT && this.drawnView === TT && (null === (wT = TT.onDrawn) || void 0 === wT || wT.call(TT))
        })))
      }
    }

    function nT(TT) {
      return new aT(TT, zT)
    }

    function vT(TT) {
      return new pT(TT)
    }

    function JT(TT) {
      return new aT(TT, sT)
    }
  },
  39735: (TT, wT, NT) => {
    function dT(TT) {
      let wT = rT[TT];
      const NT = TT.split(" ");
      if (NT.splice(NT.length - 2, 2), NT.length > 0) {
        const TT = NT.join(" "),
          dT = yT[TT];
        dT && (wT = dT)
      }
      return wT
    }
    NT.d(wT, {
      d: () => rT,
      f: () => dT
    });
    const yT = {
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
      rT = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);