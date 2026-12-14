export const id = 206;
export const ids = [206];
export const modules = {
  44578: (pp, op, gp) => {
    var Zp = {
      "./cape_cow_cream.png": 31051,
      "./cape_cow_normal.png": 31057,
      "./cape_creator_level1.png": 31064,
      "./cape_creator_level2.png": 31073,
      "./cape_creator_level3.png": 31082,
      "./cape_gift.png": 31085,
      "./cape_none.png": 31088,
      "./cape_pig.png": 31093,
      "./cape_sheep.png": 31102,
      "./cape_super.png": 31111,
      "./cape_super_inverted.png": 31117,
      "./cape_youtuber.png": 31125
    };

    function Tp(pp) {
      var op = zp(pp);
      return gp(op)
    }

    function zp(pp) {
      if (!gp.o(Zp, pp)) {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }
      return Zp[pp]
    }
    Tp.keys = function() {
      return Object.keys(Zp)
    }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 44578
  },
  44564: (pp, op, gp) => {
    function Zp(pp) {
      return void 0 === pp ? void 0 : [pp[0], pp[1], pp[2]]
    }

    function Tp(pp) {
      const op = pp.particles;
      return {
        opts: {
          texture: op.texture,
          capacity: op.capacity,
          minLifeTime: op.minLifeTime,
          maxLifeTime: op.maxLifeTime,
          minSize: op.minSize,
          maxSize: op.maxSize,
          minEmitPower: op.minEmitPower,
          maxEmitPower: op.maxEmitPower,
          emitRate: op.emitRate,
          gravity: Zp(op.gravity),
          dir1: Zp(op.dir1),
          dir2: Zp(op.dir2),
          colorGradients: op.colorGradients,
          blendMode: op.blendMode
        },
        half: [op.width / 2, op.height / 2, op.depth / 2]
      }
    }
    gp.d(op, {
      c: () => Tp
    })
  },
  44558: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      d: () => Zp
    });
    const Zp = 130,
      Tp = {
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
  44550: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      i: () => Ip,
      l: () => Bp,
      p: () => bp
    });
    var Zp = gp(133),
      Tp = gp(3257),
      zp = gp(44558);
    const Op = {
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
      Dp = ["hat", "head"];
    class ap {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = pp, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.wC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(pp) {
        var op;
        const {
          feet: gp,
          heading: Zp,
          tuning: Tp
        } = pp, zp = Math.min(Math.max(pp.dt, 0), .1), {
          pose: Op,
          wC: Dp,
          target: ap
        } = this;
        if (this.started && zp > 0) {
          const pp = Math.hypot(gp[0] - this.lastFeet[0], gp[1] - this.lastFeet[1], gp[2] - this.lastFeet[2]);
          this.speed += (pp / zp - this.speed) * Math.min(zp / .15, 1)
        }
        this.lastFeet[0] = gp[0], this.lastFeet[1] = gp[1], this.lastFeet[2] = gp[2];
        const Ip = this.speed > .3;
        this.stillS = Ip ? 0 : this.stillS + zp;
        const lp = this.stillS >= .6 && !this.tricking(Tp) ? "perched" : "flying";
        "flying" === lp && "perched" === Op.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += zp, this.stepTrick(Tp, "flying" === lp && Ip && this.sinceTakeOffS >= .4, zp), Op.mode = lp, Op.moving = Ip;
        const jp = Math.sin(Zp),
          qp = Math.cos(Zp);
        "perched" === lp ? (bp(ap, gp, Tp.perchOffset, jp, qp), ap[1] += pp.headTopY - gp[1]) : (bp(ap, gp, Tp.followOffset, jp, qp), ap[1] += Bp(Tp, pp.timeS));
        const {
          pos: Cp
        } = Op, ip = Math.hypot(ap[0] - Cp[0], ap[1] - Cp[1], ap[2] - Cp[2]);
        if (!this.started || ip > 8 || "perched" === lp && (this.perchLocked || ip < .05)) this.perchLocked = this.started && "perched" === lp, Cp[0] = ap[0], Cp[1] = ap[1], Cp[2] = ap[2], Dp[0] = Dp[1] = Dp[2] = 0;
        else {
          const pp = Tp.followStiffness;
          for (let op = 0; op < 3; op++) Dp[op] += (pp * pp * (ap[op] - Cp[op]) - 2 * pp * Dp[op]) * zp, Cp[op] += Dp[op] * zp
        }
        const Up = Zp + Tp.yawOffset;
        var rp;
        return this.started ? Op.yaw += ((rp = Up - Op.yaw) - 2 * Math.PI * Math.round(rp / (2 * Math.PI))) * Math.min(8 * zp, 1) : Op.yaw = Up, this.started = !0, Op.seated = "perched" === lp && this.perchLocked, Op.clip = null === (op = Tp.clips) || void 0 === op ? void 0 : op[this.Ez(lp, Tp)], Op
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(pp) {
        return void 0 !== pp.trick && this.trickS < pp.trick.lengthS
      }
      stepTrick(pp, op, gp) {
        var Zp;
        this.trickS += gp;
        const {
          trick: Tp
        } = pp;
        Tp && void 0 !== (null === (Zp = pp.clips) || void 0 === Zp ? void 0 : Zp.trick) && op && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Tp)), this.untilTrickS -= gp, this.untilTrickS <= 0 && !this.tricking(pp) && (this.trickS = 0, this.untilTrickS = this.trickGap(Tp)))
      }
      trickGap(pp) {
        let {
          minGapS: op,
          maxGapS: gp
        } = pp;
        return op + (gp - op) * this.random()
      }
      Ez(pp, op) {
        return "perched" === pp ? this.perchLocked ? "perch" : "land" : this.tricking(op) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Bp(pp, op) {
      return pp.bobAmplitude * Math.sin(2 * Math.PI * pp.bobHz * op)
    }

    function Ip(pp, op) {
      let gp = zp.d;
      for (const zp of Dp) {
        const Dp = pp[zp];
        if (void 0 === Dp) continue;
        const ap = (0, Zp.b)(Op[zp], Dp);
        void 0 !== ap && ap > gp && !lp((0, Zp.b)(Tp.d[zp], Dp), op) && (gp = ap)
      }
      return (gp - zp.d) / 64
    }

    function lp(pp, op) {
      var gp;
      const Zp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.attachments) && void 0 !== gp ? gp : [];
      return Zp.length > 0 && Zp.every((pp => {
        var gp, Zp;
        return null !== (gp = null === (Zp = pp.hideOnArmourPartsEquip) || void 0 === Zp ? void 0 : Zp.some(op)) && void 0 !== gp && gp
      }))
    }

    function bp(pp, op, gp, Zp, Tp) {
      const [zp, Op, Dp] = gp;
      pp[0] = op[0] + zp * Tp + Dp * Zp, pp[1] = op[1] + Op, pp[2] = op[2] - zp * Zp + Dp * Tp
    }
  },
  43266: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => Op
    });
    var Zp = gp(7465);
    const Tp = "particle-",
      zp = new Set(Zp.e);

    function Op(pp) {
      return zp.has(pp)
    }
  },
  11806: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      f: () => ap,
      j: () => Dp
    });
    gp(20);
    var Zp = gp(2602),
      Tp = gp(1912),
      zp = gp(1894);
    const Op = pp => {
        var op, gp;
        return (0, zp.j)() && null !== (op = null === (gp = (0, Tp.f)()) || void 0 === gp ? void 0 : gp.getGlyphForNoaAction(pp)) && void 0 !== op ? op : null
      },
      Dp = "controllerGlyph:",
      ap = pp => pp.startsWith(Dp);
    zp.b, Zp.f, Zp.b
  },
  44543: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      openCharacterPreview: () => Xo
    });
    var Zp = gp(43603),
      Tp = gp(3329),
      zp = gp(756),
      Op = gp(41198),
      Dp = gp(3264),
      ap = gp(41204),
      Bp = gp(42133),
      Ip = gp(42425),
      lp = gp(43555),
      bp = gp(42747),
      jp = gp(42625),
      qp = gp(42738),
      Cp = gp(42635),
      ip = gp(44500),
      Up = gp(43570),
      rp = gp(44467),
      dp = gp(43565),
      Vp = gp(43691);
    gp(5558), gp(5565);
    new Set;
    gp(18), gp(6596), gp(5707);
    gp(120), gp(106), gp(33), gp(1050), gp(834);

    function vp() {
      return Promise.all([gp.e(321), gp.e(390), gp.e(0)]).then((() => gp(65193)))
    }
    var Sp = gp(43706),
      Rp = gp(44550),
      Fp = gp(44564),
      Ap = gp(44019);
    var yp = gp(5932),
      sp = gp(43906);
    const Jp = [0, 1, 0];
    class Lp {
      constructor(pp) {
        this.node = pp, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const op of pp.getChildTransformNodes()) this.nodesByName.set(op.name, op), this.rests.set(op.name, (0, sp.h)(op))
      }
      play(pp, op) {
        const gp = this.clip(pp);
        gp && (gp.pose.pose(op), (0, sp.t)(gp.pose, gp.nodes))
      }
      clip(pp) {
        let op = this.clips.get(pp);
        if (void 0 === op) {
          const gp = (0, sp.l)(pp, (pp => {
            var op;
            return null !== (op = this.rests.get(pp)) && void 0 !== op ? op : null
          }));
          op = gp && {
            pose: gp,
            nodes: gp.boneNames.map((pp => this.nodesByName.get(pp)))
          }, this.clips.set(pp, op)
        }
        return op
      }
    }

    function kp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new bp.j(pp[0] * op, pp[1] * op, pp[2] * op)
    }
    class Mp {
      constructor(pp, op) {
        this.ip = pp, this.scale = op, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(pp) {
        var op;
        this.petName = pp, null === (op = this.shownPet) || void 0 === op || op.node.dF(!1), this.shownPet = null;
        const gp = (0, Sp.g)(pp);
        if (!gp) return;
        let Zp;
        try {
          Zp = await this.petNode(gp.model)
        } catch {
          return
        }
        this.petName === pp && (Zp.node.dF(!0), this.shownPet = Zp)
      }
      setAura(pp) {
        const op = (0, Sp.d)(pp);
        return pp === this.auraName && op === this.auraTuning || (this.auraName = pp, this.auraTuning = op, this.auraDrawn = this.showAura(pp, op)), this.auraDrawn
      }
      async showAura(pp, op) {
        var gp, Zp, Tp;
        const zp = ++this.auraSeq;
        if (null === (gp = this.aura) || void 0 === gp || gp.dispose(!1), this.aura = null, !op) return;
        const Op = await async function() {
          return (await vp()).createSceneParticleSystem
        }().catch((op => (console.error(`Couldn't load the preview's particles for ${pp}:`, op), null)));
        if (!Op || zp !== this.auraSeq) return;
        const {
          scale: Dp
        } = this, {
          opts: ap,
          half: Bp
        } = (0, Fp.c)(op), Ip = Op(this.ip, `aura|${pp}`, ap.capacity), lp = this.particleTexture(op.particles.texture);
        Ip.texture = lp,
          function(pp, op) {
            var gp;
            pp.blendMode = op.blendMode, pp.minLifeTime = op.minLifeTime, pp.maxLifeTime = op.maxLifeTime, pp.minSize = op.minSize, pp.maxSize = op.maxSize, pp.minEmitPower = op.minEmitPower, pp.maxEmitPower = op.maxEmitPower;
            const Zp = null !== (gp = op.gravity) && void 0 !== gp ? gp : [0, 0, 0];
            pp.gravity = new bp.j(Zp[0], Zp[1], Zp[2]);
            for (const Tp of op.colorGradients) pp.addColorGradient(Tp.timeFraction, (0, Ap.i)(Tp.minColor), Tp.maxColor ? (0, Ap.i)(Tp.maxColor) : void 0)
          }(Ip, {
            ...ap,
            minSize: ap.minSize * Dp,
            maxSize: ap.maxSize * Dp,
            minEmitPower: ap.minEmitPower * Dp,
            maxEmitPower: ap.maxEmitPower * Dp,
            gravity: ap.gravity && [ap.gravity[0] * Dp, ap.gravity[1] * Dp, ap.gravity[2] * Dp]
          }), Ip.emitRate = ap.emitRate, Ip.createBoxEmitter(kp(null !== (Zp = ap.dir1) && void 0 !== Zp ? Zp : Jp), kp(null !== (Tp = ap.dir2) && void 0 !== Tp ? Tp : Jp), kp(Bp, -Dp), kp(Bp, Dp));
        const [jp, qp, Cp] = op.offset;
        Ip.emitter = new bp.j(jp * Dp, (qp - 1) * Dp, Cp * Dp), Ip.start(), this.aura = Ip;
        const ip = lp.mirror;
        ip.isReady() || ip.loadingError || await new Promise((op => {
          ip.onLoadObservable.addOnce((() => {
            op()
          })), ip.getInternalTexture().onErrorObservable.addOnce((gp => {
            let {
              message: Zp
            } = gp;
            console.error(`Preview aura ${pp}'s texture failed to load: ${Zp}`), op()
          }))
        }))
      }
      writePose(pp) {
        var op;
        if (!this.shownPet) return;
        const gp = (0, Sp.g)(this.petName),
          {
            scale: Zp
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, gp);
        const [Tp, zp, Op] = gp.followOffset, {
          node: Dp
        } = this.shownPet;
        Dp.position.set(Tp * Zp, (zp + (0, Rp.l)(gp, pp) - 1) * Zp, Op * Zp), Dp.rotation.y = gp.yawOffset, Dp.Al.FQ(gp.scale * Zp), null !== (op = gp.clips) && void 0 !== op && op.fly && this.shownPet.play(gp.clips.fly, pp)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(pp, op) {
        var gp, Zp, Tp;
        const {
          node: zp
        } = pp;
        zp.position.FQ(0), zp.rotation.y = op.yawOffset, zp.Al.FQ(1);
        const Op = null !== (gp = null === (Zp = op.clips) || void 0 === Zp ? void 0 : Zp.perch) && void 0 !== gp ? gp : null === (Tp = op.clips) || void 0 === Tp ? void 0 : Tp.fly;
        Op && pp.play(Op, 0);
        const {
          min: Dp,
          max: ap
        } = zp.getHierarchyBoundingVectors(!0), Bp = 2 * this.scale / (ap.y - Dp.y);
        zp.Al.FQ(Bp), zp.position.set(-(Dp.x + ap.x) / 2 * Bp, -(Dp.y + ap.y) / 2 * Bp, -(Dp.z + ap.z) / 2 * Bp)
      }
      petNode(pp) {
        let op = this.petNodes.get(pp);
        return op || (op = (0, rp.e)(this.ip, pp, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((op => {
          const gp = new dp.d(`pet|${pp}`, this.ip);
          gp.dF(!1);
          for (const pp of op.rootNodes) pp.parent = gp, (0, rp.j)(pp, !0);
          return new Lp(gp)
        }), (op => {
          throw this.petNodes.delete(pp), console.error(`Failed to load preview pet ${pp}:`, op), op
        })), this.petNodes.set(pp, op)), op
      }
      particleTexture(pp) {
        let op = this.particleTextures.get(pp);
        return op || (op = (0, Vp.n)(this.ip, (0, yp.e)(pp)), this.particleTextures.set(pp, op)), op
      }
    }
    var np = gp(42751),
      Xp = gp(42764),
      mp = gp(42784);

    function Wp(pp) {
      const op = [],
        gp = [],
        Zp = [],
        Tp = [],
        zp = void 0 !== pp.width ? pp.width : void 0 !== pp.size ? pp.size : 1,
        Op = void 0 !== pp.height ? pp.height : void 0 !== pp.size ? pp.size : 1,
        Dp = 0 === pp.sideOrientation ? 0 : pp.sideOrientation || Xp.e.DEFAULTSIDE,
        ap = zp / 2,
        Bp = Op / 2;
      gp.push(-ap, -Bp, 0), Zp.push(0, 0, -1), Tp.push(0, mp.b ? 1 : 0), gp.push(ap, -Bp, 0), Zp.push(0, 0, -1), Tp.push(1, mp.b ? 1 : 0), gp.push(ap, Bp, 0), Zp.push(0, 0, -1), Tp.push(1, mp.b ? 0 : 1), gp.push(-ap, Bp, 0), Zp.push(0, 0, -1), Tp.push(0, mp.b ? 0 : 1), op.push(0), op.push(1), op.push(2), op.push(0), op.push(2), op.push(3), Xp.e._ComputeSides(Dp, gp, op, Zp, Tp, pp.frontUVs, pp.backUVs);
      const Ip = new Xp.e;
      return Ip.indices = op, Ip.positions = gp, Ip.normals = Zp, Ip.uvs = Tp, Ip
    }

    function cp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zp = new np.c(pp, gp);
      op.sideOrientation = np.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
      return Wp(op).applyToMesh(Zp, op.updatable), op.sourcePlane && (Zp.translate(op.sourcePlane.normal, -op.sourcePlane.d), Zp.setDirection(op.sourcePlane.normal.scale(-1))), Zp
    }
    let Gp = !1;
    Gp || (Gp = !0, Xp.e.CreatePlane = Wp, np.c.CreatePlane = (pp, op, gp, Zp, Tp) => cp(pp, {
      size: op,
      width: op,
      height: op,
      sideOrientation: Tp,
      updatable: Zp
    }, gp));
    var wp = gp(44536),
      Pp = gp(44525),
      Hp = gp(40646),
      Yp = gp(40668),
      xp = gp(40728);
    gp(1521), gp(1574), gp(2787), gp(1890), gp(455);
    new WeakMap;
    gp(44153), gp(44539);
    gp(43675), gp(1591), gp(2616), gp(5936), gp(2573), gp(11806);
    gp(43266);
    gp(40660), gp(40674);
    Object.create(null), Object.create(null);
    const Qp = .2 / 64;
    class Ep {
      constructor(pp, op) {
        this.scale = op, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new wp.e("previewNametag", this.canvas, pp, !1, ip.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const gp = new Cp.e("previewNametag", pp);
        gp.diffuseTexture = this.texture, gp.useAlphaFromDiffuseTexture = !0, gp.emissiveColor = qp.c.White(), gp.disableLighting = !0, this.plane = cp("previewNametag", {
          size: 1
        }, pp), this.plane.material = gp, this.plane.billboardMode = Pp.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.rG = !1, this.plane.dF(!1)
      }
      set(pp) {
        var op;
        if (pp !== this.shown) {
          if (this.shown = pp, null === (op = this.stopRedrawing) || void 0 === op || op.call(this), this.stopRedrawing = null, null === pp || void 0 === pp || !pp.name) return this.heightPx = 0, void this.plane.dF(!1);
          xp.j.untilLoadedFor(pp.name).then((() => {
            this.shown === pp && (this.draw(pp), this.stopRedrawing = (0, xp.h)((() => {
              this.draw(pp)
            })))
          }))
        }
      }
      update(pp, op) {
        if (0 === this.heightPx) return;
        const gp = -this.scale,
          Zp = 2.2 + op,
          Tp = Zp * this.scale + gp,
          zp = pp.position,
          Op = Math.hypot(zp.x, zp.y - Tp, zp.z) / this.scale,
          Dp = 2 * Op * Math.tan(pp.fov / 2) * pp.kU().getAspectRatio(pp),
          ap = Math.min(function(pp) {
            let op = 0;
            return pp > 5 && (op = .12 * Math.min(pp - 5, 15), pp > 20 && (op += .01 * (pp - 20))), 1.4 + op
          }(Op), .9 * Dp / (Qp * this.widthPx)),
          Bp = ap * Qp * this.heightPx;
        this.plane.position.set(0, gp + (Zp + .5 * Bp - .05) * this.scale, 0);
        const Ip = ap * Qp * this.scale;
        this.plane.Al.set(Ip * this.widthPx, Ip * this.heightPx, 1)
      }
      draw(pp) {
        const op = (0, Hp.b)(this.canvas),
          gp = (0, Yp.c)({
            name: pp.name,
            ranks: pp.ranks,
            colour: pp.nameColour,
            mesh: !0
          }, op, xp.o);
        if (null === gp) return this.heightPx = 0, void this.plane.dF(!1);
        this.texture.scaleTo(Math.ceil(2 * gp.width), Math.ceil(2 * gp.height)), op.scale(2, 2), gp.draw(op), this.texture.update(), this.widthPx = gp.width, this.heightPx = gp.height, this.plane.dF(!0)
      }
    }
    var hp = gp(133),
      tp = gp(44558);
    const ep = 2.2 - .05;
    class fp {
      constructor(pp, op, gp) {
        this.camera = pp, this.scale = op, this.pitch = gp, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(pp, op) {
        this.worn.set(pp, op), this.raise()
      }
      setFits(pp) {
        this.fits = pp, this.raise()
      }
      orbit(pp) {
        this.raiseTo(0), pp(), this.raise()
      }
      raise() {
        let pp = 0;
        for (const [gp, Zp] of this.worn) {
          var op;
          pp = Math.max(pp, null !== (op = (0, hp.b)(tp.c[gp], Zp)) && void 0 !== op ? op : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, pp / 64 + .1 - ep) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(pp) {
        const {
          fov: op
        } = this.camera, gp = this.pitch, Zp = pp => Math.cos(gp) + Math.sin(gp) * Math.tan(gp - Math.PI / 2 + pp), Tp = (pp - this.applied) / (Zp(op / 2) - Zp(-op / 2));
        this.camera.radius += Tp, this.camera.target.y -= Tp * Zp(-op / 2), this.applied = pp
      }
    }
    var Kp = gp(44451);
    const Np = (po = 4, oo = Kp.q, po / (8 * oo));
    var po, oo;
    class go {
      constructor(pp, op) {
        this.animator = pp, this.attachments = op, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(pp) {
        pp !== this.walk && (this.release(), this.walk = pp, this.cycle = 0)
      }
      write(pp) {
        const {
          walk: op,
          animator: gp
        } = this;
        null !== op && (gp.isAnimationPlaying(ap.d.Emote) ? this.release() : (this.cycle = (this.cycle + pp * Np) % 1, op.bodyPose(gp).apply(gp, op.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(op, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Zo = gp(44037),
      To = gp(44464),
      zo = (gp(44471), gp(42812), gp(44475), gp(38399)),
      Oo = gp(40606),
      Do = gp(44569);
    let ao, Bo, Io, bo, jo, qo, Co, io, Uo, ro, Vo, vo, So, Ro;
    const Fo = 8.33,
      Ao = document.createElement("canvas");
    async function yo() {
      await new Promise((pp => {
        setTimeout((() => {
          pp()
        }), 100)
      }))
    }
    Ao.classList.add("CharCustomisationPreviewCanvas");
    const so = {};

    function Jo(pp, op) {
      if (!bo) return;
      const Op = (0, Tp.g)();
      if (Op.fn(!1), Zp.c.Player.meshApi.updatePlayerCosmetic(Op.dW, Co, pp, op, !0), vo.wear(pp, op), "cape" === pp)
        if (op === zp.f) jo.dF(!1);
        else {
          jo.dF(!0);
          jo.material.diffuseTexture = new ip.d(gp(44578)(`./cape_${op}.png`), jo.rK(), {
            invertY: !1,
            samplingMode: ip.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== pp ? "pet" === pp ? so.pet = ro.setPet(op) : "aura" === pp ? so.aura = ro.setAura(op) : so[pp] = Uo.update(pp, op) : Ro.set((0, Zo.e)(op))
    }

    function Lo(pp, op) {
      const [gp, Zp] = (0, Oo.g)(pp, op, window.devicePixelRatio);
      ao.setSize(Math.max(gp, Math.floor(pp)), Math.max(Zp, Math.floor(op)))
    }
    let ko = 0;
    class Mo {
      constructor(pp, op) {
        var gp;
        this.framing = op, this.ready = So, this.dev = {
          canvas: () => Ao,
          captureFrame: pp => (0, Do.e)((() => this.closed ? null : Ao), (pp => {
            const op = Io.onAfterRenderObservable.addOnce(pp);
            return () => {
              Io.onAfterRenderObservable.remove(op)
            }
          }), pp),
          isolateHead(pp) {
            const op = qo.getNodeNames(Co);
            for (let gp = 0; gp < op.length; gp++) "HeadMesh" !== op[gp] && "__root__" !== op[gp] && "TorsoNode" !== op[gp] && qo.setNodeEnabled(Co, gp, !1);
            if (pp) {
              const pp = qo.getNamedNode(Co, "HeadMesh");
              qo.setNodeDisableColorWrite(Co, pp, !0, (pp => {
                const op = new Cp.e(`${pp.name}_depthOnly`, pp.rK());
                return op.disableColorWrite = !0, op
              }))
            }
            qo.setPosition(Co, 0, -12, 0), Vo.set(null), Jo("pet", "pet_none"), Jo("aura", "aura_none"), Jo("walk", "walk_none")
          },
          fitOutfit: pp => {
            vo.setFits(pp && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const pp = qo.getNodeNames(Co).length;
            for (let op = 0; op < pp; op++) qo.setNodeEnabled(Co, op, !1);
            jo.dF(!1), Jo("aura", "aura_none"), Vo.set(null), ro.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (gp = Vo) || void 0 === gp || gp.set(null);
        const Zp = pp.getBoundingClientRect();
        Lo(Zp.width, Zp.height), ko++, ao.stopRenderLoop(), ao.runRenderLoop((() => {
          var pp, op, gp, Zp, Tp;
          const zp = ao.getDeltaTime();
          null === (pp = Ro) || void 0 === pp || pp.write(zp), null === (op = io) || void 0 === op || op.render(zp);
          const Op = performance.now() / 1e3;
          null === (gp = Uo) || void 0 === gp || gp.writePoses(Op), null === (Zp = ro) || void 0 === Zp || Zp.writePose(Op), null === (Tp = Vo) || void 0 === Tp || Tp.update(Bo, vo.rise), Io.render()
        }))
      }
      isReady() {
        return !!bo
      }
      setCosmetic(pp, op) {
        Jo(pp, op)
      }
      setArmour(pp) {}
      setParked(pp) {}
      setStill(pp) {}
      setNametag(pp) {
        var op;
        null === (op = Vo) || void 0 === op || op.set(pp)
      }
      playEmote(pp) {
        if (!io) return;
        if (!pp) return void io.stopAnimation(ap.d.Emote);
        const op = (0, Op.h)((0, Dp.l)(pp).animation);
        io.startAnimation(op, ap.d.Emote, 0, Dp.e)
      }
      async untilDrawn(pp) {
        if (await yo(), "cape" === pp && jo) {
          const pp = jo.material,
            op = null === pp || void 0 === pp ? void 0 : pp.diffuseTexture;
          op && !op.isReady() && (await new Promise((pp => {
            op.onLoadObservable.addOnce((() => {
              pp()
            }))
          })), await yo())
        }
        so[pp] && (await so[pp], await yo()), await Io.whenReadyAsync(), await new Promise((pp => {
          Io.onAfterRenderObservable.addOnce((() => {
            pp()
          }))
        }))
      }
      setOrbit(pp) {
        no(pp)
      }
      resetCamera() {
        Bo.inertialAlphaOffset = 0, Bo.inertialBetaOffset = 0, Bo.inertialRadiusOffset = 0, this.setZoom(null), vo.setFits("player" === this.framing), no(zo.c[this.framing])
      }
      setZoom(pp) {
        var op, gp;
        Bo.lowerRadiusLimit = null !== (op = null === pp || void 0 === pp ? void 0 : pp.min) && void 0 !== op ? op : null, Bo.upperRadiusLimit = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.max) && void 0 !== gp ? gp : null, null !== pp && no({
          yaw: Bo.alpha,
          pitch: Bo.beta,
          radius: pp.radius
        })
      }
      resize(pp, op) {
        Lo(pp, op)
      }
      close() {
        var pp;
        this.closed || (this.closed = !0, ko--, 0 === ko && (ao.stopRenderLoop(), null === (pp = Vo) || void 0 === pp || pp.set(null)))
      }
    }

    function no(pp) {
      let {
        yaw: op,
        pitch: gp,
        radius: Zp,
        target: Tp
      } = pp;
      vo.orbit((() => {
        Bo.alpha = op, Bo.beta = gp, Zp && (Bo.radius = Zp), Tp && Bo.target.set(Tp[0], Tp[1], Tp[2])
      }))
    }

    function Xo(pp, op) {
      return pp.appendChild(Ao), ao || function() {
        ao = new Bp.c(Ao, !0, {
          preserveDrawingBuffer: !0
        });
        const pp = (0, Tp.g)();
        ao.Bx = pp.sl.engine.Bx, Io = new Ip.e(ao), Io.clearColor = new qp.e(0, 0, 0, 0), Io.ambientColor = new qp.c(1, 1, 1), Bo = new lp.b("Xb", 0, 0, 1, bp.j.Zero(), Io), Bo.attachControl(Ao, !0), Bo.panningSensibility = 0, vo = new fp(Bo, Fo, zo.c.player.pitch), So = (0, Zp.o)("Player", Io, !0).then((op => {
          bo = op.meshApi, jo = op.capeMesh, qo = pp.sl.fY, Co = (0, Zp.g)("Player", Fo, !0, !0), qo.setPosition(Co, 0, -Fo, 0);
          const gp = qo.getNamedNode(Co, "BodyMesh");
          qo.attachTransformNode(jo, Co, gp), qo.set(Co, "aOpacity", 1), qo.pN(Co, "aOpacity", 1), Uo = new rp.b(Io, qo, Co), ro = new Mp(Io, Fo), Vo = new Ep(Io, Fo), io = new Up.d, io.sb = pp, io.thinInstMgr = qo, io.EY = Co, io.Cx = qo.iG(Co, 0), io.modelLifeformType = "Player", io.nodeNameAliases = (0, To.d)("Player").nodeNameAliases, Ro = new go(io, Uo);
          const Tp = jo.sK().boundingBox;
          jo.position.y = ((24 - Tp.maximum.y + Tp.minimum.y) / 2 - 1 / 32) / Fo, jo.position.z = -1 / Fo, jo.rotationQuaternion = null;
          const zp = Math.PI / 18,
            Op = Tp.maximum.y / Fo;
          jo.rotation.x = zp;
          const Dp = Math.cos(zp),
            ap = Math.sin(zp);
          jo.position.y += Op * (1 - Dp) + 0 * ap, jo.position.z -= Op * ap + 0 * (1 - Dp);
          const Bp = new Cp.e("capeMaterial", jo.rK());
          jo.material = Bp;
          const Ip = new qp.c(1, 1, 1);
          Bp.diffuseColor = new qp.c, Bp.specularColor = new qp.c, Bp.emissiveColor = new qp.c, Bp.ambientColor = new qp.c, Ip.scaleToRef(.43, Bp.diffuseColor), Ip.scaleToRef(1.75, Bp.ambientColor), Bp.freeze();
          const lp = new jp.c("light", new bp.j(-.1, 1, -.3), Io);
          lp.diffuse = new qp.c(1, 1, 1), lp.specular = new qp.c(1, 1, 1), lp.groundColor = new qp.c(.5, .5, .5)
        }))
      }(), new Mo(pp, op)
    }
  },
  40646: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
      const Zp = document.createElement("canvas");
      return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
    }

    function Tp(pp, op) {
      return pp.getContext("2d", op)
    }
    gp.d(op, {
      b: () => Tp,
      d: () => Zp
    })
  },
  44569: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      return new Promise((Zp => {
        const Tp = setTimeout((() => {
            zp(), Zp(null)
          }), gp),
          zp = op((() => {
            clearTimeout(Tp);
            const op = pp();
            Zp(null === op ? null : function(pp) {
              if (0 === pp.width || 0 === pp.height) return null;
              const op = document.createElement("canvas");
              op.width = pp.width, op.height = pp.height;
              const gp = op.getContext("2d");
              return gp ? (gp.drawImage(pp, 0, 0), op) : null
            }(op))
          }))
      }))
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  40606: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => zp
    });
    const Zp = 4e5,
      Tp = 2;

    function zp(pp, op, gp) {
      let [zp, Op] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [pp, op], Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp, ap = Math.min(Number.isFinite(gp) && gp > 0 ? gp : 1, Tp);
      const Bp = Math.max(0, zp, pp) * Math.max(0, Op, op) * ap * ap;
      return Bp > Dp && (ap *= Math.sqrt(Dp / Bp)), [Math.max(1, Math.floor(Math.max(0, pp) * ap)), Math.max(1, Math.floor(Math.max(0, op) * ap))]
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);