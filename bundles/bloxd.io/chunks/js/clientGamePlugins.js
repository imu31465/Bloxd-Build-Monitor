export const id = 36;
export const ids = [36];
export const modules = {
  41641: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      i: () => Yb,
      j: () => Ab,
      m: () => Vb,
      n: () => Sb,
      o: () => rb,
      r: () => fb,
      s: () => mb,
      v: () => Hb
    });
    const Yb = 1.001,
      Vb = .501,
      Hb = .025,
      Sb = .75,
      rb = .375,
      fb = 1 - (1 - Sb) / (1 - rb);

    function mb(bb) {
      return bb * (1 - rb) / (1 - rb * bb)
    }
    const Ab = .08,
      Fb = 4;

    function wb() {
      const bb = Vb,
        Lb = Hb,
        Qb = bb - Lb / 2,
        Yb = (2 * bb - 2 * Lb) / (2 * Fb - 1),
        Sb = [];
      for (const Vb of [-Qb, Qb])
        for (const Hb of [-Qb, Qb])
          for (let Qb = 0; Qb < Fb; Qb++) {
            const rb = -bb + Lb + Yb * (2 * Qb + .5);
            Sb.push([Yb, Lb, Lb, rb, Vb, Hb]), Sb.push([Lb, Yb, Lb, Vb, rb, Hb]), Sb.push([Lb, Lb, Yb, Vb, Hb, rb])
          }
      for (const Vb of [-Qb, Qb])
        for (const bb of [-Qb, Qb])
          for (const Yb of [-Qb, Qb]) Sb.push([Lb, Lb, Lb, Vb, bb, Yb]);
      return Sb
    }
  },
  42849: (bb, Lb, Qb) => {
    function Yb(bb) {
      return void 0 === bb ? void 0 : [bb[0], bb[1], bb[2]]
    }

    function Vb(bb) {
      const Lb = bb.particles;
      return {
        opts: {
          texture: Lb.texture,
          capacity: Lb.capacity,
          minLifeTime: Lb.minLifeTime,
          maxLifeTime: Lb.maxLifeTime,
          minSize: Lb.minSize,
          maxSize: Lb.maxSize,
          minEmitPower: Lb.minEmitPower,
          maxEmitPower: Lb.maxEmitPower,
          emitRate: Lb.emitRate,
          gravity: Yb(Lb.gravity),
          dir1: Yb(Lb.dir1),
          dir2: Yb(Lb.dir2),
          colorGradients: Lb.colorGradients,
          blendMode: Lb.blendMode
        },
        half: [Lb.width / 2, Lb.height / 2, Lb.depth / 2]
      }
    }
    Qb.d(Lb, {
      e: () => Vb
    })
  },
  42845: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Yb
    });
    const Yb = 130,
      Vb = {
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
  40830: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => mb,
      h: () => fb,
      k: () => Sb
    });
    var Yb = Qb(134);
    const Vb = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Hb = "PetRoot";
    let Sb = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      rb = Vb;
    new Map, new Map, new Map;

    function fb(bb) {
      var Lb;
      return null !== (Lb = (0, Yb.b)(Sb, bb)) && void 0 !== Lb ? Lb : null
    }

    function mb(bb) {
      var Lb;
      return null !== (Lb = (0, Yb.b)(rb, bb)) && void 0 !== Lb ? Lb : null
    }
  },
  42837: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => mb,
      h: () => fb,
      l: () => Fb
    });
    var Yb = Qb(134),
      Vb = Qb(2891),
      Hb = Qb(42845);
    const Sb = ["hat", "head"];
    class rb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = bb, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(bb) {
        var Lb;
        const {
          feet: Qb,
          heading: Yb,
          tuning: Vb
        } = bb, Hb = Math.min(Math.max(bb.dt, 0), .1), {
          pose: Sb,
          Xk: rb,
          target: mb
        } = this;
        if (this.started && Hb > 0) {
          const bb = Math.hypot(Qb[0] - this.lastFeet[0], Qb[1] - this.lastFeet[1], Qb[2] - this.lastFeet[2]);
          this.speed += (bb / Hb - this.speed) * Math.min(Hb / .15, 1)
        }
        this.lastFeet[0] = Qb[0], this.lastFeet[1] = Qb[1], this.lastFeet[2] = Qb[2];
        const Ab = this.speed > .3;
        this.stillS = Ab ? 0 : this.stillS + Hb;
        const wb = this.stillS >= .6 && !this.tricking(Vb) ? "perched" : "flying";
        "flying" === wb && "perched" === Sb.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Hb, this.stepTrick(Vb, "flying" === wb && Ab && this.sinceTakeOffS >= .4, Hb), Sb.mode = wb, Sb.moving = Ab;
        const Xb = Math.sin(Yb),
          Gb = Math.cos(Yb);
        "perched" === wb ? (Fb(mb, Qb, Vb.perchOffset, Xb, Gb), mb[1] += bb.headTopY - Qb[1]) : (Fb(mb, Qb, Vb.followOffset, Xb, Gb), mb[1] += fb(Vb, bb.timeS));
        const {
          pos: Tb
        } = Sb, kb = Math.hypot(mb[0] - Tb[0], mb[1] - Tb[1], mb[2] - Tb[2]);
        if (!this.started || kb > 8 || "perched" === wb && (this.perchLocked || kb < .05)) this.perchLocked = this.started && "perched" === wb, Tb[0] = mb[0], Tb[1] = mb[1], Tb[2] = mb[2], rb[0] = rb[1] = rb[2] = 0;
        else {
          const bb = Vb.followStiffness;
          for (let Lb = 0; Lb < 3; Lb++) rb[Lb] += (bb * bb * (mb[Lb] - Tb[Lb]) - 2 * bb * rb[Lb]) * Hb, Tb[Lb] += rb[Lb] * Hb
        }
        const ib = Yb + Vb.yawOffset;
        var ab;
        return this.started ? Sb.yaw += ((ab = ib - Sb.yaw) - 2 * Math.PI * Math.round(ab / (2 * Math.PI))) * Math.min(8 * Hb, 1) : Sb.yaw = ib, this.started = !0, Sb.seated = "perched" === wb && this.perchLocked, Sb.clip = null === (Lb = Vb.clips) || void 0 === Lb ? void 0 : Lb[this.QV(wb, Vb)], Sb
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(bb) {
        return void 0 !== bb.trick && this.trickS < bb.trick.lengthS
      }
      stepTrick(bb, Lb, Qb) {
        var Yb;
        this.trickS += Qb;
        const {
          trick: Vb
        } = bb;
        Vb && void 0 !== (null === (Yb = bb.clips) || void 0 === Yb ? void 0 : Yb.trick) && Lb && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Vb)), this.untilTrickS -= Qb, this.untilTrickS <= 0 && !this.tricking(bb) && (this.trickS = 0, this.untilTrickS = this.trickGap(Vb)))
      }
      trickGap(bb) {
        let {
          minGapS: Lb,
          maxGapS: Qb
        } = bb;
        return Lb + (Qb - Lb) * this.random()
      }
      QV(bb, Lb) {
        return "perched" === bb ? this.perchLocked ? "perch" : "land" : this.tricking(Lb) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function fb(bb, Lb) {
      return bb.bobAmplitude * Math.sin(2 * Math.PI * bb.bobHz * Lb)
    }

    function mb(bb, Lb) {
      let Qb = Hb.g;
      for (const rb of Sb) {
        const Sb = bb[rb];
        if (void 0 === Sb) continue;
        const fb = (0, Yb.b)(Hb.d[rb], Sb);
        void 0 !== fb && fb > Qb && !Ab((0, Yb.b)(Vb.e[rb], Sb), Lb) && (Qb = fb)
      }
      return (Qb - Hb.g) / 64
    }

    function Ab(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
      return Yb.length > 0 && Yb.every((bb => {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = bb.hideOnArmourPartsEquip) || void 0 === Yb ? void 0 : Yb.some(Lb)) && void 0 !== Qb && Qb
      }))
    }

    function Fb(bb, Lb, Qb, Yb, Vb) {
      const [Hb, Sb, rb] = Qb;
      bb[0] = Lb[0] + Hb * Vb + rb * Yb, bb[1] = Lb[1] + Sb, bb[2] = Lb[2] - Hb * Yb + rb * Vb
    }
  },
  6870: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ib,
      h: () => jb
    });
    var Yb = Qb(6878),
      Vb = Qb(430);
    const Hb = 120,
      Sb = 260,
      rb = 1.15,
      fb = 1.2,
      mb = 2,
      Ab = 1.08,
      Fb = .8,
      wb = .95,
      Xb = 8,
      Gb = "[\"')\\]\u300d\u300f\uff09]*",
      Tb = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gb}$`),
      kb = new RegExp(`[?\uff1f]${Gb}$`),
      ib = new RegExp(`[!\uff01]${Gb}$`),
      ab = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      lb = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Nb = new RegExp(`[${lb}]`),
      sb = new RegExp(`[${lb}]|[^${lb}]+`, "g"),
      xb = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function zb(bb) {
      let Lb = 2166136261;
      for (let Qb = 0; Qb < bb.length; Qb++) Lb ^= bb.charCodeAt(Qb), Lb = Math.imul(Lb, 16777619);
      return (Lb >>> 0) / 4294967295 * 2 - 1
    }

    function Pb(bb) {
      var Lb;
      if (Nb.test(bb)) return 1;
      const Qb = bb.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Yb = Qb.replace(/[^0-9]/g, "");
      if (Yb.length > 0 && !/\p{L}/u.test(Qb)) return Math.min(Yb.length, 4);
      const Vb = null !== (Lb = Qb.match(xb)) && void 0 !== Lb ? Lb : [];
      if (0 === Vb.length) {
        var Hb, Sb;
        const bb = null !== (Hb = null === (Sb = Qb.match(/\p{L}/gu)) || void 0 === Sb ? void 0 : Sb.length) && void 0 !== Hb ? Hb : 0;
        return 0 === bb ? 0 : Math.min(Math.max(1, Math.round(bb / 2.5)), Xb)
      }
      const rb = Qb.replace(/[^\p{L}]/gu, ""),
        fb = Vb.length > 1 && "e" === Vb.at(-1) && rb.endsWith("e") && !rb.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(bb.replace(/[^\p{L}]/gu, ""));
      return Math.min(Vb.length - (fb ? 1 : 0), Xb)
    }

    function gb(bb) {
      return bb.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Jb(bb) {
      const Lb = bb.replace(/[^\p{L}]/gu, "");
      return Lb.length >= 2 && Lb === Lb.toUpperCase() && Lb !== Lb.toLowerCase()
    }

    function eb(bb, Lb) {
      var Qb;
      const Xb = Lb && (0, Yb.l)(Lb),
        Gb = null !== (Qb = null === Xb || void 0 === Xb ? void 0 : Xb.syllableMs) && void 0 !== Qb ? Qb : Yb.e,
        lb = function(bb) {
          const Lb = [];
          for (const Yb of (0, Vb.lc)(bb))
            if ("string" === typeof Yb)
              for (const bb of Yb.split(/(\s+)/)) {
                if ("" === bb) continue;
                if (/^\s+$/.test(bb)) {
                  Lb.push({
                    kind: "space",
                    text: bb
                  });
                  continue
                }
                if (!Nb.test(bb)) {
                  Lb.push({
                    kind: "word",
                    text: bb,
                    delayMs: 0
                  });
                  continue
                }
                let Yb = !0;
                for (const Vb of null !== (Qb = bb.match(sb)) && void 0 !== Qb ? Qb : []) {
                  var Qb;
                  const bb = Lb.at(-1);
                  Yb || "word" !== (null === bb || void 0 === bb ? void 0 : bb.kind) || Nb.test(Vb) || /[\p{L}\p{N}]/u.test(Vb) ? (Yb || Lb.push({
                    kind: "space",
                    text: "\u200b"
                  }), Lb.push({
                    kind: "word",
                    text: Vb,
                    delayMs: 0
                  }), Yb = !1) : bb.text += Vb
                }
              } else Lb.push({
                kind: "icon",
                text: Yb.icon,
                delayMs: 0
              });
          return Lb
        }(bb),
        xb = [];
      let eb = [];
      for (const Yb of lb) "space" !== Yb.kind && (eb.push(Yb), Tb.test(Yb.text) && (xb.push(eb), eb = []));
      xb.push(eb);
      const Kb = [];
      let pb = 0;
      for (const Yb of xb) {
        var Mb, ob;
        const bb = null !== (Mb = null === (ob = Yb.at(-1)) || void 0 === ob ? void 0 : ob.text) && void 0 !== Mb ? Mb : "",
          Lb = kb.test(bb),
          Qb = ib.test(bb),
          Vb = Yb.map((bb => "word" === bb.kind ? Pb(bb.text) : 1)),
          lb = Vb.findLastIndex((bb => bb > 0));
        for (const [kb, ib] of Yb.entries()) {
          const bb = "word" === ib.kind,
            Yb = Vb[kb];
          ib.delayMs = pb;
          for (let Vb = 0; Xb && Vb < Yb; Vb++) {
            const {
              intonation: Hb
            } = Xb;
            let Sb = lb > 0 ? -Hb.declineSemitones * (kb / lb) : 0;
            Sb += zb(`${gb(ib.text)}|${Vb}`) * Hb.variationSemitones;
            const Tb = Math.min(1, Hb.variationSemitones);
            let ab = Xb.glideSemitones,
              Nb = 1;
            Qb && (Sb += Hb.exclaimLiftSemitones, Nb *= rb), Lb && kb === lb && (Sb += Hb.questionRiseSemitones * (Yb > 1 ? .5 + .5 * Vb / (Yb - 1) : 1), Vb === Yb - 1 && (ab = Math.abs(ab) + Hb.questionRiseSemitones / 2)), bb && Jb(ib.text) && (Sb += mb * Tb, Nb *= fb), Yb > 1 && 0 === Vb && (Sb += Fb * Tb, Nb *= Ab), Kb.push({
              atMs: pb + Vb * Gb,
              semitones: Sb,
              glideSemitones: ab,
              durationMs: Vb < Yb - 1 ? Math.min(Xb.durationMs, Gb * wb) : Xb.durationMs,
              level: Nb
            })
          }
          pb += Yb * Gb + (Tb.test(ib.text) ? Sb : ab.test(ib.text) ? Hb : 0)
        }
      }
      return {
        pieces: lb.map((bb => "space" === bb.kind ? bb : "icon" === bb.kind ? {
          kind: "icon",
          icon: bb.text,
          delayMs: bb.delayMs
        } : {
          kind: "word",
          text: bb.text,
          delayMs: bb.delayMs
        })),
        blips: Kb
      }
    }
    var Kb = Qb(1477),
      pb = Qb(1518),
      Mb = Qb(2421);

    function ob(bb) {
      if ("string" === typeof bb) return bb;
      const Lb = pb.f.get().getCurrentLanguageCode();
      return (0, Kb.w)(Lb, bb.translationKey, (0, Kb.t)(bb.params, Mb.c.shown))
    }

    function jb(bb) {
      const Lb = void 0 === bb.voice ? null : (0, Yb.o)(bb.voice),
        Qb = Lb && (0, Yb.l)(Lb);
      return {
        plan: eb(ob(bb.line), Qb),
        synth: Qb
      }
    }

    function Ib(bb) {
      const Lb = [];
      let Qb = [];
      for (const [Vb, Hb] of bb.entries()) {
        var Yb;
        "space" === Hb.kind && (" " !== Hb.text || "icon" !== (null === (Yb = bb[Vb + 1]) || void 0 === Yb ? void 0 : Yb.kind)) ? (Qb.length > 0 && Lb.push(Qb), Lb.push([Hb]), Qb = []) : Qb.push(Hb)
      }
      return Qb.length > 0 && Lb.push(Qb), Lb
    }
  },
  6885: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => Fb
    });
    var Yb = Qb(6887),
      Vb = Qb(23);
    const Hb = .25,
      Sb = .85,
      rb = .02,
      fb = .01;

    function mb(bb, Lb, Qb, Yb, Vb, Hb, rb) {
      const {
        waveform: fb,
        pitchHz: mb,
        attackMs: Ab,
        releaseMs: Fb,
        lowpassHz: wb
      } = Qb, Xb = Vb + Yb.durationMs / 1e3, Gb = mb * 2 ** (Yb.semitones / 12), Tb = bb.createOscillator();
      Tb.type = fb, Tb.frequency.setValueAtTime(Gb, Vb), Tb.frequency.exponentialRampToValueAtTime(Gb * 2 ** (Yb.glideSemitones / 12), Xb);
      const kb = Vb + Math.min(Ab, Yb.durationMs) / 1e3,
        ib = bb.createGain();
      ib.gain.setValueAtTime(0, Vb), ib.gain.linearRampToValueAtTime(Hb, kb), ib.gain.linearRampToValueAtTime(Hb * Sb, Math.max(kb, Xb - Fb / 1e3)), ib.gain.linearRampToValueAtTime(0, Xb);
      const ab = [Tb];
      if (null !== wb) {
        const Lb = bb.createBiquadFilter();
        Lb.type = "lowpass", Lb.frequency.value = wb, ab.push(Lb)
      }
      ab.push(ib, Lb);
      for (let Sb = 1; Sb < ab.length; Sb++) ab[Sb - 1].connect(ab[Sb]);
      return Tb.onended = () => {
        for (const bb of ab.slice(0, -1)) bb.disconnect();
        rb()
      }, Tb.start(Vb), Tb.stop(Xb), Tb
    }

    function Ab(bb, Lb, Qb, Yb, Vb, Sb) {
      if (0 === Yb.length) return Sb(), () => {};
      const Ab = Hb * Qb.volume * Vb,
        Fb = bb.createGain();
      Fb.connect(Lb);
      const wb = bb.currentTime + rb,
        Xb = new Set;
      for (const Hb of Yb) {
        const Lb = mb(bb, Fb, Qb, Hb, wb + Hb.atMs / 1e3, Ab * Hb.level, (() => {
          Xb.delete(Lb), 0 === Xb.size && (Fb.disconnect(), Sb())
        }));
        Xb.add(Lb)
      }
      return () => {
        const Lb = bb.currentTime;
        Fb.gain.setTargetAtTime(0, Lb, fb);
        for (const bb of Xb) try {
          bb.stop(Lb + 5 * fb)
        } catch {}
      }
    }

    function Fb(bb, Lb) {
      var Qb;
      const Hb = Yb.Howler.ctx,
        Sb = Yb.Howler.masterGain;
      if (!Hb || !Sb || !Vb.c.get("soundOnFromAd")) return () => {};
      const rb = Yb.Howler;
      return null === (Qb = rb._autoResume) || void 0 === Qb || Qb.call(rb), Ab(Hb, Sb, bb, Lb, Vb.c.get("soundVolume"), (() => {
        var bb;
        null === (bb = rb._autoSuspend) || void 0 === bb || bb.call(rb)
      }))
    }
  },
  42834: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      closeClientGame: () => JL,
      createDefaultClientPlugins: () => gL
    });
    var Yb = Qb(445);

    function Vb() {
      let bb;
      return {
        onCreate(Lb) {
          bb = Lb
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Lb, Qb, Vb, Hb, Sb, rb) {
          var fb, mb;
          if ("Iron Chest" !== bb.getMetaInfo(Sb).rootName) return;
          if (!bb.hasEffect(Lb, "Thief")) return;
          const Ab = bb.getBlockData(Qb, Vb, Hb);
          return bb.getPlayerDbId(Lb) !== (null === Ab || void 0 === Ab || null === (fb = Ab.persisted) || void 0 === fb || null === (mb = fb.shared) || void 0 === mb ? void 0 : mb.ownerDbId) ? (bb.sendMessage(Lb, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Yb.G.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Hb = Qb(3524),
      Sb = Qb(773);
    const rb = 8.4,
      fb = 1e-4,
      mb = .15,
      Ab = .04,
      Fb = [.12, .04, .12],
      wb = 26,
      Xb = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: fb,
        maxLifeTime: fb,
        minSize: .55,
        maxSize: .55,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [0, 0, 0, 1]
        }],
        blendMode: Hb.g.Standard
      },
      Gb = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: wb,
        gravity: [0, .3, 0],
        dir1: [-.3, .3, -.3],
        dir2: [.3, .7, .3],
        colorGradients: [{
          timeFraction: 0,
          minColor: [216.75, 242.25, 255, 1]
        }, {
          timeFraction: .4,
          minColor: [216.75, 242.25, 255, .9]
        }, {
          timeFraction: 1,
          minColor: [178.5, 229.5, 255, 0]
        }],
        blendMode: Hb.g.Standard
      },
      Tb = [0, 0, 0],
      kb = [0, 0, 0];

    function ib(bb) {
      const Lb = new Map;
      let Qb = null;

      function Yb(bb) {
        var Lb, Qb;
        null === (Lb = bb.bubbles) || void 0 === Lb || Lb.stop(), null === (Qb = bb.fish) || void 0 === Qb || Qb.stop()
      }

      function Vb(Qb) {
        if (!Qb.readDrawnPosition(bb, kb)) {
          for (const bb of Lb.values()) {
            var Yb;
            null === (Yb = bb.bubbles) || void 0 === Yb || Yb.setEmitRate(0)
          }
          return
        }
        const Vb = performance.now();
        for (const [bb, Sb] of Lb) {
          var Hb;
          if (null === (Hb = Sb.bubbles) || void 0 === Hb || Hb.setEmitRate(0), !Qb.readDrawnPosition(bb, Tb)) continue;
          if (!((Tb[0] - kb[0]) ** 2 + (Tb[1] - kb[1]) ** 2 + (Tb[2] - kb[2]) ** 2 < 900)) continue;
          const Lb = Math.max(0, Sb.biteAt - Vb),
            Yb = Sb.approachDurationMs > 0 ? Math.min(1, 1 - Lb / Sb.approachDurationMs) : 1,
            fb = (Sb.approachDurationMs - Lb) / 1e3,
            ib = Sb.phase + .25 * Math.sin(1.7 * fb + Sb.phase),
            ab = Math.min(Sb.approachDurationMs / 3e3 * 2.8, rb) * (1 - Yb) * (1 + .15 * Math.sin(2.1 * fb + Sb.phase)),
            lb = Math.min(1, 4 * (1 - Yb)),
            Nb = (.45 * Math.sin(4.1 * fb + Sb.phase) + .18 * Math.sin(9.7 * fb + 2 * Sb.phase)) * lb,
            sb = Tb[0] + Math.cos(ib) * ab - Math.sin(ib) * Nb,
            xb = Math.ceil(Sb.surfaceY),
            zb = Tb[2] + Math.sin(ib) * ab + Math.cos(ib) * Nb,
            {
              fishAt: Pb,
              bubblesAt: gb
            } = Sb;
          Pb[0] = gb[0] = sb, Pb[1] = xb + mb, gb[1] = xb + Ab, Pb[2] = gb[2] = zb, Sb.fish ??= Qb.createParticles(Xb, {
            pos: Pb
          }), Sb.fish.moveTo(Pb), Sb.fish.emit(1), Sb.bubbles ??= Qb.createParticles(Gb, {
            pos: gb,
            half: Fb
          }), Sb.bubbles.moveTo(gb), Sb.bubbles.setEmitRate(wb + 32 * (.5 + .5 * Math.sin(9 * fb + Sb.phase)) ** 4 + 13 * Yb)
        }
      }
      return {
        onCreate(bb) {
          Qb = bb
        },
        onAfterRender() {
          Qb && Vb(Qb)
        },
        onClose() {
          for (const bb of Lb.values()) Yb(bb);
          Lb.clear(), Qb = null
        },
        onReceivedMessageFromServer(bb, Qb) {
          if (bb !== Sb.z) return;
          const {
            hookId: Vb,
            waiting: Hb
          } = Qb;
          if (Hb) Lb.has(Vb) || Lb.set(Vb, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Hb.remainingMs,
            approachDurationMs: Hb.durationMs,
            surfaceY: Hb.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const bb = Lb.get(Vb);
            bb && Yb(bb), Lb.delete(Vb)
          }
        }
      }
    }
    var ab = Qb(6885),
      lb = Qb(6870);

    function Nb(bb) {
      let Lb, Qb = null,
        Yb = null;
      const Vb = () => {
        var bb;
        null === (bb = Yb) || void 0 === bb || bb(), Yb = null
      };
      return {
        onCreate(Yb) {
          Lb = Yb, Qb = Lb.getClientOption(bb, "dialogue")
        },
        onAfterRender() {
          if (!Lb) return;
          const Hb = Lb.getClientOption(bb, "dialogue");
          if (Hb === Qb) return;
          if (Qb = Hb, Vb(), !Hb || !1 === Hb.animateIn) return;
          const {
            plan: Sb,
            synth: rb
          } = (0, lb.h)(Hb);
          rb && (Yb = (0, ab.c)(rb, Sb.blips))
        },
        onClose: Vb
      }
    }
    var sb = Qb(42176);
    const xb = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      zb = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Pb = [0, 1, 2, 0, 2, 3];

    function gb(bb, Lb, Qb) {
      var Yb;
      let [Vb, Hb, Sb] = Lb;
      if (bb.hasPackModel("Furnace")) return null;
      const rb = ((null !== (Yb = bb.getMetaInfo(Qb).rot) && void 0 !== Yb ? Yb : 1) - 1) * Math.PI / 2,
        fb = Math.PI + rb,
        mb = Math.cos(fb),
        Ab = Math.sin(fb),
        Fb = [];
      for (const [Gb, Tb] of xb) Fb.push(Gb * mb, Tb, -Gb * Ab);
      const wb = {
          positions: Fb,
          indices: Pb,
          uvs: zb
        },
        Xb = [Vb + .5 + .51 * Math.sin(rb), Hb + .375, Sb + .5 + .51 * Math.cos(rb)];
      return bb.createGameMesh(wb, {
        kind: "furnaceFire"
      }, Xb)
    }

    function Jb(bb) {
      return Math.floor(bb / 200) % 3
    }

    function eb(bb, Lb, Qb) {
      bb.setGameMesh(Lb, {
        uvOffset: [0, Qb / 3]
      })
    }
    const Kb = [.12, .025, .12],
      pb = [{
        style: {
          colours: [
            [176, 176, 182],
            [128, 128, 134]
          ],
          alpha: .6,
          size: [.18, .32],
          life: [1.6, 2.6],
          power: [.5, .8],
          lift: .12,
          spread: .12,
          count: 6,
          blendMode: Hb.g.Standard,
          soft: !0
        },
        perSecond: 7
      }, {
        style: {
          colours: [
            [255, 190, 80],
            [255, 110, 35]
          ],
          alpha: 1,
          size: [.04, .07],
          life: [.6, 1.1],
          power: [1, 1.8],
          lift: -.6,
          spread: .35,
          count: 10,
          blendMode: Hb.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Mb {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(bb, Lb) {
        const Qb = bb.getBlockId(Lb[0], Lb[1], Lb[2]);
        if ("Furnace" !== bb.getMetaInfo(Qb).rootName) return;
        const Yb = performance.now();
        let Vb = this.smokes.find((bb => bb.pos[0] === Lb[0] && bb.pos[1] === Lb[1] && bb.pos[2] === Lb[2] && bb.wA === Qb));
        if (Vb || (Vb = {
            pos: [Lb[0], Lb[1], Lb[2]],
            wA: Qb,
            endMs: Yb,
            lastBurstMs: -1 / 0,
            pending: new Array(pb.length).fill(0),
            fire: gb(bb, Lb, Qb)
          }, this.smokes.push(Vb), null !== Vb.fire && (eb(bb, Vb.fire, Jb(Yb)), this.shownFireFrame = -1)), Vb.endMs = Yb + 6e3, this.smokes.length > 4) {
          const Lb = this.smokes.reduce(((bb, Lb) => Lb.endMs < bb.endMs ? Lb : bb));
          ob(bb, Lb), this.smokes.splice(this.smokes.indexOf(Lb), 1)
        }
        Yb - Vb.lastBurstMs >= 300 && (Vb.lastBurstMs = Yb, pb.forEach(((bb, Lb) => {
          Vb.pending[Lb] += bb.style.count
        })))
      }
      onAfterRender(bb, Lb) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Qb = performance.now();
        this.smokes = this.smokes.filter((Lb => {
          const [Yb, Vb, Hb] = Lb.pos, Sb = Qb < Lb.endMs && bb.getBlockId(Yb, Vb, Hb) === Lb.wA;
          return Sb || ob(bb, Lb), Sb
        }));
        const Yb = Jb(Qb);
        if (Yb !== this.shownFireFrame) {
          this.shownFireFrame = Yb;
          for (const Lb of this.smokes) null !== Lb.fire && eb(bb, Lb.fire, Yb)
        }
        if (!bb.particlesEnabled()) {
          for (const bb of this.smokes) bb.pending.fill(0);
          return
        }
        const Vb = Math.min(Lb, 250) / 1e3;
        for (const Hb of this.smokes) {
          const [Lb, Yb, Sb] = Hb.pos;
          if (0 !== bb.getBlockId(Lb, Yb + 1, Sb)) {
            Hb.pending.fill(0);
            continue
          }
          const rb = (Hb.endMs - Qb) / 6e3,
            fb = this.centre;
          fb[0] = Lb + .5, fb[1] = Yb + 1.275, fb[2] = Sb + .5, pb.forEach(((Lb, Qb) => {
            Hb.pending[Qb] += Lb.perSecond * rb * Vb;
            const Yb = Math.floor(Hb.pending[Qb]);
            Yb > 0 && this.emit(bb, Qb, fb, Yb) && (Hb.pending[Qb] -= Yb)
          }))
        }
      }
      dispose(bb) {
        for (const Qb of this.smokes) ob(bb, Qb);
        this.smokes = [];
        for (const Qb of null !== (Lb = this.puffers) && void 0 !== Lb ? Lb : []) {
          var Lb;
          Qb.dispose()
        }
        this.puffers = null
      }
      emit(bb, Lb, Qb, Yb) {
        return this.puffers ??= pb.map((bb => {
          let {
            style: Lb,
            perSecond: Qb
          } = bb;
          const Yb = (Lb.count / .3 + Qb) * Lb.life[1];
          return new sb.e(Lb, Math.ceil(4 * Yb), Kb)
        })), this.puffers[Lb].emit(bb, Qb, this.renderFrame, Yb)
      }
    }

    function ob(bb, Lb) {
      null !== Lb.fire && (bb.disposeGameMesh(Lb.fire), Lb.fire = null)
    }

    function jb() {
      let bb;
      const Lb = new Mb;
      return {
        onCreate(Lb) {
          bb = Lb
        },
        onReceivedMessageFromServer(Qb, Yb) {
          Qb === Sb.C && Lb.start(bb, Yb)
        },
        onAfterRender(Qb) {
          Lb.onAfterRender(bb, Qb)
        },
        onClose() {
          Lb.dispose(bb)
        }
      }
    }
    var Ib = Qb(901),
      Eb = Qb(40830),
      Ob = Qb(42837),
      Bb = Qb(42849);
    class hb {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.wearer = Lb, this.name = Qb, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Ob.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new tb(bb)
      }
      update(bb) {
        var Lb;
        const Qb = (0, Eb.h)(this.name);
        if (!Qb) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Qb.model && this.madeFrom.scale === Qb.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Qb.model, Qb.scale), this.madeFrom = Qb, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(bb.drawn && !bb.ownFirstPerson)) return this.trail.update(this.trailOf(Qb), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Yb = this.motion.step({
          dt: bb.dt,
          feet: bb.feet,
          heading: bb.heading,
          headTopY: bb.headTopY + this.rise,
          tuning: Qb,
          timeS: bb.timeS
        });
        this.model.setPose(Yb.pos, Yb.yaw + Math.PI), this.model.setClip(null !== (Lb = Yb.clip) && void 0 !== Lb ? Lb : null);
        const Vb = Yb.seated ? Qb : null;
        Vb !== this.perchedWith && (this.perchedWith = Vb, this.setPerch()), this.setShown(!0), this.raiseNametag(Qb.nametagRaise + this.rise), this.trail.update(this.trailOf(Qb), "flying" === Yb.mode && Yb.moving ? Yb.pos : null, Yb.yaw)
      }
      allowTrail(bb) {
        this.trailAllowed = bb
      }
      wearOver(bb) {
        bb !== this.rise && (this.rise = bb, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(bb) {
        var Lb;
        return this.trailAllowed && null !== (Lb = bb.trail) && void 0 !== Lb ? Lb : null
      }
      raiseNametag(bb) {
        bb !== this.raised && (this.raised = bb, this.api.setNametagOffset(this.wearer, bb))
      }
      freeModel() {
        var bb;
        null === (bb = this.model) || void 0 === bb || bb.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var bb;
        const Lb = this.perchedWith;
        var Qb;
        if (!Lb) return void(null === (Qb = this.model) || void 0 === Qb || Qb.setPerch(null));
        const [Yb, Vb, Hb] = Lb.perchOffset;
        null === (bb = this.model) || void 0 === bb || bb.setPerch({
          RY: this.wearer,
          offset: [Yb, Vb + this.rise, Hb],
          yaw: Lb.yawOffset
        })
      }
      setShown(bb) {
        this.model && bb !== this.shown && (this.shown = bb, this.model.setVisible(bb))
      }
    }
    class tb {
      constructor(bb) {
        this.api = bb, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(bb, Lb, Qb) {
        if (bb !== this.madeFrom && this.stop(), !bb) return;
        if (Lb) {
          const {
            centre: Yb
          } = this;
          if ((0, Ob.l)(Yb, Lb, bb.offset, Math.sin(Qb), Math.cos(Qb)), this.particles) this.particles.moveTo(Yb, this.half);
          else {
            const Lb = (0, Bb.e)(bb);
            this.half = Lb.half, this.particles = this.api.createParticles(Lb.opts, {
              pos: Yb,
              half: Lb.half
            }), this.madeFrom = bb, this.emitting = !0
          }
        }
        const Yb = null !== Lb;
        this.particles && Yb !== this.emitting && (this.emitting = Yb, this.particles.setEmitRate(Yb ? bb.particles.emitRate : 0))
      }
      stop() {
        var bb;
        null === (bb = this.particles) || void 0 === bb || bb.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Cb {
      constructor(bb, Lb) {
        this.name = Lb, this.particles = void 0, this.particles = new tb(bb)
      }
      update(bb) {
        const Lb = (0, Eb.e)(this.name),
          Qb = null !== Lb && (bb.ownFirstPerson ? Lb.ownInFirstPerson : bb.drawn);
        this.particles.update(Lb, Qb ? bb.feet : null, bb.heading)
      }
      stop() {
        this.particles.stop()
      }
    }
    const qb = .25,
      ub = 48,
      cb = 4,
      yb = 24,
      Wb = 12,
      Db = 12,
      Ub = .6,
      Zb = 1 / Ib.f.playerEyeToHeightRatio;

    function nb(bb, Lb, Qb) {
      const Yb = bb.filter((bb => bb[Lb] <= ub));
      return Yb.sort(((bb, Qb) => bb[Lb] - Qb[Lb])), new Set(Yb.slice(0, Qb).map((bb => bb.id)))
    }

    function vb() {
      let bb;
      const Lb = new Map;
      let Qb = 0,
        Yb = 0;
      const Vb = [0, 0, 0],
        Hb = {
          feet: Vb,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Sb(bb) {
        var Lb, Qb;
        null === (Lb = bb.pet) || void 0 === Lb || Lb.dispose(), null === (Qb = bb.aura) || void 0 === Qb || Qb.stop()
      }

      function rb(Lb, Qb) {
        var Yb, Sb;
        const {
          id: rb
        } = Lb, fb = bb.readDrawnPosition(rb, Vb) ? bb.getDrawnHeading(rb) : null, mb = null === fb ? null : bb.getDrawnEyeHeight(rb);
        if (null === fb || null === mb) Hb.drawn = !1, Hb.ownFirstPerson = !1;
        else {
          const Lb = Qb.cameraPosition;
          Hb.heading = fb, Hb.headTopY = Vb[1] + mb * Zb, Hb.drawn = bb.isAlive(rb) && bb.isEntityDrawn(rb), Hb.ownFirstPerson = bb.isLocalPlayer(rb) && bb.isAlive(rb) && Math.hypot(Lb[0] - Vb[0], Lb[1] - Vb[1] - mb, Lb[2] - Vb[2]) < Ub
        }
        null === (Yb = Lb.pet) || void 0 === Yb || Yb.update(Hb), null === (Sb = Lb.aura) || void 0 === Sb || Sb.update(Hb)
      }
      return {
        onCreate(Lb) {
          bb = Lb
        },
        onAfterRender(fb, mb) {
          const Ab = fb / 1e3;
          Yb += Ab, Qb -= Ab, Qb <= 0 && (Qb = qb, function(Qb) {
            const Yb = [];
            for (const Sb of bb.getPlayerIds()) {
              const Hb = bb.getPlayerCosmetics(Sb);
              if (!Hb) continue;
              const rb = void 0 !== Hb.pet && (0, Eb.h)(Hb.pet) ? Hb.pet : null,
                fb = void 0 !== Hb.aura && (0, Eb.e)(Hb.aura) ? Hb.aura : null;
              if (null === rb && null === fb || !bb.readDrawnPosition(Sb, Vb)) continue;
              const mb = Math.hypot(Vb[0] - Qb[0], Vb[1] - Qb[1], Vb[2] - Qb[2]),
                Ab = Lb.get(Sb);
              Yb.push({
                id: Sb,
                pet: rb,
                aura: fb,
                rise: null === rb ? 0 : (0, Ob.e)(Hb, (Lb => bb.isArmourPartWorn(Sb, Lb))),
                petDist: null === rb ? 1 / 0 : mb - (null !== Ab && void 0 !== Ab && Ab.pet ? cb : 0),
                auraDist: null === fb ? 1 / 0 : mb - (null !== Ab && void 0 !== Ab && Ab.aura ? cb : 0)
              })
            }
            const Hb = nb(Yb, "petDist", yb),
              rb = bb.particlesEnabled(),
              fb = rb ? nb(Yb, "auraDist", Wb) : new Set,
              mb = rb ? nb(Yb.filter((bb => {
                var Lb;
                return null !== bb.pet && Hb.has(bb.id) && void 0 !== (null === (Lb = (0, Eb.h)(bb.pet)) || void 0 === Lb ? void 0 : Lb.trail)
              })), "petDist", Db) : new Set,
              Ab = new Set;
            for (const {
                id: Vb,
                pet: Sb,
                aura: lb,
                rise: Nb
              }
              of Yb) {
              var Fb, wb, Xb, Gb, Tb;
              const Qb = null !== (Fb = Lb.get(Vb)) && void 0 !== Fb ? Fb : {
                  id: Vb,
                  pet: null,
                  aura: null
                },
                Yb = Hb.has(Vb) ? Sb : null,
                rb = fb.has(Vb) ? lb : null;
              var kb, ib, ab;
              (null === (wb = Qb.pet) || void 0 === wb ? void 0 : wb.name) !== Yb ? (null === (kb = Qb.pet) || void 0 === kb || kb.dispose(), Qb.pet = null === Yb ? null : new hb(bb, Vb, Yb)) : null === (ib = Qb.pet) || void 0 === ib || ib.refreshNametag(), null === (Xb = Qb.pet) || void 0 === Xb || Xb.wearOver(Nb), null === (Gb = Qb.pet) || void 0 === Gb || Gb.allowTrail(mb.has(Vb)), (null === (Tb = Qb.aura) || void 0 === Tb ? void 0 : Tb.name) !== rb && (null === (ab = Qb.aura) || void 0 === ab || ab.stop(), Qb.aura = null === rb ? null : new Cb(bb, rb)), (Qb.pet || Qb.aura) && (Lb.set(Vb, Qb), Ab.add(Vb))
            }
            for (const [bb, Vb] of Lb) Ab.has(bb) || (Sb(Vb), Lb.delete(bb))
          }(mb.cameraPosition)), Hb.dt = Ab, Hb.timeS = Yb;
          for (const bb of Lb.values()) rb(bb, mb)
        },
        onClose() {
          for (const bb of Lb.values()) Sb(bb);
          Lb.clear()
        }
      }
    }
    var Rb = Qb(10924);
    const db = "skyblockLoot",
      bL = "autoPickupClick";
    var LL = Qb(2081);

    function QL(bb, Lb) {
      return [{
        timeFraction: 0,
        minColor: [255 * bb[0], 255 * bb[1], 255 * bb[2], 1],
        maxColor: [255 * Lb[0], 255 * Lb[1], 255 * Lb[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const YL = [0, 0, 0],
      VL = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: YL,
        dir2: YL,
        blendMode: Hb.g.OneOne
      },
      HL = {
        ...VL,
        colorGradients: QL([1, .88, .38], [1, .65, .15])
      },
      SL = {
        ...VL,
        colorGradients: QL([.55, .95, 1], [.9, 1, 1])
      },
      rL = [.5, .5, .5],
      fL = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: QL([1, .12, .12], [1, .35, .2]),
        blendMode: Hb.g.OneOne
      };
    class mL {
      constructor() {
        this.drops = new Map
      }
      JF(bb, Lb) {
        if ("overflowFlash" === Lb.kind) {
          const [Qb, Yb, Vb] = Lb.position, Hb = bb.createParticles(fL, {
            pos: [Qb, Yb, Vb],
            half: rL
          });
          return Hb.emit(18), void Hb.stop()
        }
        this.drops.has(Lb.itemId) || this.drops.set(Lb.itemId, {
          owner: Lb.owner,
          cosmetic: Lb.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      pF(bb) {
        if (0 === this.drops.size) return;
        const Lb = performance.now(),
          Qb = bb.getCameraPosition();
        let Yb = 0;
        for (const Hb of this.drops.values()) null !== Hb.particles && Yb++;
        for (const [Hb, Sb] of this.drops) {
          const rb = bb.getPositionView(Hb);
          if (null === rb) {
            var Vb;
            if (Sb.seen || Lb - Sb.markedAt > 5e3) null !== Sb.particles && Yb--, null === (Vb = Sb.particles) || void 0 === Vb || Vb.stop(), this.drops.delete(Hb);
            continue
          }
          Sb.cosmetic || !bb.isLocalPlayer(Sb.owner) || Sb.pickupDelayCleared || (bb.clearPickupDelay(Hb), Sb.pickupDelayCleared = !0);
          const fb = Sb.lastPosition,
            mb = Sb.seen && (rb[0] - fb[0]) ** 2 + (rb[1] - fb[1]) ** 2 + (rb[2] - fb[2]) ** 2 > 4e-4,
            Ab = (rb[0] - Qb[0]) ** 2 + (rb[1] - Qb[1]) ** 2 + (rb[2] - Qb[2]) ** 2 < 2025;
          Sb.seen = !0, fb[0] = rb[0], fb[1] = rb[1], fb[2] = rb[2], mb && (Sb.lastMovingAt = Lb), null !== Sb.particles && (!Ab || Lb - Sb.lastMovingAt > 500) && (Sb.particles.stop(), Sb.particles = null, Yb--), mb && Ab && null === Sb.particles && Yb < 32 && (Sb.particles = bb.createParticles(Sb.cosmetic ? SL : HL, {
            pos: rb
          }), Yb++), null !== Sb.particles && (Sb.particles.moveTo(rb), Sb.particles.setEmitRate(mb ? 12 : 0)), !mb && null === Sb.particles && Lb - Math.max(Sb.lastMovingAt, Sb.markedAt) > 2e3 && this.drops.delete(Hb)
        }
      }
      dispose() {
        for (const Lb of this.drops.values()) {
          var bb;
          null === (bb = Lb.particles) || void 0 === bb || bb.stop()
        }
        this.drops.clear()
      }
    }
    const AL = new Set;

    function FL() {
      let bb;
      const Lb = new mL;
      return {
        onCreate(Lb) {
          bb = Lb
        },
        onReceivedMessageFromServer(Qb, Yb) {
          if (Qb === db) Lb.JF(bb, Yb);
          else if (Qb === bL) {
            const bb = Yb,
              Lb = `${bb.id}|${bb.value}`;
            AL.has(Lb) || (AL.add(Lb), (0, LL.e)({
              id: bb.id,
              value: bb.value
            }))
          }
        },
        pF() {
          Lb.pF(bb)
        },
        onClose() {
          Lb.dispose()
        }
      }
    }
    var wL = Qb(42169),
      XL = Qb(40424);
    const GL = "worldBuilderSelection";
    var TL = Qb(41641),
      kL = Qb(42140);
    const iL = .06,
      aL = .02,
      lL = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      NL = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      sL = (TL.m + aL) / TL.m,
      xL = (0, TL.e)().map((bb => {
        let [Lb, Qb, Yb, Vb, Hb, Sb] = bb;
        return [Lb * sL, Qb * sL, Yb * sL, Vb * sL, Hb * sL, Sb * sL]
      })),
      zL = [{
        rgb: [1, .45, .35],
        alpha: TL.n
      }, {
        rgb: [.35, .65, 1],
        alpha: TL.n
      }];

    function PL() {
      let bb, Lb = [];
      const Qb = [null, null];

      function Vb(Lb, Yb) {
        const Vb = Qb[Lb];
        null !== Vb ? bb.setGameMesh(Vb, Yb ? {
          anchor: Yb,
          visible: !0
        } : {
          visible: !1
        }) : Yb && (Qb[Lb] = (0, kL.p)(bb, xL, zL[Lb], Yb))
      }
      return {
        onCreate(Lb) {
          bb = Lb
        },
        onReceivedMessageFromServer(Qb, Hb) {
          Qb === GL && function(Qb) {
            let [Hb, Sb] = Qb;
            for (const Yb of Lb) bb.disposeGameMesh(Yb);
            if (Lb = [], Hb && Sb) {
              const {
                low: Qb,
                high: Vb
              } = (0, Yb.hc)(Hb, Sb), rb = [Vb[0] + 1, Vb[1] + 1, Vb[2] + 1], fb = [(Qb[0] + rb[0]) / 2, (Qb[1] + rb[1]) / 2, (Qb[2] + rb[2]) / 2], mb = [rb[0] - Qb[0] + 2 * aL, rb[1] - Qb[1] + 2 * aL, rb[2] - Qb[2] + 2 * aL];
              Lb = [(0, kL.n)(bb, [
                [fb, mb]
              ], NL), (0, kL.n)(bb, (0, kL.r)(Qb, rb, iL), lL)]
            }
            Vb(0, Hb), Vb(1, (0, XL.g)(Hb, Sb) ? null : Sb)
          }(Hb)
        }
      }
    }

    function gL(bb, Lb, Qb, Yb) {
      return {
        cosmeticCompanions: vb(),
        dialogue: Nb(Yb.localPlayerId),
        fishing: ib(Yb.localPlayerId),
        furnaceSmoke: jb(),
        ironChest: Vb(),
        lavaParticles: (0, wL.d)(Yb.localPlayerId),
        localBlockBroken: (0, Rb.c)(),
        magnetLoot: FL(),
        worldBuilderSelection: PL()
      }
    }

    function JL(bb, Lb) {
      for (const Vb of [bb, ...null !== Lb && void 0 !== Lb ? Lb : []]) try {
        var Qb;
        null === Vb || void 0 === Vb || null === (Qb = Vb.onClose) || void 0 === Qb || Qb.call(Vb)
      } catch (Yb) {
        console.error("Error in client onClose callback", Yb)
      }
    }
  },
  42140: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => Sb,
      h: () => rb,
      j: () => mb,
      n: () => Fb,
      p: () => wb,
      r: () => Ab
    });
    const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vb = [0, 1, 2, 0, 2, 3],
      Hb = [4, 5];

    function Sb(bb, Lb, Qb, Yb, Vb) {
      for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
    }

    function rb(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < 6; Vb++) Xb(bb, Lb, Qb, Yb, Vb)
    }

    function fb(bb, Lb, Qb, Yb, Vb) {
      for (let Hb = 0; Hb < 3; Hb++) {
        const [Sb, fb] = [(Hb + 1) % 3, (Hb + 2) % 3];
        for (const mb of [-1, 1])
          for (const Ab of [-1, 1]) {
            const Fb = [Qb[0], Qb[1], Qb[2]];
            Fb[Sb] += mb * Yb[Sb] / 2, Fb[fb] += Ab * Yb[fb] / 2;
            const wb = [Vb, Vb, Vb];
            wb[Hb] = Yb[Hb] + Vb, rb(bb, Lb, Fb, wb)
          }
      }
    }

    function mb(bb, Lb, Qb, Hb, Sb) {
      for (let rb = 0; rb < 6; rb++)
        for (const fb of [0, 1]) {
          const [mb, Ab, Fb] = [fb + 2, fb + 1, (fb + 3) % 4], wb = bb.length / 3;
          for (const [Lb, Vb] of [
              [fb, Ab],
              [mb, Ab],
              [mb, Fb],
              [fb, Fb]
            ])
            for (let fb = 0; fb < 3; fb++) {
              const mb = Yb[3 * (4 * rb + Lb) + fb],
                Ab = Yb[3 * (4 * rb + Vb) + fb];
              bb.push((mb + (Ab - mb) * Sb) * Hb / 2 + Qb[fb])
            }
          for (const bb of Vb) Lb.push(wb + bb)
        }
    }

    function Ab(bb, Lb, Qb) {
      const Yb = [Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2]],
        Vb = [(bb[0] + Lb[0]) / 2, (bb[1] + Lb[1]) / 2, (bb[2] + Lb[2]) / 2],
        Hb = [];
      for (let Sb = 0; Sb < 3; Sb++) {
        const rb = (Sb + 1) % 3,
          fb = (Sb + 2) % 3;
        for (const mb of [bb[rb], Lb[rb]])
          for (const Ab of [bb[fb], Lb[fb]]) {
            const bb = [0, 0, 0],
              Lb = [Qb, Qb, Qb];
            bb[Sb] = Vb[Sb], Lb[Sb] = Yb[Sb] + Qb, bb[rb] = mb, bb[fb] = Ab, Hb.push([bb, Lb])
          }
      }
      return Hb
    }

    function Fb(bb, Lb, Qb) {
      const Yb = Lb[0][0],
        Vb = [],
        Hb = [];
      for (const [Sb, fb] of Lb) rb(Vb, Hb, [Sb[0] - Yb[0], Sb[1] - Yb[1], Sb[2] - Yb[2]], fb);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function wb(bb, Lb, Qb, Yb) {
      const Vb = [],
        Hb = [];
      for (const [Sb, fb, mb, Ab, Fb, wb] of Lb) rb(Vb, Hb, [Ab + .5, Fb + .5, wb + .5], [Sb, fb, mb]);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function Xb(bb, Lb, Qb, Hb, Sb) {
      let [rb, fb, mb] = Qb, [Ab, Fb, wb] = Hb;
      const Xb = bb.length / 3;
      for (let Vb = 4 * Sb; Vb < 4 * Sb + 4; Vb++) bb.push(Yb[3 * Vb] * Ab / 2 + rb, Yb[3 * Vb + 1] * Fb / 2 + fb, Yb[3 * Vb + 2] * wb / 2 + mb);
      for (const Yb of Vb) Lb.push(Xb + Yb)
    }
  },
  42169: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => cb
    });
    var Yb = Qb(954),
      Vb = Qb(111),
      Hb = Qb(3524),
      Sb = Qb(41369),
      rb = Qb(42176),
      fb = Qb(901),
      mb = Qb(39763),
      Ab = Qb(30);
    const Fb = [.5, .75],
      wb = [.9, 1.1],
      Xb = fb.f.Xi * fb.f.playerEyeToHeightRatio;
    class Gb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kb;
        this.localPlayerId = bb, this.ambientLoops = Lb, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Jb: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var bb, Lb;
          null === (bb = this.loops[0]) || void 0 === bb || bb.setRelativeVolume(this.levels[0]), null === (Lb = this.loops[1]) || void 0 === Lb || Lb.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(bb, Lb, Qb) {
        lb(this.ear, bb[0], bb[1] + Xb, bb[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Lb, .001)), this.upStretch = Math.max(1, 9 / Math.max(Qb + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(bb, Lb, Qb, Yb) {
        if (!this.loopsOn) return;
        const Vb = this.earSq(bb + .5, Lb + 1, Qb + .5);
        Vb < this.nearestSq && (this.nearestSq = Vb, lb(this.nearest, bb + .5, Lb + 1, Qb + .5), lb(this.nearestCell, bb, Lb, Qb), this.nearestId = Yb)
      }
      endSweep(bb, Lb, Qb) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && ib(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < ib(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), ab(this.secondCell, this.firstCell), this.secondId = this.firstId, ab(this.second, this.placed[1])), this.place(bb, 0, this.nearest), ab(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(bb, Lb, Qb) ? this.place(bb, 1, this.second) : this.stopLoop(1))
      }
      pop(bb, Lb) {
        var Qb;
        if (ib(Lb[0], Lb[1], Lb[2], this.ear) > 36) return;
        const Yb = (0, mb.e)("lavaPop");
        Yb && (ab(this.popAt, Lb), null === (Qb = bb.playSound(this.localPlayerId, Yb, Nb(Fb), Nb(wb), this.popSettings)) || void 0 === Qb || Qb.setPannerAttr(Tb))
      }
      loopAt(bb) {
        return this.loops[bb] ? this.placed[bb] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Ab.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Ab.i.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(bb, Lb, Qb) {
        let {
          xs: Yb,
          ys: Vb,
          zs: Hb,
          blockIds: Sb
        } = Lb, rb = -1, fb = 81;
        for (let Tb = 0; Tb < Qb; Tb++) {
          const bb = Yb[Tb] + .5,
            Lb = Vb[Tb] + 1,
            Qb = Hb[Tb] + .5;
          if (ib(bb, Lb, Qb, this.nearest) < 25) continue;
          const Sb = this.earSq(bb, Lb, Qb);
          Sb < fb && (fb = Sb, rb = Tb)
        }
        const [mb, Ab, Fb] = this.secondCell, [wb, Xb, Gb] = this.second;
        return !!(this.loops[1] && bb.getBlockId(mb, Ab, Fb) === this.secondId && 0 === bb.getBlockId(mb, Ab + 1, Fb) && ib(wb, Xb, Gb, this.nearest) >= 25 && Math.sqrt(this.earSq(wb, Xb, Gb)) < Math.min(9, Math.sqrt(fb) + 2)) || !(rb < 0) && (lb(this.secondCell, Yb[rb], Vb[rb], Hb[rb]), this.secondId = Sb[rb], lb(this.second, Yb[rb] + .5, Vb[rb] + 1, Hb[rb] + .5), !0)
      }
      place(bb, Lb, Qb) {
        const Yb = Math.sqrt(this.earSq(Qb[0], Qb[1], Qb[2])),
          Vb = Math.max(0, Math.min(1, (9 - Yb) / 5)),
          Hb = Math.sqrt(ib(Qb[0], Qb[1] + Xb, Qb[2], this.ear)),
          Sb = .6 * Vb * Math.min(1, 4 / Hb);
        ab(this.placed[Lb], Qb);
        const rb = this.loops[Lb];
        rb ? Math.abs(Sb - this.levels[Lb]) > .002 && (this.levels[Lb] = Sb, rb.setRelativeVolume(Sb)) : (this.levels[Lb] = Sb, this.loops[Lb] = bb.playSound(this.localPlayerId, "lavaNear", Sb, 1, void 0, !0), this.volumeWatch ??= Ab.i.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Ab.i.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(bb, Lb, Qb) {
        const Yb = Lb - this.ear[1];
        return (bb - this.ear[0]) ** 2 + (Yb * (Yb > 0 ? this.upStretch : this.downStretch)) ** 2 + (Qb - this.ear[2]) ** 2
      }
      stopLoop(bb) {
        var Lb;
        null === (Lb = this.loops[bb]) || void 0 === Lb || Lb.stop(), this.loops[bb] = null
      }
    }
    const Tb = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function kb() {
      return !0
    }

    function ib(bb, Lb, Qb, Yb) {
      return (bb - Yb[0]) ** 2 + (Lb - Yb[1]) ** 2 + (Qb - Yb[2]) ** 2
    }

    function ab(bb, Lb) {
      bb[0] = Lb[0], bb[1] = Lb[1], bb[2] = Lb[2]
    }

    function lb(bb, Lb, Qb, Yb) {
      bb[0] = Lb, bb[1] = Qb, bb[2] = Yb
    }

    function Nb(bb) {
      let [Lb, Qb] = bb;
      return Lb + Math.random() * (Qb - Lb)
    }
    const sb = 17,
      xb = Math.ceil(4.25),
      zb = 64,
      Pb = 6 - .3 * Math.SQRT2,
      gb = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: Hb.g.Add,
        soft: !1
      },
      Jb = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: Hb.g.Add,
        soft: !1
      },
      eb = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: Hb.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Kb = {
        ...eb,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      pb = [.45, 0, .45],
      Mb = [.04, 0, .04],
      ob = [.08, 0, .08],
      jb = [.35, 0, .35];

    function Ib(bb, Lb) {
      return Math.ceil((Lb * bb.life[1] + 1) * bb.count)
    }
    const Eb = Ib(gb, 4),
      Ob = Ib(Jb, .5),
      Bb = Ib(eb, .5),
      hb = Ib(Kb, .6);

    function tb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      bb.xs[Lb] = Qb, bb.ys[Lb] = Yb, bb.zs[Lb] = Vb, bb.blockIds[Lb] = Hb, bb.surfaceYs[Lb] = Sb
    }

    function Cb() {
      return {
        xs: new Int32Array(zb),
        ys: new Int32Array(zb),
        zs: new Int32Array(zb),
        blockIds: new Uint16Array(zb),
        surfaceYs: new Float32Array(zb)
      }
    }
    class qb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = bb, this.sounds = Lb, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Sb.k)(), this.embers = new rb.e(gb, Eb, pb), this.pops = new rb.e(Jb, Ob, Mb), this.popSmoke = new rb.e(eb, Bb, ob), this.smoke = new rb.e(Kb, hb, jb), this.live = Cb(), this.count = 0, this.next = Cb(), this.seen = 0, this.nearLive = Cb(), this.nearCount = 0, this.nearNext = Cb(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(xb * sb), this.heights = new Int32Array(xb * sb), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Qb of (0, Sb.f)("lava")) this.lava[Qb] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(bb, Lb) {
        this.frame++;
        const Qb = bb.particlesEnabled();
        if (Qb || this.sounds) {
          if (this.band < 4) this.sweepBand(bb);
          else {
            const Lb = performance.now();
            if (Lb - this.lastSweepMs >= 500) {
              const Qb = bb.getPositionView(this.localPlayerId);
              if (!Qb) return void this.reset();
              this.lastSweepMs = Lb, this.startSweep(Qb), this.sweepBand(bb)
            }
          }
          this.emit(bb, Math.min(Lb, 250) / 1e3, Qb)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var bb;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (bb = this.sounds) || void 0 === bb || bb.stop()
      }
      startSweep(bb) {
        var Lb;
        this.x0 = Math.floor(bb[0]) - 8, this.y0 = Math.floor(bb[1]) - 5, this.z0 = Math.floor(bb[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = bb[0], this.ear[1] = bb[1] + Xb, this.ear[2] = bb[2], this.feetY = bb[1], this.band = 0, null === (Lb = this.sounds) || void 0 === Lb || Lb.beginSweep(bb, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(bb) {
        const {
          ids: Lb,
          heights: Qb,
          next: Yb,
          nearNext: Vb,
          ear: Hb,
          x0: rb,
          y0: fb
        } = this, mb = this.z0 + this.band * xb, Ab = Math.min(mb + xb, this.z0 + sb), Fb = (Ab - mb) * sb;
        bb.readColumnTops(rb, mb, rb + sb, Ab, fb, fb + 5 + 3 + 1, this.lava, Lb, Qb);
        const wb = bb.drawsLoweredFluidTops();
        for (let Tb = 0; Tb < Fb; Tb++) {
          var Xb;
          const fb = Lb[Tb];
          if (0 === fb) continue;
          const Ab = rb + Tb % sb,
            Fb = Qb[Tb],
            Gb = mb + Math.floor(Tb / sb);
          if (!bb.isBlockInLoadedChunk(Ab, Fb + 1, Gb) || 0 !== bb.getBlockId(Ab, Fb + 1, Gb)) continue;
          null === (Xb = this.sounds) || void 0 === Xb || Xb.offer(Ab, Fb, Gb, fb), this.seen++;
          const kb = this.seen <= zb ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            ib = Fb + 1 - (wb ? (this.fluidColumn[fb] & Sb.c) / 16 : 0);
          kb < zb && tb(Yb, kb, Ab, Fb, Gb, fb, ib);
          const ab = Ab + .5 - Hb[0],
            lb = Gb + .5 - Hb[2],
            Nb = Math.max(Math.abs(ib - Hb[1]), Math.abs(ib - this.feetY));
          if (ab * ab + Nb * Nb + lb * lb <= Pb * Pb) {
            this.nearSeen++;
            const bb = this.nearSeen <= zb ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            bb < zb && tb(Vb, bb, Ab, Fb, Gb, fb, ib)
          }
        }
        var Gb;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, zb), this.next = this.live, this.live = Yb, this.nearCount = Math.min(this.nearSeen, zb), this.nearNext = this.nearLive, this.nearLive = Vb, null === (Gb = this.sounds) || void 0 === Gb || Gb.endSweep(bb, Yb, this.count))
      }
      emit(bb, Lb, Qb) {
        const Yb = this.count;
        if (0 === Yb) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Vb;
        (this.emberBudget = ub(this.emberBudget, Yb, 3, 4, Lb), this.popBudget = ub(this.popBudget, this.nearCount, 14, .5, Lb), this.smokeBudget = ub(this.smokeBudget, Yb, 6, .6, Lb), Qb && this.emberBudget >= 1 && this.pickCell(bb, this.live, Yb, 0) && this.embers.emit(bb, this.centre, this.frame) && this.emberBudget--, Qb && this.smokeBudget >= 1 && this.pickCell(bb, this.live, Yb, 0) && this.smoke.emit(bb, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(bb, this.nearLive, this.nearCount, .3) && (!Qb || this.pops.emit(bb, this.centre, this.frame))) && (Qb && this.popSmoke.emit(bb, this.centre, this.frame), null === (Vb = this.sounds) || void 0 === Vb || Vb.pop(bb, this.centre), this.popBudget--)
      }
      pickCell(bb, Lb, Qb, Yb) {
        const Vb = Math.floor(Math.random() * Qb),
          Hb = Lb.xs[Vb],
          Sb = Lb.ys[Vb],
          rb = Lb.zs[Vb];
        if (bb.getBlockId(Hb, Sb, rb) !== Lb.blockIds[Vb] || 0 !== bb.getBlockId(Hb, Sb + 1, rb)) return !1;
        const fb = this.centre;
        return fb[0] = Hb + .5 + Yb * (2 * Math.random() - 1), fb[1] = Lb.surfaceYs[Vb], fb[2] = rb + .5 + Yb * (2 * Math.random() - 1), !0
      }
    }

    function ub(bb, Lb, Qb, Yb, Vb) {
      return Math.min(bb + Math.min(Lb / Qb, Yb) * Vb, 2)
    }

    function cb(bb, Lb) {
      let Qb;
      const Hb = new qb(bb, new Gb(bb, Lb));
      return {
        onCreate(bb) {
          Qb = bb,
            function() {
              return "undefined" !== typeof window && (bb = (0, Vb.isMobile)(), Lb = (0, Yb.d)(), bb && null !== Lb && yb.has(Lb));
              var bb, Lb
            }() && Hb.drawNoParticles()
        },
        onAfterRender(bb) {
          Hb.onAfterRender(Qb, bb)
        },
        onClose() {
          Hb.dispose()
        }
      }
    }
    const yb = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  10924: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Vb
    });
    var Yb = Qb(30);
    const Vb = "localBlockBroken";

    function Hb() {
      return {
        onPlayerChangeBlock(bb, Lb, Qb, Hb, Sb, rb) {
          "Air" === rb && Yb.i.YF(Vb)
        }
      }
    }
  },
  42176: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      e: () => Hb
    });
    const Yb = 1 / .6,
      Vb = {
        kind: "smokePuff"
      };
    class Hb {
      constructor(bb, Lb, Qb) {
        this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
      }
      emit(bb, Lb, Qb) {
        let Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
          var Qb;
          const [
            [Hb, Sb, rb],
            [fb, mb, Ab]
          ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
          return {
            texture: null !== (Qb = bb.texture) && void 0 !== Qb ? Qb : bb.soft ? Vb : "square_particle",
            capacity: Lb,
            minLifeTime: bb.life[0] / Yb,
            maxLifeTime: bb.life[1] / Yb,
            minEmitPower: bb.power[0] * Yb,
            maxEmitPower: bb.power[1] * Yb,
            minSize: bb.size[0],
            maxSize: bb.size[1],
            emitRate: 0,
            gravity: [0, bb.lift * Yb * Yb, 0],
            dir1: [-bb.spread, 1, -bb.spread],
            dir2: [bb.spread, 1, bb.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Hb, Sb, rb, Fb],
              maxColor: [fb, mb, Ab, wb]
            }, {
              timeFraction: 1,
              minColor: [Hb, Sb, rb, 0],
              maxColor: [fb, mb, Ab, 0]
            }],
            blendMode: bb.blendMode
          }
        }(this.style, this.capacity), {
          pos: Lb,
          half: this.half
        })), this.particles.moveTo(Lb, this.half), this.particles.emit(Hb)), !0)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var bb;
        null === (bb = this.particles) || void 0 === bb || bb.stop(), this.particles = null
      }
    }
  },
  40424: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return null === bb || null === Lb ? bb === Lb : bb[0] === Lb[0] && bb[1] === Lb[1] && bb[2] === Lb[2]
    }

    function Vb(bb) {
      return [bb[0] + .5, bb[1] + .5, bb[2] + .5]
    }
    Qb.d(Lb, {
      c: () => Vb,
      g: () => Yb
    })
  },
  41369: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => kb,
      d: () => Tb,
      e: () => lb,
      f: () => Xb,
      g: () => Fb,
      i: () => rb,
      k: () => ib,
      l: () => fb,
      o: () => wb
    });
    var Yb = Qb(11577),
      Vb = Qb(11506);
    const Hb = Yb.s.map((bb => {
        const Lb = (0, Yb.l)(bb.source, bb.reach).map((bb => Vb.f[bb].id)),
          Qb = "water" === bb.family;
        return Object.freeze({
          name: bb.kind,
          family: bb.family,
          reach: bb.reach,
          stepTicks: Qb ? 5 : 10,
          slopeDistance: Qb ? 4 : 2,
          sourceId: Vb.f[bb.source].id,
          fallingId: Vb.f[(0, Yb.i)(bb.source)].id,
          flowingIds: Object.freeze(Lb),
          makesSources: Qb,
          stillId: Vb.f[bb.still].id
        })
      })),
      Sb = new Map;
    for (const Nb of Hb) Sb.set(Nb.sourceId, Object.freeze({
      kind: Nb,
      state: "source",
      distance: 0
    })), Sb.set(Nb.fallingId, Object.freeze({
      kind: Nb,
      state: "falling",
      distance: 0
    })), Nb.flowingIds.forEach(((bb, Lb) => {
      Sb.set(bb, Object.freeze({
        kind: Nb,
        state: "flowing",
        distance: Lb + 1
      }))
    }));

    function rb(bb) {
      return Hb.find((Lb => Lb.name === bb))
    }

    function fb(bb) {
      return null === bb ? void 0 : Sb.get(bb)
    }
    const mb = new Uint8Array(65536);
    for (const [Nb, sb] of Sb) mb[Nb] = "source" === sb.state ? 1 : 2;
    const Ab = new Map;
    for (const Nb of Hb) Ab.set(Nb.stillId, Nb.family);

    function Fb(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = fb(bb)) || void 0 === Qb ? void 0 : Qb.kind.family) && void 0 !== Lb ? Lb : wb(bb)
    }

    function wb(bb) {
      var Lb;
      return null === bb ? null : null !== (Lb = Ab.get(bb)) && void 0 !== Lb ? Lb : null
    }
    Vb.f.Obsidian.id, Vb.f["Messy Stone"].id;

    function Xb(bb) {
      return Hb.filter((Lb => Lb.family === bb)).flatMap((bb => [bb.stillId, bb.sourceId, bb.fallingId, ...bb.flowingIds]))
    }
    const Gb = 64,
      Tb = 48,
      kb = 15;

    function ib() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let bb = 0;
        for (const Lb of Hb) bb = Math.max(bb, Lb.stillId, Lb.sourceId, Lb.fallingId, ...Lb.flowingIds);
        return bb
      }() + 1;
      const Lb = new Uint8Array(bb);
      for (const Yb of Hb) {
        const Vb = ("water" === Yb.family ? 1 : 2) << 4;
        for (const Qb of [Yb.stillId, Yb.sourceId]) Qb < bb && (Lb[Qb] = Vb);
        for (const Hb of [Yb.fallingId, ...Yb.flowingIds]) Hb < bb && (Lb[Hb] = Vb | Gb | ("flowing" !== (Qb = Sb.get(Hb)).state ? 0 : 2 + Math.round(12 * Qb.distance / Qb.kind.reach)))
      }
      var Qb;
      return Lb
    }
    let ab = null;

    function lb() {
      return ab ??= ib(), ab
    }
  },
  6878: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      g: () => Yb,
      k: () => Hb,
      l: () => fb,
      o: () => Sb
    });
    const Yb = ["sine", "triangle", "square", "sawtooth"],
      Vb = 55,
      Hb = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function Sb(bb) {
      return "string" !== typeof bb ? bb : Object.hasOwn(Hb, bb) ? Hb[bb] : null
    }

    function rb(bb, Lb, Qb) {
      return Math.min(Qb, Math.max(Lb, bb))
    }

    function fb(bb) {
      const Lb = rb(bb.durationMs, 10, 500),
        Qb = rb(bb.attackMs, 0, Lb),
        {
          intonation: Vb
        } = bb;
      return {
        waveform: Yb.includes(bb.waveform) ? bb.waveform : "sine",
        pitchHz: rb(bb.pitchHz, 20, 4e3),
        glideSemitones: rb(bb.glideSemitones, -24, 24),
        durationMs: Lb,
        attackMs: Qb,
        releaseMs: rb(bb.releaseMs, 0, Lb - Qb),
        lowpassHz: null === bb.lowpassHz ? null : rb(bb.lowpassHz, 20, 2e4),
        volume: rb(bb.volume, 0, 2),
        intonation: {
          variationSemitones: rb(Vb.variationSemitones, 0, 6),
          declineSemitones: rb(Vb.declineSemitones, 0, 12),
          questionRiseSemitones: rb(Vb.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: rb(Vb.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: rb(bb.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);