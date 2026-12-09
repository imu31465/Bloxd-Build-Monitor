export const id = 190;
export const ids = [190];
export const modules = {
  11167: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => re,
      j: () => Ke,
      m: () => oe,
      n: () => Ye,
      p: () => Ae
    });
    var le = je(28),
      Me = je(2375),
      ae = je(1726),
      Re = je(1704);
    const ne = ee => {
        var Qe, je;
        return (0, Re.k)() && null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getGlyphForNoaAction(ee)) && void 0 !== Qe ? Qe : null
      },
      Ye = "controllerGlyph:",
      re = ee => {
        var Qe, je;
        return null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getPadGlyphIconName(ee)) && void 0 !== Qe ? Qe : `${Ye}xbox/${ee}`
      },
      oe = ee => ee.startsWith(Ye),
      Ke = ee => {
        var Qe, je;
        return oe(ee) && null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getPadGlyphIconUrl(ee)) && void 0 !== Qe ? Qe : null
      },
      ie = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Re.c, Me.f, Me.e],
      Ae = ee => {
        const Qe = ie.map((Qe => le.i.subscribe(Qe, ee)));
        return () => {
          for (const ee of Qe) le.i.unsubscribe(ee)
        }
      }
  },
  45527: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => ie,
      g: () => we,
      h: () => Ae,
      j: () => fe
    });
    var le = je(430),
      Me = je(2913),
      ae = je(151),
      Re = je(40907),
      ne = je(41162),
      Ye = je(40997),
      re = je(41378);
    class oe {
      constructor(ee, Qe) {
        this.pose = ee, this.nodes = void 0, this.nodes = ee.boneNames.map((ee => Qe.get(ee)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(ee, Qe), (0, re.o)(this.pose, this.nodes)
      }
    }

    function Ke(ee) {
      ee.unfreezeWorldMatrix();
      for (const Qe of ee.getChildren()) Ke(Qe)
    }
    async function ie(ee, Qe, je, le) {
      let {
        keepTransforms: Me,
        backFaceCulling: ae
      } = le;
      const Re = await (0, Ye.k)(Qe, ee),
        ne = (0, Ye.f)(null !== je && void 0 !== je ? je : Qe, ee, void 0, ae);
      (0, Ye.l)(Re, ne, {
        keepTransforms: Me,
        backFaceCulling: ae,
        onProcessedMesh: Qe => {
          ee.dRe(Qe, !1), Qe.isVisible = !1
        }
      });
      for (const Ye of Re.rootNodes) Ke(Ye);
      return Re
    }

    function Ae(ee, Qe) {
      for (const je of [ee, ...ee.getChildMeshes()]) "isVisible" in je && (je.isVisible = Qe)
    }

    function we(ee) {
      const Qe = new Map;
      for (const je of ee.getNodes()) Qe.set(je.name, je);
      return Qe
    }

    function fe(ee, Qe, je, le) {
      Ae(ee, !0), (0, Ye.s)(ee, Qe.overlayColour), je.attachTransformNode(ee, le, je.getNamedNode(le, Qe.destNode))
    }
    class Ne {
      constructor(ee, Qe, je) {
        this.KN = ee, this.thinInstMgr = Qe, this.uE = je, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ee) {
        const {
          modelGlb: Qe,
          texture: je,
          animation: le
        } = ee, Me = (0, Ye.j)(Qe, je);
        return Me in this.modelCache || (this.modelCache[Me] = (async () => {
          try {
            const Me = we(await ie(this.KN, Qe, je, (0, ne.i)(ee))),
              ae = void 0 === le ? null : (0, re.h)(le, (ee => {
                const Qe = Me.get(ee);
                return Qe ? (0, re.g)(Qe) : null
              }));
            return {
              nodesByName: Me,
              bones: null === ae ? null : new oe(ae, Me)
            }
          } catch (ae) {
            throw delete this.modelCache[Me], console.error(`Failed to load preview attachment ${Me}:`, ae), ae
          }
        })()), this.modelCache[Me]
      }
      async update(ee, Qe) {
        var je;
        const {
          thinInstMgr: ae,
          uE: Re
        } = this;
        this.cosmeticNames[ee] = Qe;
        const ne = this.attachmentsByType[ee];
        if (ne)
          for (const {
              mesh: Me,
              destNode: re,
              bones: oe,
              walkPosed: Ke
            }
            of ne) {
            null !== oe && (0, le.lb)(this.shownBones, oe), null === Ke || void 0 === Ke || Ke.write(0, 0), Ae(Me, !1);
            const ee = ae.getNamedNode(Re, re);
            ae.detachTransformNodeIfFound(Me, Re, ee)
          }
        this.attachmentsByType[ee] = [];
        const Ye = (0, Me.m)(ee, Qe);
        if (null !== Ye && void 0 !== Ye && null !== (je = Ye.attachments) && void 0 !== je && je.length)
          for (const le of Ye.attachments) {
            let je;
            try {
              je = await this.loadModel(le)
            } catch {
              continue
            }
            if (this.cosmeticNames[ee] !== Qe) return;
            const Me = je.nodesByName.get(le.modelNode);
            Me ? (fe(Me, le, ae, Re), this.attachmentsByType[ee].push({
              mesh: Me,
              modelGlb: le.modelGlb,
              destNode: le.destNode,
              nodesByName: je.nodesByName,
              bones: je.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== je.bones && this.shownBones.push(je.bones)) : console.error(`Preview attachment node ${le.modelNode} not found in ${le.modelGlb}`)
          }
      }
      writeWalk(ee, Qe, je) {
        for (const le in this.attachmentsByType)
          for (const Me of this.attachmentsByType[le]) {
            const le = null === Me.bones ? (0, ae.c)(ee.attachmentClips, Me.modelGlb) : void 0,
              Re = void 0 === le ? null : Pe(Me, le);
            null !== Re && (Re.write(Qe * Re.lengthSeconds, je), Me.walkPosed = 0 === je ? null : Re)
          }
      }
      writePoses(ee) {
        for (const Qe of this.shownBones) Qe.write(ee)
      }
    }

    function Pe(ee, Qe) {
      let je = ee.walkBones.get(Qe);
      if (void 0 === je) {
        const {
          nodesByName: le
        } = ee, Me = (0, re.h)(Qe, (ee => {
          const Qe = le.get(ee);
          return Qe ? (Qe.rotationQuaternion ??= Re.Quaternion.FromEulerVector(Qe.rotation), (0, re.g)(Qe)) : null
        }));
        je = null === Me ? null : new oe(Me, le), ee.walkBones.set(Qe, je)
      }
      return je
    }
  },
  45594: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      openCharacterPreview: () => TQ
    });
    var le = je(41962),
      Me = je(2981),
      ae = je(706),
      Re = je(40982),
      ne = je(2915),
      Ye = je(40971),
      re = je(44253),
      oe = je(44504),
      Ke = je(45500),
      ie = je(40907),
      Ae = je(44667),
      we = je(41040),
      fe = je(44687),
      Ne = je(45554),
      Pe = je(40899),
      me = je(45527),
      pe = je(45523),
      ce = je(41099),
      ve = je(42724),
      Se = je(41135),
      he = je(43174),
      Ge = je(43186),
      Fe = je(43151),
      ge = je(5312),
      te = je(41378);
    const Be = [0, 1, 0];
    class ze {
      constructor(ee) {
        this.node = ee, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Qe of ee.getChildTransformNodes()) this.nodesByName.set(Qe.name, Qe), this.rests.set(Qe.name, (0, te.g)(Qe))
      }
      play(ee, Qe) {
        const je = this.clip(ee);
        je && (je.pose.pose(Qe), (0, te.o)(je.pose, je.nodes))
      }
      clip(ee) {
        let Qe = this.clips.get(ee);
        if (void 0 === Qe) {
          const je = (0, te.h)(ee, (ee => {
            var Qe;
            return null !== (Qe = this.rests.get(ee)) && void 0 !== Qe ? Qe : null
          }));
          Qe = je && {
            pose: je,
            nodes: je.boneNames.map((ee => this.nodesByName.get(ee)))
          }, this.clips.set(ee, Qe)
        }
        return Qe
      }
    }

    function Le(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new ie.Qf(ee[0] * Qe, ee[1] * Qe, ee[2] * Qe)
    }
    class Te {
      constructor(ee, Qe) {
        this.KN = ee, this.scale = Qe, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ee) {
        var Qe;
        this.petName = ee, null === (Qe = this.shownPet) || void 0 === Qe || Qe.node.sG(!1), this.shownPet = null;
        const je = (0, Se.h)(ee);
        if (!je) return;
        let le;
        try {
          le = await this.petNode(je.model)
        } catch {
          return
        }
        this.petName === ee && (le.node.sG(!0), this.shownPet = le)
      }
      setAura(ee) {
        const Qe = (0, Se.g)(ee);
        return ee === this.auraName && Qe === this.auraTuning || (this.auraName = ee, this.auraTuning = Qe, this.auraDrawn = this.showAura(ee, Qe)), this.auraDrawn
      }
      async showAura(ee, Qe) {
        var je, le, Me;
        const ae = ++this.auraSeq;
        if (null === (je = this.aura) || void 0 === je || je.dispose(!1), this.aura = null, !Qe) return;
        const Re = await (0, ve.h)().catch((Qe => (console.error(`Couldn't load the preview's particles for ${ee}:`, Qe), null)));
        if (!Re || ae !== this.auraSeq) return;
        const {
          scale: ne
        } = this, {
          opts: Ye,
          half: re
        } = (0, Ge.d)(Qe), oe = Re(this.KN, `aura|${ee}`, Ye.capacity), Ke = this.particleTexture(Qe.particles.texture);
        oe.texture = Ke, (0, Fe.d)(oe, {
          ...Ye,
          minSize: Ye.minSize * ne,
          maxSize: Ye.maxSize * ne,
          minEmitPower: Ye.minEmitPower * ne,
          maxEmitPower: Ye.maxEmitPower * ne,
          gravity: Ye.gravity && [Ye.gravity[0] * ne, Ye.gravity[1] * ne, Ye.gravity[2] * ne]
        }), oe.emitRate = Ye.emitRate, oe.createBoxEmitter(Le(null !== (le = Ye.dir1) && void 0 !== le ? le : Be), Le(null !== (Me = Ye.dir2) && void 0 !== Me ? Me : Be), Le(re, -ne), Le(re, ne));
        const [Ae, we, fe] = Qe.offset;
        oe.emitter = new ie.Qf(Ae * ne, (we - 1) * ne, fe * ne), oe.start(), this.aura = oe;
        const Ne = Ke.mirror;
        Ne.isReady() || Ne.loadingError || await new Promise((Qe => {
          Ne.onLoadObservable.addOnce((() => {
            Qe()
          })), Ne.getInternalTexture().onErrorObservable.addOnce((je => {
            let {
              message: le
            } = je;
            console.error(`Preview aura ${ee}'s texture failed to load: ${le}`), Qe()
          }))
        }))
      }
      writePose(ee) {
        var Qe;
        if (!this.shownPet) return;
        const je = (0, Se.h)(this.petName),
          {
            scale: le
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, je);
        const [Me, ae, Re] = je.followOffset, {
          node: ne
        } = this.shownPet;
        ne.position.set(Me * le, (ae + (0, he.i)(je, ee) - 1) * le, Re * le), ne.rotation.y = je.yawOffset, ne.JK.yje(je.scale * le), null !== (Qe = je.clips) && void 0 !== Qe && Qe.fly && this.shownPet.play(je.clips.fly, ee)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ee, Qe) {
        var je, le, Me;
        const {
          node: ae
        } = ee;
        ae.position.yje(0), ae.rotation.y = Qe.yawOffset, ae.JK.yje(1);
        const Re = null !== (je = null === (le = Qe.clips) || void 0 === le ? void 0 : le.perch) && void 0 !== je ? je : null === (Me = Qe.clips) || void 0 === Me ? void 0 : Me.fly;
        Re && ee.play(Re, 0);
        const {
          min: ne,
          max: Ye
        } = ae.getHierarchyBoundingVectors(!0), re = 2 * this.scale / (Ye.y - ne.y);
        ae.JK.yje(re), ae.position.set(-(ne.x + Ye.x) / 2 * re, -(ne.y + Ye.y) / 2 * re, -(ne.z + Ye.z) / 2 * re)
      }
      petNode(ee) {
        let Qe = this.petNodes.get(ee);
        return Qe || (Qe = (0, me.e)(this.KN, ee, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Qe => {
          const je = new pe.c(`pet|${ee}`, this.KN);
          je.sG(!1);
          for (const ee of Qe.rootNodes) ee.parent = je, (0, me.h)(ee, !0);
          return new ze(je)
        }), (Qe => {
          throw this.petNodes.delete(ee), console.error(`Failed to load preview pet ${ee}:`, Qe), Qe
        })), this.petNodes.set(ee, Qe)), Qe
      }
      particleTexture(ee) {
        let Qe = this.particleTextures.get(ee);
        return Qe || (Qe = (0, ce.t)(this.KN, (0, ge.f)(ee)), this.particleTextures.set(ee, Qe)), Qe
      }
    }
    var Ue = je(44840),
      qe = je(44852),
      Je = je(44871);

    function We(ee) {
      const Qe = [],
        je = [],
        le = [],
        Me = [],
        ae = void 0 !== ee.width ? ee.width : void 0 !== ee.size ? ee.size : 1,
        Re = void 0 !== ee.height ? ee.height : void 0 !== ee.size ? ee.size : 1,
        ne = 0 === ee.sideOrientation ? 0 : ee.sideOrientation || qe.b.DEFAULTSIDE,
        Ye = ae / 2,
        re = Re / 2;
      je.push(-Ye, -re, 0), le.push(0, 0, -1), Me.push(0, Je.e ? 1 : 0), je.push(Ye, -re, 0), le.push(0, 0, -1), Me.push(1, Je.e ? 1 : 0), je.push(Ye, re, 0), le.push(0, 0, -1), Me.push(1, Je.e ? 0 : 1), je.push(-Ye, re, 0), le.push(0, 0, -1), Me.push(0, Je.e ? 0 : 1), Qe.push(0), Qe.push(1), Qe.push(2), Qe.push(0), Qe.push(2), Qe.push(3), qe.b._ComputeSides(ne, je, Qe, le, Me, ee.frontUVs, ee.backUVs);
      const oe = new qe.b;
      return oe.indices = Qe, oe.positions = je, oe.normals = le, oe.uvs = Me, oe
    }

    function Ce(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const le = new Ue.b(ee, je);
      Qe.sideOrientation = Ue.b._GetDefaultSideOrientation(Qe.sideOrientation), le._originalBuilderSideOrientation = Qe.sideOrientation;
      return We(Qe).applyToMesh(le, Qe.updatable), Qe.sourcePlane && (le.translate(Qe.sourcePlane.normal, -Qe.sourcePlane.d), le.setDirection(Qe.sourcePlane.normal.scale(-1))), le
    }
    let ye = !1;
    ye || (ye = !0, qe.b.CreatePlane = We, Ue.b.CreatePlane = (ee, Qe, je, le, Me) => Ce(ee, {
      size: Qe,
      width: Qe,
      height: Qe,
      sideOrientation: Me,
      updatable: le
    }, je));
    var Ie = je(45585),
      He = je(45580),
      se = je(39464),
      be = je(39491),
      de = je(39552),
      ke = je(42855),
      Oe = je(42881),
      Xe = je(42859);
    class xe {
      constructor(ee, Qe) {
        this.scale = Qe, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Ie.b("previewNametag", this.canvas, ee, !1, Ne.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const je = new fe.StandardMaterial("previewNametag", ee);
        je.diffuseTexture = this.texture, je.useAlphaFromDiffuseTexture = !0, je.emissiveColor = we.Color3.White(), je.disableLighting = !0, this.plane = Ce("previewNametag", {
          size: 1
        }, ee), this.plane.material = je, this.plane.billboardMode = He.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Xe.b, this.plane.AN = !1, this.plane.sG(!1)
      }
      set(ee) {
        var Qe;
        if (ee !== this.shown) {
          if (this.shown = ee, null === (Qe = this.stopRedrawing) || void 0 === Qe || Qe.call(this), this.stopRedrawing = null, null === ee || void 0 === ee || !ee.name) return this.heightPx = 0, void this.plane.sG(!1);
          de.h.untilLoadedFor(ee.name).then((() => {
            this.shown === ee && (this.draw(ee), this.stopRedrawing = (0, de.f)((() => {
              this.draw(ee)
            })))
          }))
        }
      }
      update(ee, Qe) {
        if (0 === this.heightPx) return;
        const je = -this.scale,
          le = Oe.e + Qe,
          Me = le * this.scale + je,
          ae = ee.position,
          Re = Math.hypot(ae.x, ae.y - Me, ae.z) / this.scale,
          ne = 2 * Re * Math.tan(ee.fov / 2) * ee.Dw().getAspectRatio(ee),
          Ye = Math.min((0, Oe.i)(Re), .9 * ne / (ke.c.TEXT_PLANE_RATIO * this.widthPx)),
          re = Ye * ke.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, je + (le + .5 * re - .05) * this.scale, 0);
        const oe = Ye * ke.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.JK.set(oe * this.widthPx, oe * this.heightPx, 1)
      }
      draw(ee) {
        const Qe = (0, se.e)(this.canvas),
          je = (0, be.b)({
            name: ee.name,
            ranks: ee.ranks,
            colour: ee.nameColour,
            mesh: !0
          }, Qe, de.q);
        if (null === je) return this.heightPx = 0, void this.plane.sG(!1);
        this.texture.scaleTo(Math.ceil(2 * je.width), Math.ceil(2 * je.height)), Qe.scale(2, 2), je.draw(Qe), this.texture.update(), this.widthPx = je.width, this.heightPx = je.height, this.plane.sG(!0)
      }
    }
    var Ee = je(151),
      Ve = je(43179);
    const ue = Oe.e - .05;
    class Ze {
      constructor(ee, Qe, je) {
        this.camera = ee, this.scale = Qe, this.pitch = je, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ee, Qe) {
        this.worn.set(ee, Qe), this.raise()
      }
      setFits(ee) {
        this.fits = ee, this.raise()
      }
      orbit(ee) {
        this.raiseTo(0), ee(), this.raise()
      }
      raise() {
        let ee = 0;
        for (const [je, le] of this.worn) {
          var Qe;
          ee = Math.max(ee, null !== (Qe = (0, Ee.c)(Ve.e[je], le)) && void 0 !== Qe ? Qe : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ee / 64 + .1 - ue) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ee) {
        const {
          fov: Qe
        } = this.camera, je = this.pitch, le = ee => Math.cos(je) + Math.sin(je) * Math.tan(je - Math.PI / 2 + ee), Me = (ee - this.applied) / (le(Qe / 2) - le(-Qe / 2));
        this.camera.radius += Me, this.camera.target.y -= Me * le(-Qe / 2), this.applied = ee
      }
    }
    var De = je(42342),
      eQ = je(41629);
    const QQ = (0, eQ.j)(eQ.d, De.s);
    class jQ {
      constructor(ee, Qe) {
        this.animator = ee, this.attachments = Qe, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(ee) {
        ee !== this.walk && (this.release(), this.walk = ee, this.cycle = 0)
      }
      write(ee) {
        const {
          walk: Qe,
          animator: je
        } = this;
        null !== Qe && (je.isAnimationPlaying(Ye.f.Emote) ? this.release() : (this.cycle = (this.cycle + ee * QQ) % 1, Qe.bodyPose(je).apply(je, Qe.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Qe, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var lQ = je(41998),
      MQ = je(40992),
      aQ = (je(45533), je(44920), je(45538), je(37185)),
      RQ = je(39416),
      nQ = je(45598);
    let YQ, rQ, oQ, KQ, iQ, AQ, wQ, fQ, NQ, PQ, mQ, pQ, cQ, vQ;
    const SQ = 8.33,
      hQ = document.createElement("canvas");
    async function GQ() {
      await new Promise((ee => {
        setTimeout((() => {
          ee()
        }), 100)
      }))
    }
    hQ.classList.add("CharCustomisationPreviewCanvas");
    const FQ = {};

    function gQ(ee, Qe) {
      if (!KQ) return;
      const Re = (0, Me.i)();
      if (Re.zC(!1), le.c.Player.meshApi.updatePlayerCosmetic(Re.TE, wQ, ee, Qe, !0), pQ.wear(ee, Qe), "cape" === ee)
        if (Qe === ae.c) iQ.sG(!1);
        else {
          iQ.sG(!0);
          iQ.material.diffuseTexture = new Ne.c(je(42795)(`./cape_${Qe}.png`), iQ.yE(), {
            invertY: !1,
            samplingMode: Ne.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== ee ? "pet" === ee ? FQ.pet = PQ.setPet(Qe) : "aura" === ee ? FQ.aura = PQ.setAura(Qe) : FQ[ee] = NQ.update(ee, Qe) : vQ.set((0, lQ.d)(Qe))
    }

    function tQ(ee, Qe) {
      const [je, le] = (0, RQ.c)(ee, Qe, window.devicePixelRatio);
      YQ.setSize(Math.max(je, Math.floor(ee)), Math.max(le, Math.floor(Qe)))
    }
    let BQ = 0;
    class zQ {
      constructor(ee, Qe) {
        var je;
        this.framing = Qe, this.ready = cQ, this.dev = {
          canvas: () => hQ,
          captureFrame: ee => (0, nQ.e)((() => this.closed ? null : hQ), (ee => {
            const Qe = oQ.onAfterRenderObservable.addOnce(ee);
            return () => {
              oQ.onAfterRenderObservable.remove(Qe)
            }
          }), ee),
          isolateHead(ee) {
            const Qe = AQ.getNodeNames(wQ);
            for (let je = 0; je < Qe.length; je++) "HeadMesh" !== Qe[je] && "__root__" !== Qe[je] && "TorsoNode" !== Qe[je] && AQ.setNodeEnabled(wQ, je, !1);
            if (ee) {
              const ee = AQ.getNamedNode(wQ, "HeadMesh");
              AQ.setNodeDisableColorWrite(wQ, ee, !0, (ee => {
                const Qe = new fe.StandardMaterial(`${ee.name}_depthOnly`, ee.yE());
                return Qe.disableColorWrite = !0, Qe
              }))
            }
            AQ.setPosition(wQ, 0, -12, 0), mQ.set(null), gQ("pet", "pet_none"), gQ("aura", "aura_none"), gQ("walk", "walk_none")
          },
          fitOutfit: ee => {
            pQ.setFits(ee && "player" === this.framing)
          },
          isolatePet() {
            const ee = AQ.getNodeNames(wQ).length;
            for (let Qe = 0; Qe < ee; Qe++) AQ.setNodeEnabled(wQ, Qe, !1);
            iQ.sG(!1), gQ("aura", "aura_none"), mQ.set(null), PQ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (je = mQ) || void 0 === je || je.set(null);
        const le = ee.getBoundingClientRect();
        tQ(le.width, le.height), BQ++, YQ.stopRenderLoop(), YQ.runRenderLoop((() => {
          var ee, Qe, je, le, Me;
          const ae = YQ.getDeltaTime();
          null === (ee = vQ) || void 0 === ee || ee.write(ae), null === (Qe = fQ) || void 0 === Qe || Qe.render(ae);
          const Re = performance.now() / 1e3;
          null === (je = NQ) || void 0 === je || je.writePoses(Re), null === (le = PQ) || void 0 === le || le.writePose(Re), null === (Me = mQ) || void 0 === Me || Me.update(rQ, pQ.rise), oQ.render()
        }))
      }
      isReady() {
        return !!KQ
      }
      setCosmetic(ee, Qe) {
        gQ(ee, Qe)
      }
      setArmour(ee) {}
      setParked(ee) {}
      setStill(ee) {}
      setNametag(ee) {
        var Qe;
        null === (Qe = mQ) || void 0 === Qe || Qe.set(ee)
      }
      playEmote(ee) {
        if (!fQ) return;
        if (!ee) return void fQ.stopAnimation(Ye.f.Emote);
        const Qe = (0, Re.d)((0, ne.g)(ee).animation);
        fQ.startAnimation(Qe, Ye.f.Emote, 0, ne.e)
      }
      async untilDrawn(ee) {
        if (await GQ(), "cape" === ee && iQ) {
          const ee = iQ.material,
            Qe = null === ee || void 0 === ee ? void 0 : ee.diffuseTexture;
          Qe && !Qe.isReady() && (await new Promise((ee => {
            Qe.onLoadObservable.addOnce((() => {
              ee()
            }))
          })), await GQ())
        }
        FQ[ee] && (await FQ[ee], await GQ()), await oQ.whenReadyAsync(), await new Promise((ee => {
          oQ.onAfterRenderObservable.addOnce((() => {
            ee()
          }))
        }))
      }
      setOrbit(ee) {
        LQ(ee)
      }
      resetCamera() {
        rQ.inertialAlphaOffset = 0, rQ.inertialBetaOffset = 0, rQ.inertialRadiusOffset = 0, pQ.setFits("player" === this.framing), LQ(aQ.d[this.framing])
      }
      resize(ee, Qe) {
        tQ(ee, Qe)
      }
      close() {
        var ee;
        this.closed || (this.closed = !0, BQ--, 0 === BQ && (YQ.stopRenderLoop(), null === (ee = mQ) || void 0 === ee || ee.set(null)))
      }
    }

    function LQ(ee) {
      let {
        yaw: Qe,
        pitch: je,
        radius: le,
        target: Me
      } = ee;
      pQ.orbit((() => {
        rQ.alpha = Qe, rQ.beta = je, le && (rQ.radius = le), Me && rQ.target.set(Me[0], Me[1], Me[2])
      }))
    }

    function TQ(ee, Qe) {
      return ee.appendChild(hQ), YQ || function() {
        YQ = new re.b(hQ, !0, {
          preserveDrawingBuffer: !0
        });
        const ee = (0, Me.i)();
        YQ.kRe = ee.CK.engine.kRe, oQ = new oe.e(YQ), oQ.clearColor = new we.e(0, 0, 0, 0), oQ.ambientColor = new we.Color3(1, 1, 1), rQ = new Ke.d("PP", 0, 0, 1, ie.Qf.Zero(), oQ), rQ.attachControl(hQ, !0), rQ.panningSensibility = 0, pQ = new Ze(rQ, SQ, aQ.d.player.pitch), cQ = (0, le.s)("Player", oQ, !0).then((Qe => {
          KQ = Qe.meshApi, iQ = Qe.capeMesh, AQ = ee.CK.XE, wQ = (0, le.i)("Player", SQ, !0, !0), AQ.setPosition(wQ, 0, -SQ, 0);
          const je = AQ.getNamedNode(wQ, "BodyMesh");
          AQ.attachTransformNode(iQ, wQ, je), AQ.set(wQ, "aOpacity", 1), AQ.sZ(wQ, "aOpacity", 1), NQ = new me.c(oQ, AQ, wQ), PQ = new Te(oQ, SQ), mQ = new xe(oQ, SQ), fQ = new Pe.AnimatorState, fQ.xi = ee, fQ.thinInstMgr = AQ, fQ.uE = wQ, fQ.QRe = AQ.wRe(wQ, 0), fQ.modelLifeformType = "Player", fQ.nodeNameAliases = (0, MQ.d)("Player").nodeNameAliases, vQ = new jQ(fQ, NQ);
          const Me = iQ.wZ().boundingBox;
          iQ.position.y = ((24 - Me.maximum.y + Me.minimum.y) / 2 - 1 / 32) / SQ, iQ.position.z = -1 / SQ, iQ.rotationQuaternion = null;
          const ae = Math.PI / 18,
            Re = Me.maximum.y / SQ;
          iQ.rotation.x = ae;
          const ne = Math.cos(ae),
            Ye = Math.sin(ae);
          iQ.position.y += Re * (1 - ne) + 0 * Ye, iQ.position.z -= Re * Ye + 0 * (1 - ne);
          const re = new fe.StandardMaterial("capeMaterial", iQ.yE());
          iQ.material = re;
          const oe = new we.Color3(1, 1, 1);
          re.diffuseColor = new we.Color3, re.specularColor = new we.Color3, re.emissiveColor = new we.Color3, re.ambientColor = new we.Color3, oe.scaleToRef(.43, re.diffuseColor), oe.scaleToRef(1.75, re.ambientColor), re.freeze();
          const Ke = new Ae.d("light", new ie.Qf(-.1, 1, -.3), oQ);
          Ke.diffuse = new we.Color3(1, 1, 1), Ke.specular = new we.Color3(1, 1, 1), Ke.groundColor = new we.Color3(.5, .5, .5)
        }))
      }(), new zQ(ee, Qe)
    }
  },
  45538: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CapeMaterialPlugin: () => ce,
      HueTintMaterialPlugin: () => ve,
      LifeformMaterialPlugin: () => Se,
      OverlayMaterialPlugin: () => he
    });
    var le = je(45544),
      Me = je(41874);
    class ae extends((0, le.f)(Me.e)) {}(0, le.j)(Me.e, ae);
    var Re = je(41170);
    class ne extends((0, le.f)(Re.f)) {}(0, le.j)(Re.f, ne);
    var Ye = je(41725);
    class re extends((0, le.f)(Ye.f)) {}(0, le.j)(Ye.f, re);
    var oe = je(41186),
      Ke = je(44687),
      ie = je(41183);
    class Ae extends((0, le.f)(ie.f)) {
      constructor(ee, Qe, je) {
        super(ee, Qe, je), (0, oe.i)(ee)
      }
      dispose(ee) {
        (0, oe.k)(this._material), super.dispose(ee)
      }
    }(0, le.j)(ie.f, Ae), (0, ie.j)({
      disableUnusedSpecularTerm: le.d,
      isLightingDisabled: ee => ee instanceof Ke.StandardMaterial && ee.disableLighting
    });
    var we = je(42679);
    class fe extends((0, le.f)(we.i)) {}(0, le.j)(we.i, fe);
    var Ne = je(42788),
      Pe = je(41055),
      me = je(41996),
      pe = je(41177);
    class ce extends((0, le.f)(Ne.d)) {}(0, le.j)(Ne.d, ce);
    class ve extends((0, le.f)(Pe.e)) {}(0, le.j)(Pe.e, ve);
    class Se extends((0, le.f)(me.k)) {}(0, le.j)(me.k, Se);
    class he extends((0, le.f)(pe.d)) {}(0, le.j)(pe.d, he)
  },
  37024: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(1539);

    function Me() {
      var ee, Qe;
      return null !== (ee = null === (Qe = screen.orientation) || void 0 === Qe ? void 0 : Qe.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const ae = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Me() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Me(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, le.Ef)(new Error("Game view size held for 60 s"))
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
        let Qe = !1;
        return () => {
          if (Qe && this.isHeld()) return null;
          const je = ee();
          return Qe ||= null !== je, je
        }
      }
      onRelease(ee) {
        return this.resizers.add(ee), () => {
          this.resizers.delete(ee)
        }
      }
    }
  },
  45598: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      return new Promise((le => {
        const Me = setTimeout((() => {
            ae(), le(null)
          }), je),
          ae = Qe((() => {
            clearTimeout(Me);
            const Qe = ee();
            le(null === Qe ? null : function(ee) {
              if (0 === ee.width || 0 === ee.height) return null;
              const Qe = document.createElement("canvas");
              Qe.width = ee.width, Qe.height = ee.height;
              const je = Qe.getContext("2d");
              return je ? (je.drawImage(ee, 0, 0), Qe) : null
            }(Qe))
          }))
      }))
    }
    je.d(Qe, {
      e: () => le
    })
  },
  39416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => ae
    });
    const le = 4e5,
      Me = 2;

    function ae(ee, Qe, je) {
      let [ae, Re] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Qe], ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : le, Ye = Math.min(Number.isFinite(je) && je > 0 ? je : 1, Me);
      const re = Math.max(0, ae, ee) * Math.max(0, Re, Qe) * Ye * Ye;
      return re > ne && (Ye *= Math.sqrt(ne / re)), [Math.max(1, Math.floor(Math.max(0, ee) * Ye)), Math.max(1, Math.floor(Math.max(0, Qe) * Ye))]
    }
  },
  11213: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      f: () => Re,
      g: () => ne,
      h: () => Ye
    });
    var le = je(28);
    const Me = "touchSprintChanged";
    let ae = !0;

    function Re() {
      return ae
    }

    function ne(ee) {
      ee !== ae && (ae = ee, le.i.iK(Me, ee))
    }

    function Ye(ee, Qe) {
      return null !== ee && null !== Qe && ee > Qe
    }
  },
  45544: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => be,
      f: () => pe,
      j: () => Ve
    });
    var le = je(44687),
      Me = je(45550),
      ae = je(45585),
      Re = je(45554),
      ne = je(41692),
      Ye = je(41696),
      re = je(41699),
      oe = je(41708),
      Ke = je(41149),
      ie = je(41094),
      Ae = je(41099),
      we = je(45563),
      fe = je(41077),
      Ne = je(41087),
      Pe = je(41069);

    function me(ee, Qe) {
      return Object.assign((function(ee, je, le, Me) {
        return Qe(this.featureState, ee, je, le, Me)
      }), {
        pK: ee
      })
    }

    function pe(ee) {
      const Qe = class extends we.c {
          constructor(Qe, je) {
            const le = (0, Ne.fb)(Qe),
              Me = le && (0, Ne.w)(le, ee.name);
            for (var ae = arguments.length, Re = new Array(ae > 2 ? ae - 2 : 0), ne = 2; ne < ae; ne++) Re[ne - 2] = arguments[ne];
            super(Qe, ee.name, ee.priority, Me ? Me.defines : ee.defines(...Re), !1), this.featureState = void 0, this.featureState = je, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ne.A)(this._material, ee, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ee.className
          }
          isCompatible(ee) {
            return ee === Pe.c.GLSL || ee === Pe.c.WGSL
          }
        },
        je = (0, fe.g)(ee);
      for (const [le, Me] of Object.entries(fe.d)) {
        const ae = ee[le];
        if (ae) {
          const ee = je[le];
          Object.defineProperty(Qe.prototype, Me, {
            value: me(ae, ee),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Qe
    }
    class ce extends(pe(ne.b)) {}
    var ve = je(44253),
      Se = je(45565),
      he = je(45572);

    function Ge(ee, Qe, je) {
      return (0, he.f)(je, Qe.urls, (() => async function(ee, Qe, je) {
        const {
          width: le
        } = ee[0].getSize(), Me = ee.map(((ee, je) => {
          var Me;
          const ae = Math.round(ee.getSize().height / le),
            Re = null === Qe || void 0 === Qe ? void 0 : Qe[je];
          return {
            pixels: Re && Re.byteLength === le * le * ae * 4 ? Re : null !== (Me = Fe.get(ee.getInternalTexture())) && void 0 !== Me ? Me : ee._readPixelsSync(),
            layers: ae
          }
        })), ae = Math.min(je.Dw().getCaps().texture2DArrayMaxLayerCount, 256), ne = (0, he.c)(Me, le, ae).map((ee => {
          let {
            pixels: Qe,
            layers: Me
          } = ee;
          return {
            atlas: new Se.e(Qe, le, le, Me, ve.b.TEXTUREFORMAT_RGBA, je, !0, !1, Re.c.NEAREST_NEAREST_MIPLINEAR),
            layers: Me
          }
        }));
        return ee.forEach(((ee, Qe) => {
          const le = ee.getInternalTexture();
          Fe.has(le) || (! function(ee, Qe) {
            const je = Qe.createRawTexture(new Uint8Array(4), 1, 1, ve.b.TEXTUREFORMAT_RGBA, !1, !1, Re.c.NEAREST_SAMPLINGMODE);
            ee._hardwareTexture.release(), Qe.unbindAllTextures(), je._swapAndDie(ee, !1)
          }(le, je.Dw()), Fe.set(le, Me[Qe].pixels))
        })), ne
      }(ee, Qe.pixels, je)))
    }
    const Fe = new WeakMap;
    var ge = je(41717);
    class te extends(pe(Ye.g)) {
      constructor(ee, Qe) {
        super(ee, Qe), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Qe.textures.map((ee => ee.mirror)), Qe.useWebGL2 && !Qe.imagesPerAtlas.length && Qe.textureAtlases.splice(0, Qe.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee, Qe) => {
          ee.onLoadObservable.add((ee => {
            this.setTextureArrayData(ee, Qe).catch((ee => {
              console.error(`Failed to build the texture arrays, at atlas ${Qe}`, ee)
            }))
          }))
        })), (0, ge.l)(Qe, ee.shaderLanguage)
      }
      async setTextureArrayData(ee, Qe) {
        const je = this.featureState,
          {
            width: le,
            height: Me
          } = ee.getSize(),
          ae = this._material.shaderLanguage;
        if (!je.useWebGL2) return void(0, ge.e)(this._material, je, Qe, le, Math.round(Me / le), ae);
        if (this.loaded.add(Qe), this.loaded.size < this.mirrors.length) return;
        const Re = await Ge(this.mirrors, je.sources, this._material.yE());
        (0, ge.c)(this._material, je, Re, le, ae)
      }
    }
    var Be = je(45576),
      ze = je(44725),
      Le = je(40907),
      Te = je(45580),
      Ue = je(44852),
      qe = je(44718),
      Je = je(45523),
      We = je(41346),
      Ce = je(45583);
    class ye extends Be.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ie = {
      Mesh: Te.e,
      TransformNode: Je.c,
      AK: Be.b,
      VertexBuffer: Be.d,
      BoundingInfo: ze.d,
      Qf: Le.Qf,
      ArenaBuffer: ye,
      SubMesh: qe.e,
      VertexData: Ue.b,
      MirroredGeometry: Ce.b,
      meshFromArrays: Ce.e,
      plainMeshFromArrays: Ce.i
    };
    (0, We.h)(Ie);
    var He = je(41186);
    class se extends(pe(oe.g)) {
      constructor(ee, Qe) {
        if (super(ee, Qe), ee instanceof le.StandardMaterial && Qe.dirLightCount > 0) {
          const Qe = ee,
            je = Qe._blockDirtyMechanism;
          Qe._blockDirtyMechanism = !0, ee.disableLighting = !0, Qe._blockDirtyMechanism = je;
          const le = (0, Ne.fb)(ee);
          le && (le.disableLighting = !0, (0, Ne.bb)(le))
        }(0, He.i)(ee)
      }
      dispose(ee) {
        (0, He.k)(this._material), super.dispose(ee)
      }
    }

    function be(ee, Qe) {
      if (!(Qe instanceof le.StandardMaterial) || Qe.specularTexture) return;
      const {
        r: je,
        g: Me,
        b: ae
      } = Qe.specularColor;
      0 === je && 0 === Me && 0 === ae && (ee.SPECULARTERM = !1)
    }(0, oe.f)({
      disableUnusedSpecularTerm: be
    });
    var de = je(41113),
      ke = je(41354);
    const Oe = new RegExp(`^#define ${re.e}\\s*$`, "m");
    class Xe extends(pe(re.i)) {
      constructor(ee, Qe) {
        super(ee, Qe), this.sw = !1, Qe.ditherOnlyWhileFading && (ke.e.add(ee), this.prewarmDitherTwins(ee))
      }
      prewarmDitherTwins(ee) {
        const Qe = new WeakSet;
        ee.onEffectCreatedObservable.add((je => {
          let {
            effect: le,
            subMesh: Me
          } = je;
          if (this.featureState.prewarmingDither || Qe.has(le)) return;
          Qe.add(le);
          const ae = null === Me || void 0 === Me ? void 0 : Me.getMesh();
          ae && !Oe.test(le.defines) && ee.yE().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(ae) || Qe.delete(le)
          }))
        }))
      }
      prewarmDither(ee) {
        if (this.sw || ee.mq()) return !1;
        const Qe = new qe.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ee, Qe)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Qe.effect
      }
      dispose(ee) {
        this.sw = !0, super.dispose(ee)
      }
    }
    class xe extends(pe(Ke.b)) {}
    const Ee = new Map;

    function Ve(ee, Qe) {
      Ee.set(ee, Qe)
    }
    Ve(ne.b, ce), Ve(Ye.g, te), Ve(re.i, Xe), Ve(oe.g, se), Ve(Ke.b, xe), (0, ie.d)({
      create: (ee, Qe) => {
        const je = new le.StandardMaterial(ee.name, Qe);
        return (0, de.p)(ee, je), je.detailMap._pluginDefineNames
      },
      write: (ee, Qe, je) => {
        (0, de.P)(ee.mirror, Qe, je)
      },
      addFeature: (ee, Qe, je) => {
        const le = Ee.get(Qe.feature);
        if (!le) throw new Error(`${Qe.feature.name} has no plugin class (registerPluginClass)`);
        new le(ee.mirror, Qe.state, ...je)
      },
      texture: (ee, Qe, je) => {
        let {
          url: le,
          noMipmap: Me,
          invertY: ae,
          samplingMode: ne,
          data: Ye,
          sets: re
        } = je;
        if (!Ye) {
          const je = new Re.c(le, Qe, Me, ae, ne, null, ((ee, Qe) => {
            (0, Ae.T)(le, (0, Ae.gb)(ee, Qe))
          }));
          return Object.assign(je, re), void(0, Ae.J)(ee, je)
        }
        const oe = {},
          Ke = new Promise(((ee, Qe) => {
            oe.onLoad = ee, oe.onError = (ee, je) => {
              Qe(new Error(`${Ye.context}: ${(null===je||void 0===je?void 0:je.message)||ee||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ie,
            bytes: we,
            label: fe
          } = Ye,
          Ne = {
            noMipmap: Me,
            invertY: !1,
            samplingMode: ne,
            ...oe,
            mimeType: ie,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Pe = new Re.c(null, Qe, Ne);
        de.s.set(Pe, Ke), Object.assign(Pe, re), Pe.updateURL(le, we);
        const me = Pe.getInternalTexture();
        me && (me.label = fe), ee.uvSet = Pe.coordinatesIndex, ee.matrix.set((0, de.H)(Pe)), (0, Ae.J)(ee, Pe)
      },
      cube: (ee, Qe, je) => {
        let {
          rootUrl: le,
          files: ae,
          noMipmap: ne,
          luminance: Ye
        } = je;
        const {
          samplingMode: re
        } = ee.sampler, oe = re === (0, Ae.z)(ne) ? null : () => {
          (0, de.G)(Ke, re)
        }, Ke = new Me.c(le, Qe, null, ne, ae, oe, null, (0, Ae.x)(Ye));
        Ke.coordinatesMode = Re.c.SKYBOX_MODE, (0, Ae.J)(ee, Ke)
      },
      canvas: (ee, Qe, je) => {
        let {
          width: le,
          height: Me,
          mipmaps: ne,
          samplingMode: Ye,
          hasAlpha: re = !1,
          wrap: oe = Re.c.CLAMP_ADDRESSMODE
        } = je;
        const Ke = new ae.b(Qe, {
          width: le,
          height: Me
        }, ee, ne, Ye);
        Ke.hasAlpha = re, Ke.wrapU = oe, Ke.wrapV = oe;
        const ie = (0, de.x)(Ke);
        return (0, de.A)(ie, Ke), ie
      }
    })
  },
  45583: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => Ke,
      i: () => ie
    });
    var le = je(45576),
      Me = je(44487),
      ae = je(44725),
      Re = je(44859),
      ne = je(45580),
      Ye = je(44852),
      re = je(41238);
    class oe extends Re.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Qe) => {
          this.releaseUnlessInstanced(Qe)
        }, this.onLinked = null
      }
      link(ee) {
        var Qe;
        (0, re.i)(ee), this.model = ee, null === (Qe = this.onLinked) || void 0 === Qe || Qe.call(this, ee)
      }
      relink() {
        this.release();
        const ee = [];
        for (const Me of Object.values(this._vertexBuffers))
          if (!Me.getIsInstanced()) {
            const {
              byteOffset: Qe,
              byteStride: je,
              type: le,
              normalized: ae
            } = Me;
            ee.push({
              kind: Me.getKind(),
              data: Me.getData(),
              offset: Qe,
              stride: je,
              components: Me.getSize(),
              glType: le,
              isNormalized: ae
            })
          } const Qe = this._indices.length ? this._indices : null,
          {
            minimum: je,
            maximum: le
          } = this.extend;
        this.link(new re.d(ee, Qe, this.getTotalVertices(), new Float64Array(je.XRe()), new Float64Array(le.XRe())))
      }
      copy(ee) {
        if (!this.model) return super.copy(ee);
        const Qe = new oe(ee, this.yE()),
          je = this.xRe(void 0, !0);
        je && Qe.setIndices(je);
        let Re = !1;
        for (const ae in this._vertexBuffers) {
          const ee = this._vertexBuffers[ae],
            je = ee.getData();
          if (!je) continue;
          const ne = ee.getSize(),
            {
              type: Ye,
              byteOffset: re,
              byteStride: oe,
              normalized: Ke
            } = ee;
          Re ||= ee.isUpdatable();
          const ie = ee.getIsInstanced() ? (je instanceof Array ? 4 * je.length : je.byteLength) / oe : this.getTotalVertices(),
            Ae = (0, Me.q)(je, ne, Ye, re, oe, ie, !0),
            we = {
              updatable: ee.isUpdatable(),
              stride: ne,
              type: Ye,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            };
          Qe.setVerticesBuffer(new le.d(this.Dw(), Ae, ae, we), ie)
        }
        return Qe._updatable = Re, Qe._boundingInfo = new ae.d(this.extend.minimum, this.extend.maximum), Qe.relink(), Qe
      }
      static mergeMeshes(ee, Qe, je, le, Me, ae) {
        const Ye = ee[0].yE(),
          re = new ne.e(ee[0].name + "_merged", Ye),
          Ke = new oe(Re.b.RandomId(), Ye, void 0, !1, re);
        try {
          if (!ne.e.MergeMeshes(ee, Qe, je, re, Me, ae)) return re.dispose(), null
        } catch (ie) {
          throw re.dispose(), ie
        }
        return Ke.relink(), re
      }
      removeVerticesData(ee) {
        this.releaseUnlessInstanced(ee), super.removeVerticesData(ee)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ee) {
        var Qe;
        ee && null !== (Qe = this.getVertexBuffer(ee)) && void 0 !== Qe && Qe.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, re.r)(this.model), this.model = null)
      }
    }

    function Ke(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ne.e(ee, je);
      const Me = (0, re.h)(Qe),
        {
          positions: ae,
          normals: Ke,
          uvs: ie,
          indices: Ae,
          named: we = {}
        } = Qe,
        fe = new Ye.b;
      fe.positions = ae, fe.normals = null !== Ke && void 0 !== Ke ? Ke : null, fe.uvs = null !== ie && void 0 !== ie ? ie : null, fe.indices = Ae;
      const Ne = new oe(Re.b.RandomId(), je, fe, !1, le);
      for (const {
          kind: Re,
          components: ne
        }
        of Me.vertexAttributes) Re in we && le.setVerticesData(Re, we[Re], !1, ne);
      return Ne.link(Me), le
    }

    function ie(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Me = new ne.e(ee, je),
        {
          positions: ae,
          normals: Re,
          uvs: re,
          indices: oe
        } = Qe;
      return Object.assign(new Ye.b, {
        positions: ae,
        normals: Re,
        uvs: re,
        indices: oe
      }).applyToMesh(Me, le), Me
    }
  },
  45572: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      const le = Qe * Qe * 4,
        Me = ee[0].layers,
        ae = Me * (ee.length - 1) + ee[ee.length - 1].layers,
        Re = new Uint8Array(ae * le);
      ee.forEach(((Qe, je) => {
        const ae = je + 1 < ee.length ? Math.min(Qe.layers, Me) : Qe.layers;
        Re.set(new Uint8Array(Qe.pixels.buffer, Qe.pixels.byteOffset, ae * le), je * Me * le)
      }));
      const ne = Math.max(1, Math.min(ae, je || ae));
      if (ne === ae) return [{
        pixels: Re,
        layers: ae
      }];
      const Ye = [];
      for (let re = 0; re < ae; re += ne) {
        const ee = Math.min(ae, re + ne);
        Ye.push({
          pixels: Re.slice(re * le, ee * le),
          layers: ee - re
        })
      }
      return Ye
    }
    je.d(Qe, {
      c: () => le,
      f: () => ae
    });
    const Me = new WeakMap;

    function ae(ee, Qe, je) {
      var le, ae;
      const Re = null !== (le = Me.get(ee)) && void 0 !== le ? le : new Map;
      Me.set(ee, Re);
      const ne = null !== (ae = Re.get(Qe[0])) && void 0 !== ae ? ae : [];
      Re.set(Qe[0], ne);
      const Ye = ne.find((ee => ee.urls.length === Qe.length && ee.urls.every(((ee, je) => ee === Qe[je]))));
      if (Ye) return Ye.built;
      const re = {
        urls: [...Qe],
        built: je()
      };
      return ne.push(re), re.built.catch((() => {
        ne.splice(ne.indexOf(re), 1)
      })), re.built
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);