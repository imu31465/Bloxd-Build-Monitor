export const id = 33;
export const ids = [33];
export const modules = {
  41227: (ss, Qs, fs) => {
    function Ts(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function ws(ss) {
      const Qs = ss.particles;
      return {
        opts: {
          texture: Qs.texture,
          gH: Qs.gH,
          minLifeTime: Qs.minLifeTime,
          maxLifeTime: Qs.maxLifeTime,
          minSize: Qs.minSize,
          maxSize: Qs.maxSize,
          minEmitPower: Qs.minEmitPower,
          maxEmitPower: Qs.maxEmitPower,
          emitRate: Qs.emitRate,
          gravity: Ts(Qs.gravity),
          dir1: Ts(Qs.dir1),
          dir2: Ts(Qs.dir2),
          colorGradients: Qs.colorGradients,
          blendMode: Qs.blendMode
        },
        half: [Qs.width / 2, Qs.height / 2, Qs.depth / 2]
      }
    }
    fs.d(Qs, {
      c: () => ws
    })
  },
  41205: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => vs,
      k: () => Fs,
      o: () => Ks
    });
    var Ts = fs(202);
    const ws = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ds = "PetRoot";
    let Ks = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ls = ws;
    new Map, new Map;

    function Fs(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.b)(Ks, ss)) && void 0 !== Qs ? Qs : null
    }

    function vs(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.b)(ls, ss)) && void 0 !== Qs ? Qs : null
    }
  },
  41231: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => ws,
      i: () => Ds
    });
    class Ts {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.vM = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(ss) {
        var Qs;
        const {
          feet: fs,
          heading: Ts,
          tuning: Ks
        } = ss, ls = Math.min(Math.max(ss.dt, 0), .1), {
          pose: Fs,
          vM: vs,
          target: Us
        } = this;
        if (this.started && ls > 0) {
          const ss = Math.hypot(fs[0] - this.lastFeet[0], fs[1] - this.lastFeet[1], fs[2] - this.lastFeet[2]);
          this.speed += (ss / ls - this.speed) * Math.min(ls / .15, 1)
        }
        this.lastFeet[0] = fs[0], this.lastFeet[1] = fs[1], this.lastFeet[2] = fs[2], this.stillS = this.speed > .3 ? 0 : this.stillS + ls;
        const Hs = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Hs && "perched" === Fs.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ls, Fs.mode = Hs;
        const as = Math.sin(Ts),
          Bs = Math.cos(Ts);
        "perched" === Hs ? (Ds(Us, fs, Ks.perchOffset, as, Bs), Us[1] += ss.headTopY - fs[1]) : (Ds(Us, fs, Ks.followOffset, as, Bs), Us[1] += ws(Ks, ss.timeS));
        const {
          pos: Os
        } = Fs, As = Math.hypot(Us[0] - Os[0], Us[1] - Os[1], Us[2] - Os[2]);
        if (!this.started || As > 8 || "perched" === Hs && (this.perchLocked || As < .05)) this.perchLocked = this.started && "perched" === Hs, Os[0] = Us[0], Os[1] = Us[1], Os[2] = Us[2], vs[0] = vs[1] = vs[2] = 0;
        else {
          const ss = Ks.followStiffness;
          for (let Qs = 0; Qs < 3; Qs++) vs[Qs] += (ss * ss * (Us[Qs] - Os[Qs]) - 2 * ss * vs[Qs]) * ls, Os[Qs] += vs[Qs] * ls
        }
        const Ms = Ts + Ks.yawOffset;
        var ys;
        return this.started ? Fs.yaw += ((ys = Ms - Fs.yaw) - 2 * Math.PI * Math.round(ys / (2 * Math.PI))) * Math.min(8 * ls, 1) : Fs.yaw = Ms, this.started = !0, Fs.seated = "perched" === Hs && this.perchLocked, Fs.clip = null === (Qs = Ks.clips) || void 0 === Qs ? void 0 : Qs[this.ND(Hs)], Fs
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      ND(ss) {
        return "perched" === ss ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function ws(ss, Qs) {
      return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * Qs)
    }

    function Ds(ss, Qs, fs, Ts, ws) {
      const [Ds, Ks, ls] = fs;
      ss[0] = Qs[0] + Ds * ws + ls * Ts, ss[1] = Qs[1] + Ks, ss[2] = Qs[2] - Ds * Ts + ls * ws
    }
  },
  5969: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ps,
      g: () => Is
    });
    var Ts = fs(5971),
      ws = fs(340);
    const Ds = 120,
      Ks = 260,
      ls = 1.15,
      Fs = 1.2,
      vs = 2,
      Us = 1.08,
      Hs = .8,
      as = .95,
      Bs = 8,
      Os = "[\"')\\]\u300d\u300f\uff09]*",
      As = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Os}$`),
      Ms = new RegExp(`[?\uff1f]${Os}$`),
      ys = new RegExp(`[!\uff01]${Os}$`),
      es = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      ns = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Ns = new RegExp(`[${ns}]`),
      cs = new RegExp(`[${ns}]|[^${ns}]+`, "g"),
      Gs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Cs(ss) {
      let Qs = 2166136261;
      for (let fs = 0; fs < ss.length; fs++) Qs ^= ss.charCodeAt(fs), Qs = Math.imul(Qs, 16777619);
      return (Qs >>> 0) / 4294967295 * 2 - 1
    }

    function ks(ss) {
      var Qs;
      if (Ns.test(ss)) return 1;
      const fs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Ts = fs.replace(/[^0-9]/g, "");
      if (Ts.length > 0 && !/\p{L}/u.test(fs)) return Math.min(Ts.length, 4);
      const ws = null !== (Qs = fs.match(Gs)) && void 0 !== Qs ? Qs : [];
      if (0 === ws.length) {
        var Ds, Ks;
        const ss = null !== (Ds = null === (Ks = fs.match(/\p{L}/gu)) || void 0 === Ks ? void 0 : Ks.length) && void 0 !== Ds ? Ds : 0;
        return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), Bs)
      }
      const ls = fs.replace(/[^\p{L}]/gu, ""),
        Fs = ws.length > 1 && "e" === ws.at(-1) && ls.endsWith("e") && !ls.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
      return Math.min(ws.length - (Fs ? 1 : 0), Bs)
    }

    function hs(ss) {
      return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Zs(ss) {
      const Qs = ss.replace(/[^\p{L}]/gu, "");
      return Qs.length >= 2 && Qs === Qs.toUpperCase() && Qs !== Qs.toLowerCase()
    }

    function Ls(ss, Qs) {
      var fs;
      const Bs = Qs && (0, Ts.n)(Qs),
        Os = null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.syllableMs) && void 0 !== fs ? fs : Ts.d,
        ns = function(ss) {
          const Qs = [];
          for (const Ts of (0, ws.sc)(ss))
            if ("string" === typeof Ts)
              for (const ss of Ts.split(/(\s+)/)) {
                if ("" === ss) continue;
                if (/^\s+$/.test(ss)) {
                  Qs.push({
                    kind: "space",
                    text: ss
                  });
                  continue
                }
                if (!Ns.test(ss)) {
                  Qs.push({
                    kind: "word",
                    text: ss,
                    delayMs: 0
                  });
                  continue
                }
                let Ts = !0;
                for (const ws of null !== (fs = ss.match(cs)) && void 0 !== fs ? fs : []) {
                  var fs;
                  const ss = Qs.at(-1);
                  Ts || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || Ns.test(ws) || /[\p{L}\p{N}]/u.test(ws) ? (Ts || Qs.push({
                    kind: "space",
                    text: "\u200b"
                  }), Qs.push({
                    kind: "word",
                    text: ws,
                    delayMs: 0
                  }), Ts = !1) : ss.text += ws
                }
              } else Qs.push({
                kind: "icon",
                text: Ts.icon,
                delayMs: 0
              });
          return Qs
        }(ss),
        Gs = [];
      let Ls = [];
      for (const Ts of ns) "space" !== Ts.kind && (Ls.push(Ts), As.test(Ts.text) && (Gs.push(Ls), Ls = []));
      Gs.push(Ls);
      const ds = [];
      let ts = 0;
      for (const Ts of Gs) {
        var rs, us;
        const ss = null !== (rs = null === (us = Ts.at(-1)) || void 0 === us ? void 0 : us.text) && void 0 !== rs ? rs : "",
          Qs = Ms.test(ss),
          fs = ys.test(ss),
          ws = Ts.map((ss => "word" === ss.kind ? ks(ss.text) : 1)),
          ns = ws.findLastIndex((ss => ss > 0));
        for (const [Ms, ys] of Ts.entries()) {
          const ss = "word" === ys.kind,
            Ts = ws[Ms];
          ys.delayMs = ts;
          for (let ws = 0; Bs && ws < Ts; ws++) {
            const {
              intonation: Ds
            } = Bs;
            let Ks = ns > 0 ? -Ds.declineSemitones * (Ms / ns) : 0;
            Ks += Cs(`${hs(ys.text)}|${ws}`) * Ds.variationSemitones;
            const As = Math.min(1, Ds.variationSemitones);
            let es = Bs.glideSemitones,
              Ns = 1;
            fs && (Ks += Ds.exclaimLiftSemitones, Ns *= ls), Qs && Ms === ns && (Ks += Ds.questionRiseSemitones * (Ts > 1 ? .5 + .5 * ws / (Ts - 1) : 1), ws === Ts - 1 && (es = Math.abs(es) + Ds.questionRiseSemitones / 2)), ss && Zs(ys.text) && (Ks += vs * As, Ns *= Fs), Ts > 1 && 0 === ws && (Ks += Hs * As, Ns *= Us), ds.push({
              atMs: ts + ws * Os,
              semitones: Ks,
              glideSemitones: es,
              durationMs: ws < Ts - 1 ? Math.min(Bs.durationMs, Os * as) : Bs.durationMs,
              level: Ns
            })
          }
          ts += Ts * Os + (As.test(ys.text) ? Ks : es.test(ys.text) ? Ds : 0)
        }
      }
      return {
        pieces: ns.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
          kind: "icon",
          icon: ss.text,
          delayMs: ss.delayMs
        } : {
          kind: "word",
          text: ss.text,
          delayMs: ss.delayMs
        })),
        blips: ds
      }
    }
    var ds = fs(1260),
      ts = fs(1326),
      rs = fs(2153);

    function us(ss) {
      if ("string" === typeof ss) return ss;
      const Qs = ts.e.get().getCurrentLanguageCode();
      return (0, ds.v)(Qs, ss.translationKey, (0, ds.u)(ss.params, rs.d.shown))
    }

    function Is(ss) {
      const Qs = void 0 === ss.voice ? null : (0, Ts.r)(ss.voice),
        fs = Qs && (0, Ts.n)(Qs);
      return {
        plan: Ls(us(ss.line), fs),
        synth: fs
      }
    }

    function ps(ss) {
      const Qs = [];
      let fs = [];
      for (const [ws, Ds] of ss.entries()) {
        var Ts;
        "space" === Ds.kind && (" " !== Ds.text || "icon" !== (null === (Ts = ss[ws + 1]) || void 0 === Ts ? void 0 : Ts.kind)) ? (fs.length > 0 && Qs.push(fs), Qs.push([Ds]), fs = []) : fs.push(Ds)
      }
      return fs.length > 0 && Qs.push(fs), Qs
    }
  },
  5980: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      d: () => Hs
    });
    var Ts = fs(5988),
      ws = fs(20);
    const Ds = .25,
      Ks = .85,
      ls = .02,
      Fs = .01;

    function vs(ss, Qs, fs, Ts, ws, Ds, ls) {
      const {
        waveform: Fs,
        pitchHz: vs,
        attackMs: Us,
        releaseMs: Hs,
        lowpassHz: as
      } = fs, Bs = ws + Ts.durationMs / 1e3, Os = vs * 2 ** (Ts.semitones / 12), As = ss.createOscillator();
      As.type = Fs, As.frequency.setValueAtTime(Os, ws), As.frequency.exponentialRampToValueAtTime(Os * 2 ** (Ts.glideSemitones / 12), Bs);
      const Ms = ws + Math.min(Us, Ts.durationMs) / 1e3,
        ys = ss.createGain();
      ys.gain.setValueAtTime(0, ws), ys.gain.linearRampToValueAtTime(Ds, Ms), ys.gain.linearRampToValueAtTime(Ds * Ks, Math.max(Ms, Bs - Hs / 1e3)), ys.gain.linearRampToValueAtTime(0, Bs);
      const es = [As];
      if (null !== as) {
        const Qs = ss.createBiquadFilter();
        Qs.type = "lowpass", Qs.frequency.value = as, es.push(Qs)
      }
      es.push(ys, Qs);
      for (let Ks = 1; Ks < es.length; Ks++) es[Ks - 1].connect(es[Ks]);
      return As.onended = () => {
        for (const ss of es.slice(0, -1)) ss.disconnect();
        ls()
      }, As.start(ws), As.stop(Bs), As
    }

    function Us(ss, Qs, fs, Ts, ws, Ks) {
      if (0 === Ts.length) return Ks(), () => {};
      const Us = Ds * fs.volume * ws,
        Hs = ss.createGain();
      Hs.connect(Qs);
      const as = ss.currentTime + ls,
        Bs = new Set;
      for (const Ds of Ts) {
        const Qs = vs(ss, Hs, fs, Ds, as + Ds.atMs / 1e3, Us * Ds.level, (() => {
          Bs.delete(Qs), 0 === Bs.size && (Hs.disconnect(), Ks())
        }));
        Bs.add(Qs)
      }
      return () => {
        const Qs = ss.currentTime;
        Hs.gain.setTargetAtTime(0, Qs, Fs);
        for (const ss of Bs) try {
          ss.stop(Qs + 5 * Fs)
        } catch {}
      }
    }

    function Hs(ss, Qs) {
      var fs;
      const Ds = Ts.Howler.ctx,
        Ks = Ts.Howler.masterGain;
      if (!Ds || !Ks || !ws.d.get("soundOnFromAd")) return () => {};
      const ls = Ts.Howler;
      return null === (fs = ls._autoResume) || void 0 === fs || fs.call(ls), Us(Ds, Ks, ss, Qs, ws.d.get("soundVolume"), (() => {
        var ss;
        null === (ss = ls._autoSuspend) || void 0 === ss || ss.call(ls)
      }))
    }
  },
  41217: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      closeClientGame: () => BQ,
      createDefaultClientPlugins: () => aQ
    });
    var Ts = fs(351);

    function ws() {
      let ss;
      return {
        onCreate(Qs) {
          ss = Qs
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Qs, fs, ws, Ds, Ks, ls) {
          var Fs, vs;
          if ("Iron Chest" !== ss.getMetaInfo(Ks).rootName) return;
          if (!ss.hasEffect(Qs, "Thief")) return;
          const Us = ss.getBlockData(fs, ws, Ds);
          return ss.getPlayerDbId(Qs) !== (null === Us || void 0 === Us || null === (Fs = Us.persisted) || void 0 === Fs || null === (vs = Fs.shared) || void 0 === vs ? void 0 : vs.ownerDbId) ? (ss.sendMessage(Qs, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Ts.J.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Ds = fs(3052),
      Ks = fs(1319);
    const ls = 8.4,
      Fs = 1e-4,
      vs = .15,
      Us = .04,
      Hs = [.12, .04, .12],
      as = 26,
      Bs = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        gH: 1,
        minLifeTime: Fs,
        maxLifeTime: Fs,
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
        blendMode: Ds.g.Standard
      },
      Os = {
        texture: "bubble",
        mipmaps: !1,
        gH: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: as,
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
        blendMode: Ds.g.Standard
      },
      As = [0, 0, 0],
      Ms = [0, 0, 0];

    function ys(ss) {
      const Qs = new Map;
      let fs = null;

      function Ts(ss) {
        var Qs, fs;
        null === (Qs = ss.bubbles) || void 0 === Qs || Qs.stop(), null === (fs = ss.fish) || void 0 === fs || fs.stop()
      }

      function ws(fs) {
        if (!fs.readDrawnPosition(ss, Ms)) {
          for (const ss of Qs.values()) {
            var Ts;
            null === (Ts = ss.bubbles) || void 0 === Ts || Ts.setEmitRate(0)
          }
          return
        }
        const ws = performance.now();
        for (const [ss, Ks] of Qs) {
          var Ds;
          if (null === (Ds = Ks.bubbles) || void 0 === Ds || Ds.setEmitRate(0), !fs.readDrawnPosition(ss, As)) continue;
          if (!((As[0] - Ms[0]) ** 2 + (As[1] - Ms[1]) ** 2 + (As[2] - Ms[2]) ** 2 < 900)) continue;
          const Qs = Math.max(0, Ks.biteAt - ws),
            Ts = Ks.approachDurationMs > 0 ? Math.min(1, 1 - Qs / Ks.approachDurationMs) : 1,
            Fs = (Ks.approachDurationMs - Qs) / 1e3,
            ys = Ks.phase + .25 * Math.sin(1.7 * Fs + Ks.phase),
            es = Math.min(Ks.approachDurationMs / 3e3 * 2.8, ls) * (1 - Ts) * (1 + .15 * Math.sin(2.1 * Fs + Ks.phase)),
            ns = Math.min(1, 4 * (1 - Ts)),
            Ns = (.45 * Math.sin(4.1 * Fs + Ks.phase) + .18 * Math.sin(9.7 * Fs + 2 * Ks.phase)) * ns,
            cs = As[0] + Math.cos(ys) * es - Math.sin(ys) * Ns,
            Gs = Math.ceil(Ks.surfaceY),
            Cs = As[2] + Math.sin(ys) * es + Math.cos(ys) * Ns,
            {
              fishAt: ks,
              bubblesAt: hs
            } = Ks;
          ks[0] = hs[0] = cs, ks[1] = Gs + vs, hs[1] = Gs + Us, ks[2] = hs[2] = Cs, Ks.fish ??= fs.createParticles(Bs, {
            pos: ks
          }), Ks.fish.moveTo(ks), Ks.fish.emit(1), Ks.bubbles ??= fs.createParticles(Os, {
            pos: hs,
            half: Hs
          }), Ks.bubbles.moveTo(hs), Ks.bubbles.setEmitRate(as + 32 * (.5 + .5 * Math.sin(9 * Fs + Ks.phase)) ** 4 + 13 * Ts)
        }
      }
      return {
        onCreate(ss) {
          fs = ss
        },
        onAfterRender() {
          fs && ws(fs)
        },
        onClose() {
          for (const ss of Qs.values()) Ts(ss);
          Qs.clear(), fs = null
        },
        onReceivedMessageFromServer(ss, fs) {
          if (ss !== Ks.A) return;
          const {
            hookId: ws,
            waiting: Ds
          } = fs;
          if (Ds) Qs.has(ws) || Qs.set(ws, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Ds.remainingMs,
            approachDurationMs: Ds.durationMs,
            surfaceY: Ds.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ss = Qs.get(ws);
            ss && Ts(ss), Qs.delete(ws)
          }
        }
      }
    }
    var es = fs(5980),
      ns = fs(5969);

    function Ns(ss) {
      let Qs, fs = null,
        Ts = null;
      const ws = () => {
        var ss;
        null === (ss = Ts) || void 0 === ss || ss(), Ts = null
      };
      return {
        onCreate(Ts) {
          Qs = Ts, fs = Qs.getClientOption(ss, "dialogue")
        },
        onAfterRender() {
          if (!Qs) return;
          const Ds = Qs.getClientOption(ss, "dialogue");
          if (Ds === fs) return;
          if (fs = Ds, ws(), !Ds || !1 === Ds.animateIn) return;
          const {
            plan: Ks,
            synth: ls
          } = (0, ns.g)(Ds);
          ls && (Ts = (0, es.d)(ls, Ks.blips))
        },
        onClose: ws
      }
    }
    var cs = fs(41224);
    const Gs = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Cs = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      ks = [0, 1, 2, 0, 2, 3];

    function hs(ss, Qs, fs) {
      var Ts;
      let [ws, Ds, Ks] = Qs;
      if (ss.hasPackModel("Furnace")) return null;
      const ls = ((null !== (Ts = ss.getMetaInfo(fs).rot) && void 0 !== Ts ? Ts : 1) - 1) * Math.PI / 2,
        Fs = Math.PI + ls,
        vs = Math.cos(Fs),
        Us = Math.sin(Fs),
        Hs = [];
      for (const [Os, As] of Gs) Hs.push(Os * vs, As, -Os * Us);
      const as = {
          positions: Hs,
          indices: ks,
          uvs: Cs
        },
        Bs = [ws + .5 + .51 * Math.sin(ls), Ds + .375, Ks + .5 + .51 * Math.cos(ls)];
      return ss.createGameMesh(as, {
        kind: "furnaceFire"
      }, Bs)
    }

    function Zs(ss) {
      return Math.floor(ss / 200) % 3
    }

    function Ls(ss, Qs, fs) {
      ss.setGameMesh(Qs, {
        uvOffset: [0, fs / 3]
      })
    }
    const ds = [.12, .025, .12],
      ts = [{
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
          blendMode: Ds.g.Standard,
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
          blendMode: Ds.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class rs {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ss, Qs) {
        const fs = ss.getBlockId(Qs[0], Qs[1], Qs[2]);
        if ("Furnace" !== ss.getMetaInfo(fs).rootName) return;
        const Ts = performance.now();
        let ws = this.smokes.find((ss => ss.pos[0] === Qs[0] && ss.pos[1] === Qs[1] && ss.pos[2] === Qs[2] && ss.hl === fs));
        if (ws || (ws = {
            pos: [Qs[0], Qs[1], Qs[2]],
            hl: fs,
            endMs: Ts,
            lastBurstMs: -1 / 0,
            pending: new Array(ts.length).fill(0),
            fire: hs(ss, Qs, fs)
          }, this.smokes.push(ws), null !== ws.fire && (Ls(ss, ws.fire, Zs(Ts)), this.shownFireFrame = -1)), ws.endMs = Ts + 6e3, this.smokes.length > 4) {
          const Qs = this.smokes.reduce(((ss, Qs) => Qs.endMs < ss.endMs ? Qs : ss));
          us(ss, Qs), this.smokes.splice(this.smokes.indexOf(Qs), 1)
        }
        Ts - ws.lastBurstMs >= 300 && (ws.lastBurstMs = Ts, ts.forEach(((ss, Qs) => {
          ws.pending[Qs] += ss.style.count
        })))
      }
      onAfterRender(ss, Qs) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const fs = performance.now();
        this.smokes = this.smokes.filter((Qs => {
          const [Ts, ws, Ds] = Qs.pos, Ks = fs < Qs.endMs && ss.getBlockId(Ts, ws, Ds) === Qs.hl;
          return Ks || us(ss, Qs), Ks
        }));
        const Ts = Zs(fs);
        if (Ts !== this.shownFireFrame) {
          this.shownFireFrame = Ts;
          for (const Qs of this.smokes) null !== Qs.fire && Ls(ss, Qs.fire, Ts)
        }
        if (!ss.particlesEnabled()) {
          for (const ss of this.smokes) ss.pending.fill(0);
          return
        }
        const ws = Math.min(Qs, 250) / 1e3;
        for (const Ds of this.smokes) {
          const [Qs, Ts, Ks] = Ds.pos;
          if (0 !== ss.getBlockId(Qs, Ts + 1, Ks)) {
            Ds.pending.fill(0);
            continue
          }
          const ls = (Ds.endMs - fs) / 6e3,
            Fs = this.centre;
          Fs[0] = Qs + .5, Fs[1] = Ts + 1.275, Fs[2] = Ks + .5, ts.forEach(((Qs, fs) => {
            Ds.pending[fs] += Qs.perSecond * ls * ws;
            const Ts = Math.floor(Ds.pending[fs]);
            Ts > 0 && this.emit(ss, fs, Fs, Ts) && (Ds.pending[fs] -= Ts)
          }))
        }
      }
      dispose(ss) {
        for (const fs of this.smokes) us(ss, fs);
        this.smokes = [];
        for (const fs of null !== (Qs = this.puffers) && void 0 !== Qs ? Qs : []) {
          var Qs;
          fs.dispose()
        }
        this.puffers = null
      }
      emit(ss, Qs, fs, Ts) {
        return this.puffers ??= ts.map((ss => {
          let {
            style: Qs,
            perSecond: fs
          } = ss;
          const Ts = (Qs.count / .3 + fs) * Qs.life[1];
          return new cs.g(Qs, Math.ceil(4 * Ts), ds)
        })), this.puffers[Qs].emit(ss, fs, this.renderFrame, Ts)
      }
    }

    function us(ss, Qs) {
      null !== Qs.fire && (ss.disposeGameMesh(Qs.fire), Qs.fire = null)
    }

    function Is() {
      let ss;
      const Qs = new rs;
      return {
        onCreate(Qs) {
          ss = Qs
        },
        onReceivedMessageFromServer(fs, Ts) {
          fs === Ks.C && Qs.start(ss, Ts)
        },
        onAfterRender(fs) {
          Qs.onAfterRender(ss, fs)
        },
        onClose() {
          Qs.dispose(ss)
        }
      }
    }
    var ps = fs(192),
      xs = fs(41205),
      qs = fs(41227),
      ms = fs(41231);
    class is {
      constructor(ss, Qs, fs) {
        this.api = ss, this.wearer = Qs, this.name = fs, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new ms.b, this.shown = !1, this.raised = 0
      }
      update(ss) {
        var Qs;
        const fs = (0, xs.k)(this.name);
        if (!fs) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === fs.model && this.madeFrom.scale === fs.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(fs.model, fs.scale), this.madeFrom = fs, !this.model)) return void this.raiseNametag(0);
        if (!(ss.drawn && !ss.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Ts = this.motion.step({
          dt: ss.dt,
          feet: ss.feet,
          heading: ss.heading,
          headTopY: ss.headTopY,
          tuning: fs,
          timeS: ss.timeS
        });
        this.model.setPose(Ts.pos, Ts.yaw + Math.PI), this.model.setClip(null !== (Qs = Ts.clip) && void 0 !== Qs ? Qs : null);
        const ws = Ts.seated ? fs : null;
        ws !== this.perchedWith && (this.perchedWith = ws, this.model.setPerch(ws && {
          MD: this.wearer,
          offset: ws.perchOffset,
          yaw: ws.yawOffset
        })), this.setShown(!0), this.raiseNametag(fs.nametagRaise)
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(ss) {
        ss !== this.raised && (this.raised = ss, this.api.setNametagOffset(this.wearer, ss))
      }
      freeModel() {
        var ss;
        null === (ss = this.model) || void 0 === ss || ss.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setShown(ss) {
        this.model && ss !== this.shown && (this.shown = ss, this.model.setVisible(ss))
      }
    }
    class Vs {
      constructor(ss, Qs) {
        this.api = ss, this.name = Qs, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(ss) {
        const Qs = (0, xs.i)(this.name);
        if (Qs !== this.madeFrom && this.stop(), !Qs) return;
        const fs = ss.ownFirstPerson ? Qs.ownInFirstPerson : ss.drawn;
        if (fs) {
          const {
            centre: fs
          } = this;
          if ((0, ms.i)(fs, ss.feet, Qs.offset, Math.sin(ss.heading), Math.cos(ss.heading)), this.particles) this.particles.moveTo(fs, this.half);
          else {
            const ss = (0, qs.c)(Qs);
            this.half = ss.half, this.particles = this.api.createParticles(ss.opts, {
              pos: fs,
              half: ss.half
            }), this.madeFrom = Qs, this.emitting = !0
          }
        }
        this.particles && fs !== this.emitting && (this.emitting = fs, this.particles.setEmitRate(fs ? Qs.particles.emitRate : 0))
      }
      stop() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const Es = .25,
      zs = 48,
      Ys = 4,
      gs = 24,
      bs = 12,
      Ws = .6,
      Xs = 1 / ps.i.playerEyeToHeightRatio;

    function Rs(ss, Qs, fs) {
      const Ts = ss.filter((ss => ss[Qs] <= zs));
      return Ts.sort(((ss, fs) => ss[Qs] - fs[Qs])), new Set(Ts.slice(0, fs).map((ss => ss.id)))
    }

    function Ps() {
      let ss;
      const Qs = new Map;
      let fs = 0,
        Ts = 0;
      const ws = [0, 0, 0],
        Ds = {
          feet: ws,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Ks(ss) {
        var Qs, fs;
        null === (Qs = ss.pet) || void 0 === Qs || Qs.dispose(), null === (fs = ss.aura) || void 0 === fs || fs.stop()
      }

      function ls(Qs, fs) {
        var Ts, Ks;
        const {
          id: ls
        } = Qs, Fs = ss.readDrawnPosition(ls, ws) ? ss.getDrawnHeading(ls) : null, vs = null === Fs ? null : ss.getDrawnEyeHeight(ls);
        if (null === Fs || null === vs) Ds.drawn = !1, Ds.ownFirstPerson = !1;
        else {
          const Qs = fs.cameraPosition;
          Ds.heading = Fs, Ds.headTopY = ws[1] + vs * Xs, Ds.drawn = ss.isAlive(ls) && ss.isEntityDrawn(ls), Ds.ownFirstPerson = ss.isLocalPlayer(ls) && ss.isAlive(ls) && Math.hypot(Qs[0] - ws[0], Qs[1] - ws[1] - vs, Qs[2] - ws[2]) < Ws
        }
        null === (Ts = Qs.pet) || void 0 === Ts || Ts.update(Ds), null === (Ks = Qs.aura) || void 0 === Ks || Ks.update(Ds)
      }
      return {
        onCreate(Qs) {
          ss = Qs
        },
        onAfterRender(Fs, vs) {
          const Us = Fs / 1e3;
          Ts += Us, fs -= Us, fs <= 0 && (fs = Es, function(fs) {
            const Ts = [];
            for (const Ks of ss.getPlayerIds()) {
              const Ds = ss.getPlayerCosmetics(Ks),
                ls = void 0 !== (null === Ds || void 0 === Ds ? void 0 : Ds.pet) && (0, xs.k)(Ds.pet) ? Ds.pet : null,
                Fs = void 0 !== (null === Ds || void 0 === Ds ? void 0 : Ds.aura) && (0, xs.i)(Ds.aura) ? Ds.aura : null;
              if (null === ls && null === Fs || !ss.readDrawnPosition(Ks, ws)) continue;
              const vs = Math.hypot(ws[0] - fs[0], ws[1] - fs[1], ws[2] - fs[2]),
                Us = Qs.get(Ks);
              Ts.push({
                id: Ks,
                pet: ls,
                aura: Fs,
                petDist: null === ls ? 1 / 0 : vs - (null !== Us && void 0 !== Us && Us.pet ? Ys : 0),
                auraDist: null === Fs ? 1 / 0 : vs - (null !== Us && void 0 !== Us && Us.aura ? Ys : 0)
              })
            }
            const Ds = Rs(Ts, "petDist", gs),
              ls = ss.particlesEnabled() ? Rs(Ts, "auraDist", bs) : new Set,
              Fs = new Set;
            for (const {
                id: ws,
                pet: Ks,
                aura: As
              }
              of Ts) {
              var vs, Us, Hs;
              const fs = null !== (vs = Qs.get(ws)) && void 0 !== vs ? vs : {
                  id: ws,
                  pet: null,
                  aura: null
                },
                Ts = Ds.has(ws) ? Ks : null,
                Ms = ls.has(ws) ? As : null;
              var as, Bs, Os;
              (null === (Us = fs.pet) || void 0 === Us ? void 0 : Us.name) !== Ts ? (null === (as = fs.pet) || void 0 === as || as.dispose(), fs.pet = null === Ts ? null : new is(ss, ws, Ts)) : null === (Bs = fs.pet) || void 0 === Bs || Bs.refreshNametag(), (null === (Hs = fs.aura) || void 0 === Hs ? void 0 : Hs.name) !== Ms && (null === (Os = fs.aura) || void 0 === Os || Os.stop(), fs.aura = null === Ms ? null : new Vs(ss, Ms)), (fs.pet || fs.aura) && (Qs.set(ws, fs), Fs.add(ws))
            }
            for (const [ss, ws] of Qs) Fs.has(ss) || (Ks(ws), Qs.delete(ss))
          }(vs.cameraPosition)), Ds.dt = Us, Ds.timeS = Ts;
          for (const ss of Qs.values()) ls(ss, vs)
        },
        onClose() {
          for (const ss of Qs.values()) Ks(ss);
          Qs.clear()
        }
      }
    }
    var os = fs(10099);
    const Ss = "skyblockLoot",
      sQ = "autoPickupClick";
    var QQ = fs(1820);

    function fQ(ss, Qs) {
      return [{
        timeFraction: 0,
        minColor: [255 * ss[0], 255 * ss[1], 255 * ss[2], 1],
        maxColor: [255 * Qs[0], 255 * Qs[1], 255 * Qs[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const TQ = [0, 0, 0],
      wQ = {
        texture: "glint",
        mipmaps: !1,
        gH: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: TQ,
        dir2: TQ,
        blendMode: Ds.g.OneOne
      },
      DQ = {
        ...wQ,
        colorGradients: fQ([1, .88, .38], [1, .65, .15])
      },
      KQ = {
        ...wQ,
        colorGradients: fQ([.55, .95, 1], [.9, 1, 1])
      },
      lQ = [.5, .5, .5],
      FQ = {
        texture: "glint",
        mipmaps: !1,
        gH: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: fQ([1, .12, .12], [1, .35, .2]),
        blendMode: Ds.g.OneOne
      };
    class vQ {
      constructor() {
        this.drops = new Map
      }
      GH(ss, Qs) {
        if ("overflowFlash" === Qs.kind) {
          const [fs, Ts, ws] = Qs.position, Ds = ss.createParticles(FQ, {
            pos: [fs, Ts, ws],
            half: lQ
          });
          return Ds.emit(18), void Ds.stop()
        }
        this.drops.has(Qs.itemId) || this.drops.set(Qs.itemId, {
          owner: Qs.owner,
          cosmetic: Qs.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      kH(ss) {
        if (0 === this.drops.size) return;
        const Qs = performance.now(),
          fs = ss.getCameraPosition();
        let Ts = 0;
        for (const Ds of this.drops.values()) null !== Ds.particles && Ts++;
        for (const [Ds, Ks] of this.drops) {
          const ls = ss.getPositionView(Ds);
          if (null === ls) {
            var ws;
            if (Ks.seen || Qs - Ks.markedAt > 5e3) null !== Ks.particles && Ts--, null === (ws = Ks.particles) || void 0 === ws || ws.stop(), this.drops.delete(Ds);
            continue
          }
          Ks.cosmetic || !ss.isLocalPlayer(Ks.owner) || Ks.pickupDelayCleared || (ss.clearPickupDelay(Ds), Ks.pickupDelayCleared = !0);
          const Fs = Ks.lastPosition,
            vs = Ks.seen && (ls[0] - Fs[0]) ** 2 + (ls[1] - Fs[1]) ** 2 + (ls[2] - Fs[2]) ** 2 > 4e-4,
            Us = (ls[0] - fs[0]) ** 2 + (ls[1] - fs[1]) ** 2 + (ls[2] - fs[2]) ** 2 < 2025;
          Ks.seen = !0, Fs[0] = ls[0], Fs[1] = ls[1], Fs[2] = ls[2], vs && (Ks.lastMovingAt = Qs), null !== Ks.particles && (!Us || Qs - Ks.lastMovingAt > 500) && (Ks.particles.stop(), Ks.particles = null, Ts--), vs && Us && null === Ks.particles && Ts < 32 && (Ks.particles = ss.createParticles(Ks.cosmetic ? KQ : DQ, {
            pos: ls
          }), Ts++), null !== Ks.particles && (Ks.particles.moveTo(ls), Ks.particles.setEmitRate(vs ? 12 : 0)), !vs && null === Ks.particles && Qs - Math.max(Ks.lastMovingAt, Ks.markedAt) > 2e3 && this.drops.delete(Ds)
        }
      }
      dispose() {
        for (const Qs of this.drops.values()) {
          var ss;
          null === (ss = Qs.particles) || void 0 === ss || ss.stop()
        }
        this.drops.clear()
      }
    }
    const UQ = new Set;

    function HQ() {
      let ss;
      const Qs = new vQ;
      return {
        onCreate(Qs) {
          ss = Qs
        },
        onReceivedMessageFromServer(fs, Ts) {
          if (fs === Ss) Qs.GH(ss, Ts);
          else if (fs === sQ) {
            const ss = Ts,
              Qs = `${ss.id}|${ss.value}`;
            UQ.has(Qs) || (UQ.add(Qs), (0, QQ.d)({
              id: ss.id,
              value: ss.value
            }))
          }
        },
        kH() {
          Qs.kH(ss)
        },
        onClose() {
          Qs.dispose()
        }
      }
    }

    function aQ(ss, Qs, fs, Ts) {
      return {
        cosmeticCompanions: Ps(),
        dialogue: Ns(Ts.localPlayerId),
        fishing: ys(Ts.localPlayerId),
        furnaceSmoke: Is(),
        ironChest: ws(),
        localBlockBroken: (0, os.b)(),
        magnetLoot: HQ()
      }
    }

    function BQ(ss, Qs) {
      for (const ws of [ss, ...null !== Qs && void 0 !== Qs ? Qs : []]) try {
        var fs;
        null === ws || void 0 === ws || null === (fs = ws.onClose) || void 0 === fs || fs.call(ws)
      } catch (Ts) {
        console.error("Error in client onClose callback", Ts)
      }
    }
  },
  10099: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    var Ts = fs(28);
    const ws = "localBlockBroken";

    function Ds() {
      return {
        onPlayerChangeBlock(ss, Qs, fs, Ds, Ks, ls) {
          "Air" === ls && Ts.k.oU(ws)
        }
      }
    }
  },
  41224: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts,
      g: () => Ds
    });
    const Ts = 1 / .6,
      ws = {
        kind: "smokePuff"
      };
    class Ds {
      constructor(ss, Qs, fs) {
        this.style = ss, this.gH = Qs, this.half = fs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Qs, fs) {
        let Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return fs !== this.lastFrame && (this.lastFrame = fs, this.particles || (this.particles = ss.createParticles(function(ss, Qs) {
          const [
            [fs, Ds, Ks],
            [ls, Fs, vs]
          ] = ss.colours;
          return {
            texture: ss.soft ? ws : "square_particle",
            gH: Qs,
            minLifeTime: ss.life[0] / Ts,
            maxLifeTime: ss.life[1] / Ts,
            minEmitPower: ss.power[0] * Ts,
            maxEmitPower: ss.power[1] * Ts,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ts * Ts, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [fs, Ds, Ks, ss.alpha],
              maxColor: [ls, Fs, vs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [fs, Ds, Ks, 0],
              maxColor: [ls, Fs, vs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.gH), {
          pos: Qs,
          half: this.half
        })), this.particles.moveTo(Qs, this.half), this.particles.emit(Ds), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  5971: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ts,
      j: () => Ds,
      n: () => Fs,
      r: () => Ks
    });
    const Ts = ["sine", "triangle", "square", "sawtooth"],
      ws = 55,
      Ds = {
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

    function Ks(ss) {
      return "string" !== typeof ss ? ss : Object.hasOwn(Ds, ss) ? Ds[ss] : null
    }

    function ls(ss, Qs, fs) {
      return Math.min(fs, Math.max(Qs, ss))
    }

    function Fs(ss) {
      const Qs = ls(ss.durationMs, 10, 500),
        fs = ls(ss.attackMs, 0, Qs),
        {
          intonation: ws
        } = ss;
      return {
        waveform: Ts.includes(ss.waveform) ? ss.waveform : "sine",
        pitchHz: ls(ss.pitchHz, 20, 4e3),
        glideSemitones: ls(ss.glideSemitones, -24, 24),
        durationMs: Qs,
        attackMs: fs,
        releaseMs: ls(ss.releaseMs, 0, Qs - fs),
        lowpassHz: null === ss.lowpassHz ? null : ls(ss.lowpassHz, 20, 2e4),
        volume: ls(ss.volume, 0, 2),
        intonation: {
          variationSemitones: ls(ws.variationSemitones, 0, 6),
          declineSemitones: ls(ws.declineSemitones, 0, 12),
          questionRiseSemitones: ls(ws.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ls(ws.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ls(ss.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);