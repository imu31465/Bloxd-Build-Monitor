export const id = 197;
export const ids = [197];
export const modules = {
  43462: (rr, Wr, or) => {
    var mr = {
      "./cape_cow_cream.png": 30550,
      "./cape_cow_normal.png": 30557,
      "./cape_creator_level1.png": 30560,
      "./cape_creator_level2.png": 30564,
      "./cape_creator_level3.png": 30569,
      "./cape_gift.png": 30576,
      "./cape_none.png": 30580,
      "./cape_pig.png": 30585,
      "./cape_sheep.png": 30587,
      "./cape_super.png": 30594,
      "./cape_super_inverted.png": 30596,
      "./cape_youtuber.png": 30604
    };

    function xr(rr) {
      var Wr = Vr(rr);
      return or(Wr)
    }

    function Vr(rr) {
      if (!or.o(mr, rr)) {
        var Wr = new Error("Cannot find module '" + rr + "'");
        throw Wr.code = "MODULE_NOT_FOUND", Wr
      }
      return mr[rr]
    }
    xr.keys = function() {
      return Object.keys(mr)
    }, xr.resolve = Vr, rr.exports = xr, xr.id = 43462
  },
  43450: (rr, Wr, or) => {
    function mr(rr) {
      return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
    }

    function xr(rr) {
      const Wr = rr.particles;
      return {
        opts: {
          texture: Wr.texture,
          capacity: Wr.capacity,
          minLifeTime: Wr.minLifeTime,
          maxLifeTime: Wr.maxLifeTime,
          minSize: Wr.minSize,
          maxSize: Wr.maxSize,
          minEmitPower: Wr.minEmitPower,
          maxEmitPower: Wr.maxEmitPower,
          emitRate: Wr.emitRate,
          gravity: mr(Wr.gravity),
          dir1: mr(Wr.dir1),
          dir2: mr(Wr.dir2),
          colorGradients: Wr.colorGradients,
          blendMode: Wr.blendMode
        },
        half: [Wr.width / 2, Wr.height / 2, Wr.depth / 2]
      }
    }
    or.d(Wr, {
      c: () => xr
    })
  },
  43442: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      e: () => mr
    });
    const mr = 130,
      xr = {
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
  43437: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      h: () => Xr,
      k: () => gr,
      l: () => Sr
    });
    var mr = or(128),
      xr = or(2950),
      Vr = or(43442);
    const Zr = {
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
      dr = ["hat", "head"];
    class Rr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = rr, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.nU = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(rr) {
        var Wr;
        const {
          feet: or,
          heading: mr,
          tuning: xr
        } = rr, Vr = Math.min(Math.max(rr.dt, 0), .1), {
          pose: Zr,
          nU: dr,
          target: Rr
        } = this;
        if (this.started && Vr > 0) {
          const rr = Math.hypot(or[0] - this.lastFeet[0], or[1] - this.lastFeet[1], or[2] - this.lastFeet[2]);
          this.speed += (rr / Vr - this.speed) * Math.min(Vr / .15, 1)
        }
        this.lastFeet[0] = or[0], this.lastFeet[1] = or[1], this.lastFeet[2] = or[2];
        const Xr = this.speed > .3;
        this.stillS = Xr ? 0 : this.stillS + Vr;
        const nr = this.stillS >= .6 && !this.tricking(xr) ? "perched" : "flying";
        "flying" === nr && "perched" === Zr.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Vr, this.stepTrick(xr, "flying" === nr && Xr && this.sinceTakeOffS >= .4, Vr), Zr.mode = nr, Zr.moving = Xr;
        const Er = Math.sin(mr),
          Br = Math.cos(mr);
        "perched" === nr ? (Sr(Rr, or, xr.perchOffset, Er, Br), Rr[1] += rr.headTopY - or[1]) : (Sr(Rr, or, xr.followOffset, Er, Br), Rr[1] += gr(xr, rr.timeS));
        const {
          pos: Nr
        } = Zr, Ur = Math.hypot(Rr[0] - Nr[0], Rr[1] - Nr[1], Rr[2] - Nr[2]);
        if (!this.started || Ur > 8 || "perched" === nr && (this.perchLocked || Ur < .05)) this.perchLocked = this.started && "perched" === nr, Nr[0] = Rr[0], Nr[1] = Rr[1], Nr[2] = Rr[2], dr[0] = dr[1] = dr[2] = 0;
        else {
          const rr = xr.followStiffness;
          for (let Wr = 0; Wr < 3; Wr++) dr[Wr] += (rr * rr * (Rr[Wr] - Nr[Wr]) - 2 * rr * dr[Wr]) * Vr, Nr[Wr] += dr[Wr] * Vr
        }
        const zr = mr + xr.yawOffset;
        var Dr;
        return this.started ? Zr.yaw += ((Dr = zr - Zr.yaw) - 2 * Math.PI * Math.round(Dr / (2 * Math.PI))) * Math.min(8 * Vr, 1) : Zr.yaw = zr, this.started = !0, Zr.seated = "perched" === nr && this.perchLocked, Zr.clip = null === (Wr = xr.clips) || void 0 === Wr ? void 0 : Wr[this.VZ(nr, xr)], Zr
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(rr) {
        return void 0 !== rr.trick && this.trickS < rr.trick.lengthS
      }
      stepTrick(rr, Wr, or) {
        var mr;
        this.trickS += or;
        const {
          trick: xr
        } = rr;
        xr && void 0 !== (null === (mr = rr.clips) || void 0 === mr ? void 0 : mr.trick) && Wr && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(xr)), this.untilTrickS -= or, this.untilTrickS <= 0 && !this.tricking(rr) && (this.trickS = 0, this.untilTrickS = this.trickGap(xr)))
      }
      trickGap(rr) {
        let {
          minGapS: Wr,
          maxGapS: or
        } = rr;
        return Wr + (or - Wr) * this.random()
      }
      VZ(rr, Wr) {
        return "perched" === rr ? this.perchLocked ? "perch" : "land" : this.tricking(Wr) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function gr(rr, Wr) {
      return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Wr)
    }

    function Xr(rr, Wr) {
      let or = Vr.e;
      for (const Vr of dr) {
        const dr = rr[Vr];
        if (void 0 === dr) continue;
        const Rr = (0, mr.d)(Zr[Vr], dr);
        void 0 !== Rr && Rr > or && !nr((0, mr.d)(xr.g[Vr], dr), Wr) && (or = Rr)
      }
      return (or - Vr.e) / 64
    }

    function nr(rr, Wr) {
      var or;
      const mr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== or ? or : [];
      return mr.length > 0 && mr.every((rr => {
        var or, mr;
        return null !== (or = null === (mr = rr.hideOnArmourPartsEquip) || void 0 === mr ? void 0 : mr.some(Wr)) && void 0 !== or && or
      }))
    }

    function Sr(rr, Wr, or, mr, xr) {
      const [Vr, Zr, dr] = or;
      rr[0] = Wr[0] + Vr * xr + dr * mr, rr[1] = Wr[1] + Zr, rr[2] = Wr[2] - Vr * mr + dr * xr
    }
  },
  42281: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Zr
    });
    var mr = or(7047);
    const xr = "particle-",
      Vr = new Set(mr.e);

    function Zr(rr) {
      return Vr.has(rr)
    }
  },
  11360: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      g: () => Rr,
      i: () => dr
    });
    or(25);
    var mr = or(2319),
      xr = or(1686),
      Vr = or(1667);
    const Zr = rr => {
        var Wr, or;
        return (0, Vr.k)() && null !== (Wr = null === (or = (0, xr.f)()) || void 0 === or ? void 0 : or.getGlyphForNoaAction(rr)) && void 0 !== Wr ? Wr : null
      },
      dr = "controllerGlyph:",
      Rr = rr => rr.startsWith(dr);
    Vr.d, mr.e, mr.d
  },
  43432: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      openCharacterPreview: () => OW
    });
    var mr = or(42513),
      xr = or(3030),
      Vr = or(682),
      Zr = or(40200),
      dr = or(2957),
      Rr = or(40212),
      gr = or(41195),
      Xr = or(41502),
      nr = or(42477),
      Sr = or(41790),
      Er = or(41660),
      Br = or(41782),
      Nr = or(41667),
      Ur = or(43386),
      zr = or(42486),
      Dr = or(43357),
      pr = or(42484),
      Kr = or(42596);
    or(5182), or(5187);
    new Set;
    or(20), or(6223), or(5294);
    or(113), or(103), or(37), or(949), or(751);

    function Lr() {
      return Promise.all([or.e(300), or.e(362), or.e(0)]).then((() => or(63793)))
    }
    var lr = or(42612),
      Qr = or(43437),
      Fr = or(43450),
      ar = or(42919);
    var Cr = or(5505),
      Ar = or(42804);
    const fr = [0, 1, 0];
    class wr {
      constructor(rr) {
        this.node = rr, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Wr of rr.getChildTransformNodes()) this.nodesByName.set(Wr.name, Wr), this.rests.set(Wr.name, (0, Ar.e)(Wr))
      }
      play(rr, Wr) {
        const or = this.clip(rr);
        or && (or.pose.pose(Wr), (0, Ar.o)(or.pose, or.nodes))
      }
      clip(rr) {
        let Wr = this.clips.get(rr);
        if (void 0 === Wr) {
          const or = (0, Ar.h)(rr, (rr => {
            var Wr;
            return null !== (Wr = this.rests.get(rr)) && void 0 !== Wr ? Wr : null
          }));
          Wr = or && {
            pose: or,
            nodes: or.boneNames.map((rr => this.nodesByName.get(rr)))
          }, this.clips.set(rr, Wr)
        }
        return Wr
      }
    }

    function Or(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Sr.l(rr[0] * Wr, rr[1] * Wr, rr[2] * Wr)
    }
    class kr {
      constructor(rr, Wr) {
        this.xx = rr, this.scale = Wr, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(rr) {
        var Wr;
        this.petName = rr, null === (Wr = this.shownPet) || void 0 === Wr || Wr.node.YF(!1), this.shownPet = null;
        const or = (0, lr.g)(rr);
        if (!or) return;
        let mr;
        try {
          mr = await this.petNode(or.model)
        } catch {
          return
        }
        this.petName === rr && (mr.node.YF(!0), this.shownPet = mr)
      }
      setAura(rr) {
        const Wr = (0, lr.d)(rr);
        return rr === this.auraName && Wr === this.auraTuning || (this.auraName = rr, this.auraTuning = Wr, this.auraDrawn = this.showAura(rr, Wr)), this.auraDrawn
      }
      async showAura(rr, Wr) {
        var or, mr, xr;
        const Vr = ++this.auraSeq;
        if (null === (or = this.aura) || void 0 === or || or.dispose(!1), this.aura = null, !Wr) return;
        const Zr = await async function() {
          return (await Lr()).createSceneParticleSystem
        }().catch((Wr => (console.error(`Couldn't load the preview's particles for ${rr}:`, Wr), null)));
        if (!Zr || Vr !== this.auraSeq) return;
        const {
          scale: dr
        } = this, {
          opts: Rr,
          half: gr
        } = (0, Fr.c)(Wr), Xr = Zr(this.xx, `aura|${rr}`, Rr.capacity), nr = this.particleTexture(Wr.particles.texture);
        Xr.texture = nr,
          function(rr, Wr) {
            var or;
            rr.blendMode = Wr.blendMode, rr.minLifeTime = Wr.minLifeTime, rr.maxLifeTime = Wr.maxLifeTime, rr.minSize = Wr.minSize, rr.maxSize = Wr.maxSize, rr.minEmitPower = Wr.minEmitPower, rr.maxEmitPower = Wr.maxEmitPower;
            const mr = null !== (or = Wr.gravity) && void 0 !== or ? or : [0, 0, 0];
            rr.gravity = new Sr.l(mr[0], mr[1], mr[2]);
            for (const xr of Wr.colorGradients) rr.addColorGradient(xr.timeFraction, (0, ar.h)(xr.minColor), xr.maxColor ? (0, ar.h)(xr.maxColor) : void 0)
          }(Xr, {
            ...Rr,
            minSize: Rr.minSize * dr,
            maxSize: Rr.maxSize * dr,
            minEmitPower: Rr.minEmitPower * dr,
            maxEmitPower: Rr.maxEmitPower * dr,
            gravity: Rr.gravity && [Rr.gravity[0] * dr, Rr.gravity[1] * dr, Rr.gravity[2] * dr]
          }), Xr.emitRate = Rr.emitRate, Xr.createBoxEmitter(Or(null !== (mr = Rr.dir1) && void 0 !== mr ? mr : fr), Or(null !== (xr = Rr.dir2) && void 0 !== xr ? xr : fr), Or(gr, -dr), Or(gr, dr));
        const [Er, Br, Nr] = Wr.offset;
        Xr.emitter = new Sr.l(Er * dr, (Br - 1) * dr, Nr * dr), Xr.start(), this.aura = Xr;
        const Ur = nr.mirror;
        Ur.isReady() || Ur.loadingError || await new Promise((Wr => {
          Ur.onLoadObservable.addOnce((() => {
            Wr()
          })), Ur.getInternalTexture().onErrorObservable.addOnce((or => {
            let {
              message: mr
            } = or;
            console.error(`Preview aura ${rr}'s texture failed to load: ${mr}`), Wr()
          }))
        }))
      }
      writePose(rr) {
        var Wr;
        if (!this.shownPet) return;
        const or = (0, lr.g)(this.petName),
          {
            scale: mr
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, or);
        const [xr, Vr, Zr] = or.followOffset, {
          node: dr
        } = this.shownPet;
        dr.position.set(xr * mr, (Vr + (0, Qr.k)(or, rr) - 1) * mr, Zr * mr), dr.rotation.y = or.yawOffset, dr.un.H0(or.scale * mr), null !== (Wr = or.clips) && void 0 !== Wr && Wr.fly && this.shownPet.play(or.clips.fly, rr)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(rr, Wr) {
        var or, mr, xr;
        const {
          node: Vr
        } = rr;
        Vr.position.H0(0), Vr.rotation.y = Wr.yawOffset, Vr.un.H0(1);
        const Zr = null !== (or = null === (mr = Wr.clips) || void 0 === mr ? void 0 : mr.perch) && void 0 !== or ? or : null === (xr = Wr.clips) || void 0 === xr ? void 0 : xr.fly;
        Zr && rr.play(Zr, 0);
        const {
          min: dr,
          max: Rr
        } = Vr.getHierarchyBoundingVectors(!0), gr = 2 * this.scale / (Rr.y - dr.y);
        Vr.un.H0(gr), Vr.position.set(-(dr.x + Rr.x) / 2 * gr, -(dr.y + Rr.y) / 2 * gr, -(dr.z + Rr.z) / 2 * gr)
      }
      petNode(rr) {
        let Wr = this.petNodes.get(rr);
        return Wr || (Wr = (0, Dr.g)(this.xx, rr, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Wr => {
          const or = new pr.b(`pet|${rr}`, this.xx);
          or.YF(!1);
          for (const rr of Wr.rootNodes) rr.parent = or, (0, Dr.i)(rr, !0);
          return new wr(or)
        }), (Wr => {
          throw this.petNodes.delete(rr), console.error(`Failed to load preview pet ${rr}:`, Wr), Wr
        })), this.petNodes.set(rr, Wr)), Wr
      }
      particleTexture(rr) {
        let Wr = this.particleTextures.get(rr);
        return Wr || (Wr = (0, Kr.i)(this.xx, (0, Cr.g)(rr)), this.particleTextures.set(rr, Wr)), Wr
      }
    }
    var hr = or(41794),
      cr = or(41805),
      br = or(41816);

    function Gr(rr) {
      const Wr = [],
        or = [],
        mr = [],
        xr = [],
        Vr = void 0 !== rr.width ? rr.width : void 0 !== rr.size ? rr.size : 1,
        Zr = void 0 !== rr.height ? rr.height : void 0 !== rr.size ? rr.size : 1,
        dr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || cr.c.DEFAULTSIDE,
        Rr = Vr / 2,
        gr = Zr / 2;
      or.push(-Rr, -gr, 0), mr.push(0, 0, -1), xr.push(0, br.c ? 1 : 0), or.push(Rr, -gr, 0), mr.push(0, 0, -1), xr.push(1, br.c ? 1 : 0), or.push(Rr, gr, 0), mr.push(0, 0, -1), xr.push(1, br.c ? 0 : 1), or.push(-Rr, gr, 0), mr.push(0, 0, -1), xr.push(0, br.c ? 0 : 1), Wr.push(0), Wr.push(1), Wr.push(2), Wr.push(0), Wr.push(2), Wr.push(3), cr.c._ComputeSides(dr, or, Wr, mr, xr, rr.frontUVs, rr.backUVs);
      const Xr = new cr.c;
      return Xr.indices = Wr, Xr.positions = or, Xr.normals = mr, Xr.uvs = xr, Xr
    }

    function tr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const mr = new hr.e(rr, or);
      Wr.sideOrientation = hr.e._GetDefaultSideOrientation(Wr.sideOrientation), mr._originalBuilderSideOrientation = Wr.sideOrientation;
      return Gr(Wr).applyToMesh(mr, Wr.updatable), Wr.sourcePlane && (mr.translate(Wr.sourcePlane.normal, -Wr.sourcePlane.d), mr.setDirection(Wr.sourcePlane.normal.scale(-1))), mr
    }
    let er = !1;
    er || (er = !0, cr.c.CreatePlane = Gr, hr.e.CreatePlane = (rr, Wr, or, mr, xr) => tr(rr, {
      size: Wr,
      width: Wr,
      height: Wr,
      sideOrientation: xr,
      updatable: mr
    }, or));
    var Ir = or(43422),
      vr = or(43411),
      Mr = or(39610),
      Jr = or(39619),
      qr = or(39682);
    or(1329), or(1383), or(2466), or(1657), or(440);
    new WeakMap;
    or(43061), or(43428);
    or(42585), or(1392), or(2330), or(5513), or(2298), or(11360);
    or(42281);
    or(39614), or(39624);
    Object.create(null), Object.create(null);
    const Hr = .2 / 64;
    class ur {
      constructor(rr, Wr) {
        this.scale = Wr, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Ir.b("previewNametag", this.canvas, rr, !1, Ur.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const or = new Nr.c("previewNametag", rr);
        or.diffuseTexture = this.texture, or.useAlphaFromDiffuseTexture = !0, or.emissiveColor = Br.d.White(), or.disableLighting = !0, this.plane = tr("previewNametag", {
          size: 1
        }, rr), this.plane.material = or, this.plane.billboardMode = vr.b.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.nH = !1, this.plane.YF(!1)
      }
      set(rr) {
        var Wr;
        if (rr !== this.shown) {
          if (this.shown = rr, null === (Wr = this.stopRedrawing) || void 0 === Wr || Wr.call(this), this.stopRedrawing = null, null === rr || void 0 === rr || !rr.name) return this.heightPx = 0, void this.plane.YF(!1);
          qr.m.untilLoadedFor(rr.name).then((() => {
            this.shown === rr && (this.draw(rr), this.stopRedrawing = (0, qr.j)((() => {
              this.draw(rr)
            })))
          }))
        }
      }
      update(rr, Wr) {
        if (0 === this.heightPx) return;
        const or = -this.scale,
          mr = 2.2 + Wr,
          xr = mr * this.scale + or,
          Vr = rr.position,
          Zr = Math.hypot(Vr.x, Vr.y - xr, Vr.z) / this.scale,
          dr = 2 * Zr * Math.tan(rr.fov / 2) * rr.pD().getAspectRatio(rr),
          Rr = Math.min(function(rr) {
            let Wr = 0;
            return rr > 5 && (Wr = .12 * Math.min(rr - 5, 15), rr > 20 && (Wr += .01 * (rr - 20))), 1.4 + Wr
          }(Zr), .9 * dr / (Hr * this.widthPx)),
          gr = Rr * Hr * this.heightPx;
        this.plane.position.set(0, or + (mr + .5 * gr - .05) * this.scale, 0);
        const Xr = Rr * Hr * this.scale;
        this.plane.un.set(Xr * this.widthPx, Xr * this.heightPx, 1)
      }
      draw(rr) {
        const Wr = (0, Mr.d)(this.canvas),
          or = (0, Jr.e)({
            name: rr.name,
            ranks: rr.ranks,
            colour: rr.nameColour,
            mesh: !0
          }, Wr, qr.v);
        if (null === or) return this.heightPx = 0, void this.plane.YF(!1);
        this.texture.scaleTo(Math.ceil(2 * or.width), Math.ceil(2 * or.height)), Wr.scale(2, 2), or.draw(Wr), this.texture.update(), this.widthPx = or.width, this.heightPx = or.height, this.plane.YF(!0)
      }
    }
    var Tr = or(128),
      Yr = or(43442);
    const sr = 2.2 - .05;
    class yr {
      constructor(rr, Wr, or) {
        this.camera = rr, this.scale = Wr, this.pitch = or, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(rr, Wr) {
        this.worn.set(rr, Wr), this.raise()
      }
      setFits(rr) {
        this.fits = rr, this.raise()
      }
      orbit(rr) {
        this.raiseTo(0), rr(), this.raise()
      }
      raise() {
        let rr = 0;
        for (const [or, mr] of this.worn) {
          var Wr;
          rr = Math.max(rr, null !== (Wr = (0, Tr.d)(Yr.c[or], mr)) && void 0 !== Wr ? Wr : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, rr / 64 + .1 - sr) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(rr) {
        const {
          fov: Wr
        } = this.camera, or = this.pitch, mr = rr => Math.cos(or) + Math.sin(or) * Math.tan(or - Math.PI / 2 + rr), xr = (rr - this.applied) / (mr(Wr / 2) - mr(-Wr / 2));
        this.camera.radius += xr, this.camera.target.y -= xr * mr(-Wr / 2), this.applied = rr
      }
    }
    var ir = or(43334);
    const Pr = (jr = 4, rW = ir.n, jr / (8 * rW));
    var jr, rW;
    class WW {
      constructor(rr, Wr) {
        this.animator = rr, this.attachments = Wr, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(rr) {
        rr !== this.walk && (this.release(), this.walk = rr, this.cycle = 0)
      }
      write(rr) {
        const {
          walk: Wr,
          animator: or
        } = this;
        null !== Wr && (or.isAnimationPlaying(Rr.g.Emote) ? this.release() : (this.cycle = (this.cycle + rr * Pr) % 1, Wr.bodyPose(or).apply(or, Wr.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Wr, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var oW = or(42941),
      mW = or(43349),
      xW = (or(43359), or(41844), or(43366), or(37486)),
      VW = or(39574),
      ZW = or(43456);
    let dW, RW, gW, XW, nW, SW, EW, BW, NW, UW, zW, DW, pW, KW;
    const LW = 8.33,
      lW = document.createElement("canvas");
    async function QW() {
      await new Promise((rr => {
        setTimeout((() => {
          rr()
        }), 100)
      }))
    }
    lW.classList.add("CharCustomisationPreviewCanvas");
    const FW = {};

    function aW(rr, Wr) {
      if (!XW) return;
      const Zr = (0, xr.f)();
      if (Zr.gM(!1), mr.c.Player.meshApi.updatePlayerCosmetic(Zr.ZH, EW, rr, Wr, !0), DW.wear(rr, Wr), "cape" === rr)
        if (Wr === Vr.f) nW.YF(!1);
        else {
          nW.YF(!0);
          nW.material.diffuseTexture = new Ur.c(or(43462)(`./cape_${Wr}.png`), nW.U_(), {
            invertY: !1,
            samplingMode: Ur.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== rr ? "pet" === rr ? FW.pet = UW.setPet(Wr) : "aura" === rr ? FW.aura = UW.setAura(Wr) : FW[rr] = NW.update(rr, Wr) : KW.set((0, oW.e)(Wr))
    }

    function CW(rr, Wr) {
      const [or, mr] = (0, VW.h)(rr, Wr, window.devicePixelRatio);
      dW.setSize(Math.max(or, Math.floor(rr)), Math.max(mr, Math.floor(Wr)))
    }
    let AW = 0;
    class fW {
      constructor(rr, Wr) {
        var or;
        this.framing = Wr, this.ready = pW, this.dev = {
          canvas: () => lW,
          captureFrame: rr => (0, ZW.b)((() => this.closed ? null : lW), (rr => {
            const Wr = gW.onAfterRenderObservable.addOnce(rr);
            return () => {
              gW.onAfterRenderObservable.remove(Wr)
            }
          }), rr),
          isolateHead(rr) {
            const Wr = SW.getNodeNames(EW);
            for (let or = 0; or < Wr.length; or++) "HeadMesh" !== Wr[or] && "__root__" !== Wr[or] && "TorsoNode" !== Wr[or] && SW.setNodeEnabled(EW, or, !1);
            if (rr) {
              const rr = SW.getNamedNode(EW, "HeadMesh");
              SW.setNodeDisableColorWrite(EW, rr, !0, (rr => {
                const Wr = new Nr.c(`${rr.name}_depthOnly`, rr.U_());
                return Wr.disableColorWrite = !0, Wr
              }))
            }
            SW.setPosition(EW, 0, -12, 0), zW.set(null), aW("pet", "pet_none"), aW("aura", "aura_none"), aW("walk", "walk_none")
          },
          fitOutfit: rr => {
            DW.setFits(rr && "player" === this.framing)
          },
          isolatePet() {
            const rr = SW.getNodeNames(EW).length;
            for (let Wr = 0; Wr < rr; Wr++) SW.setNodeEnabled(EW, Wr, !1);
            nW.YF(!1), aW("aura", "aura_none"), zW.set(null), UW.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (or = zW) || void 0 === or || or.set(null);
        const mr = rr.getBoundingClientRect();
        CW(mr.width, mr.height), AW++, dW.stopRenderLoop(), dW.runRenderLoop((() => {
          var rr, Wr, or, mr, xr;
          const Vr = dW.getDeltaTime();
          null === (rr = KW) || void 0 === rr || rr.write(Vr), null === (Wr = BW) || void 0 === Wr || Wr.render(Vr);
          const Zr = performance.now() / 1e3;
          null === (or = NW) || void 0 === or || or.writePoses(Zr), null === (mr = UW) || void 0 === mr || mr.writePose(Zr), null === (xr = zW) || void 0 === xr || xr.update(RW, DW.rise), gW.render()
        }))
      }
      isReady() {
        return !!XW
      }
      setCosmetic(rr, Wr) {
        aW(rr, Wr)
      }
      setArmour(rr) {}
      setParked(rr) {}
      setStill(rr) {}
      setNametag(rr) {
        var Wr;
        null === (Wr = zW) || void 0 === Wr || Wr.set(rr)
      }
      playEmote(rr) {
        if (!BW) return;
        if (!rr) return void BW.stopAnimation(Rr.g.Emote);
        const Wr = (0, Zr.e)((0, dr.g)(rr).animation);
        BW.startAnimation(Wr, Rr.g.Emote, 0, dr.b)
      }
      async untilDrawn(rr) {
        if (await QW(), "cape" === rr && nW) {
          const rr = nW.material,
            Wr = null === rr || void 0 === rr ? void 0 : rr.diffuseTexture;
          Wr && !Wr.isReady() && (await new Promise((rr => {
            Wr.onLoadObservable.addOnce((() => {
              rr()
            }))
          })), await QW())
        }
        FW[rr] && (await FW[rr], await QW()), await gW.whenReadyAsync(), await new Promise((rr => {
          gW.onAfterRenderObservable.addOnce((() => {
            rr()
          }))
        }))
      }
      setOrbit(rr) {
        wW(rr)
      }
      resetCamera() {
        RW.inertialAlphaOffset = 0, RW.inertialBetaOffset = 0, RW.inertialRadiusOffset = 0, DW.setFits("player" === this.framing), wW(xW.c[this.framing])
      }
      resize(rr, Wr) {
        CW(rr, Wr)
      }
      close() {
        var rr;
        this.closed || (this.closed = !0, AW--, 0 === AW && (dW.stopRenderLoop(), null === (rr = zW) || void 0 === rr || rr.set(null)))
      }
    }

    function wW(rr) {
      let {
        yaw: Wr,
        pitch: or,
        radius: mr,
        target: xr
      } = rr;
      DW.orbit((() => {
        RW.alpha = Wr, RW.beta = or, mr && (RW.radius = mr), xr && RW.target.set(xr[0], xr[1], xr[2])
      }))
    }

    function OW(rr, Wr) {
      return rr.appendChild(lW), dW || function() {
        dW = new gr.e(lW, !0, {
          preserveDrawingBuffer: !0
        });
        const rr = (0, xr.f)();
        dW.K4 = rr.Yn.engine.K4, gW = new Xr.e(dW), gW.clearColor = new Br.f(0, 0, 0, 0), gW.ambientColor = new Br.d(1, 1, 1), RW = new nr.b("XE", 0, 0, 1, Sr.l.Zero(), gW), RW.attachControl(lW, !0), RW.panningSensibility = 0, DW = new yr(RW, LW, xW.c.player.pitch), pW = (0, mr.l)("Player", gW, !0).then((Wr => {
          XW = Wr.meshApi, nW = Wr.capeMesh, SW = rr.Yn.o4, EW = (0, mr.e)("Player", LW, !0, !0), SW.setPosition(EW, 0, -LW, 0);
          const or = SW.getNamedNode(EW, "BodyMesh");
          SW.attachTransformNode(nW, EW, or), SW.set(EW, "aOpacity", 1), SW.h_(EW, "aOpacity", 1), NW = new Dr.d(gW, SW, EW), UW = new kr(gW, LW), zW = new ur(gW, LW), BW = new zr.b, BW.oE = rr, BW.thinInstMgr = SW, BW.u6 = EW, BW.O4 = SW.RH(EW, 0), BW.modelLifeformType = "Player", BW.nodeNameAliases = (0, mW.c)("Player").nodeNameAliases, KW = new WW(BW, NW);
          const xr = nW.p_().boundingBox;
          nW.position.y = ((24 - xr.maximum.y + xr.minimum.y) / 2 - 1 / 32) / LW, nW.position.z = -1 / LW, nW.rotationQuaternion = null;
          const Vr = Math.PI / 18,
            Zr = xr.maximum.y / LW;
          nW.rotation.x = Vr;
          const dr = Math.cos(Vr),
            Rr = Math.sin(Vr);
          nW.position.y += Zr * (1 - dr) + 0 * Rr, nW.position.z -= Zr * Rr + 0 * (1 - dr);
          const gr = new Nr.c("capeMaterial", nW.U_());
          nW.material = gr;
          const Xr = new Br.d(1, 1, 1);
          gr.diffuseColor = new Br.d, gr.specularColor = new Br.d, gr.emissiveColor = new Br.d, gr.ambientColor = new Br.d, Xr.scaleToRef(.43, gr.diffuseColor), Xr.scaleToRef(1.75, gr.ambientColor), gr.freeze();
          const nr = new Er.c("light", new Sr.l(-.1, 1, -.3), gW);
          nr.diffuse = new Br.d(1, 1, 1), nr.specular = new Br.d(1, 1, 1), nr.groundColor = new Br.d(.5, .5, .5)
        }))
      }(), new fW(rr, Wr)
    }
  },
  39610: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
      const mr = document.createElement("canvas");
      return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
    }

    function xr(rr, Wr) {
      return rr.getContext("2d", Wr)
    }
    or.d(Wr, {
      d: () => xr,
      e: () => mr
    })
  },
  43456: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      return new Promise((mr => {
        const xr = setTimeout((() => {
            Vr(), mr(null)
          }), or),
          Vr = Wr((() => {
            clearTimeout(xr);
            const Wr = rr();
            mr(null === Wr ? null : function(rr) {
              if (0 === rr.width || 0 === rr.height) return null;
              const Wr = document.createElement("canvas");
              Wr.width = rr.width, Wr.height = rr.height;
              const or = Wr.getContext("2d");
              return or ? (or.drawImage(rr, 0, 0), Wr) : null
            }(Wr))
          }))
      }))
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  39574: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => Vr
    });
    const mr = 4e5,
      xr = 2;

    function Vr(rr, Wr, or) {
      let [Vr, Zr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Wr], dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr, Rr = Math.min(Number.isFinite(or) && or > 0 ? or : 1, xr);
      const gr = Math.max(0, Vr, rr) * Math.max(0, Zr, Wr) * Rr * Rr;
      return gr > dr && (Rr *= Math.sqrt(dr / gr)), [Math.max(1, Math.floor(Math.max(0, rr) * Rr)), Math.max(1, Math.floor(Math.max(0, Wr) * Rr))]
    }
  },
  39689: (rr, Wr, or) => {
    function mr() {
      return or(39691)
    }

    function xr() {
      return or(39699)
    }

    function Vr(rr) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
    }
    or.d(Wr, {
      c: () => Vr,
      d: () => mr,
      g: () => xr
    })
  },
  39691: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39699: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);