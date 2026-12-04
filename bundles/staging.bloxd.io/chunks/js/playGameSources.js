export const id = 60;
export const ids = [60];
export const modules = {
  42933: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      e: () => Ys,
      f: () => as
    });
    const Ps = 6e3;

    function as(ss, Ms) {
      return [Math.floor(ss[0] / Ms) * Ms, Math.floor(ss[1] / Ms) * Ms, Math.floor(ss[2] / Ms) * Ms]
    }

    function Ys(ss) {
      const Ms = (null !== ss && void 0 !== ss ? ss : "").match(/-?\d+(?:\.\d+)?/g);
      return Ms && Ms.length >= 3 ? [Number(Ms[0]), Number(Ms[1]), Number(Ms[2])] : null
    }

    function bs(ss, Ms) {
      return ss === Ms ? String(ss) : `${ss}-${Ms}`
    }

    function gs(ss, Ms, qs, Ps) {
      const as = [];
      let Ys = new Map;
      for (let bs = ss[2]; bs < ss[2] + Ms; bs++) {
        const gs = new Map;
        let vs = ss[0];
        for (; vs < ss[0] + Ms;) {
          const as = Ps(vs, qs, bs);
          let Fs = vs;
          for (; Fs + 1 < ss[0] + Ms && Ps(Fs + 1, qs, bs) === as;) Fs++;
          if (null !== as) {
            const ss = `${vs} ${Fs} ${as}`,
              Ms = Ys.get(ss);
            Ms ? (Ms.z1 = bs, Ys.delete(ss), gs.set(ss, Ms)) : gs.set(ss, {
              x0: vs,
              x1: Fs,
              z0: bs,
              z1: bs,
              name: as
            })
          }
          vs = Fs + 1
        }
        as.push(...Ys.values()), Ys = gs
      }
      return as.push(...Ys.values()), as.sort(((ss, Ms) => ss.z0 - Ms.z0 || ss.x0 - Ms.x0)).map((ss => `x${bs(ss.x0,ss.x1)} z${bs(ss.z0,ss.z1)} ${ss.name}`))
    }

    function vs(ss, Ms, qs, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ps;
      const vs = [ss[0] + Ms - 1, ss[1] + Ms - 1, ss[2] + Ms - 1],
        Fs = null !== as && as.every(((Ms, qs) => Math.floor(Ms) >= ss[qs] && Math.floor(Ms) <= vs[qs])),
        zs = [`The chunk from ${ss.join(" ")} to ${vs.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== as && zs.push(`The player's feet are at ${as.map(Math.floor).join(" ")}, ${Fs?"in this chunk":"outside this chunk"}.`);
      const Xs = [];
      for (let Ps = ss[1]; Ps <= vs[1]; Ps++) {
        const as = gs(ss, Ms, Ps, qs).join("; "),
          Ys = Xs[Xs.length - 1];
        (null === Ys || void 0 === Ys ? void 0 : Ys.boxes) === as ? Ys.to = Ps : Xs.push({
          from: Ps,
          to: Ps,
          boxes: as
        })
      }
      const ds = Xs.filter((ss => "" !== ss.boxes));
      0 === ds.length && zs.push("It is all air.");
      let os = zs.join("\n").length;
      for (const Ps of ds) {
        const ss = `y${bs(Ps.from,Ps.to)}: ${Ps.boxes}`;
        if (os += ss.length + 1, os > Ys) {
          zs.push(`Cut short: the layers from y${Ps.from} up aren't shown, as there are too many blocks.`);
          break
        }
        zs.push(ss)
      }
      return zs.join("\n")
    }
  },
  10749: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(25);

    function as() {
      return !Ps.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39921: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => Ys,
      h: () => as
    });
    const Ps = [.25, .5, 1, 2, 4, 8, 16];

    function as(ss, Ms) {
      const qs = Ps;
      let as = qs.indexOf(ss);
      return -1 === as && (as = qs.findIndex((Ms => Ms >= ss)), -1 === as && (as = qs.length - 1)), "up" === Ms ? qs[Math.min(as + 1, qs.length - 1)] : qs[Math.max(as - 1, 0)]
    }

    function Ys(ss) {
      return ss <= Ps[0]
    }

    function bs(ss) {
      return ss >= Ps[Ps.length - 1]
    }
  },
  42175: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => bs
    });
    var Ps = qs(28);
    let as = !1;

    function Ys() {
      return as
    }

    function bs(ss) {
      as !== ss && (as = ss, Ps.l.ez("replayViewer|videoExportChanged"))
    }
  },
  39474: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => Ys
    });
    let Ps = !1;

    function as() {
      return Ps
    }

    function Ys(ss) {
      return Ps !== ss && (Ps = ss, !0)
    }
  },
  42133: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(28),
      as = qs(2402);

    function Ys(ss) {
      let {
        taskId: Ms,
        progress: qs
      } = ss;
      const Ps = as.d.get("_tasks");
      null !== Ps && void 0 !== Ps && Ps[Ms] && as.d.apply({
        _tasks: {
          ...Ps,
          [Ms]: {
            ...Ps[Ms],
            progress: qs
          }
        }
      })
    }
    Ps.l.subscribe("clientTaskProgress", (ss => {
      Ys(ss)
    }))
  },
  42903: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => os,
      f: () => Os,
      j: () => Fs,
      l: () => Xs,
      n: () => ds,
      q: () => vs,
      r: () => bs,
      t: () => zs,
      x: () => is
    });
    var Ps = qs(2402),
      as = qs(28),
      Ys = qs(2412);
    const bs = (0, Ys.p)((function() {
        var ss, Ms, qs, as;
        return {
          health: null !== (ss = Ps.d.get("_health")) && void 0 !== ss ? ss : null,
          maxHealth: null !== (Ms = Ps.d.get("_totalMaxHealth")) && void 0 !== Ms ? Ms : null,
          shield: null !== (qs = Ps.d.get("_shield")) && void 0 !== qs ? qs : null,
          maxShield: null !== (as = Ps.d.get("maxShield")) && void 0 !== as ? as : null
        }
      }), [], (0, Ys.l)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      gs = [{
        canFly: !1,
        flying: !1
      }, {
        canFly: !1,
        flying: !0
      }, {
        canFly: !0,
        flying: !1
      }, {
        canFly: !0,
        flying: !0
      }];

    function vs(ss, Ms) {
      return gs[(ss ? 2 : 0) + (Ms ? 1 : 0)]
    }
    const Fs = (0, Ys.p)((function() {
      var ss;
      return null !== (ss = Ps.d.get("_aura")) && void 0 !== ss ? ss : null
    }), [], (0, Ys.l)("_aura"));

    function zs(ss) {
      return {
        watch: Ms => (0, as.o)("shotPlayer", (qs => {
          let {
            playerId: Ps,
            damage: as,
            wasCrit: Ys,
            distance: bs
          } = qs;
          ss(Ps) && Ms({
            damage: as,
            wasCrit: Ys,
            distance: bs
          })
        }))
      }
    }

    function Xs(ss) {
      return (0, Ys.d)("chat", (Ms => {
        let {
          serverChatMsgId: qs,
          worldCodeLineId: Ps,
          content: as,
          chatterEId: Ys,
          chatterObjectsToReplay: bs
        } = Ms;
        return {
          serverChatMsgId: null !== qs && void 0 !== qs ? qs : null,
          worldCodeLineId: null !== Ps && void 0 !== Ps ? Ps : null,
          content: as,
          author: Ys ? ss(Ys) : null,
          hiddenFromReplay: !0 === bs
        }
      }))
    }
    const ds = (0, Ys.d)("chatRemoved");
    class os {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const qs = this.shown;
        return ss !== this.needed && (this.needed = ss, this.neededSince = Ms, null === ss && (this.shown = null)), this.shown !== this.needed && Ms - this.neededSince > 200 && (this.shown = this.needed), this.shown !== qs
      }
    }

    function Bs(ss) {
      return [{
        translationKey: `touchKeys:${ss}`
      }]
    }
    const Os = {
      open: Bs("open"),
      close: Bs("close"),
      milk: Bs("milk"),
      shear: Bs("shear"),
      tame: Bs("tame"),
      feed: Bs("feed"),
      ride: Bs("ride")
    };

    function is(ss) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ss
      }]
    }
  },
  38873: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      f: () => bs
    });
    var Ps = qs(5128);
    let as = null,
      Ys = null;

    function bs() {
      return Ys ??= qs.e(267).then((() => qs(38713))).then((ss => {
        let {
          ITEM_SPRITES: Ms,
          ITEM_SPRITES_WITHOUT_FILE: qs,
          ITEM_FILES_WITHOUT_SPRITE: Ys
        } = ss;
        as = function(ss, Ms, qs) {
          const as = new Set,
            Ys = (0, Ps.u)(Ms);
          let bs = 0;
          for (const [Ps, gs] of ss.entries()) Ps === Ys[bs] ? bs++ : as.add(gs);
          if ("" !== qs)
            for (const gs of qs.split(Ps.p)) as.add(gs);
          return as
        }(Ms.split(Ps.p), qs, Ys)
      }), (ss => {
        throw Ys = null, ss
      })), Ys
    }

    function gs(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = as) || void 0 === qs ? void 0 : qs.has(ss)) && void 0 !== Ms && Ms
    }
  },
  42919: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => Ys,
      g: () => as
    });
    const Ps = 128;

    function as(ss, Ms, qs, Ps) {
      const as = 2 * Ms - 1,
        Ys = 1 - 2 * qs,
        bs = ss(0) - as * ss(3),
        gs = ss(4) - as * ss(7),
        vs = ss(8) - as * ss(11),
        Fs = ss(1) - Ys * ss(3),
        zs = ss(5) - Ys * ss(7),
        Xs = ss(9) - Ys * ss(11);
      Ps[0] = gs * Xs - vs * zs, Ps[1] = vs * Fs - bs * Xs, Ps[2] = bs * zs - gs * Fs;
      const ds = Ps[0] * ss(3) + Ps[1] * ss(7) + Ps[2] * ss(11) < 0 ? -1 : 1,
        os = Math.hypot(Ps[0], Ps[1], Ps[2]) * ds;
      return Ps[0] /= os, Ps[1] /= os, Ps[2] /= os, Ps
    }

    function Ys(ss, Ms, qs, Ps, as, Ys) {
      const bs = [Math.floor(Ms[0]), Math.floor(Ms[1]), Math.floor(Ms[2])],
        gs = [0, 0, 0],
        vs = [1 / 0, 1 / 0, 1 / 0],
        Fs = [1 / 0, 1 / 0, 1 / 0];
      for (let ds = 0; ds < 3; ds++) gs[ds] = Math.sign(qs[ds]), 0 !== gs[ds] && (Fs[ds] = Math.abs(1 / qs[ds]), vs[ds] = (bs[ds] + (gs[ds] > 0 ? 1 : 0) - Ms[ds]) / qs[ds]);
      let zs = 0,
        Xs = Math.abs(qs[0]) > Math.abs(qs[1]) ? 0 : 1;
      for (Math.abs(qs[2]) > Math.abs(qs[Xs]) && (Xs = 2); zs <= Ps;) {
        if (ss(bs[0], bs[1], bs[2])) return as[0] = bs[0], as[1] = bs[1], as[2] = bs[2], Ys[0] = 0, Ys[1] = 0, Ys[2] = 0, Ys[Xs] = -gs[Xs], !0;
        Xs = vs[0] < vs[1] ? 0 : 1, vs[2] < vs[Xs] && (Xs = 2), zs = vs[Xs], bs[Xs] += gs[Xs], vs[Xs] += Fs[Xs]
      }
      return !1
    }
  },
  36273: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      i: () => os,
      k: () => zs,
      m: () => Xs,
      q: () => vs,
      r: () => Fs,
      u: () => gs
    });
    var Ps = qs(4321),
      as = qs(28);
    const Ys = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function bs() {
      return (0, Ps.r)("frame")
    }

    function gs(ss, Ms) {
      if (!bs()) return Ms();
      const qs = performance.now();
      try {
        return Ms()
      } finally {
        const Ms = performance.now() - qs;
        Ys[ss] += Ms, Ys.maxMs = Math.max(Ys.maxMs, Ms)
      }
    }

    function vs(ss) {
      bs() && (ss ? Ys.modelPageDraws++ : Ys.pageDraws++)
    }

    function Fs() {
      bs() && Ys.workerDraws++
    }

    function zs() {
      bs() && Ys.workerAskedMs < 0 && (Ys.workerAskedMs = performance.now())
    }

    function Xs() {
      bs() && Ys.workerStartedMs < 0 && (Ys.workerStartedMs = performance.now())
    }
    let ds = null;

    function os() {
      return ds
    }

    function Bs() {
      return {
        ...Ys
      }
    }
    as.l.subscribe("gameJoined", (() => {
      bs() && (Ys.maxMs = 0, ds = {
        atJoin: Bs(),
        joinedMs: performance.now()
      })
    }))
  },
  39354: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Hs,
      d: () => Ks,
      g: () => Qs,
      h: () => Zs,
      k: () => Ws
    });
    var Ps = qs(964),
      as = qs(90);
    const Ys = new(qs(38880).c)(new URL(qs.p + qs.u(3), qs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bs = qs(1191),
      gs = qs(2702),
      vs = qs(36273);
    const Fs = 1e4,
      zs = 3e4;
    let Xs = null,
      ds = null,
      os = null,
      Bs = !1,
      Os = 0;
    const is = new Map;
    let Ds = null;
    const ts = new Map,
      Gs = new Map;

    function Zs(ss) {
      const Ms = new Promise(((Ms, qs) => {
        const Ps = new Image;
        Ps.crossOrigin = "anonymous", Ps.fetchPriority = "high", Ps.onload = () => {
          Ms(Ps)
        }, Ps.onerror = () => {
          qs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, Ps.src = ss
      }));
      return (0, gs.h)(Ms)
    }

    function Us(ss) {
      var Ms, qs;
      Bs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Bs = !0, null === (Ms = Xs) || void 0 === Ms || Ms.terminate(), Xs = null, ds = null, ts.clear(), Gs.clear();
      for (const Ps of is.values()) Ps(null);
      is.clear(), null === (qs = Ds) || void 0 === qs || qs()
    }

    function Qs() {
      return null !== ds
    }

    function Ws() {
      return (0, vs.k)(), os ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Ps.e.ios_icon_worker_v1 && (0, as.isWebKit)()) return;
        try {
          Xs = await async function() {
            return await Ys.ready(), Ys.start()
          }()
        } catch (gs) {
          return void Us(`did not start (${String(gs)})`)
        }
        let ss = () => {};
        const Ms = new Promise((Ms => {
          ss = Ms
        }));
        Xs.onmessage = Ms => {
          let {
            data: qs
          } = Ms;
          if ("started" === qs.type) ds = Xs, (0, vs.m)(), ss();
          else if ("failed" === qs.type) Us(`failed a draw (${qs.message})`);
          else {
            var Ps;
            const ss = is.get(qs.id);
            ss && ((0, vs.r)(), ss(qs.url), is.delete(qs.id)), null === (Ps = Ds) || void 0 === Ps || Ps()
          }
        }, Xs.onerror = Ms => {
          Ms.preventDefault(), Us(`stopped (${Ms.message||"its script did not load or run"})`), ss()
        };
        const qs = `did not start in ${zs/1e3} s`;
        await (0, bs.l)(Ms, zs, qs).catch((() => {
          Us(qs)
        }))
      }(), os
    }

    function Es() {
      if (null !== Ds || 0 === is.size) return;
      const ss = new Promise((ss => {
          Ds = ss
        })),
        Ms = `did not answer in ${Fs/1e3} s`;
      (0, bs.l)(ss, Fs, Ms).then((() => {
        Ds = null, Es()
      }), (() => {
        Ds = null, Us(Ms)
      }))
    }

    function cs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Ms, qs)
    }

    function Ss(ss, Ms, qs, Ps) {
      let as = Ms.get(qs);
      return void 0 === as && (as = Ps().then((async Ms => {
        let {
          image: qs,
          request: Ps
        } = Ms;
        try {
          const Ms = await createImageBitmap(qs);
          cs(ss, Ps(Ms), [Ms])
        } catch (as) {
          Us(`could not take an image (${String(as)})`)
        }
      })), as.catch((() => {
        Ms.get(qs) === as && Ms.delete(qs)
      })), Ms.set(qs, as)), as
    }
    async function ps(ss, Ms) {
      Ws();
      const qs = ds;
      if (null === qs) return null;
      if (await ss(qs), ds !== qs) return null;
      const Ps = ++Os;
      return new Promise((ss => {
        is.set(Ps, ss), cs(qs, Ms(Ps)), Es()
      }))
    }

    function Hs(ss, Ms, qs) {
      return ps((Ms => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Ms) {
        return Ss(ss, ts, Ms, (async () => ({
          image: await Zs(Ms),
          request: ss => ({
            type: "texture",
            url: Ms,
            bitmap: ss
          })
        })))
      }(Ms, ss))))), (Ps => ({
        type: "draw",
        id: Ps,
        ...ss,
        size: Ms,
        outlineWidth: qs
      })))
    }

    function Ks(ss, Ms, qs, Ps) {
      return ps((qs => function(ss, Ms, qs) {
        return Ss(ss, Gs, Ms, (async () => {
          const {
            texture: ss,
            ...Ps
          } = await qs();
          return {
            image: await Zs(ss),
            request: ss => ({
              type: "model",
              name: Ms,
              bitmap: ss,
              geometry: Ps
            })
          }
        }))
      }(qs, ss, Ms)), (Ms => ({
        type: "drawModel",
        id: Ms,
        name: ss,
        size: qs,
        outlineWidth: Ps
      })))
    }
  },
  42896: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(2326);

    function as(ss, Ms, qs) {
      return (0, Ps.k)(ss, Ms) < qs
    }
  },
  41433: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      f: () => as
    });
    const Ps = 100;
    class as {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ss
      }
      read(ss, Ms, qs) {
        const Ps = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          as = Math.max(0, this.shown - Math.max(0, ss - Ps) / 1500);
        if (Ms) {
          ss - this.lastBreakingAt > 200 && (this.breakingSince = ss), this.lastBreakingAt = ss;
          const Ms = Math.min(1, Math.max(0, qs));
          this.shown = ss - this.breakingSince < this.settleMs ? Math.min(as, Ms) : Ms
        } else this.shown = as;
        return this.lastReadAt = ss, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10664: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(1514);

    function as(ss, Ms) {
      var qs, as;
      try {
        const qs = (0, Ps.b)();
        if ("function" === typeof qs) {
          const Ps = new qs(ss, Ms);
          if (Ps.type === ss) return Ps
        }
      } catch {}
      const Ys = document.createEvent("Event");
      return Ys.initEvent(ss, null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.bubbles) && void 0 !== qs && qs, null !== (as = null === Ms || void 0 === Ms ? void 0 : Ms.cancelable) && void 0 !== as && as), Ys
    }
  },
  39448: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      e: () => zs,
      h: () => os,
      l: () => Xs
    });
    var Ps = qs(450),
      as = qs(1065),
      Ys = qs(1075),
      bs = qs(36);
    const gs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      vs = "playSessionGameNameWithVariation",
      Fs = "wasMatchmakePlayer";

    function zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      (0, Ys.j)(ss, gs)
    }

    function Xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).setItem(Fs, !0)
    }

    function ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      return (0, Ys.b)(ss, gs)
    }

    function os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.l;
      const qs = (0, Ys.b)(Ms, gs),
        zs = function(ss) {
          const Ms = ss.getItem(vs);
          return "string" !== typeof Ms ? null : Ms
        }(Ms),
        Xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).getItem(Fs)
        }(Ms);
      let ds;
      return ds = null !== qs && null !== zs && (0, Ys.f)(Ms, gs) && function(ss, Ms, qs) {
          const as = (0, Ps.mc)(ss),
            Ys = (0, Ps.mc)(Ms),
            bs = (0, Ps.hc)(ss),
            gs = (0, Ps.hc)(Ms);
          return !(as !== Ys || !qs) || as === Ys && bs === gs
        }(zs, ss, Xs) ? qs : (0, as.f)(), (0, Ys.n)(Ms, gs, ds), Ms.setItem(vs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).removeItem(Fs)
        }(Ms), ds
    }
  },
  42128: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs
    });
    var Ps = qs(422),
      as = qs(105),
      Ys = qs(25),
      bs = qs(1644),
      gs = qs(1654),
      vs = qs(1855),
      Fs = qs(39448);

    function zs(ss) {
      let {
        Us: Ms,
        Qs: qs
      } = ss;
      const zs = null !== Ms && void 0 !== Ms ? Ms : (0, gs.e)().gameNameWithVariation;
      (0, Ps.G)(zs) && ((0, Fs.l)(), (0, bs.cb)((() => {
        console.log("Received matchmaking order from game server to game", Ms), (0, Ys.l)("inGameReplay"), (0, vs.navigatePreserveSearch)((0, as.e)(zs, null !== qs && void 0 !== qs ? qs : void 0))
      }), "video_start"))
    }
  },
  42307: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(28),
      as = qs(2348);

    function Ys(ss) {
      var Ms, qs;
      const Ys = (0, as.q)(null !== (Ms = null === (qs = as.z.toggleFreeCam) || void 0 === qs ? void 0 : qs[0]) && void 0 !== Ms ? Ms : null);
      Ps.l.ez("showBottomMessage", {
        message: `Free Camera ${ss?"Enabled":"Disabled"}${Ys?` - Press ${Ys} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42121: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      f: () => vs,
      g: () => Fs,
      k: () => Xs
    });
    var Ps = qs(2375),
      as = qs(28),
      Ys = qs(1666),
      bs = qs(1519);
    const gs = new Map;

    function vs(ss, Ms) {
      as.l.ez("newUiRequest", {
        id: ss,
        clientParameters: Ms
      }, !0)
    }

    function Fs(ss) {
      as.l.ez("removeUiRequest", ss, !0);
      const Ms = gs.get(ss);
      Ms && (Ms.tearDownNotification(), gs.delete(ss))
    }

    function zs() {
      as.l.ez("clearUiRequests");
      for (const ss of gs.values()) ss.tearDownNotification();
      gs.clear()
    }

    function Xs(ss, Ms, qs, as) {
      const vs = "string" === typeof Ms ? {
          translationKey: Ms
        } : Ms,
        Fs = Ys.NotificationProvider.showPromptPopup({
          title: vs.translationKey,
          textOpts: {
            title: (0, bs.h)(vs.params, Ps.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: qs,
          unlockPointerKey: "uiRequestPopup"
        });
      gs.set(ss, Fs), Fs.getResult().then((Ms => {
        gs.delete(ss), "notificationTornDown" !== Ms && as(Ms)
      }))
    }
  },
  42924: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Xs,
      f: () => ds
    });
    var Ps = qs(902),
      as = qs(42933);
    const Ys = 20;

    function bs(ss) {
      return ss.map(Math.floor).join(" ")
    }

    function gs(ss) {
      return null === ss.amount || 1 === ss.amount ? ss.name : `${ss.amount} ${ss.name}`
    }
    var vs = qs(42941),
      Fs = qs(2402),
      zs = qs(1654);

    function Xs(ss, Ms) {
      if (!ss) return vs.c;
      const qs = ss.playerFeet();
      if (!qs) return "The player isn't in the world yet, so no blocks can be seen.";
      const Ys = Ps.f.bX,
        bs = (0, as.f)(null !== Ms && void 0 !== Ms ? Ms : qs, Ys),
        gs = ss.chunkBlocks(bs);
      return gs ? (0, as.c)(bs, Ys, ((Ms, qs, Ps) => {
        const as = gs(Ms, qs, Ps);
        return 0 === as ? null : ss.blockName(as).split("|")[0]
      }), qs) : `The chunk from ${bs.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${qs.map(Math.floor).join(" ")}.`
    }

    function ds(ss) {
      var Ms, qs, Ps;
      if (!ss) return vs.e;
      const as = ss.playerFeet();
      if (!as) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Xs,
        heldSlot: ds
      } = ss.inventory();
      return function(ss) {
        const Ms = [];
        null !== ss.game && Ms.push(`Game: ${ss.game}.`);
        const qs = null === ss.health ? "" : `, health ${Math.round(ss.health)}${null===ss.maxHealth?"":` of ${Math.round(ss.maxHealth)}`}`;
        Ms.push(`The player (the creator) stands at ${bs(ss.position)}${qs}, ${ss.creative?"in":"not in"} creative mode.`);
        const Ps = ss.slots[ss.heldSlot];
        Ms.push(Ps ? `Holding (slot ${ss.heldSlot}): ${gs(Ps)}.` : `Holding nothing (slot ${ss.heldSlot} is empty).`);
        const as = ss.slots.flatMap(((ss, Ms) => ss ? [`slot ${Ms}: ${gs(ss)}`] : []));
        Ms.push(as.length > 0 ? `Inventory: ${as.join(", ")}.` : "Inventory: empty.");
        const vs = Ms => Math.hypot(Ms.position[0] - ss.position[0], Ms.position[1] - ss.position[1], Ms.position[2] - ss.position[2]),
          Fs = [...ss.nearby].sort(((ss, Ms) => vs(ss) - vs(Ms)));
        if (0 === Fs.length) Ms.push("No other players or mobs are near enough to see.");
        else {
          Ms.push("Near them, nearest first:");
          for (const ss of Fs.slice(0, Ys)) {
            const qs = "player" === ss.kind ? `player "${ss.name||"?"}"` : ss.name && ss.name !== ss.kind ? `${ss.kind} "${ss.name}"` : ss.kind,
              Ps = Math.round(vs(ss));
            Ms.push(`- ${qs} at ${bs(ss.position)}, ${Ps} block${1===Ps?"":"s"} away`)
          }
          Fs.length > Ys && Ms.push(`- and ${Fs.length-Ys} more further away`)
        }
        return ss.droppedItems > 0 && Ms.push(`${ss.droppedItems} dropped item${1===ss.droppedItems?" is":"s are"} on the ground nearby.`), Ms.join("\n")
      }({
        game: null !== (Ms = (0, zs.e)().gameNameWithVariation) && void 0 !== Ms ? Ms : null,
        position: as,
        health: null !== (qs = Fs.d.get("_health")) && void 0 !== qs ? qs : null,
        maxHealth: null !== (Ps = Fs.d.get("_totalMaxHealth")) && void 0 !== Ps ? Ps : null,
        creative: !0 === Fs.d.get("creative"),
        heldSlot: ds,
        slots: Xs,
        nearby: ss.nearby(),
        droppedItems: ss.droppedItems()
      })
    }
  },
  44238: (ss, Ms, qs) => {
    qs.d(Ms, {
      $: () => ks,
      D: () => Ls,
      F: () => xs,
      I: () => rs,
      L: () => ls,
      P: () => ns,
      R: () => Ts,
      V: () => Ks,
      X: () => hs,
      Z: () => es,
      c: () => Ns,
      g: () => fs,
      i: () => ps,
      l: () => us,
      o: () => Hs,
      r: () => Ss,
      v: () => As,
      z: () => Is
    });
    var Ps = qs(1740),
      as = qs(28),
      Ys = qs(1567),
      bs = qs(3785),
      gs = qs(6537),
      vs = qs(6501),
      Fs = qs(5268);
    let zs, Xs = !1,
      ds = !1,
      os = !1,
      Bs = !1;
    const Os = 1300,
      is = 3e3;
    let Ds = 0,
      ts = !1,
      Gs = !1,
      Zs = 0;
    const Us = 2;
    let Qs = !1,
      Ws = !1;
    const Es = new Set,
      cs = new Set;

    function Ss() {
      return Xs
    }

    function ps() {
      return Gs
    }

    function Hs() {
      return Ws
    }

    function Ks() {
      return (0, Ys.B)() && !Ws
    }

    function ns(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== Ws) {
        Ws = ss;
        for (const ss of [...cs]) ss(Ws);
        Ms && es()
      }
    }

    function Is(ss) {
      return cs.add(ss), () => {
        cs.delete(ss)
      }
    }

    function ks() {
      (0, gs.e)(bs.t.Menu, (0, Ys.B)() ? 0 : bs.t.Menu)
    }

    function xs() {
      Gs = !1, Zs = 0, ks(), es()
    }

    function Ls(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function Ts(ss) {
      ds = !1, ss !== Xs && (Xs = ss, Bs = !1, clearTimeout(zs), os = !Xs && Qs, Xs ? (ts = !1, Gs = !1, Zs = 0) : Ks() && !Qs && (Gs = !0), Qs = !1, Xs && !Ks() && ws(), ms(), os && es())
    }

    function ls(ss) {
      ss !== ts && (ts = ss, ss || es())
    }

    function As() {
      ds = !1, Bs || !0 !== (0, Fs.i)() || (Bs = !0, clearTimeout(zs), zs = setTimeout(Rs, Os))
    }

    function fs() {
      return (!ds || performance.now() - Ds > is) && (ds = (0, vs.Q)().lockPointer(), Ds = performance.now()), ds
    }

    function Rs() {
      ys() && Cs() && fs()
    }

    function ys() {
      return Ks() && !Xs && !ts && !(0, Ps.n)()
    }

    function Cs() {
      return os && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Fs.d)()
    }

    function es() {
      Ks() ? ys() && !Gs && Cs() && fs() : Xs && !Qs && ws()
    }

    function hs() {
      Gs ? (0, Fs.e)() ? Vs() : Zs = Us : es()
    }

    function Ns() {
      Zs > 0 && 0 === --Zs && Vs()
    }

    function us() {
      Zs = 0
    }

    function Vs() {
      ys() && !0 === (0, Fs.i)() && fs()
    }

    function ws() {
      Qs = !0, (0, vs.Q)().unlockPointer()
    }

    function rs() {
      ds = !1, os = !1, Bs = !1, clearTimeout(zs), ts = !1, Gs = !1, Zs = 0, Qs = !1;
      const ss = Xs;
      Xs = !1, ss && ms()
    }

    function ms() {
      for (const ss of [...Es]) ss(Xs);
      as.l.ez("pointerLockUpdate", Xs)
    }
  },
  44221: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      g: () => gs,
      k: () => Xs,
      m: () => Fs,
      p: () => bs,
      r: () => zs,
      s: () => vs
    });
    let Ps = null,
      as = null,
      Ys = null;

    function bs(ss) {
      Ps = ss
    }

    function gs() {
      return Ps
    }

    function vs(ss) {
      as = ss
    }

    function Fs() {
      return as
    }

    function zs(ss) {
      Ys = ss
    }

    function Xs() {
      return Ys
    }

    function ds() {
      var ss, Ms;
      return !0 === (null === (ss = as) || void 0 === ss || null === (Ms = ss.currentViewer) || void 0 === Ms ? void 0 : Ms.inPlayback)
    }
  },
  44345: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      attachPlayGameSources: () => rP,
      playGameSources: () => wP
    });
    var Ps = qs(2375),
      as = qs(44221),
      Ys = qs(6501),
      bs = qs(38999),
      gs = qs(44326),
      vs = qs(42903),
      Fs = qs(28),
      zs = qs(6512),
      Xs = qs(6510),
      ds = qs(44160),
      os = qs(44178),
      Bs = qs(44354),
      Os = qs(44171);
    (0, Os.j)(zs.$b.Chat, (ss => {
      if (ss.payloadKind !== Xs.Bc.Msgpack) return;
      const Ms = function(ss) {
        if (null === ss || "object" !== typeof ss || !("content" in ss)) return null;
        const {
          chatMsgId: Ms,
          worldCodeLineId: qs,
          content: Ps,
          chatterEId: as,
          chatterObjectsToReplay: Ys
        } = ss;
        return {
          serverChatMsgId: null !== Ms && void 0 !== Ms ? Ms : void 0,
          worldCodeLineId: null !== qs && void 0 !== qs ? qs : void 0,
          content: Ps,
          chatterEId: void 0 === as || null === as ? void 0 : String(as),
          chatterObjectsToReplay: Ys
        }
      }((0, ds.e)(ss.payload));
      null !== Ms && Fs.l.ez("chat", Ms, !0)
    })), (0, Os.j)(zs.$b.ChatRemoved, (ss => {
      if (ss.payloadKind === Xs.Bc.Msgpack) {
        const {
          chatMsgId: Ms
        } = (0, ds.e)(ss.payload);
        Fs.l.ez("chatRemoved", Ms, !0)
      }
    }));
    const is = {
        chatReceived: (0, vs.l)((function(ss) {
          var Ms, qs, Ps;
          return {
            id: ss,
            name: null !== (Ms = Bs.g.getName(ss)) && void 0 !== Ms ? Ms : null,
            local: (0, os.c)() === ss,
            profileEffect: null !== (qs = null === (Ps = (0, Bs.i)(ss)) || void 0 === Ps ? void 0 : Ps.profileEffect) && void 0 !== qs ? qs : null
          }
        })),
        chatRemoved: vs.n
      },
      Ds = {
        sendChatMessage(ss) {
          var Ms, qs;
          let {
            pz: Ps,
            channelName: as
          } = ss;
          return null !== (Ms = null === (qs = (0, bs.k)()) || void 0 === qs ? void 0 : qs.clientApi.sendChat(Ps, as)) && void 0 !== Ms && Ms
        }
      };
    var ts = qs(902),
      Gs = qs(2402),
      Zs = qs(44116),
      Us = qs(42896);
    const Qs = [0, 0, 0],
      Ws = {
        codeBlockClickable(ss) {
          var Ms;
          const qs = (0, bs.k)();
          if (null === qs || void 0 === qs || !qs.isSessionLive) return !1;
          const Ps = qs.api;
          if (0 !== (Zs.u.playerFlags(Ps.apiView, 0) & Zs.zd.Crouching)) return !1;
          const as = Ps.queries.directorEntity(Ps.localId) >= Zs.ob.BYTES ? Ps.memoryData(Ps.scratch(), Zs.ob.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === as) return !1;
          for (let Ys = 0; Ys < 3; Ys++) Qs[Ys] = Zs.ob.feet(as, 0, Ys);
          return Qs[1] += Zs.ob.eyeHeight(as, 0), (0, Us.e)(Qs, ss, null !== (Ms = Gs.d.get("blockReach")) && void 0 !== Ms ? Ms : ts.f.Ji)
        }
      },
      Es = {
        clickCodeBlock(ss) {
          var Ms;
          null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.clickCodeBlock(ss)
        }
      };
    var cs = qs(44135),
      Ss = qs(44363),
      ps = qs(782),
      Hs = qs(42138),
      Ks = qs(6492),
      ns = qs(44153),
      Is = qs(44132),
      ks = qs(44156);

    function xs(ss) {
      if (null === ss) return null;
      const Ms = [];
      for (const qs of ss) {
        const ss = Object.keys(qs)[0];
        if ("Ss" === ss) {
          const {
            str: ss,
            style: Ps,
            clickableUrl: as
          } = qs.Ss, Ys = Object.keys(ss)[0], bs = ss[Ys];
          "string" !== Ys && "styledEntityName" !== Ys && "styledTranslatedText" !== Ys || Ms.push({
            str: bs,
            style: Ps,
            clickableUrl: as
          })
        } else Ms.push(qs[ss])
      }
      return Ms
    }
    const Ls = {
      screenPos(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = (0, bs.k)()) || void 0 === qs ? void 0 : qs.renderFrame.projectWorldPosToScreenPos(ss)) && void 0 !== Ms ? Ms : {
          x: 0,
          y: 0
        }
      }
    };
    let Ts = !1;

    function ls() {
      Ts || (Ts = !0, (0, Os.j)(zs.$b.ProgressBarUpdate, (ss => {
        const Ms = (0, ks.g)(ss);
        (0, ks.d)(Ms) && Fs.l.ez("progressBarUpdate", Ms, !0)
      })), (0, Os.j)(ns.z, (ss => {
        const Ms = (0, ks.f)(ns.z, ss);
        Ms && Fs.l.ez("middleScreenBarInitiate", {
          duration: Ms.qY,
          PY: Ms.PY,
          horizBarRemOffset: Ms.aY
        }, !0)
      })), (0, Os.j)(zs.$b.RemoveMiddleScreenBar, (() => {
        Fs.l.ez("middleScreenBarRemove")
      })), (0, Os.j)(ns.$, (ss => {
        const Ms = (0, ks.f)(ns.$, ss);
        if (Ms) {
          var qs;
          const ss = Ms.ta ? null === (qs = (0, bs.k)()) || void 0 === qs ? void 0 : qs.renderFrame.projectDirectionToScreenPos(Ms.ta) : void 0;
          Fs.l.ez("sendHitmarker", {
            Da: Ms.Da,
            screenPos: ss
          }, !0)
        }
      })), (0, Os.j)(ns.gb, (ss => {
        const Ms = (0, ks.f)(ns.gb, ss);
        if (Ms) {
          const {
            id: ss,
            position: qs,
            style: Ps,
            Mq: as,
            Pq: Ys
          } = Ms;
          Fs.l.ez("setDirectionArrow", {
            id: ss,
            position: qs,
            style: Ps,
            text: xs(as),
            Pq: Ys
          }, !0)
        }
      })), (0, Os.j)(ns.h, (ss => {
        const Ms = (0, ks.f)(ns.h, ss);
        Ms && Fs.l.ez("clearDirectionArrow", {
          id: Ms.id
        }, !0)
      })), (0, Os.j)(ns.r, (ss => {
        const Ms = (0, ks.f)(ns.r, ss);
        Ms && Fs.l.ez("flyingMiddleMessage", {
          content: xs(Ms.cs),
          Hs: Ms.Hs,
          Ks: Ms.Ks
        }, !0)
      })), (0, Os.j)(zs.$b.WorldVariation, (ss => {
        const Ms = (0, ks.g)(ss);
        if ("string" === typeof Ms) {
          const ss = Ms === ps.i ? null : {
            message: `Currently loaded as variation: ${Ms}`,
            type: "Warning"
          };
          Fs.l.ez("showPermanentBottomMessage", ss, !0)
        }
      })), (0, Os.j)(ns.J, (ss => {
        const Ms = (0, ks.f)(ns.J, ss);
        Ms && function(ss, Ms) {
          const {
            type: qs,
            params: Ps
          } = (0, Hs.e)(Ms), as = {
            ...Ps
          };
          for (const Ys of Hs.c) as[Ys] && (as[Ys] = xs(as[Ys]));
          Ks.d.queueQTE(ss, qs, as).getResult().then((Ms => {
            var qs;
            "boolean" === typeof Ms && (null === (qs = (0, bs.k)()) || void 0 === qs || qs.send(Is.b.QteResponse, {
              qteId: ss,
              qteResponse: Ms
            }))
          }))
        }(Ms.id, Ms.oq)
      })), (0, Os.j)(ns.V, (ss => {
        const Ms = (0, ks.f)(ns.V, ss);
        "number" === typeof Ms && Ks.d.cancelQTE(Ms)
      })), (0, Os.e)((() => {
        Ks.d.reset()
      })), (0, Os.h)((() => {
        Ks.d.reset()
      })), (0, Os.j)(zs.$b.EditItemCraftingRecipes, (ss => {
        const Ms = (0, ks.g)(ss);
        (0, ks.d)(Ms) && Fs.l.ez("craftingRecipesEdited", {
          itemName: Ms.craftingRecipeItemName,
          recipesForItem: Ms.recipesForItem
        })
      })), (0, Os.j)(ns.U, (ss => {
        const Ms = (0, ks.f)(ns.U, ss);
        Ms && Fs.l.ez("craftingRecipesEdited", {
          itemName: Ms.ea,
          recipesForItem: []
        })
      })))
    }
    var As = qs(25);
    const fs = [{
      allowed: !1,
      movesFly: !1
    }, {
      allowed: !1,
      movesFly: !0
    }, {
      allowed: !0,
      movesFly: !1
    }, {
      allowed: !0,
      movesFly: !0
    }];

    function Rs(ss) {
      return Zs.u.playerFlags(ss.api.apiView, 0)
    }
    const ys = {
        freeCamera: (0, os.b)((ss => () => {
          const Ms = ss.isSessionLive && 0 !== (Rs(ss) & Zs.zd.FreeCamMoves),
            qs = ss.freeCameraAllowed() && null === As.d.get("scriptedCameraFacing");
          return fs[(qs ? 2 : 0) + (Ms ? 1 : 0)]
        }), fs[0], (ss => (0, Ys.z)(ss)))
      },
      Cs = {
        setFreeCameraMovesFly: ss => {
          var Ms;
          null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.setFreeCameraMovesFly(ss)
        }
      },
      es = {
        freeCameraPos: () => {
          const ss = (0, bs.k)();
          return null !== ss && void 0 !== ss && ss.isSessionLive && ss.renderFrame.hasView && 0 !== (Rs(ss) & Zs.zd.FreeCam) ? ss.renderFrame.cameraPosition : null
        }
      };
    var hs = qs(42307);
    let Ns = !1,
      us = !1;

    function Vs() {
      const ss = (0, bs.k)();
      if (null === ss || void 0 === ss || !ss.isSessionLive) return void(Ns = !1);
      const Ms = 0 !== (Zs.u.playerFlags(ss.api.apiView, 0) & Zs.zd.FreeCam);
      Ms !== Ns && (Ns = Ms, (0, hs.d)(Ms))
    }
    var ws = qs(450),
      rs = qs(40005),
      ms = qs(2412);
    var sM = qs(41433),
      MM = qs(44365),
      qM = qs(44176);
    const PM = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let aM = "off";

    function YM(ss) {
      var Ms;
      return null === ss ? null : {
        label: null !== (Ms = (0, MM.c)(ss, "interactionPrompt")) && void 0 !== Ms ? Ms : null
      }
    }
    const bM = new Map([
      [Zs.lc.Open, {
        label: vs.f.open
      }],
      [Zs.lc.Close, {
        label: vs.f.close
      }],
      [Zs.lc.Milk, {
        label: vs.f.milk
      }],
      [Zs.lc.Shear, {
        label: vs.f.shear
      }],
      [Zs.lc.Tame, {
        label: vs.f.tame
      }],
      [Zs.lc.Feed, {
        label: vs.f.feed
      }],
      [Zs.lc.Ride, {
        label: vs.f.ride
      }]
    ]);
    class gM {
      constructor() {
        this.target = PM, this.Jz = Zs.Qc, this.optionName = null, this.pickaxe = new vs.b
      }
      read(ss) {
        var Ms;
        const qs = Zs.u.targetBlockId(ss.api.apiView, 0);
        qs !== this.Jz && (this.Jz = qs, this.optionName = qs === Zs.Qc ? null : `${ss.tables.getMetaInfo(qs).rootName}CrosshairText`);
        const Ps = null === this.optionName ? null : null !== (Ms = ss.tables.getClientOption(this.optionName)) && void 0 !== Ms ? Ms : null;
        this.pickaxe.update(function(ss, Ms) {
          var qs, Ps, as;
          if (0 === (Zs.u.playerFlags(ss.api.apiView, 0) & Zs.zd.Breaking) || Ms === Zs.Qc || 0 === Ms) return null;
          const {
            tables: Ys
          } = ss;
          if (!0 === Ys.getClientOption("creative")) return null;
          const bs = Ys.nameOfId(Ms),
            gs = null === (qs = ss.items.fb()) || void 0 === qs ? void 0 : qs.name,
            vs = null !== (Ps = Ys.getItemStat(bs, "harvestLevel")) && void 0 !== Ps ? Ps : 0;
          return (0, ws.$c)({
            blockHarvestType: Ys.getDefaultItemStat(bs, "harvestType"),
            blockHarvestLevel: Ys.getDefaultItemStat(bs, "harvestLevel"),
            harvestLevel: vs,
            heldToolType: void 0 === gs ? void 0 : Ys.getDefaultItemStat(gs, "harvests"),
            heldToolLevel: void 0 === gs ? void 0 : Ys.getDefaultItemStat(gs, "level")
          }) && null !== (as = rs.q[vs]) && void 0 !== as ? as : null
        }(ss, qs)), ss.watchPromptPick(aM);
        const as = "touch" === aM ? function(ss) {
          var Ms;
          const qs = ss.interactLabel;
          return qs === Zs.lc.Entity ? YM(ss.promptEntity) : qs === Zs.lc.TameWith ? {
            label: (0, vs.x)(ss.tables.nameOfId(ss.interactIcon))
          } : null !== (Ms = bM.get(qs)) && void 0 !== Ms ? Ms : null
        }(ss) : YM(ss.promptEntity);
        return this.target = (0, ms.q)(this.target, {
          interactPrompt: as,
          blockText: Ps,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let vM = null;
    const FM = {
        current: () => {
          var ss, Ms;
          return null !== (ss = null === (Ms = vM) || void 0 === Ms ? void 0 : Ms.target) && void 0 !== ss ? ss : PM
        },
        watch: ss => {
          const Ms = new gM;
          vM = Ms;
          const qs = (0, os.d)((qs => {
            let Ps = Ms.read(qs);
            ss(Ps);
            const as = (0, Ys.D)((() => {
              const as = Ms.read(qs);
              as !== Ps && (Ps = as, ss(as))
            }));
            return () => {
              as(), qs.watchPromptPick("off")
            }
          }));
          return () => {
            qs(), vM === Ms && (vM = null)
          }
        }
      },
      zM = new sM.f(sM.c);
    const XM = {
        health: vs.r,
        aura: vs.j,
        hotbar: qM.d.states.hotbar,
        heldItemAim: qM.d.states.heldItemAim,
        crouching: (0, os.b)((ss => function(ss) {
          const Ms = () => 0 !== (Zs.u.playerFlags(ss.apiView, 0) & Zs.zd.Crouching);
          return {
            current: Ms,
            watch(ss) {
              let qs = Ms();
              return (0, Ys.z)((() => {
                const Ps = Ms();
                Ps !== qs && (qs = Ps, ss(Ps))
              }))
            }
          }
        }(ss.api).current), !1, (ss => (0, Ys.z)(ss))),
        flight: (0, os.b)((ss => () => function(ss) {
          const Ms = Zs.u.playerFlags(ss.apiView, 0);
          return (0, vs.q)(0 !== (Ms & Zs.zd.CanFly), 0 !== (Ms & Zs.zd.Flying))
        }(ss.api)), (0, vs.q)(!1, !1), (ss => (0, Ys.z)(ss))),
        gliderBoostFuel: (0, os.b)((ss => () => Zs.u.gliderBoostFuel(ss.api.apiView, 0)), 0, (ss => (0, Ys.z)(ss))),
        crosshairTarget: FM
      },
      dM = {
        hotbarSlotRequested: qM.d.events.hotbarSlotRequested,
        hotbarScrolled: qM.d.events.hotbarScrolled,
        numberKeyPressed: qM.d.events.numberKeyPressed,
        shotDamageToShow: (0, vs.t)((ss => !0 === (0, MM.c)(ss, "showDamageAmounts")))
      },
      oM = {
        selectHotbarSlot: qM.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ss => {
          aM = ss
        }
      },
      BM = {
        momentumFrac: function() {
          var ss, Ms, qs;
          const Ps = (0, bs.k)(),
            as = null === Ps || void 0 === Ps || null === (ss = Ps.items.fb()) || void 0 === ss || null === (Ms = ss.attributes) || void 0 === Ms || null === (qs = Ms.customAttributes) || void 0 === qs ? void 0 : qs.enchantments;
          if (null === Ps || null === as || void 0 === as || !as.Momentum) return zM.reset(), 0;
          const Ys = Ps.api.apiView,
            gs = 0 !== (Zs.u.playerFlags(Ys, 0) & Zs.zd.Breaking);
          return zM.read(performance.now(), gs, Zs.u.momentumFrac(Ys, 0))
        }
      };
    var OM = qs(44125);
    const JM = {
      lobbyManage(ss) {
        var Ms;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.LobbyManage, ss)
      }
    };
    var iM = qs(789),
      DM = qs(39474),
      tM = qs(10749),
      GM = qs(1985),
      ZM = qs(3785),
      UM = qs(6520);
    let QM = !1;

    function WM(ss) {
      QM = ss
    }

    function EM() {
      "inGame" !== As.d.get("gameState") || (0, GM.s)() || Fs.l.ez("ctrlCrouchWithoutFullscreen")
    }
    let cM = !1;
    const SM = {
        OpenEmoteWheel: () => {
          WM(!0), cM = !0, queueMicrotask((() => {
            cM && (cM = !1, Fs.l.ez("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Fs.l.ez("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, DM.e)() || Fs.l.ez("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, DM.e)() || Fs.l.ez("XKeyPressed")
        },
        CtrlCrouch: EM,
        "primary-fire": () => {
          Fs.l.ez("mouseState", {
            Iz: iM.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Fs.l.ez("mouseState", {
            Iz: iM.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Fs.l.ez("mouseState", {
            Iz: iM.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      pM = {
        OpenEmoteWheel: () => {
          WM(!1), cM ? (cM = !1, (0, tM.b)() || Fs.l.ez("requestEmoteWheelHoldOpen")) : Fs.l.ez("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: EM,
        "primary-fire": () => {
          Fs.l.ez("mouseState", {
            Iz: iM.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Fs.l.ez("mouseState", {
            Iz: iM.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Fs.l.ez("mouseState", {
            Iz: iM.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let HM = !1;

    function KM() {
      HM || (HM = !0, (0, UM.j)((ss => {
        if ((0, as.c)()) return;
        const Ms = (0, UM.f)(ss) ? "primary-fire" : ss.action;
        var qs;
        if (ss.down) {
          if (0 === (ss.flags & ZM.b.Synthetic)) {
            var Ps;
            null === (Ps = SM[Ms]) || void 0 === Ps || Ps.call(SM)
          }
        } else null === (qs = pM[Ms]) || void 0 === qs || qs.call(pM)
      })))
    }
    var nM = qs(436),
      IM = qs(90),
      kM = qs(3850),
      xM = qs(36),
      LM = qs(44238),
      TM = qs(1654),
      lM = qs(3811);
    let AM = !1;
    const fM = {
      sendCodeCollab(ss) {
        var Ms;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.CodeCollab, (0, Is.r)(ss), (0, lM.c)(ss))
      }
    };
    var RM = qs(42199),
      yM = qs(10664);
    let CM = null,
      eM = !1,
      hM = null;

    function NM() {
      return "inGame" === As.d.get("gameState") && !(0, DM.e)()
    }
    const uM = {
        OpenInventory: ss => {
          (0, GM.T)(ss, "inventory", (0, OM.i)())
        },
        OpenShop: ss => {
          CM && NM() && (0, GM.P)(ss, nM.q.SHOP, !CM.shopIsEmpty(Gs.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ss => {
          var Ms, qs;
          NM() && (0, GM.W)(ss, (0, RM.b)({
            lobbyLeaderboardInfo: Gs.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Gs.d.get("lobbyManage")
          }), null !== (Ms = null === (qs = CM) || void 0 === qs ? void 0 : qs.getClientGameLeaderboardKey()) && void 0 !== Ms ? Ms : null)
        },
        OpenTasksAndLeaderboard: ss => {
          var Ms;
          const qs = null === (Ms = CM) || void 0 === Ms ? void 0 : Ms.getClientGameMapKey();
          qs ? (0, GM._)(ss, !0, qs) : (0, GM.T)(ss, "retentionFeatures", !(!Gs.d.get("_tasks") && !Gs.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: kM.c,
        OpenCodeEditor: ss => {
          NM() && function(ss) {
            const Ms = (0, bs.k)(),
              qs = null !== Ms && void 0 !== Ms && Ms.isSessionLive ? Ms.api : null,
              Ps = qs ? qs.wG(qs.localId) : null;
            (0, GM._)(ss, null !== Ps && (0, lM.b)((0, TM.e)()), (() => {
              (0, lM.e)(Ps, "key")
            }))
          }(ss)
        },
        HideUi: () => {
          Fs.l.ez("showUi", !1)
        }
      },
      VM = {
        HideUi: () => {
          Fs.l.ez("showUi", !0)
        }
      };

    function wM() {
      eM || (eM = !0, qs.e(183).then((() => qs(67238))).then((ss => {
        CM = ss
      }), (ss => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ss)
      })), (0, LM.D)((ss => {
        ss || !(0, LM.i)() || (0, IM.isMobile)() || !xM.h.getItem("disableFullscreen") || (0, GM.p)() || As.d.set({
          openEverythingMenuName: nM.q.SETTINGS
        })
      })), (0, UM.j)((ss => {
        let {
          action: Ms,
          down: qs,
          press: Ps
        } = ss;
        var Ys, bs;
        (0, as.c)() || (qs ? null === (Ys = uM[Ms]) || void 0 === Ys || Ys.call(uM, function(ss) {
          var Ms;
          if (0 === ss || (null === (Ms = hM) || void 0 === Ms ? void 0 : Ms.press) !== ss) {
            const Ms = {
              press: ss,
              event: (0, yM.b)("inputAction")
            };
            hM = Ms, queueMicrotask((() => {
              hM === Ms && (hM = null)
            }))
          }
          return hM.event
        }(Ps)) : null === (bs = VM[Ms]) || void 0 === bs || bs.call(VM))
      })))
    }
    var rM = qs(42133),
      jM = qs(42128),
      mM = qs(42121);
    const sq = {
      completeTask(ss) {
        var Ms;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.CompleteTask, (0, Is.s)(ss))
      },
      setServerCookie(ss) {
        var Ms;
        let {
          key: qs,
          value: Ps
        } = ss;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.GeneralCookieSet, (0, Is.z)({
          Tz: qs,
          lz: Ps
        }))
      },
      achievementRequest(ss) {
        var Ms;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.AchievementRequest, (0, Is.e)(JSON.stringify(ss)))
      },
      answerUiRequest(ss) {
        var Ms;
        let {
          id: qs,
          ug: Ps
        } = ss;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.UiRequestResp, (0, Is.X)({
          mg: qs,
          sv: Ps,
          Mv: 5
        }))
      },
      chooseRewardedAd(ss) {
        var Ms;
        let {
          id: qs,
          ug: Ps
        } = ss;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.UiRequestResponded, (0, Is.T)({
          id: qs,
          ug: Ps
        }))
      },
      requestLeaderboard(ss) {
        var Ms;
        let {
          category: qs,
          timeframe: Ps,
          seeTop: as
        } = ss;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.LeaderboardRequest, {
          category: qs,
          timeframe: Ps,
          seeTop: as
        })
      }
    };
    let Mq = !1;
    const qq = ts.f.oi / 2,
      Pq = [qq, -qq, -qq, -qq, qq, qq, -qq, qq],
      aq = [0, 0, 0];

    function Yq(ss, Ms, qs) {
      for (let Ps = 0; Ps < ss.length; Ps += 2)
        if (ss[Ps] === Ms && ss[Ps + 1] === qs) return !0;
      return !1
    }
    const bq = {
      blocksStandingOn: function() {
        const ss = (0, bs.k)();
        if (null === ss) return [];
        const {
          api: Ms,
          chunks: qs,
          tables: Ps
        } = ss;
        if (!Ms.readPosition(Ms.localId, aq)) return [];
        const [as, Ys, gs] = aq, vs = Math.ceil(Ys) - 1, Fs = [], zs = [];
        for (let bs = 0; bs < Pq.length; bs += 2) {
          const ss = as + Pq[bs],
            Ms = gs + Pq[bs + 1];
          if (Number.isInteger(ss) || Number.isInteger(Ms)) continue;
          const Ys = Math.floor(ss),
            Xs = Math.floor(Ms);
          if (Yq(zs, Ys, Xs)) continue;
          const ds = qs.Jz(Ys, vs, Xs);
          Ps.isSolidBlockId(ds) && (zs.push(Ys, Xs), Fs.push(Ps.nameOfId(ds)))
        }
        return Fs
      },
      dropAhead: function() {
        const ss = (0, bs.k)();
        return null !== ss && 0 !== (Zs.u.playerFlags(ss.api.apiView, 0) & Zs.zd.DropAhead)
      }
    };
    var gq = qs(39921),
      vq = qs(42175),
      Fq = qs(36589),
      zq = qs(1666),
      Xq = qs(44185);
    const dq = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      oq = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Bq() {
      const ss = new Set;
      return {
        add: Ms => (ss.add(Ms), () => {
          ss.delete(Ms)
        }),
        fire() {
          for (const Ms of ss) Ms()
        }
      }
    }
    const Oq = Object.freeze([]);

    function Jq(ss, Ms) {
      let qs, {
        rereads: Ps,
        followLocalId: as
      } = Ms;
      const bs = () => (qs = (0, ms.q)(qs, ss()), qs);
      return {
        current: bs,
        watch(ss) {
          const Ms = (0, Bs.d)((Ms => {
            Ps(Ms) && ss(bs())
          }));
          if (!as) return Ms;
          let qs = (0, os.c)();
          const gs = (0, Ys.D)((() => {
            const Ms = (0, os.c)();
            Ms !== qs && (qs = Ms, ss(bs()))
          }));
          return () => {
            Ms(), gs()
          }
        }
      }
    }
    const iq = {
        players: Jq((function() {
          const ss = Bs.g.ids(),
            Ms = {};
          for (const Ys of ss) {
            var qs, Ps, as;
            Ms[Ys] = {
              name: null !== (qs = Bs.g.getName(Ys)) && void 0 !== qs ? qs : null,
              ranks: null !== (Ps = Bs.g.getSetting(Ys, "ranks")) && void 0 !== Ps ? Ps : Oq,
              cosmetics: null !== (as = (0, Bs.i)(Ys)) && void 0 !== as ? as : null
            }
          }
          return {
            ids: ss,
            byId: Ms,
            localId: (0, os.c)()
          }
        }), {
          rereads: ss => "roster" !== ss.kind || ss.members || ss.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Jq((function() {
          const ss = {};
          for (const as of Bs.g.ids()) {
            var Ms, qs, Ps;
            ss[as] = {
              colour: null !== (Ms = Bs.g.getSetting(as, "colorInLobbyLeaderboard")) && void 0 !== Ms ? Ms : null,
              values: null !== (qs = Bs.g.getSetting(as, "lobbyLeaderboardValues")) && void 0 !== qs ? qs : null,
              tags: null !== (Ps = Bs.g.getSetting(as, "lobbyLeaderboardTags")) && void 0 !== Ps ? Ps : null
            }
          }
          return ss
        }), {
          rereads: function(ss) {
            if ("roster" !== ss.kind) return "reset" === ss.kind;
            const {
              members: Ms,
              settings: qs
            } = ss;
            return Ms || qs.has("colorInLobbyLeaderboard") || qs.has("lobbyLeaderboardValues") || qs.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Dq = {
        cosmeticsUpdated: {
          watch: ss => (0, Bs.d)((Ms => {
            if ("cosmetics" !== Ms.kind) return;
            const qs = (0, os.c)();
            ss(Ms.updates.map((ss => {
              let {
                yq: Ms,
                Cq: Ps,
                eq: as
              } = ss;
              return {
                local: Ms === qs,
                Cq: Ps,
                eq: as
              }
            })))
          }))
        }
      };
    var tq = qs(4604),
      Gq = qs(2114),
      Zq = qs(1072),
      Uq = qs(44284);
    let Qq = !1,
      Wq = null;
    var Eq = qs(36469);
    const cq = {
      setShopOpen(ss) {
        var Ms;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.ShopMenuChanged, (0, Is.Q)(ss))
      },
      buyShopItem(ss) {
        var Ms;
        let {
          categoryKey: qs,
          itemKey: Ps,
          userInput: as
        } = ss;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.send(Is.b.ItemBought, {
          categoryKey: qs,
          itemKey: Ps,
          shopVersion: Gs.d.get("_shopVersion"),
          userInput: as
        })
      },
      saveBedwarsQuickBuy(ss) {
        var Ms;
        let {
          pins: qs
        } = ss;
        null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.clientApi.sendMessageToServer(Eq.b, {
          bedwarsQuickBuyPins: qs
        })
      }
    };
    let Sq = !1;
    var pq = qs(6537);
    const Hq = ZM.t.LookFrozen | ZM.t.ClicksSuppressed;

    function Kq(ss, Ms) {
      var qs;
      null !== (qs = (0, bs.k)()) && void 0 !== qs && qs.send(ss, Ms) || console.warn(`[bloxd-wasm-client] message ${ss} not sent: no live game or the core's command ring is full`)
    }(0, Os.j)(ns.ib, (ss => {
      const Ms = (0, ks.f)(ns.ib, ss);
      void 0 !== Ms && Fs.l.ez("setDiscordReportKey", Ms)
    }));
    const nq = {
      ignorePlayer(ss) {
        Kq(Is.b.IgnoreUser, (0, Is.A)({
          Ng: ss
        }))
      },
      reportPlayer(ss) {
        let {
          playerId: Ms,
          chatMsgId: qs,
          contextChatMsgIds: Ps,
          policy: as,
          details: Ys
        } = ss;
        Kq(Is.b.UserReport, (0, Is.gb)({
          Rz: Ms,
          yz: qs,
          policy: as,
          Yv: Ys,
          Cz: Ps
        }))
      },
      reportWorldCodeChat(ss) {
        let {
          chatMsgId: Ms,
          policy: qs,
          details: Ps
        } = ss;
        Kq(Is.b.UserReport, (0, Is.gb)({
          Rz: "",
          yz: Ms,
          policy: qs,
          Yv: Ps,
          Cz: []
        }))
      },
      requestDiscordReportKey(ss) {
        Kq(Is.b.ReqDiscordReportKey, (0, Is.I)(ss))
      },
      reportLobbyOrGame(ss) {
        let {
          target: Ms,
          policy: qs,
          details: Ps
        } = ss;
        "customGame" === Ms ? Kq(Is.b.CustomGameReport, (0, Is.u)({
          policy: qs,
          Yv: Ps
        })) : Kq(Is.b.LobbyReport, (0, Is.C)({
          policy: qs,
          Yv: Ps
        }))
      },
      updateMyCosmetic(ss) {
        Kq(Is.b.UpdateMyCosmetic, (0, Is.cb)(ss))
      },
      holdEmoteWheel(ss) {
        !ss || QM ? (0, pq.e)(Hq, ss ? Hq : 0) : Fs.l.ez("requestEmoteWheelHoldRelease")
      }
    };
    var Iq = qs(44374),
      kq = qs(11282),
      xq = qs(42919);
    const Lq = [0, 0, 0],
      Tq = [0, 0, 0],
      lq = [0, 0, 0],
      Aq = {
        blockAtViewPoint(ss) {
          let {
            x: Ms,
            y: qs
          } = ss;
          const Ps = (0, bs.k)();
          if (null === Ps || void 0 === Ps || !Ps.renderFrame.hasView) return null;
          const {
            renderFrame: as,
            clientApi: Ys,
            api: gs
          } = Ps;
          let vs = 0;
          return (0, xq.e)(((ss, Ms, qs) => (vs = Ys.getBlockId(ss, Ms, qs), 0 !== vs)), as.cameraPosition, (0, xq.g)((ss => Zs.u.viewProj(gs.apiView, 0, ss)), Ms, qs, Lq), xq.b, Tq, lq) ? {
            pos: [Tq[0], Tq[1], Tq[2]],
            normal: [lq[0], lq[1], lq[2]],
            name: (0, kq.g)(vs)
          } : null
        }
      },
      fq = {
        setBlockHighlight(ss) {
          var Ms;
          null === (Ms = (0, bs.k)()) || void 0 === Ms || Ms.setBlockHighlight(ss)
        }
      };
    var Rq = qs(2389),
      yq = qs(39354),
      Cq = qs(44271),
      eq = qs(44381),
      hq = qs(2507),
      Nq = qs(933);
    const uq = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Vq = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * uq.fallbackRem,
        asked: new Set
      },
      wq = 2e3,
      rq = 4;
    let jq = [],
      mq = !1,
      sP = !1,
      MP = !1;
    const qP = new Set,
      PP = [];
    let aP = 0,
      YP = null;

    function bP() {
      return mq && (0, yq.g)()
    }

    function gP() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.gameBridge.latest("inventory");
      if (MP && !sP) {
        for (const qs of ss.player) {
          var Ms;
          if (null !== qs) vP(null !== (Ms = qs.icon) && void 0 !== Ms ? Ms : qs.name, uq)
        }
        for (const ss of [...Zs.F, ...jq]) vP(ss, Vq);
        zP()
      }
    }

    function vP(ss, Ms) {
      Ms.asked.has(ss) || qP.has(ss) || ("model" === Ps.gameBridge.lookup("itemIcon", ss).kind ? (Ms.asked.add(ss), PP.push({
        name: ss,
        slot: Ms
      })) : qP.add(ss))
    }

    function FP(ss) {
      jq = ss, gP()
    }

    function zP() {
      !MP || sP || null !== YP || 0 === PP.length || aP >= rq || (YP = (0, Nq.c)((() => {
        YP = null;
        const ss = PP.shift();
        void 0 !== ss && MP && (aP++, async function(ss, Ms) {
          var qs, as;
          if (await (0, yq.k)(), !MP) return void Ms.asked.delete(ss);
          if (!(0, yq.g)()) return void(sP = !0);
          const Ys = window.devicePixelRatio,
            bs = null !== (qs = null === (as = document.querySelector(Ms.icon)) || void 0 === as ? void 0 : as.getBoundingClientRect().width) && void 0 !== qs ? qs : 0,
            gs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            vs = Math.round((bs > 0 ? bs : Ms.fallbackRem * gs) * Ys);
          try {
            await Ps.gameBridge.query("blockIcon", {
              name: ss,
              size: vs,
              lineWidth: (0, hq.e)(Ys)
            }) || Ms.asked.delete(ss)
          } catch {
            Ms.asked.delete(ss)
          }
        }(ss.name, ss.slot).finally((() => {
          aP--, zP()
        })), zP())
      }), {
        timeoutMs: wq
      }))
    }
    var XP = qs(5843),
      dP = qs(5816),
      oP = qs(44390),
      BP = qs(5124),
      OP = qs(5128);
    let JP = null,
      iP = null;

    function DP(ss) {
      const Ms = ss.startsWith(OP.h),
        [qs, Ps = qs, as = qs] = (Ms ? ss.slice(OP.h.length) : ss).split(OP.g);
      return {
        top: qs,
        left: Ps,
        right: as,
        half: Ms
      }
    }

    function tP(ss) {
      const Ms = null === JP ? void 0 : (0, BP.e)(ss),
        qs = void 0 === Ms ? 0 : JP.codes[Ms];
      return 0 === qs ? void 0 : JP.pool[qs - 1]
    }
    var GP = qs(5115),
      ZP = qs(5804),
      UP = qs(5840),
      QP = qs(38846),
      WP = qs(38867);
    const EP = "item:";
    let cP = null,
      SP = null,
      pP = null,
      HP = null,
      KP = !1,
      nP = !1;

    function IP() {
      return nP || (nP = !0, (0, UP.p)().then((ss => {
        ss && (0, Rq.c)()
      }))), pP ??= Promise.all([(0, GP.g)(), (iP ??= qs.e(1).then((() => qs(67258))).then((ss => {
        let {
          BLOCK_FACE_RUNS: Ms,
          BLOCK_FACES: qs,
          MAX_FACE_ITEM_ID: Ps
        } = ss;
        JP = {
          codes: (0, OP.w)(Ms, Ps + 1),
          pool: qs.split(OP.p).map(DP)
        }
      }), (ss => {
        throw iP = null, ss
      })), iP), (0, WP.c)(), qs.e(242).then((() => qs(36453)))]).then((ss => {
        let [, , Ms, qs] = ss;
        Ms.followBundledTextures(), cP = Ms, SP = qs, (0, Rq.c)()
      }), (ss => {
        pP = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ss)
      })), pP
    }

    function kP(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = (0, QP.h)()) || void 0 === qs ? void 0 : qs.textureUrl(ss)) && void 0 !== Ms ? Ms : cP.itemSpriteUrl(ss)
    }

    function xP(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = (0, QP.h)()) || void 0 === qs ? void 0 : qs.textureUrl(ss)) && void 0 !== Ms ? Ms : cP.blockTextureUrl(ss)
    }

    function LP(ss) {
      var Ms;
      return null !== (Ms = (0, GP.d)(ss)) && void 0 !== Ms ? Ms : ss
    }

    function TP(ss, Ms) {
      var qs, Ps, as;
      return null !== (qs = null !== (Ps = null !== (as = xP(ss)) && void 0 !== as ? as : null === Ms || void 0 === Ms ? void 0 : Ms.rotated[ss]) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.animated[ss]) && void 0 !== qs ? qs : cP.notFoundUrl()
    }

    function lP(ss) {
      return void 0 !== (0, BP.e)(ss) ? ss : /^[1-9][0-9]*$/.test(ss) ? (0, BP.g)(Number(ss)) : void 0
    }

    function AP(ss) {
      var Ms;
      if (ss.startsWith(EP)) {
        var qs;
        const Ms = (0, GP.d)(ss.slice(5));
        return null !== (qs = void 0 === Ms ? null : kP(Ms)) && void 0 !== qs ? qs : cP.notFoundUrl()
      }
      return null !== (Ms = cP.particleUrl(ss)) && void 0 !== Ms ? Ms : cP.notFoundUrl()
    }

    function fP(ss, Ms) {
      return "StairsBlock" === ss ? ss : Ms ? "SlabBlock" : "CubeBlock"
    }
    const RP = {
        async blockIcon(ss) {
          var Ms;
          let {
            name: Ps,
            size: as,
            lineWidth: Ys
          } = ss;
          await IP();
          const bs = null !== (Ms = lP(Ps)) && void 0 !== Ms ? Ms : Ps,
            gs = (0, UP.i)(bs, as, Ys);
          if (null !== gs) return gs;
          const vs = tP(bs),
            Fs = (0, BP.e)(bs),
            zs = void 0 === Fs || null === SP ? void 0 : SP.itemTypeNameOf(Fs);
          if (null === cP || void 0 === vs) return "";
          const Xs = [vs.top, vs.left, vs.right].some((ss => null === xP(ss))),
            ds = Xs ? await (HP ??= qs.e(259).then((() => qs(36648))).then((ss => (KP && (KP = !1, (0, Rq.c)()), {
              rotated: ss.rotatedBlockTextures,
              animated: ss.animatedBlockTextures
            })), (ss => (HP = null, KP = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ss), null))), HP) : null;
          if (Xs && null === ds) return "";
          const os = {
              top: TP(vs.top, ds),
              left: TP(vs.left, ds),
              right: TP(vs.right, ds),
              itemType: fP(zs, vs.half)
            },
            Bs = (0, QP.f)(),
            Os = 0 === Bs ? bs : `${bs}#${Bs}`;
          return (await (0, ZP.e)()).drawBlockIconUrl(Os, as, Ys, (() => os))
        }
      },
      yP = {
        itemIcon: function(ss) {
          var Ms, qs, as, Ys;
          if (null === cP) return IP(), Ps.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          if ((0, dP.j)(ss)) return {
            kind: "icon",
            url: null !== (qs = null !== (as = null === (Ys = (0, QP.h)()) || void 0 === Ys ? void 0 : Ys.textureUrl(ss)) && void 0 !== as ? as : cP.ingameIconUrl(ss)) && void 0 !== qs ? qs : cP.notFoundUrl()
          };
          if (ss.startsWith(dP.b)) return {
            kind: "icon",
            url: AP(ss.slice(dP.b.length))
          };
          if (0 === (0, BP.i)()) return (0, oP.b)(), Ps.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          const bs = null !== (Ms = lP(ss)) && void 0 !== Ms ? Ms : ss,
            gs = (0, BP.e)(bs),
            vs = void 0 === gs ? void 0 : SP.itemTypeNameOf(gs);
          if (void 0 !== tP(bs)) return {
            kind: "drawnBlock"
          };
          const Fs = function(ss) {
            var Ms;
            return null !== (Ms = kP(LP(ss))) && void 0 !== Ms ? Ms : cP.notFoundUrl()
          }(bs);
          if ((0, UP.l)(bs) && ! function(ss) {
              const Ms = (0, QP.h)();
              return null !== Ms && (null !== Ms.textureUrl(LP(ss)) || (0, UP.e)(ss).some((ss => null !== Ms.modelUrl(ss))))
            }(bs)) return {
            kind: "model",
            url: Fs,
            drawn: (0, UP.k)(bs)
          };
          if ("Gun" === vs) return {
            kind: "gun",
            url: Fs
          };
          if (void 0 !== gs && "GrayscaleArmour" === SP.itemTypeOf(gs) || Object.hasOwn(XP.d, bs)) {
            var zs;
            const Ms = null !== (zs = (0, XP.f)(ss)) && void 0 !== zs ? zs : (0, XP.f)(bs);
            if (Ms) return {
              kind: "item",
              url: Fs,
              tint: Ms
            }
          }
          return {
            kind: "item",
            url: Fs
          }
        },
        hasIcon: function(ss) {
          return void 0 !== lP(ss) || (0, dP.j)(ss) || ss.startsWith(dP.b)
        },
        isItemName: function(ss) {
          return void 0 !== lP(ss)
        }
      };

    function CP() {
      (0, Ps.installPageSources)({
        commands: {
          ...Ps.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Cq.o,
          prewarmCreativeIcons: FP
        },
        queries: RP,
        lookups: {
          ...Ps.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...yP,
          bZ: Cq.g,
          drawCallStats: eq.j,
          iconsDrawAhead: bP
        }
      }), (0, Rq.c)(), IP(), (0, IM.isWebKit)() || (0, yq.k)(), mq || (mq = !0, Fs.l.subscribe("gameJoined", (() => {
        var ss;
        MP = !1, null === (ss = YP) || void 0 === ss || ss(), YP = null;
        for (const {
            name: Ms,
            slot: qs
          }
          of PP.splice(0)) qs.asked.delete(Ms)
      })), Fs.l.subscribe("gamePlayable", (() => {
        MP = !0, gP()
      })), Ps.gameBridge.subscribe("inventory", gP), Ps.gameBridge.subscribe("itemIconsVersion", (() => {
        qP.clear(), gP()
      })))
    }
    var eP = qs(758),
      hP = qs(42924);

    function NP(ss) {
      if (null === ss || void 0 === ss || !ss.isCoreRunning) return null;
      const {
        api: Ms,
        chunks: qs,
        items: Ps,
        tables: as
      } = ss;
      return {
        playerFeet() {
          const ss = Ms.wG(Ms.localId);
          return null !== ss && void 0 !== ss && ss.every(Number.isFinite) ? ss : null
        },
        chunkBlocks: ss => qs.isLoaded(ss[0], ss[1], ss[2]) ? (ss, Ms, Ps) => qs.Jz(ss, Ms, Ps) : null,
        blockName: ss => as.nameOfId(ss),
        inventory: () => ({
          slots: Ps.playerItems().map((ss => ss ? {
            name: ss.name,
            amount: ss.amount
          } : null)),
          heldSlot: Ps.selectedSlot
        }),
        nearby() {
          const qs = [];
          for (let as = 0; as < Ms.idStr.length; as++) {
            var Ps;
            const Ys = Ms.idStr[as],
              bs = Ms.serverIds[as],
              gs = Ms.kinds[as];
            if (null === Ys || Ms.isLocal(bs) || gs >>> Zs.d !== Zs.q.Lifeform) continue;
            const vs = Ms.wG(bs),
              Fs = eP.o[gs & Zs.h];
            vs && void 0 !== Fs && qs.push({
              kind: "Player" === Fs ? "player" : Fs,
              name: null !== (Ps = ss.clientApi.getEntityName(Ys)) && void 0 !== Ps ? Ps : null,
              position: vs
            })
          }
          return qs
        },
        droppedItems() {
          let ss = 0;
          for (let qs = 0; qs < Ms.idStr.length; qs++) null !== Ms.idStr[qs] && Ms.kinds[qs] >>> Zs.d === Zs.q.Item && ss++;
          return ss
        }
      }
    }
    const uP = {
        worldCodeAiChunk: ss => Promise.resolve((0, hP.b)(NP((0, bs.k)()), ss)),
        worldCodeAiGameState: () => Promise.resolve((0, hP.f)(NP((0, bs.k)())))
      },
      VP = function(ss) {
        const Ms = Bq(),
          Ps = Bq(),
          as = new Set,
          Ys = new Set,
          bs = () => {
            var Ms, qs;
            return null !== (Ms = null === (qs = ss.runtime()) || void 0 === qs ? void 0 : qs.currentViewer) && void 0 !== Ms ? Ms : null
          };
        let gs = null,
          vs = null;
        const zs = (ss, Ms) => ({
            current: ss,
            watch(qs) {
              let Ps = ss();
              return Ms.add((() => {
                const Ms = ss();
                Ms !== Ps && (Ps = Ms, qs(Ms))
              }))
            }
          }),
          ds = ss => ({
            watch: Ms => (ss.add(Ms), () => {
              ss.delete(Ms)
            })
          }),
          os = ss => {
            const Ms = bs(),
              qs = null === Ms || void 0 === Ms ? void 0 : Ms.view;
            Ms && qs && Ms.seek(Math.max(0, Math.min(qs.totalTicks - 1, qs.iX + ss * Xs.Ud)))
          },
          Bs = {
            replay: zs((() => {
              var ss;
              const Ms = bs(),
                qs = null !== (ss = null === Ms || void 0 === Ms ? void 0 : Ms.view) && void 0 !== ss ? ss : null;
              return null === Ms || null === qs || qs.state === Xs.Ed.None ? (gs = null, null) : (gs = (0, ms.q)(gs, {
                id: Ms.id,
                iX: qs.iX,
                totalTicks: qs.totalTicks,
                uJ: Xs.Ud,
                playing: qs.state === Xs.Ed.Playing,
                speed: qs.speed,
                cameraMode: qs.cameraMode,
                freecam: "freecam" === qs.cameraMode
              }), gs)
            }), Ms),
            replayEdits: zs((() => {
              var ss;
              const Ms = bs(),
                qs = null !== (ss = null === Ms || void 0 === Ms ? void 0 : Ms.view) && void 0 !== ss ? ss : null;
              return null === Ms || null === qs || qs.state === Xs.Ed.None ? (vs = null, null) : (vs = (0, ms.q)(vs, {
                cameraKeyframes: [...Ms.keyframes],
                playbackMark: qs.mark,
                fileName: Ms.fileName,
                unsavedChanges: Ms.unsavedChanges,
                suggestSaveAs: Ms.suggestSaveAs
              }), vs)
            }), Ms),
            replayRecorder: zs((() => {
              var Ms, qs;
              return null !== (Ms = null === (qs = ss.runtime()) || void 0 === qs ? void 0 : qs.recorder.current) && void 0 !== Ms ? Ms : Xq.c.states.replayRecorder.current()
            }), Ps),
            replayVideoExporting: {
              current: vq.d,
              watch: ss => (0, Fs.o)("replayViewer|videoExportChanged", (() => {
                ss((0, vq.d)())
              }))
            }
          },
          Os = {
            replayUiActionRequested: ds(Ys),
            replayViewerRequested: ds(as)
          },
          is = ss => {
            for (const Ms of as) Ms(ss)
          },
          Ds = () => {
            var Ps;
            !0 === (null === (Ps = bs()) || void 0 === Ps ? void 0 : Ps.isOpen) && Promise.all([qs.e(123), qs.e(86)]).then((() => qs(67245))).then((qs => {
              let {
                startWasmReplayVideoExport: Ps
              } = qs;
              return Ps({
                viewer: bs,
                canvas: () => {
                  var Ms, qs;
                  return null !== (Ms = null === (qs = ss.canvas) || void 0 === qs ? void 0 : qs.call(ss)) && void 0 !== Ms ? Ms : null
                },
                watchViewer: Ms.add,
                requestViewer: is
              })
            }), (ss => {
              console.error("Couldn't load the video export", ss), zq.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ss => {
              console.error("The video export failed", ss)
            }))
          },
          ts = {
            replayAction(ss) {
              if ((0, vq.d)()) return;
              const Ms = bs();
              switch (ss) {
                case "replaySkipBack":
                  os(-1);
                  break;
                case "replaySkipForward":
                  os(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Ms && void 0 !== Ms && Ms.view && Ms.setSpeed((0, gq.h)(Ms.view.speed, "replaySpeedUp" === ss ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Ms || void 0 === Ms || Ms.addKeyframe()
              }
            },
            setReplayPlaying(ss) {
              var Ms, qs;
              (0, vq.d)() || (ss ? null === (Ms = bs()) || void 0 === Ms || Ms.play() : null === (qs = bs()) || void 0 === qs || qs.pause())
            },
            seekReplay(ss) {
              var Ms;
              let {
                iX: qs,
                ignorePlaybackMark: Ps
              } = ss;
              null === (Ms = bs()) || void 0 === Ms || Ms.seek(qs, null !== Ps && void 0 !== Ps && Ps)
            },
            setReplayCameraMode(ss) {
              var Ms;
              null === (Ms = bs()) || void 0 === Ms || Ms.setCameraMode(ss)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ss) {
              var Ms;
              null === (Ms = bs()) || void 0 === Ms || Ms.setKeyframe(ss)
            },
            moveReplayCameraKeyframe(ss) {
              var Ms;
              let {
                from: qs,
                to: Ps
              } = ss;
              null === (Ms = bs()) || void 0 === Ms || Ms.moveKeyframe(qs, Ps)
            },
            deleteReplayCameraKeyframes(ss) {
              var Ms;
              let {
                start: qs,
                end: Ps
              } = ss;
              null === (Ms = bs()) || void 0 === Ms || Ms.deleteKeyframes(qs, Ps)
            },
            setReplayPlaybackMark(ss) {
              var Ms;
              null === (Ms = bs()) || void 0 === Ms || Ms.setMark(ss)
            },
            cropReplay(ss) {
              var Ms, qs;
              let {
                start: Ps,
                end: as
              } = ss;
              return !(0, vq.d)() && (null !== (Ms = null === (qs = bs()) || void 0 === qs ? void 0 : qs.crop(Ps, as)) && void 0 !== Ms && Ms)
            },
            holdReplayForShaderPackFailure(ss) {
              const Ms = bs();
              Ms && (Ms.holdForShaderPackFailure(), function(ss) {
                Promise.resolve().then((() => qs(4441))).then((Ms => {
                  let {
                    shaderPackPage: qs
                  } = Ms;
                  qs.block(ss)
                })).catch((ss => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ss)
                }))
              }(ss))
            },
            exportReplayVideo() {
              Ds()
            },
            toggleRecording() {
              var Ms;
              null === (Ms = ss.runtime()) || void 0 === Ms || Ms.recorder.toggleRecording()
            },
            saveClip() {
              var Ms;
              null === (Ms = ss.runtime()) || void 0 === Ms || Ms.recorder.saveClip()
            },
            setRecorderPrefs(Ms) {
              var qs;
              let {
                clipping: Ps,
                clipSeconds: as
              } = Ms;
              null === (qs = ss.runtime()) || void 0 === qs || qs.recorder.setPrefs(Ps, as)
            },
            setReplayViewerOpen(Ms) {
              var qs;
              (0, DM.f)(Ms) && (null === (qs = ss.runtime()) || void 0 === qs || qs.recorder.viewerShown(Ms))
            },
            recordFlyingMiddleText(Ms) {
              var qs;
              let {
                content: Ps,
                Hs: as,
                angle: Ys,
                Ks: bs
              } = Ms;
              null === (qs = ss.runtime()) || void 0 === qs || qs.recorder.recordFlyingText(JSON.stringify(Ps), as, Ys, bs)
            },
            dragReplayCamera(Ms) {
              var qs;
              let {
                dx: Ps,
                dy: as
              } = Ms;
              null === (qs = ss.freecam()) || void 0 === qs || qs.drag(Ps, as)
            },
            moveReplayFreecam(Ms) {
              var qs;
              null === (qs = ss.freecam()) || void 0 === qs || qs.move(Ms)
            },
            holdReplayFreecamVertical(Ms) {
              var qs;
              let {
                action: Ps,
                fb: as
              } = Ms;
              null === (qs = ss.freecam()) || void 0 === qs || qs.holdVertical(Ps, as)
            }
          },
          Gs = ss => {
            var Ms;
            const qs = bs(),
              Ps = null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.view) && void 0 !== Ms ? Ms : null;
            dq.has(ss) ? (ss => {
              for (const Ms of Ys) Ms(ss)
            })(ss) : oq.has(ss) ? ts.replayAction(ss) : "replayPlayPause" === ss ? qs && Ps && Ps.state !== Xs.Ed.None && ts.setReplayPlaying(Ps.state !== Xs.Ed.Playing) : "replayChangeCameraMode" === ss ? null === qs || void 0 === qs || qs.cycleCameraMode() : "replayExit" === ss ? !0 === (null === qs || void 0 === qs ? void 0 : qs.inPlayback) && (0, TM.n)((0, Fq.i)()) : "replayExportVideo" === ss && Ds()
          };
        let Zs = !1;
        return {
          states: Bs,
          events: Os,
          commands: ts,
          lookups: {
            replayCamera() {
              var Ms, qs, Ps;
              return !0 !== (null === (Ms = bs()) || void 0 === Ms ? void 0 : Ms.isOpen) ? null : null !== (qs = null === (Ps = ss.cameraView) || void 0 === Ps ? void 0 : Ps.call(ss)) && void 0 !== qs ? qs : null
            },
            leaveGameReloadsPage() {
              var ss;
              return !0 === (null === (ss = bs()) || void 0 === ss ? void 0 : ss.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ss;
              const qs = !0 === (null === (ss = bs()) || void 0 === ss ? void 0 : ss.inPlayback);
              qs !== Zs && (Zs = qs, Fs.l.ez("connectedGameChanged")), Ms.fire()
            },
            recorderChanged: Ps.fire,
            keyDown: ss => {
              var Ms;
              switch (ss) {
                case "recordGame":
                  return void ts.toggleRecording();
                case "recordClip":
                  return void((0, DM.e)() || ts.saveClip())
              }(0, vq.d)() || ("replayViewerOpen" !== ss ? ss.startsWith("replay") && ((0, DM.e)() || !0 === (null === (Ms = bs()) || void 0 === Ms ? void 0 : Ms.inPlayback)) && Gs(ss) : is("toggle"))
            }
          }
        }
      }({
        runtime: as.m,
        cameraView: () => {
          var ss;
          const Ms = null === (ss = (0, bs.k)()) || void 0 === ss ? void 0 : ss.renderFrame;
          if (!Ms) return null;
          const [qs, Ps, as] = Ms.cameraPosition, [Ys, gs, vs] = Ms.cameraDirection;
          return {
            position: [qs, Ps, as],
            direction: [Ys, gs, vs]
          }
        },
        canvas: () => {
          var ss, Ms, qs;
          return null !== (ss = null === (Ms = (qs = (0, Ys.Q)()).canvas) || void 0 === Ms ? void 0 : Ms.call(qs)) && void 0 !== ss ? ss : null
        },
        freecam: as.k
      }),
      wP = {
        states: {
          ...XM,
          ...OM.h,
          ...VP.states,
          ...iq,
          ...ys
        },
        events: {
          ...dM,
          ...is,
          ...OM.f,
          ...Ss.e,
          ...Iq.i,
          ...VP.events,
          ...Dq,
          ...cs.i
        },
        commands: {
          ...Es,
          ...oM,
          ...Ds,
          ...OM.b,
          ...sq,
          ...nq,
          ...cs.f,
          ...fM,
          ...VP.commands,
          ...cq,
          ...Cs,
          ...fq,
          ...JM
        },
        queries: {
          ...OM.g,
          ...uP
        },
        lookups: {
          ...BM,
          ...Ls,
          ...Iq.k,
          ...VP.lookups,
          ...Ws,
          ...bq,
          ...Aq,
          ...es
        }
      };

    function rP() {
      (0, gs.g)(Os.n), (0, as.p)(VP.feed), (0, Ss.g)(), Mq || (Mq = !0, (0, Os.j)(ns.m, (ss => {
        const Ms = (0, ks.f)(ns.m, ss);
        "string" === typeof Ms && Promise.resolve().then((() => qs(5471))).then((ss => {
          let {
            onCosmeticPackGranted: qs
          } = ss;
          qs(Ms)
        }))
      })), (0, Os.j)(ns.db, (ss => {
        const Ms = (0, ks.f)(ns.db, ss);
        "number" === typeof Ms && Fs.l.ez("serverUpdating", Date.now() + Ms, !0)
      })), (0, Os.j)(ns.I, (ss => {
        const Ms = (0, ks.f)(ns.I, ss);
        if ((0, ks.d)(Ms)) {
          const {
            Us: ss,
            Qs: qs
          } = Ms;
          (0, jM.c)({
            Us: "string" === typeof ss ? ss : null,
            Qs: "string" === typeof qs ? qs : null
          })
        }
      })), (0, Os.j)(zs.$b.NewUiRequest, (ss => {
        const Ms = (0, ks.g)(ss);
        (0, ks.d)(Ms) && "number" === typeof Ms.id && (0, ks.d)(Ms.clientParameters) && (0, mM.f)(Ms.id, Ms.clientParameters)
      })), (0, Os.j)(ns.W, (ss => {
        const Ms = (0, ks.f)(ns.W, ss);
        "number" === typeof Ms && (0, mM.g)(Ms)
      })), (0, Os.h)(mM.c), (0, Os.j)(zs.$b.UiRequestPopup, (ss => {
        const Ms = (0, ks.g)(ss);
        if ((0, ks.d)(Ms) && "number" === typeof Ms.id && ("string" === typeof Ms.text || (0, ks.d)(Ms.text) && "string" === typeof Ms.text.translationKey)) {
          const ss = Ms.id;
          (0, mM.k)(ss, Ms.text, !0 === Ms.destructive, (Ms => {
            sq.answerUiRequest({
              id: ss,
              ug: Ms
            })
          }))
        }
      })), (0, Os.j)(zs.$b.TopRightHelper, (ss => {
        const Ms = (0, ks.g)(ss);
        void 0 !== Ms && Fs.l.ez("TopRightHelper", Ms, !0)
      })), (0, Os.j)(zs.$b.TaskProgress, (ss => {
        const Ms = (0, ks.g)(ss);
        (0, ks.d)(Ms) && "string" === typeof Ms.taskId && "number" === typeof Ms.progress && (0, rM.e)({
          taskId: Ms.taskId,
          progress: Ms.progress
        })
      }))), Sq || (Sq = !0, (0, Os.j)(ns.t, (ss => {
        const Ms = (0, ks.f)(ns.t, ss);
        (0, ks.d)(Ms) && Fs.l.ez("showShopFromServer", {
          toggle: Ms.UM,
          QM: Ms.QM
        }, !0)
      })), (0, Os.j)(zs.$b.OverShopInfo, (ss => {
        const Ms = (0, ks.g)(ss);
        (0, ks.d)(Ms) && Fs.l.ez("overShopInfo", Ms.info, !0)
      })), (0, Os.j)(zs.$b.ShowShopTutorial, (() => {
        Fs.l.ez("showShopTutorial", null, !0)
      }))), Qq || (Qq = !0, (0, Os.e)((() => {
        var ss;
        (0, tq.resetLeaveEvents)(), null === (ss = Wq) || void 0 === ss || ss(), Wq = (0, Os.c)() ? (0, Zq.onVisitSessionGameServerConnected)(Os.c) : null, (0, Os.c)() || Fs.l.lD()
      })), (0, Os.j)(zs.$b.SetCookie, (ss => {
        const Ms = (0, ks.g)(ss),
          qs = (0, TM.e)().gameNameWithVariation;
        (0, ks.d)(Ms) && "string" === typeof Ms.key && null !== qs && (0, Gq.setCookie)(qs, Ms.key, Ms.value)
      })), (0, Os.j)(zs.$b.LeaveValues, (ss => {
        const Ms = (0, ks.g)(ss);
        if ((0, ks.d)(Ms) && "string" === typeof Ms.leaveEventType) {
          const {
            leaveEventType: ss,
            category: qs,
            subCategory: Ps,
            value: as
          } = Ms;
          (0, tq.updateLeaveValue)({
            leaveEventType: ss,
            category: qs,
            subCategory: Ps,
            value: as
          })
        }
      })), (0, Os.j)(zs.$b.CustomAnalyticsEvent, (ss => {
        const Ms = (0, ks.g)(ss);
        if ((0, ks.d)(Ms) && "string" === typeof Ms.cat1) {
          const {
            cat1: ss,
            cat2: qs,
            cat3: Ps,
            value: as
          } = Ms;
          (0, tq.logCustomAnalyticsEvent)({
            cat1: ss,
            cat2: qs,
            cat3: Ps,
            value: as
          })
        }
      })), (0, Os.j)(zs.$b.ProgressionEvent, (ss => {
        const Ms = (0, ks.g)(ss);
        if ((0, ks.d)(Ms)) {
          const {
            type: ss,
            location1: qs,
            location2: Ps,
            location3: as,
            score: Ys
          } = Ms;
          (0, tq.logProgressionEvent)({
            type: ss,
            location1: qs,
            location2: Ps,
            location3: as,
            score: Ys
          })
        }
      })), (0, Os.j)(zs.$b.ResourceEvent, (ss => {
        const Ms = (0, ks.g)(ss);
        if ((0, ks.d)(Ms)) {
          const {
            type: ss,
            resourceType: qs,
            amount: Ps,
            category: as,
            itemName: Ys
          } = Ms;
          (0, tq.logResourceEvent)({
            type: ss,
            resourceType: qs,
            amount: Ps,
            category: as,
            itemName: Ys
          })
        }
      })), (0, Os.j)(zs.$b.LeaderboardResponse, (ss => {
        const Ms = (0, ks.g)(ss);
        if ((0, ks.d)(Ms)) {
          const {
            category: ss,
            timeframe: qs,
            data: Ps
          } = Ms;
          Fs.l.ez("leaderboardResponse", {
            category: ss,
            timeframe: qs,
            data: Ps
          })
        }
      })), (0, Os.j)(ns.D, (ss => {
        const Ms = (0, ks.f)(ns.D, ss);
        "string" === typeof Ms && (0, Uq.c)(ss.conn, Ms)
      })), (0, Os.j)(ns.F, (ss => {
        const Ms = (0, ks.f)(ns.F, ss);
        "string" === typeof Ms && console.error(`[logErrorToConsole]: ${Ms}`)
      }))), ls(), (0, Iq.d)(), AM || (AM = !0, (0, Os.j)(ns.i, (ss => {
        const Ms = (0, ks.f)(ns.i, ss);
        void 0 !== Ms && (0, lM.h)(Ms)
      }))), wM(), KM(), us || (us = !0, (0, Ys.z)(Vs)), Ps.gameBridge.attach(wP), CP()
    }
  },
  38867: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      c: () => gs
    });
    var Ps = qs(38873);
    let as = null,
      Ys = null;

    function bs() {
      return as ??= qs.e(81).then((() => qs(44670))).catch((ss => {
        throw as = null, ss
      })), as
    }

    function gs() {
      return Ys ??= Promise.all([bs(), (0, Ps.f)()]).then((ss => {
        let [Ms] = ss;
        return Ms
      }), (ss => {
        throw Ys = null, ss
      })), Ys
    }
  },
  38880: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = {
      wait: function(ss) {
        return new Promise((Ms => {
          setTimeout(Ms, ss)
        }))
      },
      stallMs: 2e4
    };
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps;
        this.url = ss, this.options = Ms, this.timing = qs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Ms => (this.fetchAbort === ss && (this.fetchAbort = null), Ms)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(ss) {
        for (let Ms = 0;; Ms++) {
          const qs = new URL(this.url);
          if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
          if (Ms >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ms), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Ms) {
        const qs = new AbortController;
        let Ps;
        const as = () => {
            clearTimeout(Ps), Ps = setTimeout((() => {
              qs.abort()
            }), this.timing.stallMs)
          },
          Ys = () => {
            qs.abort()
          };
        Ms.addEventListener("abort", Ys, {
          once: !0
        }), as();
        try {
          var bs;
          const Ms = await fetch(ss, {
            signal: qs.signal
          });
          if (!Ms.ok) return !1;
          const Ps = null === (bs = Ms.body) || void 0 === bs ? void 0 : bs.getReader();
          if (!Ps) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ps.read();
            if (ss) return !0;
            as()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ps), Ms.removeEventListener("abort", Ys)
        }
      }
    }
  },
  40030: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  36469: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      f: () => as
    });
    const Ps = "bedwarsQuickBuy",
      as = ["damage", "protection", "generator"]
  },
  42138: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      e: () => as
    });
    const Ps = ["description", "label"];

    function as(ss) {
      const Ms = ss.type;
      return {
        type: Ms,
        params: ss[Ms]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);