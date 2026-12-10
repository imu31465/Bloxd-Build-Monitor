export const id = 190;
export const ids = [190];
export const modules = {
  11653: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => FN,
      h: () => rN,
      i: () => fN,
      m: () => HN,
      o: () => LN
    });
    var tN = eN(27),
      ON = eN(2419),
      VN = eN(1745),
      uN = eN(1729);
    const KN = NN => {
        var nN, eN;
        return (0, uN.g)() && null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getGlyphForNoaAction(NN)) && void 0 !== nN ? nN : null
      },
      HN = "controllerGlyph:",
      FN = NN => {
        var nN, eN;
        return null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getPadGlyphIconName(NN)) && void 0 !== nN ? nN : `${HN}xbox/${NN}`
      },
      fN = NN => NN.startsWith(HN),
      rN = NN => {
        var nN, eN;
        return fN(NN) && null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getPadGlyphIconUrl(NN)) && void 0 !== nN ? nN : null
      },
      dN = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uN.b, ON.h, ON.d],
      LN = NN => {
        const nN = dN.map((nN => tN.k.subscribe(nN, NN)));
        return () => {
          for (const NN of nN) tN.k.unsubscribe(NN)
        }
      }
  },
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
  45903: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      openCharacterPreview: () => Mn
    });
    var tN = eN(42301),
      ON = eN(3125),
      VN = eN(728),
      uN = eN(40475),
      KN = eN(3072),
      HN = eN(40486),
      FN = eN(44605),
      fN = eN(44862),
      rN = eN(45806),
      dN = eN(41252),
      LN = eN(45022),
      BN = eN(41361),
      jN = eN(45038),
      TN = eN(45852),
      hN = eN(41249),
      RN = eN(45831),
      XN = eN(45829),
      YN = eN(41437),
      gN = eN(43052),
      JN = eN(41469),
      iN = eN(43509),
      wN = eN(43519),
      ZN = eN(43490),
      bN = eN(5629),
      GN = eN(41711);
    const sN = [0, 1, 0];
    class cN {
      constructor(NN) {
        this.node = NN, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const nN of NN.getChildTransformNodes()) this.nodesByName.set(nN.name, nN), this.rests.set(nN.name, (0, GN.i)(nN))
      }
      play(NN, nN) {
        const eN = this.clip(NN);
        eN && (eN.pose.pose(nN), (0, GN.s)(eN.pose, eN.nodes))
      }
      clip(NN) {
        let nN = this.clips.get(NN);
        if (void 0 === nN) {
          const eN = (0, GN.l)(NN, (NN => {
            var nN;
            return null !== (nN = this.rests.get(NN)) && void 0 !== nN ? nN : null
          }));
          nN = eN && {
            pose: eN,
            nodes: eN.boneNames.map((NN => this.nodesByName.get(NN)))
          }, this.clips.set(NN, nN)
        }
        return nN
      }
    }

    function oN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new dN.AB(NN[0] * nN, NN[1] * nN, NN[2] * nN)
    }
    class yN {
      constructor(NN, nN) {
        this.VT = NN, this.scale = nN, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(NN) {
        var nN;
        this.petName = NN, null === (nN = this.shownPet) || void 0 === nN || nN.node.bJ(!1), this.shownPet = null;
        const eN = (0, JN.k)(NN);
        if (!eN) return;
        let tN;
        try {
          tN = await this.petNode(eN.model)
        } catch {
          return
        }
        this.petName === NN && (tN.node.bJ(!0), this.shownPet = tN)
      }
      setAura(NN) {
        const nN = (0, JN.g)(NN);
        return NN === this.auraName && nN === this.auraTuning || (this.auraName = NN, this.auraTuning = nN, this.auraDrawn = this.showAura(NN, nN)), this.auraDrawn
      }
      async showAura(NN, nN) {
        var eN, tN, ON;
        const VN = ++this.auraSeq;
        if (null === (eN = this.aura) || void 0 === eN || eN.dispose(!1), this.aura = null, !nN) return;
        const uN = await (0, gN.i)().catch((nN => (console.error(`Couldn't load the preview's particles for ${NN}:`, nN), null)));
        if (!uN || VN !== this.auraSeq) return;
        const {
          scale: KN
        } = this, {
          opts: HN,
          half: FN
        } = (0, wN.d)(nN), fN = uN(this.VT, `aura|${NN}`, HN.capacity), rN = this.particleTexture(nN.particles.texture);
        fN.texture = rN, (0, ZN.d)(fN, {
          ...HN,
          minSize: HN.minSize * KN,
          maxSize: HN.maxSize * KN,
          minEmitPower: HN.minEmitPower * KN,
          maxEmitPower: HN.maxEmitPower * KN,
          gravity: HN.gravity && [HN.gravity[0] * KN, HN.gravity[1] * KN, HN.gravity[2] * KN]
        }), fN.emitRate = HN.emitRate, fN.createBoxEmitter(oN(null !== (tN = HN.dir1) && void 0 !== tN ? tN : sN), oN(null !== (ON = HN.dir2) && void 0 !== ON ? ON : sN), oN(FN, -KN), oN(FN, KN));
        const [LN, BN, jN] = nN.offset;
        fN.emitter = new dN.AB(LN * KN, (BN - 1) * KN, jN * KN), fN.start(), this.aura = fN;
        const TN = rN.mirror;
        TN.isReady() || TN.loadingError || await new Promise((nN => {
          TN.onLoadObservable.addOnce((() => {
            nN()
          })), TN.getInternalTexture().onErrorObservable.addOnce((eN => {
            let {
              message: tN
            } = eN;
            console.error(`Preview aura ${NN}'s texture failed to load: ${tN}`), nN()
          }))
        }))
      }
      writePose(NN) {
        var nN;
        if (!this.shownPet) return;
        const eN = (0, JN.k)(this.petName),
          {
            scale: tN
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, eN);
        const [ON, VN, uN] = eN.followOffset, {
          node: KN
        } = this.shownPet;
        KN.position.set(ON * tN, (VN + (0, iN.j)(eN, NN) - 1) * tN, uN * tN), KN.rotation.y = eN.yawOffset, KN.pr.QeN(eN.scale * tN), null !== (nN = eN.clips) && void 0 !== nN && nN.fly && this.shownPet.play(eN.clips.fly, NN)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(NN, nN) {
        var eN, tN, ON;
        const {
          node: VN
        } = NN;
        VN.position.QeN(0), VN.rotation.y = nN.yawOffset, VN.pr.QeN(1);
        const uN = null !== (eN = null === (tN = nN.clips) || void 0 === tN ? void 0 : tN.perch) && void 0 !== eN ? eN : null === (ON = nN.clips) || void 0 === ON ? void 0 : ON.fly;
        uN && NN.play(uN, 0);
        const {
          min: KN,
          max: HN
        } = VN.getHierarchyBoundingVectors(!0), FN = 2 * this.scale / (HN.y - KN.y);
        VN.pr.QeN(FN), VN.position.set(-(KN.x + HN.x) / 2 * FN, -(KN.y + HN.y) / 2 * FN, -(KN.z + HN.z) / 2 * FN)
      }
      petNode(NN) {
        let nN = this.petNodes.get(NN);
        return nN || (nN = (0, RN.c)(this.VT, NN, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((nN => {
          const eN = new XN.c(`pet|${NN}`, this.VT);
          eN.bJ(!1);
          for (const NN of nN.rootNodes) NN.parent = eN, (0, RN.g)(NN, !0);
          return new cN(eN)
        }), (nN => {
          throw this.petNodes.delete(NN), console.error(`Failed to load preview pet ${NN}:`, nN), nN
        })), this.petNodes.set(NN, nN)), nN
      }
      particleTexture(NN) {
        let nN = this.particleTextures.get(NN);
        return nN || (nN = (0, YN.k)(this.VT, (0, bN.f)(NN)), this.particleTextures.set(NN, nN)), nN
      }
    }
    var CN = eN(45169),
      MN = eN(45179),
      DN = eN(45198);

    function pN(NN) {
      const nN = [],
        eN = [],
        tN = [],
        ON = [],
        VN = void 0 !== NN.width ? NN.width : void 0 !== NN.size ? NN.size : 1,
        uN = void 0 !== NN.height ? NN.height : void 0 !== NN.size ? NN.size : 1,
        KN = 0 === NN.sideOrientation ? 0 : NN.sideOrientation || MN.b.DEFAULTSIDE,
        HN = VN / 2,
        FN = uN / 2;
      eN.push(-HN, -FN, 0), tN.push(0, 0, -1), ON.push(0, DN.d ? 1 : 0), eN.push(HN, -FN, 0), tN.push(0, 0, -1), ON.push(1, DN.d ? 1 : 0), eN.push(HN, FN, 0), tN.push(0, 0, -1), ON.push(1, DN.d ? 0 : 1), eN.push(-HN, FN, 0), tN.push(0, 0, -1), ON.push(0, DN.d ? 0 : 1), nN.push(0), nN.push(1), nN.push(2), nN.push(0), nN.push(2), nN.push(3), MN.b._ComputeSides(KN, eN, nN, tN, ON, NN.frontUVs, NN.backUVs);
      const fN = new MN.b;
      return fN.indices = nN, fN.positions = eN, fN.normals = tN, fN.uvs = ON, fN
    }

    function vN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tN = new CN.c(NN, eN);
      nN.sideOrientation = CN.c._GetDefaultSideOrientation(nN.sideOrientation), tN._originalBuilderSideOrientation = nN.sideOrientation;
      return pN(nN).applyToMesh(tN, nN.updatable), nN.sourcePlane && (tN.translate(nN.sourcePlane.normal, -nN.sourcePlane.d), tN.setDirection(nN.sourcePlane.normal.scale(-1))), tN
    }
    let IN = !1;
    IN || (IN = !0, MN.b.CreatePlane = pN, CN.c.CreatePlane = (NN, nN, eN, tN, ON) => vN(NN, {
      size: nN,
      width: nN,
      height: nN,
      sideOrientation: ON,
      updatable: tN
    }, eN));
    var SN = eN(45894),
      kN = eN(45884),
      UN = eN(39777),
      QN = eN(39799),
      lN = eN(39880),
      xN = eN(43179),
      aN = eN(43206),
      PN = eN(43183);
    class EN {
      constructor(NN, nN) {
        this.scale = nN, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new SN.d("previewNametag", this.canvas, NN, !1, TN.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const eN = new jN.StandardMaterial("previewNametag", NN);
        eN.diffuseTexture = this.texture, eN.useAlphaFromDiffuseTexture = !0, eN.emissiveColor = BN.Color3.White(), eN.disableLighting = !0, this.plane = vN("previewNametag", {
          size: 1
        }, NN), this.plane.material = eN, this.plane.billboardMode = kN.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = PN.d, this.plane.KT = !1, this.plane.bJ(!1)
      }
      set(NN) {
        var nN;
        if (NN !== this.shown) {
          if (this.shown = NN, null === (nN = this.stopRedrawing) || void 0 === nN || nN.call(this), this.stopRedrawing = null, null === NN || void 0 === NN || !NN.name) return this.heightPx = 0, void this.plane.bJ(!1);
          lN.m.untilLoadedFor(NN.name).then((() => {
            this.shown === NN && (this.draw(NN), this.stopRedrawing = (0, lN.j)((() => {
              this.draw(NN)
            })))
          }))
        }
      }
      update(NN, nN) {
        if (0 === this.heightPx) return;
        const eN = -this.scale,
          tN = aN.b + nN,
          ON = tN * this.scale + eN,
          VN = NN.position,
          uN = Math.hypot(VN.x, VN.y - ON, VN.z) / this.scale,
          KN = 2 * uN * Math.tan(NN.fov / 2) * NN.zB().getAspectRatio(NN),
          HN = Math.min((0, aN.e)(uN), .9 * KN / (xN.e.TEXT_PLANE_RATIO * this.widthPx)),
          FN = HN * xN.e.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, eN + (tN + .5 * FN - .05) * this.scale, 0);
        const fN = HN * xN.e.TEXT_PLANE_RATIO * this.scale;
        this.plane.pr.set(fN * this.widthPx, fN * this.heightPx, 1)
      }
      draw(NN) {
        const nN = (0, UN.b)(this.canvas),
          eN = (0, QN.c)({
            name: NN.name,
            ranks: NN.ranks,
            colour: NN.nameColour,
            mesh: !0
          }, nN, lN.r);
        if (null === eN) return this.heightPx = 0, void this.plane.bJ(!1);
        this.texture.scaleTo(Math.ceil(2 * eN.width), Math.ceil(2 * eN.height)), nN.scale(2, 2), eN.draw(nN), this.texture.update(), this.widthPx = eN.width, this.heightPx = eN.height, this.plane.bJ(!0)
      }
    }
    var mN = eN(145),
      WN = eN(43511);
    const zN = aN.b - .05;
    class qN {
      constructor(NN, nN, eN) {
        this.camera = NN, this.scale = nN, this.pitch = eN, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(NN, nN) {
        this.worn.set(NN, nN), this.raise()
      }
      setFits(NN) {
        this.fits = NN, this.raise()
      }
      orbit(NN) {
        this.raiseTo(0), NN(), this.raise()
      }
      raise() {
        let NN = 0;
        for (const [eN, tN] of this.worn) {
          var nN;
          NN = Math.max(NN, null !== (nN = (0, mN.c)(WN.d[eN], tN)) && void 0 !== nN ? nN : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, NN / 64 + .1 - zN) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(NN) {
        const {
          fov: nN
        } = this.camera, eN = this.pitch, tN = NN => Math.cos(eN) + Math.sin(eN) * Math.tan(eN - Math.PI / 2 + NN), ON = (NN - this.applied) / (tN(nN / 2) - tN(-nN / 2));
        this.camera.radius += ON, this.camera.target.y -= ON * tN(-nN / 2), this.applied = NN
      }
    }
    var AN = eN(42682),
      Nn = eN(41976);
    const nn = (0, Nn.o)(Nn.d, AN.o);
    class en {
      constructor(NN, nN) {
        this.animator = NN, this.attachments = nN, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(NN) {
        NN !== this.walk && (this.release(), this.walk = NN, this.cycle = 0)
      }
      write(NN) {
        const {
          walk: nN,
          animator: eN
        } = this;
        null !== nN && (eN.isAnimationPlaying(HN.i.Emote) ? this.release() : (this.cycle = (this.cycle + NN * nn) % 1, nN.bodyPose(eN).apply(eN, nN.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(nN, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var tn = eN(42334),
      On = eN(41319),
      Vn = (eN(45836), eN(45240), eN(45838), eN(37495)),
      un = eN(39734),
      Kn = eN(45908);
    let Hn, Fn, fn, rn, dn, Ln, Bn, jn, Tn, hn, Rn, Xn, Yn, gn;
    const Jn = 8.33,
      wn = document.createElement("canvas");
    async function Zn() {
      await new Promise((NN => {
        setTimeout((() => {
          NN()
        }), 100)
      }))
    }
    wn.classList.add("CharCustomisationPreviewCanvas");
    const bn = {};

    function Gn(NN, nN) {
      if (!rn) return;
      const uN = (0, ON.g)();
      if (uN.Rk(!1), tN.d.Player.meshApi.updatePlayerCosmetic(uN.cW, Bn, NN, nN, !0), Xn.wear(NN, nN), "cape" === NN)
        if (nN === VN.e) dn.bJ(!1);
        else {
          dn.bJ(!0);
          dn.material.diffuseTexture = new TN.c(eN(43111)(`./cape_${nN}.png`), dn.UW(), {
            invertY: !1,
            samplingMode: TN.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== NN ? "pet" === NN ? bn.pet = hn.setPet(nN) : "aura" === NN ? bn.aura = hn.setAura(nN) : bn[NN] = Tn.update(NN, nN) : gn.set((0, tn.c)(nN))
    }

    function sn(NN, nN) {
      const [eN, tN] = (0, un.e)(NN, nN, window.devicePixelRatio);
      Hn.setSize(Math.max(eN, Math.floor(NN)), Math.max(tN, Math.floor(nN)))
    }
    let cn = 0;
    class yn {
      constructor(NN, nN) {
        var eN;
        this.framing = nN, this.ready = Yn, this.dev = {
          canvas: () => wn,
          captureFrame: NN => (0, Kn.e)((() => this.closed ? null : wn), (NN => {
            const nN = fn.onAfterRenderObservable.addOnce(NN);
            return () => {
              fn.onAfterRenderObservable.remove(nN)
            }
          }), NN),
          isolateHead(NN) {
            const nN = Ln.getNodeNames(Bn);
            for (let eN = 0; eN < nN.length; eN++) "HeadMesh" !== nN[eN] && "__root__" !== nN[eN] && "TorsoNode" !== nN[eN] && Ln.setNodeEnabled(Bn, eN, !1);
            if (NN) {
              const NN = Ln.getNamedNode(Bn, "HeadMesh");
              Ln.setNodeDisableColorWrite(Bn, NN, !0, (NN => {
                const nN = new jN.StandardMaterial(`${NN.name}_depthOnly`, NN.UW());
                return nN.disableColorWrite = !0, nN
              }))
            }
            Ln.setPosition(Bn, 0, -12, 0), Rn.set(null), Gn("pet", "pet_none"), Gn("aura", "aura_none"), Gn("walk", "walk_none")
          },
          fitOutfit: NN => {
            Xn.setFits(NN && "player" === this.framing)
          },
          isolatePet() {
            const NN = Ln.getNodeNames(Bn).length;
            for (let nN = 0; nN < NN; nN++) Ln.setNodeEnabled(Bn, nN, !1);
            dn.bJ(!1), Gn("aura", "aura_none"), Rn.set(null), hn.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (eN = Rn) || void 0 === eN || eN.set(null);
        const tN = NN.getBoundingClientRect();
        sn(tN.width, tN.height), cn++, Hn.stopRenderLoop(), Hn.runRenderLoop((() => {
          var NN, nN, eN, tN, ON;
          const VN = Hn.getDeltaTime();
          null === (NN = gn) || void 0 === NN || NN.write(VN), null === (nN = jn) || void 0 === nN || nN.render(VN);
          const uN = performance.now() / 1e3;
          null === (eN = Tn) || void 0 === eN || eN.writePoses(uN), null === (tN = hn) || void 0 === tN || tN.writePose(uN), null === (ON = Rn) || void 0 === ON || ON.update(Fn, Xn.rise), fn.render()
        }))
      }
      isReady() {
        return !!rn
      }
      setCosmetic(NN, nN) {
        Gn(NN, nN)
      }
      setArmour(NN) {}
      setParked(NN) {}
      setStill(NN) {}
      setNametag(NN) {
        var nN;
        null === (nN = Rn) || void 0 === nN || nN.set(NN)
      }
      playEmote(NN) {
        if (!jn) return;
        if (!NN) return void jn.stopAnimation(HN.i.Emote);
        const nN = (0, uN.d)((0, KN.h)(NN).animation);
        jn.startAnimation(nN, HN.i.Emote, 0, KN.c)
      }
      async untilDrawn(NN) {
        if (await Zn(), "cape" === NN && dn) {
          const NN = dn.material,
            nN = null === NN || void 0 === NN ? void 0 : NN.diffuseTexture;
          nN && !nN.isReady() && (await new Promise((NN => {
            nN.onLoadObservable.addOnce((() => {
              NN()
            }))
          })), await Zn())
        }
        bn[NN] && (await bn[NN], await Zn()), await fn.whenReadyAsync(), await new Promise((NN => {
          fn.onAfterRenderObservable.addOnce((() => {
            NN()
          }))
        }))
      }
      setOrbit(NN) {
        Cn(NN)
      }
      resetCamera() {
        Fn.inertialAlphaOffset = 0, Fn.inertialBetaOffset = 0, Fn.inertialRadiusOffset = 0, Xn.setFits("player" === this.framing), Cn(Vn.e[this.framing])
      }
      resize(NN, nN) {
        sn(NN, nN)
      }
      close() {
        var NN;
        this.closed || (this.closed = !0, cn--, 0 === cn && (Hn.stopRenderLoop(), null === (NN = Rn) || void 0 === NN || NN.set(null)))
      }
    }

    function Cn(NN) {
      let {
        yaw: nN,
        pitch: eN,
        radius: tN,
        target: ON
      } = NN;
      Xn.orbit((() => {
        Fn.alpha = nN, Fn.beta = eN, tN && (Fn.radius = tN), ON && Fn.target.set(ON[0], ON[1], ON[2])
      }))
    }

    function Mn(NN, nN) {
      return NN.appendChild(wn), Hn || function() {
        Hn = new FN.b(wn, !0, {
          preserveDrawingBuffer: !0
        });
        const NN = (0, ON.g)();
        Hn.PuN = NN.Ir.engine.PuN, fn = new fN.e(Hn), fn.clearColor = new BN.c(0, 0, 0, 0), fn.ambientColor = new BN.Color3(1, 1, 1), Fn = new rN.b("Lh", 0, 0, 1, dN.AB.Zero(), fn), Fn.attachControl(wn, !0), Fn.panningSensibility = 0, Xn = new qN(Fn, Jn, Vn.e.player.pitch), Yn = (0, tN.u)("Player", fn, !0).then((nN => {
          rn = nN.meshApi, dn = nN.capeMesh, Ln = NN.Ir.Fq, Bn = (0, tN.l)("Player", Jn, !0, !0), Ln.setPosition(Bn, 0, -Jn, 0);
          const eN = Ln.getNamedNode(Bn, "BodyMesh");
          Ln.attachTransformNode(dn, Bn, eN), Ln.set(Bn, "aOpacity", 1), Ln.B_(Bn, "aOpacity", 1), Tn = new RN.b(fn, Ln, Bn), hn = new yN(fn, Jn), Rn = new EN(fn, Jn), jn = new hN.AnimatorState, jn.Qd = NN, jn.thinInstMgr = Ln, jn.Yq = Bn, jn.nuN = Ln.juN(Bn, 0), jn.modelLifeformType = "Player", jn.nodeNameAliases = (0, On.e)("Player").nodeNameAliases, gn = new en(jn, Tn);
          const ON = dn.L_().boundingBox;
          dn.position.y = ((24 - ON.maximum.y + ON.minimum.y) / 2 - 1 / 32) / Jn, dn.position.z = -1 / Jn, dn.rotationQuaternion = null;
          const VN = Math.PI / 18,
            uN = ON.maximum.y / Jn;
          dn.rotation.x = VN;
          const KN = Math.cos(VN),
            HN = Math.sin(VN);
          dn.position.y += uN * (1 - KN) + 0 * HN, dn.position.z -= uN * HN + 0 * (1 - KN);
          const FN = new jN.StandardMaterial("capeMaterial", dn.UW());
          dn.material = FN;
          const fN = new BN.Color3(1, 1, 1);
          FN.diffuseColor = new BN.Color3, FN.specularColor = new BN.Color3, FN.emissiveColor = new BN.Color3, FN.ambientColor = new BN.Color3, fN.scaleToRef(.43, FN.diffuseColor), fN.scaleToRef(1.75, FN.ambientColor), FN.freeze();
          const rN = new LN.b("light", new dN.AB(-.1, 1, -.3), fn);
          rN.diffuse = new BN.Color3(1, 1, 1), rN.specular = new BN.Color3(1, 1, 1), rN.groundColor = new BN.Color3(.5, .5, .5)
        }))
      }(), new yn(NN, nN)
    }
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
  37335: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(1546);

    function ON() {
      var NN, nN;
      return null !== (NN = null === (nN = screen.orientation) || void 0 === nN ? void 0 : nN.type) && void 0 !== NN ? NN : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const VN = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ON() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ON(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tN.Qj)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const NN of this.resizers) NN()
          }
        }), 1e3)
      }
      heldSizer(NN) {
        let nN = !1;
        return () => {
          if (nN && this.isHeld()) return null;
          const eN = NN();
          return nN ||= null !== eN, eN
        }
      }
      onRelease(NN) {
        return this.resizers.add(NN), () => {
          this.resizers.delete(NN)
        }
      }
    }
  },
  45908: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      return new Promise((tN => {
        const ON = setTimeout((() => {
            VN(), tN(null)
          }), eN),
          VN = nN((() => {
            clearTimeout(ON);
            const nN = NN();
            tN(null === nN ? null : function(NN) {
              if (0 === NN.width || 0 === NN.height) return null;
              const nN = document.createElement("canvas");
              nN.width = NN.width, nN.height = NN.height;
              const eN = nN.getContext("2d");
              return eN ? (eN.drawImage(NN, 0, 0), nN) : null
            }(nN))
          }))
      }))
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  39734: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      e: () => VN
    });
    const tN = 4e5,
      ON = 2;

    function VN(NN, nN, eN) {
      let [VN, uN] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [NN, nN], KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tN, HN = Math.min(Number.isFinite(eN) && eN > 0 ? eN : 1, ON);
      const FN = Math.max(0, VN, NN) * Math.max(0, uN, nN) * HN * HN;
      return FN > KN && (HN *= Math.sqrt(KN / FN)), [Math.max(1, Math.floor(Math.max(0, NN) * HN)), Math.max(1, Math.floor(Math.max(0, nN) * HN))]
    }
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