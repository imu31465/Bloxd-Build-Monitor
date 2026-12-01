export const id = 185;
export const ids = [185];
export const modules = {
  10271: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => ge,
      f: () => Ke,
      g: () => Ue,
      j: () => Fe,
      k: () => ie
    });
    var Be = Pe(26),
      fe = Pe(2359),
      Ee = Pe(1661),
      Ne = Pe(1646);
    const Qe = ee => {
        var Me, Pe;
        return (0, Ne.j)() && null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getGlyphForNoaAction(ee)) && void 0 !== Me ? Me : null
      },
      Fe = "controllerGlyph:",
      ge = ee => {
        var Me, Pe;
        return null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getPadGlyphIconName(ee)) && void 0 !== Me ? Me : `${Fe}xbox/${ee}`
      },
      Ue = ee => ee.startsWith(Fe),
      Ke = ee => {
        var Me, Pe;
        return Ue(ee) && null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getPadGlyphIconUrl(ee)) && void 0 !== Me ? Me : null
      },
      ke = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ne.c, fe.f, fe.b],
      ie = ee => {
        const Me = ke.map((Me => Be.i.subscribe(Me, ee)));
        return () => {
          for (const ee of Me) Be.i.unsubscribe(ee)
        }
      }
  },
  43910: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie,
      h: () => ge,
      l: () => Ke,
      p: () => Ue,
      r: () => ke
    });
    var Be = Pe(1394),
      fe = Pe(3248),
      Ee = Pe(39635),
      Ne = Pe(40002);
    class Qe {
      constructor(ee, Me) {
        this.pose = ee, this.nodes = void 0, this.nodes = ee.boneNames.map((ee => Me.get(ee)))
      }
      write(ee) {
        this.pose.pose(ee), (0, Ne.r)(this.pose, this.nodes)
      }
    }

    function Fe(ee) {
      ee.unfreezeWorldMatrix();
      for (const Me of ee.getChildren()) Fe(Me)
    }
    async function ge(ee, Me, Pe, Be) {
      let {
        keepTransforms: fe,
        backFaceCulling: Ne
      } = Be;
      const Qe = await (0, Ee.k)(Me, ee),
        ge = (0, Ee.e)(null !== Pe && void 0 !== Pe ? Pe : Me, ee, void 0, Ne);
      (0, Ee.m)(Qe, ge, {
        keepTransforms: fe,
        backFaceCulling: Ne,
        onProcessedMesh: Me => {
          ee.JEe(Me, !1), Me.isVisible = !1
        }
      });
      for (const Ee of Qe.rootNodes) Fe(Ee);
      return Qe
    }

    function Ue(ee, Me) {
      for (const Pe of [ee, ...ee.getChildMeshes()]) "isVisible" in Pe && (Pe.isVisible = Me)
    }

    function Ke(ee) {
      const Me = new Map;
      for (const Pe of ee.getNodes()) Me.set(Pe.name, Pe);
      return Me
    }

    function ke(ee, Me, Pe, Be) {
      Ue(ee, !0), (0, Ee.q)(ee, Me.overlayColour), Pe.attachTransformNode(ee, Be, Pe.getNamedNode(Be, Me.destNode))
    }
    class ie {
      constructor(ee, Me, Pe) {
        this.PO = ee, this.thinInstMgr = Me, this.jW = Pe, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ee, Me, Pe) {
        const Be = (0, Ee.i)(ee, Me);
        return Be in this.modelCache || (this.modelCache[Be] = (async () => {
          try {
            const Be = Ke(await ge(this.PO, ee, Me, {
                keepTransforms: void 0 !== Pe,
                backFaceCulling: !1
              })),
              fe = void 0 === Pe ? null : (0, Ne.n)(Pe, (ee => {
                const Me = Be.get(ee);
                return Me ? (0, Ne.j)(Me) : null
              }));
            return {
              nodesByName: Be,
              bones: null === fe ? null : new Qe(fe, Be)
            }
          } catch (fe) {
            throw delete this.modelCache[Be], console.error(`Failed to load preview attachment ${Be}:`, fe), fe
          }
        })()), this.modelCache[Be]
      }
      async update(ee, Me) {
        var Pe;
        const {
          thinInstMgr: Ee,
          jW: Ne
        } = this;
        this.cosmeticNames[ee] = Me;
        const Qe = this.attachmentsByType[ee];
        if (Qe)
          for (const {
              mesh: fe,
              destNode: ge,
              bones: Ke
            }
            of Qe) {
            null !== Ke && (0, Be.fb)(this.shownBones, Ke), Ue(fe, !1);
            const ee = Ee.getNamedNode(Ne, ge);
            Ee.detachTransformNodeIfFound(fe, Ne, ee)
          }
        this.attachmentsByType[ee] = [];
        const Fe = (0, fe.p)(ee, Me);
        if (null !== Fe && void 0 !== Fe && null !== (Pe = Fe.attachments) && void 0 !== Pe && Pe.length)
          for (const Be of Fe.attachments) {
            let Pe;
            try {
              Pe = await this.loadModel(Be.modelGlb, Be.texture, Be.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ee] !== Me) return;
            const fe = Pe.nodesByName.get(Be.modelNode);
            fe ? (ke(fe, Be, Ee, Ne), this.attachmentsByType[ee].push({
              mesh: fe,
              destNode: Be.destNode,
              bones: Pe.bones
            }), null !== Pe.bones && this.shownBones.push(Pe.bones)) : console.error(`Preview attachment node ${Be.modelNode} not found in ${Be.modelGlb}`)
          }
      }
      writePoses(ee) {
        for (const Me of this.shownBones) Me.write(ee)
      }
    }
  },
  43973: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      openCharacterPreview: () => vM
    });
    var Be = Pe(40615),
      fe = Pe(2595),
      Ee = Pe(651),
      Ne = Pe(39621),
      Qe = Pe(3252),
      Fe = Pe(39608),
      ge = Pe(42842),
      Ue = Pe(43098),
      Ke = Pe(43885),
      ke = Pe(39545),
      ie = Pe(43255),
      de = Pe(39666),
      me = Pe(43273),
      Oe = Pe(43932),
      Re = Pe(39537),
      ue = Pe(43910),
      Ze = Pe(43903),
      Se = Pe(39734),
      re = Pe(41337),
      Ie = Pe(41714),
      De = Pe(41743),
      be = Pe(41747),
      ve = Pe(41717),
      ne = Pe(4601),
      Ae = Pe(40002);
    const ae = [0, 1, 0];
    class oe {
      constructor(ee) {
        this.node = ee, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Me of ee.getChildTransformNodes()) this.nodesByName.set(Me.name, Me), this.rests.set(Me.name, (0, Ae.j)(Me))
      }
      play(ee, Me) {
        const Pe = this.clip(ee);
        Pe && (Pe.pose.pose(Me), (0, Ae.r)(Pe.pose, Pe.nodes))
      }
      clip(ee) {
        let Me = this.clips.get(ee);
        if (void 0 === Me) {
          const Pe = (0, Ae.n)(ee, (ee => {
            var Me;
            return null !== (Me = this.rests.get(ee)) && void 0 !== Me ? Me : null
          }));
          Me = Pe && {
            pose: Pe,
            nodes: Pe.boneNames.map((ee => this.nodesByName.get(ee)))
          }, this.clips.set(ee, Me)
        }
        return Me
      }
    }

    function we(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new ke.qd(ee[0] * Me, ee[1] * Me, ee[2] * Me)
    }
    class Je {
      constructor(ee, Me) {
        this.PO = ee, this.scale = Me, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ee) {
        var Me;
        this.petName = ee, null === (Me = this.shownPet) || void 0 === Me || Me.node.qD(!1), this.shownPet = null;
        const Pe = (0, Ie.j)(ee);
        if (!Pe) return;
        let Be;
        try {
          Be = await this.petNode(Pe.model)
        } catch {
          return
        }
        this.petName === ee && (Be.node.qD(!0), this.shownPet = Be)
      }
      setAura(ee) {
        const Me = (0, Ie.h)(ee);
        return ee === this.auraName && Me === this.auraTuning || (this.auraName = ee, this.auraTuning = Me, this.auraDrawn = this.showAura(ee, Me)), this.auraDrawn
      }
      async showAura(ee, Me) {
        var Pe, Be, fe;
        const Ee = ++this.auraSeq;
        if (null === (Pe = this.aura) || void 0 === Pe || Pe.dispose(!1), this.aura = null, !Me) return;
        const Ne = await (0, re.g)().catch((Me => (console.error(`Couldn't load the preview's particles for ${ee}:`, Me), null)));
        if (!Ne || Ee !== this.auraSeq) return;
        const {
          scale: Qe
        } = this, {
          opts: Fe,
          half: ge
        } = (0, be.d)(Me), Ue = Ne(this.PO, `aura|${ee}`, Fe.TK), Ke = this.particleTexture(Me.particles.texture);
        Ue.texture = Ke, (0, ve.c)(Ue, {
          ...Fe,
          minSize: Fe.minSize * Qe,
          maxSize: Fe.maxSize * Qe,
          minEmitPower: Fe.minEmitPower * Qe,
          maxEmitPower: Fe.maxEmitPower * Qe,
          gravity: Fe.gravity && [Fe.gravity[0] * Qe, Fe.gravity[1] * Qe, Fe.gravity[2] * Qe]
        }), Ue.emitRate = Fe.emitRate, Ue.createBoxEmitter(we(null !== (Be = Fe.dir1) && void 0 !== Be ? Be : ae), we(null !== (fe = Fe.dir2) && void 0 !== fe ? fe : ae), we(ge, -Qe), we(ge, Qe));
        const [ie, de, me] = Me.offset;
        Ue.emitter = new ke.qd(ie * Qe, (de - 1) * Qe, me * Qe), Ue.start(), this.aura = Ue;
        const Oe = Ke.mirror;
        Oe.isReady() || Oe.loadingError || await new Promise((Me => {
          Oe.onLoadObservable.addOnce((() => {
            Me()
          })), Oe.getInternalTexture().onErrorObservable.addOnce((Pe => {
            let {
              message: Be
            } = Pe;
            console.error(`Preview aura ${ee}'s texture failed to load: ${Be}`), Me()
          }))
        }))
      }
      writePose(ee) {
        var Me;
        if (!this.shownPet) return;
        const Pe = (0, Ie.j)(this.petName),
          {
            scale: Be
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Pe);
        const [fe, Ee, Ne] = Pe.followOffset, {
          node: Qe
        } = this.shownPet;
        Qe.position.set(fe * Be, (Ee + (0, De.g)(Pe, ee) - 1) * Be, Ne * Be), Qe.rotation.y = Pe.yawOffset, Qe.uK.XMe(Pe.scale * Be), null !== (Me = Pe.clips) && void 0 !== Me && Me.fly && this.shownPet.play(Pe.clips.fly, ee)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ee, Me) {
        var Pe, Be, fe;
        const {
          node: Ee
        } = ee;
        Ee.position.XMe(0), Ee.rotation.y = Me.yawOffset, Ee.uK.XMe(1);
        const Ne = null !== (Pe = null === (Be = Me.clips) || void 0 === Be ? void 0 : Be.perch) && void 0 !== Pe ? Pe : null === (fe = Me.clips) || void 0 === fe ? void 0 : fe.fly;
        Ne && ee.play(Ne, 0);
        const {
          min: Qe,
          max: Fe
        } = Ee.getHierarchyBoundingVectors(!0), ge = 2 * this.scale / (Fe.y - Qe.y);
        Ee.uK.XMe(ge), Ee.position.set(-(Qe.x + Fe.x) / 2 * ge, -(Qe.y + Fe.y) / 2 * ge, -(Qe.z + Fe.z) / 2 * ge)
      }
      petNode(ee) {
        let Me = this.petNodes.get(ee);
        return Me || (Me = (0, ue.h)(this.PO, ee, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Me => {
          const Pe = new Ze.e(`pet|${ee}`, this.PO);
          Pe.qD(!1);
          for (const ee of Me.rootNodes) ee.parent = Pe, (0, ue.p)(ee, !0);
          return new oe(Pe)
        }), (Me => {
          throw this.petNodes.delete(ee), console.error(`Failed to load preview pet ${ee}:`, Me), Me
        })), this.petNodes.set(ee, Me)), Me
      }
      particleTexture(ee) {
        let Me = this.particleTextures.get(ee);
        return Me || (Me = (0, Se.m)(this.PO, (0, ne.h)(ee)), this.particleTextures.set(ee, Me)), Me
      }
    }
    var Xe = Pe(43411),
      le = Pe(43423),
      Ge = Pe(43442);

    function Ve(ee) {
      const Me = [],
        Pe = [],
        Be = [],
        fe = [],
        Ee = void 0 !== ee.width ? ee.width : void 0 !== ee.size ? ee.size : 1,
        Ne = void 0 !== ee.height ? ee.height : void 0 !== ee.size ? ee.size : 1,
        Qe = 0 === ee.sideOrientation ? 0 : ee.sideOrientation || le.c.DEFAULTSIDE,
        Fe = Ee / 2,
        ge = Ne / 2;
      Pe.push(-Fe, -ge, 0), Be.push(0, 0, -1), fe.push(0, Ge.e ? 1 : 0), Pe.push(Fe, -ge, 0), Be.push(0, 0, -1), fe.push(1, Ge.e ? 1 : 0), Pe.push(Fe, ge, 0), Be.push(0, 0, -1), fe.push(1, Ge.e ? 0 : 1), Pe.push(-Fe, ge, 0), Be.push(0, 0, -1), fe.push(0, Ge.e ? 0 : 1), Me.push(0), Me.push(1), Me.push(2), Me.push(0), Me.push(2), Me.push(3), le.c._ComputeSides(Qe, Pe, Me, Be, fe, ee.frontUVs, ee.backUVs);
      const Ue = new le.c;
      return Ue.indices = Me, Ue.positions = Pe, Ue.normals = Be, Ue.uvs = fe, Ue
    }

    function ye(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Be = new Xe.c(ee, Pe);
      Me.sideOrientation = Xe.c._GetDefaultSideOrientation(Me.sideOrientation), Be._originalBuilderSideOrientation = Me.sideOrientation;
      return Ve(Me).applyToMesh(Be, Me.updatable), Me.sourcePlane && (Be.translate(Me.sourcePlane.normal, -Me.sourcePlane.d), Be.setDirection(Me.sourcePlane.normal.scale(-1))), Be
    }
    let Le = !1;
    Le || (Le = !0, le.c.CreatePlane = Ve, Xe.c.CreatePlane = (ee, Me, Pe, Be, fe) => ye(ee, {
      size: Me,
      width: Me,
      height: Me,
      sideOrientation: fe,
      updatable: Be
    }, Pe));
    var Ce = Pe(43964),
      We = Pe(43953),
      Ye = Pe(38433),
      Te = Pe(38454),
      xe = Pe(38531),
      He = Pe(41454),
      qe = Pe(41471),
      ze = Pe(41457);
    class pe {
      constructor(ee, Me) {
        this.scale = Me, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Ce.d("previewNametag", this.canvas, ee, !1, Oe.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Pe = new me.StandardMaterial("previewNametag", ee);
        Pe.diffuseTexture = this.texture, Pe.useAlphaFromDiffuseTexture = !0, Pe.emissiveColor = de.Color3.White(), Pe.disableLighting = !0, this.plane = ye("previewNametag", {
          size: 1
        }, ee), this.plane.material = Pe, this.plane.billboardMode = We.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = ze.b, this.plane.fO = !1, this.plane.qD(!1)
      }
      set(ee) {
        var Me;
        if (ee !== this.shown) {
          if (this.shown = ee, null === (Me = this.stopRedrawing) || void 0 === Me || Me.call(this), this.stopRedrawing = null, null === ee || void 0 === ee || !ee.name) return this.heightPx = 0, void this.plane.qD(!1);
          xe.m.untilLoadedFor(ee.name).then((() => {
            this.shown === ee && (this.draw(ee), this.stopRedrawing = (0, xe.k)((() => {
              this.draw(ee)
            })))
          }))
        }
      }
      update(ee, Me) {
        if (0 === this.heightPx) return;
        const Pe = -this.scale,
          Be = qe.d + Me,
          fe = Be * this.scale + Pe,
          Ee = ee.position,
          Ne = Math.hypot(Ee.x, Ee.y - fe, Ee.z) / this.scale,
          Qe = 2 * Ne * Math.tan(ee.fov / 2) * ee.xd().getAspectRatio(ee),
          Fe = Math.min((0, qe.g)(Ne), .9 * Qe / (He.b.TEXT_PLANE_RATIO * this.widthPx)),
          ge = Fe * He.b.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, Pe + (Be + .5 * ge - .05) * this.scale, 0);
        const Ue = Fe * He.b.TEXT_PLANE_RATIO * this.scale;
        this.plane.uK.set(Ue * this.widthPx, Ue * this.heightPx, 1)
      }
      draw(ee) {
        const Me = (0, Ye.d)(this.canvas),
          Pe = (0, Te.d)({
            name: ee.name,
            ranks: ee.ranks,
            colour: ee.nameColour,
            mesh: !0
          }, Me, xe.q);
        if (null === Pe) return this.heightPx = 0, void this.plane.qD(!1);
        this.texture.scaleTo(Math.ceil(2 * Pe.width), Math.ceil(2 * Pe.height)), Me.scale(2, 2), Pe.draw(Me), this.texture.update(), this.widthPx = Pe.width, this.heightPx = Pe.height, this.plane.qD(!0)
      }
    }
    var ce = Pe(228),
      je = Pe(41745);
    const se = qe.d - .05;
    class he {
      constructor(ee, Me, Pe) {
        this.camera = ee, this.scale = Me, this.pitch = Pe, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ee, Me) {
        this.worn.set(ee, Me), this.raise()
      }
      setFits(ee) {
        this.fits = ee, this.raise()
      }
      orbit(ee) {
        this.raiseTo(0), ee(), this.raise()
      }
      raise() {
        let ee = 0;
        for (const [Pe, Be] of this.worn) {
          var Me;
          ee = Math.max(ee, null !== (Me = (0, ce.c)(je.e[Pe], Be)) && void 0 !== Me ? Me : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ee / 64 + .1 - se) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ee) {
        const {
          fov: Me
        } = this.camera, Pe = this.pitch, Be = ee => Math.cos(Pe) + Math.sin(Pe) * Math.tan(Pe - Math.PI / 2 + ee), fe = (ee - this.applied) / (Be(Me / 2) - Be(-Me / 2));
        this.camera.radius += fe, this.camera.target.y -= fe * Be(-Me / 2), this.applied = ee
      }
    }
    var te = Pe(39631),
      eM = (Pe(43913), Pe(43497), Pe(43916), Pe(36202)),
      MM = Pe(38424),
      PM = Pe(43978);
    let BM, fM, EM, NM, QM, FM, gM, UM, KM, kM, iM, dM, mM;
    const OM = 8.33,
      RM = document.createElement("canvas");
    async function uM() {
      await new Promise((ee => {
        setTimeout((() => {
          ee()
        }), 100)
      }))
    }
    RM.classList.add("CharCustomisationPreviewCanvas");
    const ZM = {};

    function SM(ee, Me) {
      if (!NM) return;
      const Ne = (0, fe.h)();
      if (Ne.Wy(!1), Be.e.Player.meshApi.updatePlayerCosmetic(Ne.rW, gM, ee, Me, !0), dM.wear(ee, Me), "cape" === ee)
        if (Me === Ee.d) QM.qD(!1);
        else {
          QM.qD(!0);
          QM.material.diffuseTexture = new Oe.d(Pe(41399)(`./cape_${Me}.png`), QM.oW(), {
            invertY: !1,
            samplingMode: Oe.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === ee ? ZM.pet = kM.setPet(Me) : "aura" === ee ? ZM.aura = kM.setAura(Me) : ZM[ee] = KM.update(ee, Me)
    }

    function rM(ee, Me) {
      const [Pe, Be] = (0, MM.d)(ee, Me, window.devicePixelRatio);
      BM.setSize(Math.max(Pe, Math.floor(ee)), Math.max(Be, Math.floor(Me)))
    }
    let IM = 0;
    class DM {
      constructor(ee, Me) {
        var Pe;
        this.framing = Me, this.ready = mM, this.dev = {
          canvas: () => RM,
          captureFrame: ee => (0, PM.b)((() => this.closed ? null : RM), (ee => {
            const Me = EM.onAfterRenderObservable.addOnce(ee);
            return () => {
              EM.onAfterRenderObservable.remove(Me)
            }
          }), ee),
          isolateHead(ee) {
            const Me = FM.getNodeNames(gM);
            for (let Pe = 0; Pe < Me.length; Pe++) "HeadMesh" !== Me[Pe] && "__root__" !== Me[Pe] && "TorsoNode" !== Me[Pe] && FM.setNodeEnabled(gM, Pe, !1);
            if (ee) {
              const ee = FM.getNamedNode(gM, "HeadMesh");
              FM.setNodeDisableColorWrite(gM, ee, !0, (ee => {
                const Me = new me.StandardMaterial(`${ee.name}_depthOnly`, ee.oW());
                return Me.disableColorWrite = !0, Me
              }))
            }
            FM.setPosition(gM, 0, -12, 0), iM.set(null), SM("pet", "pet_none"), SM("aura", "aura_none")
          },
          fitOutfit: ee => {
            dM.setFits(ee && "player" === this.framing)
          },
          isolatePet() {
            const ee = FM.getNodeNames(gM).length;
            for (let Me = 0; Me < ee; Me++) FM.setNodeEnabled(gM, Me, !1);
            QM.qD(!1), SM("aura", "aura_none"), iM.set(null), kM.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Pe = iM) || void 0 === Pe || Pe.set(null);
        const Be = ee.getBoundingClientRect();
        rM(Be.width, Be.height), IM++, BM.stopRenderLoop(), BM.runRenderLoop((() => {
          var ee, Me, Pe, Be;
          null === (ee = UM) || void 0 === ee || ee.render(BM.getDeltaTime());
          const fe = performance.now() / 1e3;
          null === (Me = KM) || void 0 === Me || Me.writePoses(fe), null === (Pe = kM) || void 0 === Pe || Pe.writePose(fe), null === (Be = iM) || void 0 === Be || Be.update(fM, dM.rise), EM.render()
        }))
      }
      isReady() {
        return !!NM
      }
      setCosmetic(ee, Me) {
        SM(ee, Me)
      }
      setNametag(ee) {
        var Me;
        null === (Me = iM) || void 0 === Me || Me.set(ee)
      }
      playEmote(ee) {
        if (!UM) return;
        if (!ee) return void UM.stopAnimation(Fe.g.Emote);
        const Me = (0, Ne.h)((0, Qe.f)(ee).animation);
        UM.startAnimation(Me, Fe.g.Emote, 0, Qe.c)
      }
      async untilDrawn(ee) {
        if (await uM(), "cape" === ee && QM) {
          const ee = QM.material,
            Me = null === ee || void 0 === ee ? void 0 : ee.diffuseTexture;
          Me && !Me.isReady() && (await new Promise((ee => {
            Me.onLoadObservable.addOnce((() => {
              ee()
            }))
          })), await uM())
        }
        ZM[ee] && (await ZM[ee], await uM()), await EM.whenReadyAsync(), await new Promise((ee => {
          EM.onAfterRenderObservable.addOnce((() => {
            ee()
          }))
        }))
      }
      setOrbit(ee) {
        bM(ee)
      }
      resetCamera() {
        fM.inertialAlphaOffset = 0, fM.inertialBetaOffset = 0, fM.inertialRadiusOffset = 0, dM.setFits("player" === this.framing), bM(eM.e[this.framing])
      }
      resize(ee, Me) {
        rM(ee, Me)
      }
      close() {
        var ee;
        this.closed || (this.closed = !0, IM--, 0 === IM && (BM.stopRenderLoop(), null === (ee = iM) || void 0 === ee || ee.set(null)))
      }
    }

    function bM(ee) {
      let {
        yaw: Me,
        pitch: Pe,
        radius: Be,
        target: fe
      } = ee;
      dM.orbit((() => {
        fM.alpha = Me, fM.beta = Pe, Be && (fM.radius = Be), fe && fM.target.set(fe[0], fe[1], fe[2])
      }))
    }

    function vM(ee, Me) {
      return ee.appendChild(RM), BM || function() {
        BM = new ge.c(RM, !0, {
          preserveDrawingBuffer: !0
        });
        const ee = (0, fe.h)();
        BM.XEe = ee.SK.engine.XEe, EM = new Ue.d(BM), EM.clearColor = new de.d(0, 0, 0, 0), EM.ambientColor = new de.Color3(1, 1, 1), fM = new Ke.c("fR", 0, 0, 1, ke.qd.Zero(), EM), fM.attachControl(RM, !0), fM.panningSensibility = 0, dM = new he(fM, OM, eM.e.player.pitch), mM = (0, Be.s)("Player", EM, !0).then((Me => {
          NM = Me.meshApi, QM = Me.capeMesh, FM = ee.SK.cW, gM = (0, Be.h)("Player", OM, !0, !0), FM.setPosition(gM, 0, -OM, 0);
          const Pe = FM.getNamedNode(gM, "BodyMesh");
          FM.attachTransformNode(QM, gM, Pe), FM.set(gM, "aOpacity", 1), FM.xY(gM, "aOpacity", 1), KM = new ue.d(EM, FM, gM), kM = new Je(EM, OM), iM = new pe(EM, OM), UM = new Re.AnimatorState, UM.Ik = ee, UM.thinInstMgr = FM, UM.jW = gM, UM.Tfe = FM.EEe(gM, 0), UM.modelLifeformType = "Player", UM.nodeNameAliases = (0, te.e)("Player").nodeNameAliases;
          const fe = QM.TY().boundingBox;
          QM.position.y = ((24 - fe.maximum.y + fe.minimum.y) / 2 - 1 / 32) / OM, QM.position.z = -1 / OM, QM.rotationQuaternion = null;
          const Ee = Math.PI / 18,
            Ne = fe.maximum.y / OM;
          QM.rotation.x = Ee;
          const Qe = Math.cos(Ee),
            Fe = Math.sin(Ee);
          QM.position.y += Ne * (1 - Qe) + 0 * Fe, QM.position.z -= Ne * Fe + 0 * (1 - Qe);
          const ge = new me.StandardMaterial("capeMaterial", QM.oW());
          QM.material = ge;
          const Ue = new de.Color3(1, 1, 1);
          ge.diffuseColor = new de.Color3, ge.specularColor = new de.Color3, ge.emissiveColor = new de.Color3, ge.ambientColor = new de.Color3, Ue.scaleToRef(.43, ge.diffuseColor), Ue.scaleToRef(1.75, ge.ambientColor), ge.freeze();
          const Ke = new ie.e("light", new ke.qd(-.1, 1, -.3), EM);
          Ke.diffuse = new de.Color3(1, 1, 1), Ke.specular = new de.Color3(1, 1, 1), Ke.groundColor = new de.Color3(.5, .5, .5)
        }))
      }(), new DM(ee, Me)
    }
  },
  43916: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CapeMaterialPlugin: () => Se,
      HueTintMaterialPlugin: () => re,
      LifeformMaterialPlugin: () => Ie,
      OverlayMaterialPlugin: () => De
    });
    var Be = Pe(43922),
      fe = Pe(40521);
    class Ee extends((0, Be.f)(fe.c)) {}(0, Be.j)(fe.c, Ee);
    var Ne = Pe(39780);
    class Qe extends((0, Be.f)(Ne.f)) {}(0, Be.j)(Ne.f, Qe);
    var Fe = Pe(40331);
    class ge extends((0, Be.f)(Fe.h)) {}(0, Be.j)(Fe.h, ge);
    var Ue = Pe(39804),
      Ke = Pe(43273),
      ke = Pe(39795);
    class ie extends((0, Be.f)(ke.h)) {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe), (0, Ue.g)(ee)
      }
      dispose(ee) {
        (0, Ue.i)(this._material), super.dispose(ee)
      }
    }(0, Be.j)(ke.h, ie), (0, ke.k)({
      disableUnusedSpecularTerm: Be.e,
      isLightingDisabled: ee => ee instanceof Ke.StandardMaterial && ee.disableLighting
    });
    var de = Pe(41295);
    class me extends((0, Be.f)(de.e)) {}(0, Be.j)(de.e, me);
    var Oe = Pe(41396),
      Re = Pe(39679),
      ue = Pe(40653),
      Ze = Pe(39792);
    class Se extends((0, Be.f)(Oe.c)) {}(0, Be.j)(Oe.c, Se);
    class re extends((0, Be.f)(Re.e)) {}(0, Be.j)(Re.e, re);
    class Ie extends((0, Be.f)(ue.o)) {}(0, Be.j)(ue.o, Ie);
    class De extends((0, Be.f)(Ze.c)) {}(0, Be.j)(Ze.c, De)
  },
  38548: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      h: () => Ne
    });
    var Be = Pe(4743);
    let fe = null,
      Ee = null;

    function Ne() {
      return Ee ??= Pe.e(257).then((() => Pe(38405))).then((ee => {
        let {
          ITEM_SPRITES: Me,
          ITEM_SPRITES_WITHOUT_FILE: Pe,
          ITEM_FILES_WITHOUT_SPRITE: Ee
        } = ee;
        fe = function(ee, Me, Pe) {
          const fe = new Set,
            Ee = (0, Be.w)(Me);
          let Ne = 0;
          for (const [Be, Qe] of ee.entries()) Be === Ee[Ne] ? Ne++ : fe.add(Qe);
          if ("" !== Pe)
            for (const Qe of Pe.split(Be.r)) fe.add(Qe);
          return fe
        }(Me.split(Be.r), Pe, Ee)
      }), (ee => {
        throw Ee = null, ee
      })), Ee
    }

    function Qe(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = fe) || void 0 === Pe ? void 0 : Pe.has(ee)) && void 0 !== Me && Me
    }
  },
  36035: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(1478);

    function fe() {
      var ee, Me;
      return null !== (ee = null === (Me = screen.orientation) || void 0 === Me ? void 0 : Me.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ee = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && fe() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = fe(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Be.ym)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ee of this.resizers) ee()
          }
        }), 1e3)
      }
      heldSizer(ee) {
        let Me = !1;
        return () => {
          if (Me && this.isHeld()) return null;
          const Pe = ee();
          return Me ||= null !== Pe, Pe
        }
      }
      onRelease(ee) {
        return this.resizers.add(ee), () => {
          this.resizers.delete(ee)
        }
      }
    }
  },
  38433: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Me).getContext("2d", Pe);
      const Be = document.createElement("canvas");
      return Be.width = ee, Be.height = Me, Be.getContext("2d", Pe)
    }

    function fe(ee, Me) {
      return ee.getContext("2d", Me)
    }
    Pe.d(Me, {
      d: () => fe,
      f: () => Be
    })
  },
  43978: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      return new Promise((Be => {
        const fe = setTimeout((() => {
            Ee(), Be(null)
          }), Pe),
          Ee = Me((() => {
            clearTimeout(fe);
            const Me = ee();
            Be(null === Me ? null : function(ee) {
              if (0 === ee.width || 0 === ee.height) return null;
              const Me = document.createElement("canvas");
              Me.width = ee.width, Me.height = ee.height;
              const Pe = Me.getContext("2d");
              return Pe ? (Pe.drawImage(ee, 0, 0), Me) : null
            }(Me))
          }))
      }))
    }
    Pe.d(Me, {
      b: () => Be
    })
  },
  38424: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      d: () => Ee
    });
    const Be = 4e5,
      fe = 2;

    function Ee(ee, Me, Pe) {
      let [Ee, Ne] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Me], Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Be, Fe = Math.min(Number.isFinite(Pe) && Pe > 0 ? Pe : 1, fe);
      const ge = Math.max(0, Ee, ee) * Math.max(0, Ne, Me) * Fe * Fe;
      return ge > Qe && (Fe *= Math.sqrt(Qe / ge)), [Math.max(1, Math.floor(Math.max(0, ee) * Fe)), Math.max(1, Math.floor(Math.max(0, Me) * Fe))]
    }
  },
  38461: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      c: () => Ae,
      f: () => ae,
      i: () => oe
    });
    var Be = Pe(38468),
      fe = Pe(8119),
      Ee = Pe(8219),
      Ne = Pe(38476),
      Qe = Pe(38481),
      Fe = Pe(38488),
      ge = Pe(8546),
      Ue = Pe(8685),
      Ke = Pe(38495),
      ke = Pe(8900),
      ie = Pe(7970),
      de = Pe(9159),
      me = Pe(38504),
      Oe = Pe(38508),
      Re = Pe(9197),
      ue = Pe(38514),
      Ze = Pe(38520),
      Se = Pe(349);
    const re = {
        redTeam: Ee.e,
        blueTeam: Oe.h,
        greenTeam: Ze.e,
        yellowTeam: Re.f,
        cyanTeam: Fe.d,
        whiteTeam: ie.faPlus,
        pinkTeam: Ue.g,
        grayTeam: Ke.c,
        blackTeam: me.f,
        orangeTeam: ue.f,
        lilacTeam: Ne.f,
        purpleTeam: ke.f,
        magentaTeam: Qe.h,
        brownTeam: Be.f,
        limeTeam: fe.faBolt,
        lightGrayTeam: ge.f,
        lightBlueTeam: de.g
      },
      Ie = Object.fromEntries(Object.values(re).map((ee => [De(ee), ee])));

    function De(ee) {
      return `team-${ee.iconName}`
    }
    const be = new Map;
    for (const [we, Je] of Object.entries(re)) {
      const ee = De(Je),
        Me = Se.D[we];
      Me && be.set(Me.toLowerCase(), {
        icon: ee,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ve = !1;
    const ne = new Set;

    function Ae(ee) {
      if (ee !== ve) {
        ve = ee;
        for (const ee of ne) ee()
      }
    }

    function ae(ee) {
      var Me;
      return "string" === typeof ee && ve && null !== (Me = be.get(ee.toLowerCase())) && void 0 !== Me ? Me : null
    }

    function oe(ee) {
      return ne.add(ee), () => {
        ne.delete(ee)
      }
    }
  },
  38450: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Ne
    });
    var Be = Pe(9289);

    function fe(ee) {
      const [Me, Pe, , , Be] = ee.icon;
      return {
        width: Me,
        height: Pe,
        path: "string" === typeof Be ? Be : Be.join(" ")
      }
    }
    const Ee = new Map([
      ["trophy", fe(Be.f)]
    ]);

    function Ne(ee) {
      var Me;
      return null !== (Me = Ee.get(ee)) && void 0 !== Me ? Me : null
    }
  },
  10335: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      f: () => Ne,
      i: () => Qe,
      k: () => Fe
    });
    var Be = Pe(26);
    const fe = "touchSprintChanged";
    let Ee = !0;

    function Ne() {
      return Ee
    }

    function Qe(ee) {
      ee !== Ee && (Ee = ee, Be.i.cU(fe, ee))
    }

    function Fe(ee, Me) {
      return null !== ee && null !== Me && ee > Me
    }
  },
  38534: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      e: () => Fe,
      h: () => Qe,
      l: () => ge
    });
    var Be = Pe(2277);
    let fe = null,
      Ee = 0;
    const Ne = new Set;

    function Qe() {
      return fe
    }

    function Fe() {
      return Ee
    }

    function ge(ee) {
      fe = ee, Ee++, (0, Be.c)();
      for (const Me of Ne) Me()
    }

    function Ue(ee) {
      Ne.add(ee)
    }
  },
  38540: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Qe
    });
    var Be = Pe(38548);
    let fe = null,
      Ee = null;

    function Ne() {
      return fe ??= Pe.e(78).then((() => Pe(43992))).catch((ee => {
        throw fe = null, ee
      })), fe
    }

    function Qe() {
      return Ee ??= Promise.all([Ne(), (0, Be.h)()]).then((ee => {
        let [Me] = ee;
        return Me
      }), (ee => {
        throw Ee = null, ee
      })), Ee
    }
  },
  38454: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => re
    });
    var Be = Pe(5451),
      fe = Pe(1433),
      Ee = Pe(651),
      Ne = Pe(2375),
      Qe = Pe(38461),
      Fe = Pe(38445);
    const ge = 10,
      Ue = 3,
      Ke = 3,
      ke = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      ie = 64,
      de = 69;

    function me(ee) {
      return "object" !== typeof ee || null === ee || Array.isArray(ee) ? void 0 : ee
    }
    const Oe = new Set(Be.b);

    function Re(ee, Me) {
      return "string" === typeof ee ? (0, Fe.o)(ee, Me) : Me
    }

    function ue(ee) {
      return Re(ee.width, Ue)
    }

    function Ze(ee, Me) {
      var Pe;
      const Be = null !== (Pe = ee.applyTo) && void 0 !== Pe ? Pe : "both";
      return "both" === Be || Be === Me
    }

    function Se(ee) {
      const Me = ue(ee);
      return "glow" === ee.style ? Me * Ke : Math.ceil(Me / 2) + 1
    }

    function re(ee, Me, Pe) {
      var Be, Ue;
      const re = null !== (Be = me(ee.info)) && void 0 !== Be ? Be : {},
        Ie = "string" === typeof ee.name ? ee.name : "",
        De = re.subtitle;
      if (Array.isArray(re.content) && 0 === re.content.length && !(Array.isArray(De) && De.length > 0)) return null;
      const be = "number" === typeof ee.hideNameSeed ? ee.hideNameSeed : null,
        ve = "" === Ie || !0 === ee.mesh ? Ie : (0, fe.d)(Ie, !Pe.canSeeRealPlayerNames, be);
      if (!ve && !re.content) return null;
      const ne = "string" === typeof ee.colour ? ee.colour : "default",
        Ae = Object.hasOwn(Ee.q, ne) ? Ee.q[ne] : void 0,
        ae = re.content ? (0, Fe.i)(re.content, Fe.d.DEFAULT_FONT_SIZE, Pe, Ae) : [{
          kind: "text",
          text: ve,
          size: Fe.d.DEFAULT_FONT_SIZE,
          colour: Ae
        }],
        oe = [],
        we = "boolean" === typeof ee.player ? ee.player : Array.isArray(ee.ranks),
        Je = we ? (0, Qe.f)(re.backgroundColor) : null;
      Je && oe.push({
        kind: "rank",
        rank: Je
      });
      for (const fe of Array.isArray(ee.ranks) ? ee.ranks : []) {
        const ee = (0, Fe.q)(fe);
        null !== ee && void 0 !== ee && ee.nameTag && ee.visible && oe.push({
          kind: "rank",
          rank: ee
        })
      }
      oe.push(...ae);
      const Xe = we && "" !== Ie ? Pe.socialBadge(Ie) : null;
      null !== Xe && oe.push({
        kind: "rank",
        rank: Ne.g[Xe]
      }), "number" === typeof ee.KQ && oe.push({
        kind: "text",
        text: ` ${ee.KQ}m`,
        size: Fe.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const le = De ? (0, Fe.i)(De, Fe.d.DEFAULT_SUBTITLE_FONT_SIZE, Pe) : null,
        Ge = "string" === typeof re.backgroundColor ? re.backgroundColor : "#22283b",
        Ve = "string" === typeof re.subtitleBackgroundColor ? re.subtitleBackgroundColor : "#1a1e2d",
        ye = me(re.healthbar),
        Le = me(re.border),
        Ce = Array.isArray(ee.effects) ? ee.effects.filter((ee => "string" === typeof ee && Oe.has(ee))) : [],
        We = "number" === typeof ee.health ? Math.max(0, Math.min(1, ee.health)) : null,
        Ye = (0, Fe.e)(oe, Me, Pe),
        Te = (0, Fe.e)(null !== le && void 0 !== le ? le : [], Me, Pe),
        xe = {
          width: Fe.d.EFFECT_ICON_SIZE * Ce.length,
          height: Ce.length > 0 ? Fe.d.EFFECT_ICON_SIZE : 0
        },
        He = Le && Ze(Le, "nametag") ? Se(Le) : 0,
        qe = Re(null === ye || void 0 === ye ? void 0 : ye.height, ge),
        ze = Le && Ze(Le, "healthbar") ? Se(Le) : 0,
        pe = "never" === (null !== (Ue = null === ye || void 0 === ye ? void 0 : ye.display) && void 0 !== Ue ? Ue : "onDamage") ? 0 : qe + ze,
        ce = Math.max(xe.height, He),
        je = Math.max(Fe.d.VERTICAL_PADDING, pe, He);
      let se = Math.max(Ye.width, Te.width, xe.width);
      if (Le) {
        const ee = Se(Le) + Fe.d.HORIZONTAL_PADDING / 2;
        se = Math.max(se, Math.max(Ye.width, Te.width) + Fe.d.HORIZONTAL_PADDING + 2 * ee)
      }
      const he = Ye.height + Te.height + ce + je,
        te = Ye.width + Fe.d.HORIZONTAL_PADDING,
        eM = Te.width + Fe.d.HORIZONTAL_PADDING,
        MM = Math.max(te, eM),
        PM = (se - MM) / 2,
        BM = Math.max(xe.height, He);
      return {
        width: se,
        height: he,
        draw: ee => {
          const Me = [];
          if (ee.fillStyle = Ge, ee.fillRect(PM, BM, MM, Ye.height), (0, Fe.l)(oe, (se - te) / 2 + Fe.d.HORIZONTAL_PADDING / 2, BM, Ye.height, ee, Pe, Me), le) {
            const Be = BM + Ye.height;
            ee.fillStyle = Ve, ee.fillRect(PM, Be, MM, Te.height), (0, Fe.l)(le, (se - eM) / 2 + Fe.d.HORIZONTAL_PADDING / 2, Be, Te.height, ee, Pe, Me)
          }
          let Be = null;
          if (null !== We) {
            const Me = he - qe - ze;
            null !== ye && void 0 !== ye && ye.backgroundColour && (ee.fillStyle = ye.backgroundColour, ee.fillRect(PM, Me, MM, qe)), ee.fillStyle = function(ee, Me) {
              const Pe = null === ee || void 0 === ee ? void 0 : ee.foregroundColour;
              if ("string" === typeof Pe) return Pe;
              const Be = [...Array.isArray(Pe) && Pe.length > 0 ? Pe : ke].sort(((ee, Me) => ee.healthFraction - Me.healthFraction)),
                fe = Be.find((ee => Me <= ee.healthFraction));
              return (null !== fe && void 0 !== fe ? fe : Be[Be.length - 1]).colour
            }(ye, We), ee.fillRect(PM, Me, Math.round(MM * We), qe), Be = {
              x: PM,
              y: Me,
              width: MM,
              height: qe
            }
          }
          if (Le) {
            const Me = [];
            Ze(Le, "nametag") && Me.push({
              x: PM,
              y: BM,
              width: MM,
              height: Ye.height + (le ? Te.height : 0)
            }), Be && Ze(Le, "healthbar") && Me.push(Be), Me.length > 0 && function(ee, Me, Pe) {
              const Be = ue(Me),
                fe = Be / 2,
                Ee = ee => ee.width > 0 && ee.height > 0,
                Ne = Pe.map((ee => ({
                  x: ee.x + fe,
                  y: ee.y + fe,
                  width: ee.width - Be,
                  height: ee.height - Be
                }))).filter(Ee);
              if (0 === Ne.length) return;
              const Qe = Me => {
                const Pe = Me.filter(Ee);
                if (0 !== Pe.length) {
                  ee.beginPath();
                  for (const Me of Pe) ee.rect(Me.x, Me.y, Me.width, Me.height);
                  ee.stroke()
                }
              };
              if (ee.save(), ee.strokeStyle = Me.colour, ee.lineWidth = Be, ee.lineJoin = "round", "glow" === Me.style) ee.shadowColor = Me.colour, ee.shadowBlur = Be * Ke, Qe(Ne), Qe(Ne);
              else if ("double" === Me.style) {
                Qe(Ne);
                const ee = Be + 2;
                Qe(Ne.map((Me => ({
                  x: Me.x + ee,
                  y: Me.y + ee,
                  width: Me.width - 2 * ee,
                  height: Me.height - 2 * ee
                }))))
              } else Qe(Ne);
              ee.restore()
            }(ee, Le, Me)
          }(0, Fe.j)(Me, ee);
          for (let fe = 0; fe < Ce.length; fe++) {
            const Me = Pe.effectImage(Ce[fe]);
            Me && (ee.imageSmoothingEnabled = !1, ee.drawImage(Me, 5 + de * fe, 5, ie, ie))
          }
        }
      }
    }
  },
  38445: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      e: () => re,
      i: () => Oe,
      j: () => be,
      k: () => De,
      l: () => Ie,
      o: () => ke,
      q: () => de
    });
    var Be = Pe(651),
      fe = Pe(340),
      Ee = Pe(2389),
      Ne = Pe(38450);
    const Qe = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Fe = 41,
      ge = Qe.DEFAULT_FONT_SIZE + Qe.VERTICAL_PADDING / 2;

    function Ue(ee) {
      return `bolder ${ee}px 'Jetbrains Mono'`
    }

    function Ke(ee) {
      return "object" === typeof ee && null !== ee
    }

    function ke(ee, Me) {
      const Pe = "number" === typeof ee ? ee : "string" === typeof ee ? Number(ee.replace("px", "")) : NaN;
      return Number.isFinite(Pe) && Pe > 0 ? Pe : Me
    }

    function ie(ee) {
      return Ke(ee) ? ee : void 0
    }

    function de(ee) {
      const Me = "number" === typeof ee ? Be.r[ee] : ee;
      return "string" === typeof Me && Object.hasOwn(Be.f, Me) ? Be.f[Me] : void 0
    }

    function me(ee, Me) {
      return "string" === typeof ee ? ee : Ke(ee) ? "string" === typeof ee.translationKey ? Me.translate(ee.translationKey, ee.params).map((ee => "string" === typeof ee ? ee : ee.icon)).join("") : "string" === typeof ee.entityName ? Me.shownPlayerName(ee.entityName) : "" : void 0 === ee || null === ee ? "" : String(ee)
    }

    function Oe(ee, Me, Pe, Be) {
      if (!Array.isArray(ee)) return [];
      const Ee = [];
      for (const ge of ee) {
        var Ne, Fe;
        if (Ke(ge) && "chatTag" in ge) {
          Ee.push({
            kind: "rank",
            rank: ge
          });
          continue
        }
        if (Ke(ge) && "icon" in ge && !("mainRGB" in ge)) {
          const ee = ie(ge.style);
          Ee.push({
            kind: "icon",
            icon: String(ge.icon),
            size: ke(null === ee || void 0 === ee ? void 0 : ee.fontSize, Qe.DEFAULT_FONT_SIZE),
            colour: (0, fe.rc)(ee)
          });
          continue
        }
        if (Ke(ge) && (0, fe.Qb)(ge)) {
          Ee.push({
            kind: "text",
            text: "",
            size: Me,
            colour: Be
          });
          continue
        }
        let ee, Ue;
        Ke(ge) && (0, fe.Nb)(ge) ? (ee = Pe.keyBindingText(String(ge.action)), Ue = ie(ge.style)) : Ke(ge) && "str" in ge ? (ee = ge.str, Ue = ie(ge.style)) : ee = ge;
        const de = ke(null === (Ne = Ue) || void 0 === Ne ? void 0 : Ne.fontSize, Me),
          Oe = null !== (Fe = (0, fe.rc)(Ue)) && void 0 !== Fe ? Fe : Be;
        if (Ke(ee) && "string" === typeof ee.translationKey) {
          const Me = Pe.translate(ee.translationKey, ee.params);
          if (Me.some((ee => "string" !== typeof ee))) {
            for (const ee of Me) Ee.push("string" === typeof ee ? {
              kind: "text",
              text: ee,
              size: de,
              colour: Oe
            } : {
              kind: "icon",
              icon: ee.icon,
              size: de
            });
            continue
          }
        }
        Ee.push({
          kind: "text",
          text: me(ee, Pe),
          size: de,
          colour: Oe
        })
      }
      return Ee
    }

    function Re(ee) {
      return void 0 !== ee && "rank" !== ee.kind
    }

    function ue(ee, Me) {
      const Pe = Re(ee),
        Be = Re(Me);
      return void 0 === ee && !Be || !Pe && void 0 === Me ? 0 : Pe !== Be ? .5 * Qe.HORIZONTAL_PADDING : 0
    }

    function Ze(ee) {
      return "rank" === ee.kind ? Qe.DEFAULT_FONT_SIZE : ee.size
    }

    function Se(ee, Me, Pe) {
      return "icon" === ee.kind ? ee.size : "rank" === ee.kind ? ee.rank.icon === Be.k ? ge * Ee.e : function(ee, Me) {
        const Pe = Me.rankIcon(ee.rank.icon);
        return Pe ? Fe * (Pe.width / Pe.height) : Fe
      }(ee, Pe) + Qe.HORIZONTAL_PADDING : (Pe.glyphsShown(ee.text), Me.font = Ue(ee.size), Me.measureText(ee.text).width)
    }

    function re(ee, Me, Pe) {
      if (0 === ee.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Be = 0;
      for (const Ne of ee) Be = Math.max(Be, Ze(Ne));
      const fe = [];
      let Ee = ue(void 0, ee[0]);
      for (let Ne = 0; Ne < ee.length; Ne++) {
        const Be = Ee;
        Ee += Se(ee[Ne], Me, Pe), Ee += ue(ee[Ne], ee[Ne + 1]), fe.push({
          x: Be,
          width: Ee - Be
        })
      }
      return {
        width: Ee,
        height: Be + Qe.VERTICAL_PADDING,
        sizes: fe
      }
    }

    function Ie(ee, Me, Pe, Be, fe, Ee, Ne) {
      Me += ue(void 0, ee[0]);
      for (let Qe = 0; Qe < ee.length; Qe++) {
        const Fe = De(ee[Qe], Me, Pe, Be, fe, Ee, Ne);
        Me += 0 === Fe ? 0 : Fe + ue(ee[Qe], ee[Qe + 1])
      }
    }

    function De(ee, Me, Pe, fe, Ke, ke, ie, de) {
      var me;
      if ("icon" === ee.kind) {
        const Be = (0, Ne.i)(ee.icon);
        var Oe;
        if (Be) return function(ee, Me, Pe, Be, fe, Ee) {
          const Ne = Be / Math.max(ee.width, ee.height);
          ve(Ee, new Path2D(ee.path), Me + (Be - ee.width * Ne) / 2, Pe + (Be - ee.height * Ne) / 2, Ne, fe, "black")
        }(Be, Me, Pe + Qe.VERTICAL_PADDING / 2, ee.size, null !== (Oe = ee.colour) && void 0 !== Oe ? Oe : "white", Ke), ee.size;
        const fe = ke.iconImage(ee.icon);
        return fe && ie.push({
          image: fe,
          x: Me,
          y: Pe + Qe.VERTICAL_PADDING / 2,
          size: ee.size
        }), ee.size
      }
      if ("rank" === ee.kind) {
        const Ne = null !== de && void 0 !== de ? de : Se(ee, Ke, ke);
        return function(ee, Me, Pe, fe, Ne, Qe, Ue) {
          var Ke, ke;
          const {
            rank: ie
          } = ee;
          if (ie.icon === Be.k) return void(0, Ee.i)(Qe, Me, Pe + (Ne - ge) / 2, ge);
          Qe.fillStyle = ie.mainRGB, Qe.fillRect(Me, Pe, fe, Ne);
          const de = Ue.rankIcon(ie.icon);
          if (!de) return;
          const me = Fe / de.height,
            Oe = Me + (fe - de.width * me) / 2,
            Re = Pe + (Ne - Fe) / 2;
          ve(Qe, new Path2D(de.path), Oe, Re, me, (null === (Ke = ie.nameTag) || void 0 === Ke ? void 0 : Ke.iconRGB) || "white", (null === (ke = ie.nameTag) || void 0 === ke ? void 0 : ke.iconShadowRGB) || "black")
        }(ee, Me, Pe, Ne, fe, Ke, ke), Ne
      }
      if (0 === ee.text.length) return 0;
      const Re = Ue(ee.size);
      Ke.font = Re;
      const ue = null !== de && void 0 !== de ? de : Ke.measureText(ee.text).width;
      return function(ee, Me, Pe, Be, fe, Ee) {
        const Ne = Qe.TEXT_SHADOW_WIDTH;
        Ee.font = Be, Ee.fillStyle = "black";
        for (const Qe of [-1, 1])
          for (const Be of [-1, 1]) Ee.fillText(ee, Me + Ne * Qe, Pe + Ne * Be);
        Ee.fillStyle = fe, Ee.fillText(ee, Me, Pe)
      }(ee.text, Me, Pe + fe - Qe.VERTICAL_PADDING + 5, Re, null !== (me = ee.colour) && void 0 !== me ? me : "white", Ke), ue
    }

    function be(ee, Me) {
      for (const {
          image: Pe,
          x: Be,
          y: fe,
          size: Ee
        }
        of ee) Me.imageSmoothingEnabled = !1, Me.drawImage(Pe, Be, fe, Ee, Ee)
    }

    function ve(ee, Me, Pe, Be, fe, Ee, Ne) {
      const Fe = Qe.TEXT_SHADOW_WIDTH;
      for (const Qe of [-1, 1])
        for (const Ee of [-1, 1]) ne(ee, Me, Pe + Fe * Qe, Be + Fe * Ee, fe, Ne);
      ne(ee, Me, Pe, Be, fe, Ee)
    }

    function ne(ee, Me, Pe, Be, fe, Ee) {
      ee.save(), ee.translate(Pe, Be), ee.scale(fe, fe), ee.fillStyle = Ee, ee.fill(Me), ee.restore()
    }
  },
  38531: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => je,
      g: () => PM,
      k: () => He,
      m: () => ze,
      o: () => pe,
      p: () => ce,
      q: () => EM,
      t: () => qe,
      u: () => Te
    });
    var Be = Pe(5451),
      fe = Pe(5480),
      Ee = Pe(36133),
      Ne = Pe(4737),
      Qe = Pe(4728),
      Fe = Pe(1595),
      ge = Pe(38433),
      Ue = Pe(105),
      Ke = Pe(1426),
      ke = Pe(38461),
      ie = Pe(38534),
      de = Pe(38540),
      me = Pe(9599),
      Oe = Pe(8999),
      Re = Pe(9176),
      ue = Pe(9302),
      Ze = Pe(9430),
      Se = Pe(9452),
      re = Pe(9472),
      Ie = Pe(38450);
    const De = {
        youtube: me.h,
        "person-military-pointing": Oe.d,
        sparkle: Re.h,
        user: ue.g,
        wifi: Ze.faWifi,
        wrench: Se.g,
        zap: re.d,
        ...ke.b
      },
      be = new Map(Object.entries(De).map((ee => {
        let [Me, Pe] = ee;
        return [Me, (0, Ie.e)(Pe)]
      })));
    let ve = !1;
    const ne = new Set;
    var Ae = Pe(38550);
    const ae = "Jetbrains Mono",
      oe = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      we = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Je(ee) {
      return ee.split(",").map((ee => {
        const [Me, Pe = Me] = ee.slice(2).split("-");
        return [parseInt(Me, 16), parseInt(Pe, 16)]
      }))
    }
    const Xe = {
        latin: Je(oe),
        rest: Je(we)
      },
      le = new RegExp(`[${Xe.rest.map((ee=>{let[Me,Pe]=ee;return`\\u{${Me.toString(16)}}-\\u{${Pe.toString(16)}}`})).join("")}]`, "u");

    function Ge(ee) {
      return Me => {
        console.warn(`[bloxd-wasm-client] the text font's ${ee} file did not load`, Me)
      }
    }
    const Ve = 397,
      ye = 1,
      Le = {
        translate: ee => [ee],
        keyBindingText: ee => ee,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Ce = null,
      We = 0,
      Ye = "none";

    function Te() {
      return We
    }
    const xe = new Set;

    function He(ee) {
      return xe.add(ee), () => {
        xe.delete(ee)
      }
    }

    function qe() {
      We++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Ye = "all" : "none" === Ye && (Ye = "notBoards");
      for (const ee of xe) ee()
    }(0, ke.i)((() => {
      qe(!1)
    })), (0, Fe.q)((() => {
      (function() {
        const ee = ve;
        return ve = !1, ee
      })() && qe(!1)
    }));
    const ze = new class {
      constructor(ee) {
        this.loaded = ee, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(ae, `url(${(0,Ae.f)()}) format("woff2")`, {
            unicodeRange: oe
          }).load().then((ee => {
            document.fonts.add(ee), this.loaded()
          }), Ge("Latin"));
          const ee = new FontFace(ae, `url(${(0,Ae.j)()}) format("woff2")`, {
            unicodeRange: we,
            display: "swap"
          });
          document.fonts.add(ee), ee.loaded.then((() => {
            this.loaded()
          }), Ge("rest")), this.rest = ee, this.restWanted && ee.load()
        }
        return this.latin
      }
      loadRest() {
        var ee;
        this.restWanted || (this.restWanted = !0, null === (ee = this.rest) || void 0 === ee || ee.load())
      }
      async untilLoadedFor(ee) {
        await this.load(), this.loadFor(ee), await document.fonts.load(`16px '${ae}'`, ee).catch((Me => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ee, Me)
        }))
      }
      loadFor(ee) {
        !this.restWanted && le.test(ee) && this.loadRest()
      }
    }(qe);

    function pe(ee) {
      Object.assign(Le, ee), Le.loadsFontRest && ze.loadRest(), qe(!1)
    }

    function ce(ee) {
      ee !== Ce && (Ce = ee, qe())
    }

    function je(ee) {
      if ("none" === Ye || null === ee) return;
      ee(Ve, "all" === Ye ? 0 : ye, new Uint8Array(0)) && (Ye = "none")
    }
    const se = new Map,
      he = new Map;

    function te(ee, Me, Pe) {
      var Be;
      const fe = Pe ? `${ee}#${Pe.join(",")}` : ee,
        Ee = se.get(fe);
      if (Ee) return Ee.image;
      const Ne = {
        image: null !== (Be = he.get(fe)) && void 0 !== Be ? Be : null
      };
      return se.set(fe, Ne), Me().then((async ee => {
        if (null === ee) return null;
        const Me = new Image;
        Me.crossOrigin = "anonymous", Me.src = ee, await Me.decode();
        const Be = await createImageBitmap(Me);
        if (!Pe) return Be;
        try {
          return function(ee, Me) {
            let [Pe, Be, fe] = Me;
            const Ee = (0, ge.f)(ee.width, ee.height),
              {
                canvas: Ne
              } = Ee;
            return Ee.drawImage(ee, 0, 0), Ee.globalCompositeOperation = "multiply", Ee.fillStyle = `rgb(${Pe}, ${Be}, ${fe})`, Ee.fillRect(0, 0, Ne.width, Ne.height), Ee.globalCompositeOperation = "destination-in", Ee.drawImage(ee, 0, 0), Ne
          }(Be, Pe)
        } finally {
          Be.close()
        }
      })).then((ee => {
        se.get(fe) === Ne && he.delete(fe), ee !== Ne.image && (Ne.image = ee, qe(!1))
      }), (Me => {
        console.warn(`[bloxd-wasm-client] text icon ${ee} did not load`, Me), se.get(fe) === Ne && (se.delete(fe), he.delete(fe), null !== Ne.image && qe(!1))
      })), Ne.image
    }(0, ie.d)((() => {
      he.clear();
      for (const [ee, {
          image: Me
        }] of se) null !== Me && he.set(ee, Me);
      se.clear(), qe(!1)
    }));
    const eM = new Set(Be.b),
      MM = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function PM() {
      (0, de.h)().catch((() => {}))
    }

    function BM(ee) {
      return eM.has(ee) ? te(`icon:${ee}`, (async () => {
        var Me, Pe;
        return null !== (Me = null === (Pe = (0, ie.h)()) || void 0 === Pe ? void 0 : Pe.textureUrl(ee)) && void 0 !== Me ? Me : (await (0, de.d)()).ingameIconUrl(ee)
      })) : null
    }
    let fM = "unasked";
    const EM = {
      get canSeeRealPlayerNames() {
        return Ue.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Ue.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Ce
      },
      shownPlayerName: ee => (0, Ke.g)(ee, Le.hiddenNames),
      translate: (ee, Me) => {
        const Pe = "object" === typeof Me && null !== Me ? Me : void 0;
        return Le.translate(ee, (0, Ke.k)(Pe, Le.hiddenNames))
      },
      keyBindingText: ee => Le.keyBindingText(ee),
      socialBadge: ee => Le.socialBadge(ee, Le.hiddenNames),
      iconImage: function(ee) {
        if (eM.has(ee)) return BM(ee);
        if ("unasked" === fM && (fM = "loading", (0, Qe.g)().then((() => {
            fM = "in", qe(!1)
          }), (ee => {
            fM = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ee)
          }))), "in" !== fM) return null;
        const Me = (0, Ne.e)(ee),
          Pe = void 0 === Me ? void 0 : (0, Ee.itemTypeNameOf)(Me);
        if ("Gun" === Pe) return null;
        const Be = (0, Qe.e)(ee),
          Fe = void 0 !== Pe && MM.has(Pe);
        if (Fe && void 0 === Be) return null;
        const ge = void 0 !== Me && "GrayscaleArmour" === (0, Ee.itemTypeOf)(Me) || Object.hasOwn(fe.d, ee),
          Ue = null !== Be && void 0 !== Be ? Be : ee;
        return te(Fe ? `block:${Ue}` : `item:${Ue}`, (async () => {
          var ee, Me;
          const Pe = (0, ie.h)(),
            Be = await (0, de.h)();
          return null !== (ee = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.textureUrl(Ue)) && void 0 !== Me ? Me : Be.itemSpriteUrl(Ue)) && void 0 !== ee ? ee : Fe ? null : Be.notFoundUrl()
        }), ge ? (0, fe.h)(ee) : void 0)
      },
      effectImage: BM,
      rankIcon: function(ee) {
        const Me = be.get(ee);
        if (Me) return Me;
        const Pe = (0, Fe.d)(ee, (0, Fe.k)(ee));
        if (!Pe) return (0, Fe.h)("brands") && (0, Fe.h)("solid") ? ne.has(ee) || (ne.add(ee), console.warn(`[bloxd-wasm-client] unknown rank icon "${ee}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ve = !0, null;
        const Be = (0, Ie.e)(Pe);
        return be.set(ee, Be), Be
      },
      glyphsShown: ee => {
        ze.loadFor(ee)
      }
    }
  },
  38550: (ee, Me, Pe) => {
    function Be() {
      return Pe(38553)
    }

    function fe() {
      return Pe(38562)
    }

    function Ee(ee) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
    }
    Pe.d(Me, {
      d: () => Ee,
      f: () => Be,
      j: () => fe
    })
  },
  43922: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Te,
      f: () => Ze,
      j: () => je
    });
    var Be = Pe(43273),
      fe = Pe(43926),
      Ee = Pe(43964),
      Ne = Pe(43932),
      Qe = Pe(40303),
      Fe = Pe(40307),
      ge = Pe(40310),
      Ue = Pe(40318),
      Ke = Pe(39767),
      ke = Pe(39730),
      ie = Pe(39734),
      de = Pe(43936),
      me = Pe(39693),
      Oe = Pe(39712),
      Re = Pe(39686);

    function ue(ee, Me) {
      return Object.assign((function(ee, Pe, Be, fe) {
        return Me(this.featureState, ee, Pe, Be, fe)
      }), {
        PK: ee
      })
    }

    function Ze(ee) {
      const Me = class extends de.b {
          constructor(Me, Pe) {
            const Be = (0, Oe.pb)(Me),
              fe = Be && (0, Oe.E)(Be, ee.name);
            for (var Ee = arguments.length, Ne = new Array(Ee > 2 ? Ee - 2 : 0), Qe = 2; Qe < Ee; Qe++) Ne[Qe - 2] = arguments[Qe];
            super(Me, ee.name, ee.priority, fe ? fe.defines : ee.defines(...Ne), !1), this.featureState = void 0, this.featureState = Pe, this._pluginManager._addPlugin(this), this._enable(!0), (0, Oe.G)(this._material, ee, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ee.className
          }
          isCompatible(ee) {
            return ee === Re.d.GLSL || ee === Re.d.WGSL
          }
        },
        Pe = (0, me.h)(ee);
      for (const [Be, fe] of Object.entries(me.c)) {
        const Ee = ee[Be];
        if (Ee) {
          const ee = Pe[Be];
          Object.defineProperty(Me.prototype, fe, {
            value: ue(Ee, ee),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Me
    }
    class Se extends(Ze(Qe.c)) {}
    var re = Pe(42842),
      Ie = Pe(43939),
      De = Pe(43944);

    function be(ee, Me, Pe) {
      return (0, De.f)(Pe, Me.urls, (() => async function(ee, Me, Pe) {
        const {
          width: Be
        } = ee[0].getSize(), fe = ee.map(((ee, Pe) => {
          var fe;
          const Ee = Math.round(ee.getSize().height / Be),
            Ne = null === Me || void 0 === Me ? void 0 : Me[Pe];
          return {
            pixels: Ne && Ne.byteLength === Be * Be * Ee * 4 ? Ne : null !== (fe = ve.get(ee.getInternalTexture())) && void 0 !== fe ? fe : ee._readPixelsSync(),
            layers: Ee
          }
        })), Ee = Math.min(Pe.xd().getCaps().texture2DArrayMaxLayerCount, 256), Qe = (0, De.c)(fe, Be, Ee).map((ee => {
          let {
            pixels: Me,
            layers: fe
          } = ee;
          return {
            atlas: new Ie.c(Me, Be, Be, fe, re.c.TEXTUREFORMAT_RGBA, Pe, !0, !1, Ne.d.NEAREST_NEAREST_MIPLINEAR),
            layers: fe
          }
        }));
        return ee.forEach(((ee, Me) => {
          const Be = ee.getInternalTexture();
          ve.has(Be) || (! function(ee, Me) {
            const Pe = Me.createRawTexture(new Uint8Array(4), 1, 1, re.c.TEXTUREFORMAT_RGBA, !1, !1, Ne.d.NEAREST_SAMPLINGMODE);
            ee._hardwareTexture.release(), Me.unbindAllTextures(), Pe._swapAndDie(ee, !1)
          }(Be, Pe.xd()), ve.set(Be, fe[Me].pixels))
        })), Qe
      }(ee, Me.pixels, Pe)))
    }
    const ve = new WeakMap;
    var ne = Pe(40327);
    class Ae extends(Ze(Fe.k)) {
      constructor(ee, Me) {
        super(ee, Me), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Me.textures.map((ee => ee.mirror)), Me.useWebGL2 && !Me.imagesPerAtlas.length && Me.textureAtlases.splice(0, Me.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee, Me) => {
          ee.onLoadObservable.add((ee => {
            this.setTextureArrayData(ee, Me).catch((ee => {
              console.error(`Failed to build the texture arrays, at atlas ${Me}`, ee)
            }))
          }))
        })), (0, ne.i)(Me, ee.shaderLanguage)
      }
      async setTextureArrayData(ee, Me) {
        const Pe = this.featureState,
          {
            width: Be,
            height: fe
          } = ee.getSize(),
          Ee = this._material.shaderLanguage;
        if (!Pe.useWebGL2) return void(0, ne.f)(this._material, Pe, Me, Be, Math.round(fe / Be), Ee);
        if (this.loaded.add(Me), this.loaded.size < this.mirrors.length) return;
        const Ne = await be(this.mirrors, Pe.sources, this._material.oW());
        (0, ne.e)(this._material, Pe, Ne, Be, Ee)
      }
    }
    var ae = Pe(43950),
      oe = Pe(43307),
      we = Pe(39545),
      Je = Pe(43953),
      Xe = Pe(43423),
      le = Pe(43302),
      Ge = Pe(43903),
      Ve = Pe(39965),
      ye = Pe(43955);
    class Le extends ae.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ce = {
      Mesh: Je.c,
      TransformNode: Ge.e,
      jU: ae.e,
      VertexBuffer: ae.g,
      BoundingInfo: oe.d,
      qd: we.qd,
      ArenaBuffer: Le,
      SubMesh: le.e,
      VertexData: Xe.c,
      MirroredGeometry: ye.e,
      meshFromArrays: ye.i,
      plainMeshFromArrays: ye.k
    };
    (0, Ve.g)(Ce);
    var We = Pe(39804);
    class Ye extends(Ze(Ue.i)) {
      constructor(ee, Me) {
        if (super(ee, Me), ee instanceof Be.StandardMaterial && Me.dirLightCount > 0) {
          const Me = ee,
            Pe = Me._blockDirtyMechanism;
          Me._blockDirtyMechanism = !0, ee.disableLighting = !0, Me._blockDirtyMechanism = Pe;
          const Be = (0, Oe.pb)(ee);
          Be && (Be.disableLighting = !0, (0, Oe.mb)(Be))
        }(0, We.g)(ee)
      }
      dispose(ee) {
        (0, We.i)(this._material), super.dispose(ee)
      }
    }

    function Te(ee, Me) {
      if (!(Me instanceof Be.StandardMaterial) || Me.specularTexture) return;
      const {
        r: Pe,
        g: fe,
        b: Ee
      } = Me.specularColor;
      0 === Pe && 0 === fe && 0 === Ee && (ee.SPECULARTERM = !1)
    }(0, Ue.e)({
      disableUnusedSpecularTerm: Te
    });
    var xe = Pe(39738),
      He = Pe(39981);
    const qe = new RegExp(`^#define ${ge.b}\\s*$`, "m");
    class ze extends(Ze(ge.f)) {
      constructor(ee, Me) {
        super(ee, Me), this.Jd = !1, Me.ditherOnlyWhileFading && (He.g.add(ee), this.prewarmDitherTwins(ee))
      }
      prewarmDitherTwins(ee) {
        const Me = new WeakSet;
        ee.onEffectCreatedObservable.add((Pe => {
          let {
            effect: Be,
            subMesh: fe
          } = Pe;
          if (this.featureState.prewarmingDither || Me.has(Be)) return;
          Me.add(Be);
          const Ee = null === fe || void 0 === fe ? void 0 : fe.getMesh();
          Ee && !qe.test(Be.defines) && ee.oW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ee) || Me.delete(Be)
          }))
        }))
      }
      prewarmDither(ee) {
        if (this.Jd || ee.mG()) return !1;
        const Me = new le.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ee, Me)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Me.effect
      }
      dispose(ee) {
        this.Jd = !0, super.dispose(ee)
      }
    }
    class pe extends(Ze(Ke.d)) {}
    const ce = new Map;

    function je(ee, Me) {
      ce.set(ee, Me)
    }
    je(Qe.c, Se), je(Fe.k, Ae), je(ge.f, ze), je(Ue.i, Ye), je(Ke.d, pe), (0, ke.c)({
      create: (ee, Me) => {
        const Pe = new Be.StandardMaterial(ee.name, Me);
        return (0, xe.l)(ee, Pe), Pe.detailMap._pluginDefineNames
      },
      write: (ee, Me, Pe) => {
        (0, xe.Q)(ee.mirror, Me, Pe)
      },
      addFeature: (ee, Me, Pe) => {
        const Be = ce.get(Me.feature);
        if (!Be) throw new Error(`${Me.feature.name} has no plugin class (registerPluginClass)`);
        new Be(ee.mirror, Me.state, ...Pe)
      },
      texture: (ee, Me, Pe) => {
        let {
          url: Be,
          noMipmap: fe,
          invertY: Ee,
          samplingMode: Qe,
          data: Fe,
          sets: ge
        } = Pe;
        if (!Fe) {
          const Pe = new Ne.d(Be, Me, fe, Ee, Qe);
          return Object.assign(Pe, ge), void(0, ie.A)(ee, Pe)
        }
        const Ue = {},
          Ke = new Promise(((ee, Me) => {
            Ue.onLoad = ee, Ue.onError = (ee, Pe) => {
              Me(new Error(`${Fe.context}: ${(null===Pe||void 0===Pe?void 0:Pe.message)||ee||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ke,
            bytes: de,
            label: me
          } = Fe,
          Oe = {
            noMipmap: fe,
            invertY: !1,
            samplingMode: Qe,
            ...Ue,
            mimeType: ke,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Re = new Ne.d(null, Me, Oe);
        xe.o.set(Re, Ke), Object.assign(Re, ge), Re.updateURL(Be, de);
        const ue = Re.getInternalTexture();
        ue && (ue.label = me), ee.uvSet = Re.coordinatesIndex, ee.matrix.set((0, xe.J)(Re)), (0, ie.A)(ee, Re)
      },
      cube: (ee, Me, Pe) => {
        let {
          rootUrl: Be,
          files: Ee,
          noMipmap: Qe,
          luminance: Fe
        } = Pe;
        const {
          samplingMode: ge
        } = ee.sampler, Ue = ge === (0, ie.t)(Qe) ? null : () => {
          (0, xe.F)(Ke, ge)
        }, Ke = new fe.d(Be, Me, null, Qe, Ee, Ue, null, (0, ie.r)(Fe));
        Ke.coordinatesMode = Ne.d.SKYBOX_MODE, (0, ie.A)(ee, Ke)
      },
      canvas: (ee, Me, Pe) => {
        let {
          width: Be,
          height: fe,
          mipmaps: Qe,
          samplingMode: Fe,
          hasAlpha: ge = !1,
          wrap: Ue = Ne.d.CLAMP_ADDRESSMODE
        } = Pe;
        const Ke = new Ee.d(Me, {
          width: Be,
          height: fe
        }, ee, Qe, Fe);
        Ke.hasAlpha = ge, Ke.wrapU = Ue, Ke.wrapV = Ue;
        const ke = (0, xe.w)(Ke);
        return (0, xe.x)(ke, Ke), ke
      }
    })
  },
  43955: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      i: () => Ke,
      k: () => ke
    });
    var Be = Pe(43950),
      fe = Pe(43080),
      Ee = Pe(43307),
      Ne = Pe(43428),
      Qe = Pe(43953),
      Fe = Pe(43423),
      ge = Pe(39849);
    class Ue extends Ne.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Me) => {
          this.releaseUnlessInstanced(Me)
        }, this.onLinked = null
      }
      link(ee) {
        var Me;
        (0, ge.m)(ee), this.model = ee, null === (Me = this.onLinked) || void 0 === Me || Me.call(this, ee)
      }
      relink() {
        this.release();
        const ee = [];
        for (const fe of Object.values(this._vertexBuffers))
          if (!fe.getIsInstanced()) {
            const {
              byteOffset: Me,
              byteStride: Pe,
              type: Be,
              normalized: Ee
            } = fe;
            ee.push({
              kind: fe.getKind(),
              data: fe.getData(),
              offset: Me,
              stride: Pe,
              components: fe.getSize(),
              glType: Be,
              isNormalized: Ee
            })
          } const Me = this._indices.length ? this._indices : null,
          {
            minimum: Pe,
            maximum: Be
          } = this.extend;
        this.link(new ge.f(ee, Me, this.getTotalVertices(), new Float64Array(Pe.GEe()), new Float64Array(Be.GEe())))
      }
      copy(ee) {
        if (!this.model) return super.copy(ee);
        const Me = new Ue(ee, this.oW()),
          Pe = this.VEe(void 0, !0);
        Pe && Me.setIndices(Pe);
        let Ne = !1;
        for (const Ee in this._vertexBuffers) {
          const ee = this._vertexBuffers[Ee],
            Pe = ee.getData();
          if (!Pe) continue;
          const Qe = ee.getSize(),
            {
              type: Fe,
              byteOffset: ge,
              byteStride: Ue,
              normalized: Ke
            } = ee;
          Ne ||= ee.isUpdatable();
          const ke = ee.getIsInstanced() ? (Pe instanceof Array ? 4 * Pe.length : Pe.byteLength) / Ue : this.getTotalVertices(),
            ie = (0, fe.r)(Pe, Qe, Fe, ge, Ue, ke, !0),
            de = {
              updatable: ee.isUpdatable(),
              stride: Qe,
              type: Fe,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            };
          Me.setVerticesBuffer(new Be.g(this.xd(), ie, Ee, de), ke)
        }
        return Me._updatable = Ne, Me._boundingInfo = new Ee.d(this.extend.minimum, this.extend.maximum), Me.relink(), Me
      }
      static mergeMeshes(ee, Me, Pe, Be, fe, Ee) {
        const Fe = ee[0].oW(),
          ge = new Qe.c(ee[0].name + "_merged", Fe),
          Ke = new Ue(Ne.b.RandomId(), Fe, void 0, !1, ge);
        try {
          if (!Qe.c.MergeMeshes(ee, Me, Pe, ge, fe, Ee)) return ge.dispose(), null
        } catch (ke) {
          throw ge.dispose(), ke
        }
        return Ke.relink(), ge
      }
      removeVerticesData(ee) {
        this.releaseUnlessInstanced(ee), super.removeVerticesData(ee)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ee) {
        var Me;
        ee && null !== (Me = this.getVertexBuffer(ee)) && void 0 !== Me && Me.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, ge.t)(this.model), this.model = null)
      }
    }

    function Ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qe.c(ee, Pe);
      const fe = (0, ge.k)(Me),
        {
          positions: Ee,
          normals: Ke,
          uvs: ke,
          indices: ie,
          named: de = {}
        } = Me,
        me = new Fe.c;
      me.positions = Ee, me.normals = null !== Ke && void 0 !== Ke ? Ke : null, me.uvs = null !== ke && void 0 !== ke ? ke : null, me.indices = ie;
      const Oe = new Ue(Ne.b.RandomId(), Pe, me, !1, Be);
      for (const {
          kind: Ne,
          components: Qe
        }
        of fe.vertexAttributes) Ne in de && Be.setVerticesData(Ne, de[Ne], !1, Qe);
      return Oe.link(fe), Be
    }

    function ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fe = new Qe.c(ee, Pe),
        {
          positions: Ee,
          normals: Ne,
          uvs: ge,
          indices: Ue
        } = Me;
      return Object.assign(new Fe.c, {
        positions: Ee,
        normals: Ne,
        uvs: ge,
        indices: Ue
      }).applyToMesh(fe, Be), fe
    }
  },
  43944: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      const Be = Me * Me * 4,
        fe = ee[0].layers,
        Ee = fe * (ee.length - 1) + ee[ee.length - 1].layers,
        Ne = new Uint8Array(Ee * Be);
      ee.forEach(((Me, Pe) => {
        const Ee = Pe + 1 < ee.length ? Math.min(Me.layers, fe) : Me.layers;
        Ne.set(new Uint8Array(Me.pixels.buffer, Me.pixels.byteOffset, Ee * Be), Pe * fe * Be)
      }));
      const Qe = Math.max(1, Math.min(Ee, Pe || Ee));
      if (Qe === Ee) return [{
        pixels: Ne,
        layers: Ee
      }];
      const Fe = [];
      for (let ge = 0; ge < Ee; ge += Qe) {
        const ee = Math.min(Ee, ge + Qe);
        Fe.push({
          pixels: Ne.slice(ge * Be, ee * Be),
          layers: ee - ge
        })
      }
      return Fe
    }
    Pe.d(Me, {
      c: () => Be,
      f: () => Ee
    });
    const fe = new WeakMap;

    function Ee(ee, Me, Pe) {
      var Be, Ee;
      const Ne = null !== (Be = fe.get(ee)) && void 0 !== Be ? Be : new Map;
      fe.set(ee, Ne);
      const Qe = null !== (Ee = Ne.get(Me[0])) && void 0 !== Ee ? Ee : [];
      Ne.set(Me[0], Qe);
      const Fe = Qe.find((ee => ee.urls.length === Me.length && ee.urls.every(((ee, Pe) => ee === Me[Pe]))));
      if (Fe) return Fe.built;
      const ge = {
        urls: [...Me],
        built: Pe()
      };
      return Qe.push(ge), ge.built.catch((() => {
        Qe.splice(Qe.indexOf(ge), 1)
      })), ge.built
    }
  },
  38553: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38562: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);