export const id = 311;
export const ids = [311];
export const modules = {
  43093: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      openMobLineupPreview: () => HX,
      openMobPreview: () => wX,
      openPetPreview: () => sX
    });
    var fX = CX(41789),
      aX = CX(42057),
      nX = CX(43101),
      AX = CX(38657),
      oX = CX(38542),
      iX = CX(42212),
      LX = CX(43121),
      cX = CX(39980),
      dX = CX(38629),
      hX = CX(38608),
      PX = CX(38533),
      GX = CX(39892),
      NX = CX(39884),
      eX = CX(39622),
      bX = CX(38638),
      QX = CX(2458),
      TX = CX(43125),
      uX = CX(3191);
    const jX = new Map;

    function SX(XX, RX) {
      const CX = function(XX) {
        return XX.flatMap((XX => {
          var RX;
          let [CX, fX] = XX;
          const aX = void 0 === fX || null === (RX = (0, uX.j)(CX, fX)) || void 0 === RX ? void 0 : RX.attachments;
          return null !== aX && void 0 !== aX ? aX : []
        }))
      }(RX).map((RX => function(XX, RX) {
        let {
          modelGlb: CX,
          texture: fX,
          animation: aX
        } = RX;
        const nX = void 0 !== aX,
          AX = `${(0,bX.j)(CX,fX)}|${nX}`;
        let oX = jX.get(AX);
        return oX || (oX = (0, TX.e)(XX, CX, fX, {
          keepTransforms: nX,
          backFaceCulling: !1
        }).then(TX.h, (XX => {
          throw jX.delete(AX), XX
        })), jX.set(AX, oX)), oX
      }(XX, RX).then((XX => ({
        attachment: RX,
        nodes: XX
      })), (XX => (console.error(`Mob preview: could not load ${RX.modelGlb}`, XX), null)))));
      return Promise.all(CX).then((XX => XX.filter((XX => null !== XX))))
    }
    var zX = CX(39680),
      WX = CX(39646),
      ZX = CX(39294),
      JX = CX(39110);
    CX(43131), CX(42455), CX(43137);
    const pX = 22,
      BX = 13,
      VX = Math.PI - Math.PI / 16,
      MX = 6,
      UX = Math.PI / 4;
    let FX = null;
    const xX = {},
      yX = new Map;

    function kX() {
      if (null !== FX) return FX;
      const XX = document.createElement("canvas");
      XX.classList.add("MobPreviewCanvas");
      const RX = new fX.c(XX, !0, {
        preserveDrawingBuffer: !0
      });
      RX.bfX = (0, QX.f)().Yd.engine.bfX;
      const CX = new aX.c(RX);
      CX.clearColor = new AX.d(0, 0, 0, 0), CX.ambientColor = new AX.Color3(1, 1, 1);
      const LX = new nX.c("ib", Math.PI / 2, Math.PI / 2, pX, oX.tG.Zero(), CX),
        cX = new iX.e("light", new oX.tG(-.1, 1, -.3), CX);
      return cX.diffuse = new AX.Color3(1, 1, 1), cX.specular = new AX.Color3(1, 1, 1), cX.groundColor = new AX.Color3(.5, .5, .5), FX = {
        engine: RX,
        fe: CX,
        canvas: XX,
        camera: LX
      }, FX
    }

    function mX(XX) {
      return xX[XX] ??= (0, eX.u)(XX, kX().fe, !0).catch((RX => {
        throw delete xX[XX], RX
      })), xX[XX]
    }

    function vX(XX) {
      let RX = yX.get(XX);
      return RX || (RX = ZX.y[XX].loadModel(kX().fe, !1).then((XX => (XX.OW(!1), XX)), (RX => {
        throw yX.delete(XX), RX
      })), yX.set(XX, RX)), RX
    }

    function KX() {
      return 2 * pX * Math.tan(kX().camera.fov / 2)
    }

    function qX(XX) {
      var RX, CX, fX;
      let {
        mobType: aX,
        variation: nX,
        animation: AX
      } = XX, iX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, uX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const jX = null !== (RX = null === iX || void 0 === iX ? void 0 : iX.size) && void 0 !== RX ? RX : 1,
        pX = null !== (CX = null === iX || void 0 === iX ? void 0 : iX.cosmetics) && void 0 !== CX ? CX : [],
        MX = null !== (fX = null === iX || void 0 === iX ? void 0 : iX.iJ) && void 0 !== fX ? fX : null;
      let UX = !1,
        FX = null,
        xX = null;
      const {
        engine: yX,
        fe: qX
      } = kX(), lX = qX.onBeforeRenderObservable.add((() => {
        var XX;
        null === (XX = xX) || void 0 === XX || XX.render(yX.getDeltaTime())
      })), YX = null === MX ? null : vX(MX).catch((XX => (console.error(`Mob preview: could not load ${MX}`, XX), null)));
      return Promise.all([mX(aX), YX, SX(kX().fe, pX)]).then((XX => {
        var RX, CX, fX, SX;
        let [yX, mX, vX] = XX;
        if (UX) return;
        const qX = (0, QX.f)().Yd.Hx,
          {
            hitBoxDimensions: lX
          } = (0, cX.d)(aX),
          YX = BX / Math.max(lX.height, lX.width);
        if (FX = (0, eX.m)(aX, YX * jX, !0, !0), qX.setPosition(FX, uX, -lX.height * YX / 2 + (null !== (RX = null === iX || void 0 === iX ? void 0 : iX.lift) && void 0 !== RX ? RX : 0) * KX(), 0), qX.setRotationEulerY(FX, VX), yX.meshApi instanceof WX.d && pX.length > 0) {
          for (const [XX, RX] of pX) yX.meshApi.updatePlayerCosmetic(null, FX, XX, RX, !0);
          ! function(XX, RX) {
            const CX = (0, QX.f)().Yd.Hx;
            for (const {
                attachment: fX,
                nodes: aX
              }
              of XX) {
              const XX = aX.get(fX.modelNode);
              XX ? (0, TX.o)((0, bX.c)(XX, `${XX.name}Worn`), fX, CX, RX) : console.error(`Mob preview: attachment node ${fX.modelNode} not found in ${fX.modelGlb}`)
            }
          }(vX, FX)
        } else yX.meshApi.updateVariation(FX, aX, null !== nX && void 0 !== nX ? nX : "default");
        null !== MX && null !== mX && function(XX, RX, CX, fX) {
          var aX;
          const nX = ZX.y[XX],
            AX = (0, GX.i)();
          (0, GX.e)(nX, null === (aX = (0, zX.e)(CX).meshMetadata.heldItemPositionParams) || void 0 === aX ? void 0 : aX.itemOffset, AX);
          const iX = JX.d * AX.qd.y,
            cX = AX.usesQuaternion ? AX.quaternion : oX.Quaternion.FromEulerVector(AX.rotation),
            dX = new LX.b(`${RX.name}Hand`, kX().fe);
          dX.position.YV((0, NX.b)(AX.position, cX, iX, nX.heldModelOffsetY())), dX.rotationQuaternion = cX, dX.qd.set(AX.qd.x, iX, AX.qd.z), RX.clone(`${RX.name}Held`, dX).OW(!0);
          const hX = (0, QX.f)().Yd.Hx;
          hX.attachTransformNode(dX, fX, hX.getNamedNode(fX, "ArmRightMesh"))
        }(MX, mX, aX, FX), qX.set(FX, "aOpacity", 1);
        const DX = null !== (CX = (0, zX.e)(aX).meshMetadata.lifeformTypeForModelOverride) && void 0 !== CX ? CX : aX;
        xX = new PX.AnimatorState, xX.thinInstMgr = qX, xX.Ay = FX, xX.DCX = qX.CfX(FX, 0), xX.modelLifeformType = DX, xX.nodeNameAliases = null !== (fX = null === (SX = (0, dX.e)(DX)) || void 0 === SX ? void 0 : SX.nodeNameAliases) && void 0 !== fX ? fX : null, xX.startAnimation(AX, hX.h.Movement)
      })).catch((XX => {
        console.error(`Mob preview: could not load ${aX}`, XX)
      })), () => {
        UX = !0, qX.onBeforeRenderObservable.remove(lX), null !== FX && (0, QX.f)().Yd.Hx.delete(FX)
      }
    }

    function lX(XX, RX) {
      return qX({
        mobType: "NPC",
        variation: null,
        animation: XX.animation
      }, XX, RX)
    }

    function YX(XX) {
      let {
        mobType: RX,
        variation: CX,
        metaInfo: fX,
        tamed: aX
      } = XX, nX = !1, AX = null, oX = 0;
      const iX = (0, QX.f)(),
        LX = iX.Yd.Hx,
        cX = XX => {
          oX += UX * (XX / 1e3) % (2 * Math.PI), LX.setRotationEulerY(AX, oX)
        };
      return mX(RX).then((XX => {
        if (nX) return;
        AX = (0, eX.m)(RX, MX, !0, !0), LX.setPosition(AX, 0, -MX, 0), XX.meshApi.updateVariation(AX, RX, CX);
        const oX = {
          wool: "Sheared" !== fX,
          saddle: "Saddled" === fX,
          antlers: "Antlers" === fX,
          collar: aX
        };
        for (const [RX, CX] of Object.entries(oX)) LX.hasGroup(AX, RX) && XX.meshApi.setMeshGroupVisibility(AX, RX, CX);
        LX.set(AX, "aOpacity", 1), iX.on("renderTickBegin", cX)
      })).catch((XX => {
        console.error(`Pet preview: could not load ${RX}`, XX)
      })), () => {
        nX = !0, iX.off("renderTickBegin", cX), null !== AX && LX.delete(AX)
      }
    }
    class DX {
      constructor(XX, RX) {
        this.place = RX, this.remove = null;
        const {
          engine: CX,
          fe: fX,
          canvas: aX
        } = kX();
        XX.appendChild(aX), CX.resize(), CX.runRenderLoop((() => {
          fX.render()
        }))
      }
      show(XX) {
        var RX;
        null === (RX = this.remove) || void 0 === RX || RX.call(this), this.remove = this.place(XX)
      }
      resize(XX, RX) {
        const {
          engine: CX,
          canvas: fX
        } = kX();
        fX.width = XX, fX.height = RX, CX.resize()
      }
      close() {
        var XX;
        kX().engine.stopRenderLoop(), null === (XX = this.remove) || void 0 === XX || XX.call(this), this.remove = null
      }
    }
    class IX {
      constructor(XX) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new DX(XX, (() => () => {}))
      }
      show(XX) {
        XX.figures !== this.view.figures && this.preload(XX.figures), this.view = XX, this.place()
      }
      resize(XX, RX) {
        this.preview.resize(XX, RX), this.aspect = XX / RX, this.place()
      }
      close() {
        this.preview.close();
        for (const XX of this.placed) null === XX || void 0 === XX || XX.remove();
        this.placed = []
      }
      preload(XX) {
        const RX = () => {};
        mX("NPC").catch(RX);
        for (const {
            iJ: CX,
            cosmetics: fX
          }
          of XX) null !== CX && vX(CX).catch(RX), SX(kX().fe, fX).catch(RX)
      }
      place() {
        const {
          figures: XX,
          shown: RX
        } = this.view, CX = XX.map(((CX, fX) => {
          var aX;
          const nX = null !== (aX = this.placed[fX]) && void 0 !== aX ? aX : null;
          if (!RX[fX]) return null === nX || void 0 === nX || nX.remove(), null;
          const AX = (oX = (fX + .5) / XX.length, iX = this.aspect, (.5 - oX) * KX() * iX);
          var oX, iX;
          return null !== nX && nX.figure === CX && nX.x === AX ? nX : (null === nX || void 0 === nX || nX.remove(), {
            figure: CX,
            x: AX,
            remove: lX(CX, AX)
          })
        }));
        for (const fX of this.placed.slice(XX.length)) null === fX || void 0 === fX || fX.remove();
        this.placed = CX
      }
    }

    function wX(XX) {
      return new DX(XX, qX)
    }

    function HX(XX) {
      return new IX(XX)
    }

    function sX(XX) {
      return new DX(XX, YX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);