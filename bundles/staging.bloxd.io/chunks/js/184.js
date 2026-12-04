export const id = 184;
export const ids = [184];
export const modules = {
  10782: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      g: () => Fs,
      j: () => Xs,
      l: () => zs,
      n: () => vs,
      o: () => os
    });
    var Ps = qs(28),
      as = qs(2372),
      Ys = qs(1755),
      bs = qs(1740);
    const gs = ss => {
        var Ms, qs;
        return (0, bs.n)() && null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getGlyphForNoaAction(ss)) && void 0 !== Ms ? Ms : null
      },
      vs = "controllerGlyph:",
      Fs = ss => {
        var Ms, qs;
        return null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getPadGlyphIconName(ss)) && void 0 !== Ms ? Ms : `${vs}xbox/${ss}`
      },
      zs = ss => ss.startsWith(vs),
      Xs = ss => {
        var Ms, qs;
        return zs(ss) && null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getPadGlyphIconUrl(ss)) && void 0 !== Ms ? Ms : null
      },
      ds = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bs.e, as.f, as.c],
      os = ss => {
        const Ms = ds.map((Ms => Ps.l.subscribe(Ms, ss)));
        return () => {
          for (const ss of Ms) Ps.l.unsubscribe(ss)
        }
      }
  },
  44594: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => os,
      f: () => Fs,
      j: () => Xs,
      m: () => zs,
      n: () => ds
    });
    var Ps = qs(422),
      as = qs(3482),
      Ys = qs(40156),
      bs = qs(40537);
    class gs {
      constructor(ss, Ms) {
        this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => Ms.get(ss)))
      }
      write(ss) {
        this.pose.pose(ss), (0, bs.p)(this.pose, this.nodes)
      }
    }

    function vs(ss) {
      ss.unfreezeWorldMatrix();
      for (const Ms of ss.getChildren()) vs(Ms)
    }
    async function Fs(ss, Ms, qs, Ps) {
      let {
        keepTransforms: as,
        backFaceCulling: bs
      } = Ps;
      const gs = await (0, Ys.i)(Ms, ss),
        Fs = (0, Ys.e)(null !== qs && void 0 !== qs ? qs : Ms, ss, void 0, bs);
      (0, Ys.m)(gs, Fs, {
        keepTransforms: as,
        backFaceCulling: bs,
        onProcessedMesh: Ms => {
          ss.Vbs(Ms, !1), Ms.isVisible = !1
        }
      });
      for (const Ys of gs.rootNodes) vs(Ys);
      return gs
    }

    function zs(ss, Ms) {
      for (const qs of [ss, ...ss.getChildMeshes()]) "isVisible" in qs && (qs.isVisible = Ms)
    }

    function Xs(ss) {
      const Ms = new Map;
      for (const qs of ss.getNodes()) Ms.set(qs.name, qs);
      return Ms
    }

    function ds(ss, Ms, qs, Ps) {
      zs(ss, !0), (0, Ys.q)(ss, Ms.overlayColour), qs.attachTransformNode(ss, Ps, qs.getNamedNode(Ps, Ms.destNode))
    }
    class os {
      constructor(ss, Ms, qs) {
        this.mO = ss, this.thinInstMgr = Ms, this.mN = qs, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ss, Ms, qs) {
        const Ps = (0, Ys.f)(ss, Ms);
        return Ps in this.modelCache || (this.modelCache[Ps] = (async () => {
          try {
            const Ps = Xs(await Fs(this.mO, ss, Ms, {
                keepTransforms: void 0 !== qs,
                backFaceCulling: !1
              })),
              as = void 0 === qs ? null : (0, bs.k)(qs, (ss => {
                const Ms = Ps.get(ss);
                return Ms ? (0, bs.h)(Ms) : null
              }));
            return {
              nodesByName: Ps,
              bones: null === as ? null : new gs(as, Ps)
            }
          } catch (as) {
            throw delete this.modelCache[Ps], console.error(`Failed to load preview attachment ${Ps}:`, as), as
          }
        })()), this.modelCache[Ps]
      }
      async update(ss, Ms) {
        var qs;
        const {
          thinInstMgr: Ys,
          mN: bs
        } = this;
        this.cosmeticNames[ss] = Ms;
        const gs = this.attachmentsByType[ss];
        if (gs)
          for (const {
              mesh: as,
              destNode: Fs,
              bones: Xs
            }
            of gs) {
            null !== Xs && (0, Ps.rb)(this.shownBones, Xs), zs(as, !1);
            const ss = Ys.getNamedNode(bs, Fs);
            Ys.detachTransformNodeIfFound(as, bs, ss)
          }
        this.attachmentsByType[ss] = [];
        const vs = (0, as.k)(ss, Ms);
        if (null !== vs && void 0 !== vs && null !== (qs = vs.attachments) && void 0 !== qs && qs.length)
          for (const Ps of vs.attachments) {
            let qs;
            try {
              qs = await this.loadModel(Ps.modelGlb, Ps.texture, Ps.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ss] !== Ms) return;
            const as = qs.nodesByName.get(Ps.modelNode);
            as ? (ds(as, Ps, Ys, bs), this.attachmentsByType[ss].push({
              mesh: as,
              destNode: Ps.destNode,
              bones: qs.bones
            }), null !== qs.bones && this.shownBones.push(qs.bones)) : console.error(`Preview attachment node ${Ps.modelNode} not found in ${Ps.modelGlb}`)
          }
      }
      writePoses(ss) {
        for (const Ms of this.shownBones) Ms.write(ss)
      }
    }
  },
  44660: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      openCharacterPreview: () => SM
    });
    var Ps = qs(41149),
      as = qs(2779),
      Ys = qs(747),
      bs = qs(40142),
      gs = qs(3485),
      vs = qs(40131),
      Fs = qs(43349),
      zs = qs(43624),
      Xs = qs(44564),
      ds = qs(40063),
      os = qs(43774),
      Bs = qs(40192),
      Os = qs(43793),
      is = qs(44622),
      Ds = qs(40060),
      ts = qs(44594),
      Gs = qs(44585),
      Zs = qs(40260),
      Us = qs(41832),
      Qs = qs(40284),
      Ws = qs(42272),
      Es = qs(42279),
      cs = qs(42240),
      Ss = qs(4989),
      ps = qs(40537);
    const Hs = [0, 1, 0];
    class Ks {
      constructor(ss) {
        this.node = ss, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Ms of ss.getChildTransformNodes()) this.nodesByName.set(Ms.name, Ms), this.rests.set(Ms.name, (0, ps.h)(Ms))
      }
      play(ss, Ms) {
        const qs = this.clip(ss);
        qs && (qs.pose.pose(Ms), (0, ps.p)(qs.pose, qs.nodes))
      }
      clip(ss) {
        let Ms = this.clips.get(ss);
        if (void 0 === Ms) {
          const qs = (0, ps.k)(ss, (ss => {
            var Ms;
            return null !== (Ms = this.rests.get(ss)) && void 0 !== Ms ? Ms : null
          }));
          Ms = qs && {
            pose: qs,
            nodes: qs.boneNames.map((ss => this.nodesByName.get(ss)))
          }, this.clips.set(ss, Ms)
        }
        return Ms
      }
    }

    function ns(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new ds.uB(ss[0] * Ms, ss[1] * Ms, ss[2] * Ms)
    }
    class Is {
      constructor(ss, Ms) {
        this.mO = ss, this.scale = Ms, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ss) {
        var Ms;
        this.petName = ss, null === (Ms = this.shownPet) || void 0 === Ms || Ms.node.WU(!1), this.shownPet = null;
        const qs = (0, Qs.f)(ss);
        if (!qs) return;
        let Ps;
        try {
          Ps = await this.petNode(qs.model)
        } catch {
          return
        }
        this.petName === ss && (Ps.node.WU(!0), this.shownPet = Ps)
      }
      setAura(ss) {
        const Ms = (0, Qs.e)(ss);
        return ss === this.auraName && Ms === this.auraTuning || (this.auraName = ss, this.auraTuning = Ms, this.auraDrawn = this.showAura(ss, Ms)), this.auraDrawn
      }
      async showAura(ss, Ms) {
        var qs, Ps, as;
        const Ys = ++this.auraSeq;
        if (null === (qs = this.aura) || void 0 === qs || qs.dispose(!1), this.aura = null, !Ms) return;
        const bs = await (0, Us.i)().catch((Ms => (console.error(`Couldn't load the preview's particles for ${ss}:`, Ms), null)));
        if (!bs || Ys !== this.auraSeq) return;
        const {
          scale: gs
        } = this, {
          opts: vs,
          half: Fs
        } = (0, Es.e)(Ms), zs = bs(this.mO, `aura|${ss}`, vs.capacity), Xs = this.particleTexture(Ms.particles.texture);
        zs.texture = Xs, (0, cs.e)(zs, {
          ...vs,
          minSize: vs.minSize * gs,
          maxSize: vs.maxSize * gs,
          minEmitPower: vs.minEmitPower * gs,
          maxEmitPower: vs.maxEmitPower * gs,
          gravity: vs.gravity && [vs.gravity[0] * gs, vs.gravity[1] * gs, vs.gravity[2] * gs]
        }), zs.emitRate = vs.emitRate, zs.createBoxEmitter(ns(null !== (Ps = vs.dir1) && void 0 !== Ps ? Ps : Hs), ns(null !== (as = vs.dir2) && void 0 !== as ? as : Hs), ns(Fs, -gs), ns(Fs, gs));
        const [os, Bs, Os] = Ms.offset;
        zs.emitter = new ds.uB(os * gs, (Bs - 1) * gs, Os * gs), zs.start(), this.aura = zs;
        const is = Xs.mirror;
        is.isReady() || is.loadingError || await new Promise((Ms => {
          is.onLoadObservable.addOnce((() => {
            Ms()
          })), is.getInternalTexture().onErrorObservable.addOnce((qs => {
            let {
              message: Ps
            } = qs;
            console.error(`Preview aura ${ss}'s texture failed to load: ${Ps}`), Ms()
          }))
        }))
      }
      writePose(ss) {
        var Ms;
        if (!this.shownPet) return;
        const qs = (0, Qs.f)(this.petName),
          {
            scale: Ps
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, qs);
        const [as, Ys, bs] = qs.followOffset, {
          node: gs
        } = this.shownPet;
        gs.position.set(as * Ps, (Ys + (0, Ws.h)(qs, ss) - 1) * Ps, bs * Ps), gs.rotation.y = qs.yawOffset, gs.oX.lqs(qs.scale * Ps), null !== (Ms = qs.clips) && void 0 !== Ms && Ms.fly && this.shownPet.play(qs.clips.fly, ss)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ss, Ms) {
        var qs, Ps, as;
        const {
          node: Ys
        } = ss;
        Ys.position.lqs(0), Ys.rotation.y = Ms.yawOffset, Ys.oX.lqs(1);
        const bs = null !== (qs = null === (Ps = Ms.clips) || void 0 === Ps ? void 0 : Ps.perch) && void 0 !== qs ? qs : null === (as = Ms.clips) || void 0 === as ? void 0 : as.fly;
        bs && ss.play(bs, 0);
        const {
          min: gs,
          max: vs
        } = Ys.getHierarchyBoundingVectors(!0), Fs = 2 * this.scale / (vs.y - gs.y);
        Ys.oX.lqs(Fs), Ys.position.set(-(gs.x + vs.x) / 2 * Fs, -(gs.y + vs.y) / 2 * Fs, -(gs.z + vs.z) / 2 * Fs)
      }
      petNode(ss) {
        let Ms = this.petNodes.get(ss);
        return Ms || (Ms = (0, ts.f)(this.mO, ss, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Ms => {
          const qs = new Gs.d(`pet|${ss}`, this.mO);
          qs.WU(!1);
          for (const ss of Ms.rootNodes) ss.parent = qs, (0, ts.m)(ss, !0);
          return new Ks(qs)
        }), (Ms => {
          throw this.petNodes.delete(ss), console.error(`Failed to load preview pet ${ss}:`, Ms), Ms
        })), this.petNodes.set(ss, Ms)), Ms
      }
      particleTexture(ss) {
        let Ms = this.particleTextures.get(ss);
        return Ms || (Ms = (0, Zs.w)(this.mO, (0, Ss.c)(ss)), this.particleTextures.set(ss, Ms)), Ms
      }
    }
    var ks = qs(43943),
      xs = qs(43956),
      Ls = qs(43967);

    function Ts(ss) {
      const Ms = [],
        qs = [],
        Ps = [],
        as = [],
        Ys = void 0 !== ss.width ? ss.width : void 0 !== ss.size ? ss.size : 1,
        bs = void 0 !== ss.height ? ss.height : void 0 !== ss.size ? ss.size : 1,
        gs = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || xs.e.DEFAULTSIDE,
        vs = Ys / 2,
        Fs = bs / 2;
      qs.push(-vs, -Fs, 0), Ps.push(0, 0, -1), as.push(0, Ls.b ? 1 : 0), qs.push(vs, -Fs, 0), Ps.push(0, 0, -1), as.push(1, Ls.b ? 1 : 0), qs.push(vs, Fs, 0), Ps.push(0, 0, -1), as.push(1, Ls.b ? 0 : 1), qs.push(-vs, Fs, 0), Ps.push(0, 0, -1), as.push(0, Ls.b ? 0 : 1), Ms.push(0), Ms.push(1), Ms.push(2), Ms.push(0), Ms.push(2), Ms.push(3), xs.e._ComputeSides(gs, qs, Ms, Ps, as, ss.frontUVs, ss.backUVs);
      const zs = new xs.e;
      return zs.indices = Ms, zs.positions = qs, zs.normals = Ps, zs.uvs = as, zs
    }

    function ls(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ps = new ks.b(ss, qs);
      Ms.sideOrientation = ks.b._GetDefaultSideOrientation(Ms.sideOrientation), Ps._originalBuilderSideOrientation = Ms.sideOrientation;
      return Ts(Ms).applyToMesh(Ps, Ms.updatable), Ms.sourcePlane && (Ps.translate(Ms.sourcePlane.normal, -Ms.sourcePlane.d), Ps.setDirection(Ms.sourcePlane.normal.scale(-1))), Ps
    }
    let As = !1;
    As || (As = !0, xs.e.CreatePlane = Ts, ks.b.CreatePlane = (ss, Ms, qs, Ps, as) => ls(ss, {
      size: Ms,
      width: Ms,
      height: Ms,
      sideOrientation: as,
      updatable: Ps
    }, qs));
    var fs = qs(44655),
      Rs = qs(44644),
      ys = qs(38749),
      Cs = qs(38774),
      es = qs(38841),
      hs = qs(41961),
      Ns = qs(41983),
      us = qs(41964);
    class Vs {
      constructor(ss, Ms) {
        this.scale = Ms, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new fs.c("previewNametag", this.canvas, ss, !1, is.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const qs = new Os.StandardMaterial("previewNametag", ss);
        qs.diffuseTexture = this.texture, qs.useAlphaFromDiffuseTexture = !0, qs.emissiveColor = Bs.Color3.White(), qs.disableLighting = !0, this.plane = ls("previewNametag", {
          size: 1
        }, ss), this.plane.material = qs, this.plane.billboardMode = Rs.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = us.d, this.plane.MJ = !1, this.plane.WU(!1)
      }
      set(ss) {
        var Ms;
        if (ss !== this.shown) {
          if (this.shown = ss, null === (Ms = this.stopRedrawing) || void 0 === Ms || Ms.call(this), this.stopRedrawing = null, null === ss || void 0 === ss || !ss.name) return this.heightPx = 0, void this.plane.WU(!1);
          es.l.untilLoadedFor(ss.name).then((() => {
            this.shown === ss && (this.draw(ss), this.stopRedrawing = (0, es.h)((() => {
              this.draw(ss)
            })))
          }))
        }
      }
      update(ss, Ms) {
        if (0 === this.heightPx) return;
        const qs = -this.scale,
          Ps = Ns.c + Ms,
          as = Ps * this.scale + qs,
          Ys = ss.position,
          bs = Math.hypot(Ys.x, Ys.y - as, Ys.z) / this.scale,
          gs = 2 * bs * Math.tan(ss.fov / 2) * ss.hB().getAspectRatio(ss),
          vs = Math.min((0, Ns.f)(bs), .9 * gs / (hs.c.TEXT_PLANE_RATIO * this.widthPx)),
          Fs = vs * hs.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, qs + (Ps + .5 * Fs - .05) * this.scale, 0);
        const zs = vs * hs.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.oX.set(zs * this.widthPx, zs * this.heightPx, 1)
      }
      draw(ss) {
        const Ms = (0, ys.c)(this.canvas),
          qs = (0, Cs.d)({
            name: ss.name,
            ranks: ss.ranks,
            colour: ss.nameColour,
            mesh: !0
          }, Ms, es.r);
        if (null === qs) return this.heightPx = 0, void this.plane.WU(!1);
        this.texture.scaleTo(Math.ceil(2 * qs.width), Math.ceil(2 * qs.height)), Ms.scale(2, 2), qs.draw(Ms), this.texture.update(), this.widthPx = qs.width, this.heightPx = qs.height, this.plane.WU(!0)
      }
    }
    var ws = qs(110),
      rs = qs(42275);
    const ms = Ns.c - .05;
    class sM {
      constructor(ss, Ms, qs) {
        this.camera = ss, this.scale = Ms, this.pitch = qs, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ss, Ms) {
        this.worn.set(ss, Ms), this.raise()
      }
      setFits(ss) {
        this.fits = ss, this.raise()
      }
      orbit(ss) {
        this.raiseTo(0), ss(), this.raise()
      }
      raise() {
        let ss = 0;
        for (const [qs, Ps] of this.worn) {
          var Ms;
          ss = Math.max(ss, null !== (Ms = (0, ws.b)(rs.d[qs], Ps)) && void 0 !== Ms ? Ms : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ss / 64 + .1 - ms) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ss) {
        const {
          fov: Ms
        } = this.camera, qs = this.pitch, Ps = ss => Math.cos(qs) + Math.sin(qs) * Math.tan(qs - Math.PI / 2 + ss), as = (ss - this.applied) / (Ps(Ms / 2) - Ps(-Ms / 2));
        this.camera.radius += as, this.camera.target.y -= as * Ps(-Ms / 2), this.applied = ss
      }
    }
    var MM = qs(40150),
      qM = (qs(44601), qs(44018), qs(44606), qs(36505)),
      PM = qs(38730),
      aM = qs(44663);
    let YM, bM, gM, vM, FM, zM, XM, dM, oM, BM, OM, JM, iM;
    const DM = 8.33,
      tM = document.createElement("canvas");
    async function GM() {
      await new Promise((ss => {
        setTimeout((() => {
          ss()
        }), 100)
      }))
    }
    tM.classList.add("CharCustomisationPreviewCanvas");
    const ZM = {};

    function UM(ss, Ms) {
      if (!vM) return;
      const bs = (0, as.h)();
      if (bs.eT(!1), Ps.c.Player.meshApi.updatePlayerCosmetic(bs.iN, XM, ss, Ms, !0), JM.wear(ss, Ms), "cape" === ss)
        if (Ms === Ys.g) FM.WU(!1);
        else {
          FM.WU(!0);
          FM.material.diffuseTexture = new is.e(qs(41898)(`./cape_${Ms}.png`), FM.kN(), {
            invertY: !1,
            samplingMode: is.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === ss ? ZM.pet = BM.setPet(Ms) : "aura" === ss ? ZM.aura = BM.setAura(Ms) : ZM[ss] = oM.update(ss, Ms)
    }

    function QM(ss, Ms) {
      const [qs, Ps] = (0, PM.h)(ss, Ms, window.devicePixelRatio);
      YM.setSize(Math.max(qs, Math.floor(ss)), Math.max(Ps, Math.floor(Ms)))
    }
    let WM = 0;
    class EM {
      constructor(ss, Ms) {
        var qs;
        this.framing = Ms, this.ready = iM, this.dev = {
          canvas: () => tM,
          captureFrame: ss => (0, aM.e)((() => this.closed ? null : tM), (ss => {
            const Ms = gM.onAfterRenderObservable.addOnce(ss);
            return () => {
              gM.onAfterRenderObservable.remove(Ms)
            }
          }), ss),
          isolateHead(ss) {
            const Ms = zM.getNodeNames(XM);
            for (let qs = 0; qs < Ms.length; qs++) "HeadMesh" !== Ms[qs] && "__root__" !== Ms[qs] && "TorsoNode" !== Ms[qs] && zM.setNodeEnabled(XM, qs, !1);
            if (ss) {
              const ss = zM.getNamedNode(XM, "HeadMesh");
              zM.setNodeDisableColorWrite(XM, ss, !0, (ss => {
                const Ms = new Os.StandardMaterial(`${ss.name}_depthOnly`, ss.kN());
                return Ms.disableColorWrite = !0, Ms
              }))
            }
            zM.setPosition(XM, 0, -12, 0), OM.set(null), UM("pet", "pet_none"), UM("aura", "aura_none")
          },
          fitOutfit: ss => {
            JM.setFits(ss && "player" === this.framing)
          },
          isolatePet() {
            const ss = zM.getNodeNames(XM).length;
            for (let Ms = 0; Ms < ss; Ms++) zM.setNodeEnabled(XM, Ms, !1);
            FM.WU(!1), UM("aura", "aura_none"), OM.set(null), BM.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (qs = OM) || void 0 === qs || qs.set(null);
        const Ps = ss.getBoundingClientRect();
        QM(Ps.width, Ps.height), WM++, YM.stopRenderLoop(), YM.runRenderLoop((() => {
          var ss, Ms, qs, Ps;
          null === (ss = dM) || void 0 === ss || ss.render(YM.getDeltaTime());
          const as = performance.now() / 1e3;
          null === (Ms = oM) || void 0 === Ms || Ms.writePoses(as), null === (qs = BM) || void 0 === qs || qs.writePose(as), null === (Ps = OM) || void 0 === Ps || Ps.update(bM, JM.rise), gM.render()
        }))
      }
      isReady() {
        return !!vM
      }
      setCosmetic(ss, Ms) {
        UM(ss, Ms)
      }
      setNametag(ss) {
        var Ms;
        null === (Ms = OM) || void 0 === Ms || Ms.set(ss)
      }
      playEmote(ss) {
        if (!dM) return;
        if (!ss) return void dM.stopAnimation(vs.d.Emote);
        const Ms = (0, bs.c)((0, gs.d)(ss).animation);
        dM.startAnimation(Ms, vs.d.Emote, 0, gs.b)
      }
      async untilDrawn(ss) {
        if (await GM(), "cape" === ss && FM) {
          const ss = FM.material,
            Ms = null === ss || void 0 === ss ? void 0 : ss.diffuseTexture;
          Ms && !Ms.isReady() && (await new Promise((ss => {
            Ms.onLoadObservable.addOnce((() => {
              ss()
            }))
          })), await GM())
        }
        ZM[ss] && (await ZM[ss], await GM()), await gM.whenReadyAsync(), await new Promise((ss => {
          gM.onAfterRenderObservable.addOnce((() => {
            ss()
          }))
        }))
      }
      setOrbit(ss) {
        cM(ss)
      }
      resetCamera() {
        bM.inertialAlphaOffset = 0, bM.inertialBetaOffset = 0, bM.inertialRadiusOffset = 0, JM.setFits("player" === this.framing), cM(qM.c[this.framing])
      }
      resize(ss, Ms) {
        QM(ss, Ms)
      }
      close() {
        var ss;
        this.closed || (this.closed = !0, WM--, 0 === WM && (YM.stopRenderLoop(), null === (ss = OM) || void 0 === ss || ss.set(null)))
      }
    }

    function cM(ss) {
      let {
        yaw: Ms,
        pitch: qs,
        radius: Ps,
        target: as
      } = ss;
      JM.orbit((() => {
        bM.alpha = Ms, bM.beta = qs, Ps && (bM.radius = Ps), as && bM.target.set(as[0], as[1], as[2])
      }))
    }

    function SM(ss, Ms) {
      return ss.appendChild(tM), YM || function() {
        YM = new Fs.b(tM, !0, {
          preserveDrawingBuffer: !0
        });
        const ss = (0, as.h)();
        YM.wbs = ss.OX.engine.wbs, gM = new zs.e(YM), gM.clearColor = new Bs.c(0, 0, 0, 0), gM.ambientColor = new Bs.Color3(1, 1, 1), bM = new Xs.c("gi", 0, 0, 1, ds.uB.Zero(), gM), bM.attachControl(tM, !0), bM.panningSensibility = 0, JM = new sM(bM, DM, qM.c.player.pitch), iM = (0, Ps.t)("Player", gM, !0).then((Ms => {
          vM = Ms.meshApi, FM = Ms.capeMesh, zM = ss.OX.hN, XM = (0, Ps.l)("Player", DM, !0, !0), zM.setPosition(XM, 0, -DM, 0);
          const qs = zM.getNamedNode(XM, "BodyMesh");
          zM.attachTransformNode(FM, XM, qs), zM.set(XM, "aOpacity", 1), zM.Jm(XM, "aOpacity", 1), oM = new ts.e(gM, zM, XM), BM = new Is(gM, DM), OM = new Vs(gM, DM), dM = new Ds.AnimatorState, dM.Wd = ss, dM.thinInstMgr = zM, dM.mN = XM, dM.Pbs = zM.Gbs(XM, 0), dM.modelLifeformType = "Player", dM.nodeNameAliases = (0, MM.c)("Player").nodeNameAliases;
          const as = FM.mw().boundingBox;
          FM.position.y = ((24 - as.maximum.y + as.minimum.y) / 2 - 1 / 32) / DM, FM.position.z = -1 / DM, FM.rotationQuaternion = null;
          const Ys = Math.PI / 18,
            bs = as.maximum.y / DM;
          FM.rotation.x = Ys;
          const gs = Math.cos(Ys),
            vs = Math.sin(Ys);
          FM.position.y += bs * (1 - gs) + 0 * vs, FM.position.z -= bs * vs + 0 * (1 - gs);
          const Fs = new Os.StandardMaterial("capeMaterial", FM.kN());
          FM.material = Fs;
          const zs = new Bs.Color3(1, 1, 1);
          Fs.diffuseColor = new Bs.Color3, Fs.specularColor = new Bs.Color3, Fs.emissiveColor = new Bs.Color3, Fs.ambientColor = new Bs.Color3, zs.scaleToRef(.43, Fs.diffuseColor), zs.scaleToRef(1.75, Fs.ambientColor), Fs.freeze();
          const Xs = new os.c("light", new ds.uB(-.1, 1, -.3), gM);
          Xs.diffuse = new Bs.Color3(1, 1, 1), Xs.specular = new Bs.Color3(1, 1, 1), Xs.groundColor = new Bs.Color3(.5, .5, .5)
        }))
      }(), new EM(ss, Ms)
    }
  },
  44606: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CapeMaterialPlugin: () => Zs,
      HueTintMaterialPlugin: () => Us,
      LifeformMaterialPlugin: () => Qs,
      OverlayMaterialPlugin: () => Ws
    });
    var Ps = qs(44612),
      as = qs(41048);
    class Ys extends((0, Ps.e)(as.b)) {}(0, Ps.h)(as.b, Ys);
    var bs = qs(40318);
    class gs extends((0, Ps.e)(bs.i)) {}(0, Ps.h)(bs.i, gs);
    var vs = qs(40888);
    class Fs extends((0, Ps.e)(vs.c)) {}(0, Ps.h)(vs.c, Fs);
    var zs = qs(40341),
      Xs = qs(43793),
      ds = qs(40335);
    class os extends((0, Ps.e)(ds.i)) {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs), (0, zs.h)(ss)
      }
      dispose(ss) {
        (0, zs.i)(this._material), super.dispose(ss)
      }
    }(0, Ps.h)(ds.i, os), (0, ds.k)({
      disableUnusedSpecularTerm: Ps.c,
      isLightingDisabled: ss => ss instanceof Xs.StandardMaterial && ss.disableLighting
    });
    var Bs = qs(41795);
    class Os extends((0, Ps.e)(Bs.g)) {}(0, Ps.h)(Bs.g, Os);
    var is = qs(41895),
      Ds = qs(40202),
      ts = qs(41174),
      Gs = qs(40333);
    class Zs extends((0, Ps.e)(is.b)) {}(0, Ps.h)(is.b, Zs);
    class Us extends((0, Ps.e)(Ds.e)) {}(0, Ps.h)(Ds.e, Us);
    class Qs extends((0, Ps.e)(ts.k)) {}(0, Ps.h)(ts.k, Qs);
    class Ws extends((0, Ps.e)(Gs.e)) {}(0, Ps.h)(Gs.e, Ws)
  },
  36346: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(1578);

    function as() {
      var ss, Ms;
      return null !== (ss = null === (Ms = screen.orientation) || void 0 === Ms ? void 0 : Ms.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ys = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && as() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = as(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Ps.xO)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ss of this.resizers) ss()
          }
        }), 1e3)
      }
      heldSizer(ss) {
        let Ms = !1;
        return () => {
          if (Ms && this.isHeld()) return null;
          const qs = ss();
          return Ms ||= null !== qs, qs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  38749: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Ms).getContext("2d", qs);
      const Ps = document.createElement("canvas");
      return Ps.width = ss, Ps.height = Ms, Ps.getContext("2d", qs)
    }

    function as(ss, Ms) {
      return ss.getContext("2d", Ms)
    }
    qs.d(Ms, {
      c: () => as,
      d: () => Ps
    })
  },
  44663: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      return new Promise((Ps => {
        const as = setTimeout((() => {
            Ys(), Ps(null)
          }), qs),
          Ys = Ms((() => {
            clearTimeout(as);
            const Ms = ss();
            Ps(null === Ms ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const Ms = document.createElement("canvas");
              Ms.width = ss.width, Ms.height = ss.height;
              const qs = Ms.getContext("2d");
              return qs ? (qs.drawImage(ss, 0, 0), Ms) : null
            }(Ms))
          }))
      }))
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  38730: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      h: () => Ys
    });
    const Ps = 4e5,
      as = 2;

    function Ys(ss, Ms, qs) {
      let [Ys, bs] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Ms], gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ps, vs = Math.min(Number.isFinite(qs) && qs > 0 ? qs : 1, as);
      const Fs = Math.max(0, Ys, ss) * Math.max(0, bs, Ms) * vs * vs;
      return Fs > gs && (vs *= Math.sqrt(gs / Fs)), [Math.max(1, Math.floor(Math.max(0, ss) * vs)), Math.max(1, Math.floor(Math.max(0, Ms) * vs))]
    }
  },
  10833: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => bs,
      h: () => gs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = "touchSprintChanged";
    let Ys = !0;

    function bs() {
      return Ys
    }

    function gs(ss) {
      ss !== Ys && (Ys = ss, Ps.l.ez(as, ss))
    }

    function vs(ss, Ms) {
      return null !== ss && null !== Ms && ss > Ms
    }
  },
  38852: (ss, Ms, qs) => {
    function Ps() {
      return qs(38854)
    }

    function as() {
      return qs(38859)
    }

    function Ys(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    qs.d(Ms, {
      b: () => Ys,
      d: () => Ps,
      f: () => as
    })
  },
  44612: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Cs,
      e: () => Gs,
      h: () => rs
    });
    var Ps = qs(43793),
      as = qs(44620),
      Ys = qs(44655),
      bs = qs(44622),
      gs = qs(40862),
      vs = qs(40868),
      Fs = qs(40877),
      zs = qs(40880),
      Xs = qs(40296),
      ds = qs(40253),
      os = qs(40260),
      Bs = qs(44628),
      Os = qs(40229),
      is = qs(40248),
      Ds = qs(40215);

    function ts(ss, Ms) {
      return Object.assign((function(ss, qs, Ps, as) {
        return Ms(this.featureState, ss, qs, Ps, as)
      }), {
        jz: ss
      })
    }

    function Gs(ss) {
      const Ms = class extends Bs.b {
          constructor(Ms, qs) {
            const Ps = (0, is.eb)(Ms),
              as = Ps && (0, is.x)(Ps, ss.name);
            for (var Ys = arguments.length, bs = new Array(Ys > 2 ? Ys - 2 : 0), gs = 2; gs < Ys; gs++) bs[gs - 2] = arguments[gs];
            super(Ms, ss.name, ss.priority, as ? as.defines : ss.defines(...bs), !1), this.featureState = void 0, this.featureState = qs, this._pluginManager._addPlugin(this), this._enable(!0), (0, is.y)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ds.e.GLSL || ss === Ds.e.WGSL
          }
        },
        qs = (0, Os.f)(ss);
      for (const [Ps, as] of Object.entries(Os.b)) {
        const Ys = ss[Ps];
        if (Ys) {
          const ss = qs[Ps];
          Object.defineProperty(Ms.prototype, as, {
            value: ts(Ys, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Ms
    }
    class Zs extends(Gs(gs.b)) {}
    var Us = qs(43349),
      Qs = qs(44631),
      Ws = qs(44635);

    function Es(ss, Ms, qs) {
      return (0, Ws.h)(qs, Ms.urls, (() => async function(ss, Ms, qs) {
        const {
          width: Ps
        } = ss[0].getSize(), as = ss.map(((ss, qs) => {
          var as;
          const Ys = Math.round(ss.getSize().height / Ps),
            bs = null === Ms || void 0 === Ms ? void 0 : Ms[qs];
          return {
            pixels: bs && bs.byteLength === Ps * Ps * Ys * 4 ? bs : null !== (as = cs.get(ss.getInternalTexture())) && void 0 !== as ? as : ss._readPixelsSync(),
            layers: Ys
          }
        })), Ys = Math.min(qs.hB().getCaps().texture2DArrayMaxLayerCount, 256), gs = (0, Ws.d)(as, Ps, Ys).map((ss => {
          let {
            pixels: Ms,
            layers: as
          } = ss;
          return {
            atlas: new Qs.e(Ms, Ps, Ps, as, Us.b.TEXTUREFORMAT_RGBA, qs, !0, !1, bs.e.NEAREST_NEAREST_MIPLINEAR),
            layers: as
          }
        }));
        return ss.forEach(((ss, Ms) => {
          const Ps = ss.getInternalTexture();
          cs.has(Ps) || (! function(ss, Ms) {
            const qs = Ms.createRawTexture(new Uint8Array(4), 1, 1, Us.b.TEXTUREFORMAT_RGBA, !1, !1, bs.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Ms.unbindAllTextures(), qs._swapAndDie(ss, !1)
          }(Ps, qs.hB()), cs.set(Ps, as[Ms].pixels))
        })), gs
      }(ss, Ms.pixels, qs)))
    }
    const cs = new WeakMap;
    var Ss = qs(40883);
    class ps extends(Gs(vs.l)) {
      constructor(ss, Ms) {
        super(ss, Ms), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Ms.textures.map((ss => ss.mirror)), Ms.useWebGL2 && !Ms.imagesPerAtlas.length && Ms.textureAtlases.splice(0, Ms.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Ms) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Ms).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Ms}`, ss)
            }))
          }))
        })), (0, Ss.l)(Ms, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Ms) {
        const qs = this.featureState,
          {
            width: Ps,
            height: as
          } = ss.getSize(),
          Ys = this._material.shaderLanguage;
        if (!qs.useWebGL2) return void(0, Ss.g)(this._material, qs, Ms, Ps, Math.round(as / Ps), Ys);
        if (this.loaded.add(Ms), this.loaded.size < this.mirrors.length) return;
        const bs = await Es(this.mirrors, qs.sources, this._material.kN());
        (0, Ss.d)(this._material, qs, bs, Ps, Ys)
      }
    }
    var Hs = qs(44641),
      Ks = qs(43846),
      ns = qs(40063),
      Is = qs(44644),
      ks = qs(43956),
      xs = qs(43834),
      Ls = qs(44585),
      Ts = qs(40509),
      ls = qs(44650);
    class As extends Hs.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const fs = {
      Mesh: Is.e,
      TransformNode: Ls.d,
      hz: Hs.e,
      VertexBuffer: Hs.i,
      BoundingInfo: Ks.d,
      uB: ns.uB,
      ArenaBuffer: As,
      SubMesh: xs.c,
      VertexData: ks.e,
      MirroredGeometry: ls.d,
      meshFromArrays: ls.f,
      plainMeshFromArrays: ls.h
    };
    (0, Ts.h)(fs);
    var Rs = qs(40341);
    class ys extends(Gs(zs.i)) {
      constructor(ss, Ms) {
        if (super(ss, Ms), ss instanceof Ps.StandardMaterial && Ms.dirLightCount > 0) {
          const Ms = ss,
            qs = Ms._blockDirtyMechanism;
          Ms._blockDirtyMechanism = !0, ss.disableLighting = !0, Ms._blockDirtyMechanism = qs;
          const Ps = (0, is.eb)(ss);
          Ps && (Ps.disableLighting = !0, (0, is.bb)(Ps))
        }(0, Rs.h)(ss)
      }
      dispose(ss) {
        (0, Rs.i)(this._material), super.dispose(ss)
      }
    }

    function Cs(ss, Ms) {
      if (!(Ms instanceof Ps.StandardMaterial) || Ms.specularTexture) return;
      const {
        r: qs,
        g: as,
        b: Ys
      } = Ms.specularColor;
      0 === qs && 0 === as && 0 === Ys && (ss.SPECULARTERM = !1)
    }(0, zs.f)({
      disableUnusedSpecularTerm: Cs
    });
    var es = qs(40267),
      hs = qs(40519);
    const Ns = new RegExp(`^#define ${Fs.b}\\s*$`, "m");
    class us extends(Gs(Fs.i)) {
      constructor(ss, Ms) {
        super(ss, Ms), this.kB = !1, Ms.ditherOnlyWhileFading && (hs.c.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Ms = new WeakSet;
        ss.onEffectCreatedObservable.add((qs => {
          let {
            effect: Ps,
            subMesh: as
          } = qs;
          if (this.featureState.prewarmingDither || Ms.has(Ps)) return;
          Ms.add(Ps);
          const Ys = null === as || void 0 === as ? void 0 : as.getMesh();
          Ys && !Ns.test(Ps.defines) && ss.kN().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ys) || Ms.delete(Ps)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.kB || ss.WK()) return !1;
        const Ms = new xs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Ms)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Ms.effect
      }
      dispose(ss) {
        this.kB = !0, super.dispose(ss)
      }
    }
    class Vs extends(Gs(Xs.d)) {}
    const ws = new Map;

    function rs(ss, Ms) {
      ws.set(ss, Ms)
    }
    rs(gs.b, Zs), rs(vs.l, ps), rs(Fs.i, us), rs(zs.i, ys), rs(Xs.d, Vs), (0, ds.c)({
      create: (ss, Ms) => {
        const qs = new Ps.StandardMaterial(ss.name, Ms);
        return (0, es.s)(ss, qs), qs.detailMap._pluginDefineNames
      },
      write: (ss, Ms, qs) => {
        (0, es.P)(ss.mirror, Ms, qs)
      },
      addFeature: (ss, Ms, qs) => {
        const Ps = ws.get(Ms.feature);
        if (!Ps) throw new Error(`${Ms.feature.name} has no plugin class (registerPluginClass)`);
        new Ps(ss.mirror, Ms.state, ...qs)
      },
      texture: (ss, Ms, qs) => {
        let {
          url: Ps,
          noMipmap: as,
          invertY: Ys,
          samplingMode: gs,
          data: vs,
          sets: Fs
        } = qs;
        if (!vs) {
          const qs = new bs.e(Ps, Ms, as, Ys, gs);
          return Object.assign(qs, Fs), void(0, os.K)(ss, qs)
        }
        const zs = {},
          Xs = new Promise(((ss, Ms) => {
            zs.onLoad = ss, zs.onError = (ss, qs) => {
              Ms(new Error(`${vs.context}: ${(null===qs||void 0===qs?void 0:qs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ds,
            bytes: Bs,
            label: Os
          } = vs,
          is = {
            noMipmap: as,
            invertY: !1,
            samplingMode: gs,
            ...zs,
            mimeType: ds,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ds = new bs.e(null, Ms, is);
        es.u.set(Ds, Xs), Object.assign(Ds, Fs), Ds.updateURL(Ps, Bs);
        const ts = Ds.getInternalTexture();
        ts && (ts.label = Os), ss.uvSet = Ds.coordinatesIndex, ss.matrix.set((0, es.M)(Ds)), (0, os.K)(ss, Ds)
      },
      cube: (ss, Ms, qs) => {
        let {
          rootUrl: Ps,
          files: Ys,
          noMipmap: gs,
          luminance: vs
        } = qs;
        const {
          samplingMode: Fs
        } = ss.sampler, zs = Fs === (0, os.B)(gs) ? null : () => {
          (0, es.K)(Xs, Fs)
        }, Xs = new as.e(Ps, Ms, null, gs, Ys, zs, null, (0, os.A)(vs));
        Xs.coordinatesMode = bs.e.SKYBOX_MODE, (0, os.K)(ss, Xs)
      },
      canvas: (ss, Ms, qs) => {
        let {
          width: Ps,
          height: as,
          mipmaps: gs,
          samplingMode: vs,
          hasAlpha: Fs = !1,
          wrap: zs = bs.e.CLAMP_ADDRESSMODE
        } = qs;
        const Xs = new Ys.c(Ms, {
          width: Ps,
          height: as
        }, ss, gs, vs);
        Xs.hasAlpha = Fs, Xs.wrapU = zs, Xs.wrapV = zs;
        const ds = (0, es.z)(Xs);
        return (0, es.A)(ds, Xs), ds
      }
    })
  },
  44650: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      f: () => Xs,
      h: () => ds
    });
    var Ps = qs(44641),
      as = qs(43604),
      Ys = qs(43846),
      bs = qs(43961),
      gs = qs(44644),
      vs = qs(43956),
      Fs = qs(40394);
    class zs extends bs.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Ms) => {
          this.releaseUnlessInstanced(Ms)
        }, this.onLinked = null
      }
      link(ss) {
        var Ms;
        (0, Fs.f)(ss), this.model = ss, null === (Ms = this.onLinked) || void 0 === Ms || Ms.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const as of Object.values(this._vertexBuffers))
          if (!as.getIsInstanced()) {
            const {
              byteOffset: Ms,
              byteStride: qs,
              type: Ps,
              normalized: Ys
            } = as;
            ss.push({
              kind: as.getKind(),
              data: as.getData(),
              offset: Ms,
              stride: qs,
              components: as.getSize(),
              glType: Ps,
              isNormalized: Ys
            })
          } const Ms = this._indices.length ? this._indices : null,
          {
            minimum: qs,
            maximum: Ps
          } = this.extend;
        this.link(new Fs.c(ss, Ms, this.getTotalVertices(), new Float64Array(qs.mbs()), new Float64Array(Ps.mbs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Ms = new zs(ss, this.kN()),
          qs = this.Mgs(void 0, !0);
        qs && Ms.setIndices(qs);
        let bs = !1;
        for (const Ys in this._vertexBuffers) {
          const ss = this._vertexBuffers[Ys],
            qs = ss.getData();
          if (!qs) continue;
          const gs = ss.getSize(),
            {
              type: vs,
              byteOffset: Fs,
              byteStride: zs,
              normalized: Xs
            } = ss;
          bs ||= ss.isUpdatable();
          const ds = ss.getIsInstanced() ? (qs instanceof Array ? 4 * qs.length : qs.byteLength) / zs : this.getTotalVertices(),
            os = (0, as.r)(qs, gs, vs, Fs, zs, ds, !0),
            Bs = {
              updatable: ss.isUpdatable(),
              stride: gs,
              type: vs,
              normalized: Xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Ms.setVerticesBuffer(new Ps.i(this.hB(), os, Ys, Bs), ds)
        }
        return Ms._updatable = bs, Ms._boundingInfo = new Ys.d(this.extend.minimum, this.extend.maximum), Ms.relink(), Ms
      }
      static mergeMeshes(ss, Ms, qs, Ps, as, Ys) {
        const vs = ss[0].kN(),
          Fs = new gs.e(ss[0].name + "_merged", vs),
          Xs = new zs(bs.e.RandomId(), vs, void 0, !1, Fs);
        try {
          if (!gs.e.MergeMeshes(ss, Ms, qs, Fs, as, Ys)) return Fs.dispose(), null
        } catch (ds) {
          throw Fs.dispose(), ds
        }
        return Xs.relink(), Fs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Ms;
        ss && null !== (Ms = this.getVertexBuffer(ss)) && void 0 !== Ms && Ms.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Fs.p)(this.model), this.model = null)
      }
    }

    function Xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gs.e(ss, qs);
      const as = (0, Fs.e)(Ms),
        {
          positions: Ys,
          normals: Xs,
          uvs: ds,
          indices: os,
          named: Bs = {}
        } = Ms,
        Os = new vs.e;
      Os.positions = Ys, Os.normals = null !== Xs && void 0 !== Xs ? Xs : null, Os.uvs = null !== ds && void 0 !== ds ? ds : null, Os.indices = os;
      const is = new zs(bs.e.RandomId(), qs, Os, !1, Ps);
      for (const {
          kind: bs,
          components: gs
        }
        of as.vertexAttributes) bs in Bs && Ps.setVerticesData(bs, Bs[bs], !1, gs);
      return is.link(as), Ps
    }

    function ds(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const as = new gs.e(ss, qs),
        {
          positions: Ys,
          normals: bs,
          uvs: Fs,
          indices: zs
        } = Ms;
      return Object.assign(new vs.e, {
        positions: Ys,
        normals: bs,
        uvs: Fs,
        indices: zs
      }).applyToMesh(as, Ps), as
    }
  },
  44635: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      const Ps = Ms * Ms * 4,
        as = ss[0].layers,
        Ys = as * (ss.length - 1) + ss[ss.length - 1].layers,
        bs = new Uint8Array(Ys * Ps);
      ss.forEach(((Ms, qs) => {
        const Ys = qs + 1 < ss.length ? Math.min(Ms.layers, as) : Ms.layers;
        bs.set(new Uint8Array(Ms.pixels.buffer, Ms.pixels.byteOffset, Ys * Ps), qs * as * Ps)
      }));
      const gs = Math.max(1, Math.min(Ys, qs || Ys));
      if (gs === Ys) return [{
        pixels: bs,
        layers: Ys
      }];
      const vs = [];
      for (let Fs = 0; Fs < Ys; Fs += gs) {
        const ss = Math.min(Ys, Fs + gs);
        vs.push({
          pixels: bs.slice(Fs * Ps, ss * Ps),
          layers: ss - Fs
        })
      }
      return vs
    }
    qs.d(Ms, {
      d: () => Ps,
      h: () => Ys
    });
    const as = new WeakMap;

    function Ys(ss, Ms, qs) {
      var Ps, Ys;
      const bs = null !== (Ps = as.get(ss)) && void 0 !== Ps ? Ps : new Map;
      as.set(ss, bs);
      const gs = null !== (Ys = bs.get(Ms[0])) && void 0 !== Ys ? Ys : [];
      bs.set(Ms[0], gs);
      const vs = gs.find((ss => ss.urls.length === Ms.length && ss.urls.every(((ss, qs) => ss === Ms[qs]))));
      if (vs) return vs.built;
      const Fs = {
        urls: [...Ms],
        built: qs()
      };
      return gs.push(Fs), Fs.built.catch((() => {
        gs.splice(gs.indexOf(Fs), 1)
      })), Fs.built
    }
  },
  38854: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38859: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);