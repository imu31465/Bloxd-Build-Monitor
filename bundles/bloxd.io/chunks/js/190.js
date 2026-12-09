export const id = 190;
export const ids = [190];
export const modules = {
  11457: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => et,
      g: () => mt,
      h: () => kt,
      i: () => Gt,
      l: () => Ot
    });
    var Lt = ht(26),
      Rt = ht(2385),
      At = ht(1716),
      bt = ht(1702);
    const Ut = tt => {
        var pt, ht;
        return (0, bt.j)() && null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getGlyphForNoaAction(tt)) && void 0 !== pt ? pt : null
      },
      Gt = "controllerGlyph:",
      et = tt => {
        var pt, ht;
        return null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getPadGlyphIconName(tt)) && void 0 !== pt ? pt : `${Gt}xbox/${tt}`
      },
      kt = tt => tt.startsWith(Gt),
      mt = tt => {
        var pt, ht;
        return kt(tt) && null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getPadGlyphIconUrl(tt)) && void 0 !== pt ? pt : null
      },
      Tt = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bt.b, Rt.g, Rt.d],
      Ot = tt => {
        const pt = Tt.map((pt => Lt.m.subscribe(pt, tt)));
        return () => {
          for (const tt of pt) Lt.m.unsubscribe(tt)
        }
      }
  },
  11446: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(pt * tt.length))]
    }

    function Rt(tt) {
      return tt.toFixed(1)
    }
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    })
  },
  45909: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt,
      c: () => Tt,
      g: () => rt,
      k: () => Ot,
      o: () => ft
    });
    var Lt = ht(417),
      Rt = ht(2945),
      At = ht(131),
      bt = ht(41223),
      Ut = ht(41448),
      Gt = ht(41301),
      et = ht(41707);
    class kt {
      constructor(tt, pt) {
        this.pose = tt, this.nodes = void 0, this.nodes = tt.boneNames.map((tt => pt.get(tt)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(tt, pt), (0, et.s)(this.pose, this.nodes)
      }
    }

    function mt(tt) {
      tt.unfreezeWorldMatrix();
      for (const pt of tt.getChildren()) mt(pt)
    }
    async function Tt(tt, pt, ht, Lt) {
      let {
        keepTransforms: Rt,
        backFaceCulling: At
      } = Lt;
      const bt = await (0, Gt.i)(pt, tt),
        Ut = (0, Gt.f)(null !== ht && void 0 !== ht ? ht : pt, tt, void 0, At);
      (0, Gt.k)(bt, Ut, {
        keepTransforms: Rt,
        backFaceCulling: At,
        onProcessedMesh: pt => {
          tt.LUt(pt, !1), pt.isVisible = !1
        }
      });
      for (const Gt of bt.rootNodes) mt(Gt);
      return bt
    }

    function Ot(tt, pt) {
      for (const ht of [tt, ...tt.getChildMeshes()]) "isVisible" in ht && (ht.isVisible = pt)
    }

    function rt(tt) {
      const pt = new Map;
      for (const ht of tt.getNodes()) pt.set(ht.name, ht);
      return pt
    }

    function ft(tt, pt, ht, Lt) {
      Ot(tt, !0), (0, Gt.s)(tt, pt.overlayColour), ht.attachTransformNode(tt, Lt, ht.getNamedNode(Lt, pt.destNode))
    }
    class Kt {
      constructor(tt, pt, ht) {
        this.bK = tt, this.thinInstMgr = pt, this.dJ = ht, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(tt) {
        const {
          modelGlb: pt,
          texture: ht,
          animation: Lt
        } = tt, Rt = (0, Gt.h)(pt, ht);
        return Rt in this.modelCache || (this.modelCache[Rt] = (async () => {
          try {
            const Rt = rt(await Tt(this.bK, pt, ht, (0, Ut.g)(tt))),
              At = void 0 === Lt ? null : (0, et.n)(Lt, (tt => {
                const pt = Rt.get(tt);
                return pt ? (0, et.k)(pt) : null
              }));
            return {
              nodesByName: Rt,
              bones: null === At ? null : new kt(At, Rt)
            }
          } catch (At) {
            throw delete this.modelCache[Rt], console.error(`Failed to load preview attachment ${Rt}:`, At), At
          }
        })()), this.modelCache[Rt]
      }
      async update(tt, pt) {
        var ht;
        const {
          thinInstMgr: At,
          dJ: bt
        } = this;
        this.cosmeticNames[tt] = pt;
        const Ut = this.attachmentsByType[tt];
        if (Ut)
          for (const {
              mesh: Rt,
              destNode: et,
              bones: kt,
              walkPosed: mt
            }
            of Ut) {
            null !== kt && (0, Lt.eb)(this.shownBones, kt), null === mt || void 0 === mt || mt.write(0, 0), Ot(Rt, !1);
            const tt = At.getNamedNode(bt, et);
            At.detachTransformNodeIfFound(Rt, bt, tt)
          }
        this.attachmentsByType[tt] = [];
        const Gt = (0, Rt.j)(tt, pt);
        if (null !== Gt && void 0 !== Gt && null !== (ht = Gt.attachments) && void 0 !== ht && ht.length)
          for (const Lt of Gt.attachments) {
            let ht;
            try {
              ht = await this.loadModel(Lt)
            } catch {
              continue
            }
            if (this.cosmeticNames[tt] !== pt) return;
            const Rt = ht.nodesByName.get(Lt.modelNode);
            Rt ? (ft(Rt, Lt, At, bt), this.attachmentsByType[tt].push({
              mesh: Rt,
              modelGlb: Lt.modelGlb,
              destNode: Lt.destNode,
              nodesByName: ht.nodesByName,
              bones: ht.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== ht.bones && this.shownBones.push(ht.bones)) : console.error(`Preview attachment node ${Lt.modelNode} not found in ${Lt.modelGlb}`)
          }
      }
      writeWalk(tt, pt, ht) {
        for (const Lt in this.attachmentsByType)
          for (const Rt of this.attachmentsByType[Lt]) {
            const Lt = null === Rt.bones ? (0, At.b)(tt.attachmentClips, Rt.modelGlb) : void 0,
              bt = void 0 === Lt ? null : it(Rt, Lt);
            null !== bt && (bt.write(pt * bt.lengthSeconds, ht), Rt.walkPosed = 0 === ht ? null : bt)
          }
      }
      writePoses(tt) {
        for (const pt of this.shownBones) pt.write(tt)
      }
    }

    function it(tt, pt) {
      let ht = tt.walkBones.get(pt);
      if (void 0 === ht) {
        const {
          nodesByName: Lt
        } = tt, Rt = (0, et.n)(pt, (tt => {
          const pt = Lt.get(tt);
          return pt ? (pt.rotationQuaternion ??= bt.Quaternion.FromEulerVector(pt.rotation), (0, et.k)(pt)) : null
        }));
        ht = null === Rt ? null : new kt(Rt, Lt), tt.walkBones.set(pt, ht)
      }
      return ht
    }
  },
  45990: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      openCharacterPreview: () => Wp
    });
    var Lt = ht(42302),
      Rt = ht(3028),
      At = ht(702),
      bt = ht(40442),
      Ut = ht(2951),
      Gt = ht(40455),
      et = ht(44670),
      kt = ht(44918),
      mt = ht(45880),
      Tt = ht(41223),
      Ot = ht(45076),
      rt = ht(41327),
      ft = ht(45088),
      Kt = ht(45939),
      it = ht(41214),
      qt = ht(45909),
      ot = ht(45901),
      It = ht(41388),
      Qt = ht(43030),
      Yt = ht(41419),
      Bt = ht(43507),
      Dt = ht(43523),
      Mt = ht(43490),
      Ct = ht(5543),
      jt = ht(41707);
    const lt = [0, 1, 0];
    class Xt {
      constructor(tt) {
        this.node = tt, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const pt of tt.getChildTransformNodes()) this.nodesByName.set(pt.name, pt), this.rests.set(pt.name, (0, jt.k)(pt))
      }
      play(tt, pt) {
        const ht = this.clip(tt);
        ht && (ht.pose.pose(pt), (0, jt.s)(ht.pose, ht.nodes))
      }
      clip(tt) {
        let pt = this.clips.get(tt);
        if (void 0 === pt) {
          const ht = (0, jt.n)(tt, (tt => {
            var pt;
            return null !== (pt = this.rests.get(tt)) && void 0 !== pt ? pt : null
          }));
          pt = ht && {
            pose: ht,
            nodes: ht.boneNames.map((tt => this.nodesByName.get(tt)))
          }, this.clips.set(tt, pt)
        }
        return pt
      }
    }

    function st(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Tt.ar(tt[0] * pt, tt[1] * pt, tt[2] * pt)
    }
    class dt {
      constructor(tt, pt) {
        this.bK = tt, this.scale = pt, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(tt) {
        var pt;
        this.petName = tt, null === (pt = this.shownPet) || void 0 === pt || pt.node.RD(!1), this.shownPet = null;
        const ht = (0, Yt.h)(tt);
        if (!ht) return;
        let Lt;
        try {
          Lt = await this.petNode(ht.model)
        } catch {
          return
        }
        this.petName === tt && (Lt.node.RD(!0), this.shownPet = Lt)
      }
      setAura(tt) {
        const pt = (0, Yt.d)(tt);
        return tt === this.auraName && pt === this.auraTuning || (this.auraName = tt, this.auraTuning = pt, this.auraDrawn = this.showAura(tt, pt)), this.auraDrawn
      }
      async showAura(tt, pt) {
        var ht, Lt, Rt;
        const At = ++this.auraSeq;
        if (null === (ht = this.aura) || void 0 === ht || ht.dispose(!1), this.aura = null, !pt) return;
        const bt = await (0, Qt.e)().catch((pt => (console.error(`Couldn't load the preview's particles for ${tt}:`, pt), null)));
        if (!bt || At !== this.auraSeq) return;
        const {
          scale: Ut
        } = this, {
          opts: Gt,
          half: et
        } = (0, Dt.c)(pt), kt = bt(this.bK, `aura|${tt}`, Gt.capacity), mt = this.particleTexture(pt.particles.texture);
        kt.texture = mt, (0, Mt.e)(kt, {
          ...Gt,
          minSize: Gt.minSize * Ut,
          maxSize: Gt.maxSize * Ut,
          minEmitPower: Gt.minEmitPower * Ut,
          maxEmitPower: Gt.maxEmitPower * Ut,
          gravity: Gt.gravity && [Gt.gravity[0] * Ut, Gt.gravity[1] * Ut, Gt.gravity[2] * Ut]
        }), kt.emitRate = Gt.emitRate, kt.createBoxEmitter(st(null !== (Lt = Gt.dir1) && void 0 !== Lt ? Lt : lt), st(null !== (Rt = Gt.dir2) && void 0 !== Rt ? Rt : lt), st(et, -Ut), st(et, Ut));
        const [Ot, rt, ft] = pt.offset;
        kt.emitter = new Tt.ar(Ot * Ut, (rt - 1) * Ut, ft * Ut), kt.start(), this.aura = kt;
        const Kt = mt.mirror;
        Kt.isReady() || Kt.loadingError || await new Promise((pt => {
          Kt.onLoadObservable.addOnce((() => {
            pt()
          })), Kt.getInternalTexture().onErrorObservable.addOnce((ht => {
            let {
              message: Lt
            } = ht;
            console.error(`Preview aura ${tt}'s texture failed to load: ${Lt}`), pt()
          }))
        }))
      }
      writePose(tt) {
        var pt;
        if (!this.shownPet) return;
        const ht = (0, Yt.h)(this.petName),
          {
            scale: Lt
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, ht);
        const [Rt, At, bt] = ht.followOffset, {
          node: Ut
        } = this.shownPet;
        Ut.position.set(Rt * Lt, (At + (0, Bt.i)(ht, tt) - 1) * Lt, bt * Lt), Ut.rotation.y = ht.yawOffset, Ut.sm.Eht(ht.scale * Lt), null !== (pt = ht.clips) && void 0 !== pt && pt.fly && this.shownPet.play(ht.clips.fly, tt)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(tt, pt) {
        var ht, Lt, Rt;
        const {
          node: At
        } = tt;
        At.position.Eht(0), At.rotation.y = pt.yawOffset, At.sm.Eht(1);
        const bt = null !== (ht = null === (Lt = pt.clips) || void 0 === Lt ? void 0 : Lt.perch) && void 0 !== ht ? ht : null === (Rt = pt.clips) || void 0 === Rt ? void 0 : Rt.fly;
        bt && tt.play(bt, 0);
        const {
          min: Ut,
          max: Gt
        } = At.getHierarchyBoundingVectors(!0), et = 2 * this.scale / (Gt.y - Ut.y);
        At.sm.Eht(et), At.position.set(-(Ut.x + Gt.x) / 2 * et, -(Ut.y + Gt.y) / 2 * et, -(Ut.z + Gt.z) / 2 * et)
      }
      petNode(tt) {
        let pt = this.petNodes.get(tt);
        return pt || (pt = (0, qt.c)(this.bK, tt, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((pt => {
          const ht = new ot.e(`pet|${tt}`, this.bK);
          ht.RD(!1);
          for (const tt of pt.rootNodes) tt.parent = ht, (0, qt.k)(tt, !0);
          return new Xt(ht)
        }), (pt => {
          throw this.petNodes.delete(tt), console.error(`Failed to load preview pet ${tt}:`, pt), pt
        })), this.petNodes.set(tt, pt)), pt
      }
      particleTexture(tt) {
        let pt = this.particleTextures.get(tt);
        return pt || (pt = (0, It.n)(this.bK, (0, Ct.f)(tt)), this.particleTextures.set(tt, pt)), pt
      }
    }
    var Wt = ht(45242),
      ut = ht(45254),
      Pt = ht(45274);

    function gt(tt) {
      const pt = [],
        ht = [],
        Lt = [],
        Rt = [],
        At = void 0 !== tt.width ? tt.width : void 0 !== tt.size ? tt.size : 1,
        bt = void 0 !== tt.height ? tt.height : void 0 !== tt.size ? tt.size : 1,
        Ut = 0 === tt.sideOrientation ? 0 : tt.sideOrientation || ut.b.DEFAULTSIDE,
        Gt = At / 2,
        et = bt / 2;
      ht.push(-Gt, -et, 0), Lt.push(0, 0, -1), Rt.push(0, Pt.d ? 1 : 0), ht.push(Gt, -et, 0), Lt.push(0, 0, -1), Rt.push(1, Pt.d ? 1 : 0), ht.push(Gt, et, 0), Lt.push(0, 0, -1), Rt.push(1, Pt.d ? 0 : 1), ht.push(-Gt, et, 0), Lt.push(0, 0, -1), Rt.push(0, Pt.d ? 0 : 1), pt.push(0), pt.push(1), pt.push(2), pt.push(0), pt.push(2), pt.push(3), ut.b._ComputeSides(Ut, ht, pt, Lt, Rt, tt.frontUVs, tt.backUVs);
      const kt = new ut.b;
      return kt.indices = pt, kt.positions = ht, kt.normals = Lt, kt.uvs = Rt, kt
    }

    function Ft(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Lt = new Wt.b(tt, ht);
      pt.sideOrientation = Wt.b._GetDefaultSideOrientation(pt.sideOrientation), Lt._originalBuilderSideOrientation = pt.sideOrientation;
      return gt(pt).applyToMesh(Lt, pt.updatable), pt.sourcePlane && (Lt.translate(pt.sourcePlane.normal, -pt.sourcePlane.d), Lt.setDirection(pt.sourcePlane.normal.scale(-1))), Lt
    }
    let nt = !1;
    nt || (nt = !0, ut.b.CreatePlane = gt, Wt.b.CreatePlane = (tt, pt, ht, Lt, Rt) => Ft(tt, {
      size: pt,
      width: pt,
      height: pt,
      sideOrientation: Rt,
      updatable: Lt
    }, ht));
    var vt = ht(45983),
      Zt = ht(45972),
      yt = ht(39804),
      Nt = ht(39824),
      wt = ht(39902),
      xt = ht(43160),
      Ht = ht(43183),
      Vt = ht(43166);
    class ct {
      constructor(tt, pt) {
        this.scale = pt, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new vt.d("previewNametag", this.canvas, tt, !1, Kt.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const ht = new ft.StandardMaterial("previewNametag", tt);
        ht.diffuseTexture = this.texture, ht.useAlphaFromDiffuseTexture = !0, ht.emissiveColor = rt.Color3.White(), ht.disableLighting = !0, this.plane = Ft("previewNametag", {
          size: 1
        }, tt), this.plane.material = ht, this.plane.billboardMode = Zt.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Vt.b, this.plane.GK = !1, this.plane.RD(!1)
      }
      set(tt) {
        var pt;
        if (tt !== this.shown) {
          if (this.shown = tt, null === (pt = this.stopRedrawing) || void 0 === pt || pt.call(this), this.stopRedrawing = null, null === tt || void 0 === tt || !tt.name) return this.heightPx = 0, void this.plane.RD(!1);
          wt.i.untilLoadedFor(tt.name).then((() => {
            this.shown === tt && (this.draw(tt), this.stopRedrawing = (0, wt.h)((() => {
              this.draw(tt)
            })))
          }))
        }
      }
      update(tt, pt) {
        if (0 === this.heightPx) return;
        const ht = -this.scale,
          Lt = Ht.b + pt,
          Rt = Lt * this.scale + ht,
          At = tt.position,
          bt = Math.hypot(At.x, At.y - Rt, At.z) / this.scale,
          Ut = 2 * bt * Math.tan(tt.fov / 2) * tt.Vr().getAspectRatio(tt),
          Gt = Math.min((0, Ht.e)(bt), .9 * Ut / (xt.e.TEXT_PLANE_RATIO * this.widthPx)),
          et = Gt * xt.e.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, ht + (Lt + .5 * et - .05) * this.scale, 0);
        const kt = Gt * xt.e.TEXT_PLANE_RATIO * this.scale;
        this.plane.sm.set(kt * this.widthPx, kt * this.heightPx, 1)
      }
      draw(tt) {
        const pt = (0, yt.b)(this.canvas),
          ht = (0, Nt.d)({
            name: tt.name,
            ranks: tt.ranks,
            colour: tt.nameColour,
            mesh: !0
          }, pt, wt.o);
        if (null === ht) return this.heightPx = 0, void this.plane.RD(!1);
        this.texture.scaleTo(Math.ceil(2 * ht.width), Math.ceil(2 * ht.height)), pt.scale(2, 2), ht.draw(pt), this.texture.update(), this.widthPx = ht.width, this.heightPx = ht.height, this.plane.RD(!0)
      }
    }
    var zt = ht(131),
      Et = ht(43514);
    const St = Ht.b - .05;
    class Jt {
      constructor(tt, pt, ht) {
        this.camera = tt, this.scale = pt, this.pitch = ht, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(tt, pt) {
        this.worn.set(tt, pt), this.raise()
      }
      setFits(tt) {
        this.fits = tt, this.raise()
      }
      orbit(tt) {
        this.raiseTo(0), tt(), this.raise()
      }
      raise() {
        let tt = 0;
        for (const [ht, Lt] of this.worn) {
          var pt;
          tt = Math.max(tt, null !== (pt = (0, zt.b)(Et.c[ht], Lt)) && void 0 !== pt ? pt : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, tt / 64 + .1 - St) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(tt) {
        const {
          fov: pt
        } = this.camera, ht = this.pitch, Lt = tt => Math.cos(ht) + Math.sin(ht) * Math.tan(ht - Math.PI / 2 + tt), Rt = (tt - this.applied) / (Lt(pt / 2) - Lt(-pt / 2));
        this.camera.radius += Rt, this.camera.target.y -= Rt * Lt(-pt / 2), this.applied = tt
      }
    }
    var tp = ht(42672),
      pp = ht(41971);
    const hp = (0, pp.m)(pp.d, tp.w);
    class Lp {
      constructor(tt, pt) {
        this.animator = tt, this.attachments = pt, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(tt) {
        tt !== this.walk && (this.release(), this.walk = tt, this.cycle = 0)
      }
      write(tt) {
        const {
          walk: pt,
          animator: ht
        } = this;
        null !== pt && (ht.isAnimationPlaying(Gt.c.Emote) ? this.release() : (this.cycle = (this.cycle + tt * hp) % 1, pt.bodyPose(ht).apply(ht, pt.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(pt, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Rp = ht(42335),
      Ap = ht(41299),
      bp = (ht(45915), ht(45324), ht(45922), ht(37510)),
      Up = ht(39756),
      Gp = ht(45993);
    let ep, kp, mp, Tp, Op, rp, fp, Kp, ip, qp, op, Ip, Qp, Yp;
    const Bp = 8.33,
      Dp = document.createElement("canvas");
    async function Mp() {
      await new Promise((tt => {
        setTimeout((() => {
          tt()
        }), 100)
      }))
    }
    Dp.classList.add("CharCustomisationPreviewCanvas");
    const Cp = {};

    function jp(tt, pt) {
      if (!Tp) return;
      const bt = (0, Rt.d)();
      if (bt.iH(!1), Lt.e.Player.meshApi.updatePlayerCosmetic(bt.LJ, fp, tt, pt, !0), Ip.wear(tt, pt), "cape" === tt)
        if (pt === At.f) Op.RD(!1);
        else {
          Op.RD(!0);
          Op.material.diffuseTexture = new Kt.b(ht(43107)(`./cape_${pt}.png`), Op.bJ(), {
            invertY: !1,
            samplingMode: Kt.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== tt ? "pet" === tt ? Cp.pet = qp.setPet(pt) : "aura" === tt ? Cp.aura = qp.setAura(pt) : Cp[tt] = ip.update(tt, pt) : Yp.set((0, Rp.d)(pt))
    }

    function lp(tt, pt) {
      const [ht, Lt] = (0, Up.i)(tt, pt, window.devicePixelRatio);
      ep.setSize(Math.max(ht, Math.floor(tt)), Math.max(Lt, Math.floor(pt)))
    }
    let Xp = 0;
    class sp {
      constructor(tt, pt) {
        var ht;
        this.framing = pt, this.ready = Qp, this.dev = {
          canvas: () => Dp,
          captureFrame: tt => (0, Gp.d)((() => this.closed ? null : Dp), (tt => {
            const pt = mp.onAfterRenderObservable.addOnce(tt);
            return () => {
              mp.onAfterRenderObservable.remove(pt)
            }
          }), tt),
          isolateHead(tt) {
            const pt = rp.getNodeNames(fp);
            for (let ht = 0; ht < pt.length; ht++) "HeadMesh" !== pt[ht] && "__root__" !== pt[ht] && "TorsoNode" !== pt[ht] && rp.setNodeEnabled(fp, ht, !1);
            if (tt) {
              const tt = rp.getNamedNode(fp, "HeadMesh");
              rp.setNodeDisableColorWrite(fp, tt, !0, (tt => {
                const pt = new ft.StandardMaterial(`${tt.name}_depthOnly`, tt.bJ());
                return pt.disableColorWrite = !0, pt
              }))
            }
            rp.setPosition(fp, 0, -12, 0), op.set(null), jp("pet", "pet_none"), jp("aura", "aura_none"), jp("walk", "walk_none")
          },
          fitOutfit: tt => {
            Ip.setFits(tt && "player" === this.framing)
          },
          isolatePet() {
            const tt = rp.getNodeNames(fp).length;
            for (let pt = 0; pt < tt; pt++) rp.setNodeEnabled(fp, pt, !1);
            Op.RD(!1), jp("aura", "aura_none"), op.set(null), qp.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (ht = op) || void 0 === ht || ht.set(null);
        const Lt = tt.getBoundingClientRect();
        lp(Lt.width, Lt.height), Xp++, ep.stopRenderLoop(), ep.runRenderLoop((() => {
          var tt, pt, ht, Lt, Rt;
          const At = ep.getDeltaTime();
          null === (tt = Yp) || void 0 === tt || tt.write(At), null === (pt = Kp) || void 0 === pt || pt.render(At);
          const bt = performance.now() / 1e3;
          null === (ht = ip) || void 0 === ht || ht.writePoses(bt), null === (Lt = qp) || void 0 === Lt || Lt.writePose(bt), null === (Rt = op) || void 0 === Rt || Rt.update(kp, Ip.rise), mp.render()
        }))
      }
      isReady() {
        return !!Tp
      }
      setCosmetic(tt, pt) {
        jp(tt, pt)
      }
      setArmour(tt) {}
      setParked(tt) {}
      setStill(tt) {}
      setNametag(tt) {
        var pt;
        null === (pt = op) || void 0 === pt || pt.set(tt)
      }
      playEmote(tt) {
        if (!Kp) return;
        if (!tt) return void Kp.stopAnimation(Gt.c.Emote);
        const pt = (0, bt.e)((0, Ut.f)(tt).animation);
        Kp.startAnimation(pt, Gt.c.Emote, 0, Ut.c)
      }
      async untilDrawn(tt) {
        if (await Mp(), "cape" === tt && Op) {
          const tt = Op.material,
            pt = null === tt || void 0 === tt ? void 0 : tt.diffuseTexture;
          pt && !pt.isReady() && (await new Promise((tt => {
            pt.onLoadObservable.addOnce((() => {
              tt()
            }))
          })), await Mp())
        }
        Cp[tt] && (await Cp[tt], await Mp()), await mp.whenReadyAsync(), await new Promise((tt => {
          mp.onAfterRenderObservable.addOnce((() => {
            tt()
          }))
        }))
      }
      setOrbit(tt) {
        dp(tt)
      }
      resetCamera() {
        kp.inertialAlphaOffset = 0, kp.inertialBetaOffset = 0, kp.inertialRadiusOffset = 0, Ip.setFits("player" === this.framing), dp(bp.e[this.framing])
      }
      resize(tt, pt) {
        lp(tt, pt)
      }
      close() {
        var tt;
        this.closed || (this.closed = !0, Xp--, 0 === Xp && (ep.stopRenderLoop(), null === (tt = op) || void 0 === tt || tt.set(null)))
      }
    }

    function dp(tt) {
      let {
        yaw: pt,
        pitch: ht,
        radius: Lt,
        target: Rt
      } = tt;
      Ip.orbit((() => {
        kp.alpha = pt, kp.beta = ht, Lt && (kp.radius = Lt), Rt && kp.target.set(Rt[0], Rt[1], Rt[2])
      }))
    }

    function Wp(tt, pt) {
      return tt.appendChild(Dp), ep || function() {
        ep = new et.c(Dp, !0, {
          preserveDrawingBuffer: !0
        });
        const tt = (0, Rt.d)();
        ep.RUt = tt.Wm.engine.RUt, mp = new kt.c(ep), mp.clearColor = new rt.d(0, 0, 0, 0), mp.ambientColor = new rt.Color3(1, 1, 1), kp = new mt.e("qi", 0, 0, 1, Tt.ar.Zero(), mp), kp.attachControl(Dp, !0), kp.panningSensibility = 0, Ip = new Jt(kp, Bp, bp.e.player.pitch), Qp = (0, Lt.w)("Player", mp, !0).then((pt => {
          Tp = pt.meshApi, Op = pt.capeMesh, rp = tt.Wm.QJ, fp = (0, Lt.l)("Player", Bp, !0, !0), rp.setPosition(fp, 0, -Bp, 0);
          const ht = rp.getNamedNode(fp, "BodyMesh");
          rp.attachTransformNode(Op, fp, ht), rp.set(fp, "aOpacity", 1), rp.w6(fp, "aOpacity", 1), ip = new qt.b(mp, rp, fp), qp = new dt(mp, Bp), op = new ct(mp, Bp), Kp = new it.AnimatorState, Kp.FT = tt, Kp.thinInstMgr = rp, Kp.dJ = fp, Kp.Ubt = rp.Bbt(fp, 0), Kp.modelLifeformType = "Player", Kp.nodeNameAliases = (0, Ap.b)("Player").nodeNameAliases, Yp = new Lp(Kp, ip);
          const Rt = Op.I6().boundingBox;
          Op.position.y = ((24 - Rt.maximum.y + Rt.minimum.y) / 2 - 1 / 32) / Bp, Op.position.z = -1 / Bp, Op.rotationQuaternion = null;
          const At = Math.PI / 18,
            bt = Rt.maximum.y / Bp;
          Op.rotation.x = At;
          const Ut = Math.cos(At),
            Gt = Math.sin(At);
          Op.position.y += bt * (1 - Ut) + 0 * Gt, Op.position.z -= bt * Gt + 0 * (1 - Ut);
          const et = new ft.StandardMaterial("capeMaterial", Op.bJ());
          Op.material = et;
          const kt = new rt.Color3(1, 1, 1);
          et.diffuseColor = new rt.Color3, et.specularColor = new rt.Color3, et.emissiveColor = new rt.Color3, et.ambientColor = new rt.Color3, kt.scaleToRef(.43, et.diffuseColor), kt.scaleToRef(1.75, et.ambientColor), et.freeze();
          const mt = new Ot.c("light", new Tt.ar(-.1, 1, -.3), mp);
          mt.diffuse = new rt.Color3(1, 1, 1), mt.specular = new rt.Color3(1, 1, 1), mt.groundColor = new rt.Color3(.5, .5, .5)
        }))
      }(), new sp(tt, pt)
    }
  },
  45922: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CapeMaterialPlugin: () => It,
      HueTintMaterialPlugin: () => Qt,
      LifeformMaterialPlugin: () => Yt,
      OverlayMaterialPlugin: () => Bt
    });
    var Lt = ht(45927),
      Rt = ht(42218);
    class At extends((0, Lt.d)(Rt.e)) {}(0, Lt.f)(Rt.e, At);
    var bt = ht(41455);
    class Ut extends((0, Lt.d)(bt.h)) {}(0, Lt.f)(bt.h, Ut);
    var Gt = ht(42044);
    class et extends((0, Lt.d)(Gt.h)) {}(0, Lt.f)(Gt.h, et);
    var kt = ht(41478),
      mt = ht(45088),
      Tt = ht(41470);
    class Ot extends((0, Lt.d)(Tt.g)) {
      constructor(tt, pt, ht) {
        super(tt, pt, ht), (0, kt.j)(tt)
      }
      dispose(tt) {
        (0, kt.m)(this._material), super.dispose(tt)
      }
    }(0, Lt.f)(Tt.g, Ot), (0, Tt.j)({
      disableUnusedSpecularTerm: Lt.c,
      isLightingDisabled: tt => tt instanceof mt.StandardMaterial && tt.disableLighting
    });
    var rt = ht(42979);
    class ft extends((0, Lt.d)(rt.f)) {}(0, Lt.f)(rt.f, ft);
    var Kt = ht(43098),
      it = ht(41332),
      qt = ht(42326),
      ot = ht(41465);
    class It extends((0, Lt.d)(Kt.e)) {}(0, Lt.f)(Kt.e, It);
    class Qt extends((0, Lt.d)(it.b)) {}(0, Lt.f)(it.b, Qt);
    class Yt extends((0, Lt.d)(qt.k)) {}(0, Lt.f)(qt.k, Yt);
    class Bt extends((0, Lt.d)(ot.b)) {}(0, Lt.f)(ot.b, Bt)
  },
  37357: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(1532);

    function Rt() {
      var tt, pt;
      return null !== (tt = null === (pt = screen.orientation) || void 0 === pt ? void 0 : pt.type) && void 0 !== tt ? tt : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const At = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Rt() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Rt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Lt.Nf)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const tt of this.resizers) tt()
          }
        }), 1e3)
      }
      heldSizer(tt) {
        let pt = !1;
        return () => {
          if (pt && this.isHeld()) return null;
          const ht = tt();
          return pt ||= null !== ht, ht
        }
      }
      onRelease(tt) {
        return this.resizers.add(tt), () => {
          this.resizers.delete(tt)
        }
      }
    }
  },
  45993: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      return new Promise((Lt => {
        const Rt = setTimeout((() => {
            At(), Lt(null)
          }), ht),
          At = pt((() => {
            clearTimeout(Rt);
            const pt = tt();
            Lt(null === pt ? null : function(tt) {
              if (0 === tt.width || 0 === tt.height) return null;
              const pt = document.createElement("canvas");
              pt.width = tt.width, pt.height = tt.height;
              const ht = pt.getContext("2d");
              return ht ? (ht.drawImage(tt, 0, 0), pt) : null
            }(pt))
          }))
      }))
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  39756: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      i: () => At
    });
    const Lt = 4e5,
      Rt = 2;

    function At(tt, pt, ht) {
      let [At, bt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, pt], Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lt, Gt = Math.min(Number.isFinite(ht) && ht > 0 ? ht : 1, Rt);
      const et = Math.max(0, At, tt) * Math.max(0, bt, pt) * Gt * Gt;
      return et > Ut && (Gt *= Math.sqrt(Ut / et)), [Math.max(1, Math.floor(Math.max(0, tt) * Gt)), Math.max(1, Math.floor(Math.max(0, pt) * Gt))]
    }
  },
  11523: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      f: () => bt,
      g: () => Ut,
      i: () => Gt
    });
    var Lt = ht(26);
    const Rt = "touchSprintChanged";
    let At = !0;

    function bt() {
      return At
    }

    function Ut(tt) {
      tt !== At && (At = tt, Lt.m.bm(Rt, tt))
    }

    function Gt(tt, pt) {
      return null !== tt && null !== pt && tt > pt
    }
  },
  45927: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Nt,
      d: () => ot,
      f: () => Et
    });
    var Lt = ht(45088),
      Rt = ht(45931),
      At = ht(45983),
      bt = ht(45939),
      Ut = ht(42021),
      Gt = ht(42024),
      et = ht(42029),
      kt = ht(42033),
      mt = ht(41430),
      Tt = ht(41384),
      Ot = ht(41388),
      rt = ht(45947),
      ft = ht(41356),
      Kt = ht(41376),
      it = ht(41342);

    function qt(tt, pt) {
      return Object.assign((function(tt, ht, Lt, Rt) {
        return pt(this.featureState, tt, ht, Lt, Rt)
      }), {
        fm: tt
      })
    }

    function ot(tt) {
      const pt = class extends rt.e {
          constructor(pt, ht) {
            const Lt = (0, Kt.$)(pt),
              Rt = Lt && (0, Kt.r)(Lt, tt.name);
            for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
            super(pt, tt.name, tt.priority, Rt ? Rt.defines : tt.defines(...bt), !1), this.featureState = void 0, this.featureState = ht, this._pluginManager._addPlugin(this), this._enable(!0), (0, Kt.v)(this._material, tt, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return tt.className
          }
          isCompatible(tt) {
            return tt === it.c.GLSL || tt === it.c.WGSL
          }
        },
        ht = (0, ft.f)(tt);
      for (const [Lt, Rt] of Object.entries(ft.c)) {
        const At = tt[Lt];
        if (At) {
          const tt = ht[Lt];
          Object.defineProperty(pt.prototype, Rt, {
            value: qt(At, tt),
            writable: !0,
            configurable: !0
          })
        }
      }
      return pt
    }
    class It extends(ot(Ut.b)) {}
    var Qt = ht(44670),
      Yt = ht(45954),
      Bt = ht(45962);

    function Dt(tt, pt, ht) {
      return (0, Bt.f)(ht, pt.urls, (() => async function(tt, pt, ht) {
        const {
          width: Lt
        } = tt[0].getSize(), Rt = tt.map(((tt, ht) => {
          var Rt;
          const At = Math.round(tt.getSize().height / Lt),
            bt = null === pt || void 0 === pt ? void 0 : pt[ht];
          return {
            pixels: bt && bt.byteLength === Lt * Lt * At * 4 ? bt : null !== (Rt = Mt.get(tt.getInternalTexture())) && void 0 !== Rt ? Rt : tt._readPixelsSync(),
            layers: At
          }
        })), At = Math.min(ht.Vr().getCaps().texture2DArrayMaxLayerCount, 256), Ut = (0, Bt.e)(Rt, Lt, At).map((tt => {
          let {
            pixels: pt,
            layers: Rt
          } = tt;
          return {
            atlas: new Yt.e(pt, Lt, Lt, Rt, Qt.c.TEXTUREFORMAT_RGBA, ht, !0, !1, bt.b.NEAREST_NEAREST_MIPLINEAR),
            layers: Rt
          }
        }));
        return tt.forEach(((tt, pt) => {
          const Lt = tt.getInternalTexture();
          Mt.has(Lt) || (! function(tt, pt) {
            const ht = pt.createRawTexture(new Uint8Array(4), 1, 1, Qt.c.TEXTUREFORMAT_RGBA, !1, !1, bt.b.NEAREST_SAMPLINGMODE);
            tt._hardwareTexture.release(), pt.unbindAllTextures(), ht._swapAndDie(tt, !1)
          }(Lt, ht.Vr()), Mt.set(Lt, Rt[pt].pixels))
        })), Ut
      }(tt, pt.pixels, ht)))
    }
    const Mt = new WeakMap;
    var Ct = ht(42038);
    class jt extends(ot(Gt.e)) {
      constructor(tt, pt) {
        super(tt, pt), this.loaded = new Set, this.mirrors = void 0, this.mirrors = pt.textures.map((tt => tt.mirror)), pt.useWebGL2 && !pt.imagesPerAtlas.length && pt.textureAtlases.splice(0, pt.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((tt, pt) => {
          tt.onLoadObservable.add((tt => {
            this.setTextureArrayData(tt, pt).catch((tt => {
              console.error(`Failed to build the texture arrays, at atlas ${pt}`, tt)
            }))
          }))
        })), (0, Ct.j)(pt, tt.shaderLanguage)
      }
      async setTextureArrayData(tt, pt) {
        const ht = this.featureState,
          {
            width: Lt,
            height: Rt
          } = tt.getSize(),
          At = this._material.shaderLanguage;
        if (!ht.useWebGL2) return void(0, Ct.h)(this._material, ht, pt, Lt, Math.round(Rt / Lt), At);
        if (this.loaded.add(pt), this.loaded.size < this.mirrors.length) return;
        const bt = await Dt(this.mirrors, ht.sources, this._material.bJ());
        (0, Ct.d)(this._material, ht, bt, Lt, At)
      }
    }
    var lt = ht(45968),
      Xt = ht(45141),
      st = ht(41223),
      dt = ht(45972),
      Wt = ht(45254),
      ut = ht(45129),
      Pt = ht(45901),
      gt = ht(41665),
      Ft = ht(45978);
    class nt extends lt.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const vt = {
      Mesh: dt.d,
      TransformNode: Pt.e,
      Um: lt.c,
      VertexBuffer: lt.g,
      BoundingInfo: Xt.b,
      ar: st.ar,
      ArenaBuffer: nt,
      SubMesh: ut.d,
      VertexData: Wt.b,
      MirroredGeometry: Ft.b,
      meshFromArrays: Ft.c,
      plainMeshFromArrays: Ft.e
    };
    (0, gt.f)(vt);
    var Zt = ht(41478);
    class yt extends(ot(kt.i)) {
      constructor(tt, pt) {
        if (super(tt, pt), tt instanceof Lt.StandardMaterial && pt.dirLightCount > 0) {
          const pt = tt,
            ht = pt._blockDirtyMechanism;
          pt._blockDirtyMechanism = !0, tt.disableLighting = !0, pt._blockDirtyMechanism = ht;
          const Lt = (0, Kt.$)(tt);
          Lt && (Lt.disableLighting = !0, (0, Kt.Z)(Lt))
        }(0, Zt.j)(tt)
      }
      dispose(tt) {
        (0, Zt.m)(this._material), super.dispose(tt)
      }
    }

    function Nt(tt, pt) {
      if (!(pt instanceof Lt.StandardMaterial) || pt.specularTexture) return;
      const {
        r: ht,
        g: Rt,
        b: At
      } = pt.specularColor;
      0 === ht && 0 === Rt && 0 === At && (tt.SPECULARTERM = !1)
    }(0, kt.f)({
      disableUnusedSpecularTerm: Nt
    });
    var wt = ht(41398),
      xt = ht(41680);
    const Ht = new RegExp(`^#define ${et.b}\\s*$`, "m");
    class Vt extends(ot(et.d)) {
      constructor(tt, pt) {
        super(tt, pt), this.Wr = !1, pt.ditherOnlyWhileFading && (xt.e.add(tt), this.prewarmDitherTwins(tt))
      }
      prewarmDitherTwins(tt) {
        const pt = new WeakSet;
        tt.onEffectCreatedObservable.add((ht => {
          let {
            effect: Lt,
            subMesh: Rt
          } = ht;
          if (this.featureState.prewarmingDither || pt.has(Lt)) return;
          pt.add(Lt);
          const At = null === Rt || void 0 === Rt ? void 0 : Rt.getMesh();
          At && !Ht.test(Lt.defines) && tt.bJ().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(At) || pt.delete(Lt)
          }))
        }))
      }
      prewarmDither(tt) {
        if (this.Wr || tt.mF()) return !1;
        const pt = new ut.d(0, 0, 0, 0, 0, tt, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(tt, pt)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== pt.effect
      }
      dispose(tt) {
        this.Wr = !0, super.dispose(tt)
      }
    }
    class ct extends(ot(mt.c)) {}
    const zt = new Map;

    function Et(tt, pt) {
      zt.set(tt, pt)
    }
    Et(Ut.b, It), Et(Gt.e, jt), Et(et.d, Vt), Et(kt.i, yt), Et(mt.c, ct), (0, Tt.b)({
      create: (tt, pt) => {
        const ht = new Lt.StandardMaterial(tt.name, pt);
        return (0, wt.m)(tt, ht), ht.detailMap._pluginDefineNames
      },
      write: (tt, pt, ht) => {
        (0, wt.V)(tt.mirror, pt, ht)
      },
      addFeature: (tt, pt, ht) => {
        const Lt = zt.get(pt.feature);
        if (!Lt) throw new Error(`${pt.feature.name} has no plugin class (registerPluginClass)`);
        new Lt(tt.mirror, pt.state, ...ht)
      },
      texture: (tt, pt, ht) => {
        let {
          url: Lt,
          noMipmap: Rt,
          invertY: At,
          samplingMode: Ut,
          data: Gt,
          sets: et
        } = ht;
        if (!Gt) {
          const ht = new bt.b(Lt, pt, Rt, At, Ut, null, ((tt, pt) => {
            (0, Ot.Q)(Lt, (0, Ot.ab)(tt, pt))
          }));
          return Object.assign(ht, et), void(0, Ot.F)(tt, ht)
        }
        const kt = {},
          mt = new Promise(((tt, pt) => {
            kt.onLoad = tt, kt.onError = (tt, ht) => {
              pt(new Error(`${Gt.context}: ${(null===ht||void 0===ht?void 0:ht.message)||tt||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Tt,
            bytes: rt,
            label: ft
          } = Gt,
          Kt = {
            noMipmap: Rt,
            invertY: !1,
            samplingMode: Ut,
            ...kt,
            mimeType: Tt,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          it = new bt.b(null, pt, Kt);
        wt.q.set(it, mt), Object.assign(it, et), it.updateURL(Lt, rt);
        const qt = it.getInternalTexture();
        qt && (qt.label = ft), tt.uvSet = it.coordinatesIndex, tt.matrix.set((0, wt.M)(it)), (0, Ot.F)(tt, it)
      },
      cube: (tt, pt, ht) => {
        let {
          rootUrl: Lt,
          files: At,
          noMipmap: Ut,
          luminance: Gt
        } = ht;
        const {
          samplingMode: et
        } = tt.sampler, kt = et === (0, Ot.x)(Ut) ? null : () => {
          (0, wt.L)(mt, et)
        }, mt = new Rt.d(Lt, pt, null, Ut, At, kt, null, (0, Ot.v)(Gt));
        mt.coordinatesMode = bt.b.SKYBOX_MODE, (0, Ot.F)(tt, mt)
      },
      canvas: (tt, pt, ht) => {
        let {
          width: Lt,
          height: Rt,
          mipmaps: Ut,
          samplingMode: Gt,
          hasAlpha: et = !1,
          wrap: kt = bt.b.CLAMP_ADDRESSMODE
        } = ht;
        const mt = new At.d(pt, {
          width: Lt,
          height: Rt
        }, tt, Ut, Gt);
        mt.hasAlpha = et, mt.wrapU = kt, mt.wrapV = kt;
        const Tt = (0, wt.z)(mt);
        return (0, wt.A)(Tt, mt), Tt
      }
    })
  },
  45978: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => mt,
      e: () => Tt
    });
    var Lt = ht(45968),
      Rt = ht(44897),
      At = ht(45141),
      bt = ht(45261),
      Ut = ht(45972),
      Gt = ht(45254),
      et = ht(41533);
    class kt extends bt.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (tt, pt) => {
          this.releaseUnlessInstanced(pt)
        }, this.onLinked = null
      }
      link(tt) {
        var pt;
        (0, et.m)(tt), this.model = tt, null === (pt = this.onLinked) || void 0 === pt || pt.call(this, tt)
      }
      relink() {
        this.release();
        const tt = [];
        for (const Rt of Object.values(this._vertexBuffers))
          if (!Rt.getIsInstanced()) {
            const {
              byteOffset: pt,
              byteStride: ht,
              type: Lt,
              normalized: At
            } = Rt;
            tt.push({
              kind: Rt.getKind(),
              data: Rt.getData(),
              offset: pt,
              stride: ht,
              components: Rt.getSize(),
              glType: Lt,
              isNormalized: At
            })
          } const pt = this._indices.length ? this._indices : null,
          {
            minimum: ht,
            maximum: Lt
          } = this.extend;
        this.link(new et.g(tt, pt, this.getTotalVertices(), new Float64Array(ht.bUt()), new Float64Array(Lt.bUt())))
      }
      copy(tt) {
        if (!this.model) return super.copy(tt);
        const pt = new kt(tt, this.bJ()),
          ht = this.UUt(void 0, !0);
        ht && pt.setIndices(ht);
        let bt = !1;
        for (const At in this._vertexBuffers) {
          const tt = this._vertexBuffers[At],
            ht = tt.getData();
          if (!ht) continue;
          const Ut = tt.getSize(),
            {
              type: Gt,
              byteOffset: et,
              byteStride: kt,
              normalized: mt
            } = tt;
          bt ||= tt.isUpdatable();
          const Tt = tt.getIsInstanced() ? (ht instanceof Array ? 4 * ht.length : ht.byteLength) / kt : this.getTotalVertices(),
            Ot = (0, Rt.t)(ht, Ut, Gt, et, kt, Tt, !0),
            rt = {
              updatable: tt.isUpdatable(),
              stride: Ut,
              type: Gt,
              normalized: mt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            };
          pt.setVerticesBuffer(new Lt.g(this.Vr(), Ot, At, rt), Tt)
        }
        return pt._updatable = bt, pt._boundingInfo = new At.b(this.extend.minimum, this.extend.maximum), pt.relink(), pt
      }
      static mergeMeshes(tt, pt, ht, Lt, Rt, At) {
        const Gt = tt[0].bJ(),
          et = new Ut.d(tt[0].name + "_merged", Gt),
          mt = new kt(bt.c.RandomId(), Gt, void 0, !1, et);
        try {
          if (!Ut.d.MergeMeshes(tt, pt, ht, et, Rt, At)) return et.dispose(), null
        } catch (Tt) {
          throw et.dispose(), Tt
        }
        return mt.relink(), et
      }
      removeVerticesData(tt) {
        this.releaseUnlessInstanced(tt), super.removeVerticesData(tt)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(tt) {
        var pt;
        tt && null !== (pt = this.getVertexBuffer(tt)) && void 0 !== pt && pt.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, et.q)(this.model), this.model = null)
      }
    }

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ut.d(tt, ht);
      const Rt = (0, et.k)(pt),
        {
          positions: At,
          normals: mt,
          uvs: Tt,
          indices: Ot,
          named: rt = {}
        } = pt,
        ft = new Gt.b;
      ft.positions = At, ft.normals = null !== mt && void 0 !== mt ? mt : null, ft.uvs = null !== Tt && void 0 !== Tt ? Tt : null, ft.indices = Ot;
      const Kt = new kt(bt.c.RandomId(), ht, ft, !1, Lt);
      for (const {
          kind: bt,
          components: Ut
        }
        of Rt.vertexAttributes) bt in rt && Lt.setVerticesData(bt, rt[bt], !1, Ut);
      return Kt.link(Rt), Lt
    }

    function Tt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Rt = new Ut.d(tt, ht),
        {
          positions: At,
          normals: bt,
          uvs: et,
          indices: kt
        } = pt;
      return Object.assign(new Gt.b, {
        positions: At,
        normals: bt,
        uvs: et,
        indices: kt
      }).applyToMesh(Rt, Lt), Rt
    }
  },
  45962: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      const Lt = pt * pt * 4,
        Rt = tt[0].layers,
        At = Rt * (tt.length - 1) + tt[tt.length - 1].layers,
        bt = new Uint8Array(At * Lt);
      tt.forEach(((pt, ht) => {
        const At = ht + 1 < tt.length ? Math.min(pt.layers, Rt) : pt.layers;
        bt.set(new Uint8Array(pt.pixels.buffer, pt.pixels.byteOffset, At * Lt), ht * Rt * Lt)
      }));
      const Ut = Math.max(1, Math.min(At, ht || At));
      if (Ut === At) return [{
        pixels: bt,
        layers: At
      }];
      const Gt = [];
      for (let et = 0; et < At; et += Ut) {
        const tt = Math.min(At, et + Ut);
        Gt.push({
          pixels: bt.slice(et * Lt, tt * Lt),
          layers: tt - et
        })
      }
      return Gt
    }
    ht.d(pt, {
      e: () => Lt,
      f: () => At
    });
    const Rt = new WeakMap;

    function At(tt, pt, ht) {
      var Lt, At;
      const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
      Rt.set(tt, bt);
      const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
      bt.set(pt[0], Ut);
      const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
      if (Gt) return Gt.built;
      const et = {
        urls: [...pt],
        built: ht()
      };
      return Ut.push(et), et.built.catch((() => {
        Ut.splice(Ut.indexOf(et), 1)
      })), et.built
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);