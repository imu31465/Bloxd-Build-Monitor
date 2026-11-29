export const id = 184;
export const ids = [184];
export const modules = {
  10016: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      e: () => LX,
      h: () => dX,
      j: () => cX,
      k: () => iX,
      l: () => PX
    });
    var fX = CX(27),
      aX = CX(2234),
      nX = CX(1549),
      AX = CX(1539);
    const oX = XX => {
        var RX, CX;
        return (0, AX.m)() && null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getGlyphForNoaAction(XX)) && void 0 !== RX ? RX : null
      },
      iX = "controllerGlyph:",
      LX = XX => {
        var RX, CX;
        return null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getPadGlyphIconName(XX)) && void 0 !== RX ? RX : `${iX}xbox/${XX}`
      },
      cX = XX => XX.startsWith(iX),
      dX = XX => {
        var RX, CX;
        return cX(XX) && null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getPadGlyphIconUrl(XX)) && void 0 !== RX ? RX : null
      },
      hX = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", AX.e, aX.d, aX.b],
      PX = XX => {
        const RX = hX.map((RX => fX.j.subscribe(RX, XX)));
        return () => {
          for (const XX of RX) fX.j.unsubscribe(XX)
        }
      }
  },
  43201: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      openCharacterPreview: () => TR
    });
    var fX = CX(39622),
      aX = CX(2458),
      nX = CX(663),
      AX = CX(38622),
      oX = CX(3194),
      iX = CX(38608),
      LX = CX(41789),
      cX = CX(42057),
      dX = CX(43101),
      hX = CX(38542),
      PX = CX(42212),
      GX = CX(38657),
      NX = CX(42231),
      eX = CX(43158),
      bX = CX(38533),
      QX = CX(43125),
      TX = CX(43121),
      uX = CX(38717),
      jX = CX(40342),
      SX = CX(40760),
      zX = CX(40795),
      WX = CX(40789),
      ZX = CX(40763),
      JX = CX(4389),
      pX = CX(39025);
    const BX = [0, 1, 0];
    class VX {
      constructor(XX) {
        this.node = XX, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const RX of XX.getChildTransformNodes()) this.nodesByName.set(RX.name, RX), this.rests.set(RX.name, (0, pX.k)(RX))
      }
      play(XX, RX) {
        const CX = this.clip(XX);
        CX && (CX.pose.pose(RX), (0, pX.q)(CX.pose, CX.nodes))
      }
      clip(XX) {
        let RX = this.clips.get(XX);
        if (void 0 === RX) {
          const CX = (0, pX.l)(XX, (XX => {
            var RX;
            return null !== (RX = this.rests.get(XX)) && void 0 !== RX ? RX : null
          }));
          RX = CX && {
            pose: CX,
            nodes: CX.boneNames.map((XX => this.nodesByName.get(XX)))
          }, this.clips.set(XX, RX)
        }
        return RX
      }
    }

    function MX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new hX.tG(XX[0] * RX, XX[1] * RX, XX[2] * RX)
    }
    class UX {
      constructor(XX, RX) {
        this.fe = XX, this.scale = RX, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(XX) {
        var RX;
        this.petName = XX, null === (RX = this.shownPet) || void 0 === RX || RX.node.OW(!1), this.shownPet = null;
        const CX = (0, SX.g)(XX);
        if (!CX) return;
        let fX;
        try {
          fX = await this.petNode(CX.model)
        } catch {
          return
        }
        this.petName === XX && (fX.node.OW(!0), this.shownPet = fX)
      }
      setAura(XX) {
        const RX = (0, SX.f)(XX);
        return XX === this.auraName && RX === this.auraTuning || (this.auraName = XX, this.auraTuning = RX, this.auraDrawn = this.showAura(XX, RX)), this.auraDrawn
      }
      async showAura(XX, RX) {
        var CX, fX, aX;
        const nX = ++this.auraSeq;
        if (null === (CX = this.aura) || void 0 === CX || CX.dispose(!1), this.aura = null, !RX) return;
        const AX = await (0, jX.g)().catch((RX => (console.error(`Couldn't load the preview's particles for ${XX}:`, RX), null)));
        if (!AX || nX !== this.auraSeq) return;
        const {
          scale: oX
        } = this, {
          opts: iX,
          half: LX
        } = (0, WX.e)(RX), cX = AX(this.fe, `aura|${XX}`, iX.dh), dX = this.particleTexture(RX.particles.texture);
        cX.texture = dX, (0, ZX.c)(cX, {
          ...iX,
          minSize: iX.minSize * oX,
          maxSize: iX.maxSize * oX,
          minEmitPower: iX.minEmitPower * oX,
          maxEmitPower: iX.maxEmitPower * oX,
          gravity: iX.gravity && [iX.gravity[0] * oX, iX.gravity[1] * oX, iX.gravity[2] * oX]
        }), cX.emitRate = iX.emitRate, cX.createBoxEmitter(MX(null !== (fX = iX.dir1) && void 0 !== fX ? fX : BX), MX(null !== (aX = iX.dir2) && void 0 !== aX ? aX : BX), MX(LX, -oX), MX(LX, oX));
        const [PX, GX, NX] = RX.offset;
        cX.emitter = new hX.tG(PX * oX, (GX - 1) * oX, NX * oX), cX.start(), this.aura = cX;
        const eX = dX.mirror;
        eX.isReady() || eX.loadingError || await new Promise((RX => {
          eX.onLoadObservable.addOnce((() => {
            RX()
          })), eX.getInternalTexture().onErrorObservable.addOnce((CX => {
            let {
              message: fX
            } = CX;
            console.error(`Preview aura ${XX}'s texture failed to load: ${fX}`), RX()
          }))
        }))
      }
      writePose(XX) {
        var RX;
        if (!this.shownPet) return;
        const CX = (0, SX.g)(this.petName),
          {
            scale: fX
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, CX);
        const [aX, nX, AX] = CX.followOffset, {
          node: oX
        } = this.shownPet;
        oX.position.set(aX * fX, (nX + (0, zX.e)(CX, XX) - 1) * fX, AX * fX), oX.rotation.y = CX.yawOffset, oX.qd.v_(CX.scale * fX), null !== (RX = CX.clips) && void 0 !== RX && RX.fly && this.shownPet.play(CX.clips.fly, XX)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(XX, RX) {
        var CX, fX, aX;
        const {
          node: nX
        } = XX;
        nX.position.v_(0), nX.rotation.y = RX.yawOffset, nX.qd.v_(1);
        const AX = null !== (CX = null === (fX = RX.clips) || void 0 === fX ? void 0 : fX.perch) && void 0 !== CX ? CX : null === (aX = RX.clips) || void 0 === aX ? void 0 : aX.fly;
        AX && XX.play(AX, 0);
        const {
          min: oX,
          max: iX
        } = nX.getHierarchyBoundingVectors(!0), LX = 2 * this.scale / (iX.y - oX.y);
        nX.qd.v_(LX), nX.position.set(-(oX.x + iX.x) / 2 * LX, -(oX.y + iX.y) / 2 * LX, -(oX.z + iX.z) / 2 * LX)
      }
      petNode(XX) {
        let RX = this.petNodes.get(XX);
        return RX || (RX = (0, QX.e)(this.fe, XX, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((RX => {
          const CX = new TX.b(`pet|${XX}`, this.fe);
          CX.OW(!1);
          for (const XX of RX.rootNodes) XX.parent = CX, (0, QX.l)(XX, !0);
          return new VX(CX)
        }), (RX => {
          throw this.petNodes.delete(XX), console.error(`Failed to load preview pet ${XX}:`, RX), RX
        })), this.petNodes.set(XX, RX)), RX
      }
      particleTexture(XX) {
        let RX = this.particleTextures.get(XX);
        return RX || (RX = (0, uX.m)(this.fe, (0, JX.f)(XX)), this.particleTextures.set(XX, RX)), RX
      }
    }
    var FX = CX(42381),
      xX = CX(42393),
      yX = CX(42405);

    function kX(XX) {
      const RX = [],
        CX = [],
        fX = [],
        aX = [],
        nX = void 0 !== XX.width ? XX.width : void 0 !== XX.size ? XX.size : 1,
        AX = void 0 !== XX.height ? XX.height : void 0 !== XX.size ? XX.size : 1,
        oX = 0 === XX.sideOrientation ? 0 : XX.sideOrientation || xX.b.DEFAULTSIDE,
        iX = nX / 2,
        LX = AX / 2;
      CX.push(-iX, -LX, 0), fX.push(0, 0, -1), aX.push(0, yX.b ? 1 : 0), CX.push(iX, -LX, 0), fX.push(0, 0, -1), aX.push(1, yX.b ? 1 : 0), CX.push(iX, LX, 0), fX.push(0, 0, -1), aX.push(1, yX.b ? 0 : 1), CX.push(-iX, LX, 0), fX.push(0, 0, -1), aX.push(0, yX.b ? 0 : 1), RX.push(0), RX.push(1), RX.push(2), RX.push(0), RX.push(2), RX.push(3), xX.b._ComputeSides(oX, CX, RX, fX, aX, XX.frontUVs, XX.backUVs);
      const cX = new xX.b;
      return cX.indices = RX, cX.positions = CX, cX.normals = fX, cX.uvs = aX, cX
    }

    function mX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fX = new FX.e(XX, CX);
      RX.sideOrientation = FX.e._GetDefaultSideOrientation(RX.sideOrientation), fX._originalBuilderSideOrientation = RX.sideOrientation;
      return kX(RX).applyToMesh(fX, RX.updatable), RX.sourcePlane && (fX.translate(RX.sourcePlane.normal, -RX.sourcePlane.d), fX.setDirection(RX.sourcePlane.normal.scale(-1))), fX
    }
    let vX = !1;
    vX || (vX = !0, xX.b.CreatePlane = kX, FX.e.CreatePlane = (XX, RX, CX, fX, aX) => mX(XX, {
      size: RX,
      width: RX,
      height: RX,
      sideOrientation: aX,
      updatable: fX
    }, CX));
    var KX = CX(43194),
      qX = CX(43186),
      lX = CX(37634),
      YX = CX(37655),
      DX = CX(37726),
      IX = CX(40459),
      wX = CX(40479),
      HX = CX(40465);
    class sX {
      constructor(XX, RX) {
        this.scale = RX, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new KX.d("previewNametag", this.canvas, XX, !1, eX.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const CX = new NX.StandardMaterial("previewNametag", XX);
        CX.diffuseTexture = this.texture, CX.useAlphaFromDiffuseTexture = !0, CX.emissiveColor = GX.Color3.White(), CX.disableLighting = !0, this.plane = mX("previewNametag", {
          size: 1
        }, XX), this.plane.material = CX, this.plane.billboardMode = qX.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = HX.d, this.plane.ne = !1, this.plane.OW(!1)
      }
      set(XX) {
        var RX;
        if (XX !== this.shown) {
          if (this.shown = XX, null === (RX = this.stopRedrawing) || void 0 === RX || RX.call(this), this.stopRedrawing = null, null === XX || void 0 === XX || !XX.name) return this.heightPx = 0, void this.plane.OW(!1);
          DX.m.untilLoadedFor(XX.name).then((() => {
            this.shown === XX && (this.draw(XX), this.stopRedrawing = (0, DX.i)((() => {
              this.draw(XX)
            })))
          }))
        }
      }
      update(XX) {
        if (0 === this.heightPx) return;
        const RX = -this.scale,
          CX = wX.d * this.scale + RX,
          fX = XX.position,
          aX = Math.hypot(fX.x, fX.y - CX, fX.z) / this.scale,
          nX = 2 * aX * Math.tan(XX.fov / 2) * XX.gG().getAspectRatio(XX),
          AX = Math.min((0, wX.g)(aX), .9 * nX / (IX.f.TEXT_PLANE_RATIO * this.widthPx)),
          oX = AX * IX.f.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, RX + (wX.d + .5 * oX - .05) * this.scale, 0);
        const iX = AX * IX.f.TEXT_PLANE_RATIO * this.scale;
        this.plane.qd.set(iX * this.widthPx, iX * this.heightPx, 1)
      }
      draw(XX) {
        const RX = (0, lX.b)(this.canvas),
          CX = (0, YX.c)({
            name: XX.name,
            ranks: XX.ranks,
            colour: XX.nameColour,
            mesh: !0
          }, RX, DX.u);
        if (null === CX) return this.heightPx = 0, void this.plane.OW(!1);
        this.texture.scaleTo(Math.ceil(2 * CX.width), Math.ceil(2 * CX.height)), RX.scale(2, 2), CX.draw(RX), this.texture.update(), this.widthPx = CX.width, this.heightPx = CX.height, this.plane.OW(!0)
      }
    }
    var OX = CX(38629),
      gX = (CX(43131), CX(42455), CX(43137), CX(35543)),
      EX = CX(37626),
      tX = CX(43209);
    let rX, XR, RR, CR, fR, aR, nR, AR, oR, iR, LR, cR;
    const dR = document.createElement("canvas");
    async function hR() {
      await new Promise((XX => {
        setTimeout((() => {
          XX()
        }), 100)
      }))
    }
    dR.classList.add("CharCustomisationPreviewCanvas");
    const PR = {};

    function GR(XX, RX) {
      if (!CR) return;
      const AX = (0, aX.f)();
      if (AX.tV(!1), fX.c.Player.meshApi.updatePlayerCosmetic(AX.kF, nR, XX, RX, !0), "cape" === XX)
        if (RX === nX.e) fR.OW(!1);
        else {
          fR.OW(!0);
          fR.material.diffuseTexture = new eX.d(CX(40413)(`./cape_${RX}.png`), fR.Bx(), {
            invertY: !1,
            samplingMode: eX.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === XX ? PR.pet = iR.setPet(RX) : "aura" === XX ? PR.aura = iR.setAura(RX) : PR[XX] = oR.update(XX, RX)
    }

    function NR(XX, RX) {
      const [CX, fX] = (0, EX.c)(XX, RX, window.devicePixelRatio);
      rX.setSize(Math.max(CX, Math.floor(XX)), Math.max(fX, Math.floor(RX)))
    }
    let eR = 0;
    class bR {
      constructor(XX, RX) {
        var CX;
        this.framing = RX, this.ready = cR, this.dev = {
          canvas: () => dR,
          captureFrame: XX => (0, tX.e)((() => this.closed ? null : dR), (XX => {
            const RX = RR.onAfterRenderObservable.addOnce(XX);
            return () => {
              RR.onAfterRenderObservable.remove(RX)
            }
          }), XX),
          isolateHead(XX) {
            const RX = aR.getNodeNames(nR);
            for (let CX = 0; CX < RX.length; CX++) "HeadMesh" !== RX[CX] && "__root__" !== RX[CX] && "TorsoNode" !== RX[CX] && aR.setNodeEnabled(nR, CX, !1);
            if (XX) {
              const XX = aR.getNamedNode(nR, "HeadMesh");
              aR.setNodeDisableColorWrite(nR, XX, !0, (XX => {
                const RX = new NX.StandardMaterial(`${XX.name}_depthOnly`, XX.Bx());
                return RX.disableColorWrite = !0, RX
              }))
            }
            aR.setPosition(nR, 0, -12, 0), LR.set(null), GR("pet", "pet_none"), GR("aura", "aura_none")
          },
          isolatePet() {
            const XX = aR.getNodeNames(nR).length;
            for (let RX = 0; RX < XX; RX++) aR.setNodeEnabled(nR, RX, !1);
            fR.OW(!1), GR("aura", "aura_none"), LR.set(null), iR.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (CX = LR) || void 0 === CX || CX.set(null);
        const fX = XX.getBoundingClientRect();
        NR(fX.width, fX.height), eR++, rX.stopRenderLoop(), rX.runRenderLoop((() => {
          var XX, RX, CX, fX;
          null === (XX = AR) || void 0 === XX || XX.render(rX.getDeltaTime());
          const aX = performance.now() / 1e3;
          null === (RX = oR) || void 0 === RX || RX.writePoses(aX), null === (CX = iR) || void 0 === CX || CX.writePose(aX), null === (fX = LR) || void 0 === fX || fX.update(XR), RR.render()
        }))
      }
      isReady() {
        return !!CR
      }
      setCosmetic(XX, RX) {
        GR(XX, RX)
      }
      setNametag(XX) {
        var RX;
        null === (RX = LR) || void 0 === RX || RX.set(XX)
      }
      playEmote(XX) {
        if (!AR) return;
        if (!XX) return void AR.stopAnimation(iX.h.Emote);
        const RX = (0, AX.f)((0, oX.h)(XX).animation);
        AR.startAnimation(RX, iX.h.Emote, 0, oX.c)
      }
      async untilDrawn(XX) {
        if (await hR(), "cape" === XX && fR) {
          const XX = fR.material,
            RX = null === XX || void 0 === XX ? void 0 : XX.diffuseTexture;
          RX && !RX.isReady() && (await new Promise((XX => {
            RX.onLoadObservable.addOnce((() => {
              XX()
            }))
          })), await hR())
        }
        PR[XX] && (await PR[XX], await hR()), await RR.whenReadyAsync(), await new Promise((XX => {
          RR.onAfterRenderObservable.addOnce((() => {
            XX()
          }))
        }))
      }
      setOrbit(XX) {
        QR(XX)
      }
      resetCamera() {
        XR.inertialAlphaOffset = 0, XR.inertialBetaOffset = 0, XR.inertialRadiusOffset = 0, QR(gX.b[this.framing])
      }
      resize(XX, RX) {
        NR(XX, RX)
      }
      close() {
        var XX;
        this.closed || (this.closed = !0, eR--, 0 === eR && (rX.stopRenderLoop(), null === (XX = LR) || void 0 === XX || XX.set(null)))
      }
    }

    function QR(XX) {
      let {
        yaw: RX,
        pitch: CX,
        radius: fX,
        target: aX
      } = XX;
      XR.alpha = RX, XR.beta = CX, fX && (XR.radius = fX), aX && XR.target.set(aX[0], aX[1], aX[2])
    }

    function TR(XX, RX) {
      return XX.appendChild(dR), rX || function() {
        rX = new LX.c(dR, !0, {
          preserveDrawingBuffer: !0
        });
        const XX = (0, aX.f)();
        rX.bfX = XX.Yd.engine.bfX, RR = new cX.c(rX), RR.clearColor = new GX.d(0, 0, 0, 0), RR.ambientColor = new GX.Color3(1, 1, 1), XR = new dX.c("ib", 0, 0, 1, hX.tG.Zero(), RR), XR.attachControl(dR, !0), XR.panningSensibility = 0, cR = (0, fX.u)("Player", RR, !0).then((RX => {
          CR = RX.meshApi, fR = RX.capeMesh, aR = XX.Yd.Hx;
          const CX = 8.33;
          nR = (0, fX.m)("Player", CX, !0, !0), aR.setPosition(nR, 0, -8.33, 0);
          const aX = aR.getNamedNode(nR, "BodyMesh");
          aR.attachTransformNode(fR, nR, aX), aR.set(nR, "aOpacity", 1), aR.Vk(nR, "aOpacity", 1), oR = new QX.b(RR, aR, nR), iR = new UX(RR, CX), LR = new sX(RR, CX), AR = new bX.AnimatorState, AR.Hh = XX, AR.thinInstMgr = aR, AR.Ay = nR, AR.DCX = aR.CfX(nR, 0), AR.modelLifeformType = "Player", AR.nodeNameAliases = (0, OX.e)("Player").nodeNameAliases;
          const nX = fR.Zk().boundingBox;
          fR.position.y = ((24 - nX.maximum.y + nX.minimum.y) / 2 - 1 / 32) / CX, fR.position.z = -1 / CX, fR.rotationQuaternion = null;
          const AX = Math.PI / 18,
            oX = nX.maximum.y / CX;
          fR.rotation.x = AX;
          const iX = Math.cos(AX),
            LX = Math.sin(AX);
          fR.position.y += oX * (1 - iX) + 0 * LX, fR.position.z -= oX * LX + 0 * (1 - iX);
          const cX = new NX.StandardMaterial("capeMaterial", fR.Bx());
          fR.material = cX;
          const dX = new GX.Color3(1, 1, 1);
          cX.diffuseColor = new GX.Color3, cX.specularColor = new GX.Color3, cX.emissiveColor = new GX.Color3, cX.ambientColor = new GX.Color3, dX.scaleToRef(.43, cX.diffuseColor), dX.scaleToRef(1.75, cX.ambientColor), cX.freeze();
          const eX = new PX.e("light", new hX.tG(-.1, 1, -.3), RR);
          eX.diffuse = new GX.Color3(1, 1, 1), eX.specular = new GX.Color3(1, 1, 1), eX.groundColor = new GX.Color3(.5, .5, .5)
        }))
      }(), new bR(XX, RX)
    }
  },
  37735: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX
    });
    var fX = CX(4515);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= CX.e(242).then((() => CX(37612))).then((XX => {
        let {
          ITEM_SPRITES: RX,
          ITEM_SPRITES_WITHOUT_FILE: CX,
          ITEM_FILES_WITHOUT_SPRITE: nX
        } = XX;
        aX = function(XX, RX, CX) {
          const aX = new Set,
            nX = (0, fX.C)(RX);
          let AX = 0;
          for (const [fX, oX] of XX.entries()) fX === nX[AX] ? AX++ : aX.add(oX);
          if ("" !== CX)
            for (const oX of CX.split(fX.x)) aX.add(oX);
          return aX
        }(RX.split(fX.x), CX, nX)
      }), (XX => {
        throw nX = null, XX
      })), nX
    }

    function oX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = aX) || void 0 === CX ? void 0 : CX.has(XX)) && void 0 !== RX && RX
    }
  },
  35438: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(1406);

    function aX() {
      var XX, RX;
      return null !== (XX = null === (RX = screen.orientation) || void 0 === RX ? void 0 : RX.type) && void 0 !== XX ? XX : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const nX = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aX() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aX(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, fX.KN)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const XX of this.resizers) XX()
          }
        }), 1e3)
      }
      heldSizer(XX) {
        let RX = !1;
        return () => {
          if (RX && this.isHeld()) return null;
          const CX = XX();
          return RX ||= null !== CX, CX
        }
      }
      onRelease(XX) {
        return this.resizers.add(XX), () => {
          this.resizers.delete(XX)
        }
      }
    }
  },
  37634: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(XX, RX).getContext("2d", CX);
      const fX = document.createElement("canvas");
      return fX.width = XX, fX.height = RX, fX.getContext("2d", CX)
    }

    function aX(XX, RX) {
      return XX.getContext("2d", RX)
    }
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    })
  },
  43209: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      return new Promise((fX => {
        const aX = setTimeout((() => {
            nX(), fX(null)
          }), CX),
          nX = RX((() => {
            clearTimeout(aX);
            const RX = XX();
            fX(null === RX ? null : function(XX) {
              if (0 === XX.width || 0 === XX.height) return null;
              const RX = document.createElement("canvas");
              RX.width = XX.width, RX.height = XX.height;
              const CX = RX.getContext("2d");
              return CX ? (CX.drawImage(XX, 0, 0), RX) : null
            }(RX))
          }))
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  37626: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    const fX = 4e5,
      aX = 2;

    function nX(XX, RX, CX) {
      let [nX, AX] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [XX, RX], oX = Math.min(Number.isFinite(CX) && CX > 0 ? CX : 1, aX);
      const iX = Math.max(0, nX, XX) * Math.max(0, AX, RX) * oX * oX;
      return iX > fX && (oX *= Math.sqrt(fX / iX)), [Math.max(1, Math.floor(Math.max(0, XX) * oX)), Math.max(1, Math.floor(Math.max(0, RX) * oX))]
    }
  },
  37663: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => SX,
      e: () => pX,
      g: () => BX,
      h: () => VX
    });
    var fX = CX(37668),
      aX = CX(7899),
      nX = CX(7970),
      AX = CX(37673),
      oX = CX(37680),
      iX = CX(37689),
      LX = CX(8306),
      cX = CX(8439),
      dX = CX(37694),
      hX = CX(8649),
      PX = CX(7770),
      GX = CX(8924),
      NX = CX(37698),
      eX = CX(37705),
      bX = CX(8942),
      QX = CX(37711),
      TX = CX(37714),
      uX = CX(395);
    const jX = {
        redTeam: nX.e,
        blueTeam: eX.h,
        greenTeam: TX.g,
        yellowTeam: bX.c,
        cyanTeam: iX.d,
        whiteTeam: PX.faPlus,
        pinkTeam: cX.d,
        grayTeam: dX.e,
        blackTeam: NX.e,
        orangeTeam: QX.e,
        lilacTeam: AX.e,
        purpleTeam: hX.h,
        magentaTeam: oX.c,
        brownTeam: fX.g,
        limeTeam: aX.faBolt,
        lightGrayTeam: LX.e,
        lightBlueTeam: GX.g
      },
      SX = Object.fromEntries(Object.values(jX).map((XX => [zX(XX), XX])));

    function zX(XX) {
      return `team-${XX.iconName}`
    }
    const WX = new Map;
    for (const [MX, UX] of Object.entries(jX)) {
      const XX = zX(UX),
        RX = uX.T[MX];
      RX && WX.set(RX.toLowerCase(), {
        icon: XX,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ZX = !1;
    const JX = new Set;

    function pX(XX) {
      if (XX !== ZX) {
        ZX = XX;
        for (const XX of JX) XX()
      }
    }

    function BX(XX) {
      var RX;
      return "string" === typeof XX && ZX && null !== (RX = WX.get(XX.toLowerCase())) && void 0 !== RX ? RX : null
    }

    function VX(XX) {
      return JX.add(XX), () => {
        JX.delete(XX)
      }
    }
  },
  37730: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => iX,
      h: () => oX,
      l: () => LX
    });
    var fX = CX(2150);
    let aX = null,
      nX = 0;
    const AX = new Set;

    function oX() {
      return aX
    }

    function iX() {
      return nX
    }

    function LX(XX) {
      aX = XX, nX++, (0, fX.e)();
      for (const RX of AX) RX()
    }

    function cX(XX) {
      AX.add(XX)
    }
  },
  37732: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => oX
    });
    var fX = CX(37735);
    let aX = null,
      nX = null;

    function AX() {
      return aX ??= CX.e(74).then((() => CX(43215))).catch((XX => {
        throw aX = null, XX
      })), aX
    }

    function oX() {
      return nX ??= Promise.all([AX(), (0, fX.h)()]).then((XX => {
        let [RX] = XX;
        return RX
      }), (XX => {
        throw nX = null, XX
      })), nX
    }
  },
  37655: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => SX
    });
    var fX = CX(5161),
      aX = CX(1348),
      nX = CX(663),
      AX = CX(2262),
      oX = CX(37663),
      iX = CX(37649);
    const LX = 10,
      cX = 3,
      dX = 3,
      hX = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      PX = 64,
      GX = 69,
      NX = {
        icon: AX.c,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function eX(XX) {
      return "object" !== typeof XX || null === XX || Array.isArray(XX) ? void 0 : XX
    }
    const bX = new Set(fX.e);

    function QX(XX, RX) {
      return "string" === typeof XX ? (0, iX.r)(XX, RX) : RX
    }

    function TX(XX) {
      return QX(XX.width, cX)
    }

    function uX(XX, RX) {
      var CX;
      const fX = null !== (CX = XX.applyTo) && void 0 !== CX ? CX : "both";
      return "both" === fX || fX === RX
    }

    function jX(XX) {
      const RX = TX(XX);
      return "glow" === XX.style ? RX * dX : Math.ceil(RX / 2) + 1
    }

    function SX(XX, RX, CX) {
      var fX, AX;
      const cX = null !== (fX = eX(XX.info)) && void 0 !== fX ? fX : {},
        SX = "string" === typeof XX.name ? XX.name : "",
        zX = cX.subtitle;
      if (Array.isArray(cX.content) && 0 === cX.content.length && !(Array.isArray(zX) && zX.length > 0)) return null;
      const WX = "number" === typeof XX.hideNameSeed ? XX.hideNameSeed : null,
        ZX = "" === SX || !0 === XX.mesh ? SX : (0, aX.d)(SX, !CX.canSeeRealPlayerNames, WX);
      if (!ZX && !cX.content) return null;
      const JX = "string" === typeof XX.colour ? XX.colour : "default",
        pX = Object.hasOwn(nX.x, JX) ? nX.x[JX] : void 0,
        BX = cX.content ? (0, iX.j)(cX.content, iX.e.DEFAULT_FONT_SIZE, CX, pX) : [{
          kind: "text",
          text: ZX,
          size: iX.e.DEFAULT_FONT_SIZE,
          colour: pX
        }],
        VX = [],
        MX = "boolean" === typeof XX.player ? XX.player : Array.isArray(XX.ranks),
        UX = MX ? (0, oX.g)(cX.backgroundColor) : null;
      UX && VX.push({
        kind: "rank",
        rank: UX
      });
      for (const aX of Array.isArray(XX.ranks) ? XX.ranks : []) {
        const XX = (0, iX.t)(aX);
        null !== XX && void 0 !== XX && XX.nameTag && XX.visible && VX.push({
          kind: "rank",
          rank: XX
        })
      }
      VX.push(...BX), MX && "" !== SX && CX.isFriend(SX) && VX.push({
        kind: "rank",
        rank: NX
      }), "number" === typeof XX.FA && VX.push({
        kind: "text",
        text: ` ${XX.FA}m`,
        size: iX.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const FX = zX ? (0, iX.j)(zX, iX.e.DEFAULT_SUBTITLE_FONT_SIZE, CX) : null,
        xX = "string" === typeof cX.backgroundColor ? cX.backgroundColor : "#22283b",
        yX = "string" === typeof cX.subtitleBackgroundColor ? cX.subtitleBackgroundColor : "#1a1e2d",
        kX = eX(cX.healthbar),
        mX = eX(cX.border),
        vX = Array.isArray(XX.effects) ? XX.effects.filter((XX => "string" === typeof XX && bX.has(XX))) : [],
        KX = "number" === typeof XX.health ? Math.max(0, Math.min(1, XX.health)) : null,
        qX = (0, iX.h)(VX, RX, CX),
        lX = (0, iX.h)(null !== FX && void 0 !== FX ? FX : [], RX, CX),
        YX = {
          width: iX.e.EFFECT_ICON_SIZE * vX.length,
          height: vX.length > 0 ? iX.e.EFFECT_ICON_SIZE : 0
        },
        DX = mX && uX(mX, "nametag") ? jX(mX) : 0,
        IX = QX(null === kX || void 0 === kX ? void 0 : kX.height, LX),
        wX = mX && uX(mX, "healthbar") ? jX(mX) : 0,
        HX = "never" === (null !== (AX = null === kX || void 0 === kX ? void 0 : kX.display) && void 0 !== AX ? AX : "onDamage") ? 0 : IX + wX,
        sX = Math.max(YX.height, DX),
        OX = Math.max(iX.e.VERTICAL_PADDING, HX, DX);
      let gX = Math.max(qX.width, lX.width, YX.width);
      if (mX) {
        const XX = jX(mX) + iX.e.HORIZONTAL_PADDING / 2;
        gX = Math.max(gX, Math.max(qX.width, lX.width) + iX.e.HORIZONTAL_PADDING + 2 * XX)
      }
      const EX = qX.height + lX.height + sX + OX,
        tX = qX.width + iX.e.HORIZONTAL_PADDING,
        rX = lX.width + iX.e.HORIZONTAL_PADDING,
        XR = Math.max(tX, rX),
        RR = (gX - XR) / 2,
        CR = Math.max(YX.height, DX);
      return {
        width: gX,
        height: EX,
        draw: XX => {
          const RX = [];
          if (XX.fillStyle = xX, XX.fillRect(RR, CR, XR, qX.height), (0, iX.q)(VX, (gX - tX) / 2 + iX.e.HORIZONTAL_PADDING / 2, CR, qX.height, XX, CX, RX), FX) {
            const fX = CR + qX.height;
            XX.fillStyle = yX, XX.fillRect(RR, fX, XR, lX.height), (0, iX.q)(FX, (gX - rX) / 2 + iX.e.HORIZONTAL_PADDING / 2, fX, lX.height, XX, CX, RX)
          }
          let fX = null;
          if (null !== KX) {
            const RX = EX - IX - wX;
            null !== kX && void 0 !== kX && kX.backgroundColour && (XX.fillStyle = kX.backgroundColour, XX.fillRect(RR, RX, XR, IX)), XX.fillStyle = function(XX, RX) {
              const CX = null === XX || void 0 === XX ? void 0 : XX.foregroundColour;
              if ("string" === typeof CX) return CX;
              const fX = [...Array.isArray(CX) && CX.length > 0 ? CX : hX].sort(((XX, RX) => XX.healthFraction - RX.healthFraction)),
                aX = fX.find((XX => RX <= XX.healthFraction));
              return (null !== aX && void 0 !== aX ? aX : fX[fX.length - 1]).colour
            }(kX, KX), XX.fillRect(RR, RX, Math.round(XR * KX), IX), fX = {
              x: RR,
              y: RX,
              width: XR,
              height: IX
            }
          }
          if (mX) {
            const RX = [];
            uX(mX, "nametag") && RX.push({
              x: RR,
              y: CR,
              width: XR,
              height: qX.height + (FX ? lX.height : 0)
            }), fX && uX(mX, "healthbar") && RX.push(fX), RX.length > 0 && function(XX, RX, CX) {
              const fX = TX(RX),
                aX = fX / 2,
                nX = XX => XX.width > 0 && XX.height > 0,
                AX = CX.map((XX => ({
                  x: XX.x + aX,
                  y: XX.y + aX,
                  width: XX.width - fX,
                  height: XX.height - fX
                }))).filter(nX);
              if (0 === AX.length) return;
              const oX = RX => {
                const CX = RX.filter(nX);
                if (0 !== CX.length) {
                  XX.beginPath();
                  for (const RX of CX) XX.rect(RX.x, RX.y, RX.width, RX.height);
                  XX.stroke()
                }
              };
              if (XX.save(), XX.strokeStyle = RX.colour, XX.lineWidth = fX, XX.lineJoin = "round", "glow" === RX.style) XX.shadowColor = RX.colour, XX.shadowBlur = fX * dX, oX(AX), oX(AX);
              else if ("double" === RX.style) {
                oX(AX);
                const XX = fX + 2;
                oX(AX.map((RX => ({
                  x: RX.x + XX,
                  y: RX.y + XX,
                  width: RX.width - 2 * XX,
                  height: RX.height - 2 * XX
                }))))
              } else oX(AX);
              XX.restore()
            }(XX, mX, RX)
          }(0, iX.l)(RX, XX);
          for (let aX = 0; aX < vX.length; aX++) {
            const RX = CX.effectImage(vX[aX]);
            RX && (XX.imageSmoothingEnabled = !1, XX.drawImage(RX, 5 + GX * aX, 5, PX, PX))
          }
        }
      }
    }
  },
  37649: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      h: () => QX,
      j: () => PX,
      l: () => jX,
      n: () => uX,
      q: () => TX,
      r: () => LX,
      t: () => dX
    });
    var fX = CX(663),
      aX = CX(381);
    const nX = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      AX = 41;

    function oX(XX) {
      return `bolder ${XX}px 'Jetbrains Mono'`
    }

    function iX(XX) {
      return "object" === typeof XX && null !== XX
    }

    function LX(XX, RX) {
      const CX = "number" === typeof XX ? XX : "string" === typeof XX ? Number(XX.replace("px", "")) : NaN;
      return Number.isFinite(CX) && CX > 0 ? CX : RX
    }

    function cX(XX) {
      return iX(XX) ? XX : void 0
    }

    function dX(XX) {
      const RX = "number" === typeof XX ? fX.A[XX] : XX;
      return "string" === typeof RX && Object.hasOwn(fX.l, RX) ? fX.l[RX] : void 0
    }

    function hX(XX, RX) {
      return "string" === typeof XX ? XX : iX(XX) ? "string" === typeof XX.translationKey ? RX.translate(XX.translationKey, XX.params).map((XX => "string" === typeof XX ? XX : XX.icon)).join("") : "string" === typeof XX.entityName ? RX.shownPlayerName(XX.entityName) : "" : void 0 === XX || null === XX ? "" : String(XX)
    }

    function PX(XX, RX, CX, fX) {
      if (!Array.isArray(XX)) return [];
      const AX = [];
      for (const GX of XX) {
        var oX, dX;
        if (iX(GX) && "chatTag" in GX) {
          AX.push({
            kind: "rank",
            rank: GX
          });
          continue
        }
        if (iX(GX) && "icon" in GX && !("mainRGB" in GX)) {
          var PX;
          AX.push({
            kind: "icon",
            icon: String(GX.icon),
            size: LX(null === (PX = cX(GX.style)) || void 0 === PX ? void 0 : PX.fontSize, nX.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (iX(GX) && (0, aX.Fb)(GX)) {
          AX.push({
            kind: "text",
            text: "",
            size: RX,
            colour: fX
          });
          continue
        }
        let XX, NX;
        iX(GX) && (0, aX.Bb)(GX) ? (XX = CX.keyBindingText(String(GX.action)), NX = cX(GX.style)) : iX(GX) && "str" in GX ? (XX = GX.str, NX = cX(GX.style)) : XX = GX;
        const eX = LX(null === (oX = NX) || void 0 === oX ? void 0 : oX.fontSize, RX),
          bX = null !== (dX = (0, aX.hc)(NX)) && void 0 !== dX ? dX : fX;
        if (iX(XX) && "string" === typeof XX.translationKey) {
          const RX = CX.translate(XX.translationKey, XX.params);
          if (RX.some((XX => "string" !== typeof XX))) {
            for (const XX of RX) AX.push("string" === typeof XX ? {
              kind: "text",
              text: XX,
              size: eX,
              colour: bX
            } : {
              kind: "icon",
              icon: XX.icon,
              size: eX
            });
            continue
          }
        }
        AX.push({
          kind: "text",
          text: hX(XX, CX),
          size: eX,
          colour: bX
        })
      }
      return AX
    }

    function GX(XX) {
      return void 0 !== XX && "rank" !== XX.kind
    }

    function NX(XX, RX) {
      const CX = GX(XX),
        fX = GX(RX);
      return void 0 === XX && !fX || !CX && void 0 === RX ? 0 : CX !== fX ? .5 * nX.HORIZONTAL_PADDING : 0
    }

    function eX(XX) {
      return "rank" === XX.kind ? nX.DEFAULT_FONT_SIZE : XX.size
    }

    function bX(XX, RX, CX) {
      return "icon" === XX.kind ? XX.size : "rank" === XX.kind ? function(XX, RX) {
        const CX = RX.rankIcon(XX.rank.icon);
        return CX ? AX * (CX.width / CX.height) : AX
      }(XX, CX) + nX.HORIZONTAL_PADDING : (CX.glyphsShown(XX.text), RX.font = oX(XX.size), RX.measureText(XX.text).width)
    }

    function QX(XX, RX, CX) {
      if (0 === XX.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let fX = 0;
      for (const nX of XX) fX = Math.max(fX, eX(nX));
      const aX = [];
      let AX = NX(void 0, XX[0]);
      for (let nX = 0; nX < XX.length; nX++) {
        const fX = AX;
        AX += bX(XX[nX], RX, CX), AX += NX(XX[nX], XX[nX + 1]), aX.push({
          x: fX,
          width: AX - fX
        })
      }
      return {
        width: AX,
        height: fX + nX.VERTICAL_PADDING,
        sizes: aX
      }
    }

    function TX(XX, RX, CX, fX, aX, nX, AX) {
      RX += NX(void 0, XX[0]);
      for (let oX = 0; oX < XX.length; oX++) {
        const iX = uX(XX[oX], RX, CX, fX, aX, nX, AX);
        RX += 0 === iX ? 0 : iX + NX(XX[oX], XX[oX + 1])
      }
    }

    function uX(XX, RX, CX, fX, aX, iX, LX, cX) {
      var dX;
      if ("icon" === XX.kind) {
        const fX = iX.iconImage(XX.icon);
        return fX && LX.push({
          image: fX,
          x: RX,
          y: CX + nX.VERTICAL_PADDING / 2,
          size: XX.size
        }), XX.size
      }
      if ("rank" === XX.kind) {
        const oX = null !== cX && void 0 !== cX ? cX : bX(XX, aX, iX);
        return function(XX, RX, CX, fX, aX, oX, iX) {
          var LX, cX;
          const {
            rank: dX
          } = XX;
          oX.fillStyle = dX.mainRGB, oX.fillRect(RX, CX, fX, aX);
          const hX = iX.rankIcon(dX.icon);
          if (!hX) return;
          const PX = AX / hX.height,
            GX = RX + (fX - hX.width * PX) / 2,
            NX = CX + (aX - AX) / 2,
            eX = new Path2D(hX.path),
            bX = nX.TEXT_SHADOW_WIDTH,
            QX = (null === (LX = dX.nameTag) || void 0 === LX ? void 0 : LX.iconShadowRGB) || "black";
          for (const nX of [-1, 1])
            for (const XX of [-1, 1]) SX(oX, eX, GX + bX * nX, NX + bX * XX, PX, QX);
          SX(oX, eX, GX, NX, PX, (null === (cX = dX.nameTag) || void 0 === cX ? void 0 : cX.iconRGB) || "white")
        }(XX, RX, CX, oX, fX, aX, iX), oX
      }
      if (0 === XX.text.length) return 0;
      const hX = oX(XX.size);
      aX.font = hX;
      const PX = null !== cX && void 0 !== cX ? cX : aX.measureText(XX.text).width;
      return function(XX, RX, CX, fX, aX, AX) {
        const oX = nX.TEXT_SHADOW_WIDTH;
        AX.font = fX, AX.fillStyle = "black";
        for (const nX of [-1, 1])
          for (const fX of [-1, 1]) AX.fillText(XX, RX + oX * nX, CX + oX * fX);
        AX.fillStyle = aX, AX.fillText(XX, RX, CX)
      }(XX.text, RX, CX + fX - nX.VERTICAL_PADDING + 5, hX, null !== (dX = XX.colour) && void 0 !== dX ? dX : "white", aX), PX
    }

    function jX(XX, RX) {
      for (const {
          image: CX,
          x: fX,
          y: aX,
          size: nX
        }
        of XX) RX.imageSmoothingEnabled = !1, RX.drawImage(CX, fX, aX, nX, nX)
    }

    function SX(XX, RX, CX, fX, aX, nX) {
      XX.save(), XX.translate(CX, fX), XX.scale(aX, aX), XX.fillStyle = nX, XX.fill(RX), XX.restore()
    }
  },
  37726: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => OX,
      f: () => RR,
      i: () => DX,
      m: () => wX,
      o: () => HX,
      r: () => sX,
      u: () => aR,
      x: () => IX,
      y: () => lX
    });
    var fX = CX(5161),
      aX = CX(5188),
      nX = CX(35503),
      AX = CX(4511),
      oX = CX(4504),
      iX = CX(1496),
      LX = CX(37634),
      cX = CX(104),
      dX = CX(1344),
      hX = CX(37663),
      PX = CX(37730),
      GX = CX(37732),
      NX = CX(9338),
      eX = CX(8752),
      bX = CX(8931),
      QX = CX(9050),
      TX = CX(9204),
      uX = CX(9216);
    const jX = {
      youtube: NX.g,
      "person-military-pointing": eX.d,
      sparkle: bX.e,
      user: QX.h,
      wrench: TX.d,
      zap: uX.c,
      ...hX.b
    };

    function SX(XX) {
      const [RX, CX, , , fX] = XX.icon;
      return {
        width: RX,
        height: CX,
        path: "string" === typeof fX ? fX : fX.join(" ")
      }
    }
    const zX = new Map(Object.entries(jX).map((XX => {
      let [RX, CX] = XX;
      return [RX, SX(CX)]
    })));
    let WX = !1;
    const ZX = new Set;
    var JX = CX(37743);
    const pX = "Jetbrains Mono",
      BX = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      VX = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function MX(XX) {
      return XX.split(",").map((XX => {
        const [RX, CX = RX] = XX.slice(2).split("-");
        return [parseInt(RX, 16), parseInt(CX, 16)]
      }))
    }
    const UX = {
        latin: MX(BX),
        rest: MX(VX)
      },
      FX = new RegExp(`[${UX.rest.map((XX=>{let[RX,CX]=XX;return`\\u{${RX.toString(16)}}-\\u{${CX.toString(16)}}`})).join("")}]`, "u");

    function xX(XX) {
      return RX => {
        console.warn(`[bloxd-wasm-client] the text font's ${XX} file did not load`, RX)
      }
    }
    const yX = 397,
      kX = 1,
      mX = {
        translate: XX => [XX],
        keyBindingText: XX => XX,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let vX = null,
      KX = 0,
      qX = "none";

    function lX() {
      return KX
    }
    const YX = new Set;

    function DX(XX) {
      return YX.add(XX), () => {
        YX.delete(XX)
      }
    }

    function IX() {
      KX++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? qX = "all" : "none" === qX && (qX = "notBoards");
      for (const XX of YX) XX()
    }(0, hX.h)((() => {
      IX(!1)
    })), (0, iX.q)((() => {
      (function() {
        const XX = WX;
        return WX = !1, XX
      })() && IX(!1)
    }));
    const wX = new class {
      constructor(XX) {
        this.loaded = XX, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(pX, `url(${(0,JX.g)()}) format("woff2")`, {
            unicodeRange: BX
          }).load().then((XX => {
            document.fonts.add(XX), this.loaded()
          }), xX("Latin"));
          const XX = new FontFace(pX, `url(${(0,JX.h)()}) format("woff2")`, {
            unicodeRange: VX,
            display: "swap"
          });
          document.fonts.add(XX), XX.loaded.then((() => {
            this.loaded()
          }), xX("rest")), this.rest = XX, this.restWanted && XX.load()
        }
        return this.latin
      }
      loadRest() {
        var XX;
        this.restWanted || (this.restWanted = !0, null === (XX = this.rest) || void 0 === XX || XX.load())
      }
      async untilLoadedFor(XX) {
        await this.load(), this.loadFor(XX), await document.fonts.load(`16px '${pX}'`, XX).catch((RX => {
          console.warn("[bloxd-wasm-client] the text font did not load for", XX, RX)
        }))
      }
      loadFor(XX) {
        !this.restWanted && FX.test(XX) && this.loadRest()
      }
    }(IX);

    function HX(XX) {
      Object.assign(mX, XX), mX.loadsFontRest && wX.loadRest(), IX(!1)
    }

    function sX(XX) {
      XX !== vX && (vX = XX, IX())
    }

    function OX(XX) {
      if ("none" === qX || null === XX) return;
      XX(yX, "all" === qX ? 0 : kX, new Uint8Array(0)) && (qX = "none")
    }
    const gX = new Map,
      EX = new Map;

    function tX(XX, RX, CX) {
      var fX;
      const aX = CX ? `${XX}#${CX.join(",")}` : XX,
        nX = gX.get(aX);
      if (nX) return nX.image;
      const AX = {
        image: null !== (fX = EX.get(aX)) && void 0 !== fX ? fX : null
      };
      return gX.set(aX, AX), RX().then((async XX => {
        if (null === XX) return null;
        const RX = new Image;
        RX.crossOrigin = "anonymous", RX.src = XX, await RX.decode();
        const fX = await createImageBitmap(RX);
        if (!CX) return fX;
        try {
          return function(XX, RX) {
            let [CX, fX, aX] = RX;
            const nX = (0, LX.f)(XX.width, XX.height),
              {
                canvas: AX
              } = nX;
            return nX.drawImage(XX, 0, 0), nX.globalCompositeOperation = "multiply", nX.fillStyle = `rgb(${CX}, ${fX}, ${aX})`, nX.fillRect(0, 0, AX.width, AX.height), nX.globalCompositeOperation = "destination-in", nX.drawImage(XX, 0, 0), AX
          }(fX, CX)
        } finally {
          fX.close()
        }
      })).then((XX => {
        gX.get(aX) === AX && EX.delete(aX), XX !== AX.image && (AX.image = XX, IX(!1))
      }), (RX => {
        console.warn(`[bloxd-wasm-client] text icon ${XX} did not load`, RX), gX.get(aX) === AX && (gX.delete(aX), EX.delete(aX), null !== AX.image && IX(!1))
      })), AX.image
    }(0, PX.e)((() => {
      EX.clear();
      for (const [XX, {
          image: RX
        }] of gX) null !== RX && EX.set(XX, RX);
      gX.clear(), IX(!1)
    }));
    const rX = new Set(fX.e),
      XR = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function RR() {
      (0, GX.e)().catch((() => {}))
    }

    function CR(XX) {
      return rX.has(XX) ? tX(`icon:${XX}`, (async () => {
        var RX, CX;
        return null !== (RX = null === (CX = (0, PX.h)()) || void 0 === CX ? void 0 : CX.textureUrl(XX)) && void 0 !== RX ? RX : (await (0, GX.b)()).ingameIconUrl(XX)
      })) : null
    }
    let fR = "unasked";
    const aR = {
      get canSeeRealPlayerNames() {
        return cX.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return cX.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return vX
      },
      shownPlayerName: XX => (0, dX.e)(XX, mX.hiddenNames),
      translate: (XX, RX) => {
        const CX = "object" === typeof RX && null !== RX ? RX : void 0;
        return mX.translate(XX, (0, dX.h)(CX, mX.hiddenNames))
      },
      keyBindingText: XX => mX.keyBindingText(XX),
      isFriend: XX => mX.isFriend(XX, mX.hiddenNames),
      iconImage: function(XX) {
        if (rX.has(XX)) return CR(XX);
        if ("unasked" === fR && (fR = "loading", (0, oX.h)().then((() => {
            fR = "in", IX(!1)
          }), (XX => {
            fR = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", XX)
          }))), "in" !== fR) return null;
        const RX = (0, AX.e)(XX),
          CX = void 0 === RX ? void 0 : (0, nX.itemTypeNameOf)(RX);
        if ("Gun" === CX) return null;
        const fX = (0, oX.d)(XX),
          iX = void 0 !== CX && XR.has(CX);
        if (iX && void 0 === fX) return null;
        const LX = void 0 !== RX && "GrayscaleArmour" === (0, nX.itemTypeOf)(RX) || Object.hasOwn(aX.d, XX),
          cX = null !== fX && void 0 !== fX ? fX : XX;
        return tX(iX ? `block:${cX}` : `item:${cX}`, (async () => {
          var XX, RX;
          const CX = (0, PX.h)(),
            fX = await (0, GX.e)();
          return null !== (XX = null !== (RX = null === CX || void 0 === CX ? void 0 : CX.textureUrl(cX)) && void 0 !== RX ? RX : fX.itemSpriteUrl(cX)) && void 0 !== XX ? XX : iX ? null : fX.notFoundUrl()
        }), LX ? (0, aX.f)(XX) : void 0)
      },
      effectImage: CR,
      rankIcon: function(XX) {
        const RX = zX.get(XX);
        if (RX) return RX;
        const CX = (0, iX.f)(XX, (0, iX.k)(XX));
        if (!CX) return (0, iX.g)("brands") && (0, iX.g)("solid") ? ZX.has(XX) || (ZX.add(XX), console.warn(`[bloxd-wasm-client] unknown rank icon "${XX}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : WX = !0, null;
        const fX = SX(CX);
        return zX.set(XX, fX), fX
      },
      glyphsShown: XX => {
        wX.loadFor(XX)
      }
    }
  },
  37743: (XX, RX, CX) => {
    function fX() {
      return CX(37745)
    }

    function aX() {
      return CX(37754)
    }

    function nX(XX) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(XX)
    }
    CX.d(RX, {
      c: () => nX,
      g: () => fX,
      h: () => aX
    })
  },
  37745: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37754: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);