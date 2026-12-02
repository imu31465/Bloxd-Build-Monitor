export const id = 181;
export const ids = [181];
export const modules = {
  10579: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => jV,
      f: () => cV,
      i: () => ZV,
      k: () => gV,
      m: () => kV
    });
    var tV = PV(32),
      pV = PV(2385),
      fV = PV(1682),
      IV = PV(1669);
    const SV = VV => {
        var XV, PV;
        return (0, IV.i)() && null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getGlyphForNoaAction(VV)) && void 0 !== XV ? XV : null
      },
      gV = "controllerGlyph:",
      jV = VV => {
        var XV, PV;
        return null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getPadGlyphIconName(VV)) && void 0 !== XV ? XV : `${gV}xbox/${VV}`
      },
      ZV = VV => VV.startsWith(gV),
      cV = VV => {
        var XV, PV;
        return ZV(VV) && null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getPadGlyphIconUrl(VV)) && void 0 !== XV ? XV : null
      },
      bV = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", IV.c, pV.c, pV.b],
      kV = VV => {
        const XV = bV.map((XV => tV.j.subscribe(XV, VV)));
        return () => {
          for (const VV of XV) tV.j.unsubscribe(VV)
        }
      }
  },
  44221: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => kV,
      i: () => jV,
      k: () => cV,
      m: () => ZV,
      q: () => bV
    });
    var tV = PV(1379),
      pV = PV(3413),
      fV = PV(40042),
      IV = PV(40421);
    class SV {
      constructor(VV, XV) {
        this.pose = VV, this.nodes = void 0, this.nodes = VV.boneNames.map((VV => XV.get(VV)))
      }
      write(VV) {
        this.pose.pose(VV), (0, IV.t)(this.pose, this.nodes)
      }
    }

    function gV(VV) {
      VV.unfreezeWorldMatrix();
      for (const XV of VV.getChildren()) gV(XV)
    }
    async function jV(VV, XV, PV, tV) {
      let {
        keepTransforms: pV,
        backFaceCulling: IV
      } = tV;
      const SV = await (0, fV.j)(XV, VV),
        jV = (0, fV.e)(null !== PV && void 0 !== PV ? PV : XV, VV, void 0, IV);
      (0, fV.l)(SV, jV, {
        keepTransforms: pV,
        backFaceCulling: IV,
        onProcessedMesh: XV => {
          VV.YfV(XV, !1), XV.isVisible = !1
        }
      });
      for (const fV of SV.rootNodes) gV(fV);
      return SV
    }

    function ZV(VV, XV) {
      for (const PV of [VV, ...VV.getChildMeshes()]) "isVisible" in PV && (PV.isVisible = XV)
    }

    function cV(VV) {
      const XV = new Map;
      for (const PV of VV.getNodes()) XV.set(PV.name, PV);
      return XV
    }

    function bV(VV, XV, PV, tV) {
      ZV(VV, !0), (0, fV.s)(VV, XV.overlayColour), PV.attachTransformNode(VV, tV, PV.getNamedNode(tV, XV.destNode))
    }
    class kV {
      constructor(VV, XV, PV) {
        this.RT = VV, this.thinInstMgr = XV, this.ZN = PV, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(VV, XV, PV) {
        const tV = (0, fV.h)(VV, XV);
        return tV in this.modelCache || (this.modelCache[tV] = (async () => {
          try {
            const tV = cV(await jV(this.RT, VV, XV, {
                keepTransforms: void 0 !== PV,
                backFaceCulling: !1
              })),
              pV = void 0 === PV ? null : (0, IV.m)(PV, (VV => {
                const XV = tV.get(VV);
                return XV ? (0, IV.i)(XV) : null
              }));
            return {
              nodesByName: tV,
              bones: null === pV ? null : new SV(pV, tV)
            }
          } catch (pV) {
            throw delete this.modelCache[tV], console.error(`Failed to load preview attachment ${tV}:`, pV), pV
          }
        })()), this.modelCache[tV]
      }
      async update(VV, XV) {
        var PV;
        const {
          thinInstMgr: fV,
          ZN: IV
        } = this;
        this.cosmeticNames[VV] = XV;
        const SV = this.attachmentsByType[VV];
        if (SV)
          for (const {
              mesh: pV,
              destNode: jV,
              bones: cV
            }
            of SV) {
            null !== cV && (0, tV.gb)(this.shownBones, cV), ZV(pV, !1);
            const VV = fV.getNamedNode(IV, jV);
            fV.detachTransformNodeIfFound(pV, IV, VV)
          }
        this.attachmentsByType[VV] = [];
        const gV = (0, pV.o)(VV, XV);
        if (null !== gV && void 0 !== gV && null !== (PV = gV.attachments) && void 0 !== PV && PV.length)
          for (const tV of gV.attachments) {
            let PV;
            try {
              PV = await this.loadModel(tV.modelGlb, tV.texture, tV.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[VV] !== XV) return;
            const pV = PV.nodesByName.get(tV.modelNode);
            pV ? (bV(pV, tV, fV, IV), this.attachmentsByType[VV].push({
              mesh: pV,
              destNode: tV.destNode,
              bones: PV.bones
            }), null !== PV.bones && this.shownBones.push(PV.bones)) : console.error(`Preview attachment node ${tV.modelNode} not found in ${tV.modelGlb}`)
          }
      }
      writePoses(VV) {
        for (const XV of this.shownBones) XV.write(VV)
      }
    }
  },
  44277: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      openCharacterPreview: () => OX
    });
    var tV = PV(40993),
      pV = PV(2718),
      fV = PV(663),
      IV = PV(40026),
      SV = PV(3415),
      gV = PV(40021),
      jV = PV(43156),
      ZV = PV(43428),
      cV = PV(44186),
      bV = PV(39964),
      kV = PV(43570),
      LV = PV(40082),
      TV = PV(43591),
      wV = PV(44241),
      nV = PV(39958),
      eV = PV(44221),
      sV = PV(44214),
      YV = PV(40148),
      UV = PV(41714),
      CV = PV(42082),
      lV = PV(42112),
      EV = PV(42123),
      OV = PV(42091),
      FV = PV(4986),
      KV = PV(40421);
    const rV = [0, 1, 0];
    class WV {
      constructor(VV) {
        this.node = VV, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const XV of VV.getChildTransformNodes()) this.nodesByName.set(XV.name, XV), this.rests.set(XV.name, (0, KV.i)(XV))
      }
      play(VV, XV) {
        const PV = this.clip(VV);
        PV && (PV.pose.pose(XV), (0, KV.t)(PV.pose, PV.nodes))
      }
      clip(VV) {
        let XV = this.clips.get(VV);
        if (void 0 === XV) {
          const PV = (0, KV.m)(VV, (VV => {
            var XV;
            return null !== (XV = this.rests.get(VV)) && void 0 !== XV ? XV : null
          }));
          XV = PV && {
            pose: PV,
            nodes: PV.boneNames.map((VV => this.nodesByName.get(VV)))
          }, this.clips.set(VV, XV)
        }
        return XV
      }
    }

    function dV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new bV.hL(VV[0] * XV, VV[1] * XV, VV[2] * XV)
    }
    class aV {
      constructor(VV, XV) {
        this.RT = VV, this.scale = XV, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(VV) {
        var XV;
        this.petName = VV, null === (XV = this.shownPet) || void 0 === XV || XV.node.bC(!1), this.shownPet = null;
        const PV = (0, CV.i)(VV);
        if (!PV) return;
        let tV;
        try {
          tV = await this.petNode(PV.model)
        } catch {
          return
        }
        this.petName === VV && (tV.node.bC(!0), this.shownPet = tV)
      }
      setAura(VV) {
        const XV = (0, CV.h)(VV);
        return VV === this.auraName && XV === this.auraTuning || (this.auraName = VV, this.auraTuning = XV, this.auraDrawn = this.showAura(VV, XV)), this.auraDrawn
      }
      async showAura(VV, XV) {
        var PV, tV, pV;
        const fV = ++this.auraSeq;
        if (null === (PV = this.aura) || void 0 === PV || PV.dispose(!1), this.aura = null, !XV) return;
        const IV = await (0, UV.j)().catch((XV => (console.error(`Couldn't load the preview's particles for ${VV}:`, XV), null)));
        if (!IV || fV !== this.auraSeq) return;
        const {
          scale: SV
        } = this, {
          opts: gV,
          half: jV
        } = (0, EV.c)(XV), ZV = IV(this.RT, `aura|${VV}`, gV.yc), cV = this.particleTexture(XV.particles.texture);
        ZV.texture = cV, (0, OV.b)(ZV, {
          ...gV,
          minSize: gV.minSize * SV,
          maxSize: gV.maxSize * SV,
          minEmitPower: gV.minEmitPower * SV,
          maxEmitPower: gV.maxEmitPower * SV,
          gravity: gV.gravity && [gV.gravity[0] * SV, gV.gravity[1] * SV, gV.gravity[2] * SV]
        }), ZV.emitRate = gV.emitRate, ZV.createBoxEmitter(dV(null !== (tV = gV.dir1) && void 0 !== tV ? tV : rV), dV(null !== (pV = gV.dir2) && void 0 !== pV ? pV : rV), dV(jV, -SV), dV(jV, SV));
        const [kV, LV, TV] = XV.offset;
        ZV.emitter = new bV.hL(kV * SV, (LV - 1) * SV, TV * SV), ZV.start(), this.aura = ZV;
        const wV = cV.mirror;
        wV.isReady() || wV.loadingError || await new Promise((XV => {
          wV.onLoadObservable.addOnce((() => {
            XV()
          })), wV.getInternalTexture().onErrorObservable.addOnce((PV => {
            let {
              message: tV
            } = PV;
            console.error(`Preview aura ${VV}'s texture failed to load: ${tV}`), XV()
          }))
        }))
      }
      writePose(VV) {
        var XV;
        if (!this.shownPet) return;
        const PV = (0, CV.i)(this.petName),
          {
            scale: tV
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, PV);
        const [pV, fV, IV] = PV.followOffset, {
          node: SV
        } = this.shownPet;
        SV.position.set(pV * tV, (fV + (0, lV.e)(PV, VV) - 1) * tV, IV * tV), SV.rotation.y = PV.yawOffset, SV.Ec.KXV(PV.scale * tV), null !== (XV = PV.clips) && void 0 !== XV && XV.fly && this.shownPet.play(PV.clips.fly, VV)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(VV, XV) {
        var PV, tV, pV;
        const {
          node: fV
        } = VV;
        fV.position.KXV(0), fV.rotation.y = XV.yawOffset, fV.Ec.KXV(1);
        const IV = null !== (PV = null === (tV = XV.clips) || void 0 === tV ? void 0 : tV.perch) && void 0 !== PV ? PV : null === (pV = XV.clips) || void 0 === pV ? void 0 : pV.fly;
        IV && VV.play(IV, 0);
        const {
          min: SV,
          max: gV
        } = fV.getHierarchyBoundingVectors(!0), jV = 2 * this.scale / (gV.y - SV.y);
        fV.Ec.KXV(jV), fV.position.set(-(SV.x + gV.x) / 2 * jV, -(SV.y + gV.y) / 2 * jV, -(SV.z + gV.z) / 2 * jV)
      }
      petNode(VV) {
        let XV = this.petNodes.get(VV);
        return XV || (XV = (0, eV.i)(this.RT, VV, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((XV => {
          const PV = new sV.c(`pet|${VV}`, this.RT);
          PV.bC(!1);
          for (const VV of XV.rootNodes) VV.parent = PV, (0, eV.m)(VV, !0);
          return new WV(PV)
        }), (XV => {
          throw this.petNodes.delete(VV), console.error(`Failed to load preview pet ${VV}:`, XV), XV
        })), this.petNodes.set(VV, XV)), XV
      }
      particleTexture(VV) {
        let XV = this.particleTextures.get(VV);
        return XV || (XV = (0, YV.r)(this.RT, (0, FV.f)(VV)), this.particleTextures.set(VV, XV)), XV
      }
    }
    var iV = PV(43717),
      zV = PV(43730),
      uV = PV(43751);

    function vV(VV) {
      const XV = [],
        PV = [],
        tV = [],
        pV = [],
        fV = void 0 !== VV.width ? VV.width : void 0 !== VV.size ? VV.size : 1,
        IV = void 0 !== VV.height ? VV.height : void 0 !== VV.size ? VV.size : 1,
        SV = 0 === VV.sideOrientation ? 0 : VV.sideOrientation || zV.c.DEFAULTSIDE,
        gV = fV / 2,
        jV = IV / 2;
      PV.push(-gV, -jV, 0), tV.push(0, 0, -1), pV.push(0, uV.c ? 1 : 0), PV.push(gV, -jV, 0), tV.push(0, 0, -1), pV.push(1, uV.c ? 1 : 0), PV.push(gV, jV, 0), tV.push(0, 0, -1), pV.push(1, uV.c ? 0 : 1), PV.push(-gV, jV, 0), tV.push(0, 0, -1), pV.push(0, uV.c ? 0 : 1), XV.push(0), XV.push(1), XV.push(2), XV.push(0), XV.push(2), XV.push(3), zV.c._ComputeSides(SV, PV, XV, tV, pV, VV.frontUVs, VV.backUVs);
      const ZV = new zV.c;
      return ZV.indices = XV, ZV.positions = PV, ZV.normals = tV, ZV.uvs = pV, ZV
    }

    function DV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tV = new iV.e(VV, PV);
      XV.sideOrientation = iV.e._GetDefaultSideOrientation(XV.sideOrientation), tV._originalBuilderSideOrientation = XV.sideOrientation;
      return vV(XV).applyToMesh(tV, XV.updatable), XV.sourcePlane && (tV.translate(XV.sourcePlane.normal, -XV.sourcePlane.d), tV.setDirection(XV.sourcePlane.normal.scale(-1))), tV
    }
    let BV = !1;
    BV || (BV = !0, zV.c.CreatePlane = vV, iV.e.CreatePlane = (VV, XV, PV, tV, pV) => DV(VV, {
      size: XV,
      width: XV,
      height: XV,
      sideOrientation: pV,
      updatable: tV
    }, PV));
    var QV = PV(44273),
      oV = PV(44257),
      hV = PV(38789),
      qV = PV(38815),
      GV = PV(38888),
      JV = PV(41813),
      NV = PV(41827),
      RV = PV(41820);
    class MV {
      constructor(VV, XV) {
        this.scale = XV, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new QV.b("previewNametag", this.canvas, VV, !1, wV.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const PV = new TV.StandardMaterial("previewNametag", VV);
        PV.diffuseTexture = this.texture, PV.useAlphaFromDiffuseTexture = !0, PV.emissiveColor = LV.Color3.White(), PV.disableLighting = !0, this.plane = DV("previewNametag", {
          size: 1
        }, VV), this.plane.material = PV, this.plane.billboardMode = oV.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = RV.d, this.plane.AT = !1, this.plane.bC(!1)
      }
      set(VV) {
        var XV;
        if (VV !== this.shown) {
          if (this.shown = VV, null === (XV = this.stopRedrawing) || void 0 === XV || XV.call(this), this.stopRedrawing = null, null === VV || void 0 === VV || !VV.name) return this.heightPx = 0, void this.plane.bC(!1);
          GV.l.untilLoadedFor(VV.name).then((() => {
            this.shown === VV && (this.draw(VV), this.stopRedrawing = (0, GV.i)((() => {
              this.draw(VV)
            })))
          }))
        }
      }
      update(VV, XV) {
        if (0 === this.heightPx) return;
        const PV = -this.scale,
          tV = NV.b + XV,
          pV = tV * this.scale + PV,
          fV = VV.position,
          IV = Math.hypot(fV.x, fV.y - pV, fV.z) / this.scale,
          SV = 2 * IV * Math.tan(VV.fov / 2) * VV.QL().getAspectRatio(VV),
          gV = Math.min((0, NV.f)(IV), .9 * SV / (JV.b.TEXT_PLANE_RATIO * this.widthPx)),
          jV = gV * JV.b.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, PV + (tV + .5 * jV - .05) * this.scale, 0);
        const ZV = gV * JV.b.TEXT_PLANE_RATIO * this.scale;
        this.plane.Ec.set(ZV * this.widthPx, ZV * this.heightPx, 1)
      }
      draw(VV) {
        const XV = (0, hV.c)(this.canvas),
          PV = (0, qV.b)({
            name: VV.name,
            ranks: VV.ranks,
            colour: VV.nameColour,
            mesh: !0
          }, XV, GV.s);
        if (null === PV) return this.heightPx = 0, void this.plane.bC(!1);
        this.texture.scaleTo(Math.ceil(2 * PV.width), Math.ceil(2 * PV.height)), XV.scale(2, 2), PV.draw(XV), this.texture.update(), this.widthPx = PV.width, this.heightPx = PV.height, this.plane.bC(!0)
      }
    }
    var AV = PV(230),
      yV = PV(42118);
    const xV = NV.b - .05;
    class HV {
      constructor(VV, XV, PV) {
        this.camera = VV, this.scale = XV, this.pitch = PV, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(VV, XV) {
        this.worn.set(VV, XV), this.raise()
      }
      setFits(VV) {
        this.fits = VV, this.raise()
      }
      orbit(VV) {
        this.raiseTo(0), VV(), this.raise()
      }
      raise() {
        let VV = 0;
        for (const [PV, tV] of this.worn) {
          var XV;
          VV = Math.max(VV, null !== (XV = (0, AV.b)(yV.b[PV], tV)) && void 0 !== XV ? XV : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, VV / 64 + .1 - xV) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(VV) {
        const {
          fov: XV
        } = this.camera, PV = this.pitch, tV = VV => Math.cos(PV) + Math.sin(PV) * Math.tan(PV - Math.PI / 2 + VV), pV = (VV - this.applied) / (tV(XV / 2) - tV(-XV / 2));
        this.camera.radius += pV, this.camera.target.y -= pV * tV(-XV / 2), this.applied = VV
      }
    }
    var mV = PV(40038),
      VX = (PV(44225), PV(43797), PV(44230), PV(36499)),
      XX = PV(38769),
      PX = PV(44283);
    let tX, pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX;
    const wX = 8.33,
      nX = document.createElement("canvas");
    async function eX() {
      await new Promise((VV => {
        setTimeout((() => {
          VV()
        }), 100)
      }))
    }
    nX.classList.add("CharCustomisationPreviewCanvas");
    const sX = {};

    function YX(VV, XV) {
      if (!IX) return;
      const IV = (0, pV.f)();
      if (IV.wq(!1), tV.c.Player.meshApi.updatePlayerCosmetic(IV.GJ, jX, VV, XV, !0), LX.wear(VV, XV), "cape" === VV)
        if (XV === fV.f) SX.bC(!1);
        else {
          SX.bC(!0);
          SX.material.diffuseTexture = new wV.b(PV(41774)(`./cape_${XV}.png`), SX.xJ(), {
            invertY: !1,
            samplingMode: wV.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === VV ? sX.pet = bX.setPet(XV) : "aura" === VV ? sX.aura = bX.setAura(XV) : sX[VV] = cX.update(VV, XV)
    }

    function UX(VV, XV) {
      const [PV, tV] = (0, XX.e)(VV, XV, window.devicePixelRatio);
      tX.setSize(Math.max(PV, Math.floor(VV)), Math.max(tV, Math.floor(XV)))
    }
    let CX = 0;
    class lX {
      constructor(VV, XV) {
        var PV;
        this.framing = XV, this.ready = TX, this.dev = {
          canvas: () => nX,
          captureFrame: VV => (0, PX.b)((() => this.closed ? null : nX), (VV => {
            const XV = fX.onAfterRenderObservable.addOnce(VV);
            return () => {
              fX.onAfterRenderObservable.remove(XV)
            }
          }), VV),
          isolateHead(VV) {
            const XV = gX.getNodeNames(jX);
            for (let PV = 0; PV < XV.length; PV++) "HeadMesh" !== XV[PV] && "__root__" !== XV[PV] && "TorsoNode" !== XV[PV] && gX.setNodeEnabled(jX, PV, !1);
            if (VV) {
              const VV = gX.getNamedNode(jX, "HeadMesh");
              gX.setNodeDisableColorWrite(jX, VV, !0, (VV => {
                const XV = new TV.StandardMaterial(`${VV.name}_depthOnly`, VV.xJ());
                return XV.disableColorWrite = !0, XV
              }))
            }
            gX.setPosition(jX, 0, -12, 0), kX.set(null), YX("pet", "pet_none"), YX("aura", "aura_none")
          },
          fitOutfit: VV => {
            LX.setFits(VV && "player" === this.framing)
          },
          isolatePet() {
            const VV = gX.getNodeNames(jX).length;
            for (let XV = 0; XV < VV; XV++) gX.setNodeEnabled(jX, XV, !1);
            SX.bC(!1), YX("aura", "aura_none"), kX.set(null), bX.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (PV = kX) || void 0 === PV || PV.set(null);
        const tV = VV.getBoundingClientRect();
        UX(tV.width, tV.height), CX++, tX.stopRenderLoop(), tX.runRenderLoop((() => {
          var VV, XV, PV, tV;
          null === (VV = ZX) || void 0 === VV || VV.render(tX.getDeltaTime());
          const pV = performance.now() / 1e3;
          null === (XV = cX) || void 0 === XV || XV.writePoses(pV), null === (PV = bX) || void 0 === PV || PV.writePose(pV), null === (tV = kX) || void 0 === tV || tV.update(pX, LX.rise), fX.render()
        }))
      }
      isReady() {
        return !!IX
      }
      setCosmetic(VV, XV) {
        YX(VV, XV)
      }
      setNametag(VV) {
        var XV;
        null === (XV = kX) || void 0 === XV || XV.set(VV)
      }
      playEmote(VV) {
        if (!ZX) return;
        if (!VV) return void ZX.stopAnimation(gV.g.Emote);
        const XV = (0, IV.h)((0, SV.h)(VV).animation);
        ZX.startAnimation(XV, gV.g.Emote, 0, SV.d)
      }
      async untilDrawn(VV) {
        if (await eX(), "cape" === VV && SX) {
          const VV = SX.material,
            XV = null === VV || void 0 === VV ? void 0 : VV.diffuseTexture;
          XV && !XV.isReady() && (await new Promise((VV => {
            XV.onLoadObservable.addOnce((() => {
              VV()
            }))
          })), await eX())
        }
        sX[VV] && (await sX[VV], await eX()), await fX.whenReadyAsync(), await new Promise((VV => {
          fX.onAfterRenderObservable.addOnce((() => {
            VV()
          }))
        }))
      }
      setOrbit(VV) {
        EX(VV)
      }
      resetCamera() {
        pX.inertialAlphaOffset = 0, pX.inertialBetaOffset = 0, pX.inertialRadiusOffset = 0, LX.setFits("player" === this.framing), EX(VX.e[this.framing])
      }
      resize(VV, XV) {
        UX(VV, XV)
      }
      close() {
        var VV;
        this.closed || (this.closed = !0, CX--, 0 === CX && (tX.stopRenderLoop(), null === (VV = kX) || void 0 === VV || VV.set(null)))
      }
    }

    function EX(VV) {
      let {
        yaw: XV,
        pitch: PV,
        radius: tV,
        target: pV
      } = VV;
      LX.orbit((() => {
        pX.alpha = XV, pX.beta = PV, tV && (pX.radius = tV), pV && pX.target.set(pV[0], pV[1], pV[2])
      }))
    }

    function OX(VV, XV) {
      return VV.appendChild(nX), tX || function() {
        tX = new jV.d(nX, !0, {
          preserveDrawingBuffer: !0
        });
        const VV = (0, pV.f)();
        tX.UfV = VV.Fc.engine.UfV, fX = new ZV.c(tX), fX.clearColor = new LV.c(0, 0, 0, 0), fX.ambientColor = new LV.Color3(1, 1, 1), pX = new cV.c("gn", 0, 0, 1, bV.hL.Zero(), fX), pX.attachControl(nX, !0), pX.panningSensibility = 0, LX = new HV(pX, wX, VX.e.player.pitch), TX = (0, tV.t)("Player", fX, !0).then((XV => {
          IX = XV.meshApi, SX = XV.capeMesh, gX = VV.Fc.pN, jX = (0, tV.l)("Player", wX, !0, !0), gX.setPosition(jX, 0, -wX, 0);
          const PV = gX.getNamedNode(jX, "BodyMesh");
          gX.attachTransformNode(SX, jX, PV), gX.set(jX, "aOpacity", 1), gX.JR(jX, "aOpacity", 1), cX = new eV.e(fX, gX, jX), bX = new aV(fX, wX), kX = new MV(fX, wX), ZX = new nV.AnimatorState, ZX.rb = VV, ZX.thinInstMgr = gX, ZX.ZN = jX, ZX.DpV = gX.xpV(jX, 0), ZX.modelLifeformType = "Player", ZX.nodeNameAliases = (0, mV.c)("Player").nodeNameAliases;
          const pV = SX.oR().boundingBox;
          SX.position.y = ((24 - pV.maximum.y + pV.minimum.y) / 2 - 1 / 32) / wX, SX.position.z = -1 / wX, SX.rotationQuaternion = null;
          const fV = Math.PI / 18,
            IV = pV.maximum.y / wX;
          SX.rotation.x = fV;
          const SV = Math.cos(fV),
            gV = Math.sin(fV);
          SX.position.y += IV * (1 - SV) + 0 * gV, SX.position.z -= IV * gV + 0 * (1 - SV);
          const jV = new TV.StandardMaterial("capeMaterial", SX.xJ());
          SX.material = jV;
          const ZV = new LV.Color3(1, 1, 1);
          jV.diffuseColor = new LV.Color3, jV.specularColor = new LV.Color3, jV.emissiveColor = new LV.Color3, jV.ambientColor = new LV.Color3, ZV.scaleToRef(.43, jV.diffuseColor), ZV.scaleToRef(1.75, jV.ambientColor), jV.freeze();
          const cV = new kV.c("light", new bV.hL(-.1, 1, -.3), fX);
          cV.diffuse = new LV.Color3(1, 1, 1), cV.specular = new LV.Color3(1, 1, 1), cV.groundColor = new LV.Color3(.5, .5, .5)
        }))
      }(), new lX(VV, XV)
    }
  },
  44230: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CapeMaterialPlugin: () => YV,
      HueTintMaterialPlugin: () => UV,
      LifeformMaterialPlugin: () => CV,
      OverlayMaterialPlugin: () => lV
    });
    var tV = PV(44234),
      pV = PV(40910);
    class fV extends((0, tV.g)(pV.c)) {}(0, tV.k)(pV.c, fV);
    var IV = PV(40202);
    class SV extends((0, tV.g)(IV.f)) {}(0, tV.k)(IV.f, SV);
    var gV = PV(40727);
    class jV extends((0, tV.g)(gV.g)) {}(0, tV.k)(gV.g, jV);
    var ZV = PV(40225),
      cV = PV(43591),
      bV = PV(40220);
    class kV extends((0, tV.g)(bV.f)) {
      constructor(VV, XV, PV) {
        super(VV, XV, PV), (0, ZV.m)(VV)
      }
      dispose(VV) {
        (0, ZV.n)(this._material), super.dispose(VV)
      }
    }(0, tV.k)(bV.f, kV), (0, bV.i)({
      disableUnusedSpecularTerm: tV.e,
      isLightingDisabled: VV => VV instanceof cV.StandardMaterial && VV.disableLighting
    });
    var LV = PV(41678);
    class TV extends((0, tV.g)(LV.c)) {}(0, tV.k)(LV.c, TV);
    var wV = PV(41765),
      nV = PV(40091),
      eV = PV(41029),
      sV = PV(40215);
    class YV extends((0, tV.g)(wV.b)) {}(0, tV.k)(wV.b, YV);
    class UV extends((0, tV.g)(nV.d)) {}(0, tV.k)(nV.d, UV);
    class CV extends((0, tV.g)(eV.r)) {}(0, tV.k)(eV.r, CV);
    class lV extends((0, tV.g)(sV.d)) {}(0, tV.k)(sV.d, lV)
  },
  36363: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(1475);

    function pV() {
      var VV, XV;
      return null !== (VV = null === (XV = screen.orientation) || void 0 === XV ? void 0 : XV.type) && void 0 !== VV ? VV : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const fV = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && pV() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = pV(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tV.WT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const VV of this.resizers) VV()
          }
        }), 1e3)
      }
      heldSizer(VV) {
        let XV = !1;
        return () => {
          if (XV && this.isHeld()) return null;
          const PV = VV();
          return XV ||= null !== PV, PV
        }
      }
      onRelease(VV) {
        return this.resizers.add(VV), () => {
          this.resizers.delete(VV)
        }
      }
    }
  },
  38789: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, XV).getContext("2d", PV);
      const tV = document.createElement("canvas");
      return tV.width = VV, tV.height = XV, tV.getContext("2d", PV)
    }

    function pV(VV, XV) {
      return VV.getContext("2d", XV)
    }
    PV.d(XV, {
      c: () => pV,
      d: () => tV
    })
  },
  44283: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      return new Promise((tV => {
        const pV = setTimeout((() => {
            fV(), tV(null)
          }), PV),
          fV = XV((() => {
            clearTimeout(pV);
            const XV = VV();
            tV(null === XV ? null : function(VV) {
              if (0 === VV.width || 0 === VV.height) return null;
              const XV = document.createElement("canvas");
              XV.width = VV.width, XV.height = VV.height;
              const PV = XV.getContext("2d");
              return PV ? (PV.drawImage(VV, 0, 0), XV) : null
            }(XV))
          }))
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  38769: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      e: () => fV
    });
    const tV = 4e5,
      pV = 2;

    function fV(VV, XV, PV) {
      let [fV, IV] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [VV, XV], SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tV, gV = Math.min(Number.isFinite(PV) && PV > 0 ? PV : 1, pV);
      const jV = Math.max(0, fV, VV) * Math.max(0, IV, XV) * gV * gV;
      return jV > SV && (gV *= Math.sqrt(SV / jV)), [Math.max(1, Math.floor(Math.max(0, VV) * gV)), Math.max(1, Math.floor(Math.max(0, XV) * gV))]
    }
  },
  10624: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => IV,
      m: () => SV,
      n: () => gV
    });
    var tV = PV(32);
    const pV = "touchSprintChanged";
    let fV = !0;

    function IV() {
      return fV
    }

    function SV(VV) {
      VV !== fV && (fV = VV, tV.j.mZ(pV, VV))
    }

    function gV(VV, XV) {
      return null !== VV && null !== XV && VV > XV
    }
  },
  38898: (VV, XV, PV) => {
    function tV() {
      return PV(38900)
    }

    function pV() {
      return PV(38908)
    }

    function fV(VV) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
    }
    PV.d(XV, {
      d: () => fV,
      e: () => tV,
      g: () => pV
    })
  },
  44234: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => qV,
      g: () => sV,
      k: () => yV
    });
    var tV = PV(43591),
      pV = PV(44238),
      fV = PV(44273),
      IV = PV(44241),
      SV = PV(40701),
      gV = PV(40708),
      jV = PV(40712),
      ZV = PV(40721),
      cV = PV(40183),
      bV = PV(40141),
      kV = PV(40148),
      LV = PV(44245),
      TV = PV(40112),
      wV = PV(40125),
      nV = PV(40098);

    function eV(VV, XV) {
      return Object.assign((function(VV, PV, tV, pV) {
        return XV(this.featureState, VV, PV, tV, pV)
      }), {
        Sc: VV
      })
    }

    function sV(VV) {
      const XV = class extends LV.e {
          constructor(XV, PV) {
            const tV = (0, wV.eb)(XV),
              pV = tV && (0, wV.u)(tV, VV.name);
            for (var fV = arguments.length, IV = new Array(fV > 2 ? fV - 2 : 0), SV = 2; SV < fV; SV++) IV[SV - 2] = arguments[SV];
            super(XV, VV.name, VV.priority, pV ? pV.defines : VV.defines(...IV), !1), this.featureState = void 0, this.featureState = PV, this._pluginManager._addPlugin(this), this._enable(!0), (0, wV.w)(this._material, VV, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return VV.className
          }
          isCompatible(VV) {
            return VV === nV.d.GLSL || VV === nV.d.WGSL
          }
        },
        PV = (0, TV.g)(VV);
      for (const [tV, pV] of Object.entries(TV.e)) {
        const fV = VV[tV];
        if (fV) {
          const VV = PV[tV];
          Object.defineProperty(XV.prototype, pV, {
            value: eV(fV, VV),
            writable: !0,
            configurable: !0
          })
        }
      }
      return XV
    }
    class YV extends(sV(SV.d)) {}
    var UV = PV(43156),
      CV = PV(44247),
      lV = PV(44253);

    function EV(VV, XV, PV) {
      return (0, lV.e)(PV, XV.urls, (() => async function(VV, XV, PV) {
        const {
          width: tV
        } = VV[0].getSize(), pV = VV.map(((VV, PV) => {
          var pV;
          const fV = Math.round(VV.getSize().height / tV),
            IV = null === XV || void 0 === XV ? void 0 : XV[PV];
          return {
            pixels: IV && IV.byteLength === tV * tV * fV * 4 ? IV : null !== (pV = OV.get(VV.getInternalTexture())) && void 0 !== pV ? pV : VV._readPixelsSync(),
            layers: fV
          }
        })), fV = Math.min(PV.QL().getCaps().texture2DArrayMaxLayerCount, 256), SV = (0, lV.b)(pV, tV, fV).map((VV => {
          let {
            pixels: XV,
            layers: pV
          } = VV;
          return {
            atlas: new CV.b(XV, tV, tV, pV, UV.d.TEXTUREFORMAT_RGBA, PV, !0, !1, IV.b.NEAREST_NEAREST_MIPLINEAR),
            layers: pV
          }
        }));
        return VV.forEach(((VV, XV) => {
          const tV = VV.getInternalTexture();
          OV.has(tV) || (! function(VV, XV) {
            const PV = XV.createRawTexture(new Uint8Array(4), 1, 1, UV.d.TEXTUREFORMAT_RGBA, !1, !1, IV.b.NEAREST_SAMPLINGMODE);
            VV._hardwareTexture.release(), XV.unbindAllTextures(), PV._swapAndDie(VV, !1)
          }(tV, PV.QL()), OV.set(tV, pV[XV].pixels))
        })), SV
      }(VV, XV.pixels, PV)))
    }
    const OV = new WeakMap;
    var FV = PV(40723);
    class KV extends(sV(gV.e)) {
      constructor(VV, XV) {
        super(VV, XV), this.loaded = new Set, this.mirrors = void 0, this.mirrors = XV.textures.map((VV => VV.mirror)), XV.useWebGL2 && !XV.imagesPerAtlas.length && XV.textureAtlases.splice(0, XV.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((VV, XV) => {
          VV.onLoadObservable.add((VV => {
            this.setTextureArrayData(VV, XV).catch((VV => {
              console.error(`Failed to build the texture arrays, at atlas ${XV}`, VV)
            }))
          }))
        })), (0, FV.i)(XV, VV.shaderLanguage)
      }
      async setTextureArrayData(VV, XV) {
        const PV = this.featureState,
          {
            width: tV,
            height: pV
          } = VV.getSize(),
          fV = this._material.shaderLanguage;
        if (!PV.useWebGL2) return void(0, FV.e)(this._material, PV, XV, tV, Math.round(pV / tV), fV);
        if (this.loaded.add(XV), this.loaded.size < this.mirrors.length) return;
        const IV = await EV(this.mirrors, PV.sources, this._material.xJ());
        (0, FV.b)(this._material, PV, IV, tV, fV)
      }
    }
    var rV = PV(44255),
      WV = PV(43635),
      dV = PV(39964),
      aV = PV(44257),
      iV = PV(43730),
      zV = PV(43622),
      uV = PV(44214),
      vV = PV(40394),
      DV = PV(44264);
    class BV extends rV.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const QV = {
      Mesh: aV.d,
      TransformNode: uV.c,
      Vc: rV.d,
      VertexBuffer: rV.e,
      BoundingInfo: WV.e,
      hL: dV.hL,
      ArenaBuffer: BV,
      SubMesh: zV.e,
      VertexData: iV.c,
      MirroredGeometry: DV.e,
      meshFromArrays: DV.h,
      plainMeshFromArrays: DV.k
    };
    (0, vV.c)(QV);
    var oV = PV(40225);
    class hV extends(sV(ZV.h)) {
      constructor(VV, XV) {
        if (super(VV, XV), VV instanceof tV.StandardMaterial && XV.dirLightCount > 0) {
          const XV = VV,
            PV = XV._blockDirtyMechanism;
          XV._blockDirtyMechanism = !0, VV.disableLighting = !0, XV._blockDirtyMechanism = PV;
          const tV = (0, wV.eb)(VV);
          tV && (tV.disableLighting = !0, (0, wV.db)(tV))
        }(0, oV.m)(VV)
      }
      dispose(VV) {
        (0, oV.n)(this._material), super.dispose(VV)
      }
    }

    function qV(VV, XV) {
      if (!(XV instanceof tV.StandardMaterial) || XV.specularTexture) return;
      const {
        r: PV,
        g: pV,
        b: fV
      } = XV.specularColor;
      0 === PV && 0 === pV && 0 === fV && (VV.SPECULARTERM = !1)
    }(0, ZV.g)({
      disableUnusedSpecularTerm: qV
    });
    var GV = PV(40154),
      JV = PV(40400);
    const NV = new RegExp(`^#define ${jV.d}\\s*$`, "m");
    class RV extends(sV(jV.g)) {
      constructor(VV, XV) {
        super(VV, XV), this.KL = !1, XV.ditherOnlyWhileFading && (JV.h.add(VV), this.prewarmDitherTwins(VV))
      }
      prewarmDitherTwins(VV) {
        const XV = new WeakSet;
        VV.onEffectCreatedObservable.add((PV => {
          let {
            effect: tV,
            subMesh: pV
          } = PV;
          if (this.featureState.prewarmingDither || XV.has(tV)) return;
          XV.add(tV);
          const fV = null === pV || void 0 === pV ? void 0 : pV.getMesh();
          fV && !NV.test(tV.defines) && VV.xJ().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(fV) || XV.delete(tV)
          }))
        }))
      }
      prewarmDither(VV) {
        if (this.KL || VV.WK()) return !1;
        const XV = new zV.e(0, 0, 0, 0, 0, VV, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(VV, XV)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== XV.effect
      }
      dispose(VV) {
        this.KL = !0, super.dispose(VV)
      }
    }
    class MV extends(sV(cV.c)) {}
    const AV = new Map;

    function yV(VV, XV) {
      AV.set(VV, XV)
    }
    yV(SV.d, YV), yV(gV.e, KV), yV(jV.g, RV), yV(ZV.h, hV), yV(cV.c, MV), (0, bV.d)({
      create: (VV, XV) => {
        const PV = new tV.StandardMaterial(VV.name, XV);
        return (0, GV.o)(VV, PV), PV.detailMap._pluginDefineNames
      },
      write: (VV, XV, PV) => {
        (0, GV.R)(VV.mirror, XV, PV)
      },
      addFeature: (VV, XV, PV) => {
        const tV = AV.get(XV.feature);
        if (!tV) throw new Error(`${XV.feature.name} has no plugin class (registerPluginClass)`);
        new tV(VV.mirror, XV.state, ...PV)
      },
      texture: (VV, XV, PV) => {
        let {
          url: tV,
          noMipmap: pV,
          invertY: fV,
          samplingMode: SV,
          data: gV,
          sets: jV
        } = PV;
        if (!gV) {
          const PV = new IV.b(tV, XV, pV, fV, SV);
          return Object.assign(PV, jV), void(0, kV.G)(VV, PV)
        }
        const ZV = {},
          cV = new Promise(((VV, XV) => {
            ZV.onLoad = VV, ZV.onError = (VV, PV) => {
              XV(new Error(`${gV.context}: ${(null===PV||void 0===PV?void 0:PV.message)||VV||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: bV,
            bytes: LV,
            label: TV
          } = gV,
          wV = {
            noMipmap: pV,
            invertY: !1,
            samplingMode: SV,
            ...ZV,
            mimeType: bV,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          nV = new IV.b(null, XV, wV);
        GV.q.set(nV, cV), Object.assign(nV, jV), nV.updateURL(tV, LV);
        const eV = nV.getInternalTexture();
        eV && (eV.label = TV), VV.uvSet = nV.coordinatesIndex, VV.matrix.set((0, GV.J)(nV)), (0, kV.G)(VV, nV)
      },
      cube: (VV, XV, PV) => {
        let {
          rootUrl: tV,
          files: fV,
          noMipmap: SV,
          luminance: gV
        } = PV;
        const {
          samplingMode: jV
        } = VV.sampler, ZV = jV === (0, kV.v)(SV) ? null : () => {
          (0, GV.F)(cV, jV)
        }, cV = new pV.d(tV, XV, null, SV, fV, ZV, null, (0, kV.t)(gV));
        cV.coordinatesMode = IV.b.SKYBOX_MODE, (0, kV.G)(VV, cV)
      },
      canvas: (VV, XV, PV) => {
        let {
          width: tV,
          height: pV,
          mipmaps: SV,
          samplingMode: gV,
          hasAlpha: jV = !1,
          wrap: ZV = IV.b.CLAMP_ADDRESSMODE
        } = PV;
        const cV = new fV.b(XV, {
          width: tV,
          height: pV
        }, VV, SV, gV);
        cV.hasAlpha = jV, cV.wrapU = ZV, cV.wrapV = ZV;
        const bV = (0, GV.y)(cV);
        return (0, GV.z)(bV, cV), bV
      }
    })
  },
  44264: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      h: () => cV,
      k: () => bV
    });
    var tV = PV(44255),
      pV = PV(43405),
      fV = PV(43635),
      IV = PV(43736),
      SV = PV(44257),
      gV = PV(43730),
      jV = PV(40289);
    class ZV extends IV.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (VV, XV) => {
          this.releaseUnlessInstanced(XV)
        }, this.onLinked = null
      }
      link(VV) {
        var XV;
        (0, jV.m)(VV), this.model = VV, null === (XV = this.onLinked) || void 0 === XV || XV.call(this, VV)
      }
      relink() {
        this.release();
        const VV = [];
        for (const pV of Object.values(this._vertexBuffers))
          if (!pV.getIsInstanced()) {
            const {
              byteOffset: XV,
              byteStride: PV,
              type: tV,
              normalized: fV
            } = pV;
            VV.push({
              kind: pV.getKind(),
              data: pV.getData(),
              offset: XV,
              stride: PV,
              components: pV.getSize(),
              glType: tV,
              isNormalized: fV
            })
          } const XV = this._indices.length ? this._indices : null,
          {
            minimum: PV,
            maximum: tV
          } = this.extend;
        this.link(new jV.e(VV, XV, this.getTotalVertices(), new Float64Array(PV.lfV()), new Float64Array(tV.lfV())))
      }
      copy(VV) {
        if (!this.model) return super.copy(VV);
        const XV = new ZV(VV, this.xJ()),
          PV = this.EfV(void 0, !0);
        PV && XV.setIndices(PV);
        let IV = !1;
        for (const fV in this._vertexBuffers) {
          const VV = this._vertexBuffers[fV],
            PV = VV.getData();
          if (!PV) continue;
          const SV = VV.getSize(),
            {
              type: gV,
              byteOffset: jV,
              byteStride: ZV,
              normalized: cV
            } = VV;
          IV ||= VV.isUpdatable();
          const bV = VV.getIsInstanced() ? (PV instanceof Array ? 4 * PV.length : PV.byteLength) / ZV : this.getTotalVertices(),
            kV = (0, pV.r)(PV, SV, gV, jV, ZV, bV, !0),
            LV = {
              updatable: VV.isUpdatable(),
              stride: SV,
              type: gV,
              normalized: cV,
              takeBufferOwnership: !0,
              instanced: VV.getIsInstanced()
            };
          XV.setVerticesBuffer(new tV.e(this.QL(), kV, fV, LV), bV)
        }
        return XV._updatable = IV, XV._boundingInfo = new fV.e(this.extend.minimum, this.extend.maximum), XV.relink(), XV
      }
      static mergeMeshes(VV, XV, PV, tV, pV, fV) {
        const gV = VV[0].xJ(),
          jV = new SV.d(VV[0].name + "_merged", gV),
          cV = new ZV(IV.e.RandomId(), gV, void 0, !1, jV);
        try {
          if (!SV.d.MergeMeshes(VV, XV, PV, jV, pV, fV)) return jV.dispose(), null
        } catch (bV) {
          throw jV.dispose(), bV
        }
        return cV.relink(), jV
      }
      removeVerticesData(VV) {
        this.releaseUnlessInstanced(VV), super.removeVerticesData(VV)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(VV) {
        var XV;
        VV && null !== (XV = this.getVertexBuffer(VV)) && void 0 !== XV && XV.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, jV.u)(this.model), this.model = null)
      }
    }

    function cV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new SV.d(VV, PV);
      const pV = (0, jV.j)(XV),
        {
          positions: fV,
          normals: cV,
          uvs: bV,
          indices: kV,
          named: LV = {}
        } = XV,
        TV = new gV.c;
      TV.positions = fV, TV.normals = null !== cV && void 0 !== cV ? cV : null, TV.uvs = null !== bV && void 0 !== bV ? bV : null, TV.indices = kV;
      const wV = new ZV(IV.e.RandomId(), PV, TV, !1, tV);
      for (const {
          kind: IV,
          components: SV
        }
        of pV.vertexAttributes) IV in LV && tV.setVerticesData(IV, LV[IV], !1, SV);
      return wV.link(pV), tV
    }

    function bV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const pV = new SV.d(VV, PV),
        {
          positions: fV,
          normals: IV,
          uvs: jV,
          indices: ZV
        } = XV;
      return Object.assign(new gV.c, {
        positions: fV,
        normals: IV,
        uvs: jV,
        indices: ZV
      }).applyToMesh(pV, tV), pV
    }
  },
  44253: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      const tV = XV * XV * 4,
        pV = VV[0].layers,
        fV = pV * (VV.length - 1) + VV[VV.length - 1].layers,
        IV = new Uint8Array(fV * tV);
      VV.forEach(((XV, PV) => {
        const fV = PV + 1 < VV.length ? Math.min(XV.layers, pV) : XV.layers;
        IV.set(new Uint8Array(XV.pixels.buffer, XV.pixels.byteOffset, fV * tV), PV * pV * tV)
      }));
      const SV = Math.max(1, Math.min(fV, PV || fV));
      if (SV === fV) return [{
        pixels: IV,
        layers: fV
      }];
      const gV = [];
      for (let jV = 0; jV < fV; jV += SV) {
        const VV = Math.min(fV, jV + SV);
        gV.push({
          pixels: IV.slice(jV * tV, VV * tV),
          layers: VV - jV
        })
      }
      return gV
    }
    PV.d(XV, {
      b: () => tV,
      e: () => fV
    });
    const pV = new WeakMap;

    function fV(VV, XV, PV) {
      var tV, fV;
      const IV = null !== (tV = pV.get(VV)) && void 0 !== tV ? tV : new Map;
      pV.set(VV, IV);
      const SV = null !== (fV = IV.get(XV[0])) && void 0 !== fV ? fV : [];
      IV.set(XV[0], SV);
      const gV = SV.find((VV => VV.urls.length === XV.length && VV.urls.every(((VV, PV) => VV === XV[PV]))));
      if (gV) return gV.built;
      const jV = {
        urls: [...XV],
        built: PV()
      };
      return SV.push(jV), jV.built.catch((() => {
        SV.splice(SV.indexOf(jV), 1)
      })), jV.built
    }
  },
  38900: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38908: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);