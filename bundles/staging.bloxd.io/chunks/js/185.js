export const id = 185;
export const ids = [185];
export const modules = {
  10244: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      i: () => Nr,
      m: () => Rr,
      q: () => kr,
      r: () => qr
    });
    var pr = tr(33),
      sr = tr(2339),
      Kr = tr(1638),
      Cr = tr(1622);
    const br = rr => {
        var Lr, tr;
        return (0, Cr.j)() && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getGlyphForNoaAction(rr)) && void 0 !== Lr ? Lr : null
      },
      kr = "controllerGlyph:",
      Sr = rr => {
        var Lr, tr;
        return null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconName(rr)) && void 0 !== Lr ? Lr : `${kr}xbox/${rr}`
      },
      Rr = rr => rr.startsWith(kr),
      Nr = rr => {
        var Lr, tr;
        return Rr(rr) && null !== (Lr = null === (tr = (0, Kr.f)()) || void 0 === tr ? void 0 : tr.getPadGlyphIconUrl(rr)) && void 0 !== Lr ? Lr : null
      },
      yr = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Cr.c, sr.d, sr.c],
      qr = rr => {
        const Lr = yr.map((Lr => pr.l.subscribe(Lr, rr)));
        return () => {
          for (const rr of Lr) pr.l.unsubscribe(rr)
        }
      }
  },
  43716: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => qr,
      g: () => Sr,
      h: () => Nr,
      j: () => Rr,
      l: () => yr
    });
    var pr = tr(1362),
      sr = tr(3299),
      Kr = tr(39367),
      Cr = tr(39759);
    class br {
      constructor(rr, Lr) {
        this.pose = rr, this.nodes = void 0, this.nodes = rr.boneNames.map((rr => Lr.get(rr)))
      }
      write(rr) {
        this.pose.pose(rr), (0, Cr.q)(this.pose, this.nodes)
      }
    }

    function kr(rr) {
      rr.unfreezeWorldMatrix();
      for (const Lr of rr.getChildren()) kr(Lr)
    }
    async function Sr(rr, Lr, tr, pr) {
      let {
        keepTransforms: sr,
        backFaceCulling: Cr
      } = pr;
      const br = await (0, Kr.n)(Lr, rr),
        Sr = (0, Kr.g)(null !== tr && void 0 !== tr ? tr : Lr, rr, void 0, Cr);
      (0, Kr.r)(br, Sr, {
        keepTransforms: sr,
        backFaceCulling: Cr,
        onProcessedMesh: Lr => {
          rr.mKr(Lr, !1), Lr.isVisible = !1
        }
      });
      for (const Kr of br.rootNodes) kr(Kr);
      return br
    }

    function Rr(rr, Lr) {
      for (const tr of [rr, ...rr.getChildMeshes()]) "isVisible" in tr && (tr.isVisible = Lr)
    }

    function Nr(rr) {
      const Lr = new Map;
      for (const tr of rr.getNodes()) Lr.set(tr.name, tr);
      return Lr
    }

    function yr(rr, Lr, tr, pr) {
      Rr(rr, !0), (0, Kr.w)(rr, Lr.overlayColour), tr.attachTransformNode(rr, pr, tr.getNamedNode(pr, Lr.destNode))
    }
    class qr {
      constructor(rr, Lr, tr) {
        this.Se = rr, this.thinInstMgr = Lr, this.XM = tr, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(rr, Lr, tr) {
        const pr = (0, Kr.k)(rr, Lr);
        return pr in this.modelCache || (this.modelCache[pr] = (async () => {
          try {
            const pr = Nr(await Sr(this.Se, rr, Lr, {
                keepTransforms: void 0 !== tr,
                backFaceCulling: !1
              })),
              sr = void 0 === tr ? null : (0, Cr.m)(tr, (rr => {
                const Lr = pr.get(rr);
                return Lr ? (0, Cr.j)(Lr) : null
              }));
            return {
              nodesByName: pr,
              bones: null === sr ? null : new br(sr, pr)
            }
          } catch (sr) {
            throw delete this.modelCache[pr], console.error(`Failed to load preview attachment ${pr}:`, sr), sr
          }
        })()), this.modelCache[pr]
      }
      async update(rr, Lr) {
        var tr;
        const {
          thinInstMgr: Kr,
          XM: Cr
        } = this;
        this.cosmeticNames[rr] = Lr;
        const br = this.attachmentsByType[rr];
        if (br)
          for (const {
              mesh: sr,
              destNode: Sr,
              bones: Nr
            }
            of br) {
            null !== Nr && (0, pr.hb)(this.shownBones, Nr), Rr(sr, !1);
            const rr = Kr.getNamedNode(Cr, Sr);
            Kr.detachTransformNodeIfFound(sr, Cr, rr)
          }
        this.attachmentsByType[rr] = [];
        const kr = (0, sr.j)(rr, Lr);
        if (null !== kr && void 0 !== kr && null !== (tr = kr.attachments) && void 0 !== tr && tr.length)
          for (const pr of kr.attachments) {
            let tr;
            try {
              tr = await this.loadModel(pr.modelGlb, pr.texture, pr.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[rr] !== Lr) return;
            const sr = tr.nodesByName.get(pr.modelNode);
            sr ? (yr(sr, pr, Kr, Cr), this.attachmentsByType[rr].push({
              mesh: sr,
              destNode: pr.destNode,
              bones: tr.bones
            }), null !== tr.bones && this.shownBones.push(tr.bones)) : console.error(`Preview attachment node ${pr.modelNode} not found in ${pr.modelGlb}`)
          }
      }
      writePoses(rr) {
        for (const Lr of this.shownBones) Lr.write(rr)
      }
    }
  },
  43782: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      openCharacterPreview: () => fL
    });
    var pr = tr(40324),
      sr = tr(2600),
      Kr = tr(655),
      Cr = tr(39351),
      br = tr(3304),
      kr = tr(39341),
      Sr = tr(42601),
      Rr = tr(42860),
      Nr = tr(43684),
      yr = tr(39277),
      qr = tr(43027),
      Br = tr(39402),
      ar = tr(43050),
      er = tr(43740),
      Zr = tr(39270),
      vr = tr(43716),
      wr = tr(43712),
      xr = tr(39483),
      jr = tr(41084),
      gr = tr(41480),
      cr = tr(41516),
      lr = tr(41526),
      fr = tr(41485),
      ur = tr(4712),
      Hr = tr(39759);
    const Er = [0, 1, 0];
    class Yr {
      constructor(rr) {
        this.node = rr, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Lr of rr.getChildTransformNodes()) this.nodesByName.set(Lr.name, Lr), this.rests.set(Lr.name, (0, Hr.j)(Lr))
      }
      play(rr, Lr) {
        const tr = this.clip(rr);
        tr && (tr.pose.pose(Lr), (0, Hr.q)(tr.pose, tr.nodes))
      }
      clip(rr) {
        let Lr = this.clips.get(rr);
        if (void 0 === Lr) {
          const tr = (0, Hr.m)(rr, (rr => {
            var Lr;
            return null !== (Lr = this.rests.get(rr)) && void 0 !== Lr ? Lr : null
          }));
          Lr = tr && {
            pose: tr,
            nodes: tr.boneNames.map((rr => this.nodesByName.get(rr)))
          }, this.clips.set(rr, Lr)
        }
        return Lr
      }
    }

    function Fr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new yr.ra(rr[0] * Lr, rr[1] * Lr, rr[2] * Lr)
    }
    class ir {
      constructor(rr, Lr) {
        this.Se = rr, this.scale = Lr, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(rr) {
        var Lr;
        this.petName = rr, null === (Lr = this.shownPet) || void 0 === Lr || Lr.node.UH(!1), this.shownPet = null;
        const tr = (0, gr.h)(rr);
        if (!tr) return;
        let pr;
        try {
          pr = await this.petNode(tr.model)
        } catch {
          return
        }
        this.petName === rr && (pr.node.UH(!0), this.shownPet = pr)
      }
      setAura(rr) {
        const Lr = (0, gr.f)(rr);
        return rr === this.auraName && Lr === this.auraTuning || (this.auraName = rr, this.auraTuning = Lr, this.auraDrawn = this.showAura(rr, Lr)), this.auraDrawn
      }
      async showAura(rr, Lr) {
        var tr, pr, sr;
        const Kr = ++this.auraSeq;
        if (null === (tr = this.aura) || void 0 === tr || tr.dispose(!1), this.aura = null, !Lr) return;
        const Cr = await (0, jr.f)().catch((Lr => (console.error(`Couldn't load the preview's particles for ${rr}:`, Lr), null)));
        if (!Cr || Kr !== this.auraSeq) return;
        const {
          scale: br
        } = this, {
          opts: kr,
          half: Sr
        } = (0, lr.d)(Lr), Rr = Cr(this.Se, `aura|${rr}`, kr.Ky), Nr = this.particleTexture(Lr.particles.texture);
        Rr.texture = Nr, (0, fr.e)(Rr, {
          ...kr,
          minSize: kr.minSize * br,
          maxSize: kr.maxSize * br,
          minEmitPower: kr.minEmitPower * br,
          maxEmitPower: kr.maxEmitPower * br,
          gravity: kr.gravity && [kr.gravity[0] * br, kr.gravity[1] * br, kr.gravity[2] * br]
        }), Rr.emitRate = kr.emitRate, Rr.createBoxEmitter(Fr(null !== (pr = kr.dir1) && void 0 !== pr ? pr : Er), Fr(null !== (sr = kr.dir2) && void 0 !== sr ? sr : Er), Fr(Sr, -br), Fr(Sr, br));
        const [qr, Br, ar] = Lr.offset;
        Rr.emitter = new yr.ra(qr * br, (Br - 1) * br, ar * br), Rr.start(), this.aura = Rr;
        const er = Nr.mirror;
        er.isReady() || er.loadingError || await new Promise((Lr => {
          er.onLoadObservable.addOnce((() => {
            Lr()
          })), er.getInternalTexture().onErrorObservable.addOnce((tr => {
            let {
              message: pr
            } = tr;
            console.error(`Preview aura ${rr}'s texture failed to load: ${pr}`), Lr()
          }))
        }))
      }
      writePose(rr) {
        var Lr;
        if (!this.shownPet) return;
        const tr = (0, gr.h)(this.petName),
          {
            scale: pr
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, tr);
        const [sr, Kr, Cr] = tr.followOffset, {
          node: br
        } = this.shownPet;
        br.position.set(sr * pr, (Kr + (0, cr.k)(tr, rr) - 1) * pr, Cr * pr), br.rotation.y = tr.yawOffset, br.JN.ILr(tr.scale * pr), null !== (Lr = tr.clips) && void 0 !== Lr && Lr.fly && this.shownPet.play(tr.clips.fly, rr)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(rr, Lr) {
        var tr, pr, sr;
        const {
          node: Kr
        } = rr;
        Kr.position.ILr(0), Kr.rotation.y = Lr.yawOffset, Kr.JN.ILr(1);
        const Cr = null !== (tr = null === (pr = Lr.clips) || void 0 === pr ? void 0 : pr.perch) && void 0 !== tr ? tr : null === (sr = Lr.clips) || void 0 === sr ? void 0 : sr.fly;
        Cr && rr.play(Cr, 0);
        const {
          min: br,
          max: kr
        } = Kr.getHierarchyBoundingVectors(!0), Sr = 2 * this.scale / (kr.y - br.y);
        Kr.JN.ILr(Sr), Kr.position.set(-(br.x + kr.x) / 2 * Sr, -(br.y + kr.y) / 2 * Sr, -(br.z + kr.z) / 2 * Sr)
      }
      petNode(rr) {
        let Lr = this.petNodes.get(rr);
        return Lr || (Lr = (0, vr.g)(this.Se, rr, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Lr => {
          const tr = new wr.e(`pet|${rr}`, this.Se);
          tr.UH(!1);
          for (const rr of Lr.rootNodes) rr.parent = tr, (0, vr.j)(rr, !0);
          return new Yr(tr)
        }), (Lr => {
          throw this.petNodes.delete(rr), console.error(`Failed to load preview pet ${rr}:`, Lr), Lr
        })), this.petNodes.set(rr, Lr)), Lr
      }
      particleTexture(rr) {
        let Lr = this.particleTextures.get(rr);
        return Lr || (Lr = (0, xr.q)(this.Se, (0, ur.d)(rr)), this.particleTextures.set(rr, Lr)), Lr
      }
    }
    var nr = tr(43186),
      Dr = tr(43195),
      Tr = tr(43212);

    function Jr(rr) {
      const Lr = [],
        tr = [],
        pr = [],
        sr = [],
        Kr = void 0 !== rr.width ? rr.width : void 0 !== rr.size ? rr.size : 1,
        Cr = void 0 !== rr.height ? rr.height : void 0 !== rr.size ? rr.size : 1,
        br = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || Dr.b.DEFAULTSIDE,
        kr = Kr / 2,
        Sr = Cr / 2;
      tr.push(-kr, -Sr, 0), pr.push(0, 0, -1), sr.push(0, Tr.b ? 1 : 0), tr.push(kr, -Sr, 0), pr.push(0, 0, -1), sr.push(1, Tr.b ? 1 : 0), tr.push(kr, Sr, 0), pr.push(0, 0, -1), sr.push(1, Tr.b ? 0 : 1), tr.push(-kr, Sr, 0), pr.push(0, 0, -1), sr.push(0, Tr.b ? 0 : 1), Lr.push(0), Lr.push(1), Lr.push(2), Lr.push(0), Lr.push(2), Lr.push(3), Dr.b._ComputeSides(br, tr, Lr, pr, sr, rr.frontUVs, rr.backUVs);
      const Rr = new Dr.b;
      return Rr.indices = Lr, Rr.positions = tr, Rr.normals = pr, Rr.uvs = sr, Rr
    }

    function Wr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pr = new nr.c(rr, tr);
      Lr.sideOrientation = nr.c._GetDefaultSideOrientation(Lr.sideOrientation), pr._originalBuilderSideOrientation = Lr.sideOrientation;
      return Jr(Lr).applyToMesh(pr, Lr.updatable), Lr.sourcePlane && (pr.translate(Lr.sourcePlane.normal, -Lr.sourcePlane.d), pr.setDirection(Lr.sourcePlane.normal.scale(-1))), pr
    }
    let Pr = !1;
    Pr || (Pr = !0, Dr.b.CreatePlane = Jr, nr.c.CreatePlane = (rr, Lr, tr, pr, sr) => Wr(rr, {
      size: Lr,
      width: Lr,
      height: Lr,
      sideOrientation: sr,
      updatable: pr
    }, tr));
    var or = tr(43779),
      Or = tr(43767),
      Ar = tr(38138),
      dr = tr(38156),
      Ir = tr(38232),
      Xr = tr(41205),
      Mr = tr(41218),
      hr = tr(41209);
    class mr {
      constructor(rr, Lr) {
        this.scale = Lr, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new or.b("previewNametag", this.canvas, rr, !1, er.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const tr = new ar.StandardMaterial("previewNametag", rr);
        tr.diffuseTexture = this.texture, tr.useAlphaFromDiffuseTexture = !0, tr.emissiveColor = Br.Color3.White(), tr.disableLighting = !0, this.plane = Wr("previewNametag", {
          size: 1
        }, rr), this.plane.material = tr, this.plane.billboardMode = Or.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = hr.c, this.plane.ye = !1, this.plane.UH(!1)
      }
      set(rr) {
        var Lr;
        if (rr !== this.shown) {
          if (this.shown = rr, null === (Lr = this.stopRedrawing) || void 0 === Lr || Lr.call(this), this.stopRedrawing = null, null === rr || void 0 === rr || !rr.name) return this.heightPx = 0, void this.plane.UH(!1);
          Ir.n.untilLoadedFor(rr.name).then((() => {
            this.shown === rr && (this.draw(rr), this.stopRedrawing = (0, Ir.j)((() => {
              this.draw(rr)
            })))
          }))
        }
      }
      update(rr, Lr) {
        if (0 === this.heightPx) return;
        const tr = -this.scale,
          pr = Mr.e + Lr,
          sr = pr * this.scale + tr,
          Kr = rr.position,
          Cr = Math.hypot(Kr.x, Kr.y - sr, Kr.z) / this.scale,
          br = 2 * Cr * Math.tan(rr.fov / 2) * rr.zB().getAspectRatio(rr),
          kr = Math.min((0, Mr.i)(Cr), .9 * br / (Xr.c.TEXT_PLANE_RATIO * this.widthPx)),
          Sr = kr * Xr.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, tr + (pr + .5 * Sr - .05) * this.scale, 0);
        const Rr = kr * Xr.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.JN.set(Rr * this.widthPx, Rr * this.heightPx, 1)
      }
      draw(rr) {
        const Lr = (0, Ar.d)(this.canvas),
          tr = (0, dr.e)({
            name: rr.name,
            ranks: rr.ranks,
            colour: rr.nameColour,
            mesh: !0
          }, Lr, Ir.v);
        if (null === tr) return this.heightPx = 0, void this.plane.UH(!1);
        this.texture.scaleTo(Math.ceil(2 * tr.width), Math.ceil(2 * tr.height)), Lr.scale(2, 2), tr.draw(Lr), this.texture.update(), this.widthPx = tr.width, this.heightPx = tr.height, this.plane.UH(!0)
      }
    }
    var Gr = tr(205),
      Qr = tr(41520);
    const Vr = Mr.e - .05;
    class zr {
      constructor(rr, Lr, tr) {
        this.camera = rr, this.scale = Lr, this.pitch = tr, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(rr, Lr) {
        this.worn.set(rr, Lr), this.raise()
      }
      setFits(rr) {
        this.fits = rr, this.raise()
      }
      orbit(rr) {
        this.raiseTo(0), rr(), this.raise()
      }
      raise() {
        let rr = 0;
        for (const [tr, pr] of this.worn) {
          var Lr;
          rr = Math.max(rr, null !== (Lr = (0, Gr.c)(Qr.e[tr], pr)) && void 0 !== Lr ? Lr : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, rr / 64 + .1 - Vr) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(rr) {
        const {
          fov: Lr
        } = this.camera, tr = this.pitch, pr = rr => Math.cos(tr) + Math.sin(tr) * Math.tan(tr - Math.PI / 2 + rr), sr = (rr - this.applied) / (pr(Lr / 2) - pr(-Lr / 2));
        this.camera.radius += sr, this.camera.target.y -= sr * pr(-Lr / 2), this.applied = rr
      }
    }
    var Ur = tr(39365),
      rL = (tr(43720), tr(43258), tr(43723), tr(36017)),
      LL = tr(38127),
      tL = tr(43785);
    let pL, sL, KL, CL, bL, kL, SL, RL, NL, yL, qL, BL, aL;
    const eL = 8.33,
      ZL = document.createElement("canvas");
    async function vL() {
      await new Promise((rr => {
        setTimeout((() => {
          rr()
        }), 100)
      }))
    }
    ZL.classList.add("CharCustomisationPreviewCanvas");
    const wL = {};

    function xL(rr, Lr) {
      if (!CL) return;
      const Cr = (0, sr.g)();
      if (Cr.MJ(!1), pr.b.Player.meshApi.updatePlayerCosmetic(Cr.EX, SL, rr, Lr, !0), BL.wear(rr, Lr), "cape" === rr)
        if (Lr === Kr.i) bL.UH(!1);
        else {
          bL.UH(!0);
          bL.material.diffuseTexture = new er.b(tr(41146)(`./cape_${Lr}.png`), bL.rM(), {
            invertY: !1,
            samplingMode: er.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === rr ? wL.pet = yL.setPet(Lr) : "aura" === rr ? wL.aura = yL.setAura(Lr) : wL[rr] = NL.update(rr, Lr)
    }

    function jL(rr, Lr) {
      const [tr, pr] = (0, LL.g)(rr, Lr, window.devicePixelRatio);
      pL.setSize(Math.max(tr, Math.floor(rr)), Math.max(pr, Math.floor(Lr)))
    }
    let gL = 0;
    class cL {
      constructor(rr, Lr) {
        var tr;
        this.framing = Lr, this.ready = aL, this.dev = {
          canvas: () => ZL,
          captureFrame: rr => (0, tL.d)((() => this.closed ? null : ZL), (rr => {
            const Lr = KL.onAfterRenderObservable.addOnce(rr);
            return () => {
              KL.onAfterRenderObservable.remove(Lr)
            }
          }), rr),
          isolateHead(rr) {
            const Lr = kL.getNodeNames(SL);
            for (let tr = 0; tr < Lr.length; tr++) "HeadMesh" !== Lr[tr] && "__root__" !== Lr[tr] && "TorsoNode" !== Lr[tr] && kL.setNodeEnabled(SL, tr, !1);
            if (rr) {
              const rr = kL.getNamedNode(SL, "HeadMesh");
              kL.setNodeDisableColorWrite(SL, rr, !0, (rr => {
                const Lr = new ar.StandardMaterial(`${rr.name}_depthOnly`, rr.rM());
                return Lr.disableColorWrite = !0, Lr
              }))
            }
            kL.setPosition(SL, 0, -12, 0), qL.set(null), xL("pet", "pet_none"), xL("aura", "aura_none")
          },
          fitOutfit: rr => {
            BL.setFits(rr && "player" === this.framing)
          },
          isolatePet() {
            const rr = kL.getNodeNames(SL).length;
            for (let Lr = 0; Lr < rr; Lr++) kL.setNodeEnabled(SL, Lr, !1);
            bL.UH(!1), xL("aura", "aura_none"), qL.set(null), yL.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (tr = qL) || void 0 === tr || tr.set(null);
        const pr = rr.getBoundingClientRect();
        jL(pr.width, pr.height), gL++, pL.stopRenderLoop(), pL.runRenderLoop((() => {
          var rr, Lr, tr, pr;
          null === (rr = RL) || void 0 === rr || rr.render(pL.getDeltaTime());
          const sr = performance.now() / 1e3;
          null === (Lr = NL) || void 0 === Lr || Lr.writePoses(sr), null === (tr = yL) || void 0 === tr || tr.writePose(sr), null === (pr = qL) || void 0 === pr || pr.update(sL, BL.rise), KL.render()
        }))
      }
      isReady() {
        return !!CL
      }
      setCosmetic(rr, Lr) {
        xL(rr, Lr)
      }
      setNametag(rr) {
        var Lr;
        null === (Lr = qL) || void 0 === Lr || Lr.set(rr)
      }
      playEmote(rr) {
        if (!RL) return;
        if (!rr) return void RL.stopAnimation(kr.f.Emote);
        const Lr = (0, Cr.f)((0, br.i)(rr).animation);
        RL.startAnimation(Lr, kr.f.Emote, 0, br.d)
      }
      async untilDrawn(rr) {
        if (await vL(), "cape" === rr && bL) {
          const rr = bL.material,
            Lr = null === rr || void 0 === rr ? void 0 : rr.diffuseTexture;
          Lr && !Lr.isReady() && (await new Promise((rr => {
            Lr.onLoadObservable.addOnce((() => {
              rr()
            }))
          })), await vL())
        }
        wL[rr] && (await wL[rr], await vL()), await KL.whenReadyAsync(), await new Promise((rr => {
          KL.onAfterRenderObservable.addOnce((() => {
            rr()
          }))
        }))
      }
      setOrbit(rr) {
        lL(rr)
      }
      resetCamera() {
        sL.inertialAlphaOffset = 0, sL.inertialBetaOffset = 0, sL.inertialRadiusOffset = 0, BL.setFits("player" === this.framing), lL(rL.e[this.framing])
      }
      resize(rr, Lr) {
        jL(rr, Lr)
      }
      close() {
        var rr;
        this.closed || (this.closed = !0, gL--, 0 === gL && (pL.stopRenderLoop(), null === (rr = qL) || void 0 === rr || rr.set(null)))
      }
    }

    function lL(rr) {
      let {
        yaw: Lr,
        pitch: tr,
        radius: pr,
        target: sr
      } = rr;
      BL.orbit((() => {
        sL.alpha = Lr, sL.beta = tr, pr && (sL.radius = pr), sr && sL.target.set(sr[0], sr[1], sr[2])
      }))
    }

    function fL(rr, Lr) {
      return rr.appendChild(ZL), pL || function() {
        pL = new Sr.e(ZL, !0, {
          preserveDrawingBuffer: !0
        });
        const rr = (0, sr.g)();
        pL.GKr = rr.PN.engine.GKr, KL = new Rr.d(pL), KL.clearColor = new Br.d(0, 0, 0, 0), KL.ambientColor = new Br.Color3(1, 1, 1), sL = new Nr.b("BZ", 0, 0, 1, yr.ra.Zero(), KL), sL.attachControl(ZL, !0), sL.panningSensibility = 0, BL = new zr(sL, eL, rL.e.player.pitch), aL = (0, pr.t)("Player", KL, !0).then((Lr => {
          CL = Lr.meshApi, bL = Lr.capeMesh, kL = rr.PN.YM, SL = (0, pr.h)("Player", eL, !0, !0), kL.setPosition(SL, 0, -eL, 0);
          const tr = kL.getNamedNode(SL, "BodyMesh");
          kL.attachTransformNode(bL, SL, tr), kL.set(SL, "aOpacity", 1), kL.nG(SL, "aOpacity", 1), NL = new vr.c(KL, kL, SL), yL = new ir(KL, eL), qL = new mr(KL, eL), RL = new Zr.AnimatorState, RL.My = rr, RL.thinInstMgr = kL, RL.XM = SL, RL.RKr = kL.cKr(SL, 0), RL.modelLifeformType = "Player", RL.nodeNameAliases = (0, Ur.d)("Player").nodeNameAliases;
          const sr = bL.YG().boundingBox;
          bL.position.y = ((24 - sr.maximum.y + sr.minimum.y) / 2 - 1 / 32) / eL, bL.position.z = -1 / eL, bL.rotationQuaternion = null;
          const Kr = Math.PI / 18,
            Cr = sr.maximum.y / eL;
          bL.rotation.x = Kr;
          const br = Math.cos(Kr),
            kr = Math.sin(Kr);
          bL.position.y += Cr * (1 - br) + 0 * kr, bL.position.z -= Cr * kr + 0 * (1 - br);
          const Sr = new ar.StandardMaterial("capeMaterial", bL.rM());
          bL.material = Sr;
          const Rr = new Br.Color3(1, 1, 1);
          Sr.diffuseColor = new Br.Color3, Sr.specularColor = new Br.Color3, Sr.emissiveColor = new Br.Color3, Sr.ambientColor = new Br.Color3, Rr.scaleToRef(.43, Sr.diffuseColor), Rr.scaleToRef(1.75, Sr.ambientColor), Sr.freeze();
          const Nr = new qr.e("light", new yr.ra(-.1, 1, -.3), KL);
          Nr.diffuse = new Br.Color3(1, 1, 1), Nr.specular = new Br.Color3(1, 1, 1), Nr.groundColor = new Br.Color3(.5, .5, .5)
        }))
      }(), new cL(rr, Lr)
    }
  },
  43723: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CapeMaterialPlugin: () => xr,
      HueTintMaterialPlugin: () => jr,
      LifeformMaterialPlugin: () => gr,
      OverlayMaterialPlugin: () => cr
    });
    var pr = tr(43730),
      sr = tr(40242);
    class Kr extends((0, pr.i)(sr.c)) {}(0, pr.k)(sr.c, Kr);
    var Cr = tr(39538);
    class br extends((0, pr.i)(Cr.h)) {}(0, pr.k)(Cr.h, br);
    var kr = tr(40086);
    class Sr extends((0, pr.i)(kr.g)) {}(0, pr.k)(kr.g, Sr);
    var Rr = tr(39559),
      Nr = tr(43050),
      yr = tr(39553);
    class qr extends((0, pr.i)(yr.g)) {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr), (0, Rr.i)(rr)
      }
      dispose(rr) {
        (0, Rr.l)(this._material), super.dispose(rr)
      }
    }(0, pr.k)(yr.g, qr), (0, yr.j)({
      disableUnusedSpecularTerm: pr.e,
      isLightingDisabled: rr => rr instanceof Nr.StandardMaterial && rr.disableLighting
    });
    var Br = tr(41039);
    class ar extends((0, pr.i)(Br.i)) {}(0, pr.k)(Br.i, ar);
    var er = tr(41143),
      Zr = tr(39415),
      vr = tr(40357),
      wr = tr(39547);
    class xr extends((0, pr.i)(er.b)) {}(0, pr.k)(er.b, xr);
    class jr extends((0, pr.i)(Zr.b)) {}(0, pr.k)(Zr.b, jr);
    class gr extends((0, pr.i)(vr.k)) {}(0, pr.k)(vr.k, gr);
    class cr extends((0, pr.i)(wr.b)) {}(0, pr.k)(wr.b, cr)
  },
  38248: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => Cr
    });
    var pr = tr(4853);
    let sr = null,
      Kr = null;

    function Cr() {
      return Kr ??= tr.e(258).then((() => tr(38116))).then((rr => {
        let {
          ITEM_SPRITES: Lr,
          ITEM_SPRITES_WITHOUT_FILE: tr,
          ITEM_FILES_WITHOUT_SPRITE: Kr
        } = rr;
        sr = function(rr, Lr, tr) {
          const sr = new Set,
            Kr = (0, pr.u)(Lr);
          let Cr = 0;
          for (const [pr, br] of rr.entries()) pr === Kr[Cr] ? Cr++ : sr.add(br);
          if ("" !== tr)
            for (const br of tr.split(pr.q)) sr.add(br);
          return sr
        }(Lr.split(pr.q), tr, Kr)
      }), (rr => {
        throw Kr = null, rr
      })), Kr
    }

    function br(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = sr) || void 0 === tr ? void 0 : tr.has(rr)) && void 0 !== Lr && Lr
    }
  },
  35871: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(1446);

    function sr() {
      var rr, Lr;
      return null !== (rr = null === (Lr = screen.orientation) || void 0 === Lr ? void 0 : Lr.type) && void 0 !== rr ? rr : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Kr = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sr() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sr(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, pr.Xa)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const rr of this.resizers) rr()
          }
        }), 1e3)
      }
      heldSizer(rr) {
        let Lr = !1;
        return () => {
          if (Lr && this.isHeld()) return null;
          const tr = rr();
          return Lr ||= null !== tr, tr
        }
      }
      onRelease(rr) {
        return this.resizers.add(rr), () => {
          this.resizers.delete(rr)
        }
      }
    }
  },
  38138: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Lr).getContext("2d", tr);
      const pr = document.createElement("canvas");
      return pr.width = rr, pr.height = Lr, pr.getContext("2d", tr)
    }

    function sr(rr, Lr) {
      return rr.getContext("2d", Lr)
    }
    tr.d(Lr, {
      d: () => sr,
      g: () => pr
    })
  },
  43785: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      return new Promise((pr => {
        const sr = setTimeout((() => {
            Kr(), pr(null)
          }), tr),
          Kr = Lr((() => {
            clearTimeout(sr);
            const Lr = rr();
            pr(null === Lr ? null : function(rr) {
              if (0 === rr.width || 0 === rr.height) return null;
              const Lr = document.createElement("canvas");
              Lr.width = rr.width, Lr.height = rr.height;
              const tr = Lr.getContext("2d");
              return tr ? (tr.drawImage(rr, 0, 0), Lr) : null
            }(Lr))
          }))
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  38127: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => Kr
    });
    const pr = 4e5,
      sr = 2;

    function Kr(rr, Lr, tr) {
      let [Kr, Cr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Lr], br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pr, kr = Math.min(Number.isFinite(tr) && tr > 0 ? tr : 1, sr);
      const Sr = Math.max(0, Kr, rr) * Math.max(0, Cr, Lr) * kr * kr;
      return Sr > br && (kr *= Math.sqrt(br / Sr)), [Math.max(1, Math.floor(Math.max(0, rr) * kr)), Math.max(1, Math.floor(Math.max(0, Lr) * kr))]
    }
  },
  38162: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => gr,
      h: () => Hr,
      i: () => Er,
      l: () => Yr
    });
    var pr = tr(38170),
      sr = tr(8210),
      Kr = tr(8298),
      Cr = tr(38176),
      br = tr(38185),
      kr = tr(38191),
      Sr = tr(8599),
      Rr = tr(8721),
      Nr = tr(38200),
      yr = tr(8928),
      qr = tr(8069),
      Br = tr(9181),
      ar = tr(38203),
      er = tr(38210),
      Zr = tr(9208),
      vr = tr(38213),
      wr = tr(38217),
      xr = tr(388);
    const jr = {
        redTeam: Kr.d,
        blueTeam: er.e,
        greenTeam: wr.f,
        yellowTeam: Zr.i,
        cyanTeam: kr.d,
        whiteTeam: qr.faPlus,
        pinkTeam: Rr.e,
        grayTeam: Nr.g,
        blackTeam: ar.e,
        orangeTeam: vr.i,
        lilacTeam: Cr.c,
        purpleTeam: yr.g,
        magentaTeam: br.f,
        brownTeam: pr.d,
        limeTeam: sr.faBolt,
        lightGrayTeam: Sr.e,
        lightBlueTeam: Br.f
      },
      gr = Object.fromEntries(Object.values(jr).map((rr => [cr(rr), rr])));

    function cr(rr) {
      return `team-${rr.iconName}`
    }
    const lr = new Map;
    for (const [Fr, ir] of Object.entries(jr)) {
      const rr = cr(ir),
        Lr = xr.P[Fr];
      Lr && lr.set(Lr.toLowerCase(), {
        icon: rr,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let fr = !1;
    const ur = new Set;

    function Hr(rr) {
      if (rr !== fr) {
        fr = rr;
        for (const rr of ur) rr()
      }
    }

    function Er(rr) {
      var Lr;
      return "string" === typeof rr && fr && null !== (Lr = lr.get(rr.toLowerCase())) && void 0 !== Lr ? Lr : null
    }

    function Yr(rr) {
      return ur.add(rr), () => {
        ur.delete(rr)
      }
    }
  },
  38154: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      f: () => Cr
    });
    var pr = tr(9279);

    function sr(rr) {
      const [Lr, tr, , , pr] = rr.icon;
      return {
        width: Lr,
        height: tr,
        path: "string" === typeof pr ? pr : pr.join(" ")
      }
    }
    const Kr = new Map([
      ["trophy", sr(pr.d)]
    ]);

    function Cr(rr) {
      var Lr;
      return null !== (Lr = Kr.get(rr)) && void 0 !== Lr ? Lr : null
    }
  },
  10293: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      f: () => Cr,
      h: () => br,
      j: () => kr
    });
    var pr = tr(33);
    const sr = "touchSprintChanged";
    let Kr = !0;

    function Cr() {
      return Kr
    }

    function br(rr) {
      rr !== Kr && (Kr = rr, pr.l.qN(sr, rr))
    }

    function kr(rr, Lr) {
      return null !== rr && null !== Lr && rr > Lr
    }
  },
  38235: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => kr,
      h: () => br,
      k: () => Sr
    });
    var pr = tr(2252);
    let sr = null,
      Kr = 0;
    const Cr = new Set;

    function br() {
      return sr
    }

    function kr() {
      return Kr
    }

    function Sr(rr) {
      sr = rr, Kr++, (0, pr.e)();
      for (const Lr of Cr) Lr()
    }

    function Rr(rr) {
      Cr.add(rr)
    }
  },
  38242: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => br
    });
    var pr = tr(38248);
    let sr = null,
      Kr = null;

    function Cr() {
      return sr ??= tr.e(78).then((() => tr(43802))).catch((rr => {
        throw sr = null, rr
      })), sr
    }

    function br() {
      return Kr ??= Promise.all([Cr(), (0, pr.g)()]).then((rr => {
        let [Lr] = rr;
        return Lr
      }), (rr => {
        throw Kr = null, rr
      })), Kr
    }
  },
  38156: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => jr
    });
    var pr = tr(5598),
      sr = tr(1407),
      Kr = tr(655),
      Cr = tr(2361),
      br = tr(38162),
      kr = tr(38150);
    const Sr = 10,
      Rr = 3,
      Nr = 3,
      yr = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      qr = 64,
      Br = 69;

    function ar(rr) {
      return "object" !== typeof rr || null === rr || Array.isArray(rr) ? void 0 : rr
    }
    const er = new Set(pr.e);

    function Zr(rr, Lr) {
      return "string" === typeof rr ? (0, kr.r)(rr, Lr) : Lr
    }

    function vr(rr) {
      return Zr(rr.width, Rr)
    }

    function wr(rr, Lr) {
      var tr;
      const pr = null !== (tr = rr.applyTo) && void 0 !== tr ? tr : "both";
      return "both" === pr || pr === Lr
    }

    function xr(rr) {
      const Lr = vr(rr);
      return "glow" === rr.style ? Lr * Nr : Math.ceil(Lr / 2) + 1
    }

    function jr(rr, Lr, tr) {
      var pr, Rr;
      const jr = null !== (pr = ar(rr.info)) && void 0 !== pr ? pr : {},
        gr = "string" === typeof rr.name ? rr.name : "",
        cr = jr.subtitle;
      if (Array.isArray(jr.content) && 0 === jr.content.length && !(Array.isArray(cr) && cr.length > 0)) return null;
      const lr = "number" === typeof rr.hideNameSeed ? rr.hideNameSeed : null,
        fr = "" === gr || !0 === rr.mesh ? gr : (0, sr.c)(gr, !tr.canSeeRealPlayerNames, lr);
      if (!fr && !jr.content) return null;
      const ur = "string" === typeof rr.colour ? rr.colour : "default",
        Hr = Object.hasOwn(Kr.z, ur) ? Kr.z[ur] : void 0,
        Er = jr.content ? (0, kr.h)(jr.content, kr.d.DEFAULT_FONT_SIZE, tr, Hr) : [{
          kind: "text",
          text: fr,
          size: kr.d.DEFAULT_FONT_SIZE,
          colour: Hr
        }],
        Yr = [],
        Fr = "boolean" === typeof rr.player ? rr.player : Array.isArray(rr.ranks),
        ir = Fr ? (0, br.i)(jr.backgroundColor) : null;
      ir && Yr.push({
        kind: "rank",
        rank: ir
      });
      for (const sr of Array.isArray(rr.ranks) ? rr.ranks : []) {
        const rr = (0, kr.u)(sr);
        null !== rr && void 0 !== rr && rr.nameTag && rr.visible && Yr.push({
          kind: "rank",
          rank: rr
        })
      }
      Yr.push(...Er);
      const nr = Fr && "" !== gr ? tr.socialBadge(gr) : null;
      null !== nr && Yr.push({
        kind: "rank",
        rank: Cr.k[nr]
      }), "number" === typeof rr.gb && Yr.push({
        kind: "text",
        text: ` ${rr.gb}m`,
        size: kr.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Dr = cr ? (0, kr.h)(cr, kr.d.DEFAULT_SUBTITLE_FONT_SIZE, tr) : null,
        Tr = "string" === typeof jr.backgroundColor ? jr.backgroundColor : "#22283b",
        Jr = "string" === typeof jr.subtitleBackgroundColor ? jr.subtitleBackgroundColor : "#1a1e2d",
        Wr = ar(jr.healthbar),
        Pr = ar(jr.border),
        or = Array.isArray(rr.effects) ? rr.effects.filter((rr => "string" === typeof rr && er.has(rr))) : [],
        Or = "number" === typeof rr.health ? Math.max(0, Math.min(1, rr.health)) : null,
        Ar = (0, kr.e)(Yr, Lr, tr),
        dr = (0, kr.e)(null !== Dr && void 0 !== Dr ? Dr : [], Lr, tr),
        Ir = {
          width: kr.d.EFFECT_ICON_SIZE * or.length,
          height: or.length > 0 ? kr.d.EFFECT_ICON_SIZE : 0
        },
        Xr = Pr && wr(Pr, "nametag") ? xr(Pr) : 0,
        Mr = Zr(null === Wr || void 0 === Wr ? void 0 : Wr.height, Sr),
        hr = Pr && wr(Pr, "healthbar") ? xr(Pr) : 0,
        mr = "never" === (null !== (Rr = null === Wr || void 0 === Wr ? void 0 : Wr.display) && void 0 !== Rr ? Rr : "onDamage") ? 0 : Mr + hr,
        Gr = Math.max(Ir.height, Xr),
        Qr = Math.max(kr.d.VERTICAL_PADDING, mr, Xr);
      let Vr = Math.max(Ar.width, dr.width, Ir.width);
      if (Pr) {
        const rr = xr(Pr) + kr.d.HORIZONTAL_PADDING / 2;
        Vr = Math.max(Vr, Math.max(Ar.width, dr.width) + kr.d.HORIZONTAL_PADDING + 2 * rr)
      }
      const zr = Ar.height + dr.height + Gr + Qr,
        Ur = Ar.width + kr.d.HORIZONTAL_PADDING,
        rL = dr.width + kr.d.HORIZONTAL_PADDING,
        LL = Math.max(Ur, rL),
        tL = (Vr - LL) / 2,
        pL = Math.max(Ir.height, Xr);
      return {
        width: Vr,
        height: zr,
        draw: rr => {
          const Lr = [];
          if (rr.fillStyle = Tr, rr.fillRect(tL, pL, LL, Ar.height), (0, kr.o)(Yr, (Vr - Ur) / 2 + kr.d.HORIZONTAL_PADDING / 2, pL, Ar.height, rr, tr, Lr), Dr) {
            const pr = pL + Ar.height;
            rr.fillStyle = Jr, rr.fillRect(tL, pr, LL, dr.height), (0, kr.o)(Dr, (Vr - rL) / 2 + kr.d.HORIZONTAL_PADDING / 2, pr, dr.height, rr, tr, Lr)
          }
          let pr = null;
          if (null !== Or) {
            const Lr = zr - Mr - hr;
            null !== Wr && void 0 !== Wr && Wr.backgroundColour && (rr.fillStyle = Wr.backgroundColour, rr.fillRect(tL, Lr, LL, Mr)), rr.fillStyle = function(rr, Lr) {
              const tr = null === rr || void 0 === rr ? void 0 : rr.foregroundColour;
              if ("string" === typeof tr) return tr;
              const pr = [...Array.isArray(tr) && tr.length > 0 ? tr : yr].sort(((rr, Lr) => rr.healthFraction - Lr.healthFraction)),
                sr = pr.find((rr => Lr <= rr.healthFraction));
              return (null !== sr && void 0 !== sr ? sr : pr[pr.length - 1]).colour
            }(Wr, Or), rr.fillRect(tL, Lr, Math.round(LL * Or), Mr), pr = {
              x: tL,
              y: Lr,
              width: LL,
              height: Mr
            }
          }
          if (Pr) {
            const Lr = [];
            wr(Pr, "nametag") && Lr.push({
              x: tL,
              y: pL,
              width: LL,
              height: Ar.height + (Dr ? dr.height : 0)
            }), pr && wr(Pr, "healthbar") && Lr.push(pr), Lr.length > 0 && function(rr, Lr, tr) {
              const pr = vr(Lr),
                sr = pr / 2,
                Kr = rr => rr.width > 0 && rr.height > 0,
                Cr = tr.map((rr => ({
                  x: rr.x + sr,
                  y: rr.y + sr,
                  width: rr.width - pr,
                  height: rr.height - pr
                }))).filter(Kr);
              if (0 === Cr.length) return;
              const br = Lr => {
                const tr = Lr.filter(Kr);
                if (0 !== tr.length) {
                  rr.beginPath();
                  for (const Lr of tr) rr.rect(Lr.x, Lr.y, Lr.width, Lr.height);
                  rr.stroke()
                }
              };
              if (rr.save(), rr.strokeStyle = Lr.colour, rr.lineWidth = pr, rr.lineJoin = "round", "glow" === Lr.style) rr.shadowColor = Lr.colour, rr.shadowBlur = pr * Nr, br(Cr), br(Cr);
              else if ("double" === Lr.style) {
                br(Cr);
                const rr = pr + 2;
                br(Cr.map((Lr => ({
                  x: Lr.x + rr,
                  y: Lr.y + rr,
                  width: Lr.width - 2 * rr,
                  height: Lr.height - 2 * rr
                }))))
              } else br(Cr);
              rr.restore()
            }(rr, Pr, Lr)
          }(0, kr.i)(Lr, rr);
          for (let sr = 0; sr < or.length; sr++) {
            const Lr = tr.effectImage(or[sr]);
            Lr && (rr.imageSmoothingEnabled = !1, rr.drawImage(Lr, 5 + Br * sr, 5, qr, qr))
          }
        }
      }
    }
  },
  38150: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      e: () => jr,
      h: () => er,
      i: () => lr,
      k: () => cr,
      o: () => gr,
      r: () => yr,
      u: () => Br
    });
    var pr = tr(655),
      sr = tr(375),
      Kr = tr(2377),
      Cr = tr(38154);
    const br = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      kr = 41,
      Sr = br.DEFAULT_FONT_SIZE + br.VERTICAL_PADDING / 2;

    function Rr(rr) {
      return `bolder ${rr}px 'Jetbrains Mono'`
    }

    function Nr(rr) {
      return "object" === typeof rr && null !== rr
    }

    function yr(rr, Lr) {
      const tr = "number" === typeof rr ? rr : "string" === typeof rr ? Number(rr.replace("px", "")) : NaN;
      return Number.isFinite(tr) && tr > 0 ? tr : Lr
    }

    function qr(rr) {
      return Nr(rr) ? rr : void 0
    }

    function Br(rr) {
      const Lr = "number" === typeof rr ? pr.A[rr] : rr;
      return "string" === typeof Lr && Object.hasOwn(pr.n, Lr) ? pr.n[Lr] : void 0
    }

    function ar(rr, Lr) {
      return "string" === typeof rr ? rr : Nr(rr) ? "string" === typeof rr.translationKey ? Lr.translate(rr.translationKey, rr.params).map((rr => "string" === typeof rr ? rr : rr.icon)).join("") : "string" === typeof rr.entityName ? Lr.shownPlayerName(rr.entityName) : "" : void 0 === rr || null === rr ? "" : String(rr)
    }

    function er(rr, Lr, tr, pr) {
      if (!Array.isArray(rr)) return [];
      const Kr = [];
      for (const Sr of rr) {
        var Cr, kr;
        if (Nr(Sr) && "chatTag" in Sr) {
          Kr.push({
            kind: "rank",
            rank: Sr
          });
          continue
        }
        if (Nr(Sr) && "icon" in Sr && !("mainRGB" in Sr)) {
          const rr = qr(Sr.style);
          Kr.push({
            kind: "icon",
            icon: String(Sr.icon),
            size: yr(null === rr || void 0 === rr ? void 0 : rr.fontSize, br.DEFAULT_FONT_SIZE),
            colour: (0, sr.Tb)(rr)
          });
          continue
        }
        if (Nr(Sr) && (0, sr.ub)(Sr)) {
          Kr.push({
            kind: "text",
            text: "",
            size: Lr,
            colour: pr
          });
          continue
        }
        let rr, Rr;
        Nr(Sr) && (0, sr.tb)(Sr) ? (rr = tr.keyBindingText(String(Sr.action)), Rr = qr(Sr.style)) : Nr(Sr) && "str" in Sr ? (rr = Sr.str, Rr = qr(Sr.style)) : rr = Sr;
        const Br = yr(null === (Cr = Rr) || void 0 === Cr ? void 0 : Cr.fontSize, Lr),
          er = null !== (kr = (0, sr.Tb)(Rr)) && void 0 !== kr ? kr : pr;
        if (Nr(rr) && "string" === typeof rr.translationKey) {
          const Lr = tr.translate(rr.translationKey, rr.params);
          if (Lr.some((rr => "string" !== typeof rr))) {
            for (const rr of Lr) Kr.push("string" === typeof rr ? {
              kind: "text",
              text: rr,
              size: Br,
              colour: er
            } : {
              kind: "icon",
              icon: rr.icon,
              size: Br
            });
            continue
          }
        }
        Kr.push({
          kind: "text",
          text: ar(rr, tr),
          size: Br,
          colour: er
        })
      }
      return Kr
    }

    function Zr(rr) {
      return void 0 !== rr && "rank" !== rr.kind
    }

    function vr(rr, Lr) {
      const tr = Zr(rr),
        pr = Zr(Lr);
      return void 0 === rr && !pr || !tr && void 0 === Lr ? 0 : tr !== pr ? .5 * br.HORIZONTAL_PADDING : 0
    }

    function wr(rr) {
      return "rank" === rr.kind ? br.DEFAULT_FONT_SIZE : rr.size
    }

    function xr(rr, Lr, tr) {
      return "icon" === rr.kind ? rr.size : "rank" === rr.kind ? rr.rank.icon === pr.t ? Sr * Kr.d : function(rr, Lr) {
        const tr = Lr.rankIcon(rr.rank.icon);
        return tr ? kr * (tr.width / tr.height) : kr
      }(rr, tr) + br.HORIZONTAL_PADDING : (tr.glyphsShown(rr.text), Lr.font = Rr(rr.size), Lr.measureText(rr.text).width)
    }

    function jr(rr, Lr, tr) {
      if (0 === rr.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let pr = 0;
      for (const Cr of rr) pr = Math.max(pr, wr(Cr));
      const sr = [];
      let Kr = vr(void 0, rr[0]);
      for (let Cr = 0; Cr < rr.length; Cr++) {
        const pr = Kr;
        Kr += xr(rr[Cr], Lr, tr), Kr += vr(rr[Cr], rr[Cr + 1]), sr.push({
          x: pr,
          width: Kr - pr
        })
      }
      return {
        width: Kr,
        height: pr + br.VERTICAL_PADDING,
        sizes: sr
      }
    }

    function gr(rr, Lr, tr, pr, sr, Kr, Cr) {
      Lr += vr(void 0, rr[0]);
      for (let br = 0; br < rr.length; br++) {
        const kr = cr(rr[br], Lr, tr, pr, sr, Kr, Cr);
        Lr += 0 === kr ? 0 : kr + vr(rr[br], rr[br + 1])
      }
    }

    function cr(rr, Lr, tr, sr, Nr, yr, qr, Br) {
      var ar;
      if ("icon" === rr.kind) {
        const pr = (0, Cr.f)(rr.icon);
        var er;
        if (pr) return function(rr, Lr, tr, pr, sr, Kr) {
          const Cr = pr / Math.max(rr.width, rr.height);
          fr(Kr, new Path2D(rr.path), Lr + (pr - rr.width * Cr) / 2, tr + (pr - rr.height * Cr) / 2, Cr, sr, "black")
        }(pr, Lr, tr + br.VERTICAL_PADDING / 2, rr.size, null !== (er = rr.colour) && void 0 !== er ? er : "white", Nr), rr.size;
        const sr = yr.iconImage(rr.icon);
        return sr && qr.push({
          image: sr,
          x: Lr,
          y: tr + br.VERTICAL_PADDING / 2,
          size: rr.size
        }), rr.size
      }
      if ("rank" === rr.kind) {
        const Cr = null !== Br && void 0 !== Br ? Br : xr(rr, Nr, yr);
        return function(rr, Lr, tr, sr, Cr, br, Rr) {
          var Nr, yr;
          const {
            rank: qr
          } = rr;
          if (qr.icon === pr.t) return void(0, Kr.g)(br, Lr, tr + (Cr - Sr) / 2, Sr);
          br.fillStyle = qr.mainRGB, br.fillRect(Lr, tr, sr, Cr);
          const Br = Rr.rankIcon(qr.icon);
          if (!Br) return;
          const ar = kr / Br.height,
            er = Lr + (sr - Br.width * ar) / 2,
            Zr = tr + (Cr - kr) / 2;
          fr(br, new Path2D(Br.path), er, Zr, ar, (null === (Nr = qr.nameTag) || void 0 === Nr ? void 0 : Nr.iconRGB) || "white", (null === (yr = qr.nameTag) || void 0 === yr ? void 0 : yr.iconShadowRGB) || "black")
        }(rr, Lr, tr, Cr, sr, Nr, yr), Cr
      }
      if (0 === rr.text.length) return 0;
      const Zr = Rr(rr.size);
      Nr.font = Zr;
      const vr = null !== Br && void 0 !== Br ? Br : Nr.measureText(rr.text).width;
      return function(rr, Lr, tr, pr, sr, Kr) {
        const Cr = br.TEXT_SHADOW_WIDTH;
        Kr.font = pr, Kr.fillStyle = "black";
        for (const br of [-1, 1])
          for (const pr of [-1, 1]) Kr.fillText(rr, Lr + Cr * br, tr + Cr * pr);
        Kr.fillStyle = sr, Kr.fillText(rr, Lr, tr)
      }(rr.text, Lr, tr + sr - br.VERTICAL_PADDING + 5, Zr, null !== (ar = rr.colour) && void 0 !== ar ? ar : "white", Nr), vr
    }

    function lr(rr, Lr) {
      for (const {
          image: tr,
          x: pr,
          y: sr,
          size: Kr
        }
        of rr) Lr.imageSmoothingEnabled = !1, Lr.drawImage(tr, pr, sr, Kr, Kr)
    }

    function fr(rr, Lr, tr, pr, sr, Kr, Cr) {
      const kr = br.TEXT_SHADOW_WIDTH;
      for (const br of [-1, 1])
        for (const Kr of [-1, 1]) ur(rr, Lr, tr + kr * br, pr + kr * Kr, sr, Cr);
      ur(rr, Lr, tr, pr, sr, Kr)
    }

    function ur(rr, Lr, tr, pr, sr, Kr) {
      rr.save(), rr.translate(tr, pr), rr.scale(sr, sr), rr.fillStyle = Kr, rr.fill(Lr), rr.restore()
    }
  },
  38232: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Qr,
      i: () => tL,
      j: () => Xr,
      n: () => hr,
      q: () => mr,
      t: () => Gr,
      v: () => KL,
      y: () => Mr,
      z: () => dr
    });
    var pr = tr(5598),
      sr = tr(5618),
      Kr = tr(35955),
      Cr = tr(4846),
      br = tr(4839),
      kr = tr(1571),
      Sr = tr(38138),
      Rr = tr(107),
      Nr = tr(1399),
      yr = tr(38162),
      qr = tr(38235),
      Br = tr(38242),
      ar = tr(9587),
      er = tr(9021),
      Zr = tr(9198),
      vr = tr(9290),
      wr = tr(9423),
      xr = tr(9444),
      jr = tr(9455),
      gr = tr(38154);
    const cr = {
        youtube: ar.f,
        "person-military-pointing": er.e,
        sparkle: Zr.e,
        user: vr.f,
        wifi: wr.faWifi,
        wrench: xr.h,
        zap: jr.h,
        ...yr.e
      },
      lr = new Map(Object.entries(cr).map((rr => {
        let [Lr, tr] = rr;
        return [Lr, (0, gr.b)(tr)]
      })));
    let fr = !1;
    const ur = new Set;
    var Hr = tr(38250);
    const Er = "Jetbrains Mono",
      Yr = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Fr = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function ir(rr) {
      return rr.split(",").map((rr => {
        const [Lr, tr = Lr] = rr.slice(2).split("-");
        return [parseInt(Lr, 16), parseInt(tr, 16)]
      }))
    }
    const nr = {
        latin: ir(Yr),
        rest: ir(Fr)
      },
      Dr = new RegExp(`[${nr.rest.map((rr=>{let[Lr,tr]=rr;return`\\u{${Lr.toString(16)}}-\\u{${tr.toString(16)}}`})).join("")}]`, "u");

    function Tr(rr) {
      return Lr => {
        console.warn(`[bloxd-wasm-client] the text font's ${rr} file did not load`, Lr)
      }
    }
    const Jr = 397,
      Wr = 1,
      Pr = {
        translate: rr => [rr],
        keyBindingText: rr => rr,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let or = null,
      Or = 0,
      Ar = "none";

    function dr() {
      return Or
    }
    const Ir = new Set;

    function Xr(rr) {
      return Ir.add(rr), () => {
        Ir.delete(rr)
      }
    }

    function Mr() {
      Or++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Ar = "all" : "none" === Ar && (Ar = "notBoards");
      for (const rr of Ir) rr()
    }(0, yr.l)((() => {
      Mr(!1)
    })), (0, kr.r)((() => {
      (function() {
        const rr = fr;
        return fr = !1, rr
      })() && Mr(!1)
    }));
    const hr = new class {
      constructor(rr) {
        this.loaded = rr, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Er, `url(${(0,Hr.d)()}) format("woff2")`, {
            unicodeRange: Yr
          }).load().then((rr => {
            document.fonts.add(rr), this.loaded()
          }), Tr("Latin"));
          const rr = new FontFace(Er, `url(${(0,Hr.g)()}) format("woff2")`, {
            unicodeRange: Fr,
            display: "swap"
          });
          document.fonts.add(rr), rr.loaded.then((() => {
            this.loaded()
          }), Tr("rest")), this.rest = rr, this.restWanted && rr.load()
        }
        return this.latin
      }
      loadRest() {
        var rr;
        this.restWanted || (this.restWanted = !0, null === (rr = this.rest) || void 0 === rr || rr.load())
      }
      async untilLoadedFor(rr) {
        await this.load(), this.loadFor(rr), await document.fonts.load(`16px '${Er}'`, rr).catch((Lr => {
          console.warn("[bloxd-wasm-client] the text font did not load for", rr, Lr)
        }))
      }
      loadFor(rr) {
        !this.restWanted && Dr.test(rr) && this.loadRest()
      }
    }(Mr);

    function mr(rr) {
      Object.assign(Pr, rr), Pr.loadsFontRest && hr.loadRest(), Mr(!1)
    }

    function Gr(rr) {
      rr !== or && (or = rr, Mr())
    }

    function Qr(rr) {
      if ("none" === Ar || null === rr) return;
      rr(Jr, "all" === Ar ? 0 : Wr, new Uint8Array(0)) && (Ar = "none")
    }
    const Vr = new Map,
      zr = new Map;

    function Ur(rr, Lr, tr) {
      var pr;
      const sr = tr ? `${rr}#${tr.join(",")}` : rr,
        Kr = Vr.get(sr);
      if (Kr) return Kr.image;
      const Cr = {
        image: null !== (pr = zr.get(sr)) && void 0 !== pr ? pr : null
      };
      return Vr.set(sr, Cr), Lr().then((async rr => {
        if (null === rr) return null;
        const Lr = new Image;
        Lr.crossOrigin = "anonymous", Lr.src = rr, await Lr.decode();
        const pr = await createImageBitmap(Lr);
        if (!tr) return pr;
        try {
          return function(rr, Lr) {
            let [tr, pr, sr] = Lr;
            const Kr = (0, Sr.g)(rr.width, rr.height),
              {
                canvas: Cr
              } = Kr;
            return Kr.drawImage(rr, 0, 0), Kr.globalCompositeOperation = "multiply", Kr.fillStyle = `rgb(${tr}, ${pr}, ${sr})`, Kr.fillRect(0, 0, Cr.width, Cr.height), Kr.globalCompositeOperation = "destination-in", Kr.drawImage(rr, 0, 0), Cr
          }(pr, tr)
        } finally {
          pr.close()
        }
      })).then((rr => {
        Vr.get(sr) === Cr && zr.delete(sr), rr !== Cr.image && (Cr.image = rr, Mr(!1))
      }), (Lr => {
        console.warn(`[bloxd-wasm-client] text icon ${rr} did not load`, Lr), Vr.get(sr) === Cr && (Vr.delete(sr), zr.delete(sr), null !== Cr.image && Mr(!1))
      })), Cr.image
    }(0, qr.d)((() => {
      zr.clear();
      for (const [rr, {
          image: Lr
        }] of Vr) null !== Lr && zr.set(rr, Lr);
      Vr.clear(), Mr(!1)
    }));
    const rL = new Set(pr.e),
      LL = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function tL() {
      (0, Br.e)().catch((() => {}))
    }

    function pL(rr) {
      return rL.has(rr) ? Ur(`icon:${rr}`, (async () => {
        var Lr, tr;
        return null !== (Lr = null === (tr = (0, qr.h)()) || void 0 === tr ? void 0 : tr.textureUrl(rr)) && void 0 !== Lr ? Lr : (await (0, Br.b)()).ingameIconUrl(rr)
      })) : null
    }
    let sL = "unasked";
    const KL = {
      get canSeeRealPlayerNames() {
        return Rr.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Rr.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return or
      },
      shownPlayerName: rr => (0, Nr.e)(rr, Pr.hiddenNames),
      translate: (rr, Lr) => {
        const tr = "object" === typeof Lr && null !== Lr ? Lr : void 0;
        return Pr.translate(rr, (0, Nr.i)(tr, Pr.hiddenNames))
      },
      keyBindingText: rr => Pr.keyBindingText(rr),
      socialBadge: rr => Pr.socialBadge(rr, Pr.hiddenNames),
      iconImage: function(rr) {
        if (rL.has(rr)) return pL(rr);
        if ("unasked" === sL && (sL = "loading", (0, br.f)().then((() => {
            sL = "in", Mr(!1)
          }), (rr => {
            sL = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", rr)
          }))), "in" !== sL) return null;
        const Lr = (0, Cr.c)(rr),
          tr = void 0 === Lr ? void 0 : (0, Kr.itemTypeNameOf)(Lr);
        if ("Gun" === tr) return null;
        const pr = (0, br.e)(rr),
          kr = void 0 !== tr && LL.has(tr);
        if (kr && void 0 === pr) return null;
        const Sr = void 0 !== Lr && "GrayscaleArmour" === (0, Kr.itemTypeOf)(Lr) || Object.hasOwn(sr.e, rr),
          Rr = null !== pr && void 0 !== pr ? pr : rr;
        return Ur(kr ? `block:${Rr}` : `item:${Rr}`, (async () => {
          var rr, Lr;
          const tr = (0, qr.h)(),
            pr = await (0, Br.e)();
          return null !== (rr = null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.textureUrl(Rr)) && void 0 !== Lr ? Lr : pr.itemSpriteUrl(Rr)) && void 0 !== rr ? rr : kr ? null : pr.notFoundUrl()
        }), Sr ? (0, sr.g)(rr) : void 0)
      },
      effectImage: pL,
      rankIcon: function(rr) {
        const Lr = lr.get(rr);
        if (Lr) return Lr;
        const tr = (0, kr.e)(rr, (0, kr.g)(rr));
        if (!tr) return (0, kr.f)("brands") && (0, kr.f)("solid") ? ur.has(rr) || (ur.add(rr), console.warn(`[bloxd-wasm-client] unknown rank icon "${rr}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : fr = !0, null;
        const pr = (0, gr.b)(tr);
        return lr.set(rr, pr), pr
      },
      glyphsShown: rr => {
        hr.loadFor(rr)
      }
    }
  },
  38250: (rr, Lr, tr) => {
    function pr() {
      return tr(38254)
    }

    function sr() {
      return tr(38259)
    }

    function Kr(rr) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
    }
    tr.d(Lr, {
      b: () => Kr,
      d: () => pr,
      g: () => sr
    })
  },
  43730: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => dr,
      i: () => wr,
      k: () => Qr
    });
    var pr = tr(43050),
      sr = tr(43736),
      Kr = tr(43779),
      Cr = tr(43740),
      br = tr(40057),
      kr = tr(40065),
      Sr = tr(40070),
      Rr = tr(40075),
      Nr = tr(39519),
      yr = tr(39474),
      qr = tr(39483),
      Br = tr(43747),
      ar = tr(39439),
      er = tr(39457),
      Zr = tr(39423);

    function vr(rr, Lr) {
      return Object.assign((function(rr, tr, pr, sr) {
        return Lr(this.featureState, rr, tr, pr, sr)
      }), {
        xN: rr
      })
    }

    function wr(rr) {
      const Lr = class extends Br.d {
          constructor(Lr, tr) {
            const pr = (0, er.db)(Lr),
              sr = pr && (0, er.B)(pr, rr.name);
            for (var Kr = arguments.length, Cr = new Array(Kr > 2 ? Kr - 2 : 0), br = 2; br < Kr; br++) Cr[br - 2] = arguments[br];
            super(Lr, rr.name, rr.priority, sr ? sr.defines : rr.defines(...Cr), !1), this.featureState = void 0, this.featureState = tr, this._pluginManager._addPlugin(this), this._enable(!0), (0, er.E)(this._material, rr, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return rr.className
          }
          isCompatible(rr) {
            return rr === Zr.d.GLSL || rr === Zr.d.WGSL
          }
        },
        tr = (0, ar.i)(rr);
      for (const [pr, sr] of Object.entries(ar.d)) {
        const Kr = rr[pr];
        if (Kr) {
          const rr = tr[pr];
          Object.defineProperty(Lr.prototype, sr, {
            value: vr(Kr, rr),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Lr
    }
    class xr extends(wr(br.c)) {}
    var jr = tr(42601),
      gr = tr(43750),
      cr = tr(43759);

    function lr(rr, Lr, tr) {
      return (0, cr.i)(tr, Lr.urls, (() => async function(rr, Lr, tr) {
        const {
          width: pr
        } = rr[0].getSize(), sr = rr.map(((rr, tr) => {
          var sr;
          const Kr = Math.round(rr.getSize().height / pr),
            Cr = null === Lr || void 0 === Lr ? void 0 : Lr[tr];
          return {
            pixels: Cr && Cr.byteLength === pr * pr * Kr * 4 ? Cr : null !== (sr = fr.get(rr.getInternalTexture())) && void 0 !== sr ? sr : rr._readPixelsSync(),
            layers: Kr
          }
        })), Kr = Math.min(tr.zB().getCaps().texture2DArrayMaxLayerCount, 256), br = (0, cr.e)(sr, pr, Kr).map((rr => {
          let {
            pixels: Lr,
            layers: sr
          } = rr;
          return {
            atlas: new gr.e(Lr, pr, pr, sr, jr.e.TEXTUREFORMAT_RGBA, tr, !0, !1, Cr.b.NEAREST_NEAREST_MIPLINEAR),
            layers: sr
          }
        }));
        return rr.forEach(((rr, Lr) => {
          const pr = rr.getInternalTexture();
          fr.has(pr) || (! function(rr, Lr) {
            const tr = Lr.createRawTexture(new Uint8Array(4), 1, 1, jr.e.TEXTUREFORMAT_RGBA, !1, !1, Cr.b.NEAREST_SAMPLINGMODE);
            rr._hardwareTexture.release(), Lr.unbindAllTextures(), tr._swapAndDie(rr, !1)
          }(pr, tr.zB()), fr.set(pr, sr[Lr].pixels))
        })), br
      }(rr, Lr.pixels, tr)))
    }
    const fr = new WeakMap;
    var ur = tr(40080);
    class Hr extends(wr(kr.i)) {
      constructor(rr, Lr) {
        super(rr, Lr), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Lr.textures.map((rr => rr.mirror)), Lr.useWebGL2 && !Lr.imagesPerAtlas.length && Lr.textureAtlases.splice(0, Lr.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((rr, Lr) => {
          rr.onLoadObservable.add((rr => {
            this.setTextureArrayData(rr, Lr).catch((rr => {
              console.error(`Failed to build the texture arrays, at atlas ${Lr}`, rr)
            }))
          }))
        })), (0, ur.h)(Lr, rr.shaderLanguage)
      }
      async setTextureArrayData(rr, Lr) {
        const tr = this.featureState,
          {
            width: pr,
            height: sr
          } = rr.getSize(),
          Kr = this._material.shaderLanguage;
        if (!tr.useWebGL2) return void(0, ur.e)(this._material, tr, Lr, pr, Math.round(sr / pr), Kr);
        if (this.loaded.add(Lr), this.loaded.size < this.mirrors.length) return;
        const Cr = await lr(this.mirrors, tr.sources, this._material.rM());
        (0, ur.d)(this._material, tr, Cr, pr, Kr)
      }
    }
    var Er = tr(43761),
      Yr = tr(43092),
      Fr = tr(39277),
      ir = tr(43767),
      nr = tr(43195),
      Dr = tr(43079),
      Tr = tr(43712),
      Jr = tr(39726),
      Wr = tr(43774);
    class Pr extends Er.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const or = {
      Mesh: ir.c,
      TransformNode: Tr.e,
      BN: Er.e,
      VertexBuffer: Er.f,
      BoundingInfo: Yr.b,
      ra: Fr.ra,
      ArenaBuffer: Pr,
      SubMesh: Dr.e,
      VertexData: nr.b,
      MirroredGeometry: Wr.d,
      meshFromArrays: Wr.h,
      plainMeshFromArrays: Wr.i
    };
    (0, Jr.i)(or);
    var Or = tr(39559);
    class Ar extends(wr(Rr.k)) {
      constructor(rr, Lr) {
        if (super(rr, Lr), rr instanceof pr.StandardMaterial && Lr.dirLightCount > 0) {
          const Lr = rr,
            tr = Lr._blockDirtyMechanism;
          Lr._blockDirtyMechanism = !0, rr.disableLighting = !0, Lr._blockDirtyMechanism = tr;
          const pr = (0, er.db)(rr);
          pr && (pr.disableLighting = !0, (0, er.bb)(pr))
        }(0, Or.i)(rr)
      }
      dispose(rr) {
        (0, Or.l)(this._material), super.dispose(rr)
      }
    }

    function dr(rr, Lr) {
      if (!(Lr instanceof pr.StandardMaterial) || Lr.specularTexture) return;
      const {
        r: tr,
        g: sr,
        b: Kr
      } = Lr.specularColor;
      0 === tr && 0 === sr && 0 === Kr && (rr.SPECULARTERM = !1)
    }(0, Rr.g)({
      disableUnusedSpecularTerm: dr
    });
    var Ir = tr(39492),
      Xr = tr(39742);
    const Mr = new RegExp(`^#define ${Sr.c}\\s*$`, "m");
    class hr extends(wr(Sr.h)) {
      constructor(rr, Lr) {
        super(rr, Lr), this.oB = !1, Lr.ditherOnlyWhileFading && (Xr.d.add(rr), this.prewarmDitherTwins(rr))
      }
      prewarmDitherTwins(rr) {
        const Lr = new WeakSet;
        rr.onEffectCreatedObservable.add((tr => {
          let {
            effect: pr,
            subMesh: sr
          } = tr;
          if (this.featureState.prewarmingDither || Lr.has(pr)) return;
          Lr.add(pr);
          const Kr = null === sr || void 0 === sr ? void 0 : sr.getMesh();
          Kr && !Mr.test(pr.defines) && rr.rM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Kr) || Lr.delete(pr)
          }))
        }))
      }
      prewarmDither(rr) {
        if (this.oB || rr.fn()) return !1;
        const Lr = new Dr.e(0, 0, 0, 0, 0, rr, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(rr, Lr)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Lr.effect
      }
      dispose(rr) {
        this.oB = !0, super.dispose(rr)
      }
    }
    class mr extends(wr(Nr.b)) {}
    const Gr = new Map;

    function Qr(rr, Lr) {
      Gr.set(rr, Lr)
    }
    Qr(br.c, xr), Qr(kr.i, Hr), Qr(Sr.h, hr), Qr(Rr.k, Ar), Qr(Nr.b, mr), (0, yr.e)({
      create: (rr, Lr) => {
        const tr = new pr.StandardMaterial(rr.name, Lr);
        return (0, Ir.l)(rr, tr), tr.detailMap._pluginDefineNames
      },
      write: (rr, Lr, tr) => {
        (0, Ir.P)(rr.mirror, Lr, tr)
      },
      addFeature: (rr, Lr, tr) => {
        const pr = Gr.get(Lr.feature);
        if (!pr) throw new Error(`${Lr.feature.name} has no plugin class (registerPluginClass)`);
        new pr(rr.mirror, Lr.state, ...tr)
      },
      texture: (rr, Lr, tr) => {
        let {
          url: pr,
          noMipmap: sr,
          invertY: Kr,
          samplingMode: br,
          data: kr,
          sets: Sr
        } = tr;
        if (!kr) {
          const tr = new Cr.b(pr, Lr, sr, Kr, br);
          return Object.assign(tr, Sr), void(0, qr.G)(rr, tr)
        }
        const Rr = {},
          Nr = new Promise(((rr, Lr) => {
            Rr.onLoad = rr, Rr.onError = (rr, tr) => {
              Lr(new Error(`${kr.context}: ${(null===tr||void 0===tr?void 0:tr.message)||rr||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: yr,
            bytes: Br,
            label: ar
          } = kr,
          er = {
            noMipmap: sr,
            invertY: !1,
            samplingMode: br,
            ...Rr,
            mimeType: yr,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Zr = new Cr.b(null, Lr, er);
        Ir.p.set(Zr, Nr), Object.assign(Zr, Sr), Zr.updateURL(pr, Br);
        const vr = Zr.getInternalTexture();
        vr && (vr.label = ar), rr.uvSet = Zr.coordinatesIndex, rr.matrix.set((0, Ir.G)(Zr)), (0, qr.G)(rr, Zr)
      },
      cube: (rr, Lr, tr) => {
        let {
          rootUrl: pr,
          files: Kr,
          noMipmap: br,
          luminance: kr
        } = tr;
        const {
          samplingMode: Sr
        } = rr.sampler, Rr = Sr === (0, qr.w)(br) ? null : () => {
          (0, Ir.F)(Nr, Sr)
        }, Nr = new sr.b(pr, Lr, null, br, Kr, Rr, null, (0, qr.s)(kr));
        Nr.coordinatesMode = Cr.b.SKYBOX_MODE, (0, qr.G)(rr, Nr)
      },
      canvas: (rr, Lr, tr) => {
        let {
          width: pr,
          height: sr,
          mipmaps: br,
          samplingMode: kr,
          hasAlpha: Sr = !1,
          wrap: Rr = Cr.b.CLAMP_ADDRESSMODE
        } = tr;
        const Nr = new Kr.b(Lr, {
          width: pr,
          height: sr
        }, rr, br, kr);
        Nr.hasAlpha = Sr, Nr.wrapU = Rr, Nr.wrapV = Rr;
        const yr = (0, Ir.u)(Nr);
        return (0, Ir.x)(yr, Nr), yr
      }
    })
  },
  43774: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      h: () => Nr,
      i: () => yr
    });
    var pr = tr(43761),
      sr = tr(42830),
      Kr = tr(43092),
      Cr = tr(43197),
      br = tr(43767),
      kr = tr(43195),
      Sr = tr(39610);
    class Rr extends Cr.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (rr, Lr) => {
          this.releaseUnlessInstanced(Lr)
        }, this.onLinked = null
      }
      link(rr) {
        var Lr;
        (0, Sr.r)(rr), this.model = rr, null === (Lr = this.onLinked) || void 0 === Lr || Lr.call(this, rr)
      }
      relink() {
        this.release();
        const rr = [];
        for (const sr of Object.values(this._vertexBuffers))
          if (!sr.getIsInstanced()) {
            const {
              byteOffset: Lr,
              byteStride: tr,
              type: pr,
              normalized: Kr
            } = sr;
            rr.push({
              kind: sr.getKind(),
              data: sr.getData(),
              offset: Lr,
              stride: tr,
              components: sr.getSize(),
              glType: pr,
              isNormalized: Kr
            })
          } const Lr = this._indices.length ? this._indices : null,
          {
            minimum: tr,
            maximum: pr
          } = this.extend;
        this.link(new Sr.i(rr, Lr, this.getTotalVertices(), new Float64Array(tr.VKr()), new Float64Array(pr.VKr())))
      }
      copy(rr) {
        if (!this.model) return super.copy(rr);
        const Lr = new Rr(rr, this.rM()),
          tr = this.zKr(void 0, !0);
        tr && Lr.setIndices(tr);
        let Cr = !1;
        for (const Kr in this._vertexBuffers) {
          const rr = this._vertexBuffers[Kr],
            tr = rr.getData();
          if (!tr) continue;
          const br = rr.getSize(),
            {
              type: kr,
              byteOffset: Sr,
              byteStride: Rr,
              normalized: Nr
            } = rr;
          Cr ||= rr.isUpdatable();
          const yr = rr.getIsInstanced() ? (tr instanceof Array ? 4 * tr.length : tr.byteLength) / Rr : this.getTotalVertices(),
            qr = (0, sr.v)(tr, br, kr, Sr, Rr, yr, !0),
            Br = {
              updatable: rr.isUpdatable(),
              stride: br,
              type: kr,
              normalized: Nr,
              takeBufferOwnership: !0,
              instanced: rr.getIsInstanced()
            };
          Lr.setVerticesBuffer(new pr.f(this.zB(), qr, Kr, Br), yr)
        }
        return Lr._updatable = Cr, Lr._boundingInfo = new Kr.b(this.extend.minimum, this.extend.maximum), Lr.relink(), Lr
      }
      static mergeMeshes(rr, Lr, tr, pr, sr, Kr) {
        const kr = rr[0].rM(),
          Sr = new br.c(rr[0].name + "_merged", kr),
          Nr = new Rr(Cr.b.RandomId(), kr, void 0, !1, Sr);
        try {
          if (!br.c.MergeMeshes(rr, Lr, tr, Sr, sr, Kr)) return Sr.dispose(), null
        } catch (yr) {
          throw Sr.dispose(), yr
        }
        return Nr.relink(), Sr
      }
      removeVerticesData(rr) {
        this.releaseUnlessInstanced(rr), super.removeVerticesData(rr)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(rr) {
        var Lr;
        rr && null !== (Lr = this.getVertexBuffer(rr)) && void 0 !== Lr && Lr.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Sr.B)(this.model), this.model = null)
      }
    }

    function Nr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new br.c(rr, tr);
      const sr = (0, Sr.n)(Lr),
        {
          positions: Kr,
          normals: Nr,
          uvs: yr,
          indices: qr,
          named: Br = {}
        } = Lr,
        ar = new kr.b;
      ar.positions = Kr, ar.normals = null !== Nr && void 0 !== Nr ? Nr : null, ar.uvs = null !== yr && void 0 !== yr ? yr : null, ar.indices = qr;
      const er = new Rr(Cr.b.RandomId(), tr, ar, !1, pr);
      for (const {
          kind: Cr,
          components: br
        }
        of sr.vertexAttributes) Cr in Br && pr.setVerticesData(Cr, Br[Cr], !1, br);
      return er.link(sr), pr
    }

    function yr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sr = new br.c(rr, tr),
        {
          positions: Kr,
          normals: Cr,
          uvs: Sr,
          indices: Rr
        } = Lr;
      return Object.assign(new kr.b, {
        positions: Kr,
        normals: Cr,
        uvs: Sr,
        indices: Rr
      }).applyToMesh(sr, pr), sr
    }
  },
  43759: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      const pr = Lr * Lr * 4,
        sr = rr[0].layers,
        Kr = sr * (rr.length - 1) + rr[rr.length - 1].layers,
        Cr = new Uint8Array(Kr * pr);
      rr.forEach(((Lr, tr) => {
        const Kr = tr + 1 < rr.length ? Math.min(Lr.layers, sr) : Lr.layers;
        Cr.set(new Uint8Array(Lr.pixels.buffer, Lr.pixels.byteOffset, Kr * pr), tr * sr * pr)
      }));
      const br = Math.max(1, Math.min(Kr, tr || Kr));
      if (br === Kr) return [{
        pixels: Cr,
        layers: Kr
      }];
      const kr = [];
      for (let Sr = 0; Sr < Kr; Sr += br) {
        const rr = Math.min(Kr, Sr + br);
        kr.push({
          pixels: Cr.slice(Sr * pr, rr * pr),
          layers: rr - Sr
        })
      }
      return kr
    }
    tr.d(Lr, {
      e: () => pr,
      i: () => Kr
    });
    const sr = new WeakMap;

    function Kr(rr, Lr, tr) {
      var pr, Kr;
      const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
      sr.set(rr, Cr);
      const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
      Cr.set(Lr[0], br);
      const kr = br.find((rr => rr.urls.length === Lr.length && rr.urls.every(((rr, tr) => rr === Lr[tr]))));
      if (kr) return kr.built;
      const Sr = {
        urls: [...Lr],
        built: tr()
      };
      return br.push(Sr), Sr.built.catch((() => {
        br.splice(br.indexOf(Sr), 1)
      })), Sr.built
    }
  },
  38254: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38259: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);