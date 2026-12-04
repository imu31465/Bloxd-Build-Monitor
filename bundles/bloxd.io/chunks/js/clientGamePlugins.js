export const id = 36;
export const ids = [36];
export const modules = {
  41298: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      g: () => fs,
      i: () => qs,
      m: () => Bs,
      n: () => Ys,
      o: () => Xs,
      q: () => rs,
      r: () => Es,
      u: () => Gs
    });
    const fs = 1.001,
      Bs = .501,
      Gs = .025,
      Ys = .75,
      Xs = .375,
      rs = 1 - (1 - Ys) / (1 - Xs);

    function Es(ss) {
      return ss * (1 - Xs) / (1 - Xs * ss)
    }
    const qs = .08,
      Ns = 4;

    function Ks() {
      const ss = Bs,
        ds = Gs,
        xs = ss - ds / 2,
        fs = (2 * ss - 2 * ds) / (2 * Ns - 1),
        Ys = [];
      for (const Bs of [-xs, xs])
        for (const Gs of [-xs, xs])
          for (let xs = 0; xs < Ns; xs++) {
            const Xs = -ss + ds + fs * (2 * xs + .5);
            Ys.push([fs, ds, ds, Xs, Bs, Gs]), Ys.push([ds, fs, ds, Bs, Xs, Gs]), Ys.push([ds, ds, fs, Bs, Gs, Xs])
          }
      for (const Bs of [-xs, xs])
        for (const ss of [-xs, xs])
          for (const fs of [-xs, xs]) Ys.push([ds, ds, ds, Bs, ss, fs]);
      return Ys
    }
  },
  42491: (ss, ds, xs) => {
    function fs(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function Bs(ss) {
      const ds = ss.particles;
      return {
        opts: {
          texture: ds.texture,
          capacity: ds.capacity,
          minLifeTime: ds.minLifeTime,
          maxLifeTime: ds.maxLifeTime,
          minSize: ds.minSize,
          maxSize: ds.maxSize,
          minEmitPower: ds.minEmitPower,
          maxEmitPower: ds.maxEmitPower,
          emitRate: ds.emitRate,
          gravity: fs(ds.gravity),
          dir1: fs(ds.dir1),
          dir2: fs(ds.dir2),
          colorGradients: ds.colorGradients,
          blendMode: ds.blendMode
        },
        half: [ds.width / 2, ds.height / 2, ds.depth / 2]
      }
    }
    xs.d(ds, {
      d: () => Bs
    })
  },
  42485: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => fs
    });
    const fs = 130,
      Bs = {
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
          hat_38: 168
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
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      }
  },
  42455: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Es,
      g: () => rs,
      k: () => Ys
    });
    var fs = xs(139);
    const Bs = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Gs = "PetRoot";
    let Ys = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Xs = Bs;
    new Map, new Map;

    function rs(ss) {
      var ds;
      return null !== (ds = (0, fs.b)(Ys, ss)) && void 0 !== ds ? ds : null
    }

    function Es(ss) {
      var ds;
      return null !== (ds = (0, fs.b)(Xs, ss)) && void 0 !== ds ? ds : null
    }
  },
  42483: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      g: () => Es,
      h: () => rs,
      j: () => Ns
    });
    var fs = xs(139),
      Bs = xs(3499),
      Gs = xs(42485);
    const Ys = ["hat", "head"];
    class Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ss, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.RL = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ss) {
        var ds;
        const {
          feet: xs,
          heading: fs,
          tuning: Bs
        } = ss, Gs = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Ys,
          RL: Xs,
          target: Es
        } = this;
        if (this.started && Gs > 0) {
          const ss = Math.hypot(xs[0] - this.lastFeet[0], xs[1] - this.lastFeet[1], xs[2] - this.lastFeet[2]);
          this.speed += (ss / Gs - this.speed) * Math.min(Gs / .15, 1)
        }
        this.lastFeet[0] = xs[0], this.lastFeet[1] = xs[1], this.lastFeet[2] = xs[2];
        const qs = this.speed > .3;
        this.stillS = qs ? 0 : this.stillS + Gs;
        const Ks = this.stillS >= .6 && !this.tricking(Bs) ? "perched" : "flying";
        "flying" === Ks && "perched" === Ys.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Gs, this.stepTrick(Bs, "flying" === Ks && qs && this.sinceTakeOffS >= .4, Gs), Ys.mode = Ks, Ys.moving = qs;
        const ws = Math.sin(fs),
          Ls = Math.cos(fs);
        "perched" === Ks ? (Ns(Es, xs, Bs.perchOffset, ws, Ls), Es[1] += ss.headTopY - xs[1]) : (Ns(Es, xs, Bs.followOffset, ws, Ls), Es[1] += rs(Bs, ss.timeS));
        const {
          pos: Vs
        } = Ys, Fs = Math.hypot(Es[0] - Vs[0], Es[1] - Vs[1], Es[2] - Vs[2]);
        if (!this.started || Fs > 8 || "perched" === Ks && (this.perchLocked || Fs < .05)) this.perchLocked = this.started && "perched" === Ks, Vs[0] = Es[0], Vs[1] = Es[1], Vs[2] = Es[2], Xs[0] = Xs[1] = Xs[2] = 0;
        else {
          const ss = Bs.followStiffness;
          for (let ds = 0; ds < 3; ds++) Xs[ds] += (ss * ss * (Es[ds] - Vs[ds]) - 2 * ss * Xs[ds]) * Gs, Vs[ds] += Xs[ds] * Gs
        }
        const is = fs + Bs.yawOffset;
        var Os;
        return this.started ? Ys.yaw += ((Os = is - Ys.yaw) - 2 * Math.PI * Math.round(Os / (2 * Math.PI))) * Math.min(8 * Gs, 1) : Ys.yaw = is, this.started = !0, Ys.seated = "perched" === Ks && this.perchLocked, Ys.clip = null === (ds = Bs.clips) || void 0 === ds ? void 0 : ds[this.iJ(Ks, Bs)], Ys
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ss) {
        return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
      }
      stepTrick(ss, ds, xs) {
        var fs;
        this.trickS += xs;
        const {
          trick: Bs
        } = ss;
        Bs && void 0 !== (null === (fs = ss.clips) || void 0 === fs ? void 0 : fs.trick) && ds && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Bs)), this.untilTrickS -= xs, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = this.trickGap(Bs)))
      }
      trickGap(ss) {
        let {
          minGapS: ds,
          maxGapS: xs
        } = ss;
        return ds + (xs - ds) * this.random()
      }
      iJ(ss, ds) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.tricking(ds) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function rs(ss, ds) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * ds)
    }

    function Es(ss, ds) {
      let xs = Gs.f;
      for (const Xs of Ys) {
        const Ys = ss[Xs];
        if (void 0 === Ys) continue;
        const rs = (0, fs.b)(Gs.c[Xs], Ys);
        void 0 !== rs && rs > xs && !qs((0, fs.b)(Bs.f[Xs], Ys), ds) && (xs = rs)
      }
      return (xs - Gs.f) / 64
    }

    function qs(ss, ds) {
      var xs;
      const fs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== xs ? xs : [];
      return fs.length > 0 && fs.every((ss => {
        var xs, fs;
        return null !== (xs = null === (fs = ss.hideOnArmourPartsEquip) || void 0 === fs ? void 0 : fs.some(ds)) && void 0 !== xs && xs
      }))
    }

    function Ns(ss, ds, xs, fs, Bs) {
      const [Gs, Ys, Xs] = xs;
      ss[0] = ds[0] + Gs * Bs + Xs * fs, ss[1] = ds[1] + Ys, ss[2] = ds[2] - Gs * fs + Xs * Bs
    }
  },
  6652: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Zs,
      d: () => ys
    });
    var fs = xs(6657),
      Bs = xs(447);
    const Gs = 120,
      Ys = 260,
      Xs = 1.15,
      rs = 1.2,
      Es = 2,
      qs = 1.08,
      Ns = .8,
      Ks = .95,
      ws = 8,
      Ls = "[\"')\\]\u300d\u300f\uff09]*",
      Vs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ls}$`),
      Fs = new RegExp(`[?\uff1f]${Ls}$`),
      is = new RegExp(`[!\uff01]${Ls}$`),
      Os = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      ps = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      us = new RegExp(`[${ps}]`),
      gs = new RegExp(`[${ps}]|[^${ps}]+`, "g"),
      es = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Rs(ss) {
      let ds = 2166136261;
      for (let xs = 0; xs < ss.length; xs++) ds ^= ss.charCodeAt(xs), ds = Math.imul(ds, 16777619);
      return (ds >>> 0) / 4294967295 * 2 - 1
    }

    function Ss(ss) {
      var ds;
      if (us.test(ss)) return 1;
      const xs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        fs = xs.replace(/[^0-9]/g, "");
      if (fs.length > 0 && !/\p{L}/u.test(xs)) return Math.min(fs.length, 4);
      const Bs = null !== (ds = xs.match(es)) && void 0 !== ds ? ds : [];
      if (0 === Bs.length) {
        var Gs, Ys;
        const ss = null !== (Gs = null === (Ys = xs.match(/\p{L}/gu)) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== Gs ? Gs : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), ws)
      }
      const Xs = xs.replace(/[^\p{L}]/gu, ""),
        rs = Bs.length > 1 && "e" === Bs.at(-1) && Xs.endsWith("e") && !Xs.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(Bs.length - (rs ? 1 : 0), ws)
    }

    function bs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ws(ss) {
      const ds = ss.replace(/[^\p{L}]/gu, "");
      return ds.length >= 2 && ds === ds.toUpperCase() && ds !== ds.toLowerCase()
    }

    function cs(ss, ds) {
      var xs;
      const ws = ds && (0, fs.i)(ds),
        Ls = null !== (xs = null === ws || void 0 === ws ? void 0 : ws.syllableMs) && void 0 !== xs ? xs : fs.b,
        ps = function(ss) {
          const ds = [];
          for (const fs of (0, Bs.Fc)(ss))
            if ("string" === typeof fs)
              for (const ss of fs.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  ds.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!us.test(ss)) {
                  ds.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let fs = !0;
                for (const Bs of null !== (xs = ss.match(gs)) && void 0 !== xs ? xs : []) {
                  var xs;
                  const ss = ds.at(-1);
                  fs || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || us.test(Bs) || /[\p{L}\p{N}]/u.test(Bs) ? (fs || ds.push({
                    kind: "space",
                    text: "\u200b"
                  }), ds.push({
                    kind: "word",
                    text: Bs,
                    delayMs: 0
                  }), fs = !1) : ss.text += Bs
                }
              } else ds.push({
                kind: "icon",
                text: fs.icon,
                delayMs: 0
              });
          return ds
        }(ss),
        es = [];
      let cs = [];
      for (const fs of ps) "space" !== fs.kind && (cs.push(fs), Vs.test(fs.text) && (es.push(cs), cs = []));
      es.push(cs);
      const Hs = [];
      let vs = 0;
      for (const fs of es) {
        var Us, Ts;
        const ss = null !== (Us = null === (Ts = fs.at(-1)) || void 0 === Ts ? void 0 : Ts.text) && void 0 !== Us ? Us : "",
          ds = Fs.test(ss),
          xs = is.test(ss),
          Bs = fs.map((ss => "word" === ss.kind ? Ss(ss.text) : 1)),
          ps = Bs.findLastIndex((ss => ss > 0));
        for (const [Fs, is] of fs.entries()) {
          const ss = "word" === is.kind,
            fs = Bs[Fs];
          is.delayMs = vs;
          for (let Bs = 0; ws && Bs < fs; Bs++) {
            const {
              intonation: Gs
            } = ws;
            let Ys = ps > 0 ? -Gs.declineSemitones * (Fs / ps) : 0;
            Ys += Rs(`${bs(is.text)}|${Bs}`) * Gs.variationSemitones;
            const Vs = Math.min(1, Gs.variationSemitones);
            let Os = ws.glideSemitones,
              us = 1;
            xs && (Ys += Gs.exclaimLiftSemitones, us *= Xs), ds && Fs === ps && (Ys += Gs.questionRiseSemitones * (fs > 1 ? .5 + .5 * Bs / (fs - 1) : 1), Bs === fs - 1 && (Os = Math.abs(Os) + Gs.questionRiseSemitones / 2)), ss && Ws(is.text) && (Ys += Es * Vs, us *= rs), fs > 1 && 0 === Bs && (Ys += Ns * Vs, us *= qs), Hs.push({
              atMs: vs + Bs * Ls,
              semitones: Ys,
              glideSemitones: Os,
              durationMs: Bs < fs - 1 ? Math.min(ws.durationMs, Ls * Ks) : ws.durationMs,
              level: us
            })
          }
          vs += fs * Ls + (Vs.test(is.text) ? Ys : Os.test(is.text) ? Gs : 0)
        }
      }
      return {
        pieces: ps.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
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
    var Hs = xs(1418),
      vs = xs(1477),
      Us = xs(2371);

    function Ts(ss) {
      if ("string" === typeof ss) return ss;
      const ds = vs.h.get().getCurrentLanguageCode();
      return (0, Hs.w)(ds, ss.translationKey, (0, Hs.t)(ss.params, Us.e.shown))
    }

    function ys(ss) {
      const ds = void 0 === ss.voice ? null : (0, fs.m)(ss.voice),
        xs = ds && (0, fs.i)(ds);
      return {
        plan: cs(Ts(ss.line), xs),
        synth: xs
      }
    }

    function Zs(ss) {
      const ds = [];
      let xs = [];
      for (const [Bs, Gs] of ss.entries()) {
        var fs;
        "space" === Gs.kind && (" " !== Gs.text || "icon" !== (null === (fs = ss[Bs + 1]) || void 0 === fs ? void 0 : fs.kind)) ? (xs.length > 0 && ds.push(xs), ds.push([Gs]), xs = []) : xs.push(Gs)
      }
      return xs.length > 0 && ds.push(xs), ds
    }
  },
  6666: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs,
      g: () => Ns
    });
    var fs = xs(6668),
      Bs = xs(16);
    const Gs = .25,
      Ys = .85,
      Xs = .02,
      rs = .01;

    function Es(ss, ds, xs, fs, Bs, Gs, Xs) {
      const {
        waveform: rs,
        pitchHz: Es,
        attackMs: qs,
        releaseMs: Ns,
        lowpassHz: Ks
      } = xs, ws = Bs + fs.durationMs / 1e3, Ls = Es * 2 ** (fs.semitones / 12), Vs = ss.createOscillator();
      Vs.type = rs, Vs.frequency.setValueAtTime(Ls, Bs), Vs.frequency.exponentialRampToValueAtTime(Ls * 2 ** (fs.glideSemitones / 12), ws);
      const Fs = Bs + Math.min(qs, fs.durationMs) / 1e3,
        is = ss.createGain();
      is.gain.setValueAtTime(0, Bs), is.gain.linearRampToValueAtTime(Gs, Fs), is.gain.linearRampToValueAtTime(Gs * Ys, Math.max(Fs, ws - Ns / 1e3)), is.gain.linearRampToValueAtTime(0, ws);
      const Os = [Vs];
      if (null !== Ks) {
        const ds = ss.createBiquadFilter();
        ds.type = "lowpass", ds.frequency.value = Ks, Os.push(ds)
      }
      Os.push(is, ds);
      for (let Ys = 1; Ys < Os.length; Ys++) Os[Ys - 1].connect(Os[Ys]);
      return Vs.onended = () => {
        for (const ss of Os.slice(0, -1)) ss.disconnect();
        Xs()
      }, Vs.start(Bs), Vs.stop(ws), Vs
    }

    function qs(ss, ds, xs, fs, Bs, Ys) {
      if (0 === fs.length) return Ys(), () => {};
      const qs = Gs * xs.volume * Bs,
        Ns = ss.createGain();
      Ns.connect(ds);
      const Ks = ss.currentTime + Xs,
        ws = new Set;
      for (const Gs of fs) {
        const ds = Es(ss, Ns, xs, Gs, Ks + Gs.atMs / 1e3, qs * Gs.level, (() => {
          ws.delete(ds), 0 === ws.size && (Ns.disconnect(), Ys())
        }));
        ws.add(ds)
      }
      return () => {
        const ds = ss.currentTime;
        Ns.gain.setTargetAtTime(0, ds, rs);
        for (const ss of ws) try {
          ss.stop(ds + 5 * rs)
        } catch {}
      }
    }

    function Ns(ss, ds) {
      var xs;
      const Gs = fs.Howler.ctx,
        Ys = fs.Howler.masterGain;
      if (!Gs || !Ys || !Bs.c.get("soundOnFromAd")) return () => {};
      const Xs = fs.Howler;
      return null === (xs = Xs._autoResume) || void 0 === xs || xs.call(Xs), qs(Gs, Ys, ss, ds, Bs.c.get("soundVolume"), (() => {
        var ss;
        null === (ss = Xs._autoSuspend) || void 0 === ss || ss.call(Xs)
      }))
    }
  },
  42468: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      closeClientGame: () => Qj,
      createDefaultClientPlugins: () => Ij
    });
    var fs = xs(456);

    function Bs() {
      let ss;
      return {
        onCreate(ds) {
          ss = ds
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(ds, xs, Bs, Gs, Ys, Xs) {
          var rs, Es;
          if ("Iron Chest" !== ss.getMetaInfo(Ys).rootName) return;
          if (!ss.hasEffect(ds, "Thief")) return;
          const qs = ss.getBlockData(xs, Bs, Gs);
          return ss.getPlayerDbId(ds) !== (null === qs || void 0 === qs || null === (rs = qs.persisted) || void 0 === rs || null === (Es = rs.shared) || void 0 === Es ? void 0 : Es.ownerDbId) ? (ss.sendMessage(ds, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: fs.M.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Gs = xs(3409),
      Ys = xs(776);
    const Xs = 8.4,
      rs = 1e-4,
      Es = .15,
      qs = .04,
      Ns = [.12, .04, .12],
      Ks = 26,
      ws = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: rs,
        maxLifeTime: rs,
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
        blendMode: Gs.f.Standard
      },
      Ls = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Ks,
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
        blendMode: Gs.f.Standard
      },
      Vs = [0, 0, 0],
      Fs = [0, 0, 0];

    function is(ss) {
      const ds = new Map;
      let xs = null;

      function fs(ss) {
        var ds, xs;
        null === (ds = ss.bubbles) || void 0 === ds || ds.stop(), null === (xs = ss.fish) || void 0 === xs || xs.stop()
      }

      function Bs(xs) {
        if (!xs.readDrawnPosition(ss, Fs)) {
          for (const ss of ds.values()) {
            var fs;
            null === (fs = ss.bubbles) || void 0 === fs || fs.setEmitRate(0)
          }
          return
        }
        const Bs = performance.now();
        for (const [ss, Ys] of ds) {
          var Gs;
          if (null === (Gs = Ys.bubbles) || void 0 === Gs || Gs.setEmitRate(0), !xs.readDrawnPosition(ss, Vs)) continue;
          if (!((Vs[0] - Fs[0]) ** 2 + (Vs[1] - Fs[1]) ** 2 + (Vs[2] - Fs[2]) ** 2 < 900)) continue;
          const ds = Math.max(0, Ys.biteAt - Bs),
            fs = Ys.approachDurationMs > 0 ? Math.min(1, 1 - ds / Ys.approachDurationMs) : 1,
            rs = (Ys.approachDurationMs - ds) / 1e3,
            is = Ys.phase + .25 * Math.sin(1.7 * rs + Ys.phase),
            Os = Math.min(Ys.approachDurationMs / 3e3 * 2.8, Xs) * (1 - fs) * (1 + .15 * Math.sin(2.1 * rs + Ys.phase)),
            ps = Math.min(1, 4 * (1 - fs)),
            us = (.45 * Math.sin(4.1 * rs + Ys.phase) + .18 * Math.sin(9.7 * rs + 2 * Ys.phase)) * ps,
            gs = Vs[0] + Math.cos(is) * Os - Math.sin(is) * us,
            es = Math.ceil(Ys.surfaceY),
            Rs = Vs[2] + Math.sin(is) * Os + Math.cos(is) * us,
            {
              fishAt: Ss,
              bubblesAt: bs
            } = Ys;
          Ss[0] = bs[0] = gs, Ss[1] = es + Es, bs[1] = es + qs, Ss[2] = bs[2] = Rs, Ys.fish ??= xs.createParticles(ws, {
            pos: Ss
          }), Ys.fish.moveTo(Ss), Ys.fish.emit(1), Ys.bubbles ??= xs.createParticles(Ls, {
            pos: bs,
            half: Ns
          }), Ys.bubbles.moveTo(bs), Ys.bubbles.setEmitRate(Ks + 32 * (.5 + .5 * Math.sin(9 * rs + Ys.phase)) ** 4 + 13 * fs)
        }
      }
      return {
        onCreate(ss) {
          xs = ss
        },
        onAfterRender() {
          xs && Bs(xs)
        },
        onClose() {
          for (const ss of ds.values()) fs(ss);
          ds.clear(), xs = null
        },
        onReceivedMessageFromServer(ss, xs) {
          if (ss !== Ys.z) return;
          const {
            hookId: Bs,
            waiting: Gs
          } = xs;
          if (Gs) ds.has(Bs) || ds.set(Bs, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Gs.remainingMs,
            approachDurationMs: Gs.durationMs,
            surfaceY: Gs.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ss = ds.get(Bs);
            ss && fs(ss), ds.delete(Bs)
          }
        }
      }
    }
    var Os = xs(6666),
      ps = xs(6652);

    function us(ss) {
      let ds, xs = null,
        fs = null;
      const Bs = () => {
        var ss;
        null === (ss = fs) || void 0 === ss || ss(), fs = null
      };
      return {
        onCreate(fs) {
          ds = fs, xs = ds.getClientOption(ss, "dialogue")
        },
        onAfterRender() {
          if (!ds) return;
          const Gs = ds.getClientOption(ss, "dialogue");
          if (Gs === xs) return;
          if (xs = Gs, Bs(), !Gs || !1 === Gs.animateIn) return;
          const {
            plan: Ys,
            synth: Xs
          } = (0, ps.d)(Gs);
          Xs && (fs = (0, Os.g)(Xs, Ys.blips))
        },
        onClose: Bs
      }
    }
    var gs = xs(42476);
    const es = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Rs = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Ss = [0, 1, 2, 0, 2, 3];

    function bs(ss, ds, xs) {
      var fs;
      let [Bs, Gs, Ys] = ds;
      if (ss.hasPackModel("Furnace")) return null;
      const Xs = ((null !== (fs = ss.getMetaInfo(xs).rot) && void 0 !== fs ? fs : 1) - 1) * Math.PI / 2,
        rs = Math.PI + Xs,
        Es = Math.cos(rs),
        qs = Math.sin(rs),
        Ns = [];
      for (const [Ls, Vs] of es) Ns.push(Ls * Es, Vs, -Ls * qs);
      const Ks = {
          positions: Ns,
          indices: Ss,
          uvs: Rs
        },
        ws = [Bs + .5 + .51 * Math.sin(Xs), Gs + .375, Ys + .5 + .51 * Math.cos(Xs)];
      return ss.createGameMesh(Ks, {
        kind: "furnaceFire"
      }, ws)
    }

    function Ws(ss) {
      return Math.floor(ss / 200) % 3
    }

    function cs(ss, ds, xs) {
      ss.setGameMesh(ds, {
        uvOffset: [0, xs / 3]
      })
    }
    const Hs = [.12, .025, .12],
      vs = [{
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
          blendMode: Gs.f.Standard,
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
          blendMode: Gs.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Us {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ss, ds) {
        const xs = ss.getBlockId(ds[0], ds[1], ds[2]);
        if ("Furnace" !== ss.getMetaInfo(xs).rootName) return;
        const fs = performance.now();
        let Bs = this.smokes.find((ss => ss.pos[0] === ds[0] && ss.pos[1] === ds[1] && ss.pos[2] === ds[2] && ss.Yr === xs));
        if (Bs || (Bs = {
            pos: [ds[0], ds[1], ds[2]],
            Yr: xs,
            endMs: fs,
            lastBurstMs: -1 / 0,
            pending: new Array(vs.length).fill(0),
            fire: bs(ss, ds, xs)
          }, this.smokes.push(Bs), null !== Bs.fire && (cs(ss, Bs.fire, Ws(fs)), this.shownFireFrame = -1)), Bs.endMs = fs + 6e3, this.smokes.length > 4) {
          const ds = this.smokes.reduce(((ss, ds) => ds.endMs < ss.endMs ? ds : ss));
          Ts(ss, ds), this.smokes.splice(this.smokes.indexOf(ds), 1)
        }
        fs - Bs.lastBurstMs >= 300 && (Bs.lastBurstMs = fs, vs.forEach(((ss, ds) => {
          Bs.pending[ds] += ss.style.count
        })))
      }
      onAfterRender(ss, ds) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const xs = performance.now();
        this.smokes = this.smokes.filter((ds => {
          const [fs, Bs, Gs] = ds.pos, Ys = xs < ds.endMs && ss.getBlockId(fs, Bs, Gs) === ds.Yr;
          return Ys || Ts(ss, ds), Ys
        }));
        const fs = Ws(xs);
        if (fs !== this.shownFireFrame) {
          this.shownFireFrame = fs;
          for (const ds of this.smokes) null !== ds.fire && cs(ss, ds.fire, fs)
        }
        if (!ss.particlesEnabled()) {
          for (const ss of this.smokes) ss.pending.fill(0);
          return
        }
        const Bs = Math.min(ds, 250) / 1e3;
        for (const Gs of this.smokes) {
          const [ds, fs, Ys] = Gs.pos;
          if (0 !== ss.getBlockId(ds, fs + 1, Ys)) {
            Gs.pending.fill(0);
            continue
          }
          const Xs = (Gs.endMs - xs) / 6e3,
            rs = this.centre;
          rs[0] = ds + .5, rs[1] = fs + 1.275, rs[2] = Ys + .5, vs.forEach(((ds, xs) => {
            Gs.pending[xs] += ds.perSecond * Xs * Bs;
            const fs = Math.floor(Gs.pending[xs]);
            fs > 0 && this.emit(ss, xs, rs, fs) && (Gs.pending[xs] -= fs)
          }))
        }
      }
      dispose(ss) {
        for (const xs of this.smokes) Ts(ss, xs);
        this.smokes = [];
        for (const xs of null !== (ds = this.puffers) && void 0 !== ds ? ds : []) {
          var ds;
          xs.dispose()
        }
        this.puffers = null
      }
      emit(ss, ds, xs, fs) {
        return this.puffers ??= vs.map((ss => {
          let {
            style: ds,
            perSecond: xs
          } = ss;
          const fs = (ds.count / .3 + xs) * ds.life[1];
          return new gs.e(ds, Math.ceil(4 * fs), Hs)
        })), this.puffers[ds].emit(ss, xs, this.renderFrame, fs)
      }
    }

    function Ts(ss, ds) {
      null !== ds.fire && (ss.disposeGameMesh(ds.fire), ds.fire = null)
    }

    function ys() {
      let ss;
      const ds = new Us;
      return {
        onCreate(ds) {
          ss = ds
        },
        onReceivedMessageFromServer(xs, fs) {
          xs === Ys.C && ds.start(ss, fs)
        },
        onAfterRender(xs) {
          ds.onAfterRender(ss, xs)
        },
        onClose() {
          ds.dispose(ss)
        }
      }
    }
    var Zs = xs(856),
      Cs = xs(42455),
      As = xs(42483),
      zs = xs(42491);
    class as {
      constructor(ss, ds, xs) {
        this.api = ss, this.wearer = ds, this.name = xs, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new As.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new ls(ss)
      }
      update(ss) {
        var ds;
        const xs = (0, Cs.g)(this.name);
        if (!xs) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === xs.model && this.madeFrom.scale === xs.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(xs.model, xs.scale), this.madeFrom = xs, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(ss.drawn && !ss.ownFirstPerson)) return this.trail.update(this.trailOf(xs), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const fs = this.motion.step({
          dt: ss.dt,
          feet: ss.feet,
          heading: ss.heading,
          headTopY: ss.headTopY + this.rise,
          tuning: xs,
          timeS: ss.timeS
        });
        this.model.setPose(fs.pos, fs.yaw + Math.PI), this.model.setClip(null !== (ds = fs.clip) && void 0 !== ds ? ds : null);
        const Bs = fs.seated ? xs : null;
        Bs !== this.perchedWith && (this.perchedWith = Bs, this.setPerch()), this.setShown(!0), this.raiseNametag(xs.nametagRaise + this.rise), this.trail.update(this.trailOf(xs), "flying" === fs.mode && fs.moving ? fs.pos : null, fs.yaw)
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
        var ds;
        return this.trailAllowed && null !== (ds = ss.trail) && void 0 !== ds ? ds : null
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
        const ds = this.perchedWith;
        var xs;
        if (!ds) return void(null === (xs = this.model) || void 0 === xs || xs.setPerch(null));
        const [fs, Bs, Gs] = ds.perchOffset;
        null === (ss = this.model) || void 0 === ss || ss.setPerch({
          wJ: this.wearer,
          offset: [fs, Bs + this.rise, Gs],
          yaw: ds.yawOffset
        })
      }
      setShown(ss) {
        this.model && ss !== this.shown && (this.shown = ss, this.model.setVisible(ss))
      }
    }
    class ls {
      constructor(ss) {
        this.api = ss, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ss, ds, xs) {
        if (ss !== this.madeFrom && this.stop(), !ss) return;
        if (ds) {
          const {
            centre: fs
          } = this;
          if ((0, As.j)(fs, ds, ss.offset, Math.sin(xs), Math.cos(xs)), this.particles) this.particles.moveTo(fs, this.half);
          else {
            const ds = (0, zs.d)(ss);
            this.half = ds.half, this.particles = this.api.createParticles(ds.opts, {
              pos: fs,
              half: ds.half
            }), this.madeFrom = ss, this.emitting = !0
          }
        }
        const fs = null !== ds;
        this.particles && fs !== this.emitting && (this.emitting = fs, this.particles.setEmitRate(fs ? ss.particles.emitRate : 0))
      }
      stop() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class os {
      constructor(ss, ds) {
        this.name = ds, this.particles = void 0, this.particles = new ls(ss)
      }
      update(ss) {
        const ds = (0, Cs.d)(this.name),
          xs = null !== ds && (ss.ownFirstPerson ? ds.ownInFirstPerson : ss.drawn);
        this.particles.update(ds, xs ? ss.feet : null, ss.heading)
      }
      stop() {
        this.particles.stop()
      }
    }
    const ms = .25,
      Is = 48,
      Qs = 4,
      ks = 24,
      Ps = 12,
      ns = 12,
      Ms = .6,
      ts = 1 / Zs.e.playerEyeToHeightRatio;

    function hs(ss, ds, xs) {
      const fs = ss.filter((ss => ss[ds] <= Is));
      return fs.sort(((ss, xs) => ss[ds] - xs[ds])), new Set(fs.slice(0, xs).map((ss => ss.id)))
    }

    function Ds() {
      let ss;
      const ds = new Map;
      let xs = 0,
        fs = 0;
      const Bs = [0, 0, 0],
        Gs = {
          feet: Bs,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Ys(ss) {
        var ds, xs;
        null === (ds = ss.pet) || void 0 === ds || ds.dispose(), null === (xs = ss.aura) || void 0 === xs || xs.stop()
      }

      function Xs(ds, xs) {
        var fs, Ys;
        const {
          id: Xs
        } = ds, rs = ss.readDrawnPosition(Xs, Bs) ? ss.getDrawnHeading(Xs) : null, Es = null === rs ? null : ss.getDrawnEyeHeight(Xs);
        if (null === rs || null === Es) Gs.drawn = !1, Gs.ownFirstPerson = !1;
        else {
          const ds = xs.cameraPosition;
          Gs.heading = rs, Gs.headTopY = Bs[1] + Es * ts, Gs.drawn = ss.isAlive(Xs) && ss.isEntityDrawn(Xs), Gs.ownFirstPerson = ss.isLocalPlayer(Xs) && ss.isAlive(Xs) && Math.hypot(ds[0] - Bs[0], ds[1] - Bs[1] - Es, ds[2] - Bs[2]) < Ms
        }
        null === (fs = ds.pet) || void 0 === fs || fs.update(Gs), null === (Ys = ds.aura) || void 0 === Ys || Ys.update(Gs)
      }
      return {
        onCreate(ds) {
          ss = ds
        },
        onAfterRender(rs, Es) {
          const qs = rs / 1e3;
          fs += qs, xs -= qs, xs <= 0 && (xs = ms, function(xs) {
            const fs = [];
            for (const Ys of ss.getPlayerIds()) {
              const Gs = ss.getPlayerCosmetics(Ys);
              if (!Gs) continue;
              const Xs = void 0 !== Gs.pet && (0, Cs.g)(Gs.pet) ? Gs.pet : null,
                rs = void 0 !== Gs.aura && (0, Cs.d)(Gs.aura) ? Gs.aura : null;
              if (null === Xs && null === rs || !ss.readDrawnPosition(Ys, Bs)) continue;
              const Es = Math.hypot(Bs[0] - xs[0], Bs[1] - xs[1], Bs[2] - xs[2]),
                qs = ds.get(Ys);
              fs.push({
                id: Ys,
                pet: Xs,
                aura: rs,
                rise: null === Xs ? 0 : (0, As.g)(Gs, (ds => ss.isArmourPartWorn(Ys, ds))),
                petDist: null === Xs ? 1 / 0 : Es - (null !== qs && void 0 !== qs && qs.pet ? Qs : 0),
                auraDist: null === rs ? 1 / 0 : Es - (null !== qs && void 0 !== qs && qs.aura ? Qs : 0)
              })
            }
            const Gs = hs(fs, "petDist", ks),
              Xs = ss.particlesEnabled(),
              rs = Xs ? hs(fs, "auraDist", Ps) : new Set,
              Es = Xs ? hs(fs.filter((ss => {
                var ds;
                return null !== ss.pet && Gs.has(ss.id) && void 0 !== (null === (ds = (0, Cs.g)(ss.pet)) || void 0 === ds ? void 0 : ds.trail)
              })), "petDist", ns) : new Set,
              qs = new Set;
            for (const {
                id: Bs,
                pet: Ys,
                aura: ps,
                rise: us
              }
              of fs) {
              var Ns, Ks, ws, Ls, Vs;
              const xs = null !== (Ns = ds.get(Bs)) && void 0 !== Ns ? Ns : {
                  id: Bs,
                  pet: null,
                  aura: null
                },
                fs = Gs.has(Bs) ? Ys : null,
                Xs = rs.has(Bs) ? ps : null;
              var Fs, is, Os;
              (null === (Ks = xs.pet) || void 0 === Ks ? void 0 : Ks.name) !== fs ? (null === (Fs = xs.pet) || void 0 === Fs || Fs.dispose(), xs.pet = null === fs ? null : new as(ss, Bs, fs)) : null === (is = xs.pet) || void 0 === is || is.refreshNametag(), null === (ws = xs.pet) || void 0 === ws || ws.wearOver(us), null === (Ls = xs.pet) || void 0 === Ls || Ls.allowTrail(Es.has(Bs)), (null === (Vs = xs.aura) || void 0 === Vs ? void 0 : Vs.name) !== Xs && (null === (Os = xs.aura) || void 0 === Os || Os.stop(), xs.aura = null === Xs ? null : new os(ss, Xs)), (xs.pet || xs.aura) && (ds.set(Bs, xs), qs.add(Bs))
            }
            for (const [ss, Bs] of ds) qs.has(ss) || (Ys(Bs), ds.delete(ss))
          }(Es.cameraPosition)), Gs.dt = qs, Gs.timeS = fs;
          for (const ss of ds.values()) Xs(ss, Es)
        },
        onClose() {
          for (const ss of ds.values()) Ys(ss);
          ds.clear()
        }
      }
    }
    var sj = xs(10793);
    const jj = "skyblockLoot",
      dj = "autoPickupClick";
    var xj = xs(2009);

    function fj(ss, ds) {
      return [{
        timeFraction: 0,
        minColor: [255 * ss[0], 255 * ss[1], 255 * ss[2], 1],
        maxColor: [255 * ds[0], 255 * ds[1], 255 * ds[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Jj = [0, 0, 0],
      Bj = {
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
        dir1: Jj,
        dir2: Jj,
        blendMode: Gs.f.OneOne
      },
      Gj = {
        ...Bj,
        colorGradients: fj([1, .88, .38], [1, .65, .15])
      },
      Yj = {
        ...Bj,
        colorGradients: fj([.55, .95, 1], [.9, 1, 1])
      },
      Xj = [.5, .5, .5],
      rj = {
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
        colorGradients: fj([1, .12, .12], [1, .35, .2]),
        blendMode: Gs.f.OneOne
      };
    class Ej {
      constructor() {
        this.drops = new Map
      }
      ZE(ss, ds) {
        if ("overflowFlash" === ds.kind) {
          const [xs, fs, Bs] = ds.position, Gs = ss.createParticles(rj, {
            pos: [xs, fs, Bs],
            half: Xj
          });
          return Gs.emit(18), void Gs.stop()
        }
        this.drops.has(ds.itemId) || this.drops.set(ds.itemId, {
          owner: ds.owner,
          cosmetic: ds.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      zE(ss) {
        if (0 === this.drops.size) return;
        const ds = performance.now(),
          xs = ss.getCameraPosition();
        let fs = 0;
        for (const Gs of this.drops.values()) null !== Gs.particles && fs++;
        for (const [Gs, Ys] of this.drops) {
          const Xs = ss.getPositionView(Gs);
          if (null === Xs) {
            var Bs;
            if (Ys.seen || ds - Ys.markedAt > 5e3) null !== Ys.particles && fs--, null === (Bs = Ys.particles) || void 0 === Bs || Bs.stop(), this.drops.delete(Gs);
            continue
          }
          Ys.cosmetic || !ss.isLocalPlayer(Ys.owner) || Ys.pickupDelayCleared || (ss.clearPickupDelay(Gs), Ys.pickupDelayCleared = !0);
          const rs = Ys.lastPosition,
            Es = Ys.seen && (Xs[0] - rs[0]) ** 2 + (Xs[1] - rs[1]) ** 2 + (Xs[2] - rs[2]) ** 2 > 4e-4,
            qs = (Xs[0] - xs[0]) ** 2 + (Xs[1] - xs[1]) ** 2 + (Xs[2] - xs[2]) ** 2 < 2025;
          Ys.seen = !0, rs[0] = Xs[0], rs[1] = Xs[1], rs[2] = Xs[2], Es && (Ys.lastMovingAt = ds), null !== Ys.particles && (!qs || ds - Ys.lastMovingAt > 500) && (Ys.particles.stop(), Ys.particles = null, fs--), Es && qs && null === Ys.particles && fs < 32 && (Ys.particles = ss.createParticles(Ys.cosmetic ? Yj : Gj, {
            pos: Xs
          }), fs++), null !== Ys.particles && (Ys.particles.moveTo(Xs), Ys.particles.setEmitRate(Es ? 12 : 0)), !Es && null === Ys.particles && ds - Math.max(Ys.lastMovingAt, Ys.markedAt) > 2e3 && this.drops.delete(Gs)
        }
      }
      dispose() {
        for (const ds of this.drops.values()) {
          var ss;
          null === (ss = ds.particles) || void 0 === ss || ss.stop()
        }
        this.drops.clear()
      }
    }
    const qj = new Set;

    function Nj() {
      let ss;
      const ds = new Ej;
      return {
        onCreate(ds) {
          ss = ds
        },
        onReceivedMessageFromServer(xs, fs) {
          if (xs === jj) ds.ZE(ss, fs);
          else if (xs === dj) {
            const ss = fs,
              ds = `${ss.id}|${ss.value}`;
            qj.has(ds) || (qj.add(ds), (0, xj.f)({
              id: ss.id,
              value: ss.value
            }))
          }
        },
        zE() {
          ds.zE(ss)
        },
        onClose() {
          ds.dispose()
        }
      }
    }
    var Kj = xs(41014);
    const wj = 17,
      Lj = Math.ceil(4.25),
      Vj = 64,
      Fj = {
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
        blendMode: Gs.f.Add,
        soft: !1
      },
      ij = {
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
        blendMode: Gs.f.Add,
        soft: !1
      },
      Oj = {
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
        blendMode: Gs.f.Standard,
        soft: !0
      },
      pj = [.45, 0, .45],
      uj = [.04, 0, .04],
      gj = [.08, 0, .08];

    function ej(ss, ds) {
      return Math.ceil((ds * ss.life[1] + 1) * ss.count)
    }
    const Rj = ej(Fj, 4),
      Sj = ej(ij, .5),
      bj = ej(Oj, .5);

    function Wj() {
      return {
        xs: new Int32Array(Vj),
        ys: new Int32Array(Vj),
        zs: new Int32Array(Vj),
        blockIds: new Uint16Array(Vj),
        surfaceYs: new Float32Array(Vj)
      }
    }
    class cj {
      constructor(ss) {
        this.localPlayerId = ss, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Kj.p)(), this.embers = new gs.e(Fj, Rj, pj), this.pops = new gs.e(ij, Sj, uj), this.popSmoke = new gs.e(Oj, bj, gj), this.live = Wj(), this.count = 0, this.next = Wj(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Lj * wj), this.heights = new Int32Array(Lj * wj), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const ds of (0, Kj.i)("lava")) this.lava[ds] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(ss, ds) {
        if (this.frame++, ss.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(ss);
          else {
            const ds = performance.now();
            if (ds - this.lastSweepMs >= 500) {
              const xs = ss.getPositionView(this.localPlayerId);
              if (!xs) return void this.reset();
              this.lastSweepMs = ds, this.startSweep(xs), this.sweepBand(ss)
            }
          }
          this.emit(ss, Math.min(ds, 250) / 1e3)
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
          ids: ds,
          heights: xs,
          next: fs,
          x0: Bs,
          y0: Gs
        } = this, Ys = this.z0 + this.band * Lj, Xs = Math.min(Ys + Lj, this.z0 + wj), rs = (Xs - Ys) * wj;
        ss.readColumnTops(Bs, Ys, Bs + wj, Xs, Gs, Gs + 5 + 3 + 1, this.lava, ds, xs);
        const Es = ss.drawsLoweredFluidTops();
        for (let qs = 0; qs < rs; qs++) {
          const Gs = ds[qs];
          if (0 === Gs) continue;
          const Xs = Bs + qs % wj,
            rs = xs[qs],
            Ns = Ys + Math.floor(qs / wj);
          if (!ss.isBlockInLoadedChunk(Xs, rs + 1, Ns) || 0 !== ss.getBlockId(Xs, rs + 1, Ns)) continue;
          this.seen++;
          const Ks = this.seen <= Vj ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          Ks < Vj && (fs.xs[Ks] = Xs, fs.ys[Ks] = rs, fs.zs[Ks] = Ns, fs.blockIds[Ks] = Gs, fs.surfaceYs[Ks] = rs + 1 - (Es ? (this.fluidColumn[Gs] & Kj.b) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, Vj), this.next = this.live, this.live = fs)
      }
      emit(ss, ds) {
        const xs = this.count;
        if (0 === xs) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(xs / 3, 4) * ds, 2), this.popBudget = Math.min(this.popBudget + Math.min(xs / 14, .5) * ds, 2), this.emberBudget >= 1 && this.emitAt(ss, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(ss, this.pops, .3) && (this.popSmoke.emit(ss, this.centre, this.frame), this.popBudget--)
      }
      emitAt(ss, ds, xs) {
        const fs = Math.floor(Math.random() * this.count),
          Bs = this.live,
          Gs = Bs.xs[fs],
          Ys = Bs.ys[fs],
          Xs = Bs.zs[fs];
        if (ss.getBlockId(Gs, Ys, Xs) !== Bs.blockIds[fs] || 0 !== ss.getBlockId(Gs, Ys + 1, Xs)) return !1;
        const rs = this.centre;
        return rs[0] = Gs + .5 + xs * (2 * Math.random() - 1), rs[1] = Bs.surfaceYs[fs], rs[2] = Xs + .5 + xs * (2 * Math.random() - 1), ds.emit(ss, rs, this.frame)
      }
    }

    function Hj(ss) {
      let ds;
      const xs = new cj(ss);
      return {
        onCreate(ss) {
          ds = ss
        },
        onAfterRender(ss) {
          xs.onAfterRender(ds, ss)
        },
        onClose() {
          xs.dispose()
        }
      }
    }
    var vj = xs(40077);
    const Uj = "worldBuilderSelection";
    var Tj = xs(41298),
      yj = xs(41798);
    const Zj = .06,
      Cj = .02,
      Aj = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      zj = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      aj = (Tj.m + Cj) / Tj.m,
      lj = (0, Tj.c)().map((ss => {
        let [ds, xs, fs, Bs, Gs, Ys] = ss;
        return [ds * aj, xs * aj, fs * aj, Bs * aj, Gs * aj, Ys * aj]
      })),
      oj = [{
        rgb: [1, .45, .35],
        alpha: Tj.n
      }, {
        rgb: [.35, .65, 1],
        alpha: Tj.n
      }];

    function mj() {
      let ss, ds = [];
      const xs = [null, null];

      function Bs(ds, fs) {
        const Bs = xs[ds];
        null !== Bs ? ss.setGameMesh(Bs, fs ? {
          anchor: fs,
          visible: !0
        } : {
          visible: !1
        }) : fs && (xs[ds] = (0, yj.o)(ss, lj, oj[ds], fs))
      }
      return {
        onCreate(ds) {
          ss = ds
        },
        onReceivedMessageFromServer(xs, Gs) {
          xs === Uj && function(xs) {
            let [Gs, Ys] = xs;
            for (const fs of ds) ss.disposeGameMesh(fs);
            if (ds = [], Gs && Ys) {
              const {
                low: xs,
                high: Bs
              } = (0, fs.zc)(Gs, Ys), Xs = [Bs[0] + 1, Bs[1] + 1, Bs[2] + 1], rs = [(xs[0] + Xs[0]) / 2, (xs[1] + Xs[1]) / 2, (xs[2] + Xs[2]) / 2], Es = [Xs[0] - xs[0] + 2 * Cj, Xs[1] - xs[1] + 2 * Cj, Xs[2] - xs[2] + 2 * Cj];
              ds = [(0, yj.n)(ss, [
                [rs, Es]
              ], zj), (0, yj.n)(ss, (0, yj.q)(xs, Xs, Zj), Aj)]
            }
            Bs(0, Gs), Bs(1, (0, vj.h)(Gs, Ys) ? null : Ys)
          }(Gs)
        }
      }
    }

    function Ij(ss, ds, xs, fs) {
      return {
        cosmeticCompanions: Ds(),
        dialogue: us(fs.localPlayerId),
        fishing: is(fs.localPlayerId),
        furnaceSmoke: ys(),
        ironChest: Bs(),
        lavaParticles: Hj(fs.localPlayerId),
        localBlockBroken: (0, sj.b)(),
        magnetLoot: Nj(),
        worldBuilderSelection: mj()
      }
    }

    function Qj(ss, ds) {
      for (const Bs of [ss, ...null !== ds && void 0 !== ds ? ds : []]) try {
        var xs;
        null === Bs || void 0 === Bs || null === (xs = Bs.onClose) || void 0 === xs || xs.call(Bs)
      } catch (fs) {
        console.error("Error in client onClose callback", fs)
      }
    }
  },
  41798: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      h: () => Xs,
      l: () => Es,
      n: () => Ns,
      o: () => Ks,
      q: () => qs
    });
    const fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Bs = [0, 1, 2, 0, 2, 3],
      Gs = [4, 5];

    function Ys(ss, ds, xs, fs, Bs) {
      for (let Ys = 0; Ys < 6; Ys++) Gs.includes(Ys) === Bs && ws(ss, ds, xs, fs, Ys)
    }

    function Xs(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < 6; Bs++) ws(ss, ds, xs, fs, Bs)
    }

    function rs(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < 3; Gs++) {
        const [Ys, rs] = [(Gs + 1) % 3, (Gs + 2) % 3];
        for (const Es of [-1, 1])
          for (const qs of [-1, 1]) {
            const Ns = [xs[0], xs[1], xs[2]];
            Ns[Ys] += Es * fs[Ys] / 2, Ns[rs] += qs * fs[rs] / 2;
            const Ks = [Bs, Bs, Bs];
            Ks[Gs] = fs[Gs] + Bs, Xs(ss, ds, Ns, Ks)
          }
      }
    }

    function Es(ss, ds, xs, Gs, Ys) {
      for (let Xs = 0; Xs < 6; Xs++)
        for (const rs of [0, 1]) {
          const [Es, qs, Ns] = [rs + 2, rs + 1, (rs + 3) % 4], Ks = ss.length / 3;
          for (const [ds, Bs] of [
              [rs, qs],
              [Es, qs],
              [Es, Ns],
              [rs, Ns]
            ])
            for (let rs = 0; rs < 3; rs++) {
              const Es = fs[3 * (4 * Xs + ds) + rs],
                qs = fs[3 * (4 * Xs + Bs) + rs];
              ss.push((Es + (qs - Es) * Ys) * Gs / 2 + xs[rs])
            }
          for (const ss of Bs) ds.push(Ks + ss)
        }
    }

    function qs(ss, ds, xs) {
      const fs = [ds[0] - ss[0], ds[1] - ss[1], ds[2] - ss[2]],
        Bs = [(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2],
        Gs = [];
      for (let Ys = 0; Ys < 3; Ys++) {
        const Xs = (Ys + 1) % 3,
          rs = (Ys + 2) % 3;
        for (const Es of [ss[Xs], ds[Xs]])
          for (const qs of [ss[rs], ds[rs]]) {
            const ss = [0, 0, 0],
              ds = [xs, xs, xs];
            ss[Ys] = Bs[Ys], ds[Ys] = fs[Ys] + xs, ss[Xs] = Es, ss[rs] = qs, Gs.push([ss, ds])
          }
      }
      return Gs
    }

    function Ns(ss, ds, xs) {
      const fs = ds[0][0],
        Bs = [],
        Gs = [];
      for (const [Ys, rs] of ds) Xs(Bs, Gs, [Ys[0] - fs[0], Ys[1] - fs[1], Ys[2] - fs[2]], rs);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function Ks(ss, ds, xs, fs) {
      const Bs = [],
        Gs = [];
      for (const [Ys, rs, Es, qs, Ns, Ks] of ds) Xs(Bs, Gs, [qs + .5, Ns + .5, Ks + .5], [Ys, rs, Es]);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function ws(ss, ds, xs, Gs, Ys) {
      let [Xs, rs, Es] = xs, [qs, Ns, Ks] = Gs;
      const ws = ss.length / 3;
      for (let Bs = 4 * Ys; Bs < 4 * Ys + 4; Bs++) ss.push(fs[3 * Bs] * qs / 2 + Xs, fs[3 * Bs + 1] * Ns / 2 + rs, fs[3 * Bs + 2] * Ks / 2 + Es);
      for (const fs of Bs) ds.push(ws + fs)
    }
  },
  10793: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Bs
    });
    var fs = xs(19);
    const Bs = "localBlockBroken";

    function Gs() {
      return {
        onPlayerChangeBlock(ss, ds, xs, Gs, Ys, Xs) {
          "Air" === Xs && fs.k.EE(Bs)
        }
      }
    }
  },
  42476: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Gs
    });
    const fs = 1 / .6,
      Bs = {
        kind: "smokePuff"
      };
    class Gs {
      constructor(ss, ds, xs) {
        this.style = ss, this.capacity = ds, this.half = xs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, ds, xs) {
        let Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return xs !== this.lastFrame && (this.lastFrame = xs, this.particles || (this.particles = ss.createParticles(function(ss, ds) {
          const [
            [xs, Gs, Ys],
            [Xs, rs, Es]
          ] = ss.colours;
          return {
            texture: ss.soft ? Bs : "square_particle",
            capacity: ds,
            minLifeTime: ss.life[0] / fs,
            maxLifeTime: ss.life[1] / fs,
            minEmitPower: ss.power[0] * fs,
            maxEmitPower: ss.power[1] * fs,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * fs * fs, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [xs, Gs, Ys, ss.alpha],
              maxColor: [Xs, rs, Es, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [xs, Gs, Ys, 0],
              maxColor: [Xs, rs, Es, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ds,
          half: this.half
        })), this.particles.moveTo(ds, this.half), this.particles.emit(Gs), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  40077: (ss, ds, xs) => {
    function fs(ss, ds) {
      return null === ss || null === ds ? ss === ds : ss[0] === ds[0] && ss[1] === ds[1] && ss[2] === ds[2]
    }

    function Bs(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    xs.d(ds, {
      e: () => Bs,
      h: () => fs
    })
  },
  41014: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs,
      c: () => Vs,
      e: () => ps,
      i: () => ws,
      k: () => Ns,
      o: () => Xs,
      p: () => is,
      q: () => rs,
      u: () => Ks
    });
    var fs = xs(11432),
      Bs = xs(11351);
    const Gs = fs.j.map((ss => {
        const ds = (0, fs.i)(ss.source, ss.reach).map((ss => Bs.f[ss].id)),
          xs = "water" === ss.family;
        return Object.freeze({
          name: ss.kind,
          family: ss.family,
          reach: ss.reach,
          stepTicks: xs ? 5 : 10,
          slopeDistance: xs ? 4 : 2,
          sourceId: Bs.f[ss.source].id,
          fallingId: Bs.f[(0, fs.f)(ss.source)].id,
          flowingIds: Object.freeze(ds),
          makesSources: xs,
          stillId: Bs.f[ss.still].id
        })
      })),
      Ys = new Map;
    for (const us of Gs) Ys.set(us.sourceId, Object.freeze({
      kind: us,
      state: "source",
      distance: 0
    })), Ys.set(us.fallingId, Object.freeze({
      kind: us,
      state: "falling",
      distance: 0
    })), us.flowingIds.forEach(((ss, ds) => {
      Ys.set(ss, Object.freeze({
        kind: us,
        state: "flowing",
        distance: ds + 1
      }))
    }));

    function Xs(ss) {
      return Gs.find((ds => ds.name === ss))
    }

    function rs(ss) {
      return null === ss ? void 0 : Ys.get(ss)
    }
    const Es = new Uint8Array(65536);
    for (const [us, gs] of Ys) Es[us] = "source" === gs.state ? 1 : 2;
    const qs = new Map;
    for (const us of Gs) qs.set(us.stillId, us.family);

    function Ns(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = rs(ss)) || void 0 === xs ? void 0 : xs.kind.family) && void 0 !== ds ? ds : Ks(ss)
    }

    function Ks(ss) {
      var ds;
      return null === ss ? null : null !== (ds = qs.get(ss)) && void 0 !== ds ? ds : null
    }
    Bs.f.Obsidian.id, Bs.f["Messy Stone"].id;

    function ws(ss) {
      return Gs.filter((ds => ds.family === ss)).flatMap((ss => [ss.stillId, ss.sourceId, ss.fallingId, ...ss.flowingIds]))
    }
    const Ls = 64,
      Vs = 48,
      Fs = 15;

    function is() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ss = 0;
        for (const ds of Gs) ss = Math.max(ss, ds.stillId, ds.sourceId, ds.fallingId, ...ds.flowingIds);
        return ss
      }() + 1;
      const ds = new Uint8Array(ss);
      for (const fs of Gs) {
        const Bs = ("water" === fs.family ? 1 : 2) << 4;
        for (const xs of [fs.stillId, fs.sourceId]) xs < ss && (ds[xs] = Bs);
        for (const Gs of [fs.fallingId, ...fs.flowingIds]) Gs < ss && (ds[Gs] = Bs | Ls | ("flowing" !== (xs = Ys.get(Gs)).state ? 0 : 2 + Math.round(12 * xs.distance / xs.kind.reach)))
      }
      var xs;
      return ds
    }
    let Os = null;

    function ps() {
      return Os ??= is(), Os
    }
  },
  6657: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      d: () => fs,
      g: () => Gs,
      i: () => rs,
      m: () => Ys
    });
    const fs = ["sine", "triangle", "square", "sawtooth"],
      Bs = 55,
      Gs = {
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

    function Ys(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Gs, ss) ? Gs[ss] : null
    }

    function Xs(ss, ds, xs) {
      return Math.min(xs, Math.max(ds, ss))
    }

    function rs(ss) {
      const ds = Xs(ss.durationMs, 10, 500),
        xs = Xs(ss.attackMs, 0, ds),
        {
          intonation: Bs
        } = ss;
      return {
        waveform: fs.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: Xs(ss.pitchHz, 20, 4e3),
        glideSemitones: Xs(ss.glideSemitones, -24, 24),
        durationMs: ds,
        attackMs: xs,
        releaseMs: Xs(ss.releaseMs, 0, ds - xs),
        lowpassHz: null === ss.lowpassHz ? null : Xs(ss.lowpassHz, 20, 2e4),
        volume: Xs(ss.volume, 0, 2),
        intonation: {
          variationSemitones: Xs(Bs.variationSemitones, 0, 6),
          declineSemitones: Xs(Bs.declineSemitones, 0, 12),
          questionRiseSemitones: Xs(Bs.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Xs(Bs.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Xs(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);