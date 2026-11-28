export const id = 184;
export const ids = [184];
export const modules = {
  10124: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => FJ,
      i: () => hJ,
      k: () => iJ,
      l: () => xJ,
      n: () => RJ
    });
    var eJ = cJ(18),
      sJ = cJ(2178),
      nJ = cJ(1489),
      WJ = cJ(1471);
    const PJ = JJ => {
        var ZJ, cJ;
        return (0, WJ.h)() && null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getGlyphForNoaAction(JJ)) && void 0 !== ZJ ? ZJ : null
      },
      xJ = "controllerGlyph:",
      FJ = JJ => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getPadGlyphIconName(JJ)) && void 0 !== ZJ ? ZJ : `${xJ}xbox/${JJ}`
      },
      iJ = JJ => JJ.startsWith(xJ),
      hJ = JJ => {
        var ZJ, cJ;
        return iJ(JJ) && null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getPadGlyphIconUrl(JJ)) && void 0 !== ZJ ? ZJ : null
      },
      SJ = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", WJ.d, sJ.f, sJ.d],
      RJ = JJ => {
        const ZJ = SJ.map((ZJ => eJ.j.subscribe(ZJ, JJ)));
        return () => {
          for (const JJ of ZJ) eJ.j.unsubscribe(JJ)
        }
      }
  },
  43166: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      openCharacterPreview: () => jZ
    });
    var eJ = cJ(39591),
      sJ = cJ(2396),
      nJ = cJ(631),
      WJ = cJ(38655),
      PJ = cJ(3200),
      xJ = cJ(38643),
      FJ = cJ(41786),
      iJ = cJ(42033),
      hJ = cJ(43053),
      SJ = cJ(38576),
      RJ = cJ(42198),
      CJ = cJ(38699),
      tJ = cJ(42221),
      gJ = cJ(43109),
      pJ = cJ(38570),
      qJ = cJ(43081),
      jJ = cJ(43073),
      IJ = cJ(38763),
      wJ = cJ(40319),
      LJ = cJ(40730),
      AJ = cJ(40777),
      bJ = cJ(40772),
      EJ = cJ(40738),
      HJ = cJ(4468),
      aJ = cJ(39035);
    const vJ = [0, 1, 0];
    class zJ {
      constructor(JJ) {
        this.node = JJ, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const ZJ of JJ.getChildTransformNodes()) this.nodesByName.set(ZJ.name, ZJ), this.rests.set(ZJ.name, (0, aJ.f)(ZJ))
      }
      play(JJ, ZJ) {
        const cJ = this.clip(JJ);
        cJ && (cJ.pose.pose(ZJ), (0, aJ.j)(cJ.pose, cJ.nodes))
      }
      clip(JJ) {
        let ZJ = this.clips.get(JJ);
        if (void 0 === ZJ) {
          const cJ = (0, aJ.h)(JJ, (JJ => {
            var ZJ;
            return null !== (ZJ = this.rests.get(JJ)) && void 0 !== ZJ ? ZJ : null
          }));
          ZJ = cJ && {
            pose: cJ,
            nodes: cJ.boneNames.map((JJ => this.nodesByName.get(JJ)))
          }, this.clips.set(JJ, ZJ)
        }
        return ZJ
      }
    }

    function QJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new SJ.Jt(JJ[0] * ZJ, JJ[1] * ZJ, JJ[2] * ZJ)
    }
    class VJ {
      constructor(JJ, ZJ) {
        this.hg = JJ, this.scale = ZJ, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(JJ) {
        var ZJ;
        this.petName = JJ, null === (ZJ = this.shownPet) || void 0 === ZJ || ZJ.node.Xw(!1), this.shownPet = null;
        const cJ = (0, LJ.i)(JJ);
        if (!cJ) return;
        let eJ;
        try {
          eJ = await this.petNode(cJ.model)
        } catch {
          return
        }
        this.petName === JJ && (eJ.node.Xw(!0), this.shownPet = eJ)
      }
      setAura(JJ) {
        const ZJ = (0, LJ.f)(JJ);
        return JJ === this.auraName && ZJ === this.auraTuning || (this.auraName = JJ, this.auraTuning = ZJ, this.auraDrawn = this.showAura(JJ, ZJ)), this.auraDrawn
      }
      async showAura(JJ, ZJ) {
        var cJ, eJ, sJ;
        const nJ = ++this.auraSeq;
        if (null === (cJ = this.aura) || void 0 === cJ || cJ.dispose(!1), this.aura = null, !ZJ) return;
        const WJ = await (0, wJ.d)().catch((ZJ => (console.error(`Couldn't load the preview's particles for ${JJ}:`, ZJ), null)));
        if (!WJ || nJ !== this.auraSeq) return;
        const {
          scale: PJ
        } = this, {
          opts: xJ,
          half: FJ
        } = (0, bJ.c)(ZJ), iJ = WJ(this.hg, `aura|${JJ}`, xJ.tS), hJ = this.particleTexture(ZJ.particles.texture);
        iJ.texture = hJ, (0, EJ.b)(iJ, {
          ...xJ,
          minSize: xJ.minSize * PJ,
          maxSize: xJ.maxSize * PJ,
          minEmitPower: xJ.minEmitPower * PJ,
          maxEmitPower: xJ.maxEmitPower * PJ,
          gravity: xJ.gravity && [xJ.gravity[0] * PJ, xJ.gravity[1] * PJ, xJ.gravity[2] * PJ]
        }), iJ.emitRate = xJ.emitRate, iJ.createBoxEmitter(QJ(null !== (eJ = xJ.dir1) && void 0 !== eJ ? eJ : vJ), QJ(null !== (sJ = xJ.dir2) && void 0 !== sJ ? sJ : vJ), QJ(FJ, -PJ), QJ(FJ, PJ));
        const [RJ, CJ, tJ] = ZJ.offset;
        iJ.emitter = new SJ.Jt(RJ * PJ, (CJ - 1) * PJ, tJ * PJ), iJ.start(), this.aura = iJ;
        const gJ = hJ.mirror;
        gJ.isReady() || gJ.loadingError || await new Promise((ZJ => {
          gJ.onLoadObservable.addOnce((() => {
            ZJ()
          })), gJ.getInternalTexture().onErrorObservable.addOnce((cJ => {
            let {
              message: eJ
            } = cJ;
            console.error(`Preview aura ${JJ}'s texture failed to load: ${eJ}`), ZJ()
          }))
        }))
      }
      writePose(JJ) {
        var ZJ;
        if (!this.shownPet) return;
        const cJ = (0, LJ.i)(this.petName),
          {
            scale: eJ
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, cJ);
        const [sJ, nJ, WJ] = cJ.followOffset, {
          node: PJ
        } = this.shownPet;
        PJ.position.set(sJ * eJ, (nJ + (0, AJ.e)(cJ, JJ) - 1) * eJ, WJ * eJ), PJ.rotation.y = cJ.yawOffset, PJ.Nh.eJJ(cJ.scale * eJ), null !== (ZJ = cJ.clips) && void 0 !== ZJ && ZJ.fly && this.shownPet.play(cJ.clips.fly, JJ)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(JJ, ZJ) {
        var cJ, eJ, sJ;
        const {
          node: nJ
        } = JJ;
        nJ.position.eJJ(0), nJ.rotation.y = ZJ.yawOffset, nJ.Nh.eJJ(1);
        const WJ = null !== (cJ = null === (eJ = ZJ.clips) || void 0 === eJ ? void 0 : eJ.perch) && void 0 !== cJ ? cJ : null === (sJ = ZJ.clips) || void 0 === sJ ? void 0 : sJ.fly;
        WJ && JJ.play(WJ, 0);
        const {
          min: PJ,
          max: xJ
        } = nJ.getHierarchyBoundingVectors(!0), FJ = 2 * this.scale / (xJ.y - PJ.y);
        nJ.Nh.eJJ(FJ), nJ.position.set(-(PJ.x + xJ.x) / 2 * FJ, -(PJ.y + xJ.y) / 2 * FJ, -(PJ.z + xJ.z) / 2 * FJ)
      }
      petNode(JJ) {
        let ZJ = this.petNodes.get(JJ);
        return ZJ || (ZJ = (0, qJ.e)(this.hg, JJ, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((ZJ => {
          const cJ = new jJ.c(`pet|${JJ}`, this.hg);
          cJ.Xw(!1);
          for (const JJ of ZJ.rootNodes) JJ.parent = cJ, (0, qJ.h)(JJ, !0);
          return new zJ(cJ)
        }), (ZJ => {
          throw this.petNodes.delete(JJ), console.error(`Failed to load preview pet ${JJ}:`, ZJ), ZJ
        })), this.petNodes.set(JJ, ZJ)), ZJ
      }
      particleTexture(JJ) {
        let ZJ = this.particleTextures.get(JJ);
        return ZJ || (ZJ = (0, IJ.s)(this.hg, (0, HJ.h)(JJ)), this.particleTextures.set(JJ, ZJ)), ZJ
      }
    }
    var GJ = cJ(42366),
      kJ = cJ(42377),
      dJ = cJ(42397);

    function MJ(JJ) {
      const ZJ = [],
        cJ = [],
        eJ = [],
        sJ = [],
        nJ = void 0 !== JJ.width ? JJ.width : void 0 !== JJ.size ? JJ.size : 1,
        WJ = void 0 !== JJ.height ? JJ.height : void 0 !== JJ.size ? JJ.size : 1,
        PJ = 0 === JJ.sideOrientation ? 0 : JJ.sideOrientation || kJ.b.DEFAULTSIDE,
        xJ = nJ / 2,
        FJ = WJ / 2;
      cJ.push(-xJ, -FJ, 0), eJ.push(0, 0, -1), sJ.push(0, dJ.e ? 1 : 0), cJ.push(xJ, -FJ, 0), eJ.push(0, 0, -1), sJ.push(1, dJ.e ? 1 : 0), cJ.push(xJ, FJ, 0), eJ.push(0, 0, -1), sJ.push(1, dJ.e ? 0 : 1), cJ.push(-xJ, FJ, 0), eJ.push(0, 0, -1), sJ.push(0, dJ.e ? 0 : 1), ZJ.push(0), ZJ.push(1), ZJ.push(2), ZJ.push(0), ZJ.push(2), ZJ.push(3), kJ.b._ComputeSides(PJ, cJ, ZJ, eJ, sJ, JJ.frontUVs, JJ.backUVs);
      const iJ = new kJ.b;
      return iJ.indices = ZJ, iJ.positions = cJ, iJ.normals = eJ, iJ.uvs = sJ, iJ
    }

    function YJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const eJ = new GJ.b(JJ, cJ);
      ZJ.sideOrientation = GJ.b._GetDefaultSideOrientation(ZJ.sideOrientation), eJ._originalBuilderSideOrientation = ZJ.sideOrientation;
      return MJ(ZJ).applyToMesh(eJ, ZJ.updatable), ZJ.sourcePlane && (eJ.translate(ZJ.sourcePlane.normal, -ZJ.sourcePlane.d), eJ.setDirection(ZJ.sourcePlane.normal.scale(-1))), eJ
    }
    let uJ = !1;
    uJ || (uJ = !0, kJ.b.CreatePlane = MJ, GJ.b.CreatePlane = (JJ, ZJ, cJ, eJ, sJ) => YJ(JJ, {
      size: ZJ,
      width: ZJ,
      height: ZJ,
      sideOrientation: sJ,
      updatable: eJ
    }, cJ));
    var OJ = cJ(43158),
      KJ = cJ(43146),
      lJ = cJ(37665),
      NJ = cJ(37679),
      yJ = cJ(37758),
      DJ = cJ(40449),
      BJ = cJ(40462),
      rJ = cJ(40454);
    class mJ {
      constructor(JJ, ZJ) {
        this.scale = ZJ, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new OJ.d("previewNametag", this.canvas, JJ, !1, gJ.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0;
        const cJ = new tJ.StandardMaterial("previewNametag", JJ);
        cJ.diffuseTexture = this.texture, cJ.useAlphaFromDiffuseTexture = !0, cJ.emissiveColor = CJ.Color3.White(), cJ.disableLighting = !0, this.plane = YJ("previewNametag", {
          size: 1
        }, JJ), this.plane.material = cJ, this.plane.billboardMode = KJ.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = rJ.c, this.plane.Rg = !1, this.plane.Xw(!1)
      }
      set(JJ) {
        var ZJ;
        if (JJ !== this.shown) {
          if (this.shown = JJ, null === (ZJ = this.stopRedrawing) || void 0 === ZJ || ZJ.call(this), this.stopRedrawing = null, null === JJ || void 0 === JJ || !JJ.name) return this.heightPx = 0, void this.plane.Xw(!1);
          yJ.i.untilLoadedFor(JJ.name).then((() => {
            this.shown === JJ && (this.draw(JJ), this.stopRedrawing = (0, yJ.f)((() => {
              this.draw(JJ)
            })))
          }))
        }
      }
      update(JJ) {
        if (0 === this.heightPx) return;
        const ZJ = -this.scale,
          cJ = BJ.b * this.scale + ZJ,
          eJ = JJ.position,
          sJ = Math.hypot(eJ.x, eJ.y - cJ, eJ.z) / this.scale,
          nJ = 2 * sJ * Math.tan(JJ.fov / 2) * JJ.TC().getAspectRatio(JJ),
          WJ = Math.min((0, BJ.d)(sJ), .9 * nJ / (DJ.d.TEXT_PLANE_RATIO * this.widthPx)),
          PJ = WJ * DJ.d.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, ZJ + (BJ.b + .5 * PJ - .05) * this.scale, 0);
        const xJ = WJ * DJ.d.TEXT_PLANE_RATIO * this.scale;
        this.plane.Nh.set(xJ * this.widthPx, xJ * this.heightPx, 1)
      }
      draw(JJ) {
        const ZJ = (0, lJ.b)(this.canvas),
          cJ = (0, NJ.c)({
            name: JJ.name,
            ranks: JJ.ranks,
            colour: JJ.nameColour,
            mesh: !0
          }, ZJ, yJ.n);
        if (null === cJ) return this.heightPx = 0, void this.plane.Xw(!1);
        this.texture.scaleTo(Math.ceil(2 * cJ.width), Math.ceil(2 * cJ.height)), ZJ.scale(2, 2), cJ.draw(ZJ), this.texture.update(), this.widthPx = cJ.width, this.heightPx = cJ.height, this.plane.Xw(!0)
      }
    }
    var fJ = cJ(38668),
      XJ = (cJ(43084), cJ(42458), cJ(43089), cJ(35516)),
      UJ = cJ(37647),
      TJ = cJ(43174);
    let oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, iZ;
    const hZ = document.createElement("canvas");
    async function SZ() {
      await new Promise((JJ => {
        setTimeout((() => {
          JJ()
        }), 100)
      }))
    }
    hZ.classList.add("CharCustomisationPreviewCanvas");
    const RZ = {};

    function CZ(JJ, ZJ) {
      if (!cZ) return;
      const WJ = (0, sJ.e)();
      if (WJ.oV(!1), eJ.b.Player.meshApi.updatePlayerCosmetic(WJ.Yk, nZ, JJ, ZJ, !0), "cape" === JJ)
        if (ZJ === nJ.f) eZ.Xw(!1);
        else {
          eZ.Xw(!0);
          eZ.material.diffuseTexture = new gJ.d(cJ(40393)(`./cape_${ZJ}.png`), eZ.rM(), {
            invertY: !1,
            samplingMode: gJ.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === JJ ? RZ.pet = xZ.setPet(ZJ) : "aura" === JJ ? RZ.aura = xZ.setAura(ZJ) : RZ[JJ] = PZ.update(JJ, ZJ)
    }

    function tZ(JJ, ZJ) {
      const [cJ, eJ] = (0, UJ.d)(JJ, ZJ, window.devicePixelRatio);
      oJ.setSize(Math.max(cJ, Math.floor(JJ)), Math.max(eJ, Math.floor(ZJ)))
    }
    let gZ = 0;
    class pZ {
      constructor(JJ, ZJ) {
        var cJ;
        this.framing = ZJ, this.ready = iZ, this.dev = {
          canvas: () => hZ,
          captureFrame: JJ => (0, TJ.b)((() => this.closed ? null : hZ), (JJ => {
            const ZJ = ZZ.onAfterRenderObservable.addOnce(JJ);
            return () => {
              ZZ.onAfterRenderObservable.remove(ZJ)
            }
          }), JJ),
          isolateHead(JJ) {
            const ZJ = sZ.getNodeNames(nZ);
            for (let cJ = 0; cJ < ZJ.length; cJ++) "HeadMesh" !== ZJ[cJ] && "__root__" !== ZJ[cJ] && "TorsoNode" !== ZJ[cJ] && sZ.setNodeEnabled(nZ, cJ, !1);
            if (JJ) {
              const JJ = sZ.getNamedNode(nZ, "HeadMesh");
              sZ.setNodeDisableColorWrite(nZ, JJ, !0, (JJ => {
                const ZJ = new tJ.StandardMaterial(`${JJ.name}_depthOnly`, JJ.rM());
                return ZJ.disableColorWrite = !0, ZJ
              }))
            }
            sZ.setPosition(nZ, 0, -12, 0), FZ.set(null), CZ("pet", "pet_none"), CZ("aura", "aura_none")
          },
          isolatePet() {
            const JJ = sZ.getNodeNames(nZ).length;
            for (let ZJ = 0; ZJ < JJ; ZJ++) sZ.setNodeEnabled(nZ, ZJ, !1);
            eZ.Xw(!1), CZ("aura", "aura_none"), FZ.set(null), xZ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (cJ = FZ) || void 0 === cJ || cJ.set(null);
        const eJ = JJ.getBoundingClientRect();
        tZ(eJ.width, eJ.height), gZ++, oJ.stopRenderLoop(), oJ.runRenderLoop((() => {
          var JJ, ZJ, cJ, eJ;
          null === (JJ = WZ) || void 0 === JJ || JJ.render(oJ.getDeltaTime());
          const sJ = performance.now() / 1e3;
          null === (ZJ = PZ) || void 0 === ZJ || ZJ.writePoses(sJ), null === (cJ = xZ) || void 0 === cJ || cJ.writePose(sJ), null === (eJ = FZ) || void 0 === eJ || eJ.update(JZ), ZZ.render()
        }))
      }
      isReady() {
        return !!cZ
      }
      setCosmetic(JJ, ZJ) {
        CZ(JJ, ZJ)
      }
      setNametag(JJ) {
        var ZJ;
        null === (ZJ = FZ) || void 0 === ZJ || ZJ.set(JJ)
      }
      playEmote(JJ) {
        if (!WZ) return;
        if (!JJ) return void WZ.stopAnimation(xJ.c.Emote);
        const ZJ = (0, WJ.i)((0, PJ.f)(JJ).animation);
        WZ.startAnimation(ZJ, xJ.c.Emote, 0, PJ.d)
      }
      async untilDrawn(JJ) {
        if (await SZ(), "cape" === JJ && eZ) {
          const JJ = eZ.material,
            ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.diffuseTexture;
          ZJ && !ZJ.isReady() && (await new Promise((JJ => {
            ZJ.onLoadObservable.addOnce((() => {
              JJ()
            }))
          })), await SZ())
        }
        RZ[JJ] && (await RZ[JJ], await SZ()), await ZZ.whenReadyAsync(), await new Promise((JJ => {
          ZZ.onAfterRenderObservable.addOnce((() => {
            JJ()
          }))
        }))
      }
      setOrbit(JJ) {
        qZ(JJ)
      }
      resetCamera() {
        JZ.inertialAlphaOffset = 0, JZ.inertialBetaOffset = 0, JZ.inertialRadiusOffset = 0, qZ(XJ.b[this.framing])
      }
      resize(JJ, ZJ) {
        tZ(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed || (this.closed = !0, gZ--, 0 === gZ && (oJ.stopRenderLoop(), null === (JJ = FZ) || void 0 === JJ || JJ.set(null)))
      }
    }

    function qZ(JJ) {
      let {
        yaw: ZJ,
        pitch: cJ,
        radius: eJ,
        target: sJ
      } = JJ;
      JZ.alpha = ZJ, JZ.beta = cJ, eJ && (JZ.radius = eJ), sJ && JZ.target.set(sJ[0], sJ[1], sJ[2])
    }

    function jZ(JJ, ZJ) {
      return JJ.appendChild(hZ), oJ || function() {
        oJ = new FJ.d(hZ, !0, {
          preserveDrawingBuffer: !0
        });
        const JJ = (0, sJ.e)();
        oJ.YeJ = JJ.Dh.engine.YeJ, ZZ = new iJ.c(oJ), ZZ.clearColor = new CJ.b(0, 0, 0, 0), ZZ.ambientColor = new CJ.Color3(1, 1, 1), JZ = new hJ.d("Cp", 0, 0, 1, SJ.Jt.Zero(), ZZ), JZ.attachControl(hZ, !0), JZ.panningSensibility = 0, iZ = (0, eJ.p)("Player", ZZ, !0).then((ZJ => {
          cZ = ZJ.meshApi, eZ = ZJ.capeMesh, sZ = JJ.Dh.ZY;
          const cJ = 8.33;
          nZ = (0, eJ.j)("Player", cJ, !0, !0), sZ.setPosition(nZ, 0, -8.33, 0);
          const sJ = sZ.getNamedNode(nZ, "BodyMesh");
          sZ.attachTransformNode(eZ, nZ, sJ), sZ.set(nZ, "aOpacity", 1), sZ.LO(nZ, "aOpacity", 1), PZ = new qJ.b(ZZ, sZ, nZ), xZ = new VJ(ZZ, cJ), FZ = new mJ(ZZ, cJ), WZ = new pJ.AnimatorState, WZ.mS = JJ, WZ.thinInstMgr = sZ, WZ.FY = nZ, WZ.FeJ = sZ.weJ(nZ, 0), WZ.modelLifeformType = "Player", WZ.nodeNameAliases = (0, fJ.d)("Player").nodeNameAliases;
          const nJ = eZ.TY().boundingBox;
          eZ.position.y = ((24 - nJ.maximum.y + nJ.minimum.y) / 2 - 1 / 32) / cJ, eZ.position.z = -1 / cJ, eZ.rotationQuaternion = null;
          const WJ = Math.PI / 18,
            PJ = nJ.maximum.y / cJ;
          eZ.rotation.x = WJ;
          const xJ = Math.cos(WJ),
            FJ = Math.sin(WJ);
          eZ.position.y += PJ * (1 - xJ) + 0 * FJ, eZ.position.z -= PJ * FJ + 0 * (1 - xJ);
          const iJ = new tJ.StandardMaterial("capeMaterial", eZ.rM());
          eZ.material = iJ;
          const hJ = new CJ.Color3(1, 1, 1);
          iJ.diffuseColor = new CJ.Color3, iJ.specularColor = new CJ.Color3, iJ.emissiveColor = new CJ.Color3, iJ.ambientColor = new CJ.Color3, hJ.scaleToRef(.43, iJ.diffuseColor), hJ.scaleToRef(1.75, iJ.ambientColor), iJ.freeze();
          const gJ = new RJ.b("light", new SJ.Jt(-.1, 1, -.3), ZZ);
          gJ.diffuse = new CJ.Color3(1, 1, 1), gJ.specular = new CJ.Color3(1, 1, 1), gJ.groundColor = new CJ.Color3(.5, .5, .5)
        }))
      }(), new pZ(JJ, ZJ)
    }
  },
  37775: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      i: () => WJ
    });
    var eJ = cJ(4593);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= cJ.e(242).then((() => cJ(37633))).then((JJ => {
        let {
          ITEM_SPRITES: ZJ,
          ITEM_SPRITES_WITHOUT_FILE: cJ,
          ITEM_FILES_WITHOUT_SPRITE: nJ
        } = JJ;
        sJ = function(JJ, ZJ, cJ) {
          const sJ = new Set,
            nJ = (0, eJ.r)(ZJ);
          let WJ = 0;
          for (const [eJ, PJ] of JJ.entries()) eJ === nJ[WJ] ? WJ++ : sJ.add(PJ);
          if ("" !== cJ)
            for (const PJ of cJ.split(eJ.n)) sJ.add(PJ);
          return sJ
        }(ZJ.split(eJ.n), cJ, nJ)
      }), (JJ => {
        throw nJ = null, JJ
      })), nJ
    }

    function PJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = sJ) || void 0 === cJ ? void 0 : cJ.has(JJ)) && void 0 !== ZJ && ZJ
    }
  },
  35413: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(1334);

    function sJ() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = screen.orientation) || void 0 === ZJ ? void 0 : ZJ.type) && void 0 !== JJ ? JJ : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const nJ = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sJ() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sJ(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, eJ.ft)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const JJ of this.resizers) JJ()
          }
        }), 1e3)
      }
      heldSizer(JJ) {
        let ZJ = !1;
        return () => {
          if (ZJ && this.isHeld()) return null;
          const cJ = JJ();
          return ZJ ||= null !== cJ, cJ
        }
      }
      onRelease(JJ) {
        return this.resizers.add(JJ), () => {
          this.resizers.delete(JJ)
        }
      }
    }
  },
  37665: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(JJ, ZJ).getContext("2d", cJ);
      const eJ = document.createElement("canvas");
      return eJ.width = JJ, eJ.height = ZJ, eJ.getContext("2d", cJ)
    }

    function sJ(JJ, ZJ) {
      return JJ.getContext("2d", ZJ)
    }
    cJ.d(ZJ, {
      b: () => sJ,
      c: () => eJ
    })
  },
  43174: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      return new Promise((eJ => {
        const sJ = setTimeout((() => {
            nJ(), eJ(null)
          }), cJ),
          nJ = ZJ((() => {
            clearTimeout(sJ);
            const ZJ = JJ();
            eJ(null === ZJ ? null : function(JJ) {
              if (0 === JJ.width || 0 === JJ.height) return null;
              const ZJ = document.createElement("canvas");
              ZJ.width = JJ.width, ZJ.height = JJ.height;
              const cJ = ZJ.getContext("2d");
              return cJ ? (cJ.drawImage(JJ, 0, 0), ZJ) : null
            }(ZJ))
          }))
      }))
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  37647: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    const eJ = 4e5,
      sJ = 2;

    function nJ(JJ, ZJ, cJ) {
      let [nJ, WJ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [JJ, ZJ], PJ = Math.min(Number.isFinite(cJ) && cJ > 0 ? cJ : 1, sJ);
      const xJ = Math.max(0, nJ, JJ) * Math.max(0, WJ, ZJ) * PJ * PJ;
      return xJ > eJ && (PJ *= Math.sqrt(eJ / xJ)), [Math.max(1, Math.floor(Math.max(0, JJ) * PJ)), Math.max(1, Math.floor(Math.max(0, ZJ) * PJ))]
    }
  },
  37688: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => LJ,
      d: () => aJ,
      g: () => vJ,
      j: () => zJ
    });
    var eJ = cJ(37694),
      sJ = cJ(8030),
      nJ = cJ(8106),
      WJ = cJ(37698),
      PJ = cJ(37700),
      xJ = cJ(37705),
      FJ = cJ(8440),
      iJ = cJ(8570),
      hJ = cJ(37714),
      SJ = cJ(8789),
      RJ = cJ(7870),
      CJ = cJ(9051),
      tJ = cJ(37722),
      gJ = cJ(37725),
      pJ = cJ(9084),
      qJ = cJ(37732),
      jJ = cJ(37741),
      IJ = cJ(378);
    const wJ = {
        redTeam: nJ.h,
        blueTeam: gJ.g,
        greenTeam: jJ.g,
        yellowTeam: pJ.f,
        cyanTeam: xJ.e,
        whiteTeam: RJ.faPlus,
        pinkTeam: iJ.g,
        grayTeam: hJ.d,
        blackTeam: tJ.e,
        orangeTeam: qJ.f,
        lilacTeam: WJ.e,
        purpleTeam: SJ.f,
        magentaTeam: PJ.g,
        brownTeam: eJ.f,
        limeTeam: sJ.faBolt,
        lightGrayTeam: FJ.e,
        lightBlueTeam: CJ.f
      },
      LJ = Object.fromEntries(Object.values(wJ).map((JJ => [AJ(JJ), JJ])));

    function AJ(JJ) {
      return `team-${JJ.iconName}`
    }
    const bJ = new Map;
    for (const [QJ, VJ] of Object.entries(wJ)) {
      const JJ = AJ(VJ),
        ZJ = IJ.L[QJ];
      ZJ && bJ.set(ZJ.toLowerCase(), {
        icon: JJ,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let EJ = !1;
    const HJ = new Set;

    function aJ(JJ) {
      if (JJ !== EJ) {
        EJ = JJ;
        for (const JJ of HJ) JJ()
      }
    }

    function vJ(JJ) {
      var ZJ;
      return "string" === typeof JJ && EJ && null !== (ZJ = bJ.get(JJ.toLowerCase())) && void 0 !== ZJ ? ZJ : null
    }

    function zJ(JJ) {
      return HJ.add(JJ), () => {
        HJ.delete(JJ)
      }
    }
  },
  37761: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      e: () => xJ,
      i: () => PJ,
      l: () => FJ
    });
    var eJ = cJ(2094);
    let sJ = null,
      nJ = 0;
    const WJ = new Set;

    function PJ() {
      return sJ
    }

    function xJ() {
      return nJ
    }

    function FJ(JJ) {
      sJ = JJ, nJ++, (0, eJ.d)();
      for (const ZJ of WJ) ZJ()
    }

    function iJ(JJ) {
      WJ.add(JJ)
    }
  },
  37768: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => PJ
    });
    var eJ = cJ(37775);
    let sJ = null,
      nJ = null;

    function WJ() {
      return sJ ??= cJ.e(74).then((() => cJ(43176))).catch((JJ => {
        throw sJ = null, JJ
      })), sJ
    }

    function PJ() {
      return nJ ??= Promise.all([WJ(), (0, eJ.i)()]).then((JJ => {
        let [ZJ] = JJ;
        return ZJ
      }), (JJ => {
        throw nJ = null, JJ
      })), nJ
    }
  },
  37679: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => LJ
    });
    var eJ = cJ(5274),
      sJ = cJ(1297),
      nJ = cJ(631),
      WJ = cJ(2202),
      PJ = cJ(37688),
      xJ = cJ(37675);
    const FJ = 10,
      iJ = 3,
      hJ = 3,
      SJ = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      RJ = 64,
      CJ = 69,
      tJ = {
        icon: WJ.c,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function gJ(JJ) {
      return "object" !== typeof JJ || null === JJ || Array.isArray(JJ) ? void 0 : JJ
    }
    const pJ = new Set(eJ.c);

    function qJ(JJ, ZJ) {
      return "string" === typeof JJ ? (0, xJ.s)(JJ, ZJ) : ZJ
    }

    function jJ(JJ) {
      return qJ(JJ.width, iJ)
    }

    function IJ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = JJ.applyTo) && void 0 !== cJ ? cJ : "both";
      return "both" === eJ || eJ === ZJ
    }

    function wJ(JJ) {
      const ZJ = jJ(JJ);
      return "glow" === JJ.style ? ZJ * hJ : Math.ceil(ZJ / 2) + 1
    }

    function LJ(JJ, ZJ, cJ) {
      var eJ, WJ;
      const iJ = null !== (eJ = gJ(JJ.info)) && void 0 !== eJ ? eJ : {},
        LJ = "string" === typeof JJ.name ? JJ.name : "",
        AJ = iJ.subtitle;
      if (Array.isArray(iJ.content) && 0 === iJ.content.length && !(Array.isArray(AJ) && AJ.length > 0)) return null;
      const bJ = "number" === typeof JJ.hideNameSeed ? JJ.hideNameSeed : null,
        EJ = "" === LJ || !0 === JJ.mesh ? LJ : (0, sJ.e)(LJ, !cJ.canSeeRealPlayerNames, bJ);
      if (!EJ && !iJ.content) return null;
      const HJ = "string" === typeof JJ.colour ? JJ.colour : "default",
        aJ = Object.hasOwn(nJ.x, HJ) ? nJ.x[HJ] : void 0,
        vJ = iJ.content ? (0, xJ.h)(iJ.content, xJ.e.DEFAULT_FONT_SIZE, cJ, aJ) : [{
          kind: "text",
          text: EJ,
          size: xJ.e.DEFAULT_FONT_SIZE,
          colour: aJ
        }],
        zJ = [],
        QJ = "boolean" === typeof JJ.player ? JJ.player : Array.isArray(JJ.ranks),
        VJ = QJ ? (0, PJ.g)(iJ.backgroundColor) : null;
      VJ && zJ.push({
        kind: "rank",
        rank: VJ
      });
      for (const sJ of Array.isArray(JJ.ranks) ? JJ.ranks : []) {
        const JJ = (0, xJ.u)(sJ);
        null !== JJ && void 0 !== JJ && JJ.nameTag && JJ.visible && zJ.push({
          kind: "rank",
          rank: JJ
        })
      }
      zJ.push(...vJ), QJ && "" !== LJ && cJ.isFriend(LJ) && zJ.push({
        kind: "rank",
        rank: tJ
      }), "number" === typeof JJ.NW && zJ.push({
        kind: "text",
        text: ` ${JJ.NW}m`,
        size: xJ.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const GJ = AJ ? (0, xJ.h)(AJ, xJ.e.DEFAULT_SUBTITLE_FONT_SIZE, cJ) : null,
        kJ = "string" === typeof iJ.backgroundColor ? iJ.backgroundColor : "#22283b",
        dJ = "string" === typeof iJ.subtitleBackgroundColor ? iJ.subtitleBackgroundColor : "#1a1e2d",
        MJ = gJ(iJ.healthbar),
        YJ = gJ(iJ.border),
        uJ = Array.isArray(JJ.effects) ? JJ.effects.filter((JJ => "string" === typeof JJ && pJ.has(JJ))) : [],
        OJ = "number" === typeof JJ.health ? Math.max(0, Math.min(1, JJ.health)) : null,
        KJ = (0, xJ.f)(zJ, ZJ, cJ),
        lJ = (0, xJ.f)(null !== GJ && void 0 !== GJ ? GJ : [], ZJ, cJ),
        NJ = {
          width: xJ.e.EFFECT_ICON_SIZE * uJ.length,
          height: uJ.length > 0 ? xJ.e.EFFECT_ICON_SIZE : 0
        },
        yJ = YJ && IJ(YJ, "nametag") ? wJ(YJ) : 0,
        DJ = qJ(null === MJ || void 0 === MJ ? void 0 : MJ.height, FJ),
        BJ = YJ && IJ(YJ, "healthbar") ? wJ(YJ) : 0,
        rJ = "never" === (null !== (WJ = null === MJ || void 0 === MJ ? void 0 : MJ.display) && void 0 !== WJ ? WJ : "onDamage") ? 0 : DJ + BJ,
        mJ = Math.max(NJ.height, yJ),
        fJ = Math.max(xJ.e.VERTICAL_PADDING, rJ, yJ);
      let XJ = Math.max(KJ.width, lJ.width, NJ.width);
      if (YJ) {
        const JJ = wJ(YJ) + xJ.e.HORIZONTAL_PADDING / 2;
        XJ = Math.max(XJ, Math.max(KJ.width, lJ.width) + xJ.e.HORIZONTAL_PADDING + 2 * JJ)
      }
      const UJ = KJ.height + lJ.height + mJ + fJ,
        TJ = KJ.width + xJ.e.HORIZONTAL_PADDING,
        oJ = lJ.width + xJ.e.HORIZONTAL_PADDING,
        JZ = Math.max(TJ, oJ),
        ZZ = (XJ - JZ) / 2,
        cZ = Math.max(NJ.height, yJ);
      return {
        width: XJ,
        height: UJ,
        draw: JJ => {
          const ZJ = [];
          if (JJ.fillStyle = kJ, JJ.fillRect(ZZ, cZ, JZ, KJ.height), (0, xJ.o)(zJ, (XJ - TJ) / 2 + xJ.e.HORIZONTAL_PADDING / 2, cZ, KJ.height, JJ, cJ, ZJ), GJ) {
            const eJ = cZ + KJ.height;
            JJ.fillStyle = dJ, JJ.fillRect(ZZ, eJ, JZ, lJ.height), (0, xJ.o)(GJ, (XJ - oJ) / 2 + xJ.e.HORIZONTAL_PADDING / 2, eJ, lJ.height, JJ, cJ, ZJ)
          }
          let eJ = null;
          if (null !== OJ) {
            const ZJ = UJ - DJ - BJ;
            null !== MJ && void 0 !== MJ && MJ.backgroundColour && (JJ.fillStyle = MJ.backgroundColour, JJ.fillRect(ZZ, ZJ, JZ, DJ)), JJ.fillStyle = function(JJ, ZJ) {
              const cJ = null === JJ || void 0 === JJ ? void 0 : JJ.foregroundColour;
              if ("string" === typeof cJ) return cJ;
              const eJ = [...Array.isArray(cJ) && cJ.length > 0 ? cJ : SJ].sort(((JJ, ZJ) => JJ.healthFraction - ZJ.healthFraction)),
                sJ = eJ.find((JJ => ZJ <= JJ.healthFraction));
              return (null !== sJ && void 0 !== sJ ? sJ : eJ[eJ.length - 1]).colour
            }(MJ, OJ), JJ.fillRect(ZZ, ZJ, Math.round(JZ * OJ), DJ), eJ = {
              x: ZZ,
              y: ZJ,
              width: JZ,
              height: DJ
            }
          }
          if (YJ) {
            const ZJ = [];
            IJ(YJ, "nametag") && ZJ.push({
              x: ZZ,
              y: cZ,
              width: JZ,
              height: KJ.height + (GJ ? lJ.height : 0)
            }), eJ && IJ(YJ, "healthbar") && ZJ.push(eJ), ZJ.length > 0 && function(JJ, ZJ, cJ) {
              const eJ = jJ(ZJ),
                sJ = eJ / 2,
                nJ = JJ => JJ.width > 0 && JJ.height > 0,
                WJ = cJ.map((JJ => ({
                  x: JJ.x + sJ,
                  y: JJ.y + sJ,
                  width: JJ.width - eJ,
                  height: JJ.height - eJ
                }))).filter(nJ);
              if (0 === WJ.length) return;
              const PJ = ZJ => {
                const cJ = ZJ.filter(nJ);
                if (0 !== cJ.length) {
                  JJ.beginPath();
                  for (const ZJ of cJ) JJ.rect(ZJ.x, ZJ.y, ZJ.width, ZJ.height);
                  JJ.stroke()
                }
              };
              if (JJ.save(), JJ.strokeStyle = ZJ.colour, JJ.lineWidth = eJ, JJ.lineJoin = "round", "glow" === ZJ.style) JJ.shadowColor = ZJ.colour, JJ.shadowBlur = eJ * hJ, PJ(WJ), PJ(WJ);
              else if ("double" === ZJ.style) {
                PJ(WJ);
                const JJ = eJ + 2;
                PJ(WJ.map((ZJ => ({
                  x: ZJ.x + JJ,
                  y: ZJ.y + JJ,
                  width: ZJ.width - 2 * JJ,
                  height: ZJ.height - 2 * JJ
                }))))
              } else PJ(WJ);
              JJ.restore()
            }(JJ, YJ, ZJ)
          }(0, xJ.i)(ZJ, JJ);
          for (let sJ = 0; sJ < uJ.length; sJ++) {
            const ZJ = cJ.effectImage(uJ[sJ]);
            ZJ && (JJ.imageSmoothingEnabled = !1, JJ.drawImage(ZJ, 5 + CJ * sJ, 5, RJ, RJ))
          }
        }
      }
    }
  },
  37675: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => qJ,
      h: () => RJ,
      i: () => wJ,
      m: () => IJ,
      o: () => jJ,
      s: () => FJ,
      u: () => hJ
    });
    var eJ = cJ(631),
      sJ = cJ(365);
    const nJ = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      WJ = 41;

    function PJ(JJ) {
      return `bolder ${JJ}px 'Jetbrains Mono'`
    }

    function xJ(JJ) {
      return "object" === typeof JJ && null !== JJ
    }

    function FJ(JJ, ZJ) {
      const cJ = "number" === typeof JJ ? JJ : "string" === typeof JJ ? Number(JJ.replace("px", "")) : NaN;
      return Number.isFinite(cJ) && cJ > 0 ? cJ : ZJ
    }

    function iJ(JJ) {
      return xJ(JJ) ? JJ : void 0
    }

    function hJ(JJ) {
      const ZJ = "number" === typeof JJ ? eJ.z[JJ] : JJ;
      return "string" === typeof ZJ && Object.hasOwn(eJ.l, ZJ) ? eJ.l[ZJ] : void 0
    }

    function SJ(JJ, ZJ) {
      return "string" === typeof JJ ? JJ : xJ(JJ) ? "string" === typeof JJ.translationKey ? ZJ.translate(JJ.translationKey, JJ.params).map((JJ => "string" === typeof JJ ? JJ : JJ.icon)).join("") : "string" === typeof JJ.entityName ? ZJ.shownPlayerName(JJ.entityName) : "" : void 0 === JJ || null === JJ ? "" : String(JJ)
    }

    function RJ(JJ, ZJ, cJ, eJ) {
      if (!Array.isArray(JJ)) return [];
      const WJ = [];
      for (const CJ of JJ) {
        var PJ, hJ;
        if (xJ(CJ) && "chatTag" in CJ) {
          WJ.push({
            kind: "rank",
            rank: CJ
          });
          continue
        }
        if (xJ(CJ) && "icon" in CJ && !("mainRGB" in CJ)) {
          var RJ;
          WJ.push({
            kind: "icon",
            icon: String(CJ.icon),
            size: FJ(null === (RJ = iJ(CJ.style)) || void 0 === RJ ? void 0 : RJ.fontSize, nJ.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (xJ(CJ) && (0, sJ.xb)(CJ)) {
          WJ.push({
            kind: "text",
            text: "",
            size: ZJ,
            colour: eJ
          });
          continue
        }
        let JJ, tJ;
        xJ(CJ) && (0, sJ.vb)(CJ) ? (JJ = cJ.keyBindingText(String(CJ.action)), tJ = iJ(CJ.style)) : xJ(CJ) && "str" in CJ ? (JJ = CJ.str, tJ = iJ(CJ.style)) : JJ = CJ;
        const gJ = FJ(null === (PJ = tJ) || void 0 === PJ ? void 0 : PJ.fontSize, ZJ),
          pJ = null !== (hJ = (0, sJ.$b)(tJ)) && void 0 !== hJ ? hJ : eJ;
        if (xJ(JJ) && "string" === typeof JJ.translationKey) {
          const ZJ = cJ.translate(JJ.translationKey, JJ.params);
          if (ZJ.some((JJ => "string" !== typeof JJ))) {
            for (const JJ of ZJ) WJ.push("string" === typeof JJ ? {
              kind: "text",
              text: JJ,
              size: gJ,
              colour: pJ
            } : {
              kind: "icon",
              icon: JJ.icon,
              size: gJ
            });
            continue
          }
        }
        WJ.push({
          kind: "text",
          text: SJ(JJ, cJ),
          size: gJ,
          colour: pJ
        })
      }
      return WJ
    }

    function CJ(JJ) {
      return void 0 !== JJ && "rank" !== JJ.kind
    }

    function tJ(JJ, ZJ) {
      const cJ = CJ(JJ),
        eJ = CJ(ZJ);
      return void 0 === JJ && !eJ || !cJ && void 0 === ZJ ? 0 : cJ !== eJ ? .5 * nJ.HORIZONTAL_PADDING : 0
    }

    function gJ(JJ) {
      return "rank" === JJ.kind ? nJ.DEFAULT_FONT_SIZE : JJ.size
    }

    function pJ(JJ, ZJ, cJ) {
      return "icon" === JJ.kind ? JJ.size : "rank" === JJ.kind ? function(JJ, ZJ) {
        const cJ = ZJ.rankIcon(JJ.rank.icon);
        return cJ ? WJ * (cJ.width / cJ.height) : WJ
      }(JJ, cJ) + nJ.HORIZONTAL_PADDING : (cJ.glyphsShown(JJ.text), ZJ.font = PJ(JJ.size), ZJ.measureText(JJ.text).width)
    }

    function qJ(JJ, ZJ, cJ) {
      if (0 === JJ.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let eJ = 0;
      for (const nJ of JJ) eJ = Math.max(eJ, gJ(nJ));
      const sJ = [];
      let WJ = tJ(void 0, JJ[0]);
      for (let nJ = 0; nJ < JJ.length; nJ++) {
        const eJ = WJ;
        WJ += pJ(JJ[nJ], ZJ, cJ), WJ += tJ(JJ[nJ], JJ[nJ + 1]), sJ.push({
          x: eJ,
          width: WJ - eJ
        })
      }
      return {
        width: WJ,
        height: eJ + nJ.VERTICAL_PADDING,
        sizes: sJ
      }
    }

    function jJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      ZJ += tJ(void 0, JJ[0]);
      for (let PJ = 0; PJ < JJ.length; PJ++) {
        const xJ = IJ(JJ[PJ], ZJ, cJ, eJ, sJ, nJ, WJ);
        ZJ += 0 === xJ ? 0 : xJ + tJ(JJ[PJ], JJ[PJ + 1])
      }
    }

    function IJ(JJ, ZJ, cJ, eJ, sJ, xJ, FJ, iJ) {
      var hJ;
      if ("icon" === JJ.kind) {
        const eJ = xJ.iconImage(JJ.icon);
        return eJ && FJ.push({
          image: eJ,
          x: ZJ,
          y: cJ + nJ.VERTICAL_PADDING / 2,
          size: JJ.size
        }), JJ.size
      }
      if ("rank" === JJ.kind) {
        const PJ = null !== iJ && void 0 !== iJ ? iJ : pJ(JJ, sJ, xJ);
        return function(JJ, ZJ, cJ, eJ, sJ, PJ, xJ) {
          var FJ, iJ;
          const {
            rank: hJ
          } = JJ;
          PJ.fillStyle = hJ.mainRGB, PJ.fillRect(ZJ, cJ, eJ, sJ);
          const SJ = xJ.rankIcon(hJ.icon);
          if (!SJ) return;
          const RJ = WJ / SJ.height,
            CJ = ZJ + (eJ - SJ.width * RJ) / 2,
            tJ = cJ + (sJ - WJ) / 2,
            gJ = new Path2D(SJ.path),
            pJ = nJ.TEXT_SHADOW_WIDTH,
            qJ = (null === (FJ = hJ.nameTag) || void 0 === FJ ? void 0 : FJ.iconShadowRGB) || "black";
          for (const nJ of [-1, 1])
            for (const JJ of [-1, 1]) LJ(PJ, gJ, CJ + pJ * nJ, tJ + pJ * JJ, RJ, qJ);
          LJ(PJ, gJ, CJ, tJ, RJ, (null === (iJ = hJ.nameTag) || void 0 === iJ ? void 0 : iJ.iconRGB) || "white")
        }(JJ, ZJ, cJ, PJ, eJ, sJ, xJ), PJ
      }
      if (0 === JJ.text.length) return 0;
      const SJ = PJ(JJ.size);
      sJ.font = SJ;
      const RJ = null !== iJ && void 0 !== iJ ? iJ : sJ.measureText(JJ.text).width;
      return function(JJ, ZJ, cJ, eJ, sJ, WJ) {
        const PJ = nJ.TEXT_SHADOW_WIDTH;
        WJ.font = eJ, WJ.fillStyle = "black";
        for (const nJ of [-1, 1])
          for (const eJ of [-1, 1]) WJ.fillText(JJ, ZJ + PJ * nJ, cJ + PJ * eJ);
        WJ.fillStyle = sJ, WJ.fillText(JJ, ZJ, cJ)
      }(JJ.text, ZJ, cJ + eJ - nJ.VERTICAL_PADDING + 5, SJ, null !== (hJ = JJ.colour) && void 0 !== hJ ? hJ : "white", sJ), RJ
    }

    function wJ(JJ, ZJ) {
      for (const {
          image: cJ,
          x: eJ,
          y: sJ,
          size: nJ
        }
        of JJ) ZJ.imageSmoothingEnabled = !1, ZJ.drawImage(cJ, eJ, sJ, nJ, nJ)
    }

    function LJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      JJ.save(), JJ.translate(cJ, eJ), JJ.scale(sJ, sJ), JJ.fillStyle = nJ, JJ.fill(ZJ), JJ.restore()
    }
  },
  37758: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => fJ,
      e: () => ZZ,
      f: () => yJ,
      i: () => BJ,
      j: () => rJ,
      m: () => mJ,
      n: () => sZ,
      q: () => DJ,
      s: () => lJ
    });
    var eJ = cJ(5274),
      sJ = cJ(5298),
      nJ = cJ(35483),
      WJ = cJ(4588),
      PJ = cJ(4582),
      xJ = cJ(1416),
      FJ = cJ(37665),
      iJ = cJ(80),
      hJ = cJ(1294),
      SJ = cJ(37688),
      RJ = cJ(37761),
      CJ = cJ(37768),
      tJ = cJ(9455),
      gJ = cJ(8886),
      pJ = cJ(9061),
      qJ = cJ(9191),
      jJ = cJ(9330),
      IJ = cJ(9342);
    const wJ = {
      youtube: tJ.h,
      "person-military-pointing": gJ.e,
      sparkle: pJ.f,
      user: qJ.g,
      wrench: jJ.f,
      zap: IJ.f,
      ...SJ.c
    };

    function LJ(JJ) {
      const [ZJ, cJ, , , eJ] = JJ.icon;
      return {
        width: ZJ,
        height: cJ,
        path: "string" === typeof eJ ? eJ : eJ.join(" ")
      }
    }
    const AJ = new Map(Object.entries(wJ).map((JJ => {
      let [ZJ, cJ] = JJ;
      return [ZJ, LJ(cJ)]
    })));
    let bJ = !1;
    const EJ = new Set;
    var HJ = cJ(37780);
    const aJ = "Jetbrains Mono",
      vJ = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      zJ = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function QJ(JJ) {
      return JJ.split(",").map((JJ => {
        const [ZJ, cJ = ZJ] = JJ.slice(2).split("-");
        return [parseInt(ZJ, 16), parseInt(cJ, 16)]
      }))
    }
    const VJ = {
        latin: QJ(vJ),
        rest: QJ(zJ)
      },
      GJ = new RegExp(`[${VJ.rest.map((JJ=>{let[ZJ,cJ]=JJ;return`\\u{${ZJ.toString(16)}}-\\u{${cJ.toString(16)}}`})).join("")}]`, "u");

    function kJ(JJ) {
      return ZJ => {
        console.warn(`[bloxd-wasm-client] the text font's ${JJ} file did not load`, ZJ)
      }
    }
    const dJ = 397,
      MJ = 1,
      YJ = {
        translate: JJ => [JJ],
        keyBindingText: JJ => JJ,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let uJ = null,
      OJ = 0,
      KJ = "none";

    function lJ() {
      return OJ
    }
    const NJ = new Set;

    function yJ(JJ) {
      return NJ.add(JJ), () => {
        NJ.delete(JJ)
      }
    }

    function DJ() {
      OJ++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? KJ = "all" : "none" === KJ && (KJ = "notBoards");
      for (const JJ of NJ) JJ()
    }(0, SJ.j)((() => {
      DJ(!1)
    })), (0, xJ.u)((() => {
      (function() {
        const JJ = bJ;
        return bJ = !1, JJ
      })() && DJ(!1)
    }));
    const BJ = new class {
      constructor(JJ) {
        this.loaded = JJ, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(aJ, `url(${(0,HJ.c)()}) format("woff2")`, {
            unicodeRange: vJ
          }).load().then((JJ => {
            document.fonts.add(JJ), this.loaded()
          }), kJ("Latin"));
          const JJ = new FontFace(aJ, `url(${(0,HJ.e)()}) format("woff2")`, {
            unicodeRange: zJ,
            display: "swap"
          });
          document.fonts.add(JJ), JJ.loaded.then((() => {
            this.loaded()
          }), kJ("rest")), this.rest = JJ, this.restWanted && JJ.load()
        }
        return this.latin
      }
      loadRest() {
        var JJ;
        this.restWanted || (this.restWanted = !0, null === (JJ = this.rest) || void 0 === JJ || JJ.load())
      }
      async untilLoadedFor(JJ) {
        await this.load(), this.loadFor(JJ), await document.fonts.load(`16px '${aJ}'`, JJ).catch((ZJ => {
          console.warn("[bloxd-wasm-client] the text font did not load for", JJ, ZJ)
        }))
      }
      loadFor(JJ) {
        !this.restWanted && GJ.test(JJ) && this.loadRest()
      }
    }(DJ);

    function rJ(JJ) {
      Object.assign(YJ, JJ), YJ.loadsFontRest && BJ.loadRest(), DJ(!1)
    }

    function mJ(JJ) {
      JJ !== uJ && (uJ = JJ, DJ())
    }

    function fJ(JJ) {
      if ("none" === KJ || null === JJ) return;
      JJ(dJ, "all" === KJ ? 0 : MJ, new Uint8Array(0)) && (KJ = "none")
    }
    const XJ = new Map,
      UJ = new Map;

    function TJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = cJ ? `${JJ}#${cJ.join(",")}` : JJ,
        nJ = XJ.get(sJ);
      if (nJ) return nJ.image;
      const WJ = {
        image: null !== (eJ = UJ.get(sJ)) && void 0 !== eJ ? eJ : null
      };
      return XJ.set(sJ, WJ), ZJ().then((async JJ => {
        if (null === JJ) return null;
        const ZJ = new Image;
        ZJ.crossOrigin = "anonymous", ZJ.src = JJ, await ZJ.decode();
        const eJ = await createImageBitmap(ZJ);
        if (!cJ) return eJ;
        try {
          return function(JJ, ZJ) {
            let [cJ, eJ, sJ] = ZJ;
            const nJ = (0, FJ.c)(JJ.width, JJ.height),
              {
                canvas: WJ
              } = nJ;
            return nJ.drawImage(JJ, 0, 0), nJ.globalCompositeOperation = "multiply", nJ.fillStyle = `rgb(${cJ}, ${eJ}, ${sJ})`, nJ.fillRect(0, 0, WJ.width, WJ.height), nJ.globalCompositeOperation = "destination-in", nJ.drawImage(JJ, 0, 0), WJ
          }(eJ, cJ)
        } finally {
          eJ.close()
        }
      })).then((JJ => {
        XJ.get(sJ) === WJ && UJ.delete(sJ), JJ !== WJ.image && (WJ.image = JJ, DJ(!1))
      }), (ZJ => {
        console.warn(`[bloxd-wasm-client] text icon ${JJ} did not load`, ZJ), XJ.get(sJ) === WJ && (XJ.delete(sJ), UJ.delete(sJ), null !== WJ.image && DJ(!1))
      })), WJ.image
    }(0, RJ.c)((() => {
      UJ.clear();
      for (const [JJ, {
          image: ZJ
        }] of XJ) null !== ZJ && UJ.set(JJ, ZJ);
      XJ.clear(), DJ(!1)
    }));
    const oJ = new Set(eJ.c),
      JZ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function ZZ() {
      (0, CJ.g)().catch((() => {}))
    }

    function cZ(JJ) {
      return oJ.has(JJ) ? TJ(`icon:${JJ}`, (async () => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (0, RJ.i)()) || void 0 === cJ ? void 0 : cJ.textureUrl(JJ)) && void 0 !== ZJ ? ZJ : (await (0, CJ.e)()).ingameIconUrl(JJ)
      })) : null
    }
    let eZ = "unasked";
    const sZ = {
      get canSeeRealPlayerNames() {
        return iJ.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return iJ.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return uJ
      },
      shownPlayerName: JJ => (0, hJ.f)(JJ, YJ.hiddenNames),
      translate: (JJ, ZJ) => {
        const cJ = "object" === typeof ZJ && null !== ZJ ? ZJ : void 0;
        return YJ.translate(JJ, (0, hJ.h)(cJ, YJ.hiddenNames))
      },
      keyBindingText: JJ => YJ.keyBindingText(JJ),
      isFriend: JJ => YJ.isFriend(JJ, YJ.hiddenNames),
      iconImage: function(JJ) {
        if (oJ.has(JJ)) return cZ(JJ);
        if ("unasked" === eZ && (eZ = "loading", (0, PJ.e)().then((() => {
            eZ = "in", DJ(!1)
          }), (JJ => {
            eZ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", JJ)
          }))), "in" !== eZ) return null;
        const ZJ = (0, WJ.d)(JJ),
          cJ = void 0 === ZJ ? void 0 : (0, nJ.itemTypeNameOf)(ZJ);
        if ("Gun" === cJ) return null;
        const eJ = (0, PJ.d)(JJ),
          xJ = void 0 !== cJ && JZ.has(cJ);
        if (xJ && void 0 === eJ) return null;
        const FJ = void 0 !== ZJ && "GrayscaleArmour" === (0, nJ.itemTypeOf)(ZJ) || Object.hasOwn(sJ.c, JJ),
          iJ = null !== eJ && void 0 !== eJ ? eJ : JJ;
        return TJ(xJ ? `block:${iJ}` : `item:${iJ}`, (async () => {
          var JJ, ZJ;
          const cJ = (0, RJ.i)(),
            eJ = await (0, CJ.g)();
          return null !== (JJ = null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.textureUrl(iJ)) && void 0 !== ZJ ? ZJ : eJ.itemSpriteUrl(iJ)) && void 0 !== JJ ? JJ : xJ ? null : eJ.notFoundUrl()
        }), FJ ? (0, sJ.d)(JJ) : void 0)
      },
      effectImage: cZ,
      rankIcon: function(JJ) {
        const ZJ = AJ.get(JJ);
        if (ZJ) return ZJ;
        const cJ = (0, xJ.e)(JJ, (0, xJ.k)(JJ));
        if (!cJ) return (0, xJ.h)("brands") && (0, xJ.h)("solid") ? EJ.has(JJ) || (EJ.add(JJ), console.warn(`[bloxd-wasm-client] unknown rank icon "${JJ}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : bJ = !0, null;
        const eJ = LJ(cJ);
        return AJ.set(JJ, eJ), eJ
      },
      glyphsShown: JJ => {
        BJ.loadFor(JJ)
      }
    }
  },
  37780: (JJ, ZJ, cJ) => {
    function eJ() {
      return cJ(37786)
    }

    function sJ() {
      return cJ(37790)
    }

    function nJ(JJ) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(JJ)
    }
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => eJ,
      e: () => sJ
    })
  },
  37786: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37790: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);