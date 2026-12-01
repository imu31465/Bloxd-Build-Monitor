export const id = 185;
export const ids = [185];
export const modules = {
  10364: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      e: () => zF,
      i: () => qF,
      k: () => CF,
      m: () => KF,
      p: () => iF
    });
    var HF = pF(23),
      oF = pF(2289),
      vF = pF(1625),
      WF = pF(1603);
    const tF = FF => {
        var jF, pF;
        return (0, WF.o)() && null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getGlyphForNoaAction(FF)) && void 0 !== jF ? jF : null
      },
      KF = "controllerGlyph:",
      zF = FF => {
        var jF, pF;
        return null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getPadGlyphIconName(FF)) && void 0 !== jF ? jF : `${KF}xbox/${FF}`
      },
      CF = FF => FF.startsWith(KF),
      qF = FF => {
        var jF, pF;
        return CF(FF) && null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getPadGlyphIconUrl(FF)) && void 0 !== jF ? jF : null
      },
      gF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", WF.e, oF.g, oF.c],
      iF = FF => {
        const jF = gF.map((jF => HF.l.subscribe(jF, FF)));
        return () => {
          for (const FF of jF) HF.l.unsubscribe(FF)
        }
      }
  },
  43716: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => iF,
      g: () => zF,
      i: () => qF,
      l: () => CF,
      m: () => gF
    });
    var HF = pF(1348),
      oF = pF(3232),
      vF = pF(39479),
      WF = pF(39827);
    class tF {
      constructor(FF, jF) {
        this.pose = FF, this.nodes = void 0, this.nodes = FF.boneNames.map((FF => jF.get(FF)))
      }
      write(FF) {
        this.pose.pose(FF), (0, WF.m)(this.pose, this.nodes)
      }
    }

    function KF(FF) {
      FF.unfreezeWorldMatrix();
      for (const jF of FF.getChildren()) KF(jF)
    }
    async function zF(FF, jF, pF, HF) {
      let {
        keepTransforms: oF,
        backFaceCulling: WF
      } = HF;
      const tF = await (0, vF.f)(jF, FF),
        zF = (0, vF.c)(null !== pF && void 0 !== pF ? pF : jF, FF, void 0, WF);
      (0, vF.h)(tF, zF, {
        keepTransforms: oF,
        backFaceCulling: WF,
        onProcessedMesh: jF => {
          FF.ZvF(jF, !1), jF.isVisible = !1
        }
      });
      for (const vF of tF.rootNodes) KF(vF);
      return tF
    }

    function CF(FF, jF) {
      for (const pF of [FF, ...FF.getChildMeshes()]) "isVisible" in pF && (pF.isVisible = jF)
    }

    function qF(FF) {
      const jF = new Map;
      for (const pF of FF.getNodes()) jF.set(pF.name, pF);
      return jF
    }

    function gF(FF, jF, pF, HF) {
      CF(FF, !0), (0, vF.k)(FF, jF.overlayColour), pF.attachTransformNode(FF, HF, pF.getNamedNode(HF, jF.destNode))
    }
    class iF {
      constructor(FF, jF, pF) {
        this.CZ = FF, this.thinInstMgr = jF, this.jB = pF, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(FF, jF, pF) {
        const HF = (0, vF.d)(FF, jF);
        return HF in this.modelCache || (this.modelCache[HF] = (async () => {
          try {
            const HF = qF(await zF(this.CZ, FF, jF, {
                keepTransforms: void 0 !== pF,
                backFaceCulling: !1
              })),
              oF = void 0 === pF ? null : (0, WF.h)(pF, (FF => {
                const jF = HF.get(FF);
                return jF ? (0, WF.e)(jF) : null
              }));
            return {
              nodesByName: HF,
              bones: null === oF ? null : new tF(oF, HF)
            }
          } catch (oF) {
            throw delete this.modelCache[HF], console.error(`Failed to load preview attachment ${HF}:`, oF), oF
          }
        })()), this.modelCache[HF]
      }
      async update(FF, jF) {
        var pF;
        const {
          thinInstMgr: vF,
          jB: WF
        } = this;
        this.cosmeticNames[FF] = jF;
        const tF = this.attachmentsByType[FF];
        if (tF)
          for (const {
              mesh: oF,
              destNode: zF,
              bones: qF
            }
            of tF) {
            null !== qF && (0, HF.qb)(this.shownBones, qF), CF(oF, !1);
            const FF = vF.getNamedNode(WF, zF);
            vF.detachTransformNodeIfFound(oF, WF, FF)
          }
        this.attachmentsByType[FF] = [];
        const KF = (0, oF.i)(FF, jF);
        if (null !== KF && void 0 !== KF && null !== (pF = KF.attachments) && void 0 !== pF && pF.length)
          for (const HF of KF.attachments) {
            let pF;
            try {
              pF = await this.loadModel(HF.modelGlb, HF.texture, HF.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[FF] !== jF) return;
            const oF = pF.nodesByName.get(HF.modelNode);
            oF ? (gF(oF, HF, vF, WF), this.attachmentsByType[FF].push({
              mesh: oF,
              destNode: HF.destNode,
              bones: pF.bones
            }), null !== pF.bones && this.shownBones.push(pF.bones)) : console.error(`Preview attachment node ${HF.modelNode} not found in ${HF.modelGlb}`)
          }
      }
      writePoses(FF) {
        for (const jF of this.shownBones) jF.write(FF)
      }
    }
  },
  43790: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      openCharacterPreview: () => Xj
    });
    var HF = pF(40419),
      oF = pF(2511),
      vF = pF(632),
      WF = pF(39464),
      tF = pF(3235),
      KF = pF(39459),
      zF = pF(42626),
      CF = pF(42903),
      qF = pF(43696),
      gF = pF(39408),
      iF = pF(43033),
      lF = pF(39503),
      sF = pF(43050),
      ZF = pF(43743),
      yF = pF(39404),
      JF = pF(43716),
      RF = pF(43708),
      DF = pF(39566),
      hF = pF(41145),
      bF = pF(41542),
      OF = pF(41575),
      YF = pF(41585),
      XF = pF(41547),
      QF = pF(4678),
      mF = pF(39827);
    const IF = [0, 1, 0];
    class MF {
      constructor(FF) {
        this.node = FF, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const jF of FF.getChildTransformNodes()) this.nodesByName.set(jF.name, jF), this.rests.set(jF.name, (0, mF.e)(jF))
      }
      play(FF, jF) {
        const pF = this.clip(FF);
        pF && (pF.pose.pose(jF), (0, mF.m)(pF.pose, pF.nodes))
      }
      clip(FF) {
        let jF = this.clips.get(FF);
        if (void 0 === jF) {
          const pF = (0, mF.h)(FF, (FF => {
            var jF;
            return null !== (jF = this.rests.get(FF)) && void 0 !== jF ? jF : null
          }));
          jF = pF && {
            pose: pF,
            nodes: pF.boneNames.map((FF => this.nodesByName.get(FF)))
          }, this.clips.set(FF, jF)
        }
        return jF
      }
    }

    function TF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new gF.wl(FF[0] * jF, FF[1] * jF, FF[2] * jF)
    }
    class LF {
      constructor(FF, jF) {
        this.CZ = FF, this.scale = jF, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(FF) {
        var jF;
        this.petName = FF, null === (jF = this.shownPet) || void 0 === jF || jF.node.gR(!1), this.shownPet = null;
        const pF = (0, bF.f)(FF);
        if (!pF) return;
        let HF;
        try {
          HF = await this.petNode(pF.model)
        } catch {
          return
        }
        this.petName === FF && (HF.node.gR(!0), this.shownPet = HF)
      }
      setAura(FF) {
        const jF = (0, bF.d)(FF);
        return FF === this.auraName && jF === this.auraTuning || (this.auraName = FF, this.auraTuning = jF, this.auraDrawn = this.showAura(FF, jF)), this.auraDrawn
      }
      async showAura(FF, jF) {
        var pF, HF, oF;
        const vF = ++this.auraSeq;
        if (null === (pF = this.aura) || void 0 === pF || pF.dispose(!1), this.aura = null, !jF) return;
        const WF = await (0, hF.i)().catch((jF => (console.error(`Couldn't load the preview's particles for ${FF}:`, jF), null)));
        if (!WF || vF !== this.auraSeq) return;
        const {
          scale: tF
        } = this, {
          opts: KF,
          half: zF
        } = (0, YF.b)(jF), CF = WF(this.CZ, `aura|${FF}`, KF.Nq), qF = this.particleTexture(jF.particles.texture);
        CF.texture = qF, (0, XF.e)(CF, {
          ...KF,
          minSize: KF.minSize * tF,
          maxSize: KF.maxSize * tF,
          minEmitPower: KF.minEmitPower * tF,
          maxEmitPower: KF.maxEmitPower * tF,
          gravity: KF.gravity && [KF.gravity[0] * tF, KF.gravity[1] * tF, KF.gravity[2] * tF]
        }), CF.emitRate = KF.emitRate, CF.createBoxEmitter(TF(null !== (HF = KF.dir1) && void 0 !== HF ? HF : IF), TF(null !== (oF = KF.dir2) && void 0 !== oF ? oF : IF), TF(zF, -tF), TF(zF, tF));
        const [iF, lF, sF] = jF.offset;
        CF.emitter = new gF.wl(iF * tF, (lF - 1) * tF, sF * tF), CF.start(), this.aura = CF;
        const ZF = qF.mirror;
        ZF.isReady() || ZF.loadingError || await new Promise((jF => {
          ZF.onLoadObservable.addOnce((() => {
            jF()
          })), ZF.getInternalTexture().onErrorObservable.addOnce((pF => {
            let {
              message: HF
            } = pF;
            console.error(`Preview aura ${FF}'s texture failed to load: ${HF}`), jF()
          }))
        }))
      }
      writePose(FF) {
        var jF;
        if (!this.shownPet) return;
        const pF = (0, bF.f)(this.petName),
          {
            scale: HF
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, pF);
        const [oF, vF, WF] = pF.followOffset, {
          node: tF
        } = this.shownPet;
        tF.position.set(oF * HF, (vF + (0, OF.e)(pF, FF) - 1) * HF, WF * HF), tF.rotation.y = pF.yawOffset, tF.Xq.OjF(pF.scale * HF), null !== (jF = pF.clips) && void 0 !== jF && jF.fly && this.shownPet.play(pF.clips.fly, FF)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(FF, jF) {
        var pF, HF, oF;
        const {
          node: vF
        } = FF;
        vF.position.OjF(0), vF.rotation.y = jF.yawOffset, vF.Xq.OjF(1);
        const WF = null !== (pF = null === (HF = jF.clips) || void 0 === HF ? void 0 : HF.perch) && void 0 !== pF ? pF : null === (oF = jF.clips) || void 0 === oF ? void 0 : oF.fly;
        WF && FF.play(WF, 0);
        const {
          min: tF,
          max: KF
        } = vF.getHierarchyBoundingVectors(!0), zF = 2 * this.scale / (KF.y - tF.y);
        vF.Xq.OjF(zF), vF.position.set(-(tF.x + KF.x) / 2 * zF, -(tF.y + KF.y) / 2 * zF, -(tF.z + KF.z) / 2 * zF)
      }
      petNode(FF) {
        let jF = this.petNodes.get(FF);
        return jF || (jF = (0, JF.g)(this.CZ, FF, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((jF => {
          const pF = new RF.b(`pet|${FF}`, this.CZ);
          pF.gR(!1);
          for (const FF of jF.rootNodes) FF.parent = pF, (0, JF.l)(FF, !0);
          return new MF(pF)
        }), (jF => {
          throw this.petNodes.delete(FF), console.error(`Failed to load preview pet ${FF}:`, jF), jF
        })), this.petNodes.set(FF, jF)), jF
      }
      particleTexture(FF) {
        let jF = this.particleTextures.get(FF);
        return jF || (jF = (0, DF.s)(this.CZ, (0, QF.g)(FF)), this.particleTextures.set(FF, jF)), jF
      }
    }
    var xF = pF(43187),
      fF = pF(43197),
      aF = pF(43205);

    function VF(FF) {
      const jF = [],
        pF = [],
        HF = [],
        oF = [],
        vF = void 0 !== FF.width ? FF.width : void 0 !== FF.size ? FF.size : 1,
        WF = void 0 !== FF.height ? FF.height : void 0 !== FF.size ? FF.size : 1,
        tF = 0 === FF.sideOrientation ? 0 : FF.sideOrientation || fF.e.DEFAULTSIDE,
        KF = vF / 2,
        zF = WF / 2;
      pF.push(-KF, -zF, 0), HF.push(0, 0, -1), oF.push(0, aF.e ? 1 : 0), pF.push(KF, -zF, 0), HF.push(0, 0, -1), oF.push(1, aF.e ? 1 : 0), pF.push(KF, zF, 0), HF.push(0, 0, -1), oF.push(1, aF.e ? 0 : 1), pF.push(-KF, zF, 0), HF.push(0, 0, -1), oF.push(0, aF.e ? 0 : 1), jF.push(0), jF.push(1), jF.push(2), jF.push(0), jF.push(2), jF.push(3), fF.e._ComputeSides(tF, pF, jF, HF, oF, FF.frontUVs, FF.backUVs);
      const CF = new fF.e;
      return CF.indices = jF, CF.positions = pF, CF.normals = HF, CF.uvs = oF, CF
    }

    function EF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const HF = new xF.b(FF, pF);
      jF.sideOrientation = xF.b._GetDefaultSideOrientation(jF.sideOrientation), HF._originalBuilderSideOrientation = jF.sideOrientation;
      return VF(jF).applyToMesh(HF, jF.updatable), jF.sourcePlane && (HF.translate(jF.sourcePlane.normal, -jF.sourcePlane.d), HF.setDirection(jF.sourcePlane.normal.scale(-1))), HF
    }
    let dF = !1;
    dF || (dF = !0, fF.e.CreatePlane = VF, xF.b.CreatePlane = (FF, jF, pF, HF, oF) => EF(FF, {
      size: jF,
      width: jF,
      height: jF,
      sideOrientation: oF,
      updatable: HF
    }, pF));
    var nF = pF(43784),
      BF = pF(43766),
      AF = pF(38316),
      UF = pF(38327),
      eF = pF(38405),
      GF = pF(41278),
      SF = pF(41295),
      wF = pF(41284);
    class cF {
      constructor(FF, jF) {
        this.scale = jF, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new nF.d("previewNametag", this.canvas, FF, !1, ZF.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const pF = new sF.StandardMaterial("previewNametag", FF);
        pF.diffuseTexture = this.texture, pF.useAlphaFromDiffuseTexture = !0, pF.emissiveColor = lF.Color3.White(), pF.disableLighting = !0, this.plane = EF("previewNametag", {
          size: 1
        }, FF), this.plane.material = pF, this.plane.billboardMode = BF.b.BILLBOARDMODE_ALL, this.plane.renderingGroupId = wF.d, this.plane.gZ = !1, this.plane.gR(!1)
      }
      set(FF) {
        var jF;
        if (FF !== this.shown) {
          if (this.shown = FF, null === (jF = this.stopRedrawing) || void 0 === jF || jF.call(this), this.stopRedrawing = null, null === FF || void 0 === FF || !FF.name) return this.heightPx = 0, void this.plane.gR(!1);
          eF.o.untilLoadedFor(FF.name).then((() => {
            this.shown === FF && (this.draw(FF), this.stopRedrawing = (0, eF.m)((() => {
              this.draw(FF)
            })))
          }))
        }
      }
      update(FF, jF) {
        if (0 === this.heightPx) return;
        const pF = -this.scale,
          HF = SF.b + jF,
          oF = HF * this.scale + pF,
          vF = FF.position,
          WF = Math.hypot(vF.x, vF.y - oF, vF.z) / this.scale,
          tF = 2 * WF * Math.tan(FF.fov / 2) * FF.Gl().getAspectRatio(FF),
          KF = Math.min((0, SF.c)(WF), .9 * tF / (GF.d.TEXT_PLANE_RATIO * this.widthPx)),
          zF = KF * GF.d.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, pF + (HF + .5 * zF - .05) * this.scale, 0);
        const CF = KF * GF.d.TEXT_PLANE_RATIO * this.scale;
        this.plane.Xq.set(CF * this.widthPx, CF * this.heightPx, 1)
      }
      draw(FF) {
        const jF = (0, AF.e)(this.canvas),
          pF = (0, UF.b)({
            name: FF.name,
            ranks: FF.ranks,
            colour: FF.nameColour,
            mesh: !0
          }, jF, eF.x);
        if (null === pF) return this.heightPx = 0, void this.plane.gR(!1);
        this.texture.scaleTo(Math.ceil(2 * pF.width), Math.ceil(2 * pF.height)), jF.scale(2, 2), pF.draw(jF), this.texture.update(), this.widthPx = pF.width, this.heightPx = pF.height, this.plane.gR(!0)
      }
    }
    var uF = pF(192),
      rF = pF(41580);
    const kF = SF.b - .05;
    class PF {
      constructor(FF, jF, pF) {
        this.camera = FF, this.scale = jF, this.pitch = pF, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(FF, jF) {
        this.worn.set(FF, jF), this.raise()
      }
      setFits(FF) {
        this.fits = FF, this.raise()
      }
      orbit(FF) {
        this.raiseTo(0), FF(), this.raise()
      }
      raise() {
        let FF = 0;
        for (const [pF, HF] of this.worn) {
          var jF;
          FF = Math.max(FF, null !== (jF = (0, uF.b)(rF.c[pF], HF)) && void 0 !== jF ? jF : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, FF / 64 + .1 - kF) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(FF) {
        const {
          fov: jF
        } = this.camera, pF = this.pitch, HF = FF => Math.cos(pF) + Math.sin(pF) * Math.tan(pF - Math.PI / 2 + FF), oF = (FF - this.applied) / (HF(jF / 2) - HF(-jF / 2));
        this.camera.radius += oF, this.camera.target.y -= oF * HF(-jF / 2), this.applied = FF
      }
    }
    var NF = pF(39473),
      Fj = (pF(43720), pF(43255), pF(43723), pF(36108)),
      jj = pF(38307),
      pj = pF(43794);
    let Hj, oj, vj, Wj, tj, Kj, zj, Cj, qj, gj, ij, lj, sj;
    const Zj = 8.33,
      yj = document.createElement("canvas");
    async function Jj() {
      await new Promise((FF => {
        setTimeout((() => {
          FF()
        }), 100)
      }))
    }
    yj.classList.add("CharCustomisationPreviewCanvas");
    const Rj = {};

    function Dj(FF, jF) {
      if (!Wj) return;
      const WF = (0, oF.g)();
      if (WF.YL(!1), HF.e.Player.meshApi.updatePlayerCosmetic(WF.XE, zj, FF, jF, !0), lj.wear(FF, jF), "cape" === FF)
        if (jF === vF.g) tj.gR(!1);
        else {
          tj.gR(!0);
          tj.material.diffuseTexture = new ZF.c(pF(41219)(`./cape_${jF}.png`), tj.TE(), {
            invertY: !1,
            samplingMode: ZF.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === FF ? Rj.pet = gj.setPet(jF) : "aura" === FF ? Rj.aura = gj.setAura(jF) : Rj[FF] = qj.update(FF, jF)
    }

    function hj(FF, jF) {
      const [pF, HF] = (0, jj.d)(FF, jF, window.devicePixelRatio);
      Hj.setSize(Math.max(pF, Math.floor(FF)), Math.max(HF, Math.floor(jF)))
    }
    let bj = 0;
    class Oj {
      constructor(FF, jF) {
        var pF;
        this.framing = jF, this.ready = sj, this.dev = {
          canvas: () => yj,
          captureFrame: FF => (0, pj.e)((() => this.closed ? null : yj), (FF => {
            const jF = vj.onAfterRenderObservable.addOnce(FF);
            return () => {
              vj.onAfterRenderObservable.remove(jF)
            }
          }), FF),
          isolateHead(FF) {
            const jF = Kj.getNodeNames(zj);
            for (let pF = 0; pF < jF.length; pF++) "HeadMesh" !== jF[pF] && "__root__" !== jF[pF] && "TorsoNode" !== jF[pF] && Kj.setNodeEnabled(zj, pF, !1);
            if (FF) {
              const FF = Kj.getNamedNode(zj, "HeadMesh");
              Kj.setNodeDisableColorWrite(zj, FF, !0, (FF => {
                const jF = new sF.StandardMaterial(`${FF.name}_depthOnly`, FF.TE());
                return jF.disableColorWrite = !0, jF
              }))
            }
            Kj.setPosition(zj, 0, -12, 0), ij.set(null), Dj("pet", "pet_none"), Dj("aura", "aura_none")
          },
          fitOutfit: FF => {
            lj.setFits(FF && "player" === this.framing)
          },
          isolatePet() {
            const FF = Kj.getNodeNames(zj).length;
            for (let jF = 0; jF < FF; jF++) Kj.setNodeEnabled(zj, jF, !1);
            tj.gR(!1), Dj("aura", "aura_none"), ij.set(null), gj.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (pF = ij) || void 0 === pF || pF.set(null);
        const HF = FF.getBoundingClientRect();
        hj(HF.width, HF.height), bj++, Hj.stopRenderLoop(), Hj.runRenderLoop((() => {
          var FF, jF, pF, HF;
          null === (FF = Cj) || void 0 === FF || FF.render(Hj.getDeltaTime());
          const oF = performance.now() / 1e3;
          null === (jF = qj) || void 0 === jF || jF.writePoses(oF), null === (pF = gj) || void 0 === pF || pF.writePose(oF), null === (HF = ij) || void 0 === HF || HF.update(oj, lj.rise), vj.render()
        }))
      }
      isReady() {
        return !!Wj
      }
      setCosmetic(FF, jF) {
        Dj(FF, jF)
      }
      setNametag(FF) {
        var jF;
        null === (jF = ij) || void 0 === jF || jF.set(FF)
      }
      playEmote(FF) {
        if (!Cj) return;
        if (!FF) return void Cj.stopAnimation(KF.f.Emote);
        const jF = (0, WF.e)((0, tF.h)(FF).animation);
        Cj.startAnimation(jF, KF.f.Emote, 0, tF.d)
      }
      async untilDrawn(FF) {
        if (await Jj(), "cape" === FF && tj) {
          const FF = tj.material,
            jF = null === FF || void 0 === FF ? void 0 : FF.diffuseTexture;
          jF && !jF.isReady() && (await new Promise((FF => {
            jF.onLoadObservable.addOnce((() => {
              FF()
            }))
          })), await Jj())
        }
        Rj[FF] && (await Rj[FF], await Jj()), await vj.whenReadyAsync(), await new Promise((FF => {
          vj.onAfterRenderObservable.addOnce((() => {
            FF()
          }))
        }))
      }
      setOrbit(FF) {
        Yj(FF)
      }
      resetCamera() {
        oj.inertialAlphaOffset = 0, oj.inertialBetaOffset = 0, oj.inertialRadiusOffset = 0, lj.setFits("player" === this.framing), Yj(Fj.c[this.framing])
      }
      resize(FF, jF) {
        hj(FF, jF)
      }
      close() {
        var FF;
        this.closed || (this.closed = !0, bj--, 0 === bj && (Hj.stopRenderLoop(), null === (FF = ij) || void 0 === FF || FF.set(null)))
      }
    }

    function Yj(FF) {
      let {
        yaw: jF,
        pitch: pF,
        radius: HF,
        target: oF
      } = FF;
      lj.orbit((() => {
        oj.alpha = jF, oj.beta = pF, HF && (oj.radius = HF), oF && oj.target.set(oF[0], oF[1], oF[2])
      }))
    }

    function Xj(FF, jF) {
      return FF.appendChild(yj), Hj || function() {
        Hj = new zF.d(yj, !0, {
          preserveDrawingBuffer: !0
        });
        const FF = (0, oF.g)();
        Hj.yvF = FF.mq.engine.yvF, vj = new CF.d(Hj), vj.clearColor = new lF.b(0, 0, 0, 0), vj.ambientColor = new lF.Color3(1, 1, 1), oj = new qF.e("gy", 0, 0, 1, gF.wl.Zero(), vj), oj.attachControl(yj, !0), oj.panningSensibility = 0, lj = new PF(oj, Zj, Fj.c.player.pitch), sj = (0, HF.v)("Player", vj, !0).then((jF => {
          Wj = jF.meshApi, tj = jF.capeMesh, Kj = FF.mq.fn, zj = (0, HF.n)("Player", Zj, !0, !0), Kj.setPosition(zj, 0, -Zj, 0);
          const pF = Kj.getNamedNode(zj, "BodyMesh");
          Kj.attachTransformNode(tj, zj, pF), Kj.set(zj, "aOpacity", 1), Kj.hU(zj, "aOpacity", 1), qj = new JF.c(vj, Kj, zj), gj = new LF(vj, Zj), ij = new cF(vj, Zj), Cj = new yF.AnimatorState, Cj.Lg = FF, Cj.thinInstMgr = Kj, Cj.jB = zj, Cj.xoF = Kj.woF(zj, 0), Cj.modelLifeformType = "Player", Cj.nodeNameAliases = (0, NF.b)("Player").nodeNameAliases;
          const oF = tj.KU().boundingBox;
          tj.position.y = ((24 - oF.maximum.y + oF.minimum.y) / 2 - 1 / 32) / Zj, tj.position.z = -1 / Zj, tj.rotationQuaternion = null;
          const vF = Math.PI / 18,
            WF = oF.maximum.y / Zj;
          tj.rotation.x = vF;
          const tF = Math.cos(vF),
            KF = Math.sin(vF);
          tj.position.y += WF * (1 - tF) + 0 * KF, tj.position.z -= WF * KF + 0 * (1 - tF);
          const zF = new sF.StandardMaterial("capeMaterial", tj.TE());
          tj.material = zF;
          const CF = new lF.Color3(1, 1, 1);
          zF.diffuseColor = new lF.Color3, zF.specularColor = new lF.Color3, zF.emissiveColor = new lF.Color3, zF.ambientColor = new lF.Color3, CF.scaleToRef(.43, zF.diffuseColor), CF.scaleToRef(1.75, zF.ambientColor), zF.freeze();
          const qF = new iF.c("light", new gF.wl(-.1, 1, -.3), vj);
          qF.diffuse = new lF.Color3(1, 1, 1), qF.specular = new lF.Color3(1, 1, 1), qF.groundColor = new lF.Color3(.5, .5, .5)
        }))
      }(), new Oj(FF, jF)
    }
  },
  43723: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CapeMaterialPlugin: () => DF,
      HueTintMaterialPlugin: () => hF,
      LifeformMaterialPlugin: () => bF,
      OverlayMaterialPlugin: () => OF
    });
    var HF = pF(43732),
      oF = pF(40326);
    class vF extends((0, HF.f)(oF.d)) {}(0, HF.j)(oF.d, vF);
    var WF = pF(39619);
    class tF extends((0, HF.f)(WF.f)) {}(0, HF.j)(WF.f, tF);
    var KF = pF(40173);
    class zF extends((0, HF.f)(KF.h)) {}(0, HF.j)(KF.h, zF);
    var CF = pF(39642),
      qF = pF(43050),
      gF = pF(39638);
    class iF extends((0, HF.f)(gF.e)) {
      constructor(FF, jF, pF) {
        super(FF, jF, pF), (0, CF.e)(FF)
      }
      dispose(FF) {
        (0, CF.h)(this._material), super.dispose(FF)
      }
    }(0, HF.j)(gF.e, iF), (0, gF.f)({
      disableUnusedSpecularTerm: HF.d,
      isLightingDisabled: FF => FF instanceof qF.StandardMaterial && FF.disableLighting
    });
    var lF = pF(41103);
    class sF extends((0, HF.f)(lF.h)) {}(0, HF.j)(lF.h, sF);
    var ZF = pF(41210),
      yF = pF(39518),
      JF = pF(40451),
      RF = pF(39633);
    class DF extends((0, HF.f)(ZF.b)) {}(0, HF.j)(ZF.b, DF);
    class hF extends((0, HF.f)(yF.d)) {}(0, HF.j)(yF.d, hF);
    class bF extends((0, HF.f)(JF.n)) {}(0, HF.j)(JF.n, bF);
    class OF extends((0, HF.f)(RF.e)) {}(0, HF.j)(RF.e, OF)
  },
  38424: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => WF
    });
    var HF = pF(4848);
    let oF = null,
      vF = null;

    function WF() {
      return vF ??= pF.e(257).then((() => pF(38299))).then((FF => {
        let {
          ITEM_SPRITES: jF,
          ITEM_SPRITES_WITHOUT_FILE: pF,
          ITEM_FILES_WITHOUT_SPRITE: vF
        } = FF;
        oF = function(FF, jF, pF) {
          const oF = new Set,
            vF = (0, HF.y)(jF);
          let WF = 0;
          for (const [HF, tF] of FF.entries()) HF === vF[WF] ? WF++ : oF.add(tF);
          if ("" !== pF)
            for (const tF of pF.split(HF.s)) oF.add(tF);
          return oF
        }(jF.split(HF.s), pF, vF)
      }), (FF => {
        throw vF = null, FF
      })), vF
    }

    function tF(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = oF) || void 0 === pF ? void 0 : pF.has(FF)) && void 0 !== jF && jF
    }
  },
  35964: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(1451);

    function oF() {
      var FF, jF;
      return null !== (FF = null === (jF = screen.orientation) || void 0 === jF ? void 0 : jF.type) && void 0 !== FF ? FF : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const vF = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && oF() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = oF(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, HF.es)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const FF of this.resizers) FF()
          }
        }), 1e3)
      }
      heldSizer(FF) {
        let jF = !1;
        return () => {
          if (jF && this.isHeld()) return null;
          const pF = FF();
          return jF ||= null !== pF, pF
        }
      }
      onRelease(FF) {
        return this.resizers.add(FF), () => {
          this.resizers.delete(FF)
        }
      }
    }
  },
  38316: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, jF).getContext("2d", pF);
      const HF = document.createElement("canvas");
      return HF.width = FF, HF.height = jF, HF.getContext("2d", pF)
    }

    function oF(FF, jF) {
      return FF.getContext("2d", jF)
    }
    pF.d(jF, {
      e: () => oF,
      f: () => HF
    })
  },
  43794: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      return new Promise((HF => {
        const oF = setTimeout((() => {
            vF(), HF(null)
          }), pF),
          vF = jF((() => {
            clearTimeout(oF);
            const jF = FF();
            HF(null === jF ? null : function(FF) {
              if (0 === FF.width || 0 === FF.height) return null;
              const jF = document.createElement("canvas");
              jF.width = FF.width, jF.height = FF.height;
              const pF = jF.getContext("2d");
              return pF ? (pF.drawImage(FF, 0, 0), jF) : null
            }(jF))
          }))
      }))
    }
    pF.d(jF, {
      e: () => HF
    })
  },
  38307: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const HF = 4e5,
      oF = 2;

    function vF(FF, jF, pF) {
      let [vF, WF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, jF], tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HF, KF = Math.min(Number.isFinite(pF) && pF > 0 ? pF : 1, oF);
      const zF = Math.max(0, vF, FF) * Math.max(0, WF, jF) * KF * KF;
      return zF > tF && (KF *= Math.sqrt(tF / zF)), [Math.max(1, Math.floor(Math.max(0, FF) * KF)), Math.max(1, Math.floor(Math.max(0, jF) * KF))]
    }
  },
  38329: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => bF,
      f: () => mF,
      i: () => IF,
      j: () => MF
    });
    var HF = pF(38336),
      oF = pF(8284),
      vF = pF(8373),
      WF = pF(38345),
      tF = pF(38354),
      KF = pF(38361),
      zF = pF(8653),
      CF = pF(8791),
      qF = pF(38368),
      gF = pF(9009),
      iF = pF(8123),
      lF = pF(9284),
      sF = pF(38371),
      ZF = pF(38380),
      yF = pF(9315),
      JF = pF(38382),
      RF = pF(38384),
      DF = pF(362);
    const hF = {
        redTeam: vF.e,
        blueTeam: ZF.e,
        greenTeam: RF.f,
        yellowTeam: yF.c,
        cyanTeam: KF.h,
        whiteTeam: iF.faPlus,
        pinkTeam: CF.f,
        grayTeam: qF.c,
        blackTeam: sF.e,
        orangeTeam: JF.e,
        lilacTeam: WF.c,
        purpleTeam: gF.f,
        magentaTeam: tF.f,
        brownTeam: HF.f,
        limeTeam: oF.faBolt,
        lightGrayTeam: zF.h,
        lightBlueTeam: lF.f
      },
      bF = Object.fromEntries(Object.values(hF).map((FF => [OF(FF), FF])));

    function OF(FF) {
      return `team-${FF.iconName}`
    }
    const YF = new Map;
    for (const [TF, LF] of Object.entries(hF)) {
      const FF = OF(LF),
        jF = DF.H[TF];
      jF && YF.set(jF.toLowerCase(), {
        icon: FF,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let XF = !1;
    const QF = new Set;

    function mF(FF) {
      if (FF !== XF) {
        XF = FF;
        for (const FF of QF) FF()
      }
    }

    function IF(FF) {
      var jF;
      return "string" === typeof FF && XF && null !== (jF = YF.get(FF.toLowerCase())) && void 0 !== jF ? jF : null
    }

    function MF(FF) {
      return QF.add(FF), () => {
        QF.delete(FF)
      }
    }
  },
  38323: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      d: () => WF
    });
    var HF = pF(9405);

    function oF(FF) {
      const [jF, pF, , , HF] = FF.icon;
      return {
        width: jF,
        height: pF,
        path: "string" === typeof HF ? HF : HF.join(" ")
      }
    }
    const vF = new Map([
      ["trophy", oF(HF.e)]
    ]);

    function WF(FF) {
      var jF;
      return null !== (jF = vF.get(FF)) && void 0 !== jF ? jF : null
    }
  },
  10424: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF,
      j: () => tF,
      l: () => KF
    });
    var HF = pF(23);
    const oF = "touchSprintChanged";
    let vF = !0;

    function WF() {
      return vF
    }

    function tF(FF) {
      FF !== vF && (vF = FF, HF.l.Hq(oF, FF))
    }

    function KF(FF, jF) {
      return null !== FF && null !== jF && FF > jF
    }
  },
  38414: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => CF,
      f: () => KF,
      i: () => tF,
      k: () => zF
    });
    var HF = pF(2233);
    let oF = null,
      vF = 0;
    const WF = new Set;

    function tF() {
      return oF
    }

    function KF() {
      return vF
    }

    function zF(FF) {
      oF = FF, vF++, (0, HF.b)();
      for (const jF of WF) jF()
    }

    function CF(FF) {
      WF.add(FF)
    }
  },
  38416: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      h: () => tF
    });
    var HF = pF(38424);
    let oF = null,
      vF = null;

    function WF() {
      return oF ??= pF.e(78).then((() => pF(43801))).catch((FF => {
        throw oF = null, FF
      })), oF
    }

    function tF() {
      return vF ??= Promise.all([WF(), (0, HF.g)()]).then((FF => {
        let [jF] = FF;
        return jF
      }), (FF => {
        throw vF = null, FF
      })), vF
    }
  },
  38327: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => hF
    });
    var HF = pF(5631),
      oF = pF(1404),
      vF = pF(632),
      WF = pF(2299),
      tF = pF(38329),
      KF = pF(38320);
    const zF = 10,
      CF = 3,
      qF = 3,
      gF = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      iF = 64,
      lF = 69;

    function sF(FF) {
      return "object" !== typeof FF || null === FF || Array.isArray(FF) ? void 0 : FF
    }
    const ZF = new Set(HF.c);

    function yF(FF, jF) {
      return "string" === typeof FF ? (0, KF.r)(FF, jF) : jF
    }

    function JF(FF) {
      return yF(FF.width, CF)
    }

    function RF(FF, jF) {
      var pF;
      const HF = null !== (pF = FF.applyTo) && void 0 !== pF ? pF : "both";
      return "both" === HF || HF === jF
    }

    function DF(FF) {
      const jF = JF(FF);
      return "glow" === FF.style ? jF * qF : Math.ceil(jF / 2) + 1
    }

    function hF(FF, jF, pF) {
      var HF, CF;
      const hF = null !== (HF = sF(FF.info)) && void 0 !== HF ? HF : {},
        bF = "string" === typeof FF.name ? FF.name : "",
        OF = hF.subtitle;
      if (Array.isArray(hF.content) && 0 === hF.content.length && !(Array.isArray(OF) && OF.length > 0)) return null;
      const YF = "number" === typeof FF.hideNameSeed ? FF.hideNameSeed : null,
        XF = "" === bF || !0 === FF.mesh ? bF : (0, oF.b)(bF, !pF.canSeeRealPlayerNames, YF);
      if (!XF && !hF.content) return null;
      const QF = "string" === typeof FF.colour ? FF.colour : "default",
        mF = Object.hasOwn(vF.w, QF) ? vF.w[QF] : void 0,
        IF = hF.content ? (0, KF.h)(hF.content, KF.c.DEFAULT_FONT_SIZE, pF, mF) : [{
          kind: "text",
          text: XF,
          size: KF.c.DEFAULT_FONT_SIZE,
          colour: mF
        }],
        MF = [],
        TF = "boolean" === typeof FF.player ? FF.player : Array.isArray(FF.ranks),
        LF = TF ? (0, tF.i)(hF.backgroundColor) : null;
      LF && MF.push({
        kind: "rank",
        rank: LF
      });
      for (const oF of Array.isArray(FF.ranks) ? FF.ranks : []) {
        const FF = (0, KF.s)(oF);
        null !== FF && void 0 !== FF && FF.nameTag && FF.visible && MF.push({
          kind: "rank",
          rank: FF
        })
      }
      MF.push(...IF);
      const xF = TF && "" !== bF ? pF.socialBadge(bF) : null;
      null !== xF && MF.push({
        kind: "rank",
        rank: WF.i[xF]
      }), "number" === typeof FF.gt && MF.push({
        kind: "text",
        text: ` ${FF.gt}m`,
        size: KF.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const fF = OF ? (0, KF.h)(OF, KF.c.DEFAULT_SUBTITLE_FONT_SIZE, pF) : null,
        aF = "string" === typeof hF.backgroundColor ? hF.backgroundColor : "#22283b",
        VF = "string" === typeof hF.subtitleBackgroundColor ? hF.subtitleBackgroundColor : "#1a1e2d",
        EF = sF(hF.healthbar),
        dF = sF(hF.border),
        nF = Array.isArray(FF.effects) ? FF.effects.filter((FF => "string" === typeof FF && ZF.has(FF))) : [],
        BF = "number" === typeof FF.health ? Math.max(0, Math.min(1, FF.health)) : null,
        AF = (0, KF.g)(MF, jF, pF),
        UF = (0, KF.g)(null !== fF && void 0 !== fF ? fF : [], jF, pF),
        eF = {
          width: KF.c.EFFECT_ICON_SIZE * nF.length,
          height: nF.length > 0 ? KF.c.EFFECT_ICON_SIZE : 0
        },
        GF = dF && RF(dF, "nametag") ? DF(dF) : 0,
        SF = yF(null === EF || void 0 === EF ? void 0 : EF.height, zF),
        wF = dF && RF(dF, "healthbar") ? DF(dF) : 0,
        cF = "never" === (null !== (CF = null === EF || void 0 === EF ? void 0 : EF.display) && void 0 !== CF ? CF : "onDamage") ? 0 : SF + wF,
        uF = Math.max(eF.height, GF),
        rF = Math.max(KF.c.VERTICAL_PADDING, cF, GF);
      let kF = Math.max(AF.width, UF.width, eF.width);
      if (dF) {
        const FF = DF(dF) + KF.c.HORIZONTAL_PADDING / 2;
        kF = Math.max(kF, Math.max(AF.width, UF.width) + KF.c.HORIZONTAL_PADDING + 2 * FF)
      }
      const PF = AF.height + UF.height + uF + rF,
        NF = AF.width + KF.c.HORIZONTAL_PADDING,
        Fj = UF.width + KF.c.HORIZONTAL_PADDING,
        jj = Math.max(NF, Fj),
        pj = (kF - jj) / 2,
        Hj = Math.max(eF.height, GF);
      return {
        width: kF,
        height: PF,
        draw: FF => {
          const jF = [];
          if (FF.fillStyle = aF, FF.fillRect(pj, Hj, jj, AF.height), (0, KF.q)(MF, (kF - NF) / 2 + KF.c.HORIZONTAL_PADDING / 2, Hj, AF.height, FF, pF, jF), fF) {
            const HF = Hj + AF.height;
            FF.fillStyle = VF, FF.fillRect(pj, HF, jj, UF.height), (0, KF.q)(fF, (kF - Fj) / 2 + KF.c.HORIZONTAL_PADDING / 2, HF, UF.height, FF, pF, jF)
          }
          let HF = null;
          if (null !== BF) {
            const jF = PF - SF - wF;
            null !== EF && void 0 !== EF && EF.backgroundColour && (FF.fillStyle = EF.backgroundColour, FF.fillRect(pj, jF, jj, SF)), FF.fillStyle = function(FF, jF) {
              const pF = null === FF || void 0 === FF ? void 0 : FF.foregroundColour;
              if ("string" === typeof pF) return pF;
              const HF = [...Array.isArray(pF) && pF.length > 0 ? pF : gF].sort(((FF, jF) => FF.healthFraction - jF.healthFraction)),
                oF = HF.find((FF => jF <= FF.healthFraction));
              return (null !== oF && void 0 !== oF ? oF : HF[HF.length - 1]).colour
            }(EF, BF), FF.fillRect(pj, jF, Math.round(jj * BF), SF), HF = {
              x: pj,
              y: jF,
              width: jj,
              height: SF
            }
          }
          if (dF) {
            const jF = [];
            RF(dF, "nametag") && jF.push({
              x: pj,
              y: Hj,
              width: jj,
              height: AF.height + (fF ? UF.height : 0)
            }), HF && RF(dF, "healthbar") && jF.push(HF), jF.length > 0 && function(FF, jF, pF) {
              const HF = JF(jF),
                oF = HF / 2,
                vF = FF => FF.width > 0 && FF.height > 0,
                WF = pF.map((FF => ({
                  x: FF.x + oF,
                  y: FF.y + oF,
                  width: FF.width - HF,
                  height: FF.height - HF
                }))).filter(vF);
              if (0 === WF.length) return;
              const tF = jF => {
                const pF = jF.filter(vF);
                if (0 !== pF.length) {
                  FF.beginPath();
                  for (const jF of pF) FF.rect(jF.x, jF.y, jF.width, jF.height);
                  FF.stroke()
                }
              };
              if (FF.save(), FF.strokeStyle = jF.colour, FF.lineWidth = HF, FF.lineJoin = "round", "glow" === jF.style) FF.shadowColor = jF.colour, FF.shadowBlur = HF * qF, tF(WF), tF(WF);
              else if ("double" === jF.style) {
                tF(WF);
                const FF = HF + 2;
                tF(WF.map((jF => ({
                  x: jF.x + FF,
                  y: jF.y + FF,
                  width: jF.width - 2 * FF,
                  height: jF.height - 2 * FF
                }))))
              } else tF(WF);
              FF.restore()
            }(FF, dF, jF)
          }(0, KF.j)(jF, FF);
          for (let oF = 0; oF < nF.length; oF++) {
            const jF = pF.effectImage(nF[oF]);
            jF && (FF.imageSmoothingEnabled = !1, FF.drawImage(jF, 5 + lF * oF, 5, iF, iF))
          }
        }
      }
    }
  },
  38320: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => hF,
      h: () => ZF,
      j: () => YF,
      n: () => OF,
      q: () => bF,
      r: () => gF,
      s: () => lF
    });
    var HF = pF(632),
      oF = pF(344),
      vF = pF(2303),
      WF = pF(38323);
    const tF = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      KF = 41,
      zF = tF.DEFAULT_FONT_SIZE + tF.VERTICAL_PADDING / 2;

    function CF(FF) {
      return `bolder ${FF}px 'Jetbrains Mono'`
    }

    function qF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function gF(FF, jF) {
      const pF = "number" === typeof FF ? FF : "string" === typeof FF ? Number(FF.replace("px", "")) : NaN;
      return Number.isFinite(pF) && pF > 0 ? pF : jF
    }

    function iF(FF) {
      return qF(FF) ? FF : void 0
    }

    function lF(FF) {
      const jF = "number" === typeof FF ? HF.x[FF] : FF;
      return "string" === typeof jF && Object.hasOwn(HF.k, jF) ? HF.k[jF] : void 0
    }

    function sF(FF, jF) {
      return "string" === typeof FF ? FF : qF(FF) ? "string" === typeof FF.translationKey ? jF.translate(FF.translationKey, FF.params).map((FF => "string" === typeof FF ? FF : FF.icon)).join("") : "string" === typeof FF.entityName ? jF.shownPlayerName(FF.entityName) : "" : void 0 === FF || null === FF ? "" : String(FF)
    }

    function ZF(FF, jF, pF, HF) {
      if (!Array.isArray(FF)) return [];
      const vF = [];
      for (const zF of FF) {
        var WF, KF;
        if (qF(zF) && "chatTag" in zF) {
          vF.push({
            kind: "rank",
            rank: zF
          });
          continue
        }
        if (qF(zF) && "icon" in zF && !("mainRGB" in zF)) {
          const FF = iF(zF.style);
          vF.push({
            kind: "icon",
            icon: String(zF.icon),
            size: gF(null === FF || void 0 === FF ? void 0 : FF.fontSize, tF.DEFAULT_FONT_SIZE),
            colour: (0, oF.$b)(FF)
          });
          continue
        }
        if (qF(zF) && (0, oF.zb)(zF)) {
          vF.push({
            kind: "text",
            text: "",
            size: jF,
            colour: HF
          });
          continue
        }
        let FF, CF;
        qF(zF) && (0, oF.vb)(zF) ? (FF = pF.keyBindingText(String(zF.action)), CF = iF(zF.style)) : qF(zF) && "str" in zF ? (FF = zF.str, CF = iF(zF.style)) : FF = zF;
        const lF = gF(null === (WF = CF) || void 0 === WF ? void 0 : WF.fontSize, jF),
          ZF = null !== (KF = (0, oF.$b)(CF)) && void 0 !== KF ? KF : HF;
        if (qF(FF) && "string" === typeof FF.translationKey) {
          const jF = pF.translate(FF.translationKey, FF.params);
          if (jF.some((FF => "string" !== typeof FF))) {
            for (const FF of jF) vF.push("string" === typeof FF ? {
              kind: "text",
              text: FF,
              size: lF,
              colour: ZF
            } : {
              kind: "icon",
              icon: FF.icon,
              size: lF
            });
            continue
          }
        }
        vF.push({
          kind: "text",
          text: sF(FF, pF),
          size: lF,
          colour: ZF
        })
      }
      return vF
    }

    function yF(FF) {
      return void 0 !== FF && "rank" !== FF.kind
    }

    function JF(FF, jF) {
      const pF = yF(FF),
        HF = yF(jF);
      return void 0 === FF && !HF || !pF && void 0 === jF ? 0 : pF !== HF ? .5 * tF.HORIZONTAL_PADDING : 0
    }

    function RF(FF) {
      return "rank" === FF.kind ? tF.DEFAULT_FONT_SIZE : FF.size
    }

    function DF(FF, jF, pF) {
      return "icon" === FF.kind ? FF.size : "rank" === FF.kind ? FF.rank.icon === HF.q ? zF * vF.e : function(FF, jF) {
        const pF = jF.rankIcon(FF.rank.icon);
        return pF ? KF * (pF.width / pF.height) : KF
      }(FF, pF) + tF.HORIZONTAL_PADDING : (pF.glyphsShown(FF.text), jF.font = CF(FF.size), jF.measureText(FF.text).width)
    }

    function hF(FF, jF, pF) {
      if (0 === FF.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let HF = 0;
      for (const WF of FF) HF = Math.max(HF, RF(WF));
      const oF = [];
      let vF = JF(void 0, FF[0]);
      for (let WF = 0; WF < FF.length; WF++) {
        const HF = vF;
        vF += DF(FF[WF], jF, pF), vF += JF(FF[WF], FF[WF + 1]), oF.push({
          x: HF,
          width: vF - HF
        })
      }
      return {
        width: vF,
        height: HF + tF.VERTICAL_PADDING,
        sizes: oF
      }
    }

    function bF(FF, jF, pF, HF, oF, vF, WF) {
      jF += JF(void 0, FF[0]);
      for (let tF = 0; tF < FF.length; tF++) {
        const KF = OF(FF[tF], jF, pF, HF, oF, vF, WF);
        jF += 0 === KF ? 0 : KF + JF(FF[tF], FF[tF + 1])
      }
    }

    function OF(FF, jF, pF, oF, qF, gF, iF, lF) {
      var sF;
      if ("icon" === FF.kind) {
        const HF = (0, WF.d)(FF.icon);
        var ZF;
        if (HF) return function(FF, jF, pF, HF, oF, vF) {
          const WF = HF / Math.max(FF.width, FF.height);
          XF(vF, new Path2D(FF.path), jF + (HF - FF.width * WF) / 2, pF + (HF - FF.height * WF) / 2, WF, oF, "black")
        }(HF, jF, pF + tF.VERTICAL_PADDING / 2, FF.size, null !== (ZF = FF.colour) && void 0 !== ZF ? ZF : "white", qF), FF.size;
        const oF = gF.iconImage(FF.icon);
        return oF && iF.push({
          image: oF,
          x: jF,
          y: pF + tF.VERTICAL_PADDING / 2,
          size: FF.size
        }), FF.size
      }
      if ("rank" === FF.kind) {
        const WF = null !== lF && void 0 !== lF ? lF : DF(FF, qF, gF);
        return function(FF, jF, pF, oF, WF, tF, CF) {
          var qF, gF;
          const {
            rank: iF
          } = FF;
          if (iF.icon === HF.q) return void(0, vF.l)(tF, jF, pF + (WF - zF) / 2, zF);
          tF.fillStyle = iF.mainRGB, tF.fillRect(jF, pF, oF, WF);
          const lF = CF.rankIcon(iF.icon);
          if (!lF) return;
          const sF = KF / lF.height,
            ZF = jF + (oF - lF.width * sF) / 2,
            yF = pF + (WF - KF) / 2;
          XF(tF, new Path2D(lF.path), ZF, yF, sF, (null === (qF = iF.nameTag) || void 0 === qF ? void 0 : qF.iconRGB) || "white", (null === (gF = iF.nameTag) || void 0 === gF ? void 0 : gF.iconShadowRGB) || "black")
        }(FF, jF, pF, WF, oF, qF, gF), WF
      }
      if (0 === FF.text.length) return 0;
      const yF = CF(FF.size);
      qF.font = yF;
      const JF = null !== lF && void 0 !== lF ? lF : qF.measureText(FF.text).width;
      return function(FF, jF, pF, HF, oF, vF) {
        const WF = tF.TEXT_SHADOW_WIDTH;
        vF.font = HF, vF.fillStyle = "black";
        for (const tF of [-1, 1])
          for (const HF of [-1, 1]) vF.fillText(FF, jF + WF * tF, pF + WF * HF);
        vF.fillStyle = oF, vF.fillText(FF, jF, pF)
      }(FF.text, jF, pF + oF - tF.VERTICAL_PADDING + 5, yF, null !== (sF = FF.colour) && void 0 !== sF ? sF : "white", qF), JF
    }

    function YF(FF, jF) {
      for (const {
          image: pF,
          x: HF,
          y: oF,
          size: vF
        }
        of FF) jF.imageSmoothingEnabled = !1, jF.drawImage(pF, HF, oF, vF, vF)
    }

    function XF(FF, jF, pF, HF, oF, vF, WF) {
      const KF = tF.TEXT_SHADOW_WIDTH;
      for (const tF of [-1, 1])
        for (const vF of [-1, 1]) QF(FF, jF, pF + KF * tF, HF + KF * vF, oF, WF);
      QF(FF, jF, pF, HF, oF, vF)
    }

    function QF(FF, jF, pF, HF, oF, vF) {
      FF.save(), FF.translate(pF, HF), FF.scale(oF, oF), FF.fillStyle = vF, FF.fill(jF), FF.restore()
    }
  },
  38405: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => rF,
      i: () => pj,
      m: () => GF,
      o: () => wF,
      s: () => cF,
      w: () => uF,
      x: () => vj,
      B: () => SF,
      E: () => UF
    });
    var HF = pF(5631),
      oF = pF(5654),
      vF = pF(36058),
      WF = pF(4842),
      tF = pF(4835),
      KF = pF(1567),
      zF = pF(38316),
      CF = pF(84),
      qF = pF(1396),
      gF = pF(38329),
      iF = pF(38414),
      lF = pF(38416),
      sF = pF(9706),
      ZF = pF(9110),
      yF = pF(9297),
      JF = pF(9415),
      RF = pF(9561),
      DF = pF(9576),
      hF = pF(9588),
      bF = pF(38323);
    const OF = {
        youtube: sF.h,
        "person-military-pointing": ZF.g,
        sparkle: yF.d,
        user: JF.g,
        wifi: RF.faWifi,
        wrench: DF.c,
        zap: hF.f,
        ...gF.c
      },
      YF = new Map(Object.entries(OF).map((FF => {
        let [jF, pF] = FF;
        return [jF, (0, bF.c)(pF)]
      })));
    let XF = !1;
    const QF = new Set;
    var mF = pF(38433);
    const IF = "Jetbrains Mono",
      MF = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      TF = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function LF(FF) {
      return FF.split(",").map((FF => {
        const [jF, pF = jF] = FF.slice(2).split("-");
        return [parseInt(jF, 16), parseInt(pF, 16)]
      }))
    }
    const xF = {
        latin: LF(MF),
        rest: LF(TF)
      },
      fF = new RegExp(`[${xF.rest.map((FF=>{let[jF,pF]=FF;return`\\u{${jF.toString(16)}}-\\u{${pF.toString(16)}}`})).join("")}]`, "u");

    function aF(FF) {
      return jF => {
        console.warn(`[bloxd-wasm-client] the text font's ${FF} file did not load`, jF)
      }
    }
    const VF = 397,
      EF = 1,
      dF = {
        translate: FF => [FF],
        keyBindingText: FF => FF,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let nF = null,
      BF = 0,
      AF = "none";

    function UF() {
      return BF
    }
    const eF = new Set;

    function GF(FF) {
      return eF.add(FF), () => {
        eF.delete(FF)
      }
    }

    function SF() {
      BF++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? AF = "all" : "none" === AF && (AF = "notBoards");
      for (const FF of eF) FF()
    }(0, gF.j)((() => {
      SF(!1)
    })), (0, KF.t)((() => {
      (function() {
        const FF = XF;
        return XF = !1, FF
      })() && SF(!1)
    }));
    const wF = new class {
      constructor(FF) {
        this.loaded = FF, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(IF, `url(${(0,mF.f)()}) format("woff2")`, {
            unicodeRange: MF
          }).load().then((FF => {
            document.fonts.add(FF), this.loaded()
          }), aF("Latin"));
          const FF = new FontFace(IF, `url(${(0,mF.j)()}) format("woff2")`, {
            unicodeRange: TF,
            display: "swap"
          });
          document.fonts.add(FF), FF.loaded.then((() => {
            this.loaded()
          }), aF("rest")), this.rest = FF, this.restWanted && FF.load()
        }
        return this.latin
      }
      loadRest() {
        var FF;
        this.restWanted || (this.restWanted = !0, null === (FF = this.rest) || void 0 === FF || FF.load())
      }
      async untilLoadedFor(FF) {
        await this.load(), this.loadFor(FF), await document.fonts.load(`16px '${IF}'`, FF).catch((jF => {
          console.warn("[bloxd-wasm-client] the text font did not load for", FF, jF)
        }))
      }
      loadFor(FF) {
        !this.restWanted && fF.test(FF) && this.loadRest()
      }
    }(SF);

    function cF(FF) {
      Object.assign(dF, FF), dF.loadsFontRest && wF.loadRest(), SF(!1)
    }

    function uF(FF) {
      FF !== nF && (nF = FF, SF())
    }

    function rF(FF) {
      if ("none" === AF || null === FF) return;
      FF(VF, "all" === AF ? 0 : EF, new Uint8Array(0)) && (AF = "none")
    }
    const kF = new Map,
      PF = new Map;

    function NF(FF, jF, pF) {
      var HF;
      const oF = pF ? `${FF}#${pF.join(",")}` : FF,
        vF = kF.get(oF);
      if (vF) return vF.image;
      const WF = {
        image: null !== (HF = PF.get(oF)) && void 0 !== HF ? HF : null
      };
      return kF.set(oF, WF), jF().then((async FF => {
        if (null === FF) return null;
        const jF = new Image;
        jF.crossOrigin = "anonymous", jF.src = FF, await jF.decode();
        const HF = await createImageBitmap(jF);
        if (!pF) return HF;
        try {
          return function(FF, jF) {
            let [pF, HF, oF] = jF;
            const vF = (0, zF.f)(FF.width, FF.height),
              {
                canvas: WF
              } = vF;
            return vF.drawImage(FF, 0, 0), vF.globalCompositeOperation = "multiply", vF.fillStyle = `rgb(${pF}, ${HF}, ${oF})`, vF.fillRect(0, 0, WF.width, WF.height), vF.globalCompositeOperation = "destination-in", vF.drawImage(FF, 0, 0), WF
          }(HF, pF)
        } finally {
          HF.close()
        }
      })).then((FF => {
        kF.get(oF) === WF && PF.delete(oF), FF !== WF.image && (WF.image = FF, SF(!1))
      }), (jF => {
        console.warn(`[bloxd-wasm-client] text icon ${FF} did not load`, jF), kF.get(oF) === WF && (kF.delete(oF), PF.delete(oF), null !== WF.image && SF(!1))
      })), WF.image
    }(0, iF.e)((() => {
      PF.clear();
      for (const [FF, {
          image: jF
        }] of kF) null !== jF && PF.set(FF, jF);
      kF.clear(), SF(!1)
    }));
    const Fj = new Set(HF.c),
      jj = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function pj() {
      (0, lF.h)().catch((() => {}))
    }

    function Hj(FF) {
      return Fj.has(FF) ? NF(`icon:${FF}`, (async () => {
        var jF, pF;
        return null !== (jF = null === (pF = (0, iF.i)()) || void 0 === pF ? void 0 : pF.textureUrl(FF)) && void 0 !== jF ? jF : (await (0, lF.d)()).ingameIconUrl(FF)
      })) : null
    }
    let oj = "unasked";
    const vj = {
      get canSeeRealPlayerNames() {
        return CF.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return CF.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return nF
      },
      shownPlayerName: FF => (0, qF.e)(FF, dF.hiddenNames),
      translate: (FF, jF) => {
        const pF = "object" === typeof jF && null !== jF ? jF : void 0;
        return dF.translate(FF, (0, qF.g)(pF, dF.hiddenNames))
      },
      keyBindingText: FF => dF.keyBindingText(FF),
      socialBadge: FF => dF.socialBadge(FF, dF.hiddenNames),
      iconImage: function(FF) {
        if (Fj.has(FF)) return Hj(FF);
        if ("unasked" === oj && (oj = "loading", (0, tF.e)().then((() => {
            oj = "in", SF(!1)
          }), (FF => {
            oj = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", FF)
          }))), "in" !== oj) return null;
        const jF = (0, WF.e)(FF),
          pF = void 0 === jF ? void 0 : (0, vF.itemTypeNameOf)(jF);
        if ("Gun" === pF) return null;
        const HF = (0, tF.c)(FF),
          KF = void 0 !== pF && jj.has(pF);
        if (KF && void 0 === HF) return null;
        const zF = void 0 !== jF && "GrayscaleArmour" === (0, vF.itemTypeOf)(jF) || Object.hasOwn(oF.c, FF),
          CF = null !== HF && void 0 !== HF ? HF : FF;
        return NF(KF ? `block:${CF}` : `item:${CF}`, (async () => {
          var FF, jF;
          const pF = (0, iF.i)(),
            HF = await (0, lF.h)();
          return null !== (FF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.textureUrl(CF)) && void 0 !== jF ? jF : HF.itemSpriteUrl(CF)) && void 0 !== FF ? FF : KF ? null : HF.notFoundUrl()
        }), zF ? (0, oF.d)(FF) : void 0)
      },
      effectImage: Hj,
      rankIcon: function(FF) {
        const jF = YF.get(FF);
        if (jF) return jF;
        const pF = (0, KF.h)(FF, (0, KF.n)(FF));
        if (!pF) return (0, KF.l)("brands") && (0, KF.l)("solid") ? QF.has(FF) || (QF.add(FF), console.warn(`[bloxd-wasm-client] unknown rank icon "${FF}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : XF = !0, null;
        const HF = (0, bF.c)(pF);
        return YF.set(FF, HF), HF
      },
      glyphsShown: FF => {
        wF.loadFor(FF)
      }
    }
  },
  38433: (FF, jF, pF) => {
    function HF() {
      return pF(38437)
    }

    function oF() {
      return pF(38443)
    }

    function vF(FF) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
    }
    pF.d(jF, {
      b: () => vF,
      f: () => HF,
      j: () => oF
    })
  },
  43732: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => UF,
      f: () => RF,
      j: () => rF
    });
    var HF = pF(43050),
      oF = pF(43737),
      vF = pF(43784),
      WF = pF(43743),
      tF = pF(40150),
      KF = pF(40152),
      zF = pF(40156),
      CF = pF(40159),
      qF = pF(39594),
      gF = pF(39559),
      iF = pF(39566),
      lF = pF(43748),
      sF = pF(39530),
      ZF = pF(39551),
      yF = pF(39526);

    function JF(FF, jF) {
      return Object.assign((function(FF, pF, HF, oF) {
        return jF(this.featureState, FF, pF, HF, oF)
      }), {
        Cq: FF
      })
    }

    function RF(FF) {
      const jF = class extends lF.b {
          constructor(jF, pF) {
            const HF = (0, ZF.Z)(jF),
              oF = HF && (0, ZF.u)(HF, FF.name);
            for (var vF = arguments.length, WF = new Array(vF > 2 ? vF - 2 : 0), tF = 2; tF < vF; tF++) WF[tF - 2] = arguments[tF];
            super(jF, FF.name, FF.priority, oF ? oF.defines : FF.defines(...WF), !1), this.featureState = void 0, this.featureState = pF, this._pluginManager._addPlugin(this), this._enable(!0), (0, ZF.w)(this._material, FF, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return FF.className
          }
          isCompatible(FF) {
            return FF === yF.c.GLSL || FF === yF.c.WGSL
          }
        },
        pF = (0, sF.j)(FF);
      for (const [HF, oF] of Object.entries(sF.e)) {
        const vF = FF[HF];
        if (vF) {
          const FF = pF[HF];
          Object.defineProperty(jF.prototype, oF, {
            value: JF(vF, FF),
            writable: !0,
            configurable: !0
          })
        }
      }
      return jF
    }
    class DF extends(RF(tF.c)) {}
    var hF = pF(42626),
      bF = pF(43756),
      OF = pF(43762);

    function YF(FF, jF, pF) {
      return (0, OF.d)(pF, jF.urls, (() => async function(FF, jF, pF) {
        const {
          width: HF
        } = FF[0].getSize(), oF = FF.map(((FF, pF) => {
          var oF;
          const vF = Math.round(FF.getSize().height / HF),
            WF = null === jF || void 0 === jF ? void 0 : jF[pF];
          return {
            pixels: WF && WF.byteLength === HF * HF * vF * 4 ? WF : null !== (oF = XF.get(FF.getInternalTexture())) && void 0 !== oF ? oF : FF._readPixelsSync(),
            layers: vF
          }
        })), vF = Math.min(pF.Gl().getCaps().texture2DArrayMaxLayerCount, 256), tF = (0, OF.b)(oF, HF, vF).map((FF => {
          let {
            pixels: jF,
            layers: oF
          } = FF;
          return {
            atlas: new bF.e(jF, HF, HF, oF, hF.d.TEXTUREFORMAT_RGBA, pF, !0, !1, WF.c.NEAREST_NEAREST_MIPLINEAR),
            layers: oF
          }
        }));
        return FF.forEach(((FF, jF) => {
          const HF = FF.getInternalTexture();
          XF.has(HF) || (! function(FF, jF) {
            const pF = jF.createRawTexture(new Uint8Array(4), 1, 1, hF.d.TEXTUREFORMAT_RGBA, !1, !1, WF.c.NEAREST_SAMPLINGMODE);
            FF._hardwareTexture.release(), jF.unbindAllTextures(), pF._swapAndDie(FF, !1)
          }(HF, pF.Gl()), XF.set(HF, oF[jF].pixels))
        })), tF
      }(FF, jF.pixels, pF)))
    }
    const XF = new WeakMap;
    var QF = pF(40165);
    class mF extends(RF(KF.j)) {
      constructor(FF, jF) {
        super(FF, jF), this.loaded = new Set, this.mirrors = void 0, this.mirrors = jF.textures.map((FF => FF.mirror)), jF.useWebGL2 && !jF.imagesPerAtlas.length && jF.textureAtlases.splice(0, jF.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((FF, jF) => {
          FF.onLoadObservable.add((FF => {
            this.setTextureArrayData(FF, jF).catch((FF => {
              console.error(`Failed to build the texture arrays, at atlas ${jF}`, FF)
            }))
          }))
        })), (0, QF.n)(jF, FF.shaderLanguage)
      }
      async setTextureArrayData(FF, jF) {
        const pF = this.featureState,
          {
            width: HF,
            height: oF
          } = FF.getSize(),
          vF = this._material.shaderLanguage;
        if (!pF.useWebGL2) return void(0, QF.i)(this._material, pF, jF, HF, Math.round(oF / HF), vF);
        if (this.loaded.add(jF), this.loaded.size < this.mirrors.length) return;
        const WF = await YF(this.mirrors, pF.sources, this._material.TE());
        (0, QF.e)(this._material, pF, WF, HF, vF)
      }
    }
    var IF = pF(43764),
      MF = pF(43092),
      TF = pF(39408),
      LF = pF(43766),
      xF = pF(43197),
      fF = pF(43078),
      aF = pF(43708),
      VF = pF(39800),
      EF = pF(43775);
    class dF extends IF.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const nF = {
      Mesh: LF.b,
      TransformNode: aF.b,
      oq: IF.d,
      VertexBuffer: IF.f,
      BoundingInfo: MF.d,
      wl: TF.wl,
      ArenaBuffer: dF,
      SubMesh: fF.e,
      VertexData: xF.e,
      MirroredGeometry: EF.d,
      meshFromArrays: EF.h,
      plainMeshFromArrays: EF.l
    };
    (0, VF.g)(nF);
    var BF = pF(39642);
    class AF extends(RF(CF.k)) {
      constructor(FF, jF) {
        if (super(FF, jF), FF instanceof HF.StandardMaterial && jF.dirLightCount > 0) {
          const jF = FF,
            pF = jF._blockDirtyMechanism;
          jF._blockDirtyMechanism = !0, FF.disableLighting = !0, jF._blockDirtyMechanism = pF;
          const HF = (0, ZF.Z)(FF);
          HF && (HF.disableLighting = !0, (0, ZF.Y)(HF))
        }(0, BF.e)(FF)
      }
      dispose(FF) {
        (0, BF.h)(this._material), super.dispose(FF)
      }
    }

    function UF(FF, jF) {
      if (!(jF instanceof HF.StandardMaterial) || jF.specularTexture) return;
      const {
        r: pF,
        g: oF,
        b: vF
      } = jF.specularColor;
      0 === pF && 0 === oF && 0 === vF && (FF.SPECULARTERM = !1)
    }(0, CF.h)({
      disableUnusedSpecularTerm: UF
    });
    var eF = pF(39570),
      GF = pF(39804);
    const SF = new RegExp(`^#define ${zF.b}\\s*$`, "m");
    class wF extends(RF(zF.j)) {
      constructor(FF, jF) {
        super(FF, jF), this.xl = !1, jF.ditherOnlyWhileFading && (GF.f.add(FF), this.prewarmDitherTwins(FF))
      }
      prewarmDitherTwins(FF) {
        const jF = new WeakSet;
        FF.onEffectCreatedObservable.add((pF => {
          let {
            effect: HF,
            subMesh: oF
          } = pF;
          if (this.featureState.prewarmingDither || jF.has(HF)) return;
          jF.add(HF);
          const vF = null === oF || void 0 === oF ? void 0 : oF.getMesh();
          vF && !SF.test(HF.defines) && FF.TE().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(vF) || jF.delete(HF)
          }))
        }))
      }
      prewarmDither(FF) {
        if (this.xl || FF.BX()) return !1;
        const jF = new fF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(FF, jF)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== jF.effect
      }
      dispose(FF) {
        this.xl = !0, super.dispose(FF)
      }
    }
    class cF extends(RF(qF.e)) {}
    const uF = new Map;

    function rF(FF, jF) {
      uF.set(FF, jF)
    }
    rF(tF.c, DF), rF(KF.j, mF), rF(zF.j, wF), rF(CF.k, AF), rF(qF.e, cF), (0, gF.c)({
      create: (FF, jF) => {
        const pF = new HF.StandardMaterial(FF.name, jF);
        return (0, eF.s)(FF, pF), pF.detailMap._pluginDefineNames
      },
      write: (FF, jF, pF) => {
        (0, eF.Z)(FF.mirror, jF, pF)
      },
      addFeature: (FF, jF, pF) => {
        const HF = uF.get(jF.feature);
        if (!HF) throw new Error(`${jF.feature.name} has no plugin class (registerPluginClass)`);
        new HF(FF.mirror, jF.state, ...pF)
      },
      texture: (FF, jF, pF) => {
        let {
          url: HF,
          noMipmap: oF,
          invertY: vF,
          samplingMode: tF,
          data: KF,
          sets: zF
        } = pF;
        if (!KF) {
          const pF = new WF.c(HF, jF, oF, vF, tF);
          return Object.assign(pF, zF), void(0, iF.H)(FF, pF)
        }
        const CF = {},
          qF = new Promise(((FF, jF) => {
            CF.onLoad = FF, CF.onError = (FF, pF) => {
              jF(new Error(`${KF.context}: ${(null===pF||void 0===pF?void 0:pF.message)||FF||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: gF,
            bytes: lF,
            label: sF
          } = KF,
          ZF = {
            noMipmap: oF,
            invertY: !1,
            samplingMode: tF,
            ...CF,
            mimeType: gF,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          yF = new WF.c(null, jF, ZF);
        eF.v.set(yF, qF), Object.assign(yF, zF), yF.updateURL(HF, lF);
        const JF = yF.getInternalTexture();
        JF && (JF.label = sF), FF.uvSet = yF.coordinatesIndex, FF.matrix.set((0, eF.O)(yF)), (0, iF.H)(FF, yF)
      },
      cube: (FF, jF, pF) => {
        let {
          rootUrl: HF,
          files: vF,
          noMipmap: tF,
          luminance: KF
        } = pF;
        const {
          samplingMode: zF
        } = FF.sampler, CF = zF === (0, iF.y)(tF) ? null : () => {
          (0, eF.M)(qF, zF)
        }, qF = new oF.b(HF, jF, null, tF, vF, CF, null, (0, iF.v)(KF));
        qF.coordinatesMode = WF.c.SKYBOX_MODE, (0, iF.H)(FF, qF)
      },
      canvas: (FF, jF, pF) => {
        let {
          width: HF,
          height: oF,
          mipmaps: tF,
          samplingMode: KF,
          hasAlpha: zF = !1,
          wrap: CF = WF.c.CLAMP_ADDRESSMODE
        } = pF;
        const qF = new vF.d(jF, {
          width: HF,
          height: oF
        }, FF, tF, KF);
        qF.hasAlpha = zF, qF.wrapU = CF, qF.wrapV = CF;
        const gF = (0, eF.D)(qF);
        return (0, eF.F)(gF, qF), gF
      }
    })
  },
  43775: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => qF,
      l: () => gF
    });
    var HF = pF(43764),
      oF = pF(42878),
      vF = pF(43092),
      WF = pF(43200),
      tF = pF(43766),
      KF = pF(43197),
      zF = pF(39687);
    class CF extends WF.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (FF, jF) => {
          this.releaseUnlessInstanced(jF)
        }, this.onLinked = null
      }
      link(FF) {
        var jF;
        (0, zF.m)(FF), this.model = FF, null === (jF = this.onLinked) || void 0 === jF || jF.call(this, FF)
      }
      relink() {
        this.release();
        const FF = [];
        for (const oF of Object.values(this._vertexBuffers))
          if (!oF.getIsInstanced()) {
            const {
              byteOffset: jF,
              byteStride: pF,
              type: HF,
              normalized: vF
            } = oF;
            FF.push({
              kind: oF.getKind(),
              data: oF.getData(),
              offset: jF,
              stride: pF,
              components: oF.getSize(),
              glType: HF,
              isNormalized: vF
            })
          } const jF = this._indices.length ? this._indices : null,
          {
            minimum: pF,
            maximum: HF
          } = this.extend;
        this.link(new zF.g(FF, jF, this.getTotalVertices(), new Float64Array(pF.RvF()), new Float64Array(HF.RvF())))
      }
      copy(FF) {
        if (!this.model) return super.copy(FF);
        const jF = new CF(FF, this.TE()),
          pF = this.DvF(void 0, !0);
        pF && jF.setIndices(pF);
        let WF = !1;
        for (const vF in this._vertexBuffers) {
          const FF = this._vertexBuffers[vF],
            pF = FF.getData();
          if (!pF) continue;
          const tF = FF.getSize(),
            {
              type: KF,
              byteOffset: zF,
              byteStride: CF,
              normalized: qF
            } = FF;
          WF ||= FF.isUpdatable();
          const gF = FF.getIsInstanced() ? (pF instanceof Array ? 4 * pF.length : pF.byteLength) / CF : this.getTotalVertices(),
            iF = (0, oF.s)(pF, tF, KF, zF, CF, gF, !0),
            lF = {
              updatable: FF.isUpdatable(),
              stride: tF,
              type: KF,
              normalized: qF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            };
          jF.setVerticesBuffer(new HF.f(this.Gl(), iF, vF, lF), gF)
        }
        return jF._updatable = WF, jF._boundingInfo = new vF.d(this.extend.minimum, this.extend.maximum), jF.relink(), jF
      }
      static mergeMeshes(FF, jF, pF, HF, oF, vF) {
        const KF = FF[0].TE(),
          zF = new tF.b(FF[0].name + "_merged", KF),
          qF = new CF(WF.b.RandomId(), KF, void 0, !1, zF);
        try {
          if (!tF.b.MergeMeshes(FF, jF, pF, zF, oF, vF)) return zF.dispose(), null
        } catch (gF) {
          throw zF.dispose(), gF
        }
        return qF.relink(), zF
      }
      removeVerticesData(FF) {
        this.releaseUnlessInstanced(FF), super.removeVerticesData(FF)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(FF) {
        var jF;
        FF && null !== (jF = this.getVertexBuffer(FF)) && void 0 !== jF && jF.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, zF.x)(this.model), this.model = null)
      }
    }

    function qF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tF.b(FF, pF);
      const oF = (0, zF.k)(jF),
        {
          positions: vF,
          normals: qF,
          uvs: gF,
          indices: iF,
          named: lF = {}
        } = jF,
        sF = new KF.e;
      sF.positions = vF, sF.normals = null !== qF && void 0 !== qF ? qF : null, sF.uvs = null !== gF && void 0 !== gF ? gF : null, sF.indices = iF;
      const ZF = new CF(WF.b.RandomId(), pF, sF, !1, HF);
      for (const {
          kind: WF,
          components: tF
        }
        of oF.vertexAttributes) WF in lF && HF.setVerticesData(WF, lF[WF], !1, tF);
      return ZF.link(oF), HF
    }

    function gF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const oF = new tF.b(FF, pF),
        {
          positions: vF,
          normals: WF,
          uvs: zF,
          indices: CF
        } = jF;
      return Object.assign(new KF.e, {
        positions: vF,
        normals: WF,
        uvs: zF,
        indices: CF
      }).applyToMesh(oF, HF), oF
    }
  },
  43762: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      const HF = jF * jF * 4,
        oF = FF[0].layers,
        vF = oF * (FF.length - 1) + FF[FF.length - 1].layers,
        WF = new Uint8Array(vF * HF);
      FF.forEach(((jF, pF) => {
        const vF = pF + 1 < FF.length ? Math.min(jF.layers, oF) : jF.layers;
        WF.set(new Uint8Array(jF.pixels.buffer, jF.pixels.byteOffset, vF * HF), pF * oF * HF)
      }));
      const tF = Math.max(1, Math.min(vF, pF || vF));
      if (tF === vF) return [{
        pixels: WF,
        layers: vF
      }];
      const KF = [];
      for (let zF = 0; zF < vF; zF += tF) {
        const FF = Math.min(vF, zF + tF);
        KF.push({
          pixels: WF.slice(zF * HF, FF * HF),
          layers: FF - zF
        })
      }
      return KF
    }
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const oF = new WeakMap;

    function vF(FF, jF, pF) {
      var HF, vF;
      const WF = null !== (HF = oF.get(FF)) && void 0 !== HF ? HF : new Map;
      oF.set(FF, WF);
      const tF = null !== (vF = WF.get(jF[0])) && void 0 !== vF ? vF : [];
      WF.set(jF[0], tF);
      const KF = tF.find((FF => FF.urls.length === jF.length && FF.urls.every(((FF, pF) => FF === jF[pF]))));
      if (KF) return KF.built;
      const zF = {
        urls: [...jF],
        built: pF()
      };
      return tF.push(zF), zF.built.catch((() => {
        tF.splice(tF.indexOf(zF), 1)
      })), zF.built
    }
  },
  38437: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38443: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);