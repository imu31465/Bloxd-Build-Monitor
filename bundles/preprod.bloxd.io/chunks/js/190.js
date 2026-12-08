export const id = 190;
export const ids = [190];
export const modules = {
  11175: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => wP,
      i: () => gP,
      m: () => IP,
      p: () => lP,
      s: () => vP
    });
    var AP = RP(23),
      fP = RP(2400),
      sP = RP(1740),
      SP = RP(1725);
    const GP = PP => {
        var JP, RP;
        return (0, SP.m)() && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getGlyphForNoaAction(PP)) && void 0 !== JP ? JP : null
      },
      lP = "controllerGlyph:",
      wP = PP => {
        var JP, RP;
        return null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconName(PP)) && void 0 !== JP ? JP : `${lP}xbox/${PP}`
      },
      IP = PP => PP.startsWith(lP),
      gP = PP => {
        var JP, RP;
        return IP(PP) && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconUrl(PP)) && void 0 !== JP ? JP : null
      },
      jP = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", SP.e, fP.f, fP.d],
      vP = PP => {
        const JP = jP.map((JP => AP.m.subscribe(JP, PP)));
        return () => {
          for (const PP of JP) AP.m.unsubscribe(PP)
        }
      }
  },
  45632: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => pP,
      g: () => jP,
      j: () => yP,
      n: () => vP,
      q: () => zP
    });
    var AP = RP(433),
      fP = RP(2951),
      sP = RP(151),
      SP = RP(40965),
      GP = RP(41201),
      lP = RP(41055),
      wP = RP(41431);
    class IP {
      constructor(PP, JP) {
        this.pose = PP, this.nodes = void 0, this.nodes = PP.boneNames.map((PP => JP.get(PP)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(PP, JP), (0, wP.p)(this.pose, this.nodes)
      }
    }

    function gP(PP) {
      PP.unfreezeWorldMatrix();
      for (const JP of PP.getChildren()) gP(JP)
    }
    async function jP(PP, JP, RP, AP) {
      let {
        keepTransforms: fP,
        backFaceCulling: sP
      } = AP;
      const SP = await (0, lP.m)(JP, PP),
        GP = (0, lP.i)(null !== RP && void 0 !== RP ? RP : JP, PP, void 0, sP);
      (0, lP.q)(SP, GP, {
        keepTransforms: fP,
        backFaceCulling: sP,
        onProcessedMesh: JP => {
          PP.JGP(JP, !1), JP.isVisible = !1
        }
      });
      for (const lP of SP.rootNodes) gP(lP);
      return SP
    }

    function vP(PP, JP) {
      for (const RP of [PP, ...PP.getChildMeshes()]) "isVisible" in RP && (RP.isVisible = JP)
    }

    function yP(PP) {
      const JP = new Map;
      for (const RP of PP.getNodes()) JP.set(RP.name, RP);
      return JP
    }

    function zP(PP, JP, RP, AP) {
      vP(PP, !0), (0, lP.u)(PP, JP.overlayColour), RP.attachTransformNode(PP, AP, RP.getNamedNode(AP, JP.destNode))
    }
    class pP {
      constructor(PP, JP, RP) {
        this.Rp = PP, this.thinInstMgr = JP, this.WU = RP, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(PP) {
        const {
          modelGlb: JP,
          texture: RP,
          animation: AP
        } = PP, fP = (0, lP.l)(JP, RP);
        return fP in this.modelCache || (this.modelCache[fP] = (async () => {
          try {
            const fP = yP(await jP(this.Rp, JP, RP, (0, GP.e)(PP))),
              sP = void 0 === AP ? null : (0, wP.j)(AP, (PP => {
                const JP = fP.get(PP);
                return JP ? (0, wP.g)(JP) : null
              }));
            return {
              nodesByName: fP,
              bones: null === sP ? null : new IP(sP, fP)
            }
          } catch (sP) {
            throw delete this.modelCache[fP], console.error(`Failed to load preview attachment ${fP}:`, sP), sP
          }
        })()), this.modelCache[fP]
      }
      async update(PP, JP) {
        var RP;
        const {
          thinInstMgr: sP,
          WU: SP
        } = this;
        this.cosmeticNames[PP] = JP;
        const GP = this.attachmentsByType[PP];
        if (GP)
          for (const {
              mesh: fP,
              destNode: wP,
              bones: IP,
              walkPosed: gP
            }
            of GP) {
            null !== IP && (0, AP.tb)(this.shownBones, IP), null === gP || void 0 === gP || gP.write(0, 0), vP(fP, !1);
            const PP = sP.getNamedNode(SP, wP);
            sP.detachTransformNodeIfFound(fP, SP, PP)
          }
        this.attachmentsByType[PP] = [];
        const lP = (0, fP.j)(PP, JP);
        if (null !== lP && void 0 !== lP && null !== (RP = lP.attachments) && void 0 !== RP && RP.length)
          for (const AP of lP.attachments) {
            let RP;
            try {
              RP = await this.loadModel(AP)
            } catch {
              continue
            }
            if (this.cosmeticNames[PP] !== JP) return;
            const fP = RP.nodesByName.get(AP.modelNode);
            fP ? (zP(fP, AP, sP, SP), this.attachmentsByType[PP].push({
              mesh: fP,
              modelGlb: AP.modelGlb,
              destNode: AP.destNode,
              nodesByName: RP.nodesByName,
              bones: RP.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== RP.bones && this.shownBones.push(RP.bones)) : console.error(`Preview attachment node ${AP.modelNode} not found in ${AP.modelGlb}`)
          }
      }
      writeWalk(PP, JP, RP) {
        for (const AP in this.attachmentsByType)
          for (const fP of this.attachmentsByType[AP]) {
            const AP = null === fP.bones ? (0, sP.b)(PP.attachmentClips, fP.modelGlb) : void 0,
              SP = void 0 === AP ? null : xP(fP, AP);
            null !== SP && (SP.write(JP * SP.lengthSeconds, RP), fP.walkPosed = 0 === RP ? null : SP)
          }
      }
      writePoses(PP) {
        for (const JP of this.shownBones) JP.write(PP)
      }
    }

    function xP(PP, JP) {
      let RP = PP.walkBones.get(JP);
      if (void 0 === RP) {
        const {
          nodesByName: AP
        } = PP, fP = (0, wP.j)(JP, (PP => {
          const JP = AP.get(PP);
          return JP ? (JP.rotationQuaternion ??= SP.Quaternion.FromEulerVector(JP.rotation), (0, wP.g)(JP)) : null
        }));
        RP = null === fP ? null : new IP(fP, AP), PP.walkBones.set(JP, RP)
      }
      return RP
    }
  },
  45700: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      openCharacterPreview: () => rJ
    });
    var AP = RP(42042),
      fP = RP(3016),
      sP = RP(752),
      SP = RP(41034),
      GP = RP(2956),
      lP = RP(41029),
      wP = RP(44379),
      IP = RP(44638),
      gP = RP(45597),
      jP = RP(40965),
      vP = RP(44799),
      yP = RP(41084),
      zP = RP(44819),
      pP = RP(45655),
      xP = RP(40959),
      LP = RP(45632),
      HP = RP(45623),
      ZP = RP(41139),
      nP = RP(42771),
      DP = RP(41167),
      TP = RP(43220),
      hP = RP(43232),
      aP = RP(43205),
      YP = RP(5319),
      iP = RP(41431);
    const WP = [0, 1, 0];
    class mP {
      constructor(PP) {
        this.node = PP, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const JP of PP.getChildTransformNodes()) this.nodesByName.set(JP.name, JP), this.rests.set(JP.name, (0, iP.g)(JP))
      }
      play(PP, JP) {
        const RP = this.clip(PP);
        RP && (RP.pose.pose(JP), (0, iP.p)(RP.pose, RP.nodes))
      }
      clip(PP) {
        let JP = this.clips.get(PP);
        if (void 0 === JP) {
          const RP = (0, iP.j)(PP, (PP => {
            var JP;
            return null !== (JP = this.rests.get(PP)) && void 0 !== JP ? JP : null
          }));
          JP = RP && {
            pose: RP,
            nodes: RP.boneNames.map((PP => this.nodesByName.get(PP)))
          }, this.clips.set(PP, JP)
        }
        return JP
      }
    }

    function OP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new jP.Cy(PP[0] * JP, PP[1] * JP, PP[2] * JP)
    }
    class rP {
      constructor(PP, JP) {
        this.Rp = PP, this.scale = JP, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(PP) {
        var JP;
        this.petName = PP, null === (JP = this.shownPet) || void 0 === JP || JP.node.lD(!1), this.shownPet = null;
        const RP = (0, DP.h)(PP);
        if (!RP) return;
        let AP;
        try {
          AP = await this.petNode(RP.model)
        } catch {
          return
        }
        this.petName === PP && (AP.node.lD(!0), this.shownPet = AP)
      }
      setAura(PP) {
        const JP = (0, DP.f)(PP);
        return PP === this.auraName && JP === this.auraTuning || (this.auraName = PP, this.auraTuning = JP, this.auraDrawn = this.showAura(PP, JP)), this.auraDrawn
      }
      async showAura(PP, JP) {
        var RP, AP, fP;
        const sP = ++this.auraSeq;
        if (null === (RP = this.aura) || void 0 === RP || RP.dispose(!1), this.aura = null, !JP) return;
        const SP = await (0, nP.k)().catch((JP => (console.error(`Couldn't load the preview's particles for ${PP}:`, JP), null)));
        if (!SP || sP !== this.auraSeq) return;
        const {
          scale: GP
        } = this, {
          opts: lP,
          half: wP
        } = (0, hP.e)(JP), IP = SP(this.Rp, `aura|${PP}`, lP.capacity), gP = this.particleTexture(JP.particles.texture);
        IP.texture = gP, (0, aP.e)(IP, {
          ...lP,
          minSize: lP.minSize * GP,
          maxSize: lP.maxSize * GP,
          minEmitPower: lP.minEmitPower * GP,
          maxEmitPower: lP.maxEmitPower * GP,
          gravity: lP.gravity && [lP.gravity[0] * GP, lP.gravity[1] * GP, lP.gravity[2] * GP]
        }), IP.emitRate = lP.emitRate, IP.createBoxEmitter(OP(null !== (AP = lP.dir1) && void 0 !== AP ? AP : WP), OP(null !== (fP = lP.dir2) && void 0 !== fP ? fP : WP), OP(wP, -GP), OP(wP, GP));
        const [vP, yP, zP] = JP.offset;
        IP.emitter = new jP.Cy(vP * GP, (yP - 1) * GP, zP * GP), IP.start(), this.aura = IP;
        const pP = gP.mirror;
        pP.isReady() || pP.loadingError || await new Promise((JP => {
          pP.onLoadObservable.addOnce((() => {
            JP()
          })), pP.getInternalTexture().onErrorObservable.addOnce((RP => {
            let {
              message: AP
            } = RP;
            console.error(`Preview aura ${PP}'s texture failed to load: ${AP}`), JP()
          }))
        }))
      }
      writePose(PP) {
        var JP;
        if (!this.shownPet) return;
        const RP = (0, DP.h)(this.petName),
          {
            scale: AP
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, RP);
        const [fP, sP, SP] = RP.followOffset, {
          node: GP
        } = this.shownPet;
        GP.position.set(fP * AP, (sP + (0, TP.h)(RP, PP) - 1) * AP, SP * AP), GP.rotation.y = RP.yawOffset, GP.rg.BRP(RP.scale * AP), null !== (JP = RP.clips) && void 0 !== JP && JP.fly && this.shownPet.play(RP.clips.fly, PP)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(PP, JP) {
        var RP, AP, fP;
        const {
          node: sP
        } = PP;
        sP.position.BRP(0), sP.rotation.y = JP.yawOffset, sP.rg.BRP(1);
        const SP = null !== (RP = null === (AP = JP.clips) || void 0 === AP ? void 0 : AP.perch) && void 0 !== RP ? RP : null === (fP = JP.clips) || void 0 === fP ? void 0 : fP.fly;
        SP && PP.play(SP, 0);
        const {
          min: GP,
          max: lP
        } = sP.getHierarchyBoundingVectors(!0), wP = 2 * this.scale / (lP.y - GP.y);
        sP.rg.BRP(wP), sP.position.set(-(GP.x + lP.x) / 2 * wP, -(GP.y + lP.y) / 2 * wP, -(GP.z + lP.z) / 2 * wP)
      }
      petNode(PP) {
        let JP = this.petNodes.get(PP);
        return JP || (JP = (0, LP.g)(this.Rp, PP, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((JP => {
          const RP = new HP.c(`pet|${PP}`, this.Rp);
          RP.lD(!1);
          for (const PP of JP.rootNodes) PP.parent = RP, (0, LP.n)(PP, !0);
          return new mP(RP)
        }), (JP => {
          throw this.petNodes.delete(PP), console.error(`Failed to load preview pet ${PP}:`, JP), JP
        })), this.petNodes.set(PP, JP)), JP
      }
      particleTexture(PP) {
        let JP = this.particleTextures.get(PP);
        return JP || (JP = (0, ZP.n)(this.Rp, (0, YP.g)(PP)), this.particleTextures.set(PP, JP)), JP
      }
    }
    var XP = RP(44955),
      oP = RP(44969),
      NP = RP(44984);

    function cP(PP) {
      const JP = [],
        RP = [],
        AP = [],
        fP = [],
        sP = void 0 !== PP.width ? PP.width : void 0 !== PP.size ? PP.size : 1,
        SP = void 0 !== PP.height ? PP.height : void 0 !== PP.size ? PP.size : 1,
        GP = 0 === PP.sideOrientation ? 0 : PP.sideOrientation || oP.b.DEFAULTSIDE,
        lP = sP / 2,
        wP = SP / 2;
      RP.push(-lP, -wP, 0), AP.push(0, 0, -1), fP.push(0, NP.d ? 1 : 0), RP.push(lP, -wP, 0), AP.push(0, 0, -1), fP.push(1, NP.d ? 1 : 0), RP.push(lP, wP, 0), AP.push(0, 0, -1), fP.push(1, NP.d ? 0 : 1), RP.push(-lP, wP, 0), AP.push(0, 0, -1), fP.push(0, NP.d ? 0 : 1), JP.push(0), JP.push(1), JP.push(2), JP.push(0), JP.push(2), JP.push(3), oP.b._ComputeSides(GP, RP, JP, AP, fP, PP.frontUVs, PP.backUVs);
      const IP = new oP.b;
      return IP.indices = JP, IP.positions = RP, IP.normals = AP, IP.uvs = fP, IP
    }

    function FP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AP = new XP.c(PP, RP);
      JP.sideOrientation = XP.c._GetDefaultSideOrientation(JP.sideOrientation), AP._originalBuilderSideOrientation = JP.sideOrientation;
      return cP(JP).applyToMesh(AP, JP.updatable), JP.sourcePlane && (AP.translate(JP.sourcePlane.normal, -JP.sourcePlane.d), AP.setDirection(JP.sourcePlane.normal.scale(-1))), AP
    }
    let kP = !1;
    kP || (kP = !0, oP.b.CreatePlane = cP, XP.c.CreatePlane = (PP, JP, RP, AP, fP) => FP(PP, {
      size: JP,
      width: JP,
      height: JP,
      sideOrientation: fP,
      updatable: AP
    }, RP));
    var qP = RP(45692),
      eP = RP(45680),
      dP = RP(39530),
      KP = RP(39550),
      BP = RP(39608),
      QP = RP(42902),
      CP = RP(42928),
      MP = RP(42908);
    class UP {
      constructor(PP, JP) {
        this.scale = JP, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new qP.d("previewNametag", this.canvas, PP, !1, pP.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const RP = new zP.StandardMaterial("previewNametag", PP);
        RP.diffuseTexture = this.texture, RP.useAlphaFromDiffuseTexture = !0, RP.emissiveColor = yP.Color3.White(), RP.disableLighting = !0, this.plane = FP("previewNametag", {
          size: 1
        }, PP), this.plane.material = RP, this.plane.billboardMode = eP.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = MP.b, this.plane.sp = !1, this.plane.lD(!1)
      }
      set(PP) {
        var JP;
        if (PP !== this.shown) {
          if (this.shown = PP, null === (JP = this.stopRedrawing) || void 0 === JP || JP.call(this), this.stopRedrawing = null, null === PP || void 0 === PP || !PP.name) return this.heightPx = 0, void this.plane.lD(!1);
          BP.l.untilLoadedFor(PP.name).then((() => {
            this.shown === PP && (this.draw(PP), this.stopRedrawing = (0, BP.h)((() => {
              this.draw(PP)
            })))
          }))
        }
      }
      update(PP, JP) {
        if (0 === this.heightPx) return;
        const RP = -this.scale,
          AP = CP.e + JP,
          fP = AP * this.scale + RP,
          sP = PP.position,
          SP = Math.hypot(sP.x, sP.y - fP, sP.z) / this.scale,
          GP = 2 * SP * Math.tan(PP.fov / 2) * PP.Ky().getAspectRatio(PP),
          lP = Math.min((0, CP.h)(SP), .9 * GP / (QP.b.TEXT_PLANE_RATIO * this.widthPx)),
          wP = lP * QP.b.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, RP + (AP + .5 * wP - .05) * this.scale, 0);
        const IP = lP * QP.b.TEXT_PLANE_RATIO * this.scale;
        this.plane.rg.set(IP * this.widthPx, IP * this.heightPx, 1)
      }
      draw(PP) {
        const JP = (0, dP.b)(this.canvas),
          RP = (0, KP.c)({
            name: PP.name,
            ranks: PP.ranks,
            colour: PP.nameColour,
            mesh: !0
          }, JP, BP.s);
        if (null === RP) return this.heightPx = 0, void this.plane.lD(!1);
        this.texture.scaleTo(Math.ceil(2 * RP.width), Math.ceil(2 * RP.height)), JP.scale(2, 2), RP.draw(JP), this.texture.update(), this.widthPx = RP.width, this.heightPx = RP.height, this.plane.lD(!0)
      }
    }
    var tP = RP(151),
      bP = RP(43223);
    const VP = CP.e - .05;
    class EP {
      constructor(PP, JP, RP) {
        this.camera = PP, this.scale = JP, this.pitch = RP, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(PP, JP) {
        this.worn.set(PP, JP), this.raise()
      }
      setFits(PP) {
        this.fits = PP, this.raise()
      }
      orbit(PP) {
        this.raiseTo(0), PP(), this.raise()
      }
      raise() {
        let PP = 0;
        for (const [RP, AP] of this.worn) {
          var JP;
          PP = Math.max(PP, null !== (JP = (0, tP.b)(bP.e[RP], AP)) && void 0 !== JP ? JP : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, PP / 64 + .1 - VP) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(PP) {
        const {
          fov: JP
        } = this.camera, RP = this.pitch, AP = PP => Math.cos(RP) + Math.sin(RP) * Math.tan(RP - Math.PI / 2 + PP), fP = (PP - this.applied) / (AP(JP / 2) - AP(-JP / 2));
        this.camera.radius += fP, this.camera.target.y -= fP * AP(-JP / 2), this.applied = PP
      }
    }
    var uP = RP(42393),
      PJ = RP(41699);
    const JJ = (0, PJ.j)(PJ.b, uP.o);
    class RJ {
      constructor(PP, JP) {
        this.animator = PP, this.attachments = JP, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(PP) {
        PP !== this.walk && (this.release(), this.walk = PP, this.cycle = 0)
      }
      write(PP) {
        const {
          walk: JP,
          animator: RP
        } = this;
        null !== JP && (RP.isAnimationPlaying(lP.i.Emote) ? this.release() : (this.cycle = (this.cycle + PP * JJ) % 1, JP.bodyPose(RP).apply(RP, JP.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(JP, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var AJ = RP(42072),
      fJ = RP(41050),
      sJ = (RP(45641), RP(45029), RP(45644), RP(37190)),
      SJ = RP(39479),
      GJ = RP(45705);
    let lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ;
    const DJ = 8.33,
      TJ = document.createElement("canvas");
    async function hJ() {
      await new Promise((PP => {
        setTimeout((() => {
          PP()
        }), 100)
      }))
    }
    TJ.classList.add("CharCustomisationPreviewCanvas");
    const aJ = {};

    function YJ(PP, JP) {
      if (!gJ) return;
      const SP = (0, fP.h)();
      if (SP.mq(!1), AP.c.Player.meshApi.updatePlayerCosmetic(SP.gM, yJ, PP, JP, !0), HJ.wear(PP, JP), "cape" === PP)
        if (JP === sP.c) jJ.lD(!1);
        else {
          jJ.lD(!0);
          jJ.material.diffuseTexture = new pP.d(RP(42851)(`./cape_${JP}.png`), jJ.YM(), {
            invertY: !1,
            samplingMode: pP.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== PP ? "pet" === PP ? aJ.pet = xJ.setPet(JP) : "aura" === PP ? aJ.aura = xJ.setAura(JP) : aJ[PP] = pJ.update(PP, JP) : nJ.set((0, AJ.b)(JP))
    }

    function iJ(PP, JP) {
      const [RP, AP] = (0, SJ.f)(PP, JP, window.devicePixelRatio);
      lJ.setSize(Math.max(RP, Math.floor(PP)), Math.max(AP, Math.floor(JP)))
    }
    let WJ = 0;
    class mJ {
      constructor(PP, JP) {
        var RP;
        this.framing = JP, this.ready = ZJ, this.dev = {
          canvas: () => TJ,
          captureFrame: PP => (0, GJ.b)((() => this.closed ? null : TJ), (PP => {
            const JP = IJ.onAfterRenderObservable.addOnce(PP);
            return () => {
              IJ.onAfterRenderObservable.remove(JP)
            }
          }), PP),
          isolateHead(PP) {
            const JP = vJ.getNodeNames(yJ);
            for (let RP = 0; RP < JP.length; RP++) "HeadMesh" !== JP[RP] && "__root__" !== JP[RP] && "TorsoNode" !== JP[RP] && vJ.setNodeEnabled(yJ, RP, !1);
            if (PP) {
              const PP = vJ.getNamedNode(yJ, "HeadMesh");
              vJ.setNodeDisableColorWrite(yJ, PP, !0, (PP => {
                const JP = new zP.StandardMaterial(`${PP.name}_depthOnly`, PP.YM());
                return JP.disableColorWrite = !0, JP
              }))
            }
            vJ.setPosition(yJ, 0, -12, 0), LJ.set(null), YJ("pet", "pet_none"), YJ("aura", "aura_none"), YJ("walk", "walk_none")
          },
          fitOutfit: PP => {
            HJ.setFits(PP && "player" === this.framing)
          },
          isolatePet() {
            const PP = vJ.getNodeNames(yJ).length;
            for (let JP = 0; JP < PP; JP++) vJ.setNodeEnabled(yJ, JP, !1);
            jJ.lD(!1), YJ("aura", "aura_none"), LJ.set(null), xJ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (RP = LJ) || void 0 === RP || RP.set(null);
        const AP = PP.getBoundingClientRect();
        iJ(AP.width, AP.height), WJ++, lJ.stopRenderLoop(), lJ.runRenderLoop((() => {
          var PP, JP, RP, AP, fP;
          const sP = lJ.getDeltaTime();
          null === (PP = nJ) || void 0 === PP || PP.write(sP), null === (JP = zJ) || void 0 === JP || JP.render(sP);
          const SP = performance.now() / 1e3;
          null === (RP = pJ) || void 0 === RP || RP.writePoses(SP), null === (AP = xJ) || void 0 === AP || AP.writePose(SP), null === (fP = LJ) || void 0 === fP || fP.update(wJ, HJ.rise), IJ.render()
        }))
      }
      isReady() {
        return !!gJ
      }
      setCosmetic(PP, JP) {
        YJ(PP, JP)
      }
      setArmour(PP) {}
      setParked(PP) {}
      setStill(PP) {}
      setNametag(PP) {
        var JP;
        null === (JP = LJ) || void 0 === JP || JP.set(PP)
      }
      playEmote(PP) {
        if (!zJ) return;
        if (!PP) return void zJ.stopAnimation(lP.i.Emote);
        const JP = (0, SP.g)((0, GP.g)(PP).animation);
        zJ.startAnimation(JP, lP.i.Emote, 0, GP.b)
      }
      async untilDrawn(PP) {
        if (await hJ(), "cape" === PP && jJ) {
          const PP = jJ.material,
            JP = null === PP || void 0 === PP ? void 0 : PP.diffuseTexture;
          JP && !JP.isReady() && (await new Promise((PP => {
            JP.onLoadObservable.addOnce((() => {
              PP()
            }))
          })), await hJ())
        }
        aJ[PP] && (await aJ[PP], await hJ()), await IJ.whenReadyAsync(), await new Promise((PP => {
          IJ.onAfterRenderObservable.addOnce((() => {
            PP()
          }))
        }))
      }
      setOrbit(PP) {
        OJ(PP)
      }
      resetCamera() {
        wJ.inertialAlphaOffset = 0, wJ.inertialBetaOffset = 0, wJ.inertialRadiusOffset = 0, HJ.setFits("player" === this.framing), OJ(sJ.d[this.framing])
      }
      resize(PP, JP) {
        iJ(PP, JP)
      }
      close() {
        var PP;
        this.closed || (this.closed = !0, WJ--, 0 === WJ && (lJ.stopRenderLoop(), null === (PP = LJ) || void 0 === PP || PP.set(null)))
      }
    }

    function OJ(PP) {
      let {
        yaw: JP,
        pitch: RP,
        radius: AP,
        target: fP
      } = PP;
      HJ.orbit((() => {
        wJ.alpha = JP, wJ.beta = RP, AP && (wJ.radius = AP), fP && wJ.target.set(fP[0], fP[1], fP[2])
      }))
    }

    function rJ(PP, JP) {
      return PP.appendChild(TJ), lJ || function() {
        lJ = new wP.c(TJ, !0, {
          preserveDrawingBuffer: !0
        });
        const PP = (0, fP.h)();
        lJ.RGP = PP.og.engine.RGP, IJ = new IP.b(lJ), IJ.clearColor = new yP.c(0, 0, 0, 0), IJ.ambientColor = new yP.Color3(1, 1, 1), wJ = new gP.e("vx", 0, 0, 1, jP.Cy.Zero(), IJ), wJ.attachControl(TJ, !0), wJ.panningSensibility = 0, HJ = new EP(wJ, DJ, sJ.d.player.pitch), ZJ = (0, AP.u)("Player", IJ, !0).then((JP => {
          gJ = JP.meshApi, jJ = JP.capeMesh, vJ = PP.og.aU, yJ = (0, AP.h)("Player", DJ, !0, !0), vJ.setPosition(yJ, 0, -DJ, 0);
          const RP = vJ.getNamedNode(yJ, "BodyMesh");
          vJ.attachTransformNode(jJ, yJ, RP), vJ.set(yJ, "aOpacity", 1), vJ.TE(yJ, "aOpacity", 1), pJ = new LP.c(IJ, vJ, yJ), xJ = new rP(IJ, DJ), LJ = new UP(IJ, DJ), zJ = new xP.AnimatorState, zJ.mj = PP, zJ.thinInstMgr = vJ, zJ.WU = yJ, zJ.ISP = vJ.hSP(yJ, 0), zJ.modelLifeformType = "Player", zJ.nodeNameAliases = (0, fJ.e)("Player").nodeNameAliases, nJ = new RJ(zJ, pJ);
          const fP = jJ.yE().boundingBox;
          jJ.position.y = ((24 - fP.maximum.y + fP.minimum.y) / 2 - 1 / 32) / DJ, jJ.position.z = -1 / DJ, jJ.rotationQuaternion = null;
          const sP = Math.PI / 18,
            SP = fP.maximum.y / DJ;
          jJ.rotation.x = sP;
          const GP = Math.cos(sP),
            lP = Math.sin(sP);
          jJ.position.y += SP * (1 - GP) + 0 * lP, jJ.position.z -= SP * lP + 0 * (1 - GP);
          const wP = new zP.StandardMaterial("capeMaterial", jJ.YM());
          jJ.material = wP;
          const IP = new yP.Color3(1, 1, 1);
          wP.diffuseColor = new yP.Color3, wP.specularColor = new yP.Color3, wP.emissiveColor = new yP.Color3, wP.ambientColor = new yP.Color3, IP.scaleToRef(.43, wP.diffuseColor), IP.scaleToRef(1.75, wP.ambientColor), wP.freeze();
          const gP = new vP.c("light", new jP.Cy(-.1, 1, -.3), IJ);
          gP.diffuse = new yP.Color3(1, 1, 1), gP.specular = new yP.Color3(1, 1, 1), gP.groundColor = new yP.Color3(.5, .5, .5)
        }))
      }(), new mJ(PP, JP)
    }
  },
  45644: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CapeMaterialPlugin: () => ZP,
      HueTintMaterialPlugin: () => nP,
      LifeformMaterialPlugin: () => DP,
      OverlayMaterialPlugin: () => TP
    });
    var AP = RP(45647),
      fP = RP(41950);
    class sP extends((0, AP.d)(fP.c)) {}(0, AP.e)(fP.c, sP);
    var SP = RP(41207);
    class GP extends((0, AP.d)(SP.f)) {}(0, AP.e)(SP.f, GP);
    var lP = RP(41785);
    class wP extends((0, AP.d)(lP.e)) {}(0, AP.e)(lP.e, wP);
    var IP = RP(41237),
      gP = RP(44819),
      jP = RP(41229);
    class vP extends((0, AP.d)(jP.e)) {
      constructor(PP, JP, RP) {
        super(PP, JP, RP), (0, IP.k)(PP)
      }
      dispose(PP) {
        (0, IP.l)(this._material), super.dispose(PP)
      }
    }(0, AP.e)(jP.e, vP), (0, jP.f)({
      disableUnusedSpecularTerm: AP.b,
      isLightingDisabled: PP => PP instanceof gP.StandardMaterial && PP.disableLighting
    });
    var yP = RP(42717);
    class zP extends((0, AP.d)(yP.i)) {}(0, AP.e)(yP.i, zP);
    var pP = RP(42845),
      xP = RP(41095),
      LP = RP(42070),
      HP = RP(41224);
    class ZP extends((0, AP.d)(pP.b)) {}(0, AP.e)(pP.b, ZP);
    class nP extends((0, AP.d)(xP.d)) {}(0, AP.e)(xP.d, nP);
    class DP extends((0, AP.d)(LP.n)) {}(0, AP.e)(LP.n, DP);
    class TP extends((0, AP.d)(HP.e)) {}(0, AP.e)(HP.e, TP)
  },
  37023: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(1556);

    function fP() {
      var PP, JP;
      return null !== (PP = null === (JP = screen.orientation) || void 0 === JP ? void 0 : JP.type) && void 0 !== PP ? PP : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const sP = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && fP() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = fP(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, AP.kz)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const PP of this.resizers) PP()
          }
        }), 1e3)
      }
      heldSizer(PP) {
        let JP = !1;
        return () => {
          if (JP && this.isHeld()) return null;
          const RP = PP();
          return JP ||= null !== RP, RP
        }
      }
      onRelease(PP) {
        return this.resizers.add(PP), () => {
          this.resizers.delete(PP)
        }
      }
    }
  },
  45705: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      return new Promise((AP => {
        const fP = setTimeout((() => {
            sP(), AP(null)
          }), RP),
          sP = JP((() => {
            clearTimeout(fP);
            const JP = PP();
            AP(null === JP ? null : function(PP) {
              if (0 === PP.width || 0 === PP.height) return null;
              const JP = document.createElement("canvas");
              JP.width = PP.width, JP.height = PP.height;
              const RP = JP.getContext("2d");
              return RP ? (RP.drawImage(PP, 0, 0), JP) : null
            }(JP))
          }))
      }))
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  39479: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      f: () => sP
    });
    const AP = 4e5,
      fP = 2;

    function sP(PP, JP, RP) {
      let [sP, SP] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [PP, JP], GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP, lP = Math.min(Number.isFinite(RP) && RP > 0 ? RP : 1, fP);
      const wP = Math.max(0, sP, PP) * Math.max(0, SP, JP) * lP * lP;
      return wP > GP && (lP *= Math.sqrt(GP / wP)), [Math.max(1, Math.floor(Math.max(0, PP) * lP)), Math.max(1, Math.floor(Math.max(0, JP) * lP))]
    }
  },
  11227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      f: () => SP,
      g: () => GP,
      k: () => lP
    });
    var AP = RP(23);
    const fP = "touchSprintChanged";
    let sP = !0;

    function SP() {
      return sP
    }

    function GP(PP) {
      PP !== sP && (sP = PP, AP.m.lg(fP, PP))
    }

    function lP(PP, JP) {
      return null !== PP && null !== JP && PP > JP
    }
  },
  45647: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => KP,
      d: () => HP,
      e: () => bP
    });
    var AP = RP(44819),
      fP = RP(45650),
      sP = RP(45692),
      SP = RP(45655),
      GP = RP(41761),
      lP = RP(41763),
      wP = RP(41769),
      IP = RP(41773),
      gP = RP(41183),
      jP = RP(41137),
      vP = RP(41139),
      yP = RP(45657),
      zP = RP(41113),
      pP = RP(41131),
      xP = RP(41104);

    function LP(PP, JP) {
      return Object.assign((function(PP, RP, AP, fP) {
        return JP(this.featureState, PP, RP, AP, fP)
      }), {
        pg: PP
      })
    }

    function HP(PP) {
      const JP = class extends yP.b {
          constructor(JP, RP) {
            const AP = (0, pP.eb)(JP),
              fP = AP && (0, pP.z)(AP, PP.name);
            for (var sP = arguments.length, SP = new Array(sP > 2 ? sP - 2 : 0), GP = 2; GP < sP; GP++) SP[GP - 2] = arguments[GP];
            super(JP, PP.name, PP.priority, fP ? fP.defines : PP.defines(...SP), !1), this.featureState = void 0, this.featureState = RP, this._pluginManager._addPlugin(this), this._enable(!0), (0, pP.A)(this._material, PP, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return PP.className
          }
          isCompatible(PP) {
            return PP === xP.d.GLSL || PP === xP.d.WGSL
          }
        },
        RP = (0, zP.g)(PP);
      for (const [AP, fP] of Object.entries(zP.e)) {
        const sP = PP[AP];
        if (sP) {
          const PP = RP[AP];
          Object.defineProperty(JP.prototype, fP, {
            value: LP(sP, PP),
            writable: !0,
            configurable: !0
          })
        }
      }
      return JP
    }
    class ZP extends(HP(GP.e)) {}
    var nP = RP(44379),
      DP = RP(45666),
      TP = RP(45669);

    function hP(PP, JP, RP) {
      return (0, TP.g)(RP, JP.urls, (() => async function(PP, JP, RP) {
        const {
          width: AP
        } = PP[0].getSize(), fP = PP.map(((PP, RP) => {
          var fP;
          const sP = Math.round(PP.getSize().height / AP),
            SP = null === JP || void 0 === JP ? void 0 : JP[RP];
          return {
            pixels: SP && SP.byteLength === AP * AP * sP * 4 ? SP : null !== (fP = aP.get(PP.getInternalTexture())) && void 0 !== fP ? fP : PP._readPixelsSync(),
            layers: sP
          }
        })), sP = Math.min(RP.Ky().getCaps().texture2DArrayMaxLayerCount, 256), GP = (0, TP.e)(fP, AP, sP).map((PP => {
          let {
            pixels: JP,
            layers: fP
          } = PP;
          return {
            atlas: new DP.c(JP, AP, AP, fP, nP.c.TEXTUREFORMAT_RGBA, RP, !0, !1, SP.d.NEAREST_NEAREST_MIPLINEAR),
            layers: fP
          }
        }));
        return PP.forEach(((PP, JP) => {
          const AP = PP.getInternalTexture();
          aP.has(AP) || (! function(PP, JP) {
            const RP = JP.createRawTexture(new Uint8Array(4), 1, 1, nP.c.TEXTUREFORMAT_RGBA, !1, !1, SP.d.NEAREST_SAMPLINGMODE);
            PP._hardwareTexture.release(), JP.unbindAllTextures(), RP._swapAndDie(PP, !1)
          }(AP, RP.Ky()), aP.set(AP, fP[JP].pixels))
        })), GP
      }(PP, JP.pixels, RP)))
    }
    const aP = new WeakMap;
    var YP = RP(41777);
    class iP extends(HP(lP.h)) {
      constructor(PP, JP) {
        super(PP, JP), this.loaded = new Set, this.mirrors = void 0, this.mirrors = JP.textures.map((PP => PP.mirror)), JP.useWebGL2 && !JP.imagesPerAtlas.length && JP.textureAtlases.splice(0, JP.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((PP, JP) => {
          PP.onLoadObservable.add((PP => {
            this.setTextureArrayData(PP, JP).catch((PP => {
              console.error(`Failed to build the texture arrays, at atlas ${JP}`, PP)
            }))
          }))
        })), (0, YP.j)(JP, PP.shaderLanguage)
      }
      async setTextureArrayData(PP, JP) {
        const RP = this.featureState,
          {
            width: AP,
            height: fP
          } = PP.getSize(),
          sP = this._material.shaderLanguage;
        if (!RP.useWebGL2) return void(0, YP.f)(this._material, RP, JP, AP, Math.round(fP / AP), sP);
        if (this.loaded.add(JP), this.loaded.size < this.mirrors.length) return;
        const SP = await hP(this.mirrors, RP.sources, this._material.YM());
        (0, YP.e)(this._material, RP, SP, AP, sP)
      }
    }
    var WP = RP(45675),
      mP = RP(44857),
      OP = RP(40965),
      rP = RP(45680),
      XP = RP(44969),
      oP = RP(44846),
      NP = RP(45623),
      cP = RP(41397),
      FP = RP(45689);
    class kP extends WP.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const qP = {
      Mesh: rP.d,
      TransformNode: NP.c,
      Ig: WP.e,
      VertexBuffer: WP.f,
      BoundingInfo: mP.c,
      Cy: OP.Cy,
      ArenaBuffer: kP,
      SubMesh: oP.d,
      VertexData: XP.b,
      MirroredGeometry: FP.d,
      meshFromArrays: FP.f,
      plainMeshFromArrays: FP.j
    };
    (0, cP.g)(qP);
    var eP = RP(41237);
    class dP extends(HP(IP.g)) {
      constructor(PP, JP) {
        if (super(PP, JP), PP instanceof AP.StandardMaterial && JP.dirLightCount > 0) {
          const JP = PP,
            RP = JP._blockDirtyMechanism;
          JP._blockDirtyMechanism = !0, PP.disableLighting = !0, JP._blockDirtyMechanism = RP;
          const AP = (0, pP.eb)(PP);
          AP && (AP.disableLighting = !0, (0, pP.bb)(AP))
        }(0, eP.k)(PP)
      }
      dispose(PP) {
        (0, eP.l)(this._material), super.dispose(PP)
      }
    }

    function KP(PP, JP) {
      if (!(JP instanceof AP.StandardMaterial) || JP.specularTexture) return;
      const {
        r: RP,
        g: fP,
        b: sP
      } = JP.specularColor;
      0 === RP && 0 === fP && 0 === sP && (PP.SPECULARTERM = !1)
    }(0, IP.f)({
      disableUnusedSpecularTerm: KP
    });
    var BP = RP(41148),
      QP = RP(41407);
    const CP = new RegExp(`^#define ${wP.e}\\s*$`, "m");
    class MP extends(HP(wP.h)) {
      constructor(PP, JP) {
        super(PP, JP), this.Yy = !1, JP.ditherOnlyWhileFading && (QP.d.add(PP), this.prewarmDitherTwins(PP))
      }
      prewarmDitherTwins(PP) {
        const JP = new WeakSet;
        PP.onEffectCreatedObservable.add((RP => {
          let {
            effect: AP,
            subMesh: fP
          } = RP;
          if (this.featureState.prewarmingDither || JP.has(AP)) return;
          JP.add(AP);
          const sP = null === fP || void 0 === fP ? void 0 : fP.getMesh();
          sP && !CP.test(AP.defines) && PP.YM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(sP) || JP.delete(AP)
          }))
        }))
      }
      prewarmDither(PP) {
        if (this.Yy || PP.qm()) return !1;
        const JP = new oP.d(0, 0, 0, 0, 0, PP, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(PP, JP)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== JP.effect
      }
      dispose(PP) {
        this.Yy = !0, super.dispose(PP)
      }
    }
    class UP extends(HP(gP.e)) {}
    const tP = new Map;

    function bP(PP, JP) {
      tP.set(PP, JP)
    }
    bP(GP.e, ZP), bP(lP.h, iP), bP(wP.h, MP), bP(IP.g, dP), bP(gP.e, UP), (0, jP.b)({
      create: (PP, JP) => {
        const RP = new AP.StandardMaterial(PP.name, JP);
        return (0, BP.p)(PP, RP), RP.detailMap._pluginDefineNames
      },
      write: (PP, JP, RP) => {
        (0, BP.Q)(PP.mirror, JP, RP)
      },
      addFeature: (PP, JP, RP) => {
        const AP = tP.get(JP.feature);
        if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
        new AP(PP.mirror, JP.state, ...RP)
      },
      texture: (PP, JP, RP) => {
        let {
          url: AP,
          noMipmap: fP,
          invertY: sP,
          samplingMode: GP,
          data: lP,
          sets: wP
        } = RP;
        if (!lP) {
          const RP = new SP.d(AP, JP, fP, sP, GP, null, ((PP, JP) => {
            (0, vP.M)(AP, (0, vP.W)(PP, JP))
          }));
          return Object.assign(RP, wP), void(0, vP.C)(PP, RP)
        }
        const IP = {},
          gP = new Promise(((PP, JP) => {
            IP.onLoad = PP, IP.onError = (PP, RP) => {
              JP(new Error(`${lP.context}: ${(null===RP||void 0===RP?void 0:RP.message)||PP||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: jP,
            bytes: yP,
            label: zP
          } = lP,
          pP = {
            noMipmap: fP,
            invertY: !1,
            samplingMode: GP,
            ...IP,
            mimeType: jP,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          xP = new SP.d(null, JP, pP);
        BP.s.set(xP, gP), Object.assign(xP, wP), xP.updateURL(AP, yP);
        const LP = xP.getInternalTexture();
        LP && (LP.label = zP), PP.uvSet = xP.coordinatesIndex, PP.matrix.set((0, BP.J)(xP)), (0, vP.C)(PP, xP)
      },
      cube: (PP, JP, RP) => {
        let {
          rootUrl: AP,
          files: sP,
          noMipmap: GP,
          luminance: lP
        } = RP;
        const {
          samplingMode: wP
        } = PP.sampler, IP = wP === (0, vP.r)(GP) ? null : () => {
          (0, BP.H)(gP, wP)
        }, gP = new fP.c(AP, JP, null, GP, sP, IP, null, (0, vP.q)(lP));
        gP.coordinatesMode = SP.d.SKYBOX_MODE, (0, vP.C)(PP, gP)
      },
      canvas: (PP, JP, RP) => {
        let {
          width: AP,
          height: fP,
          mipmaps: GP,
          samplingMode: lP,
          hasAlpha: wP = !1,
          wrap: IP = SP.d.CLAMP_ADDRESSMODE
        } = RP;
        const gP = new sP.d(JP, {
          width: AP,
          height: fP
        }, PP, GP, lP);
        gP.hasAlpha = wP, gP.wrapU = IP, gP.wrapV = IP;
        const jP = (0, BP.z)(gP);
        return (0, BP.A)(jP, gP), jP
      }
    })
  },
  45689: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      f: () => gP,
      j: () => jP
    });
    var AP = RP(45675),
      fP = RP(44616),
      sP = RP(44857),
      SP = RP(44972),
      GP = RP(45680),
      lP = RP(44969),
      wP = RP(41282);
    class IP extends SP.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (PP, JP) => {
          this.releaseUnlessInstanced(JP)
        }, this.onLinked = null
      }
      link(PP) {
        var JP;
        (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
      }
      relink() {
        this.release();
        const PP = [];
        for (const fP of Object.values(this._vertexBuffers))
          if (!fP.getIsInstanced()) {
            const {
              byteOffset: JP,
              byteStride: RP,
              type: AP,
              normalized: sP
            } = fP;
            PP.push({
              kind: fP.getKind(),
              data: fP.getData(),
              offset: JP,
              stride: RP,
              components: fP.getSize(),
              glType: AP,
              isNormalized: sP
            })
          } const JP = this._indices.length ? this._indices : null,
          {
            minimum: RP,
            maximum: AP
          } = this.extend;
        this.link(new wP.g(PP, JP, this.getTotalVertices(), new Float64Array(RP.sGP()), new Float64Array(AP.sGP())))
      }
      copy(PP) {
        if (!this.model) return super.copy(PP);
        const JP = new IP(PP, this.YM()),
          RP = this.SGP(void 0, !0);
        RP && JP.setIndices(RP);
        let SP = !1;
        for (const sP in this._vertexBuffers) {
          const PP = this._vertexBuffers[sP],
            RP = PP.getData();
          if (!RP) continue;
          const GP = PP.getSize(),
            {
              type: lP,
              byteOffset: wP,
              byteStride: IP,
              normalized: gP
            } = PP;
          SP ||= PP.isUpdatable();
          const jP = PP.getIsInstanced() ? (RP instanceof Array ? 4 * RP.length : RP.byteLength) / IP : this.getTotalVertices(),
            vP = (0, fP.u)(RP, GP, lP, wP, IP, jP, !0),
            yP = {
              updatable: PP.isUpdatable(),
              stride: GP,
              type: lP,
              normalized: gP,
              takeBufferOwnership: !0,
              instanced: PP.getIsInstanced()
            };
          JP.setVerticesBuffer(new AP.f(this.Ky(), vP, sP, yP), jP)
        }
        return JP._updatable = SP, JP._boundingInfo = new sP.c(this.extend.minimum, this.extend.maximum), JP.relink(), JP
      }
      static mergeMeshes(PP, JP, RP, AP, fP, sP) {
        const lP = PP[0].YM(),
          wP = new GP.d(PP[0].name + "_merged", lP),
          gP = new IP(SP.c.RandomId(), lP, void 0, !1, wP);
        try {
          if (!GP.d.MergeMeshes(PP, JP, RP, wP, fP, sP)) return wP.dispose(), null
        } catch (jP) {
          throw wP.dispose(), jP
        }
        return gP.relink(), wP
      }
      removeVerticesData(PP) {
        this.releaseUnlessInstanced(PP), super.removeVerticesData(PP)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(PP) {
        var JP;
        PP && null !== (JP = this.getVertexBuffer(PP)) && void 0 !== JP && JP.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, wP.w)(this.model), this.model = null)
      }
    }

    function gP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new GP.d(PP, RP);
      const fP = (0, wP.n)(JP),
        {
          positions: sP,
          normals: gP,
          uvs: jP,
          indices: vP,
          named: yP = {}
        } = JP,
        zP = new lP.b;
      zP.positions = sP, zP.normals = null !== gP && void 0 !== gP ? gP : null, zP.uvs = null !== jP && void 0 !== jP ? jP : null, zP.indices = vP;
      const pP = new IP(SP.c.RandomId(), RP, zP, !1, AP);
      for (const {
          kind: SP,
          components: GP
        }
        of fP.vertexAttributes) SP in yP && AP.setVerticesData(SP, yP[SP], !1, GP);
      return pP.link(fP), AP
    }

    function jP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fP = new GP.d(PP, RP),
        {
          positions: sP,
          normals: SP,
          uvs: wP,
          indices: IP
        } = JP;
      return Object.assign(new lP.b, {
        positions: sP,
        normals: SP,
        uvs: wP,
        indices: IP
      }).applyToMesh(fP, AP), fP
    }
  },
  45669: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      const AP = JP * JP * 4,
        fP = PP[0].layers,
        sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
        SP = new Uint8Array(sP * AP);
      PP.forEach(((JP, RP) => {
        const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
        SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
      }));
      const GP = Math.max(1, Math.min(sP, RP || sP));
      if (GP === sP) return [{
        pixels: SP,
        layers: sP
      }];
      const lP = [];
      for (let wP = 0; wP < sP; wP += GP) {
        const PP = Math.min(sP, wP + GP);
        lP.push({
          pixels: SP.slice(wP * AP, PP * AP),
          layers: PP - wP
        })
      }
      return lP
    }
    RP.d(JP, {
      e: () => AP,
      g: () => sP
    });
    const fP = new WeakMap;

    function sP(PP, JP, RP) {
      var AP, sP;
      const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
      fP.set(PP, SP);
      const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
      SP.set(JP[0], GP);
      const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
      if (lP) return lP.built;
      const wP = {
        urls: [...JP],
        built: RP()
      };
      return GP.push(wP), wP.built.catch((() => {
        GP.splice(GP.indexOf(wP), 1)
      })), wP.built
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);