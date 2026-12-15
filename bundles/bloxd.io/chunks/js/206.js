export const id = 206;
export const ids = [206];
export const modules = {
  44474: (OO, yO, EO) => {
    var kO = {
      "./cape_cow_cream.png": 30971,
      "./cape_cow_normal.png": 30974,
      "./cape_creator_level1.png": 30977,
      "./cape_creator_level2.png": 30982,
      "./cape_creator_level3.png": 30988,
      "./cape_gift.png": 30996,
      "./cape_none.png": 31001,
      "./cape_pig.png": 31003,
      "./cape_sheep.png": 31007,
      "./cape_super.png": 31011,
      "./cape_super_inverted.png": 31013,
      "./cape_youtuber.png": 31015
    };

    function LO(OO) {
      var yO = zO(OO);
      return EO(yO)
    }

    function zO(OO) {
      if (!EO.o(kO, OO)) {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }
      return kO[OO]
    }
    LO.keys = function() {
      return Object.keys(kO)
    }, LO.resolve = zO, OO.exports = LO, LO.id = 44474
  },
  44460: (OO, yO, EO) => {
    function kO(OO) {
      return void 0 === OO ? void 0 : [OO[0], OO[1], OO[2]]
    }

    function LO(OO) {
      const yO = OO.particles;
      return {
        opts: {
          texture: yO.texture,
          capacity: yO.capacity,
          minLifeTime: yO.minLifeTime,
          maxLifeTime: yO.maxLifeTime,
          minSize: yO.minSize,
          maxSize: yO.maxSize,
          minEmitPower: yO.minEmitPower,
          maxEmitPower: yO.maxEmitPower,
          emitRate: yO.emitRate,
          gravity: kO(yO.gravity),
          dir1: kO(yO.dir1),
          dir2: kO(yO.dir2),
          colorGradients: yO.colorGradients,
          blendMode: yO.blendMode
        },
        half: [yO.width / 2, yO.height / 2, yO.depth / 2]
      }
    }
    EO.d(yO, {
      c: () => LO
    })
  },
  44453: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => kO
    });
    const kO = 130,
      LO = {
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
          hat_37: 151,
          hat_38: 168,
          hat_39: 172,
          hat_40: 141,
          hat_41: 144,
          hat_42: 162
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
          head_21_4: 131,
          head_26: 137
        },
        back: {
          back_11: 135
        }
      }
  },
  44451: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => QO,
      j: () => HO,
      m: () => VO
    });
    var kO = EO(118),
      LO = EO(3080),
      zO = EO(44453);
    const nO = {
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
      dO = ["hat", "head"];
    class BO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = OO, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Lb = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(OO) {
        var yO;
        const {
          feet: EO,
          heading: kO,
          tuning: LO
        } = OO, zO = Math.min(Math.max(OO.dt, 0), .1), {
          pose: nO,
          Lb: dO,
          target: BO
        } = this;
        if (this.started && zO > 0) {
          const OO = Math.hypot(EO[0] - this.lastFeet[0], EO[1] - this.lastFeet[1], EO[2] - this.lastFeet[2]);
          this.speed += (OO / zO - this.speed) * Math.min(zO / .15, 1)
        }
        this.lastFeet[0] = EO[0], this.lastFeet[1] = EO[1], this.lastFeet[2] = EO[2];
        const QO = this.speed > .3;
        this.stillS = QO ? 0 : this.stillS + zO;
        const hO = this.stillS >= .6 && !this.tricking(LO) ? "perched" : "flying";
        "flying" === hO && "perched" === nO.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += zO, this.stepTrick(LO, "flying" === hO && QO && this.sinceTakeOffS >= .4, zO), nO.mode = hO, nO.moving = QO;
        const tO = Math.sin(kO),
          gO = Math.cos(kO);
        "perched" === hO ? (VO(BO, EO, LO.perchOffset, tO, gO), BO[1] += OO.headTopY - EO[1]) : (VO(BO, EO, LO.followOffset, tO, gO), BO[1] += HO(LO, OO.timeS));
        const {
          pos: wO
        } = nO, bO = Math.hypot(BO[0] - wO[0], BO[1] - wO[1], BO[2] - wO[2]);
        if (!this.started || bO > 8 || "perched" === hO && (this.perchLocked || bO < .05)) this.perchLocked = this.started && "perched" === hO, wO[0] = BO[0], wO[1] = BO[1], wO[2] = BO[2], dO[0] = dO[1] = dO[2] = 0;
        else {
          const OO = LO.followStiffness;
          for (let yO = 0; yO < 3; yO++) dO[yO] += (OO * OO * (BO[yO] - wO[yO]) - 2 * OO * dO[yO]) * zO, wO[yO] += dO[yO] * zO
        }
        const DO = kO + LO.yawOffset;
        var UO;
        return this.started ? nO.yaw += ((UO = DO - nO.yaw) - 2 * Math.PI * Math.round(UO / (2 * Math.PI))) * Math.min(8 * zO, 1) : nO.yaw = DO, this.started = !0, nO.seated = "perched" === hO && this.perchLocked, nO.clip = null === (yO = LO.clips) || void 0 === yO ? void 0 : yO[this.Nz(hO, LO)], nO
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(OO) {
        return void 0 !== OO.trick && this.trickS < OO.trick.lengthS
      }
      stepTrick(OO, yO, EO) {
        var kO;
        this.trickS += EO;
        const {
          trick: LO
        } = OO;
        LO && void 0 !== (null === (kO = OO.clips) || void 0 === kO ? void 0 : kO.trick) && yO && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(LO)), this.untilTrickS -= EO, this.untilTrickS <= 0 && !this.tricking(OO) && (this.trickS = 0, this.untilTrickS = this.trickGap(LO)))
      }
      trickGap(OO) {
        let {
          minGapS: yO,
          maxGapS: EO
        } = OO;
        return yO + (EO - yO) * this.random()
      }
      Nz(OO, yO) {
        return "perched" === OO ? this.perchLocked ? "perch" : "land" : this.tricking(yO) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function HO(OO, yO) {
      return OO.bobAmplitude * Math.sin(2 * Math.PI * OO.bobHz * yO)
    }

    function QO(OO, yO) {
      let EO = zO.f;
      for (const zO of dO) {
        const dO = OO[zO];
        if (void 0 === dO) continue;
        const BO = (0, kO.e)(nO[zO], dO);
        void 0 !== BO && BO > EO && !hO((0, kO.e)(LO.e[zO], dO), yO) && (EO = BO)
      }
      return (EO - zO.f) / 64
    }

    function hO(OO, yO) {
      var EO;
      const kO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.attachments) && void 0 !== EO ? EO : [];
      return kO.length > 0 && kO.every((OO => {
        var EO, kO;
        return null !== (EO = null === (kO = OO.hideOnArmourPartsEquip) || void 0 === kO ? void 0 : kO.some(yO)) && void 0 !== EO && EO
      }))
    }

    function VO(OO, yO, EO, kO, LO) {
      const [zO, nO, dO] = EO;
      OO[0] = yO[0] + zO * LO + dO * kO, OO[1] = yO[1] + nO, OO[2] = yO[2] - zO * kO + dO * LO
    }
  },
  43208: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      e: () => nO
    });
    var kO = EO(7309);
    const LO = "particle-",
      zO = new Set(kO.d);

    function nO(OO) {
      return zO.has(OO)
    }
  },
  11737: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => BO,
      h: () => dO
    });
    EO(24);
    var kO = EO(2428),
      LO = EO(1710),
      zO = EO(1693);
    const nO = OO => {
        var yO, EO;
        return (0, zO.k)() && null !== (yO = null === (EO = (0, LO.h)()) || void 0 === EO ? void 0 : EO.getGlyphForNoaAction(OO)) && void 0 !== yO ? yO : null
      },
      dO = "controllerGlyph:",
      BO = OO => OO.startsWith(dO);
    zO.b, kO.d, kO.c
  },
  44444: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      openCharacterPreview: () => jy
    });
    var kO = EO(43551),
      LO = EO(3154),
      zO = EO(681),
      nO = EO(41084),
      dO = EO(3088),
      BO = EO(41094),
      HO = EO(42043),
      QO = EO(42346),
      hO = EO(43492),
      VO = EO(42652),
      tO = EO(42522),
      gO = EO(42645),
      wO = EO(42529),
      bO = EO(44412),
      DO = EO(43514),
      UO = EO(44376),
      RO = EO(43507),
      KO = EO(43639);
    EO(5331), EO(5339);
    new Set;
    EO(21), EO(6416), EO(5498);
    EO(104), EO(92), EO(32), EO(910), EO(725);

    function cO() {
      return Promise.all([EO.e(321), EO.e(390), EO.e(0)]).then((() => EO(65037)))
    }
    var FO = EO(43650),
      fO = EO(44451),
      GO = EO(44460),
      ZO = EO(43952);
    var vO = EO(5689),
      JO = EO(43835);
    const pO = [0, 1, 0];
    class mO {
      constructor(OO) {
        this.node = OO, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const yO of OO.getChildTransformNodes()) this.nodesByName.set(yO.name, yO), this.rests.set(yO.name, (0, JO.g)(yO))
      }
      play(OO, yO) {
        const EO = this.clip(OO);
        EO && (EO.pose.pose(yO), (0, JO.q)(EO.pose, EO.nodes))
      }
      clip(OO) {
        let yO = this.clips.get(OO);
        if (void 0 === yO) {
          const EO = (0, JO.j)(OO, (OO => {
            var yO;
            return null !== (yO = this.rests.get(OO)) && void 0 !== yO ? yO : null
          }));
          yO = EO && {
            pose: EO,
            nodes: EO.boneNames.map((OO => this.nodesByName.get(OO)))
          }, this.clips.set(OO, yO)
        }
        return yO
      }
    }

    function jO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new VO.m(OO[0] * yO, OO[1] * yO, OO[2] * yO)
    }
    class sO {
      constructor(OO, yO) {
        this.TO = OO, this.scale = yO, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(OO) {
        var yO;
        this.petName = OO, null === (yO = this.shownPet) || void 0 === yO || yO.node.JF(!1), this.shownPet = null;
        const EO = (0, FO.g)(OO);
        if (!EO) return;
        let kO;
        try {
          kO = await this.petNode(EO.model)
        } catch {
          return
        }
        this.petName === OO && (kO.node.JF(!0), this.shownPet = kO)
      }
      setAura(OO) {
        const yO = (0, FO.e)(OO);
        return OO === this.auraName && yO === this.auraTuning || (this.auraName = OO, this.auraTuning = yO, this.auraDrawn = this.showAura(OO, yO)), this.auraDrawn
      }
      async showAura(OO, yO) {
        var EO, kO, LO;
        const zO = ++this.auraSeq;
        if (null === (EO = this.aura) || void 0 === EO || EO.dispose(!1), this.aura = null, !yO) return;
        const nO = await async function() {
          return (await cO()).createSceneParticleSystem
        }().catch((yO => (console.error(`Couldn't load the preview's particles for ${OO}:`, yO), null)));
        if (!nO || zO !== this.auraSeq) return;
        const {
          scale: dO
        } = this, {
          opts: BO,
          half: HO
        } = (0, GO.c)(yO), QO = nO(this.TO, `aura|${OO}`, BO.capacity), hO = this.particleTexture(yO.particles.texture);
        QO.texture = hO,
          function(OO, yO) {
            var EO;
            OO.blendMode = yO.blendMode, OO.minLifeTime = yO.minLifeTime, OO.maxLifeTime = yO.maxLifeTime, OO.minSize = yO.minSize, OO.maxSize = yO.maxSize, OO.minEmitPower = yO.minEmitPower, OO.maxEmitPower = yO.maxEmitPower;
            const kO = null !== (EO = yO.gravity) && void 0 !== EO ? EO : [0, 0, 0];
            OO.gravity = new VO.m(kO[0], kO[1], kO[2]);
            for (const LO of yO.colorGradients) OO.addColorGradient(LO.timeFraction, (0, ZO.i)(LO.minColor), LO.maxColor ? (0, ZO.i)(LO.maxColor) : void 0)
          }(QO, {
            ...BO,
            minSize: BO.minSize * dO,
            maxSize: BO.maxSize * dO,
            minEmitPower: BO.minEmitPower * dO,
            maxEmitPower: BO.maxEmitPower * dO,
            gravity: BO.gravity && [BO.gravity[0] * dO, BO.gravity[1] * dO, BO.gravity[2] * dO]
          }), QO.emitRate = BO.emitRate, QO.createBoxEmitter(jO(null !== (kO = BO.dir1) && void 0 !== kO ? kO : pO), jO(null !== (LO = BO.dir2) && void 0 !== LO ? LO : pO), jO(HO, -dO), jO(HO, dO));
        const [tO, gO, wO] = yO.offset;
        QO.emitter = new VO.m(tO * dO, (gO - 1) * dO, wO * dO), QO.start(), this.aura = QO;
        const bO = hO.mirror;
        bO.isReady() || bO.loadingError || await new Promise((yO => {
          bO.onLoadObservable.addOnce((() => {
            yO()
          })), bO.getInternalTexture().onErrorObservable.addOnce((EO => {
            let {
              message: kO
            } = EO;
            console.error(`Preview aura ${OO}'s texture failed to load: ${kO}`), yO()
          }))
        }))
      }
      writePose(OO) {
        var yO;
        if (!this.shownPet) return;
        const EO = (0, FO.g)(this.petName),
          {
            scale: kO
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, EO);
        const [LO, zO, nO] = EO.followOffset, {
          node: dO
        } = this.shownPet;
        dO.position.set(LO * kO, (zO + (0, fO.j)(EO, OO) - 1) * kO, nO * kO), dO.rotation.y = EO.yawOffset, dO.ih.H0(EO.scale * kO), null !== (yO = EO.clips) && void 0 !== yO && yO.fly && this.shownPet.play(EO.clips.fly, OO)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(OO, yO) {
        var EO, kO, LO;
        const {
          node: zO
        } = OO;
        zO.position.H0(0), zO.rotation.y = yO.yawOffset, zO.ih.H0(1);
        const nO = null !== (EO = null === (kO = yO.clips) || void 0 === kO ? void 0 : kO.perch) && void 0 !== EO ? EO : null === (LO = yO.clips) || void 0 === LO ? void 0 : LO.fly;
        nO && OO.play(nO, 0);
        const {
          min: dO,
          max: BO
        } = zO.getHierarchyBoundingVectors(!0), HO = 2 * this.scale / (BO.y - dO.y);
        zO.ih.H0(HO), zO.position.set(-(dO.x + BO.x) / 2 * HO, -(dO.y + BO.y) / 2 * HO, -(dO.z + BO.z) / 2 * HO)
      }
      petNode(OO) {
        let yO = this.petNodes.get(OO);
        return yO || (yO = (0, UO.f)(this.TO, OO, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((yO => {
          const EO = new RO.d(`pet|${OO}`, this.TO);
          EO.JF(!1);
          for (const OO of yO.rootNodes) OO.parent = EO, (0, UO.k)(OO, !0);
          return new mO(EO)
        }), (yO => {
          throw this.petNodes.delete(OO), console.error(`Failed to load preview pet ${OO}:`, yO), yO
        })), this.petNodes.set(OO, yO)), yO
      }
      particleTexture(OO) {
        let yO = this.particleTextures.get(OO);
        return yO || (yO = (0, KO.l)(this.TO, (0, vO.d)(OO)), this.particleTextures.set(OO, yO)), yO
      }
    }
    var oO = EO(42660),
      iO = EO(42672),
      lO = EO(42690);

    function TO(OO) {
      const yO = [],
        EO = [],
        kO = [],
        LO = [],
        zO = void 0 !== OO.width ? OO.width : void 0 !== OO.size ? OO.size : 1,
        nO = void 0 !== OO.height ? OO.height : void 0 !== OO.size ? OO.size : 1,
        dO = 0 === OO.sideOrientation ? 0 : OO.sideOrientation || iO.b.DEFAULTSIDE,
        BO = zO / 2,
        HO = nO / 2;
      EO.push(-BO, -HO, 0), kO.push(0, 0, -1), LO.push(0, lO.e ? 1 : 0), EO.push(BO, -HO, 0), kO.push(0, 0, -1), LO.push(1, lO.e ? 1 : 0), EO.push(BO, HO, 0), kO.push(0, 0, -1), LO.push(1, lO.e ? 0 : 1), EO.push(-BO, HO, 0), kO.push(0, 0, -1), LO.push(0, lO.e ? 0 : 1), yO.push(0), yO.push(1), yO.push(2), yO.push(0), yO.push(2), yO.push(3), iO.b._ComputeSides(dO, EO, yO, kO, LO, OO.frontUVs, OO.backUVs);
      const QO = new iO.b;
      return QO.indices = yO, QO.positions = EO, QO.normals = kO, QO.uvs = LO, QO
    }

    function uO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kO = new oO.c(OO, EO);
      yO.sideOrientation = oO.c._GetDefaultSideOrientation(yO.sideOrientation), kO._originalBuilderSideOrientation = yO.sideOrientation;
      return TO(yO).applyToMesh(kO, yO.updatable), yO.sourcePlane && (kO.translate(yO.sourcePlane.normal, -yO.sourcePlane.d), kO.setDirection(yO.sourcePlane.normal.scale(-1))), kO
    }
    let qO = !1;
    qO || (qO = !0, iO.b.CreatePlane = TO, oO.c.CreatePlane = (OO, yO, EO, kO, LO) => uO(OO, {
      size: yO,
      width: yO,
      height: yO,
      sideOrientation: LO,
      updatable: kO
    }, EO));
    var xO = EO(44434),
      NO = EO(44425),
      IO = EO(40525),
      YO = EO(40540),
      XO = EO(40606);
    EO(1358), EO(1400), EO(2595), EO(1686), EO(412);
    new WeakMap;
    EO(44088), EO(44441);
    EO(43620), EO(1409), EO(2441), EO(5698), EO(2407), EO(11737);
    EO(43208);
    EO(40538), EO(40543);
    Object.create(null), Object.create(null);
    const aO = .2 / 64;
    class CO {
      constructor(OO, yO) {
        this.scale = yO, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new xO.d("previewNametag", this.canvas, OO, !1, bO.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const EO = new wO.e("previewNametag", OO);
        EO.diffuseTexture = this.texture, EO.useAlphaFromDiffuseTexture = !0, EO.emissiveColor = gO.c.White(), EO.disableLighting = !0, this.plane = uO("previewNametag", {
          size: 1
        }, OO), this.plane.material = EO, this.plane.billboardMode = NO.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.oN = !1, this.plane.JF(!1)
      }
      set(OO) {
        var yO;
        if (OO !== this.shown) {
          if (this.shown = OO, null === (yO = this.stopRedrawing) || void 0 === yO || yO.call(this), this.stopRedrawing = null, null === OO || void 0 === OO || !OO.name) return this.heightPx = 0, void this.plane.JF(!1);
          XO.i.untilLoadedFor(OO.name).then((() => {
            this.shown === OO && (this.draw(OO), this.stopRedrawing = (0, XO.h)((() => {
              this.draw(OO)
            })))
          }))
        }
      }
      update(OO, yO) {
        if (0 === this.heightPx) return;
        const EO = -this.scale,
          kO = 2.2 + yO,
          LO = kO * this.scale + EO,
          zO = OO.position,
          nO = Math.hypot(zO.x, zO.y - LO, zO.z) / this.scale,
          dO = 2 * nO * Math.tan(OO.fov / 2) * OO.IU().getAspectRatio(OO),
          BO = Math.min(function(OO) {
            let yO = 0;
            return OO > 5 && (yO = .12 * Math.min(OO - 5, 15), OO > 20 && (yO += .01 * (OO - 20))), 1.4 + yO
          }(nO), .9 * dO / (aO * this.widthPx)),
          HO = BO * aO * this.heightPx;
        this.plane.position.set(0, EO + (kO + .5 * HO - .05) * this.scale, 0);
        const QO = BO * aO * this.scale;
        this.plane.ih.set(QO * this.widthPx, QO * this.heightPx, 1)
      }
      draw(OO) {
        const yO = (0, IO.b)(this.canvas),
          EO = (0, YO.d)({
            name: OO.name,
            ranks: OO.ranks,
            colour: OO.nameColour,
            mesh: !0
          }, yO, XO.u);
        if (null === EO) return this.heightPx = 0, void this.plane.JF(!1);
        this.texture.scaleTo(Math.ceil(2 * EO.width), Math.ceil(2 * EO.height)), yO.scale(2, 2), EO.draw(yO), this.texture.update(), this.widthPx = EO.width, this.heightPx = EO.height, this.plane.JF(!0)
      }
    }
    var PO = EO(118),
      rO = EO(44453);
    const WO = 2.2 - .05;
    class AO {
      constructor(OO, yO, EO) {
        this.camera = OO, this.scale = yO, this.pitch = EO, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(OO, yO) {
        this.worn.set(OO, yO), this.raise()
      }
      setFits(OO) {
        this.fits = OO, this.raise()
      }
      orbit(OO) {
        this.raiseTo(0), OO(), this.raise()
      }
      raise() {
        let OO = 0;
        for (const [EO, kO] of this.worn) {
          var yO;
          OO = Math.max(OO, null !== (yO = (0, PO.e)(rO.e[EO], kO)) && void 0 !== yO ? yO : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, OO / 64 + .1 - WO) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(OO) {
        const {
          fov: yO
        } = this.camera, EO = this.pitch, kO = OO => Math.cos(EO) + Math.sin(EO) * Math.tan(EO - Math.PI / 2 + OO), LO = (OO - this.applied) / (kO(yO / 2) - kO(-yO / 2));
        this.camera.radius += LO, this.camera.target.y -= LO * kO(-yO / 2), this.applied = OO
      }
    }
    var eO = EO(44367);
    const SO = (MO = 4, Oy = eO.r, MO / (8 * Oy));
    var MO, Oy;
    class yy {
      constructor(OO, yO) {
        this.animator = OO, this.attachments = yO, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(OO) {
        OO !== this.walk && (this.release(), this.walk = OO, this.cycle = 0)
      }
      write(OO) {
        const {
          walk: yO,
          animator: EO
        } = this;
        null !== yO && (EO.isAnimationPlaying(BO.g.Emote) ? this.release() : (this.cycle = (this.cycle + OO * SO) % 1, yO.bodyPose(EO).apply(EO, yO.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(yO, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Ey = EO(43972),
      ky = EO(44373),
      Ly = (EO(44382), EO(42706), EO(44389), EO(38235)),
      zy = EO(40475),
      ny = EO(44468);
    let dy, By, Hy, Qy, hy, Vy, ty, gy, wy, by, Dy, Uy, Ry, Ky;
    const cy = 8.33,
      Fy = document.createElement("canvas");
    async function fy() {
      await new Promise((OO => {
        setTimeout((() => {
          OO()
        }), 100)
      }))
    }
    Fy.classList.add("CharCustomisationPreviewCanvas");
    const Gy = {};

    function Zy(OO, yO) {
      if (!Qy) return;
      const nO = (0, LO.h)();
      if (nO.fT(!1), kO.e.Player.meshApi.updatePlayerCosmetic(nO.Nx, ty, OO, yO, !0), Uy.wear(OO, yO), "cape" === OO)
        if (yO === zO.f) hy.JF(!1);
        else {
          hy.JF(!0);
          hy.material.diffuseTexture = new bO.e(EO(44474)(`./cape_${yO}.png`), hy.p_(), {
            invertY: !1,
            samplingMode: bO.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== OO ? "pet" === OO ? Gy.pet = by.setPet(yO) : "aura" === OO ? Gy.aura = by.setAura(yO) : Gy[OO] = wy.update(OO, yO) : Ky.set((0, Ey.b)(yO))
    }

    function vy(OO, yO) {
      const [EO, kO] = (0, zy.f)(OO, yO, window.devicePixelRatio);
      dy.setSize(Math.max(EO, Math.floor(OO)), Math.max(kO, Math.floor(yO)))
    }
    let Jy = 0;
    class py {
      constructor(OO, yO) {
        var EO;
        this.framing = yO, this.ready = Ry, this.dev = {
          canvas: () => Fy,
          captureFrame: OO => (0, ny.b)((() => this.closed ? null : Fy), (OO => {
            const yO = Hy.onAfterRenderObservable.addOnce(OO);
            return () => {
              Hy.onAfterRenderObservable.remove(yO)
            }
          }), OO),
          isolateHead(OO) {
            const yO = Vy.getNodeNames(ty);
            for (let EO = 0; EO < yO.length; EO++) "HeadMesh" !== yO[EO] && "__root__" !== yO[EO] && "TorsoNode" !== yO[EO] && Vy.setNodeEnabled(ty, EO, !1);
            if (OO) {
              const OO = Vy.getNamedNode(ty, "HeadMesh");
              Vy.setNodeDisableColorWrite(ty, OO, !0, (OO => {
                const yO = new wO.e(`${OO.name}_depthOnly`, OO.p_());
                return yO.disableColorWrite = !0, yO
              }))
            }
            Vy.setPosition(ty, 0, -12, 0), Dy.set(null), Zy("pet", "pet_none"), Zy("aura", "aura_none"), Zy("walk", "walk_none")
          },
          fitOutfit: OO => {
            Uy.setFits(OO && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const OO = Vy.getNodeNames(ty).length;
            for (let yO = 0; yO < OO; yO++) Vy.setNodeEnabled(ty, yO, !1);
            hy.JF(!1), Zy("aura", "aura_none"), Dy.set(null), by.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (EO = Dy) || void 0 === EO || EO.set(null);
        const kO = OO.getBoundingClientRect();
        vy(kO.width, kO.height), Jy++, dy.stopRenderLoop(), dy.runRenderLoop((() => {
          var OO, yO, EO, kO, LO;
          const zO = dy.getDeltaTime();
          null === (OO = Ky) || void 0 === OO || OO.write(zO), null === (yO = gy) || void 0 === yO || yO.render(zO);
          const nO = performance.now() / 1e3;
          null === (EO = wy) || void 0 === EO || EO.writePoses(nO), null === (kO = by) || void 0 === kO || kO.writePose(nO), null === (LO = Dy) || void 0 === LO || LO.update(By, Uy.rise), Hy.render()
        }))
      }
      isReady() {
        return !!Qy
      }
      setCosmetic(OO, yO) {
        Zy(OO, yO)
      }
      setArmour(OO) {}
      setParked(OO) {}
      setStill(OO) {}
      setNametag(OO) {
        var yO;
        null === (yO = Dy) || void 0 === yO || yO.set(OO)
      }
      playEmote(OO) {
        if (!gy) return;
        if (!OO) return void gy.stopAnimation(BO.g.Emote);
        const yO = (0, nO.c)((0, dO.i)(OO).animation);
        gy.startAnimation(yO, BO.g.Emote, 0, dO.e)
      }
      async untilDrawn(OO) {
        if (await fy(), "cape" === OO && hy) {
          const OO = hy.material,
            yO = null === OO || void 0 === OO ? void 0 : OO.diffuseTexture;
          yO && !yO.isReady() && (await new Promise((OO => {
            yO.onLoadObservable.addOnce((() => {
              OO()
            }))
          })), await fy())
        }
        Gy[OO] && (await Gy[OO], await fy()), await Hy.whenReadyAsync(), await new Promise((OO => {
          Hy.onAfterRenderObservable.addOnce((() => {
            OO()
          }))
        }))
      }
      setOrbit(OO) {
        my(OO)
      }
      resetCamera() {
        By.inertialAlphaOffset = 0, By.inertialBetaOffset = 0, By.inertialRadiusOffset = 0, this.setZoom(null), Uy.setFits("player" === this.framing), my(Ly.d[this.framing])
      }
      setZoom(OO) {
        var yO, EO;
        By.lowerRadiusLimit = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.min) && void 0 !== yO ? yO : null, By.upperRadiusLimit = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.max) && void 0 !== EO ? EO : null, null !== OO && my({
          yaw: By.alpha,
          pitch: By.beta,
          radius: OO.radius
        })
      }
      resize(OO, yO) {
        vy(OO, yO)
      }
      close() {
        var OO;
        this.closed || (this.closed = !0, Jy--, 0 === Jy && (dy.stopRenderLoop(), null === (OO = Dy) || void 0 === OO || OO.set(null)))
      }
    }

    function my(OO) {
      let {
        yaw: yO,
        pitch: EO,
        radius: kO,
        target: LO
      } = OO;
      Uy.orbit((() => {
        By.alpha = yO, By.beta = EO, kO && (By.radius = kO), LO && By.target.set(LO[0], LO[1], LO[2])
      }))
    }

    function jy(OO, yO) {
      return OO.appendChild(Fy), dy || function() {
        dy = new HO.e(Fy, !0, {
          preserveDrawingBuffer: !0
        });
        const OO = (0, LO.h)();
        dy.kS = OO.uh.engine.kS, Hy = new QO.d(dy), Hy.clearColor = new gO.f(0, 0, 0, 0), Hy.ambientColor = new gO.c(1, 1, 1), By = new hO.b("XV", 0, 0, 1, VO.m.Zero(), Hy), By.attachControl(Fy, !0), By.panningSensibility = 0, Uy = new AO(By, cy, Ly.d.player.pitch), Ry = (0, kO.q)("Player", Hy, !0).then((yO => {
          Qy = yO.meshApi, hy = yO.capeMesh, Vy = OO.uh.eW, ty = (0, kO.i)("Player", cy, !0, !0), Vy.setPosition(ty, 0, -cy, 0);
          const EO = Vy.getNamedNode(ty, "BodyMesh");
          Vy.attachTransformNode(hy, ty, EO), Vy.set(ty, "aOpacity", 1), Vy.q_(ty, "aOpacity", 1), wy = new UO.c(Hy, Vy, ty), by = new sO(Hy, cy), Dy = new CO(Hy, cy), gy = new DO.c, gy.uV = OO, gy.thinInstMgr = Vy, gy.jW = ty, gy.gM = Vy.mN(ty, 0), gy.modelLifeformType = "Player", gy.nodeNameAliases = (0, ky.e)("Player").nodeNameAliases, Ky = new yy(gy, wy);
          const LO = hy.m_().boundingBox;
          hy.position.y = ((24 - LO.maximum.y + LO.minimum.y) / 2 - 1 / 32) / cy, hy.position.z = -1 / cy, hy.rotationQuaternion = null;
          const zO = Math.PI / 18,
            nO = LO.maximum.y / cy;
          hy.rotation.x = zO;
          const dO = Math.cos(zO),
            BO = Math.sin(zO);
          hy.position.y += nO * (1 - dO) + 0 * BO, hy.position.z -= nO * BO + 0 * (1 - dO);
          const HO = new wO.e("capeMaterial", hy.p_());
          hy.material = HO;
          const QO = new gO.c(1, 1, 1);
          HO.diffuseColor = new gO.c, HO.specularColor = new gO.c, HO.emissiveColor = new gO.c, HO.ambientColor = new gO.c, QO.scaleToRef(.43, HO.diffuseColor), QO.scaleToRef(1.75, HO.ambientColor), HO.freeze();
          const hO = new tO.c("light", new VO.m(-.1, 1, -.3), Hy);
          hO.diffuse = new gO.c(1, 1, 1), hO.specular = new gO.c(1, 1, 1), hO.groundColor = new gO.c(.5, .5, .5)
        }))
      }(), new py(OO, yO)
    }
  },
  40525: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, yO).getContext("2d", EO);
      const kO = document.createElement("canvas");
      return kO.width = OO, kO.height = yO, kO.getContext("2d", EO)
    }

    function LO(OO, yO) {
      return OO.getContext("2d", yO)
    }
    EO.d(yO, {
      b: () => LO,
      d: () => kO
    })
  },
  44468: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      return new Promise((kO => {
        const LO = setTimeout((() => {
            zO(), kO(null)
          }), EO),
          zO = yO((() => {
            clearTimeout(LO);
            const yO = OO();
            kO(null === yO ? null : function(OO) {
              if (0 === OO.width || 0 === OO.height) return null;
              const yO = document.createElement("canvas");
              yO.width = OO.width, yO.height = OO.height;
              const EO = yO.getContext("2d");
              return EO ? (EO.drawImage(OO, 0, 0), yO) : null
            }(yO))
          }))
      }))
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  40475: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => zO
    });
    const kO = 4e5,
      LO = 2;

    function zO(OO, yO, EO) {
      let [zO, nO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, yO], dO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kO, BO = Math.min(Number.isFinite(EO) && EO > 0 ? EO : 1, LO);
      const HO = Math.max(0, zO, OO) * Math.max(0, nO, yO) * BO * BO;
      return HO > dO && (BO *= Math.sqrt(dO / HO)), [Math.max(1, Math.floor(Math.max(0, OO) * BO)), Math.max(1, Math.floor(Math.max(0, yO) * BO))]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);