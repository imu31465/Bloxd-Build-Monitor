export const id = 184;
export const ids = [184];
export const modules = {
  10575: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      f: () => ZU,
      i: () => TU,
      k: () => nU,
      n: () => MU,
      o: () => PU
    });
    var qU = yU(28),
      RU = yU(2431),
      DU = yU(1760),
      VU = yU(1744);
    const kU = UU => {
        var oU, yU;
        return (0, VU.n)() && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getGlyphForNoaAction(UU)) && void 0 !== oU ? oU : null
      },
      MU = "controllerGlyph:",
      ZU = UU => {
        var oU, yU;
        return null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconName(UU)) && void 0 !== oU ? oU : `${MU}xbox/${UU}`
      },
      nU = UU => UU.startsWith(MU),
      TU = UU => {
        var oU, yU;
        return nU(UU) && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconUrl(UU)) && void 0 !== oU ? oU : null
      },
      hU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", VU.e, RU.f, RU.e],
      PU = UU => {
        const oU = hU.map((oU => qU.m.subscribe(oU, UU)));
        return () => {
          for (const UU of oU) qU.m.unsubscribe(UU)
        }
      }
  },
  44475: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => PU,
      e: () => ZU,
      i: () => TU,
      m: () => nU,
      n: () => hU
    });
    var qU = yU(1477),
      RU = yU(3444),
      DU = yU(40062),
      VU = yU(40425);
    class kU {
      constructor(UU, oU) {
        this.pose = UU, this.nodes = void 0, this.nodes = UU.boneNames.map((UU => oU.get(UU)))
      }
      write(UU) {
        this.pose.pose(UU), (0, VU.q)(this.pose, this.nodes)
      }
    }

    function MU(UU) {
      UU.unfreezeWorldMatrix();
      for (const oU of UU.getChildren()) MU(oU)
    }
    async function ZU(UU, oU, yU, qU) {
      let {
        keepTransforms: RU,
        backFaceCulling: VU
      } = qU;
      const kU = await (0, DU.l)(oU, UU),
        ZU = (0, DU.g)(null !== yU && void 0 !== yU ? yU : oU, UU, void 0, VU);
      (0, DU.p)(kU, ZU, {
        keepTransforms: RU,
        backFaceCulling: VU,
        onProcessedMesh: oU => {
          UU.vVU(oU, !1), oU.isVisible = !1
        }
      });
      for (const DU of kU.rootNodes) MU(DU);
      return kU
    }

    function nU(UU, oU) {
      for (const yU of [UU, ...UU.getChildMeshes()]) "isVisible" in yU && (yU.isVisible = oU)
    }

    function TU(UU) {
      const oU = new Map;
      for (const yU of UU.getNodes()) oU.set(yU.name, yU);
      return oU
    }

    function hU(UU, oU, yU, qU) {
      nU(UU, !0), (0, DU.u)(UU, oU.overlayColour), yU.attachTransformNode(UU, qU, yU.getNamedNode(qU, oU.destNode))
    }
    class PU {
      constructor(UU, oU, yU) {
        this.kC = UU, this.thinInstMgr = oU, this.W8 = yU, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(UU, oU, yU) {
        const qU = (0, DU.k)(UU, oU);
        return qU in this.modelCache || (this.modelCache[qU] = (async () => {
          try {
            const qU = TU(await ZU(this.kC, UU, oU, {
                keepTransforms: void 0 !== yU,
                backFaceCulling: !1
              })),
              RU = void 0 === yU ? null : (0, VU.o)(yU, (UU => {
                const oU = qU.get(UU);
                return oU ? (0, VU.m)(oU) : null
              }));
            return {
              nodesByName: qU,
              bones: null === RU ? null : new kU(RU, qU)
            }
          } catch (RU) {
            throw delete this.modelCache[qU], console.error(`Failed to load preview attachment ${qU}:`, RU), RU
          }
        })()), this.modelCache[qU]
      }
      async update(UU, oU) {
        var yU;
        const {
          thinInstMgr: DU,
          W8: VU
        } = this;
        this.cosmeticNames[UU] = oU;
        const kU = this.attachmentsByType[UU];
        if (kU)
          for (const {
              mesh: RU,
              destNode: ZU,
              bones: TU
            }
            of kU) {
            null !== TU && (0, qU.$)(this.shownBones, TU), nU(RU, !1);
            const UU = DU.getNamedNode(VU, ZU);
            DU.detachTransformNodeIfFound(RU, VU, UU)
          }
        this.attachmentsByType[UU] = [];
        const MU = (0, RU.o)(UU, oU);
        if (null !== MU && void 0 !== MU && null !== (yU = MU.attachments) && void 0 !== yU && yU.length)
          for (const qU of MU.attachments) {
            let yU;
            try {
              yU = await this.loadModel(qU.modelGlb, qU.texture, qU.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[UU] !== oU) return;
            const RU = yU.nodesByName.get(qU.modelNode);
            RU ? (hU(RU, qU, DU, VU), this.attachmentsByType[UU].push({
              mesh: RU,
              destNode: qU.destNode,
              bones: yU.bones
            }), null !== yU.bones && this.shownBones.push(yU.bones)) : console.error(`Preview attachment node ${qU.modelNode} not found in ${qU.modelGlb}`)
          }
      }
      writePoses(UU) {
        for (const oU of this.shownBones) oU.write(UU)
      }
    }
  },
  44542: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      openCharacterPreview: () => Jo
    });
    var qU = yU(41039),
      RU = yU(2794),
      DU = yU(718),
      VU = yU(40044),
      kU = yU(3453),
      MU = yU(40036),
      ZU = yU(43215),
      nU = yU(43468),
      TU = yU(44446),
      hU = yU(39972),
      PU = yU(43623),
      pU = yU(40080),
      mU = yU(43636),
      CU = yU(44497),
      wU = yU(39965),
      KU = yU(44475),
      FU = yU(44469),
      eU = yU(40151),
      lU = yU(41731),
      sU = yU(42124),
      rU = yU(42153),
      aU = yU(42165),
      OU = yU(42131),
      JU = yU(5001),
      GU = yU(40425);
    const YU = [0, 1, 0];
    class QU {
      constructor(UU) {
        this.node = UU, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const oU of UU.getChildTransformNodes()) this.nodesByName.set(oU.name, oU), this.rests.set(oU.name, (0, GU.m)(oU))
      }
      play(UU, oU) {
        const yU = this.clip(UU);
        yU && (yU.pose.pose(oU), (0, GU.q)(yU.pose, yU.nodes))
      }
      clip(UU) {
        let oU = this.clips.get(UU);
        if (void 0 === oU) {
          const yU = (0, GU.o)(UU, (UU => {
            var oU;
            return null !== (oU = this.rests.get(UU)) && void 0 !== oU ? oU : null
          }));
          oU = yU && {
            pose: yU,
            nodes: yU.boneNames.map((UU => this.nodesByName.get(UU)))
          }, this.clips.set(UU, oU)
        }
        return oU
      }
    }

    function AU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new hU.cp(UU[0] * oU, UU[1] * oU, UU[2] * oU)
    }
    class HU {
      constructor(UU, oU) {
        this.kC = UU, this.scale = oU, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(UU) {
        var oU;
        this.petName = UU, null === (oU = this.shownPet) || void 0 === oU || oU.node.KJ(!1), this.shownPet = null;
        const yU = (0, sU.g)(UU);
        if (!yU) return;
        let qU;
        try {
          qU = await this.petNode(yU.model)
        } catch {
          return
        }
        this.petName === UU && (qU.node.KJ(!0), this.shownPet = qU)
      }
      setAura(UU) {
        const oU = (0, sU.c)(UU);
        return UU === this.auraName && oU === this.auraTuning || (this.auraName = UU, this.auraTuning = oU, this.auraDrawn = this.showAura(UU, oU)), this.auraDrawn
      }
      async showAura(UU, oU) {
        var yU, qU, RU;
        const DU = ++this.auraSeq;
        if (null === (yU = this.aura) || void 0 === yU || yU.dispose(!1), this.aura = null, !oU) return;
        const VU = await (0, lU.j)().catch((oU => (console.error(`Couldn't load the preview's particles for ${UU}:`, oU), null)));
        if (!VU || DU !== this.auraSeq) return;
        const {
          scale: kU
        } = this, {
          opts: MU,
          half: ZU
        } = (0, aU.c)(oU), nU = VU(this.kC, `aura|${UU}`, MU.capacity), TU = this.particleTexture(oU.particles.texture);
        nU.texture = TU, (0, OU.e)(nU, {
          ...MU,
          minSize: MU.minSize * kU,
          maxSize: MU.maxSize * kU,
          minEmitPower: MU.minEmitPower * kU,
          maxEmitPower: MU.maxEmitPower * kU,
          gravity: MU.gravity && [MU.gravity[0] * kU, MU.gravity[1] * kU, MU.gravity[2] * kU]
        }), nU.emitRate = MU.emitRate, nU.createBoxEmitter(AU(null !== (qU = MU.dir1) && void 0 !== qU ? qU : YU), AU(null !== (RU = MU.dir2) && void 0 !== RU ? RU : YU), AU(ZU, -kU), AU(ZU, kU));
        const [PU, pU, mU] = oU.offset;
        nU.emitter = new hU.cp(PU * kU, (pU - 1) * kU, mU * kU), nU.start(), this.aura = nU;
        const CU = TU.mirror;
        CU.isReady() || CU.loadingError || await new Promise((oU => {
          CU.onLoadObservable.addOnce((() => {
            oU()
          })), CU.getInternalTexture().onErrorObservable.addOnce((yU => {
            let {
              message: qU
            } = yU;
            console.error(`Preview aura ${UU}'s texture failed to load: ${qU}`), oU()
          }))
        }))
      }
      writePose(UU) {
        var oU;
        if (!this.shownPet) return;
        const yU = (0, sU.g)(this.petName),
          {
            scale: qU
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, yU);
        const [RU, DU, VU] = yU.followOffset, {
          node: kU
        } = this.shownPet;
        kU.position.set(RU * qU, (DU + (0, rU.h)(yU, UU) - 1) * qU, VU * qU), kU.rotation.y = yU.yawOffset, kU.AT.jyU(yU.scale * qU), null !== (oU = yU.clips) && void 0 !== oU && oU.fly && this.shownPet.play(yU.clips.fly, UU)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(UU, oU) {
        var yU, qU, RU;
        const {
          node: DU
        } = UU;
        DU.position.jyU(0), DU.rotation.y = oU.yawOffset, DU.AT.jyU(1);
        const VU = null !== (yU = null === (qU = oU.clips) || void 0 === qU ? void 0 : qU.perch) && void 0 !== yU ? yU : null === (RU = oU.clips) || void 0 === RU ? void 0 : RU.fly;
        VU && UU.play(VU, 0);
        const {
          min: kU,
          max: MU
        } = DU.getHierarchyBoundingVectors(!0), ZU = 2 * this.scale / (MU.y - kU.y);
        DU.AT.jyU(ZU), DU.position.set(-(kU.x + MU.x) / 2 * ZU, -(kU.y + MU.y) / 2 * ZU, -(kU.z + MU.z) / 2 * ZU)
      }
      petNode(UU) {
        let oU = this.petNodes.get(UU);
        return oU || (oU = (0, KU.e)(this.kC, UU, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((oU => {
          const yU = new FU.d(`pet|${UU}`, this.kC);
          yU.KJ(!1);
          for (const UU of oU.rootNodes) UU.parent = yU, (0, KU.m)(UU, !0);
          return new QU(yU)
        }), (oU => {
          throw this.petNodes.delete(UU), console.error(`Failed to load preview pet ${UU}:`, oU), oU
        })), this.petNodes.set(UU, oU)), oU
      }
      particleTexture(UU) {
        let oU = this.particleTextures.get(UU);
        return oU || (oU = (0, eU.p)(this.kC, (0, JU.e)(UU)), this.particleTextures.set(UU, oU)), oU
      }
    }
    var bU = yU(43778),
      xU = yU(43790),
      NU = yU(43807);

    function zU(UU) {
      const oU = [],
        yU = [],
        qU = [],
        RU = [],
        DU = void 0 !== UU.width ? UU.width : void 0 !== UU.size ? UU.size : 1,
        VU = void 0 !== UU.height ? UU.height : void 0 !== UU.size ? UU.size : 1,
        kU = 0 === UU.sideOrientation ? 0 : UU.sideOrientation || xU.e.DEFAULTSIDE,
        MU = DU / 2,
        ZU = VU / 2;
      yU.push(-MU, -ZU, 0), qU.push(0, 0, -1), RU.push(0, NU.d ? 1 : 0), yU.push(MU, -ZU, 0), qU.push(0, 0, -1), RU.push(1, NU.d ? 1 : 0), yU.push(MU, ZU, 0), qU.push(0, 0, -1), RU.push(1, NU.d ? 0 : 1), yU.push(-MU, ZU, 0), qU.push(0, 0, -1), RU.push(0, NU.d ? 0 : 1), oU.push(0), oU.push(1), oU.push(2), oU.push(0), oU.push(2), oU.push(3), xU.e._ComputeSides(kU, yU, oU, qU, RU, UU.frontUVs, UU.backUVs);
      const nU = new xU.e;
      return nU.indices = oU, nU.positions = yU, nU.normals = qU, nU.uvs = RU, nU
    }

    function vU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const qU = new bU.b(UU, yU);
      oU.sideOrientation = bU.b._GetDefaultSideOrientation(oU.sideOrientation), qU._originalBuilderSideOrientation = oU.sideOrientation;
      return zU(oU).applyToMesh(qU, oU.updatable), oU.sourcePlane && (qU.translate(oU.sourcePlane.normal, -oU.sourcePlane.d), qU.setDirection(oU.sourcePlane.normal.scale(-1))), qU
    }
    let tU = !1;
    tU || (tU = !0, xU.e.CreatePlane = zU, bU.b.CreatePlane = (UU, oU, yU, qU, RU) => vU(UU, {
      size: oU,
      width: oU,
      height: oU,
      sideOrientation: RU,
      updatable: qU
    }, yU));
    var gU = yU(44540),
      LU = yU(44529),
      IU = yU(38678),
      BU = yU(38696),
      jU = yU(38765),
      SU = yU(41855),
      dU = yU(41869),
      uU = yU(41862);
    class XU {
      constructor(UU, oU) {
        this.scale = oU, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new gU.d("previewNametag", this.canvas, UU, !1, CU.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const yU = new mU.StandardMaterial("previewNametag", UU);
        yU.diffuseTexture = this.texture, yU.useAlphaFromDiffuseTexture = !0, yU.emissiveColor = pU.Color3.White(), yU.disableLighting = !0, this.plane = vU("previewNametag", {
          size: 1
        }, UU), this.plane.material = yU, this.plane.billboardMode = LU.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = uU.b, this.plane.ZC = !1, this.plane.KJ(!1)
      }
      set(UU) {
        var oU;
        if (UU !== this.shown) {
          if (this.shown = UU, null === (oU = this.stopRedrawing) || void 0 === oU || oU.call(this), this.stopRedrawing = null, null === UU || void 0 === UU || !UU.name) return this.heightPx = 0, void this.plane.KJ(!1);
          jU.k.untilLoadedFor(UU.name).then((() => {
            this.shown === UU && (this.draw(UU), this.stopRedrawing = (0, jU.j)((() => {
              this.draw(UU)
            })))
          }))
        }
      }
      update(UU, oU) {
        if (0 === this.heightPx) return;
        const yU = -this.scale,
          qU = dU.e + oU,
          RU = qU * this.scale + yU,
          DU = UU.position,
          VU = Math.hypot(DU.x, DU.y - RU, DU.z) / this.scale,
          kU = 2 * VU * Math.tan(UU.fov / 2) * UU.Ep().getAspectRatio(UU),
          MU = Math.min((0, dU.g)(VU), .9 * kU / (SU.c.TEXT_PLANE_RATIO * this.widthPx)),
          ZU = MU * SU.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, yU + (qU + .5 * ZU - .05) * this.scale, 0);
        const nU = MU * SU.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.AT.set(nU * this.widthPx, nU * this.heightPx, 1)
      }
      draw(UU) {
        const oU = (0, IU.d)(this.canvas),
          yU = (0, BU.e)({
            name: UU.name,
            ranks: UU.ranks,
            colour: UU.nameColour,
            mesh: !0
          }, oU, jU.q);
        if (null === yU) return this.heightPx = 0, void this.plane.KJ(!1);
        this.texture.scaleTo(Math.ceil(2 * yU.width), Math.ceil(2 * yU.height)), oU.scale(2, 2), yU.draw(oU), this.texture.update(), this.widthPx = yU.width, this.heightPx = yU.height, this.plane.KJ(!0)
      }
    }
    var EU = yU(236),
      WU = yU(42159);
    const cU = dU.e - .05;
    class iU {
      constructor(UU, oU, yU) {
        this.camera = UU, this.scale = oU, this.pitch = yU, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(UU, oU) {
        this.worn.set(UU, oU), this.raise()
      }
      setFits(UU) {
        this.fits = UU, this.raise()
      }
      orbit(UU) {
        this.raiseTo(0), UU(), this.raise()
      }
      raise() {
        let UU = 0;
        for (const [yU, qU] of this.worn) {
          var oU;
          UU = Math.max(UU, null !== (oU = (0, EU.e)(WU.d[yU], qU)) && void 0 !== oU ? oU : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, UU / 64 + .1 - cU) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(UU) {
        const {
          fov: oU
        } = this.camera, yU = this.pitch, qU = UU => Math.cos(yU) + Math.sin(yU) * Math.tan(yU - Math.PI / 2 + UU), RU = (UU - this.applied) / (qU(oU / 2) - qU(-oU / 2));
        this.camera.radius += RU, this.camera.target.y -= RU * qU(-oU / 2), this.applied = UU
      }
    }
    var fU = yU(40055),
      Uo = (yU(44479), yU(43862), yU(44484), yU(36505)),
      oo = yU(38664),
      yo = yU(44544);
    let qo, Ro, Do, Vo, ko, Mo, Zo, no, To, ho, Po, po, mo;
    const Co = 8.33,
      wo = document.createElement("canvas");
    async function Ko() {
      await new Promise((UU => {
        setTimeout((() => {
          UU()
        }), 100)
      }))
    }
    wo.classList.add("CharCustomisationPreviewCanvas");
    const Fo = {};

    function eo(UU, oU) {
      if (!Vo) return;
      const VU = (0, RU.g)();
      if (VU.dL(!1), qU.e.Player.meshApi.updatePlayerCosmetic(VU.zW, Zo, UU, oU, !0), po.wear(UU, oU), "cape" === UU)
        if (oU === DU.c) ko.KJ(!1);
        else {
          ko.KJ(!0);
          ko.material.diffuseTexture = new CU.c(yU(41808)(`./cape_${oU}.png`), ko.iW(), {
            invertY: !1,
            samplingMode: CU.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === UU ? Fo.pet = ho.setPet(oU) : "aura" === UU ? Fo.aura = ho.setAura(oU) : Fo[UU] = To.update(UU, oU)
    }

    function so(UU, oU) {
      const [yU, qU] = (0, oo.e)(UU, oU, window.devicePixelRatio);
      qo.setSize(Math.max(yU, Math.floor(UU)), Math.max(qU, Math.floor(oU)))
    }
    let ro = 0;
    class ao {
      constructor(UU, oU) {
        var yU;
        this.framing = oU, this.ready = mo, this.dev = {
          canvas: () => wo,
          captureFrame: UU => (0, yo.b)((() => this.closed ? null : wo), (UU => {
            const oU = Do.onAfterRenderObservable.addOnce(UU);
            return () => {
              Do.onAfterRenderObservable.remove(oU)
            }
          }), UU),
          isolateHead(UU) {
            const oU = Mo.getNodeNames(Zo);
            for (let yU = 0; yU < oU.length; yU++) "HeadMesh" !== oU[yU] && "__root__" !== oU[yU] && "TorsoNode" !== oU[yU] && Mo.setNodeEnabled(Zo, yU, !1);
            if (UU) {
              const UU = Mo.getNamedNode(Zo, "HeadMesh");
              Mo.setNodeDisableColorWrite(Zo, UU, !0, (UU => {
                const oU = new mU.StandardMaterial(`${UU.name}_depthOnly`, UU.iW());
                return oU.disableColorWrite = !0, oU
              }))
            }
            Mo.setPosition(Zo, 0, -12, 0), Po.set(null), eo("pet", "pet_none"), eo("aura", "aura_none")
          },
          fitOutfit: UU => {
            po.setFits(UU && "player" === this.framing)
          },
          isolatePet() {
            const UU = Mo.getNodeNames(Zo).length;
            for (let oU = 0; oU < UU; oU++) Mo.setNodeEnabled(Zo, oU, !1);
            ko.KJ(!1), eo("aura", "aura_none"), Po.set(null), ho.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (yU = Po) || void 0 === yU || yU.set(null);
        const qU = UU.getBoundingClientRect();
        so(qU.width, qU.height), ro++, qo.stopRenderLoop(), qo.runRenderLoop((() => {
          var UU, oU, yU, qU;
          null === (UU = no) || void 0 === UU || UU.render(qo.getDeltaTime());
          const RU = performance.now() / 1e3;
          null === (oU = To) || void 0 === oU || oU.writePoses(RU), null === (yU = ho) || void 0 === yU || yU.writePose(RU), null === (qU = Po) || void 0 === qU || qU.update(Ro, po.rise), Do.render()
        }))
      }
      isReady() {
        return !!Vo
      }
      setCosmetic(UU, oU) {
        eo(UU, oU)
      }
      setNametag(UU) {
        var oU;
        null === (oU = Po) || void 0 === oU || oU.set(UU)
      }
      playEmote(UU) {
        if (!no) return;
        if (!UU) return void no.stopAnimation(MU.f.Emote);
        const oU = (0, VU.h)((0, kU.h)(UU).animation);
        no.startAnimation(oU, MU.f.Emote, 0, kU.b)
      }
      async untilDrawn(UU) {
        if (await Ko(), "cape" === UU && ko) {
          const UU = ko.material,
            oU = null === UU || void 0 === UU ? void 0 : UU.diffuseTexture;
          oU && !oU.isReady() && (await new Promise((UU => {
            oU.onLoadObservable.addOnce((() => {
              UU()
            }))
          })), await Ko())
        }
        Fo[UU] && (await Fo[UU], await Ko()), await Do.whenReadyAsync(), await new Promise((UU => {
          Do.onAfterRenderObservable.addOnce((() => {
            UU()
          }))
        }))
      }
      setOrbit(UU) {
        Oo(UU)
      }
      resetCamera() {
        Ro.inertialAlphaOffset = 0, Ro.inertialBetaOffset = 0, Ro.inertialRadiusOffset = 0, po.setFits("player" === this.framing), Oo(Uo.c[this.framing])
      }
      resize(UU, oU) {
        so(UU, oU)
      }
      close() {
        var UU;
        this.closed || (this.closed = !0, ro--, 0 === ro && (qo.stopRenderLoop(), null === (UU = Po) || void 0 === UU || UU.set(null)))
      }
    }

    function Oo(UU) {
      let {
        yaw: oU,
        pitch: yU,
        radius: qU,
        target: RU
      } = UU;
      po.orbit((() => {
        Ro.alpha = oU, Ro.beta = yU, qU && (Ro.radius = qU), RU && Ro.target.set(RU[0], RU[1], RU[2])
      }))
    }

    function Jo(UU, oU) {
      return UU.appendChild(wo), qo || function() {
        qo = new ZU.b(wo, !0, {
          preserveDrawingBuffer: !0
        });
        const UU = (0, RU.g)();
        qo.tVU = UU.bT.engine.tVU, Do = new nU.b(qo), Do.clearColor = new pU.c(0, 0, 0, 0), Do.ambientColor = new pU.Color3(1, 1, 1), Ro = new TU.e("mw", 0, 0, 1, hU.cp.Zero(), Do), Ro.attachControl(wo, !0), Ro.panningSensibility = 0, po = new iU(Ro, Co, Uo.c.player.pitch), mo = (0, qU.A)("Player", Do, !0).then((oU => {
          Vo = oU.meshApi, ko = oU.capeMesh, Mo = UU.bT.K8, Zo = (0, qU.n)("Player", Co, !0, !0), Mo.setPosition(Zo, 0, -Co, 0);
          const yU = Mo.getNamedNode(Zo, "BodyMesh");
          Mo.attachTransformNode(ko, Zo, yU), Mo.set(Zo, "aOpacity", 1), Mo.h_(Zo, "aOpacity", 1), To = new KU.b(Do, Mo, Zo), ho = new HU(Do, Co), Po = new XU(Do, Co), no = new wU.AnimatorState, no.Lh = UU, no.thinInstMgr = Mo, no.W8 = Zo, no.fDU = Mo.PVU(Zo, 0), no.modelLifeformType = "Player", no.nodeNameAliases = (0, fU.e)("Player").nodeNameAliases;
          const RU = ko.n_().boundingBox;
          ko.position.y = ((24 - RU.maximum.y + RU.minimum.y) / 2 - 1 / 32) / Co, ko.position.z = -1 / Co, ko.rotationQuaternion = null;
          const DU = Math.PI / 18,
            VU = RU.maximum.y / Co;
          ko.rotation.x = DU;
          const kU = Math.cos(DU),
            MU = Math.sin(DU);
          ko.position.y += VU * (1 - kU) + 0 * MU, ko.position.z -= VU * MU + 0 * (1 - kU);
          const ZU = new mU.StandardMaterial("capeMaterial", ko.iW());
          ko.material = ZU;
          const nU = new pU.Color3(1, 1, 1);
          ZU.diffuseColor = new pU.Color3, ZU.specularColor = new pU.Color3, ZU.emissiveColor = new pU.Color3, ZU.ambientColor = new pU.Color3, nU.scaleToRef(.43, ZU.diffuseColor), nU.scaleToRef(1.75, ZU.ambientColor), ZU.freeze();
          const TU = new PU.d("light", new hU.cp(-.1, 1, -.3), Do);
          TU.diffuse = new pU.Color3(1, 1, 1), TU.specular = new pU.Color3(1, 1, 1), TU.groundColor = new pU.Color3(.5, .5, .5)
        }))
      }(), new ao(UU, oU)
    }
  },
  44484: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      CapeMaterialPlugin: () => eU,
      HueTintMaterialPlugin: () => lU,
      LifeformMaterialPlugin: () => sU,
      OverlayMaterialPlugin: () => rU
    });
    var qU = yU(44490),
      RU = yU(40955);
    class DU extends((0, qU.i)(RU.e)) {}(0, qU.k)(RU.e, DU);
    var VU = yU(40214);
    class kU extends((0, qU.i)(VU.h)) {}(0, qU.k)(VU.h, kU);
    var MU = yU(40764);
    class ZU extends((0, qU.i)(MU.e)) {}(0, qU.k)(MU.e, ZU);
    var nU = yU(40229),
      TU = yU(43636),
      hU = yU(40227);
    class PU extends((0, qU.i)(hU.i)) {
      constructor(UU, oU, yU) {
        super(UU, oU, yU), (0, nU.i)(UU)
      }
      dispose(UU) {
        (0, nU.k)(this._material), super.dispose(UU)
      }
    }(0, qU.k)(hU.i, PU), (0, hU.l)({
      disableUnusedSpecularTerm: qU.e,
      isLightingDisabled: UU => UU instanceof TU.StandardMaterial && UU.disableLighting
    });
    var pU = yU(41689);
    class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
    var CU = yU(41806),
      wU = yU(40093),
      KU = yU(41080),
      FU = yU(40225);
    class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
    class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
    class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
    class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
  },
  36362: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU
    });
    var qU = yU(1573);

    function RU() {
      var UU, oU;
      return null !== (UU = null === (oU = screen.orientation) || void 0 === oU ? void 0 : oU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const DU = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && RU() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = RU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, qU.jm)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const UU of this.resizers) UU()
          }
        }), 1e3)
      }
      heldSizer(UU) {
        let oU = !1;
        return () => {
          if (oU && this.isHeld()) return null;
          const yU = UU();
          return oU ||= null !== yU, yU
        }
      }
      onRelease(UU) {
        return this.resizers.add(UU), () => {
          this.resizers.delete(UU)
        }
      }
    }
  },
  38678: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, oU).getContext("2d", yU);
      const qU = document.createElement("canvas");
      return qU.width = UU, qU.height = oU, qU.getContext("2d", yU)
    }

    function RU(UU, oU) {
      return UU.getContext("2d", oU)
    }
    yU.d(oU, {
      d: () => RU,
      f: () => qU
    })
  },
  44544: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      return new Promise((qU => {
        const RU = setTimeout((() => {
            DU(), qU(null)
          }), yU),
          DU = oU((() => {
            clearTimeout(RU);
            const oU = UU();
            qU(null === oU ? null : function(UU) {
              if (0 === UU.width || 0 === UU.height) return null;
              const oU = document.createElement("canvas");
              oU.width = UU.width, oU.height = UU.height;
              const yU = oU.getContext("2d");
              return yU ? (yU.drawImage(UU, 0, 0), oU) : null
            }(oU))
          }))
      }))
    }
    yU.d(oU, {
      b: () => qU
    })
  },
  38664: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => qU,
      e: () => DU
    });
    const qU = 4e5,
      RU = 2;

    function DU(UU, oU, yU) {
      let [DU, VU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, oU], kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU, MU = Math.min(Number.isFinite(yU) && yU > 0 ? yU : 1, RU);
      const ZU = Math.max(0, DU, UU) * Math.max(0, VU, oU) * MU * MU;
      return ZU > kU && (MU *= Math.sqrt(kU / ZU)), [Math.max(1, Math.floor(Math.max(0, UU) * MU)), Math.max(1, Math.floor(Math.max(0, oU) * MU))]
    }
  },
  10633: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU,
      g: () => VU,
      i: () => kU,
      m: () => MU
    });
    var qU = yU(28);
    const RU = "touchSprintChanged";
    let DU = !0;

    function VU() {
      return DU
    }

    function kU(UU) {
      UU !== DU && (DU = UU, qU.m.MT(RU, UU))
    }

    function MU(UU, oU) {
      return null !== UU && null !== oU && UU > oU
    }
  },
  38774: (UU, oU, yU) => {
    function qU() {
      return yU(38778)
    }

    function RU() {
      return yU(38785)
    }

    function DU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    yU.d(oU, {
      d: () => DU,
      e: () => qU,
      h: () => RU
    })
  },
  44490: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => BU,
      i: () => FU,
      k: () => WU
    });
    var qU = yU(43636),
      RU = yU(44494),
      DU = yU(44540),
      VU = yU(44497),
      kU = yU(40736),
      MU = yU(40745),
      ZU = yU(40748),
      nU = yU(40755),
      TU = yU(40192),
      hU = yU(40145),
      PU = yU(40151),
      pU = yU(44503),
      mU = yU(40111),
      CU = yU(40134),
      wU = yU(40100);

    function KU(UU, oU) {
      return Object.assign((function(UU, yU, qU, RU) {
        return oU(this.featureState, UU, yU, qU, RU)
      }), {
        mT: UU
      })
    }

    function FU(UU) {
      const oU = class extends pU.b {
          constructor(oU, yU) {
            const qU = (0, CU.fb)(oU),
              RU = qU && (0, CU.t)(qU, UU.name);
            for (var DU = arguments.length, VU = new Array(DU > 2 ? DU - 2 : 0), kU = 2; kU < DU; kU++) VU[kU - 2] = arguments[kU];
            super(oU, UU.name, UU.priority, RU ? RU.defines : UU.defines(...VU), !1), this.featureState = void 0, this.featureState = yU, this._pluginManager._addPlugin(this), this._enable(!0), (0, CU.v)(this._material, UU, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return UU.className
          }
          isCompatible(UU) {
            return UU === wU.c.GLSL || UU === wU.c.WGSL
          }
        },
        yU = (0, mU.g)(UU);
      for (const [qU, RU] of Object.entries(mU.b)) {
        const DU = UU[qU];
        if (DU) {
          const UU = yU[qU];
          Object.defineProperty(oU.prototype, RU, {
            value: KU(DU, UU),
            writable: !0,
            configurable: !0
          })
        }
      }
      return oU
    }
    class eU extends(FU(kU.e)) {}
    var lU = yU(43215),
      sU = yU(44511),
      rU = yU(44520);

    function aU(UU, oU, yU) {
      return (0, rU.g)(yU, oU.urls, (() => async function(UU, oU, yU) {
        const {
          width: qU
        } = UU[0].getSize(), RU = UU.map(((UU, yU) => {
          var RU;
          const DU = Math.round(UU.getSize().height / qU),
            VU = null === oU || void 0 === oU ? void 0 : oU[yU];
          return {
            pixels: VU && VU.byteLength === qU * qU * DU * 4 ? VU : null !== (RU = OU.get(UU.getInternalTexture())) && void 0 !== RU ? RU : UU._readPixelsSync(),
            layers: DU
          }
        })), DU = Math.min(yU.Ep().getCaps().texture2DArrayMaxLayerCount, 256), kU = (0, rU.c)(RU, qU, DU).map((UU => {
          let {
            pixels: oU,
            layers: RU
          } = UU;
          return {
            atlas: new sU.d(oU, qU, qU, RU, lU.b.TEXTUREFORMAT_RGBA, yU, !0, !1, VU.c.NEAREST_NEAREST_MIPLINEAR),
            layers: RU
          }
        }));
        return UU.forEach(((UU, oU) => {
          const qU = UU.getInternalTexture();
          OU.has(qU) || (! function(UU, oU) {
            const yU = oU.createRawTexture(new Uint8Array(4), 1, 1, lU.b.TEXTUREFORMAT_RGBA, !1, !1, VU.c.NEAREST_SAMPLINGMODE);
            UU._hardwareTexture.release(), oU.unbindAllTextures(), yU._swapAndDie(UU, !1)
          }(qU, yU.Ep()), OU.set(qU, RU[oU].pixels))
        })), kU
      }(UU, oU.pixels, yU)))
    }
    const OU = new WeakMap;
    var JU = yU(40762);
    class GU extends(FU(MU.i)) {
      constructor(UU, oU) {
        super(UU, oU), this.loaded = new Set, this.mirrors = void 0, this.mirrors = oU.textures.map((UU => UU.mirror)), oU.useWebGL2 && !oU.imagesPerAtlas.length && oU.textureAtlases.splice(0, oU.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((UU, oU) => {
          UU.onLoadObservable.add((UU => {
            this.setTextureArrayData(UU, oU).catch((UU => {
              console.error(`Failed to build the texture arrays, at atlas ${oU}`, UU)
            }))
          }))
        })), (0, JU.m)(oU, UU.shaderLanguage)
      }
      async setTextureArrayData(UU, oU) {
        const yU = this.featureState,
          {
            width: qU,
            height: RU
          } = UU.getSize(),
          DU = this._material.shaderLanguage;
        if (!yU.useWebGL2) return void(0, JU.f)(this._material, yU, oU, qU, Math.round(RU / qU), DU);
        if (this.loaded.add(oU), this.loaded.size < this.mirrors.length) return;
        const VU = await aU(this.mirrors, yU.sources, this._material.iW());
        (0, JU.e)(this._material, yU, VU, qU, DU)
      }
    }
    var YU = yU(44525),
      QU = yU(43673),
      AU = yU(39972),
      HU = yU(44529),
      bU = yU(43790),
      xU = yU(43668),
      NU = yU(44469),
      zU = yU(40389),
      vU = yU(44538);
    class tU extends YU.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const gU = {
      Mesh: HU.d,
      TransformNode: NU.d,
      ZT: YU.b,
      VertexBuffer: YU.d,
      BoundingInfo: QU.b,
      cp: AU.cp,
      ArenaBuffer: tU,
      SubMesh: xU.d,
      VertexData: bU.e,
      MirroredGeometry: vU.d,
      meshFromArrays: vU.e,
      plainMeshFromArrays: vU.g
    };
    (0, zU.g)(gU);
    var LU = yU(40229);
    class IU extends(FU(nU.h)) {
      constructor(UU, oU) {
        if (super(UU, oU), UU instanceof qU.StandardMaterial && oU.dirLightCount > 0) {
          const oU = UU,
            yU = oU._blockDirtyMechanism;
          oU._blockDirtyMechanism = !0, UU.disableLighting = !0, oU._blockDirtyMechanism = yU;
          const qU = (0, CU.fb)(UU);
          qU && (qU.disableLighting = !0, (0, CU.eb)(qU))
        }(0, LU.i)(UU)
      }
      dispose(UU) {
        (0, LU.k)(this._material), super.dispose(UU)
      }
    }

    function BU(UU, oU) {
      if (!(oU instanceof qU.StandardMaterial) || oU.specularTexture) return;
      const {
        r: yU,
        g: RU,
        b: DU
      } = oU.specularColor;
      0 === yU && 0 === RU && 0 === DU && (UU.SPECULARTERM = !1)
    }(0, nU.e)({
      disableUnusedSpecularTerm: BU
    });
    var jU = yU(40157),
      SU = yU(40400);
    const dU = new RegExp(`^#define ${ZU.d}\\s*$`, "m");
    class uU extends(FU(ZU.k)) {
      constructor(UU, oU) {
        super(UU, oU), this.Np = !1, oU.ditherOnlyWhileFading && (SU.e.add(UU), this.prewarmDitherTwins(UU))
      }
      prewarmDitherTwins(UU) {
        const oU = new WeakSet;
        UU.onEffectCreatedObservable.add((yU => {
          let {
            effect: qU,
            subMesh: RU
          } = yU;
          if (this.featureState.prewarmingDither || oU.has(qU)) return;
          oU.add(qU);
          const DU = null === RU || void 0 === RU ? void 0 : RU.getMesh();
          DU && !dU.test(qU.defines) && UU.iW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(DU) || oU.delete(qU)
          }))
        }))
      }
      prewarmDither(UU) {
        if (this.Np || UU.FQ()) return !1;
        const oU = new xU.d(0, 0, 0, 0, 0, UU, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(UU, oU)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== oU.effect
      }
      dispose(UU) {
        this.Np = !0, super.dispose(UU)
      }
    }
    class XU extends(FU(TU.c)) {}
    const EU = new Map;

    function WU(UU, oU) {
      EU.set(UU, oU)
    }
    WU(kU.e, eU), WU(MU.i, GU), WU(ZU.k, uU), WU(nU.h, IU), WU(TU.c, XU), (0, hU.e)({
      create: (UU, oU) => {
        const yU = new qU.StandardMaterial(UU.name, oU);
        return (0, jU.r)(UU, yU), yU.detailMap._pluginDefineNames
      },
      write: (UU, oU, yU) => {
        (0, jU.X)(UU.mirror, oU, yU)
      },
      addFeature: (UU, oU, yU) => {
        const qU = EU.get(oU.feature);
        if (!qU) throw new Error(`${oU.feature.name} has no plugin class (registerPluginClass)`);
        new qU(UU.mirror, oU.state, ...yU)
      },
      texture: (UU, oU, yU) => {
        let {
          url: qU,
          noMipmap: RU,
          invertY: DU,
          samplingMode: kU,
          data: MU,
          sets: ZU
        } = yU;
        if (!MU) {
          const yU = new VU.c(qU, oU, RU, DU, kU);
          return Object.assign(yU, ZU), void(0, PU.I)(UU, yU)
        }
        const nU = {},
          TU = new Promise(((UU, oU) => {
            nU.onLoad = UU, nU.onError = (UU, yU) => {
              oU(new Error(`${MU.context}: ${(null===yU||void 0===yU?void 0:yU.message)||UU||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hU,
            bytes: pU,
            label: mU
          } = MU,
          CU = {
            noMipmap: RU,
            invertY: !1,
            samplingMode: kU,
            ...nU,
            mimeType: hU,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          wU = new VU.c(null, oU, CU);
        jU.v.set(wU, TU), Object.assign(wU, ZU), wU.updateURL(qU, pU);
        const KU = wU.getInternalTexture();
        KU && (KU.label = mU), UU.uvSet = wU.coordinatesIndex, UU.matrix.set((0, jU.Q)(wU)), (0, PU.I)(UU, wU)
      },
      cube: (UU, oU, yU) => {
        let {
          rootUrl: qU,
          files: DU,
          noMipmap: kU,
          luminance: MU
        } = yU;
        const {
          samplingMode: ZU
        } = UU.sampler, nU = ZU === (0, PU.x)(kU) ? null : () => {
          (0, jU.N)(TU, ZU)
        }, TU = new RU.e(qU, oU, null, kU, DU, nU, null, (0, PU.v)(MU));
        TU.coordinatesMode = VU.c.SKYBOX_MODE, (0, PU.I)(UU, TU)
      },
      canvas: (UU, oU, yU) => {
        let {
          width: qU,
          height: RU,
          mipmaps: kU,
          samplingMode: MU,
          hasAlpha: ZU = !1,
          wrap: nU = VU.c.CLAMP_ADDRESSMODE
        } = yU;
        const TU = new DU.d(oU, {
          width: qU,
          height: RU
        }, UU, kU, MU);
        TU.hasAlpha = ZU, TU.wrapU = nU, TU.wrapV = nU;
        const hU = (0, jU.D)(TU);
        return (0, jU.F)(hU, TU), hU
      }
    })
  },
  44538: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => nU,
      e: () => TU,
      g: () => hU
    });
    var qU = yU(44525),
      RU = yU(43449),
      DU = yU(43673),
      VU = yU(43796),
      kU = yU(44529),
      MU = yU(43790),
      ZU = yU(40270);
    class nU extends VU.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (UU, oU) => {
          this.releaseUnlessInstanced(oU)
        }, this.onLinked = null
      }
      link(UU) {
        var oU;
        (0, ZU.m)(UU), this.model = UU, null === (oU = this.onLinked) || void 0 === oU || oU.call(this, UU)
      }
      relink() {
        this.release();
        const UU = [];
        for (const RU of Object.values(this._vertexBuffers))
          if (!RU.getIsInstanced()) {
            const {
              byteOffset: oU,
              byteStride: yU,
              type: qU,
              normalized: DU
            } = RU;
            UU.push({
              kind: RU.getKind(),
              data: RU.getData(),
              offset: oU,
              stride: yU,
              components: RU.getSize(),
              glType: qU,
              isNormalized: DU
            })
          } const oU = this._indices.length ? this._indices : null,
          {
            minimum: yU,
            maximum: qU
          } = this.extend;
        this.link(new ZU.d(UU, oU, this.getTotalVertices(), new Float64Array(yU.LVU()), new Float64Array(qU.LVU())))
      }
      copy(UU) {
        if (!this.model) return super.copy(UU);
        const oU = new nU(UU, this.iW()),
          yU = this.IVU(void 0, !0);
        yU && oU.setIndices(yU);
        let VU = !1;
        for (const DU in this._vertexBuffers) {
          const UU = this._vertexBuffers[DU],
            yU = UU.getData();
          if (!yU) continue;
          const kU = UU.getSize(),
            {
              type: MU,
              byteOffset: ZU,
              byteStride: nU,
              normalized: TU
            } = UU;
          VU ||= UU.isUpdatable();
          const hU = UU.getIsInstanced() ? (yU instanceof Array ? 4 * yU.length : yU.byteLength) / nU : this.getTotalVertices(),
            PU = (0, RU.p)(yU, kU, MU, ZU, nU, hU, !0),
            pU = {
              updatable: UU.isUpdatable(),
              stride: kU,
              type: MU,
              normalized: TU,
              takeBufferOwnership: !0,
              instanced: UU.getIsInstanced()
            };
          oU.setVerticesBuffer(new qU.d(this.Ep(), PU, DU, pU), hU)
        }
        return oU._updatable = VU, oU._boundingInfo = new DU.b(this.extend.minimum, this.extend.maximum), oU.relink(), oU
      }
      static mergeMeshes(UU, oU, yU, qU, RU, DU) {
        const MU = UU[0].iW(),
          ZU = new kU.d(UU[0].name + "_merged", MU),
          TU = new nU(VU.d.RandomId(), MU, void 0, !1, ZU);
        try {
          if (!kU.d.MergeMeshes(UU, oU, yU, ZU, RU, DU)) return ZU.dispose(), null
        } catch (hU) {
          throw ZU.dispose(), hU
        }
        return TU.relink(), ZU
      }
      removeVerticesData(UU) {
        this.releaseUnlessInstanced(UU), super.removeVerticesData(UU)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(UU) {
        var oU;
        UU && null !== (oU = this.getVertexBuffer(UU)) && void 0 !== oU && oU.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, ZU.s)(this.model), this.model = null)
      }
    }

    function TU(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new kU.d(UU, yU);
      const RU = (0, ZU.j)(oU),
        {
          positions: DU,
          normals: TU,
          uvs: hU,
          indices: PU,
          named: pU = {}
        } = oU,
        mU = new MU.e;
      mU.positions = DU, mU.normals = null !== TU && void 0 !== TU ? TU : null, mU.uvs = null !== hU && void 0 !== hU ? hU : null, mU.indices = PU;
      const CU = new nU(VU.d.RandomId(), yU, mU, !1, qU);
      for (const {
          kind: VU,
          components: kU
        }
        of RU.vertexAttributes) VU in pU && qU.setVerticesData(VU, pU[VU], !1, kU);
      return CU.link(RU), qU
    }

    function hU(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const RU = new kU.d(UU, yU),
        {
          positions: DU,
          normals: VU,
          uvs: ZU,
          indices: nU
        } = oU;
      return Object.assign(new MU.e, {
        positions: DU,
        normals: VU,
        uvs: ZU,
        indices: nU
      }).applyToMesh(RU, qU), RU
    }
  },
  44520: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      const qU = oU * oU * 4,
        RU = UU[0].layers,
        DU = RU * (UU.length - 1) + UU[UU.length - 1].layers,
        VU = new Uint8Array(DU * qU);
      UU.forEach(((oU, yU) => {
        const DU = yU + 1 < UU.length ? Math.min(oU.layers, RU) : oU.layers;
        VU.set(new Uint8Array(oU.pixels.buffer, oU.pixels.byteOffset, DU * qU), yU * RU * qU)
      }));
      const kU = Math.max(1, Math.min(DU, yU || DU));
      if (kU === DU) return [{
        pixels: VU,
        layers: DU
      }];
      const MU = [];
      for (let ZU = 0; ZU < DU; ZU += kU) {
        const UU = Math.min(DU, ZU + kU);
        MU.push({
          pixels: VU.slice(ZU * qU, UU * qU),
          layers: UU - ZU
        })
      }
      return MU
    }
    yU.d(oU, {
      c: () => qU,
      g: () => DU
    });
    const RU = new WeakMap;

    function DU(UU, oU, yU) {
      var qU, DU;
      const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
      RU.set(UU, VU);
      const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
      VU.set(oU[0], kU);
      const MU = kU.find((UU => UU.urls.length === oU.length && UU.urls.every(((UU, yU) => UU === oU[yU]))));
      if (MU) return MU.built;
      const ZU = {
        urls: [...oU],
        built: yU()
      };
      return kU.push(ZU), ZU.built.catch((() => {
        kU.splice(kU.indexOf(ZU), 1)
      })), ZU.built
    }
  },
  38778: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38785: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);