export const id = 203;
export const ids = [203];
export const modules = {
  43352: (TT, wT, NT) => {
    var dT = {
      "./cape_cow_cream.png": 30456,
      "./cape_cow_normal.png": 30459,
      "./cape_creator_level1.png": 30467,
      "./cape_creator_level2.png": 30476,
      "./cape_creator_level3.png": 30479,
      "./cape_gift.png": 30485,
      "./cape_none.png": 30489,
      "./cape_pig.png": 30497,
      "./cape_sheep.png": 30506,
      "./cape_super.png": 30515,
      "./cape_super_inverted.png": 30519,
      "./cape_youtuber.png": 30521
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 43352
  },
  43344: (TT, wT, NT) => {
    function dT(TT) {
      return void 0 === TT ? void 0 : [TT[0], TT[1], TT[2]]
    }

    function yT(TT) {
      const wT = TT.particles;
      return {
        opts: {
          texture: wT.texture,
          capacity: wT.capacity,
          minLifeTime: wT.minLifeTime,
          maxLifeTime: wT.maxLifeTime,
          minSize: wT.minSize,
          maxSize: wT.maxSize,
          minEmitPower: wT.minEmitPower,
          maxEmitPower: wT.maxEmitPower,
          emitRate: wT.emitRate,
          gravity: dT(wT.gravity),
          dir1: dT(wT.dir1),
          dir2: dT(wT.dir2),
          colorGradients: wT.colorGradients,
          blendMode: wT.blendMode
        },
        half: [wT.width / 2, wT.height / 2, wT.depth / 2]
      }
    }
    NT.d(wT, {
      d: () => yT
    })
  },
  43338: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      f: () => dT
    });
    const dT = 130,
      yT = {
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
  43335: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => VT,
      j: () => oT,
      l: () => mT
    });
    var dT = NT(147),
      yT = NT(3126),
      rT = NT(43338);
    const xT = {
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
      YT = ["hat", "head"];
    class GT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = TT, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.VR = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(TT) {
        var wT;
        const {
          feet: NT,
          heading: dT,
          tuning: yT
        } = TT, rT = Math.min(Math.max(TT.dt, 0), .1), {
          pose: xT,
          VR: YT,
          target: GT
        } = this;
        if (this.started && rT > 0) {
          const TT = Math.hypot(NT[0] - this.lastFeet[0], NT[1] - this.lastFeet[1], NT[2] - this.lastFeet[2]);
          this.speed += (TT / rT - this.speed) * Math.min(rT / .15, 1)
        }
        this.lastFeet[0] = NT[0], this.lastFeet[1] = NT[1], this.lastFeet[2] = NT[2];
        const VT = this.speed > .3;
        this.stillS = VT ? 0 : this.stillS + rT;
        const hT = this.stillS >= .6 && !this.tricking(yT) ? "perched" : "flying";
        "flying" === hT && "perched" === xT.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += rT, this.stepTrick(yT, "flying" === hT && VT && this.sinceTakeOffS >= .4, rT), xT.mode = hT, xT.moving = VT;
        const WT = Math.sin(dT),
          BT = Math.cos(dT);
        "perched" === hT ? (mT(GT, NT, yT.perchOffset, WT, BT), GT[1] += TT.headTopY - NT[1]) : (mT(GT, NT, yT.followOffset, WT, BT), GT[1] += oT(yT, TT.timeS));
        const {
          pos: FT
        } = xT, RT = Math.hypot(GT[0] - FT[0], GT[1] - FT[1], GT[2] - FT[2]);
        if (!this.started || RT > 8 || "perched" === hT && (this.perchLocked || RT < .05)) this.perchLocked = this.started && "perched" === hT, FT[0] = GT[0], FT[1] = GT[1], FT[2] = GT[2], YT[0] = YT[1] = YT[2] = 0;
        else {
          const TT = yT.followStiffness;
          for (let wT = 0; wT < 3; wT++) YT[wT] += (TT * TT * (GT[wT] - FT[wT]) - 2 * TT * YT[wT]) * rT, FT[wT] += YT[wT] * rT
        }
        const ST = dT + yT.yawOffset;
        var AT;
        return this.started ? xT.yaw += ((AT = ST - xT.yaw) - 2 * Math.PI * Math.round(AT / (2 * Math.PI))) * Math.min(8 * rT, 1) : xT.yaw = ST, this.started = !0, xT.seated = "perched" === hT && this.perchLocked, xT.clip = null === (wT = yT.clips) || void 0 === wT ? void 0 : wT[this.ey(hT, yT)], xT
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(TT) {
        return void 0 !== TT.trick && this.trickS < TT.trick.lengthS
      }
      stepTrick(TT, wT, NT) {
        var dT;
        this.trickS += NT;
        const {
          trick: yT
        } = TT;
        yT && void 0 !== (null === (dT = TT.clips) || void 0 === dT ? void 0 : dT.trick) && wT && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(yT)), this.untilTrickS -= NT, this.untilTrickS <= 0 && !this.tricking(TT) && (this.trickS = 0, this.untilTrickS = this.trickGap(yT)))
      }
      trickGap(TT) {
        let {
          minGapS: wT,
          maxGapS: NT
        } = TT;
        return wT + (NT - wT) * this.random()
      }
      ey(TT, wT) {
        return "perched" === TT ? this.perchLocked ? "perch" : "land" : this.tricking(wT) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function oT(TT, wT) {
      return TT.bobAmplitude * Math.sin(2 * Math.PI * TT.bobHz * wT)
    }

    function VT(TT, wT) {
      let NT = rT.f;
      for (const rT of YT) {
        const YT = TT[rT];
        if (void 0 === YT) continue;
        const GT = (0, dT.b)(xT[rT], YT);
        void 0 !== GT && GT > NT && !hT((0, dT.b)(yT.e[rT], YT), wT) && (NT = GT)
      }
      return (NT - rT.f) / 64
    }

    function hT(TT, wT) {
      var NT;
      const dT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.attachments) && void 0 !== NT ? NT : [];
      return dT.length > 0 && dT.every((TT => {
        var NT, dT;
        return null !== (NT = null === (dT = TT.hideOnArmourPartsEquip) || void 0 === dT ? void 0 : dT.some(wT)) && void 0 !== NT && NT
      }))
    }

    function mT(TT, wT, NT, dT, yT) {
      const [rT, xT, YT] = NT;
      TT[0] = wT[0] + rT * yT + YT * dT, TT[1] = wT[1] + xT, TT[2] = wT[2] - rT * dT + YT * yT
    }
  },
  42215: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT,
      e: () => xT
    });
    var dT = NT(7281);
    const yT = "particle-",
      rT = new Set(dT.c);

    function xT(TT) {
      return rT.has(TT)
    }
  },
  11546: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => GT,
      e: () => YT
    });
    NT(32);
    var dT = NT(2490),
      yT = NT(1793),
      rT = NT(1777);
    const xT = TT => {
        var wT, NT;
        return (0, rT.j)() && null !== (wT = null === (NT = (0, yT.e)()) || void 0 === NT ? void 0 : NT.getGlyphForNoaAction(TT)) && void 0 !== wT ? wT : null
      },
      YT = "controllerGlyph:",
      GT = TT => TT.startsWith(YT);
    rT.c, dT.g, dT.c
  },
  43332: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      openCharacterPreview: () => Lw
    });
    var dT = NT(42464),
      yT = NT(3200),
      rT = NT(706),
      xT = NT(40161),
      YT = NT(3131),
      GT = NT(40173),
      oT = NT(41129),
      VT = NT(41395),
      hT = NT(42400),
      mT = NT(41699),
      WT = NT(41576),
      BT = NT(41695),
      FT = NT(41588),
      RT = NT(43287),
      ST = NT(42423),
      AT = NT(43265),
      DT = NT(42414),
      MT = NT(42559);
    NT(5351), NT(5355);
    new Set;
    NT(26), NT(6432), NT(5499);
    NT(129), NT(120), NT(46), NT(991), NT(774);

    function uT() {
      return Promise.all([NT.e(314), NT.e(376), NT.e(0)]).then((() => NT(63996)))
    }
    var fT = NT(42568),
      kT = NT(43335),
      XT = NT(43344),
      UT = NT(42850);
    var lT = NT(5698),
      bT = NT(42745);
    const gT = [0, 1, 0];
    class eT {
      constructor(TT) {
        this.node = TT, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const wT of TT.getChildTransformNodes()) this.nodesByName.set(wT.name, wT), this.rests.set(wT.name, (0, bT.f)(wT))
      }
      play(TT, wT) {
        const NT = this.clip(TT);
        NT && (NT.pose.pose(wT), (0, bT.l)(NT.pose, NT.nodes))
      }
      clip(TT) {
        let wT = this.clips.get(TT);
        if (void 0 === wT) {
          const NT = (0, bT.j)(TT, (TT => {
            var wT;
            return null !== (wT = this.rests.get(TT)) && void 0 !== wT ? wT : null
          }));
          wT = NT && {
            pose: NT,
            nodes: NT.boneNames.map((TT => this.nodesByName.get(TT)))
          }, this.clips.set(TT, wT)
        }
        return wT
      }
    }

    function LT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new mT.m(TT[0] * wT, TT[1] * wT, TT[2] * wT)
    }
    class ET {
      constructor(TT, wT) {
        this.AN = TT, this.scale = wT, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(TT) {
        var wT;
        this.petName = TT, null === (wT = this.shownPet) || void 0 === wT || wT.node.PU(!1), this.shownPet = null;
        const NT = (0, fT.g)(TT);
        if (!NT) return;
        let dT;
        try {
          dT = await this.petNode(NT.model)
        } catch {
          return
        }
        this.petName === TT && (dT.node.PU(!0), this.shownPet = dT)
      }
      setAura(TT) {
        const wT = (0, fT.e)(TT);
        return TT === this.auraName && wT === this.auraTuning || (this.auraName = TT, this.auraTuning = wT, this.auraDrawn = this.showAura(TT, wT)), this.auraDrawn
      }
      async showAura(TT, wT) {
        var NT, dT, yT;
        const rT = ++this.auraSeq;
        if (null === (NT = this.aura) || void 0 === NT || NT.dispose(!1), this.aura = null, !wT) return;
        const xT = await async function() {
          return (await uT()).createSceneParticleSystem
        }().catch((wT => (console.error(`Couldn't load the preview's particles for ${TT}:`, wT), null)));
        if (!xT || rT !== this.auraSeq) return;
        const {
          scale: YT
        } = this, {
          opts: GT,
          half: oT
        } = (0, XT.d)(wT), VT = xT(this.AN, `aura|${TT}`, GT.capacity), hT = this.particleTexture(wT.particles.texture);
        VT.texture = hT,
          function(TT, wT) {
            var NT;
            TT.blendMode = wT.blendMode, TT.minLifeTime = wT.minLifeTime, TT.maxLifeTime = wT.maxLifeTime, TT.minSize = wT.minSize, TT.maxSize = wT.maxSize, TT.minEmitPower = wT.minEmitPower, TT.maxEmitPower = wT.maxEmitPower;
            const dT = null !== (NT = wT.gravity) && void 0 !== NT ? NT : [0, 0, 0];
            TT.gravity = new mT.m(dT[0], dT[1], dT[2]);
            for (const yT of wT.colorGradients) TT.addColorGradient(yT.timeFraction, (0, UT.j)(yT.minColor), yT.maxColor ? (0, UT.j)(yT.maxColor) : void 0)
          }(VT, {
            ...GT,
            minSize: GT.minSize * YT,
            maxSize: GT.maxSize * YT,
            minEmitPower: GT.minEmitPower * YT,
            maxEmitPower: GT.maxEmitPower * YT,
            gravity: GT.gravity && [GT.gravity[0] * YT, GT.gravity[1] * YT, GT.gravity[2] * YT]
          }), VT.emitRate = GT.emitRate, VT.createBoxEmitter(LT(null !== (dT = GT.dir1) && void 0 !== dT ? dT : gT), LT(null !== (yT = GT.dir2) && void 0 !== yT ? yT : gT), LT(oT, -YT), LT(oT, YT));
        const [WT, BT, FT] = wT.offset;
        VT.emitter = new mT.m(WT * YT, (BT - 1) * YT, FT * YT), VT.start(), this.aura = VT;
        const RT = hT.mirror;
        RT.isReady() || RT.loadingError || await new Promise((wT => {
          RT.onLoadObservable.addOnce((() => {
            wT()
          })), RT.getInternalTexture().onErrorObservable.addOnce((NT => {
            let {
              message: dT
            } = NT;
            console.error(`Preview aura ${TT}'s texture failed to load: ${dT}`), wT()
          }))
        }))
      }
      writePose(TT) {
        var wT;
        if (!this.shownPet) return;
        const NT = (0, fT.g)(this.petName),
          {
            scale: dT
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, NT);
        const [yT, rT, xT] = NT.followOffset, {
          node: YT
        } = this.shownPet;
        YT.position.set(yT * dT, (rT + (0, kT.j)(NT, TT) - 1) * dT, xT * dT), YT.rotation.y = NT.yawOffset, YT.Ih.I3(NT.scale * dT), null !== (wT = NT.clips) && void 0 !== wT && wT.fly && this.shownPet.play(NT.clips.fly, TT)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(TT, wT) {
        var NT, dT, yT;
        const {
          node: rT
        } = TT;
        rT.position.I3(0), rT.rotation.y = wT.yawOffset, rT.Ih.I3(1);
        const xT = null !== (NT = null === (dT = wT.clips) || void 0 === dT ? void 0 : dT.perch) && void 0 !== NT ? NT : null === (yT = wT.clips) || void 0 === yT ? void 0 : yT.fly;
        xT && TT.play(xT, 0);
        const {
          min: YT,
          max: GT
        } = rT.getHierarchyBoundingVectors(!0), oT = 2 * this.scale / (GT.y - YT.y);
        rT.Ih.I3(oT), rT.position.set(-(YT.x + GT.x) / 2 * oT, -(YT.y + GT.y) / 2 * oT, -(YT.z + GT.z) / 2 * oT)
      }
      petNode(TT) {
        let wT = this.petNodes.get(TT);
        return wT || (wT = (0, AT.e)(this.AN, TT, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((wT => {
          const NT = new DT.e(`pet|${TT}`, this.AN);
          NT.PU(!1);
          for (const TT of wT.rootNodes) TT.parent = NT, (0, AT.k)(TT, !0);
          return new eT(NT)
        }), (wT => {
          throw this.petNodes.delete(TT), console.error(`Failed to load preview pet ${TT}:`, wT), wT
        })), this.petNodes.set(TT, wT)), wT
      }
      particleTexture(TT) {
        let wT = this.particleTextures.get(TT);
        return wT || (wT = (0, MT.f)(this.AN, (0, lT.g)(TT)), this.particleTextures.set(TT, wT)), wT
      }
    }
    var iT = NT(41708),
      cT = NT(41720),
      KT = NT(41736);

    function jT(TT) {
      const wT = [],
        NT = [],
        dT = [],
        yT = [],
        rT = void 0 !== TT.width ? TT.width : void 0 !== TT.size ? TT.size : 1,
        xT = void 0 !== TT.height ? TT.height : void 0 !== TT.size ? TT.size : 1,
        YT = 0 === TT.sideOrientation ? 0 : TT.sideOrientation || cT.c.DEFAULTSIDE,
        GT = rT / 2,
        oT = xT / 2;
      NT.push(-GT, -oT, 0), dT.push(0, 0, -1), yT.push(0, KT.c ? 1 : 0), NT.push(GT, -oT, 0), dT.push(0, 0, -1), yT.push(1, KT.c ? 1 : 0), NT.push(GT, oT, 0), dT.push(0, 0, -1), yT.push(1, KT.c ? 0 : 1), NT.push(-GT, oT, 0), dT.push(0, 0, -1), yT.push(0, KT.c ? 0 : 1), wT.push(0), wT.push(1), wT.push(2), wT.push(0), wT.push(2), wT.push(3), cT.c._ComputeSides(YT, NT, wT, dT, yT, TT.frontUVs, TT.backUVs);
      const VT = new cT.c;
      return VT.indices = wT, VT.positions = NT, VT.normals = dT, VT.uvs = yT, VT
    }

    function PT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dT = new iT.e(TT, NT);
      wT.sideOrientation = iT.e._GetDefaultSideOrientation(wT.sideOrientation), dT._originalBuilderSideOrientation = wT.sideOrientation;
      return jT(wT).applyToMesh(dT, wT.updatable), wT.sourcePlane && (dT.translate(wT.sourcePlane.normal, -wT.sourcePlane.d), dT.setDirection(wT.sourcePlane.normal.scale(-1))), dT
    }
    let qT = !1;
    qT || (qT = !0, cT.c.CreatePlane = jT, iT.e.CreatePlane = (TT, wT, NT, dT, yT) => PT(TT, {
      size: wT,
      width: wT,
      height: wT,
      sideOrientation: yT,
      updatable: dT
    }, NT));
    var zT = NT(43320),
      sT = NT(43307),
      aT = NT(39625),
      pT = NT(39638),
      nT = NT(39695);
    NT(1414), NT(1475), NT(2653), NT(1770), NT(443);
    new WeakMap;
    NT(42986), NT(43325);
    NT(42538), NT(1487), NT(2499), NT(5705), NT(2466), NT(11546);
    NT(42215);
    NT(39635), NT(39641);
    Object.create(null), Object.create(null);
    const vT = .2 / 64;
    class JT {
      constructor(TT, wT) {
        this.scale = wT, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new zT.c("previewNametag", this.canvas, TT, !1, RT.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const NT = new FT.d("previewNametag", TT);
        NT.diffuseTexture = this.texture, NT.useAlphaFromDiffuseTexture = !0, NT.emissiveColor = BT.e.White(), NT.disableLighting = !0, this.plane = PT("previewNametag", {
          size: 1
        }, TT), this.plane.material = NT, this.plane.billboardMode = sT.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.WH = !1, this.plane.PU(!1)
      }
      set(TT) {
        var wT;
        if (TT !== this.shown) {
          if (this.shown = TT, null === (wT = this.stopRedrawing) || void 0 === wT || wT.call(this), this.stopRedrawing = null, null === TT || void 0 === TT || !TT.name) return this.heightPx = 0, void this.plane.PU(!1);
          nT.i.untilLoadedFor(TT.name).then((() => {
            this.shown === TT && (this.draw(TT), this.stopRedrawing = (0, nT.g)((() => {
              this.draw(TT)
            })))
          }))
        }
      }
      update(TT, wT) {
        if (0 === this.heightPx) return;
        const NT = -this.scale,
          dT = 2.2 + wT,
          yT = dT * this.scale + NT,
          rT = TT.position,
          xT = Math.hypot(rT.x, rT.y - yT, rT.z) / this.scale,
          YT = 2 * xT * Math.tan(TT.fov / 2) * TT.bS().getAspectRatio(TT),
          GT = Math.min(function(TT) {
            let wT = 0;
            return TT > 5 && (wT = .12 * Math.min(TT - 5, 15), TT > 20 && (wT += .01 * (TT - 20))), 1.4 + wT
          }(xT), .9 * YT / (vT * this.widthPx)),
          oT = GT * vT * this.heightPx;
        this.plane.position.set(0, NT + (dT + .5 * oT - .05) * this.scale, 0);
        const VT = GT * vT * this.scale;
        this.plane.Ih.set(VT * this.widthPx, VT * this.heightPx, 1)
      }
      draw(TT) {
        const wT = (0, aT.b)(this.canvas),
          NT = (0, pT.b)({
            name: TT.name,
            ranks: TT.ranks,
            colour: TT.nameColour,
            mesh: !0
          }, wT, nT.p);
        if (null === NT) return this.heightPx = 0, void this.plane.PU(!1);
        this.texture.scaleTo(Math.ceil(2 * NT.width), Math.ceil(2 * NT.height)), wT.scale(2, 2), NT.draw(wT), this.texture.update(), this.widthPx = NT.width, this.heightPx = NT.height, this.plane.PU(!0)
      }
    }
    var OT = NT(147),
      CT = NT(43338);
    const ZT = 2.2 - .05;
    class IT {
      constructor(TT, wT, NT) {
        this.camera = TT, this.scale = wT, this.pitch = NT, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(TT, wT) {
        this.worn.set(TT, wT), this.raise()
      }
      setFits(TT) {
        this.fits = TT, this.raise()
      }
      orbit(TT) {
        this.raiseTo(0), TT(), this.raise()
      }
      raise() {
        let TT = 0;
        for (const [NT, dT] of this.worn) {
          var wT;
          TT = Math.max(TT, null !== (wT = (0, OT.b)(CT.d[NT], dT)) && void 0 !== wT ? wT : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, TT / 64 + .1 - ZT) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(TT) {
        const {
          fov: wT
        } = this.camera, NT = this.pitch, dT = TT => Math.cos(NT) + Math.sin(NT) * Math.tan(NT - Math.PI / 2 + TT), yT = (TT - this.applied) / (dT(wT / 2) - dT(-wT / 2));
        this.camera.radius += yT, this.camera.target.y -= yT * dT(-wT / 2), this.applied = TT
      }
    }
    var tT = NT(43244);
    const QT = (HT = 4, Tw = tT.k, HT / (8 * Tw));
    var HT, Tw;
    class ww {
      constructor(TT, wT) {
        this.animator = TT, this.attachments = wT, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(TT) {
        TT !== this.walk && (this.release(), this.walk = TT, this.cycle = 0)
      }
      write(TT) {
        const {
          walk: wT,
          animator: NT
        } = this;
        null !== wT && (NT.isAnimationPlaying(GT.i.Emote) ? this.release() : (this.cycle = (this.cycle + TT * QT) % 1, wT.bodyPose(NT).apply(NT, wT.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(wT, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Nw = NT(42876),
      dw = NT(43257),
      yw = (NT(43267), NT(41753), NT(43270), NT(37431)),
      rw = NT(39589),
      xw = NT(43348);
    let Yw, Gw, ow, Vw, hw, mw, Ww, Bw, Fw, Rw, Sw, Aw, Dw, Mw;
    const uw = 8.33,
      fw = document.createElement("canvas");
    async function kw() {
      await new Promise((TT => {
        setTimeout((() => {
          TT()
        }), 100)
      }))
    }
    fw.classList.add("CharCustomisationPreviewCanvas");
    const Xw = {};

    function Uw(TT, wT) {
      if (!Vw) return;
      const xT = (0, yT.e)();
      if (xT.gJ(!1), dT.d.Player.meshApi.updatePlayerCosmetic(xT.wZ, Ww, TT, wT, !0), Aw.wear(TT, wT), "cape" === TT)
        if (wT === rT.f) hw.PU(!1);
        else {
          hw.PU(!0);
          hw.material.diffuseTexture = new RT.b(NT(43352)(`./cape_${wT}.png`), hw.dTT(), {
            invertY: !1,
            samplingMode: RT.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== TT ? "pet" === TT ? Xw.pet = Rw.setPet(wT) : "aura" === TT ? Xw.aura = Rw.setAura(wT) : Xw[TT] = Fw.update(TT, wT) : Mw.set((0, Nw.e)(wT))
    }

    function lw(TT, wT) {
      const [NT, dT] = (0, rw.f)(TT, wT, window.devicePixelRatio);
      Yw.setSize(Math.max(NT, Math.floor(TT)), Math.max(dT, Math.floor(wT)))
    }
    let bw = 0;
    class gw {
      constructor(TT, wT) {
        var NT;
        this.framing = wT, this.ready = Dw, this.dev = {
          canvas: () => fw,
          captureFrame: TT => (0, xw.c)((() => this.closed ? null : fw), (TT => {
            const wT = ow.onAfterRenderObservable.addOnce(TT);
            return () => {
              ow.onAfterRenderObservable.remove(wT)
            }
          }), TT),
          isolateHead(TT) {
            const wT = mw.getNodeNames(Ww);
            for (let NT = 0; NT < wT.length; NT++) "HeadMesh" !== wT[NT] && "__root__" !== wT[NT] && "TorsoNode" !== wT[NT] && mw.setNodeEnabled(Ww, NT, !1);
            if (TT) {
              const TT = mw.getNamedNode(Ww, "HeadMesh");
              mw.setNodeDisableColorWrite(Ww, TT, !0, (TT => {
                const wT = new FT.d(`${TT.name}_depthOnly`, TT.dTT());
                return wT.disableColorWrite = !0, wT
              }))
            }
            mw.setPosition(Ww, 0, -12, 0), Sw.set(null), Uw("pet", "pet_none"), Uw("aura", "aura_none"), Uw("walk", "walk_none")
          },
          fitOutfit: TT => {
            Aw.setFits(TT && "player" === this.framing)
          },
          isolatePet() {
            const TT = mw.getNodeNames(Ww).length;
            for (let wT = 0; wT < TT; wT++) mw.setNodeEnabled(Ww, wT, !1);
            hw.PU(!1), Uw("aura", "aura_none"), Sw.set(null), Rw.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (NT = Sw) || void 0 === NT || NT.set(null);
        const dT = TT.getBoundingClientRect();
        lw(dT.width, dT.height), bw++, Yw.stopRenderLoop(), Yw.runRenderLoop((() => {
          var TT, wT, NT, dT, yT;
          const rT = Yw.getDeltaTime();
          null === (TT = Mw) || void 0 === TT || TT.write(rT), null === (wT = Bw) || void 0 === wT || wT.render(rT);
          const xT = performance.now() / 1e3;
          null === (NT = Fw) || void 0 === NT || NT.writePoses(xT), null === (dT = Rw) || void 0 === dT || dT.writePose(xT), null === (yT = Sw) || void 0 === yT || yT.update(Gw, Aw.rise), ow.render()
        }))
      }
      isReady() {
        return !!Vw
      }
      setCosmetic(TT, wT) {
        Uw(TT, wT)
      }
      setArmour(TT) {}
      setParked(TT) {}
      setStill(TT) {}
      setNametag(TT) {
        var wT;
        null === (wT = Sw) || void 0 === wT || wT.set(TT)
      }
      playEmote(TT) {
        if (!Bw) return;
        if (!TT) return void Bw.stopAnimation(GT.i.Emote);
        const wT = (0, xT.e)((0, YT.j)(TT).animation);
        Bw.startAnimation(wT, GT.i.Emote, 0, YT.d)
      }
      async untilDrawn(TT) {
        if (await kw(), "cape" === TT && hw) {
          const TT = hw.material,
            wT = null === TT || void 0 === TT ? void 0 : TT.diffuseTexture;
          wT && !wT.isReady() && (await new Promise((TT => {
            wT.onLoadObservable.addOnce((() => {
              TT()
            }))
          })), await kw())
        }
        Xw[TT] && (await Xw[TT], await kw()), await ow.whenReadyAsync(), await new Promise((TT => {
          ow.onAfterRenderObservable.addOnce((() => {
            TT()
          }))
        }))
      }
      setOrbit(TT) {
        ew(TT)
      }
      resetCamera() {
        Gw.inertialAlphaOffset = 0, Gw.inertialBetaOffset = 0, Gw.inertialRadiusOffset = 0, Aw.setFits("player" === this.framing), ew(yw.c[this.framing])
      }
      resize(TT, wT) {
        lw(TT, wT)
      }
      close() {
        var TT;
        this.closed || (this.closed = !0, bw--, 0 === bw && (Yw.stopRenderLoop(), null === (TT = Sw) || void 0 === TT || TT.set(null)))
      }
    }

    function ew(TT) {
      let {
        yaw: wT,
        pitch: NT,
        radius: dT,
        target: yT
      } = TT;
      Aw.orbit((() => {
        Gw.alpha = wT, Gw.beta = NT, dT && (Gw.radius = dT), yT && Gw.target.set(yT[0], yT[1], yT[2])
      }))
    }

    function Lw(TT, wT) {
      return TT.appendChild(fw), Yw || function() {
        Yw = new oT.d(fw, !0, {
          preserveDrawingBuffer: !0
        });
        const TT = (0, yT.e)();
        Yw.J9 = TT.Hh.engine.J9, ow = new VT.b(Yw), ow.clearColor = new BT.h(0, 0, 0, 0), ow.ambientColor = new BT.e(1, 1, 1), Gw = new hT.d("xW", 0, 0, 1, mT.m.Zero(), ow), Gw.attachControl(fw, !0), Gw.panningSensibility = 0, Aw = new IT(Gw, uw, yw.c.player.pitch), Dw = (0, dT.q)("Player", ow, !0).then((wT => {
          Vw = wT.meshApi, hw = wT.capeMesh, mw = TT.Hh.K9, Ww = (0, dT.h)("Player", uw, !0, !0), mw.setPosition(Ww, 0, -uw, 0);
          const NT = mw.getNamedNode(Ww, "BodyMesh");
          mw.attachTransformNode(hw, Ww, NT), mw.set(Ww, "aOpacity", 1), mw.mTT(Ww, "aOpacity", 1), Fw = new AT.b(ow, mw, Ww), Rw = new ET(ow, uw), Sw = new JT(ow, uw), Bw = new ST.b, Bw.Hm = TT, Bw.thinInstMgr = mw, Bw.G9 = Ww, Bw.B3 = mw.YH(Ww, 0), Bw.modelLifeformType = "Player", Bw.nodeNameAliases = (0, dw.d)("Player").nodeNameAliases, Mw = new ww(Bw, Fw);
          const yT = hw.yTT().boundingBox;
          hw.position.y = ((24 - yT.maximum.y + yT.minimum.y) / 2 - 1 / 32) / uw, hw.position.z = -1 / uw, hw.rotationQuaternion = null;
          const rT = Math.PI / 18,
            xT = yT.maximum.y / uw;
          hw.rotation.x = rT;
          const YT = Math.cos(rT),
            GT = Math.sin(rT);
          hw.position.y += xT * (1 - YT) + 0 * GT, hw.position.z -= xT * GT + 0 * (1 - YT);
          const oT = new FT.d("capeMaterial", hw.dTT());
          hw.material = oT;
          const VT = new BT.e(1, 1, 1);
          oT.diffuseColor = new BT.e, oT.specularColor = new BT.e, oT.emissiveColor = new BT.e, oT.ambientColor = new BT.e, VT.scaleToRef(.43, oT.diffuseColor), VT.scaleToRef(1.75, oT.ambientColor), oT.freeze();
          const hT = new WT.c("light", new mT.m(-.1, 1, -.3), ow);
          hT.diffuse = new BT.e(1, 1, 1), hT.specular = new BT.e(1, 1, 1), hT.groundColor = new BT.e(.5, .5, .5)
        }))
      }(), new gw(TT, wT)
    }
  },
  39625: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
      const dT = document.createElement("canvas");
      return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
    }

    function yT(TT, wT) {
      return TT.getContext("2d", wT)
    }
    NT.d(wT, {
      b: () => yT,
      c: () => dT
    })
  },
  43348: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      return new Promise((dT => {
        const yT = setTimeout((() => {
            rT(), dT(null)
          }), NT),
          rT = wT((() => {
            clearTimeout(yT);
            const wT = TT();
            dT(null === wT ? null : function(TT) {
              if (0 === TT.width || 0 === TT.height) return null;
              const wT = document.createElement("canvas");
              wT.width = TT.width, wT.height = TT.height;
              const NT = wT.getContext("2d");
              return NT ? (NT.drawImage(TT, 0, 0), wT) : null
            }(wT))
          }))
      }))
    }
    NT.d(wT, {
      c: () => dT
    })
  },
  39589: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      f: () => rT
    });
    const dT = 4e5,
      yT = 2;

    function rT(TT, wT, NT) {
      let [rT, xT] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [TT, wT], YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dT, GT = Math.min(Number.isFinite(NT) && NT > 0 ? NT : 1, yT);
      const oT = Math.max(0, rT, TT) * Math.max(0, xT, wT) * GT * GT;
      return oT > YT && (GT *= Math.sqrt(YT / oT)), [Math.max(1, Math.floor(Math.max(0, TT) * GT)), Math.max(1, Math.floor(Math.max(0, wT) * GT))]
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);