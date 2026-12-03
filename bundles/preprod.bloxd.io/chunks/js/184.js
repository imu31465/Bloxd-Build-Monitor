export const id = 184;
export const ids = [184];
export const modules = {
  10832: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      g: () => OI,
      k: () => AI,
      l: () => lI,
      m: () => MI,
      p: () => zI
    });
    var WI = sI(35),
      QI = sI(2444),
      TI = sI(1779),
      eI = sI(1766);
    const gI = II => {
        var RI, sI;
        return (0, eI.h)() && null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getGlyphForNoaAction(II)) && void 0 !== RI ? RI : null
      },
      MI = "controllerGlyph:",
      OI = II => {
        var RI, sI;
        return null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getPadGlyphIconName(II)) && void 0 !== RI ? RI : `${MI}xbox/${II}`
      },
      lI = II => II.startsWith(MI),
      AI = II => {
        var RI, sI;
        return lI(II) && null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getPadGlyphIconUrl(II)) && void 0 !== RI ? RI : null
      },
      cI = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", eI.d, QI.e, QI.d],
      zI = II => {
        const RI = cI.map((RI => WI.m.subscribe(RI, II)));
        return () => {
          for (const II of RI) WI.m.unsubscribe(II)
        }
      }
  },
  44720: (II, RI, sI) => {
    sI.d(RI, {
      e: () => zI,
      f: () => OI,
      g: () => AI,
      h: () => lI,
      j: () => cI
    });
    var WI = sI(1498),
      QI = sI(3506),
      TI = sI(40314),
      eI = sI(40685);
    class gI {
      constructor(II, RI) {
        this.pose = II, this.nodes = void 0, this.nodes = II.boneNames.map((II => RI.get(II)))
      }
      write(II) {
        this.pose.pose(II), (0, eI.q)(this.pose, this.nodes)
      }
    }

    function MI(II) {
      II.unfreezeWorldMatrix();
      for (const RI of II.getChildren()) MI(RI)
    }
    async function OI(II, RI, sI, WI) {
      let {
        keepTransforms: QI,
        backFaceCulling: eI
      } = WI;
      const gI = await (0, TI.h)(RI, II),
        OI = (0, TI.e)(null !== sI && void 0 !== sI ? sI : RI, II, void 0, eI);
      (0, TI.i)(gI, OI, {
        keepTransforms: QI,
        backFaceCulling: eI,
        onProcessedMesh: RI => {
          II.MeI(RI, !1), RI.isVisible = !1
        }
      });
      for (const TI of gI.rootNodes) MI(TI);
      return gI
    }

    function lI(II, RI) {
      for (const sI of [II, ...II.getChildMeshes()]) "isVisible" in sI && (sI.isVisible = RI)
    }

    function AI(II) {
      const RI = new Map;
      for (const sI of II.getNodes()) RI.set(sI.name, sI);
      return RI
    }

    function cI(II, RI, sI, WI) {
      lI(II, !0), (0, TI.o)(II, RI.overlayColour), sI.attachTransformNode(II, WI, sI.getNamedNode(WI, RI.destNode))
    }
    class zI {
      constructor(II, RI, sI) {
        this.Uq = II, this.thinInstMgr = RI, this.sG = sI, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(II, RI, sI) {
        const WI = (0, TI.f)(II, RI);
        return WI in this.modelCache || (this.modelCache[WI] = (async () => {
          try {
            const WI = AI(await OI(this.Uq, II, RI, {
                keepTransforms: void 0 !== sI,
                backFaceCulling: !1
              })),
              QI = void 0 === sI ? null : (0, eI.k)(sI, (II => {
                const RI = WI.get(II);
                return RI ? (0, eI.i)(RI) : null
              }));
            return {
              nodesByName: WI,
              bones: null === QI ? null : new gI(QI, WI)
            }
          } catch (QI) {
            throw delete this.modelCache[WI], console.error(`Failed to load preview attachment ${WI}:`, QI), QI
          }
        })()), this.modelCache[WI]
      }
      async update(II, RI) {
        var sI;
        const {
          thinInstMgr: TI,
          sG: eI
        } = this;
        this.cosmeticNames[II] = RI;
        const gI = this.attachmentsByType[II];
        if (gI)
          for (const {
              mesh: QI,
              destNode: OI,
              bones: AI
            }
            of gI) {
            null !== AI && (0, WI.jb)(this.shownBones, AI), lI(QI, !1);
            const II = TI.getNamedNode(eI, OI);
            TI.detachTransformNodeIfFound(QI, eI, II)
          }
        this.attachmentsByType[II] = [];
        const MI = (0, QI.m)(II, RI);
        if (null !== MI && void 0 !== MI && null !== (sI = MI.attachments) && void 0 !== sI && sI.length)
          for (const WI of MI.attachments) {
            let sI;
            try {
              sI = await this.loadModel(WI.modelGlb, WI.texture, WI.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[II] !== RI) return;
            const QI = sI.nodesByName.get(WI.modelNode);
            QI ? (cI(QI, WI, TI, eI), this.attachmentsByType[II].push({
              mesh: QI,
              destNode: WI.destNode,
              bones: sI.bones
            }), null !== sI.bones && this.shownBones.push(sI.bones)) : console.error(`Preview attachment node ${WI.modelNode} not found in ${WI.modelGlb}`)
          }
      }
      writePoses(II) {
        for (const RI of this.shownBones) RI.write(II)
      }
    }
  },
  44795: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      openCharacterPreview: () => vR
    });
    var WI = sI(41276),
      QI = sI(2854),
      TI = sI(724),
      eI = sI(40299),
      gI = sI(3515),
      MI = sI(40288),
      OI = sI(43448),
      lI = sI(43707),
      AI = sI(44688),
      cI = sI(40238),
      zI = sI(43887),
      JI = sI(40346),
      qI = sI(43904),
      XI = sI(44751),
      wI = sI(40235),
      EI = sI(44720),
      kI = sI(44713),
      bI = sI(40430),
      xI = sI(41954),
      SI = sI(42349),
      HI = sI(42373),
      pI = sI(42382),
      vI = sI(42358),
      KI = sI(5109),
      rI = sI(40685);
    const dI = [0, 1, 0];
    class jI {
      constructor(II) {
        this.node = II, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const RI of II.getChildTransformNodes()) this.nodesByName.set(RI.name, RI), this.rests.set(RI.name, (0, rI.i)(RI))
      }
      play(II, RI) {
        const sI = this.clip(II);
        sI && (sI.pose.pose(RI), (0, rI.q)(sI.pose, sI.nodes))
      }
      clip(II) {
        let RI = this.clips.get(II);
        if (void 0 === RI) {
          const sI = (0, rI.k)(II, (II => {
            var RI;
            return null !== (RI = this.rests.get(II)) && void 0 !== RI ? RI : null
          }));
          RI = sI && {
            pose: sI,
            nodes: sI.boneNames.map((II => this.nodesByName.get(II)))
          }, this.clips.set(II, RI)
        }
        return RI
      }
    }

    function nI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new cI.VJ(II[0] * RI, II[1] * RI, II[2] * RI)
    }
    class ZI {
      constructor(II, RI) {
        this.Uq = II, this.scale = RI, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(II) {
        var RI;
        this.petName = II, null === (RI = this.shownPet) || void 0 === RI || RI.node.lH(!1), this.shownPet = null;
        const sI = (0, SI.i)(II);
        if (!sI) return;
        let WI;
        try {
          WI = await this.petNode(sI.model)
        } catch {
          return
        }
        this.petName === II && (WI.node.lH(!0), this.shownPet = WI)
      }
      setAura(II) {
        const RI = (0, SI.g)(II);
        return II === this.auraName && RI === this.auraTuning || (this.auraName = II, this.auraTuning = RI, this.auraDrawn = this.showAura(II, RI)), this.auraDrawn
      }
      async showAura(II, RI) {
        var sI, WI, QI;
        const TI = ++this.auraSeq;
        if (null === (sI = this.aura) || void 0 === sI || sI.dispose(!1), this.aura = null, !RI) return;
        const eI = await (0, xI.g)().catch((RI => (console.error(`Couldn't load the preview's particles for ${II}:`, RI), null)));
        if (!eI || TI !== this.auraSeq) return;
        const {
          scale: gI
        } = this, {
          opts: MI,
          half: OI
        } = (0, pI.d)(RI), lI = eI(this.Uq, `aura|${II}`, MI.capacity), AI = this.particleTexture(RI.particles.texture);
        lI.texture = AI, (0, vI.e)(lI, {
          ...MI,
          minSize: MI.minSize * gI,
          maxSize: MI.maxSize * gI,
          minEmitPower: MI.minEmitPower * gI,
          maxEmitPower: MI.maxEmitPower * gI,
          gravity: MI.gravity && [MI.gravity[0] * gI, MI.gravity[1] * gI, MI.gravity[2] * gI]
        }), lI.emitRate = MI.emitRate, lI.createBoxEmitter(nI(null !== (WI = MI.dir1) && void 0 !== WI ? WI : dI), nI(null !== (QI = MI.dir2) && void 0 !== QI ? QI : dI), nI(OI, -gI), nI(OI, gI));
        const [zI, JI, qI] = RI.offset;
        lI.emitter = new cI.VJ(zI * gI, (JI - 1) * gI, qI * gI), lI.start(), this.aura = lI;
        const XI = AI.mirror;
        XI.isReady() || XI.loadingError || await new Promise((RI => {
          XI.onLoadObservable.addOnce((() => {
            RI()
          })), XI.getInternalTexture().onErrorObservable.addOnce((sI => {
            let {
              message: WI
            } = sI;
            console.error(`Preview aura ${II}'s texture failed to load: ${WI}`), RI()
          }))
        }))
      }
      writePose(II) {
        var RI;
        if (!this.shownPet) return;
        const sI = (0, SI.i)(this.petName),
          {
            scale: WI
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, sI);
        const [QI, TI, eI] = sI.followOffset, {
          node: gI
        } = this.shownPet;
        gI.position.set(QI * WI, (TI + (0, HI.j)(sI, II) - 1) * WI, eI * WI), gI.rotation.y = sI.yawOffset, gI.KA.qsI(sI.scale * WI), null !== (RI = sI.clips) && void 0 !== RI && RI.fly && this.shownPet.play(sI.clips.fly, II)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(II, RI) {
        var sI, WI, QI;
        const {
          node: TI
        } = II;
        TI.position.qsI(0), TI.rotation.y = RI.yawOffset, TI.KA.qsI(1);
        const eI = null !== (sI = null === (WI = RI.clips) || void 0 === WI ? void 0 : WI.perch) && void 0 !== sI ? sI : null === (QI = RI.clips) || void 0 === QI ? void 0 : QI.fly;
        eI && II.play(eI, 0);
        const {
          min: gI,
          max: MI
        } = TI.getHierarchyBoundingVectors(!0), OI = 2 * this.scale / (MI.y - gI.y);
        TI.KA.qsI(OI), TI.position.set(-(gI.x + MI.x) / 2 * OI, -(gI.y + MI.y) / 2 * OI, -(gI.z + MI.z) / 2 * OI)
      }
      petNode(II) {
        let RI = this.petNodes.get(II);
        return RI || (RI = (0, EI.f)(this.Uq, II, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((RI => {
          const sI = new kI.c(`pet|${II}`, this.Uq);
          sI.lH(!1);
          for (const II of RI.rootNodes) II.parent = sI, (0, EI.h)(II, !0);
          return new jI(sI)
        }), (RI => {
          throw this.petNodes.delete(II), console.error(`Failed to load preview pet ${II}:`, RI), RI
        })), this.petNodes.set(II, RI)), RI
      }
      particleTexture(II) {
        let RI = this.particleTextures.get(II);
        return RI || (RI = (0, bI.q)(this.Uq, (0, KI.f)(II)), this.particleTextures.set(II, RI)), RI
      }
    }
    var LI = sI(44045),
      CI = sI(44057),
      FI = sI(44076);

    function iI(II) {
      const RI = [],
        sI = [],
        WI = [],
        QI = [],
        TI = void 0 !== II.width ? II.width : void 0 !== II.size ? II.size : 1,
        eI = void 0 !== II.height ? II.height : void 0 !== II.size ? II.size : 1,
        gI = 0 === II.sideOrientation ? 0 : II.sideOrientation || CI.e.DEFAULTSIDE,
        MI = TI / 2,
        OI = eI / 2;
      sI.push(-MI, -OI, 0), WI.push(0, 0, -1), QI.push(0, FI.e ? 1 : 0), sI.push(MI, -OI, 0), WI.push(0, 0, -1), QI.push(1, FI.e ? 1 : 0), sI.push(MI, OI, 0), WI.push(0, 0, -1), QI.push(1, FI.e ? 0 : 1), sI.push(-MI, OI, 0), WI.push(0, 0, -1), QI.push(0, FI.e ? 0 : 1), RI.push(0), RI.push(1), RI.push(2), RI.push(0), RI.push(2), RI.push(3), CI.e._ComputeSides(gI, sI, RI, WI, QI, II.frontUVs, II.backUVs);
      const lI = new CI.e;
      return lI.indices = RI, lI.positions = sI, lI.normals = WI, lI.uvs = QI, lI
    }

    function mI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const WI = new LI.d(II, sI);
      RI.sideOrientation = LI.d._GetDefaultSideOrientation(RI.sideOrientation), WI._originalBuilderSideOrientation = RI.sideOrientation;
      return iI(RI).applyToMesh(WI, RI.updatable), RI.sourcePlane && (WI.translate(RI.sourcePlane.normal, -RI.sourcePlane.d), WI.setDirection(RI.sourcePlane.normal.scale(-1))), WI
    }
    let VI = !1;
    VI || (VI = !0, CI.e.CreatePlane = iI, LI.d.CreatePlane = (II, RI, sI, WI, QI) => mI(II, {
      size: RI,
      width: RI,
      height: RI,
      sideOrientation: QI,
      updatable: WI
    }, sI));
    var DI = sI(44792),
      BI = sI(44786),
      tI = sI(38984),
      fI = sI(39001),
      YI = sI(39074),
      UI = sI(42084),
      GI = sI(42109),
      uI = sI(42091);
    class NI {
      constructor(II, RI) {
        this.scale = RI, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new DI.d("previewNametag", this.canvas, II, !1, XI.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const sI = new qI.StandardMaterial("previewNametag", II);
        sI.diffuseTexture = this.texture, sI.useAlphaFromDiffuseTexture = !0, sI.emissiveColor = JI.Color3.White(), sI.disableLighting = !0, this.plane = mI("previewNametag", {
          size: 1
        }, II), this.plane.material = sI, this.plane.billboardMode = BI.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = uI.b, this.plane.uq = !1, this.plane.lH(!1)
      }
      set(II) {
        var RI;
        if (II !== this.shown) {
          if (this.shown = II, null === (RI = this.stopRedrawing) || void 0 === RI || RI.call(this), this.stopRedrawing = null, null === II || void 0 === II || !II.name) return this.heightPx = 0, void this.plane.lH(!1);
          YI.k.untilLoadedFor(II.name).then((() => {
            this.shown === II && (this.draw(II), this.stopRedrawing = (0, YI.j)((() => {
              this.draw(II)
            })))
          }))
        }
      }
      update(II, RI) {
        if (0 === this.heightPx) return;
        const sI = -this.scale,
          WI = GI.b + RI,
          QI = WI * this.scale + sI,
          TI = II.position,
          eI = Math.hypot(TI.x, TI.y - QI, TI.z) / this.scale,
          gI = 2 * eI * Math.tan(II.fov / 2) * II.iJ().getAspectRatio(II),
          MI = Math.min((0, GI.f)(eI), .9 * gI / (UI.d.TEXT_PLANE_RATIO * this.widthPx)),
          OI = MI * UI.d.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, sI + (WI + .5 * OI - .05) * this.scale, 0);
        const lI = MI * UI.d.TEXT_PLANE_RATIO * this.scale;
        this.plane.KA.set(lI * this.widthPx, lI * this.heightPx, 1)
      }
      draw(II) {
        const RI = (0, tI.d)(this.canvas),
          sI = (0, fI.b)({
            name: II.name,
            ranks: II.ranks,
            colour: II.nameColour,
            mesh: !0
          }, RI, YI.s);
        if (null === sI) return this.heightPx = 0, void this.plane.lH(!1);
        this.texture.scaleTo(Math.ceil(2 * sI.width), Math.ceil(2 * sI.height)), RI.scale(2, 2), sI.draw(RI), this.texture.update(), this.widthPx = sI.width, this.heightPx = sI.height, this.plane.lH(!0)
      }
    }
    var aI = sI(252),
      oI = sI(42380);
    const PI = GI.b - .05;
    class yI {
      constructor(II, RI, sI) {
        this.camera = II, this.scale = RI, this.pitch = sI, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(II, RI) {
        this.worn.set(II, RI), this.raise()
      }
      setFits(II) {
        this.fits = II, this.raise()
      }
      orbit(II) {
        this.raiseTo(0), II(), this.raise()
      }
      raise() {
        let II = 0;
        for (const [sI, WI] of this.worn) {
          var RI;
          II = Math.max(II, null !== (RI = (0, aI.c)(oI.e[sI], WI)) && void 0 !== RI ? RI : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, II / 64 + .1 - PI) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(II) {
        const {
          fov: RI
        } = this.camera, sI = this.pitch, WI = II => Math.cos(sI) + Math.sin(sI) * Math.tan(sI - Math.PI / 2 + II), QI = (II - this.applied) / (WI(RI / 2) - WI(-RI / 2));
        this.camera.radius += QI, this.camera.target.y -= QI * WI(-RI / 2), this.applied = II
      }
    }
    var hI = sI(40311),
      IR = (sI(44729), sI(44127), sI(44734), sI(36669)),
      RR = sI(38968),
      sR = sI(44797);
    let WR, QR, TR, eR, gR, MR, OR, lR, AR, cR, zR, JR, qR;
    const XR = 8.33,
      wR = document.createElement("canvas");
    async function ER() {
      await new Promise((II => {
        setTimeout((() => {
          II()
        }), 100)
      }))
    }
    wR.classList.add("CharCustomisationPreviewCanvas");
    const kR = {};

    function bR(II, RI) {
      if (!eR) return;
      const eI = (0, QI.h)();
      if (eI.oV(!1), WI.c.Player.meshApi.updatePlayerCosmetic(eI.pU, OR, II, RI, !0), JR.wear(II, RI), "cape" === II)
        if (RI === TI.d) gR.lH(!1);
        else {
          gR.lH(!0);
          gR.material.diffuseTexture = new XI.c(sI(42022)(`./cape_${RI}.png`), gR.rU(), {
            invertY: !1,
            samplingMode: XI.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === II ? kR.pet = cR.setPet(RI) : "aura" === II ? kR.aura = cR.setAura(RI) : kR[II] = AR.update(II, RI)
    }

    function xR(II, RI) {
      const [sI, WI] = (0, RR.g)(II, RI, window.devicePixelRatio);
      WR.setSize(Math.max(sI, Math.floor(II)), Math.max(WI, Math.floor(RI)))
    }
    let SR = 0;
    class HR {
      constructor(II, RI) {
        var sI;
        this.framing = RI, this.ready = qR, this.dev = {
          canvas: () => wR,
          captureFrame: II => (0, sR.b)((() => this.closed ? null : wR), (II => {
            const RI = TR.onAfterRenderObservable.addOnce(II);
            return () => {
              TR.onAfterRenderObservable.remove(RI)
            }
          }), II),
          isolateHead(II) {
            const RI = MR.getNodeNames(OR);
            for (let sI = 0; sI < RI.length; sI++) "HeadMesh" !== RI[sI] && "__root__" !== RI[sI] && "TorsoNode" !== RI[sI] && MR.setNodeEnabled(OR, sI, !1);
            if (II) {
              const II = MR.getNamedNode(OR, "HeadMesh");
              MR.setNodeDisableColorWrite(OR, II, !0, (II => {
                const RI = new qI.StandardMaterial(`${II.name}_depthOnly`, II.rU());
                return RI.disableColorWrite = !0, RI
              }))
            }
            MR.setPosition(OR, 0, -12, 0), zR.set(null), bR("pet", "pet_none"), bR("aura", "aura_none")
          },
          fitOutfit: II => {
            JR.setFits(II && "player" === this.framing)
          },
          isolatePet() {
            const II = MR.getNodeNames(OR).length;
            for (let RI = 0; RI < II; RI++) MR.setNodeEnabled(OR, RI, !1);
            gR.lH(!1), bR("aura", "aura_none"), zR.set(null), cR.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (sI = zR) || void 0 === sI || sI.set(null);
        const WI = II.getBoundingClientRect();
        xR(WI.width, WI.height), SR++, WR.stopRenderLoop(), WR.runRenderLoop((() => {
          var II, RI, sI, WI;
          null === (II = lR) || void 0 === II || II.render(WR.getDeltaTime());
          const QI = performance.now() / 1e3;
          null === (RI = AR) || void 0 === RI || RI.writePoses(QI), null === (sI = cR) || void 0 === sI || sI.writePose(QI), null === (WI = zR) || void 0 === WI || WI.update(QR, JR.rise), TR.render()
        }))
      }
      isReady() {
        return !!eR
      }
      setCosmetic(II, RI) {
        bR(II, RI)
      }
      setNametag(II) {
        var RI;
        null === (RI = zR) || void 0 === RI || RI.set(II)
      }
      playEmote(II) {
        if (!lR) return;
        if (!II) return void lR.stopAnimation(MI.e.Emote);
        const RI = (0, eI.d)((0, gI.h)(II).animation);
        lR.startAnimation(RI, MI.e.Emote, 0, gI.c)
      }
      async untilDrawn(II) {
        if (await ER(), "cape" === II && gR) {
          const II = gR.material,
            RI = null === II || void 0 === II ? void 0 : II.diffuseTexture;
          RI && !RI.isReady() && (await new Promise((II => {
            RI.onLoadObservable.addOnce((() => {
              II()
            }))
          })), await ER())
        }
        kR[II] && (await kR[II], await ER()), await TR.whenReadyAsync(), await new Promise((II => {
          TR.onAfterRenderObservable.addOnce((() => {
            II()
          }))
        }))
      }
      setOrbit(II) {
        pR(II)
      }
      resetCamera() {
        QR.inertialAlphaOffset = 0, QR.inertialBetaOffset = 0, QR.inertialRadiusOffset = 0, JR.setFits("player" === this.framing), pR(IR.d[this.framing])
      }
      resize(II, RI) {
        xR(II, RI)
      }
      close() {
        var II;
        this.closed || (this.closed = !0, SR--, 0 === SR && (WR.stopRenderLoop(), null === (II = zR) || void 0 === II || II.set(null)))
      }
    }

    function pR(II) {
      let {
        yaw: RI,
        pitch: sI,
        radius: WI,
        target: QI
      } = II;
      JR.orbit((() => {
        QR.alpha = RI, QR.beta = sI, WI && (QR.radius = WI), QI && QR.target.set(QI[0], QI[1], QI[2])
      }))
    }

    function vR(II, RI) {
      return II.appendChild(wR), WR || function() {
        WR = new OI.b(wR, !0, {
          preserveDrawingBuffer: !0
        });
        const II = (0, QI.h)();
        WR.OeI = II.dA.engine.OeI, TR = new lI.c(WR), TR.clearColor = new JI.e(0, 0, 0, 0), TR.ambientColor = new JI.Color3(1, 1, 1), QR = new AI.b("Rw", 0, 0, 1, cI.VJ.Zero(), TR), QR.attachControl(wR, !0), QR.panningSensibility = 0, JR = new yI(QR, XR, IR.d.player.pitch), qR = (0, WI.y)("Player", TR, !0).then((RI => {
          eR = RI.meshApi, gR = RI.capeMesh, MR = II.dA.hU, OR = (0, WI.m)("Player", XR, !0, !0), MR.setPosition(OR, 0, -XR, 0);
          const sI = MR.getNamedNode(OR, "BodyMesh");
          MR.attachTransformNode(gR, OR, sI), MR.set(OR, "aOpacity", 1), MR.pN(OR, "aOpacity", 1), AR = new EI.e(TR, MR, OR), cR = new ZI(TR, XR), zR = new NI(TR, XR), lR = new wI.AnimatorState, lR.dc = II, lR.thinInstMgr = MR, lR.sG = OR, lR.STI = MR.mTI(OR, 0), lR.modelLifeformType = "Player", lR.nodeNameAliases = (0, hI.b)("Player").nodeNameAliases;
          const QI = gR.kN().boundingBox;
          gR.position.y = ((24 - QI.maximum.y + QI.minimum.y) / 2 - 1 / 32) / XR, gR.position.z = -1 / XR, gR.rotationQuaternion = null;
          const TI = Math.PI / 18,
            eI = QI.maximum.y / XR;
          gR.rotation.x = TI;
          const gI = Math.cos(TI),
            MI = Math.sin(TI);
          gR.position.y += eI * (1 - gI) + 0 * MI, gR.position.z -= eI * MI + 0 * (1 - gI);
          const OI = new qI.StandardMaterial("capeMaterial", gR.rU());
          gR.material = OI;
          const lI = new JI.Color3(1, 1, 1);
          OI.diffuseColor = new JI.Color3, OI.specularColor = new JI.Color3, OI.emissiveColor = new JI.Color3, OI.ambientColor = new JI.Color3, lI.scaleToRef(.43, OI.diffuseColor), lI.scaleToRef(1.75, OI.ambientColor), OI.freeze();
          const AI = new zI.b("light", new cI.VJ(-.1, 1, -.3), TR);
          AI.diffuse = new JI.Color3(1, 1, 1), AI.specular = new JI.Color3(1, 1, 1), AI.groundColor = new JI.Color3(.5, .5, .5)
        }))
      }(), new HR(II, RI)
    }
  },
  44734: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CapeMaterialPlugin: () => bI,
      HueTintMaterialPlugin: () => xI,
      LifeformMaterialPlugin: () => SI,
      OverlayMaterialPlugin: () => HI
    });
    var WI = sI(44741),
      QI = sI(41184);
    class TI extends((0, WI.c)(QI.d)) {}(0, WI.d)(QI.d, TI);
    var eI = sI(40474);
    class gI extends((0, WI.c)(eI.h)) {}(0, WI.d)(eI.h, gI);
    var MI = sI(41020);
    class OI extends((0, WI.c)(MI.i)) {}(0, WI.d)(MI.i, OI);
    var lI = sI(40496),
      AI = sI(43904),
      cI = sI(40494);
    class zI extends((0, WI.c)(cI.e)) {
      constructor(II, RI, sI) {
        super(II, RI, sI), (0, lI.f)(II)
      }
      dispose(II) {
        (0, lI.i)(this._material), super.dispose(II)
      }
    }(0, WI.d)(cI.e, zI), (0, cI.h)({
      disableUnusedSpecularTerm: WI.b,
      isLightingDisabled: II => II instanceof AI.StandardMaterial && II.disableLighting
    });
    var JI = sI(41921);
    class qI extends((0, WI.c)(JI.i)) {}(0, WI.d)(JI.i, qI);
    var XI = sI(42014),
      wI = sI(40363),
      EI = sI(41311),
      kI = sI(40490);
    class bI extends((0, WI.c)(XI.e)) {}(0, WI.d)(XI.e, bI);
    class xI extends((0, WI.c)(wI.d)) {}(0, WI.d)(wI.d, xI);
    class SI extends((0, WI.c)(EI.l)) {}(0, WI.d)(EI.l, SI);
    class HI extends((0, WI.c)(kI.d)) {}(0, WI.d)(kI.d, HI)
  },
  36521: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(1611);

    function QI() {
      var II, RI;
      return null !== (II = null === (RI = screen.orientation) || void 0 === RI ? void 0 : RI.type) && void 0 !== II ? II : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const TI = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && QI() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = QI(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, WI.rq)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const II of this.resizers) II()
          }
        }), 1e3)
      }
      heldSizer(II) {
        let RI = !1;
        return () => {
          if (RI && this.isHeld()) return null;
          const sI = II();
          return RI ||= null !== sI, sI
        }
      }
      onRelease(II) {
        return this.resizers.add(II), () => {
          this.resizers.delete(II)
        }
      }
    }
  },
  38984: (II, RI, sI) => {
    function WI(II, RI, sI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, RI).getContext("2d", sI);
      const WI = document.createElement("canvas");
      return WI.width = II, WI.height = RI, WI.getContext("2d", sI)
    }

    function QI(II, RI) {
      return II.getContext("2d", RI)
    }
    sI.d(RI, {
      d: () => QI,
      f: () => WI
    })
  },
  44797: (II, RI, sI) => {
    function WI(II, RI, sI) {
      return new Promise((WI => {
        const QI = setTimeout((() => {
            TI(), WI(null)
          }), sI),
          TI = RI((() => {
            clearTimeout(QI);
            const RI = II();
            WI(null === RI ? null : function(II) {
              if (0 === II.width || 0 === II.height) return null;
              const RI = document.createElement("canvas");
              RI.width = II.width, RI.height = II.height;
              const sI = RI.getContext("2d");
              return sI ? (sI.drawImage(II, 0, 0), RI) : null
            }(RI))
          }))
      }))
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  38968: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      g: () => TI
    });
    const WI = 4e5,
      QI = 2;

    function TI(II, RI, sI) {
      let [TI, eI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, RI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WI, MI = Math.min(Number.isFinite(sI) && sI > 0 ? sI : 1, QI);
      const OI = Math.max(0, TI, II) * Math.max(0, eI, RI) * MI * MI;
      return OI > gI && (MI *= Math.sqrt(gI / OI)), [Math.max(1, Math.floor(Math.max(0, II) * MI)), Math.max(1, Math.floor(Math.max(0, RI) * MI))]
    }
  },
  10878: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => eI,
      j: () => gI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = "touchSprintChanged";
    let TI = !0;

    function eI() {
      return TI
    }

    function gI(II) {
      II !== TI && (TI = II, WI.m.QA(QI, II))
    }

    function MI(II, RI) {
      return null !== II && null !== RI && II > RI
    }
  },
  39086: (II, RI, sI) => {
    function WI() {
      return sI(39088)
    }

    function QI() {
      return sI(39092)
    }

    function TI(II) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(II)
    }
    sI.d(RI, {
      d: () => TI,
      f: () => WI,
      i: () => QI
    })
  },
  44741: (II, RI, sI) => {
    sI.d(RI, {
      b: () => fI,
      c: () => kI,
      d: () => oI
    });
    var WI = sI(43904),
      QI = sI(44746),
      TI = sI(44792),
      eI = sI(44751),
      gI = sI(40989),
      MI = sI(40998),
      OI = sI(41005),
      lI = sI(41008),
      AI = sI(40459),
      cI = sI(40422),
      zI = sI(40430),
      JI = sI(44759),
      qI = sI(40394),
      XI = sI(40412),
      wI = sI(40378);

    function EI(II, RI) {
      return Object.assign((function(II, sI, WI, QI) {
        return RI(this.featureState, II, sI, WI, QI)
      }), {
        AA: II
      })
    }

    function kI(II) {
      const RI = class extends JI.b {
          constructor(RI, sI) {
            const WI = (0, XI.Y)(RI),
              QI = WI && (0, XI.r)(WI, II.name);
            for (var TI = arguments.length, eI = new Array(TI > 2 ? TI - 2 : 0), gI = 2; gI < TI; gI++) eI[gI - 2] = arguments[gI];
            super(RI, II.name, II.priority, QI ? QI.defines : II.defines(...eI), !1), this.featureState = void 0, this.featureState = sI, this._pluginManager._addPlugin(this), this._enable(!0), (0, XI.s)(this._material, II, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return II.className
          }
          isCompatible(II) {
            return II === wI.d.GLSL || II === wI.d.WGSL
          }
        },
        sI = (0, qI.f)(II);
      for (const [WI, QI] of Object.entries(qI.c)) {
        const TI = II[WI];
        if (TI) {
          const II = sI[WI];
          Object.defineProperty(RI.prototype, QI, {
            value: EI(TI, II),
            writable: !0,
            configurable: !0
          })
        }
      }
      return RI
    }
    class bI extends(kI(gI.d)) {}
    var xI = sI(43448),
      SI = sI(44766),
      HI = sI(44775);

    function pI(II, RI, sI) {
      return (0, HI.h)(sI, RI.urls, (() => async function(II, RI, sI) {
        const {
          width: WI
        } = II[0].getSize(), QI = II.map(((II, sI) => {
          var QI;
          const TI = Math.round(II.getSize().height / WI),
            eI = null === RI || void 0 === RI ? void 0 : RI[sI];
          return {
            pixels: eI && eI.byteLength === WI * WI * TI * 4 ? eI : null !== (QI = vI.get(II.getInternalTexture())) && void 0 !== QI ? QI : II._readPixelsSync(),
            layers: TI
          }
        })), TI = Math.min(sI.iJ().getCaps().texture2DArrayMaxLayerCount, 256), gI = (0, HI.d)(QI, WI, TI).map((II => {
          let {
            pixels: RI,
            layers: QI
          } = II;
          return {
            atlas: new SI.e(RI, WI, WI, QI, xI.b.TEXTUREFORMAT_RGBA, sI, !0, !1, eI.c.NEAREST_NEAREST_MIPLINEAR),
            layers: QI
          }
        }));
        return II.forEach(((II, RI) => {
          const WI = II.getInternalTexture();
          vI.has(WI) || (! function(II, RI) {
            const sI = RI.createRawTexture(new Uint8Array(4), 1, 1, xI.b.TEXTUREFORMAT_RGBA, !1, !1, eI.c.NEAREST_SAMPLINGMODE);
            II._hardwareTexture.release(), RI.unbindAllTextures(), sI._swapAndDie(II, !1)
          }(WI, sI.iJ()), vI.set(WI, QI[RI].pixels))
        })), gI
      }(II, RI.pixels, sI)))
    }
    const vI = new WeakMap;
    var KI = sI(41011);
    class rI extends(kI(MI.k)) {
      constructor(II, RI) {
        super(II, RI), this.loaded = new Set, this.mirrors = void 0, this.mirrors = RI.textures.map((II => II.mirror)), RI.useWebGL2 && !RI.imagesPerAtlas.length && RI.textureAtlases.splice(0, RI.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((II, RI) => {
          II.onLoadObservable.add((II => {
            this.setTextureArrayData(II, RI).catch((II => {
              console.error(`Failed to build the texture arrays, at atlas ${RI}`, II)
            }))
          }))
        })), (0, KI.n)(RI, II.shaderLanguage)
      }
      async setTextureArrayData(II, RI) {
        const sI = this.featureState,
          {
            width: WI,
            height: QI
          } = II.getSize(),
          TI = this._material.shaderLanguage;
        if (!sI.useWebGL2) return void(0, KI.g)(this._material, sI, RI, WI, Math.round(QI / WI), TI);
        if (this.loaded.add(RI), this.loaded.size < this.mirrors.length) return;
        const eI = await pI(this.mirrors, sI.sources, this._material.rU());
        (0, KI.e)(this._material, sI, eI, WI, TI)
      }
    }
    var dI = sI(44778),
      jI = sI(43951),
      nI = sI(40238),
      ZI = sI(44786),
      LI = sI(44057),
      CI = sI(43939),
      FI = sI(44713),
      iI = sI(40654),
      mI = sI(44789);
    class VI extends dI.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const DI = {
      Mesh: ZI.c,
      TransformNode: FI.c,
      TA: dI.c,
      VertexBuffer: dI.g,
      BoundingInfo: jI.e,
      VJ: nI.VJ,
      ArenaBuffer: VI,
      SubMesh: CI.b,
      VertexData: LI.e,
      MirroredGeometry: mI.e,
      meshFromArrays: mI.i,
      plainMeshFromArrays: mI.m
    };
    (0, iI.e)(DI);
    var BI = sI(40496);
    class tI extends(kI(lI.f)) {
      constructor(II, RI) {
        if (super(II, RI), II instanceof WI.StandardMaterial && RI.dirLightCount > 0) {
          const RI = II,
            sI = RI._blockDirtyMechanism;
          RI._blockDirtyMechanism = !0, II.disableLighting = !0, RI._blockDirtyMechanism = sI;
          const WI = (0, XI.Y)(II);
          WI && (WI.disableLighting = !0, (0, XI.W)(WI))
        }(0, BI.f)(II)
      }
      dispose(II) {
        (0, BI.i)(this._material), super.dispose(II)
      }
    }

    function fI(II, RI) {
      if (!(RI instanceof WI.StandardMaterial) || RI.specularTexture) return;
      const {
        r: sI,
        g: QI,
        b: TI
      } = RI.specularColor;
      0 === sI && 0 === QI && 0 === TI && (II.SPECULARTERM = !1)
    }(0, lI.e)({
      disableUnusedSpecularTerm: fI
    });
    var YI = sI(40432),
      UI = sI(40663);
    const GI = new RegExp(`^#define ${OI.e}\\s*$`, "m");
    class uI extends(kI(OI.i)) {
      constructor(II, RI) {
        super(II, RI), this.pJ = !1, RI.ditherOnlyWhileFading && (UI.h.add(II), this.prewarmDitherTwins(II))
      }
      prewarmDitherTwins(II) {
        const RI = new WeakSet;
        II.onEffectCreatedObservable.add((sI => {
          let {
            effect: WI,
            subMesh: QI
          } = sI;
          if (this.featureState.prewarmingDither || RI.has(WI)) return;
          RI.add(WI);
          const TI = null === QI || void 0 === QI ? void 0 : QI.getMesh();
          TI && !GI.test(WI.defines) && II.rU().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(TI) || RI.delete(WI)
          }))
        }))
      }
      prewarmDither(II) {
        if (this.pJ || II.rC()) return !1;
        const RI = new CI.b(0, 0, 0, 0, 0, II, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(II, RI)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== RI.effect
      }
      dispose(II) {
        this.pJ = !0, super.dispose(II)
      }
    }
    class NI extends(kI(AI.e)) {}
    const aI = new Map;

    function oI(II, RI) {
      aI.set(II, RI)
    }
    oI(gI.d, bI), oI(MI.k, rI), oI(OI.i, uI), oI(lI.f, tI), oI(AI.e, NI), (0, cI.b)({
      create: (II, RI) => {
        const sI = new WI.StandardMaterial(II.name, RI);
        return (0, YI.k)(II, sI), sI.detailMap._pluginDefineNames
      },
      write: (II, RI, sI) => {
        (0, YI.N)(II.mirror, RI, sI)
      },
      addFeature: (II, RI, sI) => {
        const WI = aI.get(RI.feature);
        if (!WI) throw new Error(`${RI.feature.name} has no plugin class (registerPluginClass)`);
        new WI(II.mirror, RI.state, ...sI)
      },
      texture: (II, RI, sI) => {
        let {
          url: WI,
          noMipmap: QI,
          invertY: TI,
          samplingMode: gI,
          data: MI,
          sets: OI
        } = sI;
        if (!MI) {
          const sI = new eI.c(WI, RI, QI, TI, gI);
          return Object.assign(sI, OI), void(0, zI.N)(II, sI)
        }
        const lI = {},
          AI = new Promise(((II, RI) => {
            lI.onLoad = II, lI.onError = (II, sI) => {
              RI(new Error(`${MI.context}: ${(null===sI||void 0===sI?void 0:sI.message)||II||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: cI,
            bytes: JI,
            label: qI
          } = MI,
          XI = {
            noMipmap: QI,
            invertY: !1,
            samplingMode: gI,
            ...lI,
            mimeType: cI,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          wI = new eI.c(null, RI, XI);
        YI.m.set(wI, AI), Object.assign(wI, OI), wI.updateURL(WI, JI);
        const EI = wI.getInternalTexture();
        EI && (EI.label = qI), II.uvSet = wI.coordinatesIndex, II.matrix.set((0, YI.G)(wI)), (0, zI.N)(II, wI)
      },
      cube: (II, RI, sI) => {
        let {
          rootUrl: WI,
          files: TI,
          noMipmap: gI,
          luminance: MI
        } = sI;
        const {
          samplingMode: OI
        } = II.sampler, lI = OI === (0, zI.z)(gI) ? null : () => {
          (0, YI.C)(AI, OI)
        }, AI = new QI.d(WI, RI, null, gI, TI, lI, null, (0, zI.y)(MI));
        AI.coordinatesMode = eI.c.SKYBOX_MODE, (0, zI.N)(II, AI)
      },
      canvas: (II, RI, sI) => {
        let {
          width: WI,
          height: QI,
          mipmaps: gI,
          samplingMode: MI,
          hasAlpha: OI = !1,
          wrap: lI = eI.c.CLAMP_ADDRESSMODE
        } = sI;
        const AI = new TI.d(RI, {
          width: WI,
          height: QI
        }, II, gI, MI);
        AI.hasAlpha = OI, AI.wrapU = lI, AI.wrapV = lI;
        const cI = (0, YI.r)(AI);
        return (0, YI.v)(cI, AI), cI
      }
    })
  },
  44789: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => AI,
      m: () => cI
    });
    var WI = sI(44778),
      QI = sI(43690),
      TI = sI(43951),
      eI = sI(44061),
      gI = sI(44786),
      MI = sI(44057),
      OI = sI(40550);
    class lI extends eI.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (II, RI) => {
          this.releaseUnlessInstanced(RI)
        }, this.onLinked = null
      }
      link(II) {
        var RI;
        (0, OI.i)(II), this.model = II, null === (RI = this.onLinked) || void 0 === RI || RI.call(this, II)
      }
      relink() {
        this.release();
        const II = [];
        for (const QI of Object.values(this._vertexBuffers))
          if (!QI.getIsInstanced()) {
            const {
              byteOffset: RI,
              byteStride: sI,
              type: WI,
              normalized: TI
            } = QI;
            II.push({
              kind: QI.getKind(),
              data: QI.getData(),
              offset: RI,
              stride: sI,
              components: QI.getSize(),
              glType: WI,
              isNormalized: TI
            })
          } const RI = this._indices.length ? this._indices : null,
          {
            minimum: sI,
            maximum: WI
          } = this.extend;
        this.link(new OI.f(II, RI, this.getTotalVertices(), new Float64Array(sI.AeI()), new Float64Array(WI.AeI())))
      }
      copy(II) {
        if (!this.model) return super.copy(II);
        const RI = new lI(II, this.rU()),
          sI = this.ceI(void 0, !0);
        sI && RI.setIndices(sI);
        let eI = !1;
        for (const TI in this._vertexBuffers) {
          const II = this._vertexBuffers[TI],
            sI = II.getData();
          if (!sI) continue;
          const gI = II.getSize(),
            {
              type: MI,
              byteOffset: OI,
              byteStride: lI,
              normalized: AI
            } = II;
          eI ||= II.isUpdatable();
          const cI = II.getIsInstanced() ? (sI instanceof Array ? 4 * sI.length : sI.byteLength) / lI : this.getTotalVertices(),
            zI = (0, QI.p)(sI, gI, MI, OI, lI, cI, !0),
            JI = {
              updatable: II.isUpdatable(),
              stride: gI,
              type: MI,
              normalized: AI,
              takeBufferOwnership: !0,
              instanced: II.getIsInstanced()
            };
          RI.setVerticesBuffer(new WI.g(this.iJ(), zI, TI, JI), cI)
        }
        return RI._updatable = eI, RI._boundingInfo = new TI.e(this.extend.minimum, this.extend.maximum), RI.relink(), RI
      }
      static mergeMeshes(II, RI, sI, WI, QI, TI) {
        const MI = II[0].rU(),
          OI = new gI.c(II[0].name + "_merged", MI),
          AI = new lI(eI.d.RandomId(), MI, void 0, !1, OI);
        try {
          if (!gI.c.MergeMeshes(II, RI, sI, OI, QI, TI)) return OI.dispose(), null
        } catch (cI) {
          throw OI.dispose(), cI
        }
        return AI.relink(), OI
      }
      removeVerticesData(II) {
        this.releaseUnlessInstanced(II), super.removeVerticesData(II)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(II) {
        var RI;
        II && null !== (RI = this.getVertexBuffer(II)) && void 0 !== RI && RI.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, OI.o)(this.model), this.model = null)
      }
    }

    function AI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gI.c(II, sI);
      const QI = (0, OI.h)(RI),
        {
          positions: TI,
          normals: AI,
          uvs: cI,
          indices: zI,
          named: JI = {}
        } = RI,
        qI = new MI.e;
      qI.positions = TI, qI.normals = null !== AI && void 0 !== AI ? AI : null, qI.uvs = null !== cI && void 0 !== cI ? cI : null, qI.indices = zI;
      const XI = new lI(eI.d.RandomId(), sI, qI, !1, WI);
      for (const {
          kind: eI,
          components: gI
        }
        of QI.vertexAttributes) eI in JI && WI.setVerticesData(eI, JI[eI], !1, gI);
      return XI.link(QI), WI
    }

    function cI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const QI = new gI.c(II, sI),
        {
          positions: TI,
          normals: eI,
          uvs: OI,
          indices: lI
        } = RI;
      return Object.assign(new MI.e, {
        positions: TI,
        normals: eI,
        uvs: OI,
        indices: lI
      }).applyToMesh(QI, WI), QI
    }
  },
  44775: (II, RI, sI) => {
    function WI(II, RI, sI) {
      const WI = RI * RI * 4,
        QI = II[0].layers,
        TI = QI * (II.length - 1) + II[II.length - 1].layers,
        eI = new Uint8Array(TI * WI);
      II.forEach(((RI, sI) => {
        const TI = sI + 1 < II.length ? Math.min(RI.layers, QI) : RI.layers;
        eI.set(new Uint8Array(RI.pixels.buffer, RI.pixels.byteOffset, TI * WI), sI * QI * WI)
      }));
      const gI = Math.max(1, Math.min(TI, sI || TI));
      if (gI === TI) return [{
        pixels: eI,
        layers: TI
      }];
      const MI = [];
      for (let OI = 0; OI < TI; OI += gI) {
        const II = Math.min(TI, OI + gI);
        MI.push({
          pixels: eI.slice(OI * WI, II * WI),
          layers: II - OI
        })
      }
      return MI
    }
    sI.d(RI, {
      d: () => WI,
      h: () => TI
    });
    const QI = new WeakMap;

    function TI(II, RI, sI) {
      var WI, TI;
      const eI = null !== (WI = QI.get(II)) && void 0 !== WI ? WI : new Map;
      QI.set(II, eI);
      const gI = null !== (TI = eI.get(RI[0])) && void 0 !== TI ? TI : [];
      eI.set(RI[0], gI);
      const MI = gI.find((II => II.urls.length === RI.length && II.urls.every(((II, sI) => II === RI[sI]))));
      if (MI) return MI.built;
      const OI = {
        urls: [...RI],
        built: sI()
      };
      return gI.push(OI), OI.built.catch((() => {
        gI.splice(gI.indexOf(OI), 1)
      })), OI.built
    }
  },
  39088: (II, RI, sI) => {
    II.exports = sI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39092: (II, RI, sI) => {
    II.exports = sI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);