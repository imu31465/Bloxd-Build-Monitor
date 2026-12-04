export const id = 36;
export const ids = [36];
export const modules = {
  41097: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      d: () => Ps,
      f: () => zs,
      h: () => as,
      k: () => bs,
      o: () => gs,
      q: () => vs,
      r: () => Fs,
      t: () => Ys
    });
    const Ps = 1.001,
      as = .501,
      Ys = .025,
      bs = .75,
      gs = .375,
      vs = 1 - (1 - bs) / (1 - gs);

    function Fs(ss) {
      return ss * (1 - gs) / (1 - gs * ss)
    }
    const zs = .08,
      Xs = 4;

    function ds() {
      const ss = as,
        Ms = Ys,
        qs = ss - Ms / 2,
        Ps = (2 * ss - 2 * Ms) / (2 * Xs - 1),
        bs = [];
      for (const as of [-qs, qs])
        for (const Ys of [-qs, qs])
          for (let qs = 0; qs < Xs; qs++) {
            const gs = -ss + Ms + Ps * (2 * qs + .5);
            bs.push([Ps, Ms, Ms, gs, as, Ys]), bs.push([Ms, Ps, Ms, as, gs, Ys]), bs.push([Ms, Ms, Ps, as, Ys, gs])
          }
      for (const as of [-qs, qs])
        for (const ss of [-qs, qs])
          for (const Ps of [-qs, qs]) bs.push([Ms, Ms, Ms, as, ss, Ps]);
      return bs
    }
  },
  42279: (ss, Ms, qs) => {
    function Ps(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function as(ss) {
      const Ms = ss.particles;
      return {
        opts: {
          texture: Ms.texture,
          capacity: Ms.capacity,
          minLifeTime: Ms.minLifeTime,
          maxLifeTime: Ms.maxLifeTime,
          minSize: Ms.minSize,
          maxSize: Ms.maxSize,
          minEmitPower: Ms.minEmitPower,
          maxEmitPower: Ms.maxEmitPower,
          emitRate: Ms.emitRate,
          gravity: Ps(Ms.gravity),
          dir1: Ps(Ms.dir1),
          dir2: Ps(Ms.dir2),
          colorGradients: Ms.colorGradients,
          blendMode: Ms.blendMode
        },
        half: [Ms.width / 2, Ms.height / 2, Ms.depth / 2]
      }
    }
    qs.d(Ms, {
      e: () => as
    })
  },
  42275: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => Ps
    });
    const Ps = 130,
      as = {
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
          hat_41: 144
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
  40284: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      e: () => Fs,
      f: () => vs,
      g: () => bs
    });
    var Ps = qs(110);
    const as = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ys = "PetRoot";
    let bs = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gs = as;
    new Map, new Map, new Map;

    function vs(ss) {
      var Ms;
      return null !== (Ms = (0, Ps.b)(bs, ss)) && void 0 !== Ms ? Ms : null
    }

    function Fs(ss) {
      var Ms;
      return null !== (Ms = (0, Ps.b)(gs, ss)) && void 0 !== Ms ? Ms : null
    }
  },
  42272: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      e: () => Fs,
      h: () => vs,
      l: () => Xs
    });
    var Ps = qs(110),
      as = qs(3482),
      Ys = qs(42275);
    const bs = ["hat", "head"];
    class gs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.WJ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var Ms;
        const {
          feet: qs,
          heading: Ps,
          tuning: as
        } = ss, Ys = Math.min(Math.max(ss.dt, 0), .1), {
          pose: bs,
          WJ: gs,
          target: Fs
        } = this;
        if (this.started && Ys > 0) {
          const ss = Math.hypot(qs[0] - this.lastFeet[0], qs[1] - this.lastFeet[1], qs[2] - this.lastFeet[2]);
          this.speed += (ss / Ys - this.speed) * Math.min(Ys / .15, 1)
        }
        this.lastFeet[0] = qs[0], this.lastFeet[1] = qs[1], this.lastFeet[2] = qs[2];
        const zs = this.speed > .3;
        this.stillS = zs ? 0 : this.stillS + Ys;
        const ds = this.stillS >= .6 && !this.tricking(as) ? "perched" : "flying";
        "flying" === ds && "perched" === bs.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Ys, this.stepTrick(as, "flying" === ds && zs && this.sinceTakeOffS >= .4, Ys), bs.mode = ds, bs.moving = zs;
        const os = Math.sin(Ps),
          Bs = Math.cos(Ps);
        "perched" === ds ? (Xs(Fs, qs, as.perchOffset, os, Bs), Fs[1] += ss.headTopY - qs[1]) : (Xs(Fs, qs, as.followOffset, os, Bs), Fs[1] += vs(as, ss.timeS));
        const {
          pos: Os
        } = bs, is = Math.hypot(Fs[0] - Os[0], Fs[1] - Os[1], Fs[2] - Os[2]);
        if (!this.started || is > 8 || "perched" === ds && (this.perchLocked || is < .05)) this.perchLocked = this.started && "perched" === ds, Os[0] = Fs[0], Os[1] = Fs[1], Os[2] = Fs[2], gs[0] = gs[1] = gs[2] = 0;
        else {
          const ss = as.followStiffness;
          for (let Ms = 0; Ms < 3; Ms++) gs[Ms] += (ss * ss * (Fs[Ms] - Os[Ms]) - 2 * ss * gs[Ms]) * Ys, Os[Ms] += gs[Ms] * Ys
        }
        const Ds = Ps + as.yawOffset;
        var ts;
        return this.started ? bs.yaw += ((ts = Ds - bs.yaw) - 2 * Math.PI * Math.round(ts / (2 * Math.PI))) * Math.min(8 * Ys, 1) : bs.yaw = Ds, this.started = !0, bs.seated = "perched" === ds && this.perchLocked, bs.clip = null === (Ms = as.clips) || void 0 === Ms ? void 0 : Ms[this.Ys(ds, as)], bs
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, Ms, qs) {
        var Ps;
        this.trickS += qs;
        const {
          trick: as
        } = ss;
        as && void 0 !== (null === (Ps = ss.clips) || void 0 === Ps ? void 0 : Ps.trick) && Ms && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(as)), this.untilTrickS -= qs, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(as)))
      }
      trickGap(ss) {
        let {
          minGapS: Ms,
          maxGapS: qs
        } = ss;
        return Ms + (qs - Ms) * this.random()
      }
      Ys(ss, Ms) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(Ms) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function vs(ss, Ms) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * Ms)
    }

    function Fs(ss, Ms) {
      let qs = Ys.h;
      for (const gs of bs) {
        const bs = ss[gs];
        if (void 0 === bs) continue;
        const vs = (0, Ps.b)(Ys.d[gs], bs);
        void 0 !== vs && vs > qs && !zs((0, Ps.b)(as.f[gs], bs), Ms) && (qs = vs)
      }
      return (qs - Ys.h) / 64
    }

    function zs(ss, Ms) {
      var qs;
      const Ps = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== qs ? qs : [];
      return Ps.length > 0 && Ps.every((ss => {
        var qs, Ps;
        return null !== (qs = null === (Ps = ss.hideOnArmourPartsEquip) || void 0 === Ps ? void 0 : Ps.some(Ms)) && void 0 !== qs && qs
      }))
    }

    function Xs(ss, Ms, qs, Ps, as) {
      const [Ys, bs, gs] = qs;
      ss[0] = Ms[0] + Ys * as + gs * Ps, ss[1] = Ms[1] + bs, ss[2] = Ms[2] - Ys * Ps + gs * as
    }
  },
  6562: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => xs,
      e: () => ks
    });
    var Ps = qs(6570),
      as = qs(436);
    const Ys = 120,
      bs = 260,
      gs = 1.15,
      vs = 1.2,
      Fs = 2,
      zs = 1.08,
      Xs = .8,
      ds = .95,
      os = 8,
      Bs = "[\"')\\]\u300d\u300f\uff09]*",
      Os = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Bs}$`),
      is = new RegExp(`[?\uff1f]${Bs}$`),
      Ds = new RegExp(`[!\uff01]${Bs}$`),
      ts = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Gs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Zs = new RegExp(`[${Gs}]`),
      Us = new RegExp(`[${Gs}]|[^${Gs}]+`, "g"),
      Qs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ws(ss) {
      let Ms = 2166136261;
      for (let qs = 0; qs < ss.length; qs++) Ms ^= ss.charCodeAt(qs), Ms = Math.imul(Ms, 16777619);
      return (Ms >>> 0) / 4294967295 * 2 - 1
    }

    function Es(ss) {
      var Ms;
      if (Zs.test(ss)) return 1;
      const qs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Ps = qs.replace(/[^0-9]/g, "");
      if (Ps.length > 0 && !/\p{L}/u.test(qs)) return Math.min(Ps.length, 4);
      const as = null !== (Ms = qs.match(Qs)) && void 0 !== Ms ? Ms : [];
      if (0 === as.length) {
        var Ys, bs;
        const ss = null !== (Ys = null === (bs = qs.match(/\p{L}/gu)) || void 0 === bs ? void 0 : bs.length) && void 0 !== Ys ? Ys : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), os)
      }
      const gs = qs.replace(/[^\p{L}]/gu, ""),
        vs = as.length > 1 && "e" === as.at(-1) && gs.endsWith("e") && !gs.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(as.length - (vs ? 1 : 0), os)
    }

    function cs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ss(ss) {
      const Ms = ss.replace(/[^\p{L}]/gu, "");
      return Ms.length >= 2 && Ms === Ms.toUpperCase() && Ms !== Ms.toLowerCase()
    }

    function ps(ss, Ms) {
      var qs;
      const os = Ms && (0, Ps.m)(Ms),
        Bs = null !== (qs = null === os || void 0 === os ? void 0 : os.syllableMs) && void 0 !== qs ? qs : Ps.e,
        Gs = function(ss) {
          const Ms = [];
          for (const Ps of (0, as.qc)(ss))
            if ("string" === typeof Ps)
              for (const ss of Ps.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  Ms.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!Zs.test(ss)) {
                  Ms.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let Ps = !0;
                for (const as of null !== (qs = ss.match(Us)) && void 0 !== qs ? qs : []) {
                  var qs;
                  const ss = Ms.at(-1);
                  Ps || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || Zs.test(as) || /[\p{L}\p{N}]/u.test(as) ? (Ps || Ms.push({
                    kind: "space",
                    text: "\u200b"
                  }), Ms.push({
                    kind: "word",
                    text: as,
                    delayMs: 0
                  }), Ps = !1) : ss.text += as
                }
              } else Ms.push({
                kind: "icon",
                text: Ps.icon,
                delayMs: 0
              });
          return Ms
        }(ss),
        Qs = [];
      let ps = [];
      for (const Ps of Gs) "space" !== Ps.kind && (ps.push(Ps), Os.test(Ps.text) && (Qs.push(ps), ps = []));
      Qs.push(ps);
      const Hs = [];
      let Ks = 0;
      for (const Ps of Qs) {
        var ns, Is;
        const ss = null !== (ns = null === (Is = Ps.at(-1)) || void 0 === Is ? void 0 : Is.text) && void 0 !== ns ? ns : "",
          Ms = is.test(ss),
          qs = Ds.test(ss),
          as = Ps.map((ss => "word" === ss.kind ? Es(ss.text) : 1)),
          Gs = as.findLastIndex((ss => ss > 0));
        for (const [is, Ds] of Ps.entries()) {
          const ss = "word" === Ds.kind,
            Ps = as[is];
          Ds.delayMs = Ks;
          for (let as = 0; os && as < Ps; as++) {
            const {
              intonation: Ys
            } = os;
            let bs = Gs > 0 ? -Ys.declineSemitones * (is / Gs) : 0;
            bs += Ws(`${cs(Ds.text)}|${as}`) * Ys.variationSemitones;
            const Os = Math.min(1, Ys.variationSemitones);
            let ts = os.glideSemitones,
              Zs = 1;
            qs && (bs += Ys.exclaimLiftSemitones, Zs *= gs), Ms && is === Gs && (bs += Ys.questionRiseSemitones * (Ps > 1 ? .5 + .5 * as / (Ps - 1) : 1), as === Ps - 1 && (ts = Math.abs(ts) + Ys.questionRiseSemitones / 2)), ss && Ss(Ds.text) && (bs += Fs * Os, Zs *= vs), Ps > 1 && 0 === as && (bs += Xs * Os, Zs *= zs), Hs.push({
              atMs: Ks + as * Bs,
              semitones: bs,
              glideSemitones: ts,
              durationMs: as < Ps - 1 ? Math.min(os.durationMs, Bs * ds) : os.durationMs,
              level: Zs
            })
          }
          Ks += Ps * Bs + (Os.test(Ds.text) ? bs : ts.test(Ds.text) ? Ys : 0)
        }
      }
      return {
        pieces: Gs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: Hs
      }
    }
    var Hs = qs(1467),
      Ks = qs(1511),
      ns = qs(2380);

    function Is(ss) {
      if ("string" === typeof ss) return ss;
      const Ms = Ks.f.get().getCurrentLanguageCode();
      return (0, Hs.w)(Ms, ss.translationKey, (0, Hs.t)(ss.params, ns.c.shown))
    }

    function ks(ss) {
      const Ms = void 0 === ss.voice ? null : (0, Ps.q)(ss.voice),
        qs = Ms && (0, Ps.m)(Ms);
      return {
        plan: ps(Is(ss.line), qs),
        synth: qs
      }
    }

    function xs(ss) {
      const Ms = [];
      let qs = [];
      for (const [as, Ys] of ss.entries()) {
        var Ps;
        "space" === Ys.kind && (" " !== Ys.text || "icon" !== (null === (Ps = ss[as + 1]) || void 0 === Ps ? void 0 : Ps.kind)) ? (qs.length > 0 && Ms.push(qs), Ms.push([Ys]), qs = []) : qs.push(Ys)
      }
      return qs.length > 0 && Ms.push(qs), Ms
    }
  },
  6573: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      f: () => Xs
    });
    var Ps = qs(6575),
      as = qs(25);
    const Ys = .25,
      bs = .85,
      gs = .02,
      vs = .01;

    function Fs(ss, Ms, qs, Ps, as, Ys, gs) {
      const {
        waveform: vs,
        pitchHz: Fs,
        attackMs: zs,
        releaseMs: Xs,
        lowpassHz: ds
      } = qs, os = as + Ps.durationMs / 1e3, Bs = Fs * 2 ** (Ps.semitones / 12), Os = ss.createOscillator();
      Os.type = vs, Os.frequency.setValueAtTime(Bs, as), Os.frequency.exponentialRampToValueAtTime(Bs * 2 ** (Ps.glideSemitones / 12), os);
      const is = as + Math.min(zs, Ps.durationMs) / 1e3,
        Ds = ss.createGain();
      Ds.gain.setValueAtTime(0, as), Ds.gain.linearRampToValueAtTime(Ys, is), Ds.gain.linearRampToValueAtTime(Ys * bs, Math.max(is, os - Xs / 1e3)), Ds.gain.linearRampToValueAtTime(0, os);
      const ts = [Os];
      if (null !== ds) {
        const Ms = ss.createBiquadFilter();
        Ms.type = "lowpass", Ms.frequency.value = ds, ts.push(Ms)
      }
      ts.push(Ds, Ms);
      for (let bs = 1; bs < ts.length; bs++) ts[bs - 1].connect(ts[bs]);
      return Os.onended = () => {
        for (const ss of ts.slice(0, -1)) ss.disconnect();
        gs()
      }, Os.start(as), Os.stop(os), Os
    }

    function zs(ss, Ms, qs, Ps, as, bs) {
      if (0 === Ps.length) return bs(), () => {};
      const zs = Ys * qs.volume * as,
        Xs = ss.createGain();
      Xs.connect(Ms);
      const ds = ss.currentTime + gs,
        os = new Set;
      for (const Ys of Ps) {
        const Ms = Fs(ss, Xs, qs, Ys, ds + Ys.atMs / 1e3, zs * Ys.level, (() => {
          os.delete(Ms), 0 === os.size && (Xs.disconnect(), bs())
        }));
        os.add(Ms)
      }
      return () => {
        const Ms = ss.currentTime;
        Xs.gain.setTargetAtTime(0, Ms, vs);
        for (const ss of os) try {
          ss.stop(Ms + 5 * vs)
        } catch {}
      }
    }

    function Xs(ss, Ms) {
      var qs;
      const Ys = Ps.Howler.ctx,
        bs = Ps.Howler.masterGain;
      if (!Ys || !bs || !as.d.get("soundOnFromAd")) return () => {};
      const gs = Ps.Howler;
      return null === (qs = gs._autoResume) || void 0 === qs || qs.call(gs), zs(Ys, bs, ss, Ms, as.d.get("soundVolume"), (() => {
        var ss;
        null === (ss = gs._autoSuspend) || void 0 === ss || ss.call(gs)
      }))
    }
  },
  42257: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      closeClientGame: () => hM,
      createDefaultClientPlugins: () => eM
    });
    var Ps = qs(450);

    function as() {
      let ss;
      return {
        onCreate(Ms) {
          ss = Ms
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Ms, qs, as, Ys, bs, gs) {
          var vs, Fs;
          if ("Iron Chest" !== ss.getMetaInfo(bs).rootName) return;
          if (!ss.hasEffect(Ms, "Thief")) return;
          const zs = ss.getBlockData(qs, as, Ys);
          return ss.getPlayerDbId(Ms) !== (null === zs || void 0 === zs || null === (vs = zs.persisted) || void 0 === vs || null === (Fs = vs.shared) || void 0 === Fs ? void 0 : Fs.ownerDbId) ? (ss.sendMessage(Ms, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Ps.G.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Ys = qs(3373),
      bs = qs(789);
    const gs = 8.4,
      vs = 1e-4,
      Fs = .15,
      zs = .04,
      Xs = [.12, .04, .12],
      ds = 26,
      os = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: vs,
        maxLifeTime: vs,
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
        blendMode: Ys.c.Standard
      },
      Bs = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: ds,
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
        blendMode: Ys.c.Standard
      },
      Os = [0, 0, 0],
      is = [0, 0, 0];

    function Ds(ss) {
      const Ms = new Map;
      let qs = null;

      function Ps(ss) {
        var Ms, qs;
        null === (Ms = ss.bubbles) || void 0 === Ms || Ms.stop(), null === (qs = ss.fish) || void 0 === qs || qs.stop()
      }

      function as(qs) {
        if (!qs.readDrawnPosition(ss, is)) {
          for (const ss of Ms.values()) {
            var Ps;
            null === (Ps = ss.bubbles) || void 0 === Ps || Ps.setEmitRate(0)
          }
          return
        }
        const as = performance.now();
        for (const [ss, bs] of Ms) {
          var Ys;
          if (null === (Ys = bs.bubbles) || void 0 === Ys || Ys.setEmitRate(0), !qs.readDrawnPosition(ss, Os)) continue;
          if (!((Os[0] - is[0]) ** 2 + (Os[1] - is[1]) ** 2 + (Os[2] - is[2]) ** 2 < 900)) continue;
          const Ms = Math.max(0, bs.biteAt - as),
            Ps = bs.approachDurationMs > 0 ? Math.min(1, 1 - Ms / bs.approachDurationMs) : 1,
            vs = (bs.approachDurationMs - Ms) / 1e3,
            Ds = bs.phase + .25 * Math.sin(1.7 * vs + bs.phase),
            ts = Math.min(bs.approachDurationMs / 3e3 * 2.8, gs) * (1 - Ps) * (1 + .15 * Math.sin(2.1 * vs + bs.phase)),
            Gs = Math.min(1, 4 * (1 - Ps)),
            Zs = (.45 * Math.sin(4.1 * vs + bs.phase) + .18 * Math.sin(9.7 * vs + 2 * bs.phase)) * Gs,
            Us = Os[0] + Math.cos(Ds) * ts - Math.sin(Ds) * Zs,
            Qs = Math.ceil(bs.surfaceY),
            Ws = Os[2] + Math.sin(Ds) * ts + Math.cos(Ds) * Zs,
            {
              fishAt: Es,
              bubblesAt: cs
            } = bs;
          Es[0] = cs[0] = Us, Es[1] = Qs + Fs, cs[1] = Qs + zs, Es[2] = cs[2] = Ws, bs.fish ??= qs.createParticles(os, {
            pos: Es
          }), bs.fish.moveTo(Es), bs.fish.emit(1), bs.bubbles ??= qs.createParticles(Bs, {
            pos: cs,
            half: Xs
          }), bs.bubbles.moveTo(cs), bs.bubbles.setEmitRate(ds + 32 * (.5 + .5 * Math.sin(9 * vs + bs.phase)) ** 4 + 13 * Ps)
        }
      }
      return {
        onCreate(ss) {
          qs = ss
        },
        onAfterRender() {
          qs && as(qs)
        },
        onClose() {
          for (const ss of Ms.values()) Ps(ss);
          Ms.clear(), qs = null
        },
        onReceivedMessageFromServer(ss, qs) {
          if (ss !== bs.y) return;
          const {
            hookId: as,
            waiting: Ys
          } = qs;
          if (Ys) Ms.has(as) || Ms.set(as, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Ys.remainingMs,
            approachDurationMs: Ys.durationMs,
            surfaceY: Ys.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ss = Ms.get(as);
            ss && Ps(ss), Ms.delete(as)
          }
        }
      }
    }
    var ts = qs(6573),
      Gs = qs(6562);

    function Zs(ss) {
      let Ms, qs = null,
        Ps = null;
      const as = () => {
        var ss;
        null === (ss = Ps) || void 0 === ss || ss(), Ps = null
      };
      return {
        onCreate(Ps) {
          Ms = Ps, qs = Ms.getClientOption(ss, "dialogue")
        },
        onAfterRender() {
          if (!Ms) return;
          const Ys = Ms.getClientOption(ss, "dialogue");
          if (Ys === qs) return;
          if (qs = Ys, as(), !Ys || !1 === Ys.animateIn) return;
          const {
            plan: bs,
            synth: gs
          } = (0, Gs.e)(Ys);
          gs && (Ps = (0, ts.f)(gs, bs.blips))
        },
        onClose: as
      }
    }
    var Us = qs(42266);
    const Qs = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Ws = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Es = [0, 1, 2, 0, 2, 3];

    function cs(ss, Ms, qs) {
      var Ps;
      let [as, Ys, bs] = Ms;
      if (ss.hasPackModel("Furnace")) return null;
      const gs = ((null !== (Ps = ss.getMetaInfo(qs).rot) && void 0 !== Ps ? Ps : 1) - 1) * Math.PI / 2,
        vs = Math.PI + gs,
        Fs = Math.cos(vs),
        zs = Math.sin(vs),
        Xs = [];
      for (const [Bs, Os] of Qs) Xs.push(Bs * Fs, Os, -Bs * zs);
      const ds = {
          positions: Xs,
          indices: Es,
          uvs: Ws
        },
        os = [as + .5 + .51 * Math.sin(gs), Ys + .375, bs + .5 + .51 * Math.cos(gs)];
      return ss.createGameMesh(ds, {
        kind: "furnaceFire"
      }, os)
    }

    function Ss(ss) {
      return Math.floor(ss / 200) % 3
    }

    function ps(ss, Ms, qs) {
      ss.setGameMesh(Ms, {
        uvOffset: [0, qs / 3]
      })
    }
    const Hs = [.12, .025, .12],
      Ks = [{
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
          blendMode: Ys.c.Standard,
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
          blendMode: Ys.c.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class ns {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ss, Ms) {
        const qs = ss.getBlockId(Ms[0], Ms[1], Ms[2]);
        if ("Furnace" !== ss.getMetaInfo(qs).rootName) return;
        const Ps = performance.now();
        let as = this.smokes.find((ss => ss.pos[0] === Ms[0] && ss.pos[1] === Ms[1] && ss.pos[2] === Ms[2] && ss.Jz === qs));
        if (as || (as = {
            pos: [Ms[0], Ms[1], Ms[2]],
            Jz: qs,
            endMs: Ps,
            lastBurstMs: -1 / 0,
            pending: new Array(Ks.length).fill(0),
            fire: cs(ss, Ms, qs)
          }, this.smokes.push(as), null !== as.fire && (ps(ss, as.fire, Ss(Ps)), this.shownFireFrame = -1)), as.endMs = Ps + 6e3, this.smokes.length > 4) {
          const Ms = this.smokes.reduce(((ss, Ms) => Ms.endMs < ss.endMs ? Ms : ss));
          Is(ss, Ms), this.smokes.splice(this.smokes.indexOf(Ms), 1)
        }
        Ps - as.lastBurstMs >= 300 && (as.lastBurstMs = Ps, Ks.forEach(((ss, Ms) => {
          as.pending[Ms] += ss.style.count
        })))
      }
      onAfterRender(ss, Ms) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const qs = performance.now();
        this.smokes = this.smokes.filter((Ms => {
          const [Ps, as, Ys] = Ms.pos, bs = qs < Ms.endMs && ss.getBlockId(Ps, as, Ys) === Ms.Jz;
          return bs || Is(ss, Ms), bs
        }));
        const Ps = Ss(qs);
        if (Ps !== this.shownFireFrame) {
          this.shownFireFrame = Ps;
          for (const Ms of this.smokes) null !== Ms.fire && ps(ss, Ms.fire, Ps)
        }
        if (!ss.particlesEnabled()) {
          for (const ss of this.smokes) ss.pending.fill(0);
          return
        }
        const as = Math.min(Ms, 250) / 1e3;
        for (const Ys of this.smokes) {
          const [Ms, Ps, bs] = Ys.pos;
          if (0 !== ss.getBlockId(Ms, Ps + 1, bs)) {
            Ys.pending.fill(0);
            continue
          }
          const gs = (Ys.endMs - qs) / 6e3,
            vs = this.centre;
          vs[0] = Ms + .5, vs[1] = Ps + 1.275, vs[2] = bs + .5, Ks.forEach(((Ms, qs) => {
            Ys.pending[qs] += Ms.perSecond * gs * as;
            const Ps = Math.floor(Ys.pending[qs]);
            Ps > 0 && this.emit(ss, qs, vs, Ps) && (Ys.pending[qs] -= Ps)
          }))
        }
      }
      dispose(ss) {
        for (const qs of this.smokes) Is(ss, qs);
        this.smokes = [];
        for (const qs of null !== (Ms = this.puffers) && void 0 !== Ms ? Ms : []) {
          var Ms;
          qs.dispose()
        }
        this.puffers = null
      }
      emit(ss, Ms, qs, Ps) {
        return this.puffers ??= Ks.map((ss => {
          let {
            style: Ms,
            perSecond: qs
          } = ss;
          const Ps = (Ms.count / .3 + qs) * Ms.life[1];
          return new Us.c(Ms, Math.ceil(4 * Ps), Hs)
        })), this.puffers[Ms].emit(ss, qs, this.renderFrame, Ps)
      }
    }

    function Is(ss, Ms) {
      null !== Ms.fire && (ss.disposeGameMesh(Ms.fire), Ms.fire = null)
    }

    function ks() {
      let ss;
      const Ms = new ns;
      return {
        onCreate(Ms) {
          ss = Ms
        },
        onReceivedMessageFromServer(qs, Ps) {
          qs === bs.B && Ms.start(ss, Ps)
        },
        onAfterRender(qs) {
          Ms.onAfterRender(ss, qs)
        },
        onClose() {
          Ms.dispose(ss)
        }
      }
    }
    var xs = qs(902),
      Ls = qs(40284),
      Ts = qs(42272),
      ls = qs(42279);
    class As {
      constructor(ss, Ms, qs) {
        this.api = ss, this.wearer = Ms, this.name = qs, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Ts.b, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new fs(ss)
      }
      update(ss) {
        var Ms;
        const qs = (0, Ls.f)(this.name);
        if (!qs) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === qs.model && this.madeFrom.scale === qs.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(qs.model, qs.scale), this.madeFrom = qs, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(ss.drawn && !ss.ownFirstPerson)) return this.trail.update(this.trailOf(qs), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Ps = this.motion.step({
          dt: ss.dt,
          feet: ss.feet,
          heading: ss.heading,
          headTopY: ss.headTopY + this.rise,
          tuning: qs,
          timeS: ss.timeS
        });
        this.model.setPose(Ps.pos, Ps.yaw + Math.PI), this.model.setClip(null !== (Ms = Ps.clip) && void 0 !== Ms ? Ms : null);
        const as = Ps.seated ? qs : null;
        as !== this.perchedWith && (this.perchedWith = as, this.setPerch()), this.setShown(!0), this.raiseNametag(qs.nametagRaise + this.rise), this.trail.update(this.trailOf(qs), "flying" === Ps.mode && Ps.moving ? Ps.pos : null, Ps.yaw)
      }
      allowTrail(ss) {
        this.trailAllowed = ss
      }
      wearOver(ss) {
        ss !== this.rise && (this.rise = ss, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ss) {
        var Ms;
        return this.trailAllowed && null !== (Ms = ss.trail) && void 0 !== Ms ? Ms : null
      }
      raiseNametag(ss) {
        ss !== this.raised && (this.raised = ss, this.api.setNametagOffset(this.wearer, ss))
      }
      freeModel() {
        var ss;
        null === (ss = this.model) || void 0 === ss || ss.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ss;
        const Ms = this.perchedWith;
        var qs;
        if (!Ms) return void(null === (qs = this.model) || void 0 === qs || qs.setPerch(null));
        const [Ps, as, Ys] = Ms.perchOffset;
        null === (ss = this.model) || void 0 === ss || ss.setPerch({
          ss: this.wearer,
          offset: [Ps, as + this.rise, Ys],
          yaw: Ms.yawOffset
        })
      }
      setShown(ss) {
        this.model && ss !== this.shown && (this.shown = ss, this.model.setVisible(ss))
      }
    }
    class fs {
      constructor(ss) {
        this.api = ss, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ss, Ms, qs) {
        if (ss !== this.madeFrom && this.stop(), !ss) return;
        if (Ms) {
          const {
            centre: Ps
          } = this;
          if ((0, Ts.l)(Ps, Ms, ss.offset, Math.sin(qs), Math.cos(qs)), this.particles) this.particles.moveTo(Ps, this.half);
          else {
            const Ms = (0, ls.e)(ss);
            this.half = Ms.half, this.particles = this.api.createParticles(Ms.opts, {
              pos: Ps,
              half: Ms.half
            }), this.madeFrom = ss, this.emitting = !0
          }
        }
        const Ps = null !== Ms;
        this.particles && Ps !== this.emitting && (this.emitting = Ps, this.particles.setEmitRate(Ps ? ss.particles.emitRate : 0))
      }
      stop() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Rs {
      constructor(ss, Ms) {
        this.name = Ms, this.particles = void 0, this.particles = new fs(ss)
      }
      update(ss) {
        const Ms = (0, Ls.e)(this.name),
          qs = null !== Ms && (ss.ownFirstPerson ? Ms.ownInFirstPerson : ss.drawn);
        this.particles.update(Ms, qs ? ss.feet : null, ss.heading)
      }
      stop() {
        this.particles.stop()
      }
    }
    const ys = .25,
      Cs = 48,
      es = 4,
      hs = 24,
      Ns = 12,
      us = 12,
      Vs = .6,
      ws = 1 / xs.f.playerEyeToHeightRatio;

    function rs(ss, Ms, qs) {
      const Ps = ss.filter((ss => ss[Ms] <= Cs));
      return Ps.sort(((ss, qs) => ss[Ms] - qs[Ms])), new Set(Ps.slice(0, qs).map((ss => ss.id)))
    }

    function ms() {
      let ss;
      const Ms = new Map;
      let qs = 0,
        Ps = 0;
      const as = [0, 0, 0],
        Ys = {
          feet: as,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function bs(ss) {
        var Ms, qs;
        null === (Ms = ss.pet) || void 0 === Ms || Ms.dispose(), null === (qs = ss.aura) || void 0 === qs || qs.stop()
      }

      function gs(Ms, qs) {
        var Ps, bs;
        const {
          id: gs
        } = Ms, vs = ss.readDrawnPosition(gs, as) ? ss.getDrawnHeading(gs) : null, Fs = null === vs ? null : ss.getDrawnEyeHeight(gs);
        if (null === vs || null === Fs) Ys.drawn = !1, Ys.ownFirstPerson = !1;
        else {
          const Ms = qs.cameraPosition;
          Ys.heading = vs, Ys.headTopY = as[1] + Fs * ws, Ys.drawn = ss.isAlive(gs) && ss.isEntityDrawn(gs), Ys.ownFirstPerson = ss.isLocalPlayer(gs) && ss.isAlive(gs) && Math.hypot(Ms[0] - as[0], Ms[1] - as[1] - Fs, Ms[2] - as[2]) < Vs
        }
        null === (Ps = Ms.pet) || void 0 === Ps || Ps.update(Ys), null === (bs = Ms.aura) || void 0 === bs || bs.update(Ys)
      }
      return {
        onCreate(Ms) {
          ss = Ms
        },
        onAfterRender(vs, Fs) {
          const zs = vs / 1e3;
          Ps += zs, qs -= zs, qs <= 0 && (qs = ys, function(qs) {
            const Ps = [];
            for (const bs of ss.getPlayerIds()) {
              const Ys = ss.getPlayerCosmetics(bs);
              if (!Ys) continue;
              const gs = void 0 !== Ys.pet && (0, Ls.f)(Ys.pet) ? Ys.pet : null,
                vs = void 0 !== Ys.aura && (0, Ls.e)(Ys.aura) ? Ys.aura : null;
              if (null === gs && null === vs || !ss.readDrawnPosition(bs, as)) continue;
              const Fs = Math.hypot(as[0] - qs[0], as[1] - qs[1], as[2] - qs[2]),
                zs = Ms.get(bs);
              Ps.push({
                id: bs,
                pet: gs,
                aura: vs,
                rise: null === gs ? 0 : (0, Ts.e)(Ys, (Ms => ss.isArmourPartWorn(bs, Ms))),
                petDist: null === gs ? 1 / 0 : Fs - (null !== zs && void 0 !== zs && zs.pet ? es : 0),
                auraDist: null === vs ? 1 / 0 : Fs - (null !== zs && void 0 !== zs && zs.aura ? es : 0)
              })
            }
            const Ys = rs(Ps, "petDist", hs),
              gs = ss.particlesEnabled(),
              vs = gs ? rs(Ps, "auraDist", Ns) : new Set,
              Fs = gs ? rs(Ps.filter((ss => {
                var Ms;
                return null !== ss.pet && Ys.has(ss.id) && void 0 !== (null === (Ms = (0, Ls.f)(ss.pet)) || void 0 === Ms ? void 0 : Ms.trail)
              })), "petDist", us) : new Set,
              zs = new Set;
            for (const {
                id: as,
                pet: bs,
                aura: Gs,
                rise: Zs
              }
              of Ps) {
              var Xs, ds, os, Bs, Os;
              const qs = null !== (Xs = Ms.get(as)) && void 0 !== Xs ? Xs : {
                  id: as,
                  pet: null,
                  aura: null
                },
                Ps = Ys.has(as) ? bs : null,
                gs = vs.has(as) ? Gs : null;
              var is, Ds, ts;
              (null === (ds = qs.pet) || void 0 === ds ? void 0 : ds.name) !== Ps ? (null === (is = qs.pet) || void 0 === is || is.dispose(), qs.pet = null === Ps ? null : new As(ss, as, Ps)) : null === (Ds = qs.pet) || void 0 === Ds || Ds.refreshNametag(), null === (os = qs.pet) || void 0 === os || os.wearOver(Zs), null === (Bs = qs.pet) || void 0 === Bs || Bs.allowTrail(Fs.has(as)), (null === (Os = qs.aura) || void 0 === Os ? void 0 : Os.name) !== gs && (null === (ts = qs.aura) || void 0 === ts || ts.stop(), qs.aura = null === gs ? null : new Rs(ss, gs)), (qs.pet || qs.aura) && (Ms.set(as, qs), zs.add(as))
            }
            for (const [ss, as] of Ms) zs.has(ss) || (bs(as), Ms.delete(ss))
          }(Fs.cameraPosition)), Ys.dt = zs, Ys.timeS = Ps;
          for (const ss of Ms.values()) gs(ss, Fs)
        },
        onClose() {
          for (const ss of Ms.values()) bs(ss);
          Ms.clear()
        }
      }
    }
    var sM = qs(10672);
    const MM = "skyblockLoot",
      qM = "autoPickupClick";
    var PM = qs(2027);

    function aM(ss, Ms) {
      return [{
        timeFraction: 0,
        minColor: [255 * ss[0], 255 * ss[1], 255 * ss[2], 1],
        maxColor: [255 * Ms[0], 255 * Ms[1], 255 * Ms[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const YM = [0, 0, 0],
      bM = {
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
        dir1: YM,
        dir2: YM,
        blendMode: Ys.c.OneOne
      },
      gM = {
        ...bM,
        colorGradients: aM([1, .88, .38], [1, .65, .15])
      },
      vM = {
        ...bM,
        colorGradients: aM([.55, .95, 1], [.9, 1, 1])
      },
      FM = [.5, .5, .5],
      zM = {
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
        colorGradients: aM([1, .12, .12], [1, .35, .2]),
        blendMode: Ys.c.OneOne
      };
    class XM {
      constructor() {
        this.drops = new Map
      }
      BX(ss, Ms) {
        if ("overflowFlash" === Ms.kind) {
          const [qs, Ps, as] = Ms.position, Ys = ss.createParticles(zM, {
            pos: [qs, Ps, as],
            half: FM
          });
          return Ys.emit(18), void Ys.stop()
        }
        this.drops.has(Ms.itemId) || this.drops.set(Ms.itemId, {
          owner: Ms.owner,
          cosmetic: Ms.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      iX(ss) {
        if (0 === this.drops.size) return;
        const Ms = performance.now(),
          qs = ss.getCameraPosition();
        let Ps = 0;
        for (const Ys of this.drops.values()) null !== Ys.particles && Ps++;
        for (const [Ys, bs] of this.drops) {
          const gs = ss.getPositionView(Ys);
          if (null === gs) {
            var as;
            if (bs.seen || Ms - bs.markedAt > 5e3) null !== bs.particles && Ps--, null === (as = bs.particles) || void 0 === as || as.stop(), this.drops.delete(Ys);
            continue
          }
          bs.cosmetic || !ss.isLocalPlayer(bs.owner) || bs.pickupDelayCleared || (ss.clearPickupDelay(Ys), bs.pickupDelayCleared = !0);
          const vs = bs.lastPosition,
            Fs = bs.seen && (gs[0] - vs[0]) ** 2 + (gs[1] - vs[1]) ** 2 + (gs[2] - vs[2]) ** 2 > 4e-4,
            zs = (gs[0] - qs[0]) ** 2 + (gs[1] - qs[1]) ** 2 + (gs[2] - qs[2]) ** 2 < 2025;
          bs.seen = !0, vs[0] = gs[0], vs[1] = gs[1], vs[2] = gs[2], Fs && (bs.lastMovingAt = Ms), null !== bs.particles && (!zs || Ms - bs.lastMovingAt > 500) && (bs.particles.stop(), bs.particles = null, Ps--), Fs && zs && null === bs.particles && Ps < 32 && (bs.particles = ss.createParticles(bs.cosmetic ? vM : gM, {
            pos: gs
          }), Ps++), null !== bs.particles && (bs.particles.moveTo(gs), bs.particles.setEmitRate(Fs ? 12 : 0)), !Fs && null === bs.particles && Ms - Math.max(bs.lastMovingAt, bs.markedAt) > 2e3 && this.drops.delete(Ys)
        }
      }
      dispose() {
        for (const Ms of this.drops.values()) {
          var ss;
          null === (ss = Ms.particles) || void 0 === ss || ss.stop()
        }
        this.drops.clear()
      }
    }
    const dM = new Set;

    function oM() {
      let ss;
      const Ms = new XM;
      return {
        onCreate(Ms) {
          ss = Ms
        },
        onReceivedMessageFromServer(qs, Ps) {
          if (qs === MM) Ms.BX(ss, Ps);
          else if (qs === qM) {
            const ss = Ps,
              Ms = `${ss.id}|${ss.value}`;
            dM.has(Ms) || (dM.add(Ms), (0, PM.e)({
              id: ss.id,
              value: ss.value
            }))
          }
        },
        iX() {
          Ms.iX(ss)
        },
        onClose() {
          Ms.dispose()
        }
      }
    }
    var BM = qs(40823);
    const OM = 17,
      JM = Math.ceil(4.25),
      iM = 64,
      DM = {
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
        blendMode: Ys.c.Add,
        soft: !1
      },
      tM = {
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
        blendMode: Ys.c.Add,
        soft: !1
      },
      GM = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: .35,
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: Ys.c.Standard,
        soft: !0
      },
      ZM = [.45, 0, .45],
      UM = [.04, 0, .04],
      QM = [.08, 0, .08];

    function WM(ss, Ms) {
      return Math.ceil((Ms * ss.life[1] + 1) * ss.count)
    }
    const EM = WM(DM, 4),
      cM = WM(tM, .5),
      SM = WM(GM, .5);

    function pM() {
      return {
        xs: new Int32Array(iM),
        ys: new Int32Array(iM),
        zs: new Int32Array(iM),
        blockIds: new Uint16Array(iM),
        surfaceYs: new Float32Array(iM)
      }
    }
    class HM {
      constructor(ss) {
        this.localPlayerId = ss, this.lava = new Uint8Array(65536), this.fluidColumn = (0, BM.o)(), this.embers = new Us.c(DM, EM, ZM), this.pops = new Us.c(tM, cM, UM), this.popSmoke = new Us.c(GM, SM, QM), this.live = pM(), this.count = 0, this.next = pM(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(JM * OM), this.heights = new Int32Array(JM * OM), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Ms of (0, BM.g)("lava")) this.lava[Ms] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(ss, Ms) {
        if (this.frame++, ss.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(ss);
          else {
            const Ms = performance.now();
            if (Ms - this.lastSweepMs >= 500) {
              const qs = ss.getPositionView(this.localPlayerId);
              if (!qs) return void this.reset();
              this.lastSweepMs = Ms, this.startSweep(qs), this.sweepBand(ss)
            }
          }
          this.emit(ss, Math.min(Ms, 250) / 1e3)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.reset()
      }
      reset() {
        this.count = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0
      }
      startSweep(ss) {
        this.x0 = Math.floor(ss[0]) - 8, this.y0 = Math.floor(ss[1]) - 5, this.z0 = Math.floor(ss[2]) - 8, this.seen = 0, this.band = 0
      }
      sweepBand(ss) {
        const {
          ids: Ms,
          heights: qs,
          next: Ps,
          x0: as,
          y0: Ys
        } = this, bs = this.z0 + this.band * JM, gs = Math.min(bs + JM, this.z0 + OM), vs = (gs - bs) * OM;
        ss.readColumnTops(as, bs, as + OM, gs, Ys, Ys + 5 + 3 + 1, this.lava, Ms, qs);
        const Fs = ss.drawsLoweredFluidTops();
        for (let zs = 0; zs < vs; zs++) {
          const Ys = Ms[zs];
          if (0 === Ys) continue;
          const gs = as + zs % OM,
            vs = qs[zs],
            Xs = bs + Math.floor(zs / OM);
          if (!ss.isBlockInLoadedChunk(gs, vs + 1, Xs) || 0 !== ss.getBlockId(gs, vs + 1, Xs)) continue;
          this.seen++;
          const ds = this.seen <= iM ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          ds < iM && (Ps.xs[ds] = gs, Ps.ys[ds] = vs, Ps.zs[ds] = Xs, Ps.blockIds[ds] = Ys, Ps.surfaceYs[ds] = vs + 1 - (Fs ? (this.fluidColumn[Ys] & BM.b) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, iM), this.next = this.live, this.live = Ps)
      }
      emit(ss, Ms) {
        const qs = this.count;
        if (0 === qs) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(qs / 3, 4) * Ms, 2), this.popBudget = Math.min(this.popBudget + Math.min(qs / 14, .5) * Ms, 2), this.emberBudget >= 1 && this.emitAt(ss, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(ss, this.pops, .3) && (this.popSmoke.emit(ss, this.centre, this.frame), this.popBudget--)
      }
      emitAt(ss, Ms, qs) {
        const Ps = Math.floor(Math.random() * this.count),
          as = this.live,
          Ys = as.xs[Ps],
          bs = as.ys[Ps],
          gs = as.zs[Ps];
        if (ss.getBlockId(Ys, bs, gs) !== as.blockIds[Ps] || 0 !== ss.getBlockId(Ys, bs + 1, gs)) return !1;
        const vs = this.centre;
        return vs[0] = Ys + .5 + qs * (2 * Math.random() - 1), vs[1] = as.surfaceYs[Ps], vs[2] = gs + .5 + qs * (2 * Math.random() - 1), Ms.emit(ss, vs, this.frame)
      }
    }

    function KM(ss) {
      let Ms;
      const qs = new HM(ss);
      return {
        onCreate(ss) {
          Ms = ss
        },
        onAfterRender(ss) {
          qs.onAfterRender(Ms, ss)
        },
        onClose() {
          qs.dispose()
        }
      }
    }
    var nM = qs(39882);
    const IM = "worldBuilderSelection";
    var kM = qs(41097),
      xM = qs(41571);
    const LM = .06,
      TM = .02,
      lM = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      AM = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      fM = (kM.h + TM) / kM.h,
      RM = (0, kM.b)().map((ss => {
        let [Ms, qs, Ps, as, Ys, bs] = ss;
        return [Ms * fM, qs * fM, Ps * fM, as * fM, Ys * fM, bs * fM]
      })),
      yM = [{
        rgb: [1, .45, .35],
        alpha: kM.k
      }, {
        rgb: [.35, .65, 1],
        alpha: kM.k
      }];

    function CM() {
      let ss, Ms = [];
      const qs = [null, null];

      function as(Ms, Ps) {
        const as = qs[Ms];
        null !== as ? ss.setGameMesh(as, Ps ? {
          anchor: Ps,
          visible: !0
        } : {
          visible: !1
        }) : Ps && (qs[Ms] = (0, xM.o)(ss, RM, yM[Ms], Ps))
      }
      return {
        onCreate(Ms) {
          ss = Ms
        },
        onReceivedMessageFromServer(qs, Ys) {
          qs === IM && function(qs) {
            let [Ys, bs] = qs;
            for (const Ps of Ms) ss.disposeGameMesh(Ps);
            if (Ms = [], Ys && bs) {
              const {
                low: qs,
                high: as
              } = (0, Ps.rc)(Ys, bs), gs = [as[0] + 1, as[1] + 1, as[2] + 1], vs = [(qs[0] + gs[0]) / 2, (qs[1] + gs[1]) / 2, (qs[2] + gs[2]) / 2], Fs = [gs[0] - qs[0] + 2 * TM, gs[1] - qs[1] + 2 * TM, gs[2] - qs[2] + 2 * TM];
              Ms = [(0, xM.l)(ss, [
                [vs, Fs]
              ], AM), (0, xM.l)(ss, (0, xM.q)(qs, gs, LM), lM)]
            }
            as(0, Ys), as(1, (0, nM.c)(Ys, bs) ? null : bs)
          }(Ys)
        }
      }
    }

    function eM(ss, Ms, qs, Ps) {
      return {
        cosmeticCompanions: ms(),
        dialogue: Zs(Ps.localPlayerId),
        fishing: Ds(Ps.localPlayerId),
        furnaceSmoke: ks(),
        ironChest: as(),
        lavaParticles: KM(Ps.localPlayerId),
        localBlockBroken: (0, sM.c)(),
        magnetLoot: oM(),
        worldBuilderSelection: CM()
      }
    }

    function hM(ss, Ms) {
      for (const as of [ss, ...null !== Ms && void 0 !== Ms ? Ms : []]) try {
        var qs;
        null === as || void 0 === as || null === (qs = as.onClose) || void 0 === qs || qs.call(as)
      } catch (Ps) {
        console.error("Error in client onClose callback", Ps)
      }
    }
  },
  41571: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      f: () => bs,
      i: () => gs,
      k: () => Fs,
      l: () => Xs,
      o: () => ds,
      q: () => zs
    });
    const Ps = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      as = [0, 1, 2, 0, 2, 3],
      Ys = [4, 5];

    function bs(ss, Ms, qs, Ps, as) {
      for (let bs = 0; bs < 6; bs++) Ys.includes(bs) === as && os(ss, Ms, qs, Ps, bs)
    }

    function gs(ss, Ms, qs, Ps) {
      for (let as = 0; as < 6; as++) os(ss, Ms, qs, Ps, as)
    }

    function vs(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < 3; Ys++) {
        const [bs, vs] = [(Ys + 1) % 3, (Ys + 2) % 3];
        for (const Fs of [-1, 1])
          for (const zs of [-1, 1]) {
            const Xs = [qs[0], qs[1], qs[2]];
            Xs[bs] += Fs * Ps[bs] / 2, Xs[vs] += zs * Ps[vs] / 2;
            const ds = [as, as, as];
            ds[Ys] = Ps[Ys] + as, gs(ss, Ms, Xs, ds)
          }
      }
    }

    function Fs(ss, Ms, qs, Ys, bs) {
      for (let gs = 0; gs < 6; gs++)
        for (const vs of [0, 1]) {
          const [Fs, zs, Xs] = [vs + 2, vs + 1, (vs + 3) % 4], ds = ss.length / 3;
          for (const [Ms, as] of [
              [vs, zs],
              [Fs, zs],
              [Fs, Xs],
              [vs, Xs]
            ])
            for (let vs = 0; vs < 3; vs++) {
              const Fs = Ps[3 * (4 * gs + Ms) + vs],
                zs = Ps[3 * (4 * gs + as) + vs];
              ss.push((Fs + (zs - Fs) * bs) * Ys / 2 + qs[vs])
            }
          for (const ss of as) Ms.push(ds + ss)
        }
    }

    function zs(ss, Ms, qs) {
      const Ps = [Ms[0] - ss[0], Ms[1] - ss[1], Ms[2] - ss[2]],
        as = [(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2],
        Ys = [];
      for (let bs = 0; bs < 3; bs++) {
        const gs = (bs + 1) % 3,
          vs = (bs + 2) % 3;
        for (const Fs of [ss[gs], Ms[gs]])
          for (const zs of [ss[vs], Ms[vs]]) {
            const ss = [0, 0, 0],
              Ms = [qs, qs, qs];
            ss[bs] = as[bs], Ms[bs] = Ps[bs] + qs, ss[gs] = Fs, ss[vs] = zs, Ys.push([ss, Ms])
          }
      }
      return Ys
    }

    function Xs(ss, Ms, qs) {
      const Ps = Ms[0][0],
        as = [],
        Ys = [];
      for (const [bs, vs] of Ms) gs(as, Ys, [bs[0] - Ps[0], bs[1] - Ps[1], bs[2] - Ps[2]], vs);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function ds(ss, Ms, qs, Ps) {
      const as = [],
        Ys = [];
      for (const [bs, vs, Fs, zs, Xs, ds] of Ms) gs(as, Ys, [zs + .5, Xs + .5, ds + .5], [bs, vs, Fs]);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function os(ss, Ms, qs, Ys, bs) {
      let [gs, vs, Fs] = qs, [zs, Xs, ds] = Ys;
      const os = ss.length / 3;
      for (let as = 4 * bs; as < 4 * bs + 4; as++) ss.push(Ps[3 * as] * zs / 2 + gs, Ps[3 * as + 1] * Xs / 2 + vs, Ps[3 * as + 2] * ds / 2 + Fs);
      for (const Ps of as) Ms.push(os + Ps)
    }
  },
  10672: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    var Ps = qs(28);
    const as = "localBlockBroken";

    function Ys() {
      return {
        onPlayerChangeBlock(ss, Ms, qs, Ys, bs, gs) {
          "Air" === gs && Ps.l.ez(as)
        }
      }
    }
  },
  42266: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys
    });
    const Ps = 1 / .6,
      as = {
        kind: "smokePuff"
      };
    class Ys {
      constructor(ss, Ms, qs) {
        this.style = ss, this.capacity = Ms, this.half = qs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Ms, qs) {
        let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return qs !== this.lastFrame && (this.lastFrame = qs, this.particles || (this.particles = ss.createParticles(function(ss, Ms) {
          const [
            [qs, Ys, bs],
            [gs, vs, Fs]
          ] = ss.colours;
          return {
            texture: ss.soft ? as : "square_particle",
            capacity: Ms,
            minLifeTime: ss.life[0] / Ps,
            maxLifeTime: ss.life[1] / Ps,
            minEmitPower: ss.power[0] * Ps,
            maxEmitPower: ss.power[1] * Ps,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ps * Ps, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [qs, Ys, bs, ss.alpha],
              maxColor: [gs, vs, Fs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [qs, Ys, bs, 0],
              maxColor: [gs, vs, Fs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ms,
          half: this.half
        })), this.particles.moveTo(Ms, this.half), this.particles.emit(Ys), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  39882: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return null === ss || null === Ms ? ss === Ms : ss[0] === Ms[0] && ss[1] === Ms[1] && ss[2] === Ms[2]
    }

    function as(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    qs.d(Ms, {
      b: () => as,
      c: () => Ps
    })
  },
  40823: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is,
      c: () => Os,
      d: () => Gs,
      g: () => os,
      j: () => Xs,
      l: () => gs,
      o: () => Ds,
      r: () => vs,
      t: () => ds
    });
    var Ps = qs(11377),
      as = qs(11282);
    const Ys = Ps.l.map((ss => {
        const Ms = (0, Ps.h)(ss.source, ss.reach).map((ss => as.i[ss].id)),
          qs = "water" === ss.family;
        return Object.freeze({
          name: ss.kind,
          family: ss.family,
          reach: ss.reach,
          stepTicks: qs ? 5 : 10,
          slopeDistance: qs ? 4 : 2,
          sourceId: as.i[ss.source].id,
          fallingId: as.i[(0, Ps.e)(ss.source)].id,
          flowingIds: Object.freeze(Ms),
          makesSources: qs,
          stillId: as.i[ss.still].id
        })
      })),
      bs = new Map;
    for (const Zs of Ys) bs.set(Zs.sourceId, Object.freeze({
      kind: Zs,
      state: "source",
      distance: 0
    })), bs.set(Zs.fallingId, Object.freeze({
      kind: Zs,
      state: "falling",
      distance: 0
    })), Zs.flowingIds.forEach(((ss, Ms) => {
      bs.set(ss, Object.freeze({
        kind: Zs,
        state: "flowing",
        distance: Ms + 1
      }))
    }));

    function gs(ss) {
      return Ys.find((Ms => Ms.name === ss))
    }

    function vs(ss) {
      return null === ss ? void 0 : bs.get(ss)
    }
    const Fs = new Uint8Array(65536);
    for (const [Zs, Us] of bs) Fs[Zs] = "source" === Us.state ? 1 : 2;
    const zs = new Map;
    for (const Zs of Ys) zs.set(Zs.stillId, Zs.family);

    function Xs(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = vs(ss)) || void 0 === qs ? void 0 : qs.kind.family) && void 0 !== Ms ? Ms : ds(ss)
    }

    function ds(ss) {
      var Ms;
      return null === ss ? null : null !== (Ms = zs.get(ss)) && void 0 !== Ms ? Ms : null
    }
    as.i.Obsidian.id, as.i["Messy Stone"].id;

    function os(ss) {
      return Ys.filter((Ms => Ms.family === ss)).flatMap((ss => [ss.stillId, ss.sourceId, ss.fallingId, ...ss.flowingIds]))
    }
    const Bs = 64,
      Os = 48,
      is = 15;

    function Ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ss = 0;
        for (const Ms of Ys) ss = Math.max(ss, Ms.stillId, Ms.sourceId, Ms.fallingId, ...Ms.flowingIds);
        return ss
      }() + 1;
      const Ms = new Uint8Array(ss);
      for (const Ps of Ys) {
        const as = ("water" === Ps.family ? 1 : 2) << 4;
        for (const qs of [Ps.stillId, Ps.sourceId]) qs < ss && (Ms[qs] = as);
        for (const Ys of [Ps.fallingId, ...Ps.flowingIds]) Ys < ss && (Ms[Ys] = as | Bs | ("flowing" !== (qs = bs.get(Ys)).state ? 0 : 2 + Math.round(12 * qs.distance / qs.kind.reach)))
      }
      var qs;
      return Ms
    }
    let ts = null;

    function Gs() {
      return ts ??= Ds(), ts
    }
  },
  6570: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      g: () => Ps,
      j: () => Ys,
      m: () => vs,
      q: () => bs
    });
    const Ps = ["sine", "triangle", "square", "sawtooth"],
      as = 55,
      Ys = {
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

    function bs(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Ys, ss) ? Ys[ss] : null
    }

    function gs(ss, Ms, qs) {
      return Math.min(qs, Math.max(Ms, ss))
    }

    function vs(ss) {
      const Ms = gs(ss.durationMs, 10, 500),
        qs = gs(ss.attackMs, 0, Ms),
        {
          intonation: as
        } = ss;
      return {
        waveform: Ps.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: gs(ss.pitchHz, 20, 4e3),
        glideSemitones: gs(ss.glideSemitones, -24, 24),
        durationMs: Ms,
        attackMs: qs,
        releaseMs: gs(ss.releaseMs, 0, Ms - qs),
        lowpassHz: null === ss.lowpassHz ? null : gs(ss.lowpassHz, 20, 2e4),
        volume: gs(ss.volume, 0, 2),
        intonation: {
          variationSemitones: gs(as.variationSemitones, 0, 6),
          declineSemitones: gs(as.declineSemitones, 0, 12),
          questionRiseSemitones: gs(as.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gs(as.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gs(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);