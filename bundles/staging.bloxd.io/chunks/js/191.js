export const id = 191;
export const ids = [191];
export const modules = {
  11640: (NN, nN, eN) => {
    function tN(NN, nN) {
      return 0 === NN.length ? 0 : NN[Math.min(NN.length - 1, Math.floor(nN * NN.length))]
    }

    function ON(NN) {
      return NN.toFixed(1)
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    })
  },
  45831: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => TN,
      c: () => dN,
      f: () => BN,
      g: () => LN,
      j: () => jN
    });
    var tN = eN(423),
      ON = eN(3064),
      VN = eN(145),
      uN = eN(41252),
      KN = eN(41506),
      HN = eN(41325),
      FN = eN(41711);
    class fN {
      constructor(NN, nN) {
        this.pose = NN, this.nodes = void 0, this.nodes = NN.boneNames.map((NN => nN.get(NN)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(NN, nN), (0, FN.s)(this.pose, this.nodes)
      }
    }

    function rN(NN) {
      NN.unfreezeWorldMatrix();
      for (const nN of NN.getChildren()) rN(nN)
    }
    async function dN(NN, nN, eN, tN) {
      let {
        keepTransforms: ON,
        backFaceCulling: VN
      } = tN;
      const uN = await (0, HN.m)(nN, NN),
        KN = (0, HN.h)(null !== eN && void 0 !== eN ? eN : nN, NN, void 0, VN);
      (0, HN.n)(uN, KN, {
        keepTransforms: ON,
        backFaceCulling: VN,
        onProcessedMesh: nN => {
          NN.auN(nN, !1), nN.isVisible = !1
        }
      });
      for (const HN of uN.rootNodes) rN(HN);
      return uN
    }

    function LN(NN, nN) {
      for (const eN of [NN, ...NN.getChildMeshes()]) "isVisible" in eN && (eN.isVisible = nN)
    }

    function BN(NN) {
      const nN = new Map;
      for (const eN of NN.getNodes()) nN.set(eN.name, eN);
      return nN
    }

    function jN(NN, nN, eN, tN) {
      LN(NN, !0), (0, HN.v)(NN, nN.overlayColour), eN.attachTransformNode(NN, tN, eN.getNamedNode(tN, nN.destNode))
    }
    class TN {
      constructor(NN, nN, eN) {
        this.VT = NN, this.thinInstMgr = nN, this.Yq = eN, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(NN) {
        const {
          modelGlb: nN,
          texture: eN,
          animation: tN
        } = NN, ON = (0, HN.l)(nN, eN);
        return ON in this.modelCache || (this.modelCache[ON] = (async () => {
          try {
            const ON = BN(await dN(this.VT, nN, eN, (0, KN.h)(NN))),
              VN = void 0 === tN ? null : (0, FN.l)(tN, (NN => {
                const nN = ON.get(NN);
                return nN ? (0, FN.i)(nN) : null
              }));
            return {
              nodesByName: ON,
              bones: null === VN ? null : new fN(VN, ON)
            }
          } catch (VN) {
            throw delete this.modelCache[ON], console.error(`Failed to load preview attachment ${ON}:`, VN), VN
          }
        })()), this.modelCache[ON]
      }
      async update(NN, nN) {
        var eN;
        const {
          thinInstMgr: VN,
          Yq: uN
        } = this;
        this.cosmeticNames[NN] = nN;
        const KN = this.attachmentsByType[NN];
        if (KN)
          for (const {
              mesh: ON,
              destNode: FN,
              bones: fN,
              walkPosed: rN
            }
            of KN) {
            null !== fN && (0, tN.ab)(this.shownBones, fN), null === rN || void 0 === rN || rN.write(0, 0), LN(ON, !1);
            const NN = VN.getNamedNode(uN, FN);
            VN.detachTransformNodeIfFound(ON, uN, NN)
          }
        this.attachmentsByType[NN] = [];
        const HN = (0, ON.n)(NN, nN);
        if (null !== HN && void 0 !== HN && null !== (eN = HN.attachments) && void 0 !== eN && eN.length)
          for (const tN of HN.attachments) {
            let eN;
            try {
              eN = await this.loadModel(tN)
            } catch {
              continue
            }
            if (this.cosmeticNames[NN] !== nN) return;
            const ON = eN.nodesByName.get(tN.modelNode);
            ON ? (jN(ON, tN, VN, uN), this.attachmentsByType[NN].push({
              mesh: ON,
              modelGlb: tN.modelGlb,
              destNode: tN.destNode,
              nodesByName: eN.nodesByName,
              bones: eN.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== eN.bones && this.shownBones.push(eN.bones)) : console.error(`Preview attachment node ${tN.modelNode} not found in ${tN.modelGlb}`)
          }
      }
      writeWalk(NN, nN, eN) {
        for (const tN in this.attachmentsByType)
          for (const ON of this.attachmentsByType[tN]) {
            const tN = null === ON.bones ? (0, VN.c)(NN.attachmentClips, ON.modelGlb) : void 0,
              uN = void 0 === tN ? null : hN(ON, tN);
            null !== uN && (uN.write(nN * uN.lengthSeconds, eN), ON.walkPosed = 0 === eN ? null : uN)
          }
      }
      writePoses(NN) {
        for (const nN of this.shownBones) nN.write(NN)
      }
    }

    function hN(NN, nN) {
      let eN = NN.walkBones.get(nN);
      if (void 0 === eN) {
        const {
          nodesByName: tN
        } = NN, ON = (0, FN.l)(nN, (NN => {
          const nN = tN.get(NN);
          return nN ? (nN.rotationQuaternion ??= uN.Quaternion.FromEulerVector(nN.rotation), (0, FN.i)(nN)) : null
        }));
        eN = null === ON ? null : new fN(ON, tN), NN.walkBones.set(nN, eN)
      }
      return eN
    }
  },
  45799: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      openMobLineupPreview: () => xN,
      openMobPreview: () => lN,
      openPetPreview: () => aN
    });
    var tN = eN(44605),
      ON = eN(44862),
      VN = eN(45806),
      uN = eN(41361),
      KN = eN(41252),
      HN = eN(45022),
      FN = eN(45829),
      fN = eN(42688),
      rN = eN(41319),
      dN = eN(40486),
      LN = eN(41249),
      BN = eN(42577),
      jN = eN(42575),
      TN = eN(42301),
      hN = eN(41506),
      RN = eN(41325),
      XN = eN(3125),
      YN = eN(45831),
      gN = eN(3064);
    const JN = new Map;

    function iN(NN, nN) {
      const eN = function(NN) {
        return NN.flatMap((NN => {
          var nN;
          let [eN, tN] = NN;
          const ON = void 0 === tN || null === (nN = (0, gN.n)(eN, tN)) || void 0 === nN ? void 0 : nN.attachments;
          return null !== ON && void 0 !== ON ? ON : []
        }))
      }(nN).map((nN => function(NN, nN) {
        const {
          modelGlb: eN,
          texture: tN
        } = nN, ON = (0, hN.h)(nN), VN = `${(0,RN.l)(eN,tN)}|${ON.keepTransforms}`;
        let uN = JN.get(VN);
        return uN || (uN = (0, YN.c)(NN, eN, tN, ON).then(YN.f, (NN => {
          throw JN.delete(VN), NN
        })), JN.set(VN, uN)), uN
      }(NN, nN).then((NN => ({
        attachment: nN,
        nodes: NN
      })), (NN => (console.error(`Mob preview: could not load ${nN.modelGlb}`, NN), null)))));
      return Promise.all(eN).then((NN => NN.filter((NN => null !== NN))))
    }
    var wN = eN(6659),
      ZN = eN(42356),
      bN = eN(42318),
      GN = eN(41998),
      sN = eN(41807);
    eN(45836), eN(45240), eN(45838);
    const cN = Math.PI - Math.PI / 16,
      oN = 6,
      yN = Math.PI / 4;
    let CN = null;
    const MN = {},
      DN = new Map;

    function pN() {
      if (null !== CN) return CN;
      const NN = document.createElement("canvas");
      NN.classList.add("MobPreviewCanvas");
      const nN = new tN.b(NN, !0, {
        preserveDrawingBuffer: !0
      });
      nN.PuN = (0, XN.g)().Ir.engine.PuN;
      const eN = new ON.e(nN);
      eN.clearColor = new uN.c(0, 0, 0, 0), eN.ambientColor = new uN.Color3(1, 1, 1);
      const FN = new VN.b("Lh", Math.PI / 2, Math.PI / 2, 1, KN.AB.Zero(), eN),
        fN = new HN.b("light", new KN.AB(-.1, 1, -.3), eN);
      return fN.diffuse = new uN.Color3(1, 1, 1), fN.specular = new uN.Color3(1, 1, 1), fN.groundColor = new uN.Color3(.5, .5, .5), eN.onBeforeCameraRenderObservable.add((() => {
        const NN = (0, XN.g)();
        NN.Sr && NN.Ir.Fq.flushWithoutCulling()
      })), CN = {
        engine: nN,
        VT: eN,
        canvas: NN,
        camera: FN
      }, CN
    }

    function vN(NN) {
      return MN[NN] ??= (0, TN.u)(NN, pN().VT, !0).catch((nN => {
        throw delete MN[NN], nN
      })), MN[NN]
    }

    function IN(NN) {
      let nN = DN.get(NN);
      return nN || (nN = GN.B[NN].loadModel(pN().VT, !1).then((NN => (NN.bJ(!1), NN)), (nN => {
        throw DN.delete(NN), nN
      })), DN.set(NN, nN)), nN
    }

    function SN(NN) {
      var nN, eN, tN;
      let {
        mobType: ON,
        variation: VN,
        animation: uN
      } = NN, HN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, hN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, gN = arguments.length > 3 ? arguments[3] : void 0;
      const JN = null !== (nN = null === HN || void 0 === HN ? void 0 : HN.size) && void 0 !== nN ? nN : 1,
        oN = null !== (eN = null === HN || void 0 === HN ? void 0 : HN.cosmetics) && void 0 !== eN ? eN : [],
        yN = null !== (tN = null === HN || void 0 === HN ? void 0 : HN.YG) && void 0 !== tN ? tN : null;
      let CN = !1,
        MN = null,
        DN = null;
      const {
        engine: SN,
        VT: kN
      } = pN(), UN = kN.onBeforeRenderObservable.add((() => {
        var NN;
        null === (NN = DN) || void 0 === NN || NN.render(SN.getDeltaTime())
      })), QN = null === yN ? null : IN(yN).catch((NN => (console.error(`Mob preview: could not load ${yN}`, NN), null)));
      return Promise.all([vN(ON), QN, iN(pN().VT, oN)]).then((NN => {
        var nN, eN, tN, iN;
        let [vN, IN, SN] = NN;
        if (CN) return;
        const kN = (0, XN.g)().Ir.Fq,
          {
            hitBoxDimensions: UN
          } = (0, fN.f)(ON),
          QN = wN.d / Math.max(UN.height, UN.width);
        if (MN = (0, TN.l)(ON, QN * JN, !0, !0), kN.setPosition(MN, hN, -UN.height * QN / 2 + (null !== (nN = null === HN || void 0 === HN ? void 0 : HN.lift) && void 0 !== nN ? nN : 0) * wN.h, 0), kN.setRotationEulerY(MN, cN), vN.meshApi instanceof bN.c && oN.length > 0) {
          for (const [NN, nN] of oN) vN.meshApi.updatePlayerCosmetic(null, MN, NN, nN, !0);
          ! function(NN, nN) {
            const eN = (0, XN.g)().Ir.Fq;
            for (const {
                attachment: VN,
                nodes: uN
              }
              of NN) {
              const NN = uN.get(VN.modelNode);
              if (!NN) {
                console.error(`Mob preview: attachment node ${VN.modelNode} not found in ${VN.modelGlb}`);
                continue
              }
              let KN = null;
              try {
                KN = (0, RN.d)(NN, `${NN.name}Worn`), (0, YN.j)(KN, VN, eN, nN)
              } catch (ON) {
                var tN;
                console.error(`Mob preview: could not wear ${VN.modelNode} of ${VN.modelGlb}`, ON), null === (tN = KN) || void 0 === tN || tN.dispose()
              }
            }
          }(SN, MN)
        } else vN.meshApi.updateVariation(MN, ON, null !== VN && void 0 !== VN ? VN : "default");
        null !== yN && null !== IN && function(NN, nN, eN, tN) {
          var ON;
          const VN = GN.B[NN],
            uN = (0, BN.g)();
          (0, BN.d)(VN, null === (ON = (0, ZN.e)(eN).meshMetadata.heldItemPositionParams) || void 0 === ON ? void 0 : ON.itemOffset, uN);
          const HN = sN.e * uN.pr.y,
            fN = uN.usesQuaternion ? uN.quaternion : KN.Quaternion.FromEulerVector(uN.rotation),
            rN = new FN.c(`${nN.name}Hand`, pN().VT);
          rN.position.bS((0, jN.d)(uN.position, fN, HN, VN.heldModelOffsetY())), rN.rotationQuaternion = fN, rN.pr.set(uN.pr.x, HN, uN.pr.z), nN.clone(`${nN.name}Held`, rN).bJ(!0);
          const dN = (0, XN.g)().Ir.Fq;
          dN.attachTransformNode(rN, tN, dN.getNamedNode(tN, "ArmRightMesh"))
        }(yN, IN, ON, MN), kN.set(MN, "aOpacity", 1);
        const lN = null !== (eN = (0, ZN.e)(ON).meshMetadata.lifeformTypeForModelOverride) && void 0 !== eN ? eN : ON;
        DN = new LN.AnimatorState, DN.thinInstMgr = kN, DN.Yq = MN, DN.nuN = kN.juN(MN, 0), DN.modelLifeformType = lN, DN.nodeNameAliases = null !== (tN = null === (iN = (0, rN.e)(lN)) || void 0 === iN ? void 0 : iN.nodeNameAliases) && void 0 !== tN ? tN : null, DN.startAnimation(uN, dN.i.Movement), null === gN || void 0 === gN || gN()
      })).catch((NN => {
        console.error(`Mob preview: could not load ${ON}`, NN)
      })), () => {
        CN = !0, kN.onBeforeRenderObservable.remove(UN), null !== MN && (0, XN.g)().Ir.Fq.delete(MN)
      }
    }

    function kN(NN) {
      let {
        mobType: nN,
        variation: eN,
        metaInfo: tN,
        tamed: ON
      } = NN, VN = !1, uN = null, KN = 0;
      const HN = (0, XN.g)(),
        FN = HN.Ir.Fq,
        fN = NN => {
          KN += yN * (NN / 1e3) % (2 * Math.PI), FN.setRotationEulerY(uN, KN)
        };
      return vN(nN).then((NN => {
        if (VN) return;
        uN = (0, TN.l)(nN, oN, !0, !0), FN.setPosition(uN, 0, -oN, 0), NN.meshApi.updateVariation(uN, nN, eN);
        const KN = {
          wool: "Sheared" !== tN,
          saddle: "Saddled" === tN,
          antlers: "Antlers" === tN,
          collar: ON
        };
        for (const [nN, eN] of Object.entries(KN)) FN.hasGroup(uN, nN) && NN.meshApi.setMeshGroupVisibility(uN, nN, eN);
        FN.set(uN, "aOpacity", 1), HN.on("renderTickBegin", fN)
      })).catch((NN => {
        console.error(`Pet preview: could not load ${nN}`, NN)
      })), () => {
        VN = !0, HN.off("renderTickBegin", fN), null !== uN && FN.delete(uN)
      }
    }
    class UN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = nN, this.remove = null;
        const {
          engine: tN,
          VT: ON,
          canvas: VN,
          camera: uN
        } = pN();
        NN.appendChild(VN), uN.fov = eN, uN.radius = wN.h / (2 * Math.tan(eN / 2)), tN.resize(), tN.runRenderLoop((() => {
          ON.render()
        }))
      }
      show(NN) {
        var nN;
        null === (nN = this.remove) || void 0 === nN || nN.call(this), this.remove = this.place(NN)
      }
      resize(NN, nN) {
        const {
          engine: eN,
          canvas: tN
        } = pN();
        tN.width = NN, tN.height = nN, eN.resize()
      }
      close() {
        var NN;
        pN().engine.stopRenderLoop(), null === (NN = this.remove) || void 0 === NN || NN.call(this), this.remove = null
      }
    }
    class QN {
      constructor(NN) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new UN(NN, (() => () => {}), .3)
      }
      show(NN) {
        NN.figures !== this.view.figures && this.preload(NN.figures), this.view = NN, this.place()
      }
      resize(NN, nN) {
        this.preview.resize(NN, nN), this.aspect = NN / nN, this.place()
      }
      close() {
        this.preview.close();
        for (const NN of this.placed) null === NN || void 0 === NN || NN.remove();
        this.placed = [], this.drawnView = null
      }
      preload(NN) {
        const nN = () => {};
        vN("NPC").catch(nN);
        for (const {
            YG: eN,
            cosmetics: tN
          }
          of NN) null !== eN && IN(eN).catch(nN), iN(pN().VT, tN).catch(nN)
      }
      place() {
        const {
          figures: NN,
          shown: nN
        } = this.view, eN = NN.map(((eN, tN) => {
          var ON;
          const VN = null !== (ON = this.placed[tN]) && void 0 !== ON ? ON : null;
          if (!nN[tN]) return null === VN || void 0 === VN || VN.remove(), null;
          const uN = (KN = (tN + .5) / NN.length, HN = this.aspect, (.5 - KN) * wN.h * HN);
          var KN, HN;
          if (null !== VN && VN.figure === eN && VN.x === uN) return VN;
          null === VN || void 0 === VN || VN.remove();
          const FN = {
            figure: eN,
            x: uN,
            placed: !1,
            remove: () => {}
          };
          return FN.remove = function(NN, nN, eN) {
            return SN({
              mobType: "NPC",
              variation: null,
              animation: NN.animation
            }, NN, nN, eN)
          }(eN, uN, (() => {
            FN.placed = !0, this.checkDrawn()
          })), FN
        }));
        for (const tN of this.placed.slice(NN.length)) null === tN || void 0 === tN || tN.remove();
        this.placed = eN, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: NN
        } = this;
        this.placed.every(((nN, eN) => !NN.shown[eN] || !0 === (null === nN || void 0 === nN ? void 0 : nN.placed))) && this.drawnView !== NN && (this.drawnView = NN, pN().VT.onAfterRenderObservable.addOnce((() => {
          var nN;
          this.view === NN && this.drawnView === NN && (null === (nN = NN.onDrawn) || void 0 === nN || nN.call(NN))
        })))
      }
    }

    function lN(NN) {
      return new UN(NN, SN)
    }

    function xN(NN) {
      return new QN(NN)
    }

    function aN(NN) {
      return new UN(NN, kN)
    }
  },
  43104: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN
    });
    var tN = eN(41377),
      ON = eN(41512),
      VN = eN(41499),
      uN = eN(41397),
      KN = eN(41385);

    function HN(NN) {
      return `\n\t\t\t\t${(0,KN.C)(NN,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, KN.E)(NN, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, KN.E)(NN, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, KN.s)(NN, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function FN(NN, nN) {
      let eN = (0, KN.Db)(NN, "skele" + (nN - 1));
      for (let ON = nN - 2; ON >= 0; ON--) eN = (0, KN.tb)(NN, `boneIdx == ${ON}`, (0, KN.Db)(NN, `skele${ON}`), eN);
      const tN = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,KN.E)(NN,"int","boneIdx",(0,KN.zb)(NN,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,KN.E)(NN,"vec3","bone",eN)}\n\t\t\t\t${(0,KN.E)(NN,"vec2","pivot",(0,KN.s)(NN,"vec2","0.0",`${(0,KN.Lb)(NN,"position")}.z`))}\n\t\t\t\t${(0,KN.gb)(NN)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${tN}));`:`positionUpdated.yz += ${tN};`}\n\t\t`
    }

    function fN(NN) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,KN.s)(NN,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const rN = {
        x: 0,
        y: 0,
        z: 0,
        Br(NN, nN) {
          return this.x = NN[nN], this.y = NN[nN + 1], this.z = NN[nN + 2], this
        }
      },
      dN = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (NN, nN) => ({
          ...(0, tN.d)("CAPE"),
          BLOXD_CAPE_BONES: `${NN}`,
          BLOXD_CAPE_MAX_Y: (0, ON.ob)(nN)
        }),
        getUniforms(NN) {
          return (0, VN.d)(function(NN) {
            const nN = [];
            for (let eN = 0; eN < NN; eN++) nN.push({
              name: `skele${eN}`,
              type: "highp vec3"
            });
            return nN
          }(this.skeleLen), "vertex", NN)
        },
        bind(NN) {
          for (let nN = 0; nN < this.skeleLen; nN++) NN.updateVector3(`skele${nN}`, rN.Br(this.skele, 3 * nN))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(NN, nN) {
          return "vertex" !== NN ? null : {
            CUSTOM_VERTEX_DEFINITIONS: HN(nN),
            CUSTOM_VERTEX_UPDATE_POSITION: FN(nN, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: fN(nN)
          }
        }
      };
    (0, uN.j)(dN)
  },
  43003: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      d: () => rN
    });
    var tN = eN(41377),
      ON = eN(41499),
      VN = eN(41385),
      uN = eN(41397);
    const KN = "bloxdTextLodBias",
      HN = [{
        name: KN,
        type: "float"
      }],
      FN = "bloxdTextSample",
      fN = {
        planes: -.5,
        boards: -.5
      },
      rN = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, tN.d)("TEXT_SAMPLER"),
        getUniforms: NN => (0, ON.d)(HN, "fragment", NN),
        bind(NN) {
          NN.updateFloat(KN, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(NN, nN) {
          if ("fragment" !== NN) return null;
          const eN = (0, VN.O)(nN, `vec4 ${FN}(sampler2D s, vec2 uv, float bias)`, `fn ${FN}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            tN = (0, VN.O)(nN, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            ON = `${(0,VN._)(nN,"vDiffuseUV")} + uvOffset`,
            uN = (0, VN.O)(nN, `${FN}(diffuseSampler, ${ON}, ${(0,VN.Db)(nN,KN)})`, `${FN}(diffuseSampler, diffuseSamplerSampler, ${ON}, ${(0,VN.Db)(nN,KN)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${eN} {\n\t\t\t\t\t${(0,VN.E)(nN,"vec4","texel",tN)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,VN.s)(nN,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,VN.s)(nN,"vec3","0.0")}, ${(0,VN.s)(nN,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, VN.H)(nN)]: `baseColor = ${uN};`
          }
        }
      };
    (0, uN.j)(rN)
  },
  45838: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CapeMaterialPlugin: () => YN,
      HueTintMaterialPlugin: () => gN,
      LifeformMaterialPlugin: () => JN,
      OverlayMaterialPlugin: () => iN
    });
    var tN = eN(45842),
      ON = eN(42226);
    class VN extends((0, tN.h)(ON.b)) {}(0, tN.l)(ON.b, VN);
    var uN = eN(41509);
    class KN extends((0, tN.h)(uN.f)) {}(0, tN.l)(uN.f, KN);
    var HN = eN(42061);
    class FN extends((0, tN.h)(HN.f)) {}(0, tN.l)(HN.f, FN);
    var fN = eN(41533),
      rN = eN(45038),
      dN = eN(41524);
    class LN extends((0, tN.h)(dN.f)) {
      constructor(NN, nN, eN) {
        super(NN, nN, eN), (0, fN.f)(NN)
      }
      dispose(NN) {
        (0, fN.h)(this._material), super.dispose(NN)
      }
    }(0, tN.l)(dN.f, LN), (0, dN.i)({
      disableUnusedSpecularTerm: tN.e,
      isLightingDisabled: NN => NN instanceof rN.StandardMaterial && NN.disableLighting
    });
    var BN = eN(43003);
    class jN extends((0, tN.h)(BN.d)) {}(0, tN.l)(BN.d, jN);
    var TN = eN(43104),
      hN = eN(41373),
      RN = eN(42329),
      XN = eN(41516);
    class YN extends((0, tN.h)(TN.d)) {}(0, tN.l)(TN.d, YN);
    class gN extends((0, tN.h)(hN.e)) {}(0, tN.l)(hN.e, gN);
    class JN extends((0, tN.h)(RN.l)) {}(0, tN.l)(RN.l, JN);
    class iN extends((0, tN.h)(XN.e)) {}(0, tN.l)(XN.e, iN)
  },
  11700: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => uN,
      h: () => KN,
      i: () => HN
    });
    var tN = eN(27);
    const ON = "touchSprintChanged";
    let VN = !0;

    function uN() {
      return VN
    }

    function KN(NN) {
      NN !== VN && (VN = NN, tN.k.dr(ON, NN))
    }

    function HN(NN, nN) {
      return null !== NN && null !== nN && NN > nN
    }
  },
  45842: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => QN,
      h: () => XN,
      l: () => WN
    });
    var tN = eN(45038),
      ON = eN(45848),
      VN = eN(45894),
      uN = eN(45852),
      KN = eN(42032),
      HN = eN(42034),
      FN = eN(42037),
      fN = eN(42045),
      rN = eN(41488),
      dN = eN(41431),
      LN = eN(41437),
      BN = eN(45861),
      jN = eN(41397),
      TN = eN(41416),
      hN = eN(41385);

    function RN(NN, nN) {
      return Object.assign((function(NN, eN, tN, ON) {
        return nN(this.featureState, NN, eN, tN, ON)
      }), {
        Xr: NN
      })
    }

    function XN(NN) {
      const nN = class extends BN.e {
          constructor(nN, eN) {
            const tN = (0, TN.lb)(nN),
              ON = tN && (0, TN.u)(tN, NN.name);
            for (var VN = arguments.length, uN = new Array(VN > 2 ? VN - 2 : 0), KN = 2; KN < VN; KN++) uN[KN - 2] = arguments[KN];
            super(nN, NN.name, NN.priority, ON ? ON.defines : NN.defines(...uN), !1), this.featureState = void 0, this.featureState = eN, this._pluginManager._addPlugin(this), this._enable(!0), (0, TN.y)(this._material, NN, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return NN.className
          }
          isCompatible(NN) {
            return NN === hN.e.GLSL || NN === hN.e.WGSL
          }
        },
        eN = (0, jN.f)(NN);
      for (const [tN, ON] of Object.entries(jN.b)) {
        const VN = NN[tN];
        if (VN) {
          const NN = eN[tN];
          Object.defineProperty(nN.prototype, ON, {
            value: RN(VN, NN),
            writable: !0,
            configurable: !0
          })
        }
      }
      return nN
    }
    class YN extends(XN(KN.c)) {}
    var gN = eN(44605),
      JN = eN(45867),
      iN = eN(45871);

    function wN(NN, nN, eN) {
      return (0, iN.d)(eN, nN.urls, (() => async function(NN, nN, eN) {
        const {
          width: tN
        } = NN[0].getSize(), ON = NN.map(((NN, eN) => {
          var ON;
          const VN = Math.round(NN.getSize().height / tN),
            uN = null === nN || void 0 === nN ? void 0 : nN[eN];
          return {
            pixels: uN && uN.byteLength === tN * tN * VN * 4 ? uN : null !== (ON = ZN.get(NN.getInternalTexture())) && void 0 !== ON ? ON : NN._readPixelsSync(),
            layers: VN
          }
        })), VN = Math.min(eN.zB().getCaps().texture2DArrayMaxLayerCount, 256), KN = (0, iN.b)(ON, tN, VN).map((NN => {
          let {
            pixels: nN,
            layers: ON
          } = NN;
          return {
            atlas: new JN.b(nN, tN, tN, ON, gN.b.TEXTUREFORMAT_RGBA, eN, !0, !1, uN.c.NEAREST_NEAREST_MIPLINEAR),
            layers: ON
          }
        }));
        return NN.forEach(((NN, nN) => {
          const tN = NN.getInternalTexture();
          ZN.has(tN) || (! function(NN, nN) {
            const eN = nN.createRawTexture(new Uint8Array(4), 1, 1, gN.b.TEXTUREFORMAT_RGBA, !1, !1, uN.c.NEAREST_SAMPLINGMODE);
            NN._hardwareTexture.release(), nN.unbindAllTextures(), eN._swapAndDie(NN, !1)
          }(tN, eN.zB()), ZN.set(tN, ON[nN].pixels))
        })), KN
      }(NN, nN.pixels, eN)))
    }
    const ZN = new WeakMap;
    var bN = eN(42054);
    class GN extends(XN(HN.g)) {
      constructor(NN, nN) {
        super(NN, nN), this.loaded = new Set, this.mirrors = void 0, this.mirrors = nN.textures.map((NN => NN.mirror)), nN.useWebGL2 && !nN.imagesPerAtlas.length && nN.textureAtlases.splice(0, nN.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((NN, nN) => {
          NN.onLoadObservable.add((NN => {
            this.setTextureArrayData(NN, nN).catch((NN => {
              console.error(`Failed to build the texture arrays, at atlas ${nN}`, NN)
            }))
          }))
        })), (0, bN.l)(nN, NN.shaderLanguage)
      }
      async setTextureArrayData(NN, nN) {
        const eN = this.featureState,
          {
            width: tN,
            height: ON
          } = NN.getSize(),
          VN = this._material.shaderLanguage;
        if (!eN.useWebGL2) return void(0, bN.f)(this._material, eN, nN, tN, Math.round(ON / tN), VN);
        if (this.loaded.add(nN), this.loaded.size < this.mirrors.length) return;
        const uN = await wN(this.mirrors, eN.sources, this._material.UW());
        (0, bN.e)(this._material, eN, uN, tN, VN)
      }
    }
    var sN = eN(45878),
      cN = eN(45083),
      oN = eN(41252),
      yN = eN(45884),
      CN = eN(45179),
      MN = eN(45069),
      DN = eN(45829),
      pN = eN(41679),
      vN = eN(45889);
    class IN extends sN.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const SN = {
      Mesh: yN.c,
      TransformNode: DN.c,
      Lr: sN.c,
      VertexBuffer: sN.d,
      BoundingInfo: cN.c,
      AB: oN.AB,
      ArenaBuffer: IN,
      SubMesh: MN.d,
      VertexData: CN.b,
      MirroredGeometry: vN.b,
      meshFromArrays: vN.e,
      plainMeshFromArrays: vN.g
    };
    (0, pN.g)(SN);
    var kN = eN(41533);
    class UN extends(XN(fN.l)) {
      constructor(NN, nN) {
        if (super(NN, nN), NN instanceof tN.StandardMaterial && nN.dirLightCount > 0) {
          const nN = NN,
            eN = nN._blockDirtyMechanism;
          nN._blockDirtyMechanism = !0, NN.disableLighting = !0, nN._blockDirtyMechanism = eN;
          const tN = (0, TN.lb)(NN);
          tN && (tN.disableLighting = !0, (0, TN.hb)(tN))
        }(0, kN.f)(NN)
      }
      dispose(NN) {
        (0, kN.h)(this._material), super.dispose(NN)
      }
    }

    function QN(NN, nN) {
      if (!(nN instanceof tN.StandardMaterial) || nN.specularTexture) return;
      const {
        r: eN,
        g: ON,
        b: VN
      } = nN.specularColor;
      0 === eN && 0 === ON && 0 === VN && (NN.SPECULARTERM = !1)
    }(0, fN.h)({
      disableUnusedSpecularTerm: QN
    });
    var lN = eN(41448),
      xN = eN(41693);
    const aN = new RegExp(`^#define ${FN.c}\\s*$`, "m");
    class PN extends(XN(FN.e)) {
      constructor(NN, nN) {
        super(NN, nN), this.SB = !1, nN.ditherOnlyWhileFading && (xN.g.add(NN), this.prewarmDitherTwins(NN))
      }
      prewarmDitherTwins(NN) {
        const nN = new WeakSet;
        NN.onEffectCreatedObservable.add((eN => {
          let {
            effect: tN,
            subMesh: ON
          } = eN;
          if (this.featureState.prewarmingDither || nN.has(tN)) return;
          nN.add(tN);
          const VN = null === ON || void 0 === ON ? void 0 : ON.getMesh();
          VN && !aN.test(tN.defines) && NN.UW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(VN) || nN.delete(tN)
          }))
        }))
      }
      prewarmDither(NN) {
        if (this.SB || NN.pC()) return !1;
        const nN = new MN.d(0, 0, 0, 0, 0, NN, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(NN, nN)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== nN.effect
      }
      dispose(NN) {
        this.SB = !0, super.dispose(NN)
      }
    }
    class EN extends(XN(rN.c)) {}
    const mN = new Map;

    function WN(NN, nN) {
      mN.set(NN, nN)
    }
    WN(KN.c, YN), WN(HN.g, GN), WN(FN.e, PN), WN(fN.l, UN), WN(rN.c, EN), (0, dN.e)({
      create: (NN, nN) => {
        const eN = new tN.StandardMaterial(NN.name, nN);
        return (0, lN.r)(NN, eN), eN.detailMap._pluginDefineNames
      },
      write: (NN, nN, eN) => {
        (0, lN.X)(NN.mirror, nN, eN)
      },
      addFeature: (NN, nN, eN) => {
        const tN = mN.get(nN.feature);
        if (!tN) throw new Error(`${nN.feature.name} has no plugin class (registerPluginClass)`);
        new tN(NN.mirror, nN.state, ...eN)
      },
      texture: (NN, nN, eN) => {
        let {
          url: tN,
          noMipmap: ON,
          invertY: VN,
          samplingMode: KN,
          data: HN,
          sets: FN
        } = eN;
        if (!HN) {
          const eN = new uN.c(tN, nN, ON, VN, KN, null, ((NN, nN) => {
            (0, LN.M)(tN, (0, LN._)(NN, nN))
          }));
          return Object.assign(eN, FN), void(0, LN.E)(NN, eN)
        }
        const fN = {},
          rN = new Promise(((NN, nN) => {
            fN.onLoad = NN, fN.onError = (NN, eN) => {
              nN(new Error(`${HN.context}: ${(null===eN||void 0===eN?void 0:eN.message)||NN||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: dN,
            bytes: BN,
            label: jN
          } = HN,
          TN = {
            noMipmap: ON,
            invertY: !1,
            samplingMode: KN,
            ...fN,
            mimeType: dN,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          hN = new uN.c(null, nN, TN);
        lN.t.set(hN, rN), Object.assign(hN, FN), hN.updateURL(tN, BN);
        const RN = hN.getInternalTexture();
        RN && (RN.label = jN), NN.uvSet = hN.coordinatesIndex, NN.matrix.set((0, lN.L)(hN)), (0, LN.E)(NN, hN)
      },
      cube: (NN, nN, eN) => {
        let {
          rootUrl: tN,
          files: VN,
          noMipmap: KN,
          luminance: HN
        } = eN;
        const {
          samplingMode: FN
        } = NN.sampler, fN = FN === (0, LN.u)(KN) ? null : () => {
          (0, lN.K)(rN, FN)
        }, rN = new ON.c(tN, nN, null, KN, VN, fN, null, (0, LN.s)(HN));
        rN.coordinatesMode = uN.c.SKYBOX_MODE, (0, LN.E)(NN, rN)
      },
      canvas: (NN, nN, eN) => {
        let {
          width: tN,
          height: ON,
          mipmaps: KN,
          samplingMode: HN,
          hasAlpha: FN = !1,
          wrap: fN = uN.c.CLAMP_ADDRESSMODE
        } = eN;
        const rN = new VN.d(nN, {
          width: tN,
          height: ON
        }, NN, KN, HN);
        rN.hasAlpha = FN, rN.wrapU = fN, rN.wrapV = fN;
        const dN = (0, lN.A)(rN);
        return (0, lN.C)(dN, rN), dN
      }
    })
  },
  45889: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      e: () => rN,
      g: () => dN
    });
    var tN = eN(45878),
      ON = eN(44833),
      VN = eN(45083),
      uN = eN(45187),
      KN = eN(45884),
      HN = eN(45179),
      FN = eN(41577);
    class fN extends uN.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (NN, nN) => {
          this.releaseUnlessInstanced(nN)
        }, this.onLinked = null
      }
      link(NN) {
        var nN;
        (0, FN.n)(NN), this.model = NN, null === (nN = this.onLinked) || void 0 === nN || nN.call(this, NN)
      }
      relink() {
        this.release();
        const NN = [];
        for (const ON of Object.values(this._vertexBuffers))
          if (!ON.getIsInstanced()) {
            const {
              byteOffset: nN,
              byteStride: eN,
              type: tN,
              normalized: VN
            } = ON;
            NN.push({
              kind: ON.getKind(),
              data: ON.getData(),
              offset: nN,
              stride: eN,
              components: ON.getSize(),
              glType: tN,
              isNormalized: VN
            })
          } const nN = this._indices.length ? this._indices : null,
          {
            minimum: eN,
            maximum: tN
          } = this.extend;
        this.link(new FN.e(NN, nN, this.getTotalVertices(), new Float64Array(eN.muN()), new Float64Array(tN.muN())))
      }
      copy(NN) {
        if (!this.model) return super.copy(NN);
        const nN = new fN(NN, this.UW()),
          eN = this.WuN(void 0, !0);
        eN && nN.setIndices(eN);
        let uN = !1;
        for (const VN in this._vertexBuffers) {
          const NN = this._vertexBuffers[VN],
            eN = NN.getData();
          if (!eN) continue;
          const KN = NN.getSize(),
            {
              type: HN,
              byteOffset: FN,
              byteStride: fN,
              normalized: rN
            } = NN;
          uN ||= NN.isUpdatable();
          const dN = NN.getIsInstanced() ? (eN instanceof Array ? 4 * eN.length : eN.byteLength) / fN : this.getTotalVertices(),
            LN = (0, ON.v)(eN, KN, HN, FN, fN, dN, !0),
            BN = {
              updatable: NN.isUpdatable(),
              stride: KN,
              type: HN,
              normalized: rN,
              takeBufferOwnership: !0,
              instanced: NN.getIsInstanced()
            };
          nN.setVerticesBuffer(new tN.d(this.zB(), LN, VN, BN), dN)
        }
        return nN._updatable = uN, nN._boundingInfo = new VN.c(this.extend.minimum, this.extend.maximum), nN.relink(), nN
      }
      static mergeMeshes(NN, nN, eN, tN, ON, VN) {
        const HN = NN[0].UW(),
          FN = new KN.c(NN[0].name + "_merged", HN),
          rN = new fN(uN.c.RandomId(), HN, void 0, !1, FN);
        try {
          if (!KN.c.MergeMeshes(NN, nN, eN, FN, ON, VN)) return FN.dispose(), null
        } catch (dN) {
          throw FN.dispose(), dN
        }
        return rN.relink(), FN
      }
      removeVerticesData(NN) {
        this.releaseUnlessInstanced(NN), super.removeVerticesData(NN)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(NN) {
        var nN;
        NN && null !== (nN = this.getVertexBuffer(NN)) && void 0 !== nN && nN.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, FN.v)(this.model), this.model = null)
      }
    }

    function rN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KN.c(NN, eN);
      const ON = (0, FN.l)(nN),
        {
          positions: VN,
          normals: rN,
          uvs: dN,
          indices: LN,
          named: BN = {}
        } = nN,
        jN = new HN.b;
      jN.positions = VN, jN.normals = null !== rN && void 0 !== rN ? rN : null, jN.uvs = null !== dN && void 0 !== dN ? dN : null, jN.indices = LN;
      const TN = new fN(uN.c.RandomId(), eN, jN, !1, tN);
      for (const {
          kind: uN,
          components: KN
        }
        of ON.vertexAttributes) uN in BN && tN.setVerticesData(uN, BN[uN], !1, KN);
      return TN.link(ON), tN
    }

    function dN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ON = new KN.c(NN, eN),
        {
          positions: VN,
          normals: uN,
          uvs: FN,
          indices: fN
        } = nN;
      return Object.assign(new HN.b, {
        positions: VN,
        normals: uN,
        uvs: FN,
        indices: fN
      }).applyToMesh(ON, tN), ON
    }
  },
  45871: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      const tN = nN * nN * 4,
        ON = NN[0].layers,
        VN = ON * (NN.length - 1) + NN[NN.length - 1].layers,
        uN = new Uint8Array(VN * tN);
      NN.forEach(((nN, eN) => {
        const VN = eN + 1 < NN.length ? Math.min(nN.layers, ON) : nN.layers;
        uN.set(new Uint8Array(nN.pixels.buffer, nN.pixels.byteOffset, VN * tN), eN * ON * tN)
      }));
      const KN = Math.max(1, Math.min(VN, eN || VN));
      if (KN === VN) return [{
        pixels: uN,
        layers: VN
      }];
      const HN = [];
      for (let FN = 0; FN < VN; FN += KN) {
        const NN = Math.min(VN, FN + KN);
        HN.push({
          pixels: uN.slice(FN * tN, NN * tN),
          layers: NN - FN
        })
      }
      return HN
    }
    eN.d(nN, {
      b: () => tN,
      d: () => VN
    });
    const ON = new WeakMap;

    function VN(NN, nN, eN) {
      var tN, VN;
      const uN = null !== (tN = ON.get(NN)) && void 0 !== tN ? tN : new Map;
      ON.set(NN, uN);
      const KN = null !== (VN = uN.get(nN[0])) && void 0 !== VN ? VN : [];
      uN.set(nN[0], KN);
      const HN = KN.find((NN => NN.urls.length === nN.length && NN.urls.every(((NN, eN) => NN === nN[eN]))));
      if (HN) return HN.built;
      const FN = {
        urls: [...nN],
        built: eN()
      };
      return KN.push(FN), FN.built.catch((() => {
        KN.splice(KN.indexOf(FN), 1)
      })), FN.built
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);