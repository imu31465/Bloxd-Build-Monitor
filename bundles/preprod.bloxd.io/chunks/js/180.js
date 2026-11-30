export const id = 180;
export const ids = [180];
export const modules = {
  10211: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => vC,
      h: () => cC,
      j: () => bC,
      n: () => LC,
      o: () => kC
    });
    var oC = lC(29),
      aC = lC(2314),
      PC = lC(1654),
      AC = lC(1642);
    const KC = CC => {
        var DC, lC;
        return (0, AC.i)() && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getGlyphForNoaAction(CC)) && void 0 !== DC ? DC : null
      },
      LC = "controllerGlyph:",
      vC = CC => {
        var DC, lC;
        return null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconName(CC)) && void 0 !== DC ? DC : `${LC}xbox/${CC}`
      },
      bC = CC => CC.startsWith(LC),
      cC = CC => {
        var DC, lC;
        return bC(CC) && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconUrl(CC)) && void 0 !== DC ? DC : null
      },
      hC = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", AC.d, aC.e, aC.c],
      kC = CC => {
        const DC = hC.map((DC => oC.h.subscribe(DC, CC)));
        return () => {
          for (const CC of DC) oC.h.unsubscribe(CC)
        }
      }
  },
  43443: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => kC,
      g: () => vC,
      k: () => cC,
      l: () => bC,
      p: () => hC
    });
    var oC = lC(1355),
      aC = lC(3271),
      PC = lC(39228),
      AC = lC(39614);
    class KC {
      constructor(CC, DC) {
        this.pose = CC, this.nodes = void 0, this.nodes = CC.boneNames.map((CC => DC.get(CC)))
      }
      write(CC) {
        this.pose.pose(CC), (0, AC.r)(this.pose, this.nodes)
      }
    }

    function LC(CC) {
      CC.unfreezeWorldMatrix();
      for (const DC of CC.getChildren()) LC(DC)
    }
    async function vC(CC, DC, lC, oC) {
      let {
        keepTransforms: aC,
        backFaceCulling: AC
      } = oC;
      const KC = await (0, PC.i)(DC, CC),
        vC = (0, PC.c)(null !== lC && void 0 !== lC ? lC : DC, CC, void 0, AC);
      (0, PC.m)(KC, vC, {
        keepTransforms: aC,
        backFaceCulling: AC,
        onProcessedMesh: DC => {
          CC.taC(DC, !1), DC.isVisible = !1
        }
      });
      for (const PC of KC.rootNodes) LC(PC);
      return KC
    }

    function bC(CC, DC) {
      for (const lC of [CC, ...CC.getChildMeshes()]) "isVisible" in lC && (lC.isVisible = DC)
    }

    function cC(CC) {
      const DC = new Map;
      for (const lC of CC.getNodes()) DC.set(lC.name, lC);
      return DC
    }

    function hC(CC, DC, lC, oC) {
      bC(CC, !0), (0, PC.q)(CC, DC.overlayColour), lC.attachTransformNode(CC, oC, lC.getNamedNode(oC, DC.destNode))
    }
    class kC {
      constructor(CC, DC, lC) {
        this.mr = CC, this.thinInstMgr = DC, this.iH = lC, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(CC, DC, lC) {
        const oC = (0, PC.g)(CC, DC);
        return oC in this.modelCache || (this.modelCache[oC] = (async () => {
          try {
            const oC = cC(await vC(this.mr, CC, DC, {
                keepTransforms: void 0 !== lC,
                backFaceCulling: !1
              })),
              aC = void 0 === lC ? null : (0, AC.n)(lC, (CC => {
                const DC = oC.get(CC);
                return DC ? (0, AC.j)(DC) : null
              }));
            return {
              nodesByName: oC,
              bones: null === aC ? null : new KC(aC, oC)
            }
          } catch (aC) {
            throw delete this.modelCache[oC], console.error(`Failed to load preview attachment ${oC}:`, aC), aC
          }
        })()), this.modelCache[oC]
      }
      async update(CC, DC) {
        var lC;
        const {
          thinInstMgr: PC,
          iH: AC
        } = this;
        this.cosmeticNames[CC] = DC;
        const KC = this.attachmentsByType[CC];
        if (KC)
          for (const {
              mesh: aC,
              destNode: vC,
              bones: cC
            }
            of KC) {
            null !== cC && (0, oC.fb)(this.shownBones, cC), bC(aC, !1);
            const CC = PC.getNamedNode(AC, vC);
            PC.detachTransformNodeIfFound(aC, AC, CC)
          }
        this.attachmentsByType[CC] = [];
        const LC = (0, aC.k)(CC, DC);
        if (null !== LC && void 0 !== LC && null !== (lC = LC.attachments) && void 0 !== lC && lC.length)
          for (const oC of LC.attachments) {
            let lC;
            try {
              lC = await this.loadModel(oC.modelGlb, oC.texture, oC.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[CC] !== DC) return;
            const aC = lC.nodesByName.get(oC.modelNode);
            aC ? (hC(aC, oC, PC, AC), this.attachmentsByType[CC].push({
              mesh: aC,
              destNode: oC.destNode,
              bones: lC.bones
            }), null !== lC.bones && this.shownBones.push(lC.bones)) : console.error(`Preview attachment node ${oC.modelNode} not found in ${oC.modelGlb}`)
          }
      }
      writePoses(CC) {
        for (const DC of this.shownBones) DC.write(CC)
      }
    }
  },
  43520: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      openCharacterPreview: () => jD
    });
    var oC = lC(40187),
      aC = lC(2551),
      PC = lC(682),
      AC = lC(39204),
      KC = lC(3273),
      LC = lC(39194),
      vC = lC(42352),
      bC = lC(42639),
      cC = lC(43429),
      hC = lC(39136),
      kC = lC(42788),
      QC = lC(39266),
      rC = lC(42810),
      yC = lC(43471),
      iC = lC(39131),
      XC = lC(43443),
      RC = lC(43441),
      EC = lC(39327),
      xC = lC(40869),
      nC = lC(41239),
      wC = lC(41262),
      uC = lC(41257),
      jC = lC(41241),
      SC = lC(4595),
      BC = lC(39614);
    const sC = [0, 1, 0];
    class ZC {
      constructor(CC) {
        this.node = CC, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const DC of CC.getChildTransformNodes()) this.nodesByName.set(DC.name, DC), this.rests.set(DC.name, (0, BC.j)(DC))
      }
      play(CC, DC) {
        const lC = this.clip(CC);
        lC && (lC.pose.pose(DC), (0, BC.r)(lC.pose, lC.nodes))
      }
      clip(CC) {
        let DC = this.clips.get(CC);
        if (void 0 === DC) {
          const lC = (0, BC.n)(CC, (CC => {
            var DC;
            return null !== (DC = this.rests.get(CC)) && void 0 !== DC ? DC : null
          }));
          DC = lC && {
            pose: lC,
            nodes: lC.boneNames.map((CC => this.nodesByName.get(CC)))
          }, this.clips.set(CC, DC)
        }
        return DC
      }
    }

    function UC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new hC.tQ(CC[0] * DC, CC[1] * DC, CC[2] * DC)
    }
    class TC {
      constructor(CC, DC) {
        this.mr = CC, this.scale = DC, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(CC) {
        var DC;
        this.petName = CC, null === (DC = this.shownPet) || void 0 === DC || DC.node.fn(!1), this.shownPet = null;
        const lC = (0, nC.i)(CC);
        if (!lC) return;
        let oC;
        try {
          oC = await this.petNode(lC.model)
        } catch {
          return
        }
        this.petName === CC && (oC.node.fn(!0), this.shownPet = oC)
      }
      setAura(CC) {
        const DC = (0, nC.e)(CC);
        return CC === this.auraName && DC === this.auraTuning || (this.auraName = CC, this.auraTuning = DC, this.auraDrawn = this.showAura(CC, DC)), this.auraDrawn
      }
      async showAura(CC, DC) {
        var lC, oC, aC;
        const PC = ++this.auraSeq;
        if (null === (lC = this.aura) || void 0 === lC || lC.dispose(!1), this.aura = null, !DC) return;
        const AC = await (0, xC.h)().catch((DC => (console.error(`Couldn't load the preview's particles for ${CC}:`, DC), null)));
        if (!AC || PC !== this.auraSeq) return;
        const {
          scale: KC
        } = this, {
          opts: LC,
          half: vC
        } = (0, uC.c)(DC), bC = AC(this.mr, `aura|${CC}`, LC.mc), cC = this.particleTexture(DC.particles.texture);
        bC.texture = cC, (0, jC.e)(bC, {
          ...LC,
          minSize: LC.minSize * KC,
          maxSize: LC.maxSize * KC,
          minEmitPower: LC.minEmitPower * KC,
          maxEmitPower: LC.maxEmitPower * KC,
          gravity: LC.gravity && [LC.gravity[0] * KC, LC.gravity[1] * KC, LC.gravity[2] * KC]
        }), bC.emitRate = LC.emitRate, bC.createBoxEmitter(UC(null !== (oC = LC.dir1) && void 0 !== oC ? oC : sC), UC(null !== (aC = LC.dir2) && void 0 !== aC ? aC : sC), UC(vC, -KC), UC(vC, KC));
        const [kC, QC, rC] = DC.offset;
        bC.emitter = new hC.tQ(kC * KC, (QC - 1) * KC, rC * KC), bC.start(), this.aura = bC;
        const yC = cC.mirror;
        yC.isReady() || yC.loadingError || await new Promise((DC => {
          yC.onLoadObservable.addOnce((() => {
            DC()
          })), yC.getInternalTexture().onErrorObservable.addOnce((lC => {
            let {
              message: oC
            } = lC;
            console.error(`Preview aura ${CC}'s texture failed to load: ${oC}`), DC()
          }))
        }))
      }
      writePose(CC) {
        var DC;
        if (!this.shownPet) return;
        const lC = (0, nC.i)(this.petName),
          {
            scale: oC
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, lC);
        const [aC, PC, AC] = lC.followOffset, {
          node: KC
        } = this.shownPet;
        KC.position.set(aC * oC, (PC + (0, wC.h)(lC, CC) - 1) * oC, AC * oC), KC.rotation.y = lC.yawOffset, KC.xc.pCC(lC.scale * oC), null !== (DC = lC.clips) && void 0 !== DC && DC.fly && this.shownPet.play(lC.clips.fly, CC)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(CC, DC) {
        var lC, oC, aC;
        const {
          node: PC
        } = CC;
        PC.position.pCC(0), PC.rotation.y = DC.yawOffset, PC.xc.pCC(1);
        const AC = null !== (lC = null === (oC = DC.clips) || void 0 === oC ? void 0 : oC.perch) && void 0 !== lC ? lC : null === (aC = DC.clips) || void 0 === aC ? void 0 : aC.fly;
        AC && CC.play(AC, 0);
        const {
          min: KC,
          max: LC
        } = PC.getHierarchyBoundingVectors(!0), vC = 2 * this.scale / (LC.y - KC.y);
        PC.xc.pCC(vC), PC.position.set(-(KC.x + LC.x) / 2 * vC, -(KC.y + LC.y) / 2 * vC, -(KC.z + LC.z) / 2 * vC)
      }
      petNode(CC) {
        let DC = this.petNodes.get(CC);
        return DC || (DC = (0, XC.g)(this.mr, CC, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((DC => {
          const lC = new RC.d(`pet|${CC}`, this.mr);
          lC.fn(!1);
          for (const CC of DC.rootNodes) CC.parent = lC, (0, XC.l)(CC, !0);
          return new ZC(lC)
        }), (DC => {
          throw this.petNodes.delete(CC), console.error(`Failed to load preview pet ${CC}:`, DC), DC
        })), this.petNodes.set(CC, DC)), DC
      }
      particleTexture(CC) {
        let DC = this.particleTextures.get(CC);
        return DC || (DC = (0, EC.s)(this.mr, (0, SC.f)(CC)), this.particleTextures.set(CC, DC)), DC
      }
    }
    var dC = lC(42942),
      MC = lC(42951),
      IC = lC(42964);

    function eC(CC) {
      const DC = [],
        lC = [],
        oC = [],
        aC = [],
        PC = void 0 !== CC.width ? CC.width : void 0 !== CC.size ? CC.size : 1,
        AC = void 0 !== CC.height ? CC.height : void 0 !== CC.size ? CC.size : 1,
        KC = 0 === CC.sideOrientation ? 0 : CC.sideOrientation || MC.e.DEFAULTSIDE,
        LC = PC / 2,
        vC = AC / 2;
      lC.push(-LC, -vC, 0), oC.push(0, 0, -1), aC.push(0, IC.d ? 1 : 0), lC.push(LC, -vC, 0), oC.push(0, 0, -1), aC.push(1, IC.d ? 1 : 0), lC.push(LC, vC, 0), oC.push(0, 0, -1), aC.push(1, IC.d ? 0 : 1), lC.push(-LC, vC, 0), oC.push(0, 0, -1), aC.push(0, IC.d ? 0 : 1), DC.push(0), DC.push(1), DC.push(2), DC.push(0), DC.push(2), DC.push(3), MC.e._ComputeSides(KC, lC, DC, oC, aC, CC.frontUVs, CC.backUVs);
      const bC = new MC.e;
      return bC.indices = DC, bC.positions = lC, bC.normals = oC, bC.uvs = aC, bC
    }

    function qC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const oC = new dC.b(CC, lC);
      DC.sideOrientation = dC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
      return eC(DC).applyToMesh(oC, DC.updatable), DC.sourcePlane && (oC.translate(DC.sourcePlane.normal, -DC.sourcePlane.d), oC.setDirection(DC.sourcePlane.normal.scale(-1))), oC
    }
    let tC = !1;
    tC || (tC = !0, MC.e.CreatePlane = eC, dC.b.CreatePlane = (CC, DC, lC, oC, aC) => qC(CC, {
      size: DC,
      width: DC,
      height: DC,
      sideOrientation: aC,
      updatable: oC
    }, lC));
    var FC = lC(43512),
      JC = lC(43504),
      OC = lC(38051),
      VC = lC(38072),
      HC = lC(38131),
      WC = lC(40977),
      mC = lC(40988),
      fC = lC(40980);
    class GC {
      constructor(CC, DC) {
        this.scale = DC, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new FC.e("previewNametag", this.canvas, CC, !1, yC.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const lC = new rC.StandardMaterial("previewNametag", CC);
        lC.diffuseTexture = this.texture, lC.useAlphaFromDiffuseTexture = !0, lC.emissiveColor = QC.Color3.White(), lC.disableLighting = !0, this.plane = qC("previewNametag", {
          size: 1
        }, CC), this.plane.material = lC, this.plane.billboardMode = JC.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = fC.e, this.plane.zr = !1, this.plane.fn(!1)
      }
      set(CC) {
        var DC;
        if (CC !== this.shown) {
          if (this.shown = CC, null === (DC = this.stopRedrawing) || void 0 === DC || DC.call(this), this.stopRedrawing = null, null === CC || void 0 === CC || !CC.name) return this.heightPx = 0, void this.plane.fn(!1);
          HC.k.untilLoadedFor(CC.name).then((() => {
            this.shown === CC && (this.draw(CC), this.stopRedrawing = (0, HC.i)((() => {
              this.draw(CC)
            })))
          }))
        }
      }
      update(CC, DC) {
        if (0 === this.heightPx) return;
        const lC = -this.scale,
          oC = mC.d + DC,
          aC = oC * this.scale + lC,
          PC = CC.position,
          AC = Math.hypot(PC.x, PC.y - aC, PC.z) / this.scale,
          KC = 2 * AC * Math.tan(CC.fov / 2) * CC.eQ().getAspectRatio(CC),
          LC = Math.min((0, mC.g)(AC), .9 * KC / (WC.g.TEXT_PLANE_RATIO * this.widthPx)),
          vC = LC * WC.g.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, lC + (oC + .5 * vC - .05) * this.scale, 0);
        const bC = LC * WC.g.TEXT_PLANE_RATIO * this.scale;
        this.plane.xc.set(bC * this.widthPx, bC * this.heightPx, 1)
      }
      draw(CC) {
        const DC = (0, OC.e)(this.canvas),
          lC = (0, VC.d)({
            name: CC.name,
            ranks: CC.ranks,
            colour: CC.nameColour,
            mesh: !0
          }, DC, HC.s);
        if (null === lC) return this.heightPx = 0, void this.plane.fn(!1);
        this.texture.scaleTo(Math.ceil(2 * lC.width), Math.ceil(2 * lC.height)), DC.scale(2, 2), lC.draw(DC), this.texture.update(), this.widthPx = lC.width, this.heightPx = lC.height, this.plane.fn(!0)
      }
    }
    var gC = lC(235);
    const zC = {
        hat: {
          hat_0_0: 141,
          hat_0_1: 141,
          hat_0_2: 141,
          hat_0_3: 141,
          hat_0_4: 141,
          hat_0_5: 141,
          hat_0_6: 141,
          hat_13_0: 148,
          hat_13_1: 148,
          hat_13_2: 148,
          hat_13_3: 148,
          hat_13_4: 148,
          hat_13_5: 148,
          hat_13_6: 148,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 137,
          hat_15_1: 137,
          hat_15_2: 137,
          hat_15_3: 137,
          hat_15_4: 137,
          hat_15_5: 137,
          hat_15_6: 137,
          hat_16_0: 138,
          hat_16_1: 138,
          hat_16_2: 138,
          hat_16_3: 138,
          hat_16_4: 138,
          hat_16_5: 138,
          hat_17_0: 164,
          hat_17_1: 164,
          hat_17_2: 164,
          hat_17_3: 164,
          hat_17_4: 164,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_19_0: 150,
          hat_19_1: 150,
          hat_19_2: 150,
          hat_19_3: 150,
          hat_19_4: 150,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 139,
          hat_22_1: 139,
          hat_22_2: 139,
          hat_22_3: 139,
          hat_22_4: 139,
          hat_22_5: 139,
          hat_22_6: 139,
          hat_22_7: 139,
          hat_23_0: 160,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 147,
          hat_27_0: 199,
          hat_27_1: 199,
          hat_27_2: 199,
          hat_27_3: 199,
          hat_27_4: 199,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 161,
          hat_29_1: 161,
          hat_29_2: 161,
          hat_29_3: 161,
          hat_2_0: 134,
          hat_2_1: 134,
          hat_2_2: 134,
          hat_2_3: 134,
          hat_2_4: 134,
          hat_2_5: 134,
          hat_2_6: 134,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 142,
          hat_32: 154,
          hat_33: 154,
          hat_34: 153,
          hat_35: 151,
          hat_36: 170,
          hat_37: 151
        },
        head: {
          head_10_0: 139,
          head_10_1: 139,
          head_10_2: 139,
          head_10_3: 139,
          head_10_4: 139,
          head_10_5: 139,
          head_10_6: 139,
          head_11_0: 156,
          head_11_1: 156,
          head_11_2: 156,
          head_11_3: 156,
          head_11_4: 156,
          head_11_5: 156,
          head_11_6: 156,
          head_14_0: 141,
          head_14_1: 141,
          head_14_2: 141,
          head_14_3: 141,
          head_14_4: 141,
          head_14_5: 141,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      },
      YC = mC.d - .05;
    class NC {
      constructor(CC, DC, lC) {
        this.camera = CC, this.scale = DC, this.pitch = lC, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(CC, DC) {
        this.worn.set(CC, DC), this.raise()
      }
      setFits(CC) {
        this.fits = CC, this.raise()
      }
      orbit(CC) {
        this.raiseTo(0), CC(), this.raise()
      }
      raise() {
        let CC = 0;
        for (const [lC, oC] of this.worn) {
          var DC;
          CC = Math.max(CC, null !== (DC = (0, gC.d)(zC[lC], oC)) && void 0 !== DC ? DC : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, CC / 64 + .1 - YC) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(CC) {
        const {
          fov: DC
        } = this.camera, lC = this.pitch, oC = CC => Math.cos(lC) + Math.sin(lC) * Math.tan(lC - Math.PI / 2 + CC), aC = (CC - this.applied) / (oC(DC / 2) - oC(-DC / 2));
        this.camera.radius += aC, this.camera.target.y -= aC * oC(-DC / 2), this.applied = CC
      }
    }
    var pC = lC(39222),
      CD = (lC(43451), lC(43008), lC(43457), lC(35903)),
      DD = lC(38044),
      lD = lC(43526);
    let oD, aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD;
    const yD = 8.33,
      iD = document.createElement("canvas");
    async function XD() {
      await new Promise((CC => {
        setTimeout((() => {
          CC()
        }), 100)
      }))
    }
    iD.classList.add("CharCustomisationPreviewCanvas");
    const RD = {};

    function ED(CC, DC) {
      if (!AD) return;
      const AC = (0, aC.e)();
      if (AC.vJ(!1), oC.c.Player.meshApi.updatePlayerCosmetic(AC.GV, vD, CC, DC, !0), QD.wear(CC, DC), "cape" === CC)
        if (DC === PC.c) KD.fn(!1);
        else {
          KD.fn(!0);
          KD.material.diffuseTexture = new yC.d(lC(40933)(`./cape_${DC}.png`), KD.YV(), {
            invertY: !1,
            samplingMode: yC.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === CC ? RD.pet = hD.setPet(DC) : "aura" === CC ? RD.aura = hD.setAura(DC) : RD[CC] = cD.update(CC, DC)
    }

    function xD(CC, DC) {
      const [lC, oC] = (0, DD.i)(CC, DC, window.devicePixelRatio);
      oD.setSize(Math.max(lC, Math.floor(CC)), Math.max(oC, Math.floor(DC)))
    }
    let nD = 0;
    class wD {
      constructor(CC, DC) {
        var lC;
        this.framing = DC, this.ready = rD, this.dev = {
          canvas: () => iD,
          captureFrame: CC => (0, lD.b)((() => this.closed ? null : iD), (CC => {
            const DC = PD.onAfterRenderObservable.addOnce(CC);
            return () => {
              PD.onAfterRenderObservable.remove(DC)
            }
          }), CC),
          isolateHead(CC) {
            const DC = LD.getNodeNames(vD);
            for (let lC = 0; lC < DC.length; lC++) "HeadMesh" !== DC[lC] && "__root__" !== DC[lC] && "TorsoNode" !== DC[lC] && LD.setNodeEnabled(vD, lC, !1);
            if (CC) {
              const CC = LD.getNamedNode(vD, "HeadMesh");
              LD.setNodeDisableColorWrite(vD, CC, !0, (CC => {
                const DC = new rC.StandardMaterial(`${CC.name}_depthOnly`, CC.YV());
                return DC.disableColorWrite = !0, DC
              }))
            }
            LD.setPosition(vD, 0, -12, 0), kD.set(null), ED("pet", "pet_none"), ED("aura", "aura_none")
          },
          fitOutfit: CC => {
            QD.setFits(CC && "player" === this.framing)
          },
          isolatePet() {
            const CC = LD.getNodeNames(vD).length;
            for (let DC = 0; DC < CC; DC++) LD.setNodeEnabled(vD, DC, !1);
            KD.fn(!1), ED("aura", "aura_none"), kD.set(null), hD.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (lC = kD) || void 0 === lC || lC.set(null);
        const oC = CC.getBoundingClientRect();
        xD(oC.width, oC.height), nD++, oD.stopRenderLoop(), oD.runRenderLoop((() => {
          var CC, DC, lC, oC;
          null === (CC = bD) || void 0 === CC || CC.render(oD.getDeltaTime());
          const aC = performance.now() / 1e3;
          null === (DC = cD) || void 0 === DC || DC.writePoses(aC), null === (lC = hD) || void 0 === lC || lC.writePose(aC), null === (oC = kD) || void 0 === oC || oC.update(aD, QD.rise), PD.render()
        }))
      }
      isReady() {
        return !!AD
      }
      setCosmetic(CC, DC) {
        ED(CC, DC)
      }
      setNametag(CC) {
        var DC;
        null === (DC = kD) || void 0 === DC || DC.set(CC)
      }
      playEmote(CC) {
        if (!bD) return;
        if (!CC) return void bD.stopAnimation(LC.d.Emote);
        const DC = (0, AC.g)((0, KC.i)(CC).animation);
        bD.startAnimation(DC, LC.d.Emote, 0, KC.c)
      }
      async untilDrawn(CC) {
        if (await XD(), "cape" === CC && KD) {
          const CC = KD.material,
            DC = null === CC || void 0 === CC ? void 0 : CC.diffuseTexture;
          DC && !DC.isReady() && (await new Promise((CC => {
            DC.onLoadObservable.addOnce((() => {
              CC()
            }))
          })), await XD())
        }
        RD[CC] && (await RD[CC], await XD()), await PD.whenReadyAsync(), await new Promise((CC => {
          PD.onAfterRenderObservable.addOnce((() => {
            CC()
          }))
        }))
      }
      setOrbit(CC) {
        uD(CC)
      }
      resetCamera() {
        aD.inertialAlphaOffset = 0, aD.inertialBetaOffset = 0, aD.inertialRadiusOffset = 0, QD.setFits("player" === this.framing), uD(CD.c[this.framing])
      }
      resize(CC, DC) {
        xD(CC, DC)
      }
      close() {
        var CC;
        this.closed || (this.closed = !0, nD--, 0 === nD && (oD.stopRenderLoop(), null === (CC = kD) || void 0 === CC || CC.set(null)))
      }
    }

    function uD(CC) {
      let {
        yaw: DC,
        pitch: lC,
        radius: oC,
        target: aC
      } = CC;
      QD.orbit((() => {
        aD.alpha = DC, aD.beta = lC, oC && (aD.radius = oC), aC && aD.target.set(aC[0], aC[1], aC[2])
      }))
    }

    function jD(CC, DC) {
      return CC.appendChild(iD), oD || function() {
        oD = new vC.b(iD, !0, {
          preserveDrawingBuffer: !0
        });
        const CC = (0, aC.e)();
        oD.FaC = CC.wc.engine.FaC, PD = new bC.e(oD), PD.clearColor = new QC.e(0, 0, 0, 0), PD.ambientColor = new QC.Color3(1, 1, 1), aD = new cC.d("ci", 0, 0, 1, hC.tQ.Zero(), PD), aD.attachControl(iD, !0), aD.panningSensibility = 0, QD = new NC(aD, yD, CD.c.player.pitch), rD = (0, oC.r)("Player", PD, !0).then((DC => {
          AD = DC.meshApi, KD = DC.capeMesh, LD = CC.wc.kH, vD = (0, oC.i)("Player", yD, !0, !0), LD.setPosition(vD, 0, -yD, 0);
          const lC = LD.getNamedNode(vD, "BodyMesh");
          LD.attachTransformNode(KD, vD, lC), LD.set(vD, "aOpacity", 1), LD.rW(vD, "aOpacity", 1), cD = new XC.d(PD, LD, vD), hD = new TC(PD, yD), kD = new GC(PD, yD), bD = new iC.AnimatorState, bD.sh = CC, bD.thinInstMgr = LD, bD.iH = vD, bD.vaC = LD.naC(vD, 0), bD.modelLifeformType = "Player", bD.nodeNameAliases = (0, pC.c)("Player").nodeNameAliases;
          const aC = KD.cW().boundingBox;
          KD.position.y = ((24 - aC.maximum.y + aC.minimum.y) / 2 - 1 / 32) / yD, KD.position.z = -1 / yD, KD.rotationQuaternion = null;
          const PC = Math.PI / 18,
            AC = aC.maximum.y / yD;
          KD.rotation.x = PC;
          const KC = Math.cos(PC),
            LC = Math.sin(PC);
          KD.position.y += AC * (1 - KC) + 0 * LC, KD.position.z -= AC * LC + 0 * (1 - KC);
          const vC = new rC.StandardMaterial("capeMaterial", KD.YV());
          KD.material = vC;
          const bC = new QC.Color3(1, 1, 1);
          vC.diffuseColor = new QC.Color3, vC.specularColor = new QC.Color3, vC.emissiveColor = new QC.Color3, vC.ambientColor = new QC.Color3, bC.scaleToRef(.43, vC.diffuseColor), bC.scaleToRef(1.75, vC.ambientColor), vC.freeze();
          const cC = new kC.b("light", new hC.tQ(-.1, 1, -.3), PD);
          cC.diffuse = new QC.Color3(1, 1, 1), cC.specular = new QC.Color3(1, 1, 1), cC.groundColor = new QC.Color3(.5, .5, .5)
        }))
      }(), new wD(CC, DC)
    }
  },
  43457: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CapeMaterialPlugin: () => EC,
      HueTintMaterialPlugin: () => xC,
      LifeformMaterialPlugin: () => nC,
      OverlayMaterialPlugin: () => wC
    });
    var oC = lC(43459),
      aC = lC(40096);
    class PC extends((0, oC.d)(aC.d)) {}(0, oC.g)(aC.d, PC);
    var AC = lC(39378);
    class KC extends((0, oC.d)(AC.f)) {}(0, oC.g)(AC.f, KC);
    var LC = lC(39949);
    class vC extends((0, oC.d)(LC.f)) {}(0, oC.g)(LC.f, vC);
    var bC = lC(39408),
      cC = lC(42810),
      hC = lC(39401);
    class kC extends((0, oC.d)(hC.d)) {
      constructor(CC, DC, lC) {
        super(CC, DC, lC), (0, bC.l)(CC)
      }
      dispose(CC) {
        (0, bC.m)(this._material), super.dispose(CC)
      }
    }(0, oC.g)(hC.d, kC), (0, hC.h)({
      disableUnusedSpecularTerm: oC.c,
      isLightingDisabled: CC => CC instanceof cC.StandardMaterial && CC.disableLighting
    });
    var QC = lC(40823);
    class rC extends((0, oC.d)(QC.g)) {}(0, oC.g)(QC.g, rC);
    var yC = lC(40924),
      iC = lC(39274),
      XC = lC(40215),
      RC = lC(39392);
    class EC extends((0, oC.d)(yC.d)) {}(0, oC.g)(yC.d, EC);
    class xC extends((0, oC.d)(iC.c)) {}(0, oC.g)(iC.c, xC);
    class nC extends((0, oC.d)(XC.k)) {}(0, oC.g)(XC.k, nC);
    class wC extends((0, oC.d)(RC.c)) {}(0, oC.g)(RC.c, wC)
  },
  38148: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      e: () => AC
    });
    var oC = lC(4747);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
        let {
          ITEM_SPRITES: DC,
          ITEM_SPRITES_WITHOUT_FILE: lC,
          ITEM_FILES_WITHOUT_SPRITE: PC
        } = CC;
        aC = function(CC, DC, lC) {
          const aC = new Set,
            PC = (0, oC.x)(DC);
          let AC = 0;
          for (const [oC, KC] of CC.entries()) oC === PC[AC] ? AC++ : aC.add(KC);
          if ("" !== lC)
            for (const KC of lC.split(oC.r)) aC.add(KC);
          return aC
        }(DC.split(oC.r), lC, PC)
      }), (CC => {
        throw PC = null, CC
      })), PC
    }

    function KC(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
    }
  },
  35755: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(1458);

    function aC() {
      var CC, DC;
      return null !== (CC = null === (DC = screen.orientation) || void 0 === DC ? void 0 : DC.type) && void 0 !== CC ? CC : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const PC = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aC() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aC(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, oC.sr)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const CC of this.resizers) CC()
          }
        }), 1e3)
      }
      heldSizer(CC) {
        let DC = !1;
        return () => {
          if (DC && this.isHeld()) return null;
          const lC = CC();
          return DC ||= null !== lC, lC
        }
      }
      onRelease(CC) {
        return this.resizers.add(CC), () => {
          this.resizers.delete(CC)
        }
      }
    }
  },
  38051: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
      const oC = document.createElement("canvas");
      return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
    }

    function aC(CC, DC) {
      return CC.getContext("2d", DC)
    }
    lC.d(DC, {
      e: () => aC,
      g: () => oC
    })
  },
  43526: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      return new Promise((oC => {
        const aC = setTimeout((() => {
            PC(), oC(null)
          }), lC),
          PC = DC((() => {
            clearTimeout(aC);
            const DC = CC();
            oC(null === DC ? null : function(CC) {
              if (0 === CC.width || 0 === CC.height) return null;
              const DC = document.createElement("canvas");
              DC.width = CC.width, DC.height = CC.height;
              const lC = DC.getContext("2d");
              return lC ? (lC.drawImage(CC, 0, 0), DC) : null
            }(DC))
          }))
      }))
    }
    lC.d(DC, {
      b: () => oC
    })
  },
  38044: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      i: () => PC
    });
    const oC = 4e5,
      aC = 2;

    function PC(CC, DC, lC) {
      let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
      const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
      return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
    }
  },
  38076: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC,
      e: () => BC,
      i: () => sC,
      j: () => ZC
    });
    var oC = lC(38082),
      aC = lC(8179),
      PC = lC(8267),
      AC = lC(38084),
      KC = lC(38088),
      LC = lC(38095),
      vC = lC(8593),
      bC = lC(8700),
      cC = lC(38102),
      hC = lC(8897),
      kC = lC(8034),
      QC = lC(9141),
      rC = lC(38105),
      yC = lC(38110),
      iC = lC(9167),
      XC = lC(38115),
      RC = lC(38119),
      EC = lC(382);
    const xC = {
        redTeam: PC.f,
        blueTeam: yC.e,
        greenTeam: RC.c,
        yellowTeam: iC.g,
        cyanTeam: LC.g,
        whiteTeam: kC.faPlus,
        pinkTeam: bC.h,
        grayTeam: cC.h,
        blackTeam: rC.f,
        orangeTeam: XC.f,
        lilacTeam: AC.f,
        purpleTeam: hC.d,
        magentaTeam: KC.e,
        brownTeam: oC.g,
        limeTeam: aC.faBolt,
        lightGrayTeam: vC.i,
        lightBlueTeam: QC.f
      },
      nC = Object.fromEntries(Object.values(xC).map((CC => [wC(CC), CC])));

    function wC(CC) {
      return `team-${CC.iconName}`
    }
    const uC = new Map;
    for (const [UC, TC] of Object.entries(xC)) {
      const CC = wC(TC),
        DC = EC.I[UC];
      DC && uC.set(DC.toLowerCase(), {
        icon: CC,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jC = !1;
    const SC = new Set;

    function BC(CC) {
      if (CC !== jC) {
        jC = CC;
        for (const CC of SC) CC()
      }
    }

    function sC(CC) {
      var DC;
      return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
    }

    function ZC(CC) {
      return SC.add(CC), () => {
        SC.delete(CC)
      }
    }
  },
  10262: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => AC,
      m: () => KC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = "touchSprintChanged";
    let PC = !0;

    function AC() {
      return PC
    }

    function KC(CC) {
      CC !== PC && (PC = CC, oC.h.zb(aC, CC))
    }

    function LC(CC, DC) {
      return null !== CC && null !== DC && CC > DC
    }
  },
  38135: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => LC,
      j: () => KC,
      n: () => vC
    });
    var oC = lC(2223);
    let aC = null,
      PC = 0;
    const AC = new Set;

    function KC() {
      return aC
    }

    function LC() {
      return PC
    }

    function vC(CC) {
      aC = CC, PC++, (0, oC.d)();
      for (const DC of AC) DC()
    }

    function bC(CC) {
      AC.add(CC)
    }
  },
  38142: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      i: () => KC
    });
    var oC = lC(38148);
    let aC = null,
      PC = null;

    function AC() {
      return aC ??= lC.e(75).then((() => lC(43540))).catch((CC => {
        throw aC = null, CC
      })), aC
    }

    function KC() {
      return PC ??= Promise.all([AC(), (0, oC.e)()]).then((CC => {
        let [DC] = CC;
        return DC
      }), (CC => {
        throw PC = null, CC
      })), PC
    }
  },
  38072: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC
    });
    var oC = lC(5516),
      aC = lC(1404),
      PC = lC(682),
      AC = lC(2336),
      KC = lC(38076),
      LC = lC(38064);
    const vC = 10,
      bC = 3,
      cC = 3,
      hC = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      kC = 64,
      QC = 69,
      rC = {
        icon: AC.b,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function yC(CC) {
      return "object" !== typeof CC || null === CC || Array.isArray(CC) ? void 0 : CC
    }
    const iC = new Set(oC.e);

    function XC(CC, DC) {
      return "string" === typeof CC ? (0, LC.l)(CC, DC) : DC
    }

    function RC(CC) {
      return XC(CC.width, bC)
    }

    function EC(CC, DC) {
      var lC;
      const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
      return "both" === oC || oC === DC
    }

    function xC(CC) {
      const DC = RC(CC);
      return "glow" === CC.style ? DC * cC : Math.ceil(DC / 2) + 1
    }

    function nC(CC, DC, lC) {
      var oC, AC;
      const bC = null !== (oC = yC(CC.info)) && void 0 !== oC ? oC : {},
        nC = "string" === typeof CC.name ? CC.name : "",
        wC = bC.subtitle;
      if (Array.isArray(bC.content) && 0 === bC.content.length && !(Array.isArray(wC) && wC.length > 0)) return null;
      const uC = "number" === typeof CC.hideNameSeed ? CC.hideNameSeed : null,
        jC = "" === nC || !0 === CC.mesh ? nC : (0, aC.d)(nC, !lC.canSeeRealPlayerNames, uC);
      if (!jC && !bC.content) return null;
      const SC = "string" === typeof CC.colour ? CC.colour : "default",
        BC = Object.hasOwn(PC.l, SC) ? PC.l[SC] : void 0,
        sC = bC.content ? (0, LC.g)(bC.content, LC.c.DEFAULT_FONT_SIZE, lC, BC) : [{
          kind: "text",
          text: jC,
          size: LC.c.DEFAULT_FONT_SIZE,
          colour: BC
        }],
        ZC = [],
        UC = "boolean" === typeof CC.player ? CC.player : Array.isArray(CC.ranks),
        TC = UC ? (0, KC.i)(bC.backgroundColor) : null;
      TC && ZC.push({
        kind: "rank",
        rank: TC
      });
      for (const aC of Array.isArray(CC.ranks) ? CC.ranks : []) {
        const CC = (0, LC.p)(aC);
        null !== CC && void 0 !== CC && CC.nameTag && CC.visible && ZC.push({
          kind: "rank",
          rank: CC
        })
      }
      ZC.push(...sC), UC && "" !== nC && lC.isFriend(nC) && ZC.push({
        kind: "rank",
        rank: rC
      }), "number" === typeof CC.rL && ZC.push({
        kind: "text",
        text: ` ${CC.rL}m`,
        size: LC.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const dC = wC ? (0, LC.g)(wC, LC.c.DEFAULT_SUBTITLE_FONT_SIZE, lC) : null,
        MC = "string" === typeof bC.backgroundColor ? bC.backgroundColor : "#22283b",
        IC = "string" === typeof bC.subtitleBackgroundColor ? bC.subtitleBackgroundColor : "#1a1e2d",
        eC = yC(bC.healthbar),
        qC = yC(bC.border),
        tC = Array.isArray(CC.effects) ? CC.effects.filter((CC => "string" === typeof CC && iC.has(CC))) : [],
        FC = "number" === typeof CC.health ? Math.max(0, Math.min(1, CC.health)) : null,
        JC = (0, LC.e)(ZC, DC, lC),
        OC = (0, LC.e)(null !== dC && void 0 !== dC ? dC : [], DC, lC),
        VC = {
          width: LC.c.EFFECT_ICON_SIZE * tC.length,
          height: tC.length > 0 ? LC.c.EFFECT_ICON_SIZE : 0
        },
        HC = qC && EC(qC, "nametag") ? xC(qC) : 0,
        WC = XC(null === eC || void 0 === eC ? void 0 : eC.height, vC),
        mC = qC && EC(qC, "healthbar") ? xC(qC) : 0,
        fC = "never" === (null !== (AC = null === eC || void 0 === eC ? void 0 : eC.display) && void 0 !== AC ? AC : "onDamage") ? 0 : WC + mC,
        GC = Math.max(VC.height, HC),
        gC = Math.max(LC.c.VERTICAL_PADDING, fC, HC);
      let zC = Math.max(JC.width, OC.width, VC.width);
      if (qC) {
        const CC = xC(qC) + LC.c.HORIZONTAL_PADDING / 2;
        zC = Math.max(zC, Math.max(JC.width, OC.width) + LC.c.HORIZONTAL_PADDING + 2 * CC)
      }
      const YC = JC.height + OC.height + GC + gC,
        NC = JC.width + LC.c.HORIZONTAL_PADDING,
        pC = OC.width + LC.c.HORIZONTAL_PADDING,
        CD = Math.max(NC, pC),
        DD = (zC - CD) / 2,
        lD = Math.max(VC.height, HC);
      return {
        width: zC,
        height: YC,
        draw: CC => {
          const DC = [];
          if (CC.fillStyle = MC, CC.fillRect(DD, lD, CD, JC.height), (0, LC.k)(ZC, (zC - NC) / 2 + LC.c.HORIZONTAL_PADDING / 2, lD, JC.height, CC, lC, DC), dC) {
            const oC = lD + JC.height;
            CC.fillStyle = IC, CC.fillRect(DD, oC, CD, OC.height), (0, LC.k)(dC, (zC - pC) / 2 + LC.c.HORIZONTAL_PADDING / 2, oC, OC.height, CC, lC, DC)
          }
          let oC = null;
          if (null !== FC) {
            const DC = YC - WC - mC;
            null !== eC && void 0 !== eC && eC.backgroundColour && (CC.fillStyle = eC.backgroundColour, CC.fillRect(DD, DC, CD, WC)), CC.fillStyle = function(CC, DC) {
              const lC = null === CC || void 0 === CC ? void 0 : CC.foregroundColour;
              if ("string" === typeof lC) return lC;
              const oC = [...Array.isArray(lC) && lC.length > 0 ? lC : hC].sort(((CC, DC) => CC.healthFraction - DC.healthFraction)),
                aC = oC.find((CC => DC <= CC.healthFraction));
              return (null !== aC && void 0 !== aC ? aC : oC[oC.length - 1]).colour
            }(eC, FC), CC.fillRect(DD, DC, Math.round(CD * FC), WC), oC = {
              x: DD,
              y: DC,
              width: CD,
              height: WC
            }
          }
          if (qC) {
            const DC = [];
            EC(qC, "nametag") && DC.push({
              x: DD,
              y: lD,
              width: CD,
              height: JC.height + (dC ? OC.height : 0)
            }), oC && EC(qC, "healthbar") && DC.push(oC), DC.length > 0 && function(CC, DC, lC) {
              const oC = RC(DC),
                aC = oC / 2,
                PC = CC => CC.width > 0 && CC.height > 0,
                AC = lC.map((CC => ({
                  x: CC.x + aC,
                  y: CC.y + aC,
                  width: CC.width - oC,
                  height: CC.height - oC
                }))).filter(PC);
              if (0 === AC.length) return;
              const KC = DC => {
                const lC = DC.filter(PC);
                if (0 !== lC.length) {
                  CC.beginPath();
                  for (const DC of lC) CC.rect(DC.x, DC.y, DC.width, DC.height);
                  CC.stroke()
                }
              };
              if (CC.save(), CC.strokeStyle = DC.colour, CC.lineWidth = oC, CC.lineJoin = "round", "glow" === DC.style) CC.shadowColor = DC.colour, CC.shadowBlur = oC * cC, KC(AC), KC(AC);
              else if ("double" === DC.style) {
                KC(AC);
                const CC = oC + 2;
                KC(AC.map((DC => ({
                  x: DC.x + CC,
                  y: DC.y + CC,
                  width: DC.width - 2 * CC,
                  height: DC.height - 2 * CC
                }))))
              } else KC(AC);
              CC.restore()
            }(CC, qC, DC)
          }(0, LC.i)(DC, CC);
          for (let aC = 0; aC < tC.length; aC++) {
            const DC = lC.effectImage(tC[aC]);
            DC && (CC.imageSmoothingEnabled = !1, CC.drawImage(DC, 5 + QC * aC, 5, kC, kC))
          }
        }
      }
    }
  },
  38064: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => XC,
      g: () => kC,
      i: () => xC,
      j: () => EC,
      k: () => RC,
      l: () => vC,
      p: () => cC
    });
    var oC = lC(682),
      aC = lC(368);
    const PC = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      AC = 41;

    function KC(CC) {
      return `bolder ${CC}px 'Jetbrains Mono'`
    }

    function LC(CC) {
      return "object" === typeof CC && null !== CC
    }

    function vC(CC, DC) {
      const lC = "number" === typeof CC ? CC : "string" === typeof CC ? Number(CC.replace("px", "")) : NaN;
      return Number.isFinite(lC) && lC > 0 ? lC : DC
    }

    function bC(CC) {
      return LC(CC) ? CC : void 0
    }

    function cC(CC) {
      const DC = "number" === typeof CC ? oC.p[CC] : CC;
      return "string" === typeof DC && Object.hasOwn(oC.e, DC) ? oC.e[DC] : void 0
    }

    function hC(CC, DC) {
      return "string" === typeof CC ? CC : LC(CC) ? "string" === typeof CC.translationKey ? DC.translate(CC.translationKey, CC.params).map((CC => "string" === typeof CC ? CC : CC.icon)).join("") : "string" === typeof CC.entityName ? DC.shownPlayerName(CC.entityName) : "" : void 0 === CC || null === CC ? "" : String(CC)
    }

    function kC(CC, DC, lC, oC) {
      if (!Array.isArray(CC)) return [];
      const AC = [];
      for (const QC of CC) {
        var KC, cC;
        if (LC(QC) && "chatTag" in QC) {
          AC.push({
            kind: "rank",
            rank: QC
          });
          continue
        }
        if (LC(QC) && "icon" in QC && !("mainRGB" in QC)) {
          var kC;
          AC.push({
            kind: "icon",
            icon: String(QC.icon),
            size: vC(null === (kC = bC(QC.style)) || void 0 === kC ? void 0 : kC.fontSize, PC.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (LC(QC) && (0, aC.vb)(QC)) {
          AC.push({
            kind: "text",
            text: "",
            size: DC,
            colour: oC
          });
          continue
        }
        let CC, rC;
        LC(QC) && (0, aC.ub)(QC) ? (CC = lC.keyBindingText(String(QC.action)), rC = bC(QC.style)) : LC(QC) && "str" in QC ? (CC = QC.str, rC = bC(QC.style)) : CC = QC;
        const yC = vC(null === (KC = rC) || void 0 === KC ? void 0 : KC.fontSize, DC),
          iC = null !== (cC = (0, aC.Zb)(rC)) && void 0 !== cC ? cC : oC;
        if (LC(CC) && "string" === typeof CC.translationKey) {
          const DC = lC.translate(CC.translationKey, CC.params);
          if (DC.some((CC => "string" !== typeof CC))) {
            for (const CC of DC) AC.push("string" === typeof CC ? {
              kind: "text",
              text: CC,
              size: yC,
              colour: iC
            } : {
              kind: "icon",
              icon: CC.icon,
              size: yC
            });
            continue
          }
        }
        AC.push({
          kind: "text",
          text: hC(CC, lC),
          size: yC,
          colour: iC
        })
      }
      return AC
    }

    function QC(CC) {
      return void 0 !== CC && "rank" !== CC.kind
    }

    function rC(CC, DC) {
      const lC = QC(CC),
        oC = QC(DC);
      return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * PC.HORIZONTAL_PADDING : 0
    }

    function yC(CC) {
      return "rank" === CC.kind ? PC.DEFAULT_FONT_SIZE : CC.size
    }

    function iC(CC, DC, lC) {
      return "icon" === CC.kind ? CC.size : "rank" === CC.kind ? function(CC, DC) {
        const lC = DC.rankIcon(CC.rank.icon);
        return lC ? AC * (lC.width / lC.height) : AC
      }(CC, lC) + PC.HORIZONTAL_PADDING : (lC.glyphsShown(CC.text), DC.font = KC(CC.size), DC.measureText(CC.text).width)
    }

    function XC(CC, DC, lC) {
      if (0 === CC.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let oC = 0;
      for (const PC of CC) oC = Math.max(oC, yC(PC));
      const aC = [];
      let AC = rC(void 0, CC[0]);
      for (let PC = 0; PC < CC.length; PC++) {
        const oC = AC;
        AC += iC(CC[PC], DC, lC), AC += rC(CC[PC], CC[PC + 1]), aC.push({
          x: oC,
          width: AC - oC
        })
      }
      return {
        width: AC,
        height: oC + PC.VERTICAL_PADDING,
        sizes: aC
      }
    }

    function RC(CC, DC, lC, oC, aC, PC, AC) {
      DC += rC(void 0, CC[0]);
      for (let KC = 0; KC < CC.length; KC++) {
        const LC = EC(CC[KC], DC, lC, oC, aC, PC, AC);
        DC += 0 === LC ? 0 : LC + rC(CC[KC], CC[KC + 1])
      }
    }

    function EC(CC, DC, lC, oC, aC, LC, vC, bC) {
      var cC;
      if ("icon" === CC.kind) {
        const oC = LC.iconImage(CC.icon);
        return oC && vC.push({
          image: oC,
          x: DC,
          y: lC + PC.VERTICAL_PADDING / 2,
          size: CC.size
        }), CC.size
      }
      if ("rank" === CC.kind) {
        const KC = null !== bC && void 0 !== bC ? bC : iC(CC, aC, LC);
        return function(CC, DC, lC, oC, aC, KC, LC) {
          var vC, bC;
          const {
            rank: cC
          } = CC;
          KC.fillStyle = cC.mainRGB, KC.fillRect(DC, lC, oC, aC);
          const hC = LC.rankIcon(cC.icon);
          if (!hC) return;
          const kC = AC / hC.height,
            QC = DC + (oC - hC.width * kC) / 2,
            rC = lC + (aC - AC) / 2,
            yC = new Path2D(hC.path),
            iC = PC.TEXT_SHADOW_WIDTH,
            XC = (null === (vC = cC.nameTag) || void 0 === vC ? void 0 : vC.iconShadowRGB) || "black";
          for (const PC of [-1, 1])
            for (const CC of [-1, 1]) nC(KC, yC, QC + iC * PC, rC + iC * CC, kC, XC);
          nC(KC, yC, QC, rC, kC, (null === (bC = cC.nameTag) || void 0 === bC ? void 0 : bC.iconRGB) || "white")
        }(CC, DC, lC, KC, oC, aC, LC), KC
      }
      if (0 === CC.text.length) return 0;
      const hC = KC(CC.size);
      aC.font = hC;
      const kC = null !== bC && void 0 !== bC ? bC : aC.measureText(CC.text).width;
      return function(CC, DC, lC, oC, aC, AC) {
        const KC = PC.TEXT_SHADOW_WIDTH;
        AC.font = oC, AC.fillStyle = "black";
        for (const PC of [-1, 1])
          for (const oC of [-1, 1]) AC.fillText(CC, DC + KC * PC, lC + KC * oC);
        AC.fillStyle = aC, AC.fillText(CC, DC, lC)
      }(CC.text, DC, lC + oC - PC.VERTICAL_PADDING + 5, hC, null !== (cC = CC.colour) && void 0 !== cC ? cC : "white", aC), kC
    }

    function xC(CC, DC) {
      for (const {
          image: lC,
          x: oC,
          y: aC,
          size: PC
        }
        of CC) DC.imageSmoothingEnabled = !1, DC.drawImage(lC, oC, aC, PC, PC)
    }

    function nC(CC, DC, lC, oC, aC, PC) {
      CC.save(), CC.translate(lC, oC), CC.scale(aC, aC), CC.fillStyle = PC, CC.fill(DC), CC.restore()
    }
  },
  38131: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => gC,
      f: () => DD,
      i: () => HC,
      k: () => mC,
      o: () => fC,
      p: () => GC,
      s: () => aD,
      u: () => WC,
      y: () => OC
    });
    var oC = lC(5516),
      aC = lC(5546),
      PC = lC(35846),
      AC = lC(4738),
      KC = lC(4731),
      LC = lC(1596),
      vC = lC(38051),
      bC = lC(125),
      cC = lC(1396),
      hC = lC(38076),
      kC = lC(38135),
      QC = lC(38142),
      rC = lC(9562),
      yC = lC(8998),
      iC = lC(9152),
      XC = lC(9271),
      RC = lC(9428),
      EC = lC(9442);
    const xC = {
      youtube: rC.g,
      "person-military-pointing": yC.e,
      sparkle: iC.g,
      user: XC.d,
      wrench: RC.d,
      zap: EC.d,
      ...hC.d
    };

    function nC(CC) {
      const [DC, lC, , , oC] = CC.icon;
      return {
        width: DC,
        height: lC,
        path: "string" === typeof oC ? oC : oC.join(" ")
      }
    }
    const wC = new Map(Object.entries(xC).map((CC => {
      let [DC, lC] = CC;
      return [DC, nC(lC)]
    })));
    let uC = !1;
    const jC = new Set;
    var SC = lC(38156);
    const BC = "Jetbrains Mono",
      sC = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ZC = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function UC(CC) {
      return CC.split(",").map((CC => {
        const [DC, lC = DC] = CC.slice(2).split("-");
        return [parseInt(DC, 16), parseInt(lC, 16)]
      }))
    }
    const TC = {
        latin: UC(sC),
        rest: UC(ZC)
      },
      dC = new RegExp(`[${TC.rest.map((CC=>{let[DC,lC]=CC;return`\\u{${DC.toString(16)}}-\\u{${lC.toString(16)}}`})).join("")}]`, "u");

    function MC(CC) {
      return DC => {
        console.warn(`[bloxd-wasm-client] the text font's ${CC} file did not load`, DC)
      }
    }
    const IC = 397,
      eC = 1,
      qC = {
        translate: CC => [CC],
        keyBindingText: CC => CC,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let tC = null,
      FC = 0,
      JC = "none";

    function OC() {
      return FC
    }
    const VC = new Set;

    function HC(CC) {
      return VC.add(CC), () => {
        VC.delete(CC)
      }
    }

    function WC() {
      FC++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? JC = "all" : "none" === JC && (JC = "notBoards");
      for (const CC of VC) CC()
    }(0, hC.j)((() => {
      WC(!1)
    })), (0, LC.t)((() => {
      (function() {
        const CC = uC;
        return uC = !1, CC
      })() && WC(!1)
    }));
    const mC = new class {
      constructor(CC) {
        this.loaded = CC, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(BC, `url(${(0,SC.h)()}) format("woff2")`, {
            unicodeRange: sC
          }).load().then((CC => {
            document.fonts.add(CC), this.loaded()
          }), MC("Latin"));
          const CC = new FontFace(BC, `url(${(0,SC.k)()}) format("woff2")`, {
            unicodeRange: ZC,
            display: "swap"
          });
          document.fonts.add(CC), CC.loaded.then((() => {
            this.loaded()
          }), MC("rest")), this.rest = CC, this.restWanted && CC.load()
        }
        return this.latin
      }
      loadRest() {
        var CC;
        this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
      }
      async untilLoadedFor(CC) {
        await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${BC}'`, CC).catch((DC => {
          console.warn("[bloxd-wasm-client] the text font did not load for", CC, DC)
        }))
      }
      loadFor(CC) {
        !this.restWanted && dC.test(CC) && this.loadRest()
      }
    }(WC);

    function fC(CC) {
      Object.assign(qC, CC), qC.loadsFontRest && mC.loadRest(), WC(!1)
    }

    function GC(CC) {
      CC !== tC && (tC = CC, WC())
    }

    function gC(CC) {
      if ("none" === JC || null === CC) return;
      CC(IC, "all" === JC ? 0 : eC, new Uint8Array(0)) && (JC = "none")
    }
    const zC = new Map,
      YC = new Map;

    function NC(CC, DC, lC) {
      var oC;
      const aC = lC ? `${CC}#${lC.join(",")}` : CC,
        PC = zC.get(aC);
      if (PC) return PC.image;
      const AC = {
        image: null !== (oC = YC.get(aC)) && void 0 !== oC ? oC : null
      };
      return zC.set(aC, AC), DC().then((async CC => {
        if (null === CC) return null;
        const DC = new Image;
        DC.crossOrigin = "anonymous", DC.src = CC, await DC.decode();
        const oC = await createImageBitmap(DC);
        if (!lC) return oC;
        try {
          return function(CC, DC) {
            let [lC, oC, aC] = DC;
            const PC = (0, vC.g)(CC.width, CC.height),
              {
                canvas: AC
              } = PC;
            return PC.drawImage(CC, 0, 0), PC.globalCompositeOperation = "multiply", PC.fillStyle = `rgb(${lC}, ${oC}, ${aC})`, PC.fillRect(0, 0, AC.width, AC.height), PC.globalCompositeOperation = "destination-in", PC.drawImage(CC, 0, 0), AC
          }(oC, lC)
        } finally {
          oC.close()
        }
      })).then((CC => {
        zC.get(aC) === AC && YC.delete(aC), CC !== AC.image && (AC.image = CC, WC(!1))
      }), (DC => {
        console.warn(`[bloxd-wasm-client] text icon ${CC} did not load`, DC), zC.get(aC) === AC && (zC.delete(aC), YC.delete(aC), null !== AC.image && WC(!1))
      })), AC.image
    }(0, kC.e)((() => {
      YC.clear();
      for (const [CC, {
          image: DC
        }] of zC) null !== DC && YC.set(CC, DC);
      zC.clear(), WC(!1)
    }));
    const pC = new Set(oC.e),
      CD = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function DD() {
      (0, QC.i)().catch((() => {}))
    }

    function lD(CC) {
      return pC.has(CC) ? NC(`icon:${CC}`, (async () => {
        var DC, lC;
        return null !== (DC = null === (lC = (0, kC.j)()) || void 0 === lC ? void 0 : lC.textureUrl(CC)) && void 0 !== DC ? DC : (await (0, QC.e)()).ingameIconUrl(CC)
      })) : null
    }
    let oD = "unasked";
    const aD = {
      get canSeeRealPlayerNames() {
        return bC.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return bC.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return tC
      },
      shownPlayerName: CC => (0, cC.f)(CC, qC.hiddenNames),
      translate: (CC, DC) => {
        const lC = "object" === typeof DC && null !== DC ? DC : void 0;
        return qC.translate(CC, (0, cC.i)(lC, qC.hiddenNames))
      },
      keyBindingText: CC => qC.keyBindingText(CC),
      isFriend: CC => qC.isFriend(CC, qC.hiddenNames),
      iconImage: function(CC) {
        if (pC.has(CC)) return lD(CC);
        if ("unasked" === oD && (oD = "loading", (0, KC.e)().then((() => {
            oD = "in", WC(!1)
          }), (CC => {
            oD = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", CC)
          }))), "in" !== oD) return null;
        const DC = (0, AC.c)(CC),
          lC = void 0 === DC ? void 0 : (0, PC.itemTypeNameOf)(DC);
        if ("Gun" === lC) return null;
        const oC = (0, KC.b)(CC),
          LC = void 0 !== lC && CD.has(lC);
        if (LC && void 0 === oC) return null;
        const vC = void 0 !== DC && "GrayscaleArmour" === (0, PC.itemTypeOf)(DC) || Object.hasOwn(aC.c, CC),
          bC = null !== oC && void 0 !== oC ? oC : CC;
        return NC(LC ? `block:${bC}` : `item:${bC}`, (async () => {
          var CC, DC;
          const lC = (0, kC.j)(),
            oC = await (0, QC.i)();
          return null !== (CC = null !== (DC = null === lC || void 0 === lC ? void 0 : lC.textureUrl(bC)) && void 0 !== DC ? DC : oC.itemSpriteUrl(bC)) && void 0 !== CC ? CC : LC ? null : oC.notFoundUrl()
        }), vC ? (0, aC.f)(CC) : void 0)
      },
      effectImage: lD,
      rankIcon: function(CC) {
        const DC = wC.get(CC);
        if (DC) return DC;
        const lC = (0, LC.e)(CC, (0, LC.j)(CC));
        if (!lC) return (0, LC.g)("brands") && (0, LC.g)("solid") ? jC.has(CC) || (jC.add(CC), console.warn(`[bloxd-wasm-client] unknown rank icon "${CC}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : uC = !0, null;
        const oC = nC(lC);
        return wC.set(CC, oC), oC
      },
      glyphsShown: CC => {
        mC.loadFor(CC)
      }
    }
  },
  38156: (CC, DC, lC) => {
    function oC() {
      return lC(38164)
    }

    function aC() {
      return lC(38168)
    }

    function PC(CC) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(CC)
    }
    lC.d(DC, {
      d: () => PC,
      h: () => oC,
      k: () => aC
    })
  },
  43459: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => VC,
      d: () => RC,
      g: () => zC
    });
    var oC = lC(42810),
      aC = lC(43464),
      PC = lC(43512),
      AC = lC(43471),
      KC = lC(39924),
      LC = lC(39933),
      vC = lC(39937),
      bC = lC(39942),
      cC = lC(39359),
      hC = lC(39324),
      kC = lC(39327),
      QC = lC(43476),
      rC = lC(39297),
      yC = lC(39313),
      iC = lC(39279);

    function XC(CC, DC) {
      return Object.assign((function(CC, lC, oC, aC) {
        return DC(this.featureState, CC, lC, oC, aC)
      }), {
        oc: CC
      })
    }

    function RC(CC) {
      const DC = class extends QC.e {
          constructor(DC, lC) {
            const oC = (0, yC.Y)(DC),
              aC = oC && (0, yC.x)(oC, CC.name);
            for (var PC = arguments.length, AC = new Array(PC > 2 ? PC - 2 : 0), KC = 2; KC < PC; KC++) AC[KC - 2] = arguments[KC];
            super(DC, CC.name, CC.priority, aC ? aC.defines : CC.defines(...AC), !1), this.featureState = void 0, this.featureState = lC, this._pluginManager._addPlugin(this), this._enable(!0), (0, yC.A)(this._material, CC, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return CC.className
          }
          isCompatible(CC) {
            return CC === iC.d.GLSL || CC === iC.d.WGSL
          }
        },
        lC = (0, rC.h)(CC);
      for (const [oC, aC] of Object.entries(rC.e)) {
        const PC = CC[oC];
        if (PC) {
          const CC = lC[oC];
          Object.defineProperty(DC.prototype, aC, {
            value: XC(PC, CC),
            writable: !0,
            configurable: !0
          })
        }
      }
      return DC
    }
    class EC extends(RC(KC.e)) {}
    var xC = lC(42352),
      nC = lC(43485),
      wC = lC(43488);

    function uC(CC, DC, lC) {
      return (0, wC.d)(lC, DC.urls, (() => async function(CC, DC, lC) {
        const {
          width: oC
        } = CC[0].getSize(), aC = CC.map(((CC, lC) => {
          var aC;
          const PC = Math.round(CC.getSize().height / oC),
            AC = null === DC || void 0 === DC ? void 0 : DC[lC];
          return {
            pixels: AC && AC.byteLength === oC * oC * PC * 4 ? AC : null !== (aC = jC.get(CC.getInternalTexture())) && void 0 !== aC ? aC : CC._readPixelsSync(),
            layers: PC
          }
        })), PC = Math.min(lC.eQ().getCaps().texture2DArrayMaxLayerCount, 256), KC = (0, wC.c)(aC, oC, PC).map((CC => {
          let {
            pixels: DC,
            layers: aC
          } = CC;
          return {
            atlas: new nC.d(DC, oC, oC, aC, xC.b.TEXTUREFORMAT_RGBA, lC, !0, !1, AC.d.NEAREST_NEAREST_MIPLINEAR),
            layers: aC
          }
        }));
        return CC.forEach(((CC, DC) => {
          const oC = CC.getInternalTexture();
          jC.has(oC) || (! function(CC, DC) {
            const lC = DC.createRawTexture(new Uint8Array(4), 1, 1, xC.b.TEXTUREFORMAT_RGBA, !1, !1, AC.d.NEAREST_SAMPLINGMODE);
            CC._hardwareTexture.release(), DC.unbindAllTextures(), lC._swapAndDie(CC, !1)
          }(oC, lC.eQ()), jC.set(oC, aC[DC].pixels))
        })), KC
      }(CC, DC.pixels, lC)))
    }
    const jC = new WeakMap;
    var SC = lC(39947);
    class BC extends(RC(LC.h)) {
      constructor(CC, DC) {
        super(CC, DC), this.loaded = new Set, this.mirrors = void 0, this.mirrors = DC.textures.map((CC => CC.mirror)), DC.useWebGL2 && !DC.imagesPerAtlas.length && DC.textureAtlases.splice(0, DC.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((CC, DC) => {
          CC.onLoadObservable.add((CC => {
            this.setTextureArrayData(CC, DC).catch((CC => {
              console.error(`Failed to build the texture arrays, at atlas ${DC}`, CC)
            }))
          }))
        })), (0, SC.k)(DC, CC.shaderLanguage)
      }
      async setTextureArrayData(CC, DC) {
        const lC = this.featureState,
          {
            width: oC,
            height: aC
          } = CC.getSize(),
          PC = this._material.shaderLanguage;
        if (!lC.useWebGL2) return void(0, SC.d)(this._material, lC, DC, oC, Math.round(aC / oC), PC);
        if (this.loaded.add(DC), this.loaded.size < this.mirrors.length) return;
        const AC = await uC(this.mirrors, lC.sources, this._material.YV());
        (0, SC.c)(this._material, lC, AC, oC, PC)
      }
    }
    var sC = lC(43496),
      ZC = lC(42854),
      UC = lC(39136),
      TC = lC(43504),
      dC = lC(42951),
      MC = lC(42848),
      IC = lC(43441),
      eC = lC(39576),
      qC = lC(43507);
    class tC extends sC.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const FC = {
      Mesh: TC.c,
      TransformNode: IC.d,
      Yb: sC.b,
      VertexBuffer: sC.d,
      BoundingInfo: ZC.d,
      tQ: UC.tQ,
      ArenaBuffer: tC,
      SubMesh: MC.d,
      VertexData: dC.e,
      MirroredGeometry: qC.e,
      meshFromArrays: qC.i,
      plainMeshFromArrays: qC.j
    };
    (0, eC.g)(FC);
    var JC = lC(39408);
    class OC extends(RC(bC.i)) {
      constructor(CC, DC) {
        if (super(CC, DC), CC instanceof oC.StandardMaterial && DC.dirLightCount > 0) {
          const DC = CC,
            lC = DC._blockDirtyMechanism;
          DC._blockDirtyMechanism = !0, CC.disableLighting = !0, DC._blockDirtyMechanism = lC;
          const oC = (0, yC.Y)(CC);
          oC && (oC.disableLighting = !0, (0, yC.X)(oC))
        }(0, JC.l)(CC)
      }
      dispose(CC) {
        (0, JC.m)(this._material), super.dispose(CC)
      }
    }

    function VC(CC, DC) {
      if (!(DC instanceof oC.StandardMaterial) || DC.specularTexture) return;
      const {
        r: lC,
        g: aC,
        b: PC
      } = DC.specularColor;
      0 === lC && 0 === aC && 0 === PC && (CC.SPECULARTERM = !1)
    }(0, bC.h)({
      disableUnusedSpecularTerm: VC
    });
    var HC = lC(39332),
      WC = lC(39587);
    const mC = new RegExp(`^#define ${vC.d}\\s*$`, "m");
    class fC extends(RC(vC.i)) {
      constructor(CC, DC) {
        super(CC, DC), this.uQ = !1, DC.ditherOnlyWhileFading && (WC.d.add(CC), this.prewarmDitherTwins(CC))
      }
      prewarmDitherTwins(CC) {
        const DC = new WeakSet;
        CC.onEffectCreatedObservable.add((lC => {
          let {
            effect: oC,
            subMesh: aC
          } = lC;
          if (this.featureState.prewarmingDither || DC.has(oC)) return;
          DC.add(oC);
          const PC = null === aC || void 0 === aC ? void 0 : aC.getMesh();
          PC && !mC.test(oC.defines) && CC.YV().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(PC) || DC.delete(oC)
          }))
        }))
      }
      prewarmDither(CC) {
        if (this.uQ || CC.jT()) return !1;
        const DC = new MC.d(0, 0, 0, 0, 0, CC, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(CC, DC)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== DC.effect
      }
      dispose(CC) {
        this.uQ = !0, super.dispose(CC)
      }
    }
    class GC extends(RC(cC.b)) {}
    const gC = new Map;

    function zC(CC, DC) {
      gC.set(CC, DC)
    }
    zC(KC.e, EC), zC(LC.h, BC), zC(vC.i, fC), zC(bC.i, OC), zC(cC.b, GC), (0, hC.d)({
      create: (CC, DC) => {
        const lC = new oC.StandardMaterial(CC.name, DC);
        return (0, HC.n)(CC, lC), lC.detailMap._pluginDefineNames
      },
      write: (CC, DC, lC) => {
        (0, HC.V)(CC.mirror, DC, lC)
      },
      addFeature: (CC, DC, lC) => {
        const oC = gC.get(DC.feature);
        if (!oC) throw new Error(`${DC.feature.name} has no plugin class (registerPluginClass)`);
        new oC(CC.mirror, DC.state, ...lC)
      },
      texture: (CC, DC, lC) => {
        let {
          url: oC,
          noMipmap: aC,
          invertY: PC,
          samplingMode: KC,
          data: LC,
          sets: vC
        } = lC;
        if (!LC) {
          const lC = new AC.d(oC, DC, aC, PC, KC);
          return Object.assign(lC, vC), void(0, kC.I)(CC, lC)
        }
        const bC = {},
          cC = new Promise(((CC, DC) => {
            bC.onLoad = CC, bC.onError = (CC, lC) => {
              DC(new Error(`${LC.context}: ${(null===lC||void 0===lC?void 0:lC.message)||CC||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hC,
            bytes: QC,
            label: rC
          } = LC,
          yC = {
            noMipmap: aC,
            invertY: !1,
            samplingMode: KC,
            ...bC,
            mimeType: hC,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          iC = new AC.d(null, DC, yC);
        HC.q.set(iC, cC), Object.assign(iC, vC), iC.updateURL(oC, QC);
        const XC = iC.getInternalTexture();
        XC && (XC.label = rC), CC.uvSet = iC.coordinatesIndex, CC.matrix.set((0, HC.M)(iC)), (0, kC.I)(CC, iC)
      },
      cube: (CC, DC, lC) => {
        let {
          rootUrl: oC,
          files: PC,
          noMipmap: KC,
          luminance: LC
        } = lC;
        const {
          samplingMode: vC
        } = CC.sampler, bC = vC === (0, kC.z)(KC) ? null : () => {
          (0, HC.J)(cC, vC)
        }, cC = new aC.d(oC, DC, null, KC, PC, bC, null, (0, kC.x)(LC));
        cC.coordinatesMode = AC.d.SKYBOX_MODE, (0, kC.I)(CC, cC)
      },
      canvas: (CC, DC, lC) => {
        let {
          width: oC,
          height: aC,
          mipmaps: KC,
          samplingMode: LC,
          hasAlpha: vC = !1,
          wrap: bC = AC.d.CLAMP_ADDRESSMODE
        } = lC;
        const cC = new PC.e(DC, {
          width: oC,
          height: aC
        }, CC, KC, LC);
        cC.hasAlpha = vC, cC.wrapU = bC, cC.wrapV = bC;
        const hC = (0, HC.z)(cC);
        return (0, HC.B)(hC, cC), hC
      }
    })
  },
  43507: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => cC,
      j: () => hC
    });
    var oC = lC(43496),
      aC = lC(42614),
      PC = lC(42854),
      AC = lC(42954),
      KC = lC(43504),
      LC = lC(42951),
      vC = lC(39458);
    class bC extends AC.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (CC, DC) => {
          this.releaseUnlessInstanced(DC)
        }, this.onLinked = null
      }
      link(CC) {
        var DC;
        (0, vC.s)(CC), this.model = CC, null === (DC = this.onLinked) || void 0 === DC || DC.call(this, CC)
      }
      relink() {
        this.release();
        const CC = [];
        for (const aC of Object.values(this._vertexBuffers))
          if (!aC.getIsInstanced()) {
            const {
              byteOffset: DC,
              byteStride: lC,
              type: oC,
              normalized: PC
            } = aC;
            CC.push({
              kind: aC.getKind(),
              data: aC.getData(),
              offset: DC,
              stride: lC,
              components: aC.getSize(),
              glType: oC,
              isNormalized: PC
            })
          } const DC = this._indices.length ? this._indices : null,
          {
            minimum: lC,
            maximum: oC
          } = this.extend;
        this.link(new vC.i(CC, DC, this.getTotalVertices(), new Float64Array(lC.OaC()), new Float64Array(oC.OaC())))
      }
      copy(CC) {
        if (!this.model) return super.copy(CC);
        const DC = new bC(CC, this.YV()),
          lC = this.VaC(void 0, !0);
        lC && DC.setIndices(lC);
        let AC = !1;
        for (const PC in this._vertexBuffers) {
          const CC = this._vertexBuffers[PC],
            lC = CC.getData();
          if (!lC) continue;
          const KC = CC.getSize(),
            {
              type: LC,
              byteOffset: vC,
              byteStride: bC,
              normalized: cC
            } = CC;
          AC ||= CC.isUpdatable();
          const hC = CC.getIsInstanced() ? (lC instanceof Array ? 4 * lC.length : lC.byteLength) / bC : this.getTotalVertices(),
            kC = (0, aC.p)(lC, KC, LC, vC, bC, hC, !0),
            QC = {
              updatable: CC.isUpdatable(),
              stride: KC,
              type: LC,
              normalized: cC,
              takeBufferOwnership: !0,
              instanced: CC.getIsInstanced()
            };
          DC.setVerticesBuffer(new oC.d(this.eQ(), kC, PC, QC), hC)
        }
        return DC._updatable = AC, DC._boundingInfo = new PC.d(this.extend.minimum, this.extend.maximum), DC.relink(), DC
      }
      static mergeMeshes(CC, DC, lC, oC, aC, PC) {
        const LC = CC[0].YV(),
          vC = new KC.c(CC[0].name + "_merged", LC),
          cC = new bC(AC.d.RandomId(), LC, void 0, !1, vC);
        try {
          if (!KC.c.MergeMeshes(CC, DC, lC, vC, aC, PC)) return vC.dispose(), null
        } catch (hC) {
          throw vC.dispose(), hC
        }
        return cC.relink(), vC
      }
      removeVerticesData(CC) {
        this.releaseUnlessInstanced(CC), super.removeVerticesData(CC)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(CC) {
        var DC;
        CC && null !== (DC = this.getVertexBuffer(CC)) && void 0 !== DC && DC.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, vC.z)(this.model), this.model = null)
      }
    }

    function cC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KC.c(CC, lC);
      const aC = (0, vC.p)(DC),
        {
          positions: PC,
          normals: cC,
          uvs: hC,
          indices: kC,
          named: QC = {}
        } = DC,
        rC = new LC.e;
      rC.positions = PC, rC.normals = null !== cC && void 0 !== cC ? cC : null, rC.uvs = null !== hC && void 0 !== hC ? hC : null, rC.indices = kC;
      const yC = new bC(AC.d.RandomId(), lC, rC, !1, oC);
      for (const {
          kind: AC,
          components: KC
        }
        of aC.vertexAttributes) AC in QC && oC.setVerticesData(AC, QC[AC], !1, KC);
      return yC.link(aC), oC
    }

    function hC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aC = new KC.c(CC, lC),
        {
          positions: PC,
          normals: AC,
          uvs: vC,
          indices: bC
        } = DC;
      return Object.assign(new LC.e, {
        positions: PC,
        normals: AC,
        uvs: vC,
        indices: bC
      }).applyToMesh(aC, oC), aC
    }
  },
  43488: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      const oC = DC * DC * 4,
        aC = CC[0].layers,
        PC = aC * (CC.length - 1) + CC[CC.length - 1].layers,
        AC = new Uint8Array(PC * oC);
      CC.forEach(((DC, lC) => {
        const PC = lC + 1 < CC.length ? Math.min(DC.layers, aC) : DC.layers;
        AC.set(new Uint8Array(DC.pixels.buffer, DC.pixels.byteOffset, PC * oC), lC * aC * oC)
      }));
      const KC = Math.max(1, Math.min(PC, lC || PC));
      if (KC === PC) return [{
        pixels: AC,
        layers: PC
      }];
      const LC = [];
      for (let vC = 0; vC < PC; vC += KC) {
        const CC = Math.min(PC, vC + KC);
        LC.push({
          pixels: AC.slice(vC * oC, CC * oC),
          layers: CC - vC
        })
      }
      return LC
    }
    lC.d(DC, {
      c: () => oC,
      d: () => PC
    });
    const aC = new WeakMap;

    function PC(CC, DC, lC) {
      var oC, PC;
      const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
      aC.set(CC, AC);
      const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
      AC.set(DC[0], KC);
      const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
      if (LC) return LC.built;
      const vC = {
        urls: [...DC],
        built: lC()
      };
      return KC.push(vC), vC.built.catch((() => {
        KC.splice(KC.indexOf(vC), 1)
      })), vC.built
    }
  },
  38164: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38168: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);