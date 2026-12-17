export const id = 226;
export const ids = [226];
export const modules = {
  46026: (UU, jU, eU) => {
    function nU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function FU(UU) {
      const jU = UU.particles;
      return {
        opts: {
          texture: jU.texture,
          capacity: jU.capacity,
          minLifeTime: jU.minLifeTime,
          maxLifeTime: jU.maxLifeTime,
          minSize: jU.minSize,
          maxSize: jU.maxSize,
          minEmitPower: jU.minEmitPower,
          maxEmitPower: jU.maxEmitPower,
          emitRate: jU.emitRate,
          gravity: nU(jU.gravity),
          dir1: nU(jU.dir1),
          dir2: nU(jU.dir2),
          colorGradients: jU.colorGradients,
          blendMode: jU.blendMode
        },
        half: [jU.width / 2, jU.height / 2, jU.depth / 2]
      }
    }
    eU.d(jU, {
      e: () => FU
    })
  },
  46024: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      f: () => qU,
      h: () => wU,
      k: () => AU
    });
    var nU = eU(144),
      FU = eU(3368),
      OU = eU(4978);
    const pU = {
        hat: {
          hat_0_0: 132,
          hat_0_1: 132,
          hat_0_2: 132,
          hat_0_3: 132,
          hat_0_4: 132,
          hat_0_5: 132,
          hat_0_6: 132,
          hat_13_0: 147,
          hat_13_1: 147,
          hat_13_2: 147,
          hat_13_3: 147,
          hat_13_4: 147,
          hat_13_5: 147,
          hat_13_6: 147,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 135,
          hat_15_1: 135,
          hat_15_2: 135,
          hat_15_3: 135,
          hat_15_4: 135,
          hat_15_5: 135,
          hat_15_6: 135,
          hat_17_0: 148,
          hat_17_1: 148,
          hat_17_2: 148,
          hat_17_3: 148,
          hat_17_4: 148,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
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
          hat_22_0: 138,
          hat_22_1: 138,
          hat_22_2: 138,
          hat_22_3: 138,
          hat_22_4: 138,
          hat_22_5: 138,
          hat_22_6: 138,
          hat_22_7: 138,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 140,
          hat_27_0: 183,
          hat_27_1: 183,
          hat_27_2: 183,
          hat_27_3: 183,
          hat_27_4: 183,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 155,
          hat_29_1: 155,
          hat_29_2: 155,
          hat_29_3: 155,
          hat_2_0: 133,
          hat_2_1: 133,
          hat_2_2: 133,
          hat_2_3: 133,
          hat_2_4: 133,
          hat_2_5: 133,
          hat_2_6: 133,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 132,
          hat_32: 142,
          hat_33: 147,
          hat_34: 135,
          hat_35: 151,
          hat_36: 170,
          hat_37: 150,
          hat_38: 168,
          hat_39: 164,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_11_0: 140,
          head_11_1: 140,
          head_11_2: 140,
          head_11_3: 140,
          head_11_4: 140,
          head_11_5: 140,
          head_11_6: 140,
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
        }
      },
      KU = ["hat", "head"];
    class TU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = UU, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.xW = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(UU) {
        var jU;
        const {
          feet: eU,
          heading: nU,
          tuning: FU
        } = UU, OU = Math.min(Math.max(UU.dt, 0), .1), {
          pose: pU,
          xW: KU,
          target: TU
        } = this;
        if (this.started && OU > 0) {
          const UU = Math.hypot(eU[0] - this.lastFeet[0], eU[1] - this.lastFeet[1], eU[2] - this.lastFeet[2]);
          this.speed += (UU / OU - this.speed) * Math.min(OU / .15, 1)
        }
        this.lastFeet[0] = eU[0], this.lastFeet[1] = eU[1], this.lastFeet[2] = eU[2];
        const qU = this.speed > .3;
        this.stillS = qU ? 0 : this.stillS + OU;
        const uU = this.stillS >= .6 && !this.tricking(FU) ? "perched" : "flying";
        "flying" === uU && "perched" === pU.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += OU, this.stepTrick(FU, "flying" === uU && qU && this.sinceTakeOffS >= .4, OU), pU.mode = uU, pU.moving = qU;
        const lU = Math.sin(nU),
          JU = Math.cos(nU);
        "perched" === uU ? (AU(TU, eU, FU.perchOffset, lU, JU), TU[1] += UU.headTopY - eU[1]) : (AU(TU, eU, FU.followOffset, lU, JU), TU[1] += wU(FU, UU.timeS));
        const {
          pos: WU
        } = pU, aU = Math.hypot(TU[0] - WU[0], TU[1] - WU[1], TU[2] - WU[2]);
        if (!this.started || aU > 8 || "perched" === uU && (this.perchLocked || aU < .05)) this.perchLocked = this.started && "perched" === uU, WU[0] = TU[0], WU[1] = TU[1], WU[2] = TU[2], KU[0] = KU[1] = KU[2] = 0;
        else {
          const UU = FU.followStiffness;
          for (let jU = 0; jU < 3; jU++) KU[jU] += (UU * UU * (TU[jU] - WU[jU]) - 2 * UU * KU[jU]) * OU, WU[jU] += KU[jU] * OU
        }
        const zU = nU + FU.yawOffset;
        var fU;
        return this.started ? pU.yaw += ((fU = zU - pU.yaw) - 2 * Math.PI * Math.round(fU / (2 * Math.PI))) * Math.min(8 * OU, 1) : pU.yaw = zU, this.started = !0, pU.seated = "perched" === uU && this.perchLocked, pU.clip = null === (jU = FU.clips) || void 0 === jU ? void 0 : jU[this.Tn(uU, FU)], pU
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(UU) {
        return void 0 !== UU.trick && this.trickS < UU.trick.lengthS
      }
      stepTrick(UU, jU, eU) {
        var nU;
        this.trickS += eU;
        const {
          trick: FU
        } = UU;
        FU && void 0 !== (null === (nU = UU.clips) || void 0 === nU ? void 0 : nU.trick) && jU && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(FU)), this.untilTrickS -= eU, this.untilTrickS <= 0 && !this.tricking(UU) && (this.trickS = 0, this.untilTrickS = this.trickGap(FU)))
      }
      trickGap(UU) {
        let {
          minGapS: jU,
          maxGapS: eU
        } = UU;
        return jU + (eU - jU) * this.random()
      }
      Tn(UU, jU) {
        return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.tricking(jU) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function wU(UU, jU) {
      return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * jU)
    }

    function qU(UU, jU) {
      let eU = OU.h;
      for (const OU of KU) {
        const KU = UU[OU];
        if (void 0 === KU) continue;
        const TU = (0, nU.c)(pU[OU], KU);
        void 0 !== TU && TU > eU && !uU((0, nU.c)(FU.g[OU], KU), jU) && (eU = TU)
      }
      return (eU - OU.h) / 64
    }

    function uU(UU, jU) {
      var eU;
      const nU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== eU ? eU : [];
      return nU.length > 0 && nU.every((UU => {
        var eU, nU;
        return null !== (eU = null === (nU = UU.hideOnArmourPartsEquip) || void 0 === nU ? void 0 : nU.some(jU)) && void 0 !== eU && eU
      }))
    }

    function AU(UU, jU, eU, nU, FU) {
      const [OU, pU, KU] = eU;
      UU[0] = jU[0] + OU * FU + KU * nU, UU[1] = jU[1] + pU, UU[2] = jU[2] - OU * nU + KU * FU
    }
  },
  44498: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => pU
    });
    var nU = eU(8010);
    const FU = "particle-",
      OU = new Set(nU.c);

    function pU(UU) {
      return OU.has(UU)
    }
  },
  13037: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => TU,
      l: () => KU
    });
    eU(22);
    var nU = eU(2686),
      FU = eU(1921),
      OU = eU(1908);
    const pU = UU => {
        var jU, eU;
        return (0, OU.m)() && null !== (jU = null === (eU = (0, FU.f)()) || void 0 === eU ? void 0 : eU.getGlyphForNoaAction(UU)) && void 0 !== jU ? jU : null
      },
      KU = "controllerGlyph:",
      TU = UU => UU.startsWith(KU);
    OU.d, nU.d, nU.c
  },
  46021: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      openCharacterPreview: () => oj
    });
    var nU = eU(45122),
      FU = eU(3454),
      OU = eU(763),
      pU = eU(42146),
      KU = eU(3373),
      TU = eU(42159),
      wU = eU(43370),
      qU = eU(43657),
      uU = eU(45072),
      AU = eU(43966),
      lU = eU(43845),
      JU = eU(43960),
      WU = eU(43856),
      aU = eU(45975),
      zU = eU(45088),
      fU = eU(45943),
      tU = eU(45085),
      HU = eU(45219);
    eU(5817), eU(5820);
    new Set;
    eU(15), eU(7073), eU(5974);
    eU(123), eU(113), eU(32), eU(1028), eU(823);

    function DU() {
      return Promise.all([eU.e(342), eU.e(406), eU.e(0)]).then((() => eU(66289)))
    }
    var RU = eU(45227),
      LU = eU(46024),
      SU = eU(46026),
      cU = eU(45540);
    var NU = eU(6252),
      XU = eU(45404);
    const oU = [0, 1, 0];
    class EU {
      constructor(UU) {
        this.node = UU, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const jU of UU.getChildTransformNodes()) this.nodesByName.set(jU.name, jU), this.rests.set(jU.name, (0, XU.f)(jU))
      }
      play(UU, jU) {
        const eU = this.clip(UU);
        eU && (eU.pose.pose(jU), (0, XU.k)(eU.pose, eU.nodes))
      }
      clip(UU) {
        let jU = this.clips.get(UU);
        if (void 0 === jU) {
          const eU = (0, XU.i)(UU, (UU => {
            var jU;
            return null !== (jU = this.rests.get(UU)) && void 0 !== jU ? jU : null
          }));
          jU = eU && {
            pose: eU,
            nodes: eU.boneNames.map((UU => this.nodesByName.get(UU)))
          }, this.clips.set(UU, jU)
        }
        return jU
      }
    }

    function BU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new AU.h(UU[0] * jU, UU[1] * jU, UU[2] * jU)
    }
    class ZU {
      constructor(UU, jU) {
        this.OF = UU, this.scale = jU, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(UU) {
        var jU;
        this.petName = UU, null === (jU = this.shownPet) || void 0 === jU || jU.node.iL(!1), this.shownPet = null;
        const eU = (0, RU.h)(UU);
        if (!eU) return;
        let nU;
        try {
          nU = await this.petNode(eU.model)
        } catch {
          return
        }
        this.petName === UU && (nU.node.iL(!0), this.shownPet = nU)
      }
      setAura(UU) {
        const jU = (0, RU.f)(UU);
        return UU === this.auraName && jU === this.auraTuning || (this.auraName = UU, this.auraTuning = jU, this.auraDrawn = this.showAura(UU, jU)), this.auraDrawn
      }
      async showAura(UU, jU) {
        var eU, nU, FU;
        const OU = ++this.auraSeq;
        if (null === (eU = this.aura) || void 0 === eU || eU.dispose(!1), this.aura = null, !jU) return;
        const pU = await async function() {
          return (await DU()).createSceneParticleSystem
        }().catch((jU => (console.error(`Couldn't load the preview's particles for ${UU}:`, jU), null)));
        if (!pU || OU !== this.auraSeq) return;
        const {
          scale: KU
        } = this, {
          opts: TU,
          half: wU
        } = (0, SU.e)(jU), qU = pU(this.OF, `aura|${UU}`, TU.capacity), uU = this.particleTexture(jU.particles.texture);
        qU.texture = uU,
          function(UU, jU) {
            var eU;
            UU.blendMode = jU.blendMode, UU.minLifeTime = jU.minLifeTime, UU.maxLifeTime = jU.maxLifeTime, UU.minSize = jU.minSize, UU.maxSize = jU.maxSize, UU.minEmitPower = jU.minEmitPower, UU.maxEmitPower = jU.maxEmitPower;
            const nU = null !== (eU = jU.gravity) && void 0 !== eU ? eU : [0, 0, 0];
            UU.gravity = new AU.h(nU[0], nU[1], nU[2]);
            for (const FU of jU.colorGradients) UU.addColorGradient(FU.timeFraction, (0, cU.j)(FU.minColor), FU.maxColor ? (0, cU.j)(FU.maxColor) : void 0)
          }(qU, {
            ...TU,
            minSize: TU.minSize * KU,
            maxSize: TU.maxSize * KU,
            minEmitPower: TU.minEmitPower * KU,
            maxEmitPower: TU.maxEmitPower * KU,
            gravity: TU.gravity && [TU.gravity[0] * KU, TU.gravity[1] * KU, TU.gravity[2] * KU]
          }), qU.emitRate = TU.emitRate, qU.createBoxEmitter(BU(null !== (nU = TU.dir1) && void 0 !== nU ? nU : oU), BU(null !== (FU = TU.dir2) && void 0 !== FU ? FU : oU), BU(wU, -KU), BU(wU, KU));
        const [lU, JU, WU] = jU.offset;
        qU.emitter = new AU.h(lU * KU, (JU - 1) * KU, WU * KU), qU.start(), this.aura = qU;
        const aU = uU.mirror;
        aU.isReady() || aU.loadingError || await new Promise((jU => {
          aU.onLoadObservable.addOnce((() => {
            jU()
          })), aU.getInternalTexture().onErrorObservable.addOnce((eU => {
            let {
              message: nU
            } = eU;
            console.error(`Preview aura ${UU}'s texture failed to load: ${nU}`), jU()
          }))
        }))
      }
      writePose(UU) {
        var jU;
        if (!this.shownPet) return;
        const eU = (0, RU.h)(this.petName),
          {
            scale: nU
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, eU);
        const [FU, OU, pU] = eU.followOffset, {
          node: KU
        } = this.shownPet;
        KU.position.set(FU * nU, (OU + (0, LU.h)(eU, UU) - 1) * nU, pU * nU), KU.rotation.y = eU.yawOffset, KU.Iu.RP(eU.scale * nU), null !== (jU = eU.clips) && void 0 !== jU && jU.fly && this.shownPet.play(eU.clips.fly, UU)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(UU, jU) {
        var eU, nU, FU;
        const {
          node: OU
        } = UU;
        OU.position.RP(0), OU.rotation.y = jU.yawOffset, OU.Iu.RP(1);
        const pU = null !== (eU = null === (nU = jU.clips) || void 0 === nU ? void 0 : nU.perch) && void 0 !== eU ? eU : null === (FU = jU.clips) || void 0 === FU ? void 0 : FU.fly;
        pU && UU.play(pU, 0);
        const {
          min: KU,
          max: TU
        } = OU.getHierarchyBoundingVectors(!0), wU = 2 * this.scale / (TU.y - KU.y);
        OU.Iu.RP(wU), OU.position.set(-(KU.x + TU.x) / 2 * wU, -(KU.y + TU.y) / 2 * wU, -(KU.z + TU.z) / 2 * wU)
      }
      petNode(UU) {
        let jU = this.petNodes.get(UU);
        return jU || (jU = (0, fU.h)(this.OF, UU, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((jU => {
          const eU = new tU.b(`pet|${UU}`, this.OF);
          eU.iL(!1);
          for (const UU of jU.rootNodes) UU.parent = eU, (0, fU.l)(UU, !0);
          return new EU(eU)
        }), (jU => {
          throw this.petNodes.delete(UU), console.error(`Failed to load preview pet ${UU}:`, jU), jU
        })), this.petNodes.set(UU, jU)), jU
      }
      particleTexture(UU) {
        let jU = this.particleTextures.get(UU);
        return jU || (jU = (0, HU.i)(this.OF, (0, NU.h)(UU)), this.particleTextures.set(UU, jU)), jU
      }
    }
    var rU = eU(43974),
      YU = eU(43990),
      IU = eU(44015);

    function GU(UU) {
      const jU = [],
        eU = [],
        nU = [],
        FU = [],
        OU = void 0 !== UU.width ? UU.width : void 0 !== UU.size ? UU.size : 1,
        pU = void 0 !== UU.height ? UU.height : void 0 !== UU.size ? UU.size : 1,
        KU = 0 === UU.sideOrientation ? 0 : UU.sideOrientation || YU.e.DEFAULTSIDE,
        TU = OU / 2,
        wU = pU / 2;
      eU.push(-TU, -wU, 0), nU.push(0, 0, -1), FU.push(0, IU.c ? 1 : 0), eU.push(TU, -wU, 0), nU.push(0, 0, -1), FU.push(1, IU.c ? 1 : 0), eU.push(TU, wU, 0), nU.push(0, 0, -1), FU.push(1, IU.c ? 0 : 1), eU.push(-TU, wU, 0), nU.push(0, 0, -1), FU.push(0, IU.c ? 0 : 1), jU.push(0), jU.push(1), jU.push(2), jU.push(0), jU.push(2), jU.push(3), YU.e._ComputeSides(KU, eU, jU, nU, FU, UU.frontUVs, UU.backUVs);
      const qU = new YU.e;
      return qU.indices = jU, qU.positions = eU, qU.normals = nU, qU.uvs = FU, qU
    }

    function hU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const nU = new rU.c(UU, eU);
      jU.sideOrientation = rU.c._GetDefaultSideOrientation(jU.sideOrientation), nU._originalBuilderSideOrientation = jU.sideOrientation;
      return GU(jU).applyToMesh(nU, jU.updatable), jU.sourcePlane && (nU.translate(jU.sourcePlane.normal, -jU.sourcePlane.d), nU.setDirection(jU.sourcePlane.normal.scale(-1))), nU
    }
    let VU = !1;
    VU || (VU = !0, YU.e.CreatePlane = GU, rU.c.CreatePlane = (UU, jU, eU, nU, FU) => hU(UU, {
      size: jU,
      width: jU,
      height: jU,
      sideOrientation: FU,
      updatable: nU
    }, eU));
    var yU = eU(46008),
      iU = eU(45997),
      gU = eU(41676),
      QU = eU(41705),
      CU = eU(41756);
    eU(1527), eU(1586), eU(2876), eU(2884), eU(486);
    new WeakMap;
    eU(45669), eU(46014);
    eU(45203), eU(1600), eU(2698), eU(6260), eU(2656), eU(13037);
    eU(44498);
    eU(41688), eU(41710);
    Object.create(null), Object.create(null);
    const mU = .2 / 64;
    var kU = eU(6637);
    class sU {
      constructor(UU, jU) {
        this.scale = jU, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new yU.d("previewNametag", this.canvas, UU, !1, aU.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const eU = new WU.d("previewNametag", UU);
        eU.diffuseTexture = this.texture, eU.useAlphaFromDiffuseTexture = !0, eU.emissiveColor = JU.c.White(), eU.disableLighting = !0, this.plane = hU("previewNametag", {
          size: 1
        }, UU), this.plane.material = eU, this.plane.billboardMode = iU.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.xG = !1, this.plane.iL(!1)
      }
      set(UU) {
        var jU;
        if (UU !== this.shown) {
          if (this.shown = UU, null === (jU = this.stopRedrawing) || void 0 === jU || jU.call(this), this.stopRedrawing = null, null === UU || void 0 === UU || !UU.name) return this.heightPx = 0, void this.plane.iL(!1);
          CU.l.untilLoadedFor(UU.name).then((() => {
            this.shown === UU && (this.draw(UU), this.stopRedrawing = (0, CU.h)((() => {
              this.draw(UU)
            })))
          }))
        }
      }
      update(UU, jU) {
        if (0 === this.heightPx) return;
        const eU = -this.scale,
          nU = kU.c + jU,
          FU = nU * this.scale + eU,
          OU = UU.position,
          pU = Math.hypot(OU.x, OU.y - FU, OU.z) / this.scale,
          KU = 2 * pU * Math.tan(UU.fov / 2) * UU.ZH().getAspectRatio(UU),
          TU = Math.min((0, kU.d)(pU), .9 * KU / (mU * this.widthPx)),
          wU = TU * mU * this.heightPx;
        this.plane.position.set(0, eU + (nU + .5 * wU - .05) * this.scale, 0);
        const qU = TU * mU * this.scale;
        this.plane.Iu.set(qU * this.widthPx, qU * this.heightPx, 1)
      }
      draw(UU) {
        const jU = (0, gU.c)(this.canvas),
          eU = (0, QU.e)({
            name: UU.name,
            ranks: UU.ranks,
            colour: UU.nameColour,
            mesh: !0
          }, jU, CU.t);
        if (null === eU) return this.heightPx = 0, void this.plane.iL(!1);
        this.texture.scaleTo(Math.ceil(2 * eU.width), Math.ceil(2 * eU.height)), jU.scale(2, 2), eU.draw(jU), this.texture.update(), this.widthPx = eU.width, this.heightPx = eU.height, this.plane.iL(!0)
      }
    }
    var bU = eU(6635),
      MU = eU(45930);
    const xU = (vU = 4, PU = MU.t, vU / (8 * PU));
    var vU, PU;
    class dU {
      constructor(UU, jU) {
        this.animator = UU, this.attachments = jU, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(UU) {
        UU !== this.walk && (this.release(), this.walk = UU, this.cycle = 0)
      }
      write(UU) {
        const {
          walk: jU,
          animator: eU
        } = this;
        null !== jU && (eU.isAnimationPlaying(TU.e.Emote) ? this.release() : (this.cycle = (this.cycle + UU * xU) % 1, jU.bodyPose(eU).apply(eU, jU.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(jU, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Uj = eU(45565),
      jj = eU(45941),
      ej = (eU(45951), eU(44035), eU(45953), eU(4964)),
      nj = eU(41631),
      Fj = eU(46033);
    let Oj, pj, Kj, Tj, wj, qj, uj, Aj, lj, Jj, Wj, aj, zj, fj;
    const tj = 8.33,
      Hj = document.createElement("canvas");
    async function Dj() {
      await new Promise((UU => {
        setTimeout((() => {
          UU()
        }), 100)
      }))
    }
    Hj.classList.add("CharCustomisationPreviewCanvas");
    const Rj = {};

    function Lj(UU, jU) {
      if (!Tj) return;
      const pU = (0, FU.h)();
      if (pU.ZY(!1), nU.c.Player.meshApi.updatePlayerCosmetic(pU.rG, uj, UU, jU, !0), aj.wear(UU, jU), "cape" === UU)
        if (jU === OU.f) wj.iL(!1);
        else {
          wj.iL(!0);
          wj.material.diffuseTexture = new aU.e(eU(46042)(`./cape_${jU}.png`), wj.j_(), {
            invertY: !1,
            samplingMode: aU.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== UU ? "pet" === UU ? Rj.pet = Jj.setPet(jU) : "aura" === UU ? Rj.aura = Jj.setAura(jU) : Rj[UU] = lj.update(UU, jU) : fj.set((0, Uj.e)(jU))
    }

    function Sj(UU, jU) {
      const [eU, nU] = (0, nj.c)(UU, jU, window.devicePixelRatio);
      Oj.setSize(Math.max(eU, Math.floor(UU)), Math.max(nU, Math.floor(jU)))
    }
    let cj = 0;
    class Nj {
      constructor(UU, jU) {
        var eU;
        this.framing = jU, this.ready = zj, this.dev = {
          canvas: () => Hj,
          captureFrame: UU => (0, Fj.c)((() => this.closed ? null : Hj), (UU => {
            const jU = Kj.onAfterRenderObservable.addOnce(UU);
            return () => {
              Kj.onAfterRenderObservable.remove(jU)
            }
          }), UU),
          isolateHead(UU) {
            const jU = qj.getNodeNames(uj);
            for (let eU = 0; eU < jU.length; eU++) "HeadMesh" !== jU[eU] && "__root__" !== jU[eU] && "TorsoNode" !== jU[eU] && qj.setNodeEnabled(uj, eU, !1);
            if (UU) {
              const UU = qj.getNamedNode(uj, "HeadMesh");
              qj.setNodeDisableColorWrite(uj, UU, !0, (UU => {
                const jU = new WU.d(`${UU.name}_depthOnly`, UU.j_());
                return jU.disableColorWrite = !0, jU
              }))
            }
            qj.setPosition(uj, 0, -12, 0), Wj.set(null), Lj("pet", "pet_none"), Lj("aura", "aura_none"), Lj("walk", "walk_none")
          },
          fitOutfit: UU => {
            aj.setFits(UU && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const UU = qj.getNodeNames(uj).length;
            for (let jU = 0; jU < UU; jU++) qj.setNodeEnabled(uj, jU, !1);
            wj.iL(!1), Lj("aura", "aura_none"), Wj.set(null), Jj.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (eU = Wj) || void 0 === eU || eU.set(null);
        const nU = UU.getBoundingClientRect();
        Sj(nU.width, nU.height), cj++, Oj.stopRenderLoop(), Oj.runRenderLoop((() => {
          var UU, jU, eU, nU, FU;
          const OU = Oj.getDeltaTime();
          null === (UU = fj) || void 0 === UU || UU.write(OU), null === (jU = Aj) || void 0 === jU || jU.render(OU);
          const pU = performance.now() / 1e3;
          null === (eU = lj) || void 0 === eU || eU.writePoses(pU), null === (nU = Jj) || void 0 === nU || nU.writePose(pU), null === (FU = Wj) || void 0 === FU || FU.update(pj, aj.rise), Kj.render()
        }))
      }
      isReady() {
        return !!Tj
      }
      setCosmetic(UU, jU) {
        Lj(UU, jU)
      }
      setArmour(UU) {}
      setParked(UU) {}
      setStill(UU) {}
      setNametag(UU) {
        var jU;
        null === (jU = Wj) || void 0 === jU || jU.set(UU)
      }
      playEmote(UU) {
        if (!Aj) return;
        if (!UU) return void Aj.stopAnimation(TU.e.Emote);
        const jU = (0, pU.f)((0, KU.h)(UU).animation);
        Aj.startAnimation(jU, TU.e.Emote, 0, KU.b)
      }
      async untilDrawn(UU) {
        if (await Dj(), "cape" === UU && wj) {
          const UU = wj.material,
            jU = null === UU || void 0 === UU ? void 0 : UU.diffuseTexture;
          jU && !jU.isReady() && (await new Promise((UU => {
            jU.onLoadObservable.addOnce((() => {
              UU()
            }))
          })), await Dj())
        }
        Rj[UU] && (await Rj[UU], await Dj()), await Kj.whenReadyAsync(), await new Promise((UU => {
          Kj.onAfterRenderObservable.addOnce((() => {
            UU()
          }))
        }))
      }
      setOrbit(UU) {
        Xj(UU)
      }
      resetCamera() {
        pj.inertialAlphaOffset = 0, pj.inertialBetaOffset = 0, pj.inertialRadiusOffset = 0, this.setZoom(null), aj.setFits("player" === this.framing), Xj(ej.b[this.framing])
      }
      setZoom(UU) {
        var jU, eU;
        pj.lowerRadiusLimit = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.min) && void 0 !== jU ? jU : null, pj.upperRadiusLimit = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.max) && void 0 !== eU ? eU : null, null !== UU && Xj({
          yaw: pj.alpha,
          pitch: pj.beta,
          radius: UU.radius
        })
      }
      resize(UU, jU) {
        Sj(UU, jU)
      }
      close() {
        var UU;
        this.closed || (this.closed = !0, cj--, 0 === cj && (Oj.stopRenderLoop(), null === (UU = Wj) || void 0 === UU || UU.set(null)))
      }
    }

    function Xj(UU) {
      let {
        yaw: jU,
        pitch: eU,
        radius: nU,
        target: FU
      } = UU;
      aj.orbit((() => {
        pj.alpha = jU, pj.beta = eU, nU && (pj.radius = nU), FU && pj.target.set(FU[0], FU[1], FU[2])
      }))
    }

    function oj(UU, jU) {
      return UU.appendChild(Hj), Oj || function() {
        Oj = new wU.b(Hj, !0, {
          preserveDrawingBuffer: !0
        });
        const UU = (0, FU.h)();
        Oj.Kx = UU.hu.engine.Kx, Kj = new qU.c(Oj), Kj.clearColor = new JU.e(0, 0, 0, 0), Kj.ambientColor = new JU.c(1, 1, 1), pj = new uU.b("jl", 0, 0, 1, AU.h.Zero(), Kj), pj.attachControl(Hj, !0), pj.panningSensibility = 0, aj = new bU.c(pj, tj, ej.b.player.pitch), zj = (0, nU.k)("Player", Kj, !0).then((jU => {
          Tj = jU.meshApi, wj = jU.capeMesh, qj = UU.hu.YM, uj = (0, nU.d)("Player", tj, !0, !0), qj.setPosition(uj, 0, -tj, 0);
          const eU = qj.getNamedNode(uj, "BodyMesh");
          qj.attachTransformNode(wj, uj, eU), qj.set(uj, "aOpacity", 1), qj.J_(uj, "aOpacity", 1), lj = new fU.d(Kj, qj, uj), Jj = new ZU(Kj, tj), Wj = new sU(Kj, tj), Aj = new zU.d, Aj.sA = UU, Aj.thinInstMgr = qj, Aj.rM = uj, Aj.Cx = qj.sG(uj, 0), Aj.modelLifeformType = "Player", Aj.nodeNameAliases = (0, jj.d)("Player").nodeNameAliases, fj = new dU(Aj, lj);
          const FU = wj.e_().boundingBox;
          wj.position.y = ((24 - FU.maximum.y + FU.minimum.y) / 2 - 1 / 32) / tj, wj.position.z = -1 / tj, wj.rotationQuaternion = null;
          const OU = Math.PI / 18,
            pU = FU.maximum.y / tj;
          wj.rotation.x = OU;
          const KU = Math.cos(OU),
            TU = Math.sin(OU);
          wj.position.y += pU * (1 - KU) + 0 * TU, wj.position.z -= pU * TU + 0 * (1 - KU);
          const wU = new WU.d("capeMaterial", wj.j_());
          wj.material = wU;
          const qU = new JU.c(1, 1, 1);
          wU.diffuseColor = new JU.c, wU.specularColor = new JU.c, wU.emissiveColor = new JU.c, wU.ambientColor = new JU.c, qU.scaleToRef(.43, wU.diffuseColor), qU.scaleToRef(1.75, wU.ambientColor), wU.freeze();
          const uU = new lU.b("light", new AU.h(-.1, 1, -.3), Kj);
          uU.diffuse = new JU.c(1, 1, 1), uU.specular = new JU.c(1, 1, 1), uU.groundColor = new JU.c(.5, .5, .5)
        }))
      }(), new Nj(UU, jU)
    }
  },
  41676: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, jU).getContext("2d", eU);
      const nU = document.createElement("canvas");
      return nU.width = UU, nU.height = jU, nU.getContext("2d", eU)
    }

    function FU(UU, jU) {
      return UU.getContext("2d", jU)
    }
    eU.d(jU, {
      c: () => FU,
      g: () => nU
    })
  },
  46033: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      return new Promise((nU => {
        const FU = setTimeout((() => {
            OU(), nU(null)
          }), eU),
          OU = jU((() => {
            clearTimeout(FU);
            const jU = UU();
            nU(null === jU ? null : function(UU) {
              if (0 === UU.width || 0 === UU.height) return null;
              const jU = document.createElement("canvas");
              jU.width = UU.width, jU.height = UU.height;
              const eU = jU.getContext("2d");
              return eU ? (eU.drawImage(UU, 0, 0), jU) : null
            }(jU))
          }))
      }))
    }
    eU.d(jU, {
      c: () => nU
    })
  },
  41631: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      c: () => OU
    });
    const nU = 4e5,
      FU = 2;

    function OU(UU, jU, eU) {
      let [OU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, jU], KU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nU, TU = Math.min(Number.isFinite(eU) && eU > 0 ? eU : 1, FU);
      const wU = Math.max(0, OU, UU) * Math.max(0, pU, jU) * TU * TU;
      return wU > KU && (TU *= Math.sqrt(KU / wU)), [Math.max(1, Math.floor(Math.max(0, UU) * TU)), Math.max(1, Math.floor(Math.max(0, jU) * TU))]
    }
  },
  46042: (UU, jU, eU) => {
    var nU = {
      "./cape_cow_cream.png": 32116,
      "./cape_cow_normal.png": 32120,
      "./cape_creator_level1.png": 32124,
      "./cape_creator_level2.png": 32130,
      "./cape_creator_level3.png": 32137,
      "./cape_gift.png": 32143,
      "./cape_none.png": 32150,
      "./cape_pig.png": 32155,
      "./cape_sheep.png": 32162,
      "./cape_super.png": 32165,
      "./cape_super_inverted.png": 32174,
      "./cape_youtuber.png": 32178
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 46042
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);