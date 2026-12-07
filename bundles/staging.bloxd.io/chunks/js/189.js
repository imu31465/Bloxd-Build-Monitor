export const id = 189;
export const ids = [189];
export const modules = {
  11011: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      f: () => mb,
      h: () => Fb,
      k: () => Ab,
      l: () => fb,
      n: () => Xb
    });
    var Yb = Qb(30),
      Vb = Qb(2412),
      Hb = Qb(1763),
      Sb = Qb(1744);
    const rb = bb => {
        var Lb, Qb;
        return (0, Sb.m)() && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getGlyphForNoaAction(bb)) && void 0 !== Lb ? Lb : null
      },
      fb = "controllerGlyph:",
      mb = bb => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconName(bb)) && void 0 !== Lb ? Lb : `${fb}xbox/${bb}`
      },
      Ab = bb => bb.startsWith(fb),
      Fb = bb => {
        var Lb, Qb;
        return Ab(bb) && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconUrl(bb)) && void 0 !== Lb ? Lb : null
      },
      wb = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Sb.d, Vb.f, Vb.c],
      Xb = bb => {
        const Lb = wb.map((Lb => Yb.i.subscribe(Lb, bb)));
        return () => {
          for (const bb of Lb) Yb.i.unsubscribe(bb)
        }
      }
  },
  45215: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => wb,
      i: () => Gb,
      m: () => Xb,
      p: () => Tb
    });
    var Yb = Qb(424),
      Vb = Qb(2891),
      Hb = Qb(134),
      Sb = Qb(40620),
      rb = Qb(40850),
      fb = Qb(40710),
      mb = Qb(41086);
    class Ab {
      constructor(bb, Lb) {
        this.pose = bb, this.nodes = void 0, this.nodes = bb.boneNames.map((bb => Lb.get(bb)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(bb, Lb), (0, mb.p)(this.pose, this.nodes)
      }
    }

    function Fb(bb) {
      bb.unfreezeWorldMatrix();
      for (const Lb of bb.getChildren()) Fb(Lb)
    }
    async function wb(bb, Lb, Qb, Yb) {
      let {
        keepTransforms: Vb,
        backFaceCulling: Hb
      } = Yb;
      const Sb = await (0, fb.k)(Lb, bb),
        rb = (0, fb.e)(null !== Qb && void 0 !== Qb ? Qb : Lb, bb, void 0, Hb);
      (0, fb.l)(Sb, rb, {
        keepTransforms: Vb,
        backFaceCulling: Hb,
        onProcessedMesh: Lb => {
          bb.Mrb(Lb, !1), Lb.isVisible = !1
        }
      });
      for (const fb of Sb.rootNodes) Fb(fb);
      return Sb
    }

    function Xb(bb, Lb) {
      for (const Qb of [bb, ...bb.getChildMeshes()]) "isVisible" in Qb && (Qb.isVisible = Lb)
    }

    function Gb(bb) {
      const Lb = new Map;
      for (const Qb of bb.getNodes()) Lb.set(Qb.name, Qb);
      return Lb
    }

    function Tb(bb, Lb, Qb, Yb) {
      Xb(bb, !0), (0, fb.t)(bb, Lb.overlayColour), Qb.attachTransformNode(bb, Yb, Qb.getNamedNode(Yb, Lb.destNode))
    }
    class kb {
      constructor(bb, Lb, Qb) {
        this.hT = bb, this.thinInstMgr = Lb, this.p_ = Qb, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(bb) {
        const {
          modelGlb: Lb,
          texture: Qb,
          animation: Yb
        } = bb, Vb = (0, fb.h)(Lb, Qb);
        return Vb in this.modelCache || (this.modelCache[Vb] = (async () => {
          try {
            const Vb = Gb(await wb(this.hT, Lb, Qb, (0, rb.e)(bb))),
              Hb = void 0 === Yb ? null : (0, mb.i)(Yb, (bb => {
                const Lb = Vb.get(bb);
                return Lb ? (0, mb.h)(Lb) : null
              }));
            return {
              nodesByName: Vb,
              bones: null === Hb ? null : new Ab(Hb, Vb)
            }
          } catch (Hb) {
            throw delete this.modelCache[Vb], console.error(`Failed to load preview attachment ${Vb}:`, Hb), Hb
          }
        })()), this.modelCache[Vb]
      }
      async update(bb, Lb) {
        var Qb;
        const {
          thinInstMgr: Hb,
          p_: Sb
        } = this;
        this.cosmeticNames[bb] = Lb;
        const rb = this.attachmentsByType[bb];
        if (rb)
          for (const {
              mesh: Vb,
              destNode: mb,
              bones: Ab,
              walkPosed: Fb
            }
            of rb) {
            null !== Ab && (0, Yb.gb)(this.shownBones, Ab), null === Fb || void 0 === Fb || Fb.write(0, 0), Xb(Vb, !1);
            const bb = Hb.getNamedNode(Sb, mb);
            Hb.detachTransformNodeIfFound(Vb, Sb, bb)
          }
        this.attachmentsByType[bb] = [];
        const fb = (0, Vb.k)(bb, Lb);
        if (null !== fb && void 0 !== fb && null !== (Qb = fb.attachments) && void 0 !== Qb && Qb.length)
          for (const Yb of fb.attachments) {
            let Qb;
            try {
              Qb = await this.loadModel(Yb)
            } catch {
              continue
            }
            if (this.cosmeticNames[bb] !== Lb) return;
            const Vb = Qb.nodesByName.get(Yb.modelNode);
            Vb ? (Tb(Vb, Yb, Hb, Sb), this.attachmentsByType[bb].push({
              mesh: Vb,
              modelGlb: Yb.modelGlb,
              destNode: Yb.destNode,
              nodesByName: Qb.nodesByName,
              bones: Qb.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== Qb.bones && this.shownBones.push(Qb.bones)) : console.error(`Preview attachment node ${Yb.modelNode} not found in ${Yb.modelGlb}`)
          }
      }
      writeWalk(bb, Lb, Qb) {
        for (const Yb in this.attachmentsByType)
          for (const Vb of this.attachmentsByType[Yb]) {
            const Yb = null === Vb.bones ? (0, Hb.b)(bb.attachmentClips, Vb.modelGlb) : void 0,
              Sb = void 0 === Yb ? null : ib(Vb, Yb);
            null !== Sb && (Sb.write(Lb * Sb.lengthSeconds, Qb), Vb.walkPosed = 0 === Qb ? null : Sb)
          }
      }
      writePoses(bb) {
        for (const Lb of this.shownBones) Lb.write(bb)
      }
    }

    function ib(bb, Lb) {
      let Qb = bb.walkBones.get(Lb);
      if (void 0 === Qb) {
        const {
          nodesByName: Yb
        } = bb, Vb = (0, mb.i)(Lb, (bb => {
          const Lb = Yb.get(bb);
          return Lb ? (Lb.rotationQuaternion ??= Sb.Quaternion.FromEulerVector(Lb.rotation), (0, mb.h)(Lb)) : null
        }));
        Qb = null === Vb ? null : new Ab(Vb, Yb), bb.walkBones.set(Lb, Qb)
      }
      return Qb
    }
  },
  45288: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      openCharacterPreview: () => oL
    });
    var Yb = Qb(41683),
      Vb = Qb(2962),
      Hb = Qb(717),
      Sb = Qb(40692),
      rb = Qb(2896),
      fb = Qb(40680),
      mb = Qb(43994),
      Ab = Qb(44275),
      Fb = Qb(45190),
      wb = Qb(40620),
      Xb = Qb(44442),
      Gb = Qb(40741),
      Tb = Qb(44453),
      kb = Qb(45242),
      ib = Qb(40612),
      ab = Qb(45215),
      lb = Qb(45212),
      Nb = Qb(40811),
      sb = Qb(42404),
      xb = Qb(40830),
      zb = Qb(42837),
      Pb = Qb(42849),
      gb = Qb(42829),
      Jb = Qb(5228),
      eb = Qb(41086);
    const Kb = [0, 1, 0];
    class pb {
      constructor(bb) {
        this.node = bb, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Lb of bb.getChildTransformNodes()) this.nodesByName.set(Lb.name, Lb), this.rests.set(Lb.name, (0, eb.h)(Lb))
      }
      play(bb, Lb) {
        const Qb = this.clip(bb);
        Qb && (Qb.pose.pose(Lb), (0, eb.p)(Qb.pose, Qb.nodes))
      }
      clip(bb) {
        let Lb = this.clips.get(bb);
        if (void 0 === Lb) {
          const Qb = (0, eb.i)(bb, (bb => {
            var Lb;
            return null !== (Lb = this.rests.get(bb)) && void 0 !== Lb ? Lb : null
          }));
          Lb = Qb && {
            pose: Qb,
            nodes: Qb.boneNames.map((bb => this.nodesByName.get(bb)))
          }, this.clips.set(bb, Lb)
        }
        return Lb
      }
    }

    function Mb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new wb.jG(bb[0] * Lb, bb[1] * Lb, bb[2] * Lb)
    }
    class ob {
      constructor(bb, Lb) {
        this.hT = bb, this.scale = Lb, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(bb) {
        var Lb;
        this.petName = bb, null === (Lb = this.shownPet) || void 0 === Lb || Lb.node.NK(!1), this.shownPet = null;
        const Qb = (0, xb.h)(bb);
        if (!Qb) return;
        let Yb;
        try {
          Yb = await this.petNode(Qb.model)
        } catch {
          return
        }
        this.petName === bb && (Yb.node.NK(!0), this.shownPet = Yb)
      }
      setAura(bb) {
        const Lb = (0, xb.e)(bb);
        return bb === this.auraName && Lb === this.auraTuning || (this.auraName = bb, this.auraTuning = Lb, this.auraDrawn = this.showAura(bb, Lb)), this.auraDrawn
      }
      async showAura(bb, Lb) {
        var Qb, Yb, Vb;
        const Hb = ++this.auraSeq;
        if (null === (Qb = this.aura) || void 0 === Qb || Qb.dispose(!1), this.aura = null, !Lb) return;
        const Sb = await (0, sb.j)().catch((Lb => (console.error(`Couldn't load the preview's particles for ${bb}:`, Lb), null)));
        if (!Sb || Hb !== this.auraSeq) return;
        const {
          scale: rb
        } = this, {
          opts: fb,
          half: mb
        } = (0, Pb.e)(Lb), Ab = Sb(this.hT, `aura|${bb}`, fb.capacity), Fb = this.particleTexture(Lb.particles.texture);
        Ab.texture = Fb, (0, gb.c)(Ab, {
          ...fb,
          minSize: fb.minSize * rb,
          maxSize: fb.maxSize * rb,
          minEmitPower: fb.minEmitPower * rb,
          maxEmitPower: fb.maxEmitPower * rb,
          gravity: fb.gravity && [fb.gravity[0] * rb, fb.gravity[1] * rb, fb.gravity[2] * rb]
        }), Ab.emitRate = fb.emitRate, Ab.createBoxEmitter(Mb(null !== (Yb = fb.dir1) && void 0 !== Yb ? Yb : Kb), Mb(null !== (Vb = fb.dir2) && void 0 !== Vb ? Vb : Kb), Mb(mb, -rb), Mb(mb, rb));
        const [Xb, Gb, Tb] = Lb.offset;
        Ab.emitter = new wb.jG(Xb * rb, (Gb - 1) * rb, Tb * rb), Ab.start(), this.aura = Ab;
        const kb = Fb.mirror;
        kb.isReady() || kb.loadingError || await new Promise((Lb => {
          kb.onLoadObservable.addOnce((() => {
            Lb()
          })), kb.getInternalTexture().onErrorObservable.addOnce((Qb => {
            let {
              message: Yb
            } = Qb;
            console.error(`Preview aura ${bb}'s texture failed to load: ${Yb}`), Lb()
          }))
        }))
      }
      writePose(bb) {
        var Lb;
        if (!this.shownPet) return;
        const Qb = (0, xb.h)(this.petName),
          {
            scale: Yb
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Qb);
        const [Vb, Hb, Sb] = Qb.followOffset, {
          node: rb
        } = this.shownPet;
        rb.position.set(Vb * Yb, (Hb + (0, zb.h)(Qb, bb) - 1) * Yb, Sb * Yb), rb.rotation.y = Qb.yawOffset, rb.gF.sYb(Qb.scale * Yb), null !== (Lb = Qb.clips) && void 0 !== Lb && Lb.fly && this.shownPet.play(Qb.clips.fly, bb)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(bb, Lb) {
        var Qb, Yb, Vb;
        const {
          node: Hb
        } = bb;
        Hb.position.sYb(0), Hb.rotation.y = Lb.yawOffset, Hb.gF.sYb(1);
        const Sb = null !== (Qb = null === (Yb = Lb.clips) || void 0 === Yb ? void 0 : Yb.perch) && void 0 !== Qb ? Qb : null === (Vb = Lb.clips) || void 0 === Vb ? void 0 : Vb.fly;
        Sb && bb.play(Sb, 0);
        const {
          min: rb,
          max: fb
        } = Hb.getHierarchyBoundingVectors(!0), mb = 2 * this.scale / (fb.y - rb.y);
        Hb.gF.sYb(mb), Hb.position.set(-(rb.x + fb.x) / 2 * mb, -(rb.y + fb.y) / 2 * mb, -(rb.z + fb.z) / 2 * mb)
      }
      petNode(bb) {
        let Lb = this.petNodes.get(bb);
        return Lb || (Lb = (0, ab.e)(this.hT, bb, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Lb => {
          const Qb = new lb.b(`pet|${bb}`, this.hT);
          Qb.NK(!1);
          for (const bb of Lb.rootNodes) bb.parent = Qb, (0, ab.m)(bb, !0);
          return new pb(Qb)
        }), (Lb => {
          throw this.petNodes.delete(bb), console.error(`Failed to load preview pet ${bb}:`, Lb), Lb
        })), this.petNodes.set(bb, Lb)), Lb
      }
      particleTexture(bb) {
        let Lb = this.particleTextures.get(bb);
        return Lb || (Lb = (0, Nb.w)(this.hT, (0, Jb.f)(bb)), this.particleTextures.set(bb, Lb)), Lb
      }
    }
    var jb = Qb(44600),
      Ib = Qb(44613),
      Eb = Qb(44625);

    function Ob(bb) {
      const Lb = [],
        Qb = [],
        Yb = [],
        Vb = [],
        Hb = void 0 !== bb.width ? bb.width : void 0 !== bb.size ? bb.size : 1,
        Sb = void 0 !== bb.height ? bb.height : void 0 !== bb.size ? bb.size : 1,
        rb = 0 === bb.sideOrientation ? 0 : bb.sideOrientation || Ib.c.DEFAULTSIDE,
        fb = Hb / 2,
        mb = Sb / 2;
      Qb.push(-fb, -mb, 0), Yb.push(0, 0, -1), Vb.push(0, Eb.d ? 1 : 0), Qb.push(fb, -mb, 0), Yb.push(0, 0, -1), Vb.push(1, Eb.d ? 1 : 0), Qb.push(fb, mb, 0), Yb.push(0, 0, -1), Vb.push(1, Eb.d ? 0 : 1), Qb.push(-fb, mb, 0), Yb.push(0, 0, -1), Vb.push(0, Eb.d ? 0 : 1), Lb.push(0), Lb.push(1), Lb.push(2), Lb.push(0), Lb.push(2), Lb.push(3), Ib.c._ComputeSides(rb, Qb, Lb, Yb, Vb, bb.frontUVs, bb.backUVs);
      const Ab = new Ib.c;
      return Ab.indices = Lb, Ab.positions = Qb, Ab.normals = Yb, Ab.uvs = Vb, Ab
    }

    function Bb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Yb = new jb.b(bb, Qb);
      Lb.sideOrientation = jb.b._GetDefaultSideOrientation(Lb.sideOrientation), Yb._originalBuilderSideOrientation = Lb.sideOrientation;
      return Ob(Lb).applyToMesh(Yb, Lb.updatable), Lb.sourcePlane && (Yb.translate(Lb.sourcePlane.normal, -Lb.sourcePlane.d), Yb.setDirection(Lb.sourcePlane.normal.scale(-1))), Yb
    }
    let hb = !1;
    hb || (hb = !0, Ib.c.CreatePlane = Ob, jb.b.CreatePlane = (bb, Lb, Qb, Yb, Vb) => Bb(bb, {
      size: Lb,
      width: Lb,
      height: Lb,
      sideOrientation: Vb,
      updatable: Yb
    }, Qb));
    var tb = Qb(45284),
      Cb = Qb(45277),
      qb = Qb(39200),
      ub = Qb(39215),
      cb = Qb(39291),
      yb = Qb(42533),
      Wb = Qb(42558),
      Db = Qb(42538);
    class Ub {
      constructor(bb, Lb) {
        this.scale = Lb, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new tb.b("previewNametag", this.canvas, bb, !1, kb.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Qb = new Tb.StandardMaterial("previewNametag", bb);
        Qb.diffuseTexture = this.texture, Qb.useAlphaFromDiffuseTexture = !0, Qb.emissiveColor = Gb.Color3.White(), Qb.disableLighting = !0, this.plane = Bb("previewNametag", {
          size: 1
        }, bb), this.plane.material = Qb, this.plane.billboardMode = Cb.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Db.c, this.plane.CT = !1, this.plane.NK(!1)
      }
      set(bb) {
        var Lb;
        if (bb !== this.shown) {
          if (this.shown = bb, null === (Lb = this.stopRedrawing) || void 0 === Lb || Lb.call(this), this.stopRedrawing = null, null === bb || void 0 === bb || !bb.name) return this.heightPx = 0, void this.plane.NK(!1);
          cb.n.untilLoadedFor(bb.name).then((() => {
            this.shown === bb && (this.draw(bb), this.stopRedrawing = (0, cb.j)((() => {
              this.draw(bb)
            })))
          }))
        }
      }
      update(bb, Lb) {
        if (0 === this.heightPx) return;
        const Qb = -this.scale,
          Yb = Wb.d + Lb,
          Vb = Yb * this.scale + Qb,
          Hb = bb.position,
          Sb = Math.hypot(Hb.x, Hb.y - Vb, Hb.z) / this.scale,
          rb = 2 * Sb * Math.tan(bb.fov / 2) * bb.MG().getAspectRatio(bb),
          fb = Math.min((0, Wb.g)(Sb), .9 * rb / (yb.c.TEXT_PLANE_RATIO * this.widthPx)),
          mb = fb * yb.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, Qb + (Yb + .5 * mb - .05) * this.scale, 0);
        const Ab = fb * yb.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.gF.set(Ab * this.widthPx, Ab * this.heightPx, 1)
      }
      draw(bb) {
        const Lb = (0, qb.b)(this.canvas),
          Qb = (0, ub.b)({
            name: bb.name,
            ranks: bb.ranks,
            colour: bb.nameColour,
            mesh: !0
          }, Lb, cb.t);
        if (null === Qb) return this.heightPx = 0, void this.plane.NK(!1);
        this.texture.scaleTo(Math.ceil(2 * Qb.width), Math.ceil(2 * Qb.height)), Lb.scale(2, 2), Qb.draw(Lb), this.texture.update(), this.widthPx = Qb.width, this.heightPx = Qb.height, this.plane.NK(!0)
      }
    }
    var Zb = Qb(134),
      nb = Qb(42845);
    const vb = Wb.d - .05;
    class Rb {
      constructor(bb, Lb, Qb) {
        this.camera = bb, this.scale = Lb, this.pitch = Qb, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(bb, Lb) {
        this.worn.set(bb, Lb), this.raise()
      }
      setFits(bb) {
        this.fits = bb, this.raise()
      }
      orbit(bb) {
        this.raiseTo(0), bb(), this.raise()
      }
      raise() {
        let bb = 0;
        for (const [Qb, Yb] of this.worn) {
          var Lb;
          bb = Math.max(bb, null !== (Lb = (0, Zb.b)(nb.d[Qb], Yb)) && void 0 !== Lb ? Lb : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, bb / 64 + .1 - vb) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(bb) {
        const {
          fov: Lb
        } = this.camera, Qb = this.pitch, Yb = bb => Math.cos(Qb) + Math.sin(Qb) * Math.tan(Qb - Math.PI / 2 + bb), Vb = (bb - this.applied) / (Yb(Lb / 2) - Yb(-Lb / 2));
        this.camera.radius += Vb, this.camera.target.y -= Vb * Yb(-Lb / 2), this.applied = bb
      }
    }
    var db = Qb(42058),
      bL = Qb(41358);
    const LL = (0, bL.m)(bL.e, db.v);
    class QL {
      constructor(bb, Lb) {
        this.animator = bb, this.attachments = Lb, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(bb) {
        bb !== this.walk && (this.release(), this.walk = bb, this.cycle = 0)
      }
      write(bb) {
        const {
          walk: Lb,
          animator: Qb
        } = this;
        null !== Lb && (Qb.isAnimationPlaying(fb.h.Emote) ? this.release() : (this.cycle = (this.cycle + bb * LL) % 1, Lb.bodyPose(Qb).apply(Qb, Lb.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Lb, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var YL = Qb(41722),
      VL = Qb(40704),
      HL = (Qb(45222), Qb(44679), Qb(45227), Qb(36893)),
      SL = Qb(39152),
      rL = Qb(45290);
    let fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL, NL, sL;
    const xL = 8.33,
      zL = document.createElement("canvas");
    async function PL() {
      await new Promise((bb => {
        setTimeout((() => {
          bb()
        }), 100)
      }))
    }
    zL.classList.add("CharCustomisationPreviewCanvas");
    const gL = {};

    function JL(bb, Lb) {
      if (!FL) return;
      const Sb = (0, Vb.i)();
      if (Sb.rU(!1), Yb.b.Player.meshApi.updatePlayerCosmetic(Sb.i_, GL, bb, Lb, !0), lL.wear(bb, Lb), "cape" === bb)
        if (Lb === Hb.f) wL.NK(!1);
        else {
          wL.NK(!0);
          wL.material.diffuseTexture = new kb.c(Qb(42485)(`./cape_${Lb}.png`), wL.N_(), {
            invertY: !1,
            samplingMode: kb.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== bb ? "pet" === bb ? gL.pet = iL.setPet(Lb) : "aura" === bb ? gL.aura = iL.setAura(Lb) : gL[bb] = kL.update(bb, Lb) : sL.set((0, YL.c)(Lb))
    }

    function eL(bb, Lb) {
      const [Qb, Yb] = (0, SL.h)(bb, Lb, window.devicePixelRatio);
      fL.setSize(Math.max(Qb, Math.floor(bb)), Math.max(Yb, Math.floor(Lb)))
    }
    let KL = 0;
    class pL {
      constructor(bb, Lb) {
        var Qb;
        this.framing = Lb, this.ready = NL, this.dev = {
          canvas: () => zL,
          captureFrame: bb => (0, rL.b)((() => this.closed ? null : zL), (bb => {
            const Lb = AL.onAfterRenderObservable.addOnce(bb);
            return () => {
              AL.onAfterRenderObservable.remove(Lb)
            }
          }), bb),
          isolateHead(bb) {
            const Lb = XL.getNodeNames(GL);
            for (let Qb = 0; Qb < Lb.length; Qb++) "HeadMesh" !== Lb[Qb] && "__root__" !== Lb[Qb] && "TorsoNode" !== Lb[Qb] && XL.setNodeEnabled(GL, Qb, !1);
            if (bb) {
              const bb = XL.getNamedNode(GL, "HeadMesh");
              XL.setNodeDisableColorWrite(GL, bb, !0, (bb => {
                const Lb = new Tb.StandardMaterial(`${bb.name}_depthOnly`, bb.N_());
                return Lb.disableColorWrite = !0, Lb
              }))
            }
            XL.setPosition(GL, 0, -12, 0), aL.set(null), JL("pet", "pet_none"), JL("aura", "aura_none"), JL("walk", "walk_none")
          },
          fitOutfit: bb => {
            lL.setFits(bb && "player" === this.framing)
          },
          isolatePet() {
            const bb = XL.getNodeNames(GL).length;
            for (let Lb = 0; Lb < bb; Lb++) XL.setNodeEnabled(GL, Lb, !1);
            wL.NK(!1), JL("aura", "aura_none"), aL.set(null), iL.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Qb = aL) || void 0 === Qb || Qb.set(null);
        const Yb = bb.getBoundingClientRect();
        eL(Yb.width, Yb.height), KL++, fL.stopRenderLoop(), fL.runRenderLoop((() => {
          var bb, Lb, Qb, Yb, Vb;
          const Hb = fL.getDeltaTime();
          null === (bb = sL) || void 0 === bb || bb.write(Hb), null === (Lb = TL) || void 0 === Lb || Lb.render(Hb);
          const Sb = performance.now() / 1e3;
          null === (Qb = kL) || void 0 === Qb || Qb.writePoses(Sb), null === (Yb = iL) || void 0 === Yb || Yb.writePose(Sb), null === (Vb = aL) || void 0 === Vb || Vb.update(mL, lL.rise), AL.render()
        }))
      }
      isReady() {
        return !!FL
      }
      setCosmetic(bb, Lb) {
        JL(bb, Lb)
      }
      setArmour(bb) {}
      setParked(bb) {}
      setStill(bb) {}
      setNametag(bb) {
        var Lb;
        null === (Lb = aL) || void 0 === Lb || Lb.set(bb)
      }
      playEmote(bb) {
        if (!TL) return;
        if (!bb) return void TL.stopAnimation(fb.h.Emote);
        const Lb = (0, Sb.g)((0, rb.e)(bb).animation);
        TL.startAnimation(Lb, fb.h.Emote, 0, rb.b)
      }
      async untilDrawn(bb) {
        if (await PL(), "cape" === bb && wL) {
          const bb = wL.material,
            Lb = null === bb || void 0 === bb ? void 0 : bb.diffuseTexture;
          Lb && !Lb.isReady() && (await new Promise((bb => {
            Lb.onLoadObservable.addOnce((() => {
              bb()
            }))
          })), await PL())
        }
        gL[bb] && (await gL[bb], await PL()), await AL.whenReadyAsync(), await new Promise((bb => {
          AL.onAfterRenderObservable.addOnce((() => {
            bb()
          }))
        }))
      }
      setOrbit(bb) {
        ML(bb)
      }
      resetCamera() {
        mL.inertialAlphaOffset = 0, mL.inertialBetaOffset = 0, mL.inertialRadiusOffset = 0, lL.setFits("player" === this.framing), ML(HL.c[this.framing])
      }
      resize(bb, Lb) {
        eL(bb, Lb)
      }
      close() {
        var bb;
        this.closed || (this.closed = !0, KL--, 0 === KL && (fL.stopRenderLoop(), null === (bb = aL) || void 0 === bb || bb.set(null)))
      }
    }

    function ML(bb) {
      let {
        yaw: Lb,
        pitch: Qb,
        radius: Yb,
        target: Vb
      } = bb;
      lL.orbit((() => {
        mL.alpha = Lb, mL.beta = Qb, Yb && (mL.radius = Yb), Vb && mL.target.set(Vb[0], Vb[1], Vb[2])
      }))
    }

    function oL(bb, Lb) {
      return bb.appendChild(zL), fL || function() {
        fL = new mb.e(zL, !0, {
          preserveDrawingBuffer: !0
        });
        const bb = (0, Vb.i)();
        fL.Irb = bb.eF.engine.Irb, AL = new Ab.c(fL), AL.clearColor = new Gb.c(0, 0, 0, 0), AL.ambientColor = new Gb.Color3(1, 1, 1), mL = new Fb.b("ri", 0, 0, 1, wb.jG.Zero(), AL), mL.attachControl(zL, !0), mL.panningSensibility = 0, lL = new Rb(mL, xL, HL.c.player.pitch), NL = (0, Yb.v)("Player", AL, !0).then((Lb => {
          FL = Lb.meshApi, wL = Lb.capeMesh, XL = bb.eF.e_, GL = (0, Yb.i)("Player", xL, !0, !0), XL.setPosition(GL, 0, -xL, 0);
          const Qb = XL.getNamedNode(GL, "BodyMesh");
          XL.attachTransformNode(wL, GL, Qb), XL.set(GL, "aOpacity", 1), XL.w6(GL, "aOpacity", 1), kL = new ab.b(AL, XL, GL), iL = new ob(AL, xL), aL = new Ub(AL, xL), TL = new ib.AnimatorState, TL.gw = bb, TL.thinInstMgr = XL, TL.p_ = GL, TL.ESb = XL.RSb(GL, 0), TL.modelLifeformType = "Player", TL.nodeNameAliases = (0, VL.b)("Player").nodeNameAliases, sL = new QL(TL, kL);
          const Vb = wL.W9().boundingBox;
          wL.position.y = ((24 - Vb.maximum.y + Vb.minimum.y) / 2 - 1 / 32) / xL, wL.position.z = -1 / xL, wL.rotationQuaternion = null;
          const Hb = Math.PI / 18,
            Sb = Vb.maximum.y / xL;
          wL.rotation.x = Hb;
          const rb = Math.cos(Hb),
            fb = Math.sin(Hb);
          wL.position.y += Sb * (1 - rb) + 0 * fb, wL.position.z -= Sb * fb + 0 * (1 - rb);
          const mb = new Tb.StandardMaterial("capeMaterial", wL.N_());
          wL.material = mb;
          const Ab = new Gb.Color3(1, 1, 1);
          mb.diffuseColor = new Gb.Color3, mb.specularColor = new Gb.Color3, mb.emissiveColor = new Gb.Color3, mb.ambientColor = new Gb.Color3, Ab.scaleToRef(.43, mb.diffuseColor), Ab.scaleToRef(1.75, mb.ambientColor), mb.freeze();
          const Fb = new Xb.e("light", new wb.jG(-.1, 1, -.3), AL);
          Fb.diffuse = new Gb.Color3(1, 1, 1), Fb.specular = new Gb.Color3(1, 1, 1), Fb.groundColor = new Gb.Color3(.5, .5, .5)
        }))
      }(), new pL(bb, Lb)
    }
  },
  45227: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CapeMaterialPlugin: () => Nb,
      HueTintMaterialPlugin: () => sb,
      LifeformMaterialPlugin: () => xb,
      OverlayMaterialPlugin: () => zb
    });
    var Yb = Qb(45233),
      Vb = Qb(41601);
    class Hb extends((0, Yb.c)(Vb.d)) {}(0, Yb.f)(Vb.d, Hb);
    var Sb = Qb(40857);
    class rb extends((0, Yb.c)(Sb.d)) {}(0, Yb.f)(Sb.d, rb);
    var fb = Qb(41442);
    class mb extends((0, Yb.c)(fb.g)) {}(0, Yb.f)(fb.g, mb);
    var Ab = Qb(40872),
      Fb = Qb(44453),
      wb = Qb(40868);
    class Xb extends((0, Yb.c)(wb.f)) {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb), (0, Ab.j)(bb)
      }
      dispose(bb) {
        (0, Ab.n)(this._material), super.dispose(bb)
      }
    }(0, Yb.f)(wb.f, Xb), (0, wb.h)({
      disableUnusedSpecularTerm: Yb.b,
      isLightingDisabled: bb => bb instanceof Fb.StandardMaterial && bb.disableLighting
    });
    var Gb = Qb(42371);
    class Tb extends((0, Yb.c)(Gb.f)) {}(0, Yb.f)(Gb.f, Tb);
    var kb = Qb(42478),
      ib = Qb(40756),
      ab = Qb(41714),
      lb = Qb(40866);
    class Nb extends((0, Yb.c)(kb.b)) {}(0, Yb.f)(kb.b, Nb);
    class sb extends((0, Yb.c)(ib.e)) {}(0, Yb.f)(ib.e, sb);
    class xb extends((0, Yb.c)(ab.l)) {}(0, Yb.f)(ab.l, xb);
    class zb extends((0, Yb.c)(lb.c)) {}(0, Yb.f)(lb.c, zb)
  },
  36726: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(1594);

    function Vb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Hb = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const bb of this.resizers) bb()
          }
        }), 1e3)
      }
      heldSizer(bb) {
        let Lb = !1;
        return () => {
          if (Lb && this.isHeld()) return null;
          const Qb = bb();
          return Lb ||= null !== Qb, Qb
        }
      }
      onRelease(bb) {
        return this.resizers.add(bb), () => {
          this.resizers.delete(bb)
        }
      }
    }
  },
  45290: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      return new Promise((Yb => {
        const Vb = setTimeout((() => {
            Hb(), Yb(null)
          }), Qb),
          Hb = Lb((() => {
            clearTimeout(Vb);
            const Lb = bb();
            Yb(null === Lb ? null : function(bb) {
              if (0 === bb.width || 0 === bb.height) return null;
              const Lb = document.createElement("canvas");
              Lb.width = bb.width, Lb.height = bb.height;
              const Qb = Lb.getContext("2d");
              return Qb ? (Qb.drawImage(bb, 0, 0), Lb) : null
            }(Lb))
          }))
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  39152: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Hb
    });
    const Yb = 4e5,
      Vb = 2;

    function Hb(bb, Lb, Qb) {
      let [Hb, Sb] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [bb, Lb], rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Yb, fb = Math.min(Number.isFinite(Qb) && Qb > 0 ? Qb : 1, Vb);
      const mb = Math.max(0, Hb, bb) * Math.max(0, Sb, Lb) * fb * fb;
      return mb > rb && (fb *= Math.sqrt(rb / mb)), [Math.max(1, Math.floor(Math.max(0, bb) * fb)), Math.max(1, Math.floor(Math.max(0, Lb) * fb))]
    }
  },
  11061: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Sb,
      i: () => rb,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = "touchSprintChanged";
    let Hb = !0;

    function Sb() {
      return Hb
    }

    function rb(bb) {
      bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
    }

    function fb(bb, Lb) {
      return null !== bb && null !== Lb && bb > Lb
    }
  },
  45233: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ub,
      c: () => lb,
      f: () => nb
    });
    var Yb = Qb(44453),
      Vb = Qb(45239),
      Hb = Qb(45284),
      Sb = Qb(45242),
      rb = Qb(41415),
      fb = Qb(41420),
      mb = Qb(41424),
      Ab = Qb(41432),
      Fb = Qb(40841),
      wb = Qb(40806),
      Xb = Qb(40811),
      Gb = Qb(45250),
      Tb = Qb(40775),
      kb = Qb(40792),
      ib = Qb(40765);

    function ab(bb, Lb) {
      return Object.assign((function(bb, Qb, Yb, Vb) {
        return Lb(this.featureState, bb, Qb, Yb, Vb)
      }), {
        AF: bb
      })
    }

    function lb(bb) {
      const Lb = class extends Gb.c {
          constructor(Lb, Qb) {
            const Yb = (0, kb.cb)(Lb),
              Vb = Yb && (0, kb.z)(Yb, bb.name);
            for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
            super(Lb, bb.name, bb.priority, Vb ? Vb.defines : bb.defines(...Sb), !1), this.featureState = void 0, this.featureState = Qb, this._pluginManager._addPlugin(this), this._enable(!0), (0, kb.B)(this._material, bb, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return bb.className
          }
          isCompatible(bb) {
            return bb === ib.d.GLSL || bb === ib.d.WGSL
          }
        },
        Qb = (0, Tb.g)(bb);
      for (const [Yb, Vb] of Object.entries(Tb.b)) {
        const Hb = bb[Yb];
        if (Hb) {
          const bb = Qb[Yb];
          Object.defineProperty(Lb.prototype, Vb, {
            value: ab(Hb, bb),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Lb
    }
    class Nb extends(lb(rb.b)) {}
    var sb = Qb(43994),
      xb = Qb(45254),
      zb = Qb(45262);

    function Pb(bb, Lb, Qb) {
      return (0, zb.e)(Qb, Lb.urls, (() => async function(bb, Lb, Qb) {
        const {
          width: Yb
        } = bb[0].getSize(), Vb = bb.map(((bb, Qb) => {
          var Vb;
          const Hb = Math.round(bb.getSize().height / Yb),
            Sb = null === Lb || void 0 === Lb ? void 0 : Lb[Qb];
          return {
            pixels: Sb && Sb.byteLength === Yb * Yb * Hb * 4 ? Sb : null !== (Vb = gb.get(bb.getInternalTexture())) && void 0 !== Vb ? Vb : bb._readPixelsSync(),
            layers: Hb
          }
        })), Hb = Math.min(Qb.MG().getCaps().texture2DArrayMaxLayerCount, 256), rb = (0, zb.b)(Vb, Yb, Hb).map((bb => {
          let {
            pixels: Lb,
            layers: Vb
          } = bb;
          return {
            atlas: new xb.d(Lb, Yb, Yb, Vb, sb.e.TEXTUREFORMAT_RGBA, Qb, !0, !1, Sb.c.NEAREST_NEAREST_MIPLINEAR),
            layers: Vb
          }
        }));
        return bb.forEach(((bb, Lb) => {
          const Yb = bb.getInternalTexture();
          gb.has(Yb) || (! function(bb, Lb) {
            const Qb = Lb.createRawTexture(new Uint8Array(4), 1, 1, sb.e.TEXTUREFORMAT_RGBA, !1, !1, Sb.c.NEAREST_SAMPLINGMODE);
            bb._hardwareTexture.release(), Lb.unbindAllTextures(), Qb._swapAndDie(bb, !1)
          }(Yb, Qb.MG()), gb.set(Yb, Vb[Lb].pixels))
        })), rb
      }(bb, Lb.pixels, Qb)))
    }
    const gb = new WeakMap;
    var Jb = Qb(41437);
    class eb extends(lb(fb.f)) {
      constructor(bb, Lb) {
        super(bb, Lb), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Lb.textures.map((bb => bb.mirror)), Lb.useWebGL2 && !Lb.imagesPerAtlas.length && Lb.textureAtlases.splice(0, Lb.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((bb, Lb) => {
          bb.onLoadObservable.add((bb => {
            this.setTextureArrayData(bb, Lb).catch((bb => {
              console.error(`Failed to build the texture arrays, at atlas ${Lb}`, bb)
            }))
          }))
        })), (0, Jb.g)(Lb, bb.shaderLanguage)
      }
      async setTextureArrayData(bb, Lb) {
        const Qb = this.featureState,
          {
            width: Yb,
            height: Vb
          } = bb.getSize(),
          Hb = this._material.shaderLanguage;
        if (!Qb.useWebGL2) return void(0, Jb.d)(this._material, Qb, Lb, Yb, Math.round(Vb / Yb), Hb);
        if (this.loaded.add(Lb), this.loaded.size < this.mirrors.length) return;
        const Sb = await Pb(this.mirrors, Qb.sources, this._material.N_());
        (0, Jb.b)(this._material, Qb, Sb, Yb, Hb)
      }
    }
    var Kb = Qb(45270),
      pb = Qb(44495),
      Mb = Qb(40620),
      ob = Qb(45277),
      jb = Qb(44613),
      Ib = Qb(44484),
      Eb = Qb(45212),
      Ob = Qb(41056),
      Bb = Qb(45280);
    class hb extends Kb.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const tb = {
      Mesh: ob.d,
      TransformNode: Eb.b,
      VF: Kb.e,
      VertexBuffer: Kb.h,
      BoundingInfo: pb.b,
      jG: Mb.jG,
      ArenaBuffer: hb,
      SubMesh: Ib.b,
      VertexData: jb.c,
      MirroredGeometry: Bb.b,
      meshFromArrays: Bb.c,
      plainMeshFromArrays: Bb.d
    };
    (0, Ob.f)(tb);
    var Cb = Qb(40872);
    class qb extends(lb(Ab.g)) {
      constructor(bb, Lb) {
        if (super(bb, Lb), bb instanceof Yb.StandardMaterial && Lb.dirLightCount > 0) {
          const Lb = bb,
            Qb = Lb._blockDirtyMechanism;
          Lb._blockDirtyMechanism = !0, bb.disableLighting = !0, Lb._blockDirtyMechanism = Qb;
          const Yb = (0, kb.cb)(bb);
          Yb && (Yb.disableLighting = !0, (0, kb.bb)(Yb))
        }(0, Cb.j)(bb)
      }
      dispose(bb) {
        (0, Cb.n)(this._material), super.dispose(bb)
      }
    }

    function ub(bb, Lb) {
      if (!(Lb instanceof Yb.StandardMaterial) || Lb.specularTexture) return;
      const {
        r: Qb,
        g: Vb,
        b: Hb
      } = Lb.specularColor;
      0 === Qb && 0 === Vb && 0 === Hb && (bb.SPECULARTERM = !1)
    }(0, Ab.f)({
      disableUnusedSpecularTerm: ub
    });
    var cb = Qb(40822),
      yb = Qb(41069);
    const Wb = new RegExp(`^#define ${mb.c}\\s*$`, "m");
    class Db extends(lb(mb.e)) {
      constructor(bb, Lb) {
        super(bb, Lb), this.lG = !1, Lb.ditherOnlyWhileFading && (yb.d.add(bb), this.prewarmDitherTwins(bb))
      }
      prewarmDitherTwins(bb) {
        const Lb = new WeakSet;
        bb.onEffectCreatedObservable.add((Qb => {
          let {
            effect: Yb,
            subMesh: Vb
          } = Qb;
          if (this.featureState.prewarmingDither || Lb.has(Yb)) return;
          Lb.add(Yb);
          const Hb = null === Vb || void 0 === Vb ? void 0 : Vb.getMesh();
          Hb && !Wb.test(Yb.defines) && bb.N_().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Hb) || Lb.delete(Yb)
          }))
        }))
      }
      prewarmDither(bb) {
        if (this.lG || bb.nC()) return !1;
        const Lb = new Ib.b(0, 0, 0, 0, 0, bb, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(bb, Lb)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Lb.effect
      }
      dispose(bb) {
        this.lG = !0, super.dispose(bb)
      }
    }
    class Ub extends(lb(Fb.c)) {}
    const Zb = new Map;

    function nb(bb, Lb) {
      Zb.set(bb, Lb)
    }
    nb(rb.b, Nb), nb(fb.f, eb), nb(mb.e, Db), nb(Ab.g, qb), nb(Fb.c, Ub), (0, wb.b)({
      create: (bb, Lb) => {
        const Qb = new Yb.StandardMaterial(bb.name, Lb);
        return (0, cb.n)(bb, Qb), Qb.detailMap._pluginDefineNames
      },
      write: (bb, Lb, Qb) => {
        (0, cb.P)(bb.mirror, Lb, Qb)
      },
      addFeature: (bb, Lb, Qb) => {
        const Yb = Zb.get(Lb.feature);
        if (!Yb) throw new Error(`${Lb.feature.name} has no plugin class (registerPluginClass)`);
        new Yb(bb.mirror, Lb.state, ...Qb)
      },
      texture: (bb, Lb, Qb) => {
        let {
          url: Yb,
          noMipmap: Vb,
          invertY: Hb,
          samplingMode: rb,
          data: fb,
          sets: mb
        } = Qb;
        if (!fb) {
          const Qb = new Sb.c(Yb, Lb, Vb, Hb, rb, null, ((bb, Lb) => {
            (0, Xb.ab)(Yb, (0, Xb.pb)(bb, Lb))
          }));
          return Object.assign(Qb, mb), void(0, Xb.R)(bb, Qb)
        }
        const Ab = {},
          Fb = new Promise(((bb, Lb) => {
            Ab.onLoad = bb, Ab.onError = (bb, Qb) => {
              Lb(new Error(`${fb.context}: ${(null===Qb||void 0===Qb?void 0:Qb.message)||bb||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: wb,
            bytes: Gb,
            label: Tb
          } = fb,
          kb = {
            noMipmap: Vb,
            invertY: !1,
            samplingMode: rb,
            ...Ab,
            mimeType: wb,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          ib = new Sb.c(null, Lb, kb);
        cb.q.set(ib, Fb), Object.assign(ib, mb), ib.updateURL(Yb, Gb);
        const ab = ib.getInternalTexture();
        ab && (ab.label = Tb), bb.uvSet = ib.coordinatesIndex, bb.matrix.set((0, cb.K)(ib)), (0, Xb.R)(bb, ib)
      },
      cube: (bb, Lb, Qb) => {
        let {
          rootUrl: Yb,
          files: Hb,
          noMipmap: rb,
          luminance: fb
        } = Qb;
        const {
          samplingMode: mb
        } = bb.sampler, Ab = mb === (0, Xb.I)(rb) ? null : () => {
          (0, cb.J)(Fb, mb)
        }, Fb = new Vb.c(Yb, Lb, null, rb, Hb, Ab, null, (0, Xb.E)(fb));
        Fb.coordinatesMode = Sb.c.SKYBOX_MODE, (0, Xb.R)(bb, Fb)
      },
      canvas: (bb, Lb, Qb) => {
        let {
          width: Yb,
          height: Vb,
          mipmaps: rb,
          samplingMode: fb,
          hasAlpha: mb = !1,
          wrap: Ab = Sb.c.CLAMP_ADDRESSMODE
        } = Qb;
        const Fb = new Hb.b(Lb, {
          width: Yb,
          height: Vb
        }, bb, rb, fb);
        Fb.hasAlpha = mb, Fb.wrapU = Ab, Fb.wrapV = Ab;
        const wb = (0, cb.y)(Fb);
        return (0, cb.z)(wb, Fb), wb
      }
    })
  },
  45280: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => Fb,
      d: () => wb
    });
    var Yb = Qb(45270),
      Vb = Qb(44258),
      Hb = Qb(44495),
      Sb = Qb(44617),
      rb = Qb(45277),
      fb = Qb(44613),
      mb = Qb(40919);
    class Ab extends Sb.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (bb, Lb) => {
          this.releaseUnlessInstanced(Lb)
        }, this.onLinked = null
      }
      link(bb) {
        var Lb;
        (0, mb.n)(bb), this.model = bb, null === (Lb = this.onLinked) || void 0 === Lb || Lb.call(this, bb)
      }
      relink() {
        this.release();
        const bb = [];
        for (const Vb of Object.values(this._vertexBuffers))
          if (!Vb.getIsInstanced()) {
            const {
              byteOffset: Lb,
              byteStride: Qb,
              type: Yb,
              normalized: Hb
            } = Vb;
            bb.push({
              kind: Vb.getKind(),
              data: Vb.getData(),
              offset: Lb,
              stride: Qb,
              components: Vb.getSize(),
              glType: Yb,
              isNormalized: Hb
            })
          } const Lb = this._indices.length ? this._indices : null,
          {
            minimum: Qb,
            maximum: Yb
          } = this.extend;
        this.link(new mb.e(bb, Lb, this.getTotalVertices(), new Float64Array(Qb.hrb()), new Float64Array(Yb.hrb())))
      }
      copy(bb) {
        if (!this.model) return super.copy(bb);
        const Lb = new Ab(bb, this.N_()),
          Qb = this.trb(void 0, !0);
        Qb && Lb.setIndices(Qb);
        let Sb = !1;
        for (const Hb in this._vertexBuffers) {
          const bb = this._vertexBuffers[Hb],
            Qb = bb.getData();
          if (!Qb) continue;
          const rb = bb.getSize(),
            {
              type: fb,
              byteOffset: mb,
              byteStride: Ab,
              normalized: Fb
            } = bb;
          Sb ||= bb.isUpdatable();
          const wb = bb.getIsInstanced() ? (Qb instanceof Array ? 4 * Qb.length : Qb.byteLength) / Ab : this.getTotalVertices(),
            Xb = (0, Vb.u)(Qb, rb, fb, mb, Ab, wb, !0),
            Gb = {
              updatable: bb.isUpdatable(),
              stride: rb,
              type: fb,
              normalized: Fb,
              takeBufferOwnership: !0,
              instanced: bb.getIsInstanced()
            };
          Lb.setVerticesBuffer(new Yb.h(this.MG(), Xb, Hb, Gb), wb)
        }
        return Lb._updatable = Sb, Lb._boundingInfo = new Hb.b(this.extend.minimum, this.extend.maximum), Lb.relink(), Lb
      }
      static mergeMeshes(bb, Lb, Qb, Yb, Vb, Hb) {
        const fb = bb[0].N_(),
          mb = new rb.d(bb[0].name + "_merged", fb),
          Fb = new Ab(Sb.b.RandomId(), fb, void 0, !1, mb);
        try {
          if (!rb.d.MergeMeshes(bb, Lb, Qb, mb, Vb, Hb)) return mb.dispose(), null
        } catch (wb) {
          throw mb.dispose(), wb
        }
        return Fb.relink(), mb
      }
      removeVerticesData(bb) {
        this.releaseUnlessInstanced(bb), super.removeVerticesData(bb)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(bb) {
        var Lb;
        bb && null !== (Lb = this.getVertexBuffer(bb)) && void 0 !== Lb && Lb.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, mb.u)(this.model), this.model = null)
      }
    }

    function Fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rb.d(bb, Qb);
      const Vb = (0, mb.j)(Lb),
        {
          positions: Hb,
          normals: Fb,
          uvs: wb,
          indices: Xb,
          named: Gb = {}
        } = Lb,
        Tb = new fb.c;
      Tb.positions = Hb, Tb.normals = null !== Fb && void 0 !== Fb ? Fb : null, Tb.uvs = null !== wb && void 0 !== wb ? wb : null, Tb.indices = Xb;
      const kb = new Ab(Sb.b.RandomId(), Qb, Tb, !1, Yb);
      for (const {
          kind: Sb,
          components: rb
        }
        of Vb.vertexAttributes) Sb in Gb && Yb.setVerticesData(Sb, Gb[Sb], !1, rb);
      return kb.link(Vb), Yb
    }

    function wb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Vb = new rb.d(bb, Qb),
        {
          positions: Hb,
          normals: Sb,
          uvs: mb,
          indices: Ab
        } = Lb;
      return Object.assign(new fb.c, {
        positions: Hb,
        normals: Sb,
        uvs: mb,
        indices: Ab
      }).applyToMesh(Vb, Yb), Vb
    }
  },
  45262: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      const Yb = Lb * Lb * 4,
        Vb = bb[0].layers,
        Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
        Sb = new Uint8Array(Hb * Yb);
      bb.forEach(((Lb, Qb) => {
        const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
        Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
      }));
      const rb = Math.max(1, Math.min(Hb, Qb || Hb));
      if (rb === Hb) return [{
        pixels: Sb,
        layers: Hb
      }];
      const fb = [];
      for (let mb = 0; mb < Hb; mb += rb) {
        const bb = Math.min(Hb, mb + rb);
        fb.push({
          pixels: Sb.slice(mb * Yb, bb * Yb),
          layers: bb - mb
        })
      }
      return fb
    }
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Hb
    });
    const Vb = new WeakMap;

    function Hb(bb, Lb, Qb) {
      var Yb, Hb;
      const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
      Vb.set(bb, Sb);
      const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
      Sb.set(Lb[0], rb);
      const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
      if (fb) return fb.built;
      const mb = {
        urls: [...Lb],
        built: Qb()
      };
      return rb.push(mb), mb.built.catch((() => {
        rb.splice(rb.indexOf(mb), 1)
      })), mb.built
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);