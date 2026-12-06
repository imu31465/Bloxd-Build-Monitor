export const id = 36;
export const ids = [36];
export const modules = {
  41140: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      d: () => ks,
      h: () => ps,
      j: () => os,
      n: () => Ps,
      p: () => Os,
      r: () => zs,
      s: () => hs,
      v: () => Es
    });
    const ks = 1.001,
      os = .501,
      Es = .025,
      Ps = .75,
      Os = .375,
      zs = 1 - (1 - Ps) / (1 - Os);

    function hs(ss) {
      return ss * (1 - Os) / (1 - Os * ss)
    }
    const ps = .08,
      xs = 4;

    function Ds() {
      const ss = os,
        Cs = Es,
        ts = ss - Cs / 2,
        ks = (2 * ss - 2 * Cs) / (2 * xs - 1),
        Ps = [];
      for (const os of [-ts, ts])
        for (const Es of [-ts, ts])
          for (let ts = 0; ts < xs; ts++) {
            const Os = -ss + Cs + ks * (2 * ts + .5);
            Ps.push([ks, Cs, Cs, Os, os, Es]), Ps.push([Cs, ks, Cs, os, Os, Es]), Ps.push([Cs, Cs, ks, os, Es, Os])
          }
      for (const os of [-ts, ts])
        for (const ss of [-ts, ts])
          for (const ks of [-ts, ts]) Ps.push([Cs, Cs, Cs, os, ss, ks]);
      return Ps
    }
  },
  42349: (ss, Cs, ts) => {
    function ks(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function os(ss) {
      const Cs = ss.particles;
      return {
        opts: {
          texture: Cs.texture,
          capacity: Cs.capacity,
          minLifeTime: Cs.minLifeTime,
          maxLifeTime: Cs.maxLifeTime,
          minSize: Cs.minSize,
          maxSize: Cs.maxSize,
          minEmitPower: Cs.minEmitPower,
          maxEmitPower: Cs.maxEmitPower,
          emitRate: Cs.emitRate,
          gravity: ks(Cs.gravity),
          dir1: ks(Cs.dir1),
          dir2: ks(Cs.dir2),
          colorGradients: Cs.colorGradients,
          blendMode: Cs.blendMode
        },
        half: [Cs.width / 2, Cs.height / 2, Cs.depth / 2]
      }
    }
    ts.d(Cs, {
      b: () => os
    })
  },
  42341: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      f: () => ks
    });
    const ks = 130,
      os = {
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
  40348: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => hs,
      h: () => zs,
      k: () => Ps
    });
    var ks = ts(110);
    const os = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Es = "PetRoot";
    let Ps = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Os = os;
    new Map, new Map, new Map;

    function zs(ss) {
      var Cs;
      return null !== (Cs = (0, ks.b)(Ps, ss)) && void 0 !== Cs ? Cs : null
    }

    function hs(ss) {
      var Cs;
      return null !== (Cs = (0, ks.b)(Os, ss)) && void 0 !== Cs ? Cs : null
    }
  },
  42335: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      e: () => hs,
      g: () => zs,
      j: () => xs
    });
    var ks = ts(110),
      os = ts(3507),
      Es = ts(42341);
    const Ps = ["hat", "head"];
    class Os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.WT = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var Cs;
        const {
          feet: ts,
          heading: ks,
          tuning: os
        } = ss, Es = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Ps,
          WT: Os,
          target: hs
        } = this;
        if (this.started && Es > 0) {
          const ss = Math.hypot(ts[0] - this.lastFeet[0], ts[1] - this.lastFeet[1], ts[2] - this.lastFeet[2]);
          this.speed += (ss / Es - this.speed) * Math.min(Es / .15, 1)
        }
        this.lastFeet[0] = ts[0], this.lastFeet[1] = ts[1], this.lastFeet[2] = ts[2];
        const ps = this.speed > .3;
        this.stillS = ps ? 0 : this.stillS + Es;
        const Ds = this.stillS >= .6 && !this.tricking(os) ? "perched" : "flying";
        "flying" === Ds && "perched" === Ps.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Es, this.stepTrick(os, "flying" === Ds && ps && this.sinceTakeOffS >= .4, Es), Ps.mode = Ds, Ps.moving = ps;
        const qs = Math.sin(ks),
          fs = Math.cos(ks);
        "perched" === Ds ? (xs(hs, ts, os.perchOffset, qs, fs), hs[1] += ss.headTopY - ts[1]) : (xs(hs, ts, os.followOffset, qs, fs), hs[1] += zs(os, ss.timeS));
        const {
          pos: Hs
        } = Ps, Ts = Math.hypot(hs[0] - Hs[0], hs[1] - Hs[1], hs[2] - Hs[2]);
        if (!this.started || Ts > 8 || "perched" === Ds && (this.perchLocked || Ts < .05)) this.perchLocked = this.started && "perched" === Ds, Hs[0] = hs[0], Hs[1] = hs[1], Hs[2] = hs[2], Os[0] = Os[1] = Os[2] = 0;
        else {
          const ss = os.followStiffness;
          for (let Cs = 0; Cs < 3; Cs++) Os[Cs] += (ss * ss * (hs[Cs] - Hs[Cs]) - 2 * ss * Os[Cs]) * Es, Hs[Cs] += Os[Cs] * Es
        }
        const Ms = ks + os.yawOffset;
        var ws;
        return this.started ? Ps.yaw += ((ws = Ms - Ps.yaw) - 2 * Math.PI * Math.round(ws / (2 * Math.PI))) * Math.min(8 * Es, 1) : Ps.yaw = Ms, this.started = !0, Ps.seated = "perched" === Ds && this.perchLocked, Ps.clip = null === (Cs = os.clips) || void 0 === Cs ? void 0 : Cs[this.Es(Ds, os)], Ps
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, Cs, ts) {
        var ks;
        this.trickS += ts;
        const {
          trick: os
        } = ss;
        os && void 0 !== (null === (ks = ss.clips) || void 0 === ks ? void 0 : ks.trick) && Cs && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(os)), this.untilTrickS -= ts, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(os)))
      }
      trickGap(ss) {
        let {
          minGapS: Cs,
          maxGapS: ts
        } = ss;
        return Cs + (ts - Cs) * this.random()
      }
      Es(ss, Cs) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(Cs) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function zs(ss, Cs) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * Cs)
    }

    function hs(ss, Cs) {
      let ts = Es.f;
      for (const Os of Ps) {
        const Ps = ss[Os];
        if (void 0 === Ps) continue;
        const zs = (0, ks.b)(Es.c[Os], Ps);
        void 0 !== zs && zs > ts && !ps((0, ks.b)(os.e[Os], Ps), Cs) && (ts = zs)
      }
      return (ts - Es.f) / 64
    }

    function ps(ss, Cs) {
      var ts;
      const ks = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== ts ? ts : [];
      return ks.length > 0 && ks.every((ss => {
        var ts, ks;
        return null !== (ts = null === (ks = ss.hideOnArmourPartsEquip) || void 0 === ks ? void 0 : ks.some(Cs)) && void 0 !== ts && ts
      }))
    }

    function xs(ss, Cs, ts, ks, os) {
      const [Es, Ps, Os] = ts;
      ss[0] = Cs[0] + Es * os + Os * ks, ss[1] = Cs[1] + Ps, ss[2] = Cs[2] - Es * ks + Os * os
    }
  },
  6714: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ks,
      g: () => cs
    });
    var ks = ts(6716),
      os = ts(392);
    const Es = 120,
      Ps = 260,
      Os = 1.15,
      zs = 1.2,
      hs = 2,
      ps = 1.08,
      xs = .8,
      Ds = .95,
      qs = 8,
      fs = "[\"')\\]\u300d\u300f\uff09]*",
      Hs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${fs}$`),
      Ts = new RegExp(`[?\uff1f]${fs}$`),
      Ms = new RegExp(`[!\uff01]${fs}$`),
      ws = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Xs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      As = new RegExp(`[${Xs}]`),
      Ss = new RegExp(`[${Xs}]|[^${Xs}]+`, "g"),
      us = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function ns(ss) {
      let Cs = 2166136261;
      for (let ts = 0; ts < ss.length; ts++) Cs ^= ss.charCodeAt(ts), Cs = Math.imul(Cs, 16777619);
      return (Cs >>> 0) / 4294967295 * 2 - 1
    }

    function vs(ss) {
      var Cs;
      if (As.test(ss)) return 1;
      const ts = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        ks = ts.replace(/[^0-9]/g, "");
      if (ks.length > 0 && !/\p{L}/u.test(ts)) return Math.min(ks.length, 4);
      const os = null !== (Cs = ts.match(us)) && void 0 !== Cs ? Cs : [];
      if (0 === os.length) {
        var Es, Ps;
        const ss = null !== (Es = null === (Ps = ts.match(/\p{L}/gu)) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== Es ? Es : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), qs)
      }
      const Os = ts.replace(/[^\p{L}]/gu, ""),
        zs = os.length > 1 && "e" === os.at(-1) && Os.endsWith("e") && !Os.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(os.length - (zs ? 1 : 0), qs)
    }

    function ls(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Vs(ss) {
      const Cs = ss.replace(/[^\p{L}]/gu, "");
      return Cs.length >= 2 && Cs === Cs.toUpperCase() && Cs !== Cs.toLowerCase()
    }

    function Gs(ss, Cs) {
      var ts;
      const qs = Cs && (0, ks.h)(Cs),
        fs = null !== (ts = null === qs || void 0 === qs ? void 0 : qs.syllableMs) && void 0 !== ts ? ts : ks.e,
        Xs = function(ss) {
          const Cs = [];
          for (const ks of (0, os.pc)(ss))
            if ("string" === typeof ks)
              for (const ss of ks.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  Cs.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!As.test(ss)) {
                  Cs.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let ks = !0;
                for (const os of null !== (ts = ss.match(Ss)) && void 0 !== ts ? ts : []) {
                  var ts;
                  const ss = Cs.at(-1);
                  ks || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || As.test(os) || /[\p{L}\p{N}]/u.test(os) ? (ks || Cs.push({
                    kind: "space",
                    text: "\u200b"
                  }), Cs.push({
                    kind: "word",
                    text: os,
                    delayMs: 0
                  }), ks = !1) : ss.text += os
                }
              } else Cs.push({
                kind: "icon",
                text: ks.icon,
                delayMs: 0
              });
          return Cs
        }(ss),
        us = [];
      let Gs = [];
      for (const ks of Xs) "space" !== ks.kind && (Gs.push(ks), Hs.test(ks.text) && (us.push(Gs), Gs = []));
      us.push(Gs);
      const as = [];
      let Fs = 0;
      for (const ks of us) {
        var Bs, bs;
        const ss = null !== (Bs = null === (bs = ks.at(-1)) || void 0 === bs ? void 0 : bs.text) && void 0 !== Bs ? Bs : "",
          Cs = Ts.test(ss),
          ts = Ms.test(ss),
          os = ks.map((ss => "word" === ss.kind ? vs(ss.text) : 1)),
          Xs = os.findLastIndex((ss => ss > 0));
        for (const [Ts, Ms] of ks.entries()) {
          const ss = "word" === Ms.kind,
            ks = os[Ts];
          Ms.delayMs = Fs;
          for (let os = 0; qs && os < ks; os++) {
            const {
              intonation: Es
            } = qs;
            let Ps = Xs > 0 ? -Es.declineSemitones * (Ts / Xs) : 0;
            Ps += ns(`${ls(Ms.text)}|${os}`) * Es.variationSemitones;
            const Hs = Math.min(1, Es.variationSemitones);
            let ws = qs.glideSemitones,
              As = 1;
            ts && (Ps += Es.exclaimLiftSemitones, As *= Os), Cs && Ts === Xs && (Ps += Es.questionRiseSemitones * (ks > 1 ? .5 + .5 * os / (ks - 1) : 1), os === ks - 1 && (ws = Math.abs(ws) + Es.questionRiseSemitones / 2)), ss && Vs(Ms.text) && (Ps += hs * Hs, As *= zs), ks > 1 && 0 === os && (Ps += xs * Hs, As *= ps), as.push({
              atMs: Fs + os * fs,
              semitones: Ps,
              glideSemitones: ws,
              durationMs: os < ks - 1 ? Math.min(qs.durationMs, fs * Ds) : qs.durationMs,
              level: As
            })
          }
          Fs += ks * fs + (Hs.test(Ms.text) ? Ps : ws.test(Ms.text) ? Es : 0)
        }
      }
      return {
        pieces: Xs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: as
      }
    }
    var as = ts(1428),
      Fs = ts(1464),
      Bs = ts(2354);

    function bs(ss) {
      if ("string" === typeof ss) return ss;
      const Cs = Fs.g.get().getCurrentLanguageCode();
      return (0, as.v)(Cs, ss.translationKey, (0, as.s)(ss.params, Bs.c.shown))
    }

    function cs(ss) {
      const Cs = void 0 === ss.voice ? null : (0, ks.l)(ss.voice),
        ts = Cs && (0, ks.h)(Cs);
      return {
        plan: Gs(bs(ss.line), ts),
        synth: ts
      }
    }

    function Ks(ss) {
      const Cs = [];
      let ts = [];
      for (const [os, Es] of ss.entries()) {
        var ks;
        "space" === Es.kind && (" " !== Es.text || "icon" !== (null === (ks = ss[os + 1]) || void 0 === ks ? void 0 : ks.kind)) ? (ts.length > 0 && Cs.push(ts), Cs.push([Es]), ts = []) : ts.push(Es)
      }
      return ts.length > 0 && Cs.push(ts), Cs
    }
  },
  6722: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      i: () => xs
    });
    var ks = ts(6727),
      os = ts(12);
    const Es = .25,
      Ps = .85,
      Os = .02,
      zs = .01;

    function hs(ss, Cs, ts, ks, os, Es, Os) {
      const {
        waveform: zs,
        pitchHz: hs,
        attackMs: ps,
        releaseMs: xs,
        lowpassHz: Ds
      } = ts, qs = os + ks.durationMs / 1e3, fs = hs * 2 ** (ks.semitones / 12), Hs = ss.createOscillator();
      Hs.type = zs, Hs.frequency.setValueAtTime(fs, os), Hs.frequency.exponentialRampToValueAtTime(fs * 2 ** (ks.glideSemitones / 12), qs);
      const Ts = os + Math.min(ps, ks.durationMs) / 1e3,
        Ms = ss.createGain();
      Ms.gain.setValueAtTime(0, os), Ms.gain.linearRampToValueAtTime(Es, Ts), Ms.gain.linearRampToValueAtTime(Es * Ps, Math.max(Ts, qs - xs / 1e3)), Ms.gain.linearRampToValueAtTime(0, qs);
      const ws = [Hs];
      if (null !== Ds) {
        const Cs = ss.createBiquadFilter();
        Cs.type = "lowpass", Cs.frequency.value = Ds, ws.push(Cs)
      }
      ws.push(Ms, Cs);
      for (let Ps = 1; Ps < ws.length; Ps++) ws[Ps - 1].connect(ws[Ps]);
      return Hs.onended = () => {
        for (const ss of ws.slice(0, -1)) ss.disconnect();
        Os()
      }, Hs.start(os), Hs.stop(qs), Hs
    }

    function ps(ss, Cs, ts, ks, os, Ps) {
      if (0 === ks.length) return Ps(), () => {};
      const ps = Es * ts.volume * os,
        xs = ss.createGain();
      xs.connect(Cs);
      const Ds = ss.currentTime + Os,
        qs = new Set;
      for (const Es of ks) {
        const Cs = hs(ss, xs, ts, Es, Ds + Es.atMs / 1e3, ps * Es.level, (() => {
          qs.delete(Cs), 0 === qs.size && (xs.disconnect(), Ps())
        }));
        qs.add(Cs)
      }
      return () => {
        const Cs = ss.currentTime;
        xs.gain.setTargetAtTime(0, Cs, zs);
        for (const ss of qs) try {
          ss.stop(Cs + 5 * zs)
        } catch {}
      }
    }

    function xs(ss, Cs) {
      var ts;
      const Es = ks.Howler.ctx,
        Ps = ks.Howler.masterGain;
      if (!Es || !Ps || !os.c.get("soundOnFromAd")) return () => {};
      const Os = ks.Howler;
      return null === (ts = Os._autoResume) || void 0 === ts || ts.call(Os), ps(Es, Ps, ss, Cs, os.c.get("soundVolume"), (() => {
        var ss;
        null === (ss = Os._autoSuspend) || void 0 === ss || ss.call(Os)
      }))
    }
  },
  42321: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      closeClientGame: () => JC,
      createDefaultClientPlugins: () => QC
    });
    var ks = ts(404);

    function os() {
      let ss;
      return {
        onCreate(Cs) {
          ss = Cs
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Cs, ts, os, Es, Ps, Os) {
          var zs, hs;
          if ("Iron Chest" !== ss.getMetaInfo(Ps).rootName) return;
          if (!ss.hasEffect(Cs, "Thief")) return;
          const ps = ss.getBlockData(ts, os, Es);
          return ss.getPlayerDbId(Cs) !== (null === ps || void 0 === ps || null === (zs = ps.persisted) || void 0 === zs || null === (hs = zs.shared) || void 0 === hs ? void 0 : hs.ownerDbId) ? (ss.sendMessage(Cs, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: ks.I.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Es = ts(3402),
      Ps = ts(727);
    const Os = 8.4,
      zs = 1e-4,
      hs = .15,
      ps = .04,
      xs = [.12, .04, .12],
      Ds = 26,
      qs = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: zs,
        maxLifeTime: zs,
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
        blendMode: Es.g.Standard
      },
      fs = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Ds,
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
        blendMode: Es.g.Standard
      },
      Hs = [0, 0, 0],
      Ts = [0, 0, 0];

    function Ms(ss) {
      const Cs = new Map;
      let ts = null;

      function ks(ss) {
        var Cs, ts;
        null === (Cs = ss.bubbles) || void 0 === Cs || Cs.stop(), null === (ts = ss.fish) || void 0 === ts || ts.stop()
      }

      function os(ts) {
        if (!ts.readDrawnPosition(ss, Ts)) {
          for (const ss of Cs.values()) {
            var ks;
            null === (ks = ss.bubbles) || void 0 === ks || ks.setEmitRate(0)
          }
          return
        }
        const os = performance.now();
        for (const [ss, Ps] of Cs) {
          var Es;
          if (null === (Es = Ps.bubbles) || void 0 === Es || Es.setEmitRate(0), !ts.readDrawnPosition(ss, Hs)) continue;
          if (!((Hs[0] - Ts[0]) ** 2 + (Hs[1] - Ts[1]) ** 2 + (Hs[2] - Ts[2]) ** 2 < 900)) continue;
          const Cs = Math.max(0, Ps.biteAt - os),
            ks = Ps.approachDurationMs > 0 ? Math.min(1, 1 - Cs / Ps.approachDurationMs) : 1,
            zs = (Ps.approachDurationMs - Cs) / 1e3,
            Ms = Ps.phase + .25 * Math.sin(1.7 * zs + Ps.phase),
            ws = Math.min(Ps.approachDurationMs / 3e3 * 2.8, Os) * (1 - ks) * (1 + .15 * Math.sin(2.1 * zs + Ps.phase)),
            Xs = Math.min(1, 4 * (1 - ks)),
            As = (.45 * Math.sin(4.1 * zs + Ps.phase) + .18 * Math.sin(9.7 * zs + 2 * Ps.phase)) * Xs,
            Ss = Hs[0] + Math.cos(Ms) * ws - Math.sin(Ms) * As,
            us = Math.ceil(Ps.surfaceY),
            ns = Hs[2] + Math.sin(Ms) * ws + Math.cos(Ms) * As,
            {
              fishAt: vs,
              bubblesAt: ls
            } = Ps;
          vs[0] = ls[0] = Ss, vs[1] = us + hs, ls[1] = us + ps, vs[2] = ls[2] = ns, Ps.fish ??= ts.createParticles(qs, {
            pos: vs
          }), Ps.fish.moveTo(vs), Ps.fish.emit(1), Ps.bubbles ??= ts.createParticles(fs, {
            pos: ls,
            half: xs
          }), Ps.bubbles.moveTo(ls), Ps.bubbles.setEmitRate(Ds + 32 * (.5 + .5 * Math.sin(9 * zs + Ps.phase)) ** 4 + 13 * ks)
        }
      }
      return {
        onCreate(ss) {
          ts = ss
        },
        onAfterRender() {
          ts && os(ts)
        },
        onClose() {
          for (const ss of Cs.values()) ks(ss);
          Cs.clear(), ts = null
        },
        onReceivedMessageFromServer(ss, ts) {
          if (ss !== Ps.F) return;
          const {
            hookId: os,
            waiting: Es
          } = ts;
          if (Es) Cs.has(os) || Cs.set(os, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Es.remainingMs,
            approachDurationMs: Es.durationMs,
            surfaceY: Es.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ss = Cs.get(os);
            ss && ks(ss), Cs.delete(os)
          }
        }
      }
    }
    var ws = ts(6722),
      Xs = ts(6714);

    function As(ss) {
      let Cs, ts = null,
        ks = null;
      const os = () => {
        var ss;
        null === (ss = ks) || void 0 === ss || ss(), ks = null
      };
      return {
        onCreate(ks) {
          Cs = ks, ts = Cs.getClientOption(ss, "dialogue")
        },
        onAfterRender() {
          if (!Cs) return;
          const Es = Cs.getClientOption(ss, "dialogue");
          if (Es === ts) return;
          if (ts = Es, os(), !Es || !1 === Es.animateIn) return;
          const {
            plan: Ps,
            synth: Os
          } = (0, Xs.g)(Es);
          Os && (ks = (0, ws.i)(Os, Ps.blips))
        },
        onClose: os
      }
    }
    var Ss = ts(42327);
    const us = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      ns = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      vs = [0, 1, 2, 0, 2, 3];

    function ls(ss, Cs, ts) {
      var ks;
      let [os, Es, Ps] = Cs;
      if (ss.hasPackModel("Furnace")) return null;
      const Os = ((null !== (ks = ss.getMetaInfo(ts).rot) && void 0 !== ks ? ks : 1) - 1) * Math.PI / 2,
        zs = Math.PI + Os,
        hs = Math.cos(zs),
        ps = Math.sin(zs),
        xs = [];
      for (const [fs, Hs] of us) xs.push(fs * hs, Hs, -fs * ps);
      const Ds = {
          positions: xs,
          indices: vs,
          uvs: ns
        },
        qs = [os + .5 + .51 * Math.sin(Os), Es + .375, Ps + .5 + .51 * Math.cos(Os)];
      return ss.createGameMesh(Ds, {
        kind: "furnaceFire"
      }, qs)
    }

    function Vs(ss) {
      return Math.floor(ss / 200) % 3
    }

    function Gs(ss, Cs, ts) {
      ss.setGameMesh(Cs, {
        uvOffset: [0, ts / 3]
      })
    }
    const as = [.12, .025, .12],
      Fs = [{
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
          blendMode: Es.g.Standard,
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
          blendMode: Es.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Bs {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ss, Cs) {
        const ts = ss.getBlockId(Cs[0], Cs[1], Cs[2]);
        if ("Furnace" !== ss.getMetaInfo(ts).rootName) return;
        const ks = performance.now();
        let os = this.smokes.find((ss => ss.pos[0] === Cs[0] && ss.pos[1] === Cs[1] && ss.pos[2] === Cs[2] && ss.Yp === ts));
        if (os || (os = {
            pos: [Cs[0], Cs[1], Cs[2]],
            Yp: ts,
            endMs: ks,
            lastBurstMs: -1 / 0,
            pending: new Array(Fs.length).fill(0),
            fire: ls(ss, Cs, ts)
          }, this.smokes.push(os), null !== os.fire && (Gs(ss, os.fire, Vs(ks)), this.shownFireFrame = -1)), os.endMs = ks + 6e3, this.smokes.length > 4) {
          const Cs = this.smokes.reduce(((ss, Cs) => Cs.endMs < ss.endMs ? Cs : ss));
          bs(ss, Cs), this.smokes.splice(this.smokes.indexOf(Cs), 1)
        }
        ks - os.lastBurstMs >= 300 && (os.lastBurstMs = ks, Fs.forEach(((ss, Cs) => {
          os.pending[Cs] += ss.style.count
        })))
      }
      onAfterRender(ss, Cs) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const ts = performance.now();
        this.smokes = this.smokes.filter((Cs => {
          const [ks, os, Es] = Cs.pos, Ps = ts < Cs.endMs && ss.getBlockId(ks, os, Es) === Cs.Yp;
          return Ps || bs(ss, Cs), Ps
        }));
        const ks = Vs(ts);
        if (ks !== this.shownFireFrame) {
          this.shownFireFrame = ks;
          for (const Cs of this.smokes) null !== Cs.fire && Gs(ss, Cs.fire, ks)
        }
        if (!ss.particlesEnabled()) {
          for (const ss of this.smokes) ss.pending.fill(0);
          return
        }
        const os = Math.min(Cs, 250) / 1e3;
        for (const Es of this.smokes) {
          const [Cs, ks, Ps] = Es.pos;
          if (0 !== ss.getBlockId(Cs, ks + 1, Ps)) {
            Es.pending.fill(0);
            continue
          }
          const Os = (Es.endMs - ts) / 6e3,
            zs = this.centre;
          zs[0] = Cs + .5, zs[1] = ks + 1.275, zs[2] = Ps + .5, Fs.forEach(((Cs, ts) => {
            Es.pending[ts] += Cs.perSecond * Os * os;
            const ks = Math.floor(Es.pending[ts]);
            ks > 0 && this.emit(ss, ts, zs, ks) && (Es.pending[ts] -= ks)
          }))
        }
      }
      dispose(ss) {
        for (const ts of this.smokes) bs(ss, ts);
        this.smokes = [];
        for (const ts of null !== (Cs = this.puffers) && void 0 !== Cs ? Cs : []) {
          var Cs;
          ts.dispose()
        }
        this.puffers = null
      }
      emit(ss, Cs, ts, ks) {
        return this.puffers ??= Fs.map((ss => {
          let {
            style: Cs,
            perSecond: ts
          } = ss;
          const ks = (Cs.count / .3 + ts) * Cs.life[1];
          return new Ss.h(Cs, Math.ceil(4 * ks), as)
        })), this.puffers[Cs].emit(ss, ts, this.renderFrame, ks)
      }
    }

    function bs(ss, Cs) {
      null !== Cs.fire && (ss.disposeGameMesh(Cs.fire), Cs.fire = null)
    }

    function cs() {
      let ss;
      const Cs = new Bs;
      return {
        onCreate(Cs) {
          ss = Cs
        },
        onReceivedMessageFromServer(ts, ks) {
          ts === Ps.J && Cs.start(ss, ks)
        },
        onAfterRender(ts) {
          Cs.onAfterRender(ss, ts)
        },
        onClose() {
          Cs.dispose(ss)
        }
      }
    }
    var Ks = ts(831),
      Rs = ts(40348),
      Ls = ts(42335),
      gs = ts(42349);
    class Us {
      constructor(ss, Cs, ts) {
        this.api = ss, this.wearer = Cs, this.name = ts, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Ls.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new ys(ss)
      }
      update(ss) {
        var Cs;
        const ts = (0, Rs.h)(this.name);
        if (!ts) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === ts.model && this.madeFrom.scale === ts.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(ts.model, ts.scale), this.madeFrom = ts, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(ss.drawn && !ss.ownFirstPerson)) return this.trail.update(this.trailOf(ts), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const ks = this.motion.step({
          dt: ss.dt,
          feet: ss.feet,
          heading: ss.heading,
          headTopY: ss.headTopY + this.rise,
          tuning: ts,
          timeS: ss.timeS
        });
        this.model.setPose(ks.pos, ks.yaw + Math.PI), this.model.setClip(null !== (Cs = ks.clip) && void 0 !== Cs ? Cs : null);
        const os = ks.seated ? ts : null;
        os !== this.perchedWith && (this.perchedWith = os, this.setPerch()), this.setShown(!0), this.raiseNametag(ts.nametagRaise + this.rise), this.trail.update(this.trailOf(ts), "flying" === ks.mode && ks.moving ? ks.pos : null, ks.yaw)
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
        var Cs;
        return this.trailAllowed && null !== (Cs = ss.trail) && void 0 !== Cs ? Cs : null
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
        const Cs = this.perchedWith;
        var ts;
        if (!Cs) return void(null === (ts = this.model) || void 0 === ts || ts.setPerch(null));
        const [ks, os, Es] = Cs.perchOffset;
        null === (ss = this.model) || void 0 === ss || ss.setPerch({
          ss: this.wearer,
          offset: [ks, os + this.rise, Es],
          yaw: Cs.yawOffset
        })
      }
      setShown(ss) {
        this.model && ss !== this.shown && (this.shown = ss, this.model.setVisible(ss))
      }
    }
    class ys {
      constructor(ss) {
        this.api = ss, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ss, Cs, ts) {
        if (ss !== this.madeFrom && this.stop(), !ss) return;
        if (Cs) {
          const {
            centre: ks
          } = this;
          if ((0, Ls.j)(ks, Cs, ss.offset, Math.sin(ts), Math.cos(ts)), this.particles) this.particles.moveTo(ks, this.half);
          else {
            const Cs = (0, gs.b)(ss);
            this.half = Cs.half, this.particles = this.api.createParticles(Cs.opts, {
              pos: ks,
              half: Cs.half
            }), this.madeFrom = ss, this.emitting = !0
          }
        }
        const ks = null !== Cs;
        this.particles && ks !== this.emitting && (this.emitting = ks, this.particles.setEmitRate(ks ? ss.particles.emitRate : 0))
      }
      stop() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Ws {
      constructor(ss, Cs) {
        this.name = Cs, this.particles = void 0, this.particles = new ys(ss)
      }
      update(ss) {
        const Cs = (0, Rs.g)(this.name),
          ts = null !== Cs && (ss.ownFirstPerson ? Cs.ownInFirstPerson : ss.drawn);
        this.particles.update(Cs, ts ? ss.feet : null, ss.heading)
      }
      stop() {
        this.particles.stop()
      }
    }
    const is = .25,
      rs = 48,
      Zs = 4,
      Qs = 24,
      Is = 12,
      Ys = 12,
      ds = .6,
      es = 1 / Ks.f.playerEyeToHeightRatio;

    function Ns(ss, Cs, ts) {
      const ks = ss.filter((ss => ss[Cs] <= rs));
      return ks.sort(((ss, ts) => ss[Cs] - ts[Cs])), new Set(ks.slice(0, ts).map((ss => ss.id)))
    }

    function ms() {
      let ss;
      const Cs = new Map;
      let ts = 0,
        ks = 0;
      const os = [0, 0, 0],
        Es = {
          feet: os,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Ps(ss) {
        var Cs, ts;
        null === (Cs = ss.pet) || void 0 === Cs || Cs.dispose(), null === (ts = ss.aura) || void 0 === ts || ts.stop()
      }

      function Os(Cs, ts) {
        var ks, Ps;
        const {
          id: Os
        } = Cs, zs = ss.readDrawnPosition(Os, os) ? ss.getDrawnHeading(Os) : null, hs = null === zs ? null : ss.getDrawnEyeHeight(Os);
        if (null === zs || null === hs) Es.drawn = !1, Es.ownFirstPerson = !1;
        else {
          const Cs = ts.cameraPosition;
          Es.heading = zs, Es.headTopY = os[1] + hs * es, Es.drawn = ss.isAlive(Os) && ss.isEntityDrawn(Os), Es.ownFirstPerson = ss.isLocalPlayer(Os) && ss.isAlive(Os) && Math.hypot(Cs[0] - os[0], Cs[1] - os[1] - hs, Cs[2] - os[2]) < ds
        }
        null === (ks = Cs.pet) || void 0 === ks || ks.update(Es), null === (Ps = Cs.aura) || void 0 === Ps || Ps.update(Es)
      }
      return {
        onCreate(Cs) {
          ss = Cs
        },
        onAfterRender(zs, hs) {
          const ps = zs / 1e3;
          ks += ps, ts -= ps, ts <= 0 && (ts = is, function(ts) {
            const ks = [];
            for (const Ps of ss.getPlayerIds()) {
              const Es = ss.getPlayerCosmetics(Ps);
              if (!Es) continue;
              const Os = void 0 !== Es.pet && (0, Rs.h)(Es.pet) ? Es.pet : null,
                zs = void 0 !== Es.aura && (0, Rs.g)(Es.aura) ? Es.aura : null;
              if (null === Os && null === zs || !ss.readDrawnPosition(Ps, os)) continue;
              const hs = Math.hypot(os[0] - ts[0], os[1] - ts[1], os[2] - ts[2]),
                ps = Cs.get(Ps);
              ks.push({
                id: Ps,
                pet: Os,
                aura: zs,
                rise: null === Os ? 0 : (0, Ls.e)(Es, (Cs => ss.isArmourPartWorn(Ps, Cs))),
                petDist: null === Os ? 1 / 0 : hs - (null !== ps && void 0 !== ps && ps.pet ? Zs : 0),
                auraDist: null === zs ? 1 / 0 : hs - (null !== ps && void 0 !== ps && ps.aura ? Zs : 0)
              })
            }
            const Es = Ns(ks, "petDist", Qs),
              Os = ss.particlesEnabled(),
              zs = Os ? Ns(ks, "auraDist", Is) : new Set,
              hs = Os ? Ns(ks.filter((ss => {
                var Cs;
                return null !== ss.pet && Es.has(ss.id) && void 0 !== (null === (Cs = (0, Rs.h)(ss.pet)) || void 0 === Cs ? void 0 : Cs.trail)
              })), "petDist", Ys) : new Set,
              ps = new Set;
            for (const {
                id: os,
                pet: Ps,
                aura: Xs,
                rise: As
              }
              of ks) {
              var xs, Ds, qs, fs, Hs;
              const ts = null !== (xs = Cs.get(os)) && void 0 !== xs ? xs : {
                  id: os,
                  pet: null,
                  aura: null
                },
                ks = Es.has(os) ? Ps : null,
                Os = zs.has(os) ? Xs : null;
              var Ts, Ms, ws;
              (null === (Ds = ts.pet) || void 0 === Ds ? void 0 : Ds.name) !== ks ? (null === (Ts = ts.pet) || void 0 === Ts || Ts.dispose(), ts.pet = null === ks ? null : new Us(ss, os, ks)) : null === (Ms = ts.pet) || void 0 === Ms || Ms.refreshNametag(), null === (qs = ts.pet) || void 0 === qs || qs.wearOver(As), null === (fs = ts.pet) || void 0 === fs || fs.allowTrail(hs.has(os)), (null === (Hs = ts.aura) || void 0 === Hs ? void 0 : Hs.name) !== Os && (null === (ws = ts.aura) || void 0 === ws || ws.stop(), ts.aura = null === Os ? null : new Ws(ss, Os)), (ts.pet || ts.aura) && (Cs.set(os, ts), ps.add(os))
            }
            for (const [ss, os] of Cs) ps.has(ss) || (Ps(os), Cs.delete(ss))
          }(hs.cameraPosition)), Es.dt = ps, Es.timeS = ks;
          for (const ss of Cs.values()) Os(ss, hs)
        },
        onClose() {
          for (const ss of Cs.values()) Ps(ss);
          Cs.clear()
        }
      }
    }
    var sC = ts(10912);
    const CC = "skyblockLoot",
      tC = "autoPickupClick";
    var kC = ts(2009);

    function oC(ss, Cs) {
      return [{
        timeFraction: 0,
        minColor: [255 * ss[0], 255 * ss[1], 255 * ss[2], 1],
        maxColor: [255 * Cs[0], 255 * Cs[1], 255 * Cs[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const EC = [0, 0, 0],
      PC = {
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
        dir1: EC,
        dir2: EC,
        blendMode: Es.g.OneOne
      },
      OC = {
        ...PC,
        colorGradients: oC([1, .88, .38], [1, .65, .15])
      },
      zC = {
        ...PC,
        colorGradients: oC([.55, .95, 1], [.9, 1, 1])
      },
      hC = [.5, .5, .5],
      pC = {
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
        colorGradients: oC([1, .12, .12], [1, .35, .2]),
        blendMode: Es.g.OneOne
      };
    class xC {
      constructor() {
        this.drops = new Map
      }
      sD(ss, Cs) {
        if ("overflowFlash" === Cs.kind) {
          const [ts, ks, os] = Cs.position, Es = ss.createParticles(pC, {
            pos: [ts, ks, os],
            half: hC
          });
          return Es.emit(18), void Es.stop()
        }
        this.drops.has(Cs.itemId) || this.drops.set(Cs.itemId, {
          owner: Cs.owner,
          cosmetic: Cs.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      kD(ss) {
        if (0 === this.drops.size) return;
        const Cs = performance.now(),
          ts = ss.getCameraPosition();
        let ks = 0;
        for (const Es of this.drops.values()) null !== Es.particles && ks++;
        for (const [Es, Ps] of this.drops) {
          const Os = ss.getPositionView(Es);
          if (null === Os) {
            var os;
            if (Ps.seen || Cs - Ps.markedAt > 5e3) null !== Ps.particles && ks--, null === (os = Ps.particles) || void 0 === os || os.stop(), this.drops.delete(Es);
            continue
          }
          Ps.cosmetic || !ss.isLocalPlayer(Ps.owner) || Ps.pickupDelayCleared || (ss.clearPickupDelay(Es), Ps.pickupDelayCleared = !0);
          const zs = Ps.lastPosition,
            hs = Ps.seen && (Os[0] - zs[0]) ** 2 + (Os[1] - zs[1]) ** 2 + (Os[2] - zs[2]) ** 2 > 4e-4,
            ps = (Os[0] - ts[0]) ** 2 + (Os[1] - ts[1]) ** 2 + (Os[2] - ts[2]) ** 2 < 2025;
          Ps.seen = !0, zs[0] = Os[0], zs[1] = Os[1], zs[2] = Os[2], hs && (Ps.lastMovingAt = Cs), null !== Ps.particles && (!ps || Cs - Ps.lastMovingAt > 500) && (Ps.particles.stop(), Ps.particles = null, ks--), hs && ps && null === Ps.particles && ks < 32 && (Ps.particles = ss.createParticles(Ps.cosmetic ? zC : OC, {
            pos: Os
          }), ks++), null !== Ps.particles && (Ps.particles.moveTo(Os), Ps.particles.setEmitRate(hs ? 12 : 0)), !hs && null === Ps.particles && Cs - Math.max(Ps.lastMovingAt, Ps.markedAt) > 2e3 && this.drops.delete(Es)
        }
      }
      dispose() {
        for (const Cs of this.drops.values()) {
          var ss;
          null === (ss = Cs.particles) || void 0 === ss || ss.stop()
        }
        this.drops.clear()
      }
    }
    const DC = new Set;

    function qC() {
      let ss;
      const Cs = new xC;
      return {
        onCreate(Cs) {
          ss = Cs
        },
        onReceivedMessageFromServer(ts, ks) {
          if (ts === CC) Cs.sD(ss, ks);
          else if (ts === tC) {
            const ss = ks,
              Cs = `${ss.id}|${ss.value}`;
            DC.has(Cs) || (DC.add(Cs), (0, kC.f)({
              id: ss.id,
              value: ss.value
            }))
          }
        },
        kD() {
          Cs.kD(ss)
        },
        onClose() {
          Cs.dispose()
        }
      }
    }
    var fC = ts(40858);
    const HC = 17,
      TC = Math.ceil(4.25),
      MC = 64,
      wC = {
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
        blendMode: Es.g.Add,
        soft: !1
      },
      XC = {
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
        blendMode: Es.g.Add,
        soft: !1
      },
      AC = {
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
        blendMode: Es.g.Standard,
        soft: !0
      },
      SC = [.45, 0, .45],
      uC = [.04, 0, .04],
      nC = [.08, 0, .08];

    function vC(ss, Cs) {
      return Math.ceil((Cs * ss.life[1] + 1) * ss.count)
    }
    const lC = vC(wC, 4),
      VC = vC(XC, .5),
      GC = vC(AC, .5);

    function aC() {
      return {
        xs: new Int32Array(MC),
        ys: new Int32Array(MC),
        zs: new Int32Array(MC),
        blockIds: new Uint16Array(MC),
        surfaceYs: new Float32Array(MC)
      }
    }
    class FC {
      constructor(ss) {
        this.localPlayerId = ss, this.lava = new Uint8Array(65536), this.fluidColumn = (0, fC.w)(), this.embers = new Ss.h(wC, lC, SC), this.pops = new Ss.h(XC, VC, uC), this.popSmoke = new Ss.h(AC, GC, nC), this.live = aC(), this.count = 0, this.next = aC(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(TC * HC), this.heights = new Int32Array(TC * HC), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Cs of (0, fC.o)("lava")) this.lava[Cs] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(ss, Cs) {
        if (this.frame++, ss.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(ss);
          else {
            const Cs = performance.now();
            if (Cs - this.lastSweepMs >= 500) {
              const ts = ss.getPositionView(this.localPlayerId);
              if (!ts) return void this.reset();
              this.lastSweepMs = Cs, this.startSweep(ts), this.sweepBand(ss)
            }
          }
          this.emit(ss, Math.min(Cs, 250) / 1e3)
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
          ids: Cs,
          heights: ts,
          next: ks,
          x0: os,
          y0: Es
        } = this, Ps = this.z0 + this.band * TC, Os = Math.min(Ps + TC, this.z0 + HC), zs = (Os - Ps) * HC;
        ss.readColumnTops(os, Ps, os + HC, Os, Es, Es + 5 + 3 + 1, this.lava, Cs, ts);
        const hs = ss.drawsLoweredFluidTops();
        for (let ps = 0; ps < zs; ps++) {
          const Es = Cs[ps];
          if (0 === Es) continue;
          const Os = os + ps % HC,
            zs = ts[ps],
            xs = Ps + Math.floor(ps / HC);
          if (!ss.isBlockInLoadedChunk(Os, zs + 1, xs) || 0 !== ss.getBlockId(Os, zs + 1, xs)) continue;
          this.seen++;
          const Ds = this.seen <= MC ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          Ds < MC && (ks.xs[Ds] = Os, ks.ys[Ds] = zs, ks.zs[Ds] = xs, ks.blockIds[Ds] = Es, ks.surfaceYs[Ds] = zs + 1 - (hs ? (this.fluidColumn[Es] & fC.c) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, MC), this.next = this.live, this.live = ks)
      }
      emit(ss, Cs) {
        const ts = this.count;
        if (0 === ts) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(ts / 3, 4) * Cs, 2), this.popBudget = Math.min(this.popBudget + Math.min(ts / 14, .5) * Cs, 2), this.emberBudget >= 1 && this.emitAt(ss, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(ss, this.pops, .3) && (this.popSmoke.emit(ss, this.centre, this.frame), this.popBudget--)
      }
      emitAt(ss, Cs, ts) {
        const ks = Math.floor(Math.random() * this.count),
          os = this.live,
          Es = os.xs[ks],
          Ps = os.ys[ks],
          Os = os.zs[ks];
        if (ss.getBlockId(Es, Ps, Os) !== os.blockIds[ks] || 0 !== ss.getBlockId(Es, Ps + 1, Os)) return !1;
        const zs = this.centre;
        return zs[0] = Es + .5 + ts * (2 * Math.random() - 1), zs[1] = os.surfaceYs[ks], zs[2] = Os + .5 + ts * (2 * Math.random() - 1), Cs.emit(ss, zs, this.frame)
      }
    }

    function BC(ss) {
      let Cs;
      const ts = new FC(ss);
      return {
        onCreate(ss) {
          Cs = ss
        },
        onAfterRender(ss) {
          ts.onAfterRender(Cs, ss)
        },
        onClose() {
          ts.dispose()
        }
      }
    }
    var bC = ts(39982);
    const cC = "worldBuilderSelection";
    var KC = ts(41140),
      RC = ts(41655);
    const LC = .06,
      gC = .02,
      UC = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      yC = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      WC = (KC.j + gC) / KC.j,
      iC = (0, KC.c)().map((ss => {
        let [Cs, ts, ks, os, Es, Ps] = ss;
        return [Cs * WC, ts * WC, ks * WC, os * WC, Es * WC, Ps * WC]
      })),
      rC = [{
        rgb: [1, .45, .35],
        alpha: KC.n
      }, {
        rgb: [.35, .65, 1],
        alpha: KC.n
      }];

    function ZC() {
      let ss, Cs = [];
      const ts = [null, null];

      function os(Cs, ks) {
        const os = ts[Cs];
        null !== os ? ss.setGameMesh(os, ks ? {
          anchor: ks,
          visible: !0
        } : {
          visible: !1
        }) : ks && (ts[Cs] = (0, RC.q)(ss, iC, rC[Cs], ks))
      }
      return {
        onCreate(Cs) {
          ss = Cs
        },
        onReceivedMessageFromServer(ts, Es) {
          ts === cC && function(ts) {
            let [Es, Ps] = ts;
            for (const ks of Cs) ss.disposeGameMesh(ks);
            if (Cs = [], Es && Ps) {
              const {
                low: ts,
                high: os
              } = (0, ks.sc)(Es, Ps), Os = [os[0] + 1, os[1] + 1, os[2] + 1], zs = [(ts[0] + Os[0]) / 2, (ts[1] + Os[1]) / 2, (ts[2] + Os[2]) / 2], hs = [Os[0] - ts[0] + 2 * gC, Os[1] - ts[1] + 2 * gC, Os[2] - ts[2] + 2 * gC];
              Cs = [(0, RC.m)(ss, [
                [zs, hs]
              ], yC), (0, RC.m)(ss, (0, RC.r)(ts, Os, LC), UC)]
            }
            os(0, Es), os(1, (0, bC.f)(Es, Ps) ? null : Ps)
          }(Es)
        }
      }
    }

    function QC(ss, Cs, ts, ks) {
      return {
        cosmeticCompanions: ms(),
        dialogue: As(ks.localPlayerId),
        fishing: Ms(ks.localPlayerId),
        furnaceSmoke: cs(),
        ironChest: os(),
        lavaParticles: BC(ks.localPlayerId),
        localBlockBroken: (0, sC.c)(),
        magnetLoot: qC(),
        worldBuilderSelection: ZC()
      }
    }

    function JC(ss, Cs) {
      for (const os of [ss, ...null !== Cs && void 0 !== Cs ? Cs : []]) try {
        var ts;
        null === os || void 0 === os || null === (ts = os.onClose) || void 0 === ts || ts.call(os)
      } catch (ks) {
        console.error("Error in client onClose callback", ks)
      }
    }
  },
  41655: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => Ps,
      h: () => Os,
      k: () => hs,
      m: () => xs,
      q: () => Ds,
      r: () => ps
    });
    const ks = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      os = [0, 1, 2, 0, 2, 3],
      Es = [4, 5];

    function Ps(ss, Cs, ts, ks, os) {
      for (let Ps = 0; Ps < 6; Ps++) Es.includes(Ps) === os && qs(ss, Cs, ts, ks, Ps)
    }

    function Os(ss, Cs, ts, ks) {
      for (let os = 0; os < 6; os++) qs(ss, Cs, ts, ks, os)
    }

    function zs(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < 3; Es++) {
        const [Ps, zs] = [(Es + 1) % 3, (Es + 2) % 3];
        for (const hs of [-1, 1])
          for (const ps of [-1, 1]) {
            const xs = [ts[0], ts[1], ts[2]];
            xs[Ps] += hs * ks[Ps] / 2, xs[zs] += ps * ks[zs] / 2;
            const Ds = [os, os, os];
            Ds[Es] = ks[Es] + os, Os(ss, Cs, xs, Ds)
          }
      }
    }

    function hs(ss, Cs, ts, Es, Ps) {
      for (let Os = 0; Os < 6; Os++)
        for (const zs of [0, 1]) {
          const [hs, ps, xs] = [zs + 2, zs + 1, (zs + 3) % 4], Ds = ss.length / 3;
          for (const [Cs, os] of [
              [zs, ps],
              [hs, ps],
              [hs, xs],
              [zs, xs]
            ])
            for (let zs = 0; zs < 3; zs++) {
              const hs = ks[3 * (4 * Os + Cs) + zs],
                ps = ks[3 * (4 * Os + os) + zs];
              ss.push((hs + (ps - hs) * Ps) * Es / 2 + ts[zs])
            }
          for (const ss of os) Cs.push(Ds + ss)
        }
    }

    function ps(ss, Cs, ts) {
      const ks = [Cs[0] - ss[0], Cs[1] - ss[1], Cs[2] - ss[2]],
        os = [(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2],
        Es = [];
      for (let Ps = 0; Ps < 3; Ps++) {
        const Os = (Ps + 1) % 3,
          zs = (Ps + 2) % 3;
        for (const hs of [ss[Os], Cs[Os]])
          for (const ps of [ss[zs], Cs[zs]]) {
            const ss = [0, 0, 0],
              Cs = [ts, ts, ts];
            ss[Ps] = os[Ps], Cs[Ps] = ks[Ps] + ts, ss[Os] = hs, ss[zs] = ps, Es.push([ss, Cs])
          }
      }
      return Es
    }

    function xs(ss, Cs, ts) {
      const ks = Cs[0][0],
        os = [],
        Es = [];
      for (const [Ps, zs] of Cs) Os(os, Es, [Ps[0] - ks[0], Ps[1] - ks[1], Ps[2] - ks[2]], zs);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function Ds(ss, Cs, ts, ks) {
      const os = [],
        Es = [];
      for (const [Ps, zs, hs, ps, xs, Ds] of Cs) Os(os, Es, [ps + .5, xs + .5, Ds + .5], [Ps, zs, hs]);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function qs(ss, Cs, ts, Es, Ps) {
      let [Os, zs, hs] = ts, [ps, xs, Ds] = Es;
      const qs = ss.length / 3;
      for (let os = 4 * Ps; os < 4 * Ps + 4; os++) ss.push(ks[3 * os] * ps / 2 + Os, ks[3 * os + 1] * xs / 2 + zs, ks[3 * os + 2] * Ds / 2 + hs);
      for (const ks of os) Cs.push(qs + ks)
    }
  },
  10912: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      e: () => os
    });
    var ks = ts(14);
    const os = "localBlockBroken";

    function Es() {
      return {
        onPlayerChangeBlock(ss, Cs, ts, Es, Ps, Os) {
          "Air" === Os && ks.j.vx(os)
        }
      }
    }
  },
  42327: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const ks = 1 / .6,
      os = {
        kind: "smokePuff"
      };
    class Es {
      constructor(ss, Cs, ts) {
        this.style = ss, this.capacity = Cs, this.half = ts, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Cs, ts) {
        let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return ts !== this.lastFrame && (this.lastFrame = ts, this.particles || (this.particles = ss.createParticles(function(ss, Cs) {
          const [
            [ts, Es, Ps],
            [Os, zs, hs]
          ] = ss.colours;
          return {
            texture: ss.soft ? os : "square_particle",
            capacity: Cs,
            minLifeTime: ss.life[0] / ks,
            maxLifeTime: ss.life[1] / ks,
            minEmitPower: ss.power[0] * ks,
            maxEmitPower: ss.power[1] * ks,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * ks * ks, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ts, Es, Ps, ss.alpha],
              maxColor: [Os, zs, hs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [ts, Es, Ps, 0],
              maxColor: [Os, zs, hs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Cs,
          half: this.half
        })), this.particles.moveTo(Cs, this.half), this.particles.emit(Es), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  39982: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return null === ss || null === Cs ? ss === Cs : ss[0] === Cs[0] && ss[1] === Cs[1] && ss[2] === Cs[2]
    }

    function os(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    ts.d(Cs, {
      e: () => os,
      f: () => ks
    })
  },
  40858: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ts,
      g: () => Hs,
      k: () => Xs,
      o: () => qs,
      r: () => xs,
      v: () => Os,
      w: () => Ms,
      y: () => zs,
      z: () => Ds
    });
    var ks = ts(11656),
      os = ts(11557);
    const Es = ks.l.map((ss => {
        const Cs = (0, ks.h)(ss.source, ss.reach).map((ss => os.g[ss].id)),
          ts = "water" === ss.family;
        return Object.freeze({
          name: ss.kind,
          family: ss.family,
          reach: ss.reach,
          stepTicks: ts ? 5 : 10,
          slopeDistance: ts ? 4 : 2,
          sourceId: os.g[ss.source].id,
          fallingId: os.g[(0, ks.g)(ss.source)].id,
          flowingIds: Object.freeze(Cs),
          makesSources: ts,
          stillId: os.g[ss.still].id
        })
      })),
      Ps = new Map;
    for (const As of Es) Ps.set(As.sourceId, Object.freeze({
      kind: As,
      state: "source",
      distance: 0
    })), Ps.set(As.fallingId, Object.freeze({
      kind: As,
      state: "falling",
      distance: 0
    })), As.flowingIds.forEach(((ss, Cs) => {
      Ps.set(ss, Object.freeze({
        kind: As,
        state: "flowing",
        distance: Cs + 1
      }))
    }));

    function Os(ss) {
      return Es.find((Cs => Cs.name === ss))
    }

    function zs(ss) {
      return null === ss ? void 0 : Ps.get(ss)
    }
    const hs = new Uint8Array(65536);
    for (const [As, Ss] of Ps) hs[As] = "source" === Ss.state ? 1 : 2;
    const ps = new Map;
    for (const As of Es) ps.set(As.stillId, As.family);

    function xs(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = zs(ss)) || void 0 === ts ? void 0 : ts.kind.family) && void 0 !== Cs ? Cs : Ds(ss)
    }

    function Ds(ss) {
      var Cs;
      return null === ss ? null : null !== (Cs = ps.get(ss)) && void 0 !== Cs ? Cs : null
    }
    os.g.Obsidian.id, os.g["Messy Stone"].id;

    function qs(ss) {
      return Es.filter((Cs => Cs.family === ss)).flatMap((ss => [ss.stillId, ss.sourceId, ss.fallingId, ...ss.flowingIds]))
    }
    const fs = 64,
      Hs = 48,
      Ts = 15;

    function Ms() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ss = 0;
        for (const Cs of Es) ss = Math.max(ss, Cs.stillId, Cs.sourceId, Cs.fallingId, ...Cs.flowingIds);
        return ss
      }() + 1;
      const Cs = new Uint8Array(ss);
      for (const ks of Es) {
        const os = ("water" === ks.family ? 1 : 2) << 4;
        for (const ts of [ks.stillId, ks.sourceId]) ts < ss && (Cs[ts] = os);
        for (const Es of [ks.fallingId, ...ks.flowingIds]) Es < ss && (Cs[Es] = os | fs | ("flowing" !== (ts = Ps.get(Es)).state ? 0 : 2 + Math.round(12 * ts.distance / ts.kind.reach)))
      }
      var ts;
      return Cs
    }
    let ws = null;

    function Xs() {
      return ws ??= Ms(), ws
    }
  },
  6716: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => ks,
      g: () => Es,
      h: () => zs,
      l: () => Ps
    });
    const ks = ["sine", "triangle", "square", "sawtooth"],
      os = 55,
      Es = {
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

    function Ps(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Es, ss) ? Es[ss] : null
    }

    function Os(ss, Cs, ts) {
      return Math.min(ts, Math.max(Cs, ss))
    }

    function zs(ss) {
      const Cs = Os(ss.durationMs, 10, 500),
        ts = Os(ss.attackMs, 0, Cs),
        {
          intonation: os
        } = ss;
      return {
        waveform: ks.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: Os(ss.pitchHz, 20, 4e3),
        glideSemitones: Os(ss.glideSemitones, -24, 24),
        durationMs: Cs,
        attackMs: ts,
        releaseMs: Os(ss.releaseMs, 0, Cs - ts),
        lowpassHz: null === ss.lowpassHz ? null : Os(ss.lowpassHz, 20, 2e4),
        volume: Os(ss.volume, 0, 2),
        intonation: {
          variationSemitones: Os(os.variationSemitones, 0, 6),
          declineSemitones: Os(os.declineSemitones, 0, 12),
          questionRiseSemitones: Os(os.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Os(os.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Os(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);