export const id = 36;
export const ids = [36];
export const modules = {
  42263: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      d: () => Lt,
      e: () => kt,
      g: () => Rt,
      h: () => bt,
      i: () => Ut,
      j: () => Gt,
      n: () => et,
      p: () => At
    });
    const Lt = 1.001,
      Rt = .501,
      At = .025,
      bt = .75,
      Ut = .375,
      Gt = 1 - (1 - bt) / (1 - Ut);

    function et(tt) {
      return tt * (1 - Ut) / (1 - Ut * tt)
    }
    const kt = .08,
      mt = 4;

    function Tt() {
      const tt = Rt,
        pt = At,
        ht = tt - pt / 2,
        Lt = (2 * tt - 2 * pt) / (2 * mt - 1),
        bt = [];
      for (const Rt of [-ht, ht])
        for (const At of [-ht, ht])
          for (let ht = 0; ht < mt; ht++) {
            const Ut = -tt + pt + Lt * (2 * ht + .5);
            bt.push([Lt, pt, pt, Ut, Rt, At]), bt.push([pt, Lt, pt, Rt, Ut, At]), bt.push([pt, pt, Lt, Rt, At, Ut])
          }
      for (const Rt of [-ht, ht])
        for (const tt of [-ht, ht])
          for (const Lt of [-ht, ht]) bt.push([pt, pt, pt, Rt, tt, Lt]);
      return bt
    }
  },
  43523: (tt, pt, ht) => {
    function Lt(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function Rt(tt) {
      const pt = tt.particles;
      return {
        opts: {
          texture: pt.texture,
          capacity: pt.capacity,
          minLifeTime: pt.minLifeTime,
          maxLifeTime: pt.maxLifeTime,
          minSize: pt.minSize,
          maxSize: pt.maxSize,
          minEmitPower: pt.minEmitPower,
          maxEmitPower: pt.maxEmitPower,
          emitRate: pt.emitRate,
          gravity: Lt(pt.gravity),
          dir1: Lt(pt.dir1),
          dir2: Lt(pt.dir2),
          colorGradients: pt.colorGradients,
          blendMode: pt.blendMode
        },
        half: [pt.width / 2, pt.height / 2, pt.depth / 2]
      }
    }
    ht.d(pt, {
      c: () => Rt
    })
  },
  43514: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      g: () => Lt
    });
    const Lt = 130,
      Rt = {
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
  41419: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => et,
      h: () => Gt,
      j: () => bt
    });
    var Lt = ht(131);
    const Rt = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      At = "PetRoot";
    let bt = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ut = Rt;
    new Map, new Map, new Map;

    function Gt(tt) {
      var pt;
      return null !== (pt = (0, Lt.b)(bt, tt)) && void 0 !== pt ? pt : null
    }

    function et(tt) {
      var pt;
      return null !== (pt = (0, Lt.b)(Ut, tt)) && void 0 !== pt ? pt : null
    }
  },
  43507: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      f: () => et,
      i: () => Gt,
      m: () => mt
    });
    var Lt = ht(131),
      Rt = ht(2945),
      At = ht(43514);
    const bt = ["hat", "head"];
    class Ut {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = tt, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.sK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(tt) {
        var pt;
        const {
          feet: ht,
          heading: Lt,
          tuning: Rt
        } = tt, At = Math.min(Math.max(tt.dt, 0), .1), {
          pose: bt,
          sK: Ut,
          target: et
        } = this;
        if (this.started && At > 0) {
          const tt = Math.hypot(ht[0] - this.lastFeet[0], ht[1] - this.lastFeet[1], ht[2] - this.lastFeet[2]);
          this.speed += (tt / At - this.speed) * Math.min(At / .15, 1)
        }
        this.lastFeet[0] = ht[0], this.lastFeet[1] = ht[1], this.lastFeet[2] = ht[2];
        const kt = this.speed > .3;
        this.stillS = kt ? 0 : this.stillS + At;
        const Tt = this.stillS >= .6 && !this.tricking(Rt) ? "perched" : "flying";
        "flying" === Tt && "perched" === bt.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += At, this.stepTrick(Rt, "flying" === Tt && kt && this.sinceTakeOffS >= .4, At), bt.mode = Tt, bt.moving = kt;
        const Ot = Math.sin(Lt),
          rt = Math.cos(Lt);
        "perched" === Tt ? (mt(et, ht, Rt.perchOffset, Ot, rt), et[1] += tt.headTopY - ht[1]) : (mt(et, ht, Rt.followOffset, Ot, rt), et[1] += Gt(Rt, tt.timeS));
        const {
          pos: ft
        } = bt, Kt = Math.hypot(et[0] - ft[0], et[1] - ft[1], et[2] - ft[2]);
        if (!this.started || Kt > 8 || "perched" === Tt && (this.perchLocked || Kt < .05)) this.perchLocked = this.started && "perched" === Tt, ft[0] = et[0], ft[1] = et[1], ft[2] = et[2], Ut[0] = Ut[1] = Ut[2] = 0;
        else {
          const tt = Rt.followStiffness;
          for (let pt = 0; pt < 3; pt++) Ut[pt] += (tt * tt * (et[pt] - ft[pt]) - 2 * tt * Ut[pt]) * At, ft[pt] += Ut[pt] * At
        }
        const it = Lt + Rt.yawOffset;
        var qt;
        return this.started ? bt.yaw += ((qt = it - bt.yaw) - 2 * Math.PI * Math.round(qt / (2 * Math.PI))) * Math.min(8 * At, 1) : bt.yaw = it, this.started = !0, bt.seated = "perched" === Tt && this.perchLocked, bt.clip = null === (pt = Rt.clips) || void 0 === pt ? void 0 : pt[this.zh(Tt, Rt)], bt
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(tt) {
        return void 0 !== tt.trick && this.trickS < tt.trick.lengthS
      }
      stepTrick(tt, pt, ht) {
        var Lt;
        this.trickS += ht;
        const {
          trick: Rt
        } = tt;
        Rt && void 0 !== (null === (Lt = tt.clips) || void 0 === Lt ? void 0 : Lt.trick) && pt && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Rt)), this.untilTrickS -= ht, this.untilTrickS <= 0 && !this.tricking(tt) && (this.trickS = 0, this.untilTrickS = this.trickGap(Rt)))
      }
      trickGap(tt) {
        let {
          minGapS: pt,
          maxGapS: ht
        } = tt;
        return pt + (ht - pt) * this.random()
      }
      zh(tt, pt) {
        return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.tricking(pt) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Gt(tt, pt) {
      return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * pt)
    }

    function et(tt, pt) {
      let ht = At.g;
      for (const Ut of bt) {
        const bt = tt[Ut];
        if (void 0 === bt) continue;
        const Gt = (0, Lt.b)(At.c[Ut], bt);
        void 0 !== Gt && Gt > ht && !kt((0, Lt.b)(Rt.d[Ut], bt), pt) && (ht = Gt)
      }
      return (ht - At.g) / 64
    }

    function kt(tt, pt) {
      var ht;
      const Lt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== ht ? ht : [];
      return Lt.length > 0 && Lt.every((tt => {
        var ht, Lt;
        return null !== (ht = null === (Lt = tt.hideOnArmourPartsEquip) || void 0 === Lt ? void 0 : Lt.some(pt)) && void 0 !== ht && ht
      }))
    }

    function mt(tt, pt, ht, Lt, Rt) {
      const [At, bt, Ut] = ht;
      tt[0] = pt[0] + At * Rt + Ut * Lt, tt[1] = pt[1] + bt, tt[2] = pt[2] - At * Lt + Ut * Rt
    }
  },
  7193: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ut,
      e: () => Wt
    });
    var Lt = ht(7195),
      Rt = ht(424);
    const At = 120,
      bt = 260,
      Ut = 1.15,
      Gt = 1.2,
      et = 2,
      kt = 1.08,
      mt = .8,
      Tt = .95,
      Ot = 8,
      rt = "[\"')\\]\u300d\u300f\uff09]*",
      ft = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${rt}$`),
      Kt = new RegExp(`[?\uff1f]${rt}$`),
      it = new RegExp(`[!\uff01]${rt}$`),
      qt = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      ot = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      It = new RegExp(`[${ot}]`),
      Qt = new RegExp(`[${ot}]|[^${ot}]+`, "g"),
      Yt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Bt(tt) {
      let pt = 2166136261;
      for (let ht = 0; ht < tt.length; ht++) pt ^= tt.charCodeAt(ht), pt = Math.imul(pt, 16777619);
      return (pt >>> 0) / 4294967295 * 2 - 1
    }

    function Dt(tt) {
      var pt;
      if (It.test(tt)) return 1;
      const ht = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Lt = ht.replace(/[^0-9]/g, "");
      if (Lt.length > 0 && !/\p{L}/u.test(ht)) return Math.min(Lt.length, 4);
      const Rt = null !== (pt = ht.match(Yt)) && void 0 !== pt ? pt : [];
      if (0 === Rt.length) {
        var At, bt;
        const tt = null !== (At = null === (bt = ht.match(/\p{L}/gu)) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0;
        return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), Ot)
      }
      const Ut = ht.replace(/[^\p{L}]/gu, ""),
        Gt = Rt.length > 1 && "e" === Rt.at(-1) && Ut.endsWith("e") && !Ut.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
      return Math.min(Rt.length - (Gt ? 1 : 0), Ot)
    }

    function Mt(tt) {
      return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ct(tt) {
      const pt = tt.replace(/[^\p{L}]/gu, "");
      return pt.length >= 2 && pt === pt.toUpperCase() && pt !== pt.toLowerCase()
    }

    function jt(tt, pt) {
      var ht;
      const Ot = pt && (0, Lt.l)(pt),
        rt = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.syllableMs) && void 0 !== ht ? ht : Lt.d,
        ot = function(tt) {
          const pt = [];
          for (const Lt of (0, Rt.mc)(tt))
            if ("string" === typeof Lt)
              for (const tt of Lt.split(/(\s+)/)) {
                if ("" === tt) continue;
                if (/^\s+$/.test(tt)) {
                  pt.push({
                    kind: "space",
                    text: tt
                  });
                  continue
                }
                if (!It.test(tt)) {
                  pt.push({
                    kind: "word",
                    text: tt,
                    delayMs: 0
                  });
                  continue
                }
                let Lt = !0;
                for (const Rt of null !== (ht = tt.match(Qt)) && void 0 !== ht ? ht : []) {
                  var ht;
                  const tt = pt.at(-1);
                  Lt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || It.test(Rt) || /[\p{L}\p{N}]/u.test(Rt) ? (Lt || pt.push({
                    kind: "space",
                    text: "\u200b"
                  }), pt.push({
                    kind: "word",
                    text: Rt,
                    delayMs: 0
                  }), Lt = !1) : tt.text += Rt
                }
              } else pt.push({
                kind: "icon",
                text: Lt.icon,
                delayMs: 0
              });
          return pt
        }(tt),
        Yt = [];
      let jt = [];
      for (const Lt of ot) "space" !== Lt.kind && (jt.push(Lt), ft.test(Lt.text) && (Yt.push(jt), jt = []));
      Yt.push(jt);
      const lt = [];
      let Xt = 0;
      for (const Lt of Yt) {
        var st, dt;
        const tt = null !== (st = null === (dt = Lt.at(-1)) || void 0 === dt ? void 0 : dt.text) && void 0 !== st ? st : "",
          pt = Kt.test(tt),
          ht = it.test(tt),
          Rt = Lt.map((tt => "word" === tt.kind ? Dt(tt.text) : 1)),
          ot = Rt.findLastIndex((tt => tt > 0));
        for (const [Kt, it] of Lt.entries()) {
          const tt = "word" === it.kind,
            Lt = Rt[Kt];
          it.delayMs = Xt;
          for (let Rt = 0; Ot && Rt < Lt; Rt++) {
            const {
              intonation: At
            } = Ot;
            let bt = ot > 0 ? -At.declineSemitones * (Kt / ot) : 0;
            bt += Bt(`${Mt(it.text)}|${Rt}`) * At.variationSemitones;
            const ft = Math.min(1, At.variationSemitones);
            let qt = Ot.glideSemitones,
              It = 1;
            ht && (bt += At.exclaimLiftSemitones, It *= Ut), pt && Kt === ot && (bt += At.questionRiseSemitones * (Lt > 1 ? .5 + .5 * Rt / (Lt - 1) : 1), Rt === Lt - 1 && (qt = Math.abs(qt) + At.questionRiseSemitones / 2)), tt && Ct(it.text) && (bt += et * ft, It *= Gt), Lt > 1 && 0 === Rt && (bt += mt * ft, It *= kt), lt.push({
              atMs: Xt + Rt * rt,
              semitones: bt,
              glideSemitones: qt,
              durationMs: Rt < Lt - 1 ? Math.min(Ot.durationMs, rt * Tt) : Ot.durationMs,
              level: It
            })
          }
          Xt += Lt * rt + (ft.test(it.text) ? bt : qt.test(it.text) ? At : 0)
        }
      }
      return {
        pieces: ot.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
          kind: "icon",
          icon: tt.text,
          delayMs: tt.delayMs
        } : {
          kind: "word",
          text: tt.text,
          delayMs: tt.delayMs
        })),
        blips: lt
      }
    }
    var lt = ht(1418),
      Xt = ht(1460),
      st = ht(2395);

    function dt(tt) {
      if ("string" === typeof tt) return tt;
      const pt = Xt.f.get().getCurrentLanguageCode();
      return (0, lt.r)(pt, tt.translationKey, (0, lt.q)(tt.params, st.e.shown))
    }

    function Wt(tt) {
      const pt = void 0 === tt.voice ? null : (0, Lt.n)(tt.voice),
        ht = pt && (0, Lt.l)(pt);
      return {
        plan: jt(dt(tt.line), ht),
        synth: ht
      }
    }

    function ut(tt) {
      const pt = [];
      let ht = [];
      for (const [Rt, At] of tt.entries()) {
        var Lt;
        "space" === At.kind && (" " !== At.text || "icon" !== (null === (Lt = tt[Rt + 1]) || void 0 === Lt ? void 0 : Lt.kind)) ? (ht.length > 0 && pt.push(ht), pt.push([At]), ht = []) : ht.push(At)
      }
      return ht.length > 0 && pt.push(ht), pt
    }
  },
  7197: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      d: () => mt
    });
    var Lt = ht(7199),
      Rt = ht(22);
    const At = .25,
      bt = .85,
      Ut = .02,
      Gt = .01;

    function et(tt, pt, ht, Lt, Rt, At, Ut) {
      const {
        waveform: Gt,
        pitchHz: et,
        attackMs: kt,
        releaseMs: mt,
        lowpassHz: Tt
      } = ht, Ot = Rt + Lt.durationMs / 1e3, rt = et * 2 ** (Lt.semitones / 12), ft = tt.createOscillator();
      ft.type = Gt, ft.frequency.setValueAtTime(rt, Rt), ft.frequency.exponentialRampToValueAtTime(rt * 2 ** (Lt.glideSemitones / 12), Ot);
      const Kt = Rt + Math.min(kt, Lt.durationMs) / 1e3,
        it = tt.createGain();
      it.gain.setValueAtTime(0, Rt), it.gain.linearRampToValueAtTime(At, Kt), it.gain.linearRampToValueAtTime(At * bt, Math.max(Kt, Ot - mt / 1e3)), it.gain.linearRampToValueAtTime(0, Ot);
      const qt = [ft];
      if (null !== Tt) {
        const pt = tt.createBiquadFilter();
        pt.type = "lowpass", pt.frequency.value = Tt, qt.push(pt)
      }
      qt.push(it, pt);
      for (let bt = 1; bt < qt.length; bt++) qt[bt - 1].connect(qt[bt]);
      return ft.onended = () => {
        for (const tt of qt.slice(0, -1)) tt.disconnect();
        Ut()
      }, ft.start(Rt), ft.stop(Ot), ft
    }

    function kt(tt, pt, ht, Lt, Rt, bt) {
      if (0 === Lt.length) return bt(), () => {};
      const kt = At * ht.volume * Rt,
        mt = tt.createGain();
      mt.connect(pt);
      const Tt = tt.currentTime + Ut,
        Ot = new Set;
      for (const At of Lt) {
        const pt = et(tt, mt, ht, At, Tt + At.atMs / 1e3, kt * At.level, (() => {
          Ot.delete(pt), 0 === Ot.size && (mt.disconnect(), bt())
        }));
        Ot.add(pt)
      }
      return () => {
        const pt = tt.currentTime;
        mt.gain.setTargetAtTime(0, pt, Gt);
        for (const tt of Ot) try {
          tt.stop(pt + 5 * Gt)
        } catch {}
      }
    }

    function mt(tt, pt) {
      var ht;
      const At = Lt.Howler.ctx,
        bt = Lt.Howler.masterGain;
      if (!At || !bt || !Rt.b.get("soundOnFromAd")) return () => {};
      const Ut = Lt.Howler;
      return null === (ht = Ut._autoResume) || void 0 === ht || ht.call(Ut), kt(At, bt, tt, pt, Rt.b.get("soundVolume"), (() => {
        var tt;
        null === (tt = Ut._autoSuspend) || void 0 === tt || tt.call(Ut)
      }))
    }
  },
  43504: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      closeClientGame: () => jp,
      createDefaultClientPlugins: () => Cp
    });
    var Lt = ht(432);

    function Rt() {
      let tt;
      return {
        onCreate(pt) {
          tt = pt
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(pt, ht, Rt, At, bt, Ut) {
          var Gt, et;
          if ("Iron Chest" !== tt.getMetaInfo(bt).rootName) return;
          if (!tt.hasEffect(pt, "Thief")) return;
          const kt = tt.getBlockData(ht, Rt, At);
          return tt.getPlayerDbId(pt) !== (null === kt || void 0 === kt || null === (Gt = kt.persisted) || void 0 === Gt || null === (et = Gt.shared) || void 0 === et ? void 0 : et.ownerDbId) ? (tt.sendMessage(pt, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Lt.I.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var At = ht(3658),
      bt = ht(752);
    const Ut = 8.4,
      Gt = 1e-4,
      et = .15,
      kt = .04,
      mt = [.12, .04, .12],
      Tt = 26,
      Ot = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Gt,
        maxLifeTime: Gt,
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
        blendMode: At.h.Standard
      },
      rt = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Tt,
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
        blendMode: At.h.Standard
      },
      ft = [0, 0, 0],
      Kt = [0, 0, 0];

    function it(tt) {
      const pt = new Map;
      let ht = null;

      function Lt(tt) {
        var pt, ht;
        null === (pt = tt.bubbles) || void 0 === pt || pt.stop(), null === (ht = tt.fish) || void 0 === ht || ht.stop()
      }

      function Rt(ht) {
        if (!ht.readDrawnPosition(tt, Kt)) {
          for (const tt of pt.values()) {
            var Lt;
            null === (Lt = tt.bubbles) || void 0 === Lt || Lt.setEmitRate(0)
          }
          return
        }
        const Rt = performance.now();
        for (const [tt, bt] of pt) {
          var At;
          if (null === (At = bt.bubbles) || void 0 === At || At.setEmitRate(0), !ht.readDrawnPosition(tt, ft)) continue;
          if (!((ft[0] - Kt[0]) ** 2 + (ft[1] - Kt[1]) ** 2 + (ft[2] - Kt[2]) ** 2 < 900)) continue;
          const pt = Math.max(0, bt.biteAt - Rt),
            Lt = bt.approachDurationMs > 0 ? Math.min(1, 1 - pt / bt.approachDurationMs) : 1,
            Gt = (bt.approachDurationMs - pt) / 1e3,
            it = bt.phase + .25 * Math.sin(1.7 * Gt + bt.phase),
            qt = Math.min(bt.approachDurationMs / 3e3 * 2.8, Ut) * (1 - Lt) * (1 + .15 * Math.sin(2.1 * Gt + bt.phase)),
            ot = Math.min(1, 4 * (1 - Lt)),
            It = (.45 * Math.sin(4.1 * Gt + bt.phase) + .18 * Math.sin(9.7 * Gt + 2 * bt.phase)) * ot,
            Qt = ft[0] + Math.cos(it) * qt - Math.sin(it) * It,
            Yt = Math.ceil(bt.surfaceY),
            Bt = ft[2] + Math.sin(it) * qt + Math.cos(it) * It,
            {
              fishAt: Dt,
              bubblesAt: Mt
            } = bt;
          Dt[0] = Mt[0] = Qt, Dt[1] = Yt + et, Mt[1] = Yt + kt, Dt[2] = Mt[2] = Bt, bt.fish ??= ht.createParticles(Ot, {
            pos: Dt
          }), bt.fish.moveTo(Dt), bt.fish.emit(1), bt.bubbles ??= ht.createParticles(rt, {
            pos: Mt,
            half: mt
          }), bt.bubbles.moveTo(Mt), bt.bubbles.setEmitRate(Tt + 32 * (.5 + .5 * Math.sin(9 * Gt + bt.phase)) ** 4 + 13 * Lt)
        }
      }
      return {
        onCreate(tt) {
          ht = tt
        },
        onAfterRender() {
          ht && Rt(ht)
        },
        onClose() {
          for (const tt of pt.values()) Lt(tt);
          pt.clear(), ht = null
        },
        onReceivedMessageFromServer(tt, ht) {
          if (tt !== bt.C) return;
          const {
            hookId: Rt,
            waiting: At
          } = ht;
          if (At) pt.has(Rt) || pt.set(Rt, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + At.remainingMs,
            approachDurationMs: At.durationMs,
            surfaceY: At.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const tt = pt.get(Rt);
            tt && Lt(tt), pt.delete(Rt)
          }
        }
      }
    }
    var qt = ht(7197),
      ot = ht(7193);

    function It(tt) {
      let pt, ht = null,
        Lt = null;
      const Rt = () => {
        var tt;
        null === (tt = Lt) || void 0 === tt || tt(), Lt = null
      };
      return {
        onCreate(Lt) {
          pt = Lt, ht = pt.getClientOption(tt, "dialogue")
        },
        onAfterRender() {
          if (!pt) return;
          const At = pt.getClientOption(tt, "dialogue");
          if (At === ht) return;
          if (ht = At, Rt(), !At || !1 === At.animateIn) return;
          const {
            plan: bt,
            synth: Ut
          } = (0, ot.e)(At);
          Ut && (Lt = (0, qt.d)(Ut, bt.blips))
        },
        onClose: Rt
      }
    }
    var Qt = ht(42776);
    const Yt = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Bt = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Dt = [0, 1, 2, 0, 2, 3];

    function Mt(tt, pt, ht) {
      var Lt;
      let [Rt, At, bt] = pt;
      if (tt.hasPackModel("Furnace")) return null;
      const Ut = ((null !== (Lt = tt.getMetaInfo(ht).rot) && void 0 !== Lt ? Lt : 1) - 1) * Math.PI / 2,
        Gt = Math.PI + Ut,
        et = Math.cos(Gt),
        kt = Math.sin(Gt),
        mt = [];
      for (const [rt, ft] of Yt) mt.push(rt * et, ft, -rt * kt);
      const Tt = {
          positions: mt,
          indices: Dt,
          uvs: Bt
        },
        Ot = [Rt + .5 + .51 * Math.sin(Ut), At + .375, bt + .5 + .51 * Math.cos(Ut)];
      return tt.createGameMesh(Tt, {
        kind: "furnaceFire"
      }, Ot)
    }

    function Ct(tt) {
      return Math.floor(tt / 200) % 3
    }

    function jt(tt, pt, ht) {
      tt.setGameMesh(pt, {
        uvOffset: [0, ht / 3]
      })
    }
    const lt = [.12, .025, .12],
      Xt = [{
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
          blendMode: At.h.Standard,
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
          blendMode: At.h.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class st {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(tt, pt) {
        const ht = tt.getBlockId(pt[0], pt[1], pt[2]);
        if ("Furnace" !== tt.getMetaInfo(ht).rootName) return;
        const Lt = performance.now();
        let Rt = this.smokes.find((tt => tt.pos[0] === pt[0] && tt.pos[1] === pt[1] && tt.pos[2] === pt[2] && tt.Vk === ht));
        if (Rt || (Rt = {
            pos: [pt[0], pt[1], pt[2]],
            Vk: ht,
            endMs: Lt,
            lastBurstMs: -1 / 0,
            pending: new Array(Xt.length).fill(0),
            fire: Mt(tt, pt, ht)
          }, this.smokes.push(Rt), null !== Rt.fire && (jt(tt, Rt.fire, Ct(Lt)), this.shownFireFrame = -1)), Rt.endMs = Lt + 6e3, this.smokes.length > 4) {
          const pt = this.smokes.reduce(((tt, pt) => pt.endMs < tt.endMs ? pt : tt));
          dt(tt, pt), this.smokes.splice(this.smokes.indexOf(pt), 1)
        }
        Lt - Rt.lastBurstMs >= 300 && (Rt.lastBurstMs = Lt, Xt.forEach(((tt, pt) => {
          Rt.pending[pt] += tt.style.count
        })))
      }
      onAfterRender(tt, pt) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const ht = performance.now();
        this.smokes = this.smokes.filter((pt => {
          const [Lt, Rt, At] = pt.pos, bt = ht < pt.endMs && tt.getBlockId(Lt, Rt, At) === pt.Vk;
          return bt || dt(tt, pt), bt
        }));
        const Lt = Ct(ht);
        if (Lt !== this.shownFireFrame) {
          this.shownFireFrame = Lt;
          for (const pt of this.smokes) null !== pt.fire && jt(tt, pt.fire, Lt)
        }
        if (!tt.particlesEnabled()) {
          for (const tt of this.smokes) tt.pending.fill(0);
          return
        }
        const Rt = Math.min(pt, 250) / 1e3;
        for (const At of this.smokes) {
          const [pt, Lt, bt] = At.pos;
          if (0 !== tt.getBlockId(pt, Lt + 1, bt)) {
            At.pending.fill(0);
            continue
          }
          const Ut = (At.endMs - ht) / 6e3,
            Gt = this.centre;
          Gt[0] = pt + .5, Gt[1] = Lt + 1.275, Gt[2] = bt + .5, Xt.forEach(((pt, ht) => {
            At.pending[ht] += pt.perSecond * Ut * Rt;
            const Lt = Math.floor(At.pending[ht]);
            Lt > 0 && this.emit(tt, ht, Gt, Lt) && (At.pending[ht] -= Lt)
          }))
        }
      }
      dispose(tt) {
        for (const ht of this.smokes) dt(tt, ht);
        this.smokes = [];
        for (const ht of null !== (pt = this.puffers) && void 0 !== pt ? pt : []) {
          var pt;
          ht.dispose()
        }
        this.puffers = null
      }
      emit(tt, pt, ht, Lt) {
        return this.puffers ??= Xt.map((tt => {
          let {
            style: pt,
            perSecond: ht
          } = tt;
          const Lt = (pt.count / .3 + ht) * pt.life[1];
          return new Qt.f(pt, Math.ceil(4 * Lt), lt)
        })), this.puffers[pt].emit(tt, ht, this.renderFrame, Lt)
      }
    }

    function dt(tt, pt) {
      null !== pt.fire && (tt.disposeGameMesh(pt.fire), pt.fire = null)
    }

    function Wt() {
      let tt;
      const pt = new st;
      return {
        onCreate(pt) {
          tt = pt
        },
        onReceivedMessageFromServer(ht, Lt) {
          ht === bt.F && pt.start(tt, Lt)
        },
        onAfterRender(ht) {
          pt.onAfterRender(tt, ht)
        },
        onClose() {
          pt.dispose(tt)
        }
      }
    }
    var ut = ht(864),
      Pt = ht(41419),
      gt = ht(43507),
      Ft = ht(43523);
    class nt {
      constructor(tt, pt, ht) {
        this.api = tt, this.wearer = pt, this.name = ht, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new gt.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new vt(tt, {
          local: !1
        })
      }
      update(tt) {
        var pt;
        const ht = (0, Pt.h)(this.name);
        if (!ht) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === ht.model && this.madeFrom.scale === ht.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(ht.model, ht.scale), this.madeFrom = ht, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(tt.drawn && !tt.ownFirstPerson)) return this.trail.update(this.trailOf(ht), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Lt = this.motion.step({
          dt: tt.dt,
          feet: tt.feet,
          heading: tt.heading,
          headTopY: tt.headTopY + this.rise,
          tuning: ht,
          timeS: tt.timeS
        });
        this.model.setPose(Lt.pos, Lt.yaw + Math.PI), this.model.setClip(null !== (pt = Lt.clip) && void 0 !== pt ? pt : null);
        const Rt = Lt.seated ? ht : null;
        Rt !== this.perchedWith && (this.perchedWith = Rt, this.setPerch()), this.setShown(!0), this.raiseNametag(ht.nametagRaise + this.rise), this.trail.update(this.trailOf(ht), "flying" === Lt.mode && Lt.moving ? Lt.pos : null, Lt.yaw)
      }
      allowTrail(tt) {
        this.trailAllowed = tt
      }
      wearOver(tt) {
        tt !== this.rise && (this.rise = tt, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(tt) {
        var pt;
        return this.trailAllowed && null !== (pt = tt.trail) && void 0 !== pt ? pt : null
      }
      raiseNametag(tt) {
        tt !== this.raised && (this.raised = tt, this.api.setNametagOffset(this.wearer, tt))
      }
      freeModel() {
        var tt;
        null === (tt = this.model) || void 0 === tt || tt.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var tt;
        const pt = this.perchedWith;
        var ht;
        if (!pt) return void(null === (ht = this.model) || void 0 === ht || ht.setPerch(null));
        const [Lt, Rt, At] = pt.perchOffset;
        null === (tt = this.model) || void 0 === tt || tt.setPerch({
          wh: this.wearer,
          offset: [Lt, Rt + this.rise, At],
          yaw: pt.yawOffset
        })
      }
      setShown(tt) {
        this.model && tt !== this.shown && (this.shown = tt, this.model.setVisible(tt))
      }
    }
    class vt {
      constructor(tt, pt) {
        this.api = tt, this.opts = pt, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== pt;
        if (tt !== this.madeFrom && this.stop(), !tt) return;
        const Rt = Lt && null !== pt;
        if (pt) {
          const {
            centre: Lt
          } = this;
          if ((0, gt.m)(Lt, pt, tt.offset, Math.sin(ht), Math.cos(ht)), this.particles) this.particles.moveTo(Lt, this.half);
          else if (Rt) {
            const pt = (0, Ft.c)(tt);
            this.half = pt.half, this.particles = this.api.createParticles({
              ...pt.opts,
              isLocal: this.opts.local
            }, {
              pos: Lt,
              half: pt.half
            }), this.madeFrom = tt, this.emitting = !0
          }
        }
        this.particles && Rt !== this.emitting && (this.emitting = Rt, this.particles.setEmitRate(Rt ? tt.particles.emitRate : 0))
      }
      stop() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Zt {
      constructor(tt, pt) {
        this.name = pt, this.particles = void 0, this.particles = new vt(tt, {
          local: !0
        })
      }
      update(tt) {
        const pt = (0, Pt.d)(this.name),
          ht = null !== pt && (tt.ownFirstPerson ? pt.ownInFirstPerson : tt.drawn);
        this.particles.update(pt, tt.placed ? tt.feet : null, tt.heading, ht)
      }
      stop() {
        this.particles.stop()
      }
    }
    const yt = .25,
      Nt = 48,
      wt = 4,
      xt = 24,
      Ht = 12,
      Vt = 12,
      ct = .6,
      zt = 1 / ut.e.playerEyeToHeightRatio;

    function Et(tt, pt, ht) {
      const Lt = tt.filter((tt => tt[pt] <= Nt));
      return Lt.sort(((tt, ht) => tt[pt] - ht[pt])), new Set(Lt.slice(0, ht).map((tt => tt.id)))
    }

    function St() {
      let tt;
      const pt = new Map;
      let ht = 0,
        Lt = 0;
      const Rt = [0, 0, 0],
        At = {
          feet: Rt,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function bt(tt) {
        var pt, ht;
        null === (pt = tt.pet) || void 0 === pt || pt.dispose(), null === (ht = tt.aura) || void 0 === ht || ht.stop()
      }

      function Ut(pt, ht) {
        var Lt, bt;
        const {
          id: Ut
        } = pt, Gt = tt.readDrawnPosition(Ut, Rt) ? tt.getDrawnHeading(Ut) : null, et = null === Gt ? null : tt.getDrawnEyeHeight(Ut);
        if (At.placed = null !== Gt && null !== et, null === Gt || null === et) At.drawn = !1, At.ownFirstPerson = !1;
        else {
          const pt = ht.cameraPosition;
          At.heading = Gt, At.headTopY = Rt[1] + et * zt, At.drawn = tt.isAlive(Ut) && tt.isEntityDrawn(Ut), At.ownFirstPerson = tt.isLocalPlayer(Ut) && tt.isAlive(Ut) && Math.hypot(pt[0] - Rt[0], pt[1] - Rt[1] - et, pt[2] - Rt[2]) < ct
        }
        null === (Lt = pt.pet) || void 0 === Lt || Lt.update(At), null === (bt = pt.aura) || void 0 === bt || bt.update(At)
      }
      return {
        onCreate(pt) {
          tt = pt
        },
        onAfterRender(Gt, et) {
          const kt = Gt / 1e3;
          Lt += kt, ht -= kt, ht <= 0 && (ht = yt, function(ht) {
            const Lt = [];
            for (const bt of tt.getPlayerIds()) {
              const At = tt.getPlayerCosmetics(bt);
              if (!At) continue;
              const Ut = void 0 !== At.pet && (0, Pt.h)(At.pet) ? At.pet : null,
                Gt = void 0 !== At.aura && (0, Pt.d)(At.aura) ? At.aura : null;
              if (null === Ut && null === Gt || !tt.readDrawnPosition(bt, Rt)) continue;
              const et = Math.hypot(Rt[0] - ht[0], Rt[1] - ht[1], Rt[2] - ht[2]),
                kt = pt.get(bt);
              Lt.push({
                id: bt,
                pet: Ut,
                aura: Gt,
                rise: null === Ut ? 0 : (0, gt.f)(At, (pt => tt.isArmourPartWorn(bt, pt))),
                petDist: null === Ut ? 1 / 0 : et - (null !== kt && void 0 !== kt && kt.pet ? wt : 0),
                auraDist: null === Gt ? 1 / 0 : et - (null !== kt && void 0 !== kt && kt.aura ? wt : 0)
              })
            }
            const At = Et(Lt, "petDist", xt),
              Ut = tt.particlesEnabled(),
              Gt = Ut ? Et(Lt, "auraDist", Ht) : new Set,
              et = Ut ? Et(Lt.filter((tt => {
                var pt;
                return null !== tt.pet && At.has(tt.id) && void 0 !== (null === (pt = (0, Pt.h)(tt.pet)) || void 0 === pt ? void 0 : pt.trail)
              })), "petDist", Vt) : new Set,
              kt = new Set;
            for (const {
                id: Rt,
                pet: bt,
                aura: ot,
                rise: It
              }
              of Lt) {
              var mt, Tt, Ot, rt, ft;
              const ht = null !== (mt = pt.get(Rt)) && void 0 !== mt ? mt : {
                  id: Rt,
                  pet: null,
                  aura: null
                },
                Lt = At.has(Rt) ? bt : null,
                Ut = Gt.has(Rt) ? ot : null;
              var Kt, it, qt;
              (null === (Tt = ht.pet) || void 0 === Tt ? void 0 : Tt.name) !== Lt ? (null === (Kt = ht.pet) || void 0 === Kt || Kt.dispose(), ht.pet = null === Lt ? null : new nt(tt, Rt, Lt)) : null === (it = ht.pet) || void 0 === it || it.refreshNametag(), null === (Ot = ht.pet) || void 0 === Ot || Ot.wearOver(It), null === (rt = ht.pet) || void 0 === rt || rt.allowTrail(et.has(Rt)), (null === (ft = ht.aura) || void 0 === ft ? void 0 : ft.name) !== Ut && (null === (qt = ht.aura) || void 0 === qt || qt.stop(), ht.aura = null === Ut ? null : new Zt(tt, Ut)), (ht.pet || ht.aura) && (pt.set(Rt, ht), kt.add(Rt))
            }
            for (const [tt, Rt] of pt) kt.has(tt) || (bt(Rt), pt.delete(tt))
          }(et.cameraPosition)), At.dt = kt, At.timeS = Lt;
          for (const tt of pt.values()) Ut(tt, et)
        },
        onClose() {
          for (const tt of pt.values()) bt(tt);
          pt.clear()
        }
      }
    }
    var Jt = ht(11341);
    const tp = "skyblockLoot",
      pp = "autoPickupClick";
    var hp = ht(2066);

    function Lp(tt, pt) {
      return [{
        timeFraction: 0,
        minColor: [255 * tt[0], 255 * tt[1], 255 * tt[2], 1],
        maxColor: [255 * pt[0], 255 * pt[1], 255 * pt[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Rp = [0, 0, 0],
      Ap = {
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
        dir1: Rp,
        dir2: Rp,
        blendMode: At.h.OneOne
      },
      bp = {
        ...Ap,
        colorGradients: Lp([1, .88, .38], [1, .65, .15])
      },
      Up = {
        ...Ap,
        colorGradients: Lp([.55, .95, 1], [.9, 1, 1])
      },
      Gp = [.5, .5, .5],
      ep = {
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
        colorGradients: Lp([1, .12, .12], [1, .35, .2]),
        blendMode: At.h.OneOne
      };
    class kp {
      constructor() {
        this.drops = new Map
      }
      dm(tt, pt) {
        if ("overflowFlash" === pt.kind) {
          const [ht, Lt, Rt] = pt.position, At = tt.createParticles(ep, {
            pos: [ht, Lt, Rt],
            half: Gp
          });
          return At.emit(18), void At.stop()
        }
        this.drops.has(pt.itemId) || this.drops.set(pt.itemId, {
          owner: pt.owner,
          cosmetic: pt.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Pm(tt) {
        if (0 === this.drops.size) return;
        const pt = performance.now(),
          ht = tt.getCameraPosition();
        let Lt = 0;
        for (const At of this.drops.values()) null !== At.particles && Lt++;
        for (const [At, bt] of this.drops) {
          const Ut = tt.getPositionView(At);
          if (null === Ut) {
            var Rt;
            if (bt.seen || pt - bt.markedAt > 5e3) null !== bt.particles && Lt--, null === (Rt = bt.particles) || void 0 === Rt || Rt.stop(), this.drops.delete(At);
            continue
          }
          bt.cosmetic || !tt.isLocalPlayer(bt.owner) || bt.pickupDelayCleared || (tt.clearPickupDelay(At), bt.pickupDelayCleared = !0);
          const Gt = bt.lastPosition,
            et = bt.seen && (Ut[0] - Gt[0]) ** 2 + (Ut[1] - Gt[1]) ** 2 + (Ut[2] - Gt[2]) ** 2 > 4e-4,
            kt = (Ut[0] - ht[0]) ** 2 + (Ut[1] - ht[1]) ** 2 + (Ut[2] - ht[2]) ** 2 < 2025;
          bt.seen = !0, Gt[0] = Ut[0], Gt[1] = Ut[1], Gt[2] = Ut[2], et && (bt.lastMovingAt = pt), null !== bt.particles && (!kt || pt - bt.lastMovingAt > 500) && (bt.particles.stop(), bt.particles = null, Lt--), et && kt && null === bt.particles && Lt < 32 && (bt.particles = tt.createParticles(bt.cosmetic ? Up : bp, {
            pos: Ut
          }), Lt++), null !== bt.particles && (bt.particles.moveTo(Ut), bt.particles.setEmitRate(et ? 12 : 0)), !et && null === bt.particles && pt - Math.max(bt.lastMovingAt, bt.markedAt) > 2e3 && this.drops.delete(At)
        }
      }
      dispose() {
        for (const pt of this.drops.values()) {
          var tt;
          null === (tt = pt.particles) || void 0 === tt || tt.stop()
        }
        this.drops.clear()
      }
    }
    const mp = new Set;

    function Tp() {
      let tt;
      const pt = new kp;
      return {
        onCreate(pt) {
          tt = pt
        },
        onReceivedMessageFromServer(ht, Lt) {
          if (ht === tp) pt.dm(tt, Lt);
          else if (ht === pp) {
            const tt = Lt,
              pt = `${tt.id}|${tt.value}`;
            mp.has(pt) || (mp.add(pt), (0, hp.g)({
              id: tt.id,
              value: tt.value
            }))
          }
        },
        Pm() {
          pt.Pm(tt)
        },
        onClose() {
          pt.dispose()
        }
      }
    }
    var Op = ht(42771),
      rp = ht(41038);
    const fp = "worldBuilderSelection";
    var Kp = ht(42263),
      ip = ht(42736);
    const qp = .06,
      op = .02,
      Ip = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Qp = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Yp = (Kp.g + op) / Kp.g,
      Bp = (0, Kp.c)().map((tt => {
        let [pt, ht, Lt, Rt, At, bt] = tt;
        return [pt * Yp, ht * Yp, Lt * Yp, Rt * Yp, At * Yp, bt * Yp]
      })),
      Dp = [{
        rgb: [1, .45, .35],
        alpha: Kp.h
      }, {
        rgb: [.35, .65, 1],
        alpha: Kp.h
      }];

    function Mp() {
      let tt, pt = [];
      const ht = [null, null];

      function Rt(pt, Lt) {
        const Rt = ht[pt];
        null !== Rt ? tt.setGameMesh(Rt, Lt ? {
          anchor: Lt,
          visible: !0
        } : {
          visible: !1
        }) : Lt && (ht[pt] = (0, ip.m)(tt, Bp, Dp[pt], Lt))
      }
      return {
        onCreate(pt) {
          tt = pt
        },
        onReceivedMessageFromServer(ht, At) {
          ht === fp && function(ht) {
            let [At, bt] = ht;
            for (const Lt of pt) tt.disposeGameMesh(Lt);
            if (pt = [], At && bt) {
              const {
                low: ht,
                high: Rt
              } = (0, Lt.ic)(At, bt), Ut = [Rt[0] + 1, Rt[1] + 1, Rt[2] + 1], Gt = [(ht[0] + Ut[0]) / 2, (ht[1] + Ut[1]) / 2, (ht[2] + Ut[2]) / 2], et = [Ut[0] - ht[0] + 2 * op, Ut[1] - ht[1] + 2 * op, Ut[2] - ht[2] + 2 * op];
              pt = [(0, ip.j)(tt, [
                [Gt, et]
              ], Qp), (0, ip.j)(tt, (0, ip.o)(ht, Ut, qp), Ip)]
            }
            Rt(0, At), Rt(1, (0, rp.c)(At, bt) ? null : bt)
          }(At)
        }
      }
    }

    function Cp(tt, pt, ht, Lt) {
      return {
        cosmeticCompanions: St(),
        dialogue: It(Lt.localPlayerId),
        fishing: it(Lt.localPlayerId),
        furnaceSmoke: Wt(),
        ironChest: Rt(),
        lavaParticles: (0, Op.e)(Lt.localPlayerId),
        localBlockBroken: (0, Jt.b)(),
        magnetLoot: Tp(),
        worldBuilderSelection: Mp()
      }
    }

    function jp(tt, pt) {
      for (const Rt of [tt, ...null !== pt && void 0 !== pt ? pt : []]) try {
        var ht;
        null === Rt || void 0 === Rt || null === (ht = Rt.onClose) || void 0 === ht || ht.call(Rt)
      } catch (Lt) {
        console.error("Error in client onClose callback", Lt)
      }
    }
  },
  42736: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => bt,
      g: () => Ut,
      h: () => et,
      j: () => mt,
      m: () => Tt,
      o: () => kt
    });
    const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Rt = [0, 1, 2, 0, 2, 3],
      At = [4, 5];

    function bt(tt, pt, ht, Lt, Rt) {
      for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
    }

    function Ut(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < 6; Rt++) Ot(tt, pt, ht, Lt, Rt)
    }

    function Gt(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < 3; At++) {
        const [bt, Gt] = [(At + 1) % 3, (At + 2) % 3];
        for (const et of [-1, 1])
          for (const kt of [-1, 1]) {
            const mt = [ht[0], ht[1], ht[2]];
            mt[bt] += et * Lt[bt] / 2, mt[Gt] += kt * Lt[Gt] / 2;
            const Tt = [Rt, Rt, Rt];
            Tt[At] = Lt[At] + Rt, Ut(tt, pt, mt, Tt)
          }
      }
    }

    function et(tt, pt, ht, At, bt) {
      for (let Ut = 0; Ut < 6; Ut++)
        for (const Gt of [0, 1]) {
          const [et, kt, mt] = [Gt + 2, Gt + 1, (Gt + 3) % 4], Tt = tt.length / 3;
          for (const [pt, Rt] of [
              [Gt, kt],
              [et, kt],
              [et, mt],
              [Gt, mt]
            ])
            for (let Gt = 0; Gt < 3; Gt++) {
              const et = Lt[3 * (4 * Ut + pt) + Gt],
                kt = Lt[3 * (4 * Ut + Rt) + Gt];
              tt.push((et + (kt - et) * bt) * At / 2 + ht[Gt])
            }
          for (const tt of Rt) pt.push(Tt + tt)
        }
    }

    function kt(tt, pt, ht) {
      const Lt = [pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2]],
        Rt = [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2],
        At = [];
      for (let bt = 0; bt < 3; bt++) {
        const Ut = (bt + 1) % 3,
          Gt = (bt + 2) % 3;
        for (const et of [tt[Ut], pt[Ut]])
          for (const kt of [tt[Gt], pt[Gt]]) {
            const tt = [0, 0, 0],
              pt = [ht, ht, ht];
            tt[bt] = Rt[bt], pt[bt] = Lt[bt] + ht, tt[Ut] = et, tt[Gt] = kt, At.push([tt, pt])
          }
      }
      return At
    }

    function mt(tt, pt, ht) {
      const Lt = pt[0][0],
        Rt = [],
        At = [];
      for (const [bt, Gt] of pt) Ut(Rt, At, [bt[0] - Lt[0], bt[1] - Lt[1], bt[2] - Lt[2]], Gt);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = [],
        At = [];
      for (const [bt, Gt, et, kt, mt, Tt] of pt) Ut(Rt, At, [kt + .5, mt + .5, Tt + .5], [bt, Gt, et]);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Ot(tt, pt, ht, At, bt) {
      let [Ut, Gt, et] = ht, [kt, mt, Tt] = At;
      const Ot = tt.length / 3;
      for (let Rt = 4 * bt; Rt < 4 * bt + 4; Rt++) tt.push(Lt[3 * Rt] * kt / 2 + Ut, Lt[3 * Rt + 1] * mt / 2 + Gt, Lt[3 * Rt + 2] * Tt / 2 + et);
      for (const Lt of Rt) pt.push(Ot + Lt)
    }
  },
  42771: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => wt
    });
    var Lt = ht(900),
      Rt = ht(97),
      At = ht(3658),
      bt = ht(41982),
      Ut = ht(42776),
      Gt = ht(864),
      et = ht(40308),
      kt = ht(26);
    const mt = [.5, .75],
      Tt = [.9, 1.1],
      Ot = Gt.e.Di * Gt.e.playerEyeToHeightRatio;
    class rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt;
        this.localPlayerId = tt, this.ambientLoops = pt, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          gA: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var tt, pt;
          null === (tt = this.loops[0]) || void 0 === tt || tt.setRelativeVolume(this.levels[0]), null === (pt = this.loops[1]) || void 0 === pt || pt.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(tt, pt, ht) {
        ot(this.ear, tt[0], tt[1] + Ot, tt[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - pt, .001)), this.upStretch = Math.max(1, 9 / Math.max(ht + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(tt, pt, ht, Lt) {
        if (!this.loopsOn) return;
        const Rt = this.earSq(tt + .5, pt + 1, ht + .5);
        Rt < this.nearestSq && (this.nearestSq = Rt, ot(this.nearest, tt + .5, pt + 1, ht + .5), ot(this.nearestCell, tt, pt, ht), this.nearestId = Lt)
      }
      endSweep(tt, pt, ht) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && it(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < it(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), qt(this.secondCell, this.firstCell), this.secondId = this.firstId, qt(this.second, this.placed[1])), this.place(tt, 0, this.nearest), qt(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(tt, pt, ht) ? this.place(tt, 1, this.second) : this.stopLoop(1))
      }
      pop(tt, pt) {
        var ht;
        if (it(pt[0], pt[1], pt[2], this.ear) > 36) return;
        const Lt = (0, et.e)("lavaPop");
        Lt && (qt(this.popAt, pt), null === (ht = tt.playSound(this.localPlayerId, Lt, It(mt), It(Tt), this.popSettings)) || void 0 === ht || ht.setPannerAttr(ft))
      }
      loopAt(tt) {
        return this.loops[tt] ? this.placed[tt] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (kt.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (kt.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(tt, pt, ht) {
        let {
          xs: Lt,
          ys: Rt,
          zs: At,
          blockIds: bt
        } = pt, Ut = -1, Gt = 81;
        for (let ft = 0; ft < ht; ft++) {
          const tt = Lt[ft] + .5,
            pt = Rt[ft] + 1,
            ht = At[ft] + .5;
          if (it(tt, pt, ht, this.nearest) < 25) continue;
          const bt = this.earSq(tt, pt, ht);
          bt < Gt && (Gt = bt, Ut = ft)
        }
        const [et, kt, mt] = this.secondCell, [Tt, Ot, rt] = this.second;
        return !!(this.loops[1] && tt.getBlockId(et, kt, mt) === this.secondId && 0 === tt.getBlockId(et, kt + 1, mt) && it(Tt, Ot, rt, this.nearest) >= 25 && Math.sqrt(this.earSq(Tt, Ot, rt)) < Math.min(9, Math.sqrt(Gt) + 2)) || !(Ut < 0) && (ot(this.secondCell, Lt[Ut], Rt[Ut], At[Ut]), this.secondId = bt[Ut], ot(this.second, Lt[Ut] + .5, Rt[Ut] + 1, At[Ut] + .5), !0)
      }
      place(tt, pt, ht) {
        const Lt = Math.sqrt(this.earSq(ht[0], ht[1], ht[2])),
          Rt = Math.max(0, Math.min(1, (9 - Lt) / 5)),
          At = Math.sqrt(it(ht[0], ht[1] + Ot, ht[2], this.ear)),
          bt = .6 * Rt * Math.min(1, 4 / At);
        qt(this.placed[pt], ht);
        const Ut = this.loops[pt];
        Ut ? Math.abs(bt - this.levels[pt]) > .002 && (this.levels[pt] = bt, Ut.setRelativeVolume(bt)) : (this.levels[pt] = bt, this.loops[pt] = tt.playSound(this.localPlayerId, "lavaNear", bt, 1, void 0, !0), this.volumeWatch ??= kt.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= kt.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(tt, pt, ht) {
        const Lt = pt - this.ear[1];
        return (tt - this.ear[0]) ** 2 + (Lt * (Lt > 0 ? this.upStretch : this.downStretch)) ** 2 + (ht - this.ear[2]) ** 2
      }
      stopLoop(tt) {
        var pt;
        null === (pt = this.loops[tt]) || void 0 === pt || pt.stop(), this.loops[tt] = null
      }
    }
    const ft = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Kt() {
      return !0
    }

    function it(tt, pt, ht, Lt) {
      return (tt - Lt[0]) ** 2 + (pt - Lt[1]) ** 2 + (ht - Lt[2]) ** 2
    }

    function qt(tt, pt) {
      tt[0] = pt[0], tt[1] = pt[1], tt[2] = pt[2]
    }

    function ot(tt, pt, ht, Lt) {
      tt[0] = pt, tt[1] = ht, tt[2] = Lt
    }

    function It(tt) {
      let [pt, ht] = tt;
      return pt + Math.random() * (ht - pt)
    }
    const Qt = 17,
      Yt = Math.ceil(4.25),
      Bt = 64,
      Dt = 6 - .3 * Math.SQRT2,
      Mt = {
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
        blendMode: At.h.Add,
        soft: !1
      },
      Ct = {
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
        blendMode: At.h.Add,
        soft: !1
      },
      jt = {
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
        blendMode: At.h.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      lt = {
        ...jt,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Xt = [.45, 0, .45],
      st = [.04, 0, .04],
      dt = [.08, 0, .08],
      Wt = [.35, 0, .35];

    function ut(tt, pt) {
      return Math.ceil((pt * tt.life[1] + 1) * tt.count)
    }
    const Pt = ut(Mt, 4),
      gt = ut(Ct, .5),
      Ft = ut(jt, .5),
      nt = ut(lt, .6);

    function vt(tt, pt, ht, Lt, Rt, At, bt) {
      tt.xs[pt] = ht, tt.ys[pt] = Lt, tt.zs[pt] = Rt, tt.blockIds[pt] = At, tt.surfaceYs[pt] = bt
    }

    function Zt() {
      return {
        xs: new Int32Array(Bt),
        ys: new Int32Array(Bt),
        zs: new Int32Array(Bt),
        blockIds: new Uint16Array(Bt),
        surfaceYs: new Float32Array(Bt)
      }
    }
    class yt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = tt, this.sounds = pt, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bt.q)(), this.embers = new Ut.f(Mt, Pt, Xt), this.pops = new Ut.f(Ct, gt, st), this.popSmoke = new Ut.f(jt, Ft, dt), this.smoke = new Ut.f(lt, nt, Wt), this.live = Zt(), this.count = 0, this.next = Zt(), this.seen = 0, this.nearLive = Zt(), this.nearCount = 0, this.nearNext = Zt(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Yt * Qt), this.heights = new Int32Array(Yt * Qt), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const ht of (0, bt.i)("lava")) this.lava[ht] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(tt, pt) {
        this.frame++;
        const ht = tt.particlesEnabled();
        if (ht || this.sounds) {
          if (this.band < 4) this.sweepBand(tt);
          else {
            const pt = performance.now();
            if (pt - this.lastSweepMs >= 500) {
              const ht = tt.getPositionView(this.localPlayerId);
              if (!ht) return void this.reset();
              this.lastSweepMs = pt, this.startSweep(ht), this.sweepBand(tt)
            }
          }
          this.emit(tt, Math.min(pt, 250) / 1e3, ht)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var tt;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (tt = this.sounds) || void 0 === tt || tt.stop()
      }
      startSweep(tt) {
        var pt;
        this.x0 = Math.floor(tt[0]) - 8, this.y0 = Math.floor(tt[1]) - 5, this.z0 = Math.floor(tt[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = tt[0], this.ear[1] = tt[1] + Ot, this.ear[2] = tt[2], this.feetY = tt[1], this.band = 0, null === (pt = this.sounds) || void 0 === pt || pt.beginSweep(tt, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(tt) {
        const {
          ids: pt,
          heights: ht,
          next: Lt,
          nearNext: Rt,
          ear: At,
          x0: Ut,
          y0: Gt
        } = this, et = this.z0 + this.band * Yt, kt = Math.min(et + Yt, this.z0 + Qt), mt = (kt - et) * Qt;
        tt.readColumnTops(Ut, et, Ut + Qt, kt, Gt, Gt + 5 + 3 + 1, this.lava, pt, ht);
        const Tt = tt.drawsLoweredFluidTops();
        for (let ft = 0; ft < mt; ft++) {
          var Ot;
          const Gt = pt[ft];
          if (0 === Gt) continue;
          const kt = Ut + ft % Qt,
            mt = ht[ft],
            rt = et + Math.floor(ft / Qt);
          if (!tt.isBlockInLoadedChunk(kt, mt + 1, rt) || 0 !== tt.getBlockId(kt, mt + 1, rt)) continue;
          null === (Ot = this.sounds) || void 0 === Ot || Ot.offer(kt, mt, rt, Gt), this.seen++;
          const Kt = this.seen <= Bt ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            it = mt + 1 - (Tt ? (this.fluidColumn[Gt] & bt.c) / 16 : 0);
          Kt < Bt && vt(Lt, Kt, kt, mt, rt, Gt, it);
          const qt = kt + .5 - At[0],
            ot = rt + .5 - At[2],
            It = Math.max(Math.abs(it - At[1]), Math.abs(it - this.feetY));
          if (qt * qt + It * It + ot * ot <= Dt * Dt) {
            this.nearSeen++;
            const tt = this.nearSeen <= Bt ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            tt < Bt && vt(Rt, tt, kt, mt, rt, Gt, it)
          }
        }
        var rt;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, Bt), this.next = this.live, this.live = Lt, this.nearCount = Math.min(this.nearSeen, Bt), this.nearNext = this.nearLive, this.nearLive = Rt, null === (rt = this.sounds) || void 0 === rt || rt.endSweep(tt, Lt, this.count))
      }
      emit(tt, pt, ht) {
        const Lt = this.count;
        if (0 === Lt) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Rt;
        (this.emberBudget = Nt(this.emberBudget, Lt, 3, 4, pt), this.popBudget = Nt(this.popBudget, this.nearCount, 14, .5, pt), this.smokeBudget = Nt(this.smokeBudget, Lt, 6, .6, pt), ht && this.emberBudget >= 1 && this.pickCell(tt, this.live, Lt, 0) && this.embers.emit(tt, this.centre, this.frame) && this.emberBudget--, ht && this.smokeBudget >= 1 && this.pickCell(tt, this.live, Lt, 0) && this.smoke.emit(tt, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(tt, this.nearLive, this.nearCount, .3) && (!ht || this.pops.emit(tt, this.centre, this.frame))) && (ht && this.popSmoke.emit(tt, this.centre, this.frame), null === (Rt = this.sounds) || void 0 === Rt || Rt.pop(tt, this.centre), this.popBudget--)
      }
      pickCell(tt, pt, ht, Lt) {
        const Rt = Math.floor(Math.random() * ht),
          At = pt.xs[Rt],
          bt = pt.ys[Rt],
          Ut = pt.zs[Rt];
        if (tt.getBlockId(At, bt, Ut) !== pt.blockIds[Rt] || 0 !== tt.getBlockId(At, bt + 1, Ut)) return !1;
        const Gt = this.centre;
        return Gt[0] = At + .5 + Lt * (2 * Math.random() - 1), Gt[1] = pt.surfaceYs[Rt], Gt[2] = Ut + .5 + Lt * (2 * Math.random() - 1), !0
      }
    }

    function Nt(tt, pt, ht, Lt, Rt) {
      return Math.min(tt + Math.min(pt / ht, Lt) * Rt, 2)
    }

    function wt(tt, pt) {
      let ht;
      const At = new yt(tt, new rt(tt, pt));
      return {
        onCreate(tt) {
          ht = tt,
            function() {
              return "undefined" !== typeof window && (tt = (0, Rt.isMobile)(), pt = (0, Lt.b)(), tt && null !== pt && xt.has(pt));
              var tt, pt
            }() && At.drawNoParticles()
        },
        onAfterRender(tt) {
          At.onAfterRender(ht, tt)
        },
        onClose() {
          At.dispose()
        }
      }
    }
    const xt = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  11341: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => Rt
    });
    var Lt = ht(26);
    const Rt = "localBlockBroken";

    function At() {
      return {
        onPlayerChangeBlock(tt, pt, ht, At, bt, Ut) {
          "Air" === Ut && Lt.m.bm(Rt)
        }
      }
    }
  },
  42776: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      f: () => At
    });
    const Lt = 1 / .6,
      Rt = {
        kind: "smokePuff"
      };
    class At {
      constructor(tt, pt, ht) {
        this.style = tt, this.capacity = pt, this.half = ht, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, pt, ht) {
        var Lt;
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (ht === this.lastFrame) return !1;
        if (this.lastFrame = ht, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
        return At && (At.moveTo(pt, this.half), At.emit(Rt)), !0
      }
      make(tt, pt, ht) {
        if (ht - this.failedFrame < this.retryFrames && ht >= this.failedFrame) return null;
        const At = tt.createParticles(function(tt, pt) {
          var ht;
          const [
            [At, bt, Ut],
            [Gt, et, kt]
          ] = tt.colours, [mt, Tt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha;
          return {
            texture: null !== (ht = tt.texture) && void 0 !== ht ? ht : tt.soft ? Rt : "square_particle",
            capacity: pt,
            minLifeTime: tt.life[0] / Lt,
            maxLifeTime: tt.life[1] / Lt,
            minEmitPower: tt.power[0] * Lt,
            maxEmitPower: tt.power[1] * Lt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * Lt * Lt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [At, bt, Ut, mt],
              maxColor: [Gt, et, kt, Tt]
            }, {
              timeFraction: 1,
              minColor: [At, bt, Ut, 0],
              maxColor: [Gt, et, kt, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.capacity), {
          pos: pt,
          half: this.half
        });
        return At.isLive() ? (this.retryFrames = 0, this.particles = At, At) : (At.dispose(), this.failedFrame = ht, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  41038: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return null === tt || null === pt ? tt === pt : tt[0] === pt[0] && tt[1] === pt[1] && tt[2] === pt[2]
    }

    function Rt(tt) {
      return [tt[0] + .5, tt[1] + .5, tt[2] + .5]
    }
    ht.d(pt, {
      b: () => Rt,
      c: () => Lt
    })
  },
  41982: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Kt,
      g: () => ft,
      h: () => ot,
      i: () => Ot,
      j: () => mt,
      m: () => Ut,
      q: () => it,
      s: () => Gt,
      v: () => Tt
    });
    var Lt = ht(12029),
      Rt = ht(11932);
    const At = Lt.p.map((tt => {
        const pt = (0, Lt.k)(tt.source, tt.reach).map((tt => Rt.g[tt].id)),
          ht = "water" === tt.family;
        return Object.freeze({
          name: tt.kind,
          family: tt.family,
          reach: tt.reach,
          stepTicks: ht ? 5 : 10,
          slopeDistance: ht ? 4 : 2,
          sourceId: Rt.g[tt.source].id,
          fallingId: Rt.g[(0, Lt.h)(tt.source)].id,
          flowingIds: Object.freeze(pt),
          makesSources: ht,
          stillId: Rt.g[tt.still].id
        })
      })),
      bt = new Map;
    for (const It of At) bt.set(It.sourceId, Object.freeze({
      kind: It,
      state: "source",
      LO: 0
    })), bt.set(It.fallingId, Object.freeze({
      kind: It,
      state: "falling",
      LO: 0
    })), It.flowingIds.forEach(((tt, pt) => {
      bt.set(tt, Object.freeze({
        kind: It,
        state: "flowing",
        LO: pt + 1
      }))
    }));

    function Ut(tt) {
      return At.find((pt => pt.name === tt))
    }

    function Gt(tt) {
      return null === tt ? void 0 : bt.get(tt)
    }
    const et = new Uint8Array(65536);
    for (const [It, Qt] of bt) et[It] = "source" === Qt.state ? 1 : 2;
    const kt = new Map;
    for (const It of At) kt.set(It.stillId, It.family);

    function mt(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.kind.family) && void 0 !== pt ? pt : Tt(tt)
    }

    function Tt(tt) {
      var pt;
      return null === tt ? null : null !== (pt = kt.get(tt)) && void 0 !== pt ? pt : null
    }
    Rt.g.Obsidian.id, Rt.g["Messy Stone"].id;

    function Ot(tt) {
      return At.filter((pt => pt.family === tt)).flatMap((tt => [tt.stillId, tt.sourceId, tt.fallingId, ...tt.flowingIds]))
    }
    const rt = 64,
      ft = 48,
      Kt = 15;

    function it() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let tt = 0;
        for (const pt of At) tt = Math.max(tt, pt.stillId, pt.sourceId, pt.fallingId, ...pt.flowingIds);
        return tt
      }() + 1;
      const pt = new Uint8Array(tt);
      for (const Lt of At) {
        const Rt = ("water" === Lt.family ? 1 : 2) << 4;
        for (const ht of [Lt.stillId, Lt.sourceId]) ht < tt && (pt[ht] = Rt);
        for (const At of [Lt.fallingId, ...Lt.flowingIds]) At < tt && (pt[At] = Rt | rt | ("flowing" !== (ht = bt.get(At)).state ? 0 : 2 + Math.round(12 * ht.LO / ht.kind.reach)))
      }
      var ht;
      return pt
    }
    let qt = null;

    function ot() {
      return qt ??= it(), qt
    }
  },
  7195: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      g: () => Lt,
      k: () => At,
      l: () => Gt,
      n: () => bt
    });
    const Lt = ["sine", "triangle", "square", "sawtooth"],
      Rt = 55,
      At = {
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

    function bt(tt) {
      return "string" !== typeof tt ? tt : Object.hasOwn(At, tt) ? At[tt] : null
    }

    function Ut(tt, pt, ht) {
      return Math.min(ht, Math.max(pt, tt))
    }

    function Gt(tt) {
      const pt = Ut(tt.durationMs, 10, 500),
        ht = Ut(tt.attackMs, 0, pt),
        {
          intonation: Rt
        } = tt;
      return {
        waveform: Lt.includes(tt.waveform) ? tt.waveform : "sine",
        pitchHz: Ut(tt.pitchHz, 20, 4e3),
        glideSemitones: Ut(tt.glideSemitones, -24, 24),
        durationMs: pt,
        attackMs: ht,
        releaseMs: Ut(tt.releaseMs, 0, pt - ht),
        lowpassHz: null === tt.lowpassHz ? null : Ut(tt.lowpassHz, 20, 2e4),
        volume: Ut(tt.volume, 0, 2),
        intonation: {
          variationSemitones: Ut(Rt.variationSemitones, 0, 6),
          declineSemitones: Ut(Rt.declineSemitones, 0, 12),
          questionRiseSemitones: Ut(Rt.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ut(Rt.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ut(tt.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);