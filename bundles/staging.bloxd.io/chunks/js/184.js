export const id = 184;
export const ids = [184];
export const modules = {
  10819: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => oF,
      h: () => GF,
      k: () => rF,
      m: () => bF,
      o: () => QF
    });
    var KF = IF(34),
      sF = IF(2293),
      AF = IF(1661),
      uF = IF(1649);
    const iF = FF => {
        var cF, IF;
        return (0, uF.h)() && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getGlyphForNoaAction(FF)) && void 0 !== cF ? cF : null
      },
      bF = "controllerGlyph:",
      oF = FF => {
        var cF, IF;
        return null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconName(FF)) && void 0 !== cF ? cF : `${bF}xbox/${FF}`
      },
      rF = FF => FF.startsWith(bF),
      GF = FF => {
        var cF, IF;
        return rF(FF) && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconUrl(FF)) && void 0 !== cF ? cF : null
      },
      kF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uF.c, sF.e, sF.d],
      QF = FF => {
        const cF = kF.map((cF => KF.k.subscribe(cF, FF)));
        return () => {
          for (const FF of cF) KF.k.unsubscribe(FF)
        }
      }
  },
  44481: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => QF,
      d: () => oF,
      g: () => GF,
      j: () => rF,
      m: () => kF
    });
    var KF = IF(432),
      sF = IF(3444),
      AF = IF(40149),
      uF = IF(40524);
    class iF {
      constructor(FF, cF) {
        this.pose = FF, this.nodes = void 0, this.nodes = FF.boneNames.map((FF => cF.get(FF)))
      }
      write(FF) {
        this.pose.pose(FF), (0, uF.o)(this.pose, this.nodes)
      }
    }

    function bF(FF) {
      FF.unfreezeWorldMatrix();
      for (const cF of FF.getChildren()) bF(cF)
    }
    async function oF(FF, cF, IF, KF) {
      let {
        keepTransforms: sF,
        backFaceCulling: uF
      } = KF;
      const iF = await (0, AF.n)(cF, FF),
        oF = (0, AF.h)(null !== IF && void 0 !== IF ? IF : cF, FF, void 0, uF);
      (0, AF.r)(iF, oF, {
        keepTransforms: sF,
        backFaceCulling: uF,
        onProcessedMesh: cF => {
          FF.tuF(cF, !1), cF.isVisible = !1
        }
      });
      for (const AF of iF.rootNodes) bF(AF);
      return iF
    }

    function rF(FF, cF) {
      for (const IF of [FF, ...FF.getChildMeshes()]) "isVisible" in IF && (IF.isVisible = cF)
    }

    function GF(FF) {
      const cF = new Map;
      for (const IF of FF.getNodes()) cF.set(IF.name, IF);
      return cF
    }

    function kF(FF, cF, IF, KF) {
      rF(FF, !0), (0, AF.y)(FF, cF.overlayColour), IF.attachTransformNode(FF, KF, IF.getNamedNode(KF, cF.destNode))
    }
    class QF {
      constructor(FF, cF, IF) {
        this.bB = FF, this.thinInstMgr = cF, this.Xw = IF, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(FF, cF, IF) {
        const KF = (0, AF.k)(FF, cF);
        return KF in this.modelCache || (this.modelCache[KF] = (async () => {
          try {
            const KF = GF(await oF(this.bB, FF, cF, {
                keepTransforms: void 0 !== IF,
                backFaceCulling: !1
              })),
              sF = void 0 === IF ? null : (0, uF.k)(IF, (FF => {
                const cF = KF.get(FF);
                return cF ? (0, uF.i)(cF) : null
              }));
            return {
              nodesByName: KF,
              bones: null === sF ? null : new iF(sF, KF)
            }
          } catch (sF) {
            throw delete this.modelCache[KF], console.error(`Failed to load preview attachment ${KF}:`, sF), sF
          }
        })()), this.modelCache[KF]
      }
      async update(FF, cF) {
        var IF;
        const {
          thinInstMgr: AF,
          Xw: uF
        } = this;
        this.cosmeticNames[FF] = cF;
        const iF = this.attachmentsByType[FF];
        if (iF)
          for (const {
              mesh: sF,
              destNode: oF,
              bones: GF
            }
            of iF) {
            null !== GF && (0, KF.ib)(this.shownBones, GF), rF(sF, !1);
            const FF = AF.getNamedNode(uF, oF);
            AF.detachTransformNodeIfFound(sF, uF, FF)
          }
        this.attachmentsByType[FF] = [];
        const bF = (0, sF.j)(FF, cF);
        if (null !== bF && void 0 !== bF && null !== (IF = bF.attachments) && void 0 !== IF && IF.length)
          for (const KF of bF.attachments) {
            let IF;
            try {
              IF = await this.loadModel(KF.modelGlb, KF.texture, KF.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[FF] !== cF) return;
            const sF = IF.nodesByName.get(KF.modelNode);
            sF ? (kF(sF, KF, AF, uF), this.attachmentsByType[FF].push({
              mesh: sF,
              destNode: KF.destNode,
              bones: IF.bones
            }), null !== IF.bones && this.shownBones.push(IF.bones)) : console.error(`Preview attachment node ${KF.modelNode} not found in ${KF.modelGlb}`)
          }
      }
      writePoses(FF) {
        for (const cF of this.shownBones) cF.write(FF)
      }
    }
  },
  44559: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      openCharacterPreview: () => ec
    });
    var KF = IF(41082),
      sF = IF(2707),
      AF = IF(718),
      uF = IF(40133),
      iF = IF(3450),
      bF = IF(40123),
      oF = IF(43286),
      rF = IF(43543),
      GF = IF(44453),
      kF = IF(40068),
      QF = IF(43705),
      YF = IF(40175),
      zF = IF(43718),
      BF = IF(44508),
      JF = IF(40065),
      SF = IF(44481),
      VF = IF(44479),
      tF = IF(40253),
      RF = IF(41776),
      pF = IF(40278),
      fF = IF(42180),
      MF = IF(42191),
      eF = IF(42152),
      DF = IF(4970),
      LF = IF(40524);
    const CF = [0, 1, 0];
    class xF {
      constructor(FF) {
        this.node = FF, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const cF of FF.getChildTransformNodes()) this.nodesByName.set(cF.name, cF), this.rests.set(cF.name, (0, LF.i)(cF))
      }
      play(FF, cF) {
        const IF = this.clip(FF);
        IF && (IF.pose.pose(cF), (0, LF.o)(IF.pose, IF.nodes))
      }
      clip(FF) {
        let cF = this.clips.get(FF);
        if (void 0 === cF) {
          const IF = (0, LF.k)(FF, (FF => {
            var cF;
            return null !== (cF = this.rests.get(FF)) && void 0 !== cF ? cF : null
          }));
          cF = IF && {
            pose: IF,
            nodes: IF.boneNames.map((FF => this.nodesByName.get(FF)))
          }, this.clips.set(FF, cF)
        }
        return cF
      }
    }

    function aF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new kF.vY(FF[0] * cF, FF[1] * cF, FF[2] * cF)
    }
    class qF {
      constructor(FF, cF) {
        this.bB = FF, this.scale = cF, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(FF) {
        var cF;
        this.petName = FF, null === (cF = this.shownPet) || void 0 === cF || cF.node.pR(!1), this.shownPet = null;
        const IF = (0, pF.e)(FF);
        if (!IF) return;
        let KF;
        try {
          KF = await this.petNode(IF.model)
        } catch {
          return
        }
        this.petName === FF && (KF.node.pR(!0), this.shownPet = KF)
      }
      setAura(FF) {
        const cF = (0, pF.d)(FF);
        return FF === this.auraName && cF === this.auraTuning || (this.auraName = FF, this.auraTuning = cF, this.auraDrawn = this.showAura(FF, cF)), this.auraDrawn
      }
      async showAura(FF, cF) {
        var IF, KF, sF;
        const AF = ++this.auraSeq;
        if (null === (IF = this.aura) || void 0 === IF || IF.dispose(!1), this.aura = null, !cF) return;
        const uF = await (0, RF.i)().catch((cF => (console.error(`Couldn't load the preview's particles for ${FF}:`, cF), null)));
        if (!uF || AF !== this.auraSeq) return;
        const {
          scale: iF
        } = this, {
          opts: bF,
          half: oF
        } = (0, MF.d)(cF), rF = uF(this.bB, `aura|${FF}`, bF.capacity), GF = this.particleTexture(cF.particles.texture);
        rF.texture = GF, (0, eF.c)(rF, {
          ...bF,
          minSize: bF.minSize * iF,
          maxSize: bF.maxSize * iF,
          minEmitPower: bF.minEmitPower * iF,
          maxEmitPower: bF.maxEmitPower * iF,
          gravity: bF.gravity && [bF.gravity[0] * iF, bF.gravity[1] * iF, bF.gravity[2] * iF]
        }), rF.emitRate = bF.emitRate, rF.createBoxEmitter(aF(null !== (KF = bF.dir1) && void 0 !== KF ? KF : CF), aF(null !== (sF = bF.dir2) && void 0 !== sF ? sF : CF), aF(oF, -iF), aF(oF, iF));
        const [QF, YF, zF] = cF.offset;
        rF.emitter = new kF.vY(QF * iF, (YF - 1) * iF, zF * iF), rF.start(), this.aura = rF;
        const BF = GF.mirror;
        BF.isReady() || BF.loadingError || await new Promise((cF => {
          BF.onLoadObservable.addOnce((() => {
            cF()
          })), BF.getInternalTexture().onErrorObservable.addOnce((IF => {
            let {
              message: KF
            } = IF;
            console.error(`Preview aura ${FF}'s texture failed to load: ${KF}`), cF()
          }))
        }))
      }
      writePose(FF) {
        var cF;
        if (!this.shownPet) return;
        const IF = (0, pF.e)(this.petName),
          {
            scale: KF
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, IF);
        const [sF, AF, uF] = IF.followOffset, {
          node: iF
        } = this.shownPet;
        iF.position.set(sF * KF, (AF + (0, fF.l)(IF, FF) - 1) * KF, uF * KF), iF.rotation.y = IF.yawOffset, iF.HG.RIF(IF.scale * KF), null !== (cF = IF.clips) && void 0 !== cF && cF.fly && this.shownPet.play(IF.clips.fly, FF)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(FF, cF) {
        var IF, KF, sF;
        const {
          node: AF
        } = FF;
        AF.position.RIF(0), AF.rotation.y = cF.yawOffset, AF.HG.RIF(1);
        const uF = null !== (IF = null === (KF = cF.clips) || void 0 === KF ? void 0 : KF.perch) && void 0 !== IF ? IF : null === (sF = cF.clips) || void 0 === sF ? void 0 : sF.fly;
        uF && FF.play(uF, 0);
        const {
          min: iF,
          max: bF
        } = AF.getHierarchyBoundingVectors(!0), oF = 2 * this.scale / (bF.y - iF.y);
        AF.HG.RIF(oF), AF.position.set(-(iF.x + bF.x) / 2 * oF, -(iF.y + bF.y) / 2 * oF, -(iF.z + bF.z) / 2 * oF)
      }
      petNode(FF) {
        let cF = this.petNodes.get(FF);
        return cF || (cF = (0, SF.d)(this.bB, FF, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((cF => {
          const IF = new VF.d(`pet|${FF}`, this.bB);
          IF.pR(!1);
          for (const FF of cF.rootNodes) FF.parent = IF, (0, SF.j)(FF, !0);
          return new xF(IF)
        }), (cF => {
          throw this.petNodes.delete(FF), console.error(`Failed to load preview pet ${FF}:`, cF), cF
        })), this.petNodes.set(FF, cF)), cF
      }
      particleTexture(FF) {
        let cF = this.particleTextures.get(FF);
        return cF || (cF = (0, tF.u)(this.bB, (0, DF.f)(FF)), this.particleTextures.set(FF, cF)), cF
      }
    }
    var PF = IF(43865),
      TF = IF(43880),
      dF = IF(43894);

    function XF(FF) {
      const cF = [],
        IF = [],
        KF = [],
        sF = [],
        AF = void 0 !== FF.width ? FF.width : void 0 !== FF.size ? FF.size : 1,
        uF = void 0 !== FF.height ? FF.height : void 0 !== FF.size ? FF.size : 1,
        iF = 0 === FF.sideOrientation ? 0 : FF.sideOrientation || TF.d.DEFAULTSIDE,
        bF = AF / 2,
        oF = uF / 2;
      IF.push(-bF, -oF, 0), KF.push(0, 0, -1), sF.push(0, dF.e ? 1 : 0), IF.push(bF, -oF, 0), KF.push(0, 0, -1), sF.push(1, dF.e ? 1 : 0), IF.push(bF, oF, 0), KF.push(0, 0, -1), sF.push(1, dF.e ? 0 : 1), IF.push(-bF, oF, 0), KF.push(0, 0, -1), sF.push(0, dF.e ? 0 : 1), cF.push(0), cF.push(1), cF.push(2), cF.push(0), cF.push(2), cF.push(3), TF.d._ComputeSides(iF, IF, cF, KF, sF, FF.frontUVs, FF.backUVs);
      const rF = new TF.d;
      return rF.indices = cF, rF.positions = IF, rF.normals = KF, rF.uvs = sF, rF
    }

    function yF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const KF = new PF.b(FF, IF);
      cF.sideOrientation = PF.b._GetDefaultSideOrientation(cF.sideOrientation), KF._originalBuilderSideOrientation = cF.sideOrientation;
      return XF(cF).applyToMesh(KF, cF.updatable), cF.sourcePlane && (KF.translate(cF.sourcePlane.normal, -cF.sourcePlane.d), KF.setDirection(cF.sourcePlane.normal.scale(-1))), KF
    }
    let lF = !1;
    lF || (lF = !0, TF.d.CreatePlane = XF, PF.b.CreatePlane = (FF, cF, IF, KF, sF) => yF(FF, {
      size: cF,
      width: cF,
      height: cF,
      sideOrientation: sF,
      updatable: KF
    }, IF));
    var HF = IF(44553),
      OF = IF(44536),
      UF = IF(38813),
      hF = IF(38834),
      mF = IF(38910),
      nF = IF(41900),
      ZF = IF(41909),
      jF = IF(41903);
    class NF {
      constructor(FF, cF) {
        this.scale = cF, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new HF.b("previewNametag", this.canvas, FF, !1, BF.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const IF = new zF.StandardMaterial("previewNametag", FF);
        IF.diffuseTexture = this.texture, IF.useAlphaFromDiffuseTexture = !0, IF.emissiveColor = YF.Color3.White(), IF.disableLighting = !0, this.plane = yF("previewNametag", {
          size: 1
        }, FF), this.plane.material = IF, this.plane.billboardMode = OF.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = jF.d, this.plane.rB = !1, this.plane.pR(!1)
      }
      set(FF) {
        var cF;
        if (FF !== this.shown) {
          if (this.shown = FF, null === (cF = this.stopRedrawing) || void 0 === cF || cF.call(this), this.stopRedrawing = null, null === FF || void 0 === FF || !FF.name) return this.heightPx = 0, void this.plane.pR(!1);
          mF.f.untilLoadedFor(FF.name).then((() => {
            this.shown === FF && (this.draw(FF), this.stopRedrawing = (0, mF.d)((() => {
              this.draw(FF)
            })))
          }))
        }
      }
      update(FF, cF) {
        if (0 === this.heightPx) return;
        const IF = -this.scale,
          KF = ZF.b + cF,
          sF = KF * this.scale + IF,
          AF = FF.position,
          uF = Math.hypot(AF.x, AF.y - sF, AF.z) / this.scale,
          iF = 2 * uF * Math.tan(FF.fov / 2) * FF.gY().getAspectRatio(FF),
          bF = Math.min((0, ZF.e)(uF), .9 * iF / (nF.b.TEXT_PLANE_RATIO * this.widthPx)),
          oF = bF * nF.b.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, IF + (KF + .5 * oF - .05) * this.scale, 0);
        const rF = bF * nF.b.TEXT_PLANE_RATIO * this.scale;
        this.plane.HG.set(rF * this.widthPx, rF * this.heightPx, 1)
      }
      draw(FF) {
        const cF = (0, UF.e)(this.canvas),
          IF = (0, hF.e)({
            name: FF.name,
            ranks: FF.ranks,
            colour: FF.nameColour,
            mesh: !0
          }, cF, mF.o);
        if (null === IF) return this.heightPx = 0, void this.plane.pR(!1);
        this.texture.scaleTo(Math.ceil(2 * IF.width), Math.ceil(2 * IF.height)), cF.scale(2, 2), IF.draw(cF), this.texture.update(), this.widthPx = IF.width, this.heightPx = IF.height, this.plane.pR(!0)
      }
    }
    var wF = IF(147),
      EF = IF(42186);
    const gF = ZF.b - .05;
    class WF {
      constructor(FF, cF, IF) {
        this.camera = FF, this.scale = cF, this.pitch = IF, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(FF, cF) {
        this.worn.set(FF, cF), this.raise()
      }
      setFits(FF) {
        this.fits = FF, this.raise()
      }
      orbit(FF) {
        this.raiseTo(0), FF(), this.raise()
      }
      raise() {
        let FF = 0;
        for (const [IF, KF] of this.worn) {
          var cF;
          FF = Math.max(FF, null !== (cF = (0, wF.d)(EF.b[IF], KF)) && void 0 !== cF ? cF : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, FF / 64 + .1 - gF) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(FF) {
        const {
          fov: cF
        } = this.camera, IF = this.pitch, KF = FF => Math.cos(IF) + Math.sin(IF) * Math.tan(IF - Math.PI / 2 + FF), sF = (FF - this.applied) / (KF(cF / 2) - KF(-cF / 2));
        this.camera.radius += sF, this.camera.target.y -= sF * KF(-cF / 2), this.applied = FF
      }
    }
    var vF = IF(40141),
      Fc = (IF(44488), IF(43935), IF(44491), IF(36538)),
      cc = IF(38800),
      Ic = IF(44566);
    let Kc, sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc;
    const Bc = 8.33,
      Jc = document.createElement("canvas");
    async function Sc() {
      await new Promise((FF => {
        setTimeout((() => {
          FF()
        }), 100)
      }))
    }
    Jc.classList.add("CharCustomisationPreviewCanvas");
    const Vc = {};

    function tc(FF, cF) {
      if (!uc) return;
      const uF = (0, sF.h)();
      if (uF.DH(!1), KF.b.Player.meshApi.updatePlayerCosmetic(uF.lN, oc, FF, cF, !0), Yc.wear(FF, cF), "cape" === FF)
        if (cF === AF.i) ic.pR(!1);
        else {
          ic.pR(!0);
          ic.material.diffuseTexture = new BF.b(IF(41843)(`./cape_${cF}.png`), ic.vN(), {
            invertY: !1,
            samplingMode: BF.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === FF ? Vc.pet = kc.setPet(cF) : "aura" === FF ? Vc.aura = kc.setAura(cF) : Vc[FF] = Gc.update(FF, cF)
    }

    function Rc(FF, cF) {
      const [IF, KF] = (0, cc.g)(FF, cF, window.devicePixelRatio);
      Kc.setSize(Math.max(IF, Math.floor(FF)), Math.max(KF, Math.floor(cF)))
    }
    let pc = 0;
    class fc {
      constructor(FF, cF) {
        var IF;
        this.framing = cF, this.ready = zc, this.dev = {
          canvas: () => Jc,
          captureFrame: FF => (0, Ic.e)((() => this.closed ? null : Jc), (FF => {
            const cF = Ac.onAfterRenderObservable.addOnce(FF);
            return () => {
              Ac.onAfterRenderObservable.remove(cF)
            }
          }), FF),
          isolateHead(FF) {
            const cF = bc.getNodeNames(oc);
            for (let IF = 0; IF < cF.length; IF++) "HeadMesh" !== cF[IF] && "__root__" !== cF[IF] && "TorsoNode" !== cF[IF] && bc.setNodeEnabled(oc, IF, !1);
            if (FF) {
              const FF = bc.getNamedNode(oc, "HeadMesh");
              bc.setNodeDisableColorWrite(oc, FF, !0, (FF => {
                const cF = new zF.StandardMaterial(`${FF.name}_depthOnly`, FF.vN());
                return cF.disableColorWrite = !0, cF
              }))
            }
            bc.setPosition(oc, 0, -12, 0), Qc.set(null), tc("pet", "pet_none"), tc("aura", "aura_none")
          },
          fitOutfit: FF => {
            Yc.setFits(FF && "player" === this.framing)
          },
          isolatePet() {
            const FF = bc.getNodeNames(oc).length;
            for (let cF = 0; cF < FF; cF++) bc.setNodeEnabled(oc, cF, !1);
            ic.pR(!1), tc("aura", "aura_none"), Qc.set(null), kc.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (IF = Qc) || void 0 === IF || IF.set(null);
        const KF = FF.getBoundingClientRect();
        Rc(KF.width, KF.height), pc++, Kc.stopRenderLoop(), Kc.runRenderLoop((() => {
          var FF, cF, IF, KF;
          null === (FF = rc) || void 0 === FF || FF.render(Kc.getDeltaTime());
          const sF = performance.now() / 1e3;
          null === (cF = Gc) || void 0 === cF || cF.writePoses(sF), null === (IF = kc) || void 0 === IF || IF.writePose(sF), null === (KF = Qc) || void 0 === KF || KF.update(sc, Yc.rise), Ac.render()
        }))
      }
      isReady() {
        return !!uc
      }
      setCosmetic(FF, cF) {
        tc(FF, cF)
      }
      setNametag(FF) {
        var cF;
        null === (cF = Qc) || void 0 === cF || cF.set(FF)
      }
      playEmote(FF) {
        if (!rc) return;
        if (!FF) return void rc.stopAnimation(bF.e.Emote);
        const cF = (0, uF.d)((0, iF.g)(FF).animation);
        rc.startAnimation(cF, bF.e.Emote, 0, iF.c)
      }
      async untilDrawn(FF) {
        if (await Sc(), "cape" === FF && ic) {
          const FF = ic.material,
            cF = null === FF || void 0 === FF ? void 0 : FF.diffuseTexture;
          cF && !cF.isReady() && (await new Promise((FF => {
            cF.onLoadObservable.addOnce((() => {
              FF()
            }))
          })), await Sc())
        }
        Vc[FF] && (await Vc[FF], await Sc()), await Ac.whenReadyAsync(), await new Promise((FF => {
          Ac.onAfterRenderObservable.addOnce((() => {
            FF()
          }))
        }))
      }
      setOrbit(FF) {
        Mc(FF)
      }
      resetCamera() {
        sc.inertialAlphaOffset = 0, sc.inertialBetaOffset = 0, sc.inertialRadiusOffset = 0, Yc.setFits("player" === this.framing), Mc(Fc.e[this.framing])
      }
      resize(FF, cF) {
        Rc(FF, cF)
      }
      close() {
        var FF;
        this.closed || (this.closed = !0, pc--, 0 === pc && (Kc.stopRenderLoop(), null === (FF = Qc) || void 0 === FF || FF.set(null)))
      }
    }

    function Mc(FF) {
      let {
        yaw: cF,
        pitch: IF,
        radius: KF,
        target: sF
      } = FF;
      Yc.orbit((() => {
        sc.alpha = cF, sc.beta = IF, KF && (sc.radius = KF), sF && sc.target.set(sF[0], sF[1], sF[2])
      }))
    }

    function ec(FF, cF) {
      return FF.appendChild(Jc), Kc || function() {
        Kc = new oF.d(Jc, !0, {
          preserveDrawingBuffer: !0
        });
        const FF = (0, sF.h)();
        Kc.RuF = FF.UG.engine.RuF, Ac = new rF.c(Kc), Ac.clearColor = new YF.c(0, 0, 0, 0), Ac.ambientColor = new YF.Color3(1, 1, 1), sc = new GF.c("JJ", 0, 0, 1, kF.vY.Zero(), Ac), sc.attachControl(Jc, !0), sc.panningSensibility = 0, Yc = new WF(sc, Bc, Fc.e.player.pitch), zc = (0, KF.t)("Player", Ac, !0).then((cF => {
          uc = cF.meshApi, ic = cF.capeMesh, bc = FF.UG.Jw, oc = (0, KF.k)("Player", Bc, !0, !0), bc.setPosition(oc, 0, -Bc, 0);
          const IF = bc.getNamedNode(oc, "BodyMesh");
          bc.attachTransformNode(ic, oc, IF), bc.set(oc, "aOpacity", 1), bc.zW(oc, "aOpacity", 1), Gc = new SF.b(Ac, bc, oc), kc = new qF(Ac, Bc), Qc = new NF(Ac, Bc), rc = new JF.AnimatorState, rc.Nk = FF, rc.thinInstMgr = bc, rc.Xw = oc, rc.PAF = bc.NAF(oc, 0), rc.modelLifeformType = "Player", rc.nodeNameAliases = (0, vF.e)("Player").nodeNameAliases;
          const sF = ic.iW().boundingBox;
          ic.position.y = ((24 - sF.maximum.y + sF.minimum.y) / 2 - 1 / 32) / Bc, ic.position.z = -1 / Bc, ic.rotationQuaternion = null;
          const AF = Math.PI / 18,
            uF = sF.maximum.y / Bc;
          ic.rotation.x = AF;
          const iF = Math.cos(AF),
            bF = Math.sin(AF);
          ic.position.y += uF * (1 - iF) + 0 * bF, ic.position.z -= uF * bF + 0 * (1 - iF);
          const oF = new zF.StandardMaterial("capeMaterial", ic.vN());
          ic.material = oF;
          const rF = new YF.Color3(1, 1, 1);
          oF.diffuseColor = new YF.Color3, oF.specularColor = new YF.Color3, oF.emissiveColor = new YF.Color3, oF.ambientColor = new YF.Color3, rF.scaleToRef(.43, oF.diffuseColor), rF.scaleToRef(1.75, oF.ambientColor), oF.freeze();
          const GF = new QF.d("light", new kF.vY(-.1, 1, -.3), Ac);
          GF.diffuse = new YF.Color3(1, 1, 1), GF.specular = new YF.Color3(1, 1, 1), GF.groundColor = new YF.Color3(.5, .5, .5)
        }))
      }(), new fc(FF, cF)
    }
  },
  44491: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CapeMaterialPlugin: () => tF,
      HueTintMaterialPlugin: () => RF,
      LifeformMaterialPlugin: () => pF,
      OverlayMaterialPlugin: () => fF
    });
    var KF = IF(44494),
      sF = IF(40990);
    class AF extends((0, KF.h)(sF.b)) {}(0, KF.i)(sF.b, AF);
    var uF = IF(40321);
    class iF extends((0, KF.h)(uF.h)) {}(0, KF.i)(uF.h, iF);
    var bF = IF(40833);
    class oF extends((0, KF.h)(bF.i)) {}(0, KF.i)(bF.i, oF);
    var rF = IF(40341),
      GF = IF(43718),
      kF = IF(40337);
    class QF extends((0, KF.h)(kF.e)) {
      constructor(FF, cF, IF) {
        super(FF, cF, IF), (0, rF.l)(FF)
      }
      dispose(FF) {
        (0, rF.p)(this._material), super.dispose(FF)
      }
    }(0, KF.i)(kF.e, QF), (0, kF.h)({
      disableUnusedSpecularTerm: KF.d,
      isLightingDisabled: FF => FF instanceof GF.StandardMaterial && FF.disableLighting
    });
    var YF = IF(41728);
    class zF extends((0, KF.h)(YF.f)) {}(0, KF.i)(YF.f, zF);
    var BF = IF(41839),
      JF = IF(40188),
      SF = IF(41114),
      VF = IF(40333);
    class tF extends((0, KF.h)(BF.d)) {}(0, KF.i)(BF.d, tF);
    class RF extends((0, KF.h)(JF.c)) {}(0, KF.i)(JF.c, RF);
    class pF extends((0, KF.h)(SF.n)) {}(0, KF.i)(SF.n, pF);
    class fF extends((0, KF.h)(VF.d)) {}(0, KF.i)(VF.d, fF)
  },
  36367: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(1516);

    function sF() {
      var FF, cF;
      return null !== (FF = null === (cF = screen.orientation) || void 0 === cF ? void 0 : cF.type) && void 0 !== FF ? FF : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const AF = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sF() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sF(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, KF.nz)(new Error("Game view size held for 60 s"))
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
        let cF = !1;
        return () => {
          if (cF && this.isHeld()) return null;
          const IF = FF();
          return cF ||= null !== IF, IF
        }
      }
      onRelease(FF) {
        return this.resizers.add(FF), () => {
          this.resizers.delete(FF)
        }
      }
    }
  },
  38813: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, cF).getContext("2d", IF);
      const KF = document.createElement("canvas");
      return KF.width = FF, KF.height = cF, KF.getContext("2d", IF)
    }

    function sF(FF, cF) {
      return FF.getContext("2d", cF)
    }
    IF.d(cF, {
      e: () => sF,
      g: () => KF
    })
  },
  44566: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      return new Promise((KF => {
        const sF = setTimeout((() => {
            AF(), KF(null)
          }), IF),
          AF = cF((() => {
            clearTimeout(sF);
            const cF = FF();
            KF(null === cF ? null : function(FF) {
              if (0 === FF.width || 0 === FF.height) return null;
              const cF = document.createElement("canvas");
              cF.width = FF.width, cF.height = FF.height;
              const IF = cF.getContext("2d");
              return IF ? (IF.drawImage(FF, 0, 0), cF) : null
            }(cF))
          }))
      }))
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  38800: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => AF
    });
    const KF = 4e5,
      sF = 2;

    function AF(FF, cF, IF) {
      let [AF, uF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, cF], iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KF, bF = Math.min(Number.isFinite(IF) && IF > 0 ? IF : 1, sF);
      const oF = Math.max(0, AF, FF) * Math.max(0, uF, cF) * bF * bF;
      return oF > iF && (bF *= Math.sqrt(iF / oF)), [Math.max(1, Math.floor(Math.max(0, FF) * bF)), Math.max(1, Math.floor(Math.max(0, cF) * bF))]
    }
  },
  10878: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => uF,
      i: () => iF,
      j: () => bF
    });
    var KF = IF(34);
    const sF = "touchSprintChanged";
    let AF = !0;

    function uF() {
      return AF
    }

    function iF(FF) {
      FF !== AF && (AF = FF, KF.k.YG(sF, FF))
    }

    function bF(FF, cF) {
      return null !== FF && null !== cF && FF > cF
    }
  },
  38917: (FF, cF, IF) => {
    function KF() {
      return IF(38920)
    }

    function sF() {
      return IF(38928)
    }

    function AF(FF) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
    }
    IF.d(cF, {
      b: () => AF,
      c: () => KF,
      g: () => sF
    })
  },
  44494: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => hF,
      h: () => VF,
      i: () => EF
    });
    var KF = IF(43718),
      sF = IF(44499),
      AF = IF(44553),
      uF = IF(44508),
      iF = IF(40813),
      bF = IF(40816),
      oF = IF(40821),
      rF = IF(40825),
      GF = IF(40298),
      kF = IF(40249),
      QF = IF(40253),
      YF = IF(44512),
      zF = IF(40220),
      BF = IF(40239),
      JF = IF(40205);

    function SF(FF, cF) {
      return Object.assign((function(FF, IF, KF, sF) {
        return cF(this.featureState, FF, IF, KF, sF)
      }), {
        fG: FF
      })
    }

    function VF(FF) {
      const cF = class extends YF.c {
          constructor(cF, IF) {
            const KF = (0, BF.gb)(cF),
              sF = KF && (0, BF.C)(KF, FF.name);
            for (var AF = arguments.length, uF = new Array(AF > 2 ? AF - 2 : 0), iF = 2; iF < AF; iF++) uF[iF - 2] = arguments[iF];
            super(cF, FF.name, FF.priority, sF ? sF.defines : FF.defines(...uF), !1), this.featureState = void 0, this.featureState = IF, this._pluginManager._addPlugin(this), this._enable(!0), (0, BF.D)(this._material, FF, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return FF.className
          }
          isCompatible(FF) {
            return FF === JF.e.GLSL || FF === JF.e.WGSL
          }
        },
        IF = (0, zF.j)(FF);
      for (const [KF, sF] of Object.entries(zF.e)) {
        const AF = FF[KF];
        if (AF) {
          const FF = IF[KF];
          Object.defineProperty(cF.prototype, sF, {
            value: SF(AF, FF),
            writable: !0,
            configurable: !0
          })
        }
      }
      return cF
    }
    class tF extends(VF(iF.c)) {}
    var RF = IF(43286),
      pF = IF(44520),
      fF = IF(44522);

    function MF(FF, cF, IF) {
      return (0, fF.h)(IF, cF.urls, (() => async function(FF, cF, IF) {
        const {
          width: KF
        } = FF[0].getSize(), sF = FF.map(((FF, IF) => {
          var sF;
          const AF = Math.round(FF.getSize().height / KF),
            uF = null === cF || void 0 === cF ? void 0 : cF[IF];
          return {
            pixels: uF && uF.byteLength === KF * KF * AF * 4 ? uF : null !== (sF = eF.get(FF.getInternalTexture())) && void 0 !== sF ? sF : FF._readPixelsSync(),
            layers: AF
          }
        })), AF = Math.min(IF.gY().getCaps().texture2DArrayMaxLayerCount, 256), iF = (0, fF.e)(sF, KF, AF).map((FF => {
          let {
            pixels: cF,
            layers: sF
          } = FF;
          return {
            atlas: new pF.e(cF, KF, KF, sF, RF.d.TEXTUREFORMAT_RGBA, IF, !0, !1, uF.b.NEAREST_NEAREST_MIPLINEAR),
            layers: sF
          }
        }));
        return FF.forEach(((FF, cF) => {
          const KF = FF.getInternalTexture();
          eF.has(KF) || (! function(FF, cF) {
            const IF = cF.createRawTexture(new Uint8Array(4), 1, 1, RF.d.TEXTUREFORMAT_RGBA, !1, !1, uF.b.NEAREST_SAMPLINGMODE);
            FF._hardwareTexture.release(), cF.unbindAllTextures(), IF._swapAndDie(FF, !1)
          }(KF, IF.gY()), eF.set(KF, sF[cF].pixels))
        })), iF
      }(FF, cF.pixels, IF)))
    }
    const eF = new WeakMap;
    var DF = IF(40827);
    class LF extends(VF(bF.h)) {
      constructor(FF, cF) {
        super(FF, cF), this.loaded = new Set, this.mirrors = void 0, this.mirrors = cF.textures.map((FF => FF.mirror)), cF.useWebGL2 && !cF.imagesPerAtlas.length && cF.textureAtlases.splice(0, cF.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((FF, cF) => {
          FF.onLoadObservable.add((FF => {
            this.setTextureArrayData(FF, cF).catch((FF => {
              console.error(`Failed to build the texture arrays, at atlas ${cF}`, FF)
            }))
          }))
        })), (0, DF.h)(cF, FF.shaderLanguage)
      }
      async setTextureArrayData(FF, cF) {
        const IF = this.featureState,
          {
            width: KF,
            height: sF
          } = FF.getSize(),
          AF = this._material.shaderLanguage;
        if (!IF.useWebGL2) return void(0, DF.f)(this._material, IF, cF, KF, Math.round(sF / KF), AF);
        if (this.loaded.add(cF), this.loaded.size < this.mirrors.length) return;
        const uF = await MF(this.mirrors, IF.sources, this._material.vN());
        (0, DF.b)(this._material, IF, uF, KF, AF)
      }
    }
    var CF = IF(44528),
      xF = IF(43773),
      aF = IF(40068),
      qF = IF(44536),
      PF = IF(43880),
      TF = IF(43762),
      dF = IF(44479),
      XF = IF(40491),
      yF = IF(44545);
    class lF extends CF.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const HF = {
      Mesh: qF.e,
      TransformNode: dF.d,
      zG: CF.c,
      VertexBuffer: CF.f,
      BoundingInfo: xF.d,
      vY: aF.vY,
      ArenaBuffer: lF,
      SubMesh: TF.e,
      VertexData: PF.d,
      MirroredGeometry: yF.e,
      meshFromArrays: yF.f,
      plainMeshFromArrays: yF.j
    };
    (0, XF.f)(HF);
    var OF = IF(40341);
    class UF extends(VF(rF.i)) {
      constructor(FF, cF) {
        if (super(FF, cF), FF instanceof KF.StandardMaterial && cF.dirLightCount > 0) {
          const cF = FF,
            IF = cF._blockDirtyMechanism;
          cF._blockDirtyMechanism = !0, FF.disableLighting = !0, cF._blockDirtyMechanism = IF;
          const KF = (0, BF.gb)(FF);
          KF && (KF.disableLighting = !0, (0, BF.fb)(KF))
        }(0, OF.l)(FF)
      }
      dispose(FF) {
        (0, OF.p)(this._material), super.dispose(FF)
      }
    }

    function hF(FF, cF) {
      if (!(cF instanceof KF.StandardMaterial) || cF.specularTexture) return;
      const {
        r: IF,
        g: sF,
        b: AF
      } = cF.specularColor;
      0 === IF && 0 === sF && 0 === AF && (FF.SPECULARTERM = !1)
    }(0, rF.f)({
      disableUnusedSpecularTerm: hF
    });
    var mF = IF(40261),
      nF = IF(40503);
    const ZF = new RegExp(`^#define ${oF.d}\\s*$`, "m");
    class jF extends(VF(oF.j)) {
      constructor(FF, cF) {
        super(FF, cF), this.lY = !1, cF.ditherOnlyWhileFading && (nF.d.add(FF), this.prewarmDitherTwins(FF))
      }
      prewarmDitherTwins(FF) {
        const cF = new WeakSet;
        FF.onEffectCreatedObservable.add((IF => {
          let {
            effect: KF,
            subMesh: sF
          } = IF;
          if (this.featureState.prewarmingDither || cF.has(KF)) return;
          cF.add(KF);
          const AF = null === sF || void 0 === sF ? void 0 : sF.getMesh();
          AF && !ZF.test(KF.defines) && FF.vN().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(AF) || cF.delete(KF)
          }))
        }))
      }
      prewarmDither(FF) {
        if (this.lY || FF.Ix()) return !1;
        const cF = new TF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(FF, cF)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== cF.effect
      }
      dispose(FF) {
        this.lY = !0, super.dispose(FF)
      }
    }
    class NF extends(VF(GF.e)) {}
    const wF = new Map;

    function EF(FF, cF) {
      wF.set(FF, cF)
    }
    EF(iF.c, tF), EF(bF.h, LF), EF(oF.j, jF), EF(rF.i, UF), EF(GF.e, NF), (0, kF.e)({
      create: (FF, cF) => {
        const IF = new KF.StandardMaterial(FF.name, cF);
        return (0, mF.v)(FF, IF), IF.detailMap._pluginDefineNames
      },
      write: (FF, cF, IF) => {
        (0, mF.Y)(FF.mirror, cF, IF)
      },
      addFeature: (FF, cF, IF) => {
        const KF = wF.get(cF.feature);
        if (!KF) throw new Error(`${cF.feature.name} has no plugin class (registerPluginClass)`);
        new KF(FF.mirror, cF.state, ...IF)
      },
      texture: (FF, cF, IF) => {
        let {
          url: KF,
          noMipmap: sF,
          invertY: AF,
          samplingMode: iF,
          data: bF,
          sets: oF
        } = IF;
        if (!bF) {
          const IF = new uF.b(KF, cF, sF, AF, iF);
          return Object.assign(IF, oF), void(0, QF.J)(FF, IF)
        }
        const rF = {},
          GF = new Promise(((FF, cF) => {
            rF.onLoad = FF, rF.onError = (FF, IF) => {
              cF(new Error(`${bF.context}: ${(null===IF||void 0===IF?void 0:IF.message)||FF||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: kF,
            bytes: YF,
            label: zF
          } = bF,
          BF = {
            noMipmap: sF,
            invertY: !1,
            samplingMode: iF,
            ...rF,
            mimeType: kF,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          JF = new uF.b(null, cF, BF);
        mF.y.set(JF, GF), Object.assign(JF, oF), JF.updateURL(KF, YF);
        const SF = JF.getInternalTexture();
        SF && (SF.label = zF), FF.uvSet = JF.coordinatesIndex, FF.matrix.set((0, mF.S)(JF)), (0, QF.J)(FF, JF)
      },
      cube: (FF, cF, IF) => {
        let {
          rootUrl: KF,
          files: AF,
          noMipmap: iF,
          luminance: bF
        } = IF;
        const {
          samplingMode: oF
        } = FF.sampler, rF = oF === (0, QF.C)(iF) ? null : () => {
          (0, mF.R)(GF, oF)
        }, GF = new sF.e(KF, cF, null, iF, AF, rF, null, (0, QF.A)(bF));
        GF.coordinatesMode = uF.b.SKYBOX_MODE, (0, QF.J)(FF, GF)
      },
      canvas: (FF, cF, IF) => {
        let {
          width: KF,
          height: sF,
          mipmaps: iF,
          samplingMode: bF,
          hasAlpha: oF = !1,
          wrap: rF = uF.b.CLAMP_ADDRESSMODE
        } = IF;
        const GF = new AF.b(cF, {
          width: KF,
          height: sF
        }, FF, iF, bF);
        GF.hasAlpha = oF, GF.wrapU = rF, GF.wrapV = rF;
        const kF = (0, mF.G)(GF);
        return (0, mF.I)(kF, GF), kF
      }
    })
  },
  44545: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      f: () => GF,
      j: () => kF
    });
    var KF = IF(44528),
      sF = IF(43527),
      AF = IF(43773),
      uF = IF(43884),
      iF = IF(44536),
      bF = IF(43880),
      oF = IF(40381);
    class rF extends uF.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (FF, cF) => {
          this.releaseUnlessInstanced(cF)
        }, this.onLinked = null
      }
      link(FF) {
        var cF;
        (0, oF.k)(FF), this.model = FF, null === (cF = this.onLinked) || void 0 === cF || cF.call(this, FF)
      }
      relink() {
        this.release();
        const FF = [];
        for (const sF of Object.values(this._vertexBuffers))
          if (!sF.getIsInstanced()) {
            const {
              byteOffset: cF,
              byteStride: IF,
              type: KF,
              normalized: AF
            } = sF;
            FF.push({
              kind: sF.getKind(),
              data: sF.getData(),
              offset: cF,
              stride: IF,
              components: sF.getSize(),
              glType: KF,
              isNormalized: AF
            })
          } const cF = this._indices.length ? this._indices : null,
          {
            minimum: IF,
            maximum: KF
          } = this.extend;
        this.link(new oF.d(FF, cF, this.getTotalVertices(), new Float64Array(IF.fuF()), new Float64Array(KF.fuF())))
      }
      copy(FF) {
        if (!this.model) return super.copy(FF);
        const cF = new rF(FF, this.vN()),
          IF = this.MuF(void 0, !0);
        IF && cF.setIndices(IF);
        let uF = !1;
        for (const AF in this._vertexBuffers) {
          const FF = this._vertexBuffers[AF],
            IF = FF.getData();
          if (!IF) continue;
          const iF = FF.getSize(),
            {
              type: bF,
              byteOffset: oF,
              byteStride: rF,
              normalized: GF
            } = FF;
          uF ||= FF.isUpdatable();
          const kF = FF.getIsInstanced() ? (IF instanceof Array ? 4 * IF.length : IF.byteLength) / rF : this.getTotalVertices(),
            QF = (0, sF.o)(IF, iF, bF, oF, rF, kF, !0),
            YF = {
              updatable: FF.isUpdatable(),
              stride: iF,
              type: bF,
              normalized: GF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            };
          cF.setVerticesBuffer(new KF.f(this.gY(), QF, AF, YF), kF)
        }
        return cF._updatable = uF, cF._boundingInfo = new AF.d(this.extend.minimum, this.extend.maximum), cF.relink(), cF
      }
      static mergeMeshes(FF, cF, IF, KF, sF, AF) {
        const bF = FF[0].vN(),
          oF = new iF.e(FF[0].name + "_merged", bF),
          GF = new rF(uF.d.RandomId(), bF, void 0, !1, oF);
        try {
          if (!iF.e.MergeMeshes(FF, cF, IF, oF, sF, AF)) return oF.dispose(), null
        } catch (kF) {
          throw oF.dispose(), kF
        }
        return GF.relink(), oF
      }
      removeVerticesData(FF) {
        this.releaseUnlessInstanced(FF), super.removeVerticesData(FF)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(FF) {
        var cF;
        FF && null !== (cF = this.getVertexBuffer(FF)) && void 0 !== cF && cF.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, oF.q)(this.model), this.model = null)
      }
    }

    function GF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new iF.e(FF, IF);
      const sF = (0, oF.i)(cF),
        {
          positions: AF,
          normals: GF,
          uvs: kF,
          indices: QF,
          named: YF = {}
        } = cF,
        zF = new bF.d;
      zF.positions = AF, zF.normals = null !== GF && void 0 !== GF ? GF : null, zF.uvs = null !== kF && void 0 !== kF ? kF : null, zF.indices = QF;
      const BF = new rF(uF.d.RandomId(), IF, zF, !1, KF);
      for (const {
          kind: uF,
          components: iF
        }
        of sF.vertexAttributes) uF in YF && KF.setVerticesData(uF, YF[uF], !1, iF);
      return BF.link(sF), KF
    }

    function kF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sF = new iF.e(FF, IF),
        {
          positions: AF,
          normals: uF,
          uvs: oF,
          indices: rF
        } = cF;
      return Object.assign(new bF.d, {
        positions: AF,
        normals: uF,
        uvs: oF,
        indices: rF
      }).applyToMesh(sF, KF), sF
    }
  },
  44522: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      const KF = cF * cF * 4,
        sF = FF[0].layers,
        AF = sF * (FF.length - 1) + FF[FF.length - 1].layers,
        uF = new Uint8Array(AF * KF);
      FF.forEach(((cF, IF) => {
        const AF = IF + 1 < FF.length ? Math.min(cF.layers, sF) : cF.layers;
        uF.set(new Uint8Array(cF.pixels.buffer, cF.pixels.byteOffset, AF * KF), IF * sF * KF)
      }));
      const iF = Math.max(1, Math.min(AF, IF || AF));
      if (iF === AF) return [{
        pixels: uF,
        layers: AF
      }];
      const bF = [];
      for (let oF = 0; oF < AF; oF += iF) {
        const FF = Math.min(AF, oF + iF);
        bF.push({
          pixels: uF.slice(oF * KF, FF * KF),
          layers: FF - oF
        })
      }
      return bF
    }
    IF.d(cF, {
      e: () => KF,
      h: () => AF
    });
    const sF = new WeakMap;

    function AF(FF, cF, IF) {
      var KF, AF;
      const uF = null !== (KF = sF.get(FF)) && void 0 !== KF ? KF : new Map;
      sF.set(FF, uF);
      const iF = null !== (AF = uF.get(cF[0])) && void 0 !== AF ? AF : [];
      uF.set(cF[0], iF);
      const bF = iF.find((FF => FF.urls.length === cF.length && FF.urls.every(((FF, IF) => FF === cF[IF]))));
      if (bF) return bF.built;
      const oF = {
        urls: [...cF],
        built: IF()
      };
      return iF.push(oF), oF.built.catch((() => {
        iF.splice(iF.indexOf(oF), 1)
      })), oF.built
    }
  },
  38920: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38928: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);