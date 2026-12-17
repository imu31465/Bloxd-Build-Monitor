export const id = 226;
export const ids = [226];
export const modules = {
  45744: (OO, DO, MO) => {
    var TO = {
      "./cape_cow_cream.png": 31837,
      "./cape_cow_normal.png": 31841,
      "./cape_creator_level1.png": 31845,
      "./cape_creator_level2.png": 31854,
      "./cape_creator_level3.png": 31861,
      "./cape_gift.png": 31863,
      "./cape_none.png": 31865,
      "./cape_pig.png": 31874,
      "./cape_sheep.png": 31881,
      "./cape_super.png": 31885,
      "./cape_super_inverted.png": 31890,
      "./cape_youtuber.png": 31898
    };

    function SO(OO) {
      var DO = HO(OO);
      return MO(DO)
    }

    function HO(OO) {
      if (!MO.o(TO, OO)) {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }
      return TO[OO]
    }
    SO.keys = function() {
      return Object.keys(TO)
    }, SO.resolve = HO, OO.exports = SO, SO.id = 45744
  },
  45730: (OO, DO, MO) => {
    function TO(OO) {
      return void 0 === OO ? void 0 : [OO[0], OO[1], OO[2]]
    }

    function SO(OO) {
      const DO = OO.particles;
      return {
        opts: {
          texture: DO.texture,
          capacity: DO.capacity,
          minLifeTime: DO.minLifeTime,
          maxLifeTime: DO.maxLifeTime,
          minSize: DO.minSize,
          maxSize: DO.maxSize,
          minEmitPower: DO.minEmitPower,
          maxEmitPower: DO.maxEmitPower,
          emitRate: DO.emitRate,
          gravity: TO(DO.gravity),
          dir1: TO(DO.dir1),
          dir2: TO(DO.dir2),
          colorGradients: DO.colorGradients,
          blendMode: DO.blendMode
        },
        half: [DO.width / 2, DO.height / 2, DO.depth / 2]
      }
    }
    MO.d(DO, {
      b: () => SO
    })
  },
  45727: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      e: () => QO,
      i: () => aO,
      j: () => gO
    });
    var TO = MO(115),
      SO = MO(3269),
      HO = MO(4820);
    const IO = {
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
      uO = ["hat", "head"];
    class kO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = OO, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Tx = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(OO) {
        var DO;
        const {
          feet: MO,
          heading: TO,
          tuning: SO
        } = OO, HO = Math.min(Math.max(OO.dt, 0), .1), {
          pose: IO,
          Tx: uO,
          target: kO
        } = this;
        if (this.started && HO > 0) {
          const OO = Math.hypot(MO[0] - this.lastFeet[0], MO[1] - this.lastFeet[1], MO[2] - this.lastFeet[2]);
          this.speed += (OO / HO - this.speed) * Math.min(HO / .15, 1)
        }
        this.lastFeet[0] = MO[0], this.lastFeet[1] = MO[1], this.lastFeet[2] = MO[2];
        const QO = this.speed > .3;
        this.stillS = QO ? 0 : this.stillS + HO;
        const LO = this.stillS >= .6 && !this.tricking(SO) ? "perched" : "flying";
        "flying" === LO && "perched" === IO.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += HO, this.stepTrick(SO, "flying" === LO && QO && this.sinceTakeOffS >= .4, HO), IO.mode = LO, IO.moving = QO;
        const zO = Math.sin(TO),
          EO = Math.cos(TO);
        "perched" === LO ? (gO(kO, MO, SO.perchOffset, zO, EO), kO[1] += OO.headTopY - MO[1]) : (gO(kO, MO, SO.followOffset, zO, EO), kO[1] += aO(SO, OO.timeS));
        const {
          pos: PO
        } = IO, xO = Math.hypot(kO[0] - PO[0], kO[1] - PO[1], kO[2] - PO[2]);
        if (!this.started || xO > 8 || "perched" === LO && (this.perchLocked || xO < .05)) this.perchLocked = this.started && "perched" === LO, PO[0] = kO[0], PO[1] = kO[1], PO[2] = kO[2], uO[0] = uO[1] = uO[2] = 0;
        else {
          const OO = SO.followStiffness;
          for (let DO = 0; DO < 3; DO++) uO[DO] += (OO * OO * (kO[DO] - PO[DO]) - 2 * OO * uO[DO]) * HO, PO[DO] += uO[DO] * HO
        }
        const XO = TO + SO.yawOffset;
        var pO;
        return this.started ? IO.yaw += ((pO = XO - IO.yaw) - 2 * Math.PI * Math.round(pO / (2 * Math.PI))) * Math.min(8 * HO, 1) : IO.yaw = XO, this.started = !0, IO.seated = "perched" === LO && this.perchLocked, IO.clip = null === (DO = SO.clips) || void 0 === DO ? void 0 : DO[this.ST(LO, SO)], IO
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(OO) {
        return void 0 !== OO.trick && this.trickS < OO.trick.lengthS
      }
      stepTrick(OO, DO, MO) {
        var TO;
        this.trickS += MO;
        const {
          trick: SO
        } = OO;
        SO && void 0 !== (null === (TO = OO.clips) || void 0 === TO ? void 0 : TO.trick) && DO && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(SO)), this.untilTrickS -= MO, this.untilTrickS <= 0 && !this.tricking(OO) && (this.trickS = 0, this.untilTrickS = this.trickGap(SO)))
      }
      trickGap(OO) {
        let {
          minGapS: DO,
          maxGapS: MO
        } = OO;
        return DO + (MO - DO) * this.random()
      }
      ST(OO, DO) {
        return "perched" === OO ? this.perchLocked ? "perch" : "land" : this.tricking(DO) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function aO(OO, DO) {
      return OO.bobAmplitude * Math.sin(2 * Math.PI * OO.bobHz * DO)
    }

    function QO(OO, DO) {
      let MO = HO.g;
      for (const HO of uO) {
        const uO = OO[HO];
        if (void 0 === uO) continue;
        const kO = (0, TO.e)(IO[HO], uO);
        void 0 !== kO && kO > MO && !LO((0, TO.e)(SO.c[HO], uO), DO) && (MO = kO)
      }
      return (MO - HO.g) / 64
    }

    function LO(OO, DO) {
      var MO;
      const TO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.attachments) && void 0 !== MO ? MO : [];
      return TO.length > 0 && TO.every((OO => {
        var MO, TO;
        return null !== (MO = null === (TO = OO.hideOnArmourPartsEquip) || void 0 === TO ? void 0 : TO.some(DO)) && void 0 !== MO && MO
      }))
    }

    function gO(OO, DO, MO, TO, SO) {
      const [HO, IO, uO] = MO;
      OO[0] = DO[0] + HO * SO + uO * TO, OO[1] = DO[1] + IO, OO[2] = DO[2] - HO * TO + uO * SO
    }
  },
  44186: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => IO
    });
    var TO = MO(7769);
    const SO = "particle-",
      HO = new Set(TO.d);

    function IO(OO) {
      return HO.has(OO)
    }
  },
  12715: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => kO,
      e: () => uO
    });
    MO(18);
    var TO = MO(2593),
      SO = MO(1873),
      HO = MO(1856);
    const IO = OO => {
        var DO, MO;
        return (0, HO.m)() && null !== (DO = null === (MO = (0, SO.d)()) || void 0 === MO ? void 0 : MO.getGlyphForNoaAction(OO)) && void 0 !== DO ? DO : null
      },
      uO = "controllerGlyph:",
      kO = OO => OO.startsWith(uO);
    HO.d, TO.h, TO.d
  },
  45725: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      openCharacterPreview: () => eD
    });
    var TO = MO(44777),
      SO = MO(3320),
      HO = MO(654),
      IO = MO(41754),
      uO = MO(3271),
      kO = MO(41766),
      aO = MO(43017),
      QO = MO(43310),
      LO = MO(44728),
      gO = MO(43627),
      zO = MO(43497),
      EO = MO(43621),
      PO = MO(43514),
      xO = MO(45680),
      XO = MO(44742),
      pO = MO(45646),
      wO = MO(44733),
      CO = MO(44891);
    MO(5626), MO(5629);
    new Set;
    MO(13), MO(6899), MO(5782);
    MO(102), MO(96), MO(27), MO(957), MO(720);

    function ZO() {
      return Promise.all([MO.e(342), MO.e(406), MO.e(0)]).then((() => MO(66340)))
    }
    var KO = MO(44901),
      UO = MO(45727),
      sO = MO(45730),
      AO = MO(45196);
    var RO = MO(6065),
      jO = MO(45076);
    const eO = [0, 1, 0];
    class yO {
      constructor(OO) {
        this.node = OO, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const DO of OO.getChildTransformNodes()) this.nodesByName.set(DO.name, DO), this.rests.set(DO.name, (0, jO.g)(DO))
      }
      play(OO, DO) {
        const MO = this.clip(OO);
        MO && (MO.pose.pose(DO), (0, jO.m)(MO.pose, MO.nodes))
      }
      clip(OO) {
        let DO = this.clips.get(OO);
        if (void 0 === DO) {
          const MO = (0, jO.h)(OO, (OO => {
            var DO;
            return null !== (DO = this.rests.get(OO)) && void 0 !== DO ? DO : null
          }));
          DO = MO && {
            pose: MO,
            nodes: MO.boneNames.map((OO => this.nodesByName.get(OO)))
          }, this.clips.set(OO, DO)
        }
        return DO
      }
    }

    function iO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new gO.k(OO[0] * DO, OO[1] * DO, OO[2] * DO)
    }
    class YO {
      constructor(OO, DO) {
        this.TO = OO, this.scale = DO, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(OO) {
        var DO;
        this.petName = OO, null === (DO = this.shownPet) || void 0 === DO || DO.node.eZ(!1), this.shownPet = null;
        const MO = (0, KO.h)(OO);
        if (!MO) return;
        let TO;
        try {
          TO = await this.petNode(MO.model)
        } catch {
          return
        }
        this.petName === OO && (TO.node.eZ(!0), this.shownPet = TO)
      }
      setAura(OO) {
        const DO = (0, KO.d)(OO);
        return OO === this.auraName && DO === this.auraTuning || (this.auraName = OO, this.auraTuning = DO, this.auraDrawn = this.showAura(OO, DO)), this.auraDrawn
      }
      async showAura(OO, DO) {
        var MO, TO, SO;
        const HO = ++this.auraSeq;
        if (null === (MO = this.aura) || void 0 === MO || MO.dispose(!1), this.aura = null, !DO) return;
        const IO = await async function() {
          return (await ZO()).createSceneParticleSystem
        }().catch((DO => (console.error(`Couldn't load the preview's particles for ${OO}:`, DO), null)));
        if (!IO || HO !== this.auraSeq) return;
        const {
          scale: uO
        } = this, {
          opts: kO,
          half: aO
        } = (0, sO.b)(DO), QO = IO(this.TO, `aura|${OO}`, kO.capacity), LO = this.particleTexture(DO.particles.texture);
        QO.texture = LO,
          function(OO, DO) {
            var MO;
            OO.blendMode = DO.blendMode, OO.minLifeTime = DO.minLifeTime, OO.maxLifeTime = DO.maxLifeTime, OO.minSize = DO.minSize, OO.maxSize = DO.maxSize, OO.minEmitPower = DO.minEmitPower, OO.maxEmitPower = DO.maxEmitPower;
            const TO = null !== (MO = DO.gravity) && void 0 !== MO ? MO : [0, 0, 0];
            OO.gravity = new gO.k(TO[0], TO[1], TO[2]);
            for (const SO of DO.colorGradients) OO.addColorGradient(SO.timeFraction, (0, AO.h)(SO.minColor), SO.maxColor ? (0, AO.h)(SO.maxColor) : void 0)
          }(QO, {
            ...kO,
            minSize: kO.minSize * uO,
            maxSize: kO.maxSize * uO,
            minEmitPower: kO.minEmitPower * uO,
            maxEmitPower: kO.maxEmitPower * uO,
            gravity: kO.gravity && [kO.gravity[0] * uO, kO.gravity[1] * uO, kO.gravity[2] * uO]
          }), QO.emitRate = kO.emitRate, QO.createBoxEmitter(iO(null !== (TO = kO.dir1) && void 0 !== TO ? TO : eO), iO(null !== (SO = kO.dir2) && void 0 !== SO ? SO : eO), iO(aO, -uO), iO(aO, uO));
        const [zO, EO, PO] = DO.offset;
        QO.emitter = new gO.k(zO * uO, (EO - 1) * uO, PO * uO), QO.start(), this.aura = QO;
        const xO = LO.mirror;
        xO.isReady() || xO.loadingError || await new Promise((DO => {
          xO.onLoadObservable.addOnce((() => {
            DO()
          })), xO.getInternalTexture().onErrorObservable.addOnce((MO => {
            let {
              message: TO
            } = MO;
            console.error(`Preview aura ${OO}'s texture failed to load: ${TO}`), DO()
          }))
        }))
      }
      writePose(OO) {
        var DO;
        if (!this.shownPet) return;
        const MO = (0, KO.h)(this.petName),
          {
            scale: TO
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, MO);
        const [SO, HO, IO] = MO.followOffset, {
          node: uO
        } = this.shownPet;
        uO.position.set(SO * TO, (HO + (0, UO.i)(MO, OO) - 1) * TO, IO * TO), uO.rotation.y = MO.yawOffset, uO.yL.Qv(MO.scale * TO), null !== (DO = MO.clips) && void 0 !== DO && DO.fly && this.shownPet.play(MO.clips.fly, OO)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(OO, DO) {
        var MO, TO, SO;
        const {
          node: HO
        } = OO;
        HO.position.Qv(0), HO.rotation.y = DO.yawOffset, HO.yL.Qv(1);
        const IO = null !== (MO = null === (TO = DO.clips) || void 0 === TO ? void 0 : TO.perch) && void 0 !== MO ? MO : null === (SO = DO.clips) || void 0 === SO ? void 0 : SO.fly;
        IO && OO.play(IO, 0);
        const {
          min: uO,
          max: kO
        } = HO.getHierarchyBoundingVectors(!0), aO = 2 * this.scale / (kO.y - uO.y);
        HO.yL.Qv(aO), HO.position.set(-(uO.x + kO.x) / 2 * aO, -(uO.y + kO.y) / 2 * aO, -(uO.z + kO.z) / 2 * aO)
      }
      petNode(OO) {
        let DO = this.petNodes.get(OO);
        return DO || (DO = (0, pO.h)(this.TO, OO, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((DO => {
          const MO = new wO.d(`pet|${OO}`, this.TO);
          MO.eZ(!1);
          for (const OO of DO.rootNodes) OO.parent = MO, (0, pO.o)(OO, !0);
          return new yO(MO)
        }), (DO => {
          throw this.petNodes.delete(OO), console.error(`Failed to load preview pet ${OO}:`, DO), DO
        })), this.petNodes.set(OO, DO)), DO
      }
      particleTexture(OO) {
        let DO = this.particleTextures.get(OO);
        return DO || (DO = (0, CO.k)(this.TO, (0, RO.c)(OO)), this.particleTextures.set(OO, DO)), DO
      }
    }
    var WO = MO(43635),
      fO = MO(43647),
      NO = MO(43667);

    function lO(OO) {
      const DO = [],
        MO = [],
        TO = [],
        SO = [],
        HO = void 0 !== OO.width ? OO.width : void 0 !== OO.size ? OO.size : 1,
        IO = void 0 !== OO.height ? OO.height : void 0 !== OO.size ? OO.size : 1,
        uO = 0 === OO.sideOrientation ? 0 : OO.sideOrientation || fO.b.DEFAULTSIDE,
        kO = HO / 2,
        aO = IO / 2;
      MO.push(-kO, -aO, 0), TO.push(0, 0, -1), SO.push(0, NO.e ? 1 : 0), MO.push(kO, -aO, 0), TO.push(0, 0, -1), SO.push(1, NO.e ? 1 : 0), MO.push(kO, aO, 0), TO.push(0, 0, -1), SO.push(1, NO.e ? 0 : 1), MO.push(-kO, aO, 0), TO.push(0, 0, -1), SO.push(0, NO.e ? 0 : 1), DO.push(0), DO.push(1), DO.push(2), DO.push(0), DO.push(2), DO.push(3), fO.b._ComputeSides(uO, MO, DO, TO, SO, OO.frontUVs, OO.backUVs);
      const QO = new fO.b;
      return QO.indices = DO, QO.positions = MO, QO.normals = TO, QO.uvs = SO, QO
    }

    function dO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TO = new WO.d(OO, MO);
      DO.sideOrientation = WO.d._GetDefaultSideOrientation(DO.sideOrientation), TO._originalBuilderSideOrientation = DO.sideOrientation;
      return lO(DO).applyToMesh(TO, DO.updatable), DO.sourcePlane && (TO.translate(DO.sourcePlane.normal, -DO.sourcePlane.d), TO.setDirection(DO.sourcePlane.normal.scale(-1))), TO
    }
    let qO = !1;
    qO || (qO = !0, fO.b.CreatePlane = lO, WO.d.CreatePlane = (OO, DO, MO, TO, SO) => dO(OO, {
      size: DO,
      width: DO,
      height: DO,
      sideOrientation: SO,
      updatable: TO
    }, MO));
    var hO = MO(45717),
      rO = MO(45706),
      cO = MO(41232),
      JO = MO(41266),
      BO = MO(41316);
    MO(1489), MO(1540), MO(2771), MO(2777), MO(398);
    new WeakMap;
    MO(45348), MO(45722);
    MO(44870), MO(1548), MO(2605), MO(6067), MO(2573), MO(12715);
    MO(44186);
    MO(41249), MO(41268);
    Object.create(null), Object.create(null);
    const mO = .2 / 64;
    var FO = MO(6437);
    class tO {
      constructor(OO, DO) {
        this.scale = DO, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new hO.d("previewNametag", this.canvas, OO, !1, xO.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const MO = new PO.c("previewNametag", OO);
        MO.diffuseTexture = this.texture, MO.useAlphaFromDiffuseTexture = !0, MO.emissiveColor = EO.d.White(), MO.disableLighting = !0, this.plane = dO("previewNametag", {
          size: 1
        }, OO), this.plane.material = MO, this.plane.billboardMode = rO.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.dW = !1, this.plane.eZ(!1)
      }
      set(OO) {
        var DO;
        if (OO !== this.shown) {
          if (this.shown = OO, null === (DO = this.stopRedrawing) || void 0 === DO || DO.call(this), this.stopRedrawing = null, null === OO || void 0 === OO || !OO.name) return this.heightPx = 0, void this.plane.eZ(!1);
          BO.l.untilLoadedFor(OO.name).then((() => {
            this.shown === OO && (this.draw(OO), this.stopRedrawing = (0, BO.k)((() => {
              this.draw(OO)
            })))
          }))
        }
      }
      update(OO, DO) {
        if (0 === this.heightPx) return;
        const MO = -this.scale,
          TO = FO.d + DO,
          SO = TO * this.scale + MO,
          HO = OO.position,
          IO = Math.hypot(HO.x, HO.y - SO, HO.z) / this.scale,
          uO = 2 * IO * Math.tan(OO.fov / 2) * OO.Dp().getAspectRatio(OO),
          kO = Math.min((0, FO.g)(IO), .9 * uO / (mO * this.widthPx)),
          aO = kO * mO * this.heightPx;
        this.plane.position.set(0, MO + (TO + .5 * aO - .05) * this.scale, 0);
        const QO = kO * mO * this.scale;
        this.plane.yL.set(QO * this.widthPx, QO * this.heightPx, 1)
      }
      draw(OO) {
        const DO = (0, cO.b)(this.canvas),
          MO = (0, JO.d)({
            name: OO.name,
            ranks: OO.ranks,
            colour: OO.nameColour,
            mesh: !0
          }, DO, BO.q);
        if (null === MO) return this.heightPx = 0, void this.plane.eZ(!1);
        this.texture.scaleTo(Math.ceil(2 * MO.width), Math.ceil(2 * MO.height)), DO.scale(2, 2), MO.draw(DO), this.texture.update(), this.widthPx = MO.width, this.heightPx = MO.height, this.plane.eZ(!0)
      }
    }
    var oO = MO(6430),
      vO = MO(45626);
    const VO = (bO = 4, GO = vO.o, bO / (8 * GO));
    var bO, GO;
    class nO {
      constructor(OO, DO) {
        this.animator = OO, this.attachments = DO, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(OO) {
        OO !== this.walk && (this.release(), this.walk = OO, this.cycle = 0)
      }
      write(OO) {
        const {
          walk: DO,
          animator: MO
        } = this;
        null !== DO && (MO.isAnimationPlaying(kO.d.Emote) ? this.release() : (this.cycle = (this.cycle + OO * VO) % 1, DO.bodyPose(MO).apply(MO, DO.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(DO, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var OD = MO(45220),
      DD = MO(45637),
      MD = (MO(45655), MO(43692), MO(45663), MO(4811)),
      TD = MO(41196),
      SD = MO(45736);
    let HD, ID, uD, kD, aD, QD, LD, gD, zD, ED, PD, xD, XD, pD;
    const wD = 8.33,
      CD = document.createElement("canvas");
    async function ZD() {
      await new Promise((OO => {
        setTimeout((() => {
          OO()
        }), 100)
      }))
    }
    CD.classList.add("CharCustomisationPreviewCanvas");
    const KD = {};

    function UD(OO, DO) {
      if (!kD) return;
      const IO = (0, SO.f)();
      if (IO.EY(!1), TO.e.Player.meshApi.updatePlayerCosmetic(IO.wW, LD, OO, DO, !0), xD.wear(OO, DO), "cape" === OO)
        if (DO === HO.f) aD.eZ(!1);
        else {
          aD.eZ(!0);
          aD.material.diffuseTexture = new xO.e(MO(45744)(`./cape_${DO}.png`), aD.iG(), {
            invertY: !1,
            samplingMode: xO.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== OO ? "pet" === OO ? KD.pet = ED.setPet(DO) : "aura" === OO ? KD.aura = ED.setAura(DO) : KD[OO] = zD.update(OO, DO) : pD.set((0, OD.e)(DO))
    }

    function sD(OO, DO) {
      const [MO, TO] = (0, TD.c)(OO, DO, window.devicePixelRatio);
      HD.setSize(Math.max(MO, Math.floor(OO)), Math.max(TO, Math.floor(DO)))
    }
    let AD = 0;
    class RD {
      constructor(OO, DO) {
        var MO;
        this.framing = DO, this.ready = XD, this.dev = {
          canvas: () => CD,
          captureFrame: OO => (0, SD.d)((() => this.closed ? null : CD), (OO => {
            const DO = uD.onAfterRenderObservable.addOnce(OO);
            return () => {
              uD.onAfterRenderObservable.remove(DO)
            }
          }), OO),
          isolateHead(OO) {
            const DO = QD.getNodeNames(LD);
            for (let MO = 0; MO < DO.length; MO++) "HeadMesh" !== DO[MO] && "__root__" !== DO[MO] && "TorsoNode" !== DO[MO] && QD.setNodeEnabled(LD, MO, !1);
            if (OO) {
              const OO = QD.getNamedNode(LD, "HeadMesh");
              QD.setNodeDisableColorWrite(LD, OO, !0, (OO => {
                const DO = new PO.c(`${OO.name}_depthOnly`, OO.iG());
                return DO.disableColorWrite = !0, DO
              }))
            }
            QD.setPosition(LD, 0, -12, 0), PD.set(null), UD("pet", "pet_none"), UD("aura", "aura_none"), UD("walk", "walk_none")
          },
          fitOutfit: OO => {
            xD.setFits(OO && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const OO = QD.getNodeNames(LD).length;
            for (let DO = 0; DO < OO; DO++) QD.setNodeEnabled(LD, DO, !1);
            aD.eZ(!1), UD("aura", "aura_none"), PD.set(null), ED.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (MO = PD) || void 0 === MO || MO.set(null);
        const TO = OO.getBoundingClientRect();
        sD(TO.width, TO.height), AD++, HD.stopRenderLoop(), HD.runRenderLoop((() => {
          var OO, DO, MO, TO, SO;
          const HO = HD.getDeltaTime();
          null === (OO = pD) || void 0 === OO || OO.write(HO), null === (DO = gD) || void 0 === DO || DO.render(HO);
          const IO = performance.now() / 1e3;
          null === (MO = zD) || void 0 === MO || MO.writePoses(IO), null === (TO = ED) || void 0 === TO || TO.writePose(IO), null === (SO = PD) || void 0 === SO || SO.update(ID, xD.rise), uD.render()
        }))
      }
      isReady() {
        return !!kD
      }
      setCosmetic(OO, DO) {
        UD(OO, DO)
      }
      setArmour(OO) {}
      setParked(OO) {}
      setStill(OO) {}
      setNametag(OO) {
        var DO;
        null === (DO = PD) || void 0 === DO || DO.set(OO)
      }
      playEmote(OO) {
        if (!gD) return;
        if (!OO) return void gD.stopAnimation(kO.d.Emote);
        const DO = (0, IO.g)((0, uO.i)(OO).animation);
        gD.startAnimation(DO, kO.d.Emote, 0, uO.d)
      }
      async untilDrawn(OO) {
        if (await ZD(), "cape" === OO && aD) {
          const OO = aD.material,
            DO = null === OO || void 0 === OO ? void 0 : OO.diffuseTexture;
          DO && !DO.isReady() && (await new Promise((OO => {
            DO.onLoadObservable.addOnce((() => {
              OO()
            }))
          })), await ZD())
        }
        KD[OO] && (await KD[OO], await ZD()), await uD.whenReadyAsync(), await new Promise((OO => {
          uD.onAfterRenderObservable.addOnce((() => {
            OO()
          }))
        }))
      }
      setOrbit(OO) {
        jD(OO)
      }
      resetCamera() {
        ID.inertialAlphaOffset = 0, ID.inertialBetaOffset = 0, ID.inertialRadiusOffset = 0, this.setZoom(null), xD.setFits("player" === this.framing), jD(MD.e[this.framing])
      }
      setZoom(OO) {
        var DO, MO;
        ID.lowerRadiusLimit = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.min) && void 0 !== DO ? DO : null, ID.upperRadiusLimit = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.max) && void 0 !== MO ? MO : null, null !== OO && jD({
          yaw: ID.alpha,
          pitch: ID.beta,
          radius: OO.radius
        })
      }
      resize(OO, DO) {
        sD(OO, DO)
      }
      close() {
        var OO;
        this.closed || (this.closed = !0, AD--, 0 === AD && (HD.stopRenderLoop(), null === (OO = PD) || void 0 === OO || OO.set(null)))
      }
    }

    function jD(OO) {
      let {
        yaw: DO,
        pitch: MO,
        radius: TO,
        target: SO
      } = OO;
      xD.orbit((() => {
        ID.alpha = DO, ID.beta = MO, TO && (ID.radius = TO), SO && ID.target.set(SO[0], SO[1], SO[2])
      }))
    }

    function eD(OO, DO) {
      return OO.appendChild(CD), HD || function() {
        HD = new aO.d(CD, !0, {
          preserveDrawingBuffer: !0
        });
        const OO = (0, SO.f)();
        HD.YF = OO.YL.engine.YF, uD = new QO.e(HD), uD.clearColor = new EO.e(0, 0, 0, 0), uD.ambientColor = new EO.d(1, 1, 1), ID = new LO.d("lg", 0, 0, 1, gO.k.Zero(), uD), ID.attachControl(CD, !0), ID.panningSensibility = 0, xD = new oO.d(ID, wD, MD.e.player.pitch), XD = (0, TO.l)("Player", uD, !0).then((DO => {
          kD = DO.meshApi, aD = DO.capeMesh, QD = OO.YL.jF, LD = (0, TO.f)("Player", wD, !0, !0), QD.setPosition(LD, 0, -wD, 0);
          const MO = QD.getNamedNode(LD, "BodyMesh");
          QD.attachTransformNode(aD, LD, MO), QD.set(LD, "aOpacity", 1), QD.vG(LD, "aOpacity", 1), zD = new pO.e(uD, QD, LD), ED = new YO(uD, wD), PD = new tO(uD, wD), gD = new XO.e, gD.yg = OO, gD.thinInstMgr = QD, gD.kF = LD, gD.dF = QD.fW(LD, 0), gD.modelLifeformType = "Player", gD.nodeNameAliases = (0, DD.c)("Player").nodeNameAliases, pD = new nO(gD, zD);
          const SO = aD.YG().boundingBox;
          aD.position.y = ((24 - SO.maximum.y + SO.minimum.y) / 2 - 1 / 32) / wD, aD.position.z = -1 / wD, aD.rotationQuaternion = null;
          const HO = Math.PI / 18,
            IO = SO.maximum.y / wD;
          aD.rotation.x = HO;
          const uO = Math.cos(HO),
            kO = Math.sin(HO);
          aD.position.y += IO * (1 - uO) + 0 * kO, aD.position.z -= IO * kO + 0 * (1 - uO);
          const aO = new PO.c("capeMaterial", aD.iG());
          aD.material = aO;
          const QO = new EO.d(1, 1, 1);
          aO.diffuseColor = new EO.d, aO.specularColor = new EO.d, aO.emissiveColor = new EO.d, aO.ambientColor = new EO.d, QO.scaleToRef(.43, aO.diffuseColor), QO.scaleToRef(1.75, aO.ambientColor), aO.freeze();
          const LO = new zO.c("light", new gO.k(-.1, 1, -.3), uD);
          LO.diffuse = new EO.d(1, 1, 1), LO.specular = new EO.d(1, 1, 1), LO.groundColor = new EO.d(.5, .5, .5)
        }))
      }(), new RD(OO, DO)
    }
  },
  41232: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, DO).getContext("2d", MO);
      const TO = document.createElement("canvas");
      return TO.width = OO, TO.height = DO, TO.getContext("2d", MO)
    }

    function SO(OO, DO) {
      return OO.getContext("2d", DO)
    }
    MO.d(DO, {
      b: () => SO,
      c: () => TO
    })
  },
  45736: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      return new Promise((TO => {
        const SO = setTimeout((() => {
            HO(), TO(null)
          }), MO),
          HO = DO((() => {
            clearTimeout(SO);
            const DO = OO();
            TO(null === DO ? null : function(OO) {
              if (0 === OO.width || 0 === OO.height) return null;
              const DO = document.createElement("canvas");
              DO.width = OO.width, DO.height = OO.height;
              const MO = DO.getContext("2d");
              return MO ? (MO.drawImage(OO, 0, 0), DO) : null
            }(DO))
          }))
      }))
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  41196: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => HO
    });
    const TO = 4e5,
      SO = 2;

    function HO(OO, DO, MO) {
      let [HO, IO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, DO], uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TO, kO = Math.min(Number.isFinite(MO) && MO > 0 ? MO : 1, SO);
      const aO = Math.max(0, HO, OO) * Math.max(0, IO, DO) * kO * kO;
      return aO > uO && (kO *= Math.sqrt(uO / aO)), [Math.max(1, Math.floor(Math.max(0, OO) * kO)), Math.max(1, Math.floor(Math.max(0, DO) * kO))]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);