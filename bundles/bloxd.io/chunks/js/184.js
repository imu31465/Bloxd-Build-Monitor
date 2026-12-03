export const id = 184;
export const ids = [184];
export const modules = {
  10820: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      c: () => dU,
      e: () => oU,
      h: () => AU,
      k: () => NU,
      l: () => KU
    });
    var tU = FU(25),
      aU = FU(2393),
      gU = FU(1740),
      pU = FU(1727);
    const nU = UU => {
        var uU, FU;
        return (0, pU.m)() && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getGlyphForNoaAction(UU)) && void 0 !== uU ? uU : null
      },
      NU = "controllerGlyph:",
      dU = UU => {
        var uU, FU;
        return null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconName(UU)) && void 0 !== uU ? uU : `${NU}xbox/${UU}`
      },
      AU = UU => UU.startsWith(NU),
      oU = UU => {
        var uU, FU;
        return AU(UU) && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconUrl(UU)) && void 0 !== uU ? uU : null
      },
      WU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", pU.e, aU.d, aU.c],
      KU = UU => {
        const uU = WU.map((uU => tU.h.subscribe(uU, UU)));
        return () => {
          for (const UU of uU) tU.h.unsubscribe(UU)
        }
      }
  },
  44880: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => KU,
      f: () => dU,
      i: () => oU,
      l: () => AU,
      o: () => WU
    });
    var tU = FU(1471),
      aU = FU(3516),
      gU = FU(40484),
      pU = FU(40844);
    class nU {
      constructor(UU, uU) {
        this.pose = UU, this.nodes = void 0, this.nodes = UU.boneNames.map((UU => uU.get(UU)))
      }
      write(UU) {
        this.pose.pose(UU), (0, pU.q)(this.pose, this.nodes)
      }
    }

    function NU(UU) {
      UU.unfreezeWorldMatrix();
      for (const uU of UU.getChildren()) NU(uU)
    }
    async function dU(UU, uU, FU, tU) {
      let {
        keepTransforms: aU,
        backFaceCulling: pU
      } = tU;
      const nU = await (0, gU.k)(uU, UU),
        dU = (0, gU.f)(null !== FU && void 0 !== FU ? FU : uU, UU, void 0, pU);
      (0, gU.l)(nU, dU, {
        keepTransforms: aU,
        backFaceCulling: pU,
        onProcessedMesh: uU => {
          UU.npU(uU, !1), uU.isVisible = !1
        }
      });
      for (const gU of nU.rootNodes) NU(gU);
      return nU
    }

    function AU(UU, uU) {
      for (const FU of [UU, ...UU.getChildMeshes()]) "isVisible" in FU && (FU.isVisible = uU)
    }

    function oU(UU) {
      const uU = new Map;
      for (const FU of UU.getNodes()) uU.set(FU.name, FU);
      return uU
    }

    function WU(UU, uU, FU, tU) {
      AU(UU, !0), (0, gU.p)(UU, uU.overlayColour), FU.attachTransformNode(UU, tU, FU.getNamedNode(tU, uU.destNode))
    }
    class KU {
      constructor(UU, uU, FU) {
        this.de = UU, this.thinInstMgr = uU, this.rY = FU, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(UU, uU, FU) {
        const tU = (0, gU.g)(UU, uU);
        return tU in this.modelCache || (this.modelCache[tU] = (async () => {
          try {
            const tU = oU(await dU(this.de, UU, uU, {
                keepTransforms: void 0 !== FU,
                backFaceCulling: !1
              })),
              aU = void 0 === FU ? null : (0, pU.l)(FU, (UU => {
                const uU = tU.get(UU);
                return uU ? (0, pU.h)(uU) : null
              }));
            return {
              nodesByName: tU,
              bones: null === aU ? null : new nU(aU, tU)
            }
          } catch (aU) {
            throw delete this.modelCache[tU], console.error(`Failed to load preview attachment ${tU}:`, aU), aU
          }
        })()), this.modelCache[tU]
      }
      async update(UU, uU) {
        var FU;
        const {
          thinInstMgr: gU,
          rY: pU
        } = this;
        this.cosmeticNames[UU] = uU;
        const nU = this.attachmentsByType[UU];
        if (nU)
          for (const {
              mesh: aU,
              destNode: dU,
              bones: oU
            }
            of nU) {
            null !== oU && (0, tU.pb)(this.shownBones, oU), AU(aU, !1);
            const UU = gU.getNamedNode(pU, dU);
            gU.detachTransformNodeIfFound(aU, pU, UU)
          }
        this.attachmentsByType[UU] = [];
        const NU = (0, aU.i)(UU, uU);
        if (null !== NU && void 0 !== NU && null !== (FU = NU.attachments) && void 0 !== FU && FU.length)
          for (const tU of NU.attachments) {
            let FU;
            try {
              FU = await this.loadModel(tU.modelGlb, tU.texture, tU.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[UU] !== uU) return;
            const aU = FU.nodesByName.get(tU.modelNode);
            aU ? (WU(aU, tU, gU, pU), this.attachmentsByType[UU].push({
              mesh: aU,
              destNode: tU.destNode,
              bones: FU.bones
            }), null !== FU.bones && this.shownBones.push(FU.bones)) : console.error(`Preview attachment node ${tU.modelNode} not found in ${tU.modelGlb}`)
          }
      }
      writePoses(UU) {
        for (const uU of this.shownBones) uU.write(UU)
      }
    }
  },
  44934: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      openCharacterPreview: () => hu
    });
    var tU = FU(41442),
      aU = FU(2841),
      gU = FU(703),
      pU = FU(40463),
      nU = FU(3523),
      NU = FU(40453),
      dU = FU(43605),
      AU = FU(43845),
      oU = FU(44862),
      WU = FU(40392),
      KU = FU(44014),
      xU = FU(40512),
      LU = FU(44034),
      eU = FU(44895),
      bU = FU(40387),
      qU = FU(44880),
      CU = FU(44877),
      vU = FU(40577),
      iU = FU(42108),
      sU = FU(42500),
      GU = FU(42531),
      PU = FU(42538),
      hU = FU(42507),
      EU = FU(5144),
      yU = FU(40844);
    const cU = [0, 1, 0];
    class zU {
      constructor(UU) {
        this.node = UU, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const uU of UU.getChildTransformNodes()) this.nodesByName.set(uU.name, uU), this.rests.set(uU.name, (0, yU.h)(uU))
      }
      play(UU, uU) {
        const FU = this.clip(UU);
        FU && (FU.pose.pose(uU), (0, yU.q)(FU.pose, FU.nodes))
      }
      clip(UU) {
        let uU = this.clips.get(UU);
        if (void 0 === uU) {
          const FU = (0, yU.l)(UU, (UU => {
            var uU;
            return null !== (uU = this.rests.get(UU)) && void 0 !== uU ? uU : null
          }));
          uU = FU && {
            pose: FU,
            nodes: FU.boneNames.map((UU => this.nodesByName.get(UU)))
          }, this.clips.set(UU, uU)
        }
        return uU
      }
    }

    function JU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new WU.tL(UU[0] * uU, UU[1] * uU, UU[2] * uU)
    }
    class SU {
      constructor(UU, uU) {
        this.de = UU, this.scale = uU, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(UU) {
        var uU;
        this.petName = UU, null === (uU = this.shownPet) || void 0 === uU || uU.node.QG(!1), this.shownPet = null;
        const FU = (0, sU.j)(UU);
        if (!FU) return;
        let tU;
        try {
          tU = await this.petNode(FU.model)
        } catch {
          return
        }
        this.petName === UU && (tU.node.QG(!0), this.shownPet = tU)
      }
      setAura(UU) {
        const uU = (0, sU.f)(UU);
        return UU === this.auraName && uU === this.auraTuning || (this.auraName = UU, this.auraTuning = uU, this.auraDrawn = this.showAura(UU, uU)), this.auraDrawn
      }
      async showAura(UU, uU) {
        var FU, tU, aU;
        const gU = ++this.auraSeq;
        if (null === (FU = this.aura) || void 0 === FU || FU.dispose(!1), this.aura = null, !uU) return;
        const pU = await (0, iU.g)().catch((uU => (console.error(`Couldn't load the preview's particles for ${UU}:`, uU), null)));
        if (!pU || gU !== this.auraSeq) return;
        const {
          scale: nU
        } = this, {
          opts: NU,
          half: dU
        } = (0, PU.b)(uU), AU = pU(this.de, `aura|${UU}`, NU.capacity), oU = this.particleTexture(uU.particles.texture);
        AU.texture = oU, (0, hU.e)(AU, {
          ...NU,
          minSize: NU.minSize * nU,
          maxSize: NU.maxSize * nU,
          minEmitPower: NU.minEmitPower * nU,
          maxEmitPower: NU.maxEmitPower * nU,
          gravity: NU.gravity && [NU.gravity[0] * nU, NU.gravity[1] * nU, NU.gravity[2] * nU]
        }), AU.emitRate = NU.emitRate, AU.createBoxEmitter(JU(null !== (tU = NU.dir1) && void 0 !== tU ? tU : cU), JU(null !== (aU = NU.dir2) && void 0 !== aU ? aU : cU), JU(dU, -nU), JU(dU, nU));
        const [KU, xU, LU] = uU.offset;
        AU.emitter = new WU.tL(KU * nU, (xU - 1) * nU, LU * nU), AU.start(), this.aura = AU;
        const eU = oU.mirror;
        eU.isReady() || eU.loadingError || await new Promise((uU => {
          eU.onLoadObservable.addOnce((() => {
            uU()
          })), eU.getInternalTexture().onErrorObservable.addOnce((FU => {
            let {
              message: tU
            } = FU;
            console.error(`Preview aura ${UU}'s texture failed to load: ${tU}`), uU()
          }))
        }))
      }
      writePose(UU) {
        var uU;
        if (!this.shownPet) return;
        const FU = (0, sU.j)(this.petName),
          {
            scale: tU
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, FU);
        const [aU, gU, pU] = FU.followOffset, {
          node: nU
        } = this.shownPet;
        nU.position.set(aU * tU, (gU + (0, GU.g)(FU, UU) - 1) * tU, pU * tU), nU.rotation.y = FU.yawOffset, nU.Qo.xFU(FU.scale * tU), null !== (uU = FU.clips) && void 0 !== uU && uU.fly && this.shownPet.play(FU.clips.fly, UU)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(UU, uU) {
        var FU, tU, aU;
        const {
          node: gU
        } = UU;
        gU.position.xFU(0), gU.rotation.y = uU.yawOffset, gU.Qo.xFU(1);
        const pU = null !== (FU = null === (tU = uU.clips) || void 0 === tU ? void 0 : tU.perch) && void 0 !== FU ? FU : null === (aU = uU.clips) || void 0 === aU ? void 0 : aU.fly;
        pU && UU.play(pU, 0);
        const {
          min: nU,
          max: NU
        } = gU.getHierarchyBoundingVectors(!0), dU = 2 * this.scale / (NU.y - nU.y);
        gU.Qo.xFU(dU), gU.position.set(-(nU.x + NU.x) / 2 * dU, -(nU.y + NU.y) / 2 * dU, -(nU.z + NU.z) / 2 * dU)
      }
      petNode(UU) {
        let uU = this.petNodes.get(UU);
        return uU || (uU = (0, qU.f)(this.de, UU, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((uU => {
          const FU = new CU.c(`pet|${UU}`, this.de);
          FU.QG(!1);
          for (const UU of uU.rootNodes) UU.parent = FU, (0, qU.l)(UU, !0);
          return new zU(FU)
        }), (uU => {
          throw this.petNodes.delete(UU), console.error(`Failed to load preview pet ${UU}:`, uU), uU
        })), this.petNodes.set(UU, uU)), uU
      }
      particleTexture(UU) {
        let uU = this.particleTextures.get(UU);
        return uU || (uU = (0, vU.t)(this.de, (0, EU.h)(UU)), this.particleTextures.set(UU, uU)), uU
      }
    }
    var ZU = FU(44183),
      jU = FU(44188),
      QU = FU(44207);

    function rU(UU) {
      const uU = [],
        FU = [],
        tU = [],
        aU = [],
        gU = void 0 !== UU.width ? UU.width : void 0 !== UU.size ? UU.size : 1,
        pU = void 0 !== UU.height ? UU.height : void 0 !== UU.size ? UU.size : 1,
        nU = 0 === UU.sideOrientation ? 0 : UU.sideOrientation || jU.e.DEFAULTSIDE,
        NU = gU / 2,
        dU = pU / 2;
      FU.push(-NU, -dU, 0), tU.push(0, 0, -1), aU.push(0, QU.d ? 1 : 0), FU.push(NU, -dU, 0), tU.push(0, 0, -1), aU.push(1, QU.d ? 1 : 0), FU.push(NU, dU, 0), tU.push(0, 0, -1), aU.push(1, QU.d ? 0 : 1), FU.push(-NU, dU, 0), tU.push(0, 0, -1), aU.push(0, QU.d ? 0 : 1), uU.push(0), uU.push(1), uU.push(2), uU.push(0), uU.push(2), uU.push(3), jU.e._ComputeSides(nU, FU, uU, tU, aU, UU.frontUVs, UU.backUVs);
      const AU = new jU.e;
      return AU.indices = uU, AU.positions = FU, AU.normals = tU, AU.uvs = aU, AU
    }

    function IU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tU = new ZU.e(UU, FU);
      uU.sideOrientation = ZU.e._GetDefaultSideOrientation(uU.sideOrientation), tU._originalBuilderSideOrientation = uU.sideOrientation;
      return rU(uU).applyToMesh(tU, uU.updatable), uU.sourcePlane && (tU.translate(uU.sourcePlane.normal, -uU.sourcePlane.d), tU.setDirection(uU.sourcePlane.normal.scale(-1))), tU
    }
    let kU = !1;
    kU || (kU = !0, jU.e.CreatePlane = rU, ZU.e.CreatePlane = (UU, uU, FU, tU, aU) => IU(UU, {
      size: uU,
      width: uU,
      height: uU,
      sideOrientation: aU,
      updatable: tU
    }, FU));
    var BU = FU(44929),
      MU = FU(44921),
      XU = FU(39118),
      RU = FU(39137),
      fU = FU(39200),
      lU = FU(42235),
      OU = FU(42261),
      TU = FU(42243);
    class HU {
      constructor(UU, uU) {
        this.scale = uU, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new BU.d("previewNametag", this.canvas, UU, !1, eU.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const FU = new LU.StandardMaterial("previewNametag", UU);
        FU.diffuseTexture = this.texture, FU.useAlphaFromDiffuseTexture = !0, FU.emissiveColor = xU.Color3.White(), FU.disableLighting = !0, this.plane = IU("previewNametag", {
          size: 1
        }, UU), this.plane.material = FU, this.plane.billboardMode = MU.b.BILLBOARDMODE_ALL, this.plane.renderingGroupId = TU.c, this.plane.oe = !1, this.plane.QG(!1)
      }
      set(UU) {
        var uU;
        if (UU !== this.shown) {
          if (this.shown = UU, null === (uU = this.stopRedrawing) || void 0 === uU || uU.call(this), this.stopRedrawing = null, null === UU || void 0 === UU || !UU.name) return this.heightPx = 0, void this.plane.QG(!1);
          fU.j.untilLoadedFor(UU.name).then((() => {
            this.shown === UU && (this.draw(UU), this.stopRedrawing = (0, fU.f)((() => {
              this.draw(UU)
            })))
          }))
        }
      }
      update(UU, uU) {
        if (0 === this.heightPx) return;
        const FU = -this.scale,
          tU = OU.b + uU,
          aU = tU * this.scale + FU,
          gU = UU.position,
          pU = Math.hypot(gU.x, gU.y - aU, gU.z) / this.scale,
          nU = 2 * pU * Math.tan(UU.fov / 2) * UU.uL().getAspectRatio(UU),
          NU = Math.min((0, OU.d)(pU), .9 * nU / (lU.c.TEXT_PLANE_RATIO * this.widthPx)),
          dU = NU * lU.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, FU + (tU + .5 * dU - .05) * this.scale, 0);
        const AU = NU * lU.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.Qo.set(AU * this.widthPx, AU * this.heightPx, 1)
      }
      draw(UU) {
        const uU = (0, XU.b)(this.canvas),
          FU = (0, RU.e)({
            name: UU.name,
            ranks: UU.ranks,
            colour: UU.nameColour,
            mesh: !0
          }, uU, fU.p);
        if (null === FU) return this.heightPx = 0, void this.plane.QG(!1);
        this.texture.scaleTo(Math.ceil(2 * FU.width), Math.ceil(2 * FU.height)), uU.scale(2, 2), FU.draw(uU), this.texture.update(), this.widthPx = FU.width, this.heightPx = FU.height, this.plane.QG(!0)
      }
    }
    var mU = FU(229),
      wU = FU(42536);
    const YU = OU.b - .05;
    class VU {
      constructor(UU, uU, FU) {
        this.camera = UU, this.scale = uU, this.pitch = FU, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(UU, uU) {
        this.worn.set(UU, uU), this.raise()
      }
      setFits(UU) {
        this.fits = UU, this.raise()
      }
      orbit(UU) {
        this.raiseTo(0), UU(), this.raise()
      }
      raise() {
        let UU = 0;
        for (const [FU, tU] of this.worn) {
          var uU;
          UU = Math.max(UU, null !== (uU = (0, mU.b)(wU.d[FU], tU)) && void 0 !== uU ? uU : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, UU / 64 + .1 - YU) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(UU) {
        const {
          fov: uU
        } = this.camera, FU = this.pitch, tU = UU => Math.cos(FU) + Math.sin(FU) * Math.tan(FU - Math.PI / 2 + UU), aU = (UU - this.applied) / (tU(uU / 2) - tU(-uU / 2));
        this.camera.radius += aU, this.camera.target.y -= aU * tU(-uU / 2), this.applied = UU
      }
    }
    var DU = FU(40475),
      Uu = (FU(44883), FU(44266), FU(44887), FU(36814)),
      uu = FU(39100),
      Fu = FU(44937);
    let tu, au, gu, pu, nu, Nu, du, Au, ou, Wu, Ku, xu, Lu;
    const eu = 8.33,
      bu = document.createElement("canvas");
    async function qu() {
      await new Promise((UU => {
        setTimeout((() => {
          UU()
        }), 100)
      }))
    }
    bu.classList.add("CharCustomisationPreviewCanvas");
    const Cu = {};

    function vu(UU, uU) {
      if (!pu) return;
      const pU = (0, aU.i)();
      if (pU.pR(!1), tU.e.Player.meshApi.updatePlayerCosmetic(pU.pY, du, UU, uU, !0), xu.wear(UU, uU), "cape" === UU)
        if (uU === gU.e) nu.QG(!1);
        else {
          nu.QG(!0);
          nu.material.diffuseTexture = new eU.b(FU(42179)(`./cape_${uU}.png`), nu.vY(), {
            invertY: !1,
            samplingMode: eU.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === UU ? Cu.pet = Wu.setPet(uU) : "aura" === UU ? Cu.aura = Wu.setAura(uU) : Cu[UU] = ou.update(UU, uU)
    }

    function iu(UU, uU) {
      const [FU, tU] = (0, uu.f)(UU, uU, window.devicePixelRatio);
      tu.setSize(Math.max(FU, Math.floor(UU)), Math.max(tU, Math.floor(uU)))
    }
    let su = 0;
    class Gu {
      constructor(UU, uU) {
        var FU;
        this.framing = uU, this.ready = Lu, this.dev = {
          canvas: () => bu,
          captureFrame: UU => (0, Fu.e)((() => this.closed ? null : bu), (UU => {
            const uU = gu.onAfterRenderObservable.addOnce(UU);
            return () => {
              gu.onAfterRenderObservable.remove(uU)
            }
          }), UU),
          isolateHead(UU) {
            const uU = Nu.getNodeNames(du);
            for (let FU = 0; FU < uU.length; FU++) "HeadMesh" !== uU[FU] && "__root__" !== uU[FU] && "TorsoNode" !== uU[FU] && Nu.setNodeEnabled(du, FU, !1);
            if (UU) {
              const UU = Nu.getNamedNode(du, "HeadMesh");
              Nu.setNodeDisableColorWrite(du, UU, !0, (UU => {
                const uU = new LU.StandardMaterial(`${UU.name}_depthOnly`, UU.vY());
                return uU.disableColorWrite = !0, uU
              }))
            }
            Nu.setPosition(du, 0, -12, 0), Ku.set(null), vu("pet", "pet_none"), vu("aura", "aura_none")
          },
          fitOutfit: UU => {
            xu.setFits(UU && "player" === this.framing)
          },
          isolatePet() {
            const UU = Nu.getNodeNames(du).length;
            for (let uU = 0; uU < UU; uU++) Nu.setNodeEnabled(du, uU, !1);
            nu.QG(!1), vu("aura", "aura_none"), Ku.set(null), Wu.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (FU = Ku) || void 0 === FU || FU.set(null);
        const tU = UU.getBoundingClientRect();
        iu(tU.width, tU.height), su++, tu.stopRenderLoop(), tu.runRenderLoop((() => {
          var UU, uU, FU, tU;
          null === (UU = Au) || void 0 === UU || UU.render(tu.getDeltaTime());
          const aU = performance.now() / 1e3;
          null === (uU = ou) || void 0 === uU || uU.writePoses(aU), null === (FU = Wu) || void 0 === FU || FU.writePose(aU), null === (tU = Ku) || void 0 === tU || tU.update(au, xu.rise), gu.render()
        }))
      }
      isReady() {
        return !!pu
      }
      setCosmetic(UU, uU) {
        vu(UU, uU)
      }
      setNametag(UU) {
        var uU;
        null === (uU = Ku) || void 0 === uU || uU.set(UU)
      }
      playEmote(UU) {
        if (!Au) return;
        if (!UU) return void Au.stopAnimation(NU.d.Emote);
        const uU = (0, pU.g)((0, nU.g)(UU).animation);
        Au.startAnimation(uU, NU.d.Emote, 0, nU.b)
      }
      async untilDrawn(UU) {
        if (await qu(), "cape" === UU && nu) {
          const UU = nu.material,
            uU = null === UU || void 0 === UU ? void 0 : UU.diffuseTexture;
          uU && !uU.isReady() && (await new Promise((UU => {
            uU.onLoadObservable.addOnce((() => {
              UU()
            }))
          })), await qu())
        }
        Cu[UU] && (await Cu[UU], await qu()), await gu.whenReadyAsync(), await new Promise((UU => {
          gu.onAfterRenderObservable.addOnce((() => {
            UU()
          }))
        }))
      }
      setOrbit(UU) {
        Pu(UU)
      }
      resetCamera() {
        au.inertialAlphaOffset = 0, au.inertialBetaOffset = 0, au.inertialRadiusOffset = 0, xu.setFits("player" === this.framing), Pu(Uu.e[this.framing])
      }
      resize(UU, uU) {
        iu(UU, uU)
      }
      close() {
        var UU;
        this.closed || (this.closed = !0, su--, 0 === su && (tu.stopRenderLoop(), null === (UU = Ku) || void 0 === UU || UU.set(null)))
      }
    }

    function Pu(UU) {
      let {
        yaw: uU,
        pitch: FU,
        radius: tU,
        target: aU
      } = UU;
      xu.orbit((() => {
        au.alpha = uU, au.beta = FU, tU && (au.radius = tU), aU && au.target.set(aU[0], aU[1], aU[2])
      }))
    }

    function hu(UU, uU) {
      return UU.appendChild(bu), tu || function() {
        tu = new dU.d(bu, !0, {
          preserveDrawingBuffer: !0
        });
        const UU = (0, aU.i)();
        tu.NpU = UU.Io.engine.NpU, gu = new AU.b(tu), gu.clearColor = new xU.d(0, 0, 0, 0), gu.ambientColor = new xU.Color3(1, 1, 1), au = new oU.c("Cb", 0, 0, 1, WU.tL.Zero(), gu), au.attachControl(bu, !0), au.panningSensibility = 0, xu = new VU(au, eu, Uu.e.player.pitch), Lu = (0, tU.x)("Player", gu, !0).then((uU => {
          pu = uU.meshApi, nu = uU.capeMesh, Nu = UU.Io.ZY, du = (0, tU.j)("Player", eu, !0, !0), Nu.setPosition(du, 0, -eu, 0);
          const FU = Nu.getNamedNode(du, "BodyMesh");
          Nu.attachTransformNode(nu, du, FU), Nu.set(du, "aOpacity", 1), Nu.dD(du, "aOpacity", 1), ou = new qU.b(gu, Nu, du), Wu = new SU(gu, eu), Ku = new HU(gu, eu), Au = new bU.AnimatorState, Au.XW = UU, Au.thinInstMgr = Nu, Au.rY = du, Au.sgU = Nu.rgU(du, 0), Au.modelLifeformType = "Player", Au.nodeNameAliases = (0, DU.e)("Player").nodeNameAliases;
          const aU = nu.nD().boundingBox;
          nu.position.y = ((24 - aU.maximum.y + aU.minimum.y) / 2 - 1 / 32) / eu, nu.position.z = -1 / eu, nu.rotationQuaternion = null;
          const gU = Math.PI / 18,
            pU = aU.maximum.y / eu;
          nu.rotation.x = gU;
          const nU = Math.cos(gU),
            NU = Math.sin(gU);
          nu.position.y += pU * (1 - nU) + 0 * NU, nu.position.z -= pU * NU + 0 * (1 - nU);
          const dU = new LU.StandardMaterial("capeMaterial", nu.vY());
          nu.material = dU;
          const AU = new xU.Color3(1, 1, 1);
          dU.diffuseColor = new xU.Color3, dU.specularColor = new xU.Color3, dU.emissiveColor = new xU.Color3, dU.ambientColor = new xU.Color3, AU.scaleToRef(.43, dU.diffuseColor), AU.scaleToRef(1.75, dU.ambientColor), dU.freeze();
          const oU = new KU.b("light", new WU.tL(-.1, 1, -.3), gu);
          oU.diffuse = new xU.Color3(1, 1, 1), oU.specular = new xU.Color3(1, 1, 1), oU.groundColor = new xU.Color3(.5, .5, .5)
        }))
      }(), new Gu(UU, uU)
    }
  },
  44887: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CapeMaterialPlugin: () => vU,
      HueTintMaterialPlugin: () => iU,
      LifeformMaterialPlugin: () => sU,
      OverlayMaterialPlugin: () => GU
    });
    var tU = FU(44891),
      aU = FU(41355);
    class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
    var pU = FU(40637);
    class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
    var NU = FU(41168);
    class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
    var AU = FU(40655),
      oU = FU(44034),
      WU = FU(40652);
    class KU extends((0, tU.e)(WU.g)) {
      constructor(UU, uU, FU) {
        super(UU, uU, FU), (0, AU.f)(UU)
      }
      dispose(UU) {
        (0, AU.i)(this._material), super.dispose(UU)
      }
    }(0, tU.g)(WU.g, KU), (0, WU.k)({
      disableUnusedSpecularTerm: tU.d,
      isLightingDisabled: UU => UU instanceof oU.StandardMaterial && UU.disableLighting
    });
    var xU = FU(42059);
    class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
    var eU = FU(42171),
      bU = FU(40520),
      qU = FU(41471),
      CU = FU(40646);
    class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
    class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
    class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
    class GU extends((0, tU.e)(CU.b)) {}(0, tU.g)(CU.b, GU)
  },
  36663: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(1583);

    function aU() {
      var UU, uU;
      return null !== (UU = null === (uU = screen.orientation) || void 0 === uU ? void 0 : uU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const gU = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aU() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tU.OL)(new Error("Game view size held for 60 s"))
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
        let uU = !1;
        return () => {
          if (uU && this.isHeld()) return null;
          const FU = UU();
          return uU ||= null !== FU, FU
        }
      }
      onRelease(UU) {
        return this.resizers.add(UU), () => {
          this.resizers.delete(UU)
        }
      }
    }
  },
  39118: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, uU).getContext("2d", FU);
      const tU = document.createElement("canvas");
      return tU.width = UU, tU.height = uU, tU.getContext("2d", FU)
    }

    function aU(UU, uU) {
      return UU.getContext("2d", uU)
    }
    FU.d(uU, {
      b: () => aU,
      d: () => tU
    })
  },
  44937: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      return new Promise((tU => {
        const aU = setTimeout((() => {
            gU(), tU(null)
          }), FU),
          gU = uU((() => {
            clearTimeout(aU);
            const uU = UU();
            tU(null === uU ? null : function(UU) {
              if (0 === UU.width || 0 === UU.height) return null;
              const uU = document.createElement("canvas");
              uU.width = UU.width, uU.height = UU.height;
              const FU = uU.getContext("2d");
              return FU ? (FU.drawImage(UU, 0, 0), uU) : null
            }(uU))
          }))
      }))
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  39100: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU
    });
    const tU = 4e5,
      aU = 2;

    function gU(UU, uU, FU) {
      let [gU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, uU], nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tU, NU = Math.min(Number.isFinite(FU) && FU > 0 ? FU : 1, aU);
      const dU = Math.max(0, gU, UU) * Math.max(0, pU, uU) * NU * NU;
      return dU > nU && (NU *= Math.sqrt(nU / dU)), [Math.max(1, Math.floor(Math.max(0, UU) * NU)), Math.max(1, Math.floor(Math.max(0, uU) * NU))]
    }
  },
  10871: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      h: () => pU,
      k: () => nU,
      l: () => NU
    });
    var tU = FU(25);
    const aU = "touchSprintChanged";
    let gU = !0;

    function pU() {
      return gU
    }

    function nU(UU) {
      UU !== gU && (gU = UU, tU.h.ao(aU, UU))
    }

    function NU(UU, uU) {
      return null !== UU && null !== uU && UU > uU
    }
  },
  39217: (UU, uU, FU) => {
    function tU() {
      return FU(39222)
    }

    function aU() {
      return FU(39226)
    }

    function gU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    FU.d(uU, {
      b: () => gU,
      f: () => tU,
      g: () => aU
    })
  },
  44891: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => RU,
      e: () => CU,
      g: () => wU
    });
    var tU = FU(44034),
      aU = FU(44893),
      gU = FU(44929),
      pU = FU(44895),
      nU = FU(41143),
      NU = FU(41146),
      dU = FU(41151),
      AU = FU(41154),
      oU = FU(40618),
      WU = FU(40574),
      KU = FU(40577),
      xU = FU(44897),
      LU = FU(40546),
      eU = FU(40563),
      bU = FU(40530);

    function qU(UU, uU) {
      return Object.assign((function(UU, FU, tU, aU) {
        return uU(this.featureState, UU, FU, tU, aU)
      }), {
        eo: UU
      })
    }

    function CU(UU) {
      const uU = class extends xU.b {
          constructor(uU, FU) {
            const tU = (0, eU.jb)(uU),
              aU = tU && (0, eU.y)(tU, UU.name);
            for (var gU = arguments.length, pU = new Array(gU > 2 ? gU - 2 : 0), nU = 2; nU < gU; nU++) pU[nU - 2] = arguments[nU];
            super(uU, UU.name, UU.priority, aU ? aU.defines : UU.defines(...pU), !1), this.featureState = void 0, this.featureState = FU, this._pluginManager._addPlugin(this), this._enable(!0), (0, eU.B)(this._material, UU, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return UU.className
          }
          isCompatible(UU) {
            return UU === bU.c.GLSL || UU === bU.c.WGSL
          }
        },
        FU = (0, LU.f)(UU);
      for (const [tU, aU] of Object.entries(LU.b)) {
        const gU = UU[tU];
        if (gU) {
          const UU = FU[tU];
          Object.defineProperty(uU.prototype, aU, {
            value: qU(gU, UU),
            writable: !0,
            configurable: !0
          })
        }
      }
      return uU
    }
    class vU extends(CU(nU.c)) {}
    var iU = FU(43605),
      sU = FU(44903),
      GU = FU(44905);

    function PU(UU, uU, FU) {
      return (0, GU.d)(FU, uU.urls, (() => async function(UU, uU, FU) {
        const {
          width: tU
        } = UU[0].getSize(), aU = UU.map(((UU, FU) => {
          var aU;
          const gU = Math.round(UU.getSize().height / tU),
            pU = null === uU || void 0 === uU ? void 0 : uU[FU];
          return {
            pixels: pU && pU.byteLength === tU * tU * gU * 4 ? pU : null !== (aU = hU.get(UU.getInternalTexture())) && void 0 !== aU ? aU : UU._readPixelsSync(),
            layers: gU
          }
        })), gU = Math.min(FU.uL().getCaps().texture2DArrayMaxLayerCount, 256), nU = (0, GU.c)(aU, tU, gU).map((UU => {
          let {
            pixels: uU,
            layers: aU
          } = UU;
          return {
            atlas: new sU.b(uU, tU, tU, aU, iU.d.TEXTUREFORMAT_RGBA, FU, !0, !1, pU.b.NEAREST_NEAREST_MIPLINEAR),
            layers: aU
          }
        }));
        return UU.forEach(((UU, uU) => {
          const tU = UU.getInternalTexture();
          hU.has(tU) || (! function(UU, uU) {
            const FU = uU.createRawTexture(new Uint8Array(4), 1, 1, iU.d.TEXTUREFORMAT_RGBA, !1, !1, pU.b.NEAREST_SAMPLINGMODE);
            UU._hardwareTexture.release(), uU.unbindAllTextures(), FU._swapAndDie(UU, !1)
          }(tU, FU.uL()), hU.set(tU, aU[uU].pixels))
        })), nU
      }(UU, uU.pixels, FU)))
    }
    const hU = new WeakMap;
    var EU = FU(41163);
    class yU extends(CU(NU.j)) {
      constructor(UU, uU) {
        super(UU, uU), this.loaded = new Set, this.mirrors = void 0, this.mirrors = uU.textures.map((UU => UU.mirror)), uU.useWebGL2 && !uU.imagesPerAtlas.length && uU.textureAtlases.splice(0, uU.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((UU, uU) => {
          UU.onLoadObservable.add((UU => {
            this.setTextureArrayData(UU, uU).catch((UU => {
              console.error(`Failed to build the texture arrays, at atlas ${uU}`, UU)
            }))
          }))
        })), (0, EU.n)(uU, UU.shaderLanguage)
      }
      async setTextureArrayData(UU, uU) {
        const FU = this.featureState,
          {
            width: tU,
            height: aU
          } = UU.getSize(),
          gU = this._material.shaderLanguage;
        if (!FU.useWebGL2) return void(0, EU.i)(this._material, FU, uU, tU, Math.round(aU / tU), gU);
        if (this.loaded.add(uU), this.loaded.size < this.mirrors.length) return;
        const pU = await PU(this.mirrors, FU.sources, this._material.vY());
        (0, EU.e)(this._material, FU, pU, tU, gU)
      }
    }
    var cU = FU(44914),
      zU = FU(44078),
      JU = FU(40392),
      SU = FU(44921),
      ZU = FU(44188),
      jU = FU(44068),
      QU = FU(44877),
      rU = FU(40824),
      IU = FU(44923);
    class kU extends cU.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const BU = {
      Mesh: SU.b,
      TransformNode: QU.c,
      po: cU.e,
      VertexBuffer: cU.h,
      BoundingInfo: zU.e,
      tL: JU.tL,
      ArenaBuffer: kU,
      SubMesh: jU.e,
      VertexData: ZU.e,
      MirroredGeometry: IU.e,
      meshFromArrays: IU.f,
      plainMeshFromArrays: IU.i
    };
    (0, rU.f)(BU);
    var MU = FU(40655);
    class XU extends(CU(AU.f)) {
      constructor(UU, uU) {
        if (super(UU, uU), UU instanceof tU.StandardMaterial && uU.dirLightCount > 0) {
          const uU = UU,
            FU = uU._blockDirtyMechanism;
          uU._blockDirtyMechanism = !0, UU.disableLighting = !0, uU._blockDirtyMechanism = FU;
          const tU = (0, eU.jb)(UU);
          tU && (tU.disableLighting = !0, (0, eU.hb)(tU))
        }(0, MU.f)(UU)
      }
      dispose(UU) {
        (0, MU.i)(this._material), super.dispose(UU)
      }
    }

    function RU(UU, uU) {
      if (!(uU instanceof tU.StandardMaterial) || uU.specularTexture) return;
      const {
        r: FU,
        g: aU,
        b: gU
      } = uU.specularColor;
      0 === FU && 0 === aU && 0 === gU && (UU.SPECULARTERM = !1)
    }(0, AU.e)({
      disableUnusedSpecularTerm: RU
    });
    var fU = FU(40584),
      lU = FU(40830);
    const OU = new RegExp(`^#define ${dU.c}\\s*$`, "m");
    class TU extends(CU(dU.h)) {
      constructor(UU, uU) {
        super(UU, uU), this.Rx = !1, uU.ditherOnlyWhileFading && (lU.g.add(UU), this.prewarmDitherTwins(UU))
      }
      prewarmDitherTwins(UU) {
        const uU = new WeakSet;
        UU.onEffectCreatedObservable.add((FU => {
          let {
            effect: tU,
            subMesh: aU
          } = FU;
          if (this.featureState.prewarmingDither || uU.has(tU)) return;
          uU.add(tU);
          const gU = null === aU || void 0 === aU ? void 0 : aU.getMesh();
          gU && !OU.test(tU.defines) && UU.vY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(gU) || uU.delete(tU)
          }))
        }))
      }
      prewarmDither(UU) {
        if (this.Rx || UU.uZ()) return !1;
        const uU = new jU.e(0, 0, 0, 0, 0, UU, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(UU, uU)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== uU.effect
      }
      dispose(UU) {
        this.Rx = !0, super.dispose(UU)
      }
    }
    class HU extends(CU(oU.c)) {}
    const mU = new Map;

    function wU(UU, uU) {
      mU.set(UU, uU)
    }
    wU(nU.c, vU), wU(NU.j, yU), wU(dU.h, TU), wU(AU.f, XU), wU(oU.c, HU), (0, WU.b)({
      create: (UU, uU) => {
        const FU = new tU.StandardMaterial(UU.name, uU);
        return (0, fU.n)(UU, FU), FU.detailMap._pluginDefineNames
      },
      write: (UU, uU, FU) => {
        (0, fU.O)(UU.mirror, uU, FU)
      },
      addFeature: (UU, uU, FU) => {
        const tU = mU.get(uU.feature);
        if (!tU) throw new Error(`${uU.feature.name} has no plugin class (registerPluginClass)`);
        new tU(UU.mirror, uU.state, ...FU)
      },
      texture: (UU, uU, FU) => {
        let {
          url: tU,
          noMipmap: aU,
          invertY: gU,
          samplingMode: nU,
          data: NU,
          sets: dU
        } = FU;
        if (!NU) {
          const FU = new pU.b(tU, uU, aU, gU, nU);
          return Object.assign(FU, dU), void(0, KU.N)(UU, FU)
        }
        const AU = {},
          oU = new Promise(((UU, uU) => {
            AU.onLoad = UU, AU.onError = (UU, FU) => {
              uU(new Error(`${NU.context}: ${(null===FU||void 0===FU?void 0:FU.message)||UU||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: WU,
            bytes: xU,
            label: LU
          } = NU,
          eU = {
            noMipmap: aU,
            invertY: !1,
            samplingMode: nU,
            ...AU,
            mimeType: WU,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          bU = new pU.b(null, uU, eU);
        fU.o.set(bU, oU), Object.assign(bU, dU), bU.updateURL(tU, xU);
        const qU = bU.getInternalTexture();
        qU && (qU.label = LU), UU.uvSet = bU.coordinatesIndex, UU.matrix.set((0, fU.L)(bU)), (0, KU.N)(UU, bU)
      },
      cube: (UU, uU, FU) => {
        let {
          rootUrl: tU,
          files: gU,
          noMipmap: nU,
          luminance: NU
        } = FU;
        const {
          samplingMode: dU
        } = UU.sampler, AU = dU === (0, KU.D)(nU) ? null : () => {
          (0, fU.I)(oU, dU)
        }, oU = new aU.b(tU, uU, null, nU, gU, AU, null, (0, KU.B)(NU));
        oU.coordinatesMode = pU.b.SKYBOX_MODE, (0, KU.N)(UU, oU)
      },
      canvas: (UU, uU, FU) => {
        let {
          width: tU,
          height: aU,
          mipmaps: nU,
          samplingMode: NU,
          hasAlpha: dU = !1,
          wrap: AU = pU.b.CLAMP_ADDRESSMODE
        } = FU;
        const oU = new gU.d(uU, {
          width: tU,
          height: aU
        }, UU, nU, NU);
        oU.hasAlpha = dU, oU.wrapU = AU, oU.wrapV = AU;
        const WU = (0, fU.v)(oU);
        return (0, fU.z)(WU, oU), WU
      }
    })
  },
  44923: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      f: () => oU,
      i: () => WU
    });
    var tU = FU(44914),
      aU = FU(43825),
      gU = FU(44078),
      pU = FU(44194),
      nU = FU(44921),
      NU = FU(44188),
      dU = FU(40704);
    class AU extends pU.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (UU, uU) => {
          this.releaseUnlessInstanced(uU)
        }, this.onLinked = null
      }
      link(UU) {
        var uU;
        (0, dU.m)(UU), this.model = UU, null === (uU = this.onLinked) || void 0 === uU || uU.call(this, UU)
      }
      relink() {
        this.release();
        const UU = [];
        for (const aU of Object.values(this._vertexBuffers))
          if (!aU.getIsInstanced()) {
            const {
              byteOffset: uU,
              byteStride: FU,
              type: tU,
              normalized: gU
            } = aU;
            UU.push({
              kind: aU.getKind(),
              data: aU.getData(),
              offset: uU,
              stride: FU,
              components: aU.getSize(),
              glType: tU,
              isNormalized: gU
            })
          } const uU = this._indices.length ? this._indices : null,
          {
            minimum: FU,
            maximum: tU
          } = this.extend;
        this.link(new dU.f(UU, uU, this.getTotalVertices(), new Float64Array(FU.opU()), new Float64Array(tU.opU())))
      }
      copy(UU) {
        if (!this.model) return super.copy(UU);
        const uU = new AU(UU, this.vY()),
          FU = this.WpU(void 0, !0);
        FU && uU.setIndices(FU);
        let pU = !1;
        for (const gU in this._vertexBuffers) {
          const UU = this._vertexBuffers[gU],
            FU = UU.getData();
          if (!FU) continue;
          const nU = UU.getSize(),
            {
              type: NU,
              byteOffset: dU,
              byteStride: AU,
              normalized: oU
            } = UU;
          pU ||= UU.isUpdatable();
          const WU = UU.getIsInstanced() ? (FU instanceof Array ? 4 * FU.length : FU.byteLength) / AU : this.getTotalVertices(),
            KU = (0, aU.x)(FU, nU, NU, dU, AU, WU, !0),
            xU = {
              updatable: UU.isUpdatable(),
              stride: nU,
              type: NU,
              normalized: oU,
              takeBufferOwnership: !0,
              instanced: UU.getIsInstanced()
            };
          uU.setVerticesBuffer(new tU.h(this.uL(), KU, gU, xU), WU)
        }
        return uU._updatable = pU, uU._boundingInfo = new gU.e(this.extend.minimum, this.extend.maximum), uU.relink(), uU
      }
      static mergeMeshes(UU, uU, FU, tU, aU, gU) {
        const NU = UU[0].vY(),
          dU = new nU.b(UU[0].name + "_merged", NU),
          oU = new AU(pU.b.RandomId(), NU, void 0, !1, dU);
        try {
          if (!nU.b.MergeMeshes(UU, uU, FU, dU, aU, gU)) return dU.dispose(), null
        } catch (WU) {
          throw dU.dispose(), WU
        }
        return oU.relink(), dU
      }
      removeVerticesData(UU) {
        this.releaseUnlessInstanced(UU), super.removeVerticesData(UU)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(UU) {
        var uU;
        UU && null !== (uU = this.getVertexBuffer(UU)) && void 0 !== uU && uU.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, dU.v)(this.model), this.model = null)
      }
    }

    function oU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nU.b(UU, FU);
      const aU = (0, dU.l)(uU),
        {
          positions: gU,
          normals: oU,
          uvs: WU,
          indices: KU,
          named: xU = {}
        } = uU,
        LU = new NU.e;
      LU.positions = gU, LU.normals = null !== oU && void 0 !== oU ? oU : null, LU.uvs = null !== WU && void 0 !== WU ? WU : null, LU.indices = KU;
      const eU = new AU(pU.b.RandomId(), FU, LU, !1, tU);
      for (const {
          kind: pU,
          components: nU
        }
        of aU.vertexAttributes) pU in xU && tU.setVerticesData(pU, xU[pU], !1, nU);
      return eU.link(aU), tU
    }

    function WU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aU = new nU.b(UU, FU),
        {
          positions: gU,
          normals: pU,
          uvs: dU,
          indices: AU
        } = uU;
      return Object.assign(new NU.e, {
        positions: gU,
        normals: pU,
        uvs: dU,
        indices: AU
      }).applyToMesh(aU, tU), aU
    }
  },
  44905: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      const tU = uU * uU * 4,
        aU = UU[0].layers,
        gU = aU * (UU.length - 1) + UU[UU.length - 1].layers,
        pU = new Uint8Array(gU * tU);
      UU.forEach(((uU, FU) => {
        const gU = FU + 1 < UU.length ? Math.min(uU.layers, aU) : uU.layers;
        pU.set(new Uint8Array(uU.pixels.buffer, uU.pixels.byteOffset, gU * tU), FU * aU * tU)
      }));
      const nU = Math.max(1, Math.min(gU, FU || gU));
      if (nU === gU) return [{
        pixels: pU,
        layers: gU
      }];
      const NU = [];
      for (let dU = 0; dU < gU; dU += nU) {
        const UU = Math.min(gU, dU + nU);
        NU.push({
          pixels: pU.slice(dU * tU, UU * tU),
          layers: UU - dU
        })
      }
      return NU
    }
    FU.d(uU, {
      c: () => tU,
      d: () => gU
    });
    const aU = new WeakMap;

    function gU(UU, uU, FU) {
      var tU, gU;
      const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
      aU.set(UU, pU);
      const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
      pU.set(uU[0], nU);
      const NU = nU.find((UU => UU.urls.length === uU.length && UU.urls.every(((UU, FU) => UU === uU[FU]))));
      if (NU) return NU.built;
      const dU = {
        urls: [...uU],
        built: FU()
      };
      return nU.push(dU), dU.built.catch((() => {
        nU.splice(nU.indexOf(dU), 1)
      })), dU.built
    }
  },
  39222: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39226: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);