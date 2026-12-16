export const id = 317;
export const ids = [317];
export const modules = {
  45225: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      openMobLineupPreview: () => OI,
      openMobPreview: () => aI,
      openPetPreview: () => YI
    });
    var pI = iI(43428),
      rI = iI(43726),
      mI = iI(45233),
      EI = iI(44014),
      gI = iI(44021),
      wI = iI(43910),
      MI = iI(45246),
      uI = iI(46136),
      xI = iI(46139),
      kI = iI(42159),
      eI = iI(45254),
      PI = iI(45268),
      DI = iI(45282),
      LI = iI(45286),
      XI = iI(45423),
      HI = iI(45296),
      qI = iI(3445),
      hI = iI(46142),
      ZI = iI(3366);
    const KI = new Map;

    function yI(II, JI) {
      const iI = function(II) {
        return II.flatMap((II => {
          var JI;
          let [iI, pI] = II;
          const rI = void 0 === pI || null === (JI = (0, ZI.k)(iI, pI)) || void 0 === JI ? void 0 : JI.attachments;
          return null !== rI && void 0 !== rI ? rI : []
        }))
      }(JI).map((JI => function(II, JI) {
        const {
          modelGlb: iI,
          texture: pI
        } = JI, rI = (0, XI.h)(JI), mI = `${(0,HI.h)(iI,pI)}|${rI.keepTransforms}`;
        let EI = KI.get(mI);
        return EI || (EI = (0, hI.h)(II, iI, pI, rI).then(hI.k, (II => {
          throw KI.delete(mI), II
        })), KI.set(mI, EI)), EI
      }(II, JI).then((II => ({
        attachment: JI,
        nodes: II
      })), (II => (console.error(`Mob preview: could not load ${JI.modelGlb}`, II), null)))));
      return Promise.all(iI).then((II => II.filter((II => null !== II))))
    }
    var cI = iI(7262),
      nI = iI(45772),
      CI = iI(45725),
      FI = iI(45781),
      NI = iI(45705);
    iI(46145), iI(44086), iI(46153);
    const AI = Math.PI - Math.PI / 16,
      VI = 6,
      bI = Math.PI / 4;
    let WI = null;
    const GI = {},
      jI = new Map;

    function oI() {
      if (null !== WI) return WI;
      const II = document.createElement("canvas");
      II.classList.add("MobPreviewCanvas");
      const JI = new pI.e(II, !0, {
        preserveDrawingBuffer: !0
      });
      JI.KU = (0, qI.h)().ox.engine.KU;
      const iI = new rI.e(JI);
      iI.clearColor = new EI.e(0, 0, 0, 0), iI.ambientColor = new EI.c(1, 1, 1);
      const MI = new mI.c("ie", Math.PI / 2, Math.PI / 2, 1, gI.j.Zero(), iI),
        uI = new wI.e("light", new gI.j(-.1, 1, -.3), iI);
      return uI.diffuse = new EI.c(1, 1, 1), uI.specular = new EI.c(1, 1, 1), uI.groundColor = new EI.c(.5, .5, .5), iI.onBeforeCameraRenderObservable.add((() => {
        const II = (0, qI.h)();
        II.Sx && II.ox.PU.flushWithoutCulling()
      })), WI = {
        engine: JI,
        ip: iI,
        canvas: II,
        camera: MI
      }, WI
    }

    function fI(II) {
      return GI[II] ??= (0, LI.n)(II, oI().ip, !0).catch((JI => {
        throw delete GI[II], JI
      })), GI[II]
    }

    function sI(II) {
      let JI = jI.get(II);
      return JI || (JI = FI.t[II].loadModel(oI().ip, !1).then((II => (II.Iy(!1), II)), (JI => {
        throw jI.delete(II), JI
      })), jI.set(II, JI)), JI
    }

    function tI(II) {
      var JI, iI, pI;
      let {
        mobType: rI,
        variation: mI,
        animation: EI
      } = II, wI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ZI = arguments.length > 3 ? arguments[3] : void 0;
      const KI = null !== (JI = null === wI || void 0 === wI ? void 0 : wI.size) && void 0 !== JI ? JI : 1,
        VI = null !== (iI = null === wI || void 0 === wI ? void 0 : wI.cosmetics) && void 0 !== iI ? iI : [],
        bI = null !== (pI = null === wI || void 0 === wI ? void 0 : wI.fn) && void 0 !== pI ? pI : null;
      let WI = !1,
        GI = null,
        jI = null;
      const {
        engine: tI,
        ip: SI
      } = oI(), TI = SI.onBeforeRenderObservable.add((() => {
        var II;
        null === (II = jI) || void 0 === II || II.render(tI.getDeltaTime())
      })), dI = null === bI ? null : sI(bI).catch((II => (console.error(`Mob preview: could not load ${bI}`, II), null)));
      return Promise.all([fI(rI), dI, yI(oI().ip, VI)]).then((II => {
        var JI, iI, pI, yI;
        let [fI, sI, tI] = II;
        if (WI) return;
        const SI = (0, qI.h)().ox.PU,
          {
            hitBoxDimensions: TI
          } = (0, uI.d)(rI),
          dI = cI.c / Math.max(TI.height, TI.width);
        if (GI = (0, LI.d)(rI, dI * KI, !0, !0), SI.setPosition(GI, XI, -TI.height * dI / 2 + (null !== (JI = null === wI || void 0 === wI ? void 0 : wI.lift) && void 0 !== JI ? JI : 0) * cI.d, 0), SI.setRotationEulerY(GI, AI), fI.meshApi instanceof CI.d && VI.length > 0) {
          for (const [II, JI] of VI) fI.meshApi.updatePlayerCosmetic(null, GI, II, JI, !0);
          ! function(II, JI) {
            const iI = (0, qI.h)().ox.PU;
            for (const {
                attachment: mI,
                nodes: EI
              }
              of II) {
              const II = EI.get(mI.modelNode);
              if (!II) {
                console.error(`Mob preview: attachment node ${mI.modelNode} not found in ${mI.modelGlb}`);
                continue
              }
              let gI = null;
              try {
                gI = (0, HI.b)(II, `${II.name}Worn`), (0, hI.p)(gI, mI, iI, JI)
              } catch (rI) {
                var pI;
                console.error(`Mob preview: could not wear ${mI.modelNode} of ${mI.modelGlb}`, rI), null === (pI = gI) || void 0 === pI || pI.dispose()
              }
            }
          }(tI, GI)
        } else fI.meshApi.updateVariation(GI, rI, null !== mI && void 0 !== mI ? mI : "default");
        null !== bI && null !== sI && function(II, JI, iI, pI) {
          var rI;
          const mI = FI.t[II],
            EI = (0, PI.m)();
          (0, PI.i)(mI, null === (rI = (0, nI.d)(iI).meshMetadata.heldItemPositionParams) || void 0 === rI ? void 0 : rI.itemOffset, EI);
          const wI = NI.b * EI.Gx.y,
            uI = EI.usesQuaternion ? EI.quaternion : gI.e.FromEulerVector(EI.rotation),
            xI = new MI.b(`${JI.name}Hand`, oI().ip);
          xI.position.WU((0, DI.c)(EI.position, uI, wI, mI.heldModelOffsetY())), xI.rotationQuaternion = uI, xI.Gx.set(EI.Gx.x, wI, EI.Gx.z), JI.clone(`${JI.name}Held`, xI).Iy(!0);
          const kI = (0, qI.h)().ox.PU;
          kI.attachTransformNode(xI, pI, kI.getNamedNode(pI, "ArmRightMesh"))
        }(bI, sI, rI, GI), SI.set(GI, "aOpacity", 1);
        const aI = null !== (iI = (0, nI.d)(rI).meshMetadata.lifeformTypeForModelOverride) && void 0 !== iI ? iI : rI;
        jI = new eI.b, jI.thinInstMgr = SI, jI.kU = GI, jI.aU = SI.YG(GI, 0), jI.modelLifeformType = aI, jI.nodeNameAliases = null !== (pI = null === (yI = (0, xI.d)(aI)) || void 0 === yI ? void 0 : yI.nodeNameAliases) && void 0 !== pI ? pI : null, jI.startAnimation(EI, kI.h.Movement), null === ZI || void 0 === ZI || ZI()
      })).catch((II => {
        console.error(`Mob preview: could not load ${rI}`, II)
      })), () => {
        WI = !0, SI.onBeforeRenderObservable.remove(TI), null !== GI && (0, qI.h)().ox.PU.delete(GI)
      }
    }

    function SI(II) {
      let {
        mobType: JI,
        variation: iI,
        metaInfo: pI,
        tamed: rI
      } = II, mI = !1, EI = null, gI = 0;
      const wI = (0, qI.h)(),
        MI = wI.ox.PU,
        uI = II => {
          gI += bI * (II / 1e3) % (2 * Math.PI), MI.setRotationEulerY(EI, gI)
        };
      return fI(JI).then((II => {
        if (mI) return;
        EI = (0, LI.d)(JI, VI, !0, !0), MI.setPosition(EI, 0, -VI, 0), II.meshApi.updateVariation(EI, JI, iI);
        const gI = {
          wool: "Sheared" !== pI,
          saddle: "Saddled" === pI,
          antlers: "Antlers" === pI,
          collar: rI
        };
        for (const [JI, iI] of Object.entries(gI)) MI.hasGroup(EI, JI) && II.meshApi.setMeshGroupVisibility(EI, JI, iI);
        MI.set(EI, "aOpacity", 1), wI.on("renderTickBegin", uI)
      })).catch((II => {
        console.error(`Pet preview: could not load ${JI}`, II)
      })), () => {
        mI = !0, wI.off("renderTickBegin", uI), null !== EI && MI.delete(EI)
      }
    }
    class TI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = JI, this.remove = null;
        const {
          engine: pI,
          ip: rI,
          canvas: mI,
          camera: EI
        } = oI();
        II.appendChild(mI), EI.fov = iI, EI.radius = cI.d / (2 * Math.tan(iI / 2)), pI.resize(), pI.runRenderLoop((() => {
          rI.render()
        }))
      }
      show(II) {
        var JI;
        null === (JI = this.remove) || void 0 === JI || JI.call(this), this.remove = this.place(II)
      }
      resize(II, JI) {
        const {
          engine: iI,
          canvas: pI
        } = oI();
        pI.width = II, pI.height = JI, iI.resize()
      }
      close() {
        var II;
        oI().engine.stopRenderLoop(), null === (II = this.remove) || void 0 === II || II.call(this), this.remove = null
      }
    }
    class dI {
      constructor(II) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new TI(II, (() => () => {}), .3)
      }
      show(II) {
        II.figures !== this.view.figures && this.preload(II.figures), this.view = II, this.place()
      }
      resize(II, JI) {
        this.preview.resize(II, JI), this.aspect = II / JI, this.place()
      }
      close() {
        this.preview.close();
        for (const II of this.placed) null === II || void 0 === II || II.remove();
        this.placed = [], this.drawnView = null
      }
      preload(II) {
        const JI = () => {};
        fI("NPC").catch(JI);
        for (const {
            fn: iI,
            cosmetics: pI
          }
          of II) null !== iI && sI(iI).catch(JI), yI(oI().ip, pI).catch(JI)
      }
      place() {
        const {
          figures: II,
          shown: JI
        } = this.view, iI = II.map(((iI, pI) => {
          var rI;
          const mI = null !== (rI = this.placed[pI]) && void 0 !== rI ? rI : null;
          if (!JI[pI]) return null === mI || void 0 === mI || mI.remove(), null;
          const EI = (gI = (pI + .5) / II.length, wI = this.aspect, (.5 - gI) * cI.d * wI);
          var gI, wI;
          if (null !== mI && mI.figure === iI && mI.x === EI) return mI;
          null === mI || void 0 === mI || mI.remove();
          const MI = {
            figure: iI,
            x: EI,
            placed: !1,
            remove: () => {}
          };
          return MI.remove = function(II, JI, iI) {
            return tI({
              mobType: "NPC",
              variation: null,
              animation: II.animation
            }, II, JI, iI)
          }(iI, EI, (() => {
            MI.placed = !0, this.checkDrawn()
          })), MI
        }));
        for (const pI of this.placed.slice(II.length)) null === pI || void 0 === pI || pI.remove();
        this.placed = iI, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: II
        } = this;
        this.placed.every(((JI, iI) => !II.shown[iI] || !0 === (null === JI || void 0 === JI ? void 0 : JI.placed))) && this.drawnView !== II && (this.drawnView = II, oI().ip.onAfterRenderObservable.addOnce((() => {
          var JI;
          this.view === II && this.drawnView === II && (null === (JI = II.onDrawn) || void 0 === JI || JI.call(II))
        })))
      }
    }

    function aI(II) {
      return new TI(II, tI)
    }

    function OI(II) {
      return new dI(II)
    }

    function YI(II) {
      return new TI(II, SI)
    }
  },
  41777: (II, JI, iI) => {
    function pI(II) {
      let JI = mI[II];
      const iI = II.split(" ");
      if (iI.splice(iI.length - 2, 2), iI.length > 0) {
        const II = iI.join(" "),
          pI = rI[II];
        pI && (JI = pI)
      }
      return JI
    }
    iI.d(JI, {
      c: () => mI,
      e: () => pI
    });
    const rI = {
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
      mI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);