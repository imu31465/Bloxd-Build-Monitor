export const id = 36;
export const ids = [36];
export const modules = {
  42035: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      d: () => us,
      e: () => Zs,
      g: () => ns,
      i: () => Es,
      m: () => Ks,
      p: () => bs,
      r: () => os,
      t: () => cs
    });
    const us = 1.001,
      ns = .501,
      cs = .025,
      Es = .75,
      Ks = .375,
      bs = 1 - (1 - Es) / (1 - Ks);

    function os(ss) {
      return ss * (1 - Ks) / (1 - Ks * ss)
    }
    const Zs = .08,
      Us = 4;

    function Ps() {
      const ss = ns,
        ws = cs,
        Gs = ss - ws / 2,
        us = (2 * ss - 2 * ws) / (2 * Us - 1),
        Es = [];
      for (const ns of [-Gs, Gs])
        for (const cs of [-Gs, Gs])
          for (let Gs = 0; Gs < Us; Gs++) {
            const Ks = -ss + ws + us * (2 * Gs + .5);
            Es.push([us, ws, ws, Ks, ns, cs]), Es.push([ws, us, ws, ns, Ks, cs]), Es.push([ws, ws, us, ns, cs, Ks])
          }
      for (const ns of [-Gs, Gs])
        for (const ss of [-Gs, Gs])
          for (const us of [-Gs, Gs]) Es.push([ws, ws, ws, ns, ss, us]);
      return Es
    }
  },
  43224: (ss, ws, Gs) => {
    function us(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function ns(ss) {
      const ws = ss.particles;
      return {
        opts: {
          texture: ws.texture,
          capacity: ws.capacity,
          minLifeTime: ws.minLifeTime,
          maxLifeTime: ws.maxLifeTime,
          minSize: ws.minSize,
          maxSize: ws.maxSize,
          minEmitPower: ws.minEmitPower,
          maxEmitPower: ws.maxEmitPower,
          emitRate: ws.emitRate,
          gravity: us(ws.gravity),
          dir1: us(ws.dir1),
          dir2: us(ws.dir2),
          colorGradients: ws.colorGradients,
          blendMode: ws.blendMode
        },
        half: [ws.width / 2, ws.height / 2, ws.depth / 2]
      }
    }
    Gs.d(ws, {
      d: () => ns
    })
  },
  43218: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => us
    });
    const us = 130,
      ns = {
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
  41264: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => os,
      j: () => bs,
      l: () => Es
    });
    var us = Gs(129);
    const ns = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      cs = "PetRoot";
    let Es = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ks = ns;
    new Map, new Map, new Map;

    function bs(ss) {
      var ws;
      return null !== (ws = (0, us.b)(Es, ss)) && void 0 !== ws ? ws : null
    }

    function os(ss) {
      var ws;
      return null !== (ws = (0, us.b)(Ks, ss)) && void 0 !== ws ? ws : null
    }
  },
  43215: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => os,
      i: () => bs,
      j: () => Us
    });
    var us = Gs(129),
      ns = Gs(2930),
      cs = Gs(43218);
    const Es = ["hat", "head"];
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Vq = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var ws;
        const {
          feet: Gs,
          heading: us,
          tuning: ns
        } = ss, cs = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Es,
          Vq: Ks,
          target: os
        } = this;
        if (this.started && cs > 0) {
          const ss = Math.hypot(Gs[0] - this.lastFeet[0], Gs[1] - this.lastFeet[1], Gs[2] - this.lastFeet[2]);
          this.speed += (ss / cs - this.speed) * Math.min(cs / .15, 1)
        }
        this.lastFeet[0] = Gs[0], this.lastFeet[1] = Gs[1], this.lastFeet[2] = Gs[2];
        const Zs = this.speed > .3;
        this.stillS = Zs ? 0 : this.stillS + cs;
        const Ps = this.stillS >= .6 && !this.tricking(ns) ? "perched" : "flying";
        "flying" === Ps && "perched" === Es.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += cs, this.stepTrick(ns, "flying" === Ps && Zs && this.sinceTakeOffS >= .4, cs), Es.mode = Ps, Es.moving = Zs;
        const xs = Math.sin(us),
          qs = Math.cos(us);
        "perched" === Ps ? (Us(os, Gs, ns.perchOffset, xs, qs), os[1] += ss.headTopY - Gs[1]) : (Us(os, Gs, ns.followOffset, xs, qs), os[1] += bs(ns, ss.timeS));
        const {
          pos: ks
        } = Es, Qs = Math.hypot(os[0] - ks[0], os[1] - ks[1], os[2] - ks[2]);
        if (!this.started || Qs > 8 || "perched" === Ps && (this.perchLocked || Qs < .05)) this.perchLocked = this.started && "perched" === Ps, ks[0] = os[0], ks[1] = os[1], ks[2] = os[2], Ks[0] = Ks[1] = Ks[2] = 0;
        else {
          const ss = ns.followStiffness;
          for (let ws = 0; ws < 3; ws++) Ks[ws] += (ss * ss * (os[ws] - ks[ws]) - 2 * ss * Ks[ws]) * cs, ks[ws] += Ks[ws] * cs
        }
        const Ms = us + ns.yawOffset;
        var ls;
        return this.started ? Es.yaw += ((ls = Ms - Es.yaw) - 2 * Math.PI * Math.round(ls / (2 * Math.PI))) * Math.min(8 * cs, 1) : Es.yaw = Ms, this.started = !0, Es.seated = "perched" === Ps && this.perchLocked, Es.clip = null === (ws = ns.clips) || void 0 === ws ? void 0 : ws[this.XG(Ps, ns)], Es
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, ws, Gs) {
        var us;
        this.trickS += Gs;
        const {
          trick: ns
        } = ss;
        ns && void 0 !== (null === (us = ss.clips) || void 0 === us ? void 0 : us.trick) && ws && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(ns)), this.untilTrickS -= Gs, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(ns)))
      }
      trickGap(ss) {
        let {
          minGapS: ws,
          maxGapS: Gs
        } = ss;
        return ws + (Gs - ws) * this.random()
      }
      XG(ss, ws) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(ws) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function bs(ss, ws) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * ws)
    }

    function os(ss, ws) {
      let Gs = cs.e;
      for (const Ks of Es) {
        const Es = ss[Ks];
        if (void 0 === Es) continue;
        const bs = (0, us.b)(cs.c[Ks], Es);
        void 0 !== bs && bs > Gs && !Zs((0, us.b)(ns.h[Ks], Es), ws) && (Gs = bs)
      }
      return (Gs - cs.e) / 64
    }

    function Zs(ss, ws) {
      var Gs;
      const us = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== Gs ? Gs : [];
      return us.length > 0 && us.every((ss => {
        var Gs, us;
        return null !== (Gs = null === (us = ss.hideOnArmourPartsEquip) || void 0 === us ? void 0 : us.some(ws)) && void 0 !== Gs && Gs
      }))
    }

    function Us(ss, ws, Gs, us, ns) {
      const [cs, Es, Ks] = Gs;
      ss[0] = ws[0] + cs * ns + Ks * us, ss[1] = ws[1] + Es, ss[2] = ws[2] - cs * us + Ks * ns
    }
  },
  7121: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => hs,
      h: () => Ts
    });
    var us = Gs(7128),
      ns = Gs(405);
    const cs = 120,
      Es = 260,
      Ks = 1.15,
      bs = 1.2,
      os = 2,
      Zs = 1.08,
      Us = .8,
      Ps = .95,
      xs = 8,
      qs = "[\"')\\]\u300d\u300f\uff09]*",
      ks = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qs}$`),
      Qs = new RegExp(`[?\uff1f]${qs}$`),
      Ms = new RegExp(`[!\uff01]${qs}$`),
      ls = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Cs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ms = new RegExp(`[${Cs}]`),
      gs = new RegExp(`[${Cs}]|[^${Cs}]+`, "g"),
      rs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ds(ss) {
      let ws = 2166136261;
      for (let Gs = 0; Gs < ss.length; Gs++) ws ^= ss.charCodeAt(Gs), ws = Math.imul(ws, 16777619);
      return (ws >>> 0) / 4294967295 * 2 - 1
    }

    function ys(ss) {
      var ws;
      if (ms.test(ss)) return 1;
      const Gs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        us = Gs.replace(/[^0-9]/g, "");
      if (us.length > 0 && !/\p{L}/u.test(Gs)) return Math.min(us.length, 4);
      const ns = null !== (ws = Gs.match(rs)) && void 0 !== ws ? ws : [];
      if (0 === ns.length) {
        var cs, Es;
        const ss = null !== (cs = null === (Es = Gs.match(/\p{L}/gu)) || void 0 === Es ? void 0 : Es.length) && void 0 !== cs ? cs : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), xs)
      }
      const Ks = Gs.replace(/[^\p{L}]/gu, ""),
        bs = ns.length > 1 && "e" === ns.at(-1) && Ks.endsWith("e") && !Ks.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(ns.length - (bs ? 1 : 0), xs)
    }

    function Fs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function zs(ss) {
      const ws = ss.replace(/[^\p{L}]/gu, "");
      return ws.length >= 2 && ws === ws.toUpperCase() && ws !== ws.toLowerCase()
    }

    function Os(ss, ws) {
      var Gs;
      const xs = ws && (0, us.j)(ws),
        qs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.syllableMs) && void 0 !== Gs ? Gs : us.b,
        Cs = function(ss) {
          const ws = [];
          for (const us of (0, ns.gc)(ss))
            if ("string" === typeof us)
              for (const ss of us.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  ws.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!ms.test(ss)) {
                  ws.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let us = !0;
                for (const ns of null !== (Gs = ss.match(gs)) && void 0 !== Gs ? Gs : []) {
                  var Gs;
                  const ss = ws.at(-1);
                  us || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ms.test(ns) || /[\p{L}\p{N}]/u.test(ns) ? (us || ws.push({
                    kind: "space",
                    text: "\u200b"
                  }), ws.push({
                    kind: "word",
                    text: ns,
                    delayMs: 0
                  }), us = !1) : ss.text += ns
                }
              } else ws.push({
                kind: "icon",
                text: us.icon,
                delayMs: 0
              });
          return ws
        }(ss),
        rs = [];
      let Os = [];
      for (const us of Cs) "space" !== us.kind && (Os.push(us), ks.test(us.text) && (rs.push(Os), Os = []));
      rs.push(Os);
      const Is = [];
      let es = 0;
      for (const us of rs) {
        var Bs, Hs;
        const ss = null !== (Bs = null === (Hs = us.at(-1)) || void 0 === Hs ? void 0 : Hs.text) && void 0 !== Bs ? Bs : "",
          ws = Qs.test(ss),
          Gs = Ms.test(ss),
          ns = us.map((ss => "word" === ss.kind ? ys(ss.text) : 1)),
          Cs = ns.findLastIndex((ss => ss > 0));
        for (const [Qs, Ms] of us.entries()) {
          const ss = "word" === Ms.kind,
            us = ns[Qs];
          Ms.delayMs = es;
          for (let ns = 0; xs && ns < us; ns++) {
            const {
              intonation: cs
            } = xs;
            let Es = Cs > 0 ? -cs.declineSemitones * (Qs / Cs) : 0;
            Es += Ds(`${Fs(Ms.text)}|${ns}`) * cs.variationSemitones;
            const ks = Math.min(1, cs.variationSemitones);
            let ls = xs.glideSemitones,
              ms = 1;
            Gs && (Es += cs.exclaimLiftSemitones, ms *= Ks), ws && Qs === Cs && (Es += cs.questionRiseSemitones * (us > 1 ? .5 + .5 * ns / (us - 1) : 1), ns === us - 1 && (ls = Math.abs(ls) + cs.questionRiseSemitones / 2)), ss && zs(Ms.text) && (Es += os * ks, ms *= bs), us > 1 && 0 === ns && (Es += Us * ks, ms *= Zs), Is.push({
              atMs: es + ns * qs,
              semitones: Es,
              glideSemitones: ls,
              durationMs: ns < us - 1 ? Math.min(xs.durationMs, qs * Ps) : xs.durationMs,
              level: ms
            })
          }
          es += us * qs + (ks.test(Ms.text) ? Es : ls.test(Ms.text) ? cs : 0)
        }
      }
      return {
        pieces: Cs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: Is
      }
    }
    var Is = Gs(1389),
      es = Gs(1436),
      Bs = Gs(2314);

    function Hs(ss) {
      if ("string" === typeof ss) return ss;
      const ws = es.f.get().getCurrentLanguageCode();
      return (0, Is.w)(ws, ss.translationKey, (0, Is.u)(ss.params, Bs.b.shown))
    }

    function Ts(ss) {
      const ws = void 0 === ss.voice ? null : (0, us.m)(ss.voice),
        Gs = ws && (0, us.j)(ws);
      return {
        plan: Os(Hs(ss.line), Gs),
        synth: Gs
      }
    }

    function hs(ss) {
      const ws = [];
      let Gs = [];
      for (const [ns, cs] of ss.entries()) {
        var us;
        "space" === cs.kind && (" " !== cs.text || "icon" !== (null === (us = ss[ns + 1]) || void 0 === us ? void 0 : us.kind)) ? (Gs.length > 0 && ws.push(Gs), ws.push([cs]), Gs = []) : Gs.push(cs)
      }
      return Gs.length > 0 && ws.push(Gs), ws
    }
  },
  7136: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      d: () => Us
    });
    var us = Gs(7143),
      ns = Gs(22);
    const cs = .25,
      Es = .85,
      Ks = .02,
      bs = .01;

    function os(ss, ws, Gs, us, ns, cs, Ks) {
      const {
        waveform: bs,
        pitchHz: os,
        attackMs: Zs,
        releaseMs: Us,
        lowpassHz: Ps
      } = Gs, xs = ns + us.durationMs / 1e3, qs = os * 2 ** (us.semitones / 12), ks = ss.createOscillator();
      ks.type = bs, ks.frequency.setValueAtTime(qs, ns), ks.frequency.exponentialRampToValueAtTime(qs * 2 ** (us.glideSemitones / 12), xs);
      const Qs = ns + Math.min(Zs, us.durationMs) / 1e3,
        Ms = ss.createGain();
      Ms.gain.setValueAtTime(0, ns), Ms.gain.linearRampToValueAtTime(cs, Qs), Ms.gain.linearRampToValueAtTime(cs * Es, Math.max(Qs, xs - Us / 1e3)), Ms.gain.linearRampToValueAtTime(0, xs);
      const ls = [ks];
      if (null !== Ps) {
        const ws = ss.createBiquadFilter();
        ws.type = "lowpass", ws.frequency.value = Ps, ls.push(ws)
      }
      ls.push(Ms, ws);
      for (let Es = 1; Es < ls.length; Es++) ls[Es - 1].connect(ls[Es]);
      return ks.onended = () => {
        for (const ss of ls.slice(0, -1)) ss.disconnect();
        Ks()
      }, ks.start(ns), ks.stop(xs), ks
    }

    function Zs(ss, ws, Gs, us, ns, Es) {
      if (0 === us.length) return Es(), () => {};
      const Zs = cs * Gs.volume * ns,
        Us = ss.createGain();
      Us.connect(ws);
      const Ps = ss.currentTime + Ks,
        xs = new Set;
      for (const cs of us) {
        const ws = os(ss, Us, Gs, cs, Ps + cs.atMs / 1e3, Zs * cs.level, (() => {
          xs.delete(ws), 0 === xs.size && (Us.disconnect(), Es())
        }));
        xs.add(ws)
      }
      return () => {
        const ws = ss.currentTime;
        Us.gain.setTargetAtTime(0, ws, bs);
        for (const ss of xs) try {
          ss.stop(ws + 5 * bs)
        } catch {}
      }
    }

    function Us(ss, ws) {
      var Gs;
      const cs = us.Howler.ctx,
        Es = us.Howler.masterGain;
      if (!cs || !Es || !ns.e.get("soundOnFromAd")) return () => {};
      const Ks = us.Howler;
      return null === (Gs = Ks._autoResume) || void 0 === Gs || Gs.call(Ks), Zs(cs, Es, ss, ws, ns.e.get("soundVolume"), (() => {
        var ss;
        null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
      }))
    }
  },
  43211: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      closeClientGame: () => Ow,
      createDefaultClientPlugins: () => zw
    });
    var us = Gs(418);

    function ns() {
      let ss;
      return {
        onCreate(ws) {
          ss = ws
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(ws, Gs, ns, cs, Es, Ks) {
          var bs, os;
          if ("Iron Chest" !== ss.getMetaInfo(Es).rootName) return;
          if (!ss.hasEffect(ws, "Thief")) return;
          const Zs = ss.getBlockData(Gs, ns, cs);
          return ss.getPlayerDbId(ws) !== (null === Zs || void 0 === Zs || null === (bs = Zs.persisted) || void 0 === bs || null === (os = bs.shared) || void 0 === os ? void 0 : os.ownerDbId) ? (ss.sendMessage(ws, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: us.L.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var cs = Gs(3603),
      Es = Gs(743);
    const Ks = 8.4,
      bs = 1e-4,
      os = .15,
      Zs = .04,
      Us = [.12, .04, .12],
      Ps = 26,
      xs = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: bs,
        maxLifeTime: bs,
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
        blendMode: cs.e.Standard
      },
      qs = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Ps,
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
        blendMode: cs.e.Standard
      },
      ks = [0, 0, 0],
      Qs = [0, 0, 0];

    function Ms(ss) {
      const ws = new Map;
      let Gs = null;

      function us(ss) {
        var ws, Gs;
        null === (ws = ss.bubbles) || void 0 === ws || ws.stop(), null === (Gs = ss.fish) || void 0 === Gs || Gs.stop()
      }

      function ns(Gs) {
        if (!Gs.readDrawnPosition(ss, Qs)) {
          for (const ss of ws.values()) {
            var us;
            null === (us = ss.bubbles) || void 0 === us || us.setEmitRate(0)
          }
          return
        }
        const ns = performance.now();
        for (const [ss, Es] of ws) {
          var cs;
          if (null === (cs = Es.bubbles) || void 0 === cs || cs.setEmitRate(0), !Gs.readDrawnPosition(ss, ks)) continue;
          if (!((ks[0] - Qs[0]) ** 2 + (ks[1] - Qs[1]) ** 2 + (ks[2] - Qs[2]) ** 2 < 900)) continue;
          const ws = Math.max(0, Es.biteAt - ns),
            us = Es.approachDurationMs > 0 ? Math.min(1, 1 - ws / Es.approachDurationMs) : 1,
            bs = (Es.approachDurationMs - ws) / 1e3,
            Ms = Es.phase + .25 * Math.sin(1.7 * bs + Es.phase),
            ls = Math.min(Es.approachDurationMs / 3e3 * 2.8, Ks) * (1 - us) * (1 + .15 * Math.sin(2.1 * bs + Es.phase)),
            Cs = Math.min(1, 4 * (1 - us)),
            ms = (.45 * Math.sin(4.1 * bs + Es.phase) + .18 * Math.sin(9.7 * bs + 2 * Es.phase)) * Cs,
            gs = ks[0] + Math.cos(Ms) * ls - Math.sin(Ms) * ms,
            rs = Math.ceil(Es.surfaceY),
            Ds = ks[2] + Math.sin(Ms) * ls + Math.cos(Ms) * ms,
            {
              fishAt: ys,
              bubblesAt: Fs
            } = Es;
          ys[0] = Fs[0] = gs, ys[1] = rs + os, Fs[1] = rs + Zs, ys[2] = Fs[2] = Ds, Es.fish ??= Gs.createParticles(xs, {
            pos: ys
          }), Es.fish.moveTo(ys), Es.fish.emit(1), Es.bubbles ??= Gs.createParticles(qs, {
            pos: Fs,
            half: Us
          }), Es.bubbles.moveTo(Fs), Es.bubbles.setEmitRate(Ps + 32 * (.5 + .5 * Math.sin(9 * bs + Es.phase)) ** 4 + 13 * us)
        }
      }
      return {
        onCreate(ss) {
          Gs = ss
        },
        onAfterRender() {
          Gs && ns(Gs)
        },
        onClose() {
          for (const ss of ws.values()) us(ss);
          ws.clear(), Gs = null
        },
        onReceivedMessageFromServer(ss, Gs) {
          if (ss !== Es.w) return;
          const {
            hookId: ns,
            waiting: cs
          } = Gs;
          if (cs) ws.has(ns) || ws.set(ns, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + cs.remainingMs,
            approachDurationMs: cs.durationMs,
            surfaceY: cs.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ss = ws.get(ns);
            ss && us(ss), ws.delete(ns)
          }
        }
      }
    }
    var ls = Gs(7136),
      Cs = Gs(7121);

    function ms(ss) {
      let ws, Gs = null,
        us = null;
      const ns = () => {
        var ss;
        null === (ss = us) || void 0 === ss || ss(), us = null
      };
      return {
        onCreate(us) {
          ws = us, Gs = ws.getClientOption(ss, "dialogue")
        },
        onAfterRender() {
          if (!ws) return;
          const cs = ws.getClientOption(ss, "dialogue");
          if (cs === Gs) return;
          if (Gs = cs, ns(), !cs || !1 === cs.animateIn) return;
          const {
            plan: Es,
            synth: Ks
          } = (0, Cs.h)(cs);
          Ks && (us = (0, ls.d)(Ks, Es.blips))
        },
        onClose: ns
      }
    }
    var gs = Gs(42532);
    const rs = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Ds = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      ys = [0, 1, 2, 0, 2, 3];

    function Fs(ss, ws, Gs) {
      var us;
      let [ns, cs, Es] = ws;
      if (ss.hasPackModel("Furnace")) return null;
      const Ks = ((null !== (us = ss.getMetaInfo(Gs).rot) && void 0 !== us ? us : 1) - 1) * Math.PI / 2,
        bs = Math.PI + Ks,
        os = Math.cos(bs),
        Zs = Math.sin(bs),
        Us = [];
      for (const [qs, ks] of rs) Us.push(qs * os, ks, -qs * Zs);
      const Ps = {
          positions: Us,
          indices: ys,
          uvs: Ds
        },
        xs = [ns + .5 + .51 * Math.sin(Ks), cs + .375, Es + .5 + .51 * Math.cos(Ks)];
      return ss.createGameMesh(Ps, {
        kind: "furnaceFire"
      }, xs)
    }

    function zs(ss) {
      return Math.floor(ss / 200) % 3
    }

    function Os(ss, ws, Gs) {
      ss.setGameMesh(ws, {
        uvOffset: [0, Gs / 3]
      })
    }
    const Is = [.12, .025, .12],
      es = [{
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
          blendMode: cs.e.Standard,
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
          blendMode: cs.e.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Bs {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ss, ws) {
        const Gs = ss.getBlockId(ws[0], ws[1], ws[2]);
        if ("Furnace" !== ss.getMetaInfo(Gs).rootName) return;
        const us = performance.now();
        let ns = this.smokes.find((ss => ss.pos[0] === ws[0] && ss.pos[1] === ws[1] && ss.pos[2] === ws[2] && ss.fb === Gs));
        if (ns || (ns = {
            pos: [ws[0], ws[1], ws[2]],
            fb: Gs,
            endMs: us,
            lastBurstMs: -1 / 0,
            pending: new Array(es.length).fill(0),
            fire: Fs(ss, ws, Gs)
          }, this.smokes.push(ns), null !== ns.fire && (Os(ss, ns.fire, zs(us)), this.shownFireFrame = -1)), ns.endMs = us + 6e3, this.smokes.length > 4) {
          const ws = this.smokes.reduce(((ss, ws) => ws.endMs < ss.endMs ? ws : ss));
          Hs(ss, ws), this.smokes.splice(this.smokes.indexOf(ws), 1)
        }
        us - ns.lastBurstMs >= 300 && (ns.lastBurstMs = us, es.forEach(((ss, ws) => {
          ns.pending[ws] += ss.style.count
        })))
      }
      onAfterRender(ss, ws) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Gs = performance.now();
        this.smokes = this.smokes.filter((ws => {
          const [us, ns, cs] = ws.pos, Es = Gs < ws.endMs && ss.getBlockId(us, ns, cs) === ws.fb;
          return Es || Hs(ss, ws), Es
        }));
        const us = zs(Gs);
        if (us !== this.shownFireFrame) {
          this.shownFireFrame = us;
          for (const ws of this.smokes) null !== ws.fire && Os(ss, ws.fire, us)
        }
        if (!ss.particlesEnabled()) {
          for (const ss of this.smokes) ss.pending.fill(0);
          return
        }
        const ns = Math.min(ws, 250) / 1e3;
        for (const cs of this.smokes) {
          const [ws, us, Es] = cs.pos;
          if (0 !== ss.getBlockId(ws, us + 1, Es)) {
            cs.pending.fill(0);
            continue
          }
          const Ks = (cs.endMs - Gs) / 6e3,
            bs = this.centre;
          bs[0] = ws + .5, bs[1] = us + 1.275, bs[2] = Es + .5, es.forEach(((ws, Gs) => {
            cs.pending[Gs] += ws.perSecond * Ks * ns;
            const us = Math.floor(cs.pending[Gs]);
            us > 0 && this.emit(ss, Gs, bs, us) && (cs.pending[Gs] -= us)
          }))
        }
      }
      dispose(ss) {
        for (const Gs of this.smokes) Hs(ss, Gs);
        this.smokes = [];
        for (const Gs of null !== (ws = this.puffers) && void 0 !== ws ? ws : []) {
          var ws;
          Gs.dispose()
        }
        this.puffers = null
      }
      emit(ss, ws, Gs, us) {
        return this.puffers ??= es.map((ss => {
          let {
            style: ws,
            perSecond: Gs
          } = ss;
          const us = (ws.count / .3 + Gs) * ws.life[1];
          return new gs.i(ws, Math.ceil(4 * us), Is)
        })), this.puffers[ws].emit(ss, Gs, this.renderFrame, us)
      }
    }

    function Hs(ss, ws) {
      null !== ws.fire && (ss.disposeGameMesh(ws.fire), ws.fire = null)
    }

    function Ts() {
      let ss;
      const ws = new Bs;
      return {
        onCreate(ws) {
          ss = ws
        },
        onReceivedMessageFromServer(Gs, us) {
          Gs === Es.y && ws.start(ss, us)
        },
        onAfterRender(Gs) {
          ws.onAfterRender(ss, Gs)
        },
        onClose() {
          ws.dispose(ss)
        }
      }
    }
    var hs = Gs(838),
      Ss = Gs(41264),
      ts = Gs(43215),
      Rs = Gs(43224);
    class Ws {
      constructor(ss, ws, Gs) {
        this.api = ss, this.wearer = ws, this.name = Gs, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new ts.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Vs(ss, {
          local: !1
        })
      }
      update(ss) {
        var ws;
        const Gs = (0, Ss.j)(this.name);
        if (!Gs) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Gs.model && this.madeFrom.scale === Gs.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Gs.model, Gs.scale), this.madeFrom = Gs, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(ss.drawn && !ss.ownFirstPerson)) return this.trail.update(this.trailOf(Gs), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const us = this.motion.step({
          dt: ss.dt,
          feet: ss.feet,
          heading: ss.heading,
          headTopY: ss.headTopY + this.rise,
          tuning: Gs,
          timeS: ss.timeS
        });
        this.model.setPose(us.pos, us.yaw + Math.PI), this.model.setClip(null !== (ws = us.clip) && void 0 !== ws ? ws : null);
        const ns = us.seated ? Gs : null;
        ns !== this.perchedWith && (this.perchedWith = ns, this.setPerch()), this.setShown(!0), this.raiseNametag(Gs.nametagRaise + this.rise), this.trail.update(this.trailOf(Gs), "flying" === us.mode && us.moving ? us.pos : null, us.yaw)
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
        var ws;
        return this.trailAllowed && null !== (ws = ss.trail) && void 0 !== ws ? ws : null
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
        const ws = this.perchedWith;
        var Gs;
        if (!ws) return void(null === (Gs = this.model) || void 0 === Gs || Gs.setPerch(null));
        const [us, ns, cs] = ws.perchOffset;
        null === (ss = this.model) || void 0 === ss || ss.setPerch({
          YG: this.wearer,
          offset: [us, ns + this.rise, cs],
          yaw: ws.yawOffset
        })
      }
      setShown(ss) {
        this.model && ss !== this.shown && (this.shown = ss, this.model.setVisible(ss))
      }
    }
    class Vs {
      constructor(ss, ws) {
        this.api = ss, this.opts = ws, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== ws;
        if (ss !== this.madeFrom && this.stop(), !ss) return;
        const ns = us && null !== ws;
        if (ws) {
          const {
            centre: us
          } = this;
          if ((0, ts.j)(us, ws, ss.offset, Math.sin(Gs), Math.cos(Gs)), this.particles) this.particles.moveTo(us, this.half);
          else if (ns) {
            const ws = (0, Rs.d)(ss);
            this.half = ws.half, this.particles = this.api.createParticles({
              ...ws.opts,
              isLocal: this.opts.local
            }, {
              pos: us,
              half: ws.half
            }), this.madeFrom = ss, this.emitting = !0
          }
        }
        this.particles && ns !== this.emitting && (this.emitting = ns, this.particles.setEmitRate(ns ? ss.particles.emitRate : 0))
      }
      stop() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Ls {
      constructor(ss, ws) {
        this.name = ws, this.particles = void 0, this.particles = new Vs(ss, {
          local: !0
        })
      }
      update(ss) {
        const ws = (0, Ss.i)(this.name),
          Gs = null !== ws && (ss.ownFirstPerson ? ws.ownInFirstPerson : ss.drawn);
        this.particles.update(ws, ss.placed ? ss.feet : null, ss.heading, Gs)
      }
      stop() {
        this.particles.stop()
      }
    }
    const ps = .25,
      vs = 48,
      Ys = 4,
      as = 24,
      fs = 12,
      Ns = 12,
      Xs = .6,
      As = 1 / hs.i.playerEyeToHeightRatio;

    function ds(ss, ws, Gs) {
      const us = ss.filter((ss => ss[ws] <= vs));
      return us.sort(((ss, Gs) => ss[ws] - Gs[ws])), new Set(us.slice(0, Gs).map((ss => ss.id)))
    }

    function is() {
      let ss;
      const ws = new Map;
      let Gs = 0,
        us = 0;
      const ns = [0, 0, 0],
        cs = {
          feet: ns,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Es(ss) {
        var ws, Gs;
        null === (ws = ss.pet) || void 0 === ws || ws.dispose(), null === (Gs = ss.aura) || void 0 === Gs || Gs.stop()
      }

      function Ks(ws, Gs) {
        var us, Es;
        const {
          id: Ks
        } = ws, bs = ss.readDrawnPosition(Ks, ns) ? ss.getDrawnHeading(Ks) : null, os = null === bs ? null : ss.getDrawnEyeHeight(Ks);
        if (cs.placed = null !== bs && null !== os, null === bs || null === os) cs.drawn = !1, cs.ownFirstPerson = !1;
        else {
          const ws = Gs.cameraPosition;
          cs.heading = bs, cs.headTopY = ns[1] + os * As, cs.drawn = ss.isAlive(Ks) && ss.isEntityDrawn(Ks), cs.ownFirstPerson = ss.isLocalPlayer(Ks) && ss.isAlive(Ks) && Math.hypot(ws[0] - ns[0], ws[1] - ns[1] - os, ws[2] - ns[2]) < Xs
        }
        null === (us = ws.pet) || void 0 === us || us.update(cs), null === (Es = ws.aura) || void 0 === Es || Es.update(cs)
      }
      return {
        onCreate(ws) {
          ss = ws
        },
        onAfterRender(bs, os) {
          const Zs = bs / 1e3;
          us += Zs, Gs -= Zs, Gs <= 0 && (Gs = ps, function(Gs) {
            const us = [];
            for (const Es of ss.getPlayerIds()) {
              const cs = ss.getPlayerCosmetics(Es);
              if (!cs) continue;
              const Ks = void 0 !== cs.pet && (0, Ss.j)(cs.pet) ? cs.pet : null,
                bs = void 0 !== cs.aura && (0, Ss.i)(cs.aura) ? cs.aura : null;
              if (null === Ks && null === bs || !ss.readDrawnPosition(Es, ns)) continue;
              const os = Math.hypot(ns[0] - Gs[0], ns[1] - Gs[1], ns[2] - Gs[2]),
                Zs = ws.get(Es);
              us.push({
                id: Es,
                pet: Ks,
                aura: bs,
                rise: null === Ks ? 0 : (0, ts.e)(cs, (ws => ss.isArmourPartWorn(Es, ws))),
                petDist: null === Ks ? 1 / 0 : os - (null !== Zs && void 0 !== Zs && Zs.pet ? Ys : 0),
                auraDist: null === bs ? 1 / 0 : os - (null !== Zs && void 0 !== Zs && Zs.aura ? Ys : 0)
              })
            }
            const cs = ds(us, "petDist", as),
              Ks = ss.particlesEnabled(),
              bs = Ks ? ds(us, "auraDist", fs) : new Set,
              os = Ks ? ds(us.filter((ss => {
                var ws;
                return null !== ss.pet && cs.has(ss.id) && void 0 !== (null === (ws = (0, Ss.j)(ss.pet)) || void 0 === ws ? void 0 : ws.trail)
              })), "petDist", Ns) : new Set,
              Zs = new Set;
            for (const {
                id: ns,
                pet: Es,
                aura: Cs,
                rise: ms
              }
              of us) {
              var Us, Ps, xs, qs, ks;
              const Gs = null !== (Us = ws.get(ns)) && void 0 !== Us ? Us : {
                  id: ns,
                  pet: null,
                  aura: null
                },
                us = cs.has(ns) ? Es : null,
                Ks = bs.has(ns) ? Cs : null;
              var Qs, Ms, ls;
              (null === (Ps = Gs.pet) || void 0 === Ps ? void 0 : Ps.name) !== us ? (null === (Qs = Gs.pet) || void 0 === Qs || Qs.dispose(), Gs.pet = null === us ? null : new Ws(ss, ns, us)) : null === (Ms = Gs.pet) || void 0 === Ms || Ms.refreshNametag(), null === (xs = Gs.pet) || void 0 === xs || xs.wearOver(ms), null === (qs = Gs.pet) || void 0 === qs || qs.allowTrail(os.has(ns)), (null === (ks = Gs.aura) || void 0 === ks ? void 0 : ks.name) !== Ks && (null === (ls = Gs.aura) || void 0 === ls || ls.stop(), Gs.aura = null === Ks ? null : new Ls(ss, Ks)), (Gs.pet || Gs.aura) && (ws.set(ns, Gs), Zs.add(ns))
            }
            for (const [ss, ns] of ws) Zs.has(ss) || (Es(ns), ws.delete(ss))
          }(os.cameraPosition)), cs.dt = Zs, cs.timeS = us;
          for (const ss of ws.values()) Ks(ss, os)
        },
        onClose() {
          for (const ss of ws.values()) Es(ss);
          ws.clear()
        }
      }
    }
    var sw = Gs(11254);
    const ww = "skyblockLoot",
      Gw = "autoPickupClick";
    var uw = Gs(2010);

    function nw(ss, ws) {
      return [{
        timeFraction: 0,
        minColor: [255 * ss[0], 255 * ss[1], 255 * ss[2], 1],
        maxColor: [255 * ws[0], 255 * ws[1], 255 * ws[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Ew = [0, 0, 0],
      Jw = {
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
        dir1: Ew,
        dir2: Ew,
        blendMode: cs.e.OneOne
      },
      Kw = {
        ...Jw,
        colorGradients: nw([1, .88, .38], [1, .65, .15])
      },
      jw = {
        ...Jw,
        colorGradients: nw([.55, .95, 1], [.9, 1, 1])
      },
      bw = [.5, .5, .5],
      ow = {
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
        colorGradients: nw([1, .12, .12], [1, .35, .2]),
        blendMode: cs.e.OneOne
      };
    class Zw {
      constructor() {
        this.drops = new Map
      }
      Wo(ss, ws) {
        if ("overflowFlash" === ws.kind) {
          const [Gs, us, ns] = ws.position, cs = ss.createParticles(ow, {
            pos: [Gs, us, ns],
            half: bw
          });
          return cs.emit(18), void cs.stop()
        }
        this.drops.has(ws.itemId) || this.drops.set(ws.itemId, {
          owner: ws.owner,
          cosmetic: ws.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      vo(ss) {
        if (0 === this.drops.size) return;
        const ws = performance.now(),
          Gs = ss.getCameraPosition();
        let us = 0;
        for (const cs of this.drops.values()) null !== cs.particles && us++;
        for (const [cs, Es] of this.drops) {
          const Ks = ss.getPositionView(cs);
          if (null === Ks) {
            var ns;
            if (Es.seen || ws - Es.markedAt > 5e3) null !== Es.particles && us--, null === (ns = Es.particles) || void 0 === ns || ns.stop(), this.drops.delete(cs);
            continue
          }
          Es.cosmetic || !ss.isLocalPlayer(Es.owner) || Es.pickupDelayCleared || (ss.clearPickupDelay(cs), Es.pickupDelayCleared = !0);
          const bs = Es.lastPosition,
            os = Es.seen && (Ks[0] - bs[0]) ** 2 + (Ks[1] - bs[1]) ** 2 + (Ks[2] - bs[2]) ** 2 > 4e-4,
            Zs = (Ks[0] - Gs[0]) ** 2 + (Ks[1] - Gs[1]) ** 2 + (Ks[2] - Gs[2]) ** 2 < 2025;
          Es.seen = !0, bs[0] = Ks[0], bs[1] = Ks[1], bs[2] = Ks[2], os && (Es.lastMovingAt = ws), null !== Es.particles && (!Zs || ws - Es.lastMovingAt > 500) && (Es.particles.stop(), Es.particles = null, us--), os && Zs && null === Es.particles && us < 32 && (Es.particles = ss.createParticles(Es.cosmetic ? jw : Kw, {
            pos: Ks
          }), us++), null !== Es.particles && (Es.particles.moveTo(Ks), Es.particles.setEmitRate(os ? 12 : 0)), !os && null === Es.particles && ws - Math.max(Es.lastMovingAt, Es.markedAt) > 2e3 && this.drops.delete(cs)
        }
      }
      dispose() {
        for (const ws of this.drops.values()) {
          var ss;
          null === (ss = ws.particles) || void 0 === ss || ss.stop()
        }
        this.drops.clear()
      }
    }
    const Uw = new Set;

    function Pw() {
      let ss;
      const ws = new Zw;
      return {
        onCreate(ws) {
          ss = ws
        },
        onReceivedMessageFromServer(Gs, us) {
          if (Gs === ww) ws.Wo(ss, us);
          else if (Gs === Gw) {
            const ss = us,
              ws = `${ss.id}|${ss.value}`;
            Uw.has(ws) || (Uw.add(ws), (0, uw.d)({
              id: ss.id,
              value: ss.value
            }))
          }
        },
        vo() {
          ws.vo(ss)
        },
        onClose() {
          ws.dispose()
        }
      }
    }
    var xw = Gs(42526),
      qw = Gs(40896);
    const kw = "worldBuilderSelection";
    var Qw = Gs(42035),
      Mw = Gs(42505);
    const lw = .06,
      Cw = .02,
      mw = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      gw = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      rw = (Qw.g + Cw) / Qw.g,
      Dw = (0, Qw.c)().map((ss => {
        let [ws, Gs, us, ns, cs, Es] = ss;
        return [ws * rw, Gs * rw, us * rw, ns * rw, cs * rw, Es * rw]
      })),
      yw = [{
        rgb: [1, .45, .35],
        alpha: Qw.i
      }, {
        rgb: [.35, .65, 1],
        alpha: Qw.i
      }];

    function Fw() {
      let ss, ws = [];
      const Gs = [null, null];

      function ns(ws, us) {
        const ns = Gs[ws];
        null !== ns ? ss.setGameMesh(ns, us ? {
          anchor: us,
          visible: !0
        } : {
          visible: !1
        }) : us && (Gs[ws] = (0, Mw.o)(ss, Dw, yw[ws], us))
      }
      return {
        onCreate(ws) {
          ss = ws
        },
        onReceivedMessageFromServer(Gs, cs) {
          Gs === kw && function(Gs) {
            let [cs, Es] = Gs;
            for (const us of ws) ss.disposeGameMesh(us);
            if (ws = [], cs && Es) {
              const {
                low: Gs,
                high: ns
              } = (0, us.fc)(cs, Es), Ks = [ns[0] + 1, ns[1] + 1, ns[2] + 1], bs = [(Gs[0] + Ks[0]) / 2, (Gs[1] + Ks[1]) / 2, (Gs[2] + Ks[2]) / 2], os = [Ks[0] - Gs[0] + 2 * Cw, Ks[1] - Gs[1] + 2 * Cw, Ks[2] - Gs[2] + 2 * Cw];
              ws = [(0, Mw.n)(ss, [
                [bs, os]
              ], gw), (0, Mw.n)(ss, (0, Mw.r)(Gs, Ks, lw), mw)]
            }
            ns(0, cs), ns(1, (0, qw.g)(cs, Es) ? null : Es)
          }(cs)
        }
      }
    }

    function zw(ss, ws, Gs, us) {
      return {
        cosmeticCompanions: is(),
        dialogue: ms(us.localPlayerId),
        fishing: Ms(us.localPlayerId),
        furnaceSmoke: Ts(),
        ironChest: ns(),
        lavaParticles: (0, xw.d)(us.localPlayerId),
        localBlockBroken: (0, sw.e)(),
        magnetLoot: Pw(),
        worldBuilderSelection: Fw()
      }
    }

    function Ow(ss, ws) {
      for (const ns of [ss, ...null !== ws && void 0 !== ws ? ws : []]) try {
        var Gs;
        null === ns || void 0 === ns || null === (Gs = ns.onClose) || void 0 === Gs || Gs.call(ns)
      } catch (us) {
        console.error("Error in client onClose callback", us)
      }
    }
  },
  42505: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => Es,
      g: () => Ks,
      k: () => os,
      n: () => Us,
      o: () => Ps,
      r: () => Zs
    });
    const us = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ns = [0, 1, 2, 0, 2, 3],
      cs = [4, 5];

    function Es(ss, ws, Gs, us, ns) {
      for (let Es = 0; Es < 6; Es++) cs.includes(Es) === ns && xs(ss, ws, Gs, us, Es)
    }

    function Ks(ss, ws, Gs, us) {
      for (let ns = 0; ns < 6; ns++) xs(ss, ws, Gs, us, ns)
    }

    function bs(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < 3; cs++) {
        const [Es, bs] = [(cs + 1) % 3, (cs + 2) % 3];
        for (const os of [-1, 1])
          for (const Zs of [-1, 1]) {
            const Us = [Gs[0], Gs[1], Gs[2]];
            Us[Es] += os * us[Es] / 2, Us[bs] += Zs * us[bs] / 2;
            const Ps = [ns, ns, ns];
            Ps[cs] = us[cs] + ns, Ks(ss, ws, Us, Ps)
          }
      }
    }

    function os(ss, ws, Gs, cs, Es) {
      for (let Ks = 0; Ks < 6; Ks++)
        for (const bs of [0, 1]) {
          const [os, Zs, Us] = [bs + 2, bs + 1, (bs + 3) % 4], Ps = ss.length / 3;
          for (const [ws, ns] of [
              [bs, Zs],
              [os, Zs],
              [os, Us],
              [bs, Us]
            ])
            for (let bs = 0; bs < 3; bs++) {
              const os = us[3 * (4 * Ks + ws) + bs],
                Zs = us[3 * (4 * Ks + ns) + bs];
              ss.push((os + (Zs - os) * Es) * cs / 2 + Gs[bs])
            }
          for (const ss of ns) ws.push(Ps + ss)
        }
    }

    function Zs(ss, ws, Gs) {
      const us = [ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2]],
        ns = [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2],
        cs = [];
      for (let Es = 0; Es < 3; Es++) {
        const Ks = (Es + 1) % 3,
          bs = (Es + 2) % 3;
        for (const os of [ss[Ks], ws[Ks]])
          for (const Zs of [ss[bs], ws[bs]]) {
            const ss = [0, 0, 0],
              ws = [Gs, Gs, Gs];
            ss[Es] = ns[Es], ws[Es] = us[Es] + Gs, ss[Ks] = os, ss[bs] = Zs, cs.push([ss, ws])
          }
      }
      return cs
    }

    function Us(ss, ws, Gs) {
      const us = ws[0][0],
        ns = [],
        cs = [];
      for (const [Es, bs] of ws) Ks(ns, cs, [Es[0] - us[0], Es[1] - us[1], Es[2] - us[2]], bs);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function Ps(ss, ws, Gs, us) {
      const ns = [],
        cs = [];
      for (const [Es, bs, os, Zs, Us, Ps] of ws) Ks(ns, cs, [Zs + .5, Us + .5, Ps + .5], [Es, bs, os]);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function xs(ss, ws, Gs, cs, Es) {
      let [Ks, bs, os] = Gs, [Zs, Us, Ps] = cs;
      const xs = ss.length / 3;
      for (let ns = 4 * Es; ns < 4 * Es + 4; ns++) ss.push(us[3 * ns] * Zs / 2 + Ks, us[3 * ns + 1] * Us / 2 + bs, us[3 * ns + 2] * Ps / 2 + os);
      for (const us of ns) ws.push(xs + us)
    }
  },
  42526: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ys
    });
    var us = Gs(884),
      ns = Gs(100),
      cs = Gs(3603),
      Es = Gs(41768),
      Ks = Gs(42532),
      bs = Gs(838),
      os = Gs(40179),
      Zs = Gs(25);
    const Us = [.5, .75],
      Ps = [.9, 1.1],
      xs = bs.i.ek * bs.i.playerEyeToHeightRatio;
    class qs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qs;
        this.localPlayerId = ss, this.ambientLoops = ws, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          vc: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ss, ws;
          null === (ss = this.loops[0]) || void 0 === ss || ss.setRelativeVolume(this.levels[0]), null === (ws = this.loops[1]) || void 0 === ws || ws.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ss, ws, Gs) {
        Cs(this.ear, ss[0], ss[1] + xs, ss[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - ws, .001)), this.upStretch = Math.max(1, 9 / Math.max(Gs + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ss, ws, Gs, us) {
        if (!this.loopsOn) return;
        const ns = this.earSq(ss + .5, ws + 1, Gs + .5);
        ns < this.nearestSq && (this.nearestSq = ns, Cs(this.nearest, ss + .5, ws + 1, Gs + .5), Cs(this.nearestCell, ss, ws, Gs), this.nearestId = us)
      }
      endSweep(ss, ws, Gs) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && Ms(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ms(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), ls(this.secondCell, this.firstCell), this.secondId = this.firstId, ls(this.second, this.placed[1])), this.place(ss, 0, this.nearest), ls(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ss, ws, Gs) ? this.place(ss, 1, this.second) : this.stopLoop(1))
      }
      pop(ss, ws) {
        var Gs;
        if (Ms(ws[0], ws[1], ws[2], this.ear) > 36) return;
        const us = (0, os.f)("lavaPop");
        us && (ls(this.popAt, ws), null === (Gs = ss.playSound(this.localPlayerId, us, ms(Us), ms(Ps), this.popSettings)) || void 0 === Gs || Gs.setPannerAttr(ks))
      }
      loopAt(ss) {
        return this.loops[ss] ? this.placed[ss] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Zs.j.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Zs.j.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ss, ws, Gs) {
        let {
          xs: us,
          ys: ns,
          zs: cs,
          blockIds: Es
        } = ws, Ks = -1, bs = 81;
        for (let ks = 0; ks < Gs; ks++) {
          const ss = us[ks] + .5,
            ws = ns[ks] + 1,
            Gs = cs[ks] + .5;
          if (Ms(ss, ws, Gs, this.nearest) < 25) continue;
          const Es = this.earSq(ss, ws, Gs);
          Es < bs && (bs = Es, Ks = ks)
        }
        const [os, Zs, Us] = this.secondCell, [Ps, xs, qs] = this.second;
        return !!(this.loops[1] && ss.getBlockId(os, Zs, Us) === this.secondId && 0 === ss.getBlockId(os, Zs + 1, Us) && Ms(Ps, xs, qs, this.nearest) >= 25 && Math.sqrt(this.earSq(Ps, xs, qs)) < Math.min(9, Math.sqrt(bs) + 2)) || !(Ks < 0) && (Cs(this.secondCell, us[Ks], ns[Ks], cs[Ks]), this.secondId = Es[Ks], Cs(this.second, us[Ks] + .5, ns[Ks] + 1, cs[Ks] + .5), !0)
      }
      place(ss, ws, Gs) {
        const us = Math.sqrt(this.earSq(Gs[0], Gs[1], Gs[2])),
          ns = Math.max(0, Math.min(1, (9 - us) / 5)),
          cs = Math.sqrt(Ms(Gs[0], Gs[1] + xs, Gs[2], this.ear)),
          Es = .6 * ns * Math.min(1, 4 / cs);
        ls(this.placed[ws], Gs);
        const Ks = this.loops[ws];
        Ks ? Math.abs(Es - this.levels[ws]) > .002 && (this.levels[ws] = Es, Ks.setRelativeVolume(Es)) : (this.levels[ws] = Es, this.loops[ws] = ss.playSound(this.localPlayerId, "lavaNear", Es, 1, void 0, !0), this.volumeWatch ??= Zs.j.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Zs.j.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ss, ws, Gs) {
        const us = ws - this.ear[1];
        return (ss - this.ear[0]) ** 2 + (us * (us > 0 ? this.upStretch : this.downStretch)) ** 2 + (Gs - this.ear[2]) ** 2
      }
      stopLoop(ss) {
        var ws;
        null === (ws = this.loops[ss]) || void 0 === ws || ws.stop(), this.loops[ss] = null
      }
    }
    const ks = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Qs() {
      return !0
    }

    function Ms(ss, ws, Gs, us) {
      return (ss - us[0]) ** 2 + (ws - us[1]) ** 2 + (Gs - us[2]) ** 2
    }

    function ls(ss, ws) {
      ss[0] = ws[0], ss[1] = ws[1], ss[2] = ws[2]
    }

    function Cs(ss, ws, Gs, us) {
      ss[0] = ws, ss[1] = Gs, ss[2] = us
    }

    function ms(ss) {
      let [ws, Gs] = ss;
      return ws + Math.random() * (Gs - ws)
    }
    const gs = 17,
      rs = Math.ceil(4.25),
      Ds = 64,
      ys = 6 - .3 * Math.SQRT2,
      Fs = {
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
        blendMode: cs.e.Add,
        soft: !1
      },
      zs = {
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
        blendMode: cs.e.Add,
        soft: !1
      },
      Os = {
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
        blendMode: cs.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Is = {
        ...Os,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      es = [.45, 0, .45],
      Bs = [.04, 0, .04],
      Hs = [.08, 0, .08],
      Ts = [.35, 0, .35];

    function hs(ss, ws) {
      return Math.ceil((ws * ss.life[1] + 1) * ss.count)
    }
    const Ss = hs(Fs, 4),
      ts = hs(zs, .5),
      Rs = hs(Os, .5),
      Ws = hs(Is, .6);

    function Vs(ss, ws, Gs, us, ns, cs, Es) {
      ss.xs[ws] = Gs, ss.ys[ws] = us, ss.zs[ws] = ns, ss.blockIds[ws] = cs, ss.surfaceYs[ws] = Es
    }

    function Ls() {
      return {
        xs: new Int32Array(Ds),
        ys: new Int32Array(Ds),
        zs: new Int32Array(Ds),
        blockIds: new Uint16Array(Ds),
        surfaceYs: new Float32Array(Ds)
      }
    }
    class ps {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ss, this.sounds = ws, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Es.w)(), this.embers = new Ks.i(Fs, Ss, es), this.pops = new Ks.i(zs, ts, Bs), this.popSmoke = new Ks.i(Os, Rs, Hs), this.smoke = new Ks.i(Is, Ws, Ts), this.live = Ls(), this.count = 0, this.next = Ls(), this.seen = 0, this.nearLive = Ls(), this.nearCount = 0, this.nearNext = Ls(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(rs * gs), this.heights = new Int32Array(rs * gs), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Gs of (0, Es.m)("lava")) this.lava[Gs] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(ss, ws) {
        this.frame++;
        const Gs = ss.particlesEnabled();
        if (Gs || this.sounds) {
          if (this.band < 4) this.sweepBand(ss);
          else {
            const ws = performance.now();
            if (ws - this.lastSweepMs >= 500) {
              const Gs = ss.getPositionView(this.localPlayerId);
              if (!Gs) return void this.reset();
              this.lastSweepMs = ws, this.startSweep(Gs), this.sweepBand(ss)
            }
          }
          this.emit(ss, Math.min(ws, 250) / 1e3, Gs)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var ss;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (ss = this.sounds) || void 0 === ss || ss.stop()
      }
      startSweep(ss) {
        var ws;
        this.x0 = Math.floor(ss[0]) - 8, this.y0 = Math.floor(ss[1]) - 5, this.z0 = Math.floor(ss[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = ss[0], this.ear[1] = ss[1] + xs, this.ear[2] = ss[2], this.feetY = ss[1], this.band = 0, null === (ws = this.sounds) || void 0 === ws || ws.beginSweep(ss, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ss) {
        const {
          ids: ws,
          heights: Gs,
          next: us,
          nearNext: ns,
          ear: cs,
          x0: Ks,
          y0: bs
        } = this, os = this.z0 + this.band * rs, Zs = Math.min(os + rs, this.z0 + gs), Us = (Zs - os) * gs;
        ss.readColumnTops(Ks, os, Ks + gs, Zs, bs, bs + 5 + 3 + 1, this.lava, ws, Gs);
        const Ps = ss.drawsLoweredFluidTops();
        for (let ks = 0; ks < Us; ks++) {
          var xs;
          const bs = ws[ks];
          if (0 === bs) continue;
          const Zs = Ks + ks % gs,
            Us = Gs[ks],
            qs = os + Math.floor(ks / gs);
          if (!ss.isBlockInLoadedChunk(Zs, Us + 1, qs) || 0 !== ss.getBlockId(Zs, Us + 1, qs)) continue;
          null === (xs = this.sounds) || void 0 === xs || xs.offer(Zs, Us, qs, bs), this.seen++;
          const Qs = this.seen <= Ds ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Ms = Us + 1 - (Ps ? (this.fluidColumn[bs] & Es.d) / 16 : 0);
          Qs < Ds && Vs(us, Qs, Zs, Us, qs, bs, Ms);
          const ls = Zs + .5 - cs[0],
            Cs = qs + .5 - cs[2],
            ms = Math.max(Math.abs(Ms - cs[1]), Math.abs(Ms - this.feetY));
          if (ls * ls + ms * ms + Cs * Cs <= ys * ys) {
            this.nearSeen++;
            const ss = this.nearSeen <= Ds ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ss < Ds && Vs(ns, ss, Zs, Us, qs, bs, Ms)
          }
        }
        var qs;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, Ds), this.next = this.live, this.live = us, this.nearCount = Math.min(this.nearSeen, Ds), this.nearNext = this.nearLive, this.nearLive = ns, null === (qs = this.sounds) || void 0 === qs || qs.endSweep(ss, us, this.count))
      }
      emit(ss, ws, Gs) {
        const us = this.count;
        if (0 === us) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var ns;
        (this.emberBudget = vs(this.emberBudget, us, 3, 4, ws), this.popBudget = vs(this.popBudget, this.nearCount, 14, .5, ws), this.smokeBudget = vs(this.smokeBudget, us, 6, .6, ws), Gs && this.emberBudget >= 1 && this.pickCell(ss, this.live, us, 0) && this.embers.emit(ss, this.centre, this.frame) && this.emberBudget--, Gs && this.smokeBudget >= 1 && this.pickCell(ss, this.live, us, 0) && this.smoke.emit(ss, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ss, this.nearLive, this.nearCount, .3) && (!Gs || this.pops.emit(ss, this.centre, this.frame))) && (Gs && this.popSmoke.emit(ss, this.centre, this.frame), null === (ns = this.sounds) || void 0 === ns || ns.pop(ss, this.centre), this.popBudget--)
      }
      pickCell(ss, ws, Gs, us) {
        const ns = Math.floor(Math.random() * Gs),
          cs = ws.xs[ns],
          Es = ws.ys[ns],
          Ks = ws.zs[ns];
        if (ss.getBlockId(cs, Es, Ks) !== ws.blockIds[ns] || 0 !== ss.getBlockId(cs, Es + 1, Ks)) return !1;
        const bs = this.centre;
        return bs[0] = cs + .5 + us * (2 * Math.random() - 1), bs[1] = ws.surfaceYs[ns], bs[2] = Ks + .5 + us * (2 * Math.random() - 1), !0
      }
    }

    function vs(ss, ws, Gs, us, ns) {
      return Math.min(ss + Math.min(ws / Gs, us) * ns, 2)
    }

    function Ys(ss, ws) {
      let Gs;
      const cs = new ps(ss, new qs(ss, ws));
      return {
        onCreate(ss) {
          Gs = ss,
            function() {
              return "undefined" !== typeof window && (ss = (0, ns.isMobile)(), ws = (0, us.e)(), ss && null !== ws && as.has(ws));
              var ss, ws
            }() && cs.drawNoParticles()
        },
        onAfterRender(ss) {
          cs.onAfterRender(Gs, ss)
        },
        onClose() {
          cs.dispose()
        }
      }
    }
    const as = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  11254: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => ns
    });
    var us = Gs(25);
    const ns = "localBlockBroken";

    function cs() {
      return {
        onPlayerChangeBlock(ss, ws, Gs, cs, Es, Ks) {
          "Air" === Ks && us.j.bo(ns)
        }
      }
    }
  },
  42532: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      i: () => cs
    });
    const us = 1 / .6,
      ns = {
        kind: "smokePuff"
      };
    class cs {
      constructor(ss, ws, Gs) {
        this.style = ss, this.capacity = ws, this.half = Gs, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ss, ws, Gs) {
        var us;
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gs === this.lastFrame) return !1;
        if (this.lastFrame = Gs, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cs = null !== (us = this.particles) && void 0 !== us ? us : this.make(ss, ws, Gs);
        return cs && (cs.moveTo(ws, this.half), cs.emit(ns)), !0
      }
      make(ss, ws, Gs) {
        if (Gs - this.failedFrame < this.retryFrames && Gs >= this.failedFrame) return null;
        const cs = ss.createParticles(function(ss, ws) {
          var Gs;
          const [
            [cs, Es, Ks],
            [bs, os, Zs]
          ] = ss.colours, [Us, Ps] = "number" === typeof ss.alpha ? [ss.alpha, ss.alpha] : ss.alpha;
          return {
            texture: null !== (Gs = ss.texture) && void 0 !== Gs ? Gs : ss.soft ? ns : "square_particle",
            capacity: ws,
            minLifeTime: ss.life[0] / us,
            maxLifeTime: ss.life[1] / us,
            minEmitPower: ss.power[0] * us,
            maxEmitPower: ss.power[1] * us,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * us * us, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cs, Es, Ks, Us],
              maxColor: [bs, os, Zs, Ps]
            }, {
              timeFraction: 1,
              minColor: [cs, Es, Ks, 0],
              maxColor: [bs, os, Zs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ws,
          half: this.half
        });
        return cs.isLive() ? (this.retryFrames = 0, this.particles = cs, cs) : (cs.dispose(), this.failedFrame = Gs, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  40896: (ss, ws, Gs) => {
    function us(ss, ws) {
      return null === ss || null === ws ? ss === ws : ss[0] === ws[0] && ss[1] === ws[1] && ss[2] === ws[2]
    }

    function ns(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    Gs.d(ws, {
      e: () => ns,
      g: () => us
    })
  },
  41768: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => bs,
      D: () => Ps,
      d: () => Qs,
      h: () => ks,
      j: () => Cs,
      m: () => xs,
      q: () => Us,
      t: () => Ks,
      w: () => Ms
    });
    var us = Gs(11966),
      ns = Gs(11861);
    const cs = us.l.map((ss => {
        const ws = (0, us.g)(ss.source, ss.reach).map((ss => ns.i[ss].id)),
          Gs = "water" === ss.family;
        return Object.freeze({
          name: ss.kind,
          family: ss.family,
          reach: ss.reach,
          stepTicks: Gs ? 5 : 10,
          slopeDistance: Gs ? 4 : 2,
          sourceId: ns.i[ss.source].id,
          fallingId: ns.i[(0, us.e)(ss.source)].id,
          flowingIds: Object.freeze(ws),
          makesSources: Gs,
          stillId: ns.i[ss.still].id
        })
      })),
      Es = new Map;
    for (const ms of cs) Es.set(ms.sourceId, Object.freeze({
      kind: ms,
      state: "source",
      oU: 0
    })), Es.set(ms.fallingId, Object.freeze({
      kind: ms,
      state: "falling",
      oU: 0
    })), ms.flowingIds.forEach(((ss, ws) => {
      Es.set(ss, Object.freeze({
        kind: ms,
        state: "flowing",
        oU: ws + 1
      }))
    }));

    function Ks(ss) {
      return cs.find((ws => ws.name === ss))
    }

    function bs(ss) {
      return null === ss ? void 0 : Es.get(ss)
    }
    const os = new Uint8Array(65536);
    for (const [ms, gs] of Es) os[ms] = "source" === gs.state ? 1 : 2;
    const Zs = new Map;
    for (const ms of cs) Zs.set(ms.stillId, ms.family);

    function Us(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = bs(ss)) || void 0 === Gs ? void 0 : Gs.kind.family) && void 0 !== ws ? ws : Ps(ss)
    }

    function Ps(ss) {
      var ws;
      return null === ss ? null : null !== (ws = Zs.get(ss)) && void 0 !== ws ? ws : null
    }
    ns.i.Obsidian.id, ns.i["Messy Stone"].id;

    function xs(ss) {
      return cs.filter((ws => ws.family === ss)).flatMap((ss => [ss.stillId, ss.sourceId, ss.fallingId, ...ss.flowingIds]))
    }
    const qs = 64,
      ks = 48,
      Qs = 15;

    function Ms() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ss = 0;
        for (const ws of cs) ss = Math.max(ss, ws.stillId, ws.sourceId, ws.fallingId, ...ws.flowingIds);
        return ss
      }() + 1;
      const ws = new Uint8Array(ss);
      for (const us of cs) {
        const ns = ("water" === us.family ? 1 : 2) << 4;
        for (const Gs of [us.stillId, us.sourceId]) Gs < ss && (ws[Gs] = ns);
        for (const cs of [us.fallingId, ...us.flowingIds]) cs < ss && (ws[cs] = ns | qs | ("flowing" !== (Gs = Es.get(cs)).state ? 0 : 2 + Math.round(12 * Gs.oU / Gs.kind.reach)))
      }
      var Gs;
      return ws
    }
    let ls = null;

    function Cs() {
      return ls ??= Ms(), ls
    }
  },
  7128: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => us,
      f: () => cs,
      j: () => bs,
      m: () => Es
    });
    const us = ["sine", "triangle", "square", "sawtooth"],
      ns = 55,
      cs = {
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

    function Es(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(cs, ss) ? cs[ss] : null
    }

    function Ks(ss, ws, Gs) {
      return Math.min(Gs, Math.max(ws, ss))
    }

    function bs(ss) {
      const ws = Ks(ss.durationMs, 10, 500),
        Gs = Ks(ss.attackMs, 0, ws),
        {
          intonation: ns
        } = ss;
      return {
        waveform: us.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: Ks(ss.pitchHz, 20, 4e3),
        glideSemitones: Ks(ss.glideSemitones, -24, 24),
        durationMs: ws,
        attackMs: Gs,
        releaseMs: Ks(ss.releaseMs, 0, ws - Gs),
        lowpassHz: null === ss.lowpassHz ? null : Ks(ss.lowpassHz, 20, 2e4),
        volume: Ks(ss.volume, 0, 2),
        intonation: {
          variationSemitones: Ks(ns.variationSemitones, 0, 6),
          declineSemitones: Ks(ns.declineSemitones, 0, 12),
          questionRiseSemitones: Ks(ns.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ks(ns.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ks(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);